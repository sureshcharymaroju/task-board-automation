import { expect } from '@playwright/test';
import { Given, When, Then } from '../fixtures/pageFixtures.js';

Given('I have cleared browser cookies for the application', async ({ page }) => {
  await page.context().clearCookies();
  await page.reload();
});

When('I navigate to the Task Board page', async ({ taskBoardPage }) => {
  await taskBoardPage.loadPage();
});

Then(/^the (cookie )?banner should (appear|be visible|not be visible|disappear)$/, async ({ taskBoardPage }, bannerType, action) => {
  const cookieBanner = taskBoardPage.page.locator('.cookie-banner');
  const shouldBeVisible = ['appear', 'be visible'].includes(action);
  if (shouldBeVisible) {
    await expect(cookieBanner).toBeVisible();
  } else {
    await expect(cookieBanner).not.toBeVisible();
  }
});

Then('the cookie consent banner should appear', async ({ taskBoardPage }) => {
  const cookieBanner = taskBoardPage.page.locator('.cookie-banner');
  await expect(cookieBanner).toBeVisible();
});

Then('the banner should contain Accept and Decline buttons', async ({ taskBoardPage }) => {
  const acceptBtn = taskBoardPage.page.getByRole('button', { name: 'Accept' });
  const declineBtn = taskBoardPage.page.getByRole('button', { name: 'Decline' });
  await expect(acceptBtn).toBeVisible();
  await expect(declineBtn).toBeVisible();
});

Given('the cookie consent banner is visible', async ({ taskBoardPage }) => {
  await taskBoardPage.loadPage();
  const cookieBanner = taskBoardPage.page.locator('.cookie-banner');
  await expect(cookieBanner).toBeVisible();
});

When('I click the Accept button', async ({ taskBoardPage }) => {
  await taskBoardPage.page.getByRole('button', { name: 'Accept' }).click();
});

Then('the banner should not reappear on page refresh', async ({ taskBoardPage }) => {
  await taskBoardPage.page.reload();
  await taskBoardPage.page.waitForTimeout(1000);
  const cookieBanner = taskBoardPage.page.locator('.cookie-banner');
  await expect(cookieBanner).not.toBeVisible();
});

When('I click the Decline button', async ({ taskBoardPage }) => {
  await taskBoardPage.page.getByRole('button', { name: 'Decline' }).click();
});
