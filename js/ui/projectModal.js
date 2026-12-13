import { escapeText, projectImage, projectLink, statusLabels, tags } from './projectContent.js';

export function initModalListeners() {
  const modal = document.getElementById('project-modal');
  document.getElementById('modal-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });
  modal.addEventListener('close', () => window.lenisInstance?.start());
}

export function openModal(project) {
  const modal = document.getElementById('project-modal');
  const notes = [
    ['Features', project.features],
    ['Challenges', project.challenges],
    ['Future improvements', project.futureImprovements],
  ].filter(([, items]) => items?.length);
  const image = projectImage(project);
  const meta = [project.category, project.timeline, statusLabels[project.status]].filter(Boolean);
  const links = project.links || {};
  const link = (url, label) => projectLink(url, label, 'modal__link', escapeText(label) + ' ↗');

  modal.querySelector('.modal__scroll').innerHTML = `
    ${image ? '<div class="modal__hero">' + image + '</div>' : ''}
    <div class="modal__body">
      <div class="modal__meta">${meta.map(item => '<span>' + escapeText(item) + '</span>').join('')}</div>
      <h2 id="modal-title">${escapeText(project.title)}</h2>
      <p class="modal__summary">${escapeText(project.description || project.shortDescription)}</p>
      ${project.technologies?.length ? '<div class="modal__tags">' + tags(project.technologies) + '</div>' : ''}
      <div class="modal__links">
        ${link(links.live, 'Open live site')}${link(links.github, 'View source')}${link(links.demo, links.demoLabel || 'View demo')}
      </div>
      <div class="modal__notes">${notes.map(([heading, items]) => `<section><h3>${heading}</h3><ul>${items.map(item => '<li>' + escapeText(item) + '</li>').join('')}</ul></section>`).join('')}</div>
    </div>`;
  window.lenisInstance?.stop();
  modal.showModal();
  modal.querySelector('.modal__scroll').scrollTop = 0;
}
