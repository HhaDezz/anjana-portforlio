# Anjana Ariyasinghe: portfolio

Personal portfolio built with Next.js 16 and Tailwind CSS 4. Fully static: every route is prerendered at build time.

**Live:** https://anjana-sachin.dev

## Run it locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command             | What it does                         |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Development server                   |
| `npm run build`     | Production build                     |
| `npm start`         | Serve the production build           |
| `npm run lint`      | ESLint                               |
| `npm run typecheck` | TypeScript only                      |

## Editing content

All text lives in **`app/data.ts`**: profile, links, experience, projects, education and certifications. The page reads from it, so you rarely need to touch `app/page.tsx`.

- **Domain:** `site.url`. Used for SEO, the sitemap, `robots.txt` and link previews. Change it if the domain changes.
- **LinkedIn:** set `site.linkedin`. The link stays hidden while it's `"#"`.
- **CV:** put a public copy at `public/cv/Anjana-Ariyasinghe-CV.pdf` (leave out your address, phone and references). The "Download CV" button appears automatically on the next build.
- **Projects:** `liveUrl: null` shows "no public demo"; `repoUrl` adds a "View code" button.

## Images and icons

| File                                            | Used for                                   |
| ----------------------------------------------- | ------------------------------------------ |
| `public/anjana-480.webp`, `anjana-960.webp`     | Hero portrait                              |
| `app/favicon.ico`, `app/icon.svg`               | Browser tab icon                           |
| `app/apple-icon.png`                            | iPhone / iPad home screen                  |
| `public/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Android / installed app (see `app/manifest.ts`) |
| `app/opengraph-image.jpg`, `app/twitter-image.jpg` | Preview when the link is shared (1200 × 630) |

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project**, import the repository and keep the defaults (framework: Next.js, build: `next build`).
3. Under **Settings → Domains**, add `anjana-sachin.dev` and create the DNS records Vercel shows at your domain registrar.
4. Every push to `main` deploys automatically.

After the first deploy:

- Check the link preview with the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) and the [Open Graph debugger](https://www.opengraph.xyz/).
- Add the site to [Google Search Console](https://search.google.com/search-console) and submit `https://anjana-sachin.dev/sitemap.xml`.

`next.config.ts` adds security headers (HSTS, no framing, no MIME sniffing, a strict referrer policy) and caches the photo and icons for a week.
