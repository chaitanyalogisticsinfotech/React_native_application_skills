# React Native App Builder Kit - Setup and Use

## 1. What it is
A "skill" is a folder of instructions an AI reads before working. This one covers planning, design, responsive UI, animation, coding, API integration, testing, security, crash fixing, release checks and saving progress for the next AI.

```text
rn-app-builder-kit/
  README.md                 this guide
  GIVE_TO_CLAUDE.md         first message to paste
  .claude/skills/rn-app-builder/
    SKILL.md                main rules, modes, approval stops
    references/             detailed instructions for each area
    templates/              AI_CONTEXT folder, AGENTS.md, CLAUDE.md
    scripts/                setup-context.mjs, check-project.mjs
```
`.claude` is hidden. Mac: press `Cmd+Shift+.` in Finder. Windows: File Explorer > View > Show > Hidden items.

## 2. Choose how to run it
| Way | Cost | Can edit the project on your PC |
|---|---|---|
| A. Claude Code | Needs a Pro, Max, Ultra, Team, Enterprise or Console account. **Not in the free plan** | Yes |
| B. Cursor, OpenCode or another coding tool | Depends on that tool | Yes |
| C. Claude app (upload the skill) | Skills also work on Free | No, you copy the code yourself |

## 3. Prepare the computer (for React Native)
- **Node** 22.11.0 or newer
- **Git** (strongly recommended, it protects your code)
- **Android (Windows, Mac, Linux):** JDK 17, Android Studio, SDK Platform and Build-Tools
- **iOS (Mac only):** Xcode and CocoaPods
- **Android variables:** set `ANDROID_HOME` to the SDK folder and add `platform-tools` to PATH

Versions change, so follow https://reactnative.dev/docs/set-up-your-environment
Check with `node -v`, `java -version`, `adb --version`.

## Optional: code-review-graph
Needs Python 3.10+. Commit your work first, because it edits AI tool settings.
```bash
pipx install code-review-graph
cd /path/to/MyApp
code-review-graph install --platform claude-code
code-review-graph build
```
Use `--platform cursor` or `opencode` for those tools. Then check `git diff`, add `.code-review-graph/` to `.gitignore` and restart the tool. Reviews still work without it.
Source: https://github.com/tirth8205/code-review-graph

## 4A. Set up Claude Code
Needs macOS 13+, Windows 10 1809+ or Ubuntu 20.04+, and 4 GB RAM.

Mac / Linux terminal:
```bash
curl -fsSL https://claude.ai/install.sh | bash
```
Windows PowerShell:
```powershell
irm https://claude.ai/install.ps1 | iex
```
Open a new terminal, check `claude --version`, then run `claude` and log in.
Prefer no terminal? The Claude desktop app also includes Claude Code.
Guide: https://code.claude.com/docs/en/setup

Copy the skill into your project (the folder with `package.json`). Run this from inside the unzipped kit.

Mac / Linux:
```bash
mkdir -p "/path/to/MyApp/.claude/skills"
cp -R .claude/skills/rn-app-builder "/path/to/MyApp/.claude/skills/"
```
Windows PowerShell:
```powershell
New-Item -ItemType Directory -Force "C:\path\to\MyApp\.claude\skills"
Copy-Item -Recurse .claude\skills\rn-app-builder "C:\path\to\MyApp\.claude\skills\"
```
To use it in all projects, copy it to `~/.claude/skills/` (Windows: `%USERPROFILE%\.claude\skills\`).

Open the project folder, type `claude`, then `/rn-app-builder setup`.
`/init` alone does not run this skill. If you run `/init`, keep the line `@AGENTS.md` in `CLAUDE.md`.

## 4B. Cursor, OpenCode and others
Copy the skill folder into the project the same way. Open the project and paste a message from `GIVE_TO_CLAUDE.md`. The tool can read the skill files even if it has no skill feature.

## 4C. Claude app
1. Turn on **Code execution and file creation** in Settings > Capabilities.
2. Open claude.ai/plugins > **Add** > **Upload plugin** and choose `rn-app-builder-skill.zip` (given separately). Older layout: Customize > Skills > + > Upload a skill.
3. Start a chat, attach your files or screenshots, and ask it to use rn-app-builder.

Menus change: https://support.claude.com/en/articles/12512180-use-skills-in-claude

## 5. How it works
```text
setup -> plan -> [you approve] -> design -> [you approve] -> build one feature
      -> test -> security check -> save progress -> [you approve] -> next feature
```
| You want | Type in Claude Code |
|---|---|
| New project | `/rn-app-builder create GymApp` |
| Move a Swift app | `/rn-app-builder migrate /path/to/SwiftApp` |
| Code review | `/rn-app-builder review` |
| First setup | `/rn-app-builder setup` |
| Plan | `/rn-app-builder plan login with OTP` |
| Design | `/rn-app-builder design home screen` |
| Build | `/rn-app-builder build task 2` |
| Connect an API | `/rn-app-builder api login` (give the Postman or Swagger file) |
| Test | `/rn-app-builder test login` |
| Security | `/rn-app-builder security` |
| Crash | `/rn-app-builder crash app closes on profile` (paste the log) |
| Release check | `/rn-app-builder release` |
| Continue | `/rn-app-builder resume` |
| Save before stopping | `/rn-app-builder handoff` |

## 6. Moving to another AI
`AI_CONTEXT/` holds progress, tasks, decisions, APIs, issues and writing style. Keep it in your project and commit it. In the new tool paste the text from `AI_CONTEXT/HANDOFF_PROMPT.md`.
The AI saves notes before and after each step, so a sudden stop should lose little. `git diff` shows what was half done.

## 7. Check the project yourself
```bash
node .claude/skills/rn-app-builder/scripts/check-project.mjs
```
`PASS` / `FAIL` are real results. `WARN` is a hint to look at.

## 8. Problems
| Problem | Fix |
|---|---|
| Command not listed | Check the path is `.claude/skills/rn-app-builder/SKILL.md`, restart Claude Code |
| `claude` not found | Open a new terminal; see the setup guide |
| "No package.json here" | Run from the project root |
| Android build cannot find SDK | Check `ANDROID_HOME`, open a new terminal |
| AI ignores a rule | Say: "Read SKILL.md again and follow it" |

## 9. Limits
The skill is guidance, not a lock. Review changes. It cannot promise an app with no crashes or security problems.
