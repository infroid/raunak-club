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

**Physio first** means: the physio speaks to the person before their first session and may ask for a note from their own doctor. **[A]** Recommended rule: anyone with "doctor advised not to exercise" brings a doctor's note before playing.

## Step 2. Health declaration and consent form

One form, two sides of A4, signed by the member (and a family member if the member wants). Draft text below. Written by the team **[D]**; a lawyer's review is optional (₹8,000 is budgeted in the one-time costs if wanted later). Keep the signed paper in a locked file and a scan in the private register.

> ### Raunak Club: health declaration and consent
>
> **About you**
> Name · Age · Flat and tower · Mobile · Email (optional)
>
> **Emergency contacts** (two, please)
> 1. Name · Relationship · Mobile
> 2. Name · Relationship · Mobile
> Your family doctor: Name · Mobile
>
> **Your health.** Please tick any that apply to you. This helps us plan safe mornings. It does not stop you joining.
> ☐ Heart condition, stent or bypass ☐ Pacemaker ☐ High blood pressure ☐ Diabetes ☐ Asthma or COPD ☐ Osteoporosis (weak bones) ☐ Knee or hip replacement (which, when) ☐ Back or neck problem ☐ Dizziness or vertigo ☐ Epilepsy ☐ Eye surgery in the last 3 months ☐ A fall in the last 12 months ☐ Other: ______
> Medicines you take regularly (name only): ______
> Do you take a blood thinner? ☐ Yes ☐ No Insulin? ☐ Yes ☐ No
>
> **The six screening questions** (copied from the fitness check, answered again here, Yes / No).
>
> **Taking part**
> - I understand that Raunak Club sessions involve physical activity, including standing, balance and light strength games, and that any physical activity carries some risk of injury.
> - I will play at the level the physiotherapist confirms, and I may move to an easier level on any day.
> - I will stop and tell a staff member if I feel chest pain, dizziness, unusual breathlessness, pain, or unwell in any way.
> - I will tell the club if my health changes, for example a new diagnosis, an operation or a fall.
> - I confirm the information above is true to the best of my knowledge.
>
> **Photos** ☐ Yes, you may take photos and videos that show me, and use them on the club's WhatsApp group, website and pamphlets. ☐ Club WhatsApp group only. ☐ No photos of me, please.
>
> **Sharing my progress with family** ☐ Yes, you may share my 12-week test results with: Name · Mobile. ☐ No.
>
> **Your information.** Raunak Club ([legal entity name]) keeps the details on this form to run your sessions safely, contact you and your emergency contacts, and record attendance and test results. Only the organiser, the session leader and the physiotherapist can see your health details. We do not sell or share your information with anyone else. We keep it while you are a member and for one year after you leave, then delete it. You can ask to see, correct or delete your information, or withdraw this consent, by messaging [phone]. Withdrawing consent means we can no longer run sessions for you safely.
>
> Signature · Date · Signature of family member (optional)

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
