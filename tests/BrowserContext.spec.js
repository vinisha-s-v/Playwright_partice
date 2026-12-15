import { test, expect, chromium } from '@playwright/test';

test('Browser + Context basic demo for beginners', async () => {

  // ⭐ Launch browser
  const browser = await chromium.launch({ headless: false });
  console.log("Browser launched!");

  // ⭐ Check browser connection
  console.log("Is Browser Connected? ", browser.isConnected());

  // ⭐ Get browser version
  console.log("Browser Version: ", browser.version());

  // ⭐ Create browser context (like a user profile)
  const context = await browser.newContext();
  console.log("New context created!");

  // ⭐ Create a new page inside context
  const page = await context.newPage();
  console.log("New page created!");

  // ⭐ Go to a sample site
  await page.goto("https://www.google.com");
  console.log("Opened Google home page!");

  // ⭐ Get cookies
  const cookies = await context.cookies();
  console.log("Cookies:", cookies);

  // ⭐ Add cookies
  await context.addCookies([{
    name: "sampleCookie",
    value: "123456",
    url: "https://www.google.com"
  }]);
  console.log("Cookie Added!");

  // ⭐ Check updated cookies
  console.log("Updated Cookies:", await context.cookies());

  // ⭐ Grant permissions (Example: Geolocation)
  await context.grantPermissions(["geolocation"]);
  console.log("Geolocation Permission Granted!");

  // ⭐ Set geolocation
  await context.setGeolocation({ latitude: 19.0760, longitude: 72.8777 });
  console.log("Geolocation Set to Mumbai!");

  // ⭐ Set offline mode
  await context.setOffline(true);
  console.log("Context set to offline mode!");

  // ⭐ Try loading a page in offline mode
  try {
    await page.goto("https://www.google.com");
  } catch (e) {
    console.log("Page could not load due to Offline Mode!");
  }

  // ⭐ Set online mode again
  await context.setOffline(false);

  // ⭐ Add Extra HTTP Headers
  await context.setExtraHTTPHeaders({ "Demo-User": "Vinisha" });
  console.log("Custom Headers Added!");

  // ⭐ Clear Permissions
  await context.clearPermissions();
  console.log("Permissions cleared!");

  // ⭐ Clear Cookies
  await context.clearCookies();
  console.log("Cookies cleared!");

  // ⭐ View all pages in current context
  console.log("Total Pages:", context.pages().length);

  // ⭐ Close context
  await context.close();
  console.log("Context closed!");

  // ⭐ Get all open contexts
  console.log("Remaining contexts: ", browser.contexts().length);

  // ⭐ Close browser
  await browser.close();
  console.log("Browser closed!");
});
