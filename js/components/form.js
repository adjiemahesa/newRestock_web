/**
 * form.js
 * Lead capture form: validation, simulated submission, success/error messages
 */

document.addEventListener('DOMContentLoaded', initForm);

function initForm() {
  const form = document.getElementById('lead-form');
  if (!form) return;

  const submitBtn = document.getElementById('lead-submit');
  const successMsg = document.getElementById('lead-success');
  const errorMsg = document.getElementById('lead-error');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Hide previous messages
    successMsg.classList.add('hidden');
    errorMsg.classList.add('hidden');

    // Validate
    if (!validateForm(form)) {
      errorMsg.classList.remove('hidden');
      errorMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }

    // Simulate loading state
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';
    submitBtn.classList.add('opacity-60', 'cursor-not-allowed');

    // Simulate AJAX request (no real backend)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Success
      successMsg.classList.remove('hidden');
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      form.reset();
      
      // Log form data (for demo)
      const formData = new FormData(form);
      console.log('[Lead Form] Submitted:', Object.fromEntries(formData));
      
    } catch (error) {
      errorMsg.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
      submitBtn.classList.remove('opacity-60', 'cursor-not-allowed');
    }
  });

  // Real-time validation feedback
  form.querySelectorAll('input[required], select[required]').forEach(input => {
    input.addEventListener('blur', () => {
      if (!input.validity.valid) {
        input.classList.add('border-red-500');
        input.classList.remove('border-shade-70');
      } else {
        input.classList.remove('border-red-500');
        input.classList.add('border-shade-70');
      }
    });

    input.addEventListener('input', () => {
      if (input.classList.contains('border-red-500') && input.validity.valid) {
        input.classList.remove('border-red-500');
        input.classList.add('border-shade-70');
      }
    });
  });
}

function validateForm(form) {
  const required = form.querySelectorAll('input[required], select[required]');
  let isValid = true;

  required.forEach(input => {
    if (!input.validity.valid) {
      input.classList.add('border-red-500');
      isValid = false;
    } else {
      input.classList.remove('border-red-500');
    }
  });

  return isValid;
}
