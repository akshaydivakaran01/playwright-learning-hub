/**
 * assertions.spec.ts — Practice all Playwright assertion types
 *
 * Run: npx playwright test assertions.spec.ts --headed
 * Target: https://playwright.dev
 */

import { test, expect } from '@playwright/test'

test.describe('Assertions Practice', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://playwright.dev/')
  })

  test('page assertions: toHaveURL and toHaveTitle', async ({ page }) => {
    await expect(page).toHaveURL('https://playwright.dev/')
    await expect(page).toHaveTitle(/Playwright/)
  })

  test('visibility: toBeVisible and toBeHidden', async ({ page }) => {
    // Something that IS visible
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    // Something that ISN'T visible — text that doesn't exist on this page
    await expect(page.getByText('zzznot-on-this-page')).toBeHidden()
  })

  test('text: toHaveText and toContainText', async ({ page }) => {
    // toContainText — partial match (more flexible)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Playwright')

    // toHaveText — must match the full visible text (use regex for flexibility)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Playwright enables/)
  })

  test('not modifier — negating assertions', async ({ page }) => {
    // The word "React" shouldn't be in the main heading
    await expect(page.getByRole('heading', { level: 1 })).not.toContainText('React')

    // A non-existent element
    await expect(page.getByText('This text does not exist')).not.toBeVisible()
  })

  test('count: toHaveCount', async ({ page }) => {
    // There should be multiple navigation links
    const navLinks = page.getByRole('navigation').getByRole('link')
    const count = await navLinks.count()
    expect(count).toBeGreaterThan(0)

    // Or use toHaveCount for exact number (update if site changes)
    await expect(navLinks).toHaveCount(count) // Flexible: whatever count currently is
  })

  test('soft assertions: collect multiple failures', async ({ page }) => {
    /**
     * Soft assertions don't stop the test when they fail.
     * All failures are reported together at the end.
     *
     * Use when checking multiple independent things on the same page.
     */
    await expect.soft(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect.soft(page.getByRole('link', { name: 'Get started' })).toBeVisible()
    await expect.soft(page.getByRole('link', { name: 'Docs' })).toBeVisible()

    // If any soft assertion fails, the test is marked failed at the end
    // but all three checks ran
  })

  test('URL assertion after navigation', async ({ page }) => {
    await page.getByRole('link', { name: 'Get started' }).click()

    // After navigation, URL should change
    await expect(page).toHaveURL(/intro/)
    // And the heading on the new page should reflect content
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible()
  })

})
