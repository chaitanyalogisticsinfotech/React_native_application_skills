# Libraries and Versions

Before adding any library:
1. Name the exact need. Can React Native or an installed library already do it?
2. Check it works with this React Native and React version, and with the app's architecture (old or new).
3. Check maintenance, known issues, native setup and app size.
4. Explain the choice and one alternative. Wait for approval.

Rules
- Do not install "latest" without checking. Do not upgrade unrelated packages.
- Keep the same package manager and lock file.
- Before debugging a build, record Node, React Native, JDK, Gradle, Kotlin, Android SDK, Xcode, CocoaPods and iOS target versions.
- After a native library change run pod install (iOS) and rebuild both apps.
- Record library, version and reason in `AI_CONTEXT/ARCHITECTURE.md`.
