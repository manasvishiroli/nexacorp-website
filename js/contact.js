/**
 * CONTACT.JS - Form validation and submission
 */

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  const fields = {
    name: {
      el: contactForm.querySelector('[name="name"]'),
      validate: val => val.trim().length >= 2,
      error: 'Please enter your full name (at least 2 characters).',
    },
    email: {
      el: contactForm.querySelector('[name="email"]'),
      validate: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()),
      error: 'Please enter a valid email address.',
    },
    subject: {
      el: contactForm.querySelector('[name="subject"]'),
      validate: val => val.trim().length >= 3,
      error: 'Please enter a subject.',
    },
    message: {
      el: contactForm.querySelector('[name="message"]'),
      validate: val => val.trim().length >= 10,
      error: 'Message must be at least 10 characters.',
    },
  };

  function showFieldError(field, show) {
    if (!field.el) return;
    const errorEl = field.el.parentElement.querySelector('.form-error');
    if (show) {
      field.el.classList.add('error');
      if (errorEl) {
        errorEl.textContent = field.error;
        errorEl.style.display = 'block';
      }
    } else {
      field.el.classList.remove('error');
      if (errorEl) errorEl.style.display = 'none';
    }
  }

  // Live validation on blur
  Object.values(fields).forEach(field => {
    if (!field.el) return;
    field.el.addEventListener('blur', () => {
      showFieldError(field, !field.validate(field.el.value));
    });
    field.el.addEventListener('input', () => {
      if (field.el.classList.contains('error')) {
        showFieldError(field, !field.validate(field.el.value));
      }
    });
  });

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate all
    let isValid = true;
    Object.values(fields).forEach(field => {
      if (!field.el) return;
      const valid = field.validate(field.el.value);
      showFieldError(field, !valid);
      if (!valid) isValid = false;
    });

    if (!isValid) return;

    // Simulate submission
    const submitBtn = contactForm.querySelector('[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span style="display:inline-block;animation:loaderSlide 1s infinite">Sending...</span>';

    await new Promise(resolve => setTimeout(resolve, 1800));

    submitBtn.disabled = false;
    submitBtn.innerHTML = originalText;

    contactForm.reset();

    const successEl = document.querySelector('.form-success');
    if (successEl) successEl.classList.add('show');

    if (typeof window.showToast === 'function') {
      window.showToast('Message sent successfully! We\'ll be in touch soon.', 'success');
    }

    setTimeout(() => {
      if (successEl) successEl.classList.remove('show');
    }, 5000);
  });
});
