# FoodTruth — Hostel & PG Food Rating App

The most honest hostel food rating platform for Indian students and parents.

## Features
- **Food Truth Score™** — Proprietary 0–10 score (consistency + recency + verification)
- **Food Pulse** — Live meal photos from current residents
- **6-Dimension Ratings** — Taste, Hygiene, Variety, Quantity, Value, Freshness
- **Meal-Time Ratings** — Breakfast / Lunch / Dinner rated separately
- **Parent Report Card** — Grade card (A–F) with auto insights
- **Side-by-Side Comparison** — Compare 3 hostels with radar charts
- **Anonymous Reviews** — Safe mode to protect students from retaliation
- **Quality Trend Chart** — 6-month food quality history
- **Dark / Light Mode** — Full dark mode support

## Tech Stack
- React 18 + Vite
- Tailwind CSS v3 (dark mode)
- Supabase (auth + PostgreSQL)
- Recharts (charts)
- React Router v6
- Framer Motion
- Lucide React

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment (optional — app works in demo mode without this)
```bash
cp .env.example .env
```
Edit `.env` with your Supabase credentials:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Set up Supabase (optional)
1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase_schema.sql` in your Supabase SQL editor
3. Add your project URL and anon key to `.env`

### 4. Run locally
```bash
npm run dev
```

## Deploy to Netlify

### Option A — Netlify UI
1. Push to GitHub
2. Connect repo in Netlify dashboard
3. Add env vars: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
4. Deploy!

### Option B — Netlify CLI
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

## Demo Mode
Without Supabase credentials, the app runs in **demo mode**:
- Auth uses localStorage (sign up works instantly)
- All hostel and review data is mock data
- All features work — great for testing/demos

## License
MIT
