# 精品商店：購物車（React + Redux Toolkit + Vite）

A responsive Traditional Chinese storefront with a shopping cart and a simulated checkout.

## Features

1. **Dialogs**: a confirmation dialog (native `<dialog>`) when removing an item and when checking out.
2. **Notifications**: toast messages when an item is added (also on removal, on hitting the limit, and after checkout).
3. **Total quantity**: sum of all item quantities, shown in the header badge and in the cart summary.
4. **Search**: live filter by product name or category, with a clear button and a "No products found" state.
5. **Quantity fix**: quantity can be changed by any amount (typed or with +/−), the same product merges into one line, and each line is limited to **1–5**.
6. **State management**: Redux Toolkit stores cart state, while a store subscription persists updates to `localStorage`.

The cart is saved in `localStorage`, so it survives a page refresh.

## Run it

Requires Node.js 20+.

```bash
npm install
npm run dev      # development server
npm test         # unit tests (cart reducer)
npm run build    # production build into dist/
```

## Push to GitHub

```bash
git remote add origin https://github.com/<your-user>/<your-repo>.git
git branch -M main
git push -u origin main
```

If this folder was extracted from a ZIP and has no `.git` folder, run `git init`, `git add .` and `git commit -m "Initial commit"` first.

See [ANALYSIS.md](./ANALYSIS.md) for the architecture notes.
