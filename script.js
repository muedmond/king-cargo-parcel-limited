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

const WHATSAPP_NUMBER = '254114467936';

// Indicative rates in KES per kg, keyed [from][to]. Applies to cargo >= 40 kg.
const RATE_PER_KG = {
  'Nairobi':       { 'Kampala': 200, 'Juba': 300, 'Bujumbura': 300, 'Kigali': 300, 'Goma': 300, 'Dar es Salaam': 200 },
  'Kampala':       { 'Nairobi': 200, 'Juba': 200, 'Bujumbura': 200, 'Kigali': 200, 'Goma': 200, 'Dar es Salaam': 200 },
  'Juba':          { 'Nairobi': 200, 'Kampala': 200, 'Bujumbura': 400, 'Kigali': 400, 'Goma': 500, 'Dar es Salaam': 400 },
  'Bujumbura':     { 'Nairobi': 300, 'Kampala': 200, 'Juba': 300, 'Kigali': 200, 'Goma': 200, 'Dar es Salaam': 200 },
  'Kigali':        { 'Nairobi': 200, 'Kampala': 150, 'Juba': 300, 'Bujumbura': 200, 'Goma': 150, 'Dar es Salaam': 200 },
  'Goma':          { 'Nairobi': 300, 'Kampala': 200, 'Juba': 300, 'Bujumbura': 200, 'Kigali': 150, 'Dar es Salaam': 300 },
  'Dar es Salaam': { 'Nairobi': 200, 'Kampala': 200, 'Juba': 300, 'Bujumbura': 200, 'Kigali': 200, 'Goma': 200 },
};
const MIN_WEIGHT_KG = 40;
const UNDER_MIN_FLAT_KES = 2000;

const kes = (n) => `KES ${n.toLocaleString('en-KE')}`;

const indicativeBtn = document.getElementById('indicative-btn');
const indicativeResult = document.getElementById('indicative-result');
indicativeBtn.addEventListener('click', () => {
  const from = document.getElementById('from').value;
  const to = document.getElementById('to').value;
  const weightRaw = document.getElementById('weight').value.trim();
  const weight = parseFloat(weightRaw.replace(/[^0-9.]/g, ''));

  const show = (html) => {
    indicativeResult.innerHTML = html;
    indicativeResult.hidden = false;
  };

  if (from === to) {
    show('Please choose a different origin and destination.');
    return;
  }
  if (!weightRaw || !isFinite(weight) || weight <= 0) {
    show('Enter the cargo weight in kg to see an indicative price.');
    document.getElementById('weight').focus();
    return;
  }

  if (weight < MIN_WEIGHT_KG) {
    show(
      `<strong>${kes(UNDER_MIN_FLAT_KES)}</strong> — indicative<br>` +
      `Flat rate for cargo under ${MIN_WEIGHT_KG} kg (${from} → ${to}).` +
      `<small>Estimate only. Press “Request my quote” for an official quote.</small>`
    );
    return;
  }

  const rate = RATE_PER_KG[from] && RATE_PER_KG[from][to];
  if (!rate) {
    show(`We don't have an indicative rate for ${from} → ${to} yet — press “Request my quote” and a dispatcher will price it.`);
    return;
  }

  const total = rate * weight;
  show(
    `<strong>${kes(total)}</strong> — indicative<br>` +
    `${weight} kg × ${kes(rate)}/kg (${from} → ${to}).` +
    `<small>Estimate only. Press “Request my quote” for an official quote.</small>`
  );
});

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
    `Quote request via kigalicargo.com`,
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
