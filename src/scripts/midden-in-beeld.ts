// Touch: het element dat het dichtst bij het midden van het scherm staat gaat open (`.is-open`, de
// hoverstand), één tegelijk. Met `perRij` gaat de hele rij van dat element open. Gebruikt door de projectkaarten op de home (project-card.ts) en
// de diensten met beeld (diensten-raster.ts).
//
// Hoe het werkt:
// - Kandidaten zijn de elementen in de middelste strook van het scherm (IntersectionObserver,
//   rootMargin -30% boven en onder). Is er geen kandidaat, dan staat er niets open.
// - Bij scrollen kiezen we opnieuw, hooguit één keer per frame (requestAnimationFrame). Scrol je van een
//   element af, dan gaat het dicht en het volgende open.
// - `perRij`: elementen met dezelfde bovenkant horen bij dezelfde rij. Op een telefoon (één kolom) is dat er
//   één, op een tablet lichten de buren mee op; anders zou per rij steeds maar één element aan de beurt komen.
// - De aanroeper bepaalt wanneer dit draait (alleen zonder hover, niet bij reduced motion).
// - Opruimen gaat via het `signal`: bij abort stoppen observer, scroll-listener en frame.
export function volgMidden(elementen: HTMLElement[], signal: AbortSignal, { perRij = false } = {}) {
  if (!elementen.length) return;
  const zichtbaar = new Set<Element>();
  let actief: Element[] = [];
  let frame = 0;

  const kies = () => {
    frame = 0;
    const midden = window.innerHeight / 2;
    let beste: Element | undefined;
    let afstand = Infinity;
    zichtbaar.forEach((el) => {
      const { top, height } = el.getBoundingClientRect();
      const d = Math.abs(top + height / 2 - midden);
      if (d < afstand) [beste, afstand] = [el, d];
    });
    const top = beste?.getBoundingClientRect().top;
    const open = [...zichtbaar].filter(
      (el) => el === beste || (perRij && Math.abs(el.getBoundingClientRect().top - top!) < 2),
    );
    actief.filter((el) => !open.includes(el)).forEach((el) => el.classList.remove('is-open'));
    open.forEach((el) => el.classList.add('is-open'));
    actief = open;
  };
  const plan = () => {
    if (!frame) frame = requestAnimationFrame(kies);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? zichtbaar.add(e.target) : zichtbaar.delete(e.target)));
      plan();
    },
    { rootMargin: '-30% 0px -30% 0px' },
  );
  elementen.forEach((el) => observer.observe(el));
  window.addEventListener('scroll', plan, { passive: true, signal });
  signal.addEventListener('abort', () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
  });
}
