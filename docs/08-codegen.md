# 08 — Codegen (Test Recorder)

**What you'll learn:** How to use Playwright's test recorder as a productivity tool — and what to fix after.

**Time:** ~15 minutes

---

## What is Codegen?

Codegen watches you interact with a browser and writes Playwright code automatically.

```bash
npx playwright codegen https://your-app.com
```

Two windows open:
1. **A real browser** — you interact normally
2. **A code panel** — test code is generated as you click, type, and navigate

---

## What Codegen is Good For

✅ **Discovering locators** — Instead of inspecting the DOM manually, just click the element and see what locator Codegen suggests.

✅ **Getting a starting skeleton** — Record the basic flow, then improve it.

✅ **Exploring an unfamiliar app** — Quickly understand what's on the page.

---

## Before & After — Always Clean Up Codegen Output

Codegen output is a starting point, not finished code. Here's what raw output looks like vs. cleaned up:

### Raw Codegen Output
```typescript
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await page.locator('#root div').nth(2).click();
  await page.getByPlaceholder('Email').click();
  await page.getByPlaceholder('Email').fill('admin@test.com');
  await page.getByPlaceholder('Email').press('Tab');
  await page.getByPlaceholder('Password').fill('password123');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForTimeout(1000);
  await page.locator('.dashboard-content').click();
});
```

### Problems with the raw output:
- Test name is just `'test'` — meaningless
- `page.locator('#root div').nth(2).click()` — what is this clicking? Fragile.
- `.click()` on the email field — unnecessary, just fill it
- `.press('Tab')` — unnecessary
- `waitForTimeout(1000)` — hardcoded wait, remove this
- `.click()` at the end — what is this for? Probably accidental
- No assertions — we never check anything worked!

### Cleaned Up Version
```typescript
import { test, expect } from '@playwright/test';

test('user can log in with valid credentials', async ({ page }) => {
  await page.goto('/login');

  // Fill in the login form
  await page.getByLabel('Email').fill('admin@test.com');
  await page.getByLabel('Password').fill('password123');
  await page.getByRole('button', { name: 'Sign In' }).click();

  // Verify successful login
  await expect(page).toHaveURL('/dashboard');
  await expect(page.getByText('Welcome, Admin')).toBeVisible();
});
```

**What changed:**
1. ✅ Descriptive test name
2. ✅ Removed unnecessary `.click()` on input
3. ✅ Removed unnecessary `.press('Tab')`
4. ✅ Removed `waitForTimeout`
5. ✅ Used `getByLabel` instead of fragile CSS
6. ✅ Added assertions to verify the test outcome

---

## Codegen Options

```bash
# Record against a specific URL
npx playwright codegen https://example.com

# Save the output to a file
npx playwright codegen --output tests/recorded.spec.ts https://example.com

# Use a specific browser
npx playwright codegen --browser firefox https://example.com

# Emulate a mobile device
npx playwright codegen --device "iPhone 13" https://example.com
```

---

## Using Codegen Just for Locators

You don't have to record a full test. Use Codegen just to find locators:

1. Run `npx playwright codegen https://your-app.com`
2. Click the element you want to target
3. Copy just the locator from the code panel
4. Close Codegen and write your test manually

---

## ✅ Exercise

1. Run `npx playwright codegen https://demo.playwright.dev/todomvc`
2. Record: adding a todo, marking it complete, deleting it
3. Save the output
4. Apply the cleanup checklist to the raw output
5. Add proper assertions (item appears, item has strikethrough, item is removed)

---

→ **Next: [09 — Configuration](./09-configuration.md)**
