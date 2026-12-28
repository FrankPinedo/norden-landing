import { EMAIL, MESSAGES, WHATSAPP_DISPLAY } from '../config/site.js';
import { differentiators, faqs, nav, process as steps, services, stats, testimonials } from '../data/content.js';
import { categories, featured, projects } from '../data/projects.js';
import { arrow, each, esc, logo, newTab, photoData, picture, waAttrs, waButton, waTextLink, whatsappIcon } from './helpers.js';
import { planSvg, processDrawing } from './drawings.js';

export const header = () => `
<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="header" data-header>
  <div class="header__bar">
    <a class="header__logo" href="#inicio" aria-label="NÓRDEN, ir al inicio">${logo()}</a>
    <nav class="header__nav" aria-label="Principal">
      <ul>${each(nav, (n) => `<li><a href="${n.href}">${n.label}</a></li>`)}</ul>
    </nav>
    <a class="header__wa" ${waAttrs(MESSAGES.general)}>${whatsappIcon}<span>WhatsApp</span>${newTab}</a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="menu" data-burger>
      <span class="sr-only" data-burger-label>Abrir menú</span>
      <span class="burger__lines" aria-hidden="true"></span>
    </button>
  </div>
  <div class="menu" id="menu" data-menu>
    <nav aria-label="Menú móvil">
      <ul>${each(nav, (n) => `<li><a href="${n.href}">${n.label}</a></li>`)}</ul>
    </nav>
    ${waButton('Conversemos por WhatsApp', MESSAGES.general, 'solid')}
  </div>
</header>`;

export const hero = () => `
<section class="hero" id="inicio" aria-labelledby="hero-title">
  <div class="hero__sun" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <div class="hero__photo">
    ${picture({ slug: 'hero-escalera', alt: 'Escalera de acero y madera atravesada por franjas de sol que entran por un ventanal', sizes: '(min-width: 1100px) 36vw, (min-width: 768px) 52vw, 84vw', eager: true })}
  </div>
  <h1 class="hero__title" id="hero-title">Diseñamos espacios <br class="only-wide">que transforman <br class="only-wide">experiencias.</h1>
  <p class="hero__lead">Arquitectura e interiorismo contemporáneo para crear espacios funcionales, auténticos y atemporales.</p>
  <div class="hero__actions">
    <a class="btn btn--solid" href="#proyectos"><span>Explorar proyectos</span></a>
    <a class="link link--wa" ${waAttrs(MESSAGES.general)}>${whatsappIcon}<span>Conversemos por WhatsApp</span>${newTab}</a>
  </div>
</section>`;

export const about = () => `
<section class="about section" id="nosotros" aria-labelledby="about-title">
  <h2 class="about__title" id="about-title" data-rise>Antes de dibujar un muro, miramos por dónde entra la luz.</h2>
  <div class="about__text">
    <p>NÓRDEN es un estudio de arquitectura e interiorismo. Diseñamos casas y negocios desde la orientación, el recorrido y la materia, en ese orden.</p>
    <p>No tenemos un estilo que repetir. Tenemos un método: escuchar, observar el lugar y quitar todo lo que no hace falta.</p>
  </div>
  <figure class="about__photo" data-reveal>
    ${picture({ slug: 'estudio-umbral', alt: 'Escalera de cal blanca vista a través de un vano, con luz suave', sizes: '(min-width: 768px) 42vw, 80vw' })}
  </figure>
  <figure class="about__detail" data-reveal>
    ${picture({ slug: 'estudio-repisa', alt: 'Repisa de madera sobre un muro de cemento con la sombra de una ventana', sizes: '(min-width: 768px) 22vw, 44vw' })}
  </figure>
  <dl class="about__list">
    ${each(differentiators, (d) => `<div><dt>${d.title}</dt><dd>${d.text}</dd></div>`)}
  </dl>
</section>`;

export const servicesSection = () => `
<section class="services section" id="servicios" aria-labelledby="services-title">
  <header class="services__head">
    <h2 id="services-title" data-rise>Cuatro maneras de trabajar contigo</h2>
    <p>Elige la que más se parezca a tu idea. Si no está clara, empezamos por conversarla.</p>
  </header>
  <div class="services__grid">
    ${each(
      services,
      (s) => `<article class="service" id="${s.id}">
      <div class="service__photo sunlit" data-reveal>${picture({ slug: s.image, alt: s.alt, sizes: s.sizes })}</div>
      <h3>${s.name}</h3>
      <p>${s.text}</p>
      <ul class="service__details">${each(s.details, (d) => `<li>${d}</li>`)}</ul>
      ${waTextLink(s.cta, s.message)}
    </article>`,
    )}
  </div>
</section>`;

const labelOf = (id) => categories.find((c) => c.id === id).label;

export const projectsSection = () => {
  const data = projects.map((p) => ({
    id: p.id,
    name: p.name,
    category: p.category,
    meta: `${labelOf(p.category)} · ${p.place} (lugar ficticio)`,
    text: p.text,
    features: p.features,
    message: MESSAGES.proyecto(p.name),
    photos: p.photos.map(photoData),
  }));
  return `
<section class="projects section" id="proyectos" aria-labelledby="projects-title">
  <header class="projects__head">
    <h2 id="projects-title" data-rise>Proyectos conceptuales</h2>
    <p>Ejercicios de diseño creados para esta demostración. No son obras construidas por el estudio y sus lugares son ficticios.</p>
  </header>
  <div class="filters" role="group" aria-label="Filtrar proyectos por categoría" data-filters>
    ${each(categories, (c, i) => {
      const n = c.id === 'todos' ? projects.length : projects.filter((p) => p.category === c.id).length;
      return `<button type="button" data-filter="${c.id}" aria-pressed="${c.id === 'todos'}">${c.label} <span class="filters__n" aria-hidden="true">${n}</span></button>`;
    })}
  </div>
  <p class="sr-only" role="status" data-filter-status></p>
  <div class="projects__grid" data-projects>
    ${each(
      projects,
      (p) => `<article class="project" data-project="${p.id}" data-category="${p.category}">
      <button class="project__open sunlit" type="button" data-open="${p.id}" aria-label="Ampliar ${esc(p.name)}: ${p.photos.length === 1 ? 'una fotografía' : `${p.photos.length} fotografías`}">
        ${picture({ ...p.photos[0], sizes: '(min-width: 1024px) 56vw, (min-width: 640px) 50vw, 100vw' })}
        <span class="project__zoom" aria-hidden="true">Ampliar</span>
      </button>
      <div class="project__head"><h3>${p.name}</h3><p>${labelOf(p.category)}<br>${p.place}</p></div>
      <p class="project__text">${p.text}</p>
      <ul class="project__features" aria-label="Características principales">${each(p.features, (f) => `<li>${f}</li>`)}</ul>
      <a class="link link--small" ${waAttrs(MESSAGES.proyecto(p.name))}><span>Conversar sobre ${p.name}</span>${newTab}</a>
    </article>`,
    )}
  </div>
  <button class="btn btn--solid projects__more" type="button" data-more><span>Ver los ${projects.length} proyectos</span></button>
  <script type="application/json" data-projects-json>${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
</section>`;
};

export const lightbox = () => `
<dialog class="lightbox" data-lightbox aria-labelledby="lightbox-title">
  <div class="lightbox__stage" data-lightbox-stage>
    <picture><source type="image/avif" sizes="(min-width: 1024px) 70vw, 100vw"><img alt="" sizes="(min-width: 1024px) 70vw, 100vw" decoding="async"></picture>
  </div>
  <div class="lightbox__panel">
    <h2 id="lightbox-title" data-lightbox-title></h2>
    <p class="lightbox__meta" data-lightbox-meta></p>
    <p data-lightbox-text></p>
    <ul class="project__features" data-lightbox-features></ul>
    <a class="btn btn--light" target="_blank" rel="noopener noreferrer" data-lightbox-wa>${whatsappIcon}<span>Quiero algo así</span>${newTab}</a>
    <p class="lightbox__note">Proyecto conceptual, no construido.</p>
  </div>
  <div class="lightbox__controls">
    <button type="button" class="lightbox__btn" data-lightbox-prev aria-label="Fotografía anterior">${arrow}</button>
    <p class="lightbox__count" aria-live="polite" data-lightbox-count></p>
    <button type="button" class="lightbox__btn" data-lightbox-next aria-label="Fotografía siguiente">${arrow}</button>
  </div>
  <button type="button" class="lightbox__btn lightbox__close" data-lightbox-close aria-label="Cerrar galería"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3l14 14M17 3 3 17" stroke="currentColor" stroke-width="1.4"/></svg></button>
</dialog>`;

export const featuredSection = () => `
<section class="featured" id="casa-umbral" aria-labelledby="featured-title" data-plan>
  <header class="featured__head">
    <h2 id="featured-title" data-rise>${featured.name}</h2>
    <div>
      <p class="featured__concept">${featured.concept}</p>
      <p class="muted">Proyecto conceptual en ${featured.place}, un lugar ficticio.</p>
    </div>
  </header>
  <div class="featured__tour">
    <div class="featured__stage">
      ${each(
        featured.rooms,
        (r, i) => `<figure class="room${i === 0 ? ' is-active' : ''}" data-room-photo="${r.id}">
        ${picture({ ...r.photo, sizes: '(min-width: 1024px) 60vw, 100vw' })}
      </figure>`,
      )}
    </div>
    <div class="featured__plan">
      <h3>Recorre la planta</h3>
      <p class="muted">Elige una estancia. El cono indica desde dónde se mira.</p>
      ${planSvg(featured.rooms)}
      <div class="rooms" role="group" aria-label="Estancias de ${featured.name}">
        ${each(featured.rooms, (r, i) => `<button type="button" data-room="${r.id}" aria-pressed="${i === 0}"><span>${r.name}</span><span>${r.area}</span></button>`)}
      </div>
      <div class="rooms__text" aria-live="polite">
        ${each(featured.rooms, (r, i) => `<p data-room-text="${r.id}"${i === 0 ? '' : ' hidden'}>${r.text}</p>`)}
      </div>
    </div>
  </div>
  <div class="featured__notes">
    <figure class="featured__light" data-reveal>
      ${picture({ ...featured.light, sizes: '(min-width: 1024px) 32vw, 100vw' })}
    </figure>
    <div class="featured__layout">
      <h3>Distribución</h3>
      <p>${featured.layout}</p>
      ${waButton('Conversar sobre este proyecto', MESSAGES.proyecto(featured.name), 'light')}
    </div>
    <div class="featured__materials">
      <h3>Materiales</h3>
      <ul>
        ${each(featured.materials, (m) => `<li>${picture({ slug: m.slug, alt: m.alt, sizes: '(min-width: 1024px) 16vw, 30vw' })}<span>${m.name}</span><span class="muted">${m.use}</span></li>`)}
      </ul>
    </div>
  </div>
</section>`;

export const statsSection = () => `
<section class="stats section" aria-labelledby="stats-title">
  <header>
    <h2 id="stats-title" data-rise>En cifras, por ahora imaginadas</h2>
    <p>Datos ilustrativos de este ejercicio. No representan resultados comerciales.</p>
  </header>
  <ul class="stats__list" data-counters>
    ${each(stats, (s) => `<li><p class="stats__value"><span class="sr-only">${s.value}</span><span aria-hidden="true" data-count="${s.value}">${s.value}</span></p><p class="stats__label">${s.label}</p><p class="muted">${s.note}</p></li>`)}
  </ul>
  <div class="scale" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
</section>`;

export const processSection = () => `
<section class="process section" id="proceso" aria-labelledby="process-title">
  <header class="process__head">
    <h2 id="process-title" data-rise>De la primera charla a la entrega de llaves</h2>
    <p>Cuatro etapas. En cada una sabes qué se decide, qué recibes y qué viene después.</p>
  </header>
  <figure class="process__photo" data-reveal>
    ${picture({ slug: 'proceso-maqueta', alt: 'Maqueta de madera de una casa de dos plantas con fachada inclinada, sobre fondo negro', sizes: '(min-width: 1024px) 50vw, 100vw' })}
  </figure>
  <ol class="process__steps" data-steps>
    ${each(
      steps,
      (s, i) => `<li>
      ${processDrawing(i)}
      <h3>${s.title}</h3>
      <p>${s.text}</p>
      <p class="process__result">${s.result}</p>
    </li>`,
    )}
  </ol>
</section>`;

export const testimonialsSection = () => {
  const quote = (t, cls = '') => `<figure class="quote ${cls}"><blockquote><p>«${t.quote}»</p></blockquote><figcaption>${t.who}<span class="muted">${t.context}</span></figcaption></figure>`;
  return `
<section class="testimonials section" id="testimonios" aria-labelledby="testimonials-title">
  <header>
    <h2 id="testimonials-title" data-rise>Lo que nos gustaría escuchar</h2>
    <p>Testimonios de ejemplo, escritos para esta demostración. No corresponden a clientes reales.</p>
  </header>
  ${quote(testimonials[0], 'quote--lead')}
  <div class="testimonials__rest">${each(testimonials.slice(1), (t) => quote(t))}</div>
</section>`;
};

export const faqSection = () => `
<section class="faq section" id="preguntas" aria-labelledby="faq-title">
  <h2 id="faq-title" data-rise>Preguntas frecuentes</h2>
  <div class="faq__list">
    ${each(
      faqs,
      (f, i) => `<details name="faq"${i === 0 ? ' open' : ''}>
      <summary><h3>${f.q}</h3><span class="faq__mark" aria-hidden="true"></span></summary>
      <div class="faq__answer"><p>${f.a}</p>${f.link ? waTextLink(f.link.label, f.link.message) : ''}</div>
    </details>`,
    )}
  </div>
</section>`;

export const contactSection = () => `
<section class="contact" id="contacto" aria-labelledby="contact-title" data-contact>
  <div class="contact__photo">${picture({ slug: 'contacto-luz', alt: '', sizes: '100vw' })}</div>
  <div class="contact__body">
    <h2 id="contact-title" data-rise>Tu próximo espacio comienza con una conversación.</h2>
    <div>
      <p>Cuéntanos qué tienes en mente. Nos encantará ayudarte a convertirlo en un espacio extraordinario.</p>
      ${waButton('Conversemos por WhatsApp', MESSAGES.general, 'paper')}
    </div>
  </div>
</section>`;

export const footer = ({ home = '' } = {}) => `
<footer class="footer">
  <div class="footer__cols">
    <p class="footer__about">Estudio ficticio de arquitectura y diseño de interiores. Un proyecto de demostración donde la luz es el primer material.</p>
    <nav aria-labelledby="footer-nav"><h2 id="footer-nav">Navegación</h2>
      <ul>${each([...nav.slice(0, 3), { href: '#proceso', label: 'Proceso' }, { href: '#preguntas', label: 'Preguntas' }, nav[3]], (n) => `<li><a href="${home}${n.href}">${n.label}</a></li>`)}</ul></nav>
    <nav aria-labelledby="footer-services"><h2 id="footer-services">Servicios</h2>
      <ul>${each(services, (s) => `<li><a href="${home}#${s.id}">${s.name}</a></li>`)}</ul></nav>
    <div><h2>Contacto</h2>
      <ul>
        <li><a ${waAttrs(MESSAGES.general)}><span>WhatsApp <span class="nowrap">${WHATSAPP_DISPLAY}</span></span>${newTab}</a></li>
        <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
      </ul>
      <p class="muted">Número y correo ficticios.</p></div>
    <nav aria-labelledby="footer-social"><h2 id="footer-social">Redes</h2>
      <ul>${each([['Instagram', 'https://www.instagram.com/'], ['Pinterest', 'https://www.pinterest.com/'], ['LinkedIn', 'https://www.linkedin.com/']], ([l, h]) => `<li><a href="${h}" target="_blank" rel="noopener noreferrer">${l}${newTab}</a></li>`)}</ul>
      <p class="muted">Enlaces demostrativos: llevan a la portada de cada red.</p></nav>
  </div>
  <div class="footer__word">${logo('logo--giant')}</div>
  <div class="footer__legal">
    <p>© ${new Date().getFullYear()} NÓRDEN. Marca ficticia con fines de portafolio.</p>
    <ul>
      <li><a href="legal.html#aviso">Aviso legal</a></li>
      <li><a href="legal.html#privacidad">Privacidad</a></li>
      <li><a href="legal.html#creditos">Créditos fotográficos</a></li>
    </ul>
  </div>
</footer>`;

export const floating = () => `
<div class="floating" data-floating>
  <a class="floating__top" href="#inicio" aria-label="Volver arriba" data-top><svg viewBox="0 0 12 24" aria-hidden="true"><path d="M6 23V2M1 7l5-5 5 5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></a>
  <a class="floating__wa" ${waAttrs(MESSAGES.general)} aria-label="Escribir por WhatsApp (se abre en una pestaña nueva)">${whatsappIcon}</a>
</div>`;
