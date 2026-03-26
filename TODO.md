# Golf Charity Platform Setup TODO

## Status: 📋 Planned → ⏳ In Progress → ✅ Done → ❌ Blocked

### Step 1: Root Config Files [ ]
- package.json
- tsconfig.json  
- next.config.mjs
- tailwind.config.ts
- .env.local.example
- README.md

### Step 2: Styling [ ]
- styles/globals.css

### Step 3: App Router Structure [ ]
- app/layout.tsx
- app/(public)/page.tsx
- app/(public)/charities/page.tsx
- app/(public)/how-it-works/page.tsx
- app/(auth)/login/page.tsx
- app/(auth)/signup/page.tsx
- app/dashboard/page.tsx + subs (scores/,charity/,winnings/)
- app/admin/page.tsx + subs (users/,draws/,charities/,winners/)
- app/api/* route handlers (auth/,scores/,draws/,subscriptions/,charities/,winners/)

### Step 4: Components [ ]
- components/ui/* (shadcn placeholders)
- components/dashboard/*
- components/admin/*
- components/shared/*

### Step 5: Lib Core [ ]
- lib/supabase/client.ts, server.ts
- lib/stripe/client.ts, webhooks.ts
- lib/draw-engine/* (generateNumbers.ts, matchLogic.ts, simulation.ts)
- lib/scoring/* (validateScore.ts, rollingScores.ts)
- lib/auth/middleware.ts
- lib/utils/*

### Step 6: Hooks & Types [ ]
- hooks/useUser.ts, useSubscription.ts, useScores.ts
- types/* (user.ts, draw.ts, score.ts, charity.ts)

### Step 7: Public Assets [ ]
- public/* (images, icons)

### Post-Setup [ ]
- npm install ✅
- npm run dev ✅
- git init/commit ✅

