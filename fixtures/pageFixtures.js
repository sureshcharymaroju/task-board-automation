import { test as base } from 'playwright-bdd';
import { createBdd } from 'playwright-bdd';

// Import page objects
import TaskBoardPage from '../pages/taskBoard/TaskBoardPage.js';
import TaskCreationPanel from '../pages/taskBoard/TaskCreationPanel.js';
import TaskCard from '../pages/taskBoard/TaskCard.js';
import TaskColumn from '../pages/taskBoard/TaskColumn.js';

/**
 * Fixtures for Playwright BDD tests
 * Provides page objects as fixtures to be injected into step definitions
 */
export const test = base.extend({
  /**
   * taskBoardPage fixture
   * Initializes and provides TaskBoardPage instance (dashboard & navigation)
   */
  taskBoardPage: async ({ page }, use) => {
    const taskBoardPage = new TaskBoardPage(page);
    await use(taskBoardPage);
  },

  /**
   * taskCreationPanel fixture
   * Initializes and provides TaskCreationPanel instance (form inputs)
   */
  taskCreationPanel: async ({ page }, use) => {
    const taskCreationPanel = new TaskCreationPanel(page);
    await use(taskCreationPanel);
  },

  /**
   * taskCard fixture
   * Initializes and provides TaskCard instance (task operations)
   */
  taskCard: async ({ page }, use) => {
    const taskCard = new TaskCard(page);
    await use(taskCard);
  },

  /**
   * taskColumn fixture
   * Initializes and provides TaskColumn instance (column operations)
   */
  taskColumn: async ({ page }, use) => {
    const taskColumn = new TaskColumn(page);
    await use(taskColumn);
  },

  /**
   * ctx fixture
   * Shared context for storing data between steps
   */
  ctx: async ({}, use) => {
    const ctx = {};
    await use(ctx);
  },

});

export const { Given, When, Then } = createBdd(test);