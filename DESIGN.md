---
name: NÓRDEN
description: La luz como primer material
colors:
  paper: "#f5f2ec"
  sand: "#e5ded3"
  sand-deep: "#d6ccbe"
  carbon: "#252522"
  ink-soft: "#5e564d"
  grey: "#82796e"
  terracotta: "#a36f54"
  terracotta-ink: "#80482f"
  terracotta-light: "#d3a089"
  mist: "#bdb4a7"
typography:
  display:
    fontFamily: "Hedvig Letters Serif, Georgia, serif"
    fontSize: "clamp(2.5rem, min(6.6vw, 11.5svh), 6.5rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Hedvig Letters Serif, Georgia, serif"
    fontSize: "clamp(2rem, 3.7vw, 3.75rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Hedvig Letters Serif, Georgia, serif"
    fontSize: "clamp(1.55rem, 2.1vw, 2.1rem)"
    fontWeight: 400
    lineHeight: 1.15
  body:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
rounded:
  none: "0"
spacing:
  s1: "0.5rem"
  s2: "1rem"
  s3: "1.5rem"
  s4: "2.5rem"
  s5: "4rem"
components:
  button-solid:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.6rem"
    height: "3.25rem"
  button-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.6rem"
    height: "3.25rem"
---

# Design System: NÓRDEN

## Overview

**Creative North Star: "La luz como primer material"**

La luz está en las fotografías, no dibujada encima. La página pone el campo en calma: marfil, arena y carbón, titulares grandes y fotos que llegan al borde.

**Key Characteristics:**
- Retícula asimétrica: el texto y la foto se separan con claridad y no se pisan.
- Tres campos de color por sección, sin tarjetas ni contenedores.
- Dibujo de arquitecto como única ilustración: planta, croquis y norte.

## Colors

Mineral y cálida; el color intenso lo ponen las fotografías.

### Primary
- **Terracotta** (#a36f54): trazos y separadores. **Terracotta tinta** (#80482f): texto, foco y botón flotante. **Terracotta luz** (#d3a089): acento sobre carbón.

### Neutral
- **Ivory** (#f5f2ec) y **Sand** (#e5ded3): fondos. **Charcoal** (#252522): texto y secciones oscuras.
- **Stone** (#82796e): trazos. **Stone tinta** (#5e564d): texto secundario sobre claro. **Stone luz** (#bdb4a7): texto secundario sobre carbón.

### Named Rules
**The Reading Ink Rule.** Stone (3,8:1) y Terracotta (3,8:1) no llegan a 4,5:1 sobre Ivory. No se usan en texto; para leer están sus tintas.

## Typography

**Display Font:** Hedvig Letters Serif. **Body Font:** Schibsted Grotesk. Una serif con carácter tallado frente a una grotesca sobria.

### Hierarchy
- **Display**: solo la portada. Ningún otro título la supera.
- **Headline**: un título por sección. Casa Umbral y la llamada final usan un paso más, `clamp(2.5rem, 5vw, 5.25rem)`.
- **Title**: servicios, proyectos y bloques de Casa Umbral.
- **Body**: 17 px, máximo 62 caracteres. **Label**: 15 px, mínimo habitual.

## Layout

Doce columnas desde 768 px; una en móvil. Puntos de corte: 640, 768, 1024, 1100 (cabecera completa) y 1700 (crece todo el sistema al 112,5 %). Márgenes `clamp(1.25rem, 4vw, 5rem)`. En móvil y tableta las fotos respetan los mismos márgenes que el texto; solo desde 1024 px algunas salen al borde. Base de 8 px.

## Elevation & Depth

Sin sombras. La profundidad sale del cambio de campo de color.

## Shapes

Esquinas rectas. Sin franjas, diagonales ni texturas decorativas.

## Components

- **Botón sólido:** rectángulo de 52 px; al pasar, cambia a terracotta. Pulsado: escala 0,98.
- **Enlace:** subrayado de 1 px; área táctil de 44 px.
- **Filtros:** texto con subrayado activo y cantidad en superíndice; sin píldoras.
- **Proyecto:** toda la pieza es un solo botón que abre el visor.
- **Planta interactiva:** zona iluminada y cono de visión enlazados con una lista de estancias.
- **Visor:** `<dialog>` a pantalla completa sobre carbón.
- **Flotantes:** en móvil, uno a la vez: WhatsApp durante la lectura y «volver arriba» al final.

## Do's and Don'ts

### Do:
- **Do** dejar que cada sección tenga una composición distinta.
- **Do** mover solo lo que abre la portada o comunica un estado; en móvil no hay entradas.
- **Do** señalar todo contenido ficticio junto al propio contenido.
- **Do** calcular las cifras a partir de los datos.

### Don't:
- **Don't** añadir tarjetas, sombras, degradados, franjas ni iconos decorativos.
- **Don't** poner texto sobre una foto si no hay una zona lisa y medida.
- **Don't** usar una segunda fuente serif ni más acentos que la terracotta.
