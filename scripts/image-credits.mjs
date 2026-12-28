/** Regenera docs/IMAGENES.md a partir del manifiesto: npm run credits */
import { readFile, writeFile } from 'node:fs/promises';

const read = async (p) => JSON.parse(await readFile(p, 'utf8'));
const manifest = await read('scripts/images.manifest.json');
const generated = await read('src/data/images.generated.json');
const rows = manifest
  .filter((m) => generated[m.slug])
  .map((m) => `| \`${m.slug}\` | [${m.author}](https://unsplash.com/@${m.user}) | [${m.id}](https://unsplash.com/photos/${m.id}) | ${[m.crop && 'Recorte', m.tone && 'Color'].filter(Boolean).join(' y ') || 'Ninguna'} |`);

await writeFile(
  'docs/IMAGENES.md',
  `# Imágenes: fuentes y licencias

> Generado con \`npm run credits\` desde \`scripts/images.manifest.json\`. No editar a mano.

Las ${rows.length} fotografías proceden de Unsplash y se usan bajo la [Licencia de Unsplash](https://unsplash.com/es/licencia): uso comercial permitido, sin permiso previo y sin atribución obligatoria (aquí se atribuye igualmente). Se evitaron las fotos de Unsplash+, que tienen otra licencia. No se descargó ninguna imagen de Pinterest.

Límites que conviene recordar:

- La licencia no permite vender las fotos sin una modificación significativa ni crear con ellas un servicio que compita con Unsplash.
- La licencia de la foto no cubre marcas, obras o edificios reconocibles que aparezcan en ella. Se descartaron los edificios famosos.
- Los proyectos de NÓRDEN son conceptuales. Las fotos ilustran una idea y no muestran obras del estudio. Al adaptar la web a un cliente real hay que sustituirlas por sus propias fotos.

Cada foto se sirve en AVIF y WebP, en varios anchos, desde \`public/images/\`. Los originales quedan en \`images-src/\`, fuera del repositorio. «Color» indica un ajuste suave de saturación o temperatura para igualar la colección; no se añade ni se quita nada de la escena.

| Archivo | Autor | Foto | Edición propia |
|---|---|---|---|
${rows.join('\n')}

La imagen \`og.jpg\` combina \`hero-escalera\` con la identidad de la marca (\`npm run brand\`). El logotipo, la planta y los croquis son dibujos SVG originales de este proyecto.
`,
);
