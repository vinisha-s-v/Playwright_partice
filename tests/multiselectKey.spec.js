
import { test, expect } from '@playwright/test';

test('Multiple Select Box using Keyboard Actions', async ({ page }) => {

    // Go to URL
    await page.goto('https://selenium.qabible.in/select-input.php');

    // Verify page title
   // await expect(page).toHaveTitle(/Selenium/);

    // Locate Multiple Select Box
    const multiSelect = page.locator('select[multiple]');

    // Verify Multiple Select Box is visible
    await expect(multiSelect).toBeVisible();

    // Click the Multiple Select Box
    await multiSelect.click();

    // Move to first option
    await multiSelect.press('Home');

    // Select first option
    await multiSelect.press('Control+Space');

    // Move to next option
    await multiSelect.press('Control+ArrowDown');

    // Select second option
    await multiSelect.press('Control+Space');

    // Move to next option
    await multiSelect.press('Control+ArrowDown');

    // Select third option
    await multiSelect.press('Control+Space');

    // Get selected options
    const selectedOptions = await multiSelect
        .locator('option:checked')
        .allTextContents();

    // Print selected options
    console.log('Selected Options:', selectedOptions);

    // Verify selected options count
    //expect(selectedOptions.length).toBe(3);

});
