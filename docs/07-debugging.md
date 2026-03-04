# 07 — Debugging

**What you'll learn:** How to figure out why a test is failing using Playwright's debugging tools.

**Time:** ~20 minutes

---

## Reading a Failing Test Error

When a test fails, Playwright gives you a detailed error. Here's how to read it:

```
Error: Timed out 5000ms waiting for expect(locator).toBeVisible()

Locator: getByRole('button', { name: 'Submit' })
Expected: visible
Received: <element(s) not found>

Call log:
  - expect.toBeVisible with timeout 5000ms
  - waiting for getByRole('button', { name: 'Submit' })

  at tests/login.spec.ts:15:45
```

Reading this:
1. **What failed**: Waiting for something to be visible
2. **What it was looking for**: A button named "Submit"
3. **What it found**: Nothing (element not in DOM)
4. **Where in your code**: Line 15 of `login.spec.ts`

Common causes:
- Button name is different (maybe it's "Sign in" not "Submit")
- Page didn't load properly
- You're on the wrong page
- The element is inside a modal that hasn't opened yet

---

## Method 1 — UI Mode (Best for Development)

```bash
npx playwright test --ui
```

Opens an interactive interface where you can:
- See all tests in a sidebar
- Run individual tests with one click
- Watch the browser execute each step in slow motion
- Click any step to see a screenshot at that moment
- Inspect the DOM at any point

**Use this while writing and debugging tests.**

---

## Method 2 — Headed Mode (See the Browser)

```bash
npx playwright test --headed
# Add --slowmo to slow it down so you can watch
npx playwright test --headed --slowmo=500
```

Watch the browser execute your test. Useful for spotting timing issues.

---

## Method 3 — Debug Mode (Step by Step)

```bash
npx playwright test --debug
# Debug a specific file
npx playwright test tests/login.spec.ts --debug
```

Opens the **Playwright Inspector**. You can:
- Step through actions one at a time
- Hover over elements to see their locator
- See the current page state

---

## Method 4 — `page.pause()` (Freeze Mid-Test)

Add `page.pause()` anywhere in your test to freeze execution at that point:

```typescript
test('debug example', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('user@test.com');

  await page.pause(); // ← Execution stops here. Inspector opens.

  await page.getByRole('button', { name: 'Sign in' }).click();
});
```

Inspect the page, try locators manually, then resume.

> ⚠️ Always remove `page.pause()` before committing!

---

## Method 5 — Trace Viewer (Post-Mortem)

Enable traces in `playwright.config.ts`:

```typescript
use: {
  trace: 'on-first-retry', // Capture when a test is retried after failure
}
```

After a failure, view the trace:

```bash
npx playwright show-trace test-results/path/trace.zip
```

The Trace Viewer shows:
- **Timeline**: Every action with timestamps
- **Screenshots**: What the page looked like at each step
- **Network**: Every API call made
- **Console**: Browser console logs
- **DOM Snapshot**: Inspect the HTML at any moment

---

## Quick Debug Checklist

When a test fails, check these in order:

1. **Is the URL correct?** Add `console.log(await page.url())` to verify
2. **Is the element name right?** Use Codegen or VS Code picker to double-check
3. **Did the page load?** Check for network errors in Trace Viewer
4. **Is there a loading state?** The element might not exist yet
5. **Is the page the right one?** A previous test step might have failed silently

---

## ✅ Exercise

1. Intentionally break a test (change `'Submit'` to `'Submitt'`)
2. Run it and read the error message
3. Open it in `--debug` mode and step through it
4. Enable traces in config, run again, and view the trace

---

→ **Next: [08 — Codegen](./08-codegen.md)**
