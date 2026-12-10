# Conventions for AI coding agents

This repo is written with AI assistance (Claude Code, Cursor). These rules keep generated tests consistent with the hand-written ones. A human reviews every change before it is merged.

## Structure
- Page objects live in `src/pages/`, one class per page. They expose `Locator`s and user-level actions, never assertions.
- Tests import `test` and `expect` from `src/fixtures/test.ts`, not from `@playwright/test`.
- Use the `loggedIn` fixture instead of repeating the login steps.
- Test data lives in `src/data/`. No literals for users, products or prices inside specs.

## Locators
- Prefer `getByTestId()` (mapped to the site's `data-test` attribute), then `getByRole()`.
- No CSS chains, XPath or `nth()` unless there is no alternative, and then explain why in a comment.

## Assertions and waits
- Use web-first assertions (`await expect(locator).toHaveText(...)`).
- Never use `page.waitForTimeout()`.
- Each test checks one behaviour and is independent of the others.

## Before proposing a change
- `npm run typecheck` passes.
- `npx playwright test` passes locally on chromium.
- The test name says what the user sees, not how the code does it.
