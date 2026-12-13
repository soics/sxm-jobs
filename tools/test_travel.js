// node tools/test_travel.js : self-check for web/travel.js
const assert = require('assert');
global.self = global;
self.SXMJ_ROUTES = {
  districts: [['a', 'A', 'nl', 18.02, -63.05], ['b', 'B', 'nl', 18.04, -63.1], ['c', 'C', 'fr', 18.07, -63.08], ['x', 'X', 'nl', null, null], ['d', 'D', 'fr', 18.08, -63.06]],
  routes: [['r1', 'A-B', ['a', 'b'], 2, 'USD', true], ['r1s', 'A-B short', ['a', 'b'], 1.5, 'USD', false], ['r2', 'B-C', ['b', 'c'], 2, 'USD', true], ['r3', 'C-D', ['c', 'd'], 2, 'EUR', true]],
};
require('../web/travel.js');
const T = self.SXMJ_TRAVEL;
assert.strictEqual(T.buses('a', 'a').n, 0);
assert.deepStrictEqual(T.buses('a', 'b'), { n: 1, routes: ['r1s'], fare: 1.5, currency: 'USD', verified: false });
const ac = T.buses('a', 'c');
assert.strictEqual(ac.n, 2); assert.strictEqual(ac.fare, 3.5);
assert.strictEqual(T.buses('a', 'zz').n, null);
const bd = T.buses('b', 'd'); // USD + EUR legs: no fare total
assert.strictEqual(bd.n, 2); assert.strictEqual(bd.fare, null); assert.strictEqual(bd.currency, null);
assert.strictEqual(T.buses('x', 'a').n, null); // district on no route
assert.strictEqual(T.km('x', 18, -63), null);
assert.strictEqual(T.km('a', '', ''), null);
const k = T.km('a', 18.04, -63.1); // about 5.7 km
assert(k > 5 && k < 6.5, k);
// two changes, mixed currencies: the cheaper pair wins, and the internal cost is not shown as a fare
self.SXMJ_ROUTES.routes.push(['r4', 'B-D long way', ['b', 'x2', 'd'], 5, 'EUR', false]);
const bd2 = T.buses('a', 'd'); assert.deepStrictEqual(bd2.routes.slice(0, 1), ['r1s']);
console.log('travel.js self-check passed');
