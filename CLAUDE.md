# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a full-stack e-commerce application with two separate projects:
- **`backend/`** — Medusa v2 headless commerce server (Node.js, TypeScript, runs on port 9000)
- **`backend-storefront/`** — Next.js 15 storefront (TypeScript, Tailwind CSS, runs on port 8000)

The storefront communicates with the backend via `@medusajs/js-sdk` configured in `backend-storefront/src/lib/config.ts`.

## Coupons & Gift Cards

**Coupons** use Medusa's **built-in Promotion module** (no custom engine). Manage them in the admin under **Promotions** (percentage/fixed, order/item/shipping targets, usage limits, customer-group rules, and time-boxed campaigns with budgets). The storefront applies codes via `applyPromotions()` (`cart.ts`) → `promo_codes`; the `discount-code` checkout component handles the UI. Seed a starter set (`TEST10`, `WELCOME20`, `FLAT200`, `FREESHIP`, `SALE15`) with `npx medusa exec ./src/scripts/seed-promotions.ts` (idempotent).

**Gift cards** are a custom module (`src/modules/gift_card`). They're issued automatically on `order.placed` when a purchased item carries `metadata.is_gift_card` (subscriber `gift-card-purchased.ts`), and can also be issued/voided/adjusted manually from the admin **Gift Cards** route (`/admin/gift-cards`, gated by the `giftcards.write` RBAC permission). Seed the purchasable Gift Card product with `npx medusa exec ./src/scripts/seed-gift-card-product.ts`. Redemption: `POST/DELETE /store/gift-cards/redeem` (adds a cart credit line).

## Storefront Architecture

Next.js 15 App Router with country-code-prefixed routing:

- **`src/middleware.ts`** — Intercepts all requests, fetches Medusa regions, redirects to `/{countryCode}/...`. Regions are cached for 1 hour. Country code is determined from URL > Vercel geo header > `NEXT_PUBLIC_DEFAULT_REGION` env var.

## Environment Variables

Backend (`.env`):
- `DATABASE_URL` — PostgreSQL connection string
- `STORE_CORS`, `ADMIN_CORS`, `AUTH_CORS` — CORS origins
- `JWT_SECRET`, `COOKIE_SECRET`

Storefront (`.env.local`):
- `MEDUSA_BACKEND_URL` — Backend URL (defaults to `http://localhost:9000`)
- `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` — Medusa publishable API key
- `NEXT_PUBLIC_DEFAULT_REGION` — Default region code (defaults to `us`)
- `NEXT_PUBLIC_RAZORPAY_KEY_ID` — Razorpay key ID (for online card / UPI / wallet payments)
