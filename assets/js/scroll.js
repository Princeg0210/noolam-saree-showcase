/* NOOLAM — scroll motion system
   One rAF loop, transforms and opacity only, no dependencies. */
(() => {
  'use strict';

  const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fineMQ = window.matchMedia('(pointer: fine)');
  let reduce = reduceMQ.matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const maxY = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

  /* ---------- 1. momentum scrolling (fine pointers only) ---------- */
  const canGlide = () => !reduce && fineMQ.matches && !('ontouchstart' in window);
  let targetY = window.scrollY, gliding = false, selfScroll = false;

  function glide() {
    const y = window.scrollY;
    const d = targetY - y;
    if (Math.abs(d) < 0.5) {
      selfScroll = true; window.scrollTo(0, targetY); selfScroll = false;
      gliding = false; return;
    }
    selfScroll = true;
    window.scrollTo(0, y + d * 0.14);
    selfScroll = false;
    requestAnimationFrame(glide);
  }

  const innerScrollable = el => (el.closest && el.closest('.look-track, .panel-list, .drawer, .modal, .detail, .film-col, [data-nosmooth]')) || document.body.classList.contains('locked');

  window.addEventListener('wheel', e => {
    if (!canGlide() || e.ctrlKey || innerScrollable(e.target)) return;
    e.preventDefault();
    let d = e.deltaY;
    if (e.deltaMode === 1) d *= 18; else if (e.deltaMode === 2) d *= window.innerHeight;
    targetY = clamp((gliding ? targetY : window.scrollY) + d, 0, maxY());
    if (!gliding) { gliding = true; requestAnimationFrame(glide); }
  }, { passive: false });

  window.addEventListener('scroll', () => {
    if (!selfScroll && !gliding) targetY = window.scrollY;
  }, { passive: true });
  window.addEventListener('resize', () => { targetY = clamp(targetY, 0, maxY()); });

  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    const y = clamp(el.getBoundingClientRect().top + window.scrollY, 0, maxY());
    if (canGlide()) {
      targetY = y;
      if (!gliding) { gliding = true; requestAnimationFrame(glide); }
    } else {
      window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    }
    history.replaceState(null, '', id);
  });

  /* ---------- 2. staggered section entries ---------- */
  const groupSel = [
    '.section .wrap', '.sec-head', '.arch-grid', '.look-stage', '.look-panel',
    '.silk-stage', '.silk-row', '.rail-shell', '.rack-foot', '.film-inner', '.reel-stage', '.reel-arc',
    '.bridal-stage', '.bridal-arc', '.bridal-info', '.weave-left', '.weave-cards', '.foot-grid', '.cta-band'
  ].join(',');
  const groups = Array.from(document.querySelectorAll(groupSel));
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      revealIO.unobserve(en.target);
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -8% 0px' });
  const groupSet = new Set(groups);
  groups.forEach(g => {
    g.classList.add('rv');
    Array.from(g.children).forEach(ch => {
      /* a nested group animates itself, and the rail staggers per saree */
      if (groupSet.has(ch) || Array.from(ch.children || []).some(c => groupSet.has(c) || c.classList.contains('rail-item'))) return;
      ch.classList.add('rvs');
      const media = ch.querySelector('img, picture, video, svg.img, .garment, .look-img');
      ch.style.setProperty('--rv-s', media ? '.75' : '.94');
    });
    revealIO.observe(g);
  });

  /* ---------- 3. parallax registry ---------- */
  const items = [];
  const add = (el, f, mode = 'y') => { if (el) items.push({ el, f, mode }); };

  const DAMP = 0.5; /* the zoom leads, parallax is seasoning */
document.querySelectorAll('[data-par]').forEach(el => add(el, (parseFloat(el.dataset.par) || 0) * DAMP));

  const railItems = Array.from(document.querySelectorAll('.rail-item'));
  railItems.forEach((el, i) => {
    el.classList.add('pre');
    el.style.setProperty('--i', i);
  });
  const railShell = document.querySelector('.rail-shell');
  if (railShell && railItems.length) {
    const rio = new IntersectionObserver(es => {
      es.forEach(en => {
        if (!en.isIntersecting) return;
        rio.disconnect();
        railItems.forEach((el, i) => setTimeout(() => el.classList.remove('pre'), i * 55));
      });
    }, { threshold: 0.12 });
    rio.observe(railShell);
  }

  document.querySelectorAll('.bridal-card').forEach((el, i) => add(el, i % 2 ? 0.065 : -0.055, 'var'));
  const lookStage = document.querySelector('.look-stage');
  if (lookStage) add(lookStage, 0.012, 'scale');
  const bridalArc = document.querySelector('.bridal-arc');
  if (bridalArc) add(bridalArc, 0.01, 'scale');

  /* ---------- 4. nav behaviour ---------- */
  const shell = document.querySelector('.nav-shell');
  const navEl = document.querySelector('.nav');
  let lastY = window.scrollY, navHidden = false;

  /* ---------- 5. magnetic pull ---------- */
  const mags = document.querySelectorAll('.btn, .edge-arrow, .round-btn, .heart-circle');
  mags.forEach(el => {
    el.addEventListener('pointermove', e => {
      if (reduce || !fineMQ.matches) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      el.style.setProperty('--mx', (dx * 7).toFixed(2) + 'px');
      el.style.setProperty('--my', (dy * 7).toFixed(2) + 'px');
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
    });
  });

  /* ---------- 6. ticker reacts to scroll direction ---------- */
  const tickerTrack = document.querySelector('#tickerTrack');
  let tickAnim = null;

  /* ---------- render loop ---------- */
  const heroCopy = document.querySelector('.hero-copy-wrap');
  const hero = document.querySelector('.hero');
  let dirty = true, lastSeen = -1;

  function render() {
    const vh = window.innerHeight;
    const y = window.scrollY;

    if (!reduce) {
      const rects = items.map(it => it.el.getBoundingClientRect());
      items.forEach((it, i) => {
        const r = rects[i];
        if (r.bottom < -vh * 0.4 || r.top > vh * 1.4) return;
        const t = clamp(((r.top + r.height / 2) - vh / 2) / (vh / 2), -1.5, 1.5);
        if (it.mode === 'scale') {
          it.el.style.setProperty('--sc', (1 + (1 - Math.abs(t)) * it.f).toFixed(4));
        } else {
          it.el.style.setProperty('--py', (-t * it.f * 100).toFixed(1) + 'px');
        }
      });

      if (heroCopy && hero) {
        const h = hero.offsetHeight || 1;
        const p = clamp(y / (h * 0.75), 0, 1);
        heroCopy.style.setProperty('--py', (-y * 0.07).toFixed(1) + 'px');
        heroCopy.style.setProperty('--po', (1 - p * 1.05).toFixed(3));
      }
    }

    if (shell && navEl) {
      const dy = y - lastY;
      if (Math.abs(dy) > 4) {
        const hide = dy > 0 && y > 280;
        if (hide !== navHidden) { navHidden = hide; shell.classList.toggle('is-hidden', hide); }
        lastY = y;
      }
      navEl.classList.toggle('is-tight', y > vh * 0.7);
    }

    if (tickerTrack) {
      if (!tickAnim) { const a = tickerTrack.getAnimations(); tickAnim = a[0] || null; }
      if (tickAnim && !reduce) {
        const dy = y - lastSeen;
        const want = clamp(1 + Math.abs(dy) / 90, 1, 2.2);
        tickAnim.playbackRate = dy === 0 ? lerp(tickAnim.playbackRate, 1, 0.06) : lerp(tickAnim.playbackRate, want, 0.18);
      }
    }
    lastSeen = y;
  }

  function tick() {
    const y = window.scrollY;
    if (y !== lastSeen || dirty) { dirty = false; render(); }
    else if (tickerTrack && tickAnim && Math.abs(tickAnim.playbackRate - 1) > 0.01) render();
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  reduceMQ.addEventListener('change', e => {
    reduce = e.matches;
    dirty = true;
    document.documentElement.classList.toggle('motion-off', reduce);
  });
  document.documentElement.classList.toggle('motion-off', reduce);
  window.addEventListener('load', () => { dirty = true; });
})();
