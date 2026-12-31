# Create a New React Native CLI + TypeScript Project

Confirm first: app name (letters and numbers only), folder, bundle/application ID, package manager, platforms.
Never create the project inside another project or over existing files.

## 1. Check the computer
`node -v` · `java -version` · `adb --version` · `xcodebuild -version` and `pod --version` (Mac)
Compare with https://reactnative.dev/docs/set-up-your-environment and report anything missing.

## 2. Choose the version
Use a current supported release from https://reactnative.dev/releases/overview and check that every library below supports it.

## 3. Create
```bash
npx @react-native-community/cli@latest init MyApp
```
To pin a version, replace X.XX.X in both places:
```bash
npx @react-native-community/cli@X.XX.X init MyApp --version X.XX.X
```

## 4. Run the empty app before adding anything
```bash
cd MyApp
npm start            # keep running
npm run android      # second terminal
npm run ios          # Mac only
```
If iOS pods fail: `cd ios && bundle install && bundle exec pod install`

## 5. Foundation (in this order, run the app after each)
1. TypeScript strict mode, lint, Prettier, Jest
2. Folder structure (architecture.md)
3. Theme and styled-components theme types
4. Localization
5. Navigation
6. API client and environment config
7. Storage, common components, error boundary

Add only libraries the app needs, after approval (dependencies.md). Then run setup mode for AI_CONTEXT, report, and stop.
