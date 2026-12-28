import { EMAIL, SITE } from '../config/site.js';
import { services } from '../data/content.js';
import images from '../data/images.generated.json' with { type: 'json' };
import manifest from '../../scripts/images.manifest.json' with { type: 'json' };
import { each, esc, logo } from './helpers.js';
import * as s from './sections.js';

const head = ({ title, description, path = '', robots = 'index, follow', extra = '' }) => `
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${robots}">
  <meta name="theme-color" content="#E5DED3">
  ${SITE.url ? `<link rel="canonical" href="${SITE.url}/${path}">` : ''}
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preload" href="/fonts/hedvig-letters-serif-400-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/schibsted-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
  <script>document.documentElement.classList.add('js')</script>
  <link rel="stylesheet" href="/src/styles/main.css">
  ${extra}`;

const jsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: SITE.name,
  description: `Estudio ficticio con fines de demostración. ${SITE.description}`,
  ...(SITE.url && { url: `${SITE.url}/`, image: `${SITE.url}/og.jpg` }),
  email: EMAIL,
  knowsLanguage: 'es',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicios',
    itemListElement: services.map((x) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: x.name, description: x.text },
    })),
  },
});

export const renderHome = () => `<!doctype html>
<html lang="es">
<head>${head({
  title: SITE.title,
  description: SITE.description,
  extra: `<meta property="og:type" content="website">
  <meta property="og:locale" content="es_ES">
  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:title" content="Diseñamos espacios que transforman experiencias.">
  <meta property="og:description" content="${esc(SITE.description)}">
  ${SITE.url ? `<meta property="og:url" content="${SITE.url}/">` : ''}
  <meta property="og:image" content="${SITE.url ? `${SITE.url}/` : ''}og.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Escalera de acero y madera iluminada por el sol, junto al nombre NÓRDEN">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(jsonLd()).replace(/</g, '\\u003c')}</script>`,
})}
</head>
<body>
${s.header()}
<main id="contenido" tabindex="-1">
${[s.hero, s.about, s.servicesSection, s.projectsSection, s.featuredSection, s.statsSection, s.processSection, s.testimonialsSection, s.faqSection, s.contactSection].map((f) => f()).join('\n')}
</main>
${s.footer()}
${s.floating()}
${s.lightbox()}
<script type="module" src="/src/scripts/main.js"></script>
</body>
</html>`;

export const renderLegal = () => `<!doctype html>
<html lang="es">
<head>${head({
  title: 'Aviso legal, privacidad y créditos | NÓRDEN',
  description: 'Aviso legal, privacidad y créditos fotográficos de la web de demostración NÓRDEN.',
  path: 'legal.html',
  robots: 'noindex, follow',
})}
</head>
<body class="legal-page">
<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="legal-header"><a href="./index.html">${logo()}<span class="sr-only">, volver al inicio</span></a><a class="link" href="./index.html"><span>Volver al inicio</span></a></header>
<main id="contenido" class="legal" tabindex="-1">
  <h1>Aviso legal, privacidad y créditos</h1>
  <section id="aviso"><h2>Aviso legal</h2>
    <p>NÓRDEN es una marca ficticia. Esta web es una pieza de portafolio y no ofrece servicios reales. Los proyectos, lugares, cifras y testimonios son ejemplos creados para la demostración.</p>
    <p>El teléfono y el correo publicados tampoco existen: usan rangos reservados para ejemplos.</p></section>
  <section id="privacidad"><h2>Privacidad</h2>
    <p>Esta web no usa cookies, formularios, analítica ni servicios de terceros incrustados. Las tipografías y las imágenes se sirven desde el propio sitio.</p>
    <p>Al pulsar un enlace de WhatsApp o de una red social sales a un servicio externo, que aplica su propia política de privacidad. El mensaje no se envía hasta que tú lo confirmas en WhatsApp.</p>
    <p>Como cualquier alojamiento web, el servidor puede registrar datos técnicos de la visita, como la dirección IP.</p></section>
  <section id="creditos"><h2>Créditos fotográficos</h2>
    <p>Fotografías publicadas en Unsplash bajo la <a href="https://unsplash.com/es/licencia" target="_blank" rel="noopener noreferrer">Licencia de Unsplash</a>. Sus autores no tienen relación con esta marca ni con los proyectos descritos.</p>
    <ul class="credits">
      ${each(manifest.filter((m) => images[m.slug]), (m) => `<li><img src="/images/${m.slug}-${images[m.slug].widths[0]}.webp" width="${images[m.slug].width}" height="${images[m.slug].height}" alt="" loading="lazy" decoding="async"><a href="https://unsplash.com/photos/${m.id}" target="_blank" rel="noopener noreferrer">${esc(m.author)}<span class="sr-only">, fotografía ${m.slug.replace(/-/g, ' ')} en Unsplash (se abre en una pestaña nueva)</span></a></li>`)}
    </ul>
    <p>Tipografías: Hedvig Letters Serif y Schibsted Grotesk, con licencia SIL Open Font License 1.1.</p></section>
</main>
</body>
</html>`;
