# 06 — Hooks & Grouping

**What you'll learn:** How to organise tests into groups and share setup/teardown code.

**Time:** ~20 minutes

---

## The Problem — Repeated Code

Without hooks, every test repeats the same setup:

```typescript
// ❌ Copy-pasted setup in every test — messy and hard to maintain
test('can see dashboard', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('admin@test.com');
  await page.getByLabel('Password').fill('password123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL('/dashboard');
  // ... actual test
});

test('can edit profile', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('admin@test.com');
  await page.getByLabel('Password').fill('password123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL('/dashboard');
  // ... actual test
});
```

If the login flow changes, you update it in 10 places. Hooks fix this.

---

## `test.describe` — Grouping Related Tests

```typescript
import { test, expect } from '@playwright/test';

// Group tests that belong together
test.describe('User Profile', () => {

  test('displays user name', async ({ page }) => { ... });
  test('displays user email', async ({ page }) => { ... });
  test('can edit profile picture', async ({ page }) => { ... });

});

test.describe('User Settings', () => {

  test('can change password', async ({ page }) => { ... });
  test('can update notifications', async ({ page }) => { ... });

});
```

Benefits:
- Tests are organised logically
- Hooks inside a `describe` only apply to tests in that group
- Reports show results grouped by describe block

---

## `beforeEach` — Run Before Every Test

```typescript
test.describe('Dashboard', () => {

  // This runs before EACH test in this describe block
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill('admin@test.com');
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page).toHaveURL('/dashboard'); // Confirm login worked
  });

  test('shows welcome message', async ({ page }) => {
    // Already logged in! Just write the actual test.
    await expect(page.getByText('Welcome, Admin')).toBeVisible();
  });

  test('shows user stats', async ({ page }) => {
    // Already logged in!
    await expect(page.getByRole('region', { name: 'Statistics' })).toBeVisible();
  });

});
```

---

## All Four Hook Types

```typescript
test.describe('Example', () => {

  test.beforeAll(async ({ browser }) => {
    // Runs ONCE before all tests in this describe
    // Good for: creating test data, setting up a database
    console.log('Setting up test suite');
  });

  test.beforeEach(async ({ page }) => {
    // Runs before EACH test
    // Good for: navigating to a page, logging in
    await page.goto('/');
  });

  test.afterEach(async ({ page }) => {
    // Runs after EACH test
    // Good for: cleaning up test data, taking a screenshot on failure
    console.log('Test finished');
  });

  test.afterAll(async () => {
    // Runs ONCE after all tests in this describe
    // Good for: deleting test users, cleaning up database
    console.log('All tests done');
  });

  test('test 1', async ({ page }) => { ... });
  test('test 2', async ({ page }) => { ... });

});
```

### Hook execution order for 2 tests:

```
beforeAll
  beforeEach → test 1 → afterEach
  beforeEach → test 2 → afterEach
afterAll
```

---

## Nested `describe` Blocks

You can nest describe blocks for more granular grouping:

```typescript
test.describe('Auth', () => {

  test.describe('Login', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/login');
    });

    test('valid credentials redirect to dashboard', ...);
    test('invalid password shows error', ...);
  });

  test.describe('Register', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/register');
    });

    test('new user can create account', ...);
    test('duplicate email shows error', ...);
  });

});
```

---

## Common Mistake — Shared State Between Tests

Tests should be independent. Never rely on a previous test having run:

```typescript
// ❌ Test 2 depends on Test 1 having added an item
test('add item to cart', async ({ page }) => {
  await page.getByRole('button', { name: 'Add to Cart' }).click();
});

test('cart shows 1 item', async ({ page }) => {
  // This will FAIL if run alone, or if test order changes
  await expect(page.getByTestId('cart-count')).toHaveText('1');
});

// ✅ Each test sets up its own state
test('cart shows item after adding', async ({ page }) => {
  await page.goto('/products');
  await page.getByRole('button', { name: 'Add to Cart' }).first().click();
  await expect(page.getByTestId('cart-count')).toHaveText('1');
});
```

---

## ✅ Exercise

Take this messy test file and refactor it using `describe` and `beforeEach`:

```typescript
// Before: repetitive setup
test('login page has email field', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page.getByRole('link', { name: 'Get started' })).toBeVisible();
});

test('login page has password field', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page.getByRole('link', { name: 'Docs' })).toBeVisible();
});

test('login page has submit button', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page.getByRole('link', { name: 'API' })).toBeVisible();
});
```

---

→ **Next: [07 — Debugging](./07-debugging.md)**
