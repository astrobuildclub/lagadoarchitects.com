// Eenmalig (23 dec 2026): footer-credit van "Website: allthis.digital" naar "website by mieras.xyz".
// Gepubliceerd en concept. Herhaalbaar: zonder link naar allthis.digital gebeurt er niets.
//
//   npx tsx --env-file-if-exists=.env scripts/sanity/2026-12-23-footer-credit.ts [--dry-run]
import { createClient } from '@sanity/client';

type Span = { _key: string; text: string; marks?: string[] };
type Blok = { _key: string; children?: Span[]; markDefs?: { _key: string; href?: string }[] };
type Kolom = { _key: string; tekst?: Blok[] };

const client = createClient({
  projectId: process.env.PUBLIC_SANITY_PROJECT_ID || 'unque637',
  dataset: process.env.PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2025-01-01',
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

const dryRun = process.argv.includes('--dry-run');

async function main() {
  const docs = await client.fetch<{ _id: string; _rev: string; kolommen?: Kolom[] }[]>(
    `*[_id in ["siteSettings", "drafts.siteSettings"]]{ _id, _rev, "kolommen": footer.kolommen }`,
    {},
    { perspective: 'raw' },
  );

  const tx = client.transaction();
  let aantal = 0;
  for (const { _id, _rev, kolommen } of docs) {
    const set: Record<string, string> = {};
    for (const kolom of kolommen ?? []) {
      for (const blok of kolom.tekst ?? []) {
        const link = blok.markDefs?.find((m) => m.href?.includes('allthis.digital'));
        if (!link) continue;
        const pad = `footer.kolommen[_key=="${kolom._key}"].tekst[_key=="${blok._key}"]`;
        const spans = blok.children ?? [];
        const i = spans.findIndex((s) => s.marks?.includes(link._key));
        const voor = spans[i - 1];
        if (i < 0 || !voor?.text.endsWith('Website: ')) throw new Error(`${_id}: onverwachte opbouw van de credit`);
        set[`${pad}.children[_key=="${voor._key}"].text`] = voor.text.replace(/Website: $/, 'website by ');
        set[`${pad}.children[_key=="${spans[i]._key}"].text`] = 'mieras.xyz';
        set[`${pad}.markDefs[_key=="${link._key}"].href`] = 'https://mieras.xyz/';
      }
    }
    if (!Object.keys(set).length) continue;
    aantal++;
    console.log(_id, set);
    // ifRevisionId: niet overschrijven als iemand intussen in de Studio werkt.
    tx.patch(_id, (p) => p.ifRevisionId(_rev).set(set));
  }

  if (!aantal) console.log('Niets te doen.');
  else if (dryRun) console.log(`${aantal} documenten (dry run).`);
  else {
    await tx.commit();
    console.log(`Klaar: ${aantal} documenten.`);
  }
}

main();
