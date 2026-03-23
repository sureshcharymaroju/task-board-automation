@e2e @workflow
Feature: Complete Task Lifecycle

  Scenario: Create and move task through all columns then delete
    Given the Task Board page is loaded

    # Create new task
    When I create a new task with title "E2E Test Task" and priority "High"
    Then the task should appear in the To Do column

    # Move to In Progress
    When I move task "E2E Test Task" forward
    Then the task should be in the In Progress column

    # Move to Done
    When I move task "E2E Test Task" forward
    Then the task should be in the Done column

    # Search and verify
    When I search for "E2E Test"
    Then the task should appear in search results

    # Delete
    When I delete the task "E2E Test Task"
    Then the task should no longer exist on the board
    And searching for "E2E Test" should return no results
