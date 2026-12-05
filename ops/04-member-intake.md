# 04. Member intake: fitness check, physiotherapist placement, consent

Goal: every member plays at a safe level from day one, has given informed consent, and has emergency contacts on file. **No form, no level, no play.**

## The intake flow

```mermaid
flowchart TD
  A[Enquiry: WhatsApp, pamphlet,<br/>neighbour, website] --> B[Fitness check<br/>online or on paper]
  B --> C{Screening answers}
  C -- any 'not eligible' answer --> X[Kind 'not yet' message.<br/>Invite to retake in a few weeks.<br/>No payment taken]
  C -- 'physio first' answer --> P[Physio talks to them<br/>before any play. May ask<br/>for a doctor's note]
  C -- all clear --> D[Health declaration and<br/>consent form, signed]
  P --> D
  D --> E[Payment, if enrolling<br/>subject to physio placement]
  D --> F[Physio placement:<br/>10 minutes in person]
  E --> F
  F --> G{Physio's decision}
  G -- Active / Steady / Gentle --> H[Level card issued.<br/>Register updated]
  G -- Not yet --> R[Full refund within 7 days.<br/>Kind 'not yet' message]
  H --> I[Starting tests in week 1<br/>see section 08]
```

## Step 1. The fitness check (self-assessment)

- **Online:** `assessment.html` on the website **[V]**. It asks six screening questions, two tests (30-second chair stand, 4-stage balance) and three everyday questions, then suggests a level. The rules and points live in `activities/assessment.json`.
- **On paper:** print the same questions for people who don't use the site. Staff help them fill it in on enrolment day, but the **tests are done at home with family, or in front of the physio, never alone on a crowded day**.
- **Screening outcomes [V]** (from `assessment.json`):

| Answer "yes" to | Outcome |
| --- | --- |
| Chest pain, pressure or tightness on walking or stairs | Not eligible now |
| Fainted or blacked out in the last six months | Not eligible now |
| Needs another person to stand up from a chair | Not eligible now |
| Operation, fracture or hospital stay in the last three months | Physio first |
| Doctor says BP or blood sugar not under control | Physio first |
| Doctor advised not to exercise | Physio first |

**Physio first** means: the person does not play until the physiotherapist has seen them, **or** they bring a written note from their own doctor saying they may take part in light exercise **[D]**. The leader does not clear this group alone.

## Step 2. Health declaration and consent form

**The printable form:** `operations/raunak-club-enrolment-form.pdf` in the project files (two pages; source in `operations/form-source/`). That file is the single source; don't keep a second copy of the text. **[D]** Written by the team; a lawyer's review is optional.

What it must contain (check after any edit):

- Name, age, flat and tower, mobile; **two emergency contacts**; family doctor
- Health ticks (heart, BP, diabetes, joint replacement, osteoporosis, dizziness, recent falls or operations) and regular medicines, including blood thinners and insulin
- The six screening questions from the fitness check
- Taking part: activity carries some risk; play at the confirmed level; move easier any day; stop and tell staff if unwell; report health changes
- Photo consent (all uses / club WhatsApp only / none) and consent to share 12-week results with a named family member
- The data notice (below) and the refund rule ([05](05-enrolment-and-payments.md))
- Signatures; receipts are issued in Infroid's name **[A]**

**Why the information paragraph.** India's Digital Personal Data Protection Act, 2023 and its Rules (notified November 2025) require a plain notice, purpose-limited use, safeguards and a way to withdraw consent. **[V]** The core obligations apply 18 months after notification (about May 2027) per India Briefing's summary. We follow them from day one because health details are sensitive and it builds trust with families.

## Step 3. In-person placement check (10 minutes per person)

**Who does it [D]:** the physiotherapist when on site (possibly on 15 December, later a few times a week). Otherwise the trained leader does the same check, and the physiotherapist confirms the level at their next visit. Until then the member plays at the leader's level, or one easier if in doubt.

Schedule: enrolment day (15 Dec) and trial-week mornings, in a quiet corner of the hall.

| Minute | The checker... |
| --- | --- |
| 0–2 | Reads the form, asks about each ticked condition and recent falls. |
| 2–5 | Watches a 30-second chair stand (arms crossed if able) and a sit-to-stand without hands. |
| 5–8 | 4-stage balance test beside a wall or with an assistant (feet together, semi-tandem, tandem, one leg; 10 seconds each). |
| 8–9 | Short walk across the hall and back; notes gait, stick or walker. |
| 9–10 | Decides a level **per focus** where useful (for example Active arms, Steady balance), writes the level card, explains it kindly. |

**Placement guide [D]** (the physiotherapist has the final word when available; in doubt, choose the easier level):

| Level | Chair stand, 30 s | Balance held 10 s | Walking |
| --- | --- | --- | --- |
| Active | 12 or more, arms crossed | Tandem (heel to toe) or one leg | Brisk, no aid |
| Steady | 8 to 11, or needs hands | Semi-tandem | Unaided, slower |
| Gentle | Under 8, or needs armrests | Feet together only | Stick or walker |
| Not yet | Cannot stand from a chair alone | Cannot stand unsupported | Needs another person |

The site's rule: people found unfit after assessment cannot join for now **[D]**. Say it kindly: "Not yet, and that's fine." Offer a re-check in four to six weeks, and refund in full if they paid.

## Step 4. The level card

A small laminated card per member (name, batch, level per focus, date, physio initials). Members keep it; staff check it on day one. A copy of the level goes in the register.

## Rules after intake

- A member can move **down** a level on any day, no questions asked **[D]**.
- A member moves **up** only by the rule in `activities/levels.json`: full dose, good form, effort 5 or less, two sessions running, and the leader agrees **[D]**. A move from Gentle to Steady also needs the physio's nod at their next visit **[A]**.
- After any fall, illness, hospital stay or operation: back to Gentle (or physio first) until the physio re-checks.
