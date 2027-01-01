/* SXM Job Hunter travel estimates. Runs on the phone only: nothing is sent anywhere.
   Needs self.SXMJ_ROUTES = {districts: [[id, name, side, lat, lon]], routes: [[id, name, [stopIds], fare, currency, verified]]}. */
(function () {
  'use strict';
  const R = self.SXMJ_ROUTES || { districts: [], routes: [] };
  const where = new Map(R.districts.map((d) => [d[0], d]));
  const rad = (x) => (x * Math.PI) / 180;

  // Straight-line km from a district centre to a point, or null when either end is unknown.
  function km(from, lat, lon) {
    const d = where.get(from);
    if (!d || d[3] == null || lat == null || lon == null || lat === '' || lon === '') return null;
    const a = Math.sin(rad(lat - d[3]) / 2) ** 2 +
      Math.cos(rad(d[3])) * Math.cos(rad(lat)) * Math.sin(rad(lon - d[4]) / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(a));
  }

  const on = (r, id) => r[2].includes(id);
  // Best option: fares known first, then the cheaper one (mixed-currency legs compared by their plain
  // sum, never shown), then checked routes.
  const rank = (x) => [x.fare != null ? 0 : x.known ? 1 : 2, x.fare != null ? x.fare : x.cost || 0, x.verified ? 0 : 1];
  const better = (x, y) => { const a = rank(x), b = rank(y); for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] < b[i]; return false; };
  const cheapest = (list) => list.reduce((best, x) => (best && !better(x, best) ? best : x), null);

  // Buses each way between two districts: n 0 (same district), 1 to 3, or null (unknown). Three only when two do not get there.
  // legs: [route, from, to, fare, currency] each, so the page can say where to change. fare is null when a leg has none or the currencies differ.
  const none = { n: null, routes: [], legs: [], fare: null, currency: null, verified: false };
  // A fare in the list is for the whole line. What a shorter ride costs is not known, so it counts as an estimate.
  // Philipsburg's buses are changed at Bush Road (cul-de-sac): that is the end of the line too.
  const whole = (stops, a, b) => { const end = (s) => s === stops[0] || s === stops[stops.length - 1] || (s === 'cul-de-sac' && stops.includes('philipsburg')); return end(a) && end(b); };
  function trip(from, path, to) {
    const legs = []; let at = from;
    for (let i = 0; i < path.length; i++) {
      const stops = path[i][2], here = stops.indexOf(at), next = path[i + 1];
      // Change at the first stop on the way that both buses pass.
      const off = next ? stops.filter((s) => s !== at && on(next, s)).sort((a, b) => Math.abs(stops.indexOf(a) - here) - Math.abs(stops.indexOf(b) - here))[0] : to;
      if (!off || (next && off === to)) return null;
      legs.push([path[i][0], at, off, path[i][3], path[i][4] || null]); at = off;
    }
    const known = path.every((r) => r[3] != null), same = known && path.every((r) => r[4] === path[0][4]), cost = path.reduce((sum, r) => sum + (r[3] || 0), 0);
    return { n: path.length, routes: path.map((r) => r[0]), legs, fare: same ? cost : null, currency: same ? path[0][4] : null, verified: path.every((r, i) => r[5] && whole(r[2], legs[i][1], legs[i][2])), known, cost };
  }
  function buses(from, to) {
    if (!from || !to || !where.has(from) || !where.has(to)) return none;
    if (from === to) return { ...none, n: 0, fare: 0, verified: true };
    let paths = R.routes.filter((r) => on(r, from)).map((r) => [r]);
    for (let n = 1; n <= 3; n++) {
      const found = paths.filter((p) => on(p[n - 1], to)).map((p) => trip(from, p, to)).filter(Boolean);
      if (found.length) return cheapest(found);
      if (n < 3) paths = paths.flatMap((p) => R.routes.filter((r) => !p.includes(r) && r[2].some((s) => on(p[n - 1], s))).map((r) => [...p, r]));
    }
    return none;
  }

  // Real road distance: data/roads/cells.js names the bits of the island a road reaches, data/roads/<district>.js gives
  // tenths of a km and minutes to each of them. Null until both are loaded, or when no road comes near.
  let index;
  function road(from, lat, lon) {
    const G = self.SXMJ_ROADS, values = G?.[from];
    if (!values || !G.cells || lat == null || lat === '' || lon == null || lon === '') return null;
    index ||= new Map(G.cells.at.map(([x, y], i) => [x + ',' + y, i]));
    const x = Math.round(lon / G.cells.step), y = Math.round(lat / G.cells.step);
    for (let r = 0; r <= 6; r++) {
      let best = null;
      for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        const i = index.get((x + dx) + ',' + (y + dy)), d = Math.hypot(dx, dy);
        if (i != null && (!best || d < best.d)) best = { d, i };
      }
      if (best) return { km: values[best.i * 2] / 10 + best.d * G.cells.step * 111, min: values[best.i * 2 + 1] };
    }
    return null;
  }
  const centre = (id) => { const d = where.get(id); return d && d[3] != null ? [d[3], d[4]] : null; };

  self.SXMJ_TRAVEL = { km, buses, road, centre };
})();
