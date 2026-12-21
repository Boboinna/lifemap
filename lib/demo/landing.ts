/* eslint-disable */
// @ts-nocheck
// Brings the landing page to life: photos, journey replay and postcard maker.
import { $, $$, LOGO, paint, mkMap, demoMems, composer } from './shared';

export function startLanding(): () => void {
  $$('[data-logo]').forEach(e => (e.innerHTML = LOGO));
  composer($('#lpc'), null);
  const map = mkMap($('#lmap'), demoMems(), { fan: 1 });
  paint();
  let t;
  $('#heroReplay').onclick = () => { $('#replay').scrollIntoView(); t = setTimeout(map.replay, 700); };
  return () => { clearTimeout(t); map.pause(); };
}
