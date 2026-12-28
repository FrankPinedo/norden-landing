const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function countUp(el) {
  const target = Number(el.dataset.count);
  const start = performance.now();
  const duration = 900 + target * 12;
  const tick = (now) => {
    const t = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * (1 - (1 - t) ** 4));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function initReveal() {
  const once = (selector, onEnter, options) => {
    const io = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        io.unobserve(target);
        onEnter(target);
      }
    }, options);
    document.querySelectorAll(selector).forEach((el) => io.observe(el));
  };

  // El margen superior enorme da por visto lo que se saltó (enlaces a secciones, desplazamiento rápido, recarga).
  once('[data-reveal], [data-rise], [data-steps]', (el) => el.classList.add('is-in'), { rootMargin: '99999px 0px -12% 0px' });
  once(
    '[data-counters]',
    (list) => {
      if (!reduced.matches) list.querySelectorAll('[data-count]').forEach(countUp);
    },
    { threshold: 0.35 },
  );
}
