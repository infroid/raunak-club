# Programme design

**Goal:** mornings people come back to every day, that make them measurably stronger and steadier, with no injuries.

## 1. Why a member values it, even one who doesn't care for company

Many Indian elders will not pay for "socialising". They pay for something they can see and use. Every morning gives three kinds of value:

| Value | How the member sees it | Where it lives |
| --- | --- | --- |
| **Measured** | Four numbers on a card: start (2 Jan), 4 weeks (28 Jan), 12 weeks (late March). Plus their sit-to-stand count every Monday. | [03-numbers-protocol.md](03-numbers-protocol.md) |
| **Felt** | Each morning names an "everyday win": getting up from a sofa, the stairs when the lift is out, carrying the shopping. The leader says it aloud before the contest. | `win` on every day in `assets/plan.js` |
| **Useful** | A ten-minute gyan talk with one action to take home: scam calls, UPI safety, DigiLocker, medicine list, bathroom safety. | `activities/gyan.json` |

The social side (teams, stars, festivals) is what makes people turn up on a cold morning. It is the delivery, not the product.

## 2. One morning (90 minutes)

```
 0  Namaste and team draw      (10)  greeting, ribbons drawn level by level
10  Warm-up game               (10)  a different game each day
20  Daily Five                 ( 5)  the same five strength and balance moves, every day
25  Team contest               (20)  the day's main training, at 3 levels
45  Gupshup and rest           (15)  scores, water, conversation
60  Breathe and stretch        (15)  breathing and slow stretches
75  Gyan and brain game        (15)  one useful talk, one action, one brain game
90  Home
```

## 3. The weekly rhythm

Each weekday trains one thing, so strength and balance each come at least twice a week (the WHO advice for older adults), and hard leg days never come back to back.

| Day | Theme | Typical contests |
| --- | --- | --- |
| Monday | Strong legs | Chair-rise count, Slow motion, Stair master, Leg-day ladder |
| Tuesday | Steady balance | Statue, Tightrope walk, Crab walk, Tai chi mirror |
| Wednesday | Strong arms and back | Bottle beat, Patang pull, Wall-push relay, Shopping-bag relay |
| Thursday | Quick feet, sharp mind | Stapu steps, Colour call, Waiter's walk |
| Friday | Rhythm and stamina | Dandiya rounds, Dance-off, Housie moves |
| Saturday | Team games | Pithu tower, Cup-stack relay, Soft boccia, Fun Olympics |

Festivals (Lohri, Sankranti, Republic Day) and check days take over their weekday.

## 4. Getting a little harder each week

Three dials, turned slowly:

1. **Daily Five stage** (set per week in `assets/plan.js`): taste (trial), learn (weeks 1 and 2), build (week 3, two rounds), a little harder (week 4, harder versions), build (week 5, check week).
2. **The contest's harder option.** In week 4 the day sheet prints each level's "harder" line, for anyone who finished the full dose easily last time.
3. **Moving up a level, game by game.** Finish the full dose with good form at effort 5 out of 10 or less, two sessions running, then tell the leader. Moving down is allowed any day, without asking, and never costs a point.

Effort check: members should always be able to talk. Active about 5 to 6 out of 10, Steady 4 to 5, Gentle 3 to 4.

## 5. Variety rules (the build enforces them)

| Rule | Value | Why |
| --- | --- | --- |
| A contest comes back no sooner than | 10 mornings | Never feels repetitive (check days are the only exception) |
| A warm-up game comes back no sooner than | 5 mornings | |
| A cool-down comes back no sooner than | 3 mornings | Only 7 exist; breathing practice benefits from repetition |
| A brain game comes back no sooner than | 6 mornings | |
| A gyan topic | never repeats | Something new to take home every day |
| Two "Strong legs" mornings in a row | never | Legs need a day between hard sessions |
| Each full January week | 2+ strength and 2+ balance contests | WHO advice, on top of the Daily Five |

Break a rule and `node scripts/build.js` stops and names the date.

**The one deliberate repeat:** the Daily Five. Strength and balance only improve with regular practice of the same moves, so these stay while everything around them changes. Members can also do them at home on Sundays.

## 6. Planning a new month (for a partner club or for February)

1. Copy the last week's lines in `days` in `assets/plan.js` and change the dates. Mark Sundays as rest (no line).
2. Give each day its weekday theme. Put festivals on their dates.
3. Pick contests that match the theme, starting with ones not used last month. February should open with the four unused contests: Clock reach, Hips and shoulders, Lift and push, Station championship. Old favourites come back as rematches with the harder option.
4. Write the everyday win for each day in plain words.
5. Add new gyan topics to `activities/gyan.json` first; health topics need a safety check (a physiotherapist's tick once one is engaged).
6. Run `node scripts/build.js` and fix whatever it names.
7. Print the day sheets.

## 7. Evidence behind the choices

- WHO 2020 physical activity guidelines: strength on 2+ days and balance on 3+ days a week for older adults.
- Otago Exercise Programme: the source of the Daily Five moves (sit to stand, heel raises, balance holds, side steps).
- Sherrington et al., Cochrane review 2019: exercise programmes with balance and strength reduce falls in older people living at home.
- CDC STEADI and the Senior Fitness Test: the source of the four checks.

Full references in `activities/sources.json`.
