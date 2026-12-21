/* ==========================================================================
   MAIN PORTFOLIO APPLICATION — js/main.js
   Pure Vanilla JavaScript (ES6+) | Zero Frameworks
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const cfg = window.PORTFOLIO_CONFIG;
  const UI = window.PortfolioUI;
  const { escapeHtml } = UI;

  // Bind personal config & init shared chrome
  UI.applyProfileBindings(cfg);
  document.title = `${cfg.profile.name} — ${cfg.profile.tagline}`;

  const themeApi = UI.initTheme();
  UI.initMobileNav();
  UI.initModalCloseHandlers();
  UI.initScrollChrome();
  UI.initCursor();
  UI.initMagneticButtons();
  UI.initSpotlightCards();
  UI.initClock('footerClock', cfg.profile.timezone);
  UI.initHeroCanvas('heroCanvas');
  UI.initTypewriter('heroTyped', cfg.profile.roles);

  // Portrait 3D tilt
  UI.bindTilt(document.getElementById('portraitCard'), 9);

  // Update social URLs
  const setLink = (id, url) => {
    const el = document.getElementById(id);
    if (el && url) el.href = url;
  };
  setLink('githubProfileLink', cfg.profile.githubUrl);
  setLink('footerGithub', cfg.profile.githubUrl);
  setLink('footerLinkedin', cfg.profile.linkedinUrl);
  setLink('footerX', cfg.profile.xUrl);

  const copyEmail = () => UI.copyText(cfg.profile.email, `Email copied: ${cfg.profile.email}`);
  const copyFooterCta = document.getElementById('copyEmailFooterCta');
  const copyFooter = document.getElementById('footerCopyEmail');
  if (copyFooterCta) copyFooterCta.addEventListener('click', copyEmail);
  if (copyFooter) copyFooter.addEventListener('click', copyEmail);

  /* ========================================================================
     1. PRELOADER CURTAIN
     ======================================================================== */
  (() => {
    const preloader = document.getElementById('preloader');
    const fill = document.getElementById('preloaderFill');
    const pct = document.getElementById('preloaderPercent');
    if (!preloader) {
      document.body.classList.remove('is-loading');
      document.body.classList.add('hero-ready');
      return;
    }
    if (UI.prefersReducedMotion()) {
      preloader.remove();
      document.body.classList.remove('is-loading');
      document.body.classList.add('hero-ready');
      return;
    }

    let progress = 0;
    const timer = setInterval(() => {
      progress = Math.min(100, progress + Math.floor(Math.random() * 20) + 12);
      if (fill) fill.style.width = `${progress}%`;
      if (pct) pct.textContent = `INITIALIZING · ${progress}%`;
      if (progress >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          preloader.classList.add('is-done');
          document.body.classList.remove('is-loading');
          document.body.classList.add('hero-ready');
          setTimeout(() => preloader.remove(), 750);
        }, 180);
      }
    }, 55);
  })();

  /* ========================================================================
     2. HERO METRICS
     ======================================================================== */
  const heroMetrics = document.getElementById('heroMetrics');
  if (heroMetrics) {
    heroMetrics.innerHTML = cfg.profile.heroMetrics
      .map(
        (m) => `
        <div class="hero__meta-item">
          <span class="hero__meta-num">${escapeHtml(m.value)}</span>
          <span class="hero__meta-label">${escapeHtml(m.label)}</span>
        </div>`
      )
      .join('');
  }

  /* ========================================================================
     3. INSTANT LOCAL PHOTO PREVIEW SWAPPER
     ======================================================================== */
  const photoInput = document.getElementById('photoUploadInput');
  if (photoInput) {
    photoInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        UI.toast('Please choose a valid image file (JPG, PNG, WebP).');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result;
        document.querySelectorAll('[data-bind-src="photo"]').forEach((img) => {
          img.src = dataUrl;
        });
        try {
          localStorage.setItem('portfolio_custom_photo', dataUrl);
        } catch {
          // Image too large for localStorage quota — still previewed live
        }
        UI.toast('Photo updated live! (Replace assets/profile.jpg to make it permanent)');
      };
      reader.readAsDataURL(file);
    });
  }

  /* ========================================================================
     4. INFINITE MARQUEE RIBBONS
     ======================================================================== */
  const buildMarquee = (elId, items) => {
    const el = document.getElementById(elId);
    if (!el || !items) return;
    const html = items.map((t) => `<span class="marquee-item">${escapeHtml(t)}</span>`).join('');
    el.innerHTML = html + html; // duplicate for seamless loop
  };
  buildMarquee('marqueeRowOne', cfg.marqueeRowOne);
  buildMarquee('marqueeRowTwo', cfg.marqueeRowTwo);

  /* ========================================================================
     5. ABOUT STATS BENTO + COUNTERS + TABS
     ======================================================================== */
  const statsBento = document.getElementById('statsBento');
  if (statsBento) {
    const statsHtml = cfg.stats
      .map(
        (s, i) => `
        <div class="spotlight-card stat-card" data-reveal="scale" style="--delay:${i * 70}ms;">
          <div class="stat-card__num" data-counter="${s.value}" data-suffix="${escapeHtml(s.suffix)}">0${escapeHtml(s.suffix)}</div>
          <div class="stat-card__label">${escapeHtml(s.label)}</div>
          <div class="stat-card__note">${escapeHtml(s.note)}</div>
        </div>`
      )
      .join('');
    const wideCard = `
      <div class="spotlight-card stat-card stat-card--wide" data-reveal="scale" style="--delay:280ms;">
        <div style="display:flex; align-items:center; gap:1rem;">
          <div class="mini-avatar">
            <img src="${escapeHtml(cfg.profile.photo)}" alt="${escapeHtml(cfg.profile.name)}" data-bind-src="photo">
          </div>
          <div>
            <div class="stat-card__label">${escapeHtml(cfg.profile.name)}</div>
            <div class="stat-card__note">${escapeHtml(cfg.profile.location)}</div>
          </div>
        </div>
        <a href="contact.html" class="btn btn--soft btn--sm">Connect →</a>
      </div>`;
    statsBento.innerHTML = statsHtml + wideCard;
    UI.initSpotlightCards(statsBento);
    UI.applyProfileBindings(cfg);

    // Observe counters to animate when visible
    const counterEls = statsBento.querySelectorAll('[data-counter]');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              const target = Number(en.target.dataset.counter);
              const suffix = en.target.dataset.suffix || '';
              UI.animateCounter(en.target, target, suffix);
              obs.unobserve(en.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      counterEls.forEach((el) => obs.observe(el));
    }
  }

  // About Tabs
  const aboutTabContent = document.getElementById('aboutTabContent');
  const renderAboutTab = (key) => {
    const data = cfg.aboutTabs[key];
    if (!aboutTabContent || !data) return;
    aboutTabContent.innerHTML = `
      <div class="tab-pane is-active">
        ${data.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        <ul class="principles-list">
          ${data.principles
            .map(
              (pr) => `
            <li class="principle-item">
              <strong><span>${escapeHtml(pr.num)}</span>${escapeHtml(pr.title)}</strong>
              <p>${escapeHtml(pr.text)}</p>
            </li>`
            )
            .join('')}
        </ul>
      </div>`;
  };
  renderAboutTab('background');
  document.querySelectorAll('.tabs-bar .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tabs-bar .tab-btn').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderAboutTab(btn.dataset.tab);
    });
  });

  /* ========================================================================
     6. SKILLS MATRIX + INTERACTIVE CANVAS 2D RADAR CHART
     ======================================================================== */
  const skillsGrid = document.getElementById('skillsGrid');
  let skillsAnimated = false;

  const animateSkillBars = () => {
    if (!skillsGrid) return;
    requestAnimationFrame(() => {
      skillsGrid.querySelectorAll('.skill-bar__fill').forEach((bar) => {
        bar.style.width = `${bar.dataset.level}%`;
      });
    });
  };

  const renderSkills = (category = 'All', immediateFill = false) => {
    if (!skillsGrid) return;
    const filtered =
      category === 'All' ? cfg.skills : cfg.skills.filter((s) => s.category === category);
    skillsGrid.innerHTML = filtered
      .map(
        (s) => `
        <div class="spotlight-card skill-item">
          <div class="skill-item__top">
            <span class="skill-item__name">${escapeHtml(s.name)}</span>
            <span class="skill-item__pct">${s.level}%</span>
          </div>
          <div class="skill-bar" role="progressbar" aria-valuenow="${s.level}" aria-valuemin="0" aria-valuemax="100">
            <div class="skill-bar__fill" data-level="${s.level}" style="width:0%"></div>
          </div>
          <div class="skill-item__meta">
            <span>${escapeHtml(s.note)}</span>
            <span>${escapeHtml(s.years)}</span>
          </div>
        </div>`
      )
      .join('');
    UI.initSpotlightCards(skillsGrid);
    if (immediateFill || skillsAnimated) {
      animateSkillBars();
    }
  };
  renderSkills('All', false);

  if (skillsGrid && 'IntersectionObserver' in window) {
    const skObs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          skillsAnimated = true;
          animateSkillBars();
          skObs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    skObs.observe(skillsGrid);
  } else {
    skillsAnimated = true;
    animateSkillBars();
  }

  document.querySelectorAll('#skillFilters .filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#skillFilters .filter-pill').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      renderSkills(pill.dataset.skillFilter, true);
    });
  });

  // Canvas 2D Interactive Radar Chart
  (() => {
    const canvas = document.getElementById('skillRadarCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const axes = cfg.radarAxes;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 420;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = size / 2;
    const cy = size / 2;
    const radius = 132;
    let hoverIdx = -1;
    let animProgress = 0;

    const draw = () => {
      const styles = getComputedStyle(document.documentElement);
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const accent = styles.getPropertyValue('--accent').trim() || '#e5b869';
      const accent2 = styles.getPropertyValue('--accent-2').trim() || '#67d4e8';
      const ink = styles.getPropertyValue('--ink').trim() || '#f4f1ea';
      const muted = styles.getPropertyValue('--ink-muted').trim() || '#6c7280';
      const gridColor = isLight ? 'rgba(17,19,25,0.12)' : 'rgba(255,255,255,0.1)';

      ctx.clearRect(0, 0, size, size);

      // Concentric polygon grid
      const levels = 4;
      for (let l = 1; l <= levels; l++) {
        const r = (radius * l) / levels;
        ctx.beginPath();
        axes.forEach((_, i) => {
          const ang = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
          const x = cx + Math.cos(ang) * r;
          const y = cy + Math.sin(ang) * r;
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.strokeStyle = gridColor;
        ctx.lineWidth = l === levels ? 1.4 : 0.9;
        ctx.stroke();
      }

      // Axis spokes & labels
      axes.forEach((ax, i) => {
        const ang = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
        const x = cx + Math.cos(ang) * radius;
        const y = cy + Math.sin(ang) * radius;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = gridColor;
        ctx.lineWidth = 1;
        ctx.stroke();

        const lx = cx + Math.cos(ang) * (radius + 32);
        const ly = cy + Math.sin(ang) * (radius + 28);
        ctx.font = hoverIdx === i ? '700 13px "Segoe UI", system-ui' : '600 12px "Segoe UI", system-ui';
        ctx.fillStyle = hoverIdx === i ? accent : muted;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(ax.label, lx, ly);
      });

      // Data polygon fill
      const grad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
      grad.addColorStop(0, isLight ? 'rgba(168,114,28,0.28)' : 'rgba(229,184,105,0.32)');
      grad.addColorStop(1, isLight ? 'rgba(14,122,144,0.20)' : 'rgba(103,212,232,0.24)');

      ctx.beginPath();
      axes.forEach((ax, i) => {
        const ang = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
        const r = radius * ax.value * animProgress;
        const x = cx + Math.cos(ang) * r;
        const y = cy + Math.sin(ang) * r;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Vertices
      axes.forEach((ax, i) => {
        const ang = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
        const r = radius * ax.value * animProgress;
        const x = cx + Math.cos(ang) * r;
        const y = cy + Math.sin(ang) * r;
        ctx.beginPath();
        ctx.arc(x, y, hoverIdx === i ? 7 : 4.5, 0, Math.PI * 2);
        ctx.fillStyle = hoverIdx === i ? accent2 : accent;
        ctx.fill();
        ctx.strokeStyle = isLight ? '#ffffff' : '#0b0d12';
        ctx.lineWidth = 2;
        ctx.stroke();

        if (hoverIdx === i) {
          ctx.font = '700 13px Consolas, monospace';
          ctx.fillStyle = ink;
          ctx.textAlign = 'center';
          ctx.fillText(`${Math.round(ax.value * 100)}%`, x, y - 16);
        }
      });
    };

    const startAnim = () => {
      if (UI.prefersReducedMotion()) {
        animProgress = 1;
        draw();
        return;
      }
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / 1100);
        animProgress = 1 - Math.pow(1 - p, 3);
        draw();
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          startAnim();
          obs.disconnect();
        }
      }, { threshold: 0.3 });
      obs.observe(canvas);
    } else {
      startAnim();
    }

    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width) * size;
      const my = ((e.clientY - rect.top) / rect.height) * size;
      let found = -1;
      axes.forEach((ax, i) => {
        const ang = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
        const r = radius * ax.value * animProgress;
        if (Math.hypot(mx - (cx + Math.cos(ang) * r), my - (cy + Math.sin(ang) * r)) < 28) {
          found = i;
        }
      });
      if (found !== hoverIdx) {
        hoverIdx = found;
        draw();
      }
    });
    canvas.addEventListener('mouseleave', () => {
      hoverIdx = -1;
      draw();
    });
    window.addEventListener('themechange', draw);
  })();

  /* ========================================================================
     7. GITHUB PROJECTS SHOWCASE (CURATED + LIVE API SYNC + MODAL)
     ======================================================================== */
  let allProjects = [...cfg.projects];
  let activeCategory = 'All';
  let searchQuery = '';
  let sortMode = 'featured';
  let viewMode = 'grid';
  let currentModalIndex = -1;
  let visibleProjects = [];

  const generateCoverSvg = (project) => {
    const [c1, c2, bg] = project.palette || ['#e5b869', '#67d4e8', '#141822'];
    const uid = escapeHtml(project.id.replace(/[^a-z0-9]/gi, ''));
    return `
      <svg class="project-cover-art" viewBox="0 0 600 375" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="g1-${uid}" cx="18%" cy="18%" r="72%">
            <stop offset="0%" stop-color="${c1}" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="${bg}" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="g2-${uid}" cx="85%" cy="82%" r="65%">
            <stop offset="0%" stop-color="${c2}" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="${bg}" stop-opacity="0"/>
          </radialGradient>
          <pattern id="grid-${uid}" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="600" height="375" fill="${bg}"/>
        <rect width="600" height="375" fill="url(#grid-${uid})"/>
        <rect width="600" height="375" fill="url(#g1-${uid})"/>
        <rect width="600" height="375" fill="url(#g2-${uid})"/>
        <circle cx="465" cy="95" r="78" fill="none" stroke="${c1}" stroke-opacity="0.32" stroke-width="1.5" stroke-dasharray="6 8"/>
        <circle cx="465" cy="95" r="46" fill="${c2}" fill-opacity="0.1" stroke="${c2}" stroke-opacity="0.36" stroke-width="1.2"/>
        <rect x="44" y="138" width="210" height="122" rx="14" fill="rgba(10,12,18,0.52)" stroke="rgba(255,255,255,0.12)"/>
        <circle cx="64" cy="158" r="4" fill="${c1}"/>
        <circle cx="78" cy="158" r="4" fill="${c2}"/>
        <circle cx="92" cy="158" r="4" fill="rgba(255,255,255,0.32)"/>
        <rect x="64" y="182" width="128" height="8" rx="4" fill="${c1}" fill-opacity="0.72"/>
        <rect x="64" y="200" width="166" height="6" rx="3" fill="rgba(255,255,255,0.22)"/>
        <rect x="64" y="216" width="142" height="6" rx="3" fill="rgba(255,255,255,0.16)"/>
        <rect x="64" y="232" width="96" height="6" rx="3" fill="${c2}" fill-opacity="0.58"/>
      </svg>`;
  };

  const renderCategoryFilters = () => {
    const wrap = document.getElementById('projectFilters');
    if (!wrap) return;
    const cats = ['All', ...new Set(allProjects.map((p) => p.category))];
    if (!cats.includes(activeCategory)) activeCategory = 'All';
    wrap.innerHTML = cats
      .map(
        (cat) => `<button type="button" class="filter-pill ${cat === activeCategory ? 'is-active' : ''}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join('');
    wrap.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        renderCategoryFilters();
        renderProjects();
      });
    });
  };

  const renderProjects = () => {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;
    grid.classList.toggle('is-list', viewMode === 'list');

    const q = searchQuery.toLowerCase();
    let list = allProjects.filter((p) => {
      const catOk = activeCategory === 'All' || p.category === activeCategory;
      const text = `${p.title} ${p.shortDesc} ${p.category} ${p.folderPath} ${(p.tech || []).join(' ')}`.toLowerCase();
      return catOk && (!q || text.includes(q));
    });

    if (sortMode === 'featured') list.sort((a, b) => Number(b.featured) - Number(a.featured));
    if (sortMode === 'newest') list.sort((a, b) => Number(b.year) - Number(a.year));
    if (sortMode === 'az') list.sort((a, b) => a.title.localeCompare(b.title));

    visibleProjects = list;

    if (!list.length) {
      grid.innerHTML = `<div class="spotlight-card project-empty"><p>No projects matched "<strong>${escapeHtml(searchQuery)}</strong>". Try clearing your filter or search query.</p></div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (p, idx) => `
        <article class="spotlight-card project-card is-entering" style="animation-delay:${idx * 55}ms;" data-project-idx="${idx}">
          <div class="project-card__cover">
            ${generateCoverSvg(p)}
            <div class="project-card__badges">
              <span class="tag tag--accent" style="background:rgba(8,9,12,0.74); backdrop-filter:blur(8px);">${escapeHtml(p.category)}</span>
              <span class="project-card__year">${escapeHtml(p.year)} · ${escapeHtml(p.status)}</span>
            </div>
          </div>
          <div class="project-card__body">
            <h3 class="project-card__title">${escapeHtml(p.title)}</h3>
            <p class="project-card__desc">${escapeHtml(p.shortDesc)}</p>

            <a href="${escapeHtml(p.folderUrl)}" target="_blank" rel="noopener noreferrer" class="folder-pill" title="Open GitHub Folder: ${escapeHtml(p.folderPath)}">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <span>${escapeHtml(p.folderPath)}</span>
            </a>

            <div class="project-card__tags">
              ${(p.tech || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
            </div>

            <div class="project-card__actions">
              <a href="${escapeHtml(p.folderUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--soft btn--sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                </svg>
                <span>GitHub Folder</span>
              </a>
              <button type="button" class="btn btn--ghost btn--sm" data-open-project="${idx}">Details →</button>
            </div>
          </div>
        </article>`
      )
      .join('');

    UI.initSpotlightCards(grid);
    grid.querySelectorAll('.project-card').forEach((card) => UI.bindTilt(card, 3.5));
    grid.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(Number(btn.dataset.openProject)));
    });
  };

  const openProjectModal = (idx) => {
    const p = visibleProjects[idx];
    const body = document.getElementById('projectModalBody');
    if (!p || !body) return;
    currentModalIndex = idx;

    body.innerHTML = `
      <div class="project-modal__hero">
        ${generateCoverSvg(p)}
      </div>
      <div class="project-modal__content">
        <div class="project-modal__header">
          <div>
            <div style="display:flex; gap:0.5rem; margin-bottom:0.6rem; flex-wrap:wrap;">
              <span class="tag tag--accent">${escapeHtml(p.category)}</span>
              <span class="tag">${escapeHtml(p.year)}</span>
              <span class="tag tag--cyan">${escapeHtml(p.status)}</span>
            </div>
            <h2 class="project-modal__title" id="modalProjectTitle">${escapeHtml(p.title)}</h2>
          </div>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn--icon" id="modalPrevProj" aria-label="Previous project">←</button>
            <button type="button" class="btn--icon" id="modalNextProj" aria-label="Next project">→</button>
          </div>
        </div>

        <p style="color:var(--ink-secondary); line-height:1.72;">${escapeHtml(p.fullDesc)}</p>

        <div class="project-modal__grid">
          <div>
            <h4 style="font-family:var(--font-mono); font-size:0.74rem; letter-spacing:0.12em; text-transform:uppercase; color:var(--accent); margin-bottom:0.7rem;">Engineering Highlights</h4>
            <ul class="modal-highlights">
              ${(p.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
            </ul>
          </div>
          <div>
            <h4 style="font-family:var(--font-mono); font-size:0.74rem; letter-spacing:0.12em; text-transform:uppercase; color:var(--accent-2); margin-bottom:0.7rem;">GitHub Folder Structure</h4>
            <pre class="modal-tree">${escapeHtml(p.tree || p.folderPath)}</pre>
          </div>
        </div>

        <div class="project-card__tags">
          ${(p.tech || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
        </div>

        <div class="project-modal__footer">
          <div style="display:flex; gap:0.7rem; flex-wrap:wrap;">
            <a href="${escapeHtml(p.folderUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Open GitHub Folder ↗</a>
            <a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost">View Repository</a>
            ${
              p.demoUrl && p.demoUrl !== '#hero'
                ? `<a href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--soft">Live Demo ↗</a>`
                : ''
            }
          </div>
          <button type="button" class="btn btn--ghost btn--sm" id="copyFolderUrlBtn">Copy Folder URL</button>
        </div>
      </div>`;

    document.getElementById('copyFolderUrlBtn').addEventListener('click', () =>
      UI.copyText(p.folderUrl, 'GitHub folder link copied!')
    );
    document.getElementById('modalPrevProj').addEventListener('click', () => {
      openProjectModal((currentModalIndex - 1 + visibleProjects.length) % visibleProjects.length);
    });
    document.getElementById('modalNextProj').addEventListener('click', () => {
      openProjectModal((currentModalIndex + 1) % visibleProjects.length);
    });

    UI.openModal('projectModal');
  };

  // Keyboard arrow navigation inside project modal
  document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('projectModal');
    if (!modal || !modal.classList.contains('is-open') || !visibleProjects.length) return;
    if (e.key === 'ArrowRight') {
      openProjectModal((currentModalIndex + 1) % visibleProjects.length);
    } else if (e.key === 'ArrowLeft') {
      openProjectModal((currentModalIndex - 1 + visibleProjects.length) % visibleProjects.length);
    }
  });

  renderCategoryFilters();
  renderProjects();

  const searchInput = document.getElementById('projectSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      renderProjects();
    });
  }
  const sortSelect = document.getElementById('projectSort');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      sortMode = e.target.value;
      renderProjects();
    });
  }
  document.querySelectorAll('.view-toggle button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-toggle button').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      viewMode = btn.dataset.view;
      renderProjects();
    });
  });

  // Live GitHub Sync Panel
  const syncForm = document.getElementById('githubSyncForm');
  const syncInput = document.getElementById('githubUsernameInput');
  const syncStatus = document.getElementById('githubSyncStatus');
  const syncResetBtn = document.getElementById('githubResetBtn');
  if (syncForm && syncInput) {
    if (cfg.profile.githubUsername && !cfg.profile.githubUsername.includes('your-')) {
      syncInput.value = cfg.profile.githubUsername;
    }
    syncForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const username = syncInput.value.trim();
      const btn = document.getElementById('githubSyncBtn');
      const icon = btn ? btn.querySelector('svg') : null;
      if (icon) icon.classList.add('is-spinning');
      if (syncStatus) syncStatus.textContent = `Fetching public repositories for @${username}...`;

      try {
        const repos = await window.GitHubSync.fetchUserRepos(username);
        allProjects = repos;
        activeCategory = 'All';
        renderCategoryFilters();
        renderProjects();
        setLink('githubProfileLink', `https://github.com/${username}`);
        if (syncStatus) syncStatus.textContent = `Synced ${repos.length} live repositories from @${username} · Click any card for folder link`;
        if (syncResetBtn) syncResetBtn.hidden = false;
        UI.toast(`Synced ${repos.length} repos from @${username}!`);
      } catch (err) {
        if (syncStatus) syncStatus.textContent = err.message;
        UI.toast(err.message);
      } finally {
        if (icon) icon.classList.remove('is-spinning');
      }
    });

    if (syncResetBtn) {
      syncResetBtn.addEventListener('click', () => {
        allProjects = [...cfg.projects];
        activeCategory = 'All';
        renderCategoryFilters();
        renderProjects();
        setLink('githubProfileLink', cfg.profile.githubUrl);
        if (syncStatus) syncStatus.textContent = 'Showing curated showcase · Enter any GitHub username to fetch live repos';
        syncResetBtn.hidden = true;
        UI.toast('Returned to curated showcase');
      });
    }
  }

  /* ========================================================================
     8. TIMELINE & SERVICES
     ======================================================================== */
  const timelineContainer = document.getElementById('timelineContainer');
  if (timelineContainer) {
    const itemsHtml = cfg.timeline
      .map(
        (item, i) => `
        <div class="timeline-item" data-reveal="${i % 2 === 0 ? 'fade-right' : 'fade-left'}">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="spotlight-card timeline-card">
            <div class="timeline-date">${escapeHtml(item.date)}</div>
            <h3 class="timeline-title">${escapeHtml(item.title)}</h3>
            <div class="timeline-org">${escapeHtml(item.org)}</div>
            <p class="timeline-desc">${escapeHtml(item.desc)}</p>
          </div>
        </div>`
      )
      .join('');
    timelineContainer.insertAdjacentHTML('beforeend', itemsHtml);
    UI.initSpotlightCards(timelineContainer);
  }

  const servicesGrid = document.getElementById('servicesGrid');
  if (servicesGrid) {
    const icons = [
      `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
      `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
      `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`
    ];
    servicesGrid.innerHTML = cfg.services
      .map(
        (sv, i) => `
        <div class="spotlight-card service-card" data-reveal="scale" style="--delay:${i * 90}ms;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div class="service-card__icon">${icons[i % icons.length]}</div>
            <span class="service-card__num">${escapeHtml(sv.num)}</span>
          </div>
          <h3>${escapeHtml(sv.title)}</h3>
          <p>${escapeHtml(sv.desc)}</p>
        </div>`
      )
      .join('');
    UI.initSpotlightCards(servicesGrid);
  }

  /* ========================================================================
     9. TESTIMONIALS CAROUSEL (AUTO-ROTATE + SWIPE + DOTS)
     ======================================================================== */
  (() => {
    const track = document.getElementById('testimonialTrack');
    const dotsWrap = document.getElementById('testimonialDots');
    const carousel = document.getElementById('testimonialCarousel');
    if (!track || !dotsWrap || !cfg.testimonials.length) return;

    let current = 0;
    let paused = false;

    track.innerHTML = cfg.testimonials
      .map(
        (t, i) => `
        <div class="testimonial-slide ${i === 0 ? 'is-active' : ''}">
          <p class="testimonial-text">${escapeHtml(t.text)}</p>
          <div class="testimonial-author">
            <strong>${escapeHtml(t.author)}</strong>
            <span>${escapeHtml(t.role)}</span>
          </div>
        </div>`
      )
      .join('');

    dotsWrap.innerHTML = cfg.testimonials
      .map((_, i) => `<button type="button" class="carousel-dot ${i === 0 ? 'is-active' : ''}" aria-label="Show note ${i + 1}"></button>`)
      .join('');

    const show = (index) => {
      current = (index + cfg.testimonials.length) % cfg.testimonials.length;
      track.querySelectorAll('.testimonial-slide').forEach((s, i) => s.classList.toggle('is-active', i === current));
      dotsWrap.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('is-active', i === current));
    };

    dotsWrap.querySelectorAll('.carousel-dot').forEach((dot, i) => dot.addEventListener('click', () => show(i)));
    document.getElementById('prevTestimonial')?.addEventListener('click', () => show(current - 1));
    document.getElementById('nextTestimonial')?.addEventListener('click', () => show(current + 1));

    if (carousel) {
      carousel.addEventListener('mouseenter', () => (paused = true));
      carousel.addEventListener('mouseleave', () => (paused = false));
      let startX = 0;
      carousel.addEventListener('touchstart', (e) => (startX = e.touches[0].clientX), { passive: true });
      carousel.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 45) show(dx < 0 ? current + 1 : current - 1);
      });
    }

    if (!UI.prefersReducedMotion()) {
      setInterval(() => {
        if (!paused) show(current + 1);
      }, 5600);
    }
  })();

  /* ========================================================================
     10. RESUME PREVIEW & PRINT MODAL
     ======================================================================== */
  const openResumeBtn = document.getElementById('openResumeBtn');
  const resumeBody = document.getElementById('resumeModalBody');
  const openResume = () => {
    if (!resumeBody) return;
    resumeBody.innerHTML = `
      <div class="resume-header">
        <h2 id="resumeModalTitle" style="font-family:var(--font-display); font-size:1.9rem;">${escapeHtml(cfg.profile.name)}</h2>
        <p style="color:var(--accent); font-family:var(--font-mono); font-size:0.84rem; margin-top:0.2rem;">${escapeHtml(cfg.profile.tagline)}</p>
        <p style="color:var(--ink-secondary); font-size:0.88rem; margin-top:0.45rem;">${escapeHtml(cfg.profile.email)} · ${escapeHtml(cfg.profile.location)} · ${escapeHtml(cfg.profile.githubUrl)}</p>
      </div>
      <div class="resume-section">
        <h4>Summary</h4>
        <p style="color:var(--ink-secondary); font-size:0.94rem;">${escapeHtml(cfg.profile.heroSummary)}</p>
      </div>
      <div class="resume-section">
        <h4>Core Skills</h4>
        <div class="project-card__tags">
          ${cfg.skills.map((s) => `<span class="tag">${escapeHtml(s.name)}</span>`).join('')}
        </div>
      </div>
      <div class="resume-section">
        <h4>Selected GitHub Projects</h4>
        <ul class="modal-highlights">
          ${cfg.projects.slice(0, 4).map((p) => `<li><strong>${escapeHtml(p.title)}</strong> — ${escapeHtml(p.shortDesc)}</li>`).join('')}
        </ul>
      </div>
      <div class="resume-section">
        <h4>Journey</h4>
        ${cfg.timeline.map((t) => `<p style="font-size:0.9rem; margin-bottom:0.55rem;"><strong>${escapeHtml(t.title)}</strong> · <span style="color:var(--accent);">${escapeHtml(t.date)}</span><br><span style="color:var(--ink-secondary);">${escapeHtml(t.org)}</span></p>`).join('')}
      </div>
      <div class="no-print" style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:1.5rem; padding-top:1.25rem; border-top:1px solid var(--border);">
        <button type="button" class="btn btn--primary" id="printResumeBtn">Print / Save as PDF</button>
        <a href="contact.html" class="btn btn--ghost">Open Contact Page</a>
      </div>`;
    document.getElementById('printResumeBtn').addEventListener('click', () => window.print());
    UI.openModal('resumeModal');
  };
  if (openResumeBtn) openResumeBtn.addEventListener('click', openResume);

  /* ========================================================================
     11. COMMAND PALETTE (CTRL+K / CMD+K)
     ======================================================================== */
  (() => {
    const input = document.getElementById('cmdInput');
    const listEl = document.getElementById('cmdList');
    const trigger = document.getElementById('cmdOpenBtn');
    if (!input || !listEl) return;

    let selectedIdx = 0;
    let filteredCmds = [];

    const buildCommands = () => [
      { group: 'Navigate', label: 'Home / Hero', hint: '#hero', run: () => (location.hash = '#hero') },
      { group: 'Navigate', label: 'About Me', hint: '#about', run: () => (location.hash = '#about') },
      { group: 'Navigate', label: 'Skills & Radar Chart', hint: '#skills', run: () => (location.hash = '#skills') },
      { group: 'Navigate', label: 'GitHub Projects & Folders', hint: '#projects', run: () => (location.hash = '#projects') },
      { group: 'Navigate', label: 'Education & Journey', hint: '#timeline', run: () => (location.hash = '#timeline') },
      { group: 'Navigate', label: 'Open Contact Page', hint: 'contact.html', run: () => (location.href = 'contact.html') },
      { group: 'Actions', label: 'Toggle Light / Dark Theme', hint: 'Theme', run: () => themeApi.toggle() },
      { group: 'Actions', label: 'Copy Email Address', hint: cfg.profile.email, run: () => copyEmail() },
      { group: 'Actions', label: 'View / Print Resume', hint: 'Modal', run: () => openResume() },
      { group: 'Actions', label: 'Open GitHub Profile', hint: 'External', run: () => window.open(cfg.profile.githubUrl, '_blank', 'noopener') },
      ...allProjects.slice(0, 6).map((p, idx) => ({
        group: 'Projects',
        label: p.title,
        hint: p.folderPath,
        run: () => {
          const found = visibleProjects.findIndex((vp) => vp.id === p.id);
          if (found >= 0) openProjectModal(found);
          else window.open(p.folderUrl, '_blank', 'noopener');
        }
      }))
    ];

    const renderCmds = (q = '') => {
      const cmds = buildCommands();
      const query = q.toLowerCase();
      filteredCmds = cmds.filter((c) => `${c.group} ${c.label} ${c.hint}`.toLowerCase().includes(query));
      selectedIdx = 0;
      if (!filteredCmds.length) {
        listEl.innerHTML = `<div style="padding:1.5rem; text-align:center; color:var(--ink-muted);">No matching commands.</div>`;
        return;
      }
      let lastGroup = '';
      listEl.innerHTML = filteredCmds
        .map((c, i) => {
          const hdr = c.group !== lastGroup ? `<div class="cmd-group-label">${escapeHtml(c.group)}</div>` : '';
          lastGroup = c.group;
          return `${hdr}
            <button type="button" class="cmd-item ${i === 0 ? 'is-selected' : ''}" data-cmd-idx="${i}">
              <span class="cmd-item__left">
                <span class="cmd-item__icon">›</span>
                <span>${escapeHtml(c.label)}</span>
              </span>
              <span class="cmd-item__hint">${escapeHtml(c.hint)}</span>
            </button>`;
        })
        .join('');

      listEl.querySelectorAll('.cmd-item').forEach((btn) => {
        btn.addEventListener('click', () => runCmd(Number(btn.dataset.cmdIdx)));
      });
    };

    const runCmd = (i) => {
      const cmd = filteredCmds[i];
      if (!cmd) return;
      UI.closeModal('cmdModal');
      cmd.run();
    };

    const openPalette = () => {
      input.value = '';
      renderCmds('');
      UI.openModal('cmdModal');
      setTimeout(() => input.focus(), 60);
    };

    if (trigger) trigger.addEventListener('click', openPalette);
    input.addEventListener('input', (e) => renderCmds(e.target.value));
    input.addEventListener('keydown', (e) => {
      const items = listEl.querySelectorAll('.cmd-item');
      if (!items.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % items.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + items.length) % items.length;
      } else if (e.key === 'Enter') {
        e.preventDefault();
        runCmd(selectedIdx);
        return;
      } else {
        return;
      }
      items.forEach((it, idx) => it.classList.toggle('is-selected', idx === selectedIdx));
      items[selectedIdx].scrollIntoView({ block: 'nearest' });
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const modal = document.getElementById('cmdModal');
        if (modal && modal.classList.contains('is-open')) UI.closeModal('cmdModal');
        else openPalette();
      }
    });
  })();

  /* ========================================================================
     12. NAVIGATION SCROLL SPY
     ======================================================================== */
  (() => {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav__links .nav__link[href^="#"]');
    if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((sec) => spy.observe(sec));
  })();

  // Observe all dynamically created [data-reveal] elements last
  UI.initScrollReveals();
});
