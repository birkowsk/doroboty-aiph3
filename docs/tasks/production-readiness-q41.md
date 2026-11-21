# Production readiness check (AIPH3 Q4.1)

Slug: `production-readiness-q41`
Created: 2026\-11\-21

## Goal

Obtain a production-readiness report (production-readiness skill) showing that nothing essential
blocks publishing the static demo. No deployment in this task.

## Owner's blocker criteria

Blockers are only what harms after sharing the link: secrets in the bundle or repo, real personal
data in test data, broken main journey, 404 after reload on Pages, broken assets from a wrong base
path, serious accessibility problems on the main journey. Missing monitoring, logging, privacy
policy or analytics are known demo limitations.

## First audit (2026-11-21, source faba8b4)

No owner-criteria blockers. Skill score 61% (11/18). Open: `npm run check` failing on the generated
report, no written release/rollback/smoke/recovery/error-reporting procedure, owner not confirmed.

## Fixes (each approved by the owner, `npm run check` after each)

1. `.prettierignore`: exclude `docs/production-readiness/` (generated report). `npm run check`
   exit 0.
2. `docs/DEPLOY.md`: checks before publishing, build, GitHub Pages and Netlify publish settings,
   version identification, smoke test, rollback, recovery, problem reporting via GitHub Issues
   (enabled on the fork 2026-11-21). README links it.
3. Owner confirmed in chat 2026-11-21: Biru (`birkowsk`), repo and Pages admin, responds.

## Register

FEATURES.md reviewed: no product behavior changed; no update needed.
