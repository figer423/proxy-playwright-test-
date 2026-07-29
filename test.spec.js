import { test, expect } from '@playwright/test';

test('Cargar acortador con proxy', async ({ page }) => {
  console.log('🌐 Cargando: https://linknext.io/eUsXDg');
  const response = await page.goto('https://linknext.io/eUsXDg');
  console.log('✅ Código:', response.status());
  await expect(response).toBeOK();
});
