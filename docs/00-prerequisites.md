# 00 — Prerequisites

**What you'll learn:** What end-to-end testing is, how Playwright fits in, and how to get your machine ready.

**Time:** ~20 minutes

---

## What is End-to-End Testing?

Imagine you built an online shop. Before releasing it, you'd manually:
1. Open the browser
2. Go to the home page
3. Search for a product
4. Add it to the cart
5. Check out
6. Confirm the order appeared

That's an **end-to-end (e2e) test** — you tested the whole user journey from start to finish.

The problem? Doing this manually before every release takes hours. And humans make mistakes.

**Playwright automates this.** It opens a real browser, clicks real buttons, fills real forms — and does it in seconds, every time, without mistakes.

---

## The Testing Pyramid

There are 3 types of automated tests. Understanding the difference helps you know when to use Playwright:

```
        /\
       /  \
      / E2E \          ← Playwright lives here
     /--------\
    /Integration\      ← Testing multiple units together
   /------------\
  /  Unit Tests  \     ← Testing one function at a time
 /________________\
```

| Type | Tests what? | Speed | Cost |
|---|---|---|---|
| **Unit** | One function in isolation | ⚡ Very fast | Cheap |
| **Integration** | Multiple units working together | 🚗 Medium | Medium |
| **E2E** | The whole app like a real user | 🐢 Slower | Expensive |

**Rule of thumb:** Write lots of unit tests, some integration tests, and a focused set of E2E tests for your most important user journeys.

---

## What Playwright Does

Playwright controls real browsers (Chrome, Firefox, Safari) through code. It can:

- Navigate to URLs
- Click buttons, links, and elements
- Fill in forms and search boxes
- Wait for things to load
- Take screenshots
- Check that things are visible, hidden, enabled, or disabled
- Call APIs directly
- Simulate mobile devices

---

## Prerequisites Checklist

Before installing Playwright, you need:

### 1. Node.js (v18 or higher)

Check if you have it:
```bash
node --version
# Should show: v18.x.x or higher
```

If not installed → download from [nodejs.org](https://nodejs.org) (choose the **LTS** version).

### 2. npm (comes with Node.js)

```bash
npm --version
# Should show: 8.x.x or higher
```

### 3. A Code Editor

**VS Code** is strongly recommended. Download at [code.visualstudio.com](https://code.visualstudio.com).

### 4. VS Code Extensions (Highly Recommended)

Install these from the VS Code Extensions panel (`Ctrl+Shift+X`):

| Extension | Why |
|---|---|
| **Playwright Test for VS Code** | Run/debug tests from VS Code, pick locators visually |
| **TypeScript + JavaScript** | Syntax highlighting and autocomplete |
| **ESLint** | Catch code problems early |

---

## Just Enough TypeScript

Playwright tests are written in TypeScript. If you've only used JavaScript, don't worry — the differences are small.

Here's all the TypeScript you need to know:

```typescript
// TypeScript adds "types" to variables — it just tells you what kind of data something is

// In JavaScript:
async function login(email, password) { ... }

// In TypeScript:
async function login(email: string, password: string): Promise<void> { ... }
//                          ^^^^^^           ^^^^^^   ^^^^^^^^^^^^^^
//                     "must be text"   "must be text"  "returns nothing"

// In practice, Playwright handles most of this for you.
// You rarely need to write types yourself as a beginner.
```

The `async/await` pattern is used constantly in Playwright:

```typescript
// "async" means this function does things that take time (like loading a page)
// "await" means "wait here until this finishes before moving on"

test('example', async ({ page }) => {
  await page.goto('https://example.com');  // Wait for page to load
  await page.getByRole('button').click();  // Wait for click to complete
  await expect(page).toHaveURL('/home');   // Wait for assertion to pass
});
```

---

## Common Beginner Questions

**Q: Do I need to know TypeScript to use Playwright?**
No. Copy the patterns shown in this repo and you'll be fine. TypeScript will give you helpful autocomplete and catch typos.

**Q: Do I need to install browsers manually?**
No. Playwright downloads and manages its own browser versions (`npx playwright install`).

**Q: Can I use Playwright with JavaScript instead of TypeScript?**
Yes. But TypeScript is recommended — the autocomplete alone saves hours of debugging.

**Q: How is Playwright different from Selenium or Cypress?**
Playwright is newer, faster, and handles modern web apps better. It supports all major browsers, has built-in waiting, and has excellent debugging tools. Selenium is older and more verbose. Cypress is JS-only and can't test multiple tabs.

---

## You're Ready

Once you have Node.js installed and VS Code set up, move on.

→ **Next: [01 — Installation & Setup](./01-installation-setup.md)**
