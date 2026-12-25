// The three "where to go" cards lean towards the pointer and spring back when it leaves.
import { springValue } from 'motion';
import { calm } from './motion-pref';

const PULL = 9; // px at the very edge of a card

export function initMagnet() {
  if (calm() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-magnet]').forEach((card) => {
    const x = springValue(0, { stiffness: 260, damping: 20 });
    const y = springValue(0, { stiffness: 260, damping: 20 });
    const paint = () => {
      card.style.transform = `translate(${x.get().toFixed(2)}px, ${y.get().toFixed(2)}px)`;
    };
    x.on('change', paint);
    y.on('change', paint);
    let box: DOMRect | null = null;
    card.addEventListener('pointerenter', () => {
      box = card.getBoundingClientRect();
    });
    card.addEventListener('pointermove', (e) => {
      if (!box) return;
      x.set(((e.clientX - (box.left + box.width / 2)) / (box.width / 2)) * PULL);
      y.set(((e.clientY - (box.top + box.height / 2)) / (box.height / 2)) * PULL);
    });
    card.addEventListener('pointerleave', () => {
      box = null;
      x.set(0);
      y.set(0);
    });
  });
}
