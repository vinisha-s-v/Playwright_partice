import { test, expect } from '@playwright/test';

test.only('Bootstrap Modal visibility test', async ({ page }) => {
  //Step 1: Open the site
  await page.goto('https://selenium.qabible.in/index.php');

  // Step 2: Navigate to "Alerts and Modals" → "Bootstrap Modal"
  await page.getByRole('link', { name: 'Alerts and Modals' }).click();
  await page.getByRole('link', { name: 'Bootstrap Modal' }).click();

  // Step 3: Click "Launch modal" button
  const modal = page.locator('#exampleModalCenter'); // Modal locator by id
  await page.getByRole('button', { name: 'Launch modal' }).first().click();

  // Step 4: Assert modal is visible
  await expect(modal).toBeVisible();
   // Step 6: Click the "Save changes" button (optional, just to simulate interaction)
  await modal.getByRole('button', { name: 'Save changes' }).click();

  // Step 7: Click the "Close" button (Cancel)
  await modal.getByText('Close').click();

  
  // Step 8: Assert modal is hidden (closed)
  await expect(modal).toBeHidden();
});
test('Pop up Validations', async ({page}) =>{
    await page.goto('https://www.saucedemo.com');
    // await page.goto('https://google.com');
    // await page.goBack();
    // await page.goForward();
    await expect(page.locator(".error-message-container.error")).toBeHidden();
    await page.locator("#login-button").click();
    await expect(page.locator(".error-message-container.error")).toBeVisible(); 
    //await page.pause();
    await page.goto('https://selenium.qabible.in/index.php');  
    const documentLink = page.locator("#alert-modal");
    documentLink.click();
    const modal = page.locator("a[href='javascript-alert.php']");
    await modal.click();
    await page.locator(".btn.btn-warning").click();
    page.on('dialog', dialog => dialog.accept());
    await page.locator(".btn.btn-warning").click();
    page.on('dialog', dialog => dialog.dismiss());
   // await page.pause();
    await page.locator("//a[@id='others']").hover();
  //  await page.pause();
    await page.goto('https://demoqa.com/frames'); 
    const framePage = page.frameLocator("#frame1");
  const frameText=await framePage.locator("#sampleHeading").textContent();
  console.log(frameText)
     expect.soft(frameText).toBe("This is sample page");  // Soft assertion example
    await page.pause();

});         


//session 12:

// test('Screenshot ', async ({page}) =>{

//      await page.goto('https://www.saucedemo.com');
//      await expect(page.locator(".error-message-container.error")).toBeHidden(); 
//     await page.locator("#login-button").click();
//     await page.locator(".error-message-container.error").screenshot({path:'error.png'});
//     await expect(page.locator(".error-message-container.error")).toBeVisible(); 
//     await page.screenshot({path:'error1.png'});
//     await page.pause();
// });



test(' Screenshot', async ({page}) =>{

        await page.goto('https://www.saucedemo.com');
      
            await expect(page.locator(".error-message-container.error")).toBeHidden();
            await page.locator("#login-button").screenshot({path:'screenshot.png'}); //element level screenshot
    await page.locator("#login-button").click();
    await page.screenshot({path:'screenshot1.png'}) //page level screenshot
    await expect(page.locator(".error-message-container.error")).toBeVisible(); 
});
test('Visaual Comparision', async ({page}) =>{

  await page.goto('https://google.com');
  expect(await page.screenshot()).toMatchSnapshot('google.png');
})