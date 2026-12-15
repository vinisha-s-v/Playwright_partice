import { test } from '@playwright/test';
import { PageObjManager } from '../PageObject/PageObjManager';
import testData from '../utils/mulpro.json' with { type: 'json' };

// Variables that will be initialized before each test
let loginpage;
let productsPage;
let cartpage;
let checkoutPage;

// Group all checkout-related tests
test.describe('Checkout Flow Tests', () => {

  // Runs ONCE before all tests in this describe block
  test.beforeAll(async () => {
    console.log('=== Starting Checkout Test Suite ===');
  });

  // Runs BEFORE EVERY test
  test.beforeEach(async ({ page }) => {
    console.log('Running beforeEach');

    // Create Page Object Manager
    const pom = new PageObjManager(page);

    // Initialize all page objects
    loginpage = pom.getLoginPage();
    productsPage = pom.getProductsPage();
    cartpage = pom.getCartPage();
    checkoutPage = pom.getCheckoutPage();

    // Common step: Open application
    await loginpage.goTo();
  });

  // Create one test for each dataset
  for (const [index, dataset] of testData.entries()) {

    test(`Checkout Test ${index + 1} - ${dataset.username}`, async () => {

      // Login
      await loginpage.validLogin(dataset.username, dataset.password);

      // Add all products from JSON
      for (const productName of dataset.products) {
        await productsPage.searchProductAddToCart(productName);
      }

      // Open cart
      await productsPage.navigateToCart();

      // Verify products
      for (const productName of dataset.products) {
        await cartpage.verifyProductInCart(productName);
      }

      // Checkout
      await cartpage.proceedToCheckout();

      await checkoutPage.fillCheckoutDetails(
        dataset.first_name,
        dataset.last_name,
        dataset.postal
      );

      await checkoutPage.finishOrder();

      await checkoutPage.verifyOrderonfirmation();

    });

  }

  // Runs AFTER EVERY test
  test.afterEach(async () => {
    console.log('Completed one test');
  });

  // Runs ONCE after all tests
  test.afterAll(async () => {
    console.log('=== Checkout Test Suite Finished ===');
  });

});

//

// test.describe()
// Groups related tests together.
// Makes the HTML report easier to read.
// Hooks (beforeEach, afterEach, etc.) apply only to the tests inside the group


// beforeAll()

// Runs one time before the first test.

// Use it for:

// Reading test data
// Database setup
// Creating shared resources
// Logging


// beforeEach()

// Runs before every test.

// Perfect for:

// Opening the application
// Creating Page Objects
// Logging in (if every test needs login)
// Instead of repeating:

// const pom = new PageObjManager(page);
// loginpage = pom.getLoginPage();
// productsPage = pom.getProductsPage();

// inside every test, write it once in beforeEach()


// What is entries()?

// entries() gives you both:

// the position (index)
// the object

//"entries() is a JavaScript method that helps us get both the index and the data from an array while looping