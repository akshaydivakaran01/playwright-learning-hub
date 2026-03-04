# 🧪 Playground

Practice Playwright concepts against real, stable public websites.

Each file is heavily commented — designed to be read as a learning exercise, not just run.

## Files

| File | Concepts | Target Site |
|---|---|---|
| `locators.spec.ts` | All locator types | playwright.dev |
| `assertions.spec.ts` | All assertion types | playwright.dev |
| `hooks.spec.ts` | beforeEach, describe, grouping | demo.playwright.dev/todomvc |
| `waiting.spec.ts` | Auto-waiting, loading states | the-internet.herokuapp.com |

## Running

```bash
# From the repo root
cd playground
npm install
npx playwright install
npx playwright test

# Run a specific file
npx playwright test locators.spec.ts --headed
```
