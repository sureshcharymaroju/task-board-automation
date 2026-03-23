import { expect } from '@playwright/test';
import { Given, When, Then } from '../fixtures/pageFixtures.js';

/**
 * Search Steps
 * Handles: task search functionality and result interactions
 */

Given('multiple tasks exist on the board', async ({ taskBoardPage }) => {
  const toDoCount = await taskBoardPage.getColumnCount('To Do');
  const inProgressCount = await taskBoardPage.getColumnCount('In Progress');
  const doneCount = await taskBoardPage.getColumnCount('Done');
  const totalTasks = toDoCount + inProgressCount + doneCount;
  if (totalTasks < 2) {
    throw new Error('Not enough tasks exist on the board');
  }
});

// Generic search input pattern
When(/^I (?:type|search for) "([^"]+)" in the search field$/, async ({ taskBoardPage, ctx }, searchTerm) => {
  ctx.searchTerm = searchTerm;
  await taskBoardPage.searchForTask(searchTerm);
});

// Support exact search step too
When('I search for {string}', async ({ taskBoardPage }, searchTerm) => {
  await taskBoardPage.searchForTask(searchTerm);
});

// Generic results visibility pattern
Then(/^the search results (?:dropdown )?should (appear|be visible)$/, async ({ taskBoardPage }) => {
  await expect(taskBoardPage.searchResults).toBeVisible();
});

// Generic results content pattern
Then(/^the (?:search )?results should contain "([^"]+)"$/, async ({ taskBoardPage }, resultText) => {
  await expect(taskBoardPage.searchResults).toContainText(resultText);
});

When(/^I click on the result "([^"]+)"$/, async ({ taskBoardPage, ctx }, resultText) => {
  ctx.taskTitle = resultText;
  await taskBoardPage.clickSearchResult(resultText);
  await taskBoardPage.page.waitForTimeout(500);
});

Then('the page should scroll to the task', async ({ taskCard, ctx }) => {
  const taskByTitle = taskCard.getTaskByTitle(ctx.taskTitle);
  await expect(taskByTitle).toBeInViewport();
});

Then('the task should be visually highlighted', async ({ taskCard, ctx }) => {
  const taskByTitle = taskCard.getTaskByTitle(ctx.taskTitle);
  await expect(taskByTitle).toHaveClass(/highlighted/);
});

Then('the search input should be cleared', async ({ taskBoardPage }) => {
  await expect(taskBoardPage.getSearchField()).toHaveValue('');
});

Then('no search results dropdown should appear', async ({ taskBoardPage, ctx }) => {
  await taskBoardPage.searchForTask(ctx.searchTerm);
  await expect(taskBoardPage.searchResults).toHaveCount(0);
});

Then('the task should appear in search results', async ({ taskBoardPage, ctx }) => {
  const taskTitle = ctx.title;
  await expect(taskBoardPage.searchResults).toContainText(taskTitle);
  await taskBoardPage.searchForTask('');
});

Then('searching for {string} should return no results', async ({ taskBoardPage, ctx }, searchTerm) => {
  await taskBoardPage.searchForTask(searchTerm);
  await expect(taskBoardPage.searchResults).toHaveCount(0);
});
