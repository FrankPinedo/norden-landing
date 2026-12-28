import { test, expect, isMobile } from './base.js';

test.beforeEach(({ page }) => page.goto('./'));

test('la navegación principal lleva a cada sección', async ({ page }, info) => {
  test.skip(isMobile(info), 'En móvil se cubre con el menú');
  for (const [name, id] of [['Servicios', 'servicios'], ['Proyectos', 'proyectos'], ['Nosotros', 'nosotros'], ['Contacto', 'contacto']]) {
    await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name }).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
});

test('menú móvil: abre, bloquea el desplazamiento, cierra con Escape y al elegir', async ({ page }, info) => {
  test.skip(!isMobile(info), 'Solo móvil');
  const burger = page.locator('[data-burger]');
  const menu = page.locator('#menu');
  await expect(menu).toBeHidden();

  await burger.click();
  await expect(burger).toHaveAttribute('aria-expanded', 'true');
  await expect(menu).toBeVisible();
  await expect(page.locator('html')).toHaveCSS('overflow', 'hidden');
  await expect(page.locator('main')).toHaveAttribute('inert', '');

  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(burger).toBeFocused();

  await burger.click();
  await menu.getByRole('link', { name: 'Proyectos' }).click();
  await expect(menu).toBeHidden();
  await expect(page.locator('html')).not.toHaveCSS('overflow', 'hidden');
  await expect(page.locator('#proyectos')).toBeInViewport();
});

test('todos los enlaces internos tienen destino', async ({ page }) => {
  const missing = await page.$$eval('a[href^="#"]', (as) => as.map((a) => a.getAttribute('href')).filter((h) => h === '#' || !document.querySelector(h)));
  expect(missing).toEqual([]);

  const legal = await page.$$eval('a[href^="legal.html"]', (as) => as.map((a) => a.getAttribute('href')));
  expect(legal).toHaveLength(3);
  for (const href of legal) {
    await page.goto(`./${href}`);
    await expect(page.locator(`#${href.split('#')[1]}`)).toBeVisible();
  }
  await page.getByRole('link', { name: 'Volver al inicio' }).last().click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Diseñamos espacios');
});

test('el botón «volver arriba» aparece al bajar y regresa al inicio', async ({ page }) => {
  const top = page.locator('[data-top]');
  await expect(top).toBeHidden();
  await page.locator('#contacto').scrollIntoViewIfNeeded();
  await top.click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test('ningún título queda bajo la cabecera al llegar por un enlace', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const hidden = await page.evaluate(async () => {
    const out = [];
    for (const id of new Set([...document.querySelectorAll('a[href^="#"]')].map((a) => a.hash))) {
      location.hash = '';
      location.hash = id;
      await new Promise((r) => setTimeout(r, 80));
      const title = document.querySelector(`${id} :is(h1,h2,h3)`);
      if (title && title.getBoundingClientRect().top < document.querySelector('.header__bar').getBoundingClientRect().bottom) out.push(id);
    }
    return out;
  });
  expect(hidden).toEqual([]);
});

test('botones flotantes: en móvil nunca hay más de uno', async ({ page }, info) => {
  test.skip(!isMobile(info), 'Solo móvil');
  for (const id of ['#inicio', '#servicios', '#casa-umbral', '#contacto', '.footer']) {
    await page.locator(id).evaluate((e) => e.scrollIntoView({ behavior: 'instant' }));
    await page.waitForTimeout(450);
    const shown = await page.locator('.floating a').evaluateAll((as) => as.filter((a) => a.checkVisibility({ visibilityProperty: true })).length);
    expect(shown, id).toBe(id === '#inicio' ? 0 : 1);
  }
});

test('enlaces y botones móviles miden al menos 44 px de alto', async ({ page }, info) => {
  test.skip(!isMobile(info), 'Solo móvil');
  const small = await page.$$eval('main :is(a,button,summary), .footer a, .floating a, .header__bar :is(a,button)', (els) =>
    els.filter((e) => e.checkVisibility() && e.getClientRects().length && !e.closest('.project') && e.getBoundingClientRect().height < 43.5).map((e) => `${e.textContent.trim().slice(0, 25)} ${e.getBoundingClientRect().height}`));
  expect(small).toEqual([]);
});

test('el enlace «Saltar al contenido» es la primera parada del teclado', async ({ page }) => {
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await expect(page.locator('.skip')).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});
