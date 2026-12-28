/**
 * Descarga (si hace falta) y optimiza la fotografía del sitio.
 *
 *   npm run images
 *
 * Lee scripts/images.manifest.json, guarda los originales en images-src/
 * (ignorado por Git: se pueden volver a descargar) y genera variantes
 * AVIF + WebP en public/images/. Las dimensiones quedan en
 * src/data/images.generated.json para que el HTML declare width/height.
 */
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'images-src');
const OUT = path.join(ROOT, 'public', 'images');
const manifest = JSON.parse(await readFile(path.join(ROOT, 'scripts/images.manifest.json'), 'utf8'));

await mkdir(SRC, { recursive: true });
await mkdir(OUT, { recursive: true });

async function original({ slug, photo }) {
  const file = path.join(SRC, `${slug}.jpg`);
  if (!existsSync(file)) {
    const res = await fetch(`https://images.unsplash.com/photo-${photo}?w=2400&q=88&fm=jpg&fit=max`);
    if (!res.ok) throw new Error(`${slug}: Unsplash respondió ${res.status}`);
    await writeFile(file, Buffer.from(await res.arrayBuffer()));
  }
  return file;
}

async function build(entry) {
  const file = await original(entry);
  // «crop» recorta el original (en píxeles) antes de generar variantes.
  // «tone» iguala la colección: `saturation` (1 = original) y `warm` (0.03 = un 3 % más cálida).
  const open = () => {
    let img = entry.crop ? sharp(file).extract(entry.crop) : sharp(file);
    const { saturation = 1, warm = 0 } = entry.tone ?? {};
    if (saturation !== 1) img = img.modulate({ saturation });
    if (warm) img = img.linear([1 + warm, 1 - warm * 0.4, 1 - warm * 1.5], [0, 0, 0]);
    return img;
  };
  const { width, height } = entry.crop ?? (await sharp(file).metadata());
  const widths = entry.widths.filter((w) => w <= width);
  await Promise.all(
    widths.flatMap((w) => {
      const base = path.join(OUT, `${entry.slug}-${w}`);
      const jobs = [];
      if (!existsSync(`${base}.avif`)) jobs.push(open().resize(w).avif({ quality: 52, effort: 4 }).toFile(`${base}.avif`));
      if (!existsSync(`${base}.webp`)) jobs.push(open().resize(w).webp({ quality: 74 }).toFile(`${base}.webp`));
      return jobs;
    }),
  );
  return [entry.slug, { width, height, widths }];
}

const results = [];
const queue = [...manifest];
const workers = Math.max(2, Math.min(4, os.cpus().length - 2));
await Promise.all(
  Array.from({ length: workers }, async () => {
    while (queue.length) results.push(await build(queue.shift()));
  }),
);

const ordered = Object.fromEntries(manifest.map(({ slug }) => results.find(([s]) => s === slug)));
await writeFile(path.join(ROOT, 'src/data/images.generated.json'), `${JSON.stringify(ordered, null, 2)}\n`);
console.log(`${results.length} fotografías optimizadas en public/images/`);
