import { expect } from "@playwright/test";
 export class CheckoutPage {
    constructor(page)
    {
        this.page=page;
    }

    async fillCheckoutDetails(first_name,last_name,postal)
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
        const header = this.page.locator('h2.complete-header');
        await expect(header).toHaveText('Thank you for your order!');
    }
}
