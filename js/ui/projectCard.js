/**
 * UI COMPONENT — projectCard.js
 *
 * Generates the HTML for a single project card.
 * This component is completely data-source agnostic.
 * It receives a plain project object and returns HTML string.
 */

/**
 * Create a project card HTML string.
 * @param {Object} project - Project data object matching projects.json schema
 * @returns {string} HTML string for the project card
 */
export function createProjectCard(project) {
  const {
    title = 'Untitled Project',
    shortDescription = '',
    technologies = [],
    links = {},
    media = {},
    status = 'completed',
    featured = false,
  } = project;

  const statusClass = status === 'completed' ? 'completed' : 'progress';
  const statusLabel = status === 'completed' ? 'Completed' : 'In Progress';

  const githubBtn = links.github
    ? `<a href="${links.github}" target="_blank" rel="noopener noreferrer"
          class="project-card__link-btn" aria-label="View on GitHub"
          data-cursor-hover>
         ${iconGithub()}
       </a>`
    : '';

  const liveBtn = links.live
    ? `<a href="${links.live}" target="_blank" rel="noopener noreferrer"
          class="project-card__link-btn" aria-label="View Live Demo"
          data-cursor-hover>
         ${iconExternal()}
       </a>`
    : '';

  const thumbnail = media.thumbnail
    ? `<img src="${media.thumbnail}" alt="${title} preview" loading="lazy">`
    : `<div class="project-card__thumb-placeholder" aria-hidden="true">
         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
           <rect x="3" y="3" width="18" height="18" rx="3"/>
           <path d="M3 9h18M9 21V9"/>
         </svg>
       </div>`;

  const tags = technologies.slice(0, 4).map(tech =>
    `<span class="tag" role="listitem">${tech}</span>`
  ).join('');

  const moreTags = technologies.length > 4
    ? `<span class="tag" style="background:rgba(0,0,0,0.3)">+${technologies.length - 4}</span>`
    : '';

  return `
    <article class="project-card glass-card reveal"
             role="button"
             tabindex="0"
             data-project-id="${project.id}"
             data-cursor-hover
             aria-label="View details for ${title}">
      <div class="project-card__thumb">
        ${thumbnail}
        <div class="project-card__thumb-overlay" aria-hidden="true"></div>
        <div class="project-card__links" aria-label="Project links">
          ${githubBtn}
          ${liveBtn}
        </div>
        ${featured ? '<span class="project-card__featured-badge" aria-label="Featured project">★</span>' : ''}
      </div>
      <div class="project-card__body">
        <h3 class="project-card__title">${title}</h3>
        <p class="project-card__desc">${shortDescription}</p>
        <div class="project-card__tags" role="list" aria-label="Technologies used">
          ${tags}${moreTags}
        </div>
        <div class="project-card__status project-card__status--${statusClass}">
          <span class="project-card__status-dot" aria-hidden="true"></span>
          <span>${statusLabel}</span>
        </div>
      </div>
    </article>
  `;
}

/* ── Icon Helpers ─────────────────────────────────────────── */

function iconGithub() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.4 1 .1-.7.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2 0-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4 18.3 4.3 18.3 4.3c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 0z"/>
  </svg>`;
}

function iconExternal() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15,3 21,3 21,9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>`;
}
