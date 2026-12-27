
try {
// 4-1 심화 2단원 1~3유형(18~23쪽) 교재 원문. 지문·수·그림을 교재대로 옮겼다(2026-12-08).
// 그림 좌표는 교재(답안 스캔 포함) 원본 그림의 확대본에서 읽은 값을 그대로 줄여 쓴다.
// data-sim-pts 는 어드바이저 원문 판서(boards-o-sim-u2a.js)가 읽는 점 좌표다. 화면에는 보이지 않는다.
// t1-5, t1-8, t2, t2-7 은 사용자 결정(2026-12-08)으로 계산값을 답으로 넣었다(보유한 답안은 학생 풀이 스캔).
(function (root) {
  "use strict";
  const FK = root.HSE_FIGURE_KIT;
  if (!FK) return;
  const INK = "#222", GRAY = "#e6e6e6";
  /* 문제은행 4문항 인쇄는 그림 높이를 150px로 줄여 각도 글자가 작아진다.
     이 파일의 그림(data-sim-u2a)만 높이 제한을 늘린다. 지도는 위의 글이 길어 185px(205px부터 4문항 쪽이 풀림). */
  if (root.document && root.document.head) {
    const style = root.document.createElement("style");
    style.textContent = "@media print{.print-page.print-page--four-up .question-prompt svg[data-sim-u2a]{max-height:240px}.print-page.print-page--four-up .question-prompt svg[data-sim-u2a=\"map\"]{max-height:185px}}";
    root.document.head.appendChild(style);
  }
  const r1 = v => Math.round(v * 10) / 10;
  const dir = (v, p) => FK.norm(Math.atan2(-(p[1] - v[1]), p[0] - v[0]) * 180 / Math.PI);

  /* 원본 확대본 좌표 → 그림 좌표. box = [왼쪽, 위, 오른쪽, 아래], width = 그림 너비 */
  function draw(box, width, name, make) {
    const k = width / (box[2] - box[0]), height = r1((box[3] - box[1]) * k);
    const marks = {};
    const P = (x, y) => [r1((x - box[0]) * k), r1((y - box[1]) * k)];
    const d = list => list.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join("");
    const g = {
      P, k,
      R: v => r1(v * k),
      keep: (key, p) => { marks[key] = p; return p; },
      line: (a, b, dash) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"${dash ? ' stroke-dasharray="4 3"' : ""}/>`,
      path: (list, close, fill) => `<path d="${d(list)}${close ? "Z" : ""}"${fill ? ` fill="${fill}"` : ""}/>`,
      face: (list, fill) => `<path d="${d(list)}Z" fill="${fill}" stroke="none"/>`,
      dot: (p, r = 3) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${INK}" stroke="none"/>`,
      ring: (p, r) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" stroke-width=".9"/>`,
      tri: (p, s) => `<path d="M${p[0]} ${r1(p[1] - s)}L${r1(p[0] + s)} ${r1(p[1] + s * .75)}L${r1(p[0] - s)} ${r1(p[1] + s * .75)}Z" stroke-width=".9"/>`,
      cross: (p, s) => `<path d="M${r1(p[0] - s)} ${r1(p[1] - s)}L${r1(p[0] + s)} ${r1(p[1] + s)}M${r1(p[0] + s)} ${r1(p[1] - s)}L${r1(p[0] - s)} ${r1(p[1] + s)}" stroke-width=".9"/>`,
      text: (p, s, font = 17) => FK.text(p[0], p[1], s, { font }),
      /* a점 방향에서 b점 방향까지 반시계로 도는 각호. radius 는 원본 좌표 길이 */
      arc: (v, a, b, radius, extra) => FK.angleMark(Object.assign({ v, from: dir(v, a), to: dir(v, b), r: r1(radius * k), width: .9 }, extra || {})),
      square: (v, a, b, size) => FK.rightMark({ v, a: dir(v, a), b: dir(v, b), size: r1(size * k) }),
      /* 원본의 지시 화살표(휜 것은 control 점) */
      leader: (from, to, control) => {
        const base = control || from, ux = to[0] - base[0], uy = to[1] - base[1], n = Math.hypot(ux, uy) || 1, c = [ux / n, uy / n];
        const wing = s => [r1(to[0] - c[0] * 5.5 - c[1] * 2.3 * s), r1(to[1] - c[1] * 5.5 + c[0] * 2.3 * s)];
        const a = wing(1), b = wing(-1);
        return `<path d="M${from[0]} ${from[1]}${control ? `Q${control[0]} ${control[1]} ` : "L"}${to[0]} ${to[1]}" stroke-width=".8"/><path d="M${a[0]} ${a[1]}L${to[0]} ${to[1]}L${b[0]} ${b[1]}Z" fill="${INK}" stroke="none"/>`;
      }
    };
    const body = make(g);
    return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${name}" data-sim-u2a="${name.includes("지도") ? "map" : "figure"}" data-sim-pts='${JSON.stringify(marks)}' fill="none" stroke="${INK}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" style="display:block;max-width:100%;height:auto;margin:12px auto 0">${body}</svg>`;
  }

  /* ---------------- 개념탐구 1: 도서관·마트·집 지도 ---------------- */
  function map(answer) {
    return draw([40, 5, 870, 720], 320, "도서관, 마트, 집의 위치를 나타낸 그림 지도", g => {
      const { P, R, keep } = g;
      /* 작은 집: (x, y) = 원본에서 집 그림의 왼쪽 위, 크기 100×80 */
      const house = (x, y) => {
        const q = (a, b) => P(x + a, y + b);
        return `<g stroke-width=".8">${g.path([q(8, 31), q(55, 43), q(55, 78), q(8, 64)], true, "#fff")}${g.path([q(55, 43), q(76, 17), q(95, 41), q(95, 66), q(55, 78)], true, "#d4d4d4")}`
          + `${g.path([q(0, 32), q(29, 2), q(76, 16), q(55, 45)], true, "#555")}${g.path([q(76, 16), q(100, 42)])}`
          + `${g.path([q(19, 45), q(34, 49), q(34, 62), q(19, 58)], true, "#bbb")}${g.path([q(68, 72), q(68, 54), q(82, 49), q(82, 68)], true, "#888")}</g>`;
      };
      const rect = (x, y, w, h, fill) => g.path([P(x, y), P(x + w, y), P(x + w, y + h), P(x, y + h)], true, fill);
      const library = () => {
        let out = `<g stroke-width=".8">${g.path([P(508, 82), P(560, 77), P(560, 140), P(508, 140)], true, "#aaa")}${g.path([P(560, 77), P(596, 88), P(596, 140), P(560, 140)], true, "#777")}`;
        for (let row = 0; row < 3; row++) for (let col = 0; col < 3; col++) { const a = P(515 + col * 15, 90 + row * 14); out += `<rect x="${a[0]}" y="${a[1]}" width="${R(8)}" height="${R(8)}" fill="#fff" stroke="none"/>`; }
        return out + rect(495, 126, 116, 20, "#888") + "</g>";
      };
      const mart = () => {
        let out = `<g stroke-width=".8">${rect(60, 374, 84, 46, "#ddd")}${rect(68, 384, 44, 30, "#fff")}${rect(120, 384, 18, 36, "#999")}`;
        out += g.path([P(68, 350), P(136, 350), P(147, 375), P(56, 375)], true, "#666");
        for (let i = 1; i < 6; i++) { const a = P(68 + i * 11.3, 351), b = P(56 + i * 15.2, 374); out += `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#fff"/>`; }
        return out + "</g>";
      };
      const G = keep("G", P(546, 161)), N = keep("N", P(130, 438));
      const spots = [P(299, 176), P(701, 300), P(261, 618), P(413, 569)];
      spots.forEach((p, i) => keep(`H${i + 1}`, p));
      const ring = P(752, 291);
      return house(265, 87) + house(714, 248) + house(212, 630) + house(361, 580) + library() + mart()
        + g.line(N, G) + [G, N, ...spots].map(p => g.dot(p, 3)).join("")
        + g.text(P(554, 40), "도서관") + g.text(P(102, 312), "마트") + g.text(P(500, 168), "ㄱ") + g.text(P(122, 478), "ㄴ")
        + (answer ? `<ellipse cx="${ring[0]}" cy="${ring[1]}" rx="${R(94)}" ry="${R(70)}" stroke-width="1.8"/>` : "");
    });
  }

  /* ---------------- 개념탐구 1 예제·Mission ---------------- */
  const fig11 = draw([20, 20, 880, 500], 300, "직선 위에 같은 크기의 각 5개를 그린 그림", g => {
    const { P, keep } = g, S = keep("O", P(460, 433));
    const ends = [P(110, 433), P(177, 227), P(351, 99), P(569, 99), P(743, 227), P(813, 433)];
    ends.forEach((p, i) => keep(`R${i}`, p));
    return g.line(ends[0], ends[5]) + ends.slice(1, 5).map(p => g.line(S, p)).join("")
      + [["ㄱ", 60, 433], ["ㄴ", 143, 190], ["ㄷ", 346, 56], ["ㄹ", 569, 57], ["ㅁ", 764, 190], ["ㅂ", 846, 431], ["ㅅ", 461, 473]].map(([t, x, y]) => g.text(P(x, y), t)).join("");
  });

  const fig12 = draw([25, 12, 848, 436], 320, "직선 위의 한 점에서 반직선을 그리고 직각을 표시한 그림", g => {
    const { P, keep } = g, V = keep("O", P(430, 424));
    const L = keep("R6", P(35, 424)), R = keep("R0", P(835, 424)), T = keep("R3", P(429, 24));
    const ends = [["R1", P(810, 288)], ["R2", P(757, 191)], ["R4", P(105, 202)], ["R5", P(42, 355)]];
    ends.forEach(([key, p]) => keep(key, p));
    return g.line(L, R) + [T, ...ends.map(e => e[1])].map(p => g.line(V, p)).join("") + g.square(V, T, L, 33);
  });

  const figM1 = draw([10, 8, 878, 452], 320, "직선을 크기가 같은 8개의 각으로 나눈 그림", g => {
    const { P, keep } = g, V = keep("O", P(445, 437));
    const ends = [P(862, 437), P(831, 277), P(740, 142), P(605, 52), P(445, 20), P(285, 52), P(150, 142), P(59, 277), P(25, 437)];
    ends.forEach((p, i) => keep(`R${i}`, p));
    return g.line(ends[8], ends[0]) + ends.slice(1, 8).map(p => g.line(V, p)).join("");
  });

  const figM2 = draw([14, 14, 774, 404], 300, "직선 위의 한 점에서 반직선을 그리고 직각을 표시한 그림", g => {
    const { P, R, keep } = g, V = keep("O", P(388, 374));
    const w = keep("R5", P(33, 374)), e = keep("R0", P(749, 374));
    const a = keep("R1", P(699, 196)), b = keep("R2", P(568, 66)), c = keep("R3", P(285, 41)), d = keep("R4", P(79, 197));
    const at = P(16, 14);
    return `<rect x="${at[0]}" y="${at[1]}" width="${R(756)}" height="${R(388)}" fill="#ececec" stroke="none"/>`
      + g.line(w, e) + [a, b, c, d].map(p => g.line(V, p)).join("") + g.square(V, b, d, 37);
  });

  const figM4 = draw([22, 18, 728, 680], 230, "직각을 4개의 선분으로 나눈 그림", g => {
    const { P, keep } = g, V = keep("O", P(41, 663));
    const ends = [P(712, 663), P(665, 473), P(573, 282), P(412, 173), P(241, 80), P(40, 32)];
    ends.forEach((p, i) => keep(`R${i}`, p));
    return ends.map(p => g.line(V, p)).join("") + g.square(V, ends[0], ends[5], 62);
  });

  const figM5 = draw([34, 30, 815, 665], 280, "선분 ㄱㄴ 위의 점 ㄷ에서 선분 5개를 그은 그림", g => {
    const { P, keep } = g, C = keep("O", P(440, 365));
    const a = keep("g", P(108, 365)), b = keep("n", P(749, 365));
    const others = [["r", P(171, 163)], ["m", P(370, 63)], ["b", P(591, 100)], ["s", P(586, 610)], ["o", P(172, 528)]];
    others.forEach(([key, p]) => keep(key, p));
    return g.line(a, b) + others.map(([, p]) => g.line(C, p)).join("")
      + [["ㄱ", 60, 366], ["ㄴ", 788, 368], ["ㄷ", 431, 416], ["ㄹ", 124, 144], ["ㅁ", 332, 60], ["ㅂ", 619, 95], ["ㅅ", 601, 640], ["ㅇ", 151, 546]].map(([t, x, y]) => g.text(P(x, y), t)).join("");
  });

  const figM6 = draw([40, 24, 796, 614], 290, "7개의 직선이 한 점에서 만나는 그림", g => {
    const { P, keep } = g;
    keep("O", P(457, 299));
    const lines = [[[786, 323], [50, 271]], [[745, 198], [138, 414]], [[781, 110], [89, 521]], [[587, 79], [302, 578]], [[455, 56], [457, 570]], [[285, 34], [667, 605]], [[221, 168], [708, 437]]];
    return lines.map(([a, b], i) => g.line(keep(`A${i}`, P(...a)), keep(`B${i}`, P(...b)))).join("");
  });

  /* ---------------- 개념탐구 2 예제·Mission ---------------- */
  const fig21 = draw([20, 25, 1205, 640], 330, "정삼각형 모양의 색종이 3장을 겹쳐 붙인 그림", g => {
    const { P, keep } = g;
    const B = keep("B", P(607, 103)), A = keep("A", P(89, 242)), C = keep("C", P(1125, 242));
    const l = keep("l", P(468, 621)), m1 = keep("m1", P(339, 567)), m2 = keep("m2", P(875, 567)), q = keep("q", P(746, 621));
    const meet = (a, b, c, d) => { const den = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0]); const t = ((a[0] - c[0]) * (c[1] - d[1]) - (a[1] - c[1]) * (c[0] - d[0])) / den; return [r1(a[0] + t * (b[0] - a[0])), r1(a[1] + t * (b[1] - a[1]))]; };
    const x1 = meet(B, l, m1, m2), x2 = meet(A, l, B, m1), x3 = meet(A, l, m1, m2), x4 = meet(B, m2, C, q), x5 = meet(m1, m2, B, q), x6 = meet(m1, m2, C, q);
    return g.face([A, B, l], GRAY) + g.face([B, m1, m2], GRAY) + g.face([B, q, C], GRAY)
      + g.line(A, B) + g.line(A, x2) + g.line(x2, x3, true) + g.line(x3, l) + g.line(B, x1, true) + g.line(x1, l)
      + g.line(B, m1) + g.line(m1, x5) + g.line(x5, x6, true) + g.line(x6, m2) + g.line(B, x4, true) + g.line(x4, m2)
      + g.line(B, q) + g.line(q, C) + g.line(C, B)
      + g.arc(B, m1, l, 135) + g.arc(B, q, m2, 135)
      + g.text(P(395, 268), "15°", 17) + g.text(P(829, 266), "15°", 17)
      + g.leader(P(446, 285), P(553, 232), P(525, 305)) + g.leader(P(760, 285), P(659, 232), P(683, 305))
      + g.text(P(46, 243), "ㄱ") + g.text(P(607, 56), "ㄴ") + g.text(P(1176, 241), "ㄷ");
  });

  const fig22 = draw([50, 0, 1245, 695], 340, "한 점에서 나간 선과 각 ㉠, ㉡, ㉢을 표시한 그림", g => {
    const { P, keep } = g, O = keep("O", P(678, 555));
    const w = keep("w", P(62, 555)), e = keep("e", P(1238, 555)), up = keep("u", P(678, 8)), a = keep("a", P(146, 248)), b = keep("b", P(1073, 89));
    return g.line(w, e) + g.line(O, up) + g.line(O, a) + g.line(O, b)
      + g.arc(O, a, w, 168) + g.arc(O, b, up, 97) + g.arc(O, b, a, 160) + g.arc(O, e, a, 118) + g.arc(O, w, b, 80)
      + g.text(P(392, 497), "30°", 17) + g.text(P(795, 253), "40°", 17) + g.leader(P(765, 300), P(716, 446))
      + g.text(P(563, 360), "㉠", 18) + g.text(P(845, 472), "㉡", 18) + g.text(P(566, 662), "㉢", 18);
  });

  const fig23 = draw([18, 15, 765, 478], 300, "직선 위의 점 나에서 선 3개를 그린 그림", g => {
    const { P, keep } = g, O = keep("O", P(393, 392));
    const w = keep("w", P(33, 392)), e = keep("e", P(754, 392)), r = keep("r", P(391, 33)), m = keep("m", P(518, 45)), b = keep("b", P(669, 116));
    return g.line(w, e) + g.line(O, r) + g.line(O, m) + g.line(O, b) + g.square(O, r, w, 46)
      + [P(391, 73), P(499, 95), P(634, 151)].map(p => g.dot(p, 3.4)).join("")
      + [["가", 60, 445], ["나", 391, 445], ["다", 726, 447], ["라", 318, 66], ["마", 448, 70], ["바", 586, 116]].map(([t, x, y]) => g.text(P(x, y), t)).join("");
  });

  const fig24 = draw([30, 36, 715, 584], 290, "두 직선과 두 선이 한 점에서 만나는 그림", g => {
    const { P, keep } = g, O = keep("O", P(370, 306));
    const a = keep("g", P(188, 87)), n = keep("n", P(553, 524)), d = keep("d", P(92, 356)), r = keep("r", P(649, 256)), up = keep("u", P(547, 82)), low = keep("l", P(409, 579));
    return g.line(a, n) + g.line(d, r) + g.line(O, up) + g.line(O, low)
      + g.arc(O, up, a, 47) + g.arc(O, r, up, 66) + g.arc(O, n, r, 52) + g.arc(O, d, low, 45) + g.arc(O, low, n, 70)
      + g.text(P(362, 212), "㉠", 17) + g.text(P(486, 244), "41°") + g.text(P(460, 340), "㉡", 17) + g.text(P(290, 390), "88°")
      + g.text(P(455, 503), "32°") + g.leader(P(442, 468), P(400, 374))
      + g.text(P(160, 60), "ㄱ") + g.text(P(688, 249), "ㄹ") + g.text(P(56, 362), "ㄷ") + g.text(P(587, 550), "ㄴ");
  });

  const figT26 = draw([20, 22, 765, 900], 250, "한 점에서 만나는 선들의 그림", g => {
    const { P, keep } = g, O = keep("O", P(402, 458));
    const a = keep("g", P(393, 85)), n = keep("n", P(411, 833)), w = keep("w", P(27, 461)), c = keep("c", P(655, 178)), d = keep("d", P(150, 740)), e = keep("e", P(755, 317));
    return g.line(a, n) + g.line(O, w) + g.line(c, d) + g.line(O, e)
      + g.arc(O, a, w, 55) + g.arc(O, w, d, 74) + g.arc(O, e, c, 97) + g.arc(O, n, e, 52)
      + g.text(P(308, 390), "89°") + g.text(P(255, 522), "48°") + g.text(P(630, 316), "26°")
      + g.leader(P(560, 352), P(484, 392), P(522, 358)) + g.text(P(492, 522), "㉠", 17)
      + g.text(P(396, 48), "ㄱ") + g.text(P(657, 138), "ㄷ") + g.text(P(116, 768), "ㄹ") + g.text(P(412, 874), "ㄴ");
  });

  const figT28 = draw([15, 40, 910, 890], 300, "네 직선이 한 점에서 만나는 그림", g => {
    const { P, keep } = g, O = keep("O", P(460, 470));
    const w = keep("w", P(25, 470)), e = keep("e", P(900, 470)), ul = keep("ul", P(195, 125)), lr = keep("lr", P(733, 818)),
      ur = keep("ur", P(797, 188)), ll = keep("ll", P(130, 753)), tp = keep("t", P(576, 52)), bt = keep("bt", P(355, 880));
    return g.line(w, e) + g.line(ul, lr) + g.line(ur, ll) + g.line(tp, bt)
      + g.arc(O, e, ul, 230, { arrows: true }) + g.arc(O, ur, w, 118, { arrows: true })
      + g.arc(O, ll, bt, 222, { arrows: true }) + g.arc(O, bt, lr, 226, { arrows: true })
      + g.text(P(628, 226), "127°", 15) + g.text(P(412, 318), "140°", 15) + g.text(P(283, 715), "35°", 15) + g.text(P(510, 756), "가", 17);
  });

  const figT29 = draw([30, 22, 910, 665], 320, "두 직선과 한 선이 한 점에서 만나는 그림", g => {
    const { P, keep } = g, O = keep("O", P(460, 355));
    const w = keep("w", P(38, 355)), e = keep("e", P(902, 355)), ul = keep("ul", P(186, 31)), lr = keep("lr", P(716, 658)), ur = keep("ur", P(836, 134));
    return g.line(w, e) + g.line(ul, lr) + g.line(O, ur)
      + g.arc(O, ur, w, 104) + g.arc(O, e, ul, 56) + g.arc(O, ul, w, 36) + g.arc(O, e, ur, 80)
      + g.text(P(470, 216), "150°") + g.text(P(740, 290), "130°") + g.leader(P(676, 287), P(482, 301), P(560, 268))
      + g.text(P(318, 448), "㉠", 18) + g.text(P(622, 442), "㉡", 18)
      + g.leader(P(330, 412), P(424, 337), P(350, 338)) + g.leader(P(614, 408), P(538, 338), P(596, 340));
  });

  const figT210 = draw([35, 45, 915, 725], 300, "두 직선과 한 선이 한 점에서 만나는 그림", g => {
    const { P, keep } = g, O = keep("O", P(467, 458));
    const a = keep("g", P(127, 238)), c = keep("c", P(810, 680)), n = keep("n", P(88, 610)), r = keep("r", P(843, 306)), m = keep("m", P(658, 100));
    return g.line(a, c) + g.line(n, r) + g.line(O, m)
      + g.arc(O, m, a, 80) + g.arc(O, m, n, 58) + g.arc(O, n, c, 47) + g.arc(O, c, r, 92)
      + g.text(P(435, 330), "㉠", 17) + g.text(P(325, 455), "140°") + g.text(P(630, 476), "55°") + g.text(P(461, 556), "㉡", 17)
      + g.text(P(84, 216), "ㄱ") + g.text(P(854, 702), "ㄷ") + g.text(P(54, 626), "ㄴ") + g.text(P(886, 292), "ㄹ") + g.text(P(668, 68), "ㅁ");
  });

  const figT211 = draw([62, 45, 940, 735], 300, "두 직선과 한 선이 점 ㅇ에서 만나는 그림", g => {
    const { P, keep } = g, O = keep("O", P(468, 463));
    const a = keep("g", P(468, 110)), n = keep("n", P(127, 228)), r = keep("r", P(790, 691)), d = keep("d", P(128, 645)), m = keep("m", P(864, 263));
    return g.line(O, a) + g.line(n, r) + g.line(d, m)
      + g.arc(O, m, a, 56) + g.arc(O, d, r, 46)
      + g.text(P(540, 355), "㉮", 18) + g.text(P(459, 567), "㉯", 18)
      + g.text(P(470, 74), "ㄱ") + g.text(P(92, 198), "ㄴ") + g.text(P(904, 245), "ㅁ") + g.text(P(82, 664), "ㄷ") + g.text(P(834, 710), "ㄹ") + g.text(P(396, 464), "ㅇ");
  });

  /* ---------------- 개념탐구 3 예제·Mission ---------------- */
  /* 14개의 꼭짓점을 차례로 이은 닫힌 선 */
  const figT3 = draw([90, 40, 962, 938], 300, "작은 도형 4개가 선으로 이어진 그림", g => {
    const { P, keep } = g;
    const v = [[485, 62], [630, 135], [305, 392], [235, 368], [190, 325], [240, 257], [350, 238], [308, 828], [250, 918], [155, 918], [110, 778], [878, 556], [942, 800], [762, 830]].map((p, i) => keep(`V${i}`, P(...p)));
    const n = v.length;
    const arcs = v.map((p, i) => {
      const a = v[(i + n - 1) % n], b = v[(i + 1) % n];
      const small = FK.norm(dir(p, b) - dir(p, a)) <= 180;
      return g.arc(p, small ? a : b, small ? b : a, 22);
    }).join("");
    return g.path(v, true) + arcs;
  });

  const fig31 = draw([145, 45, 1020, 600], 310, "삼각형 ABC에서 두 각을 이등분한 선이 점 O에서 만나는 그림", g => {
    const { P, keep } = g;
    const A = keep("A", P(368, 112)), B = keep("B", P(200, 563)), C = keep("C", P(955, 565)), O = keep("O", P(447, 392));
    return g.path([A, B, C], true) + g.line(B, O) + g.line(O, C)
      + g.arc(A, B, C, 57) + g.arc(O, B, C, 45)
      + g.ring(P(242, 507), 2.8) + g.ring(P(264, 545), 2.8) + g.tri(P(843, 503), 3.2) + g.tri(P(835, 545), 3.2)
      + g.text(P(368, 72), "A", 18) + g.text(P(167, 566), "B", 18) + g.text(P(992, 566), "C", 18) + g.text(P(443, 353), "O", 18) + g.text(P(398, 210), "72°");
  });

  const fig32 = draw([30, 30, 1050, 618], 330, "삼각형 ㄱㄴㄷ에 수직인 선과 각을 이등분하는 선을 그은 그림", g => {
    const { P, keep } = g;
    const A = keep("A", P(547, 90)), B = keep("B", P(85, 557)), C = keep("C", P(990, 565)), D = keep("D", P(545, 561)), E = keep("E", P(733, 290));
    keep("O", P(546, 368));
    return g.path([A, B, C], true) + g.line(A, D) + g.line(B, E) + g.square(D, C, A, 25)
      + g.ring(P(146, 514), 2.2) + g.ring(P(163, 545), 2.2)
      + g.text(P(550, 52), "ㄱ") + g.text(P(48, 563), "ㄴ") + g.text(P(1030, 570), "ㄷ") + g.text(P(545, 596), "ㄹ") + g.text(P(782, 283), "ㅁ") + g.text(P(507, 420), "ㅇ");
  });

  const fig33 = draw([25, 25, 830, 740], 290, "안쪽에 두 점 ㄱ, ㄴ이 있는 도형", g => {
    const { P, keep } = g;
    const L = keep("L", P(40, 300)), T = keep("T", P(333, 45)), U = keep("U", P(712, 105)), E = keep("E", P(815, 447)), F = keep("F", P(650, 725)),
      G = keep("G", P(291, 361)), N = keep("N", P(525, 361)), H = keep("H", P(268, 680));
    return g.path([L, T, U, E, F, G, N, H], true)
      + g.arc(L, H, T, 40) + g.arc(T, L, U, 40) + g.arc(U, T, E, 42) + g.arc(E, U, F, 38) + g.arc(F, E, G, 58)
      + g.arc(H, N, L, 62) + g.arc(G, F, N, 66) + g.arc(N, G, H, 62)
      + g.text(P(166, 296), "100°") + g.text(P(390, 138), "130°") + g.text(P(640, 180), "116°") + g.text(P(708, 432), "132°") + g.text(P(648, 616), "75°") + g.text(P(290, 573), "70°")
      + g.text(P(254, 350), "ㄱ") + g.text(P(562, 350), "ㄴ");
  });

  const fig34 = draw([30, 60, 890, 918], 280, "여러 각을 표시한 도형", g => {
    const { P, keep } = g;
    const v = {
      T: P(455, 72), U: P(752, 192), E: P(876, 488), F: P(758, 783), Z: P(460, 905), V: P(459, 347),
      W: P(668, 572), X: P(125, 572), Y: P(420, 430), H: P(163, 782), L: P(42, 488), Q: P(163, 193)
    };
    Object.entries(v).forEach(([key, p]) => keep(key, p));
    const { T, U, E, F, Z, V, W, X, Y, H, L, Q } = v;
    return g.path([T, U, E, F, Z, V, W, X, Y, H, L, Q], true)
      + g.arc(T, Q, U, 55) + g.arc(U, T, E, 57) + g.arc(E, U, F, 56) + g.arc(F, E, Z, 57) + g.arc(Z, F, V, 62)
      + g.arc(V, Z, W, 72) + g.arc(W, V, X, 70) + g.arc(X, W, Y, 90) + g.arc(Y, X, H, 85)
      + g.arc(H, Y, L, 62) + g.arc(L, H, Q, 60) + g.arc(Q, L, T, 56);
  });

  const figT36 = draw([30, 20, 840, 685], 270, "삼각형 ㄱㄴㄷ의 안쪽 점 ㅇ과 세 꼭짓점을 이은 그림", g => {
    const { P, keep } = g;
    const A = keep("A", P(553, 75)), B = keep("B", P(90, 640)), C = keep("C", P(765, 636)), O = keep("O", P(490, 450));
    return g.path([A, B, C], true) + g.line(A, O) + g.line(B, O) + g.line(C, O)
      + g.cross(P(520, 141), 2.6) + g.cross(P(562, 148), 2.6) + g.ring(P(161, 588), 2.7) + g.ring(P(179, 620), 2.7) + g.tri(P(720, 574), 3.4) + g.tri(P(695, 616), 3.4)
      + g.text(P(556, 38), "ㄱ") + g.text(P(53, 654), "ㄴ") + g.text(P(808, 640), "ㄷ") + g.text(P(532, 431), "ㅇ");
  });

  const figT37 = draw([40, 12, 805, 785], 270, "삼각형의 두 밑각을 나눈 선을 그은 그림", g => {
    const { P, keep } = g;
    const B = keep("B", P(100, 748)), C = keep("C", P(735, 748)), D = keep("D", P(417, 634)), E = keep("E", P(417, 483)), A = keep("A", P(417, 199)), F = keep("F", P(341, 68));
    return g.line(B, C) + g.line(B, A) + g.line(F, C) + g.path([B, E, C]) + g.path([B, D, C])
      + g.arc(A, F, B, 36) + g.arc(E, B, C, 36) + g.arc(D, B, C, 38)
      + [P(149, 691), P(160, 716), P(168, 739)].map(p => g.ring(p, 2)).join("")
      + [P(684, 689), P(666, 711), P(657, 736)].map(p => g.cross(p, 2)).join("")
      + g.text(P(418, 712), "140°")
      + g.text(P(335, 36), "ㅂ") + g.text(P(444, 180), "ㄱ") + g.text(P(417, 452), "ㅁ") + g.text(P(417, 604), "ㄹ") + g.text(P(66, 757), "ㄴ") + g.text(P(776, 756), "ㄷ");
  });

  const figT38 = draw([25, 45, 1085, 745], 320, "각 ㉠과 꺾인 선의 각을 표시한 그림", g => {
    const { P, keep } = g;
    const O = keep("O", P(40, 716)), e = keep("e", P(1070, 724)), t = keep("t", P(832, 62)),
      p1 = keep("p1", P(650, 215)), p2 = keep("p2", P(750, 336)), p3 = keep("p3", P(627, 407)), p4 = keep("p4", P(765, 528)), p5 = keep("p5", P(652, 721));
    return g.line(O, e) + g.line(O, t) + g.path([p1, p2, p3, p4, p5]) + g.square(p1, O, p2, 30)
      + g.arc(O, e, p1, 90) + g.arc(p2, p1, p3, 46) + g.arc(p3, p4, p2, 50) + g.arc(p4, p3, p5, 46) + g.arc(p5, e, p4, 48)
      + g.text(P(206, 655), "㉠", 18) + g.text(P(630, 336), "80°") + g.text(P(745, 418), "70°") + g.text(P(612, 538), "100°") + g.text(P(778, 680), "60°");
  });

  const figT39 = draw([30, 20, 1005, 830], 330, "삼각형의 세 꼭짓점을 지나는 직선과 각을 표시한 그림", g => {
    const { P, keep } = g;
    const A = keep("A", P(597, 62)), B = keep("B", P(309, 697)), C = keep("C", P(840, 697)),
      a1 = keep("a1", P(283, 41)), a2 = keep("a2", P(930, 85)), b1 = keep("b1", P(42, 605)), b2 = keep("b2", P(546, 788)), c1 = keep("c1", P(660, 802)), c2 = keep("c2", P(990, 617));
    return g.face([A, B, C], "#d8d8d8") + g.path([A, B, C], true) + g.line(a1, a2) + g.line(b1, b2) + g.line(c1, c2)
      + g.arc(A, a1, B, 70) + g.arc(A, B, C, 96) + g.arc(A, C, a2, 70)
      + g.arc(B, A, b1, 50) + g.arc(B, C, A, 72) + g.arc(B, b2, C, 130)
      + g.arc(C, c2, A, 66) + g.arc(C, A, B, 70) + g.arc(C, B, c1, 108)
      + g.text(P(474, 128), "㉠", 17) + g.text(P(715, 140), "㉤", 17) + g.text(P(590, 232), "46°") + g.text(P(248, 610), "95°")
      + g.text(P(432, 628), "㉡", 17) + g.text(P(733, 630), "㉣", 17) + g.text(P(654, 750), "㉢", 17) + g.text(P(894, 586), "82°")
      + g.text(P(352, 795), "20°") + g.leader(P(426, 798), P(456, 731), P(522, 778));
  });

  const figT310 = draw([40, 40, 890, 962], 280, "각을 표시한 도형", g => {
    const { P, keep } = g;
    const T = keep("T", P(485, 60)), Q = keep("Q", P(148, 256)), L = keep("L", P(57, 573)), H = keep("H", P(356, 920)), W = keep("W", P(778, 621)),
      V = keep("V", P(312, 452)), Z = keep("Z", P(871, 944)), E = keep("E", P(871, 378));
    return g.path([T, Q, L, H, W, V, Z, E], true)
      + g.arc(T, Q, E, 75) + g.arc(Q, L, T, 70) + g.arc(L, H, Q, 72) + g.arc(H, W, L, 75) + g.arc(W, V, H, 80)
      + g.arc(V, Z, W, 122) + g.arc(E, T, Z, 76) + g.arc(Z, E, V, 88)
      + g.text(P(464, 196), "110°") + g.text(P(320, 325), "136°") + g.text(P(250, 560), "124°") + g.text(P(368, 788), "95°")
      + g.text(P(474, 404), "22°") + g.leader(P(516, 474), P(436, 521), P(505, 525))
      + g.text(P(702, 514), "55°") + g.leader(P(641, 545), P(692, 624), P(625, 612))
      + g.text(P(690, 396), "130°") + g.text(P(808, 808), "㉠", 18);
  });

  const figT311 = draw([65, 45, 1120, 985], 300, "삼각형 4개가 선으로 이어진 도형", g => {
    const { P, keep } = g;
    const v = [[147, 290], [85, 690], [1101, 376], [1060, 678], [630, 167], [990, 65], [410, 965], [740, 950]].map((p, i) => keep(`V${i}`, P(...p)));
    const [a, b, c, d, e, f, h, i] = v;
    const O = keep("O", P(711, 496));
    return g.path(v, true)
      + g.arc(a, b, i, 70) + g.arc(b, c, a, 55) + g.arc(c, b, d, 55) + g.arc(d, c, e, 72)
      + g.arc(e, d, f, 70) + g.arc(f, e, h, 60) + g.arc(h, i, f, 58) + g.arc(i, a, h, 68)
      + g.arc(O, b, h, 68) + g.text(P(576, 596), "40°");
  });

  /* ---------------- 예제 1-4, 개념탐구 2 본문, Mission 2(21쪽) ---------------- */
  const fig14 = draw([30, 25, 985, 760], 290, "6개의 직선이 한 점에서 만나는 그림", g => {
    const { P, keep } = g;
    keep("O", P(562, 369));
    const six = [[[827, 750], [340, 37]], [[976, 393], [36, 333]], [[880, 543], [256, 202]], [[972, 129], [95, 649]], [[727, 88], [362, 724]], [[559, 64], [564, 715]]];
    return six.map(([a, b], i) => g.line(keep(`A${i}`, P(...a)), keep(`B${i}`, P(...b)))).join("");
  });
  const figRulers = draw([55, 30, 1380, 425], 360, "직각삼각형 모양의 삼각자 2개", g => {
    const { P, keep } = g;
    const a = keep("a", P(68, 47)), b = keep("b", P(70, 408)), c = keep("c", P(426, 406));
    const d = keep("d", P(825, 95)), e = keep("e", P(827, 406)), f = keep("f", P(1362, 404));
    const hole = (x, y) => { const q = P(x, y); return `<circle cx="${q[0]}" cy="${q[1]}" r="${g.R(25)}" stroke-width="2.2"/>`; };
    return g.path([a, b, c], true) + g.path([d, e, f], true)
      + g.square(b, a, c, 38) + g.square(e, d, f, 37)
      + g.arc(a, b, c, 80) + g.arc(d, e, f, 60)
      + g.text(P(110, 172), "45°", 13) + g.text(P(874, 190), "60°", 14)
      + hole(185, 292) + hole(968, 292);
  });
  const figM2b = draw([20, 45, 1095, 745], 300, "직선 위의 한 점에서 반직선 3개를 그어 각 가, ㉠, ㉡, 각 나를 나타낸 그림", g => {
    const { P, keep } = g;
    const O = keep("O", P(556, 727)), w = keep("w", P(32, 726)), e = keep("e", P(1080, 731));
    const top = keep("top", P(558, 62)), mid = keep("mid", P(765, 95)), low = keep("low", P(890, 155));
    return g.line(w, e) + g.line(O, top) + g.line(O, mid) + g.line(O, low)
      + g.arc(O, top, w, 64) + g.arc(O, e, low, 65)
      + g.arc(O, mid, top, 100) + g.arc(O, low, mid, 120)
      + g.leader(P(494, 462), P(573, 624), P(590, 470))
      + g.leader(P(738, 490), P(609, 608), P(640, 505))
      + g.text(P(432, 464), "㉠", 18) + g.text(P(795, 487), "㉡", 18)
      + g.text(P(437, 655), "가", 20) + g.text(P(692, 657), "나", 20);
  });
  const frac = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}" style="display:inline-grid;grid-template-rows:auto auto;vertical-align:middle;text-align:center;line-height:1.2;margin:0 .1em;white-space:nowrap"><span style="border-bottom:1.35px solid currentColor;padding:0 .15em">${n}</span><span style="padding:0 .15em">${d}</span></span>`;
  const column = items => `<div style="margin-top:8px;line-height:1.65">${items.map(t => `<div style="white-space:nowrap">${t}</div>`).join("")}</div>`;

  const choices = items => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(11.5em,1fr));gap:6px 12px;margin-top:10px">${items.map(t => `<span style="white-space:nowrap">${t}</span>`).join("")}</div>`;

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, {
    "4-1-u2-t1": {
      prompt: `도서관 (점 ㄱ), 마트 (점 ㄴ), 선호네 집 (점 ㄷ) 위치를 선으로 이어 삼각형 ㄱㄴㄷ을 만들려고 한다. 삼각형의 세 각 사이에는 다음과 같은 관계가 있다. 선호네 집의 위치를 나타내는 점을 그림 지도에서 찾아 ○표 하여라.<div style="margin:12px auto 0;padding:6px 12px;border:1px solid #444;border-radius:10px;width:fit-content;max-width:100%;box-sizing:border-box">• 각 ㄱㄴㄷ은 각 ㄴㄷㄱ보다 35° 작습니다.<br>• 각 ㄷㄱㄴ은 각 ㄴㄷㄱ보다 50° 큽니다.</div>${map(false)}`,
      answer: "도서관의 오른쪽 아래에 있는 점(○표)",
      answerVisual: map(true),
      solution: "각 ㄴㄷㄱ을 기준으로 하면 각 ㄱㄴㄷ은 35° 작고, 각 ㄷㄱㄴ은 50° 큽니다.<br>삼각형의 세 각의 합은 180°이므로 각 ㄴㄷㄱ의 3배는 180° + 35° − 50° = 165°입니다.<br>각 ㄴㄷㄱ은 165° ÷ 3 = 55°, 각 ㄱㄴㄷ은 55° − 35° = 20°, 각 ㄷㄱㄴ은 55° + 50° = 105°입니다.<br>점 ㄱ에서 잰 각이 105°이고 점 ㄴ에서 잰 각이 20°인 점은 도서관의 오른쪽 아래에 있는 점입니다."
    },
    "4-1-u2-t1-2": {
      prompt: `오른쪽 그림과 같이 직선 ㄱㅂ 위에 같은 크기의 각 5개를 그렸다. 찾을 수 있는 크고 작은 예각은 모두 몇 개인가?${fig11}`,
      answer: "9개",
      solution: "평각 180°를 똑같이 5개로 나누었으므로 작은 각 하나는 180° ÷ 5 = 36°입니다.<br>예각은 90°보다 작은 각이므로 작은 각 1개짜리(36°)와 2개짜리(72°)만 예각입니다.<br>1개짜리 각은 5개, 2개짜리 각은 4개이므로 예각은 모두 5 + 4 = 9(개)입니다."
    },
    "4-1-u2-t1-3": {
      prompt: `오른쪽 그림에서 찾을 수 있는 둔각의 개수가 최대일 때, 크고 작은 둔각은 모두 몇 개인가?${fig12}`,
      answer: "8개",
      solution: "세로선과 직선은 직각으로 만납니다. 세로선의 같은 쪽에 있는 두 선으로 만든 각은 90°보다 클 수 없습니다.<br>그러므로 둔각은 세로선의 왼쪽 선 하나와 오른쪽 선 하나를 골라야 생깁니다.<br>왼쪽에 3개, 오른쪽에 3개의 선이 있으므로 고르는 방법은 3 × 3 = 9(가지)입니다.<br>직선의 양쪽을 고른 각은 180°(평각)이므로 빼면, 둔각은 가장 많을 때 9 − 1 = 8(개)입니다."
    },
    "4-1-u2-t1-4": {
      prompt: `다음 보기 중에서 항상 옳은 것을 모두 골라라.${choices(["① (예각)+(예각)=(둔각)", "② (둔각)−(예각)=(예각)", "③ (예각)+(둔각)&gt;(평각)", "④ (평각)−(둔각)=(예각)", "⑤ (직각)+(예각)=(둔각)", "⑥ (둔각)−(예각)&gt;(직각)"])}`,
      answer: "④, ⑤",
      solution: "① 30° + 40° = 70°처럼 두 예각의 합이 예각일 수 있습니다.<br>② 170° − 10° = 160°처럼 차가 둔각일 수 있습니다.<br>③ 10° + 100° = 110°처럼 합이 180°보다 작을 수 있습니다.<br>④ 둔각은 90°보다 크고 180°보다 작으므로 180°에서 둔각을 빼면 항상 90°보다 작은 예각입니다.<br>⑤ 90°에 예각을 더하면 항상 90°보다 크고 180°보다 작은 둔각입니다.<br>⑥ 100° − 60° = 40°처럼 차가 90°보다 작을 수 있습니다.<br>따라서 항상 옳은 것은 ④, ⑤입니다."
    },
    "4-1-u2-t1-5": {
      prompt: `오른쪽 그림과 같이 6개의 직선이 한 점에서 만날 때, 생기는 맞꼭지각은 모두 몇 쌍인가?${fig14}`,
      answer: "30쌍",
      solution: "직선 2개가 만나면 맞꼭지각이 2쌍 생깁니다.<br>직선 6개에서 2개를 고르는 방법은 5 + 4 + 3 + 2 + 1 = 15(가지)입니다.<br>고를 때마다 2쌍씩 생기므로 맞꼭지각은 모두 15 × 2 = 30(쌍)입니다."
    },
    "4-1-u2-t1-8": {
      prompt: `다음 보기 중에서 옳지 않은 것을 모두 골라라.${column(["① (평각) − (예각) = (둔각)", "② (예각) + (둔각) = (평각)", "③ (직각) + (예각) = (둔각)", "④ (둔각) − (예각) = (직각)", "⑤ (평각) − (둔각) = (예각)", "⑥ (둔각) + (둔각) = (평각)", "⑦ (직각) − (예각) = (예각)", "⑧ (예각) + (예각) = (직각)", "⑨ (예각) + (예각) &gt; (직각)", "⑩ (예각) + (예각) &lt; (직각)"])}`,
      answer: "②, ④, ⑥, ⑧, ⑨, ⑩",
      solution: "①, ③, ⑤, ⑦은 어떤 각을 넣어도 항상 옳습니다.<br>② 10° + 100° = 110°처럼 평각이 아닐 수 있습니다.<br>④ 150° − 20° = 130°처럼 직각이 아닐 수 있습니다.<br>⑥ 둔각 2개의 합은 180°보다 크므로 평각이 될 수 없습니다.<br>⑧, ⑨ 20° + 30° = 50°처럼 합이 직각보다 작을 수 있습니다.<br>⑩ 60° + 70° = 130°처럼 합이 직각보다 클 수 있습니다.<br>따라서 옳지 않은 것은 ②, ④, ⑥, ⑧, ⑨, ⑩입니다."
    },
    "4-1-u2-t1-6": {
      prompt: `다음 그림은 직선을 크기가 같은 8개의 각으로 나눈 것이다. 그림에서 찾을 수 있는 예각은 모두 몇 개인가?${figM1}`,
      answer: "21개",
      solution: "직선이 이루는 180°를 8개로 똑같이 나누었으므로 작은 각 4개를 모으면 90°(직각)입니다.<br>그러므로 예각은 작은 각 1개, 2개, 3개로 이루어진 각입니다.<br>1개짜리는 8개, 2개짜리는 7개, 3개짜리는 6개이므로 모두 8 + 7 + 6 = 21(개)입니다."
    },
    "4-1-u2-t1-7": {
      prompt: `다음 그림에서 찾을 수 있는 예각의 개수가 최대일 때, 예각은 모두 몇 개인가?${figM2}`,
      answer: "8개",
      solution: "작은 각을 왼쪽부터 ①, ②, ③, ④, ⑤라고 하면 직각 표시에서 ② + ③ = 90°이고, ① + ④ + ⑤ = 90°입니다.<br>작은 각 ①~⑤ 5개는 모두 예각입니다.<br>④ + ⑤는 90°보다 작고, ③ + ④도 90°보다 작게 할 수 있습니다.<br>① + ②가 예각이려면 ①이 ③보다 작아야 하고, ③ + ④ + ⑤가 예각이려면 ③이 ①보다 작아야 하므로 둘 중 하나만 예각이 됩니다.<br>나머지 각은 90°이거나 90°보다 크므로 예각은 가장 많을 때 5 + 2 + 1 = 8(개)입니다."
    },
    "4-1-u2-t1-9": {
      prompt: `다음 그림은 직각을 4개의 선분으로 나눈 것이다. 그림에서 찾을 수 있는 예각은 모두 몇 개인가?${figM4}`,
      answer: "14개",
      solution: "직각을 선분 4개로 나누면 작은 각이 5개 생깁니다.<br>작은 각 1개짜리는 5개, 2개짜리는 4개, 3개짜리는 3개, 4개짜리는 2개입니다.<br>작은 각 5개를 모두 합친 각은 직각이므로 예각이 아닙니다.<br>따라서 예각은 5 + 4 + 3 + 2 = 14(개)입니다."
    },
    "4-1-u2-t1-10": {
      prompt: `다음 그림은 선분 ㄱㄴ 위의 한 점 ㄷ에서 5개의 선분 ㄷㄹ, ㄷㅁ, ㄷㅂ, ㄷㅅ, ㄷㅇ을 그은 것이다. 그림에서 180°보다 작은 각은 모두 몇 개인가?${figM5}`,
      answer: "20개",
      solution: "점 ㄷ에서 나간 선분은 ㄷㄱ, ㄷㄹ, ㄷㅁ, ㄷㅂ, ㄷㄴ, ㄷㅅ, ㄷㅇ으로 7개입니다.<br>선분 2개를 고르는 방법은 6 + 5 + 4 + 3 + 2 + 1 = 21(가지)입니다.<br>두 선분을 고를 때마다 180°보다 작은 각이 1개 생기지만, ㄷㄱ과 ㄷㄴ을 고르면 180°입니다.<br>따라서 180°보다 작은 각은 21 − 1 = 20(개)입니다."
    },
    "4-1-u2-t1-11": {
      prompt: `다음 그림과 같이 7개의 직선이 한 점에서 만날 때, 생기는 맞꼭지각은 모두 몇 쌍인가?${figM6}`,
      answer: "42쌍",
      solution: "직선 2개를 고르면 맞꼭지각이 2쌍 생깁니다.<br>작은 각 여러 개를 합친 각의 맞꼭지각도 두 직선을 고른 것으로 한 번씩 셀 수 있습니다.<br>직선 7개에서 2개를 고르는 방법은 6 + 5 + 4 + 3 + 2 + 1 = 21(가지)입니다.<br>따라서 맞꼭지각은 모두 21 × 2 = 42(쌍)입니다."
    },
    "4-1-u2-t2": {
      prompt: `오른쪽 그림과 같은 삼각자 2개가 있다. 두 삼각자를 모서리가 일치하도록 포개거나 모서리끼리 맞대어서 형성할 수 있는 180° 이하의 각도를 모두 구하여라.${figRulers}`,
      answer: "15°, 30°, 45°, 60°, 75°, 90°, 105°, 120°, 135°, 150°, 180°",
      solution: "삼각자의 각은 45°, 45°, 90°와 30°, 60°, 90°입니다.<br>두 삼각자를 맞대면 각의 합이 생깁니다: 75°, 105°, 135°, 120°, 150°, 180°<br>두 삼각자를 포개면 각의 차가 생깁니다: 15°, 30°, 45°, 60°<br>삼각자의 각 90°도 그대로 만들 수 있습니다.<br>따라서 15°, 30°, 45°, 60°, 75°, 90°, 105°, 120°, 135°, 150°, 180°입니다."
    },
    "4-1-u2-t2-2": {
      prompt: `세 각이 모두 60°인 삼각형 모양의 색종이 3장을 오른쪽 그림과 같이 15°씩 겹치게 이어 붙였다. 각 ㄱㄴㄷ의 각도를 구하여라.${fig21}`,
      answer: "150°",
      solution: "색종이 3장의 점 ㄴ에 모인 각을 더하면 60° × 3 = 180°입니다.<br>겹친 곳은 2군데이고 15°씩이므로 겹친 각은 15° × 2 = 30°입니다.<br>따라서 각 ㄱㄴㄷ은 180° − 30° = 150°입니다."
    },
    "4-1-u2-t2-3": {
      prompt: `오른쪽 그림에서 표시된 각 ㉠, 각 ㉡, 각 ㉢의 크기를 각각 구하여라.${fig22}`,
      answer: "㉠ 100°, ㉡ 150°, ㉢ 230°",
      solution: "가로선과 세로선은 직각으로 만나므로 왼쪽 위로 간 선과 세로선 사이의 각은 90° − 30° = 60°입니다.<br>㉠ = 60° + 40° = 100°입니다.<br>오른쪽 위로 간 선과 오른쪽 가로선 사이의 각은 90° − 40° = 50°이므로 ㉡ = 100° + 50° = 150°입니다.<br>㉢은 왼쪽 가로선에서 아래로 돌아 잰 각이므로 180° + 50° = 230°입니다."
    },
    "4-1-u2-t2-4": {
      prompt: `오른쪽 그림에서 각 가나라는 직각이고, 각 가나마의 크기는 각 라나마의 크기의 4배이고, 각 마나다의 크기는 각 마나바의 크기의 5배일 때, 각 라나바의 크기는 몇 도인가?${fig23}`,
      answer: "42°",
      solution: "각 가나마는 직각 가나라(90°)와 각 라나마를 합한 각입니다.<br>각 가나마가 각 라나마의 4배이므로 90°는 각 라나마의 3배이고, 각 라나마는 90° ÷ 3 = 30°입니다.<br>각 마나다는 180° − (90° + 30°) = 60°이고, 각 마나바는 60° ÷ 5 = 12°입니다.<br>따라서 각 라나바는 30° + 12° = 42°입니다."
    },
    "4-1-u2-t2-5": {
      prompt: `오른쪽 도형에서 ㉠과 ㉡의 각도의 차를 구하여라.<br>(단, 점 ㄱ과 점 ㄴ, 점 ㄷ과 점 ㄹ을 이은 선은 각각 직선이다.)${fig24}`,
      answer: "19°",
      solution: "직선 ㄷㄹ과 직선 ㄱㄴ이 만난 곳에서 점 ㄷ 쪽과 점 ㄴ 쪽 사이의 각은 88° + 32° = 120°입니다.<br>마주 보는 각은 크기가 같으므로 ㉠ + 41° = 120°이고, ㉠ = 79°입니다.<br>직선 ㄷㄹ 위에서 ㉡ = 180° − 120° = 60°입니다.<br>따라서 두 각도의 차는 79° − 60° = 19°입니다."
    },
    "4-1-u2-t2-6": {
      prompt: `다음 도형에서 ㉠의 각도를 구하여라. (단, 점 ㄱ과 점 ㄴ, 점 ㄷ과 점 ㄹ을 이은 선은 각각 직선이다.)${figT26}`,
      answer: "111°",
      solution: "직선 ㄱㄴ의 왼쪽에서 점 ㄹ 쪽 선과 점 ㄴ 쪽 선 사이의 각은 180° − 89° − 48° = 43°입니다.<br>마주 보는 각은 크기가 같으므로 점 ㄱ 쪽 선과 점 ㄷ 쪽 선 사이의 각도 43°입니다.<br>직선 ㄱㄴ의 오른쪽에서 ㉠ = 180° − 43° − 26° = 111°입니다."
    },
    "4-1-u2-t2-7": {
      prompt: `다음 그림에서 각 ㉠의 크기는 각 가의 ${frac(1, 5)}이고, 각 ㉡의 크기는 각 나의 ${frac(1, 5)}이다. 각 ㉠과 각 ㉡의 크기의 합을 구하여라.${figM2b}`,
      answer: "30°",
      solution: "각 가는 각 ㉠의 5배이고, 각 나는 각 ㉡의 5배입니다.<br>그러므로 각 가와 각 나의 합은 각 ㉠과 각 ㉡의 합의 5배입니다.<br>직선 위의 각은 각 가, ㉠, ㉡, 각 나를 모두 합한 것이므로 180°는 ㉠ + ㉡의 6배입니다.<br>따라서 ㉠ + ㉡ = 180° ÷ 6 = 30°입니다."
    },
    "4-1-u2-t2-8": {
      prompt: `다음 그림에서 각 가의 크기를 구하여라.${figT28}`,
      answer: "52°",
      solution: "140°인 각의 옆 각은 180° − 140° = 40°이므로, 오른쪽 위로 간 선은 오른쪽 가로선과 40°를 이룹니다.<br>왼쪽 위로 간 선과 오른쪽 위로 간 선 사이의 각은 127° − 40° = 87°입니다.<br>마주 보는 각은 크기가 같으므로 아래쪽에서 35° + (각 가) = 87°입니다.<br>따라서 각 가 = 87° − 35° = 52°입니다."
    },
    "4-1-u2-t2-9": {
      prompt: `다음 도형에서 두 각 ㉠과 ㉡의 크기의 합을 구하여라.${figT29}`,
      answer: "80°",
      solution: "㉠과 130°인 각을 합하면 가로 직선이 이루는 각이므로 ㉠ = 180° − 130° = 50°입니다.<br>150°인 각과 ㉡을 합해도 180°이므로 ㉡ = 180° − 150° = 30°입니다.<br>따라서 ㉠ + ㉡ = 50° + 30° = 80°입니다."
    },
    "4-1-u2-t2-10": {
      prompt: `다음 그림에서 ㉠과 ㉡의 각도의 차를 구하여라.${figT210}`,
      answer: "40°",
      solution: "55°와 마주 보는 각, 곧 점 ㄱ 쪽 선과 점 ㄴ 쪽 선 사이의 각도 55°입니다.<br>140°인 각은 이 55°와 ㉠을 합한 각이므로 ㉠ = 140° − 55° = 85°입니다.<br>㉡은 55°와 합하여 180°가 되므로 ㉡ = 180° − 55° = 125°입니다.<br>따라서 두 각도의 차는 125° − 85° = 40°입니다."
    },
    "4-1-u2-t2-11": {
      prompt: `다음 그림에서 각 ㄱㅇㄹ의 크기가 125°일 때 ㉮와 ㉯의 각도의 차를 구하여라.${figT211}`,
      answer: "55°",
      solution: "각 ㄱㅇㄹ은 ㉮와 각 ㅁㅇㄹ을 합한 각이므로 각 ㅁㅇㄹ = 125° − ㉮입니다.<br>직선 ㄷㅁ 위에서 ㉯와 각 ㅁㅇㄹ의 합은 180°이므로 ㉯ = 180° − 125° + ㉮ = 55° + ㉮입니다.<br>따라서 ㉮와 ㉯의 각도의 차는 55°입니다."
    },
    "4-1-u2-t3": {
      prompt: `오른쪽 그림에서 표시된 각들의 크기의 합을 구하여라.${figT3}`,
      answer: "1440°",
      solution: "바깥쪽에 생긴 작은 도형은 삼각형, 육각형, 오각형, 사각형입니다.<br>네 도형의 모든 각의 합은 180° + 720° + 540° + 360° = 1800°입니다.<br>표시하지 않은 각 4개는 가운데에 생긴 사각형의 네 각과 각각 마주 보는 각이므로 합이 360°입니다.<br>따라서 표시된 각들의 합은 1800° − 360° = 1440°입니다."
    },
    "4-1-u2-t3-2": {
      prompt: `오른쪽 그림과 같이 선분 <i>OB</i>와 선분 <i>OC</i>는 각 <i>B</i>와 각 <i>C</i>의 이등분선이고 각 <i>A</i>는 72°일 때, 각 <i>BOC</i>의 크기를 구하여라.${fig31}`,
      answer: "126°",
      solution: "삼각형 ABC에서 각 B와 각 C의 합은 180° − 72° = 108°입니다.<br>선분 OB와 OC가 두 각을 반씩 나누므로 ○ + △ = 108° ÷ 2 = 54°입니다.<br>삼각형 OBC에서 각 BOC = 180° − 54° = 126°입니다."
    },
    "4-1-u2-t3-3": {
      prompt: `오른쪽 그림에서 각 ㄴㄱㄷ은 87°, 각 ㄱㄴㄷ은 46°일 때, 각 ㄹㄱㄷ과 각 ㄴㅇㄹ의 크기의 합은 몇 도인가?${fig32}`,
      answer: "110°",
      solution: "삼각형 ㄱㄴㄷ에서 각 ㄱㄷㄴ = 180° − 87° − 46° = 47°입니다.<br>삼각형 ㄱㄹㄷ에서 각 ㄹㄱㄷ = 180° − 90° − 47° = 43°입니다.<br>○ 표시한 두 각은 같으므로 각 ㅇㄴㄹ = 46° ÷ 2 = 23°입니다.<br>삼각형 ㅇㄴㄹ에서 각 ㄴㅇㄹ = 180° − 90° − 23° = 67°입니다.<br>따라서 두 각의 합은 43° + 67° = 110°입니다."
    },
    "4-1-u2-t3-4": {
      prompt: `오른쪽 그림에서 각 ㄱ과 각 ㄴ의 크기의 합을 구하여라.${fig33}`,
      answer: "97°",
      solution: "70°인 꼭짓점과 75°인 꼭짓점을 이으면 육각형이 되고, 육각형의 여섯 각의 합은 720°입니다.<br>두 선이 만나는 곳의 위아래 삼각형은 마주 보는 각이 같으므로, 각 ㄱ과 각 ㄴ의 합은 새로 이은 선 쪽에 생긴 두 각의 합과 같습니다.<br>따라서 각 ㄱ + 각 ㄴ = 720° − (100° + 130° + 116° + 132° + 75° + 70°) = 720° − 623° = 97°입니다."
    },
    "4-1-u2-t3-5": {
      prompt: `오른쪽 그림에서 표시한 각들의 크기를 모두 더하면 몇 도인가?${fig34}`,
      answer: "1080°",
      solution: "아래의 두 꼭짓점을 이으면 팔각형이 되고, 팔각형의 여덟 각의 합은 180° × 6 = 1080°입니다.<br>새로 이은 선 때문에 아래의 두 꼭짓점에 각이 하나씩 더 생깁니다.<br>이 두 각의 합은, 마주 보는 각이 같으므로 안쪽 두 삼각형에 표시한 각 4개의 합과 같습니다.<br>따라서 표시한 각들의 합은 팔각형의 각의 합과 같은 1080°입니다."
    },
    "4-1-u2-t3-6": {
      prompt: `다음 그림에서 같은 기호는 같은 각도를 나타낸다. 각 ㄱ의 크기는 60°, 각 ㄴ은 각 ㄷ의 크기보다 20° 작을 때, 각 ㄱㅇㄷ의 크기를 구하여라.${figT36}`,
      answer: "115°",
      solution: "삼각형 ㄱㄴㄷ에서 각 ㄴ + 각 ㄷ = 180° − 60° = 120°입니다.<br>각 ㄴ이 각 ㄷ보다 20° 작으므로 각 ㄷ = (120° + 20°) ÷ 2 = 70°, 각 ㄴ = 50°입니다.<br>× 한 개는 60° ÷ 2 = 30°, △ 한 개는 70° ÷ 2 = 35°입니다.<br>삼각형 ㄱㅇㄷ에서 각 ㄱㅇㄷ = 180° − 30° − 35° = 115°입니다."
    },
    "4-1-u2-t3-7": {
      prompt: `다음 도형에서 각 ㅂㄱㄴ과 각 ㄴㅁㄷ의 크기를 구하여라.${figT37}`,
      answer: "각 ㅂㄱㄴ 120°, 각 ㄴㅁㄷ 100°",
      solution: "삼각형 ㄹㄴㄷ에서 ○ 한 개와 × 한 개의 합은 180° − 140° = 40°입니다.<br>삼각형 ㅁㄴㄷ의 두 밑각에는 ○와 ×가 2개씩 있으므로 각 ㄴㅁㄷ = 180° − 40° × 2 = 100°입니다.<br>삼각형 ㄱㄴㄷ의 두 밑각의 합은 40° × 3 = 120°이므로 각 ㄴㄱㄷ = 180° − 120° = 60°입니다.<br>직선 ㅂㄷ 위에서 각 ㅂㄱㄴ = 180° − 60° = 120°입니다."
    },
    "4-1-u2-t3-8": {
      prompt: `다음 그림에서 각 ㉠의 크기를 구하여라.${figT38}`,
      answer: "40°",
      solution: "㉠의 꼭짓점과 꺾인 점들을 이은 도형은 육각형이고, 육각형의 여섯 각의 합은 720°입니다.<br>60° 옆의 안쪽 각은 180° − 60° = 120°입니다.<br>70°인 꼭짓점은 안으로 들어가 있으므로 도형의 안쪽 각은 360° − 70° = 290°입니다.<br>따라서 ㉠ = 720° − (120° + 100° + 290° + 80° + 90°) = 40°입니다."
    },
    "4-1-u2-t3-9": {
      prompt: `다음 그림에서 ㉠,㉡,㉢,㉣,㉤의 각도의 합을 구하여라.${figT39}`,
      answer: "297°",
      solution: "위쪽 직선에서 ㉠ + ㉤ = 180° − 46° = 134°입니다.<br>왼쪽 아래 직선에서 ㉡ = 180° − 95° − 20° = 65°입니다.<br>삼각형의 세 각의 합에서 ㉣ = 180° − 46° − 65° = 69°입니다.<br>오른쪽 아래 직선에서 ㉢ = 180° − 82° − 69° = 29°입니다.<br>따라서 다섯 각의 합은 134° + 65° + 29° + 69° = 297°입니다."
    },
    "4-1-u2-t3-10": {
      prompt: `다음 도형에서 ㉠은 몇 도인지 구하여라.${figT310}`,
      answer: "48°",
      solution: "95°인 꼭짓점과 ㉠의 꼭짓점을 이으면 육각형이 되고, 육각형의 여섯 각의 합은 720°입니다.<br>두 선이 만나는 곳의 마주 보는 각이 같으므로, 새로 이은 선 쪽에 생긴 두 각의 합은 22° + 55° = 77°입니다.<br>따라서 ㉠ = 720° − (110° + 136° + 124° + 95° + 130° + 77°) = 720° − 672° = 48°입니다."
    },
    "4-1-u2-t3-11": {
      prompt: `다음 그림에서 표시된 40°를 제외한 8개의 각의 크기의 합은 몇 도인가?${figT311}`,
      answer: "440°",
      solution: "바깥쪽 삼각형 4개의 세 각을 모두 더하면 180° × 4 = 720°입니다.<br>40°가 있는 가운데 삼각형에서 나머지 두 각의 합은 180° − 40° = 140°입니다.<br>40°와 마주 보는 각이 있는 작은 삼각형에서도 나머지 두 각의 합은 140°입니다.<br>이 네 각은 바깥쪽 삼각형 4개의 표시하지 않은 각과 마주 보므로 크기가 같습니다.<br>따라서 8개의 각의 합은 720° − 140° × 2 = 440°입니다."
    }
  });
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 2단원 4~6유형(24~29쪽) 교재 원문.
// 평면도형 좌표는 교재 쪽(150dpi) 좌표를 바탕으로 하고, 각도는 지문·그림의 수와 정확히 맞게 계산해 놓는다.
// 각 그림의 점은 data-pts 에 남겨 원문 판서(advisor/boards-o-sim-u2b.js)가 읽는다.
// 답은 계산값이다(답안 책은 공식 정답지가 아니다. 예제 5-2는 손글씨 130°, 예제 6-4는 1:30과 다르다).
(function (root) {
  "use strict";
  const K = root.HSE_FIGURE_KIT;
  if (!K) return;
  const INK = "#222", F = 16, RAD = Math.PI / 180;
  const n = v => Math.round(v * 10) / 10;
  const xy = p => `${n(p[0])} ${n(p[1])}`;
  const at = (p, deg, len) => [p[0] + len * Math.cos(deg * RAD), p[1] - len * Math.sin(deg * RAD)];
  const dir = (v, p) => K.norm(Math.atan2(v[1] - p[1], p[0] - v[0]) / RAD);
  /* p에서 a° 방향 직선과 q에서 b° 방향 직선의 교점 */
  const meet = (p, a, q, b) => {
    const u = [Math.cos(a * RAD), -Math.sin(a * RAD)], w = [Math.cos(b * RAD), -Math.sin(b * RAD)];
    const t = ((q[0] - p[0]) * w[1] - (q[1] - p[1]) * w[0]) / (u[0] * w[1] - u[1] * w[0]);
    return [p[0] + t * u[0], p[1] + t * u[1]];
  };
  const cross = (a, b, c, d) => meet(a, dir(a, b), c, dir(c, d));

  const line = (a, b, { w = 1.4, dash = "" } = {}) =>
    `<line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const lines = (list, o) => list.map(([a, b]) => line(a, b, o)).join("");
  const dashed = (a, b, o) => line(a, b, Object.assign({ dash: "5 4" }, o));
  const fill = (pts, color = "#dcdcdc") => `<polygon points="${pts.map(p => `${n(p[0])},${n(p[1])}`).join(" ")}" fill="${color}" stroke="none"/>`;
  const path = (d, { w = 1.1, dash = "", color = "none" } = {}) =>
    `<path d="${d}" fill="${color}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const ring = (c, r, { w = 1.2, dash = "", color = "none", ink = INK } = {}) =>
    `<circle cx="${n(c[0])}" cy="${n(c[1])}" r="${r}" fill="${color}" stroke="${ink}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const word = (x, y, s, size = F) => K.text(x, y, s, { font: size });
  /* 각 표시: 꼭짓점 v, 두 변 위의 점 a·b (작은 쪽 각) */
  const mark = (v, a, b, o = {}) => {
    let from = dir(v, a), to = dir(v, b);
    if (K.norm(to - from) > 180) [from, to] = [to, from];
    return K.angleMark(Object.assign({ v, from, to, font: F, width: 1 }, o));
  };
  const right = (v, a, b, size = 10) => K.rightMark({ v, a: dir(v, a), b: dir(v, b), size, width: 1 });
  /* from → tip 방향의 화살촉 */
  const head = (from, tip, size = 7) => {
    const a = dir(tip, from);
    return `<path d="M${xy(tip)}L${xy(at(tip, a + 22, size))}L${xy(at(tip, a - 22, size))}Z" fill="${INK}" stroke="none"/>`;
  };
  /* 글자에서 각으로 가는 휜 이음선(원본에 화살촉이 있으면 arrow) */
  const lead = (from, ctrl, to, arrow = false) =>
    path(`M${xy(from)}Q${xy(ctrl)} ${xy(to)}`, { w: .9 }) + (arrow ? head(ctrl, to, 6) : "");

  const svg = (key, [x0, y0, x1, y1], aria, body, pts, { scale = 1.15, style = "margin:8px auto 2px", target = false } = {}) => {
    const w = x1 - x0, h = y1 - y0;
    const data = pts ? ` data-pts='${JSON.stringify(pts, (k, v) => (typeof v === "number" ? n(v) : v))}'` : "";
    return `<svg viewBox="${x0} ${y0} ${w} ${h}" style="width:100%;max-width:${Math.round(w * scale)}px;height:auto;display:block;${style}" role="img" aria-label="${aria}" data-fig="${key}"${target ? " data-board-target" : ""}${data}>${body}</svg>`;
  };
  const p = text => `<p style="word-break:keep-all;margin:0 0 4px">${text}</p>`;
  const sol = (...list) => list.join("<br>");
  const items = {};

  /* ===== 개념탐구 4 · 24쪽 ===== */
  {
    const B = [842.5, 449], C = [1048.8, 449];
    const D = meet(B, 49.3, C, 92.3), M = meet(B, 60.8, C, 112.8), A = meet(B, 72.3, C, 133.3);
    const Fp = cross(A, C, B, M), S = cross(A, C, B, D), O = cross(M, C, B, D);
    const body = lines([[B, C], [A, B], [A, C], [B, M], [M, C], [B, D], [D, C]])
      + mark(A, B, C, { r: 25, label: "61°", labelAt: [842, 334] }) + lead([861, 336], [903, 346], [893.5, 312], true)
      + mark(D, B, C, { r: 29, label: "43°", labelAt: [1017, 277] })
      + mark(M, B, C, { r: 24, label: "㉠", labelAt: [959.5, 285] })
      + word(890, 270, "ㄱ") + word(834, 462, "ㄴ") + word(1055, 462, "ㄷ") + word(1039.5, 208, "ㄹ") + word(961, 228, "ㅁ")
      + word(917, 286, "ㅂ") + word(942.5, 357, "ㅅ") + word(980, 313, "ㅇ");
    items["4-1-u2-t4"] = {
      prompt: p("오른쪽 도형에서 각 ㄱㄴㅁ와 각 ㅁㄴㄹ의 크기가 같고, 각 ㄱㄷㅁ과 각 ㅁㄷㄹ의 크기가 같을 때, ㉠은 몇 도인지 구하여라.")
        + svg("t4", [800, 198, 1064, 474], "삼각형 세 개가 밑변 ㄴㄷ을 함께 쓰는 도형", body, { A, B, C, D, M, F: Fp, S, O }),
      answer: "52°",
      solution: sol("각 ㄱㄴㅁ과 각 ㅁㄴㄹ은 크기가 같으므로 ●, 각 ㄱㄷㅁ과 각 ㅁㄷㄹ은 ×라 합니다.",
        "점 ㅂ에서 마주 보는 각이 같으므로 두 삼각형의 나머지 두 각의 합이 같습니다. 61° + ● = ㉠ + ×",
        "점 ㅇ에서도 마찬가지입니다. 43° + × = ㉠ + ●",
        "두 식을 더하면 61° + 43° + ● + × = ㉠ + ㉠ + ● + ×이므로 ㉠ + ㉠ = 104°입니다.",
        "따라서 ㉠ = 104° ÷ 2 = 52°입니다.")
    };
  }
  /* 예제 4-1 */
  {
    const L = [863, 903.5], Mb = [981.5, 903.5], Rr = [1071, 903.5];
    const T = meet(L, 45, Mb, 70), U = meet(Rr, 150, Mb, 135);
    const body = fill([L, T, Mb]) + fill([U, Rr, Mb]) + lines([[L, Rr], [L, T], [T, Mb], [U, Mb], [U, Rr]])
      + mark(L, Rr, T, { r: 27, label: "45°", labelAt: [915, 888] })
      + mark(Rr, L, U, { r: 37, label: "30°", labelAt: [1018, 891] })
      + mark(U, Mb, Rr, { r: 45, label: "15°", labelAt: [932, 796] }) + lead([928, 805], [924, 818], at(U, -37.5, 47))
      + mark(T, L, Mb, { r: 43, label: "25°", labelAt: [1070, 786] }) + lead([1054, 788], [1043, 786], at(T, 238, 45))
      + mark(Mb, U, T, { r: 22, label: "㉠", labelAt: [977.5, 868] });
    items["4-1-u2-t4-2"] = {
      prompt: p("오른쪽 그림에서 각 ㉠의 크기를 구하여라.")
        + svg("t4-2", [852, 706, 1090, 912], "색칠한 두 삼각형이 겹쳐진 도형", body, { L, M: Mb, R: Rr, T, U }),
      answer: "65°",
      solution: sol("45°와 25°가 있는 삼각형에서 밑변 위의 꼭짓점의 각은 180° − 45° − 25° = 110°입니다.",
        "15°와 30°가 있는 삼각형에서 밑변 위의 꼭짓점의 각은 180° − 15° − 30° = 135°입니다.",
        "두 각은 같은 점에 있고 ㉠만큼 겹칩니다. 곧은 선은 180°이므로 110° + 135° − ㉠ = 180°입니다.",
        "따라서 ㉠ = 245° − 180° = 65°입니다.")
    };
  }
  /* 예제 4-2 */
  {
    const s = 59.2, d = s / Math.SQRT2, x = 953.7, y = 1012.2;
    const V = [[x, y], [x + s, y], [x + s + d, y + d], [x + s + d, y + d + s], [x + s, y + 2 * d + s], [x, y + 2 * d + s], [x - d, y + d + s], [x - d, y + d]];
    const out = [45, 0, -45, -90, -135, -180, -225, -270];
    const ends = V.map((v, i) => at(v, out[i], 58.5));
    const where = [[987.5, 998], [1047, 1025.5], [1069, 1088], [1041, 1146], [979.5, 1169], [920, 1142.5], [899, 1081], [924.5, 1021.5]];
    const body = V.map((v, i) => line(V[(i + 7) % 8], ends[i])).join("")
      + V.map((v, i) => mark(v, ends[i], V[(i + 1) % 8], { r: 20, label: "㉠㉡㉢㉣㉤㉥㉦㉧"[i], labelAt: where[i], font: 15 })).join("");
    items["4-1-u2-t4-3"] = {
      prompt: p("오른쪽 그림은 모든 내각의 크기가 같은 팔각형의 각 변을 한쪽 방향으로 길게 늘인 것이다. ㉠, ㉡, ㉢, ㉣, ㉤, ㉥, ㉦, ㉧의 각도의 합을 구하여라.")
        + svg("t4-3", [864, 962, 1104, 1204], "변을 한쪽 방향으로 늘인 팔각형", body, { V, E: ends }),
      answer: "360°",
      solution: sol("팔각형은 삼각형 6개로 나눌 수 있으므로 내각의 합은 180° × 6 = 1080°입니다.",
        "내각의 크기가 모두 같으므로 한 내각은 1080° ÷ 8 = 135°입니다.",
        "한 꼭짓점에서 늘인 선과 만드는 각은 180° − 135° = 45°입니다.",
        "따라서 여덟 각의 합은 45° × 8 = 360°입니다.")
    };
  }
  /* 예제 4-3 */
  {
    const B = [936, 1337.5];
    const A = at(B, 162, 166), C = at(B, 26, 166), A2 = at(B, 180, 166), C2 = at(B, 44, 166);
    const X = cross(A, B, A2, C2);
    const body = lines([[A, B], [B, C], [A, C]]) + dashed(A2, B) + dashed(B, C2) + dashed(A2, C2)
      + mark(X, A, A2, { r: 24, label: "40°", labelAt: [794, 1312] })
      + mark(B, C, A, { r: 17, label: "136°", labelAt: [924, 1308] })
      + word(765, 1286, "ㄱ") + word(936, 1352, "ㄴ") + word(1097, 1265, "ㄷ");
    items["4-1-u2-t4-4"] = {
      prompt: p("오른쪽 그림은 삼각형 ㄱㄴㄷ을 점 ㄴ을 중심으로 돌려놓은 것이다. 각 ㄷㄱㄴ과 각 ㄱㄷㄴ의 크기가 같을 때 삼각형 ㄱㄴㄷ을 몇 도만큼 돌렸는지 구하여라.")
        + svg("t4-4", [752, 1210, 1108, 1362], "삼각형 ㄱㄴㄷ과 점 ㄴ을 중심으로 돌려놓은 점선 삼각형", body, { A, B, C, A2, C2, X }),
      answer: "18°",
      solution: sol("삼각형 ㄱㄴㄷ에서 각 ㄷㄱㄴ = (180° − 136°) ÷ 2 = 22°입니다.",
        "점선 삼각형은 같은 삼각형을 돌린 것이므로 왼쪽 끝 꼭짓점의 각도 22°입니다.",
        "40°는 점선과 변 ㄱㄴ이 만나 생기는 작은 삼각형의 바깥쪽 각이므로, 22°와 점 ㄴ에서의 각(돌린 각도)의 합입니다.",
        "따라서 돌린 각도는 40° − 22° = 18°입니다.")
    };
  }
  /* 예제 4-4 */
  {
    const P1 = [910, 1428], P2 = [1042, 1430], P3 = [1103, 1554.5], P4 = [1011.6, 1632.5], P5 = [863.5, 1541];
    const body = lines([[P1, P3], [P3, P5], [P5, P2], [P2, P4], [P4, P1]])
      + mark(P1, P3, P4, { r: 20 }) + mark(P2, P5, P4, { r: 20 }) + mark(P3, P1, P5, { r: 20 })
      + mark(P4, P1, P2, { r: 20 }) + mark(P5, P2, P3, { r: 20 });
    items["4-1-u2-t4-5"] = {
      prompt: p("오른쪽 도형에서 표시한 5개의 각의 크기의 합을 구하여라.")
        + svg("t4-5", [855, 1420, 1112, 1640], "다섯 개의 선분으로 된 별 모양", body, { P1, P2, P3, P4, P5 }),
      answer: "180°",
      solution: sol("별의 뾰족한 곳 하나를 꼭짓점으로 하고 선분이 만나는 두 점을 지나는 삼각형을 봅니다.",
        "그 삼각형의 한 각은 다른 삼각형의 바깥쪽 각이므로, 뾰족한 두 곳의 각의 합과 같습니다.",
        "나머지 한 각도 남은 뾰족한 두 곳의 각의 합과 같습니다.",
        "따라서 다섯 각은 한 삼각형의 세 각으로 모이므로 합은 180°입니다.")
    };
  }
  /* ===== 25쪽 Mission ===== */
  {
    const N = [310, 403], T = at(N, 124, 134), Bt = at(N, 236, 129), Rr = meet(Bt, 18, T, -29);
    const body = fill([T, Rr, Bt, N]) + lines([[T, Rr], [Rr, Bt], [Bt, N], [N, T]])
      + mark(T, N, Rr, { r: 28, label: "㉠", labelAt: [293, 345] })
      + mark(N, T, Bt, { r: 14, label: "112°", labelAt: [272, 404] })
      + mark(Rr, T, Bt, { r: 25, label: "47°", labelAt: [434, 429] })
      + mark(Bt, Rr, N, { r: 28, label: "38°", labelAt: [292, 480] });
    items["4-1-u2-t4-6"] = {
      prompt: p("다음 그림에서 ㉠의 각도를 구하여라.")
        + svg("t4-6", [226, 284, 492, 518], "한 꼭짓점이 안으로 들어간 색칠한 사각형", body, { N, T, B: Bt, R: Rr }),
      answer: "27°",
      solution: sol("안으로 들어간 꼭짓점에서 도형 안쪽의 각은 360° − 112° = 248°입니다.",
        "사각형의 네 각의 합은 360°입니다.",
        "따라서 ㉠ = 360° − 248° − 47° − 38° = 27°입니다.")
    };
  }
  {
    const C = [226, 937], D = [353.7, 937], E = [497.5, 937];
    const A = meet(D, 118, E, 146), G = meet(D, 65, C, 40);
    const O = cross(A, E, C, G), B = cross(A, D, C, G), H = cross(G, D, A, E);
    const body = lines([[C, E], [C, G], [G, D], [D, A], [A, E]])
      + mark(A, D, E, { r: 28, label: "28°", labelAt: [321, 785] }) + lead([326, 795], [317, 820], at(A, -48, 29.5), true)
      + mark(G, C, D, { r: 28, label: "25°", labelAt: [446, 817] }) + lead([432, 818], [404, 813], at(G, 232, 29.5), true)
      + mark(C, E, G, { r: 28, label: "40°", labelAt: [275, 921] })
      + mark(E, C, A, { r: 28, label: "34°", labelAt: [445, 921] })
      + mark(D, A, G, { r: 23, label: "㉠", labelAt: [353.5, 897] })
      + word(272, 769, "ㄱ") + word(436, 747, "ㅅ") + word(348, 818, "ㅇ") + word(297, 857, "ㄴ") + word(406, 857, "ㅂ")
      + word(212, 937, "ㄷ") + word(354, 950, "ㄹ") + word(511, 937, "ㅁ");
    items["4-1-u2-t4-7"] = {
      prompt: p("다음 도형에서 ㉠은 몇 도인지 구하여라.")
        + svg("t4-7", [202, 736, 522, 960], "점 ㄷ, ㄹ, ㅁ이 한 직선 위에 있는 별 모양 도형", body, { A, B, C, D, E, G, H, O }),
      answer: "53°",
      solution: sol("삼각형 ㄱㄹㅁ에서 각 ㄱㄹㄷ은 바깥쪽 각이므로 28° + 34° = 62°입니다.",
        "삼각형 ㅅㄷㄹ에서 각 ㅅㄹㅁ은 바깥쪽 각이므로 40° + 25° = 65°입니다.",
        "ㄷ, ㄹ, ㅁ은 한 직선 위에 있으므로 ㉠ = 180° − 62° − 65° = 53°입니다.")
    };
  }
  {
    const V5 = [317.5, 1391], V4 = [429, 1391], V3 = at(V4, 63, 80.5), V2 = at(V3, 127, 74), V1 = at(V2, 169, 122);
    const V6 = meet(V1, 249, V5, 142);
    const E1 = at(V1, 169, 55), E2 = at(V2, 127, 50), E3 = at(V3, 63, 51), E4 = at(V4, 0, 60), E5 = at(V5, -38, 56), E6 = at(V6, 249, 56);
    const body = lines([[V2, E1], [V3, E2], [V4, E3], [V5, E4], [V6, E5], [V1, E6]])
      + mark(V1, E1, V6, { r: 21, label: "80°", labelAt: [262, 1251] })
      + mark(V2, E2, V1, { r: 24, label: "42°", labelAt: [378, 1236] })
      + mark(V3, E3, V2, { r: 20, label: "64°", labelAt: [464, 1285] })
      + mark(V4, E4, V3, { r: 21, label: "㉠", labelAt: [461, 1374] })
      + mark(V5, E5, V4, { r: 24, label: "38°", labelAt: [367, 1406] })
      + mark(V6, E6, V5, { r: 21, label: "73°", labelAt: [267, 1378] });
    items["4-1-u2-t4-8"] = {
      prompt: p("다음 도형에서 ㉠은 몇 도인지 구하여라.")
        + svg("t4-8", [230, 1212, 498, 1434], "각 변을 한쪽 방향으로 늘인 육각형", body, { V1, V2, V3, V4, V5, V6, E1, E2, E3, E4, E5, E6 }),
      answer: "63°",
      solution: sol("변을 한쪽 방향으로 늘여 만든 바깥쪽 각을 모두 더하면 한 바퀴인 360°입니다.",
        "알고 있는 다섯 각의 합은 80° + 42° + 64° + 38° + 73° = 297°입니다.",
        "따라서 ㉠ = 360° − 297° = 63°입니다.")
    };
  }
  {
    const D = [766, 528], E = [974, 528];
    const A = [E[0] - 192 / Math.tan(80 * RAD), 336];
    const G = meet(D, 15, A, 265), Fp = meet(A, 250, D, 0), C = meet(D, 30, E, 100), B = meet(D, 30, A, 250);
    const body = lines([[D, E], [A, Fp], [A, E], [A, G], [D, G], [D, C]])
      + mark(D, E, G, { r: 29 }) + mark(D, G, C, { r: 23 })
      + word(843, 498, "15°") + word(843, 518.5, "15°")
      + mark(E, D, A, { r: 20, label: "80°", labelAt: [940, 515] })
      + mark(G, A, D, { r: 14, label: "㉠", labelAt: [908, 465] })
      + mark(A, G, E, { r: 36, label: "㉡", labelAt: [990, 375] }) + lead([981, 378], [962, 390], at(A, 273, 38), true)
      + word(938, 323, "ㄱ") + word(968, 418, "ㄷ") + word(884, 445, "ㄴ") + word(937, 492, "ㅅ")
      + word(754, 529, "ㄹ") + word(868, 541, "ㅂ") + word(986, 529, "ㅁ");
    items["4-1-u2-t4-9"] = {
      prompt: p("다음 그림에서 각 ㅂㄱㅅ과 각 ㅁㄱㅅ의 크기가 같을 때, 각 ㉠과 각 ㉡의 크기의 차를 구하여라.")
        + svg("t4-9", [744, 312, 1004, 550], "삼각형 ㄱㄹㅁ 안에 선분을 그은 도형", body, { A, B, C, D, E, F: Fp, G }),
      answer: "95°",
      solution: sol("사각형 ㅅㄹㅁㄱ을 봅니다. 점 ㅅ에서 사각형 안쪽의 각은 360° − ㉠입니다.",
        "각 ㅅㄹㅁ은 15°, 각 ㄹㅁㄱ은 80°, 각 ㅁㄱㅅ은 ㉡입니다.",
        "사각형의 네 각의 합은 360°이므로 15° + 80° + ㉡ + (360° − ㉠) = 360°입니다.",
        "따라서 ㉠ − ㉡ = 15° + 80° = 95°입니다.")
    };
  }
  {
    const L = [758, 911.5], Rr = [998.6, 911.5];
    const T = [927, 911.5 - 169 * Math.tan(39 * RAD)];
    const Bt = meet(T, 261, [0, 963], 0), U = meet(Bt, 124, [0, 784.6], 0), X = meet(Bt, 124, L, 0), Y = meet(Bt, 81, L, 0);
    const body = lines([[L, Rr], [L, T], [T, Bt], [Bt, U], [U, Rr]])
      + mark(L, Rr, T, { r: 22, label: "㉠", labelAt: [795, 899] })
      + mark(T, L, Bt, { r: 22, label: "42°", labelAt: [906, 810] })
      + mark(X, L, Bt, { r: 13, label: "124°", labelAt: [826, 967] }) + lead([829, 956], [832, 928], at(X, 242, 15), true)
      + mark(Bt, T, U, { r: 19, label: "㉡", labelAt: [889, 930] });
    items["4-1-u2-t4-10"] = {
      prompt: p("다음 그림에서 ㉠과 ㉡의 각도의 합을 구하여라.")
        + svg("t4-10", [750, 768, 1006, 978], "다섯 개의 선분으로 된 별 모양", body, { L, R: Rr, T, B: Bt, U, X, Y }),
      answer: "82°",
      solution: sol("124°가 있는 곳에서 아래 작은 삼각형의 안쪽 각은 180° − 124° = 56°입니다.",
        "아래 작은 삼각형의 또 한 각은 ㉠과 42°가 있는 삼각형의 바깥쪽 각이므로 ㉠ + 42°입니다.",
        "작은 삼각형의 세 각의 합은 56° + (㉠ + 42°) + ㉡ = 180°입니다.",
        "따라서 ㉠ + ㉡ = 180° − 56° − 42° = 82°입니다.")
    };
  }
  {
    const P = [[844, 1238], [936.7, 1253.7], [986.8, 1334], [946, 1443], [858.4, 1478.5], [746, 1414.5], [761.5, 1307.5]];
    const order = [0, 2, 4, 6, 1, 3, 5];
    const body = order.map((i, k) => line(P[i], P[order[(k + 1) % 7]], { w: 1.9 })).join("")
      + order.map((i, k) => mark(P[i], P[order[(k + 6) % 7]], P[order[(k + 1) % 7]], { r: 20 })).join("");
    items["4-1-u2-t4-11"] = {
      prompt: p("다음 그림에서 표시된 각들의 크기의 합을 구하여라.")
        + svg("t4-11", [738, 1230, 996, 1486], "일곱 개의 선분으로 된 별 모양", body, { P }),
      answer: "540°",
      solution: sol("별 모양은 가운데 칠각형과 그 둘레의 작은 삼각형 7개로 되어 있습니다.",
        "작은 삼각형 7개의 세 각을 모두 더하면 180° × 7 = 1260°입니다.",
        "작은 삼각형에서 칠각형에 붙은 두 각은 칠각형의 바깥쪽 각입니다. 바깥쪽 각의 합 360°가 두 번 들어 있습니다.",
        "따라서 표시된 각의 합은 1260° − 360° × 2 = 540°입니다.")
    };
  }

  /* ===== 개념탐구 5 · 26쪽 ===== */
  {
    const a = [259.5, 386.5], b = [410, 385.2], c = [261, 489], d = [299, 409], e = [528, 498.5], f = [434.5, 540.5],
      g = [408, 367.5], h = [479.5, 352.5], i = [486, 302], j = [546.5, 384.5], k = [508.5, 439], l = [421, 456];
    const folded = lines([[a, b], [a, c], [c, d], [d, e], [c, f], [f, e], [g, h], [h, e], [g, l], [g, i], [i, j], [j, k]], { w: 1.7 })
      + [[[423, 385.1], j], [l, f], [f, k]].map(([s, t]) => line(s, t, { w: 2.4, dash: ".5 7" })).join("");
    const O = [709, 442];
    const Lp = meet(O, 175, [600, 0], 90), Up = meet(O, 47, [0, 318], 0), Rp = meet(O, 3, [882, 0], 90), Dp = meet(O, 311, [0, 502], 0);
    const open = lines([[[600, 318], [882, 318]], [[882, 318], [882, 502]], [[882, 502], [600, 502]], [[600, 502], [600, 318]], [O, Lp], [O, Up], [O, Rp], [O, Dp]], { w: 1.7 })
      + mark(O, Up, Lp, { r: 16, label: "128°", labelAt: [683, 415], font: 15 })
      + mark(O, Rp, Up, { r: 27, label: "44°", labelAt: [750, 421], font: 15 })
      + word(693, 458, "㉠", 15) + word(743, 457, "㉡", 15);
    items["4-1-u2-t5"] = {
      prompt: p("다음 그림에서 왼쪽 그림은 직사각형 종이를 완전히 눌러 접은 모양이고 오른쪽 그림은 접은 선에 따라 펼쳐놓은 모양이다. 각 ㉠의 크기는 몇 도인가?")
        + `<div style="display:flex;flex-wrap:nowrap;align-items:center;justify-content:center;gap:6px 10px">`
        + svg("t5-folded", [254, 296, 552, 546], "직사각형 종이를 눌러 접은 모양", folded, null, { scale: 1, style: "flex:0 1 270px;min-width:0;margin:6px 0" })
        + svg("t5", [594, 310, 888, 510], "접은 선에 따라 펼쳐 놓은 직사각형", open, { O, L: Lp, U: Up, R: Rp, D: Dp }, { scale: 1.05, style: "flex:0 1 308px;min-width:0;margin:6px 0", target: true })
        + "</div>",
      answer: "136°",
      solution: sol("완전히 눌러 접은 종이는 접은 선을 지날 때마다 뒤집혀 도는 방향이 바뀌고, 접은 점 둘레를 한 바퀴 돌면 제자리로 돌아옵니다.",
        "그러므로 하나씩 건너뛴 두 각의 합끼리 같습니다. 128° + ㉡ = 44° + ㉠",
        "네 각의 합이 360°이므로 128° + ㉡과 44° + ㉠은 각각 180°입니다.",
        "따라서 ㉠ = 180° − 44° = 136°입니다.")
    };
  }
  /* 예제 5-1 */
  {
    const B = [881, 907], C = [1076, 907], A = [881, 907 - 195 * Math.tan(30 * RAD)];
    const E = at(B, 150, 115), D = at(B, 60, 115);
    const X = cross(A, C, E, D), Y = cross(A, C, B, D), Z = cross(A, B, E, D);
    const body = fill([A, B, C]) + fill([E, B, D])
      + lines([[A, Z], [A, X], [Y, C], [B, C], [E, D], [E, B], [B, D]]) + dashed(Z, B) + dashed(X, Y, { w: 1, dash: "3 3" })
      + ring([869.5, 858.5], 9.5, { color: "#fff" }) + ring([939, 867], 10, { color: "#fff" })
      + mark(E, D, B, { r: 19, label: "45°", labelAt: [815, 857] })
      + mark(C, A, B, { r: 33, label: "30°", labelAt: [1017, 895] })
      + mark(B, D, A, { r: 27 })
      + mark(B, C, E, { r: 12, label: "150°", labelAt: [916, 894] })
      + word(877, 780, "ㄱ") + word(881, 921, "ㄴ") + word(1089, 908, "ㄷ") + word(953, 802, "ㄹ") + word(767, 848, "ㅁ");
    items["4-1-u2-t5-2"] = {
      prompt: p("직각삼각형 모양의 삼각자 2개를 오른쪽 그림과 같이 겹쳐 놓았을 때, 각 ㄱㄴㄹ의 크기를 구하여라.")
        + svg("t5-2", [756, 766, 1100, 934], "겹쳐 놓은 삼각자 두 개", body, { A, B, C, D, E }),
      answer: "30°",
      solution: sol("삼각자 ㅁㄴㄹ은 한 각이 45°인 직각삼각자이고, 각 ㅁㄴㄹ이 90°입니다.",
        "각 ㄱㄴㄷ은 90°이므로 각 ㅁㄴㄱ = 150° − 90° = 60°입니다.",
        "따라서 각 ㄱㄴㄹ = 90° − 60° = 30°입니다.")
    };
  }
  /* 예제 5-3 */
  {
    const B = [836, 1385], C = [1090, 1385], A = meet(B, 24, C, 114), E = [995, 1385];
    const D = meet(B, 24, E, 152), B2 = at(D, 100, Math.hypot(D[0] - B[0], D[1] - B[1])), X = cross(A, B, B2, E);
    const body = lines([[X, A], [A, C], [C, E], [B2, D], [B2, E], [D, E]]) + dashed(B, X) + dashed(B, E)
      + right(A, B, C, 10)
      + mark(C, A, E, { r: 11, label: "66°", labelAt: [1065, 1374] })
      + mark(B, E, A, { r: 19, label: "24°", labelAt: [888, 1376] })
      + mark(X, A, B2, { r: 13, label: "100°", labelAt: [971, 1309] })
      + mark(D, B2, B, { r: 10, label: "㉠", labelAt: [901, 1339] })
      + mark(E, D, B, { r: 22, label: "㉡", labelAt: [962, 1409] }) + lead([962, 1400], [961, 1379], at(E, 170, 23))
      + word(822, 1388, "ㄴ") + word(889, 1248, "ㄴ′") + word(1049, 1277, "ㄱ") + word(920, 1362, "ㄹ") + word(996, 1400, "ㅁ") + word(1103, 1386, "ㄷ");
    items["4-1-u2-t5-4"] = {
      prompt: p("오른쪽 그림과 같이 삼각형 모양의 종이를 선분 ㄹㅁ을 접는 선으로 하여 접었다. 이때, 각 ㉠과 각 ㉡의 크기의 차를 구하여라.")
        + svg("t5-4", [810, 1236, 1114, 1420], "삼각형 종이를 선분 ㄹㅁ으로 접은 모양", body, { A, B, C, D, E, B2, X }),
      answer: "76°",
      solution: sol("각 ㄱㄴㄷ = 180° − 90° − 66° = 24°이고, 접은 곳인 각 ㄴ′도 24°입니다.",
        "선분 ㄴ′ㅁ과 선분 ㄱㄹ이 만나는 곳에서 100°의 옆의 각은 80°이므로 각 ㄴ′ㄹㄱ = 180° − 24° − 80° = 76°입니다.",
        "㉠ = 180° − 76° = 104°입니다.",
        "접은 각은 같으므로 각 ㄴㄹㅁ = (360° − 104°) ÷ 2 = 128°이고, ㉡ = 180° − 24° − 128° = 28°입니다.",
        "따라서 두 각의 차는 104° − 28° = 76°입니다.")
    };
  }
  /* 예제 5-4 */
  {
    const D = [878, 1618], C = [878, 1580], A = [1081, 1580 - 203 * Math.tan(28 * RAD)], E = [1081, 1618];
    const Fp = at(C, -34, 133), B = meet(A, -34, Fp, 56), P = cross(Fp, B, A, E), G = cross(Fp, B, D, E), H = cross(C, Fp, D, E);
    let dots = "";
    for (let y = P[1] + 10, row = 0; y < E[1] - 2; y += 6, row++) {
      const left = G[0] + (E[1] - y) * (P[0] - G[0]) / (E[1] - P[1]);
      for (let x = left + 4 + (row % 2) * 3; x < E[0] - 2; x += 6) dots += `<circle cx="${n(x)}" cy="${n(y)}" r=".8" fill="#777"/>`;
    }
    const body = dots + lines([[C, A], [A, B], [B, Fp], [Fp, C], [C, D], [D, H], [G, E], [E, P]]) + dashed(H, G) + dashed(A, P)
      + mark(A, C, E, { r: 20, label: "62°", labelAt: [1056, 1500] })
      + mark(P, A, Fp, { r: 15, label: "㉠", labelAt: [1052, 1527] })
      + mark(C, D, Fp, { r: 14, label: "56°", labelAt: [848, 1615] }) + lead([860, 1613], [879, 1608], at(C, 298, 15), true);
    items["4-1-u2-t5-5"] = {
      prompt: p("오른쪽 그림은 정사각형 모양의 종이를 접은 것이다. 각 ㉠의 크기는 몇 도인가?")
        + svg("t5-5", [832, 1460, 1114, 1664], "정사각형 종이를 비스듬히 접은 모양", body, { A, B, C, D, E, F: Fp, P }),
      answer: "146°",
      solution: sol("접은 선 아래의 접지 않은 사각형은 두 각이 직각이고 한 각이 62°이므로, 접은 선 왼쪽 끝의 각은 360° − 90° − 90° − 62° = 118°입니다.",
        "접어 올린 변과 접은 선이 이루는 각은 118° − 56° = 62°입니다.",
        "접어 올린 조각의 아래 꼭짓점은 정사각형의 꼭짓점이므로 90°입니다.",
        "접은 선, 접어 올린 두 변, 점선으로 둘러싼 사각형에서 ㉠ = 360° − 90° − 62° − 62° = 146°입니다.")
    };
  }
  /* ===== 27쪽 Mission ===== */
  {
    const R1 = [270, 453], R2 = [502, 453], T1 = [270, 453 - 232 * Math.tan(30 * RAD)];
    const V = [306, 531], T2 = [306 + 206 / Math.tan(70 * RAD), 325], Q = [240.5, 390.5];
    const I1 = cross(T1, R2, Q, T2), I2 = cross(T1, R2, V, T2), J = meet(Q, dir(Q, T2), R1, 90), Mb = meet(V, 70, R1, 0);
    const body = fill([I1, T2, I2]) + lines([[T1, R1], [R1, R2], [T1, R2], [Q, J], [I1, T2], [T2, I2], [Mb, V], [V, Q]])
      + dashed(J, I1) + dashed(I2, Mb)
      + ring([297, 407], 17, { dash: "5 4" }) + ring([335, 403], 17)
      + right(R1, R2, T1, 12) + right(Q, T2, V, 12)
      + mark(R2, T1, R1, { r: 31, label: "30°", labelAt: [446, 440] })
      + mark(I1, T1, T2, { r: 16, label: "㉠", labelAt: [329, 319] })
      + mark(T2, Q, V, { r: 24, label: "45°", labelAt: [416, 360] }) + lead([402, 364], [380, 372], at(T2, 232, 25), true)
      + mark(Mb, V, R2, { r: 19, label: "110°", labelAt: [369, 481] });
    items["4-1-u2-t5-6"] = {
      prompt: p("직각삼각자 2개를 다음과 같이 겹쳐 놓았을 때 ㉠의 각도는 몇 도인가?")
        + svg("t5-6", [230, 302, 512, 538], "겹쳐 놓은 직각삼각자 두 개", body, { R1, R2, T1, V, T2, Q, I1, I2, M: Mb }),
      answer: "125°",
      solution: sol("110°가 있는 곳의 옆의 각은 180° − 110° = 70°입니다.",
        "30°와 70°가 있는 삼각형의 나머지 각은 180° − 30° − 70° = 80°이고, 마주 보는 각도 80°입니다.",
        "색칠한 작은 삼각형에서 나머지 각은 180° − 45° − 80° = 55°입니다.",
        "따라서 ㉠ = 180° − 55° = 125°입니다.")
    };
  }
  {
    const B = [216, 981], Rr = [485, 981], H = [485, 981 - 269 * Math.tan(30 * RAD)], Kp = [303, 981], T = [485, 799];
    const I = cross(B, H, Kp, T);
    const body = fill([B, Rr, H]) + fill([I, T, H], "#e8e8e8")
      + lines([[B, Rr], [Rr, T], [B, H], [I, T]]) + dashed(Kp, I)
      + ring([421.5, 928.5], 23, { color: "#fff" })
      + path("M437 905.5A22 22 0 0 0 437 949.5") + path("M437 905.5A22 22 0 0 1 437 949.5", { dash: "5 4" })
      + right(Rr, B, T, 17)
      + mark(B, Rr, H, { r: 26, label: "30°", labelAt: [237, 940] }) + lead([251, 944], [263, 964], at(B, 17, 27.5), true)
      + mark(Kp, Rr, T, { r: 20, label: "45°", labelAt: [343, 967] })
      + mark(I, T, B, { r: 15, label: "㉠", labelAt: [401, 837] });
    items["4-1-u2-t5-7"] = {
      prompt: p("다음 그림은 두 삼각자를 이용하여 만든 것이다. ㉠의 크기를 구하여라.")
        + svg("t5-7", [206, 790, 500, 996], "두 삼각자를 직각을 맞추어 겹친 모양", body, { B, R: Rr, H, K: Kp, T, I }),
      answer: "165°",
      solution: sol("30°의 꼭짓점, 45°의 꼭짓점, ㉠의 꼭짓점을 잇는 작은 삼각형을 봅니다.",
        "45°의 옆의 각은 180° − 45° = 135°입니다.",
        "작은 삼각형의 나머지 각은 180° − 30° − 135° = 15°입니다.",
        "따라서 ㉠ = 180° − 15° = 165°입니다.")
    };
  }
  {
    const C = [389, 1456.5], B = [236, 1456.5], A = [389, 1303.5], A2 = at(C, 58, 153), B2 = at(C, 148, 153);
    const body = fill([C, A2, B2], "#d4d4d4") + dashed(B, A) + dashed(A, C) + dashed(B, [471, 1456.5])
      + lines([[C, A2], [A2, B2], [B2, C]], { w: 1.7 })
      + path(`M390 1301C408 1285 450 1289 ${xy([A2[0] - 1, A2[1] - 3])}`, { w: 1.7 }) + head([461, 1308], [A2[0], A2[1] - 1], 9)
      + path(`M235.5 1454C222 1428 230 1396 ${xy([B2[0] - 3, B2[1] + 1])}`, { w: 1.7 }) + head([246, 1386], [B2[0], B2[1]], 9)
      + mark(C, [471, 1456.5], A2, { r: 27, label: "58°", labelAt: [436, 1441] })
      + word(389, 1291, "ㄱ") + word(227, 1468, "ㄴ") + word(389, 1473, "ㄷ");
    items["4-1-u2-t5-8"] = {
      prompt: p("점 ㄷ을 고정하고 직각삼각형 ㄱㄴㄷ을 다음 그림과 같이 회전시켰다. 회전시킨 각도를 구하여라.")
        + svg("t5-8", [216, 1280, 480, 1484], "점 ㄷ을 중심으로 회전시킨 직각삼각형", body, { A, B, C, A2, B2 }),
      answer: "32°",
      solution: sol("처음의 변 ㄷㄱ은 밑의 직선과 90°를 이룹니다.",
        "회전시킨 뒤 그 변은 밑의 직선과 58°를 이룹니다.",
        "따라서 회전시킨 각도는 90° − 58° = 32°입니다.")
    };
  }
  {
    const O = [902, 990], TL = [902 - 144 / Math.tan(40 * RAD), 846], TR = [1033, 846], BR = [1033, 990], BL = [TL[0], 990];
    const P = [1033, 990 - 131 * Math.tan(35 * RAD)], Lf = at(O, 100, O[0] - TL[0]), Rf = at(O, 70, 131);
    const X = meet(O, 100, TL, 0);
    const body = lines([[X, TR], [TR, P], [TL, O], [TL, Lf], [Lf, O], [O, Rf], [Rf, P], [O, P]])
      + dashed(TL, X) + dashed(TL, BL) + dashed(BL, BR) + dashed(BR, P)
      + path("M803 939C826 938 842 920 841.5 897") + head([840, 910], [842, 892], 9)
      + path("M975 963C960 957 953 942 953.5 924") + head([953, 936], [953.5, 919], 9)
      + mark(TL, BL, O, { r: 20, label: "㉠", labelAt: [750, 884] })
      + mark(P, O, BR, { r: 20, label: "㉡", labelAt: [1015, 933] })
      + mark(O, Rf, Lf, { r: 27, label: "30°", labelAt: [908, 902] }) + lead([906, 913], [899, 935], [901.5, 961], true);
    items["4-1-u2-t5-10"] = {
      prompt: p("다음 그림은 직사각형 모양의 종이를 화살표 방향으로 접은 것이다. 각 ㉠과 ㉡의 크기의 합을 구하여라.")
        + svg("t5-10", [722, 812, 1042, 1000], "직사각형 종이의 아래 두 귀퉁이를 접어 올린 모양", body, { O, TL, TR, BL, BR, P, Lf, Rf }),
      answer: "105°",
      solution: sol("접은 각은 같으므로 아래의 평각에는 왼쪽 접은 각이 두 번, 오른쪽 접은 각이 두 번, 30°가 들어 있습니다.",
        "왼쪽 접은 각과 오른쪽 접은 각의 합은 (180° − 30°) ÷ 2 = 75°입니다.",
        "접기 전 두 직각삼각형에서 ㉠ = 90° − (왼쪽 접은 각), ㉡ = 90° − (오른쪽 접은 각)입니다.",
        "따라서 ㉠ + ㉡ = 180° − 75° = 105°입니다.")
    };
  }
  {
    const h = 89, V = [813, 1283], L1 = [711, 1283], L2 = [711, 1372];
    const W = [813 + h / Math.tan(25 * RAD), 1372], O = [813 + h / Math.tan(50 * RAD), 1372];
    const E1 = at(O, -50, 123), E2 = meet(W, -50, E1, 40), F1 = at(O, 50, 123), F2 = meet(W, 50, F1, -40), I = cross(V, W, O, F1);
    const body = lines([[L1, V], [L1, L2], [L2, W], [V, O], [V, I], [O, F1], [F1, F2], [F2, W]], { w: 1.7 })
      + lines([[I, W], [O, E1], [E1, E2], [E2, W]], { w: 1.7, dash: "6 5" })
      + mark(V, O, W, { r: 40, label: "25°", labelAt: [878, 1285] }) + lead([880, 1295], [878, 1315], at(V, 322.5, 42), true)
      + mark(O, F1, V, { r: 19, label: "㉠", labelAt: [887, 1337] });
    items["4-1-u2-t5-11"] = {
      prompt: p("직사각형 모양의 종이를 다음 그림과 같이 두 번 접었을 때, 각 ㉠의 크기를 구하여라.")
        + svg("t5-11", [702, 1262, 1046, 1474], "직사각형 종이를 두 번 접은 모양", body, { L1, L2, V, O, W, E1, E2, F1, F2, I }),
      answer: "80°",
      solution: sol("첫 번째로 접은 각은 같으므로, 위의 변을 늘인 선과 왼쪽 비스듬한 선 사이의 각은 25° + 25° = 50°입니다.",
        "왼쪽 사각형은 두 각이 직각이고 위의 각이 180° − 50° = 130°이므로 아래의 각은 50°입니다.",
        "두 번째로 접기 전의 점선 부분에서 마주 보는 각도 50°이고, 접어 올리면 ㉠의 오른쪽 각이 50°가 됩니다.",
        "따라서 ㉠ = 180° − 50° − 50° = 80°입니다.")
    };
  }

  /* ===== 시계 ===== */
  /* 시계 각도(12에서 시계 방향) → 점 */
  const ck = (c, deg, r) => at(c, 90 - deg, r);
  /* 수가 쓰인 시계 */
  const dial = c => {
    let out = ring(c, 83, { w: 6, color: "#fff", ink: "#444" });
    for (let i = 0; i < 60; i++) {
      const big = i % 5 === 0, a = ck(c, i * 6, 80), b = ck(c, i * 6, big ? 67 : 74);
      out += `<line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}" stroke="${big ? "#999" : INK}" stroke-width="${big ? 3 : 1.4}"/>`;
    }
    for (let h = 1; h <= 12; h++) { const q = ck(c, h * 30, 55); out += word(q[0], q[1], String(h), 13); }
    return out + `<circle cx="${c[0]}" cy="${c[1]}" r="3.4" fill="${INK}"/>`;
  };
  const arrowHand = (c, deg, len, w = 2.4) => line(c, ck(c, deg, len - 8), { w }) + head(c, ck(c, deg, len), 13);
  const clockSvg = (key, body, aria, pts, target = false, size = 172) =>
    svg(key, [-90, -90, 90, 90], aria, body, pts, { scale: size / 180, style: "margin:4px auto 0", target });
  /* 수가 없는 시계의 눈금 */
  const ticks = (c, r, long, short, w = 1) => {
    let out = "";
    for (let i = 0; i < 60; i++) {
      const big = i % 5 === 0, a = ck(c, i * 6, r), b = ck(c, i * 6, r - (big ? long : short));
      out += line(a, b, { w: big ? w * 2 : w });
    }
    return out;
  };
  /* 칼 모양 바늘(가운데는 비어 있다) */
  const blade = (c, deg, from, to, half) => {
    const a = ck(c, deg, from), b = ck(c, deg, to), m = ck(c, deg, from + (to - from) * .55);
    const l = at(m, 180 - deg, half), r = at(m, -deg, half);
    return `<path d="M${xy(a)}L${xy(l)}L${xy(b)}L${xy(r)}Z" fill="#555" stroke="${INK}" stroke-width=".8" stroke-linejoin="round"/>`;
  };
  const row = list => `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:8px 10px;margin:6px 0 2px">${list.join("")}</div>`;
  const cell = (body, basis = "130px") => `<div style="flex:1 1 ${basis};max-width:180px;min-width:0;text-align:center">${body}</div>`;
  const O0 = [0, 0];

  {
    const clock1 = clockSvg("t6-g1", dial(O0) + arrowHand(O0, 70, 60), "시침만 그린 시계");
    const clock2 = clockSvg("t6-g2", dial(O0) + arrowHand(O0, 180, 77, 1.8), "분침만 그린 시계");
    const hourAt = 295, minuteAt = 60;
    const face = ring(O0, 83, { w: 2.2, color: "#fff", ink: "#777" }) + ring(O0, 79, { w: .5, ink: "#999" }) + ticks(O0, 76, 11, 6, .9)
      + blade(O0, hourAt, 9, 45, 5) + blade(O0, minuteAt, 9, 65, 5)
      + K.angleMark({ v: O0, from: 90 - minuteAt, to: 90 - hourAt + 360, r: 15, label: "125°", labelAt: [-1, -27], font: 16, width: 1 });
    const clock3 = clockSvg("t6", face, "수가 쓰여 있지 않은 시계", { C: O0, hour: hourAt, minute: minuteAt }, true);
    const caption = s => `<div style="margin-top:4px">${s}</div>`;
    items["4-1-u2-t6"] = {
      prompt: p("다음 그림을 보고 각 물음에 답하여라.")
        + `<div style="padding-left:6px">` + p("(1) [그림 1]과 같이 시침이 2와 3 사이에 있을 때, 시각은 2시 몇 분인가?")
        + p("(2) 만약 (1)에서 정확한 시각을 알고자 한다면 어떤 조건이 필요한가?")
        + p("(3) [그림 2]와 같이 분침이 6을 가리키고 있을 때, 시각은 몇 시 몇 분인가?")
        + p("(4) 만약 (3)에서 정확한 시각을 알고자 한다면 어떤 조건이 필요한가?")
        + p("(5) [그림 3]과 같이 수가 쓰여 있지 않은 시계가 있다. 또한 12의 위치를 알 수 없다. 이때 시침과 분침이 이루는 각도가 125°일 때, 이 시계는 몇 시 몇 분을 가리키고 있는 것인지 구하여라.")
        + "</div>" + row([cell(clock1 + caption("[그림 1]"), "104px"), cell(clock2 + caption("[그림 2]"), "104px"), cell(clock3 + caption("[그림 3]"), "104px")]),
      answer: "(1) 정확히 알 수 없다(어림하면 2시 20분쯤) (2) 시침이 2에서 움직인 각도(또는 분침의 위치) (3) 몇 시 30분(몇 시인지는 알 수 없다) (4) 시침의 위치 (5) 5시 50분",
      solution: sol("(1) 시침은 2와 3 사이를 한 시간 동안 움직이므로 눈으로만 보면 몇 분인지 정확히 알 수 없습니다. 그림에서는 2시 20분쯤으로 어림됩니다.",
        "(2) 시침이 2에서 몇 도 움직였는지, 또는 분침이 가리키는 곳을 알아야 합니다.",
        "(3) 분침이 6을 가리키므로 30분이지만 시침이 없어 몇 시인지는 알 수 없습니다.",
        "(4) 시침이 어느 두 수 사이에 있는지 알아야 합니다.",
        "(5) 그림에서 시침은 큰 눈금에서 25° 더 간 곳에 있습니다. 시침은 2분에 1°씩 움직이므로 50분입니다.",
        "50분에 분침은 12에서 300° 돌아간 곳에 있고, 시침은 그보다 125° 뒤인 175°에 있습니다. 175° = 30° × 5 + 25°이므로 5시 50분입니다.")
    };
  }

  /* 「다음 시각에 맞게 시침과 분침을 그리고」: 빈 시계와 답 그림 */
  const drawTimes = (id, times) => {
    const name = ([h, m], i) => `<div>(${i + 1}) ${h}시 ${m ? `${m}분` : "정각"}</div>`;
    const blank = times.map((t, i) => cell(name(t, i) + clockSvg(`${id}-${i}`, dial(O0), `(${i + 1}) 바늘이 없는 시계`, { C: O0 }, true), "40%"));
    const done = times.map((t, i) => {
      const [h, m] = t;
      return cell(name(t, i) + clockSvg(`${id}-a${i}`, dial(O0) + arrowHand(O0, (h % 12) * 30 + m / 2, 46, 3.4) + arrowHand(O0, m * 6, 72, 2), `(${i + 1}) 시침과 분침을 그린 시계`), "40%");
    });
    return { prompt: row(blank), answerVisual: row(done) };
  };
  {
    const t = drawTimes("t6-2", [[4, 0], [2, 30], [6, 50], [10, 46]]);
    items["4-1-u2-t6-2"] = {
      prompt: p("다음 시각에 맞게 시침과 분침을 그리고, 시침과 분침이 이루는 작은 각의 크기를 구하여라.") + t.prompt,
      answer: "(1) 120° (2) 105° (3) 95° (4) 47°",
      answerVisual: t.answerVisual,
      solution: sol("12에서 시계 방향으로 잰 각을 구합니다. 분침은 1분에 6°, 시침은 1시간에 30°, 2분에 1° 움직입니다.",
        "(1) 시침 120°, 분침 0°이므로 120°입니다.",
        "(2) 시침 60° + 15° = 75°, 분침 180°이므로 180° − 75° = 105°입니다.",
        "(3) 시침 180° + 25° = 205°, 분침 300°이므로 300° − 205° = 95°입니다.",
        "(4) 시침 300° + 23° = 323°, 분침 276°이므로 323° − 276° = 47°입니다.")
    };
  }
  items["4-1-u2-t6-3"] = {
    prompt: p("다음 각각의 시각에 시침과 분침이 이루는 작은 쪽의 각의 크기를 구하여라.")
      + `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 16px;margin:8px 0 2px">${["8시 정각", "11시 30분", "3시 10분", "7시 52분"].map((s, i) => `<span>(${i + 1}) ${s}</span>`).join("")}</div>`,
    answer: "(1) 120° (2) 165° (3) 35° (4) 76°",
    solution: sol("12에서 시계 방향으로 잰 시침과 분침의 각을 구해 차를 알아봅니다.",
      "(1) 시침 240°, 분침 0°입니다. 작은 쪽의 각은 360° − 240° = 120°입니다.",
      "(2) 시침 345°, 분침 180°이므로 345° − 180° = 165°입니다.",
      "(3) 시침 95°, 분침 60°이므로 95° − 60° = 35°입니다.",
      "(4) 시침 236°, 분침 312°이므로 312° − 236° = 76°입니다.")
  };
  items["4-1-u2-t6-4"] = {
    prompt: p("시계의 긴바늘이 8을 가리키고 짧은바늘이 1과 6 사이에 있는 시각 중에서 긴바늘과 짧은바늘이 이루는 작은 쪽의 각이 100°인 시각은 몇 시 몇 분인지 구하여라."),
    answer: "4시 40분",
    solution: sol("긴바늘이 8을 가리키므로 40분이고, 긴바늘은 12에서 240° 돌아간 곳에 있습니다.",
      "짧은바늘은 1과 6 사이에 있으므로 긴바늘보다 100° 뒤인 240° − 100° = 140°에 있습니다.",
      "140° = 30° × 4 + 20°이고, 20°는 짧은바늘이 40분 동안 움직인 각도입니다.",
      "따라서 4시 40분입니다.")
  };

  /* ===== 29쪽 Mission ===== */
  {
    const t = drawTimes("t6-6", [[3, 48], [6, 30]]);
    items["4-1-u2-t6-6"] = {
      prompt: p("다음 시각에 맞게 시침과 분침을 그리고, 시침과 분침이 이루는 작은 각의 크기를 구하여라.") + t.prompt,
      answer: "(1) 174° (2) 15°",
      answerVisual: t.answerVisual,
      solution: sol("(1) 시침은 90° + 24° = 114°, 분침은 6° × 48 = 288°에 있습니다. 288° − 114° = 174°입니다.",
        "(2) 시침은 180° + 15° = 195°, 분침은 180°에 있습니다. 195° − 180° = 15°입니다.")
    };
  }
  items["4-1-u2-t6-7"] = {
    prompt: p("다음 각각의 시각에 시침과 분침이 이루는 작은 쪽의 각의 크기를 구하여라.")
      + `<div style="margin:8px 0 2px">${["1시 24분", "4시 40분", "8시 32분", "11시 50분"].map((s, i) => `<div style="margin:10px 0">(${i + 1}) ${s}</div>`).join("")}</div>`,
    answer: "(1) 102° (2) 100° (3) 64° (4) 55°",
    solution: sol("12에서 시계 방향으로 잰 시침과 분침의 각을 구해 차를 알아봅니다.",
      "(1) 시침 42°, 분침 144°이므로 144° − 42° = 102°입니다.",
      "(2) 시침 140°, 분침 240°이므로 240° − 140° = 100°입니다.",
      "(3) 시침 256°, 분침 192°이므로 256° − 192° = 64°입니다.",
      "(4) 시침 355°, 분침 300°이므로 355° − 300° = 55°입니다.")
  };
  items["4-1-u2-t6-8"] = {
    prompt: p("민혁이가 책을 읽기 시작한 시각은 5시 40분이고 끝낸 시각은 7시 20분이다. 책을 읽는 동안 짧은바늘이 움직인 각도를 구하여라."),
    answer: "50°",
    solution: sol("5시 40분부터 7시 20분까지는 1시간 40분, 곧 100분입니다.",
      "짧은바늘은 1시간(60분)에 30° 움직이므로 2분에 1° 움직입니다.",
      "따라서 100분 동안 100 ÷ 2 = 50, 곧 50° 움직입니다.")
  };
  {
    const hourAt = 304, minuteAt = 78;
    const face = ring(O0, 101, { w: 2.2, color: "#fff", ink: "#777" }) + ring(O0, 96, { w: .5, ink: "#999" }) + ticks(O0, 94, 13, 7, .9)
      + dashed(ck(O0, 300, 14), ck(O0, 300, 118), { w: 1 })
      + blade(O0, hourAt, 9, 49, 4.6) + blade(O0, minuteAt, 9, 72, 4.6)
      + K.angleMark({ v: O0, from: 90 - minuteAt, to: 90 - hourAt + 360, r: 13, label: "134°", labelAt: [3, -24], font: 16, width: 1 })
      + K.angleMark({ v: O0, from: 90 - hourAt + 360, to: 90 - 300 + 360, r: 38, label: "4°", labelAt: [-47, 8], font: 16, width: 1 })
      + lead([-47, -2], [-46, -23], ck(O0, 302, 38));
    items["4-1-u2-t6-9"] = {
      prompt: p("수가 쓰여 있지 않은 시계가 있다. 두 개의 바늘이 아래 그림과 같이 놓여 있을 때 이 시계는 몇 시 몇 분을 가리키고 있는지 구하여라.")
        + svg("t6-9", [-108, -106, 106, 106], "수가 없는 시계와 점선", face, { C: O0, hour: hourAt, minute: minuteAt }, { scale: 1.1 }),
      answer: "9시 8분",
      solution: sol("점선은 큰 눈금을 지나고, 짧은바늘은 그 눈금에서 4° 더 갔습니다.",
        "짧은바늘은 2분에 1° 움직이므로 8분입니다. 이때 긴바늘은 12에서 6° × 8 = 48° 돌아간 곳에 있습니다.",
        "짧은바늘에서 긴바늘까지 시계 방향으로 134°이므로 짧은바늘은 12에서 48° − 134° + 360° = 274°에 있습니다.",
        "274° = 30° × 9 + 4°이므로 9시 8분입니다.")
    };
  }
  items["4-1-u2-t6-10"] = {
    prompt: p("하늘이는 4시 30분에 운동을 시작하였다. 하늘이가 운동하는 동안 분침이 움직인 각도는 132°이다. 하늘이가 운동을 끝낸 시각은 몇 시 몇 분인가?"),
    answer: "4시 52분",
    solution: sol("분침은 1분에 6° 움직입니다.", "132° ÷ 6° = 22이므로 운동한 시간은 22분입니다.", "4시 30분에서 22분이 지난 시각은 4시 52분입니다.")
  };
  {
    const hourAt = 50, minuteAt = 120;
    const face = ring(O0, 85, { w: 10, color: "#fff", ink: "#bbb" }) + ring(O0, 90, { w: 1, ink: "#777" }) + ring(O0, 80, { w: 1.4, ink: "#555" })
      + ticks(O0, 79, 11, 6, 1)
      + dashed(O0, ck(O0, 60, 79), { w: 1.1 })
      + line(O0, ck(O0, hourAt, 47), { w: 3 }) + line(O0, ck(O0, minuteAt, 59), { w: 3 })
      + ring(O0, 4, { w: 2, color: "#777" })
      + K.angleMark({ v: O0, from: 90 - 60, to: 90 - hourAt, r: 30, label: "10°", labelAt: [44, 5], font: 16, width: 1 })
      + lead([42, -5], [36, -20], ck(O0, 55, 31));
    items["4-1-u2-t6-11"] = {
      prompt: p("수가 지워져서 보이지 않는 시계를 바닥에 굴렸더니 12가 있던 자리를 알 수가 없었다. 시침과 분침이 가리키는 눈금이 다음과 같을 때, 시계가 가리키는 시각은 몇 시 몇 분인가?")
        + svg("t6-11", [-93, -93, 93, 93], "수가 지워진 시계와 점선", face, { C: O0, hour: hourAt, minute: minuteAt }, { scale: 1.1 }),
      answer: "5시 40분",
      solution: sol("점선은 큰 눈금을 지나고, 시침은 그 눈금까지 10° 남았습니다. 앞의 큰 눈금에서는 30° − 10° = 20° 지났습니다.",
        "시침은 2분에 1° 움직이므로 40분입니다. 그러므로 긴바늘은 8을 가리킵니다.",
        "점선은 긴바늘에서 시계 반대 방향으로 큰 눈금 2칸 떨어져 있으므로 점선의 눈금은 6입니다.",
        "시침은 6이 되기 전, 5와 6 사이에 있으므로 5시 40분입니다.")
    };
  }

  /* 예제 5-2 · 26쪽 */
  {
    const B = [927, 1187.5], C = [1022, 1187.5], A = at(C, 120, 190), D = at(C, 70, 190), E = at(C, 130, 95);
    const X = cross(A, C, E, D);
    const body = fill([A, B, C]) + lines([[A, B], [B, C], [A, X]]) + fill([D, E, C]) + lines([[E, D], [D, C], [C, E]])
      + dashed(X, C, { w: 1 })
      + ring([963, 1151.5], 13.5, { color: "#fff" }) + ring([1012, 1119], 13, { color: "#fff" })
      + right(B, C, A, 12)
      + mark(A, B, C, { r: 27, label: "30°", labelAt: [955, 1045] }) + lead([956, 1053], [944, 1064], at(A, 287, 28.5), true)
      + mark(C, D, B, { r: 19 })
      + path("M936 1028C968 1002 1014 998 1054 1025", { w: 1.1, dash: "5 4" }) + head([1038, 1014], [1056, 1026], 9)
      + word(919, 1012, "ㄱ") + word(917, 1198, "ㄴ") + word(1027, 1202, "ㄷ") + word(1096, 1003, "ㄹ") + word(948, 1115, "ㅁ");
    items["4-1-u2-t5-3"] = {
      prompt: p("오른쪽 그림과 같이 삼각자의 점 ㄷ을 고정하고, 화살표 방향으로 50°만큼 회전시켰다. 각 ㄴㄷㄹ의 크기를 구하여라.")
        + svg("t5-3", [906, 990, 1108, 1214], "삼각자를 점 ㄷ을 중심으로 회전시킨 모양", body, { A, B, C, D, E }),
      answer: "110°",
      solution: sol("삼각자 ㄱㄴㄷ에서 각 ㄱㄷㄴ = 180° − 90° − 30° = 60°입니다.",
        "점 ㄱ은 점 ㄹ로 옮겨졌으므로 회전한 각 ㄱㄷㄹ은 50°입니다.",
        "따라서 각 ㄴㄷㄹ = 60° + 50° = 110°입니다.")
    };
  }
  /* 27쪽 Mission 4 */
  {
    const D = [866, 480], C = [1027, 480], B = [740, 480];
    const A = meet(B, 62, C, 152), E = meet(D, 25, C, 152), Fp = at(D, 50, 161), S = cross(A, C, D, Fp);
    const body = lines([[A, B], [B, D], [A, S], [D, Fp], [Fp, E], [D, E]]) + dashed(S, C) + dashed(D, C)
      + right(A, B, C, 11)
      + mark(S, A, Fp, { r: 13, label: "102°", labelAt: [912, 391] })
      + mark(E, Fp, C, { r: 14, label: "㉮", labelAt: [982, 429] })
      + mark(C, A, D, { r: 24, label: "28°", labelAt: [983, 501] }) + lead([981, 491], [982, 473], at(C, 166, 25), true)
      + mark(D, C, E, { r: 24, label: "㉯", labelAt: [910, 502] }) + lead([908, 492], [907, 475], at(D, 12, 25), true)
      + path("M933 469C945 455 944 440 918 442", { w: 1 }) + head([930, 439], [915, 442.5], 7)
      + word(796, 346, "ㄱ") + word(728, 489, "ㄴ") + word(1041, 481, "ㄷ") + word(865, 495, "ㄹ") + word(949, 454, "ㅁ")
      + word(970, 343, "ㅂ") + word(898, 424, "ㅅ");
    items["4-1-u2-t5-9"] = {
      prompt: p("다음 그림은 삼각형 ㄱㄴㄷ을 직선 ㄹㅁ을 접는 선으로 하여 화살표 방향으로 접은 것이다. 각 ㉮와 각 ㉯의 합을 구하여라.")
        + svg("t5-9", [716, 332, 1054, 514], "삼각형 종이를 직선 ㄹㅁ으로 접은 모양", body, { A, B, C, D, E, F: Fp, S }),
      answer: "131°",
      solution: sol("접은 것이므로 각 ㄹㅂㅁ은 각 ㄹㄷㅁ과 같은 28°입니다.",
        "102° 옆의 각 ㅂㅅㅁ = 180° − 102° = 78°이므로 각 ㅅㅁㅂ = 180° − 28° − 78° = 74°입니다.",
        "㉮ = 180° − 74° = 106°입니다.",
        "접은 두 각은 같으므로 각 ㄹㅁㄷ = (360° − 106°) ÷ 2 = 127°이고, ㉯ = 180° − 28° − 127° = 25°입니다.",
        "따라서 ㉮ + ㉯ = 106° + 25° = 131°입니다.")
    };
  }
  /* 예제 6-4 · 28쪽 */
  items["4-1-u2-t6-5"] = {
    prompt: p("현진이가 밤에 잠을 자려고 누웠더니 시계의 긴바늘과 짧은바늘이 이루는 작은 쪽의 각도가 135°이고, 긴바늘은 6을 가리키고 있었다. 현진이가 밤에 자려고 누운 시각은 오후 몇 시 몇 분인가?"),
    answer: "오후 10시 30분",
    solution: sol("긴바늘이 6을 가리키므로 30분이고, 긴바늘은 12에서 180° 돌아간 곳에 있습니다.",
      "짧은바늘은 긴바늘과 135° 떨어져 있으므로 180° − 135° = 45° 또는 180° + 135° = 315°인 곳에 있습니다.",
      "45°이면 1시 30분이고, 315°이면 10시 30분입니다.",
      "밤에 자려고 누운 시각이므로 오후 10시 30분입니다.")
  };

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, items);
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 3단원 t1~t3(32~37쪽) 교재 원문. 틀은 source-4-1-simhwa-originals.js.
// 지문·수를 교재대로 옮겼다(2026-12-08). 보유한 답안은 학생 풀이 스캔이라 답은 직접 풀고 계산 코드로 검산했다.
// t1-8(33쪽 Mission 3, 로프 매듭)의 「각각 16cm씩」은 두 로프가 16cm씩 쓰는 것으로 읽는다(2026-12-08 사용자 결정, 91m 90cm).
// t2-4(예제 2-3)의 data-sim-pts 는 어드바이저 원문 판서(boards-o-sim-u3a.js)가 읽는 점 좌표다.
(function (root) {
  "use strict";

  const p = (...lines) => lines.map(line => `<p>${line}</p>`).join("");
  const steps = (...lines) => lines.join("<br>");
  /* 교재의 수 카드 □ 모양 */
  const cards = list => [...list].map(n => `<span style="display:inline-block;width:1.25em;margin:0 2px;border:1px solid #222;text-align:center;line-height:1.35">${n}</span>`).join("");
  /* 교재의 계산 문제 줄맞춤: 두 칸씩 놓고, 좁은 칸에서는 한 줄에 하나씩 내려간다. wide 는 혼자 한 줄 */
  const sums = (list, wide = []) => `<div style="display:flex;flex-wrap:wrap;column-gap:24px;row-gap:14px;margin-top:8px">${list.map((e, i) => `<span style="flex:${wide.includes(i) ? "1 0 100%" : "1 0 calc(50% - 24px)"};white-space:nowrap">(${i + 1}) ${e}</span>`).join("")}</div>`;
  const column = list => list.map((e, i) => `<p style="margin:8px 0 0">(${i + 1}) ${e}</p>`).join("");

  /* 예제 2-3: 묶음 표시(23개, 37개)가 있는 긴 곱셈식 */
  function braced() {
    const tokens = ["23", "×", "23", "×", "23", "×", "⋯", "×", "23", "×", "23", "×", "37", "×", "37", "×", "37", "×", "⋯", "×", "37", "×", "37"];
    /* 좁은 인쇄 칸에서도 글자가 작아지지 않게 곱셈 기호는 좁게 놓는다 */
    const wide = { "×": 13, "⋯": 18 };
    let x = 4;
    const at = tokens.map(t => { const w = wide[t] || 19, c = x + w / 2; x += w; return c; });
    const total = x + 4, base = 50;
    const text = tokens.map((t, i) => `<text x="${at[i]}" y="${base}" text-anchor="middle" font-size="16" fill="#222" stroke="none">${t}</text>`).join("");
    const brace = (a, b, label) => {
      const x0 = at[a] - 9, x1 = at[b] + 9, m = (x0 + x1) / 2, y = 28;
      return `<path d="M${x0} ${y + 6}Q${x0 + 3} ${y} ${x0 + 14} ${y}L${m - 8} ${y}Q${m - 1} ${y} ${m} ${y - 5}Q${m + 1} ${y} ${m + 8} ${y}L${x1 - 14} ${y}Q${x1 - 3} ${y} ${x1} ${y + 6}"/><text x="${m}" y="17" text-anchor="middle" font-size="13" fill="#222" stroke="none">${label}</text>`;
    };
    const pts = { A: [at[0], base], B: [at[10], base], C: [at[12], base], D: [at[22], base], M: [at[11], base] };
    return `<svg viewBox="0 0 ${total} 80" width="${total}" height="80" role="img" aria-label="23을 23개, 37을 37개 곱하는 식" data-sim-u3a="braces" data-sim-pts='${JSON.stringify(pts)}' fill="none" stroke="#222" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" style="display:block;max-width:100%;height:auto;margin:14px auto 0">${brace(0, 10, "23개")}${brace(12, 22, "37개")}${text}</svg>`;
  }

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, {
    /* ---------------- 개념탐구 1 (32~33쪽) ---------------- */
    "4-1-u3-t1": {
      prompt: p("한 상자에 15개씩 들어있는 초콜릿 4660상자를 낱개로 한 개씩 포장하려고 한다. 한 사람이 1분 동안 27개를 포장할 수 있다면 18사람이 2시간 15분 동안 작업했을 때 포장하지 못하고 남은 초콜릿은 몇 개인가?"),
      answer: "4290개",
      solution: steps("초콜릿은 모두 15×4660=69900(개)입니다.", "2시간 15분은 135분입니다.", "18사람이 1분 동안 포장하는 초콜릿은 27×18=486(개)입니다.", "135분 동안 포장하는 초콜릿은 486×135=65610(개)입니다.", "남은 초콜릿은 69900−65610=4290(개)입니다.")
    },
    "4-1-u3-t1-2": {
      prompt: p("어느 채소 가게에서 옥수수는 한 개 650원에 사 와서 900원에 팔고, 감자는 한 개에 460원에 사 와서 850원에 판다. 오늘 이 가게에서 옥수수는 32개, 감자는 45개 팔았다면 이익금은 모두 얼마인가?"),
      answer: "25550원",
      solution: steps("옥수수 한 개의 이익은 900−650=250(원)이므로 32개의 이익은 250×32=8000(원)입니다.", "감자 한 개의 이익은 850−460=390(원)이므로 45개의 이익은 390×45=17550(원)입니다.", "이익금은 모두 8000+17550=25550(원)입니다.")
    },
    "4-1-u3-t1-3": {
      prompt: p("길이가 8m인 트럭이 1초에 875cm씩 가는 빠르기로 일정하게 달리고 있다. 이 트럭이 터널을 완전히 통과하는데 1분 12초가 걸렸다면 터널의 길이는 몇 m인가?"),
      answer: "622m",
      solution: steps("1분 12초는 72초입니다.", "72초 동안 간 거리는 875×72=63000(cm), 곧 630m입니다.", "터널을 완전히 통과하려면 (터널의 길이)+(트럭의 길이)만큼 가야 합니다.", "터널의 길이는 630−8=622(m)입니다.")
    },
    "4-1-u3-t1-4": {
      prompt: p("국진이네 4학년은 한 반에 34명씩이고 모두 여덟 반이 있다. 어느 박물관의 입장료는 800원이고, 10명이 입장하면 10명 입장료의 800원을 할인해 준다. 국진이네 학교 4학년 학생이 모두 이 박물관에 입장하려면 얼마의 입장료를 내야 하는가?"),
      answer: "196000원",
      solution: steps("4학년 학생은 34×8=272(명)입니다.", "할인하기 전의 입장료는 800×272=217600(원)입니다.", "272명에는 10명씩 묶음이 27개 있으므로 할인받는 돈은 800×27=21600(원)입니다.", "내야 하는 입장료는 217600−21600=196000(원)입니다.")
    },
    "4-1-u3-t1-5": {
      prompt: p("원 모양의 호수의 둘레에 45m 간격으로 나무를 심었더니 13번째 나무와 49번째 나무가 마주 보게 되었다. 호수의 둘레는 몇 m인가? (단, 나무의 두께는 생각하지 않는다.)"),
      answer: "3240m",
      solution: steps("13번째 나무에서 49번째 나무까지의 간격은 49−13=36(군데)이고, 이것이 호수 둘레의 반입니다.", "호수 둘레 전체의 간격은 36×2=72(군데)입니다.", "호수의 둘레는 45×72=3240(m)입니다.")
    },
    "4-1-u3-t1-6": {
      prompt: p("창고 안에 한 상자에 24개씩 들어있는 음료수 상자 148개가 있다. 창고 안에는 음료수가 모두 몇 병 있는가?"),
      answer: "3552병",
      solution: steps("한 상자에 24병씩 148상자이므로 24×148=3552(병)입니다.")
    },
    "4-1-u3-t1-7": {
      prompt: p("지영이네 가게에서 음료수 1병을 팔면 이익이 240원이다. 어제는 3000병을 팔았고 오늘은 어제보다 400병 적게 팔았다. 어제와 오늘 음료수를 팔아서 생긴 이익은 모두 얼마인가?"),
      answer: "1344000원",
      solution: steps("오늘 판 음료수는 3000−400=2600(병)입니다.", "어제와 오늘 판 음료수는 모두 3000+2600=5600(병)입니다.", "생긴 이익은 240×5600=1344000(원)입니다.")
    },
    "4-1-u3-t1-8": {
      prompt: p("길이가 2m 73cm인 로프 38개를 연결하여 긴 로프를 만들었다. 두 로프는 매듭을 지어 연결하였는데 매듭을 짓는데 각각 16cm씩 사용되었다면 새로 만든 긴 로프의 길이는 얼마이겠는가?"),
      answer: "91m 90cm",
      solution: steps("로프 38개의 길이의 합은 273×38=10374(cm)입니다.", "매듭은 로프 사이마다 하나씩이므로 38−1=37(개)입니다.", "매듭 하나에 두 로프가 16cm씩 쓰므로 16×2=32(cm)가 줄어듭니다.", "매듭 37개에서 줄어드는 길이는 32×37=1184(cm)입니다.", "긴 로프의 길이는 10374−1184=9190(cm), 곧 91m 90cm입니다.")
    },
    "4-1-u3-t1-9": {
      prompt: p("태규네 과수원에서 수확한 과일을 남김없이 상자에 담았다. 한 상자에 귤은 42개씩 198상자, 사과는 35개씩 238상자, 복숭아는 22개씩 368상자를 각각 담았다. 귤, 사과, 복숭아 중에서 가장 많이 수확한 과일은 가장 적게 수확한 과일보다 몇 개 더 많은가?"),
      answer: "234개",
      solution: steps("귤은 42×198=8316(개)입니다.", "사과는 35×238=8330(개)입니다.", "복숭아는 22×368=8096(개)입니다.", "가장 많은 사과는 가장 적은 복숭아보다 8330−8096=234(개) 더 많습니다.")
    },
    "4-1-u3-t1-10": {
      prompt: p("어느 마을에 있는 시계탑의 종은 1시 정각에는 한 번, 2시 정각에는 2번, 3시 정각에는 3번 ... 이와 같이 매시간 정각에 종을 울려 시각을 알린다. 1년을 365일로 계산한다면 이 시계탑의 종은 1년 동안 몇 번 울리는지 구하여라. (자정과 정오에 각각 12번씩 울린다.)"),
      answer: "56940번",
      solution: steps("1시부터 12시까지 종이 울리는 횟수는 1+2+3+⋯+12=13×6=78(번)입니다.", "하루에는 이것이 오전과 오후로 두 번 되풀이되므로 78×2=156(번) 울립니다.", "1년 동안에는 156×365=56940(번) 울립니다.")
    },
    "4-1-u3-t1-11": {
      prompt: p("한 상자에 20개씩 들어있는 필통 1557상자를 낱개로 한 개씩 포장하려고 한다. 한 사람이 1분 동안 16개를 포장할 수 있다면 24사람이 1시간 20분 동안 작업했을 때 포장하지 못하고 남은 필통은 몇 개인가?"),
      answer: "420개",
      solution: steps("필통은 모두 20×1557=31140(개)입니다.", "1시간 20분은 80분입니다.", "24사람이 1분 동안 포장하는 필통은 16×24=384(개)입니다.", "80분 동안 포장하는 필통은 384×80=30720(개)입니다.", "남은 필통은 31140−30720=420(개)입니다.")
    },

    /* ---------------- 개념탐구 2 (34~35쪽) ---------------- */
    "4-1-u3-t2": {
      prompt: p("(1) 333 ... 333(3이 299개)×299를 계산하여 어떤 수를 얻었다. 이 수의 모든 자리의 수의 합은 얼마인가?", "(2) 3125×32를 계산하고, 그런 결과가 나온 이유를 생각해 보자.", `(3) 수 카드 ${cards("134689")}를 한 번씩 모두 사용하여 곱이 가장 큰 (세 자리 수)×(세 자리 수)의 곱셈식을 만들어 보아라.`),
      answer: "(1) 1812 / (2) 100000 (10을 다섯 번 곱한 것과 같기 때문) / (3) 941×863=812083",
      solution: steps("(1) 299=300−1이므로 333…333×299=333…333×300−333…333입니다.", "333…333(3이 299개)×300은 9가 299개 있고 그 뒤에 0이 2개 있는 수입니다.", "여기에서 333…333(3이 299개)을 빼면 99, 6이 296개, 567이 차례로 이어진 수입니다.", "각 자리의 수의 합은 9+9+6×296+5+6+7=1812입니다.", "(2) 3125=5×5×5×5×5입니다.", "32=2×2×2×2×2입니다.", "5와 2를 하나씩 짝지으면 10×10×10×10×10=100000입니다.", "(3) 백의 자리에 9와 8, 십의 자리에 6과 4, 일의 자리에 3과 1을 놓아야 곱이 큽니다.", "그중 941×863=812083과 943×861=811923을 비교합니다.", "두 수의 차가 작을수록 곱이 커지므로 941×863=812083이 가장 큽니다.")
    },
    "4-1-u3-t2-2": {
      prompt: p("다음 계산을 하여라.") + sums(["72×99", "87×72+72×13", "559×93−59×93", "71×79+26×71−71×95", "99999×22222+33333×33334"], [4]),
      answer: "(1) 7128 / (2) 7200 / (3) 46500 / (4) 710 / (5) 3333300000",
      solution: steps("(1) 72×99=72×100−72=7200−72=7128", "(2) 72×(87+13)=72×100=7200", "(3) (559−59)×93=500×93=46500", "(4) 71×(79+26−95)=71×10=710", "(5) 99999=33333×3이므로 99999×22222=33333×66666입니다.", "33333×(66666+33334)=33333×100000=3333300000")
    },
    "4-1-u3-t2-3": {
      prompt: p("다음 계산을 하여라.") + sums(["488×25", "5×7×25×3×16", "28×75×15×6", "2×4×8×16×777×625×125×25×5"]),
      answer: "(1) 12200 / (2) 42000 / (3) 189000 / (4) 7770000000000",
      solution: steps("(1) 488=122×4이므로 122×(4×25)=122×100=12200", "(2) (5×7×3)×(25×16)=105×400=42000", "(3) 28=7×4이므로 7×(4×75)×(15×6)=7×300×90=189000", "(4) (2×5)×(4×25)×(8×125)×(16×625)×777로 묶습니다.", "10×100×1000×10000×777=7770000000000")
    },
    "4-1-u3-t2-4": {
      prompt: p("다음 곱셈의 일의 자리 수는 무엇인가?") + braced(),
      answer: "9",
      solution: steps("23을 곱해 갈 때 일의 자리 수는 3, 9, 7, 1이 되풀이됩니다.", "23÷4=5…3이므로 23을 23개 곱한 수의 일의 자리 수는 7입니다.", "37을 곱해 갈 때 일의 자리 수는 7, 9, 3, 1이 되풀이됩니다.", "37÷4=9…1이므로 37을 37개 곱한 수의 일의 자리 수는 7입니다.", "7×7=49이므로 구하는 일의 자리 수는 9입니다.")
    },
    "4-1-u3-t2-5": {
      prompt: p(`수 카드 ${cards("24567")}을 한 번씩 모두 사용하여 곱이 가장 큰 (세 자리 수)×(두 자리 수)의 곱셈식과 곱이 가장 작은 곱셈식을 만들어 보아라.`),
      answer: "가장 큰 곱: 652×74=48248, 가장 작은 곱: 467×25=11675",
      solution: steps("곱이 가장 크려면 높은 자리에 큰 수를 놓습니다.", "752×64=48128, 642×75=48150, 652×74=48248을 비교하면 652×74가 가장 큽니다.", "곱이 가장 작으려면 높은 자리에 작은 수를 놓습니다.", "567×24=13608, 457×26=11882, 467×25=11675를 비교하면 467×25가 가장 작습니다.")
    },
    "4-1-u3-t2-6": {
      prompt: p("다음을 계산하여라.") + column(["39×54+66×39", "234×98−84×98", "3245×43−3245×28+649×25×3", "1999999×444444"]),
      answer: "(1) 4680 / (2) 14700 / (3) 97350 / (4) 888887555556",
      solution: steps("(1) 39×(54+66)=39×120=4680", "(2) (234−84)×98=150×98=14700", "(3) 3245=649×5이므로 649×25×3=3245×15입니다.", "3245×(43−28+15)=3245×30=97350", "(4) 1999999=2000000−1이므로 2000000×444444−444444=888888000000−444444=888887555556")
    },
    "4-1-u3-t2-7": {
      prompt: p("다음 계산을 하여라.") + column(["250000×4000", "5×9×7×2", "888×125", "2048×50"]),
      answer: "(1) 1000000000 / (2) 630 / (3) 111000 / (4) 102400",
      solution: steps("(1) 25×4=100이고 그 뒤에 0을 4+3=7(개) 붙이면 1000000000입니다.", "(2) (5×2)×(9×7)=10×63=630", "(3) 888=111×8이므로 111×(8×125)=111×1000=111000", "(4) 2048=1024×2이므로 1024×(2×50)=1024×100=102400")
    },
    "4-1-u3-t2-8": {
      prompt: p("22222222×399999를 계산한 값의 각 자리 수를 모두 더하면 얼마인가?"),
      answer: "93",
      solution: steps("399999=400000−1이므로 22222222×400000−22222222를 계산합니다.", "8888888800000−22222222=8888866577778", "각 자리 수를 모두 더하면 8+8+8+8+8+6+6+5+7+7+7+7+8=93입니다.")
    },
    "4-1-u3-t2-9": {
      prompt: p("어떤 세 자리 수에 87을 곱한 것과 78을 곱한 값의 차가 2277이다. 이 세 자리 수는 얼마인가?"),
      answer: "253",
      solution: steps("두 곱의 차는 어떤 수를 87−78=9(번) 더한 값과 같습니다.", "(어떤 수)×9=2277이므로 어떤 수는 2277÷9=253입니다.")
    },
    "4-1-u3-t2-10": {
      prompt: p(`수 카드 ${cards("13478")}을 한 번씩 모두 사용하여 (세 자리 수)×(두 자리 수)의 식을 만들 때, 곱이 가장 클 때와 가장 작을 때의 차를 구하여라.`),
      answer: "56211",
      solution: steps("곱이 가장 클 때는 741×83=61503입니다.", "곱이 가장 작을 때는 378×14=5292입니다.", "두 곱의 차는 61503−5292=56211입니다.")
    },
    "4-1-u3-t2-11": {
      prompt: p("각 자리 수의 합이 19이고 천의 자리 수를 제외한 각 자리 수의 곱이 24인 네 자리 수와 79의 곱 중에서 가장 큰 것을 구하여라."),
      answer: "760138",
      solution: steps("곱이 24인 세 숫자는 (1, 3, 8), (1, 4, 6), (2, 2, 6), (2, 3, 4)입니다.", "천의 자리 수는 19에서 세 숫자의 합을 뺀 수이므로 차례로 7, 8, 9, 10입니다. 10은 한 자리 수가 아닙니다.", "곱이 가장 크려면 네 자리 수가 가장 커야 하므로 천의 자리 수가 9인 9622입니다.", "구하는 곱은 9622×79=760138입니다.")
    },

    /* ---------------- 개념탐구 3 (36~37쪽) ---------------- */
    "4-1-u3-t3": {
      prompt: p("어느 과일 가게에서 배 600개를 528000원에 사서 한 개에 220원의 이익을 붙여 팔다가 몇 개는 썩어서 버렸다. 배를 팔아서 108900원의 이익을 남겼다면 썩어서 버린 배는 몇 개인가?"),
      answer: "21개",
      solution: steps("배 한 개를 사 온 값은 528000÷600=880(원)입니다.", "배 한 개를 파는 값은 880+220=1100(원)입니다.", "배를 팔고 받은 돈은 528000+108900=636900(원)입니다.", "판 배는 636900÷1100=579(개)입니다.", "버린 배는 600−579=21(개)입니다.")
    },
    "4-1-u3-t3-2": {
      prompt: p("도로의 양쪽에 처음부터 끝까지 12m 간격으로 나무를 심었다. 심은 나무가 216그루라면 도로의 길이는 몇 m인가? (단, 나무의 두께는 생각하지 않는다.)"),
      answer: "1284m",
      solution: steps("도로 한쪽에 심은 나무는 216÷2=108(그루)입니다.", "처음부터 끝까지 심었으므로 나무 사이의 간격은 108−1=107(군데)입니다.", "도로의 길이는 12×107=1284(m)입니다.")
    },
    "4-1-u3-t3-3": {
      prompt: p("토마토밭에서 토마토를 38개씩 25바구니 수확했다. 그중 상처가 난 토마토 13개를 빼고 한 상자에 15개씩 담아서 팔기로 했다. 한 상자에 11000원, 낱개 토마토는 한 개에 1000원씩 받고 모두 팔았다면 토마토를 판 금액은 모두 얼마인가?"),
      answer: "689000원",
      solution: steps("팔 수 있는 토마토는 38×25−13=937(개)입니다.", "937÷15=62…7이므로 62상자가 되고 낱개 7개가 남습니다.", "상자를 팔아 받은 돈은 11000×62=682000(원)이고 낱개를 팔아 받은 돈은 1000×7=7000(원)입니다.", "토마토를 판 금액은 모두 682000+7000=689000(원)입니다.")
    },
    "4-1-u3-t3-4": {
      prompt: p("어느 공장에서 ㉮ 기계는 종이컵을 한 시간 동안에 950개 만들고 ㉯ 기계는 상자를 하루 동안에 912개 만든다. ㉯ 기계가 한 시간 동안에 만든 상자에 ㉮ 기계가 한 시간 동안에 만든 종이컵을 똑같이 나누어 담으려면 한 상자에 몇 개씩 담아야 하는가? 단, 기계는 하루 24시간 동안 작동한다."),
      answer: "25개",
      solution: steps("㉯ 기계가 한 시간 동안 만드는 상자는 912÷24=38(상자)입니다.", "㉮ 기계가 한 시간 동안 만드는 종이컵 950개를 38상자에 똑같이 나누어 담습니다.", "한 상자에 950÷38=25(개)씩 담아야 합니다.")
    },
    "4-1-u3-t3-5": {
      prompt: p("인수는 매일 아침 우유 한 개와 요구르트 한 개를 배달시켜서 먹는다. 6월 초에 우유 한 개의 값은 350원, 요구르트 한 개의 값은 540원이었다. 어느 날 우유는 370원, 요구르트는 580원으로 인상되었다. 6월에 낸 우유와 요구르트의 값이 모두 28020원일 때, 우유와 요구르트값이 인상된 날은 며칠인지 구하여라."),
      answer: "6월 9일",
      solution: steps("인상 전 하루 값은 350+540=890(원), 인상 후 하루 값은 370+580=950(원)입니다.", "6월은 30일이므로 30일 내내 인상 전 값이었다면 890×30=26700(원)입니다.", "실제로 더 낸 돈은 28020−26700=1320(원)이고, 인상 후에는 하루에 950−890=60(원)씩 더 냅니다.", "인상 후 값을 낸 날은 1320÷60=22(일)입니다.", "30−22=8(일) 동안은 인상 전 값을 냈으므로 인상된 날은 6월 9일입니다.")
    },
    "4-1-u3-t3-6": {
      prompt: p("색종이 881장을 27명의 학생에게 똑같이 나누어 주려고 했더니 몇 장이 모자랐다. 색종이를 남김없이 똑같이 나누어 주려면 적어도 몇 장을 더 사야 하는가?"),
      answer: "10장",
      solution: steps("881÷27=32…17이므로 32장씩 나누어 주면 17장이 남습니다.", "한 장씩 더 주어 33장씩 나누어 주려면 27−17=10(장)이 모자랍니다.", "적어도 10장을 더 사야 합니다.")
    },
    "4-1-u3-t3-7": {
      prompt: p("인성이는 416쪽 짜리 동화책을 하루에 18쪽씩 읽어 며칠 만에 모두 읽었다. 태희는 인성이와 같은 날수 동안 408쪽 짜리 동화책을 모두 읽었다. 두 사람이 576쪽 짜리 위인전을 같은 날 읽기 시작하였다면 누가 며칠 더 빨리 책을 모두 읽었겠는가? (두 사람 각각 매일 같은 쪽수씩 읽는다.)"),
      answer: "인성, 2일",
      solution: steps("416÷18=23…2이므로 인성이는 24일 만에 동화책을 다 읽었습니다.", "태희는 408쪽을 24일 동안 읽었으므로 하루에 408÷24=17(쪽)씩 읽습니다.", "위인전을 인성이는 576÷18=32(일) 만에 다 읽습니다.", "태희는 576÷17=33…15이므로 34일 만에 다 읽습니다.", "인성이가 34−32=2(일) 더 빨리 읽습니다.")
    },
    "4-1-u3-t3-8": {
      prompt: p("1분 16초 동안 608번을 회전하는 ㈎ 톱니바퀴와 49초 동안 637번을 회전하는 ㈏ 톱니바퀴가 있다. ㈎와 ㈏ 톱니바퀴가 2분 18초 동안 회전한 횟수의 차는 몇 번인가?"),
      answer: "690번",
      solution: steps("1분 16초는 76초이므로 ㈎ 톱니바퀴는 1초에 608÷76=8(번) 회전합니다.", "㈏ 톱니바퀴는 1초에 637÷49=13(번) 회전합니다.", "2분 18초는 138초이고 1초마다 13−8=5(번)씩 차이가 납니다.", "회전한 횟수의 차는 5×138=690(번)입니다.")
    },
    "4-1-u3-t3-9": {
      prompt: p("태양 주위를 한 바퀴 도는 데 지구는 365일, 화성은 98주 1일, 수성은 88일 걸린다고 할 때 화성이 태양 주위를 한 바퀴 도는 동안 수성은 태양 주위를 몇 바퀴 돌고 며칠이 남게 되는가?(1년은 365일로 계산한다.)"),
      answer: "7바퀴, 71일",
      solution: steps("화성이 한 바퀴 도는 98주 1일은 7×98+1=687(일)입니다.", "687÷88=7…71이므로 수성은 태양 주위를 7바퀴 돌고 71일이 남습니다.")
    },
    "4-1-u3-t3-10": {
      prompt: p("설탕 6kg 100g을 ㉮, ㉯, ㉰ 세 봉지에 나누어 담으려고 한다. ㉯봉지에는 ㉮봉지의 3배보다 50g 많게 담고, ㉰봉지에는 ㉯봉지의 3배보다 50g 많게 나누어 담는다면 ㉰봉지에 담은 설탕은 몇 g인가?"),
      answer: "4250g",
      solution: steps("6kg 100g은 6100g입니다.", "㉯봉지의 설탕은 ㉮×3+50입니다.", "㉰봉지의 설탕은 ㉯×3+50=㉮×9+200입니다.", "세 봉지를 더하면 ㉮×13+250=6100입니다.", "㉮봉지의 설탕은 (6100−250)÷13=450(g)입니다.", "㉰봉지에 담은 설탕은 450×9+200=4250(g)입니다.")
    },
    "4-1-u3-t3-11": {
      prompt: p("길이가 108m인 열차가 1초에 43m를 가는 빠르기로 터널에 진입해서 완전히 빠져나가는데 23초가 걸렸다. 길이가 111m인 열차가 1초에 32m를 가는 빠르기로 이 터널에 진입해서 완전히 빠져나갈 때까지 걸리는 시간은 몇 초인가?"),
      answer: "31초",
      solution: steps("첫 번째 열차가 23초 동안 간 거리는 43×23=989(m)입니다.", "이 거리는 (터널의 길이)+(열차의 길이)이므로 터널의 길이는 989−108=881(m)입니다.", "두 번째 열차가 완전히 빠져나가려면 881+111=992(m)를 가야 합니다.", "걸리는 시간은 992÷32=31(초)입니다.")
    }
  });
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 3단원 t4~t6(38~43쪽) 교재 원문. 틀은 source-4-1-simhwa-originals.js.
// 지문·수·식 모양은 교재 쪽 그대로다. 식·세로셈·찢어진 종이는 흑백 SVG로 그리고,
// 칸 위치는 data-pts 에 남겨 원문 판서(advisor/boards-o-sim-u3b.js)가 읽는다.
// 답은 계산값이다(답안 책은 공식 정답지가 아니다. t6-6은 계산값 1008로, 답안의 90과 다르다).
(function (root) {
  "use strict";
  const INK = "#222";
  const n = v => Math.round(v * 10) / 10;
  const T = (x, y, s, size = 20, bold = false) =>
    `<text x="${n(x)}" y="${n(y + size * .35)}" text-anchor="middle" style="font-family:inherit;font-size:${size}px;fill:${INK}${bold ? ";font-weight:700" : ""}">${s}</text>`;
  const rect = (x, y, w, h, rx = 0) =>
    `<rect x="${n(x - w / 2)}" y="${n(y - h / 2)}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ""} style="fill:none;stroke:${INK};stroke-width:1.3px"/>`;
  const line = (x1, y1, x2, y2) => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" style="stroke:${INK};stroke-width:1.4px"/>`;
  const dot = (x, y) => `<circle cx="${n(x)}" cy="${n(y)}" r="1.8" style="fill:${INK}"/>`;
  const svg = (key, w, h, aria, body, pts, style = "margin:8px auto") =>
    `<svg viewBox="0 0 ${n(w)} ${n(h)}" width="${n(w)}" height="${n(h)}" data-fig="${key}"${pts ? ` data-pts='${JSON.stringify(pts)}'` : ""} style="max-width:100%;height:auto;display:block;${style}" role="img" aria-label="${aria}">${body}</svg>`;

  /* ===== 가로식 =====
     items: 글자 문자열 또는 ["box"](빈칸). "⋯"는 가운뎃점 세 개로 그린다. X 는 items 순서의 가운데 x.
     frame 은 교재의 네모 테두리 너비, below 는 판서를 적는 아래 여백. */
  const expression = (key, items, aria, { frame = 0, boxW = 18, boxH = 20, h = 48, below = 0, minW = 0 } = {}) => {
    const widthOf = it => Array.isArray(it) ? boxW + 3 : it === "⋯" ? 24 : /^[×÷=]$/.test(it) ? 28 : /^[㉠-㉿]$/.test(it) ? 21 : it.length * 11 + 1;
    const total = items.reduce((s, it) => s + widthOf(it), 0), fw = Math.max(frame, total + 24), w = Math.max(fw, minW);
    let x = (w - total) / 2;
    const cy = h / 2, X = [];
    let body = frame ? `<rect x="${n((w - fw) / 2 + 1)}" y="4" width="${n(fw - 2)}" height="${h - 8}" style="fill:none;stroke:${INK};stroke-width:1.2px"/>` : "";
    items.forEach(it => {
      const iw = widthOf(it), c = x + iw / 2;
      if (Array.isArray(it)) body += rect(c, cy, boxW, boxH);
      else if (it === "⋯") body += dot(c - 6, cy) + dot(c, cy) + dot(c + 6, cy);
      else body += T(c, cy, it);
      X.push(n(c));
      x += iw;
    });
    return svg(key, w, h + below, aria, body, { X, y: n(cy), h, w: n(w) });
  };

  /* ===== 세로셈 =====
     rows: 줄마다 [열, 토큰, 답]. 토큰: 숫자·×·㉠ 글자, "□"(빈칸), "○"(모서리 둥근 빈칸), "[㉠]"(네모 안 기호), "@가"(칠해진 동그라미 글자).
     filled 이면 빈칸·기호 자리에 답 숫자를 굵게 쓴다. */
  const vertical = (key, o, filled = false) => {
    const { rows, P = 28, x0 = 20, gap = 0, split = 99, rules = [], bracket, border, aria, style, below = 0 } = o;
    const X = [], Y = rows.map((_, r) => 24 + r * 32);
    const cols = Math.max(...rows.flat().map(c => Math.ceil(c[0]))) + 1;
    for (let c = 0; c < cols; c++) X.push(x0 + c * P + (c >= split ? gap : 0));
    const xAt = c => Number.isInteger(c) ? X[c] : x0 + c * P;
    const w = X[cols - 1] + P / 2 + (border ? 22 : 8), h = Y[Y.length - 1] + 24 + (filled ? 0 : below);
    let body = border ? `<rect x="1" y="1" width="${n(w - 2)}" height="${n(h - 2)}" style="fill:none;stroke:${INK};stroke-width:1.1px"/>` : "";
    rows.forEach((row, r) => row.forEach(([c, token, answer]) => {
      const x = xAt(c), y = Y[r], blank = token === "□" || token === "○";
      if (blank) body += rect(x, y, 22, 26, token === "○" ? 5 : 0);
      else if (token[0] === "[") body += rect(x, y, 26, 28);
      if (filled && answer !== undefined) body += T(x, y, answer, 20, true);
      else if (blank) return;
      else if (token[0] === "[") body += T(x, y, token.slice(1, -1), 19);
      else if (token[0] === "@") body += `<circle cx="${n(x)}" cy="${n(y)}" r="11.5" style="fill:#c8c8c8;stroke:#777;stroke-width:1px"/>` + T(x, y, token.slice(1), 15, true);
      else body += T(x, y, token);
    }));
    rules.forEach(([after, from, to]) => { body += line(from, Y[after] + 16, to < 0 ? w + to : to, Y[after] + 16); });
    if (bracket) {
      const [bx, r] = bracket;
      body += `<path d="M${bx} ${Y[r] - 16}Q${bx + 9} ${Y[r]} ${bx} ${Y[r] + 16}" style="fill:none;stroke:${INK};stroke-width:1.4px"/>`;
    }
    /* 네 문항 인쇄의 그림 높이 제한(150px)에 눌려 숫자가 작아지지 않게 제 높이를 지킨다 */
    return svg(filled ? `${key}-a` : key, w, h, filled ? `${aria} 정답` : aria, body, { X: X.map(n), Y, w: n(w) }, `${style || "margin:8px auto"}${filled ? "" : `;max-height:${n(h)}px`}`);
  };

  const beside = (text, figure) =>
    `<div style="display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start;justify-content:center"><p style="flex:1 1 270px;margin:0">${text}</p>${figure}</div>`;
  const BESIDE = "flex:0 0 auto;margin:0 auto";
  const card = d => `<span style="display:inline-block;width:1.25em;margin:0 2px;border:1px solid #222;text-align:center;line-height:1.35">${d}</span>`;
  const framed = html => `<div style="border:1px solid #222;border-radius:8px;width:fit-content;max-width:100%;box-sizing:border-box;margin:8px auto;padding:8px 18px;text-align:left">${html}</div>`;
  const lines = (...list) => list.join("<br>");

  /* ===== 개념탐구 4: 양쪽이 찢어진 종이(교재 400dpi 좌표) ===== */
  const torn = (() => {
    const x = X => n((X - 224) * .4 + 46), yy = Y => n((Y - 56) * .4 + 3);
    const edge = [[237, 62], [806, 60], [789, 80], [796, 85], [787, 93], [797, 113], [785, 128], [796, 142], [785, 160], [788, 165], [815, 188],
      [233, 190], [241, 170], [241, 163], [229, 150], [250, 141], [245, 120], [233, 112], [244, 106], [241, 100], [239, 78]];
    const y = yy(127);
    const body = `<path d="M${edge.map(([a, b]) => `${x(a)} ${yy(b)}`).join("L")}Z" style="fill:#fff;stroke:${INK};stroke-width:1.3px;stroke-linejoin:round"/>` +
      T(x(274), y, "8", 24) + T(x(343), y, "÷", 24) + T(x(422), y, "36", 24) + T(x(524), y, "=", 24) + T(x(631), y, "26", 24) + dot(x(710), y) + dot(x(745), y);
    return svg("u3t4", x(815) + 46, yy(190) + 26, "양쪽이 찢어진 종이에 보이는 8÷36=26··", body,
      { eight: x(274), d36: x(422), q: x(631), dots: x(728), y, w: n(x(815) + 46), below: n(yy(190) + 13) });
  })();

  /* ===== 개념탐구 5: 물감이 묻은 식 ===== */
  const paint = svg("u3t5", 298, 108, "두 수가 물감에 가려진 나눗셈식 ㉠÷(가려진 수)=20⋯29",
    `<path d="M6 6L292 6L292 66L278 80L6 80Z" style="fill:#fff;stroke:#222;stroke-width:1.2px"/><path d="M278 80Q282 72 280 66Q286 69 292 66Z" style="fill:#ddd;stroke:#222;stroke-width:1.2px;stroke-linejoin:round"/>` +
    `<path d="M38 27Q49 29 60 24Q68 24 69 31L65 55Q63 59 55 59L45 62Q39 61 38 55L33 32Q33 27 38 27Z" style="fill:#b4b4b4;stroke:#777;stroke-width:1px"/>` + T(51, 43, "㉠", 22) +
    T(86, 43, "÷", 24) +
    `<path d="M106 33Q114 28 122 31Q132 26 139 29Q154 40 154 47Q152 57 136 58L110 60Q99 59 100 48Q100 36 106 33Z" style="fill:#8c8c8c;stroke:#666;stroke-width:1px"/>` +
    T(173, 43, "=", 22) + T(196, 43, "20") + dot(215, 43) + dot(222, 43) + dot(229, 43) + T(249, 43, "29"),
    { a: [51, 43], b: [127, 43], q: [196, 43], r: [249, 43] }, "margin:6px auto");

  /* ===== 개념탐구 6 세로셈 ===== */
  const V = {
    u3t6: {
      P: 28, x0: 30, aria: "기호로 나타낸 곱셈 세로셈", style: BESIDE,
      rows: [[[2, "3"], [3, "㉠", "8"], [4, "6"]], [[.7, "×"], [3, "㉡", "2"], [4, "㉢", "7"]],
        [[1, "㉡", "2"], [2, "㉢", "7"], [3, "㉣", "0"], [4, "㉡", "2"]], [[1, "㉢", "7"], [2, "㉢", "7"], [3, "㉡", "2"]],
        [[0, "㉤", "1"], [1, "㉣", "0"], [2, "㉥", "4"], [3, "㉡", "2"], [4, "㉡", "2"]]],
      rules: [[1, 12, -4], [3, 12, -4]]
    },
    u3t62: {
      P: 33, x0: 22, aria: "빈칸에 기호가 있는 곱셈 세로셈", style: BESIDE,
      rows: [[[1, "5"], [2, "4"], [3, "[㉮]", "7"]], [[0, "×"], [2, "[㉯]", "1"], [3, "6"]],
        [[0, "[㉰]", "3"], [1, "2"], [2, "8"], [3, "2"]], [[0, "[㉱]", "5"], [1, "4"], [2, "[㉲]", "7"]],
        [[0, "8"], [1, "7"], [2, "[㉳]", "5"], [3, "2"]]],
      rules: [[1, 4, -2], [3, 4, -2]]
    },
    u3t63: {
      P: 30, x0: 22, gap: 12, split: 2, aria: "기호가 있는 나눗셈 세로셈", style: BESIDE,
      rows: [[[4, "@나", "6"], [5, "4"]], [[0, "@가", "5"], [1, "@나", "6"], [2, "@다", "3"], [3, "@가", "5"], [4, "8"], [5, "4"]],
        [[2, "○", "3"], [3, "○", "3"], [4, "○", "6"]], [[3, "○", "2"], [4, "2"], [5, "○", "4"]], [[3, "○", "2"], [4, "2"], [5, "○", "4"]], [[5, "0"]]],
      rules: [[0, 68, -3], [2, 77, -3], [4, 77, -3]], bracket: [68, 1]
    },
    u3t64: {
      P: 33, x0: 22, aria: "빈칸이 있는 세 자리 수끼리의 곱셈 세로셈", style: BESIDE,
      rows: [[[3, "㉮", "7"], [4, "㉯", "5"], [5, "㉰", "4"]], [[2, "×"], [3, "㉮", "7"], [4, "㉯", "5"], [5, "㉰", "4"]],
        [[2, "□", "3"], [3, "0"], [4, "□", "1"], [5, "6"]], [[1, "□", "3"], [2, "□", "7"], [3, "□", "7"], [4, "0"]],
        [[0, "□", "5"], [1, "□", "2"], [2, "□", "7"], [3, "□", "8"]], [[0, "5"], [1, "□", "6"], [2, "8"], [3, "5"], [4, "□", "1"], [5, "6"]]],
      rules: [[1, 4, -2], [4, 4, -2]]
    },
    u3t65: {
      P: 30, x0: 26, aria: "빈칸이 있는 곱셈 세로셈",
      rows: [[[2, "□", "6"], [3, "□", "2"], [4, "4"], [5, "7"]], [[0, "×"], [4, "8"], [5, "□", "3"]],
        [[1, "1"], [2, "□", "8"], [3, "7"], [4, "□", "4"], [5, "1"]], [[0, "4"], [1, "9"], [2, "□", "9"], [3, "7"], [4, "6"]],
        [[0, "5"], [1, "1"], [2, "8"], [3, "5"], [4, "□", "0"], [5, "1"]]],
      rules: [[1, 6, -2], [3, 6, -2]]
    },
    u3t66: {
      P: 32, x0: 38, border: true, aria: "다섯 자리 수에 4를 곱하는 세로셈",
      rows: [[[1, "㉠", "2"], [2, "㉡", "1"], [3, "㉢", "9"], [4, "㉣", "7"], [5, "㉤", "8"]], [[0, "×"], [5, "4"]],
        [[1, "㉤", "8"], [2, "㉣", "7"], [3, "㉢", "9"], [4, "㉡", "1"], [5, "㉠", "2"]]],
      rules: [[1, 20, -20]]
    },
    u3t67: {
      P: 31, x0: 20, gap: 14, split: 2, aria: "기호가 있는 나눗셈 세로셈",
      rows: [[[3, "[㉠]", "3"], [4, "2"]], [[0, "[㉡]", "2"], [1, "[㉢]", "9"], [2, "9"], [3, "[㉣]", "3"], [4, "[㉤]", "1"]],
        [[2, "8"], [3, "[㉥]", "7"]], [[3, "[㉦]", "6"], [4, "1"]], [[3, "5"], [4, "8"]], [[4, "[㉧]", "3"]]],
      rules: [[0, 69, -2], [2, 80, -2], [4, 80, -2]], bracket: [69, 1]
    },
    u3t69: {
      P: 28, x0: 20, gap: 13, split: 2, aria: "빈칸이 있는 나눗셈 세로셈",
      rows: [[[4, "1"], [5, "□", "3"], [6, "2"]], [[0, "□", "7"], [1, "□", "7"], [2, "□", "1"], [3, "□", "0"], [4, "□", "1"], [5, "6"], [6, "4"]],
        [[3, "□", "7"], [4, "□", "7"]], [[3, "2"], [4, "4"], [5, "6"]], [[3, "□", "2"], [4, "□", "3"], [5, "1"]],
        [[4, "□", "1"], [5, "□", "5"], [6, "□", "4"]], [[4, "□", "1"], [5, "□", "5"], [6, "□", "4"]], [[6, "0"]]],
      rules: [[0, 63, -2], [2, 74, -2], [4, 74, -2], [6, 74, -2]], bracket: [63, 1]
    },
    u3t610: {
      P: 40, x0: 24, below: 40, aria: "㉠㉡2에 4를 곱하는 세로셈",
      rows: [[[1, "㉠"], [2, "㉡"], [3, "2"]], [[0, "×"], [3, "4"]], [[0, "㉢"], [1, "㉣"], [2, "㉤"], [3, "8"]]],
      rules: [[1, 6, -4]]
    }
  };
  const fig = key => vertical(key, V[key]);
  const answerFig = key => vertical(key, Object.assign({}, V[key], { style: "margin:6px auto" }), true);

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, {
    /* ===== 38쪽 ===== */
    "4-1-u3-t4": {
      prompt: `<p>나눗셈을 한 종이의 일부분이다. 나누어지는 수가 될 수 있는 수를 모두 구하여라.</p>${torn}`,
      answer: "938, 948, 958, 968",
      solution: lines("나누는 수가 36, 몫이 26이므로 (나누어지는 수)=36×26+(나머지)=936+(나머지)입니다.", "나머지는 36보다 작으므로 나누어지는 수는 936부터 971까지의 수입니다.", "이 중 일의 자리 숫자가 8인 수는 938, 948, 958, 968입니다.")
    },
    "4-1-u3-t4-2": {
      prompt: "<p>2×㉠의 값과 ㉠÷4의 몫이 모두 세 자리 수인 자연수 ㉠은 모두 몇 개인가?</p>",
      answer: "100개",
      solution: lines("2×㉠이 세 자리 수이므로 ㉠은 50부터 499까지의 수입니다.", "㉠÷4의 몫이 세 자리 수이므로 ㉠은 400부터 3999까지의 수입니다.", "두 조건을 모두 만족하는 ㉠은 400부터 499까지의 수이므로 모두 100개입니다.")
    },
    "4-1-u3-t4-3": {
      prompt: `<p>다음 계산식의 ㉠에 알맞은 수를 구하여라.</p>${expression("u3t43", ["377", "×", "77", "=", "3", "㉠", "9", "×", "91"], "377×77=3㉠9×91", { frame: 320, below: 26 })}`,
      answer: "1",
      solution: lines("왼쪽 식을 계산하면 377×77=29029입니다.", "3㉠9×91=29029이므로 3㉠9=29029÷91=319입니다.", "따라서 ㉠에 알맞은 수는 1입니다.")
    },
    "4-1-u3-t4-4": {
      prompt: `<p>다음 조건을 모두 만족하는 수를 구하여라.</p>${framed("㉠ 세 자리 자연수이다.<br>㉡ 이 수를 81로 나누면 몫은 두 자리 수이고, 이 수를<br>　 82로 나누면 몫은 한 자리 수이다.<br>㉢ 각 자리 수의 합은 12이다.")}`,
      answer: "813",
      solution: lines("81로 나눈 몫이 두 자리 수이므로 이 수는 81×10=810 이상입니다.", "82로 나눈 몫이 한 자리 수이므로 이 수는 82×10=820보다 작습니다.", "810부터 819까지의 수 중에서 각 자리 수의 합이 12인 수는 813입니다.")
    },
    "4-1-u3-t4-5": {
      prompt: "<p>18은 연속한 세 자연수 5, 6, 7의 합이다. 1012를 연속한 8개의 자연수의 합으로 나타낼 때, 8개의 자연수 중에서 가장 작은 수는 얼마인가?</p>",
      answer: "123",
      solution: lines("가장 작은 수를 □라 하면 8개의 수는 □, □+1, □+2, …, □+7입니다.", "8개의 수의 합은 □×8+(1+2+3+4+5+6+7)=□×8+28입니다.", "□×8+28=1012이므로 □×8=984, □=984÷8=123입니다.")
    },
    /* ===== 39쪽 ===== */
    "4-1-u3-t4-6": {
      prompt: `<p>다음 식의 계산 결과가 35000에 가장 가까운 수가 되도록 □ 안에 알맞은 자연수를 구하여라.</p>${expression("u3t46", ["736", "×", ["box"]], "736×□", { frame: 170, minW: 260, below: 40 })}`,
      answer: "48",
      solution: lines("35000÷736=47…408이므로 □에 47과 48을 넣어 비교합니다.", "736×47=34592는 35000과의 차가 408입니다.", "736×48=35328은 35000과의 차가 328입니다.", "차가 더 작으므로 □ 안에 알맞은 수는 48입니다.")
    },
    "4-1-u3-t4-7": {
      prompt: "<p>어떤 자연수에 4를 곱하였더니 네 자리 자연수가 되었다. 이러한 수 중에서 다섯 배 하였을 때 다섯 자리 수가 되는 것은 모두 몇 개인가?</p>",
      answer: "500개",
      solution: lines("4를 곱하여 네 자리 수가 되는 자연수는 250부터 2499까지의 수입니다.", "이 수를 다섯 배 하여 다섯 자리 수가 되려면 2000 이상이어야 합니다.", "두 조건을 만족하는 수는 2000부터 2499까지의 수이므로 모두 500개입니다.")
    },
    "4-1-u3-t4-8": {
      prompt: `<p>현우는 수 카드 ${["1", "5", "4", "8", "7"].map(card).join("")}, 민재는 수 카드 ${["9", "0", "2", "6", "4"].map(card).join("")}를 각각 한 장씩 가지고 있다. 두 사람은 각자 가진 수 카드로 몫이 가장 큰 (세 자리 수)÷(두 자리 수)의 나눗셈식을 만들었다. 만든 나눗셈의 몫은 누구의 식이 얼마나 더 큰가?</p>`,
      answer: "현우, 14",
      solution: lines("몫이 가장 크려면 나누어지는 수는 가장 크게, 나누는 수는 가장 작게 만듭니다.", "현우가 만든 식은 875÷14=62…7이므로 몫은 62입니다.", "민재가 만든 식은 964÷20=48…4이므로 몫은 48입니다. (0은 십의 자리에 올 수 없습니다.)", "현우의 식의 몫이 62−48=14만큼 더 큽니다.")
    },
    "4-1-u3-t4-9": {
      prompt: `<p>네 자연수 ㉠, ㉡, ㉢, ㉣이 다음을 만족할 때 ㉠×㉡×㉢×㉣의 값을 얼마인지 구하여라.</p><div style="border:1px solid #222;width:fit-content;max-width:100%;box-sizing:border-box;margin:8px auto;padding:8px 22px;display:flex;flex-wrap:wrap;gap:4px 26px;justify-content:center"><span style="white-space:nowrap">㉠×㉡=504</span><span style="white-space:nowrap">㉡÷㉢=6</span><span style="white-space:nowrap">㉡×㉣=792</span></div>`,
      answer: "66528",
      solution: lines("㉡÷㉢=6이므로 ㉡=㉢×6입니다.", "㉡×㉣=792에서 ㉢×6×㉣=792이므로 ㉢×㉣=792÷6=132입니다.", "㉠×㉡×㉢×㉣은 (㉠×㉡)과 (㉢×㉣)의 곱이므로 504×132=66528입니다.")
    },
    "4-1-u3-t4-10": {
      prompt: `<p>다음 조건을 모두 만족하는 수를 구하여라.</p><div style="margin:4px 0 0 1em">- 750보다 큰 세 자리 자연수이다.<br>- 78로 나누었을 때 몫과 나머지가 같다.<br>- 각 자리 수의 합이 21이다.</div>`,
      answer: "948",
      solution: lines("몫과 나머지를 □라 하면 이 수는 78×□+□=79×□입니다.", "750보다 큰 세 자리 수는 79×10=790, 79×11=869, 79×12=948입니다.", "각 자리 수의 합은 차례로 16, 23, 21이므로 구하는 수는 948입니다.")
    },
    "4-1-u3-t4-11": {
      prompt: "<p>3627을 연속한 13개의 자연수의 합으로 나타낼 때, 13개의 자연수 중에서 가장 큰 수를 구하여라.</p>",
      answer: "285",
      solution: lines("연속한 13개의 자연수의 합은 가운데 수(7번째 수)를 13번 더한 것과 같습니다.", "가운데 수는 3627÷13=279입니다.", "가장 큰 수는 가운데 수보다 6 큰 279+6=285입니다.")
    },
    /* ===== 40쪽 ===== */
    "4-1-u3-t5": {
      prompt: `<p>다음과 같이 나눗셈식의 일부분에 물감이 묻었다. ㉠에 들어갈 수 있는 자연수 중에서 가장 작은 수를 구하여라.</p>${paint}`,
      answer: "629",
      solution: lines("나머지가 29이므로 나누는 수는 29보다 커야 합니다. 가장 작은 나누는 수는 30입니다.", "㉠=(나누는 수)×20+29이므로 나누는 수가 작을수록 ㉠도 작습니다.", "㉠의 가장 작은 값은 30×20+29=629입니다.")
    },
    "4-1-u3-t5-2": {
      prompt: "<p>17로 나눌 때, 몫과 나머지가 같은 세 자리 자연수 중에서 가장 큰 수와 가장 작은 수의 차는 얼마인가?</p>",
      answer: "180",
      solution: lines("몫과 나머지를 □라 하면 이 수는 17×□+□=18×□입니다.", "나머지는 17보다 작으므로 □는 16까지이고, 세 자리 수가 되려면 □는 6부터입니다.", "가장 작은 수는 18×6=108, 가장 큰 수는 18×16=288입니다.", "두 수의 차는 288−108=180입니다.")
    },
    "4-1-u3-t5-3": {
      prompt: `<p>5장의 수 카드 ${["1", "3", "5", "6", "8"].map(card).join(", ")}을 한 번씩만 사용하여 몫이 7이고 나머지가 68인 나눗셈식을 만들었다. □에 알맞은 수 카드를 찾아보아라.</p>${expression("u3t53", [["box"], ["box"], ["box"], "÷", ["box"], ["box"], "=", "7", "⋯", "68"], "□□□÷□□=7⋯68", { frame: 300, below: 28 })}`,
      answer: "635÷81=7…68",
      solution: lines("나머지가 68이므로 나누는 두 자리 수는 68보다 큰 81, 83, 85, 86 중 하나입니다.", "나누어지는 수는 (나누는 수)×7+68이므로 차례로 635, 649, 663, 670입니다.", "남은 수 카드를 한 번씩 써서 만들 수 있는 것은 나누는 수가 81일 때의 635뿐입니다.", "따라서 635÷81=7…68입니다.")
    },
    "4-1-u3-t5-4": {
      prompt: "<p>어떤 자연수를 23으로 나누어야 할 것을 잘못하여 32로 나누었더니 몫과 나머지가 서로 바뀌었다. 처음 수는 얼마인가?</p>",
      answer: "735",
      solution: lines("23으로 나눈 몫을 ㉠, 나머지를 ㉡이라 하면 처음 수는 23×㉠+㉡이고, 32×㉡+㉠이기도 합니다.", "23×㉠+㉡=32×㉡+㉠의 양쪽에서 ㉠과 ㉡을 하나씩 빼면 22×㉠=31×㉡입니다.", "㉡은 23보다 작아야 하므로 ㉠=31, ㉡=22입니다.", "처음 수는 23×31+22=735입니다.")
    },
    "4-1-u3-t5-5": {
      prompt: "<p>어떤 세 자리 자연수에 95를 더하고 50으로 나누면 몫은 두 자리 수가 되고 나머지는 44가 된다. 처음 세 자리 수를 50으로 나눈 나머지는 얼마인가?</p>",
      answer: "49",
      solution: lines("95를 50으로 나누면 95=50×1+45이므로 95를 더하면 나머지가 45만큼 늘어납니다.", "처음 수를 50으로 나눈 나머지에 45를 더한 수를 50으로 나누면 나머지가 44입니다.", "(처음 수의 나머지)+45=50+44=94이므로 처음 수를 50으로 나눈 나머지는 49입니다.")
    },
    /* ===== 41쪽 ===== */
    "4-1-u3-t5-6": {
      prompt: "<p>250보다 크고 300보다 작은 자연수 중에서 60으로 나누었을 때의 나머지가 가장 큰 수를 구하여라.</p>",
      answer: "299",
      solution: lines("60×4=240이므로 251부터 299까지의 수를 60으로 나눈 몫은 모두 4입니다.", "몫이 같으면 수가 클수록 나머지가 큽니다.", "가장 큰 수 299는 299÷60=4…59이므로 구하는 수는 299입니다.")
    },
    "4-1-u3-t5-7": {
      prompt: "<p>어떤 세 자리 자연수를 35로 나누었을 때 나머지가 가장 크게 되는 수 중에서 500에 가장 가까운 수를 구하여라.</p>",
      answer: "489",
      solution: lines("35로 나눌 때 가장 큰 나머지는 34입니다.", "500에 가까운 수는 35×13+34=489, 35×14+34=524입니다.", "500과의 차는 각각 11, 24이므로 구하는 수는 489입니다.")
    },
    "4-1-u3-t5-8": {
      prompt: `<p>다음 나눗셈식의 나머지가 가장 클 때 ㉠, ㉡에 알맞은 숫자를 각각 구하여라.</p>${expression("u3t58", ["9", "㉠", "㉡", "÷", "73"], "9㉠㉡÷73", { frame: 170, minW: 240, below: 26 })}`,
      answer: "㉠=4, ㉡=8",
      solution: lines("73으로 나눌 때 가장 큰 나머지는 72입니다.", "나머지가 72인 수는 73×11+72=875, 73×12+72=948, 73×13+72=1021입니다.", "9㉠㉡ 꼴인 수는 948이므로 ㉠=4, ㉡=8입니다.")
    },
    "4-1-u3-t5-9": {
      prompt: `<p>세 자리 자연수 95□를 46으로 나누었더니 몫은 두 자리 수이고 나머지는 31이 되었다. □ 안에 알맞은 숫자를 써넣어라.</p>${expression("u3t59", ["95", ["box"], "÷", "46", "=", ["box"], ["box"], "⋯", "31"], "95□÷46=□□⋯31", { boxW: 24, boxH: 32, below: 24 })}`,
      answer: "951÷46=20…31 (차례로 1, 2, 0)",
      solution: lines("95□−31은 46으로 나누어떨어집니다.", "95□−31은 919부터 928까지의 수이고, 이 중 46으로 나누어떨어지는 수는 46×20=920입니다.", "95□=920+31=951이므로 951÷46=20…31입니다.")
    },
    "4-1-u3-t5-10": {
      prompt: "<p>11로 나눌 때 나머지가 9인 세 자리 자연수는 모두 몇 개인가?</p>",
      answer: "82개",
      solution: lines("나머지가 9인 수는 11×□+9입니다.", "가장 작은 세 자리 수는 11×9+9=108, 가장 큰 세 자리 수는 11×90+9=999입니다.", "□는 9부터 90까지이므로 모두 90−9+1=82(개)입니다.")
    },
    "4-1-u3-t5-11": {
      prompt: `<p>[㈎÷㈏]는 ㈎÷㈏의 나머지라고 할 때 다음과 같은 규칙으로 나열한 수들의 합을 구하여라.</p><p style="text-align:center">${["[32÷15],", "[34÷15],", "[36÷15],", "[38÷15],", "⋯,", "[134÷15]"].map(s => `<span style="white-space:nowrap">${s}</span>`).join(" ")}</p>`,
      answer: "371",
      solution: lines("나머지를 차례로 구하면 2, 4, 6, 8, 10, 12, 14, 1, 3, 5, 7, 9, 11, 13, 0이고, 이 15개가 되풀이됩니다.", "15개의 합은 105이고, 수는 모두 (134−32)÷2+1=52(개)입니다.", "52=15×3+7이므로 15개씩 3번 되풀이하고 2, 4, 6, 8, 10, 12, 14가 남습니다.", "남은 수의 합은 56이므로 전체의 합은 105×3+56=371입니다.")
    },
    /* ===== 42쪽 ===== */
    "4-1-u3-t6": {
      prompt: beside("오른쪽은 세 자리의 수와 두 자리의 수의 곱셈을 나타낸 것이다. 같은 기호는 같은 숫자를 나타낸다. 이 때, ㉠, ㉡, ㉢, ㉣, ㉤, ㉥을 각각 구하여라.", fig("u3t6")),
      answer: "㉠=8, ㉡=2, ㉢=7, ㉣=0, ㉤=1, ㉥=4",
      solution: lines("6×㉡의 일의 자리가 ㉡이고, 3㉠6×㉡이 세 자리 수이므로 ㉡=2입니다.", "3㉠6×2=㉢㉢2가 되는 것은 386×2=772이므로 ㉠=8, ㉢=7입니다.", "386×7=2702이므로 ㉣=0입니다.", "2702+7720=10422이므로 ㉤=1, ㉥=4입니다."),
      answerVisual: answerFig("u3t6")
    },
    "4-1-u3-t6-2": {
      prompt: beside("오른쪽 곱셈식에서 ㉮, ㉯, ㉰, ㉱, ㉲, ㉳에 알맞은 숫자를 각각 구하여라.", fig("u3t62")),
      answer: "㉮=7, ㉯=1, ㉰=3, ㉱=5, ㉲=7, ㉳=5",
      solution: lines("54㉮×6의 일의 자리가 2이므로 ㉮는 2 또는 7입니다.", "542×6=3252, 547×6=3282이므로 ㉰282가 되는 것은 ㉮=7, ㉰=3입니다.", "547×㉯가 세 자리 수이므로 ㉯=1이고, 곱은 547입니다. 그래서 ㉱=5, ㉲=7입니다.", "3282+5470=8752이므로 ㉳=5입니다."),
      answerVisual: answerFig("u3t62")
    },
    "4-1-u3-t6-3": {
      prompt: beside("오른쪽 나눗셈에서 ㉮, ㉯, ㉰는 서로 다른 숫자를 나타낸다. 각각 어떤 숫자인가?", fig("u3t63")),
      answer: "㉮=5, ㉯=6, ㉰=3",
      solution: lines("마지막 곱 ㉮㉯×4의 일의 자리는 내려 쓴 4와 같으므로 ㉯는 1 또는 6입니다.", "㉯=1이면 첫 번째 곱 ㉮㉯×㉯가 세 자리 수가 될 수 없으므로 ㉯=6입니다.", "㉮6×4=□2□가 되는 것은 56×4=224이므로 ㉮=5입니다.", "56×64=3584이므로 ㉰=3입니다."),
      answerVisual: answerFig("u3t63")
    },
    "4-1-u3-t6-4": {
      prompt: beside("다음 곱셈에서 ㉮, ㉯, ㉰는 서로 다른 숫자이다.<br>㉮, ㉯, ㉰를 구하여 곱셈식을 완성하여라.", fig("u3t64")),
      answer: "㉮=7, ㉯=5, ㉰=4 (754×754=568516)",
      solution: lines("㉰×㉰의 일의 자리가 6이므로 ㉰는 4 또는 6입니다.", "㉮㉯㉰×㉯의 일의 자리가 0이고 ㉯는 0이 아니므로 ㉯=5입니다.", "㉮㉯㉰×㉰가 □0□6이 되려면 ㉰=4이고 ㉮는 2 또는 7입니다.", "㉮㉯㉰×㉮가 네 자리 수이므로 ㉮=7입니다. 따라서 754×754=568516입니다."),
      answerVisual: answerFig("u3t64")
    },
    /* ===== 43쪽 ===== */
    "4-1-u3-t6-5": {
      prompt: `<p>□안에 알맞은 숫자를 써넣어라.</p>${fig("u3t65")}`,
      answer: "6247×83=518501 (18741, 49976)",
      solution: lines("7×(곱하는 수의 일의 자리)의 일의 자리가 1이므로 곱하는 수의 일의 자리는 3입니다.", "□□47×8=49□76이 되는 수는 6147 또는 6247입니다.", "6147×3=18441, 6247×3=18741이므로 1□7□1이 되는 것은 6247입니다.", "6247×8=49976이므로 6247×83=518501입니다."),
      answerVisual: answerFig("u3t65")
    },
    "4-1-u3-t6-6": {
      prompt: `<p>다음 곱셈식에서 ㉠, ㉡, ㉢, ㉣, ㉤은 서로 다른 숫자이다. ㉠, ㉡, ㉢, ㉣, ㉤을 각각 구하여 모두 곱한 값은 얼마인가?</p>${fig("u3t66")}`,
      answer: "1008",
      solution: lines("곱이 다섯 자리 수이므로 ㉠은 1 또는 2이고, ㉠은 4를 곱한 수의 일의 자리라서 짝수이므로 ㉠=2입니다.", "㉤은 8 또는 9인데 ㉤×4의 일의 자리가 2이므로 ㉤=8입니다.", "만의 자리로 올림이 없으므로 ㉡=1이고, ㉣×4+3의 일의 자리가 1이므로 ㉣=7입니다.", "천의 자리 계산 1×4+(올림)=7에서 올림은 3이므로 ㉢=9입니다. 21978×4=87912입니다.", "다섯 숫자의 곱은 2×1×9×7×8=1008입니다."),
      answerVisual: answerFig("u3t66")
    },
    "4-1-u3-t6-7": {
      prompt: `<p>다음 나눗셈식에서 ㉠+㉣+㉧의 값을 구하여라.</p>${fig("u3t67")}`,
      answer: "9",
      solution: lines("㉡㉢×2=58이므로 나누는 수는 29입니다.", "29×㉠=8㉥이므로 ㉠=3, ㉥=7입니다.", "㉦1−58=㉧에서 ㉧이 한 자리 수이므로 ㉦=6, ㉧=3입니다.", "9㉣−87=6이므로 ㉣=3이고, 내려 쓴 수가 1이므로 ㉤=1입니다.", "㉠+㉣+㉧=3+3+3=9입니다."),
      answerVisual: answerFig("u3t67")
    },
    "4-1-u3-t6-8": {
      prompt: `<p>세 자리 수와 두 자리 수의 곱이 네 자리 수가 되는 다음 곱셈식에서 모든 자리 숫자는 0 또는 1이다. 이를 만족하는 곱셈식은 모두 몇 개인가?</p>${expression("u3t68", [["box"], ["box"], ["box"], "×", ["box"], ["box"], "=", ["box"], ["box"], ["box"], ["box"]], "□□□×□□=□□□□", { minW: 330, below: 44 })}`,
      answer: "6개",
      solution: lines("세 자리 수는 100, 101, 110, 111이고 두 자리 수는 10, 11입니다.", "10을 곱하면 1000, 1010, 1100, 1110으로 4개 모두 됩니다.", "11을 곱하면 1100, 1111, 1210, 1221이므로 100×11, 101×11의 2개만 됩니다.", "따라서 곱셈식은 모두 4+2=6(개)입니다.")
    },
    "4-1-u3-t6-9": {
      prompt: `<p>□안에 알맞은 숫자를 써넣어라.</p>${fig("u3t69")}`,
      answer: "10164÷77=132 (77, 231, 154, 154)",
      solution: lines("246−□□1의 일의 자리는 5이므로 이때의 나머지는 □5입니다.", "나머지에 4를 내려 쓴 □54가 (나누는 수)×2이고 나누는 수는 두 자리 수이므로 154=77×2입니다.", "246−15=231=77×3이므로 몫은 132입니다.", "나누어지는 수의 앞 세 자리는 77+24=101이므로 10164÷77=132입니다."),
      answerVisual: answerFig("u3t69")
    },
    "4-1-u3-t6-10": {
      prompt: `<p>다음 곱셈식에서 ㉠, ㉡, ㉢, ㉣, ㉤은 1, 3, 5, 6, 7, 9 중에서 서로 다른 숫자이다. 만들 수 있는 곱셈식을 모두 찾아서, 세 자리 수 ㉢㉣㉤이 될 수 있는 것을 모두 써라.</p>${fig("u3t610")}`,
      answer: "156, 316",
      solution: lines("2×4=8이므로 올림이 없고, ㉡×4의 일의 자리가 ㉤입니다.", "주어진 숫자 중에서 ㉡과 ㉤이 될 수 있는 것은 ㉡=9, ㉤=6뿐이고, 이때 3을 올립니다.", "㉠×4+3=㉢㉣이 되는 것은 3×4+3=15, 7×4+3=31입니다.", "392×4=1568, 792×4=3168이므로 ㉢㉣㉤은 156, 316입니다.")
    }
  });
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 4단원 t1~t2(46~49쪽) 교재 원문. 틀은 source-4-1-simhwa-originals.js.
// 지문·그림을 교재대로 옮겼다(2026-12-08). 보유한 답안은 학생 풀이 스캔이라 답은 직접 풀고 좌표 변환으로 검산했다.
// data-u4g(모눈)·data-pts(도형 꼭짓점, 모눈 좌표)는 어드바이저 원문 판서(boards-o-sim-u4a.js)가 읽는다.
// t2-4(예제 2-3)는 앱 라벨이 「창작 연습」이지만 교재에 있는 문제라 넣었다(2026-12-08 원장 결정).
(function (root) {
  "use strict";

  const n = v => Math.round(v * 10) / 10;
  const p = (...lines) => lines.map(line => `<p style="word-break:keep-all">${line}</p>`).join("");
  const steps = (...lines) => lines.join("<br>");
  const INK = "stroke:#222;stroke-width:1.8px;fill:none;stroke-linejoin:round";
  const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${w}px;height:auto;display:block;margin:6px auto" role="img" aria-label="${label}">${body}</svg>`;
  const text = (x, y, s, size = 13, extra = "") => `<text x="${n(x)}" y="${n(y)}" text-anchor="middle" style="font-size:${size}px;fill:#222;stroke:none;${extra}">${s}</text>`;
  const line = (x1, y1, x2, y2, style) => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" style="${style}"/>`;
  const rect = (x, y, w, h, style, extra = "") => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" style="${style}"${extra}/>`;
  const path = (d, style) => `<path d="${d}" style="${style}"/>`;
  const dOf = pts => pts.map((q, i) => `${i ? "L" : "M"}${n(q[0])} ${n(q[1])}`).join("") + "Z";

  /* 점선 모눈 + 그 위의 도형(꼭짓점은 모눈 좌표) */
  function grid(key, x0, y0, c, cols, rows, polys = []) {
    let out = "";
    for (let i = 0; i <= cols; i += 1) out += line(x0 + i * c, y0, x0 + i * c, y0 + rows * c, "stroke:#777;stroke-width:0.9px;stroke-dasharray:3 2.5");
    for (let i = 0; i <= rows; i += 1) out += line(x0, y0 + i * c, x0 + cols * c, y0 + i * c, "stroke:#777;stroke-width:0.9px;stroke-dasharray:3 2.5");
    out += polys.map(s => `<polygon points="${s.map(([x, y]) => `${n(x0 + x * c)},${n(y0 + y * c)}`).join(" ")}" style="${INK}" data-pts="${JSON.stringify(s)}"/>`).join("");
    return `<g data-u4g="${key}" data-box="${x0} ${y0} ${c} ${cols} ${rows}">${out}</g>`;
  }
  /* 교재의 굵은 화살표 */
  const arrow = (x, y, up) => `<path d="M-9 -3.5H0V-8L10 0L0 8V3.5H-9Z" transform="translate(${n(x)} ${n(y)})${up ? " rotate(-90)" : ""}" style="fill:#222;stroke:none"/>`;
  const dots = (x, y) => Array.from({ length: 6 }, (_, i) => `<circle cx="${n(x + i * 5)}" cy="${n(y)}" r="1.2" style="fill:#222;stroke:none"/>`).join("");
  const MOVE = { id: (x, y) => [x, y], fh: (x, y, w) => [w - x, y], fv: (x, y, w, h) => [x, h - y], r90: (x, y, w, h) => [h - y, x], r180: (x, y, w, h) => [w - x, h - y], r270: (x, y, w) => [y, w - x] };
  const move = (code, s, w, h = w) => s.map(([x, y]) => MOVE[code](x, y, w, h));
  /* 답 그림: 모눈 여러 개를 나란히 */
  function sheet(list, cols, rows, c = 20) {
    const W = cols * c, gap = 30;
    const body = list.map(([title, polys], i) => grid(`a${i}`, 5 + i * (W + gap), 5, c, cols, rows, polys) + text(5 + i * (W + gap) + W / 2, rows * c + 23, title, 12)).join("");
    return svg(list.length * (W + gap) - gap + 10, rows * c + 30, body, "답 그림");
  }
  /* 글 옆에 그림을 두는 교재 배치(좁으면 아래로) */
  const beside = (textHtml, figure, width, basis = 240) => `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 14px"><div style="flex:1 1 ${basis}px;min-width:0">${textHtml}</div><div style="flex:0 1 ${width}px;width:${width}px;min-width:0;max-width:100%">${figure}</div></div>`;

  /* ---- 46쪽 개념탐구 1: 색칠한 무늬 ---- */
  const FLAG = [[0, 0], [1, 0], [.5, .5], [.356, .416], [0, 1]];
  const flag = (x, y, s, code) => (code ? path(dOf(move(code, FLAG, 1).map(([u, v]) => [x + u * s, y + v * s])), "fill:#8c8c8c;stroke:#222;stroke-width:1.4px;stroke-linejoin:round") : "") + rect(x, y, s, s, "fill:none;stroke:#222;stroke-width:1.8px");
  const flagRow = svg(444, 58, flag(3, 4, 50, "id") + path("M62 24H75V18L88 29L75 40V34H62Z", "fill:none;stroke:#222;stroke-width:1.2px") + Array.from({ length: 6 }, (_, i) => `<g data-u4box="${100 + i * 57} 4 50">${flag(100 + i * 57, 4, 50)}</g>`).join(""), "색칠한 무늬와 빈 정사각형 6개");
  const flagNames = [["id", "밀기"], ["fh", "좌우 뒤집기"], ["fv", "위아래 뒤집기"], ["r90", "90° 돌리기"], ["r180", "180° 돌리기"], ["r270", "270° 돌리기"]];
  const flagAnswer = svg(444, 78, flagNames.map(([code, name], i) => flag(10 + i * 72, 4, 52, code) + text(36 + i * 72, 72, name, 10.5)).join(""), "밀기, 뒤집기, 돌리기한 모양 6개");

  /* ---- 예제 1-1 ---- */
  const E11 = [[1, 1], [4, 1], [4, 4], [2, 4], [2, 3], [1, 3]];
  const E11F = move("fv", E11, 5), E11R = move("r90", E11F, 5);
  const e11 = svg(424, 262, grid("g0", 4, 156, 20, 5, 5, [E11]) + text(132, 194, "밀기") + arrow(132, 210) + grid("g1", 160, 156, 20, 5, 5)
    + arrow(192, 130, true) + text(230, 135, "뒤집기") + grid("g2", 160, 4, 20, 5, 5) + text(288, 42, "돌리기") + arrow(288, 58) + grid("g3", 316, 4, 20, 5, 5), "주어진 도형과 밀기, 뒤집기, 돌리기를 할 빈 모눈");

  /* ---- 예제 1-2 ---- */
  const E12 = [[2, 0], [4, 1], [3, 1], [3, 3], [4, 3], [3, 4], [1, 4], [0, 1], [1, 3], [2, 2]];
  const E12S = ["id", "r270", "r180", "r90"].map(code => move(code, E12, 4));
  const e12 = svg(480, 80, [0, 1, 2, 3, 4, 5].map(i => grid(`g${i}`, 4 + i * 80, 4, 18, 4, 4, i === 4 ? [] : [E12S[i % 4]])).join(""), "규칙대로 돌린 도형 6칸 중 다섯째가 빈칸");

  /* ---- 예제 1-3 ---- */
  const E13 = [[2, 5], [3, 4], [4, 5], [4, 8], [2, 8]], E13A = E13.map(([x, y]) => [x + 8, y - 3]);
  const cm = (x0, y0, c) => path(`M${x0} ${y0}Q${x0 + c / 2} ${y0 - 9} ${x0 + c} ${y0}M${x0} ${y0}Q${x0 - 9} ${y0 + c / 2} ${x0} ${y0 + c}`, "fill:none;stroke:#555;stroke-width:0.8px;stroke-dasharray:2.5 2") + text(x0 + c / 2, y0 - 9, "1 cm", 12) + text(x0 - 25, y0 + c / 2 + 4, "1 cm", 12);
  const e13 = svg(470, 226, grid("g0", 46, 24, 22, 19, 9, [E13]) + cm(46, 24, 22), "1cm 모눈에 그린 오각형");
  const e13Box = `<div style="border:1.2px solid #222;border-radius:8px;padding:6px 12px;line-height:1.7;white-space:nowrap">① 오른쪽으로 13cm 밀기<br>② 위쪽으로 3cm 밀기<br>③ 왼쪽으로 5cm 밀기</div>`;

  /* ---- 예제 1-4 ---- */
  const E14 = [[0, 1], [3, 1], [3, 0], [4, 0], [4, 1], [5, 1], [5, 2], [2, 2], [2, 5], [0, 5]];
  const E14O = move("r90", E14, 5), E14C = move("fh", E14O, 5);
  const e14Given = svg(128, 128, grid("g0", 4, 4, 24, 5, 5, [E14]), "잘못 돌린 도형");
  const e14Blank = svg(320, 152, grid("g1", 20, 4, 24, 5, 5) + grid("g2", 180, 4, 24, 5, 5) + text(80, 144, "처음 도형") + text(240, 144, "바르게 움직인 도형"), "처음 도형과 바르게 움직인 도형을 그릴 빈 모눈");

  /* ---- 47쪽 Mission 1: 무늬 5가지 (한 변 100 기준) ---- */
  const TILES = [
    [[[0, 0], [50, 50], [30, 50]], [[100, 0], [50, 50], [50, 30]], [[100, 100], [50, 50], [70, 50]], [[0, 100], [50, 50], [50, 70]]],
    [[[50, 0], [25, 25], [50, 50]], [[100, 50], [75, 25], [50, 50]], [[50, 100], [75, 75], [50, 50]], [[0, 50], [25, 75], [50, 50]]],
    [[[0, 0], [24, 0], [0, 24]], [[100, 0], [76, 0], [100, 24]], [[0, 100], [24, 100], [0, 76]], [[100, 100], [76, 100], [100, 76]], ...[[30, 30], [59, 30], [30, 59], [59, 59]].map(([x, y]) => [[x, y], [x + 11, y], [x + 11, y + 11], [x, y + 11]])],
    [[[50, 0], [65, 0], [65, 50], [50, 50]], [[0, 35], [50, 35], [50, 50], [0, 50]], [[35, 50], [50, 50], [50, 100], [35, 100]], [[50, 50], [100, 50], [100, 65], [50, 65]]],
    [[[50, 0], [35, 31], [15, 31], [0, 50], [50, 50]], [[50, 0], [65, 31], [85, 31], [100, 50], [50, 50]], [[50, 100], [35, 69], [15, 69], [0, 50], [50, 50]], [[50, 100], [65, 69], [85, 69], [100, 50], [50, 50]]]
  ];
  const tileAt = [[30, 6], [180, 6], [330, 6], [30, 112], [180, 112]];
  const tiles = svg(438, 206, TILES.map((shapes, i) => {
    const [x, y] = tileAt[i];
    return `<g data-u4tile="${x} ${y} 88">${shapes.map(q => path(dOf(q.map(([u, v]) => [x + u * .88, y + v * .88])), "fill:#9a9a9a;stroke:#222;stroke-width:1px;stroke-linejoin:round")).join("")}${rect(x, y, 88, 88, "fill:none;stroke:#222;stroke-width:1.2px")}${line(x + 44, y, x + 44, y + 88, "stroke:#222;stroke-width:1px")}${line(x, y + 44, x + 88, y + 44, "stroke:#222;stroke-width:1px")}</g>${text(x - 15, y + 12, "①②③④⑤"[i], 15)}`;
  }).join(""), "무늬 ①부터 ⑤까지");

  /* ---- Mission 2 ---- */
  const M2A = [[1, 0], [4, 3], [3, 4], [1, 4], [0, 3]], M2B = move("r180", M2A, 4);
  const m2 = svg(466, 182, [[0, 0, M2A], [1, 0, M2B], [2, 0, M2A], [2, 1, M2B], [3, 1, M2A], [4, 1, null]].map(([col, row, s], i) => grid(`g${i}`, 3 + col * 97, 4 + row * 102, 18, 4, 4, s ? [s] : [])).join("")
    + arrow(88, 40) + arrow(185, 40) + arrow(185, 142) + arrow(282, 142) + arrow(379, 142), "규칙대로 돌린 도형이 차례로 놓이고 마지막이 빈칸");

  /* ---- Mission 3 ---- */
  const M3 = [[1, 1], [3, 1], [2, 2], [1, 2]], M3A = M3.map(([x, y]) => [x + 4, y + 2]);
  const m3 = svg(292, 166, grid("g0", 46, 24, 34, 7, 4, [M3]) + cm(46, 24, 34), "1cm 모눈에 그린 사각형");

  /* ---- Mission 4: 알파벳(좌우 모양이 글꼴에 따라 달라지지 않게 선으로 그린다) ---- */
  const LETTERS = { L: [20, "M3 0V28H18"], M: [22, "M1 28V0L11 20L21 0V28"], N: [20, "M2 28V0L18 28V0"], O: [22, "M11 0C-3.5 0 -3.5 28 11 28C25.5 28 25.5 0 11 0Z"], P: [19, "M2 28V0H11C21 0 21 15 11 15H2"], Q: [22, "M11 0C-3.5 0 -3.5 28 11 28C25.5 28 25.5 0 11 0ZM12 19L22 30"], R: [19, "M2 28V0H11C20 0 20 14 11 14H2M10 14L18 28"], S: [20, "M17 5C13 -2 3 -1 3 7C3 15 18 12 18 21C18 30 5 30 2 23"], T: [20, "M0 0H20M10 0V28"] };
  const letters = svg(390, 62, rect(4, 5, 382, 52, "fill:none;stroke:#222;stroke-width:1.2px", ' rx="8"') + [..."LMNOPQRST"].map((ch, i) => `<g transform="translate(${n(35 + i * 40 - LETTERS[ch][0] / 2)} 17)">${path(LETTERS[ch][1], "fill:none;stroke:#222;stroke-width:4.4px;stroke-linejoin:bevel")}</g><g data-u4letter="${ch}" data-box="${35 + i * 40} 31"></g>`).join(""), "알파벳 L M N O P Q R S T");

  /* ---- Mission 5 ---- */
  function solid(key, x0, y0, c, cols, rows, filled) {
    let out = filled.map(([x, y]) => rect(x0 + x * c, y0 + y * c, c, c, "fill:#b0b0b0;stroke:none")).join("");
    for (let i = 0; i <= cols; i += 1) out += line(x0 + i * c, y0, x0 + i * c, y0 + rows * c, "stroke:#222;stroke-width:1.1px");
    for (let i = 0; i <= rows; i += 1) out += line(x0, y0 + i * c, x0 + cols * c, y0 + i * c, "stroke:#222;stroke-width:1.1px");
    return `<g data-u4g="${key}" data-box="${x0} ${y0} ${c} ${cols} ${rows}" data-cells="${JSON.stringify(filled)}">${out}</g>`;
  }
  const VIEW = [[0, 0], [3, 0], [1, 1], [2, 1], [0, 2], [3, 2]], M5 = [[3, 0], [0, 1], [1, 2], [2, 3]];
  const m5 = svg(350, 140, rect(4, 14, 156, 120, "fill:none;stroke:#222;stroke-width:1px", ' rx="8"') + rect(18, 5, 34, 18, "fill:#d8d8d8;stroke:none", ' rx="3"') + text(35, 19, "보기", 13, "font-weight:700") + solid("view", 26, 32, 28, 4, 3, VIEW) + solid("g0", 196, 18, 28, 5, 4, M5), "보기의 무늬와 4칸이 색칠된 4행 5열 모눈");

  /* ---- Mission 6 ---- */
  const M6 = [[2, 0], [5, 1], [5, 5], [0, 5], [0, 4]], M6C = move("fv", move("fh", M6, 5), 5);
  const m6 = svg(340, 172, text(80, 15, "잘못 뒤집은 모양") + text(260, 15, "바르게 뒤집은 모양") + grid("g0", 10, 26, 28, 5, 5, [M6]) + grid("g1", 190, 26, 28, 5, 5), "잘못 뒤집은 모양과 빈 모눈");

  /* ---- 48쪽 개념탐구 2 ---- */
  const half = (x, y) => `<circle cx="${x}" cy="${y}" r="10" style="fill:#fff;stroke:#222;stroke-width:1.2px"/>` + path(`M${x} ${y - 10}A10 10 0 0 1 ${x} ${y + 10}Z`, "fill:#222;stroke:none");
  const dia = (x, y) => path(dOf([[x, y - 11], [x + 11, y], [x, y + 11], [x - 11, y]]), "fill:#fff;stroke:#222;stroke-width:1.2px") + path(dOf([[x, y - 5.8], [x + 5.8, y], [x, y + 5.8], [x - 5.8, y]]), "fill:#222;stroke:none");
  const sq = (x, y) => rect(x - 8.5, y - 8.5, 17, 17, "fill:#fff;stroke:#222;stroke-width:1.2px") + rect(x - 4.5, y - 4.5, 9, 9, "fill:#222;stroke:none");
  const SYM = { half, dia, sq };
  const mark = (name, label) => `<svg viewBox="0 0 24 24" style="width:1.15em;height:1.15em;display:inline-block;vertical-align:-0.22em;margin:0 1px" role="img" aria-label="${label}">${SYM[name](12, 12)}</svg>`;
  const C1A = [[0, 2], [2, 2], [2, 1], [3, 1], [3, 2], [4, 2], [4, 3], [0, 3]];
  const C2A = [[1, 1], [3, 1], [3, 4], [2, 4], [2, 3], [1, 3]];
  const C3A = [[1, 0], [4, 0], [4, 3], [2, 3], [0, 1]];
  const T2 = [[1, 1], [2, 2], [3, 1], [3, 3], [1, 3]], T2A = move("r180", move("r90", T2, 4), 4);
  const symbol = (name, x, y) => `<g data-u4sym="${name}" data-box="${x} ${y}">${SYM[name](x, y)}</g>`;
  const condRow = (k, y, from, symbols, to) => {
    let x = 66, out = rect(0, y + 16, 44, 20, "fill:#d8d8d8;stroke:none", ' rx="3"') + text(22, y + 31, `조건 ${k}`, 12.5) + grid(`c${k}a`, 50, y, 13, 4, 4, [from]) + arrow(118, y + 26);
    x = 118;
    symbols.forEach(name => { out += symbol(name, x + 24, y + 26) + arrow(x + 48, y + 26); x += 48; });
    return out + grid(`c${k}b`, x + 16, y, 13, 4, 4, [to]);
  };
  const conds = svg(286, 190, condRow(1, 4, C1A, ["half"], move("fh", C1A, 4)) + condRow(2, 68, C2A, ["dia", "half"], move("fh", move("r90", C2A, 4), 4)) + condRow(3, 132, C3A, ["half", "sq"], move("r180", move("fh", C3A, 4), 4)), "조건 1, 2, 3");
  const target = svg(360, 114, rect(2, 2, 356, 110, "fill:none;stroke:#222;stroke-width:1px", ' rx="10"') + grid("g0", 16, 19, 19, 4, 4, [T2]) + arrow(116, 57) + symbol("dia", 149, 57) + arrow(182, 57) + symbol("sq", 215, 57) + arrow(248, 57) + rect(264, 13, 88, 88, "fill:none;stroke:#222;stroke-width:1.2px") + grid("g1", 270, 19, 19, 4, 4), "시작 도형, 두 기호, 빈 모눈");

  /* ---- 도형 → …… → 빈 모눈 (예제 2-1, Mission 1) ---- */
  const flow = shape => svg(368, 138, grid("g0", 4, 4, 26, 5, 5, [shape]) + arrow(154, 69) + dots(172, 69) + arrow(218, 69) + grid("g1", 234, 4, 26, 5, 5), "주어진 도형과 빈 모눈");
  const E21 = [[3, 0], [4, 2], [3, 2], [3, 3], [5, 4], [1, 4], [1, 2]], E21A = move("fv", E21, 5);

  /* ---- 예제 2-2 ---- */
  const FISH = [[[1, 3], [2, 2], [4, 2], [6, 4], [6, 2], [4, 4], [2, 4]], [[4.5, 0], [5, .5], [4.5, 1], [4, .5]], [[.5, 5], [1, 5.5], [.5, 6], [0, 5.5]]];
  const ccw = `<svg viewBox="0 0 34 34" style="width:2.1em;height:2.1em;display:inline-block;vertical-align:middle;margin:0 2px" role="img" aria-label="시계 반대 방향으로 90° 돌리기 기호"><circle cx="17" cy="17" r="15" style="fill:#c9c9c9;stroke:none"/>${path("M17 17H32M17 17V32", "fill:none;stroke:#222;stroke-width:1.3px;stroke-dasharray:3 2")}${path("M2 17H17V2", "fill:none;stroke:#222;stroke-width:1.6px")}${path("M17 2A15 15 0 0 0 2.4 13.5", "fill:none;stroke:#222;stroke-width:1.6px")}${path("M2 17L0.6 9.6L7 11Z", "fill:#222;stroke:none")}</svg>`;
  const fish = svg(352, 152, grid("g0", 4, 4, 24, 6, 6, FISH) + arrow(176, 76) + grid("g1", 204, 4, 24, 6, 6), "물고기와 마름모 두 개가 있는 모눈과 빈 모눈");

  /* ---- 예제 2-4 ---- */
  const wheel = (x, y, s) => rect(x, y, s, s, "fill:none;stroke:#222;stroke-width:1.2px") + path(`M${x} ${y}L${x + s} ${y + s}M${x + s} ${y}L${x} ${y + s}M${x + s / 2} ${y}V${y + s}M${x} ${y + s / 2}H${x + s}`, "fill:none;stroke:#222;stroke-width:1px");
  const SPOT = { 가: [17, 33], 나: [33, 17], 다: [67, 17], 라: [83, 33], 마: [83, 67], 바: [67, 83], 사: [33, 83], 아: [17, 67] };
  const star = svg(228, 108, `<g data-u4wheel="4 4 100">${wheel(4, 4, 100)}${text(21, 76, "★", 17)}</g>` + arrow(115, 54) + `<g data-u4wheel="124 4 100">${wheel(124, 4, 100)}${Object.entries(SPOT).map(([k, [u, v]]) => text(124 + u, 4 + v + 5, k, 14)).join("")}</g>`, "★이 있는 도형과 기호가 적힌 도형");
  const flowBox = s => `<div style="border:1.2px solid #222;border-radius:7px;padding:2px 10px;text-align:center">${s}</div>`;
  const order = `<div style="max-width:290px;margin:6px auto 0">${["오른쪽으로 15번 뒤집기", "시계 방향으로 180°만큼 11번 돌리기", "위쪽으로 12번 뒤집기", "시계 반대 방향으로 270°만큼 14번 돌리기"].map(flowBox).join(`<div style="text-align:center;line-height:1;color:#666;font-size:11px">▼</div>`)}</div>`;

  /* ---- 49쪽 Mission 1, 2 ---- */
  const N1 = [[1, 1], [4, 1], [3, 3], [4, 3], [4, 4], [1, 4], [1, 2], [2, 2]], N1A = move("fv", N1, 5);
  const N2 = [[2, 1], [4, 1], [4, 3], [2, 5], [2, 3], [1, 3]];

  /* ---- Mission 3 ---- */
  const N3 = [[2, 0], [4, 1], [3, 2], [3, 3], [0, 2]];
  const N3S = ["id", "r270", "r180", "r90"].map(code => move(code, N3, 4));
  const n3 = svg(392, 216, [[8, 22, "첫째", N3S[0]], [118, 22, "둘째", N3S[1]], [228, 22, "셋째", N3S[2]], [44, 132, "넷째", N3S[3]], [154, 132, "다섯째", N3S[0]], [308, 132, "30째", null]].map(([x, y, name, s], i) => text(x + 36, y - 7, `〈${name}〉`, 12) + grid(`g${i}`, x, y, 18, 4, 4, s ? [s] : [])).join("")
    + arrow(99, 58) + arrow(209, 58) + arrow(23, 168) + arrow(135, 168) + arrow(241, 168) + dots(256, 168) + arrow(294, 168), "규칙대로 움직인 도형 다섯 개와 30째 빈 모눈");

  /* ---- Mission 4 ---- */
  const N4 = [[2, 0], [5, 0], [5, 3], [6, 3], [6, 6], [0, 6], [0, 3], [1, 3], [1, 5], [4, 5], [3, 3], [2, 3]], N4A = move("r270", N4, 6);
  const n4Box = `<div style="max-width:300px;margin:6px auto;border:1.2px solid #222;border-radius:8px;padding:4px 14px 6px;line-height:1.7"><span style="display:inline-block;background:#222;color:#fff !important;border-radius:9px;padding:0 9px;font-size:0.85em;line-height:1.6">보기</span><br>① 시계 방향으로 90°만큼 돌리기<br>② 아래로 뒤집기<br>③ 시계 반대 방향으로 180°만큼 돌리기<br>④ 오른쪽으로 뒤집기</div>`;
  const n4 = svg(396, 152, grid("g0", 4, 4, 24, 6, 6) + arrow(168, 76) + dots(186, 76) + arrow(232, 76) + grid("g1", 248, 4, 24, 6, 6, [N4]), "처음 모양을 그릴 빈 모눈과 움직인 모양");

  /* ---- Mission 5 ---- */
  const ZED = [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2]];
  function dashed(key, x0, filled, numbers) {
    const c = 36;
    let out = filled.map(([x, y]) => rect(x0 + x * c, 4 + y * c, c, c, "fill:#a4a4a4;stroke:none")).join("");
    for (let i = 0; i <= 3; i += 1) out += line(x0 + i * c, 4, x0 + i * c, 4 + 3 * c, "stroke:#555;stroke-width:1px;stroke-dasharray:3 2.5") + line(x0, 4 + i * c, x0 + 3 * c, 4 + i * c, "stroke:#555;stroke-width:1px;stroke-dasharray:3 2.5");
    if (numbers) out += Array.from({ length: 9 }, (_, i) => text(x0 + (i % 3 + .5) * c, 4 + Math.floor(i / 3) * c + 24, String(i + 1), 17)).join("");
    return `<g data-u4g="${key}" data-box="${x0} 4 ${c} 3 3" data-cells="${JSON.stringify(filled)}">${out}</g>`;
  }
  const n5 = svg(300, 116, dashed("g0", 16, ZED) + dashed("g1", 176, [], true), "색칠한 무늬와 1부터 9까지의 번호판");

  /* ---- Mission 6 ---- */
  const N6 = [[2, 0], [2, 1], [3, 1], [5, 5], [1, 5], [0, 1]], N6A = move("r180", N6, 5);
  const n6 = svg(340, 170, grid("g0", 10, 4, 28, 5, 5, [N6]) + grid("g1", 190, 4, 28, 5, 5) + text(80, 164, "〈잘못 움직인 도형〉") + text(260, 164, "〈바르게 움직인 도형〉"), "잘못 움직인 도형과 빈 모눈");

  /* ---- 48쪽 예제 2-3: 회색 이름표 + 5×5 모눈 두 개 ---- */
  const E23 = [[1, 0], [3, 0], [3, 1], [4, 1], [4, 2], [5, 2], [5, 3], [4, 3], [4, 5], [3, 5], [3, 4], [2, 4], [2, 3], [1, 3], [1, 2], [0, 2], [0, 1], [1, 1]];
  const e23Tag = (x, first) => rect(x, 8, 114, 52, "fill:#d6d6d6;stroke:none") + text(x + 57, 30, first, 15) + text(x + 57, 49, "움직인 모양", 15);
  const e23 = svg(510, 118, e23Tag(2, "잘못") + grid("g0", 128, 4, 22, 5, 5, [E23]) + e23Tag(274, "바르게") + grid("g1", 396, 4, 22, 5, 5), "잘못 움직인 모양을 그린 모눈과 바르게 움직인 모양을 그릴 빈 모눈");

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, {
    "4-1-u4-t1": {
      prompt: p("다음 모양을 각각 밀기, 뒤집기, 돌리기하여 나올 수 있는 모양을 모두 그려 보아라.") + flagRow,
      answer: "답 그림의 6가지 모양",
      answerVisual: flagAnswer,
      solution: steps("밀기를 하면 모양은 바뀌지 않으므로 처음 모양 그대로입니다.", "왼쪽이나 오른쪽으로 뒤집으면 좌우가 바뀐 모양, 위쪽이나 아래쪽으로 뒤집으면 위아래가 바뀐 모양입니다.", "시계 방향으로 90°, 180°, 270°만큼 돌리면 모양이 하나씩 더 나옵니다.", "따라서 나올 수 있는 모양은 답 그림의 6가지입니다.")
    },
    "4-1-u4-t1-2": {
      prompt: p("주어진 도형을 화살표 방향으로 밀기, 위로 뒤집기, 시계 방향으로 90° 돌리기를 하였을 때의 모양을 각각 그려 보아라.") + e11,
      answer: "밀기, 뒤집기, 돌리기를 한 모양은 답 그림과 같다.",
      answerVisual: sheet([["밀기", [E11]], ["뒤집기", [E11F]], ["돌리기", [E11R]]], 5, 5),
      solution: steps("밀기를 하면 도형의 모양은 바뀌지 않습니다.", "밀어 놓은 도형을 위로 뒤집으면 위쪽과 아래쪽이 서로 바뀝니다.", "뒤집은 도형을 시계 방향으로 90° 돌리면 위쪽에 있던 부분이 오른쪽으로 갑니다.")
    },
    "4-1-u4-t1-3": {
      prompt: p("다음은 일정한 규칙으로 도형을 돌려서 모양을 만들었다. 빈 곳에 알맞은 모양을 그려 보아라.") + e12,
      answer: "첫째 모양과 같은 모양(답 그림)",
      answerVisual: sheet([["다섯째", [E12S[0]]]], 4, 4),
      solution: steps("앞의 도형을 시계 반대 방향으로 90°만큼씩 돌린 규칙입니다.", "90°씩 4번 돌리면 처음 모양이 되므로 4개마다 같은 모양이 되풀이됩니다.", "따라서 다섯째 칸에는 첫째와 같은 모양이 옵니다.")
    },
    "4-1-u4-t1-4": {
      prompt: beside(p("주어진 도형을 번호 순서대로 밀었을 때의 도형을 그려 보아라."), e13Box, 200, 220) + e13,
      answer: "처음 위치에서 오른쪽으로 8cm, 위쪽으로 3cm 옮긴 도형(답 그림)",
      answerVisual: svg(470, 226, grid("a0", 46, 24, 22, 19, 9, [E13A]) + cm(46, 24, 22), "답 그림"),
      solution: steps("밀기를 하면 모양은 그대로이고 위치만 바뀝니다.", "오른쪽으로 13cm 밀고 왼쪽으로 5cm 밀면 오른쪽으로 13 − 5 = 8(cm) 옮긴 것과 같습니다.", "그 사이에 위쪽으로 3cm 밀었으므로 처음 도형을 오른쪽으로 8칸, 위쪽으로 3칸 옮겨 그립니다.")
    },
    "4-1-u4-t1-5": {
      prompt: beside(p("어떤 도형을 오른쪽으로 뒤집어야 할 것을 잘못하여 시계 반대 방향으로 90°만큼 돌렸을 때의 도형이 오른쪽과 같다. 처음 도형과 바르게 움직였을 때의 도형을 각각 그려 보아라."), e14Given, 128, 260) + e14Blank,
      answer: "처음 도형과 바르게 움직인 도형은 답 그림과 같다.",
      answerVisual: sheet([["처음 도형", [E14O]], ["바르게 움직인 도형", [E14C]]], 5, 5, 22),
      solution: steps("잘못 움직인 것을 거꾸로 합니다. 오른쪽 도형을 시계 방향으로 90°만큼 돌리면 처음 도형입니다.", "처음 도형을 오른쪽으로 뒤집으면 왼쪽과 오른쪽이 서로 바뀝니다.", "이것이 바르게 움직인 도형입니다.")
    },
    "4-1-u4-t1-6": {
      prompt: p("다음 중 무늬를 만드는 데 사용한 방법이 나머지 넷과 다른 것을 고르면?") + tiles,
      answer: "⑤",
      solution: steps("①, ②, ④는 한 칸의 모양을 90°씩 돌려 가며 만든 무늬입니다.", "③은 돌려도, 뒤집어도 만들 수 있는 무늬입니다.", "⑤는 이웃한 칸이 서로 뒤집은 모양이고, 돌려서는 만들 수 없습니다.", "따라서 만드는 방법이 나머지 넷과 다른 것은 ⑤입니다.")
    },
    "4-1-u4-t1-7": {
      prompt: p("일정한 규칙으로 도형을 돌리기 한 것이다. 빈 곳에 알맞은 모양을 그려 보아라.") + m2,
      answer: "둘째 모양과 같은 모양(답 그림)",
      answerVisual: sheet([["빈 곳", [M2B]]], 4, 4),
      solution: steps("앞의 도형을 180°만큼씩 돌린 규칙입니다.", "180°씩 2번 돌리면 처음 모양이 되므로 두 모양이 번갈아 놓입니다.", "따라서 여섯째에는 둘째, 넷째와 같은 모양이 옵니다.")
    },
    "4-1-u4-t1-8": {
      prompt: p("다음 도형을 오른쪽으로 4cm 민 뒤 아래쪽으로 2cm 밀었을 때의 모양을 그려 보아라.") + m3,
      answer: "처음 위치에서 오른쪽으로 4cm, 아래쪽으로 2cm 옮긴 모양(답 그림)",
      answerVisual: svg(292, 166, grid("a0", 46, 24, 34, 7, 4, [M3A]) + cm(46, 24, 34), "답 그림"),
      solution: steps("모눈 한 칸이 1cm입니다.", "꼭짓점을 하나씩 오른쪽으로 4칸 옮긴 다음 아래쪽으로 2칸 옮깁니다.", "밀기를 하였으므로 도형의 모양과 크기는 그대로입니다.")
    },
    "4-1-u4-t1-9": {
      prompt: p("다음 알파벳 중 오른쪽으로 뒤집었을 때의 모양이 처음과 같은 것은 모두 몇 개인가?") + letters,
      answer: "3개",
      solution: steps("오른쪽으로 뒤집으면 왼쪽과 오른쪽이 서로 바뀝니다.", "왼쪽과 오른쪽의 모양이 똑같은 알파벳은 M, O, T입니다.", "따라서 모두 3개입니다.")
    },
    "4-1-u4-t1-10": {
      prompt: p(`<span style="display:inline-block;border-radius:3px;background:#e0e0e0;padding:0 6px;font-weight:700">보기</span>의 모양은 위쪽, 아래쪽, 왼쪽, 오른쪽으로 뒤집어도 모두 같은 모양이다. 다음 그림에서 색칠된 모양을 어느 방향으로 뒤집어도 모두 같은 모양이 되게 하려면 적어도 몇 칸을 더 색칠해야 하는가?`) + m5,
      answer: "10칸",
      solution: steps("위아래로 뒤집어도, 좌우로 뒤집어도 같아야 합니다.", "색칠한 칸마다 좌우, 위아래, 대각선 건너편의 짝이 되는 칸도 색칠합니다.", "색칠되는 칸은 첫째 줄 3칸, 둘째 줄 4칸, 셋째 줄 4칸, 넷째 줄 3칸으로 모두 14칸입니다.", "이미 4칸이 색칠되어 있으므로 14 − 4 = 10(칸)을 더 색칠합니다.")
    },
    "4-1-u4-t1-11": {
      prompt: p("다음 도형은 어떤 도형을 위쪽으로 뒤집어야 할 것을 잘못하여 왼쪽으로 뒤집은 것이다. 처음 도형을 바르게 뒤집은 모양을 그려 보아라.") + m6,
      answer: "바르게 뒤집은 모양은 답 그림과 같다.",
      answerVisual: sheet([["바르게 뒤집은 모양", [M6C]]], 5, 5, 22),
      solution: steps("잘못 뒤집은 모양을 다시 오른쪽으로 뒤집으면 처음 도형이 됩니다.", "처음 도형을 위쪽으로 뒤집으면 바르게 뒤집은 모양입니다.")
    },
    "4-1-u4-t2": {
      prompt: beside(p(`주어진 도형을 ${mark("half", "◑")}, ${mark("dia", "◈")}, ${mark("sq", "▣")}의 규칙에 따라 뒤집기 또는 돌리기를 하였다. 조건을 보고 □ 안의 모눈종이에 알맞은 모양을 그려 보아라.`), conds, 286, 190) + target,
      answer: "□ 안의 모양은 답 그림과 같다.",
      answerVisual: sheet([["□ 안", [T2A]]], 4, 4),
      solution: steps(`조건 1에서 ${mark("half", "◑")}는 좌우로 뒤집기입니다.`, `조건 2에서 ${mark("dia", "◈")}는 시계 방향으로 90°만큼 돌리기입니다.`, `조건 3에서 ${mark("sq", "▣")}는 180°만큼 돌리기입니다.`, "주어진 도형을 시계 방향으로 90°만큼 돌린 다음 180°만큼 돌려 그립니다.", "이것은 시계 반대 방향으로 90°만큼 돌린 모양과 같습니다.")
    },
    "4-1-u4-t2-2": {
      prompt: p("주어진 도형을 시계 방향으로 90°만큼 6번 돌린 뒤 왼쪽으로 11번 뒤집은 모양을 그려 보아라.") + flow(E21),
      answer: "처음 도형을 위아래로 뒤집은 모양(답 그림)",
      answerVisual: sheet([["움직인 모양", [E21A]]], 5, 5, 22),
      solution: steps("90°만큼 4번 돌리면 처음 모양이므로 6번 돌리기는 2번, 곧 180° 돌리기와 같습니다.", "같은 방향으로 2번 뒤집으면 처음 모양이므로 11번 뒤집기는 1번 뒤집기와 같습니다.", "180° 돌린 뒤 왼쪽으로 뒤집으면 처음 도형을 위아래로 뒤집은 모양이 됩니다.")
    },
    "4-1-u4-t2-3": {
      prompt: p(`왼쪽 도형을 왼쪽 → 오른쪽 → 왼쪽 → 위쪽 → 아래쪽 → 아래쪽으로 뒤집은 후 ${ccw} 방향으로 50번 돌린 도형을 그려라.`) + fish,
      answer: "처음 도형과 같은 모양(답 그림)",
      answerVisual: sheet([["움직인 도형", FISH]], 6, 6, 18),
      solution: steps("왼쪽이나 오른쪽으로 뒤집기는 3번이므로 좌우로 1번 뒤집은 것과 같습니다.", "위쪽이나 아래쪽으로 뒤집기는 3번이므로 위아래로 1번 뒤집은 것과 같습니다.", "좌우와 위아래를 한 번씩 뒤집으면 180° 돌린 모양입니다.", "시계 반대 방향으로 90°씩 50번 돌리면 4번마다 처음 모양이고 2번이 남아 180° 돌리기와 같습니다.", "180° 돌리기를 두 번 한 것이므로 처음 도형과 같습니다.")
    },
    "4-1-u4-t2-4": {
      prompt: p("다음은 어떤 도형을 오른쪽으로 뒤집은 뒤 시계 방향으로 90°만큼 2번 돌린 모양을 그리려다 잘못하여 왼쪽으로 뒤집은 뒤 시계 반대 방향으로 90°만큼 2번 돌린 모양을 그린 것이다. 바르게 움직였을 때의 모양을 그려 보아라.") + e23,
      answer: "잘못 움직인 모양과 같은 모양(답 그림)",
      answerVisual: sheet([["바르게 움직인 모양", [E23]]], 5, 5, 22),
      solution: steps("왼쪽으로 뒤집기와 오른쪽으로 뒤집기는 둘 다 왼쪽과 오른쪽이 바뀌므로 결과가 같습니다.", "90°만큼 2번 돌리면 180° 돌린 것입니다. 시계 방향으로 180° 돌리기와 시계 반대 방향으로 180° 돌리기도 결과가 같습니다.", "잘못 움직인 방법과 바른 방법의 결과가 같으므로, 바르게 움직인 모양은 잘못 움직인 모양과 똑같습니다.")
    },
    "4-1-u4-t2-5": {
      prompt: beside(p("오른쪽 도형을 다음과 같은 순서로 움직였을 때 ★모양이 있는 곳의 기호를 써라."), star, 228, 200) + order,
      answer: "마",
      solution: steps("오른쪽으로 15번 뒤집기는 오른쪽으로 1번 뒤집기와 같습니다.", "180°만큼 11번 돌리기는 180° 한 번 돌리기와 같습니다. 12번 뒤집기는 처음과 같습니다.", "270° × 14 = 3780°이고, 한 바퀴(360°)를 10번 빼면 180°가 남습니다.", "180° 돌리기를 두 번 하면 제자리이므로 좌우로 한 번 뒤집은 것만 남습니다.", "★은 왼쪽 아래 칸에서 오른쪽 아래 칸인 마로 옮겨 갑니다.")
    },
    "4-1-u4-t2-6": {
      prompt: p("주어진 도형을 시계 반대 방향으로 180°만큼 2번 돌린 뒤 아래로 5번 뒤집은 모양을 그려 보아라.") + flow(N1),
      answer: "처음 도형을 위아래로 뒤집은 모양(답 그림)",
      answerVisual: sheet([["움직인 모양", [N1A]]], 5, 5, 22),
      solution: steps("180°만큼 2번 돌리면 360°이므로 처음 모양 그대로입니다.", "같은 방향으로 2번 뒤집으면 처음 모양이므로 5번 뒤집기는 1번 뒤집기와 같습니다.", "따라서 처음 도형을 아래로 한 번 뒤집은 모양을 그립니다.")
    },
    "4-1-u4-t2-7": {
      prompt: p("다음 도형을 시계 방향으로 90°만큼 2번 돌리고 왼쪽으로 5번 뒤집은 도형은 다음 도형을 한 번 움직였을 때의 도형과 모양이 같다. 한 번 움직인 방법을 써라.") + svg(148, 148, grid("g0", 4, 4, 28, 5, 5, [N2]), "주어진 도형"),
      answer: "위쪽(또는 아래쪽)으로 한 번 뒤집기",
      solution: steps("90°만큼 2번 돌리기는 180° 돌리기와 같습니다.", "왼쪽으로 5번 뒤집기는 1번 뒤집기와 같습니다.", "180° 돌리면 위아래와 좌우가 모두 바뀌고, 다시 왼쪽으로 뒤집으면 좌우가 제자리로 돌아옵니다.", "따라서 위쪽(또는 아래쪽)으로 한 번 뒤집은 모양과 같습니다.")
    },
    "4-1-u4-t2-8": {
      prompt: p("일정한 규칙으로 도형을 움직인 것이다. 30째에 올 알맞은 도형을 그려 보아라.") + n3,
      answer: "둘째 모양과 같은 모양(답 그림)",
      answerVisual: sheet([["30째", [N3S[1]]]], 4, 4),
      solution: steps("앞의 도형을 시계 반대 방향으로 90°만큼씩 돌린 규칙입니다.", "다섯째가 첫째와 같으므로 4개마다 같은 모양이 되풀이됩니다.", "30 ÷ 4 = 7 … 2이므로 30째는 둘째 모양과 같습니다.")
    },
    "4-1-u4-t2-9": {
      prompt: p("다음 모양은 어떤 도형을 보기의 순서로 움직인 모양이다. 도형의 처음 모양을 왼쪽 모눈종이에 그려 보아라.") + n4Box + n4,
      answer: "처음 모양은 답 그림과 같다.",
      answerVisual: sheet([["처음 모양", [N4A]]], 6, 6, 18),
      solution: steps("④, ③, ②, ①의 순서로 거꾸로 움직입니다.", "④ 왼쪽으로 뒤집고, ③ 시계 방향으로 180°만큼 돌리고, ② 위로 뒤집습니다. 여기까지 하면 다시 주어진 모양과 같아집니다.", "마지막으로 ① 시계 반대 방향으로 90°만큼 돌리면 처음 모양입니다.")
    },
    "4-1-u4-t2-10": {
      prompt: p("왼쪽 도형을 오른쪽으로 뒤집고 시계 방향으로 90°만큼 돌린 도형을 오른쪽에 그리려고 한다. 이때 색칠되는 칸에 적힌 수들의 곱을 구하여라.") + n5,
      answer: "1080",
      solution: steps("왼쪽 도형을 오른쪽으로 뒤집으면 왼쪽과 오른쪽이 바뀝니다.", "이것을 시계 방향으로 90°만큼 돌리면 색칠되는 칸의 수는 1, 4, 5, 6, 9입니다.", "따라서 수들의 곱은 1 × 4 × 5 × 6 × 9 = 1080입니다.")
    },
    "4-1-u4-t2-11": {
      prompt: p("주어진 도형은 어떤 도형을 위쪽으로 뒤집고 시계 방향으로 90°만큼 3번 돌린 도형을 그리려다 잘못하여 시계 방향으로 90°만큼 3번 돌리고 아래쪽으로 뒤집은 것이다. 바르게 움직인 도형을 그려 보아라.") + n6,
      answer: "바르게 움직인 도형은 답 그림과 같다.",
      answerVisual: sheet([["바르게 움직인 도형", [N6A]]], 5, 5, 22),
      solution: steps("잘못 움직인 것을 거꾸로 합니다. 주어진 도형을 위쪽으로 뒤집고 시계 반대 방향으로 90°만큼 3번 돌리면 처음 도형입니다.", "처음 도형을 위쪽으로 뒤집고 시계 방향으로 90°만큼 3번 돌리면 바르게 움직인 도형입니다.", "바르게 움직인 도형은 주어진 도형을 180° 돌린 모양과 같습니다.")
    }
  });
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 4단원 t3~t4(50~53쪽) 교재 원문. 틀은 source-4-1-simhwa-originals.js.
// 그림의 data-fig · data-pts 는 advisor/boards-o-sim-u4b.js 가 판서 자리를 읽는 값이다.
// 같은 그림이 실력·일품 원문에 있는 문항(t3, t3-4, t3-6, t4, t4-10, t4-11)은 그 SVG를 그대로 옮겼다.
(function (root) {
  "use strict";
  const f = v => Math.round(v * 100) / 100;
  const INK = "#222", GRAY = "#b0b0b0";
  const css = (fill, stroke, w) => `style="fill:${fill || "none"};stroke:${stroke || "none"};stroke-width:${w || 0}px"`;
  const svg = (key, w, h, max, label, body, pts) =>
    `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:6px auto" role="img" aria-label="${label}"${key ? ` data-fig="${key}"` : ""}${pts ? ` data-pts='${JSON.stringify(pts)}'` : ""}>${body}</svg>`;
  const rect = (x, y, w, h, fill, stroke, sw) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" ${css(fill, stroke === undefined ? INK : stroke, sw === undefined ? 1.2 : sw)}/>`;
  const line = (x1, y1, x2, y2, sw, extra) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" style="stroke:${INK};stroke-width:${sw || 1.2}px${extra || ""}"/>`;
  const path = (d, fill, stroke, sw) => `<path d="${d}" ${css(fill, stroke === undefined ? INK : stroke, sw === undefined ? 1.2 : sw)}/>`;
  const circle = (x, y, r, fill, stroke, sw) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" ${css(fill, stroke === undefined ? INK : stroke, sw === undefined ? 1.2 : sw)}/>`;
  const text = (x, y, s, size, anchor) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor || "middle"}" dominant-baseline="central" style="fill:${INK};stroke:none;font-size:${size}px">${s}</text>`;
  const grid = (x, y, cols, rows, s, sw) => {
    let o = "";
    for (let i = 0; i <= cols; i += 1) o += line(x + i * s, y, x + i * s, y + rows * s, sw);
    for (let i = 0; i <= rows; i += 1) o += line(x, y + i * s, x + cols * s, y + i * s, sw);
    return o;
  };
  const arrow = (x, y) => path(`M${x} ${y - 3}H${x + 8}V${y - 7}L${x + 16} ${y}L${x + 8} ${y + 7}V${y + 3}H${x}Z`, INK, "none", 0);
  const hollowArrow = (x, y) => path(`M${x} ${y - 3}H${x + 9}V${y - 7}L${x + 17} ${y}L${x + 9} ${y + 7}V${y + 3}H${x}Z`, "#fff", INK, 1);

  const p = s => `<p style="word-break:keep-all">${s}</p>`;
  const side = (s, fig, w, basis = 300) => `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 14px"><p style="flex:1 1 ${basis}px;min-width:0;margin:0;word-break:keep-all">${s}</p><div style="flex:0 1 ${w}px;width:${w}px;min-width:0;max-width:100%">${fig}</div></div>`;
  const inline = (w, h, label, body, extra) => `<svg viewBox="0 0 ${w} ${h}" style="width:${w}px;height:${h}px;display:inline-block;vertical-align:middle;margin:0 3px" role="img" aria-label="${label}"${extra || ""}>${body}</svg>`;

  /* 7칸 디지털 숫자: (x, y) 왼쪽 위, w × h, 굵기 t */
  const SEG = { 0: "abcdef", 1: "bc", 2: "abged", 5: "afgcd", 6: "afgedc", 8: "abcdefg", 9: "abcdfg" };
  const seg = (x, y, w, h, t, d, mid, fill) => {
    const m = y + h / 2, a = t / 2, X = mid && d === "1" ? x + w / 2 - w + a : x;
    const H = yy => path(`M${f(x + a * 1.3)} ${f(yy)}l${f(a)} ${f(-a)}H${f(x + w - a * 2.3)}l${f(a)} ${f(a)}l${f(-a)} ${f(a)}H${f(x + a * 2.3)}Z`, fill || INK, "none", 0);
    const V = (xx, y0, y1) => path(`M${f(xx)} ${f(y0 + a * .3)}l${f(a)} ${f(a)}V${f(y1 - a * 1.3)}l${f(-a)} ${f(a)}l${f(-a)} ${f(-a)}V${f(y0 + a * 1.3)}Z`, fill || INK, "none", 0);
    const S = { a: () => H(y + a), g: () => H(m), d: () => H(y + h - a), b: () => V(X + w - a, y, m), c: () => V(X + w - a, m, y + h), f: () => V(X + a, y, m), e: () => V(X + a, m, y + h) };
    return [...SEG[d]].map(k => S[k]()).join("");
  };

  /* ---- 예제 3-1 ---- */
  const star = (x, y, r) => path(Array.from({ length: 10 }, (_, i) => { const a = Math.PI * i / 5 - Math.PI / 2, R = i % 2 ? r * .42 : r; return `${i ? "L" : "M"}${f(x + R * Math.cos(a))} ${f(y + R * Math.sin(a))}`; }).join("") + "Z", INK, "none", 0);
  const xTile = (cx, cy, s, turns) => {
    const h = s / 2, q = s * .3, k = s * .1;
    const body = line(cx - h, cy - h, cx + h, cy + h, .9) + line(cx - h, cy + h, cx + h, cy - h, .9)
      + circle(cx, cy - q, k, INK, "none", 0)
      + path(`M${f(cx + q)} ${f(cy - k)}L${f(cx + q + k * 1.15)} ${f(cy + k)}H${f(cx + q - k * 1.15)}Z`, INK, "none", 0)
      + rect(cx - k * .85, cy + q - k * .85, k * 1.7, k * 1.7, INK, "none", 0)
      + star(cx - q, cy, k * 1.4);
    return rect(cx - h, cy - h, s, s, "none", INK, 1.1) + `<g transform="rotate(${-90 * turns} ${f(cx)} ${f(cy)})">${body}</g>`;
  };
  const strip32 = (() => {
    const s = 36, x0 = 70, y = 52;
    let o = xTile(22, y, s, 0) + arrow(46, y);
    for (let i = 0; i < 11; i += 1) o += xTile(x0 + s * i + s / 2, y, s, i % 4);
    const m = x0 + s * 5.5;
    o += circle(m, 9, 7, "none", INK, 1) + text(m, 9.5, "ㄱ", 9) + line(m, 17, m, 31, 1) + path(`M${m} 34L${m - 2.8} 27H${m + 2.8}Z`, INK, "none", 0);
    o += [0, 7, 14].map(d => circle(x0 + s * 11 + 8 + d, y, 1.5, INK, "none", 0)).join("");
    return svg("u4t32", 492, 74, 640, "표시가 네 개 있는 정사각형을 이어 붙인 무늬. 여섯째 칸이 ㉠", o, { x0, y, s });
  })();

  /* ---- 예제 3-4 ---- */
  const CELLS35 = ["0,0 0,1 0,2 0,3 0,4 0,7", "1,2 1,3 1,5 1,6", "2,1 2,3 2,6 2,7 2,8", "3,2 3,4 3,6 3,7", "4,0 4,2 4,3 4,6 4,8", "5,1 5,2 5,3 5,4 5,5 5,6"].join(" ").split(" ").map(v => v.split(",").map(Number));
  const A35 = [[0, 0], [0, 1], [0, 2], [1, 2], [2, 1]];
  const cw = ([r, c]) => [c, 2 - r];
  const turned = n => A35.map(v => { let u = v; for (let i = 0; i < (n % 4 + 4) % 4; i += 1) u = cw(u); return u; });
  const FULL35 = [0, 1].flatMap(row => [0, 1, 2, 3, 4, 5].flatMap(k => turned(row ? k + 1 : -k).map(([r, c]) => [r + 3 * row, c + 3 * k])));
  const grid35 = (list, key) => svg(key, 368, 128, 460, "가로 18칸, 세로 6칸 무늬", list.map(([r, c]) => rect(4 + 20 * c, 4 + 20 * r, 20, 20, GRAY, "none", 0)).join("") + grid(4, 4, 18, 6, 20, 1), key ? { x0: 4, y0: 4, s: 20 } : null);

  /* ---- Mission 2 ---- */
  const tri37 = (x, y, s, n, sw) => {
    const body = path(`M${x} ${y + s}L${x + s} ${y}V${y + s}Z`, "#9c9c9c", INK, sw || 1) + line(x, y, x + s / 2, y + s / 2, sw || 1);
    return `<g transform="rotate(${90 * n} ${x + s / 2} ${y + s / 2})">${body}</g>` + rect(x, y, s, s, "none", INK, sw || 1.1);
  };
  const strip37 = (() => {
    const s = 36;
    const o = tri37(4, 4, s, 0) + [1, 2, 3].map(i => rect(4 + s * i, 4, s, s)).join("") + [0, 1, 2, 3].map(i => rect(196 + s * i, 4, s, s)).join("")
      + [162, 170, 178].map(x => circle(x, 22, 1.5, INK, "none", 0)).join("") + text(196 + s * 3.5, 49, "20째 번", 11);
    return svg("u4t37", 346, 58, 420, "첫째 칸에 모양이 있고 20째 번 칸이 비어 있는 이어 붙이기 칸", o, { s, y: 4, first: 4, last: 196 + s * 3 });
  })();

  /* ---- Mission 3 : 칸을 3×3으로 본 색칠 자리 ---- */
  const A = "01 02 12 22", Am = "00 01 10 20", T = "00 01 02 12", Tm = "00 01 02 10", V = "02 12 21 22", Vm = "00 10 20 21";
  const ROW38 = [[A, Am, T, Tm, A, Am, T, Tm], [Tm, T, V, Vm, Tm, T, V, Vm]];
  const grid38 = (all, key) => {
    const s = 42;
    let o = "";
    ROW38.forEach((row, r) => row.forEach((shape, c) => {
      if (!all && c > 4) return;
      o += shape.split(" ").map(v => rect(4 + s * c + s / 3 * +v[1], 4 + s * r + s / 3 * +v[0], s / 3, s / 3, "#a8a8a8", "#a8a8a8", .5)).join("");
    }));
    return svg(key, 344, 92, 440, "가로 8칸, 세로 2칸 무늬", o + grid(4, 4, 8, 2, s, 1.3), key ? { x0: 4, y0: 4, s } : null);
  };

  /* ---- Mission 5 ---- */
  const S40 = 40;
  const lens = (x, y, n) => {
    const d = 11.2, R = f((400 + d * d) / (2 * d));
    return `<g transform="rotate(${90 * n} ${x + 20} ${y + 20})">${path(`M${x} ${y + S40}A${R} ${R} 0 0 1 ${x + S40} ${y + S40}Z`, GRAY, INK, .8)}</g>`;
  };
  const corner = (x, y, n) => `<g transform="rotate(${90 * n} ${x + 20} ${y + 20})">${path(`M${x} ${y}H${x + 15}L${x} ${y + 15}Z`, GRAY, INK, .8)}${rect(x + 24, y + 24, 16, 16, GRAY, INK, .8)}</g>`;
  const TURN = [[0, 1], [3, 2]];   // 2×2 묶음에서 [가로줄][세로줄]에 놓인 90° 돌린 횟수
  const fig310 = (() => {
    let o = "";
    for (let r = 0; r < 4; r += 1) for (let c = 0; c < 6; c += 1) o += (c === 2 || c === 3 ? corner : lens)(4 + S40 * c, 4 + S40 * r, TURN[r % 2][c % 2]);
    o += grid(4, 4, 6, 4, S40, 1) + arrow(256, 84) + rect(282, 40, S40, S40) + rect(282, 88, S40, S40);
    return svg("u4t310", 328, 168, 430, "두 모양을 돌려 이어 붙인 무늬와 빈 정사각형 두 개", o, { x0: 4, y0: 4, s: S40, slot: [[282, 40], [282, 88]] });
  })();
  const ans310 = svg("", 108, 48, 140, "사용한 두 모양", lens(4, 4, 0) + rect(4, 4, S40, S40) + corner(62, 4, 0) + rect(62, 4, S40, S40));

  /* ---- Mission 6 ---- */
  const quarter = (x, y, s, at) => `<g transform="rotate(${90 * at} ${x + s / 2} ${y + s / 2})">${path(`M${x} ${y + s}A${s} ${s} 0 0 1 ${x + s} ${y}V${y + s}Z`, "#c4c4c4", INK, 1)}</g>`;
  const fig311 = svg("u4t311", 270, 78, 340, "사분원 무늬 정사각형과 가운데를 점선으로 나눈 직사각형",
    quarter(4, 4, 70, 0) + rect(4, 4, 70, 70) + hollowArrow(90, 39) + rect(122, 4, 140, 70, "none", INK, 1.4) + line(192, 4, 192, 74, 1.4, ";stroke-dasharray:5 3.5"), { y: 4, s: 70, x: 122 });

  /* ---- 개념탐구 4 예제 ---- */
  const card42 = svg("u4t42", 168, 100, 176, "세 자리 수 206이 적힌 카드",
    rect(3, 3, 162, 94, "none", "#777", 6) + [..."206"].map((d, i) => seg(30 + 40 * i, 24, 28, 52, 7, d)).join(""), { x: [30, 70, 110], y: 24, w: 28, h: 52 });
  const panel = (key, digits, framed) => {
    const X = [18, 56, 112, 150];
    let o = framed ? rect(3, 3, 192, 90, "#e6e6e6", "#666", 4) + rect(10, 10, 178, 76, "#fff", "#999", 1) : rect(1.5, 1.5, 195, 93, "none", "#444", 1.4);
    o += digits.map((d, i) => seg(X[i], 24, 28, 48, 6.5, d)).join("") + rect(95, 36, 6, 6, INK, "none", 0) + rect(95, 56, 6, 6, INK, "none", 0);
    return svg(key, 198, 96, 206, `디지털 시계 ${digits[0]}${digits[1]}:${digits[2]}${digits[3]}`, o, { x: X, y: 24, w: 28, h: 48 });
  };
  const clock44 = (() => {
    let o = circle(90, 90, 80, "#fff", "#555", 7);
    for (let i = 0; i < 12; i += 1) { const a = i * Math.PI / 6; o += line(90 + 66 * Math.sin(a), 90 - 66 * Math.cos(a), 90 + 75 * Math.sin(a), 90 - 75 * Math.cos(a), 1.6); }
    const hand = (deg, len, kind) => {
      const a = deg * Math.PI / 180, at = (r, side) => `${f(90 + r * Math.sin(a) + side * Math.cos(a))} ${f(90 - r * Math.cos(a) + side * Math.sin(a))}`;
      return `<line x1="90" y1="90" x2="${f(90 + (len - 6) * Math.sin(a))}" y2="${f(90 - (len - 6) * Math.cos(a))}" data-hand="${kind}" style="stroke:${INK};stroke-width:3px"/>` + path(`M${at(len, 0)}L${at(len - 13, 5)}L${at(len - 13, -5)}Z`, INK, "none", 0);
    };
    o += hand(330, 48, "hour") + hand(90, 72, "minute") + circle(90, 90, 4, "#fff", INK, 1.6);
    return svg("u4t44", 180, 180, 176, "눈금만 있는 시계. 짧은바늘은 11, 긴바늘은 3의 자리를 가리킨다", o);
  })();
  const card618 = inline(88, 36, "수 카드 618", rect(1, 1, 86, 34, "#e4e4e4", INK, 1.2) + [..."618"].map((d, i) => seg(12 + 26 * i, 6, 14, 24, 4.4, d, true)).join(""), ' data-fig="u4t45"');
  const cards46 = svg("u4t46", 358, 62, 430, "수 카드 8, 2, 6, 1, 9, 5, 0",
    [..."8261950"].map((d, i) => `<rect x="${4 + 51 * i}" y="4" width="42" height="54" rx="6" ${css("none", INK, 1.4)}/>` + seg(15 + 51 * i, 13, 20, 36, 4.6, d, true, "#555")).join(""), { x: [0, 1, 2, 3, 4, 5, 6].map(i => 25 + 51 * i), y: 31 });

  /* ---- Mission 3(53쪽) 얼굴 ---- */
  const MOVE = { id: [1, 0, 0, 1], fh: [-1, 0, 0, 1], r180: [-1, 0, 0, -1], r270: [0, 1, -1, 0], d1: [0, 1, 1, 0], d2: [0, -1, -1, 0] };
  const face = (cx, cy, code, k) => {
    const m = MOVE[code];
    const body = `<circle cx="-6" cy="-5.5" r="3.4" ${css(INK)}/><path d="M9.5 -9.5L3 -6L9.5 -2.5" ${css("none", INK, 1.5)}/><path d="M-6.5 4A6.5 6.5 0 0 0 6.5 4" ${css("none", INK, 1.5)}/>`;
    return `<g transform="translate(${cx} ${cy}) scale(${k || 1})"><circle cx="0" cy="0" r="15.5" ${css("none", INK, 1.4)}/><g transform="matrix(${m[0]} ${m[2]} ${m[1]} ${m[3]} 0 0)">${body}</g></g>`;
  };
  const FACES = [["id", "d1", "r270", "d2"], ["r180", "fh", "d1", "id"], ["r270", "d2", "r270", "d2"], ["d2", "r270", "id", "r180"]];
  const fig48 = svg("u4t48", 168, 168, 232, "여러 방향의 얼굴이 놓인 가로 4칸, 세로 4칸 정사각형",
    FACES.map((row, r) => row.map((code, c) => face(24 + 40 * c, 24 + 40 * r, code)).join("")).join("") + grid(4, 4, 4, 4, 40, 1.1), { x0: 4, y0: 4, s: 40, faces: FACES });
  const face48 = inline(26, 26, "한쪽 눈을 감고 웃는 얼굴", face(13, 13, "id", .78));

  const board49 = svg("u4t49", 200, 100, 190, "네 자리 디지털 수판",
    rect(3, 3, 194, 94, "#fff", "#777", 5) + rect(10, 10, 180, 80, "none", "#999", 1)
      + [0, 1, 2, 3].map(i => rect(27 + 40 * i, 22, 26, 56, "none", INK, 1.2) + line(27 + 40 * i, 50, 53 + 40 * i, 50, 1.2)).join(""), { x: [27, 67, 107, 147], y: 22, w: 26, h: 56 });

  /* 실력·일품 원문과 같은 그림 */
  const FIG_T3 = "<svg viewBox=\"0 0 312 152\" style=\"width:100%;max-width:312px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"잎 모양 타일과 첫 칸에 타일이 놓인 4행 6열 칸\"><rect x=\"6\" y=\"56\" width=\"36\" height=\"36\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><path d=\"M6 92 A36 36 0 0 1 42 56\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><path d=\"M6 92 A36 36 0 0 0 42 56\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><line x1=\"54\" y1=\"74\" x2=\"76\" y2=\"74\" style=\"stroke:#222;stroke-width:2px\"/><path d=\"M69 68 L76 74 L69 80\" style=\"fill:none;stroke:#222;stroke-width:2px\"/><line x1=\"90\" y1=\"4\" x2=\"90\" y2=\"148\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"126\" y1=\"4\" x2=\"126\" y2=\"148\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"162\" y1=\"4\" x2=\"162\" y2=\"148\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"198\" y1=\"4\" x2=\"198\" y2=\"148\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"234\" y1=\"4\" x2=\"234\" y2=\"148\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"270\" y1=\"4\" x2=\"270\" y2=\"148\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"306\" y1=\"4\" x2=\"306\" y2=\"148\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"90\" y1=\"4\" x2=\"306\" y2=\"4\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"90\" y1=\"40\" x2=\"306\" y2=\"40\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"90\" y1=\"76\" x2=\"306\" y2=\"76\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"90\" y1=\"112\" x2=\"306\" y2=\"112\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"90\" y1=\"148\" x2=\"306\" y2=\"148\" style=\"stroke:#222;stroke-width:1.1px\"/><path d=\"M90 40 A36 36 0 0 1 126 4\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><path d=\"M90 40 A36 36 0 0 0 126 4\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/></svg>";
  const FIG_T34 = "<svg viewBox=\"0 0 440 86\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"색칠한 직사각형이 아래, 가운데, 위, 가운데로 이어지는 무늬\"><rect x=\"4\" y=\"56\" width=\"24\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"0,24,2\"/><rect x=\"28\" y=\"30\" width=\"48\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"24,48,1\"/><rect x=\"76\" y=\"4\" width=\"48\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"72,48,0\"/><rect x=\"124\" y=\"30\" width=\"48\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"120,48,1\"/><rect x=\"172\" y=\"56\" width=\"48\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"168,48,2\"/><rect x=\"220\" y=\"30\" width=\"48\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"216,48,1\"/><rect x=\"268\" y=\"4\" width=\"48\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"264,48,0\"/><rect x=\"316\" y=\"30\" width=\"48\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"312,48,1\"/><rect x=\"364\" y=\"56\" width=\"48\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"360,48,2\"/><rect x=\"412\" y=\"30\" width=\"24\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"408,24,1\"/><rect x=\"28\" y=\"30\" width=\"48\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:2.4px\"/><circle cx=\"52\" cy=\"43\" r=\"9\" style=\"fill:#fff;stroke:none\"/><text x=\"52\" y=\"43\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:16px;font-family:inherit;fill:#222;font-weight:normal\">㉠</text><rect x=\"4\" y=\"4\" width=\"432\" height=\"78\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/></svg>";
  const VIS_T34 = "<svg viewBox=\"0 0 65.6 101.6\" style=\"width:100%;max-width:65.6px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"아래 칸 왼쪽 절반과 가운데 칸 오른쪽 절반을 색칠한 모양\"><rect x=\"4\" y=\"66.4\" width=\"28.8\" height=\"31.2\" style=\"fill:#b4b4b4;stroke:none\"/><rect x=\"32.8\" y=\"35.2\" width=\"28.8\" height=\"31.2\" style=\"fill:#b4b4b4;stroke:none\"/><rect x=\"4\" y=\"4\" width=\"57.6\" height=\"93.6\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/></svg><p style=\"margin:10px 0 0;font-size:15px;line-height:1.7;text-align:left;word-break:keep-all\"><b>잘못 생각한 예</b><br>가운데 줄의 직사각형을 모두 세어 2 × 125 = 250(개)<br>→ ㉠과 두 모양의 방향이 다른 것까지 세었으므로 틀립니다.</p>";
  const FIG_T36 = "<svg viewBox=\"0 0 362 144\" style=\"width:100%;max-width:362px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"모서리에 원 조각이 있는 타일과 첫 칸에 타일이 놓인 4행 8열 칸\"><rect x=\"6\" y=\"54\" width=\"34\" height=\"34\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><path d=\"M6 54 L23 54 A17 17 0 0 1 6 71 Z\" style=\"fill:#bdbdbd;stroke:#222;stroke-width:1px\"/><path d=\"M40 88 L23 88 A17 17 0 0 1 40 71 Z\" style=\"fill:#bdbdbd;stroke:#222;stroke-width:1px\"/><polygon points=\"50,67.5 62,67.5 62,63 72,71 62,79 62,74.5 50,74.5\" style=\"fill:#fff;stroke:#333;stroke-width:1.2px;stroke-linejoin:round\"/><line x1=\"84\" y1=\"4\" x2=\"84\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"118\" y1=\"4\" x2=\"118\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"152\" y1=\"4\" x2=\"152\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"186\" y1=\"4\" x2=\"186\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"220\" y1=\"4\" x2=\"220\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"254\" y1=\"4\" x2=\"254\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"288\" y1=\"4\" x2=\"288\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"322\" y1=\"4\" x2=\"322\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"356\" y1=\"4\" x2=\"356\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"84\" y1=\"4\" x2=\"356\" y2=\"4\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"84\" y1=\"38\" x2=\"356\" y2=\"38\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"84\" y1=\"72\" x2=\"356\" y2=\"72\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"84\" y1=\"106\" x2=\"356\" y2=\"106\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"84\" y1=\"140\" x2=\"356\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><path d=\"M84 4 L101 4 A17 17 0 0 1 84 21 Z\" style=\"fill:#bdbdbd;stroke:#222;stroke-width:1px\"/><path d=\"M118 38 L101 38 A17 17 0 0 1 118 21 Z\" style=\"fill:#bdbdbd;stroke:#222;stroke-width:1px\"/></svg>";
  const FIG_T4 = "<svg viewBox=\"0 0 320 131\" role=\"img\" aria-label=\"바둑돌이 붙은 자석판과 ○표 한 판\" style=\"display:block;width:min(100%,320px);height:auto;margin:8px auto;font-family:inherit\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 3V128M39 3V128M64 3V128M89 3V128M114 3V128M139 3V128M14 3H139M14 28H139M14 53H139M14 78H139M14 103H139M14 128H139\" stroke=\"#222\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"butt\"/><circle cx=\"26.5\" cy=\"15.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"51.5\" cy=\"15.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"76.5\" cy=\"15.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"101.5\" cy=\"15.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"126.5\" cy=\"15.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"26.5\" cy=\"40.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"51.5\" cy=\"40.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"76.5\" cy=\"40.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"101.5\" cy=\"40.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"126.5\" cy=\"40.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"26.5\" cy=\"65.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"51.5\" cy=\"65.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"76.5\" cy=\"65.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"101.5\" cy=\"65.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"126.5\" cy=\"65.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"26.5\" cy=\"90.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"51.5\" cy=\"90.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"76.5\" cy=\"90.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"101.5\" cy=\"90.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"126.5\" cy=\"90.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"26.5\" cy=\"115.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"51.5\" cy=\"115.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"76.5\" cy=\"115.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"101.5\" cy=\"115.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"126.5\" cy=\"115.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M150 62.25L160 62.25L160 59L170 65.5L160 72L160 68.75L150 68.75Z\" stroke=\"#444\" stroke-width=\"0.9\" fill=\"#fff\"/><path d=\"M181 3V128M206 3V128M231 3V128M256 3V128M281 3V128M306 3V128M181 3H306M181 28H306M181 53H306M181 78H306M181 103H306M181 128H306\" stroke=\"#222\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"butt\"/><circle cx=\"243.5\" cy=\"15.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"293.5\" cy=\"15.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"218.5\" cy=\"40.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"293.5\" cy=\"40.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"218.5\" cy=\"65.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"243.5\" cy=\"65.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"268.5\" cy=\"65.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"293.5\" cy=\"65.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"193.5\" cy=\"90.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"268.5\" cy=\"90.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"193.5\" cy=\"115.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"243.5\" cy=\"115.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"293.5\" cy=\"115.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/></svg>";
  const FIG_T410 = "<svg viewBox=\"0 0 244 108\" role=\"img\" aria-label=\"바둑돌이 붙은 자석판과 바둑돌이 남은 곳을 색칠한 판\" style=\"display:block;width:min(100%,270px);height:auto;margin:8px auto;font-family:inherit\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"><rect x=\"4\" y=\"4\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"16.5\" cy=\"16.5\" r=\"8\" fill=\"#222\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"29\" y=\"4\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"41.5\" cy=\"16.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"54\" y=\"4\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"66.5\" cy=\"16.5\" r=\"8\" fill=\"#222\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"79\" y=\"4\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"91.5\" cy=\"16.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"4\" y=\"29\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"16.5\" cy=\"41.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"29\" y=\"29\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"41.5\" cy=\"41.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"54\" y=\"29\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"66.5\" cy=\"41.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"79\" y=\"29\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"91.5\" cy=\"41.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"4\" y=\"54\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"16.5\" cy=\"66.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"29\" y=\"54\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"41.5\" cy=\"66.5\" r=\"8\" fill=\"#222\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"54\" y=\"54\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"66.5\" cy=\"66.5\" r=\"8\" fill=\"#222\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"79\" y=\"54\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"91.5\" cy=\"66.5\" r=\"8\" fill=\"#222\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"4\" y=\"79\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"16.5\" cy=\"91.5\" r=\"8\" fill=\"#222\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"29\" y=\"79\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"41.5\" cy=\"91.5\" r=\"8\" fill=\"#222\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"54\" y=\"79\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"66.5\" cy=\"91.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"79\" y=\"79\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"91.5\" cy=\"91.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"140\" y=\"4\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"165\" y=\"4\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"190\" y=\"4\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"215\" y=\"4\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"140\" y=\"29\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"165\" y=\"29\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"190\" y=\"29\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"215\" y=\"29\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"140\" y=\"54\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"165\" y=\"54\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"190\" y=\"54\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"215\" y=\"54\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"140\" y=\"79\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"165\" y=\"79\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"190\" y=\"79\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"215\" y=\"79\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/></svg>";
  const FIG_T411 = "<svg viewBox=\"0 0 164 164\" style=\"width:100%;max-width:170px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"거울에 비친, 눈금만 있는 시계\"><rect x=\"2\" y=\"2\" width=\"160\" height=\"160\" style=\"fill:#c6c6c6;stroke:#444;stroke-width:3px\"/><polygon points=\"4,52 52,4 68,4 4,68\" style=\"fill:#f2f2f2;stroke:none\"/><polygon points=\"112,4 136,4 160,28 160,52\" style=\"fill:#e8e8e8;stroke:none\"/><polygon points=\"4,128 36,160 22,160 4,142\" style=\"fill:#e8e8e8;stroke:none\"/><circle cx=\"82\" cy=\"82\" r=\"68\" style=\"fill:#fff;stroke:#555;stroke-width:5px\"/><line x1=\"82\" y1=\"25\" x2=\"82\" y2=\"17\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"88.32\" y1=\"21.83\" x2=\"88.79\" y2=\"17.36\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"94.58\" y1=\"22.82\" x2=\"95.51\" y2=\"18.42\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"100.7\" y1=\"24.46\" x2=\"102.09\" y2=\"20.18\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"106.61\" y1=\"26.73\" x2=\"108.44\" y2=\"22.62\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"110.5\" y1=\"32.64\" x2=\"114.5\" y2=\"25.71\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"117.56\" y1=\"33.05\" x2=\"120.21\" y2=\"29.41\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"122.48\" y1=\"37.04\" x2=\"125.49\" y2=\"33.7\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"126.96\" y1=\"41.52\" x2=\"130.3\" y2=\"38.51\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"130.95\" y1=\"46.44\" x2=\"134.59\" y2=\"43.79\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"131.36\" y1=\"53.5\" x2=\"138.29\" y2=\"49.5\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"137.27\" y1=\"57.39\" x2=\"141.38\" y2=\"55.56\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"139.54\" y1=\"63.3\" x2=\"143.82\" y2=\"61.91\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"141.18\" y1=\"69.42\" x2=\"145.58\" y2=\"68.49\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"142.17\" y1=\"75.68\" x2=\"146.64\" y2=\"75.21\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"139\" y1=\"82\" x2=\"147\" y2=\"82\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"142.17\" y1=\"88.32\" x2=\"146.64\" y2=\"88.79\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"141.18\" y1=\"94.58\" x2=\"145.58\" y2=\"95.51\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"139.54\" y1=\"100.7\" x2=\"143.82\" y2=\"102.09\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"137.27\" y1=\"106.61\" x2=\"141.38\" y2=\"108.44\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"131.36\" y1=\"110.5\" x2=\"138.29\" y2=\"114.5\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"130.95\" y1=\"117.56\" x2=\"134.59\" y2=\"120.21\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"126.96\" y1=\"122.48\" x2=\"130.3\" y2=\"125.49\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"122.48\" y1=\"126.96\" x2=\"125.49\" y2=\"130.3\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"117.56\" y1=\"130.95\" x2=\"120.21\" y2=\"134.59\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"110.5\" y1=\"131.36\" x2=\"114.5\" y2=\"138.29\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"106.61\" y1=\"137.27\" x2=\"108.44\" y2=\"141.38\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"100.7\" y1=\"139.54\" x2=\"102.09\" y2=\"143.82\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"94.58\" y1=\"141.18\" x2=\"95.51\" y2=\"145.58\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"88.32\" y1=\"142.17\" x2=\"88.79\" y2=\"146.64\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"82\" y1=\"139\" x2=\"82\" y2=\"147\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"75.68\" y1=\"142.17\" x2=\"75.21\" y2=\"146.64\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"69.42\" y1=\"141.18\" x2=\"68.49\" y2=\"145.58\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"63.3\" y1=\"139.54\" x2=\"61.91\" y2=\"143.82\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"57.39\" y1=\"137.27\" x2=\"55.56\" y2=\"141.38\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"53.5\" y1=\"131.36\" x2=\"49.5\" y2=\"138.29\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"46.44\" y1=\"130.95\" x2=\"43.79\" y2=\"134.59\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"41.52\" y1=\"126.96\" x2=\"38.51\" y2=\"130.3\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"37.04\" y1=\"122.48\" x2=\"33.7\" y2=\"125.49\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"33.05\" y1=\"117.56\" x2=\"29.41\" y2=\"120.21\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"32.64\" y1=\"110.5\" x2=\"25.71\" y2=\"114.5\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"26.73\" y1=\"106.61\" x2=\"22.62\" y2=\"108.44\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"24.46\" y1=\"100.7\" x2=\"20.18\" y2=\"102.09\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"22.82\" y1=\"94.58\" x2=\"18.42\" y2=\"95.51\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"21.83\" y1=\"88.32\" x2=\"17.36\" y2=\"88.79\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"25\" y1=\"82\" x2=\"17\" y2=\"82\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"21.83\" y1=\"75.68\" x2=\"17.36\" y2=\"75.21\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"22.82\" y1=\"69.42\" x2=\"18.42\" y2=\"68.49\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"24.46\" y1=\"63.3\" x2=\"20.18\" y2=\"61.91\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"26.73\" y1=\"57.39\" x2=\"22.62\" y2=\"55.56\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"32.64\" y1=\"53.5\" x2=\"25.71\" y2=\"49.5\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"33.05\" y1=\"46.44\" x2=\"29.41\" y2=\"43.79\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"37.04\" y1=\"41.52\" x2=\"33.7\" y2=\"38.51\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"41.52\" y1=\"37.04\" x2=\"38.51\" y2=\"33.7\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"46.44\" y1=\"33.05\" x2=\"43.79\" y2=\"29.41\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"53.5\" y1=\"32.64\" x2=\"49.5\" y2=\"25.71\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"57.39\" y1=\"26.73\" x2=\"55.56\" y2=\"22.62\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"63.3\" y1=\"24.46\" x2=\"61.91\" y2=\"20.18\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"69.42\" y1=\"22.82\" x2=\"68.49\" y2=\"18.42\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"75.68\" y1=\"21.83\" x2=\"75.21\" y2=\"17.36\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"74.21\" y1=\"77.5\" x2=\"120.97\" y2=\"104.5\" style=\"stroke:#222;stroke-width:2.2px\"/><polygon points=\"127.9,108.5 119.27,107.44 122.67,101.56\" style=\"fill:#222;stroke:none\"/><line x1=\"83.56\" y1=\"73.14\" x2=\"77.14\" y2=\"109.57\" style=\"stroke:#222;stroke-width:3.6px\"/><polygon points=\"75.75,117.45 72.41,108.74 81.86,110.41\" style=\"fill:#222;stroke:none\"/><circle cx=\"82\" cy=\"82\" r=\"3\" style=\"fill:#fff;stroke:#222;stroke-width:1.4px\"/></svg>";

  /* ---- 50쪽 예제 3-2 ----
     보기: 윗줄은 처음 모양(BL)과 180° 돌린 모양(TR)을 번갈아, 아랫줄은 윗줄을 아래쪽으로 뒤집은 모양(TL, BR). 글자는 호의 중심 꼭짓점. */
  const ARC = { BL: [[0, 0], [1, 1]], TR: [[1, 1], [0, 0]], TL: [[1, 0], [0, 1]], BR: [[0, 1], [1, 0]] };
  const arc32 = (x, y, s, k) => path(`M${f(x + ARC[k][0][0] * s)} ${f(y + ARC[k][0][1] * s)}A${s} ${s} 0 0 1 ${f(x + ARC[k][1][0] * s)} ${f(y + ARC[k][1][1] * s)}`);
  const bogi32 = (() => {
    const x0 = 128, y0 = 22, s = 46.5;
    let o = `<rect x="2" y="9" width="428" height="127" rx="9" ${css("none", "#555", 1.1)}/>` + rect(18, 2, 40, 14, "#fff", "none", 0) + text(38, 9.5, "|보기|", 12);
    o += rect(22, 49, 48, 48) + arc32(22, 49, 48, "BL") + arrow(91, 73) + grid(x0, y0, 6, 2, s);
    for (let c = 0; c < 6; c += 1) o += arc32(x0 + c * s, y0, s, c % 2 ? "TR" : "BL") + arc32(x0 + c * s, y0 + s, s, c % 2 ? "BR" : "TL");
    return svg("u4t33b", 432, 138, 432, "보기: 둥근 선이 있는 정사각형을 이어 붙인 가로 6칸, 세로 2칸 무늬", o, { x0, y0, s });
  })();
  /* 위 가운데 → 한가운데 → 오른쪽 아래 꼭짓점 */
  const BENT = [[.5, 0], [.5, .5], [1, 1]];
  const BENT_TURN = { id: v => v, r180: ([u, v]) => [1 - u, 1 - v], fv: ([u, v]) => [u, 1 - v], fh: ([u, v]) => [1 - u, v] };
  const BENT_ROWS = [["id", "r180"], ["fv", "fh"]];
  const bent = (x, y, s, code) => path(BENT.map(BENT_TURN[code]).map(([u, v], i) => `${i ? "L" : "M"}${f(x + u * s)} ${f(y + v * s)}`).join(""), "none", INK, 1.8);
  const fig32 = filled => {
    const x0 = 190, y0 = 3, s = 84;
    let o = rect(3, 45, 85, 85) + bent(3, 45, 85, "id") + `<g transform="translate(125 87) scale(1.75)">${arrow(0, 0)}</g>` + grid(x0, y0, 6, 2, s);
    if (filled) for (let r = 0; r < 2; r += 1) for (let c = 0; c < 6; c += 1) o += bent(x0 + c * s, y0 + r * s, s, BENT_ROWS[r][c % 2]);
    return svg(filled ? "" : "u4t33", 697, 174, 560, filled ? "빈칸을 채운 무늬" : "꺾은 선이 있는 정사각형과 가로 6칸, 세로 2칸의 빈칸", o, filled ? null : { x0, y0, s });
  };

  /* ---- 51쪽 Mission 4: 일품 63쪽 Mission 8 과 같은 그림(교재대로 끝의 … 은 없음). 좌표는 일품 그림 그대로라 판서를 함께 쓴다 ---- */
  const fig39 = (() => {
    const ink = d => `<path d="${d}" style="fill:none;stroke:#222;stroke-width:.8px"/>`;
    const bumps = (x, y, d) => [0, 15].map(k => {
      const a = y + k, ctl = f(x - d * 4.14), far = f(x - d * 7.5);
      return ink(`M${x} ${a}C${ctl} ${a} ${far} ${f(a + 3.36)} ${far} ${f(a + 7.5)}`) + ink(`M${far} ${f(a + 7.5)}C${far} ${f(a + 11.64)} ${ctl} ${a + 15} ${x} ${a + 15}`);
    }).join("");
    /* 처음 모양: 왼쪽 ">" , 오른쪽 둥근 선 2개. flip = 좌우로 뒤집은 모양 */
    const tile = (x, y, flip) => {
      const left = flip ? x + 30 : x, right = flip ? x : x + 30;
      return ink(`M${left} ${y}L${x + 15} ${y + 15}L${left} ${y + 30}`) + bumps(right, y, flip ? -1 : 1);
    };
    const frame = d => `<path d="${d}" style="fill:none;stroke:#222;stroke-width:.8px"/>`;
    let o = tile(8, 18, false) + frame("M8 18V48M38 18V48M8 18H38M8 48H38");
    o += path("M44.5 30.25L53 30.25L53 27.5L61.5 33L53 38.5L53 35.75L44.5 35.75Z", "#777", "none", 0);
    for (let c = 0; c < 7; c += 1) o += tile(70 + 30 * c, 3, c % 2 === 1) + tile(70 + 30 * c, 33, c % 2 === 1);
    o += frame([0, 1, 2, 3, 4, 5, 6, 7].map(i => `M${70 + 30 * i} 3V63`).join("") + "M70 3H280M70 33H280M70 63H280");
    return svg("u4t39", 288, 66, 540, "모양을 오른쪽으로 뒤집어 가며 두 줄로 7칸씩 이어 붙인 무늬", o);
  })();

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, {
    "4-1-u4-t3": {
      prompt: side("주어진 모양을 뒤집어 가며 이어 붙여서 새로운 무늬를 만들면 원을 최대 몇 개까지 만들 수 있는가?", FIG_T3, 312),
      answer: "8개",
      solution: "원 한 개는 네 칸이 만나는 점에 둥근 선 4개가 모여야 만들어집니다.<br>안쪽에서 네 칸이 만나는 점은 가로 5개씩 3줄입니다.<br>한 칸에서는 마주 보는 두 점만 원의 중심이 될 수 있으므로, 옆이나 위아래로 이웃한 점은 함께 고를 수 없습니다.<br>점을 하나씩 건너뛰며 고르면 3 + 2 + 3 = 8(개)입니다."
    },
    "4-1-u4-t3-2": {
      prompt: p("다음은 왼쪽 모양을 일정한 규칙으로 움직여서 무늬를 만든 것이다. 274번째까지 모양을 만들었을 때, ㉠ 모양을 몇 개까지 만들 수 있는가?") + strip32,
      answer: "69개",
      solution: "왼쪽 모양을 시계 반대 방향으로 90°씩 돌려 가며 이어 붙였습니다. 4개마다 같은 모양이 되풀이됩니다.<br>㉠은 여섯째 모양이므로 둘째 모양과 같고, 2번째, 6번째, 10번째, … 에 나옵니다.<br>274 ÷ 4 = 68 … 2이므로 4개씩 68묶음에 1개씩 있고, 남은 2개 중 둘째 모양이 1개 더 있습니다.<br>68 + 1 = 69(개)입니다."
    },
    "4-1-u4-t3-3": {
      prompt: side("보기와 같은 규칙으로 빈칸에 알맞은 무늬를 그려 넣어라.", bogi32, 290, 140) + fig32(false),
      answer: "답 그림과 같은 무늬",
      solution: "보기의 윗줄은 주어진 모양과 180° 돌린 모양을 번갈아 이어 붙였고, 아랫줄은 윗줄을 아래쪽으로 뒤집은 모양입니다.<br>같은 규칙으로 윗줄에는 주어진 모양과 180° 돌린 모양을 번갈아 그립니다.<br>아랫줄에는 바로 위의 모양을 아래쪽으로 뒤집어 그립니다.<br>(보기의 둥근 선만 보면 아랫줄을 '바로 위의 모양을 시계 방향으로 90° 돌린 것'으로 볼 수도 있습니다. 그렇게 보면 아랫줄이 다르게 그려집니다.)",
      answerVisual: fig32(true)
    },
    "4-1-u4-t3-4": {
      prompt: p("다음은 일정한 규칙으로 어떤 모양을 9번 이어 붙여서 무늬를 만든 것이다. ㉠의 모양이 125개가 될 때까지 무늬를 만들려면 몇 개의 모양을 이어 붙여야 하는지 구하여라.") + FIG_T34,
      answer: "498개",
      solution: "무늬를 너비가 같은 9칸으로 나누면, 한 모양을 180° 돌리기와 좌우 뒤집기를 번갈아 하며 이어 붙인 것입니다.<br>모양의 방향은 4개마다 되풀이됩니다.<br>㉠은 처음 모양과 180° 돌린 모양이 만나 생긴 직사각형입니다. 가운데 줄에 있어도 두 모양의 방향이 다르면 ㉠의 모양으로 세지 않습니다.<br>㉠의 모양은 2번째, 6번째, 10번째, … 모양을 붙일 때 생깁니다.<br>125번째 ㉠의 모양은 4 × 124 + 2 = 498(개)를 이어 붙일 때 생깁니다.",
      answerVisual: VIS_T34
    },
    "4-1-u4-t3-5": {
      prompt: p("한 가지 모양을 이용하여 다음과 같은 규칙으로 무늬를 만들고 있다. 빈 곳에 알맞은 무늬를 그려 넣어라.") + grid35(CELLS35, "u4t35"),
      answer: "답 그림과 같은 무늬",
      solution: "무늬를 가로 3칸, 세로 3칸씩 나누면 모두 같은 모양을 돌린 것입니다.<br>윗줄은 오른쪽으로 갈수록 시계 반대 방향으로 90°씩 돌아갑니다.<br>아랫줄은 오른쪽으로 갈수록 시계 방향으로 90°씩 돌아갑니다.<br>4개마다 같은 모양이 되풀이되므로 빈 곳을 답 그림처럼 채웁니다.",
      answerVisual: grid35(FULL35, "")
    },
    "4-1-u4-t3-6": {
      prompt: p("주어진 모양을 뒤집거나 돌려 가며 이어 붙여서 새로운 무늬를 만들면 원을 몇 개까지 만들 수 있는가?") + FIG_T36,
      answer: "11개",
      solution: "원 한 개는 네 칸이 만나는 점에 원 조각 4개가 모여야 만들어집니다.<br>안쪽에서 네 칸이 만나는 점은 가로 7개씩 3줄입니다.<br>한 칸에서는 마주 보는 두 모서리에만 조각이 있으므로, 옆이나 위아래로 이웃한 점은 함께 고를 수 없습니다.<br>점을 하나씩 건너뛰며 고르면 4 + 3 + 4 = 11(개)입니다."
    },
    "4-1-u4-t3-7": {
      prompt: p(`${inline(30, 30, "주어진 모양", tri37(2, 2, 26, 0))} 모양을 시계 반대 방향으로 90°씩 돌려 가며 이어 붙여서 무늬를 만들려고 한다. 20번째 칸에 알맞은 모양을 그려라.`) + strip37,
      answer: "답 그림과 같은 모양",
      solution: "시계 반대 방향으로 90°씩 4번 돌리면 처음 모양이 되므로 4칸마다 같은 모양이 됩니다.<br>20 ÷ 4 = 5로 나누어떨어지므로 20번째 칸은 4번째 칸과 같습니다.<br>4번째 칸은 처음 모양을 시계 반대 방향으로 270°만큼, 곧 시계 방향으로 90°만큼 돌린 모양입니다.",
      answerVisual: svg("", 56, 56, 72, "20번째 칸의 모양", tri37(4, 4, 48, 1))
    },
    "4-1-u4-t3-8": {
      prompt: p("규칙을 찾아 빈칸에 알맞은 무늬를 채워 넣어라.") + grid38(false, "u4t38"),
      answer: "답 그림과 같은 무늬",
      solution: "윗줄과 아랫줄 모두 다섯째 칸이 첫째 칸과 같습니다. 가로로 4칸마다 같은 무늬가 되풀이됩니다.<br>따라서 여섯째 칸은 둘째 칸, 일곱째 칸은 셋째 칸, 여덟째 칸은 넷째 칸과 같게 채웁니다.",
      answerVisual: grid38(true, "")
    },
    "4-1-u4-t3-9": {
      prompt: p("다음 모양을 계속 오른쪽으로 뒤집기하면서 다음 그림과 같이 이어 붙일 때 ◇ 모양의 사각형 무늬가 28개가 되려면 주어진 모양을 몇 개나 이어 붙여야 하는가?") + fig39,
      answer: "58개",
      solution: "◇ 모양은 둘째 칸과 셋째 칸 사이, 넷째 칸과 다섯째 칸 사이, … 에 위아래로 2개씩 생깁니다.<br>◇ 모양이 28개가 되려면 이런 곳이 28 ÷ 2 = 14(곳) 있어야 합니다.<br>14번째 곳까지 만들려면 한 줄에 14 × 2 + 1 = 29(개)를 이어 붙여야 합니다.<br>위아래 두 줄이므로 주어진 모양을 29 × 2 = 58(개) 이어 붙여야 합니다."
    },
    "4-1-u4-t3-10": {
      prompt: p("어떤 두 모양을 돌려 가며 이어 붙여서 만든 무늬이다. 사용한 두 모양을 그려 보아라.") + fig310,
      answer: "답 그림과 같은 두 모양(돌린 모양도 같음)",
      solution: "무늬를 2칸씩 묶어 보면 한 점을 둘레로 같은 모양을 90°씩 돌려 놓은 것이 보입니다.<br>양쪽 묶음은 한 변에 둥근 모양이 색칠된 정사각형을 돌려 붙인 것입니다.<br>가운데 묶음은 한 꼭짓점에 삼각형, 마주 보는 꼭짓점에 작은 정사각형이 색칠된 모양을 돌려 붙인 것입니다.",
      answerVisual: ans310
    },
    "4-1-u4-t3-11": {
      prompt: p("보기와 같은 정사각형 모양의 투명종이에 그려진 무늬 2개를 겹치지 않게 이어 붙여 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 돌리거나 뒤집었을 때 같은 모양은 1개로 생각한다.)") + fig311,
      answer: "6가지",
      solution: "한 장은 둥근 모양의 중심이 네 꼭짓점 중 어디에 오는지에 따라 4가지로 놓을 수 있습니다.<br>두 장을 이어 붙이면 4 × 4 = 16(가지)입니다.<br>전체를 180° 돌리거나, 좌우나 위아래로 뒤집어 같아지는 것을 한 묶음으로 묶습니다.<br>묶어 보면 4개짜리가 2묶음, 2개짜리가 4묶음이므로 2 + 4 = 6(가지)입니다."
    },
    "4-1-u4-t4": {
      prompt: p("바둑돌이 자석판에 왼쪽 그림과 같이 붙어 있다. 이 자석판을 시계 반대 방향으로 270°만큼 돌리고 오른쪽으로 뒤집었더니 바둑돌이 몇 개 떨어져서 오른쪽 그림의 ○표 한 곳에만 남았다. 남은 바둑돌 중에서 검은색 바둑돌은 몇 개인가?") + FIG_T4,
      answer: "7개",
      solution: "시계 반대 방향으로 270°만큼 돌리는 것은 시계 방향으로 90°만큼 돌리는 것과 같습니다.<br>이어서 오른쪽으로 뒤집으면 위에서 몇째 가로줄이 왼쪽에서 몇째 세로줄이 됩니다.<br>○표 한 곳으로 옮겨 간 검은색 바둑돌은 윗줄부터 1개, 1개, 2개, 2개, 1개입니다.<br>1 + 1 + 2 + 2 + 1 = 7(개)입니다."
    },
    "4-1-u4-t4-2": {
      prompt: side("오른쪽과 같이 세 자리 수가 적힌 카드를 시계 반대 방향으로 180°만큼 돌렸을 때 만들어지는 수와 처음 수의 차는 얼마인지 구하여라.", card42, 176),
      answer: "696",
      solution: "180°만큼 돌리면 숫자의 순서가 거꾸로 되고, 6은 9로 바뀌며 0과 2는 그대로 읽힙니다.<br>206을 돌리면 902가 됩니다.<br>902 − 206 = 696입니다."
    },
    "4-1-u4-t4-3": {
      prompt: side("경수가 물구나무를 서서 시계를 보았더니 현재 시각이 오른쪽 그림과 같았다. 현재 시각으로부터 8분 후의 시각은 몇 시 몇 분일까?", panel("u4t43", [..."2101"], false), 206),
      answer: "10시 20분",
      solution: "물구나무를 서서 본 모양은 실제 시계를 180°만큼 돌린 모양입니다.<br>21:01을 180°만큼 돌리면 실제 시계는 10:12입니다. 현재 시각은 10시 12분입니다.<br>8분 후의 시각은 10시 20분입니다."
    },
    "4-1-u4-t4-4": {
      prompt: side("눈금만 그어져 있는 시계가 몇 시를 가리키고 있다. 이 시계를 시계 방향으로 90°만큼 3번 돌린 뒤 거울에 비쳐서 생긴 모양이 오른쪽 그림과 같았다. 이 시계가 가리키는 시각을 구하여라.", clock44, 176),
      answer: "4시",
      solution: "거울에 비친 모양을 다시 좌우로 뒤집으면 짧은바늘은 1의 자리, 긴바늘은 9의 자리를 가리킵니다.<br>시계 방향으로 90°만큼 3번 돌렸으므로 거꾸로 시계 반대 방향으로 270°만큼 돌립니다. 이것은 시계 방향으로 90°만큼 돌리는 것과 같습니다.<br>짧은바늘은 4, 긴바늘은 12를 가리키므로 4시입니다."
    },
    "4-1-u4-t4-5": {
      prompt: p(`수 카드 ${card618}에서 어떤 수를 빼야 할 것을 잘못하여 수 카드를 시계 방향으로 180°만큼 돌렸을 때 만들어진 수에서 어떤 수를 빼었더니 480이 되었다. 바르게 계산하면 얼마인가?`),
      answer: "279",
      solution: "618을 시계 방향으로 180°만큼 돌리면 819가 됩니다.<br>819 − (어떤 수) = 480이므로 어떤 수는 819 − 480 = 339입니다.<br>바르게 계산하면 618 − 339 = 279입니다."
    },
    "4-1-u4-t4-6": {
      prompt: p("다음 수 카드 중 6장을 골라 이어 붙여 세 번째로 작은 여섯 자리 수를 만들었다. 이 수에 어떤 수를 빼야 할 것을 잘못하여 만든 여섯 자리 수를 시계 반대 방향으로 180°만큼 돌려서 생긴 수에 어떤 수를 더했더니 990000이 되었다. 바르게 계산한 값을 구하여라.") + cards46,
      answer: "97787",
      solution: "작은 여섯 자리 수를 차례로 쓰면 102568, 102569, 102586이므로 세 번째로 작은 수는 102586입니다.<br>102586을 180°만큼 돌리면 985201이 됩니다.<br>985201 + (어떤 수) = 990000이므로 어떤 수는 990000 − 985201 = 4799입니다.<br>바르게 계산하면 102586 − 4799 = 97787입니다."
    },
    "4-1-u4-t4-7": {
      prompt: side("호준이가 철봉에 거꾸로 매달렸을 때 벽에 걸려 있는 시계를 보았더니 다음과 같았다. 호준이가 철봉에 5분 동안 매달려 있었다면 호준이가 철봉에서 내려온 시각은 몇 시 몇 분인가?", panel("u4t47", [..."0521"], true), 206),
      answer: "12시 55분",
      solution: "거꾸로 매달려서 본 모양은 실제 시계를 180°만큼 돌린 모양입니다.<br>05:21을 180°만큼 돌리면 실제 시계는 12:50입니다. 매달린 시각은 12시 50분입니다.<br>5분 동안 매달려 있었으므로 내려온 시각은 12시 55분입니다."
    },
    "4-1-u4-t4-8": {
      prompt: p(`투명한 정사각형 모양의 카드에 같은 그림을 그린 후 각각을 움직여 다음과 같은 큰 정사각형 안에 놓았다. 각각의 카드를 시계 반대 방향으로 180°만큼 돌리고 오른쪽으로 뒤집어서 다시 시계 방향으로 270°만큼 돌렸을 때 ${face48} 모양이 되는 모양은 모두 몇 개인가?`) + fig48,
      answer: "4개",
      solution: "움직인 순서를 거꾸로 하여 처음 모양을 찾습니다.<br>주어진 얼굴을 시계 반대 방향으로 270°만큼 돌리고, 왼쪽으로 뒤집은 다음, 시계 방향으로 180°만큼 돌립니다.<br>그러면 왼쪽에 입, 오른쪽 위에 감은 눈, 오른쪽 아래에 뜬 눈이 있는 모양이 됩니다.<br>큰 정사각형에서 이 모양을 세면 4개입니다."
    },
    "4-1-u4-t4-9": {
      prompt: side("오른쪽 그림과 같은 디지털 수판이 있을 때, 9000부터 9999까지 네 자리 수 중 180° 돌렸을 때 원래의 수와 똑같은 수가 되는 네 자리 수는 모두 몇 개인가?", board49, 190),
      answer: "7개",
      solution: "180°만큼 돌려도 숫자가 되는 것은 0, 1, 2, 5, 6, 8, 9이고, 6과 9는 서로 바뀝니다.<br>천의 자리가 9이므로 돌려서 같으려면 일의 자리는 6입니다.<br>십의 자리를 정하면 백의 자리는 그것을 돌린 숫자로 정해집니다.<br>9006, 9116, 9226, 9556, 9696, 9886, 9966으로 모두 7개입니다."
    },
    "4-1-u4-t4-10": {
      prompt: p("바둑돌이 자석판에 왼쪽 그림과 같이 붙어 있다. 이 자석판을 시계 방향으로 270°만큼 돌리고 오른쪽으로 뒤집었더니 바둑돌이 몇 개 떨어져서 오른쪽 그림의 색칠한 곳에만 남았다. 남은 바둑돌 중에서 흰색 바둑돌과 검은 색 바둑돌의 차는 몇 개인가?") + FIG_T410,
      answer: "3개",
      solution: "시계 방향으로 270°만큼 돌리고 오른쪽으로 뒤집으면, 처음 맨 윗줄은 오른쪽 끝 세로줄이 되고 윗줄의 왼쪽 돌은 아래로 갑니다.<br>색칠한 곳에 남는 흰색 바둑돌은 7개, 검은색 바둑돌은 4개입니다.<br>7 − 4 = 3(개)입니다."
    },
    "4-1-u4-t4-11": {
      prompt: side("벽에 눈금만 있고 숫자가 적혀 있지 않은 시계가 걸려 있다. 이 시계의 왼쪽에서 거울을 비추었을 때, 거울에 비친 모양이 다음과 같았다. 현재 시각으로부터 1시간 40분 후의 시각은 몇 시 몇 분인지 구하여라.", FIG_T411, 170),
      answer: "7시 20분",
      solution: "거울에 비친 모양은 왼쪽과 오른쪽이 바뀌어 있으므로 다시 좌우로 뒤집어 읽습니다.<br>긴바늘은 40분을 가리키고, 짧은바늘은 5와 6 사이에 있습니다. 현재 시각은 5시 40분입니다.<br>5시 40분에서 1시간 40분 후는 7시 20분입니다."
    }
  });
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 5단원 막대그래프(56~59쪽) 교재 원문 22문항. 틀은 source-4-1-simhwa-originals.js.
// 지문·그림을 교재대로 옮겼다(2026-12-08). 보유한 답안은 학생 풀이 스캔이라 답은 직접 풀고 검산했다.
// 실력 5단원과 같은 8문항은 실력 원문(HSE_TEXTBOOK_ORIGINALS)의 그림·풀이를 그대로 가져오고 지문만 심화 책대로 쓴다.
// 막대의 data-bar="항목:값"(눈금 수가 없는 그래프는 값 대신 칸 수)은 어드바이저 판서(boards-s5.js)가 읽는다.
(function (root) {
  "use strict";

  const P = text => `<p style="word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const frac = (a, b) => `<span class="math-fraction" aria-label="${b}분의 ${a}"><span>${a}</span><span>${b}</span></span>`;
  const n = v => Math.round(v * 100) / 100;
  const svg = (w, h, body, label, extra = "") => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${w}px;height:auto;display:block;margin:4px auto" role="img" aria-label="${label}"${extra}>${body}</svg>`;
  const text = (x, y, s, size = 12, anchor = "middle", weight = "normal") => `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" dominant-baseline="central" style="font-size:${size}px;font-family:inherit;fill:#222;font-weight:${weight}">${s}</text>`;
  const line = (x1, y1, x2, y2, width = 0.8, color = "#666") => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" style="stroke:${color};stroke-width:${width}px"/>`;
  const rect = (x, y, w, h, style, extra = "") => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" style="${style}"${extra}/>`;
  const SHADE = "fill:#a8a8a8;stroke:#222;stroke-width:0.9px";
  const OPEN = "fill:#fff;stroke:#222;stroke-width:0.9px";
  // 빗금(여학생): pattern 은 그림마다 id 가 겹치면 숨은 화면 것을 가리켜 비므로 선을 직접 긋는다
  const hatch = (x, y, w, h) => {
    let d = "";
    for (let c = 4; c < w + h; c += 4.5) d += `M${n(x + Math.max(0, c - h))} ${n(y + Math.min(h, c))} L${n(x + Math.min(w, c))} ${n(y + Math.max(0, c - w))} `;
    return `<path d="${d}" style="fill:none;stroke:#222;stroke-width:1.3px"/>`;
  };

  // 세로 막대그래프. o: title, unit, names[세로축 이름, 가로축 이름], cats, cells(칸 수), per(한 칸의 값),
  // ticks(눈금에 적힌 수), bars{항목:값 | [계열0, 계열1]}, cellsOnly(눈금 수가 없는 그림), torn(찢어진 항목 번호 [처음, 끝]), head(항목 칸 그림)
  function graph(o) {
    const axis = o.axis || 80, col = o.col || 48, cell = o.cell || 12, top = 28, foot = 38;
    const base = top + o.cells * cell, W = 3 + axis + col * o.cats.length + 3, H = base + foot + (o.legend ? 28 : 3);
    const x0 = 3 + axis, right = x0 + col * o.cats.length;
    let body = text(W / 2, 13, o.title, 14, "middle", 700);
    if (o.grayFoot !== false) body += rect(3, base, right - 3, foot, "fill:#e6e6e6;stroke:none");
    for (let i = 1; i < o.cells; i++) body += line(x0, base - i * cell, right, base - i * cell);
    const series = Object.values(o.bars).some(Array.isArray);
    o.cats.forEach((cat, i) => {
      const value = o.bars[cat]; if (value === undefined) return;
      const list = Array.isArray(value) ? value : [value];
      list.forEach((v, s) => {
        if (v === null || v === undefined) return;
        const bw = series ? col * 0.27 : col * 0.38;
        const x = series ? x0 + i * col + col * (s ? 0.55 : 0.18) : x0 + i * col + (col - bw) / 2;
        const h = (o.cellsOnly ? v : v / o.per) * cell;
        const fill = series ? (s ? OPEN : "fill:#555;stroke:#222;stroke-width:0.9px") : SHADE;
        body += rect(x, base - h, bw, h, fill, ` data-bar="${cat}:${series ? `${s}:` : ""}${v}"`) + (series && s ? hatch(x, base - h, bw, h) : "");
      });
    });
    body += line(3, base, right, base, 1.1, "#222") + line(x0, top, x0, base + foot, 1.1, "#222");
    for (let i = 1; i <= o.cats.length; i++) body += line(x0 + i * col, top, x0 + i * col, base + foot, 0.9, "#222");
    body += rect(3, top, right - 3, base + foot - top, "fill:none;stroke:#222;stroke-width:1.3px");
    body += line(3, base + foot, x0, base, 0.8, "#444");
    if (o.torn) {
      const a = x0 + o.torn[0] * col, b = x0 + o.torn[1] * col, low = base - 3;
      const edge = `M${a + 3} ${top - 2} L${a + 1} ${top + 30} L${a + 6} ${top + 52} L${a + 2} ${base - 46} L${a + 8} ${base - 26} L${a + 3} ${low} L${a + 22} ${low + 4} L${a + 40} ${low} L${a + col} ${low + 6} L${a + col + 20} ${low + 2} L${a + col + 38} ${low + 7} L${b - 3} ${low} L${b - 8} ${base - 30} L${b - 2} ${base - 55} L${b - 7} ${top + 40} L${b - 3} ${top - 2}`;
      body += `<path d="${edge} Z" style="fill:#fff;stroke:none"/><path d="${edge}" style="fill:none;stroke:#222;stroke-width:1px"/>`;
    }
    body += text(8, top + 11, `(${o.unit})`, 12, "start");
    o.ticks.forEach(t => { body += text(x0 - 6, base - (t / o.per) * cell + (t === 0 ? -8 : t / o.per >= o.cells ? 8 : 0), t, 12, "end"); });
    body += text(7, base + 11, o.names[0], 11, "start") + text(x0 - 5, base + foot - 9, o.names[1], 11, "end");
    o.cats.forEach((cat, i) => { const cx = x0 + i * col + col / 2, cy = base + foot / 2; body += o.head ? o.head(i, cx, cy) : text(cx, cy, cat, o.catSize || 12); });
    if (o.legend) {
      const y = base + foot + 10, x = right - 150;
      body += rect(x, y, 11, 11, "fill:#555;stroke:#222;stroke-width:0.8px", ' data-bar="legend:0"') + text(x + 16, y + 6, o.legend[0], 11.5, "start");
      body += rect(x + 78, y, 11, 11, OPEN, ' data-bar="legend:1"') + hatch(x + 78, y, 11, 11) + text(x + 94, y + 6, o.legend[1], 11.5, "start");
    }
    return svg(W, H, body, `${o.title} 막대그래프`);
  }

  // 표. rows: [[제목칸, 값, 값, …], …]
  // room: 표 아래에 판서 한 줄이 들어갈 자리
  function table(title, rows, widths, label, room = 0) {
    const W = widths.reduce((a, b) => a + b, 0) + 4, rh = rows.map((r, i) => (i ? 40 : 30));
    let y = 24, body = title ? text(W / 2, 11, title, 13, "middle", 700) : "";
    const H = 24 + rh.reduce((a, b) => a + b, 0) + 2;
    body += rect(2, 24, W - 4, rh[0], "fill:#e6e6e6;stroke:none");
    rows.forEach((row, r) => {
      let x = 2;
      row.forEach((v, c) => {
        const parts = String(v).split("|"), cx = x + widths[c] / 2, cy = y + rh[r] / 2;
        parts.forEach((s, i) => { if (s !== "") body += text(cx, cy + (i - (parts.length - 1) / 2) * 15, s, 12.5); });
        x += widths[c];
      });
      y += rh[r];
      if (r < rows.length - 1) body += line(2, y, W - 2, y, 0.9, "#222");
    });
    let x = 2;
    widths.slice(0, -1).forEach(w => { x += w; body += line(x, 24, x, H - 2, 0.8, "#222"); });
    body += rect(2, 24, W - 4, H - 26, "fill:none;stroke:#222;stroke-width:1.2px");
    return svg(W, H + room, body, label, ' data-u5table=""');
  }

  const conditions = lines => `<div style="max-width:300px;margin:8px auto;padding:8px 14px;border:1px solid #444;border-radius:8px;word-break:keep-all;line-height:1.7">${lines.map(l => `<div style="display:flex;gap:6px"><span>•</span><span>${l}</span></div>`).join("")}</div>`;
  const pair = (left, right) => `<div style="display:flex;align-items:center;justify-content:center;gap:4px">${[left, right].map(s => `<div style="flex:0 1 250px;min-width:0">${s}</div>`).join('<div aria-hidden="true" style="font-size:20px;color:#555">➡</div>')}</div>`;

  const out = {};
  const put = (id, item) => { out[id] = item; };

  /* 실력과 같은 문제: 그림·배치·풀이·답 그림은 실력 원문 그대로, 첫 문단(지문)만 심화 책의 말로 */
  const shared = root.HSE_TEXTBOOK_ORIGINALS || {};
  const same = (id, from, wording, answer, side) => {
    const source = shared[`4-1s-u5-${from}`];
    if (!source || !source.prompt) return;
    const body = source.prompt.replace(/<p[^>]*>[\s\S]*?<\/p>/, "");
    put(id, {
      prompt: side ? `<div style="display:flex;gap:10px;align-items:flex-start"><div style="flex:1 1 140px;min-width:140px">${P(wording)}</div><div style="flex:0 1 300px;min-width:0">${body}</div></div>` : source.prompt.replace(/(<p[^>]*>)[\s\S]*?(<\/p>)/, (m, open, close) => open + wording + close),
      answer: answer || source.answer, solution: source.solution,
      ...(source.answerVisual ? { answerVisual: source.answerVisual } : {})
    });
  };

  same("4-1-u5-t1", "e1-example-1-1", "학생 4명이 다음 표와 같이 초콜릿을 가지고 있었는데 각각 5개씩 먹었다. 먹고 남은 초콜릿 수를 막대그래프로 나타내었을 때 표와 막대그래프를 각각 완성하여라.");

  put("4-1-u5-t1-2", {
    prompt: P("수현이네 학교 4학년 학생들이 좋아하는 색깔을 조사하여 나타낸 표이다. 표를 막대그래프로 나타낼 때 세로 눈금 한 칸이 5명을 나타내도록 그린다면 세로 눈금은 적어도 몇 칸이 있어야 하는가?") +
      table("좋아하는 색깔", [["색깔", "빨간색", "노란색", "보라색", "파란색", "주황색", "합계"], ["학생 수(명)", "30", "25", "", "20", "35", "150"]], [78, 54, 54, 54, 54, 54, 54], "좋아하는 색깔별 학생 수 표", 26),
    answer: "8칸",
    solution: steps("보라색을 좋아하는 학생은 150 − 30 − 25 − 20 − 35 = 40(명)입니다.", "가장 많은 학생 수는 40명입니다.", "세로 눈금은 적어도 40 ÷ 5 = 8(칸)이 있어야 합니다.")
  });

  const job = { title: "장래희망별 학생 수", unit: "명", names: ["학생 수", "장래희망"], cats: ["연예인", "공무원", "과학자", "기타"], cells: 18, per: 5, cell: 11, col: 40, axis: 62, catSize: 11 };
  const jobLeft = graph({ ...job, unit: " ", cellsOnly: true, ticks: [0], bars: { 연예인: 6, 공무원: 8, 과학자: 4, 기타: 5 } }).replace(/<text[^>]*>\( \)<\/text>/, "");
  const jobRight = bars => graph({ ...job, unit: " ", ticks: [0, 25, 50, 75], bars }).replace(/<text[^>]*>\( \)<\/text>/, "");
  put("4-1-u5-t1-3", {
    prompt: P("우진이네 학교 4학년 학생 230명의 장래희망을 조사하여 나타낸 막대그래프이다. 왼쪽 막대그래프를 보고 세로 눈금 한 칸이 5명을 나타내도록 오른쪽에 다시 그려 보아라.(단, 학생 한 명당 한 가지 항목만 선택한 것이다.)") + pair(jobLeft, jobRight({})),
    answer: "연예인 60명(12칸), 공무원 80명(16칸), 과학자 40명(8칸), 기타 50명(10칸)",
    solution: steps("왼쪽 그래프의 막대는 6칸, 8칸, 4칸, 5칸이므로 모두 6 + 8 + 4 + 5 = 23(칸)입니다.", "왼쪽 그래프의 세로 눈금 한 칸은 230 ÷ 23 = 10(명)입니다.", "연예인 60명, 공무원 80명, 과학자 40명, 기타 50명입니다.", "오른쪽 그래프는 한 칸이 5명이므로 차례로 12칸, 16칸, 8칸, 10칸의 막대를 그립니다."),
    answerVisual: jobRight({ 연예인: 60, 공무원: 80, 과학자: 40, 기타: 50 })
  });

  const coin = bars => graph({ title: "동전의 종류별 개수", unit: "개", names: ["동전 수", "동전"], cats: ["500원", "100원", "50원", "10원"], cells: 11, per: 1, cell: 14, ticks: [0, 5, 10], bars });
  put("4-1-u5-t1-4", {
    prompt: P("동우가 가지고 있는 동전의 종류별 개수를 조사하여 나타낸 막대그래프의 일부이다. 동우가 가지고 있는 동전은 모두 25개이고, 금액의 합은 5120원이다. 막대그래프를 완성하여라.") + coin({ "500원": 9, "10원": 7 }),
    answer: "100원 2개, 50원 7개",
    solution: steps("500원짜리는 9개, 10원짜리는 7개입니다.", "100원짜리와 50원짜리는 모두 25 − 9 − 7 = 9(개)이고, 금액은 5120 − 4500 − 70 = 550(원)입니다.", "9개가 모두 50원짜리라면 450원이므로 100원짜리는 (550 − 450) ÷ 50 = 2(개)입니다.", "50원짜리는 9 − 2 = 7(개)입니다."),
    answerVisual: coin({ "500원": 9, "100원": 2, "50원": 7, "10원": 7 })
  });

  const village = bars => graph({ title: "마을별 초등학생 수", unit: "명", names: ["학생 수", "마을"], cats: ["가", "나", "다", "라"], cells: 16, per: 4, ticks: [0, 20, 40, 60], bars });
  put("4-1-u5-t1-5", {
    prompt: P("다음을 보고 마을별 초등학생 수를 막대그래프로 나타내어라.") +
      conditions([`가 마을의 초등학생 수는 나 마을의 초등학생 수의 ${frac(3, 4)}입니다.`, "나 마을의 초등학생 수는 라 마을의 초등학생 수의 2배입니다.", "다 마을의 초등학생 수는 가 마을의 초등학생 수보다 20명 더 많습니다.", "가, 나, 다, 라 마을의 초등학생은 모두 164명입니다."]) + village({}),
    answer: "가 36명, 나 48명, 다 56명, 라 24명",
    solution: steps("라 마을의 학생 수를 2묶음이라 하면 나 마을은 4묶음, 가 마을은 3묶음이고, 다 마을은 3묶음보다 20명 많습니다.", "2 + 4 + 3 + 3 = 12(묶음)이 164 − 20 = 144(명)이므로 한 묶음은 144 ÷ 12 = 12(명)입니다.", "라 마을은 24명, 나 마을은 48명입니다.", "가 마을은 36명, 다 마을은 36 + 20 = 56(명)입니다.", "세로 눈금 한 칸은 4명입니다."),
    answerVisual: village({ 가: 36, 나: 48, 다: 56, 라: 24 })
  });

  same("4-1-u5-t1-6", "e2-mission-1", "정원이가 월요일부터 금요일까지 운동한 시간을 조사하여 막대그래프로 나타내려고 한다. 주어진 조건에 맞도록 막대그래프를 완성하여라.");

  const books = bars => graph({ title: "학급 문고", unit: "권", names: ["책 수", "종류"], cats: ["동화책", "위인전", "과학책", "시집", "기타"], cells: 14, per: 1, ticks: [0, 5, 10], col: 46, bars });
  const bookTable = row => table("학급 문고", [["종류", "동화책", "위인전", "과학책", "시집", "기타", "합계"], ["책 수(권)", ...row]], [70, 50, 50, 50, 50, 50, 50], "학급 문고 표");
  put("4-1-u5-t1-7", {
    prompt: P("다음은 재훈이네 반 학급 문고를 조사하여 나타낸 표와 막대그래프이다. 표와 막대그래프를 각각 완성하여라.") + bookTable(["", "11", "", "", "8", "49"]) + books({ 동화책: 12, 과학책: 5 }),
    answer: "동화책 12권, 과학책 5권, 시집 13권(그래프에는 위인전 11권, 시집 13권, 기타 8권을 그립니다)",
    solution: steps("그래프에서 동화책은 12권, 과학책은 5권입니다.", "시집은 49 − 12 − 11 − 5 − 8 = 13(권)입니다.", "그래프에 위인전 11권, 시집 13권, 기타 8권의 막대를 그립니다."),
    answerVisual: bookTable(["12", "11", "5", "13", "8", "49"]) + books({ 동화책: 12, 위인전: 11, 과학책: 5, 시집: 13, 기타: 8 })
  });

  const season = { title: "태어난 계절별 학생 수", unit: "명", names: ["학생 수", "계절"], cats: ["봄", "여름", "가을", "겨울"], col: 40, axis: 62 };
  const seasonRight = bars => graph({ ...season, cells: 22, per: 2, cell: 11, ticks: [0, 10, 20, 30, 40], bars });
  put("4-1-u5-t1-8", {
    prompt: P("다경이네 학교 학생 132명이 태어난 계절을 조사하여 나타낸 막대그래프이다. 이 막대그래프를 세로 눈금 한 칸을 2명으로 하여 다시 그려 보아라.") +
      pair(graph({ ...season, cells: 16, per: 3, cell: 11, cellsOnly: true, ticks: [], bars: { 봄: 12, 여름: 10, 가을: 14, 겨울: 8 } }), seasonRight({})),
    answer: "봄 36명(18칸), 여름 30명(15칸), 가을 42명(21칸), 겨울 24명(12칸)",
    solution: steps("왼쪽 그래프의 막대는 12칸, 10칸, 14칸, 8칸이므로 모두 12 + 10 + 14 + 8 = 44(칸)입니다.", "왼쪽 그래프의 세로 눈금 한 칸은 132 ÷ 44 = 3(명)입니다.", "봄 36명, 여름 30명, 가을 42명, 겨울 24명입니다.", "오른쪽 그래프는 한 칸이 2명이므로 차례로 18칸, 15칸, 21칸, 12칸의 막대를 그립니다."),
    answerVisual: seasonRight({ 봄: 36, 여름: 30, 가을: 42, 겨울: 24 })
  });

  const fruit = bars => graph({ title: "좋아하는 과일별 학생 수", unit: "명", names: ["학생 수", "과일"], cats: ["포도", "사과", "귤", "감", "복숭아"], cells: 14, per: 1, ticks: [0, 5, 10], col: 46, bars });
  put("4-1-u5-t1-9", {
    prompt: P("연석이네 반 학생 32명이 좋아하는 과일을 조사하여 나타낸 막대그래프이다. 포도와 복숭아를 좋아하는 수는 같고, 사과를 좋아하는 학생은 포도를 좋아하는 학생보다 1명 더 많다. 막대그래프를 완성하여라.") + fruit({ 귤: 12, 감: 1 }),
    answer: "포도 6명, 사과 7명, 복숭아 6명",
    solution: steps("귤은 12명, 감은 1명입니다.", "포도, 사과, 복숭아를 좋아하는 학생은 모두 32 − 12 − 1 = 19(명)입니다.", "사과가 1명 더 많으므로 포도와 복숭아는 각각 (19 − 1) ÷ 3 = 6(명)입니다.", "사과는 6 + 1 = 7(명)입니다."),
    answerVisual: fruit({ 포도: 6, 사과: 7, 귤: 12, 감: 1, 복숭아: 6 })
  });

  const younger = bars => graph({ title: "학년별 동생이 있는 학생 수", unit: "명", names: ["학생 수", "학년"], cats: ["1학년", "2학년", "3학년", "4학년", "5학년", "6학년"], cells: 16, per: 2, ticks: [0, 10, 20, 30], col: 42, bars });
  put("4-1-u5-t1-10", {
    prompt: P(`남일이네 학교 학생들 중에서 동생이 있는 학생을 학년별로 조사하여 나타낸 막대그래프의 일부이다. 동생이 있는 3학년 학생 수는 동생이 있는 2학년 학생 수의 ${frac(3, 4)}이고, 동생이 있는 4학년 학생 수는 동생이 있는 3학년 학생 수보다 8명이 더 많다고 한다. 막대그래프를 완성하여라.`) + younger({ "1학년": 16, "2학년": 24, "5학년": 22, "6학년": 28 }),
    answer: "3학년 18명, 4학년 26명",
    solution: steps("세로 눈금 한 칸은 2명이므로 2학년은 24명입니다.", `3학년은 24명의 ${frac(3, 4)}이므로 24 ÷ 4 × 3 = 18(명)입니다.`, "4학년은 18 + 8 = 26(명)입니다."),
    answerVisual: younger({ "1학년": 16, "2학년": 24, "3학년": 18, "4학년": 26, "5학년": 22, "6학년": 28 })
  });

  const PIPS = [[[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
  const die = (i, cx, cy) => `<rect x="${n(cx - 12)}" y="${n(cy - 12)}" width="24" height="24" rx="4" style="fill:none;stroke:#222;stroke-width:1.1px"/>` + PIPS[i].map(([a, b]) => `<circle cx="${n(cx + a * 6)}" cy="${n(cy + b * 6)}" r="2.2" style="fill:#222;stroke:none"/>`).join("");
  const dice = bars => graph({ title: "주사위 눈별 나온 횟수", unit: "번", names: ["횟수", "눈"], cats: ["1", "2", "3", "4", "5", "6"], cells: 11, per: 1, cell: 14, ticks: [0, 5, 10], col: 42, grayFoot: false, head: die, bars });
  put("4-1-u5-t1-11", {
    prompt: P("주사위를 39번 던져서 주사위의 눈별로 나온 횟수를 조사하여 나타낸 막대그래프의 일부이다. 나온 횟수를 보면 2의 눈이 나온 횟수는 1의 눈이 나온 횟수보다는 3번 더 나왔고, 3의 눈이 나온 횟수의 2배다. 전체 나온 눈의 수의 합이 144일 때 막대그래프를 완성하여라.") + dice({ 1: 5, 6: 7 }),
    answer: "2의 눈 8번, 3의 눈 4번, 4의 눈 6번, 5의 눈 9번",
    solution: steps("1의 눈은 5번, 6의 눈은 7번입니다.", "2의 눈은 5 + 3 = 8(번), 3의 눈은 8 ÷ 2 = 4(번)입니다.", "4의 눈과 5의 눈은 모두 39 − 5 − 8 − 4 − 7 = 15(번)입니다.", "4의 눈과 5의 눈의 수의 합은 144 − 5 − 16 − 12 − 42 = 69입니다.", "15번이 모두 4의 눈이라면 60이므로 5의 눈은 69 − 60 = 9(번), 4의 눈은 15 − 9 = 6(번)입니다."),
    answerVisual: dice({ 1: 5, 2: 8, 3: 4, 4: 6, 5: 9, 6: 7 })
  });

  same("4-1-u5-t2", "e2-mission-4", "찬우네 모둠 학생들의 학교와 집 사이의 거리를 나타낸 막대그래프이다. 찬우는 학교에서 집까지 가는데 20분이 걸린다. 다빈이가 찬우와 같은 빠르기로 집에서 출발하여 학교에 도착하자마자 곧바로 은수네 집으로 갔을 때, 걸린 시간은 몇 분인가?");
  same("4-1-u5-t2-2", "e2-example-2-4", "어느 지역의 눈이 온 날수와 눈이 오지 않은 날수를 조사하여 나타낸 막대그래프의 일부분이 찢어졌다. 12월에 눈이 오지 않은 날은 1월에 눈이 오지 않은 날보다 4일 더 많을 때 12월에 눈이 온 날은 모두 며칠인지 구해보아라.");
  same("4-1-u5-t2-3", "e1-mission-3", "오른쪽은 어느 유치원의 반별 어린이 수를 조사하여 나타낸 막대그래프이다. 남자 어린이 수의 합은 여자 어린이 수의 합보다 6명 더 많다면 남자와 여자 어린이 수의 차가 가장 큰 반과 가장 작은 반의 어린이 수의 차는 몇 명인가?", "", true);
  same("4-1-u5-t2-4", "e2-mission-3", "민서네 빵집에서 오늘 판 빵의 수를 나타낸 막대그래프이다. 크림빵은 단팥빵보다 10개 더 많이 팔았고, 오늘 판 빵은 모두 225개이다. 단팥빵 한 봉지에 3개씩 담아 2000원에 팔았다면 단팥빵을 판 금액은 얼마인가?");

  put("4-1-u5-t2-5", {
    prompt: P("민재네 반의 수행평가 점수별 학생 수를 나타낸 막대그래프이다. 문제는 모두 3문제이고 1번 문제는 1점, 2번 문제는 2점, 3번 문제는 3점이다. 학생들이 맞힌 문제 수는 모두 51문제일 때, 두 문제만 맞힌 학생은 몇 명인가?") +
      graph({ title: "점수별 학생 수", unit: "명", names: ["학생 수", "점수"], cats: ["0점", "1점", "2점", "3점", "4점", "5점", "6점"], cells: 11, per: 1, cell: 15, ticks: [0, 5, 10], col: 36, axis: 66, bars: { "0점": 1, "1점": 3, "2점": 6, "3점": 10, "4점": 6, "5점": 4, "6점": 2 } }),
    answer: "16명",
    solution: steps("1점과 2점은 1문제, 4점과 5점은 2문제, 6점은 3문제를 맞힌 점수입니다. 3점은 3번만 맞혔거나 1번과 2번을 맞힌 점수입니다.", "3점을 뺀 학생들이 맞힌 문제는 3 + 6 + 6 × 2 + 4 × 2 + 2 × 3 = 35(문제)입니다.", "3점인 10명이 맞힌 문제는 51 − 35 = 16(문제)입니다.", "10명이 모두 1문제라면 10문제이므로 3점 중 두 문제를 맞힌 학생은 16 − 10 = 6(명)입니다.", "두 문제만 맞힌 학생은 6 + 6 + 4 = 16(명)입니다.")
  });

  put("4-1-u5-t2-6", {
    prompt: P("다음은 학교에서 유하네 모둠 학생들의 집까지 거리를 조사하여 나타낸 막대그래프이다. 학교에서 가장 먼 곳에 사는 학생이 5분에 250m씩 일정한 빠르기로 걷는다면 이 학생이 학교에서 집까지 걸어가는 데 몇 분 걸리는지 구하여라.") +
      graph({ title: "학교에서 집까지의 거리", unit: "m", names: ["거리", "이름"], cats: ["유하", "승호", "예진", "민성"], cells: 10, per: 100, cell: 15, ticks: [0, 500, 1000], bars: { 유하: 500, 승호: 600, 예진: 400, 민성: 300 } }),
    answer: "12분",
    solution: steps("세로 눈금 한 칸은 100m입니다.", "학교에서 가장 먼 곳에 사는 학생은 승호이고 거리는 600m입니다.", "5분에 250m를 가므로 1분에 250 ÷ 5 = 50(m)를 갑니다.", "따라서 600 ÷ 50 = 12(분) 걸립니다.")
  });

  same("4-1-u5-t2-7", "e2-mission-6", "승원이네 반 학생들이 가지고 있는 형광펜을 색깔별로 조사하여 나타낸 막대그래프이다. 그런데 1가지 색깔만 가지고 있는 학생은 5명, 2가지 색깔만 가지고 있는 학생은 3명, 3가지 색깔만 가지고 있는 학생은 4명, 4가지 색깔 모두 가지고 있는 학생은 5명이다. 분홍색 형광펜을 가지고 있는 학생은 몇 명인가?");
  same("4-1-u5-t2-8", "e2-example-2-2", "어느 놀이공원의 매점 4곳의 오징어 판매량을 조사하여 나타낸 막대그래프이다. 매점 4곳의 오징어 판매량은 모두 90마리이고, 라 매점에서 판 오징어 판매 금액이 36000원일 때, 오징어 한 마리의 가격은 얼마인가?");

  const snack = (bars, torn) => graph({ title: "좋아하는 간식", unit: "명", names: ["학생 수", "간식"], cats: ["만두", "햄버거", "떡볶이", "피자"], cells: 11, per: 2, cell: 15, ticks: [0, 10, 20], col: 52, grayFoot: false, bars, torn });
  put("4-1-u5-t2-9", {
    prompt: P("미수네 학교 학생 60명이 좋아하는 간식을 조사하여 나타낸 막대그래프의 일부분이 찢어졌다. 햄버거를 좋아하는 학생은 떡볶이를 좋아하는 학생보다 6명 더 많다. 가장 많은 학생들이 좋아하는 간식과 가장 적은 학생들이 좋아하는 간식의 학생 수의 차는 몇 명인지 구하여라.") + snack({ 만두: 16, 피자: 10 }, [1, 3]),
    answer: "10명",
    solution: steps("만두는 16명, 피자는 10명입니다.", "햄버거와 떡볶이를 좋아하는 학생은 모두 60 − 16 − 10 = 34(명)입니다.", "떡볶이는 (34 − 6) ÷ 2 = 14(명), 햄버거는 14 + 6 = 20(명)입니다.", "가장 많은 간식은 햄버거, 가장 적은 간식은 피자이므로 차는 20 − 10 = 10(명)입니다."),
    answerVisual: snack({ 만두: 16, 햄버거: 20, 떡볶이: 14, 피자: 10 })
  });

  const contest = bars => graph({ title: "반별 교내 경시대회에 참가한 학생 수", unit: "명", names: ["학생 수", "반"], cats: ["1반", "2반", "3반", "4반", "5반"], cells: 12, per: 1, cell: 15, ticks: [0, 5, 10], col: 46, grayFoot: false, bars, legend: ["남학생", "여학생"] });
  put("4-1-u5-t2-10", {
    prompt: P("교내 경시대회에 참가한 4학년 학생들의 수를 반별로 조사하여 나타낸 막대그래프이다. 교내 경시대회에 참가한 4학년 학생은 모두 75명이고, 3반에서 참가한 여학생 수는 5반에서 참가한 여학생 수보다 3명 더 많다. 교내 경시대회에 참가한 학생 수가 가장 적은 반은 몇 반이고, 참가한 학생은 몇 명인지 구하여라.") +
      contest({ "1반": [7, 8], "2반": [9, 7], "3반": [5, null], "4반": [10, 7], "5반": [7, null] }),
    answer: "5반, 13명",
    solution: steps("그래프에 보이는 학생은 모두 7 + 8 + 9 + 7 + 5 + 10 + 7 + 7 = 60(명)입니다.", "3반과 5반의 여학생은 모두 75 − 60 = 15(명)입니다.", "5반 여학생은 (15 − 3) ÷ 2 = 6(명), 3반 여학생은 6 + 3 = 9(명)입니다.", "반별 학생 수는 1반 15명, 2반 16명, 3반 14명, 4반 17명, 5반 13명입니다.", "따라서 가장 적은 반은 5반이고 13명입니다."),
    answerVisual: contest({ "1반": [7, 8], "2반": [9, 7], "3반": [5, 9], "4반": [10, 7], "5반": [7, 6] })
  });

  const mountain = bars => graph({ title: "가장 등산하고 싶은 산별 학생 수", unit: "명", names: ["학생 수", "산"], cats: ["한라산", "북한산", "지리산", "설악산", "속리산"], cells: 16, per: 1, ticks: [0, 5, 10, 15], col: 48, grayFoot: false, catSize: 11.5, bars })
    .replace(">가장 등산하고 싶은 산별 학생 수</text>", "></text>");
  put("4-1-u5-t2-11", {
    prompt: P("다음은 소윤이네 학교 학생 ㉠명의 방학 동안 가장 등산하고 싶은 산을 조사하여 나타낸 막대그래프의 일부이다. 북한산을 선택한 학생 수는 가장 많지 않지만 가장 적지도 않았으며, 속리산을 선택한 학생 수는 4번째로 많았다. 또, 지리산을 선택한 학생은 북한산을 선택한 학생보다 3명이 많다고 할 때, ㉠의 최솟값을 구하여라. (단, 각 항목에 해당하는 학생 수는 모두 다르다.)") + mountain({ 한라산: 11, 설악산: 7 }),
    answer: "47",
    solution: steps("한라산은 11명, 설악산은 7명입니다.", "지리산은 북한산보다 많으므로 가장 적을 수 없고, 북한산도 가장 적지 않습니다. 4번째인 속리산보다 적은 산이 하나 있어야 하므로 설악산이 가장 적습니다.", "속리산은 설악산 7명보다 많으므로 가장 작게 8명입니다.", "북한산은 속리산보다 많으므로 9명, 지리산은 9 + 3 = 12(명)입니다.", "따라서 ㉠의 최솟값은 11 + 7 + 9 + 12 + 8 = 47입니다."),
    answerVisual: mountain({ 한라산: 11, 북한산: 9, 지리산: 12, 설악산: 7, 속리산: 8 })
  });

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, out);
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-11-28: 숫자 바로 뒤 조사(을/를, 이/가, 은/는, 과/와, 으로/로)를 숫자 읽기에 맞춘다.
// 4·5학년 손글씨 대조에서 "6를", "4이 남는", "3와 7", "10로"처럼 생성기마다 조사가 어긋난 곳이 287개 유형에서 나왔다.
// 문항 생성기를 하나하나 고치는 대신, 모든 플러그인이 설치된 뒤(app.js 바로 앞) generate 결과의 글자 필드에 한 번 적용한다.
// - 숫자 읽기의 끝소리: 0(영·십·백·천·만…)·1(일)·3(삼)·6(육)·7(칠)·8(팔)은 받침이 있고, 1·7·8은 ㄹ 받침이라 '로'를 쓴다.
// - 분수는 분자를 마지막에 읽으므로(4분의 3) 분자의 끝 숫자를 본다: 글자 "3/4", 대분수 "1 3/4", 분수 표기 span 모두.
// - 조사 뒤가 띄어쓰기·문장부호·태그·끝일 때만 바꾼다("2가지", "1이다", "3이상" 같은 낱말은 건드리지 않는다).
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_NUMBER_JOSA = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const PAIRS = { "을": "을/를", "를": "을/를", "이": "이/가", "가": "이/가", "은": "은/는", "는": "은/는", "과": "과/와", "와": "과/와", "으로": "으로/로", "로": "으로/로" };
  const hasBatchim = digit => /[013678]/.test(digit);
  const hasRieul = digit => /[178]/.test(digit);
  function particleFor(digit, particle) {
    const kind = PAIRS[particle];
    const batchim = hasBatchim(digit);
    if (kind === "을/를") return batchim ? "을" : "를";
    if (kind === "이/가") return batchim ? "이" : "가";
    if (kind === "은/는") return batchim ? "은" : "는";
    if (kind === "과/와") return batchim ? "과" : "와";
    return batchim && !hasRieul(digit) ? "으로" : "로";
  }
  const PARTICLE = "(으로|로|을|를|이|가|은|는|과|와)(?=[\\s,.;:!?)\\]}·”’\"'<]|$)";
  // ① 분수 표기 span(대분수 포함) 바로 뒤: 분자 끝 숫자로 고른다.
  const FRACTION_SPAN = new RegExp(`(<span class="math-fraction"[^>]*><span>[^<]*?(\\d)</span><span>[^<]*</span></span>(?:</span>)?)${PARTICLE}`, "g");
  // ② 글자 분수 a/b 바로 뒤: 분자 끝 숫자.
  const TEXT_FRACTION = new RegExp(`((\\d)/\\d+)${PARTICLE}`, "g");
  // ③ 그 밖의 숫자(닫는 태그가 끼어 있어도) 바로 뒤.
  const PLAIN = new RegExp(`(\\d)((?:</[a-z]+>)*)${PARTICLE}`, "g");
  function fixText(value) {
    if (typeof value !== "string" || !/\d/.test(value)) return value;
    let text = value.replace(FRACTION_SPAN, (all, head, digit, particle) => head + particleFor(digit, particle));
    text = text.replace(TEXT_FRACTION, (all, head, digit, particle) => head + particleFor(digit, particle));
    text = text.replace(PLAIN, (all, digit, tags, particle, offset, whole) => {
      const before = whole.slice(Math.max(0, offset - 60), offset);
      // 분수의 분모 자리(이미 ①·②에서 처리)나 글자 분수의 분모는 건너뛴다.
      if (/<span>[^<]*<\/span><span>\d*$/.test(before) || /\d\/\d*$/.test(before)) return all;
      // 영문 단위·기호 바로 뒤 숫자(예: A1, x2)는 읽기가 달라질 수 있어 건너뛴다.
      if (/[A-Za-z]\d*$/.test(before)) return all;
      return digit + tags + particleFor(digit, particle);
    });
    // ④ 숫자 + 이었/였(…습니다): 받침이 있으면 '이었', 없으면 '였'(예: 62였습니다, 30이었습니다).
    text = text.replace(/(\d)((?:<\/[a-z]+>)*)(이었|였)(?=[가-힣])/g, (all, digit, tags, copula, offset, whole) => {
      const before = whole.slice(Math.max(0, offset - 60), offset);
      if (/<span>[^<]*<\/span><span>\d*$/.test(before) || /\d\/\d*$/.test(before) || /[A-Za-z]\d*$/.test(before)) return all;
      return digit + tags + (hasBatchim(digit) ? "이었" : "였");
    });
    return text;
  }
  const FIELDS = ["prompt", "solution", "answer", "answerVisual", "answerHtml", "answerAssumption", "promptText", "solutionText", "solutionSummary", "explanation"];
  function fixQuestion(question) {
    if (!question || typeof question !== "object") return question;
    const changes = {};
    for (const field of FIELDS) {
      if (typeof question[field] !== "string") continue;
      const fixed = fixText(question[field]);
      if (fixed !== question[field]) changes[field] = fixed;
    }
    if (!Object.keys(changes).length) return question;
    // 얼려 둔(바꿀 수 없는) 문항 객체를 돌려주는 생성기가 있으므로 원본은 건드리지 않고 사본에 바꾼다.
    const descriptors = Object.getOwnPropertyDescriptors(question);
    for (const [field, value] of Object.entries(changes)) {
      const descriptor = descriptors[field];
      descriptors[field] = descriptor && !("get" in descriptor) ? { ...descriptor, value } : { value, writable: true, enumerable: true, configurable: true };
    }
    const copy = Object.create(Object.getPrototypeOf(question), descriptors);
    return Object.isFrozen(question) ? Object.freeze(copy) : copy;
  }
  function install(target) {
    const generators = target && target.HSE_GENERATORS;
    if (!generators || typeof generators.generate !== "function") return false;
    if (generators.__numberJosaInstalled) return true;
    const previous = generators.generate.bind(generators);
    generators.generate = (...args) => fixQuestion(previous(...args));
    Object.defineProperty(generators, "__numberJosaInstalled", { value: true });
    // 감사용: 조사 보정 전 원래 결과를 비교할 수 있게 남긴다.
    Object.defineProperty(generators, "generateBeforeNumberJosa", { value: previous });
    return true;
  }
  return Object.freeze({ fixText, fixQuestion, particleFor, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
