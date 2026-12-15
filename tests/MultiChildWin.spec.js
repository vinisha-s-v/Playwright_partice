import { test, expect } from '@playwright/test';

test('Handle multiple child windows', async ({ page, context }) => {

  await page.goto('https://selenium.qabible.in/window-popup.php');

  // Click Follow All
  await page.getByText('Follow All').click();

  // Wait until child windows are opened
  await expect.poll(() => context.pages().length).toBeGreaterThan(1);

  const allPages = context.pages();

  console.log('Total Windows:', allPages.length);

  // Parent Window
  console.log('Parent Title:', await page.title());
  console.log('Parent URL:', page.url());

  // Switch to each child window
  for (const childPage of allPages) {

    if (childPage !== page) {

      await childPage.waitForLoadState();

      await childPage.bringToFront(); //activate the child window

      console.log('----------------------');
      console.log('Child Title:', await childPage.title());
      console.log('Child URL:', childPage.url());
    }
  }

  // Switch back to parent
  await page.bringToFront();

  console.log('----------------------');
  console.log('Back to Parent Window');
  console.log('Parent Title:', await page.title());

  // Close all child windows
  for (const childPage of allPages) {

    if (childPage !== page) {

      console.log('Closing:', await childPage.title());

      await childPage.close();
    }
  }

  // Verify only parent window remains
  await expect.poll(() => context.pages().length).toBe(1);

  console.log('All child windows closed successfully');
});