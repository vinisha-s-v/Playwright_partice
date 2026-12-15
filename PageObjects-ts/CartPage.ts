import{test,expect,Locator,Page} from '@playwright/test'

export class CartPage{
    page:Page;

    
    
    constructor(page:Page)
    {
        this.page=page;

    }
   async verifyProductInCart(productName:string)
    {
     
        const item:Locator = this.page.locator(`.inventory_item_name:has-text("${productName}")`)
        await item.waitFor();//waits for elements to appear in DOM
     
        return item.isVisible(); //return ture or false
        
    }

    async proceedToCheckout()
    {
        await this.page.locator('.cart_footer button:has-text("Checkout")').click();
    }
}

module.exports={CartPage};

//any type means we can assign any value to that variable