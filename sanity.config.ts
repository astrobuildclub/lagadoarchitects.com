// Sanity Studio, ingebouwd in de site op /admin (@sanity/astro).
// Presentation tool: de site met drafts en klikbare overlays (standards/SANITY.md §3).
import { nlNLLocale } from '@sanity/locale-nl-nl';
import { CogIcon } from '@sanity/icons/Cog';
import { DocumentsIcon } from '@sanity/icons/Documents';
import { ProjectsIcon } from '@sanity/icons/Projects';
import { BoltIcon } from '@sanity/icons/Bolt';
import { defineConfig } from 'sanity';
import { presentationTool } from 'sanity/presentation';
import { structureTool } from 'sanity/structure';
import { resolve } from './src/lib/sanity/resolve';
// Tabblad Handleiding (standards/SANITY.md §7): eerst de LAGADO-tekst, dan de algemene uitleg over de Studio.
import { handleiding } from './src/lib/sanity/handleiding/handleiding';
import algemeen from './src/lib/sanity/handleiding/algemeen.md?raw';
import site from './docs/handleiding.md?raw';
import { statistiek } from './src/lib/sanity/statistiek/statistiek';
import { tickets } from './src/lib/sanity/tickets/tickets';
import { SINGLETONS, schemaTypes } from './schema';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID || 'unque637';
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';

// In de Studio op /admin is de site dezelfde origin; lokaal (sanity CLI) valt hij terug op de dev-server.
const previewOrigin = typeof location !== 'undefined' ? location.origin : 'http://localhost:4321';

const singletonIds = new Set(Object.keys(SINGLETONS));
/** Types die alleen als singleton bestaan: geen "nieuw document" in de Studio. Pagina's kun je wel aanmaken. */
const singletonTypes = new Set(['siteSettings', 'contact', 'projectenPagina']);
const singletonActions = new Set(['publish', 'discardChanges', 'restore']);

export default defineConfig({
  name: 'lagado',
  title: 'LAGADO architects',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.documentTypeListItem('project')
              .title('Projecten')
              .icon(ProjectsIcon)
              .child(S.documentTypeList('project').title('Projecten').defaultOrdering([{ field: 'volgorde', direction: 'asc' }])),
            // Alle pagina's in één lijst: Home, Projecten, Contact, Over, Privacy en wat je zelf toevoegt.
            // Home, Projecten en Contact kun je niet verwijderen of dupliceren (vaste ID's, zie SINGLETONS).
            S.listItem()
              .title("Pagina's")
              .id('paginas')
              .icon(DocumentsIcon)
              .child(
                S.documentList()
                  .title("Pagina's")
                  .apiVersion('2025-01-01')
                  .filter('_type in ["page", "projectenPagina", "contact"]')
                  .defaultOrdering([{ field: 'title', direction: 'asc' }])
                  .initialValueTemplates([S.initialValueTemplateItem('page')])
                  .canHandleIntent((intent, { type }) => ['create', 'edit'].includes(intent) && ['page', 'projectenPagina', 'contact'].includes(type)),
              ),
            S.divider(),
            S.documentTypeListItem('woordmerk').title('Woordmerkanimaties').icon(BoltIcon),
            S.listItem()
              .title(SINGLETONS.siteSettings.title)
              .id('siteSettings')
              .icon(CogIcon)
              .child(S.document().schemaType('siteSettings').documentId('siteSettings').title(SINGLETONS.siteSettings.title)),
          ]),
    }),
    presentationTool({
      resolve,
      previewUrl: { initial: previewOrigin, previewMode: { enable: '/api/preview', disable: '/api/preview/disable' } },
    }),
    // Tabblad Statistiek: de Umami-deelpagina, link in Site-instellingen → Statistiek (standards/SANITY.md §8).
    statistiek({ site: 'lagadoarchitects.com' }),
    // Tabblad Tickets: meldingen van de redactie (standards/TICKETS.md). Zonder PUBLIC_TICKETS_API geen tabblad.
    tickets({ site: 'lagadoarchitects.com', mail: 'studio@mieras.xyz', api: import.meta.env.PUBLIC_TICKETS_API }),
    handleiding({ inhoud: [site, algemeen] }),
    nlNLLocale(),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  document: {
    actions: (input, context) =>
      singletonIds.has(context.documentId ?? '') ? input.filter(({ action }) => action && singletonActions.has(action)) : input,
  },
});
