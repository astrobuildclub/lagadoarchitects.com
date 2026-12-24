// Eenmalig (24 dec 2026): "Ontmoet het team" op Contact van een dienstenblok naar het blok Team.
// "Naam - Rol" in de titel wordt naam en rol; beeld en tekst gaan ongewijzigd mee. Social links vult de redactie in.
// Pas draaien als het nieuwe Team-blok online staat: de oude site toont het in de oude opmaak.
// Gepubliceerd en concept. Herhaalbaar: is het blok al omgezet, dan gebeurt er niets.
//
//   npx tsx --env-file-if-exists=.env scripts/sanity/2026-12-24-contact-team.ts [--dry-run]
import { createClient } from '@sanity/client';

type Dienst = { _key: string; titel?: string; tekst?: unknown[]; beeld?: { asset?: unknown } };
type Blok = { _key: string; _type: string; kop?: string; items?: Dienst[] };

const BLOK = 'd7ce95bcb3b4';

const client = createClient({
  projectId: process.env.PUBLIC_SANITY_PROJECT_ID || 'unque637',
  dataset: process.env.PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2025-01-01',
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

const dryRun = process.argv.includes('--dry-run');

function naarTeam({ _key, kop, items = [] }: Blok) {
  const personen = items.map(({ _key, titel = '', tekst, beeld }) => {
    const [naam, ...rol] = titel.split(' - ');
    return {
      _key,
      _type: 'teamlid',
      naam: naam.trim(),
      ...(rol.length && { rol: rol.join(' - ').trim() }),
      ...(beeld?.asset ? { foto: beeld } : {}),
      ...(tekst && { bio: tekst }),
    };
  });
  return { _key, _type: 'team', ...(kop && { kop }), personen };
}

async function main() {
  const docs = await client.fetch<{ _id: string; _rev: string; blok: Blok | null }[]>(
    `*[_id in ["contact", "drafts.contact"]]{ _id, _rev, "blok": blocks[_key == $key && _type == "services"][0] }`,
    { key: BLOK },
    { perspective: 'raw' },
  );

  const tx = client.transaction();
  let aantal = 0;
  for (const { _id, _rev, blok } of docs) {
    if (!blok) continue;
    aantal++;
    const team = naarTeam(blok);
    console.log(_id, team.kop, team.personen.map((p) => `${p.naam} | ${p.rol ?? '-'} | foto: ${p.foto ? 'ja' : 'nee'} | alinea's: ${p.bio?.length ?? 0}`));
    // ifRevisionId: niet overschrijven als iemand intussen in de Studio werkt.
    tx.patch(_id, (p) => p.ifRevisionId(_rev).set({ [`blocks[_key=="${BLOK}"]`]: team }));
  }

  if (!aantal) console.log('Niets te doen.');
  else if (dryRun) console.log(`${aantal} documenten (dry run).`);
  else {
    await tx.commit();
    console.log(`Klaar: ${aantal} documenten.`);
  }
}

main();
