---
paths:
  - 'src/app/AppProviders.jsx'
  - 'src/features/*/state/**'
  - 'src/features/*/containers/**'
---

# State management rules (Context API + useReducer)

## Structure per feature

```
features/<name>/state/
├── <name>Reducer.js     # pure reducer + exported initial<Name>State
├── <name>Actions.js     # ACTION_TYPES constants + async action functions (call services)
├── <name>Selectors.js   # pure functions: (state) => derived value
└── <name>Context.js     # createFeatureContext(...) → exports <Name>Provider, use<Name>State, use<Name>Actions
```

## Rules

- **Reducers are pure.** No side effects, no service calls, no `Date.now()`. Every action type is a constant
  from `<name>Actions.js`. Never compare against string literals.
- **Never hand-write a Provider.** Use `createFeatureContext({ name, reducer, initialState, createActions })`
  from `@/utils/state`. It creates separate state and actions contexts, a stable actions object (so components
  that only dispatch don't re-render), `getState()` for async actions, `initialStateOverride` for tests, and
  hooks that throw outside the Provider.
- **Async logic** lives in `createActions`. Types come from `createAsyncActionTypes('auth/signIn')`, and calls go through
  `runAsyncAction({ dispatch, types, task: () => authService.signIn(...) })`, which dispatches request, success and failure
  and returns `{ ok, data | error }`. Reducers update request state with `requestState.loading()` etc.
  Action functions call **services only**, never `fetch` directly.
- Request status uses the shared enum `REQUEST_STATUS` (`idle | loading | succeeded | failed`) from
  `@/utils/constants`. Don't use ad-hoc booleans.
- Error codes are constants (`AUTH_ERRORS.INCORRECT_PASSWORD`) that the UI maps to copy.
- **Derived data comes from selectors** (`selectIsAvailabilityDirty(state)`), memoised with `useMemo` in the
  container when expensive. Never store derived values like `isDirty` in state.
- **Draft vs saved** pattern for editable data that persists (availability): keep both in state and
  derive dirtiness with a selector.
- Only **containers** call `use<Name>State()` / `use<Name>Actions()`. They pass plain values and callbacks
  down, never `dispatch` or the whole state object.
- Providers are composed once in `src/app/AppProviders.jsx`. A feature's Provider wraps only the
  routes that need it when the state isn't global (e.g. availability).
- Purely local UI state (open/closed, hover, focus) stays in `useState` inside the component.
