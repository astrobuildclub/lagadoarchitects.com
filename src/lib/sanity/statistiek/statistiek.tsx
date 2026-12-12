// Statistiek in de Studio: een eigen tabblad naast Structuur en Presentation, met de deelpagina van Umami.
// Bron: ~/Code/_standards/snippets/sanity-statistiek (SANITY.md §8). Niet in het project aanpassen:
// `scripts/add-statistiek.sh` overschrijft dit bestand.
//
// De deellink komt uit de site-instellingen (analytics.umamiDeelUrl, CONSENT.md §2), zodat de redactie hem
// zelf beheert. Geen API en geen token: de deelpagina is openbaar voor wie de link heeft.
//
// Gebruik in sanity.config.ts:
//   import { statistiek } from './src/lib/sanity/statistiek/statistiek';
//   plugins: [..., statistiek({ site: 'voorbeeld.nl' })]
import { Button, Card, Flex, Spinner, Text } from '@sanity/ui';
import { useEffect, useState, type ReactNode } from 'react';
import { definePlugin, useClient } from 'sanity';

/** Vaste teksten van de plugin, per taal. */
const TEKSTEN = {
  nl: {
    titel: 'Statistiek',
    bezoekers: (site?: string) => (site ? `Bezoekers op ${site} (Umami, zonder cookies)` : 'Bezoekers (Umami, zonder cookies)'),
    open: 'Open in Umami',
    iframe: 'Bezoekersstatistiek in Umami',
    geenUmami: 'Geen Umami ingesteld',
    geenUmamiUitleg: 'Dit tabblad toont de cijfers van Umami. Kies Umami bij Site-instellingen → Statistiek.',
    geenLink: 'Nog geen deellink',
    geenLinkUitleg:
      'Zet in Umami bij de website de deellink aan (Settings → Websites → Edit → Share URL) en plak die bij Site-instellingen → Statistiek → Umami-deellink.',
    geblokkeerd: ['Laden de cijfers niet? Dan houdt je browser of een adblocker Umami tegen. Gebruik', 'of zet de blokkering uit voor deze site.'],
  },
  en: {
    titel: 'Analytics',
    bezoekers: (site?: string) => (site ? `Visitors on ${site} (Umami, cookieless)` : 'Visitors (Umami, cookieless)'),
    open: 'Open in Umami',
    iframe: 'Visitor statistics in Umami',
    geenUmami: 'Umami is not set up',
    geenUmamiUitleg: 'This tab shows the Umami statistics. Choose Umami in Site settings → Analytics.',
    geenLink: 'No share link yet',
    geenLinkUitleg:
      'In Umami, turn on the share link for the website (Settings → Websites → Edit → Share URL) and paste it in Site settings → Analytics → Umami share link.',
    geblokkeerd: ['No statistics? Your browser or an ad blocker is blocking Umami. Use', 'or allow this site in the blocker.'],
  },
} as const;

type Taal = keyof typeof TEKSTEN;

export interface StatistiekOpties {
  /** Taal van de vaste teksten. Standaard "nl". */
  taal?: Taal;
  /** Naam van het tabblad. Standaard "Statistiek" (nl) of "Analytics" (en). Het adres blijft /admin/statistiek. */
  titel?: string;
  /** Domein in de balk boven de cijfers, bv. "voorbeeld.nl". Leeg = zonder domein. */
  site?: string;
  /** ID van het document met de statistiek-instellingen. Standaard "siteSettings" (SANITY.md §1). */
  documentId?: string;
}

interface Instellingen {
  dienst?: string;
  umamiDeelUrl?: string;
}

/** Eigen iconen, zodat de plugin werkt met elke versie van @sanity/icons (Sanity 3 t/m 6). */
function StatistiekIcoon() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 25 25" fill="none" aria-hidden="true">
      <path d="M5.5 19.5h14M7.5 16.5v-4M11.5 16.5v-7M15.5 16.5v-5M19.5 16.5v-9" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function OpenIcoon() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 25 25" fill="none" aria-hidden="true">
      <path d="M11.5 7.5h-4v10h10v-4M13.5 5.5h6v6M19.5 5.5l-8 8" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function Melding({ children }: { children: ReactNode }) {
  return (
    <Flex align="center" justify="center" height="fill" padding={5}>
      <Card padding={4} radius={2} tone="caution" border style={{ maxWidth: '32rem' }}>
        <Flex direction="column" gap={3}>
          {children}
        </Flex>
      </Card>
    </Flex>
  );
}

function Statistiek({ taal, site, documentId }: { taal: Taal; site?: string; documentId: string }) {
  const t = TEKSTEN[taal];
  const client = useClient({ apiVersion: '2025-01-01' });
  const [instellingen, setInstellingen] = useState<Instellingen | null | undefined>(undefined);

  useEffect(() => {
    let actief = true;
    // Concept vóór gepubliceerd: na het plakken van de link werkt het tabblad meteen, ook vóór publiceren.
    const laad = () =>
      client
        .fetch<Instellingen | null>(
          '*[_id == $id][0].analytics{ dienst, umamiDeelUrl }',
          { id: documentId },
          { perspective: 'drafts' },
        )
        .then((data) => actief && setInstellingen(data ?? null))
        .catch(() => actief && setInstellingen(null));
    laad();
    // Link aangepast in de site-instellingen terwijl dit tabblad open is: opnieuw laden.
    const abonnement = client
      .listen('*[_id in [$id, "drafts." + $id]]', { id: documentId }, { events: ['mutation'], includeResult: false })
      .subscribe(() => laad());
    return () => {
      actief = false;
      abonnement.unsubscribe();
    };
  }, [client, documentId]);

  if (instellingen === undefined) {
    return (
      <Flex align="center" justify="center" height="fill">
        <Spinner muted />
      </Flex>
    );
  }

  if (instellingen?.dienst !== 'umami') {
    return (
      <Melding>
        <Text weight="semibold">{t.geenUmami}</Text>
        <Text size={1}>{t.geenUmamiUitleg}</Text>
      </Melding>
    );
  }

  const url = instellingen.umamiDeelUrl;
  if (!url) {
    return (
      <Melding>
        <Text weight="semibold">{t.geenLink}</Text>
        <Text size={1}>{t.geenLinkUitleg}</Text>
      </Melding>
    );
  }

  // Geen hoogte-keten met percentages: de iframe staat absoluut in een vlak dat de rest van het tabblad vult,
  // met een minimale hoogte als vangnet. Niet lazy: een iframe zonder afmeting laadt dan nooit.
  return (
    <Card height="fill" style={{ display: 'flex', flexDirection: 'column' }}>
      <Card borderBottom paddingX={4} paddingY={2} style={{ flex: 'none' }}>
        <Flex align="center" justify="space-between" gap={3}>
          <Text size={1} muted>
            {t.bezoekers(site)}
          </Text>
          <Button
            as="a"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            mode="bleed"
            fontSize={1}
            padding={2}
            iconRight={OpenIcoon}
            text={t.open}
          />
        </Flex>
      </Card>
      <div style={{ position: 'relative', flex: '1 1 auto', minHeight: '70vh' }}>
        {/* Ligt achter de iframe: zodra Umami laadt, dekt zijn achtergrond dit af. Houdt de browser of een
            adblocker de deelpagina tegen (Umami staat op trackerlijsten), dan blijft deze uitleg zichtbaar. */}
        <Flex align="center" justify="center" padding={5} style={{ position: 'absolute', inset: 0 }}>
          <Text size={1} muted align="center">
            {t.geblokkeerd[0]}{' '}
            <a href={url} target="_blank" rel="noopener noreferrer">
              {t.open}
            </a>{' '}
            {t.geblokkeerd[1]}
          </Text>
        </Flex>
        <iframe
          src={url}
          title={t.iframe}
          referrerPolicy="no-referrer"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
        />
      </div>
    </Card>
  );
}

/** Tabblad Statistiek in de Studio. */
export const statistiek = definePlugin<StatistiekOpties | void>((opties) => {
  const taal = opties?.taal ?? 'nl';
  const titel = opties?.titel ?? TEKSTEN[taal].titel;
  const documentId = opties?.documentId ?? 'siteSettings';
  const Tool = () => <Statistiek taal={taal} site={opties?.site} documentId={documentId} />;

  return {
    name: 'statistiek',
    tools: [{ name: 'statistiek', title: titel, icon: StatistiekIcoon, component: Tool }],
  };
});
