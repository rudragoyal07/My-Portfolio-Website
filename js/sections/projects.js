/**
 * RENDERING LAYER — projects.js
 *
 * Orchestrates the Projects section.
 * - Calls the Data Layer (projectsRepository) to fetch data
 * - Uses the UI component (projectCard) to render cards
 * - Applies 3D tilt effect on hover
 * - Manages horizontal carousel navigation
 * - Manages detailed project modal
 */

import { getProjects } from '../data/projectsRepository.js';
import { createProjectCard } from '../ui/projectCard.js';
import { openModal, initModalListeners } from '../ui/projectModal.js';

const GRID_ID = 'projects-grid';
let cachedProjects = []; // Store projects for modal access

/**
 * Initialize the projects section.
 */
export async function initProjectsSection() {
  const grid = document.getElementById(GRID_ID);
  if (!grid) return;

  // Show loading state
  grid.innerHTML = renderLoadingState();

  cachedProjects = await getProjects();

  grid.setAttribute('aria-busy', 'false');
  if (cachedProjects.length === 0) {
    grid.innerHTML = renderEmptyState();
    initCarousel();
    return;
  }

  // Render all project cards
  grid.innerHTML = cachedProjects.map(createProjectCard).join('');

  // Apply interactions
  grid.querySelectorAll('.project-card').forEach(card => {
    if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) applyTiltEffect(card);
    card.querySelector('.project-card__open').addEventListener('click', () => {
      openModal(cachedProjects.find(project => project.id === card.dataset.projectId));
    });
  });

  // Init Carousel
  initCarousel();
  
  // Init Modal Close Listeners
  initModalListeners();
}

/* ── Carousel Logic ──────────────────────────────────────── */

function initCarousel() {
  const track = document.getElementById('projects-grid');
  const prevBtn = document.getElementById('proj-prev');
  const nextBtn = document.getElementById('proj-next');

  if (!track || !prevBtn || !nextBtn) return;

  const updateButtons = () => {
    const isAtStart = track.scrollLeft <= 2;
    const isAtEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    prevBtn.disabled = isAtStart;
    nextBtn.disabled = isAtEnd;
  };

  const scrollTrack = (direction) => {
    const cardWidth = track.firstElementChild ? track.firstElementChild.offsetWidth : track.clientWidth;
    const scrollAmount = direction === 'prev' ? -(cardWidth + 24) : (cardWidth + 24);
    
    try {
      track.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    } catch (e) {
      track.scrollLeft += scrollAmount;
    }
  };

  prevBtn.addEventListener('click', () => scrollTrack('prev'));
  nextBtn.addEventListener('click', () => scrollTrack('next'));
  track.addEventListener('scroll', updateButtons, { passive: true });
  
  // Initial check
  updateButtons();
  window.addEventListener('resize', updateButtons, { passive: true });
}

/* ── Card tilt ─────────────────────────────────────────── */

function applyTiltEffect(card) {
  const MAX_ROTATE = 8; // max degrees of tilt

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -MAX_ROTATE;
    const rotateY = ((x - centerX) / centerX) * MAX_ROTATE;

    // Apply transform only on hover to not interfere with CSS transitions
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateZ(0)';
    card.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'none';
  });
}

/* ── State Templates ─────────────────────────────────────── */

function renderLoadingState() {
  return Array(3).fill(0).map(() => `
    <div class="project-card glass-card" style="min-height:300px; animation: shimmer 1.5s ease-in-out infinite alternate;">
      <div style="height:180px; background:rgba(255,255,255,0.02); border-radius:12px 12px 0 0;"></div>
      <div style="padding:24px; display:flex; flex-direction:column; gap:12px;">
        <div style="height:20px; background:rgba(255,255,255,0.04); border-radius:6px; width:70%;"></div>
        <div style="height:14px; background:rgba(255,255,255,0.03); border-radius:6px;"></div>
        <div style="height:14px; background:rgba(255,255,255,0.03); border-radius:6px; width:80%;"></div>
      </div>
    </div>
  `).join('');
}

function renderEmptyState() {
  return `
    <div class="projects__empty">
      <div class="projects__empty-icon" aria-hidden="true">📁</div>
      <h3>No projects yet</h3>
    </div>
  `;
}
