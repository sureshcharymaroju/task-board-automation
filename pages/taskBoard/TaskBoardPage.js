import BasePage from '../BasePage.js';

class TaskBoardPage extends BasePage {
  async loadPage(baseUrl = 'https://dbaloyverse.github.io/qa-authomation-assignment/') {
    await this.open(baseUrl);
    await this.page.waitForLoadState('networkidle');
  }

  getColumnByName(columnName) {
    return this.page.locator(`app-task-column[title="${columnName}"]`);
  }

  async getColumnCount(columnName) {
    return Number(await this.page.locator(`.board-container [title='${columnName}'] .count`).textContent());
  }

  getSearchField() {
    return this.page.getByRole('textbox', { name: 'Search tasks...' });
  }

  async searchForTask(searchTerm) {
    await this.getSearchField().fill(searchTerm);
    await this.page.waitForTimeout(500);
  }

  get searchResults() {
    return this.page.locator('.search-results');
  }

  async clickSearchResult(resultText) {
    await this.page.locator('.search-results').filter({ hasText: resultText }).first().click();
  }
}

export default TaskBoardPage;
