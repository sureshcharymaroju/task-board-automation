import { expect } from '@playwright/test';
import { Given, When, Then } from '../fixtures/pageFixtures.js';

Given('a toast notification is visible', async ({ taskBoardPage, taskCreationPanel, taskCard }) => {
  await taskBoardPage.loadPage();
  await taskCreationPanel.enterTitle('Toast Test Task');
  await taskCreationPanel.clickAddTask();
  await expect(taskCard.successToast).toBeVisible();
});

When('I wait without interacting', async ({ taskBoardPage }) => {
  await taskBoardPage.page.waitForTimeout(5000);
});

Then(/^the (?:toast|loading overlay|banner) should (?:automatically )?disappear$/, async ({ taskBoardPage }) => {
  const toastMessage = taskBoardPage.page.locator('.toast').first();
  await expect(toastMessage).not.toBeVisible({ timeout: 15000 });
});

When('I click the close button on the toast', async ({ taskBoardPage }) => {
  await taskBoardPage.page.locator('.toast-close').click();
});

Then('the toast should immediately disappear', async ({ taskBoardPage }) => {
  const toastMessage = taskBoardPage.page.locator('.toast').first();
  await expect(toastMessage).not.toBeVisible({ timeout: 2000 });
});

Then('the toast should contain message {string}', async ({ taskBoardPage }, message) => {
  const toastMessage = taskBoardPage.page.locator('.toast').first();
  await expect(toastMessage).toContainText(message);
});

Then('the toast should have a close button', async ({ taskBoardPage }) => {
  const toastCloseButton = taskBoardPage.page.locator('.toast-close');
  await expect(toastCloseButton).toBeVisible();
});
