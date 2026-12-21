// Eenmalig (21 dec 2026): vult het nieuwe veld Site-instellingen → Footer → Tagline.
// Gepubliceerd en concept. Herhaalbaar: een al ingevulde tagline blijft staan.
//
//   npx tsx --env-file-if-exists=.env scripts/sanity/2026-12-21-footer-tagline.ts [--dry-run]
import { createClient } from '@sanity/client';

const TAGLINE = 'LAGADO is een serieus bureau voor speelse architectuur.';

const client = createClient({
  projectId: process.env.PUBLIC_SANITY_PROJECT_ID || 'unque637',
  dataset: process.env.PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2025-01-01',
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

const dryRun = process.argv.includes('--dry-run');

async function main() {
  const docs = await client.fetch<{ _id: string }[]>(
    `*[_id in ["siteSettings", "drafts.siteSettings"] && !defined(footer.tagline)]{ _id }`,
    {},
    { perspective: 'raw' },
  );

  const tx = client.transaction();
  for (const { _id } of docs) {
    console.log(`${_id}: tagline invullen`);
    tx.patch(_id, (p) => p.setIfMissing({ footer: {} }).set({ 'footer.tagline': TAGLINE }));
  }

  if (!docs.length) console.log('Niets te doen.');
  else if (dryRun) console.log(`${docs.length} documenten (dry run).`);
  else {
    await tx.commit();
    console.log(`Klaar: ${docs.length} documenten.`);
  }
}

main();
