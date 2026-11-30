# Analyse concurrentielle — 100 sites

Méthode : 5 agents spécialisés, 20 sites chacun (100 URLs distinctes), recherche + lecture du contenu publié. Les champs « motion/mobile » sont des signaux décelables dans le HTML pour une partie des sites ; aucun résultat visuel n'a été inventé. Date : 30 novembre 2026.

## Périmètre (5 niches)

| Agent | Niche | Sites |
|---|---|---:|
| A | Freelances NZ — sites vitrines PME, trades, accommodation | 20 |
| B | Freelances/micro-agences FR — sites vitrines artisans/commerces | 20 |
| C | Portfolios personnels de designers/développeurs primés | 20 |
| D | Offres « one-page / website-in-a-day » UK, IE, AU, CA, US | 20 |
| E | SEO local + AEO/GEO — être trouvé sur Google et dans les IA | 20 |

## Patterns dominants (comptes cumulés)

1. **Interlocuteur unique, pas d'agence** — 20/20 FR, 19/20 NZ, 20/20 offres packagées. Déjà sur le site.
2. **Prix fixe affiché** — 16/20 NZ, 16/20 FR, 19/20 packagés. Déjà affiché : NZ$1,725 TTC.
3. **CTA d'acquisition, pas checkout** — 20/20 packagés. Le meilleur format est « Get my free preview » (aisites.ie, ulimby.ca) avec livraison de la vraie page sous 48 h sur WhatsApp.
4. **Preuve sourcée et datée** — 17/20 NZ, 18/20 FR, 14/20 AEO. Les sites crédibles publient avis liés, relevés datés, mesures brutes ; pas d'adjectifs seuls.
5. **Propriété du site rendue concrète** — handover sheet Code / Domaine / Hébergement / Mots de passe (catalysthub.com.au), conditions de sortie publiées (webengineer.ie).
6. **Inversion du risque** — 9/20 seulement proposent « voir avant de payer » / garantie / paiement par jalons : c'est l'espace de différenciation.
7. **AEO/GEO rendu tangible** — 14/20 : question → réponse citant la source, grille de quartier, avant/après étiqueté, protocole reproductible. Le discours seul ne convainc pas.
8. **Verticalisation** — pages « café / motel / trade » au même prix (weweb.co.nz, benmatherdigital.com), chacune avec un chemin utilisateur distinct.
9. **Animations au scroll efficaces** — scènes en chapitres avec scroll-snap, panneaux collants, ticker/stagger de mots, révélation `clip-path` + `scale` (andreizagainov.com, pivenilya.com, prichard.hu, animaticss.com).
10. **Captures mobile à côté du desktop** — 20/20 NZ : la preuve mobile est un argument de vente, pas une mention.

## Ce qui a été implémenté

- **CTA principal « Get a free preview »** : lien WhatsApp pré-rempli (message avec le lien du commerce), remplace « See the work ». Le secondary CTA mène à `/work/`. (`content/site.ts`, `components/Site.tsx`)
- **Preuves mesurées** : bandeau « 0 external requests · 0 trackers · Static HTML · Fonts hosted here » — vérifié sur la page réellement servie (19 requêtes, 0 externe). (`content/site.ts`, `components/Site.tsx`)
- **Trois verticales** (cafés & restaurants / motels & holiday parks / trades & services) avec le chemin utilisateur propre à chacune, sous forme de bande cinétique pilotée par `scroll(root)` + grille éditoriale. (`components/Site.tsx`, `Site.module.css`)
- **Carte de réponse AEO** : question → réponse → source → mise en garde, explicitement étiquetée « illustrative example — not a ranking claim ». Aucune garantie de classement ni de citation. (`components/Site.tsx`)
- **Bloc « Yours from day one »** : Code / Domain / Hosting / Passwords + « no exit fee, no lock-in ». (`components/Site.tsx`)
- **Animations au scroll renforcées** : barre de progression `scroll(root)`, ticker cinétique, révélations en cascade des listes, zoom léger de l'image hero, scènes collantes et `clip-path` sur `/work/`. Tout avec repli statique et `prefers-reduced-motion`.
- **Suppression du FR et du bouton de langue** ; site anglais uniquement ; Work sorti de la home vers `/work/`.

## Délibérément écarté

- Prix barrés permanents et « 50 % sitewide » (logodesignireland.ie, webengineer.ie) : signal de confiance négatif.
- Chiffres d'autorité invérifiables (« 354K+ web designed », « SEO readiness 92/100 ») et promesses de classement/citation.
- Pages « service × ville » dupliquées : le marché les empile, mais les sources sérieuses (Wander Labs, Les Nicheurs) préviennent qu'elles dégradent la qualité perçue.
- Gates « Click to enter », scènes WebGPU lourdes et CTA masqué : contraires à l'accessibilité et à la conversion sur mobile.
- Fausses captures mobiles : nous n'avons que deux vraies captures desktop ; aucune n'a été fabriquée.

## Limite

La majorité des sites a été lue en texte (webfetch) : les observations d'animation et de rendu mobile sont des indices explicites du markup, pas des tests navigateur. Les patterns retenus sont ceux qui reviennent avec le plus de cohérence entre les 5 niches.
