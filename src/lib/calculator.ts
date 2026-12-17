import type { Locale } from '../routes.ts';

export interface Input {
  units: number;
  cost: number;
  a: number;
  b: number;
}
export type Field = keyof Input;
export type Problem = 'positive' | 'integer' | 'decimals' | 'large';

export const example: Input = { units: 12, cost: 15000, a: 30, b: 45 };

const limits: Record<Field, number> = { units: 100_000, cost: 10_000_000, a: 3650, b: 3650 };

/** Reads a number the way people type it in each language. Returns the problem instead of guessing. */
export function parseField(field: Field, raw: string, lang: Locale): { value: number } | { problem: Problem } {
  let text = raw.replace(/[\s  ]/g, '');
  if (lang === 'en' && /^\d{1,3}(,\d{3})+(\.\d*)?$/.test(text)) text = text.replace(/,/g, '');
  text = text.replace(',', '.');
  if (!/^\d+(\.\d*)?$|^\.\d+$/.test(text)) return { problem: 'positive' };
  const value = Number(text);
  if (!(value > 0)) return { problem: 'positive' };
  if (value > limits[field]) return { problem: 'large' };
  const decimals = text.split('.')[1]?.length ?? 0;
  if (field === 'cost') return decimals > 2 ? { problem: 'decimals' } : { value };
  return Number.isInteger(value) ? { value } : { problem: 'integer' };
}

export function calculate({ units, cost, a, b }: Input) {
  const variant = (days: number) => ({ days, stock: (units * days) / 30, cash: (units * days * cost) / 30 });
  const first = variant(a);
  const second = variant(b);
  return { a: first, b: second, difference: second.cash - first.cash };
}

const tidy = (s: string) => s.replace(/-/g, '−');

export function formatStock(value: number, lang: Locale) {
  return new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }).format(value);
}

/** "$180,000" in English, "180 000 USD" elsewhere. Rounding happens only here. */
export function formatCash(value: number, lang: Locale, signed = false) {
  const rounded = Math.round(value) || 0;
  const number = new Intl.NumberFormat(lang, { useGrouping: true, maximumFractionDigits: 0 }).format(Math.abs(rounded));
  const sign = rounded < 0 ? '-' : signed && rounded > 0 ? '+' : '';
  return tidy(lang === 'en' ? `${sign}$${number}` : `${sign}${number} USD`);
}
