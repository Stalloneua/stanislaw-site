// Hero road: drives by itself, drives to a year on request, can be paused.
// The six years are painted three times in a row, so one lap (LAP px) ends on the same picture it began with.
import { calm, onCalmChange } from './motion-pref';

const SPEED = 190; // px of road per second while cruising

export function initHero() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const track = hero?.querySelector<HTMLElement>('[data-road-track]');
  const controls = hero?.querySelector<HTMLElement>('.hud__ctl');
  const toggle = hero?.querySelector<HTMLButtonElement>('[data-toggle]');
  if (!hero || !track || !controls || !toggle || typeof track.animate !== 'function') return;

  const lines = [...hero.querySelectorAll<HTMLElement>('[data-line]')];
  const chips = [...hero.querySelectorAll<HTMLButtonElement>('[data-go]')];
  const status = hero.querySelector<HTMLElement>('[data-hud-status]');
  const STEP = Number(track.dataset.step);
  const COUNT = Number(track.dataset.years);
  const LAP = STEP * COUNT;

  let pos = LAP;
  let current = 0;
  let running = false;
  let wanted = false; // the visitor (or the autostart) wants the road to cruise whenever it is on screen
  let onScreen = true;
  let anim: Animation | null = null;
  let tick = 0;
  let autostart = 0;

  const wrap = (p: number) => ((p % LAP) + LAP) % LAP;
  const yearAt = (p: number) => Math.floor((p + 580) / STEP) % COUNT;
  const where = () => {
    const m = /matrix\(([^)]+)\)/.exec(getComputedStyle(track).transform);
    const y = m ? parseFloat(m[1].split(',')[5]) : NaN;
    return Number.isNaN(y) ? pos : y;
  };
  const place = (p: number) => {
    pos = p;
    track.style.transform = `translateY(${p}px)`;
  };
  const halt = () => {
    clearTimeout(autostart);
    clearInterval(tick);
    anim?.cancel();
    anim = null;
  };
  const show = (i: number) => {
    current = i;
    lines.forEach((l, k) => l.classList.toggle('is-on', k === i));
    chips.forEach((c, k) => c.setAttribute('aria-pressed', String(k === i)));
  };
  const setRunning = (on: boolean) => {
    running = on;
    toggle.dataset.run = String(on);
    toggle.setAttribute('aria-label', (on ? toggle.dataset.pause : toggle.dataset.play) ?? '');
  };

  const cruise = () => {
    const from = wrap(where());
    halt();
    place(from);
    anim = track.animate([{ transform: `translateY(${from}px)` }, { transform: `translateY(${from + LAP}px)` }], {
      duration: (LAP / SPEED) * 1000,
      iterations: Infinity,
      easing: 'linear',
    });
    tick = window.setInterval(() => {
      const i = yearAt(where());
      if (i !== current) show(i);
    }, 200);
    setRunning(true);
  };
  const stop = () => {
    const p = where();
    halt();
    place(p);
    show(yearAt(p));
    setRunning(false);
  };
  const driveTo = (i: number) => {
    let from = wrap(where());
    halt();
    if (from < LAP / 2) from += LAP;
    // the same year is painted in every lap: take the nearest one
    let best = i * STEP;
    for (let lap = 1; lap <= 2; lap++) {
      const candidate = i * STEP + lap * LAP;
      if (candidate <= 2 * LAP && Math.abs(candidate - from) < Math.abs(best - from)) best = candidate;
    }
    place(best);
    if (!calm()) {
      const seconds = Math.max(0.9, Math.min(1.9, Math.abs(best - from) / 1400));
      anim = track.animate([{ transform: `translateY(${from}px)` }, { transform: `translateY(${best}px)` }], {
        duration: seconds * 1000,
        easing: 'cubic-bezier(.5,0,.15,1)',
      });
    }
    show(i);
    setRunning(false);
  };

  chips.forEach((chip, i) =>
    chip.addEventListener('click', () => {
      wanted = false;
      driveTo(i);
      if (status) status.textContent = lines[i]?.textContent ?? '';
    }),
  );
  toggle.addEventListener('click', () => {
    wanted = !running;
    if (running) stop();
    else cruise();
  });
  controls.hidden = false;

  // Nobody watches a road that is off screen: rest there, carry on when it is back.
  const rest = () => {
    if (running) stop();
  };
  const resume = () => {
    if (wanted && !running && onScreen && !document.hidden) cruise();
  };
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) resume();
    else rest();
  }).observe(track.closest('.road3d')!);
  document.addEventListener('visibilitychange', () => (document.hidden ? rest() : resume()));
  onCalmChange(() => {
    if (calm()) {
      wanted = false;
      rest();
    }
  });

  if (!calm()) {
    autostart = window.setTimeout(() => {
      wanted = true;
      resume();
    }, 1400);
  }
}
