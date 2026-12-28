/**
 * Configuración central del sitio.
 *
 * ► Para usar el WhatsApp de un cliente real, cambia SOLO `WHATSAPP_NUMBER`:
 *   formato internacional, únicamente dígitos, sin «+», espacios ni guiones.
 *   Ejemplo para Perú: '51987654321'.
 *
 * El número actual es FICTICIO: pertenece al rango 555-01xx, reservado para
 * ejemplos, así que nadie recibirá mensajes por error.
 */
export const WHATSAPP_NUMBER = '12025550123';
export const WHATSAPP_DISPLAY = '+1 202 555 0123';

/** Dominio .example: reservado para documentación (RFC 2606). */
export const EMAIL = 'hola@norden.example';

export const SITE = {
  name: 'NÓRDEN',
  title: 'NÓRDEN | Estudio de arquitectura y diseño de interiores',
  description:
    'Arquitectura e interiorismo contemporáneo para crear espacios funcionales, auténticos y atemporales. Viviendas, locales, oficinas y remodelaciones.',
  /** Dominio público: SITE_URL o, en Netlify, su variable URL. Sin ninguna no se emite canonical ni sitemap. */
  url: (process.env.SITE_URL || (process.env.NETLIFY && process.env.URL) || '').replace(/\/+$/, ''),
};

export const MESSAGES = {
  general: 'Hola, NÓRDEN. Vi su página y me gustaría conversar sobre un proyecto.',
  arquitectura: 'Hola, NÓRDEN. Quiero consultar por arquitectura residencial. Tengo en mente una vivienda en…',
  interiores: 'Hola, NÓRDEN. Quiero consultar por diseño de interiores. El espacio que quiero transformar es…',
  comercial: 'Hola, NÓRDEN. Quiero consultar por el diseño de un espacio comercial. Mi negocio es…',
  remodelacion: 'Hola, NÓRDEN. Quiero consultar por una remodelación. El espacio actual es…',
  cotizacion: 'Hola, NÓRDEN. Quiero solicitar una cotización. Tipo de espacio, metros aproximados y ciudad:',
  proyecto: (name) => `Hola, NÓRDEN. Vi el proyecto conceptual «${name}» y me gustaría algo en esa línea.`,
};

export const waLink = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
