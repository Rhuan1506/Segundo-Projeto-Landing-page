// =========================================
// HEADER: sombra/compactação ao rolar
// =========================================
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
});

// =========================================
// MENU MOBILE
// =========================================
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

function closeMobileNav() {
  menuToggle.classList.remove('open');
  mobileNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMobileNav);
});

// =========================================
// REVEAL ON SCROLL (IntersectionObserver)
// =========================================
const revealEls = document.querySelectorAll('[data-reveal]');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// =========================================
// CONTADORES ANIMADOS (hero stats)
// =========================================
const counters = document.querySelectorAll('[data-counter]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.counter, 10);
    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

counters.forEach(el => counterObserver.observe(el));

// =========================================
// HERO: efeito de "digitando código" que vira preview do site
// =========================================
const codeSnippet = `<section class="hero">
  <h1>Bem-vindo à
  Nova Empresa</h1>
  <p>Soluções digitais
  para o seu negócio</p>
  <button>Começar agora</button>
</section>`;

const codeTypingEl = document.getElementById('codeTyping');
const renderPreviewEl = document.getElementById('renderPreview');
let typingStarted = false;

function typeCode() {
  let i = 0;
  const speed = 18;

  function step() {
    if (i <= codeSnippet.length) {
      codeTypingEl.textContent = codeSnippet.slice(0, i);
      i++;
      setTimeout(step, speed);
    } else {
      setTimeout(() => {
        codeTypingEl.parentElement.style.opacity = '0';
        renderPreviewEl.classList.add('show');
      }, 500);
    }
  }
  step();
}

const heroVisual = document.querySelector('.hero-visual');
if (heroVisual) {
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !typingStarted) {
        typingStarted = true;
        typeCode();
        heroObserver.disconnect();
      }
    });
  }, { threshold: 0.4 });
  heroObserver.observe(heroVisual);
}

// =========================================
// FAQ ACCORDION
// =========================================
document.querySelectorAll('.faq-item').forEach(item => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');

  question.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.faq-item.open').forEach(openItem => {
      if (openItem !== item) {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-answer').style.maxHeight = null;
      }
    });

    item.classList.toggle('open', !isOpen);
    answer.style.maxHeight = !isOpen ? answer.scrollHeight + 'px' : null;
  });
});

// =========================================
// BOTÃO VOLTAR AO TOPO
// =========================================
const backToTop = document.getElementById('backToTop');
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =========================================
// NAV ATIVA CONFORME A SEÇÃO VISÍVEL
// =========================================
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.getAttribute('id');
    const link = document.querySelector(`nav a[href="#${id}"]`);
    if (!link) return;
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.style.color = '');
      link.style.color = 'var(--text-dark)';
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(section => sectionObserver.observe(section));