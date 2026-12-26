const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(new URL('../app.js', `file://${__filename}`), 'utf8');
const snippets = [
  source.match(/const fromISO=.*?;\n/)[0],
  source.match(/const daysBetween=.*?;\n/)[0],
  source.match(/const addDays=.*?;\n/)[0],
  source.match(/function durationBreakdown\(a,b\)\{.*?\n/)[0],
  source.match(/function ageOn\(dob,on\)\{.*?\n/)[0],
].join('\n');
const ctx = vm.createContext({ Date, Math, today: () => '2026-12-26' });
vm.runInContext(`${snippets}\nthis.calc={fromISO,daysBetween,addDays,durationBreakdown,ageOn};`, ctx);
const calc = ctx.calc;

test('inclusive calendar count handles leap day', () => {
  assert.equal(calc.daysBetween('2024-02-28', '2024-02-29'), 2);
  assert.equal(calc.daysBetween('2024-02-29', '2024-02-29'), 1);
});

test('date addition crosses month and leap-year boundaries', () => {
  assert.equal(calc.addDays('2024-02-28', 1), '2024-02-29');
  assert.equal(calc.addDays('2024-02-29', 1), '2024-03-01');
});

test('calendar duration reports years, months, and remaining days', () => {
  assert.deepEqual({ ...calc.durationBreakdown('2023-01-31', '2024-03-01') }, { years: 1, months: 1, days: 1 });
});

test('age on selected maturity date does not assume a maturity age', () => {
  assert.equal(calc.ageOn('2000-12-27', '2020-12-26'), 19);
  assert.equal(calc.ageOn('2000-12-26', '2020-12-26'), 20);
  assert.equal(calc.ageOn('2020-01-01', '2019-12-31'), null);
});

test('calendar month conversion clamps month ends and uses exact elapsed days', () => {
  const monthSource = source.match(/function monthDays\(unit,amount\)\{.*?\n/)[0];
  const monthCtx = vm.createContext({ Date, Math, Number, today: () => '2026-03-31' });
  vm.runInContext(`${snippets.split('\n').slice(0, 1).join('\n')}\n${monthSource}\nthis.monthDays=monthDays;`, monthCtx);
  assert.equal(monthCtx.monthDays('months', 1), 31);
  assert.equal(monthCtx.monthDays('years', 1), 365);
  assert.equal(monthCtx.monthDays('prayers', 12), 12);
});
