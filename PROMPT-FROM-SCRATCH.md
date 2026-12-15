# PROMPT — Créer le plus beau site possible, à partir de zéro

> **Mode d'emploi (auto-attribution).** Ce document est un prompt autonome. Copie-le
> tel quel dans un nouvel agent (ou un pool d'agents) : aucune conversation
> précédente n'est nécessaire. Il contient le contexte, la synthèse de 115 sources
> en ligne, la direction artistique, la décomposition en rôles d'agents et les
> critères d'acceptation.

---

## 1. MISSION — tabula rasa

Tu es l'agent principal d'une équipe de 5 agents. Le client est formel :

> « L'idée n'est pas de modifier le site mais de le refaire à partir de zéro,
> car il n'y a rien à garder, il est mauvais. »

**Construis un site neuf.** Le site existant (`potowai.tech`) est considéré comme
un échec complet. Il sert **uniquement** de réservoir de faits (chiffres, contacts,
noms de projets). **Interdit de réutiliser** quoi que ce soit d'autre :

- aucun HTML, aucune classe, aucun ID, aucun commentaire ;
- aucun token CSS, aucune variable, aucune palette, aucune police, aucune ombre ;
- aucun JS, aucun comportement, aucune métaphore graphique (« ticket »,
  « dossier », « tampon », « registre », « docket », « ledger ») ;
- aucune phrase, aucun titre, aucun slogan, aucun « I build the site first… ».

N'ouvre les anciens fichiers que pour extraire les **faits** listés en §2. Ensuite,
ferme-les et écris du neuf. Si le résultat ressemble de près ou de loin à l'ancien
site, recommence.

**Objectif :** un portfolio d'une page, bilingue EN/FR, niveau Awwwards / FWA :
beau, singulier, rapide, accessible, avec une voix et une composition qui
n'appartiennent qu'à ce site.

---

## 2. LE BRIEF FACTUEL (la seule matière première)

Ces faits sont la réalité du business. Ils doivent rester vrais, mais **toute la
forme est à réécrire** — textes, titres, structure, ton.

- **Personne :** Alexis Fiolleau, développeur web indépendant, français, basé à
  Nantes, actuellement en voyage en Nouvelle-Zélande (working holiday visa,
  campervan). Contact direct, pas d'agence intermédiaire.
- **Offre :** sites vitrines sur mesure d'une page pour commerces locaux (cafés,
  motels, parcs de vacances, artisans) en Nouvelle-Zélande et en France.
  Structure claire pour Google et les assistants IA, mobile-first, rapide,
  hébergement et HTTPS inclus, maintenance légère possible.
- **Promesse commerciale :** le site est construit **avant** paiement ; si le
  client n'aime pas, ça ne coûte rien. À reformuler autrement — ne pas recopier.
- **Tarifs réels :** à partir de **NZ$1 500 + GST** (soit **NZ$1 725 TTC**) ;
  entretien **NZ$50–100/mois**. Périmètre exact confirmé par écrit avant le début.
- **Projets réels :**
  1. **Atelier Fiolleau** — site vitrine de 5 pages pour une activité de
     web-design à Nantes : offres, processus en 4 étapes, guides, avis clients.
  2. **Manuela Edom — psychomotricienne** — présence calme et claire à Nantes :
     approche, motifs de consultation, séances et tarifs, FAQ, réservation en
     ligne. Site en **5 langues** : français, anglais, espagnol, roumain, arabe.
  3. **Outil perso** — application de filtrage d'annonces Vinted / Le Bon Coin :
     recherche instantanée, filtres (état, plateforme, marque, capacité),
     marquer comme vu, suivi de progression, interface phone-first.
- **Preuve sociale :** **36 avis Google 5.0** pour l'ancienne activité de
  réparation informatique à Nantes. **Toujours préciser** que ces avis
  concernent la réparation, pas le web design. Citer quelques avis réels en
  français (texte original) et leur traduction anglaise, en indiquant la source.
- **Honnêteté :** aucune garantie de classement Google ni de citation par une IA.
  Le travail porte sur les fondations techniques : structure claire, données
  Schema.org, pages mobile rapides, horaires visibles, chemin de contact direct.
- **Contact :** WhatsApp **+64 27 345 3686**, email **alexis.fiolleau.nz@gmail.com**,
  LinkedIn `linkedin.com/in/alexis-fiolleau`, ancienne activité
  `atelier-fiolleau.fr`, avis Google `https://share.google/6mTKR8mZiR7SISvaP`.
- **Livrables attendus :** page EN et page FR symétriques (mêmes sections, mêmes
  chiffres, mêmes liens), domaine `potowai.tech`, avec `hreflang`, canonique,
  sitemap, robots, `llms.txt`, métadonnées Open Graph/Twitter et JSON-LD valide
  (`Person`, `ProfessionalService`, `WebSite`, `WebPage`, `FAQPage`).

**Choix technique (validé par le client) : Next.js.** Le client reconnaît que le
vanilla serait le plus simple, mais préfère Next.js. On conserve donc la simplicité
d'un site statique **via `output: 'export'`** : build Next.js, fichiers statiques
déployés sur `potowai.tech` (CNAME existant), aucun serveur Node à gérer.

Stack imposée :
- **Next.js App Router + TypeScript**, routing bilingue `app/[locale]/page.tsx`
  avec `generateStaticParams()` pour `en` / `fr` (`/` = EN, `/fr` = FR). Un seul
  composant de page piloté par un fichier de contenu typé garantit la symétrie.
- **CSS custom properties + CSS Modules** : les design tokens sont la source de
  vérité. Pas de Tailwind par défaut (l'échelle 8pt et les tokens suffisent), pas
  de CSS-in-JS runtime.
- **Polices** via `next/font/local` (WOFF2 self-hostés, zéro requête externe,
  `font-display: swap`, fallback ajusté).
- **Images** via `next/image` avec `images: { unoptimized: true }` dans
  `next.config.ts` (obligatoire avec `output: 'export'`) et fichiers WebP/AVIF
  pré-optimisés dans `public/` ; `priority` uniquement sur l'image LCP.
- **SEO** via la Metadata API (`alternates.canonical`, `alternates.languages`,
  `openGraph`, `twitter`) et un `<script type="application/ld+json">` dans le
  layout ; `sitemap.ts`, `robots.ts` et `llms.txt` dans `public/`.
- **Motion** : CSS d'abord ; GSAP + Lenis uniquement si le scroll-driven l'exige,
  importés dynamiquement dans des composants `'use client'` isolés. Une seule
  librairie de motion, jamais chargée sur le bundle initial.

Interdictions propres à Next.js :
- Ne pas conserver le boilerplate `create-next-app` : ni police Geist/Inter par
  défaut, ni page « Get started by editing app/page.tsx », ni grille de cartes
  « Docs / Components / Templates / Deploy ».
- Pas de composants UI génériques (shadcn non stylé, etc.) ; chaque composant est
  dessiné pour ce site.
- Pas de `'use client'` partout : le contenu reste rendu côté serveur (RSC), le
  texte n'est jamais injecté par JS.

Objectif : Lighthouse ≥90, INP <200ms, JavaScript minimal, contenu présent dans le
HTML rendu côté serveur.

---

## 3. DIRECTION ARTISTIQUE — décider AVANT d'écrire la première ligne

Trois directions synthétisées des sources. **Recommandation : A**, avec un
« moment signature » emprunté à C. Comme on part de zéro, aucun compromis avec
un existant : la direction choisie est appliquée jusqu'au bout.

**A. Éditorial / quiet luxury (recommandé).** Papier chaud hors-blanc, **une seule**
famille typographique déclinée sur toute l'ampleur (fin → display), une seule
couleur d'accent, grille 12 colonnes, images en pleine largeur, blanc généreux,
micro-interactions calmes. Références : Impronta (SOTD Awwwards/FWA/CSSDA 2025),
Apple, Urban Jürgensen. Pourquoi : le client vend de la confiance à des commerces
locaux ; la retenue est un signal de qualité.

**B. Atelier / dark-first.** Fond graphite (jamais `#000`), texte ivoire, un accent
ambre ou orange brûlé, étiquettes mono, composition asymétrique, grain très léger,
une seule scène WebGL/CSS « méritée ». Références : Studio Tyrsa, Obys, Clou.

**C. Studio / kinetic type.** Noir et blanc + un accent, display géant, titre qui
se compose au scroll, transitions de page, une seule mécanique interactive forte.
Références : Obys Agency, Active Theory, Bruno Simon. À doser : le reste du site
doit rester lisible et rapide.

Règle commune : **un seul langage visuel**. Pas de mélange A+B+C. Une seule
hiérarchie, une seule palette, une seule famille d'easing, une seule stratégie
d'élévation. C'est la cohérence — pas l'accumulation d'effets — qui fait la
différence entre un site primé et un template.

---

## 4. RÈGLES CONDENSÉES (synthèse chiffrée des 115 sources)

### 4.1 Typographie
- **Une** famille, une amplitude extrême ; hiérarchie par taille / graisse /
  tracking / casse — pas en collectionnant les polices. 2 familles max ; si 2,
  opposer clairement (serif ↔ sans, display ↔ mono), jamais deux proches.
- Échelle modulaire **1.25 (Major Third) à 1.333 (Perfect Fourth)**. Base 16px →
  16 / 20 / 25 / 31 / 39 / 49 / 61px. Éviter <1.2 (pas de saut perceptible) et
  >1.333 sauf effet éditorial assumé.
- `clamp()` fluide avec **un terme `rem` dans la valeur préférée** pour préserver
  le zoom (ex. `clamp(1.125rem, 1.0815rem + 0.2174vi, 1.25rem)`). Tester zoom 200 %.
- Corps **16–18px**, `line-height` **1.5–1.65** (unitless). Titres display
  `line-height` 1.0–1.1 ; tracking −0.02 à −0.04em ; majuscules +0.08 à +0.2em.
- Longueur de ligne `max-inline-size: 66ch` (45–75 caractères, cible 66 ;
  WCAG 1.4.8 ≤80). Ne jamais utiliser `700px` en dur.
- Polices variables : `font-optical-sizing: auto` ; `opsz` ≈ taille rendue
  (16 corps / 48–80 display). Polices self-hostées en WOFF2, `font-display: swap`.
- Titres courts : 1–5 mots. Un grand titre + petit texte = profondeur.

### 4.2 Couleur
- Palette **neutre + 1 accent**. Commencer en noir et blanc : si la hiérarchie ne
  marche pas sans couleur, la rajouter ne la sauvera pas.
- Construire en **OKLCH** (L perceptuel) : texte L<0.30 en clair / L>0.80 en
  sombre ; bouton accent L 0.55–0.65 ; chroma accent 0.08–0.14, bordures 0.01–0.03.
- Contrastes WCAG 2.2 AA : texte normal **≥4.5:1**, grand texte **≥3:1**,
  composants d'interface / focus **≥3:1**. AAA 7:1 visé pour le petit texte.
  4.499:1 échoue : ne jamais arrondir.
- Règle 60/30/10 comme point de départ ; c'est le **contraste**, pas la teinte,
  qui attire l'œil vers le CTA. Jamais de couleur seule pour porter un état.
- Focus : `outline: 2px solid` avec **≥3:1** de changement, jamais retiré ;
  `scroll-padding` pour que le focus ne soit pas masqué par un header sticky.
- Dark mode = palette explicite, pas une inversion. Fond `#121212`/`#141619`
  plutôt que `#000` ; texte ivoire plutôt que `#fff` (halation). Tokens
  background / text / icon / border séparés.
- Mode clair et sombre testés séparément ; `@media (prefers-contrast: more)`.

### 4.3 Grille, composition, espace
- Grille **12 colonnes** desktop, 4 mobile, gutters liés à l'échelle d'espacement ;
  largeur max ~1248px. Utiliser toute la canvas (éléments poussés vers les bords)
  au moins pour une section pleine largeur : c'est ce qui sépare un site
  « template » d'un site primé.
- Échelle d'espacement **4px base / multiples de 8** : 4, 8, 12, 16, 24, 32, 48,
  64, 96, 128. Aucune valeur arbitraire (pas de 23px ni 37px). Espace entre groupes
  > espace dans un groupe (Gestalt). Titre : plus d'espace au-dessus qu'en dessous.
- Rythme vertical : baseline = corps × interlignage (16×1.5 = 24px) ; tous les
  blocs tombent sur des multiples.
- **Une seule chose par écran** : un point focal (1 à 3 max). Alterner les
  proportions image / texte / couleur d'une section à l'autre — jamais
  texte-image-texte-image identique. Sections lisibles comme des « scènes ».
- Ajouter de l'air ou retirer un élément pour réparer un écran confus, jamais en rajouter.

### 4.4 Motion
- Durées : feedback **50–100ms**, hover **150–200ms**, micro **200–300ms**,
  transitions **350–600ms**, intro hero **≤1.4s** (couper à 1.5s). Entrée
  plus longue que sortie (sortie ≈ 0.6× entrée).
- Easing : `out-expo cubic-bezier(.16,1,.3,1)` pour révélations ;
  `out-quart (.25,1,.5,1)` entrées ; `in-cubic (.32,0,.67,0)` sorties ;
  `in-out-quart (.76,0,.24,1)` déplacements ; `linear` pour scrubs/boucles.
  **Une seule famille d'easing par site.**
- Stagger : caractères 0.02s / mots 0.05s / lignes & items 0.08s, étalement total
  ≤0.6s. Chevauchement des beats 60–75 %.
- Animer **uniquement** `transform`, `opacity`, `filter`, `clip-path` (tier S).
  Pas de `width`/`height`/`top`/`left`, pas de CSS variable globale animée,
  `will-change` parcimonieux. `IntersectionObserver` pour déclencher et pause
  hors écran. Cible **INP <200ms**.
- Un seul moteur de smooth scroll si besoin (Lenis + GSAP sur `gsap.ticker`,
  `autoRaf:false`, `scrub:true` — pas de `scrub:1` qui ajoute un lag). GSAP est
  gratuit depuis 2025 ; scroll CSS `animation-timeline: scroll()/view()` gère
  ~80 % des cas sans JS.
- Contenu **visible par défaut** : jamais `opacity:0` sur l'élément LCP.
- `prefers-reduced-motion` : garder le feedback, retirer le mouvement ; préférer
  `animation-duration: 1ms` à `animation:none` (casse `animationend`).
- Tendances 2026 : caméra pilotée par le scroll, texture film, typographie
  cinétique, **retenue**. Déclin : hero vidéo lourd, preloaders, scroll-jacking,
  carrousels auto, parallaxe partout, WebGL gratuit.

### 4.5 Portfolio & copywriting
- **3 études de cas documentées valent mieux que 8 superficielles**. Titre = résultat
  ou punchline, pas « Projet 1 ». Chaque projet : contexte → problème → **rôle
  explicite** → décisions & arbitrages → résultat chiffré ou honnêtement qualitatif.
- Éviter la liste générique « research → sketches → wireframes → prototype → test ».
  Pas de grille de 12 captures sans explication. Légender chaque image.
- Hero : qui / quoi / preuve en ~3 secondes. Titre <10 mots, sous-titre <25,
  **un seul CTA** principal. Pas de « Welcome ». Bouton ≥44px de haut.
- Grille projets : 2 colonnes desktop → 1 mobile ; sur tactile, révéler au tap
  (pas de hover-only). Images WebP ~80 %, jamais 3000px pour un bloc de 600px.
- À propos : point de vue / philosophie, pas un CV robotique. « Je » acceptable
  sur le site perso. Contact sans friction.
- **Vrais textes, jamais de lorem ipsum** : le faux texte masque les erreurs de
  layout et rend le feedback inutile. Écrire pour ce client, pas pour une maquette.
- Voix : écrire à UN client idéal, avec « vous / tu », partir de sa douleur, pas
  d'une liste de compétences. Si une phrase ne se dit pas à l'oral, la supprimer.
  Bannir « unleash / empower / supercharge » et leurs équivalents.
- Traduction : écrire les deux langues **naturellement**, pas une traduction mot
  pour mot. Mêmes faits, mêmes chiffres, même ton.

### 4.6 Anti-slop IA — liste d'interdictions
Noms exacts à ne jamais produire :
- Polices Inter / Roboto / Open Sans / Lato / Arial par défaut.
- Dégradé violet/indigo sur fond blanc, sphères flottantes, glow, ombres
  `0.1-opacity` généralisées, tout arrondi, fond gris clair uniforme.
- Hero centré + CTA + trois cartes à icônes identiques, section « features »
  générique, témoignages sans source, chiffres inventés.
- Mots vagues « clean / premium / modern / futuristic » sans décision concrète.
- Remplacer par : contrainte spécifique, contenu réel, composition asymétrique,
  hiérarchie assumée (H1 64px+ tracking négatif **ou** volontairement très calme),
  une seule stratégie d'élévation, des sections de hauteur variable.
- Test : « est-ce que ça pourrait être le site de n'importe qui ? » → si oui,
  recommencer.

### 4.7 Accessibilité & performance (gates non négociables)
- Lighthouse **≥90** performance / accessibilité / bonnes pratiques / SEO, mobile
  et desktop. CLS <0.1, LCP <2.5s, INP <200ms.
- Contrast checké sur **tout** (placeholder, hover, focus, disabled, texte sur image).
- Navigation clavier complète, ordre de tabulation logique, `skip link` fonctionnel,
  focus jamais masqué, `aria-label` sur les contrôles icônes seuls.
- Hiérarchie H1 → H2 → H3 respectée, un seul H1, `alt` pertinents (décoratif = `""`).
- Cibles tactiles ≥44×44px ; zoom 200 % sans perte ; reflow à 320px.
- Respecter `prefers-color-scheme`, `prefers-reduced-motion`, `forced-colors`.
- SEO : JSON-LD valide, `hreflang`, canonique, sitemap, titres/descriptions des
  deux langues, Open Graph et Twitter Card.

---

## 5. ÉQUIPE DE 5 AGENTS — ordre d'exécution

1. **Agent Direction artistique.** Lit §2–4, choisit UNE direction (A recommandée),
   produit un `DESIGN_SYSTEM.md` court : tokens, échelle de type exacte, palette
   OKLCH + hex + ratios mesurés, grille, durées/easings, famille de polices
   compatibles `next/font/local`, et 2–3 références citées avec URL. Aucun code
   encore.
2. **Agent Fondations.** Initialise un projet **Next.js App Router + TypeScript neuf**
   : `package.json`, `tsconfig.json`, `next.config.ts` (`output: 'export'`,
   `images.unoptimized: true`), `app/layout.tsx`, `app/[locale]/page.tsx` avec
   `generateStaticParams()`, `public/` (assets, `CNAME`, `llms.txt`), `sitemap.ts`,
   `robots.ts`. Écrit `styles/tokens.css` et le reset selon le design system.
   **Aucun fichier de l'ancien site n'est copié, aucun boilerplate create-next-app
   n'est conservé.**
3. **Agent Contenu & structure.** Crée `content/site.ts` : un objet de contenu typé
   EN/FR rédigé à partir du brief factuel (§2), formulations neuves, jamais celles
   de l'ancien site. Construit les composants serveur (RSC), la Metadata API
   (canonique, `hreflang`, Open Graph, Twitter) et le JSON-LD. Garantit la symétrie
   EN/FR par un seul composant de page paramétré par `locale`.
4. **Agent Composition & CSS.** Écrit `styles/globals.css` + un CSS Module par
   composant : grille, rythme, sections « scènes », états hover/focus/actif/
   disabled, responsive 320→1600px, dark mode. Une seule mécanique d'interaction
   signature. Aucun style hérité, aucun utility framework par défaut.
5. **Agent Motion & QA.** Isole le motion dans des composants `'use client'`
   (`components/motion/`) avec chargement dynamique, conforme §4.4 ; navigation et
   bascule de langue sans JS inutile. Passe de validation : `next build` + export
   statique, Lighthouse, contraste, clavier, zoom, reduced-motion, validation
   JSON-LD, relecture des faits du §2.

**Livrable final :** un site neuf complet — `DESIGN_SYSTEM.md`, `package.json`,
`next.config.ts`, `app/`, `components/`, `content/`, `styles/`, `public/`, fichiers
SEO — accompagné d'un rapport QA chiffré. Le dossier livré contient les fichiers
statiques générés, prêts à être déployés sur le CNAME existant.

**Porte de sortie :** si un seul critère du §4.7 échoue, corriger avant livraison.
Si une phrase de l'ancien site réapparaît, la réécrire. Si un fait du §2 est
modifié ou inventé, annuler.

---

## 6. SOURCES (115 consultées — synthétisées ci-dessus)

### Design général / primés (23)
- https://www.nngroup.com/articles/good-visual-design/
- https://www.shopify.com/blog/simple-website-design
- https://icons8.com/blog/articles/award-winning-website-designs/
- https://www.todaymade.com/blog/minimalist-website-design
- https://www.youtube.com/watch?v=9TUzpQujYHA
- https://www.founderjar.com/inspiration/award-winning-website-examples/
- https://www.oflox.com/blog/top-10-award-winning-websites/
- https://blog.hubspot.com/marketing/best-website-designs-list
- https://exhibita.design/motion.html
- https://www.awwwards.com/blog/Websites/
- https://www.youtube.com/watch?v=JWjDuhyXqKo
- https://codewebbarcelona.com/en/featured-web-design-impronta-light-brand-language/
- https://perspicacity.agency/examples/clou-agency-portfolio
- https://www.digitalvigyapan.blog/14-award-winning-website-designs-what-they-did-right/
- https://www.awwwards.com/blog/site_of_the_day/
- https://usability.yale.edu/ux/build/design-documentation/style-guides
- https://software-engineering-guide.github.io/en-us/topics/05-02-ui-design-and-design-systems/
- https://www.uxteam.com/key-elements-to-include-in-your-design-system/
- https://developer.chrome.com/docs/modern-web-guidance/guides/css/css
- https://design-system.w3.org/
- https://veritheme.com/docs/design-principles/
- https://github.com/MicrosoftDocs/power-platform/blob/main/power-platform/well-architected/experience-optimization/visual-design.md
- https://playground.halfaccessible.com/blog/building-a-design-system-colors-cards-components

### Typographie & grille (29)
- https://brainy.ink/paper/modular-type-scale-guide
- https://cieden.com/book/sub-atomic/typography/different-type-scale-types
- https://designshack.net/articles/typography/guide-to-responsive-typography-sizing-and-scales
- https://www.pacgie.com/guides/what-is-type-scale
- https://utopia.fyi/type/calculator
- https://www.oddbird.net/2025/02/12/fluid-type
- https://css-tricks.com/linearly-scale-font-size-with-css-clamp-based-on-the-viewport
- https://fonts.google.com/knowledge/using_type/styling_type_on_the_web_with_variable_fonts
- https://web.dev/articles/variable-fonts
- https://fonts.google.com/knowledge/glossary/optical_size_axis
- https://fonts.google.com/knowledge/using_type/understanding_measure_line_length
- https://baymard.com/research-articles/line-length-readability
- https://web.dev/learn/design/typography
- https://designsystem.digital.gov/typography
- https://fonts.google.com/knowledge/choosing_type/pairing_typefaces
- https://adobe.design/stories/leading-design/three-secrets-to-font-pairing
- https://cofonts.com/blog/font-pairing
- https://www.nngroup.com/articles/using-grids-in-interface-designs/
- https://strynal.com/blog/grid-systems-for-web
- https://ixdf.org/literature/topics/grid-systems
- https://thoughtbot.com/blog/whitespace
- https://www.blueflamingo.co.uk/white-space-in-web-design-what-it-is-and-how-to-use-it
- https://fontfyi.com/blog/vertical-rhythm-baseline-grid
- https://betterwebtype.com/rhythm-in-web-typography
- https://www.muuds.design/blog/spacing-system-for-web-design
- https://design.dev/guides/typography-web-design
- https://wildflower.getdbt.com/docs/styles/typography
- https://github.com/coroboros/research/blob/main/articles/award-winning-websites-2025-2030/award-winning-websites-2025-2030.md
- https://gozentrix.com/case-studies/what-award-winning-sites-teach-us

### Couleur & accessibilité (29)
- https://www.w3.org/TR/WCAG22/
- https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum
- https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable/Color_contrast
- https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance-minimum
- https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum
- https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/color
- https://www.boldvanta.com/design/designing-luminance-cefirst-color-systems-with-oklch-tokens-ramps-and-real-ceworld-pitfalls.html
- https://bob.fyi/oklch-colors
- https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl
- https://oklch.fyi/
- https://www.designtokens.org/TR/2025.10/color/
- https://canonical.design/blog/generating-color-palettes-for-design-systems-inspired-by-apca
- https://apps.london.gov.uk/city-data/design-system/foundations/design-tokens
- https://www.figma.com/blog/illuminating-dark-mode
- https://atlassian.design/foundations/tokens/design-tokens
- https://www.web2generators.com/blog/design-an-accessible-color-system-contrast-states-dark-mode-and-css-tokens
- https://m2.material.io/design/color/dark-theme.html
- https://developer.apple.com/design/human-interface-guidelines/dark-mode
- https://www.nngroup.com/articles/dark-mode-users-issues/
- https://dubbot.com/dubblog/2023/dark-mode-a11y.html
- https://nodefunc.com/blogs/dark-mode-design-strategies-and-accessibility
- https://madegooddesigns.com/minimalist-color-palettes
- https://designsystem.digital.gov/design-tokens/color/overview
- https://www.zoho.com/pagesense/conversion-playbook/how-to-use-color-psychology-to-increase-conversions.html
- https://cxl.com/blog/which-color-converts-the-best
- https://homepage.rs/en/blog-en/color-trends-for-2026-our-take-on-the-palettes-shaping-brands
- https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell.html
- https://lucky.graphics/learn/apca-vs-wcag-contrast-ratio-guide-2026
- https://accessibility.build/guides/apca-vs-wcag-contrast

### Motion & micro-interactions (13)
- https://github.com/owenisas/awwwards-web-design/blob/main/skills/awwwards-web-design/references/motion.md
- https://motion.dev/magazine/web-animation-performance-tier-list
- https://web.dev/articles/prefers-reduced-motion
- https://www.nngroup.com/articles/animation-duration/
- https://sothebysdigux.sothebys.com/Motion_DLS/index.html
- https://motionkit.io/blog/web-animation-trends-2026
- https://motion.dev/docs/react-transitions
- https://gsap.com/docs/v3/Plugins/ScrollTrigger
- https://focuspoint-agency.com/en/blog/motion-brand-identity-2026
- https://derkonline.com/blog/micro-interactions-that-feel-alive
- https://www.cidcreative.com/insights/cinematic-motion-micro-interactions-dynamic-branding/
- https://bonhommeparis.com/en/knowledge-center/Branding-and-Luxury/how-we-design-an-immersive-digital-experience
- https://www.manweba.com/learn/what-makes-a-digital-experience-feel-high-end

### Portfolio, copywriting & anti-slop IA (21)
- https://linkfolio.cv/blog/ux-ui-designer-portfolio-guide-2025
- https://blog.opendoorscareers.com/p/how-to-write-a-strong-case-study-for-your-portfolio-in-2025-a14b
- https://speckyboy.com/portfolio-site-design-job/
- https://consortia.com/insights/what-hiring-managers-look-for-in-a-ux-portfolio
- https://hvpandya.com/portfolio-advice
- https://thecrit.co/resources/portfolio-layout-examples
- https://launchnow.design/blog/how-to-build-a-portfolio-website-in-framer
- https://www.monet.design/blog/posts/hero-section-design-pro-tips
- https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics
- https://claude.com/resources/articles/improving-frontend-design-through-skills
- https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website
- https://norrly.io/guides/avoid-generic-ai-look
- https://blog.interfacekit.io/why-ai-generated-websites-all-look-the-same
- https://www.thecoolmoon.com/insights/best-portfolio-websites
- https://thecrit.co/resources/why-every-portfolio-looks-the-same
- https://vanschneider.com/blog/portfolio-tips/a-study-in-writing-a-compelling-portfolio-bio
- https://www.format.com/magazine/resources/photography/online-portfolio-about-page-step-by-step-guide
- https://dev.to/imtaslim/words-that-convert-how-to-write-portfolio-copy-that-feels-natural-2aj0
- https://mowgli.ai/blog/real-copy-not-lorem-ipsum
- https://inventivehq.com/blog/when-should-i-use-lorem-ipsum-placeholder-text
- https://johnsandtaylor.com/articles/why-we-love-testing-user-experience-with-real-content
