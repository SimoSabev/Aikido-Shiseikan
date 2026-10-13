# Overnight log

Preview server for the night: own `next start -p 3101` (port 3100 is held by another chat's server). Screenshot tool: `playwright-core` in the session scratchpad, driving installed Chrome.

## P0 Baseline (done)
- Plan: git init, baseline commit, run every gate, screenshot key pages at 1440/768/390/320.
- git: baseline commit c06ee59; zero-byte shell junk in root (`0`, `3`, backtick files) gitignored, not deleted.
- tsc: pass. eslint --max-warnings 0: pass. build: pass. verify-urls: 97/97 OK.
- detector: 0 P0, 0 P1, 1 P2 (`world-class` in a Wix meta string, allowed exception).
- Screenshots: 9 pages x 4 widths in docs/overnight/shots/baseline/. No horizontal overflow at any width. Only console error is the 404 page's own 404.
- Observed at baseline: gallery and news sections render empty in a full-page shot (reveal/lazy not triggered); to check in P5.
