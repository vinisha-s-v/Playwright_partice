import { test, expect } from "@playwright/test";

test("Drag & Drop on Obsquera Demo", async ({ page }) => {
  // Open website
  await page.goto("https://code.obsqurazone.com/drag-drop");

  // Drag element nº1 to drop target
 const source = page.locator("span:has-text('Draggable n°1')");
  const target = page.locator("#mydropzone");


  await source.dragTo(target);

  // Assertion: Check if item moved into drop area
  const droppedText = await target.textContent();
  expect(droppedText).toContain("Draggable n°1");
});
