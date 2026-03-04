# 02 — Your First Test

**What you'll learn:** Every part of a Playwright test explained, and how to write one yourself.

**Time:** ~20 minutes

---

## Anatomy of a Test

```typescript
// 1. Import the tools
import { test, expect } from '@playwright/test';

// 2. Define the test
test('user can see the homepage heading', async ({ page }) => {
//    ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^         ^^^^
//    The test name (describes what it proves)  The browser page object

  // 3. Do something
  await page.goto('https://example.com');

  // 4. Check something
  await expect(page.getByRole('heading')).toBeVisible();
});
```

### Breaking it down

| Part | What it is |
|---|---|
| `test('name', ...)` | Defines one test with a descriptive name |
| `async` | This function contains actions that take time |
| `{ page }` | A fixture — Playwright gives you a fresh browser page |
| `await` | Wait for this action to finish before continuing |
| `page.goto(url)` | Navigate the browser to a URL |
| `expect(...).toBeVisible()` | Assert that something is true |

---

## Understanding `async` / `await`

Browser actions take time — clicking, loading, typing. `async/await` lets JavaScript wait for each action to finish before moving on.

```typescript
// ❌ Without await — all 3 lines run at once before anything loads
page.goto('https://example.com');
page.getByRole('button').click();
expect(page).toHaveURL('/home');

// ✅ With await — each line waits for the previous to complete
await page.goto('https://example.com');        // Wait for page to load
await page.getByRole('button').click();        // Wait for click to register
await expect(page).toHaveURL('/home');         // Wait for URL to change
```

**Rule:** Put `await` before almost every Playwright action.

---

## The `page` Object

`page` represents one browser tab. Through it you do everything:

```typescript
// Navigation
await page.goto('/login');
await page.goBack();
await page.reload();

// Finding elements
page.getByRole('button', { name: 'Submit' })
page.getByLabel('Email')
page.getByText('Welcome')

// Getting info
await page.title()          // Page title
await page.url()            // Current URL
await page.content()        // Full HTML
```

---

## Write Your First Test

Create `tests/first-test.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

test('playwright.dev has the right title', async ({ page }) => {
  // Navigate to the page
  await page.goto('https://playwright.dev/');

  // Check the title contains "Playwright"
  await expect(page).toHaveTitle(/Playwright/);
});

test('playwright.dev has a Get Started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Find the link and click it
  await page.getByRole('link', { name: 'Get started' }).click();

  // Check we navigated to the right page
  await expect(page).toHaveURL(/intro/);
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
```

Run it:
```bash
npx playwright test tests/first-test.spec.ts --headed
```

The `--headed` flag opens the browser so you can watch it happen.

---

## Good Test Names

Test names should read like sentences that describe what the user can do:

```typescript
// ❌ Vague
test('test1', ...)
test('login test', ...)
test('check form', ...)

// ✅ Descriptive — tells you exactly what it proves
test('user can log in with valid credentials', ...)
test('shows error message when password is wrong', ...)
test('redirects to dashboard after successful login', ...)
```

---

## ✅ Exercise

1. Create `tests/practice.spec.ts`
2. Write a test that goes to `https://playwright.dev/` and checks the main heading says "Playwright enables reliable end-to-end testing..."
3. Write a second test that clicks "Docs" in the navigation and verifies the URL changes
4. Run with `--headed` and watch the browser

**Hint:** Use `page.getByRole('heading')` and `page.getByRole('link', { name: 'Docs' })`

---

→ **Next: [03 — Locators](./03-locators.md)**
