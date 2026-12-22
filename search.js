// Search relevance, shared by app.js and tests/search.test.mjs. No DOM and no network.
// SXMJ_SEARCH.score(query, row) is 0 for no match; a title or role match outranks category, employer and area.
// row: { title, ask, cat, names, employer, area, hours }, where cat is the category id and names its labels.
(root => {
  'use strict';
  const fold = s => String(s ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  // Plural s and x are dropped from longer words, so "cooks" and "cook" meet. Short words stay exact: "it" is not "site".
  const words = s => (fold(s).replace(/\b(part|full)time/g, '$1 time').match(/[a-z0-9]+/g) || []).map(w => w.length > 3 ? w.replace(/([^s])[sx]$/, '$1') : w);
  const SMALL = new Set(('a an and at au aux d de des du en et for in l la le les of or ou the un une el los las y del para con het een van bij voor op nan ak pou yon di na i ku pa ' +
    // What people type around the work itself: "cleaning job", "busco trabajo de limpieza", "travay nan kizin".
    'job jobs work working looking need want my me to with near vacancy vacancie vacature vacatures hiring travail emploi emplois cherche recherche poste offre offres je dans avec trabajo trabajos busco buscar empleo empleos quiero necesito vacante vacantes ' +
    'werk baan banen zoek ik in als travay djob mwen chache bezwen m vle trabou trabounan mi buska ta den').split(' '));

  // Reviewed names for the same work, in the site's six languages. cat: the category that is itself that work.
  // not: words beside the match that mean something else (a server in a rack is not a server in a restaurant).
  const GROUPS = [
    { cat: 'it', any: ['it', 'ict', 'informatique', 'informaticien', 'informaticienne', 'helpdesk', 'help desk', 'it support', 'support informatique', 'tech support', 'informatica', 'sistemas', 'automatisering', 'enfomatik'] },
    { any: ['waiter', 'waitress', 'waitresses', 'server', 'waitstaff', 'wait staff', 'waiting tables', 'serveur', 'serveuse', 'service en salle', 'chef de rang', 'mesero', 'mesera', 'camarero', 'camarera', 'ober', 'bediening', 'serveerster', 'seve', 'sevez', 'sirbido'],
      not: ['administrator', 'admin', 'hardware', 'network', 'system', 'windows', 'linux', 'sql', 'web', 'cloud', 'administrateur', 'reseau', 'systeme',
        'database', 'data', 'engineer', 'developer', 'software', 'technician', 'it', 'ict', 'donnees', 'ingenieur', 'ingenieure', 'developpeur', 'developpeuse', 'logiciel', 'technicien', 'informatique'] },
    { any: ['welder', 'welding', 'soudeur', 'soudeuse', 'soudure', 'soldador', 'lasser', 'soude', 'weldo'] },
    { any: ['mechanic', 'mechanics', 'mecanicien', 'mecanicienne', 'mecanique', 'mecanico', 'monteur', 'automonteur', 'mekanisyen', 'mekaniko'] },
    { any: ['cook', 'line cook', 'cuisinier', 'cuisiniere', 'commis de cuisine', 'cocinero', 'cocinera', 'cocina', 'kok', 'kizinye', 'koki', 'kushinero'] },
    { any: ['dishwasher', 'dishwashing', 'kitchen helper', 'kitchen hand', 'steward', 'plongeur', 'plongeuse', 'aide de cuisine', 'commis de cuisine', 'lavaplatos', 'friegaplatos', 'ayudante de cocina', 'afwasser', 'keukenhulp', 'plonje', 'lave vesel', 'lave asyet', 'ed kizin', 'yudante di kushina'] },
    { any: ['shop', 'store', 'boutique', 'magasin', 'tienda', 'winkel', 'boutik', 'magazen', 'tienda di paña', 'retail', 'shop assistant'], cat: 'retail' },
    { any: ['bartender', 'barman', 'barmaid', 'cantinero', 'barkeeper', 'bamann'] },
    { any: ['cleaner', 'cleaning', 'housekeeper', 'housekeeping', 'houseman', 'nettoyage', 'menage', 'femme de chambre', 'valet de chambre', 'femme de menage', 'agent de menage', 'menaj', 'fanm menaj', 'fanm de menaj', 'maid', 'hotel maid', 'chambermaid', 'room attendant', "agent d'entretien", "agent polyvalent d'entretien", 'limpieza', 'limpiadora', 'camarera de piso', 'camarera de hotel', 'camarera de habitaciones', 'mucama', 'schoonmaak', 'schoonmaker', 'schoonmaakster', 'netwayaj', 'limpiesa'] },
    { any: ['driver', 'chauffeur', 'chauffeuse', 'conducteur', 'conductrice', 'conductor', 'conductora', 'chofer', 'bestuurder', 'chofe', 'shofur', 'truck driver', 'lorry driver', 'chauffeur poids lourd', 'conducteur poids lourd', 'camionero', 'vrachtwagenchauffeur', 'chofe kamyon'] },
    { any: ['nurse', 'nursing', 'infirmier', 'infirmiere', 'enfermera', 'enfermero', 'enfermeria', 'verpleegkundige', 'verpleegster', 'enfimye', 'zuster'] },
    { any: ['nursing aide', 'nurse aide', 'nursing assistant', 'aide soignant', 'aide soignante', 'auxiliar de enfermeria', 'verzorgende', 'ed swanyan'] },
    { any: ['cashier', 'caissier', 'caissiere', 'hote de caisse', 'hotesse de caisse', 'cajero', 'cajera', 'kassa', 'kassamedewerker', 'caissiere', 'kesye', 'kashero'] },
    { any: ['accountant', 'accounting', 'bookkeeper', 'comptable', 'comptabilite', 'contador', 'contable', 'contabilidad', 'boekhouder', 'boekhouding', 'kontab', 'kontabilidat'] },
    { any: ['receptionist', 'recepcionist', 'front desk', 'receptionniste', 'recepcion', 'recepcionista', 'receptie', 'receptioniste', 'resepsyon', 'resepsyonis', 'resepshonista'] },
    { any: ['electrician', 'electricien', 'electricienne', 'electricista', 'elektricien', 'elektrisyen', 'elektrisista'] },
    { any: ['plumber', 'plumbing', 'plombier', 'plombiere', 'plomberie', 'plomero', 'fontanero', 'loodgieter', 'plonbye', 'plomer'] },
    { any: ['carpenter', 'carpentry', 'menuisier', 'menuisiere', 'charpentier', 'carpintero', 'timmerman', 'chapant', 'chapantye', 'karpinte'] },
    { any: ['teacher', 'enseignant', 'enseignante', 'professeur', 'maestro', 'maestra', 'profesor', 'profesora', 'leraar', 'lerares', 'docent', 'pwofese'] },
    { any: ['security guard', 'guard', 'guards', 'watchman', 'gardien', 'gardienne', 'guardia', 'gadyen', 'security officer', 'security agent', 'agent de securite', 'vigile', 'guardia de seguridad', 'vigilante', 'beveiliger', 'beveiliging', 'ajan sekirite', 'wardado', 'siguridat'] },
    { any: ['gardener', 'gardening', 'landscaper', 'landscaping', 'jardinier', 'jardiniere', 'jardinero', 'tuinman', 'hovenier', 'jadinye', 'hofinero'] },
    { any: ['mason', 'bricklayer', 'macon', 'maconnerie', 'albanil', 'metselaar', 'metsla'] },
    { any: ['salesperson', 'sales associate', 'sales clerk', 'vendeur', 'vendeuse', 'vendedor', 'vendedora', 'verkoper', 'verkoopster', 'vande', 'bendedo'] },
    { any: ['hairdresser', 'hairstylist', 'coiffeur', 'coiffeuse', 'peluquero', 'peluquera', 'kapper', 'kapster', 'kwafe', 'kwafez'] },
  ].map(g => ({ cat: g.cat, any: g.any.map(words).sort((a, b) => b.length - a.length), not: new Set((g.not || []).flatMap(words)) }));

  const at = (tokens, phrase, i) => phrase.every((w, k) => tokens[i + k] === w);
  const has = (tokens, phrase) => tokens.some((_, i) => at(tokens, phrase, i));

  // Longest known phrase first; every other word stands for itself.
  function parse(query) {
    const tokens = words(query), out = [];
    for (let i = 0; i < tokens.length;) {
      let best = null, size = 0;
      for (const g of GROUPS) for (const p of g.any) if (p.length > size && at(tokens, p, i)) { best = g; size = p.length; }
      // "server administrator" is typed out in full: keep its words instead of widening to restaurant work.
      if (best && !tokens.some(w => best.not.has(w))) { out.push({ ...best, said: tokens.slice(i, i + size) }); i += size; continue; }
      if (!SMALL.has(tokens[i])) out.push({ word: tokens[i] });
      i++;
    }
    if (!tokens.length && String(query ?? '').trim()) return [{ word: query }];   // no Latin letter or digit in it: nothing here can match
    return out.length ? out : tokens.map(word => ({ word }));
  }
  // A vacancy must name the work itself; only the directory of places may lean on its category's label.
  function meets(term, tokens) {
    if (term.any) return term.any.some(p => has(tokens, p)) && !tokens.some(w => term.not.has(w));
    return tokens.some(w => w === term.word || (term.word.length > 3 && w.startsWith(term.word)));
  }

  const WEIGHT = { title: 100, ask: 60, names: 20, employer: 10, area: 10, hours: 10 };
  const parsed = new Map(), split = new WeakMap();
  function score(query, row) {
    if (!parsed.has(query)) { parsed.clear(); parsed.set(query, parse(query)); }
    let fields = split.get(row);
    if (!fields) split.set(row, fields = Object.keys(WEIGHT).map(k => [k, WEIGHT[k], words(row[k])]));
    let total = 1;   // an empty query matches everything equally
    for (const term of parsed.get(query)) {
      let best = term.cat && term.cat === row.cat ? WEIGHT.names : 0;
      for (const [key, weight, tokens] of fields) {
        if (weight <= best) continue;
        // For a vacancy, an employer's name counts only for the words typed: an HR job at a "cabinet comptable" is not accounting.
        if (term.any && row.title && key !== 'title' && key !== 'ask' ? key !== 'names' && has(tokens, term.said) : meets(term, tokens)) best = weight;
      }
      if (!best) return 0;
      total += best;
    }
    return total;
  }

  // One slip apart: a wrong, missing, extra or swapped letter. Two slips in longer words.
  function near(a, b) {
    const max = a.length > 6 ? 2 : 1;
    if (Math.abs(a.length - b.length) > max || a[0] !== b[0]) return 9;
    let before, last = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const line = [i];
      for (let j = 1; j <= b.length; j++) {
        line[j] = Math.min(last[j] + 1, line[j - 1] + 1, last[j - 1] + (a[i - 1] !== b[j - 1]));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) line[j] = Math.min(line[j], before[j - 2] + 1);
      }
      before = last; last = line;
    }
    return last[b.length] <= max ? last[b.length] : 9;
  }
  // For a search that found nothing: the query with each unknown word replaced by the closest word the site knows, or null.
  function correct(query, rows) {
    const seen = new Map();   // word → how often the listings use it, which settles a tie
    const learn = (list, n) => { for (const w of list) if (w.length > 2) seen.set(w, (seen.get(w) || 0) + n); };
    for (const g of GROUPS) for (const p of g.any) learn(p, 5);
    for (const row of rows) for (const key of ['title', 'ask', 'names', 'area', 'employer']) learn(words(row[key]), 1);
    let changed = false;
    const known = [...seen.keys()];
    const out = (fold(query).match(/[a-z0-9]+/g) || []).map(typed => {
      const w = words(typed)[0];
      if (w.length < 4 || SMALL.has(w) || seen.has(w)) return typed;
      let best = null, far = 9;
      for (const k of known) {
        const d = k.startsWith(w) ? .5 : Math.min(near(w, k), near(typed, k));   // half a word is closer than a misspelt one
        if (d < far || (d === far && d < 9 && seen.get(k) > seen.get(best))) { best = k; far = d; }
      }
      if (far === 9) return typed;
      changed = true;
      return best;
    });
    return changed ? out.join(' ') : null;
  }
  root.SXMJ_SEARCH = { score, correct };
})(globalThis);
