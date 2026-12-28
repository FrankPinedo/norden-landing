import { test, expect, isMobile } from './base.js';

test.beforeEach(({ page }) => page.goto('./'));
const visibleCards = (page) => page.locator('.project:visible');

test('los filtros muestran solo la categoría elegida', async ({ page }) => {
  for (const [label, id] of [['Residencial', 'residencial'], ['Comercial', 'comercial'], ['Interiorismo', 'interiorismo']]) {
    const button = page.locator(`[data-filter="${id}"]`);
    await expect(button).toContainText(label);
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(visibleCards(page)).toHaveCount(3);
    await expect(page.locator(`.project:visible:not([data-category="${id}"])`)).toHaveCount(0);
    await expect(page.locator('[data-filter-status]')).toHaveText('3 proyectos a la vista');
  }
});

test('en móvil la galería empieza corta y se despliega', async ({ page }, info) => {
  test.skip(!isMobile(info), 'Solo móvil');
  await expect(visibleCards(page)).toHaveCount(4);
  await page.locator('[data-more]').click();
  await expect(visibleCards(page)).toHaveCount(9);
  await expect(page.locator('[data-more]')).toBeHidden();
  await expect(page.locator('.project [data-open]').nth(4)).toBeFocused();
});

test('galería: abre, navega, respeta el filtro y cierra', async ({ page }) => {
  const dialog = page.locator('dialog');
  const count = page.locator('[data-lightbox-count]');
  const title = page.locator('[data-lightbox-title]');
  await page.locator('[data-filter="comercial"]').click();
  const trigger = page.locator('.project:visible [data-open]').first();
  const name = await page.locator('.project:visible [data-open]').first().evaluate((b) => b.firstChild.textContent);
  await trigger.click();
  await expect(dialog).toBeVisible();
  await expect(page.locator('[data-lightbox-next]')).toBeFocused();
  await expect(title).toHaveText(name);
  await expect(count).toHaveText(/^1 \/ \d+$/);
  await expect.poll(() => dialog.locator('img').evaluate((i) => i.complete && i.naturalWidth)).toBeGreaterThan(0);
  expect(await dialog.locator('img').getAttribute('alt')).toBeTruthy();

  await page.locator('[data-lightbox-next]').click();
  await expect(count).toHaveText(/^2 \//);
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft'); // da la vuelta
  const total = (await count.textContent()).split(' / ');
  expect(total[0]).toBe(total[1]);

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(page.locator('html')).not.toHaveCSS('overflow', 'hidden');

  await trigger.click();
  await page.locator('[data-lightbox-close]').click();
  await expect(dialog).toBeHidden();

  await trigger.click();
  // Un punto del escenario fuera de la fotografía
  const p = await page.evaluate(() => {
    const s = document.querySelector('[data-lightbox-stage]').getBoundingClientRect();
    for (let y = s.top + 3; y < s.bottom; y += 6)
      for (let x = s.left + 3; x < s.right; x += 6) {
        const el = document.elementFromPoint(x, y);
        if (el?.closest('[data-lightbox-stage]') && el.tagName !== 'IMG') return { x, y };
      }
  });
  expect(p, 'debe existir zona exterior donde pulsar').toBeTruthy();
  await page.mouse.click(p.x, p.y);
  await expect(dialog).toBeHidden();
});

test('toda la tarjeta abre el proyecto, también al pulsar la fotografía', async ({ page }) => {
  const card = page.locator('[data-project="casa-prisma"]');
  await card.locator('.project__photo').scrollIntoViewIfNeeded();
  const box = await card.locator('.project__photo').boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + Math.min(box.height / 2, 120));
  await expect(page.locator('[data-lightbox-title]')).toHaveText('Casa Prisma');
  const text = await page.locator('[data-lightbox-wa]').evaluate((a) => new URL(a.href).searchParams.get('text'));
  expect(text).toContain('Casa Prisma');
});

test('las cifras coinciden con la galería', async ({ page }) => {
  const values = await page.$$eval('[data-count]', (els) => els.map((e) => +e.dataset.count));
  const areas = await page.$$eval('.project .project__features', (uls) => uls.map((u) => parseInt(u.lastElementChild.textContent, 10)));
  expect(values).toEqual([await page.locator('.project').count(), areas.reduce((a, b) => a + b, 0), await page.locator('.service').count()]);
});

test('la planta de Casa Umbral cambia la estancia', async ({ page }) => {
  await page.locator('[data-room="patio"]').click();
  await expect(page.locator('[data-room="patio"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-room-photo="patio"]')).toHaveClass(/is-active/);
  await expect(page.locator('[data-room-text]:visible')).toHaveCount(1);
  await expect(page.locator('[data-room-text="patio"]')).toBeVisible();
});

test('acordeón: una respuesta abierta cada vez, también con teclado', async ({ page }) => {
  const items = page.locator('.faq details');
  await expect(items).toHaveCount(5);
  await items.nth(2).locator('summary').click();
  await expect(items.nth(2)).toHaveAttribute('open', '');
  await expect(items.nth(0)).not.toHaveAttribute('open', '');
  await items.nth(3).locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(items.nth(3)).toHaveAttribute('open', '');
  await expect(page.locator('.faq details[open]')).toHaveCount(1);
});

test('los contadores terminan en su valor', async ({ page }) => {
  await page.locator('[data-counters]').scrollIntoViewIfNeeded();
  for (const el of await page.locator('[data-count]').all()) await expect(el).toHaveText(await el.getAttribute('data-count'));
});
