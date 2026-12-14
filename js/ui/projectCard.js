import { escapeText, projectImage, projectLink, statusLabels, tags } from './projectContent.js';

export function createProjectCard(project) {
  return `<div class="project-card card-stack__slide" data-project-id="${escapeText(project.id)}">
    <button type="button" class="project-card__open" tabindex="-1">
      ${projectImage(project, true)}
      ${project.featured ? '<span class="project-card__featured-badge">★ Featured</span>' : ''}
      <span class="project-card__label">
        <span class="project-card__category">${escapeText(project.category)}</span>
        <span class="project-card__title">${escapeText(project.title)}</span>
      </span>
      <span class="project-card__arrow" aria-hidden="true">↗</span>
    </button>
  </div>`;
}

export function createProjectCaption(project) {
  const { title, links = {}, technologies = [] } = project;
  return `<div class="project-caption card-stack__caption" inert>
    <p>${escapeText(project.shortDescription)}</p>
    <div class="project-caption__tags">${tags(technologies)}</div>
    <div class="project-caption__links">
      <span>${escapeText(statusLabels[project.status] || 'In progress')}</span>
      ${projectLink(links.github, title + ' on GitHub', 'project-caption__link', 'GitHub ↗')}
      ${projectLink(links.live, 'Visit ' + title, 'project-caption__link', 'Live site ↗')}
    </div>
  </div>`;
}
