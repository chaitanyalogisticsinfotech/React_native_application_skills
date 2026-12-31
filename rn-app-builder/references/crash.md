# Crashes, Hangs and Errors

Find the cause with evidence before changing code.

1. Get exact steps, device, OS, app version, debug or release.
2. Read the logs:
   - Android: `adb logcat *:E` (or Android Studio Logcat)
   - iOS: Xcode console, device crash logs
   - JavaScript: Metro terminal and React Native DevTools
3. Reproduce it. If you cannot, say so and add safe logging.
4. Explain the cause in simple words, then make the smallest fix.
5. Add a test if possible and record it in `KNOWN_ISSUES.md`.

## Common causes
| Symptom | Check |
|---|---|
| "Cannot read property of undefined" | API data not checked before use |
| Red screen or closes after adding a library | Pods not installed, app not rebuilt, version mismatch |
| Reanimated / worklets error | Version pair and Babel plugin order, then reset Metro cache |
| Crash only in release | Android shrinker rules, missing env config, Hermes difference |
| Freeze or hang | Loop of effects and state updates, huge list, heavy work on JS thread |
| Memory grows | Timers, listeners or subscriptions not cleaned up |
| Crash on permission | Missing Info.plist text or AndroidManifest entry |

## Safety net
- Add an error boundary at the app root with a retry screen (it catches render errors only, not async or native crashes).
- Handle errors in async code with try/catch.
- Suggest a crash reporting service; add it only if the owner approves.
