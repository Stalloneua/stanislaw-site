// Expertise as a six-speed gate. The knob travels the way a real lever does:
// out of the gear to neutral, across, then into the new gear.
import { calm } from './motion-pref';

export function initGearbox() {
  const box = document.querySelector<HTMLElement>('[data-gearbox]');
  if (!box) return;
  const buttons = [...box.querySelectorAll<HTMLButtonElement>('[data-shift]')];
  const panes = [...box.querySelectorAll<HTMLElement>('[data-pane]')];
  let gear = 0;
  let column = 0;
  let t1 = 0;
  let t2 = 0;
  let demo = 0;

  const show = (i: number) => {
    gear = i;
    buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    panes.forEach((p, k) => p.classList.toggle('is-on', k === i));
  };
  const shift = (i: number) => {
    clearTimeout(t1);
    clearTimeout(t2);
    const toColumn = Math.floor(i / 2);
    const row = i % 2 ? 'd' : 'u';
    if (calm() || toColumn === column) {
      column = toColumn;
      box.dataset.col = String(toColumn);
      box.dataset.row = row;
      show(i);
      return;
    }
    box.dataset.row = 'n';
    t1 = window.setTimeout(() => {
      column = toColumn;
      box.dataset.col = String(toColumn);
      t2 = window.setTimeout(() => {
        box.dataset.row = row;
        show(i);
      }, 170);
    }, 150);
  };

  box.classList.add('is-live');
  document.querySelector<HTMLElement>('[data-gear-hint]')?.removeAttribute('hidden');
  buttons.forEach((b, i) => b.addEventListener('click', () => shift(i)));

  // Show how it works once: go through the gears while the block is on screen.
  // Any touch, hover or focus hands the lever to the visitor for good.
  const stopDemo = () => {
    clearInterval(demo);
    demo = -1;
  };
  for (const type of ['pointerenter', 'pointerdown', 'focusin'] as const) box.addEventListener(type, stopDemo);
  if (calm()) return;
  new IntersectionObserver(
    ([entry]) => {
      if (demo === -1) return;
      clearInterval(demo);
      if (!entry.isIntersecting) return;
      let left = buttons.length;
      demo = window.setInterval(() => {
        shift((gear + 1) % buttons.length);
        if (--left <= 0) stopDemo();
      }, 3200);
    },
    { threshold: 0.6 },
  ).observe(box);
}
