// Portfolio interactivity
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');
menuBtn?.addEventListener('click', () => nav.classList.toggle('open'));

document.getElementById('year').textContent = new Date().getFullYear();

// Simple form validation (no backend)
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name')?.toString().trim();
  const email = data.get('email')?.toString().trim();
  const message = data.get('message')?.toString().trim();
  if (!name || !email || !message) {
    formMsg.textContent = 'Please fill out all fields.';
    formMsg.style.color = '#ff6b6b';
    return;
  }
  // Very basic email check
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formMsg.textContent = 'Please enter a valid email.';
    formMsg.style.color = '#ff6b6b';
    return;
  }
  formMsg.textContent = 'Thanks! Your message has been noted locally.';
  formMsg.style.color = '#8ec5ff';
  form.reset();
  // (No actual send in this demo)
});
