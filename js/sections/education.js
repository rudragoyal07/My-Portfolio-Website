/**
 * EDUCATION SECTION — education.js
 *
 * Handles the horizontal scroll carousel logic for the education timeline.
 */

export function initEducationSection() {
  const track = document.getElementById('education-track');
  const prevBtn = document.getElementById('edu-prev');
  const nextBtn = document.getElementById('edu-next');

  if (!track || !prevBtn || !nextBtn) return;

  // Function to update button states (disabled/enabled) based on scroll position
  const updateButtons = () => {
    // We add a tiny 2px buffer to handle browser sub-pixel rounding errors
    const isAtStart = track.scrollLeft <= 2;
    const isAtEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;

    prevBtn.disabled = isAtStart;
    nextBtn.disabled = isAtEnd;
  };

  // Scroll to a specific direction
  const scrollTrack = (direction) => {
    // Fallback to track width if child isn't properly calculated
    const cardWidth = track.firstElementChild ? track.firstElementChild.offsetWidth : track.clientWidth;
    // Add an approximate gap amount (24px) to ensure we clear the snap point boundary
    const scrollAmount = direction === 'prev' ? -(cardWidth + 24) : (cardWidth + 24);
    
    // Some older browsers don't support behavior object, so we fall back to standard scrollLeft if it throws
    try {
      track.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    } catch (e) {
      track.scrollLeft += scrollAmount;
    }
  };

  // Event Listeners
  prevBtn.addEventListener('click', () => scrollTrack('prev'));
  nextBtn.addEventListener('click', () => scrollTrack('next'));
  track.addEventListener('scroll', updateButtons, { passive: true });

  // Initial setup: Scroll to the rightmost end (IIT Roorkee card)
  const scrollToDefault = () => {
    // Simply setting scrollLeft directly is instantaneous and supported everywhere.
    // We use a massive number to guarantee it hits the max right bound.
    track.scrollLeft = 99999;
    updateButtons();
  };

  // Fire immediately to attempt a pre-paint adjustment
  scrollToDefault();
  
  // Fire again shortly after DOM mount in case styles were delayed
  setTimeout(scrollToDefault, 50);
  
  // Fire once all images and layouts are strictly finalized
  window.addEventListener('load', scrollToDefault);

  // Re-check buttons on resize since bounds may change
  window.addEventListener('resize', updateButtons, { passive: true });
}
