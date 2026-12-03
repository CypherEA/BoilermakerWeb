# Boilermaker GRC — Unified SPA (`boilermakergrc.com`)

Compact Single Page Application (SPA) for **Mark "Cypher" Kotlyar** (*Kotlyar = Boilermaker*):
- **G — Games** (`#/games`): *Psycho Drive* (**Chase**, **Flat**, **Ego**), *KRONOS RTT* (**DOTS Agents** & **Technomage**), and the folded `games.boilermakergrc.com` archive.
- **R — Relatio** (`#/relatio`): *The Cyber Center* series pitch & all 12 `@Cypher-ElectronicArtist` YouTube videos, plus *Tiberian Fictionverse Encyclopedia* (`#/tiberian`).
- **C — Cyber** (`#/cyber`): *CISO as a Service*, *GRC*, *Bank of Israel & DSDE Regulation Authoring*, plus `dommonitor.boilermakergrc.com` and `tempsurvey.boilermakergrc.com`.
- **Blog** (`#/blog`): Markdown-driven journal & *AI Psychology* archive.

## Local Development

```powershell
npm.cmd install
npm.cmd run dev
```

Build and typecheck:

```powershell
npm.cmd run typecheck
npm.cmd run build
npm.cmd run preview
```

## Managing Blog Content (`.md` Files)

All blog posts live as plain Markdown files inside `src/content/posts/`:
1. Create a file named `YYYY-MM-DD-your-slug.md`:
   ```md
   ---
   title: Your Post Title
   date: 2026-12-01
   author: Mark "Cypher" Kotlyar
   tags: Devlog, Cyber
   summary: One-sentence preview shown in cards.
   ---

   Write your post in standard Markdown here.
   ```
2. Run `npm.cmd run build` (or push to `main` on GitHub so Actions builds and deploys automatically to GitHub Pages).
3. Optional: connect a free Git-backed web CMS such as **Pages CMS** or **Decap CMS** to `src/content/posts/` for browser-based editing without touching an IDE.
