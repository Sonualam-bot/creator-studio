# CLAUDE.md

@AGENTS.md

## Claude Code specifics

The shared engineering rules are imported above from `AGENTS.md`, so other AI tools read the same
contract (DRY applied to the AI setup too). This file only adds what is specific to Claude Code.

### Workflow

1. **Plan first.** For any screen or feature, enter plan mode, read `docs/BUILD_PLAN.md` and the
   relevant rows of `design/FRAMES.md`, and propose the file list before writing code.
2. **Build with the skill.** Use the `figma-screen` skill to turn a frame into a container plus dumb components.
   Use the `new-feature` skill to scaffold a feature module (reducer, actions, provider, selectors, containers, components).
3. **Review with the agent.** Before each commit, run the `code-reviewer` subagent on the diff. It checks
   the AGENTS.md rules (magic numbers, smart/dumb split, SOLID, DRY, colors).
4. **Verify.** Run `npm run lint && npm run test && npm run build`. Then run the app and compare with
   `design/screens/<node-id>.png`.

### Path-scoped rules

`.claude/rules/` holds rules that load only when Claude works on matching files:

- `components.md`: presentational component rules (`src/components/**`, `src/features/*/components/**`)
- `state.md`: Context API + useReducer rules (`src/features/*/state/**`, `containers/**`)
- `styling.md`: Tailwind v4 rules: semantic color utilities, no arbitrary values, variant maps (`src/**/*.jsx`, `*.styles.js`, `src/styles/**`)

### Subagents (`.claude/agents/`)

| Agent             | Use for                                                                                 |
| ----------------- | --------------------------------------------------------------------------------------- |
| `ui-builder`      | Implementing one screen/state from a frame screenshot, following the rules              |
| `code-reviewer`   | Read-only audit of a diff against AGENTS.md; returns a findings list                    |
| `token-extractor` | Turning screenshots and Figma panel values into Tailwind tokens in `src/styles/tokens/` |

### Figma

The Framelink MCP (`figma`) is configured, but the viewer-seat API quota is used up.
Don't call `get_figma_data` unless the user asks. Work from `design/FRAMES.md` and screenshots.
