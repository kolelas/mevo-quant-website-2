# MEVO QUANT Website

Responsive React + Vite marketing website foundation for the MEVO QUANT trading technology ecosystem.

## Included
- Responsive homepage and navigation
- Product catalogue and reusable product detail pages
- Quant Lab and Strategy Lab product presentations
- Trade Copiers (Starter, Pro, Institutional), Market Screeners (Forex, Crypto, Stock), Expert Advisors, Indicators, Trading Signals and future Charting
- Solutions, Pricing, Resources, Company and account-access placeholder pages
- Shared visual design system and responsive footer

## MEVO Charting module

- **Website route:** `/products/charting`
- **Local preview:** `http://localhost:5173/products/charting` after starting the Vite dev server.
- **Implementation:** `ChartingTerminal()` in [`src/main.jsx`](src/main.jsx).
- **Route registration:** the `App()` function in the same file maps `CHARTING_PATH` to `ChartingTerminal`.
- **Navigation:** the main header, homepage Charting banner, product directory, and footer all link to the same `CHARTING_PATH` constant.
- **Data status:** illustrative demo data only; no live market feed, brokerage connection, account linking, or order execution.

When opening this project in an AI coding environment, start with `src/main.jsx`, search for `ChartingTerminal`, and use the route above to preview it.

## Run locally
Requires Node.js 20+.

```bash
npm install
npm run dev
```

Production build: `npm run build`

## Important implementation status
This is a frontend foundation. Authentication, customer data, admin operations, billing, licensing, product APIs and product-to-product integrations are not implemented. No payment or account action is simulated as successful. Product status labels are roadmap indicators, not claims of availability.

Keep Quant Lab and Strategy Lab as independently maintained applications. Integrate them later through documented server-side identity, entitlement and product API boundaries. Never place secrets in browser code or rely on client-side role checks.

## Roadmap
1. Route and accessibility QA.
2. Select backend/database and authentication provider.
3. Implement server-enforced accounts, roles and entitlements.
4. Build admin product catalogue management.
5. Add billing after payment providers and commercial terms are confirmed.
6. Integrate product repositories as supplied.
