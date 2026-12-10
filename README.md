# E-Commerce Backend API

A full-featured E-Commerce Backend API built with **NestJS**, **Prisma**, and **PostgreSQL**. It handles catalog management, guest-to-user shopping carts, Cash on Delivery (COD) order lifecycles, RMA returns, multi-currency localization, and asynchronous background jobs.

## Tech Stack

- **Framework & Language**: NestJS 11, TypeScript, Express, `class-validator`, `class-transformer`
- **Database & ORM**: PostgreSQL, Prisma ORM (`@prisma/adapter-pg`)
- **Caching & Queues**: Redis (`ioredis`), BullMQ (`@nestjs/bullmq`)
- **Auth & Security**: JWT + Passport (`passport-jwt`, `passport-local`), bcrypt, HTTP-only cookies (`cookie-parser`)
- **Storage & Communications**: Cloudinary (product & avatar media), Nodemailer (transactional emails)
- **Docs & Infrastructure**: Swagger/OpenAPI, Docker & Docker Compose, Jest & Supertest

## Key Features

- **Authentication & RBAC**: JWT authentication with refresh token session tracking, IP/User-Agent logging, and role-based access (`customer`, `admin`).
- **Catalog & Variant Management**: Nested category trees, featured products, SKU-level variants with JSON attributes, compare-at pricing, stock quantities, and Cloudinary media ordering.
- **Persistent & Guest Carts**: Seamless shopping cart support for authenticated users and anonymous guests (`guestToken` reconnection on login).
- **Orders & COD Tracking**: Full order lifecycle (`pending` → `confirmed` → `shipped` → `delivered` / `cancelled`), shipping address snapshots, status history, and Cash on Delivery collection tracking (`pending`, `collected`, `failed`).
- **Promotions, Shipping & Localization**: Scoped discount codes (`all`, `category`, `product`) with usage limits, configurable shipping tiers, and multi-currency/locale support (`DZD`, `USD`, `EUR` / `ar_DZ`, `fr_DZ`, `en_US`).
- **Reviews, Wishlists & RMA Returns**: Verified-purchase product reviews with admin moderation, user wishlists, and return/refund request workflows (`pending` → `approved` / `rejected` / `refunded`).
- **Notifications & Audit Logs**: In-app user notifications, background email queues via BullMQ, and immutable audit trails for order and COD state changes.

## Quick Start (Docker)

1. Copy the environment template and set your secrets (Database, Redis, JWT, Cloudinary, SMTP):
   ```bash
   cp .env.example .env
   ```
2. Build and start all services (API, PostgreSQL, Redis):
   ```bash
   npm run docker:up:build
   ```
3. Run database migrations:
   ```bash
   docker compose exec api npx prisma migrate deploy
   ```

## Access URLs

- **API Base URL**: `http://localhost:3000`
- **Swagger API Docs**: `http://localhost:3000/api/docs`
-- **API Healthcheck**: `http://localhost:3000/api/health`