// const {LoginPage}=require('./LoginPage.js')
// const{ProductsPage}=require('./ProductsPage.js')
// const { CartPage } = require('./CartPage.js');
// const{CheckoutPage}=require('./CheckoutPage.js')
// const {LoginPage}=require('./LoginPage.js')
// const{ProductsPage}=require('./ProductsPage.js')
// const { CartPage } = require('./CartPage.js');
// const{CheckoutPage}=require('./CheckoutPage.js')
import { LoginPage } from "./LoginPage.js";
import { ProductsPage } from "./ProductsPage.js";

import { CartPage } from "./CartPage.js";
import { CheckoutPage } from "./CheckoutPage.js";

export class PageObjManager{
    constructor(page)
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

