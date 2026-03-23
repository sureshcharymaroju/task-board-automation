# Task Board Automation

Automated Playwright BDD test framework for the Task Board application.

**Quick Links**
- Fixtures: [fixtures/pageFixtures.js](fixtures/pageFixtures.js)
- Page objects: [pages/taskBoard](pages/taskBoard)
- Step definitions: [steps](steps)
- Features: [features](features)

**Prerequisites**
- Node.js >= 18
- npm
- (Optional) Browsers via Playwright: installed automatically on first run or run `npx playwright install`

## Setup
1. Install dependencies

```
npm install
```

2. (Optional) Install Playwright browsers

```
npx playwright install
```

## Running Tests
- Run full test suite:

```
npm test
```

- Run tests and generate Allure report (if configured):

```
npm run test:and:report
npm run open:allure-report
```

- Run a single feature or domain folder:

```
npx playwright test features/taskManagement/
npx playwright test features/search/
```

## Project Structure (high level)
- `features/` — Gherkin feature files organized by domain
- `steps/` — Step definitions organized by domain
- `pages/` — Page objects (component-based under `pages/taskBoard/`)
- `fixtures/` — Playwright BDD fixtures (injects page objects)
- `reports/` — Playwright HTML and Allure results

## Conventions
- Page objects are component-scoped (e.g., `TaskCreationPanel`, `TaskCard`).
- Step files are domain-scoped (e.g., `taskManagement`, `formHandling`, `search`).
- Prefer regex-based generic step patterns to reduce duplication; literal steps may exist for clarity.
- Use `fixtures/pageFixtures.js` to access page object fixtures in steps.

## Troubleshooting
- Error: "Multiple definitions matched scenario step." — remove duplicate literal steps or consolidate with a regex pattern in the corresponding step file under `steps/`.
- Error: "Cannot find module '.../fixtures/pageFixtures.js'" — verify relative import paths in step files (they should be relative to the `steps` file location).
- If tests fail due to stale locators, ensure page object locators are implemented as getters to avoid stale elements.

## Adding New Tests
1. Add Gherkin feature to the appropriate `features/<domain>/` folder.
2. Implement or reuse steps in `steps/<domain>/`; add page object methods in `pages/` if needed.
3. Use fixtures in `fixtures/pageFixtures.js` to access page objects from steps.

## Useful Commands
- Generate BDD test files (used by project): `npx bddgen`
- Show Playwright HTML report:

```
npx playwright show-report reports/playwright-report
```
