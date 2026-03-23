import BasePage from '../BasePage.js';


class TaskCreationPanel extends BasePage {
  get titleInput() {
    return this.page.getByRole('textbox', { name: 'title' });
  }

  get descriptionInput() {
    return this.page.getByRole('textbox', { name: 'description' });
  }

  get priorityDropdown() {
    return this.page.getByLabel('Priority');
  }

  get addTaskButton() {
    return this.page.getByRole('button', { name: 'Add Task' });
  }

  get titleErrorMessage() {
    return this.page.locator('[class*="error"]').filter({ hasText: 'Title is required' });
  }

  async enterTitle(title) {
    await this.titleInput.fill(title);
  }

  async enterDescription(description) {
    await this.descriptionInput.fill(description);
  }

  async selectPriority(priority) {
    await this.priorityDropdown.selectOption(priority);
  }

  async clickAddTask() {
    await this.addTaskButton.click();
  }

  async isTitleErrorVisible(message) {
    try {
      await this.titleErrorMessage.waitFor({ state: 'visible', timeout: 3000 });
      const errorText = await this.titleErrorMessage.textContent();
      return errorText.includes(message);
    } catch {
      return false;
    }
  }

  async fillTaskForm(taskData) {
    const { title, description, priority } = taskData;
    if (title) await this.enterTitle(title);
    if (description) await this.enterDescription(description);
    if (priority) await this.selectPriority(priority);
  }
}

export default TaskCreationPanel;
