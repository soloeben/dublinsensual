# Dublin Sensual · Toxicat Edition

Website for **Dublin Sensual · Toxicat Edition**, 11–14 February 2028, CityNorth Hotel, Meath, Ireland.
A partnership between Dublin Sensual Festival and Toxicat. *Stay untamed.*

## Stack

- Next.js 16 (App Router) with **static export**: the build is plain HTML/CSS/JS, so it still uploads to the
  Sered/cPanel Apache host. No Node server.
- HeroUI v3 (`@heroui/react`) and HeroUI Pro (`@heroui-pro/react`) on Tailwind CSS v4.
- Open Sans (variable, self-hosted through `@fontsource-variable`). No Google Fonts requests.

## Commands

```bash
npm ci            # install (see "HeroUI Pro" below)
npm run dev       # http://localhost:3000
npm run build     # writes the static site to dist/
npm run typecheck
npm test          # survey page <-> Apps Script contract tests
./deploy.sh --dry-run   # builds, stages dist/, shows what would upload
```

## HeroUI Pro

`@heroui-pro/react` is a licensed package. Its `postinstall` downloads the real components using your HeroUI
login. On a new machine run `npx heroui-pro login` once, then `npm ci`. CI would need `HEROUI_AUTH_TOKEN`.
Deploys here are built locally, so no token is stored in the repo.

## Where things live

```
src/content/      Every public fact, typed. Edit copy and facts HERE, not in components.
                  Unconfirmed facts carry a status (confirmed / provisional / tbc) shown as a chip.
src/components/   site chrome, page views, survey, budget calculator
src/app/          routes: / artists programme venue passes plan info partners survey
src/app/globals.css   the poster palette mapped onto HeroUI tokens, plus the few custom classes
public/media      hero photography (AVIF/WebP/JPG), CityNorth photos, poster
public/brand      Toxicat mark
public/*.html     legacy 2026 utility pages (guest-dancers, model), served unchanged
apps-script/      survey backend (Google Apps Script)
```

## Theme

Colours were sampled from the edition poster: midnight navy `#101731`, indigo `#142454`, plum/magenta smoke
`#873c89` to `#9a39a2`, hot-pink glow `#e16cba`, lavender-white type `#efe7fb`. The typographic signature is light
(300) uppercase display type set against micro-labels tracked out to 0.42em.

Pro component CSS is not inside a Tailwind layer, so where a Tailwind utility must override a Pro component use the
important modifier (`!flex-row`). Custom classes in `globals.css` live in `@layer components` so utilities win.

## Survey

`/survey/` is deliberately **not linked anywhere on the site** (no nav, footer or page links, not in the sitemap, disallowed in `robots.txt`). Share the direct link only with the people you want to answer. It is the same flow as before (email, emailed code, questions, submit) and the same Apps Script endpoint.
Questions and skip rules are in `src/content/survey-questions.js`, which `tests/survey.test.mjs` checks against
`apps-script/Code.gs`. Storage keys are unchanged, so people who started the old survey keep their draft.
Add `?mock` to the URL to test without sending anything (code `123456`; `@used.test` emails count as already answered).

## Old URLs

`public/.htaccess` redirects the previous pages: `festival-survey.html` to `/survey/`, `tickets.html` to `/passes/`,
`lineup.html` to `/artists/`, `schedule.html` to `/programme/`, `venue.html` to `/venue/`, `faq.html` to `/info/`,
`sponsorship.html` to `/partners/`.

## Before launch

1. Get written permission from CityNorth Hotel to use its photography (`src/content/venue.ts`, `hotelGallery`).
2. Confirm dates, venue, passes and prices, then flip each item's status in `src/content/`.
3. Add privacy and terms pages and link them in the footer.
4. Hero photos (`public/media/heroes/`): home, programme, plan and info are Dublin Sensual event photos from its Facebook page; the partners hero is the toxicat.club homepage hero. Confirm you hold the rights to use them.
5. Replace `public/media/poster-toxicat-edition.jpg` with a 1200×630 share image if you want a landscape preview.
