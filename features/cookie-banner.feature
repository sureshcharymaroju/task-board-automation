@cookie-banner
Feature: Cookie Consent Banner

  Scenario: Cookie banner appears on first visit
    Given I have cleared browser cookies for the application
    When I navigate to the Task Board page
    Then the cookie consent banner should appear
    And the banner should contain Accept and Decline buttons

  Scenario: Accepting cookies dismisses banner
    Given the cookie consent banner is visible
    When I click the Accept button
    Then the cookie banner should disappear
    And the banner should not reappear on page refresh

  Scenario: Declining cookies dismisses banner
    Given the cookie consent banner is visible
    When I click the Decline button
    Then the cookie banner should disappear
