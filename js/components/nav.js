export function initNav() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const links = nav.querySelector('.nav__links');
  const toggle = nav.querySelector('.nav__hamburger');
  const menu = document.getElementById('nav-mobile');
  const sectionLinks = document.querySelectorAll('.nav__link, .nav__mobile-link');
  const compact = window.matchMedia('(max-width: 960px)');

  function positionIndicator() {
    const link = links.querySelector('[aria-current]');
    links.style.setProperty('--indicator-visible', link ? '1' : '0');
    if (link) {
      links.style.setProperty('--indicator-left', link.offsetLeft + 'px');
      links.style.setProperty('--indicator-width', link.offsetWidth + 'px');
    }
  }

  function markSection(id) {
    sectionLinks.forEach(link => {
      if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    positionIndicator();
  }

  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting);
    if (visible.length) markSection(visible[visible.length - 1].target.id);
  }, { rootMargin: '-24% 0px -74% 0px' });
  document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
  new ResizeObserver(positionIndicator).observe(links);
  document.fonts.ready.then(positionIndicator);

  function updateElevation() {
    nav.classList.toggle('nav--scrolled', window.scrollY > 30);
  }
  window.addEventListener('scroll', updateElevation, { passive: true });
  updateElevation();

  function setMenu(open) {
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
    menu.inert = !open;
  }
  toggle.addEventListener('click', () => setMenu(menu.inert));
  compact.addEventListener('change', () => { setMenu(false); positionIndicator(); });
  function closeFromOutside(event) {
    if (!menu.inert && !menu.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
  }
  document.addEventListener('pointerdown', closeFromOutside);
  document.addEventListener('focusin', closeFromOutside);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.inert) {
      setMenu(false);
      toggle.focus();
    }
  });

  [...sectionLinks, nav.querySelector('.nav__logo')].forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = document.querySelector(link.hash);
      if (!target) return;
      event.preventDefault();
      const atTop = target.id === 'hero';
      const offset = -Math.ceil(nav.getBoundingClientRect().bottom + 10);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!menu.inert) {
        setMenu(false);
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
      if (window.lenisInstance) {
        window.lenisInstance.scrollTo(atTop ? 0 : target, { offset: atTop ? 0 : offset, immediate: reduced });
      } else {
        window.scrollTo({ top: atTop ? 0 : target.getBoundingClientRect().top + window.scrollY + offset, behavior: reduced ? 'instant' : 'smooth' });
      }
    });
  });
}
