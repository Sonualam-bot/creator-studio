# How AI Was Used in This Project

This project was built with Claude Code as a pair programmer, inside an explicit set of guardrails.
This document shows what those guardrails are and why each one exists.

## Layers of the setup

| Layer                | File(s)                                                         | Purpose                                                                                                                          |
| -------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Engineering contract | `AGENTS.md`                                                     | Tool-agnostic rules (SOLID, DRY, no magic values, smart/dumb split, state rules). Any AI agent or human reads the same standard. |
| Claude entry point   | `CLAUDE.md`                                                     | Imports `AGENTS.md` (no duplication) and adds the Claude-specific workflow: plan → build → review → verify.                      |
| Path-scoped rules    | `.claude/rules/*.md`                                            | Load only when matching files are edited (components, state, styling), which keeps context small and focused.                    |
| Skills               | `.claude/skills/figma-screen`, `.claude/skills/new-feature`     | Repeatable procedures. Every screen and feature is built the same way.                                                           |
| Subagents            | `.claude/agents/ui-builder`, `code-reviewer`, `token-extractor` | Separate roles: a builder that writes code, a read-only reviewer that audits it against the contract, and a token keeper.        |
| Design context       | `design/FRAMES.md`, `design/screens/`                           | Frame inventory and node IDs, fetched once and stored, so the design isn't re-fetched every session.                             |

## Design input under constraints

The Figma file was shared view-only (no Dev Mode). The approach was:

1. Connect the Figma REST API to Claude Code through an MCP server, using a personal read-only token
   kept out of the repo (see `.claude/rules/secrets.md`).
2. Fetch the **frame structure once** and save it to `design/FRAMES.md`. Viewer seats have a very small API
   quota, so the inventory is written to disk instead of being queried repeatedly.
3. Use PNG exports and values from the properties panel for visual detail. The `token-extractor` agent marks
   any value estimated from pixels so a human can confirm it.

## Workflow per screen

```
plan mode ─▶ figma-screen skill ─▶ lint/test/build ─▶ code-reviewer agent ─▶ fix ─▶ commit
```

## Human in the loop

- Every plan was reviewed before code was written.
- Every reviewer finding was read and either fixed or rejected with a reason.
- Architecture decisions (Context API + useReducer instead of Redux, the service adapter pattern, draft vs saved availability state)
  were made by me. The AI implemented them inside the rules.
