/**
 * newsletter.js
 * Newsletter subscription form in footer
 */

document.addEventListener('DOMContentLoaded', initNewsletter);
document.addEventListener('component:loaded', (e) => {
  if (e.detail.id === 'footer') initNewsletter();
});

function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;

  const emailInput = document.getElementById('newsletter-email');
  const successMsg = document.getElementById('newsletter-success');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    if (!email || !email.includes('@')) {
      emailInput.classList.add('border-red-500');
      return;
    }

    emailInput.classList.remove('border-red-500');
    
    // Simulate submission
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = '...';

    await new Promise(resolve => setTimeout(resolve, 1000));

    // Success
    successMsg.classList.remove('hidden');
    emailInput.value = '';
    btn.textContent = originalText;
    btn.disabled = false;

    console.log('[Newsletter] Subscribed:', email);

    // Hide message after 5s
    setTimeout(() => {
      successMsg.classList.add('hidden');
    }, 5000);
  });
}
