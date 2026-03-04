# 10 — Best Practices

**What you'll learn:** The rules that separate beginner tests from production-quality tests.

**Time:** ~25 minutes

---

## The 10 Rules

### Rule 1 — One Scenario Per Test

Each test should prove exactly one thing. If it fails, you know exactly what broke.

```typescript
// ❌ Testing everything in one test
test('login page', async ({ page }) => {
  await page.goto('/login');
  await expect(page).toHaveTitle('Login');
  await page.getByLabel('Email').fill('bad-email');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByText('Invalid email')).toBeVisible();
  await page.getByLabel('Email').fill('user@test.com');
  await page.getByLabel('Password').fill('wrongpassword');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByText('Wrong password')).toBeVisible();
  await page.getByLabel('Password').fill('correctpassword');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL('/dashboard');
});

// ✅ One scenario per test
test('shows error for invalid email format', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('not-an-email');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByText('Invalid email')).toBeVisible();
});

test('shows error for wrong password', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('user@test.com');
  await page.getByLabel('Password').fill('wrongpassword');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByText('Wrong password')).toBeVisible();
});

test('redirects to dashboard on successful login', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('user@test.com');
  await page.getByLabel('Password').fill('correctpassword');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL('/dashboard');
});
```

---

### Rule 2 — Tests Must Be Independent

Any test should be runnable on its own, in any order. Never rely on state from a previous test.

```typescript
// ❌ Test 2 requires Test 1 to have run first
test('add product to cart', async ({ page }) => {
  await page.goto('/products');
  await page.getByRole('button', { name: 'Add to Cart' }).first().click();
});

test('cart has 1 item', async ({ page }) => {
  // Fails if run alone — cart is empty!
  await expect(page.getByTestId('cart-count')).toHaveText('1');
});

// ✅ Each test sets up its own state
test('cart shows item count after adding product', async ({ page }) => {
  await page.goto('/products');
  await page.getByRole('button', { name: 'Add to Cart' }).first().click();
  await expect(page.getByTestId('cart-count')).toHaveText('1');
});
```

---

### Rule 3 — Name Tests Like User Stories

```typescript
// ❌ Vague
test('test1', ...)
test('login', ...)
test('form works', ...)

// ✅ Describes the user scenario
test('registered user can log in with correct credentials', ...)
test('displays error message when password is incorrect', ...)
test('disables submit button while form is submitting', ...)
```

The test name should be readable like a sentence. If the test fails, the name tells you exactly what broke.

---

### Rule 4 — Never Use `waitForTimeout`

```typescript
// ❌ Hardcoded wait — slow AND fragile
await page.click('#submit');
await page.waitForTimeout(2000);
await expect(page.getByText('Success')).toBeVisible();

// ✅ Assert what you're waiting for
await page.getByRole('button', { name: 'Submit' }).click();
await expect(page.getByText('Success')).toBeVisible(); // Auto-waits
```

---

### Rule 5 — Use `getByRole` First

```typescript
// ❌ CSS class — breaks when designer renames it
await page.locator('.MuiButton-containedPrimary').click();

// ❌ XPath — unreadable and fragile
await page.locator('//div[@class="form"]/button[1]').click();

// ✅ Role + name — stable and readable
await page.getByRole('button', { name: 'Submit Order' }).click();
```

---

### Rule 6 — Test User-Visible Behaviour, Not Implementation

```typescript
// ❌ Testing implementation detail (class name)
await expect(page.locator('.error-text')).toBeVisible();

// ✅ Testing what the user sees
await expect(page.getByText('Please enter a valid email')).toBeVisible();

// ❌ Testing internal state
const isLoggedIn = await page.evaluate(() => localStorage.getItem('token'));
expect(isLoggedIn).toBeTruthy();

// ✅ Testing what the user experiences
await expect(page).toHaveURL('/dashboard');
await expect(page.getByText('Welcome back')).toBeVisible();
```

---

### Rule 7 — Use `describe` to Group and Organise

```typescript
test.describe('Product Search', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/products');
  });

  test('returns results for valid search term', async ({ page }) => { ... });
  test('shows empty state for no results', async ({ page }) => { ... });
  test('filters results by category', async ({ page }) => { ... });

});
```

---

### Rule 8 — Keep Tests Short

If a test is more than 20-30 lines, it's probably testing too much. Split it up.

Long tests are hard to:
- Read and understand
- Debug when they fail
- Maintain when the app changes

---

### Rule 9 — Use Page Object Model for Complex Apps

When multiple test files interact with the same pages, extract the interactions into a class:

```typescript
// pages/LoginPage.ts
export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Sign in' }).click();
  }

  async getErrorMessage() {
    return this.page.getByRole('alert');
  }
}

// tests/login.spec.ts
test('valid login redirects to dashboard', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('user@test.com', 'password123');
  await expect(page).toHaveURL('/dashboard');
});
```

See this pattern in action in each of the sample apps.

---

### Rule 10 — Make Failure Messages Helpful

When an assertion fails, the error should tell you exactly what happened:

```typescript
// ❌ Custom message that's vague
await expect(count).toBe(5);
// Error: "Expected 3 to equal 5" — what is count? What are we checking?

// ✅ Use descriptive variable names and built-in locators
await expect(page.locator('.product-card')).toHaveCount(5);
// Error: "Expected locator('.product-card') to have count 5, received 3"
// Clear — product cards don't match expected count
```

---

## File Structure for Large Test Suites

```
tests/
├── auth/
│   ├── login.spec.ts
│   └── register.spec.ts
├── dashboard/
│   ├── data-display.spec.ts
│   └── filters.spec.ts
├── checkout/
│   └── checkout-flow.spec.ts
└── pages/                    ← Page Object Models
    ├── LoginPage.ts
    ├── DashboardPage.ts
    └── CheckoutPage.ts
```

---

## ✅ Exercise

Review the tests you've written in previous exercises and apply:
1. Give every test a descriptive name
2. Remove any `waitForTimeout`
3. Check every locator uses `getByRole` or `getByLabel` where possible
4. Make sure each test can run independently

---

→ **Next: [Sample Apps →](../apps/01-auth-app/README.md)** or **[Advanced References →](./99-advanced-references.md)**
