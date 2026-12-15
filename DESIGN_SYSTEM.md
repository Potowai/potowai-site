# DESIGN SYSTEM — Éditorial / Quiet luxury

> **Source de vérité** pour `styles/tokens.css` et tous les CSS Modules. Direction **A** verrouillée : une seule famille typographique, une seule palette neutre + un accent, une seule courbe d'easing, une seule mécanique de motion. Tabula rasa : aucun token, texte ou motif de l'ancien site n'est repris.

---

## 1. Intention et références

**Intention.** Un portfolio qui respire la confiance : papier chaud hors-blanc, encre quasi noire, un seul orange brûlé réservé à l'accent. La retenue est ici un signal de qualité — le client vend de la fiabilité à des commerces locaux, pas de la nouveauté. Une seule voix, une seule hiérarchie, beaucoup d'air. Chaque écran a **un** point focal.

**Références citées :**
- **Impronta** — langage de marque « light », SOTD Awwwards / FWA / CSSDA 2025 : la retenue comme sophistication. https://codewebbarcelona.com/en/featured-web-design-impronta-light-brand-language/
- **Apple** — hiérarchie typographique immense, blanc généré, micro-interactions calmes, une seule idée par écran. https://www.apple.com/
- **Urban Jürgensen** (via Oflox, top sites primés) — luxe éditorial, papier chaud, une seule famille déclinée sur toute l'ampleur. https://www.oflox.com/blog/top-10-award-winning-websites/

**Traduction pour ce site** : des sections « scènes » de hauteur variable, une composition asymétrique (jamais texte-image-texte-image), des images pleine largeur, et une seule mécanique de révélation au scroll.

---

## 2. Tokens de couleur

Toutes les valeurs sont **OKLCH** (L perceptuel) avec leur équivalent hex de repli. Les ratios sont mesurés sur `paper` (ou sur `accent` pour `on-accent`). Ne jamais arrondir un ratio : 4.499:1 échoue.

### Mode clair — `:root`

| Token | OKLCH | Hex | Contraste mesuré | Rôle |
|---|---|---|---|---|
| `--paper` | `oklch(0.965 0.012 85)` | `#f7f3eb` | — | fond de page |
| `--surface` | `oklch(0.992 0.004 85)` | `#fefcf9` | — | cartes, panneaux, champs |
| `--sunken` | `oklch(0.93 0.018 80)` | `#eee7db` | — | blocs enfoncés, survols de zone |
| `--ink` | `oklch(0.25 0.02 55)` | `#291f18` | **14.51:1** | titres, corps |
| `--ink-soft` | `oklch(0.47 0.018 55)` | `#635851` | **6.20:1** | sous-titres, texte secondaire |
| `--ink-faint` | `oklch(0.52 0.016 55)` | `#716760` | **5.00:1** | légendes, labels, métadonnées |
| `--rule` | `oklch(0.83 0.02 80)` | `#cec6b9` | — | **décoration seulement** (filets, séparateurs) |
| `--accent` | `oklch(0.55 0.15 45)` | `#b64e10` | **4.67:1** | CTA, liens actifs, accent du hero |
| `--accent-deep` | `oklch(0.42 0.12 45)` | `#803200` | **8.04:1** | hover/focus du texte d'accent |
| `--on-accent` | `oklch(0.98 0.005 85)` | `#faf8f5` | **4.87:1** sur accent | texte sur fond accent |

### Mode sombre — `@media (prefers-color-scheme: dark)`

Palette explicite, **pas** une inversion. Fond jamais `#000`, texte jamais `#fff`.

| Token | OKLCH | Hex | Contraste mesuré | Rôle |
|---|---|---|---|---|
| `--paper` | `oklch(0.19 0.015 70)` | `#18130c` | — | fond de page |
| `--surface` | `oklch(0.24 0.015 70)` | `#241e18` | — | cartes, panneaux, champs |
| `--sunken` | `oklch(0.15 0.012 70)` | `#0e0a06` | — | blocs enfoncés |
| `--ink` | `oklch(0.94 0.012 85)` | `#efebe2` | **15.50:1** | titres, corps |
| `--ink-soft` | `oklch(0.75 0.015 85)` | `#b2ada3` | **8.31:1** | sous-titres, texte secondaire |
| `--ink-faint` | `oklch(0.68 0.015 85)` | `#9c988e` | **6.42:1** | légendes, labels |
| `--rule` | `oklch(0.4 0.015 70)` | `#4d463f` | — | **décoration seulement** |
| `--accent` | `oklch(0.78 0.13 55)` | `#f7a062` | **8.92:1** | CTA, liens, accent |
| `--accent-deep` | `oklch(0.86 0.11 55)` | `#ffbe8a` | plus clair que `--accent` | texte d'accent sur fond sombre |
| `--on-accent` | `oklch(0.19 0.015 70)` | `#18130c` | **8.92:1** sur accent | texte sur fond accent |

**Règles d'emploi.** Règle 60/30/10 : neutres dominants, accent ≤10 % de la surface visible. L'accent porte le CTA et **jamais** un état à lui seul (toujours doublé d'un changement de forme, de soulignement ou de `aria-*`). `--rule` ne porte jamais de texte. `--ink-faint` reste ≥5:1 dans les deux modes. Prévoir `@media (prefers-contrast: more)` : remplacer `rule` par `ink-faint` et passer les filets à 2px.

---

## 3. Échelle typographique

### Une seule famille

**Newsreader variable**, self-hostée, via `next/font/local` :
- `public/fonts/newsreader-latin-var.woff2` → `style: 'normal'`, `weight: '200 800'`
- `public/fonts/newsreader-italic-latin-var.woff2` → `style: 'italic'`, `weight: '200 800'`
- axes : `wght` 200–800, `opsz` 6–72 ; `font-optical-sizing: auto` ; `font-display: swap` ; variable CSS `--font-newsreader`.
- Repli : `'Times New Roman', Georgia, serif` (ajuster `size-adjust` si le CLS le demande).
- **Interdit** : seconde famille, mono, police système, tout fallback Inter/Roboto/Arial.

`1rem = 16px` (root inchangé). Le corps est fixé à `1.125rem` (18px) desktop / `1.0625rem` (17px) mobile.

### Échelle modulaire

UI : ratio **1.25** sur base 16px → `12.8 / 16 / 20 / 25 / 31.25 / 39.06 / 48.83px` (soit `0.8 / 1 / 1.25 / 1.563 / 1.953 / 2.441 / 3.052rem`). Display : ratio **1.333** → `16 / 21.33 / 28.43 / 37.89 / 50.49 / 67.30px`. Les deux rôles display ci-dessous **remplacent** l'échelle calculée par des `clamp()` exacts.

| Rôle | Token | Valeur exacte | Interligne | Tracking | Casse / style |
|---|---|---|---|---|---|
| Hero (H1) | `--fs-hero` | `clamp(3.25rem, 2.4rem + 4.2vw, 6.5rem)` | `0.96` | `-0.03em` | normal ; **italique réservé à un seul mot d'accent** |
| Titre de section (H2) | `--fs-section` | `clamp(2rem, 1.6rem + 2vw, 3.5rem)` | `1.05` | `-0.02em` | normal |
| Sous-titre (H3) | `--fs-subtitle` | `1.5rem` | `1.2` | `-0.01em` | normal |
| Corps | `--fs-body` | `1.125rem` / `1.0625rem` mobile | `1.6` | `0` | normal |
| Label, petit texte | `--fs-label` | `0.8125rem` (13px) | `1.4` | `0.16em` | `text-transform: uppercase` |
| Légende d'image | `--fs-caption` | `0.8125rem` (13px) | `1.4` | `0` | casse normale, `--ink-faint` |

**Contraintes.** `max-inline-size: 62ch` sur tout le texte de lecture (jamais `700px` en dur). `font-optical-sizing: auto` ; viser `opsz ≈ 16` pour le corps et `48–80` pour le hero. L'italique n'apparaît **que** dans l'accent du hero et les citations — nulle part ailleurs. Un seul H1 par page ; titres de 1 à 5 mots ; pas de « Welcome ». Petits textes : chiffres en chiffres arabes, pas de lettrage sur les accents graves.

---

## 4. Grille et espacement

**Échelle unique** : `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128px`. Aucune valeur arbitraire (pas de 23px ni 37px). Exposée en tokens `--space-1` … `--space-10`.

- **Rythme vertical** : unité de baseline **24px**. Les marges/paddings de blocs sont des multiples de 24 (24 / 48 / 96 / 128). L'interlignage du corps est `1.6` (28.8px à 18px) : on aligne les **blocs** sur la baseline, pas les lignes individuelles.
- **Grille** : 12 colonnes desktop, 4 colonnes mobile ; `max-width: 1248px` ; gutter `24px` → `48px` en montant en largeur. Container :
  `width: min(100% - 2 * var(--gutter), 1248px); margin-inline: auto;`
- **Sections** : padding-block `96px` → `160px` (étapes : 96 / 128 / 160), jamais deux sections consécutives de même hauteur.
- **Gestalt** : espace entre groupes > espace dans un groupe. Titre : plus d'espace **au-dessus** qu'en dessous (`margin-block: 96px 24px`).
- **Pleine canvas** : au moins une section casse le container (image ou bandeau à `100vw`, texte rampant dans la grille) — c'est ce qui distingue la composition primée du template.
- **Responsive** : 320 → 1600px ; reflow à 320px sans débordement ; zoom 200 % sans perte ; `scroll-padding-top` pour que le focus ne soit jamais masqué.

---

## 5. Motion et états

### Durées et easing

| Durée | Valeur | Usage |
|---|---|---|
| `--dur-feedback` | `100ms` | pressed, changement d'état immédiat |
| `--dur-hover` | `180ms` | survol, soulignement |
| `--dur-transition` | `320ms` | changements de thème, de panneau |
| `--dur-reveal` | `600ms` | révélation éditoriale des sections |
| `--dur-hero` | `≤1200ms` | entrée du hero en cascade |

Easing **unique** : `--ease: cubic-bezier(.16, 1, .3, 1)` (out-expo). Sortie = **0.6 ×** la durée d'entrée. Stagger **80ms** par mot, étalement total **≤600ms** (8 mots max avant saturation). Ne animer que `transform`, `opacity`, `clip-path`. Jamais `width`, `height`, `top`, `left`, ni variable globale animée ; `will-change` parcimonieux.

### Moment signature (le seul)

1. **Entrée du hero** : mots révélés en cascade (`translateY(0.4em)` + `opacity`), 80ms de décalage, budget total 1200ms. Le CSS de base **ne pose jamais** `opacity: 0` : état initial `opacity: 1`, et l'état « masqué » n'existe que dans les keyframes. Sans animation (JS off, reduced-motion), le hero est donc intégralement visible.
2. **Révélation éditoriale au scroll** : `animation-timeline: view()` avec `animation-range: entry 0% cover 30%` ; `clip-path: inset(0 0 100% 0) → inset(0 0 0 0)`, `translateY(24px) → 0`, `opacity: 0 → 1`). L'état de départ vit **uniquement dans `@keyframes`**, jamais dans le CSS de base ; repli statique via `@supports not (animation-timeline: view())`.

**Interdit** : scroll-jacking, parallaxe, WebGL décoratif, carrousel auto, preloader, vidéo hero lourde, scrub lag.

### États

| État | Comportement |
|---|---|
| Repos | `opacity: 1`, `transform: none`, soulignement fin `1px --rule` |
| Hover | `180ms` : couleur `--ink → --accent-deep`, soulignement passe en `--accent` ; **aucune ombre, aucun lift** |
| Focus-visible | `outline: 2px solid var(--accent-deep)` ; `outline-offset: 4px` ; jamais retiré ; feedback à `100ms` |
| Actif / pressed | `transform: scale(0.99)`, `opacity: 0.8`, `100ms` |
| Disabled | `opacity: 0.5`, `pointer-events: none`, `aria-disabled="true"`, aucun hover |
| CTA | fond `--accent`, texte `--on-accent`, hauteur **≥44px**, cible tactile **≥44×44px** |

`@media (prefers-reduced-motion: reduce)` : garder le feedback (100ms) et les changements de couleur, supprimer le mouvement — préférer `animation-duration: 1ms` à `animation: none` (qui casse `animationend`). Cibles : **LCP <2.5s, CLS <0.1, INP <200ms, Lighthouse ≥90**.

---

## 6. Règles d'usage et interdictions anti-slop

**À faire.** Contraintes spécifiques, contenu réel du brief (faits, chiffres, avis sourcés), composition asymétrique, une seule stratégie d'élévation (aucune ombre portée décorative), sections de hauteur variable, vrais textes EN/FR naturels et symétriques. Voix : écrire à un commerçant idéal, avec « vous », partir de sa douleur. Toute phrase qui ne se dit pas à l'oral est supprimée.

**Interdictions formelles :**
- Polices Inter / Roboto / Open Sans / Lato / Arial ; seconde famille ; mono décoratif.
- Dégradé violet/indigo, sphères flottantes, glow, ombres `0.1-opacity` généralisées, tout arrondi, fond gris uniforme.
- Hero centré + CTA + trois cartes à icônes identiques ; section « features » générique ; témoignages sans source ; chiffres inventés ; « unleash / empower / supercharge » et équivalents.
- Mots vagues « clean / premium / modern / futuristic » sans décision chiffrée derrière.
- Métaphores visuelles de l'ancien site : ticket, dossier, tampon, registre, docket, ledger.
- Caractères spéciaux unicode fantaisistes, emoji comme icônes, barres de progression décoratives.

**Test final** : « est-ce que ça pourrait être le site de n'importe qui ? » → si oui, recommencer. Un seul langage visuel : A uniquement, sans greffon B ni C.

---

## 7. Polish avant publication (17 règles, appliquées le 2026-12-15)

1. **Moins de lignes d'alignement** : pas de grille de fond, pas de filet redondant ; l'espace sépare avant le trait.
2. **Meta + image de preview** : chaque page porte title, description, canonical, OpenGraph et Twitter, image 1200×630 avec dimensions et alt.
3. **24 fps ou plus** : aucun fond flouté ni couche fixe animée ; seules `transform` et `opacity` s'animent.
4. **Nuances de la même teinte** : toute la palette vit dans la famille chaude 45–85 (OKLCH), aucun noir pur décoratif.
5. **Boutons sur une ligne** : libellé en `nowrap`, jamais coupé en deux.
6. **Dégradés adoucis** : arrêts multiples de la même teinte, jamais de transition nette entre deux couleurs.
7. **Zéro barré** : `slashed-zero` + chiffres tabulaires sur prix, index et chiffres clés.
8. **Fondus en groupe** : les éléments qui se chevauchent se révèlent ensemble, sans cascade élément par élément.
9. **Surlignage qui déborde** : le highlight dépasse légèrement le texte des deux côtés.
10. **Design system d'abord** : tokens uniquement, aucune couleur en dur dans les modules.
11. **Anneau de focus conservé** : visible au clavier sur tout élément interactif, jamais retiré.
12. **Rien ne défile latéralement** : `overflow-x: clip` sur html et body, bandes cinétiques clipsées par leur hôte.
13. **Pas de petit texte fin** : minimum 14px et graisse 500+ pour labels et légendes.
14. **Urgence dans les mots** : verbes d'action directs (« Send your link », « See your free preview »), sans fausse rareté ni deadline inventée.
15. **Plein écran en svh** : `100svh` pour les écrans pleins, pas `vh` ni `dvh`.
16. **Ombres teintées** : l'ombre prend la teinte de l'encre chaude (`--shadow-tint`), jamais du noir neutre.
17. **Guillemets suspendus** : le guillemet ouvrant vit hors du bloc, chaque ligne de citation démarre sur le même bord.
