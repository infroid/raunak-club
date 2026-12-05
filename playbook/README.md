# Raunak Club playbook

How to run Raunak Club mornings, step by step. Written for the pilot at Santur Aspira and for every future partner club. If something here and the website disagree, the website's promises win and this playbook gets fixed.

| File | What it is | Who uses it |
| --- | --- | --- |
| [01-programme-design.md](01-programme-design.md) | Why the mornings are built the way they are: weekly rhythm, progression, variety rules, how to plan a new month | Owner, head of programme |
| [02-session-runbook.md](02-session-runbook.md) | One morning from setup to pack-up: roles, the door check, every part of the 90 minutes, stop rules, emergencies | Leader and assistants (learn it by heart) |
| [03-numbers-protocol.md](03-numbers-protocol.md) | The four checks (legs, balance, walking, grip): exact words, scoring, the numbers card, what to tell families | Assistants who run check stations |
| [04-trial-week-operations.md](04-trial-week-operations.md) | 15 to 31 December: sign-ups, forms, kit to buy, daily run sheet, turning trial visitors into members | Owner and team |
| [05-safety-review.md](05-safety-review.md) | Interim safety review of every activity (5 December 2026) and what changed | Owner, visiting physiotherapist |
| [day-sheets-trial-week.md](day-sheets-trial-week.md) | Generated. One printable sheet per trial morning | Leader |
| [day-sheets-january-2027.md](day-sheets-january-2027.md) | Generated. One printable sheet per January morning | Leader |
| [physio-review.md](physio-review.md) | Generated. Sign-off pack for a registered physiotherapist | Physiotherapist |

## How the pieces fit

```
activities/*.json  ──┐   (every game at 3 levels, Daily Five, gyan talks, fitness check)
assets/plan.js     ──┤   (which game on which morning)
                     ▼
            node scripts/build.js   ── checks safety and variety rules; stops on any error
                     │
     ┌───────────────┼──────────────────────────┐
     ▼               ▼                          ▼
 website        leader day sheets         physio sign-off pack
 (calendar,     (print, one per morning)  (print, tick, sign)
  library)
```

Never edit the generated files by hand. Change the source files, run `node scripts/build.js`, and everything updates together.

## For partners and staff

This folder is shown on the website's partner handbook page (for partners and staff, not marketing). Everything public-facing follows the marketing rules: positive wording, no mention of medical staff, first-aid or CPR staff, or hospitals.
