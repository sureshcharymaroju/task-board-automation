import { expect } from '@playwright/test';
import { Given, When, Then } from '../fixtures/pageFixtures.js';

Given(/^a task "([^"]+)" exists in the (To Do|In Progress|Done) column$/, async ({ taskCard, ctx }, taskTitle, columnName) => {
  const exists = await taskCard.doesTaskExist(taskTitle);
  ctx.title = taskTitle;
  if (!exists) {
    throw new Error(`Task "${taskTitle}" does not exist in ${columnName} column`);
  }
});

When(/^I click the menu button on (?:task )?"([^"]+)"$/, async ({ taskCard }, taskTitle) => {
  await taskCard.clickTaskMenuButton(taskTitle);
});

When('I click the Delete button', async ({ taskBoardPage }) => {
  await taskBoardPage.page.getByRole('button', { name: 'Delete' }).click();
});

When(/^I delete (?:the )?task "([^"]+)"$/, async ({ taskCard }, taskTitle) => {
  await taskCard.deleteTask(taskTitle);
});

Then(/^the task "([^"]+)" should (?:not )?exist on the board$/, async ({ taskCard }, taskTitle) => {
  const task = taskCard.page.locator(`text="${taskTitle}"`);
  await expect(task).not.toBeVisible();
});

Then(/^the task should (?:no longer )?(?:exist|be) (?:visible )?on the board$/, async ({ taskCard, ctx }) => {
  const taskTitle = ctx.title;
  const task = taskCard.page.locator(`text="${taskTitle}"`);
  await expect(task).not.toBeVisible();
});
