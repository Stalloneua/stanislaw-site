// Timeline road: the page scroll is the accelerator. The stop that crosses the reference
// line becomes current, and its year is the one painted right in front of the driver.
import { motionValue, springValue } from 'motion';
import { calm } from './motion-pref';

export function initTimeline() {
  const root = document.querySelector<HTMLElement>('[data-timeline]');
  const track = root?.querySelector<HTMLElement>('[data-road-track]');
  const scene = root?.querySelector<HTMLElement>('.tl__scene');
  const list = root?.querySelector<HTMLElement>('.tl__list');
  if (!root || !track || !scene || !list) return;
  const stops = [...list.querySelectorAll<HTMLElement>('[data-stop]')];
  if (stops.length < 2) return;
  const STEP = Number(track.dataset.step);

  const target = motionValue(0);
  const road = springValue(target, { stiffness: 120, damping: 28 });
  road.on('change', (v) => {
    track.style.transform = `translateY(${v}px)`;
  });

  let centres: number[] = [];
  let active = -1;
  let frame = 0;

  const measure = () => {
    centres = stops.map((s) => s.offsetTop + s.offsetHeight / 2);
  };
  // On wide screens the road stands beside the list; on narrow ones it is a band above it.
  const referenceLine = () => {
    const band = scene.getBoundingClientRect();
    const beside = band.left > list.getBoundingClientRect().left + 40;
    return beside ? innerHeight * 0.45 : band.bottom + (innerHeight - band.bottom) * 0.3;
  };
  const update = () => {
    frame = 0;
    const y = referenceLine() - list.getBoundingClientRect().top;
    const last = centres.length - 1;
    let at = 0;
    if (y >= centres[last]) at = last;
    else if (y > centres[0]) {
      let k = 0;
      while (y > centres[k + 1]) k++;
      at = k + (y - centres[k]) / (centres[k + 1] - centres[k]);
    }
    const nearest = Math.round(at);
    if (nearest !== active) {
      active = nearest;
      stops.forEach((s, k) => s.classList.toggle('is-on', k === nearest));
    }
    if (calm()) {
      target.jump(nearest * STEP);
      road.jump(nearest * STEP);
    } else target.set(at * STEP);
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  root.classList.add('is-live');
  if (!calm()) root.querySelector<HTMLElement>('[data-tl-hint]')?.removeAttribute('hidden');
  measure();
  update();
  new ResizeObserver(() => {
    measure();
    schedule();
  }).observe(list);
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      addEventListener('scroll', schedule, { passive: true });
      schedule();
    } else removeEventListener('scroll', schedule);
  }).observe(root);
  addEventListener('resize', schedule);
}
