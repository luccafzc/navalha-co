/* ========================
   NAVALHA & CO. — script.js
======================== */

// ── Nav scroll ──────────────────────────────────────────────
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ── Menu mobile ─────────────────────────────────────────────
const menuBtn   = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('aberto');
  document.body.style.overflow =
    mobileMenu.classList.contains('aberto') ? 'hidden' : '';
});

function closeMenu() {
  mobileMenu.classList.remove('aberto');
  document.body.style.overflow = '';
}

// ── Scroll suave para a agenda ───────────────────────────────
function scrollToAgenda() {
  const agenda = document.getElementById('agenda');
  if (agenda) {
    agenda.scrollIntoView({ behavior: 'smooth' });
  }
}

// ── Formulário de agendamento ────────────────────────────────
const form      = document.getElementById('agendaForm');
const sucesso   = document.getElementById('formSucesso');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = form.querySelector('.form-btn');
  btn.textContent = 'Enviando...';
  btn.disabled = true;

  // Simula envio (em produção, substituir por fetch para o backend)
  setTimeout(() => {
    form.reset();
    btn.textContent = 'Confirmar agendamento';
    btn.disabled = false;
    sucesso.classList.add('visivel');

    setTimeout(() => {
      sucesso.classList.remove('visivel');
    }, 5000);
  }, 1200);
});

// ── Definir data mínima no campo de data (hoje) ──────────────
const inputData = form.querySelector('input[type="date"]');
if (inputData) {
  const hoje = new Date().toISOString().split('T')[0];
  inputData.setAttribute('min', hoje);
}

// ── Animação de entrada ao rolar (Intersection Observer) ─────
const animaveis = document.querySelectorAll(
  '.servico-card, .plano, .depoimento, .destaque, .contato-item'
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

animaveis.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`;
  observer.observe(el);
});
