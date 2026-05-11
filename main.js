// ── Smooth scroll for nav links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ── Sticky nav shadow on scroll ──
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    nav.style.boxShadow = '0 4px 24px rgba(0,0,0,0.08)';
  } else {
    nav.style.boxShadow = 'none';
  }
});

// ── Intersection Observer: fade-in sections ──
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll(
  '.service-card, .vm-card, .why-card, .care-item, .commit-card, .ind-item, .contact-item'
).forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// ── Contact form submission ──
const form = document.querySelector('.contact-form');
if (form) {
  const btn = form.querySelector('.form-submit');
  btn.addEventListener('click', () => {
    const inputs = form.querySelectorAll('input, textarea, select');
    let valid = true;
    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = 'rgba(255,80,80,0.6)';
        valid = false;
      } else {
        input.style.borderColor = 'rgba(255,255,255,0.15)';
      }
    });
    if (valid) {
      btn.textContent = '✓ Message Sent!';
      btn.style.background = '#0f6e56';
      setTimeout(() => {
        btn.textContent = 'Send Message →';
        btn.style.background = '';
        inputs.forEach(input => input.value = '');
      }, 3000);
    }
  });
}
