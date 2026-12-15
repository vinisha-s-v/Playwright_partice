import { test, expect } from "@playwright/test";
import fs from "fs";

test("QR Code download validation", async ({ page }) => {
  await page.goto("https://qrcode-monkey.com/");

  await page.fill("#qrcodeText", "https://playwright.dev/");
  await page.click("#button-create-qr");
  await page.waitForTimeout(3000);

  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.click("#button-download")
  ]);

  const downloadPath = await download.path();
  expect(fs.existsSync(downloadPath!)).toBeTruthy();
});
//it is not null so i save as ts file