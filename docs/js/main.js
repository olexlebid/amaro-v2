/*
 * Amaro v2 — site-wide interactions and motion (Figma "Motion System" M01–M16).
 * Built on GSAP (ScrollTrigger, SplitText, Flip, DrawSVG, Observer) + Lenis.
 * Every effect is progressive: content is readable without JS, and under
 * prefers-reduced-motion scrubs jump to their end state and loops stop.
 */
(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const mqReduced = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = mqReduced.matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isDesktop = () => innerWidth > 900;

  // Motion tokens (Figma 🎬 Motion System, 120 BPM grid)
  const BEAT = 0.5, UI = 0.25, REVEAL = 0.75;
  const EASE = { out: 'expo.out', bounce: 'back.out(1.7)', inout: 'power4.inOut' };

  // Safety net: if GSAP failed to load, never leave content hidden.
  if (!window.gsap) { root.classList.add('no-motion'); initNoMotionBasics(); return; }
  const { gsap } = window;
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip, DrawSVGPlugin, Observer);
  if (reduced) root.classList.add('reduced');

  /* ------------------------------------------------------------------
   * Smooth scroll (Lenis) — desktop + fine pointer only, off when reduced.
   * ------------------------------------------------------------------ */
  let lenis = null;
  if (!reduced && finePointer && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollToTarget = (target) => {
    const offset = -(parseInt(getComputedStyle(root).getPropertyValue('--header-h'), 10) || 88) - 16;
    if (lenis) lenis.scrollTo(target, { offset, duration: 1.2 });
    else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };
  // In-page anchors go through Lenis so the header offset is respected.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href').length < 2) return;
    const target = document.getElementById(a.getAttribute('href').slice(1));
    if (!target) return;
    e.preventDefault();
    closeMenu();
    scrollToTarget(target);
    history.replaceState(null, '', a.getAttribute('href'));
  });

  /* ------------------------------------------------------------------
   * Header: glass after 80px, hide on scroll down / show on up,
   * theme switch over [data-theme="dark"] sections, beat progress bars.
   * ------------------------------------------------------------------ */
  const header = $('header[data-header]');
  const beats = $$('[data-beats] i');
  const darkZones = () => $$('main [data-theme="dark"], footer[data-theme="dark"]');
  let lastY = scrollY, zones = darkZones();
  function onScrollHeader() {
    const y = scrollY;
    header.classList.toggle('is-scrolled', y > 80);
    const goingDown = y > lastY + 4, goingUp = y < lastY - 4;
    if (!document.body.classList.contains('menu-open')) {
      if (goingDown && y > 400) header.classList.add('is-hidden');
      else if (goingUp || y < 400) header.classList.remove('is-hidden');
    }
    lastY = y;
    // Dark theme when the header's bottom edge sits over a dark section.
    const probe = header.offsetHeight / 2;
    const overDark = zones.some((z) => { const r = z.getBoundingClientRect(); return r.top <= probe && r.bottom >= probe; });
    header.classList.toggle('is-dark', overDark || (y < 80 && document.body.dataset.header === 'dark'));
    // 8 beat bars = page progress
    const max = document.documentElement.scrollHeight - innerHeight;
    const on = Math.round((max > 0 ? y / max : 0) * 8);
    beats.forEach((b, i) => b.classList.toggle('is-on', i < on));
  }
  if (header) {
    addEventListener('scroll', onScrollHeader, { passive: true });
    addEventListener('resize', () => { zones = darkZones(); }, { passive: true });
    onScrollHeader();
    // Keyboard focus inside a hidden header must bring it back.
    header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
  }

  /* ------------------------------------------------------------------
   * Mobile menu: fullscreen stage, circle clip from the burger (CSS),
   * scroll lock, Esc to close, inert when closed.
   * ------------------------------------------------------------------ */
  const burger = $('[data-burger]');
  const mnav = $('[data-mnav]');
  function openMenu() {
    if (!mnav) return;
    mnav.classList.add('is-open'); mnav.inert = false; mnav.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open'); burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Menü schließen');
    header.classList.remove('is-hidden');
    lenis?.stop(); document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    if (!mnav || !mnav.classList.contains('is-open')) return;
    mnav.classList.remove('is-open'); mnav.inert = true; mnav.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Menü öffnen');
    lenis?.start(); document.body.style.overflow = '';
  }
  burger?.addEventListener('click', () => (mnav.classList.contains('is-open') ? closeMenu() : openMenu()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mnav?.classList.contains('is-open')) { closeMenu(); burger.focus(); } });
  addEventListener('resize', () => { if (innerWidth > 1020) closeMenu(); }, { passive: true });

  /* ------------------------------------------------------------------
   * Sticky CTA (mobile): appears after the hero, hides over forms/footer.
   * ------------------------------------------------------------------ */
  const sticky = $('[data-sticky-cta]');
  if (sticky) {
    const hero = $('[data-hero], [data-hero-home]');
    const blockers = $$('form, footer, .cta, [data-hold]');
    let pastHero = !hero, overBlocker = false;
    const update = () => sticky.classList.toggle('is-visible', pastHero && !overBlocker);
    if (hero) ScrollTrigger.create({ trigger: hero, start: 'bottom top+=80', onEnter: () => { pastHero = true; update(); }, onLeaveBack: () => { pastHero = false; update(); } });
    const active = new Set();
    blockers.forEach((b) => ScrollTrigger.create({ trigger: b, start: 'top bottom', end: 'bottom bottom', onToggle: (st) => { st.isActive ? active.add(b) : active.delete(b); overBlocker = active.size > 0; update(); } }));
  }

  /* ------------------------------------------------------------------
   * M01 Count-in CTA — magnet (desktop) + press scale.
   * The 5→8 label roll is CSS (:hover); here only the magnet pull.
   * ------------------------------------------------------------------ */
  if (finePointer && !reduced) {
    $$('[data-magnet]').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        xTo(Math.max(-10, Math.min(10, dx * 0.3 * 0.25))); yTo(Math.max(-8, Math.min(8, dy * 0.3 * 0.4)));
      });
      el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  }

  /* ------------------------------------------------------------------
   * M03 Split reveal for [data-split] headings; fade-up for [data-reveal];
   * eyebrows draw their line; highlight .mark swipes in.
   * ------------------------------------------------------------------ */
  function initReveals() {
    if (reduced) {
      $$('[data-reveal]').forEach((el) => { el.style.opacity = 1; });
      $$('.mark').forEach((m) => m.classList.add('is-in'));
      return;
    }
    document.fonts.ready.then(() => {
      $$('[data-split]').forEach((el) => {
        // Stickers or SVGs inside headings must not be split.
        const split = SplitText.create(el, { type: 'lines,words', linesClass: 'split-line', wordsClass: 'split-word', mask: 'lines', autoSplit: true, ignore: 'svg, .scribble',
          onSplit(self) {
            return gsap.from(self.words, {
              yPercent: 110, rotate: 4, duration: REVEAL, ease: EASE.out, stagger: 0.04,
              scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            });
          } });
        el._split = split;
      });
      ScrollTrigger.refresh();
    });
    $$('[data-reveal]').forEach((el) => {
      gsap.fromTo(el, { autoAlpha: 0, y: 32 }, { autoAlpha: 1, y: 0, duration: REVEAL, ease: EASE.out, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
    $$('[data-eyebrow]').forEach((el) => {
      const line = $('.eyebrow__line', el);
      gsap.from(line, { scaleX: 0, transformOrigin: 'left center', duration: BEAT, ease: EASE.out, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
    $$('.mark').forEach((m) => ScrollTrigger.create({ trigger: m, start: 'top 85%', once: true, onEnter: () => setTimeout(() => m.classList.add('is-in'), 450) }));
    // Course cards & media: clip reveal
    $$('[data-clip]').forEach((el) => {
      gsap.fromTo(el, { clipPath: 'inset(12% 12% 12% 12% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1, ease: EASE.out, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      const img = $('img', el);
      if (img) gsap.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 1.2, ease: EASE.out, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    });
    $$('.ccard, .tcard, .price, .team-card, .beat-card, .tile, .level-card, .event-card, .path-card, .info-card').forEach((el) => {
      if (el.closest('.marquee') || el.hasAttribute('data-reveal')) return; // avoid double tweens
      gsap.from(el, { y: 60, autoAlpha: 0, duration: REVEAL, ease: EASE.out, scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
    });
  }

  /* ------------------------------------------------------------------
   * M04 Ink-fill: manifesto words go muted → primary with scroll; pills pop.
   * ------------------------------------------------------------------ */
  function initInk() {
    const el = $('[data-ink]');
    if (!el) return;
    // Wrap text words (not pill elements) in spans.
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) if (walker.currentNode.textContent.trim()) texts.push(walker.currentNode);
    texts.forEach((t) => {
      const frag = document.createDocumentFragment();
      t.textContent.split(/(\s+)/).forEach((w) => {
        if (!w.trim()) { frag.append(w); return; }
        const s = document.createElement('span'); s.className = 'ink-word'; s.textContent = w; frag.append(s);
      });
      t.replaceWith(frag);
    });
    const words = $$('.ink-word', el), pills = $$('[data-pill]', el);
    if (reduced) { words.forEach((w) => w.classList.add('is-on')); return; }
    ScrollTrigger.create({
      trigger: el, start: 'top 75%', end: 'bottom 35%', scrub: true,
      onUpdate: (st) => { const n = Math.round(st.progress * words.length); words.forEach((w, i) => w.classList.toggle('is-on', i < n)); },
    });
    pills.forEach((p) => gsap.from(p, { scale: 0, duration: BEAT, ease: 'back.out(1.7)', scrollTrigger: { trigger: p, start: 'top 75%', once: true } }));
  }

  /* ------------------------------------------------------------------
   * M05 Pinned poster track (desktop): pin + horizontal scrub, cards
   * straighten at center, counter + ghost word + progress bar.
   * Mobile / reduced: native horizontal scroll with snap.
   * ------------------------------------------------------------------ */
  function initTracks() {
    $$('[data-track]').forEach((sec) => {
      const list = $('[data-track-list]', sec);
      const cards = $$(':scope > li > *', list);
      const counter = $('[data-track-count]', sec);
      const bar = $('[data-track-progress]', sec);
      const ghosts = $$('[data-ghost] span', sec);
      const setActive = (i) => {
        if (counter) counter.textContent = String(i + 1).padStart(2, '0');
        ghosts.forEach((g, k) => g.classList.toggle('is-on', k === i % Math.max(ghosts.length, 1)));
      };
      const mm = gsap.matchMedia();
      mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
        const dist = () => Math.max(0, list.scrollWidth - innerWidth);
        const tween = gsap.to(list, {
          x: () => -dist(), ease: 'none',
          scrollTrigger: {
            trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
            onUpdate: (st) => {
              if (bar) bar.style.transform = `scaleX(${st.progress})`;
              setActive(Math.min(cards.length - 1, Math.round(st.progress * (cards.length - 1))));
            },
          },
        });
        // Each card straightens as it crosses the viewport center.
        cards.forEach((c) => {
          gsap.fromTo(c, { rotate: () => parseFloat(getComputedStyle(c).getPropertyValue('--rot')) || -6, scale: 1 },
            { rotate: 0, scale: 1.04, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: tween, start: 'left 80%', end: 'center 50%', scrub: true } });
          gsap.to(c, { rotate: () => -(parseFloat(getComputedStyle(c).getPropertyValue('--rot')) || 0) / 2, scale: 1, ease: 'none', immediateRender: false,
            scrollTrigger: { trigger: c, containerAnimation: tween, start: 'center 50%', end: 'right 10%', scrub: true } });
        });
        return () => gsap.set(list, { clearProps: 'x' });
      });
      // Native scroll (mobile): update counter from scroll position.
      const vp = $('[data-track-viewport]', sec);
      vp?.addEventListener('scroll', () => {
        if (isDesktop() && !reduced) return;
        const p = vp.scrollLeft / Math.max(1, vp.scrollWidth - vp.clientWidth);
        if (bar) bar.style.transform = `scaleX(${p})`;
        setActive(Math.round(p * (cards.length - 1)));
      }, { passive: true });
    });
  }

  /* ------------------------------------------------------------------
   * M06 Count-up for [data-count] (2 beats, power2.out, snap 1).
   * ------------------------------------------------------------------ */
  function initCounts() {
    $$('[data-count]').forEach((el) => {
      const end = +el.dataset.count;
      if (reduced) return;
      const obj = { v: 0 };
      el.textContent = '0';
      ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => gsap.to(obj, { v: end, duration: 2 * BEAT * 2, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(obj.v); } }) });
    });
    if (!reduced) $$('[data-stat]').forEach((el) => {
      if (el.closest('.marquee')) return;
      gsap.from(el, { scale: 0.92, borderRadius: 48, duration: REVEAL, ease: EASE.out, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
  }

  /* ------------------------------------------------------------------
   * M07 Draw-stroke for [data-draw] (scribbles, arrows, path lines).
   * data-draw="scrub" ties the stroke to scroll.
   * ------------------------------------------------------------------ */
  function initDraw() {
    $$('[data-draw]').forEach((svg) => {
      const paths = $$('path, circle', svg);
      if (reduced) return;
      if (svg.dataset.draw === 'scrub') {
        gsap.fromTo(paths, { drawSVG: '0%' }, { drawSVG: '100%', ease: 'none', scrollTrigger: { trigger: svg, start: 'top 80%', end: 'bottom 40%', scrub: 0.6 } });
      } else {
        gsap.fromTo(paths, { drawSVG: '0%' }, { drawSVG: '100%', duration: BEAT * 2, ease: 'power2.inOut', delay: BEAT / 2, scrollTrigger: { trigger: svg, start: 'top 85%', once: true } });
      }
    });
  }

  /* ------------------------------------------------------------------
   * M08 Sticker slap + slight scroll parallax; hand notes fade in.
   * ------------------------------------------------------------------ */
  function initStickers() {
    if (reduced) return;
    $$('[data-sticker]').forEach((s, i) => {
      const rot = parseFloat(s.style.getPropertyValue('--rot')) || -12;
      gsap.fromTo(s, { scale: 1.4, rotate: rot + (i % 2 ? 12 : -12), autoAlpha: 0 },
        { scale: 1, rotate: rot, autoAlpha: 1, duration: BEAT, ease: 'back.out(2)', delay: (i % 4) * BEAT / 4, scrollTrigger: { trigger: s, start: 'top 90%', once: true } });
    });
    $$('[data-hand]').forEach((h) => gsap.from(h, { autoAlpha: 0, y: 12, duration: REVEAL, ease: EASE.out, delay: 0.4, scrollTrigger: { trigger: h, start: 'top 92%', once: true } }));
    $$('[data-parallax]').forEach((el) => {
      const y = +el.dataset.parallax || -40;
      gsap.to(el, { y, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });
  }

  /* ------------------------------------------------------------------
   * M09 Marquee: two rows, opposite directions, 40s loop, scroll velocity
   * nudges speed, hover pauses (timeScale→0 over ½ beat). Stops when reduced.
   * ------------------------------------------------------------------ */
  function initMarquees() {
    $$('[data-marquee]').forEach((m) => {
      const track = $('.marquee__track', m);
      if (!track || reduced) return;
      const dir = m.dataset.marquee === 'right' ? 1 : -1;
      const half = () => track.scrollWidth / 2;
      const tl = gsap.timeline({ repeat: -1 });
      const build = () => {
        tl.clear();
        if (dir < 0) tl.fromTo(track, { x: 0 }, { x: () => -half(), duration: 40, ease: 'none' });
        else tl.fromTo(track, { x: () => -half() }, { x: 0, duration: 40, ease: 'none' });
      };
      build();
      addEventListener('resize', () => { const p = tl.progress(); build(); tl.progress(p); }, { passive: true });
      let hover = false;
      m.addEventListener('pointerenter', () => { hover = true; gsap.to(tl, { timeScale: 0, duration: BEAT / 2 }); });
      m.addEventListener('pointerleave', () => { hover = false; gsap.to(tl, { timeScale: 1, duration: BEAT }); });
      Observer.create({ target: window, type: 'wheel,scroll,touch', onChangeY: (self) => {
        if (hover) return;
        const boost = 1 + Math.min(4, Math.abs(self.velocityY) / 800);
        gsap.to(tl, { timeScale: boost, duration: 0.2, overwrite: true, onComplete: () => gsap.to(tl, { timeScale: 1, duration: 1 }) });
      } });
      // Pause off-screen to save CPU.
      ScrollTrigger.create({ trigger: m, start: 'top bottom', end: 'bottom top', onToggle: (st) => (st.isActive ? tl.play() : tl.pause()) });
    });
  }

  /* ------------------------------------------------------------------
   * M10 Press-and-hold: counter 5→8 over 4 beats + ring draw.
   * Release reverses at 2×. At 8: confetti + done panel (Flip).
   * Keyboard: hold Space/Enter.
   * ------------------------------------------------------------------ */
  function initHold() {
    const sec = $('[data-hold]');
    if (!sec) return;
    const btnEl = $('[data-hold-btn]', sec), ring = $('[data-hold-ring]', sec), num = $('[data-hold-num]', sec);
    const beatsEls = $$('[data-hold-beats] span', sec), done = $('[data-hold-done]', sec);
    const C = 2 * Math.PI * 104;
    const tl = gsap.timeline({ paused: true, onComplete: finish });
    tl.fromTo(ring, { strokeDashoffset: C }, { strokeDashoffset: 0, duration: reduced ? 0.6 : 4 * BEAT, ease: 'none' });
    tl.eventCallback('onUpdate', () => {
      const n = Math.min(8, 5 + Math.floor(tl.progress() * 4));
      num.textContent = n;
      beatsEls.forEach((b, i) => b.classList.toggle('is-on', i <= n - 5 && tl.progress() > 0));
    });
    let finished = false;
    const press = () => { if (finished) return; btnEl.classList.add('is-holding'); tl.timeScale(1).play(); };
    const release = () => { if (finished) return; btnEl.classList.remove('is-holding'); tl.timeScale(2).reverse(); };
    btnEl.addEventListener('pointerdown', (e) => { e.preventDefault(); btnEl.setPointerCapture?.(e.pointerId); press(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => btnEl.addEventListener(t, release));
    btnEl.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(); } });
    btnEl.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') release(); });
    btnEl.addEventListener('contextmenu', (e) => e.preventDefault());
    function finish() {
      finished = true;
      num.textContent = '8';
      const state = Flip.getState(sec.querySelector('.hold__inner'));
      sec.classList.add('is-done');
      done.hidden = false;
      Flip.from(state, { duration: BEAT, ease: EASE.inout });
      gsap.from(done.children, { y: 30, autoAlpha: 0, stagger: 0.125, duration: REVEAL, ease: EASE.out });
      confetti($('[data-confetti]', sec));
      $('a, button', done)?.focus({ preventScroll: true });
      ScrollTrigger.refresh();
    }
  }

  // Canvas-2D confetti burst in brand colours (skipped when reduced).
  function confetti(canvas) {
    if (!canvas || reduced) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(2, devicePixelRatio || 1);
    const W = canvas.clientWidth, H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr; ctx.scale(dpr, dpr);
    const colors = ['#f5c133', '#151514', '#fefcf6', '#2ca763', '#ffe498'];
    const parts = Array.from({ length: 160 }, () => ({
      x: W / 2, y: H * 0.55, vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 16 - 6,
      w: 6 + Math.random() * 8, h: 8 + Math.random() * 10, r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
      c: colors[(Math.random() * colors.length) | 0],
    }));
    let frame = 0;
    (function tick() {
      ctx.clearRect(0, 0, W, H);
      parts.forEach((p) => {
        p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      if (++frame < 220) requestAnimationFrame(tick); else ctx.clearRect(0, 0, W, H);
    })();
  }

  /* ------------------------------------------------------------------
   * M11 Curtain wipe for dark sections (clip-path from bottom).
   * ------------------------------------------------------------------ */
  function initCurtains() {
    if (reduced) return;
    $$('[data-curtain]').forEach((sec) => {
      gsap.fromTo(sec, { clipPath: 'inset(12% 3% 0% 3% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 30%', scrub: 0.6 } });
    });
  }

  /* ------------------------------------------------------------------
   * M12 Accordion: <details name> already gives "one open"; CSS animates
   * height. Here: fallback for browsers without the `name` attribute.
   * ------------------------------------------------------------------ */
  function initFaq() {
    if ('name' in HTMLDetailsElement.prototype) return;
    $$('[data-faq]').forEach((g) => g.addEventListener('toggle', (e) => {
      if (!e.target.open) return;
      $$('details', g).forEach((d) => { if (d !== e.target) d.open = false; });
    }, true));
  }

  /* ------------------------------------------------------------------
   * M13 Card tilt (≤6°) + M14 custom cursor — fine pointers only.
   * ------------------------------------------------------------------ */
  function initTilt() {
    if (!finePointer || reduced) return;
    $$('[data-tilt]').forEach((el) => {
      if (el.closest('[data-track]') && isDesktop()) return; // track cards rotate via scroll
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.4, ease: 'power3.out' });
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.4, ease: 'power3.out' });
      const img = $('img', el);
      gsap.set(el, { transformPerspective: 900 });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 12); rx(-((e.clientY - r.top) / r.height - 0.5) * 12);
        if (img) gsap.to(img, { scale: 1.06, duration: 0.4, overwrite: 'auto' });
      });
      el.addEventListener('pointerleave', () => { rx(0); ry(0); if (img) gsap.to(img, { scale: 1, duration: 0.4, overwrite: 'auto' }); });
    });
  }
  function initCursor() {
    const cur = $('[data-cursor]:not([data-cursor=""]).cursor') || $('.cursor');
    if (!cur || !finePointer || reduced) return;
    const label = $('[data-cursor-label]', cur);
    const xTo = gsap.quickTo(cur, 'x', { duration: 0.15, ease: 'power3' });
    const yTo = gsap.quickTo(cur, 'y', { duration: 0.15, ease: 'power3' });
    document.body.classList.add('has-cursor');
    addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); cur.classList.add('is-on'); }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.remove('is-on'));
    document.addEventListener('pointerover', (e) => {
      const t = e.target.closest('[data-cursor]:not(.cursor)');
      cur.classList.toggle('is-big', !!t);
      if (t) label.textContent = t.dataset.cursor || 'Ansehen';
    });
  }

  /* ------------------------------------------------------------------
   * Tags: circle fill grows from the click point (sets --cx/--cy).
   * ------------------------------------------------------------------ */
  document.addEventListener('pointerdown', (e) => {
    const t = e.target.closest('.tag');
    if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty('--cx', `${e.clientX - r.left}px`);
    t.style.setProperty('--cy', `${e.clientY - r.top}px`);
  });
  const selectTag = (group, active) => group.forEach((b) => b.setAttribute('aria-pressed', String(b === active)));

  /* ------------------------------------------------------------------
   * M15 Flip filter — course list (Kindertanz page).
   * ------------------------------------------------------------------ */
  function initCourseFilter() {
    $$('[data-flip-filter]').forEach((bar) => {
      const list = $(bar.dataset.flipFilter);
      const items = $$('[data-item]', list), empty = $('[data-empty]', list);
      const btns = $$('[data-filter]', bar);
      const apply = (val, src) => {
        selectTag(btns, src);
        const state = Flip.getState(items);
        let shown = 0;
        items.forEach((it) => { const ok = val === 'all' || it.dataset.groups.split(' ').includes(val); it.hidden = !ok; if (ok) shown++; });
        if (empty) empty.hidden = shown > 0;
        Flip.from(state, { duration: reduced ? 0 : BEAT, ease: EASE.inout, stagger: 0.03, absolute: true, onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: UI }), onLeave: (els) => gsap.to(els, { autoAlpha: 0, duration: UI }), onComplete: () => ScrollTrigger.refresh() });
      };
      btns.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter, b)));
      $('[data-filter-reset]', list)?.addEventListener('click', () => apply('all', btns[0]));
    });
  }

  /* Kursplan: non-matching slots dim (opacity .15, scale .96). */
  function initPlan() {
    const plan = $('[data-plan]');
    if (!plan) return;
    const btns = $$('[data-plan-filter]', plan), slots = $$('[data-plan-slot]', plan);
    const count = $('[data-plan-count]', plan), empty = $('[data-plan-empty]', plan), week = $('[data-plan-week]', plan);
    const apply = (val, src) => {
      selectTag(btns, src);
      let n = 0;
      slots.forEach((s) => { const ok = val === 'all' || s.dataset.planSlot === val; s.classList.toggle('is-dim', !ok); s.toggleAttribute('inert', !ok); if (ok) n++; });
      count.textContent = `${n} ${n === 1 ? 'Kurs' : 'Kurse'}`;
      empty.hidden = n > 0; week.hidden = n === 0;
      ScrollTrigger.refresh();
    };
    btns.forEach((b) => b.addEventListener('click', () => apply(b.dataset.planFilter, b)));
    $('[data-plan-reset]', plan)?.addEventListener('click', () => apply('all', btns[0]));
  }

  /* Mediathek: Flip filter + <dialog> lightbox with keyboard nav. */
  function initMedia() {
    const media = $('[data-media]');
    if (!media) return;
    const btns = $$('[data-media-filter]', media), items = $$('[data-media-item]', media);
    const count = $('[data-media-count]', media), empty = $('[data-media-empty]', media);
    const apply = (val, src) => {
      selectTag(btns, src);
      const state = Flip.getState(items);
      let n = 0;
      items.forEach((it) => { const ok = val === 'all' || it.dataset.mediaItem.split(' ').includes(val); it.hidden = !ok; if (ok) n++; });
      count.textContent = `${n} ${n === 1 ? 'Beitrag' : 'Beiträge'}`;
      empty.hidden = n > 0;
      Flip.from(state, { duration: reduced ? 0 : BEAT, ease: EASE.inout, stagger: 0.03, onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: UI }), onComplete: () => ScrollTrigger.refresh() });
    };
    btns.forEach((b) => b.addEventListener('click', () => apply(b.dataset.mediaFilter, b)));
    $('[data-media-reset]', media)?.addEventListener('click', () => apply('all', btns[0]));
    // Demo of the empty state (Figma 64:3314): "Videos" currently has entries; the state shows for any empty filter.

    const dlg = $('[data-lightbox-dialog]');
    const im = $('[data-lightbox-img]', dlg), cap = $('[data-lightbox-cap]', dlg), cnt = $('[data-lightbox-count]', dlg);
    let idx = 0, opener = null;
    const visible = () => items.filter((it) => !it.hidden);
    const show = (i) => {
      const list = visible(); idx = (i + list.length) % list.length;
      const src = $('img', list[idx]);
      im.src = src.currentSrc || src.src; im.alt = src.alt;
      cap.textContent = $('.masonry__cap', list[idx]).textContent;
      cnt.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
      if (!reduced) gsap.fromTo(im, { autoAlpha: 0, scale: 0.97 }, { autoAlpha: 1, scale: 1, duration: UI, ease: EASE.out });
    };
    media.addEventListener('click', (e) => {
      const b = e.target.closest('[data-lightbox]');
      if (!b) return;
      opener = b;
      show(visible().indexOf(b.closest('[data-media-item]')));
      dlg.showModal(); lenis?.stop();
    });
    $('[data-lightbox-close]', dlg).addEventListener('click', () => dlg.close());
    $('[data-lightbox-prev]', dlg).addEventListener('click', () => show(idx - 1));
    $('[data-lightbox-next]', dlg).addEventListener('click', () => show(idx + 1));
    dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.classList.contains('lightbox__inner')) dlg.close(); });
    dlg.addEventListener('close', () => { lenis?.start(); opener?.focus(); });

    // Reel feature video: play only on click (no autoplay on this page).
    const rv = $('[data-reel-video]'), rt = $('[data-reel-toggle]');
    rt?.addEventListener('click', () => {
      const sec = rt.closest('.reel-feature');
      if (rv.paused) { rv.play(); sec.classList.add('is-playing'); rt.setAttribute('aria-label', 'Video pausieren'); rt.innerHTML = rt.innerHTML.replace(/<svg[\s\S]*<\/svg>/, pauseSvg()); }
      else { rv.pause(); sec.classList.remove('is-playing'); rt.setAttribute('aria-label', 'Video abspielen'); rt.innerHTML = rt.innerHTML.replace(/<svg[\s\S]*<\/svg>/, playSvg()); }
    });
  }
  const pauseSvg = () => '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  const playSvg = () => '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';

  /* ------------------------------------------------------------------
   * M16 Forms: validation with shake + help text, success panel.
   * Demo only — nothing is sent anywhere.
   * ------------------------------------------------------------------ */
  function fieldError(field, on) {
    const wrap = field.closest('.field');
    if (!wrap) return;
    const help = $('.field__help', wrap);
    wrap.classList.toggle('is-error', on);
    field.setAttribute('aria-invalid', String(on));
    if (help?.dataset.errorText) {
      if (!help.dataset.orig) help.dataset.orig = help.textContent;
      help.textContent = on ? help.dataset.errorText : help.dataset.orig;
      if (!help.id) help.id = `h-${Math.random().toString(36).slice(2, 8)}`;
      field.setAttribute('aria-describedby', help.id);
    }
    if (on && !reduced) gsap.fromTo(wrap, { x: 0 }, { keyframes: { x: [-6, 6, -6, 6, 0] }, duration: 0.3, ease: 'none' });
  }
  function validate(fields) {
    let firstBad = null;
    fields.forEach((f) => { const ok = f.checkValidity(); fieldError(f, !ok); if (!ok && !firstBad) firstBad = f; });
    firstBad?.focus();
    return !firstBad;
  }
  function initForms() {
    $$('form[data-form]').forEach((form) => {
      const fields = $$('.field__input', form);
      fields.forEach((f) => f.addEventListener('blur', () => { if (f.value) fieldError(f, !f.checkValidity()); }));
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validate(fields)) return;
        success(form);
      });
    });
    // Kontakt: 3-step booking form
    const bk = $('[data-booking]');
    if (!bk) return;
    const steps = $$('[data-step]', bk), dots = $$('[data-step-dot]', bk), err = $('[data-booking-error]', bk);
    let cur = 0;
    const go = (i) => {
      steps[cur].hidden = true; cur = i; steps[cur].hidden = false;
      dots.forEach((d, k) => { d.classList.toggle('is-on', k === cur); d.classList.toggle('is-done', k < cur); });
      err.hidden = true; bk.classList.remove('is-error');
      if (!reduced) gsap.from(steps[cur], { x: 24, autoAlpha: 0, duration: UI, ease: EASE.out });
      $('legend', steps[cur]).setAttribute('tabindex', '-1'); $('legend', steps[cur]).focus();
    };
    const groupOk = (step) => {
      const radios = $$('input[type=radio]', step), boxes = $$('input[name=tage]', step), consent = $('input[name=datenschutz]', step);
      const help = $('.field__help--group', step);
      let ok = true;
      if (radios.length) ok = radios.some((r) => r.checked);
      if (boxes.length) ok = boxes.some((b) => b.checked);
      if (consent) ok = consent.checked;
      if (help) { help.textContent = ok ? '' : help.dataset.errorText; help.classList.toggle('is-shown', !ok); }
      if (!ok && !reduced) gsap.fromTo(help?.previousElementSibling || step, { x: 0 }, { keyframes: { x: [-6, 6, -6, 6, 0] }, duration: 0.3 });
      return ok;
    };
    const stepValid = () => {
      const fieldsOk = validate($$('.field__input', steps[cur]).filter((f) => f.required || f.value));
      const gOk = groupOk(steps[cur]);
      const ok = fieldsOk && gOk;
      err.hidden = ok; bk.classList.toggle('is-error', !ok);
      return ok;
    };
    bk.addEventListener('click', (e) => {
      if (e.target.closest('[data-step-next]') && stepValid()) go(cur + 1);
      if (e.target.closest('[data-step-prev]')) go(cur - 1);
    });
    bk.addEventListener('change', () => { if (bk.classList.contains('is-error')) { groupOk(steps[cur]); } });
    bk.addEventListener('submit', (e) => { e.preventDefault(); if (stepValid()) success(bk); });
  }
  function success(form) {
    const panel = $('[data-form-success]', form);
    const submit = $('[type=submit]', form);
    const finish = () => {
      form.classList.add('is-sent'); panel.hidden = false;
      if (!reduced) gsap.from(panel.children, { y: 24, autoAlpha: 0, stagger: 0.1, duration: REVEAL, ease: EASE.out });
      panel.setAttribute('tabindex', '-1'); panel.focus();
      confetti($('[data-confetti]', form));
      ScrollTrigger.refresh();
    };
    if (submit && !reduced) {
      // Button morphs into a check before the panel opens.
      submit.disabled = true;
      gsap.to($('.btn__label', submit), { autoAlpha: 0, duration: 0.15, onComplete: () => { $('.btn__label', submit).textContent = 'Gesendet'; gsap.to($('.btn__label', submit), { autoAlpha: 1, duration: 0.15 }); } });
      setTimeout(finish, 600);
    } else finish();
  }

  /* ------------------------------------------------------------------
   * Home: age navigator — ruler fill + card rendered from JSON.
   * ------------------------------------------------------------------ */
  function initAgeNav() {
    const ruler = $('[data-age-ruler]');
    if (!ruler) return;
    const data = JSON.parse($('[data-age-data]').textContent);
    const card = $('[data-age-card]'), fill = $('[data-ruler-fill]'), btns = $$('[data-age]', ruler);
    const esc = (s) => s; // data is authored by us (build time), already HTML-safe
    const render = (a, animate) => {
      card.innerHTML = `<article class="age-card">
        <div class="age-card__body">
          <div class="age-card__head"><h3 class="t-h2">${esc(a.title)}</h3><span class="ccard__age">${esc(a.age)}</span></div>
          <p class="age-card__text t-body-l">${esc(a.text)}</p>
          <dl class="ccard__facts">
            <div class="ccard__fact"><dt>Wann</dt><dd>${esc(a.when)}</dd></div>
            <div class="ccard__fact"><dt>Trainer</dt><dd>${esc(a.trainer)}</dd></div>
            <div class="ccard__fact"><dt>Preis</dt><dd>${esc(a.price)}</dd></div>
          </dl>
          <div class="btns"><a class="btn" href="kontakt.html#anfrage"><span class="btn__label">Probestunde sichern</span><span class="btn__circle">${arrowSvg()}</span></a><a class="btn btn--secondary" href="${a.href}"><span class="btn__label">Mehr zu ${esc(a.title)}</span><span class="btn__circle">${arrowSvg()}</span></a></div>
        </div>
        <div class="age-card__media"><img src="img/${a.image}.webp" alt="" width="800" height="600" decoding="async"></div>
      </article>`;
      if (animate && !reduced) {
        gsap.from(card.querySelector('.age-card__media'), { clipPath: 'inset(0 0 0 100%)', duration: REVEAL, ease: EASE.out });
        gsap.from(card.querySelectorAll('.age-card__body > *'), { y: 24, autoAlpha: 0, stagger: 0.06, duration: BEAT, ease: EASE.out });
      }
    };
    const select = (b, animate) => {
      selectTag(btns, b);
      const i = btns.indexOf(b);
      fill.style.setProperty('width', `${((i + 0.5) / btns.length) * 100}%`);
      render(data[i], animate);
    };
    btns.forEach((b) => b.addEventListener('click', () => select(b, true)));
    select(btns.find((b) => b.getAttribute('aria-pressed') === 'true') || btns[0], false);
  }
  const arrowSvg = () => '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ------------------------------------------------------------------
   * Home hero (M02): wordmark video scales towards the header logo on
   * scroll; pause/play toggle for the video (WCAG 2.2.2).
   * ------------------------------------------------------------------ */
  function initHeroHome() {
    const hero = $('[data-hero-home]');
    if (!hero) return;
    const wm = $('[data-wordmark]', hero), video = $('[data-hero-video]', hero), toggle = $('[data-video-toggle]', hero);
    if (reduced) { video?.pause(); video?.removeAttribute('autoplay'); }
    toggle?.addEventListener('click', () => {
      if (video.paused) { video.play(); toggle.setAttribute('aria-label', 'Video pausieren'); toggle.innerHTML = pauseSvg(); }
      else { video.pause(); toggle.setAttribute('aria-label', 'Video abspielen'); toggle.innerHTML = playSvg(); }
    });
    if (reduced) { toggle.innerHTML = playSvg(); toggle.setAttribute('aria-label', 'Video abspielen'); return; }
    // Intro: wordmark rises in, dancer drops in.
    gsap.from(wm, { yPercent: 12, autoAlpha: 0, duration: 1.2, ease: EASE.out });
    gsap.from('.hero-home__dancer', { y: 80, autoAlpha: 0, duration: 1.2, ease: EASE.out, delay: 0.25 });
    // Scroll: wordmark shrinks and drifts up (stage → header logo feel).
    gsap.to(wm, { scale: 0.55, yPercent: -18, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 } });
    // Pause video when hero is off-screen.
    ScrollTrigger.create({ trigger: hero, start: 'top bottom', end: 'bottom top', onToggle: (st) => { if (!video || toggle.getAttribute('aria-label') === 'Video abspielen') return; st.isActive ? video.play().catch(() => {}) : video.pause(); } });
  }

  /* Scroll cue + count-in rows: 5-6-7-8 light up on the beat. */
  function initCountins() {
    if (reduced) return;
    const groups = [...$$('[data-countin]').map((g) => $$('span', g)), $$('[data-cue]')].filter((g) => g.length);
    groups.forEach((spans) => {
      let i = 0;
      const tick = () => { spans.forEach((s, k) => s.classList.toggle('is-on', k === i)); i = (i + 1) % spans.length; };
      let id = null;
      const el = spans[0].parentElement;
      ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (st) => { clearInterval(id); if (st.isActive) id = setInterval(tick, BEAT * 1000); } });
    });
  }

  /* Footer: giant wordmark rises in as the page ends. */
  function initFooter() {
    const mark = $('[data-footer-mark]');
    if (!mark || reduced) return;
    gsap.fromTo(mark.firstElementChild, { yPercent: 60 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: mark, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 } });
  }

  /* 2-click consent placeholders (YouTube / Google Maps): nothing loads before a click. */
  function initConsent() {
    $$('[data-map-load]').forEach((b) => b.addEventListener('click', () => {
      const box = b.closest('[data-map-consent]');
      box.innerHTML = '<iframe title="Karte: Tanzschule Amaro, Badenstedter Str. 132, Hannover" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Badenstedter+Str.+132,+30455+Hannover&output=embed"></iframe>';
    }));
    $$('[data-consent-video]').forEach((b) => b.addEventListener('click', () => {
      const p = b.closest('.reel-card__consent');
      p.innerHTML = '<p class="t-caption">Video folgt – der Link wird noch eingefügt.</p>';
    }));
    $$('[data-reel-play]').forEach((b) => b.addEventListener('click', () => { location.href = 'mediathek.html#reel'; }));
  }

  /* ------------------------------------------------------------------ */
  initHeroHome();
  initAgeNav();
  initReveals();
  initInk();
  initTracks();
  initCounts();
  initDraw();
  initStickers();
  initMarquees();
  initHold();
  initCurtains();
  initFaq();
  initTilt();
  initCursor();
  initCourseFilter();
  initPlan();
  initMedia();
  initForms();
  initCountins();
  initFooter();
  initConsent();

  // Re-measure after images/fonts settle (pins depend on layout).
  addEventListener('load', () => ScrollTrigger.refresh());
  // Deep links (#anfrage etc.) land below the fixed header.
  if (location.hash) {
    const t = document.getElementById(location.hash.slice(1));
    if (t) addEventListener('load', () => setTimeout(() => scrollToTarget(t), 100));
  }

  // Minimal behaviour when GSAP is missing: menu + forms still usable.
  function initNoMotionBasics() {
    const b = document.querySelector('[data-burger]'), m = document.querySelector('[data-mnav]');
    b?.addEventListener('click', () => { const open = !m.classList.contains('is-open'); m.classList.toggle('is-open', open); m.inert = !open; document.body.classList.toggle('menu-open', open); b.setAttribute('aria-expanded', String(open)); });
  }
})();
