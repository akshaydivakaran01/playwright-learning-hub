/**
 * dashboard.spec.ts — Dashboard App Tests
 *
 * WHAT WE'RE TESTING:
 * A data table with search, filter, sort, loading state, and error state.
 *
 * TESTING STRATEGY:
 * The dashboard fetches data asynchronously — we must wait for it to load
 * before making assertions. This is the most common source of flaky tests.
 *
 * KEY CONCEPTS SHOWN HERE:
 *  1. Waiting for async data to load (loading state → table visible)
 *  2. Search and filter interactions
 *  3. Count assertions (how many rows after filtering?)
 *  4. API mocking with page.route() to test error and empty states
 *  5. Sorting table columns
 */

import { test, expect } from '@playwright/test'

// Helper: wait for the data to load (spinner disappears, table appears)
// WHY A HELPER: Multiple tests need to wait for loading. DRY principle.
async function waitForTableLoaded(page: any) {
  // Wait for spinner to disappear
  await expect(page.getByTestId('loading-state')).toBeHidden()
  // Wait for table to appear
  await expect(page.getByRole('table', { name: 'Users table' })).toBeVisible()
}

test.describe('Dashboard — Data Loading', () => {

  test('shows loading spinner while data is being fetched', async ({ page }) => {
    // WHY THIS TEST: Loading states give users feedback. If missing, the app
    // looks broken during the 1-second fetch delay.
    await page.goto('/')

    // The spinner should be visible immediately on page load
    await expect(page.getByTestId('loading-state')).toBeVisible()
    await expect(page.getByTestId('spinner')).toBeVisible()
  })

  test('displays user table after data loads', async ({ page }) => {
    await page.goto('/')
    await waitForTableLoaded(page)

    // Table should have 8 rows (our full dataset)
    await expect(page.getByTestId('users-table-body').getByRole('row')).toHaveCount(8)
  })

  test('shows correct user count in header', async ({ page }) => {
    await page.goto('/')
    await waitForTableLoaded(page)

    await expect(page.getByTestId('user-count')).toHaveText('8 of 8 users')
  })

  test('displays user names in the table', async ({ page }) => {
    await page.goto('/')
    await waitForTableLoaded(page)

    // Verify a few specific users are present
    await expect(page.getByTestId('user-name-1')).toHaveText('Alice Johnson')
    await expect(page.getByTestId('user-name-2')).toHaveText('Bob Smith')
  })

})

test.describe('Dashboard — Search', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await waitForTableLoaded(page)
  })

  test('filters users by name search', async ({ page }) => {
    // Type in the search box
    await page.getByLabel('Search users').fill('alice')

    // Only Alice should appear
    await expect(page.getByTestId('users-table-body').getByRole('row')).toHaveCount(1)
    await expect(page.getByTestId('user-name-1')).toBeVisible()
  })

  test('filters users by email search', async ({ page }) => {
    await page.getByLabel('Search users').fill('bob@company')

    await expect(page.getByTestId('users-table-body').getByRole('row')).toHaveCount(1)
    await expect(page.getByTestId('user-name-2')).toBeVisible()
  })

  test('search is case-insensitive', async ({ page }) => {
    await page.getByLabel('Search users').fill('ALICE')
    await expect(page.getByTestId('users-table-body').getByRole('row')).toHaveCount(1)
  })

  test('shows empty state when no users match search', async ({ page }) => {
    await page.getByLabel('Search users').fill('zzznomatch')

    await expect(page.getByTestId('empty-state')).toBeVisible()
    await expect(page.getByText('No users found')).toBeVisible()
  })

  test('updates user count as you type', async ({ page }) => {
    await expect(page.getByTestId('user-count')).toHaveText('8 of 8 users')

    await page.getByLabel('Search users').fill('a') // Matches several names

    // Count should decrease
    const count = page.getByTestId('user-count')
    await expect(count).not.toHaveText('8 of 8 users')
  })

})

test.describe('Dashboard — Filters', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await waitForTableLoaded(page)
  })

  test('filters users by Admin role', async ({ page }) => {
    // WHY: Role filter should show only users with that role
    await page.getByLabel('Filter by role').selectOption('Admin')

    // We have 2 admins in our dataset (Alice and Frank)
    await expect(page.getByTestId('users-table-body').getByRole('row')).toHaveCount(2)
    await expect(page.getByTestId('user-count')).toHaveText('2 of 8 users')
  })

  test('filters users by Editor role', async ({ page }) => {
    await page.getByLabel('Filter by role').selectOption('Editor')
    // We have 3 editors (Bob, David, Henry)
    await expect(page.getByTestId('users-table-body').getByRole('row')).toHaveCount(3)
  })

  test('filters users by Active status', async ({ page }) => {
    await page.getByLabel('Filter by status').selectOption('Active')
    // We have 6 active users
    await expect(page.getByTestId('users-table-body').getByRole('row')).toHaveCount(6)
  })

  test('filters users by Inactive status', async ({ page }) => {
    await page.getByLabel('Filter by status').selectOption('Inactive')
    // We have 2 inactive users (Carol, Grace)
    await expect(page.getByTestId('users-table-body').getByRole('row')).toHaveCount(2)
  })

  test('can combine role and status filters', async ({ page }) => {
    // WHY: Multiple filters should AND together, not OR
    await page.getByLabel('Filter by role').selectOption('Editor')
    await page.getByLabel('Filter by status').selectOption('Active')

    // Active editors: Bob, David, Henry = 3
    await expect(page.getByTestId('users-table-body').getByRole('row')).toHaveCount(3)
  })

  test('shows clear filters button when filters are active', async ({ page }) => {
    // Initially no clear button
    await expect(page.getByTestId('clear-filters')).not.toBeVisible()

    await page.getByLabel('Filter by role').selectOption('Admin')

    // Now clear button appears
    await expect(page.getByTestId('clear-filters')).toBeVisible()
  })

  test('clear filters resets all filters and shows all users', async ({ page }) => {
    // Apply filters
    await page.getByLabel('Filter by role').selectOption('Admin')
    await expect(page.getByTestId('users-table-body').getByRole('row')).toHaveCount(2)

    // Clear them
    await page.getByTestId('clear-filters').click()

    // All 8 users back
    await expect(page.getByTestId('users-table-body').getByRole('row')).toHaveCount(8)
    await expect(page.getByTestId('clear-filters')).not.toBeVisible()
  })

})

test.describe('Dashboard — Sorting', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await waitForTableLoaded(page)
  })

  test('can sort users by name ascending', async ({ page }) => {
    await page.getByTestId('sort-name').click()

    // First row should be Alice (A comes first alphabetically)
    const firstRow = page.getByTestId('users-table-body').getByRole('row').first()
    await expect(firstRow).toContainText('Alice Johnson')
  })

  test('clicking sort column twice reverses sort direction', async ({ page }) => {
    // Click once = ascending
    await page.getByTestId('sort-name').click()
    const firstRowAsc = page.getByTestId('users-table-body').getByRole('row').first()
    await expect(firstRowAsc).toContainText('Alice Johnson')

    // Click again = descending — last alphabetically should be first
    await page.getByTestId('sort-name').click()
    const firstRowDesc = page.getByTestId('users-table-body').getByRole('row').first()
    await expect(firstRowDesc).not.toContainText('Alice Johnson')
  })

})

test.describe('Dashboard — API Mocking', () => {
  /**
   * WHY MOCK THE API?
   * We can't reliably trigger error states in a real backend during tests.
   * page.route() lets us intercept the fetch call and return whatever we want.
   * This lets us test error and empty states with complete control.
   *
   * NOTE: This app simulates the API with a setTimeout, so we use the URL
   * query param trick to trigger the error state instead of routing.
   * In a real app with a real backend, you'd use page.route() to intercept.
   */

  test('shows error state when API fails', async ({ page }) => {
    // Navigate with error flag (simulates API failure)
    await page.goto('/?error=true')

    // Loading spinner appears first...
    await expect(page.getByTestId('loading-state')).toBeVisible()

    // ...then error state appears
    await expect(page.getByTestId('error-state')).toBeVisible()
    await expect(page.getByText('Failed to load users')).toBeVisible()
  })

  test('demonstrates page.route() for real API mocking', async ({ page }) => {
    /**
     * This test shows how you'd mock a REAL API endpoint.
     * In production apps, replace the URL with your actual API endpoint.
     *
     * page.route() intercepts the request before it reaches the server
     * and returns our fake response instead.
     */
    await page.route('**/api/users', route => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          { id: 99, name: 'Mocked User', email: 'mock@test.com', role: 'Admin', status: 'Active', joinedDate: '2024-01-01' }
        ]),
      })
    })

    // This test shows the PATTERN, but since our app doesn't call /api/users,
    // the mock won't actually trigger. In your real project it would.
    await page.goto('/')
    await waitForTableLoaded(page)

    // In a real app you'd assert:
    // await expect(page.getByText('Mocked User')).toBeVisible()
    // await expect(page.getByTestId('users-table-body').getByRole('row')).toHaveCount(1)
    expect(true).toBe(true) // Placeholder — shows the pattern
  })

  test('demonstrates mocking a 500 error response', async ({ page }) => {
    /**
     * How to test the "server is down" error state in a real app.
     */
    await page.route('**/api/users', route => {
      route.fulfill({
        status: 500,
        body: 'Internal Server Error',
      })
    })

    // In a real app, your error handler would catch this and show the error state.
    await page.goto('/')
    expect(true).toBe(true) // Placeholder — shows the pattern
  })

})
