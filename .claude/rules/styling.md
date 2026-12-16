---
paths:
  - 'src/**/*.jsx'
  - 'src/**/*.styles.js'
  - 'src/styles/**'
---

# Styling rules (Tailwind CSS v4)

## Where tokens live

```
src/styles/
├── index.css              # @import "tailwindcss"; imports the token files; @layer base resets
└── tokens/
    ├── colors.css         # THE ONLY file with color values (:root palette + @theme inline semantics)
    ├── typography.css     # --font-*, --text-* (size + line-height pairs), --font-weight-*
    ├── radius.css         # --radius-* additions/overrides
    ├── shadows.css        # --shadow-*
    └── layout.css         # --breakpoint-*, --container-*, z-index scale
```

## Colors

- Two layers in the same file:
  - **Palette primitives** in `:root`, named by hue and step: `--palette-green-600: #…;`. These do **not**
    generate utilities, so components physically can't use raw palette colors.
  - **Semantic tokens** in `@theme inline`, which starts with `--color-*: initial;` to **disable Tailwind's
    default palette** (`bg-gray-200` doesn't exist). Named by role and pointing at the palette: `--color-primary`, `--color-on-primary`,
    `--color-surface`, `--color-surface-muted`, `--color-content`, `--color-content-muted`,
    `--color-stroke`, `--color-danger`, `--color-success`, `--color-warning`.
- Components use **semantic utilities only**: `bg-primary text-on-primary border-stroke`.
- Need a new color? Add a palette primitive, then a semantic token that points at it.

## No magic values

- Use Tailwind's scale utilities: `p-4`, `gap-6`, `rounded-lg`, `text-sm`, `w-full`, `max-w-md`.
- **Arbitrary values are banned**: `p-[13px]`, `text-[17px]`, `bg-[#fff]`, `w-[372px]`. If the design
  needs a value that isn't on the scale, add a named token in `src/styles/tokens/*` (e.g.
  `--container-auth-card: 28rem` gives `max-w-auth-card`) and use that.
- Tokens without a Tailwind namespace (z-index) use the variable shorthand: `z-(--z-modal)`.
- No inline `style={{…}}` for static styling. Dynamic runtime values (e.g. crop offset) are the only exception.

## Composition and reuse (DRY)

- Join classes with `cn()` from `@/utils/cn` (clsx + tailwind-merge). Never concatenate class strings by hand.
- Variant classes live in a co-located `<Component>.styles.js` as frozen maps:
  ```js
  export const BUTTON_VARIANT_CLASSES = Object.freeze({ primary: 'bg-primary text-on-primary hover:bg-primary-hover', … });
  ```
  The component picks the class from props. No class strings branched with `if` in JSX.
- A class string repeated in two or more places becomes a component or a styles-map entry, not a copy.
- `@apply` is allowed only in `@layer base` inside `src/styles/index.css`, never as a CSS-Modules substitute.

## Hygiene

- Class order is enforced by `prettier-plugin-tailwindcss`. Don't sort by hand.
- Responsive: desktop-first design, written mobile-first in code (`flex-col md:flex-row`). Breakpoints come
  from `layout.css`.
- States use variants (`hover:`, `focus-visible:`, `disabled:`, `aria-invalid:`, `data-[state=open]:`),
  not JS-toggled class names where a variant can do the job.
- Clickable things are real `<button>` or `<a href>` elements, never a `<div onClick>`. They get
  `cursor: pointer` automatically from the base rule in `src/styles/index.css`, so don't add
  `cursor-pointer` per component. Custom clickable roles must use `role="button"` to inherit it.
- Visible focus rings on every interactive element (`focus-visible:ring-2 ring-focus`).
