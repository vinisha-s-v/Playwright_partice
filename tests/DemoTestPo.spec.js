

 const{test}  = require('@playwright/test');
//  ***********IMPORT TESRT DATA FROM JSON FILE************
 const testData=require('../utils/placeorderTestData.json')
const customtest=require('../utils/test-base')
 //Json-------->String------->js object
//first we need to convert josn to String using Stringfy method
 //parse method converts json data to js object
 const dataset=JSON.parse(JSON.stringify (testData))

//  ***********IMPORT PAGE OBJECTS INDIVIDUALLY************
// const { LoginPage } = require('./PageObjects/LoginPage');
// // const { ProductdPage } = require('./PageObjects/productsPage');
// const {ProductsPage}=require('./PageObjects/ProductsPage');
// const { CartPage } = require('./PageObjects/CartPage');
// const { CheckoutPage } = require('./PageObjects/CheckoutPage');

const{PageObjManager}=require('./PageObjects/PageObjManager')

//insted of creating object for all sperate we create this

//to run multiple times with different data sets
//we use for of loop
for(const data of testData)
{

//to know which test data is running we use test title with dynamic value
test(`Page Playwright test ${dataset.producName}`, async ({ page }) => {
  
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
await loginpage.validLogin(dataset.username,dataset.password);
//product page
//const productsPage=new ProductsPage(page)
const productsPage=pom.getProductsPage()
await productsPage.searchProductAddToCart(dataset.productName);
await productsPage.navigateToCart();
   //cart page
  // const cartpage=new CartPage(page)
  const cartpage=pom.getCartPage()
  await cartpage.verifyProductInCart(dataset.productName);
  await cartpage.proceedToCheckout() 

 //checkout page
 //const checkoutPage=new CheckoutPage(page)
 const checkoutPage=pom.getCheckoutPage()
// await checkoutPage.fillCheckoutDetails(first_name,last_name,postal) insted of hard coding use test data from json
 await checkoutPage.fillCheckoutDetails(dataset.first_name,dataset.last_name,dataset.postal)
 await checkoutPage.finishOrder();
 await checkoutPage.verifyOrderonfirmation();

   });
   }