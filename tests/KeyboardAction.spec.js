import { test } from "@playwright/test";

test("Keyboard actions demo", async ({ page }) => {

  await page.goto("https://www.saucedemo.com/");

  // Type username slowly
  await page.click("#user-name");
  await page.keyboard.type("standard_user", { delay: 100 });

  // Select all and copy
  await page.keyboard.press("Control+A");
  await page.keyboard.press("Control+C");

  // Paste into password field
  await page.click("#password");
  await page.keyboard.press("Control+V");

  // Press Enter to login
  await page.keyboard.press("Enter");
});
