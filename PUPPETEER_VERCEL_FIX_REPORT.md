# Puppeteer browser installation fix for Vercel

## Root cause

The lockfile pins `puppeteer` and `puppeteer-core` to `24.34.0`, which expects Chrome for Testing `143.0.7499.169`. The prerender script ran Puppeteer but the Vercel build did not have Puppeteer's pinned browser in its `/vercel/.cache/puppeteer` cache. Relying on Puppeteer's package-install hook was insufficient in that build environment.

## Changes

- `frontend/package.json`: added `install:browser` using Puppeteer's supported `puppeteer browsers install` CLI, and made `build` run it once before Vite and prerendering.
- `frontend/scripts/prerender-seo.mjs`: resolves the Chrome executable from Puppeteer configuration, verifies that it exists, launches that exact executable, confirms the launched version matches Puppeteer's pinned version, and fails the build on missing browser, navigation, route, or output errors. Adds `--no-sandbox` for the build-time browser, which is required in restricted Linux build containers. It reports route and anchor totals after completion.
- `frontend/vercel.json`: explicitly sets the build command and `dist` output directory so generated route HTML is part of Vercel's build output.

## Verification

- `npm run install:browser`: installed/reported `chrome@143.0.7499.169` and `chrome-headless-shell@143.0.7499.169` from Puppeteer's pinned browser configuration.
- `npm run build`: passed. Puppeteer resolved and launched Chrome `143.0.7499.169`.
- Prerender: 100 routes generated under `frontend/dist`.
- Independent output check: 100/100 CSV URLs have generated HTML and valid matching canonical tags; 4,343 internal anchors and 427 external anchors were found; no audited page has zero internal anchors.
- Vite emitted existing source/style and bundle-size warnings; they did not fail the build.
- No deployment, commit, or push was performed.

## Deployment note

The generated pages are in the configured `dist` output directory. Vercel must use `frontend` as the project Root Directory for `frontend/vercel.json` and its relative `dist` setting to apply. A Vercel deployment was not run, so the deployment artifact itself remains to be confirmed in the next deployment preview.
