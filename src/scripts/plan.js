/** Recorrido de Casa Umbral: planta, lista y fotografía comparten una misma estancia activa. */
export function initPlan() {
  const root = document.querySelector('[data-plan]');
  const all = (selector) => [...root.querySelectorAll(selector)];

  const select = (id) => {
    all('[data-room]').forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.room === id)));
    all('[data-room-photo]').forEach((el) => el.classList.toggle('is-active', el.dataset.roomPhoto === id));
    all('[data-zone]').forEach((el) => el.classList.toggle('is-active', el.dataset.zone === id));
    all('[data-cone]').forEach((el) => el.classList.toggle('is-active', el.dataset.cone === id));
    all('[data-room-text]').forEach((el) => (el.hidden = el.dataset.roomText !== id));
  };

  root.addEventListener('click', (e) => {
    const target = e.target.closest('[data-room], [data-zone]');
    if (target) select(target.dataset.room ?? target.dataset.zone);
  });
}
