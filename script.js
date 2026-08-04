const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');

function setMenu(open) {
  menuButton?.setAttribute('aria-expanded', String(open));
  menuButton?.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  if (mobileMenu) mobileMenu.hidden = !open;
  document.body.style.overflow = open ? 'hidden' : '';
}
menuButton?.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
mobileMenu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
window.addEventListener('scroll', () => header?.classList.toggle('is-scrolled', window.scrollY > 28), { passive: true });

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('.reveal');
if (reduced || !('IntersectionObserver' in window)) {
  revealItems.forEach(el => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    });
  }, { threshold: .08, rootMargin: '0px 0px -40px' });
  revealItems.forEach(el => observer.observe(el));
}

const form = document.querySelector('[data-contact-form]');
const status = document.querySelector('[data-form-status]');
form?.addEventListener('submit', event => {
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
  window.open(`https://wa.me/79009051116?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
});
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

function installCutoutSystem() {
  if (!document.querySelector('link[data-cutout-styles]')) {
    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = 'cutout.css';
    stylesheet.dataset.cutoutStyles = '';
    document.head.append(stylesheet);
  }

  if (!document.getElementById('dk-cutout-filters')) {
    const filterHost = document.createElement('div');
    filterHost.id = 'dk-cutout-filters';
    filterHost.setAttribute('aria-hidden', 'true');
    filterHost.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
    filterHost.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" focusable="false">
        <defs>
          <filter id="dk-remove-light-bg" x="-18%" y="-18%" width="136%" height="136%" color-interpolation-filters="sRGB">
            <feColorMatrix in="SourceGraphic" type="matrix"
              values="1 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                     -1.15 -1.15 -1.15 0 3.45" result="lumaAlpha"/>
            <feComponentTransfer in="lumaAlpha" result="thresholdAlpha">
              <feFuncA type="table" tableValues="0 0 .04 .55 .94 1"/>
            </feComponentTransfer>
            <feGaussianBlur in="thresholdAlpha" stdDeviation="0.45" result="softAlpha"/>
            <feComposite in="SourceGraphic" in2="softAlpha" operator="in"/>
          </filter>
        </defs>
      </svg>`;
    document.body.prepend(filterHost);
  }

  const supportsSvgFilters = typeof CSS !== 'undefined' && CSS.supports?.('filter', 'url("#dk-remove-light-bg")');
  document.documentElement.classList.toggle('no-svg-filters', !supportsSvgFilters);

  document.querySelectorAll('img').forEach(image => {
    const source = image.currentSrc || image.getAttribute('src') || '';
    const alt = image.getAttribute('alt') || '';
    const isPortrait = /darya-(main|avito|yandex|google)/i.test(source) || /Дарья Каминскене/i.test(alt);
    const isLogo = /logo/i.test(source) || image.classList.contains('brand-logo');
    if (!isPortrait || isLogo) return;

    image.classList.add('cutout-photo');
    image.decoding = 'async';
    const showImage = () => image.classList.add('cutout-ready');
    if (image.complete && image.naturalWidth > 0) showImage();
    else image.addEventListener('load', showImage, { once: true });
    image.addEventListener('error', () => image.classList.add('cutout-ready'), { once: true });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', installCutoutSystem, { once: true });
} else {
  installCutoutSystem();
}
