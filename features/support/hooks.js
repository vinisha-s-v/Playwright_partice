import { After, AfterStep, Before, BeforeStep, Status } from "@cucumber/cucumber";
import { chromium } from "playwright/test";
import { PageObjManager } from "../../PageObject/PageObjManager.js";
import path from "path";

Before({ tags: "@validations" }, async function () {
//Before hooks run before the first step of each scenario.

    const browser = await chromium.launch({ headless: false })
    const context = await browser.newContext()
    this.page = await context.newPage()
    this.pom = new PageObjManager(this.page)


})
BeforeStep(function ({}) {
//beforeStep → Runs before every step in a scenario.

})
AfterStep(async function ({ result }) {
   
//afterStep → Runs after every step in a scenario.
    if (result.status === Status.FAILED) {
        await this.page.screenshot({ path: 'screen1.png' });
    }

})
After( async function () {
     // Close everything safely
  if (this.page) await this.page.close();
  if (this.context) await this.context.close();
  if (this.browser) await this.browser.close();

    //After hooks run after the last step of each scenario, even when the step result is failed, undefined, pending, or skipped.
    console.log(" end excution")
})