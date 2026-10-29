/* ==========================================================================
   Catholic Students Movement (CSM) SJCET Palai - Interactive Application Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- 0. Sub-Page Routing System ("Page inside a Page") ---
  const pageViews = document.querySelectorAll('.page-view');

  function handleRoute() {
    let rawHash = window.location.hash.replace('#', '').trim();
    if (!rawHash || rawHash === 'home') {
      rawHash = 'home';
    }

    let targetPage = document.getElementById(`page-${rawHash}`);
    if (!targetPage) {
      rawHash = 'home';
      targetPage = document.getElementById('page-home');
    }

    pageViews.forEach(view => view.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));

    if (targetPage) {
      targetPage.classList.add('active');
    }

    document.querySelectorAll(`.nav-link[href="#${rawHash}"], .nav-link[data-page="${rawHash}"]`).forEach(link => {
      link.classList.add('active');
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (link) {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        const targetId = href.replace('#', '');
        const targetEl = document.getElementById(`page-${targetId}`);
        if (targetEl) {
          e.preventDefault();
          window.location.hash = href;
          handleRoute();
        }
      }
    }
  });

  window.addEventListener('hashchange', handleRoute);
  handleRoute();

  // --- 1. Dark / Light Theme Toggle ---
  const themeToggle = document.getElementById('themeToggle');
  const htmlEl = document.documentElement;

  const savedTheme = localStorage.getItem('csm_theme') || 'light';
  htmlEl.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle?.addEventListener('click', () => {
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', newTheme);
    localStorage.setItem('csm_theme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    if (!themeToggle) return;
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
      icon.className = 'fa-solid fa-sun';
      themeToggle.setAttribute('title', 'Switch to Light Mode');
    } else {
      icon.className = 'fa-solid fa-moon';
      themeToggle.setAttribute('title', 'Switch to Dark Mode');
    }
  }

  // --- 2. Mobile Menu Navigation Toggle ---
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  mobileMenuBtn?.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  // --- 6. RSVP & Form Submissions ---
  const rsvpModal = document.getElementById('rsvpModal');
  const btnCloseRsvpModal = document.getElementById('btnCloseRsvpModal');
  const btnDoneRsvp = document.getElementById('btnDoneRsvp');
  const rsvpModalTitle = document.getElementById('rsvpModalTitle');
  const rsvpModalMessage = document.getElementById('rsvpModalMessage');

  btnCloseRsvpModal?.addEventListener('click', () => rsvpModal.classList.remove('active'));
  btnDoneRsvp?.addEventListener('click', () => rsvpModal.classList.remove('active'));

  const joinForm = document.getElementById('joinForm');
  joinForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fullName').value;
    const college = document.getElementById('collegeName').value;

    rsvpModalTitle.textContent = `Welcome to CSM SJCET, ${name}!`;
    rsvpModalMessage.innerHTML = `Your membership application for <strong>${college}</strong> has been registered. Director Rev. Dr. Jeethu Mathew and the executive team welcome you!`;
    rsvpModal.classList.add('active');

    joinForm.reset();
  });

  // Chapter Live Search
  const chapterSearchInput = document.getElementById('chapterSearchInput');
  const chapterCards = document.querySelectorAll('.chapter-card');

  chapterSearchInput?.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    chapterCards.forEach(card => {
      card.style.display = card.textContent.toLowerCase().includes(query) ? 'block' : 'none';
    });
  });

  // --- 7. Interactive Photo Gallery & Lightbox ---
  const galleryFilterBtns = document.querySelectorAll('#galleryFilterBar .filter-btn');
  const galleryGridCards = document.querySelectorAll('#galleryGrid .gallery-card');

  galleryFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      galleryFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      galleryGridCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.92)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });

  // Lightbox Modal Logic
  const lightboxModal = document.getElementById('galleryLightboxModal');
  const btnCloseLightbox = document.getElementById('btnCloseLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const btnLightboxPrev = document.getElementById('btnLightboxPrev');
  const btnLightboxNext = document.getElementById('btnLightboxNext');

  let currentGalleryIdx = 0;

  function getVisibleGalleryCards() {
    return Array.from(document.querySelectorAll('#galleryGrid .gallery-card')).filter(
      card => card.style.display !== 'none'
    );
  }

  function openLightbox(index) {
    const visibleCards = getVisibleGalleryCards();
    if (visibleCards.length === 0) return;
    currentGalleryIdx = (index + visibleCards.length) % visibleCards.length;

    const targetCard = visibleCards[currentGalleryIdx];
    const zoomBtn = targetCard.querySelector('.btn-gallery-zoom');

    if (zoomBtn && lightboxImg && lightboxTitle && lightboxDesc) {
      lightboxImg.src = zoomBtn.getAttribute('data-img');
      lightboxTitle.textContent = zoomBtn.getAttribute('data-title');
      lightboxDesc.textContent = zoomBtn.getAttribute('data-desc');
    }
    lightboxModal?.classList.add('active');
  }

  document.addEventListener('click', (e) => {
    const zoomBtn = e.target.closest('.btn-gallery-zoom');
    if (zoomBtn) {
      const card = zoomBtn.closest('.gallery-card');
      const visibleCards = getVisibleGalleryCards();
      const idx = visibleCards.indexOf(card);
      openLightbox(idx >= 0 ? idx : 0);
    }
  });

  btnCloseLightbox?.addEventListener('click', () => lightboxModal?.classList.remove('active'));
  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) lightboxModal?.classList.remove('active');
  });

  btnLightboxPrev?.addEventListener('click', () => openLightbox(currentGalleryIdx - 1));
  btnLightboxNext?.addEventListener('click', () => openLightbox(currentGalleryIdx + 1));

  document.addEventListener('keydown', (e) => {
    if (!lightboxModal?.classList.contains('active')) return;
    if (e.key === 'Escape') lightboxModal?.classList.remove('active');
    if (e.key === 'ArrowLeft') openLightbox(currentGalleryIdx - 1);
    if (e.key === 'ArrowRight') openLightbox(currentGalleryIdx + 1);
  });

});

