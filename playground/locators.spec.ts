/**
 * locators.spec.ts — Practice all Playwright locator types
 *
 * Run this file with:
 *   npx playwright test locators.spec.ts --headed
 *
 * Target: https://playwright.dev (stable public site)
 *
 * Work through each test. For each one:
 *   1. Run it and watch it pass
 *   2. Read the comment explaining WHY this locator was chosen
 *   3. Try breaking it — change the name and see the error
 */

import { test, expect } from '@playwright/test'

test.describe('Locator Practice — playwright.dev', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://playwright.dev/')
  })

  // ─── getByRole — Your Most Important Locator ──────────────────────────────

  test('getByRole: find a link by its name', async ({ page }) => {
    /**
     * WHY getByRole?
     * Links have the role "link". Their "name" is what the link says.
     * This is how screen readers identify links — very stable.
     */
    const getStartedLink = page.getByRole('link', { name: 'Get started' })
    await expect(getStartedLink).toBeVisible()
  })

  test('getByRole: find the main heading', async ({ page }) => {
    /**
     * h1, h2, h3 elements have role "heading".
     * Using level: 1 specifically targets the <h1>.
     */
    const mainHeading = page.getByRole('heading', { level: 1 })
    await expect(mainHeading).toBeVisible()
    // Check it contains expected text
    await expect(mainHeading).toContainText('Playwright')
  })

  test('getByRole: navigate using a link', async ({ page }) => {
    /**
     * getByRole works for interactions too — not just assertions.
     * Click the "Docs" link and verify navigation happened.
     */
    await page.getByRole('link', { name: 'Docs' }).click()
    await expect(page).toHaveURL(/docs/)
  })

  // ─── getByText — Finding Elements by Their Content ─────────────────────────

  test('getByText: find an element with specific text', async ({ page }) => {
    /**
     * Finds any element that contains this text.
     * Useful for paragraphs, labels, badges.
     *
     * Default is partial match — "Playwright" matches "Playwright enables..."
     */
    await expect(page.getByText('Playwright enables')).toBeVisible()
  })

  test('getByText: exact match vs partial match', async ({ page }) => {
    /**
     * Without exact: true, getByText matches if the text is CONTAINED anywhere.
     * With exact: true, the text must match completely.
     */

    // Partial match (default) — matches anything containing "Playwright"
    const partial = page.getByText('Playwright', { exact: false })
    // There might be many elements — that's fine, we're just asserting one is visible

    // Exact match — must be exactly this text, nothing more
    // (Useful when partial would match too many things)
    const exactText = page.getByText('Get started')
    await expect(exactText.first()).toBeVisible()
  })

  // ─── Chaining Locators ────────────────────────────────────────────────────

  test('chaining: find a link inside the navigation', async ({ page }) => {
    /**
     * Sometimes you need to narrow down to a section first,
     * then find an element within it.
     *
     * This avoids matching the same text in multiple places on the page.
     */
    const nav = page.getByRole('navigation')
    const docsLink = nav.getByRole('link', { name: 'Docs' })
    await expect(docsLink).toBeVisible()
    await docsLink.click()
    await expect(page).toHaveURL(/docs/)
  })

  // ─── Handling Lists ───────────────────────────────────────────────────────

  test('nth: get the first matching element', async ({ page }) => {
    /**
     * When getByRole or getByText matches multiple elements,
     * use .first(), .last(), or .nth(index) to pick one.
     */
    const firstLink = page.getByRole('link').first()
    await expect(firstLink).toBeVisible()
  })

  test('filter: narrow down matches by text', async ({ page }) => {
    /**
     * .filter() lets you pick from multiple matches based on content.
     * More reliable than .nth() because it doesn't depend on position.
     */
    const links = page.getByRole('link')
    const docsLink = links.filter({ hasText: 'Docs' })
    await expect(docsLink.first()).toBeVisible()
  })

})

// ─── EXERCISES ────────────────────────────────────────────────────────────────
// Uncomment and complete these tests:

/*
test('EXERCISE 1: Find the search button/input on playwright.dev', async ({ page }) => {
  await page.goto('https://playwright.dev/')

  // Hint: look for a button or link related to search
  // Try: page.getByRole('button', { name: '???' })
  const searchElement = page.getByRole('???' , { name: '???' })
  await expect(searchElement).toBeVisible()
})

test('EXERCISE 2: Navigate to the API docs page', async ({ page }) => {
  await page.goto('https://playwright.dev/')

  // Find and click the "API" link in the navigation
  // Then assert the URL contains "api"
})

test('EXERCISE 3: Find the GitHub link', async ({ page }) => {
  await page.goto('https://playwright.dev/')

  // Hint: It's a link in the header area
  // Try getByRole('link') with filter, or getByLabel
})
*/
