# Coding Standards

The existing code style wins where it differs from this file.

The goal: a junior developer can read any file and understand it.

## Keep it simple
- Plain functions and plain `if` statements. No clever one-liners or nested ternaries.
- No abstraction until the same code is needed in a second place.
- One component per file. Around 250 lines, consider splitting.
- Return early instead of nesting deeply.

## Comments (required)
- Top of each file: one line saying what it is for.
- Above each hook, service function and component: what it does.
- Above any logic or condition that is not obvious: **why** it is there.
- Do not comment obvious lines such as `// set name`.
- Update the comment when the code changes.

## Naming
- Components `PascalCase`, screens end in `Screen`, styles in `NameStyle.ts`
- Hooks `useX`, handlers `handleX`, booleans `isX` / `hasX` / `canX`
- Constants `UPPER_SNAKE_CASE`

## TypeScript
No `any`, no `@ts-ignore`. Type props, navigation params, API data and stored data.
Data from outside (API, storage, deep link) must be checked before use.

## UI
- Colors, fonts and spacing come from the theme. No raw hex values in components.
- No user-facing text in components; use translation keys.
- Clear timers, listeners and subscriptions in `useEffect` cleanup.

## Example
```ts
// useLogin.ts - handles the login button: validation, API call and errors.
import { useRef, useState } from 'react';
import { login } from '../service/authService';

export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorKey, setErrorKey] = useState<string | null>(null);

  // A ref changes immediately, so two very fast taps cannot both send a request.
  const isSending = useRef(false);

  const handleLogin = async (email: string, password: string) => {
    if (isSending.current) return;

    if (!email.trim() || !password) {
      setErrorKey('login.missingFields');
      return;
    }

    isSending.current = true;
    setIsLoading(true);
    setErrorKey(null);

    try {
      await login(email.trim(), password);
    } catch {
      // Show a translated message, never the raw server error.
      setErrorKey('login.failed');
    } finally {
      // Runs on success and failure, so the button never stays stuck.
      isSending.current = false;
      setIsLoading(false);
    }
  };

  return { isLoading, errorKey, handleLogin };
};
```

## Styling
- Use `styled-components/native` in new code (or whatever the existing app uses).
- Style objects only where a library or animation API requires them; keep them small.
- No `console.log` in finished code. Remove dead code.

## More rules
- App and test code is `.ts` / `.tsx`; only the root `index.js` and required tool configs are `.js`.
- Type the styled-components theme in `src/types/styled.d.ts`. Native modules get typed interfaces.
- No `StyleSheet.create` or inline styles in new code; if a library needs a style object, keep it in the style file.
- Colors, fonts, spacing and images come from `utils/theme`; sizes use `responsive.ts`.
- Route names are constants in one file. Buttons are disabled while submitting.
- On 401, refresh once and then log out, only if the backend supports refresh.
