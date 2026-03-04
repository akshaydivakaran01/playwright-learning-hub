# 99 — Advanced Topics Reference

> You've completed the core concepts. This page points you to what's next — with a 3-sentence explanation of *why* you'd need each topic so you can choose what to learn based on your situation.

---

## 📦 Page Object Model (POM)

**What it is:** A pattern where you create classes that represent pages in your app. Instead of duplicating login steps in every test, you write them once in a `LoginPage` class.

**When you need it:** When you have more than 3-4 test files that interact with the same pages. Without POM, a UI change (like renaming a button) forces you to update 10 test files instead of 1.

→ [Official Playwright POM Docs](https://playwright.dev/docs/pom)

---

## 🌐 API Testing

**What it is:** Using Playwright to send HTTP requests and assert on the responses — no browser needed.

**When you need it:** When you want to verify your backend works correctly, seed test data efficiently, or combine API calls with UI tests (e.g. create a user via API, then log in via UI).

→ [Official API Testing Docs](https://playwright.dev/docs/api-testing)

---

## 🎭 Network Mocking

**What it is:** Intercepting API calls that your app makes and returning fake responses. Using `page.route()` to control what data your app receives.

**When you need it:** To test error states (API returns 500), loading states, or empty states without breaking the real backend. Also makes tests faster and removes dependency on external services.

→ [Official Network Docs](https://playwright.dev/docs/network)

---

## 🔐 Authentication Strategies

**What it is:** Logging in once and saving the browser session state to a file. All tests reuse the saved session instead of logging in fresh each time.

**When you need it:** When login steps are slow (OAuth, multi-factor auth) and you have many tests that require being logged in. Can cut test suite time dramatically.

→ [Official Authentication Docs](https://playwright.dev/docs/auth)

---

## ⚡ Parallel Execution

**What it is:** Running multiple tests simultaneously across multiple browser workers. Playwright does this by default within a file, but you can tune how many workers run.

**When you need it:** When your test suite takes more than a few minutes to run. Understanding parallelism helps you write independent tests and configure CI correctly.

→ [Official Parallelism Docs](https://playwright.dev/docs/test-parallel)

---

## 🔧 Fixtures

**What it is:** A more powerful alternative to `beforeEach` hooks. Fixtures are reusable setup/teardown functions that are injected into tests automatically — similar to how `page` is injected.

**When you need it:** When you find yourself copying the same `beforeEach` code across many test files, or when you need to set up complex shared state (logged-in user, database records, etc.).

→ [Official Fixtures Docs](https://playwright.dev/docs/test-fixtures)

---

## 📸 Visual Regression Testing

**What it is:** Taking screenshots of your app and comparing them to a "golden" baseline. Tests fail if pixels have changed unexpectedly.

**When you need it:** When you have a UI component library or design system and need to catch accidental visual regressions. Requires discipline to maintain baseline screenshots.

→ [Official Screenshots Docs](https://playwright.dev/docs/screenshots)
→ [Percy](https://percy.io) / [Applitools](https://applitools.com) for advanced visual testing

---

## 🧩 Component Testing

**What it is:** Testing individual React/Vue/Angular components in isolation without a full browser or app running.

**When you need it:** When you want fast, focused tests for UI components. Works alongside (not instead of) e2e tests.

→ [Official Component Testing Docs](https://playwright.dev/docs/test-components)

---

## 📱 Mobile Emulation

**What it is:** Simulating mobile devices, different screen sizes, touch events, and geolocation.

**When you need it:** When your app has a responsive design that behaves differently on mobile, or when you need to test location-based features.

→ [Official Emulation Docs](https://playwright.dev/docs/emulation)

---

## 🔄 CI/CD Deep Dive

**What it is:** Advanced CI/CD patterns — sharding tests across multiple machines, publishing reports to GitHub Pages, Slack notifications on failure, test history and flakiness tracking.

**When you need it:** When your test suite grows large enough that a single CI machine takes too long. Sharding splits tests across machines to run in parallel.

→ [Official CI Docs](https://playwright.dev/docs/ci)
→ [GitHub Actions Sharding Guide](https://playwright.dev/docs/test-sharding)

---

## 🏎️ Performance Testing

**What it is:** Using Playwright with tools like Lighthouse or web-vitals to measure page load times, Core Web Vitals, and performance regressions.

**When you need it:** When you want to catch performance regressions automatically — slow API responses, large bundle sizes, slow time-to-interactive.

→ [Playwright + Lighthouse](https://github.com/GoogleChrome/lighthouse/blob/main/docs/puppeteer.md)

---

## 📊 Flaky Test Debugging

**What it is:** Strategies for identifying and fixing tests that pass sometimes and fail other times. Playwright has built-in tools to detect flakiness.

**When you need it:** When you start seeing CI failures that "go away when you re-run." Flaky tests are a reliability tax — they erode trust in your test suite.

→ [Official Flakiness Docs](https://playwright.dev/docs/test-retries)

---

## 🗂️ Where to Go from Here

| Resource | Best for |
|---|---|
| [playwright.dev/docs](https://playwright.dev/docs/intro) | Official reference, always up to date |
| [Playwright YouTube Channel](https://www.youtube.com/@Playwrightdev) | Video walkthroughs |
| [Playwright Discord](https://discord.gg/playwright-807756831384403968) | Community questions |
| [Awesome Playwright](https://github.com/mxschmitt/awesome-playwright) | Curated list of tools and resources |

---

*You've completed the learning path. The best next step is to write tests for a real project you care about.*
