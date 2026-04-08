 // ── Accordion ──
document.querySelectorAll('.accordion-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');
    const panel = document.getElementById(targetId);
    const isOpen = btn.getAttribute('aria-expanded') === 'true';

    // Close all
    document.querySelectorAll('.accordion-btn').forEach(b => b.setAttribute('aria-expanded', 'false'));
    document.querySelectorAll('.accordion-panel').forEach(p => p.classList.remove('open'));

    // Open clicked (if it was closed)
    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      panel.classList.add('open');
    }
  });
});

// ── Resource dropdown ──
const sel = document.getElementById('resource-category');
const sets = document.querySelectorAll('.resource-set');

sel.addEventListener('change', () => {
  sets.forEach(s => {
    s.classList.toggle('active', s.dataset.category === sel.value);
  });
});

// ── Smooth scroll ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});