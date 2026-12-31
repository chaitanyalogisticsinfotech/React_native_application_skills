# Quick Guide: React Native App Builder

Read this page to understand the whole skill. No need to open every file.

## In one line
It tells the AI how to work on a React Native app: plan first, write simple code, test it, and save notes so another AI can continue.

## How it works
```text
Setup -> Plan -> (you approve) -> Design -> (you approve) -> Build one feature
      -> Test -> Code review -> Security check -> Save notes -> (you approve) -> Next feature
```
Small bug fixes skip plan and design, but are still tested and noted.

## What is inside
| Area | What the AI does | File |
|---|---|---|
| Main rules | Reads before writing, does not break working code, asks before risky steps | SKILL.md |
| New project | Creates a React Native CLI + TypeScript app and its foundation | new-project.md |
| Swift migration | Audit first, then one feature at a time, same behaviour | migration.md |
| Code review | Checks what a change affects, using code-review-graph | code-review.md |
| Planning | Asks what is needed, splits work into small tasks. Also native to React Native moves | planning.md |
| Project structure | Folders, default libraries, data flow | architecture.md |
| Code style | Simple TypeScript with comments, styled-components | coding-standards.md |
| Libraries | Checks versions, asks before adding | dependencies.md |
| Design | Screen brief, all states, accessibility | design.md |
| Responsive UI | Small and large phones, tablets, keyboard, large fonts | responsive.md |
| Animation and speed | Limits so the phone does not hang, fast loading | motion-performance.md |
| Language and navigation | Translations, routes, back button, deep links | localization-navigation.md |
| API | Real API details only, login token, errors, loading states | api-integration.md |
| Testing | Protects old features, automatic and manual checks | testing.md |
| Security | Tokens, secrets, permissions, release safety | security.md |
| Crashes | Reads logs, finds the cause, makes a small fix | crash.md |
| Saving notes | Writes progress before and after each step | handoff.md |

The area files are in `.claude/skills/rn-app-builder/references/`. The AI opens only the ones it needs.

## Notes it keeps in your project (AI_CONTEXT)
| File | Holds |
|---|---|
| START_HERE.md | Where a new AI begins |
| PROGRESS.md | Current task and exact next step |
| TASKS.md | Done and pending work |
| PROJECT.md / ARCHITECTURE.md | What the app is and how it is built |
| CODING_STANDARDS.md / WRITING_STYLE.md | How to write |
| API.md / DECISIONS.md / KNOWN_ISSUES.md | APIs, choices, problems |
| HANDOFF_PROMPT.md | Text to paste into another AI tool |

## Start in 3 steps (Claude Code, paid plan)
1. Copy the `.claude` folder into your project.
2. Open Claude Code in that folder.
3. Type `/rn-app-builder setup`.

Other tools and full setup: see `README.md`.

## Commands
`create` `migrate` `review` `setup` `plan` `design` `build` `api` `test` `security` `crash` `release` `resume` `handoff`

Example: `/rn-app-builder crash app closes on profile screen`

## It will not
- Invent APIs, designs or test results
- Rewrite working code, add libraries or delete files without asking
- Promise an app with zero crashes or perfect security. Always review its changes.
