(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function showToast(html, timeout = 8000) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = html;
    $('toast-root').appendChild(t);
    setTimeout(() => t.remove(), timeout);
  }

  // ── STRUCTURED DATA — series ItemList ──────────────────────────────
  // Google renders this JS-built page, but many other crawlers/scrapers
  // don't — so this ItemList gives any renderer-capable crawler an
  // explicit map of all 19 destinations. Each entry now points at its
  // own /destinations/*.html page (own meta tags + VideoObject schema)
  // rather than straight out to YouTube, now that those pages exist.
  (function injectSeriesStructuredData() {
    const itemList = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: SERIES.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE.siteUrl}/${destinationUrl(s)}`,
        name: `${s.title} — ${s.sub}`,
      })),
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(itemList);
    document.head.appendChild(script);
  })();

  // ── MARQUEES ──────────────────────────────────────────────────────
  // Fill the destination marquee from data, then duplicate each
  // sequence so the 50% translate loop is seamless.
  const marqueeSeq = $('marquee-seq');
  marqueeSeq.innerHTML = SERIES
    .map((s) => `<span>${s.flag} ${s.title}</span><span>·</span>`)
    .join('');

  ['ticker-seq', 'marquee-seq'].forEach((id) => {
    const seq = $(id);
    seq.parentElement.appendChild(seq.cloneNode(true));
  });

  // ── MOBILE MENU ───────────────────────────────────────────────────
  const burger = $('hdr-burger');
  const menu = $('mobile-menu');

  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  menu.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') burger.click();
  });

  // ── HERO — circular rotating carousel (3D ring) ───────────────────
  const heroDeck = SERIES; // every playlist takes a turn in the hero
  const RING_N = heroDeck.length;
  const RING_ANGLE = 360 / RING_N;
  const ring = $('hero-ring');
  let ringAngle = 0;         // current rotation (deg) — advances continuously
  let ringTarget = null;     // when set, ease toward this angle (click-to-front)
  let ringR = 0;
  let ringHover = false;
  const RING_SPEED = 7.2;     // deg/sec → ~50s per revolution, like the globe sheen
  const RING_SPACING = 1.32;  // >1 leaves gaps between the frames

  ring.innerHTML = heroDeck.map((s, i) => `
    <div class="ring-frame" data-i="${i}">
      <img src="${thumbUrl(s, 'hq')}" alt="${seriesAlt(s)}" decoding="async" />
      <span class="ring-label mono">${s.flag} ${s.title}</span>
      <button class="ring-play" aria-label="Play ${s.title}">▶</button>
      <button class="ring-close mono" aria-label="Close video" hidden>✕ CLOSE</button>
    </div>
  `).join('');

  const ringFrames = [...ring.children];
  const ringPlaying = () => ring.querySelector('iframe') !== null;
  const ringFrontIndex = () =>
    ((Math.round(-ringAngle / RING_ANGLE) % RING_N) + RING_N) % RING_N;

  let ringLastFront = -1;
  function layoutRing() {
    ringLastFront = -1;
    const w = ringFrames[0].offsetWidth;
    ringR = Math.round(((w / 2) / Math.tan(Math.PI / RING_N)) * RING_SPACING);
    ringFrames.forEach((f, i) => {
      f.dataset.base = `rotateY(${i * RING_ANGLE}deg) translateZ(${ringR}px)`;
      f.style.transform = f.dataset.base;
    });
  }

  function applyRing() {
    // no rotateX tilt: at this wheel radius even a few degrees drops the
    // front card ~150px into the hero text below
    ring.style.transform = `translateZ(${-ringR}px) rotateY(${ringAngle}deg)`;
    const front = ringFrontIndex();
    if (front === ringLastFront) return; // per-frame styles only change on front swap
    ringLastFront = front;
    ringFrames.forEach((f, i) => {
      const isFront = i === front;
      const rel = ((i * RING_ANGLE + ringAngle) % 360 + 360) % 360;
      const depth = Math.cos((rel * Math.PI) / 180); // 1 = front, -1 = back
      f.classList.toggle('is-front', isFront);
      f.classList.toggle('is-back', depth < -0.45);
      // the front frame leans out of the wheel toward the viewer
      f.style.transform = isFront
        ? `${f.dataset.base} translateZ(20px) scale(1.02)`
        : f.dataset.base;
    });
  }

  layoutRing();
  applyRing();
  window.addEventListener('resize', () => { layoutRing(); applyRing(); });

  // pause the spin while the pointer is over the stage so frames are clickable
  const stageEl = $('hero-stage');
  stageEl.addEventListener('mouseenter', () => { ringHover = true; });
  stageEl.addEventListener('mouseleave', () => { ringHover = false; });

  // subtle mouse tilt — the wheel leans toward the cursor (desktop only)
  if (window.matchMedia('(pointer: fine)').matches) {
    const heroEl = document.querySelector('.hero');
    heroEl.addEventListener('mousemove', (e) => {
      const r = stageEl.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      stageEl.style.transform = `rotateY(${(dx * 8).toFixed(2)}deg) rotateX(${(-dy * 5).toFixed(2)}deg)`;
    });
    heroEl.addEventListener('mouseleave', () => { stageEl.style.transform = ''; });
  }

  // continuous rotation — the same calm, constant motion as the globe
  let ringLast = null;
  function ringTick(ts) {
    const dt = ringLast == null ? 0 : Math.min((ts - ringLast) / 1000, 0.05);
    ringLast = ts;
    if (ringTarget !== null) {
      ringAngle += (ringTarget - ringAngle) * Math.min(1, dt * 6);
      if (Math.abs(ringTarget - ringAngle) < 0.15) { ringAngle = ringTarget; ringTarget = null; }
      applyRing();
    } else if (!ringHover && !ringPlaying() && !document.hidden) {
      ringAngle -= RING_SPEED * dt;
      applyRing();
    }
    requestAnimationFrame(ringTick);
  }
  requestAnimationFrame(ringTick);

  ring.addEventListener('click', (e) => {
    const frame = e.target.closest('.ring-frame');
    if (!frame) return;
    const i = Number(frame.dataset.i);

    if (e.target.closest('.ring-close')) {
      frame.querySelector('iframe')?.remove();
      frame.classList.remove('is-playing');
      frame.querySelector('.ring-close').hidden = true;
      const s = heroDeck[i];
      showToast(`ENJOYED ${s.flag} ${s.title.toUpperCase()}?
        <a href="${playlistUrl(s.id)}" target="_blank" rel="noopener noreferrer">WATCH THE FULL SERIES ↗</a>`);
      return;
    }

    if (frame.classList.contains('is-front')) {
      if (e.target.closest('.ring-play') && !frame.classList.contains('is-playing')) {
        const s = heroDeck[i];
        const iframe = document.createElement('iframe');
        iframe.src = `${embedUrl(s.id)}&rel=0&autoplay=1`;
        iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
        iframe.allowFullscreen = true;
        iframe.title = `${s.title} — playlist player`;
        frame.appendChild(iframe);
        frame.classList.add('is-playing');
        frame.querySelector('.ring-close').hidden = false;
      }
      return;
    }

    // clicking a side frame eases the wheel to bring it to the front
    let want = -i * RING_ANGLE;
    want += Math.round((ringAngle - want) / 360) * 360;
    ringTarget = want;
  });

  // ── HOT / SPOTLIGHT — rotating frames + inline player ─────────────
  const SPOTLIGHT = SERIES.filter((s) => s.spotlight);
  const ROTATE_MS = 6000;
  const TICK_MS = 50;

  let hotSeries = SERIES.find((s) => s.hot) || SERIES[0];
  let spotIndex = Math.max(0, SPOTLIGHT.indexOf(hotSeries));
  let spotProgress = 0;
  let spotPinned = false;   // true after picking a non-spotlight series (trending/shuffle)
  let spotHovered = false;

  function stopPlayback() {
    const poster = $('hot-poster');
    poster.querySelector('iframe')?.remove();
    poster.classList.remove('is-playing');
  }

  function isPlaying() {
    return $('hot-poster').classList.contains('is-playing');
  }

  function renderDots() {
    $('spot-dots').innerHTML = SPOTLIGHT.map((s, i) => `
      <button class="spot-dot${!spotPinned && i === spotIndex ? ' is-active' : ''}"
              role="tab" data-spot="${i}" aria-label="Show ${s.title}">
        <span class="spot-dot-fill"></span>
      </button>
    `).join('');
  }

  function setHot(s, { animate = true } = {}) {
    hotSeries = s;
    stopPlayback();
    spotProgress = 0;
    $('hot-thumb').src = thumbUrl(s, 'hq');
    $('hot-thumb').alt = seriesAlt(s);
    $('hot-flag').textContent = s.flag;
    const _badge = $('hot-badge');
    _badge.textContent = s.hot ? 'JUST DROPPED' : 'SERIES';
    _badge.classList.toggle('is-new', !!s.hot);
    $('hot-region').textContent = `${REGIONS[s.region]} — ${s.sub}`.toUpperCase();
    $('hot-title').textContent = s.title;
    $('hot-desc').textContent = s.desc;
    $('hot-watch').href = playlistUrl(s.id);
    renderDots();
    if (animate) {
      $('hot-card').animate(
        [
          { transform: 'translateX(24px)', opacity: 0.2 },
          { transform: 'translateX(0)', opacity: 1 },
        ],
        { duration: 320, easing: 'ease-out' }
      );
    }
  }

  function showSpot(i) {
    spotPinned = false;
    spotIndex = (i + SPOTLIGHT.length) % SPOTLIGHT.length;
    setHot(SPOTLIGHT[spotIndex]);
  }

  // Auto-rotation: a single interval drives both the progress fill on the
  // active dot and the advance. Paused while hovered, playing, pinned, or
  // when the tab is hidden.
  setInterval(() => {
    if (spotPinned || spotHovered || isPlaying() || document.hidden) return;
    spotProgress += TICK_MS / ROTATE_MS;
    if (spotProgress >= 1) {
      showSpot(spotIndex + 1);
      return;
    }
    const fill = $('spot-dots').querySelector('.spot-dot.is-active .spot-dot-fill');
    if (fill) fill.style.width = `${spotProgress * 100}%`;
  }, TICK_MS);

  $('hot-card').addEventListener('mouseenter', () => { spotHovered = true; });
  $('hot-card').addEventListener('mouseleave', () => { spotHovered = false; });

  $('spot-prev').addEventListener('click', () => showSpot(spotIndex - 1));
  $('spot-next').addEventListener('click', () => showSpot(spotIndex + 1));
  $('spot-dots').addEventListener('click', (e) => {
    const dot = e.target.closest('.spot-dot');
    if (dot) showSpot(Number(dot.dataset.spot));
  });

  function playHot() {
    const poster = $('hot-poster');
    if (poster.classList.contains('is-playing')) return;
    const iframe = document.createElement('iframe');
    iframe.src = `${embedUrl(hotSeries.id)}&rel=0&autoplay=1`;
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.title = `${hotSeries.title} — playlist player`;
    poster.appendChild(iframe);
    poster.classList.add('is-playing');
  }

  setHot(hotSeries, { animate: false });
  $('hot-play').addEventListener('click', playHot);
  $('hot-play-cta').addEventListener('click', () => {
    playHot();
    $('hot-poster').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  $('hot-shuffle').addEventListener('click', () => {
    const others = SERIES.filter((s) => s !== hotSeries);
    const pick = others[Math.floor(Math.random() * others.length)];
    spotPinned = !SPOTLIGHT.includes(pick);
    if (!spotPinned) spotIndex = SPOTLIGHT.indexOf(pick);
    setHot(pick);
  });

  // ── TRENDING CAROUSEL ─────────────────────────────────────────────
  const trendTrack = $('trend-track');
  const TRENDING = SERIES.slice(0, 8);

  trendTrack.innerHTML = TRENDING.map((s, i) => `
    <button class="trend-item" data-id="${s.id}" aria-label="Load ${s.title} in the spotlight player">
      <span class="trend-rank" aria-hidden="true">${i + 1}</span>
      <span class="trend-thumb">
        <img src="${thumbUrl(s, 'mq')}" alt="${seriesAlt(s)}" loading="lazy" decoding="async" />
      </span>
      <span class="trend-meta">
        <span class="trend-name">${s.flag} ${s.title}</span>
        <span class="trend-region">${REGIONS[s.region]}</span>
      </span>
    </button>
  `).join('');

  trendTrack.addEventListener('click', (e) => {
    const item = e.target.closest('.trend-item');
    if (!item) return;
    const s = SERIES.find((x) => x.id === item.dataset.id);
    spotPinned = !SPOTLIGHT.includes(s);
    if (!spotPinned) spotIndex = SPOTLIGHT.indexOf(s);
    setHot(s);
    $('hot-card').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  function trendStep() {
    return (trendTrack.querySelector('.trend-item')?.offsetWidth || 300) + 20;
  }
  $('trend-prev').addEventListener('click', () => trendTrack.scrollBy({ left: -trendStep(), behavior: 'smooth' }));
  $('trend-next').addEventListener('click', () => trendTrack.scrollBy({ left: trendStep(), behavior: 'smooth' }));

  // ── 5-YEAR JOURNEY REEL (auto-playing recap) ──────────────────────
  const START_YEAR = 2021; // channel start year — confirmed
  const COUNTRY_COUNT = new Set(SERIES.map((s) => s.flag)).size;
  const reelScenes = [
    { kind: 'intro', big: '5 Years<br>of Wander', sub: `Since ${START_YEAR} · Shreya &amp; Ravi`, dur: 3600 },
    ...SERIES.map((s) => ({
      kind: 'series',
      bg: thumbUrl(s, 'hq'),
      region: REGIONS[s.region],
      big: `${s.flag} ${s.title}`,
      sub: s.sub || '',
      dur: 2400,
    })),
    { kind: 'outro', bg: 'shravi.jpg', big: `${COUNTRY_COUNT} Countries<br>${SERIES.length} Series & Counting`, sub: 'The Place to Wander', cta: true, dur: 5600 },
  ];

  const reelScenesEl = $('reel-scenes');
  reelScenesEl.innerHTML = reelScenes.map((sc) => `
    <div class="reel-scene reel-scene-${sc.kind}">
      <div class="reel-bg${sc.bg ? '' : ' reel-bg-aurora'}"${sc.bg ? ` style="background-image:url('${sc.bg}')"` : ''}></div>
      <div class="reel-cap">
        ${sc.region ? `<span class="reel-region mono">${sc.region}</span>` : ''}
        <h3 class="reel-big">${sc.big}</h3>
        <p class="reel-sub mono">${sc.sub}</p>
        ${sc.cta ? `<a class="btn btn-yellow btn-sm reel-cta" href="${YOUTUBE.subscribe}" target="_blank" rel="noopener noreferrer">▶ SUBSCRIBE — JOIN THE JOURNEY</a>` : ''}
      </div>
    </div>
  `).join('');

  const reelEls = [...reelScenesEl.children];
  const reelFill = $('reel-progress-fill');
  const reelTcEl = $('reel-tc');
  const reelToggle = $('reel-toggle');
  const reelTotal = reelScenes.reduce((a, s) => a + s.dur, 0);
  const reelOffsets = reelScenes.reduce((acc, s, i) => {
    acc[i] = (acc[i - 1] || 0) + (i ? reelScenes[i - 1].dur : 0);
    return acc;
  }, {});

  let reelIdx = 0;
  let reelPaused = false;
  let reelHover = false;
  let reelTimer = null;
  let reelSceneStart = 0;
  let reelRemaining = reelScenes[0].dur;

  const fmt = (ms) => {
    const t = Math.floor(ms / 1000);
    return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
  };

  function reelRunFill(ms) {
    reelFill.style.transition = 'none';
    reelFill.style.width = `${((reelScenes[reelIdx].dur - ms) / reelScenes[reelIdx].dur) * 100}%`;
    void reelFill.offsetWidth;
    reelFill.style.transition = `width ${ms}ms linear`;
    reelFill.style.width = '100%';
  }

  function reelPlayScene(i, fromStart = true) {
    reelIdx = i;
    reelEls.forEach((el, idx) => el.classList.toggle('is-active', idx === i));
    reelRemaining = reelScenes[i].dur;
    reelSceneStart = performance.now();
    clearTimeout(reelTimer);
    if (reelPaused || reelHover) {
      reelFill.style.transition = 'none';
      reelFill.style.width = '0%';
      return;
    }
    reelRunFill(reelRemaining);
    reelTimer = setTimeout(() => reelPlayScene((i + 1) % reelScenes.length), reelRemaining);
  }

  function reelPause() {
    if (reelTimer) {
      reelRemaining -= performance.now() - reelSceneStart;
      clearTimeout(reelTimer);
      reelTimer = null;
    }
    const w = getComputedStyle(reelFill).width;
    reelFill.style.transition = 'none';
    reelFill.style.width = w;
  }

  function reelResume() {
    if (reelPaused || reelHover || reelTimer) return;
    reelSceneStart = performance.now();
    reelRunFill(Math.max(0, reelRemaining));
    reelTimer = setTimeout(() => reelPlayScene((reelIdx + 1) % reelScenes.length), Math.max(0, reelRemaining));
  }

  // running timecode for the reel-recorder aesthetic
  setInterval(() => {
    if (reelPaused || reelHover || document.hidden) return;
    const inScene = Math.min(reelScenes[reelIdx].dur, performance.now() - reelSceneStart);
    reelTcEl.textContent = fmt((reelOffsets[reelIdx] + inScene) % reelTotal);
  }, 250);

  reelToggle.addEventListener('click', () => {
    reelPaused = !reelPaused;
    reelToggle.textContent = reelPaused ? '►' : '❚❚';
    reelToggle.setAttribute('aria-label', reelPaused ? 'Play recap' : 'Pause recap');
    if (reelPaused) reelPause(); else reelResume();
  });

  const reelStageEl = $('reel-stage');
  reelStageEl.addEventListener('mouseenter', () => { reelHover = true; reelPause(); });
  reelStageEl.addEventListener('mouseleave', () => { reelHover = false; reelResume(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) reelPause(); else reelResume();
  });

  // start the reel only when it scrolls into view (saves work + feels intentional)
  let reelStarted = false;
  new IntersectionObserver((entries, obs) => {
    if (entries[0].isIntersecting && !reelStarted) {
      reelStarted = true;
      reelPlayScene(0);
      obs.disconnect();
    }
  }, { threshold: 0.35 }).observe(reelStageEl);

  // ── SERIES GRID ───────────────────────────────────────────────────
  const grid = $('grid');

  grid.innerHTML = SERIES.map((s) => `
    <a class="card" href="${playlistUrl(s.id)}" target="_blank" rel="noopener noreferrer"
       data-region="${s.region}" data-search="${(s.title + ' ' + s.sub + ' ' + REGIONS[s.region]).toLowerCase()}">
      <span class="card-region">${REGIONS[s.region]}</span>
      <div class="card-thumb">
        <img src="${thumbUrl(s, 'mq')}" alt="${seriesAlt(s)}" loading="lazy" decoding="async" />
      </div>
      <div class="card-body">
        <div class="card-title-row">
          <h3 class="card-title">${s.title}</h3>
          <span class="card-flag" aria-hidden="true">${s.flag}</span>
        </div>
        <p class="card-sub">${s.sub} <span class="card-arrow" aria-hidden="true">↗</span></p>
      </div>
    </a>
  `).join('');

  for (const card of grid.children) {
    card.style.setProperty('--card-tint', SERIES.find((s) => playlistUrl(s.id) === card.href).tint);
  }

  // ── FILTER + SEARCH ───────────────────────────────────────────────
  let activeFilter = 'all';
  let query = '';

  function applyFilters() {
    let visible = 0;
    for (const card of grid.children) {
      const show =
        (activeFilter === 'all' || card.dataset.region === activeFilter) &&
        card.dataset.search.includes(query);
      card.classList.toggle('is-hidden', !show);
      if (show) visible++;
    }
    $('grid-empty').hidden = visible > 0;
  }

  $('chips').addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    document.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    activeFilter = chip.dataset.filter;
    applyFilters();
  });

  $('search').addEventListener('input', (e) => {
    query = e.target.value.trim().toLowerCase();
    applyFilters();
  });

  // ── STAT COUNTERS ─────────────────────────────────────────────────
  function animateCount(el) {
    const target = Number(el.dataset.count);
    const start = performance.now();
    const dur = 900;
    (function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('[data-count]').forEach(animateCount);
      statsObserver.disconnect();
    });
  }, { threshold: 0.4 });
  statsObserver.observe($('stats'));

  // ── SCROLL REVEAL ─────────────────────────────────────────────────
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

  // ── FOOTER ────────────────────────────────────────────────────────
  // Links to each series' own destination page (internal, crawlable)
  // rather than straight out to YouTube — the grid/hero/trending cards
  // above still link out to YouTube directly, this is just the site's
  // internal link directory.
  $('footer-series').innerHTML = SERIES
    .map((s) => `<a href="${destinationUrl(s)}">${s.flag} ${s.title}</a>`)
    .join('');

  $('footer-regions').innerHTML = Object.entries(REGIONS)
    .map(([key, label]) => `<a href="#series" data-region-link="${key}">${label}</a>`)
    .join('');

  $('footer-regions').addEventListener('click', (e) => {
    const link = e.target.closest('[data-region-link]');
    if (!link) return;
    const chip = document.querySelector(`.chip[data-filter="${link.dataset.regionLink}"]`);
    if (chip) chip.click();
  });

  $('year').textContent = new Date().getFullYear();

  // ── STICKY SUBSCRIBE BAR ──────────────────────────────────────────
  // Deferred behind the cookie-consent decision (see below) so it never
  // stacks visually with the consent banner on first visit.
  let stickySubInitialized = false;
  function initStickySub() {
    if (stickySubInitialized) return;
    stickySubInitialized = true;
    const stickySub = $('sticky-sub');
    if (!sessionStorage.getItem('sub-bar-dismissed')) {
      new IntersectionObserver(([entry]) => {
        stickySub.hidden = entry.isIntersecting || !!sessionStorage.getItem('sub-bar-dismissed');
      }, { threshold: 0 }).observe($('top'));
    }
    $('sticky-sub-close').addEventListener('click', () => {
      stickySub.hidden = true;
      sessionStorage.setItem('sub-bar-dismissed', '1');
    });
  }

  // ── OUTBOUND CLICK TRACKING ───────────────────────────────────────
  // Records which section converts visitors to YouTube. No-ops until GA
  // is actually loaded (window.gtag stays undefined until consent).
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href*="youtube.com"]');
    if (!link || typeof window.gtag !== 'function') return;
    const block = link.closest('section, footer, header, .sticky-sub, .toast');
    gtag('event', 'youtube_click', {
      event_category: 'outbound',
      event_label: block?.id || block?.className?.split(' ')[0] || 'page',
      transport_type: 'beacon',
    });
  });

  // ── ANALYTICS (Google Analytics) ──────────────────────────────────
  function loadAnalytics() {
    if (!SITE.gaMeasurementId) return;
    const gtagScript = document.createElement('script');
    gtagScript.async = true;
    gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${SITE.gaMeasurementId}`;
    document.head.appendChild(gtagScript);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', SITE.gaMeasurementId);
  }

  // ── COMMENTS (Disqus) ─────────────────────────────────────────────
  function loadComments() {
    const root = $('comments-root');
    const fallback = $('comments-fallback');

    const shortname = (SITE.disqusShortname || '')
      .trim()
      .replace(/^https?:\/\//, '')
      .replace(/\/$/, '')
      .replace(/\.disqus\.com$/, '');

    if (!shortname || shortname.includes('disqus.com')) {
      fallback.hidden = false;
      return;
    }

    root.innerHTML = '<div id="disqus_thread"></div>';
    window.disqus_config = function () {
      this.page.url = SITE.siteUrl + (window.location.pathname || '/');
      this.page.identifier = 'shravi-home';
      this.page.title = document.title;
    };

    const embed = document.createElement('script');
    embed.src = `https://${shortname}.disqus.com/embed.js`;
    embed.async = true;
    embed.onerror = () => {
      root.innerHTML = '';
      fallback.hidden = false;
    };
    document.body.appendChild(embed);
  }

  // ── COOKIE CONSENT GATE ───────────────────────────────────────────
  // GA and Disqus both set cookies, so neither loads until the visitor
  // decides. Choice persists in localStorage; the "Cookie settings"
  // footer link lets them reopen the banner and change their mind.
  const CONSENT_KEY = 'cookie-consent'; // 'granted' | 'denied'
  const consentBanner = $('cookie-consent');

  function grantConsent() {
    localStorage.setItem(CONSENT_KEY, 'granted');
    consentBanner.hidden = true;
    loadAnalytics();
    loadComments();
    initStickySub();
  }

  function denyConsent() {
    localStorage.setItem(CONSENT_KEY, 'denied');
    consentBanner.hidden = true;
    $('comments-fallback').hidden = false;
    initStickySub();
  }

  $('cookie-accept').addEventListener('click', grantConsent);
  $('cookie-decline').addEventListener('click', denyConsent);
  $('cookie-manage').addEventListener('click', (e) => {
    e.preventDefault();
    consentBanner.hidden = false;
  });

  const existingConsent = localStorage.getItem(CONSENT_KEY);
  if (existingConsent === 'granted') {
    loadAnalytics();
    loadComments();
    initStickySub();
  } else if (existingConsent === 'denied') {
    $('comments-fallback').hidden = false;
    initStickySub();
  } else {
    consentBanner.hidden = false;
  }
})();

/* ── New video promo: click-to-play embed ── */
(function initNewVideo() {
  const NEWVID_ID = "sUXbhcJyazs";
  const poster = document.getElementById("newvid-poster");
  const playBtn = document.getElementById("newvid-play");
  const playCta = document.getElementById("newvid-play-cta");
  if (!poster || !playBtn) return;

  function playNewVideo() {
    if (poster.querySelector("iframe")) return;
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${NEWVID_ID}?autoplay=1`;
    iframe.title = "Secret Sunset Spot in Santorini — Akrotiri & Red Beach, Greece Ep 6";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    poster.innerHTML = "";
    poster.appendChild(iframe);
  }

  playBtn.addEventListener("click", playNewVideo);
  if (playCta) {
    playCta.addEventListener("click", () => {
      playNewVideo();
      poster.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
})();
