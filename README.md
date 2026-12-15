# AFTERWORD — static site (Vercel, no database)

The AFTERWORD story site as plain files. No database, no admin panel:
**editing = editing a file in this repo and pushing** — Vercel rebuilds and
deploys automatically (about a minute).

Target domain: `afterwordtales.vercel.app` (Vercel project under the
parkerlovealex identity). Design, URLs, ad placements and copy match the
Cloudflare worker version exactly.

## How it works

```
content/*.md      stories (one file per story)
data/site.json    site name/tagline, age-gate copy, categories, story list
data/profiles.json  Meet People + Call Me profiles
data/ads.json     ad slots + codes, sponsored buttons, /go/ link destinations
src/render.js     page templates (copied from the worker)
src/theme.js      CSS + theme script (copied verbatim from the worker)
build.mjs         generates dist/ (Node only, zero dependencies)
middleware.js     age gate (Vercel Edge Middleware, vage=1 cookie)
vercel.json       build settings, /go/ redirects, security/cache headers
```

Build locally: `npm run build` → `dist/` (30 HTML pages).
Preview locally: `npm run serve`.

## Editing

### Add or edit a story
Stories live in `content/`. Format (see the two existing files):

```
Title: ...
Author: ...
Category: Contemporary Romance        <- must match a category name in data/site.json
Description: one-line summary shown on cards
Reading time: 25 minutes

## Part 1 — The Introduction

Section one paragraphs...

§

Section two...

§

Section three...

## Part 2 — ...
```

Rules the build enforces: exactly 7 parts, each with exactly 3 sections
split by a line containing only `§`. A new story also needs one entry in
`data/site.json` → `stories` (`slug` = URL, `file`, `featured`,
`published_order` — higher = newer; the home lead is the featured story,
"More to read" is newest-first).

### Profiles (Meet People / Call Me)
Edit `data/profiles.json`. Each profile needs a `link_slug`; the matching
destination URL lives in `data/ads.json` → `links`. Call Me buttons are
per-channel (`video` / `voice` / `message`, each `enabled` true/false —
keep at least one on). Set `status` to anything other than `published`
to hide a profile. Current profiles are demos pointing at example.com.

### Ads
`data/ads.json` → `slots`: every placement from the worker version, with
its current Adsterra code (site 6248745 units). To swap codes after the
new domain is approved in Adsterra, replace the `code` value for each
format (display 300×250, sticky 320×50, native, social_bar) — the same
code is repeated in every slot of that format, exactly as live.
`enabled: false` hides a slot. Popunder / in-page push / interstitial
slots exist but are intentionally empty — leave them empty.

Sponsored story buttons: `smartlink_buttons` (SMART-01 part 1, SMART-02
part 6, SMART-03 part 7). Label, description, style (`coral` / `outline`
/ `dark`) and `link_slug` are editable; placement is fixed in code.

### /go/ link destinations
`data/ads.json` → `links` maps each `/go/<slug>` to its destination.
After changing a destination, run `npm run build` once locally — it
rewrites the redirects in `vercel.json` — and commit both files.
(Vercel reads `vercel.json` before building, so the committed redirects
are what deploy.)

### Site text
`data/site.json` → `config`: site name, tagline, age-gate title and copy.

## Deploying (first time)

1. Push this folder to the GitHub repo.
2. In Vercel (parkerlovealex account): Add New Project → import the repo.
   Framework preset: **Other**. Build command and output directory are
   already in `vercel.json` (`node build.mjs` → `dist`).
3. Set the project name so the domain is `afterwordtales.vercel.app`.
4. Add the new domain as a website in Adsterra, wait for approval, then
   swap the ad codes in `data/ads.json` (see Ads above) and push.
   Keep the old Cloudflare site primary until the new codes are live.
5. Finally, redirect the old workers.dev address to the new domain.

Every later push to the production branch auto-deploys.

## Notes / differences from the worker version

- **No admin panel, no click tracking.** `/go/` links are plain 302
  redirects (vercel.json); clicks are counted by Adsterra/partners only.
- **Age gate** is Edge Middleware: no `vage=1` cookie → rewritten to
  `/18-plus/?next=...`; the gate page sets the cookie for 30 days and
  returns the visitor to the page they asked for. `/go/`, assets, favicon
  and robots.txt are exempt, same as the worker.
- **Search** runs in the browser over an embedded story index (title +
  description), same form and results markup.
- **Security headers**: the worker sent none. `vercel.json` adds a
  permissive CSP that still lets Adsterra scripts/iframes load, plus
  nosniff / referrer / frame protections. Tighten only with ad testing.
- `robots.txt` disallows all and pages carry `noindex`, as live.
- Listing pagination: static build generates page 1 (12 stories). If the
  catalogue grows past 12, `build.mjs` needs extra listing pages.
