# Noé speelt

Een rustige, kindvriendelijke web-app (PWA) met zes spelletjes voor een kind van ongeveer 3 jaar.
Gemaakt om op een iPhone te gebruiken via **Zet op beginscherm**.

- Werkt volledig **offline** na de eerste keer openen.
- **Geen** reclame, analytics, cookies, links naar buiten, aankopen of dataverzameling.
- Alle tekeningen zijn eigen SVG-figuren in de code; alle geluidjes worden live gemaakt met de Web Audio API.
- Gesproken woordjes via de ingebouwde Nederlandse stem van de iPhone (Vlaams als die er is).
- Instellingen (oudercode, speeltijd, sterretjes) blijven alleen op het toestel, in `localStorage`.

## De zes werelden

| Tegel | Spel |
|---|---|
| Het IJspaleis | Tik op de vallende sneeuwvlokjes: ze dansen en bouwen samen een sneeuwpop. Een pinguïntje kijkt toe. |
| Het Prinsessenkasteel | Kleed het prinsesje aan: kies een jurk, een kroon en schoentjes. |
| Het Zangpodium | Drie zangeresjes (een vogeltje, een kikkertje en een konijntje). Elke gekleurde knop speelt een toon; de gele knop speelt een liedje. |
| Het Knuffelbos | Memory met 6 kaartjes (3 paren) bosdiertjes. |
| Vormenland | Sleep cirkel, vierkant en driehoek naar hun schaduw; vorm en kleur worden hardop benoemd. |
| Het Hondenpark | Een hondje en zijn vriendinnetje. Tik op de bal, het bot of de hoed. |

Er is geen verliezen, geen tijdsdruk en geen score die omlaag gaat: alleen sterretjes, zachte confetti en vrolijke geluidjes.
Elk spel heeft linksboven een grote **huisje**-knop terug naar het startscherm.

## Ouderslot

- Rechtsboven op het startscherm staat een klein tandwieltje. **Hou het 3 seconden ingedrukt** (er loopt een cirkeltje vol).
- Daarna vraagt de app je **oudercode** (4 cijfers, ingesteld bij de eerste keer), of een **rekensom** als je daarvoor kiest.
- Code vergeten? Tik op *Code vergeten?* en los een maalsom op; daarna kies je een nieuwe code.
- In het oudermenu kun je:
  - de speeltijd per keer instellen (10, 15, 20 of 30 minuten, of geen limiet),
  - de speeltijd opnieuw starten,
  - geluid en gesproken woordjes aan of uit zetten,
  - kiezen tussen pincode en rekensom, en de pincode wijzigen,
  - spelletjes aan of uit zetten.
- Is de speeltijd om, dan verschijnt een rustig scherm met een slapend maantje en *Tijd om te stoppen*.
  De spelletjes blijven geblokkeerd (ook na herstarten) tot een ouder via het tandwieltje de code invoert.
  Een minuut vooraf zegt de app: *"Nog heel even spelen, dan gaan we rusten."*

## Bestanden

```
index.html              startpagina met alle schermen
manifest.json           app-gegevens (naam, icoon, portret, fullscreen)
sw.js                   service worker: bewaart alles voor offline gebruik
css/style.css           basisstijl, startscherm, ouderslot, beloningen
css/spellen.css         stijl per spel
js/kern.js              hulpfuncties, instellingen, spellenregister
js/geluid.js            Web Audio-geluidjes en Nederlandse spraak
js/effecten.js          confetti, sterretje, glinsters, hartjes
js/ouderslot.js         tandwiel, pincode, rekensom, oudermenu
js/app.js               schermen, speeltijd, gebaren blokkeren
games/ijspaleis.js      1. Het IJspaleis
games/prinsessenkasteel.js  2. Het Prinsessenkasteel
games/zangpodium.js     3. Het Zangpodium
games/knuffelbos.js     4. Het Knuffelbos
games/vormenland.js     5. Vormenland
games/hondenpark.js     6. Het Hondenpark
icons/                  app-icoon (SVG + PNG voor de iPhone)
```

Er is geen framework en geen build-stap: de bestanden zoals ze hier staan, zijn de app.

---

## Stap voor stap: van GitHub naar de iPhone

### 1. Repository aanmaken (als je dat nog niet deed)

1. Ga naar [github.com](https://github.com) en log in.
2. Klik rechtsboven op **+** → **New repository**.
3. Geef een naam, bijvoorbeeld `Spelvoornoe`, zet hem op **Public** en klik **Create repository**.
4. Zet alle bestanden van deze map in de repository (via *Add file → Upload files*, of met `git push`).
   `index.html` moet in de hoofdmap staan.

### 2. GitHub Pages aanzetten

1. Open de repository op GitHub en ga naar **Settings** → **Pages** (in het menu links).
2. Bij *Build and deployment* → *Source*: kies **Deploy from a branch**.
3. Kies bij *Branch* **main** en map **/ (root)**, en klik **Save**.
4. Wacht een minuutje en ververs de pagina. Bovenaan verschijnt het adres, bijvoorbeeld
   `https://sanderanck.github.io/Spelvoornoe/`.

### 3. Openen in Safari op de iPhone

1. Open **Safari** (niet Chrome: alleen Safari kan op het beginscherm zetten met volledig scherm).
2. Typ het adres van stap 2 en open de pagina.
3. De eerste keer verschijnt een welkomstscherm voor de ouder: stel daar je **oudercode** in.
4. Laat de pagina even openstaan; de app wordt dan op het toestel bewaard voor offline gebruik.

### 4. Op het beginscherm zetten

1. Tik in Safari op de **deelknop** (vierkantje met pijl omhoog).
2. Scroll en kies **Zet op beginscherm**.
3. Laat de naam *Noé speelt* staan en tik **Voeg toe**.
4. Open de app voortaan via het nieuwe icoon: ze opent schermvullend, zonder adresbalk, en werkt ook in vliegtuigmodus.

> Tip: zet de iPhone **niet** op stil (schakelaar aan de zijkant), anders hoor je de geluidjes niet.

### 5. Begeleide toegang instellen (aanrader)

Met *Begeleide toegang* blijft je kind in deze ene app en kan het niet naar het beginscherm, berichten of instellingen.

1. Open **Instellingen** → **Toegankelijkheid** → **Begeleide toegang** en zet het **aan**.
2. Tik op **Toegangscode-instellingen** → **Stel toegangscode voor Begeleide toegang in** en kies een code
   (je kunt ook Face ID / Touch ID aanzetten om te stoppen).
3. Zet eventueel **Tijdslimieten** of **Sneltoets voor toegankelijkheid** naar wens.
4. Open de app *Noé speelt* via het beginscherm.
5. **Druk drie keer snel op de zijknop** (of de thuisknop op oudere iPhones) en tik rechtsboven op **Start**.
   - Je kunt eerst *Opties* openen en bijvoorbeeld **Zijknop** en **Volumeknoppen** uitzetten.
6. Stoppen: druk weer drie keer op de zijknop, geef je code in en tik **Stop**.

### 6. Vlaamse stem (optioneel)

De app gebruikt de Nederlandse stem van de iPhone en kiest een Vlaamse (nl-BE) als die er is.

1. **Instellingen** → **Toegankelijkheid** → **Gesproken materiaal** → **Stemmen** → **Nederlands**.
2. Download bijvoorbeeld **Ellen** (Nederlands, België), eventueel in *verbeterde* kwaliteit.

Wil je geen stem? Zet *Gesproken woordjes* uit in het oudermenu.

## Een update uitrollen

Pas je bestanden aan? Verhoog dan het versienummer bovenaan in `sw.js`
(bijvoorbeeld `noe-speelt-v1` → `noe-speelt-v2`). De app haalt de nieuwe versie dan op
de volgende keer dat ze met internet geopend wordt, en is daarna weer offline bruikbaar.

## Lokaal uitproberen

Een service worker werkt niet via `file://`. Start in deze map een klein webservertje, bijvoorbeeld:

```
python3 -m http.server 8000
```

en open `http://localhost:8000` (in de ontwikkelaarstools kun je een iPhone-formaat van 390 × 844 kiezen).
