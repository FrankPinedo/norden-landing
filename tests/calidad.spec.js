import AxeBuilder from '@axe-core/playwright';
import { test, expect, isMobile } from './base.js';

const WIDTHS = [[375, 812], [390, 844], [430, 932], [768, 1024], [1024, 768], [1440, 900], [1920, 1080]];

const scrollThrough = (page) =>
  page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.7) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
  });

for (const [width, height] of WIDTHS) {
  test(`${width}px: sin desbordes, solapes ni imágenes rotas`, async ({ page }, info) => {
    test.skip(isMobile(info), 'Los anchos se fijan aquí');
    await page.setViewportSize({ width, height });
    await page.goto('./');
    // Hero: titular y foto no se pisan, y la oferta y los botones caben en la primera pantalla
    const hero = await page.evaluate(() => {
      const box = (s) => document.querySelector(s).getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(document.querySelector('.hero__title'));
      const t = range.getBoundingClientRect();
      const p = box('.hero__photo');
      return { pisa: t.right > p.left && t.left < p.right && t.bottom > p.top && t.top < p.bottom, bajoCabecera: t.top < box('.header__bar').bottom, botonesFuera: box('.hero__actions').bottom > innerHeight, fotoVisible: p.top < innerHeight * 0.75 && p.height > 200 };
    });
    expect(hero).toEqual({ pisa: false, bajoCabecera: false, botonesFuera: false, fotoVisible: true });
    // La foto del Hero acaba con su sección; en móvil y tableta las fotos de las tarjetas van centradas
    const alineacion = await page.evaluate(() => {
      const r = (e) => e.getBoundingClientRect();
      const w = document.documentElement.clientWidth;
      const photos = innerWidth < 640 ? '.hero__photo, .about__photo, .service__photo, .project__photo, .featured__exterior, .process__photo' : '#nada';
      return {
        pieHero: Math.round(r(document.querySelector('.hero__photo')).bottom - r(document.querySelector('.hero')).bottom),
        descentradas: [...document.querySelectorAll(photos)].filter((e) => e.checkVisibility() && Math.abs(r(e).left - (w - r(e).right)) > 1).map((e) => e.className),
      };
    });
    expect(alineacion).toEqual({ pieHero: 0, descentradas: [] });
    await scrollThrough(page);
    // Todas las fotos visibles cargan y ninguna entrada se queda a medias
    await expect.poll(() => page.$$eval('main img', (is) => is.filter((i) => i.checkVisibility() && i.getClientRects().length && !(i.complete && i.naturalWidth)).map((i) => i.alt || i.src))).toEqual([]);
    await expect(page.locator('[data-reveal]:not(.is-in)')).toHaveCount(0);

    const report = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const texts = [...document.querySelectorAll('main :is(h1,h2,h3,p,li,dt,dd,button,summary), footer :is(p,a)')].filter((e) => e.checkVisibility() && !e.closest('.sr-only, [aria-hidden=true]') && e.getClientRects().length);
      // Las cifras gigantes se excluyen: su caja de línea es mayor que el dibujo de los números.
      const boxes = [...document.querySelectorAll('main :is(h1,h2,h3,p,dt,dd)')].filter((e) => texts.includes(e) && !e.matches('.stats__value')).map((e) => {
        const range = document.createRange();
        range.selectNodeContents(e);
        const hidden = e.querySelector('.sr-only');
        if (hidden && e.contains(hidden)) range.setEndBefore(hidden); // el texto solo para lectores no ocupa sitio
        return { t: e.textContent.trim().slice(0, 30), e, r: range.getBoundingClientRect() };
      });
      const overlaps = [];
      boxes.forEach((a, i) => boxes.slice(i + 1).forEach((b) => {
        if (a.e.contains(b.e) || b.e.contains(a.e)) return;
        const x = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
        const y = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
        if (x > 2 && y > 6) overlaps.push(`${a.t} ✕ ${b.t}`);
      }));
      return {
        scroll: document.documentElement.scrollWidth - w,
        body: document.body.scrollWidth - w,
        outside: texts.filter((e) => { const r = e.getBoundingClientRect(); return r.left < -1 || r.right > w + 1; }).map((e) => e.textContent.trim().slice(0, 40)),
        overlaps,
      };
    });
    expect(report).toEqual({ scroll: 0, body: 0, outside: [], overlaps: [] });
  });
}

test('axe: sin infracciones WCAG 2.2 AA en página, menú y galería', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  const scan = async () => {
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    return violations.map((v) => `${v.id}: ${v.nodes.slice(0, 4).map((n) => n.target).join(' | ')}`);
  };
  expect.soft(await scan()).toEqual([]);
  await page.locator('[data-open]').first().click();
  expect.soft(await scan()).toEqual([]);
  await page.keyboard.press('Escape');
  if (isMobile(info)) {
    await page.locator('[data-burger]').click();
    await page.waitForTimeout(400);
    expect.soft(await scan()).toEqual([]);
  }
  await page.goto('./legal.html');
  expect.soft(await scan()).toEqual([]);
});

test('movimiento reducido: todo visible y sin animaciones de entrada', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  const hidden = await page.$$eval('[data-reveal]', (els) => els.filter((e) => getComputedStyle(e).opacity !== '1').length);
  expect(hidden).toBe(0);
  expect(await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length)).toBe(0);
  await page.locator('[data-filter="residencial"]').click();
  await expect(page.locator('.project:visible')).toHaveCount(3);
});

test('sin JavaScript el contenido y WhatsApp siguen disponibles', async ({ browser, baseURL }, info) => {
  const context = await browser.newContext({ ...info.project.use, javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('.project:visible')).toHaveCount(9);
  await expect(page.locator('#contacto a[href*="wa.me"]')).toBeVisible();
  await expect(page.locator('#about-title')).toHaveCSS('opacity', '1');
  await context.close();
});

test('la página no salta al cargar (CLS)', async ({ page }) => {
  await page.addInitScript(() => {
    window.cls = 0;
    new PerformanceObserver((l) => l.getEntries().forEach((e) => !e.hadRecentInput && (window.cls += e.value))).observe({ type: 'layout-shift', buffered: true });
  });
  await page.goto('./');
  await scrollThrough(page);
  expect(await page.evaluate(() => window.cls)).toBeLessThan(0.05);
});

test('SEO: metadatos, jerarquía de títulos, recursos y datos estructurados', async ({ page, request }) => {
  await page.goto('./');
  await expect(page).toHaveTitle(/NÓRDEN/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('h1')).toHaveCount(1);
  const meta = (s) => page.locator(s).getAttribute('content');
  expect((await meta('meta[name=description]')).length).toBeLessThanOrEqual(160);
  expect(await meta('meta[property="og:title"]')).toBeTruthy();
  for (const path of ['og.jpg', 'favicon.svg', 'apple-touch-icon.png', 'robots.txt']) expect((await request.get(`./${path}`)).status(), path).toBe(200);
  expect(JSON.parse(await page.locator('script[type="application/ld+json"]').textContent()).description).toContain('ficticio');
  const levels = await page.$$eval('main :is(h1,h2,h3)', (hs) => hs.map((h) => +h.tagName[1]));
  levels.forEach((l, i) => i && expect(l - levels[i - 1]).toBeLessThanOrEqual(1));
  expect(await page.$$eval('main img', (is) => is.filter((i) => !i.hasAttribute('alt') || !i.getAttribute('width')).length)).toBe(0);
});
