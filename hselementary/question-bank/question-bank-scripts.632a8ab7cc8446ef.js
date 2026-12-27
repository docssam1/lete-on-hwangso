
try {
// 2026-12-20: 일품 4-2 · 2단원 삼각형 — 본책 PDF 17~29쪽(인쇄 22~34쪽): 개념탐구·예제·Mission 원문 78문항(17쪽은 단원 표지).
// 틀은 source-4-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM42 에 항목을 넣는다).
// 키: 4-2i-u2-p{교재 PDF 쪽}-{exploration|example|mission|practice}-{번호}
// 값: { unit, pdfPage, printedPage, label, section, group, name, prompt, answer, solution, answerVisual?, hold?, copyOf? }
// 정답은 선생님 채점본(key.pdf, 교재 PDF 쪽 + 2)의 손글씨와 직접 푼 값을 대조했다. 개수를 세는 문제의 정답·풀이는 아래 그림의 선분을 그대로 읽어 계산한다.
(function (root) {
  "use strict";
  const R = root.HSE_ILPUM42 = root.HSE_ILPUM42 || {};
  const K = root.HSE_FIGURE_KIT;

  // ---------- 마크업 도우미 ----------
  const p = s => `<p>${s}</p>`;
  const HOLD = "원문 그림·정답을 더 확인해야 합니다.";

  // ---------- SVG 도우미(좌표는 교재 쪽의 pt 좌표를 그대로 쓴다) ----------
  const fig = (x0, y0, x1, y1, body, label, sc = 2.2) => {
    const m = 6, w = x1 - x0 + 2 * m, h = y1 - y0 + 2 * m;
    return `<svg viewBox="${x0 - m} ${y0 - m} ${w} ${h}" style="width:100%;max-width:${Math.round(w * sc)}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  };
  const n1 = v => Math.round(v * 100) / 100;
  const S = (segs, w = 1.1, extra = "") => segs.map(([a, b, c, d]) => `<line x1="${n1(a)}" y1="${n1(b)}" x2="${n1(c)}" y2="${n1(d)}" stroke-width="${w}"${extra}/>`).join("");
  const DS = segs => S(segs, 0.9, ' stroke-dasharray="2.4 2.4"');
  const path = (pts, close, w = 1.1, fill = "none") => `<path d="M${pts.map(q => `${n1(q[0])} ${n1(q[1])}`).join("L")}${close ? "Z" : ""}" fill="${fill}" stroke-width="${w}"/>`;
  const PG = (pts, w, fill) => path(pts, true, w, fill);
  const PL = (pts, w) => path(pts, false, w);
  const dots = (pts, r = 1.2) => pts.map(q => `<circle cx="${n1(q[0])}" cy="${n1(q[1])}" r="${r}" fill="#222" stroke="none"/>`).join("");
  const T = (x, y, s, fs = 9) => K.text(x, y, s, { font: fs });
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const onY = (a, b, y) => lerp(a, b, (y - a[1]) / (b[1] - a[1]));
  const onX = (a, b, x) => lerp(a, b, (x - a[0]) / (b[0] - a[0]));
  const isect = (a, b, c, d) => {
    const d1 = [b[0] - a[0], b[1] - a[1]], d2 = [d[0] - c[0], d[1] - c[1]];
    const det = d1[0] * d2[1] - d1[1] * d2[0];
    const t = ((c[0] - a[0]) * d2[1] - (c[1] - a[1]) * d2[0]) / det;
    return [a[0] + d1[0] * t, a[1] + d1[1] * t];
  };
  const sg = (a, b) => [a[0], a[1], b[0], b[1]];
  const edges = (...pts) => pts.slice(0, -1).map((q, i) => sg(q, pts[i + 1]));
  const dirTo = (v, q) => (Math.atan2(-(q[1] - v[1]), q[0] - v[0]) * 180 / Math.PI + 360) % 360;
  // 각 표시: v 꼭짓점, a·b 두 변 위의 점(또는 방향). 작은 쪽 각에 호를 그린다.
  const AM = (v, a, b, label, o = {}) => {
    const d1 = typeof a === "number" ? a : dirTo(v, a), d2 = typeof b === "number" ? b : dirTo(v, b);
    const span = (d2 - d1 + 360) % 360;
    const [from, to] = span <= 180 ? [d1, d2] : [d2, d1];
    return K.angleMark(Object.assign({ v, from, to, label, font: 8.5, r: 10 }, o));
  };
  const RM = (v, a, b, size = 5) => K.rightMark({ v, a: typeof a === "number" ? a : dirTo(v, a), b: typeof b === "number" ? b : dirTo(v, b), size, width: 0.8 });
  // 꼭짓점 이름: 점에서 (dx,dy)만큼 떨어진 곳
  const V = (q, dx, dy, s, fs = 9) => T(q[0] + dx, q[1] + dy, s, fs);
  // 길이 글자
  const mark = (a, b, nt = 1) => { // 같은 길이 표시(짧은 줄)
    const c = lerp(a, b, 0.5), L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
    let s = "";
    for (let i = 0; i < nt; i++) {
      const o = (i - (nt - 1) / 2) * 2.4, cx = c[0] + ux * o, cy = c[1] + uy * o;
      s += `<line x1="${n1(cx - uy * 2.6)}" y1="${n1(cy + ux * 2.6)}" x2="${n1(cx + uy * 2.6)}" y2="${n1(cy - ux * 2.6)}" stroke-width="0.9"/>`;
    }
    return s;
  };

  // ---------- 삼각형 개수 세기(그림의 선분을 그대로 읽는다) ----------
  const mergeLines = (segs, tol = 0.8) => {
    const lines = [];
    for (const [x1, y1, x2, y2] of segs) {
      const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
      if (L < 1e-6) continue;
      let a = -dy / L, b = dx / L, c = a * x1 + b * y1;
      if (a < 0 || (Math.abs(a) < 1e-9 && b < 0)) { a = -a; b = -b; c = -c; }
      const t1 = x1 * b - y1 * a, t2 = x2 * b - y2 * a, lo = Math.min(t1, t2), hi = Math.max(t1, t2);
      const ln = lines.find(l => Math.abs(l.a - a) < 2e-2 && Math.abs(l.b - b) < 2e-2 && Math.abs(l.c - c) < tol);
      if (ln) ln.iv.push([lo, hi]); else lines.push({ a, b, c, iv: [[lo, hi]] });
    }
    for (const l of lines) {
      l.iv.sort((m, n) => m[0] - n[0]);
      const merged = [l.iv[0].slice()];
      for (const [lo, hi] of l.iv.slice(1)) {
        const last = merged[merged.length - 1];
        if (lo <= last[1] + tol) last[1] = Math.max(last[1], hi); else merged.push([lo, hi]);
      }
      l.iv = merged;
    }
    return lines;
  };
  const trianglesOf = (segs, tol = 0.8, minArea = 1) => {
    const L = mergeLines(segs, tol), out = [];
    const cross = (m, n) => {
      const det = m.a * n.b - m.b * n.a;
      return Math.abs(det) < 1e-3 ? null : [(m.c * n.b - m.b * n.c) / det, (m.a * n.c - m.c * n.a) / det];
    };
    const par = (l, q) => q[0] * l.b - q[1] * l.a;
    const cover = (l, t1, t2) => { const lo = Math.min(t1, t2), hi = Math.max(t1, t2); return l.iv.some(([a, b]) => a - tol <= lo && hi <= b + tol); };
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) for (let k = j + 1; k < L.length; k++) {
      const A = L[i], B = L[j], C = L[k], pab = cross(A, B), pbc = cross(B, C), pac = cross(A, C);
      if (!pab || !pbc || !pac) continue;
      const area = Math.abs((pbc[0] - pab[0]) * (pac[1] - pab[1]) - (pac[0] - pab[0]) * (pbc[1] - pab[1])) / 2;
      if (area < minArea) continue;
      if (cover(A, par(A, pab), par(A, pac)) && cover(B, par(B, pab), par(B, pbc)) && cover(C, par(C, pac), par(C, pbc))) out.push({ v: [pab, pbc, pac], area });
    }
    return out;
  };
  const angleList = t => [0, 1, 2].map(i => {
    const a = t.v[i], b = t.v[(i + 1) % 3], c = t.v[(i + 2) % 3];
    const v1 = [b[0] - a[0], b[1] - a[1]], v2 = [c[0] - a[0], c[1] - a[1]];
    return Math.acos(Math.max(-1, Math.min(1, (v1[0] * v2[0] + v1[1] * v2[1]) / Math.hypot(...v1) / Math.hypot(...v2)))) * 180 / Math.PI;
  });
  const kindOf = (t, rt = 1.5) => { const m = Math.max(...angleList(t)); return Math.abs(m - 90) <= rt ? "직각" : m < 90 ? "예각" : "둔각"; };
  // 크기별(넓이가 같은 것끼리) 개수
  const bySize = tris => {
    const g = [];
    for (const t of tris.slice().sort((x, y) => x.area - y.area)) {
      const last = g[g.length - 1];
      if (last && t.area < last.area * 1.08) last.n++; else g.push({ area: t.area, n: 1 });
    }
    return g;
  };
  const sizeText = (tris, unitWord = "삼각형") => {
    const g = bySize(tris), names = ["가장 작은", "그 다음으로 작은", "세 번째로 작은", "네 번째로 작은", "다섯 번째로 작은", "여섯 번째로 작은", "일곱 번째로 작은", "여덟 번째로 작은", "아홉 번째로 작은", "열 번째로 작은"];
    return g.map((x, i) => `${names[i] || `${i + 1}번째로 작은`} 크기의 ${unitWord} ${x.n}개`).join(", ");
  };
  // 개수 문제: 그림(svg)·정답·풀이를 한꺼번에 만든다.
  const countSol = (segs, head, kind, filter) => {
    let tris = trianglesOf(segs);
    if (filter) tris = tris.filter(filter);
    const sum = bySize(tris).map(x => x.n).join(" + ");
    return { n: tris.length, tris, html: p(`${head}`) + p(`크기가 작은 것부터 차례로 빠짐없이 세면 ${sizeText(tris, kind || "삼각형")}입니다.`) + p(`모두 ${sum}${bySize(tris).length > 1 ? ` = ${tris.length}` : ""}(개)입니다.`) };
  };
  const SEC = { exploration: "개념탐구", example: "예제", mission: "Mission" };
  const add = (pdfPage, section, number, group, name, prompt, answer, solution, extra) => {
    const label = section === "exploration" ? `개념탐구 ${number}` : section === "example" ? `예제 ${number}` : `Mission ${number}`;
    R[`4-2i-u2-p${pdfPage}-${section}-${number}`] = Object.assign({
      unit: 2, pdfPage, printedPage: pdfPage + 5, label, section, group, name, prompt, answer, solution
    }, extra || {});
  };
  const link = (pdfPage, section, number, group, name, copyOf) => {
    const label = section === "exploration" ? `개념탐구 ${number}` : section === "example" ? `예제 ${number}` : `Mission ${number}`;
    R[`4-2i-u2-p${pdfPage}-${section}-${number}`] = { unit: 2, pdfPage, printedPage: pdfPage + 5, label, section, group, name, copyOf };
  };
  // 개수 세기 항목 한 줄 등록(그림은 segs 로 그리고, 같은 segs 로 센다)
  const counting = (pdfPage, section, number, group, name, question, figBuilder, head, kind, filter) => {
    const { svg, segs } = figBuilder;
    const r = countSol(segs, head, kind, filter);
    add(pdfPage, section, number, group, name, p(question) + svg, `${r.n}개`, r.html);
    return r;
  };
  const TRI_Q = "선을 따라 그릴 수 있는 삼각형은 모두 몇 개인가요?";
  const BIG_Q = "크고 작은 삼각형은 모두 몇 개인가요?";
  const HEAD = "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형을 모두 셉니다.";
  const HEAD_EQ = "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 정삼각형을 모두 셉니다.";
  const G1 = "개념탐구 1 삼각형의 개수 - 분류하기", G2 = "개념탐구 2 삼각형의 개수 - 규칙 찾기", G3 = "개념탐구 3 예각삼각형, 직각삼각형, 둔각삼각형", G4 = "개념탐구 4 이등변삼각형", G5 = "개념탐구 5 정삼각형", G6 = "개념탐구 6 이등변삼각형의 활용";
  const stick = (segs, pts) => S(segs, 2.2) + dots(pts, 1.9);

  // 선분 목록으로 그림을 만들고 같은 선분을 돌려준다
  const cf = (segs, label, o = {}) => {
    const xs = segs.flatMap(s => [s[0], s[2]]), ys = segs.flatMap(s => [s[1], s[3]]);
    const x0 = Math.min(...xs, ...(o.extraX || [])), x1 = Math.max(...xs, ...(o.extraX || [])), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const pd = o.pad || 0;
    return { segs, svg: fig(x0 - pd, y0 - pd, x1 + pd, y1 + pd, (o.pre || "") + (o.stick ? stick(segs, o.stick) : S(segs, o.w || 1.1)) + (o.post || ""), label, o.sc || 2.2) };
  };

  // =====================================================================
  // 18쪽 (인쇄 23쪽)
  // =====================================================================
  const triGrid = (apex, u, h, n) => {
    const pt = (r, c) => [apex[0] + (c - r / 2) * u, apex[1] + r * h], segs = [], pts = [];
    for (let r = 0; r <= n; r++) for (let c = 0; c <= r; c++) {
      pts.push(pt(r, c));
      if (c < r) segs.push(sg(pt(r, c), pt(r, c + 1)));
      if (r < n) { segs.push(sg(pt(r, c), pt(r + 1, c))); segs.push(sg(pt(r, c), pt(r + 1, c + 1))); }
    }
    return { segs, pts };
  };
  {
    const g = triGrid([457.5, 104], 20.2, 16.6, 5);
    const fb = cf(g.segs, "크기가 같은 성냥개비 5개씩을 한 변으로 하는 큰 정삼각형 모양", { stick: g.pts });
    const r = countSol(g.segs, "풀이 기준: 성냥개비를 따라 세 변이 모두 있는 정삼각형을 모두 셉니다.", "정삼각형");
    add(18, "exploration", 1, G1, "성냥개비로 만든 모양에서 삼각형의 개수 구하기",
      p("크기가 같은 성냥개비로 다음과 같은 모양을 만들었습니다. 이 모양에서 찾을 수 있는 크고 작은 삼각형은 모두 몇 개인가요?") + fb.svg,
      `${r.n}개`,
      p("풀이 기준: 성냥개비를 따라 세 변이 모두 있는 삼각형을 모두 셉니다.") +
      p("꼭짓점이 위쪽인 삼각형은 한 변이 성냥개비 1개인 것 15개, 2개인 것 10개, 3개인 것 6개, 4개인 것 3개, 5개인 것 1개로 15 + 10 + 6 + 3 + 1 = 35(개)입니다.") +
      p("꼭짓점이 아래쪽인 삼각형은 한 변이 성냥개비 1개인 것 10개, 2개인 것 3개로 10 + 3 = 13(개)입니다.") +
      p(`따라서 모두 35 + 13 = ${r.n}(개)입니다.`));
  }
  {
    const x0 = 459, x1 = 522, y0 = 324, y1 = 387, mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    const segs = [...edges([x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]), sg([mx, y0], [mx, y1]), sg([x0, my], [x1, my])];
    for (const [a, b, c, d] of [[x0, y0, mx, my], [mx, y0, x1, my], [x0, my, mx, y1], [mx, my, x1, y1]]) segs.push([a, b, c, d], [c, b, a, d]);
    counting(18, "example", "1-1", G1, "정사각형을 16개의 삼각형으로 나눈 그림에서 삼각형의 개수 구하기",
      "오른쪽 그림은 정사각형을 모양과 크기가 같은 16개의 삼각형으로 나눈 것입니다. 선을 따라 그릴 수 있는 크고 작은 삼각형은 모두 몇 개인가요?",
      cf(segs, "정사각형을 가로·세로 가운데 선과 작은 정사각형의 대각선으로 16개의 삼각형으로 나눈 그림"), HEAD);
  }
  {
    const segs = [[367, 470, 500, 470], [386, 440, 520, 440], ...edges([367, 470], [386, 440], [410, 470], [430, 440], [455, 470], [473, 440], [500, 470], [520, 440]),
      [367, 470, 430, 440], [410, 470, 473, 440], [455, 470, 520, 440]];
    counting(18, "example", "1-2", G1, "평행한 두 선과 비스듬한 선으로 된 그림에서 삼각형의 개수 구하기", "오른쪽 그림에서 " + TRI_Q, cf(segs, "위아래 평행한 두 선 사이에 지그재그 선과 비스듬한 선 세 개를 그은 그림"), HEAD);
  }
  {
    const A = [468, 534], B = [423, 629], C = [522, 631], O = [467.5, 594];
    const segs = [...edges(A, B, C, A), sg(A, isect(A, O, B, C)), sg(B, isect(B, O, A, C)), sg(C, isect(C, O, A, B))];
    counting(18, "example", "1-3", G1, "한 점에서 만나는 세 선이 있는 삼각형에서 삼각형의 개수 구하기", "오른쪽 그림에서 " + TRI_Q, cf(segs, "삼각형의 세 꼭짓점에서 마주 보는 변으로 선을 그어 한 점에서 만나게 한 그림"), HEAD);
  }
  {
    const segs = [...edges([441, 739], [521, 740], [521, 667], [441, 739]), ...edges([441, 739], [451, 702], [521, 703]), sg([451, 702], [521, 740]), sg([482, 702.5], [521, 740])];
    counting(18, "example", "1-4", G1, "여러 선분으로 된 그림에서 삼각형의 개수 구하기", "오른쪽 그림에서 " + TRI_Q, cf(segs, "직각삼각형 모양 안에 여러 선분을 그은 그림"), HEAD);
  }

  // =====================================================================
  // 19쪽 (인쇄 24쪽)
  // =====================================================================
  {
    const b = [0, 1, 2, 3, 4].map(i => [118 + 29 * i, 220]), m = [0, 1, 2, 3].map(i => [132.5 + 29 * i, 194]), t = [0, 1, 2].map(i => [147 + 29 * i, 168]);
    const segs = [...edges(...b), ...edges(...m), ...edges(...t)];
    b.forEach((q, i) => { if (i > 0) segs.push(sg(q, m[i - 1])); if (i < 4) segs.push(sg(q, m[i])); });
    m.forEach((q, i) => { if (i < 3) segs.push(sg(q, t[i])); if (i > 0) segs.push(sg(q, t[i - 1])); });
    counting(19, "mission", 1, "Mission 삼각형의 개수", "성냥개비로 만든 모양에서 정삼각형의 개수 구하기",
      "다음 그림은 크기가 같은 성냥개비로 만든 모양입니다. 이 모양에서 찾을 수 있는 크고 작은 정삼각형은 모두 몇 개인가요?",
      cf(segs, "크기가 같은 성냥개비로 만든 사다리꼴 모양", { stick: [...b, ...m, ...t] }), "풀이 기준: 성냥개비를 따라 세 변이 모두 있는 정삼각형을 모두 셉니다.", "정삼각형");
  }
  {
    const rows = [[173], [160, 186], [147, 173, 199], [134, 160, 186, 212], [147, 173, 199], [160, 186], [173]], ys = [295, 312, 329, 346, 362, 379, 395];
    const P = rows.map((r, i) => r.map(x => [x, ys[i]])), segs = [];
    P.forEach(r => r.forEach((q, j) => { if (j < r.length - 1) segs.push(sg(q, r[j + 1])); }));
    for (let i = 0; i < 6; i++) {
      const a = P[i], b = P[i + 1];
      if (b.length > a.length) a.forEach((q, j) => { segs.push(sg(q, b[j]), sg(q, b[j + 1])); });
      else b.forEach((q, j) => { segs.push(sg(q, a[j]), sg(q, a[j + 1])); });
    }
    counting(19, "mission", 2, "Mission 삼각형의 개수", "마름모 모양 그림에서 삼각형의 개수 구하기", "다음 그림에서 " + TRI_Q, cf(segs, "작은 삼각형 18개로 이루어진 마름모 모양 그림"), HEAD);
  }
  {
    const segs = [...edges([116, 481], [228, 481], [228, 561], [116, 561], [116, 481]), sg([173, 481], [173, 561]), [116, 481, 173, 561], [173, 481, 116, 561], [173, 481, 228, 561], [228, 481, 173, 561]];
    counting(19, "mission", 3, "Mission 삼각형의 개수", "두 직사각형에 대각선을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 " + BIG_Q, cf(segs, "이웃한 두 직사각형에 각각 두 대각선을 그은 그림"), HEAD);
  }
  {
    const A = [143, 650], D = [241, 650], B = [114, 720], C = [208, 720];
    const segs = [...edges(A, D, C, B, A), sg(A, C), sg(D, B), sg(lerp(A, B, .5), lerp(D, C, .5)), sg(lerp(A, D, .5), lerp(B, C, .5))];
    counting(19, "mission", 4, "Mission 삼각형의 개수", "평행사변형에 선분을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 선을 따라 그릴 수 있는 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "평행사변형에 두 대각선과 두 중점선을 그은 그림"), HEAD);
  }
  {
    const T0 = [410, 154], BL = [367, 230], BR = [453, 230], mid = (a, b) => lerp(a, b, .5);
    const ML = mid(T0, BL), MR = mid(T0, BR), MB = mid(BL, BR);
    const t2 = [mid(ML, MR), mid(MR, MB), mid(ML, MB)];
    const t3 = [mid(t2[0], t2[1]), mid(t2[1], t2[2]), mid(t2[0], t2[2])];
    const segs = [...edges(T0, BL, BR, T0), ...edges(ML, MR, MB, ML), ...edges(...t2, t2[0]), ...edges(...t3, t3[0])];
    counting(19, "mission", 5, "Mission 삼각형의 개수", "삼각형 안에 변의 가운데 점을 이어 만든 그림에서 정삼각형의 개수 구하기",
      "다음 그림에서 크고 작은 정삼각형은 모두 몇 개 있나요?", cf(segs, "정삼각형 안에 각 변의 가운데 점을 이어 작은 정삼각형을 거듭 그린 그림"), HEAD_EQ, "정삼각형");
  }
  {
    const A = [409, 302], B = [368, 377], C = [453, 377], ML = onY(A, B, 340), MR = onY(A, C, 340), MB = [409.5, 377], N = [409, 340], P = [409, 352];
    const Q1 = onY(B, P, 358), Q2 = onY(C, P, 358);
    const segs = [...edges(A, B, C, A), sg(A, P), sg(ML, MR), sg(ML, Q1), sg(Q1, MB), sg(MR, Q2), sg(Q2, MB), sg(N, Q1), sg(N, Q2), sg(Q1, Q2), sg(B, P), sg(C, P)];
    counting(19, "mission", 6, "Mission 삼각형의 개수", "여러 선분을 그은 삼각형에서 삼각형의 개수 구하기", "다음 도형에서 선을 따라 그릴 수 있는 삼각형은 모두 몇 개인가요?", cf(segs, "삼각형 안에 여러 선분을 그은 그림"), HEAD);
  }
  {
    const L = [351, 543], Tp = [422, 484], Rr = [457, 544], D = [411.5, 543.5], F = onY(L, Tp, 520.5), E = onY(Tp, Rr, 509);
    const segs = [...edges(L, Tp, Rr, L), sg(Tp, D), sg(F, E), sg(E, D)];
    counting(19, "mission", 7, "Mission 삼각형의 개수", "삼각형 안에 선분을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 " + TRI_Q, cf(segs, "삼각형 안에 세 선분을 그은 그림"), HEAD);
  }
  {
    // 4×4 칸 점선판: 한 칸 20, 2×2 블록마다 두 대각선, 색칠한 작은 직각삼각형
    const x0 = 371, y0 = 641, c = 20, segs = [];
    for (let i = 0; i <= 4; i++) { segs.push([x0, y0 + c * i, x0 + 4 * c, y0 + c * i], [x0 + c * i, y0, x0 + c * i, y0 + 4 * c]); }
    for (const bx of [0, 2]) for (const by of [0, 2]) {
      const a = [x0 + bx * c, y0 + by * c], b = [a[0] + 2 * c, a[1] + 2 * c];
      segs.push([a[0], a[1], b[0], b[1]], [b[0], a[1], a[0], b[1]]);
    }
    const shade = [[411, 681], [411, 701], [431, 701]];
    const fb = cf(segs, "4×4칸 모눈에 두 대각선을 넣고 한 직각삼각형을 색칠한 그림", { pre: PG(shade, 0, "#cfcfcf") });
    const cen = [(411 + 411 + 431) / 3, (681 + 701 + 701) / 3];
    const all = trianglesOf(segs);
    const inside = (t, q) => {
      const s = (a, b, c2) => (b[0] - a[0]) * (c2[1] - a[1]) - (b[1] - a[1]) * (c2[0] - a[0]);
      const d = t.v.map((a, i) => s(a, t.v[(i + 1) % 3], q));
      return d.every(x => x > 0) || d.every(x => x < 0);
    };
    const mine = all.filter(t => inside(t, cen));
    const others = mine.filter(t => t.area > bySize(mine)[0].area * 1.08);
    add(19, "mission", 8, "Mission 삼각형의 개수", "색칠한 삼각형을 포함하는 삼각형의 개수 구하기",
      p("다음 그림에서 색칠한 삼각형을 포함하는 크고 작은 삼각형은 모두 몇 개인가요?") + fb.svg,
      `${others.length}개`,
      p("풀이 기준: 색칠한 삼각형 자신은 빼고, 색칠한 삼각형을 안에 포함하는 더 큰 삼각형만 셉니다.") +
      p(`선을 따라 그릴 수 있는 삼각형 중 색칠한 삼각형을 포함하는 것을 크기가 작은 것부터 세면 ${sizeText(others)}입니다.`) +
      p(`모두 ${bySize(others).map(x => x.n).join(" + ")} = ${others.length}(개)입니다.`));
  }

  // =====================================================================
  // 20쪽 (인쇄 25쪽)
  // =====================================================================
  const fanFig = (T0, L0, V0, ys, extra, label) => {
    const segs = [...edges(T0, L0, V0, T0), ...ys.map(y => sg(V0, onY(T0, L0, y))), ...(extra || [])];
    return cf(segs, label);
  };
  const FAN_Q = "선을 따라 그릴 수 있는 삼각형은 모두 몇 개인가요?";
  {
    const T0 = [475, 100], L0 = [381, 182], V0 = [516, 182];
    const fb = fanFig(T0, L0, V0, [123, 140, 156], null, "삼각형 한 변 위의 점 3개를 아래 꼭짓점과 이은 그림");
    const r = countSol(fb.segs, "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형을 모두 셉니다.");
    add(20, "exploration", 2, G2, "한 꼭짓점에서 그은 선분이 있는 삼각형에서 삼각형의 개수 구하기",
      p("오른쪽 그림에서 찾을 수 있는 크고 작은 삼각형은 모두 몇 개인가요?") + fb.svg, `${r.n}개`,
      p("풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형을 모두 셉니다.") +
      p("삼각형의 한 변 위에는 두 꼭짓점과 선분이 닿은 점 3개를 합해 5개의 점이 있고, 아래 꼭짓점에서 이 점들로 선분이 그어져 있습니다. 이 변 위의 두 점을 고를 때마다 삼각형이 1개씩 생기므로 4 + 3 + 2 + 1 = 10(개)입니다.") +
      p(`따라서 삼각형은 모두 ${r.n}개입니다.`));
  }
  counting(20, "example", "2-1", G2, "한 꼭짓점에서 선분을 여러 개 그은 삼각형에서 삼각형의 개수 구하기", "오른쪽 그림에서 " + FAN_Q,
    fanFig([490, 382], [431, 460], [517, 460], [404, 421, 437].map(y => y), [sg([454, 460], onY([490, 382], [517, 460], 404))], "삼각형 한 변 위의 점 3개를 아래 꼭짓점과 잇고 아랫변의 점에서 다른 변으로 선분을 그은 그림"), HEAD);
  counting(20, "example", "2-2", G2, "한 꼭짓점에서 선분을 여러 개 그은 삼각형에서 삼각형의 개수 구하기", "오른쪽 그림에서 " + FAN_Q,
    fanFig([494, 482], [421, 545], [526, 545], [500, 513, 525], [sg([421, 545], onY([494, 482], [526, 545], 503))], "삼각형 한 변 위의 점 3개를 아래 꼭짓점과 잇고 왼쪽 꼭짓점에서 오른쪽 변으로 선분을 그은 그림"), HEAD);
  {
    const T0 = [460, 583], L0 = [417, 650], R0 = [530, 649], D = [477, 650];
    const segs = [...edges(T0, L0, R0, T0), sg(T0, D), sg(D, onY(T0, L0, 630)), sg(D, onY(T0, L0, 607)), sg(D, onY(T0, R0, 615))];
    counting(20, "example", "2-3", G2, "아랫변의 한 점에서 선분을 여러 개 그은 삼각형에서 삼각형의 개수 구하기", "오른쪽 그림에서 " + FAN_Q, cf(segs, "삼각형 아랫변의 한 점에서 위 꼭짓점과 양쪽 변으로 선분을 그은 그림"), HEAD);
  }
  {
    const segs = [[411, 698, 528, 699], [420, 746, 528, 748], [477, 683, 436, 761], [497, 683, 452, 762], [430, 690, 500, 755], [440, 690, 510, 755], [450, 689, 521, 755]];
    counting(20, "example", "2-4", G2, "여러 선분이 엇갈린 그림에서 삼각형의 개수 구하기", "오른쪽 그림에서 " + FAN_Q, cf(segs, "두 가로선과 비스듬한 선분 다섯 개가 엇갈린 그림"), HEAD);
  }

  // =====================================================================
  // 21쪽 (인쇄 26쪽)
  // =====================================================================
  const M_Q = "다음 그림에서 " + FAN_Q;
  counting(21, "mission", 1, "Mission 삼각형의 개수", "한 꼭짓점에서 선분을 여러 개 그은 삼각형에서 삼각형의 개수 구하기", M_Q,
    fanFig([218, 143], [125, 221], [261, 221], [149, 162, 180, 190, 200].map((y, i) => y), null, "삼각형 한 변 위의 점 5개를 아래 꼭짓점과 이은 그림"), HEAD);
  counting(21, "mission", 2, "Mission 삼각형의 개수", "한 꼭짓점에서 선분을 여러 개 그은 삼각형에서 삼각형의 개수 구하기", M_Q,
    fanFig([211, 299], [118, 380], [250, 379], [308, 320, 337, 357], [sg([155, 380], onY([211, 299], [250, 379], 321))], "삼각형 한 변 위의 점 4개를 아래 꼭짓점과 잇고 아랫변의 점에서 다른 변으로 선분을 그은 그림"), HEAD);
  {
    const T0 = [180, 485], L0 = [136, 554], R0 = [244, 553], D = [194, 554.5];
    const segs = [...edges(T0, L0, R0, T0), sg(T0, D), ...[508, 531].map(y => sg(D, onY(T0, L0, y))), ...[505, 519, 536].map(y => sg(D, onY(T0, R0, y)))];
    counting(21, "mission", 3, "Mission 삼각형의 개수", "아랫변의 한 점에서 선분을 여러 개 그은 삼각형에서 삼각형의 개수 구하기", M_Q, cf(segs, "삼각형 아랫변의 한 점에서 위 꼭짓점과 양쪽 변 위의 점들로 선분을 그은 그림"), HEAD);
  }
  {
    const A = [145, 645], C = [223, 719];
    const segs = [...edges(A, [223, 645], C, [145, 719], A), ...[662, 681, 700].map(y => sg(A, [223, y])), sg(A, C), ...[171, 195].map(x => sg(A, [x, 719]))];
    counting(21, "mission", 4, "Mission 삼각형의 개수", "정사각형의 한 꼭짓점에서 선분을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 찾을 수 있는 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "정사각형의 한 꼭짓점에서 마주 보는 두 변 위의 점들로 선분을 그은 그림"), HEAD);
  }
  {
    const V0 = [485, 152], L0 = [358, 220], R0 = [485, 220];
    const segs = [...edges(V0, L0, R0, V0), ...[381, 405, 432, 460].map(x => sg(V0, [x, 220])), sg(onX(V0, L0, 425), R0)];
    counting(21, "mission", 5, "Mission 삼각형의 개수", "직각삼각형의 한 꼭짓점에서 선분을 그은 도형에서 삼각형의 개수 구하기", "다음 도형에서 찾을 수 있는 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "직각삼각형의 직각 꼭짓점 위쪽 꼭짓점에서 아랫변으로 선분을 여러 개 긋고 비스듬한 변에서 아래 꼭짓점으로 선분을 그은 그림"), HEAD);
  }
  {
    const segs = [[361, 330, 468.5, 330], [361, 378, 468.5, 378], [371, 321.9, 441.6, 386.6], [382.3, 321.5, 453.3, 386.5], [392.5, 321, 463.5, 385.8], [419.6, 318.1, 377.8, 390.8], [429.8, 318.1, 388.1, 390.8], [438.8, 318.1, 396.3, 390.8]];
    counting(21, "mission", 6, "Mission 삼각형의 개수", "가로선과 비스듬한 선들이 엇갈린 그림에서 삼각형의 개수 구하기", M_Q, cf(segs, "두 가로선과 오른쪽 아래로 향한 선 세 개, 왼쪽 아래로 향한 선 세 개가 엇갈린 그림"), HEAD);
  }
  {
    const A = [429, 468], L0 = [375, 540], R0 = [479, 540];
    const segs = [...edges(L0, A, R0, L0), ...[395, 411, 429, 443, 461].map(x => sg(A, [x, 540]))];
    for (const y of [514, 527]) segs.push(sg(onY(A, L0, y), onY(A, R0, y)));
    counting(21, "mission", 7, "Mission 삼각형의 개수", "꼭짓점에서 선분을 여러 개 그은 삼각형에 가로선을 그은 그림에서 삼각형의 개수 구하기", M_Q, cf(segs, "윗꼭짓점에서 아랫변으로 선분 다섯 개를 긋고 가로선 두 개를 그은 삼각형"), HEAD);
  }
  {
    const A = [421, 675], B = [381, 736], C = [473, 736];
    const segs = [...edges(A, B, C, A), ...[.25, .5, .75].map(t => sg(lerp(A, B, t), C)), ...[.25, .5, .75].map(t => sg(lerp(A, C, t), B))];
    const fb = cf(segs, "삼각형 가나다에서 변 가나의 사등분점과 꼭짓점 다를 잇고 변 가다의 사등분점과 꼭짓점 나를 이은 그림", { post: V(A, 0, -7, "가") + V(B, -7, 4, "나") + V(C, 7, 4, "다"), pad: 12 });
    const r = countSol(segs, "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형을 모두 셉니다.");
    add(21, "mission", 8, "Mission 삼각형의 개수", "사등분점을 이은 삼각형에서 삼각형의 개수 구하기",
      p("삼각형 가나다에서 선분 가나의 사등분점과 꼭짓점 다를 잇고, 선분 가다의 사등분점과 꼭짓점 나를 이었습니다. 이때 선을 따라 그릴 수 있는 크고 작은 삼각형은 모두 몇 개인가요?") + fb.svg,
      `${r.n}개`, r.html);
  }

  // =====================================================================
  // 22쪽 (인쇄 27쪽)
  // =====================================================================
  const grid = (x0, y0, dx, dy, cols, rows) => { const o = []; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) o.push([x0 + dx * c, y0 + dy * r]); return o; };
  {
    const gp = (c, r) => [112.5 + 13.4 * c, 134.5 + 13.5 * r];
    const base = [[0, 2, 2, 0], [6, 3, 8, 4], [15, 0, 16, 3], [21, 0, 25, 1]].map(([a, b, c, d]) => sg(gp(a, b), gp(c, d)));
    const ans = [[0, 2, 2, 4], [8, 4, 9, 2], [16, 3, 19, 2], [25, 1, 24, 5]].map(([a, b, c, d]) => sg(gp(a, b), gp(c, d)));
    const rms = [RM(gp(0, 2), gp(2, 0), gp(2, 4), 4.5), RM(gp(8, 4), gp(6, 3), gp(9, 2), 4.5), RM(gp(16, 3), gp(15, 0), gp(19, 2), 4.5), RM(gp(25, 1), gp(21, 0), gp(24, 5), 4.5)].join("");
    const pts = grid(112.5, 134.5, 13.4, 13.5, 27, 6);
    const board = (extra) => fig(104, 126, 480, 205, dots(pts, 1) + S(base, 1.4) + (extra || ""), "점판 위에 그어진 선분 네 개", 1.9);
    add(22, "exploration", 3, G3, "선분의 한 끝점에서 직각을 이루는 선분 그리기",
      p("다음 각 선분의 한 끝점에서 주어진 선분과 직각을 이루는 선분을 그어 보세요.") + board(),
      "풀이 참조",
      p("점판의 점을 따라 주어진 선분과 직각이 되는 방향으로 선분을 긋습니다. 선분이 오른쪽(왼쪽)으로 가로 a칸, 세로 b칸이면 직각인 선분은 가로 b칸, 세로 a칸 방향으로 가면 됩니다. 아래 그림의 선분은 그 한 가지입니다."),
      { answerVisual: board(S(ans, 1.4, ' stroke-dasharray="none"') + rms) });
  }
  {
    const gp = (c, r) => [132.5 + 13.4 * c, 376.3 + 13.5 * r];
    const tris = { "㉠": [[0, 3], [5, 0], [3, 4]], "㉡": [[5, 5], [9, 3], [10, 5]], "㉢": [[11, 0], [12, 4], [15, 3]], "㉣": [[17, 3], [20, 1], [19, 5]], "㉤": [[23, 0], [26, 2], [21, 4]] };
    let body = dots(grid(132.5, 376.3, 13.4, 13.5, 27, 6), 1);
    const kinds = {};
    for (const k in tris) {
      const P = tris[k].map(([c, r]) => gp(c, r));
      body += PG(P, 1.4);
      const t = { v: P }; kinds[k] = kindOf(t, 0.5);
      const lm = P.slice().sort((a, b) => a[0] - b[0])[0];
      body += T(lm[0] - 8, lm[1] + 1, k, 9);
    }
    const ob = Object.keys(kinds).filter(k => kinds[k] === "둔각");
    add(22, "example", "3-1", G3, "점판에 그려진 삼각형 중 둔각삼각형 찾기",
      p("다음 점판에 그려진 삼각형 중에서 둔각삼각형을 모두 찾아 그 기호를 쓰세요.") + fig(120, 366, 495, 452, body, "점판에 그려진 삼각형 ㉠, ㉡, ㉢, ㉣, ㉤", 1.9),
      ob.join(", "),
      p("각 삼각형에서 가장 큰 각이 직각보다 큰지 살펴봅니다. 점판의 칸을 따라 직각을 재어 보면 다음과 같습니다.") +
      p(Object.keys(tris).map(k => `${k}은 ${kinds[k] === "둔각" ? "한 각이 직각보다 크므로 둔각삼각형" : kinds[k] === "직각" ? "한 각이 직각이므로 직각삼각형" : "세 각이 모두 직각보다 작으므로 예각삼각형"}`).join(", ") + "입니다.") +
      p(`따라서 둔각삼각형은 ${ob.join(", ")}입니다.`));
  }
  add(22, "example", "3-2", G3, "두 각을 골라 둔각삼각형을 만드는 방법의 수 구하기",
    p("다음 중 두 각을 골라 둔각삼각형을 만들려고 합니다. 두 각을 고를 수 있는 서로 다른 방법은 모두 몇 가지인가요?") +
    `<div style="text-align:center;margin:8px auto;border:1px solid #222;padding:6px 10px;width:fit-content;max-width:100%">15°, &nbsp; 25°, &nbsp; 45°, &nbsp; 65°, &nbsp; 95°, &nbsp; 145°</div>`,
    "10가지",
    p("삼각형의 세 각의 합은 180°이므로, 고른 두 각의 합이 180°보다 작아야 하고 세 각 중 하나가 90°보다 커야 합니다.") +
    p("① 둔각 95°를 고르는 경우: 다른 한 각은 합이 180°보다 작아야 하므로 15°, 25°, 45°, 65°의 4가지입니다.") +
    p("② 둔각 145°를 고르는 경우: 다른 한 각은 15°, 25°의 2가지입니다.") +
    p("③ 두 각이 모두 예각이고 합이 90°보다 작아 나머지 한 각이 둔각이 되는 경우: (15°, 25°), (15°, 45°), (15°, 65°), (25°, 45°)의 4가지입니다.") +
    p("따라서 4 + 2 + 4 = 10(가지)입니다."));
  {
    const T0 = [456.5, 590], L0 = [425.5, 665.5], R0 = [518, 665.5], F = [456.5, 665.5];
    const segs = [...edges(T0, L0, R0, T0), sg(T0, F)];
    for (const y of [615, 641]) segs.push(sg(onY(T0, L0, y), onY(T0, R0, y)));
    segs.push(sg(F, onY(T0, R0, 616)), sg(F, onY(T0, R0, 641)), sg(T0, [485, 665.5]));
    const marks = [RM([456.5, 665.5], 90, 180, 5), RM([456.5, 615], 90, 180, 5), RM([456.5, 641], 90, 180, 5)].join("");
    const fb = cf(segs, "삼각형 안에 높이와 가로선 두 개, 그리고 여러 선분을 그은 도형에 직각 표시 세 곳", { post: marks });
    const r = countSol(segs, "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각인 것을 모두 셉니다.", "직각삼각형", t => kindOf(t) === "직각");
    add(22, "example", "3-3", G3, "도형에서 직각삼각형의 개수 구하기",
      p("오른쪽 도형에서 찾을 수 있는 크고 작은 직각삼각형은 모두 몇 개인가요?") + fb.svg, `${r.n}개`,
      p("풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각인 것을 모두 셉니다.") +
      p("가운데 세로 선분과 가로 선분, 가운데 세로 선분과 아랫변이 서로 직각이므로 이 직각을 낀 삼각형을 찾습니다.") + p(`직각삼각형은 모두 ${r.n}개입니다.`));
  }
  {
    const T0 = [484.1, 692.1], L0 = [426.6, 746.6], R0 = [518.8, 750];
    const onB = x => [x, L0[1] + (x - L0[0]) / (R0[0] - L0[0]) * (R0[1] - L0[1])];
    const segs = [...edges(T0, L0, R0, T0), sg(T0, onB(449.4)), sg(T0, onB(504.4)), sg(L0, onY(T0, R0, 730.4))];
    const tris = trianglesOf(segs), ac = tris.filter(t => kindOf(t) === "예각").length, ob = tris.filter(t => kindOf(t) === "둔각").length, rt = tris.filter(t => kindOf(t) === "직각").length;
    add(22, "example", "3-4", G3, "예각삼각형에 선분을 그은 그림에서 예각삼각형과 둔각삼각형의 개수 구하기",
      p("오른쪽 그림은 예각삼각형의 두 꼭짓점에서 3개의 선분을 그은 것입니다. 예각삼각형과 둔각삼각형은 각각 몇 개씩 있나요? (단, 그림에서 어느 각도 직각은 아닙니다.)") + cf(segs, "예각삼각형의 윗꼭짓점에서 아랫변으로 선분 두 개, 왼쪽 꼭짓점에서 오른쪽 변으로 선분 한 개를 그은 그림").svg,
      `예각삼각형 ${ac}개, 둔각삼각형 ${ob}개`,
      p("풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형을 모두 찾아 가장 큰 각이 90°보다 작으면 예각삼각형, 90°보다 크면 둔각삼각형으로 셉니다.") +
      p(`삼각형은 모두 ${tris.length}개이고, 이 중 가장 큰 각이 90°보다 작은 것이 ${ac}개, 90°보다 큰 것이 ${ob}개입니다.`) +
      p(`따라서 예각삼각형은 ${ac}개, 둔각삼각형은 ${ob}개입니다.`));
  }

  // =====================================================================
  // 23쪽 (인쇄 28쪽)
  // =====================================================================
  {
    const gp = (c, r) => [90 + 17.8 * c, 162 + 18 * r], pts = grid(90, 162, 17.8, 18, 11, 5);
    const frame = `<rect x="80" y="150" width="200" height="97" rx="9" stroke-width="1"/>`;
    const seg = S([sg(gp(2, 3), gp(8, 3))], 1.5);
    const board = extra => fig(76, 146, 284, 251, frame + dots(pts, 1.1) + seg + (extra || ""), "점판에 주어진 선분 하나", 1.5);
    const acute = [gp(2, 3), gp(8, 3), gp(3, 0)], obtuse = [gp(2, 3), gp(8, 3), gp(5, 2)];
    add(23, "mission", 1, "Mission 삼각형의 분류", "점판의 선분을 한 변으로 하는 예각삼각형과 둔각삼각형 그리기",
      p("다음 점판에 주어진 선분을 한 변으로 하는 예각삼각형과 둔각삼각형을 각각 그려 보세요.") + board(),
      "풀이 참조",
      p("점판의 점을 이어 선분의 두 끝점과 한 점을 꼭짓점으로 하는 삼각형을 그립니다. 세 각이 모두 직각보다 작게 그리면 예각삼각형, 한 각이 직각보다 크게 그리면 둔각삼각형입니다. 아래 그림은 그 한 가지입니다."),
      { answerVisual: `<p style="text-align:center">예각삼각형</p>` + board(PG(acute, 1.5)) + `<p style="text-align:center">둔각삼각형</p>` + board(PG(obtuse, 1.5)) });
  }
  {
    const V0 = [214, 349], L0 = [124, 405], R0 = [214, 405];
    const segs = [...edges(V0, L0, R0, V0), ...[146, 170, 191].map(x => sg(V0, [x, 405]))];
    const fb = cf(segs, "직각삼각형의 위 꼭짓점에서 아랫변으로 선분 세 개를 그은 그림", { post: RM(R0, 90, 180, 6) });
    const r = countSol(segs, "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각보다 큰 것을 모두 셉니다.", "둔각삼각형", t => kindOf(t) === "둔각");
    add(23, "mission", 2, "Mission 삼각형의 분류", "직각삼각형에 선분을 그은 그림에서 둔각삼각형의 개수 구하기",
      p("다음 그림은 직각삼각형의 한 꼭짓점에서 3개의 선분을 그은 것입니다. 그림에서 크고 작은 둔각삼각형은 모두 몇 개인가요?") + fb.svg, `${r.n}개`,
      p("풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각보다 큰 것을 모두 셉니다.") +
      p("아랫변 위의 점 중 직각이 있는 꼭짓점보다 왼쪽에 있는 점 4개(왼쪽 꼭짓점 포함)에서 위 꼭짓점으로 선분이 그어져 있으므로, 직각이 있는 꼭짓점 쪽 점에서 먼 점 둘을 밑변의 두 끝으로 하는 삼각형이 둔각삼각형이 됩니다.") + p(`둔각삼각형은 모두 ${r.n}개입니다.`));
  }
  {
    const A = [164.5, 493], L0 = [113, 545], R0 = [226, 545];
    const segs = [...edges(A, L0, R0, A), ...[121, 143, 164.5, 183, 200, 220].map(x => sg(A, [x, 545]))];
    const fb = cf(segs, "삼각형의 윗꼭짓점에서 아랫변으로 선분 여섯 개를 그은 그림", { post: RM([164.5, 545], 90, 180, 6) });
    const r = countSol(segs, "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각보다 큰 것을 모두 셉니다.", "둔각삼각형", t => kindOf(t) === "둔각");
    add(23, "mission", 3, "Mission 삼각형의 분류", "삼각형에 선분을 그은 그림에서 둔각삼각형의 개수 구하기",
      p("다음 그림에서 선을 따라 그릴 수 있는 둔각삼각형은 모두 몇 개인가요?") + fb.svg, `${r.n}개`,
      p("풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각보다 큰 것을 모두 셉니다.") +
      p("직각 표시가 있는 선분을 기준으로 왼쪽에서 아랫변 위의 두 점과 위 꼭짓점으로 이루어진 삼각형 가운데, 직각보다 큰 각이 생기는 것을 찾습니다.") + p(`둔각삼각형은 모두 ${r.n}개입니다.`));
  }
  {
    const P = { TL: [83, 661], T1: [136, 660], T2: [190, 661], T3: [231, 660], TR: [272, 661], BL: [83, 720], B1: [119, 720], B2: [153, 720], B3: [197, 720], B4: [225, 720], BR: [272, 720] };
    const cuts = [["TL", "B1"], ["B1", "T1"], ["T1", "B2"], ["T1", "B3"], ["T2", "B3"], ["B3", "T3"], ["T3", "B4"], ["T3", "BR"]].map(([a, b]) => sg(P[a], P[b]));
    const lab = [["㉠", 95, 707], ["㉡", 115, 675], ["㉢", 138, 708], ["㉣", 167, 708], ["㉤", 172, 675], ["㉥", 207, 672], ["㉦", 211, 712], ["㉧", 240, 708], ["㉨", 262, 676]];
    const pcs = { "㉠": ["BL", "TL", "B1"], "㉡": ["TL", "T1", "B1"], "㉢": ["T1", "B1", "B2"], "㉣": ["T1", "B2", "B3"], "㉤": ["T1", "T2", "B3"], "㉥": ["T2", "T3", "B3"], "㉦": ["B3", "B4", "T3"], "㉧": ["T3", "B4", "BR"], "㉨": ["T3", "TR", "BR"] };
    const kinds = {}; for (const k in pcs) kinds[k] = kindOf({ v: pcs[k].map(n => P[n]) }, 3);
    const body = `<rect x="83" y="661" width="189" height="59" fill="#e3e3e3" stroke-width="1.2"/>` + DS(cuts) + lab.map(([s, x, y]) => `<circle cx="${x}" cy="${y}" r="5.6" fill="#fff" stroke-width="0.8"/>` + T(x, y, s, 7.5)).join("");
    const ac = Object.keys(kinds).filter(k => kinds[k] === "예각"), ob = Object.keys(kinds).filter(k => kinds[k] === "둔각");
    add(23, "mission", 4, "Mission 삼각형의 분류", "직사각형 종이를 잘라 만든 삼각형 분류하기",
      p("직사각형 모양의 종이를 점선을 따라 잘랐습니다. 예각삼각형과 둔각삼각형을 모두 찾아 각각 기호를 쓰세요.") + fig(76, 655, 280, 726, body, "직사각형 종이에 점선을 그어 삼각형 아홉 조각으로 나눈 그림", 2.2),
      `예각삼각형: ${ac.join(", ")} / 둔각삼각형: ${ob.join(", ")}`,
      p("각 조각에서 가장 큰 각을 살펴봅니다. 직사각형의 모서리에 있는 조각 ㉠과 ㉨은 직각이 있는 직각삼각형이므로 예각삼각형도 둔각삼각형도 아닙니다.") +
      p(`가장 큰 각이 직각보다 작은 조각은 ${ac.join(", ")}이고, 직각보다 큰 조각은 ${ob.join(", ")}입니다.`));
  }
  {
    const P1 = [429.5, 168], P2 = [361, 196], P3 = [463, 196], P4 = [382, 242], P5 = [429.5, 240];
    const segs = [sg(P2, P3), sg(P1, P4), sg(P1, P5), sg(P2, P5), sg(P3, P4)];
    const Q = isect(P1, P4, P2, P5), C = [429.5, 196];
    const fb = cf(segs, "별 모양 도형에 직각 표시가 두 곳 있는 그림", { post: RM(C, 90, 0, 6) + RM(Q, P1, P2, 6), sc: 2.3 });
    const r = countSol(segs, "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각인 것을 모두 셉니다.", "직각삼각형", t => kindOf(t) === "직각");
    add(23, "mission", 5, "Mission 삼각형의 분류", "직각이 2개 있는 별 모양에서 직각삼각형의 개수 구하기",
      p("다음 그림은 직각 2개가 있는 별 모양의 도형입니다. 선을 따라 그릴 수 있는 직각삼각형의 개수를 구하세요.") + fb.svg, `${r.n}개`,
      p("풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각인 것을 모두 셉니다.") +
      p("직각 표시가 있는 두 곳에서 서로 수직인 두 선분을 한 변씩 가진 삼각형을 찾습니다. 한 곳마다 직각을 낀 삼각형이 3개씩 있습니다.") + p(`따라서 직각삼각형은 모두 ${r.n}개입니다.`));
  }
  add(23, "mission", 6, "Mission 삼각형의 분류", "두 각을 골라 예각삼각형을 만드는 방법의 수 구하기",
    p("다음 중 두 각을 골라 예각삼각형을 만들려고 합니다. 두 각을 고를 수 있는 서로 다른 방법은 모두 몇 가지인가요?") +
    `<div style="text-align:center;margin:8px auto;border:1px solid #222;padding:6px 10px;width:fit-content;max-width:100%">15°, &nbsp; 25°, &nbsp; 45°, &nbsp; 65°, &nbsp; 70°, &nbsp; 80°</div>`,
    "9가지",
    p("예각삼각형은 세 각이 모두 90°보다 작아야 합니다. 두 각의 합이 90°보다 크면 나머지 한 각 180° − (두 각의 합)이 90°보다 작아집니다. 그러므로 두 각의 합이 90°보다 큰 경우를 찾습니다.") +
    p("15°와 짝: 80°(합 95°) 1가지. 25°와 짝: 70°, 80° 2가지(25° + 65° = 90°는 직각삼각형이 되므로 안 됩니다). 45°와 짝: 65°, 70°, 80° 3가지. 65°와 짝: 70°, 80° 2가지. 70°와 80° 1가지.") +
    p("따라서 1 + 2 + 3 + 2 + 1 = 9(가지)입니다."));
  {
    const A = [453, 497], B = [366, 538], C = [453, 579], O = [422, 538];
    const segs = [...edges(A, B, C, A), sg(A, O), sg(O, C), sg(B, O), sg(O, onX(A, B, 407)), sg(O, onX(A, B, 391)), sg(O, onX(B, C, 407)), sg(O, onX(B, C, 391))];
    const fb = cf(segs, "삼각형 안의 한 점에서 꼭짓점과 변 위의 점들로 선분을 여러 개 그은 그림");
    const r = countSol(segs, "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각보다 큰 것을 모두 셉니다.", "둔각삼각형", t => kindOf(t) === "둔각");
    add(23, "mission", 7, "Mission 삼각형의 분류", "삼각형 안에 선분을 그은 그림에서 둔각삼각형의 개수 구하기",
      p("다음 그림에서 찾을 수 있는 크고 작은 둔각삼각형은 모두 몇 개인지 구하세요. (단, 그림의 어느 각도 직각은 아닙니다.)") + fb.svg, `${r.n}개`,
      p("풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각보다 큰 것을 모두 셉니다.") +
      p(`삼각형을 모두 찾아 가장 큰 각이 90°보다 큰 것을 가려 세면 ${sizeText(r.tris, "둔각삼각형")}으로 모두 ${r.n}개입니다.`));
  }
  {
    const times = [["㉠", "10시 10분"], ["㉡", "12시 15분"], ["㉢", "1시 35분"], ["㉣", "3시 30분"], ["㉤", "5시 42분"], ["㉥", "8시 29분"], ["㉦", "9시 35분"], ["㉧", "6시 46분"], ["㉨", "11시 15분"]];
    const calc = (h, m) => { const a = Math.abs((h % 12) * 30 + m * 0.5 - m * 6) % 360; return a > 180 ? 360 - a : a; };
    const ob = times.filter(([, t]) => { const [h, m] = t.match(/\d+/g).map(Number); return calc(h, m) > 90; });
    const rows = [times.slice(0, 3), times.slice(3, 6), times.slice(6, 9)];
    const tbl = `<div style="margin:8px auto;width:fit-content;max-width:100%;text-align:center">${rows.map(r => `<div>${r.map(([s, t]) => `<span style="display:inline-block;min-width:130px;padding:2px 8px">${s} ${t}</span>`).join("")}</div>`).join("")}</div>`;
    add(23, "mission", 8, "Mission 삼각형의 분류", "시침과 분침이 이루는 각이 둔각인 시각 찾기",
      p("시계의 시침과 분침이 이루는 작은 쪽의 각이 둔각인 것을 모두 찾아 기호를 쓰세요.") + tbl,
      ob.map(x => x[0]).join(", "),
      p("시침은 1시간에 30°, 1분에 0.5°씩 움직이고 분침은 1분에 6°씩 움직입니다. 12시를 0°로 하여 두 바늘의 각의 차를 구하고, 180°보다 크면 360°에서 뺀 작은 쪽의 각을 봅니다.") +
      p(times.map(([s, t]) => { const [h, m] = t.match(/\d+/g).map(Number); return `${s} ${t}: ${calc(h, m)}°`; }).join(", ") + "입니다.") +
      p(`90°보다 큰 것은 ${ob.map(x => x[0]).join(", ")}입니다.`));
  }

  // =====================================================================
  // 24쪽 (인쇄 29쪽)
  // =====================================================================
  const reflect = (q, a, b) => { // 점 q 를 직선 ab 에 대해 대칭
    const dx = b[0] - a[0], dy = b[1] - a[1], t = ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy);
    const f = [a[0] + dx * t, a[1] + dy * t];
    return [2 * f[0] - q[0], 2 * f[1] - q[1]];
  };
  const dsh = d => `<path d="${d}" stroke-width="0.8" stroke-dasharray="2 2.2"/>`;
  {
    const T0 = [477, 96], B = [477, 176], Rr = [503, 176];
    const body = S([sg(T0, B), sg(T0, Rr), sg(B, Rr)], 1.3) + RM(B, 90, 0, 5.5) + dsh("M476.5 96C462 110 463 160 476 177") + dsh("M478 96C496 104 510 142 503 177") + dsh("M478 179C486 183 497 183 503 179") +
      T(455, 138, "24cm", 9) + T(502, 131, "25cm", 9) + T(490, 187, "7cm", 9);
    add(24, "exploration", 4, G4, "직각삼각형 2개를 이어 붙인 이등변삼각형의 둘레의 차 구하기",
      p("오른쪽과 같은 삼각형 2개를 이어 붙여서 만들 수 있는 두 개의 이등변삼각형 중에서 예각삼각형의 세 변의 길이의 합과 둔각삼각형의 세 변의 길이의 합의 차는 몇 cm인지 구하세요.") + fig(440, 90, 524, 192, body, "세 변이 7cm, 24cm, 25cm인 직각삼각형", 2.4),
      "34cm",
      p("같은 직각삼각형 2개를 같은 길이의 변끼리 붙여서 이등변삼각형을 만듭니다.") +
      p("24cm인 변끼리 붙이면 세 변이 25cm, 25cm, 7 × 2 = 14(cm)인 이등변삼각형이 됩니다. 꼭짓점의 각이 직각삼각형의 작은 각 2개를 합친 것이므로 90°보다 작아 예각삼각형입니다. 세 변의 길이의 합은 25 + 25 + 14 = 64(cm)입니다.") +
      p("7cm인 변끼리 붙이면 세 변이 25cm, 25cm, 24 × 2 = 48(cm)인 이등변삼각형이 됩니다. 꼭짓점의 각이 90°보다 크므로 둔각삼각형입니다. 세 변의 길이의 합은 25 + 25 + 48 = 98(cm)입니다.") +
      p("따라서 두 길이의 합의 차는 98 − 64 = 34(cm)입니다."));
  }
  {
    const G = [450, 368], N = [430, 426], D = [472, 426], Rr = [517, 426], Bb = [515, 372], M = isect(G, D, N, Bb);
    const body = S([sg(G, N), sg(G, D), sg(N, Rr), sg(N, Bb), sg(D, Bb)], 1.2) + AM(G, N, D, "40°", { r: 13, font: 8.5 }) + AM(M, G, Bb, "", { r: 8 }) +
      V(G, 0, -8, "ㄱ") + V(N, -7, 4, "ㄴ") + V(D, 0, 8, "ㄷ") + V(Rr, 8, 0, "ㄹ") + V(Bb, 0, -8, "ㅂ") + V(M, 1, 10, "ㅁ");
    add(24, "example", "4-1", G4, "이등변삼각형의 각을 이등분하는 선분으로 생긴 각 구하기",
      p("삼각형 ㄱㄴㄷ은 이등변삼각형이고 각 ㄴㄱㄷ의 크기는 40°입니다. 각 ㄱㄴㄷ과 각 ㄱㄷㄹ의 크기를 각각 똑같이 둘로 나누는 선분 ㄴㅂ과 선분 ㄷㅂ을 그어 삼각형 ㅂㄴㄷ을 그렸을 때, 각 ㄱㅁㅂ의 크기를 구하세요.") + fig(418, 356, 532, 440, body, "이등변삼각형 ㄱㄴㄷ의 변 ㄴㄷ을 늘이고 각을 이등분하는 선분 ㄴㅂ, ㄷㅂ을 그은 그림", 2.4),
      "75°",
      p("풀이 기준: 각 ㄴㄱㄷ이 꼭지각이므로 변 ㄱㄴ과 변 ㄱㄷ의 길이가 같은 이등변삼각형으로 봅니다.") +
      p("각 ㄱㄴㄷ = 각 ㄱㄷㄴ = (180° − 40°) ÷ 2 = 70°입니다.") +
      p("선분 ㄴㅂ이 각 ㄱㄴㄷ을 똑같이 둘로 나누므로 각 ㅁㄴㄷ = 70° ÷ 2 = 35°입니다.") +
      p("삼각형 ㅁㄴㄷ에서 각 ㄴㅁㄷ = 180° − 35° − 70° = 75°이고, 각 ㄱㅁㅂ은 각 ㄴㅁㄷ과 맞꼭지각이므로 75°입니다."));
  }
  {
    const top = [[393, 482], [421, 482], [450, 482], [480, 482], [509, 482]], bot = [[404, 527], [435, 527], [464, 527], [494, 527]];
    const zig = [top[0], bot[0], top[1], bot[1], top[2], bot[2], top[3], bot[3], top[4]];
    const body = S([sg(top[0], top[4]), sg(bot[0], bot[3])], 1.3) + PL(zig, 1.3) + dots([[520, 510], [524, 510], [528, 510]], 0.9) +
      dsh("M393 482C384 492 382 515 403 528") + dsh("M394 480C402 474 414 474 421 481") + T(407, 477, "6cm", 9) + T(373, 506, "10cm", 9);
    add(24, "example", "4-2", G4, "이등변삼각형 10개를 이어 붙인 도형의 둘레 구하기",
      p("오른쪽 그림과 같이 이등변삼각형 10개를 겹치지 않게 이어 붙였을 때의 둘레의 길이는 몇 cm인지 구하세요.") + fig(366, 468, 534, 536, body, "밑변이 6cm이고 다른 두 변이 10cm인 이등변삼각형을 위아래로 번갈아 이어 붙인 그림", 2.3),
      "80cm",
      p("풀이 기준: 이등변삼각형은 한 변이 6cm이고 나머지 두 변이 각각 10cm인 삼각형으로 봅니다.") +
      p("위로 향한 삼각형과 아래로 향한 삼각형을 번갈아 붙이면 비스듬한 변은 이웃한 삼각형과 맞닿아 안쪽으로 들어가므로, 양 끝의 비스듬한 변 2개와 위쪽·아래쪽의 6cm 변만 둘레가 됩니다.") +
      p("아래로 향한 삼각형 5개의 윗변 6cm가 위쪽에 놓이므로 6 × 5 = 30(cm), 위로 향한 삼각형 5개의 아랫변 6cm가 아래쪽에 놓이므로 6 × 5 = 30(cm)이고, 양 끝의 비스듬한 변은 10 × 2 = 20(cm)입니다.") + p("따라서 둘레는 30 + 30 + 20 = 80(cm)입니다."));
  }
  {
    const l = 38, c19 = Math.cos(19 * Math.PI / 180), s19 = Math.sin(19 * Math.PI / 180), c57 = Math.cos(57 * Math.PI / 180), s57 = Math.sin(57 * Math.PI / 180), c95 = Math.cos(95 * Math.PI / 180), s95 = Math.sin(95 * Math.PI / 180);
    const G = [366, 631], N = [G[0] + l * c19, G[1] - l * s19], Bb = [N[0] + l * c19, G[1]], D = [Bb[0] + l * c57, Bb[1] - l * s57], S5 = [D[0] + l * c57, G[1]], Rr = [S5[0] + l * c95, S5[1] - l * s95];
    const M = [G[0] + 152 * c19, G[1] - 152 * s19], O = [518, 631];
    const body = S([sg(G, M), sg(G, O), sg(N, Bb), sg(Bb, D), sg(D, S5), sg(S5, Rr)], 1.2) +
      mark(G, N, 2) + mark(N, Bb, 2) + mark(Bb, D, 2) + mark(D, S5, 2) + mark(S5, Rr, 2) +
      AM(S5, Rr, O, "95°", { r: 12, font: 8.5 }) + AM(G, M, O, "", { r: 14 }) +
      V(G, -7, 2, "ㄱ") + V(N, -3, -8, "ㄴ") + V(D, -6, -7, "ㄷ") + V(Rr, -8, -4, "ㄹ") + V(M, 8, -2, "ㅁ") + V(Bb, 0, 9, "ㅂ") + V(S5, 0, 9, "ㅅ") + V(O, 8, 1, "ㅇ");
    add(24, "example", "4-3", G4, "길이가 같은 선분들이 이어진 그림에서 각의 크기 구하기",
      p("오른쪽 그림에서 선분 ㄱㄴ, 선분 ㄴㅂ, 선분 ㄷㅂ, 선분 ㄷㅅ, 선분 ㄹㅅ의 길이는 같습니다. 각 ㄹㅅㅇ의 크기가 95°일 때, 각 ㅁㄱㅇ의 크기를 구하세요.") + fig(356, 576, 530, 642, body, "점 ㄱ에서 나온 두 반직선 사이에 같은 길이의 선분들이 이어진 그림", 2.4),
      "19°",
      p("각 ㅁㄱㅇ의 크기를 □라고 합니다.") +
      p("삼각형 ㄱㄴㅂ에서 선분 ㄴㄱ과 선분 ㄴㅂ의 길이가 같으므로 각 ㄴㅂㄱ = □, 각 ㅂㄴㄷ = □ + □ = □ × 2입니다.") +
      p("삼각형 ㄴㅂㄷ에서 선분 ㅂㄴ과 선분 ㅂㄷ의 길이가 같으므로 각 ㅂㄷㄴ = □ × 2이고 각 ㄷㅂㅅ = □ + □ × 2 = □ × 3입니다.") +
      p("삼각형 ㄷㅂㅅ에서 선분 ㄷㅂ과 선분 ㄷㅅ의 길이가 같으므로 각 ㄷㅅㅂ = □ × 3이고, 각 ㅅㄷㄹ = □ + □ × 3 = □ × 4입니다.") +
      p("삼각형 ㄹㄷㅅ에서 선분 ㅅㄷ과 선분 ㅅㄹ의 길이가 같으므로 각 ㅅㄹㄷ = □ × 4이고, 각 ㄹㅅㅇ = □ + □ × 4 = □ × 5입니다.") +
      p("□ × 5 = 95°이므로 □ = 19°입니다."));
  }
  {
    const Nn = [445, 711], D = [522, 711], G = [483, 683], Rh = [473.5, 711], Bb = reflect(Nn, G, Rh), M = isect(G, Bb, Nn, D);
    const pre = PG([[319, 710], [357, 685], [394, 710]], 1.2, "#c9c9c9") + V([319, 710], -7, 3, "ㄴ") + V([357, 685], 2, -8, "ㄱ") + V([394, 710], 8, 2, "ㄷ") + `<path d="M417 698.5h6v-3.5l8 6-8 6v-3.5h-6z" fill="#111" stroke="none"/>`;
    const body = pre + PG([G, Rh, Bb], 0, "#c9c9c9") + PG([G, Rh, D], 0, "#c9c9c9") + DS([sg(Nn, G), sg(Nn, Rh)]) + S([sg(Rh, D), sg(G, Bb), sg(G, Rh), sg(G, D), sg(Rh, Bb)], 1.2) + AM(G, Bb, D, "40°", { r: 14, font: 8.5, labelAt: [504, 686] }) +
      V(Nn, -7, 3, "ㄴ") + V(G, 2, -8, "ㄱ") + V(D, 8, 2, "ㄷ") + V(Rh, -2, 8, "ㄹ") + V(M, 5, 8, "ㅁ") + V(Bb, 6, 7, "ㅂ");
    add(24, "example", "4-4", G4, "이등변삼각형을 접었을 때 각의 크기 구하기",
      p("이등변삼각형 ㄱㄴㄷ을 그림과 같이 선분 ㄱㄹ과 선분 ㄹㅂ의 길이가 같아지도록 접었을 때, 각 ㄱㄹㅂ의 크기를 구하세요.") + fig(308, 676, 534, 736, body, "이등변삼각형 ㄱㄴㄷ의 변 ㄴㄷ 위의 점 ㄹ을 지나는 선분 ㄱㄹ을 접는 선으로 접은 그림", 2.4),
      "110°",
      p("풀이 기준: 변 ㄱㄴ과 변 ㄱㄷ의 길이가 같은 이등변삼각형으로 봅니다. 접은 선은 선분 ㄱㄹ이고, 점 ㄴ이 점 ㅂ에 겹칩니다.") +
      p("각 ㄱㄴㄷ = 각 ㄱㄷㄴ = ○라고 합니다. 접으면 겹치는 각은 같으므로 각 ㄴㄱㄹ = 각 ㅂㄱㄹ이고, 각 ㄱㅂㄹ = 각 ㄱㄴㄹ = ○입니다.") +
      p("삼각형 ㄱㄹㅂ에서 선분 ㄱㄹ과 선분 ㄹㅂ의 길이가 같으므로 각 ㄹㄱㅂ = 각 ㄹㅂㄱ = ○입니다. 그러므로 각 ㄴㄱㄹ = 각 ㅂㄱㄹ = ○입니다.") +
      p("각 ㄴㄱㄷ = ○ + ○ + 40° = ○ × 2 + 40°이고, 삼각형 ㄱㄴㄷ에서 각 ㄴㄱㄷ = 180° − ○ × 2입니다. 따라서 ○ × 2 + 40° = 180° − ○ × 2, ○ × 4 = 140°, ○ = 35°입니다.") +
      p("삼각형 ㄱㄹㅂ에서 각 ㄱㄹㅂ = 180° − 35° − 35° = 110°입니다."));
  }

  // =====================================================================
  // 25쪽 (인쇄 30쪽)
  // =====================================================================
  const GM = "Mission 이등변삼각형";
  {
    const A = [254, 121], B = [254, 190], C = [286, 190];
    const body = S([sg(A, B), sg(A, C), sg(B, C)], 1.4) + RM(B, 90, 0, 5.5) + dsh("M253 121C238 140 238 172 253 190") + T(240, 156, "8cm", 9);
    add(25, "mission", 1, GM, "반으로 접어 포갠 직각삼각형으로 처음 이등변삼각형의 둘레 구하기",
      p("이등변삼각형 모양의 종이를 반으로 접어 완전히 포갰더니 세 변의 길이의 합이 24cm인 오른쪽 그림과 같은 직각삼각형이 되었습니다. 처음 이등변삼각형의 세 변의 길이의 합은 몇 cm인가요? (단, 처음 이등변삼각형은 예각삼각형입니다.)") + fig(228, 114, 296, 198, body, "한 변이 8cm인 직각삼각형", 2.4),
      "32cm",
      p("직각삼각형의 8cm가 아닌 직각을 낀 변을 □cm, 가장 긴 변을 △cm라고 하면 □ + 8 + △ = 24이므로 □ + △ = 16(cm)입니다.") +
      p("직각삼각형의 세 변의 길이를 정수로 생각하면 8cm인 변이 직각을 낀 변일 때 6cm, 8cm, 10cm가 되고(6 + 8 + 10 = 24) 이것이 세 변의 길이의 합이 24cm인 직각삼각형입니다.") +
      p("이 직각삼각형을 두 개 붙여 이등변삼각형을 만드는 방법은 두 가지입니다. 8cm인 변끼리 붙이면 세 변이 10cm, 10cm, 12cm인 예각삼각형이 되고, 6cm인 변끼리 붙이면 10cm, 10cm, 16cm인 둔각삼각형이 됩니다.") +
      p("처음 이등변삼각형은 예각삼각형이므로 세 변의 길이의 합은 10 + 10 + 12 = 32(cm)입니다."));
  }
  {
    const cx = 187.7, cy = 374.5, r = 34.7, pts = [];
    for (let k = 0; k < 10; k++) pts.push([cx + r * Math.cos(k * Math.PI / 5), cy - r * Math.sin(k * Math.PI / 5)]);
    const body = `<circle cx="${cx}" cy="${cy}" r="${r}" stroke-width="1.2"/>` + dots(pts, 1.7);
    add(25, "mission", 2, GM, "원 위의 10개의 점으로 만들 수 있는 이등변삼각형의 종류 구하기",
      p("다음 그림과 같이 원 위에 일정한 간격으로 10개의 점을 찍었습니다. 3개의 점을 이어 그릴 수 있는 이등변삼각형은 모두 몇 가지인가요? (단, 뒤집거나 돌려서 같은 모양은 한 가지로 생각합니다.)") + fig(148, 336, 228, 414, body, "원 위에 일정한 간격으로 찍은 10개의 점", 2.4),
      "4가지",
      p("원 위의 점이 10개이므로 이웃한 두 점 사이의 간격은 36°입니다. 꼭지각이 되는 점에서 같은 간격만큼 떨어진 두 점을 이으면 이등변삼각형이 됩니다.") +
      p("꼭지각의 점에서 양쪽으로 1칸씩 떨어진 점을 잇는 경우, 2칸씩, 3칸씩, 4칸씩 떨어진 점을 잇는 경우가 있습니다. 5칸씩이면 두 점이 같은 점이 되므로 안 됩니다.") +
      p("서로 다른 모양은 1칸, 2칸, 3칸, 4칸으로 모두 4가지입니다. 10개의 점은 일정한 간격이므로 정삼각형은 만들 수 없습니다."));
  }
  {
    const l = 52.7, c20 = Math.cos(20 * Math.PI / 180), s20 = Math.sin(20 * Math.PI / 180), N = [108, 541];
    const Rh = [N[0] + l * c20, N[1] - l * s20], M = [N[0] + 2 * l * c20, 541], G = [M[0] + l * 0.5, 541 - l * 0.866], D = [M[0] + l, 541];
    const body = S([sg(N, G), sg(N, D), sg(Rh, M), sg(M, G), sg(G, D)], 1.4) + AM(N, G, D, "20°", { r: 22, font: 8.5 }) + AM(G, M, D, "", { r: 11 }) +
      V(N, -7, 2, "ㄴ") + V(G, 1, -8, "ㄱ") + V(D, 8, 3, "ㄷ") + V(Rh, -6, -6, "ㄹ") + V(M, 0, 9, "ㅁ");
    add(25, "mission", 3, GM, "같은 길이의 선분이 이어진 삼각형에서 각의 크기 구하기",
      p("다음 삼각형 ㄱㄴㄷ에서 선분 ㄴㄹ, 선분 ㄹㅁ, 선분 ㅁㄱ, 선분 ㄱㄷ의 길이가 모두 같을 때, 각 ㄷㄱㅁ의 크기를 구하세요.") + fig(98, 486, 272, 556, body, "각 ㄴ이 20°인 삼각형 ㄱㄴㄷ 안에 같은 길이의 선분 ㄴㄹ, ㄹㅁ, ㅁㄱ과 ㄱㄷ이 이어진 그림", 2.3),
      "60°",
      p("삼각형 ㄹㄴㅁ에서 선분 ㄹㄴ과 선분 ㄹㅁ의 길이가 같으므로 각 ㄹㅁㄴ = 각 ㄹㄴㅁ = 20°이고, 각 ㄱㄹㅁ = 20° + 20° = 40°입니다.") +
      p("삼각형 ㅁㄹㄱ에서 선분 ㅁㄹ과 선분 ㅁㄱ의 길이가 같으므로 각 ㅁㄱㄹ = 각 ㅁㄹㄱ = 40°이고, 각 ㄱㅁㄷ = 20° + 40° = 60°입니다.") +
      p("삼각형 ㄱㅁㄷ에서 선분 ㄱㅁ과 선분 ㄱㄷ의 길이가 같으므로 각 ㄱㄷㅁ = 각 ㄱㅁㄷ = 60°이고, 각 ㄷㄱㅁ = 180° − 60° − 60° = 60°입니다."));
  }
  {
    const G = [148, 656], N = [148, 743], D = [223, 743], M = [207, 670], Bb = onX(G, M, 185), Rh = onY(M, D, 710);
    const body = S([sg(G, M), sg(M, D), sg(G, N), sg(N, D), sg(N, Bb), sg(N, Rh)], 1.4) + RM(N, 90, 0, 5) + mark(G, N, 1) + mark(N, Bb, 1) + mark(N, D, 2) + mark(N, Rh, 2) +
      AM(Bb, N, M, "102°", { r: 9, font: 8.5 }) + AM(Rh, N, D, "76°", { r: 10, font: 8.5 }) + AM(M, Bb, Rh, "", { r: 8 }) +
      `<circle cx="203" cy="700" r="5.6" fill="#fff" stroke-width="0.8"/>` + T(203, 700, "㉮", 8) + `<path d="M203 694.4L204.6 678" stroke-width="0.8"/>` +
      V(G, -6, -3, "ㄱ") + V(N, -7, 7, "ㄴ") + V(D, 7, 6, "ㄷ") + V(M, 8, -3, "ㅁ") + V(Bb, -2, -8, "ㅂ") + V(Rh, 8, -1, "ㄹ");
    add(25, "mission", 4, GM, "사각형 안에서 길이가 같은 변을 이용해 각 ㉮의 크기 구하기",
      p("다음 그림에서 각 ㄱㄴㄷ은 직각이고, 변 ㄱㄴ과 변 ㄴㅂ의 길이가 같고, 변 ㄴㄷ과 변 ㄴㄹ의 길이가 같을 때, 각 ㉮의 크기는 몇 도인가요?") + fig(136, 648, 238, 756, body, "직각 ㄴ이 있는 사각형 ㄱㄴㄷㅁ 안에 선분 ㄴㅂ과 ㄴㄹ을 그은 그림", 2.3),
      "116°",
      p("삼각형 ㄴㄷㄹ에서 선분 ㄴㄷ과 선분 ㄴㄹ의 길이가 같으므로 각 ㄴㄷㄹ = 각 ㄴㄹㄷ = 76°이고 각 ㄹㄴㄷ = 180° − 76° × 2 = 28°입니다.") +
      p("각 ㄱㄴㄹ = 90° − 28° = 62°입니다. 삼각형 ㄴㄱㅂ에서 각 ㄴㅂㄱ = 180° − 102° = 78°이고 선분 ㄴㄱ과 선분 ㄴㅂ의 길이가 같으므로 각 ㄴㄱㅂ = 78°, 각 ㄱㄴㅂ = 180° − 78° × 2 = 24°입니다.") +
      p("각 ㅂㄴㄹ = 62° − 24° = 38°입니다. 사각형 ㄴㅂㅁㄹ에서 각 ㄴㄹㅁ = 180° − 76° = 104°이므로 각 ㉮ = 360° − 38° − 102° − 104° = 116°입니다."));
  }
  {
    const N = [367, 222], D = [468, 222], G = [404, 157], Rh = [417, 208];
    const body = S([sg(N, G), sg(G, D), sg(N, D), sg(G, Rh), sg(N, Rh), sg(Rh, D)], 1.4) +
      AM(N, Rh, D, "15°", { r: 22, font: 8.5, labelAt: [388, 230], leader: true }) + AM(D, N, Rh, "15°", { r: 22, font: 8.5, labelAt: [448, 230], leader: true }) + AM(Rh, G, D, "120°", { r: 8, font: 8.5, labelAt: [432, 195], leader: true }) + AM(D, Rh, G, "30°", { r: 16, font: 8.5, labelAt: [470, 206], leader: true }) + AM(N, G, Rh, "", { r: 14 }) +
      V(G, -2, -7, "ㄱ") + V(N, -7, 3, "ㄴ") + V(D, 8, 3, "ㄷ") + V(Rh, -9, 2, "ㄹ");
    add(25, "mission", 5, GM, "삼각형 안의 점을 이은 그림에서 각 ㄱㄴㄹ의 크기 구하기",
      p("다음 그림과 같은 삼각형 ㄱㄴㄷ에서 각 ㄱㄴㄹ의 크기를 구하세요.") + fig(356, 148, 488, 238, body, "삼각형 ㄱㄴㄷ 안의 점 ㄹ을 세 꼭짓점과 이은 그림", 2.3),
      "45°",
      p("삼각형 ㄴㄹㄷ에서 각 ㄹㄴㄷ = 각 ㄹㄷㄴ = 15°이므로 선분 ㄹㄴ과 선분 ㄹㄷ의 길이가 같고, 각 ㄴㄹㄷ = 180° − 15° × 2 = 150°입니다.") +
      p("삼각형 ㄱㄹㄷ에서 각 ㄱㄹㄷ = 120°, 각 ㄱㄷㄹ = 30°이므로 각 ㄹㄱㄷ = 180° − 120° − 30° = 30°입니다. 두 각이 같으므로 선분 ㄹㄱ과 선분 ㄹㄷ의 길이가 같습니다.") +
      p("따라서 선분 ㄹㄱ과 선분 ㄹㄴ의 길이가 같고, 각 ㄱㄹㄴ = 360° − 120° − 150° = 90°입니다.") +
      p("삼각형 ㄹㄴㄱ은 직각이등변삼각형이므로 각 ㄱㄴㄹ = (180° − 90°) ÷ 2 = 45°입니다."));
  }
  {
    const Nn = [337, 381], D = [493, 381], L0 = 156, ang = 20 * Math.PI / 180;
    const G = [Nn[0] + L0 * Math.cos(ang), Nn[1] - L0 * Math.sin(ang)], Rh = lerp(Nn, G, 0.7), Mm = [D[0] - Math.hypot(G[0] - D[0], G[1] - D[1]), 381];
    const body = PG([Nn, Rh, Mm], 0, "#e6e6e6") + PG([Mm, Rh, D], 0, "#c9c9c9") + DS([sg(Rh, G), sg(G, D)]) + S([sg(Nn, Rh), sg(Rh, Mm), sg(Rh, D), sg(Nn, D)], 1.4) +
      AM(Rh, Nn, Mm, "", { r: 8 }) + AM(Mm, Rh, D, "", { r: 8 }) + AM(D, G, Rh, "40°", { r: 14, font: 8.5, labelAt: [480, 366], leader: false }) + AM(D, Rh, Mm, "", { r: 18 }) +
      V(Nn, -7, 3, "ㄴ") + V(G, 2, -8, "ㄱ") + V(D, 8, 3, "ㄷ") + V(Rh, 1, -8, "ㄹ") + V(Mm, 0, 9, "ㅁ");
    add(25, "mission", 6, GM, "이등변삼각형을 접었을 때 두 각의 크기의 합 구하기",
      p("이등변삼각형 ㄱㄴㄷ을 다음 그림과 같이 접었습니다. 각 ㄷㅁㄹ과 각 ㄴㄹㅁ의 크기의 합을 구하세요.") + fig(326, 322, 508, 390, body, "이등변삼각형 ㄱㄴㄷ의 꼭짓점 ㄱ이 변 ㄴㄷ 위의 점 ㅁ에 오도록 선분 ㄹㄷ을 접는 선으로 접은 그림", 2.3),
      "140°",
      p("풀이 기준: 변 ㄴㄱ과 변 ㄴㄷ의 길이가 같은 이등변삼각형으로 봅니다. 접은 선은 선분 ㄹㄷ이고, 점 ㄱ이 점 ㅁ에 겹칩니다.") +
      p("각 ㄴㄱㄷ = 각 ㄴㄷㄱ = □라고 합니다. 접으면 겹치는 각은 같으므로 각 ㄱㄷㄹ = 각 ㅁㄷㄹ = 40°, 각 ㄷㅁㄹ = 각 ㄷㄱㄹ = □입니다.") +
      p("삼각형 ㄹㄷㄱ에서 각 ㄱㄹㄷ = 180° − 40° − □ = 140° − □이므로 각 ㅁㄹㄷ도 140° − □이고, 각 ㄴㄹㅁ = 180° − (140° − □) × 2 = □ × 2 − 100°입니다.") +
      p("삼각형 ㄴㄹㅁ에서 각 ㄴ = 180° − □ × 2, 각 ㄴㅁㄹ = 180° − □이므로 (180° − □ × 2) + (□ × 2 − 100°) + (180° − □) = 180°, 260° − □ = 180°, □ = 80°입니다.") +
      p("따라서 각 ㄷㅁㄹ + 각 ㄴㄹㅁ = 80° + (80° × 2 − 100°) = 80° + 60° = 140°입니다."));
  }
  {
    const top = [[390, 498], [430, 498], [470, 498]], bot = [[371, 553], [411, 553], [451, 553], [488, 553]];
    const zig = [bot[0], top[0], bot[1], top[1], bot[2], top[2], bot[3]];
    const body = S([sg(top[0], top[2]), sg(bot[0], bot[3])], 1.4) + PL(zig, 1.4) + dots([[500, 527], [505, 527], [510, 527]], 0.9) +
      `<ellipse cx="392" cy="527" rx="21" ry="29" stroke-width="0.8" stroke-dasharray="1.6 2.4"/>` + T(357, 524, "12cm", 9) + T(416, 524, "12cm", 9) + T(393, 566, "8cm", 9);
    add(25, "mission", 7, GM, "이등변삼각형을 이어 그린 도형의 둘레로 삼각형의 개수 구하기",
      p("다음 그림과 같이 크기와 모양이 같은 이등변삼각형을 겹치지 않게 이어서 그렸을 때, 전체 도형의 둘레가 88cm가 되려면 이등변삼각형 몇 개를 이어서 그려야 하나요?") + fig(350, 490, 520, 572, body, "한 변이 8cm이고 나머지 두 변이 12cm인 이등변삼각형을 위아래로 번갈아 이어 붙인 그림", 2.3),
      "8개",
      p("이등변삼각형을 번갈아 붙이면 이웃한 삼각형이 맞닿는 12cm 변은 둘레에서 빠지고, 양 끝의 12cm 변 2개와 위쪽·아래쪽의 8cm 변만 둘레가 됩니다.") +
      p("삼각형이 □개이면 8cm인 변이 □개 놓이므로 둘레는 12 × 2 + 8 × □ = 24 + 8 × □(cm)입니다.") +
      p("24 + 8 × □ = 88이므로 8 × □ = 64, □ = 8(개)입니다."));
  }
  {
    const xu = 24.2, yu = 32.4, pts = [[0, 0], [2, 0], [4, 0], [1, 1], [3, 1], [0, 2], [2, 2], [4, 2]].map(([x, y]) => [432 + xu * 0.98 * x, 606 + yu * 0.9 * y]);
    add(25, "mission", 8, GM, "8개의 점을 이어 만들 수 있는 이등변삼각형의 개수 구하기",
      p("오른쪽 그림과 같이 8개의 점이 일정한 간격으로 놓여 있습니다. 이 점들을 선분으로 연결하여 만들 수 있는 이등변삼각형은 모두 몇 개인가요? (단, 다른 점을 연결해서 만든 삼각형은 다른 삼각형으로 생각합니다.)") + fig(420, 598, 540, 680, dots([[432, 607], [480, 606], [527, 605], [456, 637], [503, 637], [431, 672], [478, 672], [525, 671]], 2), "세 줄로 3개, 2개, 3개씩 놓인 8개의 점", 2.0),
      "22개",
      p("이웃한 점 사이의 거리가 모두 같으므로 이웃한 세 점을 이으면 정삼각형이 됩니다. 정삼각형도 두 변의 길이가 같으므로 이등변삼각형입니다.") +
      p("① 이웃한 세 점을 이은 작은 정삼각형: 6개") +
      p("② 한 점에서 이웃한 두 점으로 이은 같은 길이의 두 변과, 그 두 점을 이은 긴 변으로 된 둔각 이등변삼각형: 12개") +
      p("③ 작은 정삼각형보다 크고 기울어진 정삼각형(가운데 줄의 점 하나와 왼쪽 또는 오른쪽 끝 점 2개를 이은 것): 2개") +
      p("④ 한 변이 작은 정삼각형의 변의 2배인 큰 정삼각형: 2개") +
      p("따라서 이등변삼각형은 모두 6 + 12 + 2 + 2 = 22(개)입니다."));
  }

  // =====================================================================
  // 26쪽 (인쇄 31쪽)
  // =====================================================================
  {
    const O = [437, 185], r = 73.5, pt = a => [O[0] + r * Math.cos(a * Math.PI / 180), O[1] - r * Math.sin(a * Math.PI / 180)];
    const G = pt(90), Nn = pt(0), Rh = pt(60), D = [437, 142];
    const arc = `A${r} ${r} 0 0 1`;
    const body = `<path d="M${G[0]} ${G[1]}L${D[0]} ${D[1]}L${n1(Rh[0])} ${n1(Rh[1])}A${r} ${r} 0 0 0 ${G[0]} ${G[1]}Z" fill="#e3e3e3" stroke="none"/>` +
      `<path d="M${D[0]} ${D[1]}L${n1(Rh[0])} ${n1(Rh[1])}L${Nn[0]} ${Nn[1]}Z" fill="#bdbdbd" stroke="none"/>` +
      `<path d="M${n1(Rh[0])} ${n1(Rh[1])}A${r} ${r} 0 0 1 ${Nn[0]} ${Nn[1]}L${n1(Rh[0])} ${n1(Rh[1])}Z" fill="#e3e3e3" stroke="none"/>` +
      `<path d="M${G[0]} ${G[1]}A${r} ${r} 0 0 1 ${Nn[0]} ${Nn[1]}" stroke-width="1.3"/>` + S([sg(G, D), sg(D, Rh), sg(D, Nn), sg(Rh, Nn)], 1.3) + DS([sg(D, O), sg(O, Nn)]) + RM(O, 90, 0, 5.5) +
      AM(D, Rh, Nn, "", { r: 9 }) + V(G, -7, -3, "ㄱ") + V(D, -9, 0, "ㄷ") + V(Rh, 6, -7, "ㄹ") + V(Nn, 8, 5, "ㄴ") + V(O, -7, 7, "ㅇ");
    add(26, "exploration", 5, G5, "접은 종이에서 각의 크기 구하기",
      p("오른쪽 그림과 같이 점 ㅇ을 원의 중심으로 하는 원의 일부분 모양의 종이를 접었을 때, 원의 중심 ㅇ은 원 위의 점 ㄹ과 겹쳐집니다. 이때 각 ㄹㄷㄴ의 크기를 구하세요.") + fig(426, 104, 528, 196, body, "중심이 ㅇ인 사분원 모양 종이를 선분 ㄷㄴ을 접는 선으로 접어 점 ㅇ이 원 위의 점 ㄹ에 겹친 그림", 2.4),
      "60°",
      p("접으면 점 ㅇ이 점 ㄹ에 겹치므로 선분 ㄴㅇ과 선분 ㄴㄹ의 길이가 같습니다. 선분 ㅇㄹ도 원의 반지름이므로 선분 ㅇㄴ, 선분 ㅇㄹ, 선분 ㄴㄹ의 길이가 모두 같아 삼각형 ㅇㄴㄹ은 정삼각형입니다.") +
      p("따라서 각 ㅇㄴㄹ = 60°이고, 선분 ㄴㄷ이 이 각을 똑같이 둘로 나누므로 각 ㅇㄴㄷ = 30°입니다.") +
      p("삼각형 ㅇㄷㄴ에서 각 ㄷㅇㄴ = 90°이므로 각 ㅇㄷㄴ = 180° − 90° − 30° = 60°이고, 접으면 겹치는 각은 같으므로 각 ㄹㄷㄴ = 각 ㅇㄷㄴ = 60°입니다."));
  }
  {
    const u = 10.6, h = 9.18, q = (x, rw) => [430 + u * x, 296 + h * rw];
    const A = q(0, 0), B = q(3, 0), C = q(7, 0), D = q(-1.5, 3), E = q(1.5, 3), F = q(4.5, 3), G = q(5, 4), H = q(4, 4), I = q(9, 4), J = q(1.5, 9), K = q(6.5, 9);
    const body = S([sg(A, C), sg(A, D), sg(A, E), sg(D, F), sg(B, E), sg(B, G), sg(C, G), sg(C, I), sg(H, I), sg(D, J), sg(J, F), sg(J, K), sg(H, K), sg(I, K)], 1.4);
    add(26, "example", "5-1", G5, "정삼각형 9개를 붙여 만든 도형의 둘레 구하기",
      p("오른쪽 그림은 정삼각형 9개를 붙여 만든 도형입니다. 가장 작은 정삼각형의 한 변의 길이가 1cm일 때, 이 도형의 둘레의 길이를 구하세요.") + fig(408, 290, 532, 382, body, "크기가 다른 정삼각형 9개를 붙여 만든 도형", 2.3),
      "30cm",
      p("가장 작은 정삼각형(한 변 1cm)을 기준으로 이웃한 정삼각형들의 한 변을 차례로 구합니다. 왼쪽 위의 정삼각형 3개는 한 변이 3cm입니다.") +
      p("위쪽 가운데 큰 정삼각형의 한 변은 3 + 1 = 4cm이고 오른쪽 위의 정삼각형도 4cm입니다. 왼쪽 아래의 큰 정삼각형의 한 변은 3 + 3 = 6cm입니다.") +
      p("아래쪽 두 정삼각형은 한 변이 6 − 1 = 5cm, 1 + 4 = 5cm입니다.") +
      p("둘레는 위쪽 3 + 4 = 7(cm), 오른쪽 위 4cm, 오른쪽 아래 5cm, 아래쪽 5cm, 왼쪽 아래 6cm, 왼쪽 위 3cm를 모두 더해 7 + 4 + 5 + 5 + 6 + 3 = 30(cm)입니다."));
  }
  {
    const Nn = [403, 502], G = [424, 468.5], D = [481, 502], Rh = [522, 438], M = isect(G, D, Nn, Rh);
    const body = S([sg(Nn, G), sg(G, D), sg(Nn, Rh), sg(Rh, D), sg(Nn, D)], 1.4) + RM(G, Nn, D, 5.5) + RM(D, Rh, G, 5.5) + DS([sg(G, [433, 468.5]), sg([437, 472], M)]) +
      AM(M, Rh, D, "60°", { r: 10, font: 8.5 }) + AM(D, M, Nn, "30°", { r: 20, font: 8.5 }) + T(441, 466, "6cm", 9) +
      V(G, -3, -7, "ㄱ") + V(Nn, -7, 5, "ㄴ") + V(D, 6, 7, "ㄷ") + V(Rh, 6, -3, "ㄹ") + V(M, 2, 9, "ㅁ");
    add(26, "example", "5-2", G5, "직각삼각형의 각을 이용해 변의 길이 구하기",
      p("오른쪽 그림에서 변 ㄹㅁ의 길이를 구하세요.") + fig(394, 428, 534, 514, body, "각 ㄱ과 각 ㄷ이 직각인 두 삼각형이 선분 ㄱㅁㄷ과 ㄴㅁㄹ로 겹친 그림", 2.3),
      "24cm",
      p("풀이 기준: 6cm는 선분 ㄱㅁ의 길이로 봅니다.") +
      p("삼각형 ㄱㄴㅁ에서 각 ㄴㄱㅁ = 90°, 각 ㄱㅁㄴ = 각 ㄹㅁㄷ(맞꼭지각) = 60°이므로 각 ㄱㄴㅁ = 30°이고, 선분 ㄴㅁ = 선분 ㄱㅁ × 2 = 12(cm)입니다.") +
      p("삼각형 ㅁㄴㄷ에서 각 ㅁㄴㄷ = 30°, 각 ㅁㄷㄴ = 30°이므로 선분 ㅁㄴ과 선분 ㅁㄷ의 길이가 같아 선분 ㅁㄷ = 12cm입니다.") +
      p("삼각형 ㅁㄷㄹ에서 각 ㄹㄷㅁ = 90°, 각 ㄷㅁㄹ = 60°이므로 각 ㄷㄹㅁ = 30°이고, 선분 ㄹㅁ = 선분 ㅁㄷ × 2 = 24(cm)입니다."));
  }
  {
    const f1 = (() => {
      const A = [168, 574], B = [136, 629], C = [168, 629];
      const body = S([sg(A, B), sg(A, C), sg(B, C)], 1.5) + RM(C, 90, 180, 5.5) + dsh("M167 574C158 576 152 580 150 588") + dsh("M137 604C135 612 135 620 137 627") + dsh("M137 631C141 634 146 635 150 635") + dsh("M160 635C163 634 165 633 168 631") + T(147, 598, "6cm", 9) + T(152, 647, "3cm", 9);
      return `<p style="text-align:center">(1)</p>` + fig(124, 566, 180, 656, body, "한 변이 6cm이고 가장 짧은 변이 3cm인 직각삼각형", 2.4);
    })();
    const f2 = (() => {
      const A = [371, 574], B = [338, 629], C = [371, 629];
      const body = S([sg(A, B), sg(A, C), sg(B, C)], 1.5) + RM(C, 90, 180, 5.5) + AM(B, A, C, "60°", { r: 12, font: 8.5 }) + dsh("M370 574C361 576 356 580 353 588") + dsh("M339 604C337 612 337 620 339 627") + dsh("M340 631C344 634 349 635 353 635") + dsh("M363 635C366 634 368 633 371 631") + T(349, 598, "10cm", 9) + T(354, 647, "5cm", 9);
      return `<p style="text-align:center">(2)</p>` + fig(326, 566, 384, 656, body, "한 변이 10cm이고 가장 짧은 변이 5cm이며 한 각이 60°인 직각삼각형", 2.4);
    })();
    add(26, "example", "5-3", G5, "정삼각형을 반으로 나눈 도형임을 설명하기",
      p("다음 각 도형이 정삼각형을 반으로 나눈 도형임을 설명하세요.") + f1 + f2,
      "풀이 참조",
      p("(1) 같은 직각삼각형 2개를 3cm인 변이 서로 닿게 붙이면 한 변이 3 + 3 = 6(cm)이고 나머지 두 변이 각각 6cm인 삼각형이 되어 세 변의 길이가 모두 같으므로 정삼각형입니다. 따라서 (1)은 정삼각형을 반으로 나눈 도형입니다.") +
      p("(2) 이 직각삼각형의 나머지 한 각은 180° − 90° − 60° = 30°입니다. 같은 직각삼각형 2개를 5cm인 변이 서로 닿게 붙이면 세 각이 60°, 30° + 30° = 60°, 60°로 모두 같고, 한 변이 5 + 5 = 10(cm)인 삼각형이 됩니다. 세 각이 모두 60°인 삼각형은 정삼각형이므로 (2)는 정삼각형을 반으로 나눈 도형입니다."));
  }
  {
    const s = 68, c47 = Math.cos(47.5 * Math.PI / 180), s47 = Math.sin(47.5 * Math.PI / 180), c12 = Math.cos(12.5 * Math.PI / 180), s12 = Math.sin(12.5 * Math.PI / 180);
    const D = [477, 759], Nn = [409, 762], Rh = [D[0] + s * c47, D[1] - s * s47], G = [Rh[0] - s * c12, Rh[1] - s * s12];
    const body = PG([G, Rh, D, Nn], 1.4, "#cfcfcf") + S([sg(Nn, Rh)], 1.4) + mark(G, Rh, 1) + mark(Rh, D, 1) + mark(Nn, D, 1) +
      AM(Rh, G, D, "60°", { r: 12, font: 8.5 }) + AM(D, Nn, Rh, "130°", { r: 14, font: 8.5 }) + V(G, 0, -8, "ㄱ") + V(Rh, 8, -3, "ㄹ") + V(D, 4, 9, "ㄷ") + V(Nn, -7, 5, "ㄴ");
    add(26, "example", "5-4", G5, "길이가 같은 세 변으로 된 사각형에서 각의 크기 구하기",
      p("오른쪽 그림에서 변 ㄱㄹ, 변 ㄹㄷ, 변 ㄴㄷ의 길이가 모두 같을 때 각 ㄱㄴㄹ의 크기를 구하세요.") + fig(398, 684, 534, 770, body, "사각형 ㄱㄴㄷㄹ에 대각선 ㄴㄹ을 그은 그림", 2.3),
      "30°",
      p("삼각형 ㄱㄹㄷ에서 선분 ㄹㄱ과 선분 ㄹㄷ의 길이가 같고 각 ㄱㄹㄷ = 60°이므로 정삼각형입니다. 따라서 선분 ㄱㄷ의 길이도 같고 각 ㄱㄷㄹ = 60°입니다.") +
      p("각 ㄱㄷㄴ = 130° − 60° = 70°이고, 삼각형 ㄷㄱㄴ에서 선분 ㄷㄱ과 선분 ㄷㄴ의 길이가 같으므로 각 ㄷㄴㄱ = (180° − 70°) ÷ 2 = 55°입니다.") +
      p("삼각형 ㄷㄴㄹ에서 선분 ㄷㄴ과 선분 ㄷㄹ의 길이가 같으므로 각 ㄷㄴㄹ = (180° − 130°) ÷ 2 = 25°입니다.") +
      p("따라서 각 ㄱㄴㄹ = 55° − 25° = 30°입니다."));
  }

  // =====================================================================
  // 27쪽 (인쇄 32쪽)
  // =====================================================================
  const GN = "Mission 정삼각형";
  {
    const Nn = [200, 203], D = [278, 203], G = [239, 135.5], Bb = [246.8, 203], M = lerp(G, D, 0.2), Rh = [246.8, 203 - 1.7321 * 46.8];
    const body = S([sg(Nn, Rh), sg(G, D), sg(Nn, D), sg(Rh, Bb)], 1.4) + AM(Rh, G, M, "", { r: 14 }) +
      V(Rh, 0, -8, "ㄹ") + V(G, -7, -4, "ㄱ") + V(M, 8, 0, "ㅁ") + V(Nn, -7, 5, "ㄴ") + V(D, 7, 5, "ㄷ") + V(Bb, 0, 9, "ㅂ");
    add(27, "mission", 1, GN, "정삼각형 위의 점을 이은 그림에서 각의 크기 구하기",
      p("오른쪽 삼각형 ㄱㄴㄷ은 한 변이 10cm인 정삼각형이고, 선분 ㄴㅂ의 길이는 6cm, 선분 ㄱㅁ의 길이는 2cm입니다. 각 ㄱㄹㅁ의 크기를 구하세요.") + fig(188, 112, 292, 216, body, "정삼각형 ㄱㄴㄷ의 변 ㄴㄱ을 늘인 선 위의 점 ㄹ과 변 ㄴㄷ 위의 점 ㅂ을 이은 선분이 변 ㄱㄷ을 지나는 그림", 2.3),
      "30°",
      p("선분 ㄷㅂ = 10 − 6 = 4(cm), 선분 ㄷㅁ = 10 − 2 = 8(cm)입니다. 선분 ㄷㅁ의 가운데 점을 ㅅ이라고 하면 선분 ㄷㅅ = 4cm = 선분 ㄷㅂ이고 각 ㅂㄷㅅ = 60°이므로 삼각형 ㄷㅂㅅ은 정삼각형입니다.") +
      p("그러면 선분 ㅅㅂ = 선분 ㅅㅁ = 4cm이므로 삼각형 ㅅㅂㅁ은 이등변삼각형이고, 각 ㅂㅅㅁ = 180° − 60° = 120°이므로 각 ㅅㅂㅁ = (180° − 120°) ÷ 2 = 30°입니다. 따라서 각 ㄷㅂㅁ = 60° + 30° = 90°입니다.") +
      p("삼각형 ㄴㅂㄹ에서 각 ㄹㄴㅂ = 60°, 각 ㄴㅂㄹ = 90°이므로 각 ㄴㄹㅂ = 180° − 60° − 90° = 30°이고, 각 ㄱㄹㅁ은 이 각과 같습니다."));
  }
  {
    const Nn = [123, 396], D = [256, 396], G = [191, 358], Rh = [170, 396];
    const body = S([sg(Nn, G), sg(G, D), sg(Nn, D), sg(G, Rh)], 1.4) + RM(G, Rh, D, 5.5) + AM(Nn, G, D, "30°", { r: 22, font: 8.5 }) + AM(Rh, G, D, "60°", { r: 14, font: 8.5 }) +
      dsh("M188 360C176 368 172 380 170 394") + `<path d="M174 350C171 356 172 361 178 365" stroke-width="0.8"/>` + `<path d="M178 365l-5 -1.3M178 365l-1 -5" stroke-width="0.8"/>` + T(166, 349, "4cm", 9) +
      V(G, 4, -7, "ㄱ") + V(Nn, -7, 3, "ㄴ") + V(D, 8, 3, "ㄷ") + V(Rh, 0, 9, "ㄹ");
    add(27, "mission", 2, GN, "각의 크기가 주어진 삼각형에서 변의 길이 구하기",
      p("삼각형 ㄱㄴㄷ에서 변 ㄱㄹ의 길이는 4cm, 각 ㄱㄴㄹ의 크기는 30°, 각 ㄱㄹㄷ의 크기는 60°, 각 ㄹㄱㄷ은 직각일 때, 변 ㄴㄷ의 길이를 구하세요.") + fig(112, 342, 270, 408, body, "삼각형 ㄱㄴㄷ의 변 ㄴㄷ 위의 점 ㄹ과 꼭짓점 ㄱ을 이은 그림", 2.3),
      "12cm",
      p("삼각형 ㄱㄴㄹ에서 각 ㄴㄱㄹ = 60° − 30° = 30°(각 ㄱㄹㄷ은 삼각형 ㄱㄴㄹ의 한 바깥각)이므로 각 ㄱㄴㄹ = 각 ㄴㄱㄹ이고, 선분 ㄹㄴ = 선분 ㄹㄱ = 4cm입니다.") +
      p("삼각형 ㄹㄱㄷ에서 각 ㄹㄱㄷ = 90°, 각 ㄱㄹㄷ = 60°이므로 각 ㄱㄷㄹ = 30°이고, 이 삼각형은 정삼각형을 반으로 나눈 삼각형이므로 선분 ㄹㄷ = 선분 ㄹㄱ × 2 = 8(cm)입니다.") +
      p("따라서 변 ㄴㄷ = 4 + 8 = 12(cm)입니다."));
  }
  {
    const Nn = [105, 548], Rh = [182, 548], D = [253, 548], G = [253, 505];
    const body = S([sg(Nn, G), sg(Nn, D), sg(G, D), sg(G, Rh)], 1.4) + RM(D, 90, 180, 5.5) + AM(Nn, G, D, "", { r: 24 }) +
      dsh("M104 550C130 565 160 565 181 551") + dsh("M252 504C242 520 228 536 182 548") + dsh("M254 504C270 515 270 540 254 548") +
      T(214, 531, "8cm", 9) + T(268, 527, "4cm", 9) + T(150, 563, "8cm", 9) + `<circle cx="127" cy="527" r="5.6" fill="#fff" stroke-width="0.8"/>` + T(127, 527, "㉮", 8) + `<path d="M130 532L134 543" stroke-width="0.8"/>` +
      V(G, 0, -8, "ㄱ") + V(Nn, -7, 5, "ㄴ") + V(Rh, 0, 9, "ㄹ") + V(D, 6, 8, "ㄷ");
    add(27, "mission", 3, GN, "변의 길이가 주어진 도형에서 각의 크기 구하기",
      p("다음 도형에서 선분 ㄱㄷ의 길이는 4cm, 선분 ㄱㄹ의 길이는 8cm, 선분 ㄴㄹ의 길이도 8cm입니다. 각 ㉮의 크기를 구하세요.") + fig(92, 496, 282, 574, body, "직각삼각형 ㄱㄴㄷ의 변 ㄴㄷ 위의 점 ㄹ과 꼭짓점 ㄱ을 이은 그림", 2.3),
      "30°",
      p("직각삼각형 ㄱㄹㄷ에서 선분 ㄱㄷ(4cm)이 선분 ㄱㄹ(8cm)의 절반이므로 정삼각형을 반으로 나눈 삼각형입니다. 따라서 각 ㄱㄹㄷ = 60°입니다.") +
      p("삼각형 ㄹㄴㄱ에서 선분 ㄹㄴ과 선분 ㄹㄱ의 길이가 같으므로 각 ㄹㄴㄱ = 각 ㄹㄱㄴ이고, 각 ㄱㄹㄷ = 60°는 이 두 각의 합과 같으므로 각 ㉮ = 60° ÷ 2 = 30°입니다."));
  }
  {
    const G = [183, 684], s = 58, ang = d => [Math.cos(d * Math.PI / 180), -Math.sin(d * Math.PI / 180)];
    const at = d => [G[0] + s * ang(d)[0], G[1] + s * ang(d)[1]];
    const Nn = at(206.6), D = at(266.6), Rh = at(296.6), M = at(356.6), P = isect(G, Rh, D, M);
    const body = S([sg(G, Nn), sg(Nn, D), sg(D, G), sg(G, Rh), sg(G, M), sg(Rh, M), sg(D, M)], 1.4) +
      `<path d="M${n1(D[0])} ${n1(D[1])}A${s} ${s} 0 0 0 ${n1(M[0])} ${n1(M[1])}" stroke-width="1.4"/>` + AM(P, G, M, "", { r: 9 }) +
      `<circle cx="205" cy="709" r="5.6" fill="#fff" stroke-width="0.8"/>` + T(205, 709, "㉮", 8) +
      V(G, 0, -8, "ㄱ") + V(Nn, -7, 2, "ㄴ") + V(D, -5, 9, "ㄷ") + V(Rh, 4, 9, "ㄹ") + V(M, 9, 0, "ㅁ");
    add(27, "mission", 4, GN, "정삼각형을 90° 회전시킨 그림에서 각의 크기 구하기",
      p("다음 그림과 같이 정삼각형 ㄱㄴㄷ을 점 ㄱ을 중심으로 하여 시계 반대 방향으로 90° 회전시켜 정삼각형 ㄱㄹㅁ을 만들었습니다. 이때 ㉮의 크기를 구하세요.") + fig(118, 674, 256, 752, body, "정삼각형 ㄱㄴㄷ을 점 ㄱ을 중심으로 90° 돌려 정삼각형 ㄱㄹㅁ을 만든 그림", 2.3),
      "75°",
      p("정삼각형 ㄱㄴㄷ을 90° 돌려서 정삼각형 ㄱㄹㅁ이 되었으므로 각 ㄷㄱㅁ = 90°이고 선분 ㄱㄷ과 선분 ㄱㅁ의 길이가 같습니다. 그러므로 삼각형 ㄱㄷㅁ은 직각이등변삼각형이고 각 ㄱㅁㄷ = 45°입니다.") +
      p("삼각형 ㄱㄹㅁ은 정삼각형이므로 각 ㄹㄱㅁ = 60°입니다.") +
      p("선분 ㄱㄹ과 선분 ㄷㅁ이 만나는 점을 ㅅ이라 하면 삼각형 ㄱㅅㅁ에서 각 ㅅㄱㅁ = 60°, 각 ㄱㅁㅅ = 45°이므로 ㉮ = 각 ㄱㅅㅁ = 180° − 60° − 45° = 75°입니다."));
  }
  {
    const Nn = [366, 258.5], Dd = null;
    const N0 = [395, 206], c31 = Math.cos(31 * Math.PI / 180), s31 = Math.sin(31 * Math.PI / 180), cc = d => [Math.cos(d * Math.PI / 180), -Math.sin(d * Math.PI / 180)];
    const D = [N0[0] + 60 * c31, N0[1] - 60 * s31], G = [N0[0] + 60 * cc(241)[0], N0[1] + 60 * cc(241)[1]], Rh = [D[0] + 60 * cc(271)[0], D[1] + 60 * cc(271)[1]];
    const body = S([sg(G, N0), sg(N0, D), sg(D, Rh), sg(G, D), sg(G, Rh)], 1.4) + mark(G, N0, 1) + mark(N0, D, 1) + mark(D, Rh, 1) +
      AM(N0, G, D, "150°", { r: 10, font: 8.5, labelAt: [N0[0] + 16, N0[1] + 12], leader: true }) + AM(D, N0, Rh, "60°", { r: 14, font: 8.5 }) +
      V(G, -7, 4, "ㄱ") + V(N0, -6, -6, "ㄴ") + V(D, 6, -6, "ㄷ") + V(Rh, 7, 5, "ㄹ");
    add(27, "mission", 5, GN, "길이가 같은 세 변과 각이 주어진 사각형에서 각의 크기 구하기",
      p("다음 그림에서 변 ㄱㄴ, 변 ㄴㄷ, 변 ㄷㄹ의 길이는 같고, 각 ㄱㄴㄷ은 150°, 각 ㄴㄷㄹ은 60°입니다. 각 ㄷㄱㄹ의 크기를 구하세요.") + fig(322, 160, 454, 268, body, "변 ㄱㄴ, ㄴㄷ, ㄷㄹ의 길이가 같은 사각형 ㄱㄴㄷㄹ의 대각선 ㄱㄷ과 ㄱㄹ", 2.3),
      "30°",
      p("삼각형 ㄱㄴㄷ에서 선분 ㄴㄱ과 선분 ㄴㄷ의 길이가 같고 각 ㄱㄴㄷ = 150°이므로 각 ㄴㄷㄱ = (180° − 150°) ÷ 2 = 15°이고, 각 ㄱㄷㄹ = 60° − 15° = 45°입니다.") +
      p("삼각형 ㄴㄷㄹ에서 선분 ㄷㄴ과 선분 ㄷㄹ의 길이가 같고 각 ㄴㄷㄹ = 60°이므로 정삼각형입니다. 따라서 선분 ㄴㄹ의 길이도 같고 각 ㄷㄴㄹ = 60°이므로 각 ㄱㄴㄹ = 150° − 60° = 90°입니다.") +
      p("삼각형 ㄴㄱㄹ에서 선분 ㄴㄱ과 선분 ㄴㄹ의 길이가 같으므로 직각이등변삼각형이고 각 ㄴㄹㄱ = 45°입니다. 그러므로 각 ㄱㄹㄷ = 45° + 60° = 105°입니다.") +
      p("삼각형 ㄱㄷㄹ에서 각 ㄱㄷㄹ = 60° − 15° = 45°이므로 각 ㄷㄱㄹ = 180° − 105° − 45° = 30°입니다."));
  }
  {
    const x0 = 352.6, u = 23.8, h = 18.7, y0 = 355, tris = [];
    const segs = [];
    for (let k = 0; k < 3; k++) {
      const top = [0, 1, 2].map(j => [x0 + (1.5 * k + j) * u, y0 + h * k]), bot = [0, 1, 2].map(j => [x0 + (1.5 * k + 0.5 + j) * u, y0 + h * (k + 1)]);
      segs.push(sg(top[0], top[2]), sg(bot[0], bot[2]));
      for (let j = 0; j < 3; j++) { segs.push(sg(top[j], bot[j])); }
      for (let j = 1; j < 3; j++) segs.push(sg(top[j], bot[j - 1]));
    }
    // 위 선분의 연결: 각 띠의 위·아래 줄, 사선들
    const body = S(segs, 1.3) + dots([[492, 400], [498, 400], [504, 400]], 1);
    add(27, "mission", 6, GN, "정삼각형을 이어 만든 모양의 둘레 구하기",
      p("한 변의 길이가 4cm인 정삼각형을 그림과 같은 규칙대로 이어 다음 모양을 만들어 간다면, 정삼각형 24개로 만들 수 있는 모양의 둘레의 길이는 얼마인가요?") + fig(344, 346, 512, 418, body, "한 변이 4cm인 정삼각형을 오른쪽 아래로 이어 붙여 가는 모양", 2.3),
      "104cm",
      p("정삼각형 4개일 때 둘레는 4cm인 변 6개, 8개일 때 10개, 12개일 때 14개로 정삼각형이 4개 늘어날 때마다 둘레를 이루는 변이 4개씩 늘어납니다.") +
      p("16개일 때 18개, 20개일 때 22개, 24개일 때 26개이므로 정삼각형 24개로 만든 모양의 둘레는 4cm인 변 26개입니다.") + p("따라서 둘레는 4 × 26 = 104(cm)입니다."));
  }
  {
    const q = (X, Y) => [405.9 + 4.8 * X, 572.3 - 4.8 * Y], r3 = 0.8660254;
    const Rr = q(0, 0), Mm = q(17, 0), Oo = q(8.5, 17 * r3), Sx = q(-4.5, 17 * r3), Gg = q(0, 9 * r3 - 0.866 + 0.866 * 0), Pp = q(2, 4 * r3), Cc = q(-9, 8 * r3 - 0.0), Nn = q(-2, 4 * r3), D = q(-4.5, -r3), Rs = q(0.5, -r3);
    const G2 = q(0, 8 * r3);
    const body = S([sg(Sx, Oo), sg(Oo, Mm), sg(Oo, Rr), sg(Rr, Mm), sg(Sx, Pp), sg(Sx, Cc), sg(Cc, G2), sg(Cc, D), sg(G2, D), sg(Nn, Pp), sg(Nn, Rr), sg(D, Rs), sg(Nn, Rs)], 1.4) +
      V(G2, 7, -2, "ㄱ") + V(Nn, -8, 1, "ㄴ") + V(D, -2, 9, "ㄷ") + V(Rr, 5, 8, "ㄹ") + V(Mm, 8, 3, "ㅁ");
    add(27, "mission", 7, GN, "정삼각형으로 이루어진 도형에서 선분의 길이 구하기",
      p("다음 삼각형들은 모두 정삼각형입니다. 선분 ㄴㄷ의 길이가 5cm, 선분 ㄹㅁ의 길이가 17cm일 때, 선분 ㄱㄴ의 길이를 구하세요.") + fig(334, 490, 500, 586, body, "크기가 다른 정삼각형 여러 개가 이어 붙은 그림", 2.3),
      "4cm",
      p("풀이 기준: 맨 위 왼쪽 꼭짓점을 ㅅ, 맨 위 오른쪽 꼭짓점(큰 정삼각형의 꼭대기)을 ㅇ, 점 ㄴ에서 오른쪽으로 그은 가로선이 선분 ㅇㄹ과 만나는 점을 ㅂ이라고 합니다. 선분 ㄱㄴ의 길이를 □cm라고 합니다.") +
      p("삼각형 ㄱㄴㅂ은 정삼각형이므로 선분 ㄴㅂ = 선분 ㄱㅂ = □cm이고, 삼각형 ㄴㅂㄹ도 정삼각형이므로 선분 ㅂㄹ = □cm입니다.") +
      p("선분 ㅅㄱ과 선분 ㄱㄷ은 크기가 같은 정삼각형의 변이므로 길이가 같고, 선분 ㄱㄷ = □ + 5(cm)입니다. 따라서 선분 ㅅㅂ = (□ + 5) + □ = □ × 2 + 5(cm)입니다.") +
      p("삼각형 ㅅㅇㅂ도 정삼각형이므로 선분 ㅇㅂ = 선분 ㅅㅂ = □ × 2 + 5(cm)입니다. 선분 ㅇㄹ = 선분 ㄹㅁ = 17cm이므로 (□ × 2 + 5) + □ = 17, □ × 3 = 12, □ = 4입니다.") +
      p("따라서 선분 ㄱㄴ의 길이는 4cm입니다."));
  }
  {
    const A = [416.5, 681], u = 9.9, h = 8.6, cl = [];
    const P = (x, r) => [A[0] + (x - r / 2) * u, A[1] + r * h];
    const segs = [], leaves = [];
    const rec = (a, b, c, lv) => {
      if (lv === 0) { leaves.push([a, b, c]); return; }
      const ab = lerp(a, b, .5), bc = lerp(b, c, .5), ca = lerp(c, a, .5);
      segs.push(sg(ab, bc), sg(bc, ca), sg(ca, ab));
      rec(a, ab, ca, lv - 1); rec(ab, b, bc, lv - 1); rec(ca, bc, c, lv - 1);
    };
    const T0 = [416.5, 681], B0 = [376.5, 750.5], C0 = [456.5, 750.5];
    rec(T0, B0, C0, 3);
    const outer = edges(T0, B0, C0, T0);
    const shaded = leaves.filter(t => t.every(q => true) && Math.abs(Math.max(...t.map(q => q[1])) - 750.5) < 0.5);
    const body = shaded.map(t => PG(t, 0, "#bdbdbd")).join("") + S([...outer, ...segs], 1.3);
    add(27, "mission", 8, GN, "정삼각형으로 이루어진 그림에서 색칠한 정삼각형의 둘레의 합 구하기",
      p("다음 그림은 모두 정삼각형으로 이루어져 있습니다. 가장 큰 정삼각형의 둘레의 길이가 144cm일 때, 색칠된 정삼각형들의 둘레의 합을 구하세요.") + fig(370, 674, 464, 758, body, "큰 정삼각형 안에 정삼각형을 거듭 나누고 맨 아래 줄의 작은 정삼각형 8개를 색칠한 그림", 2.3),
      "144cm",
      p("가장 큰 정삼각형의 한 변은 144 ÷ 3 = 48(cm)입니다. 맨 아래 줄에는 가장 작은 정삼각형이 8개 놓여 있으므로 가장 작은 정삼각형의 한 변은 48 ÷ 8 = 6(cm)입니다.") +
      p("색칠한 정삼각형은 8개이고 하나의 둘레는 6 × 3 = 18(cm)이므로 둘레의 합은 18 × 8 = 144(cm)입니다."));
  }

  // =====================================================================
  // 28쪽 (인쇄 33쪽)
  // =====================================================================
  {
    const G = [397, 120], Rh = [449, 120], Nn = [397, 172], D = [449, 172], M = [449 + 45, 146], Bb = isect(G, M, Nn, Rh);
    const body = S([sg(G, Rh), sg(Rh, D), sg(D, Nn), sg(Nn, G), sg(Rh, M), sg(D, M), sg(G, M), sg(Nn, Rh)], 1.4) + AM(Bb, G, Nn, "", { r: 8 }) +
      V(G, -7, -5, "ㄱ") + V(Rh, 2, -8, "ㄹ") + V(Nn, -7, 7, "ㄴ") + V(D, 1, 9, "ㄷ") + V(M, 9, 0, "ㅁ") + V(Bb, 2, 10, "ㅂ");
    add(28, "exploration", 6, G6, "정사각형과 정삼각형을 붙인 도형에서 각의 크기 구하기",
      p("오른쪽 도형에서 사각형 ㄱㄴㄷㄹ은 정사각형이고, 삼각형 ㄹㄷㅁ은 정삼각형입니다. 각 ㄱㅂㄴ의 크기를 구하세요.") + fig(384, 108, 512, 186, body, "정사각형 ㄱㄴㄷㄹ의 변 ㄹㄷ 오른쪽에 정삼각형 ㄹㄷㅁ을 붙이고 선분 ㄱㅁ과 ㄴㄹ을 그은 그림", 2.3),
      "60°",
      p("정사각형의 한 변과 정삼각형의 한 변이 같으므로 선분 ㄹㄱ과 선분 ㄹㅁ의 길이가 같습니다. 각 ㄱㄹㅁ = 90° + 60° = 150°이므로 삼각형 ㄹㄱㅁ에서 각 ㄹㄱㅁ = (180° − 150°) ÷ 2 = 15°입니다.") +
      p("선분 ㄴㄹ은 정사각형의 대각선이므로 각 ㄱㄹㄴ = 45°입니다.") +
      p("삼각형 ㄱㅂㄹ에서 각 ㄱㅂㄹ = 180° − 15° − 45° = 120°이므로 각 ㄱㅂㄴ = 180° − 120° = 60°입니다."));
  }
  {
    const Nn = [421, 418], D = [500, 418], Rh = [460.5, 418 - 39.5 * Math.tan(25 * Math.PI / 180)], G = [460.5, 418 - 79 * 0.8660254];
    const body = S([sg(G, Nn), sg(G, D), sg(Nn, D), sg(Nn, Rh), sg(Rh, D)], 1.4) + AM(Rh, Nn, D, "130°", { r: 8, font: 8.5, labelAt: [460.5, 413], leader: false, arc: true }) + AM(D, G, Rh, "㉠", { r: 14, font: 8.5, labelAt: [507, 400], leader: true }) +
      V(G, 0, -8, "ㄱ") + V(Nn, -7, 5, "ㄴ") + V(D, 8, 5, "ㄷ") + V(Rh, 0, -8, "ㄹ");
    add(28, "example", "6-1", G6, "정삼각형과 이등변삼각형이 붙은 그림에서 각의 크기 구하기",
      p("오른쪽 그림에서 삼각형 ㄱㄴㄷ은 정삼각형이고, 삼각형 ㄹㄴㄷ은 이등변삼각형입니다. ㉠의 각도를 구하세요.") + fig(408, 340, 520, 428, body, "정삼각형 ㄱㄴㄷ 안에 이등변삼각형 ㄹㄴㄷ이 있는 그림", 2.3),
      "35°",
      p("풀이 기준: 각 ㄴㄹㄷ이 꼭지각이므로 선분 ㄹㄴ과 선분 ㄹㄷ의 길이가 같은 이등변삼각형으로 봅니다.") +
      p("각 ㄹㄷㄴ = (180° − 130°) ÷ 2 = 25°입니다.") +
      p("정삼각형 ㄱㄴㄷ에서 각 ㄱㄷㄴ = 60°이므로 ㉠ = 각 ㄱㄷㄹ = 60° − 25° = 35°입니다."));
  }
  {
    const Nn = [401.5, 524], D = [511.5, 524], G = [428, 477], Rh = [456.5, 524];
    const body = S([sg(Nn, G), sg(G, D), sg(Nn, D), sg(G, Rh)], 1.4) + AM(G, Nn, D, "", { r: 10 }) + V(G, -2, -8, "ㄱ") + V(Nn, -7, 5, "ㄴ") + V(D, 8, 5, "ㄷ") + V(Rh, 0, 9, "ㄹ");
    add(28, "example", "6-2", G6, "한 점에서 세 꼭짓점까지의 거리가 같은 삼각형에서 각의 크기 구하기",
      p("오른쪽 도형에서 선분 ㄴㄹ, 선분 ㄱㄹ, 선분 ㄷㄹ의 길이가 같을 때 각 ㄴㄱㄷ의 크기를 구하세요.") + fig(390, 466, 524, 540, body, "삼각형 ㄱㄴㄷ의 변 ㄴㄷ 위의 점 ㄹ과 꼭짓점 ㄱ을 이은 그림", 2.3),
      "90°",
      p("삼각형 ㄹㄴㄱ에서 선분 ㄹㄴ과 선분 ㄹㄱ의 길이가 같으므로 각 ㄹㄴㄱ = 각 ㄹㄱㄴ = ○라고 합니다. 삼각형 ㄹㄱㄷ에서도 선분 ㄹㄱ과 선분 ㄹㄷ의 길이가 같으므로 각 ㄹㄷㄱ = 각 ㄹㄱㄷ = △라고 합니다.") +
      p("삼각형 ㄱㄴㄷ의 세 각의 합은 ○ + (○ + △) + △ = ○ × 2 + △ × 2 = 180°이므로 ○ + △ = 90°입니다.") +
      p("따라서 각 ㄴㄱㄷ = ○ + △ = 90°입니다."));
  }
  {
    const s = 57, Mm = [452, 574], Rh = [509, 574], D = [509, 631], Nn = [452, 631], G = [452 - s * 0.8660254, 602.5];
    const Bb = isect(G, Rh, Mm, Nn), Ss = isect(G, D, Mm, Nn);
    const body = S([sg(G, Mm), sg(G, Nn), sg(Mm, Rh), sg(Rh, D), sg(Nn, D), sg(Mm, Nn), sg(G, Rh), sg(G, D)], 1.4) +
      AM(D, Nn, G, "가", { r: 22, font: 9, labelAt: [488, 645], leader: true }) + AM(Ss, Mm, D, "나", { r: 9, font: 9, labelAt: [476, 612], leader: true }) + AM(G, Rh, D, "다", { r: 15, font: 9 }) +
      V(Mm, 0, -8, "ㅁ") + V(Rh, 4, -8, "ㄹ") + V(G, -8, 0, "ㄱ") + V(Nn, -2, 9, "ㄴ") + V(D, 4, 9, "ㄷ") + V(Bb, -7, -2, "ㅂ") + V(Ss, -8, 6, "ㅅ");
    add(28, "example", "6-3", G6, "정사각형과 정삼각형을 붙여 만든 오각형에서 각의 크기 구하기",
      p("오른쪽 그림에서 오각형 ㄱㄴㄷㄹㅁ은 정사각형과 정삼각형을 겹치지 않게 붙여서 만든 것입니다. 각 가, 나, 다의 크기는 각각 몇 도인가요?") + fig(388, 562, 520, 658, body, "정사각형 ㅁㄹㄷㄴ의 왼쪽 변에 정삼각형 ㄱㄴㅁ을 붙이고 선분 ㄱㄹ과 ㄱㄷ을 그은 그림", 2.3),
      "가 15°, 나 105°, 다 30°",
      p("정삼각형의 한 변과 정사각형의 한 변이 같으므로 선분 ㄴㄱ과 선분 ㄴㄷ의 길이가 같습니다. 각 ㄱㄴㄷ = 60° + 90° = 150°이므로 가 = 각 ㄴㄷㄱ = (180° − 150°) ÷ 2 = 15°입니다.") +
      p("삼각형 ㅅㄴㄷ에서 각 ㅅㄴㄷ = 90°, 각 ㅅㄷㄴ = 15°이므로 각 ㄴㅅㄷ = 75°이고, 나 = 각 ㅁㅅㄷ = 180° − 75° = 105°입니다.") +
      p("같은 방법으로 선분 ㅁㄱ과 선분 ㅁㄹ의 길이가 같고 각 ㄱㅁㄹ = 150°이므로 각 ㅁㄱㄹ = 15°입니다. 각 ㄴㄱㅁ = 60°이므로 다 = 각 ㄹㄱㄷ = 60° − 15° − 15° = 30°입니다."));
  }
  {
    const s = 75, D = [503, 761], at = d => [D[0] + s * Math.cos(d * Math.PI / 180), D[1] - s * Math.sin(d * Math.PI / 180)];
    const Nn = at(180), G = at(120), M = at(84), Rh = at(144);
    const body = S([sg(Nn, G), sg(G, D), sg(Nn, D), sg(Rh, D), sg(M, D), sg(Rh, M), sg(Nn, M)], 1.4) + AM(Nn, G, M, "18°", { r: 36, font: 8.5, labelAt: [445, 722], leader: true }) + AM(D, G, Rh, "", { r: 12 }) +
      V(G, 0, -8, "ㄱ") + V(M, 6, -7, "ㅁ") + V(Rh, -8, -2, "ㄹ") + V(Nn, -7, 5, "ㄴ") + V(D, 7, 6, "ㄷ");
    add(28, "example", "6-4", G6, "크기가 같은 두 정삼각형이 겹친 그림에서 각의 크기 구하기",
      p("오른쪽 그림에서 삼각형 ㄱㄴㄷ과 삼각형 ㄹㄷㅁ은 크기가 같은 정삼각형입니다. 각 ㄹㄷㄱ의 크기를 구하세요.") + fig(420, 676, 520, 770, body, "한 꼭짓점 ㄷ을 공유하는 크기가 같은 두 정삼각형 ㄱㄴㄷ과 ㄹㄷㅁ", 2.3),
      "24°",
      p("두 정삼각형의 한 변의 길이가 같으므로 선분 ㄷㄴ, 선분 ㄷㅁ의 길이가 같고, 삼각형 ㄷㄴㅁ은 이등변삼각형입니다.") +
      p("각 ㄷㄴㅁ = 각 ㄱㄴㄷ − 각 ㄱㄴㅁ = 60° − 18° = 42°이므로 각 ㄴㄷㅁ = 180° − 42° × 2 = 96°입니다.") +
      p("각 ㄱㄷㅁ = 각 ㄴㄷㅁ − 각 ㄴㄷㄱ = 96° − 60° = 36°이고, 각 ㄹㄷㄱ = 각 ㄹㄷㅁ − 각 ㄱㄷㅁ = 60° − 36° = 24°입니다."));
  }

  // =====================================================================
  // 29쪽 (인쇄 34쪽)
  // =====================================================================
  const GA = "Mission 이등변삼각형의 활용";
  {
    const Nn = [118, 238], c = d => [Math.cos(d * Math.PI / 180), -Math.sin(d * Math.PI / 180)];
    const G = [Nn[0] + 78 * c(55)[0], Nn[1] + 78 * c(55)[1]], D = [Nn[0] + 127.8 * c(20)[0], Nn[1] + 127.8 * c(20)[1]], Rh = [Nn[0] + 82 * c(35)[0], Nn[1] + 82 * c(35)[1]], Bb = [Nn[0] + 134.3, 238], M = isect(Nn, D, Rh, Bb);
    const body = PG([Nn, Rh, M], 0, "#bdbdbd") + S([sg(G, Nn), sg(G, D), sg(Nn, M), sg(M, D), sg(M, Bb)], 1.4) + DS([sg(Nn, Rh), sg(Rh, M), sg(Nn, Bb)]) +
      AM(G, Nn, D, "110°", { r: 10, font: 8.5, labelAt: [138, 174], leader: true }) + AM(M, D, Bb, "55°", { r: 10, font: 8.5 }) + AM(Nn, D, Bb, "", { r: 22 }) +
      V(G, 0, -8, "ㄱ") + V(Nn, -6, 6, "ㄴ") + V(D, 8, -2, "ㄷ") + V(Rh, 0, -8, "ㄹ") + V(M, -3, 8, "ㅁ") + V(Bb, 7, 3, "ㅂ");
    add(29, "mission", 1, GA, "모양과 크기가 같은 이등변삼각형 두 개가 겹친 그림에서 각의 크기 구하기",
      p("다음 그림과 같이 삼각형 ㄱㄴㄷ과 삼각형 ㄹㄴㅂ은 모양과 크기가 같은 이등변삼각형입니다. 각 ㅁㄴㅂ의 크기를 구하세요.") + fig(106, 164, 266, 248, body, "이등변삼각형 ㄱㄴㄷ과 ㄹㄴㅂ이 꼭짓점 ㄴ에서 겹쳐진 그림", 2.3),
      "20°",
      p("풀이 기준: 두 삼각형은 각각 각 ㄴㄱㄷ, 각 ㄴㄹㅂ이 꼭지각(110°)인 이등변삼각형으로 봅니다.") +
      p("삼각형 ㄹㄴㅂ에서 각 ㄹㅂㄴ = (180° − 110°) ÷ 2 = 35°입니다.") +
      p("각 ㄷㅁㅂ = 55°이므로 각 ㄴㅁㅂ = 180° − 55° = 125°입니다.") +
      p("삼각형 ㄴㅁㅂ에서 각 ㅁㄴㅂ = 180° − 125° − 35° = 20°입니다."));
  }
  {
    const O = [182, 406], R0 = 47, pv = d => [O[0] + R0 * Math.cos(d * Math.PI / 180), O[1] - R0 * Math.sin(d * Math.PI / 180)];
    const G = pv(90), Nn = pv(162), D = pv(234), Rh = pv(306), M = pv(18), P = isect(G, D, Nn, Rh);
    const body = S([...edges(G, Nn, D, Rh, M, G), sg(O, G), sg(O, Nn), sg(O, M), sg(O, D), sg(O, Rh), sg(G, D), sg(Nn, Rh)], 1.3) +
      AM(G, Nn, O, "54°", { r: 14, font: 8.5, labelAt: [164, 366], leader: true }) + AM(Nn, G, O, "54°", { r: 22, font: 8.5 }) + AM(P, Nn, G, "가", { r: 9, font: 9, labelAt: [152, 415], leader: true }) +
      V(G, 0, -8, "ㄱ") + V(Nn, -8, -2, "ㄴ") + V(M, 8, -1, "ㅁ") + V(D, -2, 9, "ㄷ") + V(Rh, 2, 9, "ㄹ") + V(O, 7, -4, "ㅇ");
    add(29, "mission", 2, GA, "이등변삼각형 5개를 이어 붙인 그림에서 각의 크기 구하기",
      p("다음 그림은 모양과 크기가 같은 이등변삼각형 5개를 겹치지 않게 이어 붙인 후에 선분 ㄱㄷ과 선분 ㄴㄹ을 그린 것입니다. 가의 크기를 구하세요.") + fig(128, 350, 240, 452, body, "점 ㅇ을 중심으로 이등변삼각형 5개를 이어 붙인 오각형에 대각선 ㄱㄷ과 ㄴㄹ을 그은 그림", 2.3),
      "72°",
      p("이등변삼각형 5개의 꼭지각이 점 ㅇ에 모이므로 꼭지각은 360° ÷ 5 = 72°이고 밑각은 54°입니다. 따라서 오각형의 한 각은 54° × 2 = 108°입니다.") +
      p("삼각형 ㄱㄴㄷ에서 선분 ㄴㄱ과 선분 ㄴㄷ의 길이가 같고 각 ㄱㄴㄷ = 108°이므로 각 ㄴㄱㄷ = (180° − 108°) ÷ 2 = 36°입니다. 같은 방법으로 삼각형 ㄴㄷㄹ에서 각 ㄷㄴㄹ = 36°이므로 각 ㄱㄴㄹ = 108° − 36° = 72°입니다.") +
      p("삼각형에서 가 = 180° − 36° − 72° = 72°입니다."));
  }
  {
    const s = 57, Bb = [163, 533], Nn = [163, 590], Mm = [220, 533], D = [220, 590], G = [163 - s * 0.8660254, 561.5], Rh = [220 + s * 0.8660254, 561.5], P = isect(G, D, Nn, Rh);
    const body = S([sg(Bb, Mm), sg(Nn, D), sg(Bb, Nn), sg(Mm, D), sg(G, Bb), sg(G, Nn), sg(Rh, Mm), sg(Rh, D), sg(G, D), sg(Nn, Rh)], 1.4) + AM(P, G, Rh, "㉠", { r: 9, font: 9 }) +
      V(Bb, 0, -7, "ㅂ") + V(Mm, 0, -7, "ㅁ") + V(G, -7, 0, "ㄱ") + V(Rh, 8, 0, "ㄹ") + V(Nn, 0, 8, "ㄴ") + V(D, 0, 8, "ㄷ");
    add(29, "mission", 3, GA, "정삼각형과 정사각형이 붙은 그림에서 각의 크기 구하기",
      p("정삼각형 ㄱㄴㅂ과 ㄷㅁㄹ, 정사각형 ㄴㄷㅁㅂ이 그림과 같이 주어져 있을 때, 각 ㉠의 크기는 몇 도인가요?") + fig(102, 524, 284, 600, body, "정사각형 ㄴㄷㅁㅂ의 양쪽에 정삼각형을 붙이고 대각선 ㄱㄷ과 ㄴㄹ을 그은 그림", 2.3),
      "150°",
      p("정삼각형의 한 변과 정사각형의 한 변이 같으므로 선분 ㄴㄱ과 선분 ㄴㄷ의 길이가 같습니다. 각 ㄱㄴㄷ = 60° + 90° = 150°이므로 각 ㄴㄷㄱ = (180° − 150°) ÷ 2 = 15°입니다.") +
      p("같은 방법으로 각 ㄷㄴㄹ = 15°입니다. 선분 ㄱㄷ과 선분 ㄴㄹ이 만나는 점을 ㅇ이라 하면 삼각형 ㅇㄴㄷ에서 각 ㄴㅇㄷ = 180° − 15° − 15° = 150°이고, ㉠은 이 각과 맞꼭지각이므로 150°입니다."));
  }
  {
    const G = [148, 690], Rh = [218, 690], Nn = [148, 760], D = [218, 760], M = [148 + 70 * 0.8660254, 725];
    const body = S([...edges(G, Rh, D, Nn, G), sg(Nn, M), sg(Nn, Rh), sg(M, Rh)], 1.3) + DS([sg(G, M)]) + V(G, -6, -3, "ㄱ") + V(Rh, 7, -3, "ㄹ") + V(Nn, -6, 6, "ㄴ") + V(D, 7, 6, "ㄷ") + V(M, 6, 5, "ㅁ");
    add(29, "mission", 4, GA, "정사각형 안의 정삼각형에서 각의 크기 구하기",
      p("사각형 ㄱㄴㄷㄹ은 정사각형이고, 삼각형 ㄱㄴㅁ은 정삼각형입니다. 각 ㅁㄹㄷ의 크기를 구하세요.") + fig(138, 682, 232, 768, body, "정사각형 ㄱㄴㄷㄹ 안에 정삼각형 ㄱㄴㅁ을 그리고 선분 ㄴㄹ, ㅁㄹ을 그은 그림", 2.3),
      "15°",
      p("정삼각형 ㄱㄴㅁ에서 선분 ㄱㅁ과 선분 ㄱㄴ의 길이가 같고, 정사각형에서 선분 ㄱㄴ과 선분 ㄱㄹ의 길이가 같으므로 선분 ㄱㅁ과 선분 ㄱㄹ의 길이가 같습니다.") +
      p("각 ㅁㄱㄹ = 90° − 60° = 30°이므로 삼각형 ㄱㅁㄹ에서 각 ㄱㄹㅁ = (180° − 30°) ÷ 2 = 75°입니다.") +
      p("따라서 각 ㅁㄹㄷ = 90° − 75° = 15°입니다."));
  }
  {
    const s = 56, Nn = [420, 248], D = [476, 248], Bb = [364, 248], cc = d => [Math.cos(d * Math.PI / 180), -Math.sin(d * Math.PI / 180)];
    const G = [Nn[0] + s * cc(60)[0], Nn[1] + s * cc(60)[1]], Rh = [G[0] + s * cc(150)[0], G[1] + s * cc(150)[1]], Mm = [Nn[0] + s * cc(150)[0], Nn[1] + s * cc(150)[1]], Ss = isect(Rh, Nn, Bb, G);
    const body = S([sg(Bb, D), sg(Nn, G), sg(G, D), sg(G, Rh), sg(Rh, Mm), sg(Mm, Nn), sg(Rh, Nn), sg(Bb, G)], 1.3) + AM(Ss, G, Rh, "㉮", { r: 9, font: 9, labelAt: [425, 205], leader: true }) +
      V(Rh, 0, -8, "ㄹ") + V(G, 7, -5, "ㄱ") + V(Mm, -8, 0, "ㅁ") + V(Bb, -7, 5, "ㅂ") + V(Nn, 0, 9, "ㄴ") + V(D, 7, 5, "ㄷ") + V(Ss, -7, 5, "ㅅ");
    add(29, "mission", 5, GA, "정삼각형, 정사각형, 이등변삼각형이 붙은 그림에서 각의 크기 구하기",
      p("다음 그림에서 삼각형 ㄱㄴㄷ은 정삼각형, 사각형 ㄱㄹㅁㄴ은 정사각형, 삼각형 ㄴㄱㅂ은 이등변삼각형입니다. ㉮의 각도를 구하세요.") + fig(354, 162, 490, 258, body, "정삼각형 ㄱㄴㄷ의 변 ㄱㄴ에 정사각형 ㄱㄹㅁㄴ을 붙이고 선분 ㄹㄴ과 ㅂㄱ을 그은 그림", 2.3),
      "75°",
      p("풀이 기준: 선분 ㄴㄱ과 선분 ㄴㅂ의 길이가 같은 이등변삼각형으로 봅니다.") +
      p("각 ㄱㄴㅂ = 180° − 60° = 120°이므로 각 ㄴㄱㅂ = (180° − 120°) ÷ 2 = 30°입니다.") +
      p("선분 ㄹㄴ은 정사각형의 대각선이므로 각 ㄱㄴㄹ = 45°입니다. 선분 ㄱㅂ과 선분 ㄹㄴ이 만나는 점을 ㅅ이라 하면 삼각형 ㄱㅅㄴ에서 각 ㄱㅅㄴ = 180° − 30° − 45° = 105°입니다.") +
      p("㉮ = 각 ㄹㅅㄱ = 180° − 105° = 75°입니다."));
  }
  {
    const s = 55.5, Nn = [373, 410.5], D = [428.5, 410.5], G = [373, 355], Rh = [428.5, 355], ph = 30 * Math.PI / 180;
    const Bb = [D[0] - s * Math.cos(ph), D[1] - s * Math.sin(ph)], Ssi = [D[0] + s * Math.sin(ph), D[1] - s * Math.cos(ph)], Mm = [Bb[0] + s * Math.sin(ph), Bb[1] - s * Math.cos(ph)];
    const body = PG([G, Rh, D, Nn], 1.3, "#d8d8d8") + PG([Mm, Ssi, D, Bb], 1.3, "#bdbdbd") + S([sg(Nn, Bb)], 1.3) + AM(Bb, Nn, D, "㉠", { r: 12, font: 9 }) +
      V(G, -8, -3, "ㄱ") + V(Nn, -7, 7, "ㄴ") + V(D, 3, 9, "ㄷ") + V(Rh, 7, 0, "ㄹ") + V(Mm, 0, -8, "ㅁ") + V(Ssi, 8, 2, "ㅅ") + V(Bb, -8, -2, "ㅂ");
    add(29, "mission", 6, GA, "크기가 같은 두 정사각형이 겹친 그림에서 각의 크기 구하기",
      p("크기가 같은 두 정사각형을 다음 그림과 같이 겹쳐 놓았습니다. ㉠의 각도를 구하세요.") + fig(364, 326, 474, 420, body, "꼭짓점 ㄷ을 공유하며 겹쳐 놓은 크기가 같은 두 정사각형과 선분 ㄴㅂ", 2.3),
      "75°",
      p("선분 ㄱㄹ과 선분 ㅁㅂ이 만나는 점을 ㅇ이라 하면 각 ㄱㅇㅁ = 120°이므로 각 ㅂㅇㄹ = 120°(맞꼭지각)입니다.") +
      p("사각형 ㅇㅂㄷㄹ에서 각 ㅇㅂㄷ = 90°, 각 ㅇㄹㄷ = 90°이므로 각 ㅂㄷㄹ = 360° − 120° − 90° − 90° = 60°입니다. 그러므로 각 ㅂㄷㄴ = 90° − 60° = 30°입니다.") +
      p("두 정사각형의 한 변의 길이가 같으므로 선분 ㄷㄴ과 선분 ㄷㅂ의 길이가 같고, 삼각형 ㄷㄴㅂ에서 ㉠ = 각 ㄴㅂㄷ = (180° − 30°) ÷ 2 = 75°입니다."));
  }
  {
    const s = 81, Gg = [443.3, 480], Rh = [524.3, 480], Nn = [443.3, 561], D = [524.3, 561], Mm = [483.8, 561 - 70.1], Bb = isect(Gg, Mm, Rh, D);
    const body = S([...edges(Gg, Rh, D, Nn, Gg), sg(Nn, Mm), sg(D, Mm), sg(Gg, Bb)], 1.4) + AM(Bb, Mm, D, "㉮", { r: 9, font: 9, labelAt: [513, 509], leader: true }) +
      V(Gg, -8, -3, "ㄱ") + V(Rh, 8, -3, "ㄹ") + V(Nn, -7, 7, "ㄴ") + V(D, 7, 7, "ㄷ") + V(Mm, 2, -8, "ㅁ") + V(Bb, 8, 2, "ㅂ");
    add(29, "mission", 7, GA, "정사각형과 정삼각형이 붙은 그림에서 각의 크기 구하기",
      p("오른쪽 그림에서 사각형 ㄱㄴㄷㄹ은 정사각형이고, 삼각형 ㄴㄷㅁ은 정삼각형일 때, ㉮의 각도를 구하세요.") + fig(430, 472, 540, 572, body, "정사각형 ㄱㄴㄷㄹ 안에 정삼각형 ㄴㄷㅁ을 그리고 선분 ㄱㅁ을 늘여 변 ㄹㄷ과 만나게 한 그림", 2.3),
      "105°",
      p("정삼각형 ㄴㄷㅁ에서 선분 ㄴㅁ과 정사각형의 변 ㄴㄱ의 길이가 같으므로 삼각형 ㄴㄱㅁ은 이등변삼각형입니다. 각 ㄱㄴㅁ = 90° − 60° = 30°이므로 각 ㄴㄱㅁ = (180° − 30°) ÷ 2 = 75°입니다.") +
      p("각 ㅁㄱㄹ = 90° − 75° = 15°이고, 삼각형 ㄱㄹㅂ에서 각 ㄹ = 90°이므로 각 ㄱㅂㄹ = 180° − 90° − 15° = 75°입니다.") +
      p("따라서 ㉮ = 각 ㅁㅂㄷ = 180° − 75° = 105°입니다."));
  }
  {
    const O = [418.4, 717], r = 41.7, G = [O[0] - r, 717], D = [O[0] + r, 717], Nn = [O[0] + r * Math.cos(80 * Math.PI / 180), 717 + r * Math.sin(80 * Math.PI / 180)];
    const body = `<circle cx="${O[0]}" cy="${O[1]}" r="${r}" stroke-width="1.3"/>` + S([sg(G, D), sg(G, Nn), sg(Nn, D), sg(O, Nn)], 1.3) + dots([O], 1.2) + AM(G, Nn, D, "40°", { r: 16, font: 8.5, labelAt: [394, 727], leader: false }) + AM(Nn, G, D, "", { r: 8 }) +
      V(G, -7, -3, "ㄱ") + V(D, 7, -3, "ㄷ") + V(Nn, 0, 9, "ㄴ") + V(O, 0, -7, "ㅇ");
    add(29, "mission", 8, GA, "원 안의 삼각형에서 각의 크기 구하기",
      p("다음 그림에서 점 ㅇ은 원의 중심입니다. 각 ㄱㄴㄷ의 크기를 구하세요.") + fig(368, 670, 468, 778, body, "중심이 ㅇ인 원의 지름 ㄱㄷ과 원 위의 점 ㄴ을 이은 삼각형 ㄱㄴㄷ", 2.3),
      "90°",
      p("점 ㅇ이 원의 중심이므로 선분 ㅇㄱ, 선분 ㅇㄴ, 선분 ㅇㄷ의 길이가 같습니다.") +
      p("삼각형 ㅇㄱㄴ에서 각 ㅇㄴㄱ = 각 ㅇㄱㄴ = 40°이고 각 ㄱㅇㄴ = 180° − 40° × 2 = 100°입니다. 각 ㄴㅇㄷ = 180° − 100° = 80°입니다.") +
      p("삼각형 ㅇㄴㄷ에서 각 ㅇㄴㄷ = (180° − 80°) ÷ 2 = 50°입니다.") + p("따라서 각 ㄱㄴㄷ = 40° + 50° = 90°입니다."));
  }

  // 4-2 실력 2단원의 같은 원문(끝말 외 문장·수·그림이 같음)과 연결한다. 연결 유형의 원문·풀이·유사문제를 그대로 쓴다.
  const LINKS = {
    "4-2i-u2-p23-mission-4": "4-2s-u2-t20",
    "4-2i-u2-p24-exploration-4": "4-2s-u2-t23",
    "4-2i-u2-p24-example-4-3": "4-2s-u2-t24",
    "4-2i-u2-p25-mission-3": "4-2s-u2-t30",
    "4-2i-u2-p26-example-5-1": "4-2s-u2-t37",
    "4-2i-u2-p26-example-5-2": "4-2s-u2-t35",
    "4-2i-u2-p28-example-6-2": "4-2s-u2-t26",
    "4-2i-u2-p29-mission-1": "4-2s-u2-t28"
  };
  Object.keys(LINKS).forEach(key => {
    const o = R[key];
    R[key] = { unit: o.unit, pdfPage: o.pdfPage, printedPage: o.printedPage, label: o.label, section: o.section, group: o.group, name: o.name, copyOf: LINKS[key] };
  });
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-20: 일품 4-2 · 1단원 분수의 덧셈과 뺄셈 — 확인학습 PDF 87~104쪽(인쇄 98~115쪽) 1~142번 원문.
// 틀은 source-4-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM42 에 항목을 넣는다).
// 키: 4-2i-u1-p{교재 PDF 쪽}-practice-{번호}
// 값: { unit, pdfPage, printedPage, label, section, group, name, prompt, answer, solution, answerVisual?, hold?, copyOf? }
// 정답은 선생님 채점본(key.pdf, 교재 PDF 쪽 + 2)의 손글씨와 직접 푼 값을 대조했다.
(function (root) {
  "use strict";
  const R = root.HSE_ILPUM42 = root.HSE_ILPUM42 || {};

  // ---------- 마크업 도우미 ----------
  const f = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const m = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${f(n, d)}</span>`;
  const p = s => `<p>${s}</p>`;
  const BOX = html => `<div style="border:1px solid #222;border-radius:3px;padding:8px 22px;margin:10px auto;width:fit-content;max-width:100%;text-align:center">${html}</div>`;
  const sq = (s, big) => `<span style="display:inline-block;min-width:${big ? 30 : 22}px;padding:${big ? "3px 6px" : "0 4px"};margin:0 3px;border:1px solid #222;text-align:center;line-height:1.35">${s}</span>`;

  // ---------- SVG 도우미 ----------
  const sv = (vb, max, label, body) => `<svg viewBox="${vb}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const ln = (x1, y1, x2, y2, w = 1.4, extra = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#222" stroke-width="${w}"${extra}/>`;
  const dl = (x1, y1, x2, y2, w = 1.1) => ln(x1, y1, x2, y2, w, ' stroke-dasharray="3 3"');
  const tx = (x, y, s, fs = 17, anchor = "middle") => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="${anchor}" fill="#111" stroke="none" font-weight="400">${s}</text>`;
  const fr = (x, y, w, n, d, size = 15) => {
    const cw = size * 0.56;
    const fw = Math.max(String(n).length, String(d).length) * cw + 6;
    const ww = w === "" || w === null ? 0 : String(w).length * cw + 4;
    const x0 = x - (ww + fw) / 2;
    const cx = x0 + ww + fw / 2;
    let s = "";
    if (ww) s += tx(x0 + ww / 2 - 1, y + size * 0.35, w, size);
    s += tx(cx, y - size * 0.14, n, size * 0.88);
    s += `<line x1="${x0 + ww + 1}" y1="${y}" x2="${x0 + ww + fw - 1}" y2="${y}" stroke="#111" stroke-width="1"/>`;
    s += tx(cx, y + size * 0.88, d, size * 0.88);
    return s;
  };
  // 흰 바탕 위 분수 라벨(점선 위에 올릴 때)
  const lab = (x, y, w, n, d, unit, size = 14) => {
    const tw = (w ? 22 : 8) + 22 + (unit ? unit.length * 8 + 6 : 0);
    return `<rect x="${x - tw / 2 - 2}" y="${y - size - 2}" width="${tw + 4}" height="${size * 2 + 6}" fill="#fff" stroke="none"/>` +
      fr(x - (unit ? unit.length * 4 + 2 : 0), y, w, n, d, size) + (unit ? tx(x + tw / 2 - unit.length * 4 - 1, y + 5, unit, size - 1, "middle") : "");
  };

  const G = "확인학습";
  const add = (pdfPage, number, name, prompt, answer, solution, extra) => {
    R[`4-2i-u1-p${pdfPage}-practice-${number}`] = Object.assign({
      unit: 1, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${number}`, section: "practice", group: G, name, prompt, answer, solution
    }, extra || {});
  };
  const link = (pdfPage, number, name, copyOf) => {
    R[`4-2i-u1-p${pdfPage}-practice-${number}`] = { unit: 1, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${number}`, section: "practice", group: G, name, copyOf };
  };

  // =====================================================================
  // PDF 87쪽 (인쇄 98쪽) 1. 분수의 이해
  // =====================================================================
  add(87, 1, "읽고 남은 쪽수로 전체 쪽수 구하기",
    p(`혜지는 위인전을 전체의 ${f(11, 13)}만큼 읽었습니다. 남은 쪽수가 12쪽이라면 위인전의 전체 쪽수는 몇 쪽인가요?`),
    "78쪽",
    p(`전체를 1로 보면 남은 부분은 1 − ${f(11, 13)} = ${f(2, 13)}입니다.`) +
    p(`전체의 ${f(2, 13)}가 12쪽이므로 전체의 ${f(1, 13)}은 12 ÷ 2 = 6(쪽)입니다.`) +
    p("따라서 전체 쪽수는 6 × 13 = 78(쪽)입니다."));

  add(87, 2, "덜어 내고 남은 물의 양으로 처음 물의 양 구하기",
    p(`수조에 물이 들어 있습니다. 그 중에서 ${f(1, 7)}을 덜어 냈더니 3L 600mL의 물이 남았습니다. 처음에 수조에 들어 있던 물의 양은 얼마인가요?`),
    "4L 200mL",
    p(`전체의 ${f(1, 7)}을 덜어 냈으므로 남은 물은 전체의 ${f(6, 7)}입니다.`) +
    p(`3L 600mL = 3600mL이므로 전체의 ${f(1, 7)}은 3600 ÷ 6 = 600(mL)입니다.`) +
    p("처음 물의 양은 600 × 7 = 4200(mL) = 4L 200mL입니다."));

  add(87, 3, "쓰고 남은 물감의 양으로 처음 물감의 양 구하기",
    p(`우석이는 가지고 있던 물감의 ${f(3, 9)}을 나무를 그리는 데 쓰고 ${f(4, 9)}를 잔디를 그리는 데 썼습니다. 나무와 잔디를 그리고 남은 물감이 24mL일 때 우석이가 처음에 가지고 있던 물감은 몇 mL인가요?`),
    "108mL",
    p(`쓴 물감은 전체의 ${f(3, 9)} + ${f(4, 9)} = ${f(7, 9)}이므로 남은 물감은 전체의 ${f(2, 9)}입니다.`) +
    p(`전체의 ${f(2, 9)}가 24mL이므로 전체의 ${f(1, 9)}은 12mL입니다.`) +
    p("처음 물감은 12 × 9 = 108(mL)입니다."));

  add(87, 4, "음식 값의 일부를 자선기금으로 낼 때 낸 기금의 차 구하기",
    p(`어떤 자선단체에서 백혈병 환자 돕기 행사를 하는데, 이 행사에 참석하는 손님은 음식 값과 함께 음식 값의 ${f(1, 5)}을 자선기금으로 내어야 합니다. 진수네 가족과 미애네 가족이 이 행사에 참석한 후 각각 9만원과 12만원을 지불하였다면, 미애네 가족이 진수네 가족보다 더 낸 자선기금은 얼마인가요?`),
    "5000원",
    p(`음식 값을 1로 보면 지불한 돈은 음식 값 + 자선기금 = 1 + ${f(1, 5)} = ${f(6, 5)}입니다.`) +
    p(`진수네: 지불한 9만원이 음식 값의 ${f(6, 5)}이므로 음식 값은 90000 ÷ 6 × 5 = 75000(원), 자선기금은 75000 ÷ 5 = 15000(원)입니다.`) +
    p(`미애네: 지불한 12만원이 음식 값의 ${f(6, 5)}이므로 음식 값은 120000 ÷ 6 × 5 = 100000(원), 자선기금은 100000 ÷ 5 = 20000(원)입니다.`) +
    p("따라서 미애네 가족이 20000 − 15000 = 5000(원) 더 냈습니다."));

  add(87, 5, "㉮ 빵집의 빵 수로 ㉯ 빵집의 빵 수 구하기",
    p(`㉮ 빵집에서 만든 빵의 ${f(5, 13)}가 105개입니다. ㉯ 빵집에서 만든 빵이 ㉮ 빵집에서 만든 빵의 ${m(2, 1, 13)}일 때, ㉯ 빵집에서 만든 빵은 몇 개인가요?`),
    "567개",
    p(`풀이 기준: ㉯ 빵집의 빵 수는 ㉮ 빵집의 빵 수의 ${m(2, 1, 13)}배입니다.`) +
    p(`㉮ 빵집의 ${f(5, 13)}가 105개이므로 ${f(1, 13)}은 105 ÷ 5 = 21(개)이고, ㉮ 빵집의 빵은 21 × 13 = 273(개)입니다.`) +
    p(`${m(2, 1, 13)} = ${f(27, 13)}이므로 ㉯ 빵집의 빵은 273 × ${f(27, 13)} = 21 × 27 = 567(개)입니다.`));

  add(87, 6, "읽은 쪽수와 남은 분수로 동화책의 전체 쪽수 구하기",
    p(`서정이는 어제 새로 산 동화책의 ${f(4, 9)}를 읽고, 오늘 38쪽을 더 읽었더니 정확히 ${f(1, 3)}이 남았다고 합니다. 서정이가 어제 산 동화책은 몇 쪽짜리인가요?`),
    "171쪽",
    p(`남은 부분이 전체의 ${f(1, 3)}이므로 읽은 부분은 전체의 ${f(2, 3)} = ${f(6, 9)}입니다.`) +
    p(`오늘 읽은 38쪽은 전체의 ${f(6, 9)} − ${f(4, 9)} = ${f(2, 9)}입니다.`) +
    p(`전체의 ${f(1, 9)}은 19쪽이므로 동화책은 19 × 9 = 171(쪽)짜리입니다.`));

  add(87, 7, "전체의 분수보다 몇 명 많다는 조건으로 학생 수 구하기",
    p(`하윤이네 반 학생들 중 안경 낀 학생은 전체의 ${f(1, 5)}보다 6명이 많고 안경을 끼지 않은 학생은 전체의 ${f(3, 5)}보다 3명이 많다고 합니다. 하윤이네 반 학생 수를 구하세요.`),
    "45명",
    p(`안경 낀 학생과 안경을 끼지 않은 학생을 합하면 전체 학생입니다.`) +
    p(`전체의 ${f(1, 5)} + ${f(3, 5)} = ${f(4, 5)}에 6 + 3 = 9(명)을 더하면 전체가 되므로, 9명은 전체의 ${f(1, 5)}입니다.`) +
    p("따라서 반 학생 수는 9 × 5 = 45(명)입니다."));

  add(87, 8, "나누어 가진 리본을 도로 넣은 뒤 처음 리본 수 구하기",
    p(`상자에 든 리본을 언니와 동생이 똑같이 나누어 가진 후, 언니가 가진 리본의 ${f(3, 5)}을 상자에 도로 넣고, 동생도 가진 리본의 ${f(1, 4)}을 같은 상자에 도로 넣었더니 상자 속에 모두 34개의 리본이 들어 있었습니다. 처음 상자에 들어있던 리본은 모두 몇 개인가요?`),
    "80개",
    p(`처음 리본을 1로 보면 언니와 동생이 각각 ${f(1, 2)}씩 가졌습니다.`) +
    p(`언니가 넣은 리본은 ${f(1, 2)}의 ${f(3, 5)} = ${f(3, 10)}, 동생이 넣은 리본은 ${f(1, 2)}의 ${f(1, 4)} = ${f(1, 8)}입니다.`) +
    p(`상자 속 리본은 처음의 ${f(3, 10)} + ${f(1, 8)} = ${f(12, 40)} + ${f(5, 40)} = ${f(17, 40)}이고 이것이 34개입니다.`) +
    p(`처음의 ${f(1, 40)}은 34 ÷ 17 = 2(개)이므로 처음 리본은 2 × 40 = 80(개)입니다.`));

  // =====================================================================
  // PDF 88쪽 (인쇄 99쪽)
  // =====================================================================
  add(88, 9, "책과 공책을 사고 남은 돈으로 처음 돈 구하기",
    p(`정호는 가지고 있는 돈의 ${f(3, 5)}을 책을 사는 데 썼습니다. 그리고 남은 돈의 ${f(1, 3)}을 공책을 사는 데 썼더니, 600원이 남았습니다. 정호가 처음 가지고 있던 돈은 얼마인가요?`),
    "2250원",
    p(`책을 사고 남은 돈은 처음의 ${f(2, 5)}입니다.`) +
    p(`공책을 사고 남은 돈은 남은 돈의 ${f(2, 3)}이므로 처음의 ${f(2, 5)} × ${f(2, 3)} = ${f(4, 15)}입니다.`) +
    p(`처음의 ${f(4, 15)}가 600원이므로 처음의 ${f(1, 15)}은 150원이고, 처음 돈은 150 × 15 = 2250(원)입니다.`));

  add(88, 10, "색 테이프를 쓰고 남은 길이의 관계로 사용한 길이 구하기",
    p(`윤주와 서정이는 같은 길이의 색 테이프를 가지고 있습니다. 윤주는 색 테이프의 ${f(2, 3)}를 사용하였고, 서정이는 16cm를 남겼습니다. 윤주가 남긴 길이가 서정이가 남긴 길이의 ${f(1, 2)}이라면, 서정이가 사용한 색 테이프의 길이는 몇 cm인가요?`),
    "8cm",
    p(`윤주가 남긴 길이는 서정이가 남긴 16cm의 ${f(1, 2)}이므로 8cm입니다.`) +
    p(`윤주는 전체의 ${f(2, 3)}를 사용하여 전체의 ${f(1, 3)}이 8cm 남았으므로 색 테이프의 길이는 8 × 3 = 24(cm)입니다.`) +
    p("서정이가 사용한 길이는 24 − 16 = 8(cm)입니다."));

  add(88, 11, "3일 동안 읽은 분수와 쪽수로 동화책 전체 쪽수 구하기",
    p(`상민이는 동화책을 읽기 시작하여 첫째 날은 전체의 ${f(4, 17)}, 둘째 날은 전체의 ${f(6, 17)}, 셋째 날은 45쪽을 읽었더니 3일 동안 전체의 ${f(15, 17)}를 읽었습니다. 상민이가 읽고 있는 동화책은 모두 몇 쪽인가요?`),
    "153쪽",
    p(`첫째 날과 둘째 날 읽은 양은 전체의 ${f(4, 17)} + ${f(6, 17)} = ${f(10, 17)}입니다.`) +
    p(`셋째 날 읽은 45쪽은 전체의 ${f(15, 17)} − ${f(10, 17)} = ${f(5, 17)}입니다.`) +
    p(`전체의 ${f(1, 17)}은 9쪽이므로 동화책은 모두 9 × 17 = 153(쪽)입니다.`));

  add(88, 12, "쌀통에 남은 쌀의 양 구하기",
    p(`쌀통에 쌀이 72kg 들어있습니다. 이 쌀의 ${f(2, 9)}로 떡을 만들고, 나머지의 ${f(1, 4)}로 밥을 지어 먹었다면, 쌀통에 쌀은 얼마나 남아있겠습니까?`),
    "42kg",
    p(`떡을 만든 쌀은 72의 ${f(2, 9)}이므로 72 ÷ 9 × 2 = 16(kg)이고, 나머지는 72 − 16 = 56(kg)입니다.`) +
    p(`밥을 지어 먹은 쌀은 56의 ${f(1, 4)}이므로 14kg입니다.`) +
    p("남은 쌀은 56 − 14 = 42(kg)입니다."));

  add(88, 13, "남학생과 여학생 수의 조건으로 4학년 전체 학생 수 구하기",
    p(`어느 학교의 4학년 남학생은 4학년 전체의 ${f(4, 7)}보다 12명이 적고, 4학년 여학생은 4학년 전체의 ${f(2, 7)}보다 61명이 많습니다. 4학년 전체 학생 수를 구하세요.`),
    "343명",
    p(`남학생 + 여학생 = 전체이므로 전체의 ${f(4, 7)} + ${f(2, 7)} = ${f(6, 7)}에서 12명을 빼고 61명을 더하면 전체가 됩니다.`) +
    p(`61 − 12 = 49(명)이 전체의 ${f(1, 7)}입니다.`) +
    p("따라서 4학년 전체 학생 수는 49 × 7 = 343(명)입니다."));

  add(88, 14, "우유를 세 번에 나누어 마시고 남은 양으로 처음 양 구하기",
    p(`축복이는 첫 번째 입에 컵에 담긴 우유의 ${f(1, 3)}을 마시고, 두 번째 입에 남은 우유의 ${f(1, 4)}을 마시고, 세 번째 입에 남은 우유의 ${f(1, 2)}를 마셨더니 45mL가 남았다고 합니다. 컵에 처음 담겼던 우유는 몇 mL인가요?`),
    "180mL",
    p(`첫 번째 입 뒤에는 처음의 ${f(2, 3)}가 남고, 두 번째 입 뒤에는 그 ${f(3, 4)}이 남고, 세 번째 입 뒤에는 그 ${f(1, 2)}이 남습니다.`) +
    p(`남은 우유는 처음의 ${f(2, 3)} × ${f(3, 4)} × ${f(1, 2)} = ${f(1, 4)}입니다.`) +
    p(`처음의 ${f(1, 4)}이 45mL이므로 처음 우유는 45 × 4 = 180(mL)입니다.`));

  add(88, 15, "날마다 남은 감귤의 일부를 딴 뒤 처음 감귤 수 구하기",
    p(`첫째 날은 감귤나무에 열린 감귤의 ${f(1, 10)}을 따고 둘째 날에는 남은 감귤의 ${f(1, 9)}, 셋째 날은 남은 감귤의 ${f(1, 8)}, 넷째 날은 남은 감귤의 ${f(1, 7)}, …, 아홉째 날은 남은 감귤의 ${f(1, 2)}을 따고 나니 10개의 감귤이 나무에 남아있었습니다. 첫째 날 감귤나무에는 모두 몇 개의 감귤이 열려 있었겠습니까?`),
    "100개",
    p(`매일 따고 남는 감귤은 전날 남은 감귤의 ${f(9, 10)}, ${f(8, 9)}, ${f(7, 8)}, ${f(6, 7)}, …, ${f(1, 2)}입니다.`) +
    p(`아홉째 날까지 남은 감귤은 처음의 ${f(9, 10)} × ${f(8, 9)} × ${f(7, 8)} × ${f(6, 7)} × ${f(5, 6)} × ${f(4, 5)} × ${f(3, 4)} × ${f(2, 3)} × ${f(1, 2)}입니다. 분자와 분모가 차례로 약분되어 처음의 ${f(1, 10)}이 됩니다.`) +
    p(`처음의 ${f(1, 10)}이 10개이므로 처음 감귤은 10 × 10 = 100(개)입니다.`));

  add(88, 16, "물통의 물을 주전자와 컵으로 옮긴 관계로 물통의 컵 수 구하기",
    p(`물통에 물이 가득 들어 있습니다. 이 물의 ${f(1, 3)}을 주전자에 부었더니 주전자가 가득 차고, 주전자의 물을 한 개의 컵에 가득 부었더니 주전자에는 ${f(4, 5)}만큼의 물이 남았습니다. 물통에는 몇 컵의 물이 들어가겠습니까?`),
    "15컵",
    p(`주전자의 물을 컵 한 개에 부었더니 ${f(4, 5)}가 남았으므로 컵 한 개의 물은 주전자의 ${f(1, 5)}입니다. 따라서 주전자에는 5컵이 들어갑니다.`) +
    p(`물통의 물의 ${f(1, 3)}이 주전자 한 개를 채우므로 물통에는 주전자 3개만큼의 물이 들어 있습니다.`) +
    p("물통에 들어가는 물은 5 × 3 = 15(컵)입니다."));

  // =====================================================================
  // PDF 89쪽 (인쇄 100쪽) 1. 분수의 이해 → 2. 분수의 종류
  // =====================================================================
  add(89, 17, "세 명이 모은 카드 수 구하기",
    p("규원, 지수, 민하가 포켓몬 카드를 모았습니다. 세 명이 모은 포켓몬 카드는 모두 몇 장인가요?") +
    `<ul style="border:1px solid #222;margin:8px 0;padding:8px 12px 8px 26px;list-style:none"><li>▶ 규원이가 모은 카드는 지수가 모은 카드의 ${f(3, 5)}이다.</li><li>▶ 지수는 규원이보다 24장의 카드를 더 모았다.</li><li>▶ 민하가 모은 카드는 규원이가 모은 카드의 2배보다 24장 적다.</li></ul>`,
    "144장",
    p(`규원이는 지수의 ${f(3, 5)}이므로 지수보다 지수의 ${f(2, 5)}만큼 적습니다. 이것이 24장이므로 지수의 ${f(1, 5)}은 12장이고 지수는 12 × 5 = 60(장)입니다.`) +
    p(`규원이는 60 − 24 = 36(장)입니다. (지수의 ${f(3, 5)}은 36장입니다.)`) +
    p("민하는 36 × 2 − 24 = 48(장)입니다.") +
    p("세 명이 모은 카드는 60 + 36 + 48 = 144(장)입니다."));

  add(89, 18, "사탕을 나누어 준 뒤 모두 같아졌을 때 처음 개수 구하기",
    p(`연희는 자기가 갖고 있는 사탕의 ${f(9, 26)}를 소희에게 주고, 다시 소희는 자기가 갖고 있는 사탕 중에서 10개를 원희에게 주면 세 사람은 모두 똑같이 34개의 사탕을 갖게 됩니다. 소희가 처음에 갖고 있던 사탕은 모두 몇 개인가요?`),
    "26개",
    p(`연희는 사탕의 ${f(9, 26)}를 주고 ${f(17, 26)}이 남아 34개가 되었으므로, 연희의 ${f(1, 26)}은 2개이고 처음 사탕은 52개, 소희에게 준 사탕은 18개입니다.`) +
    p("소희는 원희에게 10개를 주고 34개가 되었으므로, 10개를 주기 전에는 44개였습니다.") +
    p("44개는 처음 사탕에 연희가 준 18개를 더한 수이므로 소희가 처음에 갖고 있던 사탕은 44 − 18 = 26(개)입니다."));

  add(89, 19, "안경을 낀 학생 수의 분수 관계로 안경을 안 낀 여학생 수 구하기",
    p(`우진이네 반 여학생 수는 남학생 수의 ${f(4, 5)}이고, 반에서 안경을 낀 남학생 수는 안경을 낀 여학생 수의 ${f(3, 4)}입니다. 남학생의 ${f(3, 10)}이 안경을 꼈고, 안경을 안 낀 남학생이 14명일 때, 안경을 안 낀 여학생 수는 몇 명인가요?`),
    "8명",
    p(`안경을 안 낀 남학생은 남학생의 ${f(7, 10)}이고 14명이므로 남학생의 ${f(1, 10)}은 2명, 남학생은 20명입니다.`) +
    p("안경을 낀 남학생은 20 − 14 = 6(명)입니다.") +
    p(`안경을 낀 남학생이 안경을 낀 여학생의 ${f(3, 4)}이므로 안경을 낀 여학생은 6 ÷ 3 × 4 = 8(명)입니다.`) +
    p(`여학생은 20의 ${f(4, 5)}인 16명이므로 안경을 안 낀 여학생은 16 − 8 = 8(명)입니다.`));

  add(89, 20, "★Jump★ 막대가 물 위로 올라온 분수로 물의 깊이 구하기",
    p(`★Jump★ 세 개의 막대 ㉮, ㉯, ㉰의 길이의 합은 960cm입니다. 이 세 개의 막대를 깊이가 일정한 수영장에 수직으로 세웠더니 막대 ㉮의 ${f(3, 4)}, 막대 ㉯의 ${f(4, 5)}, 막대 ㉰의 ${f(5, 6)}가 수면 위로 올라왔습니다. 이 수영장의 물의 깊이를 구하세요.`),
    "64cm",
    p(`수면 위로 올라온 부분이 막대의 ${f(3, 4)}이므로 물속에 잠긴 부분은 막대 ㉮의 ${f(1, 4)}입니다. 마찬가지로 물속에 잠긴 부분은 막대 ㉯의 ${f(1, 5)}, 막대 ㉰의 ${f(1, 6)}입니다.`) +
    p("물의 깊이는 모두 같으므로 물의 깊이를 1로 보면 막대 ㉮는 4, 막대 ㉯는 5, 막대 ㉰는 6입니다.") +
    p("세 막대의 길이의 합은 4 + 5 + 6 = 15이므로 15가 960cm입니다. 물의 깊이 1은 960 ÷ 15 = 64(cm)입니다."));

  // 2. 분수의 종류
  add(89, 21, "여러 분수에서 진분수·가분수·대분수 찾기",
    p("다음의 분수들을 보고 물음에 답하세요.") +
    BOX(`${f(3, 7)}, ${f(6, 5)}, ${m(1, 5, 8)}, ${f(10, 10)}, ${m(2, 2, 3)}, ${f(6, 9)}, ${m(8, 1, 4)}, ${f(19, 17)}, ${f(3, 6)}`) +
    p("(1) 진분수를 모두 찾으세요.") + p("(2) 가분수를 모두 찾으세요.") + p("(3) 대분수를 모두 찾으세요."),
    `(1) 3/7, 6/9, 3/6 (2) 6/5, 10/10, 19/17 (3) 1 5/8, 2 2/3, 8 1/4`,
    p("진분수는 분자가 분모보다 작은 분수, 가분수는 분자가 분모와 같거나 큰 분수, 대분수는 자연수와 진분수로 이루어진 분수입니다.") +
    p(`(1) 진분수: ${f(3, 7)}, ${f(6, 9)}, ${f(3, 6)}`) +
    p(`(2) 가분수: ${f(6, 5)}, ${f(10, 10)}, ${f(19, 17)}`) +
    p(`(3) 대분수: ${m(1, 5, 8)}, ${m(2, 2, 3)}, ${m(8, 1, 4)}`));

  add(89, 22, "주어진 분수 중 가분수의 개수 구하기",
    p("다음에서 가분수는 모두 몇 개인가요?") + BOX(`${f(1, 4)}, ${f(5, 5)}, ${f(7, 6)}, ${m(1, 2, 7)}, ${f(10, 8)}`),
    "3개",
    p(`분자가 분모와 같거나 분모보다 큰 분수가 가분수입니다. ${f(5, 5)}, ${f(7, 6)}, ${f(10, 8)}이 가분수입니다.`) +
    p(`${f(1, 4)}은 진분수이고 ${m(1, 2, 7)}는 대분수입니다. 따라서 가분수는 3개입니다.`));

  {
    const card = (x, y, n) => `<rect x="${x - 12}" y="${y - 14}" width="24" height="28" fill="#fff" stroke="#222" stroke-width="1.2"/>` + tx(x, y + 6, n, 17);
    const bag = sv("190 170 220 250", 250, "여러 장의 수 카드가 들어 있는 주머니",
      `<path d="M287 252C250 262 222 290 216 330C210 375 230 405 270 412L350 412C385 405 400 375 392 330C386 288 362 262 328 252" stroke-width="1.5"/>` +
      `<path d="M287 252L293 240M328 252L322 240M291 246Q308 252 324 246" stroke-width="1.3"/>` +
      `<path d="M293 240C272 228 258 208 252 190C272 194 290 208 302 228M322 240C345 230 366 214 386 206C376 224 352 238 322 240" stroke-width="1.3"/>` +
      card(245, 302, 2) + card(283, 281, 3) + card(330, 311, 5) + card(368, 334, 9) + card(289, 327, 7) + card(243, 361, 4) + card(288, 382, 6) + card(328, 369, 13));
    add(89, 23, "수 카드 2장으로 3보다 큰 가분수 만들기",
      p("다음 주머니 속에서 수 카드 2장을 뽑아 분수를 만들 때, 3보다 큰 가분수는 모두 몇 개나 만들 수 있나요?") + bag,
      "5개",
      p(`카드는 2, 3, 4, 5, 6, 7, 9, 13입니다. 분모를 정해 놓고 3보다 크려면 분자가 (분모 × 3)보다 커야 합니다.`) +
      p(`분모가 2이면 분자는 6보다 큰 7, 9, 13 → ${f(7, 2)}, ${f(9, 2)}, ${f(13, 2)} (3개)`) +
      p(`분모가 3이면 분자는 9보다 큰 13 → ${f(13, 3)} (1개)`) +
      p(`분모가 4이면 분자는 12보다 큰 13 → ${f(13, 4)} (1개)`) +
      p("분모가 5 이상이면 분자가 15보다 커야 하는데 그런 카드는 없습니다. 따라서 모두 3 + 1 + 1 = 5(개)입니다."));
  }

  {
    const S = 70, gap = 18, x0 = 10, y0 = 10;
    const sqr = (i, shade) => {
      const x = x0 + i * (S + gap), y = y0, cx = x + S / 2, cy = y + S / 2;
      let s = "";
      if (shade === "all") s += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="#cfcfcf" stroke="none"/>`;
      else s += `<polygon points="${x},${y + S} ${x + S},${y + S} ${cx},${cy}" fill="#cfcfcf" stroke="none"/><polygon points="${x},${y} ${x},${y + S} ${cx},${cy}" fill="#cfcfcf" stroke="none"/><polygon points="${x + S},${y} ${x + S},${y + S} ${cx},${cy}" fill="#cfcfcf" stroke="none"/>`;
      s += `<rect x="${x}" y="${y}" width="${S}" height="${S}" stroke-width="1.6"/>`;
      s += dl(x, y, x + S, y + S, 1.1) + dl(x + S, y, x, y + S, 1.1);
      return s;
    };
    add(89, 24, "색칠한 부분을 대분수와 가분수로 나타내기",
      p("색칠한 부분을 대분수와 가분수로 나타내세요.") +
      sv("0 0 290 92", 300, "대각선으로 4등분한 정사각형 3개 중 처음 2개는 모두, 세 번째는 위쪽 한 칸만 빼고 색칠한 그림", sqr(0, "all") + sqr(1, "all") + sqr(2, "three")),
      "대분수 2 3/4, 가분수 11/4",
      p("정사각형 한 개를 똑같이 4칸으로 나누었으므로 한 칸은 전체 한 개의 " + f(1, 4) + "입니다.") +
      p(`색칠한 부분은 처음 2개는 모두 색칠했고, 세 번째 정사각형은 4칸 중 3칸을 색칠했으므로 대분수로는 ${m(2, 3, 4)}입니다.`) +
      p(`색칠한 칸을 모두 세면 4 + 4 + 3 = 11(칸)이므로 가분수로는 ${f(11, 4)}입니다.`));
  }

  {
    const R0 = 30, ccy = 40;
    const cx = i => 40 + i * 78;
    const pt = (cx0, a) => [cx0 + R0 * Math.sin(a * Math.PI / 180), ccy - R0 * Math.cos(a * Math.PI / 180)];
    const circ = (i, shaded) => {
      const c = cx(i);
      let s = "";
      if (shaded === 8) s += `<circle cx="${c}" cy="${ccy}" r="${R0}" fill="#cfcfcf" stroke-width="1.6"/>`;
      else {
        s += `<circle cx="${c}" cy="${ccy}" r="${R0}" stroke-width="1.6"/>`;
        // 색칠: 가운데에서 12시 방향 기준 시계 반대 방향으로 3칸(270°~360°, 225°~270°)
        const a = pt(c, 360), b = pt(c, 225);
        s += `<path d="M${c} ${ccy} L${a[0]} ${a[1]} A${R0} ${R0} 0 0 0 ${b[0]} ${b[1]} Z" fill="#cfcfcf" stroke="none"/>`;
        s += `<circle cx="${c}" cy="${ccy}" r="${R0}" stroke-width="1.6"/>`;
      }
      for (let k = 0; k < 4; k += 1) {
        const a1 = pt(c, k * 45), a2 = pt(c, k * 45 + 180);
        if (shaded === 8) s += ln(a1[0], a1[1], a2[0], a2[1], 1);
        else {
          // 반지름 8개: 색칠한 칸의 경계는 실선, 나머지는 점선
          for (const ang of [k * 45, k * 45 + 180]) {
            const e = pt(c, ang);
            const solid = ang >= 225 || ang === 0;
            s += solid ? ln(c, ccy, e[0], e[1], 1) : dl(c, ccy, e[0], e[1], 1);
          }
        }
      }
      return s;
    };
    add(90, 25, "색칠한 원의 부분을 대분수와 가분수로 나타내기",
      p("색칠한 부분을 대분수와 가분수로 각각 나타내세요.") +
      sv("0 0 400 80", 420, "8등분한 원 5개 중 4개는 모두, 마지막은 3칸을 색칠한 그림", [0, 1, 2, 3].map(i => circ(i, 8)).join("") + circ(4, 3)),
      "대분수 4 3/8, 가분수 35/8",
      p(`원 한 개가 똑같이 8칸으로 나뉘어 있으므로 한 칸은 원 한 개의 ${f(1, 8)}입니다.`) +
      p(`원 4개는 모두 색칠했고 마지막 원은 8칸 중 3칸을 색칠했으므로 대분수로는 ${m(4, 3, 8)}입니다.`) +
      p(`색칠한 칸은 모두 8 × 4 + 3 = 35(칸)이므로 가분수로는 ${f(35, 8)}입니다.`));
  }

  {
    const X0 = 30, W = 51 * 3 / 3; // 한 칸 = 51
    const unit = 51, bx = i => 25 + i * unit;
    let s = ln(bx(0), 40, bx(15), 40, 1.5);
    for (let i = 0; i <= 15; i += 1) s += ln(bx(i), i % 5 === 0 ? 31 : 34, bx(i), 46, i % 5 === 0 ? 1.5 : 1.2);
    for (const [i, n] of [[0, 3], [5, 4], [10, 5], [15, 6]]) s += tx(bx(i), 66, n, 17);
    // ㉠은 3과 4 사이(3에서 2칸), ㉡은 5와 6 사이(5에서 4칸)
    const arrow = (x, label) => ln(x, 72, x, 48, 1.3) + `<polygon points="${x},44 ${x - 3.5},51 ${x + 3.5},51" fill="#222" stroke="none"/>` + tx(x, 92, label, 15);
    s += arrow(bx(2), "㉠") + arrow(bx(14), "㉡");
    add(90, 26, "수직선에서 가리키는 수를 대분수로 나타내기",
      p("다음 수직선의 ㉠과 ㉡이 가리키는 수를 각각 대분수로 나타내세요.") + sv("0 14 800 92", 560, "3부터 6까지 5칸씩 나눈 수직선에서 ㉠과 ㉡이 가리키는 위치", s),
      "㉠ 3 2/5, ㉡ 5 4/5",
      p(`3과 4 사이, 5와 6 사이는 각각 똑같이 5칸으로 나뉘어 있으므로 작은 눈금 한 칸은 ${f(1, 5)}입니다.`) +
      p(`㉠은 3에서 2칸 더 간 곳이므로 ${m(3, 2, 5)}입니다.`) +
      p(`㉡은 5에서 4칸 더 간 곳이므로 ${m(5, 4, 5)}입니다.`));
  }

  add(90, 27, "분모가 4인 가분수 중 가장 작은 분수 쓰기",
    p("분모가 4인 가분수 중에서 가장 작은 분수를 쓰세요."),
    "4/4",
    p("가분수는 분자가 분모와 같거나 분모보다 큽니다.") +
    p(`분모가 4인 가분수는 ${f(4, 4)}, ${f(5, 4)}, ${f(6, 4)}, …이고 이 중 가장 작은 분수는 ${f(4, 4)}입니다.`));

  add(90, 28, "7보다 크고 10보다 작은 분모가 4인 대분수의 개수 구하기",
    p("7보다 크고 10보다 작은 분수 중에서 분모가 4인 대분수는 모두 몇 개인가요?"),
    "9개",
    p(`대분수의 자연수 부분은 7, 8, 9이고, 분수 부분은 분모가 4인 진분수 ${f(1, 4)}, ${f(2, 4)}, ${f(3, 4)}입니다.`) +
    p("자연수 부분 3가지에 분수 부분 3가지를 짝지으면 3 × 3 = 9(개)입니다."));

  add(90, 29, "4보다 크고 5보다 작은 대분수 중 분모와 분자의 합이 9인 수 구하기",
    p("4보다 크고 5보다 작은 대분수 중에서 분모와 분자의 합이 9인 대분수를 모두 구하세요."),
    "4 1/8, 4 2/7, 4 3/6, 4 4/5",
    p("4보다 크고 5보다 작은 대분수의 자연수 부분은 4입니다.") +
    p("분수 부분은 진분수이므로 분자가 분모보다 작고, 분모와 분자의 합이 9인 경우를 찾습니다.") +
    p(`분자가 1, 2, 3, 4일 때 분모는 8, 7, 6, 5이므로 ${m(4, 1, 8)}, ${m(4, 2, 7)}, ${m(4, 3, 6)}, ${m(4, 4, 5)}입니다.`));

  add(90, 30, "두 분수 사이에 있는 자연수의 합 구하기",
    p(`${f(64, 5)}와 ${f(100, 6)} 사이에 있는 자연수의 합을 구하세요.`),
    "58",
    p(`${f(64, 5)} = ${m(12, 4, 5)}이고 ${f(100, 6)} = ${m(16, 4, 6)}입니다.`) +
    p(`${m(12, 4, 5)}보다 크고 ${m(16, 4, 6)}보다 작은 자연수는 13, 14, 15, 16입니다.`) +
    p("따라서 합은 13 + 14 + 15 + 16 = 58입니다."));

  add(90, 31, "수 카드 2장으로 만들 수 있는 진분수의 개수 구하기",
    p("5장의 수 카드 ⑩, ⑪, ⑫, ⑬, ⑭ 중에서 2장을 뽑아 만들 수 있는 진분수는 모두 몇 개인가요?"),
    "10개",
    p("진분수는 분자가 분모보다 작아야 하므로 뽑은 두 수 중 작은 수를 분자, 큰 수를 분모로 합니다.") +
    p("두 수를 뽑는 방법은 5장 중 2장이므로 10가지이고, 한 번 뽑을 때마다 진분수가 1개 만들어집니다.") +
    p(`${f(10, 11)}, ${f(10, 12)}, ${f(10, 13)}, ${f(10, 14)}, ${f(11, 12)}, ${f(11, 13)}, ${f(11, 14)}, ${f(12, 13)}, ${f(12, 14)}, ${f(13, 14)} → 10개`));

  add(90, 32, "수 카드 2장으로 만들 수 있는 가분수의 개수 구하기",
    p(`수 카드 ${[4, 5, 7, 8, 9].map(n => sq(n)).join("")}가 각각 한 장씩 있습니다. 그 중 두 장을 골라 만들 수 있는 가분수는 모두 몇 개인가요?`),
    "10개",
    p("카드의 수가 모두 다르므로 두 수 중 큰 수를 분자, 작은 수를 분모로 하면 가분수가 됩니다.") +
    p(`분모가 4이면 ${f(5, 4)}, ${f(7, 4)}, ${f(8, 4)}, ${f(9, 4)} (4개), 분모가 5이면 ${f(7, 5)}, ${f(8, 5)}, ${f(9, 5)} (3개), 분모가 7이면 ${f(8, 7)}, ${f(9, 7)} (2개), 분모가 8이면 ${f(9, 8)} (1개)입니다.`) +
    p("모두 4 + 3 + 2 + 1 = 10(개)입니다."));

  // =====================================================================
  // PDF 91쪽 (인쇄 102쪽)
  // =====================================================================
  add(91, 33, "수 카드 3장으로 만든 가장 큰 대분수와 가장 작은 대분수 쓰기",
    p(`수 카드 ${[2, 3, 6, 7, 9].map(n => sq(n)).join("")}가 각각 한 장씩 있습니다. 그 중 세 장을 골라 만들 수 있는 가장 큰 대분수와 가장 작은 대분수를 각각 쓰세요.`),
    "가장 큰 대분수 9 6/7, 가장 작은 대분수 2 3/9",
    p("대분수는 (자연수) + (진분수)이므로 카드 한 장은 자연수 부분, 두 장은 분수 부분(분자 < 분모)에 씁니다.") +
    p(`가장 큰 대분수: 자연수 부분에 가장 큰 수 9를 쓰고, 남은 카드 2, 3, 6, 7로 가장 큰 진분수 ${f(6, 7)}을 만듭니다. → ${m(9, 6, 7)}`) +
    p(`가장 작은 대분수: 자연수 부분에 가장 작은 수 2를 쓰고, 남은 카드 3, 6, 7, 9로 가장 작은 진분수 ${f(3, 9)}를 만듭니다. → ${m(2, 3, 9)}`));

  add(91, 34, "조건을 만족하는 ㉠/㉡이 가분수가 되는 경우의 수 구하기",
    p(`자연수 ㉠과 ㉡이 다음 조건을 만족할 때 ${f("㉠", "㉡")}이 가분수가 되는 경우는 모두 몇 가지인가요?`) +
    `<div style="text-align:center;margin:6px 0">1 &lt; ㉠ &lt; 8, 4 &lt; ㉡ &lt; 7</div>`,
    "5가지",
    p("㉠은 2, 3, 4, 5, 6, 7이고 ㉡은 5, 6입니다. 가분수이려면 분자 ㉠이 분모 ㉡과 같거나 커야 합니다.") +
    p("㉡이 5이면 ㉠은 5, 6, 7 (3가지), ㉡이 6이면 ㉠은 6, 7 (2가지)입니다.") +
    p("따라서 모두 3 + 2 = 5(가지)입니다."));

  add(91, 35, "조건을 만족하는 ㉡/㉠이 진분수가 되는 경우의 수 구하기",
    p(`자연수 ㉠과 ㉡이 다음 조건을 만족할 때 ${f("㉡", "㉠")}이 진분수가 되는 경우는 모두 몇 가지인가요?`) +
    `<div style="text-align:center;margin:6px 0">11 &lt; ㉠ &lt; 16, 9 &lt; ㉡ &lt; 13</div>`,
    "11가지",
    p("㉠은 12, 13, 14, 15이고 ㉡은 10, 11, 12입니다. 진분수이려면 분자 ㉡이 분모 ㉠보다 작아야 합니다.") +
    p("㉠이 12이면 ㉡은 10, 11 (2가지), ㉠이 13, 14, 15이면 ㉡은 각각 10, 11, 12 (3가지씩)입니다.") +
    p("따라서 모두 2 + 3 + 3 + 3 = 11(가지)입니다."));

  add(91, 36, "분모와 분자의 합과 차로 진분수 구하기",
    p("분모와 분자의 합이 50이고 분모와 분자의 차가 6인 진분수를 구하세요."),
    "22/28",
    p("진분수는 분모가 분자보다 크므로 분모가 분자보다 6 큽니다.") +
    p("분모 + 분자 = 50이고 분모 − 분자 = 6이므로 분모는 (50 + 6) ÷ 2 = 28, 분자는 (50 − 6) ÷ 2 = 22입니다.") +
    p(`따라서 구하는 진분수는 ${f(22, 28)}입니다.`));

  add(91, 37, "조건에 맞는 분모가 15인 진분수의 개수 구하기",
    p("다음 조건을 만족하는 진분수는 모두 몇 개인가요?") +
    `<ul style="border:1px solid #222;border-radius:4px;margin:8px 0;padding:8px 12px 8px 26px;list-style:none"><li>■ 분모가 15이다.</li><li>■ 분모에 5를 곱하고 분자에 7을 곱하면 가분수가 된다.</li></ul>`,
    "4개",
    p("분모에 5를 곱하면 15 × 5 = 75입니다. 분자에 7을 곱한 수가 75와 같거나 커야 가분수입니다.") +
    p("분자 × 7 ≥ 75에서 분자는 11 이상입니다. (10 × 7 = 70은 75보다 작습니다.)") +
    p(`진분수이므로 분자는 15보다 작아야 하므로 분자는 11, 12, 13, 14이고 ${f(11, 15)}, ${f(12, 15)}, ${f(13, 15)}, ${f(14, 15)}로 모두 4개입니다.`));

  add(91, 38, "분모와 분자의 범위 조건을 만족하는 가분수의 개수 구하기",
    p("주어진 조건을 모두 만족하는 가분수는 몇 개인가요?") +
    `<div style="margin:4px 0 4px 8px">- 분모가 8보다 크고 12보다 작다.<br>- 분자는 15보다 작다.</div>`,
    "15개",
    p("분모는 9, 10, 11이고 분자는 14 이하입니다. 가분수이므로 분자는 분모와 같거나 커야 합니다.") +
    p("분모가 9이면 분자는 9부터 14까지 6개, 분모가 10이면 10부터 14까지 5개, 분모가 11이면 11부터 14까지 4개입니다.") +
    p("모두 6 + 5 + 4 = 15(개)입니다."));

  add(91, 39, "주스를 컵에 나누어 담을 때 필요한 컵의 수 구하기",
    p(`토마토 주스 ${m(6, 4, 5)}L가 병에 담겨져 있습니다. 이 주스를 ${f(1, 5)}L씩 컵에 나누어 담으려고 합니다. 모두 몇 개의 컵에 나누어 담을 수 있나요?`),
    "34개",
    p(`${m(6, 4, 5)} = ${f(34, 5)}이므로 ${f(1, 5)}L가 34개 모인 양입니다.`) +
    p(`${f(1, 5)}L씩 컵에 담으면 34개의 컵에 나누어 담을 수 있습니다.`));

  add(91, 40, "주스를 매일 마시면 며칠 동안 마실 수 있는지 구하기",
    p(`정민이는 ${m(1, 6, 11)}L짜리 주스를 두 병 사서 매일 아침 ${f(1, 11)}L씩 마신다고 합니다. 며칠 동안 마시면 주스를 또 사러 가야 하나요?`),
    "34일",
    p(`${m(1, 6, 11)} = ${f(17, 11)}이므로 두 병은 ${f(17, 11)} × 2 = ${f(34, 11)}(L)입니다.`) +
    p(`${f(34, 11)}L는 ${f(1, 11)}L가 34개 모인 양이므로 매일 ${f(1, 11)}L씩 마시면 34일 동안 마실 수 있습니다. 따라서 34일 동안 마시면 주스를 또 사러 가야 합니다.`));

  // =====================================================================
  // PDF 92쪽 (인쇄 103쪽) 3. 가분수와 대분수
  // =====================================================================
  add(92, 41, "대분수로 나타낸 값으로 가분수 구하기",
    p(`어떤 가분수를 대분수로 나타내었더니 ${m(9, 1, 8)}이었습니다. 이 가분수를 구하세요.`),
    "73/8",
    p(`${m(9, 1, 8)}은 9와 ${f(1, 8)}의 합입니다. 9 = ${f(72, 8)}이므로 ${f(72, 8)} + ${f(1, 8)} = ${f(73, 8)}입니다.`) +
    p(`따라서 이 가분수는 ${f(73, 8)}입니다.`));

  add(92, 42, "대분수가 단위분수의 몇 배인지 구하기",
    p(`${m(3, 3, 7)}은 ${f(1, 7)}의 몇 배인가요?`),
    "24배",
    p(`${m(3, 3, 7)} = ${f(24, 7)}이고 ${f(24, 7)}은 ${f(1, 7)}이 24개 모인 수입니다.`) +
    p(`따라서 ${m(3, 3, 7)}은 ${f(1, 7)}의 24배입니다.`));

  add(92, 43, "분자를 분모로 나눈 몫과 나머지로 가분수 구하기",
    p(`어떤 가분수 ${f(31, "□")}이 있습니다. 이 분수의 분자 31을 분모로 나누었더니 몫이 4이고 나머지는 3이 되었습니다. 어떤 가분수를 구하세요.`),
    "31/7",
    p("분모를 □라고 하면 31 ÷ □ = 4 … 3입니다.") +
    p("□ × 4 + 3 = 31이므로 □ × 4 = 28, □ = 7입니다.") +
    p(`따라서 어떤 가분수는 ${f(31, 7)}입니다.`));

  add(92, 44, "가분수를 대분수로 나타낸 식에서 ㉠ 구하기",
    p(`${f(99, "㉠")}을 대분수로 나타내면 ${m(12, 3, "㉠")}입니다. ㉠에 알맞은 수를 구하세요.`),
    "8",
    p(`${m(12, 3, "㉠")}을 가분수로 나타내면 분자는 12 × ㉠ + 3이므로 12 × ㉠ + 3 = 99입니다.`) +
    p("12 × ㉠ = 96이므로 ㉠ = 8입니다."));

  add(92, 45, "몫과 나머지로 가분수를 구해 대분수로 나타내기",
    p("분모가 12인 가분수의 분자를 17로 나누었더니 몫이 5이고, 나머지가 8이었습니다. 이 가분수를 대분수로 나타내세요."),
    "7 9/12",
    p("분자는 17 × 5 + 8 = 93이므로 가분수는 " + f(93, 12) + "입니다.") +
    p(`93 ÷ 12 = 7 … 9이므로 대분수로 나타내면 ${m(7, 9, 12)}입니다.`));

  add(92, 46, "분모와 분자의 합과 나눗셈 결과로 대분수 구하기",
    p("분모와 분자의 합이 50이고, 분자를 분모로 나누면 몫이 3, 나머지가 6인 가분수가 있습니다. 이 가분수를 대분수로 나타내세요."),
    "3 6/11",
    p("분자 = 분모 × 3 + 6이므로 분모 + 분자 = 분모 × 4 + 6 = 50입니다.") +
    p("분모 × 4 = 44이므로 분모는 11, 분자는 50 − 11 = 39입니다.") +
    p(`가분수는 ${f(39, 11)}이고 대분수로 나타내면 ${m(3, 6, 11)}입니다.`));

  add(92, 47, "대분수를 가분수로 나타내어 같은 수를 뺀 뒤의 합으로 뺀 수 구하기",
    p(`대분수 ${m(4, 11, 13)}을 가분수로 나타내어 분모와 분자에서 같은 수를 뺐더니 분모와 분자의 합이 52가 되었습니다. 분모와 분자에서 뺀 수는 얼마인가요?`),
    "12",
    p(`${m(4, 11, 13)} = ${f(63, 13)}이므로 분모와 분자의 합은 13 + 63 = 76입니다.`) +
    p("분모와 분자에서 같은 수를 하나씩 뺐으므로 합은 뺀 수의 2배만큼 줄어듭니다. 76 − 52 = 24입니다.") +
    p("따라서 뺀 수는 24 ÷ 2 = 12입니다."));

  add(92, 48, "가분수로 나타낸 값으로 대분수를 만든 네 숫자 구하기",
    p(`4개의 숫자를 한 번씩 모두 사용하여 대분수를 만든 후 대분수를 가분수로 나타내었더니 ${f(248, 9)}가 되었습니다. 사용한 4개의 숫자를 작은 수부터 차례대로 쓰세요.`),
    "2, 5, 7, 9",
    p(`가분수의 분모 9는 대분수의 분모와 같고, 분자 248 = (자연수 부분) × 9 + (진분수의 분자)입니다.`) +
    p("248 ÷ 9 = 27 … 5이므로 자연수 부분은 27, 진분수의 분자는 5입니다.") +
    p(`대분수는 ${m(27, 5, 9)}이고, 사용한 숫자는 2, 7, 5, 9이므로 작은 수부터 쓰면 2, 5, 7, 9입니다.`));

  // =====================================================================
  // PDF 93쪽 (인쇄 104쪽)
  // =====================================================================
  add(93, 49, "잘못 나타낸 가분수와 바르게 나타낸 가분수의 분자의 합 구하기",
    p(`효주는 대분수 ${m(13, 7, 8)}을 가분수로 나타내었습니다. 그런데 잘못하여 자연수 부분을 14, 분자를 3으로 보고 나타내었습니다. 잘못하여 나타낸 가분수와 바르게 나타낸 가분수의 분자의 합을 구하세요.`),
    "226",
    p(`바르게 나타낸 가분수: ${m(13, 7, 8)} = ${f(13 * 8 + 7, 8)} = ${f(111, 8)}`) +
    p(`잘못 나타낸 가분수: 자연수 부분 14, 분자 3이므로 ${m(14, 3, 8)} = ${f(14 * 8 + 3, 8)} = ${f(115, 8)}`) +
    p("두 가분수의 분자의 합은 111 + 115 = 226입니다."));

  add(93, 50, "분모가 19이고 1 5/19보다 작은 가분수의 개수 구하기",
    p(`분모가 19인 분수 중에서 ${m(1, 5, 19)}보다 작은 가분수는 모두 몇 개인가요?`),
    "5개",
    p(`${m(1, 5, 19)} = ${f(24, 19)}입니다. 분모가 19인 가분수는 분자가 19 이상입니다.`) +
    p(`분자가 24보다 작은 19, 20, 21, 22, 23이므로 ${f(19, 19)}, ${f(20, 19)}, ${f(21, 19)}, ${f(22, 19)}, ${f(23, 19)}로 모두 5개입니다.`));

  add(93, 51, "자연수 부분이 4이고 분모가 13인 가장 큰 대분수를 가분수로 나타내기",
    p("자연수 부분이 4이고 분모가 13인 대분수 중에서 가장 큰 수를 가분수로 나타내세요."),
    "64/13",
    p(`분모가 13인 진분수 중 가장 큰 수는 ${f(12, 13)}이므로 가장 큰 대분수는 ${m(4, 12, 13)}입니다.`) +
    p(`가분수로 나타내면 ${f(4 * 13 + 12, 13)} = ${f(64, 13)}입니다.`));

  add(93, 52, "12보다 작은 분모가 6인 가장 큰 대분수를 가분수로 나타내기",
    p("12보다 작은 대분수 중에서 분모가 6인 가장 큰 대분수를 가분수로 나타내세요."),
    "71/6",
    p(`12보다 작은 대분수의 자연수 부분은 가장 큰 11이고, 분수 부분은 분모가 6인 가장 큰 진분수 ${f(5, 6)}입니다.`) +
    p(`가장 큰 대분수는 ${m(11, 5, 6)}이고 가분수로 나타내면 ${f(11 * 6 + 5, 6)} = ${f(71, 6)}입니다.`));

  add(93, 53, "우유를 1L들이 병에 나누어 담을 때 필요한 병의 수 구하기",
    p(`우유가 ${f(25, 8)}L 있습니다. 이 우유를 1L들이의 병에 모두 나누어 담으려면 병은 적어도 몇 개 필요한가요?`),
    "4개",
    p(`${f(25, 8)} = ${m(3, 1, 8)}이므로 우유는 3L보다 많고 4L보다 적습니다.`) +
    p("1L들이 병 3개에 가득 담고 남은 우유 " + f(1, 8) + "L도 병에 담아야 하므로 병은 적어도 4개 필요합니다."));

  add(93, 54, "수 카드 4장으로 식이 성립하도록 놓기",
    p("5장의 수 카드 중에서 4장을 뽑아 다음 식이 성립하도록 놓으려고 합니다. □ 안에 알맞은 수를 써넣으세요.") +
    `<div style="text-align:center;margin:8px 0">${[1, 2, 3, 4, 5].map(n => sq(n, true)).join("")}</div>` +
    `<div style="text-align:center;margin:8px 0;font-size:1.1em">${m("□", "□", "□")} = ${f("□", 3)}</div>`,
    "1 2/3 = 5/3 (왼쪽부터 1, 2, 3, 5)",
    p("오른쪽의 분모가 3이므로 왼쪽 대분수의 진분수 부분의 분모도 3이어야 하고, 같은 수를 두 번 쓸 수 없으므로 분모 □는 3입니다.") +
    p(`대분수 ${m("□", "□", 3)}을 가분수로 나타내면 분자는 (자연수 부분) × 3 + (분자)입니다.`) +
    p(`남은 카드 1, 2, 4, 5 중 자연수 부분 1, 분자 2일 때 1 × 3 + 2 = 5로 오른쪽 분자 5가 됩니다. 따라서 ${m(1, 2, 3)} = ${f(5, 3)}입니다. (자연수 부분이 2 이상이면 분자가 6 이상이 되어 카드에 없습니다.)`),
    { answerVisual: `<div style="text-align:center;margin:8px 0;font-size:1.1em">${m(1, 2, 3)} = ${f(5, 3)}</div>` });

  add(93, 55, "일정한 규칙으로 늘어놓은 분수에서 5 1/6의 순서 구하기",
    p(`${f(1, 6)}, ${f(2, 6)}, ${f(3, 6)}, ${f(4, 6)}, ${f(5, 6)}, 1, ${m(1, 1, 6)}, ${m(1, 2, 6)}, …와 같이 분수를 늘어놓을 때 ${m(5, 1, 6)}은 몇째 번의 수인가요?`),
    "31번째",
    p(`분자가 1씩 커지는 ${f(1, 6)}, ${f(2, 6)}, ${f(3, 6)}, …을 차례로 늘어놓은 것이므로 ${f("□", 6)}은 □번째 수입니다. (1 = ${f(6, 6)}은 6번째, ${m(1, 1, 6)} = ${f(7, 6)}은 7번째)`) +
    p(`${m(5, 1, 6)} = ${f(31, 6)}이므로 31번째 수입니다.`));

  add(93, 56, "□/9 = ㉮ ㉮/9일 때 ㉮에 알맞은 수 구하기",
    p(`□는 20보다 크고 50보다 작은 수입니다. ㉮에 알맞은 수를 모두 구하세요.`) +
    `<div style="text-align:center;margin:8px 0;font-size:1.1em">${f("□", 9)} = ${m("㉮", "㉮", 9)}</div>`,
    "3, 4",
    p(`${m("㉮", "㉮", 9)}를 가분수로 나타내면 분자는 ㉮ × 9 + ㉮ = ㉮ × 10이므로 □ = ㉮ × 10입니다.`) +
    p("□가 20보다 크고 50보다 작으므로 ㉮ × 10은 30, 40이어야 합니다. (㉮ × 10 = 20, 50은 해당하지 않습니다.)") +
    p(`따라서 ㉮는 3, 4이고 두 값 모두 분모 9보다 작아 진분수 ${f("㉮", 9)}를 만들 수 있습니다.`));

  // =====================================================================
  // PDF 94쪽 (인쇄 105쪽) 4. 분수의 크기 비교
  // =====================================================================
  add(94, 57, "1 6/8보다 작은 분수 고르기",
    p(`${m(1, 6, 8)}보다 작은 분수를 모두 고르세요.`) +
    `<div style="text-align:center;margin:8px 0">① ${f(19, 8)} &nbsp; ② ${f(23, 8)} &nbsp; ③ ${f(8, 8)} &nbsp; ④ ${f(15, 8)} &nbsp; ⑤ ${f(13, 8)}</div>`,
    "③, ⑤",
    p(`${m(1, 6, 8)} = ${f(14, 8)}입니다. 분모가 같으므로 분자를 비교합니다.`) +
    p(`분자가 14보다 작은 분수는 ③ ${f(8, 8)}, ⑤ ${f(13, 8)}입니다.`));

  add(94, 58, "대분수와 가분수의 크기 비교하기",
    p("두 분수의 크기를 비교하여 ○ 안에 >, <를 알맞게 써넣으세요.") +
    `<div style="text-align:center;margin:8px 0;font-size:1.1em">${m(3, 5, 9)} ○ ${f(30, 9)}</div>`,
    ">",
    p(`${f(30, 9)} = ${m(3, 3, 9)}입니다. 자연수 부분이 같으므로 분수 부분을 비교하면 ${f(5, 9)} > ${f(3, 9)}입니다.`) +
    p(`따라서 ${m(3, 5, 9)} > ${f(30, 9)}입니다.`));

  add(94, 59, "분모가 8인 분수 중 3/8보다 큰 진분수 구하기",
    p(`분모가 8인 분수 중에서 ${f(3, 8)}보다 큰 진분수를 모두 구하세요.`),
    "4/8, 5/8, 6/8, 7/8",
    p("분모가 8인 진분수는 분자가 8보다 작습니다.") +
    p(`그 중 ${f(3, 8)}보다 큰 분수는 분자가 3보다 큰 ${f(4, 8)}, ${f(5, 8)}, ${f(6, 8)}, ${f(7, 8)}입니다.`));

  add(94, 60, "분수를 큰 수부터 차례로 쓰기",
    p("큰 수부터 차례로 쓰세요.") +
    `<div style="text-align:center;margin:8px 0">${m(1, 4, 21)}, ${f(24, 21)}, 3, ${f(49, 21)}, ${m(2, 5, 21)}</div>`,
    "3, 49/21, 2 5/21, 1 4/21, 24/21",
    p(`분모를 21로 같게 하여 가분수로 나타내면 ${m(1, 4, 21)} = ${f(25, 21)}, 3 = ${f(63, 21)}, ${m(2, 5, 21)} = ${f(47, 21)}입니다.`) +
    p(`분자를 비교하면 63 > 49 > 47 > 25 > 24이므로 3, ${f(49, 21)}, ${m(2, 5, 21)}, ${m(1, 4, 21)}, ${f(24, 21)}의 순서입니다.`));

  add(94, 61, "무게 범위에서 분모가 7인 가분수의 분자의 합 구하기",
    p(`과일 가게에 있는 귤의 무게는 ${m(5, 4, 7)}kg보다 무겁고 ${m(6, 2, 7)}kg보다 가볍습니다. 귤의 무게를 분모가 7인 가분수로 나타낼 때 분자가 될 수 있는 수들의 합을 구하세요.`),
    "166",
    p(`${m(5, 4, 7)} = ${f(39, 7)}, ${m(6, 2, 7)} = ${f(44, 7)}입니다.`) +
    p(`귤의 무게는 ${f(39, 7)}kg보다 무겁고 ${f(44, 7)}kg보다 가벼우므로 분자는 40, 41, 42, 43이 될 수 있습니다.`) +
    p("분자의 합은 40 + 41 + 42 + 43 = 166입니다."));

  add(94, 62, "분모가 3이고 두 대분수 사이에 있는 대분수의 개수 구하기",
    p(`분모가 3인 대분수 중에서 ${m(2, 1, 3)}보다 크고 ${m(4, 2, 3)}보다 작은 대분수는 모두 몇 개인가요?`),
    "4개",
    p(`분모가 3인 대분수를 작은 수부터 늘어놓으면 ${m(2, 1, 3)}, ${m(2, 2, 3)}, ${m(3, 1, 3)}, ${m(3, 2, 3)}, ${m(4, 1, 3)}, ${m(4, 2, 3)}입니다.`) +
    p(`${m(2, 1, 3)}보다 크고 ${m(4, 2, 3)}보다 작은 수는 ${m(2, 2, 3)}, ${m(3, 1, 3)}, ${m(3, 2, 3)}, ${m(4, 1, 3)}로 모두 4개입니다.`));

  add(94, 63, "7 3/11보다 크고 8보다 작은 대분수 중 분모와 분자의 합이 20인 수 구하기",
    p(`${m(7, 3, 11)}보다 크고 8보다 작은 분모가 11인 대분수 중에서 분모와 분자의 합이 20인 대분수를 구하세요.`),
    "7 9/11",
    p("분모가 11이고 분모와 분자의 합이 20이므로 분자는 20 − 11 = 9입니다.") +
    p(`7보다 크고 8보다 작은 대분수의 자연수 부분은 7이므로 ${m(7, 9, 11)}입니다. ${m(7, 9, 11)} > ${m(7, 3, 11)}이므로 조건에 맞습니다.`));

  add(94, 64, "□/8이 4 7/8보다 작을 때 □에 들어갈 자연수의 개수 구하기",
    p("□ 안에 들어갈 알맞은 자연수는 모두 몇 개인가요?") +
    `<div style="text-align:center;margin:8px 0;font-size:1.1em">${f("□", 8)} &lt; ${m(4, 7, 8)}</div>`,
    "38개",
    p(`${m(4, 7, 8)} = ${f(39, 8)}입니다.`) +
    p(`${f("□", 8)} < ${f(39, 8)}에서 □는 39보다 작은 자연수이므로 1, 2, 3, …, 38입니다.`) +
    p("따라서 □ 안에 들어갈 수 있는 자연수는 모두 38개입니다."));

  // =====================================================================
  // PDF 95쪽 (인쇄 106쪽)
  // =====================================================================
  add(95, 65, "가분수가 대분수보다 클 때 ㉠에 들어갈 수의 합 구하기",
    p("㉠에 들어갈 수 있는 수의 합을 구하세요.") +
    BOX(`${f(47, 6)} &gt; ${m(7, "㉠", 6)}`),
    "10",
    p(`${f(47, 6)} = ${m(7, 5, 6)}입니다. ${m(7, 5, 6)} > ${m(7, "㉠", 6)}에서 ㉠은 5보다 작아야 합니다.`) +
    p(`㉠은 대분수의 분수 부분의 분자이므로 1, 2, 3, 4가 들어갈 수 있고 합은 1 + 2 + 3 + 4 = 10입니다.`));

  add(95, 66, "두 대분수 사이의 □/5에서 □에 들어갈 수 있는 수의 개수 구하기",
    p("다음의 □에 들어갈 수 있는 수는 모두 몇 개인가요?") +
    BOX(`${m(6, 3, 5)} &lt; ${f("□", 5)} &lt; ${m(9, 1, 5)}`),
    "12개",
    p(`${m(6, 3, 5)} = ${f(33, 5)}, ${m(9, 1, 5)} = ${f(46, 5)}입니다.`) +
    p(`${f(33, 5)} < ${f("□", 5)} < ${f(46, 5)}에서 □는 33보다 크고 46보다 작은 수이므로 34부터 45까지입니다.`) +
    p("따라서 모두 45 − 34 + 1 = 12(개)입니다."));

  add(95, 67, "2 3/10보다 작은 가분수에서 □에 들어갈 가장 작은 수와 가장 큰 수 구하기",
    p(`다음 분수는 ${m(2, 3, 10)}보다 작은 가분수일 때, □ 안에 들어갈 수 있는 수 중에서 가장 작은 수와 가장 큰 수를 각각 구하세요.`) +
    BOX(f("□", 10)),
    "가장 작은 수 10, 가장 큰 수 22",
    p(`가분수이므로 분자 □는 분모 10과 같거나 커야 합니다. 가장 작은 수는 10입니다.`) +
    p(`${m(2, 3, 10)} = ${f(23, 10)}보다 작아야 하므로 □는 23보다 작고, 가장 큰 수는 22입니다.`));

  add(95, 68, "□ 6/7 < 36/7에서 □에 들어갈 수 있는 가장 큰 수 구하기",
    p("□ 안에 들어갈 수 있는 수 중 가장 큰 수를 구하세요.") +
    BOX(`${m("□", 6, 7)} &lt; ${f(36, 7)}`),
    "4",
    p(`${f(36, 7)} = ${m(5, 1, 7)}입니다. ${m("□", 6, 7)} < ${m(5, 1, 7)}에서 자연수 부분 □는 5보다 작아야 합니다. (□가 5이면 ${m(5, 6, 7)} > ${m(5, 1, 7)}입니다.)`) +
    p("따라서 □에 들어갈 수 있는 가장 큰 수는 4입니다."));

  add(95, 69, "8/15 < □/15 < 13/15에서 □에 들어갈 수의 합 구하기",
    p("□ 안에 들어갈 수 있는 모든 자연수의 합을 구하시오.") +
    BOX(`${f(8, 15)} &lt; ${f("□", 15)} &lt; ${f(13, 15)}`),
    "42",
    p(`분모가 같으므로 분자를 비교하면 8 < □ < 13입니다.`) +
    p("□에 들어갈 수 있는 자연수는 9, 10, 11, 12이고 합은 9 + 10 + 11 + 12 = 42입니다."));

  add(95, 70, "두 부등식을 만족하는 (㉠, ㉡)의 경우의 수 구하기",
    p("다음에서 ㉠, ㉡에 들어갈 수 있는 수를 (㉠, ㉡)이라고 할 때, (㉠, ㉡)이 될 수 있는 경우는 모두 몇 가지인가요?") +
    `<div style="text-align:center;margin:8px 0;font-size:1.1em">${m(3, "㉠", 5)} &lt; ${m("㉡", 3, 5)} &lt; ${m(5, 4, 5)}</div>`,
    "10가지",
    p(`㉠은 분수 ${f("㉠", 5)}의 분자이므로 1, 2, 3, 4가 될 수 있습니다. 먼저 ${m("㉡", 3, 5)} < ${m(5, 4, 5)}에서 ㉡은 5 이하입니다.`) +
    p(`㉡ = 1, 2이면 ${m("㉡", 3, 5)}가 3보다 작으므로 ${m(3, "㉠", 5)}보다 클 수 없습니다.`) +
    p(`㉡ = 3이면 ${m(3, 3, 5)} > ${m(3, "㉠", 5)}에서 ㉠ = 1, 2 → 2가지`) +
    p(`㉡ = 4이면 ${m(4, 3, 5)}가 ${m(3, "㉠", 5)}보다 항상 크므로 ㉠ = 1, 2, 3, 4 → 4가지`) +
    p(`㉡ = 5이면 ${m(5, 3, 5)}가 ${m(3, "㉠", 5)}보다 항상 크고 ${m(5, 4, 5)}보다 작으므로 ㉠ = 1, 2, 3, 4 → 4가지`) +
    p("모두 2 + 4 + 4 = 10(가지)입니다."));

  add(95, 71, "조건에 맞는 분수를 모두 찾아 대분수로 나타내기",
    p("다음에서 설명하는 분수를 모두 찾아 대분수로 나타내세요.") +
    `<div style="margin:4px 0 4px 8px">㉠ 분모가 9인 가분수이다.<br>㉡ ${f(50, 9)}보다 작다.<br>㉢ 분자를 분모로 나누면 나머지가 6이다.</div>`,
    "1 6/9, 2 6/9, 3 6/9, 4 6/9",
    p("㉠, ㉡에서 분모가 9이고 분자가 9 이상 50 미만인 분수입니다.") +
    p("㉢에서 분자를 9로 나눈 나머지가 6이어야 하므로 분자는 15, 24, 33, 42입니다. (6은 9보다 작아 가분수가 아닙니다.)") +
    p(`${f(15, 9)} = ${m(1, 6, 9)}, ${f(24, 9)} = ${m(2, 6, 9)}, ${f(33, 9)} = ${m(3, 6, 9)}, ${f(42, 9)} = ${m(4, 6, 9)}입니다.`));

  add(95, 72, "막대의 길이를 비교하여 가장 긴 막대 찾기",
    p(`길이가 다른 막대기 ㉮, ㉯, ㉰가 있습니다. ㉮의 길이는 ${m(8, 7, 9)}m이고 ㉯의 길이는 ${f(80, 9)}m, ㉰의 길이는 ${m(8, 5, 9)}m일 때 길이가 가장 긴 막대는 어느 것인가요?`),
    "㉯",
    p(`㉯의 길이 ${f(80, 9)}를 대분수로 나타내면 ${m(8, 8, 9)}입니다.`) +
    p(`세 막대 모두 자연수 부분이 8이므로 분수 부분을 비교합니다. ${f(5, 9)} < ${f(7, 9)} < ${f(8, 9)}이므로 ${m(8, 5, 9)} < ${m(8, 7, 9)} < ${m(8, 8, 9)}입니다.`) +
    p("따라서 길이가 가장 긴 막대는 ㉯입니다."));

  // =====================================================================
  // PDF 96쪽 (인쇄 107쪽) 5. 분수의 덧셈과 뺄셈
  // =====================================================================
  add(96, 73, "대분수와 분수의 덧셈·뺄셈 8문제 계산하기",
    p("다음을 계산하세요.") +
    `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 24px;margin:6px 0">` +
    [`(1) ${m(1, 2, 5)} + ${f(4, 5)}`, `(2) ${m(3, 6, 10)} + ${m(1, 2, 10)}`, `(3) ${m(5, 3, 8)} + ${m(2, 7, 8)}`, `(4) ${m(2, 5, 15)} + ${m(6, 13, 15)}`,
      `(5) ${m(1, 1, 9)} − ${f(7, 9)}`, `(6) ${m(5, 4, 10)} − ${m(2, 8, 10)}`, `(7) 5 − ${m(2, 5, 7)}`, `(8) ${m(2, 5, 6)} − ${f(14, 6)}`].map(s => `<div>${s}</div>`).join("") + `</div>`,
    "(1) 2 1/5 (2) 4 8/10 (= 4 4/5) (3) 8 2/8 (= 8 1/4) (4) 9 3/15 (= 9 1/5) (5) 3/9 (= 1/3) (6) 2 6/10 (= 2 3/5) (7) 2 2/7 (8) 3/6 (= 1/2)",
    p(`(1) ${m(1, 2, 5)} + ${f(4, 5)} = ${m(1, 6, 5)} = ${m(2, 1, 5)}`) +
    p(`(2) ${m(3, 6, 10)} + ${m(1, 2, 10)} = ${m(4, 8, 10)} = ${m(4, 4, 5)}`) +
    p(`(3) ${m(5, 3, 8)} + ${m(2, 7, 8)} = ${m(7, 10, 8)} = ${m(8, 2, 8)} = ${m(8, 1, 4)}`) +
    p(`(4) ${m(2, 5, 15)} + ${m(6, 13, 15)} = ${m(8, 18, 15)} = ${m(9, 3, 15)} = ${m(9, 1, 5)}`) +
    p(`(5) ${m(1, 1, 9)} − ${f(7, 9)} = ${f(10, 9)} − ${f(7, 9)} = ${f(3, 9)} = ${f(1, 3)}`) +
    p(`(6) ${m(5, 4, 10)} − ${m(2, 8, 10)} = ${f(54, 10)} − ${f(28, 10)} = ${f(26, 10)} = ${m(2, 6, 10)} = ${m(2, 3, 5)}`) +
    p(`(7) 5 − ${m(2, 5, 7)} = ${f(35, 7)} − ${f(19, 7)} = ${f(16, 7)} = ${m(2, 2, 7)}`) +
    p(`(8) ${m(2, 5, 6)} − ${f(14, 6)} = ${f(17, 6)} − ${f(14, 6)} = ${f(3, 6)} = ${f(1, 2)}`));

  add(96, 74, "같은 기호는 같은 수일 때 ㉠+㉡의 값 구하기",
    p("같은 기호는 같은 수를 나타낼 때, ㉠과 ㉡에 알맞은 분수를 각각 구하여 ㉠+㉡의 값을 구하세요.") +
    `<ul style="margin:4px 0 4px 8px;padding-left:18px;list-style:none"><li>• ㉠ − ${f(19, 7)} = ${m(2, 5, 7)} + ${f(3, 7)}</li><li>• ${f(5, 7)} + ㉠ = ㉡</li></ul>`,
    "12 3/7",
    p(`${m(2, 5, 7)} + ${f(3, 7)} = ${m(2, 8, 7)} = ${m(3, 1, 7)} = ${f(22, 7)}이므로 ㉠ − ${f(19, 7)} = ${f(22, 7)}입니다.`) +
    p(`㉠ = ${f(22, 7)} + ${f(19, 7)} = ${f(41, 7)}입니다.`) +
    p(`㉡ = ${f(5, 7)} + ${f(41, 7)} = ${f(46, 7)}입니다.`) +
    p(`㉠ + ㉡ = ${f(41, 7)} + ${f(46, 7)} = ${f(87, 7)} = ${m(12, 3, 7)}입니다.`));

  add(96, 75, "구슬을 가진 두 사람의 무게의 합 구하기",
    p(`정은이는 구슬을 ${f(2, 7)}kg 가지고 있고, 정수는 정은이보다 ${f(1, 7)}kg을 더 많이 가지고 있습니다. 정은이와 정수가 가지고 있는 구슬은 모두 몇 kg인가요?`),
    "5/7kg",
    p(`정수가 가진 구슬은 ${f(2, 7)} + ${f(1, 7)} = ${f(3, 7)}(kg)입니다.`) +
    p(`두 사람이 가진 구슬은 ${f(2, 7)} + ${f(3, 7)} = ${f(5, 7)}(kg)입니다.`));

  add(96, 76, "대분수의 합이 5 □/7보다 작을 때 □에 들어갈 가장 작은 자연수 구하기",
    p("□ 안에 들어갈 수 있는 자연수 중에서 가장 작은 수를 구하세요.") +
    BOX(`${m(2, 4, 7)} + ${m(2, 6, 7)} &lt; ${m(5, "□", 7)}`),
    "4",
    p(`${m(2, 4, 7)} + ${m(2, 6, 7)} = ${m(4, 10, 7)} = ${m(5, 3, 7)}입니다.`) +
    p(`${m(5, 3, 7)} < ${m(5, "□", 7)}에서 □는 3보다 커야 하므로 가장 작은 자연수는 4입니다.`));

  add(96, 77, "1 □/15 < 9/15 + 11/15에서 □에 들어갈 가장 큰 자연수 구하기",
    p("□ 안에 들어갈 수 있는 자연수 중에서 가장 큰 수를 구하세요.") +
    BOX(`${m(1, "□", 15)} &lt; ${f(9, 15)} + ${f(11, 15)}`),
    "4",
    p(`${f(9, 15)} + ${f(11, 15)} = ${f(20, 15)} = ${m(1, 5, 15)}입니다.`) +
    p(`${m(1, "□", 15)} < ${m(1, 5, 15)}에서 □는 5보다 작아야 하므로 가장 큰 자연수는 4입니다.`));

  add(96, 78, "2 □/7 + 2/7 < 3에서 □에 들어갈 자연수의 개수 구하기",
    p("□ 안에 들어갈 수 있는 자연수는 모두 몇 개인가요?") +
    BOX(`${m(2, "□", 7)} + ${f(2, 7)} &lt; 3`),
    "4개",
    p(`${m(2, "□", 7)} + ${f(2, 7)} = ${m(2, "□ + 2", 7)}이고 이것이 3보다 작으려면 분수 부분이 1보다 작아야 합니다. 즉 □ + 2 < 7입니다.`) +
    p("따라서 □ < 5이므로 □에 들어갈 수 있는 자연수는 1, 2, 3, 4로 모두 4개입니다."));

  add(96, 79, "1 5/9 + □/9 < 4/9 + 1 8/9에서 □에 들어갈 자연수의 개수 구하기",
    p("□ 안에 들어갈 수 있는 자연수는 모두 몇 개인가요?") +
    `<div style="text-align:center;margin:8px 0;font-size:1.1em">${m(1, 5, 9)} + ${f("□", 9)} &lt; ${f(4, 9)} + ${m(1, 8, 9)}</div>`,
    "6개",
    p(`${f(4, 9)} + ${m(1, 8, 9)} = ${m(1, 12, 9)} = ${m(2, 3, 9)}입니다.`) +
    p(`${m(1, 5, 9)} + ${f("□", 9)} < ${m(2, 3, 9)}에서 ${m(2, 3, 9)} − ${m(1, 5, 9)} = ${f(7, 9)}이므로 ${f("□", 9)} < ${f(7, 9)}입니다.`) +
    p("□에 들어갈 수 있는 자연수는 1, 2, 3, 4, 5, 6으로 모두 6개입니다."));

  // =====================================================================
  // PDF 97쪽 (인쇄 108쪽)
  // =====================================================================
  add(97, 80, "두 부등식을 만족하는 □에 들어갈 수 모두 구하기",
    p("□ 안에 들어갈 수 있는 수를 모두 구하세요.") +
    `<div style="text-align:center;margin:8px 0;font-size:1.1em">${m(4, 5, 9)} + ${m(2, 8, 9)} &lt; ${m(7, "□", 9)} &lt; ${m(6, 4, 9)} + ${m(1, 5, 9)}</div>`,
    "5, 6, 7, 8",
    p(`왼쪽: ${m(4, 5, 9)} + ${m(2, 8, 9)} = ${m(6, 13, 9)} = ${m(7, 4, 9)}`) +
    p(`오른쪽: ${m(6, 4, 9)} + ${m(1, 5, 9)} = ${m(7, 9, 9)} = 8`) +
    p(`${m(7, 4, 9)} < ${m(7, "□", 9)} < 8이므로 □는 4보다 크고 9보다 작은 5, 6, 7, 8입니다.`));

  add(97, 81, "두 수도로 한 시간 동안 받을 수 있는 물의 양 구하기",
    p(`가와 나 수도를 사용하여 물탱크에 물을 받으려고 합니다. 물이 가 수도는 ${f(1, 2)}시간에 ${m(32, 2, 7)}L씩, 나 수도는 ${f(1, 3)}시간에 ${m(23, 1, 3)}L씩 나온다면 두 수도를 동시에 틀어서 한 시간 동안 받을 수 있는 물의 양은 몇 L인가요?`),
    "134 4/7L",
    p(`가 수도: ${f(1, 2)}시간에 ${m(32, 2, 7)}L이므로 1시간에는 2배인 ${m(32, 2, 7)} + ${m(32, 2, 7)} = ${m(64, 4, 7)}(L)입니다.`) +
    p(`나 수도: ${f(1, 3)}시간에 ${m(23, 1, 3)}L이므로 1시간에는 3배인 ${f(70, 3)} × 3 = 70(L)입니다.`) +
    p(`두 수도를 동시에 틀면 1시간 동안 ${m(64, 4, 7)} + 70 = ${m(134, 4, 7)}(L)를 받을 수 있습니다.`));

  {
    const cw = 74, ch = 46, gx = 56, gy = 22;
    const cellsAll = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1]];
    const given = { "0,0": [5, 2, 9], "0,1": [2, 4, 9], "1,0": [2, 5, 9], "1,1": [1, 2, 9] };
    const makeTable = fill => {
      let s = "";
      for (const [r, c] of cellsAll) {
        const x = gx + c * cw, y = gy + r * ch, key = `${r},${c}`;
        const isGiven = Boolean(given[key]);
        s += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="${isGiven ? "#d9d9d9" : "#fff"}" stroke="#222" stroke-width="1.4"/>`;
        const v = given[key] || (fill && fill[key]);
        if (v) s += fr(x + cw / 2, y + ch / 2 - 1, v[0], v[1], v[2], 15);
      }
      s += ln(gx, 12, gx + 3 * cw, 12, 2) + `<polygon points="${gx + 3 * cw + 8},12 ${gx + 3 * cw - 2},7 ${gx + 3 * cw - 2},17" fill="#222" stroke="none"/>`;
      s += `<circle cx="${gx + 28}" cy="12" r="9" fill="#fff" stroke="#222" stroke-width="1.3"/>` + ln(gx + 23, 12, gx + 33, 12, 1.4) + ln(gx + 28, 7, gx + 28, 17, 1.4);
      s += ln(24, gy, 24, gy + 3 * ch - 8, 2) + `<polygon points="24,${gy + 3 * ch},19,${gy + 3 * ch - 10},29,${gy + 3 * ch - 10}" fill="#222" stroke="none"/>`;
      s += `<circle cx="24" cy="${gy + 30}" r="9" fill="#fff" stroke="#222" stroke-width="1.3"/>` + ln(19, gy + 30, 29, gy + 30, 1.4);
      return sv(`0 0 ${gx + 3 * cw + 16} ${gy + 3 * ch + 8}`, 360, "가로로 더하고 세로로 빼는 빈칸 표", s);
    };
    add(97, 82, "가로는 더하고 세로는 빼서 표의 빈칸 채우기",
      p("빈칸에 알맞은 수를 써넣으세요.") + makeTable(null),
      "오른쪽 위 7 6/9, 오른쪽 가운데 3 7/9, 아래 왼쪽 2 6/9, 아래 가운데 1 2/9",
      p(`위쪽 화살표(+)는 가로로 두 수를 더한 값을 오른쪽에 쓰고, 왼쪽 화살표(−)는 세로로 위의 수에서 아래의 수를 뺀 값을 아래에 쓰는 표입니다.`) +
      p(`첫째 줄: ${m(5, 2, 9)} + ${m(2, 4, 9)} = ${m(7, 6, 9)}`) +
      p(`둘째 줄: ${m(2, 5, 9)} + ${m(1, 2, 9)} = ${m(3, 7, 9)}`) +
      p(`첫째 칸: ${m(5, 2, 9)} − ${m(2, 5, 9)} = ${f(47, 9)} − ${f(23, 9)} = ${f(24, 9)} = ${m(2, 6, 9)}`) +
      p(`둘째 칸: ${m(2, 4, 9)} − ${m(1, 2, 9)} = ${m(1, 2, 9)}`),
      { answerVisual: p("빈칸을 채운 표입니다.") + makeTable({ "0,2": [7, 6, 9], "1,2": [3, 7, 9], "2,0": [2, 6, 9], "2,1": [1, 2, 9] }) });
  }

  add(97, 83, "계산 결과가 작은 것부터 차례로 기호 쓰기",
    p("계산한 결과가 작은 것부터 차례로 기호를 쓰세요.") +
    `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 24px;margin:6px 0;justify-items:center"><div>㉠ ${m(4, 3, 7)} + ${m(9, 6, 7)}</div><div>㉡ ${m(16, 1, 7)} − ${m(3, 2, 7)}</div><div>㉢ ${m(10, 2, 7)} + ${m(2, 6, 7)}</div><div>㉣ ${m(13, 4, 7)} − ${m(2, 6, 7)}</div></div>`,
    "㉣, ㉡, ㉢, ㉠",
    p(`㉠ ${m(4, 3, 7)} + ${m(9, 6, 7)} = ${m(13, 9, 7)} = ${m(14, 2, 7)}`) +
    p(`㉡ ${m(16, 1, 7)} − ${m(3, 2, 7)} = ${f(113, 7)} − ${f(23, 7)} = ${f(90, 7)} = ${m(12, 6, 7)}`) +
    p(`㉢ ${m(10, 2, 7)} + ${m(2, 6, 7)} = ${m(12, 8, 7)} = ${m(13, 1, 7)}`) +
    p(`㉣ ${m(13, 4, 7)} − ${m(2, 6, 7)} = ${f(95, 7)} − ${f(20, 7)} = ${f(75, 7)} = ${m(10, 5, 7)}`) +
    p(`${m(10, 5, 7)} < ${m(12, 6, 7)} < ${m(13, 1, 7)} < ${m(14, 2, 7)}이므로 ㉣, ㉡, ㉢, ㉠의 순서입니다.`));

  add(97, 84, "새로 약속한 계산에서 ㉠에 알맞은 수 구하기",
    p("㉮ * ㉯ = ㉮ − ㉯ − ㉯입니다. 다음에서 ㉠에 알맞은 수는 얼마인가요?") +
    BOX(`㉠ * ${f(9, 16)} = ${m(3, 1, 16)}`),
    "4 3/16",
    p(`약속에 따라 ㉠ * ${f(9, 16)} = ㉠ − ${f(9, 16)} − ${f(9, 16)} = ㉠ − ${f(18, 16)}입니다.`) +
    p(`㉠ − ${f(18, 16)} = ${m(3, 1, 16)} = ${f(49, 16)}이므로 ㉠ = ${f(49, 16)} + ${f(18, 16)} = ${f(67, 16)} = ${m(4, 3, 16)}입니다.`));

  add(97, 85, "계산 결과가 3에 가까운 수부터 차례로 기호 쓰기",
    p("다음 중 계산 결과가 3에 가까운 수부터 차례로 기호를 쓰세요.") +
    `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 24px;margin:6px 0;justify-items:center"><div>㉠ ${m(5, 1, 5)} − ${f(4, 5)}</div><div>㉡ ${f(11, 3)} − ${f(4, 3)}</div><div>㉢ ${m(4, 2, 5)} − ${f(1, 5)}</div><div>㉣ ${m(2, 2, 3)} + ${f(2, 3)}</div></div>`,
    "㉣, ㉡, ㉢, ㉠",
    p(`㉠ ${m(5, 1, 5)} − ${f(4, 5)} = ${f(26, 5)} − ${f(4, 5)} = ${f(22, 5)} = ${m(4, 2, 5)}`) +
    p(`㉡ ${f(11, 3)} − ${f(4, 3)} = ${f(7, 3)} = ${m(2, 1, 3)}`) +
    p(`㉢ ${m(4, 2, 5)} − ${f(1, 5)} = ${m(4, 1, 5)}`) +
    p(`㉣ ${m(2, 2, 3)} + ${f(2, 3)} = ${m(3, 1, 3)}`) +
    p(`3과의 차는 ㉠ ${m(1, 2, 5)}, ㉡ ${f(2, 3)}, ㉢ ${m(1, 1, 5)}, ㉣ ${f(1, 3)}이므로 3에 가까운 순서는 ㉣, ㉡, ㉢, ㉠입니다.`));

  add(97, 86, "□ 안에 모두 같은 자연수가 들어갈 때 □ 구하기",
    p("□ 안에 모두 같은 자연수가 들어간다고 할 때, □에 알맞은 수를 구하세요.") +
    BOX(`${m(4, 5, "□")}는 ${m(11, 2, "□")}보다 ${m(6, 7, "□")} 작은 수입니다.`),
    "10",
    p(`${m(4, 5, "□")} + ${m(6, 7, "□")} = ${m(11, 2, "□")}입니다.`) +
    p(`자연수 부분의 합은 4 + 6 = 10이고 분수 부분의 합은 ${f(5, "□")} + ${f(7, "□")} = ${f(12, "□")}이므로 10 + ${f(12, "□")} = ${m(11, 2, "□")} = 11 + ${f(2, "□")}입니다.`) +
    p(`${f(12, "□")} − ${f(2, "□")} = ${f(10, "□")} = 1이므로 □ = 10입니다.`));

  add(97, 87, "41/10 − □ = 8/10 + 1 4/10에서 □ 구하기",
    p("□ 안에 알맞은 대분수를 구하세요.") +
    `<div style="text-align:center;margin:8px 0;font-size:1.1em">${f(41, 10)} − □ = ${f(8, 10)} + ${m(1, 4, 10)}</div>`,
    "1 9/10",
    p(`${f(8, 10)} + ${m(1, 4, 10)} = ${m(1, 12, 10)} = ${m(2, 2, 10)} = ${f(22, 10)}입니다.`) +
    p(`□ = ${f(41, 10)} − ${f(22, 10)} = ${f(19, 10)} = ${m(1, 9, 10)}입니다.`));

  // =====================================================================
  // PDF 98쪽 (인쇄 109쪽)
  // =====================================================================
  add(98, 88, "1 2/8 + 2 □/8 < 5 3/8 − 1 5/8에서 □에 들어갈 자연수 구하기",
    p("□ 안에 들어갈 수 있는 자연수를 모두 찾으세요.") +
    `<div style="text-align:center;margin:8px 0;font-size:1.1em">${m(1, 2, 8)} + ${m(2, "□", 8)} &lt; ${m(5, 3, 8)} − ${m(1, 5, 8)}</div>`,
    "1, 2, 3",
    p(`오른쪽: ${m(5, 3, 8)} − ${m(1, 5, 8)} = ${f(43, 8)} − ${f(13, 8)} = ${f(30, 8)} = ${m(3, 6, 8)}`) +
    p(`왼쪽: ${m(1, 2, 8)} + ${m(2, "□", 8)} = ${m(3, "□ + 2", 8)}`) +
    p(`${m(3, "□ + 2", 8)} < ${m(3, 6, 8)}이므로 □ + 2 < 6, □ < 4입니다. 따라서 □는 1, 2, 3입니다.`));

  add(98, 89, "1 8/13 + 1 5/13 < □/13 < 4 − 7/13에서 □에 들어갈 수 구하기",
    p("□ 안에 들어갈 수 있는 수를 모두 쓰세요.") +
    `<div style="text-align:center;margin:8px 0;font-size:1.1em">${m(1, 8, 13)} + ${m(1, 5, 13)} &lt; ${f("□", 13)} &lt; 4 − ${f(7, 13)}</div>`,
    "40, 41, 42, 43, 44",
    p(`왼쪽: ${m(1, 8, 13)} + ${m(1, 5, 13)} = ${m(2, 13, 13)} = 3 = ${f(39, 13)}`) +
    p(`오른쪽: 4 − ${f(7, 13)} = ${f(52, 13)} − ${f(7, 13)} = ${f(45, 13)}`) +
    p(`${f(39, 13)} < ${f("□", 13)} < ${f(45, 13)}이므로 □는 39보다 크고 45보다 작은 40, 41, 42, 43, 44입니다.`));

  add(98, 90, "두 식의 크기 비교에서 □에 들어갈 자연수의 개수 구하기",
    p("□ 안에 들어갈 수 있는 자연수는 모두 몇 개인가요?") +
    `<div style="text-align:center;margin:8px 0;font-size:1.1em">${m(1, 5, 7)} + ${m(3, 4, 7)} &gt; ${m(8, 3, 7)} − ${m(3, "□", 7)}</div>`,
    "5개",
    p(`왼쪽: ${m(1, 5, 7)} + ${m(3, 4, 7)} = ${m(4, 9, 7)} = ${m(5, 2, 7)} = ${f(37, 7)}`) +
    p(`오른쪽: ${m(8, 3, 7)} − ${m(3, "□", 7)} = ${f(59, 7)} − ${f("21 + □", 7)} = ${f("38 − □", 7)}`) +
    p(`${f(37, 7)} > ${f("38 − □", 7)}에서 38 − □ < 37이므로 □ > 1입니다. ${m(3, "□", 7)}에서 분수 부분이 진분수여야 하므로 □ < 7입니다.`) +
    p("따라서 □는 2, 3, 4, 5, 6으로 모두 5개입니다."));

  add(98, 91, "6 − □/13 < 5 6/13 + 2 9/13 − 42/13에서 □에 들어갈 가장 작은 자연수 구하기",
    p("□ 안에 들어갈 수 있는 자연수 중에서 가장 작은 수를 구하세요.") +
    `<div style="text-align:center;margin:8px 0;font-size:1.1em">6 − ${f("□", 13)} &lt; ${m(5, 6, 13)} + ${m(2, 9, 13)} − ${f(42, 13)}</div>`,
    "15",
    p(`오른쪽: ${m(5, 6, 13)} + ${m(2, 9, 13)} = ${m(7, 15, 13)} = ${m(8, 2, 13)} = ${f(106, 13)}이므로 ${f(106, 13)} − ${f(42, 13)} = ${f(64, 13)}`) +
    p(`왼쪽: 6 − ${f("□", 13)} = ${f(78, 13)} − ${f("□", 13)}`) +
    p(`${f(78, 13)} − ${f("□", 13)} < ${f(64, 13)}에서 78 − □ < 64이므로 □ > 14입니다. 따라서 □에 들어갈 수 있는 가장 작은 자연수는 15입니다.`));

  add(98, 92, "두 대분수의 합으로 ㉮를 구한 뒤 두 수의 차 구하기",
    p(`두 수 ${m(4, 7, "㉮")}과 ${m(3, 3, "㉮")}의 합이 ${m(8, 1, "㉮")}입니다. 두 수의 차를 구하세요.`),
    "1 4/9",
    p(`자연수 부분의 합은 4 + 3 = 7이고, 분수 부분의 합은 ${f(7, "㉮")} + ${f(3, "㉮")} = ${f(10, "㉮")}입니다. 따라서 합은 7 + ${f(10, "㉮")}입니다.`) +
    p(`7 + ${f(10, "㉮")} = ${m(8, 1, "㉮")}이므로 ${f(10, "㉮")} = 1 + ${f(1, "㉮")}, 즉 ${f(9, "㉮")} = 1이고 ㉮ = 9입니다.`) +
    p(`두 수는 ${m(4, 7, 9)}와 ${m(3, 3, 9)}이므로 차는 ${m(4, 7, 9)} − ${m(3, 3, 9)} = ${m(1, 4, 9)}입니다.`));

  add(98, 93, "㉠과 ㉡에 알맞은 수의 합 구하기",
    p("㉠과 ㉡에 알맞은 수의 합을 구하세요.") +
    `<div style="text-align:center;margin:8px 0;font-size:1.1em">${m(7, "㉠", 13)} = ${m(12, 2, 13)} − ${m("㉡", 10, 13)}</div>`,
    "9",
    p(`${m(12, 2, 13)}에서 분수 부분 ${f(2, 13)}이 ${f(10, 13)}보다 작으므로 자연수 1을 ${f(13, 13)}으로 바꾸어 ${m(11, 15, 13)}로 만듭니다.`) +
    p(`${m(11, 15, 13)} − ${m("㉡", 10, 13)} = ${m("11 − ㉡", 5, 13)}이고 이것이 ${m(7, "㉠", 13)}와 같으므로 ㉠ = 5, 11 − ㉡ = 7에서 ㉡ = 4입니다.`) +
    p("따라서 ㉠ + ㉡ = 5 + 4 = 9입니다."));

  {
    const arcLab = (x, y, w, n, d) => lab(x, y, w, n, d, "km", 13);
    const body = (withNothing) => "";
    const fig94 = sv("0 0 500 140", 480, "㉠, ㉡, ㉢, ㉣이 한 직선 위에 있고 점선 화살표로 거리를 나타낸 그림",
      ln(20, 62, 460, 62, 1.6) +
      `<path d="M20 62Q151 -6 282 62" stroke-dasharray="3 3" stroke-width="1.1"/>` +
      `<path d="M282 62Q371 8 460 62" stroke-dasharray="3 3" stroke-width="1.1"/>` +
      `<path d="M168 62Q314 132 460 62" stroke-dasharray="3 3" stroke-width="1.1"/>` +
      [[20, "㉠"], [168, "㉡"], [282, "㉢"], [460, "㉣"]].map(([x, t]) => `<circle cx="${x}" cy="62" r="3.2" fill="#222"/>` + tx(x, 84, t, 15)).join("") +
      arcLab(152, 24, 8, 7, 12) + arcLab(372, 28, 5, 9, 12) + arcLab(314, 112, 9, 7, 12));
    add(98, 94, "점들 사이의 거리를 이용해 ㉠에서 ㉡까지의 거리 구하기",
      p("그림을 보고 ㉠에서 ㉡까지의 거리는 몇 km인지 구하세요.") + fig94,
      "4 9/12km",
      p(`㉡에서 ㉢까지의 거리는 ㉡에서 ㉣까지의 거리에서 ㉢에서 ㉣까지의 거리를 뺀 값이므로 ${m(9, 7, 12)} − ${m(5, 9, 12)} = ${f(115, 12)} − ${f(69, 12)} = ${f(46, 12)} = ${m(3, 10, 12)}(km)입니다.`) +
      p(`㉠에서 ㉡까지의 거리는 ㉠에서 ㉢까지의 거리에서 ㉡에서 ㉢까지의 거리를 뺀 값이므로 ${m(8, 7, 12)} − ${m(3, 10, 12)} = ${f(103, 12)} − ${f(46, 12)} = ${f(57, 12)} = ${m(4, 9, 12)}(km)입니다.`));
  }

  {
    const arcLab = (x, y, w, n, d) => lab(x, y, w, n, d, "km", 13);
    const house = (x, y) => `<polygon points="${x - 11},${y} ${x},${y - 11} ${x + 11},${y}" fill="#fff"/><rect x="${x - 9}" y="${y}" width="18" height="14" fill="#fff"/><rect x="${x - 2}" y="${y + 6}" width="5" height="8"/>`;
    const police = (x, y) => `<rect x="${x - 13}" y="${y}" width="26" height="14" fill="#d9d9d9"/><rect x="${x - 7}" y="${y - 6}" width="14" height="6" fill="#fff"/><rect x="${x - 3}" y="${y + 6}" width="6" height="8" fill="#fff"/>`;
    const swing = (x, y) => `<path d="M${x - 12} ${y + 14}L${x - 6} ${y}L${x + 6} ${y}L${x + 12} ${y + 14}M${x - 3} ${y}L${x - 3} ${y + 10}M${x + 3} ${y}L${x + 3} ${y + 10}M${x - 6} ${y + 10}L${x + 6} ${y + 10}"/>`;
    const school = (x, y) => `<rect x="${x - 13}" y="${y}" width="26" height="14" fill="#d9d9d9"/><rect x="${x - 8}" y="${y - 6}" width="16" height="6" fill="#fff"/><rect x="${x - 3}" y="${y + 7}" width="6" height="7" fill="#fff"/>`;
    const fig95 = sv("0 0 500 150", 480, "집, 경찰서, 놀이터, 학교가 한 직선 위에 있고 점선으로 거리를 나타낸 그림",
      ln(30, 82, 465, 82, 1.6) +
      `<path d="M30 82Q196 -34 363 82" stroke-dasharray="3 3" stroke-width="1.1"/>` +
      `<path d="M161 82Q313 -34 465 82" stroke-dasharray="3 3" stroke-width="1.1"/>` +
      `<path d="M30 82Q247 168 465 82" stroke-dasharray="3 3" stroke-width="1.1"/>` +
      house(30, 56) + police(161, 56) + swing(363, 56) + school(465, 56) +
      [[30, "집"], [161, "경찰서"], [363, "놀이터"], [465, "학교"]].map(([x, t]) => `<circle cx="${x}" cy="82" r="3" fill="#222"/>` + tx(x, 100, t, 13)).join("") +
      arcLab(116, 22, 2, 7, 8) + arcLab(372, 22, 2, 5, 8) + arcLab(248, 130, 3, 6, 8));
    add(98, 95, "집·경찰서·놀이터·학교 사이의 거리로 경찰서에서 놀이터까지의 거리 구하기",
      p("그림에서 경찰서에서 놀이터까지의 거리는 몇 km인가요?") + fig95,
      "1 6/8km",
      p(`(집~놀이터) + (경찰서~학교) = (집~학교) + (경찰서~놀이터)입니다. 경찰서~놀이터가 두 번 겹쳐 세어지기 때문입니다.`) +
      p(`(집~놀이터) + (경찰서~학교) = ${m(2, 7, 8)} + ${m(2, 5, 8)} = ${m(4, 12, 8)} = ${m(5, 4, 8)}(km)`) +
      p(`경찰서에서 놀이터까지의 거리는 ${m(5, 4, 8)} − ${m(3, 6, 8)} = ${f(44, 8)} − ${f(30, 8)} = ${f(14, 8)} = ${m(1, 6, 8)}(km)입니다.`));
  }

  // =====================================================================
  // PDF 99쪽 (인쇄 110쪽)
  // =====================================================================
  add(99, 96, "사용하고 남은 테이프 길이 비교하기",
    p(`현우는 길이가 5m인 테이프 중에서 ${m(1, 8, 12)}m를 사용하였고 수빈이는 길이가 ${m(6, 1, 12)}m인 테이프 중에서 ${m(2, 11, 12)}m를 사용하였습니다. 사용하고 남은 테이프는 누구의 것이 몇 m 더 긴가요?`),
    "현우의 테이프가 2/12m 더 깁니다.",
    p(`현우가 남은 테이프: 5 − ${m(1, 8, 12)} = ${f(60, 12)} − ${f(20, 12)} = ${f(40, 12)} = ${m(3, 4, 12)}(m)`) +
    p(`수빈이가 남은 테이프: ${m(6, 1, 12)} − ${m(2, 11, 12)} = ${f(73, 12)} − ${f(35, 12)} = ${f(38, 12)} = ${m(3, 2, 12)}(m)`) +
    p(`${m(3, 4, 12)} − ${m(3, 2, 12)} = ${f(2, 12)}이므로 현우의 테이프가 ${f(2, 12)}m 더 깁니다.`));

  {
    const tape = sv("0 0 360 110", 420, "7cm 색 테이프 두 장을 겹쳐 붙인 그림",
      `<rect x="20" y="34" width="320" height="30"/>` +
      `<rect x="146" y="34" width="62" height="30" fill="#d0d0d0"/>` +
      `<rect x="20" y="34" width="320" height="30"/>` +
      `<path d="M146 34V64M208 34V64"/>` +
      `<path d="M20 34Q20 20 70 20M208 34Q208 20 160 20M146 34Q146 20 190 20M340 34Q340 20 300 20" stroke-dasharray="3 3" stroke-width="1.1" fill="none"/>` +
      tx(115, 24, "7cm", 13) + tx(250, 24, "7cm", 13) +
      `<path d="M146 70Q146 80 152 82M208 70Q208 80 202 82" stroke-dasharray="3 3" stroke-width="1.1" fill="none"/>` +
      fr(158, 98, 2, 2, 3, 13) + tx(196, 99, "cm", 13));
    add(99, 97, "겹쳐 붙인 색 테이프 전체의 길이 구하기",
      p(`길이가 각각 7cm인 색 테이프 두 장을 그림과 같이 ${m(2, 2, 3)}cm만큼 겹쳐서 붙였을 때, 색 테이프 전체의 길이를 구하세요.`) + tape,
      "11 1/3cm",
      p(`두 장의 길이를 더하면 겹친 부분이 두 번 세어집니다. 7 + 7 = 14(cm)에서 겹친 ${m(2, 2, 3)}cm를 한 번 빼야 합니다.`) +
      p(`전체 길이는 14 − ${m(2, 2, 3)} = ${f(42, 3)} − ${f(8, 3)} = ${f(34, 3)} = ${m(11, 1, 3)}(cm)입니다.`));
  }

  {
    const ring = sv("0 0 150 180", 170, "색 테이프 4장을 겹쳐 붙여 만든 고리",
      `<g transform="rotate(-22 80 90)"><ellipse cx="80" cy="90" rx="40" ry="72" fill="#e0e0e0"/><ellipse cx="80" cy="90" rx="29" ry="62" fill="#fff"/>` +
      [0, 90, 180, 270].map(a => { const r = a * Math.PI / 180, x1 = 80 + 29 * Math.sin(r), y1 = 90 - 62 * Math.cos(r), x2 = 80 + 40 * Math.sin(r), y2 = 90 - 72 * Math.cos(r); return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke-width="3"/>`; }).join("") + `</g>`);
    add(99, 98, "색 테이프를 겹쳐 붙여 만든 고리의 둘레 구하기",
      `<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">${p(`길이가 8cm인 색 테이프 4장을 ${m(1, 5, 8)}cm씩 겹쳐서 붙여 그림과 같은 고리를 만들었습니다. 고리의 둘레의 길이는 몇 cm인가요?`)}<div style="width:140px">${ring}</div></div>`,
      "25 4/8cm",
      p("색 테이프 4장을 고리 모양으로 이으면 겹치는 곳이 4군데입니다.") +
      p(`테이프 4장의 길이의 합은 8 × 4 = 32(cm)이고 겹친 부분은 ${m(1, 5, 8)} × 4 = ${f(13, 8)} × 4 = ${f(52, 8)} = ${m(6, 4, 8)}(cm)입니다.`) +
      p(`고리의 둘레는 32 − ${m(6, 4, 8)} = ${m(25, 4, 8)}(cm)입니다.`));
  }

  {
    const lb = (x, y, w, n, d) => lab(x, y, w, n, d, "km", 12);
    const hh = (x, y) => `<polygon points="${x - 11},${y} ${x},${y - 11} ${x + 11},${y}" fill="#fff"/><rect x="${x - 9}" y="${y}" width="18" height="14" fill="#fff"/>`;
    const bld = (x, y) => `<rect x="${x - 11}" y="${y - 10}" width="22" height="20" fill="#d9d9d9"/><rect x="${x - 5}" y="${y - 4}" width="10" height="6" fill="#fff"/>`;
    const map = sv("0 0 360 230", 400, "집, 백화점, 학교, 서점 사이의 거리를 나타낸 그림",
      ln(36, 76, 258, 66, 1.8) + ln(258, 66, 286, 150, 1.8) + ln(36, 76, 164, 188, 1.8) + ln(164, 188, 286, 150, 1.8) +
      `<path d="M36 76Q60 20 150 28Q220 32 258 66" stroke-dasharray="3 3" stroke-width="1.1"/>` +
      `<path d="M258 66Q320 90 286 150" stroke-dasharray="3 3" stroke-width="1.1"/>` +
      `<path d="M36 76Q10 170 164 188" stroke-dasharray="3 3" stroke-width="1.1"/>` +
      `<path d="M164 188Q220 220 286 150" stroke-dasharray="3 3" stroke-width="1.1"/>` +
      [[36, 76], [258, 66], [286, 150], [164, 188]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#222"/>`).join("") +
      hh(36, 52) + tx(20, 112, "집", 14) + bld(300, 38) + tx(326, 54, "백화점", 13) + bld(318, 148) + tx(340, 172, "학교", 13) + bld(150, 208) + tx(112, 214, "서점", 13) +
      lb(130, 28, 2, 3, 4) + lb(318, 98, 1, 1, 4) + lb(55, 151, "", 9, 4) + lb(240, 198, "", 6, 4));
    add(99, 99, "집에서 학교까지 백화점과 서점 중 어느 곳을 거쳐 가는 길이 더 가까운지 구하기",
      p("집에서 학교까지 가는 길을 나타낸 것입니다. 집에서 학교까지 갈 때 백화점과 서점 중에서 어느 곳을 거쳐 가는 것이 얼마나 더 가까운가요?") + map,
      "서점을 거쳐 가는 길이 1/4km 더 가깝습니다.",
      p(`백화점을 거쳐 가는 길: ${m(2, 3, 4)} + ${m(1, 1, 4)} = ${m(3, 4, 4)} = 4(km)`) +
      p(`서점을 거쳐 가는 길: ${f(9, 4)} + ${f(6, 4)} = ${f(15, 4)} = ${m(3, 3, 4)}(km)`) +
      p(`4 − ${m(3, 3, 4)} = ${f(1, 4)}이므로 서점을 거쳐 가는 길이 ${f(1, 4)}km 더 가깝습니다.`));
  }

  add(99, 100, "잘못 계산한 결과로 어떤 수를 구해 바르게 계산하기",
    p(`어떤 수에 ${m(2, 4, 11)}를 더해야 할 것을 잘못하여 ${m(4, 2, 11)}를 더했더니 ${m(10, 1, 11)}이 되었습니다. 바르게 계산하면 얼마인가요?`),
    "8 3/11",
    p(`어떤 수 = ${m(10, 1, 11)} − ${m(4, 2, 11)} = ${f(111, 11)} − ${f(46, 11)} = ${f(65, 11)} = ${m(5, 10, 11)}`) +
    p(`바르게 계산하면 ${m(5, 10, 11)} + ${m(2, 4, 11)} = ${m(7, 14, 11)} = ${m(8, 3, 11)}입니다.`));

  add(99, 101, "더한 뒤 빼야 할 것을 거꾸로 계산한 결과로 바른 값 구하기",
    p(`어떤 수에 ${m(5, 5, 17)}를 더한 후 ${m(4, 10, 17)}을 빼야 할 것을 잘못하여 ${m(5, 5, 17)}를 빼고 ${m(4, 10, 17)}을 더했더니 ${m(8, 14, 17)}가 되었습니다. 바르게 계산하면 얼마인가요?`),
    "10 4/17",
    p(`어떤 수 − ${m(5, 5, 17)} + ${m(4, 10, 17)} = ${m(8, 14, 17)}입니다.`) +
    p(`어떤 수 = ${m(8, 14, 17)} + ${m(5, 5, 17)} − ${m(4, 10, 17)} = ${m(13, 19, 17)} − ${m(4, 10, 17)} = ${m(14, 2, 17)} − ${m(4, 10, 17)} = ${f(240, 17)} − ${f(78, 17)} = ${f(162, 17)} = ${m(9, 9, 17)}`) +
    p(`바르게 계산하면 ${m(9, 9, 17)} + ${m(5, 5, 17)} − ${m(4, 10, 17)} = ${m(14, 14, 17)} − ${m(4, 10, 17)} = ${m(10, 4, 17)}입니다.`));

  add(99, 102, "사과와 배를 담은 바구니 무게에서 빈 바구니의 무게 구하기",
    p(`빈 바구니에 무게가 ${f(3, 10)}kg인 사과 3개와 ${f(6, 10)}kg인 배 2개를 담아 무게를 재어 보니 3kg이었습니다. 빈 바구니의 무게는 몇 kg인가요?`),
    "9/10kg",
    p(`사과 3개의 무게는 ${f(3, 10)} × 3 = ${f(9, 10)}(kg), 배 2개의 무게는 ${f(6, 10)} × 2 = ${f(12, 10)}(kg)입니다.`) +
    p(`사과와 배의 무게는 모두 ${f(9, 10)} + ${f(12, 10)} = ${f(21, 10)}(kg)입니다.`) +
    p(`빈 바구니의 무게는 3 − ${f(21, 10)} = ${f(30, 10)} − ${f(21, 10)} = ${f(9, 10)}(kg)입니다.`));

  add(99, 103, "구멍이 난 수조에서 10분 뒤에 남은 물의 양 구하기",
    p(`물이 ${m(12, 3, 11)}L 들어 있는 수조에 구멍이 나서 5분 동안 ${m(2, 9, 11)}L의 물이 빠져 나갔습니다. 수조에 구멍이 난지 10분이 지났을 때 수조에 남은 물은 몇 L인가요?`),
    "6 7/11L",
    p(`10분은 5분의 2배이므로 10분 동안 빠져 나간 물은 ${m(2, 9, 11)} × 2 = ${m(5, 7, 11)}(L)입니다.`) +
    p(`남은 물은 ${m(12, 3, 11)} − ${m(5, 7, 11)} = ${f(135, 11)} − ${f(62, 11)} = ${f(73, 11)} = ${m(6, 7, 11)}(L)입니다.`));

  // =====================================================================
  // PDF 100쪽 (인쇄 111쪽)
  // =====================================================================
  add(100, 104, "포도를 먹고 더 사 온 뒤 가지고 있는 포도의 무게 구하기",
    p(`성주는 포도 ${m(6, 1, 8)}kg 중에서 ${m(1, 5, 8)}kg씩 3일 동안 먹고 포도 ${m(2, 6, 8)}kg을 더 사왔습니다. 지금 성주가 가지고 있는 포도는 모두 몇 kg인가요?`),
    "4kg",
    p(`3일 동안 먹은 포도는 ${m(1, 5, 8)} × 3 = ${f(13, 8)} × 3 = ${f(39, 8)} = ${m(4, 7, 8)}(kg)입니다.`) +
    p(`먹고 남은 포도는 ${m(6, 1, 8)} − ${m(4, 7, 8)} = ${f(49, 8)} − ${f(39, 8)} = ${f(10, 8)} = ${m(1, 2, 8)}(kg)입니다.`) +
    p(`더 사온 포도를 더하면 ${m(1, 2, 8)} + ${m(2, 6, 8)} = ${m(3, 8, 8)} = 4(kg)입니다.`));

  add(100, 105, "마시고 남은 주스의 양으로 한 병의 양 구하기",
    p(`주스가 한 병 있습니다. 승현이가 전체의 ${f(5, 13)}만큼, 동생이 전체의 ${f(3, 13)}만큼 마셨습니다. 남은 주스가 100mL라면 주스 한 병은 몇 mL인가요?`),
    "260mL",
    p(`마신 주스는 전체의 ${f(5, 13)} + ${f(3, 13)} = ${f(8, 13)}이므로 남은 주스는 전체의 ${f(5, 13)}입니다.`) +
    p(`전체의 ${f(5, 13)}가 100mL이므로 전체의 ${f(1, 13)}은 20mL이고, 한 병은 20 × 13 = 260(mL)입니다.`));

  add(100, 106, "구슬을 뺀 병의 무게로 빈 병의 무게 구하기",
    p(`무게가 같은 구슬 4개를 담은 병의 무게를 재어 보니 ${m(2, 1, 6)}kg이었습니다. 이 중에서 구슬 2개를 빼고 무게를 다시 재어 보니 ${m(1, 3, 6)}kg이었습니다. 빈 병의 무게는 몇 kg인가요?`),
    "5/6kg",
    p(`구슬 2개의 무게는 ${m(2, 1, 6)} − ${m(1, 3, 6)} = ${f(13, 6)} − ${f(9, 6)} = ${f(4, 6)}(kg)입니다.`) +
    p(`구슬 2개를 뺀 병에는 구슬 2개가 남아 있으므로 빈 병의 무게는 ${m(1, 3, 6)} − ${f(4, 6)} = ${f(9, 6)} − ${f(4, 6)} = ${f(5, 6)}(kg)입니다.`));

  add(100, 107, "하루에 늦어지는 시계가 3일 뒤에 가리키는 시각 구하기",
    p(`하루에 ${m(2, 1, 6)}분씩 늦어지는 시계가 있습니다. 이 시계를 오전 10시에 정확하게 맞추어 놓았습니다. 3일 후 오전 10시에 이 시계는 몇 시 몇 분 몇 초를 가리키겠습니까?`),
    "9시 53분 30초",
    p(`3일 동안 늦어지는 시간은 ${m(2, 1, 6)} × 3 = ${f(13, 6)} × 3 = ${f(39, 6)} = ${m(6, 3, 6)}(분)입니다.`) +
    p(`${f(3, 6)}분은 30초이므로 6분 30초 늦어집니다.`) +
    p("3일 후 오전 10시에 이 시계는 10시보다 6분 30초 전인 9시 53분 30초를 가리킵니다."));

  add(100, 108, "물통의 물이 줄었을 때 무게로 물통만의 무게 구하기",
    p(`물이 가득 들어있는 물통의 무게가 ${m(21, 5, 12)}kg이라고 합니다. 물통의 물이 ${f(1, 3)}만큼 줄었을 때 물통의 무게를 다시 재어 보았더니 ${m(16, 11, 12)}kg이었습니다. 물통만의 무게는 몇 kg인가요?`),
    "7 11/12kg",
    p(`물이 ${f(1, 3)}만큼 줄었을 때 줄어든 무게는 ${m(21, 5, 12)} − ${m(16, 11, 12)} = ${f(257, 12)} − ${f(203, 12)} = ${f(54, 12)} = ${m(4, 6, 12)}(kg)입니다.`) +
    p(`이것이 물 전체의 ${f(1, 3)}이므로 물 전체의 무게는 ${m(4, 6, 12)} × 3 = ${m(13, 6, 12)}(kg)입니다.`) +
    p(`물통만의 무게는 ${m(21, 5, 12)} − ${m(13, 6, 12)} = ${f(257, 12)} − ${f(162, 12)} = ${f(95, 12)} = ${m(7, 11, 12)}(kg)입니다.`));

  add(100, 109, "색종이를 겹쳐 붙여 만든 직사각형의 네 변의 길이의 합 구하기",
    p(`한 변이 10cm인 정사각형 모양의 색종이 5장을 ${m(2, 4, 7)}cm씩 겹쳐서 이어 붙여 직사각형을 만들었습니다. 만든 직사각형의 네 변의 길이의 합은 몇 cm인가요?`),
    "99 3/7cm",
    p(`색종이 5장을 이으면 겹치는 곳이 4군데이므로 가로의 길이는 10 × 5 − ${m(2, 4, 7)} × 4 = 50 − ${f(72, 7)} = ${f(350, 7)} − ${f(72, 7)} = ${f(278, 7)} = ${m(39, 5, 7)}(cm)입니다.`) +
    p("세로의 길이는 색종이 한 변의 길이인 10cm입니다.") +
    p(`네 변의 길이의 합은 (${m(39, 5, 7)} + 10) × 2 = ${m(49, 5, 7)} × 2 = ${m(98, 10, 7)} = ${m(99, 3, 7)}(cm)입니다.`));

  add(100, 110, "두 사람의 밤 무게를 같게 하기 위해 옮길 밤의 무게 구하기",
    p(`소희의 바구니에는 ${m(4, 3, 10)}kg의 밤이 들어 있고 은혜의 바구니에는 ${m(6, 7, 10)}kg의 밤이 들어 있습니다. 밤이 들어 있는 두 사람의 바구니의 무게를 같게 하려면 은혜는 소희에게 몇 kg의 밤을 주어야 하나요? 단, 두 사람이 가지고 있는 바구니만의 무게는 같습니다.`),
    "1 2/10kg",
    p("바구니만의 무게가 같으므로 밤의 무게를 같게 하면 됩니다.") +
    p(`두 사람의 밤의 합은 ${m(4, 3, 10)} + ${m(6, 7, 10)} = ${m(10, 10, 10)} = 11(kg)이므로 같게 하면 각각 ${m(5, 5, 10)}kg씩입니다.`) +
    p(`은혜가 소희에게 주어야 하는 밤은 ${m(6, 7, 10)} − ${m(5, 5, 10)} = ${m(1, 2, 10)}(kg)입니다.`));

  add(100, 111, "두 사람의 콩의 무게를 같게 하려면 옮길 무게 구하기",
    p(`형은 ${f(7, 8)}kg의 콩을 가지고 있고, 동생은 ${m(1, 5, 8)}kg의 콩을 가지고 있습니다. 두 사람이 같은 무게의 콩을 가지려면 동생은 형에게 몇 kg의 콩을 주어야 하겠습니까?`),
    "3/8kg",
    p(`두 사람의 콩의 합은 ${f(7, 8)} + ${m(1, 5, 8)} = ${f(7, 8)} + ${f(13, 8)} = ${f(20, 8)}(kg)이므로 같게 하면 각각 ${f(10, 8)}kg씩입니다.`) +
    p(`동생이 형에게 주어야 하는 콩은 ${f(13, 8)} − ${f(10, 8)} = ${f(3, 8)}(kg)입니다.`));

  // =====================================================================
  // PDF 101쪽 (인쇄 112쪽) 6. 분수의 덧셈과 뺄셈의 활용 → 7. 조건에 맞는 분수
  // =====================================================================
  add(101, 112, "규칙에 따라 늘어놓은 분수에서 9번째 수와 13번째 수의 차 구하기",
    p("분수를 다음과 같은 규칙으로 늘어놓을 때, 9번째 수와 13번째 수의 차를 구하세요.") +
    `<div style="text-align:center;margin:8px 0">${m(1, 14, 15)}, ${m(3, 13, 15)}, ${m(5, 12, 15)}, ${m(7, 11, 15)}, ${m(9, 10, 15)}, ${m(11, 9, 15)}, …</div>`,
    "7 11/15",
    p(`자연수 부분은 1, 3, 5, …로 2씩 커지고, 분자는 14, 13, 12, …로 1씩 작아집니다. 분모는 15로 같습니다.`) +
    p(`□번째 수는 자연수 부분이 (□ × 2 − 1), 분자가 (15 − □)입니다.`) +
    p(`9번째 수: ${m(17, 6, 15)}, 13번째 수: ${m(25, 2, 15)}`) +
    p(`차는 ${m(25, 2, 15)} − ${m(17, 6, 15)} = ${f(377, 15)} − ${f(261, 15)} = ${f(116, 15)} = ${m(7, 11, 15)}입니다.`));

  add(101, 113, "양초가 타는 길이를 이용해 1시간 뒤 더 짧은 양초 구하기",
    p(`길이가 20cm인 빨간 양초와 노란 양초가 있습니다. 두 양초에 불을 붙이고 15분 후에 빨간 양초의 길이를 재었더니 ${m(17, 1, 6)}cm였고 20분 후에 노란 양초의 길이를 재었더니 ${m(16, 5, 6)}cm였습니다. 두 양초에 불을 붙인 지 1시간이 되었을 때 어떤 양초의 길이가 얼마나 더 짧은지 구하세요.`),
    "빨간 양초가 1 5/6cm 더 짧습니다.",
    p(`빨간 양초는 15분에 20 − ${m(17, 1, 6)} = ${f(120, 6)} − ${f(103, 6)} = ${f(17, 6)}(cm) 탑니다. 1시간(60분)은 15분의 4배이므로 ${f(17, 6)} × 4 = ${f(68, 6)}(cm) 타서 ${f(120, 6)} − ${f(68, 6)} = ${f(52, 6)} = ${m(8, 4, 6)}(cm)가 남습니다.`) +
    p(`노란 양초는 20분에 20 − ${m(16, 5, 6)} = ${f(120, 6)} − ${f(101, 6)} = ${f(19, 6)}(cm) 탑니다. 1시간(60분)은 20분의 3배이므로 ${f(19, 6)} × 3 = ${f(57, 6)}(cm) 타서 ${f(120, 6)} − ${f(57, 6)} = ${f(63, 6)} = ${m(10, 3, 6)}(cm)가 남습니다.`) +
    p(`${m(10, 3, 6)} − ${m(8, 4, 6)} = ${f(63, 6)} − ${f(52, 6)} = ${f(11, 6)} = ${m(1, 5, 6)}이므로 빨간 양초가 ${m(1, 5, 6)}cm 더 짧습니다.`));

  add(101, 114, "★Jump★ 빨리 가는 시계가 며칠 뒤에 가리키는 시각 구하기",
    p(`★Jump★ 하루에 ${m(3, 7, 60)}분씩 빨리 가는 시계가 있습니다. 이 시계를 2월 1일 오후 2시에 정확하게 맞추어 놓았습니다. 같은 달 2월 12일 오후 2시에 이 시계는 몇 시 몇 분 몇 초를 가리키겠습니까?`),
    "2시 34분 17초",
    p("2월 1일 오후 2시부터 2월 12일 오후 2시까지는 11일입니다.") +
    p(`11일 동안 빨라지는 시간은 ${m(3, 7, 60)} × 11 = ${f(187, 60)} × 11 = ${f(2057, 60)} = ${m(34, 17, 60)}(분)입니다.`) +
    p(`${f(17, 60)}분은 17초이므로 34분 17초 빨라집니다. 따라서 이 시계는 오후 2시 34분 17초를 가리킵니다.`));

  add(101, 115, "★Jump★ 버스가 다리를 완전히 통과하려면 더 가야 하는 거리 구하기",
    p(`★Jump★ 버스가 길이가 ${m(91, 2, 10)}m인 다리를 지나고 있습니다. 이 버스의 앞이 다리의 ${f(1, 3)}인 지점에 있고 버스의 길이는 ${m(9, 7, 10)}m입니다. 버스가 다리를 완전히 통과하려면 몇 m를 더 가야 하나요?`),
    "70 5/10m",
    p(`버스의 앞이 다리의 ${f(1, 3)}인 지점에 있으므로 버스의 앞에서 다리의 끝까지는 다리의 ${f(2, 3)}입니다.`) +
    p(`다리의 ${f(1, 3)}은 ${f(912, 10)} ÷ 3 = ${f(304, 10)} = ${m(30, 4, 10)}(m)이므로 다리의 ${f(2, 3)}는 ${m(30, 4, 10)} × 2 = ${m(60, 8, 10)}(m)입니다.`) +
    p(`버스가 다리를 완전히 통과하려면 버스의 뒤까지 다리를 벗어나야 하므로 ${m(60, 8, 10)} + ${m(9, 7, 10)} = ${m(69, 15, 10)} = ${m(70, 5, 10)}(m)를 더 가야 합니다.`));

  add(101, 116, "같은 수만큼씩 크게 뛰어서 센 분수에서 ㉠, ㉡, ㉢의 합 구하기",
    p("다음은 같은 수만큼씩 크게 뛰어서 센 것입니다. ㉠, ㉡, ㉢에 알맞은 분수의 합을 구하세요.") +
    `<div style="text-align:center;margin:8px 0">${f(5, 8)} − ${sq("㉠")} − ${m(3, 5, 8)} − ${sq("㉡")} − ${sq("㉢")}</div>`,
    "13 7/8",
    p(`${f(5, 8)}에서 ${m(3, 5, 8)}까지는 두 번 뛰어 센 것이고, 두 수의 차는 ${m(3, 5, 8)} − ${f(5, 8)} = 3입니다. 한 번에 뛰는 수는 3 ÷ 2 = ${m(1, 1, 2)} = ${m(1, 4, 8)}입니다.`) +
    p(`㉠ = ${f(5, 8)} + ${m(1, 4, 8)} = ${m(2, 1, 8)}, ㉡ = ${m(3, 5, 8)} + ${m(1, 4, 8)} = ${m(5, 1, 8)}, ㉢ = ${m(5, 1, 8)} + ${m(1, 4, 8)} = ${m(6, 5, 8)}`) +
    p(`합은 ${m(2, 1, 8)} + ${m(5, 1, 8)} + ${m(6, 5, 8)} = ${m(13, 7, 8)}입니다.`));

  add(101, 117, "수 카드 3장으로 만든 분모가 8인 대분수의 합과 차 구하기",
    p("2부터 8까지 적힌 7장의 수 카드 중에서 3장을 뽑아 분모가 8인 대분수를 만들려고 합니다. 만들 수 있는 대분수 중에서 가장 큰 수와 두 번째로 큰 수의 합과 차를 각각 구하세요."),
    "합 15 3/8, 차 1/8",
    p("분모가 8이므로 카드 8을 분모에 쓰고, 나머지 두 장은 자연수 부분과 분자에 씁니다. 분자는 8보다 작아야 하므로 2~7 중에서 고릅니다.") +
    p(`가장 큰 대분수: 자연수 부분 7, 분자 6 → ${m(7, 6, 8)}`) +
    p(`두 번째로 큰 대분수: 자연수 부분 7, 분자 5 → ${m(7, 5, 8)}`) +
    p(`합: ${m(7, 6, 8)} + ${m(7, 5, 8)} = ${m(14, 11, 8)} = ${m(15, 3, 8)}, 차: ${m(7, 6, 8)} − ${m(7, 5, 8)} = ${f(1, 8)}`));

  add(101, 118, "식을 만족하는 세 자리 자연수 ㉠㉡㉢ 구하기",
    p("㉠, ㉡, ㉢은 1, 2, 3, 4, 5 중 서로 다른 수입니다. 다음 식을 만족하는 세 자리 자연수 ㉠㉡㉢을 모두 구하세요.") +
    `<div style="text-align:center;margin:8px 0;font-size:1.1em">6 − ${m("㉠", "㉡", 6)} = ${f("㉢", 6)}</div>`,
    "524, 542",
    p(`6 = ${f(36, 6)}이고 ${m("㉠", "㉡", 6)} = ${f("㉠ × 6 + ㉡", 6)}이므로 ${f(36, 6)} − ${f("㉠ × 6 + ㉡", 6)} = ${f("㉢", 6)}, 즉 ㉠ × 6 + ㉡ + ㉢ = 36입니다.`) +
    p("㉡ + ㉢은 서로 다른 두 수의 합이므로 최대 5 + 4 = 9입니다. 따라서 ㉠ × 6 ≥ 27, ㉠ = 5입니다.") +
    p("㉠ = 5이면 ㉡ + ㉢ = 36 − 30 = 6이고, 5가 아닌 서로 다른 두 수의 합이 6인 경우는 2와 4뿐입니다.") +
    p("따라서 ㉠㉡㉢은 524, 542입니다."));

  add(101, 119, "대분수 뺄셈 식이 부등식을 만족할 때 □에 들어갈 가장 큰 자연수 구하기",
    p("□ 안에 들어갈 수 있는 자연수 중 가장 큰 수를 구하세요.") +
    BOX(`${m(6, 4, 7)} − ${m(2, "□", 7)} &gt; ${m(2, 2, 7)} + ${m(1, 3, 7)}`),
    "5",
    p(`오른쪽: ${m(2, 2, 7)} + ${m(1, 3, 7)} = ${m(3, 5, 7)} = ${f(26, 7)}`) +
    p(`왼쪽: ${m(6, 4, 7)} − ${m(2, "□", 7)} = ${f(46, 7)} − ${f("14 + □", 7)} = ${f("32 − □", 7)}`) +
    p(`${f("32 − □", 7)} > ${f(26, 7)}에서 32 − □ > 26이므로 □ < 6입니다. 따라서 □에 들어갈 수 있는 가장 큰 자연수는 5입니다.`));

  // =====================================================================
  // PDF 102쪽 (인쇄 113쪽)
  // =====================================================================
  add(102, 120, "대분수 뺄셈 식에서 ㉮×㉯가 가장 클 때의 값 구하기",
    p("대분수로만 만들어진 다음 식에서 ㉮×㉯가 가장 클 때, 그 값을 구하세요.") +
    BOX(`${m(6, "㉮", 20)} − ${m(4, "㉯", 20)} = ${m(1, 3, 20)} + ${m(1, 6, 20)}`),
    "190",
    p(`오른쪽: ${m(1, 3, 20)} + ${m(1, 6, 20)} = ${m(2, 9, 20)}`) +
    p(`6 − 4 = 2이고 분수 부분의 차가 ${f(9, 20)}이므로 ${f("㉮", 20)} − ${f("㉯", 20)} = ${f(9, 20)}, 즉 ㉮ − ㉯ = 9입니다.`) +
    p("대분수이므로 ㉮, ㉯는 20보다 작은 자연수입니다. ㉮ = ㉯ + 9이므로 ㉯는 10 이하입니다.") +
    p("㉮ × ㉯는 ㉯가 클수록 커지므로 ㉯ = 10, ㉮ = 19일 때 가장 크고 그 값은 19 × 10 = 190입니다."));

  add(102, 121, "대분수 뺄셈 식에서 □+◇가 가장 클 때의 값 구하기",
    p("대분수로만 만들어진 뺄셈식에서 □+◇가 가장 클 때의 값을 구하세요.") +
    BOX(`${m(5, "□", 6)} − ${m(4, "◇", 6)} = ${m(1, 2, 6)}`),
    "8",
    p(`5 − 4 = 1이고 분수 부분의 차가 ${f(2, 6)}이므로 ${f("□", 6)} − ${f("◇", 6)} = ${f(2, 6)}, 즉 □ − ◇ = 2입니다.`) +
    p("대분수이므로 □, ◇는 6보다 작은 자연수입니다. □ = ◇ + 2이므로 ◇는 3 이하입니다.") +
    p("□ + ◇ = ◇ × 2 + 2는 ◇가 클수록 커지므로 ◇ = 3, □ = 5일 때 가장 크고 그 값은 5 + 3 = 8입니다."));

  add(102, 122, "일정한 규칙으로 늘어놓은 분수에서 7 3/8의 순서 구하기",
    p(`${f(1, 8)}, ${f(2, 8)}, ${f(3, 8)}, ${f(4, 8)}, ${f(5, 8)}, ${f(6, 8)}, ${f(7, 8)}, 1, ${m(1, 1, 8)}, ${m(1, 2, 8)}, …와 같이 분수를 늘어놓을 때 ${m(7, 3, 8)}은 몇 번째 수인가요?`),
    "59번째",
    p(`분자가 1씩 커지는 ${f(1, 8)}, ${f(2, 8)}, ${f(3, 8)}, …을 차례로 늘어놓은 것이므로 ${f("□", 8)}은 □번째 수입니다.`) +
    p(`${m(7, 3, 8)} = ${f(59, 8)}이므로 59번째 수입니다.`));

  add(102, 123, "일정한 규칙으로 나열된 분수에서 11번째 분수 구하기",
    p("다음은 어떤 규칙으로 나열된 분수들입니다. 11번째 분수를 구하세요.") +
    BOX(`${m(11, 2, 3)}, ${m(12, 3, 4)}, ${m(13, 4, 5)}, ${m(14, 5, 6)}, …`),
    "21 12/13",
    p("자연수 부분은 11, 12, 13, …으로 1씩 커지고, 분자는 2, 3, 4, …로 1씩 커지고, 분모는 3, 4, 5, …로 1씩 커집니다.") +
    p("□번째 수는 자연수 부분이 □ + 10, 분자가 □ + 1, 분모가 □ + 2입니다.") +
    p(`11번째 수는 자연수 부분 21, 분자 12, 분모 13이므로 ${m(21, 12, 13)}입니다.`));

  add(102, 124, "일정한 규칙에 따라 늘어놓은 수에서 40번째 분수를 대분수로 나타내기",
    p("일정한 규칙에 따라 수를 늘어놓았습니다. 40번째 분수를 대분수로 나타내세요.") +
    BOX(`3, ${f(5, 2)}, ${f(7, 3)}, ${f(9, 4)}, ${f(11, 5)}, …`),
    "2 1/40",
    p(`3 = ${f(3, 1)}로 보면 분모는 1, 2, 3, 4, …이고 분자는 3, 5, 7, 9, …로 2씩 커집니다.`) +
    p(`□번째 분수는 분모가 □, 분자가 □ × 2 + 1입니다.`) +
    p(`40번째 분수는 ${f(81, 40)}이고 대분수로 나타내면 ${m(2, 1, 40)}입니다.`));

  add(102, 125, "일정한 규칙으로 나열된 분수에서 47번째 수와 55번째 수의 차 구하기",
    p("다음과 같이 일정한 규칙에 따라 나열된 분수가 있습니다. 47번째 수와 55번째 수의 차를 구하세요.") +
    BOX(`1, ${f(1, 2)}, 1, ${f(1, 3)}, ${f(2, 3)}, 1, ${f(1, 4)}, ${f(2, 4)}, ${f(3, 4)}, …`),
    "8/10 (= 4/5)",
    p(`분모가 같은 분수를 한 묶음으로 보면 (1), (${f(1, 2)}, 1), (${f(1, 3)}, ${f(2, 3)}, 1), (${f(1, 4)}, ${f(2, 4)}, ${f(3, 4)}, …)으로 묶을 수 있습니다. 분모가 □인 묶음은 ${f(1, "□")}부터 ${f("□", "□")}(=1)까지 □개입니다.`) +
    p("1부터 9까지 묶음의 수의 개수는 1 + 2 + … + 9 = 45(개)이므로 46번째부터 10번째 묶음(분모 10)이 시작됩니다.") +
    p(`46번째는 ${f(1, 10)}, 47번째는 ${f(2, 10)}이고, 10번째 묶음의 끝인 55번째는 ${f(10, 10)} = 1입니다.`) +
    p(`55번째 수와 47번째 수의 차는 1 − ${f(2, 10)} = ${f(8, 10)}입니다.`));

  add(102, 126, "100개의 분수 중 분자가 10으로 나뉜 대분수에서 합이 10인 분수의 합 구하기",
    p(`다음과 같은 규칙으로 나열된 100개의 분수를 대분수인 ㉮ ${f("㉯", 10)}꼴로 나타낼 때, ㉮와 ㉯의 합이 10인 분수들의 합을 구하세요.`) +
    BOX(`${f(1, 10)} ${f(2, 10)} ${f(3, 10)} ${f(4, 10)} … ${f(99, 10)} ${f(100, 10)}`),
    "49 5/10 (= 495/10)",
    p(`${f("□", 10)}를 대분수 ㉮ ${f("㉯", 10)}로 나타내면 분자 □는 ㉮ × 10 + ㉯입니다. (㉯는 10보다 작은 자연수)`) +
    p("㉮ + ㉯ = 10인 경우는 (㉮, ㉯) = (1, 9), (2, 8), (3, 7), (4, 6), (5, 5), (6, 4), (7, 3), (8, 2), (9, 1)입니다.") +
    p(`분자는 각각 19, 28, 37, 46, 55, 64, 73, 82, 91이므로 ${f(19, 10)}, ${f(28, 10)}, …, ${f(91, 10)}입니다.`) +
    p(`분자의 합은 19 + 28 + 37 + 46 + 55 + 64 + 73 + 82 + 91 = 495이므로 구하는 합은 ${f(495, 10)} = ${m(49, 5, 10)}입니다.`));

  add(102, 127, "두 대분수의 합이 10보다 크고 11보다 작을 때 두 자리 수 ㉠㉡ 구하기",
    p("두 대분수를 더하는 다음 식을 계산한 값이 10보다 크고 11보다 작습니다. ㉠과 ㉡으로 만들 수 있는 두 자리 수 ㉠㉡을 모두 구하세요.") +
    `<div style="text-align:center;margin:8px 0;font-size:1.1em">${m(3, 5, 7)} + ${m("㉠", "㉡", 7)}</div>`,
    "63, 64, 65, 66, 71",
    p(`㉠은 자연수 부분, ㉡은 분수 ${f("㉡", 7)}의 분자(1~6)입니다. 합은 3 + ㉠ + ${f("5 + ㉡", 7)}입니다.`) +
    p(`㉠ = 7이면 합이 10 + ${f("5 + ㉡", 7)}이므로 ${f("5 + ㉡", 7)}이 1보다 작아야 하고, 5 + ㉡ < 7에서 ㉡ = 1입니다. → 71`) +
    p(`㉠ = 6이면 합이 9 + ${f("5 + ㉡", 7)}이므로 ${f("5 + ㉡", 7)}이 1보다 크고 2보다 작아야 합니다. 7 < 5 + ㉡ < 14에서 ㉡ = 3, 4, 5, 6입니다. → 63, 64, 65, 66`) +
    p(`㉠이 5 이하이면 합은 3 + 5 + ${f(11, 7)} = ${m(9, 4, 7)}보다 크지 않아 10보다 클 수 없고, ㉠이 8 이상이면 합이 3 + 8 + ${f(6, 7)}보다 커서 11보다 작을 수 없습니다.`) +
    p("따라서 구하는 두 자리 수는 63, 64, 65, 66, 71입니다."));

  // =====================================================================
  // PDF 103쪽 (인쇄 114쪽) 8. 식을 세워 풀기
  // =====================================================================
  add(103, 128, "분모가 같은 두 분수의 합과 차로 ㉠+㉡+㉢ 구하기",
    p(`분모가 같은 두 분수 ${f("㉡", "㉠")}과 ${f("㉢", "㉠")}의 합이 ${m(4, 6, 7)}이고, 차가 ${m(1, 5, 7)}입니다. 이때, ㉠+㉡+㉢의 값은 얼마인가요?`),
    "41",
    p(`분모가 같으므로 분모 ㉠은 7입니다. 합 ${m(4, 6, 7)} = ${f(34, 7)}, 차 ${m(1, 5, 7)} = ${f(12, 7)}입니다.`) +
    p(`큰 분수의 분자는 (34 + 12) ÷ 2 = 23, 작은 분수의 분자는 (34 − 12) ÷ 2 = 11입니다. 따라서 두 분수는 ${f(23, 7)}과 ${f(11, 7)}입니다.`) +
    p("㉠ + ㉡ + ㉢ = 7 + 23 + 11 = 41입니다."));

  add(103, 129, "분모가 11인 두 대분수의 합과 차로 두 대분수 구하기",
    p(`분모가 11인 두 대분수의 합이 ${m(8, 4, 11)}, 차가 ${m(3, 3, 11)}일 때, 두 대분수를 구하세요.`),
    "2 6/11, 5 9/11",
    p(`합 ${m(8, 4, 11)} = ${f(92, 11)}, 차 ${m(3, 3, 11)} = ${f(36, 11)}입니다.`) +
    p(`큰 수는 (92 + 36) ÷ 2 = 64이므로 ${f(64, 11)} = ${m(5, 9, 11)}, 작은 수는 (92 − 36) ÷ 2 = 28이므로 ${f(28, 11)} = ${m(2, 6, 11)}입니다.`));

  add(103, 130, "합과 차가 주어진 두 대분수 구하기",
    p(`합이 ${m(10, 1, 7)}이고 차가 ${m(2, 3, 7)}인 두 대분수를 각각 구하세요.`),
    "6 2/7, 3 6/7",
    p(`합 ${m(10, 1, 7)} = ${f(71, 7)}, 차 ${m(2, 3, 7)} = ${f(17, 7)}입니다.`) +
    p(`큰 수의 분자는 (71 + 17) ÷ 2 = 44이므로 ${f(44, 7)} = ${m(6, 2, 7)}, 작은 수의 분자는 (71 − 17) ÷ 2 = 27이므로 ${f(27, 7)} = ${m(3, 6, 7)}입니다.`));

  {
    const ln131 = sv("0 0 520 150", 500, "한 직선 위에서 점선으로 길이를 나타낸 그림",
      ln(20, 72, 480, 72, 1.8) + [20, 336, 410, 480].map(x => ln(x, 66, x, 78, 1.5)).join("") +
      `<path d="M20 72Q250 -34 480 72" stroke-dasharray="3 3" stroke-width="1.1"/>` +
      `<path d="M20 72Q215 20 410 72" stroke-dasharray="3 3" stroke-width="1.1"/>` +
      `<path d="M20 72Q178 130 336 72" stroke-dasharray="3 3" stroke-width="1.1"/>` +
      `<path d="M336 78Q373 104 410 78M410 78Q445 104 480 78" stroke-dasharray="3 3" stroke-width="1.1"/>` +
      lab(250, 24, 8, 2, 25, "", 14) + `<rect x="204" y="35" width="22" height="22" fill="#fff"/>` +
      lab(178, 108, 5, 19, 25, "", 14) +
      `<path d="M373 96c-4-5-11-3-11 3 0 6 11 12 11 12s11-6 11-12c0-6-7-8-11-3z" fill="#9a9a9a" stroke="#222" stroke-width="1"/>` +
      `<path d="M445 96c-4-5-11-3-11 3 0 6 11 12 11 12s11-6 11-12c0-6-7-8-11-3z" fill="#9a9a9a" stroke="#222" stroke-width="1"/>`);
    add(103, 131, "하트가 같은 수일 때 □에 알맞은 수 구하기",
      p("♡가 같은 수를 나타낼 때 □ 안에 알맞은 수를 구하세요.") + ln131,
      "6 23/25",
      p(`전체 ${m(8, 2, 25)}에서 ${m(5, 19, 25)}를 뺀 길이가 ♡ 2개의 길이입니다. ${m(8, 2, 25)} − ${m(5, 19, 25)} = ${f(202, 25)} − ${f(144, 25)} = ${f(58, 25)} = ${m(2, 8, 25)}입니다.`) +
      p(`♡ 1개는 ${f(58, 25)} ÷ 2 = ${f(29, 25)} = ${m(1, 4, 25)}입니다.`) +
      p(`□는 ${m(5, 19, 25)}에 ♡ 1개를 더한 길이이므로 □ = ${m(5, 19, 25)} + ${m(1, 4, 25)} = ${m(6, 23, 25)}입니다.`));
  }

  {
    const fig132 = sv("0 0 400 100", 420, "점 ㉮, ㉯, ㉰, ㉱이 한 직선 위에 있는 그림",
      ln(30, 58, 350, 58, 1.8) + [30, 100, 170, 350].map(x => ln(x, 52, x, 64, 1.5)).join("") +
      `<path d="M170 52Q260 20 350 52" stroke-dasharray="3 3" stroke-width="1.1"/>` +
      [[30, "㉮"], [100, "㉯"], [170, "㉰"], [350, "㉱"]].map(([x, t]) => tx(x, 82, t, 15)).join("") +
      lab(260, 26, 12, 2, 11, "km", 14));
    add(103, 132, "㉮~㉱의 거리와 같은 구간의 조건으로 ㉯에서 ㉰까지의 거리 구하기",
      p(`㉮에서 ㉱까지의 거리는 ${m(20, 10, 11)}km입니다. ㉮에서 ㉯까지의 거리와 ㉯에서 ㉰까지의 거리가 같다면 ㉯에서 ㉰까지의 거리를 구하세요.`) + fig132,
      "4 4/11km",
      p(`㉮에서 ㉰까지의 거리는 ㉮에서 ㉱까지의 거리에서 ㉰에서 ㉱까지의 거리를 뺀 값이므로 ${m(20, 10, 11)} − ${m(12, 2, 11)} = ${f(230, 11)} − ${f(134, 11)} = ${f(96, 11)} = ${m(8, 8, 11)}(km)입니다.`) +
      p(`㉮에서 ㉯까지와 ㉯에서 ㉰까지의 거리가 같으므로 ㉯에서 ㉰까지는 ${m(8, 8, 11)}의 반입니다.`) +
      p(`${f(96, 11)} ÷ 2 = ${f(48, 11)} = ${m(4, 4, 11)}(km)입니다.`));
  }

  add(103, 133, "합과 차로 두 사람의 리본 길이 구하기",
    p(`세빈이와 윤건이가 가진 리본 길이의 합은 ${m(5, 11, 12)}m이고, 세빈이는 윤건이가 가진 리본보다 ${f(1, 12)}m 더 긴 리본을 가지고 있습니다. 두 사람이 가진 리본의 길이를 각각 구하세요.`),
    "세빈 3m, 윤건 2 11/12m",
    p(`세빈이는 윤건이보다 ${f(1, 12)}m 더 길기 때문에 세빈이의 길이에서 ${f(1, 12)}m를 빼면 윤건이의 길이와 같아집니다.`) +
    p(`합에서 ${f(1, 12)}를 빼면 윤건이의 2배이므로 ${m(5, 11, 12)} − ${f(1, 12)} = ${m(5, 10, 12)} = ${f(70, 12)}이고 윤건이의 길이는 ${f(70, 12)} ÷ 2 = ${f(35, 12)} = ${m(2, 11, 12)}(m)입니다.`) +
    p(`세빈이의 길이는 ${m(2, 11, 12)} + ${f(1, 12)} = 3(m)입니다.`));

  add(103, 134, "분모가 9인 세 가분수의 분자 관계로 세 가분수 구하기",
    p(`분모가 9인 세 가분수 ㉠, ㉡, ㉢이 있습니다. 세 가분수의 분자는 ㉠이 ㉡보다 2 작고, ㉢은 ㉡보다 5 크다고 합니다. 세 가분수의 합이 ${m(5, 3, 9)}일 때, 세 가분수를 각각 구하세요.`),
    "㉠ 13/9, ㉡ 15/9, ㉢ 20/9",
    p(`세 가분수의 합 ${m(5, 3, 9)} = ${f(48, 9)}이므로 세 분자의 합은 48입니다.`) +
    p("㉡의 분자를 □라고 하면 ㉠의 분자는 □ − 2, ㉢의 분자는 □ + 5이므로 (□ − 2) + □ + (□ + 5) = □ × 3 + 3 = 48입니다.") +
    p(`□ × 3 = 45에서 □ = 15입니다. ㉡ = ${f(15, 9)}, ㉠ = ${f(13, 9)}, ㉢ = ${f(20, 9)}입니다.`));

  add(103, 135, "두 분수의 조건으로 ㉮+㉯의 값 구하기",
    p("㉮는 분모와 분자의 합이 33이고 차가 15인 진분수입니다. ㉯는 분모와 분자의 합이 32이고 분모와 분자가 각각 8로 나누어떨어지는 진분수입니다. ㉮+㉯의 값은 얼마인지 구하세요."),
    "17/24",
    p(`㉮는 진분수이므로 분모가 더 큽니다. 분모는 (33 + 15) ÷ 2 = 24, 분자는 (33 − 15) ÷ 2 = 9이므로 ㉮ = ${f(9, 24)}입니다.`) +
    p("㉯의 분모와 분자는 8의 배수이고 합이 32이므로 (분자, 분모)는 (8, 24), (16, 16), (24, 8)이 가능합니다. 이 중 진분수는 분자가 분모보다 작은 (8, 24)뿐입니다.") +
    p(`㉯ = ${f(8, 24)}이므로 ㉮ + ㉯ = ${f(9, 24)} + ${f(8, 24)} = ${f(17, 24)}입니다.`));

  // =====================================================================
  // PDF 104쪽 (인쇄 115쪽)
  // =====================================================================
  add(104, 136, "세 사람의 키의 합으로 수민이의 키 구하기",
    p(`정태와 수민이의 키의 합은 ${m(3, 4, 19)}m, 수민이와 강민이의 키의 합은 ${m(3, 2, 19)}m, 강민이와 정태의 키의 합은 ${m(3, 7, 19)}m입니다. 수민이의 키를 구하세요.`),
    "1 9/19m",
    p(`세 합을 모두 더하면 세 사람의 키의 합의 2배이므로 ${m(3, 4, 19)} + ${m(3, 2, 19)} + ${m(3, 7, 19)} = ${m(9, 13, 19)} = ${f(184, 19)}입니다.`) +
    p(`세 사람의 키의 합은 ${f(184, 19)} ÷ 2 = ${f(92, 19)} = ${m(4, 16, 19)}(m)입니다.`) +
    p(`수민이의 키는 세 사람의 키의 합에서 강민이와 정태의 키의 합을 뺀 값이므로 ${m(4, 16, 19)} − ${m(3, 7, 19)} = ${m(1, 9, 19)}(m)입니다.`));

  add(104, 137, "색 테이프를 겹쳐 이어 붙인 길이로 겹친 길이 구하기",
    p(`길이가 각각 13cm인 색 테이프 3장을 겹치는 길이를 같게 하여 한 줄로 이어 붙였더니 전체 길이가 ${m(27, 2, 5)}cm였습니다. 몇 cm만큼씩 겹치게 이어 붙였나요?`),
    "5 4/5cm",
    p(`색 테이프 3장의 길이의 합은 13 × 3 = 39(cm)입니다.`) +
    p(`이어 붙이면 겹치는 곳이 2군데이므로 겹친 길이의 합은 39 − ${m(27, 2, 5)} = ${f(195, 5)} − ${f(137, 5)} = ${f(58, 5)} = ${m(11, 3, 5)}(cm)입니다.`) +
    p(`한 군데에 겹친 길이는 ${f(58, 5)} ÷ 2 = ${f(29, 5)} = ${m(5, 4, 5)}(cm)입니다.`));

  add(104, 138, "중괄호가 있는 식에서 □에 알맞은 분수 구하기",
    p("□ 안에 알맞은 분수를 구하세요.") +
    `<div style="text-align:center;margin:8px 0;font-size:1.1em">${m(4, 3, 5)} − {5 − (${m(7, 2, 5)} − □)} = ${m(3, 1, 5)}</div>`,
    "3 4/5",
    p(`${m(4, 3, 5)} − {5 − (${m(7, 2, 5)} − □)} = ${m(3, 1, 5)}에서 {5 − (${m(7, 2, 5)} − □)} = ${m(4, 3, 5)} − ${m(3, 1, 5)} = ${m(1, 2, 5)}입니다.`) +
    p(`5 − (${m(7, 2, 5)} − □) = ${m(1, 2, 5)}에서 (${m(7, 2, 5)} − □) = 5 − ${m(1, 2, 5)} = ${m(3, 3, 5)}입니다.`) +
    p(`${m(7, 2, 5)} − □ = ${m(3, 3, 5)}이므로 □ = ${m(7, 2, 5)} − ${m(3, 3, 5)} = ${f(37, 5)} − ${f(18, 5)} = ${f(19, 5)} = ${m(3, 4, 5)}입니다.`));

  add(104, 139, "세 수 중 두 수씩의 합으로 세 수 구하기",
    p(`세 수 ㉮, ㉯, ㉰가 있습니다. ㉮와 ㉯의 합은 ${m(6, 1, 8)}, ㉯와 ㉰의 합은 9, ㉮와 ㉰의 합은 ${m(8, 7, 8)}입니다. ㉮, ㉯, ㉰를 각각 구하세요.`),
    "㉮ 3, ㉯ 3 1/8, ㉰ 5 7/8",
    p(`세 합을 모두 더하면 (㉮ + ㉯ + ㉰)의 2배이므로 ${m(6, 1, 8)} + 9 + ${m(8, 7, 8)} = 24이고 ㉮ + ㉯ + ㉰ = 12입니다.`) +
    p(`㉰ = 12 − ${m(6, 1, 8)} = ${m(5, 7, 8)}, ㉮ = 12 − 9 = 3, ㉯ = 12 − ${m(8, 7, 8)} = ${m(3, 1, 8)}입니다.`));

  add(104, 140, "겹쳐 붙인 두 색 테이프에서 처음 테이프 1장의 길이 비교하기",
    p(`규원이는 노란색의 똑같은 길이의 색 테이프 2장을 ${m(2, 6, 8)}cm만큼 겹쳐서 16cm짜리 색 테이프를 만들었고, 소현이는 파란색의 똑같은 길이의 색 테이프 2장을 ${m(1, 5, 8)}cm만큼 겹쳐서 ${m(17, 7, 8)}cm짜리 색 테이프를 만들었습니다. 두 사람이 처음에 가진 색 테이프 1장의 길이는 누구의 것이 얼마나 더 긴가요?`),
    "소현이의 색 테이프가 3/8cm 더 깁니다.",
    p(`규원: 테이프 2장의 길이의 합은 16 + ${m(2, 6, 8)} = ${m(18, 6, 8)}(cm)이므로 1장의 길이는 ${f(150, 8)} ÷ 2 = ${f(75, 8)} = ${m(9, 3, 8)}(cm)입니다.`) +
    p(`소현: 테이프 2장의 길이의 합은 ${m(17, 7, 8)} + ${m(1, 5, 8)} = ${m(19, 4, 8)}(cm)이므로 1장의 길이는 ${f(156, 8)} ÷ 2 = ${f(78, 8)} = ${m(9, 6, 8)}(cm)입니다.`) +
    p(`${m(9, 6, 8)} − ${m(9, 3, 8)} = ${f(3, 8)}이므로 소현이의 색 테이프가 ${f(3, 8)}cm 더 깁니다.`));

  add(104, 141, "세 사람의 몸무게 조건으로 영우 몸무게의 2배 구하기",
    p(`호준이의 몸무게는 영우보다 ${m(3, 7, 10)}kg 더 무겁고 영우의 몸무게는 범준이보다 ${m(1, 2, 10)}kg 더 무겁습니다. 호준이와 범준이의 몸무게의 합이 ${m(50, 8, 10)}kg이라면 영우의 몸무게의 2배는 몇 kg인가요?`),
    "48 3/10kg",
    p(`영우의 몸무게를 □라고 하면 호준이는 □ + ${m(3, 7, 10)}, 범준이는 □ − ${m(1, 2, 10)}입니다.`) +
    p(`호준이와 범준이의 합은 □ + □ + ${m(3, 7, 10)} − ${m(1, 2, 10)} = □ × 2 + ${m(2, 5, 10)}이고 이것이 ${m(50, 8, 10)}입니다.`) +
    p(`□ × 2 = ${m(50, 8, 10)} − ${m(2, 5, 10)} = ${m(48, 3, 10)}(kg)이므로 영우의 몸무게의 2배는 ${m(48, 3, 10)}kg입니다.`));

  add(104, 142, "★Jump★ 분모가 17인 세 분수의 합과 관계로 세 분수 구하기",
    p(`★Jump★ 분모가 17인 세 분수 ㉮, ㉯, ㉰가 있습니다. 세 분수의 합은 ${m(14, 3, 17)}이고 ㉯는 ㉮의 2배이며 ㉰는 ㉮보다 ${m(4, 3, 17)} 작습니다. 세 분수 ㉮, ㉯, ㉰를 각각 구하세요.`),
    "㉮ 4 10/17, ㉯ 9 3/17, ㉰ 7/17",
    p(`㉮를 1로 보면 ㉯는 2배이고, ㉰는 ㉮보다 ${m(4, 3, 17)} 작습니다. 세 분수의 합은 ㉮ × 4 − ${m(4, 3, 17)}입니다.`) +
    p(`㉮ × 4 − ${m(4, 3, 17)} = ${m(14, 3, 17)}에서 ㉮ × 4 = ${m(14, 3, 17)} + ${m(4, 3, 17)} = ${m(18, 6, 17)} = ${f(312, 17)}입니다.`) +
    p(`㉮ = ${f(312, 17)} ÷ 4 = ${f(78, 17)} = ${m(4, 10, 17)}, ㉯ = ${f(78, 17)} × 2 = ${f(156, 17)} = ${m(9, 3, 17)}, ㉰ = ${m(4, 10, 17)} − ${m(4, 3, 17)} = ${f(7, 17)}입니다.`));
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-20: 일품 4-2 · 3단원 소수의 덧셈과 뺄셈 — 확인학습 PDF 116~132쪽(인쇄 127~143쪽) 136문항 (묶음 pr3).
// 틀은 source-4-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM42 에 항목을 넣는다).
// 키: 4-2i-u3-p{교재 PDF 쪽}-practice-{번호} / 값: { unit, pdfPage, printedPage, label, section, group, name, prompt, answer, solution, answerVisual?, hold? } 또는 { …, copyOf } — 유사문제 없음(고정 원문만).
// 정답은 선생님 채점본(key.pdf, 교재 PDF 쪽 + 2)의 손글씨와 직접 푼 값을 대조했다.
(function (root) {
  "use strict";
  const R = root.HSE_ILPUM42 = root.HSE_ILPUM42 || {};

  // ---------- 마크업 도우미 ----------
  const f = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const m = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${f(n, d)}</span>`;
  const p = s => `<p>${s}</p>`;
  const sol = (...steps) => steps.map(p).join("");
  const SQ = '<span style="display:inline-block;width:1.05em;height:1.05em;border:1px solid #222;box-sizing:border-box;vertical-align:-0.2em"></span>';
  const WIDEBOX = '<span style="display:inline-block;min-width:3.6em;height:1.5em;border:1px solid #222;border-radius:3px;box-sizing:border-box;vertical-align:middle;margin:0 .2em"></span>';
  const mid = html => `<div style="text-align:center;margin:8px auto;line-height:1.9">${html}</div>`;
  const BOX = html => `<div style="border:1px solid #222;border-radius:8px;padding:8px 22px;margin:10px auto;width:fit-content;max-width:100%;line-height:1.8;text-align:center">${html}</div>`;
  // 수 카드(글 속 / 가운데 줄). g=true 이면 원본처럼 회색 바탕 카드
  const kc = (s, g) => `<span style="display:inline-block;min-width:1.5em;padding:.05em .3em;margin:0 .15em;border:1px solid #222;${g ? "background:#d9d9d9;" : ""}text-align:center;line-height:1.3;font-variant-numeric:tabular-nums">${s}</span>`;
  const kcs = (list, g) => mid(list.map(x => kc(x, g)).join(" "));
  const rows = list => list.map(s => `<div style="margin:8px 0 8px 1em">${s}</div>`).join("");

  // ---------- SVG 도우미 ----------
  const sv = (vb, max, label, body) => `<svg viewBox="${vb}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const ln = (x1, y1, x2, y2, w = 1.4, extra = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#222" stroke-width="${w}"${extra}/>`;
  const tx = (x, y, s, fs = 16, anchor = "middle") => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="${anchor}" fill="#111" stroke="none" font-weight="400">${s}</text>`;
  const DASH = ' stroke-dasharray="3 3"';
  const rect = (x, y, w, h, o = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="#222" stroke-width="1.4"${o}/>`;
  const arrowUp = (x, yTip, yTail, dashed) => ln(x, yTail, x, yTip + 3, 1.2, dashed ? ' stroke-dasharray="2 2"' : "") + `<polygon points="${x},${yTip} ${x - 3},${yTip + 7} ${x + 3},${yTip + 7}" fill="#222" stroke="none"/>`;
  const arrowDown = (x, yTip, yTail) => ln(x, yTail, x, yTip - 3, 1.2) + `<polygon points="${x},${yTip} ${x - 3},${yTip - 7} ${x + 3},${yTip - 7}" fill="#222" stroke="none"/>`;
  // 분수 글자: 가운데 (x, y=가로선 위치)
  const fs = (x, y, n, d, size = 15) => {
    const w = Math.max(String(n).length, String(d).length) * size * 0.56 + 4;
    return tx(x, y - 3, n, size) + ln(x - w / 2, y, x + w / 2, y, 1) + tx(x, y + size * 0.95, d, size);
  };
  // 수직선: 눈금 n+1 개(0..n), 간격 d, 시작 x0, 긴 눈금 목록, 글자 {번호: 글}, 위 화살표 up=[{i,mark}] (선 아래에서 위로), 아래 상자/분수는 따로
  const nline = o => {
    const y = o.y || 30, ext = o.ext || [14, 14], h = o.h || 5, hl = o.hl || 8;
    let b = ln(o.x0 - ext[0], y, o.x0 + o.n * o.d + ext[1], y, 1.4);
    if (o.arrowEnds) b += `<polygon points="${o.x0 - ext[0] - 6},${y} ${o.x0 - ext[0]},${y - 3} ${o.x0 - ext[0]},${y + 3}" fill="#222" stroke="none"/><polygon points="${o.x0 + o.n * o.d + ext[1] + 6},${y} ${o.x0 + o.n * o.d + ext[1]},${y - 3} ${o.x0 + o.n * o.d + ext[1]},${y + 3}" fill="#222" stroke="none"/>`;
    for (let i = 0; i <= o.n; i += 1) {
      const x = o.x0 + i * o.d, long = (o.longs || []).includes(i);
      b += ln(x, y - (long ? hl : h), x, y + (long ? hl : h), 1.3);
      if (o.labels && o.labels[i] !== undefined) b += tx(x, y + 30, o.labels[i], o.fs || 16);
    }
    for (const a of o.up || []) {
      const x = o.x0 + a.i * o.d;
      b += arrowUp(x, y + 9, y + 38, a.dashed) + tx(x, y + 58, a.mark, 19);
    }
    return sv(`0 0 ${o.W} ${o.H}`, o.max || o.W, o.label, b);
  };

  const add = (pdfPage, no, name, prompt, answer, solution, extra) => {
    R[`4-2i-u3-p${pdfPage}-practice-${no}`] = Object.assign({
      unit: 3, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, prompt, answer, solution
    }, extra || {});
  };
  const link = (pdfPage, no, name, copyOf) => {
    R[`4-2i-u3-p${pdfPage}-practice-${no}`] = { unit: 3, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, copyOf };
  };

  // =====================================================================
  // 116쪽 (인쇄 127쪽)
  // =====================================================================
  add(116, 1, "분수를 소수로 나타내기",
    p(`다음 분수를 소수로 나타내세요.`) + rows([`(1) ${f(205, 100)}`, `(2) ${f(713, 1000)}`, `(3) ${f(208, 100)}`]),
    "(1) 2.05 (2) 0.713 (3) 2.08",
    sol(`(1) ${f(205, 100)} = 2 + ${f(5, 100)} = 2.05입니다.`, `(2) ${f(713, 1000)} = 0.713입니다.`, `(3) ${f(208, 100)} = 2 + ${f(8, 100)} = 2.08입니다.`));

  const bracketL = lines => `<div style="display:flex;align-items:stretch;justify-content:center;margin:8px auto;width:fit-content"><div style="width:14px;border:1.5px solid #222;border-right:none"></div><div style="text-align:right;padding-left:44px;line-height:2.1">${lines.join("<br>")}</div></div>`;
  const bracketR = lines => `<div style="display:inline-flex;align-items:stretch;vertical-align:middle"><div style="text-align:right;padding-right:6px;line-height:1.9">${lines.join("<br>")}</div><div style="width:12px;border:1.5px solid #222;border-left:none"></div></div>`;
  add(116, 2, "소수의 자리 숫자와 단위 개수로 소수 만들기",
    p(`${SQ} 안에 알맞은 수를 써넣으세요.`) +
    p(`(1) 5.749는`) + bracketL([`1의 자리 숫자가 ${SQ}`, `0.1의 자리 숫자가 ${SQ}`, `0.01의 자리 숫자가 ${SQ}`, `0.001의 자리 숫자가 ${SQ}`]) +
    p(`(2)`) + mid(`${bracketR(["10이 5개", "1이 7개", "0.01이 14개", "0.001이 7개"])} 이면 ${WIDEBOX}`),
    "(1) 5, 7, 4, 9 (2) 57.147",
    sol(`(1) 5.749에서 일의 자리 숫자는 5, 소수 첫째 자리 숫자는 7, 소수 둘째 자리 숫자는 4, 소수 셋째 자리 숫자는 9입니다.`,
      `(2) 10이 5개인 수는 50, 1이 7개인 수는 7, 0.01이 14개인 수는 0.14, 0.001이 7개인 수는 0.007입니다. 모두 더하면 50 + 7 + 0.14 + 0.007 = 57.147입니다.`));

  add(116, 3, "자리 숫자 조건으로 소수 세 자리 수 쓰기",
    p(`일의 자리 숫자가 5, 영점 일의 자리 숫자가 0, 영점 영일의 자리 숫자가 7, 영점 영영일의 자리 숫자가 2인 소수 세 자리 수를 쓰세요.`),
    "5.072",
    sol(`일의 자리가 5, 소수 첫째 자리가 0, 소수 둘째 자리가 7, 소수 셋째 자리가 2이므로 5.072입니다.`));

  add(116, 4, "분수 단위의 개수로 만든 수를 소수로 나타내기",
    p(`${f(1, 10)}이 73개, ${f(1, 100)}이 195개, ${f(1, 1000)}이 56개인 수를 소수로 나타내세요.`),
    "9.306",
    sol(`${f(1, 10)}이 73개인 수는 7.3, ${f(1, 100)}이 195개인 수는 1.95, ${f(1, 1000)}이 56개인 수는 0.056입니다.`, `7.3 + 1.95 + 0.056 = 9.306입니다.`));

  add(116, 5, "단위 개수로 만든 수보다 0.03 큰 수",
    p(`다음이 나타내는 수를 소수로 나타내세요.`) + p(`10이 4개, 1이 35개, ${f(1, 10)}이 28개, ${f(1, 1000)}이 63개인 수보다 0.03 큰 수`),
    "77.893",
    sol(`10이 4개인 수는 40, 1이 35개인 수는 35, ${f(1, 10)}이 28개인 수는 2.8, ${f(1, 1000)}이 63개인 수는 0.063입니다.`,
      `40 + 35 + 2.8 + 0.063 = 77.863이고, 이보다 0.03 큰 수는 77.863 + 0.03 = 77.893입니다.`));

  add(116, 6, "단위 개수로 만든 수를 소수로 나타내기",
    p(`1이 17개, 0.1이 8개, 0.01이 7개, 0.001이 3개인 수를 소수로 나타내세요.`),
    "17.873",
    sol(`17 + 0.8 + 0.07 + 0.003 = 17.873입니다.`));

  add(116, 7, "설명하는 수를 소수로 나타내기",
    p(`다음에서 설명하는 수를 소수로 나타내 보세요.`) + p(`1이 20개, 0.1이 2개, 0.001이 75개인 수`),
    "20.275",
    sol(`1이 20개인 수는 20, 0.1이 2개인 수는 0.2, 0.001이 75개인 수는 0.075입니다.`, `20 + 0.2 + 0.075 = 20.275입니다.`));

  add(116, 8, "단위 개수로 만든 수의 0.01의 자리 숫자",
    p(`다음 수의 영점 영일의 자리 숫자를 쓰세요.`) + p(`1이 20개, 0.1이 16개, 0.01이 28개, 0.001이 10개인 수`),
    "9",
    sol(`1이 20개인 수는 20, 0.1이 16개인 수는 1.6, 0.01이 28개인 수는 0.28, 0.001이 10개인 수는 0.01입니다.`,
      `20 + 1.6 + 0.28 + 0.01 = 21.89이므로 영점 영일의 자리(소수 둘째 자리) 숫자는 9입니다.`));

  // =====================================================================
  // 117쪽 (인쇄 128쪽)
  // =====================================================================
  add(117, 9, "남은 색종이 수를 전체의 소수로 나타내기",
    p(`색종이가 100장 있습니다. 빨간 색종이는 27장이고 파란 색종이는 빨간 색종이보다 15장 더 많습니다. 나머지는 모두 노란 색종이라면 노란 색종이 수는 전체 색종이 수의 얼마인지 소수로 나타내 보세요.`),
    "0.31",
    sol(`파란 색종이는 27 + 15 = 42(장)입니다.`, `노란 색종이는 100 − 27 − 42 = 31(장)이므로 전체의 ${f(31, 100)} = 0.31입니다.`));

  add(117, 10, "사과 수를 전체 과일 수의 소수로 나타내기",
    p(`재성이네 과수원에서 사과와 배를 모두 1000개 수확했습니다. 사과가 배보다 314개 더 적다면 사과의 수는 전체 과일 수의 얼마인지 소수로 나타내 보세요.`),
    "0.343",
    sol(`배가 사과보다 314개 더 많으므로 사과의 2배는 1000 − 314 = 686(개)입니다.`, `사과는 686 ÷ 2 = 343(개)이므로 전체의 ${f(343, 1000)} = 0.343입니다.`));

  add(117, 11, "생략할 수 있는 숫자의 개수 세기",
    p(`다음에서 생략할 수 있는 숫자는 모두 몇 개인가요?`) + mid(`10.040 &nbsp; 0.200 &nbsp; 9.309 &nbsp; 17.600`),
    "5개",
    sol(`소수의 끝자리 0은 생략할 수 있습니다.`, `10.040은 1개, 0.200은 2개, 9.309는 0개, 17.600은 2개이므로 모두 1 + 2 + 0 + 2 = 5(개)입니다.`));

  add(117, 12, "자리 숫자가 나타내는 두 수의 몇 배",
    p(`㉠이 나타내는 수는 ㉡이 나타내는 수의 몇 배인가요?`) +
    BOX(sv("0 0 130 66", 130, "45.752에서 4 밑에 ㉠, 소수 셋째 자리 2 밑에 ㉡을 표시한 그림",
      tx(18, 28, "4", 24) + ln(10, 33, 26, 33, 1.8) + tx(46, 28, "5", 24) + tx(66, 28, ".", 24) + tx(84, 28, "7", 24) + tx(104, 28, "5", 24) + tx(124, 28, "2", 24) + ln(116, 33, 132, 33, 1.8) +
      tx(18, 56, "㉠", 18) + tx(124, 56, "㉡", 18))),
    "20000배",
    sol(`㉠은 십의 자리 숫자 4이므로 40을 나타냅니다.`, `㉡은 소수 셋째 자리 숫자 2이므로 0.002를 나타냅니다.`, `40 ÷ 0.002 = 20000이므로 ㉠이 나타내는 수는 ㉡이 나타내는 수의 20000배입니다.`));

  // 13: 수직선(10개 눈금, 한 칸 0.002)
  add(117, 13, "수직선에서 분수로 나타낸 눈금을 보고 소수 구하기",
    p(`${SQ} 안에 알맞은 소수를 써넣으세요.`) +
    sv("0 0 560 190", 560, "눈금 10개의 수직선에서 앞에서 네 번째 눈금은 1000분의 282, 여덟 번째 눈금은 1000분의 290이고 두 번째 눈금과 아홉 번째 눈금 아래에 빈 상자가 있는 그림",
      ln(38, 100, 512, 100, 1.4) +
      Array.from({ length: 10 }, (_, i) => ln(50 + i * 50, 94, 50 + i * 50, 106, 1.3)).join("") +
      fs(200, 42, 282, 1000, 17) + arrowDown(200, 94, 62) + fs(400, 42, 290, 1000, 17) + arrowDown(400, 94, 62) +
      arrowUp(100, 108, 136) + rect(50, 136, 100, 44) + arrowUp(450, 108, 136) + rect(400, 136, 100, 44)),
    "왼쪽 0.278, 오른쪽 0.292",
    sol(`${f(282, 1000)} = 0.282이고 ${f(290, 1000)} = 0.290이며, 두 눈금 사이는 4칸이므로 한 칸은 (0.290 − 0.282) ÷ 4 = 0.002입니다.`,
      `왼쪽 상자는 0.282보다 2칸 작은 수이므로 0.282 − 0.004 = 0.278, 오른쪽 상자는 0.290보다 1칸 큰 수이므로 0.290 + 0.002 = 0.292입니다.`));

  add(117, 14, "수직선에서 ㉠과 ㉡이 나타내는 수 구하기",
    p(`수직선을 보고 ㉠과 ㉡에 알맞은 수를 각각 구하세요.`) +
    nline({ W: 580, H: 100, x0: 40, d: 43.5, n: 11, ext: [28, 50], longs: [0, 5, 11], labels: { 0: "2.09", 5: "2.095", 11: "2.101" }, up: [{ i: 2, mark: "㉠", dashed: true }, { i: 10, mark: "㉡", dashed: true }], max: 580,
      label: "2.09부터 2.101까지 11칸으로 나눈 수직선에서 2.09에서 두 번째 눈금을 ㉠, 2.101의 바로 앞 눈금을 ㉡으로 가리킨 그림" }),
    "㉠ 2.092, ㉡ 2.1(2.100)",
    sol(`2.09와 2.095 사이가 5칸이므로 한 칸은 0.001입니다.`, `㉠은 2.09에서 2칸 간 수이므로 2.092입니다.`, `㉡은 2.095에서 5칸 더 간 수이므로 2.095 + 0.005 = 2.100, 곧 2.1입니다. (다음 눈금이 2.101이라는 것으로도 확인됩니다.)`));

  add(117, 15, "수직선에서 ㉠이 나타내는 수보다 0.07 큰 수",
    p(`수직선에서 ㉠이 나타내는 수보다 0.07 큰 수를 구하세요.`) +
    nline({ W: 540, H: 100, x0: 50, d: 44, n: 10, ext: [26, 26], longs: [0, 10], labels: { 0: "4.1", 10: "4.2" }, up: [{ i: 2, mark: "㉠" }], max: 540, fs: 19,
      label: "4.1부터 4.2까지 10칸으로 나눈 수직선에서 4.1에서 두 번째 눈금을 ㉠으로 가리킨 그림" }),
    "4.19",
    sol(`4.1과 4.2 사이가 10칸이므로 한 칸은 0.01입니다.`, `㉠은 4.1에서 2칸 간 수이므로 4.12이고, 4.12보다 0.07 큰 수는 4.12 + 0.07 = 4.19입니다.`));

  const ARROW16 = (withAnswer) => {
    const base = nline({ W: 560, H: 100, x0: 40, d: 22, n: 20, ext: [14, 14], longs: [0, 10, 20], h: 5, hl: 9, labels: { 0: "0.04", 10: "0.05", 20: "0.06" }, fs: 14, max: 560, up: withAnswer ? [{ i: 6, mark: "㉮" }, { i: 18, mark: "㉯" }] : [],
      label: withAnswer ? "0.04부터 0.06까지 20칸으로 나눈 수직선에서 0.046과 0.058에 화살표를 그린 정답 그림" : "0.04부터 0.06까지 20칸으로 나눈 수직선" });
    return base;
  };
  add(117, 16, "수직선에 소수를 화살표로 표시하기",
    p(`수직선에서 ㉮와 ㉯를 찾아 화살표(↑)로 표시해 보세요.`) +
    BOX(`<span style="white-space:nowrap">㉮ 0.001이 46개인 수</span> &nbsp;&nbsp;&nbsp; <span style="white-space:nowrap">㉯ 0.01이 4개, 0.001이 18개인 수</span>`) + ARROW16(false),
    "㉮ 0.046, ㉯ 0.058 (정답 그림 참고)",
    sol(`0.04와 0.05 사이가 10칸이므로 한 칸은 0.001입니다.`, `㉮ 0.001이 46개인 수는 0.046이므로 0.04에서 6칸 간 곳에 화살표를 그립니다.`,
      `㉯ 0.01이 4개, 0.001이 18개인 수는 0.04 + 0.018 = 0.058이므로 0.04에서 18칸 간 곳(0.06의 2칸 앞)에 화살표를 그립니다.`),
    { answerVisual: ARROW16(true) });

  // =====================================================================
  // 118쪽 (인쇄 129쪽)
  // =====================================================================
  add(118, 17, "수직선에서 ㉠이 나타내는 수보다 0.005 큰 수",
    p(`수직선에서 ㉠이 나타내는 수보다 0.005 큰 수를 구하세요.`) +
    nline({ W: 540, H: 100, x0: 50, d: 44, n: 10, ext: [26, 26], longs: [0, 10], labels: { 0: "4.26", 10: "4.27" }, up: [{ i: 4, mark: "㉠" }], max: 540, fs: 19,
      label: "4.26부터 4.27까지 10칸으로 나눈 수직선에서 4.26에서 네 번째 눈금을 ㉠으로 가리킨 그림" }),
    "4.269",
    sol(`4.26과 4.27 사이가 10칸이므로 한 칸은 0.001입니다.`, `㉠은 4.26에서 4칸 간 수이므로 4.264이고, 4.264보다 0.005 큰 수는 4.264 + 0.005 = 4.269입니다.`));

  add(118, 18, "수 카드로 영영일의 자리 숫자가 3인 소수 세 자리 수 만들기",
    p(`다섯 장의 카드를 모두 한 번씩 사용하여 영점 영영일의 자리 숫자가 3인 소수 세 자리 수를 만들려고 합니다. 모두 몇 개를 만들 수 있나요?`) + kcs(["9", "0", "5", "3", "."], true),
    "6개",
    sol(`소수 셋째 자리에 3을 놓으면 일의 자리와 소수 첫째·둘째 자리에 9, 0, 5를 한 번씩 놓습니다.`,
      `9.053, 9.503, 5.093, 5.903, 0.593, 0.953으로 모두 3 × 2 × 1 = 6(개)입니다. (일의 자리에는 0이 올 수 있습니다.)`));

  add(118, 19, "수 카드로 만든 소수 세 자리 수 중 50에 가장 가까운 수",
    p(`6장의 카드 ${kc("9")}, ${kc("0")}, ${kc("4")}, ${kc("6")}, ${kc("5")}, ${kc(".")}를 모두 한 번씩 사용하여 50에 가장 가까운 소수 세 자리 수를 만들어 보세요. 단, 소수점 아래 끝자리에는 0이 올 수 없습니다.`),
    "49.605",
    sol(`소수 세 자리 수이므로 정수 부분은 두 자리, 소수 부분은 세 자리이고 소수 셋째 자리는 0이 아닙니다.`,
      `50보다 작은 수 중 가장 큰 수는 정수 부분이 49이고 소수 부분이 0, 6, 5로 이루어진 수 중 끝자리가 0이 아닌 가장 큰 수인 49.605입니다. 50과의 차는 0.395입니다.`,
      `50보다 큰 수 중 가장 작은 수는 50.469이고 50과의 차는 0.469입니다. 0.395 < 0.469이므로 50에 가장 가까운 수는 49.605입니다.`));

  add(118, 20, "조건을 모두 만족하는 소수 두 자리 수",
    p(`조건을 모두 만족하는 수를 구하세요.`) + p(`- 영점 영일의 자리 숫자가 3이고 1보다 작은 소수 두 자리 수이다.`) + p(`- 각 자리 숫자의 합은 7이다.`),
    "0.43",
    sol(`1보다 작은 소수 두 자리 수이므로 0.□3의 꼴입니다.`, `각 자리 숫자의 합이 0 + □ + 3 = 7이므로 □ = 4이고, 구하는 수는 0.43입니다.`));

  add(118, 21, "두 소수의 크기 비교",
    p(`두 수의 크기를 비교하여 ○ 안에 >, <를 알맞게 써넣으세요.`) + rows([`(1) 6.546 ○ 6.274`, `(2) 0.085 ○ 0.09`]),
    "(1) > (2) <",
    sol(`(1) 일의 자리 수가 같으므로 소수 첫째 자리를 비교하면 5 > 2이므로 6.546 > 6.274입니다.`, `(2) 0.085와 0.090에서 소수 첫째 자리가 같고 소수 둘째 자리를 비교하면 8 < 9이므로 0.085 < 0.09입니다.`));

  add(118, 22, "0.4보다 작은 수 찾기",
    p(`0.4보다 작은 수를 찾아 쓰세요.`) + mid(`0.725 &nbsp; 0.086 &nbsp; 0.49 &nbsp; 4.007`),
    "0.086",
    sol(`0.725, 0.49, 4.007은 모두 0.4보다 큽니다.`, `0.086은 소수 첫째 자리가 0이므로 0.4보다 작습니다.`));

  add(118, 23, "분수와 소수를 작은 수부터 차례로 쓰기",
    p(`다음 수들을 작은 수부터 차례로 쓰세요.`) + mid(`${f(275, 1000)}, &nbsp; 1.7, &nbsp; ${m(1, 4, 10)}, &nbsp; 1.099, &nbsp; ${f(24, 100)}`),
    `${f(24, 100)}, ${f(275, 1000)}, 1.099, ${m(1, 4, 10)}, 1.7`,
    sol(`${f(275, 1000)} = 0.275, ${m(1, 4, 10)} = 1.4, ${f(24, 100)} = 0.24로 나타내어 비교합니다.`, `0.24 < 0.275 < 1.099 < 1.4 < 1.7이므로 ${f(24, 100)}, ${f(275, 1000)}, 1.099, ${m(1, 4, 10)}, 1.7의 순서입니다.`));

  add(118, 24, "소수를 큰 수부터 차례로 쓰기",
    p(`소수를 큰 수부터 차례로 쓰세요.`) + mid(`1.053 &nbsp; 0.47 &nbsp; 0.631 &nbsp; 2.045 &nbsp; 1.9`),
    "2.045, 1.9, 1.053, 0.631, 0.47",
    sol(`일의 자리 수가 큰 수부터 2.045, 1.9, 1.053이고, 일의 자리 수가 0인 0.631, 0.47에서는 소수 첫째 자리가 큰 0.631이 더 큽니다.`, `따라서 2.045, 1.9, 1.053, 0.631, 0.47의 순서입니다.`));

  // =====================================================================
  // 119쪽 (인쇄 130쪽)
  // =====================================================================
  add(119, 25, "□에 0~9를 넣어 세 수의 크기 순서 정하기",
    p(`□에는 0부터 9까지의 숫자를 넣을 수 있습니다. 큰 수부터 차례로 기호를 쓰세요.`) + mid(`㉠ 6□.093 &nbsp;&nbsp; ㉡ 69.11□ &nbsp;&nbsp; ㉢ 60.0□2`),
    "㉡, ㉠, ㉢",
    sol(`㉠은 60.093부터 69.093까지, ㉡은 69.110부터 69.119까지, ㉢은 60.002부터 60.092까지의 수입니다.`,
      `㉡은 69.11 이상이고 ㉠은 69.093 이하이므로 ㉡ > ㉠입니다. ㉠은 60.093 이상이고 ㉢은 60.092 이하이므로 ㉠ > ㉢입니다.`, `따라서 큰 수부터 차례로 쓰면 ㉡, ㉠, ㉢입니다.`));

  add(119, 26, "크기 비교식에서 □에 들어갈 숫자 구하기(1)",
    p(`0부터 9까지의 숫자 중에서 □ 안에 들어갈 수 있는 숫자를 모두 쓰세요.`) + mid(`2.472 &lt; 2.4${SQ}1`),
    "8, 9",
    sol(`2.4□1이 2.472보다 크려면 소수 둘째 자리 숫자 □가 7보다 크거나, 7이면서 소수 셋째 자리가 2보다 커야 합니다.`,
      `□ = 7일 때 2.471 < 2.472이므로 알맞지 않습니다. □ = 8, 9일 때 2.481, 2.491은 2.472보다 크므로 알맞습니다.`, `따라서 □ 안에 들어갈 수 있는 숫자는 8, 9입니다.`));

  add(119, 27, "크기 비교식에서 □에 들어갈 숫자 구하기(2)",
    p(`0부터 9까지의 숫자 중에서 ${SQ} 안에 들어갈 수 있는 숫자를 모두 쓰세요.`) + BOX(`4.5${SQ}5 &gt; 4.568`),
    "7, 8, 9",
    sol(`4.5□5가 4.568보다 크려면 소수 둘째 자리 숫자 □는 6보다 커야 합니다.`, `□ = 6일 때 4.565 < 4.568이므로 알맞지 않고, □ = 7, 8, 9일 때 4.575, 4.585, 4.595는 4.568보다 큽니다.`));

  add(119, 28, "두 식에 공통으로 들어갈 수 있는 숫자 구하기(1)",
    p(`1부터 9까지의 숫자 중에서 ${SQ} 안에 공통으로 들어갈 수 있는 숫자를 쓰세요.`) + mid(`7.2${SQ}4 &lt; 7.253<br>12.037 &lt; 12.0${SQ}`),
    "4",
    sol(`7.2□4 < 7.253에서 □ = 5이면 7.254 > 7.253이므로 □는 5보다 작아야 하고, 1부터 9까지의 숫자이므로 1, 2, 3, 4입니다.`,
      `12.037 < 12.0□에서 12.0□ = 12.0□0이므로 12.037보다 크려면 □는 3보다 커야 하고, 4, 5, 6, 7, 8, 9입니다.`, `공통으로 들어갈 수 있는 숫자는 4입니다.`));

  add(119, 29, "두 식에 공통으로 들어갈 수 있는 숫자 구하기(2)",
    p(`1부터 9까지의 숫자 중에서 ${SQ}안에 공통으로 들어갈 수 있는 숫자를 모두 쓰세요.`) + mid(`8.5${SQ}4 &lt; 8.${SQ}08 &lt; ${SQ}.902`),
    "8, 9",
    sol(`□에 같은 숫자를 넣어 8.5□4 < 8.□08 < □.902가 되는 숫자를 찾습니다.`,
      `맨 오른쪽 수 □.902가 8.□08보다 크려면 □는 8 이상이어야 합니다. 8.5□4 < 8.□08에서 □ = 8, 9이면 8.584 < 8.808, 8.594 < 8.908입니다.`,
      `□ = 8일 때 8.584 < 8.808 < 8.902, □ = 9일 때 8.594 < 8.908 < 9.902가 모두 성립하므로 8, 9입니다.`));

  add(119, 30, "크기 비교식에서 ㉠과 ㉡에 들어갈 숫자 구하기",
    p(`0부터 9까지의 숫자 중에서 ㉠과 ㉡에 각각 들어갈 숫자를 구하세요.`) + mid(`12.785 &lt; 12.7㉠9 &lt; 12.7㉡8`),
    "㉠ 8, ㉡ 9",
    sol(`12.785 < 12.7㉠9이려면 소수 둘째 자리 ㉠이 8보다 크거나, 8이면서 소수 셋째 자리 9 > 5이므로 ㉠은 8 또는 9입니다.`,
      `12.7㉠9 < 12.7㉡8이려면 ㉠ < ㉡이어야 합니다(㉠ = ㉡이면 9 > 8이어서 알맞지 않습니다). 그러므로 ㉠ = 8, ㉡ = 9입니다.`,
      `확인하면 12.785 < 12.789 < 12.798입니다.`));

  add(119, 31, "크기 비교식에서 ㉠에 알맞은 숫자 모두 구하기",
    p(`0부터 9까지의 숫자 중에서 ㉠에 알맞은 숫자를 모두 구하세요.`) + BOX(`8.㉠88 &lt; 8.3㉠2`),
    "0, 1, 2",
    sol(`소수 첫째 자리를 비교하면 ㉠ < 3이어야 합니다. ㉠ = 3이면 8.388 > 8.332이므로 알맞지 않습니다.`, `㉠ = 0, 1, 2일 때 8.088 < 8.302, 8.188 < 8.312, 8.288 < 8.322로 알맞습니다.`));

  add(119, 32, "작은 수부터 차례로 쓴 세 수의 ㉠, ㉡, ㉢ 구하기",
    p(`다음은 소수 세 자리 수를 작은 수부터 차례로 쓴 것입니다. ㉠, ㉡, ㉢에 알맞은 숫자를 구하세요.`) + mid(`6㉠.848, &nbsp; 60.84㉡, &nbsp; 60.㉢23`),
    "㉠ 0, ㉡ 9, ㉢ 9",
    sol(`6㉠.848이 가장 작은 수이므로 6㉠.848 < 60.84㉡ < 60.㉢23에서 일의 자리가 모두 0인 60으로 시작해야 하므로 ㉠ = 0입니다.`,
      `60.848 < 60.84㉡이므로 ㉡ > 8, 곧 ㉡ = 9입니다.`, `60.849 < 60.㉢23이므로 ㉢ > 8이어야 하고, ㉢ = 9이면 60.923이 되어 알맞습니다.`));

  // =====================================================================
  // 120쪽 (인쇄 131쪽)
  // =====================================================================
  add(120, 33, "범위 안에서 두 자리 숫자가 같은 소수 세 자리 수",
    p(`${SQ} 안에 들어갈 수 있는 소수 세 자리 수 중에서 영점 영일의 자리 숫자와 영점 영영일의 자리 숫자가 같은 수를 모두 구하세요.`) + mid(`${m(6, 3, 100)} &lt; ${SQ} &lt; 6.045`),
    "6.033, 6.044",
    sol(`${m(6, 3, 100)} = 6.03이므로 6.03 < □ < 6.045인 소수 세 자리 수를 찾습니다.`, `소수 둘째 자리와 소수 셋째 자리 숫자가 같으면서 이 범위에 있는 수는 6.033, 6.044입니다. (6.055는 6.045보다 큽니다.)`));

  add(120, 34, "두 범위에 공통으로 들어갈 소수 두 자리 수의 개수",
    p(`${SQ}에 공통으로 들어갈 수 있는 소수 두 자리 수는 모두 몇 개인가요?`) + BOX(`• 0.5 &lt; ${SQ} &lt; 0.7<br>• 0.603 &lt; ${SQ} &lt; 0.77`),
    "9개",
    sol(`0.5 < □ < 0.7과 0.603 < □ < 0.77을 모두 만족하려면 0.603 < □ < 0.7입니다.`, `소수 두 자리 수는 0.61, 0.62, 0.63, 0.64, 0.65, 0.66, 0.67, 0.68, 0.69로 모두 9개입니다.`));

  add(120, 35, "단위 개수로 만든 수와 분수 사이의 소수 세 자리 수",
    p(`${f(1, 10)}이 22개, ${f(1, 100)}이 49개인 수보다 작고 ${f(2685, 1000)}보다 큰 소수 세 자리 수를 모두 쓰세요.`),
    "2.686, 2.687, 2.688, 2.689",
    sol(`${f(1, 10)}이 22개인 수는 2.2, ${f(1, 100)}이 49개인 수는 0.49이므로 합은 2.69입니다.`, `${f(2685, 1000)} = 2.685이므로 2.685보다 크고 2.69보다 작은 소수 세 자리 수는 2.686, 2.687, 2.688, 2.689입니다.`));

  add(120, 36, "수 카드로 만든 소수 두 자리 수 중 두 번째로 큰 수",
    p(`다음 카드를 한 번씩 모두 사용하여 소수 두 자리 수를 만들려고 합니다. 두 번째로 큰 소수를 구하세요.`) + kcs(["4", "6", "9", "."], true),
    "9.46",
    sol(`카드 4, 6, 9와 소수점으로 소수 두 자리 수를 만들면 일의 자리에 한 장, 소수 부분에 두 장이 놓입니다.`,
      `큰 수부터 쓰면 9.64, 9.46, 6.94, 6.49, 4.96, 4.69이므로 두 번째로 큰 수는 9.46입니다.`));

  add(120, 37, "수 카드로 만든 소수 두 자리 수 중 세 번째로 큰 수",
    p(`다음 카드를 한 번씩 모두 사용하여 소수 두 자리 수를 만들려고 합니다. 세 번째로 큰 소수를 구하세요.`) + kcs(["2", "8", "5", "3", "."], true),
    "83.52",
    sol(`일의 자리가 아닌 소수 두 자리 수이므로 정수 부분에 두 장, 소수 부분에 두 장을 씁니다.`,
      `큰 수부터 쓰면 85.32, 85.23, 83.52, 83.25, …이므로 세 번째로 큰 수는 83.52입니다.`));

  add(120, 38, "수 카드로 만든 소수 두 자리 수 중 두 번째로 작은 수",
    p(`다음 카드를 한 번씩 모두 사용하여 소수 두 자리 수를 만들려고 합니다. 두 번째로 작은 소수를 쓰세요.`) + kcs(["6", "3", "1", "7", "."], true),
    "13.76",
    sol(`작은 수를 만들려면 십의 자리에 가장 작은 수 1을 놓고, 일의 자리에는 그다음으로 작은 수 3을 놓습니다.`,
      `십의 자리가 1, 일의 자리가 3이면 소수 부분은 6, 7이므로 13.67과 13.76입니다. 가장 작은 수는 13.67이고 두 번째로 작은 수는 13.76입니다.`));

  add(120, 39, "수 카드로 26보다 크고 27보다 작은 소수 세 자리 수의 개수",
    p(`다음 카드를 한 번씩 모두 사용하여 소수 세 자리 수를 만들려고 합니다. 26보다 크고 27보다 작은 소수 세 자리 수를 모두 몇 개 만들 수 있나요?`) + kcs(["4", "1", "2", "9", "6", "."]),
    "6개",
    sol(`26보다 크고 27보다 작으려면 정수 부분이 26이어야 합니다.`, `나머지 카드 4, 1, 9를 소수 부분에 한 번씩 놓는 방법은 3 × 2 × 1 = 6(가지)입니다.`,
      `26.149, 26.194, 26.419, 26.491, 26.914, 26.941로 모두 6개입니다.`));

  add(120, 40, "각 자리 숫자의 합이 13인 2.56보다 작은 소수 두 자리 수",
    p(`어떤 수는 각 자리 숫자의 합이 13인 소수 두 자리 수입니다. 2.56보다 작은 수 중에서 어떤 수가 될 수 있는 가장 큰 수를 구하세요.`),
    "2.47",
    sol(`일의 자리 숫자가 2인 2.□□ 꼴에서 소수 부분의 두 숫자의 합이 13 − 2 = 11입니다.`,
      `합이 11인 두 숫자로 만든 소수 중 2.56보다 작은 것은 2.47, 2.38, 2.29이고 가장 큰 수는 2.47입니다. (2.56은 2.56과 같으므로 제외, 2.65 등은 2.56보다 큽니다.)`));

  // =====================================================================
  // 121쪽 (인쇄 132쪽)
  // =====================================================================
  add(121, 41, "자리 숫자 조건에 맞는 6.5보다 작은 소수 세 자리 수",
    p(`일의 자리 숫자가 6이고 영점 영일의 자리 숫자가 1, 영점 영영일의 자리 숫자가 7인 수 중에서 6.5보다 작은 소수 세 자리 수를 모두 구하세요.`),
    "6.017, 6.117, 6.217, 6.317, 6.417",
    sol(`일의 자리 숫자가 6, 소수 둘째 자리 숫자가 1, 소수 셋째 자리 숫자가 7이므로 6.□17의 꼴입니다.`,
      `6.5보다 작으려면 소수 첫째 자리 □는 0, 1, 2, 3, 4이므로 6.017, 6.117, 6.217, 6.317, 6.417입니다.`));

  add(121, 42, "영영일의 자리 숫자 조건에 맞는 2.01보다 작은 소수",
    p(`일의 자리 숫자가 2이고 영점 영영일의 자리 숫자가 6보다 큰 수 중에서 2.01보다 작은 소수 세 자리 수를 모두 쓰세요.`),
    "2.007, 2.008, 2.009",
    sol(`2.01보다 작은 소수 세 자리 수 2.□□□는 소수 첫째 자리와 둘째 자리가 모두 0인 2.00□ 꼴입니다.`, `소수 셋째 자리 숫자가 6보다 크므로 7, 8, 9이고 2.007, 2.008, 2.009입니다.`));

  add(121, 43, "0.34보다 작은 소수 세 자리 수 중 조건에 맞는 수의 개수",
    p(`0.34보다 작은 소수 세 자리 수 중에서 영점 영영일의 자리 숫자가 7인 수는 모두 몇 개인가요?`),
    "34개",
    sol(`조건에 맞는 수는 0.□□7의 꼴이고, 0.34보다 작으므로 앞의 두 자리 □□는 00부터 33까지입니다.`,
      `00, 01, 02, …, 33이므로 모두 34개입니다. (0.007, 0.017, …, 0.337)`));

  const funnelTop = (x, y) => ln(x - 13, y, x - 20, y - 13, 1.4) + ln(x + 13, y, x + 20, y - 13, 1.4);
  const funnelBottom = (x, y) => ln(x - 13, y, x - 20, y + 13, 1.4) + ln(x + 13, y, x + 20, y + 13, 1.4);
  const boxFig = (x, y, w, h, xin, xout, inner, topGap, bottomGap) => {
    const topL = ln(x, y, xin - 13, y) + ln(xin + 13, y, x + w, y);
    const botL = ln(x, y + h, xout - 13, y + h) + ln(xout + 13, y + h, x + w, y + h);
    return topL + botL + ln(x, y, x, y + h) + ln(x + w, y, x + w, y + h) + inner;
  };
  const fig44 = (() => {
    const bw = 112, bh = 46;
    const B = [{ x: 25, y: 154 }, { x: 76, y: 235 }, { x: 128, y: 322 }];
    let s = tx(54, 133, "1.42", 15);
    B.forEach((b, i) => {
      const xin = b.x + 29, xout = b.x + 81;
      const inner = i === 0 ? fs(b.x + bw / 2, b.y + 24, 144, 100, 14) : i === 1 ? tx(b.x + bw / 2, b.y + 29, "1.53", 15) : fs(b.x + bw / 2, b.y + 24, 1053, 1000, 14);
      s += boxFig(b.x, b.y, bw, bh, xin, xout, inner) + funnelTop(xin, b.y) + arrowDown(xin, b.y + 8, b.y - 14);
      s += funnelBottom(xout, b.y + bh) + arrowDown(xout, b.y + bh + 17, b.y + bh - 6);
    });
    s += rect(197, 397, 26, 26);
    return sv("0 0 260 440", 260, "수가 들어가면 상자 안의 수와 비교해 작은 수를 내보내는 상자 세 개를 이어 놓은 그림", s);
  })();
  add(121, 44, "작은 수를 내보내는 상자에서 나오는 수",
    p(`상자에 들어간 수와 상자 안의 수를 비교하여 작은 수를 내보내는 상자가 있습니다. □에 알맞은 수를 구하세요.`) + fig44,
    "1.053",
    sol(`${f(144, 100)} = 1.44이므로 첫째 상자에서 1.42와 1.44 중 작은 수 1.42가 나옵니다.`,
      `둘째 상자에서 1.42와 1.53 중 작은 수 1.42가 나옵니다.`, `${f(1053, 1000)} = 1.053이므로 셋째 상자에서 1.42와 1.053 중 작은 수 1.053이 나옵니다. 따라서 □ = 1.053(${f(1053, 1000)})입니다.`));

  const grid45 = `<div style="border:1px solid #222;border-radius:8px;padding:8px 18px;margin:10px auto;width:fit-content;max-width:100%;display:grid;grid-template-columns:repeat(4,auto);gap:4px 26px;line-height:1.8"><span>㉠ 9.406</span><span>㉡ 5.16</span><span>㉢ 0.501</span><span>㉣ 10.57</span><span>㉤ 16.19</span><span>㉥ 0.516</span><span>㉦ 5.105</span><span>㉧ 0.053</span></div>`;
  add(121, 45, "소수의 1/100배와 1/10배보다 큰 수 찾기",
    p(`다음 소수를 보고 물음에 답하세요.`) + grid45 +
    p(`(1) 516의 ${f(1, 100)}배인 수를 찾아 기호를 쓰세요.`) + p(`(2) 51의 ${f(1, 10)}배보다 큰 수를 모두 찾아 기호를 쓰세요.`),
    "(1) ㉡ (2) ㉠, ㉡, ㉣, ㉤, ㉦",
    sol(`(1) 516의 ${f(1, 100)}배는 5.16이므로 ㉡입니다.`, `(2) 51의 ${f(1, 10)}배는 5.1입니다. 5.1보다 큰 수는 9.406(㉠), 5.16(㉡), 10.57(㉣), 16.19(㉤), 5.105(㉦)입니다. 0.501, 0.516, 0.053은 5.1보다 작습니다.`));

  add(121, 46, "1/10배인 수를 0.01의 개수로 나타내기",
    p(`${SQ} 안에 알맞은 수를 구하세요.`) + mid(`23.6의 ${f(1, 10)}배는 0.01이 ${SQ}개인 수입니다.`),
    "236",
    sol(`23.6의 ${f(1, 10)}배는 2.36입니다.`, `2.36은 0.01이 236개인 수이므로 □ = 236입니다.`));

  add(121, 47, "단위 개수로 만든 수의 1/10배",
    p(`1이 4개이고 0.01이 65개인 수의 ${f(1, 10)}배는 얼마인가요?`),
    "0.465",
    sol(`1이 4개이고 0.01이 65개인 수는 4 + 0.65 = 4.65입니다.`, `4.65의 ${f(1, 10)}배는 0.465입니다.`));

  add(121, 48, "1/100배인 수가 10배인 수와 같은 어떤 수",
    p(`어떤 수의 ${f(1, 100)}배인 수는 0.5762의 10배인 수와 같습니다. 어떤 수를 소수로 나타내세요.`),
    "576.2",
    sol(`0.5762의 10배는 5.762입니다.`, `어떤 수의 ${f(1, 100)}배가 5.762이므로 어떤 수는 5.762의 100배인 576.2입니다.`));

  // =====================================================================
  // 122쪽 (인쇄 133쪽)
  // =====================================================================
  add(122, 49, "단위 개수로 만든 수의 1/100배",
    p(`1이 13개, 0.1이 53개인 수의 ${f(1, 100)}배를 소수로 나타내 보세요.`),
    "0.183",
    sol(`1이 13개인 수는 13, 0.1이 53개인 수는 5.3이므로 13 + 5.3 = 18.3입니다.`, `18.3의 ${f(1, 100)}배는 0.183입니다.`));

  add(122, 50, "100배인 수에서 1/10배보다 0.01 작은 수 구하기",
    p(`어떤 소수의 100배가 2819라고 합니다. 어떤 소수의 ${f(1, 10)}배보다 0.01 작은 수는 얼마인가요?`),
    "2.809",
    sol(`어떤 소수의 100배가 2819이므로 어떤 소수는 28.19입니다.`, `28.19의 ${f(1, 10)}배는 2.819이고, 이보다 0.01 작은 수는 2.819 − 0.01 = 2.809입니다.`));

  add(122, 51, "100배인 수에서 1/10배 한 수 구하기",
    p(`어떤 수의 100배는 4238입니다. 어떤 수의 ${f(1, 10)}배 한 수를 구하세요.`),
    "4.238",
    sol(`어떤 수는 4238의 ${f(1, 100)}배인 42.38입니다.`, `42.38의 ${f(1, 10)}배는 4.238입니다.`));

  add(122, 52, "단위 개수로 만든 두 수의 배수 관계(1)",
    p(`㉠은 ㉡의 몇 배인가요?`) + rows([`㉠ 1이 35개, ${f(1, 10)}이 17개, 0.01이 16개인 수`, `㉡ 0.1이 35개, ${f(1, 100)}이 16개, 0.001이 26개인 수`]),
    "10배",
    sol(`㉠은 35 + 1.7 + 0.16 = 36.86입니다.`, `㉡은 3.5 + 0.16 + 0.026 = 3.686입니다.`, `36.86은 3.686의 10배이므로 ㉠은 ㉡의 10배입니다.`));

  add(122, 53, "단위 개수로 만든 수를 100배, 1000배 한 두 수의 배수 관계",
    p(`다음에서 ㉠은 ㉡의 몇 배인가요?`) + rows([`㉠ ${f(1, 1000)}이 83인 수를 100배한 수`, `㉡ 0.1이 8, 0.01이 3인 수를 1000배한 수`]),
    "0.01배",
    sol(`㉠은 ${f(1, 1000)}이 83인 수 0.083을 100배한 8.3입니다.`, `㉡은 0.1이 8, 0.01이 3인 수 0.83을 1000배한 830입니다.`, `8.3은 830의 ${f(1, 100)}배, 곧 0.01배이므로 ㉠은 ㉡의 0.01배입니다.`));

  add(122, 54, "10배 할 것을 잘못하여 1/10배 한 수로 바르게 계산한 값",
    p(`어떤 소수를 10배해야 할 것을 잘못하여 ${f(1, 10)}배 하였더니 0.074가 되었습니다. 바르게 계산하면 얼마인가요?`),
    "7.4",
    sol(`어떤 소수의 ${f(1, 10)}배가 0.074이므로 어떤 소수는 0.74입니다.`, `바르게 계산하면 0.74의 10배인 7.4입니다.`));

  add(122, 55, "세 수 중 가장 큰 수는 가장 작은 수의 몇 배",
    p(`다음 중에서 가장 큰 수는 가장 작은 수의 몇 배인가요?`) + rows([`㉠ 354의 ${f(1, 100)}배인 수`, `㉡ 3.54의 ${f(1, 10)}배인 수`, `㉢ 0.354의 100배인 수`]),
    "100배",
    sol(`㉠은 3.54, ㉡은 0.354, ㉢은 35.4입니다.`, `가장 큰 수는 ㉢ 35.4, 가장 작은 수는 ㉡ 0.354이고 35.4는 0.354의 100배입니다.`));

  add(122, 56, "사과 무게의 10배인 배의 무게",
    p(`과수원에서 딴 사과의 무게는 5.37<i>kg</i>이고 배의 무게는 사과의 무게의 10배입니다. 딴 배의 무게는 몇 <i>kg</i>인지 소수로 나타내 보세요.`),
    "53.7kg",
    sol(`5.37의 10배는 53.7이므로 딴 배의 무게는 53.7 kg입니다.`));

  // =====================================================================
  // 123쪽 (인쇄 134쪽)
  // =====================================================================
  add(123, 57, "우유의 1/10배를 사용한 양",
    p(`미영이는 우유 1.8<i>L</i>의 ${f(1, 10)}배를 사용하여 케이크를 만들었습니다. 케이크를 만드는 데 사용한 우유는 몇 <i>L</i>인가요?`),
    "0.18L",
    sol(`1.8의 ${f(1, 10)}배는 0.18이므로 사용한 우유는 0.18 L입니다.`));

  add(123, 58, "찰흙을 100명에게 똑같이 나누어 줄 때 한 명의 몫",
    p(`민호네 학교의 4학년 학생들은 모두 100명이다. 만들기 수업을 위해 찰흙 25.87 <i>kg</i>을 준비하였습니다. 찰흙을 모두 똑같이 나누어 준다면 학생 한 명에게 몇 <i>kg</i>씩 주어야 하는지 소수로 나타내세요.`),
    "0.2587kg",
    sol(`찰흙 25.87 kg을 100명에게 똑같이 나누면 한 명에게 25.87의 ${f(1, 100)}배인 0.2587 kg씩 줍니다.`));

  add(123, 59, "철사의 1/10을 쓴 두 길이의 몇 배",
    p(`예성이는 길이가 580<i>cm</i>인 철사를 ${f(1, 10)}을 잘라서 사용하였고, 예나는 길이가 58<i>cm</i>인 철사를 ${f(1, 10)}을 잘라서 사용하였습니다. 예성이가 사용한 철사의 길이는 예나가 사용한 철사의 길이의 몇 배인가요?`),
    "10배",
    sol(`예성이가 사용한 철사의 길이는 580의 ${f(1, 10)}인 58 cm입니다.`, `예나가 사용한 철사의 길이는 58의 ${f(1, 10)}인 5.8 cm입니다.`, `58은 5.8의 10배이므로 예성이가 사용한 철사의 길이는 예나가 사용한 철사의 길이의 10배입니다.`));

  add(123, 60, "조건으로 ㉮ 구하기",
    p(`세 소수 ㉮, ㉯, ㉰가 있습니다. ㉮를 구하세요.`) +
    `<div style="border:1px solid #222;border-radius:8px;padding:8px 18px;margin:10px auto;width:fit-content;max-width:100%;line-height:1.8"><div>■ ㉮는 ㉯의 ${f(1, 10)}배이다.</div><div>■ ㉯는 ㉰의 100배인 수 보다 0.01 작다.</div><div>■ ㉰는 0.083이다.</div></div>`,
    "0.829",
    sol(`㉰ = 0.083이고 ㉰의 100배는 8.3입니다.`, `㉯는 8.3보다 0.01 작으므로 8.29입니다.`, `㉮는 ㉯의 ${f(1, 10)}배이므로 0.829입니다.`));

  add(123, 61, "길이의 단위를 km로 바꾸어 소수로 나타내기",
    p(`${SQ} 안에 알맞은 소수를 쓰세요.`) + rows([`(1) 743 m = ${WIDEBOX} km`, `(2) 2508 cm = ${WIDEBOX} km`, `(3) 3609 m = ${WIDEBOX} km`, `(4) 560000 cm = ${WIDEBOX} km`]),
    "(1) 0.743 (2) 0.02508 (3) 3.609 (4) 5.6",
    sol(`1 km = 1000 m = 100000 cm입니다.`, `(1) 743 m = 0.743 km`, `(2) 2508 cm = 25.08 m = 0.02508 km`, `(3) 3609 m = 3.609 km`, `(4) 560000 cm = 5600 m = 5.6 km`));

  add(123, 62, "m, cm를 km 단위로 나타내기",
    p(`다음 길이를 <i>km</i> 단위로 나타내 보세요.`) + rows([`(1) 18<i>m</i>`, `(2) 300<i>cm</i>`]),
    "(1) 0.018 km (2) 0.003 km",
    sol(`(1) 18 m = 0.018 km입니다.`, `(2) 300 cm = 3 m = 0.003 km입니다.`));

  add(123, 63, "g를 kg 단위의 소수로 나타내기",
    p(`다음 ${SQ} 안에 알맞은 소수를 쓰세요.`) + rows([`(1) 743 <i>g</i> = ${WIDEBOX} <i>kg</i>`, `(2) 2<i>kg</i> 520<i>g</i> = ${WIDEBOX} <i>kg</i>`]),
    "(1) 0.743 (2) 2.52",
    sol(`1 kg = 1000 g입니다.`, `(1) 743 g = 0.743 kg`, `(2) 2 kg 520 g = 2 kg + 0.52 kg = 2.52 kg`));

  add(123, 64, "mL를 L 단위의 소수로 나타내기",
    p(`다음 ${SQ} 안에 알맞은 소수를 쓰세요.`) + rows([`(1) 240mL = ${WIDEBOX} L`, `(2) 3L 15mL = ${WIDEBOX} L`]),
    "(1) 0.24 (2) 3.015",
    sol(`1 L = 1000 mL입니다.`, `(1) 240 mL = 0.24 L`, `(2) 3 L 15 mL = 3 L + 0.015 L = 3.015 L`));

  // =====================================================================
  // 124쪽 (인쇄 135쪽)
  // =====================================================================
  add(124, 65, "튀어 오르는 공의 셋째 번 높이",
    p(`떨어진 높이의 ${f(1, 10)}배 만큼 튀어 오르는 공이 있습니다. 이 공을 30.4<i>m</i>의 높이에서 떨어뜨렸습니다. 셋째 번으로 튀어 오르는 공의 높이를 소수로 나타내면 몇 <i>cm</i>인가요?`),
    "3.04cm",
    sol(`첫째 번 튀어 오르는 높이는 30.4의 ${f(1, 10)}배인 3.04 m입니다.`, `둘째 번은 3.04의 ${f(1, 10)}배인 0.304 m, 셋째 번은 0.304의 ${f(1, 10)}배인 0.0304 m입니다.`, `0.0304 m = 3.04 cm입니다.`));

  add(124, 66, "두 사람이 마신 우유의 양을 L로 나타내기",
    p(`우유를 미정이는 134<i>mL</i> 마셨고 진호는 216<i>mL</i> 마셨습니다. 미정이와 진호가 마신 우유는 모두 몇 <i>L</i>인지 소수로 나타내 보세요.`),
    "0.35L",
    sol(`134 + 216 = 350(mL)입니다.`, `350 mL = 0.35 L입니다.`));

  add(124, 67, "집에서 병원을 지나 은행까지의 거리",
    p(`집에서 병원까지의 거리는 1<i>km</i> 580<i>m</i>이고 병원에서 은행까지의 거리는 730<i>m</i>입니다. 집에서 병원을 지나 은행까지 가는 거리는 모두 몇 <i>km</i>인지 소수로 나타내세요.`),
    "2.31km",
    sol(`1 km 580 m = 1.58 km, 730 m = 0.73 km입니다.`, `1.58 + 0.73 = 2.31(km)입니다.`));

  add(124, 68, "어머니가 걸은 거리",
    p(`민수는 어머니와 함께 걷기 운동을 하였습니다. 민수는 2.6<i>km</i>를 걸었고 어머니는 민수보다 20<i>m</i> 적게 걸었습니다. 어머니가 걸은 거리는 몇 <i>km</i>인지 소수로 나타내 보세요.`),
    "2.58km",
    sol(`20 m = 0.02 km입니다.`, `어머니가 걸은 거리는 2.6 − 0.02 = 2.58(km)입니다.`));

  add(124, 69, "학교에서 도서관까지의 거리(km)",
    p(`선호네 집에서 학교까지의 거리는 635<i>m</i>이고 학교에서 도서관까지의 거리는 선호네 집에서 학교까지의 거리의 10배입니다. 학교에서 도서관까지의 거리는 몇 <i>km</i>인가요?`),
    "6.35km",
    sol(`학교에서 도서관까지의 거리는 635 × 10 = 6350(m)입니다.`, `6350 m = 6.35 km입니다.`));

  add(124, 70, "일주일 동안 달린 거리(km)",
    p(`태환이는 아침마다 한 바퀴가 195<i>m</i>인 공원을 8바퀴 달립니다. 태환이가 일주일 동안 달린 거리는 모두 몇 <i>km</i>인지 소수로 나타내세요.`),
    "10.92km",
    sol(`하루에 달리는 거리는 195 × 8 = 1560(m)입니다.`, `일주일은 7일이므로 1560 × 7 = 10920(m)이고, 10920 m = 10.92 km입니다.`));

  add(124, 71, "색 테이프를 자르고 남은 길이로 처음 길이 구하기",
    p(`수진이는 가지고 있던 색 테이프를 0.38<i>m</i>씩 43개로 잘랐더니 26<i>cm</i>가 남았습니다. 수진이가 처음에 가지고 있던 색 테이프의 길이는 몇 <i>m</i>인가요?`),
    "16.6m",
    sol(`자른 길이는 0.38 × 43 = 16.34(m)입니다.`, `26 cm = 0.26 m이므로 처음 길이는 16.34 + 0.26 = 16.6(m)입니다.`));

  add(124, 72, "물건의 무게에 따라 늘어나는 용수철의 길이",
    p(`길이가 6<i>cm</i>인 용수철에 무게가 0.1<i>kg</i>인 물건을 달 때 마다 0.5<i>cm</i>씩 늘어납니다. 이 용수철에 무게가 800<i>g</i>인 물건을 달았을 때, 용수철의 길이는 몇 <i>cm</i>가 되겠나요?`),
    "10cm",
    sol(`800 g = 0.8 kg이고 0.1 kg의 8배입니다.`, `늘어난 길이는 0.5 × 8 = 4(cm)이므로 용수철의 길이는 6 + 4 = 10(cm)입니다.`));

  // =====================================================================
  // 125쪽 (인쇄 136쪽)
  // =====================================================================
  add(125, 73, "추의 개수에 따라 늘어나는 용수철",
    p(`길이가 76<i>cm</i>인 용수철이 있습니다. 이 용수철에 무게가 1<i>kg</i>인 추를 매달 때마다 용수철의 길이가 0.12<i>m</i>씩 일정하게 늘어납니다. 1<i>kg</i>인 추 몇 개를 매단 용수철의 길이가 1.6<i>m</i>이었다면 매단 1<i>kg</i>짜리 추는 모두 몇 개인가요?`),
    "7개",
    sol(`1.6 m = 160 cm이므로 늘어난 길이는 160 − 76 = 84(cm)입니다.`, `0.12 m = 12 cm씩 늘어나므로 추는 84 ÷ 12 = 7(개)입니다.`));

  add(125, 74, "추를 달아 늘어난 용수철의 길이",
    p(`무게가 0.1<i>kg</i>인 추를 한 개씩 달 때마다 0.8<i>cm</i>씩 늘어나는 용수철에 무게가 350<i>g</i>인 추를 2개 달았습니다. 처음 용수철의 길이가 5.2<i>cm</i>이었다면 추를 단 후의 용수철의 길이는 몇 <i>cm</i>인가요?`),
    "10.8cm",
    sol(`350 g짜리 추 2개의 무게는 700 g = 0.7 kg입니다.`, `0.7 kg은 0.1 kg의 7배이므로 늘어난 길이는 0.8 × 7 = 5.6(cm)입니다.`, `추를 단 후의 용수철의 길이는 5.2 + 5.6 = 10.8(cm)입니다.`));

  add(125, 75, "리본으로 포장할 수 있는 선물의 개수",
    p(`선물을 한 개 포장하는 데 리본이 0.49<i>m</i> 필요합니다. 이 리본 4900<i>cm</i>로 선물을 몇 개 포장할 수 있나요?`),
    "100개",
    sol(`4900 cm = 49 m입니다.`, `49 ÷ 0.49 = 100이므로 선물을 100개 포장할 수 있습니다.`));

  add(125, 76, "남은 재료로 사용한 재료의 무게 구하기",
    p(`단호박 피자를 만들기 위해 재료를 준비하였습니다. 피자를 만든 후 양파 10<i>g</i>, 당근 20<i>g</i>만 남았다면 사용한 재료의 무게는 모두 몇 <i>kg</i>인가요?`) +
    `<div style="margin:8px 0 8px 1em;line-height:1.9">단호박 : 550<i>g</i>, 양파 : 85<i>g</i>, 당근 : 100<i>g</i><br>고구마 : 125<i>g</i>, 옥수수 콩 : 38<i>g</i>, 치즈 : 270<i>g</i></div>`,
    "1.138kg",
    sol(`준비한 재료의 무게는 550 + 85 + 100 + 125 + 38 + 270 = 1168(g)입니다.`, `남은 재료는 10 + 20 = 30(g)이므로 사용한 재료는 1168 − 30 = 1138(g)입니다.`, `1138 g = 1.138 kg입니다.`));

  add(125, 77, "물이 든 통의 무게에서 통만의 무게",
    p(`물이 들어 있는 통의 무게를 재어 보았더니 0.86<i>kg</i>이었습니다. 통에 들어 있는 물의 무게가 0.59<i>kg</i>일 때 통만의 무게는 몇 <i>kg</i>인가요?`),
    "0.27kg",
    sol(`통만의 무게는 0.86 − 0.59 = 0.27(kg)입니다.`));

  add(125, 78, "지하철과 버스를 타고 간 거리",
    p(`인규가 집에서 할머니 댁까지 가는 데 43.59<i>km</i>는 지하철을 타고 가고 나머지 16.724<i>km</i>는 버스를 타고 갔습니다. 인규가 지하철과 버스를 타고 간 거리는 모두 몇 <i>km</i>인가요?`),
    "60.314km",
    sol(`43.59 + 16.724 = 60.314(km)입니다.`));

  add(125, 79, "먹고 더 산 뒤의 쌀 무게",
    p(`은찬이네 집에는 쌀이 5.14<i>kg</i> 있습니다. 은찬이와 동생이 1.85<i>kg</i>을 먹고 어머니께서 4.37<i>kg</i>을 더 사오셨습니다. 지금 은찬이네 집에 있는 쌀은 모두 몇 <i>kg</i>인가요?`),
    "7.66kg",
    sol(`먹고 남은 쌀은 5.14 − 1.85 = 3.29(kg)입니다.`, `더 사온 뒤에는 3.29 + 4.37 = 7.66(kg)입니다.`));

  add(125, 80, "우유를 나누어 주고 마신 뒤 남은 양",
    p(`선영이는 1.5<i>L</i>짜리 우유를 사서 280<i>mL</i>짜리 컵 3개에 가득 담아 친구들에게 나누어 준 후 0.25<i>L</i>를 마셨습니다. 남은 우유는 몇 <i>L</i>인가요?`),
    "0.41L",
    sol(`컵 3개에 담은 우유는 280 × 3 = 840(mL) = 0.84 L입니다.`, `남은 우유는 1.5 − 0.84 − 0.25 = 0.41(L)입니다.`));

  // =====================================================================
  // 126쪽 (인쇄 137쪽)
  // =====================================================================
  add(126, 81, "밤의 개수에 따른 바구니의 무게",
    p(`빈 바구니에 밤 7개를 넣고 무게를 달아 보니 0.625<i>kg</i>이었고 같은 바구니에 밤 15개를 넣고 무게를 달아 보니 0.825<i>kg</i>이었습니다. 밤의 무게가 모두 같다면 이 바구니에 밤 5개를 넣고 잰 무게는 몇 <i>kg</i>인가요?`),
    "0.575kg",
    sol(`밤 15 − 7 = 8(개)의 무게가 0.825 − 0.625 = 0.2(kg)이므로 밤 한 개의 무게는 0.2 ÷ 8 = 0.025(kg)입니다.`,
      `빈 바구니의 무게는 0.625 − 0.025 × 7 = 0.625 − 0.175 = 0.45(kg)입니다.`, `밤 5개를 넣으면 0.45 + 0.025 × 5 = 0.575(kg)입니다.`));

  add(126, 82, "일정하게 새어 나가는 물의 양",
    p(`욕조에 물을 38.7<i>L</i> 받아 놓았습니다. 15분 후에 와서 보니 욕조의 물이 새어 나가 36.15<i>L</i>만 남아 있었습니다. 물이 일정하게 새어 나간다면 지금부터 1시간 후에 욕조에 남아 있는 물은 몇 <i>L</i>가 되겠나요?`),
    "25.95L",
    sol(`15분 동안 새어 나간 물은 38.7 − 36.15 = 2.55(L)입니다.`, `1시간은 15분의 4배이므로 1시간 동안 새어 나가는 물은 2.55 × 4 = 10.2(L)입니다.`, `지금부터 1시간 후에 남아 있는 물은 36.15 − 10.2 = 25.95(L)입니다.`));

  add(126, 83, "오리알의 무게로 달걀 20개를 담은 바구니의 무게",
    p(`12개의 오리알을 바구니에 담아 무게를 달아 보았더니 1.471kg이었습니다. 오리알 중에서 2개를 꺼내고 무게를 달아보았더니 1.265kg이었습니다. 이 바구니에 한 개에 85g인 달걀 20개를 담았을 때의 무게는 몇 kg인가요?`),
    "1.935kg",
    sol(`오리알 2개의 무게는 1.471 − 1.265 = 0.206(kg)이므로 오리알 한 개는 0.103 kg입니다.`, `오리알 12개의 무게는 0.103 × 12 = 1.236(kg)이므로 빈 바구니의 무게는 1.471 − 1.236 = 0.235(kg)입니다.`,
      `달걀 20개의 무게는 85 × 20 = 1700(g) = 1.7 kg이므로 달걀 20개를 담은 바구니의 무게는 0.235 + 1.7 = 1.935(kg)입니다.`));

  add(126, 84, "단팥빵과 크림빵 한 개의 무게의 차",
    p(`똑같은 단팥빵 30개와 똑같은 크림빵 20개를 각각 상자에 담았습니다. 단팥빵을 담은 상자의 무게는 5.665kg, 크림빵을 담은 상자의 무게는 단팥빵을 담은 상자의 무게보다 0.3kg이 더 무겁습니다. 빈 상자의 무게가 각각 0.265kg일 때 크림빵 한 개는 단팥빵 한 개보다 몇 kg이 더 무거운가요?`),
    "0.105kg",
    sol(`단팥빵 30개의 무게는 5.665 − 0.265 = 5.4(kg)이므로 단팥빵 한 개는 5.4 ÷ 30 = 0.18(kg)입니다.`,
      `크림빵을 담은 상자의 무게는 5.665 + 0.3 = 5.965(kg)이므로 크림빵 20개의 무게는 5.965 − 0.265 = 5.7(kg)이고 한 개는 5.7 ÷ 20 = 0.285(kg)입니다.`, `0.285 − 0.18 = 0.105(kg)이므로 크림빵 한 개가 0.105 kg 더 무겁습니다.`));

  add(126, 85, "참기름을 1/5만큼 사용한 뒤의 무게로 참기름과 병의 무게 구하기",
    p(`참기름이 가득 들어 있는 병의 무게는 5.66<i>kg</i>이었습니다. 이 병에서 참기름을 ${f(1, 5)}만큼 사용하고 무게를 재었더니 4.82<i>kg</i>이었습니다. 처음 들어있던 참기름의 무게와 병만의 무게를 각각 구하세요.`),
    "참기름 4.2kg, 병 1.46kg",
    sol(`사용한 참기름의 무게는 5.66 − 4.82 = 0.84(kg)이고, 이것이 처음 참기름의 ${f(1, 5)}입니다.`, `처음 참기름의 무게는 0.84 × 5 = 4.2(kg)입니다.`, `병만의 무게는 5.66 − 4.2 = 1.46(kg)입니다.`));

  add(126, 86, "리본을 나누어 주고 남은 길이로 처음 길이 구하기",
    p(`영철이는 가지고 있던 리본을 반 학생 24명에게 0.52<i>m</i>씩 나누어 주었더니 43<i>cm</i>가 남았습니다. 영철이가 처음에 가지고 있던 리본의 길이는 몇 <i>m</i>인가요?`),
    "12.91m",
    sol(`나누어 준 리본은 0.52 × 24 = 12.48(m)입니다.`, `43 cm = 0.43 m이므로 처음 리본의 길이는 12.48 + 0.43 = 12.91(m)입니다.`));

  add(126, 87, "1분에 2배씩 늘어나는 생명체의 무게의 차",
    p(`1분에 무게가 2배씩 늘어나는 생명체가 있습니다. 처음 무게가 32g, 28g인 두 생명체의 5분 후 두 생명체의 무게 차이는 몇 kg인가요?`),
    "0.128kg",
    sol(`5분 후에는 2배를 5번 하므로 처음 무게의 2 × 2 × 2 × 2 × 2 = 32(배)가 됩니다.`, `처음 무게가 32 g인 생명체는 32 × 32 = 1024(g), 28 g인 생명체는 28 × 32 = 896(g)이 됩니다.`, `무게의 차는 1024 − 896 = 128(g) = 0.128 kg입니다.`));

  add(126, 88, "오렌지와 귤의 무게 관계로 오렌지 한 개의 무게 구하기",
    p(`★Jump★ 오렌지 한 개의 무게가 귤 두 개의 무게 보다 0.12kg 더 무거운 오렌지가 있습니다. 이 오렌지 5개와 귤 10개의 무게의 합이 3840g이라고 할 때, 오렌지 한 개의 무게는 몇 kg인가요?`),
    "0.444kg",
    sol(`오렌지 5개의 무게는 귤 10개의 무게보다 0.12 × 5 = 0.6(kg) 더 무겁습니다.`, `3840 g = 3.84 kg이므로 귤 20개의 무게는 3.84 − 0.6 = 3.24(kg)이고 귤 한 개는 3.24 ÷ 20 = 0.162(kg)입니다.`,
      `오렌지 한 개는 귤 두 개의 무게보다 0.12 kg 더 무거우므로 0.162 × 2 + 0.12 = 0.444(kg)입니다.`));

  // =====================================================================
  // 127쪽 (인쇄 138쪽)
  // =====================================================================
  add(127, 89, "수직선에서 ㉠과 ㉡이 나타내는 두 수의 합",
    p(`다음 화살표가 가리키는 두 수의 합을 구하세요.`) +
    nline({ W: 560, H: 100, x0: 40, d: 16.5, n: 30, ext: [10, 14], longs: [0, 10, 20, 30], labels: { 0: "4.8", 10: "4.9", 20: "5", 30: "5.1" }, up: [{ i: 8, mark: "㉠" }, { i: 23, mark: "㉡" }], max: 560, fs: 18,
      label: "4.8부터 5.1까지 30칸으로 나눈 수직선에서 4.8에서 여덟 번째 눈금을 ㉠, 5에서 세 번째 눈금을 ㉡으로 가리킨 그림" }),
    "9.91",
    sol(`4.8과 4.9 사이가 10칸이므로 한 칸은 0.01입니다.`, `㉠은 4.8에서 8칸 간 수이므로 4.88, ㉡은 5에서 3칸 간 수이므로 5.03입니다.`, `두 수의 합은 4.88 + 5.03 = 9.91입니다.`));

  add(127, 90, "두 소수 합의 크기 비교",
    p(`계산 결과를 비교하여 ○ 안에 >, =, <를 알맞게 써 넣으세요.`) + mid(`0.25 + 0.64 &nbsp;&nbsp; ○ &nbsp;&nbsp; 0.43 + 0.38`),
    ">",
    sol(`0.25 + 0.64 = 0.89, 0.43 + 0.38 = 0.81입니다.`, `0.89 > 0.81이므로 ○ 안에는 >를 써넣습니다.`));

  add(127, 91, "단위 개수로 나타낸 두 소수의 차",
    p(`다음이 나타내는 두 소수의 차를 구하세요.`) + BOX(`· 0.01이 53개 인 수<br>· 0.1이 3개 0.01이 5개 인 수`),
    "0.18",
    sol(`0.01이 53개인 수는 0.53입니다.`, `0.1이 3개, 0.01이 5개인 수는 0.35입니다.`, `두 소수의 차는 0.53 − 0.35 = 0.18입니다.`));

  add(127, 92, "계산 결과가 큰 것부터 차례로 기호 쓰기",
    p(`다음 계산의 결과가 가장 큰 것부터 차례로 기호를 나열하세요.`) +
    `<div style="border:1px solid #222;border-radius:8px;padding:8px 18px;margin:10px auto;width:fit-content;max-width:100%;display:grid;grid-template-columns:repeat(2,auto);gap:4px 36px;line-height:1.8"><span>㉠ 0.25 + 3.658</span><span>㉡ 6.89 − 2.941</span><span>㉢ 3.125 + 1.23</span><span>㉣ 7.8 − 3.26</span><span>㉤ 3.25 + 2.125</span></div>`,
    "㉤, ㉣, ㉢, ㉡, ㉠",
    sol(`㉠ 0.25 + 3.658 = 3.908, ㉡ 6.89 − 2.941 = 3.949, ㉢ 3.125 + 1.23 = 4.355, ㉣ 7.8 − 3.26 = 4.54, ㉤ 3.25 + 2.125 = 5.375입니다.`, `결과가 큰 것부터 쓰면 ㉤, ㉣, ㉢, ㉡, ㉠입니다.`));

  // 93: 강아지 세 마리(단순한 선 그림)
  const dogA = (x, y) => `<g transform="translate(${x},${y})" fill="#ddd" stroke="#222" stroke-width="1.3"><ellipse cx="38" cy="18" rx="17" ry="7.5"/><ellipse cx="16" cy="12" rx="8" ry="6.5"/><ellipse cx="14" cy="19" rx="3.2" ry="7.5" fill="#777"/><circle cx="11" cy="10" r="1.2" fill="#222" stroke="none"/><path d="M9,14 l-6,2" fill="none"/><path d="M27,24 l-2,10 M32,25 l1,9 M43,25 l-1,9 M49,23 l3,11" fill="none"/><path d="M54,15 q6,-4 4,-12" fill="none"/></g>`;
  const dogB = (x, y) => `<g transform="translate(${x},${y})" fill="#fff" stroke="#222" stroke-width="1.3"><ellipse cx="18" cy="20" rx="11" ry="9"/><ellipse cx="9" cy="12" rx="5" ry="3.5" fill="#777" transform="rotate(-30 9 12)"/><circle cx="21" cy="19" r="1.3" fill="#222" stroke="none"/><circle cx="13" cy="26" r="2.4" fill="#222"/><ellipse cx="40" cy="16" rx="12" ry="6" fill="#bbb" transform="rotate(-12 40 16)"/><path d="M52,14 l5,-3 M32,6 l1,-8" fill="none"/></g>`;
  const dogC = (x, y) => `<g transform="translate(${x},${y})" fill="#ddd" stroke="#222" stroke-width="1.3"><ellipse cx="22" cy="28" rx="9" ry="12"/><circle cx="17" cy="11" r="7.5" fill="#fff"/><ellipse cx="24" cy="13" rx="3.4" ry="7.5" fill="#777"/><circle cx="14" cy="9" r="1.2" fill="#222" stroke="none"/><path d="M10,12 l-4,1" fill="none"/><path d="M14,38 l-4,2 M28,39 l5,1" fill="none"/><path d="M30,32 q8,-2 6,-10" fill="none"/></g>`;
  add(127, 93, "그림을 보고 가장 무거운 강아지와 가장 가벼운 강아지의 합과 차",
    p(`아래의 그림을 보고 무게가 가장 무거운 강아지와 가장 가벼운 강아지의 무게의 합과 차를 각각 구하세요.`) +
    sv("0 0 360 90", 360, "무게가 2.07킬로그램, 1.94킬로그램, 1.99킬로그램인 강아지 세 마리 그림",
      dogA(40, 8) + dogB(165, 10) + dogC(285, 4) + tx(70, 78, "2.07 kg", 15) + tx(190, 78, "1.94 kg", 15) + tx(310, 78, "1.99 kg", 15)),
    "합 4.01kg, 차 0.13kg",
    sol(`가장 무거운 강아지는 2.07 kg, 가장 가벼운 강아지는 1.94 kg입니다.`, `합은 2.07 + 1.94 = 4.01(kg), 차는 2.07 − 1.94 = 0.13(kg)입니다.`));

  add(127, 94, "끈 네 개의 길이 비교",
    p(`빨간 끈의 길이는 노란 끈의 길이보다 3.48<i>cm</i> 더 길고 파란 끈의 길이보다 2.54<i>cm</i> 더 깁니다. 초록 끈의 길이가 파란 끈의 길이보다 8.15<i>cm</i> 더 길 때 노란 끈과 초록 끈 중에서 어떤 끈이 몇 <i>cm</i> 더 긴가요?`),
    "초록 끈이 9.09cm 더 깁니다.",
    sol(`빨간 끈의 길이를 기준으로 하면 노란 끈은 3.48 cm 짧고 파란 끈은 2.54 cm 짧으므로 파란 끈은 노란 끈보다 3.48 − 2.54 = 0.94(cm) 더 깁니다.`,
      `초록 끈은 파란 끈보다 8.15 cm 더 길므로 노란 끈보다 0.94 + 8.15 = 9.09(cm) 더 깁니다.`));

  add(127, 95, "집에서 공원을 지나 도서관까지의 거리",
    p(`선아네 집에서 공원까지의 거리는 2.348<i>km</i>이고 공원에서 도서관까지의 거리는 선아네 집에서 공원까지의 거리보다 1.97<i>km</i> 더 멀다고 합니다. 선아네 집에서 공원을 지나 도서관까지의 거리는 몇 <i>km</i>인가요?`),
    "6.666km",
    sol(`공원에서 도서관까지의 거리는 2.348 + 1.97 = 4.318(km)입니다.`, `집에서 공원을 지나 도서관까지의 거리는 2.348 + 4.318 = 6.666(km)입니다.`));

  add(127, 96, "몸무게의 차를 이용해 성희의 몸무게 구하기",
    p(`혜민이의 몸무게는 43.2<i>kg</i>입니다. 부경이는 혜민이보다 3.24<i>kg</i> 더 무겁고 성희는 부경이보다 780<i>g</i> 더 가볍습니다. 성희의 몸무게는 몇 <i>kg</i>인가요?`),
    "45.66kg",
    sol(`부경이의 몸무게는 43.2 + 3.24 = 46.44(kg)입니다.`, `780 g = 0.78 kg이므로 성희의 몸무게는 46.44 − 0.78 = 45.66(kg)입니다.`));

  // =====================================================================
  // 128쪽 (인쇄 139쪽)
  // =====================================================================
  const dashPath = (d, w = 1.2) => `<path d="${d}" fill="none" stroke="#222" stroke-width="${w}" stroke-dasharray="2.5 2.5"/>`;
  const label = (x, y, s, fsz = 14, w) => `<rect x="${x - (w || s.length * fsz * 0.34)}" y="${y - fsz + 2}" width="${(w || s.length * fsz * 0.34) * 2}" height="${fsz + 2}" fill="#fff" stroke="none"/>` + tx(x, y, s, fsz);
  const fig97 = sv("0 0 340 200", 340, "세 변의 길이가 8.4센티미터, 7.036센티미터, 9.56센티미터인 삼각형",
    ln(194, 25, 70, 153, 1.6) + ln(194, 25, 272, 151, 1.6) + ln(70, 153, 272, 151, 1.6) +
    dashPath("M194,25 Q92,45 70,153") + dashPath("M194,25 Q300,45 272,151") + dashPath("M70,153 Q171,192 272,151") +
    label(70, 98, "8.4 cm", 15, 26) + label(277, 98, "7.036 cm", 15, 36) + label(171, 181, "9.56 cm", 15, 30));
  add(128, 97, "삼각형의 세 변의 길이의 합",
    p(`삼각형의 세 변의 길이의 합은 몇 <i>cm</i>인가요?`) + fig97,
    "24.996cm",
    sol(`세 변의 길이는 8.4 cm, 7.036 cm, 9.56 cm입니다.`, `8.4 + 7.036 + 9.56 = 24.996(cm)입니다.`));

  const fig98 = sv("0 0 260 180", 260, "한 변이 4.55센티미터인 이등변삼각형과 길이를 구할 변 아래의 빈 상자",
    ln(130, 22, 88, 119, 1.6) + ln(130, 22, 173, 119, 1.6) + ln(88, 119, 173, 119, 1.6) +
    dashPath("M130,22 Q62,55 88,119") + dashPath("M88,119 Q130,139 173,119") + label(52, 78, "4.55 cm", 15, 30) +
    rect(92, 134, 62, 32) + tx(176, 156, "cm", 15, "start"));
  add(128, 98, "이등변삼각형의 세 변의 합으로 나머지 변 구하기",
    p(`아래의 이등변삼각형의 세 변의 길이의 합은 12.82<i>cm</i>입니다. ${SQ} 안에 알맞은 수를 구하세요.`) + fig98,
    "3.72",
    sol(`이등변삼각형이므로 길이가 같은 두 변은 각각 4.55 cm입니다.`, `나머지 한 변의 길이는 12.82 − 4.55 − 4.55 = 3.72(cm)입니다.`));

  add(128, 99, "수직선에서 ㉠과 ㉡이 나타내는 소수의 합",
    p(`수직선에서 ㉠과 ㉡이 나타내는 소수의 합을 구하세요.`) +
    nline({ W: 600, H: 100, x0: 50, d: 28, n: 16, ext: [34, 62], arrowEnds: true, longs: [0, 4, 8, 12, 16], labels: { 0: "4.8", 4: "4.9", 8: "5.0", 12: "5.1", 16: "5.2" }, up: [{ i: 2, mark: "㉠" }, { i: 15, mark: "㉡" }], max: 600, fs: 17,
      label: "4.8부터 5.2까지 0.1마다 4칸으로 나눈 수직선에서 4.8에서 두 번째 눈금을 ㉠, 5.1과 5.2 사이 세 번째 눈금을 ㉡으로 가리킨 그림" }),
    "10.025",
    sol(`4.8과 4.9 사이가 4칸이므로 한 칸은 0.025입니다.`, `㉠은 4.8에서 2칸 간 수이므로 4.85, ㉡은 5.1에서 3칸 간 수이므로 5.175입니다.`, `두 수의 합은 4.85 + 5.175 = 10.025입니다.`));

  const circ = (x, y, ch) => `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="#222" stroke-width="1.2"/>` + tx(x, y + 5, ch, 12);
  const fig100 = sv("0 0 520 112", 520, "가에서 다까지 390미터, 나에서 라까지 470미터인 선분 위의 네 점",
    ln(28, 70, 494, 70, 1.5) + [28, 213, 260, 494].map(x => ln(x, 62, x, 78, 1.5)).join("") +
    dashPath("M28,70 Q144,20 260,70") + dashPath("M213,70 Q353,20 494,70") +
    label(144, 50, "390 m", 16, 28) + label(353, 50, "470 m", 16, 28) +
    circ(28, 96, "㉮") + circ(213, 96, "㉯") + circ(260, 96, "㉰") + circ(494, 96, "㉱"));
  add(128, 100, "겹친 두 구간으로 가운데 구간의 길이 구하기",
    p(`㉮에서 ㉱까지의 거리가 0.784<i>km</i>일 때 ㉯에서 ㉰까지의 거리는 몇 <i>km</i>인가요?`) + fig100,
    "0.076km",
    sol(`㉮에서 ㉰까지 390 m와 ㉯에서 ㉱까지 470 m를 더하면 ㉯에서 ㉰까지의 거리가 두 번 들어갑니다.`, `0.784 km = 784 m이므로 ㉯에서 ㉰까지의 거리는 390 + 470 − 784 = 76(m) = 0.076 km입니다.`));

  const iHouse = (x, y) => `<polygon points="${x - 9},${y} ${x},${y - 9} ${x + 9},${y}" fill="#bbb"/><rect x="${x - 7}" y="${y}" width="14" height="10" fill="#fff"/><rect x="${x - 2}" y="${y + 4}" width="4" height="6" fill="#888" stroke="none"/>`;
  const iShop = (x, y) => `<rect x="${x - 8}" y="${y - 8}" width="16" height="18" fill="#fff"/><path d="M${x - 8},${y - 3} h16" fill="none"/><rect x="${x - 4}" y="${y + 1}" width="8" height="9" fill="#bbb"/>`;
  const iPark = (x, y) => `<circle cx="${x}" cy="${y - 3}" r="8" fill="#ccc"/><path d="M${x},${y + 5} v8" fill="none" stroke-width="2"/>`;
  const iSchool = (x, y) => `<rect x="${x - 10}" y="${y - 3}" width="20" height="13" fill="#fff"/><polygon points="${x - 6},${y - 3} ${x},${y - 11} ${x + 6},${y - 3}" fill="#bbb"/><path d="M${x + 12},${y + 10} v-18 l6,3 l-6,3" fill="none"/>`;
  const fig101 = sv("0 0 420 140", 420, "집, 약국, 공원, 학교가 한 줄 위에 있고 집에서 학교까지 2.5킬로미터, 집에서 공원까지 2.013킬로미터, 약국에서 학교까지 1.227킬로미터인 그림",
    ln(35, 80, 375, 80, 2.4) + [35, 212, 310, 375].map(x => `<circle cx="${x}" cy="80" r="2.5" fill="#222"/>`).join("") +
    iHouse(35, 55) + iShop(212, 60) + iPark(310, 60) + iSchool(375, 58) +
    dashPath("M35,80 Q205,-24 375,80") + label(205, 34, "2.5 km", 16, 32) +
    dashPath("M35,80 Q172,138 310,80") + dashPath("M212,80 Q293,138 375,80") +
    label(172, 112, "2.013 km", 15, 38) + label(296, 120, "1.227 km", 15, 38) +
    tx(35, 98, "집", 14) + tx(212, 98, "약국", 14) + tx(310, 98, "공원", 14) + tx(375, 98, "학교", 14));
  add(128, 101, "집에서 학교까지의 거리로 약국에서 공원까지의 거리 구하기",
    p(`아래의 그림에서 약국에서 공원까지의 거리는 몇 <i>km</i>인가요?`) + fig101,
    "0.74km",
    sol(`집에서 공원까지(2.013 km)와 약국에서 학교까지(1.227 km)를 더하면 약국에서 공원까지의 거리가 두 번 들어갑니다.`, `집에서 학교까지의 거리가 2.5 km이므로 약국에서 공원까지의 거리는 2.013 + 1.227 − 2.5 = 0.74(km)입니다.`));

  const fig102 = sv("0 0 440 124", 440, "길이가 12센티미터, 14.1센티미터, 13센티미터인 세 장의 색 테이프를 겹쳐 이은 그림. 겹친 부분의 길이는 3.9센티미터와 2.7센티미터",
    rect(23, 46, 396, 24, ' fill="#e4e4e4"') + rect(122, 46, 50, 24, ' fill="#9c9c9c"') + rect(262, 46, 33, 24, ' fill="#9c9c9c"') +
    dashPath("M23,46 Q97,6 172,46") + dashPath("M122,46 Q208,6 295,46") + dashPath("M262,46 Q340,6 419,46") +
    label(97, 28, "12 cm", 15, 26) + label(208, 28, "14.1 cm", 15, 34) + label(340, 28, "13 cm", 15, 26) +
    dashPath("M122,70 Q147,104 172,70") + dashPath("M262,70 Q278,100 295,70") + tx(147, 108, "3.9 cm", 15) + tx(278, 108, "2.7 cm", 15));
  add(128, 102, "겹쳐 이은 색 테이프 전체의 길이",
    p(`길이가 각각 12<i>cm</i>, 14.1<i>cm</i>, 13<i>cm</i>인 세 장의 색 테이프를 그림과 같이 이어 붙였습니다. 이어 붙인 색 테이프 전체의 길이는 몇 <i>cm</i>인가요?`) + fig102,
    "32.5cm",
    sol(`세 장의 길이의 합은 12 + 14.1 + 13 = 39.1(cm)입니다.`, `겹쳐진 부분이 3.9 cm와 2.7 cm이므로 전체 길이는 39.1 − 3.9 − 2.7 = 32.5(cm)입니다.`));

  const fig103 = sv("0 0 330 170", 330, "준오네 집에서 백화점까지 지하 차도와 ㉮ 방향으로 가는 길을 나타낸 그림: ㉮ 방향은 0.9킬로미터 내려가 1.5킬로미터 가고 800미터 내려가 3.26킬로미터 간 뒤 올라간다",
    tx(60, 36, "준오네 집", 13) + iHouse(56, 46) + tx(254, 36, "백화점", 13) + iShop(254, 50) + tx(156, 56, "지하 차도", 14) +
    `<line x1="58" y1="69" x2="254" y2="69" stroke="#888" stroke-width="5" stroke-dasharray="3 2"/>` +
    `<path d="M58,69 V105 H120 V137 H254 V69" fill="none" stroke="#777" stroke-width="3" stroke-linejoin="miter"/>` +
    [[58, 69], [58, 105], [120, 105], [120, 137], [254, 137], [254, 69]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.3" fill="#222" stroke="none"/>`).join("") +
    arrowUp(47, 72, 100) + arrowDown(47, 102, 74) + circ(30, 86, "㉮") +
    tx(66, 90, "0.9 km", 14, "start") + tx(64, 122, "1.5 km", 14, "start") + tx(126, 124, "800 m", 14, "start") +
    dashPath("M120,137 Q187,160 254,137") + label(187, 158, "3.26 km", 14, 28));
  add(128, 103, "지하 차도와 ㉮ 방향으로 가는 길의 거리 차",
    p(`준오가 집에서 백화점을 가려고 합니다. 지하 차도로 가는 것이 ㉮ 방향으로 가는 것보다 몇 <i>km</i> 더 빠른가요?`) + fig103,
    "3.4km",
    sol(`지하 차도는 집에서 백화점까지 직선이므로 그 길이는 ㉮ 방향 길의 가로 길이의 합 1.5 + 3.26 = 4.76(km)입니다.`,
      `㉮ 방향은 0.9 km 내려가고, 1.5 km 가고, 0.8 km(800 m) 내려가고, 3.26 km 간 뒤 0.9 + 0.8 = 1.7(km)를 올라가므로 0.9 + 1.5 + 0.8 + 3.26 + 1.7 = 8.16(km)입니다.`,
      `8.16 − 4.76 = 3.4이므로 지하 차도로 가는 것이 3.4 km 더 빠릅니다.`));

  const L = 1.4;
  const fig104 = sv("0 0 440 250", 440, "영수네 집에서 할머니 댁까지 가는 두 길 ㉮, ㉯를 나타낸 그림. ㉮는 3킬로미터, 700미터, 2.8킬로미터, 3.6킬로미터이고 ㉯는 3.4킬로미터, 1.49킬로미터, 900미터와 아래쪽 가로 길이다",
    tx(60, 46, "영수네", 14) + tx(60, 68, "집", 14) + iHouse(122, 44) +
    `<path d="M139,69 H228 V89 H308 V194 H95 V169 H139 V69" fill="none" stroke="#999" stroke-width="3.2" stroke-linejoin="miter"/>` +
    [[139, 69], [228, 69], [228, 89], [308, 89], [308, 194]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#222" stroke="none"/>`).join("") +
    dashPath("M139,69 Q184,22 228,69") + label(180, 46, "3 km", 15, 18) +
    tx(236, 80, "2.8 km", 15, "start") + dashPath("M308,92 Q326,118 330,138") + tx(334, 148, "3.6 km", 15, "start") + dashPath("M308,194 Q334,170 330,148") +
    dashPath("M139,69 Q100,115 139,163") + tx(76, 118, "3.4 km", 15, "start") +
    tx(8, 156, "1.49 km", 14, "start") + dashPath("M52,160 Q95,162 139,166") +
    tx(28, 186, "900 m", 14, "start") + dashPath("M92,172 Q88,182 93,192") +
    tx(215, 114, "700 m", 15) + dashPath("M180,103 Q186,92 200,90") + `<polygon points="200,90 193,90 197,95" fill="#222" stroke="none"/>` +
    `<path d="M156,118 V88 H174" fill="none" stroke="#222" stroke-width="1.1"/><polygon points="176,88 169,85 169,91" fill="#222" stroke="none"/><polygon points="156,120 153,113 159,113" fill="#222" stroke="none"/>` +
    circ(194, 86, "㉮") + circ(156, 130, "㉯") +
    iHouse(322, 216) + tx(252, 222, "할머니 댁", 14));
  add(128, 104, "두 길 ㉮, ㉯의 거리 차",
    p(`영수는 집에서 할머니 댁에 가려고 합니다. 어느 쪽으로 가는 것이 얼마나 더 가까운가요?`) + fig104,
    "㉮ 쪽으로 가는 것이 2.98km 더 가깝습니다.",
    sol(`㉮ 쪽은 3 + 0.7 + 2.8 + 3.6 = 10.1(km)입니다. (700 m = 0.7 km)`,
      `세로로 내려간 길이는 ㉮ 쪽이 0.7 + 3.6 = 4.3(km), ㉯ 쪽이 3.4 + 0.9 = 4.3(km)로 같습니다. ㉮ 쪽의 가로 길이는 3 + 2.8 = 5.8(km)이고, ㉯ 쪽은 왼쪽으로 1.49 km 갔다가 아래쪽 가로 길을 가므로 아래쪽 가로 길이는 5.8 + 1.49 = 7.29(km)입니다.`,
      `㉯ 쪽은 3.4 + 1.49 + 0.9 + 7.29 = 13.08(km)입니다. 13.08 − 10.1 = 2.98이므로 ㉮ 쪽으로 가는 것이 2.98 km 더 가깝습니다.`));

  // =====================================================================
  // 129쪽 (인쇄 140쪽)
  // =====================================================================
  add(129, 105, "저울의 눈금으로 동민이의 몸무게 구하기",
    p(`동민이와 형이 함께 저울에 올라갔더니 74.3<i>kg</i>이었습니다. 형의 몸무게가 39.8<i>kg</i>일 때 동민이가 무게가 1.27<i>kg</i>인 가방을 메고 저울에 올라가면 저울의 바늘은 몇 <i>kg</i>을 가리키겠나요?`),
    "35.77kg",
    sol(`동민이의 몸무게는 74.3 − 39.8 = 34.5(kg)입니다.`, `가방을 메면 34.5 + 1.27 = 35.77(kg)입니다.`));

  add(129, 106, "세 사람의 몸무게의 합",
    p(`보람, 광태, 현모의 몸무게의 합은 몇 <i>kg</i>인가요?`) + `<div style="margin:6px 0 6px 1em;line-height:1.8">- 보람이의 몸무게는 39.64<i>kg</i>이다.<br>- 광태는 보람이보다 3.78<i>kg</i> 더 무겁다.<br>- 현모는 광태보다 8.693<i>kg</i> 더 가볍다.</div>`,
    "117.787kg",
    sol(`광태의 몸무게는 39.64 + 3.78 = 43.42(kg)입니다.`, `현모의 몸무게는 43.42 − 8.693 = 34.727(kg)입니다.`, `세 사람의 몸무게의 합은 39.64 + 43.42 + 34.727 = 117.787(kg)입니다.`));

  add(129, 107, "단위 개수로 나타낸 두 수의 차",
    p(`두 수의 차를 소수로 나타내세요.`) + `<div style="margin:6px 0 6px 1em;line-height:2.2">- 1이 7개, ${f(1, 10)}이 1개, ${f(1, 100)}이 2개인 수<br>- 1이 3개, ${f(1, 10)}이 5개, ${f(1, 100)}이 7개, ${f(1, 1000)}이 4개인 수</div>`,
    "3.546",
    sol(`1이 7개, ${f(1, 10)}이 1개, ${f(1, 100)}이 2개인 수는 7.12입니다.`, `1이 3개, ${f(1, 10)}이 5개, ${f(1, 100)}이 7개, ${f(1, 1000)}이 4개인 수는 3.574입니다.`, `두 수의 차는 7.12 − 3.574 = 3.546입니다.`));

  add(129, 108, "두 수 사이의 소수 세 자리 수의 합",
    p(`1이 6개, 0.1이 18개, 0.001이 1500개인 소수보다 크고 0.1이 56개, 0.01이 280개, 0.001이 904개인 소수보다 작은 소수 세 자리 수의 합을 구하세요.`),
    "27.906",
    sol(`1이 6개, 0.1이 18개, 0.001이 1500개인 수는 6 + 1.8 + 1.5 = 9.3입니다.`, `0.1이 56개, 0.01이 280개, 0.001이 904개인 수는 5.6 + 2.8 + 0.904 = 9.304입니다.`,
      `9.3보다 크고 9.304보다 작은 소수 세 자리 수는 9.301, 9.302, 9.303이고 합은 9.301 + 9.302 + 9.303 = 27.906입니다.`));

  add(129, 109, "단위 개수로 만든 수의 □와 △의 합",
    p(`다음에서 ${SQ} + △의 값을 구하세요.`) + `<div style="margin:6px 0 6px 1em;line-height:1.9">· 2.74는 1이 2개, 0.1이 6개, 0.01이 ${SQ}개인 수이다.<br>· 0.386은 0.1이 3개, 0.01이 △개, 0.001이 16개인 수이다.</div>`,
    "21",
    sol(`2.74 = 2 + 0.6 + 0.14이므로 0.01이 14개입니다. 따라서 □ = 14입니다.`, `0.386 = 0.3 + 0.07 + 0.016이므로 0.01이 7개입니다. 따라서 △ = 7입니다.`, `□ + △ = 14 + 7 = 21입니다.`));

  add(129, 110, "복숭아를 나누어 주어 같아진 무게로 처음 무게 구하기",
    p(`선혜와 미영이가 복숭아를 땄습니다. 선혜는 15.36<i>kg</i>을 땄고 미영이가 딴 복숭아 중에서 3.59<i>kg</i>을 선혜에게 주었더니 두 사람이 가진 복숭아의 무게가 같아졌습니다. 미영이가 딴 복숭아는 몇 <i>kg</i>인지 구하세요.`),
    "22.54kg",
    sol(`선혜는 3.59 kg을 받아 15.36 + 3.59 = 18.95(kg)이 되었고, 이것이 미영이가 주고 남은 무게와 같습니다.`, `미영이가 딴 복숭아는 18.95 + 3.59 = 22.54(kg)입니다.`));

  add(129, 111, "동쪽과 서쪽으로 간 두 사람 사이의 거리",
    p(`민우와 수연이는 같은 곳에 서 있습니다. 이곳에서 민우는 동쪽으로 4.6<i>km</i>를 갔다가 서쪽으로 2.04<i>km</i>를 되돌아왔고 수연이는 서쪽으로 3.84<i>km</i>를 갔다가 동쪽으로 0.97<i>km</i>를 되돌아왔습니다. 두 사람 사이의 거리는 몇 <i>km</i>인가요?`),
    "5.43km",
    sol(`처음 서 있던 곳에서 민우는 동쪽으로 4.6 − 2.04 = 2.56(km) 떨어져 있습니다.`, `수연이는 서쪽으로 3.84 − 0.97 = 2.87(km) 떨어져 있습니다.`, `두 사람은 서로 반대쪽에 있으므로 두 사람 사이의 거리는 2.56 + 2.87 = 5.43(km)입니다.`));

  add(129, 112, "달리기에서 슬아가 한수보다 앞선 거리",
    p(`영기, 슬아, 한수, 현정이가 달리기 시합을 하고 있습니다. 영기는 한수보다 1.47<i>m</i> 뒤에, 현정이 보다 2.64<i>m</i> 뒤에 달리고 있고 현정이는 슬아보다 0.78<i>m</i> 앞에 달리고 있습니다. 슬아는 한수보다 몇 <i>m</i> 앞에 달리고 있나요?`),
    "0.39m",
    sol(`한수의 위치를 0으로 두고 앞쪽을 +로 나타내면 영기는 −1.47입니다.`, `현정이는 영기보다 2.64 m 앞이므로 −1.47 + 2.64 = 1.17입니다.`, `슬아는 현정이보다 0.78 m 뒤이므로 1.17 − 0.78 = 0.39입니다. 따라서 슬아는 한수보다 0.39 m 앞에 달리고 있습니다.`));

  // =====================================================================
  // 130쪽 (인쇄 141쪽)
  // =====================================================================
  // 세로셈 표(첫 칸은 부호 칸): rows = [{ op, cells, line }], "□" 는 빈 정사각형 칸
  const VB = '<span style="display:inline-block;width:1.05em;height:1.05em;border:1px solid #222;box-sizing:border-box;vertical-align:-0.2em"></span>';
  const vert = rowList => {
    const dotCol = rowList[0].cells.indexOf(".");
    const n = rowList[0].cells.length;
    const cols = ['<col style="width:1.5em">'].concat(Array.from({ length: n }, (_, i) => `<col style="width:${i === dotCol ? "0.75em" : "1.65em"}">`)).join("");
    const tr = rowList.map(r => `<tr>${[r.op || "", ...r.cells].map(c => `<td style="height:1.9em;padding:0;text-align:center;vertical-align:middle;${r.line ? "border-bottom:1.5px solid #222;" : ""}">${c === "□" ? VB : c}</td>`).join("")}</tr>`).join("");
    return `<table style="border-collapse:collapse;table-layout:fixed;margin:6px auto;font-size:1.2em;font-variant-numeric:tabular-nums;font-weight:400"><colgroup>${cols}</colgroup>${tr}</table>`;
  };
  const pair = (a, b) => `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px 34px;margin:8px auto"><div style="display:flex;align-items:center;gap:8px"><span style="font-size:.85em">(1)</span>${a}</div><div style="display:flex;align-items:center;gap:8px"><span style="font-size:.85em">(2)</span>${b}</div></div>`;

  add(130, 113, "소수의 세로셈에서 □ 안에 알맞은 숫자 구하기",
    p(`${SQ} 안에 알맞은 숫자를 써넣으세요.`) +
    pair(
      vert([{ cells: ["2", ".", "9", "□"] }, { op: "+", cells: ["4", ".", "□", ""], line: true }, { cells: ["□", ".", "2", "6"] }]),
      vert([{ cells: ["7", ".", "□", "3", ""] }, { op: "−", cells: ["5", ".", "7", "□", "5"], line: true }, { cells: ["□", ".", "5", "0", "□"] }])),
    "(1) 6, 3, 7 (2) 2, 2, 1, 5 (□를 위에서 아래, 왼쪽에서 오른쪽 순서로)",
    sol(`(1) 소수 둘째 자리: □ + 0 = 6이므로 6입니다. 소수 첫째 자리: 9 + □의 일의 자리가 2이므로 □ = 3이고 1을 받아올림합니다. 일의 자리: 2 + 4 + 1 = 7입니다. 2.96 + 4.3 = 7.26`,
      `(2) 소수 셋째 자리: 0에서 5를 뺄 수 없으므로 10 − 5 = 5이고 받아내림합니다. 소수 둘째 자리: 3 − 1 − □ = 0이므로 □ = 2입니다. 소수 첫째 자리: □ − 7 = 5를 받아내림 없이 할 수 없으므로 10 + □ − 7 = 5, □ = 2이고 받아내림합니다. 일의 자리: 7 − 1 − 5 = 1입니다. 7.23 − 5.725 = 1.505`));

  add(130, 114, "뺄셈 결과와 크기를 비교하여 □에 들어갈 숫자의 개수",
    p(`0부터 9까지의 숫자 중에서 ${SQ}에 들어갈 수 있는 숫자는 모두 몇 개인가요?`) + mid(`7.34 − 3.661 &gt; 3.${SQ}8`),
    "6개",
    sol(`7.34 − 3.661 = 3.679입니다.`, `3.□8 < 3.679이려면 □ = 6일 때 3.68 > 3.679이므로 알맞지 않고, □가 5 이하이면 알맞습니다.`, `□ 안에 들어갈 수 있는 숫자는 0, 1, 2, 3, 4, 5로 모두 6개입니다.`));

  add(130, 115, "두 식에 공통으로 들어갈 수 있는 소수 두 자리 수의 개수",
    p(`${SQ}에 공통으로 들어갈 수 있는 소수 두 자리 수는 모두 몇 개인가요?`) + mid(`1.025 + 0.19 &lt; ${SQ} , &nbsp; 3.508 + ${SQ} &lt; 9.341 − 4.58`),
    "4개",
    sol(`1.025 + 0.19 = 1.215이므로 □ > 1.215입니다.`, `9.341 − 4.58 = 4.761이므로 3.508 + □ < 4.761에서 □ < 4.761 − 3.508 = 1.253입니다.`,
      `1.215 < □ < 1.253인 소수 두 자리 수는 1.22, 1.23, 1.24, 1.25로 모두 4개입니다.`));

  const fig116 = sv("0 0 330 150", 330, "두 변의 길이가 12.389센티미터, 3.58센티미터인 삼각형과 나머지 한 변의 길이를 쓸 빈 상자",
    `<polygon points="86,38 132,116 280,83" fill="#bdbdbd" stroke="#222" stroke-width="1.5"/>` +
    dashPath("M86,38 Q186,12 280,83") + dashPath("M86,38 Q60,80 132,116") + dashPath("M132,116 Q230,138 280,83") +
    label(196, 30, "12.389 cm", 15, 40) + label(42, 82, "3.58 cm", 15, 30) + rect(198, 104, 30, 30) + tx(236, 126, "cm", 15, "start"));
  add(130, 116, "삼각형의 두 변의 길이로 나머지 변이 될 수 있는 가장 작은 수",
    p(`두 변의 길이가 각각 12.389<i>cm</i>, 3.58<i>cm</i>인 삼각형이 있습니다. 나머지 한 변의 길이가 될 수 있는 소수 두 자리 수 중 가장 작은 수를 구하세요.`) + fig116,
    "8.81",
    sol(`삼각형에서 가장 긴 변의 길이는 나머지 두 변의 길이의 합보다 짧아야 합니다. 나머지 한 변을 □ cm라고 하면 12.389 < □ + 3.58이어야 하므로 □ > 12.389 − 3.58 = 8.809입니다.`,
      `8.809보다 큰 소수 두 자리 수 중 가장 작은 수는 8.81입니다. (이때 □ < 12.389 + 3.58 = 15.969도 만족합니다.)`));

  const fig117 = sv("0 0 300 56", 300, "끈 두 개를 이어 가운데를 리본 모양으로 묶은 그림",
    ln(8, 30, 140, 30, 2.4) + ln(160, 30, 292, 30, 2.4) +
    `<path d="M150,30 C136,10 126,10 132,24 C134,30 142,32 150,30 C158,32 166,30 168,24 C174,10 164,10 150,30 Z" fill="#ddd" stroke="#222" stroke-width="1.5"/><path d="M150,30 L140,48 M150,30 L160,48" fill="none" stroke-width="1.8"/>`);
  add(130, 117, "묶은 끈에서 매듭의 길이 구하기",
    p(`길이가 각각 3.23<i>m</i>인 끈 2개를 그림과 같이 묶었습니다. 전체 길이가 5.67<i>m</i>일 때 매듭의 길이는 몇 <i>m</i>인가요?`) + fig117,
    "0.79m",
    sol(`끈 2개의 길이의 합은 3.23 × 2 = 6.46(m)입니다.`, `묶은 전체 길이가 5.67 m이므로 매듭으로 쓰인 길이는 6.46 − 5.67 = 0.79(m)입니다.`));

  add(130, 118, "두 밧줄을 매듭지어 연결했을 때 매듭의 길이",
    p(`길이가 8.96m, 7.63m인 두 밧줄을 매듭지어 연결하였더니 15.25m가 되었습니다. 매듭의 길이는 몇 m인가요?`),
    "1.34m",
    sol(`두 밧줄의 길이의 합은 8.96 + 7.63 = 16.59(m)입니다.`, `매듭의 길이는 16.59 − 15.25 = 1.34(m)입니다.`));

  add(130, 119, "겹쳐서 이어 붙인 색 테이프 100장의 길이",
    p(`길이가 15.43<i>cm</i>인 색 테이프 100장을 3<i>cm</i>만큼 겹쳐서 길게 이어 붙이려고 합니다. 색 테이프 100장을 이어 붙인 길이는 몇 <i>m</i>인가요?`),
    "12.46m",
    sol(`색 테이프 100장의 길이의 합은 15.43 × 100 = 1543(cm)입니다.`, `겹치는 곳은 100 − 1 = 99(군데)이므로 겹친 길이는 3 × 99 = 297(cm)입니다.`, `이어 붙인 길이는 1543 − 297 = 1246(cm) = 12.46 m입니다.`));

  add(130, 120, "㉠과 ㉡에 알맞은 두 수의 차",
    p(`㉠과 ㉡에 알맞은 수의 차를 구하세요.`) + `<div style="margin:6px 0 6px 1em;line-height:1.9">■ 160<i>cm</i> + 3<i>m</i> 9<i>cm</i> = ㉠<i>m</i><br>■ 8540<i>mL</i> − 5.6<i>L</i> = ㉡<i>L</i></div>`,
    "1.75",
    sol(`㉠: 160 cm = 1.6 m, 3 m 9 cm = 3.09 m이므로 1.6 + 3.09 = 4.69입니다.`, `㉡: 8540 mL = 8.54 L이므로 8.54 − 5.6 = 2.94입니다.`, `두 수의 차는 4.69 − 2.94 = 1.75입니다.`));

  // =====================================================================
  // 131쪽 (인쇄 142쪽)
  // =====================================================================
  add(131, 121, "자동차의 휘발유 양",
    p(`자동차에 휘발유가 40.5L 들어있다. 그 중에서 25.74L를 사용하고, 16.9L를 더 넣었다면 지금 자동차에 들어있는 휘발유는 몇 L인가요?`),
    "31.66L",
    sol(`사용하고 남은 휘발유는 40.5 − 25.74 = 14.76(L)입니다.`, `더 넣으면 14.76 + 16.9 = 31.66(L)입니다.`));

  add(131, 122, "같은 모양은 같은 숫자일 때 ■와 ▲ 구하기",
    p(`같은 모양은 같은 숫자를 나타낼 때 ■, ▲에 알맞은 숫자를 각각 구하세요.`) +
    BOX(vert([{ cells: ["■", ".", "■", "■", "■"] }, { op: "−", cells: ["0", ".", "▲", "▲", "▲"], line: true }, { cells: ["3", ".", "5", "5", "6"] }])),
    "■ = 4, ▲ = 8",
    sol(`■ = ㉠, ▲ = ㉡이라고 하면 ㉠.㉠㉠㉠ − 0.㉡㉡㉡ = 3.556입니다.`,
      `소수 셋째 자리에서 ㉠ − ㉡의 끝자리가 6인데 받아내림이 없으면 소수 둘째 자리도 ㉠ − ㉡ = 6이 되어 5와 달라집니다. 따라서 받아내림이 있어 10 + ㉠ − ㉡ = 6, ㉡ = ㉠ + 4입니다.`,
      `소수 둘째 자리와 첫째 자리에서도 10 + ㉠ − 1 − ㉡ = 5로 ㉡ = ㉠ + 4가 맞습니다. 일의 자리에서 ㉠ − 1 − 0 = 3이므로 ㉠ = 4이고 ㉡ = 8입니다.`, `확인: 4.444 − 0.888 = 3.556입니다.`));

  add(131, 123, "수 카드로 만든 소수에서 둘째로 큰 수와 둘째로 작은 수의 차",
    p(`5장의 카드 ${kc(".")}, ${kc("3")}, ${kc("5")}, ${kc("4")}, ${kc("9")}를 한 번씩 모두 사용하여 6보다 작은 소수 세 자리 수를 만들려고 합니다. 만든 소수 세 자리 수 중에서 둘째 번으로 큰 수와 둘째 번으로 작은 수의 차를 구하세요.`),
    "2.439",
    sol(`소수 세 자리 수이므로 일의 자리 한 장과 소수 부분 세 장을 쓰고, 6보다 작으려면 일의 자리는 3, 4, 5입니다.`,
      `가장 큰 수는 5.943, 둘째 번으로 큰 수는 5.934입니다. 가장 작은 수는 3.459, 둘째 번으로 작은 수는 3.495입니다.`, `5.934 − 3.495 = 2.439입니다.`));

  add(131, 124, "수 카드로 만든 가장 큰 소수와 가장 작은 소수의 합",
    p(`6장의 카드를 한 번씩 모두 사용하여 만들 수 있는 가장 큰 소수 세 자리 수와 가장 작은 소수 세 자리 수의 합을 구하세요.`) + kcs(["3", "7", "2", "4", "8", "."], true),
    "110.91",
    sol(`소수 세 자리 수이므로 소수 부분에 세 장, 정수 부분에 두 장을 씁니다.`, `가장 큰 수는 87.432, 가장 작은 수는 23.478입니다.`, `87.432 + 23.478 = 110.91입니다.`));

  const weight = (cx, bottom, s) => `<g fill="#ddd" stroke="#222" stroke-width="1.3"><rect x="${cx - s}" y="${bottom - 1.15 * s}" width="${2 * s}" height="${1.15 * s}" rx="${s * 0.18}"/><path d="M${cx - s},${bottom - 0.95 * s} h${2 * s}" fill="none"/><rect x="${cx - 0.4 * s}" y="${bottom - 1.15 * s - 0.35 * s}" width="${0.8 * s}" height="${0.35 * s}" rx="1.5"/><circle cx="${cx}" cy="${bottom - 1.15 * s - 0.5 * s}" r="${0.2 * s}"/></g>`;
  add(131, 125, "두 개씩 있는 추로 잴 수 있는 가장 무거운 무게",
    p(`아래의 그림과 같은 추가 각각 두 개씩 있습니다. 이 추들을 이용하여 잴 수 있는 가장 무거운 물건의 무게는 몇 <i>kg</i>인가요?`) +
    sv("0 0 330 100", 330, "무게가 0.32킬로그램, 1.67킬로그램, 0.19킬로그램인 추 세 종류 그림",
      weight(60, 56, 13) + weight(165, 56, 24) + weight(270, 56, 11) + tx(60, 82, "0.32 kg", 15) + tx(165, 82, "1.67 kg", 15) + tx(270, 82, "0.19 kg", 15)),
    "4.36kg",
    sol(`추의 무게는 0.32 kg, 1.67 kg, 0.19 kg이고 각각 두 개씩 있습니다.`, `가장 무거운 물건은 모든 추를 이용해 잴 수 있으므로 (0.32 + 1.67 + 0.19) × 2 = 2.18 × 2 = 4.36(kg)입니다.`));

  const fig126 = sv("0 0 300 135", 300, "계단 모양 도형의 왼쪽 세로 변이 2.74센티미터, 아래쪽 가로 변이 5.132센티미터",
    `<polygon points="118,22 160,22 160,49 216,49 216,79 275,79 275,101 118,101" fill="none" stroke="#222" stroke-width="1.5"/>` +
    dashPath("M118,22 Q88,62 118,101") + dashPath("M118,101 Q196,120 275,101") + label(62, 66, "2.74 cm", 15, 32) + label(196, 117, "5.132 cm", 15, 38));
  add(131, 126, "계단 모양 도형의 둘레",
    p(`아래 도형의 둘레의 길이는 몇 cm인가요?`) + fig126,
    "15.744cm",
    sol(`계단 모양 도형의 둘레는 세로 변을 모아 보면 왼쪽 세로 변 2.74 cm의 2배, 가로 변을 모아 보면 아래쪽 가로 변 5.132 cm의 2배와 같습니다.`, `(2.74 + 5.132) × 2 = 7.872 × 2 = 15.744(cm)입니다.`));

  link(131, 127, "세 과일의 무게의 합으로 자두의 무게 구하기", "4-2s-u3-t33");

  const tdc = (s, w) => `<td style="border:1px solid #222;padding:5px 8px;text-align:center;${w ? `width:${w};` : ""}">${s}</td>`;
  const diag = `<td style="border:1px solid #222;padding:5px 8px;width:26%;background:linear-gradient(to top right,transparent calc(50% - .6px),#222 50%,transparent calc(50% + .6px))"></td>`;
  const table128 = `<div style="text-align:center;margin:8px auto 4px">&lt;2013년 피겨스케이팅 세계선수권 대회-쇼트&gt;</div><table style="border-collapse:collapse;margin:4px auto;width:100%;max-width:440px;font-variant-numeric:tabular-nums;font-weight:400"><tr>${diag}${["기술점수", "예술점수", "감점", "총점"].map(s => tdc(s)).join("")}</tr>` +
    [["아사다마오", "34.45", "41.85", "㉠", "74.8"], ["안도미키", "33.1", "㉡", "0", "75.5"], ["김연아", "34.9", "42.25", "0", "㉢"]].map(r => `<tr>${r.map(c => tdc(c)).join("")}</tr>`).join("") + `</table>`;
  add(131, 128, "표에서 점수 사이의 관계로 ㉠, ㉡, ㉢ 구하기",
    p(`다음 표의 ㉠, ㉡, ㉢에 알맞은 수를 구하세요.`) + table128,
    "㉠ 1.5, ㉡ 42.4, ㉢ 77.15",
    sol(`총점은 기술점수와 예술점수의 합에서 감점을 뺀 점수입니다.`, `㉠: 34.45 + 41.85 = 76.3이고 총점이 74.8이므로 ㉠ = 76.3 − 74.8 = 1.5입니다.`,
      `㉡: 33.1 + ㉡ = 75.5이므로 ㉡ = 75.5 − 33.1 = 42.4입니다.`, `㉢: 34.9 + 42.25 = 77.15이고 감점이 0이므로 ㉢ = 77.15입니다.`));

  // =====================================================================
  // 132쪽 (인쇄 143쪽)
  // =====================================================================
  add(132, 129, "반대 방향으로 간 두 사람 사이의 거리",
    p(`한 시간에 주하는 1.272<i>km</i>를 가고 미라는 1.48<i>km</i>를 갑니다. 두 사람이 같은 장소에서 반대 방향으로 동시에 출발하였다면 2시간 후에는 서로 몇 <i>km</i> 떨어져 있게 되나요? 단, 두 사람은 일정한 빠르기로 갑니다.`),
    "5.504km",
    sol(`한 시간 동안 두 사람은 반대 방향으로 1.272 + 1.48 = 2.752(km)만큼 멀어집니다.`, `2시간 후에는 2.752 × 2 = 5.504(km) 떨어져 있습니다.`));

  add(132, 130, "같은 방향으로 걷는 두 사람 사이의 거리",
    p(`일정한 빠르기로 주영이는 20분 동안 2.29<i>km</i>를 걷고 상희는 한 시간 동안 5.98<i>km</i>를 걷습니다. 두 사람이 같은 곳에서 동시에 출발하여 서로 같은 방향으로 갈 때 2시간 후 두 사람 사이의 거리는 몇 <i>km</i>인가요?`),
    "1.78km",
    sol(`주영이는 한 시간(60분)에 2.29 × 3 = 6.87(km)를 걷습니다.`, `같은 방향으로 가므로 한 시간 후 두 사람 사이의 거리는 6.87 − 5.98 = 0.89(km)이고, 2시간 후에는 0.89 × 2 = 1.78(km)입니다.`));

  add(132, 131, "두 수도꼭지로 10분간 나오는 물의 양",
    p(`㉮수도꼭지에서는 1분에 23.78L의 물이 나오고, ㉯수도꼭지에서는 2분에 32230mL의 물이 나옵니다. ㉮와 ㉯수도꼭지를 동시에 틀었을 때 10분간 나오는 물의 양은 몇 L인가요?`),
    "398.95L",
    sol(`㉮수도꼭지에서 10분간 나오는 물은 23.78 × 10 = 237.8(L)입니다.`, `32230 mL = 32.23 L이므로 ㉯수도꼭지에서 2분에 32.23 L, 10분간(2분의 5배) 32.23 × 5 = 161.15(L)가 나옵니다.`, `모두 237.8 + 161.15 = 398.95(L)입니다.`));

  add(132, 132, "사과가 든 상자의 무게",
    p(`상자 안에 한 개의 무게가 350g인 사과가 10개 들어있습니다. 상자만의 무게가 1.47kg일 때 사과가 들어 있는 상자의 무게는 몇 kg인가요?`),
    "4.97kg",
    sol(`사과 10개의 무게는 350 × 10 = 3500(g) = 3.5 kg입니다.`, `사과가 들어 있는 상자의 무게는 1.47 + 3.5 = 4.97(kg)입니다.`));

  add(132, 133, "과일의 무게 관계로 사과 한 개의 무게 구하기",
    p(`사과 2개와 배 한 개의 무게의 합은 1.73<i>kg</i>이고 배 한 개와 복숭아 2개의 무게의 합은 1.3<i>kg</i>입니다. 복숭아 한 개의 무게가 265<i>g</i>일 때 사과 한 개의 무게는 몇 <i>kg</i>인가요? 단, 같은 과일은 무게가 같습니다.`),
    "0.48kg",
    sol(`복숭아 2개의 무게는 0.265 × 2 = 0.53(kg)이므로 배 한 개의 무게는 1.3 − 0.53 = 0.77(kg)입니다.`, `사과 2개의 무게는 1.73 − 0.77 = 0.96(kg)이므로 사과 한 개의 무게는 0.96 ÷ 2 = 0.48(kg)입니다.`));

  add(132, 134, "감자를 나누어 주고 남은 양으로 한 명에게 준 양 구하기",
    p(`주원이는 감자 30<i>kg</i> 중에서 고모 댁과 이모 댁에 각각 2.4<i>kg</i>씩 나누어 드린 후 친구 10명에게 똑같은 무게만큼씩 나누어 주었습니다. 남은 감자의 무게가 3.7<i>kg</i>일 때 친구 한 명에게 나누어 준 감자는 몇 <i>kg</i>인가요?`),
    "2.15kg",
    sol(`고모 댁과 이모 댁에 드린 감자는 2.4 × 2 = 4.8(kg)입니다.`, `친구 10명에게 나누어 준 감자는 30 − 4.8 − 3.7 = 21.5(kg)이므로 한 명에게 21.5 ÷ 10 = 2.15(kg)씩 주었습니다.`));

  add(132, 135, "어떤 소수와 그 소수의 10배인 수의 차로 어떤 소수 구하기",
    p(`★Jump★ 어떤 소수 세 자리수와 그 소수를 10배 한 수의 차가 67.167일 때 어떤 소수를 구하세요.`),
    "7.463",
    sol(`어떤 소수를 □라고 하면 10배 한 수와의 차는 □ × 10 − □ = □ × 9입니다.`, `□ × 9 = 67.167이므로 □ = 67.167 ÷ 9 = 7.463입니다. (확인: 74.63 − 7.463 = 67.167)`));

  add(132, 136, "자리 숫자를 옮겨 소수로 만든 뒤 처음 두 자리 자연수 구하기",
    p(`★Jump★ 어떤 두 자리 자연수가 있습니다. 이 수의 십의 자리 숫자를 일의 자리로, 일의 자리 숫자를 영점 일의 자리로 옮긴 다음 영점 영일의 자리에 4를 써서 소수 두 자리 수를 만들었습니다. 새로 만든 소수가 처음 두 자리 자연수보다 67.46만큼 작다고 할 때 처음 두 자리 자연수를 구하세요.`),
    "75",
    sol(`처음 수의 십의 자리 숫자를 ㉠, 일의 자리 숫자를 ㉡이라고 하면 처음 수는 ㉠㉡이고 새로 만든 소수는 ㉠.㉡4입니다.`,
      `처음 수 10 × ㉠ + ㉡에서 새 소수 ㉠ + 0.1 × ㉡ + 0.04를 빼면 9 × ㉠ + 0.9 × ㉡ − 0.04 = 67.46이므로 9 × ㉠ + 0.9 × ㉡ = 67.5입니다.`,
      `양변에 10을 곱하면 90 × ㉠ + 9 × ㉡ = 675이므로 10 × ㉠ + ㉡ = 75입니다. 따라서 처음 두 자리 자연수는 75입니다. (확인: 7.54 → 75 − 7.54 = 67.46)`));
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-20: 일품 4-2 · 5단원 꺾은선그래프 확인학습 — 교재 PDF 160~169쪽(인쇄 171~180쪽) 확인학습 1~60번 원문 60문항.
// 키: 4-2i-u5-p{교재 PDF 쪽}-practice-{번호}. 틀은 source-4-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM42 에 항목을 넣는다).
// 그래프는 원본 눈금·물결선·제목·단위·축 글자를 보고 같은 모양의 인라인 SVG(검정·회색)로 다시 그렸다. 정답은 선생님 채점본(key.pdf, 교재 PDF 쪽 + 2)의 손글씨와 직접 푼 값을 대조했다.
(function (root) {
  "use strict";
  const R = root.HSE_ILPUM42 = root.HSE_ILPUM42 || {};

  // ---------- 마크업 도우미 ----------
  const p = s => `<p>${s}</p>`;
  const pc = s => `<p style="text-align:center;font-weight:600">${s}</p>`;
  const f = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const INK = "#222";
  const TBL = (head, rows) => `<table style="border-collapse:collapse;margin:8px auto;text-align:center;font-variant-numeric:tabular-nums"><tbody>${[head, ...rows].map(r => `<tr>${r.map((c, i) => `<${i === 0 ? "th" : "td"} style="border:1px solid ${INK};padding:3px 9px;text-align:center;font-weight:400;min-width:30px">${c}</${i === 0 ? "th" : "td"}>`).join("")}</tr>`).join("")}</tbody></table>`;
  const BOX = html => `<div style="border:1px solid ${INK};border-radius:3px;padding:8px 22px;margin:10px auto;width:fit-content;max-width:100%;text-align:center">${html}</div>`;
  const ROWFIG = (...figs) => `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:6px 14px;margin:6px 0">${figs.join("")}</div>`;

  // ---------- SVG 도우미 ----------
  const T = (x, y, s, fs = 12, a = "middle") => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="${a}" fill="#111" stroke="none" font-weight="400">${s}</text>`;
  const LN = (x1, y1, x2, y2, w = 1, dash = "", c = INK) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const PL = (pts, w = 1.6, dash = "") => `<polyline points="${pts.map(q => q.join(",")).join(" ")}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const DOT = (x, y, r = 2.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" stroke="none"/>`;
  const RECT = (x, y, w, h, sw = 1.2, fill = "none") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
  const svg = (w, h, maxw, label, body, k = 1) => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${maxw}px;height:auto;display:block;margin:6px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${k === 1 ? body : `<g transform="scale(${k})">${body}</g>`}</svg>`;
  const waveD = (x0, x1, y, amp = 3, len = 16) => {
    let d = `M${x0} ${y}`;
    const h = len / 2;
    for (let i = 0, x = x0; x < x1; i += 1, x += h) d += ` Q${(x + h / 2).toFixed(1)} ${(y + (i % 2 ? amp : -amp) * 2).toFixed(1)} ${(x + h).toFixed(1)} ${y}`;
    return d;
  };
  const num = v => (Math.round(v * 1000) / 1000);

  // 눈금 있는 꺾은선그래프(교재 모양): 제목 · 단위 · 세로 눈금 글자 · 물결선 · 가로 칸선 · 세로선 · 아래 글자줄(대각선 칸)
  // o: title, unit, top, lo, step, ticks[[값, 글자]], brk, corner[a,b], xl[], xpos[], cw, cols, vlines[], series[{pts:[[x,값]|null..], w, dash}], dots(기본 true), tags[{x,v,text,dx,dy,a}], legend[{text,w,dash}],
  //    under[{x,text}], xunit, grid(false 이면 가로 칸선·세로선 없음), H(그림 높이 고정), unitDy, labelRowH, rightPad, stripRows, ch, xfs, noZero
  const lg = o => {
    const cw = o.cw || 38, L = o.L || 50;
    const rows = Math.round((o.top - o.lo) / o.step);
    const ch = o.ch || (o.H ? o.H / rows : Math.max(7.5, Math.min(24, Math.round(170 / rows * 10) / 10)));
    const xpos = o.xpos || (o.xl || []).map((_, i) => i + 1);
    const cols = o.cols || (Math.max(...xpos) + 1);
    const titleH = o.title ? 20 : 4;
    const top0 = titleH + 4;
    const X0 = 2 + L, X1 = X0 + cols * cw;
    const yLo = top0 + rows * ch;
    const bh = 18, strip = o.brk ? (o.stripRows || 2) * Math.min(ch, 11) : 0;
    const yBase = yLo + (o.brk ? bh + strip : 0);
    const rowH = o.labelRowH || 34;
    const yEnd = yBase + rowH;
    const legendH = o.legend ? 22 : 0;
    const rightPad = o.rightPad || 0;
    const W = X1 + 4 + rightPad, H = yEnd + 4 + legendH;
    const gy = v => v >= o.lo - 1e-9 ? top0 + (o.top - v) / o.step * ch : (v === 0 ? yBase : yLo + bh + (strip - (strip * (o.lo - v) / o.lo)));
    const isTick = v => (o.ticks || []).some(t => Math.abs(t[0] - v) < 1e-9);
    let s = "";
    if (o.title) s += T((X0 + X1) / 2, 14, o.title, 13);
    // 가로 칸선
    if (o.grid !== false) {
      for (let r = 0; r <= rows; r += 1) {
        const v = o.top - r * o.step;
        const major = isTick(num(v));
        s += LN(X0, top0 + r * ch, X1, top0 + r * ch, major ? 0.9 : 0.5, "", major ? INK : "#666");
      }
      if (o.brk) for (let k = 1; k <= (o.stripRows || 2); k += 1) {
        const yy = yLo + bh + k * strip / (o.stripRows || 2);
        s += LN(X0, yy, X1, yy, 0.5, "", "#666");
      }
      for (const x of o.vlines || xpos.filter(x => x > 0)) s += LN(X0 + x * cw, top0, X0 + x * cw, yBase, 0.9);
    }
    // 틀
    s += RECT(2, top0, X1 - 2, yBase - top0, 1.3);
    s += LN(X0, top0, X0, yEnd, 1.1);
    s += RECT(2, yBase, X1 - 2, rowH, 1.3);
    // 물결선(0부터 시작하지 않는 눈금)
    if (o.brk) {
      s += `<rect x="3" y="${yLo + 1.5}" width="${X1 - 4}" height="${bh - 3}" fill="#fff" stroke="none"/>`;
      s += `<path d="${waveD(2, X1, yLo + 8)}" fill="none" stroke="${INK}" stroke-width="1"/>`;
      s += `<path d="${waveD(2, X1, yLo + bh - 3)}" fill="none" stroke="${INK}" stroke-width="1"/>`;
    }
    // 세로 눈금 글자
    for (const [v, txt] of o.ticks || []) {
      const y = (v === 0 && !o.brk) ? yBase : gy(v);
      if (o.tickBox) { const w = String(txt).length * 7.2 + 8; s += RECT(X0 - 6 - w, y - 8, w, 16, 1, "#fff"); }
      s += T(X0 - 5 - (o.tickBox ? 4 : 0), y + 4, txt, 11.5, "end");
    }
    if (o.brk && !(o.noZero)) s += T(X0 - 5, yBase - 2, "0", 11.5, "end");
    if (o.unit) s += T(6, top0 + 14 + (o.unitDy || 0), o.unit, 11, "start");
    // 아래 글자줄
    s += LN(2, yEnd, X0, yBase, 1);
    if (o.corner) { s += T(5, yBase + 13, o.corner[0], 10.5, "start"); s += T(X0 - 4, yEnd - 5, o.corner[1], 10.5, "end"); }
    (o.xl || []).forEach((t, i) => { if (o.xBox && t !== "") { const w = String(t).length * 6.4 + 8; s += RECT(X0 + xpos[i] * cw - w / 2, yBase + 3, w, 15, 1, "#fff"); } s += T(X0 + xpos[i] * cw, yBase + 14, t, o.xfs || 12.5); });
    for (const u of o.under || []) s += T(X0 + u.x * cw, yBase + 28, u.text, 10.5, u.a || "middle");
    if (o.xunit) s += T(X1 - 5, yEnd - 5, o.xunit, 10.5, "end");
    if (o.legendInRow) s += o.legendInRow(X0, yBase, yEnd);
    // 점 지시선(점선)
    for (const g of o.guides || []) {
      const gx = X0 + g[0] * cw, gv = gy(g[1]);
      if (g[2] !== "x") s += LN(X0, gv, gx, gv, 1.1, "3 3");
      if (g[2] !== "y") s += LN(gx, gv, gx, yBase, 1.1, "3 3");
    }
    // 꺾은선
    for (const ser of o.series || []) {
      let seg = [];
      const flush = () => { if (seg.length > 1) s += PL(seg, ser.w || 1.6, ser.dash || ""); seg = []; };
      for (const pt of ser.pts) {
        if (pt === null) { flush(); continue; }
        seg.push([num(X0 + pt[0] * cw), num(gy(pt[1]))]);
      }
      flush();
      if (o.dots !== false) for (const pt of ser.pts) if (pt && !(ser.noDot && ser.noDot.includes(pt[0])) && (!ser.onlyDots || ser.onlyDots.includes(pt[0]))) s += DOT(num(X0 + pt[0] * cw), num(gy(pt[1])), ser.r || 2.4);
    }
    for (const t of o.tags || []) s += T(num(X0 + t.x * cw + (t.dx || 0)), num(gy(t.v) + (t.dy || 0)), t.text, t.fs || 10.5, t.a || "start");
    if (o.extra) s += o.extra({ X0, X1, cw, top0, yBase, yEnd, gy });
    if (o.legend) {
      let lx = X0 - 20;
      const ly = yEnd + 17;
      for (const it of o.legend) {
        s += LN(lx, ly - 4, lx + 22, ly - 4, it.w || 1.6, it.dash || "");
        s += T(lx + 26, ly, it.text, 11, "start");
        lx += 26 + it.text.length * 11 + 20;
      }
    }
    const k = o.scale || 1;
    return svg(W, H, Math.round(W * (o.maxScale || 1.0)), o.label || o.title || "꺾은선그래프", s);
  };


  // ---------- 원본 좌표로 그리는 그림(눈금 칸이 없는 그래프 · 격자 그래프) ----------
  const FIG = (w, h, maxw, label, body) => svg(w, h, maxw, label, body);
  const TX = (x, y, s, fs = 38, a = "middle") => T(x, y, s, fs, a);
  const SL = (x1, y1, x2, y2, w = 4.5) => LN(x1, y1, x2, y2, w);
  const DL = (x1, y1, x2, y2) => LN(x1, y1, x2, y2, 3, "11 9");
  const AUP = (x, y) => `<polygon points="${x},${y} ${x - 11},${y + 28} ${x + 11},${y + 28}" fill="${INK}" stroke="none"/>`;
  const ARI = (x, y) => `<polygon points="${x},${y} ${x - 28},${y - 11} ${x - 28},${y + 11}" fill="${INK}" stroke="none"/>`;
  const AXES = (ox, oy, ty, rx, arrows = true) => SL(ox, oy, ox, ty) + SL(ox, oy, rx, oy) + (arrows ? AUP(ox, ty - 6) + ARI(rx + 6, oy) : "");
  const vch = (x, y0, chars, gap = 75, fs = 38) => chars.map((c, i) => T(x, y0 + i * gap, c, fs)).join("");
  const unitV = (x, y, txt) => `<path d="M${x - 22} ${y - 40} Q${x} ${y - 62} ${x + 22} ${y - 40}" fill="none" stroke="${INK}" stroke-width="3.5"/>` + T(x, y + 14, txt, 40) + `<path d="M${x - 22} ${y + 38} Q${x} ${y + 60} ${x + 22} ${y + 38}" fill="none" stroke="${INK}" stroke-width="3.5"/>`;
  const PLN = (pts, w = 5.5) => PL(pts, w);
  const DT = (x, y) => DOT(x, y, 8);

  const fig43 = () => FIG(827, 905, 250, "시간에 따른 물의 양 꺾은선그래프",
    TX(415, 95, "시간에 따른 물의 양", 40) + AXES(215, 708, 190, 752) + TX(200, 285, "30", 38, "end") + TX(200, 455, "18", 38, "end") +
    TX(200, 800, "0") + TX(440, 800, "4") + TX(680, 800, "7") + TX(655, 850, "시간(분)", 36) + vch(95, 215, ["물", "의", "양"]) + unitV(95, 455, "L") +
    PLN([[215, 265], [440, 437], [672, 705]]) + DL(215, 437, 440, 437) + DL(440, 437, 440, 708));
  const fig44 = () => FIG(827, 800, 250, "우진이와 찬호의 빠르기 꺾은선그래프",
    TX(390, 95, "우진이와 찬호의 빠르기", 40) + AXES(157, 640, 215, 775) + TX(140, 345, "4", 40, "end") + TX(140, 420, "3", 40, "end") + TX(140, 570, "1", 40, "end") +
    TX(145, 705, "0", 40) + TX(475, 705, "60", 40) + TX(665, 715, "시간(초)", 38) + vch(35, 250, ["높", "이"]) + unitV(35, 400, "층") +
    PLN([[157, 550], [520, 295]]) + PLN([[157, 550], [525, 385]]) + DL(157, 330, 475, 330) + DL(157, 405, 475, 405) + DL(475, 330, 475, 640) +
    TX(610, 315, "우진", 40) + TX(610, 405, "찬호", 40));
  const fig45 = () => FIG(1302, 560, 380, "기름의 양 꺾은선그래프",
    TX(545, 28, "기름의 양", 40) + AXES(157, 470, 55, 1005) + TX(100, 85, "(L)", 36) + TX(135, 165, "75", 38, "end") + TX(135, 425, "15", 38, "end") +
    TX(140, 520, "0") + TX(258, 520, "30") + TX(880, 520, "210") + TX(1048, 520, "시간(초)", 36) +
    PLN([[157, 468], [260, 405], [875, 152]]) + DL(157, 150, 875, 150) + DL(875, 150, 875, 470) + DL(157, 405, 260, 405) + DL(260, 405, 260, 470));
  const fig46 = () => FIG(1035, 700, 300, "달린 거리 꺾은선그래프",
    TX(515, 62, "달린 거리", 40) + AXES(322, 578, 150, 925) + TX(300, 262, "120", 40, "end") + TX(300, 432, "60", 40, "end") + TX(292, 625, "0", 40) +
    TX(515, 630, "30", 40) + TX(712, 630, "60", 40) + TX(872, 635, "시간(분)", 38) + vch(145, 200, ["거", "리"]) + unitV(150, 372, "km") +
    PLN([[322, 578], [712, 245]]) + PLN([[322, 578], [712, 418]]) + DL(322, 240, 712, 240) + DL(322, 412, 712, 412) + DL(712, 240, 712, 578) + DL(515, 412, 515, 578) +
    TX(812, 262, "승용차", 40) + TX(845, 432, "오토바이", 40));
  const fig49 = () => FIG(788, 880, 250, "움직인 거리 꺾은선그래프",
    TX(420, 100, "움직인 거리", 40) + AXES(218, 745, 232, 775) + TX(145, 258, "(m)", 34) + TX(205, 360, "1280", 36, "end") + TX(205, 600, "480", 36, "end") +
    TX(215, 815, "0") + TX(498, 815, "9") + TX(650, 815, "14(분)") + PLN([[218, 745], [650, 328]]) + PLN([[218, 745], [498, 585], [650, 328]]) + DT(498, 585) + DT(650, 328) +
    DL(218, 328, 650, 328) + DL(218, 585, 498, 585) + DL(498, 585, 498, 745) + DL(650, 328, 650, 745) + TX(460, 415, "다현", 40) + TX(640, 505, "채은", 40));
  const fig50 = () => FIG(1074, 800, 330, "물을 채울 때 걸리는 시간 꺾은선그래프",
    TX(580, 55, "물을 채울 때 걸리는 시간", 38) + AXES(290, 680, 148, 1032) + TX(165, 165, "높이 (cm)", 34) + TX(270, 275, "90", 40, "end") + TX(270, 345, "75", 40, "end") +
    TX(262, 740, "0", 40) + TX(555, 745, "30", 40) + TX(810, 745, "60", 40) + TX(945, 745, "시간(분)", 38) +
    PLN([[290, 680], [930, 178]]) + PLN([[290, 322], [550, 322], [810, 258], [940, 225]]) + DL(290, 258, 810, 258) + DL(810, 258, 810, 680) + DL(550, 322, 550, 680) +
    TX(942, 170, "가", 40) + TX(975, 232, "나", 40));
  const fig51 = () => FIG(951, 760, 280, "시간과 물의 양의 관계 꺾은선그래프",
    AXES(210, 645, 75, 925, false) + TX(140, 85, "(L)", 38) + TX(190, 170, "100", 40, "end") + TX(190, 315, "70", 40, "end") + TX(190, 372, "60", 40, "end") +
    TX(185, 670, "0", 40) + TX(410, 712, "4", 40) + TX(500, 712, "6", 40) + TX(870, 712, "(분)", 40) +
    PLN([[210, 645], [407, 345], [500, 293], [795, 143]]) + DL(210, 143, 795, 143) + DL(795, 143, 795, 645) + DL(210, 293, 500, 293) + DL(500, 293, 500, 645) + DL(210, 345, 407, 345) + DL(407, 345, 407, 645));
  const fig52 = () => FIG(952, 789, 270, "집에서 체육관까지 가는 데 걸린 시간과 거리 꺾은선그래프",
    AXES(268, 655, 45, 880, false) + TX(255, 128, "1040m", 38, "end") + TX(255, 445, "390m", 38, "end") + TX(240, 705, "0", 40) + TX(590, 722, "7분", 40) + TX(825, 722, "12분", 40) +
    PLN([[268, 655], [590, 432], [825, 115]]) + PLN([[268, 655], [825, 115]]) + DL(268, 115, 825, 115) + DL(825, 115, 825, 655) + DL(268, 432, 590, 432) + DL(590, 432, 590, 655));
  const fig53 = () => {
    const x0 = 322, x1 = 1185, y0 = 88, y1 = 632, dx = (x1 - x0) / 8, dy = (y1 - y0) / 5;
    let s = RECT(x0, y0, x1 - x0, y1 - y0, 4);
    for (let i = 1; i < 8; i += 1) s += SL(x0 + i * dx, y0, x0 + i * dx, y1, 3.5);
    for (let j = 1; j < 5; j += 1) s += SL(x0, y0 + j * dy, x1, y0 + j * dy, 3.5);
    s += PLN([[x0, y1], [x0 + 5 * dx, y0], [x1, y1]], 5) + TX(240, 48, "상류", 30) + TX(150, 112, "(km)", 34) + TX(272, 112, "45", 36) + TX(292, 690, "0", 38) + TX(238, 738, "하류", 26) + TX(x0 + 5 * dx, 690, "5", 38) + TX(1150, 690, "8(시간)", 36);
    return FIG(1282, 780, 330, "상류와 하류 사이를 왕복한 배의 시간과 거리 꺾은선그래프", s);
  };
  const fig54 = () => FIG(1160, 800, 300, "형과 동생이 집에서 학교까지 가는 데 걸린 시간과 거리 꺾은선그래프",
    AXES(308, 705, 85, 1022, false) + TX(295, 160, "1800m", 38, "end") + TX(295, 580, "450m", 38, "end") + TX(272, 765, "0", 40) + TX(425, 768, "3분45초", 36) + TX(598, 768, "6분", 36) +
    PLN([[308, 705], [480, 562], [985, 148]]) + PLN([[308, 705], [585, 565], [985, 148]]) + DL(308, 145, 985, 145) + DL(985, 145, 985, 705) + DL(308, 565, 585, 565) + DL(480, 562, 480, 705) + DL(585, 565, 585, 705));
  const fig56 = () => FIG(1035, 760, 300, "물이 나오는 양 꺾은선그래프",
    AXES(245, 635, 65, 960, false) + TX(160, 78, "(L)", 40) + TX(225, 222, "184", 40, "end") + TX(225, 358, "122", 40, "end") + TX(225, 418, "98", 40, "end") + TX(215, 692, "0", 40) +
    TX(440, 718, "14", 40) + TX(552, 718, "22", 40) + TX(885, 718, "(분)", 40) +
    PLN([[245, 635], [440, 402], [552, 347], [835, 207]]) + DL(245, 207, 835, 207) + DL(835, 207, 835, 635) + DL(245, 347, 552, 347) + DL(552, 347, 552, 635) + DL(245, 402, 440, 402) + DL(440, 402, 440, 635));
  const fig57 = () => FIG(951, 850, 280, "물의 양 꺾은선그래프",
    TX(600, 20, "", 2) + RECT(55, 28, 815, 777, 3.5) + SL(55, 620, 870, 620, 3.5) + SL(325, 28, 325, 805, 3.5) +
    PL([[60, 800], [115, 715], [272, 715], [325, 622]], 3.5) + TX(105, 70, "(L)", 40) + TX(300, 70, "250", 40, "end") + TX(300, 545, "40", 40, "end") + TX(300, 605, "0", 40, "end") +
    TX(150, 668, "물의 양", 36) + TX(232, 775, "시간", 36) + TX(352, 672, "0", 40) + TX(435, 672, "4", 40) + TX(825, 672, "18", 40) + TX(790, 775, "(분)", 38) +
    PLN([[325, 620], [435, 525], [825, 60]]) + DT(435, 525) + DT(825, 60) + DL(325, 525, 435, 525) + DL(435, 525, 435, 620) + DL(325, 60, 825, 60) + DL(825, 60, 825, 620));
  const fig60 = () => FIG(1118, 1040, 280, "물을 넣은 시간과 물의 높이의 관계 꺾은선그래프",
    TX(545, 70, "〈물을 넣은 시간과 물의 높이의 관계〉", 38) + AXES(298, 930, 190, 895, false) + TX(195, 205, "(cm)", 40) +
    [[262, "12"], [372, "10"], [485, "8"], [598, "6"], [710, "4"], [820, "2"]].map(([y, t]) => SL(272, y, 298, y, 3.5) + TX(262, y + 13, t, 40, "end")).join("") + TX(262, 945, "0", 40, "end") +
    SL(407, 905, 407, 930, 3.5) + TX(407, 990, "1", 40) + TX(520, 990, "2", 40) + TX(632, 990, "3", 40) + TX(745, 990, "4", 40) + TX(870, 980, "(분)", 40) +
    PLN([[298, 930], [520, 710], [745, 262], [795, 178]]) + DL(298, 262, 745, 262) + DL(745, 262, 745, 930) + DL(298, 485, 632, 485) + DL(632, 485, 632, 930) + DL(298, 710, 520, 710) + DL(520, 710, 520, 930));

  // 범례 줄(그림 아래 글자 줄 안)
  const legRow = items => (X0, yBase) => {
    let lx = X0 + 6, s = "";
    for (const it of items) { s += LN(lx, yBase + 25, lx + 22, yBase + 25, it.w || 1.6, it.dash || "") + T(lx + 26, yBase + 29, it.text, 10.5, "start"); lx += 26 + it.text.length * 10.5 + 14; }
    return s;
  };
  // 찢어진 그림(19번): 오른쪽·위쪽 가장자리를 들쭉날쭉하게 가린다
  const tearExtra = c => {
    const { X0, cw, top0, yEnd } = c, xa = X0 + 2.1 * cw, xb = X0 + 3.3 * cw, h = yEnd - top0;
    const pts = [];
    for (let i = 0; i <= 24; i += 1) { const t = i / 24; pts.push([num(xa + (xb - xa) * t * t + 3.5 * Math.sin(i * 1.9) ), num(top0 - 2 + h * t)]); }
    const edge = pts.map(q => q.join(",")).join(" ");
    return `<polygon points="${edge} ${xb + 60},${yEnd + 2} ${xb + 60},${top0 - 4}" fill="#fff" stroke="none"/><polyline points="${edge}" fill="none" stroke="${INK}" stroke-width="1.4"/>`;
  };

  // ---------- 항목 등록 ----------
  const GRP = "확인학습";
  const add = (pdfPage, n, name, prompt, answer, solution, extra) => {
    R[`4-2i-u5-p${pdfPage}-practice-${n}`] = Object.assign({ unit: 5, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${n}`, section: "practice", group: GRP, name, prompt, answer, solution }, extra || {});
  };
  const ser = (vals, extra) => Object.assign({ pts: vals.map((v, i) => [i + 1, v]) }, extra || {});

  // =====================================================================
  // 160쪽 (인쇄 171쪽)
  // =====================================================================
  add(160, 1, "꺾은선그래프에서 입장한 사람 수의 합 구하기",
    p("정각 시간에만 입장할 수 있는 어느 전시회에 입장한 사람 수를 조사하여 나타낸 꺾은선그래프입니다. 이 전시회에 오전 11시부터 오후 3시까지 입장한 사람은 모두 몇 명인가요?") +
    lg({ title: "전시회에 입장한 사람 수", top: 36, lo: 0, step: 2, ticks: [[30, "30"], [20, "20"], [10, "10"], [0, "0"]], corner: ["사람 수", "시각"], xl: ["11", "12", "1", "2", "3"], under: [{ x: 0.4, text: "오전" }, { x: 2.6, text: "오후" }], cw: 44, cols: 6, series: [ser([18, 20, 32, 16, 10])], label: "전시회에 입장한 사람 수 꺾은선그래프" }),
    "96명",
    p("오전 11시부터 오후 3시까지 입장한 사람 수는 차례로 18명, 20명, 32명, 16명, 10명입니다.") + p("따라서 모두 18 + 20 + 32 + 16 + 10 = 96(명)입니다."));

  add(160, 2, "세로 눈금 한 칸의 크기로 눈금 칸 수의 차 구하기",
    p("다음은 어느 지역의 강수량을 조사하여 나타낸 표입니다. 세로 눈금 한 칸을 3mm로 하여 꺾은선그래프를 그리면 강수량이 가장 많은 달과 가장 적은 달은 세로 눈금이 몇 칸 차이가 나는가요?") +
    pc("강수량") + TBL(["월", "2", "3", "4", "5", "6"], [["강수량(mm)", 69, 90, 96, 81, 54]]),
    "14칸",
    p("강수량이 가장 많은 달은 4월(96mm), 가장 적은 달은 6월(54mm)입니다.") + p("두 달의 강수량의 차는 96 − 54 = 42(mm)이고, 세로 눈금 한 칸이 3mm이므로 42 ÷ 3 = 14(칸) 차이가 납니다."));

  const bookG = pts => lg({ title: "책 판매량", unit: "(권)", top: 96, lo: 66, step: 2, ticks: [[90, "90"], [80, "80"], [70, "70"]], brk: true, corner: ["판매량", "날짜"], xl: ["3", "5", "7", "9"], xunit: "(일)", cw: 52, cols: 5, series: [{ pts }], label: "책 판매량 꺾은선그래프" });
  add(160, 3, "합과 차를 이용하여 판매량을 구해 꺾은선그래프 완성하기",
    p("다음은 어느 서점의 책 판매량을 꺾은선그래프로 나타낸 것입니다. 3일, 5일, 7일, 9일의 판매량의 합은 348권이고, 5일의 판매량은 3일의 판매량보다 6권이 더 많습니다. 꺾은선그래프를 완성하세요.") + bookG([[3, 84], [4, 94]]),
    "3일 82권, 5일 88권으로 완성한 그래프(풀이)",
    p("그래프에서 7일의 판매량은 84권, 9일의 판매량은 94권입니다.") + p("3일과 5일의 판매량의 합은 348 − 84 − 94 = 170(권)입니다.") +
    p("5일이 3일보다 6권 더 많으므로 (3일) = (170 − 6) ÷ 2 = 82(권), (5일) = 82 + 6 = 88(권)입니다. 3일 82권, 5일 88권에 점을 찍고 선분으로 이어 완성합니다."),
    { answerVisual: bookG([[1, 82], [2, 88], [3, 84], [4, 94]]) });

  add(160, 4, "변화가 가장 큰 때와 가장 작은 때의 변화량의 차 구하기",
    p("윤아의 훌라후프 횟수를 조사하여 나타낸 꺾은선그래프입니다. 훌라후프 횟수의 변화가 가장 큰 때와 가장 작은 때의 변화량의 차는 몇 번인가요?") +
    lg({ title: "훌라후프 횟수", unit: "(번)", top: 42, lo: 0, step: 1, ch: 4.2, ticks: [[40, "40"], [30, "30"], [20, "20"], [10, "10"], [0, "0"]], corner: ["횟수", "요일"], xl: ["월", "화", "수", "목", "금"], cw: 46, cols: 6, series: [ser([22, 18, 28, 40, 34])], label: "훌라후프 횟수 꺾은선그래프" }),
    "8번",
    p("횟수는 월요일 22번, 화요일 18번, 수요일 28번, 목요일 40번, 금요일 34번입니다.") +
    p("변화량은 월→화 4번, 화→수 10번, 수→목 12번, 목→금 6번입니다.") + p("변화가 가장 큰 때는 12번, 가장 작은 때는 4번이므로 두 변화량의 차는 12 − 4 = 8(번)입니다."));

  add(160, 5, "전날에 비해 가장 많이 낮아진 날과 낮아진 기온 구하기",
    p("어느 해 9월의 하루 중 최저 기온을 조사하여 나타낸 꺾은선그래프입니다. 전날에 비해 최저 기온이 가장 많이 낮아진 때는 며칠이고, 이때 몇 ℃ 낮아졌는지 차례로 구하세요.") +
    lg({ title: "하루 중 최저 기온", unit: "(℃)", top: 2.0, lo: 0, step: 0.1, ticks: [[2.0, "2.0"], [1.5, "1.5"], [1.0, "1.0"], [0.5, "0.5"], [0, "0"]], corner: ["기온", "날짜"], xl: ["10", "11", "12", "13", "14"], cw: 46, cols: 6, series: [ser([1.3, 0.7, 1.8, 1.0, 1.6])], label: "하루 중 최저 기온 꺾은선그래프" }),
    "13일, 0.8℃",
    p("최저 기온은 10일 1.3℃, 11일 0.7℃, 12일 1.8℃, 13일 1.0℃, 14일 1.6℃입니다.") +
    p("전날보다 낮아진 때는 11일(1.3 → 0.7, 0.6℃)과 13일(1.8 → 1.0, 0.8℃)입니다. 가장 많이 낮아진 때는 13일이고, 0.8℃ 낮아졌습니다."));

  const appleG = pts => lg({ title: "사과 판매량", unit: "(kg)", top: 760, lo: 460, step: 20, ticks: [[700, "700"], [600, "600"], [500, "500"]], brk: true, corner: ["판매량", "연도"], xl: ["2012", "2013", "2014", "2015"], xfs: 11, cw: 50, cols: 5, series: pts, label: "연도별 사과 판매량 꺾은선그래프" });
  add(160, 6, "합과 차를 이용하여 사과 판매량을 구해 꺾은선그래프 완성하기",
    p("어느 과일 가게의 연도별 사과 판매량을 조사하여 나타낸 꺾은선그래프입니다. 2012년부터 2015년까지의 사과 판매량은 모두 2540kg이고, 2014년의 사과 판매량은 2013년의 사과 판매량보다 120kg 더 많습니다. 꺾은선그래프를 완성하세요.") +
    appleG([{ pts: [[1, 540]] }, { pts: [[4, 680]] }]),
    "2013년 600kg, 2014년 720kg으로 완성한 그래프(풀이)",
    p("그래프에서 2012년의 판매량은 540kg, 2015년의 판매량은 680kg입니다.") + p("2013년과 2014년의 판매량의 합은 2540 − 540 − 680 = 1320(kg)입니다.") +
    p("2014년이 2013년보다 120kg 더 많으므로 (2013년) = (1320 − 120) ÷ 2 = 600(kg), (2014년) = 600 + 120 = 720(kg)입니다. 2013년 600kg, 2014년 720kg에 점을 찍고 선분으로 이어 완성합니다."),
    { answerVisual: appleG([{ pts: [[1, 540], [2, 600], [3, 720], [4, 680]] }]) });

  // =====================================================================
  // 161쪽 (인쇄 172쪽)
  // =====================================================================
  const birthG = pts => lg({ title: "신생아 수", unit: "(천 명)", top: 211, lo: 195, step: 1, ticks: [[210, "210"], [205, "205"], [200, "200"], [195, "195"]], brk: true, corner: ["신생아 수", "연도"], xl: ["2011", "2012", "2013", "2014", "2015"], xfs: 11, cw: 46, cols: 6, L: 66, series: pts ? [ser(pts)] : [], label: "신생아 수 꺾은선그래프" });
  add(161, 7, "표를 이용하여 물결선이 있는 꺾은선그래프 그리기",
    p("어느 도시의 신생아 수를 조사하여 나타낸 표입니다. 표를 이용하여 꺾은선그래프를 그려 보세요.") +
    TBL(["연도", "2011", "2012", "2013", "2014", "2015"], [["신생아 수", 204000, 200000, 210000, 195000, 200000]]) + birthG(null),
    "풀이의 그래프",
    p("신생아 수를 천 명 단위로 나타내면 204, 200, 210, 195, 200입니다. 가장 작은 수가 195천 명이므로 세로 눈금은 195부터 나타내고, 그 아래에 물결선을 넣습니다.") +
    p("각 연도의 신생아 수에 해당하는 곳에 점을 찍고 선분으로 이어 그립니다."),
    { answerVisual: birthG([204, 200, 210, 195, 200]) });

  const jumpG = pts => lg({ title: "줄넘기를 넘은 시간", unit: "(분)", top: 51, lo: 0, step: 3, ticks: [[45, "45"], [30, "30"], [15, "15"], [0, "0"]], corner: ["시간", "날짜"], xl: ["20", "21", "22", "23", "24"], cw: 46, cols: 6, series: pts ? [ser(pts)] : [], label: "줄넘기를 넘은 시간 꺾은선그래프" });
  add(161, 8, "전날보다 일정하게 늘어난 시간을 꺾은선그래프로 그리기",
    p("유정이가 줄넘기를 넘은 시간을 조사하였더니 매일 전날에 비해 6분씩 늘어났습니다. 5일 동안 줄넘기를 넘은 시간이 모두 2시간 45분일 때 꺾은선그래프를 그리세요.") + jumpG(null),
    "풀이의 그래프",
    p("2시간 45분은 165분입니다. 매일 6분씩 늘어났으므로 가운데 날(22일)의 시간은 165 ÷ 5 = 33(분)입니다.") +
    p("20일부터 24일까지 차례로 21분, 27분, 33분, 39분, 45분입니다. 이 값에 점을 찍고 선분으로 이어 그립니다."),
    { answerVisual: jumpG([21, 27, 33, 39, 45]) });

  add(161, 9, "세로 눈금 한 칸의 크기 정하기",
    p("새 연필을 사용하면서 줄어든 길이를 9월 1일부터 매주 기록한 표입니다. 표를 보고 꺾은선그래프로 나타낼 때 세로 눈금 한 칸의 크기는 몇 cm로 하는 것이 좋은가요?") +
    pc("연필의 길이") + TBL(["날짜(일)", "1", "8", "15", "22", "29"], [["연필의 길이(cm)", "20", "19.2", "18.5", "17", "16.3"]]),
    "0.1cm",
    p("풀이 기준: 가장 작은 단위의 수를 나타낼 수 있어야 합니다.") + p("연필의 길이는 19.2, 18.5, 16.3처럼 소수 첫째 자리까지 나타나 있으므로 세로 눈금 한 칸을 0.1cm로 하는 것이 좋습니다."));

  add(161, 10, "눈금 칸 수를 이용하여 알 수 없는 눈금의 값 구하기",
    p("다음은 어느 가게에서 팔린 우유의 수를 매일 조사하여 나타낸 꺾은선그래프입니다. 이 가게에서 5일 동안 판매한 우유가 모두 200갑일 때, ㉠, ㉡, ㉢에 들어갈 알맞은 수를 구하세요.") +
    lg({ title: "팔린 우유의 수", unit: "(갑)", top: 72, lo: 0, step: 4, ticks: [[60, "㉢"], [40, "㉡"], [20, "㉠"], [0, "0"]], corner: ["우유 수", "날짜"], xl: ["15", "16", "17", "18", "19"], cw: 46, cols: 6, series: [ser([28, 32, 40, 56, 44])], label: "팔린 우유의 수 꺾은선그래프" }),
    "㉠ 20, ㉡ 40, ㉢ 60",
    p("㉠은 세로 눈금 5칸, ㉡은 10칸, ㉢은 15칸입니다. 15일부터 19일까지의 점의 높이는 각각 7칸, 8칸, 10칸, 14칸, 11칸입니다.") +
    p("5일 동안의 칸 수의 합은 7 + 8 + 10 + 14 + 11 = 50(칸)이고 우유가 모두 200갑이므로 한 칸은 200 ÷ 50 = 4(갑)입니다.") +
    p("따라서 ㉠ = 4 × 5 = 20, ㉡ = 4 × 10 = 40, ㉢ = 4 × 15 = 60입니다."));

  add(161, 11, "판매량이 가장 많은 날과 가장 적은 날의 판매량의 차 구하기",
    p("다음은 어느 가게의 날짜별 사과 판매량을 조사하여 나타낸 꺾은선그래프입니다. 사과 판매량이 가장 많은 날과 가장 적은 날의 판매량의 차는 몇 개인가요?") +
    lg({ title: "사과 판매량", unit: "(개)", top: 240, lo: 0, step: 10, ch: 5.6, ticks: [[200, "200"], [150, "150"], [100, "100"], [50, "50"], [0, "0"]], corner: ["판매량", "날짜"], xl: ["10", "11", "12", "13", "14"], cw: 46, cols: 6, series: [ser([140, 180, 90, 170, 80])], label: "날짜별 사과 판매량 꺾은선그래프" }),
    "100개",
    p("사과 판매량은 10일 140개, 11일 180개, 12일 90개, 13일 170개, 14일 80개입니다.") + p("가장 많은 날은 11일(180개), 가장 적은 날은 14일(80개)이므로 판매량의 차는 180 − 80 = 100(개)입니다."));

  add(161, 12, "전달과 비교한 증감에 따라 점수 구하기",
    p("성태의 월별 팔굽혀펴기 기록을 조사하여 나타낸 꺾은선그래프입니다. 전달보다 횟수가 늘어난 달은 늘어난 2회당 3점을 얻고 그렇지 않은 달은 줄어든 2회당 1점을 잃는다고 합니다. 2월에 5점을 얻었다면 7월의 성태의 점수는 몇 점인가요?") +
    lg({ title: "팔굽혀펴기 기록", unit: "(회)", top: 38, lo: 16, step: 2, ticks: [[30, "30"], [20, "20"]], brk: true, corner: ["횟수", "월"], xl: ["2", "3", "4", "5", "6", "7"], xunit: "(월)", cw: 44, cols: 7, series: [ser([24, 30, 28, 32, 26, 30])], label: "팔굽혀펴기 기록 꺾은선그래프" }),
    "22점",
    p("기록은 2월부터 7월까지 차례로 24회, 30회, 28회, 32회, 26회, 30회입니다.") +
    p("3월 +6회 → +9점, 4월 −2회 → −1점, 5월 +4회 → +6점, 6월 −6회 → −3점, 7월 +4회 → +6점입니다.") +
    p("2월에 5점이었으므로 7월의 점수는 5 + 9 − 1 + 6 − 3 + 6 = 22(점)입니다."));

  // =====================================================================
  // 162쪽 (인쇄 173쪽)
  // =====================================================================
  add(162, 13, "전날과 비교한 기록으로 점수 계산하기",
    p("재석이의 철봉 매달리기 최고 기록을 매일 조사하여 나타낸 꺾은선그래프입니다. 4일부터 전날보다 기록이 좋은 날은 1초당 2점씩 얻고 그렇지 않은 날은 1초당 3점씩 잃는다고 합니다. 점수가 3일에 7점이었다면 8일에는 모두 몇 점이 되겠는가요?") +
    lg({ title: "철봉 매달리기 최고 기록", unit: "(초)", top: 32, lo: 13, step: 1, ticks: [[30, "30"], [25, "25"], [20, "20"], [15, "15"]], brk: true, corner: ["기록", "날짜"], xl: ["3", "4", "5", "6", "7", "8"], xunit: "(일)", cw: 42, cols: 7, series: [ser([18, 24, 26, 25, 30, 26])], label: "철봉 매달리기 최고 기록 꺾은선그래프" }),
    "18점",
    p("기록은 3일부터 8일까지 차례로 18초, 24초, 26초, 25초, 30초, 26초입니다.") +
    p("4일 +6초 → +12점(19점), 5일 +2초 → +4점(23점), 6일 −1초 → −3점(20점), 7일 +5초 → +10점(30점), 8일 −4초 → −12점입니다.") + p("따라서 8일의 점수는 30 − 12 = 18(점)입니다."));

  add(162, 14, "눈금 한 칸의 크기를 바꾸어 다시 그렸을 때의 눈금 크기 구하기",
    p("다음은 어느 학교의 연도별 4학년 학생 수를 조사하여 나타낸 꺾은선그래프입니다. 이 그래프의 세로 눈금 한 칸의 크기를 다르게 하여 다시 그렸더니 학생 수가 가장 많은 해와 가장 적은 해의 세로 눈금의 칸 수의 차가 20칸이었습니다. 다시 그린 그래프는 세로 눈금 한 칸의 크기를 몇 명으로 한 것인가요?") +
    lg({ title: "4학년 학생 수", unit: "(명)", top: 330, lo: 190, step: 10, ticks: [[300, "300"], [250, "250"], [200, "200"]], brk: true, corner: ["학생 수", "연도"], xl: ["2005", "2006", "2007", "2008", "2009", "2010"], xfs: 10.5, xunit: "(년)", cw: 44, cols: 7, series: [ser([270, 240, 210, 230, 310, 260])], label: "연도별 4학년 학생 수 꺾은선그래프" }),
    "5명",
    p("학생 수가 가장 많은 해는 2009년(310명), 가장 적은 해는 2007년(210명)입니다. 두 해의 학생 수의 차는 310 − 210 = 100(명)입니다.") +
    p("이 차가 20칸이 되도록 다시 그렸으므로 세로 눈금 한 칸의 크기는 100 ÷ 20 = 5(명)입니다."));

  add(162, 15, "월별 판매량과 생산량으로 남은 장난감 수 구하기",
    p("어느 회사의 장난감 판매량을 매월 말에 조사하여 나타낸 꺾은선그래프입니다. 5월까지 판매하고 남아 있는 장난감이 없고 6월부터 매달 5750개의 장난감을 생산했습니다. 10월 31일에 판매하고 남아 있는 장난감은 모두 몇 개인가요?") +
    lg({ title: "장난감 판매량", unit: "(개)", top: 6200, lo: 4800, step: 100, ticks: [[6000, "6000"], [5500, "5500"], [5000, "5000"]], brk: true, corner: ["판매량", "월"], xl: ["6", "7", "8", "9", "10"], xunit: "(월)", cw: 46, cols: 6, L: 56, series: [ser([5300, 5500, 6000, 5700, 5900])], label: "장난감 판매량 꺾은선그래프" }),
    "350개",
    p("6월부터 10월까지 판매량은 5300개, 5500개, 6000개, 5700개, 5900개이므로 모두 5300 + 5500 + 6000 + 5700 + 5900 = 28400(개)입니다.") +
    p("6월부터 10월까지 5개월 동안 생산한 장난감은 5750 × 5 = 28750(개)입니다.") + p("따라서 10월 31일에 남아 있는 장난감은 28750 − 28400 = 350(개)입니다."));

  add(162, 16, "꺾은선그래프에서 중간 달의 수출액의 차 구하기",
    p("어느 회사의 수출액을 2개월마다 조사하여 나타낸 꺾은선그래프입니다. 그래프에서 5월과 11월의 수출액의 차는 약 몇 억 원인가요?") +
    lg({ title: "어느 회사의 수출액", unit: "(억 원)", top: 54, lo: 26, step: 2, ticks: [[50, "50"], [40, "40"], [30, "30"]], brk: true, corner: ["수출액", "월"], xl: ["2", "4", "6", "8", "10", "12"], xunit: "(월)", cw: 40, cols: 7, series: [ser([36, 32, 48, 38, 40, 48])], label: "어느 회사의 수출액 꺾은선그래프" }),
    "약 4억 원",
    p("4월은 32억 원, 6월은 48억 원이므로 5월은 두 값의 가운데인 (32 + 48) ÷ 2 = 40(억 원)쯤입니다.") +
    p("10월은 40억 원, 12월은 48억 원이므로 11월은 (40 + 48) ÷ 2 = 44(억 원)쯤입니다.") + p("따라서 5월과 11월의 수출액의 차는 약 44 − 40 = 4(억 원)입니다."));

  add(162, 17, "요일별 판매량의 합으로 판매 금액 구하기",
    p("어느 문구점의 요일별 지우개 판매량을 조사하여 나타낸 꺾은선그래프입니다. 지우개 한 개의 가격이 500원이라면 5일 동안 지우개를 판매한 금액은 모두 얼마인가요?") +
    lg({ title: "지우개 판매량", unit: "(개)", top: 34, lo: 0, step: 2, ticks: [[30, "30"], [20, "20"], [10, "10"], [0, "0"]], corner: ["판매량", "요일"], xl: ["월", "화", "수", "목", "금"], cw: 48, cols: 6, series: [ser([12, 18, 32, 26, 30])], label: "요일별 지우개 판매량 꺾은선그래프" }),
    "59000원",
    p("요일별 판매량은 12개, 18개, 32개, 26개, 30개이므로 5일 동안 12 + 18 + 32 + 26 + 30 = 118(개)를 팔았습니다.") + p("따라서 판매한 금액은 118 × 500 = 59000(원)입니다."));

  add(162, 18, "꺾은선그래프를 보고 표의 빈칸에 수 써넣기",
    p("꺾은선그래프를 보고 표의 빈칸에 알맞은 수를 써넣으세요.") +
    lg({ title: "동수의 앉은키 (매년 5월 조사)", unit: "(cm)", top: 75, lo: 53, step: 1, ticks: [[70, "70"], [65, "65"], [60, "60"], [55, "55"]], brk: true, corner: ["앉은키", "학년"], xl: ["1", "2", "3", "4"], xunit: "(학년)", cw: 54, cols: 5, series: [ser([61, 63, 67, 72])], label: "동수의 앉은키 꺾은선그래프" }) +
    pc("동수의 앉은키 (매년 5월 조사)") + TBL(["학년", "1", "2", "3", "4"], [["앉은키(cm)", "&nbsp;&nbsp;&nbsp;", "&nbsp;&nbsp;&nbsp;", "&nbsp;&nbsp;&nbsp;", "&nbsp;&nbsp;&nbsp;"]]),
    "1학년 61cm, 2학년 63cm, 3학년 67cm, 4학년 72cm",
    p("각 학년의 점의 높이를 세로 눈금에서 읽으면 1학년 61cm, 2학년 63cm, 3학년 67cm, 4학년 72cm입니다."),
    { answerVisual: TBL(["학년", "1", "2", "3", "4"], [["앉은키(cm)", 61, 63, 67, 72]]) });

  // =====================================================================
  // 163쪽 (인쇄 174쪽)
  // =====================================================================
  add(163, 19, "일정하게 변하는 기온으로 오후 1시의 기온 구하기",
    p("어느 도시의 기온을 꺾은선그래프로 나타낸 것의 일부분입니다. 이날 오후 1시까지 기온이 계속 일정하게 올라갔다면 오후 1시의 기온은 몇 ℃인가요?") +
    lg({ top: 23, lo: 13, step: 1, ticks: [[20, "20"], [15, "15"]], brk: true, corner: ["기온", "시각"], xl: ["9", "10", "11"], under: [{ x: 0.35, text: "오전" }], cw: 50, cols: 4, series: [{ pts: [[1, 18], [2, 20], [2.45, 20.9]], noDot: [2.45] }], extra: tearExtra, label: "어느 도시의 기온 꺾은선그래프(일부분)" }),
    "26℃",
    p("오전 9시의 기온은 18℃, 오전 10시의 기온은 20℃이므로 한 시간에 2℃씩 올라갑니다.") +
    p("오후 1시는 오전 9시에서 4시간 뒤이므로 오후 1시의 기온은 18 + 2 × 4 = 26(℃)입니다."));

  add(163, 20, "중간 연도의 졸업생 수 예상하기",
    p("다음은 동훈이네 학교의 연도별 졸업생 수를 조사하여 나타낸 그래프입니다. 2002년도의 졸업생은 약 몇 명이었는지 구하세요. (단, 1997년 졸업생은 623명입니다.)") +
    lg({ title: "졸업생 수", unit: "(명)", top: 635, lo: 613, step: 1, ticks: [[630, "630"], [625, "625"], [620, "620"], [615, "615"]], tickBox: true, xBox: true, brk: true, corner: ["학생 수", "연도"], xl: ["1997", "1999", "2001", "2003", "2005", "2007"], xfs: 10, xunit: "(년)", cw: 42, cols: 7, L: 58, series: [ser([623, 618, 625, 631, 629, 626])], label: "연도별 졸업생 수 그래프" }),
    "약 628명",
    p("2001년의 졸업생은 625명, 2003년의 졸업생은 631명입니다.") + p("2002년은 2001년과 2003년의 가운데이므로 졸업생은 약 (625 + 631) ÷ 2 = 628(명)입니다."));

  add(163, 21, "일정한 빠르기로 만드는 컴퓨터의 수 구하기",
    p("어느 공장에서 기계 한 대가 만드는 컴퓨터의 수를 조사하여 나타낸 꺾은선그래프입니다. 같은 빠르기로 같은 기계 5대가 쉬지 않고 4시간 동안 컴퓨터를 만든다면 모두 몇 대를 만들 수 있겠는가요?") +
    lg({ title: "기계 한 대가 만드는 컴퓨터의 수", unit: "(대)", top: 24, lo: 0, step: 1, ticks: [[20, "20"], [15, "15"], [10, "10"], [5, "5"], [0, "0"]], corner: ["컴퓨터 수", "시간"], xl: ["0", "5", "10", "15", "20", "25"], xpos: [0, 1, 2, 3, 4, 5], xunit: "(분)", cw: 46, L: 66, cols: 6, series: [{ pts: [[0, 0], [1, 3.5], [2, 7], [3, 10.5], [4, 14], [5, 17.5]] }], label: "기계 한 대가 만드는 컴퓨터의 수 꺾은선그래프" }),
    "840대",
    p("그래프에서 기계 한 대는 5분에 3.5대씩 만듭니다. 4시간은 240분이고 240 ÷ 5 = 48이므로 한 대가 4시간 동안 만드는 컴퓨터는 3.5 × 48 = 168(대)입니다.") + p("기계가 5대이므로 모두 168 × 5 = 840(대)를 만들 수 있습니다."));

  add(163, 22, "중간 시점의 몸무게 예상하여 늘어난 몸무게 구하기",
    p("다음은 윤희의 몸무게를 매년 1월에 조사하여 나타낸 꺾은선그래프입니다. 윤희가 10세인 해의 7월의 몸무게는 7세인 해의 1월보다 약 몇 kg 늘었는가요?") +
    lg({ title: "윤희의 몸무게", unit: "(kg)", top: 44, lo: 16, step: 2, ticks: [[40, "40"], [30, "30"], [20, "20"]], brk: true, corner: ["몸무게", "나이"], xl: ["7", "8", "9", "10", "11"], cw: 46, cols: 6, series: [ser([22, 26, 28, 36, 40])], label: "윤희의 몸무게 꺾은선그래프" }),
    "약 16kg",
    p("7세인 해의 1월의 몸무게는 22kg입니다.") + p("10세인 해의 1월은 36kg, 11세인 해의 1월은 40kg이므로 10세인 해의 7월은 두 값의 가운데인 (36 + 40) ÷ 2 = 38(kg)쯤입니다.") + p("따라서 약 38 − 22 = 16(kg) 늘었습니다."));

  add(163, 23, "변화가 가장 큰 때의 기온 차와 중간 달의 기온 구하기",
    p("어느 도시의 기온을 조사하여 꺾은선그래프로 나타낸 것입니다. 기온의 변화가 가장 큰 때의 기온 차를 구하고 3월 중순의 기온은 약 몇 ℃인지 구하세요.") +
    lg({ title: "도시의 기온(매월 1일 조사)", unit: "(℃)", top: 27, lo: 0, step: 1, ch: 6.2, ticks: [[25, "25"], [20, "20"], [15, "15"], [10, "10"], [5, "5"], [0, "0"]], corner: ["기온", "월"], xl: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], xfs: 10.5, cw: 27, cols: 13, series: [ser([1, 3, 8, 12, 16, 18, 20, 24, 21, 16, 10, 2])], label: "도시의 기온 꺾은선그래프" }),
    "8℃, 약 10℃",
    p("기온은 1월부터 12월까지 차례로 1℃, 3℃, 8℃, 12℃, 16℃, 18℃, 20℃, 24℃, 21℃, 16℃, 10℃, 2℃입니다.") +
    p("변화가 가장 큰 때는 11월(10℃)과 12월(2℃) 사이이고, 기온 차는 10 − 2 = 8(℃)입니다.") +
    p("3월은 8℃, 4월은 12℃이므로 3월 중순의 기온은 두 값의 가운데인 약 (8 + 12) ÷ 2 = 10(℃)입니다."));

  add(163, 24, "중간 시점의 아기의 몸무게 예상하기",
    p("다음은 어느 아기의 몸무게를 조사하여 꺾은선그래프로 나타낸 것입니다. 7월 중순의 몸무게는 약 몇 kg인가요?") +
    lg({ title: "아기의 몸무게(매월 1일 조사)", unit: "(kg)", top: 5.1, lo: 2.8, step: 0.1, ticks: [[5.0, "5.0"], [4.5, "4.5"], [4.0, "4.0"], [3.5, "3.5"], [3.0, "3.0"]], brk: true, corner: ["몸무게", "월"], xl: ["5", "6", "7", "8"], cw: 54, cols: 5, series: [ser([3.3, 3.6, 4.3, 4.7])], label: "아기의 몸무게 꺾은선그래프" }),
    "약 4.5kg",
    p("7월 1일의 몸무게는 4.3kg, 8월 1일의 몸무게는 4.7kg입니다.") + p("7월 중순은 두 값의 가운데이므로 몸무게는 약 (4.3 + 4.7) ÷ 2 = 4.5(kg)입니다."));

  // =====================================================================
  // 164쪽 (인쇄 175쪽)
  // =====================================================================
  add(164, 25, "일정한 빠르기로 달린 거리 구하기",
    p("다음은 현정이가 자전거를 타고 일정한 빠르기로 달린 거리를 나타낸 꺾은선그래프입니다. 현정이가 2분 동안 달린 거리는 몇 m인가요?") +
    lg({ title: "달린 거리", unit: "(m)", top: 340, lo: 0, step: 20, ticks: [[300, "300"], [200, "200"], [100, "100"], [0, "0"]], corner: ["거리", "시간"], xl: ["0", "10", "20", "30", "40", "50"], xpos: [0, 1, 2, 3, 4, 5], xunit: "(초)", cw: 44, cols: 6, series: [{ pts: [[0, 0], [1, 60], [2, 120], [3, 180], [4, 240], [5, 300]], noDot: [0] }], label: "달린 거리 꺾은선그래프" }),
    "720m",
    p("그래프에서 현정이는 10초에 60m씩 달립니다. 2분은 120초이고 120 ÷ 10 = 12이므로 2분 동안 달린 거리는 60 × 12 = 720(m)입니다."));

  add(164, 26, "변화가 가장 작은 때의 차와 중간 달의 판매량 구하기",
    p("어느 과일 가게의 사과 판매량을 조사하여 꺾은선그래프로 나타낸 것입니다. 판매량의 변화가 가장 작은 때의 차를 구하고 4월 중순의 사과 판매량은 약 몇 개인지 구하세요.") +
    lg({ title: "사과 판매량(매월 1일 조사)", unit: "(개)", top: 243, lo: 223, step: 1, ticks: [[240, "240"], [235, "235"], [230, "230"], [225, "225"]], brk: true, corner: ["판매량", "월"], xl: ["3", "4", "5", "6", "7", "8", "9"], cw: 38, cols: 8, series: [ser([231, 226, 238, 237, 231, 233, 235])], label: "사과 판매량 꺾은선그래프" }),
    "1개, 약 232개",
    p("판매량은 3월부터 9월까지 차례로 231개, 226개, 238개, 237개, 231개, 233개, 235개입니다.") +
    p("변화량은 5개, 12개, 1개, 6개, 2개, 2개이므로 변화가 가장 작은 때의 차는 1개(5월과 6월 사이)입니다.") +
    p("4월은 226개, 5월은 238개이므로 4월 중순의 판매량은 약 (226 + 238) ÷ 2 = 232(개)입니다."));

  add(164, 27, "중간 시점의 몸무게 예상하기",
    p("진규의 몸무게를 매년 조사하여 꺾은선그래프로 나타낸 것입니다. 2학년 11월에는 진규의 몸무게가 몇 kg쯤 되는지 구하세요.") +
    lg({ title: "진규의 몸무게 (매년 5월 조사)", unit: "(kg)", top: 35, lo: 0, step: 1, ch: 5.6, ticks: [[30, "30"], [25, "25"], [20, "20"], [15, "15"], [10, "10"], [5, "5"], [0, "0"]], corner: ["몸무게", "학년"], xl: ["1", "2", "3", "4"], xunit: "(학년)", cw: 54, cols: 5, dots: false, series: [ser([23, 26, 30, 32])], label: "진규의 몸무게 꺾은선그래프" }),
    "약 28kg",
    p("몸무게는 1학년 5월 23kg, 2학년 5월 26kg, 3학년 5월 30kg입니다.") + p("2학년 11월은 2학년 5월과 3학년 5월의 가운데이므로 몸무게는 약 (26 + 30) ÷ 2 = 28(kg)입니다."));

  add(164, 28, "변화가 가장 큰 때의 차와 중간 시점의 몸무게 구하기",
    p("다음은 대한이의 몸무게를 조사하여 나타낸 꺾은선그래프입니다. 몸무게의 변화가 가장 큰 때의 차를 구하고 2005년 7월의 몸무게는 약 몇 kg인지 구하세요.") +
    lg({ title: "대한이의 몸무게(매년 1월 조사)", unit: "(kg)", top: 40, lo: 18, step: 1, ticks: [[35, "35"], [30, "30"], [25, "25"], [20, "20"]], brk: true, corner: ["몸무게", "연도"], xl: ["2004", "2006", "2008", "2010"], xpos: [1, 3, 5, 7], under: [{ x: 2, text: "2005" }, { x: 4, text: "2007" }, { x: 6, text: "2009" }], labelRowH: 40, xfs: 10.5, xunit: "(년)", cw: 38, cols: 8, series: [ser([21, 23, 25, 28, 31, 35, 38])],
      extra: c => [2, 4, 6].map(k => { const x = c.X0 + k * c.cw; return LN(x, c.yBase + 22, x, c.yBase + 5, 1.1) + `<polygon points="${x},${c.yBase + 3} ${x - 3},${c.yBase + 9} ${x + 3},${c.yBase + 9}" fill="${INK}" stroke="none"/>`; }).join(""), label: "대한이의 몸무게 꺾은선그래프" }),
    "4kg, 약 24kg",
    p("몸무게는 2004년부터 2010년까지 차례로 21kg, 23kg, 25kg, 28kg, 31kg, 35kg, 38kg입니다.") +
    p("변화량은 2kg, 2kg, 3kg, 3kg, 4kg, 3kg이므로 변화가 가장 큰 때의 차는 4kg(2008년과 2009년 사이)입니다.") +
    p("2005년 7월은 2005년 1월(23kg)과 2006년 1월(25kg)의 가운데이므로 몸무게는 약 (23 + 25) ÷ 2 = 24(kg)입니다."));

  add(164, 29, "체온이 37.7℃일 때의 시각 구하기",
    p("다음은 동우의 체온을 매 시각마다 조사하여 나타낸 꺾은선그래프입니다. 동우의 체온이 37.7℃일 때는 오전 몇 시 몇 분쯤인가요?") +
    lg({ title: "동우의 체온", unit: "(℃)", top: 38.6, lo: 36.8, step: 0.1, ticks: [[38, "38"], [37, "37"]], brk: true, corner: ["체온", "시각"], xl: ["7", "8", "9", "10", "11"], under: [{ x: 0.4, text: "오전" }], xunit: "(시)", cw: 50, cols: 6, series: [ser([37.0, 37.6, 37.8, 38.1, 38.0])], label: "동우의 체온 꺾은선그래프" }),
    "오전 8시 30분",
    p("8시의 체온은 37.6℃, 9시의 체온은 37.8℃입니다.") + p("37.7℃는 두 값의 가운데이므로 8시와 9시의 한가운데인 오전 8시 30분쯤입니다."));

  add(164, 30, "중간 시점의 키 예상하기",
    p("다음은 준영이의 키를 매 학년 3월 조사하여 꺾은선그래프로 나타낸 것입니다. 4학년 9월의 키는 약 몇 cm인가요?") +
    lg({ title: "준영이의 키", unit: "(cm)", top: 140, lo: 118, step: 1, ticks: [[135, "135"], [130, "130"], [125, "125"], [120, "120"]], brk: true, corner: ["키", "학년"], xl: ["1", "2", "3", "4", "5", "6"], xunit: "(학년)", cw: 40, cols: 7, series: [ser([124, 127, 131, 133, 137, 138])], label: "준영이의 키 꺾은선그래프" }),
    "약 135cm",
    p("4학년 3월의 키는 133cm, 5학년 3월의 키는 137cm입니다.") + p("4학년 9월은 두 시기의 가운데이므로 키는 약 (133 + 137) ÷ 2 = 135(cm)입니다."));

  // =====================================================================
  // 165쪽 (인쇄 176쪽)
  // =====================================================================
  const ys = [128.0, 128.6, 129.0, 129.2, 129.8, 130.0, 131.1, 131.3, 131.8], dm = [129.2, 129.4, 129.6, 129.8, 130.0, 130.4, 130.7, 130.9, 131.5];
  add(165, 31, "두 꺾은선그래프를 비교하여 키가 커지기 시작한 때와 키의 차 구하기",
    p("영수와 동민이의 키를 매월 1일에 조사하여 나타낸 꺾은선그래프입니다. 다음 각 물음에 답하세요.") +
    p("(1) 영수의 키가 동민이의 키보다 더 커지기 시작한 때는 몇 월 며칠인가요?<br>(2) 두 사람의 키의 차가 가장 큰 때는 몇 월이고 몇 cm 차이가 나는가요?<br>(3) 8개월 동안 영수의 키와 동민이의 키는 각각 몇 cm씩 자랐는가요?") +
    lg({ title: "영수와 동민이의 키", unit: "(cm)", top: 132.4, lo: 127.8, step: 0.2, ticks: [[132, "132"], [131, "131"], [130, "130"], [129, "129"], [128, "128"]], brk: true, corner: ["키", "월"], xl: ["4", "5", "6", "7", "8", "9", "10", "11", "12"], xunit: "(월)", cw: 32, cols: 10, legend: [{ text: "영수" }, { text: "동민" }],
      series: [ser(ys, { onlyDots: [9] }), ser(dm, { onlyDots: [9] })], tags: [{ x: 9, v: 131.8, text: "영수", dx: 8, dy: -2 }, { x: 9, v: 131.5, text: "동민", dx: 8, dy: 10 }], label: "영수와 동민이의 키 꺾은선그래프" }),
    "(1) 9월 16일 (2) 4월, 1.2cm (3) 영수 3.8cm, 동민 2.3cm",
    p("(1) 9월에는 영수 130.0cm, 동민 130.4cm이고 10월에는 영수 131.1cm, 동민 130.7cm이므로 두 선이 만나는 때는 9월과 10월의 한가운데입니다. 9월 1일에서 10월 1일까지의 한가운데는 9월 16일입니다.") +
    p("(2) 두 선의 높이의 차는 4월이 129.2 − 128.0 = 1.2(cm)로 가장 큽니다.") +
    p("(3) 영수는 131.8 − 128.0 = 3.8(cm), 동민이는 131.5 − 129.2 = 2.3(cm) 자랐습니다."));

  const popA = lg({ title: "㉮와 ㉯ 마을의 인구수", top: 4400, lo: 0, step: 200, ticks: [[4000, "4000"], [3000, "3000"], [2000, "2000"], [1000, "1000"], [0, "0"]], corner: ["인구수", "연도"], xl: ["2011", "2012", "2013", "2014", "2015"], xfs: 10, cw: 44, cols: 6, L: 54, legend: [{ text: "㉮ 마을" }, { text: "㉯ 마을" }],
    series: [ser([3400, 3000, 3600, 4000, 2800]), ser([1600, 2200, 1800, 3000, 3600])], tags: [{ x: 1, v: 3400, text: "㉮", dx: -20, dy: 4 }, { x: 1, v: 1600, text: "㉯", dx: -20, dy: 4 }], label: "㉮와 ㉯ 마을의 인구수 꺾은선그래프" });
  const popB = lg({ title: "㉰와 ㉱ 마을의 인구수", top: 5400, lo: 0, step: 300, ticks: [[4500, "4500"], [3000, "3000"], [1500, "1500"], [0, "0"]], corner: ["인구수", "연도"], xl: ["2011", "2012", "2013", "2014", "2015"], xfs: 10, cw: 44, cols: 6, L: 54, legend: [{ text: "㉰ 마을" }, { text: "㉱ 마을" }],
    series: [ser([3900, 3000, 3900, 3300, 3600]), ser([2100, 2800, 3300, 4800, 2800])], tags: [{ x: 5, v: 3600, text: "㉰", dx: 8, dy: 4 }, { x: 5, v: 2800, text: "㉱", dx: 8, dy: 12 }], label: "㉰와 ㉱ 마을의 인구수 꺾은선그래프" });
  add(165, 32, "네 마을 중 인구 수의 최댓값과 최솟값의 차가 가장 큰 마을 찾기",
    p("㉮, ㉯, ㉰, ㉱ 네 마을의 연도별 인구 수를 조사하여 나타낸 꺾은선그래프입니다. 조사한 기간 동안 인구 수가 가장 많았던 해와 가장 적었던 해의 인구 수의 차가 가장 큰 마을은 어느 마을인가요?") + ROWFIG(popA, popB),
    "㉱ 마을",
    p("㉮ 마을은 4000 − 2800 = 1200(명), ㉯ 마을은 3600 − 1600 = 2000(명), ㉰ 마을은 3900 − 3000 = 900(명), ㉱ 마을은 4800 − 2100 = 2700(명)입니다.") + p("따라서 차가 가장 큰 마을은 ㉱ 마을입니다."));

  add(165, 33, "두 공장의 월별 생산량을 비교하여 더 많이 생산한 양 구하기",
    p("두 공장의 선풍기 생산량을 조사하여 나타낸 꺾은선그래프입니다. 6개월 동안 어느 공장에서 선풍기를 몇 만 대 더 많이 생산하였는가요?") +
    lg({ title: "선풍기 생산량", unit: "(만 대)", top: 240, lo: 0, step: 10, ticks: [[200, "200"], [150, "150"], [100, "100"], [50, "50"], [0, "0"]], corner: ["생산량", "월"], xl: ["4", "5", "6", "7", "8", "9"], xunit: "(월)", labelRowH: 40, cw: 44, cols: 7,
      legendInRow: legRow([{ text: "(가) 공장", w: 1.8 }, { text: "(나) 공장", dash: "4 3", w: 1.4 }]),
      series: [ser([30, 50, 80, 150, 200, 60], { w: 1.8 }), ser([40, 60, 110, 170, 210, 110], { w: 1.4, dash: "4 3" })], tags: [{ x: 6, v: 110, text: "나", dx: 10, dy: 4 }, { x: 6, v: 60, text: "가", dx: 10, dy: 4 }], label: "선풍기 생산량 꺾은선그래프" }),
    "(나) 공장, 130만 대",
    p("(가) 공장의 생산량은 4월부터 9월까지 30, 50, 80, 150, 200, 60(만 대)이므로 모두 570만 대입니다.") +
    p("(나) 공장의 생산량은 40, 60, 110, 170, 210, 110(만 대)이므로 모두 700만 대입니다.") + p("따라서 (나) 공장에서 700 − 570 = 130(만 대) 더 많이 생산하였습니다."));

  add(165, 34, "두 가게의 중간 달의 판매량의 차로 수익금의 차 구하기",
    p("두 가게의 과자 판매량을 2개월마다 조사하여 나타낸 꺾은선그래프입니다. 과자 한 개가 800원일 때 11월의 두 가게의 과자 판매 수익금의 차는 몇 원쯤 되는가요?") +
    lg({ title: "과자 판매량", unit: "(개)", top: 1900, lo: 0, step: 100, ticks: [[1500, "1500"], [1000, "1000"], [500, "500"], [0, "0"]], corner: ["판매량", "월"], xl: ["4", "6", "8", "10", "12"], xunit: "(월)", labelRowH: 40, cw: 46, cols: 6, L: 56,
      legendInRow: legRow([{ text: "(가) 가게", w: 1.8 }, { text: "(나) 가게", dash: "4 3", w: 1.4 }]),
      series: [ser([500, 600, 1200, 1500, 1700], { w: 1.8 }), ser([1600, 1400, 1200, 1100, 700], { w: 1.4, dash: "4 3" })], tags: [{ x: 5, v: 1700, text: "가", dx: 10, dy: 4 }, { x: 5, v: 700, text: "나", dx: 10, dy: 4 }], label: "과자 판매량 꺾은선그래프" }),
    "560000원",
    p("11월은 10월과 12월의 가운데입니다. (가) 가게는 (1500 + 1700) ÷ 2 = 1600(개), (나) 가게는 (1100 + 700) ÷ 2 = 900(개)쯤 팔았습니다.") +
    p("두 가게의 판매량의 차는 1600 − 900 = 700(개)이므로 수익금의 차는 700 × 800 = 560000(원)쯤입니다."));

  add(165, 35, "두 번째로 같아진 때 찾기",
    p("다영이와 가민이의 몸무게를 월별로 조사하여 나타낸 꺾은선그래프입니다. 두 사람의 몸무게가 두 번째로 같아진 것은 몇 월과 몇 월 사이인가요?") +
    lg({ title: "몸무게", unit: "(kg)", top: 39.3, lo: 37.8, step: 0.1, ticks: [[39.0, "39.0"], [38.5, "38.5"], [38.0, "38.0"]], brk: true, corner: ["몸무게", "월"], xl: ["5", "6", "7", "8", "9"], cw: 48, cols: 6, legend: [{ text: "다영" }, { text: "가민" }],
      series: [ser([39.0, 38.6, 38.3, 38.9, 38.8]), ser([38.1, 38.6, 39.1, 38.6, 38.4])], tags: [{ x: 5, v: 38.8, text: "다영", dx: 8, dy: 2 }, { x: 5, v: 38.4, text: "가민", dx: 8, dy: 6 }], label: "다영이와 가민이의 몸무게 꺾은선그래프" }),
    "7월과 8월 사이",
    p("두 선이 만나는 때를 찾습니다. 6월에 처음 만나고, 7월에는 다영이가 38.3kg, 가민이가 39.1kg으로 가민이가 더 무겁다가 8월에는 다영이가 38.9kg, 가민이가 38.6kg으로 다영이가 더 무겁습니다.") + p("따라서 두 번째로 같아진 때는 7월과 8월 사이입니다."));

  add(165, 36, "기온과 수온의 차가 가장 큰 때 구하기",
    p("소영이네 마을의 기온과 수온을 2개월마다 조사하여 나타낸 꺾은선그래프입니다. 기온과 수온의 차가 가장 큰 때는 몇 월이고 이때의 차는 몇 도인가요?") +
    lg({ title: "기온과 수온", unit: "(℃)", top: 23, lo: 0, step: 1, ch: 7.4, ticks: [[20, "20"], [15, "15"], [10, "10"], [5, "5"], [0, "0"]], corner: ["온도", "월"], xl: ["2", "4", "6", "8", "10", "12"], xunit: "(월)", labelRowH: 40, cw: 42, cols: 7,
      legendInRow: legRow([{ text: "기온", w: 1.8 }, { text: "수온", dash: "4 3", w: 1.4 }]),
      series: [ser([4, 7, 11, 21, 16, 7], { w: 1.8 }), ser([7, 9, 10, 14, 16, 12], { w: 1.4, dash: "4 3" })], tags: [{ x: 6, v: 12, text: "수온", dx: 8, dy: -2 }, { x: 6, v: 7, text: "기온", dx: 8, dy: 4 }], label: "기온과 수온 꺾은선그래프" }),
    "8월, 7℃",
    p("기온과 수온의 차는 2월 3℃, 4월 2℃, 6월 1℃, 8월 21 − 14 = 7(℃), 10월 0℃, 12월 12 − 7 = 5(℃)입니다.") + p("따라서 차가 가장 큰 때는 8월이고, 이때의 차는 7℃입니다."));

  // =====================================================================
  // 166쪽 (인쇄 177쪽)
  // =====================================================================
  add(166, 37, "한 사람의 기록의 변화가 가장 큰 때 다른 사람의 기록의 변화 구하기",
    p("하진이와 원태의 멀리뛰기 기록을 조사하여 나타낸 꺾은선그래프입니다. 원태의 기록의 변화가 가장 큰 때는 몇 월과 몇 월 사이이고 그때 하진이의 기록은 몇 cm 줄었는가요?") +
    lg({ title: "하진이와 원태의 멀리뛰기 기록", unit: "(cm)", top: 144, lo: 96, step: 2, ticks: [[140, "140"], [130, "130"], [120, "120"], [110, "110"], [100, "100"]], brk: true, corner: ["기록", "월"], xl: ["5", "6", "7", "8", "9", "10"], xunit: "(월)", cw: 40, cols: 7, L: 54, legend: [{ text: "하진", w: 1.2, dash: "4 2" }, { text: "원태", w: 1.8 }],
      series: [ser([117, 123, 135, 127, 135, 139], { w: 1.2, dash: "4 2" }), ser([109, 117, 119, 133, 137, 142], { w: 1.8 })], tags: [{ x: 1, v: 117, text: "하진", dx: -28, dy: -4, fs: 9.5 }, { x: 1, v: 109, text: "원태", dx: -28, dy: 12, fs: 9.5 }], label: "하진이와 원태의 멀리뛰기 기록 꺾은선그래프" }),
    "7월과 8월 사이, 8cm",
    p("원태의 기록은 5월부터 10월까지 차례로 109cm, 117cm, 119cm, 133cm, 137cm, 142cm이므로 변화량은 8cm, 2cm, 14cm, 4cm, 5cm입니다. 변화가 가장 큰 때는 7월과 8월 사이입니다.") +
    p("이때 하진이의 기록은 7월 135cm에서 8월 127cm로 135 − 127 = 8(cm) 줄었습니다."));

  add(166, 38, "두 사람의 몸무게의 차가 0.3kg일 때의 몸무게의 합 구하기",
    p("다음은 준성이와 예은이의 몸무게를 2개월마다 조사하여 나타낸 꺾은선그래프입니다. 준성이가 예은이보다 0.3kg 더 무거운 때의 두 사람의 몸무게의 합은 몇 kg인가요?") +
    lg({ title: "준성이와 예은이의 몸무게", unit: "(kg)", top: 36.3, lo: 34.8, step: 0.1, ticks: [[36.0, "36.0"], [35.5, "35.5"], [35.0, "35.0"]], brk: true, corner: ["몸무게", "월"], xl: ["1", "3", "5", "7", "9"], cw: 48, cols: 6, legend: [{ text: "준성" }, { text: "예은" }],
      series: [ser([35.1, 35.4, 35.5, 36.0, 36.1]), ser([35.0, 35.2, 35.5, 35.7, 35.9])], tags: [{ x: 5, v: 36.1, text: "준성", dx: 8, dy: 0, fs: 9.5 }, { x: 5, v: 35.9, text: "예은", dx: 8, dy: 6, fs: 9.5 }], label: "준성이와 예은이의 몸무게 꺾은선그래프" }),
    "71.7kg",
    p("두 사람의 몸무게의 차는 1월 0.1kg, 3월 0.2kg, 5월 0kg, 7월 0.3kg, 9월 0.2kg입니다. 준성이가 0.3kg 더 무거운 때는 7월입니다.") + p("7월의 몸무게는 준성이 36.0kg, 예은이 35.7kg이므로 합은 36.0 + 35.7 = 71.7(kg)입니다."));

  add(166, 39, "중간 달의 판매량으로 수익금의 차 구하기",
    p("다음은 어느 가게의 아이스크림과 초콜릿 판매량을 2개월마다 조사하여 나타낸 꺾은선그래프입니다. 아이스크림은 한 개에 700원, 초콜릿은 한 개에 600원입니다. 9월의 아이스크림 판매 수익금과 초콜릿 판매 수익금의 차는 몇 원쯤 되는가요?") +
    lg({ title: "아이스크림과 초콜릿 판매량", unit: "(개)", top: 360, lo: 190, step: 10, ticks: [[350, "350"], [300, "300"], [250, "250"], [200, "200"]], brk: true, corner: ["판매량", "월"], xl: ["6", "8", "10", "12"], xunit: "(월)", labelRowH: 40, cw: 50, cols: 5,
      legendInRow: legRow([{ text: "아이스크림", w: 1.8 }, { text: "초콜릿", dash: "4 3", w: 1.4 }]),
      series: [ser([310, 330, 310, 230], { w: 1.8 }), ser([230, 250, 210, 310], { w: 1.4, dash: "4 3" })], tags: [{ x: 4, v: 310, text: "초콜릿", dx: 8, dy: -2, fs: 9.5 }, { x: 4, v: 230, text: "아이스크림", dx: 8, dy: 4, fs: 9.5 }], label: "아이스크림과 초콜릿 판매량 꺾은선그래프" }),
    "86000원",
    p("9월은 8월과 10월의 가운데입니다. 아이스크림은 (330 + 310) ÷ 2 = 320(개), 초콜릿은 (250 + 210) ÷ 2 = 230(개)쯤 팔았습니다.") +
    p("수익금은 아이스크림 320 × 700 = 224000(원), 초콜릿 230 × 600 = 138000(원)이므로 차는 224000 − 138000 = 86000(원)쯤입니다."));

  add(166, 40, "한 사람이 가장 많이 큰 달에 다른 사람이 자란 키 구하기",
    p("다음은 주연이와 창민이의 키를 매월 말일에 조사하여 나타낸 꺾은선그래프입니다. 주연이의 키가 전달에 비해 가장 많이 큰 달에 창민이의 키는 전달보다 몇 cm 자랐는가요?") +
    lg({ title: "주연이와 창민이의 키", unit: "(cm)", top: 135.3, lo: 133.8, step: 0.1, ticks: [[135.0, "135.0"], [134.5, "134.5"], [134.0, "134.0"]], brk: true, corner: ["키", "월"], xl: ["1", "2", "3", "4", "5"], cw: 46, cols: 6, L: 54, legend: [{ text: "주연" }, { text: "창민" }],
      series: [ser([134.2, 134.4, 134.8, 134.9, 135.1]), ser([134.0, 134.1, 134.3, 135.1, 135.2])], tags: [{ x: 1, v: 134.2, text: "주연", dx: -28, dy: -2, fs: 9 }, { x: 1, v: 134.0, text: "창민", dx: -28, dy: 9, fs: 9 }], label: "주연이와 창민이의 키 꺾은선그래프" }),
    "0.2cm",
    p("주연이의 키는 1월부터 5월까지 차례로 134.2cm, 134.4cm, 134.8cm, 134.9cm, 135.1cm이므로 전달보다 늘어난 키는 0.2cm, 0.4cm, 0.1cm, 0.2cm입니다. 가장 많이 큰 달은 3월입니다.") +
    p("창민이의 키는 2월 134.1cm에서 3월 134.3cm가 되었으므로 3월에 134.3 − 134.1 = 0.2(cm) 자랐습니다."));

  add(166, 41, "강당 밖이 안보다 더 높은 때 중 온도의 차가 가장 큰 때의 차 구하기",
    p("다음은 강당 안과 밖의 온도를 2시간마다 재어 나타낸 꺾은선그래프입니다. 강당 밖의 온도가 강당 안의 온도보다 더 높은 때 중에서 온도의 차가 가장 큰 때의 두 온도의 차는 몇 ℃인가요?") +
    lg({ title: "강당 안과 밖의 온도", unit: "(℃)", top: 28, lo: 13, step: 1, ticks: [[25, "25"], [20, "20"], [15, "15"]], brk: true, corner: ["온도", "시각"], xl: ["8", "10", "12", "2", "4", "6"], under: [{ x: 0.4, text: "오전" }, { x: 3.6, text: "오후" }], cw: 42, cols: 7, legend: [{ text: "강당 안" }, { text: "강당 밖" }],
      series: [ser([19, 20, 22, 23, 21, 20]), ser([15, 18, 22, 26, 23, 21])], tags: [{ x: 6, v: 21, text: "강당밖", dx: 8, dy: -2, fs: 9 }, { x: 6, v: 20, text: "강당안", dx: 8, dy: 9, fs: 9 }], label: "강당 안과 밖의 온도 꺾은선그래프" }),
    "3℃",
    p("강당 안의 온도는 8시부터 6시까지 차례로 19℃, 20℃, 22℃, 23℃, 21℃, 20℃이고, 강당 밖의 온도는 15℃, 18℃, 22℃, 26℃, 23℃, 21℃입니다.") +
    p("밖이 안보다 높은 때는 오후 2시(26 − 23 = 3℃), 오후 4시(23 − 21 = 2℃), 오후 6시(21 − 20 = 1℃)입니다. 이 중 차가 가장 큰 때의 차는 3℃입니다."));

  add(166, 42, "두 사람이 5개월 동안 저금한 금액의 차 구하기",
    p("다음은 경주와 수환이가 매월 저금한 금액을 조사하여 나타낸 꺾은선그래프입니다. 5개월 동안 두 사람이 저금한 금액의 차를 구하세요.") +
    lg({ title: "저금한 금액", unit: "(원)", top: 4600, lo: 0, step: 200, ticks: [[4000, "4000"], [3000, "3000"], [2000, "2000"], [1000, "1000"], [0, "0"]], corner: ["금액", "월"], xl: ["5", "6", "7", "8", "9"], xunit: "(월)", cw: 46, cols: 6, L: 56, legend: [{ text: "경주" }, { text: "수환" }],
      series: [ser([2200, 3400, 3600, 4200, 4200]), ser([1800, 2600, 3000, 1800, 3600])], tags: [{ x: 5, v: 4200, text: "경주", dx: 8, dy: 4 }, { x: 5, v: 3600, text: "수환", dx: 8, dy: 4 }], label: "경주와 수환이가 저금한 금액 꺾은선그래프" }),
    "4800원",
    p("경주가 5개월 동안 저금한 금액은 2200 + 3400 + 3600 + 4200 + 4200 = 17600(원)입니다.") + p("수환이가 저금한 금액은 1800 + 2600 + 3000 + 1800 + 3600 = 12800(원)입니다.") + p("따라서 두 사람이 저금한 금액의 차는 17600 − 12800 = 4800(원)입니다."));

  // =====================================================================
  // 167쪽 (인쇄 178쪽) 꺾은선그래프의 활용
  // =====================================================================
  add(167, 43, "물의 양의 변화를 나타낸 그래프로 수도꼭지 하나로 물을 쓰는 시간 구하기",
    p("가, 나 두 개의 수도꼭지가 연결되어 있는 물통이 있습니다. 가 수도꼭지만 사용하다가 4분 후에 가, 나 두 개의 수도꼭지로 물을 사용했습니다. 나 수도꼭지만 열어 물 30L를 사용하는 데 몇 분이 걸리겠는가요?") + fig43(),
    "10분",
    p("가 수도꼭지만 4분 동안 30 − 18 = 12(L)를 썼으므로 가 수도꼭지는 1분에 3L씩 나옵니다.") + p("두 수도꼭지를 함께 쓴 4분부터 7분까지 3분 동안 18L를 썼으므로 1분에 6L씩 나오고, 나 수도꼭지는 1분에 6 − 3 = 3(L)씩 나옵니다.") + p("따라서 나 수도꼭지만으로 30L를 쓰는 데는 30 ÷ 3 = 10(분)이 걸립니다."));

  add(167, 44, "시간에 따른 올라간 층의 그래프로 기다려야 하는 시간 구하기",
    p("우진이와 찬호가 계단을 올라갈 때, 시간에 따른 위치를 그래프로 나타내었습니다. 1층에서 동시에 출발하여 5층에서 만나려면 누가 몇 초 동안 기다려야 하는가요?") + fig44(),
    "우진, 40초",
    p("우진이는 60초에 3층(1층에서 4층)을 올라가므로 한 층에 20초가 걸려 5층까지 올라가는 데 20 × 4 = 80(초)가 걸립니다.") +
    p("찬호는 60초에 2층(1층에서 3층)을 올라가므로 한 층에 30초가 걸려 5층까지 올라가는 데 30 × 4 = 120(초)가 걸립니다.") + p("우진이가 먼저 도착하므로 우진이가 120 − 80 = 40(초) 동안 기다려야 합니다."));

  add(167, 45, "두 주유기를 동시에 사용할 때 기름을 받는 데 걸리는 시간 구하기",
    p("가 주유기만 사용하여 30초 동안 기름을 받다가 가 주유기는 잠그고 나 주유기만 사용하여 3분 30초까지 기름을 받은 것을 나타낸 그래프입니다. 기름을 75L 받으려고 할 때, 가와 나 주유기를 동시에 사용한다면 몇 초가 걸리겠는가요?") + fig45(),
    "90초",
    p("가 주유기는 30초에 15L를 받으므로 1초에 0.5L씩 나옵니다.") + p("나 주유기는 30초부터 210초까지 180초 동안 75 − 15 = 60(L)를 받으므로 1초에 60 ÷ 180 = " + f(1, 3) + "(L)씩 나옵니다.") +
    p("두 주유기를 동시에 사용하면 1초에 0.5 + " + f(1, 3) + " = " + f(5, 6) + "(L)씩 받으므로 75L를 받는 데 75 ÷ " + f(5, 6) + " = 90(초)가 걸립니다."));

  add(167, 46, "승용차와 오토바이의 도착 시각의 차 구하기",
    p("승용차와 오토바이가 달린 거리를 그래프로 나타내었습니다. 승용차와 오토바이가 동시에 출발하여 각각 일정한 빠르기로 쉬지 않고 180km 떨어져 있는 곳에 간다면 승용차는 오토바이보다 몇 시간 몇 분 더 빨리 도착하겠는가요?") + fig46(),
    "1시간 30분",
    p("승용차는 60분에 120km를 가므로 180km를 가는 데 60 × 180 ÷ 120 = 90(분)이 걸립니다.") + p("오토바이는 60분에 60km를 가므로 180km를 가는 데 60 × 180 ÷ 60 = 180(분)이 걸립니다.") + p("따라서 승용차가 180 − 90 = 90(분), 즉 1시간 30분 더 빨리 도착합니다."));

  add(167, 47, "물이 새는 것을 막은 뒤 수조에 물이 가득 찰 때까지의 시간 구하기",
    p("84L 들이의 빈 수조에 일정한 양의 물이 나오는 수도꼭지로 물을 받다가 수조의 밑바닥이 도중에 새기 시작하여 물이 새는 것을 막으며 계속 물을 받았습니다. 수조에 담기는 물의 양을 나타낸 꺾은선그래프를 보고 이 수조에 물이 가득 찰 때는 물을 넣기 시작한 지 몇 분 후인지 구하세요.") +
    lg({ title: "시간에 따른 물의 양", unit: "(L)", top: 40.8, lo: 0, step: 2.4, ticks: [[36, "36"], [24, "24"], [12, "12"], [0, "0"]], corner: ["물의 양", "시간"], xl: ["2", "4", "6"], xunit: "(분)", cw: 62, cols: 4, series: [{ pts: [[0, 0], [1, 24], [2, 12], [3, 36]], noDot: [0] }], label: "시간에 따른 물의 양 꺾은선그래프" }),
    "10분",
    p("물이 새는 것을 막은 4분부터 6분까지 2분 동안 36 − 12 = 24(L)가 늘었으므로 수도꼭지에서는 1분에 12L씩 나옵니다.") +
    p("6분일 때 물의 양은 36L이므로 84L가 되려면 84 − 36 = 48(L)가 더 필요하고, 48 ÷ 12 = 4(분)이 더 걸립니다.") + p("따라서 물이 가득 찰 때는 물을 넣기 시작한 지 6 + 4 = 10(분) 후입니다."));

  add(167, 48, "토끼와 거북이의 도착 시각의 차 구하기",
    p("토끼와 거북이가 10km 달리기 경주에서 달린 시간과 거리를 나타낸 꺾은선그래프의 일부입니다. 토끼는 1시간에 2km를 가는 빠르기로 2시간 달린 후 낮잠을 2시간 자고, 다시 같은 빠르기로 달렸습니다. 결승점에 누가 얼마나 더 빨리 도착하였는가요?") +
    lg({ title: "토끼와 거북이 달린 시간과 거리", unit: "(km)", top: 12, lo: 0, step: 1, ticks: [[10, "10"], [5, "5"], [0, "0"]], corner: ["거리", "시간"], xl: ["1", "2", "3", "4", "5", "6", "7", "8"], xunit: "(시간)", cw: 36, cols: 9, dots: false,
      series: [{ pts: [[0, 0], [2, 4]] }, { pts: [[0, 0], [7.5, 10]] }], tags: [{ x: 0.95, v: 4.2, text: "토끼", fs: 10 }, { x: 2.0, v: 1.8, text: "거북", fs: 10 }], label: "토끼와 거북이가 달린 시간과 거리 꺾은선그래프" }),
    "토끼가 30분 더 빨리 도착",
    p("거북이는 3시간에 4km를 가므로 10km를 가는 데 10 ÷ 4 × 3 = 7.5(시간), 즉 7시간 30분이 걸립니다.") +
    p("토끼는 2시간 달려 4km를 간 뒤 2시간 자고, 남은 6km를 가는 데 6 ÷ 2 = 3(시간)이 걸리므로 모두 2 + 2 + 3 = 7(시간)이 걸립니다.") + p("따라서 토끼가 7시간 30분 − 7시간 = 30분 더 빨리 도착합니다."));

  // =====================================================================
  // 168쪽 (인쇄 179쪽)
  // =====================================================================
  add(168, 49, "일정한 빠르기로 처음부터 뛰었을 때 먼저 도착하는 시간 구하기",
    p("채은이와 다현이가 집에서 공원까지 가는 데 걸리는 시간과 거리를 그래프로 나타내었습니다. 채은이는 일정한 빠르기로 걷다가 9분 후부터 뛰기 시작하여 다현이와 동시에 도착하였습니다. 채은이가 같은 빠르기로 처음부터 뛰어갔다면 다현이보다 몇 분 먼저 도착하겠는가요?") + fig49(),
    "6분",
    p("채은이는 9분 후부터 14분까지 5분 동안 1280 − 480 = 800(m)를 뛰었으므로 1분에 800 ÷ 5 = 160(m)씩 뜁니다.") +
    p("처음부터 뛰면 1280 ÷ 160 = 8(분)이 걸립니다. 다현이는 14분이 걸렸으므로 채은이가 14 − 8 = 6(분) 먼저 도착합니다."));

  add(168, 50, "두 물통의 물의 높이가 2배가 되는 때 구하기",
    p("물이 일정하게 나오는 수도를 틀어 가 물통에 물을 채우기 시작한 지 30분 후에 나 물통에 물을 넣기 시작했습니다. 가 물통의 물의 높이가 나 물통의 물의 높이의 2배가 되는 것은 가 물통에 물을 채우기 시작한 지 몇 분 후인가요?") + fig50(),
    "240분",
    p("가 물통은 60분에 90cm가 차므로 1분에 1.5cm씩 높아집니다. 나 물통은 처음에 75cm이고, 30분부터 60분까지 30분 동안 15cm가 높아지므로 1분에 0.5cm씩 높아집니다.") +
    p("가 물통에 물을 채우기 시작한 지 □분 후(□는 30보다 큼)의 높이는 가 물통이 1.5 × □(cm), 나 물통이 75 + 0.5 × (□ − 30) = 60 + 0.5 × □(cm)입니다.") +
    p("가 물통의 높이가 나 물통의 2배이므로 1.5 × □ = 2 × (60 + 0.5 × □) = 120 + □, 곧 0.5 × □ = 120이므로 □ = 240입니다. 따라서 240분 후입니다."));

  add(168, 51, "관을 잠근 뒤 물통에 물이 가득 찰 때까지의 시간 구하기",
    p("들이가 100L인 물통에 처음에는 굵기가 다른 ㉮, ㉯ 2개의 관을 동시에 열어서 물을 넣다가 도중에 ㉮관을 잠그고 ㉯관만 사용하여 물을 넣었습니다. 다음 꺾은선그래프는 물을 넣기 시작해서부터 시간과 물의 양과의 관계를 나타낸 것입니다. 물을 넣기 시작해서부터 몇 분 후에 물이 가득 찼는가요?") + fig51(),
    "12분",
    p("처음 4분 동안 두 관으로 60L를 넣었으므로 1분에 15L씩 넣었습니다.") + p("4분부터 6분까지 ㉯관만으로 70 − 60 = 10(L)를 넣었으므로 ㉯관은 1분에 5L씩 넣습니다.") +
    p("6분일 때 70L이므로 100L가 되려면 30L가 더 필요하고, 30 ÷ 5 = 6(분)이 더 걸립니다. 따라서 6 + 6 = 12(분) 후에 물이 가득 찼습니다."));

  add(168, 52, "처음부터 뛴다면 아버지보다 일찍 도착하는 시간 구하기",
    p("집에서 체육관까지 가는 데 걸린 시간과 거리의 관계를 꺾은선그래프로 나타낸 것입니다. 승준이는 아버지와 동시에 출발하여 일정하게 걷다가 7분 후 뛰기 시작하여 아버지와 함께 도착하였습니다. 승준이가 처음부터 뛴다면 아버지보다 몇 분 몇 초 일찍 도착하는가요?") + fig52(),
    "4분",
    p("승준이는 7분 후부터 12분까지 5분 동안 1040 − 390 = 650(m)를 뛰었으므로 1분에 650 ÷ 5 = 130(m)씩 뜁니다.") +
    p("처음부터 뛰면 1040 ÷ 130 = 8(분)이 걸립니다. 아버지는 12분이 걸렸으므로 승준이가 12 − 8 = 4(분), 즉 4분 0초 일찍 도착합니다."));

  add(168, 53, "배가 강의 상류와 하류를 왕복하는 데 걸리는 시간 구하기",
    p("어떤 배가 강의 하류의 한 지점에서 상류의 한 지점까지 왕복할 때의 시간과 거리의 관계를 꺾은선그래프로 나타낸 것입니다. 이 강의 하류의 같은 지점에서 상류 쪽으로 63km 떨어진 곳을 왕복하려면 시간이 얼마나 걸리겠는가요?") + fig53(),
    "11시간 12분",
    p("그래프에서 배는 하류에서 상류로 5시간 동안 45km를 가므로 1시간에 9km씩 올라갑니다. 상류에서 하류로는 3시간 동안 45km를 가므로 1시간에 15km씩 내려옵니다.") +
    p("63km를 올라가는 데 63 ÷ 9 = 7(시간), 내려오는 데 63 ÷ 15 = 4.2(시간) 즉 4시간 12분이 걸립니다.") + p("따라서 왕복하는 데 7시간 + 4시간 12분 = 11시간 12분이 걸립니다."));

  add(168, 54, "동생이 걸어서만 간다면 형보다 더 일찍 출발해야 하는 시간 구하기",
    p("형과 동생이 집에서 학교까지 가는 데 걸린 시간과 거리의 관계를 꺾은선그래프로 나타낸 것입니다. 형과 동생은 동시에 출발하여 일정한 빠르기로 걷다가 6분 후부터 동생이 자전거를 타고 갔더니 형과 동생이 함께 학교에 도착하였습니다. 동생이 집에서 학교까지 걸어서만 간다면 형과 함께 학교에 도착하기 위해 형보다 몇 분 더 일찍 출발해야 하는가요?") + fig54(),
    "9분",
    p("형은 3분 45초(3.75분)에 450m를 걸으므로 1분에 120m씩 걷고, 1800m를 가는 데 1800 ÷ 120 = 15(분)이 걸립니다.") +
    p("동생은 6분 동안 450m를 걸었으므로 걷는 빠르기는 1분에 450 ÷ 6 = 75(m)이고, 걸어서만 가면 1800 ÷ 75 = 24(분)이 걸립니다.") + p("따라서 동생이 형보다 24 − 15 = 9(분) 더 일찍 출발해야 합니다."));

  // =====================================================================
  // 169쪽 (인쇄 180쪽)
  // =====================================================================
  add(169, 55, "욕조에서 새어 나가는 양을 이용하여 수도로 나온 물의 양 구하기",
    p("경림이가 욕조에 물을 받고 있는데 처음부터 욕조에서 물이 일정한 양만큼 새어나가고 있다. 처음부터 10분까지는 물을 받고, 10분부터 15분까지는 수도를 잠갔다가 15분부터 20분까지 수도를 더 세게 틀어 물을 받고 20분 후에 수도를 잠갔다면, 수도를 틀어서 나온 물의 양은 모두 몇 L인가요?") +
    lg({ title: "욕조에 받은 물의 양", unit: "(L)", top: 480, lo: 0, step: 20, ticks: [[400, "400"], [300, "300"], [200, "200"], [100, "100"], [0, "0"]], corner: ["물의 양", "시간"], xl: ["5", "10", "15", "20", "25"], xunit: "(분)", cw: 44, cols: 6, dots: false, series: [{ pts: [[0, 0], [2, 240], [3, 220], [4, 460], [5, 440]] }], label: "욕조에 받은 물의 양 꺾은선그래프" }),
    "540L",
    p("수도를 잠근 10분부터 15분까지 5분 동안 물이 240 − 220 = 20(L) 줄었으므로 물은 1분에 4L씩 새어나갑니다.") +
    p("0분~10분: 늘어난 물의 양 240L에 새어나간 4 × 10 = 40(L)를 더하면 수도에서 나온 물은 280L입니다.") +
    p("15분~20분: 늘어난 물의 양 460 − 220 = 240(L)에 새어나간 4 × 5 = 20(L)를 더하면 수도에서 나온 물은 260L입니다.") + p("따라서 수도를 틀어서 나온 물의 양은 모두 280 + 260 = 540(L)입니다."));

  add(169, 56, "두 호스 중 한 호스만으로 물탱크를 가득 채우는 시간 구하기",
    p("오른쪽 그래프는 184L까지 넣을 수 있는 큰 물탱크에 물을 가득 채우기 위하여 물이 나오는 양이 다른 두 개의 호스를 동시에 틀고, 14분 후부터는 ㉮ 호스를 잠그고 ㉯ 호스만을 사용하여 채운 물의 양을 나타낸 것입니다. 처음부터 ㉮ 호스만을 사용하여 물을 채웠다면, 이 물탱크를 가득 채우는 데는 몇 분이 걸리겠는가요?") + fig56(),
    "46분",
    p("처음 14분 동안 두 호스로 98L를 채웠으므로 두 호스는 1분에 98 ÷ 14 = 7(L)씩 채웁니다.") + p("14분부터 22분까지 8분 동안 ㉯ 호스만으로 122 − 98 = 24(L)를 채웠으므로 ㉯ 호스는 1분에 3L씩 채웁니다.") +
    p("㉮ 호스는 1분에 7 − 3 = 4(L)씩 채우므로 184L를 채우는 데 184 ÷ 4 = 46(분)이 걸립니다."));

  add(169, 57, "두 수도 중 한 수도만으로 물통을 가득 채우는 시간 구하기",
    p("일정하게 물이 나오는 ㉮ 수도와 ㉯ 수도가 있다. 들이가 250L인 물통에 ㉮ 수도만 사용하여 4분 동안 물을 채우고, 4분 후에는 ㉮ 수도와 ㉯ 수도를 모두 사용하여 물을 채운 것을 나타낸 꺾은선그래프이다. 처음부터 ㉯ 수도만을 사용하여 이 물통을 가득 채운다면 몇 분이 걸리겠는가?") + fig57(),
    "50분",
    p("㉮ 수도는 4분 동안 40L를 채웠으므로 1분에 10L씩 채웁니다.") + p("4분부터 18분까지 14분 동안 250 − 40 = 210(L)를 채웠으므로 두 수도를 함께 쓰면 1분에 210 ÷ 14 = 15(L)씩 채웁니다.") +
    p("㉯ 수도는 1분에 15 − 10 = 5(L)씩 채우므로 250L를 채우는 데 250 ÷ 5 = 50(분)이 걸립니다."));

  add(169, 58, "일정한 빠르기로 달린 기차와 버스의 거리의 차 구하기",
    p("다음은 기차와 버스가 일정한 빠르기로 달린 거리를 5분마다 조사하여 나타낸 꺾은선그래프입니다. 기차와 버스가 동시에 출발하여 각각 일정한 빠르기로 45분 동안 달린다면 기차와 버스가 달린 거리의 차는 몇 km인가요?") +
    lg({ title: "기차와 버스가 달린 거리", unit: "(km)", top: 42, lo: 0, step: 3, ticks: [[30, "30"], [15, "15"], [0, "0"]], corner: ["거리", "시간"], xl: ["5", "10", "15", "20"], xunit: "(분)", labelRowH: 40, cw: 50, cols: 5, L: 50,
      legendInRow: legRow([{ text: "기차" }, { text: "버스" }]),
      series: [{ pts: [[0, 0], [1, 9], [2, 18], [3, 27], [4, 36]], noDot: [0] }, { pts: [[0, 0], [1, 3], [2, 6], [3, 9], [4, 12]], noDot: [0] }], label: "기차와 버스가 달린 거리 꺾은선그래프" }),
    "54km",
    p("기차는 5분에 9km씩 가므로 45분 동안 9 × 9 = 81(km)를 갑니다.") + p("버스는 5분에 3km씩 가므로 45분 동안 3 × 9 = 27(km)를 갑니다.") + p("따라서 달린 거리의 차는 81 − 27 = 54(km)입니다."));

  add(169, 59, "일정한 규칙으로 걸은 거리 예상하기",
    p("다음은 현서가 경보 연습에서 걸어간 거리를 2분마다 조사하여 나타낸 꺾은선그래프입니다. 현서가 일정한 규칙으로 걸었다면 12분 동안 걸어가는 거리는 몇 m인가요?") +
    lg({ title: "현서가 걸어간 거리", unit: "(m)", top: 800, lo: 0, step: 50, ticks: [[750, "750"], [500, "500"], [250, "250"], [0, "0"]], corner: ["거리", "시간"], xl: ["2", "4", "6", "8", "10"], xunit: "(분)", cw: 46, cols: 6, L: 54, series: [{ pts: [[0, 0], [1, 150], [2, 250], [3, 400], [4, 500], [5, 650]], noDot: [0] }], label: "현서가 걸어간 거리 꺾은선그래프" }),
    "750m",
    p("2분마다 걸은 거리는 150m, 100m, 150m, 100m, 150m이므로 150m, 100m가 번갈아 나타납니다.") + p("그다음 2분(10분~12분)에는 100m를 걷게 되므로 12분 동안 걸어가는 거리는 650 + 100 = 750(m)입니다."));

  add(169, 60, "수도꼭지를 더 사용하여 물통에 물이 가득 차는 데 걸리는 시간 구하기",
    p("물통에 물을 넣는데 처음에는 1개의 수도꼭지를 사용하다가 도중에 같은 양의 물이 나오는 수도꼭지를 1개 더 사용하여 물을 넣었다. 물통의 높이가 32cm라고 하면 물이 가득 차는데 걸리는 시간은?") + fig60(),
    "9분",
    p("처음 2분 동안 물의 높이가 4cm 높아졌으므로 수도꼭지 1개로 1분에 2cm씩 높아집니다.") + p("2분부터는 수도꼭지 2개를 사용하므로 1분에 4cm씩 높아집니다(2분 4cm, 3분 8cm, 4분 12cm).") +
    p("2분일 때 4cm이므로 32cm가 되려면 28cm가 더 필요하고, 28 ÷ 4 = 7(분)이 더 걸립니다. 따라서 물이 가득 차는 데 2 + 7 = 9(분)이 걸립니다."));

})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
