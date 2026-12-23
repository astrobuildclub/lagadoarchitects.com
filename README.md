# lagadoarchitects.com

> Nieuwe website voor LAGADO architects (Rotterdam): portfolio, bureau en contact — "een serieus bureau voor speelse architectuur".

| | |
|---|---|
| **Klant** | LAGADO architects (Victor Verhagen) |
| **Bedrijf** | MIERAS |
| **Status** | WIP: scaffold v1 live op Netlify, ontwerp volgt |
| **SLA** | TODO (optioneel, zie voorstel) |
| **Live** | TODO — domein bij cloud86 (alleen DNS); tijdelijk [lagadoarchitects.netlify.app](https://lagadoarchitects.netlify.app/) |
| **Netlify** | team All This (`allthis-digital`, wordt overgenomen door MIERAS), site `lagadoarchitects` → [lagadoarchitects.netlify.app](https://lagadoarchitects.netlify.app/) |
| **CMS** | Sanity, project `unque637`, dataset `production`. Studio op [`/admin`](https://lagadoarchitects.netlify.app/admin), met live preview (Presentation). Plan en stand: `docs/sanity-plan.md`. |
| **Repo** | [github.com/mieras/lagadoarchitects.com](https://github.com/mieras/lagadoarchitects.com) |
| **Notion** | TODO |

## Stack

- Astro 7.3 · Node 22 (`.nvmrc`) · server-rendered (`@astrojs/netlify`) achter Netlify's CDN-cache (5 min, zie `src/middleware.ts`)
- Sanity (`@sanity/astro`, `sanity` v6): schema's in `schema/`, Studio-config in `sanity.config.ts`
- Styling: CSS + SCSS-tokens via `utopia-core-scss` (OKLCH, fluid type/space, cascade layers). Fonts: ABC Areal + ABC Areal Mono (variabel, self-hosted, niet in git; zie [Fonts](#fonts)). Geen Tailwind.
- Animatie: GSAP (gebundeld, alleen core) voor de wisseltekst in de hero (`src/scripts/rotating-text.ts`) en paginatransities met Interlude (`curtain`) op `<ClientRouter />`
- Consent: `vanilla-cookieconsent` v3 + `@orestbida/iframemanager` (gebundeld, geen CDN) · Hosting: Netlify

## Lokaal starten

```bash
nvm use
npm install
# fonts: zet de twee woff2's in public/fonts/ (zie Fonts hieronder)
cp .env.example .env   # alleen als je nog geen .env hebt: fonts, Sanity
npm run dev            # http://localhost:4321
```

Overige scripts: `npm run build`, `npm run preview`, `npm run check`.

**Studio (/admin) zwart, "Invalid hook call" of "504 Outdated Optimize Dep"?** Vite heeft onderweg opnieuw gebundeld (na `npm install` of een wijziging in `astro.config.mjs`) en de open Studio-tab gebruikt nog de oude bestanden. Oplossing: `npm run dev:schoon` (stopt de server, leegt `node_modules/.vite`, start op de achtergrond) en daarna de Studio-tab hard herladen (Cmd+Shift+R). Staat er in `astro dev logs` "new dependencies optimized: …", zet die dan in `vite.optimizeDeps.include` in `astro.config.mjs`.

Migratie naar Sanity (eenmalig, herhaalbaar): `npm run migrate -- --dry-run` en daarna `npm run migrate`. Vraagt `SANITY_API_WRITE_TOKEN` (Editor) in `.env`.

### Environment-variabelen

| Naam | Waarvoor | Waar te vinden |
|---|---|---|
| `FONTS_URL` | Map-URL waar `scripts/fonts.mjs` de woff2's ophaalt als `public/fonts/` leeg is (Netlify): `https://raw.githubusercontent.com/mieras/fonts/main/abc-areal` | Privé-repo `mieras/fonts` |
| `FONTS_TOKEN` | Fine-grained GitHub-token `lagadoarchitects-fonts-read`, alleen `mieras/fonts`, Contents: Read-only. Geheim, nooit `PUBLIC_`. Heeft geen einddatum: bij een lek zelf intrekken en vervangen. | GitHub → Settings → Developer settings → Fine-grained tokens |
| `PUBLIC_SANITY_PROJECT_ID` | Sanity-project | sanity.io/manage → project |
| `PUBLIC_SANITY_DATASET` | Dataset (`production`) | Idem |
| `PUBLIC_TICKETS_API` | Adres van de tickets-function; leeg = geen tabblad *Tickets* in de Studio | `~/Code/_standards/TICKETS.md` §4 |
| `SANITY_API_READ_TOKEN` | Server-only token (Viewer) voor Visual Editing; zonder token werkt de site, alleen de preview niet | sanity.io/manage → API → Tokens |
| `SANITY_API_WRITE_TOKEN` | Alleen lokaal (Editor), voor het migratiescript; daarna intrekken | Idem |

Waarden staan nooit in git. Productiewaarden: Netlify → Site configuration → Environment variables (let op deploy contexts).

## Fonts

ABC Areal by [ABC Dinamo](https://abcdinamo.com/typefaces/areal), gratis licentie. Credit staat in de footer.
De licentie (§10) verbiedt fonts in publieke repositories, en deze repo is publiek. Daarom:

- `public/fonts/` staat in `.gitignore`. Nodig: `ABCArealVariable.woff2` en `ABCArealMonoVariable.woff2`.
- `scripts/fonts.mjs` draait vóór `dev` en `build`. Ontbreken de bestanden, dan haalt het ze op via `FONTS_URL` (+ `FONTS_TOKEN`).
  Het script leest ook `.env`. Lokaal zonder fonts: waarschuwing en systeemfonts. Op Netlify: bouwfout.
- Bron: privé-repo [`mieras/fonts`](https://github.com/mieras/fonts) (map `abc-areal/`, met de licentievoorwaarden). Lokaal kun je ze daar ook uit kopiëren.
- Tokens: `--font-sans`, `--font-mono`, `--font-darkmode` (Areal-as `DRKM`, staat op 1 in dark mode).

## Structuur

```
lagado-content/      Archief van de markdown-content van vóór Sanity (bron van npm run migrate)
                     (input/ = brondocumenten van de klant, niet in git)
schema/              Sanity-schema's: objects/, blocks/, documents/ (waardenlijsten uit src/lib/waarden.ts)
scripts/             fonts.mjs, migrate-to-sanity.ts (+ markdown-schema.ts, bevroren)
src/
  components/        Layout, projectkaarten, BlockRenderer.astro
  components/blocks/ Eén component per bloktype
  layouts/           BaseLayout.astro
  lib/               schema, content (enige datalaag), images, seo, consent, …
  pages/             Routes (/projecten, /over, /contact …)
  scripts/           Client-side scripts (rotating-text.ts)
  styles/            tokens.scss (Utopia), layout, base, reset
public/              favicon, og-default
TODO.md              Openstaande projecttaken
```

## Content en CMS

- **Beheer:** Victor werkt in de Studio op `/admin` (inloggen met zijn Sanity-account). "Voorbeeld" toont de site met drafts; publiceren staat binnen ~5 minuten live (CDN-cache).
- **Contentmodel:** `schema/` (Studio) is leidend; `src/lib/schema.ts` (Zod) controleert bij elk request wat de queries (`src/lib/sanity/queries.ts`) opleveren. Uitleg per veld: `lagado-content/README.md` (nog geldig voor betekenis en waardenlijsten).
- **Beelden:** in Sanity, geleverd via de Sanity-CDN met `srcset` (`<Img>`). Hotspot in de Studio bepaalt de uitsnede.
- **Verborgen projecten:** een draft die nooit is gepubliceerd (bv. Tasgram, Tommy Jeans).
- **Pagina's:** Home, Projecten (`/projecten`, met filters; intro, prijsfilter en SEO in het document *Projecten* onder Pagina's), Project (`/projecten/<slug>`), Contact (geen formulier) en pagina's uit Sanity op `/<slug>` (`src/pages/[slug].astro`): Over, Privacy en wat er bij komt. Template *Bouwstenen* of *Tekst* (één lopende tekst met koppen, zoals Privacy).
- **Woordmerk:** versies als *Woordmerkanimatie* (editor in het document, publiceren = live). Welke versie in intro, header en footer, en de intro aan/uit met duur: Site-instellingen → Woordmerk. `/brand/editor` los blijft een speelplaats; zijn export is de standaardversie (`src/lib/brand/woordmerk.json`, via PR).
- **Menu en footer:** in de Site-instellingen (tabs Menu en Footer). Footer = vier kolommen, de eerste twee breed; een link naar `#cookies` wordt de knop Cookie-instellingen.
- **Bouwstenen:** hero, text, image, gallery, columns, quote, video, colors, beforeAfter, projectGrid, team, list, cta, services, logos, downloads.

## Privacy, toegankelijkheid en SEO

- Geen banner vooraf. Video's (YouTube nocookie, Vimeo `dnt=1`) laden pas na klik/akkoord op de video zelf; geen externe thumbnails.
- Statistiek: Site-instellingen → Statistiek. Umami of Plausible (cookieloos, geen toestemming nodig), of Google Analytics (pas na toestemming, dan wel een banner). Noem de dienst in de privacyverklaring.
- Umami telt alleen op het domein uit `site` (astro.config, met en zonder `www.`): staging, deploy previews en netlify.app sturen niets. Klikken op elke `mailto:`- en `tel:`-link (ook uit Sanity) zijn events (`contact-mail`, `contact-telefoon`, met `plek` en `pagina`), via één listener in `src/lib/statistiek.ts`. In Umami staan de goal *Contactpagina bekeken* en de funnel *Home → projecten → contact*.
- Cookie-instellingen in footer en op `/privacy`.
- Doel: WCAG 2.2 AA (semantiek, focus, `prefers-reduced-motion`).
- SEO: titel + beschrijving, canonical, Open Graph/Twitter, JSON-LD (`ArchitectureFirm` en `WebSite` op elke pagina, `CreativeWork` + breadcrumbs per project), sitemap, `robots.txt` (AI-training en AI-zoekmachines uit te zetten in Site-instellingen → SEO; pagina's met *Verbergen voor zoekmachines* dicht voor AI-crawlers), `llms.txt` (intro in Site-instellingen → SEO).

## Deploy

### Branches

| Branch | Deploy | URL |
|---|---|---|
| `main` | Productie | https://lagadoarchitects.netlify.app |
| `staging` | Branch deploy (goedgekeurde features, nog niet live) | https://staging--lagadoarchitects.netlify.app |
| PR's | Deploy preview | link in de PR |

Features gaan via een PR naar `staging`. Naar `main` alleen gebundelde releases (PR `staging → main`) en hotfixes. Commits met alleen documentatie (`*.md` in de root, `.github/`) starten geen build. Content-wijzigingen in Sanity hebben geen build nodig. Zie `~/Code/_standards/DEPLOY.md`.

### Netlify

- Node 22 via `.nvmrc` + `NODE_VERSION` in `netlify.toml`
- Env: `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET`, `SANITY_API_READ_TOKEN` (secret, ook voor Deploy previews), `FONTS_URL`, `FONTS_TOKEN`
- Sanity CORS-origins (met credentials): `http://localhost:4321`, `https://lagadoarchitects.netlify.app`, `https://*--lagadoarchitects.netlify.app`, `https://lagadoarchitects.com`

## Bekende issues en afspraken

- Alt-teksten deels leeg (de Studio markeert ze rood).
- E-mail, LinkedIn, BNI, architectenregister-link en downloads ontbreken nog.
- Prijsklasse nooit tonen zonder akkoord Victor (Site-instellingen → Projectoverzicht).
- Filters pas vanaf meer dan één waarde per groep.
- Visueel ontwerp volgt in Figma; scaffold is bewust kaal.
- Victors invuldocument gebruikt andere waardenlijsten; leidend is `src/lib/waarden.ts`.
- Lokaal: `.claude/launch.json` gebruikt poort 4322 als 4321 bezet is.

---

Eigenaar: Maarten Mieras (MIERAS) · Wat er gedaan is: zie [`CHANGELOG.md`](CHANGELOG.md) · Werkafspraken: [`AGENTS.md`](AGENTS.md)
