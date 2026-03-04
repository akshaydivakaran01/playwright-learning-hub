import { Page, Locator } from '@playwright/test'

/**
 * LoginPage - Page Object Model
 *
 * This class represents the Login page and encapsulates all interactions with it.
 *
 * WHY PAGE OBJECT MODEL?
 * If the login form changes (e.g., the button label changes from "Sign in" to "Log in"),
 * you update it here once — not in every test file that uses the login page.
 *
 * HOW TO USE:
 *   const loginPage = new LoginPage(page)
 *   await loginPage.goto()
 *   await loginPage.login('user@test.com', 'password123')
 */
export class LoginPage {
  // Store locators as class properties — easy to update in one place
  readonly emailInput: Locator
  readonly passwordInput: Locator
  readonly loginButton: Locator
  readonly errorAlert: Locator
  readonly rememberMeCheckbox: Locator
  readonly goToRegisterLink: Locator

  constructor(private page: Page) {
    this.emailInput = page.getByLabel('Email address')
    this.passwordInput = page.getByLabel('Password')
    this.loginButton = page.getByRole('button', { name: 'Sign in' })
    this.errorAlert = page.getByRole('alert')
    this.rememberMeCheckbox = page.getByRole('checkbox', { name: 'Remember me' })
    this.goToRegisterLink = page.getByTestId('go-to-register')
  }

  /** Navigate to the login page */
  async goto() {
    await this.page.goto('/')
  }

  /** Fill in and submit the login form */
  async login(email: string, password: string) {
    await this.emailInput.fill(email)
    await this.passwordInput.fill(password)
    await this.loginButton.click()
  }

  /** Get the text of the error message (if visible) */
  async getErrorMessage() {
    return this.errorAlert.textContent()
  }
}
