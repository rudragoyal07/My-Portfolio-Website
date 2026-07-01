/**
 * SKILLS SECTION — skills.js
 *
 * Renders skill categories from a config object.
 * Skills data lives here (not in JSON, since skills
 * rarely change independently like projects do).
 */

const SKILLS_DATA = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'code',
    skills: ['Python', 'C++', 'JavaScript', 'HTML', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'layout',
    skills: ['React', 'Next.js', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'server',
    skills: ['Node.js', 'Flask', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'database',
    skills: ['MongoDB', 'Supabase', 'MySQL'],
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    icon: 'cpu',
    skills: ['PyTorch', 'TensorFlow', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    icon: 'cloud',
    skills: ['AWS', 'GitHub Actions', 'Vercel', 'Netlify'],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'tool',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Jupyter Notebook', 'Google Colab'],
  },
  {
    id: 'soft',
    title: 'Soft Skills',
    icon: 'users',
    skills: ['Leadership', 'Public Speaking', 'Problem Solving', 'Team Collaboration', 'Communication', 'Time Management'],
    modifier: 'soft',
  },
];

export function initSkillsSection() {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;

  grid.innerHTML = SKILLS_DATA.map(category => renderCategory(category)).join('');
}

function renderCategory({ id, title, icon, skills, modifier = '' }) {
  const iconSvg = getIcon(icon);
  const tags = skills.map(skill =>
    `<span class="tag" role="listitem">${skill}</span>`
  ).join('');

  return `
    <div class="skill-category glass-card reveal ${modifier ? `skill-category--${modifier}` : ''}"
         id="skill-${id}"
         role="region"
         aria-label="${title} skills">
      <div class="skill-category__header">
        <div class="skill-category__icon" aria-hidden="true">
          ${iconSvg}
        </div>
        <h3 class="skill-category__title">${title}</h3>
      </div>
      <div class="skill-category__tags" role="list" aria-label="${title}">
        ${tags}
      </div>
    </div>
  `;
}

/* ── Minimal inline SVG icons ────────────────────────────── */
function getIcon(name) {
  const icons = {
    code:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    layout:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>`,
    server:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
    database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/></svg>`,
    cpu:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="6" height="6"/><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="1"/><line x1="15" y1="3" x2="15" y2="1"/><line x1="9" y1="23" x2="9" y2="21"/><line x1="15" y1="23" x2="15" y2="21"/><line x1="3" y1="9" x2="1" y2="9"/><line x1="3" y1="15" x2="1" y2="15"/><line x1="23" y1="9" x2="21" y2="9"/><line x1="23" y1="15" x2="21" y2="15"/></svg>`,
    cloud:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 10h-1.3A6 6 0 0 0 4 11c-1.7.6-3 2.1-3 3.8C1 17.1 2.9 19 5.2 19H18a4 4 0 0 0 0-8z"/></svg>`,
    tool:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    users:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  };
  return icons[name] || icons.code;
}
