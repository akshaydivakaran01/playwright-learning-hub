# App 03 — E-Commerce App

**What this app is:** A product catalogue, shopping cart, and checkout flow — the classic multi-step user journey.

**What you'll learn from its tests:** Testing stateful user journeys, cart interactions, form validation across multiple fields, and the trade-off between isolated tests and full journey tests.

---

## Running

```bash
cd apps/03-ecommerce-app
npm install
npx playwright install
npm run dev   # Starts at http://localhost:3003
npm test
```

---

## App Features

- 8 products with category/search/price filters
- Shopping cart with quantity controls
- Checkout form with full validation
- Order confirmation with generated order number

---

## Testing Strategy

The tests in `ecommerce.spec.ts` demonstrate a deliberate **two-level strategy**:

### Level 1 — Isolated Feature Tests

Three `describe` blocks test each feature independently:

- **Product Listing** — filters, search, out-of-stock handling
- **Cart** — adding, removing, quantity changes, totals
- **Checkout Form** — each validation rule tested separately

**Why isolate?** When a test fails, you know exactly which feature is broken. A cart test failure means the cart is broken — not checkout, not products.

### Level 2 — One Full Journey Test

The `'Full Purchase Journey'` test walks through the entire flow in 10 steps.

**Why just one?** Journey tests are expensive:
- They're slow (many steps)
- They're harder to debug when they fail
- They're fragile (any step failing kills the whole test)

One journey test catches integration bugs. All edge cases live in the isolated tests.

### Testing State-Dependent Flows

The checkout tests need items in the cart first. We handle this in `beforeEach`:

```typescript
test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.getByTestId('add-to-cart-1').click()  // Add to cart
  await page.getByTestId('cart-nav').click()
  await page.getByTestId('checkout-button').click()
  // Now each test starts on the checkout page with a cart item
})
```

**Key insight:** Each test is still independent — `beforeEach` runs fresh for every test. No shared state between tests.

### What We Deliberately Don't Test

- Every combination of filter + search + price — too many combinations, diminishing returns
- Payment processing (it's fake, no real gateway)
- Responsive layout or CSS styling

---

## Concepts Demonstrated

| Concept | Where |
|---|---|
| Multi-step `beforeEach` | Checkout describe block |
| Cart state assertions | `'cart total updates correctly'` |
| Form validation per field | Each checkout validation test |
| Full journey test | `'user can browse, add to cart...'` |
| `data-testid` usage | Throughout — shows when testids add value |
| `toHaveText` for totals | Cart and checkout total assertions |

---

→ **You've completed all 3 apps! Next: [Advanced References](../../docs/99-advanced-references.md)**
