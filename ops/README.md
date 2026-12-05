# Raunak Club operations manual (internal)

**Internal. Not linked from the website.** This folder is how a Raunak Club is set up and run, step by step, so that the pilot team and later a franchise partner can run it the same way every day.

> **Note:** this repository is public, so anyone who knows the path can read these files. Do not put member names, phone numbers, health details or staff salaries for named people in this folder. Keep those in the club's private records (see [08](08-attendance-and-progress.md)).

Version 0.1, 5 December 2026. Owner: Aman (Infroid). Review after the 90-day pilot (end of March 2027).

## How to read the status tags

Every figure and rule carries a tag, so you know how far to trust it.

| Tag | Meaning |
| --- | --- |
| **[V]** | Verified: checked against a source, a law or the live site. The source is named. |
| **[D]** | Decided by Aman. Change only with his approval. |
| **[A]** | Assumed or estimated. Check before relying on it. |
| **[?]** | Open: a decision is still needed. Listed in [Open questions](#open-questions). |

## The whole journey of one club

```mermaid
flowchart LR
  A[1. Pick the society<br/>and win RWA approval] --> B[2. Set up the hall]
  B --> C[3. Hire and train staff]
  C --> D[4. Market to residents]
  D --> E[5. Enrolment day]
  E --> F[6. Member intake<br/>form, physio, consent]
  F --> G[7. Free trial week]
  G --> H[8. Daily sessions]
  H --> I[9. Attendance and<br/>12-week retests]
  I --> H
  H -.-> J[10. Incidents and<br/>emergencies]
  H --> K[11. Monthly finances]
```

## Contents

**Business operations live here; session-level content lives in `playbook/`** (programme design, the session runbook, the numbers checks, trial-week day sheets, the safety review; PR #12). Where they overlap, this manual links to the playbook. Emergencies, incidents and insurance: [09](09-safety-and-emergencies.md) is the master.

Pilot-critical sections come first. Ranked by whether they help 15 December enrolment and the trial week.

| # | Section | Needed by | Priority |
| --- | --- | --- | --- |
| 00 | [Pilot countdown: 5 to 31 December](00-pilot-countdown.md) | Now | P0 |
| 04 | [Member intake: fitness check, physio, consent form](04-member-intake.md) | 15 Dec | P0 |
| 05 | [Enrolment day and payments](05-enrolment-and-payments.md) | 15 Dec | P0 |
| 06 | [Free trial week, 25 to 31 December](06-trial-week.md) | 25 Dec | P0 |
| 07 | [Daily session run sheet](07-daily-session.md) | 25 Dec | P0 |
| 09 | [Safety, incidents and emergencies](09-safety-and-emergencies.md) | 25 Dec | P0 |
| 02 | [Venue setup](02-venue-setup.md) | 15 Dec | P0 |
| 03 | [Staff: roles, hiring, training](03-staff.md) | 20 Dec | P0 |
| 10 | [Equipment list and costs](10-equipment.md) | 20 Dec | P0 |
| 08 | [Attendance and progress tracking](08-attendance-and-progress.md) | 1 Jan | P1 |
| 11 | [Marketing playbook](11-marketing-playbook.md) | Now | P1 |
| 12 | [Finances and break-even](12-finances.md) | 1 Jan | P1 |
| 14 | [Activity programme quality: approval, variety, progress](14-programme-quality.md) | 1 Jan | P1 |
| 01 | [Society selection and RWA approval](01-society-and-rwa.md) | Pilot: done in part; partners: later | P1 |
| 13 | [Franchise terms and partner launch](13-franchise.md) | After the pilot (April 2027) | Can wait |

## Facts every section relies on

| Fact | Value | Tag |
| --- | --- | --- |
| Who | Residents aged 50 and above | [D] |
| Pilot | Santur Aspira, Palam Vihar, Gurugram | [D] |
| Enrolment opens | Tuesday 15 December 2026 | [D] |
| Launch prices open until | 31 December 2026 | [D] (PR #10, pending merge) |
| Free trial week | Friday 25 to Thursday 31 December 2026, free for all, paid members get priority | [D] |
| Club starts | Friday 1 January 2027, Monday to Saturday, 26 mornings a month | [D] |
| Session | 90 minutes, six parts (see [07](07-daily-session.md)) | [D] |
| Batches | Early 8:30, Late 10:30, 20 seats each | [A] provisional until 31 Dec |
| Levels | Active, Steady, Gentle; the fitness check suggests a level; we confirm it in person with two simple tests (chair stand, balance); a physiotherapist reviews when on site | [D] |
| Staff per session | A leader and two assistants, one man and one woman | [D] |
| Price | ₹3,000 a month; founding (first 10 per batch) ₹2,500; launch offer on 6-month plans ₹2,500 / ₹2,000 | [D] |
| Refreshments | Drinking water only. No chai, tea or coffee | [D] |

## Rules that apply to everything here

1. **Safety first.** No member plays before a signed consent form and a level. Anyone can drop a level on any day without asking.
2. **Never market medical cover.** Do not mention medical staff, CPR or first-aid training, health kits or nearby hospitals on the website, pamphlets, WhatsApp posts or in sales talk. The emergency plan in [09](09-safety-and-emergencies.md) is internal only.
3. **Don't overpromise.** No claims of results members have not had. No "guaranteed" anything.
4. **Simple, correct, professional English** in everything a member reads. Warm, never patronising.
5. **One source of truth.** Prices, dates and trial terms must match the website and both pamphlets. If you change one, change all three.

## Open questions

These need Aman. Each is repeated in the section it affects.

| # | Question | Why it matters | Section |
| --- | --- | --- | --- |
| Q1 | Will a physiotherapist be on site on 15 Dec and in the trial week? | Not needed to start: the leader runs the two tests. PR #10 removes "designed by a physiotherapist" and "a physiotherapist confirms your level" from the site and pamphlets; restore them only once a physio is engaged. | 04 |
| Q2 | Is the RWA's permission for the clubhouse in writing, with hours and any fee? | Without it, the venue can be withdrawn. | 01, 02 |
| Q3 | Who receives the money, and is that entity GST-registered? | If Infroid is registered, 5% GST applies to fees and must be on receipts. | 05, 12 |
| Q5 | Who leads sessions from 1 January: Aman, or a hired leader? | Moves break-even from 12 to 17 members at launch prices. | 03, 12 |
| Q6 | Insurance: has anyone asked for a public liability quote? | Required before the first session. | 09 |
