import {expect, test} from '@playwright/test';

test('drag and drop test',async({page})=>{
    await page.goto('https://selenium.qabible.in/index.php');
    await page.addLocatorHandler("//a[normalize-space()='Input Form']").click();
    await page.locator("//a[normalize-space()='Simple Form Demo']").click();
    await page.locator("#single-input-field").fill("Vinisha");
    await page.locator("#button-one").click();
    await page.locator("a[href='select-input.php']").click();
    await page.locator("#single-input-field").selectOption("Red");

    await page.locator("a[href=='radio-button.php']").click();

    await page.locator("//input[@id='inlineRadio1']").click();

    await page.locator("//input [@id='inlineRadio4']").click();
    await page.locator("a[href='check-box-demo.php']").click();
    await page.locator("#gridCheck").check();
    await expect(page.locator("#gridCheck")).toBeChecked();
    await page.locator("#gridCheck").uncheck();
    expect (page.locator("#gridCheck")).isChecked().toBeFalsy();
    await page.pause();
});