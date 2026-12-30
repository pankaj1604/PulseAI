# PulseAI — AI-Powered SaaS Feedback & Analytics Dashboard

PulseAI is a responsive, production-ready SaaS web application built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Prisma**, and **Google Gemini Streaming AI**.

## Key Features
- **Authentication & Authorization:** Secure JWT HTTP-only cookie authentication (`bcryptjs` + `jose`), route-guard middleware, and server-side ownership checks on every API endpoint.
- **Interactive Dashboard:** Real-time KPI summary cards and Recharts visualizations (sentiment distribution & category volume).
- **Feedback Management (CRUD):** Debounced search, status/priority filtering, sorting, server-side pagination, and Zod-validated creation modal.
- **Streaming AI Assistant:** Real-time token streaming powered by Gemini 2.5 Flash (with built-in demo fallback mode when no API key is set).
- **Testing & CI/CD:** Vitest + React Testing Library unit/component tests, Playwright E2E tests, and GitHub Actions CI pipeline.

## Quick Start
```bash
npm install
cp .env.example .env.local
npx prisma db push
npm run db:seed
npm run dev
```
Open `http://localhost:3000` and sign in with `demo@pulseai.dev` / `Password123!`.
