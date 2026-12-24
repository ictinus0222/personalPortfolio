# There's always a question behind a question

Minimalist, static personal portfolio for **Akhil Sharma**, built with [Astro](https://astro.build/).

## Structure

- `src/data/portfolio.ts` — Central typed content file (profile, about, projects, speaking, podcasts, education, socials).
- `src/content/writing/` — Markdown essays, PRDs, and research notes (automatically rendered at `/writing/<slug>` and listed under **Writing**).
- `src/assets/` — Source images automatically optimized to WebP by Astro at build time.
- `public/` — Static assets served as-is (`favicon.ico`, `favicon.png`, `apple-touch-icon.png`, `og-image.jpg`).
- `src/components/` & `src/layouts/` — Reusable Astro UI components and base SEO layout.
- `src/styles/global.css` — Minimalist light/dark theme and responsive styles.

## How to Update Content

1. **Projects, talks, podcasts, links:** Edit `src/data/portfolio.ts`.
2. **Add an article or PRD:** Create a new `.md` file in `src/content/writing/` with frontmatter:
   ```markdown
   ---
   title: "My Product Teardown"
   description: "Short one-line summary"
   date: "2026"
   order: 1
   ---

   Your Markdown content here...
   ```
3. **Add images:** Drop images into `src/assets/` and import them in `src/data/portfolio.ts`.

## Commands

```bash
npm install
npm run dev      # Start local dev server
npm run check    # Type-check Astro & TypeScript files
npm run build    # Build static site to ./dist
npm run preview  # Preview production build locally
```
