import { expect } from '@playwright/test';
import { Given, When, Then } from '../fixtures/pageFixtures.js';

Given(/^I note the (?:current )?(\w+) (?:column )?count(?: for (.+))?$/, async ({ taskColumn, ctx }, action, columns) => {
  if (columns) {
    const columnNames = columns.split(' and ');
    for (const col of columnNames) {
      const count = await taskColumn.getColumnCountFromBadge(col.trim());
      const contextKey = `initial${col.trim().replace(/\s/g, '')}Count`;
      ctx[contextKey] = count;
    }
  } else {
    const count = await taskColumn.getColumnCountFromBadge(action);
    ctx[`initial${action.replace(/\s/g, '')}Count`] = count;
  }
});

Then(/^the (\w+) count should decrease by (\d+)$/, async ({ taskColumn, ctx }, columnName, amount) => {
  const newCount = await taskColumn.getColumnCountFromBadge(columnName);
  const keyName = `initial${columnName.replace(/\s/g, '')}Count`;
  const initialCount = ctx[keyName];
  await expect(newCount).toBe(initialCount - parseInt(amount));
});

Then(/^the (\w+) count should increase by (\d+)$/, async ({ taskColumn, ctx }, columnName, amount) => {
  const newCount = await taskColumn.getColumnCountFromBadge(columnName);
  const keyName = `initial${columnName.replace(/\s/g, '')}Count`;
  const initialCount = ctx[keyName];
  await expect(newCount).toBe(initialCount + parseInt(amount));
});

When('I delete a task from the Done column', async ({ taskCard }) => {
  const firstTaskTitle = await taskCard.getFirstTaskTitleInColumn('Done');
  await taskCard.deleteTask(firstTaskTitle);
});
