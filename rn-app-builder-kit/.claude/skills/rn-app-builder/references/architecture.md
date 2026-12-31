# Architecture

Use this for new and migrated projects. Another existing project keeps its own structure.

```text
MyApp/
  __tests__/  android/  ios/  docs/  patches/
  src/
    assets/        fonts/  Images/
    components/    shared UI: CustomButton/CustomButton.tsx + CustomButtonStyle.ts
    config/        APIConfig/index.ts (base URL per environment)
    constants/
    container/     screens: AuthFlow/Login/LoginScreen.tsx + LoginScreenStyle.ts
                   MainFlow/Home/... (sub-screens stay inside their parent)
    functions/     app-wide functions, push notifications
    helper/        common styles and constants
    hooks/
    locales/       baseLocalization.ts, en.ts (one file per language)
    navigation/    AppNavigator, AuthNavigator, MainStackNavigator, RootNavigator,
                   routeNames.ts, safeGoBack.ts
    service/       feature API operations, sockets
    types/         shared types, styled.d.ts
    utils/         api/ (api.ts, endpoints.ts, apiError.ts)
                   context/contextProvider.tsx
                   helpers/   formatting, PDF, payments, maps
                   theme/     colors, fonts, images, index, responsive, screens
  App.tsx
  index.js        entry file stays .js
```
Folder names like Login and Home are examples. Create a folder only when it is needed.

Data flow: **Screen → hook → service → API client**. Screens never call Axios directly.

## Default libraries (confirm before adding)
| Need | Default |
|---|---|
| Project | React Native CLI + TypeScript strict |
| Styling | styled-components/native |
| Navigation | React Navigation (native stack, bottom tabs) |
| HTTP | Axios |
| Shared state | React Context; local state for local UI |
| Translation | i18next, react-i18next, react-native-localize |
| Secrets | react-native-keychain |
| Simple storage | react-native-mmkv |
| Animation and gestures | react-native-reanimated, react-native-worklets, react-native-gesture-handler |
| Safe areas | react-native-safe-area-context |
| Tests | Jest, React Native Testing Library |

## Choosing versions
Never install "latest" blindly. Check the React Native release page and each library's compatibility table first.
Note: Reanimated 4 needs the New Architecture, and `react-native-worklets/plugin` must be the LAST Babel plugin.

## API rules
Full guide with code: `api-integration.md`.

- Base URL comes from environment config. Endpoint paths live in one file.
- One Axios instance with a timeout and one shared error shape.
- Every data screen handles: loading, success, empty, error, retry.
- Block double submits. Never auto-retry payments or other non-repeatable requests.
- Record each real endpoint in `AI_CONTEXT/API.md`.
