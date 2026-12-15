import {test,expect} from '@playwright/test'


 const date=12
 const month=11
 //const year=1997
test('calander validation',async({page})=>
    {
     await page.goto('https://selenium.qabible.in/index.php');

     await page.getByRole('link',{name:'Date Pickers'}).click();
     await page.getByText('Bootstrap Date Picker').click();

     // Wait for the page to load and element to be visible
await page.waitForLoadState('networkidle');
await page.locator('input.form-control.datepicker').waitFor({ state: 'visible' });


await page.locator('#single-input-field').click();
   //  await page.getByLabel('Enter Date').click();  

    // Click month/year header to switch to months view
await page.locator('.datepicker-days th.datepicker-switch').click();
 await page.locator('.datepicker-months th.datepicker-switch').click(); // Switch to years view

 // Navigate to correct decade for 1997
const targetYear = 2026;
while (true) {
    const currentDecade = await page.locator('.datepicker-years th.datepicker-switch').textContent();
    const startDecade = parseInt(currentDecade.split('-')[0]);
    
    if (targetYear >= startDecade && targetYear <= startDecade + 9) break;
    
    await page.locator('.datepicker-years th.prev').click();
}

  // Select the target year (1997)
await page.getByText(targetYear.toString(), { exact: true }).click();    
 await page.locator('.month').nth(month-1).click();

     // Select the target date (12)
    await page.getByText(date.toString(), { exact: true }).first().click();

     await page.pause();

})