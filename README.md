# NÓRDEN

**[Ver la web](https://frankpinedo.github.io/norden-landing/)** · Proyecto de diseño web de [Frank Pinedo](https://frankpinedo.github.io/)

Landing page de un estudio **ficticio** de arquitectura y diseño de interiores. Es una pieza de portafolio: los proyectos, lugares, cifras, testimonios y datos de contacto son inventados y la propia web lo indica.

![Portada en escritorio](docs/capturas/escritorio.webp)

| Casa Umbral, con planta interactiva | Móvil |
|---|---|
| ![Sección Casa Umbral](docs/capturas/casa-umbral.webp) | ![Portada en móvil](docs/capturas/movil.webp) |

## Objetivos

- Presentar el estudio con una identidad propia, no con una plantilla.
- Llevar al visitante a una conversación de WhatsApp con un mensaje ya escrito según el servicio o proyecto que le interesó.
- Funcionar igual de bien en móvil y escritorio, con teclado, con movimiento reducido y sin JavaScript.

La idea que ordena el diseño es «la luz como primer material»: fotografías elegidas por cómo entra el sol, una aguja de norte como tilde de la Ó y una planta interactiva que muestra desde dónde se mira cada foto.

## Tecnologías

HTML, CSS y JavaScript sin dependencias en producción. Para desarrollar: [Vite](https://vite.dev), [sharp](https://sharp.pixelplumbing.com) (imágenes) y [Playwright](https://playwright.dev) con axe (pruebas).

## Puesta en marcha

Requiere Node 20.19 o superior.

```bash
npm install
npm run dev
```

La web queda en `http://localhost:5173`.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Genera la web en `dist/` |
| `npm run preview` | Sirve `dist/` en `http://localhost:4173` |
| `npm test` | Compila y ejecuta las pruebas |
| `npm run images` | Regenera AVIF y WebP desde `images-src/` |
| `npm run brand` | Regenera la tarjeta para redes y el icono |
| `npm run credits` | Regenera `docs/IMAGENES.md` |
| `npm run shots` | Capturas por sección (con la vista previa abierta) |

## Configurar WhatsApp

Todo está en [`src/config/site.js`](src/config/site.js):

- `WHATSAPP_NUMBER`: formato internacional, solo dígitos (Perú: `51987654321`).
- `WHATSAPP_DISPLAY`: el mismo número como se lee en el pie.
- `MESSAGES`: los mensajes de cada servicio, proyecto y botón.

**El número actual, +1 202 555 0123, es ficticio.** Pertenece al rango 555-01xx, reservado para ejemplos. Hay que cambiarlo antes de usar la web con un cliente. El correo `hola@norden.example` tampoco existe.

## Estructura

```text
src/
  config/site.js     Número, correo, mensajes y metadatos
  data/              Servicios, proyectos, preguntas y testimonios
  templates/         Secciones, planta y croquis; generan el HTML al compilar
  styles/            Tokens, componentes y secciones
  scripts/           Menú, filtros, visor, planta y animaciones
public/              Imágenes, tipografías e iconos
scripts/             Imágenes, créditos y capturas
tests/               Pruebas de Playwright
docs/                Investigación, imágenes y auditoría
```

Para cambiar textos o proyectos basta con editar `src/data`. Las cifras de la página se calculan solas a partir de la galería.

## Pruebas

```bash
npx playwright install chromium
npm test
```

Cubren navegación, menú móvil, enlaces, mensajes de WhatsApp, filtros, visor, acordeón, volver arriba, siete anchos (375 a 1920 px), accesibilidad con axe, movimiento reducido, estabilidad visual, SEO y uso sin JavaScript. Cualquier error de consola, recurso perdido o petición a terceros hace fallar la prueba.

Cierra `npm run preview` antes de probar: Vite admite una sola vista previa por proyecto.

## Publicación

La web se publica en **GitHub Pages**. El flujo [`deploy.yml`](.github/workflows/deploy.yml) se ejecuta con cada cambio en `main`: pasa las pruebas, compila y publica. Si una prueba falla, no se publica nada. También rellena la URL canónica, la tarjeta para redes y el sitemap con la dirección real.

Para publicar una copia propia: en **Settings → Pages → Source**, elige **GitHub Actions**.

Otras opciones:

- **Netlify:** importa el repositorio; [`netlify.toml`](netlify.toml) ya define comando, carpeta y caché.
- **Cualquier alojamiento estático:** `SITE_URL=https://tudominio.com npm run build` y sube `dist/`.

## Imágenes y licencias

- **Fotografías:** Unsplash, bajo su licencia. Autores y enlaces en [`docs/IMAGENES.md`](docs/IMAGENES.md) y en la página de créditos de la web.
- **Tipografías:** Hedvig Letters Serif y Schibsted Grotesk, SIL Open Font License 1.1. Los textos están en `public/fonts/`.
- **Logotipo, planta y croquis:** originales de este proyecto.

## Más documentación

- [`PRODUCT.md`](PRODUCT.md): público, objetivos y criterios.
- [`DESIGN.md`](DESIGN.md): sistema de diseño.
- [`docs/INVESTIGACION.md`](docs/INVESTIGACION.md): referencias visuales y sus límites.
- [`DESIGN_AUDIT.md`](DESIGN_AUDIT.md): auditoría previa a la segunda iteración.
- [`FINAL_REVIEW.md`](FINAL_REVIEW.md): cambios, pruebas, rendimiento y pendientes actuales.
- [`docs/AUDITORIA.md`](docs/AUDITORIA.md): crítica y auditoría de la primera versión.
