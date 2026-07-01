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

  if (cachedProjects.length === 0) {
    grid.innerHTML = renderEmptyState();
    return;
  }

  // Render all project cards
  grid.innerHTML = cachedProjects.map(createProjectCard).join('');

  // Apply interactions
  grid.querySelectorAll('.project-card').forEach(card => {
    applyTiltEffect(card);
    
    // Modal click listener
    card.addEventListener('click', (e) => {
      // Don't open modal if they clicked a link/button inside the card
      if (e.target.closest('a') || e.target.closest('button')) return;
      
      const projectId = card.getAttribute('data-project-id');
      const project = cachedProjects.find(p => p.id === projectId);
      if (project) {
        openModal(project);
      }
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

/* ── Modal Logic ─────────────────────────────────────────── */

function initModalListeners() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  const backdrop = document.getElementById('modal-backdrop');

  if (!modal || !closeBtn || !backdrop) return;

  const closeModal = () => {
    modal.classList.remove('is-open');
    document.body.style.overflow = ''; // Restore scroll
  };

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
  
  // Escape key support
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

function openModal(project) {
  const modal = document.getElementById('project-modal');
  const title = document.getElementById('modal-title');
  const timeline = document.getElementById('modal-timeline');
  const featuresList = document.getElementById('modal-features');
  const challengesList = document.getElementById('modal-challenges');
  const futureList = document.getElementById('modal-future');

  if (!modal) return;

  // Populate data
  title.textContent = project.title || 'Project Details';
  
  timeline.textContent = project.timeline || 'Duration not specified';
  
  const features = project.features || [];
  featuresList.innerHTML = features.length 
    ? features.map(f => `<li>${f}</li>`).join('')
    : '<li>No specific features listed.</li>';
    
  const challenges = project.challenges || [];
  challengesList.innerHTML = challenges.length 
    ? challenges.map(c => `<li>${c}</li>`).join('')
    : '<li>No major challenges faced.</li>';
    
  const future = project.futureImprovements || [];
  futureList.innerHTML = future.length 
    ? future.map(f => `<li>${f}</li>`).join('')
    : '<li>No future improvements planned.</li>';

  // Open modal and prevent body scrolling
  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

/* ── 3D Tilt Effect ──────────────────────────────────────── */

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
      <p>Add your projects to <code>data/projects.json</code> and they'll appear here automatically.</p>
    </div>
  `;
}
