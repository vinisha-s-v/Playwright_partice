

export class CartPage{
    constructor(page)
    {
        this.page=page;

    }
   async verifyProductInCart(productName)
    {
     
        const item = this.page.locator(`.inventory_item_name:has-text("${productName}")`)
        await item.waitFor();//waits for elements to appear in DOM
     
        return item.isVisible(); //return ture or false
        
    }

    async proceedToCheckout()
    {
        await this.page.locator('.cart_footer button:has-text("Checkout")').click();
    }
}

//module.exports={CartPage};