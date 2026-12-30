# Testing & Quality Assurance Report

## Unit & Component Tests (Vitest + React Testing Library)
Run:
```bash
npm run test:unit
```
Covers:
- `src/lib/__tests__/validations.test.ts` — Zod form/API schema validation.
- `src/components/__tests__/KpiCard.test.tsx` — KPI card rendering and accessibility.

## End-to-End Tests (Playwright)
Run:
```bash
npx playwright install chromium
npm run test:e2e
```
Covers:
- `tests/e2e/app.spec.ts` — Route protection redirect (`/dashboard` -> `/login`) and demo login flow.
