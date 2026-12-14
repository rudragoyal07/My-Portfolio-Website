/** Scrub the portrait and its backdrop together as the introduction changes. */
export function initHero() {
  const hero = document.getElementById('hero');
  if (!hero || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);
  const bubble = hero.querySelector('.hero__bg-glow');
  const photo = hero.querySelector('.hero__photo-layer');
  const highlights = hero.querySelector('.hero__content');
  const intro = hero.querySelector('.hero__name');
  const hint = hero.querySelector('.hero__scroll-hint');
  const panel = hero.querySelector('.hero__info-panel');
  const rings = hero.querySelectorAll('.hero__portal-ring, .hero__portal-ring-outer');

  // Restore CSS sizing when a pinned layout switches to the stacked layout.
  ScrollTrigger.saveStyles([hero, bubble, photo, highlights, intro, hint, panel, ...rings]);

  gsap.matchMedia().add({
    desktop: '(min-width: 769px) and (min-height: 561px)',
    compact: '(max-width: 768px), (max-height: 560px)',
    reduced: '(prefers-reduced-motion: reduce)',
  }, ({ conditions }) => {
    if (conditions.reduced) return;

    if (conditions.compact) {
      // Follow the actual text height as line breaks change on smaller screens.
      gsap.to(bubble, {
        width: () => Math.min(hero.clientWidth * .98, 620),
        height: () => intro.offsetHeight + 80,
        top: () => intro.offsetTop + intro.offsetHeight / 2,
        borderRadius: '52% 45% 49% 46%',
        ease: 'sine.inOut',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: () => '+=' + Math.min(intro.offsetTop, window.innerHeight * .5),
          invalidateOnRefresh: true,
          scrub: true,
        },
      });
      return;
    }

    gsap.timeline({ delay: .15, defaults: { ease: 'power2.out' } })
      .from(photo, { clipPath: 'circle(0% at 50% 50%)', duration: 1.2 })
      .from(highlights.children, {
        opacity: 0, left: i => i % 2 ? 22 : -22, duration: .6, stagger: .08,
      }, .45)
      .from(intro.children, { opacity: 0, y: 14, duration: .55, stagger: .08 }, .5)
      .from(hint.children, { opacity: 0, duration: .5 }, .95);

    const timeline = gsap.timeline({
      onUpdate() {
        const progress = this.progress();
        intro.inert = highlights.inert = progress > .28;
        panel.inert = progress < .68;
      },
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: '+=140%',
        pin: true,
        anticipatePin: 1,
        scrub: 1.4,
        invalidateOnRefresh: true,
      },
    });

    timeline
      .to([highlights, intro, hint], { opacity: 0, marginTop: -18, duration: .32 }, 0)
      .to(rings, { opacity: 0, scale: .75, duration: .32 }, 0)
      .to(bubble, {
        left: () => panel.offsetLeft + panel.offsetWidth / 2,
        top: '50%',
        width: () => Math.min(hero.clientWidth * .525, panel.offsetWidth * 1.4),
        height: () => panel.offsetHeight * 1.38,
        borderRadius: '51% 46% 49% 44%',
        duration: .82, ease: 'power2.inOut',
      }, .13)
      .to(hero, {
        '--portrait-zoom': 1,
        duration: .8, ease: 'power2.inOut',
      }, .18)
      .fromTo(panel, { opacity: 0, x: 48 }, {
        opacity: 1, x: 0, duration: .38, ease: 'power2.out',
      }, .64);

    return () => {
      intro.inert = highlights.inert = false;
      panel.inert = true;
    };
  });
}
