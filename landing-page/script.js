// Typing animation in hero
const phrases = ['That Converts.', 'In Minutes.', 'That Never Sleeps.', 'For Any Business.'];
let phraseIndex = 0, charIndex = 0, deleting = false;
const typedEl = document.getElementById('typed-text');

function type() {
  const phrase = phrases[phraseIndex];
  typedEl.textContent = deleting ? phrase.slice(0, charIndex--) : phrase.slice(0, charIndex++);

  if (!deleting && charIndex > phrase.length) {
    deleting = true;
    setTimeout(type, 1600);
    return;
  }
  if (deleting && charIndex < 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    charIndex = 0;
    setTimeout(type, 400);
    return;
  }
  setTimeout(type, deleting ? 55 : 90);
}

type();

// Scroll fade-in observer
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Mobile hamburger menu toggle
function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  const isOpen = navLinks.style.display === 'flex';

  if (isOpen) {
    navLinks.removeAttribute('style');
  } else {
    Object.assign(navLinks.style, {
      display: 'flex',
      flexDirection: 'column',
      position: 'absolute',
      top: '68px',
      left: '0',
      width: '100%',
      background: 'var(--bg2)',
      padding: '1rem 5%',
    });
  }
}
