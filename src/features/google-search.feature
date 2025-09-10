#language:en
Feature: Google Search Testing
  As a user
  I want to search for information on Google
  So that I can find relevant results

  @web @smoke
  Scenario: Search for Playwright on Google
    Given I am on Google homepage
    When I enter "Playwright automation" in the search box
    And I click the search button
    Then I should see search results for "Playwright automation"
    And the results should contain relevant content
