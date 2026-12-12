// Tabblad Statistiek in de Studio: de deelpagina van Umami in een iframe, naast Structuur en Presentation.
// De link komt uit Site-instellingen → Statistiek → Umami-deellink (ook als concept), zodat de redactie hem
// zelf beheert en hij meegaat als de dienst wisselt. Geen API, geen token: de deelpagina is openbaar.
//
// Gebruik in sanity.config.ts: plugins: [..., statistiek()]
import { ChartUpwardIcon } from '@sanity/icons/ChartUpward';
import { LaunchIcon } from '@sanity/icons/Launch';
import { Button, Card, Flex, Spinner, Stack, Text } from '@sanity/ui';
import { useEffect, useState, type ReactNode } from 'react';
import { definePlugin, useClient } from 'sanity';

interface Instellingen {
  dienst?: string;
  umamiDeelUrl?: string;
}

// Concept vóór gepubliceerd: na plakken van de link werkt het tabblad meteen, ook vóór publiceren.
const QUERY = `*[_id == "siteSettings"][0].analytics{ dienst, umamiDeelUrl }`;

function Melding({ children }: { children: ReactNode }) {
  return (
    <Flex align="center" justify="center" height="fill" padding={5}>
      <Card padding={4} radius={2} tone="caution" border style={{ maxWidth: '32rem' }}>
        <Stack gap={3}>{children}</Stack>
      </Card>
    </Flex>
  );
}

function Statistiek() {
  const client = useClient({ apiVersion: '2025-01-01' });
  const [instellingen, setInstellingen] = useState<Instellingen | null | undefined>(undefined);

  useEffect(() => {
    let actief = true;
    const laad = () =>
      client
        .fetch<Instellingen | null>(QUERY, {}, { perspective: 'drafts' })
        .then((data) => actief && setInstellingen(data ?? null))
        .catch(() => actief && setInstellingen(null));
    laad();
    // Link aangepast in Site-instellingen terwijl dit tabblad open is: opnieuw laden.
    const abonnement = client
      .listen('*[_id in ["siteSettings", "drafts.siteSettings"]]', {}, { events: ['mutation'], includeResult: false })
      .subscribe(() => laad());
    return () => {
      actief = false;
      abonnement.unsubscribe();
    };
  }, [client]);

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
        <Text weight="semibold">Geen Umami ingesteld</Text>
        <Text size={1}>Dit tabblad toont de cijfers van Umami. Kies Umami bij Site-instellingen → Statistiek.</Text>
      </Melding>
    );
  }

  const url = instellingen.umamiDeelUrl;
  if (!url) {
    return (
      <Melding>
        <Text weight="semibold">Nog geen deellink</Text>
        <Text size={1}>
          Zet in Umami bij de website de deellink aan (Settings → Websites → Edit → Share URL) en plak die bij
          Site-instellingen → Statistiek → Umami-deellink.
        </Text>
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
            Bezoekers op lagadoarchitects.com (Umami, zonder cookies)
          </Text>
          <Button
            as="a"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            mode="bleed"
            fontSize={1}
            padding={2}
            iconRight={LaunchIcon}
            text="Open in Umami"
          />
        </Flex>
      </Card>
      <div style={{ position: 'relative', flex: '1 1 auto', minHeight: '70vh' }}>
        {/* Ligt achter de iframe: zodra Umami laadt, dekt zijn achtergrond dit af. Blokkeert de browser of een
            adblocker de deelpagina, dan blijft deze uitleg zichtbaar. */}
        <Flex align="center" justify="center" padding={5} style={{ position: 'absolute', inset: 0 }}>
          <Text size={1} muted align="center">
            Laden de cijfers niet? Dan houdt je browser of een adblocker Umami tegen. Gebruik{' '}
            <a href={url} target="_blank" rel="noopener noreferrer">
              Open in Umami
            </a>{' '}
            of zet de blokkering uit voor deze site.
          </Text>
        </Flex>
        <iframe
          src={url}
          title="Bezoekersstatistiek in Umami"
          referrerPolicy="no-referrer"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
        />
      </div>
    </Card>
  );
}

export const statistiek = definePlugin({
  name: 'lagado-statistiek',
  tools: [{ name: 'statistiek', title: 'Statistiek', icon: ChartUpwardIcon, component: Statistiek }],
});
