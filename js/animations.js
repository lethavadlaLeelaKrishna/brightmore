document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-up');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.glass-card, .course-card, .counter').forEach((element) => observer.observe(element));

  const counters = document.querySelectorAll('.counter');
  counters.forEach((counter) => {
    const target = Number(counter.getAttribute('data-target') || 0);
    let current = 0;
    const duration = 1200;
    const step = Math.max(1, Math.floor(target / (duration / 16)));
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = `${target.toLocaleString()}+`;
        clearInterval(interval);
      } else {
        counter.textContent = `${current.toLocaleString()}+`;
      }
    }, 16);
  });
});
