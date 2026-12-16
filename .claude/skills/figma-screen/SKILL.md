---
name: figma-screen
description: Implement one screen (and all its states) from the Figma frame index into a smart container plus dumb components. Use when the user asks to build, code or implement a screen, frame or node ID listed in design/FRAMES.md (e.g. "build 3b", "implement C25", "code the OTP screen").
---

# Implement a Figma screen

## Inputs

- A screen code (e.g. `3e`, `C26`) or node ID (e.g. `1:1628`).

## Steps

1. **Locate.** Find every row for that screen in `design/FRAMES.md`: default, filled and error states.
   List the node IDs. Do not call the Figma API.
2. **See it.** Read `design/screens/<node-id>.png` for each state (`:` → `-` in the filename).
   If a screenshot is missing, stop and ask the user to export it. Don't guess the layout.
3. **Inventory.** Write a short table before any code:
   - UI elements → existing component in `src/components/ui` (reuse) or new component (justify)
   - Tokens needed → existing Tailwind utility/token or new token in `src/styles/tokens/`
   - Data and actions → reducer state, action types, async actions, selectors
   - Config and constants → which `config/*` or `utils/constants` entries
   - States → how each Figma state maps to props (e.g. `error={AUTH_ERRORS.INVALID_EMAIL}`)
4. **Tokens first.** Add any missing tokens to `src/styles/tokens/*` (colors only in `colors.css`). Use the `token-extractor` agent for batches.
5. **Dumb components.** Build or extend presentational components in `features/<feature>/components/`
   or `components/ui/`. Props only. Add tests for state rendering.
6. **State.** Add reducer cases, action types, async actions (through services) and selectors as needed.
7. **Container.** `features/<feature>/containers/<Screen>Container.jsx` selects state, dispatches
   actions and passes props down. Register the route in `config/routes.config.js`.
8. **Verify.**
   - `npm run lint && npm run test && npm run build`
   - Run the app, compare against each state's screenshot, and fix differences.
9. **Review.** Delegate to the `code-reviewer` subagent with the list of changed files. Fix findings.

## Output to the user

- The inventory table, files created and changed, how to trigger each state in the mock
  (e.g. "enter `taken` as username"), and anything that differs from the design, with the reason.
