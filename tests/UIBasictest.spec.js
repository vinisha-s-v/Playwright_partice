
import {test ,expect}from '@playwright/test'

// test('first test', async ({browser})=>{
//    const context=  await browser.newContext(); //actually not requried no pulgins are inject just use page fixture
//     const page=  await context.newPage();
//    await page.goto('https://amazon.com');
//  console.log(await page.title());
//  await expect(page).toHaveTitle("Amazon.com. Spend less. Smile more.");

//Note:In playwright assertion already comes default no need to download external libraries(moca jasmine chai)
  //we can selectors available for identify the elememts like css selectors and xpath selectors  
//in css their are 4 attribute ysing these one attribute we can write css selector
//in selenium there is webdriverwait for automatic wait but playwright have autowait ability
//if id #id or tagname#id 
//if cls .class
//attribute='value'

//download slectorhub plugin
// });

//test.describe.configure({mode:'parallel'}) //to run tests in parallel in same file
test.describe.configure({mode:'serial'}) //to run tests in serial in same file ,in the intention of this line already in serial mode id one test fails all remaining test will skiped
  test('second test', async ({browser})=>{
   const context=  await browser.newContext();
    const page=  await context.newPage();
   const UserName= page.locator('#user-name');
   const password=page.locator("[type='password']")
   const loginButton=page.locator('#login-button')
   await page.goto('https://www.saucedemo.com'); 
    console.log(await page.title());
    await expect(page).toHaveTitle("Swag Labs");
   
   await UserName.fill('standard_user')
    await password.fill('secret_sauc')
    await loginButton.click()
  const element=  page.locator('[data-test="error"]') 
  const text=await element.textContent();//the method used to extract the textContent
  const cardItem=page.locator('.inventory_item_name')
  console.log(text)
await expect(element).toContainText(' Username and password do not match any user in this service') //this method tell whether the text contain u search
 //   await page.waitForTimeout(10000) //10 sec
 await UserName.fill(""); //its wipes out the existing content

 await UserName.fill('problem_user');
  await password.fill("")
  await loginButton.click()

  await UserName.fill('standard_user')
  await password.fill('secret_sauce')
  await loginButton.click()
 // await page.waitForLoadState('networkidle'); its not recommended

  // console.log(await cardItem.nth(1).textContent()); this is used to grab text from one by one
  // console.log(await cardItem.first().textContent());
  await cardItem.first().waitFor(); // it will wait for first element to be visible it is an ulternative of waitLoadState

  //insted of first we can use last ,nth()
 const allText= await cardItem.allTextContents();
 console.log(allText);
 //await page.pause();


 


});

test('dropdown handling',async({page})=>{
  await page.goto(' ')
  const dropdown =page.locator('#single-input-field')
  await dropdown.selectOption('Red');
  await page.pause();

})

test('RadioButton handling',async({page})=>{
  await page.goto('https://selenium.qabible.in/radio-button-demo.php')
  const radioButton=page.locator("#inlineRadio1");
  await radioButton.first().click();
  await expect(radioButton).toBeChecked();
  console.log(await radioButton.isChecked());
  
 // await page.pause();

})

test('@web checkbox handling',async({page})=>{ //we can use tag to run specific tests the command for that is npx playwrigh test --grep @web
  await page.goto('https://selenium.qabible.in/check-box-demo.php')
  const checkbox=page.locator("label[for='check-box-one']")
  await checkbox.click();
  await expect(checkbox).toBeChecked();
  await checkbox.uncheck();
  expect( await checkbox.isChecked()).toBeFalsy();
})

test ('child window handling',async({page})=>
{
  
})

//test in same file also we can run parallel by using test.describe.configure({mode:'parallel'})

//serial mode used to run tests one by one in same file,if any test fails the remaining tests will not execute
//this is useful when u have dependent tests 

//race condition :when two tests try to modify the same data at the same time
//.skip method is used to skip the test case
//.only method is used to run only that particular test case