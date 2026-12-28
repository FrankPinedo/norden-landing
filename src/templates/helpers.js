import images from '../data/images.generated.json' with { type: 'json' };
import { waLink } from '../config/site.js';

export const esc = (value) =>
  String(value).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export const each = (list, fn) => list.map(fn).join('\n');

const srcset = (slug, ext) => images[slug].widths.map((w) => `/images/${slug}-${w}.${ext} ${w}w`).join(', ');

/** Imagen responsive AVIF + WebP con dimensiones explícitas (evita saltos de maquetación). */
export function picture({ slug, alt, sizes, eager = false, className = '' }) {
  const img = images[slug];
  if (!img) throw new Error(`Imagen sin optimizar: ${slug}. Ejecuta «npm run images».`);
  const fallback = img.widths[Math.min(1, img.widths.length - 1)];
  return `<picture${className ? ` class="${className}"` : ''}>
  <source type="image/avif" srcset="${srcset(slug, 'avif')}" sizes="${sizes}">
  <img src="/images/${slug}-${fallback}.webp" srcset="${srcset(slug, 'webp')}" sizes="${sizes}" width="${img.width}" height="${img.height}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
</picture>`;
}

/** Rutas relativas para el visor (se resuelven en el navegador, no en la compilación). */
export function photoData({ slug, alt }) {
  const { width, height, widths } = images[slug];
  const set = (ext) => widths.map((w) => `images/${slug}-${w}.${ext} ${w}w`).join(', ');
  return { alt, width, height, avif: set('avif'), webp: set('webp'), src: `images/${slug}-${widths.at(-1)}.webp` };
}

export const whatsappIcon =
  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

export const arrow =
  '<svg class="arrow" viewBox="0 0 24 12" aria-hidden="true" focusable="false"><path d="M0 6h22M17 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';

export const newTab = '<span class="sr-only"> (se abre en una pestaña nueva)</span>';

export const waAttrs = (message) => `href="${esc(waLink(message))}" target="_blank" rel="noopener noreferrer"`;

/** Botón de WhatsApp. «kind»: solid | light | line */
export const waButton = (label, message, kind = 'solid', extra = '') =>
  `<a class="btn btn--${kind}" ${waAttrs(message)} ${extra}>${whatsappIcon}<span>${label}</span>${newTab}</a>`;

export const waTextLink = (label, message) =>
  `<a class="link" ${waAttrs(message)}><span>${label}</span>${arrow}${newTab}</a>`;

/** Logotipo: la tilde de la Ó es la aguja que marca el norte en un plano. */
export const logo = (className = '') =>
  `<span class="logo ${className}"><span aria-hidden="true"><span class="logo__glyphs" data-text="N"></span><span class="logo__o"><span class="logo__glyphs" data-text="O"></span><svg viewBox="0 0 12 26" focusable="false"><path d="M6 0 0 26l6-4.500z" fill="currentColor"/><path d="M6 0l6 26-6-4.500z" fill="none" stroke="currentColor" stroke-width=".9" stroke-linejoin="round"/></svg></span><span class="logo__glyphs" data-text="RDEN"></span></span><span class="sr-only">NÓRDEN</span></span>`;
