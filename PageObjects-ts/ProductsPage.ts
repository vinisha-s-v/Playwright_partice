import{test,expect,Locator, Page} from '@playwright/test'   

export class ProductsPage
{
    cardTitles:Locator
      productDescriptions:Locator
      cart:Locator
    page:Page


constructor(page:Page)
{
    this.page =page;
   this.cardTitles = page.locator(".inventory_item_name"); 
//    this.productTitle= cardTitles.allTextContents();

   this.productDescriptions=page.locator(".inventory_item_description");
   this.cart=page.locator(".shopping_cart_link")
  
}
async searchProductAddToCart(productName:string)
{
 this.page.locator(".inventory_item_description");
  const titles = await this.cardTitles.allTextContents();
  console.log(titles);
  const count = await  this.productDescriptions.count();
   for(let i=0;i<count;i++)    
   {
    if(await this.productDescriptions.nth(i).locator('.inventory_item_name').textContent() === productName)  //chainig locator to parent locator to child locator
    {
      console.log(await this.productDescriptions.nth(i).locator('.inventory_item_name').textContent())
       await this.productDescriptions.nth(i).locator("text=Add to cart").click(); 
      break;

    }   
   }



}
 async navigateToCart()
{
    await this.cart.click(); 
}
}



module.exports={ProductsPage}