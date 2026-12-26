// Everything that moves on the page. Each block works without this file:
// the texts are in the HTML, and the scripts only add the motion and the controls.
import { initMenu } from './menu';
import { initHero } from './hero';
import { initGearbox } from './gearbox';
import { initTimeline } from './timeline';
import { initStrip } from './strip';
import { initReveal } from './reveal';
import { initDrift } from './drift';
import { initMagnet } from './magnet';
import { initCopy } from './copy';
import { initVideo } from './video';
import { initTilt } from './tilt';

document.documentElement.classList.add('js');
for (const init of [initMenu, initHero, initGearbox, initTimeline, initStrip, initReveal, initDrift, initMagnet, initCopy, initVideo, initTilt]) {
  try {
    init();
  } catch (error) {
    console.error(error);
  }
}
