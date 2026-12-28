import { test, expect } from './base.js';
import { MESSAGES, WHATSAPP_NUMBER } from '../src/config/site.js';

test('todos los enlaces de WhatsApp son válidos y seguros', async ({ page }) => {
  await page.goto('./');
  const links = await page.$$eval('a[href*="wa.me"]', (as) => as.map((a) => ({ href: a.href, target: a.target, rel: a.rel })));
  expect(links.length).toBeGreaterThan(15);
  for (const { href, target, rel } of links) {
    const url = new URL(href);
    expect(url.origin + url.pathname).toBe(`https://wa.me/${WHATSAPP_NUMBER}`);
    expect(url.searchParams.get('text')).toMatch(/^Hola, NÓRDEN\. .{10,}/);
    expect(href).not.toMatch(/[ «»ó]/); // codificado
    expect(target).toBe('_blank');
    expect(rel).toBe('noopener noreferrer');
  }
});

test('cada servicio y sección envía su mensaje propio', async ({ page }) => {
  await page.goto('./');
  const text = (selector) => page.locator(`${selector} a[href*="wa.me"]`).first().evaluate((a) => new URL(a.href).searchParams.get('text'));
  const services = await page.$$eval('.service', (els) => els.map((e) => new URL(e.querySelector('a[href*="wa.me"]').href).searchParams.get('text')));
  expect(services).toEqual([MESSAGES.arquitectura, MESSAGES.interiores, MESSAGES.comercial, MESSAGES.remodelacion]);
  expect(await text('.hero')).toBe(MESSAGES.general);
  expect(await text('#contacto')).toBe(MESSAGES.general);
  expect(await text('.floating')).toBe(MESSAGES.general);
  expect(await text('#casa-umbral')).toBe(MESSAGES.proyecto('Casa Umbral'));
  expect(await text('[data-project="casa-alero"]')).toBe(MESSAGES.proyecto('Casa Alero'));
});

test('el botón abre WhatsApp en una pestaña nueva', async ({ page, context }) => {
  await context.route('https://wa.me/**', (r) => r.fulfill({ body: 'ok' }));
  await page.goto('./');
  const [popup] = await Promise.all([context.waitForEvent('page'), page.locator('.hero a[href*="wa.me"]').click()]);
  await popup.waitForURL(/wa\.me/);
  expect(popup.url()).toContain(WHATSAPP_NUMBER);
});

test('no hay formularios', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('form, input, textarea, select')).toHaveCount(0);
});
