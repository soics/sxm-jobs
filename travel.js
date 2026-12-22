/* SXM Jobs travel estimates. Runs on the phone only: nothing is sent anywhere.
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

  // Buses each way between two districts: n 0 (same district), 1, 2, or null (unknown).
  function buses(from, to) {
    if (!from || !to || !where.has(from) || !where.has(to)) return { n: null, routes: [], fare: null, currency: null, verified: false };
    if (from === to) return { n: 0, routes: [], fare: 0, currency: null, verified: true };
    const direct = R.routes.filter((r) => on(r, from) && on(r, to))
      .map((r) => ({ n: 1, routes: [r[0]], fare: r[3], currency: r[4] || null, verified: Boolean(r[5]) }));
    if (direct.length) return cheapest(direct);
    const two = [];
    for (const a of R.routes) {
      if (!on(a, from)) continue;
      for (const b of R.routes) {
        if (a === b || !on(b, to) || !a[2].some((s) => on(b, s))) continue;
        // never add fares in different currencies
        const same = a[3] != null && b[3] != null && a[4] === b[4];
        two.push({ n: 2, routes: [a[0], b[0]], fare: same ? a[3] + b[3] : null, currency: same ? a[4] : null, verified: Boolean(a[5] && b[5]), known: a[3] != null && b[3] != null, cost: (a[3] || 0) + (b[3] || 0) });
      }
    }
    return two.length ? cheapest(two) : { n: null, routes: [], fare: null, currency: null, verified: false };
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
