import { initCardStack } from '../ui/cardStack.js?v=card-fan-1';

export function initEducationSection() {
  const carousel = document.querySelector('#education .card-stack');
  if (!carousel) return;
  const cards = Array.from(carousel.querySelectorAll('.education__card'));
  const captions = carousel.querySelector('.card-stack__captions');
  cards.forEach(card => captions.append(card.querySelector('.education__coursework')));
  initCardStack(carousel, {
    titles: cards.map(card => card.querySelector('h3').textContent),
    noun: 'school',
  });
}
