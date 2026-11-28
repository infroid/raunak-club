/* Raunaq Club — exercise pictograms, drawn as SVG stick figures.
   figure("oneLeg") returns an <svg> string. Canvas is 200 x 132, floor at y = 121. */

const FIG = (() => {
  const INK = "var(--ink)", PROP = "#6f8884", HOT = "var(--rani)";
  const line = (a, b, c = INK, w = 5, extra = "") =>
    `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
  const limb = (from, seg, opacity) =>
    `<polyline points="${from} ${seg[0]} ${seg[1]}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"/>`;

  function person(p) {
    const side = p.view !== "front";
    const far = side ? 0.42 : 1;
    const sh = [p.neck[0], p.neck[1] + 3];
    const ho = p.head || (side ? [3, -11] : [0, -11]);
    let s = "";
    s += limb(p.hip, p.l2, far) + limb(sh, p.a2, far);
    if (side && p.foot2 !== false) s += line(p.l2[1], p.foot2 || [p.l2[1][0] + 8, p.l2[1][1] + 1], INK, 5, `opacity="${far}"`);
    s += line(p.neck, p.hip);
    s += limb(p.hip, p.l1, 1) + limb(sh, p.a1, 1);
    if (side && p.foot1 !== false) s += line(p.l1[1], p.foot1 || [p.l1[1][0] + 8, p.l1[1][1] + 1]);
    if (!side) s += line(p.l1[1], [p.l1[1][0] - 5, p.l1[1][1] + 1]) + line(p.l2[1], [p.l2[1][0] + 5, p.l2[1][1] + 1]);
    s += `<circle cx="${p.neck[0] + ho[0]}" cy="${p.neck[1] + ho[1]}" r="8.5" fill="${INK}"/>`;
    return s;
  }

  // Base poses
  const standS = (x, o = {}) => ({ view: "side", hip: [x, 76], neck: [x, 44], a1: [[x + 3, 60], [x + 5, 76]], a2: [[x - 2, 60], [x - 1, 76]], l1: [[x + 1, 98], [x, 118]], l2: [[x - 1, 98], [x - 5, 118]], ...o });
  const sitS = (x, o = {}) => ({ view: "side", hip: [x, 88], neck: [x - 1, 56], a1: [[x + 5, 72], [x + 16, 84]], a2: [[x + 3, 72], [x + 14, 85]], l1: [[x + 24, 88], [x + 25, 118]], l2: [[x + 22, 89], [x + 21, 118]], ...o });
  const standF = (x, o = {}) => ({ view: "front", hip: [x, 76], neck: [x, 44], a1: [[x - 13, 58], [x - 15, 74]], a2: [[x + 13, 58], [x + 15, 74]], l1: [[x - 5, 98], [x - 7, 118]], l2: [[x + 5, 98], [x + 7, 118]], ...o });
  const sitF = (x, o = {}) => ({ view: "front", hip: [x, 86], neck: [x, 54], a1: [[x - 13, 68], [x - 10, 84]], a2: [[x + 13, 68], [x + 10, 84]], l1: [[x - 9, 91], [x - 10, 118]], l2: [[x + 9, 91], [x + 10, 118]], ...o });

  // Props
  const chair = (x, dir = 1) => // back post at x, seat extends in dir
    line([x, 58], [x, 120], PROP, 4) + line([x, 94], [x + 26 * dir, 94], PROP, 4) + line([x + 25 * dir, 94], [x + 25 * dir, 120], PROP, 4);
  const chairF = (x) =>
    `<rect x="${x - 17}" y="56" width="34" height="37" rx="4" fill="none" stroke="${PROP}" stroke-width="4"/>` +
    line([x - 19, 94], [x + 19, 94], PROP, 4) + line([x - 17, 94], [x - 17, 120], PROP, 4) + line([x + 17, 94], [x + 17, 120], PROP, 4);
  const rail = (x1, x2, y = 64) => line([x1, y], [x2, y], PROP, 4) + line([x1 + 3, y], [x1 + 3, 120], PROP, 3) + line([x2 - 3, y], [x2 - 3, 120], PROP, 3);
  const bottle = (x, y) => `<rect x="${x - 4}" y="${y - 9}" width="8" height="16" rx="3" fill="${HOT}"/>`;
  const ball = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${HOT}"/>`;
  const band = (a, b) => line(a, b, HOT, 3);
  const bag = (x, y) => `<rect x="${x - 7}" y="${y}" width="14" height="14" rx="2" fill="${HOT}"/>`;
  const bucket = (x) => `<path d="M${x - 10} 102h20l-3 18h-14z" fill="none" stroke="${PROP}" stroke-width="4" stroke-linejoin="round"/>`;
  const cone = (x) => `<path d="M${x} 100l7 20h-14z" fill="${PROP}"/>`;
  const tape = (x1, x2) => line([x1, 126], [x2, 126], HOT, 3, 'stroke-dasharray="7 5"');
  const arrow = (a, b) => {
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), h = 7;
    const p1 = [b[0] - h * Math.cos(ang - 0.5), b[1] - h * Math.sin(ang - 0.5)];
    const p2 = [b[0] - h * Math.cos(ang + 0.5), b[1] - h * Math.sin(ang + 0.5)];
    return line(a, b, HOT, 3) + line(b, p1, HOT, 3) + line(b, p2, HOT, 3);
  };
  const both = (a, b) => arrow(a, b) + arrow(b, a);
  const note = (x, y) => `<text x="${x}" y="${y}" font-size="20" fill="${HOT}">♪</text>`;
  const ring = (x) => `<ellipse cx="${x}" cy="121" rx="38" ry="6" fill="none" stroke="${HOT}" stroke-width="2.5" stroke-dasharray="5 4"/>`;

  const armsUpF = (x, y) => ({ a1: [[x - 18, y + 6], [x - 12, y - 10]], a2: [[x + 18, y + 6], [x + 12, y - 10]] });

  const ART = {
    sitToStand: ["Rising from a chair with arms crossed", () =>
      chair(70) + person({ view: "side", hip: [90, 80], neck: [103, 50], head: [5, -10], a1: [[109, 64], [99, 58]], a2: [[104, 66], [111, 59]], l1: [[111, 93], [108, 118]], l2: [[108, 94], [103, 118]] }) + arrow([134, 82], [134, 52])],
    sitToStandHands: ["Rising from a chair, pushing on the thighs", () =>
      chair(70) + person({ view: "side", hip: [90, 82], neck: [104, 54], head: [5, -10], a1: [[104, 72], [110, 88]], a2: [[102, 73], [107, 89]], l1: [[111, 93], [108, 118]], l2: [[108, 94], [103, 118]] }) + arrow([134, 84], [134, 58])],
    bottleStand: ["Standing, curling a water bottle to the shoulder", () =>
      person(standS(96, { a1: [[99, 62], [110, 48]], a2: [[94, 60], [95, 76]] })) + bottle(111, 44) + bottle(95, 82) + arrow([128, 70], [124, 46])],
    bottleSeat: ["Seated, curling a water bottle", () =>
      chair(72) + person(sitS(82, { a1: [[88, 74], [100, 60]], a2: [[86, 72], [96, 85]] })) + bottle(101, 56) + arrow([120, 78], [116, 56])],
    oneLeg: ["Standing on one leg, one hand on a chair", () =>
      chair(124) + person(standS(98, { l1: [[110, 92], [104, 108]], foot1: [112, 111], a1: [[108, 58], [123, 61]] }))],
    twoHandHold: ["Standing with feet together, both hands on a chair", () =>
      chair(124) + person(standS(98, { a1: [[108, 58], [123, 61]], a2: [[106, 60], [123, 64]], l2: [[98, 98], [98, 118]], l1: [[99, 98], [100, 118]] }))],
    tandemHold: ["Standing heel to toe, both hands on a chair", () =>
      chair(128) + person(standS(100, { a1: [[110, 58], [127, 61]], a2: [[108, 60], [127, 64]], l1: [[103, 98], [106, 118]], l2: [[98, 98], [95, 118]] })) + tape(70, 130)],
    heelRaise: ["Rising onto the toes, holding a chair", () =>
      chair(124) + person({ view: "side", hip: [98, 71], neck: [98, 39], a1: [[108, 54], [123, 60]], a2: [[106, 56], [123, 63]], l1: [[99, 93], [98, 113]], foot1: [106, 119], l2: [[97, 93], [94, 113]], foot2: [102, 119] }) + arrow([78, 112], [78, 92])],
    seatedMarch: ["Seated, lifting one knee", () =>
      chair(72) + person(sitS(82, { l1: [[104, 77], [107, 104]], foot1: [115, 106], a1: [[86, 72], [86, 88]] })) + arrow([124, 96], [124, 74])],
    seatedHeel: ["Seated, lifting the heels", () =>
      chair(72) + person(sitS(82, { l1: [[106, 87], [107, 111]], foot1: [115, 119], l2: [[104, 88], [103, 111]], foot2: [111, 119] })) + arrow([128, 116], [128, 98])],
    kneeExt: ["Seated, straightening one knee", () =>
      chair(68) + person(sitS(78, { l1: [[102, 88], [128, 86]], foot1: [131, 78] })) + arrow([146, 108], [146, 84])],
    footCircle: ["Seated, drawing letters in the air with one foot", () =>
      chair(68) + person(sitS(78, { l1: [[102, 88], [126, 92]], foot1: [130, 85] })) + `<circle cx="130" cy="88" r="15" fill="none" stroke="${HOT}" stroke-width="2.5" stroke-dasharray="5 4"/>`],
    balloonStand: ["Standing, tapping a balloon overhead", () =>
      person(standF(96, { a2: [[110, 50], [118, 30]], l1: [[88, 98], [84, 118]], l2: [[104, 98], [108, 118]] })) + ball(128, 16, 11)],
    balloonSeat: ["Seated, tapping a balloon overhead", () =>
      chairF(96) + person(sitF(96, { a2: [[110, 60], [118, 40]] })) + ball(128, 26, 11)],
    tandemWalk: ["Walking heel to toe along a line", () =>
      rail(52, 150, 70) + person(standS(100, { a1: [[110, 58], [122, 64]], a2: [[90, 58], [80, 64]], l1: [[103, 98], [107, 118]], l2: [[98, 98], [94, 118]] })) + tape(46, 156) + arrow([150, 100], [170, 100])],
    wallPush: ["Push-up against a wall", () =>
      line([156, 8], [156, 120], PROP, 6) + person({ view: "side", hip: [108, 78], neck: [124, 48], head: [5, -10], a1: [[138, 60], [154, 50]], a2: [[136, 63], [154, 55]], l1: [[103, 98], [96, 118]], l2: [[100, 99], [91, 118]] }) + both([118, 30], [140, 24])],
    bandRowSeat: ["Seated, pulling a band back like rowing", () =>
      chair(60) + person(sitS(70, { a1: [[64, 74], [82, 73]], a2: [[66, 76], [84, 76]], l1: [[94, 90], [118, 112]], foot1: [124, 106], l2: [[92, 91], [114, 114]], foot2: [120, 108] })) + band([82, 73], [122, 108]) + arrow([112, 60], [92, 60])],
    sideStep: ["Stepping sideways", () =>
      person(standF(100, { l1: [[90, 98], [82, 118]], l2: [[108, 98], [114, 118]] })) + arrow([70, 104], [50, 104]) + arrow([130, 104], [150, 104])],
    sideStepChair: ["Stepping to the side, holding a chair in front", () =>
      person(standF(100, { l1: [[92, 98], [88, 118]], l2: [[110, 98], [120, 118]], a1: [[88, 58], [90, 68]], a2: [[112, 58], [110, 68]] })) + rail(78, 122, 70) + arrow([132, 108], [152, 108])],
    miniSquat: ["Small knee bend, holding a chair", () =>
      chair(126) + person({ view: "side", hip: [92, 82], neck: [100, 51], head: [4, -11], a1: [[110, 62], [125, 62]], a2: [[108, 64], [125, 65]], l1: [[106, 97], [98, 118]], l2: [[103, 98], [93, 118]] }) + both([76, 70], [76, 94])],
    tossStand: ["Standing with one foot forward, throwing underarm to a bucket", () =>
      person(standS(64, { l1: [[68, 98], [74, 118]], l2: [[62, 98], [54, 118]], a1: [[74, 60], [88, 56]] })) + `<rect x="106" y="38" width="10" height="10" rx="2" fill="${HOT}"/>` + `<path d="M92 52 Q130 10 164 98" fill="none" stroke="${HOT}" stroke-width="2.5" stroke-dasharray="5 4"/>` + bucket(166)],
    tossSeat: ["Seated, throwing underarm to a bucket", () =>
      chair(40) + person(sitS(50, { a1: [[62, 66], [78, 60]] })) + `<rect x="100" y="38" width="10" height="10" rx="2" fill="${HOT}"/>` + `<path d="M82 56 Q124 8 164 98" fill="none" stroke="${HOT}" stroke-width="2.5" stroke-dasharray="5 4"/>` + bucket(166)],
    taiChiStand: ["Standing wide, arms floating across the body", () =>
      person({ view: "front", hip: [100, 80], neck: [100, 48], a1: [[82, 62], [92, 50]], a2: [[118, 66], [108, 78]], l1: [[86, 100], [80, 118]], l2: [[114, 100], [120, 118]] }) + arrow([70, 40], [50, 40]) + arrow([130, 40], [150, 40])],
    taiChiSeat: ["Seated, arms floating across the body", () =>
      chairF(100) + person(sitF(100, { a1: [[82, 70], [92, 58]], a2: [[118, 74], [108, 86]] }))],
    bandPullStand: ["Standing, pulling a band apart at chest height", () =>
      person(standF(100, { a1: [[84, 52], [66, 50]], a2: [[116, 52], [134, 50]] })) + band([66, 50], [134, 50]) + arrow([56, 36], [40, 36]) + arrow([144, 36], [160, 36])],
    bandPullSeat: ["Seated, pulling a band apart at chest height", () =>
      chairF(100) + person(sitF(100, { a1: [[84, 62], [66, 60]], a2: [[116, 62], [134, 60]] })) + band([66, 60], [134, 60]) + arrow([56, 46], [40, 46]) + arrow([144, 46], [160, 46])],
    trayWalk: ["Walking around cones carrying a tray with a ball", () =>
      cone(46) + cone(160) + person(standS(96, { a1: [[102, 62], [116, 67]], a2: [[100, 64], [114, 69]], l1: [[101, 98], [106, 118]], l2: [[93, 98], [86, 118]] })) + line([110, 68], [136, 68], PROP, 4) + ball(124, 61, 5)],
    relayStand: ["Standing, passing a ball overhead", () =>
      person(standF(100, armsUpF(100, 32))) + ball(100, 10, 8)],
    relaySeat: ["Seated, passing a ball overhead", () =>
      chairF(100) + person(sitF(100, armsUpF(100, 42))) + ball(100, 20, 8)],
    stepUp: ["Stepping up onto a low step, holding a rail", () =>
      `<rect x="106" y="107" width="50" height="14" fill="none" stroke="${PROP}" stroke-width="4"/>` + rail(118, 170, 62) + person({ view: "side", hip: [98, 72], neck: [102, 40], a1: [[110, 54], [121, 60]], a2: [[104, 56], [103, 72]], l1: [[112, 90], [112, 104]], l2: [[96, 96], [90, 118]] }) + arrow([78, 100], [78, 76])],
    clockStand: ["Standing on one leg, tapping the other foot around a clock face", () =>
      chair(64, -1) + ring(104) + person(standF(100, { a1: [[84, 58], [66, 62]], l1: [[99, 98], [99, 117]], l2: [[112, 96], [130, 114]] }))],
    clockSeat: ["Seated, tapping one foot around a clock face", () =>
      chairF(96) + ring(104) + person(sitF(96, { l2: [[108, 91], [132, 114]] }))],
    pressStand: ["Standing, pressing two bottles overhead", () =>
      person(standF(100, armsUpF(100, 32))) + bottle(88, 18) + bottle(112, 18) + arrow([134, 50], [134, 24])],
    pressSeat: ["Seated, pressing two bottles overhead", () =>
      chairF(100) + person(sitF(100, armsUpF(100, 42))) + bottle(88, 28) + bottle(112, 28) + arrow([138, 60], [138, 34])],
    danceStand: ["Standing, stepping to the side with one arm raised", () =>
      person(standF(100, { a1: [[84, 46], [74, 28]], a2: [[116, 56], [130, 48]], l2: [[109, 98], [120, 118]] })) + note(140, 30) + note(44, 52)],
    danceSeat: ["Seated, both arms raised to the music", () =>
      chairF(100) + person(sitF(100, { a1: [[84, 56], [74, 38]], a2: [[116, 56], [126, 38]] })) + note(144, 34) + note(40, 56)],
    marchStand: ["Marching on the spot with arms swinging", () =>
      person(standS(96, { l1: [[108, 90], [104, 108]], foot1: [112, 110], a1: [[90, 60], [84, 72]], a2: [[106, 58], [116, 50]] })) + line([150, 30], [150, 120], PROP, 4) + `<path d="M150 32h26l-6 9 6 9h-26z" fill="${HOT}"/>` + arrow([122, 100], [140, 100])],
    carryStand: ["Walking while carrying a bag in each hand", () =>
      person(standS(96, { a1: [[99, 60], [100, 78]], a2: [[94, 60], [90, 78]], l1: [[101, 98], [106, 118]], l2: [[93, 98], [86, 118]] })) + bag(101, 80) + bag(88, 80) + arrow([130, 100], [152, 100])],
    liftSeat: ["Seated, lifting a bag from a stool onto the lap", () =>
      chair(62) + person(sitS(72, { a1: [[82, 72], [100, 74]], a2: [[80, 74], [98, 77]] })) + bag(104, 72) + `<rect x="118" y="98" width="24" height="22" fill="none" stroke="${PROP}" stroke-width="4"/>` + arrow([130, 92], [116, 70])],
  };

  return (key) => {
    const a = ART[key];
    if (!a) return "";
    return `<svg viewBox="0 0 200 132" role="img" aria-label="${a[0]}">` +
      `<line x1="14" y1="121" x2="186" y2="121" stroke="#6f8884" stroke-width="2"/>` + a[1]() + `</svg>`;
  };
})();

if (typeof module !== "undefined") module.exports = { FIG };
