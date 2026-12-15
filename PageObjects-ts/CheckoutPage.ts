import { expect, Page,Locator,test } from "@playwright/test";
export class CheckoutPage {
   page:Page
    constructor(page:Page)
    {
        this.page=page;
    }

    async fillCheckoutDetails(first_name:string,last_name:string,postal:string)
    {
      await this.page.locator('#first-name').fill(first_name)
   await this.page.locator('#last-name').fill(last_name)
   await this.page.locator('#postal-code').fill(postal)

   await this.page.locator('#continue').click();   
    }

    async finishOrder(){
        await this.page.locator('[data-test="finish"]').click(); 
    }

   async verifyOrderonfirmation()
    {
        const header:Locator = this.page.locator('h2.complete-header');
        await expect(header).toHaveText('Thank you for your order!');
    }
}

module.exports={CheckoutPage}