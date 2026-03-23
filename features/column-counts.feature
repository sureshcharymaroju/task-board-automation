@counts @verification
Feature: Column Count Verification

  Scenario: Task counts update when creating tasks
    Given the Task Board page is loaded
    And I note the current To Do column count
    When I create a new task
    Then the To Do column count should increase by 1

  Scenario: Task counts update when moving tasks
    Given the Task Board page is loaded
    And I note the counts for To Do and In Progress columns
    When I move a task from To Do to In Progress
    Then the To Do count should decrease by 1
    And the In Progress count should increase by 1

  Scenario: Task counts update when deleting tasks
    Given the Task Board page is loaded
    And I note the current Done column count
    When I delete a task from the Done column
    Then the Done column count should decrease by 1
