# Location: how to find the hall

Purpose: how a newcomer finds the training hall. Only the address, floor and map position exist in the sources. Entrance, parking, transport and landmarks are all unknown and are listed as owner questions. Do not invent directions, bus numbers or parking advice.

Last verified: 2026-10-13

Status format: `confirmed (source: <path>, <date>)` or `OWNER-CONFIRM (→ Qn)`. Paths are relative to the repo root.

## 1. Confirmed

| Fact | Value | Status |
|---|---|---|
| City | Варна (Varna), Bulgaria | confirmed (source: src/lib/site.ts, 2026-10-13) |
| Street and number | ул. „Петко Стайнов“ 3 (3 Petko Staynov St.) | confirmed (source: src/lib/site.ts; live https://www.aikidoshiseikan.com/програма, 2026-10-13) |
| Building | ССБ „Успех“ ("Uspeh" Sports Hall in the code translation). The abbreviation "ССБ" is not expanded in any source | confirmed as written (source: src/lib/site.ts; docs/wix-audit/content/kurs.md, 2026-10-11). Full name: OWNER-CONFIRM (→ Q22) |
| Floor | 4th floor (ет. 4) | confirmed (source: src/lib/site.ts, 2026-10-13) |
| Map position | 43.228467, 27.897263 | Source exists (Wix map widget centre, docs/wix-audit/raw/frames/blog__1.html, 2026-10-11) but may be the map centre, not the door: OWNER-CONFIRM (→ Q22) |
| Directions link used by the site | https://www.google.com/maps/search/?api=1&query=43.228467%2C27.897263 | confirmed (source: src/lib/site.ts `mapsUrl`, 2026-10-13) |
| Phone for directions | +359 888 005561 | confirmed (source: src/lib/site.ts, 2026-10-13) |

Address in full, BG: "ул. „Петко Стайнов“ 3, ССБ „Успех“, ет. 4, Варна". EN: "3 Petko Staynov St., Uspeh Sports Hall, 4th floor, Varna". Keep this exact form in footer, JSON-LD, Google Business Profile and everywhere else (docs/MIGRATION.md §6 asks for NAP to match exactly).

Spelling variants of the street in sources: "Staynov" (code and Wix EN `/en/курс`), "Stainov" (live Wix EN home, 2026-10-13). Use "Staynov".

## 2. Not in any source (owner questions)

| Topic | Default used now | Status |
|---|---|---|
| Which entrance, how to find the hall inside the building, lift or stairs | Say only "4-и етаж" | OWNER-CONFIRM (→ Q18) |
| Postal code | omit | OWNER-CONFIRM (→ Q18) |
| Parking (free, paid, where) | say nothing | OWNER-CONFIRM (→ Q19) |
| Public transport (lines, stop name) | say nothing | OWNER-CONFIRM (→ Q20) |
| Landmark nearby ("до ...") | say nothing | OWNER-CONFIRM (→ Q20) |
| Changing rooms, showers, shoe storage, toilets | say nothing | OWNER-CONFIRM (→ Q21) |
| Where parents wait | say nothing | OWNER-CONFIRM (→ Q23) |
| Accessibility (step-free, lift) | say nothing | OWNER-CONFIRM (→ Q18) |
| Is the hall rented or owned, and is the address stable | not asked on the site | OWNER-CONFIRM (→ Q22) |
| Photos of the building entrance | none in dojo/photos.md catalogue to rely on here | OWNER-CONFIRM (→ Q18) |

## 3. Draft sentence for the "Къде" block (use only the confirmed part today)

- Today (confirmed): "Варна, ул. „Петко Стайнов“ 3, ССБ „Успех“, ет. 4."
- When Q18 to Q20 are answered, add: вход, как да стигнете, паркинг, транспорт. Until then do not publish a "Как да стигнете" section.
- The site's `Упътване` button opens Google Maps at the coordinates above. If the pin is wrong (Q22), fix `dojo.geo` and `dojo.mapsUrl` in src/lib/site.ts and JSON-LD `geo`, and re-check against the Google Business Profile.

## 4. Where this is used in the code

| Place | File |
|---|---|
| Footer address and map link | src/components/Footer.tsx |
| Contact card | src/components/ContactCard.tsx |
| Schedule page "Къде" block | src/components/pages/SchedulePage.tsx |
| JSON-LD `address`, `geo`, `hasMap` | src/components/JsonLd.tsx (values from src/lib/site.ts) |
