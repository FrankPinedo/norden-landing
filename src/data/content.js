import { MESSAGES } from '../config/site.js';
import { projects } from './projects.js';

export const nav = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' },
];

export const differentiators = [
  {
    title: 'Primero, el recorrido del sol',
    text: 'Medimos la orientación y la luz del lugar antes de proponer una distribución.',
  },
  {
    title: 'Un mismo equipo, de la planta al tirador',
    text: 'La casa y sus muebles se dibujan a la vez: los enchufes caen donde van las lámparas.',
  },
  {
    title: 'Materiales que envejecen bien',
    text: 'Piedra, madera, cal y hormigón: pocos, y que se reparen sin sustituirse.',
  },
];

export const services = [
  {
    id: 'arquitectura-residencial',
    name: 'Arquitectura residencial',
    image: 'servicio-residencial',
    alt: 'Casa con cubiertas de madera oscura detrás de un muro de hormigón claro, con árboles jóvenes y una escalera exterior',
    text: 'Casas pensadas desde el terreno, la orientación y la manera en que vas a vivirlas.',
    details: ['Estudio del terreno y del sol', 'Anteproyecto y proyecto', 'Acompañamiento en obra'],
    cta: 'Consultar por una vivienda',
    message: MESSAGES.arquitectura,
    sizes: '(min-width: 768px) 56vw, 100vw',
  },
  {
    id: 'diseno-de-interiores',
    name: 'Diseño de interiores',
    image: 'servicio-interiores',
    alt: 'Comedor con pared de madera oscura, mesa negra, sillas tapizadas y lámpara de esferas blancas',
    text: 'Distribución, iluminación y mobiliario para que cada estancia tenga sentido propio.',
    details: ['Distribución y mobiliario', 'Plan de iluminación', 'Selección de materiales'],
    cta: 'Consultar por interiores',
    message: MESSAGES.interiores,
    sizes: '(min-width: 768px) 38vw, 100vw',
  },
  {
    id: 'espacios-comerciales',
    name: 'Diseño de espacios comerciales',
    image: 'servicio-comercial',
    alt: 'Tienda luminosa con cerramiento de vidrio translúcido y un gran arco de hormigón',
    text: 'Locales, oficinas y restaurantes ordenados por cómo entra, espera y compra tu cliente.',
    details: ['Recorrido del cliente', 'Identidad en el espacio', 'Planificación de apertura'],
    cta: 'Consultar por mi negocio',
    message: MESSAGES.comercial,
    sizes: '(min-width: 768px) 38vw, 100vw',
  },
  {
    id: 'remodelacion',
    name: 'Remodelación y renovación',
    image: 'servicio-remodelacion',
    alt: 'Salón reformado visto a través de un arco conservado, con puerta antigua de vidrio y suelo de roble',
    text: 'Conservamos lo que vale de tu casa, como un arco o una puerta, y resolvemos lo que estorba.',
    details: ['Diagnóstico del espacio', 'Obra por etapas', 'Control de presupuesto'],
    cta: 'Consultar por una remodelación',
    message: MESSAGES.remodelacion,
    sizes: '(min-width: 768px) 46vw, 100vw',
  },
];

/** Las cifras se calculan con los datos de la galería: no pueden contradecirla. */
export const stats = [
  { value: projects.length, label: 'proyectos conceptuales', note: 'los de la galería; Casa Umbral se presenta aparte' },
  { value: projects.reduce((sum, p) => sum + p.area, 0), label: 'metros cuadrados', note: 'la suma de esos proyectos, sobre plano' },
  { value: services.length, label: 'servicios', note: 'de la casa nueva a la remodelación' },
];

export const process = [
  {
    title: 'Conversación y descubrimiento',
    text: 'Nos cuentas cómo vives o trabajas. Visitamos el lugar y anotamos por dónde entra el sol.',
    result: 'Resultado: un encargo claro.',
  },
  {
    title: 'Conceptualización',
    text: 'Probamos volúmenes y recorridos hasta encontrar una idea que ordene todo lo demás.',
    result: 'Resultado: una propuesta y su maqueta.',
  },
  {
    title: 'Diseño y planificación',
    text: 'Definimos planos, materiales, plazos y presupuesto antes de mover un solo ladrillo.',
    result: 'Resultado: un proyecto listo para construir.',
  },
  {
    title: 'Desarrollo y entrega',
    text: 'Seguimos la obra de cerca y cuidamos los detalles hasta que el espacio es tuyo.',
    result: 'Resultado: un lugar que ya puedes habitar.',
  },
];

export const testimonials = [
  {
    quote: 'Pedimos una casa más grande y nos devolvieron una casa con mejor luz. Era lo que necesitábamos.',
    who: 'Personaje de ejemplo',
    context: 'Vivienda familiar',
  },
  {
    quote: 'La gente entra, baja la voz y se queda más tiempo. Eso no lo hace un cartel.',
    who: 'Personaje de ejemplo',
    context: 'Local comercial',
  },
  {
    quote: 'Siempre supimos qué venía después, cuánto costaba y por qué.',
    who: 'Personaje de ejemplo',
    context: 'Remodelación por etapas',
  },
];

export const faqs = [
  {
    q: '¿Qué servicios ofrece NÓRDEN?',
    a: 'Arquitectura residencial, diseño de interiores, diseño de espacios comerciales y remodelación. Puedes contratar uno solo o el recorrido completo, desde el primer boceto hasta la entrega.',
  },
  {
    q: '¿Cómo comienza un proyecto?',
    a: 'Con una conversación. Nos cuentas qué espacio tienes, qué no funciona y qué te gustaría que pasara ahí. Si encajamos, acordamos una visita y preparamos una propuesta de trabajo.',
  },
  {
    q: '¿Realizan proyectos residenciales y comerciales?',
    a: 'Sí. Trabajamos en viviendas nuevas y existentes, locales, oficinas y restaurantes. El método es el mismo; cambia quién usa el espacio y a qué horas.',
  },
  {
    q: '¿Puedo solicitar una asesoría?',
    a: 'Sí. Si solo necesitas criterio para una decisión concreta, como una distribución, un material o la iluminación, escríbenos por WhatsApp y te proponemos una asesoría puntual.',
  },
  {
    q: '¿Cómo puedo solicitar una cotización?',
    a: 'Escríbenos por WhatsApp con el tipo de espacio, los metros aproximados, la ciudad y, si puedes, un par de fotos. Con eso preparamos una primera estimación.',
    link: { label: 'Pedir una cotización', message: MESSAGES.cotizacion },
  },
];
