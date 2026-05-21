/**
 * ComoDrive — script.js
 * Vanilla JS léger, sans dépendances
 */

'use strict';

/* ─────────────────────────────────────────
   1. HEADER — Scroll effect
───────────────────────────────────────── */
(function initScrollHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  let ticking = false;

  function updateHeader() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });

  // Init immédiat
  updateHeader();
})();


/* ─────────────────────────────────────────
   2. MENU MOBILE — Hamburger toggle
───────────────────────────────────────── */
(function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!hamburger || !mobileMenu) return;

  function openMenu() {
    hamburger.classList.add('active');
    mobileMenu.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  // Fermer lors d'un clic sur un lien du menu
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Fermer avec Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
})();


/* ─────────────────────────────────────────
   3. SMOOTH SCROLL — Liens d'ancre
───────────────────────────────────────── */
(function initSmoothScroll() {
  const HEADER_HEIGHT = parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--header-h') || '70',
    10
  );

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      if (!targetId) return;

      const target = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT - 12;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ─────────────────────────────────────────
   4. ANIMATIONS AU SCROLL — Intersection Observer
───────────────────────────────────────── */
(function initScrollAnimations() {
  // Sélectionner toutes les sections/cards à animer
  const targets = document.querySelectorAll(
    '.car-card, .guarantee-card, .island-card, .section-header, .extra-trust, .cta-band__inner, .hero__eyebrow'
  );

  if (!targets.length) return;

  // Ajouter l'attribut data-animate à chaque élément
  targets.forEach((el, i) => {
    el.setAttribute('data-animate', '');
    // Décalage par groupe d'éléments dans la même grille
    const parent = el.parentElement;
    if (parent) {
      const siblings = Array.from(parent.children).filter(c => c.hasAttribute('data-animate'));
      const idx = siblings.indexOf(el);
      if (idx > 0 && idx <= 3) {
        el.setAttribute('data-delay', String(idx));
      }
    }
  });

  // Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // n'animer qu'une fois
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  targets.forEach(el => observer.observe(el));
})();


/* ─────────────────────────────────────────
   5. FOOTER — Année courante
───────────────────────────────────────── */
(function setCurrentYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();


/* ─────────────────────────────────────────
   6. ACTIVE NAV LINK — Au scroll
───────────────────────────────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks = document.querySelectorAll('.nav__link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href === `#${id}`) {
            link.style.color = 'var(--gold)';
          } else {
            link.style.color = '';
          }
        });
      }
    });
  }, {
    threshold: 0.3
  });

  sections.forEach(section => observer.observe(section));
})();


/* ─────────────────────────────────────────
   7. BOUTONS WHATSAPP — Tracking passif (console)
   (Prêt à connecter Google Analytics / Meta Pixel)
───────────────────────────────────────── */
(function initWhatsappTracking() {
  document.querySelectorAll('a[href*="wa.me"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('aria-label') || 'WhatsApp click';
      // Remplacer par gtag() ou fbq() si analytics activé
      console.info('[ComoDrive] WhatsApp CTA clicked:', text);
    });
  });
})();


/* ─────────────────────────────────────────
   8. LAZY LOAD des SVG voitures (performance)
   Les SVG sont inline donc déjà optimaux.
   Ce bloc est prêt pour des vraies images en <img>.
───────────────────────────────────────── */
(function initLazyImages() {
  // Si des images <img loading="lazy"> sont ajoutées plus tard
  if ('loading' in HTMLImageElement.prototype) {
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
      img.src = img.dataset.src || img.src;
    });
  }
})();
