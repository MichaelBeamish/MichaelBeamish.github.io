# Code map — where things are, and how to change them

**The *where*** to the [architecture overview](overview.md)'s ***why***. Use it before changing anything.

> **Kept honest by tests:** `src/codeMap.test.ts` fails if a source file in `src/` is missing here, if this map names
> a file that doesn't exist, or if a constant/key in the knob table doesn't exist in its file.
> When you add, rename or delete a file or a tuning constant, update this map in the same change.

**Conventions**

- Tests live next to the code they cover: `x.test.ts` beside `x.ts` (so test files aren't listed below).
- Tuning numbers live in an `UPPERCASE` constant object at the top of the module that uses them.

## Files by folder

### `src/`

| File | What it does | Exports |
|---|---|---|
| `src/main.ts` | Entry: mounts the Vue app | — |
| `src/App.vue` | The shell: the Creature World iframe, the screen (sticky nav + `PortfolioPage`), the way back; Escape and focus handling; the dev-only tuning panel (lazy, never in production) | — |
| `src/PortfolioPage.vue` | The portfolio itself: lays out `content.ts` (about, projects, experience, contact) and the footer ("Last updated", source link); the 2018–19 group is a collapsed `<details>`; Contact shows `EMAIL` with a Copy button (Clipboard API, `role="status"` announcement); emits `lift` from The Ink Tank card | — |
| `src/content.ts` | Everything the site says, as data: profile, featured project, recent projects, the 2018–19 projects, experience, education, contact | `ICON_NAMES`, `IconName`, `Link`, `Project`, `Job`, `PROFILE`, `FEATURED`, `RECENT_PROJECTS`, `EARLY_PROJECTS_INTRO`, `EARLY_PROJECTS`, `EXPERIENCE`, `EDUCATION`, `EMAIL`, `RESUME`, `SITE_SOURCE`, `CONTACT` |
| `src/LinkIcon.vue` | The small inline SVG icons next to links and on the Copy button (`IconName`: github, linkedin, mail, play, open, copy, check, file); `aria-hidden`, colored by `currentColor` | — |
| `src/lastUpdated.ts` | Formats the footer's "Last updated" date from the commit date the deploy passes in (`VITE_LAST_UPDATED`); `null` when absent (local builds) | `LastUpdated`, `formatLastUpdated` |
| `src/env.d.ts` | Types the `VITE_*` variables the app reads (`VITE_CREATURE_WORLD_URL`, `VITE_LAST_UPDATED`) | — |
| `src/assets/profile.webp` | The profile photo (480 px WebP; imported, so Vite gives it a hashed filename) | — |
| `src/assets/lantern-cove.webp` | Banner for the Lantern Cove card (1280×480 WebP: the demo's home page picture, without its text) | — |
| `src/assets/launch-lab.webp` | Banner for the Launch Lab card (1280×480 WebP: the owner's in-game screenshot, cropped to leave out the HUD) | — |
| `src/assets/2019/` | Screenshots for the 2018–19 project cards (the demo videos' thumbnails, 640 px WebP; a friend's name blurred on `love-letter.webp`) | — |
| `src/assets/fonts/` | Fredoka (headings; Latin subset, 30 KB woff2) and its license, `OFL.txt` — loaded by the `@font-face` in `src/App.vue` | — |
| `src/screen.ts` | The screen's look as data (blur, tint, saturate) → CSS custom properties; where Creature World is | `CREATURE_WORLD_URL`, `ScreenLook`, `SCREEN`, `LIMITS`, `clampLook`, `screenStyle` |
| `src/TuningPanel.vue` | Dev-only sliders to tune the screen's look (spike) | — |
| `src/codeMap.test.ts` | Drift test for this map | — |

### Project files (outside `src/`)

| File | What it does |
|---|---|
| `public/resume.pdf` | The owner's phone-free résumé, served as-is at `/resume.pdf` (linked as `RESUME` in About and Contact) |
| `public/og-image.jpg` | The link-preview card (1200×630) named by `og:image` in `index.html` |
| `docs/og-card/` | The card's source (`og-card.html` + `background.jpg`), to remake `public/og-image.jpg` |
| `index.html` | The page shell: `<title>`, description, canonical URL and the link-preview (Open Graph / Twitter) tags |
| `vite.config.ts` | Vite + Vitest config (`base` `/`: a GitHub user site is served from the domain root) |
| `.github/workflows/ci.yml` | CI on every PR and push to `main`: format, lint, typecheck, test, build |
| `.github/workflows/deploy.yml` | Deploy on every push to `main`: the same checks, then publish `dist/` to GitHub Pages (ADR 0002); passes the latest commit's date to the build as `VITE_LAST_UPDATED` |
| `.gitignore` | Also keeps the owner's resume PDF (`docs/*resume*.pdf`) out of the public repo |

## To change X, edit Y

| To change… | Edit | In |
|---|---|---|
| How blurred the world is behind the portfolio | `SCREEN.blur` | `src/screen.ts` |
| How dark the screen's tint is | `SCREEN.tint` | `src/screen.ts` |
| How colorful the world shows through | `SCREEN.saturate` | `src/screen.ts` |
| How long lifting / lowering the screen takes | `SCREEN.liftSeconds` | `src/screen.ts` |
| The tuning slider ranges | `LIMITS.blur` | `src/screen.ts` |
| How long "Copied!" shows on the email's Copy button | `COPY.resetMs` | `src/PortfolioPage.vue` |

## Common changes (recipes)

**Change any text, link or project on the site:** edit `src/content.ts` (layout lives in `src/PortfolioPage.vue`).
`src/content.test.ts` checks links are `https:`/`mailto:` and that no phone number slips in.

**Remake the link-preview image:** edit `docs/og-card/og-card.html`, then render it at 1200×630 and save it as
`public/og-image.jpg` (Chrome: `chrome --headless=new --window-size=1200,630 --allow-file-access-from-files
--screenshot=og.png file:///…/docs/og-card/og-card.html`, then convert to JPEG). Previews are cached: after the deploy,
refresh LinkedIn's with its Post Inspector. `src/content.test.ts` checks `og:image` points at a real file.

**Update the résumé on the site:** export a copy **without the phone number**, read it in full (and check its links),
then replace `public/resume.pdf` — same name, so the link never changes. The private copy (with the phone number)
stays in `docs/`, which git ignores for `*resume*.pdf`. `src/content.test.ts` fails if the file is missing.

**See the "Last updated" date locally:** build with the variable the deploy sets —
`VITE_LAST_UPDATED=$(git log -1 --format=%cI) pnpm build && pnpm preview` (Git Bash). Without it the footer only
shows the source link.

**Change the heading font:** swap the `.woff2` in `src/assets/fonts/` (keep its license beside it), then update the
`@font-face` and the `h1, h2, h3, h4, .display` rule in the global `<style>` of `src/App.vue`.

**Replace the profile photo:** resize it first (no new dependency — ImageMagick:
`magick photo.png -resize 480x480 -strip -quality 80 src/assets/profile.webp`), then keep the same filename.

**Point at a different Creature World (e.g. a local one):** set `VITE_CREATURE_WORLD_URL` in a `.env.local` file
(e.g. `VITE_CREATURE_WORLD_URL=http://localhost:5173/`) and run `pnpm dev -- --port 5174`.
