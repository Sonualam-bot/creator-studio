---
paths:
  - 'src/components/**'
  - 'src/features/*/components/**'
---

# Presentational component rules

- Pure function of props: no `useContext`, feature state hooks (`useAuthState`…), `useNavigate`, service imports or `fetch`.
- Allowed hooks: `useState`, `useRef`, `useId`, `useMemo`, `useCallback`, and shared UI hooks from `@/hooks`
  that don't touch feature state.
- Every visual choice is a prop with a default: `variant`, `size`, `state`, `fullWidth`…
  Allowed values come from a frozen constant (e.g. `BUTTON_VARIANTS` in the component's `constants.js`).
- Forward `className` (merged with `cn()`) and `...rest` to the root element so callers can compose. Use `forwardRef` for inputs.
- Text that callers may change (labels, placeholders, error messages) comes in as props. Defaults live in
  `src/utils/constants/copy.js`, not inline.
- One component per folder: `Button/Button.jsx`, `Button.styles.js` (variant → class maps), `Button.test.jsx`, `index.js`.
- Document props with a JSDoc block (`@param {object} props` …). React 19 ignores `propTypes`, so don't add them.
- Accessibility is part of the component: labels, roles, `aria-*` and keyboard handling.
