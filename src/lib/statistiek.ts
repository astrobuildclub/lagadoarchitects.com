// Klikken op een mailadres of telefoonnummer tellen als event in Umami (cookieloos, geen toestemming nodig).
// Eén listener op document vangt álle mailto:/tel:-links, ook die uit Sanity (tekstblokken, footer), en
// blijft werken na een page swap van de ClientRouter. Zonder Umami (dev, Studio-preview, ander domein,
// andere dienst) bestaat window.umami niet en gebeurt er niets.

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string>) => void };
  }
}

/** Waar de link stond: header, footer of het blok (eerste class van de section), anders "pagina". */
function plek(link: HTMLAnchorElement): string {
  // section[class]: kolommen binnen een blok (Contactgegevens) zijn kale <section>s; het blok zelf heeft een class.
  const ouder = link.closest('header, footer, section[class]');
  if (!ouder) return 'pagina';
  if (ouder.matches('header, footer')) return ouder.tagName.toLowerCase();
  return ouder.classList[0] ?? 'pagina';
}

export function initStatistiek() {
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="mailto:"], a[href^="tel:"]');
    if (!link || !window.umami) return;
    const soort = link.protocol === 'mailto:' ? 'contact-mail' : 'contact-telefoon';
    window.umami.track(soort, { plek: plek(link), pagina: location.pathname });
  });
}
