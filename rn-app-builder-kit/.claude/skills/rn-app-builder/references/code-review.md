# Code Review (with code-review-graph)

`code-review-graph` is a separate open-source tool (MIT, needs Python 3.10+). It maps the code so a review reads the files affected by a change instead of the whole project.
Source: https://github.com/tirth8205/code-review-graph

## Set up once (ask the owner first)
It edits AI tool settings and rules files and may add hooks, so commit your work first.
```bash
pipx install code-review-graph        # or: pip install code-review-graph
code-review-graph install --platform claude-code   # or cursor, opencode
code-review-graph build
```
Afterwards check `git diff` so existing instructions (`AGENTS.md`, `CLAUDE.md`) were not damaged.
Add `.code-review-graph/` to `.gitignore`. Restart the AI tool.
Do not turn on cloud embeddings without approval: they send code-derived text outside.

## Each review
1. `code-review-graph update`
2. `code-review-graph detect-changes --brief`
3. If its MCP tools are available, start with `get_minimal_context_tool`, then `get_impact_radius_tool` and `get_review_context_tool`.
4. Open the affected files and read them. The graph is a hint and can miss links (navigation by string, native code).

## If it is not installed
Review with `git diff`, and search for every place that uses the changed code. Say the graph was not used.

## What to check
- Does it do what was asked, without breaking callers?
- Crashes: missing data checks, cleanup, double taps
- Security: secrets, logs, storage
- Types, hardcoded text and colors, comments, simple code
- Tests for the changed logic

## Report
High / Medium / Low, each with file, line, problem, how it fails and a suggested fix. Do not change code until approved.
