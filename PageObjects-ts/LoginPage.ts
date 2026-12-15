import { test,expect,Locator,Page } from "playwright/test";

export class LoginPage //create class
{

   userName: Locator;
   password: Locator;
   loginButton: Locator;
   page:Page;//declare page variable to use in goto method


     constructor(page:Page){ //constructor

        this.userName=page.locator('#user-name');
        this.password=page.locator("[type='password']")
        this.loginButton=page.locator('#login-button')
        this.page=page;//(explain at goto method)the scope of page only the constructor that way we set scope page
         



     }
    async goTo()
     {
        await this.page.goto('https://www.saucedemo.com')
     }


     async validLogin(userName:string,password:string) //userName and passaWord come from the actual test
     {
         await this.userName.fill(userName);
         await this.password.fill(password);
         await this.loginButton.click();
          await this.page.waitForLoadState('networkidle');



     }
}

module.exports={LoginPage}//export the class