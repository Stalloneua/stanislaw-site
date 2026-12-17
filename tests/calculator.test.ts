import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculate, example, formatCash, formatStock, parseField } from '../src/lib/calculator.ts';

const nb = (s: string) => s.replace(/ /g, ' ');

test('the example on the page: 30 to 45 days needs 90,000 more', () => {
  const r = calculate(example);
  assert.deepEqual([r.a.stock, r.a.cash, r.b.stock, r.b.cash, r.difference], [12, 180000, 18, 270000, 90000]);
});
test('a shorter period releases the same amount, equal periods change nothing', () => {
  assert.equal(calculate({ ...example, a: 45, b: 30 }).difference, -90000);
  assert.equal(calculate({ ...example, a: 30, b: 30 }).difference, 0);
});
test('fractional stock is not rounded before the cash is calculated', () => {
  const r = calculate({ units: 5, cost: 10000, a: 15, b: 15 });
  assert.equal(r.a.stock, 2.5);
  assert.equal(r.a.cash, 25000);
});
test('numbers are read the way each language writes them', () => {
  assert.deepEqual(parseField('cost', '15 000,50', 'uk'), { value: 15000.5 });
  assert.deepEqual(parseField('cost', '15000.5', 'pl'), { value: 15000.5 });
  assert.deepEqual(parseField('cost', '15,000', 'en'), { value: 15000 });
  assert.deepEqual(parseField('cost', '1,250,000.75', 'en'), { value: 1250000.75 });
});
test('wrong input is reported, never guessed', () => {
  for (const bad of ['', ' ', '0', '-5', 'abc', '1e5', 'NaN', '0,00', '1,2,3']) {
    assert.deepEqual(parseField('cost', bad, 'uk'), { problem: 'positive' }, bad);
  }
  assert.deepEqual(parseField('units', '2,5', 'uk'), { problem: 'integer' });
  assert.deepEqual(parseField('a', '30.5', 'en'), { problem: 'integer' });
  assert.deepEqual(parseField('cost', '15.555', 'uk'), { problem: 'decimals' });
  assert.deepEqual(parseField('cost', '99999999999999', 'uk'), { problem: 'large' });
});
test('results are written in the format of the language', () => {
  assert.equal(nb(formatCash(90000, 'uk', true)), '+90 000 USD');
  assert.equal(nb(formatCash(-90000, 'pl', true)), '−90 000 USD');
  assert.equal(formatCash(90000, 'en', true), '+$90,000');
  assert.equal(formatCash(-90000, 'en', true), '−$90,000');
  assert.equal(nb(formatCash(0, 'uk', true)), '0 USD');
  assert.equal(formatStock(2.5, 'uk'), '2,5');
  assert.equal(formatStock(2.5, 'en'), '2.5');
});
