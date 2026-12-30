const { test, expect } = require('@playwright/test');

test('tablet vertical: la celula ocupa todo el ancho y el encabezado no se corta', async ({ page }) => {
  await page.setViewportSize({ width: 810, height: 1080 });
  await page.goto('/');
  await page.click('#splashBtn');
  await page.click('text=🎮 Nueva Partida');
  await page.fill('#playerNameInput', 'Anabella');
  await page.click('text=Comenzar ✓');
  await page.locator('.tut-skip').click({ timeout: 4000 }).catch(() => {});
  await page.locator('#levelGrid .level-card:not(.lc-locked)').click();

  await expect
    .poll(() => page.evaluate(() => document.querySelector('.cell-panel').offsetWidth))
    .toBe(810);
  const sobra = await page.evaluate(() => {
    const s = document.querySelector('.gh-stats');
    return s.scrollWidth - s.clientWidth;
  });
  expect(sobra).toBeLessThanOrEqual(1);
});
