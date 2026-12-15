import { test, expect } from '@playwright/test';

test('Login with storage state', async ({ page }) => {

 const userName=page.locator('#user-name');
 const userNameValue='standard_user'
 const passwordValue='secret_sauce'
        const password=page.locator("[type='password']")
        const loginButton=page.locator('#login-button')
        
        await  page.goto('https://www.saucedemo.com')
         await  userName.fill(userNameValue);
         await  password.fill(passwordValue);
         await  loginButton.click();
          await  page.waitForLoadState('networkidle');
          await page.waitForTimeout(5000)
           await page.context().storageState({path:'./utils/cookieData.json'})//this will store the cookies and local storage data in json file
})