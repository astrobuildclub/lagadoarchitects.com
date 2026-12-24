# Changelog

Alle noemenswaardige wijzigingen aan dit project. Nieuwste bovenaan.
Format gebaseerd op [Keep a Changelog](https://keepachangelog.com/nl/1.1.0/).

Categorieën: **Toegevoegd**, **Gewijzigd**, **Opgelost**, **Verwijderd**, **Beveiliging**, **Onderhoud**.

## [Unreleased]

### Toegevoegd
- Blok *Team*: personen naast elkaar met een vierkante foto in een projectvorm (schuin, recht, rond; geen hover), naam, rol, omschrijving en een lijst social links. Het veld `linkedin` is vervangen door `links`; het blok was nog nergens gebruikt
- Blok *Beeld*: optionele link met label, URL en *Openen in nieuw venster*, bv. voor een still die naar een tv-uitzending gaat
- Awards: resultaat *Anders, namelijk…* met een vrij tekstveld (`resultaatAnders`), in de lijst en bij projecten

### Gewijzigd
- Projectpagina: de vraag begint in de tekstkleur en loopt bij scrollen vol met de projectkleur (was andersom). De kleur wordt per thema bijgesteld tot minstens 3:1 contrast
- Contactgegevens: functie van de contactpersoon in dezelfde kleur als de rest, niet meer grijs
- Footer: credit is nu "website by mieras.xyz" (staat in Sanity; omgezet met `scripts/sanity/2026-12-23-footer-credit.ts`)

### Onderhoud
- Repo verhuisd van `astrobuildclub` naar `mieras`; README, `AGENTS.md` en `TODO.md` bijgewerkt
- Fonts komen nu uit de privé-repo `mieras/fonts` in plaats van `All-This/fonts`, met een eigen read-only token (`FONTS_URL` en `FONTS_TOKEN` in Netlify en `.env`); `FONTS_URL` staat ingevuld in `.env.example`
- Netlify: bouwt met `npm ci && npm run build`, zodat er geen oude pakketten uit de cache meekomen
- `@netlify/blobs` en `@types/node` staan nu expliciet in `package.json`: na een schone installatie ontbraken ze en faalden build en typecheck

### Beveiliging
- Kwetsbare pakketten bijgewerkt zonder majors (o.a. `vite` 8.4.5, `cross-spawn` 7.1.2, `undici`, `ws`, `dompurify`, `zod`): kritieke audit-meldingen van 2 naar 0, hoge van 10 naar 8. De overige hoge zitten in de Sanity-CLI en `svgo` (alleen ontwikkelen en bouwen) en wachten op updates van Sanity en Astro
- `SANITY_API_READ_TOKEN` wordt pas op de server uitgelezen (`getSecret()` uit `astro:env/server`), zodat de waarde niet meer in de serverbundel staat.

## [2026-12-21]

### Onderhoud
- Netlify: de `ignore`-regel vergelijkt nu ook met de vorige commit (`HEAD^`), zodat een release naar `main` niet wordt overgeslagen als de preview dezelfde inhoud had (`_standards/DEPLOY.md`)

### Toegevoegd
- Footer: tagline groot onder het woordmerk, in te vullen via Site-instellingen → Footer → Tagline (leeg = niet tonen)
- Studio: tabblad *Statistiek* met de Umami-deelpagina in een iframe; de link staat in Site-instellingen → Statistiek → Umami-deellink (`src/lib/sanity/statistiek/`, uit `_standards` via `add-statistiek.sh`). Houdt een adblocker Umami tegen, dan toont het tabblad uitleg en een link naar Umami
- Woordmerk-editor: punt erbij (midden op de rand na het gekozen punt) en punt weg, in alle standen van de letter tegelijk zodat hij blijft morphen; ook met `+` en `Delete`
- Woordmerk-editor: op een rasterpunt op de rand verschijnt bij hover een plusje; klik of sleep om daar een punt toe te voegen

### Gewijzigd
- Footer: interlinie van de kolommen ruimer (1,33 in plaats van 1,125)
- Diensten, weergave *Raster* (Figma 646:2004): per dienst een vierkant beeld in een projectvorm met titel en tekst. Bij hover een kleurvlak achter de dienst, op touch bij de dienst (tablet: de rij) in het midden van het scherm (zelfde logica als de projectkaarten op de home, nu gedeeld in `src/scripts/midden-in-beeld.ts`). Zonder beelden blijft het een tekstraster
- Diensten: weergave *Beelden* heet in de Studio nu *Fotostrook* (de waarde blijft `beelden`)
- Header: de gekozen woordmerkversie (Site-instellingen → Woordmerk) speelt nu één keer, bij laden en bij hover of focus, in plaats van stil te staan; hooguit 4,5 s (WCAG 2.2.2). Na de intro of een paginatransitie start hij pas als de pagina zichtbaar is
- Header: woordmerk groter (`1.5rem` hoog in plaats van `0.875rem`) en zonder "architects" erachter; de editor toont klein op dezelfde maat
- Intro: het woordmerk staat (bijna) over de volle breedte, met de gutter eromheen (max. 80rem in plaats van 44rem)
- Handleiding: nieuw deel *Bezoekers bekijken in Umami* met zes vaste segmenten (projecten, contact, contact genomen, Instagram, Google, mobiel); dubbele slotregel weg
- Handleiding in de Studio bijgewerkt uit `_standards`: eigen icoon (los van `@sanity/icons`) en knoppen in de algemene tekst met Nederlandse én Engelse naam

### Verwijderd
- Diensten: veld *Tegels in de projectvormen* (`vormen`) en de gekleurde tegels zonder beeld. Oude waarde is op 15 december 2026 uit Sanity gehaald met `scripts/sanity/2026-12-15-diensten-raster.ts`

### Opgelost
- Home: projectkaarten bleven onzichtbaar als je voorbij de eerste kaart binnenkwam (bv. herstelde scrollpositie); de reveal start nu zodra een deel van de lijst in beeld is
- Diensten, weergave *Vormen*: het achtergrondbeeld viel over de ronde en rechte vormen heen
- Umami telt alleen op lagadoarchitects.com (`data-domains`); bezoek aan staging, deploy previews en netlify.app vervuilt de cijfers niet meer
- Telefoonlink in de hero bevatte de `0` uit `(0)` (`tel:+3106…`); nu `tel:+316…`
- Preview in de Presentation tool gaf een 500 zodra een lijstitem (lidmaatschap, link, download, menu-item) of CTA nog geen label had. Labels zijn nu invulplekken; items zonder label worden overgeslagen.

### Toegevoegd
- Umami: klikken op een mailadres of telefoonnummer tellen als event (`contact-mail`, `contact-telefoon`, met `plek` en `pagina`). Eén listener (`src/lib/statistiek.ts`) vangt alle `mailto:`/`tel:`-links, ook die uit tekstblokken en de footer
- Tabblad **Handleiding** in de Studio (`/admin/handleiding`): de LAGADO-handleiding (`docs/handleiding.md`) met daaronder de algemene uitleg uit de standaard, met inhoudsopgave. Plugin via `~/Code/_standards/scripts/add-handleiding.sh`
- Blok **Links**: grote tekstlinks naar andere pagina's (bv. Projecten en Contact onderaan Over), in twee helften zoals onder het projectraster (`src/components/Doorlinks.astro`). Projectenpagina: veld *Links onder de projecten*.
- Blok Contactgegevens: veld *Indeling* (twee kolommen of naast elkaar). Standaard twee kolommen.
- Woordmerkanimaties in Sanity: documenttype *Woordmerkanimatie* (één versie per document; nieuwe versie = dupliceren, geschiedenis via Sanity). De woordmerk-editor draait in het document zelf (`/brand/editor?ingebed` in een iframe, `schema/components/WoordmerkInput.tsx`): bewerken wordt een concept, publiceren zet hem live, zonder deploy. Knop *Volledig scherm* (Esc sluit) voor de brede editor. In Site-instellingen → Woordmerk kies je per plek (intro, header, footer) een versie; leeg = `woordmerk.json`.
- Intro bij het eerste bezoek (één keer per sessie, `sessionStorage`): het woordmerk op een vlak in de kleur van een willekeurig project; na de duur (standaard 5 s, Site-instellingen → Woordmerk) schuift de onderrand omhoog en verdwijnt het woordmerk erachter. Over te slaan met een klik of toets, niet bij `prefers-reduced-motion`, niet in de Presentation tool (`src/components/Intro.astro`, `src/transitions/intro-lagado.ts`).
- Editor: menu *Downloaden* met SVG van het woordmerk op het moment op de tijdlijn, een geanimeerde SVG (SMIL) en een ZIP met alle frames (de momenten waarop alle letters stilstaan) en elke letterstand los (`src/lib/brand/svg.ts`, `zip.ts`).

### Gewijzigd
- Paginaovergang naar een project altijd in de kleur van dat project, ook bij terug/vooruit en links zonder `data-transitie-kleur` (`lagadoKleurPerPad`); naar andere pagina's een willekeurige projectkleur. De kleurlogica zit nu op één plek (`curtain-lagado.ts`); `scripts/transitie-kleur.ts` is weg.
- Home op touch: de kaart die het dichtst bij het midden van het scherm staat gaat open (foto zonder afdekvlak, in de projectvorm), één tegelijk; scrol je verder, dan gaat hij dicht en de volgende open (idee Victor). De tikstand is weg: een tik opent gewoon het project. Niet bij `prefers-reduced-motion`.
- Paginaovergang: het vlak heeft bij elke navigatie een andere projectkleur, zoals de intro, in plaats van zwart (`curtain-lagado`).
- Links onder het projectraster op de home even groot als de kaarttitel (`step-2`) via `Doorlinks.astro`.
- Footer: het verhaal achter de naam verschijnt woord voor woord zodra het in beeld komt, zoals de intro op een projectpagina (`words-in.ts`, nu met GSAP SplitText voor rich text via `data-words-in="split"`; lange teksten binnen ~3 s).
- Footer: woordmerk boven de kolommen in plaats van eronder.
- Studio: blok Contactgegevens verwijst in de beschrijving naar Contact → tabblad Gegevens, waar de gegevens staan.
- Blok Citaat als spreekballon: vlak in `--color-surface` met afgeronde hoeken (`data-vorm="recht"`), de hoek linksonder recht richting de naam. Het openingsaanhalingsteken hangt in de marge (`hanging-punctuation`, elders een negatieve inspringing) en de regels zijn gebalanceerd.
- Header toont het eerste frame van de gekozen woordmerkversie, stil; zonder keuze blijft de kleine variant die één keer speelt.
- Studio: veld *Kaartgrootte op de home* weg uit projecten. Het deed niets: het projectraster op de home gebruikt een vaste indeling.
- Home: "Alle projecten" en "Over ons" onder het projectraster als tekstlinks in de stijl van de nav, in twee helften; de tweede begint waar "Projecten" in de nav begint. Projectkaarten komen met een stagger-reveal binnen zodra de eerste in beeld is (niet bij `prefers-reduced-motion`).
- Header is transparant; logo, links en themaknop in wit met `mix-blend-mode: exclusion` (op de header zelf), zodat ze leesbaar blijven op elke achtergrond. Met het mobiele menu open gewone kleuren.
- Blok Contactgegevens staat op de featurebreedte (zo breed als de paginakop), niet meer op popout.
- Contact heeft het template van Over: titel, intro en beeld, dan bouwstenen. Nieuw blok **Contactgegevens** (contact, bezoekadres, social, bedrijfsgegevens, downloads uit Contact → Gegevens), ook op andere pagina's te gebruiken. Bio, tekst, stage en kaartbeeld zijn blokken geworden (`scripts/sanity/2026-11-11-contact-blokken.ts`); Contactpersoon staat nu onder Gegevens.
- Header plakt bovenaan en schuift weg bij omlaag scrollen; bij omhoog scrollen (vanaf 32 px) komt hij terug. Bovenaan de pagina, met het menu open of met de focus in de balk blijft hij staan; zonder animatie bij `prefers-reduced-motion`.
- Studio: kleurkiezer bij Accentkleur (project) en Hex (kleurpalet). De waarde blijft een hex-string; typen kan nog steeds, met een knop om het veld leeg te maken.
- Kleurpalet-blok heeft een breedte-keuze (content, popout, feature, full), net als Beeld. Standaard full, zoals het was.
- Studio: Ontwerpvraag staat onder Intro, in dezelfde volgorde als op de projectpagina.
- Header gebruikt de kleine variant van het woordmerk: rustiger vormen die op 14 px leesbaar blijven, en hij speelt één keer (bij laden en bij hover) in plaats van eindeloos (WCAG 2.2.2).
- Woordmerk bijgewerkt met een export uit de editor: nieuwe vormen voor de L (recht en schuin), A, G, A2 en O, en een vierde stand voor de eerste A.
- Letters, standen en frames van het woordmerk staan nu in `src/lib/brand/woordmerk.json` in plaats van in `wordmark.ts`.
- Header en footer gebruiken het kinetische woordmerk (zwart-wit) in plaats van het oude logo. In de footer staat het over de volle breedte onderaan; het blok met logo en payoff is vervallen. `WordmarkDefs` staat één keer in `BaseLayout`.

### Beveiliging
- Videoblok: `<` en `>` worden uit de titel gehaald voordat die naar iframemanager gaat. iframemanager 1.3.0 (nieuwste versie) zet `data-title` als HTML in de pagina, waardoor een titel in de Studio script kon uitvoeren.

### Toegevoegd
- Editor: knoppen "Willekeurig: letter" en "Willekeurig: alles" maken een willekeurige beweging (frames, eases, duur en soms een nieuwe stand als variatie op een bestaande) voor de gekozen variant. Ongedaan maken kan.
- Kleine variant van het woordmerk (`maat="klein"`, per letter `klein` in `woordmerk.json`), met een startversie per letter. Alleen voor de header; de footer en de rest gebruiken de grote. De editor bewerkt groot en klein en toont klein op headermaat en groot op footerbreedte.
- Woordmerk-editor op `/brand/editor` (geprerenderd, `noindex`): per letter en stand de hoekpunten over het 5×5-raster slepen (of met de pijltjestoetsen), hoeken recht, schuin of rond, en de frames van de lus bewerken (stand, ease, morph, stilstand; toevoegen, herhalen, verplaatsen, verwijderen). Live voorbeeld met tijdschuif, ongedaan maken, bewaren in de browser, export en import van `woordmerk.json`.
- Brandpagina op `/brand` (los van Sanity, geprerenderd, `noindex`): verkenning van het kinetische woordmerk (tegels, losse letters, alle standen, hover, formaten, header, preloader) en een weergave van de tokens (kleur, typografie, ruimte, vorm, beweging) met in de browser gemeten waarden. Schakelaars voor thema, kleur en pauze. Woordmerk in `src/lib/brand/wordmark.ts` (één bron) en `src/components/brand/`. `brand` staat in `GERESERVEERD`.
- Woordmerk op een raster van 5 × 5 (`src/lib/brand/raster.ts`): elke letter is één vorm (buitencontour plus gaten) met hoekpunten op het raster; ingrepen per hoek (schuin, afgerond) en per hoekpunt (gat hoger, lager, scheef). Alle standen van een letter hebben dezelfde opbouw (`paden()` controleert dat) en morphen in elkaar over. Basis is het blokkenalfabet uit Figma (A–Z, ook op de brandpagina). De L is een trap: de treden schieten trapsgewijs omhoog en zakken weer in tot een L. De animatie rekent haar eigen frames uit (`animatie()`: geen deukjes meer in de gaten van de A en D) en gebruikt per overgang een eigen ease (`snap`, `uit`, `val`, `veer`), met korte morphs en een lus van 6 s. Op `/brand` staat de notatie per stand in monospace kolommen onder de letter.
- `DESIGN.md`: merk, raster en vorm, woordmerk, kleur, typografie, ruimte, beweging, beeld, niet-doen en beslislog. Verwijzing in `AGENTS.md`.
- Script `npm run dev:schoon` (server stoppen, Vite-cache legen, opnieuw starten) voor een zwarte Studio; uitleg in de README. De ClientRouter-modules worden nu vooraf gebundeld, zodat Vite niet halverwege opnieuw bundelt.
- Iconen uit Tabler Icons (`@tabler/icons`, outline) via `<Icon naam="…">` (`src/components/Icon.astro`); alleen de geïmporteerde iconen komen in de bundel.
- Dienstenblok: veld *Weergave* (Raster, Beelden, Vormen) en per dienst een *Beeld*; bij Vormen een *Achtergrondbeeld*. Beelden (Figma 537:2202) en Vormen (539:2357) zijn een carousel: swipen (scroll-snap), slepen met de muis (met een ronde volgcursor die licht naijlt, GSAP quickTo) of de pijlen naast de kop. Op desktop drie kolommen met tussenruimte space-m (Figma Grid/Gutter); kaarten buiten het raster staan links en rechts op 20% en worden zichtbaar als ze erin schuiven; klik op zo'n kaart schuift hem het raster in (`src/scripts/strook.ts`). Raster blijft de standaard.
- Videoblok: veld *Verhouding* (standaard *Automatisch*). Automatisch = Vimeo via oEmbed (dichtstbijzijnde verhouding), YouTube Shorts 9:16, anders 16:9. Staande video's worden niet hoger dan ~80% van het scherm (`src/lib/video.ts`).
- Video's spelen direct af na een klik op "Video laden" of "Altijd toestaan", alleen de aangeklikte video. Er speelt nooit meer dan één video tegelijk: start er een, dan pauzeren de andere (YouTube en Vimeo, via postMessage, zonder extra scripts; `src/lib/video-player.ts`).
- Video's tonen vóór toestemming de thumbnail van YouTube/Vimeo als placeholder (iframemanager `thumbnailUrl`), opgehaald via `/api/video-thumbnail/<dienst>/<id>`: de browser van de bezoeker praat niet met YouTube of Vimeo tot er toestemming is. Eigen posterbeeld gaat voor.
- Video-placeholder in de stijl van de site: overlay in de projectkleur (`--accent`), tekst en knoppen in `--accent-tekst`, knoppen rond (`--im-*` gekoppeld aan de site-tokens in `CookieConsent.astro`), zichtbare focusring.
- Schakelaar *Vindbaar in AI-zoekmachines* (Site-instellingen → SEO). Uit = ook ChatGPT, Claude, Perplexity enz. geweerd in `robots.txt`.
- *Verbergen voor zoekmachines* sluit een pagina nu ook uit voor alle AI-crawlers (per pad in `robots.txt`). Google ziet de noindex-tag en wordt daarom niet geblokkeerd.
- `/llms.txt`: wie LAGADO is plus een index van pagina's en projecten voor AI-assistenten. Intro in de Studio (Site-instellingen → SEO → *Intro voor AI-assistenten*).
- JSON-LD `WebSite` op elke pagina; `ArchitectureFirm` staat nu ook op elke pagina (niet alleen de home), zodat de verwijzingen vanuit projecten kloppen.
- Schakelaar *AI-modellen mogen de content gebruiken voor training* (Site-instellingen → SEO). Uit = trainingscrawlers geweerd in `robots.txt`; AI-zoekcrawlers blijven welkom.

### Gewijzigd
- Studio: veld *Kaartgrootte op de home* weg uit projecten. Het deed niets: het projectraster op de home gebruikt een vaste indeling.
- Home: "Alle projecten" en "Over ons" onder het projectraster als tekstlinks in de stijl van de nav, in twee helften; de tweede begint waar "Projecten" in de nav begint. Projectkaarten komen met een stagger-reveal binnen zodra de eerste in beeld is (niet bij `prefers-reduced-motion`).
- Header is transparant; logo, links en themaknop in wit met `mix-blend-mode: exclusion` (op de header zelf), zodat ze leesbaar blijven op elke achtergrond. Met het mobiele menu open gewone kleuren.
- Blok Contactgegevens staat op de featurebreedte (zo breed als de paginakop), niet meer op popout.
- Contact heeft het template van Over: titel, intro en beeld, dan bouwstenen. Nieuw blok **Contactgegevens** (contact, bezoekadres, social, bedrijfsgegevens, downloads uit Contact → Gegevens), ook op andere pagina's te gebruiken. Bio, tekst, stage en kaartbeeld zijn blokken geworden (`scripts/sanity/2026-11-11-contact-blokken.ts`); Contactpersoon staat nu onder Gegevens.
- Header plakt bovenaan en schuift weg bij omlaag scrollen; bij omhoog scrollen (vanaf 32 px) komt hij terug. Bovenaan de pagina, met het menu open of met de focus in de balk blijft hij staan; zonder animatie bij `prefers-reduced-motion`.
- Blok *Pers of awards* volgt het Figma-persblok: vanaf 48rem twee gelijke kolommen, jaar (mono, step--1) links rechts uitgelijnd op de basislijn, tekst in step-1, projectlink onderstreept, lijn boven elk item. Mobiel: jaar klein boven de tekst. Nieuw veld *Intro*: kop en intro staan rechts boven de lijst. Op Over zijn kop en tekst van het tekstblok erboven verplaatst met `scripts/sanity/2026-11-09-persblok-intro.ts`. "Toon alles" is een knop die de rest erbij zet (zonder JavaScript staat alles er).
- Lijnkleur (`--color-line`) in het lichte thema naar `#f4f4f4` (Figma).
- Ruimte tussen de navigatie en het begin van elke pagina (`--page-top`) is nu 30svh (was `space-4xl`): home-hero, paginakop en projectkop.
- Paginakop van bouwstenenpagina's (Over) volgens Figma: titel als klein label (mono, step--1, grijs zoals het jaar in het persblok), intro step-2 over de volle breedte. Nieuw veld *Beeld bovenaan* (pagina, 3:2) los van de bouwstenen. Tekstpagina's (Privacy) en /projecten houden de grote titel.
- Contact krijgt dezelfde hero: titel als label, intro groot, *Beeld bovenaan* (het bestaande sfeerbeeld) optioneel breed eronder.
- Blok *Beeld naast tekst* volgens Figma ("Waarom samenwerken?"): twee gelijke kolommen, staand beeld (3:4) links of rechts, tekst onderaan uitgelijnd. Kop step-4 (regular), nieuw veld *Intro* (step-1) en tekst (step-0), optioneel *Tekst in twee kolommen*. Mobiel: beeld boven, tekst onder elkaar. Beeld niet meer verplicht (waarschuwing). Op Over is het tekstblok "Waarom samenwerken?" omgezet met `scripts/sanity/2026-11-09-waarom-samenwerken.ts`; het beeld moet nog worden toegevoegd.
- Projectenoverzicht is een eigen pagina onder *Pagina's* (document `projecten`, type *Projectenpagina*) met titel, intro, prijsfilter en SEO. De tab Projecten in de site-instellingen is weg. Omzetten: `scripts/sanity/2026-11-08-projectenpagina.ts`.
- `robots.txt` wordt per request opgebouwd (instelling uit Sanity) en sluit `/admin` en `/api/` uit.
- Studio: alle pagina's onder *Pagina's* (Home, Contact, Over, Privacy) en zelf nieuwe pagina's aanmaken, met URL en template *Bouwstenen* of *Tekst*. Privacy is een tekstpagina (koppen in de tekst, knop Cookie-instellingen aan te zetten). Nieuwe route `src/pages/[slug].astro`; `over.astro` en `privacy.astro` weg.
- Menu en footer in de site-instellingen; het document *Navigatie en footer* is weg. Footer = vier invulbare kolommen (`#cookies` wordt de knop Cookie-instellingen).
- Presentation tool heet weer standaard *Presentation*.
- Consent slimmer: geen banner vooraf; video's vragen toestemming op de video zelf. Statistiek kies je in de Studio (Site-instellingen → Statistiek): Umami of Plausible cookieloos zonder banner, Google Analytics alleen na toestemming (dan wel een banner, intrekken wist de cookies). `PUBLIC_ANALYTICS_*` vervallen.

### Opgelost
- "Upload mislukt" en zwart scherm in de lokale Studio (`504 Outdated Optimize Dep`): Vite bundelde de Studio-dependencies midden in een sessie opnieuw. Nu vooraf in `optimizeDeps.include` (astro.config.mjs).
- Een beeldbouwsteen zonder beeld (net toegevoegd, of upload mislukt) liet de hele pagina vallen ("klopt niet met het contentmodel"). Lege beeld- en voor/na-blokken worden nu overgeslagen.
- Video bleef staan na Cookie-instellingen → opslaan als hij met "Video laden" (eenmalig) was geladen. Na elke keuze in het cookievenster worden de video's nu gelijkgezet met de opgeslagen keuze.
- Video-melding stond in dev soms onopgemaakt: de CSS van cookieconsent en iframemanager werd via het script geladen. Nu in de frontmatter, dus altijd in de `<head>`.
- *Verbergen voor zoekmachines* deed niets op projecten, de home en Contact: de noindex-tag ontbrak daar. Verborgen vaste pagina's (Projecten, Contact) staan nu ook niet meer in de sitemap en `llms.txt`.
- Veld *Prijsklasse* verwees nog naar de oude tab in de site-instellingen.
- "Cookie-instellingen" (footer, privacypagina) werkte niet na navigeren binnen de site: cookieconsent koppelt knoppen maar één keer. Nu één listener op het document.
- Cookie-voorkeuren in donkere modus: titel van een categorie viel weg bij hover (licht vlak, witte tekst).
- Bestaande content omgezet met `scripts/sanity/2026-11-08-paginas-en-footer.ts`; `npm run migrate` weigert nu zonder `--overschrijf-sanity`.

### Opgelost
- /projecten: de kaartvorm volgt altijd de `vorm` uit de content, zodat de kaart klopt met het vormfilter (Easehouse, schuin, verscheen rond door `kaartvorm: afgerond`). `kaartvorm` geldt alleen op de home.

### Gewijzigd
- Studio: veld *Kaartgrootte op de home* weg uit projecten. Het deed niets: het projectraster op de home gebruikt een vaste indeling.
- Home: "Alle projecten" en "Over ons" onder het projectraster als tekstlinks in de stijl van de nav, in twee helften; de tweede begint waar "Projecten" in de nav begint. Projectkaarten komen met een stagger-reveal binnen zodra de eerste in beeld is (niet bij `prefers-reduced-motion`).
- Header is transparant; logo, links en themaknop in wit met `mix-blend-mode: exclusion` (op de header zelf), zodat ze leesbaar blijven op elke achtergrond. Met het mobiele menu open gewone kleuren.
- Blok Contactgegevens staat op de featurebreedte (zo breed als de paginakop), niet meer op popout.
- Contact heeft het template van Over: titel, intro en beeld, dan bouwstenen. Nieuw blok **Contactgegevens** (contact, bezoekadres, social, bedrijfsgegevens, downloads uit Contact → Gegevens), ook op andere pagina's te gebruiken. Bio, tekst, stage en kaartbeeld zijn blokken geworden (`scripts/sanity/2026-11-11-contact-blokken.ts`); Contactpersoon staat nu onder Gegevens.
- Header plakt bovenaan en schuift weg bij omlaag scrollen; bij omhoog scrollen (vanaf 32 px) komt hij terug. Bovenaan de pagina, met het menu open of met de focus in de balk blijft hij staan; zonder animatie bij `prefers-reduced-motion`.
- Projecttagline en volgend-projecttitel: snelle word-type-animatie met een korte fade per woord, zonder schuiven of bounce, in het tempo van de wisseltekst op de home (0,25 s per woord, fade 0,1 s). Beide grote titels hebben dezelfde letterafstand (-0.03em) als de andere grote koppen.
- Projectkaarten: type • jaar een stap kleiner, op de home (step--1, op elke kaart even groot) en op /projecten (step--2).
- Home: de wisselwoorden in de intro blijven 4 seconden staan (was 2).
- Home op touch: de kaarten veranderen niet meer bij scrollen (in beeld); een tik geeft de hoverstand, die blijft staan tijdens de paginatransitie. /projecten houdt het in-beeldgedrag.
- Galerijblok: mobiel twee kolommen (was één); vanaf 48rem blijft `kolommen` uit de content gelden.
- Projectpagina: tekstselectie in de projectkleur (zwart of wit erop, op contrast) en de focusring in de tint van het project, in licht thema hooguit L 50% en in donker minstens L 75% zodat hij 3:1 haalt (WCAG 1.4.11). `--accent` komt nu uit `kaartkleur()` (accentkleur, anders het hero-beeld); BaseLayout krijgt `accentTekst` en zet `data-accent` op `<html>`.
- Projectpagina, vraag: woorden staan eerst in de projectkleur en kleuren bij scrollen in naar de tekstkleur (was: accentkleur, gedimd). Projectkop zonder extra binnenmarge: de tekst staat gelijk met het logo.
- Reveal on scroll op de projectpagina (`scripts/reveal.ts`, `[data-reveal]`): elk blok schuift subtiel omhoog en vervaagt in zodra het in beeld komt, een keer per blok. Kop, vraag en "Volgend project" houden hun eigen animatie; niets bij reduced motion of zonder JS.
- Projectkop komt subtiel binnen (`scripts/kop-in.ts`, GSAP): titel, intro en elk feit schuiven kort na elkaar omhoog en vervagen in, de foto vervaagt in en krimpt van 104% naar 100%; de tagline blijft woord voor woord. Wacht op het einde van de paginatransitie; niets bij reduced motion of zonder JS.
- Paginatransitie naar een project in de projectkleur: links van projectkaarten en "Volgend project" dragen `data-transitie-kleur`; `scripts/transitie-kleur.ts` zet bij `interlude:leave` `--interlude-color` op de Interlude-laag en haalt hem bij `interlude:idle` weg. Engine en transities ongewijzigd.
- Scrubstreepjes uit de projectkaarten verwijderd (op /projecten kies je het beeld nog wel met de muispositie).
- Ruimte onder het menu overal `--page-top` (space-4xl): ook de intro op de home en de projectkop.
- Projectpagina volgens Figma (463:9724): kop zonder kleurvlak (de projectkleur zit in de transitie). Tekst over twee kolommen met de titel klein (step-1), de tagline groot (step-5), intro tot 500px en de factsheet; de hero-foto in de vorm van het project in de derde kolom, mobiel bovenaan. Factsheet als één raster (4 kolommen, mobiel 3) met gedempte labels, kleuren als bolletjes met een klikvlak van 24px. Het kruimelpad is niet meer zichtbaar (staat nog in de JSON-LD).
- Menu als gewone tekst (step-0) in drie kolommen met de themaknop ernaast (Figma 462:9082). Mobiel: "menu" opent een overlay over het hele scherm met de links onder elkaar en onderin adres en bedrijfsgegevens (Figma 462:9522); de knop heet dan "sluit", de pagina erachter is inert en Escape sluit.
- Homepage volgens Figma (Home, 447:2103). Intro als twee brede kolommen in step-3 (wisselwoord vet); adres en de Gulliver-tekst staan in de footer. Projectraster met een vast aantal kaarten (`projectGrid.meer: false`, `limit: 8`): 3 kolommen (2 op tablet, 1 op mobiel), gap `--tile-gap` (space-m), kaarten 1 of 2 rijen hoog (`homepageGrootte`); de site maakt het raster sluitend. Kaart: de foto vult de kaart (radius xs), daarop de kaartvorm in de projectkleur met type • jaar en titel. Hover/focus (touch: in beeld) keert het om: de kaart krijgt de kleur, de foto krimpt via `clip-path` tot de vorm. Knoppen onder het raster in step-1, afsluiter als inktpil met de vraag in step-3.
- /projecten, rasterweergave (Figma 462:8670): staande kaarten met de foto (3:4) in de kaartvorm en de tekst eronder (titel step-2), padding l, gap l, radius xs. Standaard zonder vlak in de tekstkleur van de pagina; hover/focus (touch: in beeld) geeft de projectkleur met zwart of wit op contrast. 1 kolom, oplopend tot 5 vanaf 140rem.
- Header (Figma 447:2104): in de paginakleuren, woordmerk met "architects", menu en thema als even brede grijze pill-knoppen over de rechterhelft; huidige pagina en hover omgekeerd.
- Compacte footer (Figma 449:6819): dunne lijn, klein woordmerk met payoff, vijf kolommen (herkomst van de naam over twee, adres, bedrijfsgegevens, links). Tekst in `site.md` → `footer.tekst`.
- Kaartvorm `recht` heeft nu een ronding van 12px (space-xs), zoals in Figma.
- Home: vaste indeling uit Figma (per 8 kaarten, de halve kaart midden boven) in plaats van `homepageGrootte`; kaarttekst een stap groter (meta step-0, titel step-2). Hover toont geen scrubbalk meer maar elke seconde het volgende beeld, hard en vanaf het eerste (niet bij reduced motion). De themaknop in het menu rekt niet mee.

### Toegevoegd
- 301-redirects voor de 213 URL's van de oude WordPress-site (uit `wp-sitemap.xml`): projecten naar hun nieuwe pagina, nieuwsberichten naar het bijbehorende project of anders `/over`, categorieën naar `/projecten`. Tritents, Orange Core House en Cheer Up City staan niet op de nieuwe site en gaan naar `/projecten`.
- Homepage volgens Figma (Home 01A, desktop en mobiel). Intro als vier kleine kolommen (kop en subkop met wisselwoorden, adres, herkomst van de naam; hero-velden `adres` en `tekst`). Projectraster zonder gap over de volle breedte, rijhoogte 128px (360) tot 256px (1512), 4 kolommen en vanaf 60rem 6. Knoppen "alle projecten" en "over" als grijze pillen, afsluiter met een kleine link.
- Breed scherm (vanaf 110rem, ±1760px): homeraster 12 kolommen met dezelfde spans (tegels half zo breed; helften en derden blijven mogelijk), /projecten 4 kaarten per rij.
- /projecten, rasterweergave: zelfde vlakken als de home (kaartvorm, typografie, geen gap), alle kaarten even groot (2 per rij, vanaf 60rem 3). De pagina loopt van gutter tot gutter. De lijstweergave blijft zoals hij was.
- `homepageGrootte` `mini` (1×1) en `lang` (4×1); veld `kaartvorm` (`ovaal`, `afgerond`, `zacht`, `recht`, `schuin`), leeg = uit `vorm`. Bright Light, Wooden House Deventer, Easehouse, Chinny en Concrete Dunes staan op maat en vorm uit Figma.
- Header als donkere balk met het nieuwe (voorlopige) woordmerk; op mobiel klappen de links uit achter "menu".
- Footer als donker vlak met het woordmerk over de volle breedte en vier kolommen (naam, adres, bedrijfsgegevens, privacy/cookies/credits). De Gulliver-uitsmijter staat nu in de intro op de home.
- Teksten volgens Victors teksten_v4 (leidend). Over: prijzenkast "Onze hoogste punten" (6 zichtbaar, rest uitklapbaar), "Waarom samenwerken?", zes dienstentegels in de projectvormen (`/over#diensten`) met CTA, "Speels in ontwerp. Serieus in realisatie." en "De fundering onder ons werk" met de Deelder-quote. Contact: bio van Victor met portret, uitgebreide CTA en stage-oproep. Footer: uitsmijter "Onze naam, een open houding" (Gulliver) en bankregel.
- Bloktype `statement` (mantra "Vorm, kleur, gelaagdheid. Ruimtes die verrassen." op de home); `list.zichtbaar`, `services.anker` en `services.vormen`, `projectGrid.links`.
- Veld en filter `opgave` (interieur / verbouw / nieuwbouw / landschap), ingevuld voor alle projecten.
- Gedeelde vormstijlen in `src/styles/vorm.css` (`data-vorm` → `--vorm-radius`, `--vorm-clip`) voor kaarten, hover-beeld en dienstentegels.
- 33 projecten uit de Dropbox-map (Concrete en Paper) met 277 beelden (max. 2400 px) en alt-teksten. Gegevens en teksten van de huidige site en de tekstbestanden in Dropbox, vertaald naar het Nederlands; per bestand een TODO voor Victor. Tasgram en Tommy Jeans staan als concept (`_*.md`, niet gebouwd) tot er een opleverjaar is. Overgeslagen: mappen zonder beelden (Tritents, Witte Panden, Heemraadssingel Hills, Sponge 3, Unstable, Temporadical, Insane terrain, Gateway House, Dissolving Landscape) en GoSidewalkSurfing (alleen een archieffoto van derden).
- Project Bright Light (gegevens van de huidige site, 17 foto's van Loes van Duijvendijk met alt-teksten, uitgelicht op home als groot). Intro is een concept; vraag, verhaal, materialen en omvang nog van Victor.
- Workhome Playhome: echte foto's (12, uit de Dropbox-map) in plaats van placeholders, met alt-teksten.
- Projectkaart in de vorm van het project (eerste `vorm`: `recht` = afgeronde hoeken, `rond` = cirkel/pil, `schuin` = parallellogram) als vlak in de projectkleur, met jaar (oplevering, anders opdracht) en titel. Kleur: `accentkleur`, anders bij de build de bepalende kleur uit het hero-beeld (`src/lib/projectkleur.ts`, sharp); tekst wit of zwart op contrast.
- Projectkaart met muis: hover toont de foto, horizontaal bewegen scrubt door de hero en de beelden uit de blokken (max. 6, pas geladen bij de eerste hover). Touch: foto zodra de kaart midden in beeld staat, met een kleurbalk voor type, jaar en titel; bij reduced motion direct de foto (`src/scripts/project-card.ts`).
- Home: "Meer projecten" toont de volgende `limit` uitgelichte projecten en zet de focus op de eerste nieuwe kaart.
- /wat, lijstweergave: het beeld aan de muis krijgt de vorm van het project.
- /wat: weergave Raster of Lijst (knoppen rechts in de filterbalk, keuze onthouden per bezoeker). In de lijst één rij per project zonder beeld; met een muis hangt het projectbeeld bij hover aan de cursor (GSAP `quickTo`, `src/scripts/hover-follow.ts`, zonder naloop bij reduced motion).
- Projectdetail: kruimelpad Home › Wat (ook in de JSON-LD), meer ruimte boven de titel. Titel en tagline schuiven per woord van onder in (`words-in.ts`).
- Projectdetail: de vraag kleurt woord voor woord in terwijl je scrollt (`src/scripts/ink-in.ts`); zonder JS of met reduced motion staat hij gewoon in kleur.
- Projectdetail: factsheet in twee helften. Eerst de filtereigenschappen (Type, Vorm, Kleur met swatch, Status, Schaal, Materiaal), elke waarde linkt naar `/wat` met dat filter aan; daarna Locatie, Omvang, Opdrachtgever, Bouwteam, Fotograaf, Jaar.
- Veld `vraag`: de ontwerpvraag van een project, groot in de accentkleur boven de intro.
- Velden `bouwteam` (in het factsheet) en een sectie "Opbouw van een project" in `lagado-content/README.md`.
- Projectoverzicht (/wat): titel staat links op één lijn met logo en filters, met een ondertitel uit `site.md` (`projecten.intro`, concepttekst, TODO: Victor). Leeg = geen ondertitel.
- Projectfilters als chips. Kleur zit in een dropdown met swatches (sluit met Escape of door ernaast te klikken, op mobiel in de flow), "Tot op de mm" heeft een pijltje. Opties die tot 0 projecten leiden worden uitgeschakeld (facetten), dus je komt nooit op een leeg resultaat uit. Op mobiel staan de filters in een schermvullende overlay (`<dialog>`) achter de knop "Filters (n)", met onderaan "Toon n projecten"; "Verras me", "Wis filters" en het aantal staan altijd buiten het paneel.
- Paginatransities met [Interlude](https://github.com/codrops/interlude) (`curtain`: een vlak in `--color-fg` schuift van onder over de pagina en onthult de volgende; omgekeerd bij terug). Laag 3b uit `_standards/TRANSITIONS.md`, geplaatst met `scripts/add-interlude.sh`. Lightbox sluit bij navigeren.
- Fonts: ABC Areal en ABC Areal Mono (variabel, by ABC Dinamo) met credit in de footer. Bestanden niet in git (licentie: geen publieke repo); `scripts/fonts.mjs` haalt ze op via `FONTS_URL` uit de privé-repo `All-This/fonts` (leest ook `.env`). Dark mode zet de `DRKM`-as aan.
- Hero met wisselende woorden na kop en subkop (`kopWissel`, `subkopWissel`, `link`): per woord gemaskeerd schuiven met GSAP, loopt per woord om, hoogte gereserveerd, pauzeknop (WCAG 2.2.2), stil bij reduced motion.
  Kop en subkop zonder `text-wrap: balance`/`pretty`.
- Projectfilters volgens Victor (teksten_v2): Type, Vorm, Kleur (met swatches) en "Verras me" direct; Status, Schaal, Materiaal onder "Tot op de mm".
- Scaffold Astro 7.3 (statisch, Node 22) met content collections op `lagado-content/` en Zod-schema volgens het contentmodel.
- Pagina's: home, projecten (overzicht met filters in de URL), projectdetail (feiten, credits, pers/awards, press-kit, volgend project), bureau, contact, privacy, 404.
- Bouwstenen: hero, text, image, gallery (lightbox), columns, quote, video, colors, beforeAfter, projectGrid, team, list, cta, services, logos, downloads.
- Cookie-consent (vanilla-cookieconsent v3 + iframemanager, NL, gebundeld) met video's pas na toestemming en optionele cookieloze statistiek.
- SEO: meta/OG, canonical, JSON-LD (ArchitectureFirm, CreativeWork, breadcrumbs), sitemap, robots.txt.
- Design-tokens (OKLCH, Utopia fluid type/space), breakout-grid, dark mode, view transitions.
- `scripts/placeholders.mjs` voor placeholder-beelden; README, AGENTS, netlify.toml, .nvmrc.
- Vijf placeholder-projecten + veld `homepageGrootte` (`s` / `m` / `l`) voor het homepage-raster.
- Fonts: Instrument Sans (variable) en DM Mono (specs/meta), self-hosted via Fontsource.
- `utopia-core-scss` + Sass: type- en spaceschaal in `tokens.scss` (360→2560, tweakbaar).
- `docs/sanity-plan.md`: plan voor de overstap van markdown naar Sanity (server-output, Visual Editing, Portable Text, migratiescript, terugvoeren naar `_standards`).
- Sanity-variabelen in `.env.example` en de README-tabel.
- `docs/sanity-plan.md` bijgewerkt naar het contentmodel op `staging` (filters, kaartkleur, hero-wisseltekst, `/over`) en project-id `unque637`.
- Sanity fase 1: `@sanity/astro`, `sanity` v6, React, `@astrojs/netlify`; Studio op `/admin` (project `unque637`, NL-taal). Site blijft statisch tot de datalaag omgaat.
- Sanity fase 2: Studio-schema's in `schema/` (project, pagina's, contact, site-instellingen, navigatie, 17 bouwstenen, beeld met verplichte alt of "decoratief", Portable Text). Waardenlijsten verhuisd naar `src/lib/waarden.ts`, gedeeld door Zod en Studio.
- Sanity fase 3: `scripts/migrate-to-sanity.ts` (`npm run migrate`, `-- --dry-run`). Herhaalbaar: vaste document-ID's en `_key`s, markdown → Portable Text, slugs → references, verborgen projecten (`_naam.md`) als draft. Gemigreerd naar `production`: 40 projecten, 2 concepten, pagina's, contact, instellingen en 312 beelden. `projecten.intro` in de site-instellingen is nu ook Portable Text.
- Sanity fase 4 en 5: de site leest alles uit Sanity. Server-rendered (`output: 'server'`) achter Netlify's CDN-cache (5 min, `stale-while-revalidate`); Visual Editing volgens `_standards/SANITY.md` (`/api/preview` met secret, ondertekende cookie, alleen in de iframe, Presentation tool met `resolve`). Datalaag `content.ts` → `loadQuery()` met cache per request, Zod controleert elk resultaat; stega alleen in getoonde tekst.
- Beelden via de Sanity-CDN (`<Img>` met srcset, hotspot als `object-position`), deelafbeelding bijgesneden rond de hotspot. Kaartkleur rekent met hetzelfde algoritme op een thumbnail uit de CDN. Downloads met `?dl=`.
- Portable Text via `<RichText>`; `#verras` in een link blijft de "Verras me"-knop. Eigen sitemap (`/sitemap-index.xml`) met projecten uit Sanity. Concepten zijn drafts: niet live, wel in de preview.
- Document-ID's zonder punt (`page-home`, `project-<slug>`): Sanity behandelt ID's met een punt als privé, waardoor pagina's en projecten zonder token onzichtbaar waren (lokaal en op Netlify). Opnieuw gemigreerd, oude documenten verwijderd.

### Verwijderd
- Content collections (`src/content.config.ts`), `src/lib/markdown.ts`, `marked`, `@astrojs/sitemap` en `scripts/placeholders.mjs`. `lagado-content/` blijft als archief en bron van de migratie.

### Opgelost
- Beeldviewer (gallery-lightbox): alle beelden stonden tegelijk in beeld, de nog niet geladen als kapot beeld met alt-tekst (`display: grid` overschreef `hidden`). Nu één beeld tegelijk, het vorige en volgende worden vooraf geladen, de pagina scrolt niet mee en de knoppen zijn grijze pillen.
- /wat, lijstweergave: de vorm (parallellogram) sneed de projecttitel af.
- Home: "Meer projecten" bleef zichtbaar na het laatste project (`.button` overschreef `hidden`).
- Kaartkleur werd in dev niet ververst na het vervangen van een foto.
- Typefouten in het script van `ThemeToggle.astro` (`astro check` is weer schoon): `theme` getypeerd, knop als `HTMLButtonElement` opgevraagd.
- Netlify secrets scanning: `FONTS_URL` uitgezonderd (`SECRETS_SCAN_OMIT_KEYS`), de build faalde omdat de URL in de README staat.

### Gewijzigd
- Studio: veld *Kaartgrootte op de home* weg uit projecten. Het deed niets: het projectraster op de home gebruikt een vaste indeling.
- Home: "Alle projecten" en "Over ons" onder het projectraster als tekstlinks in de stijl van de nav, in twee helften; de tweede begint waar "Projecten" in de nav begint. Projectkaarten komen met een stagger-reveal binnen zodra de eerste in beeld is (niet bij `prefers-reduced-motion`).
- Header is transparant; logo, links en themaknop in wit met `mix-blend-mode: exclusion` (op de header zelf), zodat ze leesbaar blijven op elke achtergrond. Met het mobiele menu open gewone kleuren.
- Blok Contactgegevens staat op de featurebreedte (zo breed als de paginakop), niet meer op popout.
- Contact heeft het template van Over: titel, intro en beeld, dan bouwstenen. Nieuw blok **Contactgegevens** (contact, bezoekadres, social, bedrijfsgegevens, downloads uit Contact → Gegevens), ook op andere pagina's te gebruiken. Bio, tekst, stage en kaartbeeld zijn blokken geworden (`scripts/sanity/2026-11-11-contact-blokken.ts`); Contactpersoon staat nu onder Gegevens.
- Header plakt bovenaan en schuift weg bij omlaag scrollen; bij omhoog scrollen (vanaf 32 px) komt hij terug. Bovenaan de pagina, met het menu open of met de focus in de balk blijft hij staan; zonder animatie bij `prefers-reduced-motion`.
- /projecten, filters: "Verras me" is geen eigen kolom meer maar staat rechts in de actieregel (naast "Verfijn", op mobiel naast "Filters") en in de overlay onder "Toon n projecten", met een nieuw dobbelsteen-icoon. Bij hover of focus speelt de Lottie-animatie "hover-pinch" (`lottie-web`, lichte SVG-speler, pas geladen bij de eerste hover; `src/scripts/verras-dobbelsteen.ts`); zonder JS of met reduced motion het statische icoon. Vanaf 64rem een kolom per filtergroep, ook dicht. De lijn onder de actieregel staat er op desktop alleen als "Verfijn" open is.
- /projecten, filters: vanaf 64rem ook met "Verfijn" open uitgevuld over de volle breedte, alle groepen even breed. Het aantal loopt direct achter een lang label ("Papieren werkelijkheid 12") in plaats van als losse kolom.
- Header en footer omgekeerd t.o.v. het thema: licht thema = donker vlak, donker thema = licht vlak (`--color-ink`, `--color-on-ink`, DRKM-as volgt mee). Logo (20px hoog) en menu (step-0) kleiner, balk lager.
- "Een serieus bureau voor speelse architectuur" (was "buro") in kop, payoff, paginatitel en footer, volgens teksten_v4.
- Zijruimte (`--gutter`) is nu `--space-s-3xl`: 16px op mobiel, ±64px op 1512, 108px op 2560; geldt voor header, raster en footer. Nieuwe spacestap `--space-5xl`, kleur `--color-ink`.
- CTA-blok: grote vraag met een kleine link in plaats van een omlijnd blok met knop.
- Paginatitels (h1) en het mantra krijgen dezelfde letterafstand als de hero-kop (-0.03em).
- Home: het grote herobeeld staat uit (`beelden: []`, hero mag nu zonder beeld); het projectraster loopt over de volle paginabreedte (gutter tot gutter), toont 12 projecten en heeft 16 uitgelichte projecten. Nieuwe kaartmaat `toren` (2×3) voor meer variatie in hoogte.
- Hero: wisselwoorden niet meer in de accentkleur maar met een dikke onderstreping (0,07em, met gaten bij staarten). Projecttitel niet meer in de accentkleur.
- Menu Projecten / Over / Contact: `/wat` → `/projecten`, `/waarom` → `/over` (301-redirects in `netlify.toml`). De content van Over staat nog in `bureau.md`.
- Hero: timing per regel via data-attributen (`data-hold`, `data-uit`, `data-leeg`, `data-in`, `data-fade`). Kop: 5 s staan, woord voor woord weg (0,5 s per woord), 2 s leeg, nieuwe woorden met 1 s per woord en een fade van 0,3 s. Subkop: idem, maar 0,125 s per woord weg, 0,75 s leeg en 0,25 s per woord erin. Nieuwe woorden worden onzichtbaar aangemaakt, zodat ze niet vooraf flitsen; nieuwe wisselwoorden en subkop-reeks volgens v4.
- Filters: direct zichtbaar Vorm, Kleur en Verras me (dobbelsteen); onder "Verfijn tot op de millimeter" Bestemming, Schaal, Gebouwd en Opgave. Materiaal is geen filter meer (wel in het factsheet). Schaal `stad` heet nu `plein`; `opgetekend` heet "Papieren werkelijkheid".
- Projectkaart: bovenregel is bestemming · jaar (bv. "Thuiskomen · 2024").
- Home: "Bekijk meer projecten" en "Of ontdek hoe we je kunnen helpen" onder het raster; het lege pers-blok is weg.
- De vijf testprojecten staan niet meer op de home (`featured: false`).
- Home: geen sectietitel boven het projectraster; "Meer projecten" en "Alle projecten" staan met meer ruimte erboven naast elkaar, elk de halve breedte (onder elkaar op mobiel).
- Projectkaart: alle titels even groot; scrubben wisselt de beelden hard (alleen het tonen van de foto fadet).
- Home: het projectraster toont projecten met `featured: true` (op `volgorde`) in plaats van een lijst `slugs`.
- `homepageGrootte` is nu `klein` (2×1), `hoog` (2×2), `breed` (3×1) of `groot` (3×2): kolommen × rijen in een raster van 6 vierkante kolommen met `grid-auto-flow: dense` (4 kolommen op tablet, alles vol breed op mobiel).
- /wat, raster: kaarten tonen alleen jaar en titel; tagline en plaats/programma alleen nog in de lijstweergave.
- /wat: Materiaal (uitgeklapt onder "Tot op de mm") is twee rastersporen breed met de opties in twee kolommen als dat past (`columns: 2 5rem`). In de mobiele overlay blijven het rijen.
- /wat: kleurfilter compact, alleen swatches zonder zichtbaar label. Naam en aantal staan in de tooltip en voor screenreaders (visually-hidden); aan = ring om de swatch, bij 0 projecten vervaagd. Kleur neemt nu één kolom in.
- /wat: met "Tot op de mm" dicht verdelen Type, Vorm en Kleur de volle containerbreedte en staan de kleuren in drie rijtjes; uitgeklapt weer zes kolommen met kleuren in twee rijtjes.
- /wat: filters als kolommen in plaats van rijen. Per groep het label erboven (mono, `--step--2`) en de opties onder elkaar; Kleur beslaat twee kolommen met de kleuren in twee rijtjes. Uitgeklapt lopen Status, Schaal en Materiaal in hetzelfde raster door (vanaf ±1000px alles op één rij). In de mobiele overlay blijven het rijen.
- Paginakop: de eerste alinea van een intro is groot, volgende alinea's kleiner op een eigen regel. Op /wat staat "Filter op wat je zoekt, of laat je verrassen." zo klein onder de grote zin (`site.md`, `projecten.intro`).
- /wat: aantal projecten en Raster/Lijst op één regel boven de lijst, in dezelfde typografie (de weergaveknoppen staan niet meer in de actieregel). De intro onder "Wat" loopt over de volle containerbreedte (`PageHeader` prop `breed`).
- Ruimte boven de eerste kop overal gelijk: één token `--page-top` (`--space-4xl`) voor hero, paginakop (Wat, Waarom, Contact, Privacy, 404) en projectkop. De paginakop had eerder `--space-xl`.
- Projectoverzicht (/wat) op featurebreedte (`.wrapper`, max 78rem). Filters opgebouwd als het factsheet: één rij per groep met het label in mono in een vaste kolom, opties als kale tekst (actief = onderstreept) met per optie het aantal projecten dat overblijft (0 = uitgeschakeld). Kleuren staan direct in de rij met swatch, zonder dropdown. Actieregel: Tot op de mm links, Wis filters ernaast (alleen als er iets aan staat), Raster/Lijst rechts. Het aantal projecten staat klein boven de lijst. "Verras me" is nu het woord "verrassen" in de intro (link naar `#verras` in `site.md`, wordt een knop met underline). Op mobiel dezelfde rijen in de overlay.
- Titelanimatie op projectdetail start pas als de paginatransitie klaar is (`interlude:idle`).
- Hero-kop altijd op drie regels, op elke schermbreedte: "Wij zijn een serieus / buro voor speelse / architectuur". De breuk na "serieus" staat in `home.md` (nieuwe regel in `kop`), het laatste wisselwoord krijgt een eigen regel, en de kop krimpt mee met de breedte (`cqi`). Zo past ook "sportieve landschappen".
- Header en footer lopen over de volle breedte van de viewport (`.wrapper--full`).
- Volgend project sluit direct aan op de footer (geen ruimte of lijn ertussen). Label en titel schuiven per woord van onder in zodra het blok in beeld komt (GSAP, `src/scripts/words-in.ts`, zelfde beweging als de hero; niets bij reduced motion).
- Projectmodel strakgetrokken: alle projectbestanden en `_template.md` in dezelfde volgorde (identiteit, filters, projectgegevens, kleur, beeld, credits). `oppervlakte` heet nu `omvang`, `opdrachtgeverType` `prive` heet nu `particulier`, `functie` is vervallen (de vraag vervangt hem). Fotografie staat in het factsheet in plaats van onderaan bij de credits.
- Hero-kop op mobiel (< 36rem) altijd op drie regels: "Wij zijn een serieus buro / voor speelse / architectuur". Max 20ch, laatste wisselwoord op een eigen regel, en op smalle schermen krimpt de kop mee (`cqi`) zodat de eerste regel past.
- Paginatransitie: eigen variant `curtain-lagado`, waarin header en footer meedrijven met de content. Bij `curtain` bleef de header stilstaan terwijl de pagina eronder wegschoof.
- Kleurfilter: dropdown toont kleuren onder elkaar als lijst (swatch, label, vinkje bij actief) in plaats van chips, rechts uitgelijnd onder de chip. Aantallen op "Kleur" en "Filters" in ABC Areal Mono, zodat de chip niet per cijfer van breedte verspringt.
- Header: woordmerk LAGADO als inline SVG (`Logo.astro`) in de accentkleur. Nieuwe accentkleuren (licht: blauwpaars, donker: oranje). Koppen iets strakker gespatieerd, hero-kop op mobiel `--step-4`. Huis aan de Maas groot (`l`) op de homepage.
- Instrument Sans en DM Mono (Fontsource) vervangen door ABC Areal; Fontsource-pakketten verwijderd.
- Menu Wat / Waarom / Contact; URL's `/projecten` → `/wat`, `/bureau` → `/waarom`.
- Contentmodel: `type` (thuiskomen / de hort op), `status` (af / bijna / opgetekend), nieuw `vorm`, `kleuren`, `schaal`, `materialen`; alle projecten omgezet.
- Teksten Home, Waarom en Contact uit "LAGADO website 2026 teksten_v2".
- Deploy-workflow volgens `_standards/DEPLOY.md`: features via PR naar `staging` (branch deploy op `staging--lagadoarchitects.netlify.app`), gebundelde releases naar `main`. Branch protection op `staging`.
- `netlify.toml`: geen build bij commits met alleen documentatie (`*.md` in de root, `.github/`). Markdown-content in `lagado-content/` start wel een build.
- Content: `over.md` → `bureau.md`; navigatie Projecten / Bureau / Contact; contactformulier verwijderd en contactgegevens aangevuld uit Victors teksten (postcode, telefoon, architectenregister, BNI); nieuwe blokken `services`, `logos`, `downloads` en projectveld `pressKit`; `privacy.md` toegevoegd.
- Hero: meer ruimte boven de titel (`--space-4xl`).
- Dark mode volgt standaard `prefers-color-scheme`; toggle cyclus system → light → dark.

### Verwijderd
- Projectvelden `stijl`, `themas`, `doelgroep` en de oude waarden van `type`/`status`.
- Handmatige `tokens.css` (vervangen door `tokens.scss` + `utopia-core-scss`).

### Onderhoud
- `.github/dependabot.yml`: wekelijkse updates naar `staging`, gegroepeerd (Astro, minor/patch).
- `.gitignore` aangescherpt (`.env.*`, `.netlify`, `.claude/`, …); `TODO.md` toegevoegd.
- GitHub-repo `astrobuildclub/lagadoarchitects.com` aangemaakt; scaffold op `feat/scaffold`.
- Netlify (All This) gekoppeld: https://lagadoarchitects.netlify.app/
- README afgestemd op `~/Code/_standards/README.template.md`; GitHub About ingevuld.
