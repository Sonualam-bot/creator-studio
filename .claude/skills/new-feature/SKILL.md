---
name: new-feature
description: Scaffold a new feature module (Context + useReducer state, actions, selectors, service, containers, components, barrel) following the project's architecture. Use when starting a new feature area such as auth, profile, availability, calls or notifications.
---

# Scaffold a feature module

## Inputs

- Feature name in camelCase (e.g. `availability`).
- One-line purpose and the main entities.

## Create

```
src/features/<name>/
├── state/
│   ├── <name>Reducer.js     # pure reducer, exported initial<Name>State
│   ├── <name>Actions.js     # ACTION_TYPES + async action functions (call services)
│   ├── <name>Selectors.js   # pure derived-data functions
│   └── <name>Context.js     # createFeatureContext() → <Name>Provider, use<Name>State, use<Name>Actions
├── constants.js             # feature enums (error codes, statuses, tab ids)
├── containers/              # smart: the only place that uses the feature hooks
├── components/              # dumb: props only
├── hooks/                   # feature-specific UI hooks (optional)
├── __tests__/<name>Reducer.test.js
└── index.js                 # public API: Provider, containers, hooks
src/services/<name>.service.js           # interface used by action functions
src/services/mock/<name>.mock.js         # mock adapter with latency + fixtures
src/config/<name>.config.js              # behaviour knobs (only if the feature has any)
```

## Rules

- Mount the Provider in `src/app/AppProviders.jsx` (global state) or around its routes (scoped state).
- Build the Provider with `createFeatureContext` and async actions with `createAsyncActionTypes` + `runAsyncAction`
  (all from `@/utils/state`). Don't write Context boilerplate by hand.
- The service picks its adapter from `config/app.config.js` (`API_MODE: 'mock' | 'http'`).
  Action functions never know which one is active.
- Mock latency and fixture triggers come from config, not literals.
- Write the reducer test (initial state and each action type) before writing UI.
- Other features import only from `features/<name>/index.js`, never deep paths.
