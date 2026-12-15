const test = require('@playwright/test');
const { customtest } = require('../util-ts/test-base');
const { LoginPage } = require('../PageObject/LoginPage');
const { CartPage } = require('../PageObject/CartPage');



test('Page Playwright test', async ({ page }) => {
  
 
    
  const userName = page.locator('#user-name');
    const password = page.locator('#password');
    const Login = page.locator('#login-button');
   const cardTitles = page.locator(".inventory_item_name"); 

   
  await page.goto('https://www.saucedemo.com');
  console.log(await page.title());
  await userName.fill("standard_user");
  await password.fill("secret_sauce");
  await Login.click();
  await page.waitForLoadState('networkidle');
  await cardTitles.first().waitFor();
  const titles = await cardTitles.allTextContents();
  console.log(titles);
 //await page.pause();
     const product =page.locator(".inventory_item_description");
  const productName = 'Sauce Labs Backpack';
    const count = await product.count();
  console.log(count);
   for(let i=0;i<count;i++)    
   {
    if(await product.nth(i).locator('.inventory_item_name').textContent() === productName)  //chainig locator to parent locator to child locator
    {
      console.log(await product.nth(i).locator('.inventory_item_name').textContent())
    //   await page.locator("#add-to-cart-sauce-labs-backpack").click();
       await product.nth(i).locator("text=Add to cart").click(); //we can also acess elements by text
      break;

    }   
   }
 //  await page.pause();
   await page.locator(".shopping_cart_link").click();
   await page.locator('.cart_list .inventory_item_name').first().waitFor();
   const bool = await page.locator('.inventory_item_name:has-text("Sauce Labs Backpack")').isVisible();
 //playwright is not waiting for isVisble method
   console.log(bool);
   expect(bool).toBeTruthy();
   await page.locator('.cart_footer button:has-text("Checkout")').click();



   //fill details

   await page.locator('#first-name').fill("Vinisha")
   await page.locator('#last-name').fill("Sandeep")
   await page.locator('#postal-code').fill("267868")

   await page.locator('#continue').click();
   await page.locator('[data-test="finish"]').click(); //data test is an attribute which rarely change it mainy for testers

   // Locate the h2 tag using its class
const header = page.locator('h2.complete-header');

// Assert the text content
await expect(header).toHaveText('Thank you for your order!'); 



   });
  customtest('Page Playwright customised test', async ({ page, testDataForOrder}) => {
  
  // const username = "standard_user";
  // const password = "secret_sauce";
  // const productName = 'Sauce Labs Backpack';
    
  const login =new LoginPage(page);
  login.goto();
  login.validLogin(testDataForOrder.username, testDataForOrder.password);

  const cartpage = new CartPage(page);
  await cartpage.selectProduct(testDataForOrder.productName);
  await cartpage.moveToCart(); 

  const cart = new CartPage(page)
  await cart.getChecked();
  await cart.onCheckout();
});