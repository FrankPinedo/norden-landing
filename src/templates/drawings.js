import { each } from './helpers.js';

/** Zonas pulsables de la planta (coordenadas del viewBox 0 0 380 520). */
const zones = {
  sala: 'M44 44h292v132H44z',
  galeria: 'M44 184h62v212H44z',
  patio: 'M114 184h112v144H114z',
  acceso: 'M44 404h142v72H44z',
};

const names = { sala: [176, 84], galeria: [75, 262], patio: [170, 226], acceso: [92, 430] };

/** Planta de Casa Umbral. Los botones de estancias son el control accesible; el SVG es un atajo visual. */
export const planSvg = (rooms) => `
<svg class="plan" viewBox="0 0 380 520" aria-hidden="true" focusable="false">
  <g class="plan__zones">
    ${each(rooms, (r, i) => `<path d="${zones[r.id]}" data-zone="${r.id}"${i === 0 ? ' class="is-active"' : ''}/>`)}
  </g>
  <g class="plan__fine">
    <path d="M44 38h292M44 42h292"/>
    <path d="M86 36v8M128 36v8M170 36v8M212 36v8M254 36v8M296 36v8"/>
    <path d="M326 60v104M314 60v104M314 60h12M314 164h12"/>
    <path d="M118 184v140M222 184v140M118 184h104M118 324h104" stroke-dasharray="4 4"/>
    <circle cx="194" cy="262" r="20"/><path d="M194 242v40M174 262h40M180 248l28 28M208 248l-28 28"/>
    <path d="M126 300h40v8h-40z"/>
    <path d="M250 194h78v18h-78zM250 262h66v26h-66z"/>
    <path d="M256 330h60v50h-60zM256 344h60"/>
    <path d="M126 346h30v36h-30zM184 350h28v14h-28z"/>
    <path d="M236 418h70v44h-70zM252 418v44"/>
    <path d="M92 196v196" stroke-dasharray="1 5"/>
    <path d="M128 480a36 36 0 0 1-36-36" /><path d="M92 444v36"/>
  </g>
  <g class="plan__walls">
    <path d="M40 36v448h52M128 484h212V36"/>
    <path d="M40 180h30M106 180h124M266 180h74"/>
    <path d="M110 180v30M110 246v82M110 328h120M230 180v24M230 236v92"/>
    <path d="M230 306h110M110 328v72M230 328v20M230 380v20M40 400h22M104 400h86M226 400h114M190 400v32M190 464v20"/>
  </g>
  <g class="plan__names">
    ${each(rooms, (r) => `<text x="${names[r.id][0]}" y="${names[r.id][1]}" data-zone-name="${r.id}"${r.id === 'galeria' ? ` transform="rotate(-90 ${names[r.id].join(' ')})"` : ''}>${r.name}</text>`)}
    <text x="288" y="242" class="is-quiet">Cocina</text>
  </g>
  ${each(rooms, (r, i) => `<g class="plan__cone${i === 0 ? ' is-active' : ''}" data-cone="${r.id}" transform="translate(${r.cone.x} ${r.cone.y}) rotate(${r.cone.r})"><path d="M0 0-22-46a50 50 0 0 1 44 0z"/><circle r="4.500"/></g>`)}
  <g class="plan__north" transform="translate(356 496)"><circle r="13"/><path class="is-solid" d="M0-20-7 8l7-5z"/><path d="M0-20 7 8 0 3z"/></g>
</svg>`;

/** Una misma sección que gana información en cada etapa. */
const layers = [
  '<path pathLength="1" d="M8 132h52l24-10h148"/><circle pathLength="1" cx="196" cy="30" r="11"/><path pathLength="1" class="is-accent" d="M182 38 96 92M188 46l-62 56"/>',
  '<path pathLength="1" class="is-dash" d="M78 122V66l82-24v80M60 132V96h18"/>',
  '<path pathLength="1" class="is-wall" d="M78 122V64l88-26v84M78 92h50"/><path pathLength="1" d="M78 146h88M78 141v10M166 141v10M182 38v84M177 38h10M177 122h10"/>',
  '<path pathLength="1" class="is-accent" d="M166 60l-54 62M166 80l-36 42"/><path pathLength="1" d="M92 92V78h18v14M98 122v-12h26v12M150 122v-18M150 104a4 4 0 1 1 .1 0"/><path pathLength="1" d="M212 122V96M212 100a15 15 0 1 1 .1 0"/>',
];

export const processDrawing = (step) => {
  const show = step === 0 ? [0] : step === 1 ? [0, 1] : step === 2 ? [0, 2] : [0, 2, 3];
  return `<svg class="sketch" viewBox="0 0 240 160" aria-hidden="true" focusable="false">${show
    .map((l) => `<g${l === step ? ' class="is-new"' : ''}>${step === 3 && l === 2 ? layers[2].split('/><path')[0] + '/>' : layers[l]}</g>`)
    .join('')}</svg>`;
};
