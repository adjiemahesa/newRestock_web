/**
 * app.js
 * Main application entry point.
 * Loads components, initializes scroll animations, and global behaviors.
 */

document.addEventListener('DOMContentLoaded', async () => {
  
  // ---- Load Components ----
  await loadComponents([
    { id: 'navbar', url: 'components/navbar.html' },
    { id: 'footer', url: 'components/footer.html' },
  ]);

  // ---- Initialize Scroll Animations ----
  initScrollAnimations();

  // ---- Smooth scroll for anchor links ----
  initSmoothScroll();

  console.log('[RestockTech] App initialized');
});

// ---- Intersection Observer for scroll animations ----
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  // Observe elements with animation class
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
  });

  // Auto-add animation classes to major sections
  const sections = document.querySelectorAll('main > section');
  sections.forEach((section, index) => {
    section.classList.add('animate-on-scroll');
    if (index > 0) section.classList.add(`delay-${Math.min(index * 100, 400)}`);
    observer.observe(section);
  });
}

// ---- Smooth scroll for #anchor links ----
function initSmoothScroll() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const targetId = link.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const headerHeight = document.getElementById('nav-header')?.offsetHeight || 64;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      
      window.scrollTo({
        top,
        behavior: 'smooth'
      });
    }
  });
}

// ---- Language Switcher ----
function switchLang(lang) {
  // Update active button styles
  document.getElementById('lang-en')?.classList.toggle('text-primary', lang === 'en');
  document.getElementById('lang-en')?.classList.toggle('text-text-body', lang !== 'en');
  document.getElementById('lang-id')?.classList.toggle('text-primary', lang === 'id');
  document.getElementById('lang-id')?.classList.toggle('text-text-body', lang !== 'id');

  // Apply translations via i18n.js
  if (typeof i18n !== 'undefined') {
    i18n.apply(lang);
  } else {
    document.documentElement.setAttribute('lang', lang === 'id' ? 'id' : 'en');
  }
}

// ---- Init i18n ----
if (typeof i18n !== 'undefined') {
  i18n.init();
}
