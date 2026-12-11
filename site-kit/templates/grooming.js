/* grooming.js: site behaviours for the photo-led "grooming" template.
   Runs after _shared/premium2.js (which sets up Lenis, ScrollTrigger sync, cursor, reveals, footer FX). */
(function () {
  const D = document, H = D.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lenis = window.__lenis || null;
  const hasGSAP = !!(window.gsap && window.ScrollTrigger);
  const $ = (s, r) => (r || D).querySelector(s);
  const $$ = (s, r) => [...(r || D).querySelectorAll(s)];
  let refreshTimer = 0;
  // touch devices scroll natively (no Lenis smoothing): pin-free layouts there, and ignore toolbar resizes
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (hasGSAP) ScrollTrigger.config({ ignoreMobileResize: true });
  const refresh = () => { if (!hasGSAP) return; clearTimeout(refreshTimer); refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120); };

  /* ---------------- loader: four dogs rise over the hill, then the curtain lifts ---------------- */
  const L = $('#loader');
  function startSite() {
    H.classList.remove('is-loading');
    D.body.classList.add('ready');
    if (lenis) lenis.start();
    refresh();
  }
  if (L) {
    if (lenis) lenis.stop();
    H.classList.add('is-loading');
    let seen = false;
    try { seen = sessionStorage.getItem('ff_seen') === '1'; sessionStorage.setItem('ff_seen', '1'); } catch (e) {}
    const MIN = reduce ? 500 : (seen ? 1600 : 3300);
    const t0 = performance.now();
    let loaded = D.readyState === 'complete', done = false, shown = 0;
    addEventListener('load', () => { loaded = true; });
    const bar = $('.lbar i', L), pct = $('.lpct', L);
    if (seen) L.classList.add('fast');
    requestAnimationFrame(() => L.classList.add('go'));
    const exit = () => {
      if (done) return; done = true;
      if (bar) bar.style.transform = 'scaleX(1)';
      if (pct) pct.textContent = '100';
      L.classList.add('out');
      setTimeout(startSite, reduce ? 80 : 620);
      setTimeout(() => L.remove(), reduce ? 400 : 1900);
    };
    (function tick(now) {
      if (done) return;
      const el = now - t0;
      const target = Math.min(loaded ? 100 : 92, (el / MIN) * 100);
      shown += (target - shown) * 0.1;
      if (bar) bar.style.transform = 'scaleX(' + (shown / 100).toFixed(4) + ')';
      if (pct) pct.textContent = String(Math.round(shown)).padStart(2, '0');
      if ((el >= MIN && loaded && shown > 98.6) || el > 8000) return exit();
      requestAnimationFrame(tick);
    })(t0);
    L.addEventListener('click', exit);
    setTimeout(exit, 9000);   // hard stop even if rAF is throttled (background tab)
  } else startSite();

  /* ---------------- nav + mobile CTA ---------------- */
  const nav = $('#nav'), mcta = $('.mcta');
  const endSeen = new Set();
  let nearEnd = false;
  if ('IntersectionObserver' in window) {
    const eio = new IntersectionObserver((es) => { es.forEach((e) => { e.isIntersecting ? endSeen.add(e.target) : endSeen.delete(e.target); }); nearEnd = endSeen.size > 0; onScroll(); }, { threshold: 0 });
    ['#visit', 'footer.foot'].forEach((s) => { const n = $(s); if (n) eio.observe(n); });
  }
  function onScroll() {
    const y = scrollY;
    nav.classList.toggle('solid', y > 40);
    if (mcta) mcta.classList.toggle('show', y > innerHeight * 0.85 && !nearEnd);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* anchor links glide with Lenis */
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = $(id); if (!t) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(t, { offset: id === '#top' ? 0 : -60, duration: 1.4 }); else t.scrollIntoView({ behavior: 'smooth' });
  }));

  /* ---------------- hero: the photo stack fans apart as you scroll away ---------------- */
  if (hasGSAP && !reduce) {
    const st = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 };
    gsap.to('.hp1', { yPercent: -14, ease: 'none', scrollTrigger: st });
    gsap.to('.hp2', { yPercent: -34, xPercent: -10, rotation: -5, ease: 'none', scrollTrigger: { ...st } });
    gsap.to('.hp3', { yPercent: -48, xPercent: 12, rotation: 5, ease: 'none', scrollTrigger: { ...st } });
    gsap.to('.hchip', { yPercent: 60, ease: 'none', scrollTrigger: { ...st } });
  }

  /* ---------------- pain headline: words light up as you read ---------------- */
  const scrub = $('.scrubtext');
  if (scrub) {
    (function wrap(node) {
      [...node.childNodes].forEach((ch) => {
        if (ch.nodeType === 3) {
          const frag = D.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) frag.appendChild(D.createTextNode(part));
            else { const s = D.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); }
          });
          node.replaceChild(frag, ch);
        } else if (ch.nodeType === 1) wrap(ch);
      });
    })(scrub);
    const words = $$('.w', scrub);
    if (hasGSAP && !reduce) {
      ScrollTrigger.create({
        trigger: scrub, start: 'top 82%', end: 'bottom 42%', scrub: true,
        onUpdate: (s) => { const p = s.progress * (words.length + 1); words.forEach((w, i) => { w.style.opacity = Math.min(1, Math.max(0.14, p - i)); }); },
      });
    } else words.forEach((w) => { w.style.opacity = 1; });
  }

  /* ---------------- pillars: sticky frame wipes to the active promise ---------------- */
  const pills = $$('.pill'), pimgs = $$('.pimg'), plabel = $('.plabel');
  let pCur = 0;
  function setPill(i) {
    if (i === pCur || !pimgs.length) return;
    pimgs.forEach((im, j) => { im.classList.remove('on', 'prev'); if (j === pCur) im.classList.add('prev'); });
    void pimgs[i].offsetWidth;
    pimgs[i].classList.add('on');
    pills.forEach((p, j) => p.classList.toggle('on', j === i));
    pCur = i;
    if (plabel) { $('.pl-n', plabel).textContent = pills[i].dataset.n; $('.pl-t', plabel).textContent = pills[i].dataset.t; }
  }
  if (pills.length && 'IntersectionObserver' in window) {
    const pio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setPill(+e.target.dataset.i); }), { rootMargin: '-46% 0px -46% 0px' });
    pills.forEach((p) => pio.observe(p));
  }

  /* ---------------- gallery: horizontal pan-lock through the lineup ---------------- */
  const gt = $('#gtrack'), gsec = $('#gallery'), gp = $('#gprog');
  if (gt && gsec) {
    if (hasGSAP && !reduce && finePointer && matchMedia('(min-width: 901px)').matches) {
      const dist = () => Math.max(0, gt.scrollWidth - innerWidth);
      const tween = gsap.to(gt, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: gsec, start: 'top top', end: () => '+=' + dist(), scrub: 0.7, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: (s) => { if (gp) gp.style.transform = 'scaleX(' + s.progress.toFixed(4) + ')'; },
        },
      });
      $$('.gimg img', gt).forEach((im) => {
        gsap.fromTo(im, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: im.closest('.gcard'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
      });
    } else gsec.classList.add('native');
  }

  /* ---------------- worries: accordion + sticky photo ---------------- */
  const wqs = $$('.wq'), wimgs = $$('.wimg'), wnum = $('#wnum');
  let wShown = 0;
  function showW(i) {
    if (i === wShown) return; wShown = i;
    wimgs.forEach((im, j) => im.classList.toggle('on', j === i));
    if (wnum) wnum.textContent = String(i + 1).padStart(2, '0');
  }
  const openIdx = () => wqs.findIndex((q) => q.classList.contains('open'));
  wqs.forEach((q, i) => {
    const btn = $('.wbtn', q);
    btn.addEventListener('click', () => {
      const willOpen = !q.classList.contains('open');
      wqs.forEach((o, j) => { const on = j === i ? willOpen : false; o.classList.toggle('open', on); $('.wbtn', o).setAttribute('aria-expanded', on ? 'true' : 'false'); });
      showW(willOpen ? i : Math.max(0, openIdx()));
      if (willOpen && lenis) {
        const top = q.getBoundingClientRect().top;
        if (top < 80 || top > innerHeight * 0.6) setTimeout(() => lenis.scrollTo(q, { offset: -110, duration: 1 }), 60);
      }
      setTimeout(refresh, 700);
    });
    q.addEventListener('mouseenter', () => showW(i));
    q.addEventListener('mouseleave', () => { const o = openIdx(); if (o >= 0) showW(o); });
  });

  /* ---------------- reviews: auto-rotating, draggable, momentum carousel ---------------- */
  const rc = $('#rc'), rt = $('#rtrack');
  if (rc && rt) {
    const BASE = reduce ? 0 : -0.04;          // px per ms, drifts left
    /* Each card is its own small GPU layer, moved and wrapped individually: no giant
       duplicated track to re-rasterize, and no mask layer to recomposite every frame. */
    const cards = [...rt.querySelectorAll('.rcard')];
    let x = 0, v = BASE, dragging = false, hover = false, visible = true, target = null, half = 0, lastX = 0, lastT = 0, moved = 0, prev = performance.now();
    let lefts = [], cw = 0, vw = 0, running = false;
    function paint() {
      const r = window.devicePixelRatio || 1;
      for (let i = 0; i < cards.length; i++) {
        let p = ((lefts[i] + x + cw) % half + half) % half - cw;      // wrap into [-cw, half - cw)
        p = Math.round(p * r) / r;                                    // whole device pixels: crisp text
        const w = cw - 20, vis = (Math.min(vw, p + w) - Math.max(0, p)) / w;   // share of the card on screen
        const o = Math.max(0, Math.min(1, (vis - 0.05) / 0.8));
        const s = cards[i].style;
        s.transform = 'translate3d(' + (p - lefts[i]) + 'px,0,0)';
        s.opacity = o < 1 ? (o * o * (3 - 2 * o)).toFixed(3) : '';
      }
    }
    const measure = () => {
      cards.forEach((c) => { c.style.transform = ''; });
      lefts = cards.map((c) => c.offsetLeft); cw = cards[0] ? cards[0].offsetWidth + 20 : 420;
      half = rt.scrollWidth + 20; vw = rc.clientWidth;
      paint();
    };
    measure(); addEventListener('resize', measure);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(measure);
    addEventListener('load', measure);
    const start = () => { if (!running) { running = true; prev = performance.now(); requestAnimationFrame(loop); } };
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => es.forEach((e) => { visible = e.isIntersecting; if (visible) start(); }), { rootMargin: '100px' }).observe(rc);
    const wrapX = () => { if (half <= 0) return; while (x <= -half) { x += half; if (target !== null) target += half; } while (x > 0) { x -= half; if (target !== null) target -= half; } };
    function loop(now) {
      if (!visible) { running = false; return; }                     // sleeps while off screen
      const dt = Math.min(48, now - prev); prev = now;
      if (!dragging) {
        if (target !== null) { const d = target - x; x += d * 0.14; if (Math.abs(d) < 0.4) { x = target; target = null; v = 0; } }
        else { const want = hover ? BASE * 0.15 : BASE; v += (want - v) * 0.035; x += v * dt; }
        wrapX(); paint();
      }
      requestAnimationFrame(loop);
    }
    start();
    rc.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      dragging = true; target = null; moved = 0; lastX = e.clientX; lastT = performance.now(); v = 0;
      rc.setPointerCapture(e.pointerId); rc.classList.add('drag');
    });
    rc.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const now = performance.now(), dx = e.clientX - lastX, dtt = Math.max(1, now - lastT);
      x += dx; moved += Math.abs(dx); v = 0.75 * (dx / dtt) + 0.25 * v; lastX = e.clientX; lastT = now;
      wrapX(); paint();
    });
    const up = () => { if (!dragging) return; dragging = false; rc.classList.remove('drag'); v = Math.max(-2.2, Math.min(2.2, v)); };
    rc.addEventListener('pointerup', up); rc.addEventListener('pointercancel', up); rc.addEventListener('lostpointercapture', up);
    rc.addEventListener('mouseenter', () => { hover = true; });
    rc.addEventListener('mouseleave', () => { hover = false; });
    const stepW = () => { const c = $('.rcard', rt); return c ? c.getBoundingClientRect().width + 20 : 400; };
    const nudge = (dir) => { target = (target === null ? x : target) + dir * stepW(); };
    $('#rprev') && $('#rprev').addEventListener('click', () => nudge(1));
    $('#rnext') && $('#rnext').addEventListener('click', () => nudge(-1));
    rc.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { e.preventDefault(); nudge(1); } if (e.key === 'ArrowRight') { e.preventDefault(); nudge(-1); } });
  }

  /* ---------------- clip reveals ---------------- */
  if ('IntersectionObserver' in window) {
    const cio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); cio.unobserve(e.target); } }), { threshold: 0.18 });
    $$('[data-clip]').forEach((n) => cio.observe(n));
  } else $$('[data-clip]').forEach((n) => n.classList.add('in'));

  /* ---------------- footer: extra fireflies drifting under the aurora ---------------- */
  const foot = $('footer.foot .sky');
  if (foot && !reduce) {
    for (let i = 0; i < 18; i++) {
      const s = D.createElement('span'); s.className = 'ffly';
      s.style.left = (3 + Math.random() * 94) + '%';
      s.style.top = (18 + Math.random() * 60) + '%';
      s.style.animationDuration = (7 + Math.random() * 8).toFixed(1) + 's, ' + (2 + Math.random() * 3).toFixed(1) + 's';
      s.style.animationDelay = (-Math.random() * 10).toFixed(1) + 's, ' + (-Math.random() * 4).toFixed(1) + 's';
      foot.appendChild(s);
    }
  }

  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
  addEventListener('load', refresh);
})();
