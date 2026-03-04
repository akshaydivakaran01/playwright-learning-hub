# App 01 — Auth App

**What this app is:** A login and registration flow with a protected dashboard.

**What you'll learn from its tests:** Page Object Model, form testing, error message validation, loading states, and post-login behaviour.

---

## Running the App

```bash
cd apps/01-auth-app
npm install
npx playwright install
npm run dev         # Starts at http://localhost:3001
```

## Running the Tests

```bash
# Run all tests (headless)
npm test

# Watch tests run in the browser
npm run test:headed

# Interactive UI mode (recommended for learning)
npm run test:ui
```

---

## App Features

- **Login** — email + password, with validation and error messages
- **Register** — full name, email, password with confirmation
- **Dashboard** — shows user info, stats; protected (only visible after login)
- **Logout** — returns to login page

**Test credentials:**
- Email: `alice@test.com` or `bob@test.com`
- Password: `password123`

---

## Testing Strategy

### What we test and why

**`login.spec.ts`**

We test the login page exhaustively because authentication is the most critical flow in any app. A broken login means nobody can use the product.

We test:
- The form renders correctly (all fields present, button disabled)
- The happy path (valid credentials → dashboard)
- Every error state (wrong email, wrong password, bad format)
- The loading state (button text changes, prevents double-submit)
- Remember me checkbox behaviour
- Navigation to register page

**`register.spec.ts`**

Registration has multiple validation rules. We test each one independently — not all in one test — so a failure pinpoints exactly which rule is broken.

We test each validation rule with a dedicated test:
- Empty name → specific error message
- Invalid email → specific error message
- Short password → specific error message  
- Mismatched passwords → specific error message
- Valid form → account created, dashboard shown

### Why we use the Page Object Model

The `LoginPage` class in `tests/pages/LoginPage.ts` stores all locators in one place. Both `login.spec.ts` and any future test file can import it.

**Without POM:** If the "Sign in" button text changes to "Log in", you update it in every test file.

**With POM:** You update `LoginPage.ts` once. All tests automatically use the new locator.

### Why we test error messages specifically

It's not enough to check that "an error appeared". Testing the specific message:
1. Confirms the right error was triggered (not a random one)
2. Catches regressions where error copy changes unexpectedly
3. Ensures the message is actually helpful to users

### What we deliberately don't test

- **The visual design** — CSS classes and colors. These change too often and don't affect functionality.
- **Every possible invalid email** — We test one representative case. We trust the validation logic, not exhaustively probe it.
- **Browser back/forward buttons** — This is a SPA; URL doesn't change between routes.

---

## Concepts Demonstrated

| Concept | Where to find it |
|---|---|
| Page Object Model | `tests/pages/LoginPage.ts` |
| `test.describe` grouping | `login.spec.ts` — two describe blocks |
| `test.beforeEach` | Both test files |
| Form interaction | Both test files |
| Error message assertions | `login.spec.ts`, `register.spec.ts` |
| Loading state testing | `login.spec.ts` |
| `toContainText` vs `toHaveText` | Both test files |
| `toBeEnabled` / `toBeDisabled` | `login.spec.ts` |
| `toBeChecked` | `login.spec.ts` |

---

→ **Next App: [02 — Dashboard App](../02-dashboard-app/README.md)**
