import { test, expect } from "@playwright/test";

test("Obsqura Zone Range Slider Demo", async ({ page }) => {
  await page.goto("https://selenium.qabible.in/range-sliders.php");

  // Slider element
  const slider1 = page.locator("input.form-control-range");  // first slider
 await slider1.waitFor({ state: "visible" });
  // Get initial value
  const initialValue = await slider1.evaluate(el => el.value);
  console.log("Initial value:", initialValue);

  // Move slider by 100px right (drag)
  const box = await slider1.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + 100, box.y + box.height / 2);
  await page.mouse.up();

  // Check new value
  const movedValue = await slider1.evaluate(el => el.value);
  console.log("After move:", movedValue);

  // Assertion
  expect(Number(movedValue)).not.toBe(Number(initialValue));
});
