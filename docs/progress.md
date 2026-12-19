# Progress Log

Newest first. One entry per verified task or significant decision.

## 2026-12-19 — Task #17 done: Launch Lab's Steam link
- The Launch Lab card links to its Steam Workshop page ("Play it on Steam"), between the demo video and the code.
- The no-phone-number test skips Steam Workshop links: their 10-digit item ids looked like one. Proven still to catch a real number.
- README checked: no change.

## 2026-12-19 — Task #16 done: Launch Lab on the site
- A full-width card under Lantern Cove for the Halo: CE map, with the owner's screenshot (cropped to leave out the HUD) and links to
  the YouTube demo and the code. It says plainly that Claude Code did nearly all of the building, and why it's here: it shows how the owner works with AI.
- Verified: 18 tests; all five checks; the built page checked in Chrome (desktop width only).
- README checked: no change.

## 2026-12-19 — Task #15 done: the résumé matches the current one
- `public/resume.pdf` replaced, same address: the same résumé the owner sends to employers, without the phone number. New: reusable Vue
  components at Microchip, the job search agents project, earlier career and volunteer teaching, and skills split by where they were used. Still one page.
- Checked before publishing: read in full, no phone number in the text, links or metadata, and every link opens (LinkedIn blocks automatic checks, so its address was compared with the last version).
- README checked: no change.

## 2026-12-18 — Task #14 done: the résumé includes Lantern Cove
- `public/resume.pdf` replaced, same address: Lantern Cove above The Ink Tank, and its tools in the skills. Still one page.
- Checked before publishing: read in full, no phone number in the text or metadata, and every link points to the right place.
- README checked: no change.

## 2026-12-18 — Task #13 done: Lantern Cove on the site
- A full-width card under The Ink Tank, written for campground owners, with the demo's lake picture and links to the demo and the code; About now names it too, with its
  API and database. Recent projects are a list in `content.ts` (`RECENT_PROJECTS`), so the next one is only data.
- The title stays "Frontend Software Engineer".
- README checked: no change.

## 2026-12-07 — Task #12 done: copy edit, and "Frontend Software Engineer"
- Every visible line reworded to read naturally: em dashes replaced by periods, commas, colons or parentheses;
  Oxford commas; straight apostrophes throughout; résumé-style bullets made consistent. No facts changed.
- Title (owner's decision, replacing #11's): **"Frontend Software Engineer"** in the tab title
  ("Michael Beamish | Frontend Software Engineer"), the link-preview tags, the About tagline and the card. The card
  (`public/og-image.jpg`) was re-rendered from `docs/og-card/`; its footer line now says "A portfolio with residents 🐙".
- Kept on purpose: en dashes in date ranges, two `·` separators, and the dash in screen-reader-only link labels.
- Verified: 18 tests; all five checks; the built page and the new card checked visually in Chrome.
  After the deploy, refresh LinkedIn's cached preview with its Post Inspector.

## 2026-11-23 — Task #11 done: link previews, and "Software Engineer — Frontend"
- Shared links now show a large preview card: Open Graph + `twitter:card` tags in the static `index.html` (preview
  bots don't run JS), `og:image` → `public/og-image.jpg` (1200×630, 70 KB): a mirrored frame of The Ink Tank with
  the owner's name in Fredoka. Its source is kept in `docs/og-card/` (re-rendering it differs from the published
  image only by JPEG noise). Canonical URL added.
- Positioning (owner's decision): **"Software Engineer — Frontend"** — the tab title, preview and About tagline,
  matching the résumé's "Software Engineer" headline; full-stack once project #2 earns it.
- New test: `og:image` is an absolute URL on this site pointing at a real file in `public/` (proven by removing the
  image: it failed).
- Verified: 18 tests; all five checks; the build carries all 9 `og:` tags and the image.

## 2026-11-23 — Task #10 done: the résumé on the site
- "Résumé (PDF)" (new `file` icon) in About and Contact, linking `/resume.pdf` — a **phone-free** public copy in
  `public/`, served as-is at a fixed address. The private copy with the phone number stays in `docs/` (git-ignored).
- Before publishing, the PDF was read in full and its raw bytes checked: no phone number in the text, links,
  metadata or decompressed streams (three "480" matches were PDF index offsets and a drawing coordinate); its six
  links (email, LinkedIn, portfolio, GitHub, The Ink Tank demo and code) are correct.
- About now matches the résumé: "I'm open to frontend and full-stack roles — remote or relocation."
- New test: every site-relative link must point at a real file in `public/` (it failed until the PDF was added).
- Verified: 17 tests; all five checks; `/resume.pdf` served as `application/pdf`; Chrome at 1280 and 375 px — both
  links open in a new tab, icon hidden from screen readers, accessible name "Résumé (PDF) (opens in a new tab)".

## 2026-11-23 — Task #9 done: "Last updated" footer and a source link
- A footer under the page: "Last updated <date>" and "Source on GitHub" (this repo). The date is the latest
  commit's: the deploy workflow records it (`git log -1 --format=%cI`) as `VITE_LAST_UPDATED`, Vite exposes it as
  `import.meta.env`, and `formatLastUpdated` (`src/lastUpdated.ts`) shows the commit's own calendar date, the same
  in every visitor's time zone. Local builds have no date, so the footer shows only the link.
- Changed from the spec: reading git inside `vite.config.ts` would have needed `@types/node` (a new dependency), so
  the workflow passes the date in instead — no dependency, and CI owns the fact. `src/env.d.ts` types both `VITE_*`
  variables.
- Verified: 16 tests (new: formatting, a late-evening commit keeps its date, bad or missing input → no date); all
  five checks; Chrome at 1280 and 375 px with a date build (`<time datetime="2026-11-23">`, footer outside `<main>`)
  and a plain build (link only). The workflow step itself runs for the first time on this merge — checked on the
  live site after.

## 2026-11-23 — Task #8 done: the email with a Copy button, icons on every link
- **Email:** Contact now shows the address itself (`EMAIL` in `content.ts`) with a **Copy** button — `mailto:` did
  nothing on the owner's laptop (no default mail app), which is common. Clipboard API; on failure the address is
  selected and the button says "Press Ctrl+C". The result is announced through a `role="status"` live region.
- **Icons:** every link names an icon in `content.ts` (`Link.icon`, typed by `ICON_NAMES`); `LinkIcon.vue` draws
  them as inline SVG (`currentColor`, `aria-hidden`) — GitHub mark from Simple Icons (CC0); the "in" mark, envelope,
  play, open, copy and check drawn here (LinkedIn's logo was removed from Simple Icons at LinkedIn's request).
- The résumé link is now task #10 (waiting for a PDF without the phone number).
- Verified: 13 tests (new: every link has a drawable icon; the address looks valid); all five checks; Chrome over
  CDP at 1280 and 375 px with clipboard permission granted — Copy puts the address on the clipboard (read back),
  "Copied!" + announcement, reset after 2.5 s; with the Clipboard API forced to fail, the address is selected and
  explained; 13/13 links have an icon, all hidden from screen readers, accessible names are just the text.

## 2026-11-23 — Task #7 done: the nav stays at the top
- The nav is `position: sticky` inside the scrolling `.screen`: see-through at the top, then a solid bar in the
  screen's color fades in over the first 80 px (scroll-driven animation, `animation-timeline: scroll()`; browsers
  without it get the bar from the start). "Michael Beamish" links back to the top.
- Phones: two compact rows (name + "Meet the residents", then the links) — 81 px instead of ~120 px. "Meet the
  residents" moved out of `<nav>` (it's a button, not navigation).
- `scroll-padding-top` on `.screen` keeps anchor jumps and keyboard focus below the nav (WCAG 2.4.11, Focus Not
  Obscured); it replaces the sections' `scroll-margin-top`.
- **Learned:** a `backdrop-filter` nested inside an element that already has one (our frosted `.screen`) has no
  backdrop to blur — the computed style says `blur(12px)` but nothing blurs. And a 94%-opaque bar still lets white
  text ghost through; the bar is fully opaque.
- Verified: all five checks; Chrome over CDP at 1280 and 375 px — nav pinned at top while scrolled, every nav jump
  lands its heading 13–42 px below the nav, the name scrolls to 0, Shift+Tab never leaves focus under the nav; a
  forced solid-red bar confirmed the nav paints above the content; lift/Escape/focus return unchanged.
- Backlog: tasks #8 (contact & links) and #9 ("Last updated" footer) added.

## 2026-11-22 — Task #6 done: the look
- **Fredoka** for headings (self-hosted 30 KB Latin subset + its OFL license; `font-display: swap`); body text stays
  the system font.
- **Bioluminescent touches:** cards lift 2 px and glow cyan on hover *and* keyboard focus (`:focus-within`); section
  headings get a glowing cyan-to-gold underline; the featured card has a faint warm glow.
- **Gentle reveal:** sections rise into view with a pure-CSS scroll-driven animation (`animation-timeline: view()`),
  inside `@supports` — progressive enhancement, no JavaScript.
- **The 🐙 wiggles** on hover/focus of either "Meet the residents" button; it's `aria-hidden`, so screen readers say
  "Meet the residents".
- The reading panel was dropped: the owner's darker screen look (task #5) already fixed readability.
- Verified: all five checks; Chrome over CDP, with and without emulated "reduce motion": font applied to headings
  only; mid-reveal opacity 0.14 → none under reduce; hover lift + glow → glow only under reduce; wiggle → none under
  reduce; accessible button names.

## 2026-11-22 — Task #5 done: The Ink Tank, the Grumpy challenge, the 2018–19 section collapsed
- On the portfolio, Creature World is now **The Ink Tank** (owner's pick): the card, the About text, the iframe's
  title and the README. The project, its repo and URL keep their name; its own tab title still says "Creature World"
  (that would change in its repo, not here — ADR 0001).
- The card invites: "Challenge: Cheer up the grumpy one. (They don't love being shaken.)" — it's real: the rose
  turns the Grumpy into a Friendly (`cheerUp.ts` in Creature World). "Play fetch" is gone (you don't play it with them).
- **New screen look** (owner, for readability): `SCREEN` = blur 17.5, tint 0.77, saturate 0.85 (was 8 / 0.55 / 0.85).
- The 2018–19 projects sit in one native `<details>`, **closed by default**: "Before my first software job ·
  Galvanize student projects, 2018–19 · Show 4 projects".
- "I'd consider relocating" instead of "happy to relocate".
- Verified: all five checks; Chrome at 1280 px and 375 px — closed on load, Enter opens it, Show/Hide swaps, focus
  ring visible; lift and return unchanged.

## 2026-11-22 — Task #4 done: 2019 demo videos and screenshots
- The owner set the four 2019 demo videos to Unlisted (and renamed the channel). Each 2018–19 card now links to its
  video ("Watch the demo (m:ss)") and shows a screenshot of the app — the video's own thumbnail, 640 px WebP
  (6–45 KB), stored in `src/assets/2019/` rather than loaded from YouTube (no third-party requests, can't break).
- Linked, not embedded: four YouTube players would load a lot of third-party code on every visit.
- A friend's name visible in the Love Letter screenshot is blurred (in four spots); the video itself still shows it.
- Verified: 11 tests (new: every screenshot has alt text), all five checks; Chrome at 1280 px and 375 px — images
  load lazily into reserved 16:9 frames; all four video links resolve.

## 2026-11-22 — Task #3 done: the portfolio content
- The real portfolio on the screen: About (photo, the Microchip story, the career break said plainly, back and
  building), Projects (Creature World with its own "Meet the residents" button; **"Before my first job · 2018–19"**:
  Love Letter, Battleship, Backpack App, Satellite Tracker), Experience + Education, Contact (email, LinkedIn,
  GitHub — **no phone number**, enforced by `content.test.ts`).
- Structure: the words live in `src/content.ts` (data), the layout in `src/PortfolioPage.vue`; `App.vue` stays the
  screen + world shell. The screen is now hidden with `v-show`, so coming back keeps scroll position, and focus
  returns to whichever button lifted it. The tuning panel is a lazy dev-only import — gone from production.
- Photo: 2.4 MB PNG → 25 KB WebP (ImageMagick, no new dependency), imported so Vite hashes its filename.
- 2019 findings: the old live demos no longer run (blank / empty map) and the demo videos are private, so the cards
  link to code only (task #4 adds the videos if the owner unlists them). The old thumbnails were stock photos and
  game art, so they were not reused. `portfolio-2019` was made private (it had the old phone number and resume).
- Verified: 10 tests, all five checks; Chrome driven over the DevTools Protocol at 1280 px and 375 px — tab order,
  lift from the card, Escape, scroll + focus restored, tuning panel in dev only; every link checked (LinkedIn answers
  bots with 999). Owner read and approved the copy.

## 2026-11-22 — Task #2 done: GitHub repo, CI and auto-deploy
- **The 2019 portfolio** held the user-site name: renamed `MichaelBeamish/portfolio-2019` and archived (renaming
  ended its Pages site). Nothing deleted; its projects are wanted as a section in task #3.
- **New public repo** `MichaelBeamish/MichaelBeamish.github.io`, set up like Creature World: squash only, branches
  deleted on merge, "Protect main" ruleset (PR + both CI checks required, no force-push/deletion), Pages from Actions.
- `deploy.yml` (Creature World's, unchanged apart from the ADR number); the resume is git-ignored. **ADR 0002.**
- Lesson: a repo named `<user>.github.io` gets Pages turned on *from the branch* the moment it's pushed — switch it to
  Actions right away (an unbuilt Vite `index.html` is a blank page). We cancelled that first build.
- Verified: all five checks locally, CI green on `main` and the PR; the live site is checked after the merge.

## 2026-11-22 — Task #1 done: the spike (the screen over Creature World)
- The portfolio on a frosted, tinted screen over the live Creature World iframe; "Meet the residents 🐙" lifts it,
  "← Back to portfolio" (top-right) or Escape brings it back, focus follows; reduced motion gets a plain fade.
- **The feel works.** The owner tried it with the dev tuning panel and kept the starting look:
  `SCREEN` = blur 8, tint 0.55, saturate 0.85, liftSeconds 0.7.
- Verified: test, typecheck, lint, format:check and build all pass; acceptance criteria checked against `App.vue`
  (screen catches the pointer, iframe `inert` + `tabindex="-1"` while up) and by the owner's hands-on use.
- Still local only — next is task #2 (GitHub repo, CI, deploy).

## 2026-11-22 — Project set up
- New project for the portfolio, set up with everything that worked for Creature World: CLAUDE.md (working rules,
  mentoring), the five skills (`plan-task`, `implement-task`, `verify-task`, `checkpoint`, `adr`), the docs structure
  (vision, backlog, progress, ADRs, architecture overview + code map with its drift test), the same tooling (Vite,
  Vue 3, TypeScript strict, Vitest, ESLint, Prettier, pnpm — same versions, same lockfile), the CI workflow and the PR
  template.
- **ADR 0001:** embed Creature World with an iframe — one Creature World, never copied or forked.
