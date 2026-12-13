import { escapeText, projectImage, projectLink, statusLabels, tags } from './projectContent.js';

export function createProjectCard(project) {
  const { title, category, shortDescription, links = {}, technologies = [], status } = project;
  const more = technologies.length - 4;
  const statusLabel = statusLabels[status] ?? 'In progress';
  const link = (url, label, icon) => projectLink(url, label, 'project-card__link-btn', icon);
  return `<article role="listitem" class="project-card glass-card" data-project-id="${escapeText(project.id)}">
    <div class="project-card__thumb">
      ${projectImage(project, true)}
      ${project.featured ? '<span class="project-card__featured-badge">★ Featured</span>' : ''}
      <div class="project-card__links">
        ${link(links.github, title + ' on GitHub', iconGithub())}
        ${link(links.live, 'Visit ' + title, iconExternal())}
      </div>
    </div>
    <div class="project-card__body">
      <span class="project-card__category">${escapeText(category)}</span>
      <h3 class="project-card__title"><button type="button" class="project-card__open" aria-haspopup="dialog">${escapeText(title)}</button></h3>
      <p class="project-card__desc">${escapeText(shortDescription)}</p>
      <div class="project-card__tags">${tags(technologies.slice(0, 4))}${more > 0 ? '<span class="tag">+' + more + '</span>' : ''}</div>
      <div class="project-card__foot">
        <span class="project-card__status project-card__status--${status === 'in-progress' ? 'progress' : 'completed'}"><span class="project-card__status-dot"></span>${escapeText(statusLabel)}</span>
        <span class="project-card__read" aria-hidden="true">View project ↗</span>
      </div>
    </div>
  </article>`;
}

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
