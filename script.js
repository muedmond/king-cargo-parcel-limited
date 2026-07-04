document.getElementById('year').textContent = new Date().getFullYear();

const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const WHATSAPP_NUMBER = '254732500300';

const quoteForm = document.getElementById('quote-form');
quoteForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const from = document.getElementById('from').value;
  const to = document.getElementById('to').value;
  const service = document.getElementById('service').value;
  const weight = document.getElementById('weight').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if (!phone) {
    document.getElementById('phone').focus();
    return;
  }

  const lines = [
    `Quote request via kingcargo.com`,
    `From: ${from}`,
    `To: ${to}`,
    `Service: ${service}`,
    weight ? `Weight: ${weight}` : null,
    `Contact number: ${phone}`,
  ].filter(Boolean);

  const message = encodeURIComponent(lines.join('\n'));
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener');
});

const trackForm = document.getElementById('track');
const trackResult = document.getElementById('track-result');
trackForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = document.getElementById('tracking-input').value.trim();
  if (!value) {
    trackResult.textContent = 'Enter your tracking number above.';
    return;
  }
  trackResult.textContent = `KCL-${value}: request received — a dispatcher will confirm status on WhatsApp shortly.`;
});
