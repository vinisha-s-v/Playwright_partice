import { test, expect } from '@playwright/test';

test('Select using single letter search', async ({ page }) => {
  await page.goto('https://selenium.qabible.in/jquery-select.php');

  // Open the first Select2 dropdown (single select)
  await page.locator('.select2-selection--single').first().click();

  // Type into the correct search box (disambiguate with nth or filter)
  await page.locator('input.select2-search__field').first().fill('Cal');

  // Wait for and click the matching option
  const option = page.locator('.select2-results__option', { hasText: 'California' });
  await expect(option).toBeVisible();
  await option.click();

  // Verify selection
  const selected = await page.locator('.select2-selection__rendered').first().textContent();
  expect(selected).toBe('California');
});
