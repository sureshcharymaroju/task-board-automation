import BasePage from '../BasePage.js';

class TaskCard extends BasePage {
  getTaskByTitle(title) {
    return this.page.locator('.task-card', {
      has: this.page.locator('.task-title', { hasText: title })
    });
  }

  getTaskMenuButton(taskTitle) {
    return this.page.locator(`text=${taskTitle}`)
      .locator('..').locator('button[title*="menu"], button:has-text("⋮")');
  }

  async clickTaskMenuButton(taskTitle) {
    await this.getTaskMenuButton(taskTitle).click();
    await this.page.waitForTimeout(300);
  }

  get moveForwardButton() {
    return this.page.getByRole('button', { name: /Move Forward/ });
  }

  async clickMoveForwardButton() {
    await this.moveForwardButton.click();
  }

  async moveTaskForward(taskTitle) {
    await this.clickTaskMenuButton(taskTitle);
    await this.clickMoveForwardButton();
  }

  async deleteTask(taskTitle) {
    await this.clickTaskMenuButton(taskTitle);
    await this.page.getByRole('button', { name: 'Delete' }).click();
  }

  async doesTaskExist(taskTitle) {
    try {
      await this.page.locator(`text=${taskTitle}`).waitFor({ state: 'visible', timeout: 2000 });
      return true;
    } catch {
      return false;
    }
  }

  getPriorityBadge(taskTitle) {
    return this.page
      .locator('[class*="task-card"]')
      .filter({ hasText: taskTitle })
      .locator('.priority-badge');
  }

  get successToast() {
    return this.page.locator('text="Task created successfully"');
  }

  get deleteToast() {
    return this.page.locator('text="Task deleted successfully"');
  }

  get moveToast() {
    return this.page.locator('text="Task moved successfully"');
  }

  async getFirstTaskTitleInColumn(columnName) {
    return this.page
      .locator(`app-task-column[title="${columnName}"]`)
      .locator('.task-card')
      .first()
      .locator('.task-title')
      .textContent();
  }
}

export default TaskCard;
