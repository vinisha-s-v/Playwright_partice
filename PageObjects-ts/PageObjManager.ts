// const {LoginPage}=require('./LoginPage')
import {LoginPage} from "./LoginPage";

//const{ProductsPage}=require('./ProductsPage')
import {ProductsPage} from "./ProductsPage";
//const { CartPage } = require('./CartPage');
import { CartPage } from './CartPage';
//const{CheckoutPage}=require('./CheckoutPage')
import {CheckoutPage} from "./CheckoutPage";

import{Page} from'@playwright/test';//import page type from playwright

export class PageObjManager{
    loginpage: LoginPage; //decalre type of variable
    productsPage: ProductsPage;
    cartpage: CartPage;
    checkoutPage: CheckoutPage;
    page:any;
    constructor(page: Page)
    {
        this.page=page
        this.loginpage= new LoginPage(this.page);
        this.productsPage=new ProductsPage(this.page)
         this.cartpage=new CartPage(this.page)
           this.checkoutPage=new CheckoutPage(this.page)

         
    }
    getLoginPage()
    {
        return this.loginpage;

    }
    getProductsPage()
    {
        return this.productsPage;

    }
    getCartPage()
    {
        return this.cartpage;
    }
    getCheckoutPage()
    {
        return this.checkoutPage;
    }
}
module.exports={PageObjManager}