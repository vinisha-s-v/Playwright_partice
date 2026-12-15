import { test, expect } from "@playwright/test";

test("Mouse Hover & Click on eBay Menu", async ({ page }) => {

  // Open website
  await page.goto("https://www.ebay.com/");

  // Hover on 'Electronics' menu
  const electronics = page.getByRole('link', { name: 'Electronics' });
  await electronics.hover();

  // Click on 'Headphones' inside submenu
  const headphones = page.getByRole('link', { name: /Headphones/i });
  await headphones.click();

  // Assert that Headphones page is opened
  await expect(page).toHaveURL(/Headphones/);

  // Validate page title contains "Headphones"
  await expect(page).toHaveTitle(/Headphones/i);
});
