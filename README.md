# Bek Urazbek — portfolio

My personal portfolio site: who I am, my projects and how to contact me.

The hero lets visitors try my start-of-year risk model from
[student-performance-ml](https://github.com/astanaera04-ai/student-performance-ml). Every input
combination was scored by the trained model in Python and exported to `app/risk-table.json`, so the
page shows real model outputs without needing a server.

## Stack

- **Next.js 16** (App Router, React Server Components, static prerendering)
- **TypeScript**
- **Tailwind CSS 4** + hand-written CSS with design tokens
- Self-hosted fonts (Geist, Unbounded) — no requests to Google Fonts
- Accessible: keyboard focus styles, `prefers-reduced-motion` respected, responsive down to 360 px

## Structure

```
app/
├── layout.tsx    # fonts, metadata
├── page.tsx      # the page: hero, projects, skills, contact
├── risk-demo.tsx   # client component: interactive model demo
├── risk-table.json # model outputs exported from the ML project
├── data.ts       # all text content (edit here to update the site)
└── globals.css   # palette, typography, layout
```

To change projects, skills or contact details, edit **`app/data.ts`** only.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Deploy

Import the repository on [vercel.com](https://vercel.com/new). No settings needed. Every push to
`main` will redeploy the site.
