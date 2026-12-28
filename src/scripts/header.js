const $ = (selector, root = document) => root.querySelector(selector);

export function initHeader() {
  const header = $('[data-header]');
  const burger = $('[data-burger]');
  const label = $('[data-burger-label]');
  const menu = $('[data-menu]');
  const outside = [...document.querySelectorAll('main, .footer, .floating')];
  const wide = matchMedia('(min-width: 1100px)');

  const setOpen = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Cerrar menú' : 'Abrir menú';
    menu.classList.toggle('is-open', open);
    header.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('is-locked', open);
    outside.forEach((el) => (el.inert = open)); // el foco no sale del menú
  };
  const isOpen = () => burger.getAttribute('aria-expanded') === 'true';

  burger.addEventListener('click', () => setOpen(!isOpen()));
  menu.addEventListener('click', (e) => e.target.closest('a') && setOpen(false));
  $('.header__logo').addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      setOpen(false);
      burger.focus();
    }
  });
  wide.addEventListener('change', () => setOpen(false));

  // Fondo de la cabecera: aparece en cuanto se abandona el inicio de la página.
  const mark = document.createElement('div');
  mark.style.cssText = 'position:absolute;top:0;height:24px;width:1px;pointer-events:none';
  document.body.prepend(mark);
  new IntersectionObserver(([entry]) => header.classList.toggle('is-stuck', !entry.isIntersecting)).observe(mark);

  // Sección actual en la navegación
  const links = new Map([...document.querySelectorAll('.header__nav a')].map((a) => [a.hash.slice(1), a]));
  const spy = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        const link = links.get(target.id);
        if (isIntersecting) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }),
    { rootMargin: '-45% 0px -54% 0px' },
  );
  links.forEach((_, id) => spy.observe(document.getElementById(id)));
}
