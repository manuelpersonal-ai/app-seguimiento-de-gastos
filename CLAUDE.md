# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Idioma

Toda comunicación con el usuario debe ser en castellano (español).

## Commands

```bash
npm run dev      # start dev server at http://localhost:5173
npm run build    # production build (output: dist/)
npm run preview  # serve the production build locally
```

No linter or test runner is configured.

## Architecture

Single-page React app with no backend. All state lives in `useTransactions` (the only hook) and is persisted to `localStorage` via `src/utils/storage.js`.

**Data flow:**
```
localStorage ──► useTransactions (hook) ──► App.jsx ──► components
                       ▲                        │
                       └────────────────────────┘
                     (addTransaction / editTransaction / deleteTransaction)
```

**Key files:**

- `src/hooks/useTransactions.js` — all business logic: add/edit/delete, derived values (`totalIncome`, `totalExpense`, `balance`, `expensesByCategory`). Every mutating function returns `{ success, error }` from `saveTransactions`.
- `src/utils/storage.js` — `getTransactions()` filters out corrupt entries via `validateTransaction()`; `saveTransactions()` wraps `localStorage.setItem` in try/catch and returns `{ success, error }`.
- `src/utils/constants.js` — `EXPENSE_CATEGORIES`, `INCOME_CATEGORIES`, `CATEGORY_COLORS` (keyed by category name, used by both `CategoryBadge` and `ExpenseChart`).
- `src/utils/formatters.js` — `formatCurrency` (MXN), `formatDate` (es-MX locale), `getToday()` (returns `YYYY-MM-DD`).
- `src/App.jsx` — owns `editingTransaction` state and `storageError` banner; wraps everything in `ErrorBoundary`.

**Component responsibilities:**

- `TransactionForm` — handles both add and edit modes via `editingTransaction` prop; shows inline validation errors and success toast; category list switches dynamically based on transaction type.
- `TransactionList` — local filter state (type + category) and pagination (10 per page); passes `onEdit` up to App.
- `TransactionItem` — edit (✎) and delete (×) buttons; delete uses `ConfirmDialog` instead of `window.confirm`.

## Conventions

- Transactions are stored sorted by `date` descending (ISO string `localeCompare`).
- Income transactions use `INCOME_CATEGORIES`; expense transactions use `EXPENSE_CATEGORIES`. Both share `CATEGORY_COLORS` with a `'#6b7280'` fallback for unknown keys.
- `saveTransactions` return value must be propagated up to the caller so `App.jsx` or `TransactionForm` can show storage errors.
