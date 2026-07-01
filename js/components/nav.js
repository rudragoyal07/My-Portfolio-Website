/**
 * NAVIGATION — nav.js
 *
 * Handles:
 * - Scroll state (adds --scrolled class when past hero)
 * - Active section highlight via IntersectionObserver
 * - Mobile hamburger menu toggle
 * - Smooth scroll to sections on link click
 */

export function initNav() {
  const nav        = document.getElementById('navbar');
  const hamburger  = document.querySelector('.nav__hamburger');
  const mobileMenu = document.querySelector('.nav__mobile');
  const navLinks   = document.querySelectorAll('.nav__link, .nav__mobile-link');

  if (!nav) return;

  /* ── Scroll state ─────────────────────────────────────── */
  const scrollThreshold = 80;

  const updateScrollState = () => {
    if (window.scrollY > scrollThreshold) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  };

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  /* ── Active section highlighting ──────────────────────── */
  const sections = document.querySelectorAll('section[id]');

  const observerOptions = {
    rootMargin: '-40% 0px -55% 0px',
    threshold: 0,
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  /* ── Mobile hamburger ─────────────────────────────────── */
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
      hamburger.setAttribute('aria-expanded', isOpen);
    });
  }

  /* ── Smooth scroll on link click ──────────────────────── */
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;

      // Close mobile menu if open
      if (mobileMenu && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        hamburger?.classList.remove('open');
        document.body.style.overflow = '';
      }

      // Scroll to section — Lenis handles smooth scroll
      if (window.lenisInstance) {
        window.lenisInstance.scrollTo(target, { offset: -72 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Logo click → scroll to top ──────────────────────── */
  const logo = document.querySelector('.nav__logo');
  if (logo) {
    logo.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.lenisInstance) {
        window.lenisInstance.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }
}
