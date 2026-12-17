# Build Plan

Screens: see [`design/FRAMES.md`](../design/FRAMES.md). Rules: see [`AGENTS.md`](../AGENTS.md).

## Stack

| Concern | Choice                                                               | Why                                                                                                                            |
| ------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Build   | Vite 8 + React 19 (JavaScript, JSX)                                  | Required by the brief                                                                                                          |
| State   | Context API + `useReducer` (one Provider per feature)                | No extra library. Shows reducers, actions, async handling and re-render control (split state/actions contexts) written by hand |
| Routing | React Router (data router)                                           | Route guards for the auth → profile → bookings progression                                                                     |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) + `clsx`/`tailwind-merge`      | Tokens defined once in `@theme`. Default palette disabled so only design colors exist. Variant maps keep classes DRY           |
| Forms   | Custom `useForm` hook + validator registry in `utils/validators`     | Shows understanding instead of hiding it behind a library; validation rules come from config                                   |
| Data    | Service layer with a mock adapter (localStorage + simulated latency) | Real API can be swapped in without touching UI (DIP)                                                                           |
| Quality | ESLint + Prettier, Vitest + React Testing Library                    | Hygiene checks run, not just promised                                                                                          |

## Folder structure

```
src/
├── app/                 # router.jsx, AppProviders.jsx (composition root)
├── config/              # app.config.js, routes.config.js, validation.config.js, bookings.config.js
├── styles/              # index.css (Tailwind entry) + tokens/: colors.css (ONLY place for colors), typography.css, radius.css, shadows.css, layout.css
├── utils/               # cn.js, constants/, validators/, formatters/, time/, storage/
├── services/            # http/apiClient.js, auth.service.js, booking.service.js, mock/ (adapters + fixtures)
├── components/          # DUMB, reusable, no state access
│   ├── ui/              # Button, TextField, PasswordField, OtpInput, Checkbox, Tabs, Modal, Popover, Toast, Avatar, Spinner, Menu, SidePanel
│   └── layout/          # AuthLayout (split hero), AppShell (top nav), PageHeader
├── features/
│   ├── auth/            # state/ (reducer, actions, AuthProvider), containers/, components/
│   ├── profile/         # state/, avatar crop + username availability
│   ├── availability/    # state/ (draft vs saved, dirty tracking)
│   ├── calls/           # state/ (requests, decline/refund, upcoming)
│   └── notifications/   # state/ + global toast/notification host
├── hooks/               # useForm, useDebounce, useUnsavedChangesGuard, useCountdown
└── main.jsx
```

**Smart vs dumb:** only files in `features/*/containers/` may call feature state hooks (`useAuthState`, `useAuthActions`…) or the router.
Everything in `components/` and `features/*/components/` gets data and callbacks through props only.

## State model

Each box is one Provider built with `createFeatureContext` (`src/utils/state`): `useReducer` plus a state context and a stable actions context.

```
AppProviders
├── auth          { status, user, flow: { identifier, method: 'email'|'phone', isExistingAccount }, error }
├── profile       { draft: { username, displayName, avatar }, usernameCheck: { status }, uploadError }
├── shell         { navCounts }                                          # sidebar badges, AppShell routes
├── availability  { saved, draft: { timezone, schedule, unavailableDays[], rules }, bookedCalls[], requests }
│                 # Bookings routes only. selectors: selectChangedSection / selectIsDirty
│                 # (draft vs saved), selectCopyTargets, selectBookedCallsIn
└── calls         { byId, ids, stats, agentSummary, busyCallIds, notifications, requests }
                  # AppShell level (reminders show on every page). Normalised by id.
                  # selectors: selectPendingRequests / selectUpcomingCalls / selectNextCall (by `now`),
                  # selectClashingRequestCount, selectCallNotification; getCallPhase(call, now)
                  # Open panel/dialog and the Brands|Fans tab are local UI state in the container.
```

## Phases

Each phase ends with something you can demo and a commit.

### Phase 0: Foundation (half a day): ✅ done

1. `npm create vite@latest . -- --template react`, add Tailwind v4 (`@tailwindcss/vite`), clsx, tailwind-merge, react-router, ESLint/Prettier (+ `prettier-plugin-tailwindcss`), Vitest
2. `src/styles/tokens/colors.css` (`--color-*: initial`, then palette, then semantic tokens) and the other token files, using values from the screenshots and the Figma properties panel
3. `utils/constants`, `config/*`, `services/apiClient` and the mock adapter
4. AppProviders and router skeleton with a placeholder page for each route

### Phase 1: UI kit (1 day): ✅ done (auth components)

Build the dumb components from the screens: Button (variants: primary, secondary, ghost, link; states: loading, disabled),
TextField (label, hint, error, adornments), PasswordField (strength meter), OtpInput, Tabs, Modal, Popover, Toast, Menu,
SidePanel, Avatar. Each one is configurable through props and has a small test.

### Phase 2: Auth flow (1.5 days): frames 3a → 3g: ✅ done

1. AuthLayout: split screen with hero image
2. 3a: email/phone toggle and identifier step (`checkAccountExists` action decides 3b vs 3c)
3. 3b: password plus incorrect-password error, then forgot password (r1/r2 with resend cooldown from config)
4. 3c: create password with weak-password rules from `validation.config.js`
5. 3e: OTP with resend timer and incorrect-code error
6. 3f: profile with debounced username check (taken error), avatar upload (type/size validation → invalid file error), crop modal, then PRO-002 ✅
7. Route guards: unauthenticated → `/auth`; authenticated but profile incomplete → `/onboarding/profile`
8. 3g: Your Website, the last onboarding step after PRO-002: live preview themed by the chosen colour and font, save or skip to the dashboard ✅

### Phase 3: Bookings: availability (1.5 days): C0, C5, C25–C27, C40–C42: ✅ done

0. AppShell: sidebar from `navigation.config.js`, website card, account menu with sign-out, booking link pill ✅
1. C0 Bookings home: hero and get-started checklist; step 1 is done once availability is saved ✅
2. C5 weekly schedule editor with tabs (Availability / Pricing; Pricing is a placeholder until its frames exist) ✅
3. C25 add or edit hours inline (time options from `bookings.config.js`; times in use are greyed out) ✅
4. C26/C26b copy hours to days (popover, plus "already match" state) ✅
5. C27 unavailable dates modal (range calendar, note, booked-calls warning) ✅
6. C40/C40b save → saving → toast ✅
7. C41/C42 unsaved-changes guard (`useBlocker` + tab-switch interception) ✅

### Phase 4: Bookings: calls (1 day): C1, C23, C36, C32, C48–C51b: ✅ done

1. C1 calls dashboard: stats, requests (Brands | Fans), upcoming, next call, AI agent summary. `/bookings`
   shows it once hours are saved, else the C0 checklist ✅
2. C23 side panel details → C36 decline modal (reason, note, booking link) → C32 toast with Undo.
   Accepting declines and refunds other requests for the same slot ✅
3. C49 ⋯ menu (details, cancel, cancel all), C48/C50 join states from `getCallPhase` and
   `JOIN_WINDOW_MINUTES`, refreshed by `useNow` ✅
4. C51/C51b call reminder on every signed-in page (snooze, dismiss, open lobby). Set
   `VITE_MOCK_NEXT_CALL_IN_MINUTES` to 8 or -2 to demo these states ✅

### Phase 5: Polish (half a day)

Responsiveness, accessibility pass (focus traps, aria), README, final review with the `code-reviewer` agent.

## Risks

| Risk                               | Mitigation                                                                                                                 |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Figma API is locked (viewer quota) | Use PNG exports plus the properties panel. The frame index is already saved.                                               |
| Scope is large (about 45 frames)   | Build states as props of one screen, not separate screens.                                                                 |
| No backend                         | Mock service with latency and fixtures. Errors can be triggered with fixture inputs (e.g. username `taken`, OTP `000000`). |
