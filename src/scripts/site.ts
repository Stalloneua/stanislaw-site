import { track, type EventName } from '../lib/events.ts';
import { calculate, formatCash, formatStock, parseField, type Field, type Input } from '../lib/calculator.ts';
import type { Locale } from '../routes.ts';

// ---------- Clicks worth counting ----------
function count(element: HTMLElement) {
  const { event: name, channel, topic, placement, destination, source } = element.dataset;
  const data: Record<string, string> = {};
  if (channel) data.channel = channel;
  if (topic) data.topic = topic;
  if (placement) data.placement = placement;
  if (destination) data.destination = destination;
  if (source) data.source_key = source;
  track(name as EventName, data);
}

// Copy buttons are counted below, and only when the text has really been copied.
document.addEventListener('click', (event) => {
  const link = (event.target as Element).closest<HTMLElement>('[data-event]:not([data-copy])');
  if (link) count(link);
});

// ---------- Copy buttons ----------
for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
  button.hidden = false;
  const status = button.parentElement!.querySelector<HTMLElement>('[data-copy-status]')!;
  let timer = 0;
  button.addEventListener('click', async () => {
    const target = document.getElementById(button.dataset.copy!)!;
    let done = true;
    try {
      await navigator.clipboard.writeText(target.textContent!.trim());
    } catch {
      done = false;
      getSelection()?.selectAllChildren(target);
    }
    if (done) count(button);
    status.textContent = done ? button.dataset.success! : button.dataset.error!;
    clearTimeout(timer);
    timer = window.setTimeout(() => (status.textContent = ''), 6000);
  });
}

// ---------- Mobile menu ----------
const menu = document.querySelector<HTMLDetailsElement>('.menu');
menu?.addEventListener('click', (event) => {
  if ((event.target as Element).closest('a')) menu.open = false;
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menu?.open) return;
  menu.open = false;
  menu.querySelector('summary')!.focus();
});

// ---------- Calculator ----------
const calc = document.querySelector<HTMLElement>('[data-calculator]');
if (calc) {
  const lang = document.documentElement.lang as Locale;
  const form = calc.querySelector('form')!;
  const errors = JSON.parse(calc.dataset.errors!) as Record<string, string>;
  const out = (name: string) => calc.querySelector<HTMLElement>(`[data-out="${name}"]`)!;
  const inputs = [...form.querySelectorAll<HTMLInputElement>('input')];
  let counted = false;

  const update = () => {
    const values = {} as Input;
    let valid = true;
    for (const input of inputs) {
      const field = input.name as Field;
      const result = parseField(field, input.value, lang);
      const message = document.getElementById(`${input.id}-error`)!;
      const problem = 'problem' in result ? errors[result.problem] : '';
      message.textContent = problem;
      input.setAttribute('aria-invalid', String(Boolean(problem)));
      if ('problem' in result) valid = false;
      else values[field] = result.value;
    }
    calc.toggleAttribute('data-invalid', !valid);
    if (!valid) {
      for (const name of ['stock-a', 'cash-a', 'stock-b', 'cash-b', 'difference']) out(name).textContent = '–';
      return false;
    }
    const r = calculate(values);
    out('days-a').textContent = formatStock(r.a.days, lang);
    out('days-b').textContent = formatStock(r.b.days, lang);
    out('stock-a').textContent = formatStock(r.a.stock, lang);
    out('stock-b').textContent = formatStock(r.b.stock, lang);
    out('cash-a').textContent = formatCash(r.a.cash, lang);
    out('cash-b').textContent = formatCash(r.b.cash, lang);
    out('difference').textContent = formatCash(r.difference, lang, true);
    return true;
  };

  form.hidden = false;
  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('input', () => {
    if (update() && !counted) {
      counted = true;
      track('calculator_used', { placement: 'stock_page' });
    }
  });
  form.addEventListener('reset', () => setTimeout(update));
}
