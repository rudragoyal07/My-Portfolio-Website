/**
 * MAIN ENTRY POINT — main.js
 *
 * Bootstraps the entire portfolio.
 * Import order matters for initialization sequence.
 */

import { initCursor }           from './components/cursor.js';
import { initParticles }        from './components/particles.js';
import { initGears }            from './components/gears.js';
import { initNav }              from './components/nav.js';
import { initHero }             from './components/hero.js';
import { initProjectsSection }  from './sections/projects.js?v=card-fan-1';
import { initSkillsSection }    from './sections/skills.js?v=card-fan-1';
import { initEducationSection } from './sections/education.js?v=card-fan-1';
import { initScrollAnimations, initCounters } from './utils/animations.js?v=auto-entrance';

/* ── Lenis Smooth Scroll ──────────────────────────────────── */
function initLenis() {
  if (typeof Lenis === 'undefined') return;

  const lenis = new Lenis({
    duration: 1.3,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    smooth: true,
    smoothTouch: false,
  });

  // Store globally so nav can use it
  window.lenisInstance = lenis;

  // Connect Lenis to GSAP ticker for ScrollTrigger sync
  if (typeof gsap !== 'undefined') {
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } else {
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }
}

/* ── Contact form handler ─────────────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.form__submit');
    const originalText = btn.innerHTML;

    // Visual feedback
    btn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
      Message Sent!
    `;
    btn.style.background = 'var(--success)';
    btn.style.color = 'var(--bg-primary)';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = '';
      btn.style.color = '';
      btn.disabled = false;
      form.reset();
    }, 3500);
  });
}

/* ── Bootstrap ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', async () => {
  const entryHash = location.hash;
  // Order: cursor → lenis → particles → nav → hero → sections → scroll anims

  initCursor();
  initLenis();
  initParticles('ember-canvas');
  initGears();
  initNav();
  initHero();

  // Render dynamic sections
  initSkillsSection();
  initEducationSection();
  await initProjectsSection(); // async: waits for JSON fetch

  // Init scroll animations AFTER dynamic content is rendered
  initScrollAnimations();
  initCounters();
  initContactForm();

  // Mark page as loaded
  document.documentElement.classList.add('loaded');

  // The initial browser jump can precede the hero pin and the carousel layout.
  const linkedSection = document.getElementById(entryHash.slice(1));
  if (linkedSection?.querySelector('.card-stack') &&
      performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
    requestAnimationFrame(() => {
      const offset = -document.getElementById('navbar').getBoundingClientRect().bottom;
      if (location.hash !== entryHash || linkedSection.getBoundingClientRect().top <= -offset) return;
      if (window.lenisInstance) window.lenisInstance.scrollTo(linkedSection, { offset, immediate: true });
      else window.scrollBy(0, linkedSection.getBoundingClientRect().top + offset);
    });
  }
});
