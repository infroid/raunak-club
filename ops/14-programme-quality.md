# 14. Activity programme quality: approval, variety, progress

Goal: every morning is engaging, safe at all three levels, effective for strength and balance, and never feels repetitive.

## Where the programme lives

- Activities: one file each in `activities/contests`, `activities/warmups`, `activities/cooldowns` (34 contests, 12 warm-ups and 7 cool-downs as of 5 Dec). Each has Active, Steady and Gentle versions, kit, scoring, cues and safety notes.
- Calendar: `assets/plan.js` (trial week and January), shown on `calendar.html`.
- After any edit: `node scripts/build.js` (checks every file; CI runs the same check on each pull request).

## How an activity is approved

Until a physiotherapist is on board, the team (Aman, with Claude's review) approves activities against the checklist below. **[D]** When a physiotherapist joins (possibly from 15 December, a few times a week), they review the activities in use that month first, then the rest.

```mermaid
flowchart LR
  A[New or changed<br/>activity file] --> B[Checklist below:<br/>all 10 yes?]
  B -- no --> A
  B -- yes --> C[Try it with staff<br/>at all 3 levels]
  C --> D[Use it in a session;<br/>leader notes problems]
  D --> E[Physio review<br/>when available]
```

### The 10-point checklist

1. Has a clear goal: strength, balance, mobility, breathing or thinking-while-moving.
2. All three levels exist, and Gentle can be done seated or with both hands on a chair.
3. Each level earns the same points.
4. Points reward control and personal bests, never speed alone.
5. No getting down to or up from the floor, except where marked Active-only.
6. No jumping, running, sudden turns, heavy lifting, or holding the breath while straining.
7. No deep forward bends or twisting under load (osteoporosis), no head below the heart (BP).
8. A chair or wall is within reach for every standing balance move.
9. Kit is safe: soft balls, light bands, bottles of water as weights.
10. The safety note says when to stop and what to watch.

Rejected before, so don't re-propose without a new reason: kho-kho, kabaddi, tug of war, musical chairs, gilli-danda, marbles, hopping hopscotch, pickleball, walking football (indoors), console or VR exergames, balance boards, society treasure hunt.

## Variety rules (so it never feels repetitive)

1. The same **team contest** is not repeated within **10 sessions**.
2. The same warm-up or cool-down is not repeated within **5 sessions**.
3. Each week covers **legs, balance and arms** at least once each; at least one music or Indian-games morning.
4. One new game is introduced per week at most, taught slowly; favourites return as "rematches".
5. Each month has one celebration morning (festival, mela, results day).
6. Gyan topics rotate: health, phone skills, safety at home, members' own talks.

**[A]** The January plan in `assets/plan.js` should be checked against these rules before 1 January.

## Effective: making sure it works on the body

- Strength and balance work on **at least 4 of 6 mornings a week**, as the falls research behind the programme recommends regular balance plus strength training **[V]** (Cochrane review cited on the business-model page).
- Progress by the level rule: up one level only after two sessions with full dose, good form, effort 5 or less.
- Retests at weeks 1, 5 and 12 ([08](08-attendance-and-progress.md)) show whether it is working. If the group's chair-stand average hasn't improved by week 5, add one more legs-focused contest per week.

## Monthly programme review (last Saturday of each month)

Leader and Aman, 30 minutes: attendance by day (which games drew people in?), member feedback, incident and near-miss log, test results. Decide what to drop, keep and add for the next month, then update `assets/plan.js`.
