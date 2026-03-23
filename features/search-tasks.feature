@search
Feature: Task Search

  Scenario: Search for task by title
    Given the Task Board page is loaded
    And multiple tasks exist on the board
    When I type "authentication" in the search field
    Then the search results dropdown should appear
    And the results should contain "Implement user authentication"

  Scenario: Navigate to task from search results
    Given the Task Board page is loaded
    When I type "database" in the search field
    And I click on the result "Design database schema"
    Then the page should scroll to the task
    And the task should be visually highlighted
    And the search input should be cleared

  Scenario: No results for non-matching search
    Given the Task Board page is loaded
    When I type "xyznonexistent" in the search field
    Then no search results dropdown should appear
