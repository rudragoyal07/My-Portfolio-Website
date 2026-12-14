/** Play on arrival and rearm only after the entire track has left the viewport. */
function initCardEntrances() {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) entry.target.dataset.entrance = 'waiting';
      else if (entry.intersectionRatio >= .7) entry.target.dataset.entrance = 'open';
    }
  }, { threshold: [0, .7] });

  document.querySelectorAll('.card-stack__track').forEach(track => {
    if (track.childElementCount < 2) return;
    track.dataset.entrance = 'waiting';
    observer.observe(track);
  });
}

export function initScrollAnimations() {
  initCardEntrances();
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.matchMedia().add({
    wide: '(min-width: 769px)',
    compact: '(max-width: 768px)',
    reduced: '(prefers-reduced-motion: reduce)',
  }, ({ conditions }) => {
    if (conditions.reduced) return;
    const wide = conditions.wide;
    document.querySelectorAll('#about, #about ~ section').forEach((section, index) => {
      if (section.querySelector('.card-stack')) return;
      const stage = section.querySelector(':scope > .container');
      if (!stage) return;
      const direction = index % 2 ? 1 : -1;
      // Leave the middle of each shot still for reading, focus and card selection.
      const camera = gsap.timeline({
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: .48 },
      });
      camera.fromTo(stage, {
        xPercent: wide ? direction * 3.5 : 0,
        y: wide ? 64 : 28,
        scale: wide ? .95 : .985,
        transformOrigin: '50% 24%',
      }, { xPercent: 0, y: 0, scale: 1, duration: .26, ease: 'sine.out' }, 0)
        .to(stage, {
          xPercent: wide ? -direction * 1.5 : 0,
          y: wide ? -30 : -12,
          scale: wide ? .985 : 1,
          duration: .18,
          ease: 'sine.in',
        }, .82);
    });

    const frame = document.querySelector('.about__image-frame');
    if (frame) {
      gsap.fromTo(frame, { clipPath: 'inset(10% 0% 10% 0% round 32px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 32px)', ease: 'sine.out',
        scrollTrigger: { trigger: frame, start: 'top 96%', end: 'top 48%', scrub: .4 },
      });
      gsap.fromTo(frame.querySelector('img'), { scale: 1.17, yPercent: -3 }, {
        scale: 1.09, yPercent: 3, ease: 'none',
        scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: .5 },
      });
    }
  });
}

/* ── Counter animation for stat numbers ──────────────────── */
export function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'), 10);
    const suffix = counter.getAttribute('data-suffix') || '';

    if (typeof gsap !== 'undefined') {
      gsap.to({ val: 0 },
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
