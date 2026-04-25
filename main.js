/* ============================================================
   MAIN APPLICATION LOGIC
   Depends on: projects.js (loaded before this file)
   ============================================================ */

'use strict';

// ── Helpers ──────────────────────────────────────────────────
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const isTouch = () => window.matchMedia('(hover: none)').matches;

// ── Category labels ──────────────────────────────────────────
const CATEGORY_LABELS = {
  'all':          'All',
  'key-visual':   'Key Visual',
  'branding':     'Branding',
  'social-media': 'Social Media',
  'websites':     'Websites',
  'printing':     'DTP',
  'packaging':    'Packaging',
  'photography':  'Photography',
};

// ── State ─────────────────────────────────────────────────────
let activeFilter     = 'all';
let currentProjectId = null;
let filterLocked     = false;    // prevents rapid double-clicks

// ── DOM references ────────────────────────────────────────────
const grid         = $('#portfolio-grid');
const modal        = $('#modal');
const modalHeroImg = $('#modal-hero-img');
const modalClose   = $('#modal-close');
const modalBody    = $('#modal-body');
const scrollBar    = $('.scroll-progress');

// ═══════════════════════════════════════════════════════════════
//  1. SCROLL PROGRESS BAR  (native scroll — no library needed)
// ═══════════════════════════════════════════════════════════════
function initScrollProgress() {
  if (!scrollBar) return;
  window.addEventListener('scroll', () => {
    const scrolled  = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress  = maxScroll > 0 ? scrolled / maxScroll : 0;
    scrollBar.style.width = `${progress * 100}%`;
  }, { passive: true });
}

// ═══════════════════════════════════════════════════════════════
//  2. RENDER GRID
// ═══════════════════════════════════════════════════════════════
function categoryLabel(cats) {
  return cats.map(c => CATEGORY_LABELS[c] || c).join(' · ');
}

function createCard(project) {
  const card = document.createElement('div');
  card.className = 'card' + (project.featured ? ' featured' : '');
  card.dataset.id         = project.id;
  card.dataset.categories = project.categories.join(' ');
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `Open project: ${project.title}`);

  card.innerHTML = `
    <div class="card-img-wrap">
      <img
        class="card-img"
        src="${project.cover}"
        alt="${project.title}"
        loading="lazy"
        decoding="async"
      >
    </div>
    <div class="card-overlay"></div>
    <div class="card-info">
      <div class="card-title">${project.title}</div>
      <div class="card-meta">
        <span class="card-subtitle">${project.subtitle}</span>
        <span class="card-dot"></span>
        <span class="card-year">${project.year}</span>
      </div>
    </div>
  `;

  // Click handler
  card.addEventListener('click', () => openModal(card, project));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(card, project); }
  });

  return card;
}

function renderGrid() {
  grid.innerHTML = '';
  PROJECTS.forEach((p, i) => {
    const card = createCard(p);
    // Stagger entrance animation
    card.style.animationDelay = `${Math.min(i * 35, 600)}ms`;
    card.classList.add('is-appearing');
    card.addEventListener('animationend', () => {
      card.classList.remove('is-appearing');
      card.style.animationDelay = '';
    }, { once: true });
    grid.appendChild(card);
  });

  // Attach hover effects after render
  if (!isTouch()) {
    initMagneticHover();
    initParallax();
  }
}

// ═══════════════════════════════════════════════════════════════
//  3. FILTER SYSTEM
// ═══════════════════════════════════════════════════════════════
function setFilter(filter) {
  if (filter === activeFilter || filterLocked) return;
  filterLocked = true;
  activeFilter = filter;

  // Sync all filter UI
  $$('.sidebar-filter, .pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });

  const cards = $$('.card', grid);

  // Phase 1: fade out everything
  cards.forEach(card => {
    card.classList.add('is-hiding');
  });

  // Phase 2: after fade-out, show filtered set and animate in
  setTimeout(() => {
    let delay = 0;
    cards.forEach(card => {
      const cats = card.dataset.categories.split(' ');
      const visible = filter === 'all' || cats.includes(filter);

      card.classList.remove('is-hiding');

      if (visible) {
        card.classList.remove('is-hidden');
        card.style.animationDelay = `${delay}ms`;
        card.classList.add('is-appearing');
        delay += 40;

        card.addEventListener('animationend', () => {
          card.classList.remove('is-appearing');
          card.style.animationDelay = '';
        }, { once: true });
      } else {
        card.classList.add('is-hidden');
      }
    });

    filterLocked = false;

    // Re-attach hover effects for visible cards
    if (!isTouch()) {
      initMagneticHover();
      initParallax();
    }
  }, 280);
}

function initFilters() {
  $$('.sidebar-filter, .pill').forEach(btn => {
    btn.addEventListener('click', () => setFilter(btn.dataset.filter));
  });
}

// ═══════════════════════════════════════════════════════════════
//  4. MAGNETIC HOVER  (desktop only)
// ═══════════════════════════════════════════════════════════════
const MAGNETIC_STRENGTH = 0.12;
const MAGNETIC_RETURN   = 600; // ms

function initMagneticHover() {
  $$('.card:not(.is-hidden)', grid).forEach(card => {
    // Remove old listeners by cloning (clean pattern)
    const fresh = card.cloneNode(true);
    card.parentNode.replaceChild(fresh, card);

    fresh.addEventListener('click', () => {
      const id = parseInt(fresh.dataset.id, 10);
      const project = PROJECTS.find(p => p.id === id);
      if (project) openModal(fresh, project);
    });
    fresh.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const id = parseInt(fresh.dataset.id, 10);
        const project = PROJECTS.find(p => p.id === id);
        if (project) openModal(fresh, project);
      }
    });

    fresh.addEventListener('mousemove', onMagneticMove);
    fresh.addEventListener('mouseleave', onMagneticLeave);
  });
}

function onMagneticMove(e) {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const cx   = rect.left + rect.width  / 2;
  const cy   = rect.top  + rect.height / 2;
  const dx   = (e.clientX - cx) * MAGNETIC_STRENGTH;
  const dy   = (e.clientY - cy) * MAGNETIC_STRENGTH;

  card.style.transition = 'transform 0.12s ease';
  card.style.transform  = `translate(${dx}px, ${dy}px)`;
}

function onMagneticLeave(e) {
  const card = e.currentTarget;
  card.style.transition = `transform ${MAGNETIC_RETURN}ms cubic-bezier(0.23,1,0.32,1)`;
  card.style.transform  = 'translate(0, 0)';
}

// ═══════════════════════════════════════════════════════════════
//  5. PARALLAX ON CARD IMAGES  (desktop only, CSS hover: hover)
// ═══════════════════════════════════════════════════════════════
const PARALLAX_STRENGTH = 14; // px

function initParallax() {
  $$('.card:not(.is-hidden)', grid).forEach(card => {
    const img = card.querySelector('.card-img');
    if (!img) return;

    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x    = (e.clientX - rect.left)  / rect.width  - 0.5;
      const y    = (e.clientY - rect.top)   / rect.height - 0.5;
      img.style.transition = 'transform 0.08s linear';
      img.style.transform  = `translate(${x * PARALLAX_STRENGTH}px, ${y * PARALLAX_STRENGTH}px) scale(1.08)`;
    });

    card.addEventListener('mouseleave', () => {
      img.style.transition = 'transform 0.6s cubic-bezier(0.23,1,0.32,1)';
      img.style.transform  = 'translate(0,0) scale(1)';
    });
  });
}

// ═══════════════════════════════════════════════════════════════
//  6. MODAL — View Transition API + fallback
// ═══════════════════════════════════════════════════════════════
function populateModal(project) {
  // Category tags
  const tagsHtml = project.categories
    .map(c => `<span class="modal-category-tag">${CATEGORY_LABELS[c] || c}</span>`)
    .join('');

  // Prev / next within current filter
  const visible = PROJECTS.filter(p => {
    if (activeFilter === 'all') return true;
    return p.categories.includes(activeFilter);
  });
  const idx  = visible.findIndex(p => p.id === project.id);
  const prev = visible[idx - 1] || null;
  const next = visible[idx + 1] || null;

  const prevBtn = prev ? `
    <button class="modal-nav-btn prev" data-id="${prev.id}">
      <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
      <span>
        <span class="modal-nav-label">Previous</span>
        <span class="modal-nav-name">${prev.title}</span>
      </span>
    </button>
  ` : '<div></div>';

  const nextBtn = next ? `
    <button class="modal-nav-btn next" data-id="${next.id}">
      <span>
        <span class="modal-nav-label">Next</span>
        <span class="modal-nav-name">${next.title}</span>
      </span>
      <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
    </button>
  ` : '<div></div>';

  // Gallery images
  const galleryHtml = project.images.length
    ? `<div class="modal-gallery">
        ${project.images.map(src => `<img src="${src}" alt="${project.title}" loading="lazy" decoding="async">`).join('')}
       </div>`
    : '';

  modalHeroImg.src = project.cover;
  modalHeroImg.alt = project.title;

  modalBody.innerHTML = `
    <div class="modal-nav-bar">${tagsHtml}</div>
    <h2 class="modal-title">${project.title}</h2>
    <p class="modal-subtitle">${project.subtitle}</p>
    <span class="modal-year">${project.year}</span>
    <div class="modal-divider"></div>
    <div class="modal-description">${project.description}</div>
    ${galleryHtml}
    <div class="modal-prev-next">
      ${prevBtn}
      ${nextBtn}
    </div>
  `;

  // Prev / next click
  $$('.modal-nav-btn', modalBody).forEach(btn => {
    btn.addEventListener('click', () => {
      const id   = parseInt(btn.dataset.id, 10);
      const proj = PROJECTS.find(p => p.id === id);
      if (proj) navigateModal(proj);
    });
  });
}

function openModal(card, project) {
  currentProjectId = project.id;
  populateModal(project);

  document.body.style.overflow = 'hidden';

  const cardImg = card.querySelector('.card-img');

  if (document.startViewTransition && cardImg) {
    // View Transition API – morphs card image → modal hero
    cardImg.style.viewTransitionName = 'project-hero';

    document.startViewTransition(() => {
      modal.classList.add('is-open');
      modalHeroImg.style.viewTransitionName = 'project-hero';
      cardImg.style.viewTransitionName = '';
    });
  } else {
    // Fallback: simple fade
    modal.classList.add('is-open');
  }

  modal.scrollTop = 0;
}

function closeModal() {
  if (!modal.classList.contains('is-open')) return;

  const activeCard = $(`.card[data-id="${currentProjectId}"]`, grid);
  const cardImg    = activeCard ? activeCard.querySelector('.card-img') : null;

  if (document.startViewTransition && cardImg) {
    // Reverse morph: modal hero → card
    document.startViewTransition(() => {
      modal.classList.remove('is-open');
      cardImg.style.viewTransitionName = 'project-hero';
      modalHeroImg.style.viewTransitionName = '';
    }).finished.then(() => {
      cardImg.style.viewTransitionName = '';
    });
  } else {
    modal.classList.remove('is-open');
  }

  document.body.style.overflow = '';
  currentProjectId = null;
}

function navigateModal(project) {
  // Quick crossfade within modal on navigation
  modalHeroImg.style.opacity = '0';
  modalBody.style.opacity    = '0';

  setTimeout(() => {
    currentProjectId = project.id;
    populateModal(project);
    modal.scrollTop = 0;

    modalHeroImg.style.transition = 'opacity 0.3s ease';
    modalBody.style.transition    = 'opacity 0.3s ease';
    modalHeroImg.style.opacity    = '1';
    modalBody.style.opacity       = '1';
  }, 180);
}

function initModal() {
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => {
    // Close on backdrop click (clicking outside modal-inner)
    if (e.target === modal) closeModal();
  });
}

// ═══════════════════════════════════════════════════════════════
//  7. KEYBOARD NAVIGATION
// ═══════════════════════════════════════════════════════════════
function initKeyboard() {
  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
      closeModal();
      return;
    }

    // Arrow left / right: navigate between projects
    const visible = PROJECTS.filter(p => {
      if (activeFilter === 'all') return true;
      return p.categories.includes(activeFilter);
    });
    const idx = visible.findIndex(p => p.id === currentProjectId);

    if (e.key === 'ArrowRight' && idx < visible.length - 1) {
      navigateModal(visible[idx + 1]);
    }
    if (e.key === 'ArrowLeft' && idx > 0) {
      navigateModal(visible[idx - 1]);
    }
  });
}

// ═══════════════════════════════════════════════════════════════
//  8. MOBILE HEADER — hide on scroll down, show on scroll up
// ═══════════════════════════════════════════════════════════════
function initMobileHeaderBehavior() {
  const mobileHeader  = $('.mobile-header');
  const mobileFilters = $('.mobile-filters');
  if (!mobileHeader) return;

  let lastY = 0;
  let hidden = false;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < 60) {
      // Always show near top
      if (hidden) {
        mobileHeader.style.transform  = 'translateY(0)';
        mobileFilters.style.transform = 'translateY(0)';
        hidden = false;
      }
    } else if (y > lastY + 4 && !hidden) {
      // Scrolling down — hide header
      mobileHeader.style.transition  = 'transform 0.3s ease';
      mobileFilters.style.transition = 'transform 0.3s ease';
      mobileHeader.style.transform   = 'translateY(-100%)';
      mobileFilters.style.transform  = 'translateY(-100%)';
      hidden = true;
    } else if (y < lastY - 4 && hidden) {
      // Scrolling up — show header
      mobileHeader.style.transform  = 'translateY(0)';
      mobileFilters.style.transform = 'translateY(0)';
      hidden = false;
    }
    lastY = y;
  }, { passive: true });
}

// ═══════════════════════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  renderGrid();
  initFilters();
  initModal();
  initKeyboard();
  initMobileHeaderBehavior();
});
