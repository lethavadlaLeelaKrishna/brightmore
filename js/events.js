document.addEventListener('DOMContentLoaded', () => {
  applyTheme();

  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      showToast('Thanks for reaching out! We will get back to you shortly.', 'success');
      contactForm.reset();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      document.querySelectorAll('.modal').forEach((modal) => {
        const instance = bootstrap.Modal.getInstance(modal);
        if (instance) instance.hide();
      });
    }
  });

  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    }
  });
});
