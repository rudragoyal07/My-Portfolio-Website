/** Shared controls and depth ordering for the portfolio's layered carousels. */
export function initCardStack(root, { titles, noun, open }) {
  const track = root.querySelector('.card-stack__track');
  const cards = Array.from(track.children);
  const count = cards.length;
  if (!count) return;

  const captions = root.querySelector('.card-stack__captions');
  const status = root.querySelector('[role="status"]');
  const counter = root.querySelector('.card-stack__count');
  const previous = root.querySelector('.prev-btn');
  const next = root.querySelector('.next-btn');
  const focusTargets = cards.map(card => open ? card.querySelector('button') : card);
  let active = 0;

  function show(index) {
    const moveFocus = track.contains(document.activeElement) || captions?.contains(document.activeElement);
    active = (index + count) % count;

    cards.forEach((card, i) => {
      let offset = (i - active + count) % count;
      if (offset > count / 2) offset -= count;
      const centered = offset === 0;
      card.dataset.position = Math.abs(offset) > 2 ? 'back' : String(offset);
      card.inert = Math.abs(offset) > 2;
      focusTargets[i].tabIndex = centered ? 0 : -1;
      if (captions) captions.children[i].inert = !centered;
      if (open) {
        focusTargets[i].setAttribute('aria-label', (centered ? 'Open ' : 'Show ') + titles[i]);
        if (centered) focusTargets[i].setAttribute('aria-haspopup', 'dialog');
        else focusTargets[i].removeAttribute('aria-haspopup');
      } else {
        card.setAttribute('aria-hidden', String(!centered));
      }
    });

    status.textContent = `${titles[active]}, ${noun} ${active + 1} of ${count}`;
    if (counter) counter.textContent = `${active + 1} / ${count}`;
    if (moveFocus) focusTargets[active].focus({ preventScroll: true });
  }

  cards.forEach((card, i) => {
    const target = open ? focusTargets[i] : card;
    target.addEventListener('click', () => {
      if (i !== active) show(i);
      else if (open) open(i);
    });
  });
  show(0);
  previous.hidden = next.hidden = count < 2;
  if (count < 2) return;

  previous.addEventListener('click', () => show(active - 1));
  next.addEventListener('click', () => show(active + 1));
  root.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(active + (event.key === 'ArrowLeft' ? -1 : 1));
  });

  let start;
  track.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  track.addEventListener('touchcancel', () => { start = null; });
  track.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
    event.preventDefault();
    show(active + (dx < 0 ? 1 : -1));
  }, { passive: false });
}
