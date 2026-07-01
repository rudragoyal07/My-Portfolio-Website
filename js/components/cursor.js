/**
 * CUSTOM CURSOR — cursor.js
 *
 * Electric blue glowing dot cursor that follows the mouse.
 * Expands on hoverable elements. Shrinks on click.
 */

export function initCursor() {
  // Don't init on touch devices
  if (window.matchMedia('(max-width: 768px)').matches) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const cursor     = document.getElementById('cursor');
  const cursorAura = document.getElementById('cursor-aura');
  if (!cursor || !cursorAura) return;

  let mouseX = -100, mouseY = -100;
  let auraX  = -100, auraY  = -100;
  let raf;

  /* ── Track mouse position ─────────────────────────────── */
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.opacity = '1';
    cursorAura.style.opacity = '1';
  });

  /* ── Hover state ──────────────────────────────────────── */
  const hoverTargets = 'a, button, [data-cursor-hover], .nav__link, .btn, .project-card, .tag, .contact__item, .social-link, .achievement-card, .nav__hamburger';

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) {
      cursor.classList.add('cursor--hover');
      cursorAura.classList.add('cursor-aura--hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) {
      cursor.classList.remove('cursor--hover');
      cursorAura.classList.remove('cursor-aura--hover');
    }
  });

  /* ── Click state ──────────────────────────────────────── */
  document.addEventListener('mousedown', () => {
    cursor.classList.add('cursor--click');
  });

  document.addEventListener('mouseup', () => {
    cursor.classList.remove('cursor--click');
  });

  /* ── Hide when leaving window ─────────────────────────── */
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    cursorAura.style.opacity = '0';
  });

  /* ── Smooth animation loop ────────────────────────────── */
  const AURA_LERP = 0.12; // How fast aura follows (lower = more lag)

  function animate() {
    // Cursor snaps immediately
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';

    // Aura lerps (creates trailing effect)
    auraX += (mouseX - auraX) * AURA_LERP;
    auraY += (mouseY - auraY) * AURA_LERP;
    cursorAura.style.left = auraX + 'px';
    cursorAura.style.top  = auraY + 'px';

    raf = requestAnimationFrame(animate);
  }

  raf = requestAnimationFrame(animate);
}
