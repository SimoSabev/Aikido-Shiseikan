---
name: shiseikan-qa
description: Use to verify the Shiseikan site before committing or finishing a phase: runs npm run qa (tsc, eslint, build, verify-urls 97/97, AI-design detector, overflow, reduced-motion, no-JS, console errors) and covers the manual checks the script cannot do.
---

# Shiseikan QA

## Run
```bash
npm run qa                     # everything; starts its own server on :3199 if :3100 is down
node scripts/qa.mjs --skip-build --base http://localhost:3101   # reuse a running server
```
It prints a PASS/FAIL/SKIP table and exits non-zero on FAIL. A SKIP is not a pass: fix the reason (for example set `PLAYWRIGHT_CORE_PATH`, or start the server).

## Reading results
- tsc / eslint / build: fix the source, never loosen config.
- verify-urls: anything but `97/97 OK` means a URL, slug or redirect changed: use `shiseikan-seo-guard`.
- detector: 0 P0 and 0 P1 required.
- overflow: the page and width are listed; usually a long Cyrillic word or an unwrapped flex row.
- reduced-motion / no-JS: reveal elements must end visible; fix the initial styles, not the check.

## Manual checks the script cannot do
(Design review standard: `dojo/critic-rubric.md`; fact provenance: `dojo/sources.md`.)
- `?slot=` flow from hero cells and timetable blocks, desktop and phone.
- Form outcomes: success, error, rate-limit; keyboard only; labels tied to inputs.
- `break-ui` skill: long names, EN copy, Sunday night, 200% zoom, Cyrillic descenders in clipped headlines.
- Contrast on text over photos; tap targets at least 44px; safe areas; fixed bars not covering the form.
- Lighthouse mobile if available (targets: Performance 90, Accessibility 95, Best Practices 95, SEO 100).
- Only one Playwright driver at a time (the shared Playwright MCP browser may be busy: use playwright-core with installed Chrome).
