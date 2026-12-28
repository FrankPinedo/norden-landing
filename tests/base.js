import { test as base, expect } from '@playwright/test';

/** Toda prueba falla si la página lanza errores, pierde recursos o contacta con terceros. */
export const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const problems = [];
    page.on('pageerror', (e) => problems.push(`Error de JS: ${e.message}`));
    page.on('console', (m) => m.type() === 'error' && problems.push(`Consola: ${m.text()}`));
    page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
    page.on('request', (r) => {
      if (!r.url().startsWith(baseURL) && !/^(data|blob):/.test(r.url())) problems.push(`Petición externa: ${r.url()}`);
    });
    await use(page);
    expect(problems).toEqual([]);
  },
});
export { expect };
export const isMobile = (info) => info.project.name === 'movil';
