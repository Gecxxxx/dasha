const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');

function setMenu(open) {
  menuButton?.setAttribute('aria-expanded', String(open));
  menuButton?.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  if (mobileMenu) mobileMenu.hidden = !open;
  document.body.style.overflow = open ? 'hidden' : '';
}

menuButton?.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

window.addEventListener('scroll', () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 30);
}, { passive: true });

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('.reveal');
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((el) => el.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px' });
  revealItems.forEach((el) => revealObserver.observe(el));
}

const form = document.querySelector('[data-contact-form]');
const status = document.querySelector('[data-form-status]');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const text = [
    'Здравствуйте, Дарья!',
    `Меня зовут: ${data.get('name')}`,
    `Что продвигаем: ${data.get('business')}`,
    `Интересует: ${data.get('service')}`,
    data.get('message') ? `Задача: ${data.get('message')}` : ''
  ].filter(Boolean).join('\n');

  if (status) status.textContent = 'Открываем WhatsApp с готовым сообщением…';
  const url = `https://wa.me/79009051116?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
});

document.querySelector('[data-year]').textContent = new Date().getFullYear();
