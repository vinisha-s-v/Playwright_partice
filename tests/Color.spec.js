import { test, expect } from "@playwright/test";

test("Validate color, font and position", async ({ page }) => {

  await page.goto("https://www.selenium.dev/");

  const element = page.locator('h1');

  // Validate color
//   const color = await element.evaluate(el => getComputedStyle(el).color);
//   console.log("Color:", color);
  await expect(element).toHaveCSS("color","rgb(255, 255, 255)");

  // Validate font family
  const font = await element.evaluate(el => getComputedStyle(el).fontFamily);
  console.log("Font:", font);
  expect(font).toContain("Encode Sans");

  // Validate position (x, y)
  const box = await element.boundingBox();
  console.log("X:", box?.x, "Y:", box?.y);
  expect(box?.x).toBeGreaterThan(0);
  expect(box?.y).toBeGreaterThan(0);
});
