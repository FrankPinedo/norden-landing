# Crítica y auditoría de la primera versión

> Documento histórico. El estado actual está en [`FINAL_REVIEW.md`](../FINAL_REVIEW.md).

⚠️ DEGRADED: single-context (los subagentes requieren petición expresa del usuario)

Revisión hecha con las guías `critique` y `audit` de Impeccable el 28 de diciembre de 2026. La crítica de diseño y el detector se ejecutaron en un mismo contexto, por el mismo asistente que construyó la web: Impeccable recomienda dos revisores aislados, así que las puntuaciones son una autoevaluación.

## Crítica de diseño

| # | Heurística | Nota | Comentario |
|---|---|---|---|
| 1 | Estado visible | 4 | Sección activa, filtro, contador del visor y estancia marcados |
| 2 | Lenguaje del usuario | 4 | Textos llanos; la planta se explica en una frase |
| 3 | Control y libertad | 3 | Escape, clic exterior y volver arriba; el filtro no queda en la URL |
| 4 | Consistencia | 3 | Dos estilos de enlace a WhatsApp en proyectos y servicios |
| 5 | Prevención de errores | 4 | Mensajes ya escritos; nada que rellenar |
| 6 | Reconocer, no recordar | 3 | El botón flotante de WhatsApp solo lleva icono |
| 7 | Eficiencia | n/a | Página de presentación |
| 8 | Estética y minimalismo | 3 | Página larga; en móvil la galería se acorta a cinco proyectos |
| 9 | Recuperación de errores | n/a | No hay formularios ni operaciones que fallen |
| 10 | Ayuda | 3 | Preguntas frecuentes con salida a WhatsApp |
| | **Total** | **27/32** | **Buena (84 %)** |

**Especificidad.** La planta con conos de visión, la aguja del norte en la Ó, la barra de escala y las franjas de sol pertenecen a un estudio de arquitectura. No servirían tal cual para otro negocio.

### Hallazgos

| ID | P | Dónde | Problema | Estado |
|---|---|---|---|---|
| F1 | P1 | Fotos con entrada | El recorte inicial impedía la carga diferida: dos fotos quedaban en blanco | Corregido con una cortina superpuesta |
| F2 | P1 | Portada, 768–1920 px | El titular bajaba hasta 2,5:1 sobre la foto (mínimo 3:1 en texto grande) | Corregido: 4,1:1 o más de mediana por letra |
| F3 | P2 | Entradas al hacer scroll | Un salto rápido podía dejar entradas pendientes | Corregido |
| F4 | P2 | Botón del menú en tableta | Caía sobre el ventanal de la foto | Corregido con fondo propio |
| F5 | P2 | Monitores grandes | Texto pequeño frente a los titulares en 1920 px | Corregido: crece todo el sistema |
| F6 | P2 | Volver arriba | Flotaba separado de la esquina al ocultarse WhatsApp | Corregido |
| F7 | P3 | Características | Barras «/» sueltas al final de línea | Corregido |
| F8 | P3 | Pie en móvil | Servicios de dos líneas demasiado juntos | Corregido |
| F9 | P3 | Filtros | La categoría elegida no se guarda en la URL | Pendiente |

## Auditoría técnica (tras las correcciones)

| # | Dimensión | Nota | Evidencia |
|---|---|---|---|
| 1 | Accesibilidad | 3/4 | axe sin infracciones en página, menú, visor y página legal; falta probar con lector de pantalla real |
| 2 | Rendimiento | 4/4 | 6,4 kB de JS; carga inicial 236 kB en móvil |
| 3 | Tema | 3/4 | Variables para toda la paleta; no hay modo oscuro, por decisión de marca |
| 4 | Responsive | 4/4 | Siete anchos sin desbordes ni solapes |
| 5 | Integridad | 4/4 | Un único aviso del detector, revisado |
| | **Total** | **18/20** | **Excelente** |

Medición local, con Chromium, en compilación de producción servida desde una subcarpeta:

| | Primer pintado | Imagen principal (LCP) | Inicial | Página completa |
|---|---|---|---|---|
| Móvil, 1,6 Mbps y CPU ×4 | 1,5 s | 1,5 s | 236 kB | 445 kB (galería corta) |
| Escritorio, sin límite | 0,1 s | 0,1 s | 364 kB | 1,3 MB |

La prueba automática exige un desplazamiento de diseño (CLS) menor de 0,05.

### Avisos del detector descartados

- **Titular de portada grande** (42 % del alto): es la frase pedida por el encargo y deja visibles los botones.
- **Contraste 2:1 en un botón:** compara el texto claro del botón oscuro con el color de paso del botón claro. Nunca coinciden.
- **Interlineado 1,16** en el testimonio principal: es texto de titular.
- **Títulos de proyecto en móvil:** el título pertenece a la foto que tiene encima.
- **Logotipo gigante 3,9 px a la izquierda en móvil:** compensación óptica de la N.

## Pruebas

54 casos en escritorio y móvil: 44 superados y 10 omitidos a propósito, porque corresponden al otro dispositivo. Se ejecutan con `npm test`.

## Pendiente

- Probar en teléfonos reales y en Safari y Firefox: solo se ha usado Chromium.
- Probar con un lector de pantalla (NVDA o VoiceOver).
- Sustituir número, correo, redes y fotografías al adaptar la web a un cliente.
- La primera publicación confirmará el flujo de GitHub Pages; en local se probó la compilación en subcarpeta, no el flujo.
