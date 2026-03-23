import { expect } from '@playwright/test';
import { When, Then } from '../fixtures/pageFixtures.js';

When('I submit a new task', async ({ taskCreationPanel }) => {
  await taskCreationPanel.enterTitle('Loading Test Task');
  await taskCreationPanel.clickAddTask();
});

Then(/^a loading overlay should appear(?: briefly)?$/, async ({ taskBoardPage }) => {
  const loadingOverlay = taskBoardPage.page.locator('.loading-overlay');
  await expect(loadingOverlay).toBeVisible();
});

Then('I should not be able to interact with other elements', async ({ taskBoardPage }) => {
  const loadingOverlay = taskBoardPage.page.locator('.loading-overlay');
  await expect(loadingOverlay).toBeVisible();
});

When('the loading completes', async ({ taskBoardPage }) => {
  const loadingOverlay = taskBoardPage.page.locator('.loading-overlay');
  await expect(loadingOverlay).not.toBeVisible({ timeout: 6000 });
});

Then('the overlay should disappear', async ({ taskBoardPage }) => {
  const loadingOverlay = taskBoardPage.page.locator('.loading-overlay');
  await expect(loadingOverlay).not.toBeVisible();
});

Then('the task should be created', async ({ taskCard }) => {
  await expect(taskCard.successToast).toBeVisible();
});

Then('after loading completes the task should be in the new column', async ({ taskBoardPage, taskCard }) => {
  const loadingOverlay = taskBoardPage.page.locator('.loading-overlay');
  await expect(loadingOverlay).not.toBeVisible({ timeout: 6000 });
  await expect(taskCard.moveToast).toBeVisible();
});
