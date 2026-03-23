@delete-task
Feature: Task Deletion

  Scenario: Delete a task from the board
    Given the Task Board page is loaded
    And a task "Create API endpoints" exists in the To Do column
    When I click the menu button on task "Create API endpoints"
    And I click the Delete button
    Then a success toast should appear with message "Task deleted successfully"
    And the task "Create API endpoints" should not exist on the board
