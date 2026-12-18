# Architecture analysis and AI-assisted decisions

> The original HTML/CSS/JS page was not available when this project was built.
> This is a **reconstruction** from the task description (product list, cart,
> simulated checkout), not a migration of the original code. The "bugs" below
> are the typical causes of the symptoms in the task, and how this design avoids them.

## Component tree

```
App
├─ ToastProvider        (notify(message, type); auto-dismiss after 3 s)
│  └─ CartProvider      (useReducer + localStorage; derived totals)
│     └─ Shop
│        ├─ Header      (cart badge = total quantity)
│        ├─ SearchBox + ProductList (filtered with a 200 ms debounce)
│        └─ CartPanel
│           ├─ CartItem × n  (+/−, typed quantity, remove)
│           └─ ConfirmDialog × 2 (remove, checkout)
```

## State flow

- `cartReducer.js` is a pure module (no React, no browser APIs). Actions: `ADD`, `SET_QTY`, `REMOVE`, `CLEAR`.
- `CartContext.jsx` wraps the reducer, adds notifications, and exposes `addItem`, `setQty`, `removeItem`, `clear`.
- Total quantity and total price are **derived** from `items` on every render. They are never stored, so they cannot go out of sync.
- Dialog state lives in `CartPanel` as one value (`remove`, `checkout` or `null`), so two dialogs can never be open together.

## Typical problems this design avoids

| Symptom | Typical cause in plain JS pages | How it is handled here |
| --- | --- | --- |
| Quantity only changes by 1, or stops updating | Quantity read from the DOM text, string concatenation (`"2" + 1`), or the handler re-bound after re-render | Quantity is a number in reducer state. Input is parsed with `parseQty`; invalid input reverts to the last valid value. |
| Same product added twice creates two lines | Items pushed without lookup | `ADD` merges into the existing line (2 + 3 = 5). |
| Total quantity wrong or stale | Counter updated by hand in several places | Computed from `items` (`totalQuantity`). |
| Items removed by accident | Remove is immediate | Remove and checkout both go through a confirmation dialog. |

## Rules decided with the user

- Max **5** per cart line, min **1**. Going below 1 opens the remove dialog. Values above 5 are clamped to 5 with a warning toast.
- No per-product stock; the cap is a fixed constant (`MAX_QTY`).
- UI text is English and lives in `src/strings.js`. Prices are NT$ without decimals.
- Dialogs and toasts are hand-built (no UI library). The dialog uses the native `<dialog>` element for focus trapping and Esc handling.

## AI-assisted decisions (log)

- Clarified scope with the AI before coding: framework (React + Vite, plain JS), dialog and toast approach, quantity rules, cap of 5, persistence, layout, testing scope.
- Library docs (Vitest configuration) were checked with Context7 rather than written from memory.
- The AI wrote the reducer first, then the unit tests, then the UI; tests and a production build were run before delivery.
- Review points a human should still check: the 5-item cap fits the intended business rule, and the product data and prices are placeholders.

## Tests

`src/cart/cartReducer.test.js` (19 tests): parsing and clamping, add and merge, cap at 5, setting any quantity, invalid input, removal, clear, and totals. Component and end-to-end tests are out of scope.
