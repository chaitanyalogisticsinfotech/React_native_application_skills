# Testing

## Protect existing features first
1. Before changing code, run type-check, lint and tests. Write down failures that already exist.
2. Note which screens use the code you will touch.
3. After the change, run the same checks and re-test those screens.

## Write tests for
Logic and validation, hooks, API mapping and errors, login and navigation guards, main user actions.

## Commands (use the project's own scripts)
`npx tsc --noEmit` · lint script · `npx jest` · Android and iOS builds

## Manual checks
- Happy path and every error state
- No internet, slow internet, request timeout
- Fast repeated taps; leaving the screen while loading
- Back button and swipe back
- Permission denied
- App sent to background and reopened; fresh install; update over old version
- Small and large screen, large font, dark mode

## Report
Command, device, result. Say "not tested" when it was not. A passing build is not a tested app.
