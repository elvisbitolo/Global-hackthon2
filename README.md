<div align="center">

# 🌾 AI Patanisho

### *Where Fair Trade Meets Intelligence*

**AI-powered global agricultural marketplace connecting farmers directly with buyers**

Built at the **Global AI Hackathon 2026** 🏆

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL+Auth-3FCF8E?logo=supabase)](https://supabase.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

</div>

---

## 🎯 The Problem

Every day, **500 million smallholder farmers** across the developing world face an unfair reality:

- **No price transparency** — Farmers don't know the real market price for their crops, so they accept whatever middlemen offer.
- **No quality verification** — Buyers can't verify crop quality before purchasing, leading to disputes and distrust.
- **No direct connection** — Middlemen take a **30–50% cut**, leaving farmers with a fraction of what their harvest is worth.

The result? Farmers earn less, buyers pay more, and nobody wins except the middlemen.

## 💡 The Solution

**AI Patanisho** ("Patanisho" = Swahili for "Solution") is an AI-powered marketplace that eliminates the middleman and brings farmers and buyers together on a fair, transparent, and intelligent platform.

We use **13 AI modules** to solve every pain point in the agricultural supply chain:

| Pain Point | AI Solution |
|---|---|
| Unfair pricing | Dynamic Pricing Engine with multi-factor analysis |
| No quality verification | AI Grading System (A/B+/B/C+/C) |
| Crop disease losses | Disease Detection from leaf images |
| Poor crop planning | AI Crop Planner (region, soil, water, budget) |
| No market intelligence | Demand Forecasting, Sentiment Analysis, Market Alerts |
| Inefficient buying | Smart Matching, Smart Bundling, Cross-sell |

---

## ✨ Key Features

### 🌍 For Farmers
- **AI-Powered Pricing** — Get fair, dynamic prices based on season, quality, demand, and bulk
- **Crop Disease Detection** — Upload a photo of your crop, instantly identify diseases with treatment advice
- **Smart Crop Planner** — Region and soil-aware planting recommendations to maximize yield
- **Quality Grading** — Get your crop graded (A → C) from 5 quality factors before listing
- **Direct Buyer Access** — No middlemen, no exploitation, just fair trade

### 🛒 For Buyers
- **Smart Matching** — Find the best farmers near you using distance + multi-factor scoring
- **Smart Bundles** — AI-optimized purchase bundles with cross-sell suggestions
- **Quality Assurance** — Verified AI-graded crops you can trust
- **Market Intelligence** — Price trends, demand forecasting, and sentiment analysis
- **Bilingual Chatbot** — Get answers in English or Swahili, tailored to your role

### 👨‍💼 For Admins
- **Dispute Mediation** — AI-assisted conflict resolution between farmers and buyers
- **Market Overview** — Real-time dashboard with supply, demand, and pricing analytics
- **User Management** — Role-based access control across the platform
- **Market Alerts** — Real-time price and supply alerts for 15+ crops

---

## 🧠 AI Architecture — 13 Modules

```
┌─────────────────────────────────────────────────────────────────┐
│                    AI PATANISHO — AI CORE                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  📊 PRICING & MARKET          🔍 QUALITY & HEALTH               │
│  ├── Dynamic Pricing Engine    ├── Quality Grading (A→C)        │
│  ├── Demand Forecasting        ├── Disease Detection            │
│  ├── Market Sentiment          └── Image Analyzer               │
│  └── Market Alerts                                                │
│                                                                 │
│  🤝 MATCHING & BUNDLING       🌱 PLANNING & RECOMMENDATIONS    │
│  ├── Smart Matching Algorithm  ├── Crop Planner                 │
│  ├── Smart Bundling            └── AI Recommendations           │
│  └── Cross-sell Engine                                            │
│                                                                 │
│  💬 ASSISTANCE                🌐 LOCALIZATION                   │
│  ├── AI Chatbot (EN/SW)       └── i18n (16 languages)          │
│  └── Role-Aware Responses                                       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### 1. 📊 Dynamic Pricing Engine
Multi-factor pricing algorithm considering **season**, **quality grade**, **demand index**, **bulk quantity**, and **regional market conditions**. Generates real-time fair prices for every listing.

### 2. 🎯 Smart Matching Algorithm
Uses **Haversine distance** calculation + multi-factor scoring (price, quality, distance, reliability) to match buyers with the best-fit farmers.

### 3. 📈 Demand Forecasting
**6-month seasonal predictions** with confidence intervals for 15+ crops across regions. Helps farmers plan and buyers source.

### 4. 🤖 AI Recommendations
Role-specific suggestions: planting tips for farmers, sourcing strategies for buyers, market insights for admins.

### 5. 🔔 Market Alerts
Real-time price and supply alerts for 15+ crops. Never miss a price spike or shortage.

### 6. 📦 Smart Bundling
AI-optimized purchase bundles combining complementary crops with cross-sell suggestions for maximum value.

### 7. ✅ Quality Grading
Automated **A / B+ / B / C+ / C** grading from 5 quality factors: color, size, uniformity, freshness, and defect-free ratio.

### 8. 🦠 Disease Detection
Upload a crop photo → **image analysis + 12-disease knowledge base** → instant diagnosis with treatment recommendations.

### 9. 🌱 Crop Planner
Region-aware, soil-aware, water-aware, and budget-aware planting recommendations to maximize farmer income.

### 10. 📉 Market Sentiment
**Bullish / Bearish** analysis with confidence scores. Understand where the market is heading.

### 11. 💬 AI Chatbot
**Bilingual** (English/Swahili) role-aware assistant. Ask about prices, get advice, resolve issues.

### 12. 🖼️ Image Analyzer
**Canvas API** pixel analysis for crop health scoring. No external API needed — runs entirely in-browser.

### 13. 🌐 i18n System
Full internationalization across **16 languages**: English, Swahili, French, Spanish, Portuguese, Arabic, Chinese, Hindi, Japanese, Korean, German, Italian, Turkish, Thai, Indonesian, Vietnamese.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router) |
| **Database** | Supabase (PostgreSQL) |
| **Authentication** | Supabase Auth (email, OAuth) |
| **Styling** | Tailwind CSS |
| **Deployment** | Vercel |
| **AI/ML** | Custom JS modules (no external AI APIs) |
| **Security** | Row Level Security (RLS), middleware auth, role-based access |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ (recommended: 20)
- **npm** or **yarn** or **pnpm**
- A **Supabase** project (free tier works)

### 1. Clone the repository

```bash
git clone https://github.com/your-team/ai-patanisho.git
cd ai-patanisho
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env.local
```

Fill in your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Run database migrations

Run the SQL scripts in `database/` against your Supabase project to create the 6 core tables with RLS policies.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 📁 Project Structure

```
ai-patanisho/
├── app/                          # Next.js App Router pages
│   ├── (auth)/                   # Auth routes (login, register)
│   ├── (dashboard)/              # Dashboard routes
│   │   ├── farmer/               # Farmer dashboard & features
│   │   ├── buyer/                # Buyer dashboard & features
│   │   └── admin/                # Admin panel
│   ├── api/                      # API route handlers (20 endpoints)
│   ├── marketplace/              # Public marketplace
│   ├── layout.js                 # Root layout
│   └── page.js                   # Landing page
├── components/                   # 15 reusable React components
│   ├── ui/                       # Base UI components
│   ├── charts/                   # Data visualization
│   ├── marketplace/              # Marketplace-specific
│   └── ai/                       # AI feature components
├── lib/                          # Core libraries
│   ├── ai/                       # 13 AI modules
│   │   ├── pricing.js            # Dynamic Pricing Engine
│   │   ├── matching.js           # Smart Matching Algorithm
│   │   ├── forecasting.js        # Demand Forecasting
│   │   ├── recommendations.js    # AI Recommendations
│   │   ├── alerts.js             # Market Alerts
│   │   ├── bundling.js           # Smart Bundling
│   │   ├── grading.js            # Quality Grading
│   │   ├── disease.js            # Disease Detection
│   │   ├── crop-planner.js       # Crop Planner
│   │   ├── sentiment.js          # Market Sentiment
│   │   ├── chatbot.js            # AI Chatbot
│   │   └── image-analyzer.js     # Image Analyzer
│   ├── supabase/                 # Supabase client & helpers
│   ├── auth/                     # Auth utilities
│   └── i18n/                     # Internationalization (16 langs)
├── database/                     # SQL migrations & seeds
│   ├── schema.sql                # Table definitions
│   ├── rls-policies.sql          # Row Level Security
│   └── seed.sql                  # Sample data
├── public/                       # Static assets
├── middleware.js                  # Auth & role-based middleware
├── tailwind.config.js            # Tailwind configuration
└── next.config.js                # Next.js configuration
```

---

## 🗄️ Database Schema

6 core tables powered by **Supabase PostgreSQL** with **Row Level Security**:

```sql
profiles        -- Users (farmer/buyer/admin), location, ratings
listings        -- Crop listings, price, quality grade, images
orders          -- Buyer orders, status tracking, dispute flag
conversations   -- Chat threads between users
messages        -- Individual messages within conversations
disputes        -- Conflict records, resolution status, admin assignment
```

All tables enforce **RLS policies** ensuring users can only access their own data + relevant marketplace data.

---

## 🔌 API Endpoints

20 API routes handling:

| Category | Endpoints |
|---|---|
| **Auth** | Register, login, logout, session refresh |
| **Listings** | CRUD, search, filter by crop/region/quality |
| **Orders** | Create, update status, cancel, dispute |
| **AI** | Price calculation, grading, disease detection, matching, forecasting, chatbot |
| **Messaging** | Send messages, list conversations |
| **Admin** | Dispute resolution, user management, analytics |

---

## 📸 Screenshots

> *Screenshots coming soon — see the [DEMO.md](DEMO.md) for a guided walkthrough*

| Landing | Farmer Dashboard | AI Grading | Disease Detection |
|---|---|---|---|
| ![Landing](screenshots/landing.png) | ![Farmer](screenshots/farmer.png) | ![Grading](screenshots/grading.png) | ![Disease](screenshots/disease.png) |

| Buyer Dashboard | Smart Bundles | AI Chatbot | Admin Panel |
|---|---|---|---|
| ![Buyer](screenshots/buyer.png) | ![Bundles](screenshots/bundles.png) | ![Chatbot](screenshots/chatbot.png) | ![Admin](screenshots/admin.png) |

---

## 👥 Team

Built with ❤️ at the **Global AI Hackathon 2026**

| Name | Role |
|---|---|
| Elvis Bitolo | Full-Stack & AI Engineering |

---

## 🙏 Acknowledgments

- **Supabase** — For making backend-as-a-service actually enjoyable
- **Next.js** — The React framework that just works
- **Vercel** — Zero-config deployment that scales
- **Tailwind CSS** — Utility-first CSS that moves fast
- **The Global AI Hackathon** — For the opportunity to build something that matters

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

<div align="center">

**Built for the 500 million farmers worldwide who deserve fair trade.** 🌾

*AI Patanisho — Where Fair Trade Meets Intelligence*

</div>
