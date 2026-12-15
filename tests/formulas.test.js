const assert = require('node:assert/strict');

const IPFR_SCALE = { first: 100, second: 85, third: 75, fourth: 65, fifth: 55, unplaced: 5, zero: 0 };
function ipfr(values) {
  if (!Array.isArray(values) || values.length !== 5 || values.some(v => !Number.isFinite(v))) return null;
  return (5 * values[0] + 4 * values[1] + 3 * values[2] + 2 * values[3] + values[4]) / 15;
}
function sg(indicators) {
  const weights = [16,12,7,12,5,6,9,7,4,4,2,5,3,8];
  if (!Array.isArray(indicators) || indicators.length !== weights.length || indicators.some(v => !Number.isFinite(v))) return null;
  return weights.reduce((sum, weight, i) => sum + weight * indicators[i], 0) / 100;
}

assert.equal(ipfr([100, 75, 85, 45, 65]), 80.66666666666667);
assert.equal(ipfr([100, 100, 100, 100, 100]), 100);
assert.equal(ipfr([0, 0, 0, 0, 0]), 0);
assert.equal(ipfr([100, 75]), null);
assert.equal(sg(new Array(14).fill(100)), 100);
assert.equal(sg(new Array(14).fill(0)), 0);
assert.equal(sg(new Array(14).fill(50)), 50);
assert.equal(sg([100, ...new Array(13).fill(0)]), 16);
console.log('FORMULAS_TEST_OK');
