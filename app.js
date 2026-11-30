/* Bilingue EN/FR + animations progressives.
   La 3D ne se charge que sur grand écran, pointeur fin, mouvement autorisé.
   WebGPU si disponible, sinon WebGL via Three.js, sinon fallback CSS. */

const T = {
  en: {
    skip: 'Skip to content', navWork: 'Work', navReviews: 'Reviews', navOffer: 'Approach',
    navContact: 'Contact', navWhatsapp: 'WhatsApp ↗',
    eyebrow: 'WEB DESIGN · REMOTE · NANTES / NEW ZEALAND',
    heroTitle: 'Websites that make good <em>tradespeople findable.</em>',
    heroLede: 'I build bespoke showcase sites for local businesses. Not a template: a clear, phone-fast page, structured for Google <em>and</em> for AI answers — with someone still behind it to keep it updated.',
    heroBtn1: 'See the work', heroBtn2: 'Talk about your site',
    stat1: 'years repairing computers before designing sites',
    stat2: '36 Google reviews from the former Nantes business',
    stat3: 'languages on Manuela Edom’s website',
    kickerWork: '01 — Selected work', h2Work: 'Real sites. Live on the web.',
    tag1: 'Showcase site · Nantes · 2026',
    p1: 'A website for a web-design business itself: clear offers (€800 showcase, €1,500 shop, apps on quote), a four-step process, guides and client reviews. Unique design, responsive, SEO from the start, hosting and HTTPS included.',
    meta1: 'FR · showcase site · quote form · WhatsApp',
    tag2: 'Showcase site · Nantes · 2026',
    p2: 'A calm, clear presence for a multidisciplinary practice: the approach, reasons to consult, sessions and fees, FAQs and online booking. Five languages: French, English, Spanish, Romanian and Arabic.',
    meta2: 'FR · EN · ES · RO · AR · booking · local SEO',
    tag3: 'Web tool · personal · 2026',
    p3: 'A small filtering app for Vinted and Le Bon Coin listings: instant search, filters by status, platform, brand and capacity, mark-as-seen and progress tracking. A responsive interface designed for phones.',
    meta3: 'Bespoke interface · filters · local state',
    viewSite: 'View site ↗',
    kickerReviews: '02 — Trust', h2Reviews: 'What clients said.',
    reviewsIntro: 'Reviews published on the Google listing for <strong>Atelier Fiolleau — Reparation Informatique</strong>, the Nantes business I ran for over five years before building websites full time. <a href="https://share.google/6mTKR8mZiR7SISvaP" target="_blank" rel="noopener">See the Google listing ↗</a>',
    googleListing: 'See the Google listing ↗',
    ratingLabel: '36 Google reviews · Nantes',
    q1: '« Thank you so much for getting my computer back into shape. I had it back quickly, with clear advice to stop the problem coming back. »',
    q2: '« Fast and serious work on an old laptop that was tricky to open. The cleaning was done properly and the follow-up was very professional. »',
    q3: '« Console cleaned in a few hours. Simple contact, clean work and real professionalism from start to finish. »',
    q4: '« Laptop screen replaced very quickly. Efficient work, patient explanations and pleasant contact. I recommend without hesitation. »',
    q5: '« My gaming laptop seemed at the end of its life, but it was repaired. Great listening before, during and after, at a fair price. »',
    q6: '« Very responsive, skilled and attentive. The advice was useful and easy to apply. »',
    disclaimer: 'These reviews are about the former computer-repair activity. They are reproduced as published on <a href="https://atelier-fiolleau.fr/" target="_blank" rel="noopener">atelier-fiolleau.fr ↗</a> and on the Google listing.',
    kickerOffer: '03 — Approach', h2Offer: 'A good site. And one that stays alive.',
    step1t: 'Talk', step1d: 'We discuss your business and your customers over WhatsApp, email or video. Nothing to prepare.',
    step2t: 'Build', step2d: 'One page in your colours, with your words and photos. Bespoke design, mobile first.',
    step3t: 'Be found', step3d: 'Semantic structure, <code>LocalBusiness</code> data, speed, clear opening hours: Google and AI assistants can understand your business.',
    step4t: 'Maintain', step4d: 'I stay on for updates — photos, offers, hours — without going through an agency.',
    offerLine: 'Bespoke showcase site: <strong>from NZ$1,500</strong> (excl. GST). Light upkeep: <strong>NZ$50–100/month</strong>. Quoted per project.',
    kickerContact: '04 — Contact', h2Contact: 'Let’s talk about your site.',
    contactLede: 'Based in Nantes, currently in New Zealand. I work remotely with businesses in New Zealand and France.',
    ctWhatsapp: 'WhatsApp', ctEmail: 'Email', ctOld: 'Former business',
    footerTag: 'Alexis Fiolleau · Bespoke websites',
    title: 'Alexis Fiolleau — Bespoke websites for artisans & small businesses',
    desc: 'Portfolio of Alexis Fiolleau: bespoke showcase websites, built to be found on Google and by AI assistants. Real projects and verified client reviews.'
  },
  fr: {
    skip: 'Aller au contenu', navWork: 'Projets', navReviews: 'Avis', navOffer: 'Offre',
    navContact: 'Contact', navWhatsapp: 'WhatsApp ↗',
    eyebrow: 'CRÉATION DE SITES WEB · À DISTANCE · NANTES / NOUVELLE-ZÉLANDE',
    heroTitle: 'Des sites qui font <em>trouver</em> les bons artisans.',
    heroLede: 'Je conçois des sites vitrines sur mesure pour les commerces et les professions libérales. Pas un template : une page claire, rapide sur mobile, structurée pour Google <em>et</em> pour les réponses d’IA — avec quelqu’un qui reste derrière pour la mettre à jour.',
    heroBtn1: 'Voir les réalisations', heroBtn2: 'Parler de votre site',
    stat1: 'ans d’expérience en réparation informatique avant de concevoir des sites',
    stat2: '36 avis Google sur l’ancienne activité à Nantes',
    stat3: 'langues sur le site de Manuela Edom',
    kickerWork: '01 — Réalisations', h2Work: 'Des projets réels, en ligne.',
    tag1: 'Site vitrine · Nantes · 2026',
    p1: 'Un site de création de sites web : offres lisibles (vitrine 800 €, boutique 1 500 €, application sur devis), parcours en quatre étapes, guides et avis clients. Design unique, responsive, SEO dès la conception, hébergement et HTTPS inclus.',
    meta1: 'FR · site vitrine · formulaire de devis · WhatsApp',
    tag2: 'Site vitrine · Nantes · 2026',
    p2: 'Une présence claire et apaisante pour un cabinet pluridisciplinaire : présentation de la pratique, motifs de consultation, séances et tarifs, questions fréquentes, prise de rendez-vous. Cinq langues : français, anglais, espagnol, roumain et arabe.',
    meta2: 'FR · EN · ES · RO · AR · rendez-vous · SEO local',
    tag3: 'Outil web · personnel · 2026',
    p3: 'Une petite application de tri et de filtrage d’annonces Vinted et Le Bon Coin : recherche instantanée, filtres par statut, plateforme, marque et litrage, marquage « vu » et suivi de progression. Interface responsive, pensée pour le téléphone.',
    meta3: 'Interface sur mesure · filtres · état local',
    viewSite: 'Voir le site ↗',
    kickerReviews: '02 — Confiance', h2Reviews: 'Ce qu’ont dit les clients.',
    reviewsIntro: 'Avis publiés sur la fiche Google d’<strong>Atelier Fiolleau — Réparation informatique</strong>, l’activité de Nantes que j’ai exercée pendant plus de cinq ans avant de me consacrer aux sites web. <a href="https://share.google/6mTKR8mZiR7SISvaP" target="_blank" rel="noopener">Voir la fiche Google ↗</a>',
    googleListing: 'Voir la fiche Google ↗',
    ratingLabel: '36 avis Google · Nantes',
    q1: '« Un grand merci pour la remise en état de mon ordinateur. Je suis très contente de l’avoir retrouvé rapidement, avec des conseils clairs pour éviter que le problème revienne. »',
    q2: '« Service rapide et sérieux sur un ancien PC portable compliqué à démonter. Le nettoyage a été fait proprement et le suivi était très professionnel. »',
    q3: '« Nettoyage de console réalisé en quelques heures. Contact simple, travail propre et très bon professionnalisme du début à la fin. »',
    q4: '« Écran d’ordinateur portable remplacé très rapidement. Intervention efficace, explications patientes et contact agréable. Je recommande sans hésiter. »',
    q5: '« Mon ordinateur portable gaming semblait en fin de vie, mais il a pu être réparé. Très bonne écoute avant, pendant et après l’intervention, avec un tarif raisonnable. »',
    q6: '« Très réactif, compétent et à l’écoute. Les conseils donnés étaient utiles et faciles à appliquer. »',
    disclaimer: 'Ces avis concernent l’ancienne activité de réparation informatique. Ils sont repris tels qu’ils ont été publiés sur <a href="https://atelier-fiolleau.fr/" target="_blank" rel="noopener">atelier-fiolleau.fr ↗</a> et sur la fiche Google.',
    kickerOffer: '03 — Méthode', h2Offer: 'Un site bien fait, et qui reste vivant.',
    step1t: 'Échanger', step1d: 'On parle de votre activité et de vos clients par WhatsApp, e-mail ou visio. Vous n’avez rien à préparer.',
    step2t: 'Construire', step2d: 'Une page à vos couleurs, avec vos textes et vos photos. Design sur mesure, mobile d’abord.',
    step3t: 'Être trouvé', step3d: 'Structure sémantique, données <code>LocalBusiness</code>, vitesse, horaires clairs : Google et les assistants IA peuvent comprendre votre commerce.',
    step4t: 'Suivre', step4d: 'Je reste là pour les mises à jour — photos, offres, horaires — sans passer par une agence.',
    offerLine: 'Site vitrine sur mesure : <strong>à partir de 1 500 $ NZ</strong> (hors GST). Suivi léger : <strong>50–100 $ NZ/mois</strong>. Devis adapté à votre projet.',
    kickerContact: '04 — Contact', h2Contact: 'Parlons de votre site.',
    contactLede: 'Basé à Nantes, actuellement en Nouvelle-Zélande. Je travaille à distance avec des commerces de Nouvelle-Zélande et de France.',
    ctWhatsapp: 'WhatsApp', ctEmail: 'E-mail', ctOld: 'Ancienne activité',
    footerTag: 'Alexis Fiolleau · Sites web sur mesure',
    title: 'Alexis Fiolleau — Sites web sur mesure pour artisans et petites entreprises',
    desc: 'Portfolio d’Alexis Fiolleau : sites vitrines sur mesure, conçus pour être trouvés sur Google et par les assistants IA. Projets réels et avis clients vérifiés.'
  }
};

function detectLang() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'fr' || q === 'en') return q;
  const saved = localStorage.getItem('af-lang');
  if (saved === 'fr' || saved === 'en') return saved;
  const locale = (new Intl.DateTimeFormat().resolvedOptions().locale || '').toLowerCase();
  const browser = (navigator.languages || [navigator.language || '']).join(' ').toLowerCase();
  const all = locale + ' ' + browser;
  return /(^|[-_ ])(fr|french)([-_]|$)|fr[-_](fr|be|ch|ca|lu|mc)|(^|[-_])(be|ch|lu|mc)[-_]fr/.test(all) ? 'fr' : 'en';
}

let current = detectLang();
function applyLang(lang) {
  current = lang;
  const dict = T[lang];
  document.documentElement.lang = lang;
  document.title = dict.title;
  document.querySelector('meta[name="description"]').setAttribute('content', dict.desc);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = dict[el.dataset.i18n];
    if (v != null) el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const v = dict[el.dataset.i18nHtml];
    if (v != null) el.innerHTML = v;
  });
  const btn = document.getElementById('langToggle');
  btn.textContent = lang === 'en' ? 'FR' : 'EN';
  btn.setAttribute('aria-label', lang === 'en' ? 'Passer en français' : 'Switch to English');
  localStorage.setItem('af-lang', lang);
  const u = new URL(location.href);
  u.searchParams.set('lang', lang);
  history.replaceState(null, '', u);
}

document.getElementById('langToggle').addEventListener('click', () => {
  applyLang(current === 'en' ? 'fr' : 'en');
});
applyLang(current);

/* Reveals + counters */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      const c = e.target.classList.contains('count');
      if (c && !c.dataset.done) {
        c.dataset.done = '1';
        const target = Number(c.dataset.target || 0);
        const suffix = c.dataset.suffix || '';
        let n = 0;
        const t = setInterval(() => {
          n += 1;
          c.textContent = n + suffix;
          if (n >= target) clearInterval(t);
        }, 90);
      }
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal, .count').forEach(el => io.observe(el));

/* 3D hero — progressive enhancement */
(async function init3D() {
  const canvas = document.getElementById('heroCanvas');
  const wrap = canvas && canvas.parentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  if (!canvas || reduce || !fine || innerWidth < 900) {
    if (wrap) wrap.dataset.mode = 'css';
    return;
  }
  let M, renderer, mode = 'webgl';
  try {
    if (navigator.gpu) {
      const gpu = await import('three/webgpu');
      M = gpu;
      renderer = new M.WebGPURenderer({ canvas, antialias: true, alpha: true });
      await renderer.init();
      mode = 'webgpu';
    }
  } catch (e) { renderer = null; }
  if (!renderer) {
    try {
      M = await import('three');
      renderer = new M.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch (e) {
      if (wrap) wrap.dataset.mode = 'css';
      return;
    }
  }
  if (wrap) wrap.dataset.mode = mode;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.setClearColor(0x000000, 0);

  const scene = new M.Scene();
  const group = new M.Group();
  scene.add(group);

  const count = mode === 'webgpu' ? 1100 : 750;
  const pos = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 2.2 + Math.random() * 1.5;
    const a = Math.random() * Math.PI * 2;
    const b = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(b) * Math.cos(a);
    pos[i * 3 + 1] = r * Math.sin(b) * Math.sin(a) * 0.72;
    pos[i * 3 + 2] = r * Math.cos(b) * 0.7;
    const warm = Math.random() > 0.72;
    colors[i * 3] = warm ? 0.70 : 0.11;
    colors[i * 3 + 1] = warm ? 0.33 : 0.11;
    colors[i * 3 + 2] = warm ? 0.23 : 0.10;
  }
  const geo = new M.BufferGeometry();
  geo.setAttribute('position', new M.BufferAttribute(pos, 3));
  geo.setAttribute('color', new M.BufferAttribute(colors, 3));
  const mat = new M.PointsMaterial({ size: 0.022, vertexColors: true, transparent: true,
                                     opacity: 0.78, sizeAttenuation: true, depthWrite: false });
  const points = new M.Points(geo, mat);
  group.add(points);

  const edges = new M.LineSegments(
    new M.EdgesGeometry(new M.IcosahedronGeometry(2.05, 1)),
    new M.LineBasicMaterial({ color: 0xb4543a, transparent: true, opacity: 0.16 })
  );
  group.add(edges);

  let mx = 0, my = 0;
  addEventListener('pointermove', (e) => {
    mx = (e.clientX / innerWidth - 0.5) * 0.35;
    my = (e.clientY / innerHeight - 0.5) * 0.25;
  }, { passive: true });

  function resize() {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const cam = new M.PerspectiveCamera(45, w / h, 0.1, 100);
    cam.position.z = 6.4;
    resize.cam = cam;
  }
  resize();
  addEventListener('resize', resize, { passive: true });

  let visible = true;
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0.01 }).observe(wrap);

  const clock = new M.Clock();
  renderer.setAnimationLoop(() => {
    if (!visible) return;
    const t = clock.getElapsedTime();
    group.rotation.y = t * 0.06 + mx;
    group.rotation.x = Math.sin(t * 0.18) * 0.12 + my;
    group.position.y = Math.sin(t * 0.5) * 0.08;
    edges.rotation.y = -t * 0.09;
    renderer.render(scene, resize.cam);
  });
})();
