# 🎭 Playwright Complete Beginner's Guide

> **What is Playwright?**
> Playwright is a free, open-source tool by Microsoft that lets you automate web browsers. Think of it as a robot that can open a browser, click buttons, fill in forms, and check that everything on a website works correctly — automatically.

---

## 📚 Table of Contents

1. [Before You Begin — Prerequisites](#1-before-you-begin--prerequisites)
2. [Installation & Project Setup](#2-installation--project-setup)
3. [Understanding the Project Structure](#3-understanding-the-project-structure)
4. [Your First Test](#4-your-first-test)
5. [Running Tests](#5-running-tests)
6. [Codegen — The Test Recorder](#6-codegen--the-test-recorder)
7. [Locators — Finding Elements on the Page](#7-locators--finding-elements-on-the-page)
8. [Auto-Waiting — No More Sleep Statements](#8-auto-waiting--no-more-sleep-statements)
9. [Assertions — Checking That Things Work](#9-assertions--checking-that-things-work)
10. [Hooks — Setup and Cleanup](#10-hooks--setup-and-cleanup)
11. [Debugging Your Tests](#11-debugging-your-tests)
12. [Best Practices](#12-best-practices)
13. [What to Practice](#13-what-to-practice)
14. [Next Steps](#14-next-steps)

---

## 1. Before You Begin — Prerequisites

Before installing Playwright, make sure you have the following:

| Requirement | Version | How to Check |
|---|---|---|
| **Node.js** | v18 or higher | `node --version` |
| **npm** | v8 or higher | `npm --version` |
| **A code editor** | VS Code recommended | — |

> 💡 **Don't have Node.js?** Download it from [nodejs.org](https://nodejs.org). Install the LTS version.

---

## 2. Installation & Project Setup

### Step 1 — Create a new project folder

```bash
mkdir my-playwright-project
cd my-playwright-project
```

### Step 2 — Initialize Playwright

```bash
npm init playwright@latest
```

You'll be asked a few questions. Here's what to choose as a beginner:

```
✔ Do you want to use TypeScript or JavaScript?   › TypeScript
✔ Where to put your end-to-end tests?            › tests
✔ Add a GitHub Actions workflow?                 › false (for now)
✔ Install Playwright browsers?                   › true ✅
```

> ✅ Always say **yes** to installing browsers. Playwright needs Chromium, Firefox, and WebKit to run tests.

### What just happened?

Playwright just:
- Created your project files
- Downloaded 3 browsers (Chromium, Firefox, Safari/WebKit)
- Created a sample test for you

---

## 3. Understanding the Project Structure

After setup, your project looks like this:

```
my-playwright-project/
│
├── tests/                        ← Your test files go here
│   └── example.spec.ts           ← A sample test Playwright created
│
├── tests-examples/               ← More sample tests for reference
│   └── demo-todo-app.spec.ts
│
├── playwright.config.ts          ← Main configuration file
├── package.json                  ← Project dependencies
└── node_modules/                 ← Installed packages (don't touch)
```

### The Config File — `playwright.config.ts`

This is where you control how tests run. Here's a simplified version:

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',          // Where are your tests?
  
  use: {
    baseURL: 'http://localhost:3000',  // Your app's base URL
    headless: true,                    // Run without opening browser (faster)
    screenshot: 'only-on-failure',     // Capture screenshot when test fails
    trace: 'on-first-retry',           // Record trace on retry (for debugging)
  },
  
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox',  use: { browserName: 'firefox'  } },
    { name: 'webkit',   use: { browserName: 'webkit'   } },
  ],
});
```

> 💡 **`baseURL`**: If you set this, you can write `page.goto('/login')` instead of `page.goto('http://localhost:3000/login')` in every test.

---

## 4. Your First Test

### Create a new test file

In the `tests/` folder, create `mytest.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

test('homepage has correct title', async ({ page }) => {
  // 1. Open the page
  await page.goto('https://example.com');

  // 2. Check the title
  await expect(page).toHaveTitle(/Example Domain/);
});
```

### Breaking this down line by line

| Line | What it does |
|---|---|
| `import { test, expect }` | Brings in the tools needed to write and check tests |
| `test('...', async ({ page }) =>` | Defines a test with a name and gives you a `page` to control the browser |
| `await page.goto(...)` | Opens a URL in the browser |
| `await expect(page).toHaveTitle(...)` | Checks that the page title matches |

> 💡 **`async/await`**: Most Playwright actions are *asynchronous* (they take time). `await` tells the code to wait until that action finishes before moving on.

---

## 5. Running Tests

### Common commands

```bash
# Run all tests (headless — no visible browser)
npx playwright test

# Run with a visible browser window
npx playwright test --headed

# Run with the interactive UI (great for beginners!)
npx playwright test --ui

# Run only one specific file
npx playwright test tests/mytest.spec.ts

# Run only tests whose name matches a keyword
npx playwright test --grep "login"

# Run only in one browser
npx playwright test --project=chromium
```

### Understanding test output

```
Running 1 test using 1 worker

  ✓  1 [chromium] › mytest.spec.ts:3 › homepage has correct title (1.2s)

  1 passed (3.1s)
```

- **✓** = Test passed
- **✗** or **×** = Test failed
- The time shown is how long the test took

### Viewing the HTML Report

After tests run, Playwright generates a report:

```bash
npx playwright show-report
```

This opens a browser showing pass/fail results, screenshots, and error messages.

---

## 6. Codegen — The Test Recorder

Codegen is like a screen recorder — but for code. It watches what you do in the browser and **writes the test code for you**.

### How to use it

```bash
npx playwright codegen https://example.com
```

Two windows open:
1. **A browser** — interact with your app normally (click, type, etc.)
2. **A code panel** — code is generated automatically as you interact

### Example generated code

```typescript
await page.goto('https://myapp.com/login');
await page.getByLabel('Email').fill('user@test.com');
await page.getByLabel('Password').fill('mypassword');
await page.getByRole('button', { name: 'Sign in' }).click();
await expect(page).toHaveURL('/dashboard');
```

> ⚠️ **Codegen is a starting point, not the final product.** Always review and clean up the generated code. Remove unnecessary steps and add meaningful assertions.

---

## 7. Locators — Finding Elements on the Page

A **locator** is how Playwright finds a specific element (button, input, text, etc.) on a page so it can interact with it.

### The Golden Rule

> Always prefer locators that reflect what the **user sees**, not what the developer built.

### Locator priority (best → last resort)

#### 1. `getByRole()` ⭐ — Best choice

Finds elements by their ARIA role and accessible name (what screen readers would say).

```typescript
// Click a button called "Submit"
await page.getByRole('button', { name: 'Submit' }).click();

// Click a link called "Learn More"
await page.getByRole('link', { name: 'Learn More' }).click();

// Find a heading
await page.getByRole('heading', { name: 'Welcome Back' });

// Common roles: button, link, textbox, checkbox, radio, combobox, heading, img
```

#### 2. `getByLabel()` — For form inputs

Finds input fields by their associated `<label>` text.

```typescript
await page.getByLabel('Email').fill('user@test.com');
await page.getByLabel('Password').fill('secret123');
await page.getByLabel('Subscribe to newsletter').check();
```

#### 3. `getByPlaceholder()` — For inputs with placeholder text

```typescript
await page.getByPlaceholder('Enter your email').fill('user@test.com');
```

#### 4. `getByText()` — For visible text content

```typescript
await page.getByText('Welcome to the app').click();
await expect(page.getByText('Login successful')).toBeVisible();
```

#### 5. `getByTestId()` — When developers add test IDs

Requires the HTML to have `data-testid` attributes:

```html
<button data-testid="submit-btn">Submit</button>
```

```typescript
await page.getByTestId('submit-btn').click();
```

#### 6. `locator()` with CSS — Last resort

Only use when none of the above work:

```typescript
await page.locator('#submit-button').click();      // by ID
await page.locator('.btn-primary').click();         // by class
await page.locator('input[type="email"]').fill(''); // by attribute
```

#### ❌ Avoid XPath

```typescript
// Don't do this — fragile and unreadable
await page.locator('//div[@class="container"]/button[2]').click();
```

### Chaining locators

You can narrow down elements by chaining:

```typescript
// Find a "Delete" button inside a specific row
await page.getByRole('row', { name: 'John Doe' })
          .getByRole('button', { name: 'Delete' })
          .click();
```

---

## 8. Auto-Waiting — No More Sleep Statements

One of Playwright's best features: it **automatically waits** for elements to be ready before acting on them.

### What Playwright waits for automatically

Before clicking, typing, or checking, Playwright waits until the element is:

- ✅ Attached to the DOM
- ✅ Visible on screen
- ✅ Not animating (stable)
- ✅ Enabled (not disabled)
- ✅ Not covered by another element

### ❌ BAD — Hardcoded waits (never do this)

```typescript
await page.click('#submit');
await page.waitForTimeout(3000); // Waits 3 seconds — slow & unreliable!
await expect(page.getByText('Success')).toBeVisible();
```

**Why this is bad:** If the success message appears in 0.5s, you waste 2.5s. If it takes 4s, the test fails. It's both slow AND fragile.

### ✅ GOOD — Let Playwright wait smartly

```typescript
await page.getByRole('button', { name: 'Submit' }).click();
// Playwright will automatically wait for the success message to appear
await expect(page.getByText('Success')).toBeVisible();
```

### When you might need to wait manually

There are rare cases where you need to wait for specific conditions:

```typescript
// Wait for a URL change
await page.waitForURL('/dashboard');

// Wait for an element to be hidden
await expect(page.getByText('Loading...')).toBeHidden();

// Wait for a network request to finish
await page.waitForResponse('**/api/users');
```

---

## 9. Assertions — Checking That Things Work

Assertions are checks — they verify that your app is behaving correctly. If an assertion fails, the test fails.

> 💡 Playwright assertions **auto-retry** for up to 5 seconds by default. If the condition isn't met immediately, it keeps checking until timeout. This eliminates most flakiness.

### Page Assertions

```typescript
// Check the URL
await expect(page).toHaveURL('/dashboard');
await expect(page).toHaveURL(/dashboard/);  // Using regex

// Check the page title
await expect(page).toHaveTitle('My App - Dashboard');
await expect(page).toHaveTitle(/Dashboard/);
```

### Element Visibility

```typescript
// Is the element visible?
await expect(page.getByText('Welcome, John')).toBeVisible();

// Is the element hidden?
await expect(page.getByText('Loading...')).toBeHidden();

// Does the element exist in the DOM?
await expect(page.getByTestId('spinner')).toBeAttached();
```

### Form & Input Assertions

```typescript
// Check input value
await expect(page.getByLabel('Email')).toHaveValue('user@test.com');

// Is a checkbox checked?
await expect(page.getByLabel('Remember me')).toBeChecked();

// Is a button disabled?
await expect(page.getByRole('button', { name: 'Submit' })).toBeDisabled();

// Is a button enabled?
await expect(page.getByRole('button', { name: 'Submit' })).toBeEnabled();
```

### Text Content

```typescript
// Exact text match
await expect(page.getByRole('heading')).toHaveText('Welcome Back');

// Partial text match
await expect(page.getByRole('heading')).toContainText('Welcome');
```

### Count Assertions

```typescript
// Are there exactly 5 items in a list?
await expect(page.locator('.product-card')).toHaveCount(5);
```

### Soft Assertions — Continue even when one fails

Normal assertions stop the test immediately on failure. Soft assertions collect all failures and report them at the end:

```typescript
test('check multiple things', async ({ page }) => {
  await page.goto('/profile');

  // These won't stop the test if they fail
  await expect.soft(page.getByText('John Doe')).toBeVisible();
  await expect.soft(page.getByText('john@example.com')).toBeVisible();
  await expect.soft(page.getByRole('button', { name: 'Edit' })).toBeEnabled();

  // This will stop the test if it fails
  await expect(page).toHaveURL('/profile');
});
```

---

## 10. Hooks — Setup and Cleanup

Hooks let you run code **before** or **after** tests — great for navigating to a page, logging in, or cleaning up data.

### Types of hooks

| Hook | Runs... |
|---|---|
| `test.beforeAll` | Once before all tests in the file |
| `test.beforeEach` | Before **each** test |
| `test.afterEach` | After **each** test |
| `test.afterAll` | Once after all tests in the file |

### Example — `beforeEach`

```typescript
import { test, expect } from '@playwright/test';

test.describe('Dashboard Tests', () => {

  test.beforeEach(async ({ page }) => {
    // Navigate to the app before each test
    await page.goto('https://myapp.com/login');
    await page.getByLabel('Email').fill('admin@test.com');
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page).toHaveURL('/dashboard'); // Make sure login worked
  });

  test('shows user name on dashboard', async ({ page }) => {
    // We're already logged in thanks to beforeEach!
    await expect(page.getByText('Welcome, Admin')).toBeVisible();
  });

  test('can navigate to settings', async ({ page }) => {
    // We're already logged in thanks to beforeEach!
    await page.getByRole('link', { name: 'Settings' }).click();
    await expect(page).toHaveURL('/settings');
  });

});
```

### `test.describe` — Grouping related tests

```typescript
test.describe('Login Page', () => {
  test('shows error with wrong password', async ({ page }) => { ... });
  test('shows error with empty email', async ({ page }) => { ... });
  test('redirects to dashboard on success', async ({ page }) => { ... });
});

test.describe('Sign Up Page', () => {
  test('creates new account', async ({ page }) => { ... });
  test('shows error if email already exists', async ({ page }) => { ... });
});
```

---

## 11. Debugging Your Tests

When tests fail, Playwright gives you powerful tools to figure out why.

### Option 1 — UI Mode (Recommended for Beginners)

```bash
npx playwright test --ui
```

This opens a visual interface where you can:
- See all your tests in a sidebar
- Run individual tests with one click
- Watch the browser as the test runs
- Inspect each step and see what happened
- View screenshots and videos

### Option 2 — Debug Mode (Step Through Tests)

```bash
npx playwright test --debug
```

Or for a specific test:

```bash
npx playwright test tests/mytest.spec.ts --debug
```

The Playwright Inspector opens. You can:
- Click **▶ Step** to execute one action at a time
- Hover over elements to see their locators
- See the browser state at each step

### Option 3 — Trace Viewer (Post-Mortem Analysis)

Enable traces in `playwright.config.ts`:

```typescript
use: {
  trace: 'on-first-retry',  // Capture trace when a test is retried
  // Or: 'on'              // Always capture
  // Or: 'retain-on-failure' // Capture only for failed tests
}
```

After a failure, view the trace:

```bash
npx playwright show-trace test-results/path-to-trace.zip
```

The Trace Viewer shows you:
- 📸 **Screenshots** at every action
- 🌐 **Network requests** made
- 🖥️ **Console logs**
- 📜 **DOM snapshots** (inspect the HTML at any point)
- ⏱️ **Timeline** of all events

### Option 4 — `page.pause()` — Freeze the browser mid-test

Add this anywhere in your test to pause execution:

```typescript
test('debugging example', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('user@test.com');
  
  await page.pause(); // ← Browser freezes here, Inspector opens
  
  await page.getByRole('button', { name: 'Login' }).click();
});
```

> ⚠️ Remember to remove `page.pause()` before committing your code!

### Reading Error Messages

When a test fails, Playwright shows:

```
Error: Timed out 5000ms waiting for expect(locator).toBeVisible()

Locator: getByRole('button', { name: 'Submit' })
Expected: visible
Received: <element(s) not found>

  at tests/mytest.spec.ts:12:45
```

This tells you:
- **What failed**: Waiting for the button to be visible
- **What it was looking for**: A button named "Submit"
- **What it found**: Nothing (element not found)
- **Where in code**: Line 12 of your test file

---

## 12. Best Practices

### ✅ Do's

| Practice | Why |
|---|---|
| **One scenario per test** | Easier to understand, debug, and maintain |
| **Independent tests** | Each test should work on its own — no relying on previous tests |
| **Use `getByRole` first** | Most resilient to UI changes |
| **Use `test.describe`** | Group related tests together |
| **Use `beforeEach` for repeated setup** | Avoids code duplication |
| **Keep tests small and focused** | Less than 20-30 lines is ideal |
| **Name tests clearly** | `'shows error when password is wrong'` beats `'test3'` |

### ❌ Don'ts

```typescript
// ❌ Don't use hardcoded waits
await page.waitForTimeout(3000);

// ❌ Don't put everything in one test
test('test the whole app', async ({ page }) => {
  // 300 lines of code here...
});

// ❌ Don't use fragile CSS selectors when better options exist
await page.locator('.btn.btn-primary.mt-2').click();

// ❌ Don't make tests depend on each other
test('test 2 assumes test 1 ran first', async ({ page }) => {
  // This will fail if run in isolation!
});
```

### ✅ A well-structured test file

```typescript
import { test, expect } from '@playwright/test';

test.describe('User Login', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('successfully logs in with valid credentials', async ({ page }) => {
    await page.getByLabel('Email').fill('user@example.com');
    await page.getByLabel('Password').fill('correctpassword');
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page).toHaveURL('/dashboard');
    await expect(page.getByText('Welcome back!')).toBeVisible();
  });

  test('shows error message with wrong password', async ({ page }) => {
    await page.getByLabel('Email').fill('user@example.com');
    await page.getByLabel('Password').fill('wrongpassword');
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveURL('/login'); // Still on login page
  });

  test('disables sign in button when fields are empty', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeDisabled();
  });

});
```

---

## 13. What to Practice

Work through these exercises in order:

### 🟢 Beginner exercises

1. **Write a title test** — Navigate to any website and check its title
2. **Write a login test** — Fill in a form and assert a redirect happens
3. **Use codegen** — Record a test on a real website
4. **Add `beforeEach`** — Refactor your login test to use hooks
5. **Intentionally break a locator** — Change `'Submit'` to `'Submitt'` and observe the error

### 🟡 Intermediate exercises

6. **Enable traces** — Add `trace: 'on-first-retry'` to your config and view a trace
7. **Test a form with validation** — Check for error messages when fields are empty or invalid
8. **Test navigation** — Check that clicking links takes you to the right pages
9. **Count items** — Check that a list has the correct number of items
10. **Use `test.describe`** — Group 3+ related tests together

### 🔴 Challenge exercises

11. **Build a Page Object Model** — Refactor your tests to use a `LoginPage` class
12. **Test an API endpoint** — Use `request` fixture to call an API and check the response
13. **Mock a network call** — Use `page.route()` to intercept and fake an API response
14. **Run in parallel** — Configure tests to run across multiple browsers simultaneously

---

## 14. Next Steps

Once you're comfortable with the basics, explore these topics:

### 📦 Page Object Model (POM)

Organize test code into reusable classes. Instead of repeating login steps in every test, write them once:

```typescript
// pages/LoginPage.ts
export class LoginPage {
  constructor(private page: Page) {}

  async login(email: string, password: string) {
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Sign in' }).click();
  }
}

// tests/dashboard.spec.ts
const loginPage = new LoginPage(page);
await loginPage.login('user@test.com', 'password');
```

### 🌐 API Testing

Playwright can test APIs directly — no browser needed:

```typescript
test('GET /api/users returns 200', async ({ request }) => {
  const response = await request.get('/api/users');
  expect(response.status()).toBe(200);
  
  const body = await response.json();
  expect(body).toHaveProperty('users');
});
```

### 🎭 Network Mocking

Intercept and fake API responses to test edge cases:

```typescript
await page.route('**/api/products', route => {
  route.fulfill({
    status: 200,
    body: JSON.stringify({ products: [] }), // Pretend no products exist
  });
});
```

### 📱 Mobile Emulation

```typescript
test('mobile layout looks correct', async ({ browser }) => {
  const context = await browser.newContext({
    ...devices['iPhone 13'],
  });
  const page = await context.newPage();
  await page.goto('/');
});
```

### 🔄 CI/CD Integration

Run tests automatically on every code push using GitHub Actions:

```yaml
# .github/workflows/playwright.yml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npx playwright test
```

---

## 🔖 Quick Reference Cheat Sheet

```typescript
// Navigation
await page.goto('https://example.com');
await page.goto('/login');                     // with baseURL set

// Locators
page.getByRole('button', { name: 'Submit' })
page.getByLabel('Email')
page.getByText('Welcome')
page.getByPlaceholder('Enter email')
page.getByTestId('submit-btn')

// Actions
await locator.click();
await locator.fill('text');
await locator.check();
await locator.selectOption('value');
await locator.hover();
await locator.press('Enter');

// Assertions
await expect(page).toHaveURL('/dashboard');
await expect(page).toHaveTitle('My App');
await expect(locator).toBeVisible();
await expect(locator).toBeHidden();
await expect(locator).toBeEnabled();
await expect(locator).toBeDisabled();
await expect(locator).toHaveText('Hello');
await expect(locator).toContainText('Hell');
await expect(locator).toHaveValue('input value');
await expect(locator).toBeChecked();
await expect(locator).toHaveCount(5);

// Running tests
npx playwright test                 // Run all tests
npx playwright test --ui            // Interactive UI mode
npx playwright test --headed        // Visible browser
npx playwright test --debug         // Debug mode
npx playwright test --grep "login"  // Filter by name
npx playwright show-report          // View HTML report
```

---

*Built with ❤️ for Playwright beginners. Happy testing!*
