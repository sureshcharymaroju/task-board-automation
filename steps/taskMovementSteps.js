import { expect } from '@playwright/test';
import { Given, When, Then } from '../fixtures/pageFixtures.js';

When(/^I move task "([^"]+)" forward(?: (\d+) times)?$/, async ({ taskCard }, taskTitle, times) => {
  const count = times ? parseInt(times) : 1;
  for (let i = 0; i < count; i++) {
    await taskCard.moveTaskForward(taskTitle);
    if (i < count - 1) await taskCard.page.waitForTimeout(500);
  }
});

When('I move the task forward', async ({ taskCard, ctx }) => {
  const taskTitle = await taskCard.getFirstTaskTitleInColumn('To Do');
  await taskCard.moveTaskForward(taskTitle);
  ctx.title = taskTitle;
});

When('I move the task forward twice', async ({ taskCard, ctx }) => {
  const taskTitle = await taskCard.getFirstTaskTitleInColumn('To Do');
  ctx.title = taskTitle;
  await taskCard.moveTaskForward(taskTitle);
  await taskCard.page.waitForTimeout(1000);
  await taskCard.moveTaskForward(taskTitle);
});

When('I move a task from To Do to In Progress', async ({ taskCard }) => {
  const firstTaskTitle = await taskCard.getFirstTaskTitleInColumn('To Do');
  await taskCard.moveTaskForward(firstTaskTitle);
});

Then('the task should NOT exist in the To Do column', async ({ taskColumn, ctx }, taskTitle) => {
  const title = taskTitle || ctx.title;
  const isInColumn = await taskColumn.isTaskInColumn(title, 'To Do');
  await expect(isInColumn).toBe(false);
});

When('I click the menu button on that task', async ({ taskCard, ctx }) => {
  const taskTitle = await taskCard.getFirstTaskTitleInColumn('Done');
  ctx.title = taskTitle;
  await taskCard.clickTaskMenuButton(taskTitle);
});

Then('only the Delete button should be available', async ({ taskBoardPage, page }) => {
  const deleteButton = page.getByRole('button', { name: 'Delete' });
  await expect(deleteButton).toBeVisible();
});

Then('the {string} button should NOT be visible', async ({ taskBoardPage, ctx }, buttonName) => {
  await expect(
    taskBoardPage.page.locator('.task-card', { hasText: ctx.title }).locator('.task-actions')
  ).not.toContainText(buttonName);
});
