// Recommendations strip: a native horizontal scroller (touch, trackpad, keyboard work by themselves)
// plus two buttons and dragging with a mouse.
export function initStrip() {
  const strip = document.querySelector<HTMLElement>('[data-strip]');
  const controls = document.querySelector<HTMLElement>('[data-strip-ctl]');
  const prev = controls?.querySelector<HTMLButtonElement>('[data-strip-prev]');
  const next = controls?.querySelector<HTMLButtonElement>('[data-strip-next]');
  if (!strip || !controls || !prev || !next) return;

  const step = () => {
    const cards = strip.querySelectorAll<HTMLElement>('.ref');
    return cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : strip.clientWidth * 0.8;
  };
  const sync = () => {
    prev.disabled = strip.scrollLeft <= 2;
    next.disabled = strip.scrollLeft >= strip.scrollWidth - strip.clientWidth - 2;
  };
  prev.addEventListener('click', () => strip.scrollBy({ left: -step() }));
  next.addEventListener('click', () => strip.scrollBy({ left: step() }));
  strip.addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', sync);
  controls.hidden = false;
  strip.classList.add('is-live');
  sync();

  let down = false;
  let startX = 0;
  let startLeft = 0;
  let travelled = 0;
  strip.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true;
    startX = e.clientX;
    startLeft = strip.scrollLeft;
    travelled = 0;
  });
  addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    travelled = Math.max(travelled, Math.abs(dx));
    if (travelled < 5) return;
    if (!strip.classList.contains('is-dragging')) {
      strip.classList.add('is-dragging');
      getSelection()?.removeAllRanges();
    }
    strip.scrollLeft = startLeft - dx;
  });
  const release = () => {
    if (!down) return;
    down = false;
    strip.classList.remove('is-dragging');
  };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  strip.addEventListener('dragstart', (e) => e.preventDefault());
  // a drag must not count as a click on a link inside a card
  strip.addEventListener(
    'click',
    (e) => {
      if (travelled >= 5) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
}
