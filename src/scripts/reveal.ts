// Things that draw themselves once when they scroll into view: the charts, the family tree
// and the figures that count up to their value. The final state is already in the HTML.
import { inView } from 'motion';
import { calm } from './motion-pref';

const COUNT_MS = 1500;
const easeOut = (t: number) => 1 - (1 - t) ** 4;

function countUp(node: HTMLElement) {
  const end = Number(node.dataset.count);
  const decimals = Number(node.dataset.decimals ?? 0);
  const final = node.textContent ?? '';
  if (!Number.isFinite(end)) return;
  const format = new Intl.NumberFormat(document.documentElement.lang || 'uk', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: 'always',
  } as Intl.NumberFormatOptions);
  node.style.display = 'inline-block';
  node.style.minWidth = `${node.offsetWidth}px`; // the row must not jump while digits change
  const started = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - started) / COUNT_MS);
    node.textContent = t < 1 ? format.format(end * easeOut(t)) : final;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function initReveal() {
  inView(
    '[data-reveal]',
    (el) => {
      el.classList.add('is-in');
      if (!calm()) el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
    },
    { amount: 0.4 },
  );
}
