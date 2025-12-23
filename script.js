// Animate skill bars on scroll
const skills = document.querySelectorAll('.skill-item');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const progress = entry.target.querySelector('.skill-progress');
      progress.style.width = entry.target.dataset.progress;
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

skills.forEach(skill => observer.observe(skill));
