# tejosridhar.dev

Source for my portfolio, live at [www.tejosridhar.dev](https://www.tejosridhar.dev).

I'm Tejo Sridhar M V S, an AI/ML engineer in Chennai. The site covers Morphism Engine (a formally verified pipeline engine on PyPI), my projects, my research on quantized LLMs and interpretability, and live GitHub activity.

## Stack

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS v4, shadcn/ui, Magic UI, Motion
- Deployed on Vercel

## Features

- Ember heatmap hero drawn on canvas, paused when off screen
- Live GitHub contribution graph and activity feed, cached on the server and refreshed every few minutes
- Light and dark themes with no flash on load
- Strict security headers and Content Security Policy; the browser only talks to this site
- Structured data, sitemap, Open Graph image and `llms.txt` for search and answer engines

## Run locally

```bash
npm install
npm run dev
```

Optional: set `GITHUB_TOKEN` in `.env.local` to raise the GitHub API rate limit. Never commit it.

## Content

Every fact on the page lives in `src/content/data.ts`. The résumé PDF is served by the live site and is not kept in this repo.
