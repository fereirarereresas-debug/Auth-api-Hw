// Theme (auto dark mode by local time)
(function initTheme() {
  const hour = new Date().getHours();
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const darkByHour = hour >= 19 || hour < 7;
  const useDark = prefersDark || darkByHour;
  document.documentElement.setAttribute('data-theme', useDark ? 'dark' : 'light');
})();

// Year in footer
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

// Typewriter effect on index
(function typewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const text = el.getAttribute('data-text') || el.textContent.trim();
  el.textContent = '';
  let i = 0;
  const tick = () => {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(tick, 28);
    } else {
      // subtle glow pulse after typing
      el.style.animation = 'glowPulse 3s ease-in-out infinite';
    }
  };
  setTimeout(tick, 300);
})();

// Smooth scroll to projects section on the homepage CTA
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href').slice(1);
  const target = document.getElementById(id);
  if (target) {
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

// Contact form (no backend): validate and open mailto as fallback
(function contactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const mensagem = form.mensagem.value.trim();

    if (!nome || !email || !mensagem) {
      toast('Por favor, preencha todos os campos.');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      toast('Informe um e-mail válido.');
      return;
    }

    // mailto fallback
    const subject = encodeURIComponent(`Contato via site - ${nome}`);
    const body = encodeURIComponent(`Nome: ${nome}\nE-mail: ${email}\n\nMensagem:\n${mensagem}`);
    window.location.href = `mailto:contato@fiveprojects.dev?subject=${subject}&body=${body}`;
    toast('Abrindo seu cliente de e-mail…');
    form.reset();
  });

  function toast(msg) {
    let el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      el.style.position = 'fixed';
      el.style.left = '50%';
      el.style.bottom = '24px';
      el.style.transform = 'translateX(-50%)';
      el.style.background = 'rgba(0,123,255,.95)';
      el.style.color = '#fff';
      el.style.padding = '10px 14px';
      el.style.borderRadius = '14px';
      el.style.boxShadow = '0 8px 24px rgba(0,0,0,.2)';
      el.style.zIndex = '100';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.opacity = '1';
    setTimeout(() => (el.style.opacity = '0'), 2200);
  }
})();