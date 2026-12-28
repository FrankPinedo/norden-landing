# Auditoría de diseño: segunda iteración

28 de diciembre de 2026. Estado auditado: commit `0a2b02b`, **antes** de modificar nada.

**Cómo se hizo.** Lectura completa del código. Capturas de cada sección en 375, 390, 430, 768, 1024, 1440 y 1920 px. Inspección de las 31 fotografías una a una, con medidas de luminosidad, saturación y temperatura (R/B: rojo medio entre azul medio; 1,0 es neutro). Lighthouse, axe y Playwright en Chromium.

**Qué no se hizo.** No se encontró ninguna grabación de la versión anterior en el proyecto. No se probó en dispositivos físicos, Safari ni Firefox. INP solo puede medirse con visitas reales; en laboratorio se usa el tiempo de bloqueo (TBT).

Gravedad: **C** crítico · **I** importante · **M** menor.

## 1. Problemas visuales

- **C1.** El mismo motivo diagonal aparece en seis sitios: franjas del Hero, menú móvil, brillo sobre las fotos, barrido de los botones, foto de contacto y foto del dormitorio. Deja de ser identidad y pasa a ser un tic.
- **I1.** Adornos sin función: barra de escala bajo las cifras, logotipo gigante del pie, repisa suelta en Nosotros.
- **M1.** La etiqueta «Ampliar» forma una caja sobre cada foto en móvil y tableta.

## 2. Problemas de composición

- **C2.** El titular del Hero pisa la fotografía: 111 px a 768, 148 a 1024, 208 a 1440 y 277 a 1920. Necesita un velo sobre la foto para leerse. Es un parche.
- **I2.** Vacíos sin intención: bajo la lista de Nosotros, en la fila escalonada de Servicios y en la mitad inferior de Casa Umbral.
- **I3.** En Casa Umbral, la segunda foto (muro con sol) pesa casi tanto como la principal y no explica la casa.

## 3. Problemas tipográficos

Fuentes: **Hedvig Letters Serif** 400 (Kanon Foundry) y **Schibsted Grotesk** variable 400–700 (Schibsted). Ambas OFL, alojadas en el sitio, 69 kB en total.

| Pareja | Altura de x | Ancho* | Valoración |
|---|---|---|---|
| Hedvig + Schibsted (actual) | 0,52 | 923 | Serifas talladas, propias de rótulo; legible a 21 px |
| Instrument Serif + DM Sans | 0,51 | 666 | Muy condensada; hoy es la serif por defecto de muchas webs nuevas |
| Cormorant Garamond + Manrope | 0,39 | 764 | Trazo fino; se deshace a 21 px y en la planta |
| DM Serif Display + DM Sans | 0,48 | 881 | Demasiado negra; compite con las fotos |

*Ancho de «Diseñamos espacios» a 100 px, medido en Chromium.

- **Decisión:** conservar la pareja actual. Es más distintiva y rinde mejor en tamaños pequeños.
- **I4.** Demasiados cuerpos: 8 tamaños de serif a 1440 px, entre 21,6 y 158 px. «Casa Umbral» (130 px) supera al titular principal (92 px) e invierte la jerarquía.
- **M2.** Tracking de −0,032 em en titulares: las letras casi se tocan en cuerpos medianos.

## 4. Problemas de color

- **I5.** Los neutros actuales tiran a verde (#5b5a53, #77766f) mientras la fotografía es cálida.
- La paleta de referencia resuelve esto. Contraste medido:

| Color | Sobre Ivory | Sobre Sand | Sobre Charcoal |
|---|---|---|---|
| Charcoal #252522 | 13,75 | 11,51 | n/a |
| Stone #82796E | **3,83** | **3,20** | **3,59** |
| Terracotta #A36F54 | **3,79** | **3,17** | **3,63** |
| Ivory #F5F2EC | n/a | n/a | 13,75 |

Stone y Terracotta no alcanzan 4,5:1 para texto. Hacen falta tintas derivadas: #5E564D (6,45 / 5,39), #80482F (6,51 / 5,45), y claras para fondo oscuro #BDB4A7 (7,50) y #D3A089 (6,70). White #FFFFFF no tiene uso: se omite.

## 5. Problemas de fotografías

| Foto | Medida | Juicio |
|---|---|---|
| `servicio-remodelacion` | R/B 1,76 | **C3.** Ruina amarilla: muestra el problema, no el resultado. Sustituir |
| `contacto-luz` | R/B 3,61 · sat. 0,79 | **C4.** Naranja extremo, ajeno al resto. Sustituir |
| `casa-alero-1/2` | sat. 0,39 / 0,44 | **I6.** Jardín tropical y cielo dramático. Sustituir |
| `casa-penasco` | sat. 0,31 | **I6.** Verdes y turquesas de render. Sustituir |
| `umbral-luz` | n/a | **I3.** Otro edificio y autor. Sustituir por el exterior de la misma obra |
| `estudio-repisa` | n/a | **I1.** Relleno. Retirar |
| `refugio-cedro`, `oficina-roble-1/2` | R/B 1,53 / 1,38 / 1,46 | **M3.** Naranjas altos. Igualar saturación |
| `dormitorio-alba` | n/a | **M3.** Dominante verdosa. Templar |

Resto: resolución de 2.400 px, sin duplicados, coherentes. Se conservan.

## 6. Problemas de responsive

- **C5.** En móvil la página mide 18.488 px (22 pantallas). Proyectos ocupa 3.877 y Servicios 3.008.
- **I7.** Los croquis del proceso quedan en 104 px: ilegibles y estrechan el texto.
- **I8.** Pie en dos columnas estrechas: el correo toca el borde de la suya.
- **I9.** Dos botones flotantes apilados tapan contenido en móvil. La zona segura usa `max()`, así que en teléfonos con barra inferior quedan pegados a ella.

## 7. Problemas de navegación

- **I10.** Las redes sociales enlazan a la portada de Instagram, Pinterest y LinkedIn: parecen perfiles y no lo son.
- **I11.** «Conversar sobre…» se repite bajo los nueve proyectos y compite con abrir el proyecto.
- **M4.** En el pie de escritorio los enlaces miden 36 px de alto (41 a 1920 px). Cumplen el mínimo AA de 24 px, pero no los 44 recomendados.

## 8. Problemas de animación

| Animación | Función | Decisión |
|---|---|---|
| Franjas que entran y viajan con el scroll | Decorativa | Eliminar |
| Todos los `h2` suben al aparecer (9 secciones) | Ninguna | Eliminar |
| Paralaje de contacto | Decorativa | Eliminar |
| Brillo diagonal en fotos y botones | Decorativa | Sustituir por cambio de tono |
| Persiana en 7 fotos | Profundidad | Convertir en fundido corto; fuera en móvil |
| Croquis que se dibujan | Explica el avance | Conservar en escritorio |
| Contadores | Requisito del encargo | Conservar, más breves |
| Filtros, visor, acordeón, menú | Estado | Conservar |

## 9. Problemas de accesibilidad

axe no encuentra infracciones, pero Lighthouse sí avisa de:

- **I12.** `label-content-name-mismatch`: el nombre accesible no contiene el texto visible. Afecta al control por voz.
- **I13.** `crawlable-anchors`: el enlace de WhatsApp del visor no tiene destino hasta abrirlo.

## 10. Problemas de rendimiento

| Lighthouse | Rendimiento | Accesib. | Prácticas | SEO | LCP | CLS | TBT | Peso inicial |
|---|---|---|---|---|---|---|---|---|
| Móvil | 99 | 100 | 100 | 92 | 2,0 s | 0 | 0 ms | 290 KiB |
| Escritorio | 100 | 100 | 100 | 92 | 0,5 s | 0 | 0 ms | 332 KiB |

Sin problemas graves. Hay margen en la caché, que se define al desplegar.

## 11. Inconsistencias de contenido

- **C6.** «10 proyectos» frente a los 9 de la galería. Hay una nota, pero la cifra parece un error.
- **I14.** «42 espacios diseñados» no puede comprobarse en la página.
- **M5.** Frases que no dicen nada concreto: «materiales honestos», «explican una marca sin necesidad de decirlo».
- La marca se escribe NÓRDEN en todos los textos visibles. Solo va sin tilde en rutas, correo y nombre del paquete.

## 12. Mejoras propuestas

1. **Hero:** fondo liso, titular y foto en columnas separadas y foto protagonista a sangre bajo la cabecera.
2. **Color y tipo:** paleta de referencia con tintas medidas y escala de seis cuerpos.
3. **Fotografía:** seis fotos nuevas, una retirada y corrección suave de cuatro.
4. **Nosotros:** lista de principios en lugar de la repisa.
5. **Servicios:** dos columnas con ritmo continuo, sin huecos.
6. **Proyectos:** tarjeta con una sola acción, abrir el proyecto; WhatsApp queda en el visor.
7. **Casa Umbral:** segunda parte con exterior, distribución y lista de materiales.
8. **Cifras:** calculadas a partir de los datos de la galería.
9. **Móvil:** galería inicial de cuatro, un solo flotante a la vez y pie reordenado.
10. **Movimiento:** solo donde comunica estado o abre el Hero.
11. **Netlify:** configuración mínima y sin publicación automática.

## Elementos que se conservan

- Frase del Hero y asimetría general.
- Aguja del norte como tilde de la Ó.
- Planta interactiva de Casa Umbral.
- Croquis del proceso en escritorio.
- Servicios escalonados y proporciones variables de la galería.
- Visor, acordeón nativo, mensajes de WhatsApp y funcionamiento sin JavaScript.
- Avisos de contenido ficticio.
