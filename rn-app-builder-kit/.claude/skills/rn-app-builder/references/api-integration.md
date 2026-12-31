# API Integration

Flow: **Screen → hook → service → API client**

## Ask for these before writing code
Never guess them. Put each answer in `AI_CONTEXT/API.md`.
- Base URL for development, staging and production
- For each API: method, path, headers, request body, a real success response and error responses
- Login type: how the token is sent, how it is renewed, what happens when renewal fails
- Pagination, file upload and timeout rules
- Postman / Swagger file, if any

If the app already has an API layer, use it. Do not add a second one.

## Files
```text
src/config/env.ts              base URL (no secrets)
src/utils/api/endpoints.ts     all paths
src/utils/api/apiError.ts      one error shape
src/utils/api/api.ts           one Axios client
src/service/userService.ts     one function per API
src/hooks/useProfile.ts        loading, error and data for a screen
```
Paths, fields and URLs below are **examples only**. Replace them with the real contract.

## 1. Config and endpoints
```ts
// file: src/config/env.ts
// The address of the server. Use the project's env tool if it has one.
export const BASE_URL = __DEV__ ? 'https://dev.example.com/api' : 'https://example.com/api';
```
```ts
// file: src/utils/api/endpoints.ts
// Every API path lives here, so a change is made in one place.
export const ENDPOINTS = {
  profile: '/user/profile',
};
```

## 2. One error shape
```ts
// file: src/utils/api/apiError.ts
// Turns any failure into a translation key that is safe to show to the user.
import axios from 'axios';

export type ApiError = { messageKey: string; status?: number };

export const toApiError = (error: unknown): ApiError => {
  if (!axios.isAxiosError(error)) return { messageKey: 'error.unknown' };

  // No response means the request never got an answer.
  if (!error.response) {
    return { messageKey: error.code === 'ECONNABORTED' ? 'error.timeout' : 'error.network' };
  }

  const { status } = error.response;
  if (status === 401) return { messageKey: 'error.sessionExpired', status };
  if (status >= 500) return { messageKey: 'error.server', status };
  return { messageKey: 'error.request', status };
};
```

## 3. API client
```ts
// file: src/utils/api/api.ts
// The only Axios client in the app. It adds the login token to each request.
import axios from 'axios';
import * as Keychain from 'react-native-keychain';
import { BASE_URL } from '../../config/env';

export const api = axios.create({ baseURL: BASE_URL, timeout: 15000 });

api.interceptors.request.use(async (config) => {
  // The token is kept in secure storage, never in plain storage.
  const saved = await Keychain.getGenericPassword();
  if (saved) {
    config.headers.Authorization = `Bearer ${saved.password}`;
  }
  return config;
});
```

## 4. Service
```ts
// file: src/service/userService.ts
// User APIs. Screens never call Axios directly.
import { api } from '../utils/api/api';
import { ENDPOINTS } from '../utils/api/endpoints';

export type Profile = { id: string; name: string };

// The server data is checked, so a wrong response fails here and not inside a screen.
const isProfile = (data: unknown): data is Profile => {
  const value = data as Partial<Profile> | null;
  return typeof value?.id === 'string' && typeof value?.name === 'string';
};

export const getProfile = async (signal?: AbortSignal): Promise<Profile> => {
  const response = await api.get<unknown>(ENDPOINTS.profile, { signal });
  if (!isProfile(response.data)) throw new Error('Unexpected profile response');
  return response.data;
};
```

## 5. Hook
```ts
// file: src/hooks/useProfile.ts
// Loads the profile and gives the screen loading, error, data and retry.
import { useCallback, useEffect, useState } from 'react';
import { getProfile, Profile } from '../service/userService';
import { ApiError, toApiError } from '../utils/api/apiError';

export const useProfile = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);
  // Changing this number runs the request again (retry or pull to refresh).
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // Cancels the request if the user leaves the screen.
    const controller = new AbortController();

    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        setProfile(await getProfile(controller.signal));
      } catch (caught) {
        if (!controller.signal.aborted) setError(toApiError(caught));
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    load();
    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  return { profile, isLoading, error, retry };
};
```
The screen shows: loading → error with retry → empty → data.

## Token renewal
Add it only when the backend documents it. Rules:
- Only one renewal runs at a time; other requests wait for it.
- Retry each failed request once, never in a loop.
- If renewal fails, clear the token and go to login.

## Other cases
- **Lists:** use the server's pagination; stop at the last page; block a second "load more" while one runs.
- **Submit:** disable the button and use a ref lock. Do not auto-retry payments or orders.
- **Upload:** use `FormData`, check file size and type, show progress.
- **Logs:** never log tokens, passwords or full responses.

## Before calling an API done
Test: success, empty, wrong password or 400, 401, 500, no internet, timeout, leaving the screen while loading, double tap.
Record it in `AI_CONTEXT/API.md` with status: planned, connected or tested.
