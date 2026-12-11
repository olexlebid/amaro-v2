/* three.js cylinder gallery scene (lazy chunk). Drag to spin with inertia. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshBasicMaterial,
  CylinderGeometry, TextureLoader, SRGBColorSpace, DoubleSide, LinearMipmapLinearFilter,
} from 'three';

export function init(section) {
  const canvas = section.querySelector('[data-gallery-canvas]');
  const stage = canvas.parentElement;
  const imgs = [...section.querySelectorAll('[data-gallery-fallback] img')];

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  renderer.outputColorSpace = SRGBColorSpace;
  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 0.01);

  // Cylinder of photo panels around the camera; each panel is a slice of a cylinder
  // so the images curve with the surface.
  const radius = 6, panelH = 2.6, count = Math.max(imgs.length * 2, 12);
  const step = (Math.PI * 2) / count, gap = 0.035;
  const ring = new Group();
  scene.add(ring);
  const loader = new TextureLoader();
  const textures = imgs.map((img) => {
    const t = loader.load(img.currentSrc || img.src);
    t.colorSpace = SRGBColorSpace; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = 4;
    return t;
  });
  for (let i = 0; i < count; i++) {
    const geo = new CylinderGeometry(radius, radius, panelH, 24, 1, true, i * step + gap / 2, step - gap);
    // Flip UVs horizontally because we look at the inside face.
    const uv = geo.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setX(k, 1 - uv.getX(k));
    const mat = new MeshBasicMaterial({ map: textures[i % textures.length], side: DoubleSide, transparent: true, opacity: 1 });
    const mesh = new Mesh(geo, mat);
    mesh.position.y = (i % 2 ? 1 : -1) * 0.18; // gentle stagger, like posters on a wall
    ring.add(mesh);
  }
  ring.rotation.x = 0.06;

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep panels a readable size on narrow screens.
    camera.fov = w < 700 ? 52 : 34;
    camera.updateProjectionMatrix();
  }
  resize();
  addEventListener('resize', resize, { passive: true });

  // Drag with inertia
  let vel = 0.0012, dragging = false, lastX = 0, lastScroll = scrollY;
  const idle = 0.0012;
  stage.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; stage.setPointerCapture(e.pointerId); stage.classList.add('is-dragging'); });
  stage.addEventListener('pointermove', (e) => { if (!dragging) return; const dx = e.clientX - lastX; lastX = e.clientX; vel = dx * 0.0022; ring.rotation.y += vel; });
  const end = () => { dragging = false; stage.classList.remove('is-dragging'); };
  stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
  addEventListener('scroll', () => { const d = scrollY - lastScroll; lastScroll = scrollY; vel += d * 0.00004; }, { passive: true });

  // Only render while visible
  let visible = true, raf = 0;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) loop(); }).observe(section);
  function loop() {
    if (!visible) { raf = 0; return; }
    if (!dragging) { ring.rotation.y += vel; vel += (idle - vel) * 0.04; }
    renderer.render(scene, camera);
    raf = requestAnimationFrame(loop);
  }
  Promise.all(imgs.map((i) => (i.complete ? Promise.resolve() : new Promise((r) => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); }))))
    .then(() => { section.classList.add('is-3d'); });
  loop();
}
