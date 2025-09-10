#language:en
Feature: Testing Website Actions
  As a QA engineer
  I want to test various web interactions
  So that I can ensure the website functionality works correctly

  Background:
    Given I am on the testing website homepage

  @web @smoke
  Scenario: Form Authentication
    When I navigate to the login page
    And I enter username "tomsmith"
    And I enter password "SuperSecretPassword!"
    And I click the login button
    Then I should see a login success message

  @web @regression
  Scenario: Dropdown Selection
    When I navigate to the dropdown page
    And I select option "1" from the dropdown
    Then option "1" should be selected

  @web @regression
  Scenario: Checkbox Testing
    When I navigate to the checkboxes page
    And I check the first checkbox
    And I check the second checkbox
    Then both checkboxes should be checked

  @web @smoke
  Scenario: Dynamic Content Loading
    When I navigate to dynamic loading page "1"
    And I click the start button
    Then I should see the loaded content "Hello World!"

  @web @regression
  Scenario: File Upload
    When I navigate to the file upload page
    And I upload a test file
    Then the file should be uploaded successfully

  @web @regression
  Scenario: JavaScript Alert Handling
    When I navigate to the JavaScript alerts page
    And I click the JS Alert button
    Then I should handle the alert successfully

  @web @regression
  Scenario: Hover Functionality
    When I navigate to the hovers page
    And I hover over the first image
    Then the hover caption should be displayed

  @web @regression
  Scenario: Key Press Testing
    When I navigate to the key presses page
    And I press key "A"
    Then I should see the result "You entered: A"

  @web @regression
  Scenario: Multiple Windows
    When I navigate to the windows page
    And I click to open a new window
    Then a new window should open with text "New Window"

  @web @regression
  Scenario: iFrame Content Testing
    When I navigate to the frames page
    And I navigate to the iframe page
    And I enter text "Testing iframe content!" in the iframe
    Then the iframe should contain the entered text
