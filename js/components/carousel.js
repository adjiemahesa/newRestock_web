/**
 * carousel.js
 * Vanilla JS carousel for "How We Did It" methodology section
 * Supports: auto-play, prev/next buttons, dot navigation, touch/swipe
 */

document.addEventListener('DOMContentLoaded', initCarousel);

function initCarousel() {
  const track = document.getElementById('carousel-track');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const dotsContainer = document.getElementById('carousel-dots');

  if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

  const slides = track.querySelectorAll('.carousel-slide');
  const dots = dotsContainer.querySelectorAll('.carousel-dot');
  const totalSlides = slides.length;
  
  let currentIndex = 0;
  let autoplayTimer = null;
  let startX = 0;
  let isDragging = false;

  // ---- Go to specific slide ----
  function goToSlide(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    
    currentIndex = index;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    // Update dots
    dots.forEach((dot, i) => {
      dot.classList.toggle('bg-primary', i === currentIndex);
      dot.classList.toggle('bg-gray-300', i !== currentIndex);
    });
  }

  // ---- Next / Prev ----
  function nextSlide() { goToSlide(currentIndex + 1); }
  function prevSlide() { goToSlide(currentIndex - 1); }

  // ---- Button events ----
  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoplay();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoplay();
  });

  // ---- Dot events ----
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const index = parseInt(dot.dataset.index);
      goToSlide(index);
      resetAutoplay();
    });
  });

  // ---- Keyboard support ----
  track.closest('section')?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { prevSlide(); resetAutoplay(); }
    if (e.key === 'ArrowRight') { nextSlide(); resetAutoplay(); }
  });

  // ---- Touch / Swipe ----
  track.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    if (!isDragging) return;
    isDragging = false;
    
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;
    
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
      resetAutoplay();
    }
  }, { passive: true });

  // ---- Auto-play ----
  function startAutoplay() {
    autoplayTimer = setInterval(nextSlide, 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  // Pause on hover
  const carouselSection = track.closest('section');
  if (carouselSection) {
    carouselSection.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
    carouselSection.addEventListener('mouseleave', startAutoplay);
  }

  // ---- Init ----
  goToSlide(0);
  startAutoplay();
}
