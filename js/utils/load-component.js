/**
 * load-component.js
 * Fetches HTML partials and injects them into placeholder elements.
 * 
 * Usage:
 *   <div id="navbar"></div>
 *   loadComponent('navbar', 'components/navbar.html')
 */

async function loadComponent(targetId, url) {
  const target = document.getElementById(targetId);
  if (!target) {
    console.warn(`[loadComponent] Target "#${targetId}" not found.`);
    return;
  }

  try {
    // Adjust path based on current page depth
    const depth = getPageDepth();
    const adjustedUrl = depth > 0 
      ? '../'.repeat(depth) + url 
      : url;

    const response = await fetch(adjustedUrl);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    
    const html = await response.text();
    target.innerHTML = html;

    // Dispatch custom event so other scripts know component is loaded
    target.dispatchEvent(new CustomEvent('component:loaded', { 
      bubbles: true,
      detail: { id: targetId, url: adjustedUrl }
    }));

    return true;
  } catch (error) {
    console.error(`[loadComponent] Failed to load "${url}" into "#${targetId}":`, error);
    return false;
  }
}

/**
 * Determine page depth based on URL path.
 * index.html = 0
 * pages/profile/about.html = 2
 * pages/business/p2p-lending.html = 2
 */
function getPageDepth() {
  const path = window.location.pathname;
  const parts = path.split('/').filter(Boolean);
  
  // If filename is index.html at root, depth is 0
  if (parts.length <= 1) return 0;
  
  // Subtract 1 for the filename itself
  return parts.length - 1;
}

/**
 * Load multiple components in parallel
 */
async function loadComponents(components) {
  const promises = components.map(({ id, url }) => loadComponent(id, url));
  return Promise.allSettled(promises);
}
