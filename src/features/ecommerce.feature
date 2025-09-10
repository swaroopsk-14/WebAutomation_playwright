#language:en
Feature: E-commerce Website Testing
  As a user
  I want to test the e-commerce website functionality
  So that I can ensure it works correctly across different platforms

  Background:
    Given I am on the e-commerce website

  @web @smoke
  Scenario: User login functionality
    When I click on the login button
    And I enter valid username "testuser@example.com"
    And I enter valid password "password123"
    And I click the submit button
    Then I should be logged in successfully
    And I should see my account dashboard

  @web @regression
  Scenario: Product search functionality
    When I enter "laptop" in the search box
    And I click the search button
    Then I should see search results for "laptop"
    And the results should contain relevant products

  @web @navigation
  Scenario: Website navigation
    When I click on the menu button
    Then I should see the navigation menu
    When I click on "Categories"
    Then I should see product categories

  @webapp @api
  Scenario: Add product to cart
    When I view product details for "Wireless Headphones"
    And I click "Add to Cart"
    Then the product should be added to my cart
    And the cart count should increase by 1

  @cross-platform
  Scenario Outline: User registration with different data
    When I navigate to registration page
    And I enter "<name>" as name
    And I enter "<email>" as email
    And I enter "<password>" as password
    And I click register button
    Then I should see registration success message

    Examples:
      | name    | email              | password  |
      | John    | john@example.com   | pass123   |
      | Jane    | jane@example.com   | pass456   |
      | Bob     | bob@example.com    | pass789   |