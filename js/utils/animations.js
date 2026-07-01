/**
 * SCROLL ANIMATIONS — animations.js
 *
 * Handles all section scroll-reveal animations using GSAP ScrollTrigger.
 * Applied to elements with the .reveal class.
 */

export function initScrollAnimations() {
  // Bail if GSAP not loaded
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    // Fallback: just show all elements
    document.querySelectorAll('.reveal').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ── Generic reveal for .reveal elements ──────────────── */
  gsap.utils.toArray('.reveal').forEach((el) => {
    gsap.fromTo(el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 95%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  /* ── Section headers stagger ──────────────────────────── */
  document.querySelectorAll('.section__header').forEach((header) => {
    const children = header.children;
    gsap.fromTo(children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: header,
          start: 'top 95%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  /* ── Achievement cards stagger ────────────────────────── */
  document.querySelectorAll('.achievements__grid').forEach((grid) => {
    const cards = grid.querySelectorAll('.achievement-card');
    gsap.fromTo(cards,
      { opacity: 0, y: 50, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: grid,
          start: 'top 95%',
        },
      }
    );
  });

  /* ── Skill categories stagger ─────────────────────────── */
  document.querySelectorAll('#skills-grid').forEach((grid) => {
    const cards = grid.querySelectorAll('.skill-category');
    gsap.fromTo(cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: grid,
          start: 'top 95%',
        },
      }
    );
  });

  /* ── Education carousel ─────────────────────────────── */
  const eduCarousel = document.querySelector('.education__carousel-wrapper');
  if (eduCarousel) {
    gsap.fromTo(eduCarousel,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: eduCarousel,
          start: 'top 95%',
        },
      }
    );
  }

  /* ── About section ────────────────────────────────────── */
  const aboutVisual  = document.querySelector('.about__visual');
  const aboutContent = document.querySelector('.about__content');

  if (aboutVisual && aboutContent) {
    gsap.fromTo(aboutVisual,
      { opacity: 0, x: -50 },
      {
        opacity: 1, x: 0,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: { trigger: '#about', start: 'top 95%' },
      }
    );
    gsap.fromTo(aboutContent,
      { opacity: 0, x: 50 },
      {
        opacity: 1, x: 0,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: { trigger: '#about', start: 'top 95%' },
      }
    );
  }

  /* ── Contact section ──────────────────────────────────── */
  const contactInfo = document.querySelector('.contact__info');
  const contactForm = document.querySelector('.contact__form-wrap');

  if (contactInfo && contactForm) {
    gsap.fromTo(contactInfo,
      { opacity: 0, x: -40 },
      {
        opacity: 1, x: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: '#contact', start: 'top 95%' },
      }
    );
    gsap.fromTo(contactForm,
      { opacity: 0, x: 40 },
      {
        opacity: 1, x: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: '#contact', start: 'top 95%' },
      }
    );
  }
}

/* ── Counter animation for stat numbers ──────────────────── */
export function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'), 10);
    const suffix = counter.getAttribute('data-suffix') || '';

    if (typeof gsap !== 'undefined') {
      gsap.fromTo({ val: 0 },
        { val: target, duration: 2, ease: 'power2.out',
          onUpdate: function() {
            counter.textContent = Math.round(this.targets()[0].val) + suffix;
          },
          scrollTrigger: { trigger: counter, start: 'top 95%' }
        }
      );
    } else {
      counter.textContent = target + suffix;
    }
  });
}
