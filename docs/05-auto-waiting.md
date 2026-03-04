# 05 — Auto-Waiting

**What you'll learn:** How Playwright's auto-waiting works and why you should almost never write manual waits.

**Time:** ~15 minutes

---

## The Problem Auto-Waiting Solves

In older test frameworks, you had to guess how long to wait:

```javascript
// Old way — Selenium / basic automation
driver.click('#submit');
driver.sleep(3000);          // Hope 3 seconds is enough 🤞
driver.assertVisible('#success-msg');
```

This is terrible because:
- If the app responds in 0.5s, you wasted 2.5s — **tests are slow**
- If the app is slow one day and takes 3.5s, the test fails — **tests are flaky**

---

## How Playwright Auto-Waits

Before performing any action, Playwright automatically checks:

```
await page.getByRole('button', { name: 'Submit' }).click()
         │
         ├─ Is the element attached to the DOM?
         ├─ Is it visible on screen?
         ├─ Is it not covered by another element?
         ├─ Is it not animating?
         └─ Is it enabled?
              │
              All checks pass → Click happens ✅
              Checks fail → Retry for up to 30s → Then fail with clear error
```

This is built into every action. You get it for free.

---

## ❌ Never Do This

```typescript
// Hardcoded waits — the #1 sign of a bad test suite
await page.click('#submit');
await page.waitForTimeout(2000);  // ← NEVER do this
await expect(page.getByText('Success')).toBeVisible();
```

---

## ✅ Always Do This

```typescript
// Let Playwright handle the waiting
await page.getByRole('button', { name: 'Submit' }).click();
await expect(page.getByText('Success')).toBeVisible(); // Auto-retries until visible
```

The `expect().toBeVisible()` assertion retries automatically. If the success message takes 1.5s to appear, Playwright will keep checking until it appears (up to the timeout).

---

## When You Genuinely Need to Wait

There are a few cases where you need to explicitly wait for something:

### Wait for a URL change

```typescript
// After clicking a link, wait for navigation
await page.getByRole('link', { name: 'Dashboard' }).click();
await page.waitForURL('/dashboard');
```

### Wait for an API response

```typescript
// Wait for a specific API call to complete
const responsePromise = page.waitForResponse('**/api/users');
await page.getByRole('button', { name: 'Load Users' }).click();
await responsePromise;
```

### Wait for a loading spinner to disappear

```typescript
// Wait for the spinner to become hidden
await expect(page.getByTestId('loading-spinner')).toBeHidden();
// Then continue
await expect(page.getByRole('table')).toBeVisible();
```

---

## Adjusting Timeouts

Default action timeout is 30 seconds. Default assertion timeout is 5 seconds. You can adjust:

```typescript
// One specific assertion
await expect(page.getByText('Report ready')).toBeVisible({ timeout: 60000 }); // 60s

// One specific action
await page.getByRole('button').click({ timeout: 10000 }); // 10s

// All tests in config
// playwright.config.ts
export default defineConfig({
  timeout: 60000,           // Max time per test
  expect: {
    timeout: 10000,         // Max time for each assertion
  },
});
```

---

## ✅ Exercise

1. Find `waitForTimeout` in the `tests-examples/` folder
2. Replace each one with a proper `expect().toBeVisible()` or `expect().toBeHidden()` assertion
3. Run the tests and verify they still pass

---

→ **Next: [06 — Hooks & Grouping](./06-hooks-and-grouping.md)**
