/**
 * navbar.js
 * Handles navbar behavior: sticky scroll, dropdowns, mobile menu toggle
 */

document.addEventListener('component:loaded', function(e) {
  if (e.detail.id !== 'navbar') return;
  initNavbar();
});

// Also init if DOM already loaded (for direct page loads without component system)
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', tryInitNavbar);
} else {
  tryInitNavbar();
}

function tryInitNavbar() {
  const header = document.getElementById('nav-header');
  if (header) initNavbar();
}

function initNavbar() {
  const header = document.getElementById('nav-header');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const closeIcon = document.getElementById('close-icon');

  if (!header) return;

  // ---- Sticky Navbar ----
  const logo = document.getElementById('navbar-logo');
  let lastScroll = 0;

  // Set initial logo state
  if (logo) logo.classList.toggle('logo-inverted', window.scrollY <= 50);

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    const isScrolled = currentScroll > 50;

    if (isScrolled) {
      header.classList.add('navbar-scrolled');
      header.classList.remove('navbar-transparent');
    } else {
      header.classList.remove('navbar-scrolled');
      header.classList.add('navbar-transparent');
    }

    if (logo) logo.classList.toggle('logo-inverted', !isScrolled);
    lastScroll = currentScroll;
  }, { passive: true });

  // ---- Mobile Menu Toggle ----
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('open');
      
      if (isOpen) {
        mobileMenu.classList.remove('open');
        hamburgerIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
        mobileBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      } else {
        mobileMenu.classList.add('open');
        hamburgerIcon.classList.add('hidden');
        closeIcon.classList.remove('hidden');
        mobileBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
      }
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburgerIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
        mobileBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- Mobile Accordion ----
  document.querySelectorAll('.mobile-accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const content = trigger.nextElementSibling;
      const icon = trigger.querySelector('svg');
      const isOpen = content.classList.contains('open');
      
      // Close all others
      document.querySelectorAll('.mobile-accordion .accordion-content').forEach(c => {
        c.classList.remove('open');
      });
      document.querySelectorAll('.mobile-accordion-trigger svg').forEach(i => {
        i.style.transform = '';
      });

      if (!isOpen) {
        content.classList.add('open');
        if (icon) icon.style.transform = 'rotate(180deg)';
      }
    });
  });

  // ---- Desktop Dropdown Keyboard Support ----
  document.querySelectorAll('.nav-item').forEach(item => {
    const btn = item.querySelector('button');
    const dropdown = item.querySelector('.nav-dropdown');
    
    if (btn && dropdown) {
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          dropdown.classList.toggle('active');
          btn.setAttribute('aria-expanded', dropdown.classList.contains('active'));
        }
      });

      // Close on Escape
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          dropdown.classList.remove('active');
          btn.setAttribute('aria-expanded', 'false');
          btn.focus();
        }
      });
    }
  });

  // ---- Close dropdown on click outside ----
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item')) {
      document.querySelectorAll('.nav-dropdown').forEach(d => {
        d.classList.remove('active');
      });
      document.querySelectorAll('.nav-item button').forEach(b => {
        b.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // ---- Fix relative paths for sub-pages ----
  const depth = getPageDepth();
  if (depth > 0) {
    const prefix = '../'.repeat(depth);
    header.querySelectorAll('a[href^="pages/"]').forEach(link => {
      link.setAttribute('href', prefix + link.getAttribute('href'));
    });
    header.querySelectorAll('a[href="index.html"]').forEach(link => {
      link.setAttribute('href', prefix + 'index.html');
    });
    // Also fix #contact links on sub-pages
    header.querySelectorAll('a[href="#contact"]').forEach(link => {
      link.setAttribute('href', prefix + 'index.html#contact');
    });
    // Fix logo image path for sub-pages
    if (logo) logo.src = prefix + 'assets/images/RestockTech_logo.png';
  }
}
