# Native Swift to React Native Migration

The goal: iOS and Android apps that match the Swift app in features, business logic, API behaviour and UI.

## Rules
- The Swift code is the source of truth. Never invent APIs, fields, logic or screens.
- Never modify or delete the Swift source. Build React Native in its own folder.
- Do not drop or "improve" behaviour silently. Suggest it and let the owner decide.
- Unclear means ask.

## Phase 1: Audit (no app code)
Create `docs/MIGRATION_PLAN.md` with:
- Every screen and its Swift source file
- Navigation: stacks, tabs, modals, deep links
- Every API: method, URL, headers, request, response, errors
- Data models and storage (UserDefaults, Keychain, Core Data, files)
- Third-party SDKs and React Native replacements
- Permissions, push, background tasks, payments, maps
- Colors, fonts, images and all user-facing text
- What needs a custom native module
- Open questions
Then STOP and wait for confirmation.

## Phase 2: Foundation
Follow new-project.md and architecture.md. Then STOP for review.

## Phase 3: One feature at a time
Report what is done, pending and how to test it. Wait for approval before the next.

## Mapping
| Swift | React Native |
|---|---|
| UIViewController / SwiftUI View | Screen in `container/` |
| NavigationStack / UINavigationController | Native stack |
| TabView / UITabBarController | Bottom tabs |
| UITableView / UICollectionView | FlatList / SectionList |
| Codable model | Type in `types/` |
| URLSession / Alamofire | Axios service |
| UserDefaults | MMKV |
| Keychain | react-native-keychain |
| Localizable.strings / String Catalog | `locales/` |
| Asset colors | `utils/theme/colors.ts` |

## Existing users
The new iOS app is an update of the old one: keep the same bundle identifier.
Plan how saved login and local data will be read. MMKV does not read UserDefaults, and saved Keychain items may not match the library's format, so this may need a small native module. Test by updating over the old app.
Keep encryption, signing and certificate pinning as in the Swift app.

## Done for a feature
- [ ] Behaviour and UI match the Swift screen
- [ ] `tsc --noEmit` and lint pass
- [ ] No hardcoded text, colors or URLs
- [ ] Loading, empty and error states
- [ ] Tested on iOS and Android, or say clearly that it was not
- [ ] `MIGRATION_PLAN.md` status updated
