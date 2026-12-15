import { Given, When, Then } from "@cucumber/cucumber";
import { PageObjManager } from "../../PageObject/PageObjManager.js";
import { chromium } from '@playwright/test'
import { expect } from "@playwright/test";



Given('a login to Ecommerce application with {string} and {string}',{timeout:100*1000} ,async function (username, password) {

  //    const browser= await chromium.launch({headless:false})  //playwright defult takes 5 seconds so we have to increase the timeout
  //    const context=await browser.newContext()
  //   this.page= await context.newPage()
  //  this.pom=new PageObjManager(this.page) npx cucumber-js --exit
  const loginpage = this.pom.getLoginPage()

  await loginpage.goTo()


  await loginpage.validLogin(username, password);
});



When('Add {string} to cart', async function (productName) {
  const productsPage = this.pom.getProductsPage()
  await productsPage.searchProductAddToCart(productName);
  await productsPage.navigateToCart();
});



Then('Verify {string} is displayed in the cart', async function (productName) {
  const cartpage = this.pom.getCartPage()
  await cartpage.verifyProductInCart(productName);
  await cartpage.proceedToCheckout()
});



When('Enter valid details and place the order', async function () {
  this.checkoutPage = this.pom.getCheckoutPage()
  // await checkoutPage.fillCheckoutDetails(first_name,last_name,postal) insted of hard coding use test data from json
  await this.checkoutPage.fillCheckoutDetails("Vinisha", "v", "23445")
  await this.checkoutPage.finishOrder();


});



Then('Verify order in persenr in the OrderHistory', async function () {

  await this.checkoutPage.verifyOrderonfirmation();
});

Given('a login to Ecommerce application with validation {string} and {string}', async function (username, password) {

  await this.page.goto('https://www.saucedemo.com');
  console.log(await this.page.title());
  await expect(this.page).toHaveTitle("Swag Labs");
  const UserName =this.page.locator('#user-name');
   const passwords =this.page.locator("[type='password']")
  const loginButton =this.page.locator('#login-button')

  await UserName.fill(username)
  await passwords.fill(password)
  await loginButton.click()


})
Then('Verify Error message is displayed', async function () {
  const element = this.page.locator('[data-test="error"]')
  const text = await element.textContent();//the method used to extract the textContent
  const cardItem = this.page.locator('.inventory_item_name')
  console.log(text)
  await expect(element).toContainText('Epic sadface: Username and password do not match any user in this service')

})

//To run the specific feature file use the command
//npx cucumber-js features/ErrorValidations.feature --exit
//to run with tags use the command
//npx cucumber-js --tags @validations --exit