# Contributing to Playwright Learning Hub

Thank you for wanting to improve this resource! Here's how.

## What makes a good contribution

- **Better explanations** — Simpler language, clearer analogies
- **More exercises** — Practice problems with solutions
- **Bug fixes** — Tests that are flaky or broken
- **New concepts** — Topics from `99-advanced-references.md` that deserve their own doc

## What to avoid

- Adding dependencies that make the apps harder to run
- Making apps more complex without a clear testing benefit
- Docs longer than needed — brevity is a feature

## How to contribute

1. Fork the repo
2. Create a branch: `git checkout -b improve/locators-doc`
3. Make your changes
4. Test locally: run the tests for any app you changed
5. Open a Pull Request with a clear description

## Running tests locally

```bash
# Auth app
cd apps/01-auth-app && npm install && npm test

# Dashboard app
cd apps/02-dashboard-app && npm install && npm test

# E-Commerce app
cd apps/03-ecommerce-app && npm install && npm test

# Playground
cd playground && npm install && npm test
```
