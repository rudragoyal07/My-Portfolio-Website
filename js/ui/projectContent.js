export const statusLabels = {
  completed: 'Completed',
  'in-progress': 'In progress',
  prototype: 'Prototype',
  contribution: 'Open-source contribution',
  internship: 'Internship',
};

export function escapeText(value = '') {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

// A project image may be hosted with the portfolio or at an HTTPS URL.
export function projectUrl(value, image = false) {
  if (!value) return '';
  try {
    const url = image ? new URL(value, new URL('../../', import.meta.url)) : new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

export function projectImage(project, lazy = false) {
  const src = projectUrl(project.media?.thumbnail, true);
  if (!src) return '';
  return `<img src="${escapeText(src)}" alt="${escapeText(project.media.alt ?? project.title)}" ${lazy ? 'loading="lazy"' : ''}>`;
}

export function tags(items = []) {
  return items.map(item => `<span class="tag">${escapeText(item)}</span>`).join('');
}

export function projectLink(url, label, className, contents) {
  const href = projectUrl(url);
  if (!href) return '';
  return `<a href="${escapeText(href)}" target="_blank" rel="noopener noreferrer" class="${className}" aria-label="${escapeText(label)}">${contents}</a>`;
}
