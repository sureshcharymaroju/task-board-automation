import BasePage from '../BasePage.js';

class TaskColumn extends BasePage {
  getColumnHeading(columnName) {
    return this.page.locator(`heading:has-text("${columnName}")`);
  }

  getTaskInColumn(taskTitle, columnName) {
    return this.page.locator(`app-task-column[title="${columnName}"]`)
      .locator('.task-card')
      .filter({ hasText: taskTitle });
  }

  async getColumnListSize(columnName) {
    const column = this.page.locator(`app-task-column[title="${columnName}"]`);
    return await column.locator('.task-card').count();
  }

  async getColumnCountFromBadge(columnName) {
    return Number(await this.page.locator(`.board-container [title='${columnName}'] .count`).textContent());
  }

  async isTaskInColumn(taskTitle, columnName = 'To Do') {
    try {
      const taskLocator = this.getTaskInColumn(taskTitle, columnName);
      await taskLocator.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}

export default TaskColumn;
