/**
 * CAREERS.JS - Job application modal
 */

document.addEventListener('DOMContentLoaded', () => {
  const applyBtns = document.querySelectorAll('.apply-btn');
  const modalOverlay = document.querySelector('.apply-modal-overlay');
  const modalClose = document.querySelector('.apply-modal-close');
  const modalJobTitle = document.querySelector('.modal-job-title');
  const applyForm = document.getElementById('applyForm');

  function openModal(jobTitle) {
    if (!modalOverlay) return;
    if (modalJobTitle) modalJobTitle.textContent = jobTitle;
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
    if (applyForm) applyForm.reset();
  }

  applyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const jobTitle = btn.closest('.job-card')?.querySelector('h3')?.textContent || 'Position';
      openModal(jobTitle);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Form validation
  if (applyForm) {
    applyForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const fields = applyForm.querySelectorAll('[required]');
      let isValid = true;

      fields.forEach(field => {
        if (!field.value.trim()) {
          field.classList.add('error');
          isValid = false;
        } else {
          field.classList.remove('error');
        }
      });

      const emailField = applyForm.querySelector('[type="email"]');
      if (emailField && emailField.value) {
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value);
        if (!emailValid) {
          emailField.classList.add('error');
          isValid = false;
        }
      }

      if (!isValid) return;

      const submitBtn = applyForm.querySelector('[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';

      await new Promise(resolve => setTimeout(resolve, 1600));

      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      closeModal();

      if (typeof window.showToast === 'function') {
        window.showToast('Application submitted! We\'ll review it shortly.', 'success');
      }
    });
  }
});
