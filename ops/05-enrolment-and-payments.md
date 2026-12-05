# 05. Enrolment day and payments

Goal: on Tuesday 15 December, every interested resident leaves with a clear next step, and every rupee taken has a receipt and a clear refund rule.

## Prices (must match the website and both pamphlets)

| Monthly fee | Founding member (first 10 per batch) | Member | Tag |
| --- | --- | --- | --- |
| Launch offer: enrol by 31 December on a 6-month plan or longer | ₹2,000 | ₹2,500 | [D] (PR #10, pending merge) |
| Standard, month by month | ₹2,500 | ₹3,000 | [D] |

- Couples save ₹500 a month together **[D]**.
- Pause for up to a month, once a quarter, for travel or illness; the end date moves out by the pause **[D]**.
- Trial week 25 to 31 December is free for everyone **[D]**.
- Each batch has 20 seats; then a waiting list **[D]**.

### What people actually pay up front

| Plan | Calculation | Pay now |
| --- | --- | --- |
| Founding, launch, 6 months | ₹2,000 × 6 | ₹12,000 |
| Member, launch, 6 months | ₹2,500 × 6 | ₹15,000 |
| Couple, both founding, launch, 6 months | (₹2,000 × 2 − ₹500) × 6 = ₹3,500 × 6 | ₹21,000 |
| Couple, both members, launch, 6 months | (₹2,500 × 2 − ₹500) × 6 = ₹4,500 × 6 | ₹27,000 |
| Founding, monthly | ₹2,500 × 1 | ₹2,500 |
| Member, monthly | ₹3,000 × 1 | ₹3,000 |

**Founding seats** go in order of payment received, per batch. Write the seat number (F1 to F10) on the receipt.

## GST

- Gym, health club and fitness services: **5% GST since 22 September 2025 [V]** (checked 5 Dec).
- Registration is compulsory above **₹20 lakh** aggregate turnover a year for services **[V]**. "Aggregate" means everything billed under the same PAN, not only the club.
- One full batch: 20 × ₹3,000 × 12 = ₹7.2 lakh a year, below the threshold on its own.
- **[?] Q3:** if fees are collected by Infroid and Infroid is already GST-registered (or its other income pushes it past ₹20 lakh), GST applies to every fee.

**Recommendation:** treat all published prices as **inclusive of GST** (the site never says "+ GST", and changing prices now would break the pamphlets). If GST applies, the club's revenue falls by 4.76%:

| Fee paid | Taxable value (fee ÷ 1.05) | GST 5% |
| --- | --- | --- |
| ₹3,000 | ₹2,857.14 | ₹142.86 |
| ₹2,500 | ₹2,380.95 | ₹119.05 |
| ₹12,000 | ₹11,428.57 | ₹571.43 |
| ₹15,000 | ₹14,285.71 | ₹714.29 |

**[A]** SAC code 999723 (health club and fitness centre services); confirm with the accountant.

## Payment methods

| Method | Use | Notes |
| --- | --- | --- |
| UPI QR of a **current account in the club's business name** | Preferred | Keeps club money separate from personal money. **[A]** UPI payments to merchants carry no fee today; confirm with the bank. |
| Bank transfer (NEFT/IMPS) | Children paying from elsewhere | Share account details by WhatsApp from the club number only. |
| Cheque | Members who prefer it | Seat is confirmed when the cheque clears. |
| Cash | Accept, but discourage | Count in front of the member, receipt at once, deposit the same day. |

Never use a staff member's personal UPI. Never let staff collect fees.

## Receipt

Every payment gets a receipt, on paper or a PDF on WhatsApp, the same day.

> **Raunak Club** · [Legal entity name, address] · [GSTIN, if registered]
> Receipt no. **RC-SA-2612-001** (club code, year-month, running number)
> Date · Member name · Flat and tower · Batch (Early / Late, to be confirmed 31 Dec)
> Plan: [Launch 6-month / Monthly] · Rate: ₹___ a month · Period: 1 Jan 2027 to 30 Jun 2027
> Founding seat: F__ (if any)
> Amount: ₹___ [Taxable value ₹___ + GST 5% ₹___, if registered] · Paid by: UPI / transfer / cheque / cash · Ref: ___
> Subject to the fitness assessment confirming a level. Refund terms on the back.
> Received by: ________

## Refund rules [D]

Decided 5 December. Print them on the back of the receipt and the consent form.

| Situation | Rule |
| --- | --- |
| Not ready to join after the fitness assessment | **Full refund within 7 days** |
| 6-month plan, member moves away or a doctor advises stopping | Refund of unused whole months, at the rate paid |
| 6-month plan, any other reason | No refund. The member may pause (up to a month a quarter) |
| Monthly plan | No refund. Stop any time before the next month |
| The club cancels more than 3 sessions in a month | Extra days added at the end of the plan |

## Enrolment day run sheet: Tuesday 15 December

**[?]** Venue and hours not yet fixed (launch audit, 5 Dec). Proposed: clubhouse open day, **10:00 to 13:00 and 17:00 to 19:00**, so working sons and daughters can come in the evening **[A]**. No pressure to pay on the day: launch prices stay open until 31 December.

### Stations

```mermaid
flowchart LR
  W[1. Welcome<br/>what the club is,<br/>pamphlet] --> F[2. Fitness check<br/>help with the form]
  F --> C[3. Consent form<br/>and emergency contacts]
  C --> P[4. Placement check<br/>10 min, physio or leader]
  C --> M[5. Payment<br/>and receipt]
  P --> M
  M --> T[6. Trial week seat<br/>and WhatsApp group]
  W -.just curious.-> T
```

| Station | Who | Kit |
| --- | --- | --- |
| 1. Welcome | Aman | Banner, standee, pamphlets (A4 and A5), the morning dial on a board, sample props on a table (bands, balls, bottle) |
| 2. Fitness check | Female assistant | Printed checks, clipboards, pens, a phone open at `assessment.html` |
| 3. Consent form | Female assistant | 60 forms, a box file, stapler |
| 4. Placement check | Physio if on site, else leader; + male assistant | Two sturdy chairs against a wall, stopwatch, masking tape, level cards |
| 5. Payment | Aman only | Printed UPI QR, receipt book or phone with PDF receipts, cash box, register |
| 6. Trial week | Male assistant | Seat list per batch per day, WhatsApp group QR |

### Timeline

| Time | What |
| --- | --- |
| 9:00 | Setup (venue checklist in [02](02-venue-setup.md)), test the QR with ₹1 |
| 9:45 | Team huddle: today's prices, the refund rule, "never promise a level" |
| 10:00 | Doors open |
| 11:30 | Five-minute demo: a warm-up game with volunteers (Gentle and Active side by side) |
| 13:00 | Morning close; count payments vs receipts; update the register |
| 17:00 | Evening session; repeat the 18:00 demo for families |
| 19:00 | Close; reconcile; WhatsApp thank-you to everyone who came, with the trial week dates |

### What to say (and not say)

- **Say:** "Every game comes in three levels, so you play with everyone at your own pace." "Try the free week from 25 December; the launch price stays open until 31 December." "We confirm your level in person when you join."
- **Don't say:** anything about medical staff, CPR, first aid, health kits or hospitals. Don't promise results ("you'll be off your knee tablets"). Don't promise a batch time before 31 December.
- **If asked "is it safe for me?":** "Let's do the fitness check together, and we will confirm the right level for you in person."
- **If someone is not eligible:** "Not yet, and that's fine. Let's check again in a few weeks." No payment.

### End-of-day reconciliation

1. Receipts issued = payments in the bank + cash in the box. Any gap is found the same night.
2. Register updated: name, plan, amount, receipt no., founding seat, form received (Y/N), level (and "physio confirmed" Y/N).
3. Count per batch: founding seats left, total paid. Send Aman's summary to the project.
