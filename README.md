# 🎭 Playwright Learning Hub

> Learn Playwright from zero to production — with real apps, real tests, and real CI/CD.

[![Playground Tests](https://github.com/akshaydivakaran01/playwright-learning-hub/actions/workflows/test-playground.yml/badge.svg)](https://github.com/akshaydivakaran01/playwright-learning-hub/actions/workflows/test-playground.yml)
[![Auth App Tests](https://github.com/akshaydivakaran01/playwright-learning-hub/actions/workflows/test-auth-app.yml/badge.svg)](https://github.com/akshaydivakaran01/playwright-learning-hub/actions/workflows/test-auth-app.yml)
[![Dashboard App Tests](https://github.com/akshaydivakaran01/playwright-learning-hub/actions/workflows/test-dashboard-app.yml/badge.svg)](https://github.com/akshaydivakaran01/playwright-learning-hub/actions/workflows/test-dashboard-app.yml)
[![E-Commerce App Tests](https://github.com/akshaydivakaran01/playwright-learning-hub/actions/workflows/test-ecommerce-app.yml/badge.svg)](https://github.com/akshaydivakaran01/playwright-learning-hub/actions/workflows/test-ecommerce-app.yml)

---

## 🤔 What is this?

This repo teaches you **Playwright end-to-end testing** from scratch — no prior testing experience needed.

Most Playwright tutorials show you simple, fake examples. This repo shows you:
- ✅ **Real concepts** explained simply, with bad → good examples
- ✅ **Real apps** (auth, dashboard, e-commerce) that look like production code
- ✅ **Real testing strategies** with explanations of *why* decisions were made
- ✅ **Real CI/CD** — tests run automatically on GitHub Actions on every push

---

## 👤 Who is this for?

- You know basic HTML, CSS, and JavaScript
- You've never written an automated test before (or just started)
- You want to understand *why* things are done, not just copy-paste code

---

## 🗺️ Learning Path

Follow this order. Each step builds on the previous one.

### 📖 Phase 1 — Learn the Concepts (Start Here)

Read the docs in order:

| # | Document | What You'll Learn |
|---|---|---|
| 00 | [Prerequisites](./docs/00-prerequisites.md) | Testing mindset, Node.js setup |
| 01 | [Installation & Setup](./docs/01-installation-setup.md) | Project setup, config file |
| 02 | [Your First Test](./docs/02-first-test.md) | Test anatomy, async/await |
| 03 | [Locators](./docs/03-locators.md) | Finding elements reliably |
| 04 | [Assertions](./docs/04-assertions.md) | Checking things work |
| 05 | [Auto-Waiting](./docs/05-auto-waiting.md) | Why you never need `sleep()` |
| 06 | [Hooks & Grouping](./docs/06-hooks-and-grouping.md) | Setup, teardown, describe |
| 07 | [Debugging](./docs/07-debugging.md) | When tests fail |
| 08 | [Codegen](./docs/08-codegen.md) | The test recorder |
| 09 | [Configuration](./docs/09-configuration.md) | playwright.config.ts deep-dive |
| 10 | [Best Practices](./docs/10-best-practices.md) | Writing tests that last |

### 🧪 Phase 2 — Practice in the Playground

Run isolated, heavily-commented test files against real public websites.
→ [Go to Playground](./playground/README.md)

### 🏗️ Phase 3 — Study the Real Apps

Study each app in order. Each one introduces new concepts.

| App | What It Teaches |
|---|---|
| [01 — Auth App](./apps/01-auth-app/README.md) | Login, forms, protected routes, Page Object Model |
| [02 — Dashboard App](./apps/02-dashboard-app/README.md) | Async data, filters, API mocking |
| [03 — E-Commerce App](./apps/03-ecommerce-app/README.md) | User journeys, cart state, checkout forms |

### 📚 Phase 4 — Go Further

When you're ready to go deeper:
→ [Advanced Topics Reference](./docs/99-advanced-references.md)

---

## 🚀 Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/akshaydivakaran01/playwright-learning-hub.git
cd playwright-learning-hub

# 2. Start with the docs (no install needed)
open docs/00-prerequisites.md

# 3. When ready to run tests — go into any app folder
cd apps/01-auth-app
npm install
npx playwright install
npm run dev         # Start the app
npx playwright test # Run the tests
```

---

## 📁 Repo Structure

```
playwright-learning-hub/
├── docs/               ← Learning guides (read these first)
├── playground/         ← Practice test files with heavy comments
├── apps/
│   ├── 01-auth-app/    ← Login/Register/Protected Routes
│   ├── 02-dashboard-app/ ← Data table, filters, API mocking
│   └── 03-ecommerce-app/ ← Product listing, cart, checkout
└── .github/workflows/  ← CI/CD for each app
```

---

## 🤝 Contributing

Found a bug? Want to improve an explanation? See [CONTRIBUTING.md](./CONTRIBUTING.md).

---

*Built for the Playwright community. Star ⭐ if this helped you!*
