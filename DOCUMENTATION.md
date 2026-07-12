# AI Patanisho — Software Documentation

**Version:** 1.0.0  
**Hackathon:** Global AI Hackathon 2026 — Developers Institute, Nairobi  
**Team:** Building an AI-powered agricultural marketplace for Kenyan farmers and buyers

---

## Table of Contents

1. [Overview](#overview)
2. [Tech Stack](#tech-stack)
3. [Architecture](#architecture)
4. [Authentication](#authentication)
5. [Database Schema](#database-schema)
6. [AI Engine](#ai-engine)
7. [API Reference](#api-reference)
8. [Pages & Routes](#pages--routes)
9. [Components](#components)
10. [Internationalization](#internationalization)
11. [Deployment](#deployment)
12. [Development](#development)

---

## Overview

AI Patanisho is a full-stack web application that connects Kenyan farmers with buyers through an admin-mediated communication layer. **AI is the core engine** — every major feature is powered by built-in intelligence:

- **Disease Detection** — farmers upload crop photos, and AI analyzes them to detect diseases
- **Smart Pricing** — AI calculates fair prices based on season, quality, demand, and market trends
- **Crop Planning** — AI recommends what to plant based on farm profile, region, and budget
- **Farmer-Buyer Matching** — AI matches buyers to the best farmers using multi-factor scoring
- **Price Forecasting** — AI predicts 6-month demand curves for crops
- **Market Sentiment** — AI analyzes bullish/bearish signals across crops
- **Smart Bundling** — AI groups crops into cost-saving purchase bundles
- **Price Alerts** — AI monitors prices and notifies users of opportunities
- **AI Chatbot** — bilingual (English/Swahili) assistant for platform guidance

Buyers and farmers **never communicate directly** — all communication goes through the admin mediation layer.

---

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js | 16.2.10 |
| UI | React | 19.2.4 |
| Styling | Tailwind CSS | 4.x |
| Database | Supabase (PostgreSQL) | — |
| Auth | Supabase Auth | @supabase/ssr 0.12 |
| Language | JavaScript | (no TypeScript) |
| Deployment | Vercel | — |

**Key design decisions:**
- No external AI/ML libraries — all AI is implemented as heuristic/rule-based engines in `src/lib/ai/`
- Hand-crafted UI using inline SVGs (no icon libraries in most components)
- Responsive design across all screen sizes
- EN/SW bilingual support via i18n context

---

## Architecture

```
src/
├── app/
│   ├── api/                    # 20 API route files, 30+ handlers
│   │   ├── ai/                 # AI endpoints (chat, disease, pricing, etc.)
│   │   ├── admin/              # Admin endpoints (seed, users, messages, disputes)
│   │   ├── health/             # Health check
│   │   ├── listings/           # CRUD crop listings
│   │   ├── messages/           # User messaging
│   │   └── orders/             # CRUD orders
│   ├── auth/                   # Login, signup, password reset, admin setup
│   ├── dashboard/              # Protected dashboard pages
│   │   ├── admin/              # Admin: orders, users, messages, disputes
│   │   ├── buyer/              # Buyer: search, orders, matches, forecast, alerts, bundling
│   │   ├── farmer/             # Farmer: listings, grading, market, orders, disease, planner, alerts
│   │   ├── settings/           # User settings
│   │   └── shared/             # Shared: sentiment
│   └── page.js                 # Landing page
├── components/                 # Reusable UI components (10 files)
├── lib/
│   ├── ai/                     # AI engine modules (12 files)
│   └── supabase/               # Supabase client, server, middleware
└── middleware.js                # Route protection + session refresh
```

### Data Flow

```
Browser → Next.js Middleware (auth check) → Page/API Route → AI Engine → Supabase → Response
```

---

## Authentication

### Flow

1. **Signup** — User selects role (Farmer/Buyer/Admin), fills name/email/password
   - Admin signup requires access key: `PATANISHO-2026-ADMIN`
   - Supabase `signUp()` triggers DB trigger `on_auth_user_created` which auto-creates PROFILE row
   - Admin accounts also call `/api/admin/seed` with service role key
2. **Login** — Email + password via `supabase.auth.signInWithPassword()`
3. **Password Reset** — Email link → `/auth/update-password` → `supabase.auth.updateUser()`
4. **Session** — Managed via `@supabase/ssr` with cookie-based session handling
5. **Middleware** — Refreshes session on every request; redirects unauthenticated users to `/auth/login`

### Protected Routes

All `/dashboard/*` routes require authentication. The middleware checks for a valid Supabase session and redirects to login if missing.

---

## Database Schema

### Tables

#### `PROFILE` — User profiles
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | PK, FK → auth.users |
| `email` | text | UNIQUE |
| `full_name` | text | |
| `role` | text | farmer / buyer / admin |
| `phone` | text | |
| `location` | text | |
| `avatar_url` | text | |
| `farm_name` | text | Farmer-specific |
| `crops` | text[] | Farmer-specific |
| `bio` | text | |
| `status` | text | active / suspended / inactive |

#### `listings` — Crop listings
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | PK |
| `farmer_id` | uuid | FK → PROFILE |
| `crop` | text | |
| `quantity` | numeric | |
| `unit` | text | default: kg |
| `price_per_unit` | numeric | |
| `quality_grade` | text | A / B+ / B / C+ / C |
| `status` | text | active / sold / draft / expired |
| `ai_suggested_price` | numeric | AI-computed |

#### `orders` — Transactions
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | PK |
| `order_number` | text | Auto-generated ORD-XXXXX |
| `buyer_id` | uuid | FK → PROFILE |
| `farmer_id` | uuid | FK → PROFILE |
| `listing_id` | uuid | FK → listings |
| `crop` | text | |
| `quantity` | numeric | |
| `total_amount` | numeric | Generated: quantity × price |
| `status` | text | pending → matched → confirmed → in_transit → delivered |
| `payment_status` | text | awaiting_payment → held_in_escrow → released |

#### `conversations` — Admin-mediated threads
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | PK |
| `buyer_id` / `farmer_id` | uuid | FK → PROFILE |
| `order_id` | uuid | FK → orders |
| `last_message` | text | Preview |
| `last_message_at` | timestamptz | |

#### `messages` — Individual messages
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | PK |
| `conversation_id` | uuid | FK → conversations |
| `sender_id` | uuid | FK → PROFILE |
| `sender_role` | text | farmer / buyer / admin |
| `content` | text | |
| `read` | boolean | |

#### `disputes` — Quality/order disputes
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | PK |
| `order_id` | uuid | FK → orders |
| `filed_by` | uuid | FK → PROFILE |
| `category` | text | quality / quantity / delivery / payment / other |
| `status` | text | open → in_review → resolved / escalated |
| `ai_suggestion` | text | AI-recommended resolution |

### Relationships

```
auth.users 1──1 PROFILE
PROFILE 1──N listings (farmer_id)
PROFILE 1──N orders (as buyer_id / farmer_id)
PROFILE 1──N conversations (as buyer_id / farmer_id)
PROFILE 1──N messages (sender_id)
PROFILE 1──N disputes (filed_by)
listings 1──N orders
orders 1──N conversations
orders 1──N disputes
conversations 1──N messages
```

---

## AI Engine

All AI is implemented as pure JavaScript heuristic/rule-based engines — no external ML APIs.

### Modules (`src/lib/ai/`)

| Module | Function |
|---|---|
| `pricing.js` | Fair crop pricing: base price × season × quality × demand × bulk factors |
| `matching.js` | Multi-factor farmer-buyer matching: price, quality, reliability, proximity, history |
| `forecast.js` | 6-month demand forecasts: seasonal curves + trend analysis + noise |
| `recommendations.js` | Role-based recommendations: market trends, order patterns, user profile |
| `alerts.js` | Price/market alerts: shortage, bulk demand, seasonal, export opportunities |
| `bundling.js` | Smart purchase bundles: predefined templates + cross-sell suggestions |
| `grading.js` | Quality grading (A/B+/B/C+/C): simulated image analysis of freshness, color, size |
| `disease-db.js` | 12 Kenyan crop diseases: symptoms, treatments, organic/chemical solutions |
| `image-analyzer.js` | Client-side Canvas API: pixel analysis, color distribution, health scoring |
| `planner.js` | Crop planting recommendations: farm size, region, budget, soil, water |
| `sentiment.js` | Market sentiment: bullish/bearish/neutral per crop with confidence scores |
| `i18n.js` | English/Swahili translation system (~150 keys) |
| `chat-engine/` | Keyword-based bilingual chatbot with Swahili support |

### AI Disease Detection Flow

1. Farmer uploads crop photo (or uses demo mode)
2. `image-analyzer.js` processes via Canvas API — extracts RGB color distribution
3. `disease-db.js` matches color patterns + user-selected symptoms against 12 known diseases
4. Returns: disease name, confidence score, severity, treatment plan (organic + chemical)

### Real Image Analysis

The Canvas API analyzer extracts:
- **Color distribution** — red, green, blue channel histograms
- **Health score** — computed from green ratio, brown/yellow detection, darkness analysis
- **Anomaly detection** — dark spots, yellowing, brown patches

---

## API Reference

### AI Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/ai/chat` | POST | Chatbot — processes user message, returns AI response |
| `/api/ai/disease` | POST | Disease detection from image data |
| `/api/ai/pricing` | POST | Fair price calculation |
| `/api/ai/dynamic-pricing` | POST | Dynamic pricing with multiple factors |
| `/api/ai/match` | POST | Farmer-buyer matching |
| `/api/ai/forecast` | GET | 6-month demand forecast |
| `/api/ai/grade` | POST | Crop quality grading |
| `/api/ai/alerts` | GET | Price/market alerts |
| `/api/ai/recommendations` | POST | Personalized recommendations |
| `/api/ai/planner` | POST | Crop planting plan |
| `/api/ai/bundling` | GET | Smart purchase bundles |
| `/api/ai/sentiment` | GET | Market sentiment analysis |

### Data Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/listings` | GET, POST | List/create crop listings |
| `/api/orders` | GET, POST | List/create orders |
| `/api/messages` | GET, POST | List/send messages |
| `/api/admin/seed` | POST | Create admin profile |
| `/api/admin/users` | GET | List all users |
| `/api/admin/messages` | GET, POST | Admin messaging |
| `/api/admin/disputes` | GET, POST | Dispute management |
| `/api/health` | GET | Health check |

---

## Pages & Routes

### Public (6 routes)
| Route | Page |
|---|---|
| `/` | Landing page — hero, market ticker, AI features, how-it-works, testimonials |
| `/auth/login` | Email/password login |
| `/auth/signup` | Registration with Farmer/Buyer/Admin role picker |
| `/auth/reset-password` | Request password reset |
| `/auth/update-password` | Set new password |
| `/auth/admin-setup` | Admin account creation (secret key) |

### Farmer Dashboard (8 routes)
| Route | Page | AI-Powered |
|---|---|---|
| `/dashboard/farmer` | Home — stats, AI recommendations, recent orders | Yes |
| `/dashboard/farmer/listings` | Manage crop listings | — |
| `/dashboard/farmer/listing-new` | Create new listing | Yes (price suggestion) |
| `/dashboard/farmer/grading` | AI crop grading | Yes |
| `/dashboard/farmer/market` | Market trends & prices | Yes |
| `/dashboard/farmer/orders` | Order management | — |
| `/dashboard/farmer/planner` | AI crop planner | Yes |
| `/dashboard/farmer/disease` | AI disease scanner | Yes |
| `/dashboard/farmer/alerts` | AI price alerts | Yes |

### Buyer Dashboard (6 routes)
| Route | Page | AI-Powered |
|---|---|---|
| `/dashboard/buyer` | Home — stats, AI recommendations, quick actions | Yes |
| `/dashboard/buyer/search` | Search farmers | Yes (AI matching) |
| `/dashboard/buyer/matches` | AI-matched farmers | Yes |
| `/dashboard/buyer/forecast` | Demand forecast | Yes |
| `/dashboard/buyer/bundling` | Smart bundles | Yes |
| `/dashboard/buyer/orders` | Order management | — |
| `/dashboard/buyer/alerts` | AI price alerts | Yes |

### Admin Dashboard (4 routes)
| Route | Page |
|---|---|
| `/dashboard/admin` | Home — stats, activity, recommendations |
| `/dashboard/admin/users` | User management |
| `/dashboard/admin/orders` | Order management |
| `/dashboard/admin/disputes` | Dispute resolution |
| `/dashboard/admin/messages` | Admin messaging/mediation |

### Shared (2 routes)
| Route | Page | AI-Powered |
|---|---|---|
| `/dashboard/shared/sentiment` | Market pulse — sentiment, opportunities, risks | Yes |
| `/dashboard/settings` | Profile, notifications, language, account | — |

---

## Components

| Component | Description |
|---|---|
| `AIFeaturesPanel.js` | AI tools navigation — role-specific grid of AI feature cards |
| `BackButton.js` | Simple back-navigation using Next.js router |
| `ChatBot.js` | Floating AI chatbot widget — bilingual, quick replies |
| `DataTable.js` | Generic reusable table with sortable columns |
| `DynamicPricingWidget.js` | Interactive pricing calculator with sliders |
| `LanguageToggle.js` | EN/SW language toggle pill |
| `PhotoUpload.js` | Drag-and-drop photo upload with camera capture |
| `RecommendationCard.js` | AI recommendation display card |
| `Sidebar.js` | Role-based dashboard navigation sidebar |
| `StatsCard.js` | Dashboard stat card with trend indicator |

---

## Internationalization

The app supports **English (EN)** and **Swahili (SW)** via a React Context provider:

- **Provider:** `LanguageContext` in `src/lib/ai/i18n.js`
- **Toggle:** `LanguageToggle` component in the navbar
- **Usage:** `const { t } = useContext(LanguageContext)` — call `t("key")` for translated strings
- **Keys:** ~150 translation keys covering nav, dashboard, orders, listings, settings, auth

Wired into: Sidebar, main dashboard pages, settings. Subpages partially wired.

---

## Deployment

### Vercel

The app is deployed to Vercel via:

```bash
npx vercel --prod
```

**Required environment variables (must be set in Vercel dashboard):**

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-side only) |
| `NEXT_PUBLIC_APP_URL` | App base URL (e.g., https://ai-patanisho.vercel.app) |

### Supabase

Database setup via SQL:
1. Run `supabase-drop.sql` to clean existing objects
2. Run `supabase-schema.sql` to create tables, RLS policies, triggers, indexes

---

## Development

### Prerequisites
- Node.js 18+
- Supabase project (free tier works)

### Setup

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npx vercel --prod` | Deploy to Vercel |

### Project Structure

```
├── public/images/          # Static images (logos, avatars, demo photos)
├── src/
│   ├── app/                # Next.js App Router pages + API routes
│   ├── components/         # Reusable React components (10)
│   └── lib/
│       ├── ai/             # AI engine modules (12)
│       └── supabase/       # Supabase client/server/middleware
├── supabase-schema.sql     # Database schema
├── supabase-drop.sql       # Clean schema drop
├── COMMANDS.md             # Developer command reference
└── DOCUMENTATION.md        # This file
```
