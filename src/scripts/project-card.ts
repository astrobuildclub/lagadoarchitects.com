// Projectkaarten (ProjectCard.astro): foto tonen en door de beelden scrubben.
//
// Hoe het werkt:
// - Muis (`hover: hover`): CSS toont bij hover de foto. Bij de eerste pointerenter zetten we de
//   overige beelden uit de <template> in de kaart (zo laden ze pas als iemand ze wil zien).
//   /projecten: de horizontale positie van de muis kiest het beeld (links het eerste, rechts het
//   laatste). Home: elke seconde het volgende beeld. Bij pointerleave terug naar het hero-beeld.
// - Touch (`hover: none`), home: één kaart tegelijk open (`.is-open`, de hoverstand: de foto zonder
//   afdekvlak in de projectvorm), namelijk de kaart die het dichtst bij het midden van het scherm
//   staat. Kandidaten zijn de kaarten in de middelste strook (IntersectionObserver, rootMargin -30%
//   boven en onder); bij scrollen kiezen we opnieuw, hooguit één keer per frame. Scrol je eraf, dan
//   gaat hij dicht en de volgende open. Geen tikstand: een tik opent gewoon het project.
// - Touch, /projecten: elke kaart in de middelste strook staat open (kan er meer dan één zijn).
// - Reduced motion op touch: niets bij scrollen. Op /projecten staat de hoverstand er direct; op de
//   home blijft het afdekvlak staan.
// - In de lijstweergave op /projecten gebeurt er niets; daar hangt het beeld aan de muis (hover-follow.ts).
// - ClientRouter: start op astro:page-load, ruimt op bij astro:before-swap.
const hover = window.matchMedia('(hover: hover)');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
let teardown: (() => void) | undefined;

function initMuis(card: HTMLElement, signal: AbortSignal) {
  const vlak = card.querySelector<HTMLElement>('.project-card__vorm');
  const beelden = card.querySelector<HTMLElement>('.project-card__beelden');
  const template = card.querySelector<HTMLTemplateElement>('template[data-meer-beelden]');
  if (!vlak || !beelden || !template) return;
  let imgs: HTMLImageElement[] = [];
  let actief = 0;

  const zet = (i: number) => {
    if (i === actief) return;
    actief = i;
    imgs.forEach((img, j) => img.classList.toggle('is-actief', j === i));
  };

  card.addEventListener(
    'pointerenter',
    () => {
      if (template.isConnected) {
        beelden.append(template.content.cloneNode(true));
        template.remove();
      }
      imgs = [...beelden.querySelectorAll('img')];
    },
    { signal },
  );
  // Home: geen scrub, maar een diavoorstelling zolang de muis op de kaart staat: elke seconde het
  // volgende beeld, hard (zonder fade), beginnend bij het eerste. Met reduced motion blijft het eerste staan.
  if (card.classList.contains('project-card--vlak')) {
    let timer: number | undefined;
    card.addEventListener(
      'pointerenter',
      () => {
        if (reduce.matches || imgs.length < 2) return;
        timer = window.setInterval(() => zet((actief + 1) % imgs.length), 1000);
      },
      { signal },
    );
    const stop = () => {
      window.clearInterval(timer);
      zet(0);
    };
    card.addEventListener('pointerleave', stop, { signal });
    signal.addEventListener('abort', () => window.clearInterval(timer));
    return;
  }
  card.addEventListener(
    'pointermove',
    (e) => {
      if (card.closest('[data-view="lijst"]')) return;
      const { left, width } = vlak.getBoundingClientRect();
      const pos = Math.min(Math.max((e.clientX - left) / width, 0), 0.999);
      zet(Math.floor(pos * imgs.length));
    },
    { signal },
  );
  card.addEventListener('pointerleave', () => zet(0), { signal });
}

function init() {
  teardown?.();
  const cards = [...document.querySelectorAll<HTMLElement>('.project-card')];
  if (!cards.length) return;
  const ac = new AbortController();
  let observer: IntersectionObserver | undefined;
  let homeObserver: IntersectionObserver | undefined;
  let frame = 0;

  if (hover.matches) {
    cards.forEach((card) => initMuis(card, ac.signal));
  } else {
    const home = cards.filter((card) => card.classList.contains('project-card--vlak'));
    const overig = cards.filter((card) => !home.includes(card));
    if (reduce.matches) {
      overig.forEach((card) => card.classList.add('is-open'));
    } else {
      if (overig.length) {
        observer = new IntersectionObserver(
          (entries) => entries.forEach((e) => e.target.classList.toggle('is-open', e.isIntersecting)),
          { rootMargin: '-30% 0px -30% 0px' },
        );
        overig.forEach((card) => observer!.observe(card));
      }
      if (home.length) {
        const zichtbaar = new Set<Element>();
        let actief: Element | undefined;
        const kies = () => {
          frame = 0;
          const midden = window.innerHeight / 2;
          let beste: Element | undefined;
          let afstand = Infinity;
          zichtbaar.forEach((card) => {
            const { top, height } = card.getBoundingClientRect();
            const d = Math.abs(top + height / 2 - midden);
            if (d < afstand) [beste, afstand] = [card, d];
          });
          if (beste === actief) return;
          actief?.classList.remove('is-open');
          beste?.classList.add('is-open');
          actief = beste;
        };
        const plan = () => {
          if (!frame) frame = requestAnimationFrame(kies);
        };
        homeObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => (e.isIntersecting ? zichtbaar.add(e.target) : zichtbaar.delete(e.target)));
            plan();
          },
          { rootMargin: '-30% 0px -30% 0px' },
        );
        home.forEach((card) => homeObserver!.observe(card));
        window.addEventListener('scroll', plan, { passive: true, signal: ac.signal });
      }
    }
  }

  teardown = () => {
    ac.abort();
    observer?.disconnect();
    homeObserver?.disconnect();
    cancelAnimationFrame(frame);
    teardown = undefined;
  };
}

document.addEventListener('astro:page-load', init);
document.addEventListener('astro:before-swap', () => teardown?.());

export {};
