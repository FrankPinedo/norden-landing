/** Visor sobre <dialog>: el navegador aporta foco contenido, Escape y capa superior. */
export function initLightbox() {
  const dialog = document.querySelector('[data-lightbox]');
  const el = (name) => dialog.querySelector(`[data-lightbox-${name}]`);
  const stage = el('stage');
  const img = stage.querySelector('img');
  const source = stage.querySelector('source');
  const projects = JSON.parse(document.querySelector('[data-projects-json]').textContent);
  // El número de WhatsApp se toma del enlace ya generado: una única fuente (src/config/site.js).
  const waBase = document.querySelector('.floating__wa').href.split('?')[0];

  let slides = [];
  let index = 0;

  const preload = (slide) => {
    const image = new Image();
    image.sizes = img.sizes;
    image.srcset = slide.photo.avif;
  };

  const show = (next, direction = 0) => {
    index = (next + slides.length) % slides.length;
    const { project, photo, n } = slides[index];

    source.srcset = photo.avif;
    img.srcset = photo.webp;
    img.src = photo.src;
    img.width = photo.width;
    img.height = photo.height;
    img.alt = photo.alt;
    img.style.setProperty('--from', `${direction * 2.5}rem`);
    img.classList.remove('is-entering');
    void img.offsetWidth; // reinicia la animación de entrada
    img.classList.add('is-entering');

    el('title').textContent = project.name;
    el('meta').textContent = project.meta;
    el('text').textContent = project.text;
    el('features').replaceChildren(
      ...project.features.map((f) => Object.assign(document.createElement('li'), { textContent: f })),
    );
    el('wa').href = `${waBase}?text=${encodeURIComponent(project.message)}`;
    const own = project.photos.length > 1 ? `, foto ${n + 1} de ${project.photos.length}` : '';
    el('count').textContent = `${index + 1} / ${slides.length}`;
    el('count').setAttribute('aria-label', `Imagen ${index + 1} de ${slides.length}: ${project.name}${own}`);

    preload(slides[(index + 1) % slides.length]);
    preload(slides[(index - 1 + slides.length) % slides.length]);
  };

  const step = (direction) => show(index + direction, direction);
  const close = () => dialog.close();

  el('prev').addEventListener('click', () => step(-1));
  el('next').addEventListener('click', () => step(1));
  el('close').addEventListener('click', close);
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
  dialog.addEventListener('close', () => document.documentElement.classList.remove('is-locked'));

  // Gesto táctil: deslizar cambia la foto; tocar fuera de ella cierra.
  let start = null;
  let swiped = false;
  stage.addEventListener('pointerdown', (e) => {
    swiped = false;
    start = e.isPrimary && e.pointerType !== 'mouse' ? { x: e.clientX, y: e.clientY } : null;
  });
  stage.addEventListener('pointerup', (e) => {
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      swiped = true;
      step(dx < 0 ? 1 : -1);
    }
  });
  stage.addEventListener('pointercancel', () => (start = null));
  stage.addEventListener('dragstart', (e) => e.preventDefault());
  stage.addEventListener('click', (e) => {
    if (e.target !== img && !swiped) close();
  });

  return (id, visibleIds) => {
    slides = visibleIds
      .map((v) => projects.find((p) => p.id === v))
      .flatMap((project) => project.photos.map((photo, n) => ({ project, photo, n })));
    show(slides.findIndex((s) => s.project.id === id));
    document.documentElement.classList.add('is-locked');
    dialog.showModal();
    dialog.scrollTop = 0;
  };
}
