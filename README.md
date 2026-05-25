# TechPulse — Tech News Aggregator & Bookmark App

A server-rendered tech news platform built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. It aggregates real tech headlines (Hacker News by default, or NewsAPI with an API key), renders articles with ISR, lets users bookmark articles via API routes, and shows a reading statistics dashboard.

## Features

- **SSR / ISR feed** — Home page revalidates every hour (`revalidate: 3600`)
- **Hacker News + NewsAPI** — No API key required for HN; set `NEWS_API_KEY` for NewsAPI
- **Bookmarks** — Persisted in SQLite via Prisma and `/api/bookmarks`
- **Reading stats** — Category breakdown and weekly activity charts (Recharts)
- **Strict TypeScript** — Shared types in `types/index.ts`

## Quick start

```bash
cd techpulse
npm install
npm run db:push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  api/bookmarks/route.ts   # GET, POST, DELETE bookmarks
  api/read/route.ts        # Record article views
  api/stats/route.ts       # Reading analytics
  article/[id]/page.tsx    # Article detail (SSR)
  bookmarks/page.tsx
  stats/page.tsx
  page.tsx                 # News feed
components/                # ArticleCard, BookmarkButton, NewsGrid, etc.
lib/                       # api.ts, db.ts, stats.ts, utils.ts
prisma/schema.prisma
types/index.ts
```

## Environment

Copy `.env.example` to `.env` and optionally add:

```env
NEWS_API_KEY=your_key
```

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start dev server         |
| `npm run build`| Generate Prisma + build  |
| `npm run db:push` | Apply schema to SQLite |

## Roadmap

- [x] Next.js + TypeScript + Tailwind setup
- [x] News API integration (HN / NewsAPI)
- [x] Server-rendered news feed
- [x] Bookmarks (Prisma + API routes)
- [x] Analytics dashboard
