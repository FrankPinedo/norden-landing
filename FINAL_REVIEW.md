# Revisión final: segunda iteración

28 de diciembre de 2026. Compara el commit `0a2b02b` con la versión actual. La web **no está publicada**.

## 1. Problemas encontrados

El detalle está en [`DESIGN_AUDIT.md`](DESIGN_AUDIT.md). Los críticos fueron:

- El titular del Hero pisaba la fotografía entre 111 y 277 px, según el ancho.
- El motivo diagonal se repetía en seis lugares.
- La foto de remodelación mostraba una ruina y la de contacto era naranja intenso.
- Se anunciaban 10 proyectos y la galería tiene 9.
- La página móvil era demasiado larga.

## 2. Problemas corregidos

| Antes | Ahora |
|---|---|
| Titular sobre la foto, con velo | Columnas separadas; una prueba lo comprueba en siete anchos |
| Franjas en Hero, menú, botones, fotos y tarjeta social | Eliminadas |
| «10 proyectos» y «42 espacios» | 9 proyectos, 1085 m² y 4 servicios, calculados con los datos |
| Nueve enlaces «Conversar sobre…» | Una acción por proyecto: abrirlo. WhatsApp está en el visor |
| Vacíos en Nosotros, Servicios y Casa Umbral | Composiciones recalculadas |
| Enlaces a portadas de redes sociales | Retirados, con una nota que lo explica |
| El foco del visor caía en un enlace externo | Cae en «Fotografía siguiente» |
| Nombre accesible distinto del texto visible | Corregido |

## 3. Cambios visuales

- **Hero:** fondo arena liso; foto a la derecha hasta el borde, que baja sobre la sección siguiente.
- **Nosotros:** principios en lista junto a una sola foto.
- **Servicios:** dos columnas escalonadas y continuas.
- **Proyectos:** Sala Calma abre la galería, con proporciones variables y pie uniforme.
- **Casa Umbral:** interior y planta; después, exterior, distribución y materiales en lista.
- **Contacto:** el texto ocupa la pared vacía de la foto.
- **Pie:** logotipo a escala normal y columnas legibles.

## 4. Fuentes definitivas

**Hedvig Letters Serif** 400 y **Schibsted Grotesk** 400–700. Se compararon con las cinco alternativas propuestas y se conservaron: son más distintivas y se leen mejor en cuerpos pequeños. Licencia OFL, alojadas en el sitio, 69 kB.

La escala baja de 8 a 5 cuerpos de serif. El titular principal vuelve a ser el mayor de la página.

## 5. Paleta definitiva

| Uso | Color |
|---|---|
| Fondos | Ivory `#F5F2EC` · Sand `#E5DED3` · Charcoal `#252522` |
| Trazos | Stone `#82796E` · Terracotta `#A36F54` |
| Texto secundario | `#5E564D` sobre claro · `#BDB4A7` sobre oscuro |
| Acento legible | `#80482F` sobre claro · `#D3A089` sobre oscuro |

Stone y Terracotta no alcanzan 4,5:1 sobre Ivory, así que el texto usa sus versiones ajustadas. White no hizo falta.

## 6. Imágenes sustituidas y fuentes

Todas proceden de Unsplash, con licencia gratuita comprobada en la página de cada foto.

| Lugar | Antes | Ahora |
|---|---|---|
| Remodelación | Ruina amarilla | [Clay Banks](https://unsplash.com/photos/su9IJ9K_f2I) |
| Casa Prisma (antes Casa Alero), 2 fotos | Jardín tropical | [Bilal Mansuri 1](https://unsplash.com/photos/kx5o5hPAYJ4) · [2](https://unsplash.com/photos/wH4cOMtOkNU) |
| Casa Peñasco | Aspecto de render | [Stanley Kustamin](https://unsplash.com/photos/gJ_Y_r7GTEc) |
| Casa Umbral, exterior | Muro de otro edificio | [Neon Wang](https://unsplash.com/photos/yZppW93fMF4), autor de la foto principal |
| Contacto | Naranja intenso | [Liana Mikah](https://unsplash.com/photos/X3encuFJAN8) |

- Se retiró la repisa de Nosotros.
- Nueve fotos llevan un ajuste suave de color para igualar la colección.
- El listado completo está en [`docs/IMAGENES.md`](docs/IMAGENES.md).

## 7. Mejoras responsive

- **Primera pantalla móvil:** titular, propuesta, dos acciones y parte de la foto.
- **Menú:** fondo liso, filas grandes y WhatsApp al alcance del pulgar.
- **Galería:** cuatro proyectos iniciales y botón para ver los nueve.
- **Flotantes:** uno a la vez, separados de la zona segura del teléfono.
- **Proceso:** sin croquis ilegibles, con texto a todo el ancho.
- **Longitud a 390 px:** de 18.488 a 16.186 px, un 12 % menos. Sigue siendo una página larga.

## 8. Animaciones modificadas

- **Eliminadas:** franjas, títulos que suben, paralaje, brillos y barridos.
- **Suavizadas:** las fotos grandes aparecen con un fundido, solo desde 768 px.
- **Conservadas:** entrada del Hero, croquis en escritorio, contadores, filtros, visor y acordeón.
- **Movimiento reducido:** todo es visible y nada se desplaza.

## 9. Accesibilidad

- axe: 0 infracciones WCAG 2.2 AA en página, menú, visor y página legal.
- Lighthouse: 100.
- Contraste del texto sobre la foto de contacto: 6,2:1 o más en los siete anchos.
- Botones y enlaces móviles: 44 px de alto o más.
- Teclado: menú, visor, planta, acordeón y «Saltar al contenido» comprobados.

## 10. Resultados de pruebas

`npm test`: **52 superadas, 0 fallos y 12 omitidas** a propósito, porque corresponden al otro dispositivo. Pruebas nuevas: Hero sin solapes, títulos bajo la cabecera, un solo flotante, tamaño táctil, tarjeta completa y cifras coherentes.

**Impeccable.** El detector da dos avisos a 1440 px y uno a 390, aceptados por ser decisiones del encargo: la frase larga en el titular y el fondo marfil. La alineación da 0 hallazgos.

| Autoevaluación | Antes | Ahora |
|---|---|---|
| Crítica de diseño | 27/32 | 28/32 |
| Auditoría técnica | 18/20 | 18/20 |

La hizo el mismo asistente que construyó la web, no un revisor independiente.

## 11. Rendimiento

Lighthouse sobre la compilación de producción, en local. Las notas son de una pasada; el LCP móvil, la mediana de tres:

| | Rendimiento | Accesib. | Prácticas | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Móvil, antes | 98–99 | 100 | 100 | 92 | 2,3 s | 0 | 0 ms |
| Móvil, ahora | 98 | 100 | 100 | **100** | 2,3 s | 0 | 0 ms |
| Escritorio, antes | 100 | 100 | 100 | 92 | 0,5 s | 0 | 0 ms |
| Escritorio, ahora | 100 | 100 | 100 | **100** | 0,5 s | 0 | 0 ms |

| Peso transferido | Antes | Ahora |
|---|---|---|
| Móvil, inicial / tras recorrerla | 235 / 535 kB | 227 / 505 kB |
| Escritorio, inicial / tras recorrerla | 362 / 1.343 kB | 337 / 1.381 kB |

La interacción más lenta tarda 96 ms con la CPU cuatro veces más lenta. Es una medida de laboratorio: INP y el resto de Core Web Vitals reales necesitan visitas.

## 12. Pendientes

- Probar en teléfonos reales, Safari y Firefox.
- Probar con un lector de pantalla.
- Guardar el filtro elegido en la dirección (menor).
- Cambiar número, correo y fotografías al adaptar la web a un cliente.

## 13. Estado para Netlify

**Preparada y sin publicar.**

- `netlify.toml` define comando, carpeta, Node 22, caché y dos cabeceras de seguridad.
- Se simuló la compilación con las variables de Netlify: canonical, tarjeta social, `robots.txt` y sitemap salen con el dominio correcto. No se ha probado en Netlify.
- Todas las rutas son relativas.
- Se eliminó el flujo que publicaba en GitHub Pages al subir cambios. En su lugar queda uno que solo ejecuta pruebas.
