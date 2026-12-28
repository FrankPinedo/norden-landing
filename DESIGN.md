---
name: NÓRDEN
description: La luz como primer material
colors:
  paper: "#f7f6f2"
  sand: "#e9e2d8"
  sand-deep: "#ddd3c5"
  carbon: "#20211f"
  ink-soft: "#5b5a53"
  grey: "#77766f"
  terracotta: "#a66b50"
  terracotta-ink: "#8a4e35"
  terracotta-light: "#d9a489"
  mist: "#bbb6ab"
typography:
  display:
    fontFamily: "Hedvig Letters Serif, Georgia, serif"
    fontSize: "clamp(2.7rem, 6.4vw, 7.75rem)"
    fontWeight: 400
    lineHeight: 0.99
    letterSpacing: "-0.032em"
  headline:
    fontFamily: "Hedvig Letters Serif, Georgia, serif"
    fontSize: "clamp(2.15rem, 4.3vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Hedvig Letters Serif, Georgia, serif"
    fontSize: "clamp(1.6rem, 2.3vw, 2.35rem)"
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
    padding: "0.75rem 1.75rem"
    height: "3.5rem"
  button-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.75rem"
    height: "3.5rem"
---

# Design System: NÓRDEN

## Overview

**Creative North Star: "La luz como primer material"**

La página se comporta como una habitación por la que avanza el sol. La luz aparece como franjas inclinadas en la portada, en el menú y al pasar sobre un botón o una foto. El resto es silencio: papel, carbón y fotografía grande.

**Key Characteristics:**
- Retícula asimétrica con fotos que llegan al borde de la pantalla.
- Tres campos de color por sección, sin tarjetas ni contenedores.
- Dibujo de arquitecto como única ilustración: planta, croquis, escala y norte.

## Colors

Mineral y cálida; el color intenso lo ponen las fotografías.

### Primary
- **Terracota** (#a66b50): trazos y separadores. **Terracota tinta** (#8a4e35): texto y botón flotante. **Terracota luz** (#d9a489): acento sobre carbón.

### Neutral
- **Papel** (#f7f6f2) y **Arena** (#e9e2d8): fondos. **Carbón** (#20211f): texto y secciones oscuras.
- **Gris de lectura** (#5b5a53): texto secundario sobre claro. **Niebla** (#bbb6ab): texto secundario sobre carbón.

### Named Rules
**The Reading Ink Rule.** El gris #77766f y la terracota #a66b50 no llegan a 4,5:1 sobre papel. No se usan en texto pequeño; para leer están sus tintas oscuras.

## Typography

**Display Font:** Hedvig Letters Serif. **Body Font:** Schibsted Grotesk. Una serif con carácter tallado frente a una grotesca sobria.

### Hierarchy
- **Display**: solo la portada y la llamada final.
- **Headline**: un título por sección, equilibrado con `text-wrap`.
- **Title**: servicios, proyectos y bloques de Casa Umbral.
- **Body**: 17 px, máximo 62 caracteres. **Label**: 15 px, mínimo habitual.

## Layout

Doce columnas desde 768 px; una en móvil. Puntos de corte: 640, 768, 1024, 1100 (cabecera completa) y 1700 (crece todo el sistema al 112,5 %). Márgenes `clamp(1.25rem, 4vw, 5rem)`. Base de 8 px.

## Elevation & Depth

Sin sombras. La profundidad sale del cambio de campo, del solape del titular sobre la foto y de contornos de 1 px en los botones flotantes.

## Shapes

Esquinas rectas. La única inclinación permitida es la de la luz: franjas a unos 24–31 grados.

## Components

- **Botón sólido:** rectángulo de 56 px; al pasar, una franja de luz lo cruza. Pulsado: escala 0,98.
- **Enlace:** subrayado de 1 px que se retira al pasar; área táctil de 44 px.
- **Filtros:** texto con subrayado activo y cantidad en superíndice; sin píldoras.
- **Planta interactiva:** zona iluminada y cono de visión enlazados con una lista de estancias.
- **Visor:** `<dialog>` a pantalla completa sobre carbón.

## Do's and Don'ts

### Do:
- **Do** dejar que cada sección tenga una composición distinta.
- **Do** respetar `prefers-reduced-motion`: quedan los fundidos, desaparecen los desplazamientos.
- **Do** señalar todo contenido ficticio junto al propio contenido.

### Don't:
- **Don't** añadir tarjetas, sombras, degradados llamativos ni iconos decorativos.
- **Don't** poner antetítulos en mayúsculas sobre los títulos.
- **Don't** usar una segunda fuente serif ni más acentos que la terracota.
