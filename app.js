/* Animations only. Content is static HTML in both languages. */
if (location.protocol === 'http:' && /(^|\.)potowai\.tech$/.test(location.hostname)) {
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
