# potowai.tech — UX/UI, SEO & AI-discoverability audit

> **Résolu le 2026-12-01.** Les 10 findings ont été corrigés et redéployés
> (commit `717f297`, déploiement `7e222d7`). Lighthouse final sur la home :
> **performance 100 · accessibilité 100 · bonnes pratiques 100 · SEO 100**.

**Scope** https://potowai.tech · 11 routes · **Viewports** 1440×900 and 390×844 · **Date** 2026-11-30
**Method** `probe-core.js` + `probe-focus.js` (ux-ui-audit), Lighthouse (Chrome headless), route sweep, direct GET of static files, reading pass over the extracted visible text.
**Standard** project `DESIGN_SYSTEM.md` for visual decisions; WCAG 2.2 for accessibility findings.

## Summary

| | Count |
|---|---:|
| Critical | 0 |
| Major | 5 |
| Accessibility | 2 |
| Note | 4 |
| Working well | 7 |

Lighthouse (home): **performance 99 · accessibility 98 · best practices 100 · SEO 100**. The foundations are strong: valid structured data on every route, 11/11 routes live, no console errors, no horizontal overflow, focus ring at 7.99:1. The defects are concentrated in asset metadata, one stale AI-discoverability file, one heading-order error, one contrast failure and one inaccurate technical claim.

---

## Findings

### 01 · Major · all routes

**No favicon, touch icon or web manifest is published.**

Browsers fall back to a generic document icon on every tab and bookmark; there is also no installable web-app metadata.

```
GET /favicon.ico            → 404 (HTML 404 page, 7095 bytes)
GET /favicon.svg            → 404
GET /apple-touch-icon.png   → 404
GET /manifest.webmanifest   → 404
<link rel="icon">           → absent from <head>
```

**Fix:** add `app/icon.svg`, `app/apple-icon.png` and `app/manifest.ts` (Next.js file conventions); the static export will copy them to the root.

---

### 02 · Major · all routes

**No social preview image is declared.**

Sharing a link on LinkedIn, Slack, X or WhatsApp produces a text-only card. The site's own visual identity never travels with the URL.

```
og keys: og:title, og:description, og:url, og:site_name, og:locale, og:type
twitter keys: twitter:card, twitter:title, twitter:description
og:image                    → absent
twitter:image               → absent
```

**Fix:** add one 1200×630 image to `public/`, then set `openGraph.images` and `twitter.images` in the shared metadata base (or per route).

---

### 03 · Major · /llms.txt

**`llms.txt` is stale: it advertises 2 of the 11 live pages.**

Assistants that read `llms.txt` as the site's index will never see Pricing, FAQ, About, the three vertical pages or the three case studies — exactly the pages built for machine readability.

```
llms.txt "## Pages":
  - Home: https://potowai.tech/
  - Selected work: https://potowai.tech/work/

sitemap.xml: 11 <url> entries, all HTTP 200
llms-full.txt and /agent/index.md already list all 11
```

**Fix:** regenerate `public/llms.txt` from the same URL list as `app/sitemap.ts`; add a build check that fails when the two lists differ.

---

### 04 · Accessibility · / (desktop and mobile)

**The heading outline skips from h1 to h3.**

Screen-reader users navigating by heading hear a jump with no h2 level between; Lighthouse reports `heading-order` as 0 and accessibility lands at 98 instead of 100.

```
Lighthouse: heading-order → 0, "Heading elements are not in a sequentially-descending order"
probe-core skippedLevels: ["h1 -> h3 at \"Cafés & restaurants\""]
```

**Fix:** change the three vertical titles in `components/Site.tsx` from `<h3>` to `<h2>` (the visual size token `--fs-subtitle` stays the same).

---

### 05 · Accessibility · /work/ (desktop and mobile)

**The marquee project numbers fail AA text contrast.**

`01`, `02` and `03` in the scroll-driven name band render at 4.21:1 on `--sunken`; WCAG 2.2 SC 1.4.3 requires 4.5:1 for normal-size text. The same six nodes are flagged at both viewports.

```
text "01" / "02" / "03"
color: lab(46.7122 40.9626 52.6576)   /* --accent-deep */
background: rgb(238, 231, 219)         /* --sunken */
font-size: 13px, font-weight 600
ratio: 4.21:1    required: 4.5:1
```

**Fix:** use `--ink` for `.marqueeIndex`, or raise it to ≥18.66px bold / ≥24px so the 3:1 large-text threshold applies.

---

### 06 · Major · home

**The claim "Static HTML — no framework runtime" is not true.**

The page ships eight Next.js chunk scripts and loads a client runtime even though the HTML is pre-rendered. A technical visitor can disprove the claim in one network-panel glance, which costs credibility on an otherwise precise page.

```
head line: "STATIC HTML — NO FRAMEWORK RUNTIME"
measured: 25 requests, 453 KB transferred, 8 × /_next/static/chunks/*.js
```

**Fix:** replace with "Pre-rendered static pages" — accurate and still a real advantage. Keep the verified claims ("0 external requests", "0 trackers", "Fonts hosted here").

---

### 07 · Note · /about/, /pricing/ and all three vertical pages

**The closing CTA repeats its own heading word for word.**

The same phrase is read twice consecutively and appears twice visually, once as a large statement and once as the button.

```
/pricing/:  "Ask for a free preview" (heading) → "Ask for a free preview" (button)
/about/:    "Start a conversation" (heading)   → "Start a conversation" (button)
/cafes-restaurants/: "Ask for a preview" ×2
```

**Fix:** make the heading a statement ("Send a link, see a page") and keep the action label on the button only.

---

### 08 · Note · /faq/

**Two inline links are smaller than the 44px recommendation, but are exempt.**

`pricing page` measures 73×13 and `work page` 61×13. Both are inline links inside a sentence, so WCAG 2.2 SC 2.5.8 does not apply; they are still harder to hit on touch than the rest of the nav.

```
{ text: "pricing page", size: "73 x 13", exemptInlineLink: true }
{ text: "work page",    size: "61 x 13", exemptInlineLink: true }
```

**Fix:** leave as-is, or give them `display: inline-flex; min-height: 44px` if touch ergonomics matter more than sentence flow.

---

### 09 · Note · global navigation

**Two link names are ambiguous in a screen-reader link list.**

`FAQ` points to `/#faq` in the header and to `/faq/` in the footer — same visible name, different destinations. `Read the case study →` is repeated three times on `/work/` with three different targets.

```
duplicateNames:
  "faq" → ["/#faq", "/faq/"]
  "read the case study →" → ["/work/atelier-fiolleau/", "/work/manuela-edom/", "/work/listings-tool/"]
```

**Fix:** `aria-label="FAQ on this page"` for the header anchor and `aria-label="Read the Atelier Fiolleau case study"` etc. for the three cards.

---

### 10 · Note · home, /work/, /faq/

**A few targets meet the 24px minimum but not the 44px recommendation.**

The three vertical title links are 24px tall (widths 166–221px) and the nav item `FAQ` is 30×44. These pass SC 2.5.8 (24×24) but sit below the site's own ≥44px rule.

```
"Cafés & restaurants" 187x24 · "Motels & holiday parks" 221x24 · "Trades & services" 166x24 · "FAQ" 30x44
```

**Fix:** add `min-height: 44px` to `.verticalTitle a` and a little more horizontal padding to `.navLink`.

---

## What works

- **Lighthouse home:** performance 99, accessibility 98, best practices 100, SEO 100. FCP 324–1124 ms across the live routes; 24–26 requests; 453–553 KB transferred.
- **Routes:** 11 internal links swept with GET — every one returns 200. All 11 sitemap URLs return 200; canonical is present and correct on all 11 pages.
- **Structured data:** valid JSON-LD on every route; `Person`, `ProfessionalService`, `WebSite`, `WebPage`, `FAQPage` on the homepage; `AboutPage`, `OfferCatalog`, `Service`+`FAQPage`, `CreativeWork`+`BreadcrumbList` and a standalone `FAQPage` on the dedicated routes.
- **Contrast:** 100% of text nodes parsed and measured despite OKLCH tokens (`unparseable: 0`); zero failures on 10 of 11 routes, with `/work/` the sole exception (finding 05).
- **Focus:** after a real Tab keypress the indicator is `2px solid`, `outline-offset: 4px`, **7.99:1** against `rgb(247,243,235)` — passes SC 1.4.11 (≥3:1) and the 2px guidance in SC 2.4.13.
- **Layout:** no horizontal document overflow at 1440 or 390; zero console/page errors on all 16 probe runs. The overflowing ticker nodes are intentional and clipped by `overflow-x: clip`.
- **Files:** `robots.txt` valid (`Allow: /`, `Host`, `Sitemap`), `llms-full.txt` 6,210 bytes and `/agent/index.md` 5,513 bytes, both serving 200 with correct content types.
- **Content:** no placeholder copy or invented metrics found; the 36 Google reviews are explicitly attributed to the former repair activity; the AEO answer card is labelled "illustrative example, not a ranking claim"; no promise of a Google position or an AI citation anywhere.

## Where to start

Ordered by impact ÷ effort:

1. **04** — change three `<h3>` to `<h2>` (one-line fix, restores Lighthouse accessibility to 100).
2. **05** — one CSS colour change on `.marqueeIndex` (clears all six WCAG 1.4.3 failures).
3. **03** — regenerate `llms.txt` from the sitemap (highest GEO payoff for ten minutes of work).
4. **01** — add `icon.svg`, `apple-icon.png`, `manifest.ts`.
5. **02** — add one OG/Twitter image and metadata.
6. **06** — rewrite one misleading label.
7. **07–10** — copy and naming polish, then re-run the probes.

## Limits

`llms.txt`, `llms-full.txt`, `robots.txt` and the JSON-LD were read as served text and structurally validated; their actual influence on third-party assistants cannot be measured from here. Lighthouse was run on the homepage only; the other routes were measured with `probe-core.js` at two viewports. No sign-in or form flow exists on this site, so no credentialed path was audited.
