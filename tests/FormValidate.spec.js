import { test, expect } from '@playwright/test';

test('Verify validation messages', async ({ page }) => {

  await page.goto('https://selenium.qabible.in/form-submit.php');

  // Leave First Name and City empty

 
  //await page.getByPlaceholder('First Name').fill('Vinisha');

 await page.getByPlaceholder('Username').fill('S');

  await page.getByPlaceholder('State').fill('Tamilnadu');

  await page.getByPlaceholder('Zip').fill('600001');

//   await page.fill('#username', 'ss');

  await page.click('button[type="submit"]');

  await expect(page.getByText('Please enter First name.')).toBeVisible();

  await expect(page.getByText('Please provide a valid city.')).toBeVisible();
});