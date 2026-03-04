/**
 * register.spec.ts — Registration Page Tests
 *
 * WHAT WE'RE TESTING:
 * The registration form — field validation, error messages per field,
 * and successful account creation.
 *
 * TESTING STRATEGY:
 * Registration forms have many validation rules. We test each rule
 * independently so failures are easy to diagnose.
 *
 * KEY INSIGHT: We test the error MESSAGES, not just that an error exists.
 * "Password must be at least 8 characters" is more useful to verify
 * than just checking that some red text appeared.
 */

import { test, expect } from '@playwright/test'

test.describe('Registration Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    // Navigate to register page
    await page.getByTestId('go-to-register').click()
    await expect(page.getByRole('heading', { name: 'Create account' })).toBeVisible()
  })

  // ─── Page Structure ──────────────────────────────────────────────────────

  test('displays all required form fields', async ({ page }) => {
    await expect(page.getByLabel('Full name')).toBeVisible()
    await expect(page.getByLabel('Email address')).toBeVisible()
    await expect(page.getByLabel('Password')).toBeVisible()
    await expect(page.getByLabel('Confirm password')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Create account' })).toBeVisible()
  })

  test('submit button is disabled when form is empty', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Create account' })).toBeDisabled()
  })

  // ─── Field Validation ─────────────────────────────────────────────────────
  // Each test submits the form with one thing wrong to check that specific error.

  test('shows error when name is empty', async ({ page }) => {
    // Fill everything EXCEPT name
    await page.getByLabel('Email address').fill('newuser@test.com')
    await page.getByLabel('Password').fill('password123')
    await page.getByLabel('Confirm password').fill('password123')
    // We need to type something in name and clear it to trigger submit
    // OR we just click submit with name empty
    await page.getByLabel('Full name').fill('a')
    await page.getByLabel('Full name').clear()
    await page.getByRole('button', { name: 'Create account' }).click()

    await expect(page.getByRole('alert').first()).toContainText('Full name is required')
  })

  test('shows error for invalid email format', async ({ page }) => {
    await page.getByLabel('Full name').fill('Jane Smith')
    await page.getByLabel('Email address').fill('not-valid-email')
    await page.getByLabel('Password').fill('password123')
    await page.getByLabel('Confirm password').fill('password123')
    await page.getByRole('button', { name: 'Create account' }).click()

    await expect(page.getByRole('alert')).toContainText('valid email')
  })

  test('shows error when password is too short', async ({ page }) => {
    // WHY THIS TEST: Password rules should be enforced with clear messaging.
    await page.getByLabel('Full name').fill('Jane Smith')
    await page.getByLabel('Email address').fill('jane@test.com')
    await page.getByLabel('Password').fill('short')          // Less than 8 chars
    await page.getByLabel('Confirm password').fill('short')
    await page.getByRole('button', { name: 'Create account' }).click()

    await expect(page.getByRole('alert')).toContainText('at least 8 characters')
  })

  test('shows error when passwords do not match', async ({ page }) => {
    // WHY THIS TEST: Mismatched passwords are a common UX failure point.
    await page.getByLabel('Full name').fill('Jane Smith')
    await page.getByLabel('Email address').fill('jane@test.com')
    await page.getByLabel('Password').fill('password123')
    await page.getByLabel('Confirm password').fill('differentpassword')
    await page.getByRole('button', { name: 'Create account' }).click()

    await expect(page.getByRole('alert')).toContainText('Passwords do not match')
  })

  // ─── Successful Registration ──────────────────────────────────────────────

  test('creates account and shows dashboard for new user', async ({ page }) => {
    // WHY THIS TEST: The happy path — verify a new user can complete registration.
    await page.getByLabel('Full name').fill('Jane Smith')
    await page.getByLabel('Email address').fill('jane@test.com')
    await page.getByLabel('Password').fill('securepassword')
    await page.getByLabel('Confirm password').fill('securepassword')
    await page.getByRole('button', { name: 'Create account' }).click()

    // Should arrive on dashboard with the new user's name
    await expect(page.getByTestId('welcome-banner')).toBeVisible()
    await expect(page.getByTestId('user-name')).toHaveText('Jane Smith')
  })

  test('shows loading state while creating account', async ({ page }) => {
    await page.getByLabel('Full name').fill('Jane Smith')
    await page.getByLabel('Email address').fill('jane@test.com')
    await page.getByLabel('Password').fill('securepassword')
    await page.getByLabel('Confirm password').fill('securepassword')
    await page.getByRole('button', { name: 'Create account' }).click()

    // The button text changes while loading
    await expect(page.getByRole('button', { name: 'Creating account...' })).toBeVisible()
  })

  // ─── Navigation ──────────────────────────────────────────────────────────

  test('navigates back to login page via sign in link', async ({ page }) => {
    await page.getByTestId('go-to-login').click()
    await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible()
  })

})
