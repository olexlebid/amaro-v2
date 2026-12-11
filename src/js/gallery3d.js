/*
 * Home gallery loader: waits until the gallery approaches the viewport, then
 * lazy-loads the three.js scene chunk. Skipped for reduced motion / no WebGL,
 * in which case the plain horizontal photo list stays visible.
 */
const section = document.querySelector('[data-gallery3d]');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function webglOk() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

if (section && !reduced && webglOk()) {
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); import('./gallery3d-scene.js').then((m) => m.init(section)); }
  }, { rootMargin: '600px 0px' });
  io.observe(section);
}
