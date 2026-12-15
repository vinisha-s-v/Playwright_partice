//const {test} = require("@playwright/test");
import {test } from "@playwright/test";


test("Child window handling test", async ({browser}) => {
    const context= await browser.newContext();
    const page= await context.newPage(); //original page
    await page.goto('https://selenium.qabible.in/index.php');
      // Step 1: Go to Alerts and Modals section first
  await page.locator("a[href='bootstrap-alert.php']").click();
   // Step 2: Now locate the Window Popup link
    const link =page.locator("a[href='window-popup.php']")
        link.click();
     const popupLink = page.locator("a[href='https://www.facebook.com/obsqurazone/']");
//before clicking we need to wait for new page

    //waitForEvent is used to wait for new page
   //promise returne the status of event there are 3 types fulfilled ,rejected ,pending 
const[newPage]=await  Promise.all( 
    [
      // const newPage= context.waitForEvent('page')
    context.waitForEvent('page'), // in this case we want go both  waiforEvent And click to happen together or parallely so we use promise.all this take array of promises
   popupLink.click() //itreate these both steps paralley and wait for both steps fullfilled,if any one fails it will be rejected,if rejected it will be pending 
    ]
   
   )
   await newPage.waitForLoadState(); //wait for page load
    console.log(await newPage.title()); 
//await newPage.locator("input[name='email']").fill("vinisha@12gmail.com");

});