# App 02 — Dashboard App

**What this app is:** A user management table with search, filters, sorting, loading states, and error states.

**What you'll learn from its tests:** Async data loading, search/filter interactions, count assertions, and API mocking with `page.route()`.

---

## Running

```bash
cd apps/02-dashboard-app
npm install
npx playwright install
npm run dev   # Starts at http://localhost:3002
npm test
```

---

## App Features

- User data table (8 users)
- Search by name or email
- Filter by role (Admin / Editor / Viewer)
- Filter by status (Active / Inactive)
- Sort by any column
- 1-second simulated loading delay
- Error state (add `?error=true` to URL to trigger)
- Empty state (when filters match nothing)

---

## Testing Strategy

**`dashboard.spec.ts`** is split into 5 describe blocks, each focusing on one concern:

### 1. Data Loading
The most important thing to get right. Tests verify:
- The loading spinner appears immediately (not skipped)
- The table appears after data loads
- The user count is correct

**Key lesson:** Always `await` the loading state to disappear before asserting on data. Use `waitForTableLoaded()` helper to avoid repeating this pattern.

### 2. Search
Test that search filters results correctly. We test:
- Name search, email search, case-insensitivity
- Empty state when nothing matches
- Count updating as you type

### 3. Filters
Each filter value is tested independently. Combined filters are also tested to verify they AND together (not OR).

**Why test the count?** `toHaveCount(3)` is more precise than just checking a few rows exist. It catches bugs where the filter shows too many OR too few results.

### 4. Sorting
Verify sort direction changes the first row. Testing the full sorted order of 8 rows would be brittle — we test the observable effect instead.

### 5. API Mocking
**This is the most important section for learning.** It demonstrates `page.route()` — the most powerful tool for testing async apps.

**Why mock?**
- To test error states (you can't make a real server fail on demand)
- To test empty states (you can't guarantee the database is empty)
- To test specific data shapes (you can't guarantee what the server returns)
- To make tests fast and independent of external services

---

## Concepts Demonstrated

| Concept | Where |
|---|---|
| Waiting for async data | `waitForTableLoaded()` helper |
| `toHaveCount` | Filter and loading tests |
| `selectOption` | Filter tests |
| Combining filters | `'can combine role and status filters'` |
| `page.route()` for mocking | API Mocking describe block |
| Testing error states | `'shows error state when API fails'` |
| Testing empty states | `'shows empty state when...'` |

---

→ **Next App: [03 — E-Commerce App](../03-ecommerce-app/README.md)**
