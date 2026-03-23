import { expect } from '@playwright/test';
import { Given, When, Then } from '../fixtures/pageFixtures.js';

When('I click the Add Task button without entering a title', async ({ taskCreationPanel }) => {
  await taskCreationPanel.clickAddTask();
});

Then(/^the (title input|error message) should (display|not display)? ?(an )?error state$/, async ({ taskCreationPanel }, elementType, negation) => {
  const titleError = taskCreationPanel.page.locator('[class*="error"], [class*="invalid"]').first();
  if (negation === 'not display') {
    await expect(titleError).not.toBeVisible();
  } else {
    await expect(titleError).toBeVisible();
  }
});

Then('the error message {string} should be visible', async ({ taskCreationPanel }, errorMessage) => {
  const errorMsg = taskCreationPanel.page.locator('[class*="error"]').filter({ hasText: errorMessage });
  await expect(errorMsg).toBeVisible();
});

Then('no new task should be created', async ({ taskCard }) => {
  const successToast = taskCard.page.locator('text="Task created successfully"');
  await expect(successToast).not.toBeVisible();
});

Given('I have triggered the title validation error', async ({ taskCreationPanel }) => {
  await taskCreationPanel.clickAddTask();
  const errorVisible = await taskCreationPanel.isTitleErrorVisible('Title is required');
  if (!errorVisible) {
    throw new Error('Title validation error was not triggered');
  }
});
