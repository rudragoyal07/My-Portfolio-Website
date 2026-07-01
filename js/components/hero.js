/**
 * HERO ANIMATION — hero.js
 *
 * Cinematic portal zoom effect using GSAP ScrollTrigger.
 *
 * Animation sequence:
 * 1. Hero section is PINNED (stays in place while user scrolls)
 * 2. Circular clip-path EXPANDS: photo zooms from center-circle to left panel
 * 3. Flanking text FADES OUT
 * 4. Info panel SLIDES IN from right
 * 5. Section UNPINS → normal scroll resumes
 */

export function initHero() {
  // Bail if GSAP isn't loaded
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    console.warn('[Hero] GSAP or ScrollTrigger not found. Animations disabled.');
    revealHeroFallback();
    return;
  }

  // Skip complex animation on mobile
  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  if (isMobile) {
    revealHeroFallback();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const photoLayer  = document.querySelector('.hero__photo-layer');
  const textLeft    = document.querySelector('.hero__text-left');
  const textRight   = document.querySelector('.hero__text-right');
  const scrollHint  = document.querySelector('.hero__scroll-hint');
  const portalRing  = document.querySelector('.hero__portal-ring');
  const portalOuter = document.querySelector('.hero__portal-ring-outer');
  const infoPanel   = document.querySelector('.hero__info-panel');
  const heroName    = document.querySelector('.hero__name');
  const heroYear    = document.querySelector('.hero__year');

  if (!photoLayer) return;

  // ── Set initial state of info panel via GSAP ──────────────
  // This ensures GSAP owns all transform properties (no CSS conflicts)
  gsap.set(infoPanel, {
    yPercent: -50,   // centers vertically (replaces CSS translateY(-50%))
    x: 70,          // starts 70px to the right (will animate to 0)
    opacity: 0,
    pointerEvents: 'none',
  });

  // ── Page load entrance animation ──────────────────────

  const loadTl = gsap.timeline({ delay: 0.3 });

  loadTl
    .from(photoLayer, {
      clipPath: 'circle(0% at 50% 50%)',
      duration: 1.2,
      ease: 'power3.out',
    })
    .from([textLeft, textRight], {
      opacity: 0,
      x: (i) => i === 0 ? -40 : 40,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power2.out',
    }, '-=0.6')
    .from([heroName, scrollHint, heroYear], {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.out',
    }, '-=0.4')
    .from(portalRing, {
      opacity: 0,
      scale: 0.8,
      duration: 0.8,
      ease: 'back.out(2)',
    }, '-=0.8');

  // ── Scroll-triggered portal zoom animation ─────────────

  // On desktop: calculate where the circle should expand to
  // Expands from center to fill left side
  const finalRadius  = Math.round(window.innerWidth * 0.23);  // ~23vw
  const finalCenterX = Math.round(window.innerWidth * 0.23);  // 23% from left

  const scrollTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: '+=140%',
      scrub: 1.4,
      pin: true,
      anticipatePin: 1,
    },
  });

  scrollTl
    // Phase 1 (0 – 40%): fade text, shrink ring
    .fromTo([textLeft, textRight, heroName, scrollHint, heroYear], 
      { opacity: 1, y: 0 },
      {
        opacity: 0,
        y: -20,
        duration: 0.35,
        stagger: 0.04,
        ease: 'power2.in',
        immediateRender: false
      }, 0
    )
    .fromTo([portalRing, portalOuter], 
      { opacity: 1, scale: 1 },
      {
        opacity: 0,
        scale: 0.7,
        duration: 0.3,
        immediateRender: false
      }, 0
    )

    // Phase 2 (20 – 100%): expand container and move left
    // object-fit: cover dynamically handles keeping the image filled with NO straight edges
    .fromTo(photoLayer, 
      { 
        width: 340, 
        height: 340, 
        left: '50%',
      },
      {
        width: finalRadius * 2,
        height: finalRadius * 2,
        left: finalCenterX,
        duration: 0.8,
        ease: 'power2.inOut',
        immediateRender: false
      }, 0.2
    )

    // Phase 3 (60 – 100%): info panel slides in from right
    .to(infoPanel, {
      opacity: 1,
      x: 0,
      pointerEvents: 'auto',
      duration: 0.5,
      ease: 'power2.out',
    }, 0.65);

  // ── Responsive recalculation on resize ─────────────────
  window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
  });
}

/* ── Fallback (mobile / no GSAP) ─────────────────────────── */
function revealHeroFallback() {
  const elements = document.querySelectorAll(
    '.hero__text-left, .hero__text-right, .hero__name, .hero__scroll-hint, .hero__year'
  );
  elements.forEach(el => {
    if (el) el.style.opacity = '1';
  });
}
