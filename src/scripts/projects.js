const reduced = matchMedia('(prefers-reduced-motion: reduce)');

export function initProjects(openProject) {
  const grid = document.querySelector('[data-projects]');
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const status = document.querySelector('[data-filter-status]');
  const cards = [...grid.children];

  const apply = (filter) => {
    grid.classList.toggle('is-filtered', filter !== 'todos');
    cards.forEach((card) => (card.hidden = filter !== 'todos' && card.dataset.category !== filter));
  };

  document.querySelector('[data-filters]').addEventListener('click', (e) => {
    const button = e.target.closest('[data-filter]');
    if (!button || button.getAttribute('aria-pressed') === 'true') return;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));

    const { filter } = button.dataset;
    if (document.startViewTransition && !reduced.matches) {
      // Las tarjetas que permanecen viajan a su nuevo lugar; las demás se funden.
      cards.forEach((card) => (card.style.viewTransitionName = card.dataset.project));
      const transition = document.startViewTransition(() => apply(filter));
      transition.finished.finally(() => cards.forEach((card) => (card.style.viewTransitionName = '')));
    } else {
      apply(filter);
    }
    const count = cards.filter((c) => filter === 'todos' || c.dataset.category === filter).length;
    status.textContent = `${count} proyectos a la vista`;
  });

  // Móvil: despliega el resto y lleva el foco al primer proyecto nuevo.
  document.querySelector('[data-more]').addEventListener('click', () => {
    grid.classList.add('is-expanded');
    cards[4].querySelector('[data-open]').focus({ preventScroll: true });
  });

  grid.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open]');
    if (!trigger) return;
    const visible = cards.filter((c) => !c.hidden).map((c) => c.dataset.project);
    openProject(trigger.dataset.open, visible);
  });
}
