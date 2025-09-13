// Year in footer
document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});

// Mobile nav
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
if (navToggle && navMenu){
  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Dark mode toggle
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

function applyTheme(mode){
  if (mode === 'dark'){ root.classList.add('dark'); themeToggle?.setAttribute('aria-pressed','true'); }
  else { root.classList.remove('dark'); themeToggle?.setAttribute('aria-pressed','false'); }
}

const saved = localStorage.getItem('theme');
if (saved){ applyTheme(saved); }
else {
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark ? 'dark' : 'light');
}

themeToggle?.addEventListener('click', () => {
  const next = root.classList.contains('dark') ? 'light' : 'dark';
  localStorage.setItem('theme', next);
  applyTheme(next);
});

// Intersection Observer for subtle reveal
const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed'); });
}, { threshold: .08 }) : null;

document.querySelectorAll('.card, .media-block, .profile-card, .timeline-item').forEach(el => {
  if (observer) observer.observe(el);
});

// Try to ensure autoplay (some browsers require a user gesture if not muted)
const heroVideo = document.querySelector('.hero-video');
if (heroVideo){
  heroVideo.play().catch(() => {
    // Add a click-to-play fallback if autoplay is blocked
    const overlay = document.querySelector('.hero-overlay');
    if (overlay){
      const btn = document.createElement('button');
      btn.textContent = 'Play Video';
      btn.className = 'btn btn-primary';
      btn.style.marginTop = '1rem';
      btn.addEventListener('click', () => heroVideo.play());
      overlay.appendChild(btn);
    }
  });
}
