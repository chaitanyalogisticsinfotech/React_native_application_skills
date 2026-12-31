# First message to give Claude
Copy the block that fits you. Fill in the brackets.

## New CLI + TypeScript project
```text
Use the rn-app-builder skill. Run create mode.
App name: [name]   Bundle ID: [com.company.app]
Check my computer first, show me the plan and libraries, then wait for my OK.
```

## Swift to React Native
```text
Use the rn-app-builder skill. Run migrate mode.
Swift app: [path]   New React Native folder: [path]
Do Phase 1 audit only. Do not write app code. Wait for my confirmation.
```

## Existing app
```text
Use the rn-app-builder skill (.claude/skills/rn-app-builder/SKILL.md). Read it fully first.
Run setup mode: create the AI_CONTEXT folder and fill it from my real code.
Do not change any app code yet.
Then tell me: what the app does, what is risky or broken, and what you suggest first.
Write in simple English.
```

## New app
```text
Use the rn-app-builder skill (.claude/skills/rn-app-builder/SKILL.md). Read it fully first.
Run plan mode for this app: [describe the app, users, main features]
Design references: [attach screenshots]
Backend: [API documents, or "no backend yet"]
Ask me what you need. Do not write code until I approve the plan.
```

## Continue old work
```text
Read AI_CONTEXT/START_HERE.md and continue from the exact next step.
First tell me what you will do, then wait for my OK.
```
