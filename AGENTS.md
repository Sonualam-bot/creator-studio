# AGENTS.md

Instructions for any AI coding agent (Claude Code, Cursor, Copilot, Codex…) working in this repo.
Humans: this is also the engineering contract for the codebase.

## Project

Creator platform front end: **registration/login flow** and **bookings flow** (availability + calls),
built from a Figma file. Screen inventory: `design/FRAMES.md`. Plan and architecture: `docs/BUILD_PLAN.md`.

## Commands

```bash
npm run dev        # Vite dev server
npm run build      # production build
npm run lint       # ESLint (must pass, zero warnings)
npm run test       # Vitest + React Testing Library
npm run format     # Prettier
```

A task is not done until `lint`, `test` and `build` all pass.

Some rules are enforced by ESLint, not just written down: `no-magic-numbers` (exempt: `src/config`,
`src/utils/constants`, tests), and `no-restricted-imports`, which stops presentational components from importing
services, feature state or router hooks.

## Stack

React 19 + Vite 8 (JavaScript/JSX) · Context API + useReducer · React Router · Tailwind CSS v4 · Vitest · ESLint + Prettier.
Do not add a dependency without stating why in the PR or commit message.

## Non-negotiable rules

### 1. No magic values

- **No hardcoded colors anywhere** except `src/styles/tokens/colors.css`. Tailwind's default palette is
  disabled. Components use semantic utilities (`bg-primary`, `text-content`, `border-stroke`).
- Spacing, radii and font sizes use Tailwind's scale (`p-4`, `rounded-lg`, `text-sm`) or named tokens from
  `src/styles/tokens/`. **Arbitrary values (`p-[13px]`, `bg-[#fff]`) are banned.** They are magic numbers.
- Durations, limits, lengths, regexes, route paths, storage keys and copy that repeats live in
  `src/utils/constants/` or `src/config/`. Examples: `OTP_LENGTH`, `RESEND_COOLDOWN_SECONDS`,
  `MAX_AVATAR_SIZE_MB`, `ROUTES.AUTH.SIGN_IN`.
- The only allowed literals are `0`, `1`, `-1`, `''`, `true` and `false` where the meaning is obvious.

### 2. Everything configurable

- Feature behaviour (OTP length, password rules, time-slot step, join window, accepted file types)
  is read from `src/config/*.config.js`, never written inline.
- Components expose variants, sizes and states through props with sensible defaults.

### 3. Smart vs dumb components

- **Containers** (`features/*/containers/*Container.jsx`) are the ONLY place that uses feature state hooks
  (`useAuthState`, `useAuthActions`…) or router hooks. They map state to props.
- **Presentational components** (`components/**`, `features/*/components/**`) are pure: props in, JSX
  out, callbacks up. They never import contexts, feature hooks, services or the router.

### 4. State management

- Shared and domain state uses **Context API + `useReducer`**, one Provider per feature
  (`AuthProvider`, `AvailabilityProvider`…). No Redux or other state library.
- Each feature has a pure reducer, `ACTION_TYPES` constants, and **separate state and actions contexts**,
  so components that only dispatch don't re-render on state changes.
- Async work goes in action functions that call services and dispatch request, success and failure actions.
  Components never call services directly.
- Derived data comes from **selectors** in `features/*/state/*Selectors.js` (e.g. `selectIsAvailabilityDirty`).
  Never store derived values.
- Purely local UI state (open/closed, hover, input focus) stays in `useState`. Don't put it in context.
- Full details are in `.claude/rules/state.md`.

### 5. SOLID, applied to React

- **S**: one component, one job. Over ~150 lines or more than one concern means split it.
- **O**: extend through props/variants/composition (`children`, render props). Don't add `if (screen === 'x')` branches.
- **L**: variants of a component accept the same base props (`Button` vs `IconButton`).
- **I**: small, focused props. Don't pass whole objects when a component needs two fields.
- **D**: UI depends on service _interfaces_ (`services/auth.service.js`), which pick an adapter
  (mock or http) in one place. Swapping the backend never touches UI code.

### 6. DRY

- Search `src/components/ui` and `src/utils` before writing anything new. Reuse or extend.
- Repeated logic belongs in a hook (`hooks/`) or util. Repeated markup belongs in a component.
- Validation rules are defined once in `utils/validators` and composed per form.

### 7. Hygiene

- Naming: `PascalCase.jsx` for components, `camelCase.js` for utils and hooks, `useX` for hooks,
  `<Component>.styles.js` for Tailwind variant maps, `*.test.jsx` next to the file under test.
- Every folder that is used from outside exposes an `index.js` barrel.
- Imports use the `@/` alias (`@/components/ui`), never `../../../`.
- No `console.log`, no commented-out code, no unused exports, no `TODO` without context.
- Accessibility: labelled inputs, `aria-invalid` and `aria-describedby` on errors, focus trap in modals,
  keyboard support for menus, popovers and the OTP input.

## Folder map

```
src/app          composition root: router, AppProviders
src/config       feature configuration (behaviour, not styling)
src/styles       Tailwind entry + tokens/ (colors.css is the single color source)
src/utils        constants, validators, formatters, time and storage helpers
src/services     API interfaces + mock/http adapters
src/components   reusable dumb UI (ui/) and layouts (layout/)
src/features     feature modules: state/ (reducer, actions, provider), containers (smart), components (dumb)
src/hooks        shared hooks
```

## Working with the design

- The Figma API quota is used up. **Do not call Figma MCP tools to list frames.** Use `design/FRAMES.md`.
- The visual reference for a screen is `design/screens/<node-id>.png`. Match layout and hierarchy, and
  take values from tokens. If a value you need isn't a token yet, add it to `src/styles/tokens/` first.
- Error/filled/empty variants of a screen are **states of one container**, not separate pages.
