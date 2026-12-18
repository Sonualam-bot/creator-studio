# Creator Studio

Front end for a creator platform, built from a Figma design: the **registration / login flow** and the
**Bookings flow** (availability and calls). It runs fully in the browser against a mock backend, so every
screen and error state can be demoed without a server.

**Live demo:** https://creator-studio-reactjs.vercel.app/. Best viewed on a desktop browser (the design
is desktop-only). Each browser starts with empty mock data; the [demo guide](#demo-guide) lists the test
inputs.

**Stack:** React 19 · Vite 8 · React Router · Context API + `useReducer` · Tailwind CSS v4 · Vitest +
React Testing Library · ESLint + Prettier. JavaScript (JSX), no TypeScript.

## Getting started

Requires Node 20.19 or newer (developed on Node 24).

```bash
npm install
cp .env.example .env    # optional: the defaults already use the mock backend
npm run dev             # http://localhost:5173
```

| Script                 | What it does                                |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Vite dev server                             |
| `npm run build`        | Production build into `dist/`               |
| `npm run preview`      | Serves the production build                 |
| `npm run lint`         | ESLint, zero warnings allowed               |
| `npm run test`         | Vitest + React Testing Library (single run) |
| `npm run test:watch`   | Vitest in watch mode                        |
| `npm run format`       | Prettier (with the Tailwind class sorter)   |
| `npm run format:check` | Prettier check, no writes                   |

A change is done only when `lint`, `test` and `build` all pass.

## What's built

Every frame listed in [`design/FRAMES.md`](design/FRAMES.md), with its error, filled and empty states:

| Area                 | Frames                           | Route(s)                                     |
| -------------------- | -------------------------------- | -------------------------------------------- |
| Sign in / sign up    | 3a (email, phone), 3b, 3c        | `/auth`, `/auth/phone`, `/auth/password`, …  |
| Password reset       | 3b-r1, 3b-r2                     | `/auth/forgot-password`, `/auth/check-inbox` |
| OTP verification     | 3e                               | `/auth/verify`                               |
| Profile + photo crop | 3f, PRO-002                      | `/onboarding/profile`                        |
| Website setup        | 3g (preview + customise)         | `/onboarding/website`                        |
| Bookings intro       | C0                               | `/bookings` (until hours are saved)          |
| Availability         | C5, C25–C27, C40–C42             | `/bookings/availability`                     |
| Calls dashboard      | C1, C23, C36, C32, C49, C48, C50 | `/bookings` (once hours are saved)           |
| Call reminders       | C51, C51b                        | every signed-in page                         |

Sidebar sections without a design (Home, Messages, Analytics…), past calls and the call lobby are
placeholder pages.

## Demo guide

All data lives in the mock backend, saved in the browser's `localStorage` (clear site data to start over).

**Mock inputs that trigger specific states** (from `src/config/mock.config.js`):

| Input                                         | Result                                      |
| --------------------------------------------- | ------------------------------------------- |
| Email `creator@example.com`                   | Existing account → password screen (3b)     |
| Password `Password@123`                       | Correct password for that account           |
| Any other new email or phone                  | New account → create password (3c) → OTP    |
| OTP `123456`                                  | Correct code; anything else shows the error |
| Username `aanya`, `taken`, `admin`, `creator` | "Username taken" with suggestions (3f)      |
| Photo file name starting with `fail`          | Upload failed state (3f)                    |
| Photo over 5 MB                               | File too large state (3f)                   |

These are fixture values for the mock only; no real account exists.

**A full run-through:** sign up with a new email → create a password → OTP `123456` → complete the profile
→ customise the website → Bookings shows the C0 checklist → set and save your hours → Bookings now shows
the calls dashboard.

**Call states.** The mock places the next booked call `VITE_MOCK_NEXT_CALL_IN_MINUTES` from now. Change it
in `.env` and restart the dev server:

| Value | Shows                                                     |
| ----- | --------------------------------------------------------- |
| `135` | C1: "Starts in 2h 15m" (default)                          |
| `8`   | C48 join window open, C51 reminder ("Remind me in 5 min") |
| `-2`  | C50 call live with "Join now", C51b reminder              |

## Architecture

```
src/
├── app/          composition root: router, layouts, AppProviders
├── config/       feature behaviour (OTP length, join window, routes, API endpoints, mock inputs)
├── styles/       Tailwind entry + tokens/ (colors.css is the only place a colour is written)
├── utils/        constants, validators, formatters, time and storage helpers
├── services/     API interfaces, each with a mock and an http adapter
├── components/   reusable presentational UI (ui/) and layouts (layout/)
├── features/     auth, profile, website, shell, bookings, availability, calls
│   └── <feature>/
│       ├── state/        reducer, ACTION_TYPES, actions, selectors, Provider
│       ├── containers/   smart: the only place that reads state or uses the router
│       ├── components/   dumb: props in, JSX out, callbacks up
│       └── copy.js       user-facing text
└── hooks/        shared hooks (focus trap, dismiss, timers, useNow…)
```

### State management

- **Context API + `useReducer`, one Provider per feature** (`AuthProvider`, `AvailabilityProvider`,
  `CallsProvider`…), created by a small `createFeatureContext` helper.
- Each feature exposes **two contexts, state and actions**, so components that only dispatch don't
  re-render when state changes. `useXState(selector)` reads a slice.
- **Async work lives in action functions** that call a service and dispatch request / success / failure
  (`runAsyncAction`). Components never call services.
- **Derived data comes from selectors**, never stored: e.g. `selectIsAvailabilityDirty` compares the
  draft to the saved schedule, and `selectNextCall(state, now)` works out call phases from the clock.
- Purely local UI state (which dialog is open, the active tab) stays in `useState`.

### Smart vs dumb components

Containers map state to props; presentational components are pure. This is enforced by ESLint
(`no-restricted-imports`): a file under `components/` can't import feature state, services or the router.

### Services

Each service (`services/auth`, `availability`, `calls`…) is an interface that picks an adapter once:
`mock` (in-browser, with latency) or `http` (`fetch` against `VITE_API_BASE_URL`). Set `VITE_API_MODE` in
`.env` to switch. UI code never knows which adapter is running.

### No magic values

- **Colours** are defined only in `src/styles/tokens/colors.css`; Tailwind's default palette is turned off,
  so components use semantic utilities (`bg-primary`, `text-content-muted`, `border-stroke`).
- **Spacing, radii and type** use Tailwind's scale or named tokens; arbitrary values like `p-[13px]` are
  not allowed.
- **Behaviour** (OTP length, resend cooldown, slot step, join window, file limits, routes, storage keys)
  lives in `src/config` or `src/utils/constants`. ESLint's `no-magic-numbers` enforces this outside those
  folders and tests.

### Testing

Unit tests sit next to the code (`*.test.js[x]`): reducers, selectors, validators, formatters, time
helpers, services and components. Each feature also has flow tests in `__tests__/` that drive whole
journeys through the real providers and mock services (for example: sign in with a wrong, then the
right password; verify a phone with a code; hit a taken username; edit hours → unsaved-changes guard
→ save; accept a clashing request → decline with Undo → cancel a call).

## How AI was used

The project was built with Claude Code inside written guardrails, which are part of the deliverable:

| File(s)                                      | Role                                                                                |
| -------------------------------------------- | ----------------------------------------------------------------------------------- |
| [`AGENTS.md`](AGENTS.md)                     | Engineering contract for any AI tool or human: the rules above, in full             |
| [`CLAUDE.md`](CLAUDE.md)                     | Imports `AGENTS.md`, adds the workflow: plan → build → review → verify              |
| `.claude/rules/`                             | Rules that load only for matching files (components, state, styling, secrets)       |
| `.claude/skills/`                            | `figma-screen` (frame → container + components), `new-feature` (scaffold a feature) |
| `.claude/agents/`                            | `ui-builder`, read-only `code-reviewer`, `token-extractor`                          |
| [`design/FRAMES.md`](design/FRAMES.md)       | Frame inventory with node IDs, fetched once                                         |
| [`docs/BUILD_PLAN.md`](docs/BUILD_PLAN.md)   | Architecture, state shape and phases                                                |
| [`docs/AI_WORKFLOW.md`](docs/AI_WORKFLOW.md) | How the setup was used and why                                                      |

The Figma file was view-only, so screens were built from PNG exports and values read from the properties
panel. The exports (`design/screens/`) are kept out of the repository because the design was shared
privately. Every change went through the `code-reviewer` agent and `lint` / `test` / `build` before it was
committed.
