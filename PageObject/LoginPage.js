export class LoginPage //create class
{

 constructor(page){ //constructor

        this.userName=page.locator('#user-name');
        this.password=page.locator("[type='password']")
        this.loginButton=page.locator('#login-button')
        this.page=page;//(explain at goto method)the scope of page only the constructor that way we set scope page
         
 }
    async goTo()
     {
        await this.page.goto('https://www.saucedemo.com')
     }
  async validLogin(userName,password) //userName and passaWord come from the actual test
     {
         await this.userName.fill(userName);
         await this.password.fill(password);
         await this.loginButton.click();
          await this.page.waitForLoadState('networkidle');
}
}

// module.exports={LoginPage}//export the class