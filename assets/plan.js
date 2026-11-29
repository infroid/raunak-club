/* Raunaq Club — the daily plan: free trial week (25 to 31 December 2026) and January 2027.

   This file holds the calendar only: batches, weeks and which activity runs on which day.
   The activities themselves live one per file in activities/ (contests, warm-ups, cool-downs),
   each with an Active, a Steady and a Gentle version, so one batch can mix fitness levels.
   After editing either, run: node scripts/build.js

   Every contest is a team game. Teams are drawn afresh each morning, level by level, and the
   rival team supplies the umpire, so members keep the play fair themselves.

   A physiotherapist should confirm each member's level and review the activities before use. */

const PLAN = {
  capacity: 20,

  /* Add, remove or retime batches here. Every batch plays all three levels side by side.
     Timings are provisional until batches are announced on 31 December. */
  batches: [
    { id: "early", name: "Early batch", start: "08:30" },
    { id: "late", name: "Late batch", start: "10:30" },
  ],
  minutes: 90,
  slots: [0, 10, 25, 45, 60, 75], // minutes after the start

  teams: ["Genda", "Mor", "Gulab", "Neem"],

  phases: {
    trial: { name: "Free trial week", dates: "25 to 31 December", note: "Free for everyone, every day including Sunday. Seats go first to members who have enrolled; 20 at each session." },
    jan: { name: "January", dates: "1 to 30 January", note: "The club proper. Monday to Saturday; Sundays are rest days." },
  },

  weeks: {
    t: { name: "Free trial week", note: "Seven open mornings. The games are the easy-to-join ones, nobody is tested, and the physiotherapist helps you find your level." },
    1: { name: "Starting line", note: "Teams, umpires and stars are explained, and everyone records two starting numbers." },
    2: { name: "Learn the moves", note: "One new game a day, taught slowly. Legs, balance and arms each get a day." },
    3: { name: "Build the habit", note: "Lohri and Sankranti fall this week, so two mornings are festive." },
    4: { name: "A little harder", note: "Stairs, reaching and thinking while moving." },
    5: { name: "Show your progress", note: "Republic Day, the starting tests again, and the Fun Olympics final." },
  },

  /* One line per session. January Sundays are rest days and have no line. */
  days: [
    { date: "2026-12-25", phase: "trial", w: "t", label: "Christmas open house", open: "Welcome, introductions and a carol", warm: "name-and-move", game: "balloon-volleyball", cool: "laughter-yoga", gyan: "How the club works, and what January holds", brain: "Antakshari, team against team" },
    { date: "2026-12-26", phase: "trial", w: "t", open: "Open mic: a song, a poem or a joke", warm: "keep-it-up", game: "target-toss", cool: "rose-and-candle", gyan: "Phone: spotting a scam call (OTP, KYC, ‘digital arrest’)", brain: "Tambola" },
    { date: "2026-12-27", phase: "trial", w: "t", label: "Family Sunday", open: "Welcome to sons, daughters and grandchildren", warm: "pass-the-parcel", game: "pass-it-on", cool: "laughter-yoga", gyan: "For families: what the club does and how members are kept safe", brain: "Quiz: grandparents against grandchildren" },
    { date: "2026-12-28", phase: "trial", w: "t", open: "A short prayer and a thought for the week", warm: "musical-march", game: "bottle-beat", cool: "anulom-vilom", gyan: "Health: what your two BP numbers mean", brain: "Finish the proverb" },
    { date: "2026-12-29", phase: "trial", w: "t", open: "A bhajan line", warm: "mirror-me", game: "statue", cool: "humming-bee", gyan: "Meet the physiotherapist: is Active, Steady or Gentle right for you?", brain: "Memory tray: fifteen objects, thirty seconds" },
    { date: "2026-12-30", phase: "trial", w: "t", open: "A gratitude round", warm: "dupatta-waves", game: "dance-off", cool: "guided-relaxation", gyan: "Health: fall-proofing your bathroom", brain: "Name the film from the song" },
    { date: "2026-12-31", phase: "trial", w: "t", label: "Year-end mela", open: "The year in one sentence, from everyone", warm: "clap-on-threes", game: "year-end-mela", cool: "long-stretch", gyan: "Batch timings for January are announced, and level cards handed out", brain: "Group photograph and New Year wishes" },
    { date: "2027-01-01", phase: "jan", w: 1, label: "New Year’s Day", open: "New Year wishes and a short prayer", warm: "name-and-move", game: "chair-rise", cool: "rose-and-candle", gyan: "How teams, umpires and stars work", brain: "Two truths about me" },
    { date: "2027-01-02", phase: "jan", w: 1, open: "Open mic: a song, a poem or a joke", warm: "keep-it-up", game: "statue", cool: "laughter-yoga", gyan: "Physiotherapist’s visit: your starting numbers explained", brain: "Antakshari, first round" },
    { date: "2027-01-04", phase: "jan", w: 2, open: "A short prayer and a thought for the week", warm: "musical-march", game: "tip-toe-wave", cool: "anulom-vilom", gyan: "Health: what your two BP numbers mean", brain: "Word chain: cities of India" },
    { date: "2027-01-05", phase: "jan", w: 2, open: "A bhajan line", warm: "mirror-me", game: "tightrope-walk", cool: "humming-bee", gyan: "Phone: spotting a scam call (OTP, KYC, ‘digital arrest’)", brain: "Finish the proverb" },
    { date: "2027-01-06", phase: "jan", w: 2, open: "A gratitude round", warm: "joint-roll", game: "bottle-beat", cool: "rose-and-candle", gyan: "Health: why knees ache in the cold, and what helps", brain: "Memory tray: fifteen objects, thirty seconds" },
    { date: "2027-01-07", phase: "jan", w: 2, open: "A member shares a memory", warm: "clap-on-threes", game: "crab-walk", cool: "long-stretch", gyan: "Phone: UPI safely. A PIN is for paying, never for receiving", brain: "Name the film from the dialogue" },
    { date: "2027-01-08", phase: "jan", w: 2, open: "Laughter yoga", warm: "pass-the-parcel", game: "station-championship", cool: "guided-relaxation", gyan: "Health: fall-proofing your bathroom", brain: "Quiz: old Hindi film songs" },
    { date: "2027-01-09", phase: "jan", w: 2, open: "Open mic: a song, a poem or a joke", warm: "keep-it-up", game: "balloon-volleyball", cool: "laughter-yoga", gyan: "Show and tell: bring one old photograph", brain: "Tambola" },
    { date: "2027-01-11", phase: "jan", w: 3, open: "A short prayer and a thought for the week", warm: "joint-roll", game: "slow-motion", cool: "anulom-vilom", gyan: "Health: protein after fifty. Dal, paneer, eggs, curd", brain: "Mental maths: the sabzi bill" },
    { date: "2027-01-12", phase: "jan", w: 3, open: "A bhajan line", warm: "mirror-me", game: "tai-chi-mirror", cool: "guided-relaxation", gyan: "Phone: a WhatsApp video call, practised in pairs", brain: "Twenty questions" },
    { date: "2027-01-13", phase: "jan", w: 3, label: "Lohri", open: "Lohri greetings and a folk song", warm: "dupatta-waves", game: "dance-off", cool: "laughter-yoga", gyan: "Rewri, gajak and peanuts with the chai", brain: "Lohri songs, team against team" },
    { date: "2027-01-14", phase: "jan", w: 3, label: "Makar Sankranti", open: "Sankranti greetings", warm: "clap-on-threes", game: "patang-pull", cool: "humming-bee", gyan: "Health: bones, calcium, vitamin D and winter sun", brain: "Quiz: festivals of India" },
    { date: "2027-01-15", phase: "jan", w: 3, open: "Laughter yoga", warm: "musical-march", game: "hips-shoulders-cup", cool: "long-stretch", gyan: "Health: bad-air days, masks and exercising indoors", brain: "Story chain: one sentence each" },
    { date: "2027-01-16", phase: "jan", w: 3, open: "Open mic: a song, a poem or a joke", warm: "keep-it-up", game: "target-toss", cool: "laughter-yoga", gyan: "Phone: booking a cab and sharing your trip", brain: "Antakshari semi-final" },
    { date: "2027-01-18", phase: "jan", w: 4, open: "A short prayer and a thought for the week", warm: "musical-march", game: "stair-master", cool: "anulom-vilom", gyan: "Health: diabetes and your feet", brain: "Memory tray: twenty objects" },
    { date: "2027-01-19", phase: "jan", w: 4, open: "A bhajan line", warm: "mirror-me", game: "clock-reach", cool: "humming-bee", gyan: "Phone: bigger text, louder ring, and the emergency SOS button", brain: "Spot the difference" },
    { date: "2027-01-20", phase: "jan", w: 4, open: "A gratitude round", warm: "dupatta-waves", game: "wall-push-relay", cool: "rose-and-candle", gyan: "Health: sleeping well in winter", brain: "Quiz: India’s states and capitals" },
    { date: "2027-01-21", phase: "jan", w: 4, open: "A member shares a memory", warm: "clap-on-threes", game: "waiters-walk", cool: "guided-relaxation", gyan: "Phone: DigiLocker for Aadhaar and health records", brain: "Mental maths: the electricity bill" },
    { date: "2027-01-22", phase: "jan", w: 4, open: "Laughter yoga", warm: "joint-roll", game: "four-station-final", cool: "long-stretch", gyan: "Health: a medicine list for your wallet", brain: "Finish the song line" },
    { date: "2027-01-23", phase: "jan", w: 4, open: "Open mic: a song, a poem or a joke", warm: "pass-the-parcel", game: "pass-it-on", cool: "laughter-yoga", gyan: "Health: looking after your eyes and ears", brain: "Tambola" },
    { date: "2027-01-25", phase: "jan", w: 5, open: "A short prayer and a thought for the week", warm: "musical-march", game: "leg-day-ladder", cool: "anulom-vilom", gyan: "Health: heart warning signs, and calling 112", brain: "Word chain: foods" },
    { date: "2027-01-26", phase: "jan", w: 5, label: "Republic Day", open: "The national anthem", warm: "joint-roll", game: "republic-day-parade", cool: "humming-bee", gyan: "Members share a memory of an early Republic Day", brain: "Quiz: India" },
    { date: "2027-01-27", phase: "jan", w: 5, open: "A gratitude round", warm: "dupatta-waves", game: "shopping-bag-relay", cool: "rose-and-candle", gyan: "Phone: taking, finding and sending photographs", brain: "Quiz: cricket" },
    { date: "2027-01-28", phase: "jan", w: 5, label: "Results day", open: "A member shares a memory", warm: "joint-roll", game: "results-day", cool: "long-stretch", gyan: "Reading your four-week numbers", brain: "Antakshari final" },
    { date: "2027-01-29", phase: "jan", w: 5, open: "Laughter yoga", warm: "clap-on-threes", game: "lift-and-push", cool: "guided-relaxation", gyan: "Health: habits that help memory. Names, lists, routines", brain: "Quiz of the month" },
    { date: "2027-01-30", phase: "jan", w: 5, label: "Fun Olympics final", open: "Welcome to families", warm: "keep-it-up", game: "fun-olympics", cool: "laughter-yoga", gyan: "A guest doctor answers your questions", brain: "Medals, star of the month and a group photograph" },
  ],
};

if (typeof module !== "undefined") module.exports = { PLAN };
