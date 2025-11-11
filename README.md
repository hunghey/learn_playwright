# Sauce Demo Automation Test Suite

Comprehensive Playwright + TypeScript test suite using Page Object Model (POM) for the Sauce Demo e-commerce application.

**URL:** https://www.saucedemo.com/

## Features

- **Page Object Model (POM):** Clean separation of concerns with `BasePage`, `LoginPage`, and `InventoryPage`
- **BasePage:** Reusable common functions for all page interactions
- **Playwright + TypeScript:** Modern automation with full type safety
- **Comprehensive Tests:** 10+ test cases covering valid login, invalid credentials, empty fields, and edge cases
- **Dotenv:** Environment variable management for credentials (never hardcode!)
- **Prettier:** Code formatting consistency
- **Test Fixtures:** Extended Playwright fixtures with custom page objects

## Project Structure

```
learn_playwright/
├── src/
│   └── pages/
│       ├── base.page.ts
│       ├── login.page.ts
│       └── inventory.page.ts
├── tests/
│   ├── base.test.ts              # Test fixtures extending Playwright with custom pages
│   ├── login.spec.ts             # 10 comprehensive login test cases
│   ├── recaptcha.spec.ts         # reCAPTCHA tests (legacy)
│   └── recaptcha-image-helper.ts # Helper for reCAPTCHA image challenge handling
├── .env                          # Environment variables (created from .env.example - DO NOT COMMIT)
├── .env.example                  # Template for environment variables
├── .gitignore                    # Git ignore patterns
├── package.json                  # NPM dependencies and scripts
├── playwright.config.ts          # Playwright test configuration
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # This file
```

## Setup & Installation

### 1. Install Dependencies

```powershell
npm install
npm run prepare  # Installs Playwright browsers
```

### 2. Configure Environment Variables

Copy the example env file and add your credentials:

```powershell
copy .env.example .env
```

**Note:** For Sauce Demo, you can use these standard test accounts:

- `standard_user` / `secret_sauce` (normal experience)
- `locked_out_user` / `secret_sauce` (locked account)
- `problem_user` / `secret_sauce` (UI issues for testing)
- `performance_glitch_user` / `secret_sauce` (slow performance)
- `error_user` / `secret_sauce` (500 errors)

## Running Tests

### Run All Tests (Headless - Parallel)

```powershell
npm test
```

### Run Tests in Headed Mode (Interactive - See Browser)

Headless mode runs tests in the background. Use headed mode to visually see what's happening:

```powershell
npm run test:headed
```

Or manually with playwright:

```powershell
npx playwright test tests/login.spec.ts --headed
```

### Run Tests with Different Reporters

**List Reporter** - Simple text output showing pass/fail:

```powershell
npx playwright test tests/login.spec.ts --reporter=list
```

**HTML Reporter** - Generates interactive HTML report:

```powershell
npx playwright test tests/login.spec.ts --reporter=html
```

### Run Tests in Single Worker Mode (Sequential)

By default, Playwright runs tests in parallel. Use `--workers=1` to run sequentially (slower but useful for debugging):

```powershell
npx playwright test tests/login.spec.ts --headed --workers=1
```

### Run Specific Test File

```powershell
npx playwright test tests/login.spec.ts
```

### Run Specific Test Case by Name

```powershell
npx playwright test -g "TC01"
```

### Common Command Combinations

**Run in headed mode with list reporter:**

```powershell
npx playwright test tests/login.spec.ts --headed --reporter=list
```

**Run single-threaded with verbose output:**

```powershell
npx playwright test tests/login.spec.ts --headed --workers=1
```

**Run all tests headless with HTML report:**

```powershell
npm test && npx playwright show-report
```

**Run specific test case in headed mode:**

```powershell
npx playwright test -g "TC01" --headed
```

## Test Cases

### Login Tests (10 test cases)

| TC#  | Description                              |
| ---- | ---------------------------------------- |
| TC01 | Valid login should navigate to inventory |
| TC02 | Invalid username should show error       |
| TC03 | Invalid password should show error       |
| TC04 | Empty username should show error         |
| TC05 | Empty password should show error         |
| TC06 | Both fields empty should show error      |
| TC07 | Username field clear functionality       |
| TC08 | Password field clear functionality       |
| TC09 | Login page load verification             |
| TC10 | Login button text verification           |

## Code Formatting

```powershell
npm run format
```
