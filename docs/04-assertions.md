# 04 — Assertions

**What you'll learn:** How to verify your app is working correctly using Playwright's built-in assertions.

**Time:** ~20 minutes

---

## What is an Assertion?

An assertion is a check. It says: "I expect this to be true. If it's not, fail the test."

```typescript
// "I expect the page URL to be /dashboard"
await expect(page).toHaveURL('/dashboard');

// "I expect this element to be visible"
await expect(page.getByText('Welcome back!')).toBeVisible();
```

If the assertion fails, the test stops and reports exactly what was expected vs. what actually happened.

---

## Auto-Retry — Why Playwright Assertions Don't Flake

Unlike a simple `if` check, Playwright assertions **retry automatically** for up to 5 seconds (configurable).

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│   expect(locator).toBeVisible()                             │
│                                                             │
│   t=0ms    Check... element not found. Retry.              │
│   t=100ms  Check... element not found. Retry.              │
│   t=500ms  Check... element found! ✅ Pass                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

This eliminates most "flaky test" problems where tests fail because the app was still loading.

---

## Page Assertions

```typescript
// Check the URL (exact)
await expect(page).toHaveURL('https://myapp.com/dashboard');

// Check the URL (partial match with regex)
await expect(page).toHaveURL(/dashboard/);

// Check the page title
await expect(page).toHaveTitle('My App — Dashboard');
await expect(page).toHaveTitle(/Dashboard/);
```

---

## Visibility Assertions

```typescript
// Is the element visible on screen?
await expect(page.getByText('Login Successful')).toBeVisible();

// Is the element hidden (or not in DOM)?
await expect(page.getByText('Error message')).toBeHidden();

// Is the element in the DOM (even if hidden)?
await expect(page.getByTestId('spinner')).toBeAttached();
```

---

## Form & Input Assertions

```typescript
// Check what's typed in an input
await expect(page.getByLabel('Email')).toHaveValue('user@test.com');

// Check a checkbox is checked
await expect(page.getByLabel('Remember me')).toBeChecked();

// Check a button is enabled
await expect(page.getByRole('button', { name: 'Submit' })).toBeEnabled();

// Check a button is disabled
await expect(page.getByRole('button', { name: 'Submit' })).toBeDisabled();
```

---

## Text Content Assertions

```typescript
// Exact text match
await expect(page.getByRole('heading')).toHaveText('Welcome Back');

// Contains text (partial match)
await expect(page.getByRole('heading')).toContainText('Welcome');

// Input placeholder
await expect(page.getByLabel('Search')).toHaveAttribute('placeholder', 'Search products...');
```

---

## Count Assertions

```typescript
// Are there exactly 5 product cards?
await expect(page.locator('.product-card')).toHaveCount(5);

// Is the list empty?
await expect(page.getByRole('listitem')).toHaveCount(0);
```

---

## The `not` Modifier

Any assertion can be negated:

```typescript
await expect(page.getByText('Error')).not.toBeVisible();
await expect(page.getByRole('button')).not.toBeDisabled();
await expect(page).not.toHaveURL('/login'); // We should have left login
```

---

## Soft Assertions — Collect All Failures

Normal assertions stop the test on first failure. Soft assertions continue and report all failures at the end:

```typescript
test('profile page has all required fields', async ({ page }) => {
  await page.goto('/profile');

  // These won't stop the test if they fail
  await expect.soft(page.getByText('John Doe')).toBeVisible();
  await expect.soft(page.getByText('john@example.com')).toBeVisible();
  await expect.soft(page.getByRole('button', { name: 'Edit Profile' })).toBeEnabled();

  // This will stop the test if it fails
  await expect(page).toHaveURL('/profile');
});
// If soft assertions fail, you see ALL of them in the report
```

Use soft assertions when checking multiple independent things on the same page.

---

## Common Mistakes

```typescript
// ❌ Don't use JS truthy checks — no retry, no good error message
const isVisible = await page.getByText('Success').isVisible();
expect(isVisible).toBe(true); // Less helpful error: "Expected false to be true"

// ✅ Use Playwright's expect — retries + descriptive errors
await expect(page.getByText('Success')).toBeVisible();
// Better error: "Expected element to be visible, but it was hidden"


// ❌ Don't assert on raw text with evaluate — fragile
const text = await page.evaluate(() => document.title);
expect(text).toBe('Dashboard');

// ✅ Use the built-in assertion
await expect(page).toHaveTitle('Dashboard');
```

---

## ✅ Exercise

Write tests that use at least 5 different assertion types against `https://playwright.dev/`:

1. Assert the page title
2. Assert the URL
3. Assert a heading is visible
4. Assert a link exists
5. Assert some text is NOT visible (pick text that shouldn't be on the page)

---

→ **Next: [05 — Auto-Waiting](./05-auto-waiting.md)**
