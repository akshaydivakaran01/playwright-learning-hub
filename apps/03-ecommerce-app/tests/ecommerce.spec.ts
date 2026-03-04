/**
 * ecommerce.spec.ts — E-Commerce App Tests
 *
 * WHAT WE'RE TESTING:
 * Product listing with filters, cart management, checkout form validation,
 * and the complete end-to-end purchase journey.
 *
 * TESTING STRATEGY:
 * We test at TWO levels:
 *
 * 1. ISOLATED tests — each feature tested independently
 *    (products, cart, checkout as separate describe blocks)
 *
 * 2. JOURNEY test — the complete flow from landing page to order confirmation
 *    (one test that walks through the whole app)
 *
 * WHY BOTH?
 * Isolated tests catch WHERE something broke.
 * Journey tests catch INTEGRATION bugs (things break between steps).
 *
 * KEY INSIGHT: The journey test is expensive (many steps) — we only have ONE.
 * Most coverage comes from the isolated tests.
 */

import { test, expect } from '@playwright/test'

// ─── Product Listing ──────────────────────────────────────────────────────────

test.describe('Product Listing', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('shows all 8 products on initial load', async ({ page }) => {
    await expect(page.getByTestId('products-grid').getByRole('article').or(
      page.locator('[data-testid^="product-card-"]')
    )).toHaveCount(8)
    await expect(page.getByTestId('product-count')).toHaveText('8 products')
  })

  test('shows only in-stock products have add to cart button', async ({ page }) => {
    // Winter Jacket (id:4) is out of stock — should show out of stock text
    await expect(page.getByTestId('out-of-stock-4')).toBeVisible()
    // But not have an Add to Cart button
    await expect(page.getByTestId('add-to-cart-4')).not.toBeVisible()

    // Wireless Headphones (id:1) is in stock — should have button
    await expect(page.getByTestId('add-to-cart-1')).toBeVisible()
  })

  test('filters products by category', async ({ page }) => {
    await page.getByLabel('Filter by category').selectOption('Books')

    // Only 2 books in our dataset
    await expect(page.getByTestId('product-count')).toHaveText('2 products')
    await expect(page.getByTestId('product-card-5')).toBeVisible()  // Clean Code
    await expect(page.getByTestId('product-card-6')).toBeVisible()  // TypeScript
  })

  test('filters products by search query', async ({ page }) => {
    await page.getByLabel('Search products').fill('keyboard')

    await expect(page.getByTestId('product-count')).toHaveText('1 products')
    await expect(page.getByTestId('product-name-2')).toBeVisible()
  })

  test('shows no products message when nothing matches', async ({ page }) => {
    await page.getByLabel('Search products').fill('zzznomatch')

    await expect(page.getByTestId('no-products')).toBeVisible()
    await expect(page.getByText('No products match your filters.')).toBeVisible()
  })

})

// ─── Cart ─────────────────────────────────────────────────────────────────────

test.describe('Cart', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('cart badge shows correct item count after adding products', async ({ page }) => {
    // Initially no badge
    await expect(page.getByTestId('cart-badge')).not.toBeVisible()

    // Add first product
    await page.getByTestId('add-to-cart-1').click()
    await expect(page.getByTestId('cart-badge')).toHaveText('1')

    // Add second product
    await page.getByTestId('add-to-cart-2').click()
    await expect(page.getByTestId('cart-badge')).toHaveText('2')
  })

  test('button shows "In cart (1)" after adding product', async ({ page }) => {
    await page.getByTestId('add-to-cart-1').click()
    await expect(page.getByTestId('add-to-cart-1')).toHaveText('In cart (1)')
  })

  test('empty cart page shows empty state', async ({ page }) => {
    // Navigate to cart without adding anything
    await page.getByTestId('cart-nav').click()
    await expect(page.getByTestId('empty-cart')).toBeVisible()
    await expect(page.getByText('Your cart is empty')).toBeVisible()
  })

  test('can increase quantity of cart item', async ({ page }) => {
    await page.getByTestId('add-to-cart-1').click()
    await page.getByTestId('cart-nav').click()

    // Initial quantity should be 1
    await expect(page.getByTestId('qty-1')).toHaveText('1')

    // Increase it
    await page.getByTestId('qty-increase-1').click()
    await expect(page.getByTestId('qty-1')).toHaveText('2')
  })

  test('can decrease quantity of cart item', async ({ page }) => {
    await page.getByTestId('add-to-cart-1').click()
    await page.getByTestId('add-to-cart-1').click() // Add twice via badge update
    // Actually add to cart twice by going to cart and clicking increase
    await page.getByTestId('cart-nav').click()
    await page.getByTestId('qty-increase-1').click() // Now quantity is 2

    await page.getByTestId('qty-decrease-1').click()
    await expect(page.getByTestId('qty-1')).toHaveText('1')
  })

  test('removing item shows empty cart when it was the only item', async ({ page }) => {
    await page.getByTestId('add-to-cart-1').click()
    await page.getByTestId('cart-nav').click()

    await page.getByTestId('remove-1').click()

    await expect(page.getByTestId('empty-cart')).toBeVisible()
  })

  test('cart total updates correctly when quantity changes', async ({ page }) => {
    // Headphones cost $79.99
    await page.getByTestId('add-to-cart-1').click()
    await page.getByTestId('cart-nav').click()

    await expect(page.getByTestId('cart-total')).toHaveText('$79.99')

    // Increase quantity to 2 → total should be $159.98
    await page.getByTestId('qty-increase-1').click()
    await expect(page.getByTestId('cart-total')).toHaveText('$159.98')
  })

})

// ─── Checkout Form Validation ─────────────────────────────────────────────────

test.describe('Checkout Form', () => {
  /**
   * To reach checkout, we need items in the cart.
   * beforeEach adds a product and navigates to checkout.
   */

  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.getByTestId('add-to-cart-1').click()
    await page.getByTestId('cart-nav').click()
    await page.getByTestId('checkout-button').click()
    await expect(page.getByRole('heading', { name: 'Checkout' })).toBeVisible()
  })

  test('shows required field errors when submitting empty form', async ({ page }) => {
    await page.getByTestId('place-order-button').click()

    // Multiple errors should appear
    await expect(page.getByRole('alert').first()).toBeVisible()
    await expect(page.getByText('Full name is required')).toBeVisible()
  })

  test('shows error for invalid email', async ({ page }) => {
    await page.getByTestId('name-input').fill('Jane Smith')
    await page.getByTestId('email-input').fill('not-an-email')
    await page.getByTestId('place-order-button').click()

    await expect(page.getByText('Valid email is required')).toBeVisible()
  })

  test('shows error for invalid ZIP code', async ({ page }) => {
    await page.getByTestId('zip-input').fill('abc')
    await page.getByTestId('place-order-button').click()

    await expect(page.getByText('Valid 5-digit ZIP required')).toBeVisible()
  })

  test('shows error for invalid card expiry format', async ({ page }) => {
    await page.getByTestId('cardExpiry-input').fill('1226') // Missing slash
    await page.getByTestId('place-order-button').click()

    await expect(page.getByText('Format: MM/YY')).toBeVisible()
  })

  test('shows correct order total on checkout page', async ({ page }) => {
    // Headphones are $79.99
    await expect(page.getByTestId('checkout-total')).toHaveText('$79.99')
  })

})

// ─── Complete Purchase Journey ────────────────────────────────────────────────

test.describe('Full Purchase Journey', () => {
  /**
   * WHY ONE LONG TEST HERE?
   * This is an end-to-end journey test. We intentionally test the FULL flow
   * in a single test to catch integration issues between steps.
   *
   * This is expensive (many steps) so we have just ONE.
   * All edge cases are covered by the isolated tests above.
   */

  test('user can browse, add to cart, checkout, and receive order confirmation', async ({ page }) => {
    // STEP 1: Land on products page
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible()

    // STEP 2: Filter by category and add a product
    await page.getByLabel('Filter by category').selectOption('Books')
    await expect(page.getByTestId('product-count')).toHaveText('2 products')
    await page.getByTestId('add-to-cart-5').click() // Add Clean Code book

    // Verify badge updated
    await expect(page.getByTestId('cart-badge')).toHaveText('1')

    // STEP 3: Add a second product from Electronics
    await page.getByLabel('Filter by category').selectOption('Electronics')
    await page.getByTestId('add-to-cart-1').click() // Add headphones

    await expect(page.getByTestId('cart-badge')).toHaveText('2')

    // STEP 4: View cart
    await page.getByTestId('cart-nav').click()
    await expect(page.getByRole('heading', { name: 'Your Cart' })).toBeVisible()
    await expect(page.getByTestId('cart-item-count')).toHaveText('2 items')

    // Verify both items are in cart
    await expect(page.getByTestId('cart-name-5')).toHaveText('Clean Code Book')
    await expect(page.getByTestId('cart-name-1')).toHaveText('Wireless Headphones')

    // Total = $34.99 + $79.99 = $114.98
    await expect(page.getByTestId('cart-total')).toHaveText('$114.98')

    // STEP 5: Proceed to checkout
    await page.getByTestId('checkout-button').click()
    await expect(page.getByRole('heading', { name: 'Checkout' })).toBeVisible()
    await expect(page.getByTestId('checkout-total')).toHaveText('$114.98')

    // STEP 6: Fill in shipping details
    await page.getByTestId('name-input').fill('Jane Smith')
    await page.getByTestId('email-input').fill('jane@example.com')
    await page.getByTestId('address-input').fill('123 Main Street')
    await page.getByTestId('city-input').fill('New York')
    await page.getByTestId('zip-input').fill('10001')

    // STEP 7: Fill in payment details
    await page.getByTestId('cardNumber-input').fill('4111111111111111')
    await page.getByTestId('cardExpiry-input').fill('12/26')
    await page.getByTestId('cardCvv-input').fill('123')

    // STEP 8: Place the order
    await page.getByTestId('place-order-button').click()

    // Verify loading state appears
    await expect(page.getByRole('button', { name: 'Placing order...' })).toBeVisible()

    // STEP 9: Verify order confirmation
    await expect(page.getByTestId('order-confirmation')).toBeVisible()
    await expect(page.getByText('Order Placed!')).toBeVisible()

    // Order number should be generated and visible
    const orderNumber = page.getByTestId('order-number')
    await expect(orderNumber).toBeVisible()
    await expect(orderNumber).toContainText('ORD-')

    // STEP 10: Cart should be empty after successful order
    await page.getByTestId('continue-shopping-btn').click()
    await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible()
    await expect(page.getByTestId('cart-badge')).not.toBeVisible()
  })

})
