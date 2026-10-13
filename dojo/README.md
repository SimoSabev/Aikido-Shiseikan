# dojo/: knowledge base about Shiseikan Aikido Dojo

Single source of facts for copy, schema and design decisions. Content is Bulgarian where it is site content; headings and notes are English.

## Rules
1. Every fact carries a status: `confirmed (source: <file or URL>, <date>)` or `OWNER-CONFIRM`.
2. Never invent. Unknown means OWNER-CONFIRM plus an entry in `open-questions.md`.
3. When the owner answers a question, change the status to `confirmed (source: owner, <date>)`, update the code and remove the question.
4. The weekly schedule is mirrored here but `src/content/schedule.ts` is the code source of truth.

## Index
| File | What is in it |
|---|---|
| `facts.md` | name BG/EN, address, geo, phone, email, founded, affiliation, social links, hours |
| `people.md` | Sensei Todor Getov, assistants, visiting shihan |
| `classes.md` | groups, ages, what a class looks like, beginners' course |
| `history.md` | dated timeline from the posts |
| `offer-and-pricing.md` | the free first class, prices and discounts (mostly OWNER-CONFIRM) |
| `first-class.md` | what to wear and bring, arrival, flow, after the class |
| `faq.md` | answers from confirmed facts only |
| `location.md` | how to find the hall |
| `policies.md` | privacy, children's safeguarding (DRAFT), cancellation and holidays (DRAFT) |
| `voice-and-copy.md` | Bulgarian voice, the one CTA label, banned words, glossary |
| `brand.md` | palette, fonts, radius, logo, motion rules, banned visual patterns |
| `photos.md` | catalogue of every curated photo, picks, DO-NOT-USE list |
| `seo.md` | keywords, immutable URL/meta rules, JSON-LD facts and sources |
| `sources.md` | where each fact came from, with dates |
| `open-questions.md` | questions for the owner |
| `critic-rubric.md` | the 10-criterion rubric used by the critic agents |

## How to use
- Writing copy: skills `shiseikan-context` then `shiseikan-copy`.
- Choosing a photo: skill `shiseikan-photos`.
- Touching SEO fields: skill `shiseikan-seo-guard`.
