import {test,expect} from '@playwright/test'

test('spcl locator',async({page})=>
{
    await page.goto('https://selenium.qabible.in/index.php');
    const input=page.locator('a[href="simple-form-demo.php"]') //simple form demo link
    
    await input.click();
    await page.getByText('Checkbox Demo').click();
    await page.getByLabel('Click on this check box').check();

    await page.getByRole("link" ,{name:'Radio Buttons Demo'}).click();  
  //  await page.getByLabel('Male').check();
  // Be more specific about which radio group
await page.getByRole('radio', { name: 'Male', exact: true }).first().check();//Using exact: true tells Playwright to match the entire string exactly, avoiding ambiguity.
    await page.getByRole('button',{name:'Show Selected Value'}).click();
    //await expect(page.getByText(/Male/)).toBeVisible(); //using exp regs
    await expect(page.getByText("Radio button 'Male' is checked")).toBeVisible();
await page.getByRole("link",{name:'select Input'}).click()
await page.selectOption('select', { label: 'Yellow' });

    // ---------------- SOFT ASSERTION ----------------
    // Even if this fails → test will continue
    expect.soft(await page.innerText('select')).toContain('Yellow');

    await page.getByRole('link',{name:'Form Submit',exact:true}).click();
    await page. getByPlaceholder('First name').fill('Vinisha');
    await page. getByPlaceholder('Last name').fill('vinisha');
     await page. getByPlaceholder('Username').fill('ammu');
    await  page. getByPlaceholder('City').fill('Thrissur');
    await page. getByPlaceholder('State').fill('Kerala');
    await page. getByPlaceholder('Zip').fill('12343');
   await  page. getByLabel('Agree to terms and conditions').check();
    await page. getByRole('button').click();
       // await page.pause();


    //simplest way to filter item

  // await page.locator(".inventory_item_name").filter({hasText:'Sauce Labs Backpack'}).getByRole("button",{name:'Add to cart'}); 
})