# 09 — Configuration

**What you'll learn:** How to configure Playwright for different environments and use cases.

**Time:** ~20 minutes

---

## The Full Config — Annotated

```typescript
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  // ─── Test Discovery ────────────────────────────────────────────
  testDir: './tests',        // Where to find test files
  testMatch: '**/*.spec.ts', // File pattern to match

  // ─── Execution ─────────────────────────────────────────────────
  fullyParallel: true,       // Run tests in each file in parallel
  workers: process.env.CI ? 1 : undefined, // 1 worker on CI, auto locally

  // ─── Reliability ───────────────────────────────────────────────
  retries: process.env.CI ? 2 : 0,         // Retry failed tests on CI
  forbidOnly: !!process.env.CI,            // Don't allow test.only on CI
  timeout: 30000,                          // Max time per test (30s)
  expect: {
    timeout: 5000,                         // Max time per assertion (5s)
  },

  // ─── Reporting ─────────────────────────────────────────────────
  reporter: [
    ['html'],                              // Interactive HTML report
    ['list'],                              // Console output during run
  ],

  // ─── Shared Settings ───────────────────────────────────────────
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',

    // Evidence collection
    screenshot: 'only-on-failure',         // Screenshot when tests fail
    video: 'retain-on-failure',            // Video when tests fail
    trace: 'on-first-retry',               // Trace when test is retried

    // Browser behaviour
    headless: true,                        // No visible browser window
    viewport: { width: 1280, height: 720 },
  },

  // ─── Browser Projects ──────────────────────────────────────────
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    // Mobile
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 13'] },
    },
  ],

  // ─── Local Dev Server ──────────────────────────────────────────
  // Automatically start your app before tests run
  webServer: {
    command: 'npm run dev',        // Command to start your app
    url: 'http://localhost:3000',  // Wait until this is ready
    reuseExistingServer: !process.env.CI, // Don't restart if already running
  },

});
```

---

## `baseURL` — The Most Useful Setting

Set `baseURL` to your app's URL and you can use relative paths everywhere:

```typescript
// Without baseURL
await page.goto('http://localhost:3000/login');
await page.goto('http://localhost:3000/dashboard');

// With baseURL: 'http://localhost:3000'
await page.goto('/login');
await page.goto('/dashboard');
```

Use environment variables to support different environments:

```typescript
// playwright.config.ts
use: {
  baseURL: process.env.BASE_URL || 'http://localhost:3000',
}
```

```bash
# Run against local
npx playwright test

# Run against staging
BASE_URL=https://staging.myapp.com npx playwright test

# Run against production
BASE_URL=https://myapp.com npx playwright test
```

---

## Screenshot, Video & Trace Settings

| Value | Meaning |
|---|---|
| `'off'` | Never capture |
| `'on'` | Always capture |
| `'only-on-failure'` | Only when the test fails |
| `'retain-on-failure'` | Record always, delete if test passes |
| `'on-first-retry'` | Capture on the first retry (trace only) |

Recommended for most projects:

```typescript
use: {
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  trace: 'on-first-retry',
}
```

---

## Running Only Specific Projects

```bash
# Run only in Chrome
npx playwright test --project=chromium

# Run only in mobile Chrome
npx playwright test --project=mobile-chrome

# Run in Chrome and Firefox
npx playwright test --project=chromium --project=firefox
```

---

## Environment Variables in Tests

```typescript
// .env (create this file, add to .gitignore)
TEST_USER_EMAIL=admin@test.com
TEST_USER_PASSWORD=secret123
```

```typescript
// playwright.config.ts
import dotenv from 'dotenv';
dotenv.config();

// tests/login.spec.ts
test('login', async ({ page }) => {
  await page.getByLabel('Email').fill(process.env.TEST_USER_EMAIL!);
  await page.getByLabel('Password').fill(process.env.TEST_USER_PASSWORD!);
});
```

---

## ✅ Exercise

1. Add `webServer` config pointing to one of the sample apps
2. Set `screenshot: 'only-on-failure'` and intentionally break a test
3. Find the screenshot in `test-results/` and examine it

---

→ **Next: [10 — Best Practices](./10-best-practices.md)**
