// Main JS for HOTEL KRISHNA DELUXE
(function () {
  const navLinks = document.querySelectorAll('.nav-links a');
  const currentPath = location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === 'index.html' && href === './')) {
      link.classList.add('active');
    }
  });

  // Mobile menu
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const showing = nav.style.display === 'flex';
      nav.style.display = showing ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
      nav.style.background = 'rgba(7,27,65,0.98)';
      nav.style.position = 'absolute';
      nav.style.top = '72px';
      nav.style.right = '20px';
      nav.style.padding = '12px';
      nav.style.borderRadius = '12px';
      nav.style.boxShadow = '0 10px 30px rgba(0,0,0,.25)';
    });
  }

  // Reveal on scroll
  const revealElements = document.querySelectorAll('[data-reveal]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.transform = 'translateY(0)';
        entry.target.style.opacity = '1';
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach((el) => {
    el.style.transform = 'translateY(14px)';
    el.style.opacity = '0';
    el.style.transition = 'all .6s ease';
    io.observe(el);
  });

  // Simple lightbox for gallery
  const galleryLinks = document.querySelectorAll('.gallery-grid a');
  if (galleryLinks.length) {
    const backdrop = document.createElement('div');
    backdrop.className = 'lightbox-backdrop';
    const content = document.createElement('img');
    content.className = 'lightbox-content';
    backdrop.appendChild(content);
    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', () => backdrop.classList.remove('active'));

    galleryLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const src = link.getAttribute('href');
        content.src = src;
        backdrop.classList.add('active');
      });
    });
  }

  // Contact form handler (demo only)
  const form = document.querySelector('#booking-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const original = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = original;
        alert('Thank you! We\'ll contact you shortly to confirm your booking.');
        form.reset();
      }, 900);
    });
  }
})();


