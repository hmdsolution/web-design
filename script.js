// ===== script.js =====

// Sticky navbar animation on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Intersection Observer for fade-in sections
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2, rootMargin: '0px' });

sections.forEach(section => observer.observe(section));

// Smooth scroll for navigation links (prevents default jump)
document.querySelectorAll('.nav-links a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Ensure hero becomes visible even if observer doesn't catch it early
window.addEventListener('load', () => {
  document.getElementById('home')?.classList.add('visible');
});

/*
  ============================================================
  EDITABLE FIELDS SUMMARY (change these in HTML):
  ------------------------------------------------------------
  1. Profile image : line 27 (hero section) — replace src="..."
  2. Phone number  : lines 111 & 157 — href="tel:+1234567890" and visible text
  3. Email address : lines 118 & 158 — href="mailto:hello@hmdsolution.com" and visible text
  ============================================================
*/