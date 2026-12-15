// Eenmalig (15 dec 2026): het veld `vormen` (Tegels in de projectvormen) van het dienstenblok bestaat niet meer;
// de weergave Raster heeft nu altijd beelden in de projectvormen. Haalt de oude waarde weg, zodat de Studio geen
// "onbekend veld" toont. Gedraaid op 15 dec 2026.
// Gepubliceerd en concept. Herhaalbaar: blokken zonder `vormen` worden overgeslagen.
//
//   npx tsx --env-file-if-exists=.env scripts/sanity/2026-12-15-diensten-raster.ts [--dry-run]
import { createClient } from '@sanity/client';

const client = createClient({
  projectId: process.env.PUBLIC_SANITY_PROJECT_ID || 'unque637',
  dataset: process.env.PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2025-01-01',
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

const dryRun = process.argv.includes('--dry-run');

async function main() {
  const docs = await client.fetch<{ _id: string; keys: string[] }[]>(
    `*[count(blocks[_type == "services" && defined(vormen)]) > 0]{
      _id, "keys": blocks[_type == "services" && defined(vormen)]._key
    }`,
    {},
    { perspective: 'raw' },
  );

  const tx = client.transaction();
  for (const { _id, keys } of docs) {
    console.log(`${_id}: vormen weg uit ${keys.join(', ')}`);
    tx.patch(_id, (p) => p.unset(keys.map((key) => `blocks[_key=="${key}"].vormen`)));
  }

  if (!docs.length) console.log('Niets te doen.');
  else if (dryRun) console.log(`${docs.length} documenten (dry run).`);
  else {
    await tx.commit();
    console.log(`Klaar: ${docs.length} documenten.`);
  }
}

main();
