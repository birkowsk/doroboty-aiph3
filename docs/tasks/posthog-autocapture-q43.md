# PostHog autocapture on the public demo (AIPH3 Q4.3)

Slug: `posthog-autocapture-q43`
Created: 2026\-11\-28

## Goal

See a fresh pageview and an autocaptured click from the production address
(https://birkowsk.github.io/doroboty-aiph3/) in PostHog Activity → Live.

## Decisions (owner, 2026-11-28)

- Hosting stays GitHub Pages (manual `gh-pages` deploy, docs/DEPLOY.md).
- New PostHog project in **EU Cloud**; ingestion host `https://eu.i.posthog.com`.
- Code added locally with `posthog-js` (no PostHog plugin, no GitHub wizard).
- **Autocapture only** (pageviews and clicks). No session recording.

## Design

- The project token is a browser ingestion token (write-only, meant for client code). It is read
  from `VITE_POSTHOG_PROJECT_TOKEN` at build time and kept in the git-ignored `.env.local`; builds
  without it ship no analytics. A personal API key (`phx_…`) must never be used.
- `posthog-js` is loaded with a dynamic import only when a token is configured and the browser is
  not automated (`navigator.webdriver`), so tests and CI keep making no external requests.
- SPA pageviews on hash route changes: `capture_pageview: { path, search, hash }` and
  `disable_capture_url_hashes: false`. Found 2026-11-28 after the first deploy: `"history_change"`
  plus `defaults: "2026-08-30"` (which strips hashes) logged only the first pageview per load and
  collapsed all screens into one URL. Persistence in
  `localStorage` (no cookies); form values are not captured by autocapture.
- The privacy page states what is collected when analytics is configured.

## Acceptance criteria

- [ ] With the token at build time, a normal browser on the production URL sends a pageview and an
      autocaptured click to the EU project.
- [ ] Without a token, or in an automated browser, nothing is loaded or sent.
- [ ] Privacy page and FEATURES.md describe the actual behavior.
- [ ] `npm run check` passes; deploy follows docs/DEPLOY.md; smoke test passes.

## Risks

- Ad blockers block PostHog on github.io (no reverse proxy on GitHub Pages); disable for the test.
- Data now leaves the browser: re-run the production-readiness check afterwards.
