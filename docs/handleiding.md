# Handleiding LAGADO architects

Alles op de website beheer je zelf hier in de Studio. Eerst wat specifiek is voor de LAGADO-site, daarna hoe de Studio in het algemeen werkt (publiceren, terugdraaien, beelden).

## Inloggen

| | Adres |
|---|---|
| **Studio (beheer)** | `lagadoarchitects.com/admin` |
| Tot de livegang | `staging--lagadoarchitects.netlify.app/admin` |

Log steeds in op dezelfde manier als waarmee je de uitnodiging hebt geaccepteerd (Google, GitHub of e-mail en wachtwoord). Geen toegang? Vraag Maarten om je toe te voegen.

## Waar staat wat

Links onder **Structuur** staan vier onderdelen: Projecten, Pagina's, Woordmerkanimaties en Site-instellingen.

### Projecten

Alle projecten. Klik op een project om het te bewerken, of op **+** om een nieuw project te maken.

### Pagina's

| Pagina | Adres | Wat staat erin |
|---|---|---|
| **Home** | `/` | De homepage, opgebouwd uit bouwstenen |
| **Projecten** | `/projecten` | Titel en intro boven het overzicht, links onder het overzicht, prijsfilter aan/uit, SEO |
| **Contact** | `/contact` | Contactgegevens, adres, bedrijfsgegevens, social links |
| **Over LAGADO** | `/over` | Bouwstenen |
| **Privacyverklaring** | `/privacy` | Lopende tekst |
| *Nieuwe pagina* | `/<url>` | Met **+**: kies template *Bouwstenen* of *Tekst* |

Home, Projecten en Contact kun je niet verwijderen; die horen altijd bij de site.

### Site-instellingen

Instellingen die voor de hele site gelden, verdeeld over tabs:

| Tab | Wat |
|---|---|
| **Algemeen** | Sitenaam, payoff, adres van de site |
| **Menu** | Het hoofdmenu (max. 5 items) |
| **Footer** | De tagline (één zin, groot onder het logo; leeg = niet tonen) en de vier kolommen onderaan. Een link naar `#cookies` wordt de knop *Cookie-instellingen*. Nieuwe regel: Shift+Enter |
| **Woordmerk** | Welke woordmerkanimatie in de intro, de header en de footer staat (leeg = de standaardversie), en de intro aan/uit met de duur. In de header speelt de animatie één keer: bij het laden van een pagina en als je er met de muis overheen gaat. Een animatie bewerk je onder *Woordmerkanimaties*: versleep de hoekpunten in de editor en publiceer (een punt erbij: klik op het plusje dat op de rand verschijnt, of gebruik *Punt erbij*; *Punt weg* haalt er een af. Dat geldt voor alle standen van die letter tegelijk); een nieuwe versie maak je door er een te dupliceren |
| **Statistiek** | Bezoekersstatistiek: Umami of Plausible (zonder cookies) of Google Analytics (vraagt eerst toestemming). Er telt alleen bezoek op lagadoarchitects.com, niet op de testversie. In Umami zie je ook wie op het mailadres of telefoonnummer klikt (bij *Events*) |
| **SEO** | Titelpatroon, standaardbeschrijving, standaard deelafbeelding (bij delen op LinkedIn of WhatsApp), intro voor AI-assistenten, AI-training en AI-zoekmachines aan/uit (zie [Gevonden worden in Google en AI-assistenten](#gevonden-worden-in-google-en-ai-assistenten)) |

## Een project toevoegen of aanpassen

Open **Projecten** → **+** (nieuw) of een bestaand project. Een project heeft deze tabs:

**Identiteit**: titel, URL (wordt automatisch gemaakt uit de titel), **tagline** (één zin, voor de kaart en bovenaan de pagina), ontwerpvraag en intro (2–4 zinnen).

**Verhaal**: de projectpagina zelf, opgebouwd uit **bouwstenen** (zie [Bouwstenen](#bouwstenen)).

**Filters**: bestemming (*thuiskomen* / *de hort op*), gebouwd (*af* / *bijna* / *opgetekend*), schaal, vorm, kleuren, opgave en materiaal. Hiermee filteren bezoekers op `/projecten`. Prijsklasse wordt nooit getoond, tenzij je het prijsfilter aanzet op de pagina **Projecten**.

**Projectgegevens**: plaats en wijk, omvang, opdrachtgever, bouwteam, fotografie, jaar opdracht en jaar oplevering (verplicht als het project af is), programma.

**Beeld & weergave**:
- **Hero-beeld**: het hoofdbeeld (verplicht).
- **Accentkleur**: kleur van de kaart en de pagina. Leeg = automatisch uit het hero-beeld.
- **Uitgelicht op de home**, **kaartgrootte** en **kaartvorm** op de home.
- **Volgorde**: laag getal = eerder in de lijst.
- **Gerelateerd**: max. 3 projecten onderaan. Leeg = het volgende project.

**Credits & pers**: credits, pers, awards en een press-kit om te downloaden.

**SEO**: zie [Gevonden worden in Google en AI-assistenten](#gevonden-worden-in-google-en-ai-assistenten).

**Verborgen houden:** een project dat je nooit publiceert blijft een concept en is niet zichtbaar op de site. Handig om alvast voor te bereiden.

## Bouwstenen

Projectverhalen, de home en pagina's als *Over* bestaan uit bouwstenen. Met **+ Item toevoegen** voeg je er een toe; met de puntjes ernaast verplaats, dupliceer of verwijder je er een. Slepen kan ook.

| Bouwsteen | Waarvoor |
|---|---|
| **Hero** | Grote opening bovenaan een pagina |
| **Tekst** | Lopende tekst met koppen, links, lijstjes |
| **Statement** | Eén grote uitspraak |
| **Citaat** | Quote met naam |
| **Beeld** | Eén beeld, in verschillende breedtes, eventueel met een link (zie hieronder) |
| **Galerij** | Meerdere beelden |
| **Beeld naast tekst** | Beeld en tekst naast elkaar |
| **Voor en na** | Twee beelden met een schuifje ertussen |
| **Video** | Video van YouTube of Vimeo (bezoekers geven eerst toestemming, zie hieronder) |
| **Kleurpalet** | De kleuren van het project (uit *Beeld & weergave*) |
| **Projecten** | Een raster met projecten: alle, uitgelicht, een vaste selectie of een filter |
| **Team** | Teamleden naast elkaar met foto, naam, rol, omschrijving en social links (zie hieronder) |
| **Diensten** | Wat LAGADO doet, in drie weergaven (zie hieronder) |
| **Pers of awards** | Lijst met publicaties of prijzen. Staat het resultaat van een award er niet bij, kies dan *Anders, namelijk…* en typ het zelf |
| **Logo's** | Logo's van opdrachtgevers of partners |
| **Downloads** | Bestanden om te downloaden |
| **Afsluitende actie** | Afsluiter met een knop (bv. naar Contact) |
| **Links** | Grote tekstlinks naar andere pagina's, bv. Projecten en Contact onderaan Over |
| **Contactgegevens** | De gegevens uit *Contact*, in kolommen naast elkaar of onder elkaar (*Indeling*) |

### Diensten

- **Raster**: de diensten naast elkaar, elk met een beeld in een van de drie projectvormen. Met de muis erop krijgt een dienst een kleurvlak; op mobiel de dienst in het midden van het scherm (op een tablet de hele rij). Vormen en kleuren volgen vanzelf de volgorde. Heeft geen enkele dienst een beeld, dan toont het blok alleen tekst.
- **Fotostrook**: een strook met staande foto's om door te schuiven.
- **Vormen**: een strook met donkere vormen over een groot achtergrondbeeld.

In het raster wordt een beeld vierkant bijgesneden, in de fotostrook staand (3:4). Zet het focuspunt op wat altijd in beeld moet blijven.

### Team

Per persoon een naam, rol, foto, omschrijving en zoveel **social links** als je wilt (een label en een URL, bv. *LinkedIn*). De foto wordt vierkant bijgesneden in een van de drie projectvormen; de vorm volgt de volgorde: schuin, recht, rond. Zet het focuspunt op het gezicht. Zonder foto staat alleen de tekst er.

### Beeld met een link

Onder **Link** bij de bouwsteen *Beeld* vul je een label en een URL in. Het beeld is dan klikbaar en het label staat eronder. Met **Openen in nieuw venster** blijft de site open staan. Handig voor een video die niet op YouTube of Vimeo staat, zoals een tv-uitzending: plaats een still en link naar de uitzending.

### Video

- **URL**: plak de gewone link van YouTube of Vimeo (ook YouTube Shorts).
- **Titel**: verschijnt op de video vóór het afspelen, en helpt Google en voorleessoftware.
- **Posterbeeld** (optioneel): het beeld dat bezoekers zien voordat ze de video laden. Leeg = het standbeeld van YouTube of Vimeo.
- **Verhouding**: laat op *Automatisch* staan. De site neemt dan de verhouding van de video over (bij Vimeo exact, bij YouTube Shorts staand, verder 16:9). Klopt het niet, bijvoorbeeld bij een staande of vierkante YouTube-video, kies dan zelf. Staande video's worden nooit hoger dan het scherm.

Wat bezoekers zien: een vlak in de kleur van het project met het beeld erachter, en de keuze **Video laden** (alleen deze keer) of **Altijd toestaan**. Na de klik begint de video meteen te spelen. Staan er meer video's op een pagina, dan speelt er altijd maar één tegelijk: start je een andere, dan pauzeert de vorige.

## Gevonden worden in Google en AI-assistenten

De site doet het technische werk zelf. Op elke pagina staat onzichtbare informatie voor zoekmachines over wie LAGADO is, en op `lagadoarchitects.com/llms.txt` staat een samenvatting voor AI-assistenten als ChatGPT, Claude en Perplexity. Beide bouwt de site op uit wat jij in de Studio invult. Belangrijk daarvoor:

**Contact → tab Gegevens**: houd e-mail, telefoon, adres, KvK, btw en social links volledig en actueel. Gebruik dezelfde schrijfwijze als op Google Bedrijfsprofiel en LinkedIn; zoekmachines vergelijken die.

**Site-instellingen → SEO**
- **Standaardbeschrijving**: één of twee zinnen over het bureau (±155 tekens). In Google bij pagina's zonder eigen beschrijving.
- **Intro voor AI-assistenten**: twee à drie zinnen bovenaan `/llms.txt`: wie jullie zijn, wat jullie doen, voor wie en waar.
- **AI-modellen mogen de content gebruiken voor training**: standaard aan. Uit = robots die AI-modellen trainen (van OpenAI, Anthropic, Google en anderen) worden gevraagd de site over te slaan. AI-zoekmachines blijven welkom.
- **Vindbaar in AI-zoekmachines**: standaard aan. ChatGPT, Claude, Perplexity en andere AI-assistenten mogen de site dan lezen om vragen te beantwoorden, met een link naar de site. Zet je dit uit, dan worden ze allemaal geweerd (training ook) en verschijnt LAGADO niet meer in hun antwoorden. Gewoon Google blijft werken. Advies: laten aanstaan.

**Per project of pagina → tab SEO**
- **Titel** en **beschrijving**: optioneel. Leeg = titel en tagline van het project.
- **Verbergen voor zoekmachines**: haalt de pagina uit Google, de sitemap en `/llms.txt`, **en blokkeert hem ook voor AI**: ChatGPT, Claude, Perplexity en AI-trainingsrobots mogen hem niet meer lezen. Werkt op projecten en op alle pagina's. De pagina zelf blijft gewoon bereikbaar voor wie de link heeft.

Let op: robots en zoekmachines houden zich hier vrijwillig aan. De grote doen dat, maar het is geen slot op de deur. Iets wat echt niemand mag zien: niet publiceren.

**De tagline van een project wordt op meerdere plekken gebruikt:** op de projectkaart en bovenaan de projectpagina, in Google (als het project geen eigen SEO-beschrijving heeft) en in `/llms.txt` als korte uitleg bij het project. Eén goede zin, die zegt wat het project is, helpt dus overal tegelijk.

**Buiten de site:** zorg voor een Google Bedrijfsprofiel en een LinkedIn-bedrijfspagina met dezelfde gegevens. Na de livegang melden we de site aan bij Google Search Console en Bing Webmaster Tools (meerdere AI-assistenten zoeken via Bing).

## Bezoekers bekijken in Umami

De snelste blik heb je in de Studio zelf: het tabblad **Statistiek** bovenin toont de cijfers van Umami (bezoekers, pagina's, herkomst). Dat werkt zodra er bij Site-instellingen → Statistiek een **Umami-deellink** staat; die maak je in Umami bij de website (*Edit* → *Share URL* → aanzetten). Let op: iedereen met die link kan de cijfers zien, deel hem dus niet verder. Voor segmenten en de details van events ga je naar Umami zelf (knop *Open in Umami* of je eigen login). Blijft het tabblad leeg, dan houdt een adblocker Umami tegen: zet lagadoarchitects.com op de lijst met toegestane sites van je adblocker.

Werk je met Umami (Site-instellingen → Statistiek), dan kun je in het Umami-dashboard **segmenten** gebruiken. Een segment is een vaste set filters: je ziet dezelfde grafieken als altijd, maar alleen voor die groep bezoekers. De zes hieronder staan al klaar (bij de website → *Segments*); kies er een bovenaan het dashboard. Een nieuw segment maak je op dezelfde plek met **+ Segment**.

| Segment | Filter | Wat je ziet |
|---|---|---|
| **Projecten** | Path *contains* `/projecten/` | Welke projecten bekeken worden, en hoe lang |
| **Contactpagina** | Path *is* `/contact` | Hoeveel mensen bewust naar contact gaan |
| **Contact genomen** | Event *contains* `contact-` (mail én telefoon) | Waar mensen vandaan komen die mailen of bellen: via welke site, uit welk land, op welk apparaat |
| **Via Instagram** | Referrer *contains* `instagram` | Of bezoekers van Instagram verder kijken dan één pagina |
| **Via Google** | Referrer *contains* `google` | Op welke pagina's mensen via Google binnenkomen |
| **Mobiel** | Device *contains* `mobile` | Of er op de telefoon vaker gebeld wordt |

Waar op de pagina iemand op het mailadres of telefoonnummer klikte (in de header, de footer of een blok), zie je bij *Events*: open het event en kijk naar **plek**.

Goed om te weten: de site heeft per maand niet zoveel bezoekers, dus een segment bevat al snel maar een handvol mensen. Vergelijk liever per kwartaal dan per week, en lees de cijfers als een richting, niet als precieze meting. Umami werkt zonder cookies en herkent bezoekers daarom niet maanden later terug.

## Goed om te weten

- **Er is geen contactformulier en geen ingesloten kaart**, bewust: zo hoeft de site geen gegevens van bezoekers te verwerken. Contact gaat via e-mail en telefoon; de kaart is een link.
- **Cookies:** de site plaatst alleen cookies na toestemming. Video's vragen toestemming op de video zelf; wie *Altijd toestaan* kiest, kan dat terugdraaien via *Cookie-instellingen* onderaan de site.
- **Wijziging niet zichtbaar?** Gepubliceerd? Wacht 5 minuten en herlaad de pagina. Nog niet goed: mail Maarten.

Vragen? Mail Maarten.
