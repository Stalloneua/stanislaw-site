// Depth while scrolling: two photos in "About" move at different speeds,
// and the Zaporozhets photo moves a little slower than its frame.
import { scroll } from 'motion';
import { calm } from './motion-pref';

const whileOnScreen = { offset: ['start end', 'end start'] as ['start end', 'end start'] };

export function initDrift() {
  if (calm()) return;
  if (matchMedia('(min-width: 960px)').matches) {
    document.querySelectorAll<HTMLElement>('[data-drift]').forEach((el) => {
      const px = Number(el.dataset.drift);
      scroll(
        (progress: number) => {
          el.style.transform = `translateY(${((1 - 2 * progress) * px).toFixed(1)}px)`;
        },
        { target: el, ...whileOnScreen },
      );
    });
  }
  document.querySelectorAll<HTMLElement>('[data-depth]').forEach((frame) => {
    const img = frame.querySelector('img');
    if (!img) return;
    frame.classList.add('is-deep');
    scroll(
      (progress: number) => {
        img.style.transform = `translateY(${((2 * progress - 1) * 6).toFixed(2)}%)`;
      },
      { target: frame, ...whileOnScreen },
    );
  });
}
