// Dienstenblok, weergave Raster met beelden (Services.astro): het kleurvlak achter een dienst.
// - Muis (`hover: hover`): alleen CSS, het vlak verschijnt bij hover.
// - Touch (`hover: none`): de dienst in het midden van het scherm krijgt het vlak (midden-in-beeld.ts, zelfde
//   logica als de projectkaarten op de home). Staan er op een tablet meer naast elkaar, dan de hele rij.
// - Reduced motion op touch: niets bij scrollen.
// - ClientRouter: start op astro:page-load, ruimt op bij astro:before-swap.
import { volgMidden } from './midden-in-beeld';

const hover = window.matchMedia('(hover: hover)');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
let ac: AbortController | undefined;

function init() {
  ac?.abort();
  if (hover.matches || reduce.matches) return;
  ac = new AbortController();
  volgMidden([...document.querySelectorAll<HTMLElement>('[data-dienst]')], ac.signal, { perRij: true });
}

document.addEventListener('astro:page-load', init);
document.addEventListener('astro:before-swap', () => ac?.abort());
