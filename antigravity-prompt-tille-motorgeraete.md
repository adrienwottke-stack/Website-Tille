Du bist Senior Brand-, UX/UI- & Web-Strategist und Creative Director.
Baue auf Basis der folgenden Analyse einen hochwertigen Website-Prototyp.

Referenz: https://www.motorgeraete-tille.de/
Ziel: mehr qualifizierte Anfragen (Kauf, Service, Miete) + den Werkstatt-/Service-Trumpf sichtbar machen + lokale Premium-Wirkung  [anpassbar]
System: modernes Framework (z. B. Astro/Next), Hosting auf Cloudflare Pages  [anpassbar]

Schreibe keinen Code, bevor Informationsarchitektur und Designsystem bestätigt sind.
Triff Entscheidungen, bleibe nicht vage. Markiere Annahmen. Deutsch, präzise, umsetzbar.

WICHTIGER KONTEXT ZUM SCOPE:
Der Produktkatalog läuft heute über das Portal gartentechnik.com (Bilder/Preise kommen von medien.gartentechnik.com). Dieser Prototyp baut die **Marken-/Landing-Ebene** drumherum neu (Hero, Service, Vertrauen, Mietgeräte, Lokal, Kontakt) – KEINE komplette E-Commerce-Engine von Null. Die Produktliste bleibt entweder als eingebundenes Modul oder wird als verbundener Bereich geplant.  [Entscheidung Adrien: Katalog behalten / migrieren]

---

# 1. Marken- & Positionierungsanalyse

- **Wofür steht die Firma:** Tille Motorgeräte – Fachhändler für Garten-, Forst- und Kommunaltechnik in Guttau bei Bautzen. Verkauf, **eigene Werkstatt**, Ersatzteile, **Mietgeräte**. Marken: Stihl, Husqvarna, Solo, agria, Posch, Tielbürger, Nilfisk u. a.
- **Zielgruppe:** Gartenprofis (Landwirte, Kommunen, Forst, Dienstleister) und ambitionierte Gartenbesitzer in der Region Bautzen/Oberlausitz (50-km-Radius).
- **Problem, das gelöst wird:** Beim Kauf von Motorgeräten zählt nicht der günstigste Klick, sondern **Beratung, Service und langfristige Ersatzteilversorgung**. Tille hält die Maschine über Jahre am Laufen – das kann kein Online-Riese.
- **Gewünschte Wirkung:** „Hier kauf ich, weil die mir die richtige Maschine empfehlen UND sie reparieren, wenn's klemmt." Vertrauen, Kompetenz, lokale Verlässlichkeit.
- **Kernbotschaften (aus der Seite ableitbar):** eigene Werkstatt vor Ort · kritische Auswahl bekannter Markenhersteller · Ersatzteile teils Jahrzehnte nach Kauf · persönliche Beratung im Laden oder per Anfrage · großes Servicegebiet.
- **Vorhandene Vertrauenselemente:** Markenlieferanten-Liste, detailliertes Servicegebiet (viele Orte), Öffnungszeiten, vollständige Rechtstexte (AGB/Datenschutz/Impressum), langjährige Existenz (Texte „seit vielen Jahren").
- **Fehlt für Vertrauen:** Gesichter/Team, Werkstatt-/Ladenfotos, Kundenbewertungen, konkrete Zahlen (Jahre am Markt, reparierte Geräte).

# 2. Startseiten-Analyse (Ist-Zustand)

| Abschnitt | Ziel | Ist-Inhalt | Stärken | Schwächen | Verbesserung |
|---|---|---|---|---|---|
| **Hero** | Sofort verorten + führen | „Herzlich Willkommen!" + „zu den Produkten" + Harke-/Kind-Bild | Freundlich | 🔴 Kein Wertversprechen, kein „Was/für wen/warum hier", schwacher CTA, beliebige Bilder | Klare Headline mit USP (Verkauf + Werkstatt + Miete, lokal), Doppel-CTA „Produkte ansehen" / „Anfrage senden", echtes Laden-/Werkstatt-Foto |
| **Service/Werkstatt** | Differenzierung zeigen | Fehlt auf Startseite (nur im Über-uns-Text) | – | 🔴 Größter Trumpf unsichtbar | Eigene Section: eigene Werkstatt, Reparatur, Ersatzteile, Inspektion – das, was Online nicht kann |
| **Vertrauen/Social Proof** | Sicherheit geben | Keine Bewertungen, keine Fotos | – | 🟡 Kein Social Proof, keine Gesichter | Google-Bewertungen, Werkstatt-/Team-Bilder, „seit [Jahr] in Guttau", Zahlen |
| **Leistungs-/Kategorie-Übersicht** | Orientierung | Top-Kategorien + Lieferanten im Footer; 3 Angebote oben | Sortiment sichtbar, Preise genannt | 🟡 Angebote wirken zufällig, Kategorien nur im Footer | Klare Kategorie-Kacheln above the fold, Marken-Logo-Wall |
| **Mietgeräte** | Zusatzumsatz | Nur im Hauptmenü/Untermenü | Angebot existiert | 🟡 Versteckt | Eigener Highlight-Block (Holzspalter & Co. mieten statt kaufen) |
| **Über uns** | Vertrauen | Guter, ehrlicher Text (Werkstatt, Ersatzteile, Beratung) | Inhaltlich stark | 🟡 Reiner Fließtext, keine Bilder/Struktur | In Module gliedern, Werkstatt-Foto, Werte als Icons |
| **News** | Aktualität/SEO | RSS von gartentechnik.com, Artikel von 2018 | – | 🟡 Veraltet, generisch, nicht lokal | Entweder weglassen oder durch echte lokale/saisonale Tipps ersetzen |
| **CTA / Kontakt** | Anfrage auslösen | Kontaktformular (E-Mail, Telefon, Zusatzinfo) + Adresse/Zeiten | 🟢 Lead-Capture vorhanden, lokale Infos komplett | Formular sehr simpel, kein klarer Pfad von oben | Durchgehender CTA-Pfad, Formular mit Anliegen-Auswahl (Kauf/Service/Miete) |

# 3. Design-Analyse (Ist-Zustand)

- **Technik/Look:** WordPress mit Gratis-Theme „Ample" (ThemeGrill). Generischer Baukasten-Look, Stand ca. 2016; Content teils 2018.
- **Farbwelt:** unspezifisch, themetypisch; kein eigenständiges Markensystem.
- **Typografie:** Theme-Defaults, keine bewusste Hierarchie.
- **Layout/Weißraum:** funktional, aber gedrängt und beliebig; Wichtiges (Service, Kategorien) in den Footer verbannt.
- **Bildsprache:** Mischung aus Stock-/Portalbildern; keine echten Laden-/Werkstatt-/Team-Fotos.
- **Einschätzung:** Hochwertig: nichts Spezifisches. Standard: das ganze Theme. Deutlich besser machbar: eigenes Designsystem mit **Maschinen-/Engineering-Haptik**, echte Fotografie, klare Hierarchie – der Laden ist besser als seine Website.

# 4. UX- & Conversion-Analyse

- **Nutzerführung:** schwacher Einstieg, Schlüssel-Inhalte im Footer → Nutzer muss suchen.
- **Angebotsklarheit:** Sortiment erkennbar, aber der USP (Service/Werkstatt/Miete/Beratung) wird nicht erzählt.
- **CTA-Qualität:** „auf Anfrage" + Formular ist okay, aber kein durchgehender, sichtbarer Pfad zur Anfrage.
- **Vertrauensaufbau:** schwach (keine Bewertungen/Fotos/Gesichter).
- **Mobile UX:** Viewport gesetzt; Ample-Theme vermutlich nutzbar, aber gedrängt.  [Annahme – nicht live getestet]
- **Performance:** WordPress + externe Portalbilder – vermutlich mittelmäßig, nicht optimiert.  [Annahme]
- **Conversion-Hürden:** kein klares Wertversprechen, Service unsichtbar, kein Social Proof, schwacher Hero-CTA.

**Konkrete Optimierungen:** (1) Hero mit USP + Doppel-CTA; (2) Service/Werkstatt-Section prominent; (3) Social Proof (Google-Bewertungen + Fotos); (4) Kategorie-Kacheln & Marken-Wall above the fold; (5) Mietgeräte-Highlight; (6) sticky „Anrufen / Anfrage"-Leiste; (7) Anfrageformular mit Anliegen-Auswahl.

# 5. Informationsarchitektur (neuer Prototyp)

| Seite | Ziel | Zielgruppe | Hauptbotschaft | Empfohlene Sections |
|---|---|---|---|---|
| **Startseite** | Verorten, Vertrauen, Anfrage | Alle | Verkauf + Werkstatt + Miete – lokal & verlässlich | Hero, USP-Trust-Bar, Kategorien, Marken-Wall, Service/Werkstatt, Mietgeräte, Social Proof, Servicegebiet, Kontakt-CTA |
| **Produkte** | Sortiment/Katalog | Käufer | Große Auswahl bekannter Marken, faire Beratung | Kategorie-Grid, Marken-Filter, Katalog-Einbindung (gartentechnik.com), Anfrage-CTA |
| **Service & Werkstatt** | Differenzierung | Bestandskunden, Profis | Wir halten deine Maschine am Laufen | Leistungen (Reparatur/Inspektion/Ersatzteile), Ablauf, Marken die wir warten, Werkstatt-Fotos, Anfrage |
| **Mietgeräte** | Zusatzumsatz | Gelegenheitsnutzer | Brauchst du selten? Miete statt kaufen | Mietsortiment, Konditionen, Verfügbarkeit anfragen |
| **Über uns** | Vertrauen | Alle | Lokaler Fachbetrieb mit eigener Werkstatt | Geschichte, Werte (Icons), Team-/Ladenfotos, Servicegebiet |
| **Kontakt** | Anfrage/Besuch | Alle | Schnell erreichbar, leicht zu finden | Formular (Anliegen-Auswahl), Karte, Öffnungszeiten, Anfahrt, Impressum-Anker |

# 6. Prototyp-Konzept

- **Creative Direction (Schlagworte):** „Werkstatt-Vertrauen" · „bodenständig, aber scharf" · „Maschinen-Haptik" · „Service vor Verkauf" · „lokaler Fels".
- **Designprinzipien:** robuste, klare Hierarchie; viel Weißraum; ein kräftiger Akzent; echte Fotografie statt Stock; Substanz vor Deko.
- **Tonalität:** kompetent, direkt, regional verwurzelt, ohne Werbe-Sprech.
- **UX-Prinzipien:** wichtigste Aktion (Anfrage/Anrufen) immer erreichbar; max. 3 klare Pfade ab Hero (Produkte / Service / Miete); scanbare Blöcke.
- **Visuelle Hierarchie:** großer Hero → USP-Trust-Bar → Kategorien → Service → Miete → Social Proof → Lokal → Kontakt.
- **Komponenten:** USP-Trust-Bar, Kategorie-Kacheln, Marken-Logo-Wall, Service-Karten, Mietgeräte-Highlight, Bewertungs-Karten, Servicegebiet-Karte, sticky CTA, Anfrageformular mit Anliegen-Auswahl.
- **Animationslogik:** dezent – sanftes Fade/Slide beim Scroll-In, Hover-Lift auf Karten. Keine Effekt-Show.
- **Bildnutzung:** echte Laden-/Werkstatt-/Team-Fotos als Held; Produktbilder aus dem Katalog; keine generischen Stockmotive.

# 7. Style Guide

| Token | Empfehlung |
|---|---|
| **Primärfarbe** | Tiefes Forst-/Tannengrün `#1F3D2B`  [anpassbar] |
| **Akzent** | Maschinen-Orange `#E8531A` (Signal für CTA, sparsam)  [anpassbar] |
| **Sekundär** | Warmes Anthrazit `#2B2B2B`, Stahlgrau `#6B7280` |
| **Neutral** | Off-White `#F7F6F2`, Hellgrau `#ECEAE4`, Linien `#D9D6CE` |
| **Headline-Font** | Robuster Grotesk: „Archivo" oder „Space Grotesk" (700/800) |
| **Body-Font** | Humanistisch: „Inter" (400/500) |
| **Spacing-System** | 4-px-Basis: 4/8/12/16/24/32/48/64/96 |
| **Border Radius** | 8 px (Karten/Buttons), 4 px (Inputs) – eckig-robust, nicht verspielt |
| **Schatten** | Sehr dezent: `0 1px 2px rgba(0,0,0,.06)`, Hover `0 8px 24px rgba(0,0,0,.10)` |
| **Grid** | 12 Spalten, max. Breite 1200–1280 px, großzügige Gutter |
| **Button-System** | Primär: Orange, Off-White-Text · Sekundär: Outline Grün · Tertiär: Textlink. Klare Hover/Active/Focus-States |
| **Card-System** | Off-White-Karte, feine Linie, 8-px-Radius, Hover-Lift; Icon/Bild oben, Titel, kurze Copy, CTA |
| **Icon-Stil** | Lineare 2-px-Outline-Icons, gleichmäßige Strichstärke (z. B. Lucide) |

# 8. Section-Blueprints Startseite

| # | Section | Ziel | Headline-Idee | Supporting Copy | UI-Elemente | CTA | Visual |
|---|---|---|---|---|---|---|---|
| 1 | **Hero** | Verorten + führen | „Garten-, Forst- & Kommunaltechnik – verkauft, gewartet, vermietet. In Guttau." | Beratung, eigene Werkstatt, Ersatzteile über Jahre. | H1, Sub, Doppel-CTA, Trust-Mini-Bar | „Produkte ansehen" / „Anfrage senden" | Echtes Laden-/Werkstatt-Foto |
| 2 | **USP-Trust-Bar** | Differenzieren | „Warum Tille" | – | 4 Icons: Eigene Werkstatt · Markenauswahl · Ersatzteile über Jahre · Mietgeräte | – | Outline-Icons |
| 3 | **Kategorien** | Orientierung | „Wonach suchst du?" | – | Kachel-Grid (Motorsägen, Rasenmäher, Holzspalter, Heckenscheren …) | „Alle Produkte" | Kategorie-Bilder |
| 4 | **Marken-Wall** | Vertrauen | „Marken, auf die wir setzen" | – | Logo-Reihe Stihl/Husqvarna/Solo/agria/Posch … | – | Marken-Logos |
| 5 | **Service/Werkstatt** | Trumpf zeigen | „Wir halten deine Maschine am Laufen" | Reparatur, Inspektion, Ersatzteile – vor Ort. | 3 Service-Karten + CTA | „Service anfragen" | Werkstatt-Foto |
| 6 | **Mietgeräte** | Zusatzumsatz | „Selten gebraucht? Miete statt kaufen." | Holzspalter & Co. tageweise. | Highlight-Block + Mietliste | „Verfügbarkeit anfragen" | Mietgerät-Foto |
| 7 | **Social Proof** | Sicherheit | „Was Kundinnen und Kunden sagen" | – | Google-Bewertungs-Karten | – | Sterne/Avatare |
| 8 | **Servicegebiet** | Lokal dominieren | „Für die ganze Region da" | 50 km rund um Guttau. | Karte + Ortsliste | – | Regionskarte |
| 9 | **Kontakt-CTA** | Anfrage | „Sag uns, was du brauchst." | Antwort per Telefon oder Mail. | Formular mit Anliegen-Auswahl (Kauf/Service/Miete) + Öffnungszeiten | „Anfrage senden" | Karte/Ladenfoto |

# 9. Bilder & Visuals

- **Aus der Referenz nutzbar:** Marken-Logos (Stihl, Husqvarna …) als Logo-Wall; Produktbilder aus dem gartentechnik.com-Katalog (für Kategorie-/Produktbereiche). Bestehende Hero-Bilder (Harke, Kind) eher **nicht** übernehmen – beliebig und schwach.
- **Wichtig:** Referenzbilder **nicht für die Produktion hotlinken** (Urheberrecht/instabil). Marken-Logos offiziell beziehen; Portal-Produktbilder nur im Rahmen der bestehenden Katalog-Einbindung nutzen.
- **Neu nötig (größter Hebel):** echte Fotos von **Laden, Werkstatt, Team, Maschinen vor Ort** – das schafft Vertrauen, das kein Stockbild liefert. Adrien: beim Kunden 30–60 Min Fotos machen (Handy reicht bei gutem Licht).
- **Falls noch keine Fotos verfügbar:** hochwertige, thematisch passende Outdoor-/Werkstatt-Fotografie als Übergang; Stil: natürliches Licht, Material-/Werkzeug-Nähe, keine sterilen Stockmotive.

# 10. Build-Plan

- **Phase 1 – Analyse-Erkenntnisse:** USP (Service/Werkstatt/Miete/lokal) ins Zentrum; Schwächen = Hero, fehlender Service-Block, kein Social Proof, veralteter Look.
- **Phase 2 – Designsystem:** Tokens aus Abschnitt 7 anlegen (Farben, Typo, Spacing, Buttons, Cards, Icons).
- **Phase 3 – Wireframe:** Startseite nach Abschnitt 8, dann Unterseiten nach Sitemap (Abschnitt 5).
- **Phase 4 – High-Fidelity-UI:** Maschinen-/Engineering-Haptik umsetzen; echte Fotografie einbauen (Platzhalter, bis Fotos da sind).
- **Phase 5 – Responsives Verhalten:** Mobile-first; sticky CTA-Leiste mobil; Trust-Bar und Kategorien sauber umbrechen.
- **Phase 6 – Assets/Icons:** Lucide-Icons, Marken-Logos, optimierte Bilder (WebP), Favicon/OG.
- **Phase 7 – Finaler Build:** Deploy auf Cloudflare Pages; Formular an Mail/Lead-Ziel anbinden (optional n8n-Benachrichtigung); Katalog-Einbindung klären.

**Worauf besonders achten:**
- Service/Werkstatt nicht im Footer verstecken – es ist das Verkaufsargument.
- Anfrage-Pfad durchgehend sichtbar (sticky CTA).
- Lokale SEO bewahren: Servicegebiet-Orte, Öffnungszeiten, NAP-Daten, lokale Tags.

**Typische Fehler vermeiden:**
- Generischer Theme-Look 2.0 (kein Standard-Template-Gefühl).
- Stockbilder statt echter Laden-/Werkstatt-Fotos.
- Komplette E-Commerce-Engine neu bauen, obwohl der Katalog über gartentechnik.com läuft.
- Veraltete RSS-News blind übernehmen.

**Die 3 Dinge, die den Prototyp hochwertig statt generisch machen:**
1. **Echte Werkstatt-/Laden-/Team-Fotografie** + der Service-Trumpf prominent – das, was kein Online-Shop kann.
2. **Konsequente Maschinen-/Engineering-Haptik** im Designsystem (robuste Typo, Material, klarer Akzent) statt Gratis-WordPress-Look.
3. **Sichtbare lokale Dominanz**: Servicegebiet als Karte, Google-Bewertungen, „seit Jahren in Guttau" – Vertrauen schlägt Preis.
