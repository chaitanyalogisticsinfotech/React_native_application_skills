# Keeping Context for the Next AI

Credits can run out in the middle of a task, so never wait until the end to write notes.

## Checkpoint rule
- **Before** a task: in `PROGRESS.md` write the task, the plan, and files you expect to change.
- **After each step** (a file done, a check run): tick it and rewrite "Exact next step".
- **After** the task: move it to Done in `TASKS.md`; update API, DECISIONS, KNOWN_ISSUES, ARCHITECTURE as needed.

A good next step: "Add empty state to `src/container/MainFlow/Home/HomeScreen.tsx`, then run `npx tsc --noEmit`."
A bad one: "Continue home screen."

## Resume
1. Read `START_HERE.md`, `PROGRESS.md`, `TASKS.md`, `KNOWN_ISSUES.md`.
2. Run `git status` and `git diff` (if git is used). The code is the truth; notes may be behind.
3. If they disagree, fix the notes and tell the owner.
4. Look for half-written files before starting anything new.
5. Continue from "Exact next step". Do not redo finished work.

## Keep notes useful
- Short, dated, plain English. Replace old status instead of piling it up.
- Keep PROGRESS.md under about one screen.
- Never write passwords, tokens or private keys in these files.
