/** Proyectos CONCEPTUALES: nombres, lugares y superficies son ficticios. */
export const categories = [
  { id: 'todos', label: 'Todos' },
  { id: 'residencial', label: 'Residencial' },
  { id: 'comercial', label: 'Comercial' },
  { id: 'interiorismo', label: 'Interiorismo' },
];

export const projects = [
  {
    id: 'casa-alero',
    name: 'Casa Alero',
    category: 'residencial',
    place: 'Costa de Arrayán',
    text: 'Una celosía de madera filtra el sol de la tarde y deja pasar la brisa.',
    features: ['Celosía de madera', 'Base de piedra', '310 m²'],
    photos: [
      { slug: 'casa-alero-1', alt: 'Casa de dos plantas con volumen superior de madera sobre una base de piedra, rodeada de jardín' },
      { slug: 'casa-alero-2', alt: 'Camino de losas de piedra hacia la entrada, bajo el volumen de madera' },
    ],
  },
  {
    id: 'cocina-veta',
    name: 'Cocina Veta',
    category: 'interiorismo',
    place: 'Barrio Almenar',
    text: 'Una isla larga de piedra y nogal ordena la cocina, el comedor y la conversación.',
    features: ['Isla de piedra y nogal', 'Techo de hormigón visto', '38 m²'],
    photos: [{ slug: 'cocina-veta', alt: 'Cocina abierta con isla de piedra y madera, muebles grises y techo de hormigón visto' }],
  },
  {
    id: 'boutique-lino',
    name: 'Boutique Lino',
    category: 'comercial',
    place: 'Pasaje Ondara',
    text: 'Una tienda casi vacía, para que la ropa sea lo único que habla.',
    features: ['Muros texturados', 'Percheros de acero', '85 m²'],
    photos: [
      { slug: 'boutique-lino-1', alt: 'Tienda minimalista con dos prendas claras colgadas y una esfera de fibra en el suelo' },
      { slug: 'boutique-lino-2', alt: 'Estantes blancos con accesorios, prendas de lino y mesas de madera oscura' },
    ],
  },
  {
    id: 'refugio-cedro',
    name: 'Refugio Cedro',
    category: 'residencial',
    place: 'Valle de Sotar',
    text: 'El techo de madera sale al exterior y convierte la entrada en una estancia más.',
    features: ['Alero de cedro', 'Muro de hormigón', '96 m²'],
    photos: [{ slug: 'refugio-cedro', alt: 'Porche con techo y pared de listones de cedro junto a un muro de hormigón' }],
  },
  {
    id: 'dormitorio-alba',
    name: 'Dormitorio Alba',
    category: 'interiorismo',
    place: 'Barrio Almenar',
    text: 'La cama se orienta al este: la persiana dibuja el despertador en la pared.',
    features: ['Orientación este', 'Lino lavado', '22 m²'],
    photos: [{ slug: 'dormitorio-alba', alt: 'Cama con ropa de lino claro atravesada por franjas de sol de una persiana' }],
  },
  {
    id: 'bano-arcilla',
    name: 'Baño Arcilla',
    category: 'interiorismo',
    place: 'Loma Taray',
    text: 'Travertino de suelo a techo y una claraboya para bañarse con luz de día.',
    features: ['Claraboya', 'Travertino', '9 m²'],
    photos: [
      { slug: 'bano-arcilla-1', alt: 'Lavabo tallado en piedra con grifería negra, espejo curvo y luz cenital' },
      { slug: 'bano-arcilla-2', alt: 'Baño en tonos arena con encimera de piedra, espejo en arco y ducha revestida' },
      { slug: 'bano-arcilla-3', alt: 'Ducha revestida de travertino con grifería oscura y luz rasante' },
    ],
  },
  {
    id: 'sala-calma',
    name: 'Sala Calma',
    category: 'comercial',
    place: 'Puerto Salar',
    text: 'Una casa de té sin barra: bancos perimetrales y una luz que nunca deslumbra.',
    features: ['Banco perimetral', 'Luz tamizada', '120 m²'],
    photos: [{ slug: 'sala-calma', alt: 'Sala amplia y clara con bancos perimetrales, taburetes de madera y cortinas translúcidas' }],
  },
  {
    id: 'oficina-roble',
    name: 'Oficina Roble',
    category: 'comercial',
    place: 'Distrito Vela',
    text: 'Paneles de roble y vidrio separan el ruido sin separar al equipo.',
    features: ['Roble y vidrio', 'Acústica integrada', '140 m²'],
    photos: [
      { slug: 'oficina-roble-1', alt: 'Sala de reuniones con techo y paneles de roble, separada por vidrio de la zona de trabajo' },
      { slug: 'oficina-roble-2', alt: 'Zona de trabajo con mesa ovalada blanca, estantería de roble y luz cálida' },
    ],
  },
  {
    id: 'casa-penasco',
    name: 'Casa Peñasco',
    category: 'residencial',
    place: 'Sierra Umbría',
    text: 'La casa se apoya en la roca sin tocarla: lo que ya estaba allí manda.',
    features: ['Volumen en voladizo', 'Terreno intacto', '265 m²'],
    photos: [{ slug: 'casa-penasco', alt: 'Casa de madera y hormigón en voladizo sobre un terreno de rocas y helechos' }],
  },
];

/** Proyecto destacado. `cone` = cámara en la planta: x, y y giro en grados (0 = norte). */
export const featured = {
  name: 'Casa Umbral',
  place: 'Ladera de Nébora',
  concept:
    'El concepto es un recorrido de la penumbra a la luz. Se entra por un espacio bajo y oscuro, se avanza por una galería de hormigón y, al final, el valle aparece de golpe.',
  layout:
    'Una sola planta alargada, girada hacia el norte. La galería conecta todo; el patio parte la casa en dos y lleva sol a las habitaciones interiores.',
  rooms: [
    {
      id: 'sala',
      name: 'Sala del valle',
      area: '64 m²',
      text: 'El final del recorrido: vidrio de muro a muro y un banco que acompaña toda la estancia.',
      photo: { slug: 'umbral-sala', alt: 'Sala de hormigón visto con ventanal hacia las montañas y banco de madera iluminado por debajo' },
      cone: { x: 190, y: 164, r: 0 },
    },
    {
      id: 'galeria',
      name: 'Galería',
      area: '31 m²',
      text: 'La madera marca el paso; una línea de luz en el suelo acompaña hacia el fondo.',
      photo: { slug: 'umbral-galeria', alt: 'Galería de hormigón con franja de madera oscura en el suelo y ventana alta corrida' },
      cone: { x: 75, y: 384, r: 0 },
    },
    {
      id: 'acceso',
      name: 'Acceso',
      area: '18 m²',
      text: 'Techo bajo y poca luz. La casa no se enseña: se insinúa.',
      photo: { slug: 'umbral-acceso', alt: 'Entrada de hormigón y madera desde la que se intuye el ventanal del fondo' },
      cone: { x: 160, y: 455, r: -45 },
    },
    {
      id: 'patio',
      name: 'Patio',
      area: '26 m²',
      text: 'Un banco, un árbol y silencio. El único lugar sin techo es el centro de la casa.',
      photo: { slug: 'umbral-patio', alt: 'Banco de madera frente a un ventanal que se abre a un jardín interior' },
      cone: { x: 170, y: 312, r: 0 },
    },
  ],
  materials: [
    { name: 'Hormigón visto', use: 'Muros y techo', slug: 'material-hormigon', alt: 'Textura de hormigón gris con poros' },
    { name: 'Madera termotratada', use: 'Suelo y banco', slug: 'material-madera', alt: 'Techo de tablas de madera oscura con luz rasante' },
    { name: 'Travertino', use: 'Baños y umbrales', slug: 'material-travertino', alt: 'Superficie de travertino claro con vetas horizontales' },
  ],
  light: { slug: 'umbral-luz', alt: 'Rectángulo de sol sobre un muro de hormigón encofrado en tablas' },
};
