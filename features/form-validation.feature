@validation
Feature: Form Validation

  Scenario: Validation error when submitting empty title
    Given the Task Board page is loaded
    When I click the Add Task button without entering a title
    Then the title input should display an error state
    And the error message "Title is required" should be visible
    And no new task should be created

  Scenario: Error state clears after entering valid title
    Given the Task Board page is loaded
    And I have triggered the title validation error
    When I enter "Valid task title" in the title field
    And I click the Add Task button
    Then the title input should not display an error state
    And the task should be created successfully
