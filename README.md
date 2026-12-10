# Playwright + TypeScript E2E Showcase

[![Playwright Tests](https://github.com/Z0ck0/playwright-ts-e2e-showcase/actions/workflows/playwright.yml/badge.svg)](https://github.com/Z0ck0/playwright-ts-e2e-showcase/actions/workflows/playwright.yml)

End-to-end tests for [saucedemo.com](https://www.saucedemo.com), a public demo shop, written the way I structure UI automation at work: page objects, custom fixtures, typed test data and CI on every push.

## What is covered

| Area | Scenarios |
|---|---|
| Login | valid user, locked-out user, wrong password, required fields, redirect when signed out |
| Inventory | sort by price and name, cart badge on add/remove |
| Checkout | full purchase with price-total check, required-field validation |

Runs on Chromium, Firefox and a mobile Chrome viewport.

## Design choices

- **Page Object Model** (`src/pages/`): pages expose locators and actions; assertions stay in the tests.
- **Custom fixtures** (`src/fixtures/test.ts`): page objects are injected, and a `loggedIn` fixture removes repeated login steps.
- **Stable locators**: `testIdAttribute` is set to the site's `data-test` attribute, so tests use `getByTestId()` instead of CSS chains.
- **Data-driven cases**: required-field checks are generated from small tables instead of copy-pasted tests.
- **No hard waits**: only web-first assertions.
- **CI**: GitHub Actions runs type-check and the suite on every push, PR and weekly, and uploads the HTML report with traces for failures.
- **AI-assisted authoring**: [`CLAUDE.md`](CLAUDE.md) holds the conventions AI agents follow when they write tests here, so generated code matches the rest of the suite.

## Run it

```bash
npm ci
npx playwright install
npm test            # all browsers
npm run test:ui     # Playwright UI mode
npm run report      # open the last HTML report
```

## Structure

```
src/
  data/        users, products, checkout data
  fixtures/    extended test with page objects
  pages/       LoginPage, InventoryPage, CartPage, CheckoutPage
tests/         login, inventory, checkout specs
.github/workflows/playwright.yml
```

The demo credentials in `src/data/users.ts` are the public ones shown on the saucedemo login page.
