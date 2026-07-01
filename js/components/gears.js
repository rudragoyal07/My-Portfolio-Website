/**
 * GEARS — Mechanical Background System
 * Injects a highly detailed, rotating blueprint gear system into the DOM.
 */

export function initGears() {
  const container = document.createElement('div');
  container.className = 'gear-system-container';
  container.setAttribute('aria-hidden', 'true');

  container.innerHTML = `
    <!-- SVG Definitions (Hidden) -->
    <svg style="display: none;">
      <defs>
        <!-- Gear A (16 Teeth, radius=60) -->
        <g id="gear-16">
          <circle cx="0" cy="0" r="60" fill="none" stroke="currentColor" stroke-width="10" stroke-dasharray="11.78 11.78" />
          <circle cx="0" cy="0" r="55" fill="none" stroke="currentColor" stroke-width="2" />
          <circle cx="0" cy="0" r="40" fill="none" stroke="currentColor" stroke-width="4" />
          <circle cx="0" cy="0" r="20" fill="none" stroke="currentColor" stroke-width="2" />
          <g stroke="currentColor" stroke-width="4">
            <line x1="0" y1="-55" x2="0" y2="55" />
            <line x1="-55" y1="0" x2="55" y2="0" />
            <line x1="-38.9" y1="-38.9" x2="38.9" y2="38.9" />
            <line x1="-38.9" y1="38.9" x2="38.9" y2="-38.9" />
          </g>
          <circle cx="0" cy="0" r="14" fill="var(--bg-primary)" stroke="currentColor" stroke-width="3" />
          <circle cx="0" cy="0" r="5" fill="currentColor" />
        </g>

        <!-- Gear B (12 Teeth, radius=45) -->
        <g id="gear-12">
          <circle cx="0" cy="0" r="45" fill="none" stroke="currentColor" stroke-width="10" stroke-dasharray="11.78 11.78" />
          <circle cx="0" cy="0" r="40" fill="none" stroke="currentColor" stroke-width="2" />
          <circle cx="0" cy="0" r="25" fill="none" stroke="currentColor" stroke-width="2" />
          <g stroke="currentColor" stroke-width="4">
            <line x1="0" y1="-40" x2="0" y2="40" />
            <line x1="-40" y1="0" x2="40" y2="0" />
            <line x1="-28.3" y1="-28.3" x2="28.3" y2="28.3" />
            <line x1="-28.3" y1="28.3" x2="28.3" y2="-28.3" />
          </g>
          <circle cx="0" cy="0" r="10" fill="var(--bg-primary)" stroke="currentColor" stroke-width="2" />
          <circle cx="0" cy="0" r="3" fill="currentColor" />
        </g>

        <!-- Gear C (8 Teeth, radius=30) -->
        <g id="gear-8">
          <circle cx="0" cy="0" r="30" fill="none" stroke="currentColor" stroke-width="10" stroke-dasharray="11.78 11.78" />
          <circle cx="0" cy="0" r="25" fill="none" stroke="currentColor" stroke-width="2" />
          <circle cx="0" cy="0" r="12" fill="none" stroke="currentColor" stroke-width="2" />
          <g stroke="currentColor" stroke-width="4">
            <line x1="0" y1="-25" x2="0" y2="25" />
            <line x1="-25" y1="0" x2="25" y2="0" />
          </g>
          <circle cx="0" cy="0" r="6" fill="var(--bg-primary)" stroke="currentColor" stroke-width="2" />
          <circle cx="0" cy="0" r="2" fill="currentColor" />
        </g>
      </defs>
    </svg>

    <!-- Top Right Cluster -->
    <!-- Center of main gear is at (100, -100). We mesh the others around it -->
    <svg class="gear-system gear-system--tr" viewBox="-200 -200 400 400">
      <!-- Main Gear 16 -->
      <g transform="translate(50, -50)">
        <g class="gear-spin-cw-20s"><use href="#gear-16" /></g>
      </g>
      
      <!-- Meshing Gear 12 -->
      <!-- Distance = 60+45 = 105. dx=-85, dy=61.6 => sqrt(7225+3794) = 105 -->
      <g transform="translate(-35, 11.6)">
        <g transform="rotate(7.5)">
          <g class="gear-spin-ccw-15s"><use href="#gear-12" /></g>
        </g>
      </g>

      <!-- Meshing Gear 8 -->
      <!-- Mesh to Gear 12. Distance = 45+30 = 75. dx=-60, dy=-45 => sqrt(3600+2025) = 75 -->
      <!-- Center = (-35 - 60, 11.6 - 45) = (-95, -33.4) -->
      <g transform="translate(-95, -33.4)">
        <g transform="rotate(11.25)">
          <g class="gear-spin-cw-10s"><use href="#gear-8" /></g>
        </g>
      </g>
    </svg>

    <!-- Bottom Left Cluster -->
    <svg class="gear-system gear-system--bl" viewBox="-200 -200 400 400">
      <!-- Main Gear 16 -->
      <g transform="translate(-50, 50)">
        <g class="gear-spin-ccw-20s"><use href="#gear-16" /></g>
      </g>
      
      <!-- Meshing Gear 12 -->
      <g transform="translate(35, -11.6)">
        <g transform="rotate(7.5)">
          <g class="gear-spin-cw-15s"><use href="#gear-12" /></g>
        </g>
      </g>
    </svg>
  `;

  // Insert at the beginning of the body so it sits at the absolute back (z-index 0 handles layering)
  document.body.prepend(container);
}
