
// Navigation toggle for mobile
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('primary-nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    nav.style.display = expanded ? 'none' : 'block';
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Booking form validation & WhatsApp compose
const form = document.getElementById('booking-form');
const whatsappLink = document.getElementById('whatsapp-link');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    // Basic validation
    let valid = true;
    form.querySelectorAll('[required]').forEach(el => {
      const group = el.closest('.form-group');
      const errorMsg = group?.querySelector('small.error');
      const show = !el.value;
      if (errorMsg) errorMsg.style.display = show ? 'block' : 'none';
      if (show) valid = false;
    });
    if (!valid) return;

    // Success message
    const success = document.getElementById('form-success');
    if (success) success.hidden = false;

    // Compose WhatsApp message
    const msg =
`New booking request

` +
`Student: ${data.studentName || ''}
` +
`Guardian: ${data.guardianName || ''}
` +
`Contact: ${data.contact || ''}
` +
`Level: ${data.level || ''}
` +
`Subject: ${data.subject || ''}
` +
`Mode: ${data.mode || ''}
` +
`Date: ${data.date || ''} at ${data.time || ''}
` +
`Notes: ${data.notes || ''}`;

    const wa = `https://wa.me/27825550134?text=${encodeURIComponent(msg)}`;
    if (whatsappLink) whatsappLink.href = wa;
  });
}
