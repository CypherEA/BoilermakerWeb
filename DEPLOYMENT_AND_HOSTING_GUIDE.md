# Boilermaker GRC — Deployment, Buy Me a Coffee & Site Maintenance Guide

This guide covers everything needed to:
1. Deploy `c:\BoilerMakerGRC\BoilermakerWeb` to **`boilermakergrc.com`** on GitHub Pages (\$0/month) while leaving `dommonitor.boilermakergrc.com` and `tempsurvey.boilermakergrc.com` untouched.
2. Set up **Buy Me a Coffee** payouts from Israel and connect it to every Buy Me a Coffee button in one line.
3. Publish new blog posts, add videos, update game phases/links, and maintain site features either from your terminal or straight in GitHub's web UI.

---

## 1. Deploy to `boilermakergrc.com` (GitHub Pages · \$0/Month)

### What Is Already Configured
- `.github/workflows/deploy.yml` — Automatically runs `npm ci` + `npm run build` (`tsc --noEmit && vite build`) and deploys `dist/` on every push to `main`.
- `public/CNAME` — Locks the GitHub Pages custom domain to `boilermakergrc.com`.
- `public/.nojekyll` — Prevents GitHub Pages from ignoring `_` folders or asset files.
- `public/404.html` — Fallback redirect to `./` (and all routes use hash URLs `#/games`, `#/realms`, `#/cyber`, `#/blog`, `#/contact`, so deep links work with zero server setup).
- `.gitignore` — Excludes `node_modules/`, `dist/`, `.env*`, and OS logs from Git commits.

### Step 1A — Create the GitHub Repository & Push
1. On GitHub, create a **public** repository (for example `CypherEA/BoilermakerWeb`).
   > GitHub Pages with a custom domain (`boilermakergrc.com`) is free (**\$0/month**) on public repos.
2. In PowerShell inside `c:\BoilerMakerGRC\BoilermakerWeb`:
   ```powershell
   git init
   git add .
   git commit -m "Initial Boilermaker GRC site"
   git branch -M main
   git remote add origin https://github.com/<your-github-username>/BoilermakerWeb.git
   git push -u origin main
   ```

### Step 1B — Turn On GitHub Actions Deployment
1. Open your repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions** *(do not use "Deploy from a branch")*.
3. Check the **Actions** tab on GitHub — the workflow `Deploy Boilermaker GRC to GitHub Pages` runs automatically (~45 seconds) and publishes `dist/`.

### Step 1C — DNS Cutover (Keep `dommonitor` & `tempsurvey` Untouched!)
In your DNS provider (GoDaddy), edit **only** the root (`@`) and `www` records. **Never edit or delete** your existing `dommonitor` or `tempsurvey` records.

| Type | Name / Host | Value | Action |
|---|---|---|---|
| `A` | `@` | `185.199.108.153` | Replace old GoDaddy Website Builder IP |
| `A` | `@` | `185.199.109.153` | Add GitHub Pages IP #2 |
| `A` | `@` | `185.199.110.153` | Add GitHub Pages IP #3 |
| `A` | `@` | `185.199.111.153` | Add GitHub Pages IP #4 |
| `CNAME` | `www` | `<your-github-username>.github.io` | Replace/set `www` to GitHub Pages |
| *(keep)* | `dommonitor` | *(Existing target)* | **DO NOT TOUCH** |
| *(keep)* | `tempsurvey` | *(Existing target)* | **DO NOT TOUCH** |

After DNS propagates (5–30 minutes):
1. Return to GitHub **Settings → Pages → Custom domain**, confirm `boilermakergrc.com` shows a green **DNS check successful** badge, and check **Enforce HTTPS** (wait ~5–15 minutes for Let's Encrypt cert issuance).
2. You can now cancel the paid **GoDaddy Website Builder** plan (keep **only** your domain registration!).

### Step 1D — Retire & Forward `games.boilermakergrc.com`
Because all posts, projects, and the *Tiberian Fictionverse Encyclopedia* now live inside this app (`#/games/archive`, `#/realms/tiberian`, `#/blog`):
- In GoDaddy DNS, delete the old Blogger `games` CNAME (`ghs.google.com`) and add a **Subdomain Forward (Permanent 301)**:
  - `games.boilermakergrc.com` → `https://boilermakergrc.com/#/games/archive`
  *(Or, if you use Cloudflare Free DNS in front of GoDaddy, create a single free Redirect Rule for `games.boilermakergrc.com/*` → `https://boilermakergrc.com/#/games/archive`.)*

---

## 2. Buy Me a Coffee — Prerequisites & Setup

### Prerequisites (Israel Payouts)
Buy Me a Coffee supports **Israel** through **Stripe Express**, which pays out directly to a local Israeli bank account (Payoneer is no longer supported on Buy Me a Coffee).

Before configuring payouts on Buy Me a Coffee, have ready:
1. **Buy Me a Coffee account** (`https://buymeacoffee.com/<your-handle>`) with your profile/page created.
2. **Government-issued ID** (Teudat Zehut, passport, or Israeli driver's license) for Stripe Express KYC verification.
3. **Israeli bank account details** (bank/branch/account number & IBAN/SWIFT if requested by Stripe Express).
4. **Israeli tax status** (Osek Patur / Osek Murshe / company registration or personal tax details as required by your accountant & Stripe).
5. Connect **Stripe Express** under Buy Me a Coffee **Payout Settings** so supporter payments can go live.

### Define It on Your Site (Single Line!)
1. Open `src/config/site.ts`.
2. Paste your page URL on line 36:
   ```ts
   buyMeACoffeeUrl: 'https://buymeacoffee.com/<your-handle>',
   ```
3. Commit & push (`git push`).

That single line activates **all four placements** across the site automatically:
- **Global Footer** (bottom bar on every page)
- **Contact Page** (`#/contact` → Direct Links)
- **Blog Posts** (tip bar below every article on `#/blog`)
- **Games** (`KRONOS RTT` banner strip & `Psycho Drive → Alpha Signup & FAQ` support card)

*(Until `buyMeACoffeeUrl` is filled in, clicking any button safely shows `"Buy Me a Coffee link is opening soon — thanks for checking!"` instead of opening a broken link. If you ever add Patreon too, set `patreonUrl` in `src/config/games.ts`.)*

---

## 3. Easy Ways to Update Posts & Site Features

### Workflow A — Zero-Terminal (Right in Your Browser on GitHub)
For simple edits or adding a blog post without opening PowerShell:
1. Open your repo on `github.com`.
2. To add a post: open `src/content/posts/` → **Add file → Create new file**, name it `YYYY-MM-DD-your-slug.md`, write your Markdown post, and click **Commit changes** directly to `main`.
3. To edit any config (`src/config/site.ts`, `src/config/games.ts`, `src/config/relatio.ts`, `src/config/cyber.ts`): click the pencil icon on GitHub, edit, and commit to `main`.
4. GitHub Actions rebuilds and deploys to `https://boilermakergrc.com` automatically in under a minute.

### Workflow B — Local Preview Before Publishing (Recommended for Multi-File Edits)
```powershell
cd c:\BoilerMakerGRC\BoilermakerWeb
npm.cmd run dev          # Live local preview while editing
npm.cmd run build        # Verify TypeScript + production bundle succeed
git add .
git commit -m "Describe your update"
git push
```

---

### Quick Map of Where Everything Lives

| What you want to update | File(s) to edit | Notes |
|---|---|---|
| **Publish a new Blog post** | Add `src/content/posts/YYYY-MM-DD-slug.md` | Automatically appears in `#/blog` and creates filters from its `tags:` line. Include **`Psycho Drive`** in `tags:` to also show it under *Psycho Drive → Origin & Roadmap*; include **`KRONOS RTT`** to show it under *KRONOS RTT → Overview*. |
| **Add images to a Blog post** | Drop files in `public/assets/blog/` | Embed in Markdown as `![Caption](./assets/blog/my-image.png)`. |
| **Add a YouTube clip or Short** | `src/config/relatio.ts` (`YOUTUBE_VIDEOS`) | Set `category: 'cyber-center'` (appears in *Realms → The Cyber Center → Scene Tests*) or `'craft-ai'` (appears in *Realms → Shorts, Craft & Lore*). |
| **Update *The Cyber Center* pitch or cast** | `src/config/relatio.ts` (`CYBER_CENTER_SHOW`) | Update `logline`, `tone`, `acts`, `characters`, `whyNow`, `whyMe`. |
| **Add/edit *Tiberian Encyclopedia* chapters** | `src/content/tiberian/*.md` | Ordered alphabetically (`01-`, `02-`, `03-`, `04-`). Put images in `public/assets/tiberian/`. |
| **Switch Psycho Drive Alpha → Beta or add Play Store URLs** | `src/config/games.ts` | Change `RELEASE_CONFIG.currentPhase` (`'alpha' \| 'closed-beta' \| 'open-beta'`) and set `playStoreUrl` on `chase`, `flat`, or `ego`. |
| **Receive Alpha signups without opening email** | `src/config/games.ts` (`SIGNUP_CONFIG.endpointUrl`) | Create a free Formspree form (`50 submissions/mo free`) and paste its endpoint URL. Currently falls back cleanly to pre-filled `mailto:` + clipboard copy. |
| **Update Cyber services or domain tools** | `src/config/cyber.ts` | Edit `CYBER_SERVICES` and `CYBER_TOOLS`. |
| **Update email, LinkedIn, YouTube, Buy Me a Coffee, nav tooltip** | `src/config/site.ts` | Single source of truth for global contact links & menu items. |

---

## Appendix: Minimal Markdown Post Template

```markdown
---
title: "Your Post Title"
date: 2026-12-03
author: Mark "Cypher" Kotlyar
tags: KRONOS RTT, Devlog
summary: One-sentence summary shown on preview cards.
---

Write plain Markdown here.

![Optional image caption](./assets/blog/example.png)
```
