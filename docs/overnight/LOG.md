# Overnight log

Preview server for the night: own `next start -p 3101` (port 3100 is held by another chat's server). Screenshot tool: `playwright-core` in the session scratchpad, driving installed Chrome.

## P0 Baseline (done)
- Plan: git init, baseline commit, run every gate, screenshot key pages at 1440/768/390/320.
- git: baseline commit c06ee59; zero-byte shell junk in root (`0`, `3`, backtick files) gitignored, not deleted.
- tsc: pass. eslint --max-warnings 0: pass. build: pass. verify-urls: 97/97 OK.
- detector: 0 P0, 0 P1, 1 P2 (`world-class` in a Wix meta string, allowed exception).
- Screenshots: 9 pages x 4 widths in docs/overnight/shots/baseline/. No horizontal overflow at any width. Only console error is the 404 page's own 404.
- Observed at baseline: gallery and news sections render empty in a full-page shot (reveal/lazy not triggered); to check in P5.

## P0.5 Project harness (done)
- Built: CLAUDE.md (67 lines), dojo/ (19 files, 46 owner questions), 7 shiseikan-* skills, 8 agents, scripts/qa.mjs (+ `npm run qa`, playwright-core devDependency), scripts/hooks/post-edit.mjs, .claude/settings.json, scripts/contact-sheet.py.
- Formats confirmed by claude-code-guide (hook exit 2 = non-blocking stderr to Claude; `${CLAUDE_PROJECT_DIR}` quoting).
- plugin-dev:skill-reviewer: 3 real fixes applied (Photo component name, JSON-LD hours already derive from schedule, rubric pointer); its "no .git" finding was outdated.
- Harness test: a fresh sub-agent with only the harness answered 10/10 correctly, no gaps.
- qa baseline: all PASS (tsc, eslint, verify-urls 97/97, overflow 7 widths, console, reduced-motion, no-JS, detector).
- Findings for later phases: no-JS already handled by a `<noscript>` override in both layouts; LeadForm already has autocomplete, honeypot, role=alert/status; gallery uses kids-parents-group (close-up children, replace); no solo portrait of Sensei.

## P2 Gap audit (done)
- docs/overnight/GAP-AUDIT.md: every checklist item scored. Main no-owner gaps: FAQ, fuller first-class section, parent objections, etiquette, how-to-find-us (sourced facts only), notice banner, `.env.example`, print styles, hover gating, gallery photo swap, mobile bar vs home form overlap, `.ics`, OG images (add only), CSP/go-live/GBP/analytics docs, hero polish.
