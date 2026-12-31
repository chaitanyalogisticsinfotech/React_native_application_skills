# Planning

Write no app code in this mode.

## Find out
- What the app or feature does, who uses it, and what "done" means
- Screens, navigation flow, entry and exit points
- API documentation, login rules, local storage, offline behaviour
- Design reference (screenshots, Figma, brand colors, fonts)
- Permissions, notifications, payments, deep links, analytics (only if needed)
- For an existing app: React Native version, architecture (old or new), libraries, what currently fails

## Write the plan into `AI_CONTEXT/TASKS.md`
Split work into small tasks. Each task must be finishable and testable on its own.
For each task give: goal, files likely touched, states to handle, how to test, risks.

Then stop and wait for approval.

## Moving a native app (Swift/Kotlin) to React Native
For Swift, follow `migration.md`.
1. List every screen, API call, stored value, SDK and background behaviour in the native app.
2. Treat the native code as the source of truth. Do not "improve" behaviour unless asked.
3. Keep the native project untouched; build React Native in its own folder.
4. Move one screen at a time and compare both apps side by side.
5. Record anything that cannot be matched in `KNOWN_ISSUES.md`.
