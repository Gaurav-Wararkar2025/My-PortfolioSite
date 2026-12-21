/* ==========================================================================
   INTERACTIVE EFFECTS & SHARED UTILITIES — js/effects.js
   Pure Vanilla JS (ES6+) | Zero Dependencies
   ========================================================================== */

window.PortfolioUI = (() => {
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Toast Notification ---------- */
  function toast(message, duration = 2800) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span class="toast__dot"></span><span>${escapeHtml(message)}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.classList.add('is-leaving');
      setTimeout(() => el.remove(), 280);
    }, duration);
  }

  /* ---------- Safe HTML Escaping ---------- */
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------- Copy to Clipboard ---------- */
  async function copyText(text, label = 'Copied to clipboard') {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      toast(label);
    } catch {
      toast('Could not copy automatically — please copy manually.');
    }
  }

  /* ---------- Data Binding from config.js ---------- */
  function applyProfileBindings(cfg) {
    const p = cfg.profile;
    document.querySelectorAll('[data-bind]').forEach((el) => {
      const key = el.getAttribute('data-bind');
      if (p[key] !== undefined) el.textContent = p[key];
    });
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Update saved local preview photo if present
    let customPhoto = null;
    try { customPhoto = localStorage.getItem('portfolio_custom_photo'); } catch {}
    document.querySelectorAll('[data-bind-src="photo"]').forEach((img) => {
      img.src = customPhoto || p.photo;
    });
  }

  /* ---------- Theme Toggle (Dark / Light) ---------- */
  function initTheme() {
    const root = document.documentElement;
    const saved = (() => {
      try { return localStorage.getItem('portfolio_theme'); } catch { return null; }
    })();
    if (saved === 'light' || saved === 'dark') {
      root.setAttribute('data-theme', saved);
    }

    const btn = document.getElementById('themeToggle');
    const syncIcon = () => {
      if (!btn) return;
      const isLight = root.getAttribute('data-theme') === 'light';
      btn.innerHTML = isLight
        ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`
        : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>`;
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute('content', isLight ? '#f6f3ed' : '#08090c');
    };
    syncIcon();

    const toggle = () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('portfolio_theme', next); } catch {}
      syncIcon();
      window.dispatchEvent(new CustomEvent('themechange', { detail: next }));
      toast(`Switched to ${next === 'light' ? 'Light' : 'Dark'} mode`);
    };

    if (btn) btn.addEventListener('click', toggle);
    return { toggle };
  }

  /* ---------- Mobile Menu Drawer ---------- */
  function initMobileNav() {
    const toggleBtn = document.getElementById('navToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (!toggleBtn || !drawer) return;

    const close = () => {
      toggleBtn.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    };

    toggleBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      toggleBtn.classList.toggle('is-open', open);
      toggleBtn.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('modal-open', open);
    });

    drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) close();
    });
  }

  /* ---------- Modal Manager ---------- */
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal.is-open')) {
      document.body.classList.remove('modal-open');
    }
  }

  function initModalCloseHandlers() {
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-close-modal]');
      if (trigger) closeModal(trigger.getAttribute('data-close-modal'));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal.is-open').forEach((m) => closeModal(m.id));
      }
    });
  }

  /* ---------- Live Timezone Clock ---------- */
  function initClock(elId, timezone) {
    const el = document.getElementById(elId);
    if (!el) return;
    const render = () => {
      try {
        el.textContent = new Intl.DateTimeFormat('en-GB', {
          timeZone: timezone || undefined,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        }).format(new Date());
      } catch {
        el.textContent = new Date().toLocaleTimeString();
      }
    };
    render();
    setInterval(render, 1000);
  }

  /* ---------- Scroll Progress, Header Frost, Back-to-Top, Timeline Spine ---------- */
  function initScrollChrome() {
    const header = document.getElementById('siteHeader');
    const bar = document.getElementById('scrollProgress');
    const btt = document.getElementById('backToTop');
    const ring = document.getElementById('progressRingCircle');
    const spine = document.getElementById('timelineSpineFill');
    const timeline = document.getElementById('timelineContainer');

    const circumference = ring ? 2 * Math.PI * 23 : 0;
    if (ring) {
      ring.style.strokeDasharray = `${circumference}`;
      ring.style.strokeDashoffset = `${circumference}`;
    }

    const update = () => {
      const y = window.scrollY;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, y / docH));

      if (header && !header.dataset.alwaysScrolled) {
        header.classList.toggle('is-scrolled', y > 24);
      }
      if (bar) bar.style.width = `${pct * 100}%`;
      if (btt) btt.classList.toggle('is-visible', y > 480);
      if (ring) ring.style.strokeDashoffset = `${circumference * (1 - pct)}`;

      // Scroll-drawn timeline spine
      if (spine && timeline) {
        const rect = timeline.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.min(1, Math.max(0, (vh * 0.72 - rect.top) / rect.height));
        spine.style.height = `${progress * 100}%`;
      }
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();

    if (btt) {
      btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
  }

  /* ---------- Custom Magnetic Cursor ---------- */
  function initCursor() {
    if (prefersReducedMotion()) return;
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;

    let mx = -100, my = -100, rx = -100, ry = -100;
    let visible = false;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      if (!visible) {
        visible = true;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
      visible = false;
    });

    window.addEventListener('mousedown', () => ring.classList.add('is-click'));
    window.addEventListener('mouseup', () => ring.classList.remove('is-click'));

    document.addEventListener('mouseover', (e) => {
      const interactive = e.target.closest('a, button, label, input, textarea, select, .project-card, .portrait-card');
      ring.classList.toggle('is-hover', Boolean(interactive));
    });

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ---------- Magnetic Buttons ---------- */
  function initMagneticButtons() {
    if (prefersReducedMotion()) return;
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.setProperty('--mx', `${x.toFixed(1)}px`);
        btn.style.setProperty('--my', `${y.toFixed(1)}px`);
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.setProperty('--mx', '0px');
        btn.style.setProperty('--my', '0px');
      });
    });
  }

  /* ---------- Spotlight Hover Glow Cards ---------- */
  function initSpotlightCards(root = document) {
    root.querySelectorAll('.spotlight-card').forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = '1';
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--sx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--sy', `${e.clientY - rect.top}px`);
      }, { passive: true });
    });
  }

  /* ---------- 3D Perspective Tilt ---------- */
  function bindTilt(el, maxDeg = 10) {
    if (!el || prefersReducedMotion()) return;
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (-py * maxDeg * 2).toFixed(2);
      const ry = (px * maxDeg * 2).toFixed(2);
      el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    });
  }

  /* ---------- Scroll Reveal Observer ---------- */
  function initScrollReveals() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    items.forEach((el) => observer.observe(el));
  }

  /* ---------- Animated Numeric Counter ---------- */
  function animateCounter(el, target, suffix = '', duration = 1250) {
    if (prefersReducedMotion()) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Kinetic Typewriter ---------- */
  function initTypewriter(elId, phrases) {
    const el = document.getElementById(elId);
    if (!el || !phrases || !phrases.length) return;
    if (prefersReducedMotion()) {
      el.textContent = phrases[0];
      return;
    }

    let pIdx = 0;
    let cIdx = phrases[0].length;
    let deleting = true;

    const tick = () => {
      const word = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        el.textContent = word.slice(0, cIdx);
        if (cIdx === word.length) {
          deleting = true;
          return setTimeout(tick, 1900);
        }
        return setTimeout(tick, 58 + Math.random() * 28);
      }
      cIdx--;
      el.textContent = word.slice(0, cIdx);
      if (cIdx === 0) {
        deleting = false;
        pIdx = (pIdx + 1) % phrases.length;
        return setTimeout(tick, 320);
      }
      return setTimeout(tick, 30);
    };

    setTimeout(tick, 2100);
  }

  /* ---------- Hero Interactive Canvas 2D Particle Constellation ---------- */
  function initHeroCanvas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || prefersReducedMotion()) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    const mouse = { x: -9999, y: -9999, active: false };

    const getColors = () => {
      const styles = getComputedStyle(document.documentElement);
      return {
        primary: styles.getPropertyValue('--particle-rgb').trim() || '229, 184, 105',
        alt: styles.getPropertyValue('--particle-alt-rgb').trim() || '103, 212, 232'
      };
    };
    let palette = getColors();
    window.addEventListener('themechange', () => { palette = getColors(); });

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(68, Math.max(26, Math.floor((w * h) / 22000)));
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        r: Math.random() * 1.9 + 0.9,
        alt: i % 3 === 0
      }));
    };

    const hero = canvas.parentElement;
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    }, { passive: true });
    hero.addEventListener('mouseleave', () => {
      mouse.active = false;
    });

    window.addEventListener('resize', resize, { passive: true });
    resize();

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        // Soft mouse interaction repulsion/orbit
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135 && dist > 1) {
            const force = (1 - dist / 135) * 0.7;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
          }
          if (dist < 170) {
            ctx.strokeStyle = `rgba(${palette.primary}, ${(1 - dist / 170) * 0.28})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        // Constellation lines
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 128) {
            ctx.strokeStyle = `rgba(${p.alt ? palette.alt : palette.primary}, ${(1 - dist / 128) * 0.14})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${p.alt ? palette.alt : palette.primary}, 0.65)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  return {
    prefersReducedMotion,
    toast,
    escapeHtml,
    copyText,
    applyProfileBindings,
    initTheme,
    initMobileNav,
    openModal,
    closeModal,
    initModalCloseHandlers,
    initClock,
    initScrollChrome,
    initCursor,
    initMagneticButtons,
    initSpotlightCards,
    bindTilt,
    initScrollReveals,
    animateCounter,
    initTypewriter,
    initHeroCanvas
  };
})();
