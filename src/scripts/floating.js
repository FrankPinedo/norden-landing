export function initFloating() {
  const floating = document.querySelector('[data-floating]');
  const watch = (selector, onChange) =>
    new IntersectionObserver(([entry]) => onChange(entry)).observe(document.querySelector(selector));

  watch('.hero__actions', ({ isIntersecting }) => floating.classList.toggle('is-visible', !isIntersecting));
  // En contacto y pie ya hay un enlace de WhatsApp a la vista: el flotante sobra.
  watch('[data-contact]', ({ isIntersecting, boundingClientRect }) =>
    floating.classList.toggle('is-contact', isIntersecting || boundingClientRect.top < 0),
  );
}
