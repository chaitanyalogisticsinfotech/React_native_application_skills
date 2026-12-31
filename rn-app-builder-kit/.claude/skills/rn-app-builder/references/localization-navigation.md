# Localization and Navigation

## Localization
- Confirm supported languages and the fallback language.
- No hardcoded user text, including alerts, errors, placeholders and accessibility labels.
- Group keys by screen (`login.title`). Every key exists in every language.
- Handle plurals, dates, numbers, currency and right-to-left layout where needed.
- An in-app language choice beats the device language.
- Do not machine-translate legal, money or safety text without human review.

## Navigation
- Keep route names and param types in one place.
- Separate login flow and main flow. Choose the first screen from a checked login state.
- Pass IDs in params, not large objects.
- Decide back button, swipe back, modal and deep link behaviour on purpose.
- Test deep links with the app closed and with it open.
- Add no screens that are not in the approved plan.
