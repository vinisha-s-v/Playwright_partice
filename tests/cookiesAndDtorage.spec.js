import { test, expect } from '@playwright/test';


// TEST 1: Login and Cookies Handling
test('Login and Handling Cookies', async ({ page, context }) => {

    // Step 1: Open SauceDemo website
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Login to application
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Step 3: Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    console.log('Login Successful');

    // Step 4: Get all cookies
    const allCookies = await context.cookies();

    console.log('All Cookies:', allCookies);

    // Step 5: Add a new cookie
    await context.addCookies([
        {
            name: 'testCookie',
            value: 'Playwright123',
            domain: 'www.saucedemo.com',
            path: '/',
            httpOnly: false,
            secure: true,
            sameSite: 'Lax'
        }
    ]);

    console.log('Cookie Added Successfully');

    // Step 6: Verify added cookie
    const cookiesAfterAdding = await context.cookies();

    const addedCookie = cookiesAfterAdding.find(
        cookie => cookie.name === 'testCookie'
    );

    expect(addedCookie).toBeDefined();
    expect(addedCookie.value).toBe('Playwright123');

    // Step 7: Get cookies for specific URL
    const urlCookies = await context.cookies(
        'https://www.saucedemo.com/'
    );

    expect(
        urlCookies.some(cookie => cookie.name === 'testCookie')
    ).toBeTruthy();

    console.log('URL Cookies:', urlCookies);

    // Step 8: Clear all cookies
    await context.clearCookies();

    console.log('All Cookies Cleared');

    // Step 9: Verify cookies are cleared
    const cookiesAfterClearing = await context.cookies();

    expect(cookiesAfterClearing).toHaveLength(0);

    console.log('Cookie Test Completed Successfully');

});



// TEST 2: Login and Local Storage Handling
test('Login and Handling Local Storage', async ({ page }) => {

    // Step 1: Open SauceDemo website
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Login to application
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Step 3: Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    console.log('Login Successful');

    // Step 4: Set Local Storage
    await page.evaluate(() => {

        localStorage.setItem('username', 'Niranjana');
        localStorage.setItem('theme', 'dark');

    });

    console.log('Local Storage Data Added');

    // Step 5: Get Local Storage
    const username = await page.evaluate(() => {

        return localStorage.getItem('username');

    });

    console.log('Username:', username);

    // Step 6: Verify Local Storage
    expect(username).toBe('Niranjana');

    // Step 7: Update Local Storage
    await page.evaluate(() => {

        localStorage.setItem('username', 'Anjali');

    });

    // Step 8: Verify Updated Value
    const updatedUsername = await page.evaluate(() => {

        return localStorage.getItem('username');

    });

    expect(updatedUsername).toBe('Anjali');

    console.log('Updated Username:', updatedUsername);

    // Step 9: Remove a particular key
    await page.evaluate(() => {

        localStorage.removeItem('theme');

    });

    // Step 10: Print all Local Storage
    const storage = await page.evaluate(() => {

        return { ...localStorage };

    });

    console.log('Local Storage:', storage);

    // Step 11: Clear Local Storage
    await page.evaluate(() => {

        localStorage.clear();

    });

    // Step 12: Verify Local Storage Cleared
    const storageAfterClearing = await page.evaluate(() => {

        return { ...localStorage };

    });

    expect(Object.keys(storageAfterClearing)).toHaveLength(0);

    console.log('Local Storage Cleared Successfully');

});