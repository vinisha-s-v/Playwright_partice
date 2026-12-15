import { test, expect } from '@playwright/test';

test.use({
    storageState: './utils/cookieData.json'
});
test('Skip login', async ({ page }) => {
  // Test implementation here

  await page.goto('https://www.saucedemo.com/inventory.html');
  await page.waitForTimeout(5000)
});