import{test} from '@playwright/test';

test('client login network wait',async({page})=>{
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');

    await page.locator("[type='password']").fill('secret_sauce');
    await page.locator('#login-button').click();
    await page.waitForLoadState('networkidle');
    await page.locator(inventory_item_name).first().waitFor();
    const titles =await page.locator('.inventory_item_name').allTextContents();
    console.log(titles);
})