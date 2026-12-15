import { test, expect } from '@playwright/test';
import student from '../utils/student.json' with { type: 'json' };

test('Bootstrap Form Validation', async ({ page }) => {

    await page.goto('https://selenium.qabible.in/form-submit.php');

    const formFields = [
        {
            name: "First Name",
            value: student.firstName,
            locator: "[placeholder='First name']"
        },
        {
            name: "Last Name",
            value: student.lastName,
            locator: "[placeholder='Last name']"
        },
        {
            name: "Username",
            value: student.username,
            locator: "#validationCustomUsername"
        },
        {
            name: "City",
            value: student.city,
            locator: "#validationCustom03"
        },
        {
            name: "State",
            value: student.state,
            locator: "#validationCustom04"
        },
        {
            name: "Zip",
            value: student.zip,
            locator: "#validationCustom05"
        }
    ];

    // Fill all text fields
    for (const field of formFields) {

        if (!field.value) {
            throw new Error(`${field.name} is missing in JSON file`);
        }

        await page.locator(field.locator).fill(field.value);
    }

    // Checkbox
    if (student.agree) {
        await page.locator("#invalidCheck").check();
    } else {
        throw new Error("Terms & Conditions not accepted");
    }

    // Submit
    await page.locator("button[type='submit']").click();

    // Verify success
    await expect(page).toHaveURL(/form-submit/);
});