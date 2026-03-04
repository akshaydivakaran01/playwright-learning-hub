# 01 — Installation & Setup

**What you'll learn:** How to create a Playwright project from scratch and understand every file it creates.

**Time:** ~15 minutes

---

## Creating Your First Project

### Step 1 — Create a folder

```bash
mkdir my-playwright-tests
cd my-playwright-tests
```

### Step 2 — Run the Playwright installer

```bash
npm init playwright@latest
```

You'll be asked questions. Use these answers:

```
✔ Do you want to use TypeScript or JavaScript?
  › TypeScript                          ← Better autocomplete, choose this

✔ Where to put your end-to-end tests?
  › tests                               ← Default, keep it

✔ Add a GitHub Actions workflow?
  › false                               ← We'll set this up manually later

✔ Install Playwright browsers (chromium, firefox, webkit)?
  › true                                ← Yes, always
```

Installation takes 1–2 minutes while browsers download.

---

## What Was Created?

```
my-playwright-tests/
│
├── tests/
│   └── example.spec.ts       ← A working sample test
│
├── tests-examples/
│   └── demo-todo-app.spec.ts ← More complex examples (read-only reference)
│
├── playwright.config.ts      ← 🧠 The brain of your test setup
├── package.json              ← Project info and dependencies
├── package-lock.json         ← Exact versions of installed packages
└── node_modules/             ← Downloaded packages (never edit this)
```

---

## Understanding `playwright.config.ts`

This is the most important file. Let's read it line by line:

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  // Where are your test files?
  testDir: './tests',

  // Run tests in files in parallel (faster)
  fullyParallel: true,

  // Fail the build on CI if you accidentally left test.only in source code
  forbidOnly: !!process.env.CI,

  // Retry failed tests once on CI, never locally
  retries: process.env.CI ? 2 : 0,

  // How many parallel workers to use
  // On CI: 1 (predictable), locally: use all CPU cores
  workers: process.env.CI ? 1 : undefined,

  // What kind of report to generate after tests run
  reporter: 'html',  // Opens a nice HTML page showing results

  use: {
    // Base URL — set this to your app's URL
    // Lets you write page.goto('/login') instead of full URL
    baseURL: 'http://127.0.0.1:3000',

    // Collect a trace on the first retry of a failed test
    // This lets you replay what happened (very useful for debugging)
    trace: 'on-first-retry',
  },

  // Run tests in these browsers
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
  ],
});
```

### Config settings you'll use most often

| Setting | What it does | Typical value |
|---|---|---|
| `testDir` | Where your tests live | `'./tests'` |
| `baseURL` | Your app's URL | `'http://localhost:3000'` |
| `headless` | Show browser? | `false` during dev, `true` on CI |
| `screenshot` | When to capture | `'only-on-failure'` |
| `video` | Record video | `'retain-on-failure'` |
| `trace` | Record trace | `'on-first-retry'` |
| `retries` | Retry failed tests | `2` on CI, `0` locally |
| `timeout` | Max time per test | `30000` (30 seconds) |

---

## The Example Test

Open `tests/example.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page).toHaveURL(/.*intro/);
});
```

Run it:

```bash
npx playwright test
```

You should see:

```
Running 6 tests using 3 workers

  ✓  [chromium] › example.spec.ts:3 › has title (1.2s)
  ✓  [firefox]  › example.spec.ts:3 › has title (1.8s)
  ✓  [webkit]   › example.spec.ts:3 › has title (2.1s)
  ✓  [chromium] › example.spec.ts:8 › get started link (1.5s)
  ✓  [firefox]  › example.spec.ts:8 › get started link (2.0s)
  ✓  [webkit]   › example.spec.ts:8 › get started link (2.4s)

  6 passed (8.2s)
```

2 tests × 3 browsers = 6 results. All passing. ✅

---

## Installing Browsers Separately

If you ever need to reinstall browsers:

```bash
# Install all browsers
npx playwright install

# Install only Chromium (faster, good for CI)
npx playwright install chromium

# Install browsers + system dependencies (needed on Linux/CI)
npx playwright install --with-deps
```

---

## Common Setup Problems

### ❌ "Cannot find module '@playwright/test'"

```bash
# Fix: install dependencies
npm install
```

### ❌ Tests fail with "browser not found"

```bash
# Fix: install browsers
npx playwright install
```

### ❌ "Error: browserType.launch: Executable doesn't exist"

```bash
# Fix: install with system deps
npx playwright install --with-deps
```

---

## VS Code Integration

If you installed the **Playwright Test for VS Code** extension:

1. Open the Testing panel (flask icon in sidebar, or `Ctrl+Shift+T`)
2. You'll see all your tests listed
3. Click the ▶ button next to any test to run it
4. Click the bug icon to debug it

This is often easier than the command line when developing.

---

## ✅ Exercise

1. Create a new Playwright project following the steps above
2. Run `npx playwright test` — confirm 6 tests pass
3. Run `npx playwright show-report` — explore the HTML report
4. Open `playwright.config.ts` and change `reporter: 'html'` to `reporter: 'list'`
5. Run tests again — notice the different output format

---

→ **Next: [02 — Your First Test](./02-first-test.md)**
