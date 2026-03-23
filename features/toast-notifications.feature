@toast
Feature: Toast Notifications

  Scenario: Verify toast appears with correct message
    Given the Task Board page is loaded
    When I create a new task
    Then a success toast should appear
    And the toast should contain message "Task created successfully"
    And the toast should have a close button

  Scenario: Toast auto-dismisses
    Given a toast notification is visible
    When I wait without interacting
    Then the toast should automatically disappear

  Scenario: Manually dismiss toast
    Given a toast notification is visible
    When I click the close button on the toast
    Then the toast should immediately disappear
