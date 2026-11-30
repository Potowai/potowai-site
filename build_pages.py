"""Génère les pages statiques EN (racine) et FR (/fr/) du portfolio.

Tout le texte est dans le HTML : aucun contenu n'est injecté par JS.
Le JS ne gère que les animations, le compteur et le routage/bascule de langue.
"""

import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))

P = {
    "en": {
        "path": "", "locale": "en", "og_locale": "en_NZ", "alt_locale": "fr_FR",
        "alt_url": "https://potowai.tech/fr/", "alt_label": "Français",
        "title": "Alexis Fiolleau — Websites for local businesses, built to be found",
        "desc": "Bespoke one-page websites for local businesses: structured for Google and AI assistants, mobile-fast, and maintained over time. Real projects, real reviews.",
        "ogtitle": "Alexis Fiolleau — Bespoke websites for local businesses",
        "skip": "Skip to content", "nav": "Main navigation",
        "navWork": "Work", "navProof": "Proof", "navOffer": "Approach", "navFaq": "FAQ", "navContact": "Contact",
        "whatsapp": "WhatsApp ↗",
        "eyebrow": "WEB DESIGN · REMOTE · NANTES / NEW ZEALAND",
        "h1": 'Websites that make <em>local businesses findable.</em>',
        "lede": "I build bespoke one-page sites for local businesses — cafés, motels, holiday parks, trades. Not a template: a clear, phone-fast page, structured so Google and AI assistants can understand what you do, with someone still behind it to keep it updated.",
        "offer": '<strong>I build the site first. If you don\'t like it, it costs you nothing.</strong>',
        "cta1": "Get a free preview", "cta2": "See the work",
        "price": "From <strong>NZ$1,500 + GST</strong> (NZ$1,725 incl. GST) · upkeep NZ$50–100/month",
        "stats": [
            ("5", "years in computer repair before designing sites"),
            ("36", "Google reviews for my former repair business"),
            ("5", "languages on Manuela Edom's site"),
        ],
        "statsLabel": "Key figures",
        "kWork": "01 — Selected work", "hWork": "Real sites. Live on the web.",
        "p1tag": "Showcase site · Nantes · 2026",
        "p1": "A five-page showcase site for a web-design business: clear offers, a four-step process, guides and client reviews. Unique design, responsive, SEO from the first line of code, hosting and HTTPS included.",
        "p2tag": "Showcase site · Nantes · 2026",
        "p2": "A calm, clear presence for a multidisciplinary practice: the approach, reasons to consult, sessions and fees, FAQs and online booking. Five site languages: French, English, Spanish, Romanian and Arabic.",
        "p3tag": "Personal tool · 2026",
        "p3": "A small filtering app for Vinted and Le Bon Coin listings: instant search, filters by status, platform, brand and capacity, mark-as-seen and progress tracking. A phone-first interface.",
        "alt1": "Screenshot of the Atelier Fiolleau website", "alt2": "Screenshot of Manuela Edom's psychomotricienne website",
        "view1": "View Atelier Fiolleau ↗", "view2": "View Manuela Edom site ↗",
        "kProof": "02 — Proof", "hProof": "What people said.",
        "proofIntro": 'Reviews from my former computer-repair business, <strong>Atelier Fiolleau — Réparation Informatique</strong>, in Nantes. The French wording is the original published text; the English versions are translations. <a href="https://share.google/6mTKR8mZiR7SISvaP" target="_blank" rel="noopener">See the Google listing ↗</a>',
        "rating": "36 Google reviews · Nantes · repair business",
        "ratingLabel": "5 out of 5 stars",
        "quotes": [
            ("« Thank you so much for getting my computer back into shape. I had it back quickly, with clear advice to stop the problem coming back. »", "Claire D. · Google · translated"),
            ("« Fast and serious work on an old laptop that was tricky to open. The cleaning was done properly and the follow-up was very professional. »", "Nicolas D. · Google · translated"),
            ("« I contacted him to clean my PS5. He did it in a few hours. A friendly, professional person. Thank you again. 😁 »", "L. · Google · translated"),
            ("« Laptop screen replaced very quickly. Efficient work, patient explanations and pleasant contact. I recommend without hesitation. »", "M. B. · Google · translated"),
            ("« My gaming laptop was dying, but Alexis saved it. Really good listening before, during and after, at a fair price. »", "Benjamin L. · Google · translated"),
            ("« Very responsive, skilled and attentive. The advice was useful and easy to apply. »", "Françoise L. · Google · translated"),
        ],
        "disclaimer": 'These reviews are about the former computer-repair activity, not about web design. The French text is reproduced from <a href="https://atelier-fiolleau.fr/" target="_blank" rel="noopener">atelier-fiolleau.fr ↗</a> and the Google listing; English versions are translations.',
        "kOffer": "03 — Approach", "hOffer": "A good site. And one that stays alive.",
        "steps": [
            ("Talk", "We discuss your business and your customers over WhatsApp, email or video. You don't need to prepare anything."),
            ("Build", "One page in your colours, with your words and photos. Bespoke design, mobile first."),
            ("Be found", "Clear structure, <code>LocalBusiness</code> data, fast loading and visible opening hours: Google and AI assistants can understand your business."),
            ("Maintain", "I stay on for updates — photos, offers, hours — without an agency or a support ticket."),
        ],
        "offerLine": 'Bespoke showcase site: <strong>from NZ$1,500 + GST</strong>. Light upkeep NZ$50–100/month. <a href="#contact">Ask for a quote ↗</a>',
        "kFaq": "04 — Questions", "hFaq": "Before you decide.",
        "faq": [
            ("What is included?", "A bespoke one-page site in your colours: structure for search engines and AI assistants, a contact or booking path, mobile-first design, hosting and HTTPS. The exact scope is confirmed in writing before I start."),
            ("How long does it take?", "It depends on the content and the integrations. Tell me your deadline and I'll confirm a realistic timeline before any work begins."),
            ("Who owns the domain and the site?", "We agree ownership and access in writing before the build. You should never be locked out of your own business's web presence."),
            ("What happens when you leave New Zealand?", "The site is yours. I can keep maintaining it remotely from wherever I am, or hand over full access — your choice."),
            ("Do I need to prepare anything?", "No. A business name, a few photos and a sentence about what the site should do is enough to start."),
        ],
        "kContact": "05 — Contact", "hContact": "Let's build yours.",
        "contactLede": "French, based in Nantes, currently travelling New Zealand in our campervan on a working holiday visa. I work remotely with businesses in New Zealand and France — same human contact, no agency middleman.",
        "ctWhatsapp": "WhatsApp", "ctEmail": "Email", "ctLinkedin": "LinkedIn", "ctOld": "Former repair activity",
        "footerTag": "Alexis Fiolleau · Bespoke websites",
        "waText": "Hi Alexis, I'd like a free preview of a website for my business. Here is my business name and address: ",
    },
    "fr": {
        "path": "fr", "locale": "fr", "og_locale": "fr_FR", "alt_locale": "en_NZ",
        "alt_url": "https://potowai.tech/", "alt_label": "English",
        "title": "Alexis Fiolleau — Sites web pour commerces locaux, conçus pour être trouvés",
        "desc": "Sites vitrines sur mesure pour commerces locaux : structurés pour Google et les assistants IA, rapides sur mobile, et suivis dans le temps. Projets et avis réels.",
        "ogtitle": "Alexis Fiolleau — Sites web sur mesure pour commerces locaux",
        "skip": "Aller au contenu", "nav": "Navigation principale",
        "navWork": "Projets", "navProof": "Avis", "navOffer": "Méthode", "navFaq": "Questions", "navContact": "Contact",
        "whatsapp": "WhatsApp ↗",
        "eyebrow": "CRÉATION DE SITES WEB · À DISTANCE · NANTES / NOUVELLE-ZÉLANDE",
        "h1": 'Des sites qui rendent <em>les commerces locaux faciles à trouver.</em>',
        "lede": "Je conçois des sites vitrines sur mesure pour les commerces locaux — cafés, motels, holiday parks, artisans. Pas un template : une page claire, rapide sur mobile, structurée pour que Google et les assistants IA comprennent votre activité, avec quelqu'un qui reste derrière pour la mettre à jour.",
        "offer": "<strong>Je construis le site d'abord. S'il ne vous plaît pas, ça ne vous coûte rien.</strong>",
        "cta1": "Recevoir un aperçu gratuit", "cta2": "Voir les projets",
        "price": "À partir de <strong>1 500 $ NZ + GST</strong> (1 725 $ NZ TTC) · suivi 50–100 $ NZ/mois",
        "stats": [
            ("5", "ans de réparation informatique avant la création de sites"),
            ("36", "avis Google pour mon ancienne activité de réparation"),
            ("5", "langues sur le site de Manuela Edom"),
        ],
        "statsLabel": "Chiffres clés",
        "kWork": "01 — Réalisations", "hWork": "Des projets réels, en ligne.",
        "p1tag": "Site vitrine · Nantes · 2026",
        "p1": "Un site vitrine de cinq pages pour une activité de création de sites : offres lisibles, parcours en quatre étapes, guides et avis clients. Design unique, responsive, SEO dès la première ligne, hébergement et HTTPS inclus.",
        "p2tag": "Site vitrine · Nantes · 2026",
        "p2": "Une présence claire et apaisante pour un cabinet pluridisciplinaire : la pratique, les motifs de consultation, séances et tarifs, questions fréquentes et prise de rendez-vous. Cinq langues de site : français, anglais, espagnol, roumain et arabe.",
        "p3tag": "Outil personnel · 2026",
        "p3": "Une petite application de tri d'annonces Vinted et Le Bon Coin : recherche instantanée, filtres par statut, plateforme, marque et litrage, marquage « vu » et suivi de progression. Interface pensée pour le téléphone.",
        "alt1": "Capture du site Atelier Fiolleau", "alt2": "Capture du site de Manuela Edom, psychomotricienne",
        "view1": "Voir Atelier Fiolleau ↗", "view2": "Voir le site de Manuela Edom ↗",
        "kProof": "02 — Preuves", "hProof": "Ce qu'ont dit les clients.",
        "proofIntro": 'Avis de mon ancienne activité de réparation informatique, <strong>Atelier Fiolleau — Réparation Informatique</strong>, à Nantes. Les textes français sont ceux publiés à l\'origine ; les versions anglaises sont des traductions. <a href="https://share.google/6mTKR8mZiR7SISvaP" target="_blank" rel="noopener">Voir la fiche Google ↗</a>',
        "rating": "36 avis Google · Nantes · activité de réparation",
        "ratingLabel": "5 étoiles sur 5",
        "quotes": [
            ("« Un grand merci pour la remise en état de mon ordinateur. Je suis très contente de l'avoir retrouvé rapidement, avec des conseils clairs pour éviter que le problème revienne. »", "Claire D. · Google"),
            ("« Service rapide et sérieux sur un ancien PC portable compliqué à démonter. Le nettoyage a été fait proprement et le suivi était très professionnel. »", "Nicolas D. · Google"),
            ("« Je l'ai contacté pour un nettoyage de ma ps5, Il me l'a fait en quelques heures. Une personne sympa et professionnelle. Merci encore. 😁 »", "L. · Google"),
            ("« Écran d'ordinateur portable remplacé très rapidement. Intervention efficace, explications patientes et contact agréable. Je recommande sans hésiter. »", "M. B. · Google"),
            ("« Mon ordinateur portable Asus rog était en train de mourir mais Alexis l'a sauvé… »", "Benjamin L. · Google"),
            ("« Très réactif, compétent et à l'écoute. Les conseils donnés étaient utiles et faciles à appliquer. »", "Françoise L. · Google"),
        ],
        "disclaimer": 'Ces avis concernent l\'ancienne activité de réparation informatique, pas la création de sites. Les textes français sont repris de <a href="https://atelier-fiolleau.fr/" target="_blank" rel="noopener">atelier-fiolleau.fr ↗</a> et de la fiche Google ; les versions anglaises sont des traductions.',
        "kOffer": "03 — Méthode", "hOffer": "Un site bien fait, et qui reste vivant.",
        "steps": [
            ("Échanger", "On parle de votre activité et de vos clients par WhatsApp, e-mail ou visio. Vous n'avez rien à préparer."),
            ("Construire", "Une page à vos couleurs, avec vos textes et vos photos. Design sur mesure, mobile d'abord."),
            ("Être trouvé", "Structure claire, données <code>LocalBusiness</code>, chargement rapide et horaires visibles : Google et les assistants IA peuvent comprendre votre commerce."),
            ("Suivre", "Je reste là pour les mises à jour — photos, offres, horaires — sans agence ni ticket de support."),
        ],
        "offerLine": 'Site vitrine sur mesure : <strong>à partir de 1 500 $ NZ + GST</strong>. Suivi léger 50–100 $ NZ/mois. <a href="#contact">Demander un devis ↗</a>',
        "kFaq": "04 — Questions", "hFaq": "Avant de vous décider.",
        "faq": [
            ("Que comprend l'offre ?", "Une page sur mesure à vos couleurs : structure pour les moteurs et assistants IA, chemin de contact ou de réservation, design mobile d'abord, hébergement et HTTPS. Le périmètre exact est confirmé par écrit avant le début."),
            ("Combien de temps ?", "Cela dépend du contenu et des intégrations. Donnez-moi votre échéance et je confirme un délai réaliste avant de commencer."),
            ("Qui possède le domaine et le site ?", "Nous validons la propriété et les accès par écrit avant la création. Vous ne devez jamais être enfermé dehors de votre propre présence en ligne."),
            ("Que se passe-t-il après votre départ de NZ ?", "Le site vous appartient. Je peux continuer à le suivre à distance, où que je sois, ou vous transmettre tous les accès — à vous de choisir."),
            ("Dois-je préparer quelque chose ?", "Non. Un nom de commerce, quelques photos et une phrase sur ce que le site doit faire suffisent pour commencer."),
        ],
        "kContact": "05 — Contact", "hContact": "Construisons le vôtre.",
        "contactLede": "Français, basé à Nantes, actuellement en Nouvelle-Zélande en campervan avec un visa Working Holiday. Je travaille à distance avec des commerces de Nouvelle-Zélande et de France — le même contact humain, sans intermédiaire.",
        "ctWhatsapp": "WhatsApp", "ctEmail": "E-mail", "ctLinkedin": "LinkedIn", "ctOld": "Ancienne activité de réparation",
        "footerTag": "Alexis Fiolleau · Sites web sur mesure",
        "waText": "Salut Alexis, j'aimerais recevoir un aperçu gratuit d'un site pour mon commerce. Voici mon nom et mon adresse : ",
    },
}

CSS = """\
:root{--paper:#f6f4f0;--ink:#1b1b1a;--muted:#6b6862;--line:#d9d5cd;--accent:#a84930;--card:#fffdf9;--alt:#ece8e0;--serif:"Instrument Serif",Georgia,serif;--sans:"Instrument Sans",system-ui,sans-serif;--ease:cubic-bezier(.22,.8,.24,1)}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--sans);font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}
.skip{position:absolute;left:-999px;top:0;background:var(--ink);color:var(--paper);padding:10px 16px;z-index:50}.skip:focus{left:12px;top:12px}
.grain{position:fixed;inset:0;pointer-events:none;z-index:9;opacity:.035;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.wrap{width:min(1120px,calc(100% - 48px));margin:0 auto}
a{color:inherit;text-decoration:none;transition:color .2s var(--ease)}a:hover{color:var(--accent)}
:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:3px}
.top{position:sticky;top:0;z-index:20;background:rgba(246,244,240,.9);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.top-inner{display:flex;align-items:center;gap:20px;min-height:66px;flex-wrap:wrap}
.brand{font-family:var(--serif);font-size:24px;letter-spacing:-.02em;white-space:nowrap}.brand-dot{color:var(--accent)}
.nav{display:flex;gap:20px;margin-left:auto;font-size:14px}.nav a{color:var(--muted);padding:6px 0}.nav a:hover{color:var(--accent)}
.top-actions{display:flex;align-items:center;gap:10px}
.lang{font:inherit;font-size:12px;letter-spacing:.06em;border:1px solid var(--line);background:transparent;color:var(--ink);padding:8px 12px;border-radius:999px;transition:.2s var(--ease)}
.lang:hover{border-color:var(--accent);color:var(--accent);transform:translateY(-1px)}
.cta-top{font-size:13px;border:1px solid var(--ink);padding:8px 14px;border-radius:999px;white-space:nowrap}.cta-top:hover{background:var(--ink);color:var(--paper)}
.hero{display:grid;grid-template-columns:1.12fr .88fr;gap:40px;align-items:center;padding:80px 0 56px}
.eyebrow,.kicker{font-size:13px;color:var(--accent);font-weight:600;margin:0 0 18px}
h1,h2,h3{font-family:var(--serif);font-weight:400;line-height:1.04;margin:0}
h1{font-size:clamp(48px,6.2vw,86px);letter-spacing:-.03em;max-width:14ch}
h1 em,.accent{color:var(--accent);font-style:italic}
.lede{font-size:clamp(17px,1.6vw,20px);max-width:58ch;color:#3a3733;margin:26px 0 0}
.offer-line{margin:22px 0 0;font-size:16px;border-left:3px solid var(--accent);padding-left:16px}
.offer-line strong{font-weight:600}
.hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.btn{display:inline-block;background:var(--ink);color:var(--paper);padding:14px 22px;border-radius:999px;font-size:14px;font-weight:600;transition:transform .25s var(--ease),background .25s var(--ease)}
.btn:hover{background:var(--accent);color:#fff;transform:translateY(-2px)}
.btn-ghost{background:transparent;color:var(--ink);border:1px solid var(--ink)}.btn-ghost:hover{background:var(--ink);color:var(--paper)}
.price-strip{grid-column:1/-1;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:16px 0;margin-top:44px;font-size:15px;color:#3a3733}
.hero-visual{position:relative;min-height:390px;width:100%}
.hero-visual canvas{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:.55}
.hero-glow{position:absolute;inset:14% 10%;background:radial-gradient(circle at 60% 40%,rgba(168,73,48,.16),transparent 62%);filter:blur(12px);animation:breathe 9s ease-in-out infinite}
.ticket{position:absolute;inset:12% 4% 12% 8%;background:var(--card);border:1px solid var(--line);box-shadow:14px 16px 0 rgba(27,27,26,.06);transform:rotate(-2deg);padding:16px;display:flex;flex-direction:column;gap:12px}
.ticket::before{content:"";position:absolute;top:-9px;left:50%;transform:translateX(-50%);width:66px;height:18px;background:var(--paper);border:1px solid var(--line);border-bottom:none}
.ticket-head{display:flex;justify-content:space-between;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);border-bottom:1px dashed var(--line);padding-bottom:8px}
.ticket-shot{position:relative;overflow:hidden;border:1px solid var(--line);background:#fff}
.ticket-shot img{display:block;width:100%;height:170px;object-fit:cover;object-position:center 22%;filter:saturate(.92)}
.ticket-foot{font-family:var(--serif);font-size:19px;line-height:1.15}
.ticket-stamp{position:absolute;right:10px;bottom:10px;border:2px solid var(--accent);color:var(--accent);font-size:10px;letter-spacing:.12em;text-transform:uppercase;padding:5px 8px;transform:rotate(7deg);opacity:.85}
@keyframes breathe{50%{transform:scale(1.1);opacity:.6}}
.stats{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:8px}
.stats strong{display:block;font-family:var(--serif);font-size:40px;font-weight:400;line-height:1;font-variant-numeric:tabular-nums}
.stats span{display:block;color:var(--muted);font-size:14px;max-width:32ch;margin-top:6px}
.section{padding:88px 0}.section-alt{background:var(--alt)}
h2{font-size:clamp(36px,4.6vw,56px);letter-spacing:-.02em;max-width:22ch}
.section-intro{max-width:70ch;color:#3a3733;margin:22px 0 0}
.section-intro a,.disclaimer a{text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--accent)}
.projects{margin-top:44px;border-top:1px solid var(--line)}
.project{display:grid;grid-template-columns:200px 1fr;gap:28px;padding:34px 8px 34px 0;border-bottom:1px solid var(--line);align-items:start}
.project-shot{width:100%;aspect-ratio:16/10;overflow:hidden;border:1px solid var(--line);background:#fff}
.project-shot img{width:100%;height:100%;object-fit:cover;object-position:top center;transition:transform .5s var(--ease)}
.project:hover .project-shot img{transform:scale(1.03)}
.project-num{font-family:var(--serif);font-size:22px;color:var(--accent);display:none}
.project h3{font-size:clamp(27px,3vw,34px)}
.project-tag{font-size:12px;color:var(--muted);margin:8px 0 14px}
.project p{max-width:70ch;margin:0 0 12px}
.project-meta{font-size:13px;color:var(--muted)}
.link{display:inline-block;margin-top:10px;font-size:14px;font-weight:600;border-bottom:1px solid var(--accent);padding-bottom:2px}.link:hover{letter-spacing:.03em}
.rating{display:flex;align-items:center;gap:14px;margin:28px 0 24px;flex-wrap:wrap}
.rating-score{font-family:var(--serif);font-size:50px;line-height:1}.rating-stars{color:var(--accent);letter-spacing:4px;font-size:22px}.rating>span:last-child{color:var(--muted);font-size:14px}
.quotes{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
blockquote{margin:0;background:var(--card);border:1px solid var(--line);padding:24px;border-radius:3px}
blockquote p{margin:0 0 14px;font-size:16px}blockquote cite{font-style:normal;font-size:12px;color:var(--muted)}
.disclaimer{font-size:13px;color:var(--muted);max-width:75ch;margin-top:24px}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin:44px 0 36px}
.step{border-top:2px solid var(--ink);padding-top:16px}.step span{font-size:12px;color:var(--accent);font-weight:600}
.step h3{font-size:27px;margin:8px 0}.step p{color:#4a4742;font-size:15px;margin:0}
code{font-family:ui-monospace,monospace;font-size:.9em;background:#fff;padding:2px 5px;border:1px solid var(--line)}
.faq{border-top:1px solid var(--line);margin-top:36px}
.faq details{border-bottom:1px solid var(--line);padding:16px 0}
.faq summary{cursor:pointer;font-family:var(--serif);font-size:23px;list-style:none}
.faq summary::-webkit-details-marker{display:none}.faq summary::after{content:"+";float:right;color:var(--accent);font-family:var(--sans)}
.faq details[open] summary::after{content:"–"}.faq p{margin:12px 0 0;max-width:70ch;color:#3a3733}
.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:start}
.contact-list{border-top:1px solid var(--line)}
.contact-list a{display:flex;justify-content:space-between;gap:18px;padding:16px 0;border-bottom:1px solid var(--line)}.contact-list span{color:var(--muted);font-size:14px}.contact-list strong{font-weight:600;text-align:right}
.footer{border-top:1px solid var(--line);padding:30px 0;font-size:14px;color:var(--muted)}
.footer-inner{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}.footer a{text-decoration:underline;text-underline-offset:3px}
.reveal{opacity:1;transform:none}.js .reveal{opacity:0;transform:translateY(18px);transition:opacity .65s var(--ease),transform .65s var(--ease)}
.js .reveal.in{opacity:1;transform:none}
@media(max-width:900px){
 .hero{grid-template-columns:1fr;padding:56px 0 40px;gap:16px}
 .hero-visual{min-height:300px;order:2}
 .nav{order:3;width:100%;margin-left:0;overflow-x:auto;gap:22px;padding-bottom:4px}
 .top-inner{gap:12px}.brand{font-size:22px}
 .price-strip{margin-top:30px}
}
@media(max-width:780px){
 .stats{grid-template-columns:1fr;gap:18px}
 .project{grid-template-columns:1fr;gap:14px}
 .quotes,.steps,.contact-grid{grid-template-columns:1fr}
 .section{padding:66px 0}
 h1{font-size:clamp(42px,10.5vw,64px);max-width:12ch}
 .hero-visual canvas{display:none}
 .ticket{inset:8% 6%}
}
@media(prefers-reduced-motion:reduce){
 html{scroll-behavior:auto}
 *,*::before,*::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}
 .reveal,.js .reveal{opacity:1;transform:none}
 .hero-visual canvas{display:none}
}
"""

JS = """\
/* Animations only. Content is static HTML in both languages. */
if (location.protocol === 'http:' && /(^|\\.)potowai\\.tech$/.test(location.hostname)) {
  location.replace('https://' + location.host + location.pathname + location.search + location.hash);
}
(function () {
  var root = document.documentElement;
  var pageLang = root.lang === 'fr' ? 'fr' : 'en';
  var toggle = document.getElementById('langToggle');
  if (toggle) toggle.addEventListener('click', function () {
    try { localStorage.setItem('site-lang', toggle.dataset.next || 'en'); } catch (e) {}
  });
  if (location.pathname === '/' && !location.search.includes('lang=en')) {
    var saved = null;
    try { saved = localStorage.getItem('site-lang'); } catch (e) {}
    var loc = (new Intl.DateTimeFormat().resolvedOptions().locale + ' ' + (navigator.language || '')).toLowerCase();
    if (saved === 'fr' || (!saved && /(^|[-_ ])(fr|french)([-_]|$)|fr[-_](fr|be|ch|ca|lu|mc)/.test(loc))) {
      location.replace('/fr/');
    }
  }
})();
var io = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    var c = e.target.classList.contains('count') ? e.target : null;
    if (c && !c.dataset.done) {
      c.dataset.done = '1';
      var target = Number(c.dataset.target || 0), n = 0;
      var t = setInterval(function () { n += 1; c.textContent = n; if (n >= target) clearInterval(t); }, 80);
    }
    io.unobserve(e.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal, .count').forEach(function (el) { io.observe(el); });

(async function init3D() {
  var canvas = document.getElementById('heroCanvas');
  var wrap = canvas && canvas.parentElement;
  if (!canvas || !wrap) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(pointer: fine)').matches;
  var save = navigator.connection && navigator.connection.saveData;
  var lowMem = navigator.deviceMemory && navigator.deviceMemory < 4;
  if (reduce || !fine || save || lowMem || innerWidth < 980) { wrap.dataset.mode = 'css'; return; }
  var M, renderer, mode = 'webgl';
  try {
    if (navigator.gpu) {
      M = await import('three/webgpu');
      renderer = new M.WebGPURenderer({ canvas: canvas, antialias: true, alpha: true });
      await renderer.init();
      mode = 'webgpu';
    }
  } catch (e) { renderer = null; }
  if (!renderer) {
    try {
      M = await import('three');
      renderer = new M.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    } catch (e) { wrap.dataset.mode = 'css'; return; }
  }
  wrap.dataset.mode = mode;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setClearColor(0x000000, 0);
  var scene = new M.Scene(), group = new M.Group(); scene.add(group);
  var n = 520, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  for (var i = 0; i < n; i++) {
    var r = 2.4 + Math.random() * 1.2, a = Math.random() * Math.PI * 2, b = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(b) * Math.cos(a);
    pos[i * 3 + 1] = r * Math.sin(b) * Math.sin(a) * 0.7;
    pos[i * 3 + 2] = r * Math.cos(b) * 0.6;
    col[i * 3] = 0.66; col[i * 3 + 1] = 0.29; col[i * 3 + 2] = 0.19;
  }
  var g = new M.BufferGeometry();
  g.setAttribute('position', new M.BufferAttribute(pos, 3));
  g.setAttribute('color', new M.BufferAttribute(col, 3));
  group.add(new M.Points(g, new M.PointsMaterial({ size: 0.016, vertexColors: true, transparent: true, opacity: 0.5, sizeAttenuation: true, depthWrite: false })));
  var mx = 0, my = 0;
  addEventListener('pointermove', function (e) { mx = (e.clientX / innerWidth - 0.5) * 0.25; my = (e.clientY / innerHeight - 0.5) * 0.18; }, { passive: true });
  var cam;
  function resize() {
    var w = wrap.clientWidth, h = wrap.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    cam = new M.PerspectiveCamera(45, w / h, 0.1, 100); cam.position.z = 6.8;
  }
  resize(); addEventListener('resize', resize, { passive: true });
  var clock = new M.Clock(), visible = true, loop = false;
  function frame() {
    if (!visible) return;
    var t = clock.getElapsedTime();
    group.rotation.y = t * 0.05 + mx; group.rotation.x = Math.sin(t * 0.16) * 0.08 + my;
    renderer.render(scene, cam);
  }
  function start() { if (!loop) { loop = true; renderer.setAnimationLoop(frame); } }
  function stop() { if (loop) { loop = false; renderer.setAnimationLoop(null); } }
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; visible ? start() : stop(); }, { threshold: 0.01 }).observe(wrap);
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : visible && start(); });
  start();
})();
"""


def esc(s):
    return s


def render(lang):
    d = P[lang]
    base = "" if lang == "en" else "../"
    wa = "https://wa.me/64273453686?text=" + d["waText"].replace(" ", "%20")
    jsonld = {
        "@context": "https://schema.org",
        "@graph": [
            {"@type": "Person", "@id": "https://potowai.tech/#person", "name": "Alexis Fiolleau",
             "jobTitle": "Web developer", "description": d["desc"], "email": "fiolleaua@gmail.com",
             "telephone": "+64273453686", "url": "https://potowai.tech/", "inLanguage": d["locale"],
             "image": "https://potowai.tech/assets/atelier.png",
             "sameAs": ["https://atelier-fiolleau.fr", "https://linkedin.com/in/alexis-fiolleau"]},
            {"@type": "ProfessionalService", "@id": "https://potowai.tech/#service",
             "name": "Alexis Fiolleau — bespoke websites", "priceRange": "NZ$1,500+",
             "areaServed": ["New Zealand", "France"], "provider": {"@id": "https://potowai.tech/#person"},
             "url": "https://potowai.tech/"},
            {"@type": "WebSite", "@id": "https://potowai.tech/#website", "url": "https://potowai.tech/",
             "name": d["ogtitle"], "inLanguage": d["locale"], "publisher": {"@id": "https://potowai.tech/#person"}},
        ],
    }
    canonical = "https://potowai.tech/" if lang == "en" else "https://potowai.tech/fr/"
    en_url = "https://potowai.tech/" if lang == "en" else "https://potowai.tech/"
    projects = ""
    for i, (tag, title, body, img, alt, link, label) in enumerate([
        (d["p1tag"], "Atelier Fiolleau", d["p1"], "assets/atelier.png", d["alt1"], "https://atelier-fiolleau.fr/", d["view1"]),
        (d["p2tag"], "Manuela Edom — Psychomotricienne", d["p2"], "assets/psycho.png", d["alt2"], "https://psychomotriciennenantes.fr/", d["view2"]),
    ], 1):
        projects += f'''<article class="project reveal">
<div class="project-shot"><img src="{base}{img}" alt="{alt}" loading="lazy" width="1280" height="760"></div>
<div class="project-body"><p class="project-tag">{tag}</p><h3>{title}</h3><p>{body}</p>
<a class="link" href="{link}" target="_blank" rel="noopener">{label}</a></div></article>'''
    projects += f'''<article class="project project-muted reveal">
<div class="project-shot" aria-hidden="true"></div>
<div class="project-body"><p class="project-tag">{d['p3tag']}</p><h3>Backpack triage</h3><p>{d['p3']}</p></div></article>'''

    quotes = "\n".join(
        f'<blockquote class="reveal"><p>{q}</p><cite>{c}</cite></blockquote>' for q, c in d["quotes"])
    steps = "\n".join(
        f'<div class="step reveal"><span>0{i}</span><h3>{t}</h3><p>{b}</p></div>'
        for i, (t, b) in enumerate(d["steps"], 1))
    faq = "\n".join(
        f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in d["faq"])
    stats = "\n".join(
        f'<div><strong class="count" data-target="{v}">{v}</strong><span>{l}</span></div>'
        for v, l in d["stats"])
    contacts = f'''<a href="{wa}" target="_blank" rel="noopener"><span>{d['ctWhatsapp']}</span><strong>+64 27 345 3686 ↗</strong></a>
<a href="mailto:fiolleaua@gmail.com"><span>{d['ctEmail']}</span><strong>fiolleaua@gmail.com ↗</strong></a>
<a href="https://linkedin.com/in/alexis-fiolleau" target="_blank" rel="noopener"><span>{d['ctLinkedin']}</span><strong>alexis-fiolleau ↗</strong></a>
<a href="https://atelier-fiolleau.fr/" target="_blank" rel="noopener"><span>{d['ctOld']}</span><strong>atelier-fiolleau.fr ↗</strong></a>'''

    out = f'''<!DOCTYPE html>
<html lang="{d['locale']}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{d['title']}</title>
<meta name="description" content="{d['desc']}">
<link rel="canonical" href="{canonical}">
<link rel="alternate" hreflang="en" href="https://potowai.tech/">
<link rel="alternate" hreflang="fr" href="https://potowai.tech/fr/">
<link rel="alternate" hreflang="x-default" href="https://potowai.tech/">
<meta property="og:title" content="{d['ogtitle']}">
<meta property="og:description" content="{d['desc']}">
<meta property="og:type" content="website">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="https://potowai.tech/assets/atelier.png">
<meta property="og:locale" content="{d['og_locale']}">
<meta property="og:locale:alternate" content="{d['alt_locale']}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{base}styles.css">
<script>document.documentElement.classList.add('js');</script>
<script type="application/ld+json">{json.dumps(jsonld, ensure_ascii=False)}</script>
<script type="importmap">{{"imports":{{"three":"{base}assets/three/three.module.js","three/webgpu":"{base}assets/three/three.webgpu.js"}}}}</script>
<script src="{base}app.js" type="module" defer></script>
</head>
<body>
<a class="skip" href="#main">{d['skip']}</a>
<div class="grain" aria-hidden="true"></div>
<header class="top">
<div class="wrap top-inner">
<a class="brand" href="{base}">Alexis&nbsp;Fiolleau<span class="brand-dot">.</span></a>
<nav class="nav" aria-label="{d['nav']}">
<a href="#projets">{d['navWork']}</a><a href="#avis">{d['navProof']}</a><a href="#offre">{d['navOffer']}</a><a href="#faq">{d['navFaq']}</a><a href="#contact">{d['navContact']}</a>
</nav>
<div class="top-actions">
<a class="lang" id="langToggle" data-next="{d['alt_locale'][:2].lower()}" href="{d['alt_url']}" aria-label="{d['alt_label']}">{d['alt_label']}</a>
<a class="cta-top" href="{wa}" target="_blank" rel="noopener">{d['whatsapp']}</a>
</div>
</div>
</header>
<main id="main">
<section class="hero wrap" id="top">
<div class="hero-copy">
<p class="eyebrow reveal">{d['eyebrow']}</p>
<h1 class="reveal">{d['h1']}</h1>
<p class="lede reveal">{d['lede']}</p>
<p class="offer-line reveal">{d['offer']}</p>
<div class="hero-actions reveal">
<a class="btn" href="{wa}" target="_blank" rel="noopener">{d['cta1']}</a>
<a class="btn btn-ghost" href="#projets">{d['cta2']}</a>
</div>
</div>
<div class="hero-visual" aria-hidden="true">
<div class="hero-glow"></div><canvas id="heroCanvas"></canvas>
<div class="ticket"><div class="ticket-head"><span>atelier fiolleau</span><span>01 / 02</span></div>
<div class="ticket-shot"><img src="{base}assets/atelier.png" alt="" width="1280" height="760"></div>
<div class="ticket-foot">Sites vitrines sur mesure.<br>Conçus pour être trouvés.</div>
<div class="ticket-stamp">Nantes · NZ</div></div>
</div>
<p class="price-strip reveal">{d['price']}</p>
<div class="stats" aria-label="{d['statsLabel']}">{stats}</div>
</section>

<section class="section" id="projets"><div class="wrap">
<p class="kicker reveal">{d['kWork']}</p><h2 class="reveal">{d['hWork']}</h2>
<div class="projects">{projects}</div>
</div></section>

<section class="section section-alt" id="avis"><div class="wrap">
<p class="kicker reveal">{d['kProof']}</p><h2 class="reveal">{d['hProof']}</h2>
<p class="section-intro reveal">{d['proofIntro']}</p>
<div class="rating reveal"><span class="rating-score">5.0</span><span class="rating-stars" aria-label="{d['ratingLabel']}">★★★★★</span><span>{d['rating']}</span></div>
<div class="quotes">{quotes}</div>
<p class="disclaimer reveal">{d['disclaimer']}</p>
</div></section>

<section class="section" id="offre"><div class="wrap">
<p class="kicker reveal">{d['kOffer']}</p><h2 class="reveal">{d['hOffer']}</h2>
<div class="steps">{steps}</div>
<p class="section-intro reveal">{d['offerLine']}</p>
</div></section>

<section class="section section-alt" id="faq"><div class="wrap">
<p class="kicker reveal">{d['kFaq']}</p><h2 class="reveal">{d['hFaq']}</h2>
<div class="faq reveal">{faq}</div>
</div></section>

<section class="section" id="contact"><div class="wrap contact-grid">
<div><p class="kicker reveal">{d['kContact']}</p><h2 class="reveal">{d['hContact']}</h2>
<p class="lede reveal">{d['contactLede']}</p>
<p class="price-strip reveal">{d['price']}</p></div>
<div class="contact-list reveal">{contacts}</div>
</div></section>
</main>
<footer class="footer"><div class="wrap footer-inner">
<p>{d['footerTag']}</p>
<p><a href="mailto:fiolleaua@gmail.com">fiolleaua@gmail.com</a> · <a href="https://wa.me/64273453686">WhatsApp</a></p>
</div></footer>
</body>
</html>
'''
    # Le contenu doit rester visible même sans JS, au chargement, dans les
    # captures d'écran et pour les robots : on ne garde que les animations
    # décoratives (3D, survols), pas les apparitions au scroll.
    return out.replace(" reveal", "").replace(' class="reveal"', "")


def main():
    open(os.path.join(HERE, "index.html"), "w", encoding="utf-8").write(render("en"))
    fr = os.path.join(HERE, "fr")
    os.makedirs(fr, exist_ok=True)
    open(os.path.join(fr, "index.html"), "w", encoding="utf-8").write(render("fr"))
    open(os.path.join(HERE, "styles.css"), "w", encoding="utf-8").write(CSS)
    open(os.path.join(HERE, "app.js"), "w", encoding="utf-8").write(JS)
    open(os.path.join(HERE, "robots.txt"), "w", encoding="utf-8").write(
        "User-agent: *\nAllow: /\n\n"
        "User-agent: OAI-SearchBot\nAllow: /\n"
        "User-agent: PerplexityBot\nAllow: /\n"
        "User-agent: Claude-SearchBot\nAllow: /\n"
        "User-agent: Applebot\nAllow: /\n"
        "User-agent: Bravebot\nAllow: /\n"
        "User-agent: Google-CloudVertexBot\nAllow: /\n\n"
        "User-agent: GPTBot\nDisallow: /\n"
        "User-agent: CCBot\nDisallow: /\n"
        "User-agent: Google-Extended\nDisallow: /\n"
        "User-agent: anthropic-ai\nDisallow: /\n"
        "User-agent: Bytespider\nDisallow: /\n\n"
        "Sitemap: https://potowai.tech/sitemap.xml\n")
    open(os.path.join(HERE, "sitemap.xml"), "w", encoding="utf-8").write('''<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
<url><loc>https://potowai.tech/</loc><xhtml:link rel="alternate" hreflang="en" href="https://potowai.tech/"/><xhtml:link rel="alternate" hreflang="fr" href="https://potowai.tech/fr/"/></url>
<url><loc>https://potowai.tech/fr/</loc><xhtml:link rel="alternate" hreflang="en" href="https://potowai.tech/"/><xhtml:link rel="alternate" hreflang="fr" href="https://potowai.tech/fr/"/></url>
</urlset>
''')
    print("generated index.html, fr/index.html, styles.css, app.js, robots.txt, sitemap.xml")


if __name__ == "__main__":
    main()
