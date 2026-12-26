// The classic car photo tilts towards the pointer and springs back when it leaves.
import { springValue } from 'motion';
import { calm } from './motion-pref';

const MAX = 7; // degrees at the edge of the photo

export function initTilt() {
  if (calm() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    const rx = springValue(0, { stiffness: 220, damping: 18 });
    const ry = springValue(0, { stiffness: 220, damping: 18 });
    const paint = () => {
      el.style.transform = `perspective(900px) rotateX(${rx.get().toFixed(2)}deg) rotateY(${ry.get().toFixed(2)}deg)`;
    };
    rx.on('change', paint);
    ry.on('change', paint);
    el.addEventListener('pointermove', (e) => {
      const box = el.getBoundingClientRect();
      ry.set(((e.clientX - box.left) / box.width - 0.5) * 2 * MAX);
      rx.set(-((e.clientY - box.top) / box.height - 0.5) * 2 * MAX);
    });
    el.addEventListener('pointerleave', () => {
      rx.set(0);
      ry.set(0);
    });
  });
}
