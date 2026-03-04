# 03 — Locators

**What you'll learn:** How to find any element on a page reliably, and which method to use when.

**Time:** ~25 minutes

---

## What is a Locator?

A locator is how you tell Playwright *which element* to interact with. It's like giving someone directions to a specific book in a library.

```typescript
// "Find the button labeled Submit and click it"
await page.getByRole('button', { name: 'Submit' }).click();

// "Find the input labeled Email and type into it"
await page.getByLabel('Email').fill('user@test.com');
```

---

## The Priority Ladder

Always use the highest locator you can. Lower ones are more fragile.

```
┌─────────────────────────────────────────────────────┐
│  1. getByRole()        ← Use first, almost always   │  Most
│  2. getByLabel()       ← For form fields             │  Reliable
│  3. getByPlaceholder() ← When no label exists        │
│  4. getByText()        ← For visible text content    │
│  5. getByTestId()      ← When devs added test IDs    │
│  6. CSS / XPath        ← Last resort only            │  Most
└─────────────────────────────────────────────────────┘  Fragile
```

**Why does this order matter?**

CSS selectors like `.btn-primary` break when a designer renames a class. ARIA roles and labels only change when the *purpose* of the element changes — which is far rarer.

---

## 1. `getByRole()` — Your Best Friend

Finds elements by their ARIA role and accessible name. This is what screen readers use.

```typescript
// Buttons
await page.getByRole('button', { name: 'Submit' }).click();
await page.getByRole('button', { name: 'Cancel' }).click();

// Links
await page.getByRole('link', { name: 'Learn More' }).click();
await page.getByRole('link', { name: 'Sign in' }).click();

// Headings
await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
await expect(page.getByRole('heading', { level: 1 })).toContainText('Welcome');

// Inputs (textbox is the role for <input type="text">)
await page.getByRole('textbox', { name: 'Search' }).fill('playwright');

// Checkbox
await page.getByRole('checkbox', { name: 'Remember me' }).check();

// List items
await page.getByRole('listitem').nth(0).click();
```

**Common ARIA roles:**

| HTML Element | Role |
|---|---|
| `<button>` | `button` |
| `<a href>` | `link` |
| `<h1>` to `<h6>` | `heading` |
| `<input type="text">` | `textbox` |
| `<input type="checkbox">` | `checkbox` |
| `<input type="radio">` | `radio` |
| `<select>` | `combobox` |
| `<img>` | `img` |
| `<nav>` | `navigation` |
| `<ul>`, `<ol>` | `list` |
| `<li>` | `listitem` |

---

## 2. `getByLabel()` — For Form Fields

Finds an input by the text of its `<label>`. The most natural way to target form fields.

```html
<!-- HTML -->
<label for="email">Email address</label>
<input type="email" id="email" />
```

```typescript
// Matches by label text
await page.getByLabel('Email address').fill('user@test.com');
```

Also works with `aria-label`:

```html
<input type="search" aria-label="Search products" />
```

```typescript
await page.getByLabel('Search products').fill('laptop');
```

---

## 3. `getByPlaceholder()` — When There's No Label

```html
<input type="text" placeholder="Enter your email..." />
```

```typescript
await page.getByPlaceholder('Enter your email...').fill('user@test.com');
```

---

## 4. `getByText()` — For Visible Text

```typescript
// Click an element that contains this text
await page.getByText('Welcome back, John').click();

// Exact match
await page.getByText('Submit', { exact: true }).click();

// Partial match (default)
await page.getByText('Welcome').click(); // Matches "Welcome back, John"
```

---

## 5. `getByTestId()` — Developer-Added IDs

When developers add `data-testid` attributes specifically for testing:

```html
<button data-testid="checkout-btn">Proceed to Checkout</button>
```

```typescript
await page.getByTestId('checkout-btn').click();
```

> 💡 Ask your team to add `data-testid` attributes to important elements. It makes testing much easier.

---

## 6. CSS Selectors — Last Resort

Only use when nothing above works:

```typescript
// By ID
await page.locator('#submit-button').click();

// By class — fragile! classes change often
await page.locator('.btn-primary').click();

// By attribute
await page.locator('input[type="email"]').fill('user@test.com');

// Combining — even more fragile
await page.locator('form .submit-section button.primary').click();
```

---

## Handling Multiple Matches

Sometimes a locator matches more than one element. You can narrow it down:

```typescript
// Take the first match
await page.getByRole('button').first().click();

// Take the last match
await page.getByRole('listitem').last().click();

// Take a specific index (0-based)
await page.getByRole('listitem').nth(2).click(); // 3rd item

// Filter by additional text
await page.getByRole('listitem')
          .filter({ hasText: 'John Doe' })
          .getByRole('button', { name: 'Delete' })
          .click();
```

---

## Chaining Locators

Narrow down to a specific section of the page first, then find within it:

```typescript
// Find a Delete button inside the row for "John Doe"
await page.getByRole('row', { name: 'John Doe' })
          .getByRole('button', { name: 'Delete' })
          .click();

// Find an input inside a specific form
await page.locator('form#billing')
          .getByLabel('Address')
          .fill('123 Main St');
```

---

## How to Find the Right Locator

### Method 1 — VS Code Extension
With the Playwright VS Code extension, click the **Pick locator** button and hover over any element in the browser. It suggests the best locator automatically.

### Method 2 — Browser DevTools
Right-click any element → Inspect → check the HTML for `id`, `aria-label`, `data-testid`, or visible text.

### Method 3 — Codegen
```bash
npx playwright codegen https://your-app.com
```
Interact with the app and see locators generated in real time.

---

## Common Mistakes

```typescript
// ❌ Using CSS classes that are likely to change
await page.locator('.MuiButton-root.MuiButton-contained').click();

// ✅ Use the role and name instead
await page.getByRole('button', { name: 'Submit' }).click();


// ❌ Selecting by position (fragile if items reorder)
await page.locator('li:nth-child(3)').click();

// ✅ Select by content
await page.getByRole('listitem').filter({ hasText: 'Settings' }).click();


// ❌ Overly specific CSS chains
await page.locator('div.container > div.row > div.col > button').click();

// ✅ Just find the button directly
await page.getByRole('button', { name: 'Add to Cart' }).click();
```

---

## ✅ Exercise

Open `https://playwright.dev/` and write locators for:

1. The main "Get started" button/link
2. The search icon or input
3. The "Docs" link in the navigation
4. The main `<h1>` heading

Try `getByRole` for all of them first. Only use another method if `getByRole` doesn't work.

---

→ **Next: [04 — Assertions](./04-assertions.md)**
