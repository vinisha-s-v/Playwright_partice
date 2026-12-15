Feature: Ecommerce validations

 @Regression
  Scenario: Placing the order
    Given a login to Ecommerce application with "standard_user" and "secret_sauce"
    When  Add "Sauce Labs Backpack" to cart
    Then Verify "Sauce Labs Backpack" is displayed in the cart
    When Enter valid details and place the order
    Then Verify order in persenr in the OrderHistory


    