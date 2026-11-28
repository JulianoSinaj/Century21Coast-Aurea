# Design System — Century 21 Albania (`century21albania.com`)

> **Burimi i të dhënave:** inspektim i drejtpërdrejtë i faqes kryesore më 28 nëntor 2026, me shfletues Chromium (DOM, `getComputedStyle`, rregullat CSS të ngarkuara dhe `app.js`), në tre madhësi: **1440×900** (desktop), **1024 / 768** (tablet) dhe **390×844** (mobile).
> Faqja u kalua me scroll të ngadaltë nga kreu deri në fund (hap 300px), që të aktivizoheshin imazhet *lazy-load* dhe slider-at.
> Të gjitha vlerat më poshtë janë **të lexuara nga faqja**. Kur një vlerë nuk mund të vërtetohej, kjo thuhet shprehimisht.

**Stack-u teknik i zbuluar**

| Shtresa | Çfarë përdor faqja |
|---|---|
| CSS | Tailwind CSS (build i personalizuar, `app.css?v=182`, 852 rregulla) + `custom.css?v=55` |
| Slider-a | **Glide.js 3.2.0** (`glide.core.css` + `glide.min.js`) |
| Dropdown me kërkim | **Select2 4.0.6-rc.0** |
| Popup / lightbox | Magnific Popup 1.1.0 |
| JS bazë | jQuery 3.2.1, `app.js?v=56` (webpack), `custom.js`, `favorites.js` |
| Fontet | Google Fonts: *Barlow Semi Condensed*, *Hanken Grotesk*, *Urbanist* |
| Tjera | `simple-notify`, modul festiv `bsp-fx` (distinktivi "Gëzuar 28 Nëntorin!"), CRM "BSP Real Estate" |
| Dark mode | Klasa `.dark` në `<body>` + variabla CSS që ndërrojnë vlerë |

---

## 1. Identiteti vizual & Design Tokens

### 1.1 Paleta e ngjyrave

#### Ari / bezhë (ngjyra e markës)

| Token (emri në faqe) | HEX | RGB | Ku përdoret |
|---|---|---|---|
| `gold-shade-55` | **#A19276** | 161 146 118 | Butoni "Gjej Pronen", tab-i aktiv (Shitje/Qira), hover i tab-eve, kodet e pronave (p.sh. `BOT132784`), numri i shikimeve, vijat dekorative të titujve |
| `gold-shade-64` | **#BEAF87** | 190 175 135 | Ngjyra kryesore e markës: pjesa e artë e titullit H1, linku aktiv dhe hover i menusë, plumbat aktivë të slider-ave, hover i ikonave sociale, titulli "Përshtypje", vija e artë 4px në seksionin "Shit" |
| `gold-shade-70` | **#C9BD9C** | 201 189 156 | Kufiri i majtë 3px i linqeve të qyteteve |
| `gold-shade-75` | **#D2C8AC** | 210 200 172 | Stroke-u i SVG-ve dhe teksteve outline |
| `gold-shade-90` / `95` | **#EDE9DE** | 237 233 222 | Stroke-u 1px i teksteve gjigante outline ("Pronat", "Tell us") |
| `gold-shade-97` (var) | **#FAF8F5** | 250 248 245 | Sfond shumë i lehtë ari |
| `gold-shade-99` | **#FDFDFC** | 253 253 252 | Sfond pothuajse i bardhë |
| Hije e plumbit aktiv | `rgba(223,217,200,0.6)` (#DFD9C8 @60%) | – | `box-shadow: 0 0 1px 3px` |
| Hije e plumbit joaktiv | `rgba(190,175,135,0.6)` | – | `box-shadow: 0 0 1px 2px` |

> **Kujdes:** në kodin e faqes, variabli `--grey-shade-64` ka po ashtu vlerën **#BEAF87** (ar), jo gri. Klasa `bg-grey-shade-64` jep pra ngjyrë ari.

#### Të zezat, grit dhe sfondet

| Token | HEX | Përdorimi |
|---|---|---|
| `black-shade` | **#000000** | Header-i dhe topbar-i, teksti kryesor në light mode |
| Sfondi i footer-it | **#141415** | `footer.bg-[#141415]` |
| `grey-shade-10` | **#1A191A** | Paneli i menusë anësore (drawer), paneli "Filtra" në mobile |
| `grey-shade-15` / `gray-15` | **#252526** | Titujt e seksioneve (heading-0), paneli i errët i hapave "01/02/03", kufiri i kutisë së kërkimit, ndarësit e menusë |
| Sfondi i seksionit "Kërkoni pronë" | **#262627** | `section.bg-[#262627]` |
| `grey-shade-25` | **#414042** | Kutitë e qyteteve, kufiri 1px i butonave Light/Dark, stroke i tekstit outline "Kerko ne harte" |
| `grey-shade-30` | #4B4C4E | (i deklaruar) |
| `grey-shade-40` | #646668 | (i deklaruar) |
| `grey-shade-50` | **#808285** | Emrat joaktivë në slider-in e përshtypjeve |
| `grey-shade-60` | **#97999B** | Nëntitujt e seksioneve, adresat në karta, vija 1px mbi përshtypjet |
| `text-gray-999` | **#999999** | Etiketa "Cmimi" |
| Tailwind `gray-400` | **#9CA3AF** | Vija vertikale e progresit në Hero, placeholder-at e filtrave |
| Tailwind `gray-300` | **#D1D5DB** | Kufiri 1px i kutisë glass në kartat e agjentëve |
| Plumb joaktiv | **#D9D9D9** | Plumbat e slider-ave |
| `white-shade-97` | **#F7F7F8** | **Sfondi i `body`**, shiriti i kategorive, trekëndëshi diagonal |
| `white-shade-95` | **#F4F4F6** (var) / #F2F2F3 (Tailwind) | Pilulat e specifikimeve (m², dhoma). Fiton **#F4F4F6**, sepse rregulli me variabël vjen më vonë në CSS |
| `white-shade-99` | **#FCFCFD** | Paneli i bardhë i informacionit te kartat e pronave |
| `white-shade-91` | #C4C4C5 (var) / #E6E7E8 (Tailwind) | Kufij të lehtë |
| `gold-shade-90` (Tailwind) | #EDE9DE | Sfond i butë |
| WhatsApp | **#4DC247** | `.whatsapp-bg` |
| Fokus (bsp-fx) | **#E41E20** | `outline: 2px solid` për fokusin e distinktivit festiv |

#### Mbivendosjet (overlay), gradientët dhe transparencat

| Elementi | Vlera e saktë |
|---|---|
| Gradienti në fund të Hero-s (vetëm ≥660px) | `.homepage_entry-section::before { height: 40%; bottom: 0; background: linear-gradient(rgba(0,0,0,0) 10%, rgba(0,0,0,0.5) 35%, rgb(0,0,0) 100%); z-index: 1 }` |
| Kartat e qyteteve | Overlay `rgba(0,0,0,0.5)` (`bg-black bg-opacity-50`) mbi foto |
| `.city-card` (e deklaruar) | `linear-gradient(180.21deg, rgba(0,0,0,0) 27.9%, rgba(0,0,0,0.8) 76.44%)` |
| Overlay i menusë anësore | `bg-black bg-opacity-60` → `rgba(0,0,0,0.6)` |
| Fusha e kërkimit (Hero) | `background: rgba(255,255,255,0.06)` (`bg-white/[.06]`) |
| Select2 në Hero | `rgba(255,255,255,0.06)` |
| Kufiri i ikonave sociale | `1px solid rgba(255,255,255,0.25)` |

#### Glassmorphism / blur

Faqja përdor vetëm një nivel blur-i: `backdrop-blur-md` → **`backdrop-filter: blur(12px)`**, pa sfond shtesë, pra xhami është plotësisht transparent. Elementët ku përdoret:

1. Shiriti i tab-eve (Shitje / Qira / Shit Pronen / Kerko ne harte)
2. Kontejneri i fushës së kërkimit në Hero
3. Butonat katrorë Light Mode / Dark Mode (47×47px)
4. Kutia e emrit të agjentit mbi foto (me kufi 1px #D1D5DB)

#### Dark mode (`body.dark`): variablat që ndryshojnë

| Variabli | Light | Dark |
|---|---|---|
| `--black-shade` | #000000 | **#FFFFFF** |
| `--text-black` | #000000 | **#FFFFFF** |
| `--black-shade-gold` | black | **#BEAF87** |
| `--white-shade-97` | #F7F7F8 | **black** |
| `--white-shade-95` | #F4F4F6 | **#252526** |
| `--gold-shade-90` | #EDE9DE | **#252526** |
| `--grey-shade-15` | #252526 | **#BEAF87** |
| `--grey-shade-50` | #808285 | **#FFFFFF** |
| `--grey-shade-60` | #97999B | **#414042** |
| `--gray-shade-08` | #FFFFFF | **#121212** |
| `--white-to-black` | #FFFFFF | **#000000** |
| `--white-to-gray-10` | #FFFFFF | **#252526** |
| `--white-shade-99-to-gray-08` | #FCFCFD | **#121212** |
| `--gold-shade-99` | #FDFDFC | **#1A191A** |
| `--grey-08-to-white` | #121212 | **#FFFFFF** |
| `--gold-shade-75-contact` | #D2C8AC | **#252526** |

Në dark mode kartat e pronave marrin `dark:bg-black` / `dark:bg-grey-shade-10`. Butonat outline e ndërrojnë kufirin në `dark:border-white` ose `dark:border-gold-shade-64`.

---

### 1.2 Tipografia

#### Familjet e fonteve

| Klasa | Font-family | Pesha e ngarkuar | Roli |
|---|---|---|---|
| `font-barlow` | **"Barlow Semi Condensed", sans-serif** | 400, 500, 600, 700, 800, 900 | Të gjithë titujt, çmimet, kodet e pronave, tab-et, butonat |
| `font-oakes` | **"Hanken Grotesk", sans-serif** (variable 100–900) | 400, 700 | Navigimi, input-et, adresat, linqet e footer-it, numri i telefonit |
| `font-urbanist` | **Urbanist, sans-serif** (variable 100–900) | 400, 500 | Nëntitujt e seksioneve, specifikimet e kartave (m², dhoma, tipi), emrat e qyteteve, teksti i butonit "Gjej Pronen" |
| (default `html`) | `ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji"…` | – | Elementët pa klasë fonti: "MENU", numrat e slider-it, titujt e menusë anësore |

> `<body>` nuk ka font të markës. Çdo element e merr fontin nga klasa e vet.

#### Shkalla e titujve (`h1`–`h6` = `.heading-1`–`.heading-6`)

| Niveli | < 1024px | ≥ 1024px | ≥ 1440px |
|---|---|---|---|
| `.heading-0` (tituj seksionesh) | 46px / 46px | 72px / 72px | **96px / 96px** |
| `h1` / `.heading-1` | 32px / 40px | 56px / 66px | **64px / 76px** |
| `h2` / `.heading-2` | 28px / 36px | 40px / 50px | **56px / 66px** |
| `h3` / `.heading-3` | 28px / 36px | 32px / 40px | **48px / 56px** |
| `h4` / `.heading-4` | 24px / 26px | 32px / 36px | **40px / 46px** |
| `h5` / `.heading-5` | 20px / 20px | 23px / 25px | **28px / 32px** |
| `h6` / `.heading-6` | 18px / 20px | 17px / 20px | **20px / 24px** |

**Paragrafët**

| Klasa | < 1024px | ≥ 1024px |
|---|---|---|
| `.paragraph-1` | 16px / 18px | **18px / 20px** |
| `.paragraph-2` | 14px / 16px | **16px / 18px** |
| `.paragraph-3` | 11px / 13px | **13px / 15px** |

**Mbishkrime për ekrane të vogla** (breakpoint-e të personalizuara)

- `s:` = `max-width: 455px` → p.sh. `s:text-[36px]` për titujt e seksioneve
- `xs:` = `max-width: 377px` → p.sh. `xs:!text-[28px]`, `xs:!text-[18px]` për tab-et

#### Tipografia e matur për çdo element (1440px)

| Elementi | Font | Pesha | Madhësia / line-height | Letter-spacing | Ngjyra |
|---|---|---|---|---|---|
| H1 i Hero-s "Zbuloni …" | Barlow SC | 800 | 64 / 76 | normal | #FFFFFF + `<span>` #BEAF87 |
| Teksti outline gjigant ("Pronat") | Barlow SC | 800 | **200 / 230** | normal | transparent + `-webkit-text-stroke: 1px #EDE9DE` |
| Outline "Kerko ne harte" | Barlow SC | 800 | 128 / 220 | normal | stroke #414042 |
| Titulli i seksionit ("Prona të Përzgjedhura") | Barlow SC | 800 (Përzgjedhura) / 700 (Listuara) / 900 (Agjensia) | 96 / 96 | normal | #252526 |
| Nëntitulli i seksionit | Urbanist | 400 | 18 / 20 | normal | #97999B |
| "Edhe më shumë prona pranë jush" (h2) | Barlow SC | 900 | 96 / **80** (lg) · 50 / 57.6 (bazë) | normal | #FFFFFF |
| "Keni një pronë dhe po mendoni ta shisni?" | Barlow SC | 800 | 64 / 76 | **-3.2px** (`tracking-tighter` = -0.05em) | #000 |
| Titujt e hapave ("PARAQITNI PRONËN TUAJ") | Barlow SC | 600 | 40 / 46 | normal, `uppercase` | #FFF |
| Numrat 01 / 02 / 03 (SVG `tspan`) | ui-sans-serif | 900 | 64 / 96 | – | outline |
| Numri i pronave në qytet ("6321+") | Barlow SC | 800 | 96 / 96 (`xs:` 80/80) | normal | #FFF |
| Emri i qytetit (karta) | Barlow SC | 600 | 28 / 42 (`xs:` 24) | normal | #FFF |
| "Qytetet kryesore" (h4) | Barlow SC | 800 | 40 / 46 | normal | #FFF |
| Menuja kryesore (Home, Pronat…) | Hanken Grotesk | 400 | **18 / 20** | normal | #FFF · aktiv/hover #BEAF87 |
| "MENU" | ui-sans-serif | 400 | 16 / 18 | `uppercase` | #FFF |
| Telefoni në topbar | Hanken Grotesk | 400 | 16 / 18 | normal | #FFF |
| Tab-et e kërkimit | Barlow SC | 600 | **20 / 30** (`xs:` 18) | normal | #FFF |
| Input-i i kërkimit | Hanken Grotesk | 400 | 16 / 18 | normal | #FFF |
| Butoni "Gjej Pronen" | Urbanist | 500 | 14 / 15 | normal, `nowrap` | #FFF |
| Kodi i pronës te karta | Barlow SC | 600 | 20 / 24 | `uppercase` | #A19276 |
| Titulli i pronës te karta | Barlow SC | 600 | 20 / 24 | `line-clamp: 1` | #000 |
| Adresa (karta e përzgjedhur) | Hanken Grotesk | 400 | 13 / 15 | normal | #97999B |
| Specifikimet (240 m², 1, Commercial) | Urbanist | 500 | 13 / 15 (`sup` 9.75px) | normal | #000 |
| Çmimi ("720,000 €") | Barlow SC | 600 | **28 / 32** | normal | #000 |
| "/Muaj" (`<small>`) | Barlow SC | 600 | 22.4px (0.8em) | – | #000 |
| `.price-secondary` | trashëgon | 500 | 0.8em, `opacity: .75`, `margin-top: 2px` | – | trashëgon |
| Emri i agjentit | Barlow SC | 600 | 28 / 32 | normal | #FFF |
| Roli i agjentit | Barlow SC | 600 | 18 / 20 | normal | #FFF |
| Titulli "Përshtypje" | Barlow SC | 800 | 64 / 76 | normal | #BEAF87 |
| Mesazhi i përshtypjes (h5) | Barlow SC | 700 | 28 / 32 | `line-clamp: 4` | #000 |
| Emri te përshtypjet ("Për Jurida Hoxha") | ui-sans-serif | 700 | 16 / 18 | – | aktiv #000 · joaktiv #808285 |
| Teksti i butonave outline | Barlow SC | 600 | 20 / 24 (ose 20/30) | normal | #FFF ose #000 |
| H2 i footer-it | Barlow SC | 900 | 56 / 66 | normal | #FFF |
| Linqet e footer-it | Hanken Grotesk | 400 | 16 / 18 | normal | #FFF → hover #BEAF87 |
| "Powered by BSP Real Estate CRM" | Hanken Grotesk | 400 / 700 | 13 / 15 | – | #FFF |
| Etiketat e kategorive ("APARTAMENTE") | Barlow SC | 600 | 20 / 24 | `uppercase` | #000 |

**Letter-spacing të tjera** të pranishme në CSS: `-0.29px`, `-4px`, `0.13px`, `2%`, `2px`.

---

### 1.3 Hapësirat, kontejnerët, rrezet dhe hijet

#### Kontejneri (`.container`), i personalizuar

| Breakpoint | `max-width` | Padding horizontal |
|---|---|---|
| bazë (< 660) | 100% | **16px** (1rem) |
| ≥ 660px | 660px | **56px** (3.5rem) |
| ≥ 769px | 769px | 56px |
| ≥ 1024px | 1024px | **80px** (5rem) |
| ≥ 1280px | 1280px | **104px** (6.5rem) |
| ≥ 1536px | 1536px | **128px** (8rem) |

> Në fund të CSS ekziston edhe `.container { max-width: none; }`. Në praktikë kontejneri zë **gjithë gjerësinë** dhe kufizohet vetëm nga padding-u. Në 1440px përmbajtja fillon te x = **104px**.

#### Breakpoint-et (media queries të gjetura)

`640` (sm) · `660` (sm i personalizuar) · `769` (**md**) · `1024` (**lg**) · `1280` (xl) · `1440` · `1536` (2xl) · plus `max-width: 377 / 455 / 480 / 769 / 900`.
Breakpoint-et e JS-së për slider-at: **< 660**, **< 769**, **< 1101**, **≥ 1101**.

#### Hapësira tipike (vlera të matura)

| Elementi | Vlera |
|---|---|
| Header kryesor | `padding: 8px 104px` (desktop) · `16px` (mobile) |
| Shiriti i tab-eve | `padding: 12px; gap: 12px`; çdo tab `px-4 py-1` (16px / 4px) |
| Kontejneri i kërkimit | `padding: 24px 32px` (md) · `24px 16px 36px` (mobile) |
| Fusha e kërkimit `.hp-input` | `padding: 12px` |
| Butoni "Gjej Pronen" | `padding: 16px; gap: 8px` |
| Grid-i i pronave të përzgjedhura | `gap: 32px` (`gap-8`) |
| Paneli i kartës së përzgjedhur | `padding: 12px; row-gap: 4px` |
| Paneli i kartës së listuar | `padding: 16px; row-gap: 12px` (mobile 8px / 8px) |
| Pilula e specifikimeve | `padding: 6px 14px` (mobile 6px 8px), `gap: 4px` |
| Butonat outline | `padding: 16px 24px; gap: 10px` |
| Paneli i errët i hapave | `padding: 64px 80px` (lg) · `24px 16px` |
| Kutia glass e agjentit | `padding: 20px; gap: 16px`, `bottom: 20px`, `px: 16px` |
| Menuja anësore | `padding: 48px 24px; gap: 48px` (md) · `24px / 24px` mobile |
| Kutitë e qyteteve | `padding: 16px` |
| Wrapper-i i titujve të seksioneve | `padding-top: 64 / 80 / 96 / 128px` (bazë / md / lg / xl) |
| Footer | kolonat `md:gap-48` (192px) · mobile `gap-12` (48px); lista e linqeve `gap: 8px` |

#### Border-radius

Dizajni është **kryesisht me kënde të drejta (0px)**: kartat, butonat, input-et, tab-et dhe kutitë e qyteteve. Rrumbullakosjet ekzistojnë vetëm në:

- `9999px` (`rounded-full`): plumbat e slider-ave dhe pilulat e specifikimeve
- `28px`: pilula e tipit të pronës te karta e listuar
- `50%`: ikonat sociale (32px në topbar, 38px te standardi `bsp-social`)
- `999px`: distinktivi festiv `bsp-fx`

#### Box-shadow

| Token | Vlera |
|---|---|
| `shadow-2xl` (i personalizuar) | `0 25px 40px -18px rgba(0,0,0,0.25)`, në fotot e kartave të pronave, kartat e listuara dhe kartat e qyteteve |
| `shadow-3xl` (i personalizuar) | `25px 25px 70px 6px rgba(0,0,0,0.25)`, në imazhin e madh të seksionit "Shit pronën" |
| `shadow-lg` | `0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)` |
| `.card-shadow` | `0 20px 40px 0 rgba(0,0,0,0.06)` |
| `.city-card-shadow` | `48px 58px 44px 0 rgba(0,0,0,0.09)` |
| `.button-shadow` | `0 0 1px 2px rgba(190,175,135,0.6)` |
| `.button-shadow-active` | `0 0 1px 3px rgba(223,217,200,0.6)` |
| Distinktivi festiv | `0 8px 28px rgba(0,0,0,.18), 0 1px 3px rgba(0,0,0,.1)` → hover `0 12px 32px rgba(0,0,0,.22), 0 2px 4px rgba(0,0,0,.1)` |

---

## 2. Arkitektura seksion pas seksioni (1440px)

Lartësia totale e faqes në desktop: **≈ 8 792px**. Rendi i blloqeve në `<body>`, me lartësitë e matura:

| # | Blloku | Lartësia (1440) | Lartësia (390) |
|---|---|---|---|
| 0 | Overlay i menusë (fixed, i fshehur) | 900 | 844 |
| 1 | Header fixed (topbar + navbar) | **116** | **90** |
| 2 | Hero + shiriti i kategorive | **900** (`h-screen`) | 708 |
| 3 | Prona të Përzgjedhura (grid) | 1157 | 2330 |
| 4 | Pronat e listuara (carousel) | 935 | 663 |
| 5 | Kërkoni pronë (harta, sfond i errët) | 903 | 1496 |
| 6 | Edhe më shumë prona pranë jush (slider qytetesh) | 792 | 647 |
| 7 | Keni një pronë dhe po mendoni ta shisni? | 828 | 874 |
| 8 | Skuadra 21 (agjentët) | 686 | 392 |
| 9 | Banner me imazh (shtëpi moderne natën) | 575 | 234 |
| 10 | Agjensia më e madhe… (rreth nesh) | 785 | 636 |
| 11 | Përshtypje (testimonials) | 444 | 334 |
| 12 | Shirit dekorativ `footer.png` | 50 | 50 |
| 13 | Footer | 838 | 776 |
| 14 | Shiriti i poshtëm (copyright + social) | 70 | 123 |
| 15 | Distinktivi festiv (fixed, poshtë majtas) | 60 | 52 |

---

### 2.1 Header / Navbar

**Mbështjellësi:** `div.fixed.z-50.w-full.top-0.bg-black` mbetet i ngjitur lart gjatë gjithë scroll-it. Sfondi është #000 i plotë, pa transparencë dhe pa blur.

**a) Topbar** (vetëm desktop, lartësi ≈ 36px, i rreshtuar djathtas në x ≈ 1014px)
- `Telefono: +355422121…` me Hanken Grotesk 16/18, i bardhë.
- Ndarës: `::before` 1px × 20px i bardhë, `margin-right: 8px`.
- 3 ikona sociale rrethore: **32×32px**, ikona 15×15, `border: 1px solid rgba(255,255,255,.25)`, `border-radius: 50%`, `gap: 8px`.
  - Hover/focus: `background` dhe `border-color` → **#BEAF87**, `transition: background-color, border-color, color 0.2s ease`.

**b) Navbar kryesor** (`header.container.relative.bg-black.md:py-2.py-4`, lartësi 73px)
- **Logoja:** imazh `.logo-img` me `max-width: 250px; max-height: 60px; object-fit: cover` (matur 250×57). Teksti "CENTURY 21" është ar dhe "Albania" më i vogël poshtë.
- **Menuja** (`lg:flex hidden`, shfaqet vetëm ≥ 1024px): Home · Pronat · Zyrat · Team 21 · Agjentet · Rreth Nesh · Karriera.
  - `gap: 2vw` mes linqeve dhe `gap: 1.5vw` me bllokun pranë.
  - Linku aktiv (Home) ka **#BEAF87**, të tjerët #FFF. Në hover marrin **#BEAF87**, pa nënvizim dhe pa kufi.
- **Butoni MENU** (djathtas, i dukshëm në çdo madhësi): teksti "MENU" (uppercase 16/18) + SVG hamburger **30×10px**.

**c) Menuja anësore (drawer)**
- Overlay `#menu-overlay`: `fixed, flex justify-end, w-full h-full, rgba(0,0,0,.6)`.
  - Gjendjet: `.menu-inactive { opacity:0; z-index:-100 }` → `.menu-active { opacity:1; z-index:100 }`.
  - `transition: all 300ms cubic-bezier(0, 0, 0.2, 1)` (`ease-out`).
- Paneli `.menu-content`: **400px** në desktop / **100%** në mobile, sfond **#1A191A**, `overflow: auto`.
  - Rrëshqitja: `translateX(100%)` → `translateX(0)`, `transition: transform 300ms ease-out`.
  - Gjatë hapjes `body` merr `.stop-scrolling { height: 100vh; overflow: hidden }`.
- Përmbajtja, nga lart poshtë:
  1. "Menu" (h5, 600, 28/32, i bardhë) + ikona X (21×22, `stroke-white`), `id="close-menu-icon"`.
  2. **Vetëm mobile (`md:hidden`):** lista e linqeve kryesore, Hanken 16/18, `gap: 32px`, e ndarë me `border-y: 1px solid #252526`. Linku aktiv është ar dhe bold.
  3. "Ndrysho gjuhën" (h6 600 20/24) → English / Shqip me flamuj, `gap: 20px`, tekst 600 `capitalize`.
  4. "Ndrysho" → dy butona katrorë 47×47 (Light Mode / Dark Mode) me etiketë 600 18/20.
  5. "Quick links" (në fund) → ikonat sociale rrethore.

---

### 2.2 Hero Section (`.homepage_entry-section`)

- **Përmasat:** `md:h-screen` → 900px në 1440, `flex flex-col md:justify-center md:gap-24`.
- **Sfondi:** slider Glide `.entry-image-slider` me imazhe `object-cover` full-bleed 1440×900 (u panë 2 slide: sallon me dritare industriale dhe kuzhinë/sallon).
  - Autoplay **5000ms**, `type: "slider"`, `perView: 1`, `gap: 0`.
  - Tranzicioni i shiritit: `transform 0.8s cubic-bezier(0.165, 0.84, 0.44, 1)`.
- **Overlay:** vetëm gradienti `::before` (40% e poshtme, nga transparent në #000), i aktivizuar ≥ 660px. Pjesa e sipërme e fotos nuk ka errësim.
- **Titulli dyngjyrësh** (h1, i qendërzuar, kutia 720px e gjerë, 2 rreshta):
  `Zbuloni` (#FFF) + `<span class="text-gold-shade-64">pronën tuaj të ëndrrave</span>` (#BEAF87), Barlow SC 800, 64/76.
- **Tab-et** (`.bussines-types`, 473×62, `mt-6` = 24px, të qendërzuara):
  - Kontejner xhami: `backdrop-filter: blur(12px); padding: 12px; gap: 12px`, pa sfond dhe pa kufi.
  - 4 artikuj, secili `px-4 py-1` dhe `hover:bg-gold-shade-55`:
    1. **Shitje**: `<label>` me `input[type=radio][name=business_type][value=sale]` të fshehur
    2. **Qira**: radio `value=rent`
    3. **Shit Pronen**: link te `/sell-property`
    4. **Kerko ne harte**: link te `/properties?viewMode=map` (`hidden md:block`)
  - Gjendja aktive: JS-ja i shton bllokut klasën `bg-gold-shade-55` → sfond **#A19276** i plotë, tekst i bardhë.
- **Kutia e kërkimit** (720×124, `backdrop-blur-md`, `md:px-8 md:py-6`):
  - `.hp-input` (656×76): `display: flex; justify-content: space-between; padding: 12px; border: 1px solid #252526; background: rgba(255,255,255,.06)`.
  - Input-i: `md:w-[65%]`, transparent, Hanken 16/18 i bardhë, `outline: none`. Placeholder: *"Kërko sipas qytetit, shtetit ose ID-së së Listës"*.
  - Ikona e filtrave të avancuar: SVG 24×24 (`.advanced-filters-button`, vetëm ≥ md).
  - Butoni **"Gjej Pronen"**: 127×50, sfond **#A19276**, `padding: 16px`, `gap: 8px`, ikonë lupe 17×18 + tekst Urbanist 500 14px. Në mobile ka vetëm ikonën (49×50).
- **Indikatori vertikal i slider-it** (majtas, `md:inline-flex`, x ≈ 64px):
  - Numri aktual (h6 20/24, #FFF), pastaj vija **2×100px #9CA3AF**, me progres **3px #BEAF87** brenda.
  - `transition: height 0.4s`. Lartësia = (slide aktual / total) × 100%.
  - Poshtë vijës: numri total.
- **Butonat Light/Dark** (djathtas, x ≈ 1353px, të vendosur vertikalisht me `gap: 12px`): 47×47, `p-3`, `border: 1px solid #414042`, `blur(12px)`, ikonat 21×21 me `transition: opacity 0.3s`.

### 2.3 Shiriti i kategorive me prerje diagonale

- **Pozicioni:** në fund të Hero-s (`md:absolute bottom-0`). Ndahet në kolonën e majtë **45%** (648px), me indikatorin dhe trekëndëshin, dhe kolonën e djathtë **55%** (792px), me slider-in.
- **Prerja diagonale** nuk është `clip-path`. Është një **trekëndësh me kufij CSS**:
  ```css
  /* div.absolute.right-0.bottom-0 në fund të kolonës së majtë */
  width: 0; height: 0;
  border-left: 110px solid transparent;   /* mobile: 70px */
  border-bottom: 110px solid #F7F7F8;      /* mobile: 90px; dark: black */
  ```
  Rezultati është një pjerrësi **45°** që bashkohet pa tegel me shiritin e bardhë #F7F7F8.
- **Shiriti** `.property-types-slides`: `bg #F7F7F8`, lartësi **110px** (`sm`) / 90px, `padding-top: 16px`, `gap: 20px`.
- **Slide-et** (glide carousel): **142×94px** në 1440. Secila ka:
  - ikonë PNG **50×40px**, ngjyrë ari në vijë të hollë
  - etiketë Barlow SC 600 20/24 **UPPERCASE** #000
  - kategoritë e para: Vila, Apartamente, Toka, Dyqane, Zyre…
- **Konfigurimi:** `type: "carousel"`, **autoplay 5000ms**, `perView` [2, 3, 3, **5**], `peek.before` [0, 0, -30, -30].

### 2.4 "Prona të Përzgjedhura" (`div.bg-white-shade-97.container`)

- **Kreu i seksionit** (model që përsëritet në gjithë faqen):
  1. Teksti outline gjigant "Pronat" (200/230, stroke 1px #EDE9DE, `absolute top-0 pl-[40px]`) si sfond.
  2. Vijë vertikale **1px #A19276** (`absolute left-0 h-full`).
  3. Vijë horizontale **200×1px #A19276** (`left: 40px`, `top`: 60 / 68 / 90 / **111px** sipas breakpoint-it).
  4. Titulli `.heading-0` 96/96, #252526, `z-[2]`.
  5. Nëntitulli Urbanist 400 18/20 #97999B, `pb-8`.
- **Grid-i:** `grid md:grid-cols-3 grid-cols-1 gap-8`. Në 1440 jep 3 kolona × **389px**, me gap **32px**. U panë 6 karta (2 rreshta). Wrapper-i ka `sm:pb-20 pb-12`.
- Anatomia e kartës përshkruhet te §3.1.

### 2.5 "Pronat e listuara" (carousel horizontal)

- Kreu ka të njëjtin model (outline "Pronat", titull 700).
- **Carousel** `.listed-properties-carousel`: `type: carousel`, `perView` [1, 1.5, 2, **2.8**], `peek.before` [12, 12, 20, **80**], `peek.after` [0, 0, 0, **-80**], pa autoplay. Karta e matur në 1440 ka **492×298px**.
- **Plumbat** (`.glide__bullets.listed-properties-bullets`, `flex gap-2`, 12 copë):
  - joaktiv: **12×12px** #D9D9D9, rrumbullak
  - aktiv: **32px i gjerë**, #BEAF87, `box-shadow: 0 0 1px 3px rgba(223,217,200,.6)`, `transition: 0.4s`
- **Butoni** "Shikoni të gjitha pronat": outline 2px #000 (dark: #FFF), `p-4 px-6`, `gap: 10px`, h6 Barlow 600 20px + shigjetë SVG.

### 2.6 "Kërkoni pronë" (harta interaktive, sfond i errët)

- `section.container.relative.bg-[#262627].overflow-hidden`, 903px.
- **Dekor:** imazhi "Abstract" (`absolute bottom-0 left-0`) dhe teksti outline "Kerko ne harte" (128/220, stroke #414042, `whitespace-nowrap`).
- H1 "Kërkoni pronë" (800, 64/76, #FFF) + nëntitull #97999B.
- H4 "Qytetet kryesore" (800, 40/46, #FFF) + përshkrim Hanken 18/20 #97999B.
- **Grid 2×3 linqesh qytetesh:** sfond **#414042**, `border-left: 3px solid #C9BD9C`, tekst Urbanist 500 16/18 #FFF, `padding: 16px`. Qytetet: Tirana, Vlorë, Durrës, Shkodër, Pogradec, Sarandë.
  - Gjendja aktive: `.active-city { background: #BEAF87; color: #fff }`.
- Butoni outline i bardhë "Eksploroni të gjitha qytetet →" (`px-6 py-4`, `border: 2px solid #FFF`).
- **Harta SVG e Shqipërisë** (djathtas): **351×790px** (mobile 750px), qarqet me konture të arta të holla. Qyteti i zgjedhur merr `.selected-city { fill: #BEAF87 }`.

### 2.7 "Edhe më shumë prona pranë jush" (slider qytetesh)

- Sfond me imazh `cityImagesBg.png` (`background-size: cover; position: center`). Kontejneri ka `pr-0`: slider-i del deri në skajin e djathtë të ekranit.
- H2 Barlow 900, **96/80** (lg), #FFF, `max-w-6xl`.
- Djathtas shfaqet fjala vertikale dekorative "CENTURY 21", me shkronja të veçuara me ngjyrë ari.
- Butoni outline i bardhë "Eksploroni të gjitha qytetet" (`md:mt-16`).
- **Slider-i** `.city-slider`: `type: slider`, **autoplay 1000ms**, `perView` [1, 2, 3, **4**], `peek.after` [-40, 350, 350, **350**], `gap` [16, **26**]. Shiriti ka `padding: 45px 0`.
- **Karta e qytetit:** **402×275px** (2xl: h 300), `shadow-2xl`, foto `object-cover` + overlay `rgba(0,0,0,.5)` me përmbajtje në qendër: numri "6321+" (800, 96/96) + emri i qytetit (600, 28/42).
- Tranzicioni: `transform 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)`.

### 2.8 "Keni një pronë dhe po mendoni ta shisni?"

- **Majtas:** imazh i madh vertikal (vilë moderne në muzg), `sm:absolute z-[10] left-0`, **`shadow-3xl`**, `max-height: 696px`, `object-cover`. Imazhi del jashtë panelit të errët.
- **Djathtas lart:** H1 800 64/76, `tracking-tighter` (-3.2px), #000. Poshtë tij ka një vijë **4px (`h-1`) #BEAF87**, 90% e gjerë, me `margin-left` negativ (`xl:-230px`) që e fut nën imazh.
- **Paneli i errët:** `bg #252526`, `lg:py-16 lg:px-20` (64/80px), `z-[-20]`, `justify-end`.
  - 3 hapa, secili me numër outline SVG (01 / 02 / 03, 64px, 900) + titull Barlow 600 40/46 uppercase #FFF: *PARAQITNI PRONËN TUAJ*, *VLERËSIMI I PASURISË*, *MERRNI OFERTA*.
  - Butoni outline i bardhë "Vlerësoni pronën tuaj →".

### 2.9 "Skuadra 21" (agjentët)

- Wrapper: `md:pt-24 pt-4 flex flex-col items-center md:gap-16 gap-4 font-barlow`. Titulli "Skuadra 21" (800, 64/76) është i qendërzuar.
- **Carousel** `.agents-carousel`: `type: carousel`, **autoplay 2000ms**, `perView` [1, 2, 2, **5**], `peek` 50px para dhe pas, `gap` [16, **32**].
- **Karta e agjentit:** **242×450px** në 1440 (`md:h-[450px]`, mobile 320px), foto `object-cover`, `aspect-ratio: 4/3`, `loading="lazy"`.
  - Kutia glass `absolute bottom-5, px-4` → brenda: `backdrop-blur(12px)`, `padding: 20px`, `gap: 16px`, `border: 1px solid #D1D5DB`.
  - Përmbajtja: emri (h5 600 28/32 #FFF) + shigjetë diagonale ↗ + roli (600, 18/20 #FFF): *Senior Agent / Agent / Partner Agent / Licensed Agent / Assistant Agent*.

### 2.10 Banner me imazh

- `div.background-image-next-banner.container`: `md:h-[55vh]` (495px në 900 lartësi) / `h-[23vh]`, `background-size: cover; position: center`, imazhi `what-comes-next-bg-min.png`. Nuk ka tekst.

### 2.11 "Agjensia më e madhe real estate në Shqipëri – Century 21 Albania"

- Kontejner `md:mt-[-170px] mt-[-35px]`: mbivendoset mbi banner-in. Kutia e brendshme ka sfond **#F7F7F8** (dark: #121212).
- Outline "Tell us" (stroke #EDE9DE) + titull `.heading-0` **900**, #252526.
- Paragraf Barlow 400 18/20 #97999B, `lg:max-w-[870px]`.
- Butoni outline i zi "Karriera në Real Estate →" (`border: 2px solid #000`, dark: #BEAF87).

### 2.12 "Përshtypje" (testimonials)

- **Majtas:** ilustrim interieri (`sm:w-[40%]`, `absolute left-0`). Në dark mode ndërrohet me `testimonial-dark.png`.
- **Djathtas** (`md:w-[58%]`, `lg:pr-40`):
  - titulli "Përshtypje" (800, 64/76, #BEAF87)
  - mesazhi (h5 700 28/32 #000, `line-clamp: 4`)
  - ikonë thonjëzash SVG dekorative (`md:opacity-100`, mobile `opacity-50`)
  - linku "Lexo më shumë / Lexo më pak" (Hanken 16/24) që ndërron klasën `.remove`
- **Slider-i i emrave:** `type: slider`, `perView` [1.5, 2, 3, **3.2**], `gap: 30`. Çdo slide ka **234px**, me vijë 1px #97999B lart dhe emrin poshtë ("Për Jurida Hoxha").
  - Slide-i aktiv: vija bëhet `var(--black-shade-gold)` (#000 / dark #BEAF87) me `transition: background-color 300ms`, dhe emri bëhet `var(--text-black)` me `transition: color 150ms`.
  - Klikimi mbi slide e çon slider-in aty dhe zëvendëson mesazhin nga `data-message`.

### 2.13 Footer

- Shirit dekorativ 50px me `footer.png` (`background-repeat: repeat`, `bg-contain`).
- `footer.bg-[#141415]`, 838px:
  - **Kolona e majtë** (`md:col-span-4`, 526px): logo e madhe "CENTURY 21 Albania" + vula e madhe C21 (vetëm md+, në tone të errëta), `flex-col gap-14`.
  - **Kolona e djathtë** (`md:col-span-8`, 514px): H2 "Gati për të ecur përpara drejt ëndrrës tuaj?" (900, 56/66, #FFF, `pb-12`, vetëm md+), pastaj 4 kolona linqesh (`md:flex md:justify-between`, mobile `grid grid-cols-2 gap-5`):
    1. Kreu · Pronat · Zyrat · Agjentet
    2. Apartmente · Vila · Zyra · Toka · Shtepi me qira · Shtepi ne shitje · Shtepi me qira ne Tirane/Durres/Vlore/Sarande · Shtepi ne shitje Shkoder
    3. Blog · Karriera
    4. Na Kontaktoni · Politika e privatesise
  - Linqet: Hanken 400 16/18, #FFF → hover **#BEAF87**.
- **Shiriti i poshtëm** (`md:bg-black bg-gray-15`, 70px): "Powered by **BSP Real Estate CRM**" (13/15) majtas dhe ikonat sociale rrethore djathtas.

### 2.14 Elementë lundrues (fixed)

- **Distinktivi festiv** `.bsp-fx-badge` (poshtë majtas, `left: 16px; bottom: 16px`, `z-index: 999`): pilulë e bardhë `border-radius: 999px`, `padding: 6px 20px 6px 8px`, ikonë 58×48, titull 15px 700 "Gëzuar 28 Nëntorin!" + hint 12px #6B6B6B "Kliko për fishekzjarre", butoni X 24×24 #1B1B1B me kufi të bardhë 2px.
  - Hyrja: `opacity 0 → 1; translateY(18px) scale(.94) → none`, `transition: opacity .45s, transform .5s cubic-bezier(0.2, 0.9, 0.3, 1.25)`.
  - Ky është element sezonal, jo pjesë e dizajnit bazë.

---

## 3. Kartat e pronave & komponentët UI

### 3.1 Karta "Pronë e përzgjedhur" (grid, 389×320 në 1440)

```
┌──────────────────────────────────────────┐  ← <a aria-label="Property Details">
│                                          │
│       FOTO (object-cover, 100%×320px)    │  shadow-2xl: 0 25px 40px -18px rgba(0,0,0,.25)
│                                          │
│                 ┌────────────────────────┤  ← paneli: absolute bottom-0 right-0
│                 │ BOT132784      👁 1057 │     w: 60% (sm) / 80% (mobile)
│                 │ Godine Individuale P…  │     bg: #FCFCFD (dark: #000)
│                 │ 📍 Rruga e Durrësit…   │     padding: 12px · row-gap: 4px
│                 │ ⤢ 240 m² │ 🛏 1 │ 🏢 Co… │
│                 │ 720,000 €              │
└─────────────────┴────────────────────────┘
```

- **Foto:** lartësi fikse **320px** (`2xl:h-auto`), raporti në 1440 ≈ 1.22:1 (389×320). Burimi është CDN 450×337 (4:3).
- **Paneli i informacionit** zë 60% të gjerësisë (234px) dhe është i ankoruar në cepin e poshtëm djathtas, mbi foto. Nuk ka border-radius.
- **Rreshti 1** (`flex justify-between`): kodi i pronës (Barlow 600 20/24 uppercase **#A19276**) | ikonë syri (20×20 xl, 16×16 nën xl) + numri i shikimeve (Hanken 13/15 #A19276).
- **Rreshti 2:** titulli (Barlow 600 20/24 #000, `line-clamp: 1` me "…").
- **Rreshti 3:** ikonë pin-i + adresa (Hanken 13/15 #97999B), `gap-x-1`.
- **Rreshti 4** (specifikimet, `flex flex-wrap gap-y-1`): 3 grupe `.property-facilities`, secili `px-[8px]` dhe `gap-x-1`:
  - ikonë 20/16px + tekst Urbanist 500 13/15 #000
  - sipërfaqja ka `m<sup>2</sup>`
  - ndarësi mes grupeve: **`div.w-[1px].h-[25px].bg-black-custom`**. I pari nuk ka ndarës dhe ka `padding-left: 0`.
- **Rreshti 5:** çmimi (h5 Barlow 600 **28/32** #000), formati `720,000 €`: presje për mijëshet, hapësirë, simboli € në fund. Për qiratë shtohet "/Muaj" në 0.8em. Kur s'ka çmim shkruhet "Çmimi sipas kërkesës".
- **Hover:** **nuk ka efekt vizual** (e verifikuar me hover real: `transform: none`, hija dhe opaciteti nuk ndryshojnë). Ndryshon vetëm kursori, `pointer`.

### 3.2 Karta "Pronë e listuar" (carousel, 492×298 në 1440)

- `a.shadow-2xl.w-full.flex`, horizontale:
  - **Galeria majtas:** ≈ 36% (177px). 3 imazhe të mbivendosura `absolute`, `bg-black`, `object-cover`, ndërrohen me `opacity` (**400ms**, `cubic-bezier(0.4,0,0.2,1)`). Autoplay i brendshëm çdo **3000ms** me `setInterval`.
    - Pikat: 8×8px; aktive #BEAF87 + `button-shadow-active`, joaktive #D9D9D9 + `button-shadow`.
  - **Paneli djathtas:** 64% (315px), `bg #FCFCFD` (dark #1A191A), `sm:p-4`, `sm:gap-y-3`.
    1. Kodi (Barlow 600 20/24 #A19276) | syri + numri (Hanken 16/18 #97999B)
    2. Titulli (Barlow 600 20/24, `line-clamp-1`, mund të ketë emoji)
    3. Adresa (Hanken **16/18** #97999B)
    4. **Pilulat:** sfond #F4F4F6 (`md:`), `rounded-full`, lartësi 32px; tekst Urbanist 500 14/20. Pilula e tipit ka `py-[6px] sm:px-[14px] rounded-[28px]`.
    5. Etiketa "Cmimi" (Hanken 13/15 #999999, vetëm `sm:`)
    6. Çmimi h5 (Barlow 600 28/32, `var(--black-shade-gold)`) + `<small>/Muaj</small>`

### 3.3 Butonat

| Lloji | Specifikimi |
|---|---|
| **Primar i mbushur** ("Gjej Pronen") | `bg #A19276`, tekst #FFF, `padding: 16px` (md `px-5`), `gap: 8px`, ikonë + Urbanist 500 14px, `border-radius: 0`, lartësi 50px. Nuk ka hover të veçantë: sfondi mbetet #A19276 (u verifikua me hover). |
| **Outline i bardhë** (mbi sfonde të errëta) | `border: 2px solid #FFF`, transparent, tekst #FFF, `padding: 16px 24px`, `gap: 10px`, tekst h6 Barlow 600 20px + SVG shigjete →, `width: fit-content`. Nuk ka hover të deklaruar. |
| **Outline i zi** (mbi sfonde të çelëta) | Si më sipër, me `border-color #000` dhe tekst #000. Në dark: `border #FFF` ose `#BEAF87`. |
| **Tab / pill kërkimi** | `px-4 py-1`, transparent → hover / aktiv `bg #A19276`, tekst #FFF Barlow 600 20/30. |
| **Ikonë katrore glass** (Light/Dark) | 47×47, `p-3`, `border: 1px solid #414042`, `backdrop-blur(12px)`. |
| **Ikonë sociale** | rreth 32px (topbar, footer) ose 38px (standard), `border: 1px rgba(255,255,255,.25)`, hover → `bg + border #BEAF87`, `.2s ease`. |
| **Plumb slider-i** | 12×12 rrumbullak #D9D9D9 → aktiv 32px × 12px #BEAF87 me hije ari, `transition: .4s`. |

### 3.4 Input-et, dropdown-et dhe formularët

- **Input-i i kërkimit (Hero):** transparent, Hanken 16/18, #FFF, pa outline dhe pa kufi të vetin (kufirin e ka mbështjellësi `.hp-input`: 1px #252526).
- **Select2 (Zona):** `.select2-selection--multiple` pa kufi dhe me sfond transparent. Rreshti i renderuar ka 18px. Placeholder-i i single-select ka 18px.
  - Zgjedhjet (chips): `background: none; color: #BEAF87; border: 1px solid #BEAF87`.
  - Opsioni i theksuar në dropdown: `background: #BEAF87`.
  - Dark: dropdown-i merr `var(--gray-shade-08)` (#121212) dhe tekst të bardhë.
  - `.select2-container--open { z-index: 50 }`.
- **Paneli "Filtra"** (mobile, `.advanced-filters-mobile`):
  - Sfond **#1A191A**, `p-4`, `width: calc(100% - 24px)`, `top: 100%`, `z-index: 23`.
  - Titulli "Filtra" Barlow 600 20px + X.
  - Fushat: Zona (select2 multiple, 326×38), Sipërfaqe Min/Max, Çmimi Min/Max. Secila ka **334×40**, `p-2`, `bg rgba(255,255,255,.06)`, Hanken 16px, #9CA3AF.
- **Input-et numerike:** spinner-at fshihen (`appearance: textfield`).
- **Radio-opsionet** (`.radio-option`): label-i i zgjedhur merr `background #A19276` (alfa nga var), `font-weight: 600`.
- **Kërkimi i avancuar në desktop:** ikona `.advanced-filters-button` ekziston, por klikimi i saj në faqen kryesore **nuk hapi asnjë panel të dukshëm** gjatë inspektimit (as modal, as ndryshim URL-je). Paneli funksional i filtrave u vërtetua vetëm në mobile.

---

## 4. Animacionet, tranzicionet & mikro-ndërveprimet

| Elementi | Vetia | Kohëzgjatja | Easing |
|---|---|---|---|
| Slider-i i Hero-s (imazhe) | `transform` | **800ms** | `cubic-bezier(0.165, 0.84, 0.44, 1)` |
| Slider-i i qyteteve | `transform` | **400ms** | `cubic-bezier(0.165, 0.84, 0.44, 1)` |
| Progresi vertikal i Hero-s | `height` | **400ms** | `cubic-bezier(0.4, 0, 0.2, 1)` (llogaritur) |
| Overlay i menusë | `all` (opacity, z-index) | **300ms** | `cubic-bezier(0, 0, 0.2, 1)` |
| Paneli i menusë | `transform: translateX(100% → 0)` | **300ms** | `cubic-bezier(0, 0, 0.2, 1)` |
| Ikonat Light/Dark | `opacity` | **300ms** | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Galeria brenda kartës së listuar | `opacity` (crossfade) | **400ms** | `cubic-bezier(0.4, 0, 0.2, 1)`, ndërrim çdo **3s** |
| Plumbat e Glide | `all` (gjerësi 12 → 32px, ngjyrë, hije) | **400ms** | `ease` |
| Vija e slide-it aktiv te përshtypjet | `background-color` | **300ms** | Tailwind default |
| Emrat te përshtypjet | `color` | **150ms** | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Ikonat sociale (hover) | `background-color, border-color, color` | **200ms** | `ease` |
| Paneli "Filtra" (mobile) | `transform: scale(0 → 1)`, `opacity 0 → 1` | **400ms** | `ease-in-out`, `transform-origin: 62% -50px` |
| Formulari i kërkimit me hartë (mobile) | `height` / `translateY(-100% → 0)` | **400ms** | default |
| Njoftimi "compare" | `opacity`, `translateY(→0)` | – | – |
| Distinktivi festiv | hyrje `opacity .45s` + `transform .5s cubic-bezier(0.2,0.9,0.3,1.25)` (overshoot) · hover `translateY(-2px)` 200ms · active `scale(.96)` · X hover `scale(1.08)` | | |
| Tranzicione tipe Tailwind | `transition-all / -opacity / -transform` | 150ms bazë (`duration-300/500/[400ms]` sipas rastit) | `cubic-bezier(0.4,0,0.2,1)` · `ease-out` = `cubic-bezier(0,0,0.2,1)` |

**Autoplay i slider-ave (Glide):**

| Slider | Autoplay | Tipi |
|---|---|---|
| Hero | 5000ms | slider |
| Kategoritë | 5000ms | carousel |
| Agjentët | 2000ms | carousel |
| Qytetet | 1000ms | slider |
| Pronat e listuara | jo | carousel |
| Përshtypjet | jo | slider |

Të gjithë kanë `keyboard: true` dhe janë *swipeable*. Gjatë inspektimit nuk u pa opsion `hoverpause`.

**Keyframes:** CSS-ja ka vetëm `@keyframes progress { 100% { width: 0% } }` (për njoftimet). Faqja **nuk ka efekte scroll-reveal**: nuk u gjet asnjë `IntersectionObserver` në `app.js` dhe asnjë klasë fade-in. Elementët shfaqen menjëherë gjatë scroll-it.

**Efekt zoom në hover:** nuk ekziston në asnjë kartë (prona, qytete, agjentë). Ndërveprimet në hover janë vetëm ndryshime ngjyre:

- linqet e menusë dhe footer-it → #BEAF87
- tab-et → sfond #A19276
- ikonat sociale → sfond ari
- distinktivi festiv → ngritje 2px

---

## 5. Sjellja responsive

| Seksioni | Desktop (≥1024 / 1440) | Tablet (768–1023) | Mobile (390) |
|---|---|---|---|
| **Header** | Topbar (telefon + social) + navbar 73px; lartësia totale **116px**; menuja horizontale e dukshme (`lg:flex`) | Topbar fshihet; menuja horizontale **fshihet nën 1024px**; mbeten logoja + MENU; padding 16px 56px; lartësia 89px | Lartësia **90px**, `padding: 16px`, logoja 250×57, "MENU" + hamburger |
| **Drawer** | 400px djathtas | 400px (md) | **100% gjerësi**, përmban edhe linqet kryesore |
| **Hero** | `h-screen` 900px, H1 64/76 | 688px, H1 **32/40** (768) · 56/66 (1024) | **708px**, H1 32/40 në kutinë 366px |
| **Tab-et** | 4 tab-e | 4 tab-e | **3 tab-e** (fshihet "Kerko ne harte"), 313×62 |
| **Kërkimi** | input 65%, ikonë filtrash + "Gjej Pronen" me tekst | – | input 100% e gjerë; butoni vetëm me ikonë (49×50); poshtë shfaqen dy linqe: **"Kërko në hartë"** (pin) dhe **"Kërkim i avancuar"** (ikonë rrëshqitësish) që hap panelin "Filtra" |
| **Indikatori vertikal + Light/Dark** | i dukshëm | – | i fshehur (`md:inline-flex` / `md:flex`) |
| **Shiriti i kategorive** | 55% e gjerësisë, 110px, 5 për pamje | 461×110, 2–3 për pamje | 60% (234px), **90px**, 2 për pamje; trekëndëshi 70×90 |
| **Tituj seksionesh** | `.heading-0` 96/96 | 46/46 (768) · 72 (1024) | **36/46** (`s:`), outline 64/130 |
| **Grid i përzgjedhur** | 3 kolona × 389px, gap 32 | **1 kolonë** (656px) në 768 · 3 kolona × 267 në 1024 | 1 kolonë, karta **358×320** |
| **Pronat e listuara** | 2.8 karta, 492×298 | 1.5–2 karta (484×252 në 768) | 1 kartë **359×215** |
| **Qytetet** | 4 për pamje + peek 350, gap 26 | 2–3 | 1 për pamje, peek -40, gap 16 |
| **Seksioni i hartës** | 2 kolona (lista + harta) | – | stivë vertikale (1496px lartësi) |
| **Agjentët** | 5 për pamje, karta 242×450 | 2 për pamje, 318×320 | 1 për pamje + peek 50, karta 290×320 |
| **Banner** | 55vh | – | 23vh (234px) |
| **Përshtypjet** | imazhi 40%, teksti 58% | – | imazhi 60% `top-[45%]`, slider 1.5 për pamje |
| **Footer** | 2 kolona (logo / H2 + 4 lista), `gap-48` | H2 fshihet nën md | H2 **i fshehur**; listat në **grid 2 kolona**, `gap-5`; vula C21 e fshehur |
| **Shiriti i poshtëm** | #000, 70px | – | **#252526**, 123px (elementët stivohen) |

**Logjika JS e breakpoint-eve** (lexohet një herë, kur ngarkohet faqja): `< 660` → indeksi 0 · `< 769` → 1 · `< 1101` → 2 · përndryshe → 3. Ndryshimi i madhësisë së dritares pa rifreskim **nuk** i rillogarit `perView` / `peek`.

---

## 6. Udhëzues implementimi (Blueprint)

### 6.1 Lista e komponentëve

```
Layout
├─ AppHeader (fixed, z-50, #000)
│  ├─ TopBar (telefon · ndarës 1×20 · SocialIcons sm)       [≥ md]
│  ├─ Logo (max 250×60)
│  ├─ MainNav (7 linqe, gap 2vw, aktiv/hover #BEAF87)       [≥ lg]
│  └─ MenuToggle ("MENU" + hamburger 30×10)
├─ MenuDrawer (overlay 60% + panel 400px / 100%, translateX 300ms)
│  ├─ MobileNavList (border-y #252526)                       [< md]
│  ├─ LanguageSwitch (EN / SQ me flamuj)
│  ├─ ThemeSwitch (2 × GlassIconButton)
│  └─ SocialIcons
├─ HeroSlider (h-screen, Glide 5s/800ms, gradient ::before 40%)
│  ├─ HeroTitle (2 ngjyra)
│  ├─ SearchTabs (glass blur 12, radio: sale / rent + 2 linqe)
│  ├─ SearchBar (.hp-input + AdvancedIcon + PrimaryButton)
│  ├─ MobileSearchLinks + AdvancedFiltersPanel                [< md]
│  ├─ VerticalProgress (2×100 + 3px ar)                       [≥ md]
│  ├─ ThemeButtons                                            [≥ md]
│  └─ CategoryStrip (trekëndësh CSS 45° + Glide carousel)
├─ SectionHeading (outline-bg 200px + vijë V/H #A19276 + heading-0 + subtitle)
├─ FeaturedPropertyGrid → PropertyCardOverlay ×6
├─ ListedPropertyCarousel → PropertyCardHorizontal (galeri crossfade 3s) + Bullets + OutlineButton
├─ MapSearchSection (#262627, CityLink ×6, AlbaniaMapSVG)
├─ CitySlider → CityCard (overlay 50%, numër 96px)
├─ SellCTASection (imazh shadow-3xl + vijë ari 4px + StepList 01–03)
├─ AgentsCarousel → AgentCard (glass caption)
├─ ImageBanner (55vh)
├─ AboutSection (mt negativ, #F7F7F8)
├─ Testimonials (ilustrim + mesazh line-clamp-4 + NameSlider)
└─ Footer (footer.png 50px + #141415 + BottomBar)
```

### 6.2 `tailwind.config.js` (tokens të gatshëm, sipas vlerave të matura)

```js
// tailwind.config.js
module.exports = {
  darkMode: 'class',
  theme: {
    screens: {
      xs: { max: '377px' },
      s:  { max: '455px' },
      sm: '640px',
      sm2: '660px',   // sm i personalizuar i faqes
      md: '769px',
      lg: '1024px',
      xl: '1280px',
      '1440': '1440px',
      '2xl': '1536px',
    },
    container: {
      center: false,
      padding: { DEFAULT: '1rem', sm2: '3.5rem', lg: '5rem', xl: '6.5rem', '2xl': '8rem' },
    },
    extend: {
      colors: {
        gold: {
          55: '#A19276', 64: '#BEAF87', 70: '#C9BD9C', 75: '#D2C8AC',
          90: '#EDE9DE', 97: '#FAF8F5', 99: '#FDFDFC',
        },
        grey: {
          10: '#1A191A', 15: '#252526', 25: '#414042', 30: '#4B4C4E',
          40: '#646668', 50: '#808285', 60: '#97999B',
        },
        white: { DEFAULT: '#FFFFFF', 91: '#E6E7E8', 95: '#F4F4F6', 97: '#F7F7F8', 99: '#FCFCFD' },
        surface: { map: '#262627', footer: '#141415', dark: '#121212' },
        dot: '#D9D9D9',
        muted: '#999999',
        whatsapp: '#4DC247',
      },
      fontFamily: {
        barlow:   ['"Barlow Semi Condensed"', 'sans-serif'],
        oakes:    ['"Hanken Grotesk"', 'sans-serif'],
        urbanist: ['Urbanist', 'sans-serif'],
      },
      fontSize: {
        // [bazë]; versionet lg/1440 aplikohen me klasa responsive (shih 6.3)
        'h0': ['96px', '96px'], 'h1': ['64px', '76px'], 'h2': ['56px', '66px'],
        'h3': ['48px', '56px'], 'h4': ['40px', '46px'], 'h5': ['28px', '32px'],
        'h6': ['20px', '24px'], 'p1': ['18px', '20px'], 'p2': ['16px', '18px'],
        'p3': ['13px', '15px'], 'outline': ['200px', '230px'],
      },
      boxShadow: {
        '2xl': '0 25px 40px -18px rgba(0,0,0,0.25)',
        '3xl': '25px 25px 70px 6px rgba(0,0,0,0.25)',
        card: '0 20px 40px 0 rgba(0,0,0,0.06)',
        city: '48px 58px 44px 0 rgba(0,0,0,0.09)',
        dot: '0 0 1px 2px rgba(190,175,135,0.6)',
        'dot-active': '0 0 1px 3px rgba(223,217,200,0.6)',
      },
      backdropBlur: { md: '12px' },
      transitionTimingFunction: {
        glide: 'cubic-bezier(0.165, 0.84, 0.44, 1)',
        out: 'cubic-bezier(0, 0, 0.2, 1)',
        std: 'cubic-bezier(0.4, 0, 0.2, 1)',
        pop: 'cubic-bezier(0.2, 0.9, 0.3, 1.25)',
      },
      transitionDuration: { 150: '150ms', 200: '200ms', 300: '300ms', 400: '400ms', 800: '800ms' },
      letterSpacing: { tighter: '-0.05em' },
    },
  },
};
```

### 6.3 CSS bazë (variablat e temës + klasat e personalizuara)

```css
/* ===== Tema (light) ===== */
body {
  --gold-55:#A19276; --gold-64:#BEAF87; --gold-70:#C9BD9C; --gold-75:#D2C8AC; --gold-90:#EDE9DE;
  --grey-10:#1A191A; --grey-15:#252526; --grey-25:#414042; --grey-50:#808285; --grey-60:#97999B;
  --black-shade:#000; --black-shade-gold:#000; --text-black:#000;
  --white-97:#F7F7F8; --white-95:#F4F4F6; --white-99:#FCFCFD; --gray-08:#FFF;
  background:#F7F7F8; color:#000;
}
/* ===== Tema (dark) ===== */
body.dark {
  --black-shade:#FFF; --black-shade-gold:#BEAF87; --text-black:#FFF;
  --white-97:#000; --white-95:#252526; --gold-90:#252526; --grey-15:#BEAF87;
  --grey-50:#FFF; --grey-60:#414042; --gray-08:#121212; --white-99:#FCFCFD;
}

/* ===== Tipografia ===== */
.heading-0{font-size:46px;line-height:46px}
@media(min-width:1024px){.heading-0{font-size:72px;line-height:72px}}
@media(min-width:1440px){.heading-0{font-size:96px;line-height:96px}}
h1,.heading-1{font-size:32px;line-height:40px}
@media(min-width:1024px){h1,.heading-1{font-size:56px;line-height:66px}}
@media(min-width:1440px){h1,.heading-1{font-size:64px;line-height:76px}}
h2,.heading-2{font-size:28px;line-height:36px}
@media(min-width:1024px){h2,.heading-2{font-size:40px;line-height:50px}}
@media(min-width:1440px){h2,.heading-2{font-size:56px;line-height:66px}}
h3,.heading-3{font-size:28px;line-height:36px}
@media(min-width:1024px){h3,.heading-3{font-size:32px;line-height:40px}}
@media(min-width:1440px){h3,.heading-3{font-size:48px;line-height:56px}}
h4,.heading-4{font-size:24px;line-height:26px}
@media(min-width:1024px){h4,.heading-4{font-size:32px;line-height:36px}}
@media(min-width:1440px){h4,.heading-4{font-size:40px;line-height:46px}}
h5,.heading-5{font-size:20px;line-height:20px}
@media(min-width:1024px){h5,.heading-5{font-size:23px;line-height:25px}}
@media(min-width:1440px){h5,.heading-5{font-size:28px;line-height:32px}}
h6,.heading-6{font-size:18px;line-height:20px}
@media(min-width:1024px){h6,.heading-6{font-size:17px;line-height:20px}}
@media(min-width:1440px){h6,.heading-6{font-size:20px;line-height:24px}}
.paragraph-1{font-size:16px;line-height:18px}
.paragraph-2{font-size:14px;line-height:16px}
.paragraph-3{font-size:11px;line-height:13px}
@media(min-width:1024px){
  .paragraph-1{font-size:18px;line-height:20px}
  .paragraph-2{font-size:16px;line-height:18px}
  .paragraph-3{font-size:13px;line-height:15px}
}
.stroke-text{color:transparent;-webkit-text-stroke-width:1px;-webkit-text-stroke-color:var(--gold-90)}

/* ===== Hero ===== */
@media(min-width:660px){
  .hero::before{content:"";position:absolute;left:0;bottom:0;width:100%;height:40%;z-index:1;
    background:linear-gradient(rgba(0,0,0,0) 10%,rgba(0,0,0,.5) 35%,#000 100%)}
}
.glass{backdrop-filter:blur(12px)}
.hp-input{display:flex;justify-content:space-between;padding:12px;
  border:1px solid #252526;background:rgba(255,255,255,.06)}
.diag-cut{position:absolute;right:0;bottom:0;width:0;height:0;
  border-left:70px solid transparent;border-bottom:90px solid var(--white-97)}
@media(min-width:640px){.diag-cut{border-left-width:110px;border-bottom-width:110px}}

/* ===== Menu drawer ===== */
.menu-overlay{position:fixed;inset:0;display:flex;justify-content:flex-end;
  background:rgba(0,0,0,.6);transition:all 300ms cubic-bezier(0,0,.2,1)}
.menu-inactive{opacity:0;z-index:-100}
.menu-active{opacity:1;z-index:100}
.menu-content{width:100%;height:100%;background:#1A191A;padding:24px;
  transition:transform 300ms cubic-bezier(0,0,.2,1)}
@media(min-width:769px){.menu-content{width:400px;padding:48px 24px}}
.menu-inactive .menu-content{transform:translateX(100%)}
.menu-active .menu-content{transform:translateX(0)}
.stop-scrolling{height:100vh;overflow:hidden}

/* ===== Slider bullets ===== */
.glide__bullet{width:12px;height:12px;border-radius:9999px;background:#D9D9D9;transition:.4s}
.glide__bullet--active{width:2rem;background:#BEAF87;box-shadow:0 0 1px 3px rgba(223,217,200,.6)}

/* ===== Social ===== */
.social-link{width:32px;height:32px;border-radius:50%;display:inline-flex;align-items:center;
  justify-content:center;border:1px solid rgba(255,255,255,.25);color:#fff;
  transition:background-color .2s ease,border-color .2s ease,color .2s ease}
.social-link:hover{background:#BEAF87;border-color:#BEAF87}
```

### 6.4 Konfigurimi i Glide.js (i kopjuar nga `app.js`)

```js
// Vlerat e array-ve: [<660, <769, <1101, ≥1101]
const pick = (arr) => innerWidth < 660 ? arr[0] : innerWidth < 769 ? arr[1] : innerWidth < 1101 ? arr[2] : arr[3];
const gap  = ([m, d]) => innerWidth < 660 ? m : d;

new Glide('.entry-image-slider',   { type:'slider',   autoplay:5000, perView:1, gap:0, bound:true, keyboard:true }).mount();
new Glide('.property-types-slider',{ type:'carousel', autoplay:5000, perView:pick([2,3,3,5]),
                                     peek:{ before:pick([0,0,-30,-30]), after:0 }, gap:5, keyboard:true }).mount();
new Glide('.listed-properties-carousel', { type:'carousel', perView:pick([1,1.5,2,2.8]),
                                     peek:{ before:pick([12,12,20,80]), after:pick([0,0,0,-80]) }, gap:5 }).mount();
new Glide('.city-slider',          { type:'slider',   autoplay:1000, perView:pick([1,2,3,4]),
                                     peek:{ before:0, after:-pick([-40,350,350,350]) }, gap:gap([16,26]), bound:true }).mount();
new Glide('.agents-carousel',      { type:'carousel', autoplay:2000, perView:pick([1,2,2,5]),
                                     peek:{ before:50, after:50 }, gap:gap([16,32]) }).mount();
new Glide('.testimonial-slider',   { type:'slider',   perView:pick([1.5,2,3,3.2]), peek:{before:0,after:0}, gap:30 }).mount();
// Galeria brenda kartës së listuar: crossfade opacity 400ms, ndërrim automatik çdo 3000ms (setInterval)
```

> Shënim: në `app.js`, `enableSlider` e kalon `peek` si `after: -peek`. Kjo është arsyeja pse vlerat pozitive (350) shfaqin pjesë të slide-it pasardhës.

### 6.5 Rregulla të shpejta për besnikëri vizuale

1. **Pa border-radius** në karta, butona, input-e dhe tab-e. Rrumbullakosje kanë vetëm plumbat, pilulat dhe ikonat sociale.
2. **Ari #A19276** përdoret për veprime dhe kode. **Ari #BEAF87** përdoret për theksin e markës, linkun aktiv dhe hover-at.
3. Çdo titull seksioni ndjek modelin **outline gjigant (200px, stroke 1px #EDE9DE) + vijë vertikale 1px + vijë horizontale 200px + heading-0 96px #252526 + nëntitull Urbanist #97999B**.
4. Për titujt dhe çmimet përdor **Barlow Semi Condensed**, për navigimin dhe të dhënat **Hanken Grotesk**, për metadata-n e kartave **Urbanist**.
5. Glassmorphism-i është vetëm `blur(12px)` pa ngjyrë sfondi. Fusha e kërkimit ka në plus `rgba(255,255,255,.06)` + kufi #252526.
6. Prerja diagonale realizohet me **trekëndësh border 110×110 #F7F7F8**, jo me `clip-path`.
7. Faqja nuk ka scroll-reveal dhe as zoom në hover. Gjallëria vjen nga autoplay-i i slider-ave (1s, 2s, 3s, 5s), crossfade-i i fotove dhe ndryshimet e ngjyrës në hover.
