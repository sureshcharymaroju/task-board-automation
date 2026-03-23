@loading
Feature: Loading State Verification

  Scenario: Loading overlay appears during task creation
    Given the Task Board page is loaded
    When I submit a new task
    Then a loading overlay should appear
    And I should not be able to interact with other elements
    When the loading completes
    Then the overlay should disappear
    And the task should be created

  Scenario: Loading overlay appears during task movement
    Given the Task Board page is loaded
    And a task exists in the To Do column
    When I move the task forward
    Then a loading overlay should appear briefly
    And after loading completes the task should be in the new column
