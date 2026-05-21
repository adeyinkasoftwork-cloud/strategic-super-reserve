// =============== SSR v3 — Scroll Choreography ===============
(function () {
  'use strict';

  // ===== LOADER =====
  const loader = document.querySelector('.loader');
  const loaderBar = document.querySelector('.loader__bar');
  const loaderPct = document.querySelector('.loader__pct');
  let loadProgress = 0;
  const loadInterval = setInterval(() => {
    loadProgress += Math.random() * 18 + 4;
    if (loadProgress >= 100) loadProgress = 100;
    loaderBar.style.width = loadProgress + '%';
    loaderPct.textContent = Math.floor(loadProgress) + '%';
    if (loadProgress >= 100) {
      clearInterval(loadInterval);
      setTimeout(() => {
        loader.classList.add('done');
        document.body.style.overflow = '';
        initAll();
      }, 400);
    }
  }, 120);
  document.body.style.overflow = 'hidden';

  function initAll() {
    initNav();
    initProgress();
    initSplitText();
    initReveals();
    initSteps();
    initFAQ();
    initCopy();
    initGallery();
    initParallax();
    initCounters();
    initHeroVideo();
  }

  // ===== NAV =====
  function initNav() {
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
  }

  // ===== PROGRESS BAR =====
  function initProgress() {
    const bar = document.getElementById('progressBar');
    window.addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${Math.max(0, Math.min(1, window.scrollY / max))})`;
    }, { passive: true });
  }

  // ===== SPLIT TEXT REVEAL =====
  function initSplitText() {
    document.querySelectorAll('[data-split]').forEach(el => {
      // Split each line into words wrapped in spans
      const lines = el.querySelectorAll('.split-line');
      lines.forEach(line => {
        const text = line.textContent.trim();
        const words = text.split(/\s+/);
        line.innerHTML = words.map(w => {
          // Preserve .gold class for gold-colored words
          const isGold = el.dataset.splitGold && el.dataset.splitGold.split(',').some(g => w.toLowerCase().includes(g.toLowerCase()));
          return `<span class="split-word${isGold ? ' gold' : ''}">${w}&nbsp;</span>`;
        }).join('');
      });

      // Observe
      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            el.classList.add('in-view');
            io.unobserve(el);
          }
        });
      }, { threshold: 0.2 });
      io.observe(el);
    });

    // Also handle hero title which uses manual split-words
    const heroH = document.getElementById('heroH');
    if (heroH) {
      setTimeout(() => heroH.classList.add('in-view'), 100);
    }
  }

  // ===== REVEALS =====
  function initReveals() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
    document.querySelectorAll('[data-r]').forEach(el => io.observe(el));
  }

  // ===== STEPS BAR =====
  function initSteps() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    document.querySelectorAll('.step').forEach(el => io.observe(el));
  }

  // ===== FAQ =====
  function initFAQ() {
    document.querySelectorAll('.faq-item').forEach(item => {
      const btn = item.querySelector('.faq-q');
      btn.addEventListener('click', () => {
        item.classList.toggle('open');
        const icon = item.querySelector('.faq-icon');
        icon.textContent = item.classList.contains('open') ? '−' : '+';
      });
    });
  }

  // ===== COPY CA =====
  function initCopy() {
    const btn = document.getElementById('caCopy');
    const txt = document.getElementById('caText');
    if (!btn || !txt) return;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(txt.textContent.trim());
        btn.textContent = 'COPIED ✓';
        btn.classList.add('copied');
        setTimeout(() => { btn.textContent = 'COPY ADDRESS'; btn.classList.remove('copied'); }, 1800);
      } catch {
        const r = document.createRange(); r.selectNode(txt);
        getSelection().removeAllRanges(); getSelection().addRange(r);
      }
    });
  }

  // ===== GALLERY DRAG =====
  function initGallery() {
    const track = document.getElementById('galTrack');
    if (!track) return;
    let isDown = false, startX = 0, sl = 0;
    track.addEventListener('mousedown', e => { isDown = true; startX = e.pageX - track.offsetLeft; sl = track.scrollLeft; });
    window.addEventListener('mouseup', () => isDown = false);
    track.addEventListener('mouseleave', () => isDown = false);
    track.addEventListener('mousemove', e => {
      if (!isDown) return;
      e.preventDefault();
      track.scrollLeft = sl - (e.pageX - track.offsetLeft - startX) * 1.4;
    });
    track.addEventListener('wheel', e => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        track.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    }, { passive: false });
  }

  // ===== PARALLAX =====
  function initParallax() {
    const els = document.querySelectorAll('[data-p]');
    if (!els.length) return;
    const onScroll = () => {
      els.forEach(el => {
        const speed = parseFloat(el.dataset.p) || 0.12;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const offset = (window.innerHeight / 2 - center) * speed;
        el.style.transform = `translate3d(0, ${-offset}px, 0)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ===== COUNTER ANIMATION =====
  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCounter(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => io.observe(el));
  }

  function animateCounter(el) {
    const target = el.dataset.count;
    const prefix = el.dataset.pre || '';
    const suffix = el.dataset.suf || '';
    const num = parseFloat(target);
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const current = Math.round(num * ease);
      el.textContent = prefix + current + suffix;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ===== HERO VIDEO =====
  function initHeroVideo() {
    const video = document.getElementById('heroVideo');
    if (!video) return;
    video.playbackRate = 0.5; // 50% speed
    setTimeout(() => {
      video.play().catch(() => {});
    }, 800); // Short delay before starting
  }

  // ===== SMOOTH ANCHORS =====
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id === '#' || id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 50;
    window.scrollTo({ top, behavior: 'smooth' });
  });

})();
