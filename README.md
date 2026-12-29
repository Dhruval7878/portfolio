# dhruval.dev

Personal portfolio. Next.js, deployed on Vercel.

## Develop

```bash
npm run dev
npm run build
```

The home page is prerendered and regenerated at most once a day, which refreshes the chess.com rating chart.

## Environment

- `NEXT_PUBLIC_GA_ID`: Google Analytics 4 measurement ID (e.g. `G-XXXXXXXXXX`), read at build time. Set it in Vercel under Project Settings → Environment Variables. It only loads on `dhruval.dev`.

## Redirects (`next.config.ts`)

| Path  | Destination |
|-------|-------------|
| `/resume` | Resume PDF on Google Drive |
| `/gh` | GitHub profile |
| `/x`  | X profile |
| `/li` | LinkedIn profile |

## SEO

- `app/layout.tsx`: title, description, canonical URL, Open Graph
- `app/page.tsx`: JSON-LD (`ProfilePage` / `Person`)
- `app/sitemap.ts`, `app/robots.ts`

## Deploy

Vercel builds every push: `main` goes to production, other branches get a preview URL.
