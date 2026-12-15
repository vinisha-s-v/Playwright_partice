import { test, expect } from '@playwright/test';

test('Handle multiple modal', async ({ page }) => {
  await page.goto('https://selenium.qabible.in/bootstrap-modal.php');

  // Open first modal
  await page.locator('[data-target="#exampleModalCenter1"]').click();

  // Verify first modal
  await expect(page.locator('#exampleModalCenter1')).toBeVisible();

  // Click button inside first modal
  await page.locator('#exampleModalCenter1')
    .getByRole('button', { name: 'Launch another modal' })
    .click();

  // Verify second modal opened
  await expect(page.locator('#exampleModalCenter2')).toBeVisible();

  // Click Save Changes in second modal
  await page.locator('#exampleModalCenter2')
    .getByRole('button', { name: 'Save changes' })
    .click();

  // Verify second modal closed
  await expect(page.locator('#exampleModalCenter2')).toBeHidden();

  // Close first modal
  await page.locator('#exampleModalCenter1')
    .getByRole('button', { name: 'Close' })
    .click();
});