import { expect } from '@playwright/test';
import { When, Then } from '../fixtures/pageFixtures.js';

When(/^I enter "([^"]+)" in the (\w+) field$/, async ({ taskCreationPanel, ctx }, value, fieldName) => {
  if (fieldName === 'title') {
    ctx.title = value;
    await taskCreationPanel.enterTitle(value);
  } else if (fieldName === 'description') {
    await taskCreationPanel.enterDescription(value);
  }
});

When('I select {string} priority', async ({ taskCreationPanel }, priority) => {
  await taskCreationPanel.selectPriority(priority);
});

When('I click the Add Task button', async ({ taskCreationPanel }) => {
  await taskCreationPanel.clickAddTask();
});

Then(/^a success toast should appear(?: with message "([^"]+)")?$/, async ({ taskBoardPage }, expectedMessage) => {
  const toastMessage = taskBoardPage.page.locator('.toast').first();
  await expect(toastMessage).toBeVisible();
  if (expectedMessage) {
    await expect(toastMessage).toContainText(expectedMessage);
  }
});

Then('the task should be created successfully', async ({ taskCard }) => {
  await expect(taskCard.successToast).toBeVisible();
});

When('I create a new task with title {string} and priority {string}', async ({ taskCreationPanel, ctx }, title, priority) => {
  ctx.title = title;
  await taskCreationPanel.fillTaskForm({ title, priority });
  await taskCreationPanel.clickAddTask();
});

When('I create a new task', async ({ taskCreationPanel }) => {
  await taskCreationPanel.enterTitle('Toast Test Task');
  await taskCreationPanel.clickAddTask();
});
