// ===========================
// Smooth Scroll for Navigation
// ===========================
const navLinks = document.querySelectorAll('.nav-links li a');

navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===========================
// Blur Effect on Header
// ===========================
const headerBlur = document.querySelectorAll('header .blur');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  headerBlur.forEach((blur, index) => {
    blur.style.transform = `translateY(${scrollY * (0.2 + index * 0.1)}px)`;
  });
});

// ===========================
// Change Nav Background on Scroll
// ===========================
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.style.backgroundColor = 'rgba(24, 24, 27, 0.95)';
    nav.style.backdropFilter = 'blur(10px)';
    nav.style.transition = '0.3s ease';
  } else {
    nav.style.backgroundColor = 'transparent';
    nav.style.backdropFilter = 'none';
  }
});

// ===========================
// Hover Animation for Cards
// ===========================
const cards = document.querySelectorAll('.skills .card, #project .card');

cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'scale(1.05)';
    card.style.transition = 'transform 0.3s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'scale(1)';
  });
});