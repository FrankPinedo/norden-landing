# Product

<!-- impeccable:product-schema 1 -->

> Fuente: el brief del proyecto. Lo marcado como **(supuesto)** se infirió al desarrollar y puede cambiarse.

## Platform

web

## Stack

delegated: HTML estático generado con Vite, CSS propio y módulos ES sin librerías en el navegador. Se eligió porque un alojamiento estático solo sirve estáticos, el contenido debe existir en el HTML (SEO y uso sin JavaScript) y nada en el proyecto justifica un framework.

## Descripción del negocio

NÓRDEN es un estudio **ficticio** de arquitectura y diseño de interiores, especializado en proyectos residenciales y comerciales. La landing es una pieza de portafolio: debe poder entregarse a un cliente real cambiando contenido y número de contacto.

## Users

- Personas que quieren diseñar o remodelar su vivienda. Llegan con una idea vaga, comparan estudios desde el móvil y necesitan saber si el estudio encaja con ellas antes de escribir.
- Propietarios de negocios y empresas que renuevan locales u oficinas. Buscan criterio y un proceso claro.
- Secundario: clientes de plataformas freelance que evalúan la calidad técnica y visual del desarrollo.

Tarea común: entender qué hace el estudio, ver espacios comparables al suyo e iniciar una conversación por WhatsApp.

## Product Purpose

Propuesta de valor: **«Diseñamos espacios que transforman experiencias.»**

Objetivos comerciales, por orden:

1. Iniciar conversaciones de WhatsApp con contexto (servicio o proyecto ya mencionado en el mensaje).
2. Demostrar criterio mediante proyectos conceptuales explicados, no solo fotografiados.
3. Reducir la incertidumbre: proceso, alcance y preguntas frecuentes.

## Positioning

La luz como primer material: cada proyecto empieza por observar por dónde entra el sol. **(supuesto: idea de marca creada para este proyecto a partir del nombre, que remite al norte de un plano.)**

## Arquitectura de información

Inicio · Nosotros · Servicios · Proyectos · Proyecto destacado · Indicadores · Proceso · Testimonios · Preguntas · Contacto · Pie. Navegación principal: Servicios, Proyectos, Nosotros, Contacto y WhatsApp. Página secundaria: aviso legal y créditos.

## Capabilities and Constraints

- WhatsApp (`wa.me`) es el único canal de conversión. Sin formularios, backend, base de datos ni analítica.
- Número y mensajes centralizados en `src/config/site.js`; el número actual es ficticio.
- Filtros de proyectos, visor de imágenes, planta interactiva, acordeón, contadores, menú móvil, volver arriba.
- Publicación prevista en Netlify; la compilación también funciona bajo subcarpeta o dominio propio.
- Idioma: español neutro.

## Brand Commitments

- Nombre: NÓRDEN, siempre con tilde.
- Personalidad: elegante, contemporánea, minimalista, sofisticada, cercana, profesional.
- Dirección pedida: editorial, minimalista, con la fotografía como protagonista. Paleta base: blanco cálido, beige, carbón, gris y terracota. Serif elegante para titulares y sans moderna para el resto.
- Vetado: gradientes exagerados, neón, exceso de tarjetas o contenedores, sombras pesadas, iconos decorativos, aspecto de plantilla.

## Evidence on Hand

- No hay obra construida, clientes, premios ni métricas reales. **No deben inventarse.** Proyectos, cifras y testimonios se rotulan como demostrativos en la propia página.
- Fotografía de Unsplash con autoría en `docs/IMAGENES.md`.

## Product Principles

1. La fotografía demuestra; el texto solo explica lo que la foto no puede.
2. Todo camino termina en una conversación, sin presionar.
3. Lo ficticio se dice donde aparece, no en letra pequeña al final.
4. Cada gesto visual debe venir del oficio: plano, norte, escala, luz.

## Accessibility & Inclusion

WCAG 2.2 AA: contraste, teclado completo, foco visible, `prefers-reduced-motion`, objetivos táctiles de al menos 44 px en controles principales.

## Criterios de aceptación

- Sin desbordamiento horizontal ni superposiciones en 375, 390, 430, 768, 1024, 1440 y 1920 px.
- Sin errores de JavaScript ni enlaces rotos.
- Todos los enlaces de WhatsApp usan el número central y un mensaje codificado y contextual.
- Pruebas de Playwright y axe en verde.
- Contenido y enlaces utilizables con JavaScript desactivado.
