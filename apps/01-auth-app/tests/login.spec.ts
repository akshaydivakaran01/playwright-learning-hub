/**
 * login.spec.ts — Login Page Tests
 *
 * WHAT WE'RE TESTING:
 * The login form behaviour — what happens when you submit with valid credentials,
 * wrong credentials, or missing fields.
 *
 * TESTING STRATEGY:
 * We test from the USER's perspective:
 *   - What does the user see when they do X?
 *   - Are they redirected correctly?
 *   - Do error messages make sense?
 *
 * We use the Page Object Model (LoginPage class) to avoid repeating
 * locator code across multiple test files.
 *
 * VALID TEST CREDENTIALS:
 *   Email: alice@test.com
 *   Password: password123
 */

import { test, expect } from '@playwright/test'
import { LoginPage } from './pages/LoginPage'

// Group all login-related tests together
test.describe('Login Page', () => {

  // Before each test, create a LoginPage instance and navigate to it.
  // This avoids repeating these 2 lines in every test.
  let loginPage: LoginPage

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page)
    await loginPage.goto()
  })

  // ─── Page Structure Tests ──────────────────────────────────────────────────
  // Verify the page renders correctly before we even interact with it.

  test('displays the login form with all required fields', async ({ page }) => {
    // Check the heading
    await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible()

    // Check all form fields are present
    await expect(loginPage.emailInput).toBeVisible()
    await expect(loginPage.passwordInput).toBeVisible()
    await expect(loginPage.rememberMeCheckbox).toBeVisible()

    // Sign in button should be present but disabled (no input yet)
    await expect(loginPage.loginButton).toBeVisible()
    await expect(loginPage.loginButton).toBeDisabled()
  })

  test('enables sign in button when both fields are filled', async () => {
    // Initially disabled
    await expect(loginPage.loginButton).toBeDisabled()

    // Fill in both fields
    await loginPage.emailInput.fill('user@test.com')
    await loginPage.passwordInput.fill('somepassword')

    // Now it should be enabled
    await expect(loginPage.loginButton).toBeEnabled()
  })

  test('has a link to the registration page', async () => {
    await expect(loginPage.goToRegisterLink).toBeVisible()
  })

  // ─── Successful Login ──────────────────────────────────────────────────────

  test('redirects to dashboard after successful login', async ({ page }) => {
    // WHY THIS TEST: The most important thing login does is get the user to the dashboard.
    await loginPage.login('alice@test.com', 'password123')

    // After login, the dashboard welcome banner should appear
    // We don't check URL because this is a SPA (single page app) — the URL doesn't change.
    // Instead, we check what the USER sees.
    await expect(page.getByTestId('welcome-banner')).toBeVisible()
    await expect(page.getByRole('heading', { name: /Welcome back, Alice/i })).toBeVisible()
  })

  test('shows correct user name on dashboard after login', async ({ page }) => {
    // WHY THIS TEST: Verify the right user's data is displayed, not just ANY user data.
    await loginPage.login('alice@test.com', 'password123')

    // The header should show the logged-in user's name
    await expect(page.getByTestId('user-name')).toHaveText('Alice Johnson')
  })

  test('can log in as different users', async ({ page }) => {
    // WHY THIS TEST: Make sure the system works for more than one account.
    await loginPage.login('bob@test.com', 'password123')
    await expect(page.getByTestId('user-name')).toHaveText('Bob Smith')
  })

  // ─── Failed Login — Error Messages ────────────────────────────────────────
  // WHY THESE TESTS: Error messages guide users. We verify they're clear and correct.

  test('shows error when email does not exist', async () => {
    await loginPage.login('nobody@test.com', 'password123')

    await expect(loginPage.errorAlert).toBeVisible()
    await expect(loginPage.errorAlert).toContainText('No account found')
  })

  test('shows error when password is incorrect', async () => {
    await loginPage.login('alice@test.com', 'wrongpassword')

    await expect(loginPage.errorAlert).toBeVisible()
    await expect(loginPage.errorAlert).toContainText('Incorrect password')
  })

  test('shows error when email format is invalid', async ({ page }) => {
    // WHY THIS TEST: Client-side validation should prevent bad data before submission.
    await loginPage.emailInput.fill('not-an-email')
    await loginPage.passwordInput.fill('password123')
    await loginPage.loginButton.click()

    await expect(loginPage.errorAlert).toBeVisible()
    await expect(loginPage.errorAlert).toContainText('valid email')
  })

  test('shows loading state while signing in', async ({ page }) => {
    // WHY THIS TEST: The loading state prevents double-submission and gives feedback.
    await loginPage.emailInput.fill('alice@test.com')
    await loginPage.passwordInput.fill('password123')
    await loginPage.loginButton.click()

    // Immediately after clicking, button text should change
    // (The app has a simulated 800ms delay, so we can catch this)
    await expect(loginPage.loginButton).toHaveText('Signing in...')
  })

  // ─── Remember Me ──────────────────────────────────────────────────────────

  test('remember me checkbox can be checked and unchecked', async () => {
    // Initially unchecked
    await expect(loginPage.rememberMeCheckbox).not.toBeChecked()

    // Check it
    await loginPage.rememberMeCheckbox.check()
    await expect(loginPage.rememberMeCheckbox).toBeChecked()

    // Uncheck it
    await loginPage.rememberMeCheckbox.uncheck()
    await expect(loginPage.rememberMeCheckbox).not.toBeChecked()
  })

  // ─── Navigation ───────────────────────────────────────────────────────────

  test('navigates to registration page when clicking create account link', async ({ page }) => {
    await loginPage.goToRegisterLink.click()

    // We should now see the registration form
    await expect(page.getByRole('heading', { name: 'Create account' })).toBeVisible()
  })

})

// ─── Post-Login Tests ──────────────────────────────────────────────────────────
// Tests that require being logged in first. Separate describe block for clarity.

test.describe('After Login', () => {

  test.beforeEach(async ({ page }) => {
    // Log in before each test in this group
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.login('alice@test.com', 'password123')
    // Wait until we're on the dashboard
    await expect(page.getByTestId('welcome-banner')).toBeVisible()
  })

  test('can sign out and return to login page', async ({ page }) => {
    // WHY THIS TEST: Logout is a critical security feature.
    await page.getByTestId('logout-button').click()

    // Should be back on the login page
    await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible()
    await expect(page.getByTestId('welcome-banner')).not.toBeVisible()
  })

  test('dashboard shows user account details', async ({ page }) => {
    await expect(page.getByTestId('profile-name')).toHaveText('Alice Johnson')
    await expect(page.getByTestId('profile-email')).toHaveText('alice@test.com')
  })

})
