

//const{test}  = require('@playwright/test');
 import {test,expect} from '@playwright/test'
//  ***********IMPORT TESRT DATA FROM JSON FILE************
import {customTest} from '../util-ts/test-base'
 const testData=require('../utils/placeorderTestData.json')

//first we need to convert josn to String using Stringfy method
 //parse method converts json data to js object
 const dataSet=JSON.parse(JSON.stringify (testData))

//  ***********IMPORT PAGE OBJECTS INDIVIDUALLY************
// const { LoginPage } = require('./PageObjects/LoginPage');
// // const { ProductdPage } = require('./PageObjects/productsPage');
// const {ProductsPage}=require('./PageObjects/ProductsPage');
// const { CartPage } = require('./PageObjects/CartPage');
// const { CheckoutPage } = require('./PageObjects/CheckoutPage');
import { LoginPage } from '../PageObject/LoginPage'
import { CartPage } from '../PageObject/CartPage'

//const{PageObjManager}=require('./PageObjects/PageObjManager')
import { PageObjManager } from '../PageObject/PageObjManager'

//insted of creating object for all sperate we create this

//to run multiple times with different data sets
//we use for of loop
for(const dataSet of testData)
{

//to know which test data is running we use test title with dynamic value
test(`Page Playwright test ${dataSet.producName}`, async ({ page }) => {
  
 const userName = "standard_user";
  const passWord = "secret_sauce";
  const productName = 'Sauce Labs Backpack';
  const first_name="Vinisha"
  const last_name="S V"
  const postal="546839"


   //login 
 
   
 const pom=new PageObjManager(page)
//const loginpage= new LoginPage(page);
//insted of create obj for login jus call method from POM
const loginpage=pom.getLoginPage()

await loginpage.goTo() //if we call async method it important to add await

//await loginpage.validLogin(userName,passWord); insted of hard coding we use test data from json
await loginpage.validLogin(dataSet.username,dataSet.password);


//product page
//const productsPage=new ProductsPage(page)
const productsPage=pom.getProductsPage()
await productsPage.searchProductAddToCart(productName);
await productsPage.navigateToCart();
  
   //cart page
  // const cartpage=new CartPage(page)
  const cartpage=pom.getCartPage()
  await cartpage.verifyProductInCart(productName);
  await cartpage.proceedToCheckout() 
   
 

 //checkout page

 //const checkoutPage=new CheckoutPage(page)
 const checkoutPage=pom.getCheckoutPage()
// await checkoutPage.fillCheckoutDetails(first_name,last_name,postal) insted of hard coding use test data from json
 await checkoutPage.fillCheckoutDetails(dataSet.first_name,dataSet.last_name,dataSet.postal)
 await checkoutPage.finishOrder();
 await checkoutPage.verifyOrderonfirmation();
 



   
 



   });
   }
   customTest('Page Playwright customised test', async ({ page, testDataForOrder}) => {
     
     // const username = "standard_user";
     // const password = "secret_sauce";
     // const productName = 'Sauce Labs Backpack';
       
     const login =new LoginPage(page);
     login.goTo();
     login.validLogin(testDataForOrder.first_name, testDataForOrder.last_name);
   
     const cartpage = new CartPage(page);
     await cartpage.verifyProductInCart(testDataForOrder.productName);
     await cartpage.proceedToCheckout(); 
   
    //  const cart = new CartPage(page)
    //  await cart.getChecked();
    //  await cart.onCheckout();
   });