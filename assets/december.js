/* Raunaq Club — the plan for December 2026.
   Every game has two versions:
     active = "physically fit": walks unaided, stands comfortably for ten minutes
     gentle = "physically unfit": uses a stick or walker, tires quickly, or has been told to go slow
   The strength and balance moves follow the Otago Exercise Programme, a trial-tested
   falls-prevention routine for older adults. A physiotherapist should confirm each
   member's group and review this plan before use. */

const PLAN = {
  month: "December 2026",
  start: "10:00",
  end: "11:30",

  weeks: {
    1: { name: "Learn the moves", note: "Free trial week. We go slowly, teach every move, and record your starting numbers." },
    2: { name: "Build the habit", note: "The same moves, one more set. Legs, balance and arms each get a day." },
    3: { name: "A little harder", note: "Slower lowering, narrower stance, and thinking while moving." },
    4: { name: "Show your progress", note: "We repeat the week-one tests, celebrate Christmas and hold the Fun Olympics final." },
    5: { name: "Into the new year", note: "Favourites, everyday strength, and your goals for January." },
  },

  warmups: {
    nameMove: { name: "Name and a move", active: "Standing in a circle: say your name and add a move. Everyone copies every move so far.", gentle: "The same from your chair, using arms, shoulders and feet." },
    march: { name: "Musical march", active: "March on the spot to an old Hindi song, knees high, arms swinging. Freeze when the music stops.", gentle: "March seated, lifting knees in turn and swinging your arms. Freeze when the music stops." },
    parcel: { name: "Pass the parcel", active: "Seated circle. When the music stops, the holder stands and leads five big arm circles.", gentle: "Seated circle. When the music stops, the holder leads five slow shoulder rolls." },
    joints: { name: "Head-to-toe joint roll", active: "Standing with a hand on your chair: neck turns, shoulder rolls, wrist circles, hip circles, ankle circles.", gentle: "Seated: neck turns, shoulder rolls, wrist circles, knee lifts, ankle circles." },
    keepUp: { name: "Keep it up", active: "In pairs, standing: keep one balloon in the air for a count of thirty.", gentle: "In pairs, seated facing each other: keep one balloon in the air for a count of thirty." },
    mirror: { name: "Mirror me", active: "In pairs, standing: one leads slow reaches and bends, the other mirrors. Swap after two minutes.", gentle: "In pairs, seated: one leads slow arm and shoulder moves, the other mirrors. Swap after two minutes." },
    clap: { name: "Clap on threes", active: "March on the spot and count round the circle. Clap instead of saying any multiple of three.", gentle: "Tap your feet seated and count round the circle. Clap instead of saying any multiple of three." },
    dupatta: { name: "Dupatta waves", active: "Standing: wave a scarf in big circles, figures of eight and overhead rainbows, changing hands.", gentle: "Seated: wave a scarf in circles and figures of eight, changing hands." },
  },

  cooldowns: {
    anulom: { name: "Anulom vilom", how: "Alternate-nostril breathing for three minutes, then seated stretches for neck, shoulders and calves." },
    bhramari: { name: "Humming-bee breath", how: "Five slow rounds of bhramari with eyes closed, then seated stretches for the back and hamstrings." },
    laughter: { name: "Laughter yoga", how: "Three minutes of guided laughter, then deep belly breaths and a shoulder and chest stretch." },
    candle: { name: "Smell the rose, blow the candle", how: "Breathe in for two counts through the nose, out for four through pursed lips, ten times. Then ankle and wrist stretches." },
    stretch: { name: "Long seated stretch", how: "Eight slow stretches from neck to ankles, each held for twenty seconds, with quiet music." },
    relax: { name: "Guided relaxation", how: "Five minutes seated with eyes closed, relaxing the body from toes to forehead, then three deep breaths." },
  },

  games: {
    chairRise: {
      name: "Chair-rise count", goal: "Thigh strength for stairs, low sofas and getting out of a car. This is also your starting test.", kit: "Sturdy chair without wheels, against a wall",
      active: { art: "sitToStand", title: "Arms crossed", steps: ["Sit in the middle of the chair, feet flat and hip-width apart, arms crossed on your chest.", "Lean forward until your nose is over your toes, then stand up fully.", "Sit back down with control. Don’t drop.", "Count how many full stands you manage in 30 seconds. Your partner writes it on your card."], dose: "Two rounds of 30 seconds, with two minutes’ rest between." },
      gentle: { art: "sitToStandHands", title: "Hands on thighs", steps: ["Shuffle forward on the seat and place your feet flat, slightly behind your knees.", "Put your hands on your thighs or the seat, lean forward and push up to standing.", "If standing is too much today, lift your bottom two inches, hold for two counts and sit.", "Your assistant stands beside you and counts. We write down how many you did."], dose: "Two sets of five, with a minute’s rest between." },
      watch: "Stop if you feel dizzy on standing. Sit, breathe, and tell an assistant.",
    },
    bottleLift: {
      name: "Water-bottle weights", goal: "Arm and shoulder strength for lifting a pressure cooker or a shopping bag.", kit: "Two 500 ml bottles each (1 litre for the strong)",
      active: { art: "bottleStand", title: "Standing curl and press", steps: ["Stand with feet apart and a bottle in each hand, palms forward.", "Curl both bottles to your shoulders, then lower slowly.", "After ten curls, press both bottles overhead ten times.", "Keep breathing: out as you lift, in as you lower."], dose: "Two sets of ten curls and ten presses, to the beat of a song." },
      gentle: { art: "bottleSeat", title: "Seated curl and raise", steps: ["Sit tall, away from the chair back, one bottle in each hand (or none).", "Curl one arm at a time to your shoulder and lower slowly.", "Then raise both arms forward to shoulder height and lower.", "Rest your hands on your lap between sets."], dose: "Two sets of eight curls each arm and eight raises." },
      watch: "Shoulder pain means stay below shoulder height. Never hold your breath.",
    },
    statue: {
      name: "Statue", goal: "Standing balance, the skill that stops a stumble becoming a fall. This is your balance test.", kit: "Chair for support, stopwatch",
      active: { art: "oneLeg", title: "One-leg stand", steps: ["Stand beside your chair with fingertips resting on its back.", "Lift one foot a few inches and hold still like a statue.", "Aim for ten seconds. Your partner times you.", "Change legs. If it is easy, hover your hand just above the chair."], dose: "Three holds on each leg. We record your best time." },
      gentle: { art: "twoHandHold", title: "Feet-together stand", steps: ["Stand facing the chair back with both hands on it.", "Bring your feet together and stand tall for ten seconds.", "Next, slide one foot half a step forward and hold for ten seconds.", "Change the front foot. An assistant stays beside you."], dose: "Three holds in each position." },
      watch: "Always have the chair within reach. Never practise this alone at home without a counter or rail to hold.",
    },
    circuit1: {
      name: "Three-station circuit", goal: "A first taste of everything: legs, calves and arms.", kit: "Chairs, a clear wall, a whistle",
      active: { art: "heelRaise", title: "Standing stations", steps: ["Station one: sit-to-stand for one minute at your own pace.", "Station two: heel raises holding the chair, for one minute.", "Station three: wall push-ups for one minute.", "Walk to the next station on the whistle. One minute’s rest between."], dose: "Two rounds of all three stations." },
      gentle: { art: "seatedMarch", title: "Seated stations", steps: ["Station one: seated marching, lifting each knee in turn, for one minute.", "Station two: straighten one knee, hold for three counts, lower. Alternate for one minute.", "Station three: seated punches forward, slow and long, for one minute.", "Stay in your chair. The assistants change the music for each station."], dose: "Two rounds, with a minute’s rest after each station." },
      watch: "You should be able to talk the whole time. If you can’t, slow down.",
    },
    balloon: {
      name: "Balloon volleyball", goal: "Reaching, reaction time and a great deal of laughter.", kit: "Balloons, a ribbon tied between two chairs as the net",
      active: { art: "balloonStand", title: "Standing team", steps: ["Two teams stand either side of the ribbon, each player an arm’s length apart.", "Keep your feet wide and one hand free to touch a chair if you need it.", "Tap the balloon over the net. It may be hit three times on each side.", "A point is scored when it touches the floor."], dose: "Three games of four minutes." },
      gentle: { art: "balloonSeat", title: "Seated team", steps: ["Two rows of chairs face each other across the ribbon.", "Stay seated and tap the balloon over with either hand.", "Feet may be used too: a foot tap earns a bonus point.", "Assistants return any balloon that drifts away."], dose: "Three games of four minutes." },
      watch: "Don’t lunge or step backwards for the balloon. Let it go.",
    },
    tipToe: {
      name: "Tip-toe wave", goal: "Strong calves and ankles for steadier walking and climbing kerbs.", kit: "Chair for support",
      active: { art: "heelRaise", title: "Standing heel and toe raises", steps: ["Stand behind your chair, hands resting on its back, feet hip-width apart.", "Rise onto your toes for two counts, lower for two counts.", "Then rock back and lift your toes, keeping your hips still.", "We send it round the circle like a stadium wave."], dose: "Two sets of ten heel raises and ten toe raises." },
      gentle: { art: "seatedHeel", title: "Seated heel and toe lifts", steps: ["Sit tall with feet flat.", "Lift both heels as high as you can, hold for two counts, lower.", "Then lift your toes, keeping heels down.", "For more work, press your hands down on your knees as you lift."], dose: "Two sets of fifteen heel lifts and fifteen toe lifts." },
      watch: "Cramp in the calf: stop, sit and stretch the foot towards you.",
    },
    tightrope: {
      name: "Tightrope walk", goal: "Walking balance for narrow spaces, crowds and uneven paths.", kit: "A taped line beside a row of chairs",
      active: { art: "tandemWalk", title: "Heel-to-toe walk", steps: ["Stand at the start of the line with the row of chairs at your side.", "Place one foot directly in front of the other, heel touching toe.", "Walk ten steps looking ahead, hand hovering over the chairs.", "Turn slowly and walk back."], dose: "Three lengths, with a rest between." },
      gentle: { art: "tandemHold", title: "Heel-to-toe stand", steps: ["Stand facing the chair back with both hands on it.", "Place one foot directly in front of the other and hold for ten seconds.", "Change the front foot.", "Then stand feet apart and rock your weight slowly from side to side, ten times."], dose: "Three holds each side, and two sets of rocking." },
      watch: "Look ahead, not at your feet. An assistant walks beside anyone who wobbles.",
    },
    wallPush: {
      name: "Wall push-up relay", goal: "Chest and arm strength for pushing doors and getting up from bed.", kit: "A clear wall, light resistance bands",
      active: { art: "wallPush", title: "Wall push-ups", steps: ["Stand at arm’s length from the wall, hands flat at shoulder height.", "Bend your elbows and bring your nose towards the wall, body straight.", "Push back until your arms are straight.", "Teams take turns: ten push-ups, then tag the next player."], dose: "Two sets of ten." },
      gentle: { art: "bandRowSeat", title: "Row the boat", steps: ["Sit tall with legs stretched a little forward and a band looped round your feet.", "Hold an end in each hand, arms straight.", "Pull your elbows back and squeeze your shoulder blades together.", "Return slowly. With no band, do the same movement with fists closed."], dose: "Two sets of ten." },
      watch: "Wrists hurt on the wall? Make fists or switch to the band.",
    },
    crabWalk: {
      name: "Crab walk", goal: "Sideways and backward steps, the directions in which most falls happen.", kit: "A row of chairs as a rail",
      active: { art: "sideStep", title: "Sideways and backwards", steps: ["Stand facing the row of chairs, knees soft.", "Take ten steps to the right, then ten to the left, without crossing your feet.", "Then walk backwards for ten small steps with an assistant behind you.", "Keep your toes pointing forward throughout."], dose: "Three rounds." },
      gentle: { art: "sideStepChair", title: "Side taps at the chair", steps: ["Stand holding the chair back with both hands.", "Step one foot out to the side, then bring it back.", "Ten times each side.", "If standing is tiring, do the same side taps seated."], dose: "Two sets of ten each side." },
      watch: "Small steps only. Never walk backwards without someone behind you.",
    },
    circuit2: {
      name: "Hips-and-shoulders circuit", goal: "Hip strength for a steady walk and upper-back strength for posture.", kit: "Chairs, resistance bands",
      active: { art: "miniSquat", title: "Standing stations", steps: ["Station one: small knee bends holding the chair, as if about to sit.", "Station two: lift one leg out to the side and lower, holding the chair.", "Station three: pull a band apart at chest height.", "One minute at each, moving on the whistle."], dose: "Two rounds." },
      gentle: { art: "kneeExt", title: "Seated stations", steps: ["Station one: straighten one knee and hold for five counts.", "Station two: band round your knees, press them apart and hold for three counts.", "Station three: pull a band apart at chest height.", "One minute at each, staying in your chair."], dose: "Two rounds." },
      watch: "In the knee bend, your knees stay behind your toes and nothing should hurt.",
    },
    targetToss: {
      name: "Target toss", goal: "Aim, trunk control and shifting weight without losing balance.", kit: "Bean bags, three buckets at 2, 3 and 4 metres",
      active: { art: "tossStand", title: "Standing throw", steps: ["Stand behind the line with one foot a step ahead of the other.", "Throw underarm, letting your weight move onto the front foot.", "The near bucket scores one, the middle two, the far three.", "Swap your front foot after every three throws."], dose: "Three turns of six throws each." },
      gentle: { art: "tossSeat", title: "Seated throw", steps: ["Sit at the front edge of your chair, feet flat and apart.", "Lean forward a little and throw underarm.", "Use each hand in turn.", "The scoring is the same, with your chair a metre closer."], dose: "Three turns of six throws each." },
      watch: "Assistants collect the bean bags. Nobody bends to the floor.",
    },
    slowLift: {
      name: "Slow-motion sit", goal: "Lowering yourself with control, which protects knees and prevents ‘plopping’ falls.", kit: "Sturdy chair, one bottle",
      active: { art: "sitToStand", title: "Four-count lowering", steps: ["Hold one bottle against your chest with both hands.", "Stand up at normal speed.", "Sit down slowly over four counts, touching the seat lightly.", "Stand again without resting."], dose: "Two sets of eight." },
      gentle: { art: "kneeExt", title: "Five-count knee hold", steps: ["Sit tall, holding the sides of the seat.", "Straighten one knee until the leg is level.", "Hold for five counts with your toes pulled towards you.", "Lower slowly. If you can stand with hands, add five slow sit-downs."], dose: "Two sets of eight on each leg." },
      watch: "Knee pain going down: don’t go as low, or switch to the seated version.",
    },
    taiChi: {
      name: "Tai chi morning", goal: "Slow weight-shifting, shown in trials to reduce falls.", kit: "Quiet music",
      active: { art: "taiChiStand", title: "Cloud hands, standing", steps: ["Stand with feet wider than your hips and knees soft.", "Shift your weight slowly to the right as your hands float across to the right.", "Shift left as your hands float back.", "Follow the leader. Breathe out with every shift."], dose: "Two rounds of five minutes." },
      gentle: { art: "taiChiSeat", title: "Cloud hands, seated", steps: ["Sit tall, away from the chair back, feet flat and apart.", "Let your hands float to the right as you turn your chest to the right.", "Float back to the left.", "Add a gentle foot tap on each side when you feel ready."], dose: "Two rounds of five minutes." },
      watch: "Keep the knees soft, never locked, and move only as far as feels steady.",
    },
    bandDay: {
      name: "Band day", goal: "Upper-back and arm strength for posture, reaching and carrying.", kit: "Resistance bands, light and medium",
      active: { art: "bandPullStand", title: "Standing band set", steps: ["Pull-apart: hold the band at chest height and pull your hands wide. Ten times.", "Row: partner holds the middle, you pull both ends to your ribs. Ten times.", "Curl: stand on the band and curl both hands to your shoulders. Ten times.", "Swap with your partner."], dose: "Two rounds of all three." },
      gentle: { art: "bandPullSeat", title: "Seated band set", steps: ["Pull-apart: hold a light band at chest height and pull your hands wide. Eight times.", "Row: loop the band round your feet and pull back to your ribs. Eight times.", "Curl: sit on the band and curl one hand at a time. Eight times.", "Rest between each."], dose: "Two rounds of all three." },
      watch: "Check the band for nicks before you start. Keep it away from your face.",
    },
    coneWeave: {
      name: "Waiter’s walk", goal: "Walking while doing something else, the way real life works.", kit: "Two cones, a tray, a soft ball",
      active: { art: "trayWalk", title: "Figure of eight with a tray", steps: ["Carry a tray with a ball on it in both hands.", "Walk a figure of eight round the two cones.", "On the second lap, name a fruit with every step.", "Hand the tray to the next player."], dose: "Four laps each." },
      gentle: { art: "footCircle", title: "Foot alphabet", steps: ["Sit tall and straighten one knee a little.", "Write the letters A to J in the air with your foot.", "Say a name beginning with each letter as you draw it.", "Change legs. If you walk with a stick, add two supported walks between chairs."], dose: "Two rounds on each leg." },
      watch: "If the ball rolls off, leave it. An assistant picks it up.",
    },
    circuit3: {
      name: "Four-station circuit", goal: "Everything from three weeks, put together.", kit: "Chairs, wall, taped line, bands",
      active: { art: "sideStep", title: "Standing stations", steps: ["Station one: sit-to-stand.", "Station two: heel-to-toe stand, hand hovering over the chair.", "Station three: wall push-ups.", "Station four: side steps along the chair row. One minute at each."], dose: "Two rounds of all four." },
      gentle: { art: "seatedMarch", title: "Seated and supported stations", steps: ["Station one: seated marching.", "Station two: seated heel and toe lifts.", "Station three: seated band row.", "Station four: stand holding the chair, feet together, for as long as is comfortable."], dose: "Two rounds of all four." },
      watch: "Take the rest minute. It is part of the exercise.",
    },
    relay: {
      name: "Pass-it-on relay", goal: "Shoulder reach and trunk rotation, with team spirit.", kit: "Two soft balls",
      active: { art: "relayStand", title: "Standing line", steps: ["Teams stand in a line, an arm’s length apart, feet wide.", "Pass the ball backwards overhead to the person behind.", "On the next round, turn at the waist and pass it to the side.", "The last player walks to the front and it starts again."], dose: "Three races." },
      gentle: { art: "relaySeat", title: "Seated line", steps: ["Teams sit in a row of chairs, one behind another.", "Pass the ball overhead to the person behind.", "On the next round, turn at the waist and pass it to the side.", "An assistant carries the ball back to the front."], dose: "Three races." },
      watch: "No bending down and no twisting fast. Slow hands win this race.",
    },
    stepUp: {
      name: "Stair master", goal: "Climbing stairs with confidence.", kit: "The bottom stair with a handrail, or a low step beside a rail",
      active: { art: "stepUp", title: "Step-ups", steps: ["Hold the rail and face the step.", "Step up with the right foot, then bring the left up beside it.", "Step down with the right, then the left.", "After ten, lead with the left foot."], dose: "Two sets of ten on each leg." },
      gentle: { art: "seatedMarch", title: "High-knee march", steps: ["Sit tall, holding the sides of the seat.", "Lift one knee as high as is comfortable, lower, then the other.", "March for thirty seconds, rest for thirty.", "If you are steady standing, hold the rail and tap one foot onto the step instead."], dose: "Three rounds of thirty seconds." },
      watch: "One person on the step at a time, with an assistant beside it.",
    },
    clockReach: {
      name: "Clock reach", goal: "Balance while reaching, for stepping round obstacles.", kit: "Chair for support, a chalk clock on the floor",
      active: { art: "clockStand", title: "Standing clock", steps: ["Stand in the middle of the clock with one hand on your chair.", "Stand on your left leg and tap your right toes at 12 o’clock, then back to centre.", "Tap at 3 o’clock, then at 6 o’clock.", "Change legs and tap at 12, 9 and 6."], dose: "Five rounds on each leg." },
      gentle: { art: "clockSeat", title: "Seated clock", steps: ["Sit at the front of your chair with the clock under your feet.", "Reach your right foot to tap 12 o’clock, then back.", "Tap 3 o’clock, then as far round as is comfortable.", "Change feet and tap 12 and 9."], dose: "Five rounds with each foot." },
      watch: "Tap lightly. No weight goes onto the reaching foot.",
    },
    liftPush: {
      name: "Lift and push", goal: "Arm strength in combination, for lifting something onto a shelf.", kit: "Two bottles each, a clear wall",
      active: { art: "pressStand", title: "Curl, press, push", steps: ["Ten curl-and-press: curl the bottles to your shoulders, then press overhead.", "Put the bottles down on a chair.", "Eight wall push-ups.", "Rest for a minute and repeat."], dose: "Three rounds." },
      gentle: { art: "pressSeat", title: "Seated curl, lift, squeeze", steps: ["Eight seated curls with light bottles.", "Eight lifts to forehead height, or overhead if your shoulders allow.", "Press your palms together in front of your chest for five counts, five times.", "Rest for a minute and repeat."], dose: "Two rounds." },
      watch: "Shoulder pain: stay below shoulder height.",
    },
    results: {
      name: "Results day", goal: "The week-one tests again. See what four weeks have done.", kit: "Your week-one card, stopwatch",
      active: { art: "sitToStand", title: "Chair-rise count and one-leg stand", steps: ["Warm up with five easy stands.", "Chair-rise count: as many full stands as you can in 30 seconds, arms crossed.", "One-leg stand: your best time on each leg, up to 30 seconds.", "Write both numbers next to your 1 December numbers."], dose: "One timed attempt at each, after a practice." },
      gentle: { art: "sitToStandHands", title: "Assisted rises and feet-together stand", steps: ["Warm up with seated marching.", "Count your assisted stands, or half-rises, in two sets of five. Could you do more?", "Feet-together stand: how long before you need the chair? Up to 30 seconds.", "Write both numbers next to your starting numbers."], dose: "One attempt at each, with an assistant beside you." },
      watch: "This is not a competition with your neighbour. Beat your own number only.",
    },
    dance: {
      name: "Christmas morning dance", goal: "Twenty minutes of dancing is the best-disguised exercise there is.", kit: "Speaker, festive songs, cake for the break",
      active: { art: "danceStand", title: "Four-move routine", steps: ["Step-touch: step to the side, bring the other foot to meet it. Eight counts.", "Side-together-side to the right, clap, then to the left.", "Reach each arm up in turn for eight counts.", "Quarter turn and repeat, facing a new wall."], dose: "Three songs, with water between each." },
      gentle: { art: "danceSeat", title: "Chair dance", steps: ["Toe taps to the beat for eight counts.", "Knee lifts in turn for eight counts.", "Reach each arm up in turn for eight counts.", "Clap, shoulder shimmy, and start again."], dose: "Three songs, with water between each." },
      watch: "Quarter turns only. No spinning, and no dancing backwards.",
    },
    olympics: {
      name: "Fun Olympics final", goal: "Three favourite games, team scores and medals. Families are invited.", kit: "Balloons, bean bags and buckets, soft balls, medals",
      active: { art: "balloonStand", title: "Standing events", steps: ["Event one: balloon volleyball, standing.", "Event two: target toss from the standing line.", "Event three: pass-it-on relay, standing line.", "Each team must field every member at least once."], dose: "Ten minutes for each event." },
      gentle: { art: "balloonSeat", title: "Seated events", steps: ["Event one: balloon volleyball, seated.", "Event two: target toss from a chair, a metre closer.", "Event three: pass-it-on relay, seated row.", "Seated points count exactly the same as standing points."], dose: "Ten minutes for each event." },
      watch: "Excitement makes people forget their limits. Assistants call time-outs freely.",
    },
    ladder: {
      name: "Leg-day ladder", goal: "The month’s three leg moves, back to back.", kit: "Chair",
      active: { art: "miniSquat", title: "Standing ladder", steps: ["Five sit-to-stands.", "Ten heel raises holding the chair.", "Ten small knee bends holding the chair.", "Rest for a minute. That is one rung."], dose: "Three rungs." },
      gentle: { art: "seatedHeel", title: "Seated ladder", steps: ["Five assisted stands or half-rises.", "Fifteen seated heel lifts.", "Eight knee straightens on each leg.", "Rest for a minute. That is one rung."], dose: "Two rungs." },
      watch: "Legs shaking is a signal to rest, not to push on.",
    },
    tightrope2: {
      name: "Tightrope, there and back", goal: "Last week’s walking balance, made a little harder.", kit: "Taped line beside a row of chairs",
      active: { art: "tandemWalk", title: "Forwards, then backwards", steps: ["Walk ten steps heel-to-toe along the line.", "Stop, stand tall, and breathe.", "Walk five steps backwards, toe to heel, with an assistant behind you.", "Rest in the chair at the end."], dose: "Three lengths." },
      gentle: { art: "tandemHold", title: "Heel-to-toe, lighter hands", steps: ["Stand heel-to-toe facing the chair, both hands on it.", "Lift one hand. Then, if steady, lighten the other to fingertips.", "Hold for ten seconds.", "Change the front foot."], dose: "Three holds each side." },
      watch: "Backwards walking is for those the physiotherapist has cleared.",
    },
    carry: {
      name: "Shopping-bag carry", goal: "Grip and carrying strength for the market and the lift lobby.", kit: "Cloth bags with one or two 1-litre bottles in each, a stool",
      active: { art: "carryStand", title: "Carry and turn", steps: ["Pick up a bag in each hand from the stool, not from the floor.", "Walk ten metres, standing tall with shoulders back.", "Turn slowly, walk back, and place the bags on the stool.", "Shake out your hands."], dose: "Four trips." },
      gentle: { art: "liftSeat", title: "Stool to lap", steps: ["Sit with a stool in front of you and a light bag on it.", "Lift the bag with both hands onto your lap.", "Lift it to chest height, then return it to the stool.", "Keep your back tall."], dose: "Two sets of eight." },
      watch: "Lift from stool height only, never from the floor.",
    },
    mela: {
      name: "Year-end mela", goal: "A relaxed round of favourites, a group photograph, and a goal for January.", kit: "Balloons, bean bags, goal cards, a camera",
      active: { art: "danceStand", title: "Three stalls, standing", steps: ["Stall one: balloon keep-up in pairs.", "Stall two: target toss.", "Stall three: statue challenge, one-leg stand against your own best time.", "Visit every stall, then write one goal for January on your card."], dose: "Six minutes at each stall." },
      gentle: { art: "danceSeat", title: "Three stalls, seated", steps: ["Stall one: seated balloon keep-up in pairs.", "Stall two: seated target toss.", "Stall three: feet-together stand at the chair, against your own best time.", "Visit every stall, then write one goal for January on your card."], dose: "Six minutes at each stall." },
      watch: "It is a celebration. Sit out anything you like.",
    },
  },

  /* d = day of December. Sundays (6, 13, 20, 27) are rest days. */
  days: [
    { d: 1, w: 1, open: "Welcome, introductions and a short prayer", warm: "nameMove", game: "chairRise", cool: "candle", gyan: "How the club works, and your health form", brain: "Two truths about me" },
    { d: 2, w: 1, open: "A gratitude round", warm: "joints", game: "bottleLift", cool: "anulom", gyan: "Health: what your two BP numbers mean", brain: "Memory tray: fifteen objects, thirty seconds" },
    { d: 3, w: 1, open: "A member shares a memory", warm: "march", game: "statue", cool: "bhramari", gyan: "Phone: spotting a scam call (OTP, KYC, ‘digital arrest’)", brain: "Finish the proverb" },
    { d: 4, w: 1, open: "Laughter yoga", warm: "parcel", game: "circuit1", cool: "stretch", gyan: "Health: fall-proofing your bathroom", brain: "Quiz: old Hindi film songs" },
    { d: 5, w: 1, open: "Open mic: a song or a joke", warm: "keepUp", game: "balloon", cool: "laughter", gyan: "Physiotherapist’s visit: your starting numbers explained", brain: "Antakshari, first round" },

    { d: 7, w: 2, open: "A short prayer and a thought for the week", warm: "march", game: "tipToe", cool: "anulom", gyan: "Health: why knees ache in the cold, and what helps", brain: "Word chain: cities of India" },
    { d: 8, w: 2, open: "A bhajan line", warm: "mirror", game: "tightrope", cool: "bhramari", gyan: "Phone: UPI safely. A PIN is for paying, never for receiving", brain: "Antakshari" },
    { d: 9, w: 2, open: "A gratitude round", warm: "dupatta", game: "wallPush", cool: "candle", gyan: "Health: diabetes and your feet", brain: "Mental maths: the sabzi bill" },
    { d: 10, w: 2, open: "A member shares a memory", warm: "clap", game: "crabWalk", cool: "stretch", gyan: "Phone: a WhatsApp video call, practised in pairs", brain: "Name the film from the dialogue" },
    { d: 11, w: 2, open: "Laughter yoga", warm: "joints", game: "circuit2", cool: "relax", gyan: "Health: bad-air days, masks and exercising indoors", brain: "Story chain: one sentence each" },
    { d: 12, w: 2, open: "Open mic: a song or a poem", warm: "keepUp", game: "targetToss", cool: "laughter", gyan: "Show and tell: bring one old photograph", brain: "Tambola" },

    { d: 14, w: 3, open: "A short prayer and a thought for the week", warm: "joints", game: "slowLift", cool: "anulom", gyan: "Health: protein after fifty. Dal, paneer, eggs, curd", brain: "Memory tray: twenty objects" },
    { d: 15, w: 3, open: "A bhajan line", warm: "mirror", game: "taiChi", cool: "relax", gyan: "Phone: booking a cab and sharing your trip", brain: "Twenty questions" },
    { d: 16, w: 3, open: "A gratitude round", warm: "dupatta", game: "bandDay", cool: "candle", gyan: "Health: sleeping well in winter", brain: "Quiz: India’s states and capitals" },
    { d: 17, w: 3, open: "A member shares a memory", warm: "clap", game: "coneWeave", cool: "bhramari", gyan: "Phone: bigger text, louder ring, and the emergency SOS button", brain: "Spot the difference" },
    { d: 18, w: 3, open: "Laughter yoga", warm: "march", game: "circuit3", cool: "stretch", gyan: "Health: bones, calcium, vitamin D and winter sun", brain: "Finish the song line" },
    { d: 19, w: 3, open: "Open mic", warm: "parcel", game: "relay", cool: "laughter", gyan: "Health: looking after your eyes and ears", brain: "Antakshari semi-final" },

    { d: 21, w: 4, open: "A short prayer and a thought for the week", warm: "march", game: "stepUp", cool: "anulom", gyan: "Health: a medicine list for your wallet", brain: "Word chain: foods" },
    { d: 22, w: 4, open: "A bhajan line", warm: "mirror", game: "clockReach", cool: "bhramari", gyan: "Phone: DigiLocker for Aadhaar and health records", brain: "Mental maths: the electricity bill" },
    { d: 23, w: 4, open: "A gratitude round", warm: "dupatta", game: "liftPush", cool: "candle", gyan: "Health: heart warning signs, and calling 112", brain: "Quiz: cricket" },
    { d: 24, w: 4, open: "A member shares a memory", warm: "joints", game: "results", cool: "stretch", gyan: "Reading your four-week numbers", brain: "Carols and winter songs" },
    { d: 25, w: 4, open: "Christmas greetings and a carol", warm: "dupatta", game: "dance", cool: "relax", gyan: "Christmas cake and chai", brain: "Secret Santa: a kind word for a neighbour" },
    { d: 26, w: 4, open: "Welcome to families", warm: "keepUp", game: "olympics", cool: "laughter", gyan: "A guest doctor answers your questions", brain: "Medals and a group photograph" },

    { d: 28, w: 5, open: "A short prayer and a thought for the week", warm: "march", game: "ladder", cool: "anulom", gyan: "Health: drinking enough water in winter", brain: "Memory tray, in teams" },
    { d: 29, w: 5, open: "A bhajan line", warm: "mirror", game: "tightrope2", cool: "bhramari", gyan: "Phone: taking, finding and sending photographs", brain: "Antakshari final" },
    { d: 30, w: 5, open: "A gratitude round", warm: "clap", game: "carry", cool: "candle", gyan: "Health: habits that help memory. Names, lists, routines", brain: "Quiz of the year" },
    { d: 31, w: 5, open: "The year in one sentence, from each member", warm: "parcel", game: "mela", cool: "relax", gyan: "Your goal for January", brain: "Group photograph and New Year wishes" },
  ],
};

if (typeof module !== "undefined") module.exports = { PLAN };
