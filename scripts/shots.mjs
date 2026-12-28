/** Capturas para inspección visual: node scripts/shots.mjs [anchos] [carpeta] [url] */
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const [widths = '390,1440', out = '.impeccable/review', url = 'http://localhost:4173/'] = process.argv.slice(2);
const heights = { 375: 812, 390: 844, 430: 932, 768: 1024, 1024: 768, 1440: 900, 1920: 1080 };
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
await Promise.all(
  widths.split(',').map(Number).map(async (width) => {
    const page = await browser.newPage({ viewport: { width, height: heights[width] ?? 900 }, reducedMotion: 'no-preference' });
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(1900);
    await page.screenshot({ path: `${out}/${width}-0-pantalla.png` });
    // Recorre la página para cargar imágenes diferidas y completar las entradas.
    await page.evaluate(async () => {
      document.documentElement.style.scrollBehavior = 'auto';
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.7) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 130));
      }
      const ready = Promise.all([...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => i.addEventListener('load', r))));
      await Promise.race([ready, new Promise((r) => setTimeout(r, 2500))]); // las diferidas pueden no cargar nunca
    });
    await page.waitForTimeout(1500);
    const ids = await page.$$eval('main > section, footer', (els) => els.map((e) => [e.id || e.classList[0], e.getBoundingClientRect().top + scrollY, e.offsetHeight]));
    await page.evaluate(() => scrollTo(0, 0));
    await page.addStyleTag({ content: '.floating,.header{visibility:hidden}' });
    await page.waitForTimeout(300);
    for (const [name, y, h] of ids) await page.screenshot({ path: `${out}/${width}-${name}.png`, fullPage: true, clip: { x: 0, y, width, height: h } });
    await page.close();
  }),
);
await browser.close();
