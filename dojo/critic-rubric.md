# Critic rubric

Used by the project critic agents (`.claude/agents/*-critic.md`) and for self-checks. Score each criterion from 1 to 10 (10 = excellent). Be strict: 7 means "good, a few fixes", 9 means "hard to improve".

| # | Criterion | What a 10 looks like |
|---|---|---|
| 1 | 3-second clarity | In 3 seconds on a phone: what it is (aikido dojo), where (Varna), that the first class is free, how to book |
| 2 | CTA | One intent, visible without scrolling on a phone, the same label everywhere ("Запиши се безплатно") |
| 3 | Readability | Body at least 17px, 45 to 75 characters per line, contrast AA (body AAA where possible), clear hierarchy |
| 4 | Seriousness and tradition | Respectful to aikido, credible, nothing gimmicky |
| 5 | Modernity and craft | Distinctive composition, rhythm, typography; no template tells |
| 6 | Motion quality | Motivated, slow where it should be, never in the way, reduced-motion safe |
| 7 | Trust | Real photos, the instructor's confirmed credentials, affiliation, real schedule (no founding year until Q43 is answered) |
| 8 | Mobile ergonomics | Thumb reach, tap targets at least 44px, no fixed element covering content |
| 9 | Performance and accessibility | LCP image prioritised, little client JS, landmarks, focus, labels |
| 10 | Fit for parents and for adults | Both audiences feel addressed and reassured |

## Fixed owner decisions (a concept that breaks these is disqualified or must be fixed)
Light design only, real photo hero, no AI-slop patterns, big motion only in the first section's entrance, schedule colours per kind, original wordmark, radius 2 to 4px, one CTA label, lead form with `?slot=` preselect. See `dojo/brand.md`.

## Output format for critics (compact, max 350 words)
1. A table: concept name x criterion scores (1 to 10), plus a total.
2. `VOTE: <concept>` (exactly one).
3. The 3 most important fixes for the winning concept, one line each, concrete.
4. One line on the biggest risk in the other concepts.

Do not invent facts about the dojo. If a concept shows an invented fact (price, rank, review, count), flag it.
