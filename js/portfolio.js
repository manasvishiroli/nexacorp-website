/**
 * PORTFOLIO.JS - Filter logic and project modal
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ============================================
     PORTFOLIO FILTER
     ============================================ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterBtns.length && portfolioItems.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active state
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.dataset.filter;

        portfolioItems.forEach(item => {
          const itemCat = item.dataset.category;
          const show = category === 'all' || itemCat === category;

          if (show) {
            item.style.display = '';
            item.style.animation = 'fadeInUp 0.4s ease both';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  /* ============================================
     PROJECT MODAL
     ============================================ */
  const modalOverlay = document.querySelector('.portfolio-modal-overlay');
  const modalClose = document.querySelector('.portfolio-modal-close');

  const modalData = {
    title: document.querySelector('.modal-project-title'),
    category: document.querySelector('.modal-project-category'),
    description: document.querySelector('.modal-project-description'),
    image: document.querySelector('.modal-project-image'),
    tech: document.querySelector('.modal-project-tech'),
    link: document.querySelector('.modal-project-link, a.modal-project-link'),
  };

  function openModal(item) {
    if (!modalOverlay) return;

    const data = {
      title: item.dataset.title || item.querySelector('h4')?.textContent || 'Project',
      category: item.dataset.category || '',
      description: item.dataset.description || 'An innovative project that delivers exceptional results.',
      image: item.dataset.image || '',
      tech: item.dataset.tech || 'HTML, CSS, JavaScript',
      link: item.dataset.link || '#',
    };

    if (modalData.title) modalData.title.textContent = data.title;
    if (modalData.category) modalData.category.textContent = data.category;
    if (modalData.description) modalData.description.textContent = data.description;
    if (modalData.tech) modalData.tech.textContent = data.tech;
    if (modalData.link) modalData.link.href = data.link;

    if (modalData.image) {
      const emoji = item.querySelector('.portfolio-placeholder')?.textContent || '🚀';
      modalData.image.innerHTML = `<div class="portfolio-placeholder" style="font-size:5rem;height:220px;display:flex;align-items:center;justify-content:center;background:var(--gradient-primary);border-radius:var(--radius-md)">${emoji}</div>`;
    }

    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (modalOverlay) {
      modalOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  // Open modal on portfolio item click
  portfolioItems.forEach(item => {
    item.addEventListener('click', () => openModal(item));
  });

  // Close handlers
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});
