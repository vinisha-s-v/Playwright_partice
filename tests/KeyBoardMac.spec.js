import { test } from "@playwright/test";

test("Keyboard actions demo", async ({ page, browserName }) => {

  await page.goto("https://www.saucedemo.com/");

  await page.click("#user-name");
  await page.keyboard.type("standard_user", { delay: 100 });

  const modifier = process.platform === "darwin" ? "Meta" : "Control";

  await page.keyboard.press(`${modifier}+A`);
  await page.keyboard.press(`${modifier}+C`);

  await page.click("#password");
  await page.keyboard.press(`${modifier}+V`);

  await page.keyboard.press("Enter");
});