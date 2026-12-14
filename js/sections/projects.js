import { getProjects } from '../data/projectsRepository.js';
import { createProjectCard, createProjectCaption } from '../ui/projectCard.js?v=card-fan-1';
import { openModal, initModalListeners } from '../ui/projectModal.js';
import { initCardStack } from '../ui/cardStack.js?v=card-fan-1';

export async function initProjectsSection() {
  const stack = document.getElementById('projects-grid');
  if (!stack) return;
  const carousel = stack.closest('.card-stack');
  const projects = await getProjects();

  if (projects.length) {
    stack.innerHTML = projects.map(createProjectCard).join('');
    carousel.querySelector('.card-stack__captions').innerHTML = projects.map(createProjectCaption).join('');
    initModalListeners();
    initCardStack(carousel, {
      titles: projects.map(project => project.title),
      noun: 'project',
      open: index => openModal(projects[index]),
    });
  } else {
    stack.textContent = 'No projects yet';
  }
  stack.setAttribute('aria-busy', 'false');
}
