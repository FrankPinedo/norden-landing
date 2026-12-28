/** Genera public/og.jpg (tarjeta para redes) y public/apple-touch-icon.png: npm run brand */
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { logo } from '../src/templates/helpers.js';

const data = async (file, type) => `data:${type};base64,${(await readFile(new URL(`../public/${file}`, import.meta.url))).toString('base64')}`;
const [serif, sans, photo] = await Promise.all([
  data('fonts/hedvig-letters-serif-400-latin.woff2', 'font/woff2'),
  data('fonts/schibsted-grotesk-latin.woff2', 'font/woff2'),
  data('images/hero-escalera-1080.webp', 'image/webp'),
]);
const css = await readFile(new URL('../src/styles/components.css', import.meta.url), 'utf8');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<!doctype html><style>
  @font-face{font-family:'Hedvig';src:url(${serif})} @font-face{font-family:'Schibsted';src:url(${sans})}
  ${css}
  :root{--serif:'Hedvig';--sans:'Schibsted';--paper:#f7f6f2;--terracotta:#a66b50}
  *{margin:0;box-sizing:border-box}
  body{position:relative;width:1200px;height:630px;overflow:hidden;background:#e9e2d8;color:#20211f;font-family:'Schibsted'}
  i{position:absolute;top:0;height:100%;background:#f7f6f2;transform:skewX(-31deg)}
  img{position:absolute;right:0;top:0;width:450px;height:630px;object-fit:cover}
  .l{position:absolute;left:64px;top:64px} .l .logo{font-size:46px}
  h1{position:absolute;left:64px;bottom:118px;font:400 78px/1.02 'Hedvig';letter-spacing:-.03em}
  p{position:absolute;left:64px;bottom:60px;font-size:25px;color:#5b5a53}
</style><i style="left:150px;width:80px"></i><i style="left:290px;width:210px"></i><i style="left:560px;width:60px"></i>
<img src="${photo}"><div class="l">${logo()}</div><h1>Diseñamos<br>espacios que<br>transforman<br>experiencias.</h1><p>Arquitectura y diseño de interiores</p>`);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(200);
await page.screenshot({ path: 'public/og.jpg', type: 'jpeg', quality: 86 });
await browser.close();
await sharp('public/favicon.svg', { density: 300 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
