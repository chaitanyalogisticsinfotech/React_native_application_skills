# Security Review

Review only your own project. Report findings as High / Medium / Low with file and line, then fix after approval.

- [ ] No passwords, API secrets or signing keys in code or git history (anything inside an app can be extracted)
- [ ] Tokens in Keychain/Keystore, not AsyncStorage or plain MMKV
- [ ] HTTPS only; certificate checks never disabled
- [ ] No tokens or personal data in logs, analytics or crash reports
- [ ] Deep link, API and user input is validated
- [ ] Logout clears tokens, cached user data and context
- [ ] Only needed permissions, asked when used
- [ ] WebViews load trusted addresses only
- [ ] Release build has no debug menu, test accounts or verbose logs
- [ ] Release signing does not use the debug keystore
- [ ] `npm audit` (or yarn/pnpm equivalent) reviewed; do not run forced auto-fix

Real permission and payment rules must be enforced by the server, not only the app.
If a secret was committed, tell the owner to rotate it. Deleting the line is not enough.
