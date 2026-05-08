/**
 * footer.js
 * Handles footer component: path fixes, newsletter form
 */

document.addEventListener('component:loaded', function(e) {
  if (e.detail.id !== 'footer') return;
  initFooter();
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', tryInitFooter);
} else {
  tryInitFooter();
}

function tryInitFooter() {
  const footer = document.querySelector('footer');
  if (footer) initFooter();
}

function initFooter() {
  // Fix relative paths for sub-pages
  const depth = getPageDepth();
  if (depth > 0) {
    const footer = document.querySelector('footer');
    if (!footer) return;
    const prefix = '../'.repeat(depth);
    
    footer.querySelectorAll('a[href^="pages/"]').forEach(link => {
      link.setAttribute('href', prefix + link.getAttribute('href'));
    });
    footer.querySelectorAll('a[href="index.html"]').forEach(link => {
      link.setAttribute('href', prefix + 'index.html');
    });
    footer.querySelectorAll('a[href="#contact"]').forEach(link => {
      link.setAttribute('href', prefix + 'index.html#contact');
    });
  }
}
