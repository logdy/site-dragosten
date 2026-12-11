# site-dragosten

Site-ul **dragosten.ro** (pagină statică, publicată prin GitHub Pages).

## Drumul până la noi (animația de la începutul paginii)

Primul ecran arată drumul de la stradă până la stand, în 4 poze care se schimbă pe măsură ce derulezi. Animația folosește GSAP + ScrollTrigger și Lenis, încărcate de pe jsDelivr. Dacă vizitatorul a cerut în sistem mai puțină animație sau scripturile nu se încarcă, cele 4 poze apar una sub alta.

### Unde schimbi pozele și textele

Totul e într-un singur loc, în `index.html`, la începutul scriptului de la final: lista `ROUTE_STEPS`. Fiecare pas are:

| Câmp | Ce este |
|---|---|
| `imageMobile` | poza pentru telefon (verticală, 9:16) |
| `imageDesktop` | poza pentru calculator (de la 900px lățime în sus) |
| `alt` | descrierea pozei, pentru cititoarele de ecran |
| `title`, `text` | ce scrie lângă poză |

Poți adăuga sau scoate pași. Animația, contorul (1 / 4) și bara de progres se adaptează singure.

### Trecerea la poze 16:9 pe calculator

1. Pune pozele late în `img/` și scrie-le căile în `imageDesktop` (pozele de telefon rămân în `imageMobile`).
2. În `index.html`, pe `<section class="route" ...>`, schimbă `data-route-format="portrait"` în `data-route-format="landscape"`.

Pe calculator, poza ocupă atunci tot ecranul, iar textul stă peste ea, în stânga. Logica animației rămâne aceeași.

Pozele actuale (`img/drum-*.webp`) au 1080×1920. Pentru 16:9 recomand 1920×1080, salvate ca WebP.

## Statistici de trafic (Umami)

Site-ul are statistici de vizitare prin [Umami Cloud](https://umami.is): gratuit, **fără cookie-uri** și fără date personale, deci nu e nevoie de banner de consimțământ. Tot codul este în `analytics.js`. Cât timp ID-ul de mai jos e gol, fișierul nu face nimic.

### Activare (5 minute, o singură dată)

1. Creează un cont gratuit pe <https://cloud.umami.is> (planul **Hobby**).
2. În Umami: **Settings → Websites → Add website**. La *Name* scrie `Dragosten`, la *Domain* scrie `dragosten.ro`.
3. Deschide site-ul adăugat, intră în **Settings** și copiază **Website ID** (un șir de forma `a1b2c3d4-...`).
4. În GitHub, deschide `analytics.js` (creionul de editare) și lipește ID-ul între ghilimelele de la `var WEBSITE_ID = '';`. Apoi **Commit changes**.
5. Dacă schimbarea e pe un branch, îmbină-l în `main`, ca să apară pe site. Publicarea durează 1–2 minute.

### Ca să nu-ți numeri propriile vizite

Deschide o dată `https://dragosten.ro/?fara-statistici` în fiecare browser sau telefon pe care intri tu sau colegii (rămâne salvat în acel browser). Pentru a le număra din nou: `https://dragosten.ro/?cu-statistici`.

### Ce vezi în Umami

| Unde în Umami | Ce afli |
|---|---|
| **Overview** | vizitatori, vizualizări, rata de ieșire, durata vizitei, pe zile/ore |
| **Realtime** | cine e pe site chiar acum și ce face |
| **Sessions** | fiecare vizită anonimă în parte: țară/oraș, telefon sau calculator, browser, de unde a venit și ce a apăsat |
| **Events** | acțiunile de mai jos (click pe un eveniment ca să vezi detaliile) |
| **Overview, jos** | orașe, țări, dispozitive, limbă, site-uri de proveniență (Google, Facebook etc.) |

Umami **nu** arată nume, telefon, email sau adresă IP. Este intenționat: așa e legal în UE fără consimțământ. Vezi vizite anonime, nu persoane.

### Ce acțiuni sunt urmărite (secțiunea *Events*)

| Eveniment | Când apare | Detaliu |
|---|---|---|
| `apel` | click pe un număr de telefon | `loc`: hero, meniu, bara-mobila, contact, subsol |
| `traseu` | click pe „Traseu” / Google Maps | `loc`, ca mai sus |
| `email` | click pe adresa de email | `loc` |
| `recenzie-google` | click pe „Lasă-ne o recenzie” | |
| `copiaza-adresa` | click pe „Copiază adresa” | |
| `categorie` | deschide o categorie din Gamă | `nume`: Sutiene, Chiloți etc. |
| `foto-stand` | deschide o fotografie din Stand | `foto`: legenda pozei |
| `site-marca` | click pe „Site oficial” la o marcă | `marca` |
| `link-extern` | click pe alt link către exterior | `site` |
| `calculator-marime` | folosește calculatorul de mărime | o dată pe vizită; mărimile introduse **nu** se trimit |
| `sectiune-…` | a ajuns până la o secțiune (despre, gama, marci, marimea-ta, standul, contact) | o dată pe vizită; arată cât de departe derulează oamenii |

### Reclame și coduri QR

Pune `?utm_source=…` la finalul adresei și Umami îți arată de unde vin vizitatorii. De exemplu, pe afișul de la stand: `https://dragosten.ro/?utm_source=stand-qr`. Pe Facebook: `https://dragosten.ro/?utm_source=facebook`.

### Limite de știut

- Unele programe de blocare a reclamelor (ad-blockere) blochează Umami, deci cifrele pot fi puțin sub realitate.
- Respectă setarea „Do Not Track” a browserului: acei vizitatori nu sunt numărați.
- Statisticile se trimit doar de pe `dragosten.ro` și `www.dragosten.ro`, nu din testele locale.
- Pe site apare automat, în subsol, mențiunea „Măsurăm vizitele cu statistici anonime, fără cookie-uri.” (doar după ce ID-ul e completat).
