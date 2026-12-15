// clickActions.spec.js
import { test, expect } from "@playwright/test";

test("Click Actions Demo", async ({ page }) => {

  // Open demo page
  await page.goto("https://demoqa.com/buttons");

  // ========== 1. Single Click ==========
  await page.getByText("Click Me").click();
  await expect(page.getByText("You have done a dynamic click")).toBeVisible();

  // ========== 2. Double Click ==========
  await page.getByRole("button", { name: "Double Click Me" }).dblclick();
  await expect(page.getByText("You have done a double click")).toBeVisible();

  // ========== 3. Right Click (Context Click) ==========
  await page.getByRole("button", { name: "Right Click Me" }).click({ button: "right" });
  await expect(page.getByText("You have done a right click")).toBeVisible();

  // ========== 4. Hover ==========
  const hoverBtn = page.locator("button:has-text('Click Me')");
  await hoverBtn.hover(); // Just hover (no validation here), visible change

  // ========== 5. Multiple Clicks ==========
  // Click 3 times
  const multipleClickBtn = page.getByText("Click Me");
  for (let i = 0; i < 3; i++) {
    await multipleClickBtn.click();
  }

  console.log("Successfully performed all click actions!");
});
