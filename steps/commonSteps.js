import { Given, When, Then } from '../fixtures/pageFixtures.js';
import { expect } from '@playwright/test';

Given('the Task Board page is loaded', async ({ taskBoardPage }) => {
  await taskBoardPage.loadPage();
});

Given('a task exists in the (To Do|In Progress|Done) column', async ({ taskColumn }, columnName) => {
  const count = await taskColumn.getColumnCountFromBadge(columnName);
  if (count === 0) {
    throw new Error(`No tasks exist in ${columnName} column`);
  }
});

Given('a task exists in the To Do column', async ({ taskColumn }) => {
  const todoCount = await taskColumn.getColumnCountFromBadge('To Do');
  if (todoCount === 0) {
    throw new Error('No tasks exist in To Do column');
  }
});

Given('a task exists in the Done column', async ({ taskColumn }) => {
  const doneCount = await taskColumn.getColumnCountFromBadge('Done');
  if (doneCount === 0) {
    throw new Error('No tasks exist in Done column');
  }
});

Then(/^the task(?: "([^"]+)")? should (be|appear) in the (To Do|In Progress|Done) column$/, async ({ taskColumn, ctx }, taskTitle, word, columnName) => {
  const title = taskTitle || ctx.title;
  const isInColumn = await taskColumn.isTaskInColumn(title, columnName);
  if (!isInColumn) {
    throw new Error(`Task "${title}" not found in ${columnName} column`);
  }
});

Then('the task should display {string} priority badge', async ({ taskCard, ctx }, priority) => {
  const { expect } = await import('@playwright/test');
  const priorityBadge = taskCard.getPriorityBadge(ctx.title);
  await expect(priorityBadge).toContainText(priority);
});

Then(
  /^the (To Do|In Progress|Done) (?:column )?count should (increase|decrease) by (\d+)$/,
  async ({ taskBoardPage, ctx }, columnName, action, value) => {
    const change = Number(value);
    const current = await taskBoardPage.getColumnCount(columnName);

    const initialMap = {
      'To Do': ctx.initialToDoCount,
      'In Progress': ctx.initialInProgressCount,
      'Done': ctx.initialDoneCount,
    };

    const initial = initialMap[columnName];

    if (action === 'increase') {
      expect(current).toBe(initial + change);
    } else {
      expect(current).toBe(initial - change);
    }
  }
);

When('I click {string}', async ({taskBoardPage}, elementName) => {
  await taskBoardPage.page.getByText(elementName).click();
});

Given('I note the counts for To Do and In Progress columns', async ({taskBoardPage, ctx}) => {
  ctx.initialToDoCount = await taskBoardPage.getColumnCount('To Do');
  ctx.initialInProgressCount = await taskBoardPage.getColumnCount('In Progress');
});

Given('I note the current To Do column count', async ({taskBoardPage, ctx}) => {
  ctx.initialToDoCount = await taskBoardPage.getColumnCount('To Do');
});