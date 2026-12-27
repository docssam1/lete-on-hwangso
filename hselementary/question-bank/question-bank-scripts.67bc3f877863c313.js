
try {
// 2026-12-20: 일품 4-2 · 6단원 확인학습 — PDF 170~179쪽(인쇄 181~190쪽) 확인학습 1~75번. 묶음 pr6.
// 키: 4-2i-u6-p{교재 PDF 쪽}-practice-{번호}. 정답은 채점본(key.pdf, PDF 쪽 + 2)의 손글씨와 직접 푼 값을 대조했다.
// 2026-12-20: 일품 4-2 확인학습 묶음 pr6 — 조각 A: 확인학습 1~16번 (PDF 170·171쪽, 인쇄 181·182쪽)
(() => {
  "use strict";
  const R = window.HSE_ILPUM42 = window.HSE_ILPUM42 || {};
  const INK = "#222";
  const rad = d => d * Math.PI / 180;
  const nrm = d => ((d % 360) + 360) % 360;
  const fm = v => String(Math.round(v * 10) / 10);
  const pol = (c, r, deg) => [c[0] + r * Math.cos(rad(deg)), c[1] - r * Math.sin(rad(deg))];
  const dirOf = (a, b) => Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180 / Math.PI;
  const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  const isect = (p1, p2, p3, p4) => {
    const d = (p2[0] - p1[0]) * (p4[1] - p3[1]) - (p2[1] - p1[1]) * (p4[0] - p3[0]);
    const t = ((p3[0] - p1[0]) * (p4[1] - p3[1]) - (p3[1] - p1[1]) * (p4[0] - p3[0])) / d;
    return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
  };
  // 한 점 v 에서 p, q 방향 두 반직선 사이의 작은 각: [from, to] (반시계)
  const wedge = (v, p, q) => {
    const a = nrm(dirOf(v, p)), b = nrm(dirOf(v, q));
    return nrm(b - a) <= 180 ? [a, b] : [b, a];
  };
  // 변 A→B 위에 정n각형을 쌓는다. side=+1 이면 A→B 로 갈 때 화면에서 왼쪽, -1 이면 오른쪽. 꼭짓점 순서: A, B, …
  const onEdge = (A, B, n, side) => {
    const s = dist(A, B), ap = s / (2 * Math.tan(Math.PI / n)), Rr = s / (2 * Math.sin(Math.PI / n));
    const d = [(B[0] - A[0]) / s, (B[1] - A[1]) / s];
    const nv = side > 0 ? [d[1], -d[0]] : [-d[1], d[0]];
    const m = mid(A, B), C = [m[0] + nv[0] * ap, m[1] + nv[1] * ap];
    const a0 = Math.atan2(A[1] - C[1], A[0] - C[0]), a1 = Math.atan2(B[1] - C[1], B[0] - C[0]);
    let st = a1 - a0; st = Math.atan2(Math.sin(st), Math.cos(st));
    return Array.from({ length: n }, (_, k) => [C[0] + Rr * Math.cos(a0 + k * st), C[1] + Rr * Math.sin(a0 + k * st)]);
  };
  // 중심 c, 외접원 반지름 r 인 정n각형. 꼭짓점은 start 도에서 시작해 시계 방향(화면)으로.
  const regular = (c, r, n, start) => Array.from({ length: n }, (_, k) => pol(c, r, start - k * 360 / n));
  const bbox = (pts, m) => {
    const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
    const x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
    return [x0, y0, Math.max(...xs) + m - x0, Math.max(...ys) + m - y0];
  };

  // ---------- 각 표시 (figure-kit.js 의 angleMark 와 같은 규칙: 꼭짓점 중심, 두 변 위, 반시계 from→to) ----------
  const tsize = (label, font) => {
    let width = 0;
    for (const ch of String(label)) width += /[0-9]/.test(ch) ? 0.56 : ch === "°" ? 0.42 : /[A-Za-z]/.test(ch) ? 0.58 : /[.,·×+\-−=]/.test(ch) ? 0.5 : 1;
    return { w: width * font, h: font * 0.86 };
  };
  const ktext = (x, y, label, font = 11, id = "") => `<text x="${fm(x)}" y="${fm(y + font * 0.36)}" text-anchor="middle" font-size="${font}" font-weight="400" fill="${INK}" stroke="none"${id ? ` data-angle-label="${id}"` : ""}>${label}</text>`;
  const arcD = (v, r, from, to) => {
    const span = nrm(to - from) || 360, a = pol(v, r, from), b = pol(v, r, from + span);
    return `M${fm(a[0])} ${fm(a[1])}A${fm(r)} ${fm(r)} 0 ${span > 180 ? 1 : 0} 0 ${fm(b[0])} ${fm(b[1])}`;
  };
  const fitDist = (size, from, to, pad) => {
    const span = nrm(to - from) || 360, half = span / 2;
    if (half >= 90) return 0;
    const need = [from, from + span].map(d => (size.w / 2) * Math.abs(Math.sin(rad(d))) + (size.h / 2) * Math.abs(Math.cos(rad(d))) + pad);
    return Math.max(...need) / Math.sin(rad(half));
  };
  const angleMark = ({ v, from, to, label = "", font = 11, r = null, labelAt = null, leader = false, minR = 13, gap = 2.5, pad = 2, width = 0.9 }) => {
    const span = nrm(to - from) || 360, size = tsize(label, font), midDeg = from + span / 2;
    const dir = [Math.cos(rad(midDeg)), -Math.sin(rad(midDeg))];
    const ext = (size.w / 2) * Math.abs(dir[0]) + (size.h / 2) * Math.abs(dir[1]);
    const fit = label ? fitDist(size, from, from + span, pad) : 0;
    let radius = r, distance = 0;
    if (!label || labelAt) radius = radius ?? 16;
    else { const base = radius ?? Math.max(minR, 16); distance = Math.max(base + gap + ext, fit); radius = radius ?? Math.max(base, distance - ext - gap); }
    const id = [v[0], v[1], nrm(from), nrm(from) + span].map(fm).join("_");
    const spec = `{"id":"${id}","vx":${fm(v[0])},"vy":${fm(v[1])},"from":${fm(nrm(from))},"to":${fm(nrm(from) + span)}${labelAt ? ',"out":true' : ""}}`;
    let out = `<path d="${arcD(v, radius, from, from + span)}" fill="none" stroke="${INK}" stroke-width="${width}" stroke-linecap="round" data-angle='${spec}'/>`;
    if (label) {
      const at = labelAt || [v[0] + distance * dir[0], v[1] + distance * dir[1]];
      if (labelAt && leader) {
        const st = pol(v, radius + 1.5, from + span / 2), dx = st[0] - at[0], dy = st[1] - at[1], len = Math.hypot(dx, dy) || 1;
        const reach = Math.min(size.w / 2 / (Math.abs(dx) / len || 1e-9), size.h / 2 / (Math.abs(dy) / len || 1e-9)) + 1.5;
        if (len > reach + 3) out += `<path d="M${fm(at[0] + dx / len * reach)} ${fm(at[1] + dy / len * reach)}L${fm(st[0])} ${fm(st[1])}" fill="none" stroke="${INK}" stroke-width=".7" stroke-linecap="round"/>`;
      }
      out += ktext(at[0], at[1], label, font, id);
    }
    return out;
  };
  const rightMark = (v, a, b, size = 8) => {
    const p1 = pol(v, size, a), p3 = pol(v, size, b), p2 = [p1[0] + p3[0] - v[0], p1[1] + p3[1] - v[1]];
    return `<path d="M${fm(p1[0])} ${fm(p1[1])}L${fm(p2[0])} ${fm(p2[1])}L${fm(p3[0])} ${fm(p3[1])}" fill="none" stroke="${INK}" stroke-width=".9" stroke-linejoin="miter"/>`;
  };

  // ---------- 그림 도우미 ----------
  const p = s => `<p>${s}</p>`;
  const sv = (vb, max, label, body) => `<svg viewBox="${Array.isArray(vb) ? vb.map(fm).join(" ") : vb}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const P = a => a.map(q => fm(q[0]) + "," + fm(q[1])).join(" ");
  const pg = (a, w = 1.4) => `<polygon points="${P(a)}" stroke="#222" stroke-width="${w}" fill="none"/>`;
  const pl = (a, w = 1.4, dash = "") => `<polyline points="${P(a)}" stroke="#222" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const ln = (a, b, w = 1.4, dash = "") => `<line x1="${fm(a[0])}" y1="${fm(a[1])}" x2="${fm(b[0])}" y2="${fm(b[1])}" stroke="#222" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const tx = (x, y, s, fs = 14) => `<text x="${fm(x)}" y="${fm(y + fs * 0.36)}" font-size="${fs}" text-anchor="middle" fill="#111" stroke="none" font-weight="400">${s}</text>`;
  const lab = (q, deg, s, off = 12, fs = 14) => { const a = pol(q, off, deg); return tx(a[0], a[1], s, fs); };
  const dot = (q, r = 2.2) => `<circle cx="${fm(q[0])}" cy="${fm(q[1])}" r="${r}" fill="#222" stroke="none"/>`;
  // 길이 표시용 점선 호: A, B 사이를 center 반대 쪽(또는 off 부호 방향)으로 부풀린다.
  const dashArc = (A, B, off) => {
    const m = mid(A, B), d = [B[0] - A[0], B[1] - A[1]], l = Math.hypot(d[0], d[1]);
    const nv = [d[1] / l, -d[0] / l], c = [m[0] + nv[0] * off * 2, m[1] + nv[1] * off * 2];
    return `<path d="M${fm(A[0])} ${fm(A[1])}Q${fm(c[0])} ${fm(c[1])} ${fm(B[0])} ${fm(B[1])}" stroke="#222" stroke-width=".9" stroke-dasharray="3 2.5" fill="none"/>`;
  };
  // 쌓은 정다각형들의 바깥 둘레(한 번만 나오는 변)
  const outlineEdges = polys => {
    const key = (a, b) => [a, b].map(q => fm(q[0]) + "_" + fm(q[1])).sort().join("|");
    const count = new Map(), edges = [];
    for (const poly of polys) for (let i = 0; i < poly.length; i += 1) {
      const a = poly[i], b = poly[(i + 1) % poly.length], k = key(a, b);
      count.set(k, (count.get(k) || 0) + 1); edges.push([a, b, k]);
    }
    return edges.filter(e => count.get(e[2]) === 1);
  };


  // ---------- 확인학습 (PDF 170·171쪽, 인쇄 181·182쪽) · 6단원 다각형 ----------
  const G = "확인학습";
  const put = (pdfPage, no, name, prompt, answer, solution, extra) => {
    R[`4-2i-u6-p${pdfPage}-practice-${no}`] = Object.assign({ unit: 6, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${no}`, section: "practice", group: G, name, prompt, answer, solution }, extra || {});
  };
  const fig = (pts, max, label, body, m = 22) => sv(bbox(pts, m), max, label, body);
  const cx = (c, r, n, start) => regular(c, r, n, start);
  const cenOf = pts => [pts.reduce((a, q) => a + q[0], 0) / pts.length, pts.reduce((a, q) => a + q[1], 0) / pts.length];

  // 1. 정육각형과 정사각형을 한 변을 맞닿게 붙인 그림
  const F1 = (() => {
    const T = [131, 65], U = [122.5, 117.5];
    const hex = onEdge(T, U, 6, -1), sq = onEdge(T, U, 4, 1);
    const body = pg(hex) + pg(sq) + angleMark({ v: U, from: dirOf(U, hex[2]), to: dirOf(U, sq[2]), label: "㉠", font: 13, r: 12, labelAt: [U[0], U[1] + 26] });
    return fig([...hex, ...sq, [U[0], U[1] + 40]], 250, "정육각형과 정사각형을 한 변을 맞닿게 붙인 도형", body);
  })();
  put(170, 1, "정육각형과 정사각형을 한 변을 맞닿게 붙인 그림에서 ㉠의 크기",
    p("다음 그림은 정육각형과 정사각형의 한 변을 맞닿게 하여 그린 것입니다. ㉠의 크기를 구하세요.") + F1,
    "150°",
    p("정육각형의 한 내각은 120°이고, 정사각형의 한 내각은 90°입니다.") +
    p("두 도형이 맞닿은 꼭짓점에 모인 각의 합은 360°이므로 ㉠ = 360° − 120° − 90° = 150°입니다."));

  // 2. 정다각형의 일부 + 직선, 40°
  const F2 = (() => {
    const s = 60, L = [-s / 2, 0], Rr = [s / 2, 0];
    const r1 = pol(Rr, s, 40), r2 = pol(r1, s, 80), l1 = pol(L, s, 140), l2 = pol(l1, s, 100);
    const body = ln([-92, 0], L, 1.2) + ln(Rr, [92, 0], 1.2) + ln(L, Rr, 1.2, "2 3") +
      pl([l2, l1, L], 1.4) + pl([Rr, r1, r2], 1.4) +
      ln(L, [L[0] + 6, 14], 1, "2 2") + ln(Rr, [Rr[0] - 6, 14], 1, "2 2") + tx(0, 19, "4 cm", 13) +
      angleMark({ v: Rr, from: 0, to: 40, label: "40°", font: 12, r: 18, labelAt: [Rr[0] + 44, Rr[1] - 8] });
    return fig([l2, r2, [-92, 0], [92, 0], [0, 32]], 260, "정다각형의 일부와 직선이 만나서 이루는 각", body, 8);
  })();
  put(170, 2, "한 변이 4cm인 정다각형의 일부와 직선이 이루는 40°에서 모든 변의 길이의 합",
    p("한 변의 길이가 4cm인 어떤 정다각형의 일부와 직선이 만나서 이루는 각도를 나타낸 것입니다. 이 정다각형의 모든 변의 길이의 합은 몇 cm인가요?") + F2,
    "36cm",
    p("직선 위에 놓인 변의 양 끝에서 이웃한 변이 직선과 이루는 40°는 정다각형의 한 외각의 크기입니다.") +
    p("정다각형의 외각의 합은 360°이므로 변의 수는 360° ÷ 40° = 9(개)입니다. 정구각형입니다.") +
    p("모든 변의 길이의 합은 4 × 9 = 36(cm)입니다."));

  // 3. 정오각형의 대각선과 각 ㄱㄴㅂ, 각 ㄷㅂㄹ
  const F3 = (() => {
    const c = [110, 112], r = 80, v = cx(c, r, 5, 90); // ㄱ ㅁ ㄹ ㄷ ㄴ
    const [g, m, h, d, n] = v, b = isect(g, h, d, m);
    const w1 = wedge(n, g, b), w2 = wedge(b, d, h);
    const body = pg(v) + ln(g, d) + ln(g, h) + ln(d, m) + ln(n, b) +
      angleMark({ v: n, from: w1[0], to: w1[1], r: 22 }) + angleMark({ v: b, from: w2[0], to: w2[1], r: 17 }) +
      lab(g, 90, "ㄱ", 12) + lab(n, 180, "ㄴ", 13) + lab(m, 0, "ㅁ", 13) + lab(d, 230, "ㄷ", 12) + lab(h, 310, "ㄹ", 12) + tx(b[0] - 14, b[1] - 3, "ㅂ", 13);
    return fig([...v, [c[0] - r - 14, c[1]], [c[0] + r + 14, c[1]]], 250, "정오각형과 대각선", body, 16);
  })();
  put(170, 3, "정오각형의 대각선이 만나서 생긴 각 ㄱㄴㅂ과 각 ㄷㅂㄹ의 크기의 차",
    p("다음 정오각형에서 각 ㄱㄴㅂ과 각 ㄷㅂㄹ의 크기의 차를 구하세요.") + F3,
    "18°",
    p("정오각형의 한 내각은 108°입니다. 삼각형 ㄷㄹㅁ은 이등변삼각형이므로 각 ㄹㄷㅁ = (180° − 108°) ÷ 2 = 36°이고, 같은 방법으로 각 ㅁㄹㄱ = 36°이므로 각 ㄱㄹㄷ = 108° − 36° = 72°입니다.") +
    p("삼각형 ㄷㅂㄹ에서 각 ㄷㅂㄹ = 180° − 36° − 72° = 72°입니다.") +
    p("선분 ㄴㅂ은 정오각형의 대칭축이므로 각 ㄱㄴㄷ을 똑같이 둘로 나눕니다. 따라서 각 ㄱㄴㅂ = 108° ÷ 2 = 54°입니다.") +
    p("두 각의 크기의 차는 72° − 54° = 18°입니다."));

  // 4. 정사각형(10cm)과 정오각형
  const F4 = (() => {
    const sq = [[10, 10], [90, 10], [90, 90], [10, 90]];
    const pen = onEdge([144, 90], [208, 90], 5, 1);
    const body = pg(sq) + pg(pen) + dashArc(sq[1], sq[2], 8) + tx(122, 50, "10 cm", 13);
    return fig([...sq, ...pen, [126, 50], [240, 50]], 300, "한 변이 10cm인 정사각형과 정오각형", body, 12);
  })();
  put(170, 4, "모든 변의 길이의 합이 같은 정사각형(한 변 10cm)과 정오각형에서 정오각형의 한 변",
    p("다음 정사각형과 정오각형은 모든 변의 길이의 합이 같습니다. 정오각형의 한 변은 몇 cm인가요?") + F4,
    "8cm",
    p("정사각형의 모든 변의 길이의 합은 10 × 4 = 40(cm)입니다.") +
    p("정오각형의 모든 변의 길이의 합도 40cm이고 변이 5개이므로, 한 변은 40 ÷ 5 = 8(cm)입니다."));

  // 5. 정삼각형(14cm)과 정육각형
  const F5 = (() => {
    const s = 100, tri = [[10, 100], [10 + s, 100], [10 + s / 2, 100 - s * Math.sqrt(3) / 2]];
    const hx = cx([200, 57], 50, 6, 0);
    const body = pg(tri) + pg(hx) + dashArc(tri[0], tri[1], -8) + tx(60, 118, "14 cm", 13);
    return fig([...tri, ...hx, [60, 126]], 320, "정삼각형과 정육각형", body, 12);
  })();
  put(170, 5, "모든 변의 길이의 합이 같은 정삼각형(한 변 14cm)과 정육각형에서 정육각형의 한 변",
    p("다음 정삼각형과 정육각형은 모든 변의 길이의 합이 같습니다. 정육각형의 한 변은 몇 cm인가요?") + F5,
    "7cm",
    p("정삼각형의 모든 변의 길이의 합은 14 × 3 = 42(cm)입니다.") +
    p("정육각형의 모든 변의 길이의 합도 42cm이고 변이 6개이므로, 한 변은 42 ÷ 6 = 7(cm)입니다."));

  // 6. 정삼각형 모눈 띠
  const F6 = (() => {
    const s = 22, h = s * Math.sqrt(3) / 2, tris = [];
    const X = i => i * s;
    for (let rw = 0; rw < 3; rw += 1) {
      const y0 = rw * h, y1 = (rw + 1) * h, top0 = rw % 2 === 0 ? 0 : .5; // 위 줄의 첫 점(단위 s)
      const bot0 = rw % 2 === 0 ? .5 : 0;
      const topN = rw % 2 === 0 ? 10 : 9, botN = rw % 2 === 0 ? 9 : 10; // 줄의 점 개수 - 1 → 선분 수
      for (let i = 0; i < topN; i += 1) tris.push([[X(top0 + i), y0], [X(top0 + i + 1), y0], [X(top0 + i + .5), y1]]);
      for (let j = 0; j < botN; j += 1) tris.push([[X(bot0 + j), y1], [X(bot0 + j + 1), y1], [X(bot0 + j + .5), y0]]);
    }
    const body = tris.map(t => pg(t, 1)).join("");
    return { svg: sv([-6, -6, 10 * s + 12, 3 * h + 12], 420, "작은 정삼각형으로 이루어진 띠 모양", body), n: tris.length };
  })();
  put(170, 6, "작은 정삼각형의 변과 꼭짓점을 따라 그릴 수 없는 다각형 고르기",
    p("다음과 같이 작은 정삼각형의 변과 꼭짓점을 따라서 여러 가지 다각형을 그릴 때 그릴 수 없는 것을 모두 고르세요.") + F6.svg +
    `<p style="text-align:center;word-spacing:6px">① 정삼각형&nbsp;&nbsp;&nbsp;② 정오각형&nbsp;&nbsp;&nbsp;③ 정육각형<br>④ 마름모&nbsp;&nbsp;&nbsp;⑤ 정팔각형</p>`,
    "②, ⑤",
    p("정삼각형 모양의 모눈에서는 변의 방향이 60° 간격인 세 방향뿐이어서 내각이 60°나 120°인 도형만 그릴 수 있습니다.") +
    p("정삼각형(내각 60°), 정육각형(내각 120°), 마름모(내각 60°, 120°)는 그릴 수 있습니다.") +
    p("정오각형의 한 내각은 108°, 정팔각형의 한 내각은 135°이므로 그릴 수 없습니다. 따라서 그릴 수 없는 것은 ②, ⑤입니다."));

  // 7. 정육각형에 대각선을 그어 만든 정삼각형 6개
  put(170, 7, "둘레가 42cm인 정육각형에 대각선을 그어 만든 정삼각형 한 개의 둘레",
    p("둘레가 42cm인 정육각형에 대각선을 그어 크기가 같은 정삼각형 6개를 만들었습니다. 만든 정삼각형 한 개의 둘레는 몇 cm인가요?"),
    "21cm",
    p("정육각형의 한 변은 42 ÷ 6 = 7(cm)입니다.") +
    p("정육각형의 중심에서 세 개의 대각선을 그으면 정삼각형 6개가 만들어지고, 정삼각형의 한 변은 정육각형의 한 변과 같은 7cm입니다.") +
    p("정삼각형 한 개의 둘레는 7 × 3 = 21(cm)입니다."));

  // 8. 정오각형의 변을 늘인 외각
  const F8 = (() => {
    const c = [115, 118], r = 70, v = cx(c, r, 5, 90); // ㄱ ㅁ ㄹ ㄷ ㄴ
    const [g, m, h, d, n] = v, ext = 55;
    const beyond = (a, b) => pol(a, ext, dirOf(b, a)); // b→a 방향으로 a 너머
    const eG = beyond(g, n), eN = beyond(n, d), eD = beyond(d, h), eH = beyond(h, m), eM = beyond(m, g);
    const mk = (vv, p1, p2, t) => { const w = wedge(vv, p1, p2); return angleMark({ v: vv, from: w[0], to: w[1], label: t, font: 13, r: 11, labelAt: pol(vv, 30, w[0] + nrm(w[1] - w[0]) / 2) }); };
    const body = pg(v) + ln(g, eG) + ln(n, eN) + ln(d, eD) + ln(h, eH) + ln(m, eM) +
      mk(n, eN, g, "㉠") + mk(d, eD, n, "㉡") + mk(h, eH, d, "㉢") + mk(m, eM, h, "㉣") + mk(g, eG, m, "㉤") +
      lab(g, 125, "ㄱ", 13) + lab(n, 200, "ㄴ", 13) + lab(d, 265, "ㄷ", 13) + lab(h, 330, "ㄹ", 13) + lab(m, 35, "ㅁ", 13);
    return fig([...v, eG, eN, eD, eH, eM, [c[0] - 100, c[1]], [c[0] + 100, c[1]]], 280, "정오각형의 변을 늘인 그림", body, 24);
  })();
  put(170, 8, "정오각형의 한 변씩을 늘여 만든 5개의 외각(㉠~㉤)의 합",
    p("아래 그림에서 도형 ㄱㄴㄷㄹㅁ은 정오각형입니다. ㉠, ㉡, ㉢, ㉣, ㉤의 크기를 모두 더하면 몇 도인가요?") + F8,
    "360°",
    p("정오각형의 한 내각은 108°이므로, 한 꼭짓점에서 변을 늘인 각(외각)은 180° − 108° = 72°입니다.") +
    p("㉠, ㉡, ㉢, ㉣, ㉤은 모두 이 외각이므로 합은 72° × 5 = 360°입니다."));

  // 9. 정오각형과 대각선 ㄱㄷ
  const F9 = (() => {
    const c = [100, 100], r = 76, v = cx(c, r, 5, 90); // ㄱ ㅁ ㄹ ㄷ ㄴ
    const [g, m, h, d, n] = v, wa = wedge(g, n, d), wb = wedge(h, d, m);
    const body = pg(v) + ln(g, d) + angleMark({ v: g, from: wa[0], to: wa[1], r: 24 }) + angleMark({ v: h, from: wb[0], to: wb[1], label: "108°", font: 12, r: 12 }) +
      lab(g, 95, "ㄱ", 13) + lab(n, 190, "ㄴ", 13) + lab(m, 5, "ㅁ", 13) + lab(d, 250, "ㄷ", 13) + lab(h, 290, "ㄹ", 13);
    return fig([...v], 240, "정오각형과 대각선 ㄱㄷ", body, 22);
  })();
  put(171, 9, "정오각형에서 한 꼭짓점에서 그은 대각선과 변이 이루는 각 ㄴㄱㄷ",
    p("다음 정오각형에서 각 ㄴㄱㄷ의 크기는 몇 도인가요?") + F9,
    "36°",
    p("정오각형의 한 내각은 108°입니다. 삼각형 ㄱㄴㄷ은 ㄴㄱ = ㄴㄷ인 이등변삼각형이고 각 ㄱㄴㄷ = 108°입니다.") +
    p("따라서 각 ㄴㄱㄷ = (180° − 108°) ÷ 2 = 36°입니다."));

  // 10. 정육각형의 두 대각선
  const F10 = (() => {
    const c = [100, 90], r = 70, v = cx(c, r, 6, 0); // ㅁ ㄹ ㄷ ㄴ ㄱ ㅂ
    const [m, h, d, n, g, b] = v, o = isect(g, m, n, b), wo = wedge(o, g, b), wd = wedge(d, n, h);
    const body = pg(v) + ln(g, m) + ln(n, b) + angleMark({ v: o, from: wo[0], to: wo[1], r: 11 }) + angleMark({ v: d, from: wd[0], to: wd[1], label: "120°", font: 12, r: 12 }) +
      lab(g, 130, "ㄱ", 13) + lab(b, 50, "ㅂ", 13) + lab(m, 0, "ㅁ", 13) + lab(h, 300, "ㄹ", 13) + lab(d, 240, "ㄷ", 13) + lab(n, 180, "ㄴ", 13) + tx(o[0], o[1] + 12, "ㅇ", 12);
    return fig([...v], 260, "정육각형과 두 대각선", body, 22);
  })();
  put(171, 10, "정육각형의 두 대각선이 만나서 생긴 각 ㄱㅇㅂ",
    p("아래 정육각형에서 각 ㄱㅇㅂ의 크기를 구하세요.") + F10,
    "120°",
    p("정육각형의 한 내각은 120°입니다. 삼각형 ㄱㅂㅁ은 ㅂㄱ = ㅂㅁ인 이등변삼각형이고 각 ㄱㅂㅁ = 120°이므로 각 ㅂㄱㅁ = (180° − 120°) ÷ 2 = 30°입니다.") +
    p("같은 방법으로 삼각형 ㄱㄴㅂ에서 각 ㄱㅂㄴ = 30°입니다.") +
    p("삼각형 ㄱㅇㅂ에서 각 ㄱㅇㅂ = 180° − 30° − 30° = 120°입니다."));

  // 11. 직사각형과 정오각형을 붙인 도형
  const F11 = (() => {
    const s = 66, pen = onEdge([40, 20], [40 + s, 20], 5, -1); // ㄱ ㅁ ㄹ ㄷ ㄴ
    const [g, m, h, d, n] = pen, cen = cenOf(pen);
    const dr = [h[0] - d[0], h[1] - d[1]], L = Math.hypot(dr[0], dr[1]);
    let nv = [dr[1] / L, -dr[0] / L];
    const md = mid(d, h);
    if ((md[0] - cen[0]) * nv[0] + (md[1] - cen[1]) * nv[1] < 0) nv = [-nv[0], -nv[1]];
    const a0 = dirOf(m, h), a1 = dirOf(m, d), sgn = nrm(a1 - a0) < 180 ? 1 : -1;
    const ray = a0 + sgn * 16;
    const b = isect(m, pol(m, 100, ray), d, [d[0] + nv[0], d[1] + nv[1]]);
    const hgt = dist(d, b), sx = [h[0] + b[0] - d[0], h[1] + b[1] - d[1]], o = isect(m, b, d, h);
    const wn = wedge(n, g, d), wm = wedge(m, h, b), wb = wedge(b, d, m);
    const body = pg(pen) + pg([d, h, sx, b]) + ln(m, b) +
      angleMark({ v: n, from: wn[0], to: wn[1], label: "108°", font: 12, r: 12 }) +
      angleMark({ v: m, from: wm[0], to: wm[1], label: "16°", font: 12, r: 24, labelAt: [m[0] + 40, m[1] + 22], leader: true }) +
      angleMark({ v: b, from: wb[0], to: wb[1], r: 16 }) +
      lab(g, 150, "ㄱ", 13) + lab(m, 45, "ㅁ", 13) + lab(n, 215, "ㄴ", 13) + lab(h, 15, "ㄹ", 13) + lab(d, 215, "ㄷ", 13) + lab(sx, 330, "ㅅ", 13) + lab(b, 270, "ㅂ", 13) + tx(o[0] - 12, o[1] - 6, "ㅇ", 12);
    return { svg: fig([...pen, sx, b, [m[0] + 60, m[1]]], 280, "직사각형과 정오각형을 붙인 도형", body, 22), hgt, side: s, b, d, m, o, h };
  })();
  put(171, 11, "직사각형과 정오각형을 겹치지 않게 붙인 도형에서 각 ㄷㅂㅇ",
    p("★Jump★ 다음 도형은 직사각형과 정오각형을 겹치지 않게 붙여 만든 것입니다. 각 ㄷㅂㅇ의 크기는 몇 도인가요?") + F11.svg,
    "34°",
    p("선분 ㄷㄹ과 선분 ㅁㅂ이 만나는 점이 ㅇ입니다. 삼각형 ㅁㄹㅇ에서 정오각형의 한 내각 각 ㅁㄹㄷ = 108°이고 각 ㄹㅁㅇ = 16°이므로 각 ㅁㅇㄹ = 180° − 108° − 16° = 56°입니다.") +
    p("각 ㄷㅇㅂ과 각 ㅁㅇㄹ은 맞꼭지각이므로 각 ㄷㅇㅂ = 56°입니다.") +
    p("삼각형 ㄷㅇㅂ에서 직사각형의 한 각 ㅇㄷㅂ = 90°이므로 각 ㄷㅂㅇ = 180° − 90° − 56° = 34°입니다."));

  // 12~14, 16 글 문제
  put(171, 12, "모든 변의 길이의 합이 30cm인 정육각형과 32cm인 정팔각형의 한 변 비교",
    p("동수는 모든 변의 길이의 합이 30cm인 정육각형을 가지고 있고 수빈이는 모든 변의 길이의 합이 32cm인 정팔각형을 가지고 있습니다. 한 변의 길이는 누가 얼마만큼 더 긴가요?"),
    "동수, 1cm",
    p("동수의 정육각형의 한 변은 30 ÷ 6 = 5(cm)입니다.") +
    p("수빈이의 정팔각형의 한 변은 32 ÷ 8 = 4(cm)입니다.") +
    p("따라서 동수가 5 − 4 = 1(cm) 더 깁니다."));

  put(171, 13, "한 변이 7cm인 정오각형과 한 변이 3cm인 정십각형의 모든 변의 길이의 합 비교",
    p("용기는 한 변이 7cm인 정오각형을 가지고 있고 수진이는 한 변이 3cm인 정십각형을 가지고 있습니다. 각자 가지고 있는 정다각형의 모든 변의 길이의 합은 누가 얼마만큼 더 긴가요?"),
    "용기, 5cm",
    p("용기의 정오각형의 모든 변의 길이의 합은 7 × 5 = 35(cm)입니다.") +
    p("수진이의 정십각형의 모든 변의 길이의 합은 3 × 10 = 30(cm)입니다.") +
    p("따라서 용기가 35 − 30 = 5(cm) 더 깁니다."));

  put(171, 14, "정십이각형의 한 변보다 3cm 긴 한 변을 가진 정이십각형의 모든 변의 길이의 합",
    p("용수는 모든 변의 길이의 합이 24cm인 정십이각형을 가지고 있고 연화는 정이십각형을 가지고 있는데 한 변의 길이가 용수가 가진 정십이각형의 한 변의 길이보다 3cm가 길다고 합니다. 연화가 가지고 있는 정이십각형의 모든 변의 길이의 합을 구하세요."),
    "100cm",
    p("용수의 정십이각형의 한 변은 24 ÷ 12 = 2(cm)입니다.") +
    p("연화의 정이십각형의 한 변은 2 + 3 = 5(cm)입니다.") +
    p("따라서 연화의 정이십각형의 모든 변의 길이의 합은 5 × 20 = 100(cm)입니다."));

  // 15. 정육각형 모양의 철사
  const F15 = (() => {
    const hx = cx([90, 80], 55, 6, 0); // 0°: 오른쪽 꼭짓점. 윗변 오른쪽 끝(60°)과 오른쪽 꼭짓점(0°) 사이의 변에 치수
    const body = pg(hx) + dashArc(hx[5], hx[0], 8) + tx((hx[5][0] + hx[0][0]) / 2 + 34, (hx[5][1] + hx[0][1]) / 2, "15 cm", 13);
    return fig([...hx, [hx[0][0] + 60, hx[0][1] - 36]], 260, "한 변이 15cm인 정육각형", body, 10);
  })();
  put(171, 15, "한 변이 15cm인 정육각형 철사를 펴서 만든 가장 큰 정십각형의 한 변",
    p("다음 정육각형 모양의 철사를 펼쳐서 가장 큰 정십각형을 만들면 한 변의 길이는 얼마인가요?") + F15,
    "9cm",
    p("정육각형 모양의 철사의 길이는 15 × 6 = 90(cm)입니다.") +
    p("이 철사를 모두 써서 정십각형을 만들어야 가장 크므로 한 변은 90 ÷ 10 = 9(cm)입니다."));

  put(171, 16, "조건을 모두 만족하는 두 정다각형의 꼭짓점의 수의 합",
    p("다음 조건을 모두 만족하는 두 정다각형 ㉠과 ㉡의 꼭짓점의 수의 합을 구하세요.") +
    `<div style="border:1.5px solid #222;border-radius:6px;padding:8px 14px;margin:8px auto;max-width:360px"><p style="margin:2px 0">• ㉠과 ㉡의 한 변의 길이는 같습니다.</p><p style="margin:2px 0">• ㉠의 모든 변의 길이의 합은 28cm이고 ㉡의 모든 변의 길이의 합은 40cm입니다.</p><p style="margin:2px 0">• ㉡이 ㉠보다 꼭짓점이 3개 많습니다.</p></div>`,
    "17개",
    p("두 정다각형의 한 변의 길이가 같으므로 변의 수의 차가 3개일 때 모든 변의 길이의 합의 차 40 − 28 = 12(cm)는 한 변의 길이의 3배입니다.") +
    p("따라서 한 변의 길이는 12 ÷ 3 = 4(cm)입니다.") +
    p("㉠의 변의 수는 28 ÷ 4 = 7(개), ㉡의 변의 수는 40 ÷ 4 = 10(개)이므로 꼭짓점의 수의 합은 7 + 10 = 17(개)입니다."));
})();

// 확인학습 17~32 조각 (분담 B). 저장소 파일로 이어 붙이기 전의 자기완결 IIFE.
(() => {
  "use strict";
  const R = window.HSE_ILPUM42 = window.HSE_ILPUM42 || {};
  // ---------- 계산 도우미 (화면 좌표: y 는 아래로, 각도는 수학 방향(오른쪽 0°, 반시계 +)) ----------
  const INK = "#222";
  const rad = d => d * Math.PI / 180;
  const nrm = d => ((d % 360) + 360) % 360;
  const fm = v => String(Math.round(v * 10) / 10);
  const pol = (c, r, deg) => [c[0] + r * Math.cos(rad(deg)), c[1] - r * Math.sin(rad(deg))];
  const dirOf = (a, b) => Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180 / Math.PI;
  const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  const isect = (p1, p2, p3, p4) => {
    const d = (p2[0] - p1[0]) * (p4[1] - p3[1]) - (p2[1] - p1[1]) * (p4[0] - p3[0]);
    const t = ((p3[0] - p1[0]) * (p4[1] - p3[1]) - (p3[1] - p1[1]) * (p4[0] - p3[0])) / d;
    return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
  };
  // 한 점 v 에서 p, q 방향 두 반직선 사이의 작은 각: [from, to] (반시계)
  const wedge = (v, p, q) => {
    const a = nrm(dirOf(v, p)), b = nrm(dirOf(v, q));
    return nrm(b - a) <= 180 ? [a, b] : [b, a];
  };
  // 변 A→B 위에 정n각형을 쌓는다. side=+1 이면 A→B 로 갈 때 화면에서 왼쪽, -1 이면 오른쪽. 꼭짓점 순서: A, B, …
  const onEdge = (A, B, n, side) => {
    const s = dist(A, B), ap = s / (2 * Math.tan(Math.PI / n)), Rr = s / (2 * Math.sin(Math.PI / n));
    const d = [(B[0] - A[0]) / s, (B[1] - A[1]) / s];
    const nv = side > 0 ? [d[1], -d[0]] : [-d[1], d[0]];
    const m = mid(A, B), C = [m[0] + nv[0] * ap, m[1] + nv[1] * ap];
    const a0 = Math.atan2(A[1] - C[1], A[0] - C[0]), a1 = Math.atan2(B[1] - C[1], B[0] - C[0]);
    let st = a1 - a0; st = Math.atan2(Math.sin(st), Math.cos(st));
    return Array.from({ length: n }, (_, k) => [C[0] + Rr * Math.cos(a0 + k * st), C[1] + Rr * Math.sin(a0 + k * st)]);
  };
  // 중심 c, 외접원 반지름 r 인 정n각형. 꼭짓점은 start 도에서 시작해 시계 방향(화면)으로.
  const regular = (c, r, n, start) => Array.from({ length: n }, (_, k) => pol(c, r, start - k * 360 / n));
  const bbox = (pts, m) => {
    const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
    const x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
    return [x0, y0, Math.max(...xs) + m - x0, Math.max(...ys) + m - y0];
  };

  // ---------- 각 표시 (figure-kit.js 의 angleMark 와 같은 규칙: 꼭짓점 중심, 두 변 위, 반시계 from→to) ----------
  const tsize = (label, font) => {
    let width = 0;
    for (const ch of String(label)) width += /[0-9]/.test(ch) ? 0.56 : ch === "°" ? 0.42 : /[A-Za-z]/.test(ch) ? 0.58 : /[.,·×+\-−=]/.test(ch) ? 0.5 : 1;
    return { w: width * font, h: font * 0.86 };
  };
  const ktext = (x, y, label, font = 11, id = "") => `<text x="${fm(x)}" y="${fm(y + font * 0.36)}" text-anchor="middle" font-size="${font}" font-weight="400" fill="${INK}" stroke="none"${id ? ` data-angle-label="${id}"` : ""}>${label}</text>`;
  const arcD = (v, r, from, to) => {
    const span = nrm(to - from) || 360, a = pol(v, r, from), b = pol(v, r, from + span);
    return `M${fm(a[0])} ${fm(a[1])}A${fm(r)} ${fm(r)} 0 ${span > 180 ? 1 : 0} 0 ${fm(b[0])} ${fm(b[1])}`;
  };
  const fitDist = (size, from, to, pad) => {
    const span = nrm(to - from) || 360, half = span / 2;
    if (half >= 90) return 0;
    const need = [from, from + span].map(d => (size.w / 2) * Math.abs(Math.sin(rad(d))) + (size.h / 2) * Math.abs(Math.cos(rad(d))) + pad);
    return Math.max(...need) / Math.sin(rad(half));
  };
  const angleMark = ({ v, from, to, label = "", font = 11, r = null, labelAt = null, leader = false, minR = 13, gap = 2.5, pad = 2, width = 0.9 }) => {
    const span = nrm(to - from) || 360, size = tsize(label, font), midDeg = from + span / 2;
    const dir = [Math.cos(rad(midDeg)), -Math.sin(rad(midDeg))];
    const ext = (size.w / 2) * Math.abs(dir[0]) + (size.h / 2) * Math.abs(dir[1]);
    const fit = label ? fitDist(size, from, from + span, pad) : 0;
    let radius = r, distance = 0;
    if (!label || labelAt) radius = radius ?? 16;
    else { const base = radius ?? Math.max(minR, 16); distance = Math.max(base + gap + ext, fit); radius = radius ?? Math.max(base, distance - ext - gap); }
    const id = [v[0], v[1], nrm(from), nrm(from) + span].map(fm).join("_");
    const spec = `{"id":"${id}","vx":${fm(v[0])},"vy":${fm(v[1])},"from":${fm(nrm(from))},"to":${fm(nrm(from) + span)}${labelAt ? ',"out":true' : ""}}`;
    let out = `<path d="${arcD(v, radius, from, from + span)}" fill="none" stroke="${INK}" stroke-width="${width}" stroke-linecap="round" data-angle='${spec}'/>`;
    if (label) {
      const at = labelAt || [v[0] + distance * dir[0], v[1] + distance * dir[1]];
      if (labelAt && leader) {
        const st = pol(v, radius + 1.5, from + span / 2), dx = st[0] - at[0], dy = st[1] - at[1], len = Math.hypot(dx, dy) || 1;
        const reach = Math.min(size.w / 2 / (Math.abs(dx) / len || 1e-9), size.h / 2 / (Math.abs(dy) / len || 1e-9)) + 1.5;
        if (len > reach + 3) out += `<path d="M${fm(at[0] + dx / len * reach)} ${fm(at[1] + dy / len * reach)}L${fm(st[0])} ${fm(st[1])}" fill="none" stroke="${INK}" stroke-width=".7" stroke-linecap="round"/>`;
      }
      out += ktext(at[0], at[1], label, font, id);
    }
    return out;
  };
  const rightMark = (v, a, b, size = 8) => {
    const p1 = pol(v, size, a), p3 = pol(v, size, b), p2 = [p1[0] + p3[0] - v[0], p1[1] + p3[1] - v[1]];
    return `<path d="M${fm(p1[0])} ${fm(p1[1])}L${fm(p2[0])} ${fm(p2[1])}L${fm(p3[0])} ${fm(p3[1])}" fill="none" stroke="${INK}" stroke-width=".9" stroke-linejoin="miter"/>`;
  };

  // ---------- 그림 도우미 ----------
  const p = s => `<p>${s}</p>`;
  const sv = (vb, max, label, body) => `<svg viewBox="${Array.isArray(vb) ? vb.map(fm).join(" ") : vb}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const P = a => a.map(q => fm(q[0]) + "," + fm(q[1])).join(" ");
  const pg = (a, w = 1.4) => `<polygon points="${P(a)}" stroke="#222" stroke-width="${w}" fill="none"/>`;
  const pl = (a, w = 1.4, dash = "") => `<polyline points="${P(a)}" stroke="#222" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const ln = (a, b, w = 1.4, dash = "") => `<line x1="${fm(a[0])}" y1="${fm(a[1])}" x2="${fm(b[0])}" y2="${fm(b[1])}" stroke="#222" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const tx = (x, y, s, fs = 14) => `<text x="${fm(x)}" y="${fm(y + fs * 0.36)}" font-size="${fs}" text-anchor="middle" fill="#111" stroke="none" font-weight="400">${s}</text>`;
  const lab = (q, deg, s, off = 12, fs = 14) => { const a = pol(q, off, deg); return tx(a[0], a[1], s, fs); };
  const dot = (q, r = 2.2) => `<circle cx="${fm(q[0])}" cy="${fm(q[1])}" r="${r}" fill="#222" stroke="none"/>`;
  // 길이 표시용 점선 호: A, B 사이를 center 반대 쪽(또는 off 부호 방향)으로 부풀린다.
  const dashArc = (A, B, off) => {
    const m = mid(A, B), d = [B[0] - A[0], B[1] - A[1]], l = Math.hypot(d[0], d[1]);
    const nv = [d[1] / l, -d[0] / l], c = [m[0] + nv[0] * off * 2, m[1] + nv[1] * off * 2];
    return `<path d="M${fm(A[0])} ${fm(A[1])}Q${fm(c[0])} ${fm(c[1])} ${fm(B[0])} ${fm(B[1])}" stroke="#222" stroke-width=".9" stroke-dasharray="3 2.5" fill="none"/>`;
  };
  // 쌓은 정다각형들의 바깥 둘레(한 번만 나오는 변)
  const outlineEdges = polys => {
    const key = (a, b) => [a, b].map(q => fm(q[0]) + "_" + fm(q[1])).sort().join("|");
    const count = new Map(), edges = [];
    for (const poly of polys) for (let i = 0; i < poly.length; i += 1) {
      const a = poly[i], b = poly[(i + 1) % poly.length], k = key(a, b);
      count.set(k, (count.get(k) || 0) + 1); edges.push([a, b, k]);
    }
    return edges.filter(e => count.get(e[2]) === 1);
  };


  // ===================== 확인학습 17~32 (PDF 172·173쪽, 인쇄 183·184쪽) =====================
  const HOLD_REASON = "원문 그림·정답을 더 확인해야 합니다.";
  const put = (pdfPage, no, name, prompt, answer, solution, extra) => {
    R[`4-2i-u6-p${pdfPage}-practice-${no}`] = Object.assign({ unit: 6, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, prompt, answer, solution }, extra || {});
  };
  // 꼭짓점 바깥쪽(중심에서 멀어지는 방향) 이름표
  const outLab = (c, q, s, off = 13, fs = 13) => lab(q, dirOf(c, q), s, off, fs);
  const sqPath = (x, y, s) => [[x, y], [x + s, y], [x + s, y + s], [x, y + s]];

  // 17
  put(172, 17, "끈으로 정십이각형을 만들고 남은 끈의 길이",
    p("길이가 48cm인 끈이 있다. 이 끈으로 정십이각형을 만들고 남은 끈의 길이를 재어 보았더니 만든 도형의 네 변의 길이의 합과 같았다. 남은 끈의 길이는 몇 cm인가요?"),
    "12cm",
    p("정십이각형의 한 변의 길이를 □cm라 하면 정십이각형을 만드는 데 쓴 끈은 □×12(cm)이고, 남은 끈은 네 변의 길이의 합인 □×4(cm)입니다.") +
    p("□×12 + □×4 = □×16 = 48이므로 □ = 48 ÷ 16 = 3(cm)입니다.") + p("따라서 남은 끈의 길이는 3 × 4 = 12(cm)입니다."));

  // 18
  {
    const c = [110, 105], v = regular(c, 80, 8, 67.5); // v0=ㅇ v1=ㅅ v2=ㅂ v3=ㅁ v4=ㄹ v5=ㄷ v6=ㄴ v7=ㄱ
    const nm = ["ㅇ", "ㅅ", "ㅂ", "ㅁ", "ㄹ", "ㄷ", "ㄴ", "ㄱ"], [O, , B, , , D] = v;
    const w = wedge(D, O, B);
    const body = pg(v, 1.4) + ln(D, O) + ln(O, B) + ln(D, B) + angleMark({ v: D, from: w[0], to: w[1], r: 20 }) + v.map((q, i) => outLab(c, q, nm[i])).join("");
    put(172, 18, "정팔각형에서 대각선 두 개가 이루는 각의 크기",
      p("오른쪽 그림과 같은 정팔각형에서 각 ㅇㄷㅂ의 크기를 구하여라.") + sv([0, 0, 220, 210], 240, "정팔각형 ㄱㄴㄷㄹㅁㅂㅅㅇ과 대각선 ㄷㅇ, ㄷㅂ, 변 아닌 선분 ㅇㅂ", body),
      "45°",
      p("정팔각형의 한 내각은 (8 − 2) × 180° ÷ 8 = 135°입니다.") +
      p("꼭짓점 ㄷ에서 다른 꼭짓점으로 그은 대각선들은 내각 135°를 6개의 같은 크기의 각으로 나눕니다. 한 각은 135° ÷ 6 = 22.5°입니다.") +
      p("각 ㅇㄷㅂ은 그 6개의 각 중 2개이므로 22.5° × 2 = 45°입니다."));
  }

  // 19
  {
    const f = (x, y) => [x * 0.4, y * 0.4];
    const G = f(345, 108), Nn = f(195, 170), D = f(345, 230), S = f(485, 165), Bp = f(600, 290), M = f(510, 435), Lr = f(355, 400);
    const w = wedge(Bp, S, G);
    const all = [G, Nn, D, S, Bp, M, Lr];
    const bb = bbox(all, 22);
    const body = pg([G, Nn, D, S]) + pg([D, Lr, M, Bp, S]) + ln(G, Bp) +
      angleMark({ v: Bp, from: w[0], to: w[1], r: 42 }) +
      outLab([136, 68], G, "ㄱ", 14, 16) + outLab([136, 68], Nn, "ㄴ", 14, 16) + lab(D, 200, "ㄷ", 14, 16) + lab(S, 70, "ㅅ", 14, 16) + outLab([176, 120], Bp, "ㅂ", 14, 16) + outLab([176, 120], M, "ㅁ", 14, 16) + outLab([176, 120], Lr, "ㄹ", 14, 16);
    put(172, 19, "마름모와 정오각형을 붙여 만든 도형에서 각 ㅅㅂㄱ의 크기",
      p("다음 그림은 마름모 ㄱㄴㄷㅅ과 정오각형 ㄷㄹㅁㅂㅅ의 한 변을 맞닿게 이어붙인 것이다. 각 ㄱㄴㄷ의 크기가 각 ㄴㄷㅅ의 크기의 <span style=\"display:inline-block;vertical-align:middle;text-align:center;line-height:1.1\"><span style=\"display:block;border-bottom:1px solid currentColor;padding:0 2px\">1</span><span style=\"display:block;padding:0 2px\">4</span></span>일 때 각 ㅅㅂㄱ의 크기를 구하여라.") +
      sv(bb, 280, "마름모 ㄱㄴㄷㅅ과 정오각형 ㄷㄹㅁㅂㅅ이 변 ㄷㅅ에서 맞닿아 있고 선분 ㄱㅂ이 그어진 그림", body),
      "18°",
      p("마름모에서 이웃한 두 각의 크기의 합은 180°입니다. (각 ㄱㄴㄷ) + (각 ㄴㄷㅅ) = 180°이고 각 ㄴㄷㅅ이 각 ㄱㄴㄷ의 4배이므로 각 ㄱㄴㄷ은 180° ÷ 5 = 36°입니다.") +
      p("마름모에서 마주 보는 각의 크기는 같으므로 각 ㄱㅅㄷ = 36°이고, 정오각형의 한 내각은 108°이므로 각 ㄷㅅㅂ = 108°입니다.") +
      p("각 ㄱㅅㅂ = 36° + 108° = 144°입니다. 마름모와 정오각형은 한 변의 길이가 같으므로 변 ㅅㄱ과 변 ㅅㅂ의 길이가 같고, 삼각형 ㄱㅅㅂ은 이등변삼각형입니다.") +
      p("따라서 각 ㅅㅂㄱ = (180° − 144°) ÷ 2 = 18°입니다."));
  }

  // 20
  {
    const sq = sqPath(14, 30, 80), h = regular([190, 70], 46, 6, 0);
    const body = pg(sq) + dashArc([94, 30], [94, 110], 6) + tx(122, 70, "12cm", 13) + pg(h);
    // 점선 호는 변 오른쪽 바깥으로 부풀린다.
    put(172, 20, "정사각형과 정육각형의 둘레가 같을 때 정육각형의 한 변",
      p("다음 정사각형과 정육각형은 모든 변의 길이의 합이 같다. 정육각형의 한 변은 몇 cm인가요?") + sv([0, 5, 250, 125], 290, "한 변이 12cm인 정사각형과 정육각형", body),
      "8cm",
      p("정사각형의 모든 변의 길이의 합은 12 × 4 = 48(cm)입니다.") + p("정육각형의 변은 6개이고 길이가 모두 같으므로 한 변의 길이는 48 ÷ 6 = 8(cm)입니다."));
  }

  // 21
  {
    const v = regular([60, 60], 50, 8, 67.5);
    put(172, 21, "정팔각형에서 그을 수 있는 대각선의 수",
      p("오른쪽 정팔각형에서 그을 수 있는 대각선은 모두 몇 개인가요?") + sv([0, 0, 120, 120], 130, "정팔각형", pg(v)),
      "20개",
      p("한 꼭짓점에서 그을 수 있는 대각선은 8 − 3 = 5(개)입니다.") + p("8개의 꼭짓점에서 5개씩 그으면 8 × 5 = 40(개)인데, 대각선 하나를 두 번씩 센 것이므로 40 ÷ 2 = 20(개)입니다."));
  }

  // 22
  put(172, 22, "대각선이 27개인 정다각형의 한 내각의 크기",
    p("대각선이 27개인 정다각형이 있다. 이 정다각형의 한 내각의 크기는 몇 도인가요?"),
    "140°",
    p("변이 □개인 다각형의 대각선의 수는 □ × (□ − 3) ÷ 2입니다. □ × (□ − 3) = 27 × 2 = 54이고, 9 × 6 = 54이므로 □ = 9입니다. 정구각형입니다.") +
    p("정구각형의 한 내각의 크기는 (9 − 2) × 180° ÷ 9 = 140°입니다."));

  // 23
  {
    const c = [100, 100], v = regular(c, 80, 6, 60); // v0 오른쪽 위, v1 오른쪽, v2 오른쪽 아래, v3 왼쪽 아래, v4 왼쪽, v5 왼쪽 위
    const A = v[5], Bq = v[0], BR = v[2], BL = v[3];
    const w1 = wedge(A, BL, BR), w2 = wedge(Bq, A, v[1]);
    const body = pg(v) + ln(A, BL) + ln(A, BR) +
      angleMark({ v: A, from: w1[0], to: w1[1], label: "㉯", font: 12, r: 30, labelAt: [A[0] + 18, A[1] + 56], leader: true }) +
      angleMark({ v: Bq, from: w2[0], to: w2[1], label: "㉮", font: 12, r: 18, labelAt: [Bq[0] - 28, Bq[1] + 24], leader: true });
    put(172, 23, "정육각형에서 대각선이 만드는 각의 크기",
      p("다음은 정육각형이다. ㉮와 ㉯의 크기를 각각 구하여라.") + sv([-10, 0, 220, 200], 250, "정육각형과 두 대각선, 각 ㉮, ㉯", body),
      "㉮ 120°, ㉯ 30°",
      p("정육각형의 한 내각은 (6 − 2) × 180° ÷ 6 = 120°이므로 ㉮ = 120°입니다.") +
      p("왼쪽 위 꼭짓점에서 그은 대각선은 내각 120°를 30°씩 4개의 각으로 나눕니다. 이웃한 세 꼭짓점이 이루는 삼각형은 꼭지각이 120°인 이등변삼각형이어서 밑각이 (180° − 120°) ÷ 2 = 30°이기 때문입니다.") +
      p("㉯는 그 중 1개이므로 30°입니다."));
  }

  // 24
  put(172, 24, "팔각형·십육각형·이십사각형의 대각선의 수의 합",
    p("다음 각각의 다각형에서 그을 수 있는 대각선의 수를 모두 더하면 몇 개인지 구하여라.") +
    `<div style="display:inline-block;border:1px solid #222;border-radius:3px;padding:6px 14px;margin:4px 0">• 팔각형 &nbsp;&nbsp; • 십육각형 &nbsp;&nbsp; • 이십사각형</div>`,
    "376개",
    p("변이 □개인 다각형의 대각선의 수는 □ × (□ − 3) ÷ 2입니다.") +
    p("팔각형: 8 × 5 ÷ 2 = 20(개), 십육각형: 16 × 13 ÷ 2 = 104(개), 이십사각형: 24 × 21 ÷ 2 = 252(개)입니다.") + p("따라서 20 + 104 + 252 = 376(개)입니다."));

  // 25
  put(173, 25, "16개의 선분으로 둘러싸인 정다각형의 대각선의 수",
    p("16개의 선분으로 둘러싸인 정다각형에는 대각선이 모두 몇 개 있는지 구하여라."),
    "104개",
    p("16개의 선분으로 둘러싸인 정다각형은 정십육각형입니다.") + p("한 꼭짓점에서 그을 수 있는 대각선은 16 − 3 = 13(개)이므로 대각선은 모두 16 × 13 ÷ 2 = 104(개)입니다."));

  // 26
  put(173, 26, "대각선의 수가 27개인 정다각형의 한 변의 길이",
    p("대각선의 수가 27개인 정다각형의 모든 변의 길이의 합이 72cm일 때, 이 정다각형의 한 변의 길이는 몇 cm인가요?"),
    "8cm",
    p("대각선이 27개인 정다각형은 □ × (□ − 3) ÷ 2 = 27에서 □ × (□ − 3) = 54이므로 □ = 9, 즉 정구각형입니다.") +
    p("정구각형의 변은 9개이고 길이가 모두 같으므로 한 변의 길이는 72 ÷ 9 = 8(cm)입니다."));

  // 27
  put(173, 27, "대각선의 개수가 54개인 정다각형의 한 내각의 크기",
    p("대각선의 개수가 54개인 정다각형의 한 내각의 크기를 구하여라."),
    "150°",
    p("□ × (□ − 3) ÷ 2 = 54에서 □ × (□ − 3) = 108이고, 12 × 9 = 108이므로 □ = 12, 즉 정십이각형입니다.") +
    p("정십이각형의 한 내각의 크기는 (12 − 2) × 180° ÷ 12 = 150°입니다."));

  // 28
  {
    const v = regular([60, 60], 50, 10, 90 - 18);
    put(173, 28, "십각형에서 그을 수 있는 대각선의 개수",
      p("다음 도형에서 그을 수 있는 대각선의 개수는 모두 몇 개인가요?") + sv([0, 0, 120, 120], 150, "십각형", pg(v)),
      "35개",
      p("도형은 변이 10개인 십각형입니다. 한 꼭짓점에서 그을 수 있는 대각선은 10 − 3 = 7(개)이므로 모두 10 × 7 ÷ 2 = 35(개)입니다."));
  }

  // 29
  {
    const c = [100, 100], v = regular(c, 80, 6, 90); // v0 위, v1 오른쪽 위, v2 오른쪽 아래, v3 아래, v4 왼쪽 아래, v5 왼쪽 위
    const UL = v[5], UR = v[1], LL = v[4];
    const wa = wedge(UL, UR, LL), wb = wedge(UR, v[0], UL);
    const body = pg(v) + ln(UL, UR) + ln(LL, UR) +
      angleMark({ v: UL, from: wa[0], to: wa[1], label: "㉠", font: 12, r: 16, labelAt: [UL[0] + 20, UL[1] + 26], leader: true }) +
      angleMark({ v: UR, from: wb[0], to: wb[1], label: "㉡", font: 12, r: 22, labelAt: [UR[0] - 40, UR[1] - 8], leader: true });
    put(173, 29, "정육각형의 한 점에서 그은 대각선으로 생긴 두 각의 크기의 차",
      p("다음 그림과 같이 정육각형의 한 점에서 대각선을 그었다. ㉠과 ㉡의 크기의 차를 구하여라.") + sv([0, 5, 200, 200], 230, "정육각형과 대각선, 각 ㉠, ㉡", body),
      "60°",
      p("정육각형의 한 내각은 120°입니다. 위쪽 꼭짓점과 양옆 두 꼭짓점이 이루는 삼각형은 꼭지각이 120°인 이등변삼각형이므로 밑각은 (180° − 120°) ÷ 2 = 30°이고, ㉡ = 30°입니다.") +
      p("왼쪽 위 꼭짓점에서 정육각형의 한 내각 120° 중 그 삼각형의 밑각 30°를 뺀 ㉠ = 120° − 30° = 90°입니다.") +
      p("따라서 ㉠과 ㉡의 크기의 차는 90° − 30° = 60°입니다."));
  }

  // 30
  {
    const c = [110, 100], v = regular(c, 80, 6, 90), T = v[0], Nn = v[1], Gg = v[4];
    const w = wedge(Nn, T, Gg);
    const body = pg(v) + ln(Gg, Nn) + dashArc(T, Nn, 7) + tx((T[0] + Nn[0]) / 2 + 22, (T[1] + Nn[1]) / 2 - 22, "4cm", 13) +
      angleMark({ v: Nn, from: w[0], to: w[1], label: "60°", font: 12, r: 18, labelAt: [Nn[0] - 36, Nn[1] - 2] }) +
      lab(Nn, 0, "ㄴ", 14) + lab(Gg, 180, "ㄱ", 14);
    put(173, 30, "정육각형의 대각선의 길이",
      p("다음 도형은 정육각형이다. 대각선 ㄱㄴ의 길이는 몇 cm인지 구하여라.") + sv([0, 0, 230, 200], 260, "한 변이 4cm인 정육각형과 대각선 ㄱㄴ", body),
      "8cm",
      p("정육각형의 중심과 꼭짓점을 이으면 한 변이 4cm인 정삼각형 6개가 만들어지므로 중심에서 각 꼭짓점까지의 길이는 모두 4cm입니다.") +
      p("대각선 ㄱㄴ은 중심을 지나므로 길이는 4 + 4 = 8(cm)입니다."));
  }

  // 31 (보류)
  {
    const c = [100, 90], v = regular(c, 70, 6, 60); // v0 ㅂ, v1 ㅁ, v2 ㄹ, v3 ㄷ, v4 ㄴ, v5 ㄱ
    const [Bq, M, Rr, D, Nn, G] = v;
    const body = pg(v) + ln(G, D) + ln(Bq, Rr) + ln(G, Rr) + ln(Bq, D) + ln(Nn, M) +
      lab(G, 140, "ㄱ", 12) + lab(Bq, 40, "ㅂ", 12) + lab(M, 0, "ㅁ", 13) + lab(Rr, -40, "ㄹ", 12) + lab(D, -140, "ㄷ", 12) + lab(Nn, 180, "ㄴ", 13);
    put(173, 31, "정육각형에서 모든 대각선의 길이의 합",
      p("오른쪽과 같은 정육각형에서 선분 ㄱㄴ과 선분 ㄱㄷ의 길이의 합은 5cm이다. 이 정육각형에 그을 수 있는 모든 대각선의 길이의 합은 몇 cm인지 구하여라.") + sv([0, 0, 200, 180], 230, "정육각형과 대각선 5개", body),
      "30cm",
      p("정육각형에 그을 수 있는 대각선은 모두 9개입니다. 이 중 6개는 짧은 대각선(선분 ㄱㄷ과 길이가 같음)이고, 3개는 중심을 지나는 긴 대각선입니다.") +
      p("정육각형의 중심에서 각 꼭짓점까지의 길이는 한 변의 길이와 같으므로 긴 대각선의 길이는 한 변의 길이의 2배입니다.") +
      p("따라서 모든 대각선의 길이의 합은 (짧은 대각선 6개) + (긴 대각선 3개) = 6 × (선분 ㄱㄷ) + 3 × 2 × (선분 ㄱㄴ) = 6 × (선분 ㄱㄴ + 선분 ㄱㄷ) = 6 × 5 = 30(cm)입니다."));
  }

  // 32
  {
    const s = 110, Nn = [20, 130], u = [s * Math.cos(rad(56)), -s * Math.sin(rad(56))];
    const Dd = [Nn[0] + s, Nn[1]], Rr = [Nn[0] + 2 * s, Nn[1]], G = add(Nn, u), Bq = add(Dd, u), M = add(Rr, u);
    const wB = wedge(Bq, Nn, Rr), wM = wedge(M, Bq, Rr);
    const body = pg([G, Nn, Rr, M]) + ln(Bq, Dd) + ln(Bq, Nn) + ln(Bq, Rr) +
      angleMark({ v: Bq, from: wB[0], to: wB[1], r: 20 }) +
      angleMark({ v: M, from: wM[0], to: wM[1], label: "56°", font: 12, r: 18, labelAt: [M[0] - 40, M[1] + 16] }) +
      lab(G, 90, "ㄱ", 12) + lab(Bq, 90, "ㅂ", 12) + lab(M, 40, "ㅁ", 12) + lab(Nn, -140, "ㄴ", 12) + lab(Dd, -90, "ㄷ", 12) + lab(Rr, -50, "ㄹ", 12);
    put(173, 32, "합동인 마름모 두 개를 붙인 도형에서 각 ㄴㅂㄹ의 크기",
      p("모양과 크기가 같은 2개의 마름모를 그림과 같이 겹치지 않게 붙여 놓았다. 각 ㄴㅂㄹ의 크기를 구하여라.") + sv([-5, 15, 335, 150], 360, "마름모 ㄱㄴㄷㅂ과 마름모 ㅂㄷㄹㅁ을 붙인 평행사변형과 선분 ㅂㄴ, ㅂㄷ, ㅂㄹ", body),
      "90°",
      p("마름모 ㅂㄷㄹㅁ에서 마주 보는 각의 크기가 같으므로 각 ㅂㄷㄹ = 각 ㅂㅁㄹ = 56°입니다.") +
      p("삼각형 ㅂㄷㄹ은 마름모의 두 변이므로 변 ㄷㅂ과 변 ㄷㄹ의 길이가 같은 이등변삼각형입니다. 각 ㄷㅂㄹ = (180° − 56°) ÷ 2 = 62°입니다.") +
      p("마름모 ㄱㄴㄷㅂ에서 각 ㄱㄴㄷ = 56°이므로 각 ㄴㄷㅂ = 180° − 56° = 124°이고, 삼각형 ㄷㄴㅂ도 이등변삼각형이므로 각 ㄷㅂㄴ = (180° − 124°) ÷ 2 = 28°입니다.") +
      p("따라서 각 ㄴㅂㄹ = 28° + 62° = 90°입니다."));
  }
})();

(() => {
  "use strict";
  const root = window;
  const R = root.HSE_ILPUM42 = root.HSE_ILPUM42 || {};

  // ---------- 계산 도우미 (화면 좌표: y 는 아래로, 각도는 수학 방향(오른쪽 0°, 반시계 +)) ----------
  const INK = "#222";
  const rad = d => d * Math.PI / 180;
  const nrm = d => ((d % 360) + 360) % 360;
  const fm = v => String(Math.round(v * 10) / 10);
  const pol = (c, r, deg) => [c[0] + r * Math.cos(rad(deg)), c[1] - r * Math.sin(rad(deg))];
  const dirOf = (a, b) => Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180 / Math.PI;
  const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  const isect = (p1, p2, p3, p4) => {
    const d = (p2[0] - p1[0]) * (p4[1] - p3[1]) - (p2[1] - p1[1]) * (p4[0] - p3[0]);
    const t = ((p3[0] - p1[0]) * (p4[1] - p3[1]) - (p3[1] - p1[1]) * (p4[0] - p3[0])) / d;
    return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
  };
  // 한 점 v 에서 p, q 방향 두 반직선 사이의 작은 각: [from, to] (반시계)
  const wedge = (v, p, q) => {
    const a = nrm(dirOf(v, p)), b = nrm(dirOf(v, q));
    return nrm(b - a) <= 180 ? [a, b] : [b, a];
  };
  // 변 A→B 위에 정n각형을 쌓는다. side=+1 이면 A→B 로 갈 때 화면에서 왼쪽, -1 이면 오른쪽. 꼭짓점 순서: A, B, …
  const onEdge = (A, B, n, side) => {
    const s = dist(A, B), ap = s / (2 * Math.tan(Math.PI / n)), Rr = s / (2 * Math.sin(Math.PI / n));
    const d = [(B[0] - A[0]) / s, (B[1] - A[1]) / s];
    const nv = side > 0 ? [d[1], -d[0]] : [-d[1], d[0]];
    const m = mid(A, B), C = [m[0] + nv[0] * ap, m[1] + nv[1] * ap];
    const a0 = Math.atan2(A[1] - C[1], A[0] - C[0]), a1 = Math.atan2(B[1] - C[1], B[0] - C[0]);
    let st = a1 - a0; st = Math.atan2(Math.sin(st), Math.cos(st));
    return Array.from({ length: n }, (_, k) => [C[0] + Rr * Math.cos(a0 + k * st), C[1] + Rr * Math.sin(a0 + k * st)]);
  };
  // 중심 c, 외접원 반지름 r 인 정n각형. 꼭짓점은 start 도에서 시작해 시계 방향(화면)으로.
  const regular = (c, r, n, start) => Array.from({ length: n }, (_, k) => pol(c, r, start - k * 360 / n));
  const bbox = (pts, m) => {
    const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
    const x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
    return [x0, y0, Math.max(...xs) + m - x0, Math.max(...ys) + m - y0];
  };

  // ---------- 각 표시 (figure-kit.js 의 angleMark 와 같은 규칙: 꼭짓점 중심, 두 변 위, 반시계 from→to) ----------
  const tsize = (label, font) => {
    let width = 0;
    for (const ch of String(label)) width += /[0-9]/.test(ch) ? 0.56 : ch === "°" ? 0.42 : /[A-Za-z]/.test(ch) ? 0.58 : /[.,·×+\-−=]/.test(ch) ? 0.5 : 1;
    return { w: width * font, h: font * 0.86 };
  };
  const ktext = (x, y, label, font = 11, id = "") => `<text x="${fm(x)}" y="${fm(y + font * 0.36)}" text-anchor="middle" font-size="${font}" font-weight="400" fill="${INK}" stroke="none"${id ? ` data-angle-label="${id}"` : ""}>${label}</text>`;
  const arcD = (v, r, from, to) => {
    const span = nrm(to - from) || 360, a = pol(v, r, from), b = pol(v, r, from + span);
    return `M${fm(a[0])} ${fm(a[1])}A${fm(r)} ${fm(r)} 0 ${span > 180 ? 1 : 0} 0 ${fm(b[0])} ${fm(b[1])}`;
  };
  const fitDist = (size, from, to, pad) => {
    const span = nrm(to - from) || 360, half = span / 2;
    if (half >= 90) return 0;
    const need = [from, from + span].map(d => (size.w / 2) * Math.abs(Math.sin(rad(d))) + (size.h / 2) * Math.abs(Math.cos(rad(d))) + pad);
    return Math.max(...need) / Math.sin(rad(half));
  };
  const angleMark = ({ v, from, to, label = "", font = 11, r = null, labelAt = null, leader = false, minR = 13, gap = 2.5, pad = 2, width = 0.9 }) => {
    const span = nrm(to - from) || 360, size = tsize(label, font), midDeg = from + span / 2;
    const dir = [Math.cos(rad(midDeg)), -Math.sin(rad(midDeg))];
    const ext = (size.w / 2) * Math.abs(dir[0]) + (size.h / 2) * Math.abs(dir[1]);
    const fit = label ? fitDist(size, from, from + span, pad) : 0;
    let radius = r, distance = 0;
    if (!label || labelAt) radius = radius ?? 16;
    else { const base = radius ?? Math.max(minR, 16); distance = Math.max(base + gap + ext, fit); radius = radius ?? Math.max(base, distance - ext - gap); }
    const id = [v[0], v[1], nrm(from), nrm(from) + span].map(fm).join("_");
    const spec = `{"id":"${id}","vx":${fm(v[0])},"vy":${fm(v[1])},"from":${fm(nrm(from))},"to":${fm(nrm(from) + span)}${labelAt ? ',"out":true' : ""}}`;
    let out = `<path d="${arcD(v, radius, from, from + span)}" fill="none" stroke="${INK}" stroke-width="${width}" stroke-linecap="round" data-angle='${spec}'/>`;
    if (label) {
      const at = labelAt || [v[0] + distance * dir[0], v[1] + distance * dir[1]];
      if (labelAt && leader) {
        const st = pol(v, radius + 1.5, from + span / 2), dx = st[0] - at[0], dy = st[1] - at[1], len = Math.hypot(dx, dy) || 1;
        const reach = Math.min(size.w / 2 / (Math.abs(dx) / len || 1e-9), size.h / 2 / (Math.abs(dy) / len || 1e-9)) + 1.5;
        if (len > reach + 3) out += `<path d="M${fm(at[0] + dx / len * reach)} ${fm(at[1] + dy / len * reach)}L${fm(st[0])} ${fm(st[1])}" fill="none" stroke="${INK}" stroke-width=".7" stroke-linecap="round"/>`;
      }
      out += ktext(at[0], at[1], label, font, id);
    }
    return out;
  };
  const rightMark = (v, a, b, size = 8) => {
    const p1 = pol(v, size, a), p3 = pol(v, size, b), p2 = [p1[0] + p3[0] - v[0], p1[1] + p3[1] - v[1]];
    return `<path d="M${fm(p1[0])} ${fm(p1[1])}L${fm(p2[0])} ${fm(p2[1])}L${fm(p3[0])} ${fm(p3[1])}" fill="none" stroke="${INK}" stroke-width=".9" stroke-linejoin="miter"/>`;
  };

  // ---------- 그림 도우미 ----------
  const p = s => `<p>${s}</p>`;
  const sv = (vb, max, label, body) => `<svg viewBox="${Array.isArray(vb) ? vb.map(fm).join(" ") : vb}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const P = a => a.map(q => fm(q[0]) + "," + fm(q[1])).join(" ");
  const pg = (a, w = 1.4) => `<polygon points="${P(a)}" stroke="#222" stroke-width="${w}" fill="none"/>`;
  const pl = (a, w = 1.4, dash = "") => `<polyline points="${P(a)}" stroke="#222" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const ln = (a, b, w = 1.4, dash = "") => `<line x1="${fm(a[0])}" y1="${fm(a[1])}" x2="${fm(b[0])}" y2="${fm(b[1])}" stroke="#222" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const tx = (x, y, s, fs = 14) => `<text x="${fm(x)}" y="${fm(y + fs * 0.36)}" font-size="${fs}" text-anchor="middle" fill="#111" stroke="none" font-weight="400">${s}</text>`;
  const lab = (q, deg, s, off = 12, fs = 14) => { const a = pol(q, off, deg); return tx(a[0], a[1], s, fs); };
  const dot = (q, r = 2.2) => `<circle cx="${fm(q[0])}" cy="${fm(q[1])}" r="${r}" fill="#222" stroke="none"/>`;
  // 길이 표시용 점선 호: A, B 사이를 center 반대 쪽(또는 off 부호 방향)으로 부풀린다.
  const dashArc = (A, B, off) => {
    const m = mid(A, B), d = [B[0] - A[0], B[1] - A[1]], l = Math.hypot(d[0], d[1]);
    const nv = [d[1] / l, -d[0] / l], c = [m[0] + nv[0] * off * 2, m[1] + nv[1] * off * 2];
    return `<path d="M${fm(A[0])} ${fm(A[1])}Q${fm(c[0])} ${fm(c[1])} ${fm(B[0])} ${fm(B[1])}" stroke="#222" stroke-width=".9" stroke-dasharray="3 2.5" fill="none"/>`;
  };
  // 쌓은 정다각형들의 바깥 둘레(한 번만 나오는 변)

  // ---------- 확인학습 33~48 (PDF 174~175쪽, 인쇄 185~186쪽) ----------
  const GRP = "확인학습";
  const put = (pdfPage, no, name, prompt, answer, solution, extra) => {
    R[`4-2i-u6-p${pdfPage}-practice-${no}`] = Object.assign({ unit: 6, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${no}`, section: "practice", group: GRP, name, prompt, answer, solution }, extra || {});
  };
  const L = (q, dx, dy, s, fs = 12) => tx(q[0] + dx, q[1] + dy, s, fs);
  const dsh = "4 3";
  const box = (inner) => `<div style="border:1px solid #222;border-radius:6px;padding:6px 12px;margin:8px 0;text-align:center">${inner}</div>`;

  // 33
  {
    const g = [30, 20], r = [140, 20], n = [30, 130], d = [140, 130], o = [85, 75];
    const body = pg([g, n, d, r]) + ln(g, d) + ln(n, r) + dashArc(n, o, -9) + L(o, -8, -7, "ㅁ") + L(g, -9, -7, "ㄱ") + L(r, 9, -7, "ㄹ") + L(n, -9, 9, "ㄴ") + L(d, 9, 9, "ㄷ") + tx(98, 112, "5cm", 12);
    put(174, 33, "정사각형의 두 대각선의 길이의 합",
      p("오른쪽 정사각형 ㄱㄴㄷㄹ의 두 대각선의 길이의 합을 구하세요.") + sv([-2, 0, 176, 156], 180, "두 대각선을 그은 정사각형", body),
      "20cm",
      p("정사각형의 두 대각선은 길이가 같고 서로 다른 대각선을 이등분합니다.") + p("선분 ㅁㄴ이 5cm이므로 대각선 ㄴㄹ은 5 × 2 = 10(cm)이고 대각선 ㄱㄷ도 10cm입니다.") + p("두 대각선의 길이의 합은 10 + 10 = 20(cm)입니다."));
  }

  // 34
  put(174, 34, "대각선의 성질로 사각형 고르기",
    p("다음에 해당하는 사각형을 모두 골라 쓰세요.") + box("사다리꼴 &nbsp; 평행사변형 &nbsp; 마름모<br>직사각형 &nbsp; 정사각형") +
    p("(1) 두 대각선의 길이가 같은 사각형") + p("(2) 두 대각선이 서로 수직으로 만나는 사각형") + p("(3) 두 대각선이 서로 다른 대각선을 이등분하는 사각형") + p("(4) 대각선이 사각형의 내각을 이등분하는 사각형"),
    "(1) 직사각형, 정사각형 (2) 마름모, 정사각형 (3) 평행사변형, 마름모, 직사각형, 정사각형 (4) 마름모, 정사각형",
    p("(1) 두 대각선의 길이가 같은 사각형은 직사각형, 정사각형입니다.") + p("(2) 두 대각선이 서로 수직으로 만나는 사각형은 마름모, 정사각형입니다.") +
    p("(3) 두 대각선이 서로 다른 대각선을 이등분하는 사각형은 평행사변형, 마름모, 직사각형, 정사각형입니다.") + p("(4) 대각선이 내각을 이등분하는 사각형은 마름모, 정사각형입니다. 직사각형은 대각선이 내각을 이등분하지 않습니다."));

  // 35
  {
    const tn = Math.tan(rad(18)), W = 280, n = [30, 80], rr = [30 + W, 80], g = [30 + W / 2, 80 - W / 2 * tn], d = [30 + W / 2, 80 + W / 2 * tn];
    const body = pg([n, g, rr, d]) + ln(n, rr) +
      angleMark({ v: n, from: 342, to: 378, r: 40 }) +
      angleMark({ v: rr, from: 162, to: 180, label: "18°", font: 12, r: 44, labelAt: [rr[0] - 8, g[1] - 22], leader: true }) +
      angleMark({ v: d, from: dirOf(d, rr), to: dirOf(d, n), r: 17 }) +
      L(n, -10, 0, "ㄴ") + L(rr, 11, 0, "ㄹ") + L(g, 0, -10, "ㄱ") + L(d, 0, 11, "ㄷ");
    put(174, 35, "마름모의 두 내각의 크기의 차",
      p("사각형 ㄱㄴㄷㄹ은 마름모이다. 각 ㄱㄴㄷ과 각 ㄴㄷㄹ의 크기의 차는 몇 도인가요?") + sv([-4, -14, 344, 162], 340, "대각선 ㄴㄹ을 그은 마름모", body),
      "108°",
      p("마름모의 대각선은 내각을 이등분하므로 각 ㄱㄹㄴ = 각 ㄴㄹㄷ = 18°이고, 각 ㄱㄹㄷ = 18° × 2 = 36°입니다.") +
      p("마름모는 마주 보는 각의 크기가 같으므로 각 ㄱㄴㄷ = 36°입니다.") +
      p("이웃한 두 각의 크기의 합은 180°이므로 각 ㄴㄷㄹ = 180° − 36° = 144°입니다.") + p("따라서 각 ㄱㄴㄷ과 각 ㄴㄷㄹ의 크기의 차는 144° − 36° = 108°입니다."));
  }

  // 36
  {
    const a = [20, 20], b = [180, 20], c = [180, 115], dd = [20, 115], o = [100, 67.5];
    const body = pg([a, b, c, dd]) + ln(a, c, 1.1, dsh) + ln(dd, b, 1.1, dsh) + dashArc(o, c, 7) +
      `<path d="M146 78Q166 64 194 62" fill="none" stroke="#222" stroke-width=".9"/>` + tx(215, 62, "11cm", 12);
    put(174, 36, "직사각형의 두 대각선의 길이의 합",
      p("다음 도형은 직사각형이다. 이 직사각형의 두 대각선의 길이의 합을 구하세요.") + sv([0, 0, 244, 135], 270, "두 대각선을 그은 직사각형", body),
      "44cm",
      p("직사각형의 두 대각선은 길이가 같고 서로 다른 대각선을 이등분합니다.") + p("대각선의 반이 11cm이므로 대각선 한 개의 길이는 11 × 2 = 22(cm)입니다.") + p("두 대각선의 길이의 합은 22 × 2 = 44(cm)입니다."));
  }

  // 37
  {
    const c = [80, 82], v = regular(c, 70, 7, 90);
    put(174, 37, "칠각형의 대각선의 개수",
      p("다음 그림에 그을 수 있는 대각선의 개수를 구하세요.") + sv([0, 0, 160, 160], 170, "정칠각형", pg(v)),
      "14개",
      p("칠각형의 한 꼭짓점에서 그을 수 있는 대각선은 7 − 3 = 4(개)입니다.") + p("꼭짓점이 7개이므로 7 × 4 = 28이고, 대각선마다 두 번씩 센 것이므로 28 ÷ 2 = 14(개)입니다."));
  }

  // 38
  put(174, 38, "대각선이 9개인 다각형 찾기",
    p("영빈이가 칠판에 다각형을 그렸다. 영빈이가 그린 다각형에 그을 수 있는 대각선이 9개라면 영빈이가 그린 다각형은 무엇인가요?"),
    "육각형",
    p("n각형의 대각선의 수는 n × (n − 3) ÷ 2입니다.") + p("육각형은 6 × 3 ÷ 2 = 9(개)이므로 영빈이가 그린 다각형은 육각형입니다."));

  // 39
  {
    const g = [30, 40], r = [90, 40], n = [30, 180], d = [90, 180], o = [60, 110];
    const body = pg([g, n, d, r]) + ln(g, d, 1.1, dsh) + ln(n, r, 1.1, dsh) + dashArc(g, r, 6) + tx(60, 22, "4cm", 12) + L(o, 9, 0, "ㅇ") +
      L(g, -9, -7, "ㄱ") + L(r, 9, -7, "ㄹ") + L(n, -9, 9, "ㄴ") + L(d, 9, 9, "ㄷ");
    put(174, 39, "직사각형의 두 대각선의 길이의 합",
      p("오른쪽 그림은 직사각형에 대각선을 모두 그은 것이다. 삼각형 ㄱㅇㄹ의 세 변의 길이의 합이 14cm일 때 그은 두 대각선의 길이의 합을 구하세요.") + sv([0, 8, 120, 192], 130, "대각선을 모두 그은 직사각형", body),
      "20cm",
      p("직사각형의 두 대각선은 길이가 같고 서로 다른 대각선을 이등분하므로 선분 ㅇㄱ = 선분 ㅇㄹ입니다.") +
      p("삼각형 ㄱㅇㄹ의 세 변의 길이의 합이 14cm이고 변 ㄱㄹ이 4cm이므로 (선분 ㅇㄱ) + (선분 ㅇㄹ) = 14 − 4 = 10(cm)입니다.") +
      p("선분 ㅇㄱ = 선분 ㅇㄹ = 5cm이므로 대각선 한 개의 길이는 5 × 2 = 10(cm)입니다.") + p("두 대각선의 길이의 합은 10 + 10 = 20(cm)입니다."));
  }

  // 40
  {
    const g = [50, 20], r = [181, 20], n = [23, 87], d = [154, 87], o = [102, 53.5];
    const body = pg([g, r, d, n]) + ln(g, d, 1.1, dsh) + ln(n, r, 1.1, dsh) + dashArc(g, n, -8) + tx(10, 50, "6cm", 12) + L(o, 2, -8, "ㅇ") +
      L(g, -3, -9, "ㄱ") + L(r, 8, -8, "ㄹ") + L(n, -8, 9, "ㄴ") + L(d, 8, 9, "ㄷ");
    put(174, 40, "평행사변형의 대각선으로 만든 삼각형의 둘레",
      p("다음은 평행사변형에 대각선을 모두 그은 것이다. 두 대각선의 길이가 각각 10cm, 14cm일 때 삼각형 ㄱㄴㅇ의 세 변의 길이의 합을 구하세요.") + sv([-14, 0, 218, 108], 260, "대각선을 모두 그은 평행사변형", body),
      "18cm",
      p("평행사변형의 두 대각선은 서로 다른 대각선을 이등분하므로 선분 ㅇㄱ과 선분 ㅇㄴ은 각각 두 대각선의 길이의 반입니다.") +
      p("10 ÷ 2 = 5(cm), 14 ÷ 2 = 7(cm)이므로 (선분 ㅇㄱ) + (선분 ㅇㄴ) = 5 + 7 = 12(cm)입니다.") + p("변 ㄱㄴ이 6cm이므로 삼각형 ㄱㄴㅇ의 세 변의 길이의 합은 6 + 12 = 18(cm)입니다."));
  }

  // 41
  {
    const o = [90, 90], g = [90, 10], d = [90, 170], n = [30, 90], r = [150, 90];
    const body = pg([g, n, d, r]) + ln(g, d, 1.1, dsh) + ln(n, r, 1.1, dsh) + dashArc(g, n, -8) + tx(18, 36, "5cm", 12) + L(o, 10, -8, "ㅇ") +
      L(g, 0, -9, "ㄱ") + L(n, -10, 0, "ㄴ") + L(r, 10, 0, "ㄹ") + L(d, 0, 10, "ㄷ");
    put(175, 41, "마름모의 대각선으로 만든 삼각형의 둘레",
      p("다음은 마름모에 대각선을 모두 그은 것이다. 그은 두 대각선의 길이의 합이 14cm이고 차가 2cm이다. 삼각형 ㄱㄴㄹ의 세 변의 길이의 합을 구하세요.") + sv([-8, -8, 188, 198], 190, "대각선을 모두 그은 마름모", body),
      "16cm",
      p("풀이 기준: 그림에서 세로 대각선 ㄱㄷ이 가로 대각선 ㄴㄹ보다 깁니다.") +
      p("두 대각선의 길이의 합이 14cm, 차가 2cm이므로 긴 대각선은 (14 + 2) ÷ 2 = 8(cm), 짧은 대각선은 (14 − 2) ÷ 2 = 6(cm)입니다. 따라서 선분 ㄴㄹ = 6cm입니다.") +
      p("마름모는 네 변의 길이가 같으므로 선분 ㄱㄹ = 선분 ㄱㄴ = 5cm입니다.") + p("삼각형 ㄱㄴㄹ의 세 변의 길이의 합은 5 + 5 + 6 = 16(cm)입니다."));
  }

  // 42
  {
    const g = [50, 20], r = [90, 20], n = [50, 169], d = [90, 169], o = [70, 94.5];
    const body = pg([g, r, d, n]) + ln(g, d, 1.1, dsh) + ln(n, r, 1.1, dsh) + L(o, 10, -4, "ㅇ") +
      angleMark({ v: o, from: dirOf(o, n), to: dirOf(o, d), label: "30°", font: 12, r: 20, labelAt: [22, 128], leader: true }) +
      angleMark({ v: r, from: 180, to: dirOf(r, n), label: "㉠", font: 12, r: 18, labelAt: [75, 36] }) +
      angleMark({ v: r, from: dirOf(r, n), to: 270, label: "㉡", font: 12, r: 30, labelAt: [116, 60], leader: true }) +
      L(g, -9, -7, "ㄱ") + L(r, 9, -7, "ㄹ") + L(n, -9, 9, "ㄴ") + L(d, 9, 9, "ㄷ");
    put(175, 42, "직사각형의 대각선이 이루는 두 각의 차",
      p("오른쪽은 직사각형에 두 대각선을 그은 것이다. 각 ㉠과 각 ㉡의 각도의 차는 몇 도인가요?") + sv([0, 0, 150, 190], 150, "두 대각선을 그은 직사각형", body),
      "60°",
      p("직사각형의 두 대각선은 길이가 같고 서로 다른 대각선을 이등분하므로 선분 ㅇㄹ = 선분 ㅇㄷ입니다.") +
      p("각 ㄹㅇㄷ = 180° − 30° = 150°이므로 이등변삼각형 ㅇㄹㄷ에서 각 ㉡ = (180° − 150°) ÷ 2 = 15°입니다.") +
      p("각 ㄱㄹㄷ = 90°이므로 각 ㉠ = 90° − 15° = 75°입니다.") + p("각 ㉠과 각 ㉡의 차는 75° − 15° = 60°입니다."));
  }

  // 43
  {
    const c = [100, 80], s = 60, v = { g: pol(c, s, 120), b: pol(c, s, 60), m: pol(c, s, 0), r: pol(c, s, -60), d: pol(c, s, -120), n: pol(c, s, 180) };
    const body = pg([v.g, v.n, v.d, v.r, v.m, v.b]) + ln(v.g, v.d, 1.1, dsh) + dashArc(v.g, v.n, -7) + tx(26, 42, "4cm", 12) +
      L(v.g, -4, -9, "ㄱ") + L(v.b, 4, -9, "ㅂ") + L(v.m, 11, 0, "ㅁ") + L(v.r, 4, 10, "ㄹ") + L(v.d, -4, 10, "ㄷ") + L(v.n, -11, 0, "ㄴ");
    put(175, 43, "정육각형의 모든 대각선의 길이의 합",
      p("다음 정육각형에서 대각선 ㄱㄷ의 길이는 약 6.9cm이다. 이 정육각형에서 그을 수 있는 모든 대각선의 길이의 합을 구하세요.") + sv([10, 8, 180, 150], 200, "대각선 ㄱㄷ을 그은 정육각형", body),
      "65.4cm",
      p("정육각형에 그을 수 있는 대각선은 6 × 3 ÷ 2 = 9(개)입니다.") +
      p("길이가 가장 긴 대각선 3개는 정육각형을 6개의 정삼각형으로 나누는 선이므로 한 변의 2배인 4 × 2 = 8(cm)입니다.") +
      p("나머지 대각선 6개는 대각선 ㄱㄷ과 길이가 같은 약 6.9cm입니다.") + p("따라서 모든 대각선의 길이의 합은 8 × 3 + 6.9 × 6 = 24 + 41.4 = 65.4(cm)입니다."));
  }

  // 44
  {
    const V = [225, 48], TR = [592, 100], Rr = [725, 325], BR = [585, 525], BL = [178, 525], Ll = [35, 300], M = [370, 527];
    const circ = (q, s) => `<circle cx="${q[0]}" cy="${q[1]}" r="30" fill="#fff" stroke="#222" stroke-width="3"/>` + `<text x="${q[0]}" y="${q[1] + 10}" text-anchor="middle" font-size="30" font-weight="400" fill="#111" stroke="none">${s}</text>`;
    const arr = d => `<path d="${d}" fill="none" stroke="#222" stroke-width="3"/>`;
    const body = `<polygon points="${P([V, TR, Rr, BR, BL, Ll])}" stroke="#222" stroke-width="3.6" fill="none"/>` +
      [BL, M, BR, Rr].map(q => `<line x1="${V[0]}" y1="${V[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#222" stroke-width="3.6"/>`).join("") +
      arr("M158 232Q165 190 205 182") + arr("M268 360Q262 310 296 296") + arr("M385 362Q382 318 412 298") + arr("M498 262Q480 235 490 212") +
      circ([148, 268], "㉠") + circ([268, 392], "㉡") + circ([412, 396], "㉢") + circ([535, 300], "㉣");
    put(175, 44, "대각선이 아닌 선분 찾기",
      p("다음 도형에서 대각선이 아닌 것을 찾으세요.") + sv([0, 20, 760, 530], 250, "한 꼭짓점에서 선분을 그은 육각형", body),
      "㉡",
      p("대각선은 이웃하지 않은 두 꼭짓점을 이은 선분입니다.") +
      p("㉠, ㉢, ㉣이 가리키는 선분은 꼭짓점과 꼭짓점을 이었지만, ㉡이 가리키는 선분은 꼭짓점이 아닌 변 위의 점과 이었으므로 대각선이 아닙니다."));
  }

  // 45~48 사각형 가~마 (격자 한 칸 = 20)
  {
    const c = 20, X = (i, j) => [i * c, j * c];
    const A = [X(1, 4), X(2, 2), X(3, 1), X(4, 4)], B = [X(5, 1), X(7, 1), X(7, 4), X(5, 4)], C = [X(9, 1), X(10, 3), X(9, 5), X(8, 3)], D = [X(11, 2), X(13, 2), X(13, 4), X(11, 4)], E = [X(14, 1), X(16, 1), X(17, 4), X(15, 4)];
    let grid = "";
    for (let i = 0; i <= 18; i += 1) grid += `<line x1="${i * c}" y1="0" x2="${i * c}" y2="116" stroke="#222" stroke-width=".5" stroke-dasharray="3 2.5"/>`;
    for (let j = 0; j <= 5; j += 1) grid += `<line x1="0" y1="${j * c}" x2="360" y2="${j * c}" stroke="#222" stroke-width=".5" stroke-dasharray="3 2.5"/>`;
    grid += `<line x1="0" y1="116" x2="360" y2="116" stroke="#222" stroke-width=".5" stroke-dasharray="3 2.5"/>`;
    const body = grid + [A, B, C, D, E].map(a => pg(a, 1.5)).join("") + tx(58, 70, "가", 13) + tx(120, 64, "나", 13) + tx(180, 60, "다", 13) + tx(250, 70, "라", 13) + tx(317, 50, "마", 13);
    const fig = sv([-4, -4, 368, 124], 460, "격자 위의 사각형 가, 나, 다, 라, 마", body);
    const head = p("※ 다음 사각형을 보고 물음에 답하시오.") + fig;
    const note = p("격자 위에서 읽으면 가는 네 변의 길이가 모두 다른 사각형, 나는 가로 2칸·세로 3칸인 직사각형, 다는 두 대각선이 2칸·4칸인 마름모, 라는 한 변이 2칸인 정사각형, 마는 평행사변형입니다.");
    put(175, 45, "두 대각선의 길이가 같은 사각형 찾기", head + p("두 대각선의 길이가 같은 사각형을 모두 찾으세요."), "나, 라",
      note + p("두 대각선의 길이가 같은 사각형은 직사각형인 나와 정사각형인 라입니다. (가는 두 대각선의 길이가 다르고, 다 마름모와 마 평행사변형은 두 대각선의 길이가 다릅니다.)"));
    put(175, 46, "두 대각선이 서로 수직으로 만나는 사각형 찾기", head + p("두 대각선이 서로 수직으로 만나는 사각형을 모두 찾으세요."), "다, 라",
      note + p("두 대각선이 서로 수직으로 만나는 사각형은 마름모인 다와 정사각형인 라입니다."));
    put(175, 47, "두 대각선의 길이가 같고 서로 수직인 사각형 찾기", head + p("두 대각선의 길이가 같고 서로 수직으로 만나는 사각형을 모두 찾으세요."), "라",
      note + p("두 대각선의 길이가 같은 사각형은 나, 라이고 그중 두 대각선이 수직으로 만나는 사각형은 정사각형인 라뿐입니다."));
    put(175, 48, "두 대각선이 내각을 이등분하는 사각형 찾기", head + p("두 대각선이 사각형의 내각을 이등분하는 사각형을 모두 찾으세요."), "다, 라",
      note + p("대각선이 내각을 이등분하는 사각형은 마름모인 다와 정사각형인 라입니다. 직사각형인 나는 대각선이 내각을 이등분하지 않습니다."));
  }
})();

// 2026-12-20: 일품 4-2 · 6단원 다각형 — 확인학습 49~62번(교재 PDF 176~177쪽, 인쇄 187~188쪽): 모양 덮기·칠교.
// 키: 4-2i-u6-p{교재 PDF 쪽}-practice-{번호}. 그림은 한 변을 1(=s)로 놓은 좌표를 계산해 그린다(덮는 방법은 변이 맞물리도록 컴퓨터로 빈틈·겹침 없음을 확인한 값).
(() => {
  "use strict";
  const R = window.HSE_ILPUM42 = window.HSE_ILPUM42 || {};
  const SOL = {"t49":{"cells":20,"v":6,"pieces":[{"t":"rh","poly":[[0.5,0.866],[1.5,0.866],[2,0],[1,0]]},{"t":"hex","poly":[[2,1.732],[3,1.732],[3.5,0.866],[3,0],[2,0],[1.5,0.866]]},{"t":"trap","poly":[[5,0],[3,0],[3.5,0.866],[4.5,0.866]]},{"t":"trap","poly":[[6,1.732],[5,0],[4.5,0.866],[5,1.732]]},{"t":"trap","poly":[[0,1.732],[2,1.732],[1.5,0.866],[0.5,0.866]]},{"t":"trap","poly":[[3,1.732],[5,1.732],[4.5,0.866],[3.5,0.866]]}]},"t50a":[{"t":"tri","poly":[[0.5,0.866],[1.5,0.866],[1,0]]},{"t":"tri","poly":[[1,0],[1.5,0.866],[2,0]]},{"t":"trap","poly":[[3,1.732],[2,0],[1.5,0.866],[2,1.732]]},{"t":"trap","poly":[[0,1.732],[2,1.732],[1.5,0.866],[0.5,0.866]]}],"t50b":[{"t":"tri","poly":[[0.5,0.866],[1.5,0.866],[1,0]]},{"t":"rh","poly":[[2.5,0.866],[1.5,0.866],[1,0],[2,0]]},{"t":"rh","poly":[[0,1.732],[1,1.732],[1.5,0.866],[0.5,0.866]]},{"t":"trap","poly":[[1,1.732],[3,1.732],[2.5,0.866],[1.5,0.866]]}],"t53":{"cells":9,"v":3,"pieces":[{"t":"trap","poly":[[1.5,-2.598],[0.5,-0.866],[1.5,-0.866],[2,-1.732]]},{"t":"trap","poly":[[3,0],[2,-1.732],[1.5,-0.866],[2,0]]},{"t":"trap","poly":[[0,0],[2,0],[1.5,-0.866],[0.5,-0.866]]}]},"t55min":{"cells":10,"v":3,"pieces":[{"t":"rh","poly":[[-0.5,0.866],[0.5,0.866],[1,0],[0,0]]},{"t":"hex","poly":[[-0.5,2.598],[0.5,2.598],[1,1.732],[0.5,0.866],[-0.5,0.866],[-1,1.732]]},{"t":"rh","poly":[[1,3.464],[0,3.464],[-0.5,2.598],[0.5,2.598]]}]},"t55max":{"cells":10,"v":10,"pieces":[{"t":"tri","poly":[[-0.5,0.866],[0.5,0.866],[0,0]]},{"t":"tri","poly":[[0,0],[0.5,0.866],[1,0]]},{"t":"tri","poly":[[-1,1.732],[0,1.732],[-0.5,0.866]]},{"t":"tri","poly":[[-0.5,0.866],[0,1.732],[0.5,0.866]]},{"t":"tri","poly":[[0,1.732],[1,1.732],[0.5,0.866]]},{"t":"tri","poly":[[-1,1.732],[-0.5,2.598],[0,1.732]]},{"t":"tri","poly":[[-0.5,2.598],[0.5,2.598],[0,1.732]]},{"t":"tri","poly":[[0,1.732],[0.5,2.598],[1,1.732]]},{"t":"tri","poly":[[-0.5,2.598],[0,3.464],[0.5,2.598]]},{"t":"tri","poly":[[0,3.464],[1,3.464],[0.5,2.598]]}]},"t56b":{"cells":16,"v":5,"pieces":[{"t":"tri","poly":[[0,0],[0.5,0.866],[1,0]]},{"t":"hex","poly":[[1,1.732],[2,1.732],[2.5,0.866],[2,0],[1,0],[0.5,0.866]]},{"t":"trap","poly":[[4,0],[2,0],[2.5,0.866],[3.5,0.866]]},{"t":"trap","poly":[[4,1.732],[5,0],[4,0],[3.5,0.866]]},{"t":"trap","poly":[[2,1.732],[4,1.732],[3.5,0.866],[2.5,0.866]]}]},"t57":{"cells":14,"v":5,"pieces":[{"t":"tri","poly":[[-0.5,0.866],[0.5,0.866],[0,0]]},{"t":"hex","poly":[[-0.5,2.598],[0.5,2.598],[1,1.732],[0.5,0.866],[-0.5,0.866],[-1,1.732]]},{"t":"tri","poly":[[-2,3.464],[-1,3.464],[-1.5,2.598]]},{"t":"trap","poly":[[0.5,2.598],[-1.5,2.598],[-1,3.464],[0,3.464]]},{"t":"trap","poly":[[0,3.464],[2,3.464],[1.5,2.598],[0.5,2.598]]}]},"t58":{"cells":6,"v":2,"pieces":[{"t":"trap","poly":[[3.5,1.866],[1.5,1.866],[2,2.732],[3,2.732]]},{"t":"trap","poly":[[3.5,3.598],[4.5,1.866],[3.5,1.866],[3,2.732]]}]},"t59":{"cells":27,"v":7,"pieces":[{"t":"hex","poly":[[0,1.732],[1,1.732],[1.5,0.866],[1,0],[0,0],[-0.5,0.866]]},{"t":"trap","poly":[[3,0],[1,0],[1.5,0.866],[2.5,0.866]]},{"t":"trap","poly":[[-0.5,0.866],[-1.5,2.598],[-0.5,2.598],[0,1.732]]},{"t":"trap","poly":[[2.5,2.598],[1.5,0.866],[1,1.732],[1.5,2.598]]},{"t":"trap","poly":[[3.5,0.866],[1.5,0.866],[2,1.732],[3,1.732]]},{"t":"trap","poly":[[-0.5,2.598],[1.5,2.598],[1,1.732],[0,1.732]]},{"t":"trap","poly":[[4,1.732],[2,1.732],[2.5,2.598],[3.5,2.598]]}]},"t59tris":[[[3,0],[2.5,0.866],[3.5,0.866]],[[3.5,0.866],[3,1.732],[4,1.732]],[[4,1.732],[3.5,2.598],[4.5,2.598]]],"t60min":{"cells":36,"v":10,"pieces":[{"t":"rh","poly":[[-0.866,1.5],[-0.866,0.5],[-1.732,0],[-1.732,1]]},{"t":"hex","poly":[[0,0],[0,-1],[-0.866,-1.5],[-1.732,-1],[-1.732,0],[-0.866,0.5]]},{"t":"hex","poly":[[0.866,1.5],[0.866,0.5],[0,0],[-0.866,0.5],[-0.866,1.5],[0,2]]},{"t":"rh","poly":[[0.866,-1.5],[0,-1],[-0.866,-1.5],[0,-2]]},{"t":"hex","poly":[[1.732,0],[1.732,-1],[0.866,-1.5],[0,-1],[0,0],[0.866,0.5]]},{"t":"tri","poly":[[0.866,1.5],[1.732,1],[0.866,0.5]]},{"t":"trap","poly":[[0.866,0.5],[2.598,1.5],[2.598,0.5],[1.732,0]]},{"t":"hex","poly":[[3.464,0],[3.464,-1],[2.598,-1.5],[1.732,-1],[1.732,0],[2.598,0.5]]},{"t":"trap","poly":[[3.464,2],[3.464,0],[2.598,0.5],[2.598,1.5]]},{"t":"tri","poly":[[3.464,-1],[3.464,-2],[2.598,-1.5]]}]},"t60max":{"cells":36,"v":36,"pieces":[{"t":"tri","poly":[[-0.866,1.5],[-0.866,0.5],[-1.732,1]]},{"t":"tri","poly":[[-1.732,1],[-0.866,0.5],[-1.732,0]]},{"t":"tri","poly":[[-0.866,0.5],[-0.866,-0.5],[-1.732,0]]},{"t":"tri","poly":[[-1.732,0],[-0.866,-0.5],[-1.732,-1]]},{"t":"tri","poly":[[-0.866,-0.5],[-0.866,-1.5],[-1.732,-1]]},{"t":"tri","poly":[[0,2],[0,1],[-0.866,1.5]]},{"t":"tri","poly":[[-0.866,1.5],[0,1],[-0.866,0.5]]},{"t":"tri","poly":[[0,1],[0,0],[-0.866,0.5]]},{"t":"tri","poly":[[-0.866,0.5],[0,0],[-0.866,-0.5]]},{"t":"tri","poly":[[0,0],[0,-1],[-0.866,-0.5]]},{"t":"tri","poly":[[-0.866,-0.5],[0,-1],[-0.866,-1.5]]},{"t":"tri","poly":[[0,-1],[0,-2],[-0.866,-1.5]]},{"t":"tri","poly":[[0,2],[0.866,1.5],[0,1]]},{"t":"tri","poly":[[0.866,1.5],[0.866,0.5],[0,1]]},{"t":"tri","poly":[[0,1],[0.866,0.5],[0,0]]},{"t":"tri","poly":[[0.866,0.5],[0.866,-0.5],[0,0]]},{"t":"tri","poly":[[0,0],[0.866,-0.5],[0,-1]]},{"t":"tri","poly":[[0.866,-0.5],[0.866,-1.5],[0,-1]]},{"t":"tri","poly":[[0,-1],[0.866,-1.5],[0,-2]]},{"t":"tri","poly":[[0.866,1.5],[1.732,1],[0.866,0.5]]},{"t":"tri","poly":[[1.732,1],[1.732,0],[0.866,0.5]]},{"t":"tri","poly":[[0.866,0.5],[1.732,0],[0.866,-0.5]]},{"t":"tri","poly":[[1.732,0],[1.732,-1],[0.866,-0.5]]},{"t":"tri","poly":[[0.866,-0.5],[1.732,-1],[0.866,-1.5]]},{"t":"tri","poly":[[2.598,1.5],[2.598,0.5],[1.732,1]]},{"t":"tri","poly":[[1.732,1],[2.598,0.5],[1.732,0]]},{"t":"tri","poly":[[2.598,0.5],[2.598,-0.5],[1.732,0]]},{"t":"tri","poly":[[1.732,0],[2.598,-0.5],[1.732,-1]]},{"t":"tri","poly":[[2.598,-0.5],[2.598,-1.5],[1.732,-1]]},{"t":"tri","poly":[[3.464,2],[3.464,1],[2.598,1.5]]},{"t":"tri","poly":[[2.598,1.5],[3.464,1],[2.598,0.5]]},{"t":"tri","poly":[[3.464,1],[3.464,0],[2.598,0.5]]},{"t":"tri","poly":[[2.598,0.5],[3.464,0],[2.598,-0.5]]},{"t":"tri","poly":[[3.464,0],[3.464,-1],[2.598,-0.5]]},{"t":"tri","poly":[[2.598,-0.5],[3.464,-1],[2.598,-1.5]]},{"t":"tri","poly":[[3.464,-1],[3.464,-2],[2.598,-1.5]]}]},"t61":{"cells":35,"v":9,"pieces":[{"t":"rh","poly":[[-0.5,0.866],[0.5,0.866],[1,0],[0,0]]},{"t":"hex","poly":[[1,1.732],[2,1.732],[2.5,0.866],[2,0],[1,0],[0.5,0.866]]},{"t":"hex","poly":[[-0.5,2.598],[0.5,2.598],[1,1.732],[0.5,0.866],[-0.5,0.866],[-1,1.732]]},{"t":"rh","poly":[[2.5,2.598],[2,1.732],[2.5,0.866],[3,1.732]]},{"t":"hex","poly":[[1,3.464],[2,3.464],[2.5,2.598],[2,1.732],[1,1.732],[0.5,2.598]]},{"t":"hex","poly":[[-0.5,4.33],[0.5,4.33],[1,3.464],[0.5,2.598],[-0.5,2.598],[-1,3.464]]},{"t":"trap","poly":[[3.5,4.33],[2.5,2.598],[2,3.464],[2.5,4.33]]},{"t":"tri","poly":[[-1.5,4.33],[-0.5,4.33],[-1,3.464]]},{"t":"trap","poly":[[0.5,4.33],[2.5,4.33],[2,3.464],[1,3.464]]}]},"t62":[{"t":"rh","poly":[[-0.5,0.866],[0.5,0.866],[1,0],[0,0]]},{"t":"hex","poly":[[1,1.732],[2,1.732],[2.5,0.866],[2,0],[1,0],[0.5,0.866]]},{"t":"tri","poly":[[2,0],[2.5,0.866],[3,0]]},{"t":"trap","poly":[[-1,1.732],[1,1.732],[0.5,0.866],[-0.5,0.866]]}]};
  const S3 = Math.sqrt(3), H = S3 / 2, SQ2 = Math.SQRT2, S2 = 2 * SQ2;
  const fm = v => String(Math.round(v * 10) / 10);
  const GRAY = "#e3e3e3", DARK = "#cfcfcf", ANS = "#ececec";
  const p = s => `<p>${s}</p>`;
  const sv = (vb, max, label, body) => `<svg viewBox="${vb.map(fm).join(" ")}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const P = a => a.map(q => fm(q[0]) + "," + fm(q[1])).join(" ");
  const tx = (x, y, s, fs = 12) => `<text x="${fm(x)}" y="${fm(y + fs * 0.36)}" font-size="${fs}" text-anchor="middle" fill="#111" stroke="none" font-weight="400">${s}</text>`;
  const mp = (pts, k, ox, oy) => pts.map(q => [ox + k * q[0], oy + k * q[1]]);
  const shift = (pts, c) => pts.map(q => [q[0] + c[0], q[1] + c[1]]);
  const cen = pts => [pts.reduce((a, q) => a + q[0], 0) / pts.length, pts.reduce((a, q) => a + q[1], 0) / pts.length];
  const rotP = (pts, deg, c = [0, 0]) => pts.map(q => { const a = deg * Math.PI / 180, x = q[0] - c[0], y = q[1] - c[1]; return [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]; });
  const gp = (pts, w = 1.4, fill = GRAY) => `<polygon points="${P(pts)}" stroke="#222" stroke-width="${w}" fill="${fill}"/>`;
  const bbox = (pts, m) => {
    const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
    const x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
    return [x0, y0, Math.max(...xs) + m - x0, Math.max(...ys) + m - y0];
  };
  // defs: [이름, 꼭짓점들(단위 좌표), 글자 위치?, 채움?]
  const drawSet = (defs, k, ox, oy, fs = 12, fill = GRAY, w = 1.3) => defs.map(d => {
    const pts = mp(d[1], k, ox, oy), c = d[2] ? [ox + k * d[2][0], oy + k * d[2][1]] : cen(pts);
    return gp(pts, w, d[3] || fill) + (d[0] ? tx(c[0], c[1], d[0], d[4] || fs) : "");
  }).join("");
  // 흰 바탕 도형: 여러 조각의 바깥 둘레만 굵은 선으로(안쪽 이음선은 그리지 않는다)
  const outline = (shapes, k, ox, oy, w = 1.6) => {
    const pts = shapes.map(s => mp(s, k, ox, oy));
    return pts.map(a => `<polygon points="${P(a)}" fill="#222" stroke="#222" stroke-width="${2 * w}" stroke-linejoin="round"/>`).join("") +
      pts.map(a => `<polygon points="${P(a)}" fill="#fff" stroke="#fff" stroke-width=".6"/>`).join("");
  };
  const arrowR = (x0, x1, y) => `<line x1="${x0}" y1="${y}" x2="${x1 - 5}" y2="${y}" stroke="#222" stroke-width="2"/><polygon points="${x1},${y} ${x1 - 8},${y - 5} ${x1 - 8},${y + 5}" fill="#222" stroke="none"/>`;

  // 한 변이 1인 모양 조각(중심 기준)
  const SHP = {
    hex: [[-1, 0], [-.5, -H], [.5, -H], [1, 0], [.5, H], [-.5, H]],
    thin: [[0, -Math.cos(Math.PI / 12)], [Math.sin(Math.PI / 12), 0], [0, Math.cos(Math.PI / 12)], [-Math.sin(Math.PI / 12), 0]],
    trap: [[-1, H / 2], [1, H / 2], [.5, -H / 2], [-.5, -H / 2]],
    sqr: [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]],
    par: [[-.75, H / 2], [.25, H / 2], [.75, -H / 2], [-.25, -H / 2]],
    tri: [[-.5, H / 2], [.5, H / 2], [0, -H / 2]]
  };
  const setBox = (k, ox, oy, w, h, defs, fs = 12) => `<rect x="${ox}" y="${oy}" width="${fm(w * k)}" height="${fm(h * k)}" rx="8" fill="none" stroke="#222" stroke-width="1.3"/>` +
    drawSet(defs.map(d => [d[0], shift(SHP[d[1]], d[2]), null, d[3], d[1] === "thin" ? fs - 4 : d[1] === "tri" ? fs - 2 : fs]), k, ox, oy, fs);
  const SET6 = [["가", "hex", [1.25, 1.15]], ["나", "thin", [2.95, 1.15]], ["다", "trap", [4.7, 1.15]], ["라", "sqr", [1.15, 3.1]], ["마", "par", [3.0, 3.1]], ["바", "tri", [4.7, 3.1]]];
  const SET5 = [["가", "hex", [1.25, 1.5], DARK], ["나", "trap", [3.55, .85], DARK], ["다", "tri", [5.3, .85], DARK], ["라", "sqr", [3.3, 2.3], DARK], ["마", "par", [5.1, 2.3], DARK]];
  const SET56 = [["가", "tri", [1.0, 1.0], DARK], ["나", "trap", [3.0, 1.0], DARK], ["다", "par", [5.0, 1.0], DARK], ["라", "thin", [1.0, 2.9], "#fff"], ["마", "sqr", [3.0, 2.9], DARK], ["바", "hex", [5.1, 2.9], "#f4f4f4"]];
  const NAMES = {
    A: { hex: "가", thin: "나", trap: "다", sq: "라", rh: "마", tri: "바" },
    B: { hex: "가", trap: "나", tri: "다", sq: "라", rh: "마" },
    C: { tri: "가", trap: "나", rh: "다", thin: "라", sq: "마", hex: "바" }
  };
  // 정답 그림: 조각 목록 [{t, poly}] (단위 좌표)
  const tiles = (list, names, k, ox, oy, fs = 11, fill = ANS) => list.map(pc => {
    const pts = mp(pc.poly, k, ox, oy), c = cen(pts), small = pc.t === "thin" || pc.t === "tri";
    return gp(pts, 1.3, fill) + (names && names[pc.t] ? tx(c[0], c[1], names[pc.t], small ? fs - 2 : fs) : "");
  }).join("");
  const allPts = list => list.flatMap(pc => pc.poly);
  const count = (list) => { const m = {}; list.forEach(pc => { m[pc.t] = (m[pc.t] || 0) + 1; }); return m; };
  const cntText = (list, names) => Object.entries(count(list)).map(([t, n]) => `${names[t]} ${n}개`).join(", ");
  const lat = (t, poly) => ({ t, poly });

  const put = (pdfPage, number, name, prompt, answer, solution, extra) => {
    R[`4-2i-u6-p${pdfPage}-practice-${number}`] = Object.assign({ unit: 6, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${number}`, section: "practice", group: "확인학습", name, prompt, answer, solution }, extra || {});
  };
  const frame = (list, k, m = 6) => { const b = bbox(allPts(list), 0); return { vb: [0, 0, b[2] * k + 2 * m, b[3] * k + 2 * m], ox: m - b[0] * k, oy: m - b[1] * k }; };
  const ansFig = (list, names, k, label, max, fs = 11) => { const f = frame(list, k); return sv(f.vb, max, label, tiles(list, names, k, f.ox, f.oy, fs)); };

  // ---------- 49 ----------
  const T49 = [[1, 0], [5, 0], [6, 2 * H], [0, 2 * H]];
  {
    const k = 22, bx = 4, by = 4, setW = 6.3 * k, tx0 = bx + setW + 22, ty0 = by + 4.1 * k / 2 - H * k;
    put(176, 49, "여섯 가지 모양 조각으로 사다리꼴 덮기",
      p("다음 모양 조각을 이용하여 오른쪽 사다리꼴을 빈틈없이 덮으세요. (단, 모양 조각은 여러 번 사용할 수 있습니다.)") +
      sv([0, 0, tx0 + 6 * k + 6, 4.1 * k + 10], 420, "여섯 가지 모양 조각과 덮을 사다리꼴", setBox(k, bx, by, 6.3, 4.1, SET6, 11) + outline([T49], k, tx0, ty0)),
      "풀이 참조",
      p("사다리꼴은 변의 길이가 위 4, 아래 6, 비스듬한 변 2이고 모든 각이 60° 또는 120°입니다. 정삼각형 바의 한 변을 1로 보면 이 사다리꼴은 바 20개의 넓이와 같습니다.") +
      p("정육각형 가 1개(바 6개), 사다리꼴 다 4개(바 12개), 마름모 마 1개(바 2개)를 변이 맞게 놓으면 6 + 12 + 2 = 20으로 빈틈없이 덮을 수 있습니다. 다른 방법도 있습니다."),
      { answerVisual: ansFig(SOL.t49.pieces, NAMES.A, 30, "여섯 가지 모양 조각 중 가, 다, 마로 덮은 사다리꼴", 330) });
  }
  // ---------- 50 ----------
  {
    const k = 40, bx = 4, by = 4, W = 6.3 * k;
    const T50 = [[1, 0], [2, 0], [3, 2 * H], [0, 2 * H]];
    const px = [10, 160], ty = by + 4.1 * 22 + 40;
    const head = `<line x1="4" y1="${ty - 28}" x2="296" y2="${ty - 28}" stroke="#222" stroke-width="1.6"/>` + tx(77, ty - 16, "방법 1", 12) + tx(227, ty - 16, "방법 2", 12) +
      `<line x1="4" y1="${ty - 6}" x2="296" y2="${ty - 6}" stroke="#222" stroke-width="1"/><line x1="150" y1="${ty - 28}" x2="150" y2="${ty + 96}" stroke="#222" stroke-width="1"/>` +
      `<line x1="4" y1="${ty + 96}" x2="296" y2="${ty + 96}" stroke="#222" stroke-width="1"/>`;
    put(176, 50, "여섯 가지 모양 조각으로 사다리꼴을 두 가지 방법으로 만들기",
      p("위의 모양 조각을 사용하여 두 가지 방법으로 사다리꼴을 만들어 보세요. (모양 조각은 49번의 모양 조각입니다.)") +
      sv([0, 0, 300, ty + 102], 380, "49번의 모양 조각과 만들 사다리꼴 두 개", setBox(22, 4, 4, 6.3, 4.1, SET6, 11) + head + outline([T50], k, 150 / 2 - 1.5 * k + 0, ty + 10) + outline([T50], k, 225 - 1.5 * k, ty + 10)),
      "풀이 참조 (예: 방법 1 - 다 2개, 바 2개 / 방법 2 - 마 2개, 다 1개, 바 1개)",
      p("사다리꼴은 위 1, 아래 3, 비스듬한 변 2이므로 정삼각형 바 8개와 넓이가 같습니다.") +
      p("방법 1: 사다리꼴 다 2개(바 6개)와 정삼각형 바 2개로 덮습니다. 방법 2: 마름모 마 2개(바 4개), 사다리꼴 다 1개(바 3개), 정삼각형 바 1개로 덮습니다. 이 밖의 방법도 모두 정답입니다."),
      { answerVisual: (() => {
        const kk = 36, f = (l) => tiles(l, NAMES.A, kk, 0, 0, 12);
        const a = SOL.t50a, b = SOL.t50b;
        return sv([0, 0, 300, 100], 380, "두 가지 방법으로 만든 사다리꼴", `<g transform="translate(10 12)">${tiles(a, NAMES.A, kk, 0, 0, 12)}</g><g transform="translate(160 12)">${tiles(b, NAMES.A, kk, 0, 0, 12)}</g>`) ;
      })() });
  }
  // ---------- 51, 54 칠교판 ----------
  const BOARD_51 = [["가", [[0, 0], [4, 4], [0, 8]]], ["나", [[0, 0], [8, 0], [4, 4]]], ["다", [[4, 4], [6, 2], [6, 6]]], ["라", [[6, 2], [8, 0], [8, 4], [6, 6]]],
    ["마", [[4, 4], [6, 6], [4, 8], [2, 6]]], ["바", [[0, 8], [2, 6], [4, 8]]], ["사", [[8, 4], [8, 8], [4, 8]]]];
  const BOARD_54 = [["가", [[0, 0], [8, 0], [4, 4]]], ["나", [[0, 0], [4, 4], [0, 8]]], ["다", [[6, 2], [8, 0], [8, 4], [6, 6]]], ["라", [[4, 4], [6, 2], [6, 6]]],
    ["마", [[4, 4], [6, 6], [4, 8], [2, 6]]], ["바", [[0, 8], [2, 6], [4, 8]]], ["사", [[8, 4], [8, 8], [4, 8]]]];
  const boardFrame = (k, ox, oy) => `<rect x="${ox}" y="${oy}" width="${8 * k}" height="${8 * k}" fill="none" stroke="#222" stroke-width="1.6"/>`;
  {
    const k = 15, ox = 6, oy = 6, bx = ox + 8 * k + 50;
    const body = boardFrame(k, ox, oy) + drawSet(BOARD_51, k, ox, oy, 12, GRAY, 1.1) + arrowR(ox + 8 * k + 12, ox + 8 * k + 38, oy + 4 * k) +
      `<rect x="${bx}" y="${oy - 2}" width="${8 * k + 4}" height="${8 * k + 4}" rx="12" fill="none" stroke="#222" stroke-width="1.3"/>`;
    // 한 변이 4√2 인 정사각형: 마름모 모양 해를 45° 돌려 바로 세운다
    const sol = [["다", [[0, 4], [2, 2], [2, 6]]], ["마", [[2, 2], [4, 0], [6, 2], [4, 4]]], ["라", [[4, 4], [2, 2], [2, 6], [4, 8]]], ["바", [[4, 4], [6, 2], [8, 4]]], ["사", [[4, 8], [8, 4], [4, 4]]]];
    const turned = sol.map(d => [d[0], rotP(d[1], 45, [4, 4])]);
    const kk = 24, sq = 4 * SQ2, off = 4 - sq / 2;
    const fig = sv([0, 0, sq * kk + 20, sq * kk + 20], 230, "다, 라, 마, 바, 사 다섯 조각으로 만든 정사각형", drawSet(turned.map(d => [d[0], d[1].map(q => [q[0] - off, q[1] - off])]), kk, 10, 10, 13, ANS, 1.4));
    put(176, 51, "칠교판 7조각 중 5조각으로 정사각형 만들기",
      p("다음 도형 판에서 5조각을 골라 정사각형을 만들어 보세요.") +
      sv([0, 0, bx + 8 * k + 10, 8 * k + 14], 400, "일곱 조각으로 나뉜 도형 판과 정사각형을 만들 빈 칸", body),
      "다, 라, 마, 바, 사 (그림 참조)",
      p("도형 판의 넓이를 64칸으로 보면 조각 가, 나, 다, 라, 마, 바, 사의 넓이는 각각 16, 16, 4, 8, 8, 4, 8칸입니다.") +
      p("5조각의 넓이의 합이 32칸이면 한 변이 4√2인 정사각형이 되므로, 큰 삼각형 가와 나를 뺀 다, 라, 마, 바, 사 5조각(4 + 8 + 8 + 4 + 8 = 32칸)을 사용합니다.") +
      p("한 변이 4√2인 정사각형의 오른쪽 위에 정사각형 마를 놓고, 그 아래에 작은 삼각형 바, 맨 아래에 삼각형 사, 왼쪽에 평행사변형 라와 작은 삼각형 다를 놓으면 정사각형이 됩니다."),
      { answerVisual: fig });
  }
  // ---------- 52 ----------
  {
    const k = 30, hx = [[1, 0], [.5, H], [-.5, H], [-1, 0], [-.5, -H], [.5, -H]];
    const circ = (x, y, s) => `<circle cx="${fm(x)}" cy="${fm(y)}" r="8" fill="none" stroke="#222" stroke-width="1"/>` + tx(x, y, s, 10);
    const boxY = 100, boxW = 330, boxH = 118;
    const thin = rotP(SHP.thin, 49);
    const body = outline([mp(hx, 1, 0, 0)], k, 255, 50) +
      `<rect x="6" y="${boxY}" width="${boxW}" height="${boxH}" rx="8" fill="none" stroke="#222" stroke-width="1.3"/>` +
      circ(24, boxY + 20, "㉠") + gp(mp(SHP.tri, 36, 90, boxY + 34), 1.3, DARK) +
      circ(190, boxY + 20, "㉡") + gp(mp(thin, 36, 260, boxY + 38), 1.3, "#fff") +
      circ(24, boxY + 76, "㉢") + gp(mp(SHP.sqr, 36, 90, boxY + 84), 1.3, DARK) +
      circ(190, boxY + 76, "㉣") + gp(mp(SHP.trap, 36, 260, boxY + 88), 1.3, DARK);
    const hexSix = [0, 1, 2, 3, 4, 5].map(i => lat("tri", [[0, 0], hx[i], hx[(i + 1) % 6]]));
    const twoTrap = [lat("trap", [[-.5, -H], [.5, -H], [1, 0], [-1, 0]]), lat("trap", [[-1, 0], [1, 0], [.5, H], [-.5, H]])];
    const f1 = tiles(hexSix, null, 36, 40, 36), f2 = tiles(twoTrap, null, 36, 160, 36);
    put(176, 52, "한 가지 모양 조각만으로 정육각형 덮기",
      p("한 가지 모양 조각만 사용하여 오른쪽 모양을 덮을 때 겹치지 않게 빈틈없이 덮을 수 있는 모양 조각을 모두 찾아 기호를 쓰세요.") +
      sv([0, 0, 345, boxY + boxH + 8], 420, "정육각형과 네 가지 모양 조각 ㉠, ㉡, ㉢, ㉣", body),
      "㉠, ㉣",
      p("정육각형의 한 변의 길이를 1로 보면 정육각형은 한 변이 1인 정삼각형 6개로 나뉩니다. ㉠은 정삼각형 6개로, ㉣은 사다리꼴 2개로 빈틈없이 덮을 수 있습니다.") +
      p("㉢ 정사각형은 직각이 있어 정육각형의 120° 꼭짓점을 빈틈없이 채울 수 없습니다. ㉡ 마름모는 넓이가 정삼각형의 약 1.15배(정육각형 넓이의 약 0.19배)여서 몇 개로도 정육각형의 넓이와 딱 맞출 수 없어 덮을 수 없습니다."),
      { answerVisual: sv([0, 0, 260, 90], 340, "㉠ 6개로 덮은 정육각형과 ㉣ 2개로 덮은 정육각형", f1 + f2 + tx(76, 80, "㉠ 6개", 12) + tx(196, 80, "㉣ 2개", 12)) });
  }
  // ---------- 53 ----------
  {
    const k = 40, tri = [[0, 0], [3, 0], [1.5, -3 * H]], T53 = [[1.5, -3 * H], [3, 0], [3, 1], [0, 1], [0, 0]];
    const ox = 6, oy = 8, setH = 3.9 * 22, ty = oy + setH + 14 + 3 * H * k;
    const sqs = [0, 1, 2].map(i => lat("sq", [[i, 0], [i + 1, 0], [i + 1, 1], [i, 1]]));
    const sol = [...SOL.t53.pieces, ...sqs];
    const f = frame(sol, 36, 8);
    put(176, 53, "조각 수가 가장 적도록 집 모양 만들기",
      p("사용된 모양 조각의 개수가 최소가 되도록 하여 아래쪽 모양을 만들어 보세요. (단, 한 가지 모양 조각을 여러 번 사용해도 됩니다.)") +
      sv([0, 0, 300, setH + 14 + (3 * H + 1) * k + 12], 360, "다섯 가지 모양 조각과 만들 집 모양", setBox(22, 4, 4, 7, 3.9, SET5, 11) + outline([T53], k, 150 - 1.5 * k, ty)),
      "6개 (나 3개, 라 3개)",
      p("한 변이 1인 정삼각형 모양을 단위로 보면 아래쪽은 가로 3, 세로 1인 직사각형이고 위쪽은 한 변이 3인 정삼각형입니다.") +
      p("직사각형의 아래쪽 두 꼭짓점은 직각이므로 직각이 있는 조각은 정사각형 라뿐입니다. 가운데 빈 곳도 모서리가 직각이므로 라 3개를 가로로 놓아야 하고, 이것보다 적게 놓을 수 없습니다.") +
      p("위쪽 정삼각형(넓이는 작은 정삼각형 9개)은 사다리꼴 나 3개(3 + 3 + 3 = 9)로 덮을 수 있고, 가능한 모든 놓는 방법을 따져 보면 3개보다 적게는 덮을 수 없습니다. 따라서 라 3개, 나 3개로 모두 6개가 필요합니다."),
      { answerVisual: sv(f.vb, 280, "라 3개와 나 3개로 만든 집 모양", tiles(sol, NAMES.B, 36, f.ox, f.oy, 12)) });
  }
  // ---------- 54 ----------
  {
    const k = 12, ox = 6, oy = 8, bx = ox + 8 * k + 44;
    const brim = [[2, 0], [6, 0], [8, 2], [0, 2]], stem = [[4 - SQ2, 2], [4 + SQ2, 2], [4 + SQ2, 2 + S2], [4 - SQ2, 2 + S2]];
    const body = boardFrame(k, ox, oy) + drawSet(BOARD_54, k, ox, oy, 11, GRAY, 1.1) + arrowR(ox + 8 * k + 10, ox + 8 * k + 34, oy + 4 * k) + outline([brim, stem], k, bx, oy + 8);
    const kk = 30, fig = [["다", brim.length ? [[2, 0], [6, 0], [4, 2], [0, 2]] : null], ["라", [[6, 0], [8, 2], [4, 2]]], ["마", stem]];
    const ans = sv([0, 0, 8 * kk + 16, (2 + S2) * kk + 16], 280, "다, 라, 마 세 조각으로 만든 모양", drawSet(fig, kk, 8, 8, 14, ANS, 1.4));
    put(176, 54, "칠교판 서로 다른 3조각으로 모양 만들기",
      p("왼쪽 칠교판 조각 중 서로 다른 3개의 조각을 사용하여 오른쪽 모양을 만들어 보세요.") +
      sv([0, 0, bx + 8 * k + 12, 8 * k + 16], 400, "일곱 조각으로 나뉜 칠교판과 만들 모양", body),
      "다, 라, 마 (라 대신 바도 가능)",
      p("칠교판 한 변을 8칸으로 보면 위쪽은 아랫변 8, 윗변 4, 높이 2인 사다리꼴(넓이 12), 아래쪽은 한 변이 2√2인 정사각형(넓이 8)입니다.") +
      p("정사각형은 조각 마와 같고, 사다리꼴은 평행사변형 다(넓이 8)와 작은 직각이등변삼각형 라 또는 바(넓이 4)로 나눌 수 있습니다. 따라서 다, 라(또는 바), 마 3조각으로 만들 수 있습니다."),
      { answerVisual: ans });
  }
  // ---------- 55 ----------
  const FISH = {
    body: [[0, 0], [1, 0], [.5, H], [1, 2 * H], [.5, 3 * H], [1, 4 * H], [0, 4 * H], [-1, 2 * H]],
    tri: [[-1, 2 * H - .5], [-1, 2 * H + .5], [-1 - H, 2 * H]],
    thin: [[1, 2 * H], [1 + Math.sin(Math.PI / 12), 2 * H - Math.cos(Math.PI / 12)], [1 + 2 * Math.sin(Math.PI / 12), 2 * H], [1 + Math.sin(Math.PI / 12), 2 * H + Math.cos(Math.PI / 12)]]
  };
  {
    const k = 30, row = [["", "tri", [1, 1.0], "#777"], ["", "trap", [3.0, 1.0], "#777"], ["", "par", [5.1, 1.0], "#777"], ["", "thin", [6.6, 1.0], "#fff"], ["", "sqr", [8.0, 1.0], "#777"], ["", "hex", [10.0, 1.0], "#fff"]];
    const rowD = row.map(d => [d[0], d[1], d[2], d[3] === "#777" ? DARK : d[3]]);
    const body = outline([FISH.body, FISH.tri, FISH.thin], k, 120, 18) + setBox(k, 6, 160, 11.4, 2.2, rowD, 11);
    const fm2 = SOL.t55min, fx = SOL.t55max;
    const tri = lat("tri", FISH.tri), thin = lat("thin", FISH.thin);
    const minL = [...fm2.pieces, tri, thin], maxL = [...fx.pieces, tri, thin];
    const f = frame(maxL, 26, 6);
    put(176, 55, "모양 조각으로 물고기 모양을 만들 때 가장 많이와 가장 적게 사용한 개수의 합",
      p("모양 조각을 사용하여 오른쪽 모양을 만들려고 한다. 모양 조각을 가장 많이 사용하여 만들 때와 가장 적게 사용하여 만들 때의 모양 조각의 개수의 합을 구하세요. (단, 같은 모양 조각을 여러 개 사용할 수 있다.)") +
      sv([0, 0, 360, 228], 420, "여섯 가지 모양 조각과 만들 물고기 모양", body),
      "17개",
      p("물고기 모양을 한 변이 1인 조각으로 나누어 봅니다. 왼쪽의 작은 정삼각형 부분과 오른쪽의 가는 마름모 부분은 각각 정삼각형 조각 1개, 가는 마름모 조각 1개로만 만들 수 있습니다.") +
      p("가운데 몸통은 정삼각형 10칸의 넓이입니다. 가장 많이 쓰려면 가장 작은 정삼각형 10개로 덮으면 되므로 모두 10 + 2 = 12개이고, 가장 적게 쓰려면 정육각형 1개(6칸)와 마름모 2개(4칸)로 덮으면 3 + 2 = 5개이며 이보다 적게는 덮을 수 없습니다.") +
      p("따라서 가장 많이 사용한 개수와 가장 적게 사용한 개수의 합은 12 + 5 = 17(개)입니다."),
      { answerVisual: sv([0, 0, 2 * (f.vb[2]) + 30, f.vb[3] + 22], 400, "가장 적게 쓴 모양(5개)과 가장 많이 쓴 모양(12개)",
        `<g transform="translate(0 20)">${tiles(minL, null, 26, f.ox, f.oy)}</g><g transform="translate(${f.vb[2] + 30} 20)">${tiles(maxL, null, 26, f.ox, f.oy)}</g>` + tx(f.vb[2] / 2, 8, "가장 적게: 5개", 12) + tx(f.vb[2] * 1.5 + 30, 8, "가장 많이: 12개", 12)) });
  }
  // ---------- 56~58 (칠교·모양 조각으로 만들기) ----------
  const HEAD56 = p("아래 모양 조각을 사용하여 다음 모양을 만들어 보세요. (단, 한 가지 모양 조각을 여러 번 사용해도 됩니다.)");
  const set56 = sv([0, 0, 6.6 * 24 + 8, 4.0 * 24 + 8], 330, "여섯 가지 모양 조각", setBox(24, 4, 4, 6.6, 4.0, SET56, 11));
  const HEXC = (c) => shift(SHP.hex, c);
  const fig56a = (() => {
    const hex1 = lat("hex", HEXC([0, 0])), tris = [
      [[-.5, -H], [.5, -H], [0, -2 * H]], [[-1, 0], [-.5, -H], [-1.5, -H]], [[.5, -H], [1, 0], [1.5, -H]], [[-1, 0], [-.5, H], [-1.5, H]], [[1, 0], [1.5, H], [.5, H]]].map(q => lat("tri", q));
    const sq = lat("sq", [[-.5, H], [.5, H], [.5, H + 1], [-.5, H + 1]]), hex2 = lat("hex", HEXC([0, 1 + 2 * H]));
    // 오른쪽 날개: R, R+v, B+v, B  (v = (H, -.5))
    const R1 = [1, 1 + 2 * H], B1 = [.5, 1 + 3 * H], v = [H, -.5];
    const wR = lat("thin", [R1, [R1[0] + v[0], R1[1] + v[1]], [B1[0] + v[0], B1[1] + v[1]], B1]);
    const R2 = [-1, 1 + 2 * H], B2 = [-.5, 1 + 3 * H], v2 = [-H, -.5];
    const wL = lat("thin", [R2, [R2[0] + v2[0], R2[1] + v2[1]], [B2[0] + v2[0], B2[1] + v2[1]], B2]);
    return [hex1, ...tris, sq, hex2, wR, wL];
  })();
  const fig56b = (() => {
    const boat = SOL.t56b.pieces;
    const sq = lat("sq", [[3, -1], [4, -1], [4, 0], [3, 0]]), tr = lat("tri", [[3, -1], [4, -1], [3.5, -1 - H]]);
    const c = Math.cos(Math.PI / 12), s = Math.sin(Math.PI / 12), by = -1 - H;
    const th = lat("thin", [[3.5, by], [3.5 + s, by - c], [3.5, by - 2 * c], [3.5 - s, by - c]]);
    return [...boat, sq, tr, th];
  })();
  const fig57 = (() => {
    const c = Math.cos(Math.PI / 12), s = Math.sin(Math.PI / 12), y0 = 4 * H + 1;
    return [...SOL.t57.pieces, lat("sq", [[-.5, 4 * H], [.5, 4 * H], [.5, y0], [-.5, y0]]), lat("thin", [[0, y0], [s, y0 + c], [0, y0 + 2 * c], [-s, y0 + c]])];
  })();
  const fig58 = (() => {
    const c = Math.cos(Math.PI / 12), s = Math.sin(Math.PI / 12);
    const ear1 = lat("thin", [[0, 0], [.5, H], [.5, 1 + H], [0, 1]]), ear2 = lat("thin", [[2, 0], [1.5, H], [1.5, 1 + H], [2, 1]]);
    const sq = lat("sq", [[.5, H], [1.5, H], [1.5, 1 + H], [.5, 1 + H]]);
    const X = [2, 1 + 2 * H], U = [3, 1 + 2 * H], v = [-H, .5];
    const leg = lat("thin", [[X[0] + v[0], X[1] + v[1]], [U[0] + v[0], U[1] + v[1]], U, X]);
    return [ear1, ear2, sq, ...SOL.t58.pieces, leg];
  })();
  const outlineOf = (list, k, ox, oy) => outline(list.map(pc => pc.poly), k, ox, oy);
  const showFig = (list, k, label, max) => { const f = frame(list, k, 10); return sv(f.vb, max, label, outlineOf(list, k, f.ox, f.oy)); };
  const ansFigC = (list, k, label, max) => ansFig(list, NAMES.C, k, label, max, 11);
  {
    const a = frame(fig56a, 28, 10), b = frame(fig56b, 22, 10);
    const body = `<g>${outlineOf(fig56a, 28, a.ox, a.oy)}</g>` + `<g transform="translate(${a.vb[2] + 20} 0)">${outlineOf(fig56b, 22, b.ox, b.oy + (a.vb[3] - b.vb[3]))}</g>` + tx(8, 10, "(1)", 12) + tx(a.vb[2] + 28, 10, "(2)", 12);
    put(177, 56, "모양 조각으로 닻과 배 모양 만들기",
      HEAD56 + set56 + sv([0, 0, a.vb[2] + 20 + b.vb[2], Math.max(a.vb[3], b.vb[3])], 480, "만들 모양 (1)과 (2)", body),
      "(1) 바 2개, 가 5개, 마 1개, 라 2개 (2) 바 1개, 가 2개, 나 3개, 마 1개, 라 1개 — 그림 참조",
      p("(1) 별 모양 부분은 정육각형 바 1개를 가운데에 놓고 둘레에 정삼각형 가 5개를 붙입니다(아래쪽은 기둥과 이어집니다). 기둥은 정사각형 마 1개, 그 아래는 정육각형 바 1개이고, 바의 왼쪽·오른쪽 아래 변에 가는 마름모 라를 하나씩 붙입니다.") +
      p("(2) 배 아랫부분은 위쪽 변이 5, 아래쪽 변이 3, 비스듬한 변이 2인 사다리꼴로 정삼각형 가, 정육각형 바, 사다리꼴 나로 덮습니다. 위쪽에는 정사각형 마를 놓고 그 위에 정삼각형 가, 맨 위에 가는 마름모 라를 올립니다."),
      { answerVisual: sv([0, 0, 2 * 190 + 30, 260], 470, "(1)과 (2)를 조각으로 나타낸 그림",
        `<g>${tiles(fig56a, NAMES.C, 26, frame(fig56a, 26, 10).ox, frame(fig56a, 26, 10).oy, 10)}</g>` +
        `<g transform="translate(${190 + 30} 0)">${tiles(fig56b, NAMES.C, 20, frame(fig56b, 20, 10).ox, frame(fig56b, 20, 10).oy + 40, 10)}</g>`) });
  }
  put(177, 57, "모양 조각으로 로켓 모양 만들기",
    HEAD56 + set56 + showFig(fig57, 28, "만들 모양", 260),
    "풀이 참조",
    p("가운데 줄은 정삼각형·사다리꼴·정육각형의 변을 맞추어 이어 붙이고, 아래에는 정사각형 마 1개와 가는 마름모 라 1개를 붙입니다. 아래 그림은 한 가지 방법입니다."),
    { answerVisual: ansFigC(fig57, 28, "조각으로 나타낸 모양", 260) });
  put(177, 58, "모양 조각으로 고양이 모양 만들기",
    HEAD56 + set56 + showFig(fig58, 28, "만들 모양", 360),
    "풀이 참조",
    p("머리는 정사각형 마 1개와 양쪽의 가는 마름모 라 2개, 몸통은 사다리꼴 나 2개, 다리는 가는 마름모 라 1개로 만듭니다. 아래 그림은 한 가지 방법입니다."),
    { answerVisual: ansFigC(fig58, 28, "조각으로 나타낸 모양", 360) });
  // ---------- 59~62 ----------
  const tileFig = (list, k, label, max, extra = "", fs = 11) => { const f = frame(list, k, 8); return sv(f.vb, max, label, tiles(list, NAMES.A, k, f.ox, f.oy, fs) + extra); };
  {
    const k = 20, T59 = [[0, 0], [3, 0], [4.5, 3 * H], [-1.5, 3 * H]], ts = SOL.t59tris, bx = 4, by = 4, setW = 6.3 * k, tx0 = bx + setW + 24 + 1.5 * k, ty0 = 14;
    const trisDraw = ts.map(t => gp(mp(t, k, tx0, ty0), 1.3, DARK) + tx(...(c => [c[0], c[1] + 3])(cen(mp(t, k, tx0, ty0))), "바", 9)).join("");
    const all = [...SOL.t59.pieces, ...ts.map(t => lat("tri", t))];
    put(177, 59, "모양 조각으로 사다리꼴 모양을 가장 적게 덮기",
      p("다음과 같은 여러 가지 모양 조각을 사용하여 오른쪽 도형을 덮으려고 한다. 모양 조각을 가장 적게 사용하여 덮으려면 모양 조각은 몇 개가 필요한가?") +
      sv([0, 0, tx0 + 4.5 * k + 6, 4.1 * k + 12], 460, "여섯 가지 모양 조각과 바 조각 3개가 놓인 도형", setBox(k, bx, by, 6.3, 4.1, SET6, 10) + outline([T59], k, tx0, ty0) + trisDraw),
      "10개",
      p("도형은 한 변이 1인 정삼각형 27개의 넓이이고, 오른쪽 가장자리의 바 3개는 이미 놓여 있으므로 남은 24칸을 덮어야 합니다.") +
      p("남은 곳은 정육각형 가 1개(6칸)와 사다리꼴 다 6개(3칸씩 18칸)로 덮을 수 있고, 가능한 방법을 모두 따져 보면 7개보다 적은 조각으로는 덮을 수 없습니다. 따라서 바 3개를 합하여 3 + 7 = 10(개)입니다."),
      { answerVisual: tileFig(all, 26, "바 3개, 가 1개, 다 6개로 덮은 도형", 330) });
  }
  {
    const k = 18, bx = 4, by = 4, c = Math.sqrt(3);
    const T60 = [[0, -2], [c, -1], [2 * c, -2], [2 * c, 2], [c, 1], [0, 2], [-c, 1], [-c, -1]];
    const tx0 = bx + 6.3 * k + 24 + c * k, ty0 = by + 2 * k + 4;
    const minL = SOL.t60min.pieces, maxL = SOL.t60max.pieces;
    const f = frame(maxL, 20, 8);
    put(177, 60, "모양 조각으로 물고기 모양을 가장 적게·가장 많이 덮기",
      p("다음과 같은 여러 가지 모양 조각을 사용하여 오른쪽 도형을 덮으려고 한다. 모양 조각을 가장 적게 사용하여 덮을 때와 가장 많이 사용하여 덮을 때의 개수를 각각 구하여라.") +
      sv([0, 0, tx0 + 2 * c * k + 8, 4 * k + 34], 470, "여섯 가지 모양 조각과 덮을 도형", setBox(k, bx, by, 6.3, 4.1, SET6, 10) + outline([T60], k, tx0, ty0 + 6)),
      "가장 적게: 10개, 가장 많이: 36개",
      p("한 변이 1인 정삼각형 바를 단위로 보면 도형은 정삼각형 36개의 넓이입니다(정육각형 부분 24칸, 꼬리 부분 12칸).") +
      p("가장 많이 쓰려면 가장 작은 조각 바로만 덮으면 되므로 36개입니다. 가장 적게 쓰려면 큰 조각부터 놓는데, 정육각형 가를 4개, 마름모 마 2개, 사다리꼴 다 2개, 바 2개를 쓰면 10개로 덮을 수 있고, 가능한 방법을 모두 따져 보면 이보다 적은 개수로는 덮을 수 없습니다."),
      { answerVisual: sv([0, 0, 2 * f.vb[2] + 30, f.vb[3] + 24], 520, "가장 적게(10개)와 가장 많이(36개) 덮은 그림",
        `<g transform="translate(0 22)">${tiles(minL, NAMES.A, 20, f.ox, f.oy, 10)}</g><g transform="translate(${f.vb[2] + 30} 22)">${tiles(maxL, null, 20, f.ox, f.oy)}</g>` + tx(f.vb[2] / 2, 8, "가장 적게: 10개", 12) + tx(f.vb[2] * 1.5 + 30, 8, "가장 많이: 36개", 12)) });
  }
  {
    const k = 17, bx = 4, by = 4, tx0 = bx + 6.3 * k + 30 + 1.5 * k, ty0 = 8;
    const T61 = [[0, 0], [2, 0], [3, 2 * H], [2.5, 3 * H], [3.5, 5 * H], [-1.5, 5 * H], [-.5, 3 * H], [-1, 2 * H]];
    put(177, 61, "모양 조각으로 모래시계 모양을 가장 적게 덮기",
      p("★Jump★ 다음과 같은 여러 가지 모양 조각을 사용하여 오른쪽 도형을 덮으려고 한다. 모양 조각을 가장 적게 사용하여 덮으려면 모양 조각은 몇 개가 필요한가?") +
      sv([0, 0, tx0 + 5.5 * k + 6, 5 * H * k + 24], 440, "여섯 가지 모양 조각과 덮을 도형", setBox(k, bx, by, 6.3, 4.1, SET6, 10) + outline([T61], k, tx0 - 0 + 0, ty0 + 0)),
      "9개",
      p("한 변이 1인 정삼각형 바를 단위로 보면 도형은 35칸의 넓이입니다. 정육각형 가 4개(24칸), 사다리꼴 다 2개(6칸), 마름모 마 2개(4칸), 정삼각형 바 1개(1칸)로 덮으면 9개가 됩니다.") +
      p("가능한 놓는 방법을 모두 따져 보면 9개보다 적은 개수로는 덮을 수 없습니다."),
      { answerVisual: tileFig(SOL.t61.pieces, 26, "가 4개, 다 2개, 마 2개, 바 1개로 덮은 도형", 300) });
  }
  {
    const k = 20, bx = 4, by = 4, T62 = [[0, 0], [3, 0], [2, 2 * H], [-1, 2 * H]];
    const tx0 = bx + 6.3 * k + 26 + k, ty0 = 4.1 * k / 2 - H * k + 4;
    put(177, 62, "네 가지 모양 조각으로 평행사변형 덮기",
      p("다음과 같은 모양 조각을 사용하여 오른쪽 도형을 덮으려고 한다. 네 가지 모양 조각을 사용하여 다음 도형을 덮어라.") +
      sv([0, 0, tx0 + 4 * k + 6, 4.1 * k + 12], 440, "여섯 가지 모양 조각과 덮을 평행사변형", setBox(k, bx, by, 6.3, 4.1, SET6, 10) + outline([T62], k, tx0, ty0)),
      "풀이 참조 (가, 다, 마, 바를 한 번씩)",
      p("정삼각형 바 한 개의 넓이를 1로 보면 평행사변형은 가로 3, 세로 2이므로 넓이가 12입니다.") +
      p("정육각형 가(6) + 사다리꼴 다(3) + 마름모 마(2) + 정삼각형 바(1) = 12이므로 서로 다른 네 가지 조각을 하나씩 사용하여 덮을 수 있습니다. 아래 그림은 변이 맞게 놓은 한 가지 방법입니다."),
      { answerVisual: tileFig(SOL.t62, 36, "가, 다, 마, 바 네 가지 조각으로 덮은 평행사변형", 260, "", 13) });
  }
})();

// 2026-12-20: 일품 4-2 확인학습 묶음 pr6 — 조각 E: 확인학습 63~75번 (PDF 178·179쪽, 인쇄 189·190쪽)
(() => {
  "use strict";
  const R = window.HSE_ILPUM42 = window.HSE_ILPUM42 || {};
  const INK = "#222";
  const rad = d => d * Math.PI / 180;
  const nrm = d => ((d % 360) + 360) % 360;
  const fm = v => String(Math.round(v * 10) / 10);
  const pol = (c, r, deg) => [c[0] + r * Math.cos(rad(deg)), c[1] - r * Math.sin(rad(deg))];
  const dirOf = (a, b) => Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180 / Math.PI;
  const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  const isect = (p1, p2, p3, p4) => {
    const d = (p2[0] - p1[0]) * (p4[1] - p3[1]) - (p2[1] - p1[1]) * (p4[0] - p3[0]);
    const t = ((p3[0] - p1[0]) * (p4[1] - p3[1]) - (p3[1] - p1[1]) * (p4[0] - p3[0])) / d;
    return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
  };
  // 한 점 v 에서 p, q 방향 두 반직선 사이의 작은 각: [from, to] (반시계)
  const wedge = (v, p, q) => {
    const a = nrm(dirOf(v, p)), b = nrm(dirOf(v, q));
    return nrm(b - a) <= 180 ? [a, b] : [b, a];
  };
  // 변 A→B 위에 정n각형을 쌓는다. side=+1 이면 A→B 로 갈 때 화면에서 왼쪽, -1 이면 오른쪽. 꼭짓점 순서: A, B, …
  const onEdge = (A, B, n, side) => {
    const s = dist(A, B), ap = s / (2 * Math.tan(Math.PI / n)), Rr = s / (2 * Math.sin(Math.PI / n));
    const d = [(B[0] - A[0]) / s, (B[1] - A[1]) / s];
    const nv = side > 0 ? [d[1], -d[0]] : [-d[1], d[0]];
    const m = mid(A, B), C = [m[0] + nv[0] * ap, m[1] + nv[1] * ap];
    const a0 = Math.atan2(A[1] - C[1], A[0] - C[0]), a1 = Math.atan2(B[1] - C[1], B[0] - C[0]);
    let st = a1 - a0; st = Math.atan2(Math.sin(st), Math.cos(st));
    return Array.from({ length: n }, (_, k) => [C[0] + Rr * Math.cos(a0 + k * st), C[1] + Rr * Math.sin(a0 + k * st)]);
  };
  // 중심 c, 외접원 반지름 r 인 정n각형. 꼭짓점은 start 도에서 시작해 시계 방향(화면)으로.
  const regular = (c, r, n, start) => Array.from({ length: n }, (_, k) => pol(c, r, start - k * 360 / n));
  const bbox = (pts, m) => {
    const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
    const x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
    return [x0, y0, Math.max(...xs) + m - x0, Math.max(...ys) + m - y0];
  };

  // ---------- 각 표시 (figure-kit.js 의 angleMark 와 같은 규칙: 꼭짓점 중심, 두 변 위, 반시계 from→to) ----------
  const tsize = (label, font) => {
    let width = 0;
    for (const ch of String(label)) width += /[0-9]/.test(ch) ? 0.56 : ch === "°" ? 0.42 : /[A-Za-z]/.test(ch) ? 0.58 : /[.,·×+\-−=]/.test(ch) ? 0.5 : 1;
    return { w: width * font, h: font * 0.86 };
  };
  const ktext = (x, y, label, font = 11, id = "") => `<text x="${fm(x)}" y="${fm(y + font * 0.36)}" text-anchor="middle" font-size="${font}" font-weight="400" fill="${INK}" stroke="none"${id ? ` data-angle-label="${id}"` : ""}>${label}</text>`;
  const arcD = (v, r, from, to) => {
    const span = nrm(to - from) || 360, a = pol(v, r, from), b = pol(v, r, from + span);
    return `M${fm(a[0])} ${fm(a[1])}A${fm(r)} ${fm(r)} 0 ${span > 180 ? 1 : 0} 0 ${fm(b[0])} ${fm(b[1])}`;
  };
  const fitDist = (size, from, to, pad) => {
    const span = nrm(to - from) || 360, half = span / 2;
    if (half >= 90) return 0;
    const need = [from, from + span].map(d => (size.w / 2) * Math.abs(Math.sin(rad(d))) + (size.h / 2) * Math.abs(Math.cos(rad(d))) + pad);
    return Math.max(...need) / Math.sin(rad(half));
  };
  const angleMark = ({ v, from, to, label = "", font = 11, r = null, labelAt = null, leader = false, minR = 13, gap = 2.5, pad = 2, width = 0.9 }) => {
    const span = nrm(to - from) || 360, size = tsize(label, font), midDeg = from + span / 2;
    const dir = [Math.cos(rad(midDeg)), -Math.sin(rad(midDeg))];
    const ext = (size.w / 2) * Math.abs(dir[0]) + (size.h / 2) * Math.abs(dir[1]);
    const fit = label ? fitDist(size, from, from + span, pad) : 0;
    let radius = r, distance = 0;
    if (!label || labelAt) radius = radius ?? 16;
    else { const base = radius ?? Math.max(minR, 16); distance = Math.max(base + gap + ext, fit); radius = radius ?? Math.max(base, distance - ext - gap); }
    const id = [v[0], v[1], nrm(from), nrm(from) + span].map(fm).join("_");
    const spec = `{"id":"${id}","vx":${fm(v[0])},"vy":${fm(v[1])},"from":${fm(nrm(from))},"to":${fm(nrm(from) + span)}${labelAt ? ',"out":true' : ""}}`;
    let out = `<path d="${arcD(v, radius, from, from + span)}" fill="none" stroke="${INK}" stroke-width="${width}" stroke-linecap="round" data-angle='${spec}'/>`;
    if (label) {
      const at = labelAt || [v[0] + distance * dir[0], v[1] + distance * dir[1]];
      if (labelAt && leader) {
        const st = pol(v, radius + 1.5, from + span / 2), dx = st[0] - at[0], dy = st[1] - at[1], len = Math.hypot(dx, dy) || 1;
        const reach = Math.min(size.w / 2 / (Math.abs(dx) / len || 1e-9), size.h / 2 / (Math.abs(dy) / len || 1e-9)) + 1.5;
        if (len > reach + 3) out += `<path d="M${fm(at[0] + dx / len * reach)} ${fm(at[1] + dy / len * reach)}L${fm(st[0])} ${fm(st[1])}" fill="none" stroke="${INK}" stroke-width=".7" stroke-linecap="round"/>`;
      }
      out += ktext(at[0], at[1], label, font, id);
    }
    return out;
  };
  const rightMark = (v, a, b, size = 8) => {
    const p1 = pol(v, size, a), p3 = pol(v, size, b), p2 = [p1[0] + p3[0] - v[0], p1[1] + p3[1] - v[1]];
    return `<path d="M${fm(p1[0])} ${fm(p1[1])}L${fm(p2[0])} ${fm(p2[1])}L${fm(p3[0])} ${fm(p3[1])}" fill="none" stroke="${INK}" stroke-width=".9" stroke-linejoin="miter"/>`;
  };

  // ---------- 그림 도우미 ----------
  const p = s => `<p>${s}</p>`;
  const sv = (vb, max, label, body) => `<svg viewBox="${Array.isArray(vb) ? vb.map(fm).join(" ") : vb}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const P = a => a.map(q => fm(q[0]) + "," + fm(q[1])).join(" ");
  const pg = (a, w = 1.4) => `<polygon points="${P(a)}" stroke="#222" stroke-width="${w}" fill="none"/>`;
  const pl = (a, w = 1.4, dash = "") => `<polyline points="${P(a)}" stroke="#222" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const ln = (a, b, w = 1.4, dash = "") => `<line x1="${fm(a[0])}" y1="${fm(a[1])}" x2="${fm(b[0])}" y2="${fm(b[1])}" stroke="#222" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const tx = (x, y, s, fs = 14) => `<text x="${fm(x)}" y="${fm(y + fs * 0.36)}" font-size="${fs}" text-anchor="middle" fill="#111" stroke="none" font-weight="400">${s}</text>`;
  const lab = (q, deg, s, off = 12, fs = 14) => { const a = pol(q, off, deg); return tx(a[0], a[1], s, fs); };
  const dot = (q, r = 2.2) => `<circle cx="${fm(q[0])}" cy="${fm(q[1])}" r="${r}" fill="#222" stroke="none"/>`;
  // 길이 표시용 점선 호: A, B 사이를 center 반대 쪽(또는 off 부호 방향)으로 부풀린다.
  const dashArc = (A, B, off) => {
    const m = mid(A, B), d = [B[0] - A[0], B[1] - A[1]], l = Math.hypot(d[0], d[1]);
    const nv = [d[1] / l, -d[0] / l], c = [m[0] + nv[0] * off * 2, m[1] + nv[1] * off * 2];
    return `<path d="M${fm(A[0])} ${fm(A[1])}Q${fm(c[0])} ${fm(c[1])} ${fm(B[0])} ${fm(B[1])}" stroke="#222" stroke-width=".9" stroke-dasharray="3 2.5" fill="none"/>`;
  };
  // 쌓은 정다각형들의 바깥 둘레(한 번만 나오는 변)
  const outlineEdges = polys => {
    const key = (a, b) => [a, b].map(q => fm(q[0]) + "_" + fm(q[1])).sort().join("|");
    const count = new Map(), edges = [];
    for (const poly of polys) for (let i = 0; i < poly.length; i += 1) {
      const a = poly[i], b = poly[(i + 1) % poly.length], k = key(a, b);
      count.set(k, (count.get(k) || 0) + 1); edges.push([a, b, k]);
    }
    return edges.filter(e => count.get(e[2]) === 1);
  };


  // ---------- 확인학습 (PDF 170·171쪽, 인쇄 181·182쪽) · 6단원 다각형 ----------
  const G = "확인학습";
  const put = (pdfPage, no, name, prompt, answer, solution, extra) => {
    R[`4-2i-u6-p${pdfPage}-practice-${no}`] = Object.assign({ unit: 6, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${no}`, section: "practice", group: G, name, prompt, answer, solution }, extra || {});
  };
  const fig = (pts, max, label, body, m = 22) => sv(bbox(pts, m), max, label, body);
  const cx = (c, r, n, start) => regular(c, r, n, start);
  const cenOf = pts => [pts.reduce((a, q) => a + q[0], 0) / pts.length, pts.reduce((a, q) => a + q[1], 0) / pts.length];

  // ---------- 확인학습 63~75 (PDF 178·179쪽, 인쇄 189·190쪽) ----------
  const GRAY = "#dcdcdc";
  const arrow = (x, y, solid = false) => `<polygon points="${x},${y - 2.5} ${x + 8},${y - 2.5} ${x + 8},${y - 6} ${x + 16},${y} ${x + 8},${y + 6} ${x + 8},${y + 2.5} ${x},${y + 2.5}" stroke="#222" stroke-width="1" fill="${solid ? "#222" : "none"}"/>`;
  const shade = (a, w = 1.4) => `<polygon points="${P(a)}" stroke="#222" stroke-width="${w}" fill="${GRAY}"/>`;
  const rectPts = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const tag = (A, B, off, text, gap = 11, fs = 10) => {
    const m = mid(A, B), d = [B[0] - A[0], B[1] - A[1]], l = Math.hypot(d[0], d[1]);
    const nv = [d[1] / l, -d[0] / l];
    return dashArc(A, B, off) + tx(m[0] + nv[0] * (Math.abs(off) + gap), m[1] + nv[1] * (Math.abs(off) + gap), text, fs);
  };
  const sq = (c, a, b, s = 4) => `<polyline points="${fm(c[0] + a[0] * s)},${fm(c[1] + a[1] * s)} ${fm(c[0] + (a[0] + b[0]) * s)},${fm(c[1] + (a[1] + b[1]) * s)} ${fm(c[0] + b[0] * s)},${fm(c[1] + b[1] * s)}" stroke="#222" stroke-width=".9" fill="none"/>`;

  const F63 = (() => {
    const A = [10, 58], B = [34, 58], C = [22, 58 - 24 * Math.sqrt(3) / 2];
    const TL = [104, 20], TR = [152, 20], BL = [80, 20 + 48 * Math.sqrt(3) / 2], BR = [128, 20 + 48 * Math.sqrt(3) / 2];
    const body = shade([A, B, C]) + tag(C, B, 4, "2 cm", 15) + arrow(58, 42) + pg([TL, TR, BR, BL]) + tag(TR, BR, 5, "4 cm", 13)
      + angleMark({ v: TL, from: 240, to: 360, label: "120°", font: 9 });
    return sv([0, 0, 195, 80], 300, "한 변이 2cm인 정삼각형과 한 변이 4cm이고 한 각이 120°인 마름모", body);
  })();
  put(178, 63, "정삼각형으로 마름모 덮기 (한 변 2cm, 마름모 한 변 4cm·120°)",
    p("왼쪽의 정삼각형을 이용하여 오른쪽의 마름모를 덮으려고 합니다. 정삼각형 몇 개로 마름모를 겹쳐지지 않게 빈틈없이 덮을 수 있나요?") + F63,
    "8개",
    p("마름모의 한 각이 120°이므로 짧은 대각선을 그으면 한 변이 4cm인 정삼각형 2개로 나누어집니다.") +
    p("한 변이 4cm인 정삼각형은 한 변이 2cm인 정삼각형 4개로 덮을 수 있습니다.") +
    p("따라서 2 × 4 = 8(개)로 덮을 수 있습니다."));

  const F64 = (() => {
    const k = 6, T = [[24, 22], [24 + 3 * k, 22], [24 + 7 * k, 22 + 6 * k], [24, 22 + 6 * k]];
    const big = rectPts(116, 8, 18 * k, 20 * k);
    const body = shade(T) + tag(T[0], T[1], 3, "3 cm", 7) + tag(T[3], T[0], 5, "6 cm", 11) + tag(T[2], T[3], 4, "7 cm", 8)
      + arrow(84, 40) + shade(big) + tag(big[0], big[1], 5, "18 cm", 2) + tag(big[1], big[2], 6, "20 cm", 14);
    return sv([-14, -6, 289, 150], 360, "아래 변 7cm·위 변 3cm·높이 6cm인 직각사다리꼴과 가로 18cm 세로 20cm인 직사각형", body);
  })();
  put(178, 64, "사다리꼴 모양으로 직사각형(18cm × 20cm) 덮기",
    p("왼쪽 도형을 이용하여 오른쪽 도형을 겹치지 않게 빈틈없이 덮으려고 합니다. 왼쪽 도형은 모두 몇 개가 필요한지 구하세요.") + F64,
    "12개",
    p("왼쪽 도형 2개를 거꾸로 붙이면 가로가 3 + 7 = 10(cm), 세로가 6cm인 직사각형이 됩니다.") +
    p("큰 직사각형의 가로 18cm는 6cm의 3배, 세로 20cm는 10cm의 2배이므로 이 직사각형을 3 × 2 = 6(개) 만들 수 있습니다.") +
    p("왼쪽 도형은 2개씩 쓰이므로 6 × 2 = 12(개)가 필요합니다."));

  put(178, 65, "직각삼각형(밑변 2cm·높이 3cm)으로 한 변이 12cm인 정사각형 덮기",
    p("밑변이 2cm이고 높이가 3cm인 직각삼각형 모양을 여러 장 사용하여 한 변이 12cm인 정사각형을 덮으려고 합니다. 직각삼각형 모양은 몇 장 필요한가요?"),
    "48장",
    p("직각삼각형 2장을 붙이면 가로 2cm, 세로 3cm인 직사각형이 됩니다.") +
    p("한 변이 12cm인 정사각형에는 이 직사각형이 가로로 12 ÷ 2 = 6(개), 세로로 12 ÷ 3 = 4(개)씩 들어가므로 6 × 4 = 24(개)입니다.") +
    p("직각삼각형은 직사각형 한 개에 2장씩 필요하므로 24 × 2 = 48(장)입니다."));

  const F66 = (() => {
    const k = 8, TL = [30, 26], TR = [30 + 3 * k, 26], BL = [30, 26 + 2 * k];
    const big = rectPts(100, 22, 15 * 8, 6 * 8);
    const marks = [[big[0], [1, 0], [0, 1]], [big[1], [-1, 0], [0, 1]], [big[2], [-1, 0], [0, -1]], [big[3], [1, 0], [0, -1]]].map(m => sq(m[0], m[1], m[2], 5)).join("");
    const body = shade([TL, TR, BL]) + sq(TL, [1, 0], [0, 1], 4) + tag(TL, TR, 3, "3 cm", 8) + tag(BL, TL, 4, "2 cm", 11)
      + arrow(70, 36, true) + shade(big) + marks + tag(big[0], big[1], 5, "15 cm", 3) + tag(big[1], big[2], 6, "6 cm", 14);
    return sv([0, 0, 262, 84], 380, "두 변이 2cm, 3cm인 직각삼각형과 가로 15cm 세로 6cm인 직사각형", body);
  })();
  put(178, 66, "직각삼각형(2cm, 3cm)을 이어 붙여 직사각형(15cm × 6cm) 만들기",
    p("아래의 왼쪽 도형을 겹치지 않게 이어 붙여서 오른쪽 직사각형을 만들려고 합니다. 필요한 조각은 모두 몇 개인가요?") + F66,
    "30개",
    p("직각삼각형 2개를 붙이면 가로 3cm, 세로 2cm인 직사각형이 됩니다.") +
    p("가로 15cm에는 15 ÷ 3 = 5(개), 세로 6cm에는 6 ÷ 2 = 3(개)씩 들어가므로 5 × 3 = 15(개)입니다.") +
    p("직각삼각형은 직사각형 한 개에 2개씩 필요하므로 15 × 2 = 30(개)입니다."));

  const F67 = (() => {
    const k = 10, s = rectPts(14, 20, 3 * k, 2 * k), big = rectPts(104, 10, 9 * k, 4 * k);
    const body = shade(s) + tx(58, 30, "2 cm", 11) + tx(29, 52, "3 cm", 11) + arrow(76, 30)
      + pg(big) + tag(big[1], big[2], 6, "4 cm", 14) + tag(big[2], big[3], 5, "9 cm", 10);
    return sv([0, 0, 245, 72], 360, "가로 3cm 세로 2cm인 직사각형과 가로 9cm 세로 4cm인 직사각형", body);
  })();
  put(178, 67, "작은 직사각형(3cm × 2cm)으로 큰 직사각형(9cm × 4cm) 덮기",
    p("왼쪽의 작은 직사각형을 이용하여 오른쪽의 큰 직사각형을 겹치지 않게 빈틈없이 덮으려면 작은 직사각형은 몇 개 필요한가요?") + F67,
    "6개",
    p("큰 직사각형의 가로 9cm에는 작은 직사각형의 가로 3cm가 9 ÷ 3 = 3(개) 들어갑니다.") +
    p("세로 4cm에는 작은 직사각형의 세로 2cm가 4 ÷ 2 = 2(개) 들어갑니다.") +
    p("따라서 3 × 2 = 6(개)가 필요합니다."));

  const F68 = (() => {
    const k = 7, SB = [12, 56], SR = [12 + 5 * k, 56], ST = [12 + 5 * k, 56 - 3 * k];
    const BB = [110, 80], BR = [110 + 15 * k, 80], BT = [110 + 15 * k, 80 - 9 * k];
    const body = shade([SB, SR, ST]) + tx(60, 46, "3 cm", 11) + tx(29, 67, "5 cm", 11) + arrow(78, 52)
      + pg([BB, BR, BT]) + tag(BT, BR, 6, "9 cm", 14) + tag(BR, BB, 5, "15 cm", 10);
    return sv([0, 0, 262, 100], 380, "두 변이 5cm, 3cm인 작은 직각삼각형과 두 변이 15cm, 9cm인 큰 직각삼각형", body);
  })();
  put(178, 68, "작은 직각삼각형(5cm, 3cm)으로 큰 직각삼각형(15cm, 9cm) 덮기",
    p("왼쪽의 작은 직각삼각형을 이용하여 오른쪽의 큰 직각삼각형을 덮으려고 합니다. 작은 직각삼각형 몇 개로 큰 직각삼각형을 겹치지 않게 빈틈없이 덮을 수 있나요?") + F68,
    "9개",
    p("큰 직각삼각형의 두 변 15cm, 9cm는 작은 직각삼각형의 두 변 5cm, 3cm의 각각 3배입니다.") +
    p("그러므로 큰 직각삼각형은 작은 직각삼각형을 가로 3배, 세로 3배로 늘린 모양이고, 작은 직각삼각형을 3 × 3 = 9(개) 모아 덮을 수 있습니다."));

  const F69 = (() => {
    const A = [10, 56], B = [30, 56], C = [20, 56 - 10 * Math.sqrt(3)];
    const L = [76, 48], T = [L[0] + 40 * Math.sqrt(3), 8], Bt = [L[0] + 40 * Math.sqrt(3), 88], Rr = [L[0] + 80 * Math.sqrt(3), 48];
    const body = shade([A, B, C]) + tx(20, 67, "5 cm", 10) + arrow(44, 46) + pg([L, T, Rr, Bt]) + tag(L, T, 6, "20 cm", 14)
      + angleMark({ v: L, from: 330, to: 390, label: "60°", font: 9 });
    return sv([0, 0, 232, 100], 360, "한 변이 5cm인 정삼각형과 한 변이 20cm이고 한 각이 60°인 마름모", body);
  })();
  put(178, 69, "정삼각형으로 마름모 덮기 (한 변 5cm, 마름모 한 변 20cm·60°)",
    p("왼쪽의 정삼각형을 이용하여 오른쪽의 마름모를 덮으려고 합니다. 정삼각형 몇 개로 마름모를 겹치지 않게 빈틈없이 덮을 수 있나요?") + F69,
    "32개",
    p("마름모의 한 각이 60°이므로 한 대각선으로 나누면 한 변이 20cm인 정삼각형 2개가 됩니다.") +
    p("한 변이 20cm인 정삼각형은 한 변이 5cm인 정삼각형을 한 줄에 4개, 4줄로 쌓은 모양이므로 4 × 4 = 16(개)로 덮을 수 있습니다.") +
    p("따라서 16 × 2 = 32(개)입니다."));

  const F70 = (() => {
    const C = [50, 38], rect = rectPts(26, 31, 26, 14), small = rectPts(54, 33, 10, 10), big = rectPts(132, 8, 98, 72);
    const body = `<circle cx="50" cy="38" r="32" stroke="#222" stroke-width="3" fill="none"/>` + ln([28, 61], [14, 75], 5)
      + pg(rect, 1) + pg(small, 1) + tx(74, 39, "cm", 7) + tx(39, 54, "7 cm", 8) + arrow(98, 38)
      + pg(big) + tag(big[1], big[2], 6, "36 cm", 15, 9) + tag(big[2], big[3], 5, "49 cm", 9, 9);
    return sv([0, 0, 270, 100], 380, "가로 7cm인 작은 직사각형을 돋보기로 확대한 그림과 세로 36cm 가로 49cm인 큰 직사각형", body);
  })();
  put(178, 70, "작은 직사각형 63개로 큰 직사각형(36cm × 49cm)을 덮을 때 □ 구하기",
    p("왼쪽의 작은 직사각형을 63개 사용하여 오른쪽의 큰 직사각형을 겹치지 않도록 빈틈없이 덮었습니다. □ 안에 알맞은 수를 구하세요.") + F70,
    "4",
    p("큰 직사각형의 넓이는 36 × 49 = 1764(cm²)입니다.") +
    p("작은 직사각형 63개의 넓이의 합이 1764cm²이므로 작은 직사각형 한 개의 넓이는 1764 ÷ 63 = 28(cm²)입니다.") +
    p("작은 직사각형의 가로가 7cm이므로 □ = 28 ÷ 7 = 4입니다."));

  put(179, 71, "한 가지 도형으로 바닥을 빈틈없이 덮을 수 있는 정다각형",
    p("한 가지 도형으로 바닥을 빈틈없이 덮을 수 있는 정다각형을 아래에서 찾아 모두 쓰세요.") +
    `<div style="border:1.5px solid #222;padding:6px 10px;margin:8px auto;max-width:430px;text-align:center">정삼각형 &nbsp; 정사각형 &nbsp; 정오각형 &nbsp; 정육각형 &nbsp; 정팔각형</div>`,
    "정삼각형, 정사각형, 정육각형",
    p("한 점에 모인 각의 크기의 합이 360°가 되어야 빈틈없이 덮을 수 있습니다.") +
    p("정삼각형은 한 각이 60°이므로 6개, 정사각형은 90°이므로 4개, 정육각형은 120°이므로 3개를 모으면 360°가 됩니다.") +
    p("정오각형은 한 각이 108°, 정팔각형은 135°이므로 몇 개를 모아도 360°가 되지 않아 빈틈이 생깁니다.") +
    p("따라서 정삼각형, 정사각형, 정육각형입니다."));

  put(179, 72, "작은 직사각형(4cm × 3cm) 180개로 큰 직사각형(가로 40cm) 덮었을 때 네 변의 길이의 합",
    p("가로가 4cm, 세로가 3cm인 작은 직사각형을 이용하여 가로가 40cm인 큰 직사각형을 덮으려고 합니다. 작은 직사각형 180개로 큰 직사각형을 겹치지 않게 빈틈없이 덮었다면 큰 직사각형의 네 변의 길이의 합은 몇 cm인가요?"),
    "188cm",
    p("작은 직사각형 한 개의 넓이는 4 × 3 = 12(cm²)이므로 큰 직사각형의 넓이는 12 × 180 = 2160(cm²)입니다.") +
    p("큰 직사각형의 세로는 2160 ÷ 40 = 54(cm)입니다.") +
    p("따라서 네 변의 길이의 합은 (40 + 54) × 2 = 188(cm)입니다."));

  const F73 = (() => {
    const f = (x, y) => [(x - 80) * 0.14, (y - 40) * 0.14];
    const poly = pts => pg(pts.map(a => f(a[0], a[1])), 1.2);
    const rr = (x0, y0, x1, y1) => { const a = f(x0, y0), b = f(x1, y1); return `<rect x="${fm(a[0])}" y="${fm(a[1])}" width="${fm(b[0] - a[0])}" height="${fm(b[1] - a[1])}" stroke="#222" stroke-width="1" fill="none"/>`; };
    const lb = (x, y, s) => { const a = f(x, y); return tx(a[0], a[1], s, 13); };
    const body = poly([[145, 155], [380, 80], [420, 285], [140, 285]]) + poly([[610, 265], [765, 75], [920, 265]])
      + poly([[1240, 75], [1370, 165], [1320, 300], [1160, 300], [1108, 165]])
      + poly([[1553, 265], [1553, 160], [1670, 75], [1788, 160], [1788, 265]]) + rr(1555, 225, 1608, 265) + rr(1738, 225, 1788, 265)
      + lb(90, 95, "㉠") + lb(550, 95, "㉡") + lb(1048, 95, "㉢") + lb(1505, 95, "㉣");
    return sv([-6, 4, 250, 40], 420, "㉠ 사각형, ㉡ 삼각형, ㉢ 오각형, ㉣ 집 모양 오각형", body);
  })();
  put(179, 73, "평면을 빈틈없이 덮을 수 없는 도형 찾기",
    p("크기가 같은 한 가지 도형 여러 개로 평면을 덮으려고 합니다. 평면을 빈틈없이 덮을 수 없는 도형의 기호를 쓰세요.") + F73,
    "㉢",
    p("크기가 같은 사각형과 삼각형은 어떤 모양이든 이어 붙이면 평면을 빈틈없이 덮을 수 있습니다.") +
    p("㉢은 정오각형이고 한 각이 108°이므로 몇 개를 모아도 한 점에 모인 각의 합이 360°가 되지 않아 빈틈이 생깁니다.") +
    p("따라서 빈틈없이 덮을 수 없는 도형은 ㉢입니다."));

  const F74 = (() => {
    const k = 14, T = [[36, 30], [36 + k, 30], [36 + 2 * k, 30 + k], [36, 30 + k]], big = rectPts(116, 12, 9 * k, 4 * k);
    const body = shade(T) + tag(T[0], T[1], 3, "1 cm", 9) + tag(T[3], T[0], 3, "1 cm", 13) + tag(T[2], T[3], 3, "2 cm", 9)
      + arrow(84, 40) + pg(big) + tag(big[0], big[1], 5, "9 cm", 3) + tag(big[1], big[2], 6, "4 cm", 12);
    return sv([0, 0, 290, 82], 400, "위 변 1cm, 높이 1cm, 아래 변 2cm인 직각사다리꼴과 가로 9cm 세로 4cm인 직사각형", body);
  })();
  put(179, 74, "사다리꼴 모양으로 직사각형(9cm × 4cm) 덮기",
    p("아래 도형을 덮는 데 필요한 왼쪽 모양은 모두 몇 개인가요?") + F74,
    "24개",
    p("왼쪽 도형은 윗변 1cm, 아랫변 2cm, 높이 1cm인 사다리꼴이므로 넓이는 (1 + 2) × 1 ÷ 2 = 1.5(cm²)입니다.") +
    p("큰 직사각형의 넓이는 9 × 4 = 36(cm²)입니다.") +
    p("따라서 36 ÷ 1.5 = 24(개)가 필요합니다. (왼쪽 도형 2개를 붙이면 가로 3cm, 세로 1cm인 직사각형이 되고, 이 직사각형이 12개 들어가므로 12 × 2 = 24(개)입니다.)"));

  const F75 = (() => {
    const k = 14, ht = 2 * k * Math.sqrt(3) / 2, y0 = 52, q = 150, sh = 6 * 8 * Math.sqrt(3) / 2;
    const BL = [60, y0], BR = [BL[0] + 4 * k, y0], TL = [BL[0] + k, y0 - ht], TR = [BL[0] + 3 * k, y0 - ht];
    const Q = [[20, q], [20 + 18 * 8, q], [20 + 18 * 8 + 24, q - sh], [20 + 24, q - sh]];
    const body = shade([BL, BR, TR, TL]) + tag(TL, TR, 3, "2 cm", 8, 10) + tag(BL, TL, 3, "2 cm", 14, 10) + tag(BR, BL, 3, "4 cm", 8, 10)
      + angleMark({ v: BL, from: 0, to: 60, label: "60°", font: 8, r: 9 })
      + angleMark({ v: TR, from: 180, to: 300, label: "120°", font: 8, r: 8, labelAt: [TR[0] + 30, TR[1] - 4], leader: true })
      + arrow(172, 38, true) + shade(Q) + tag(Q[3], Q[2], 4, "18 cm", 3, 10) + tag(Q[0], Q[3], 4, "6 cm", 12, 10)
      + angleMark({ v: Q[3], from: 240, to: 360, label: "120°", font: 8 }) + angleMark({ v: Q[0], from: 0, to: 60, label: "60°", font: 8 });
    return sv([0, 0, 230, 164], 420, "윗변 2cm, 아랫변 4cm, 다리 2cm이고 아랫각이 60°인 사다리꼴과 변이 18cm, 6cm이고 한 각이 60°인 평행사변형", body);
  })();
  put(179, 75, "사다리꼴 모양 조각으로 평행사변형(18cm, 6cm, 60°) 만들기",
    p("위쪽 사다리꼴 모양 조각을 겹치지 않게 이어 붙여서 아래쪽 평행사변형을 만들려고 합니다. 필요한 모양 조각은 모두 몇 개인가요?") + F75,
    "18개",
    p("사다리꼴 조각은 윗변 2cm, 아랫변 4cm, 다리 2cm이고 아랫각이 60°이므로 한 변이 2cm인 정삼각형 3개로 이루어져 있습니다.") +
    p("평행사변형은 한 변이 18cm, 다른 변이 6cm, 한 각이 60°이므로 한 변이 2cm인 정삼각형으로 채우면 한 줄에 18 ÷ 2 × 2 = 18(개)씩 6 ÷ 2 = 3(줄)로 모두 18 × 3 = 54(개)입니다.") +
    p("따라서 사다리꼴 조각은 54 ÷ 3 = 18(개)가 필요합니다."));
})();


} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-20: 일품 4-2 · 4단원 사각형 — 확인학습 PDF 147~159쪽(인쇄 158~170쪽) 113~211번 원문.
// 틀은 source-4-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM42 에 항목을 넣는다).
// 키: 4-2i-u4-p{교재 PDF 쪽}-practice-{번호}. 인쇄 쪽 = PDF 쪽 + 11.
// 그림 좌표는 교재 쪽 그림을 3배로 확대해 읽은 값(가로·세로 화면 점)을 그대로 쓴다.
// 정답은 선생님 채점본(key.pdf, 교재 PDF 쪽 + 2)의 손글씨와 직접 푼 값을 대조했다.
(function (root) {
  "use strict";
  const R = root.HSE_ILPUM42 = root.HSE_ILPUM42 || {};
  const kit = root.HSE_FIGURE_KIT;

  // ---------- 글 도우미 ----------
  const p = s => `<p>${s}</p>`;
  const f = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;

  // ---------- 그림 도우미 ----------
  const INK = "#222", GRAY = "#8a8a8a", LIGHT = "#d4d4d4";
  const fmt = v => String(Math.round(v * 10) / 10);
  const fig = (w, h, label, body, scale = 0.62, extra = "") =>
    `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${Math.round(w * scale)}px;height:auto;display:block;margin:8px auto;font-family:inherit${extra}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const pts = list => list.map(q => `${fmt(q[0])},${fmt(q[1])}`).join(" ");
  const poly = (list, w = 2.4, fill = "none") => `<polygon points="${pts(list)}" fill="${fill}" stroke="${INK}" stroke-width="${w}"/>`;
  const pline = (list, w = 2.4) => `<polyline points="${pts(list)}" fill="none" stroke="${INK}" stroke-width="${w}"/>`;
  const ln = (a, b, w = 2.4, dsh = "", col = INK) => `<line x1="${fmt(a[0])}" y1="${fmt(a[1])}" x2="${fmt(b[0])}" y2="${fmt(b[1])}" stroke="${col}" stroke-width="${w}"${dsh ? ` stroke-dasharray="${dsh}"` : ""}/>`;
  const dsh = (a, b, w = 1.8) => ln(a, b, w, "6 5");
  const T = (x, y, s, fs = 25) => kit.text(x, y, s, { font: fs });
  const Tb = (x, y, s, fs = 25) => { const z = kit.textSize(s, fs); return `<rect x="${fmt(x - z.w / 2 - 2)}" y="${fmt(y - z.h / 2 - 1.5)}" width="${fmt(z.w + 4)}" height="${fmt(z.h + 3)}" fill="#fff" stroke="none"/>` + kit.text(x, y, s, { font: fs }); };
  const dot = (q, r = 3.6) => `<circle cx="${fmt(q[0])}" cy="${fmt(q[1])}" r="${r}" fill="${INK}" stroke="none"/>`;
  const rect = (x0, y0, x1, y1, w = 2, fill = "none") => `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="${fill}" stroke="${INK}" stroke-width="${w}"/>`;
  const circ = (q, r = 13, s = "") => `<circle cx="${fmt(q[0])}" cy="${fmt(q[1])}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` + (s ? kit.text(q[0], q[1] + 0.5, s, { font: r * 1.35 }) : "");
  const V = (q, deg, s, off = 18, fs = 25) => kit.pointLabel(q, deg, s, { off, font: fs });
  const dirOf = (v, q) => Math.atan2(v[1] - q[1], q[0] - v[0]) * 180 / Math.PI;
  const norm = d => ((d % 360) + 360) % 360;
  // 각 표시: 꼭짓점 v, 두 변의 끝 a·b(점), 두 변 사이 작은 쪽 각에 호
  const mark = (v, a, b, label = "", o = {}) => {
    let from = dirOf(v, a), to = dirOf(v, b);
    if (norm(to - from) > 180) { const t = from; from = to; to = t; }
    return kit.angleMark(Object.assign({ v, from, to, label, font: 25, r: 26, width: 1.6 }, o));
  };
  const rt = (v, a, b, size = 15) => kit.rightMark({ v, a: dirOf(v, a), b: dirOf(v, b), size, width: 1.6 });
  // 길이 표시: 변 a-b 바깥쪽 점선 호(치수선). bulge 양수 = a→b 진행 방향의 오른쪽(화면 아래쪽) 법선
  const dim = (a, b, bulge, w = 1.8) => {
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
    const c = [mx - dy / len * bulge * 2, my + dx / len * bulge * 2];
    return `<path d="M${fmt(a[0])} ${fmt(a[1])}Q${fmt(c[0])} ${fmt(c[1])} ${fmt(b[0])} ${fmt(b[1])}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-dasharray="4 4"/>`;
  };
  const mid = (a, b, t = 0.5) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

  const add = (pdfPage, number, name, prompt, answer, solution, extra) => {
    R[`4-2i-u4-p${pdfPage}-practice-${number}`] = Object.assign({ unit: 4, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${number}`, section: "practice", group: "확인학습", name, prompt, answer, solution }, extra || {});
  };
  // 실력·심화 4-2 또는 본책 일품 등록본에 같은 문제가 열려 있으면 연결한다(copyOf = 문제은행 유형 id).
  const link = (pdfPage, number, name, copyOf) => {
    R[`4-2i-u4-p${pdfPage}-practice-${number}`] = { unit: 4, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${number}`, section: "practice", group: "확인학습", name, copyOf };
  };
  // 그림·정답을 읽을 수 없어 보류한 문항.
  const hold = (pdfPage, number, name) => {
    R[`4-2i-u4-p${pdfPage}-practice-${number}`] = { unit: 4, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${number}`, section: "practice", group: "확인학습", name, hold: true };
  };
  const path0 = d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="2.2"/>`;

  // =====================================================================
  // 147쪽 (인쇄 158쪽) 확인학습 113~119번
  // =====================================================================
  {
    const TL = [27, 40], TR = [162, 40], BR = [292, 224], BL = [27, 224], END = [393, 224];
    add(147, 113, "직각사다리꼴에서 아랫변을 늘인 바깥각 구하기",
      p("다음 도형은 사다리꼴입니다. □ 안에 알맞은 각도를 써넣으세요.") +
      fig(410, 250, "왼쪽 위와 왼쪽 아래가 직각이고 오른쪽 위 각이 125°인 사다리꼴, 아랫변을 오른쪽으로 늘이고 빈 네모가 있는 그림",
        poly([TL, TR, BR, BL]) + ln(BR, END) + rt(TL, TR, BL) + rt(BL, TL, BR) +
        mark(TR, TL, BR, "", { r: 22 }) + T(120, 82, "125°", 27) + mark(BR, TR, END, "", { r: 22 }) + rect(288, 127, 402, 190), 0.62),
      "125°",
      p("사다리꼴의 윗변과 아랫변은 평행합니다. 평행한 두 변 사이에서 같은 쪽에 있는 두 각의 크기의 합은 180°이므로 사다리꼴의 오른쪽 아래 안쪽 각은 180° - 125° = 55°입니다.") +
      p("□ 안의 각은 이 안쪽 각과 일직선(180°)을 이루므로 180° - 55° = 125°입니다."));
  }

  {
    const G = [122, 32], H = [272, 32], N = [50, 172], D = [342, 176];
    add(147, 114, "변 3개가 밑변의 절반인 사다리꼴의 각 구하기",
      p(`다음 사다리꼴 ㄱㄴㄷㄹ에서 변 ㄱㄹ, 변 ㄱㄴ, 변 ㄹㄷ의 길이는 모두 변 ㄴㄷ의 길이의 ${f(1, 2)}입니다. 각 ㄱㄹㄷ의 크기를 구하세요.`) +
      fig(393, 217, "윗변이 아랫변보다 짧은 사다리꼴 ㄱㄴㄷㄹ", poly([G, H, D, N]) + T(104, 20, "ㄱ") + T(285, 22, "ㄹ") + T(36, 184, "ㄴ") + T(352, 190, "ㄷ"), 0.7),
      "120°",
      p("변 ㄴㄷ의 가운데 점을 ㅁ이라 하면 변 ㄴㅁ과 변 ㅁㄷ의 길이는 변 ㄴㄷ의 길이의 반이므로 변 ㄱㄹ, 변 ㄱㄴ, 변 ㄹㄷ의 길이와 모두 같습니다.") +
      p("사각형 ㄱㄴㅁㄹ은 마주 보는 한 쌍의 변 ㄱㄹ, ㄴㅁ이 평행하고 길이가 같으므로 평행사변형입니다. 따라서 변 ㄹㅁ의 길이는 변 ㄱㄴ의 길이와 같습니다.") +
      p("삼각형 ㄹㅁㄷ은 세 변의 길이가 모두 같은 정삼각형이므로 각 ㄹㄷㅁ은 60°입니다.") +
      p("사다리꼴에서 변 ㄱㄹ과 변 ㄴㄷ이 평행하므로 (각 ㄱㄹㄷ) + (각 ㄹㄷㄴ) = 180°입니다. 따라서 각 ㄱㄹㄷ = 180° - 60° = 120°입니다."));
  }

  {
    const A = [82, 62], B = [255, 22], C = [383, 235], D = [42, 228];
    const f1 = [80, 230], f2 = [182, 231], f5 = [255, 232];
    add(147, 115, "사각형을 점선을 따라 잘라 사다리꼴 만들기",
      p("다음 그림과 같이 사각형을 점선을 따라 한 번 잘라 내어 사다리꼴을 만들려고 합니다. 어느 선을 따라 잘라 내야 하나요?") +
      fig(433, 256, "점선 ①~⑤가 그어진 사각형",
        poly([A, B, C, D], 3.2) + dsh(A, f1, 2.2) + dsh(A, f2, 2.2) + dsh(A, C, 2.2) + dsh(D, B, 2.2) + dsh(B, f5, 2.2) +
        circ([83, 153], 14, "1") + circ([113, 113], 14, "2") + circ([213, 133], 14, "3") + circ([205, 72], 14, "4") + circ([255, 197], 14, "5"), 0.7),
      "②",
      p("사다리꼴은 평행한 변이 한 쌍 있는 사각형입니다. 사각형을 한 번 잘라서 사다리꼴이 되려면 자른 선이 남는 사각형의 변과 평행해야 합니다.") +
      p("선 ②는 사각형의 오른쪽 변과 평행하므로 선 ②를 따라 자르면 선 ②와 오른쪽 변이 평행한 사각형이 남아 사다리꼴이 됩니다.") +
      p("선 ①, ⑤는 세로로 곧게 내려가고 선 ③, ④는 사각형을 삼각형 2개로 나누므로 사다리꼴이 되지 않습니다. 따라서 선 ②를 따라 잘라야 합니다."));
  }

  {
    const G = [155, 58], H = [327, 58], D = [327, 181], N = [28, 183];
    add(147, 116, "각이 45°인 직각사다리꼴에서 윗변의 길이 구하기",
      p("다음 사각형 ㄱㄴㄷㄹ은 사다리꼴입니다. 변 ㄱㄹ의 길이를 구하세요.") +
      fig(452, 237, "왼쪽 아래 각이 45°, 오른쪽이 직각이고 높이 17 cm, 아랫변 40 cm인 사다리꼴 ㄱㄴㄷㄹ",
        poly([G, H, D, N]) + rt(D, H, N, 17) + mark(N, D, G, "", { r: 34 }) + T(96, 162, "45°", 27) +
        dim(H, D, -28) + dim(N, D, 45) + Tb(388, 122, "17 cm", 28) + Tb(200, 216, "40 cm", 28) +
        T(148, 38, "ㄱ") + T(347, 40, "ㄹ") + T(10, 194, "ㄴ") + T(348, 186, "ㄷ"), 0.62),
      "23 cm",
      p("꼭짓점 ㄱ에서 변 ㄴㄷ에 수선을 그어 만나는 점을 ㅁ이라 하면 사각형 ㄱㅁㄷㄹ은 네 각이 모두 직각인 직사각형입니다. 따라서 선분 ㅁㄷ의 길이는 변 ㄱㄹ의 길이와 같고 선분 ㄱㅁ의 길이는 17 cm입니다.") +
      p("삼각형 ㄱㄴㅁ에서 각 ㄱㅁㄴ이 90°, 각 ㄱㄴㅁ이 45°이므로 각 ㄴㄱㅁ도 45°입니다. 두 각이 같으므로 직각이등변삼각형이고 선분 ㄴㅁ의 길이는 선분 ㄱㅁ의 길이와 같은 17 cm입니다.") +
      p("변 ㄱㄹ의 길이 = 선분 ㅁㄷ의 길이 = 40 - 17 = 23 (cm)입니다."));
  }

  {
    const G = [165, 85], H = [385, 87], N = [93, 197], D = [305, 197], M = [237, 142];
    add(147, 117, "평행사변형의 변·각·대각선의 성질로 길이와 각도 구하기",
      p("오른쪽 그림에서 사각형 ㄱㄴㄷㄹ은 평행사변형입니다. 다음 물음에 답하세요.") +
      fig(472, 250, "가로 8 cm, 비스듬한 변 5 cm, 한 각이 55°인 평행사변형 ㄱㄴㄷㄹ과 두 대각선",
        poly([G, H, D, N]) + ln(G, D) + ln(N, H) + dim(G, H, -40) + dim(H, D, -34) + Tb(272, 50, "8 cm", 28) + Tb(388, 144, "5 cm", 28) +
        mark(H, G, D, "", { r: 42 }) + T(327, 112, "55°", 27) +
        T(147, 76, "ㄱ") + T(404, 86, "ㄹ") + T(70, 206, "ㄴ") + T(330, 208, "ㄷ") + T(237, 160, "ㅁ"), 0.62) +
      p("(1) 변 ㄱㄴ의 길이를 구하세요.") + p("(2) 변 ㄴㄷ의 길이를 구하세요.") + p("(3) 각 ㄴㄱㄹ의 크기를 구하세요.") +
      p("(4) 각 ㄱㄴㄷ의 크기를 구하세요.") + p("(5) 선분 ㄱㅁ의 길이가 3 cm라면 대각선 ㄱㄷ의 길이는 얼마인가요?"),
      "(1) 5 cm (2) 8 cm (3) 125° (4) 55° (5) 6 cm",
      p("그림의 55°는 각 ㄱㄹㄷ의 크기입니다. 평행사변형은 마주 보는 변의 길이가 같고, 마주 보는 각의 크기가 같으며, 이웃하는 두 각의 크기의 합이 180°이고, 두 대각선이 서로 다른 대각선을 반으로 나눕니다.") +
      p("(1) 변 ㄱㄴ과 변 ㄹㄷ은 마주 보는 변이므로 변 ㄱㄴ = 5 cm입니다.") +
      p("(2) 변 ㄴㄷ과 변 ㄱㄹ은 마주 보는 변이므로 변 ㄴㄷ = 8 cm입니다.") +
      p("(3) 각 ㄴㄱㄹ과 각 ㄱㄹㄷ은 이웃하는 두 각이므로 각 ㄴㄱㄹ = 180° - 55° = 125°입니다.") +
      p("(4) 각 ㄱㄴㄷ과 각 ㄱㄹㄷ은 마주 보는 각이므로 각 ㄱㄴㄷ = 55°입니다.") +
      p("(5) 두 대각선은 서로 다른 대각선을 반으로 나누므로 대각선 ㄱㄷ의 길이는 선분 ㄱㅁ의 길이의 2배인 3 × 2 = 6 (cm)입니다."));
  }

  {
    const G = [205, 35], N = [30, 62], D = [222, 190], H = [390, 158];
    add(147, 118, "마주 보는 각이 같은 사각형의 둘레 구하기",
      p("사각형 ㄱㄴㄷㄹ에서 변 ㄱㄹ과 변 ㄴㄷ이 평행할 때, 사각형 ㄱㄴㄷㄹ의 둘레의 길이를 구하세요.") +
      fig(452, 246, "변 ㄱㄹ이 8 cm, 변 ㄷㄹ이 6 cm이고 각 ㄴㄱㄹ과 각 ㄴㄷㄹ이 135°인 사각형 ㄱㄴㄷㄹ",
        poly([G, N, D, H]) + mark(G, N, H, "", { r: 28 }) + T(206, 80, "135°", 27) + mark(D, N, H, "", { r: 28 }) + T(244, 148, "135°", 27) +
        dim(G, H, -46) + dim(D, H, 26) + Tb(320, 72, "8 cm", 28) + Tb(342, 198, "6 cm", 28) +
        T(205, 14, "ㄱ") + T(18, 68, "ㄴ") + T(214, 211, "ㄷ") + T(412, 158, "ㄹ"), 0.62),
      "28 cm",
      p("변 ㄱㄹ과 변 ㄴㄷ이 평행하므로 (각 ㄴㄱㄹ) + (각 ㄱㄴㄷ) = 180°이고 각 ㄱㄴㄷ = 180° - 135° = 45°입니다. 또 (각 ㄱㄹㄷ) + (각 ㄹㄷㄴ) = 180°이므로 각 ㄱㄹㄷ = 180° - 135° = 45°입니다.") +
      p("각 ㄴㄱㄹ + 각 ㄱㄹㄷ = 135° + 45° = 180°이므로 변 ㄱㄴ과 변 ㄹㄷ도 평행합니다. 마주 보는 두 쌍의 변이 평행하므로 사각형 ㄱㄴㄷㄹ은 평행사변형입니다.") +
      p("평행사변형은 마주 보는 변의 길이가 같으므로 변 ㄴㄷ = 8 cm, 변 ㄱㄴ = 6 cm입니다. 따라서 둘레는 (8 + 6) × 2 = 28 (cm)입니다."));
  }

  {
    const N = [30, 280], D = [248, 284], H = [335, 150], G = [105, 148], M = [238, 57], B = [50, 185];
    add(147, 119, "평행사변형과 정삼각형을 겹친 그림에서 각 구하기",
      p("다음은 평행사변형 ㄱㄴㄷㄹ과 정삼각형 ㅁㅂㄷ을 겹쳐 놓은 것입니다. 각 ㉠의 크기를 구하세요.") +
      fig(394, 325, "평행사변형 ㄱㄴㄷㄹ과 정삼각형 ㅁㅂㄷ이 겹친 그림, 각 ㄴ이 60°, 각 ㅁㄷㄹ이 35°, 각 ㉠",
        poly([G, N, D, H]) + poly([M, B, D]) +
        mark(N, D, G, "", { r: 28 }) + T(76, 265, "60°", 27) + mark(D, M, H, "", { r: 30 }) + T(274, 229, "35°", 27) +
        mark(D, N, B, "", { r: 34 }) + T(188, 268, "㉠", 27) +
        T(238, 40, "ㅁ") + T(94, 130, "ㄱ") + T(348, 148, "ㄹ") + T(36, 186, "ㅂ") + T(12, 288, "ㄴ") + T(254, 304, "ㄷ"), 0.62),
      "25°",
      p("평행사변형에서 이웃하는 두 각의 크기의 합은 180°이므로 각 ㄴㄷㄹ = 180° - 60° = 120°입니다.") +
      p("정삼각형의 한 각은 60°이므로 각 ㅂㄷㅁ = 60°입니다.") +
      p("각 ㄴㄷㄹ = (각 ㉠) + (각 ㅂㄷㅁ) + (각 ㅁㄷㄹ)이므로 120° = (각 ㉠) + 60° + 35°입니다. 따라서 각 ㉠ = 120° - 60° - 35° = 25°입니다."));
  }

  // =====================================================================
  // 148쪽 (인쇄 159쪽) 확인학습 120~127번
  // =====================================================================
  {
    const G = [108, 48], H = [362, 48], D = [292, 248], N = [37, 250], M = [175, 48], B = [64, 175], S = [220, 248], O = [337, 120];
    add(148, 120, "평행사변형 안에 그린 평행사변형의 각 구하기",
      p("다음 그림의 두 사각형 ㄱㄴㄷㄹ과 ㅁㅂㅅㅇ은 모두 평행사변형입니다. 각 ㅂㅅㅇ의 크기를 구하세요.") +
      fig(433, 295, "평행사변형 ㄱㄴㄷㄹ 안에 평행사변형 ㅁㅂㅅㅇ을 그린 그림, 각 ㄴ이 70°, 각 ㄱㅂㅁ이 23°, 각 ㅁㅇㄹ이 85°",
        poly([G, H, D, N]) + poly([M, B, S, O]) +
        mark(N, D, G, "", { r: 38 }) + T(84, 229, "70°", 27) + mark(B, G, M, "23°", { r: 34, labelAt: [152, 126], leader: true, font: 27 }) +
        mark(O, M, H, "", { r: 26 }) + T(320, 92, "85°", 27) + mark(S, B, O, "", { r: 28 }) +
        T(96, 34, "ㄱ") + T(175, 32, "ㅁ") + T(376, 34, "ㄹ") + T(46, 172, "ㅂ") + T(356, 128, "ㅇ") + T(20, 262, "ㄴ") + T(224, 270, "ㅅ") + T(310, 262, "ㄷ"), 0.62),
      "108°",
      p("그림의 23°는 각 ㄱㅂㅁ, 85°는 각 ㅁㅇㄹ의 크기이고 70°는 각 ㄱㄴㄷ의 크기입니다.") +
      p("평행사변형 ㄱㄴㄷㄹ에서 마주 보는 각의 크기가 같으므로 각 ㄹ = 각 ㄴ = 70°이고, 이웃하는 두 각의 크기의 합이 180°이므로 각 ㄱ = 180° - 70° = 110°입니다.") +
      p("삼각형 ㄱㅂㅁ에서 각 ㄱㅁㅂ = 180° - 110° - 23° = 47°입니다.") +
      p("삼각형 ㅁㄹㅇ에서 각 ㄹㅁㅇ = 180° - 70° - 85° = 25°입니다.") +
      p("변 ㄱㄹ은 일직선이므로 각 ㅂㅁㅇ = 180° - 47° - 25° = 108°입니다.") +
      p("평행사변형 ㅁㅂㅅㅇ에서 마주 보는 각의 크기가 같으므로 각 ㅂㅅㅇ = 각 ㅂㅁㅇ = 108°입니다."));
  }

  add(148, 121, "이웃하는 두 변의 길이의 차와 둘레로 두 변의 길이 구하기",
    p("이웃하는 두 변의 길이의 차가 9 cm이고, 둘레의 길이가 66 cm인 평행사변형이 있습니다. 이 평행사변형의 이웃하는 두 변의 길이를 각각 구하세요."),
    "12 cm, 21 cm",
    p("평행사변형은 마주 보는 변의 길이가 같으므로 둘레는 (이웃하는 두 변의 길이의 합) × 2입니다. 따라서 이웃하는 두 변의 길이의 합은 66 ÷ 2 = 33 (cm)입니다.") +
    p("두 변의 길이의 합이 33 cm, 차가 9 cm이므로 긴 변은 (33 + 9) ÷ 2 = 21 (cm), 짧은 변은 (33 - 9) ÷ 2 = 12 (cm)입니다."));

  {
    // 5배 확대 그림의 좌표에 0.6을 곱해 쓴다.
    const k = q => [q[0] * 0.6, q[1] * 0.6];
    const P1 = k([155, 85]), P2 = k([750, 82]), P3 = k([725, 140]), P4 = k([490, 30]), P5 = k([20, 385]), P6 = k([75, 385]);
    const I1 = k([430, 85]), I2 = k([607, 85]);
    const arrow = (a, b) => {
      const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), s = 11, w = 0.45;
      const e1 = [b[0] - s * Math.cos(ang - w), b[1] - s * Math.sin(ang - w)], e2 = [b[0] - s * Math.cos(ang + w), b[1] - s * Math.sin(ang + w)];
      return ln(a, b, 1.6) + pline([e1, b, e2], 1.6);
    };
    add(148, 122, "평행사변형 모양의 종이를 접었을 때 ㉠과 ㉡의 크기 구하기",
      p("다음 그림은 평행사변형 모양의 종이를 접은 것입니다. ㉠과 ㉡의 크기를 각각 구하세요.") +
      fig(492, 246, "평행사변형 모양의 종이의 한 귀퉁이를 접은 그림, 왼쪽 위 각이 115°, 접은 선과 접힌 변 사이의 각이 20°, 각 ㉠과 ㉡",
        pline([P2, P1, P5, P6, P3]) + ln(P2, P3) + ln(P1, I1) + ln(I2, P2) + ln(I1, I2, 1.8, "4 4") + ln(P6, P4) + ln(P4, P3) + ln(P6, P3) +
        mark(P1, P2, P5, "", { r: 34 }) + T(114, 98, "115°", 29) +
        mark(P6, P3, P4, "", { r: 48 }) + T(168, 150, "20°", 29) + arrow(k([245, 290]), k([160, 333])) +
        mark(P3, P4, P6, "", { r: 33 }) + circ(k([608, 135]), 15, "ㄱ") +
        mark(I2, P4, k([400, 85]), "", { r: 41 }) + circ(k([375, 45]), 15, "ㄴ") + arrow(k([408, 50]), k([520, 67])), 0.9),
      "㉠ 45°, ㉡ 25°",
      p("그림의 115°는 평행사변형의 왼쪽 위 각입니다. 평행사변형에서 마주 보는 각의 크기가 같으므로 오른쪽 아래 각도 115°이고, 이웃하는 두 각의 합이 180°이므로 오른쪽 위 각은 180° - 115° = 65°입니다.") +
      p("접은 선을 기준으로 접기 전과 접은 뒤의 모양은 서로 같습니다. 접힌 부분은 오른쪽 아래 꼭짓점이 있는 삼각형이고, 이 삼각형에서 접은 선과 아랫변이 이루는 각은 20°(그림의 20°와 같은 각)입니다.") +
      p("접히기 전 삼각형의 세 각은 20°, 115°와 나머지 한 각이므로 나머지 한 각은 180° - 20° - 115° = 45°입니다. ㉠은 이 각과 같은 각이므로 ㉠ = 45°입니다.") +
      p("오른쪽 변은 일직선이므로 ㉠이 있는 꼭짓점에서 (접히기 전 45°) + (㉠ 45°) + (그 위의 각) = 180°이고, 그 위의 각은 90°입니다.") +
      p("오른쪽 위 꼭짓점이 있는 작은 삼각형의 세 각은 65°, 90°와 나머지 한 각이고 나머지 한 각은 180° - 65° - 90° = 25°입니다. ㉡은 이 각과 맞꼭지각이므로 ㉡ = 25°입니다."));
  }

  {
    const G = [97, 47], H = [318, 47], D = [275, 190], N = [52, 190];
    add(148, 123, "마주 보는 변의 길이가 같은 평행사변형에서 한 변의 길이 구하기",
      p("다음 그림에서 사각형 ㄱㄴㄷㄹ은 평행사변형입니다. 변 ㄱㄹ과 변 ㄱㄴ의 길이의 차가 4 cm이고, 평행사변형의 네 변의 길이의 합은 48 cm입니다. 변 ㄹㄷ의 길이를 구하세요. (단, 변 ㄱㄹ의 길이가 변 ㄱㄴ의 길이보다 깁니다.)") +
      fig(394, 226, "평행사변형 ㄱㄴㄷㄹ", poly([G, H, D, N]) + T(80, 35, "ㄱ") + T(334, 37, "ㄹ") + T(37, 206, "ㄴ") + T(291, 207, "ㄷ"), 0.62),
      "10 cm",
      p("평행사변형은 마주 보는 변의 길이가 같으므로 네 변의 길이의 합은 (변 ㄱㄹ + 변 ㄱㄴ) × 2 = 48 (cm)입니다. 따라서 변 ㄱㄹ과 변 ㄱㄴ의 길이의 합은 48 ÷ 2 = 24 (cm)입니다.") +
      p("합이 24 cm, 차가 4 cm이므로 변 ㄱㄹ = (24 + 4) ÷ 2 = 14 (cm), 변 ㄱㄴ = (24 - 4) ÷ 2 = 10 (cm)입니다.") +
      p("변 ㄹㄷ은 변 ㄱㄴ과 마주 보는 변이므로 변 ㄹㄷ = 10 cm입니다."));
  }

  {
    const G = [135, 50], N = [62, 175], D = [203, 176], M = [418, 52], H = [488, 175];
    add(148, 124, "정삼각형과 평행사변형을 붙인 사다리꼴의 둘레 구하기",
      p("다음 그림은 정삼각형과 평행사변형을 겹치지 않게 붙여 놓은 것입니다. 변 ㄱㅁ의 길이가 변 ㄱㄴ의 길이의 2배일 때 사다리꼴 ㄱㄴㄹㅁ의 둘레는 몇 cm인가요?") +
      fig(590, 217, "정삼각형 ㄱㄴㄷ과 평행사변형 ㄱㄷㄹㅁ을 붙인 도형, 변 ㅁㄹ의 길이 8 cm",
        ln(G, N, 1.8) + ln(G, D, 1.8) + ln(M, H, 1.8) + ln(G, M, 1.8, "3 4") + ln(N, H, 1.8, "3 4") +
        dim(M, H, -30) + Tb(502, 100, "8 cm", 28) + T(121, 34, "ㄱ") + T(426, 34, "ㅁ") + T(44, 186, "ㄴ") + T(209, 195, "ㄷ") + T(509, 187, "ㄹ"), 0.62),
      "56 cm",
      p("삼각형 ㄱㄴㄷ은 정삼각형이므로 변 ㄱㄴ, 변 ㄴㄷ, 변 ㄱㄷ의 길이가 모두 같습니다. 사각형 ㄱㄷㄹㅁ은 평행사변형이므로 마주 보는 변 ㄱㄷ과 변 ㅁㄹ의 길이가 같아 변 ㄱㄷ = 8 cm이고, 따라서 변 ㄱㄴ = 변 ㄴㄷ = 8 cm입니다.") +
      p("변 ㄱㅁ은 변 ㄱㄴ의 2배이므로 8 × 2 = 16 (cm)이고, 마주 보는 변 ㄷㄹ도 16 cm입니다.") +
      p("사다리꼴 ㄱㄴㄹㅁ의 네 변은 변 ㄱㄴ 8 cm, 변 ㄴㄹ 8 + 16 = 24 (cm), 변 ㄹㅁ 8 cm, 변 ㅁㄱ 16 cm이므로 둘레는 8 + 24 + 8 + 16 = 56 (cm)입니다."));
  }

  {
    const G = [52, 87], M = [192, 87], H = [455, 85], N = [115, 255], D = [250, 252];
    add(148, 125, "사다리꼴을 평행사변형과 이등변삼각형으로 나누어 둘레 구하기",
      p("다음 그림에서 사다리꼴 ㄱㄴㄷㄹ의 둘레의 길이를 구하세요.") +
      fig(550, 315, "윗변 ㄱㄹ 위에 점 ㅁ이 있고, 변 ㅁㄹ 9 cm, 선분 ㅁㄷ 8 cm, 변 ㄴㄷ 5 cm이며 각 ㄱ 70°, 각 ㄷㅁㄹ 70°, 각 ㄹ 40°인 사다리꼴",
        poly([G, N, D, H]) + ln(M, D) +
        dim(M, H, -40) + Tb(330, 48, "9 cm", 28) + dim(M, D, 38) + Tb(168, 164, "8 cm", 28) + dim(N, D, 24) + Tb(190, 283, "5 cm", 28) +
        mark(G, M, N, "", { r: 36 }) + T(104, 114, "70°", 27) + mark(M, H, D, "", { r: 36 }) + T(262, 114, "70°", 27) + mark(H, M, D, "", { r: 40 }) + T(376, 108, "40°", 27) +
        T(40, 66, "ㄱ") + T(180, 66, "ㅁ") + T(477, 82, "ㄹ") + T(94, 272, "ㄴ") + T(268, 266, "ㄷ"), 0.62),
      "36 cm",
      p("변 ㄱㄹ과 변 ㄴㄷ은 평행합니다. 변 ㄱㄴ과 선분 ㅁㄷ은 각 ㄴㄱㅁ과 각 ㄷㅁㄹ이 70°로 같은 위치의 각이므로 평행합니다. 따라서 사각형 ㄱㄴㄷㅁ은 마주 보는 두 쌍의 변이 평행한 평행사변형입니다.") +
      p("평행사변형에서 마주 보는 변의 길이가 같으므로 변 ㄱㅁ = 변 ㄴㄷ = 5 cm, 변 ㄱㄴ = 선분 ㅁㄷ = 8 cm입니다.") +
      p("삼각형 ㅁㄷㄹ에서 각 ㅁㄷㄹ = 180° - 70° - 40° = 70°이므로 각 ㄷㅁㄹ과 각 ㅁㄷㄹ이 같아 이등변삼각형입니다. 따라서 변 ㄷㄹ = 변 ㅁㄹ = 9 cm입니다.") +
      p("변 ㄱㄹ = 5 + 9 = 14 (cm)이므로 사다리꼴 ㄱㄴㄷㄹ의 둘레는 8 + 5 + 9 + 14 = 36 (cm)입니다."));
  }

  {
    const G = [165, 50], H = [437, 50], D = [315, 208], M = [240, 208], N = [45, 208];
    add(148, 126, "평행사변형에서 이등변삼각형을 이용해 각 구하기",
      p("다음 사각형 ㄱㄴㄷㄹ은 평행사변형입니다. 각 ㄹㄷㅁ의 크기를 구하세요.") +
      fig(570, 266, "평행사변형 ㄱㄴㄷㄹ의 변 ㄴㄷ 위에 점 ㅁ이 있고 선분 ㄱㅁ을 그은 그림, 각 ㄴㄱㅁ 65°, 선분 ㄴㅁ 7 cm, 변 ㄷㄹ 7 cm",
        poly([G, N, D, H]) + ln(G, M) + mark(G, N, M, "", { r: 34 }) + T(166, 117, "65°", 27) + mark(D, M, H, "", { r: 26 }) +
        dim(N, M, 26) + Tb(140, 238, "7 cm", 28) + dim(D, H, 30) + Tb(440, 148, "7 cm", 28) +
        T(165, 30, "ㄱ") + T(456, 38, "ㄹ") + T(24, 224, "ㄴ") + T(252, 226, "ㅁ") + T(336, 226, "ㄷ"), 0.62),
      "130°",
      p("평행사변형은 마주 보는 변의 길이가 같으므로 변 ㄱㄴ = 변 ㄷㄹ = 7 cm입니다. 선분 ㄴㅁ도 7 cm이므로 삼각형 ㄱㄴㅁ은 변 ㄱㄴ과 변 ㄴㅁ의 길이가 같은 이등변삼각형입니다.") +
      p("이등변삼각형에서 길이가 같은 두 변의 사이에 있지 않은 두 각의 크기가 같으므로 각 ㄴㅁㄱ = 각 ㄴㄱㅁ = 65°이고, 각 ㄱㄴㅁ = 180° - 65° - 65° = 50°입니다.") +
      p("평행사변형에서 이웃하는 두 각의 크기의 합은 180°이므로 각 ㄴㄷㄹ = 180° - 50° = 130°입니다. 점 ㅁ은 변 ㄴㄷ 위에 있으므로 각 ㄹㄷㅁ = 각 ㄴㄷㄹ = 130°입니다."));
  }

  {
    const X = i => 20 + 31 * i, Y = j => 20 + 31 * j;
    const grid = (extra = "", w = 342) => {
      let dots = "";
      for (let j = 0; j < 11; j += 1) for (let i = 0; i < 11; i += 1) dots += dot([X(i), Y(j)], 3.2);
      return dots + extra;
    };
    const a = [5, 1], b = [4, 5], c = [8, 5];
    const at = q => [X(q[0]), Y(q[1])];
    const big = q => dot(at(q), 7);
    const given = big(a) + big(b) + big(c);
    const tri = (list, newPoint) => poly(list.map(at), 2.6) + dot(at(newPoint), 8) + `<circle cx="${X(newPoint[0])}" cy="${Y(newPoint[1])}" r="12" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
    const panel = (list, newPoint, label) => `<div style="flex:1 1 30%;min-width:140px;text-align:center"><svg viewBox="0 0 342 342" style="width:100%;height:auto;display:block;margin:4px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${grid(given + tri(list, newPoint))}</svg></div>`;
    add(148, 127, "점판에서 세 점과 이어 평행사변형이 되는 나머지 꼭짓점 찾기",
      p("아래 그림과 같은 점판에서 주어진 세 개의 점과 연결하여 평행사변형이 되도록 하는 나머지 하나의 꼭짓점을 모두 찾고 평행사변형을 그려 보세요.") +
      fig(342, 342, "가로 11개, 세로 11개의 점이 찍힌 점판, 큰 점 3개가 표시되어 있음", grid(given), 0.62),
      "나머지 꼭짓점은 3곳입니다(정답 그림 참고).",
      p("주어진 세 점을 위쪽 점, 왼쪽 아래 점, 오른쪽 아래 점이라 합니다. 세 점 중 두 점을 이은 선분을 평행사변형의 한 대각선으로 보면 나머지 한 점이 다른 대각선의 한 끝이 되고, 두 대각선은 서로 다른 대각선을 반으로 나눕니다. 대각선을 어느 두 점으로 정하는가에 따라 꼭짓점이 하나씩 정해지므로 모두 3곳입니다.") +
      p("· 위쪽 점과 왼쪽 아래 점이 대각선일 때: 오른쪽 아래 점의 맞은편, 점판의 왼쪽 위에 꼭짓점이 생깁니다.") +
      p("· 위쪽 점과 오른쪽 아래 점이 대각선일 때: 왼쪽 아래 점의 맞은편, 점판의 오른쪽 위에 꼭짓점이 생깁니다.") +
      p("· 왼쪽 아래 점과 오른쪽 아래 점이 대각선일 때: 위쪽 점의 맞은편, 점판의 아래쪽에 꼭짓점이 생깁니다.") +
      p("세 곳 모두 점판 안에 있으므로 구하는 꼭짓점은 3곳입니다."),
      { answerVisual: p("나머지 꼭짓점을 큰 동그라미로 표시하고 만든 평행사변형 3개입니다.") +
        `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">` +
        panel([a, c, b, [1, 1]], [1, 1], "왼쪽 위에 꼭짓점을 찍어 만든 평행사변형") +
        panel([a, b, c, [9, 1]], [9, 1], "오른쪽 위에 꼭짓점을 찍어 만든 평행사변형") +
        panel([b, a, c, [7, 9]], [7, 9], "아래쪽에 꼭짓점을 찍어 만든 평행사변형") + `</div>` });
  }

  // =====================================================================
  // 149쪽 (인쇄 160쪽) 확인학습 128~135번
  // =====================================================================
  {
    const G = [103, 43], H = [288, 43], D = [222, 188], N = [33, 187], M = [250, 120];
    add(149, 128, "평행사변형 안의 삼각형에서 각 ㄱㅁㄹ 구하기",
      p("다음 사각형 ㄱㄴㄷㄹ은 평행사변형입니다. 각 ㄱㅁㄹ의 크기를 구하세요.") +
      fig(374, 237, "평행사변형 ㄱㄴㄷㄹ의 변 ㄹㄷ 위에 점 ㅁ을 잡고 선분 ㄱㅁ을 그은 그림, 각 ㅁㄱㄹ 29°, 각 ㄴㄷㄹ 116°",
        poly([G, N, D, H]) + ln(G, M) + mark(G, H, M, "", { r: 36 }) + T(182, 62, "29°", 27) + mark(D, N, H, "", { r: 28 }) + T(168, 155, "116°", 27) + mark(M, G, H, "", { r: 22 }) +
        T(90, 28, "ㄱ") + T(308, 30, "ㄹ") + T(270, 130, "ㅁ") + T(238, 202, "ㄷ") + T(14, 198, "ㄴ"), 0.62),
      "87°",
      p("평행사변형에서 이웃하는 두 각의 크기의 합이 180°이므로 각 ㄱㄹㄷ = 180° - 116° = 64°입니다.") +
      p("삼각형 ㄱㅁㄹ의 세 각의 크기의 합은 180°이므로 각 ㄱㅁㄹ = 180° - 29° - 64° = 87°입니다."));
  }

  {
    const G = [70, 35], M = [228, 35], H = [338, 37], N = [140, 170], D = [412, 172];
    add(149, 129, "평행사변형을 나눈 사다리꼴의 둘레 구하기",
      p("다음 그림에서 평행사변형 ㄱㄴㄷㄹ에서 변 ㄴㄷ의 길이는 10 cm, 변 ㄷㄹ의 길이는 6 cm일 때 사다리꼴 ㅁㄴㄷㄹ의 둘레의 길이를 구하세요.") +
      fig(492, 246, "평행사변형 ㄱㄴㄷㄹ의 변 ㄱㄹ 위에 점 ㅁ을 잡고 선분 ㅁㄴ을 그은 그림, 각 ㄱㄴㅁ 60°, 각 ㄴㄷㄹ 60°, 변 ㄴㄷ 10 cm, 변 ㄷㄹ 6 cm",
        poly([G, N, D, H]) + ln(M, N) + mark(N, M, G, "", { r: 30 }) + T(142, 126, "60°", 27) + mark(D, N, H, "", { r: 34 }) + T(372, 150, "60°", 27) +
        dim(H, D, -34) + Tb(402, 96, "6 cm", 28) + dim(N, D, 40) + Tb(300, 205, "10 cm", 28) +
        T(54, 28, "ㄱ") + T(236, 20, "ㅁ") + T(354, 30, "ㄹ") + T(128, 186, "ㄴ") + T(431, 176, "ㄷ"), 0.62),
      "26 cm",
      p("평행사변형에서 마주 보는 각의 크기가 같으므로 각 ㄱㄴㄷ = 180° - 60° = 120°이고, 선분 ㄴㅁ이 각 ㄱㄴㄷ을 반으로 나눕니다. (각 ㄱㄴㅁ = 각 ㅁㄴㄷ = 60°)") +
      p("변 ㄱㄹ과 변 ㄴㄷ이 평행하므로 엇각인 각 ㄱㅁㄴ = 각 ㅁㄴㄷ = 60°입니다. 삼각형 ㄱㄴㅁ은 세 각이 모두 60°인 정삼각형이므로 변 ㄱㅁ = 선분 ㄴㅁ = 변 ㄱㄴ = 6 cm입니다.") +
      p("변 ㄱㄹ = 변 ㄴㄷ = 10 cm이므로 변 ㅁㄹ = 10 - 6 = 4 (cm)입니다.") +
      p("사다리꼴 ㅁㄴㄷㄹ의 둘레는 선분 ㅁㄴ 6 + 변 ㄴㄷ 10 + 변 ㄷㄹ 6 + 변 ㄹㅁ 4 = 26 (cm)입니다."));
  }

  {
    const G = [150, 60], H = [268, 58], N = [65, 215], M = [172, 215], D = [355, 213];
    add(149, 130, "사다리꼴을 평행사변형과 정삼각형으로 나누어 네 변의 길이의 합 구하기",
      p("다음 사각형 ㄱㄴㄷㄹ은 사다리꼴입니다. 선분 ㄱㄴ과 선분 ㄹㅁ이 평행할 때, 사각형 ㄱㄴㄷㄹ의 네 변의 길이의 합을 구하세요.") +
      fig(433, 276, "윗변 ㄱㄹ 5 cm, 아랫변 ㄴㄷ 13 cm인 사다리꼴 ㄱㄴㄷㄹ과 선분 ㄹㅁ, 각 ㄱ 120°, 각 ㄷ 60°",
        poly([G, N, D, H]) + ln(H, M) + mark(G, H, N, "", { r: 26 }) + T(192, 96, "120°", 27) + mark(D, N, H, "", { r: 30 }) + T(312, 192, "60°", 27) +
        dim(G, H, -36) + Tb(216, 38, "5 cm", 28) + dim(N, D, 36) + Tb(216, 252, "13 cm", 28) +
        T(132, 52, "ㄱ") + T(286, 50, "ㄹ") + T(48, 226, "ㄴ") + T(172, 233, "ㅁ") + T(376, 211, "ㄷ"), 0.62),
      "34 cm",
      p("선분 ㄱㄴ과 선분 ㄹㅁ이 평행하고 변 ㄱㄹ과 변 ㄴㅁ(변 ㄴㄷ)도 평행하므로 사각형 ㄱㄴㅁㄹ은 평행사변형입니다. 따라서 선분 ㄴㅁ = 변 ㄱㄹ = 5 cm이고 선분 ㅁㄷ = 13 - 5 = 8 (cm)입니다.") +
      p("평행사변형에서 마주 보는 각의 크기가 같고 각 ㄴㄱㄹ = 120°이므로 각 ㄱㄴㅁ = 180° - 120° = 60°입니다. 선분 ㄱㄴ과 선분 ㄹㅁ이 평행하므로 동위각인 각 ㄹㅁㄷ = 각 ㄱㄴㅁ = 60°입니다.") +
      p("삼각형 ㄹㅁㄷ에서 각 ㄹㅁㄷ = 각 ㅁㄷㄹ = 60°이므로 각 ㅁㄹㄷ도 60°이고 정삼각형입니다. 따라서 선분 ㄹㅁ = 변 ㄷㄹ = 선분 ㅁㄷ = 8 cm이고, 변 ㄱㄴ = 선분 ㄹㅁ = 8 cm입니다.") +
      p("네 변의 길이의 합은 변 ㄱㄴ 8 + 변 ㄴㄷ 13 + 변 ㄷㄹ 8 + 변 ㄹㄱ 5 = 34 (cm)입니다."));
  }

  {
    const A1 = [43, 195], A2 = [80, 255], A3 = [343, 98], A4 = [305, 38];
    const B1 = [90, 67], B2 = [62, 118], B3 = [278, 254], B4 = [305, 203];
    const L = [114.6, 152.1], Rt = [238, 160.6];
    const strip = list => `<polygon points="${pts(list)}" fill="#8a8a8a" fill-opacity="0.32" stroke="${INK}" stroke-width="2.4"/>`;
    add(149, 131, "크기가 다른 직사각형 종이 2장을 겹친 그림에서 각 구하기",
      p("다음 그림과 같이 크기가 다른 직사각형 모양의 종이 2장을 겹쳐 놓았습니다. ㉠의 크기를 구하세요.") +
      fig(374, 296, "크기가 다른 직사각형 모양의 종이 2장이 X자로 겹쳐 있고, 왼쪽 겹친 부분 바깥의 각이 65°, 오른쪽 바깥의 각이 ㉠",
        strip([A1, A2, A3, A4]) + strip([B1, B2, B3, B4]) +
        mark(L, [L[0] - 60, L[1] + 36], [L[0] - 60, L[1] - 37], "", { r: 30 }) + T(50, 158, "65°", 27) +
        mark(Rt, [Rt[0] + 60, Rt[1] - 36], [Rt[0] + 60, Rt[1] + 38], "", { r: 30 }) + circ([296, 160], 15, "ㄱ"), 0.62),
      "65°",
      p("두 직사각형 모양의 종이의 변끼리 서로 평행하므로 겹친 부분은 마주 보는 두 쌍의 변이 평행한 평행사변형입니다.") +
      p("그림의 65°는 겹친 부분의 왼쪽 꼭짓점에서 겹친 부분의 각과 맞꼭지각입니다. 따라서 겹친 부분의 왼쪽 꼭짓점의 각은 65°입니다.") +
      p("평행사변형에서 마주 보는 각의 크기가 같으므로 겹친 부분의 오른쪽 꼭짓점의 각도 65°이고, ㉠은 이 각과 맞꼭지각이므로 ㉠ = 65°입니다."));
  }

  {
    const G = [160, 62], H = [315, 62], N = [92, 238], D = [385, 238], M = [250, 238];
    add(149, 132, "평행한 선분으로 사다리꼴을 나누어 변 구하기",
      p("다음 사각형 ㄱㄴㄷㄹ은 사다리꼴입니다. 변 ㄱㄴ에 평행한 변 ㄹㅁ을 그었을 때, 변 ㅁㄷ의 길이를 구하세요.") +
      fig(472, 324, "윗변 ㄱㄹ 8 cm, 아랫변 ㄴㄷ 15 cm, 변 ㄱㄴ과 변 ㄹㄷ이 각각 10 cm인 사다리꼴 ㄱㄴㄷㄹ과 선분 ㄹㅁ",
        poly([G, N, D, H]) + ln(H, M) +
        dim(G, H, -30) + Tb(232, 38, "8 cm", 28) + dim(N, G, -48) + Tb(78, 136, "10 cm", 28) + dim(H, D, -50) + Tb(397, 145, "10 cm", 28) + dim(N, D, 34) + Tb(232, 272, "15 cm", 28) +
        T(146, 50, "ㄱ") + T(326, 48, "ㄹ") + T(74, 246, "ㄴ") + T(250, 254, "ㅁ") + T(404, 246, "ㄷ"), 0.62),
      "7 cm",
      p("변 ㄱㄴ과 선분 ㄹㅁ이 평행하고 변 ㄱㄹ과 변 ㄴㅁ(변 ㄴㄷ)도 평행하므로 사각형 ㄱㄴㅁㄹ은 평행사변형입니다.") +
      p("평행사변형에서 마주 보는 변의 길이가 같으므로 선분 ㄴㅁ = 변 ㄱㄹ = 8 cm이고, 선분 ㄹㅁ = 변 ㄱㄴ = 10 cm입니다.") +
      p("변 ㅁㄷ = 변 ㄴㄷ - 선분 ㄴㅁ = 15 - 8 = 7 (cm)입니다."));
  }

  {
    const G = [52, 43], H = [430, 40], N = [150, 128], D = [335, 128], M = [222, 42];
    add(149, 133, "평행사변형과 이등변삼각형을 붙여 만든 사다리꼴의 각 구하기",
      p("다음 도형은 평행사변형과 이등변삼각형을 겹치지 않게 붙여 만든 사다리꼴입니다. 각 ㄴㄷㄹ의 크기를 구하세요.") +
      fig(531, 197, "평행사변형 ㄱㄴㄷㅁ과 이등변삼각형 ㅁㄷㄹ을 붙여 만든 사다리꼴 ㄱㄴㄷㄹ, 각 ㅁㄹㄷ 40°",
        poly([G, N, D, H]) + ln(M, D) + mark(D, N, H, "", { r: 24 }) + mark(H, M, D, "", { r: 38 }) + T(376, 70, "40°", 27) +
        T(34, 38, "ㄱ") + T(222, 24, "ㅁ") + T(447, 38, "ㄹ") + T(138, 143, "ㄴ") + T(345, 145, "ㄷ"), 0.62),
      "140°",
      p("이등변삼각형 ㅁㄷㄹ은 변 ㄷㅁ과 변 ㄷㄹ의 길이가 같으므로 각 ㄷㅁㄹ = 각 ㅁㄹㄷ = 40°이고, 각 ㅁㄷㄹ = 180° - 40° - 40° = 100°입니다.") +
      p("변 ㄱㄹ과 변 ㄴㄷ이 평행하므로 엇각인 각 ㄴㄷㅁ = 각 ㄷㅁㄹ = 40°입니다.") +
      p("각 ㄴㄷㄹ = 각 ㄴㄷㅁ + 각 ㅁㄷㄹ = 40° + 100° = 140°입니다."));
  }

  {
    const G = [135, 48], H = [385, 48], N = [60, 178], D = [310, 178], M = [278, 48];
    const tick = (v, a, b, r) => { // 같은 각 표시: 호 위의 짧은 가위표
      let from = dirOf(v, a), to = dirOf(v, b);
      if (norm(to - from) > 180) { const t = from; from = to; to = t; }
      const m = (from + norm(to - from) / 2) * Math.PI / 180, c = [v[0] + r * Math.cos(m), v[1] - r * Math.sin(m)], s = 6;
      return ln([c[0] - s, c[1] - s], [c[0] + s, c[1] + s], 1.6) + ln([c[0] - s, c[1] + s], [c[0] + s, c[1] - s], 1.6);
    };
    add(149, 134, "각이 같도록 선분을 그은 평행사변형에서 각 구하기",
      p("아래 도형은 평행사변형 ㄱㄴㄷㄹ 안에 각 ㄱㄴㅁ과 각 ㄷㄴㅁ의 크기가 같도록 선분 ㄴㅁ을 그은 것입니다. 각 ㄴㅁㄹ의 크기를 구하세요.") +
      fig(453, 226, "평행사변형 ㄱㄴㄷㄹ의 변 ㄱㄹ 위에 점 ㅁ을 잡고 선분 ㄴㅁ을 그은 그림, 각 ㄱㄴㅁ과 각 ㄷㄴㅁ이 같고 각 ㅁㄹㄷ 60°",
        poly([G, N, D, H]) + ln(N, M) + mark(N, G, M, "", { r: 44 }) + tick(N, G, M, 44) + mark(N, M, D, "", { r: 58 }) + tick(N, M, D, 58) +
        mark(H, M, D, "", { r: 38 }) + T(338, 82, "60°", 27) + mark(M, N, H, "", { r: 26 }) +
        T(122, 36, "ㄱ") + T(406, 38, "ㄹ") + T(40, 186, "ㄴ") + T(322, 192, "ㄷ") + T(278, 30, "ㅁ"), 0.62),
      "150°",
      p("평행사변형에서 마주 보는 각의 크기가 같으므로 각 ㄱㄴㄷ = 각 ㄱㄹㄷ = 60°입니다.") +
      p("각 ㄱㄴㅁ = 각 ㄷㄴㅁ이므로 각 ㄷㄴㅁ = 60° ÷ 2 = 30°입니다.") +
      p("변 ㄱㄹ과 변 ㄴㄷ이 평행하므로 이웃하는 두 각인 각 ㄴㅁㄹ과 각 ㅁㄴㄷ의 크기의 합은 180°입니다. 따라서 각 ㄴㅁㄹ = 180° - 30° = 150°입니다."));
  }

  {
    const K = q => [q[0], q[1]];
    const A = [135, 65], B = [318, 66], C = [222, 145], D = [38, 143];
    const rg = [512, 45], rh = [644, 45], rd = [595, 85], rn = [378, 158], rm = [470, 80];
    const blockArrow = [[345, 98], [365, 98], [365, 88], [385, 108], [365, 128], [365, 118], [345, 118]];
    add(149, 135, "평행사변형 모양의 종이를 접었을 때 각 구하기",
      p("다음과 같이 평행사변형 모양의 종이를 아래쪽 변과 왼쪽 변이 만나도록 접었습니다. 각 ㄴㄷㄹ은 몇 도인가요?") +
      fig(728, 200, "왼쪽 아래 각이 40°인 평행사변형 모양의 종이와, 아래쪽 변과 왼쪽 변이 만나도록 접은 모양 ㄱㄴㄷㄹ",
        poly([A, B, C, D], 2.4, "#ececec") + mark(D, C, A, "", { r: 28 }) + T(86, 128, "40°", 27) +
        poly(blockArrow, 2.2) +
        poly([rg, rh, rd, rn], 2.4, "#ececec") + ln(rm, rd, 2, "5 4") + mark(rd, rn, rh, "", { r: 22 }) +
        T(510, 27, "ㄱ") + T(662, 40, "ㄹ") + T(455, 73, "ㅁ") + T(616, 93, "ㄷ") + T(365, 176, "ㄴ"), 0.62),
      "160°",
      p("평행사변형에서 이웃하는 두 각의 크기의 합이 180°이므로 40°인 각의 이웃하는 각, 즉 오른쪽 아래 각은 180° - 40° = 140°입니다.") +
      p("40°인 각의 꼭짓점을 ㄴ이라 하면 아래쪽 변과 왼쪽 변이 만나도록 접었으므로 접는 선 ㄴㄷ은 이 각을 반으로 나눕니다. 따라서 접는 선과 아래쪽 변이 이루는 각은 40° ÷ 2 = 20°입니다.") +
      p("접힌 부분의 삼각형(꼭짓점 ㄴ, 오른쪽 아래 꼭짓점, ㄷ)에서 세 각의 크기의 합이 180°이므로 꼭짓점 ㄷ의 각은 180° - 20° - 140° = 20°입니다.") +
      p("변 ㄷㄹ은 곧은 선이므로 각 ㄴㄷㄹ = 180° - 20° = 160°입니다."));
  }

  // =====================================================================
  // 150쪽 (인쇄 161쪽) 확인학습 136~143번 — 교재 PDF 150쪽은 위아래가 뒤집혀 스캔되어 있다.
  // =====================================================================
  {
    const G = [105, 52], H = [350, 52], D = [292, 185], N = [52, 183], M = [212, 188];
    add(150, 136, "평행사변형에서 이등변삼각형을 이용해 변의 길이 구하기",
      p("다음 사각형 ㄱㄴㄷㄹ은 평행사변형입니다. 변 ㄱㄹ의 길이를 구하세요.") +
      fig(412, 256, "변 ㄴㄷ 위에 점 ㅁ을 잡고 선분 ㄱㅁ(9 cm)을 그은 평행사변형 ㄱㄴㄷㄹ, 각 ㄴㄱㅁ 65°, 각 ㄱㄹㄷ 65°, 선분 ㅁㄷ 4 cm",
        poly([G, N, D, H]) + ln(G, M) + mark(G, N, M, "", { r: 32 }) + T(120, 102, "65°", 27) + mark(H, G, D, "", { r: 32 }) + T(300, 84, "65°", 27) +
        dim(G, M, -40) + Tb(221, 104, "9 cm", 28) + dim(M, D, 22) + Tb(254, 210, "4 cm", 28) +
        T(96, 36, "ㄱ") + T(368, 40, "ㄹ") + T(34, 190, "ㄴ") + T(200, 202, "ㅁ") + T(310, 196, "ㄷ"), 0.62),
      "13 cm",
      p("평행사변형에서 마주 보는 각의 크기가 같으므로 각 ㄴ = 각 ㄹ = 65°입니다.") +
      p("삼각형 ㄱㄴㅁ에서 각 ㄱㄴㅁ = 각 ㄴㄱㅁ = 65°로 두 각이 같으므로 이등변삼각형이고, 선분 ㅁㄴ = 선분 ㅁㄱ = 9 cm입니다.") +
      p("변 ㄴㄷ = 선분 ㄴㅁ + 선분 ㅁㄷ = 9 + 4 = 13 (cm)이고, 평행사변형에서 마주 보는 변의 길이가 같으므로 변 ㄱㄹ = 변 ㄴㄷ = 13 cm입니다."));
  }

  {
    const G = [50, 63], H = [325, 63], D = [325, 232], N = [50, 232], M = [207, 63], B = [165, 232];
    const gray = "#9b9b9b";
    add(150, 137, "콩고의 국기에서 직사각형의 네 변의 길이의 합 구하기",
      p("다음은 수민이가 그린 콩고의 국기입니다. 이등변삼각형 2개와 평행사변형을 겹치지 않게 붙여서 그렸다면 사각형 ㄱㄴㄷㄹ의 네 변의 길이의 합은 얼마인가요?") +
      fig(393, 324, "이등변삼각형 2개(회색)와 평행사변형(흰색)을 붙여 만든 직사각형 ㄱㄴㄷㄹ, 변 ㅁㄹ 5 cm, 변 ㄴㄷ 12 cm",
        poly([G, M, N], 2.4, gray) + poly([H, D, B], 2.4, gray) + poly([M, H, B, N], 2.4, "#fff") +
        dim(M, H, -22) + Tb(265, 45, "5 cm", 28) + dim(N, D, 44) + Tb(190, 270, "12 cm", 28) +
        T(36, 46, "ㄱ") + T(196, 44, "ㅁ") + T(344, 50, "ㄹ") + T(32, 244, "ㄴ") + T(165, 248, "ㅂ") + T(348, 244, "ㄷ"), 0.62),
      "38 cm",
      p("사각형 ㄱㄴㄷㄹ은 직사각형이므로 마주 보는 변의 길이가 같아 변 ㄱㄹ = 변 ㄴㄷ = 12 cm입니다.") +
      p("변 ㅁㄹ은 평행사변형의 변이고 5 cm이므로 변 ㄱㅁ = 12 - 5 = 7 (cm)입니다.") +
      p("삼각형 ㄱㄴㅁ은 각 ㄱ이 직각인 이등변삼각형으로 변 ㄱㄴ과 변 ㄱㅁ의 길이가 같으므로 변 ㄱㄴ = 7 cm이고, 변 ㄷㄹ도 7 cm입니다.") +
      p("네 변의 길이의 합은 (12 + 7) × 2 = 38 (cm)입니다."));
  }

  {
    const TL = [117, 58], TR = [262, 58], BR = [368, 180], BL = [100, 180];
    add(150, 138, "사다리꼴을 한 번 잘라 가장 큰 평행사변형을 만들 때 남은 도형의 둘레",
      p("다음 사다리꼴을 한 번만 잘라 네 변의 길이의 합이 가장 큰 평행사변형을 만들면 남은 도형의 모든 변의 길이의 합은 얼마인가요?") +
      fig(432, 245, "윗변 7 cm, 아랫변 13 cm, 왼쪽 변 6 cm, 오른쪽 변 8 cm인 사다리꼴",
        poly([TL, BL, BR, TR]) + dim(TL, TR, -30) + Tb(190, 38, "7 cm", 28) + dim(BL, TL, -34) + Tb(56, 116, "6 cm", 28) + dim(TR, BR, -38) + Tb(348, 104, "8 cm", 28) + dim(BL, BR, 30) + Tb(230, 208, "13 cm", 28), 0.62),
      "20 cm",
      p("사다리꼴을 한 번 잘라 평행사변형을 만들려면 윗변의 한 끝에서 반대쪽 옆변과 평행하게 잘라야 합니다. 평행사변형의 한 변은 윗변과 같은 7 cm이고, 다른 한 변은 평행하게 자른 쪽의 옆변의 길이와 같습니다.") +
      p("6 cm인 옆변과 평행하게 자르면 평행사변형의 네 변의 길이의 합은 (7 + 6) × 2 = 26 (cm)이고, 8 cm인 옆변과 평행하게 자르면 (7 + 8) × 2 = 30 (cm)입니다. 네 변의 길이의 합이 가장 큰 것은 30 cm인 경우이므로 8 cm인 옆변과 평행하게 잘라야 합니다.") +
      p("이때 남은 도형은 세 변이 6 cm, 8 cm, 아랫변에 남은 13 - 7 = 6 (cm)인 삼각형이므로 모든 변의 길이의 합은 6 + 8 + 6 = 20 (cm)입니다."));
  }

  {
    const G = [42, 75], H = [310, 75], D = [378, 190], N = [105, 190], M = [240, 190];
    add(150, 139, "변의 길이가 같은 평행사변형에서 엇각 이용해 각 구하기",
      p("다음 사각형 ㄱㄴㄷㄹ은 평행사변형입니다. 선분 ㄴㅁ과 선분 ㄷㅁ의 길이가 같을 때 각 ㄱㄹㄴ의 크기는 몇 도인가요?") +
      fig(471, 255, "윗변 ㄱㄹ 14 cm, 변 ㄹㄷ 7 cm, 각 ㄱ 60°인 평행사변형 ㄱㄴㄷㄹ과 대각선 ㄴㄹ, 선분 ㅁㄹ",
        poly([G, N, D, H]) + ln(N, H) + ln(M, H) + mark(G, H, N, "", { r: 28 }) + T(96, 102, "60°", 27) + mark(H, G, N, "", { r: 32 }) +
        dim(G, H, -34) + Tb(175, 48, "14 cm", 28) + dim(H, D, -40) + Tb(398, 122, "7 cm", 28) +
        T(26, 62, "ㄱ") + T(326, 58, "ㄹ") + T(90, 206, "ㄴ") + T(240, 208, "ㅁ") + T(398, 208, "ㄷ"), 0.62),
      "30°",
      p("평행사변형에서 마주 보는 변의 길이가 같으므로 변 ㄴㄷ = 변 ㄱㄹ = 14 cm이고 변 ㄹㄷ = 변 ㄱㄴ = 7 cm입니다. 선분 ㄴㅁ = 선분 ㅁㄷ이므로 둘 다 14 ÷ 2 = 7 (cm)입니다.") +
      p("마주 보는 각의 크기가 같으므로 각 ㄴㄷㄹ = 각 ㄴㄱㄹ = 60°입니다. 삼각형 ㄹㅁㄷ에서 변 ㄷㅁ = 변 ㄷㄹ = 7 cm이므로 이등변삼각형이고, 한 각이 60°이므로 정삼각형입니다. 따라서 선분 ㅁㄹ = 7 cm, 각 ㄹㅁㄷ = 60°입니다.") +
      p("삼각형 ㄴㅁㄹ에서 선분 ㅁㄴ = 선분 ㅁㄹ = 7 cm이므로 이등변삼각형이고, 각 ㄴㅁㄹ = 180° - 60° = 120°이므로 각 ㅁㄴㄹ = (180° - 120°) ÷ 2 = 30°입니다.") +
      p("변 ㄱㄹ과 변 ㄴㄷ이 평행하므로 엇각인 각 ㄱㄹㄴ = 각 ㅁㄴㄹ = 30°입니다."));
  }

  {
    const G = [205, 55], H = [355, 148], D = [205, 238], N = [48, 145];
    add(150, 140, "마름모의 변·대각선·각의 성질",
      p("오른쪽 그림에서 사각형 ㄱㄴㄷㄹ은 마름모입니다. 다음 물음에 답하세요.") +
      fig(413, 284, "두 대각선 ㄴㄹ과 ㄱㄷ을 그은 마름모 ㄱㄴㄷㄹ, 두 대각선이 만나는 점 ㅁ, 각 ㅁㄴㄷ 30°",
        poly([G, N, D, H]) + ln(N, H) + ln(G, D) + mark(N, H, D, "", { r: 42 }) + T(118, 162, "30°", 27) + mark(G, D, H, "", { r: 28 }) +
        T(205, 36, "ㄱ") + T(374, 148, "ㄹ") + T(32, 148, "ㄴ") + T(205, 258, "ㄷ") + T(222, 162, "ㅁ"), 0.62) +
      p("(1) 변 ㄱㄴ의 길이가 5 cm일 때, 마름모 ㄱㄴㄷㄹ의 둘레의 길이를 구하세요.") + p("(2) 각 ㄹㄱㅁ의 크기를 구하세요.") + p("(3) 각 ㄴㄹㄷ의 크기를 구하세요."),
      "(1) 20 cm (2) 60° (3) 30°",
      p("그림의 30°는 각 ㅁㄴㄷ의 크기입니다.") +
      p("(1) 마름모는 네 변의 길이가 모두 같으므로 둘레는 5 × 4 = 20 (cm)입니다.") +
      p("(2) 마름모의 두 대각선은 서로 수직으로 만나므로 각 ㄱㅁㄴ = 90°입니다. 삼각형 ㄱㄴㅁ에서 각 ㄴㄱㅁ = 180° - 90° - 30° = 60°입니다. 마름모의 대각선은 각을 반으로 나누므로 각 ㄹㄱㅁ = 각 ㄴㄱㅁ = 60°입니다.") +
      p("(3) 삼각형 ㄴㄷㄹ에서 변 ㄷㄴ과 변 ㄷㄹ의 길이가 같으므로 이등변삼각형이고, 각 ㄴㄹㄷ = 각 ㄹㄴㄷ = 30°입니다."));
  }

  {
    const Nn = [88, 252], G = [150, 150], D = [205, 252], S = [322, 150], H = [385, 252], B = [380, 45], M = [445, 150];
    add(150, 141, "정삼각형·평행사변형·마름모를 이어 붙인 도형의 둘레",
      p("아래 그림은 정삼각형, 평행사변형, 마름모를 겹치지 않게 이어 붙인 것입니다. 도형 전체의 둘레의 길이를 구하세요.") +
      fig(530, 315, "정삼각형 ㄱㄴㄷ, 평행사변형 ㄱㄷㄹㅅ, 마름모 ㅅㅂㅁㄹ을 이어 붙인 도형, 변 ㄴㄱ 9 cm, 변 ㄱㅅ 13 cm",
        poly([G, Nn, D]) + poly([G, D, H, S]) + poly([S, H, M, B]) + dim(G, S, -24) + Tb(228, 130, "13 cm", 28) + dim(Nn, G, -30) + Tb(80, 190, "9 cm", 28) +
        T(135, 134, "ㄱ") + T(306, 134, "ㅅ") + T(70, 264, "ㄴ") + T(212, 270, "ㄷ") + T(392, 270, "ㄹ") + T(463, 150, "ㅁ") + T(381, 30, "ㅂ"), 0.62),
      "71 cm",
      p("삼각형 ㄱㄴㄷ은 정삼각형이므로 세 변의 길이가 모두 9 cm입니다. 따라서 변 ㄴㄷ = 변 ㄱㄷ = 9 cm입니다.") +
      p("평행사변형 ㄱㄷㄹㅅ에서 마주 보는 변의 길이가 같으므로 변 ㄷㄹ = 변 ㄱㅅ = 13 cm, 변 ㅅㄹ = 변 ㄱㄷ = 9 cm입니다.") +
      p("마름모 ㅅㅂㅁㄹ은 네 변의 길이가 모두 같고 변 ㅅㄹ이 9 cm이므로 변 ㅅㅂ, 변 ㅂㅁ, 변 ㅁㄹ도 모두 9 cm입니다.") +
      p("도형 전체의 둘레는 변 ㄴㄱ 9 + 변 ㄱㅅ 13 + 변 ㅅㅂ 9 + 변 ㅂㅁ 9 + 변 ㅁㄹ 9 + 변 ㄹㄷ 13 + 변 ㄷㄴ 9 = 71 (cm)입니다."));
  }

  {
    const Nn = [90, 420], Rr = [430, 420], Gg = [260, 217], Dd = [260, 623], Mm = [90, 80];
    const Pp = [245, 235];
    add(150, 142, "마름모와 직각이등변삼각형이 겹친 그림에서 두 각의 차 구하기",
      p("오른쪽 그림에서 사각형 ㄱㄴㄷㄹ은 마름모이고, 삼각형 ㄴㄹㅁ은 한 각이 직각인 이등변삼각형입니다. ㉮와 ㉯의 차를 구하세요.") +
      fig(523, 720, "마름모 ㄱㄴㄷㄹ과 직각이등변삼각형 ㄴㄹㅁ이 겹친 그림, 각 ㄴㄷㄹ 80°, 각 ㉮와 각 ㉯",
        poly([Gg, Nn, Dd, Rr]) + ln(Nn, Rr) + ln(Mm, Nn) + ln(Mm, Rr) + rt(Nn, Mm, Rr, 28) +
        mark(Dd, Nn, Rr, "", { r: 44 }) + T(262, 548, "80°", 28) +
        mark(Pp, Gg, Rr, "", { r: 22 }) + mark(Pp, Mm, Nn, "", { r: 22 }) +
        circ([190, 250], 17, "나") + circ([385, 150], 17, "나") + path0("M385 167C385 200 340 232 276 236") +
        circ([480, 270], 17, "가") + path0("M462 282C430 300 408 335 402 378") +
        T(260, 190, "ㄱ") + T(70, 436, "ㄴ") + T(450, 438, "ㄹ") + T(262, 650, "ㄷ") + T(78, 56, "ㅁ"), 0.5),
      "90°",
      p("풀이 기준: ㉮는 변 ㄹㄱ과 변 ㄹㅁ이 이루는 각, ㉯는 변 ㄴㄱ과 선분 ㅁㄹ이 만나는 점에서 생기는 각(맞꼭지각 포함)입니다.") +
      p("마름모에서 마주 보는 각의 크기가 같으므로 각 ㄴㄱㄹ = 각 ㄴㄷㄹ = 80°이고, 삼각형 ㄱㄴㄹ은 변 ㄱㄴ과 변 ㄱㄹ의 길이가 같은 이등변삼각형이므로 각 ㄱㄹㄴ = (180° - 80°) ÷ 2 = 50°입니다.") +
      p("삼각형 ㄴㄹㅁ은 각 ㅁㄴㄹ = 90°인 직각이등변삼각형이므로 각 ㅁㄹㄴ = 45°입니다. 따라서 ㉮ = 각 ㄱㄹㅁ = 50° - 45° = 5°입니다.") +
      p("변 ㄴㄱ과 선분 ㅁㄹ이 만나는 점을 ㅂ이라 하면 삼각형 ㄴㅂㄹ에서 각 ㄱㄴㄹ = 50°, 각 ㅂㄹㄴ = 45°이므로 각 ㄴㅂㄹ = 85°이고, ㉯ = 각 ㄱㅂㄹ = 180° - 85° = 95°입니다.") +
      p("따라서 ㉮와 ㉯의 차는 95° - 5° = 90°입니다."));
  }

  add(150, 143, "한 변이 9 cm인 마름모 2개를 만드는 철사의 길이",
    p("철사를 겹치지 않게 사용하여 한 변이 9 cm인 마름모 모양을 2개 만들려고 합니다. 필요한 철사의 길이는 몇 cm인지 구하세요."),
    "72 cm",
    p("마름모는 네 변의 길이가 모두 같으므로 마름모 1개를 만드는 데 필요한 철사의 길이는 9 × 4 = 36 (cm)입니다.") +
    p("마름모를 2개 만들어야 하므로 필요한 철사의 길이는 36 × 2 = 72 (cm)입니다."));

  // =====================================================================
  // 151쪽 (인쇄 162쪽) 확인학습 144~151번
  // =====================================================================
  {
    const T0 = [153, 33], L0 = [45, 115], R0 = [262, 115], B0 = [153, 195], C0 = [153, 115];
    const fillG = "#dcdcdc";
    const head = (a, b) => { const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), s = 11, w = 0.45; return pline([[b[0] - s * Math.cos(ang - w), b[1] - s * Math.sin(ang - w)], b, [b[0] - s * Math.cos(ang + w), b[1] - s * Math.sin(ang + w)]], 1.6); };
    add(151, 144, "마름모와 직사각형을 겹친 도형의 둘레 구하기",
      p("다음 그림은 마름모와 직사각형 모양의 색종이를 겹쳐서 만든 도형입니다. 직사각형의 가로는 세로의 2배입니다. 만든 도형의 둘레는 몇 cm인지 구하세요.") +
      fig(354, 247, "마름모 위에 직사각형이 겹쳐진 도형, 마름모의 한 변 10 cm, 한 대각선의 절반 8 cm",
        rect(45, 115, 262, 222, 2.4, fillG) + poly([T0, R0, B0, L0], 2.4, fillG) + ln(L0, R0) + ln(T0, B0) +
        dim(T0, R0, -28) + dim(L0, C0, -22) + ln([90, 62], [100, 92], 1.6) + head([90, 62], [100, 92]) + T(82, 40, "8 cm", 30) + T(256, 62, "10 cm", 30), 0.62),
      "52 cm",
      p("풀이 기준: 8 cm는 마름모의 한 대각선의 반이고, 10 cm는 마름모의 한 변입니다.") +
      p("마름모의 두 대각선은 서로 다른 대각선을 반으로 나누므로 마름모의 가로 대각선은 8 × 2 = 16 (cm)입니다. 직사각형의 가로가 이 대각선과 같은 16 cm이고, 직사각형의 가로는 세로의 2배이므로 세로는 16 ÷ 2 = 8 (cm)입니다.") +
      p("만든 도형의 둘레는 마름모의 위쪽 두 변 10 + 10 = 20 (cm)와 직사각형의 왼쪽 세로 8 cm, 아래쪽 가로 16 cm, 오른쪽 세로 8 cm를 모두 더한 것입니다. 따라서 20 + 8 + 16 + 8 = 52 (cm)입니다."));
  }

  {
    const gray = "#e4e4e4";
    const arrow = (x, y) => poly([[x - 16, y - 6], [x + 2, y - 6], [x + 2, y - 14], [x + 20, y], [x + 2, y + 14], [x + 2, y + 6], [x - 16, y + 6]], 1.8);
    const head = (a, b) => { const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), s = 10, w = 0.5; return pline([[b[0] - s * Math.cos(ang - w), b[1] - s * Math.sin(ang - w)], b, [b[0] - s * Math.cos(ang + w), b[1] - s * Math.sin(ang + w)]], 2); };
    const scissors = (x, y) => `<circle cx="${x - 6}" cy="${y + 16}" r="5" fill="none" stroke="${INK}" stroke-width="1.6"/><circle cx="${x + 8}" cy="${y + 16}" r="5" fill="none" stroke="${INK}" stroke-width="1.6"/>` + ln([x - 4, y + 12], [x + 8, y - 6], 1.8) + ln([x + 6, y + 12], [x - 6, y - 6], 1.8);
    add(151, 145, "직사각형 종이를 2번 접어 자르면 생기는 사각형과 관계없는 것 고르기",
      p("다음 그림과 같이 직사각형의 종이를 다음과 같이 2번 접어서 가위로 자르면 사각형이 1개가 생깁니다. 이 사각형과 관계없는 것은 어느 것인지 모두 고르세요.") +
      fig(717, 149, "직사각형 종이를 가운데 세로선으로 접고, 다시 가운데 가로선으로 접은 뒤, 대각선으로 잘라 펼치면 마름모가 되는 과정",
        rect(30, 29, 189, 123, 2.4, gray) + ln([109, 29], [109, 123], 1.8, "6 5") + path0("M84 79Q108 52 133 79") + head([118, 66], [133, 79]) +
        arrow(212, 77) +
        rect(243, 29, 327, 126, 2.4, gray) + ln([243, 77], [327, 77], 1.8, "6 5") + path0("M295 54Q262 77 295 100") + head([282, 58], [295, 54]) +
        arrow(358, 77) +
        rect(380, 52, 470, 105, 2.4, gray) + ln([384, 56], [466, 102], 1.8, "6 5") + scissors(470, 84) +
        arrow(506, 77) +
        poly([[527, 78], [605, 35], [687, 78], [605, 122]], 2.4, gray) + ln([605, 35], [605, 122], 1.8, "6 5") + ln([527, 78], [687, 78], 1.8, "6 5"), 0.9) +
      p("① 정사각형　② 직사각형　③ 사다리꼴") + p("④ 평행사변형　⑤ 마름모"),
      "①, ②",
      p("직사각형 종이를 가운데 선을 따라 2번 접은 뒤 가위로 자르고 펼치면 네 변의 길이가 모두 같은 마름모가 생깁니다.") +
      p("마름모는 마주 보는 두 쌍의 변이 서로 평행하므로 평행사변형이고, 평행한 변이 한 쌍 이상 있으므로 사다리꼴이라고 할 수 있습니다. 따라서 ③, ④, ⑤는 마름모와 관계가 있습니다.") +
      p("마름모는 네 각의 크기가 모두 같지 않으므로 정사각형이나 직사각형이 아닙니다. 따라서 관계없는 것은 ①, ②입니다."));
  }

  add(151, 146, "마름모의 성질이 아닌 것 고르기",
    p("다음 중 마름모의 성질이 아닌 것은 어느 것인가요?") +
    p("① 네 변의 길이가 모두 같다.") + p("② 네 각의 크기가 모두 같다.") + p("③ 마주 보는 각의 크기가 같다.") +
    p("④ 마주 보는 두 쌍의 변이 서로 평행하다.") + p("⑤ 대각선은 서로 수직으로 만난다."),
    "②",
    p("마름모는 네 변의 길이가 모두 같고, 마주 보는 두 쌍의 변이 서로 평행합니다. 따라서 마주 보는 각의 크기가 같고, 두 대각선은 서로 수직으로 만납니다.") +
    p("그러나 마름모는 네 각의 크기가 모두 같지 않을 수 있습니다. (네 각의 크기가 모두 같으면 정사각형입니다.) 따라서 마름모의 성질이 아닌 것은 ②입니다."));

  add(151, 147, "마름모 모양 색종이를 64개로 자른 조각의 모든 변의 길이의 합",
    p("한 변이 24 cm인 마름모 모양의 색종이를 똑같은 64개의 작은 마름모 모양 조각으로 잘랐습니다. 자른 작은 마름모 모양 조각의 모든 변의 길이의 합은 몇 cm인가요?"),
    "768 cm",
    p("풀이 기준: 색종이를 가로와 세로로 같은 수로 나누어 똑같은 마름모 조각 64개를 만든 것으로 봅니다.") +
    p("64 = 8 × 8이므로 한 변을 8등분합니다. 작은 마름모의 한 변의 길이는 24 ÷ 8 = 3 (cm)입니다.") +
    p("작은 마름모 한 개의 네 변의 길이의 합은 3 × 4 = 12 (cm)이므로 64개의 모든 변의 길이의 합은 12 × 64 = 768 (cm)입니다."));

  {
    const G = [148, 38], H = [340, 38], D = [243, 207], N = [52, 205];
    add(151, 148, "마름모에서 두 각의 차를 이용해 정삼각형을 찾아 둘레 구하기",
      p("다음 사각형 ㄱㄴㄷㄹ은 마름모입니다. 각 ㄴㄷㄹ의 크기는 각 ㄷㄹㄱ의 크기보다 60° 더 크고 선분 ㄱㄷ의 길이는 21 cm입니다. 사각형 ㄱㄴㄷㄹ의 둘레는 몇 cm인가요?") +
      fig(414, 256, "대각선 ㄱㄷ을 그은 마름모 ㄱㄴㄷㄹ", poly([G, N, D, H], 2) + ln(G, D, 2) + T(130, 24, "ㄱ") + T(358, 34, "ㄹ") + T(32, 216, "ㄴ") + T(260, 224, "ㄷ"), 0.62),
      "84 cm",
      p("마름모에서 이웃하는 두 각의 크기의 합은 180°이므로 각 ㄴㄷㄹ + 각 ㄷㄹㄱ = 180°입니다. 두 각의 크기의 차가 60°이므로 각 ㄷㄹㄱ = (180° - 60°) ÷ 2 = 60°, 각 ㄴㄷㄹ = 60° + 60° = 120°입니다.") +
      p("삼각형 ㄱㄹㄷ에서 변 ㄹㄱ과 변 ㄹㄷ의 길이가 같으므로 이등변삼각형이고, 각 ㄹㄱㄷ = 각 ㄹㄷㄱ = (180° - 60°) ÷ 2 = 60°입니다. 세 각이 모두 60°이므로 정삼각형이고, 마름모의 한 변의 길이는 선분 ㄱㄷ과 같은 21 cm입니다.") +
      p("따라서 사각형 ㄱㄴㄷㄹ의 둘레는 21 × 4 = 84 (cm)입니다."));
  }

  {
    const G = [163, 55], N = [52, 245], D = [268, 245], Lr = [105, 150], B = [215, 150], M = [160, 245];
    add(151, 149, "정삼각형 안에 마름모가 있을 때 마름모의 한 변의 길이 구하기",
      p("다음 그림에서 삼각형 ㄱㄴㄷ, 삼각형 ㄹㄴㅁ, 삼각형 ㅂㅁㄷ은 모두 정삼각형이고 사각형 ㄱㄹㅁㅂ은 마름모입니다. 삼각형 ㄱㄴㄷ의 둘레의 길이가 24 cm일 때 마름모의 한 변의 길이를 구하세요.") +
      fig(335, 295, "큰 정삼각형 ㄱㄴㄷ 안에 정삼각형 ㄹㄴㅁ, ㅂㅁㄷ과 마름모 ㄱㄹㅁㅂ이 있는 그림",
        poly([G, N, D]) + ln(Lr, M) + ln(B, M) + T(163, 36, "ㄱ") + T(88, 148, "ㄹ") + T(230, 148, "ㅂ") + T(36, 254, "ㄴ") + T(160, 264, "ㅁ") + T(286, 254, "ㄷ"), 0.62),
      "4 cm",
      p("정삼각형 ㄱㄴㄷ은 세 변의 길이가 같으므로 한 변의 길이는 24 ÷ 3 = 8 (cm)입니다.") +
      p("마름모의 한 변의 길이를 □ cm라 하면 정삼각형 ㄹㄴㅁ에서 변 ㄹㄴ = 변 ㄹㅁ = □ cm이고, 마름모 ㄱㄹㅁㅂ에서 변 ㄱㄹ = 변 ㄹㅁ = □ cm입니다.") +
      p("변 ㄱㄴ = 변 ㄱㄹ + 변 ㄹㄴ = □ + □ = □ × 2 = 8 (cm)이므로 □ = 8 ÷ 2 = 4입니다.") +
      p("따라서 마름모의 한 변의 길이는 4 cm입니다."));
  }

  {
    const G = [105, 40], H = [325, 40], D = [265, 133], N = [48, 133], M = [378, 138], R = [322, 232];
    add(151, 150, "평행사변형과 마름모를 붙인 도형에서 마름모의 둘레 구하기",
      p("다음 그림에서 사각형 ㄱㄴㄷㅂ은 평행사변형이고 사각형 ㅂㄷㄹㅁ은 마름모입니다. 사각형 ㄱㄴㄷㅂ의 둘레의 길이가 72 cm일 때 사각형 ㅂㄷㄹㅁ의 둘레의 길이를 구하세요.") +
      fig(453, 276, "변 ㄴㄷ의 길이가 24 cm인 평행사변형 ㄱㄴㄷㅂ과 변 ㅂㄷ을 한 변으로 하는 마름모 ㅂㄷㄹㅁ",
        poly([G, N, D, H]) + poly([H, D, R, M]) + dim(N, D, 30) + Tb(155, 162, "24 cm", 28) +
        T(88, 28, "ㄱ") + T(344, 32, "ㅂ") + T(32, 146, "ㄴ") + T(258, 156, "ㄷ") + T(398, 138, "ㅁ") + T(322, 252, "ㄹ"), 0.62),
      "48 cm",
      p("평행사변형 ㄱㄴㄷㅂ은 마주 보는 변의 길이가 같으므로 둘레는 (변 ㄴㄷ + 변 ㅂㄷ) × 2 = 72 (cm)입니다. 따라서 변 ㄴㄷ + 변 ㅂㄷ = 72 ÷ 2 = 36 (cm)이고, 변 ㄴㄷ = 24 cm이므로 변 ㅂㄷ = 36 - 24 = 12 (cm)입니다.") +
      p("마름모 ㅂㄷㄹㅁ은 네 변의 길이가 모두 같고 한 변 ㅂㄷ이 12 cm이므로 둘레는 12 × 4 = 48 (cm)입니다."));
  }

  {
    const Lx = 117, Rx = 294, TY = 30, BY = 177, MY = 103;
    const T1 = [206, TY], B1 = [206, BY], L1 = [Lx, MY], R1 = [Rx, MY];
    const T2 = [383, TY], B2 = [383, BY], L2 = [Rx, MY], R2 = [471, MY];
    add(151, 151, "평행선 사이에 놓인 마름모 2개에서 두 각의 크기의 차 구하기",
      p("다음 그림과 같이 서로 평행한 직선 가와 직선 나 사이에 똑같은 마름모 2개가 놓여 있습니다. 각 ㉠과 각 ㉡의 크기의 차를 구하세요.") +
      fig(571, 207, "서로 평행한 직선 가와 나 사이에 똑같은 마름모 2개가 나란히 놓여 있고, 직선 나와 마름모의 변이 이루는 각이 39°",
        ln([48, TY], [535, TY]) + ln([48, BY], [538, BY]) + T(26, 28, "가", 28) + T(26, 176, "나", 28) +
        poly([T1, R1, B1, L1]) + poly([T2, R2, B2, L2]) +
        mark(B1, [B1[0] + 90, B1[1]], R1, "", { r: 34 }) + T(262, 163, "39°", 26) +
        mark(T1, L1, R1, "", { r: 24 }) + circ([212, 66], 13, "ㄱ") +
        mark(L2, T2, B2, "", { r: 24 }) + circ([336, 103], 13, "ㄴ"), 0.9),
      "24°",
      p("그림에서 마름모의 가로 대각선(양옆 꼭짓점을 이은 선)은 직선 가, 나와 평행합니다. 마름모의 대각선은 각을 반으로 나눕니다.") +
      p("아래 꼭짓점에서 변과 직선 나가 이루는 39°는 양옆 꼭짓점에서 그 변과 가로 대각선이 이루는 각과 엇각이므로 같습니다. 각 ㉡은 가로 대각선이 반으로 나눈 두 각의 합이므로 ㉡ = 39° × 2 = 78°입니다.") +
      p("마름모에서 이웃하는 두 각의 크기의 합은 180°이므로 위 꼭짓점의 각 ㉠ = 180° - 78° = 102°입니다.") +
      p("따라서 ㉠과 ㉡의 크기의 차는 102° - 78° = 24°입니다."));
  }

  // =====================================================================
  // 152쪽 (인쇄 163쪽) 확인학습 152~159번
  // =====================================================================
  {
    const G = [38, 120], N = [190, 127], D = [325, 58], H = [172, 50], B = [160, 202], M = [258, 275];
    const th = (a, b) => ln(a, b, 1.8, "8 5");
    add(152, 152, "마름모와 정삼각형, 이등변삼각형이 함께 있는 그림에서 각 구하기",
      p("오른쪽 그림에서 사각형 ㄱㄴㄷㄹ은 마름모이고 삼각형 ㄱㄹㅂ은 정삼각형입니다. 삼각형 ㄱㄴㅁ이 이등변삼각형일 때, 각 ㄱㄴㄷ의 크기를 구하세요.") +
      fig(374, 306, "마름모 ㄱㄴㄷㄹ, 정삼각형 ㄱㄹㅂ, 이등변삼각형 ㄱㄴㅁ을 그린 그림, 각 ㄱㅁㄴ 30°",
        th(G, H) + th(H, D) + th(D, N) + th(N, G) + th(H, B) + th(G, M) + th(N, M) +
        mark(N, G, D, "", { r: 24 }) + mark(M, G, N, "", { r: 36, labelAt: [268, 205], leader: true, label: "30°", font: 27 }) +
        T(20, 112, "ㄱ") + T(172, 32, "ㄹ") + T(344, 58, "ㄷ") + T(208, 138, "ㄴ") + T(160, 222, "ㅂ") + T(264, 292, "ㅁ"), 0.62),
      "150°",
      p("풀이 기준: 그림에서 점 ㅂ은 선분 ㄱㅁ 위에 있고, 삼각형 ㄱㄴㅁ은 변 ㄴㄱ과 변 ㄴㅁ의 길이가 같은 이등변삼각형입니다.") +
      p("이등변삼각형에서 길이가 같은 두 변과 만나지 않는 두 각의 크기가 같으므로 각 ㄴㄱㅁ = 각 ㄴㅁㄱ = 30°입니다.") +
      p("삼각형 ㄱㄹㅂ은 정삼각형이므로 각 ㄹㄱㅂ = 60°입니다. 각 ㄹㄱㅂ = 각 ㄹㄱㄴ + 각 ㄴㄱㅂ이므로 각 ㄹㄱㄴ = 60° - 30° = 30°입니다.") +
      p("마름모에서 이웃하는 두 각의 크기의 합이 180°이므로 각 ㄱㄴㄷ = 180° - 30° = 150°입니다."));
  }

  {
    const G = [125, 48], M = [265, 48], H = [342, 178], N = [58, 178], D = [200, 178];
    add(152, 153, "마름모와 정삼각형을 붙인 사다리꼴에서 각 구하기",
      p("사각형 ㄱㄷㄹㅁ은 마름모이고 삼각형 ㄱㄴㄷ은 정삼각형입니다. 각 ㄱㄹㅁ의 크기를 구하세요.") +
      fig(414, 217, "정삼각형 ㄱㄴㄷ과 마름모 ㄱㄷㄹㅁ을 붙인 사다리꼴 ㄱㄴㄹㅁ과 대각선 ㄱㄹ",
        poly([G, N, H, M]) + ln(G, D) + ln(G, H) + mark(H, G, M, "", { r: 30 }) +
        T(125, 28, "ㄱ") + T(270, 28, "ㅁ") + T(40, 190, "ㄴ") + T(207, 202, "ㄷ") + T(362, 187, "ㄹ"), 0.62),
      "30°",
      p("삼각형 ㄱㄴㄷ은 정삼각형이므로 각 ㄱㄷㄴ = 60°이고, 각 ㄱㄷㄹ = 180° - 60° = 120°입니다.") +
      p("삼각형 ㄱㄷㄹ에서 마름모의 변 ㄷㄱ과 변 ㄷㄹ의 길이가 같으므로 이등변삼각형이고, 각 ㄷㄹㄱ = (180° - 120°) ÷ 2 = 30°입니다.") +
      p("마름모의 대각선 ㄱㄹ은 각 ㄷㄹㅁ을 반으로 나눕니다. 각 ㄷㄹㅁ = 180° - 120° = 60°이므로 각 ㄱㄹㅁ = 60° ÷ 2 = 30°입니다. (각 ㄱㄹㅁ = 각 ㄷㄹㄱ)"));
  }

  {
    // 마름모 11장을 가로로 절반씩 겹친 그림. 한 장의 가로 대각선 113, 세로 대각선 65, 한 칸 56.5
    const W = 113, Hh = 65, step = 56.5, y0 = 87, x0 = 25, n = 11;
    let body = "";
    for (let k = 0; k < n; k += 1) {
      const lx = x0 + step * k, cx = lx + W / 2;
      const Lp = [lx, y0], Tp = [cx, y0 - Hh / 2], Rp = [lx + W, y0], Bp = [cx, y0 + Hh / 2];
      body += pline([Tp, Rp, Bp], 2.2);
      if (k === 0) body += pline([Bp, Lp, Tp], 2.2);
      else {
        const mu = mid(Lp, Tp, 0.5), md = mid(Lp, Bp, 0.5);
        body += pline([mu, Tp], 2.2) + pline([md, Bp], 2.2) + ln(Lp, mu, 1.8, "5 4") + ln(Lp, md, 1.8, "5 4");
      }
    }
    add(152, 154, "겹쳐 놓은 마름모 모양의 종이에서 겹친 부분의 둘레 구하기",
      p("다음 그림은 크기가 같은 마름모 모양의 종이를 여러 장 겹쳐 놓은 것입니다. 마름모의 한 변의 길이가 14 cm일 때, 겹친 부분의 둘레의 길이를 구하세요. (단, 겹친 부분은 모양과 크기가 같습니다.)") +
      fig(737, 148, "크기가 같은 마름모 모양의 종이 11장이 가로로 반씩 겹쳐 놓인 그림", body, 0.9),
      "280 cm",
      p("풀이 기준: 그림처럼 이웃한 두 마름모는 가로로 한 마름모의 절반만큼 어긋나 있어서 겹친 부분은 가로·세로가 각각 절반인 작은 마름모이고, 마름모 종이는 모두 11장입니다.") +
      p("겹친 부분은 한 변의 길이가 14 ÷ 2 = 7 (cm)인 마름모이므로 한 곳의 둘레는 7 × 4 = 28 (cm)입니다.") +
      p("마름모 11장을 겹쳐 놓았으므로 겹친 부분은 11 - 1 = 10 (곳)입니다. 따라서 겹친 부분의 둘레의 길이는 모두 28 × 10 = 280 (cm)입니다."));
  }

  add(152, 155, "설명하는 사각형의 이름 모두 찾기(대각선의 성질)",
    p("다음 각각의 문장에서 설명하는 사각형의 이름을 모두 찾아 기호를 쓰세요.") +
    `<div style="border:1.5px solid #222;padding:6px 12px;margin:8px 0;display:grid;grid-template-columns:1fr 1fr;gap:4px 16px;max-width:360px"><span>㉠ 사다리꼴</span><span>㉡ 평행사변형</span><span>㉢ 마름모</span><span>㉣ 직사각형</span></div>` +
    p("(1) 한 대각선이 다른 대각선을 반으로 나눈다.") + p("(2) 두 대각선이 서로 수직이다."),
    "(1) ㉡, ㉢, ㉣ (2) ㉢",
    p("(1) 평행사변형은 두 대각선이 서로 다른 대각선을 반으로 나눕니다. 마름모와 직사각형도 평행사변형이므로 한 대각선이 다른 대각선을 반으로 나눕니다. 사다리꼴은 그렇지 않을 수 있습니다. 따라서 ㉡, ㉢, ㉣입니다.") +
    p("(2) 두 대각선이 서로 수직인 사각형은 마름모입니다. 평행사변형, 직사각형은 두 대각선이 수직이 아닐 수 있습니다. 따라서 ㉢입니다."));

  {
    const G = [52, 36], H = [445, 36], D = [445, 143], N = [52, 143];
    const M = [248, 38], B = [52, 90], S = [248, 143], O = [445, 90];
    add(152, 156, "직사각형 안에 그린 마름모에서 각 구하기",
      p("다음 직사각형 ㄱㄴㄷㄹ 안에 마름모 ㅁㅂㅅㅇ을 그렸습니다. 각 ㄱㅂㅁ의 크기를 구하세요.") +
      fig(511, 197, "직사각형 ㄱㄴㄷㄹ의 각 변 위에 꼭짓점이 있는 마름모 ㅁㅂㅅㅇ, 각 ㅁㅇㅅ 30°",
        poly([G, N, D, H]) + poly([M, B, S, O]) + mark(B, G, M, "", { r: 28 }) + mark(O, M, S, "", { r: 52 }) + T(352, 98, "30°", 27) +
        T(40, 22, "ㄱ") + T(248, 18, "ㅁ") + T(462, 28, "ㄹ") + T(32, 92, "ㅂ") + T(466, 92, "ㅇ") + T(40, 160, "ㄴ") + T(248, 168, "ㅅ") + T(466, 160, "ㄷ"), 0.62),
      "75°",
      p("풀이 기준: 그림처럼 마름모의 대각선 ㅂㅇ이 직사각형의 가로 변과 평행하다고 봅니다(ㅂ, ㅇ은 세로 변의 가운데에 있습니다).") +
      p("그림의 30°는 각 ㅁㅇㅅ의 크기입니다. 마름모에서 마주 보는 각의 크기가 같으므로 각 ㅁㅂㅅ = 30°입니다.") +
      p("마름모의 대각선 ㅂㅇ은 각 ㅁㅂㅅ을 반으로 나누므로 각 ㅁㅂㅇ = 30° ÷ 2 = 15°입니다.") +
      p("대각선 ㅂㅇ과 변 ㄱㄴ이 수직이므로 각 ㄱㅂㅇ = 90°이고, 각 ㄱㅂㅁ = 90° - 15° = 75°입니다."));
  }

  {
    const G = [62, 38], M = [210, 38], H = [362, 38], N = [130, 168], D = [282, 168];
    add(152, 157, "마름모와 이등변삼각형을 붙인 사다리꼴의 네 변의 길이의 합",
      p("다음 도형은 변 ㅁㄷ과 변 ㄷㄹ의 길이가 같은 삼각형과 마름모 ㄱㄴㄷㅁ을 겹치지 않게 붙여 놓은 것입니다. 사다리꼴 ㄱㄴㄷㄹ의 네 변의 길이의 합을 구하세요.") +
      fig(432, 217, "마름모 ㄱㄴㄷㅁ과 삼각형 ㅁㄷㄹ을 붙인 사다리꼴 ㄱㄴㄷㄹ, 각 ㄱㄴㄷ 120°, 변 ㄷㄹ 6 cm",
        poly([G, N, D, H]) + ln(M, D) + mark(N, D, G, "", { r: 30 }) + T(180, 132, "120°", 27) +
        dim(H, D, -30) + Tb(380, 118, "6 cm", 28) +
        T(46, 30, "ㄱ") + T(208, 18, "ㅁ") + T(378, 28, "ㄹ") + T(120, 188, "ㄴ") + T(300, 184, "ㄷ"), 0.62),
      "30 cm",
      p("마름모는 네 변의 길이가 모두 같고 변 ㄷㄹ = 변 ㅁㄷ = 6 cm이므로 마름모의 한 변의 길이는 6 cm입니다.") +
      p("마름모에서 마주 보는 각의 크기가 같으므로 각 ㄱㅁㄷ = 각 ㄱㄴㄷ = 120°이고, 변 ㄱㄹ이 일직선이므로 각 ㄷㅁㄹ = 180° - 120° = 60°입니다.") +
      p("삼각형 ㅁㄷㄹ은 변 ㅁㄷ과 변 ㄷㄹ의 길이가 같은 이등변삼각형이므로 각 ㄷㄹㅁ = 각 ㄷㅁㄹ = 60°이고, 각 ㅁㄷㄹ도 60°이므로 정삼각형입니다. 따라서 변 ㅁㄹ = 6 cm입니다.") +
      p("변 ㄱㄹ = 변 ㄱㅁ + 변 ㅁㄹ = 6 + 6 = 12 (cm)이므로 사다리꼴 ㄱㄴㄷㄹ의 네 변의 길이의 합은 6 + 6 + 6 + 12 = 30 (cm)입니다."));
  }

  {
    const G = [200, 45], N = [55, 88], D = [205, 130], H = [358, 88], M = [247, 282], B = [400, 240], E = [269, 112];
    add(152, 158, "마름모와 정사각형을 붙인 그림에서 각 ㉠ 구하기",
      p("다음은 마름모 ㄱㄴㄷㄹ과 정사각형 ㄷㅁㅂㄹ을 붙여 놓은 것입니다. 각 ㉠의 크기를 구하세요.") +
      fig(462, 305, "마름모 ㄱㄴㄷㄹ과 정사각형 ㄷㅁㅂㄹ을 붙인 그림, 선분 ㄱㅂ과 대각선 ㄱㄷ, 각 ㄴㄷㄱ 74°, 각 ㉠",
        poly([G, N, D, H]) + poly([D, M, B, H]) + ln(G, D) + ln(G, B) +
        mark(D, N, G, "", { r: 30 }) + T(180, 100, "74°", 27) + mark(E, H, G, "", { r: 26 }) + circ([274, 74], 13, "ㄱ") +
        T(200, 28, "ㄱ") + T(36, 90, "ㄴ") + T(378, 88, "ㄹ") + T(190, 148, "ㄷ") + T(250, 300, "ㅁ") + T(410, 254, "ㅂ"), 0.62),
      "119°",
      p("풀이 기준: 선분 ㄱㄷ은 마름모의 대각선이고, 74°는 각 ㄴㄷㄱ의 크기이며, ㉠은 선분 ㄱㅂ과 변 ㄷㄹ이 만나는 점에서 변 ㄹ쪽과 점 ㄱ쪽 사이의 각입니다.") +
      p("마름모의 대각선은 각을 반으로 나누므로 각 ㄴㄷㄹ = 74° × 2 = 148°이고, 이웃하는 두 각의 크기의 합이 180°이므로 각 ㄱㄹㄷ = 180° - 148° = 32°입니다.") +
      p("정사각형의 한 각은 90°이므로 각 ㄷㄹㅂ = 90°이고, 각 ㄱㄹㅂ = 32° + 90° = 122°입니다.") +
      p("마름모와 정사각형은 한 변 ㄹㄷ을 같이 쓰므로 변 ㄹㄱ과 변 ㄹㅂ의 길이가 같습니다. 삼각형 ㄱㄹㅂ은 이등변삼각형이므로 각 ㄹㄱㅂ = (180° - 122°) ÷ 2 = 29°입니다.") +
      p("선분 ㄱㅂ과 변 ㄷㄹ이 만나는 점을 ㅅ이라 하면 삼각형 ㄱㄹㅅ에서 ㉠ = 각 ㄱㅅㄹ = 180° - 32° - 29° = 119°입니다."));
  }

  {
    const G = [130, 38], N = [65, 182], H = [195, 180], D = [130, 322];
    add(152, 159, "마름모에서 각 ㄷㄴㄹ 구하기",
      p("다음 사각형 ㄱㄴㄷㄹ은 마름모입니다. 각 ㄷㄴㄹ의 크기를 구하세요.") +
      fig(266, 345, "대각선 ㄴㄹ을 그은 마름모 ㄱㄴㄷㄹ, 각 ㄴㄱㄹ 52°",
        poly([G, N, D, H]) + ln(N, H) + mark(G, N, H, "", { r: 42, labelAt: [188, 76], leader: true, label: "52°", font: 27 }) + mark(N, H, D, "", { r: 28 }) +
        T(130, 20, "ㄱ") + T(46, 184, "ㄴ") + T(214, 182, "ㄹ") + T(130, 340, "ㄷ"), 0.62),
      "64°",
      p("마름모에서 마주 보는 각의 크기가 같으므로 각 ㄴㄷㄹ = 각 ㄴㄱㄹ = 52°입니다.") +
      p("삼각형 ㄷㄴㄹ에서 마름모의 변 ㄷㄴ과 변 ㄷㄹ의 길이가 같으므로 이등변삼각형이고 각 ㄷㄴㄹ = 각 ㄷㄹㄴ입니다. 따라서 각 ㄷㄴㄹ = (180° - 52°) ÷ 2 = 64°입니다."));
  }

  // =====================================================================
  // 153쪽 (인쇄 164쪽) 확인학습 160~167번
  // =====================================================================
  {
    const G = [28, 48], H = [388, 48], D = [388, 188], N = [28, 188], M = [178, 48], B = [28, 75], S = [228, 188], O = [388, 163];
    add(153, 160, "직사각형 안에 그린 평행사변형에서 각 구하기",
      p("직사각형 ㄱㄴㄷㄹ 안에 다음과 같이 평행사변형 ㅁㅂㅅㅇ을 그렸습니다. 각 ㉠의 크기는 몇 도인가요?") +
      fig(433, 227, "직사각형 ㄱㄴㄷㄹ 안에 평행사변형 ㅁㅂㅅㅇ을 그린 그림, 각 ㄱㅂㅁ 80°, 각 ㄹㅇㅁ 60°, 각 ㉠",
        poly([G, N, D, H]) + poly([M, B, S, O]) + mark(B, G, M, "", { r: 30 }) + T(96, 30, "80°", 27) + mark(O, H, M, "", { r: 30 }) + T(366, 130, "60°", 27) +
        mark(S, B, O, "", { r: 22 }) + circ([238, 158], 13, "ㄱ") +
        T(14, 42, "ㄱ") + T(180, 32, "ㅁ") + T(406, 40, "ㄹ") + T(12, 78, "ㅂ") + T(406, 166, "ㅇ") + T(14, 200, "ㄴ") + T(230, 208, "ㅅ") + T(406, 200, "ㄷ"), 0.62),
      "140°",
      p("삼각형 ㄱㅂㅁ에서 각 ㄱ이 직각이므로 각 ㄱㅁㅂ = 180° - 90° - 80° = 10°입니다.") +
      p("삼각형 ㅁㄹㅇ에서 각 ㄹ이 직각이므로 각 ㄹㅁㅇ = 180° - 90° - 60° = 30°입니다.") +
      p("변 ㄱㄹ은 일직선이므로 각 ㅂㅁㅇ = 180° - 10° - 30° = 140°입니다.") +
      p("평행사변형 ㅁㅂㅅㅇ에서 마주 보는 각의 크기가 같으므로 ㉠ = 각 ㅂㅅㅇ = 각 ㅂㅁㅇ = 140°입니다."));
  }

  add(153, 161, "원 위에 네 점을 잡아 그린 직사각형의 두 대각선의 길이의 합",
    p("반지름의 길이가 10 cm인 원 위에 네 점을 잡아 직사각형을 그렸습니다. 직사각형의 두 대각선의 길이의 합을 구하세요."),
    "40 cm",
    p("원 위의 네 점을 꼭짓점으로 하는 직사각형의 대각선은 원의 중심을 지나므로 원의 지름과 같습니다.") +
    p("원의 지름은 10 × 2 = 20 (cm)이고, 직사각형의 두 대각선의 길이는 서로 같으므로 두 대각선의 길이의 합은 20 + 20 = 40 (cm)입니다."));

  {
    const P1 = [35, 160], P2 = [22, 78], P3 = [155, 55], P4 = [198, 295], X = [176, 160];
    add(153, 162, "직사각형 모양의 종이를 접었을 때 각 구하기",
      p("다음 그림은 직사각형 모양의 종이를 접은 것입니다. 각 ㉠의 크기를 구하세요.") +
      fig(374, 315, "직사각형 모양의 종이의 왼쪽 부분을 접은 그림, 접은 선과 윗변이 이루는 각 40°, 각 ㉠",
        poly([P1, P2, P3, P4]) + ln(P1, X, 2.2, "7 5") + pline([X, [325, 160], [325, 295], P4]) + ln(P1, X, 2.2, "7 5") +
        mark(P1, [P1[0] + 90, P1[1]], P4, "", { r: 36 }) + T(104, 186, "40°", 27) + mark(X, [X[0] + 80, X[1]], P4, "", { r: 28 }) + circ([218, 190], 15, "ㄱ"), 0.62),
      "80°",
      p("접은 선과 윗변이 이루는 각이 40°이고, 접으면 겹쳐지는 각의 크기는 서로 같으므로 접힌 부분의 왼쪽 변과 접은 선이 이루는 각도 40°입니다.") +
      p("따라서 접힌 부분의 왼쪽 변과 윗변이 이루는 각은 40° + 40° = 80°입니다.") +
      p("접힌 부분은 직사각형 모양이므로 마주 보는 두 변이 평행합니다. ㉠은 접힌 부분의 왼쪽 변과 윗변이 이루는 각의 동위각이므로 ㉠ = 80°입니다."));
  }

  {
    const G = [165, 15], N = [48, 98], D = [145, 238], H = [265, 152], B = [398, 92], M = [392, 236];
    add(153, 163, "직사각형, 이등변삼각형, 정삼각형이 이어진 그림에서 각 구하기",
      p("다음 그림에서 사각형 ㄱㄴㄷㄹ은 직사각형이고, 삼각형 ㄹㄷㅁ은 이등변삼각형, 삼각형 ㄹㅁㅂ은 정삼각형입니다. 각 ㄱㄹㅂ의 크기를 구하세요.") +
      fig(453, 266, "직사각형 ㄱㄴㄷㄹ, 이등변삼각형 ㄹㄷㅁ, 정삼각형 ㄹㅁㅂ이 붙어 있는 그림, 각 ㄷㅁㅂ 95°",
        poly([G, N, D, H]) + poly([H, D, M]) + poly([H, M, B]) + mark(H, G, B, "", { r: 28 }) +
        mark(M, D, B, "", { r: 30 }) + T(360, 190, "95°", 27) +
        T(165, -4, "ㄱ") + T(30, 100, "ㄴ") + T(143, 254, "ㄷ") + T(266, 170, "ㄹ") + T(402, 76, "ㅂ") + T(408, 244, "ㅁ"), 0.62),
      "100°",
      p("풀이 기준: 삼각형 ㄹㄷㅁ은 변 ㄹㄷ과 변 ㄹㅁ의 길이가 같은 이등변삼각형입니다.") +
      p("정삼각형 ㄹㅁㅂ의 각은 모두 60°이므로 각 ㄹㅁㅂ = 60°이고, 각 ㄷㅁㄹ = 95° - 60° = 35°입니다.") +
      p("삼각형 ㄹㄷㅁ에서 각 ㄹㄷㅁ = 각 ㄹㅁㄷ = 35°이므로 각 ㄷㄹㅁ = 180° - 35° - 35° = 110°입니다.") +
      p("점 ㄹ에서 한 바퀴의 각은 360°이므로 각 ㄱㄹㅂ = 360° - 90°(각 ㄱㄹㄷ) - 110° - 60° = 100°입니다."));
  }

  {
    const G = [30, 30], H = [300, 30], D = [300, 198], N = [30, 198], O = [228, 30], S = [100, 198], M = [30, 55], B = [300, 175], Z = [168, 115];
    add(153, 164, "직사각형 안에 선분 2개를 그은 그림에서 각 구하기",
      p("다음은 직사각형 ㄱㄴㄷㄹ에 선분 2개를 그은 것입니다. 각 ㄴㅅㅈ의 크기는 몇 도인가요?") +
      fig(354, 246, "직사각형 ㄱㄴㄷㄹ에 선분 ㅇㅅ과 선분 ㅁㅂ을 그은 그림, 두 선분이 만나는 점 ㅈ, 각 ㅁㅈㅇ 117°, 각 ㄹㅂㅁ 58°",
        poly([G, N, D, H]) + ln(O, S) + ln(M, B) + mark(Z, M, O, "", { r: 28 }) + T(158, 78, "117°", 24) + mark(S, N, Z, "", { r: 26 }) +
        mark(B, H, M, "", { r: 26 }) + T(272, 148, "58°", 24) +
        T(14, 28, "ㄱ") + T(316, 28, "ㄹ") + T(14, 54, "ㅁ") + T(232, 12, "ㅇ") + T(318, 176, "ㅂ") + T(176, 130, "ㅈ") + T(14, 206, "ㄴ") + T(100, 216, "ㅅ") + T(318, 208, "ㄷ"), 0.62),
      "149°",
      p("직선 ㅇㅅ과 직선 ㅁㅂ이 만나서 생기는 맞꼭지각이므로 각 ㅅㅈㅂ = 각 ㅁㅈㅇ = 117°입니다.") +
      p("각 ㄹㅂㅈ = 58°이고 변 ㄹㄷ은 일직선이므로 각 ㅈㅂㄷ = 180° - 58° = 122°입니다.") +
      p("사각형 ㅅㅈㅂㄷ의 네 각의 크기의 합은 360°이고 각 ㄷ = 90°이므로 각 ㅈㅅㄷ = 360° - 90° - 122° - 117° = 31°입니다.") +
      p("변 ㄴㄷ은 일직선이므로 각 ㄴㅅㅈ = 180° - 31° = 149°입니다."));
  }

  {
    const G = [60, 38], H = [545, 38], D = [545, 178], N = [60, 178], B = [198, 38], M = [482, 38];
    add(153, 165, "직사각형에서 대각선과 선분이 만드는 각 구하기",
      p("다음 그림에서 사각형 ㄱㄴㄷㄹ은 직사각형입니다. 각 ㄷㅂㄱ의 크기를 구하세요.") +
      fig(610, 216, "직사각형 ㄱㄴㄷㄹ의 변 ㄱㄹ 위의 두 점 ㅂ, ㅁ에서 꼭짓점 ㄷ으로 선분을 그은 그림, 각 ㄹㅁㄷ 58°, 각 ㅁㄷㅂ 34°",
        poly([G, N, D, H]) + ln(B, D) + ln(M, D) + mark(B, G, D, "", { r: 32 }) + mark(M, H, D, "", { r: 34 }) + T(522, 74, "58°", 28) + mark(D, M, B, "", { r: 48 }) + T(478, 128, "34°", 28) +
        T(44, 30, "ㄱ") + T(208, 18, "ㅂ") + T(468, 18, "ㅁ") + T(566, 30, "ㄹ") + T(44, 188, "ㄴ") + T(568, 186, "ㄷ"), 0.62),
      "156°",
      p("삼각형 ㅁㄹㄷ에서 각 ㄹ이 직각이므로 각 ㅁㄷㄹ = 180° - 90° - 58° = 32°입니다.") +
      p("각 ㅂㄷㄹ = 각 ㅂㄷㅁ + 각 ㅁㄷㄹ = 34° + 32° = 66°입니다.") +
      p("삼각형 ㅂㄹㄷ에서 각 ㅂㄹㄷ = 90°이므로 각 ㄹㅂㄷ = 180° - 90° - 66° = 24°입니다.") +
      p("변 ㄱㄹ은 일직선이므로 각 ㄷㅂㄱ = 180° - 24° = 156°입니다."));
  }

  {
    const G = [48, 150], H = [310, 155], D = [308, 268], N = [45, 265], Mm = [255, 50], B = [90, 208], O = [150, 152], S = [265, 152];
    add(153, 166, "직사각형과 정삼각형이 겹친 그림에서 두 각의 합 구하기",
      p("다음 그림에서 사각형 ㄱㄴㄷㄹ은 직사각형이고 삼각형 ㅁㅂㄷ은 정삼각형입니다. 각 ㄴㄷㅂ과 각 ㄹㄷㅁ의 크기가 같을 때 ㉠과 ㉡의 각도의 합은 얼마인가요?") +
      fig(374, 315, "직사각형 ㄱㄴㄷㄹ과 정삼각형 ㅁㅂㄷ이 겹친 그림, 선분 ㄴㅁ과 변 ㄱㄹ이 만나는 점 ㅇ, 선분 ㅁㄷ과 변 ㄱㄹ이 만나는 점 ㅅ, 각 ㉠, 각 ㉡",
        poly([G, N, D, H]) + ln(N, Mm) + ln(Mm, D) + ln(B, D) +
        mark(O, Mm, H, "", { r: 26 }) + circ([208, 128], 13, "ㄱ") + mark(S, Mm, H, "", { r: 24 }) + circ([320, 106], 13, "ㄴ") + ln([314, 117], [296, 136], 1.2) +
        T(30, 142, "ㄱ") + T(255, 30, "ㅁ") + T(328, 152, "ㄹ") + T(27, 276, "ㄴ") + T(326, 278, "ㄷ") + T(78, 200, "ㅂ") + T(144, 134, "ㅇ") + T(262, 134, "ㅅ"), 0.62),
      "150°",
      p("풀이 기준: 점 ㅇ은 선분 ㅁㅂ(을 늘인 선)이 변 ㄱㄹ과 만나는 점, 점 ㅅ은 선분 ㅁㄷ이 변 ㄱㄹ과 만나는 점입니다.") +
      p("각 ㄴㄷㅂ = 각 ㄹㄷㅁ이고, 정삼각형의 한 각 ㅂㄷㅁ = 60°입니다. 각 ㄴㄷㄹ = 90°이므로 각 ㄴㄷㅂ + 60° + 각 ㄹㄷㅁ = 90°에서 각 ㄴㄷㅂ = 각 ㄹㄷㅁ = (90° - 60°) ÷ 2 = 15°입니다.") +
      p("삼각형 ㅅㄹㄷ에서 각 ㄹ = 90°, 각 ㄹㄷㅅ = 15°이므로 각 ㄹㅅㄷ = 75°이고, 일직선이므로 ㉡ = 각 ㄹㅅㅁ = 180° - 75° = 105°입니다.") +
      p("각 ㄱㅅㅁ = 180° - 105° = 75°이고 정삼각형의 각 ㅇㅁㅅ = 60°이므로 삼각형 ㅇㅁㅅ에서 ㉠ = 180° - 60° - 75° = 45°입니다.") +
      p("따라서 ㉠ + ㉡ = 45° + 105° = 150°입니다."));
  }

  {
    const G = [48, 42], H = [248, 42], D = [248, 157], N = [48, 157];
    add(153, 167, "가로 8 cm, 세로 5 cm인 직사각형의 각·둘레·대각선",
      p("오른쪽 그림에서 사각형 ㄱㄴㄷㄹ은 가로와 세로의 길이가 각각 8 cm, 5 cm인 직사각형입니다. 다음 물음에 답하세요.") +
      fig(335, 217, "가로 8 cm, 세로 5 cm인 직사각형 ㄱㄴㄷㄹ과 두 대각선",
        poly([G, N, D, H]) + ln(G, D) + ln(N, H) + dim(H, D, -30) + dim(N, D, 25) + Tb(292, 100, "5 cm", 28) + Tb(142, 188, "8 cm", 28) +
        T(34, 30, "ㄱ") + T(262, 30, "ㄹ") + T(30, 168, "ㄴ") + T(264, 168, "ㄷ"), 0.62) +
      p("(1) 각 ㄱㄴㄷ의 크기를 구하세요.") + p("(2) 직사각형의 둘레는 몇 cm인가요?") + p("(3) 대각선 ㄱㄷ과 길이가 같은 선분을 찾으세요."),
      "(1) 90° (2) 26 cm (3) 대각선 ㄴㄹ",
      p("(1) 직사각형은 네 각이 모두 직각이므로 각 ㄱㄴㄷ = 90°입니다.") +
      p("(2) 직사각형의 둘레는 (8 + 5) × 2 = 26 (cm)입니다.") +
      p("(3) 직사각형의 두 대각선은 길이가 서로 같으므로 대각선 ㄱㄷ과 길이가 같은 선분은 대각선 ㄴㄹ입니다."));
  }

  // =====================================================================
  // 154쪽 (인쇄 165쪽) 확인학습 168~175번
  // =====================================================================
  {
    const G = [35, 55], M = [78, 55], H = [350, 55], N = [35, 150], D = [350, 150], B = [196, 150], S = [285, 222];
    add(154, 168, "직사각형 모양의 종이를 접었을 때 각 구하기",
      p("다음 그림과 같이 직사각형 모양의 종이를 접었습니다. ㉡은 몇 도인가요?") +
      fig(413, 276, "직사각형 모양의 종이를 선분 ㅁㄷ을 접는 선으로 접은 그림, 각 ㄹㅁㄷ 20°, 각 ㉡",
        poly([M, D, S], 2.4, "#dcdcdc") + ln(M, H, 2, "7 5") + ln(H, D, 2, "7 5") + pline([M, G, N, D]) + ln(M, S) +
        mark(M, H, D, "", { r: 40 }) + T(165, 26, "20°", 27) + mark(B, N, M, "", { r: 24 }) + circ([232, 128], 14, "ㄴ") +
        T(16, 50, "ㄱ") + T(80, 36, "ㅁ") + T(370, 50, "ㄹ") + T(16, 162, "ㄴ") + T(196, 172, "ㅂ") + T(372, 156, "ㄷ") + T(286, 250, "ㅅ"), 0.62),
      "140°",
      p("접은 선 ㅁㄷ을 기준으로 접었으므로 각 ㅅㅁㄷ = 각 ㄹㅁㄷ = 20°이고, 각 ㄹㅁㅅ = 20° + 20° = 40°입니다.") +
      p("변 ㄱㄹ과 변 ㄴㄷ은 평행하므로 엇각의 크기가 같아 각 ㅁㅂㄷ = 각 ㄹㅁㅅ = 40°입니다.") +
      p("㉡ = 180° - 40° = 140°입니다."));
  }

  {
    const T0 = [35, 30], L = [35, 130], R = [290, 130];
    add(154, 169, "직각삼각형 모양 조각 240개로 만든 직사각형에서 길이 구하기",
      p("다음과 같은 직각삼각형 모양 조각을 240개 사용하여 가로가 60 cm, 세로가 20 cm인 직사각형을 만들었습니다. ㉠의 길이를 구하세요.") +
      fig(334, 197, "밑변이 5 cm인 직각삼각형 모양 조각, 높이 ㉠",
        poly([T0, L, R], 2.4, "#9b9b9b") + dim(L, R, 26) + Tb(162, 156, "5 cm", 28) + circ([14, 78], 14, "ㄱ") + rt(L, T0, R, 14), 0.62),
      "2 cm",
      p("직사각형의 넓이는 60 × 20 = 1200 (cm²)입니다.") +
      p("직각삼각형 모양 조각 한 개의 넓이는 1200 ÷ 240 = 5 (cm²)이고, 조각은 밑변이 5 cm인 직각삼각형이므로 5 × ㉠ ÷ 2 = 5입니다.") +
      p("5 × ㉠ = 10이므로 ㉠ = 2 (cm)입니다."));
  }

  {
    const HG = [37, 120], HR = [358, 120], HD = [358, 202], HN = [37, 202];
    const Mm = [222, 36], Oo = [298, 98], Bb = [62, 236], Ss = [138, 298];
    const Z = [154, 120], Tt = [280, 120], K = [215, 202], C = [87.5, 202];
    add(154, 170, "직사각형 모양의 종이띠 2개를 겹쳐 놓았을 때 각 구하기",
      p("다음은 직사각형 모양의 종이띠 2개를 겹친 것입니다. ㉠의 크기를 구하세요.") +
      fig(403, 310, "가로로 놓인 직사각형 종이띠와 비스듬히 놓인 직사각형 종이띠가 겹친 그림, 겹친 부분 아래쪽 꼭짓점 ㅋ에서 130°, 각 ㉠",
        poly([HG, HN, HD, HR], 2.4, "#ececec") + poly([Mm, Oo, Ss, Bb], 2.4, "none") + poly([Z, Tt, K, C], 2.4, "#9b9b9b") +
        mark(K, [K[0] + 60, K[1]], Ss, "", { r: 28 }) + T(262, 246, "130°", 26) + mark(Z, [Z[0] - 60, Z[1]], Bb, "", { r: 32 }) + circ([118, 140], 14, "ㄱ") +
        T(20, 114, "ㄱ") + T(378, 114, "ㄹ") + T(20, 214, "ㄴ") + T(378, 214, "ㄷ") + T(222, 18, "ㅁ") + T(318, 92, "ㅇ") + T(44, 244, "ㅂ") + T(138, 314, "ㅅ") +
        T(154, 104, "ㅈ") + T(66, 222, "ㅊ") + T(296, 142, "ㅌ") + T(236, 196, "ㅋ"), 0.6),
      "50°",
      p("겹친 부분 ㅈㅊㅋㅌ은 마주 보는 두 쌍의 변이 서로 평행한 평행사변형입니다.") +
      p("130°인 각은 각 ㅊㅋㅌ과 맞꼭지각이므로 각 ㅊㅋㅌ = 130°입니다.") +
      p("평행사변형에서 마주 보는 각의 크기는 같으므로 각 ㅊㅈㅌ = 130°이고, ㉠은 이 각과 일직선을 이루므로 ㉠ = 180° - 130° = 50°입니다."));
  }

  {
    const box = t => `<div style="display:inline-block;border:1.5px solid #222;border-radius:8px;padding:5px 14px;margin:2px 0;font-size:1.02em">${t}</div>`;
    add(154, 171, "직사각형이 □ 안에 들어갈 수 없는 도형 찾기",
      p("□ 안에 들어갈 수 없는 도형을 찾아 기호를 쓰세요.") +
      `<div style="text-align:center;margin:6px 0">` + box("직사각형은 <span style=\"display:inline-block;width:1.1em;height:1.1em;border:1.5px solid #222;vertical-align:-0.2em\"></span>입니다.") + `</div>` +
      `<div style="text-align:center;margin:6px 0">` + box("㉠ 사다리꼴 &nbsp;&nbsp; ㉡ 평행사변형 &nbsp;&nbsp; ㉢ 마름모") + `</div>`,
      "㉢",
      p("직사각형은 마주 보는 한 쌍의 변이 평행하므로 사다리꼴이고, 마주 보는 두 쌍의 변이 평행하므로 평행사변형입니다.") +
      p("그러나 직사각형은 네 변의 길이가 모두 같지는 않으므로 마름모가 아닙니다. 따라서 □ 안에 들어갈 수 없는 도형은 ㉢입니다."));
  }

  {
    const box = t => `<div style="display:inline-block;border:1.5px solid #222;border-radius:4px;padding:5px 12px;margin:2px 0;font-size:1.0em">${t}</div>`;
    add(154, 172, "설명에 알맞은 사각형을 모두 찾기",
      p("다음 각각의 문장에서 설명하는 사각형의 이름을 모두 찾아 기호를 쓰세요.") +
      `<div style="margin:6px 0">` + box("㉠ 사다리꼴 &nbsp;&nbsp; ㉡ 평행사변형 &nbsp;&nbsp; ㉢ 마름모<br>㉣ 직사각형 &nbsp;&nbsp; ㉤ 정사각형") + `</div>` +
      p("(1) 한 대각선이 다른 대각선을 반으로 나눕니다.") + p("(2) 두 대각선의 길이가 같습니다.") + p("(3) 두 대각선이 수직으로 만납니다."),
      "(1) ㉡, ㉢, ㉣, ㉤ (2) ㉣, ㉤ (3) ㉢, ㉤",
      p("(1) 한 대각선이 다른 대각선을 반으로 나누는 사각형은 평행사변형, 마름모, 직사각형, 정사각형입니다. 따라서 ㉡, ㉢, ㉣, ㉤입니다.") +
      p("(2) 두 대각선의 길이가 같은 사각형은 직사각형과 정사각형입니다. 따라서 ㉣, ㉤입니다.") +
      p("(3) 두 대각선이 수직으로 만나는 사각형은 마름모와 정사각형입니다. 따라서 ㉢, ㉤입니다."));
  }

  {
    const Y = 28, q = (x, y) => [x, y + Y];
    const G = q(58, 30), M = q(150, 30), H = q(345, 30), N = q(58, 212), D = q(345, 212), S = q(150, 212), B = q(58, 120), O = q(150, 120);
    add(154, 173, "정사각형 3개를 붙여 만든 직사각형의 네 변의 길이의 합",
      p("다음 도형은 정사각형 3개를 겹치지 않게 붙여 만든 직사각형입니다. 직사각형 ㄱㄴㄷㄹ의 네 변의 길이의 합을 구하세요.") +
      fig(413, 284, "정사각형 3개를 붙여 만든 직사각형 ㄱㄴㄷㄹ, 변 ㄱㅁ의 길이 7 cm",
        poly([G, N, D, H]) + ln(M, S) + ln(B, O) + dim(G, M, -12) + Tb(104, 30, "7 cm", 26) +
        T(40, 52, "ㄱ") + T(158, 52, "ㅁ") + T(364, 52, "ㄹ") + T(38, 250, "ㄴ") + T(150, 262, "ㅅ") + T(364, 250, "ㄷ") + T(40, 150, "ㅂ") + `<circle cx="166" cy="${148}" r="8" fill="#fff" stroke="#111" stroke-width="1.6"/>`, 0.62),
      "70 cm",
      p("풀이 기준: 작은 정사각형 두 개는 한 변이 7 cm이고, 오른쪽의 큰 정사각형은 왼쪽 두 정사각형을 쌓은 높이와 변이 같습니다.") +
      p("직사각형의 세로는 7 + 7 = 14 (cm)이고, 큰 정사각형의 한 변도 14 cm입니다.") +
      p("직사각형의 가로는 7 + 14 = 21 (cm)이므로 네 변의 길이의 합은 (21 + 14) × 2 = 70 (cm)입니다."));
  }

  {
    const L = 58, Rr = 420, T0 = 57, Bt = 178;
    const G = [178, T0], B = [300, T0], M = [Rr, T0], N = [L, Bt], D = [300, Bt], Rn = [Rr, Bt];
    const tick = (a, b) => { const m = mid(a, b), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return ln([m[0] - dy / l * 8, m[1] + dx / l * 8], [m[0] + dy / l * 8, m[1] - dx / l * 8], 2); };
    add(154, 174, "정사각형과 사다리꼴로 이루어진 도형에서 선분의 길이 구하기",
      p("아래 그림에서 사각형 ㅂㄷㄹㅁ은 한 변의 길이가 6 cm인 정사각형입니다. 선분 ㄱㅂ과 선분 ㅂㅁ의 길이가 같을 때, 선분 ㄴㄹ의 길이를 구하세요.") +
      fig(512, 227, "사다리꼴 ㄱㄴㄹㅁ 안에 한 변이 6 cm인 정사각형 ㅂㄷㄹㅁ이 있는 그림, 각 ㄱㄴㄷ 45°",
        pline([N, G, M, Rn, N]) + ln(B, D) + rt(M, B, Rn, 15) + rt(Rn, M, D, 15) + tick(G, B) + tick(B, M) + dim(M, Rn, -24) + T(478, 128, "6cm", 34) +
        mark(N, D, G, "", { r: 52 }) + T(136, 148, "45°", 30) +
        T(178, 34, "ㄱ") + T(300, 34, "ㅂ") + T(420, 34, "ㅁ") + T(44, 196, "ㄴ") + T(300, 204, "ㄷ") + T(420, 204, "ㄹ"), 0.6),
      "18 cm",
      p("정사각형 ㅂㄷㄹㅁ의 한 변이 6 cm이므로 선분 ㅂㅁ = 6 cm이고, 선분 ㄱㅂ = 선분 ㅂㅁ = 6 cm입니다.") +
      p("점 ㄱ에서 선분 ㄴㄹ에 수선을 그어 만나는 점을 ㅇ이라 하면 선분 ㄱㅇ = 6 cm입니다. 삼각형 ㄱㄴㅇ은 각 ㄴ = 45°인 직각삼각형이므로 각 ㄴㄱㅇ = 45°인 직각이등변삼각형이고, 선분 ㄴㅇ = 6 cm입니다.") +
      p("선분 ㅇㄷ = 선분 ㄱㅂ = 6 cm이므로 선분 ㄴㄷ = 6 + 6 = 12 (cm)이고, 선분 ㄷㄹ = 6 cm입니다.") +
      p("따라서 선분 ㄴㄹ = 12 + 6 = 18 (cm)입니다."));
  }

  {
    const G = [100, 65], Hh = [268, 65], M = [100, 120], B = [268, 120], N = [100, 295], D = [268, 295];
    add(154, 175, "직사각형과 정사각형을 붙여 만든 직사각형의 네 변의 길이의 합",
      p("오른쪽 도형은 직사각형과 정사각형을 겹치지 않게 붙여 만든 직사각형입니다. 직사각형 ㄱㄴㄷㄹ의 네 변의 길이의 합을 구하세요.") +
      fig(335, 335, "가로 9 cm, 세로 3 cm인 직사각형 아래에 정사각형을 붙여 만든 직사각형 ㄱㄴㄷㄹ",
        poly([G, N, D, Hh]) + ln(M, B) + dim(G, Hh, -24) + Tb(184, 34, "9 cm", 28) + dim(G, M, 24) + Tb(46, 94, "3 cm", 28) +
        T(88, 56, "ㄱ") + T(290, 56, "ㄹ") + T(86, 126, "ㅁ") + T(290, 126, "ㅂ") + T(86, 306, "ㄴ") + T(290, 306, "ㄷ"), 0.6),
      "42 cm",
      p("아래쪽 도형은 정사각형이고 한 변이 직사각형의 가로와 같은 9 cm입니다.") +
      p("직사각형 ㄱㄴㄷㄹ의 가로는 9 cm, 세로는 3 + 9 = 12 (cm)입니다.") +
      p("네 변의 길이의 합은 (9 + 12) × 2 = 42 (cm)입니다."));
  }

  // =====================================================================
  // 155쪽 (인쇄 166쪽) 확인학습 176~183번
  // =====================================================================
  {
    const G = [52, 45], Ho = [228, 45], Ox = [190, 45], N = [52, 212], D = [228, 212], M = [52, 180], S = [228, 180], Bx = [190, 180];
    add(155, 176, "정사각형 1개와 직사각형 2개를 붙여 만든 정사각형의 네 변의 길이의 합",
      p("오른쪽 도형은 정사각형 1개와 직사각형 2개를 겹치지 않게 붙여 만든 정사각형입니다. 정사각형 ㄱㄴㄷㄹ의 네 변의 길이의 합을 구하세요.") +
      fig(334, 276, "정사각형 1개와 직사각형 2개를 붙여 만든 정사각형 ㄱㄴㄷㄹ, 위쪽 변 일부 8 cm, 오른쪽 아래 2 cm",
        poly([G, N, D, Ho]) + ln(Ox, Bx) + ln(M, S) + dim(G, Ox, -12) + Tb(120, 30, "8 cm", 28) + dim(S, D, -12) + T(292, 192, "2 cm", 28) +
        T(36, 42, "ㄱ") + T(200, 26, "ㅇ") + T(246, 40, "ㄹ") + T(32, 184, "ㅁ") + T(182, 168, "ㅂ") + T(242, 170, "ㅅ") + T(36, 224, "ㄴ") + T(246, 224, "ㄷ"), 0.62),
      "40 cm",
      p("풀이 기준: 위쪽의 8 cm는 변 ㄱㄹ 중 정사각형 부분의 가로(변 ㄱㅇ)이고, 오른쪽 아래의 2 cm는 변 ㅅㄷ의 길이입니다.") +
      p("정사각형 부분의 한 변이 8 cm이고, 오른쪽 직사각형의 가로는 아래쪽 직사각형의 세로와 같은 2 cm이므로 정사각형 ㄱㄴㄷㄹ의 한 변은 8 + 2 = 10 (cm)입니다.") +
      p("네 변의 길이의 합은 10 × 4 = 40 (cm)입니다."));
  }

  {
    const P = 36, X0 = 20, Y0 = 20, cols = 15, rows = 7;
    const board = (sq) => {
      let s = "";
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) s += `<circle cx="${X0 + c * P}" cy="${Y0 + r * P}" r="5" fill="${INK}" stroke="none"/>`;
      (sq || []).forEach(([c, r, k]) => { s += `<rect x="${X0 + c * P}" y="${Y0 + r * P}" width="${k * P}" height="${k * P}" fill="none" stroke="${INK}" stroke-width="2.6"/>`; });
      return fig(X0 * 2 + (cols - 1) * P, Y0 * 2 + (rows - 1) * P, sq ? "도형판 위에 크기가 다른 정사각형 2개를 그린 그림" : "점이 가로 15개, 세로 7줄 찍힌 도형판", s, 0.62);
    };
    const cond = `<div style="border:1.5px solid #222;border-radius:8px;padding:8px 14px;margin:8px 0;font-size:0.95em;line-height:1.7">` +
      `<div>· 4개의 선분으로 둘러싸여 있습니다.</div><div>· 네 변의 길이가 모두 같습니다.</div><div>· 네 각의 크기가 모두 같습니다.</div><div>· 마주 보는 두 쌍의 변이 서로 평행합니다.</div></div>`;
    add(155, 177, "조건에 맞는 도형의 이름을 쓰고 도형판에 크기가 다른 2개 그리기",
      p("아래 조건을 만족하는 도형의 이름을 쓰세요. 또, 위에서 답한 도형을 다음 도형판 위에 서로 다른 크기로 2개 그려 보세요.") + cond + board(null),
      "정사각형 (도형판에 크기가 다른 정사각형 2개를 그립니다.)",
      p("4개의 선분으로 둘러싸여 있고 네 변의 길이가 모두 같으며 네 각의 크기가 모두 같은 사각형은 정사각형입니다. 마주 보는 두 쌍의 변이 서로 평행하다는 조건도 만족합니다.") +
      p("도형판의 점을 꼭짓점으로 하여 한 변이 2칸, 4칸인 정사각형처럼 서로 다른 크기의 정사각형을 2개 그립니다."),
      { answerVisual: p("한 변이 2칸, 4칸인 정사각형을 그린 예입니다.") + board([[1, 1, 2], [6, 1, 4]]) });
  }

  {
    const A = [50, 18], B = [160, 18], C = [160, 120], Dd = [228, 193], E = [228, 298], F = [124, 298], Gg = [124, 193], H = [50, 120];
    add(155, 178, "마름모와 정사각형을 붙여 만든 도형의 여덟 변의 길이의 합",
      p("오른쪽 도형은 마름모와 정사각형을 붙여 만든 것입니다. 이 도형의 여덟 변의 길이의 합을 구하세요.") +
      fig(275, 315, "정사각형, 마름모, 정사각형을 위아래로 붙여 만든 도형, 위 정사각형의 한 변 7 cm",
        poly([A, H, Gg, F, E, Dd, C, B]) + ln(H, C) + ln(Gg, Dd) + dim(B, C, -26) + T(224, 80, "7 cm", 34), 0.62),
      "56 cm",
      p("마름모는 네 변의 길이가 모두 같고, 정사각형도 네 변의 길이가 모두 같습니다. 붙인 도형이 서로 한 변을 공유하므로 이 도형의 바깥쪽 여덟 변은 모두 길이가 7 cm입니다.") +
      p("따라서 여덟 변의 길이의 합은 7 × 8 = 56 (cm)입니다."));
  }

  {
    const u = 60, y0 = 18, cx = 108;
    const rowsW = [1, 2, 3, 2, 1];
    let body = "";
    rowsW.forEach((w, r) => { for (let k = 0; k < w; k++) { const x = cx - w * u / 2 + k * u; body += `<rect x="${x}" y="${y0 + r * u}" width="${u}" height="${u}" fill="#ececec" stroke="${INK}" stroke-width="2.4"/>`; } });
    add(155, 179, "정사각형 9개로 만든 도형의 둘레",
      p("크기가 같은 정사각형 9개로 오른쪽과 같은 도형을 만들었습니다. 정사각형 1개의 둘레의 길이가 60 cm일 때 도형의 둘레의 길이는 몇 cm인가요?") +
      fig(236, 325, "크기가 같은 정사각형 9개를 위에서부터 1개, 2개, 3개, 2개, 1개씩 쌓은 도형", body, 0.62),
      "240 cm",
      p("정사각형 1개의 둘레가 60 cm이므로 한 변의 길이는 60 ÷ 4 = 15 (cm)입니다.") +
      p("도형의 바깥쪽 둘레를 이루는 선분은, 세로 선분이 한 변 길이의 5 + 5 = 10개 분이고, 가로 선분이 위쪽 1개·아래쪽 1개와 층마다 늘거나 줄어드는 부분의 4개 분(= 가로 방향 합 6개 분)입니다. 따라서 둘레는 한 변 길이의 16개 분입니다.") +
      p("도형의 둘레의 길이는 15 × 16 = 240 (cm)입니다."));
  }

  {
    const G = [28, 35], B = [155, 35], M = [410, 35], N = [28, 160], D = [155, 160], R = [283, 160];
    add(155, 180, "정사각형과 사다리꼴을 붙인 도형에서 선분의 길이 구하기",
      p("다음 그림에서 사각형 ㄱㄴㄷㅂ은 한 변의 길이가 7 cm인 정사각형입니다. 선분 ㄴㄷ과 선분 ㄷㄹ의 길이가 같을 때 선분 ㄱㅁ의 길이를 구하세요.") +
      fig(472, 217, "정사각형 ㄱㄴㄷㅂ과 사다리꼴 ㅂㄷㄹㅁ을 붙인 그림, 각 ㅂㅁㄹ 45°",
        poly([G, N, R, M]) + ln(B, D) + mark(M, G, R, "", { r: 42 }) + T(334, 70, "45°", 28) +
        T(14, 32, "ㄱ") + T(155, 18, "ㅂ") + T(430, 32, "ㅁ") + T(14, 176, "ㄴ") + T(155, 182, "ㄷ") + T(283, 182, "ㄹ"), 0.62),
      "21 cm",
      p("정사각형의 한 변이 7 cm이므로 선분 ㄱㅂ = 선분 ㄴㄷ = 7 cm이고, 선분 ㄷㄹ = 선분 ㄴㄷ = 7 cm입니다.") +
      p("점 ㄹ에서 선분 ㅂㅁ에 수선을 그어 만나는 점을 ㅅ이라 하면 선분 ㄹㅅ = 7 cm이고, 각 ㅅㅁㄹ = 45°이므로 삼각형 ㅅㅁㄹ은 직각이등변삼각형입니다. 따라서 선분 ㅅㅁ = 7 cm입니다.") +
      p("선분 ㅂㅁ = 선분 ㅂㅅ + 선분 ㅅㅁ = 7 + 7 = 14 (cm)이므로 선분 ㄱㅁ = 7 + 14 = 21 (cm)입니다."));
  }

  {
    const G = [52, 165], H = [230, 165], N = [52, 340], D = [230, 340], M = [165, 32], B = [116, 165];
    add(155, 181, "정사각형 위에 이등변삼각형을 붙인 그림에서 각 구하기",
      p("오른쪽 그림에서 사각형 ㄱㄴㄷㄹ은 정사각형이고 삼각형 ㄱㄹㅁ은 변 ㄱㄹ과 변 ㄱㅁ의 길이가 같은 이등변삼각형입니다. 각 ㅁㄹㅂ의 크기가 65°일 때 각 ㄹㅁㅂ의 크기를 구하세요.") +
      fig(296, 394, "정사각형 ㄱㄴㄷㄹ 위에 이등변삼각형 ㄱㄹㅁ을 붙이고 선분 ㅁㄴ을 그은 그림, 각 ㅁㄹㅂ 65°",
        poly([G, N, D, H]) + pline([G, M, H]) + ln(M, N) + mark(H, G, M, "", { r: 42 }) + T(180, 140, "65°", 27) + mark(M, H, B, "", { r: 34 }) +
        T(34, 160, "ㄱ") + T(248, 160, "ㄹ") + T(34, 350, "ㄴ") + T(248, 350, "ㄷ") + T(165, 14, "ㅁ") + T(130, 184, "ㅂ"), 0.62),
      "45°",
      p("점 ㅂ은 선분 ㅁㄴ이 변 ㄱㄹ과 만나는 점입니다.") +
      p("삼각형 ㄱㄹㅁ은 변 ㄱㄹ과 변 ㄱㅁ의 길이가 같은 이등변삼각형이므로 각 ㄱㅁㄹ = 각 ㄱㄹㅁ = 65°이고, 각 ㅁㄱㄹ = 180° - 65° - 65° = 50°입니다.") +
      p("각 ㅁㄱㄴ = 50° + 90° = 140°입니다. 정사각형의 한 변이므로 변 ㄱㄴ = 변 ㄱㄹ = 변 ㄱㅁ이어서 삼각형 ㄱㅁㄴ은 이등변삼각형이므로 각 ㄱㅁㄴ = (180° - 140°) ÷ 2 = 20°입니다.") +
      p("각 ㄹㅁㅂ = 각 ㄱㅁㄹ - 각 ㄱㅁㅂ = 65° - 20° = 45°입니다."));
  }

  {
    const Q = [[37, 22], [190, 22], [190, 175], [37, 175]];
    const tick2 = (a, b, horiz) => { const m = mid(a, b); const d = horiz ? [[m[0] - 4, m[1] - 8], [m[0] - 4, m[1] + 8], [m[0] + 4, m[1] - 8], [m[0] + 4, m[1] + 8]] : [[m[0] - 8, m[1] - 4], [m[0] + 8, m[1] - 4], [m[0] - 8, m[1] + 4], [m[0] + 8, m[1] + 4]]; return ln(d[0], d[1], 2) + ln(d[2], d[3], 2); };
    const c = [113.5, 98.5], t1 = (a, b) => { const m = mid(a, b), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return ln([m[0] - dy / l * 8, m[1] + dx / l * 8], [m[0] + dy / l * 8, m[1] - dx / l * 8], 2); };
    add(155, 182, "도형의 이름이 될 수 있는 것을 모두 고르기",
      p("오른쪽 도형의 이름이 될 수 있는 것을 모두 고르세요.") +
      fig(217, 217, "네 변의 길이가 같고 두 대각선이 서로 반으로 나누며 길이가 같은 사각형",
        poly(Q) + ln(Q[0], Q[2]) + ln(Q[1], Q[3]) + tick2(Q[0], Q[1], true) + tick2(Q[3], Q[2], true) + tick2(Q[0], Q[3], false) + tick2(Q[1], Q[2], false) +
        t1(Q[0], c) + t1(c, Q[2]) + t1(Q[1], c) + t1(c, Q[3]), 0.62) +
      `<div style="border:1.5px solid #222;border-radius:8px;padding:6px 14px;margin:8px 0;text-align:center;line-height:1.8">사다리꼴 &nbsp;&nbsp; 정사각형 &nbsp;&nbsp; 마름모<br>직사각형 &nbsp;&nbsp; 평행사변형</div>`,
      "사다리꼴, 정사각형, 마름모, 직사각형, 평행사변형 (모두)",
      p("풀이 기준: 변에 같은 표시가 된 선분은 길이가 같고, 두 대각선이 만나서 생긴 네 선분도 길이가 같습니다.") +
      p("네 변의 길이가 모두 같고, 두 대각선이 서로를 반으로 나누며 길이도 같으므로 이 도형은 정사각형입니다.") +
      p("정사각형은 마주 보는 한 쌍 이상의 변이 평행하므로 사다리꼴, 마주 보는 두 쌍의 변이 평행하므로 평행사변형, 네 변의 길이가 같으므로 마름모, 네 각이 직각이므로 직사각형이라고도 부를 수 있습니다. 따라서 보기의 이름 5개가 모두 알맞습니다."));
  }

  {
    const K = [140, 28], Nn = [58, 160], Mm = [222, 160], Dd = [58, 328], R = [222, 328];
    add(155, 183, "정삼각형과 정사각형을 붙인 그림에서 각 구하기",
      p("오른쪽 도형에서 삼각형 ㄱㄴㅁ은 정삼각형, 사각형 ㄴㄷㄹㅁ은 정사각형입니다. 각 ㄴㄱㄹ의 크기를 구하세요.") +
      fig(276, 362, "정사각형 ㄴㄷㄹㅁ 위에 정삼각형 ㄱㄴㅁ을 붙이고 점 ㄱ에서 꼭짓점 ㄷ, ㄹ로 선분을 그은 그림",
        poly([Nn, Dd, R, Mm]) + pline([Nn, K, Mm]) + ln(K, Dd) + ln(K, R) + mark(K, Nn, R, "", { r: 36 }) +
        T(140, 10, "ㄱ") + T(36, 160, "ㄴ") + T(244, 160, "ㅁ") + T(36, 340, "ㄷ") + T(244, 340, "ㄹ"), 0.62),
      "45°",
      p("정삼각형의 각은 모두 60°이므로 각 ㄴㄱㅁ = 60°입니다. 정삼각형 ㄱㄴㅁ의 한 변과 정사각형의 한 변이 같으므로 변 ㅁㄱ = 변 ㅁㄹ입니다.") +
      p("삼각형 ㅁㄱㄹ은 이등변삼각형이고, 각 ㄱㅁㄹ = 60° + 90° = 150°이므로 각 ㅁㄱㄹ = (180° - 150°) ÷ 2 = 15°입니다.") +
      p("각 ㄴㄱㄹ = 각 ㄴㄱㅁ - 각 ㅁㄱㄹ = 60° - 15° = 45°입니다."));
  }

  // =====================================================================
  // 156쪽 (인쇄 167쪽) 확인학습 184~191번
  // =====================================================================
  {
    const A = [120, 55], B = [265, 55], C = [265, 198], D = [120, 198], E = [435, 18], F = [435, 162];
    add(156, 184, "정사각형과 평행사변형을 이어 붙인 도형의 모든 변의 길이의 합",
      p("정사각형과 평행사변형을 겹치지 않게 이어 붙여 만든 도형입니다. 붙여 만든 도형의 모든 변의 길이의 합은 몇 cm인가요?") +
      fig(463, 256, "정사각형과 평행사변형을 이어 붙인 도형, 정사각형의 한 변 21 cm, 평행사변형의 아래쪽 변 27 cm",
        poly([A, D, C, B]) + pline([B, E, F, C]) + dim(A, D, 34) + Tb(62, 126, "21 cm", 28) + dim(C, F, 16) + Tb(378, 210, "27 cm", 28), 0.62),
      "138 cm",
      p("정사각형의 한 변이 21 cm이므로 정사각형과 평행사변형이 붙은 변을 제외한 도형의 변은 다음과 같습니다.") +
      p("정사각형의 나머지 세 변: 21 × 3 = 63 (cm)") +
      p("평행사변형의 나머지 세 변: 21 + 27 + 27 = 75 (cm) (평행사변형은 마주 보는 변의 길이가 같으므로 오른쪽 변은 붙은 변과 같은 21 cm, 위쪽 변은 아래쪽 변과 같은 27 cm입니다.)") +
      p("모든 변의 길이의 합은 63 + 75 = 138 (cm)입니다."));
  }

  {
    const G = [50, 73], H = [243, 73], N = [50, 268], D = [243, 268], M = [146.5, 101], B = [243, 129], S0 = [243, 129];
    add(156, 185, "정사각형 안에 정삼각형을 그렸을 때 두 각의 크기의 차",
      p("다음 그림과 같이 정사각형 ㄱㄴㄷㄹ 안에 정삼각형 ㄴㄷㅁ을 그렸습니다. 선분 ㄱㅁ의 연장선과 변 ㄷㄹ이 만나는 점을 점 ㅂ이라고 할 때 ㉠과 ㉡의 크기의 차를 구하세요.") +
      fig(316, 315, "정사각형 ㄱㄴㄷㄹ 안에 정삼각형 ㄴㄷㅁ을 그리고 선분 ㄱㅁ의 연장선이 변 ㄷㄹ과 만나는 점 ㅂ을 표시한 그림, 각 ㉠, 각 ㉡",
        poly([G, N, D, H]) + pline([N, M, D]) + ln(G, B) + mark(G, H, M, "", { r: 34 }) + circ([118, 30], 14, "ㄴ") + path0("M118 44C118 62 108 70 92 78") +
        mark(B, M, D, "", { r: 18 }) + circ([219, 156], 14, "ㄱ") +
        T(32, 62, "ㄱ") + T(264, 62, "ㄹ") + T(152, 86, "ㅁ") + T(262, 128, "ㅂ") + T(32, 280, "ㄴ") + T(262, 280, "ㄷ"), 0.62),
      "90°",
      p("삼각형 ㄴㄷㅁ은 정삼각형이므로 각 ㅁㄴㄷ = 60°이고, 각 ㄱㄴㅁ = 90° - 60° = 30°입니다.") +
      p("변 ㄴㄱ = 변 ㄴㄷ = 변 ㄴㅁ이므로 삼각형 ㄴㄱㅁ은 이등변삼각형이고, 각 ㄴㄱㅁ = (180° - 30°) ÷ 2 = 75°입니다. 따라서 ㉡ = 각 ㄹㄱㅁ = 90° - 75° = 15°입니다.") +
      p("삼각형 ㄱㄹㅂ에서 각 ㄹ = 90°, 각 ㄹㄱㅂ = 15°이므로 각 ㄱㅂㄹ = 75°이고, ㉠ = 각 ㅁㅂㄷ = 180° - 75° = 105°입니다.") +
      p("㉠과 ㉡의 크기의 차는 105° - 15° = 90°입니다."));
  }

  add(156, 186, "직사각형과 정사각형의 공통점이 아닌 것 찾기",
    p("직사각형과 정사각형의 공통점이 아닌 것을 모두 고르세요.") +
    p("① 네 각이 모두 직각입니다.") + p("② 네 변의 길이가 모두 같습니다.") + p("③ 마주 보는 두 쌍의 변이 서로 평행합니다.") + p("④ 평행사변형이라고 할 수 있습니다.") + p("⑤ 마름모라고 할 수 있습니다."),
    "②, ⑤",
    p("직사각형과 정사각형은 모두 네 각이 직각이고(①), 마주 보는 두 쌍의 변이 평행하며(③), 평행사변형이라고 할 수 있습니다(④).") +
    p("정사각형은 네 변의 길이가 모두 같지만 직사각형은 네 변의 길이가 모두 같지 않을 수 있고(②), 정사각형은 마름모라고 할 수 있지만 직사각형은 마름모라고 할 수 없습니다(⑤). 따라서 공통점이 아닌 것은 ②, ⑤입니다."));

  {
    const Q = 242, Bq = [60, 48], Rq = [305, 48], Nq = [60, 290], Dq = [305, 290];
    const Mq = [140, 48];
    const dx = Nq[0] - Mq[0], dy = Nq[1] - Mq[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    const t = (Bq[0] - Mq[0]) * ux + (Bq[1] - Mq[1]) * uy, fx = Mq[0] + t * ux, fy = Mq[1] + t * uy;
    const Kq = [2 * fx - Bq[0], 2 * fy - Bq[1]];
    add(156, 187, "정사각형 모양의 종이를 접었을 때 각 구하기",
      p("다음은 정사각형 ㅂㄴㄷㄹ을 선분 ㅁㄴ을 따라 접은 것입니다. 각 ㄱㄷㄹ의 크기를 구하세요.") +
      fig(374, 325, "정사각형 ㅂㄴㄷㄹ을 선분 ㅁㄴ을 따라 접은 그림, 꼭짓점 ㅂ이 접혀서 점 ㄱ에 놓였고 각 ㅂㅁㄴ 68°",
        pline([Rq, Dq, Nq]) + ln(Bq, Rq, 2, "6 5") + ln(Bq, Nq, 2, "6 5") + poly([Mq, Nq, Kq], 2.4, "#dcdcdc") + ln(Kq, Dq) + ln(Mq, Nq) +
        mark(Mq, Bq, Nq, "", { r: 30 }) + T(100, 96, "68°", 27) + mark(Dq, Rq, Kq, "", { r: 34 }) +
        T(46, 34, "ㅂ") + T(Mq[0], 28, "ㅁ") + T(326, 34, "ㄹ") + T(Kq[0] + 18, Kq[1] - 4, "ㄱ") + T(44, 304, "ㄴ") + T(326, 304, "ㄷ"), 0.62),
      "23°",
      p("각 ㅂㅁㄴ = 68°이고 각 ㅂ = 90°이므로 각 ㅂㄴㅁ = 180° - 90° - 68° = 22°입니다.") +
      p("접은 선 ㅁㄴ을 기준으로 접었으므로 각 ㅁㄴㄱ = 각 ㅁㄴㅂ = 22°이고 변 ㄴㄱ = 변 ㄴㅂ입니다. 정사각형의 한 변이므로 변 ㄴㄱ = 변 ㄴㄷ입니다.") +
      p("각 ㄱㄴㄷ = 90° - 22° - 22° = 46°이고, 삼각형 ㄴㄷㄱ은 이등변삼각형이므로 각 ㄴㄷㄱ = (180° - 46°) ÷ 2 = 67°입니다.") +
      p("각 ㄱㄷㄹ = 90° - 67° = 23°입니다."));
  }

  {
    const G = [48, 58], R = [172, 58], N = [48, 190], D = [172, 190], B = [285, 140], M = [285, 272], S = [172, 101];
    add(156, 188, "정사각형과 마름모를 이어 붙인 그림에서 각 구하기",
      p("다음 그림은 정사각형 ㄱㄴㄷㄹ과 마름모 ㄹㄷㅁㅂ을 겹치지 않게 이어 붙여 놓은 것입니다. 각 ㄷㅅㅂ의 크기를 구하세요.") +
      fig(335, 305, "정사각형 ㄱㄴㄷㄹ과 마름모 ㄹㄷㅁㅂ을 이어 붙이고 선분 ㄱㅂ을 그은 그림, 각 ㄷㄹㅂ 54°",
        pline([G, N, D, R]) + ln(G, R, 2, "6 5") + pline([R, B, M, D]) + ln(R, D) + ln(G, B) + mark(R, D, B, "", { r: 40 }) + T(232, 64, "54°", 26) + mark(S, D, B, "", { r: 20 }) +
        T(34, 52, "ㄱ") + T(168, 40, "ㄹ") + T(298, 142, "ㅂ") + T(155, 112, "ㅅ") + T(34, 202, "ㄴ") + T(164, 208, "ㄷ") + T(300, 282, "ㅁ"), 0.62),
      "72°",
      p("정사각형과 마름모의 한 변의 길이가 같으므로 변 ㄹㄱ = 변 ㄹㄷ = 변 ㄹㅂ입니다. 삼각형 ㄹㄱㅂ은 이등변삼각형입니다.") +
      p("각 ㄷㄹㅂ = 54°이므로 각 ㄱㄹㅂ = 90° + 54° = 144°이고, 각 ㄹㄱㅂ = (180° - 144°) ÷ 2 = 18°입니다.") +
      p("삼각형 ㄱㄹㅅ에서 각 ㄹ = 90°이므로 각 ㄱㅅㄹ = 180° - 90° - 18° = 72°입니다.") +
      p("각 ㄷㅅㅂ과 각 ㄱㅅㄹ은 맞꼭지각이므로 각 ㄷㅅㅂ = 72°입니다."));
  }

  {
    const G = [55, 45], Zz = [205, 45], R = [258, 45], Cc = [55, 97], Mm = [105, 97], Oo = [205, 97], Bb = [105, 195], Ss = [205, 195], Tt = [258, 195], N = [55, 245], Kk = [105, 245], D = [258, 245];
    add(156, 189, "똑같은 직사각형 4개를 붙여 만든 정사각형에서 선분의 길이 구하기",
      p("똑같은 직사각형 4개를 붙여서 아래 그림과 같이 만들었습니다. 정사각형 ㄱㄴㄷㄹ의 네 변의 길이의 합이 정사각형 ㅁㅂㅅㅇ의 네 변의 길이의 합보다 24 cm 크다면 선분 ㄱㅊ의 길이는 얼마인가요?") +
      fig(335, 286, "똑같은 직사각형 4개를 돌려 붙여 만든 정사각형 ㄱㄴㄷㄹ, 가운데에 정사각형 ㅁㅂㅅㅇ",
        poly([G, N, D, R]) + ln(Cc, Oo) + ln(Zz, Ss) + ln(Mm, Kk) + ln(Bb, Tt) +
        T(36, 34, "ㄱ") + T(205, 26, "ㅈ") + T(278, 38, "ㄹ") + T(36, 99, "ㅊ") + T(90, 86, "ㅁ") + T(224, 84, "ㅇ") + T(90, 210, "ㅂ") + T(224, 212, "ㅅ") + T(278, 196, "ㅌ") + T(36, 258, "ㄴ") + T(106, 264, "ㅋ") + T(278, 260, "ㄷ"), 0.62),
      "3 cm",
      p("직사각형의 긴 변을 ㉮, 짧은 변을 ㉯라 하면 직사각형 4개를 돌려 붙였으므로 정사각형 ㄱㄴㄷㄹ의 한 변은 (㉮ + ㉯), 정사각형 ㅁㅂㅅㅇ의 한 변은 (㉮ - ㉯)입니다. 선분 ㄱㅊ은 직사각형의 짧은 변 ㉯입니다.") +
      p("두 정사각형의 네 변의 길이의 합의 차는 (㉮ + ㉯) × 4 - (㉮ - ㉯) × 4 = ㉯ × 8 = 24 (cm)입니다.") +
      p("㉯ = 24 ÷ 8 = 3 (cm)이므로 선분 ㄱㅊ의 길이는 3 cm입니다."));
  }

  {
    const ox = 14, q = (x, y) => [x + ox, y];
    const C = q(103, 172), E = q(221, 172), Bq = q(162, 70), F = q(280, 70), Gq = q(339, 172), A = q(60.2, 11.2), Dd = q(1.2, 113);
    add(156, 190, "정사각형, 정삼각형, 마름모를 붙여 만든 도형의 둘레",
      p("다음 도형은 정사각형, 정삼각형, 마름모를 겹치지 않게 붙여서 만든 도형입니다. 이 도형의 둘레의 길이를 구하세요.") +
      fig(384, 256, "정사각형, 정삼각형, 마름모를 겹치지 않게 붙여 만든 도형, 아래쪽 변의 길이 18 cm",
        poly([A, Dd, C, Gq, F, Bq]) + ln(Bq, C) + ln(Bq, E) + dim(C, Gq, 18) + Tb(240, 212, "18 cm", 28), 0.62),
      "63 cm",
      p("정사각형, 정삼각형, 마름모는 붙어 있는 변의 길이가 모두 같으므로 한 변의 길이를 ㉮라 하면, 도형 아래쪽의 18 cm는 (정삼각형의 한 변) + (마름모의 한 변) = ㉮ + ㉮ = 18 (cm)입니다.") +
      p("따라서 ㉮ = 9 cm입니다.") +
      p("도형의 둘레는 정사각형의 세 변, 정삼각형의 한 변, 마름모의 세 변이므로 ㉮의 3 + 1 + 3 = 7배입니다. 도형의 둘레의 길이는 9 × 7 = 63 (cm)입니다."));
  }

  {
    const G = [35, 60], Bb = [315, 60], N = [35, 222], D = [315, 222], M = [478, 60], R = [478, 222], S = [175, 141];
    add(156, 191, "직사각형과 정사각형을 이어 붙인 그림에서 정사각형의 둘레 구하기",
      p("다음 그림에서 사각형 ㄱㄴㄷㅂ은 직사각형이고, 사각형 ㅂㄷㄹㅁ은 정사각형입니다. 사각형 ㄱㄴㄷㅂ의 한 대각선이 16 cm일 때 사각형 ㅂㄷㄹㅁ의 네 변의 길이의 합을 구하세요.") +
      fig(541, 256, "직사각형 ㄱㄴㄷㅂ에 두 대각선을 긋고 오른쪽에 정사각형 ㅂㄷㄹㅁ을 붙인 그림, 대각선이 만나는 점 ㅅ에서 각 ㄱㅅㅂ 120°",
        poly([G, N, D, Bb]) + poly([Bb, D, R, M]) + ln(G, D) + ln(N, Bb) + mark(S, G, Bb, "", { r: 18 }) + T(178, 98, "120°", 27) +
        T(18, 56, "ㄱ") + T(315, 40, "ㅂ") + T(500, 56, "ㅁ") + T(18, 234, "ㄴ") + T(316, 242, "ㄷ") + T(500, 234, "ㄹ") + T(176, 168, "ㅅ"), 0.6),
      "32 cm",
      p("직사각형의 두 대각선은 길이가 같고 서로를 반으로 나누므로 선분 ㅅㅂ = 선분 ㅅㄷ = 16 ÷ 2 = 8 (cm)입니다.") +
      p("각 ㄱㅅㅂ = 120°이므로 각 ㅂㅅㄷ = 180° - 120° = 60°입니다. 삼각형 ㅅㅂㄷ은 두 변의 길이가 같고 한 각이 60°이므로 정삼각형입니다.") +
      p("따라서 선분 ㅂㄷ = 8 cm이고, 정사각형 ㅂㄷㄹㅁ의 네 변의 길이의 합은 8 × 4 = 32 (cm)입니다."));
  }

  // =====================================================================
  // 157쪽 (인쇄 168쪽) 확인학습 192~199번  (사각형의 개수)
  // =====================================================================
  const triGrid = (T, L, R, n) => {
    const at = (i, j) => [T[0] + (R[0] - T[0]) * i / n + (L[0] - T[0]) * j / n, T[1] + (R[1] - T[1]) * i / n + (L[1] - T[1]) * j / n];
    let s = poly([T, L, R]);
    for (let k = 1; k < n; k++) { s += ln(at(k, 0), at(0, k)) + ln(at(k, 0), at(k, n - k)) + ln(at(0, k), at(n - k, k)); }
    return s;
  };

  {
    const x = [37, 180, 322, 466], yt = 25, yb = 165;
    add(157, 192, "도형에서 찾을 수 있는 크고 작은 사다리꼴의 개수",
      p("다음 도형에서 찾을 수 있는 크고 작은 사다리꼴은 모두 몇 개인가요?") +
      fig(511, 188, "가로로 긴 직사각형을 세로선 2개로 3칸으로 나누고 왼쪽 아래 꼭짓점과 오른쪽 위 꼭짓점을 잇는 대각선을 그은 도형",
        poly([[x[0], yt], [x[0], yb], [x[3], yb], [x[3], yt]]) + ln([x[1], yt], [x[1], yb]) + ln([x[2], yt], [x[2], yb]) + ln([x[0], yb], [x[3], yt]), 0.62),
      "12개",
      p("풀이 기준: 사다리꼴은 마주 보는 한 쌍의 변이 서로 평행한 사각형이므로 직사각형도 사다리꼴입니다. 세로선을 왼쪽부터 1~4번이라 합니다.") +
      p("· 직사각형: 세로선 4개 중 2개를 고르는 방법은 6가지이므로 6개입니다.") +
      p("· 대각선 아래쪽의 사다리꼴: 1번 세로선에서는 대각선과 아랫변이 만나 삼각형이 되므로 사각형이 되지 않습니다. 세로선 (2, 3), (2, 4), (3, 4)번 사이의 3개입니다.") +
      p("· 대각선 위쪽의 사다리꼴: 4번 세로선에서는 대각선과 윗변이 만나 삼각형이 되므로 사각형이 되지 않습니다. 세로선 (1, 2), (1, 3), (2, 3)번 사이의 3개입니다.") +
      p("따라서 모두 6 + 3 + 3 = 12 (개)입니다."));
  }

  add(157, 193, "삼각형 안에서 찾을 수 있는 크고 작은 평행사변형의 개수",
    p("다음 그림에서 크고 작은 평행사변형은 모두 몇 개인가요?") +
    fig(335, 266, "한 변을 3칸씩 나눈 정삼각형 모양의 도형, 작은 정삼각형 9개",
      triGrid([157, 28], [38, 232], [278, 232], 3), 0.62),
    "15개",
    p("작은 삼각형 9개로 이루어진 도형입니다. 평행사변형을 이루는 작은 삼각형의 수에 따라 세어 봅니다.") +
    p("· 작은 삼각형 2개로 이루어진 평행사변형: 9개") +
    p("· 작은 삼각형 4개로 이루어진 평행사변형: 6개") +
    p("따라서 모두 9 + 6 = 15 (개)입니다."));

  {
    const cx = [30, 108, 185, 260], cy = [40, 113, 187, 260];
    const cell = (c, r) => rect(cx[c], cy[r], cx[c + 1], cy[r + 1], 2.4);
    add(157, 194, "도형에서 찾을 수 있는 정사각형과 직사각형의 개수의 차",
      p("오른쪽 도형에서 찾을 수 있는 크고 작은 정사각형과 직사각형의 개수의 차는 몇 개인가요?") +
      fig(315, 276, "정사각형 6개를 십자 모양으로 붙인 도형, 위쪽 줄은 2칸, 가운데 줄은 3칸, 아래쪽 줄은 1칸",
        cell(1, 0) + cell(2, 0) + cell(0, 1) + cell(1, 1) + cell(2, 1) + cell(1, 2), 0.62),
      "8개",
      p("풀이 기준: 정사각형도 직사각형이라고 할 수 있으므로 직사각형의 개수에는 정사각형을 포함합니다.") +
      p("· 정사각형: 작은 정사각형 6개와 작은 정사각형 4개로 이루어진 정사각형 1개로 모두 7개입니다.") +
      p("· 직사각형: 작은 정사각형 1개짜리 6개, 2개짜리 6개(가로 3개, 세로 3개), 3개짜리 2개(가로 1개, 세로 1개), 4개짜리 1개로 모두 15개입니다.") +
      p("따라서 직사각형과 정사각형의 개수의 차는 15 - 7 = 8 (개)입니다."));
  }

  {
    const X0 = 32, Y0 = 22, cw = 41.33, ch = 40.5;
    let body = "";
    [[2, 2], [4, 3]].forEach(([c, r]) => { body += `<rect x="${fmt(X0 + c * cw)}" y="${fmt(Y0 + r * ch)}" width="${fmt(cw)}" height="${fmt(ch)}" fill="#9b9b9b" stroke="none"/>`; });
    for (let k = 0; k <= 6; k++) { body += ln([X0 + k * cw, Y0], [X0 + k * cw, Y0 + 6 * ch], k % 6 ? 1.8 : 2.4) + ln([X0, Y0 + k * ch], [X0 + 6 * cw, Y0 + k * ch], k % 6 ? 1.8 : 2.4); }
    add(157, 195, "색칠한 두 사각형을 포함하는 정사각형의 개수",
      p("★Jump★ 다음은 정사각형을 가로, 세로 같은 간격으로 나눈 것입니다. 다음 도형에서 찾을 수 있는 크고 작은 정사각형 중에서 색칠한 두 개의 사각형을 포함하는 정사각형은 모두 몇 개인가요?") +
      fig(315, 286, "정사각형을 가로 6칸, 세로 6칸으로 나눈 도형, 3번째 줄 왼쪽에서 3번째 칸과 4번째 줄 왼쪽에서 5번째 칸이 색칠되어 있습니다.", body, 0.62),
      "13개",
      p("색칠한 두 칸은 가로로 3칸(왼쪽에서 3번째~5번째 칸), 세로로 2칸(위에서 3번째~4번째 줄)에 걸쳐 있으므로 한 변이 3칸 이상인 정사각형만 두 칸을 모두 포함할 수 있습니다.") +
      p("· 한 변이 3칸: 2개  · 한 변이 4칸: 6개  · 한 변이 5칸: 4개  · 한 변이 6칸: 1개") +
      p("따라서 모두 2 + 6 + 4 + 1 = 13 (개)입니다."));
  }

  add(157, 196, "정삼각형 16개로 만든 도형에서 크고 작은 평행사변형의 개수",
    p("다음 그림은 크기가 같은 정삼각형 16개를 붙여 만든 것입니다. 그림에서 크고 작은 평행사변형은 몇 개인지 구하세요.") +
    fig(354, 305, "한 변을 4칸씩 나눈 정삼각형 모양의 도형, 작은 정삼각형 16개",
      triGrid([182, 28], [28, 282], [335, 282], 4), 0.62),
    "45개",
    p("평행사변형을 이루는 작은 삼각형의 수에 따라 세어 봅니다.") +
    p("· 작은 삼각형 2개로 이루어진 것: 18개  · 4개로 이루어진 것: 18개  · 6개로 이루어진 것: 6개  · 8개로 이루어진 것: 3개") +
    p("따라서 모두 18 + 18 + 6 + 3 = 45 (개)입니다."));

  {
    const xs = [27, 122, 218, 315], topY = x => 70 - (x - 27) * 52 / 288, midY = x => 140 - (x - 27) * 53 / 288, h1 = 185, h2 = 252;
    let body = ln([27, topY(27)], [315, topY(315)]) + ln([27, midY(27)], [315, midY(315)]) + ln([27, h1], [315, h1]) + ln([27, h2], [315, h2]);
    xs.forEach(x => { body += ln([x, topY(x)], [x, h2]); });
    body += rt([27, h1], [27, 100], [60, h1], 18) + rt([315, h1], [315, 100], [280, h1], 18);
    body += rt([27, h2], [27, 100], [60, h2], 18) + rt([122, h2], [122, 100], [150, h2], 18) + rt([218, h2], [218, 100], [250, h2], 18) + rt([315, h2], [315, 100], [285, h2], 18);
    add(157, 197, "도형에서 찾을 수 있는 크고 작은 사다리꼴의 개수",
      p("다음 그림에서 크고 작은 사다리꼴은 몇 개인지 구하세요.") +
      fig(354, 275, "세로선 4개와 위쪽의 기울어진 선 2개, 가로선 2개로 나뉜 도형", body, 0.62),
      "36개",
      p("세로선 4개는 서로 평행합니다. 세로선 2개를 고르고, 가로로 놓인 선(위쪽의 기울어진 선 2개와 가로선 2개) 4개 중에서 2개를 고르면 마주 보는 한 쌍의 변이 평행한 사다리꼴이 하나 만들어집니다.") +
      p("세로선 4개 중 2개를 고르는 방법은 6가지, 가로로 놓인 선 4개 중 2개를 고르는 방법도 6가지입니다.") +
      p("따라서 사다리꼴은 모두 6 × 6 = 36 (개)입니다."));
  }

  {
    const T0 = [210, 25], R = [392, 150], L = [25, 150];
    const at = (i, j) => [T0[0] + (R[0] - T0[0]) * i / 4 + (L[0] - T0[0]) * j / 4, T0[1] + (R[1] - T0[1]) * i / 4 + (L[1] - T0[1]) * j / 4];
    let body = "";
    for (let k = 0; k <= 4; k++) body += ln(at(k, 0), at(k, 4), k % 4 ? 1.9 : 2.4) + ln(at(0, k), at(4, k), k % 4 ? 1.9 : 2.4);
    add(157, 198, "마름모 모양의 도형에서 크고 작은 마름모의 개수",
      p("다음 그림에서 크고 작은 마름모는 몇 개인지 구하세요.") +
      fig(424, 286, "마름모를 가로 4칸, 세로 4칸으로 나눈 도형", body, 0.62),
      "30개",
      p("작은 마름모의 개수에 따라 한 변이 1칸, 2칸, 3칸, 4칸인 마름모를 세어 봅니다.") +
      p("· 한 변이 1칸인 마름모: 4 × 4 = 16개  · 2칸: 3 × 3 = 9개  · 3칸: 2 × 2 = 4개  · 4칸: 1개") +
      p("따라서 모두 16 + 9 + 4 + 1 = 30 (개)입니다."));
  }

  {
    const pt = (a, b) => [80 + 110 * (a + b / 2), 215 - 95 * b];
    const tri = (...v) => poly(v.map(q => pt(...q)));
    const body = tri([0, 0], [1, 0], [0, 1]) + tri([1, 0], [2, 0], [1, 1]) + tri([0, 0], [-1, 1], [0, 1]) + tri([1, 0], [0, 1], [1, 1]) + tri([2, 0], [1, 1], [2, 1]) +
      tri([-1, 1], [0, 1], [-1, 2]) + tri([0, 1], [1, 1], [0, 2]) + tri([1, 1], [2, 1], [1, 2]) + tri([0, 1], [-1, 2], [0, 2]) + tri([1, 1], [0, 2], [1, 2]);
    add(157, 199, "정삼각형 10개로 만든 도형에서 크고 작은 사다리꼴의 개수",
      p("다음 그림은 같은 크기의 정삼각형 10개를 붙여 만든 도형입니다. 이 도형에서 찾을 수 있는 크고 작은 사다리꼴은 모두 몇 개인가요?") +
      fig(462, 246, "같은 크기의 정삼각형 10개를 붙여 만든 육각형 모양의 도형, 위쪽 줄과 아래쪽 줄에 정삼각형이 5개씩 있습니다.", body, 0.62),
      "33개",
      p("풀이 기준: 사다리꼴은 마주 보는 한 쌍의 변이 서로 평행한 사각형이므로 평행사변형과 마름모도 사다리꼴입니다. 사다리꼴을 이루는 작은 정삼각형의 수에 따라 세어 봅니다.") +
      p("· 작은 삼각형 2개로 이루어진 것: 11개  · 3개로 이루어진 것: 14개  · 4개로 이루어진 것: 6개  · 5개로 이루어진 것: 2개") +
      p("따라서 모두 11 + 14 + 6 + 2 = 33 (개)입니다."));
  }

  // =====================================================================
  // 158쪽 (인쇄 169쪽) 확인학습 200~207번  (사각형의 개수)
  // =====================================================================
  {
    const xs = k => 25 + 37.5 * k, ys = k => 25 + 36.67 * k;
    let body = "";
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) if (!((r < 2 || r > 3) && (c < 2 || c > 3))) body += `<rect x="${fmt(xs(c))}" y="${fmt(ys(r))}" width="37.5" height="36.67" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
    add(158, 200, "작은 정사각형을 이어 붙인 도형에서 크고 작은 직사각형의 개수",
      p("오른쪽 그림은 작은 정사각형들을 이어 붙인 모양입니다. 크고 작은 직사각형은 모두 몇 개인가요?") +
      fig(276, 266, "작은 정사각형을 가로 6칸, 세로 6칸의 네 모서리 2칸씩을 뺀 십자 모양으로 이어 붙인 도형", body, 0.62),
      "117개",
      p("풀이 기준: 정사각형도 직사각형이라고 할 수 있으므로 정사각형을 포함하여 셉니다.") +
      p("· 가로로 놓인 막대(가로 6칸, 세로 2칸) 안의 직사각형: 가로선 7개 중 2개를 고르는 방법 21가지 × 세로선 3개 중 2개를 고르는 방법 3가지 = 63개") +
      p("· 세로로 놓인 막대(가로 2칸, 세로 6칸) 안의 직사각형도 같은 방법으로 63개") +
      p("· 두 막대에 모두 속하는 가운데 부분(2칸 × 2칸) 안의 직사각형 3 × 3 = 9개는 두 번 센 것입니다.") +
      p("따라서 모두 63 + 63 - 9 = 117 (개)입니다."));
  }

  {
    const Z = [147, 303], Lt = [18, 85], Rt = [276, 85], Ap = [147, 15], A1 = [104, 85], A2 = [190, 85];
    add(158, 201, "정삼각형 10개로 만든 도형에서 크고 작은 사다리꼴의 개수",
      p("오른쪽 그림은 같은 크기의 정삼각형 10개를 붙여 만든 도형입니다. 이 도형에서 찾을 수 있는 크고 작은 사다리꼴은 모두 몇 개인가요?") +
      fig(295, 325, "같은 크기의 정삼각형 10개를 붙여 만든 도형, 거꾸로 놓은 큰 정삼각형 위에 작은 정삼각형 1개가 붙어 있습니다.",
        triGrid(Z, Lt, Rt, 3) + ln(Ap, A1) + ln(Ap, A2), 0.62),
      "39개",
      p("풀이 기준: 사다리꼴은 마주 보는 한 쌍의 변이 서로 평행한 사각형이므로 평행사변형도 사다리꼴입니다. 사다리꼴을 이루는 작은 정삼각형의 수에 따라 세어 봅니다.") +
      p("· 작은 삼각형 2개로 이루어진 것: 10개  · 3개: 14개  · 4개: 8개  · 5개: 3개  · 8개: 4개") +
      p("따라서 모두 10 + 14 + 8 + 3 + 4 = 39 (개)입니다."));
  }

  {
    const X = [22, 190, 352, 450], Y = [18, 98, 182];
    add(158, 202, "직사각형을 6칸으로 나누고 대각선을 그은 도형에서 크고 작은 사다리꼴의 개수",
      p("다음은 하나의 직사각형을 6개의 직사각형으로 나눈 다음, 2개의 직사각형에 대각선을 그은 그림입니다. 이 도형에서 찾을 수 있는 크고 작은 사다리꼴은 모두 몇 개인가요?") +
      fig(482, 266, "직사각형을 가로 3칸, 세로 2칸으로 나누고 아래쪽 왼쪽 칸과 가운데 칸에 대각선을 그은 도형",
        poly([[X[0], Y[0]], [X[0], Y[2]], [X[3], Y[2]], [X[3], Y[0]]]) + ln([X[0], Y[1]], [X[3], Y[1]]) + ln([X[1], Y[0]], [X[1], Y[2]]) + ln([X[2], Y[0]], [X[2], Y[2]]) +
        ln([X[0], Y[1]], [X[1], Y[2]]) + ln([X[2], Y[1]], [X[1], Y[2]]), 0.62),
      "24개",
      p("풀이 기준: 직사각형도 마주 보는 두 쌍의 변이 평행하므로 사다리꼴입니다.") +
      p("· 직사각형: 세로선 4개 중 2개를 고르는 방법 6가지 × 가로선 3개 중 2개를 고르는 방법 3가지 = 18개") +
      p("· 대각선을 한 변으로 하는 사다리꼴: 아래쪽 줄의 왼쪽 대각선과 오른쪽 대각선을 각각 한 변으로 하는 것이 3개씩 모두 6개") +
      p("따라서 모두 18 + 6 = 24 (개)입니다."));
  }

  {
    const top = [169, 24], right = [318, 173], bot = [169, 322], left = [20, 173], a = [80, 113], b = [258, 113], c = [258, 233], d = [80, 233];
    add(158, 203, "도형에서 선을 따라 그릴 수 있는 사각형의 개수",
      p("다음 그림에서 선을 따라 그릴 수 있는 사각형의 개수는 모두 몇 개인가요?") +
      fig(335, 344, "마름모 모양 안에 네 꼭짓점이 마름모의 변 위에 있는 직사각형과 그 두 대각선을 그은 도형",
        poly([top, right, bot, left]) + poly([a, b, c, d]) + ln(a, c) + ln(b, d), 0.62),
      "18개",
      p("바깥쪽 큰 사각형의 꼭짓점 4개를 ‘윗, 오른쪽, 아랫, 왼쪽 꼭짓점’이라 하고, 안쪽 직사각형의 꼭짓점과 두 대각선이 만나는 점을 이용해 찾는 사각형을 바깥쪽 꼭짓점을 몇 개 쓰는가에 따라 나누어 셉니다.") +
      p("· 바깥쪽 꼭짓점 4개를 모두 쓰는 사각형(바깥쪽 큰 사각형): 1개") +
      p("· 바깥쪽 꼭짓점을 쓰지 않는 사각형(안쪽 직사각형): 1개") +
      p("· 이웃한 바깥쪽 꼭짓점 2개를 쓰는 사각형: 4개") +
      p("· 바깥쪽 꼭짓점을 1개만 쓰는 사각형: 각 꼭짓점마다 3개씩 12개") +
      p("따라서 모두 1 + 1 + 4 + 12 = 18 (개)입니다."));
  }

  {
    const x0 = 28, u = 53, y0 = 28, hh = 48.4;
    let body = "";
    [1, 3, 5, 7, 9].forEach((w, r) => { const st = (9 - w) / 2; for (let k = 0; k < w; k++) body += `<rect x="${fmt(x0 + (st + k) * u)}" y="${fmt(y0 + r * hh)}" width="${u}" height="${hh}" fill="none" stroke="${INK}" stroke-width="2.4"/>`; });
    add(158, 204, "한 변이 1 cm인 정사각형을 5줄 그린 도형에서 정사각형의 개수",
      p("한 변이 1 cm인 정사각형을 그림과 같이 5줄 그렸습니다. 선분을 따라 그릴 수 있는 정사각형은 모두 몇 개인가요?") +
      fig(541, 296, "한 변이 1 cm인 정사각형을 위에서부터 1개, 3개, 5개, 7개, 9개씩 5줄로 계단 모양으로 그린 도형", body, 0.62),
      "41개",
      p("· 한 변이 1 cm인 정사각형: 1 + 3 + 5 + 7 + 9 = 25개") +
      p("· 한 변이 2 cm인 정사각형: 위에서 2~3째 줄 2개, 3~4째 줄 4개, 4~5째 줄 6개 = 12개") +
      p("· 한 변이 3 cm인 정사각형: 위에서 2~4째 줄 1개, 3~5째 줄 3개 = 4개") +
      p("· 한 변이 4 cm 이상인 정사각형은 없습니다.") +
      p("따라서 모두 25 + 12 + 4 = 41 (개)입니다."));
  }

  {
    const Bk = k => [22 + 125 * k, 160], Tk = k => [78 + 125 * k, 28];
    let body = ln(Bk(0), Bk(4)) + ln(Tk(0), Tk(4));
    for (let k = 0; k <= 4; k++) body += ln(Bk(k), Tk(k));
    for (let k = 0; k < 4; k++) body += ln(Tk(k), Bk(k + 1)) + ln(Bk(k), Tk(k + 1));
    add(158, 205, "평행사변형 4개를 붙이고 대각선을 그은 도형에서 크고 작은 평행사변형의 개수",
      p("다음 그림과 같이 같은 크기의 평행사변형 4개를 붙여 놓고 대각선을 그었습니다. 크고 작은 평행사변형은 모두 몇 개인가요?") +
      fig(629, 188, "같은 크기의 평행사변형 4개를 가로로 붙여 놓고 각각에 두 대각선을 그은 도형", body, 0.6),
      "25개",
      p("평행사변형은 마주 보는 두 쌍의 변이 서로 평행합니다. 변이 놓인 방향에 따라 나누어 셉니다. 위·아래의 가로선, 아래에서 위로 오른쪽으로 기울어진 짧은 선(㉮), 위에서 아래로 오른쪽으로 기울어진 선(㉯), 긴 대각선(㉰)을 사용합니다.") +
      p("· 가로선과 ㉮로 이루어진 것: 한 칸짜리 4개, 두 칸짜리 3개, 세 칸짜리 2개, 네 칸짜리 1개 = 10개") +
      p("· 가로선과 ㉯로 이루어진 것: 6개  · 가로선과 ㉰로 이루어진 것: 6개  · ㉯와 ㉰로 이루어진 것: 3개") +
      p("따라서 모두 10 + 6 + 6 + 3 = 25 (개)입니다."));
  }

  {
    const xs = [23, 118, 212, 305, 400, 495, 588], ys = [32, 68, 104, 140];
    let body = "";
    xs.forEach(x => { body += ln([x, ys[0]], [x, ys[3]]); }); ys.forEach(y => { body += ln([xs[0], y], [xs[6], y]); });
    add(158, 206, "직사각형을 가로 6칸, 세로 3칸으로 나눈 도형에서 직사각형의 개수",
      p("다음 그림에서 선을 따라 그릴 수 있는 직사각형의 개수는 모두 몇 개인가요?") +
      fig(629, 187, "직사각형을 가로 6칸, 세로 3칸으로 나눈 도형", body, 0.6),
      "126개",
      p("직사각형은 세로선 2개와 가로선 2개를 고르면 하나가 정해집니다.") +
      p("세로선은 7개이므로 2개를 고르는 방법은 6 × 7 ÷ 2 = 21가지, 가로선은 4개이므로 2개를 고르는 방법은 4 × 3 ÷ 2 = 6가지입니다.") +
      p("따라서 직사각형은 모두 21 × 6 = 126 (개)입니다."));
  }

  {
    const L = 27, Rr = 278, Tp = 18, Bt = 265, v1 = 150, v2 = 215, v3 = 90, h1 = 142, h2 = 80, h3 = 205;
    const body = poly([[L, Tp], [L, Bt], [Rr, Bt], [Rr, Tp]]) + ln([L, h1], [Rr, h1]) + ln([v1, Tp], [v1, Bt]) + ln([v2, Tp], [v2, h1]) + ln([v1, h2], [Rr, h2]) + ln([v3, h1], [v3, Bt]) + ln([L, h3], [v1, h3]);
    add(158, 207, "정사각형을 나눈 도형에서 크고 작은 직사각형의 개수",
      p("다음 도형에서 크고 작은 직사각형은 모두 몇 개인가요?") +
      fig(315, 295, "큰 정사각형을 4개의 영역으로 나눈 도형, 오른쪽 위와 왼쪽 아래 영역은 각각 작은 정사각형 4개로 나뉘어 있습니다.", body, 0.62),
      "29개",
      p("풀이 기준: 정사각형도 직사각형이라고 할 수 있으므로 정사각형을 포함하여 셉니다.") +
      p("· 오른쪽 위 4칸 영역 안의 직사각형: 3 × 3 = 9개, 왼쪽 아래 4칸 영역 안의 직사각형: 3 × 3 = 9개") +
      p("· 그 밖의 직사각형: 왼쪽 위의 큰 정사각형, 오른쪽 아래의 큰 정사각형, 위쪽 절반, 아래쪽 절반, 왼쪽 절반, 오른쪽 절반, 도형 전체, 그리고 큰 정사각형과 이웃한 작은 칸을 합친 직사각형 4개 = 11개") +
      p("따라서 모두 9 + 9 + 11 = 29 (개)입니다."));
  }

  // =====================================================================
  // 159쪽 (인쇄 170쪽) 확인학습 208~211번  (사각형의 개수)
  // =====================================================================
  {
    const L = 25, Rr = 280, Tp = 22, Bt = 258, v = 110, h1 = 100, h2 = 180;
    add(159, 208, "도형에서 크고 작은 직사각형의 개수",
      p("다음 도형에서 크고 작은 직사각형은 모두 몇 개인가요?") +
      fig(315, 276, "직사각형을 5개의 직사각형으로 나눈 도형, 왼쪽 줄은 3칸으로 나뉘어 있고 오른쪽은 위아래 2칸입니다.",
        poly([[L, Tp], [L, Bt], [Rr, Bt], [Rr, Tp]]) + ln([v, Tp], [v, Bt]) + ln([L, h1], [Rr, h1]) + ln([L, h2], [v, h2]), 0.62),
      "12개",
      p("도형이 5개의 직사각형으로 나뉘어 있으므로 나뉜 칸의 수에 따라 세어 봅니다. 왼쪽 줄의 세 칸을 위에서부터 ㉮, ㉯, ㉰, 오른쪽 위 칸을 ㉱, 오른쪽 아래 칸을 ㉲라 합니다.") +
      p("· 1칸으로 이루어진 것: 5개") +
      p("· 2칸으로 이루어진 것: ㉮㉯, ㉯㉰, ㉮㉱, ㉱㉲ = 4개") +
      p("· 3칸으로 이루어진 것: ㉮㉯㉰, ㉯㉰㉲ = 2개") +
      p("· 5칸으로 이루어진 것: 전체 1개") +
      p("따라서 모두 5 + 4 + 2 + 1 = 12 (개)입니다."));
  }

  {
    const L = 25, Rr = 275, Tp = 25, Bt = 265;
    add(159, 209, "정사각형을 나눈 도형에서 크고 작은 직사각형의 개수",
      p("다음 도형에서 크고 작은 직사각형은 모두 몇 개인가요?") +
      fig(315, 285, "큰 직사각형을 왼쪽의 큰 칸, 오른쪽 위의 작은 칸 2개, 오른쪽의 큰 칸, 왼쪽 아래의 작은 칸 2개의 6개 칸으로 나눈 도형",
        poly([[L, Tp], [L, Bt], [Rr, Bt], [Rr, Tp]]) + ln([150, Tp], [150, Bt]) + ln([150, 85], [Rr, 85]) + ln([213, Tp], [213, 85]) + ln([L, 203], [150, 203]) + ln([88, 203], [88, Bt]), 0.62),
      "11개",
      p("도형이 6개의 직사각형으로 나뉘어 있으므로 나뉜 칸의 수에 따라 세어 봅니다.") +
      p("· 1칸으로 이루어진 것: 6개") +
      p("· 2칸으로 이루어진 것: 오른쪽 위의 작은 칸 2개를 합친 것, 왼쪽 아래의 작은 칸 2개를 합친 것 = 2개") +
      p("· 3칸으로 이루어진 것: 오른쪽 줄 전체(오른쪽 위 칸 2개 + 오른쪽 큰 칸), 왼쪽 줄 전체(왼쪽 큰 칸 + 왼쪽 아래 칸 2개) = 2개") +
      p("· 6칸으로 이루어진 것: 전체 1개") +
      p("따라서 모두 6 + 2 + 2 + 1 = 11 (개)입니다."));
  }

  {
    const pt = (a, b) => [68 + 89.5 * (a + b / 2), 172 - 76 * b];
    const tri = (...v) => poly(v.map(q => pt(...q)));
    let body = "";
    for (let a = 0; a <= 3; a++) body += tri([a, 0], [a + 1, 0], [a, 1]);
    for (let a = -1; a <= 3; a++) body += tri([a + 1, 0], [a, 1], [a + 1, 1]);
    for (let a = -1; a <= 3; a++) body += tri([a, 1], [a + 1, 1], [a, 2]);
    for (let a = -1; a <= 2; a++) body += tri([a + 1, 1], [a, 2], [a + 1, 2]);
    add(159, 210, "정삼각형 18개로 만든 도형에서 크고 작은 마름모의 개수",
      p("다음 그림은 18개의 크기가 같은 정삼각형을 이용하여 만든 도형입니다. 그림에서 찾을 수 있는 크고 작은 마름모는 모두 몇 개인가요?") +
      fig(649, 247, "크기가 같은 정삼각형 18개를 가로로 이어 붙여 만든 육각형 모양의 도형", body, 0.55),
      "25개",
      p("마름모는 네 변의 길이가 모두 같은 사각형입니다. 작은 정삼각형의 수에 따라 세어 봅니다.") +
      p("· 작은 삼각형 2개로 이루어진 마름모: 21개") +
      p("· 작은 삼각형 8개로 이루어진 마름모(한 변이 작은 삼각형 한 변의 2배): 4개") +
      p("따라서 모두 21 + 4 = 25 (개)입니다."));
  }

  {
    const O = [[28, 22], [192, 22], [192, 292], [28, 292]];
    add(159, 211, "도형에서 찾을 수 있는 크고 작은 직사각형의 개수",
      p("오른쪽 도형에서 찾을 수 있는 크고 작은 직사각형은 모두 몇 개인가요?") +
      fig(226, 305, "큰 직사각형 안에 두 개의 작은 직사각형이 겹쳐 있고 그중 하나는 가로·세로 2칸으로 나뉜 도형", poly(O) +
        pline([[28, 58], [138, 58], [138, 255], [28, 255]]) + pline([[192, 103], [85, 103], [85, 207], [192, 207]]) + ln([85, 157], [192, 157]) + ln([138, 103], [138, 207]), 0.62),
      "11개",
      p("· 가장 큰 직사각형: 1개  · 왼쪽 위에서 시작하는 직사각형(안쪽 세로로 긴 직사각형): 1개") +
      p("· 오른쪽의 2 × 2칸 부분: 작은 칸 1개짜리 4개, 2칸짜리 4개, 4칸짜리 1개 = 9개") +
      p("따라서 모두 1 + 1 + 9 = 11 (개)입니다."));
  }

})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-20: 일품 4-2 · 확인학습 묶음 pr2 — 교재 PDF 105~115쪽(인쇄 116~126쪽) 2단원 삼각형 확인학습 1~88번.
// 틀은 source-4-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM42 에 항목을 넣는다).
// 키: 4-2i-u2-p{교재 PDF 쪽}-practice-{번호}
// 값: { unit, pdfPage, printedPage, label, section, group, name, prompt, answer, solution, answerVisual?, hold?, copyOf? }
// 정답은 선생님 채점본(key.pdf, 교재 PDF 쪽 + 2)의 손글씨와 직접 푼 값을 대조했다. 개수를 세는 문제의 정답·풀이는 그림의 선분을 그대로 읽어 계산한다.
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
      if (last && t.area < last.area * 1.25) last.n++; else g.push({ area: t.area, n: 1 });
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
    return { n: tris.length, tris, html: p(`${head}`) + p(bySize(tris).length > 6 ? `크기가 같은 것끼리 묶어 작은 것부터 차례로 빠짐없이 세어 봅니다.` : `크기가 작은 것부터 차례로 빠짐없이 세면 ${sizeText(tris, kind || "삼각형")}입니다.`) + p(`모두 ${sum}${bySize(tris).length > 1 ? ` = ${tris.length}` : ""}(개)입니다.`) };
  };
  const cf = (segs, label, o = {}) => {
    const xs = segs.flatMap(s => [s[0], s[2]]), ys = segs.flatMap(s => [s[1], s[3]]);
    const x0 = Math.min(...xs, ...(o.extraX || [])), x1 = Math.max(...xs, ...(o.extraX || [])), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const pd = o.pad || 0;
    return { segs, svg: fig(x0 - pd, y0 - pd, x1 + pd, y1 + pd, (o.pre || "") + (o.stick ? stick(segs, o.stick) : S(segs, o.w || 1.1)) + (o.post || ""), label, o.sc || 2.2) };
  };
  const stick = (segs, pts) => S(segs, 2.2) + dots(pts, 1.9);

  // ---------- 확인학습 등록 ----------
  const GP = "확인학습";
  const add = (pdfPage, no, name, prompt, answer, solution, extra) => {
    R[`4-2i-u2-p${pdfPage}-practice-${no}`] = Object.assign({
      unit: 2, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${no}`, section: "practice", group: GP, name, prompt, answer, solution
    }, extra || {});
  };
  const link = (pdfPage, no, name, copyOf) => {
    R[`4-2i-u2-p${pdfPage}-practice-${no}`] = { unit: 2, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${no}`, section: "practice", group: GP, name, copyOf };
  };
  const counting = (pdfPage, no, name, question, built, head, kind, filter, ext = 0.6) => {
    const r = countSol(ext ? built.segs.map(q => extSeg(q, ext)) : built.segs, head, kind, filter);
    add(pdfPage, no, name, p(question) + built.svg, `${r.n}개`, r.html);
    COUNTS[`${pdfPage}-${no}`] = r.n;
    return r;
  };
  const extSeg = ([x1, y1, x2, y2], e = 0.6) => { const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L; return [x1 - ux * e, y1 - uy * e, x2 + ux * e, y2 + uy * e]; };
  const COUNTS = (root.__PR2_COUNTS = {});
  const BIG_Q = "크고 작은 삼각형은 모두 몇 개인가요?";
  const TRI_Q = "선을 따라 그릴 수 있는 삼각형은 모두 몇 개인가요?";
  const HEAD = "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형을 모두 셉니다.";
  const HEAD_EQ = "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 정삼각형을 모두 셉니다.";
  const shade = (pts, g = "#e4e4e4") => `<path d="M${pts.map(q => `${n1(q[0])} ${n1(q[1])}`).join("L")}Z" fill="${g}" stroke="none"/>`;
  // 한 줄(여러 선분)로 이어진 선을 점 목록으로 선분 목록으로
  const lines = (...ls) => ls.map(l => sg(l[0], l[1]));

  // 예각·직각·둔각 삼각형 개수 문제: 종류별로 센다
  const KIND_HEAD = "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중에서, 세 각이 모두 예각인 것은 예각삼각형, 한 각이 둔각인 것은 둔각삼각형, 한 각이 직각인 것은 직각삼각형으로 셉니다.";
  const kindsOf = (segs, ext = 0.6) => {
    const tris = trianglesOf(ext ? segs.map(q => extSeg(q, ext)) : segs);
    const by = k => tris.filter(t => kindOf(t) === k);
    return { tris, ac: by("예각"), ob: by("둔각"), rt: by("직각") };
  };
  const kindLine = (tris, word) => tris.length ? p(`${word}은 ${sizeText(tris, word)}이므로 ${bySize(tris).map(x => x.n).join(" + ")}${bySize(tris).length > 1 ? ` = ${tris.length}` : ""}(개)입니다.`) : p(`${word}은 없습니다.`);
  const kindCounting = (pdfPage, no, name, question, built, want, ext, answerFn) => {
    const k = kindsOf(built.segs, ext);
    const parts = want.map(w => ({ ac: ["예각삼각형", k.ac], ob: ["둔각삼각형", k.ob], rt: ["직각삼각형", k.rt] }[w]));
    const html = p(KIND_HEAD) + parts.map(([w, t]) => kindLine(t, w)).join("");
    const ans = answerFn ? answerFn(k) : parts.map(([w, t]) => `${w} ${t.length}개`).join(", ");
    add(pdfPage, no, name, p(question) + built.svg, ans.html || ans, answerFn ? html + (ans.extra || "") : html);
    COUNTS[`${pdfPage}-${no}`] = { ac: k.ac.length, ob: k.ob.length, rt: k.rt.length, all: k.tris.length };
    return k;
  };

  // =====================================================================
  // PDF 105쪽 (인쇄 116쪽) 확인학습 1~8 — 삼각형의 개수 - 분류하기
  // =====================================================================
  {
    const A = [143, 156.8], BL = [102.5, 227], BR = [183.5, 227], TL = [102.5, 180.2], TR = [183.5, 180.2], DB = [143, 250.4];
    const p1 = isect(A, BL, TL, TR), p2 = isect(A, BR, TL, TR), p3 = isect(A, BR, TR, DB), p4 = isect(TR, DB, BL, BR), p5 = isect(TL, DB, BL, BR), p6 = isect(A, BL, TL, DB);
    const segs = [sg(A, BL), sg(A, BR), sg(BL, BR), sg(TL, TR), sg(TL, DB), sg(TR, DB), sg(p1, p4), sg(p2, p5), sg(p3, p6)];
    counting(105, 1, "여섯 꼭짓점 별 모양 도형에서 삼각형의 개수 구하기", "다음 도형에서 " + BIG_Q, cf(segs, "정삼각형 두 개를 거꾸로 겹친 별 모양의 가운데 육각형에 세 대각선을 그은 도형"), HEAD);
  }
  {
    const c = k => [80 + 31.3 * k, 394.5], b = j => [95.65 + 31.3 * j, 367.8], a = i => [111.3 + 31.3 * i, 341.2];
    const segs = [sg(a(0), c(2)), sg(a(1), c(3)), sg(a(2), c(4)), sg(b(0), c(1)), sg(a(2), c(2)), sg(a(1), c(1)), sg(a(0), c(0)), sg(b(3), c(3)), sg(b(0), b(3)), sg(c(0), c(4))];
    counting(105, 2, "삼각형 모양이 이어진 그림에서 삼각형의 개수 구하기", "다음 그림에서 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "위쪽에 뾰족한 삼각형 세 개가 나란히 있고 아래쪽에 한 줄 더 이어진 그림"), HEAD);
  }
  {
    const Ap = [137, 515.4], BL = [62.6, 568], BR = [211, 568.5], V = [137, 568.3];
    const L = onY(Ap, BL, 542.3), Rr = onY(Ap, BR, 542.3);
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(Ap, V), sg(L, Rr), sg(L, [L[0], 568.3]), sg(Rr, [Rr[0], 568.3]), sg(L, V), sg(Rr, V)];
    counting(105, 3, "지붕 모양 그림에서 삼각형의 개수 구하기", "다음 그림에서 찾을 수 있는 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "지붕 모양의 큰 삼각형 안에 가로선, 세로선과 두 개의 비스듬한 선을 그은 그림"), HEAD);
  }
  {
    const Ap = [143.6, 670.6], BL = [99, 744.6], BR = [183.6, 744.6], tip = [140.6, 769.6];
    const l1 = onY(Ap, BL, 695), r1 = onY(Ap, BR, 695), l2 = onY(Ap, BL, 719.6), r2 = onY(Ap, BR, 719.6);
    const LLn = [l2, tip], RLn = [r2, tip], bl = onY(l2, tip, 744.6), br = onY(r2, tip, 744.6);
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(l1, r1), sg(l2, r2), sg(l1, br), sg(r1, bl), sg(l2, tip), sg(r2, tip), [156.6, 719.6, 149.6, 732.6], [156.6, 719.6, 162.4, 732.6], [149.6, 732.6, 162.4, 732.6]];
    counting(105, 4, "삼각형 안에 여러 선을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "큰 삼각형 안에 가로선과 비스듬한 선들을 긋고 아래쪽에 뾰족한 삼각형이 붙어 있으며 오른쪽 안에 작은 삼각형이 있는 그림"), HEAD);
  }
  {
    const A = [391.6, 157], B = [346, 236], C = [437.6, 236], mAB = lerp(A, B, .5), mAC = lerp(A, C, .5), mBC = lerp(B, C, .5);
    const med = (x, y, z) => [sg(lerp(x, y, .5), lerp(x, z, .5)), sg(lerp(x, y, .5), lerp(y, z, .5)), sg(lerp(x, z, .5), lerp(y, z, .5))];
    const segs = [sg(A, B), sg(A, C), sg(B, C), sg(mAB, mAC), sg(mAB, mBC), sg(mAC, mBC), ...med(A, mAB, mAC), ...med(B, mAB, mBC), ...med(C, mAC, mBC)];
    counting(105, 5, "작은 삼각형을 되풀이해 넣은 큰 삼각형에서 삼각형의 개수 구하기", "다음 도형에서 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "큰 삼각형을 가운데 점을 이어 나누고 위쪽과 아래 양쪽 삼각형 안에 다시 작은 삼각형을 그린 도형"), HEAD, undefined, undefined, 0);
  }
  {
    const x0 = 348.2, x1 = 452, y0 = 338, y1 = 399.5;
    const segs = [...edges([x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]), [430, y0, 430, y1], [x0, y0, x1, y1], [x0, y1, x1, y0]];
    counting(105, 6, "직사각형에 대각선과 세로선을 그은 그림에서 삼각형의 개수 구하기", "다음 도형에서 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "직사각형에 두 대각선과 오른쪽에 세로선 한 개를 그은 도형"), HEAD);
  }
  {
    const LT = [418, 459.4], RT = [510, 461], J = [463.4, 496.4], BT = [463.6, 555], LM = [443, 512.4], RM = [484, 513];
    const segs = [sg(LT, RM), sg(RT, LM), sg(LT, BT), sg(RT, BT), sg(LM, RM), sg(J, BT)];
    const pre = shade([LT, J, LM]) + shade([RT, J, RM]) + shade([LM, [463.5, 512.7], BT]) + shade([RM, [463.5, 512.7], BT]);
    counting(105, 7, "브이(V) 모양 그림에서 삼각형의 개수 구하기", "오른쪽 그림에서 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "위쪽이 벌어진 브이 모양 안에 두 선이 가운데에서 만나고 가로선과 세로선이 있는 그림", { pre }), HEAD);
  }
  {
    const X = [447, 505], Xm = 476, rows = [623, 648.6, 674.4, 700.6, 726.4];
    const segs = [[447, 623, 505, 726.4], [505, 623, 447, 726.4], [476, 623, 447.4, 674.4], [476, 623, 505, 674.4], [447.4, 674.4, 476, 726.4], [505, 674.4, 476, 726.4],
      [447, 623, 505, 623], [462, 648.6, 490, 648.6], [447.4, 674.4, 505, 674.4], [462, 700.6, 490, 700.6], [447, 726.4, 505, 726.4]];
    counting(105, 8, "삼각형이 세로로 이어진 그림에서 삼각형의 개수 구하기", "오른쪽 그림에서 찾을 수 있는 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "삼각형이 위아래로 이어져 모래시계 두 개를 쌓은 모양의 그림"), HEAD);
  }

  // =====================================================================
  // PDF 106쪽 (인쇄 117쪽) 확인학습 9~16
  // =====================================================================
  {
    const s = 25.3, h = 22.7, cs = [[152.4, 124.4], [190.35, 147.1], [152.4, 169.8]];
    const corners = ([cx, cy]) => [[cx + s, cy], [cx + s / 2, cy + h], [cx - s / 2, cy + h], [cx - s, cy], [cx - s / 2, cy - h], [cx + s / 2, cy - h]];
    const edgeMap = new Map(), key = (a, b) => [a, b].map(q => q.map(v => Math.round(v * 5) / 5).join(",")).sort().join("|");
    const spokes = [];
    cs.forEach(c => { const P = corners(c); P.forEach((q, i) => { const r = P[(i + 1) % 6], k = key(q, r); edgeMap.set(k, { seg: sg(q, r), n: (edgeMap.get(k)?.n || 0) + 1 }); spokes.push(sg(c, q)); }); });
    const segs = [...[...edgeMap.values()].map(e => e.seg), ...spokes];
    const solid = [], dotted = [];
    for (const e of edgeMap.values()) {
      const mid = [(e.seg[0] + e.seg[2]) / 2, (e.seg[1] + e.seg[3]) / 2];
      const isE23 = Math.abs(mid[0] - 171.4) < 1.5 && Math.abs(mid[1] - 158.5) < 1.5;
      (e.n === 1 || isE23 ? solid : dotted).push(e.seg);
    }
    const body = S(solid, 1.4) + DS([...dotted, ...spokes]);
    const fb = fig(126, 102, 216, 193, body, "육각형 세 개가 서로 붙어 있고 각 육각형을 세 대각선으로 나눈 그림", 2.2);
    counting(106, 9, "육각형 세 개를 이어 붙인 그림에서 삼각형의 개수 구하기", "다음 그림에서 선을 따라 그릴 수 있는 크고 작은 삼각형은 모두 몇 개인가요?", { segs, svg: fb }, HEAD);
  }
  {
    const Ap = [150, 269.6], L = [115, 354.2], Rr = [231, 354.2], B = [185, 354.2], D = onY(Ap, L, 310.4), Pp = isect(Ap, B, D, Rr);
    const segs = [sg(Ap, L), sg(Ap, B), sg(L, Rr), sg(D, Rr), sg(L, Pp)];
    counting(106, 10, "삼각형 안에 두 선분을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "삼각형의 한 꼭짓점에서 밑변으로 선을 긋고 두 선분을 더 그은 그림"), HEAD);
  }
  {
    const L = [90.4, 514.2], T = [166, 455.4], Rb = [239.4, 514.2], Rt = [239.4, 455];
    const segs = [sg(L, T), sg(T, Rb), sg(L, Rt), sg(Rt, Rb), sg(L, Rb), sg(T, [166, 514.2])];
    counting(106, 11, "직각삼각형 모양 안에 선분을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "왼쪽 아래 꼭짓점에서 오른쪽으로 두 선분을 긋고 가운데에 세로선이 있는 그림"), HEAD);
  }
  {
    const xs0 = [153, 140.4, 127.8, 115.2, 127.8], cnt = [2, 3, 4, 5, 4], ys = [0, 1, 2, 3, 4].map(r => 623.6 + 22.1 * r);
    const P = cnt.map((c, r) => Array.from({ length: c }, (_, j) => [xs0[r] + 25.2 * j, ys[r]]));
    const segs = P.slice(1).map(r => sg(r[0], r[r.length - 1]));
    for (let i = 0; i < 4; i++) P[i].forEach((q, j) => P[i + 1].forEach((r, k) => { if (Math.abs(Math.abs(q[0] - r[0]) - 12.6) < 0.5 && !(i === 3 && (j === 0 || j === 4))) segs.push(sg(q, r)); }));
    counting(106, 12, "작은 삼각형이 이어진 그림에서 삼각형의 개수 구하기", "다음 그림에서 크고 작은 삼각형은 몇 개인가요?", cf(segs, "작은 삼각형이 이어져 큰 삼각형 모양을 이루고 위쪽에 뾰족한 두 개의 꼭짓점이 있는 그림"), HEAD);
  }
  {
    const x0 = 361.6, x1 = 469.6, y0 = 104, y1 = 159;
    const segs = [...edges([x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]), [415.6, y0, 415.6, y1], [x0, y0, x1, y1], [x0, y1, x1, y0]];
    counting(106, 13, "직사각형에 대각선과 세로선을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 선을 따라 그릴 수 있는 삼각형은 모두 몇 개인가요?", cf(segs, "직사각형에 두 대각선과 가운데 세로선을 그은 그림"), HEAD);
  }
  {
    const A = [407, 271.6], B = [449, 271.6], c = [386, 309.4], m = [428, 308.6], r = [470.6, 308.6], l1 = [365, 346.4], l2 = [407.4, 346.4], l3 = [450, 346.4];
    const segs = [sg(A, B), sg(A, l1), sg(A, l3), sg(B, l2), sg(c, l2), sg(c, r), sg(r, l3), sg(l1, l3)];
    counting(106, 14, "삼각형이 이어 붙은 그림에서 삼각형의 개수 구하기", "다음 그림에서 찾을 수 있는 삼각형의 개수를 구하세요.", cf(segs, "작은 삼각형들이 이어 붙은 평행사변형 모양의 그림"), HEAD);
  }
  {
    const A = [391, 450], B = [446, 450], L = [360.4, 493], Rr = [476.4, 493], Dd = [419.4, 538];
    const segs = [sg(A, B), sg(A, L), sg(A, Dd), sg(A, Rr), sg(B, Rr), sg(B, L), sg(B, Dd)];
    counting(106, 15, "별 모양으로 선을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 선을 따라 그릴 수 있는 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "위쪽 두 꼭짓점에서 왼쪽, 오른쪽, 아래쪽 꼭짓점으로 선을 그은 그림"), HEAD);
  }
  {
    const ap = 421.7, yb = 730.5, y0 = 655, hw = 42.35, rowY = r => y0 + (yb - y0) * r / 4, lx = r => ap - hw * r / 4, rx = r => ap + hw * r / 4;
    const segs = [[ap, y0, lx(4), yb], [ap, y0, rx(4), yb]];
    for (let r = 1; r <= 4; r++) segs.push([lx(r), rowY(r), rx(r), rowY(r)]);
    const bx = k => lx(4) + (rx(4) - lx(4)) * k / 4;
    for (let k = 1; k <= 3; k++) { segs.push([bx(k), yb, rx(k), rowY(k)]); segs.push([bx(k), yb, lx(4 - k), rowY(4 - k)]); }
    const fixed = segs;
    const dash = ' stroke-dasharray="2 2"';
    const pre = shade([[ap, y0], [lx(4), yb], [rx(4), yb]], "#ececec");
    const arcs = `<path d="M417 655.5Q403 660 410 674.4" stroke-width="0.9"${dash}/><path d="M410 674.4Q396 679 400 693.6" stroke-width="0.9"${dash}/><path d="M400 693.6Q378 700 380.3 730.5" stroke-width="0.9"${dash}/>` + T(401, 661, "3cm", 10) + T(391, 683.5, "3cm", 10) + T(375, 706, "6cm", 10);
    const b = cf(fixed, "한 변이 3cm인 작은 정삼각형 16개를 이어 붙인 큰 정삼각형", { pre, post: arcs, extraX: [360] });
    counting(106, 16, "작은 정삼각형 16개를 붙여 만든 큰 정삼각형에서 삼각형의 개수 구하기", "다음 도형은 모든 변의 길이가 3cm인 삼각형 16개를 겹치지 않게 이어 붙여서 만든 것입니다. 이 도형에서 찾을 수 있는 크고 작은 삼각형은 모두 몇 개인가요?", b, HEAD);
  }

  // =====================================================================
  // PDF 107쪽 (인쇄 118쪽) 확인학습 17~24 — 삼각형의 개수 - 규칙 찾기
  // =====================================================================
  const Q_LINE = "다음 그림에서 선을 따라 그릴 수 있는 삼각형은 모두 몇 개인가요?";
  {
    const apx = [149.2, 127.5], yb = 194.5, bs = [95.5, 125.3, 150.8, 170.3, 198.7, 231.7];
    const segs = [...bs.map(x => sg(apx, [x, yb])), [bs[0], yb, bs[bs.length - 1], yb]];
    counting(107, 17, "한 꼭짓점에서 밑변으로 선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "한 꼭짓점에서 밑변을 향해 선분 4개를 그어 삼각형을 5개로 나눈 그림"), HEAD);
  }
  {
    const apx = [165.8, 278], yb = 340.4, bs = [81.7, 108.8, 128.8, 166, 183.8, 201, 222.7, 240.5];
    const segs = [...bs.map(x => sg(apx, [x, yb])), [bs[0], yb, bs[bs.length - 1], yb]];
    counting(107, 18, "한 꼭짓점에서 밑변으로 선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "한 꼭짓점에서 밑변을 향해 선분 6개를 그어 삼각형을 7개로 나눈 그림"), HEAD);
  }
  {
    const apx = [167, 427.5], V = [203.3, 530], BL = [98.8, 535.3], ys = [445.8, 459.7, 473.7, 485.3, 497.2, 509.2, 523.3];
    const pts = ys.map(y => onY(apx, BL, y));
    const segs = [sg(apx, BL), sg(apx, V), sg(BL, V), ...pts.map(q => sg(q, V))];
    counting(107, 19, "한 꼭짓점에서 맞은편 변으로 선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "오른쪽 아래 꼭짓점에서 왼쪽 변으로 선분 7개를 그은 삼각형"), HEAD);
  }
  {
    const apx = [153, 638.8], BL = [114.2, 729.2], BR = [211.2, 729.2], hs = [661.3, 683.8, 706.3];
    const segs = [sg(apx, BL), sg(apx, BR), sg(BL, BR), [153, 638.8, 153, 729.2], ...hs.map(y => sg(onY(apx, BL, y), onY(apx, BR, y)))];
    counting(107, 20, "가운데 세로선과 가로선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "삼각형의 꼭짓점에서 밑변으로 세로선을 긋고 가로선 3개를 그은 그림"), HEAD);
  }
  {
    const apx = [449.2, 117.9], BL = [356.4, 194.6], BR = [449.2, 194.6], bs = [376, 394.7, 413.3, 431.4];
    const segs = [sg(apx, BL), sg(apx, BR), sg(BL, BR), ...bs.map(x => sg(apx, [x, 194.6])), sg(onY(apx, BL, 171.9), [449.2, 171.9])];
    counting(107, 21, "직각삼각형에서 한 꼭짓점의 선과 가로선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "직각삼각형의 위쪽 꼭짓점에서 밑변으로 선분 4개를 긋고 가로선 한 개를 그은 그림"), HEAD);
  }
  {
    const Lt = [334.7, 319], Rt = [485.5, 269.2], C = [420, 340.7], xs = [351.8, 372.7, 389.3, 405.5, 422.2, 440.8, 460.5];
    const tops = xs.map(x => onX(Lt, Rt, x)), Lp = onX(Lt, C, 356), Rp = onY(Rt, C, 317);
    const segs = [sg(Lt, Rt), sg(Lt, C), sg(Rt, C), ...tops.map(q => sg(q, C)), sg(Lp, Rp)];
    counting(107, 22, "한 꼭짓점에서 여러 선을 긋고 가로선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "아래쪽 한 점에서 위쪽 변으로 선분 7개를 긋고 비스듬한 가로선 한 개를 그은 삼각형"), HEAD);
  }
  {
    const Ap = [392.6, 426.4], BL = [356.4, 516.9], BR = [447.4, 517.7];
    const P1 = onY(Ap, BL, 456.9), P2 = onY(Ap, BL, 491), Q1 = onY(Ap, BR, 457.4), Q2 = onY(Ap, BR, 488.6);
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(P1, BR), sg(P2, BR), sg(Q1, [386.9, 517.3]), sg(Q2, [417.6, 517.5])];
    counting(107, 23, "삼각형 안에 선분 네 개를 그은 그림에서 삼각형의 개수 구하기", Q_LINE, cf(segs, "삼각형의 왼쪽 변과 오른쪽 변에서 밑변과 오른쪽 아래 꼭짓점으로 선분 네 개를 그은 그림"), HEAD);
  }
  {
    const Ap = [388.3, 640.3], BL = [348.7, 723], BR = [473, 723], C = onY(Ap, BR, 679);
    const ys = [655.8, 668.7, 680.7, 695, 709.5], bx = [380, 413.8, 434.2, 453.3];
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(C, BL), ...ys.map(y => sg(C, onY(Ap, BL, y))), ...bx.map(x => sg(C, [x, 723]))];
    counting(107, 24, "한 점에서 여러 선을 긋고 만든 삼각형의 개수 구하기", Q_LINE, cf(segs, "삼각형의 오른쪽 변 위의 한 점에서 왼쪽 변과 밑변으로 선분을 여러 개 그은 그림"), HEAD);
  }

  // =====================================================================
  // PDF 108쪽 (인쇄 119쪽) 확인학습 25~32
  // =====================================================================
  {
    const Ap = [186.1, 111], BL = [134.9, 190.3], BR = [237.7, 190.6];
    const L1 = onY(Ap, BL, 135.6), L2 = onY(Ap, BL, 153.5), L3 = onY(Ap, BL, 169.4), R1 = onY(Ap, BR, 136), R2 = onY(Ap, BR, 153.8), R3 = onY(Ap, BR, 170);
    const O = isect(BL, R2, BR, L2);
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(Ap, O), sg(L1, O), sg(L3, O), sg(R1, O), sg(R3, O), sg(BL, R2), sg(BR, L2)];
    counting(108, 25, "한 점에서 여러 선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "삼각형 안의 한 점에서 세 변 위의 점과 꼭짓점으로 선분을 여러 개 그은 그림"), HEAD);
  }
  {
    const Ap = [157.5, 288], BL = [125.2, 362.6], BR = [260.8, 362.6], bs = [147.5, 159.7, 174.2, 202.5, 228.8];
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), ...bs.map(x => sg(Ap, [x, 362.6])), sg(onY(Ap, BL, 321), BR)];
    counting(108, 26, "한 꼭짓점에서 여러 선과 비스듬한 선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "꼭짓점에서 밑변으로 선분 5개를 긋고 왼쪽 변에서 오른쪽 아래 꼭짓점으로 선분을 하나 더 그은 그림"), HEAD);
  }
  {
    const Ap = [215.5, 478.3], BL = [111.3, 553], BR = [247.5, 553], bs = [137.5, 162.5, 181.2, 195.5, 213, 229.7];
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), ...bs.map(x => sg(Ap, [x, 553])), sg(BL, onY(Ap, BR, 511.2))];
    counting(108, 27, "한 꼭짓점에서 여러 선과 비스듬한 선을 그은 삼각형의 개수 구하기", Q_LINE, cf(segs, "꼭짓점에서 밑변으로 선분 6개를 긋고 왼쪽 아래 꼭짓점에서 오른쪽 변으로 선분을 하나 그은 그림"), HEAD);
  }
  {
    const Ls = [[150.7, 644.7, 208.6, 719.6], [159, 644.7, 216.9, 719.3], [167.9, 644.7, 225.3, 719.3], [176.4, 644, 233.6, 718.6], [204, 644, 162.1, 724.3], [210, 644, 168.6, 724.3], [217.6, 644, 176, 724.7], [137.4, 655.3, 234.3, 655.3], [138.3, 706.5, 234.3, 706.5]];
    counting(108, 28, "비스듬한 선과 가로선이 엇갈린 그림에서 삼각형의 개수 구하기", Q_LINE, cf(Ls, "오른쪽 아래로 향하는 선 4개와 왼쪽 아래로 향하는 선 3개가 엇갈리고 가로선 2개가 지나는 그림", { pad: 1 }), HEAD, undefined, undefined, 0);
  }
  {
    const Ap = [461.7, 117.3], BL = [360, 190.2], BR = [514.6, 190.2];
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(Ap, [412.2, 190.2]), sg(Ap, [470.5, 190.2]), sg(onY(Ap, BL, 141.2), onY(Ap, BR, 141.2)), sg(onY(Ap, BL, 165.7), onY(Ap, BR, 165.7))];
    const mk = RM(Ap, BL, BR, 11.7);
    kindCounting(108, 29, "직각삼각형 안에 선을 그은 그림에서 예각삼각형과 둔각삼각형의 개수 구하기", "다음 그림에서 크고 작은 예각삼각형과 둔각삼각형은 몇 개씩 있나요?", cf(segs, "꼭대기 각이 직각인 삼각형에 꼭짓점에서 밑변으로 선분 2개와 가로선 2개를 그은 그림", { post: mk }), ["ac", "ob"], 0.6);
  }
  {
    const Ap = [409.7, 288.3], BL = [362, 358.7], BR = [513.5, 358.7];
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(Ap, [385, 358.7]), sg(Ap, [408.8, 358.7]), sg(Ap, [457.5, 358.7])];
    const mk = RM(Ap, BL, BR, 7) + RM([408.8, 358.7], 90, 0, 7);
    kindCounting(108, 30, "꼭대기 각이 직각인 삼각형에서 예각삼각형의 개수 구하기", "도형에서 찾을 수 있는 크고 작은 예각삼각형은 모두 몇 개인가요?", cf(segs, "꼭대기 각이 직각이고 꼭짓점에서 밑변으로 선분 3개를 그은 삼각형", { post: mk }), ["ac"], 0.6, k => `${k.ac.length}개`);
  }
  {
    const P1 = [417.7, 486.6], P2 = [496.3, 485.9], BL = [386.3, 545.9], B1 = [421.6, 546.3], B2 = [447.6, 545.4], B3 = [465.4, 545.4];
    const M = isect(BL, P2, P1, [443, 515.4]), F = onY(P1, [427, 524], 524);
    const segs = [sg(P1, P2), sg(P1, BL), sg(P1, M), sg(P1, F), sg(BL, P2), sg(BL, B3), sg(P2, B1), sg(P2, B2), sg(P2, B3)];
    kindCounting(108, 31, "여러 삼각형이 겹친 도형에서 예각삼각형과 둔각삼각형의 개수 비교하기", "다음 도형에서 찾을 수 있는 크고 작은 예각삼각형과 둔각삼각형 중에서 어느 것이 몇 개 더 많은가요?", cf(segs, "위쪽 두 꼭짓점과 아래쪽 점들을 여러 선분으로 이은 도형"), ["ac", "ob"], 0.6,
      k => { const d = k.ac.length - k.ob.length; return d > 0 ? `예각삼각형이 ${d}개 더 많습니다.` : `둔각삼각형이 ${-d}개 더 많습니다.`; });
  }
  {
    const T = [437.1, 683.4], UR = [474, 704.4], LR = [474, 746.3], Bt = [437.1, 767.3], LL = [399.7, 746.3], UL = [399.7, 704.4];
    const segs = [...edges(T, UR, LR, Bt, LL, UL, T), sg(UL, UR), sg(LL, LR), sg(UL, LR), sg(LL, UR)];
    const pre = shade([T, UR, LR, Bt, LL, UL], "#ececec");
    kindCounting(108, 32, "육각형 안의 직사각형에 대각선을 그은 그림에서 예각삼각형과 둔각삼각형의 개수 구하기", "다음은 모든 변의 길이와 모든 내각의 크기가 같은 육각형입니다. 그림에서 선을 따라 그릴 수 있는 예각삼각형과 둔각삼각형의 개수를 각각 구하세요. (단, 가운데 보이는 사각형은 직사각형입니다.)",
      cf(segs, "모든 변의 길이가 같은 육각형의 가운데에 직사각형이 있고 그 두 대각선을 그은 그림", { pre }), ["ac", "ob"], 0.6);
  }

  // =====================================================================
  // PDF 109쪽 (인쇄 120쪽) 확인학습 33~40 — 예각·직각·둔각삼각형
  // =====================================================================
  {
    const x0 = 105.1, x1 = 205.4, y0 = 103.9, y1 = 173.6, ym = 139.6;
    const segs = [...edges([x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]), [x0, ym, x1, ym], [x0, y0, x1, ym], [x1, y0, x0, ym], [x0, ym, x1, y1], [x0, y1, x1, ym]];
    kindCounting(109, 33, "직사각형에 선을 그은 도형에서 예각삼각형의 개수 구하기", "다음 도형에서 크고 작은 예각삼각형은 모두 몇 개인가요?", cf(segs, "직사각형을 가로 가운데 선으로 나누고 위아래 직사각형에 각각 두 대각선을 그은 도형"), ["ac"], 0.6, k => `${k.ac.length}개`);
  }
  {
    const x0 = 89.6, x1 = 282, y0 = 285.6, y1 = 337.4, Pp = [90, 315.4], T1 = [191.6, y0], B1 = [111.6, y1], B2 = [146, y1], T2 = [215.6, y0], T3 = [232, y0], B3 = [190.2, y1], B4 = [256.6, y1], T4 = [x1, y0];
    const segs = [...edges([x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]), sg(Pp, T1), sg(Pp, B1), sg(B1, T1), sg(T1, B2), sg(T2, B2), sg(T3, B3), sg(T3, B4), sg(T4, B4)];
    kindCounting(109, 34, "직사각형 안에 선을 그은 도형에서 둔각삼각형의 개수 구하기", "다음 직사각형에서 찾을 수 있는 크고 작은 둔각삼각형은 모두 몇 개인가요?", cf(segs, "긴 직사각형 안에 위쪽 변과 아래쪽 변의 점을 이은 선분을 여러 개 그은 도형"), ["ob"], 0.6, k => `${k.ob.length}개`);
  }
  {
    const G = [98, 476], N = [115.1, 542.9], Dd = [193.4, 542.6], Rr = [220.6, 508.9], M = isect(G, Dd, N, Rr);
    const pre = shade([G, N, M], "#ececec") + shade([N, Dd, M], "#ececec") + shade([M, Dd, Rr], "#ececec");
    const body = S([sg(G, N), sg(G, Dd), sg(N, Dd), sg(N, Rr), sg(Rr, Dd)], 1.1) +
      AM(G, N, Dd, "40°", { r: 12 }) + AM(N, Dd, Rr, "18°", { r: 24, labelAt: [140, 526], leader: true }) + AM(Dd, N, G, "35°", { r: 13, labelAt: [176, 537], leader: false }) + AM(Rr, N, Dd, "33°", { r: 12 }) +
      V(G, -9, -3, "ㄱ") + V(N, -6, 8, "ㄴ") + V(Dd, 8, 8, "ㄷ") + V(Rr, 8, -2, "ㄹ") + V(M, 0, -8, "ㅁ");
    add(109, 35, "겹친 두 삼각형에서 예각삼각형과 둔각삼각형의 개수의 차 구하기",
      p("다음 그림에서 예각삼각형과 둔각삼각형의 개수의 차를 구하세요.") + fig(80, 468, 232, 552, pre + body, "삼각형 ㄱㄴㄷ과 삼각형 ㄴㄷㄹ이 겹쳐 있고 각 ㄱ 40°, 각 ㄴ 일부 18°, 각 ㄷ 35°, 각 ㄹ 33°가 표시된 그림", 2.4),
      "3",
      p("풀이 기준: 그림의 선분을 따라 세 변이 모두 있는 삼각형은 삼각형 ㄱㄴㅁ, ㄱㄴㄷ, ㄴㄷㅁ, ㅁㄷㄹ, ㄴㄷㄹ의 5개입니다.") +
      p("삼각형 ㄱㄴㄷ에서 각 ㄱㄴㄷ = 180° − 40° − 35° = 105°이므로 둔각삼각형입니다.") +
      p("삼각형 ㄴㄷㅁ에서 각 ㄴㅁㄷ = 180° − 18° − 35° = 127°이므로 둔각삼각형입니다.") +
      p("각 ㄱㄴㅁ = 105° − 18° = 87°이고 각 ㄱㅁㄴ = 180° − 40° − 87° = 53°이므로 삼각형 ㄱㄴㅁ은 예각삼각형입니다.") +
      p("각 ㄷㅁㄹ = 각 ㄱㅁㄴ = 53°(맞꼭지각)이므로 삼각형 ㅁㄷㄹ에서 각 ㅁㄷㄹ = 180° − 53° − 33° = 94°로 둔각삼각형이고, 삼각형 ㄴㄷㄹ은 각 ㄴㄷㄹ = 35° + 94° = 129°로 둔각삼각형입니다.") +
      p("예각삼각형은 1개, 둔각삼각형은 4개이므로 개수의 차는 4 − 1 = 3입니다."));
  }
  {
    const body = `<rect x="2" y="2" width="296" height="46" rx="8" ry="8" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4 3"/>` + T(100, 25, "67°", 15) + `<rect x="182" y="14" width="22" height="22" fill="none" stroke="#222" stroke-width="1.1"/>` + T(214, 25, "°", 15);
    add(109, 36, "예각삼각형의 두 각이 67°와 □°일 때 □가 될 수 있는 가장 작은 자연수 구하기",
      p("★Jump★ 다음은 어느 예각삼각형의 두 각의 크기를 나타낸 것입니다. □가 될 수 있는 가장 작은 자연수는 얼마인지 구하세요.") +
      `<svg viewBox="0 0 300 50" style="width:100%;max-width:300px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="두 각의 크기 67도와 네모도가 적힌 점선 상자" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222">${body}</svg>`,
      "24",
      p("예각삼각형은 세 각이 모두 90°보다 작아야 합니다.") +
      p("세 각의 합이 180°이므로 나머지 한 각은 180° − 67° − □° = 113° − □°입니다.") +
      p("나머지 한 각이 90°보다 작으려면 113° − □° &lt; 90°이어야 하므로 □° &gt; 23°입니다. 또 □°도 90°보다 작아야 합니다.") +
      p("따라서 □가 될 수 있는 가장 작은 자연수는 24입니다."));
  }
  {
    const Ag = [414.3, 120.7], Nn = [357.9, 197.1], Dd = [450.7, 197.1], H = [414.3, 169.7], F1 = isect(Ag, Nn, Dd, H), F2 = isect(Ag, Dd, Nn, H), F3 = [414.3, 197.1];
    const segs = [sg(Ag, Nn), sg(Ag, Dd), sg(Nn, Dd), sg(Ag, F3), sg(Nn, F2), sg(Dd, F1)];
    const marks = RM(F1, Nn, H, 5) + RM(F2, Ag, H, 5) + RM(F3, Ag, Dd, 5) + V(Ag, 0, -8, "ㄱ") + V(Nn, -8, 5, "ㄴ") + V(Dd, 8, 5, "ㄷ");
    kindCounting(109, 37, "삼각형의 세 꼭짓점에서 마주 보는 변에 수직인 선분을 그은 그림에서 직각삼각형의 개수 구하기", "다음 그림은 삼각형의 각 꼭짓점에서 마주 보는 변과 직각이 되도록 선분을 그은 것입니다. 찾을 수 있는 직각삼각형은 모두 몇 개인가요?", cf(segs, "삼각형 ㄱㄴㄷ의 각 꼭짓점에서 마주 보는 변에 수직인 선분을 세 개 그은 그림", { post: marks, pad: 6 }), ["rt"], 0.6, k => `${k.rt.length}개`);
  }
  {
    const u = 13.6, gx = c => 358.3 + u * c, gy = r => 319.9 + u * r;
    const grid = []; for (let c = 0; c <= 8; c++) grid.push([gx(c), gy(0), gx(c), gy(6)]); for (let r = 0; r <= 6; r++) grid.push([gx(0), gy(r), gx(8), gy(r)]);
    const T0 = [gx(3), gy(1)], L = [gx(1), gy(5)], Rr = [gx(7), gy(5)], P = [gx(2), gy(3)], Q = [gx(5), gy(3)];
    const fsegs = [sg(T0, L), sg(T0, Rr), sg(L, Q), sg(Rr, P), sg(L, Rr), sg(P, Q)];
    const built = { segs: fsegs, svg: fig(gx(0), gy(0), gx(8), gy(6), S(grid, 1.3) + S([sg(T0, L), sg(T0, Rr), sg(L, Q), sg(Rr, P)], 1.5), "정사각형 모눈 위에 삼각형을 그리고 두 꼭짓점에서 마주 보는 변 위의 점으로 선분을 그은 도형", 2.6) };
    kindCounting(109, 38, "모눈종이 위의 도형에서 둔각삼각형의 개수 구하기", "정사각형으로 만들어진 모눈종이에 다음과 같은 도형이 그려져 있습니다. 이 도형에서 선을 따라 그릴 수 있는 둔각삼각형은 모두 몇 개인가요?", built, ["ob"], 0.6, k => `${k.ob.length}개`);
    R["4-2i-u2-p109-practice-38"].solution = R["4-2i-u2-p109-practice-38"].solution.replace(KIND_HEAD, KIND_HEAD + " 이 문제에서는 삼각형의 변과 삼각형 안쪽 선분, 그리고 도형의 점들을 이은 모눈의 가로선 두 줄(맨 아래 줄과 가운데 줄)도 선으로 봅니다.");
  }
  {
    const x0 = 354.3, x1 = 466.1, y0 = 495.7, y1 = 552.4, ym = (y0 + y1) / 2, xm = (x0 + x1) / 2;
    const segs = [...edges([x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]), [x0, ym, x1, ym], [x0, y0, x1, y1], [x1, y0, x0, y1], [xm, y0, x0, ym], [xm, y0, x1, ym], [xm, y1, x0, ym], [xm, y1, x1, ym]];
    const k = kindsOf(segs, 0.6);
    add(109, 39, "직사각형에 선을 그은 도형에서 예각삼각형·둔각삼각형·직각삼각형의 개수로 식의 값 구하기",
      p("다음 그림에서 선을 따라 그릴 수 있는 예각삼각형의 수를 ㉠, 둔각삼각형의 수를 ㉡, 직각삼각형의 수를 ㉢이라고 할 때, ㉠ + ㉡ − ㉢를 구하세요.") + cf(segs, "직사각형을 가로 가운데 선으로 나누고 위쪽과 아래쪽 변의 가운데 점에서 양쪽 끝으로, 두 대각선을 그은 도형").svg,
      String(k.ac.length + k.ob.length - k.rt.length),
      p(KIND_HEAD) + kindLine(k.ac, "예각삼각형") + kindLine(k.ob, "둔각삼각형") + kindLine(k.rt, "직각삼각형") + p(`㉠ = ${k.ac.length}, ㉡ = ${k.ob.length}, ㉢ = ${k.rt.length}이므로 ㉠ + ㉡ − ㉢ = ${k.ac.length} + ${k.ob.length} − ${k.rt.length} = ${k.ac.length + k.ob.length - k.rt.length}입니다.`));
    COUNTS["109-39"] = { ac: k.ac.length, ob: k.ob.length, rt: k.rt.length };
  }
  {
    const Ap = [393.7, 662], BL = [344.2, 742.5], BR = [467.5, 742.5], F = [415.5, 742.5];
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(Ap, F), sg(onY(Ap, BL, 707.5), onY(Ap, BR, 707.5))];
    const k = kindsOf(segs, 0.6);
    add(109, 40, "삼각형 안에 선을 그은 도형에서 예각삼각형과 둔각삼각형의 개수의 차 구하기",
      p("다음 그림에서 찾을 수 있는 예각삼각형과 둔각삼각형의 개수의 차를 구하세요.") + cf(segs, "삼각형의 꼭짓점에서 밑변으로 선분을 긋고 가로선을 한 개 그은 그림").svg,
      String(Math.abs(k.ac.length - k.ob.length)),
      p(KIND_HEAD) + kindLine(k.ac, "예각삼각형") + kindLine(k.ob, "둔각삼각형") + p(`예각삼각형이 ${k.ac.length}개, 둔각삼각형이 ${k.ob.length}개이므로 개수의 차는 ${Math.abs(k.ac.length - k.ob.length)}입니다.`));
    COUNTS["109-40"] = { ac: k.ac.length, ob: k.ob.length, rt: k.rt.length };
  }

  // =====================================================================
  // PDF 110쪽 (인쇄 121쪽) 확인학습 41~48 — 이등변삼각형 단원 첫머리
  // =====================================================================
  const clockSvg = (hh, mm, label) => {
    const polar = (r, deg) => [50 + r * Math.sin(deg * Math.PI / 180), 50 - r * Math.cos(deg * Math.PI / 180)];
    let b = `<circle cx="50" cy="50" r="38.8" stroke="#8a8a8a" stroke-width="3.6"/><circle cx="50" cy="50" r="36.8" stroke="#222" stroke-width="0.8"/>`;
    for (let i = 0; i < 60; i++) { const a = polar(36.4, i * 6), c = polar(i % 5 === 0 ? 32.2 : 34.4, i * 6); b += `<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(c[0])}" y2="${n1(c[1])}" stroke="#222" stroke-width="${i % 5 === 0 ? 1 : 0.6}"/>`; }
    for (let h = 1; h <= 12; h++) { const q = polar(25.5, h * 30); b += T(q[0], q[1], String(h), 9.5); }
    const hd = (hh % 12) * 30 + mm * 0.5, md = mm * 6, h1 = polar(19.5, hd), m1 = polar(31, md), h0 = polar(-4, hd), m0 = polar(-4, md);
    b += `<line x1="${n1(h0[0])}" y1="${n1(h0[1])}" x2="${n1(h1[0])}" y2="${n1(h1[1])}" stroke="#222" stroke-width="2.2"/><line x1="${n1(m0[0])}" y1="${n1(m0[1])}" x2="${n1(m1[0])}" y2="${n1(m1[1])}" stroke="#222" stroke-width="1.4"/><circle cx="50" cy="50" r="3" fill="#fff" stroke="#222" stroke-width="1.1"/>`;
    return `<svg viewBox="5 5 90 90" style="width:100%;max-width:200px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
  };
  add(110, 41, "시계가 나타내는 시각에서 3시간 50분 뒤 두 바늘이 이루는 각의 종류 구하기",
    p("다음 시계가 나타내는 시각에서 3시간 50분이 지났을 때, 시계의 긴바늘과 짧은바늘이 이루는 작은 쪽의 각은 예각, 직각, 둔각 중에서 어느 것인가요?") + clockSvg(2, 35, "짧은바늘이 2와 3 사이, 긴바늘이 7을 가리키는 시계"),
    "예각",
    p("시계가 나타내는 시각은 2시 35분입니다. 3시간 50분이 지나면 2시 35분 + 3시간 50분 = 6시 25분입니다.") +
    p("6시 25분에 긴바늘은 5를 가리키므로 12에서 25 × 6° = 150°만큼 돌아간 곳에 있습니다. 짧은바늘은 6 × 30° + 25 × 0.5° = 192.5°만큼 돌아간 곳에 있습니다.") +
    p("두 바늘이 이루는 작은 쪽의 각은 192.5° − 150° = 42.5°이므로 90°보다 작은 예각입니다."));
  add(110, 42, "시계가 나타내는 시각보다 35분 뒤 두 바늘이 이루는 각의 종류 구하기",
    p("다음 시계가 나타내는 시각보다 35분 후에 시계의 시침과 분침이 이루는 작은 쪽의 각은 예각, 직각, 둔각 중에서 어느 것인가요?") + clockSvg(3, 35, "짧은바늘이 3과 4 사이, 긴바늘이 7을 가리키는 시계"),
    "예각",
    p("시계가 나타내는 시각은 3시 35분입니다. 35분 후는 4시 10분입니다.") +
    p("4시 10분에 분침은 2를 가리키므로 12에서 10 × 6° = 60°만큼 돌아간 곳에 있습니다. 시침은 4 × 30° + 10 × 0.5° = 125°만큼 돌아간 곳에 있습니다.") +
    p("두 바늘이 이루는 작은 쪽의 각은 125° − 60° = 65°이므로 90°보다 작은 예각입니다."));
  {
    const cx = i => 115 + 12.9 * i, cy = j => 482.2 + 13.3 * j;
    const big = [[1, 1], [2, 2], [4, 0], [6, 1], [8, 0]], nums = ["①", "②", "③", "④", "⑤"], lab = [[122.2, 501.3], [135.3, 514.3], [161.3, 487.7], [187.8, 501.3], [213.3, 487.7]];
    let body = `<rect x="108.3" y="475.5" width="139.7" height="80" rx="5" ry="5" stroke-width="0.9"/>`;
    for (let j = 0; j < 6; j++) for (let i = 0; i < 11; i++) { const isBig = big.some(q => q[0] === i && q[1] === j); body += `<circle cx="${n1(cx(i))}" cy="${n1(cy(j))}" r="${isBig ? 1.9 : 1.1}" fill="#222" stroke="none"/>`; }
    body += `<line x1="${n1(cx(2))}" y1="${n1(cy(5))}" x2="${n1(cx(9))}" y2="${n1(cy(5))}" stroke-width="1.6"/>` + T(cx(2) - 7, cy(5) + 0.5, "ㄱ", 8) + T(cx(9) + 7, cy(5) + 0.5, "ㄴ", 8);
    lab.forEach((q, i) => { body += T(q[0], q[1], nums[i], 9); });
    add(110, 43, "선분과 한 점을 이어 둔각삼각형이 되는 점의 번호 찾기",
      p("주어진 선분 ㄱㄴ과 나머지 한 점을 이어 둔각삼각형을 만들려고 합니다. 몇 번 점과 이어야 하나요?") + fig(104, 470, 252, 560, body, "점판 위에 선분 ㄱㄴ이 그어져 있고 ①부터 ⑤까지 번호가 붙은 다섯 개의 점이 있는 그림", 2.5),
      "①번",
      p("선분 ㄱㄴ의 점 ㄱ에서 바로 위로 올라간 점은 ②번 점이므로 ②번과 이으면 점 ㄱ에서 직각이 되어 직각삼각형입니다.") +
      p("③번, ④번, ⑤번 점은 선분 ㄱㄴ의 양 끝점에서 위로 올라간 자리 사이에 있어서 점 ㄱ, 점 ㄴ에서의 각이 모두 예각이고, 세 점을 이으면 한 각도 둔각이 되지 않아 예각삼각형입니다.") +
      p("①번 점은 점 ㄱ의 왼쪽 위에 있으므로 점 ㄱ에서의 각이 90°보다 큽니다. 따라서 ①번 점과 이어야 둔각삼각형이 됩니다."));
  }
  {
    const Ap = [180.3, 653.6], BL = [107.1, 706.4], BR = [254.3, 706.4], Lp = onY(Ap, BL, 680.3), Rp = onY(Ap, BR, 680.3), Bm = [180.3, 706.4], Mm = [180.3, 680.3];
    const lx = Lp[0], rx = Rp[0];
    const segs = [sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(Ap, Bm), sg(Lp, Rp), [lx, 680.3, lx, 706.4], [rx, 680.3, rx, 706.4], sg(Lp, Bm), sg(Rp, Bm)];
    const mk = RM(Mm, 90, 0, 5) + RM(Lp, 0, 270, 5) + RM(Rp, 180, 270, 5) + RM([lx, 706.4], 90, 0, 5) + RM([rx, 706.4], 90, 0, 5) + RM(Bm, 90, 0, 5);
    kindCounting(110, 44, "지붕 모양 도형에서 직각삼각형의 개수 구하기", "다음 그림에서 찾을 수 있는 크고 작은 직각삼각형은 모두 몇 개인가요?", cf(segs, "지붕 모양의 이등변삼각형 안에 가로선, 세로선 세 개와 두 개의 비스듬한 선이 있고 직각 표시가 있는 그림", { post: mk, pad: 2 }), ["rt"], 0.6, k => `${k.rt.length}개`);
  }
  {
    const G = [414.9, 129.7], N = [378.7, 205.4], Dd = [447.3, 206.9], Rr = [449, 135.4];
    Dd[1] = 206.6; Rr[0] = 447.9; Dd[0] = 447.9;
    const body = S([sg(G, N), sg(G, Dd), sg(N, Dd), sg(N, Rr), sg(Rr, Dd)], 1.1) + AM(G, N, Dd, "50°", { r: 9, labelAt: [398, 137], leader: true }) + AM(N, G, Rr, "", { r: 14 }) + RM(Dd, N, Rr, 5) +
      V(G, 1, -7, "ㄱ") + V(N, -6, 7, "ㄴ") + V(Dd, 2, 8, "ㄷ") + V(Rr, 2, -7, "ㄹ");
    add(110, 45, "이등변삼각형 두 개가 겹친 도형에서 각 ㄱㄴㄹ의 크기 구하기",
      p("삼각형 ㄱㄴㄷ과 삼각형 ㄹㄴㄷ은 각각 이등변삼각형입니다. 각 ㄱㄴㄹ의 크기를 구하세요.") + fig(366, 118, 460, 222, body, "삼각형 ㄱㄴㄷ과 삼각형 ㄹㄴㄷ이 겹친 도형에서 각 ㄱ이 50°이고 각 ㄷ이 직각", 2.5),
      "20°",
      p("풀이 기준: 삼각형 ㄱㄴㄷ은 변 ㄱㄴ과 변 ㄱㄷ의 길이가 같은 이등변삼각형이고, 삼각형 ㄹㄴㄷ은 각 ㄴㄷㄹ이 직각인 이등변삼각형입니다.") +
      p("삼각형 ㄱㄴㄷ에서 각 ㄱㄴㄷ = (180° − 50°) ÷ 2 = 65°입니다.") +
      p("삼각형 ㄹㄴㄷ에서 각 ㄴㄷㄹ = 90°이므로 각 ㄹㄴㄷ = (180° − 90°) ÷ 2 = 45°입니다.") +
      p("따라서 각 ㄱㄴㄹ = 65° − 45° = 20°입니다."));
  }
  {
    const G = [354.2, 332], N = [348.3, 364], Dd = [443, 364], Rr = [484.2, 364], M = [484, 322.5];
    const tick = (a, b, nt) => mark(a, b, nt);
    const body = S([sg(G, N), sg(G, Dd), sg(N, Rr), sg(Dd, M), sg(M, Rr)], 1.1) + tick(G, Dd, 1) + tick(N, Dd, 1) + tick(M, Rr, 2) + tick(Dd, Rr, 2) +
      AM(G, N, Dd, "80°", { r: 14 }) + AM(Dd, G, M, "㉠", { r: 12, labelAt: [441.7, 349], circled: true }) + RM(Rr, Dd, M, 5) +
      V(G, -3, -8, "ㄱ") + V(N, -2, 8, "ㄴ") + V(Dd, 0, 8, "ㄷ") + V(Rr, 3, 8, "ㄹ") + V(M, 2, -7, "ㅁ");
    add(110, 46, "이등변삼각형 두 개가 있는 도형에서 각 ㉠의 크기 구하기",
      p("삼각형 ㄱㄴㄷ과 삼각형 ㄷㄹㅁ은 이등변삼각형입니다. 변 ㄴㄷ과 변 ㄷㄹ이 같은 직선 위에 있을 때, 각 ㉠의 크기를 구하세요.") + fig(338, 312, 494, 374, body, "변 ㄴㄷ과 변 ㄷㄹ이 한 직선 위에 있고 삼각형 ㄱㄴㄷ은 변 ㄱㄷ과 변 ㄴㄷ이 같고 각 ㄱ이 80°, 삼각형 ㄷㄹㅁ은 변 ㄷㄹ과 변 ㅁㄹ이 같으며 각 ㄹ이 직각인 그림", 2.6),
      "115°",
      p("풀이 기준: 표시된 같은 길이를 따라 삼각형 ㄱㄴㄷ은 변 ㄱㄷ과 변 ㄴㄷ이 같고, 삼각형 ㄷㄹㅁ은 변 ㄷㄹ과 변 ㅁㄹ이 같으며 각 ㄷㄹㅁ은 직각입니다.") +
      p("삼각형 ㄱㄴㄷ에서 각 ㄴㄱㄷ = 각 ㄱㄴㄷ = 80°이므로 각 ㄱㄷㄴ = 180° − 80° − 80° = 20°입니다.") +
      p("삼각형 ㄷㄹㅁ에서 각 ㅁㄷㄹ = (180° − 90°) ÷ 2 = 45°입니다.") +
      p("직선 ㄴㄹ 위에서 각 ㉠ = 180° − 20° − 45° = 115°입니다."));
  }
  {
    const G = [378.1, 481.4], Rr = [474.9, 489.7], N = [424.4, 514.6], Dd = [384.9, 554.3];
    const dN = (a, b) => (Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180 / Math.PI + 360) % 360;
    const reflex = K.angleMark({ v: N, from: dN(N, Dd), to: dN(N, G), label: "280°", font: 8.5, r: 9, labelAt: [440, 503], leader: false });
    const body = S([sg(G, Rr), sg(G, N), sg(N, Dd), sg(Rr, Dd)], 1) + AM(G, Rr, N, "30°", { r: 12 }) + reflex + AM(Dd, N, Rr, "", { r: 14 }) +
      V(G, -8, -3, "ㄱ") + V(Rr, 6, -2, "ㄹ") + V(N, -8, 2, "ㄴ") + V(Dd, -6, 7, "ㄷ");
    add(110, 47, "둔각이등변삼각형 두 개로 나뉘는 도형에서 각 ㄴㄷㄹ의 크기 구하기",
      p("다음 도형은 둔각삼각형이면서 이등변삼각형인 두 개의 삼각형으로 나눌 수 있습니다. 각 ㄴㄷㄹ의 크기를 구하세요.") + fig(366, 478, 482, 565, body, "꼭짓점 ㄱ의 각이 30°이고 꼭짓점 ㄴ에서 바깥쪽으로 280°를 이루는 네 꼭짓점 ㄱ, ㄴ, ㄷ, ㄹ의 도형", 2.4),
      "10°",
      p("풀이 기준: 선분 ㄴㄹ을 그어 삼각형 ㄱㄴㄹ과 삼각형 ㄴㄷㄹ의 둔각이등변삼각형 두 개로 나눕니다.") +
      p("삼각형 ㄱㄴㄹ에서 각 ㄴㄱㄹ = 30°이고 변 ㄴㄱ과 변 ㄴㄹ의 길이가 같으므로 각 ㄴㄹㄱ = 30°, 각 ㄱㄴㄹ = 180° − 30° − 30° = 120°입니다.") +
      p("점 ㄴ 둘레의 각 280°에서 각 ㄹㄴㄷ = 280° − 120° = 160°입니다.") +
      p("삼각형 ㄴㄷㄹ은 변 ㄴㄷ과 변 ㄴㄹ의 길이가 같은 이등변삼각형이므로 각 ㄴㄷㄹ = (180° − 160°) ÷ 2 = 10°입니다."));
  }
  {
    const Hk = [425.8, 657.2], Le = [387, 682.5], Re = [468.7, 671.8];
    const pan = (cx, ty, ry) => `<path d="M${cx} ${ty}L${cx - 12} ${ty + 14.5}M${cx} ${ty}L${cx + 12} ${ty + 14.5}" stroke-width="1"/><ellipse cx="${cx}" cy="${ty + 14.5}" rx="12" ry="3.4" fill="#ececec" stroke-width="1"/><path d="M${cx - 7} ${ty + 12}l3 -5h9l2 5z" fill="#777" stroke="none"/>`;
    const body = `<rect x="370" y="653.6" width="109" height="3.2" fill="#9a9a9a" stroke="none"/><line x1="370" y1="653.4" x2="479" y2="653.4" stroke-width="0.9"/>` +
      S([sg(Hk, Le), sg(Hk, Re), sg(Le, Re), [387, 682.5, 387, 711], [468.7, 671.8, 469.2, 700.2]], 1.1) + pan(387, 711) + pan(469.2, 700.2) + `<circle cx="${Hk[0]}" cy="${Hk[1]}" r="1.6" fill="#fff"/>` +
      AM(Hk, 180, Le, "32°", { r: 11, labelAt: [408, 662.5], leader: false }) + AM(Hk, 0, Re, "18°", { r: 11, labelAt: [448, 661], leader: false }) + AM(Le, Hk, Re, "㉠", { r: 11, labelAt: [406, 677], circled: true });
    add(110, 48, "이등변삼각형 모양 옷걸이로 만든 저울에서 ㉠의 크기 구하기",
      p("보라가 과학시간에 이등변삼각형 모양의 옷걸이를 이용하여 만든 저울입니다. ㉠은 몇 도인지 구하세요.") + fig(366, 651, 486, 733, body, "천장에 걸린 이등변삼각형 모양 옷걸이의 양쪽 끝에 접시가 달린 저울. 천장과 옷걸이 왼쪽 변이 이루는 각 32°, 오른쪽 변이 이루는 각 18°, 옷걸이 왼쪽 아래 각이 ㉠", 2.4),
      "25°",
      p("풀이 기준: 옷걸이의 위쪽 꼭짓점을 이루는 두 변의 길이가 같은 이등변삼각형입니다.") +
      p("천장은 일직선이므로 옷걸이의 위쪽 꼭짓점의 각 = 180° − 32° − 18° = 130°입니다.") +
      p("나머지 두 각의 크기는 같으므로 ㉠ = (180° − 130°) ÷ 2 = 25°입니다."));
  }

  // =====================================================================
  // PDF 111쪽 (인쇄 122쪽) 확인학습 49~56 — 이등변삼각형
  // =====================================================================
  {
    const G = [199.7, 129.3], N = [103.9, 199.6], Rr = [178.9, 199.6], Dd = [220, 199.6];
    const body = S([sg(G, N), sg(N, Dd), sg(G, Rr), sg(G, Dd)], 1.1) + mark(N, Rr, 2) + mark(G, Rr, 2) + mark(G, Dd, 2) +
      AM(G, Rr, Dd, "32°", { r: 14 }) + AM(N, Dd, G, "?", { r: 12 }) + V(G, -4, -8, "ㄱ") + V(N, -4, 8, "ㄴ") + V(Rr, 0, 8, "ㄹ") + V(Dd, 4, 8, "ㄷ");
    add(111, 49, "이등변삼각형에서 한 각의 크기를 이용해 각 ㄱㄴㄷ의 크기 구하기",
      p("다음 그림의 삼각형 ㄱㄴㄷ에서 변 ㄱㄷ, 변 ㄱㄹ, 변 ㄴㄹ의 길이는 같고 각 ㄷㄱㄹ의 크기는 32°입니다. 이때, 각 ㄱㄴㄷ의 크기는 몇 도인가요?") + fig(92, 118, 232, 214, body, "삼각형 ㄱㄴㄷ의 변 ㄴㄷ 위에 점 ㄹ이 있고 변 ㄱㄷ, 변 ㄱㄹ, 변 ㄴㄹ의 길이가 같으며 각 ㄷㄱㄹ이 32°인 그림", 2.6),
      "37°",
      p("삼각형 ㄱㄹㄷ은 변 ㄱㄹ과 변 ㄱㄷ의 길이가 같은 이등변삼각형이므로 각 ㄱㄹㄷ = (180° − 32°) ÷ 2 = 74°입니다.") +
      p("각 ㄱㄹㄴ = 180° − 74° = 106°입니다.") +
      p("삼각형 ㄱㄴㄹ은 변 ㄹㄴ과 변 ㄹㄱ의 길이가 같은 이등변삼각형이므로 각 ㄱㄴㄹ = (180° − 106°) ÷ 2 = 37°입니다. 따라서 각 ㄱㄴㄷ은 37°입니다."));
  }
  {
    const cx = 153.4, cy = 379.6, r = 41.5, pts = [90, 18, -54, -126, 162].map(a => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)]);
    const body = `<circle cx="${cx}" cy="${cy}" r="${r}" stroke-width="1.2"/>` + dots(pts, 1.7);
    add(111, 50, "원 위의 다섯 점으로 만들 수 있는 이등변삼각형의 개수 구하기",
      p("원 위에 다음과 같이 같은 간격으로 5개의 점이 찍혀 있습니다. 세 점을 이어 삼각형을 만들 때, 이등변삼각형은 모두 몇 개 만들 수 있나요? (단, 다른 점을 연결해서 만든 삼각형은 다른 삼각형으로 생각합니다.)") + fig(108, 335, 200, 424, body, "원 위에 같은 간격으로 찍힌 다섯 개의 점", 2.4),
      "10개",
      p("5개의 점 중에서 세 점을 고르는 방법은 모두 5 × 4 × 3 ÷ 6 = 10(가지)이므로 삼각형은 10개 만들 수 있습니다.") +
      p("이웃한 세 점을 고르면 두 변이 같은 간격의 두 점을 잇는 변이므로 길이가 같습니다. 이런 삼각형은 5개입니다.") +
      p("이웃한 두 점과 그 맞은편 점을 고르면, 맞은편 점에서 이웃한 두 점까지의 두 변의 길이가 같습니다. 이런 삼각형도 5개입니다.") +
      p("따라서 만든 삼각형은 모두 이등변삼각형이므로 5 + 5 = 10(개)입니다."));
  }
  {
    const G = [164.9, 493.6], Rr = [210.1, 506], N = [91.1, 549.7], Dd = [195.1, 549.7];
    const body = S([sg(G, N), sg(N, Dd), sg(G, Dd), sg(G, Rr), sg(Rr, Dd)], 1.1) + mark(G, Rr, 2) + mark(Rr, Dd, 2) +
      AM(G, N, Rr, "126°", { r: 12 }) + AM(Rr, G, Dd, "88°", { r: 12 }) + AM(N, Dd, G, "38°", { r: 15 }) + AM(Dd, N, G, "", { r: 12 }) +
      V(G, 0, -8, "ㄱ") + V(N, -7, 5, "ㄴ") + V(Dd, 2, 9, "ㄷ") + V(Rr, 8, -2, "ㄹ");
    add(111, 51, "이등변삼각형이 포함된 사각형에서 각 ㄴㄷㄱ의 크기 구하기",
      p("다음 그림에서 삼각형 ㄱㄷㄹ은 이등변삼각형입니다. 각 ㄴㄷㄱ의 크기를 구하세요.") + fig(80, 484, 226, 566, body, "사각형 ㄱㄴㄷㄹ에 대각선 ㄱㄷ을 그은 그림. 각 ㄴㄱㄹ이 126°, 각 ㄱㄹㄷ이 88°, 각 ㄱㄴㄷ이 38°이고 변 ㄱㄹ과 변 ㄹㄷ의 길이가 같음", 2.6),
      "62°",
      p("삼각형 ㄱㄷㄹ은 변 ㄱㄹ과 변 ㄹㄷ의 길이가 같은 이등변삼각형이므로 각 ㄹㄱㄷ = (180° − 88°) ÷ 2 = 46°입니다.") +
      p("각 ㄴㄱㄷ = 126° − 46° = 80°입니다.") +
      p("삼각형 ㄱㄴㄷ에서 각 ㄴㄷㄱ = 180° − 38° − 80° = 62°입니다."));
  }
  {
    const base = 707.4, tris = [[72.6, 60.7, 10], [117.9, 56.1, 20], [170.5, 45.7, 40], [234.1, 28.7, 80]];
    let body = "";
    tris.forEach(([ax, h, deg], i) => {
      const half = h * Math.tan(deg / 2 * Math.PI / 180), A = [ax, base - h], BL = [ax - half, base], BR = [ax + half, base];
      body += S([sg(A, BL), sg(A, BR), sg(BL, BR)], 1.2) + mark(A, BL, 1) + mark(A, BR, 1) + AM(BL, BR, A, "", { r: 6 });
      body += AM(A, BL, BR, `${deg}°`, deg <= 20 ? { r: 7, labelAt: [ax + 12, base - h + 8], leader: true } : { r: 12 });
    });
    add(111, 52, "이등변삼각형 네 개의 표시된 밑각의 크기의 합 구하기",
      p("다음과 같은 이등변삼각형 4개가 있을 때, 표시된 부분의 각도를 모두 합하면 몇 도인가요?") + fig(60, 644, 270, 712, body, "꼭지각이 각각 10°, 20°, 40°, 80°인 이등변삼각형 네 개와 각 삼각형의 왼쪽 밑각에 호 표시", 2.4),
      "285°",
      p("표시된 부분은 각 이등변삼각형의 한 밑각입니다. 이등변삼각형의 두 밑각의 크기는 같습니다.") +
      p("꼭지각이 10°인 삼각형의 밑각 = (180° − 10°) ÷ 2 = 85°, 20°인 삼각형의 밑각 = (180° − 20°) ÷ 2 = 80°, 40°인 삼각형의 밑각 = (180° − 40°) ÷ 2 = 70°, 80°인 삼각형의 밑각 = (180° − 80°) ÷ 2 = 50°입니다.") +
      p("따라서 표시된 각도의 합은 85° + 80° + 70° + 50° = 285°입니다."));
  }
  {
    const G = [359.9, 156.7], Rr = [403.7, 145.4], M = [442.4, 145.6], N = [419.9, 221.7], Su = [460.6, 218.6];
    const Dd = isect(G, [409.1, 172.9], Rr, N), B = onY(M, N, 178.1);
    const body = S([sg(G, N), sg(G, Dd), sg(Rr, N), sg(Rr, M), sg(M, N), sg(B, Su), sg(N, Su)], 1.1) +
      AM(M, Rr, N, "75°", { r: 11 }) + AM(Dd, G, N, "120°", { r: 8, labelAt: [388, 200], leader: true }) + AM(B, N, Su, "50°", { r: 8, labelAt: [454, 191], leader: false }) +
      AM(N, G, Rr, "", { r: 9 }) + AM(N, M, Su, "", { r: 12 }) +
      V(G, -7, -3, "ㄱ") + V(Rr, -6, -6, "ㄹ") + V(M, 8, -3, "ㅁ") + V(N, 0, 9, "ㄴ") + V(Su, 8, 5, "ㅅ") + V(Dd, -9, -5, "ㄷ") + V(B, 8, -2, "ㅂ");
    add(111, 53, "이등변삼각형 세 개가 겹친 도형에서 각 ㄱㄴㅅ의 크기 구하기",
      p("삼각형 ㄱㄴㄷ, 삼각형 ㄹㄴㅁ, 삼각형 ㅂㄴㅅ은 이등변삼각형입니다. 각 ㄱㄴㅅ의 크기를 구하세요. (단, 선분 ㅂㄴ은 선분 ㅂㅅ과 길이가 같습니다.)") + fig(348, 138, 472, 228, body, "세 개의 이등변삼각형 ㄱㄴㄷ, ㄹㄴㅁ, ㅂㄴㅅ이 꼭짓점 ㄴ에서 겹친 도형. 각 ㄱㄷㄴ이 120°, 각 ㄹㅁㄴ이 75°, 각 ㄴㅂㅅ이 50°", 2.4),
      "125°",
      p("풀이 기준: 삼각형 ㄱㄴㄷ은 변 ㄷㄱ과 변 ㄷㄴ이 같고, 삼각형 ㄹㄴㅁ은 변 ㄴㄹ과 변 ㄴㅁ이 같으며, 삼각형 ㅂㄴㅅ은 변 ㅂㄴ과 변 ㅂㅅ이 같습니다.") +
      p("삼각형 ㄱㄴㄷ에서 각 ㄷㄴㄱ = (180° − 120°) ÷ 2 = 30°입니다.") +
      p("삼각형 ㄹㄴㅁ에서 각 ㄹㄴㅁ = 180° − 75° × 2 = 30°입니다.") +
      p("삼각형 ㅂㄴㅅ에서 각 ㅂㄴㅅ = (180° − 50°) ÷ 2 = 65°입니다.") +
      p("따라서 각 ㄱㄴㅅ = 30° + 30° + 65° = 125°입니다."));
  }
  {
    const Ap = [410.4, 303.4], BL = [356.3, 376.3], BR = [460.9, 378.7], A = [387.7, 334.9], B = [424.1, 324];
    const refl = (pt, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = ((pt[0] - a[0]) * dx + (pt[1] - a[1]) * dy) / (dx * dx + dy * dy), fx = a[0] + t * dx, fy = a[1] + t * dy; return [2 * fx - pt[0], 2 * fy - pt[1]]; };
    const Aa = onY(Ap, BL, 334.9), Bb = onY(Ap, BR, 324), Cc = refl(Ap, Aa, Bb);
    const body = shade([Aa, Bb, Cc], "#cfcfcf") + S([sg(BL, Aa), sg(Bb, BR), sg(BL, BR), sg(Aa, Bb), sg(Aa, Cc), sg(Bb, Cc)], 1.1) + DS([sg(Aa, Ap), sg(Bb, Ap)]) +
      AM(Aa, BL, Cc, "100°", { r: 10, labelAt: [392.5, 349.5], leader: false }) + AM(BL, BR, Ap, "55°", { r: 13 }) + AM(Bb, BR, Cc, "㉠", { r: 9, labelAt: [429, 344.5], circled: true });
    add(111, 54, "이등변삼각형 모양 종이를 접었을 때 각 ㉠의 크기 구하기",
      p("이등변삼각형 모양의 종이에서 길이가 같은 두 변 위에 각각 한 점을 잡아 다음 그림과 같이 접었습니다. ㉠의 크기를 구하세요.") + fig(352, 300, 466, 384, body, "이등변삼각형의 위쪽 꼭짓점 부분을 접어 회색 삼각형이 생긴 그림. 왼쪽 밑각 55°, 접힌 부분의 왼쪽 각 100°, 오른쪽 각이 ㉠", 2.4),
      "40°",
      p("풀이 기준: 길이가 같은 두 변 위에 잡은 점을 이은 선을 접는 선으로 보고, 접힌 삼각형은 접기 전 삼각형과 모양과 크기가 같습니다.") +
      p("이등변삼각형의 한 밑각이 55°이므로 꼭지각은 180° − 55° × 2 = 70°입니다.") +
      p("왼쪽 변 위의 점에서 일직선의 각 180° = 100° + (접힌 각) × 2이므로 접힌 각 = (180° − 100°) ÷ 2 = 40°입니다.") +
      p("접기 전 삼각형에서 접는 선과 오른쪽 변이 이루는 각 = 180° − 70° − 40° = 70°입니다.") +
      p("오른쪽 변 위의 점에서 일직선의 각 180° = ㉠ + 70° + 70°이므로 ㉠ = 40°입니다."));
  }
  {
    const wire = (pts, close) => `<path d="M${pts.map(q => `${q[0]} ${q[1]}`).join("L")}${close ? "Z" : ""}" stroke="#222" stroke-width="3" stroke-linejoin="round"/><path d="M${pts.map(q => `${q[0]} ${q[1]}`).join("L")}${close ? "Z" : ""}" stroke="#fff" stroke-width="1.1" stroke-linejoin="round"/>`;
    const dash = ' stroke-dasharray="2.2 2"';
    const body = wire([[368, 500], [349.3, 565], [385.5, 565]], true) + wire([[450, 513.8], [450.5, 566.2], [503, 566.3]], true) +
      `<path d="M368.8 500.3C383 503 392 520 390 540S388 560 385.5 565" stroke-width="0.9"${dash}/><path d="M349.3 565Q367.3 580 385.5 565" stroke-width="0.9"${dash}/><path d="M450 513.8C432 530 432 550 450.5 566" stroke-width="0.9"${dash}/><path d="M450 513.8C475 518 497 535 503 566" stroke-width="0.9"${dash}/>` +
      T(401, 531, "5cm", 11) + T(434, 539, "4cm", 11) + `<circle cx="367.3" cy="573.5" r="5" fill="#fff" stroke="none"/>` + T(367.3, 573.5, "㉠", 10) + `<circle cx="486" cy="532.8" r="5" fill="#fff" stroke="none"/>` + T(486, 532.8, "㉡", 10);
    add(111, 55, "철사로 이등변삼각형 두 개를 만들 때 두 변의 길이의 합 구하기",
      p("길이가 26cm인 철사를 겹치지 않게 모두 사용하여 다음과 같은 이등변삼각형 2개를 만들었습니다. ㉠과 ㉡의 길이의 합은 몇 cm인가요?") + fig(340, 497, 510, 586, body, "철사로 만든 두 이등변삼각형. 왼쪽은 5cm인 두 변과 밑변 ㉠, 오른쪽은 직각을 낀 4cm인 두 변과 빗변 ㉡", 2.4),
      "8cm",
      p("풀이 기준: 왼쪽 삼각형은 5cm로 표시된 변과 길이가 같은 변이 하나 더 있고, 오른쪽 삼각형은 직각을 낀 두 변의 길이가 모두 4cm입니다.") +
      p("왼쪽 삼각형의 세 변의 길이의 합은 5 + 5 + ㉠이고, 오른쪽 삼각형의 세 변의 길이의 합은 4 + 4 + ㉡입니다.") +
      p("철사를 모두 사용했으므로 5 + 5 + ㉠ + 4 + 4 + ㉡ = 26에서 18 + ㉠ + ㉡ = 26입니다.") +
      p("따라서 ㉠ + ㉡ = 26 − 18 = 8(cm)입니다."));
  }
  {
    const G = [415.1, 697.1], N = [383.4, 761.8], Dd = [442.6, 761.8], Rr = [414, 741.4];
    const body = shade([G, Dd, Rr, N], "#cfcfcf") + S([sg(G, N), sg(G, Dd), sg(N, Rr), sg(Rr, Dd), sg(N, Dd)], 1.1) +
      `<path d="M386 765Q413 775 440 765" stroke-width="0.9" stroke-dasharray="2.2 2"/>` + T(412.5, 769.5, "10cm", 11) + V(G, 2, -7, "ㄱ") + V(N, -5, 5, "ㄴ") + V(Dd, 6, 3, "ㄷ") + V(Rr, 0, 7, "ㄹ");
    add(111, 56, "이등변삼각형 두 개로 이루어진 색칠한 도형의 둘레 구하기",
      p("삼각형 ㄱㄴㄷ과 삼각형 ㄹㄴㄷ은 각각 이등변삼각형입니다. 삼각형 ㄱㄴㄷ의 둘레가 36cm이고, 삼각형 ㄹㄴㄷ의 둘레가 22cm라면 색칠한 도형의 둘레는 몇 cm인가요?") + fig(372, 690, 452, 780, body, "밑변 ㄴㄷ이 10cm인 이등변삼각형 ㄱㄴㄷ 안에 이등변삼각형 ㄹㄴㄷ이 들어 있고 그 사이를 색칠한 화살촉 모양 도형", 2.4),
      "38cm",
      p("풀이 기준: 두 삼각형 모두 변 ㄴㄷ을 밑변으로 하는 이등변삼각형입니다.") +
      p("삼각형 ㄱㄴㄷ에서 변 ㄱㄴ = 변 ㄱㄷ = (36 − 10) ÷ 2 = 13(cm)입니다.") +
      p("삼각형 ㄹㄴㄷ에서 변 ㄹㄴ = 변 ㄹㄷ = (22 − 10) ÷ 2 = 6(cm)입니다.") +
      p("색칠한 도형의 둘레는 변 ㄱㄴ, 변 ㄱㄷ, 변 ㄹㄴ, 변 ㄹㄷ의 길이의 합이므로 13 + 13 + 6 + 6 = 38(cm)입니다."));
  }

  // =====================================================================
  // PDF 112쪽 (인쇄 123쪽) 확인학습 57~64 — 이등변삼각형 활용, 정삼각형
  // =====================================================================
  const DA = d => `<path d="${d}" fill="none" stroke-width="0.9" stroke-dasharray="2.2 2"/>`;
  {
    const P0 = [118.3, 95], Rr = [245.8, 143.8], L = x => onX(P0, Rr, x);
    const G = L(133.3), Dd = L(201.3), N = [155, 143.5];
    const body = S([sg(P0, Rr), sg([111.7, 143.5], [Rr[0], 143.5]), sg(G, N), sg(N, Dd)], 1.1) +
      DA("M133.3 101.2Q119 124 146 142") + DA("M163 145.5Q192 147.5 199.7 130") +
      AM(Dd, G, N, "40°", { r: 6, labelAt: [184, 126.5], leader: false, font: 7.5 }) + AM(Rr, Dd, N, "20°", { r: 14, labelAt: [224, 138.8], leader: false, font: 7 }) +
      AM(N, G, [100, 143.5], "㉠", { r: 8, labelAt: [141, 153], circled: true, leader: true }) +
      T(113, 122.5, "2cm", 8.5) + T(182, 153, "2cm", 8) + V(G, -6, -3, "ㄱ") + V(N, 4, 8, "ㄴ") + V(Dd, 6, -5, "ㄷ") + V(Rr, 7, 2, "ㄹ");
    add(112, 57, "이등변삼각형의 성질로 각 ㉠의 크기 구하기",
      p("다음 그림에서 ㉠의 각도를 구하세요.") + fig(100, 90, 258, 160, body, "점 ㄱ, ㄷ, ㄹ이 한 직선 위에 있고 점 ㄴ과 ㄹ이 다른 직선 위에 있는 그림. 변 ㄱㄴ과 변 ㄴㄷ은 각각 2cm, 각 ㄱㄷㄴ은 40°, 각 ㄷㄹㄴ은 20°", 2.5),
      "60°",
      p("풀이 기준: ㉠은 점 ㄴ에서 선분 ㄴㄱ과 왼쪽으로 뻗은 직선이 이루는 각입니다.") +
      p("삼각형 ㄱㄴㄷ은 변 ㄴㄱ과 변 ㄴㄷ의 길이가 같은 이등변삼각형이므로 각 ㄴㄱㄷ = 각 ㄴㄷㄱ = 40°이고, 각 ㄱㄴㄷ = 180° − 40° × 2 = 100°입니다.") +
      p("각 ㄴㄷㄹ = 180° − 40° = 140°이므로 삼각형 ㄴㄷㄹ에서 각 ㄷㄴㄹ = 180° − 140° − 20° = 20°입니다.") +
      p("일직선의 각은 180°이므로 ㉠ = 180° − 100° − 20° = 60°입니다."));
  }
  {
    const Lo = [250.8, 350.8], Up = [245.8, 284.2], O = [118.7, 329.2];
    const Rr = onX(O, Up, 225.3), N = onX(O, Up, 168.8), Mm = onX(O, Lo, 225.3), Dd = onX(O, Lo, 212);
    const body = S([sg(O, Up), sg(O, Lo), sg(N, Dd), sg(Dd, Rr), sg(Rr, Mm)], 1.1) +
      AM(O, Up, Lo, "28°", { r: 13 }) + AM(Mm, Rr, Lo, "㉠", { r: 8, labelAt: [235, 338.5], circled: true, leader: false }) +
      V(O, -6, 1, "ㄱ") + V(N, -2, -4, "ㄴ") + V(Rr, 2, -6, "ㄹ") + V(Dd, 0, 8, "ㄷ") + V(Mm, 0, 8, "ㅁ");
    add(112, 58, "길이가 같은 선분 네 개로 만들어진 이등변삼각형에서 각 ㉠의 크기 구하기",
      p("다음 그림에서 선분 ㄱㄴ, 선분 ㄴㄷ, 선분 ㄷㄹ, 선분 ㄹㅁ의 길이는 모두 같습니다. ㉠은 몇 도인지 구하세요.") + fig(108, 280, 256, 358, body, "점 ㄱ에서 뻗은 두 직선 위에 점 ㄴ, ㄹ과 점 ㄷ, ㅁ이 있고 선분 ㄴㄷ, ㄷㄹ, ㄹㅁ이 그어진 그림. 각 ㄴㄱㅁ은 28°", 2.5),
      "96°",
      p("풀이 기준: 점 ㄱ, ㄴ, ㄹ은 한 직선 위에 있고 점 ㄱ, ㄷ, ㅁ도 한 직선 위에 있으며, ㉠은 점 ㅁ에서 선분 ㅁㄹ과 직선 ㄱㅁ의 오른쪽 부분이 이루는 각입니다.") +
      p("삼각형 ㄴㄱㄷ은 변 ㄴㄱ과 변 ㄴㄷ이 같은 이등변삼각형이므로 각 ㄴㄷㄱ = 28°이고, 각 ㄷㄴㄹ = 28° + 28° = 56°입니다.") +
      p("삼각형 ㄷㄴㄹ은 변 ㄷㄴ과 변 ㄷㄹ이 같은 이등변삼각형이므로 각 ㄷㄹㄴ = 56°이고, 각 ㄴㄷㄹ = 180° − 56° × 2 = 68°입니다.") +
      p("각 ㄹㄷㅁ = 180° − 28° − 68° = 84°이고, 삼각형 ㄷㄹㅁ은 변 ㄹㄷ과 변 ㄹㅁ이 같은 이등변삼각형이므로 각 ㄹㅁㄷ = 84°입니다.") +
      p("따라서 ㉠ = 180° − 84° = 96°입니다."));
  }
  {
    const B = [[144.2, 547], [163.3, 546.3], [183, 546], [202.5, 545.7], [221.7, 545.3]], A = [[153.3, 480], [173.3, 479.7], [192.8, 479.2], [212, 478.7]];
    const segs = [sg(B[0], A[0]), sg(B[4], A[3]), sg(B[0], B[4]), sg(A[0], A[3])];
    for (let i = 0; i < 4; i++) { segs.push(sg(A[i], B[i + 1])); if (i > 0) segs.push(sg(A[i], B[i])); }
    const body = S(segs, 1.1) + DA("M153.3 480Q126 515 144.5 546") + DA("M144.8 548Q146 554 149 555.5") + DA("M163 548Q161.5 554 159 555.5") +
      T(123.5, 513, "15", 8.5) + T(139.5, 513, "cm", 8.5) + T(153.3, 558.5, "4cm", 8.5) + dots([[235.5, 511.7], [239, 511.7], [242.5, 511.7]], 0.9);
    add(112, 59, "같은 이등변삼각형을 이어 붙인 도형의 둘레로 삼각형의 개수 구하기",
      p("다음 그림과 같이 모양과 크기가 같은 이등변삼각형을 여러 개 이어 붙여 사각형 모양을 만들었습니다. 만든 도형의 네 변의 길이의 합이 670cm라면 이등변삼각형 몇 개를 이어 붙인 것인가요?") + fig(112, 474, 250, 566, body, "높이 쪽 변이 15cm이고 밑변이 4cm인 이등변삼각형을 위아래로 번갈아 이어 붙인 사각형 모양 도형", 2.4),
      "160개",
      p("풀이 기준: 만든 도형의 두 옆 변은 각각 15cm이고, 위쪽 변과 아래쪽 변에는 이등변삼각형의 밑변 4cm가 한 개씩 놓입니다.") +
      p("두 옆 변의 길이의 합은 15 + 15 = 30(cm)이므로 위쪽 변과 아래쪽 변의 길이의 합은 670 − 30 = 640(cm)입니다.") +
      p("이등변삼각형 한 개마다 밑변 4cm가 위쪽 또는 아래쪽에 하나씩 놓이므로 이어 붙인 이등변삼각형은 640 ÷ 4 = 160(개)입니다."));
  }
  {
    const Gp = [148.7, 646.7], Rr = [148.7, 675], N = [148.7, 732.5], Dd = [206.2, 732.5], Mm = [148.7 + (732.5 - 646.7) * Math.tan(25 * Math.PI / 180), 732.5];
    const Bb = isect(Gp, Mm, Rr, Dd);
    const body = S([sg(Gp, N), sg(N, Dd), sg(Gp, Mm), sg(Rr, Dd)], 1.1) + RM(N, 90, 0, 5) +
      AM(Gp, N, Mm, "25°", { r: 11, labelAt: [171, 669], leader: true }) + AM(Bb, Rr, Mm, "", { r: 6.5 }) +
      V(Gp, -5, -3, "ㄱ") + V(Rr, -7, 0, "ㄹ") + V(N, -6, 6, "ㄴ") + V(Mm, 0, 8, "ㅁ") + V(Dd, 4, 7, "ㄷ") + V(Bb, 8, -2, "ㅂ");
    add(112, 60, "직각이등변삼각형이 포함된 도형에서 각 ㄹㅂㅁ의 크기 구하기",
      p("선분 ㄹㄴ과 선분 ㄴㄷ의 길이가 같을 때, 각 ㄹㅂㅁ의 크기를 구하세요.") + fig(136, 640, 222, 740, body, "각 ㄴ이 직각인 삼각형 ㄱㄴㅁ과 삼각형 ㄹㄴㄷ이 겹쳐진 그림. 각 ㄴㄱㅁ은 25°", 2.6),
      "160°",
      p("풀이 기준: 점 ㄴ에서 각 ㄱㄴㄷ은 직각이고, 점 ㄱ, ㅂ, ㅁ은 한 직선 위에, 점 ㄹ, ㅂ, ㄷ도 한 직선 위에 있습니다.") +
      p("삼각형 ㄹㄴㄷ은 변 ㄴㄹ과 변 ㄴㄷ의 길이가 같은 직각이등변삼각형이므로 각 ㄴㄷㄹ = (180° − 90°) ÷ 2 = 45°입니다.") +
      p("삼각형 ㄱㄴㅁ에서 각 ㄱㅁㄴ = 180° − 90° − 25° = 65°이므로 각 ㅂㅁㄷ = 180° − 65° = 115°입니다.") +
      p("삼각형 ㅂㅁㄷ에서 각 ㅁㅂㄷ = 180° − 115° − 45° = 20°입니다.") +
      p("점 ㄹ, ㅂ, ㄷ이 한 직선 위에 있으므로 각 ㄹㅂㅁ = 180° − 20° = 160°입니다."));
  }
  {
    const eq = (a, b, c) => [a, b, c];
    const gray = "#bdbdbd";
    const Gp = [375, 145], N = [348, 191.6], Dd = [402, 191.6];
    const body = shade([Gp, N, Dd], gray) + S([sg(Gp, N), sg(N, Dd), sg(Dd, Gp)], 1.1) +
      shade([[431.8, 192], [471.4, 171.4], [509.4, 192]], gray) + S([sg([431.8, 192], [471.4, 171.4]), sg([471.4, 171.4], [509.4, 192]), sg([431.8, 192], [509.4, 192])], 1.1) +
      DA("M377 147Q440 157 404 190.5") + T(402, 166, "10cm", 8.5) +
      DA("M474 170Q508 163 509.4 190") + T(494, 177.5, "8cm", 8.5) +
      V(Gp, 0, -5, "ㄱ") + V(N, -5, 3, "ㄴ") + V(Dd, 6, 3, "ㄷ") + V([431.8, 192], -5, 3, "ㅁ") + V([471.4, 171.4], 0, -5, "ㄹ") + V([509.4, 192], 6, 3, "ㅂ");
    add(112, 61, "정삼각형과 이등변삼각형의 둘레가 같을 때 변 ㅁㅂ의 길이 구하기",
      p("정삼각형 ㄱㄴㄷ과 이등변삼각형 ㄹㅁㅂ의 둘레의 길이가 서로 같을 때, 변 ㅁㅂ의 길이를 구하세요.") + fig(336, 138, 522, 200, body, "한 변이 10cm인 정삼각형 ㄱㄴㄷ과, 두 변 ㄹㅁ, ㄹㅂ 가운데 변 ㄹㅂ이 8cm인 이등변삼각형 ㄹㅁㅂ", 2.4),
      "14cm",
      p("풀이 기준: 8cm는 변 ㄹㅂ의 길이이고, 이등변삼각형 ㄹㅁㅂ에서 변 ㄹㅁ과 변 ㄹㅂ의 길이가 같습니다.") +
      p("정삼각형 ㄱㄴㄷ의 둘레는 10 × 3 = 30(cm)입니다.") +
      p("이등변삼각형 ㄹㅁㅂ의 둘레도 30cm이고 변 ㄹㅁ = 변 ㄹㅂ = 8cm이므로 변 ㅁㅂ = 30 − 8 − 8 = 14(cm)입니다."));
  }
  {
    const TL = [388, 294], TR = [494, 294], BL = [361, 339.4], BR = [467.4, 339.4], B1 = [414.2, 339.4], T1 = [440.7, 294];
    const body = shade([TL, TR, BR, BL], "#848484") + S([sg(TL, TR), sg(BL, BR), sg(BL, TL), sg(BR, TR), sg(TL, B1), sg(B1, T1), sg(T1, BR)], 1.1) +
      DA("M386 296Q335 300 361 337") + T(342, 314.4, "4cm", 8.5) + dots([[496.5, 319], [500, 319], [503.5, 319]], 0.9);
    add(112, 62, "정삼각형 20개를 이어 붙여 만든 사각형의 둘레 구하기",
      p("한 변이 4cm인 정삼각형 20개를 그림과 같이 빈틈없이 이어 붙였을 때 생기는 사각형의 둘레의 길이를 구하세요.") + fig(326, 286, 514, 346, body, "한 변이 4cm인 정삼각형을 위아래로 번갈아 빈틈없이 이어 붙여 만든 평행사변형 모양 도형", 2.4),
      "88cm",
      p("풀이 기준: 정삼각형 20개를 위쪽으로 향한 것과 아래쪽으로 향한 것이 번갈아 놓이도록 이어 붙이므로 각각 10개씩입니다.") +
      p("위쪽 변과 아래쪽 변에는 정삼각형의 한 변이 각각 10개씩 놓이므로 4 × 10 = 40(cm)씩입니다.") +
      p("양쪽 옆 변은 정삼각형의 한 변이 한 개씩이므로 4cm씩입니다.") +
      p("따라서 사각형의 둘레는 40 + 40 + 4 + 4 = 88(cm)입니다."));
  }
  {
    const q = (px, py) => [315 + px / 4, 425 + py / 4];
    const eqT = (cx, cy, R, a) => [0, 1, 2].map(i => q(cx + R * Math.cos((a + 120 * i) * Math.PI / 180), cy - R * Math.sin((a + 120 * i) * Math.PI / 180)));
    const tri = pts => S([sg(pts[0], pts[1]), sg(pts[1], pts[2]), sg(pts[2], pts[0])], 1.1);
    const tris = [
      [eqT(106, 176, 96, 90), eqT(119, 135, 96, 50)],
      [eqT(433.7, 160.7, 95, 78), eqT(476.3, 165.7, 95, 90)],
      [eqT(831, 139.3, 96, 90), eqT(773, 133, 95, 23)],
      [[q(96, 345), q(20, 478), q(170, 480)], [q(96, 345), q(258, 413), q(128, 516)]],
      [eqT(469.7, 431.7, 95, 90), eqT(469, 425.3, 95, 12)]
    ];
    const body = tris.map(([a, b]) => tri(a) + tri(b)).join("") +
      T(319, 430, "①", 9) + T(397.5, 430, "②", 9) + T(484, 430, "③", 9) + T(319, 500.5, "④", 9) + T(397.8, 501.5, "⑤", 9);
    add(112, 63, "똑같은 정삼각형 두 개를 겹쳐 그린 것이 아닌 것 찾기",
      p("다음 중 똑같은 정삼각형 두 개를 겹쳐 그린 것이 아닌 것은 어느 것인가요?") + fig(312, 424, 550, 566, body, "삼각형 두 개를 겹쳐 그린 그림 다섯 개 ①부터 ⑤", 2.2),
      "④",
      p("풀이 기준: 겹쳐 그린 두 삼각형의 변의 길이를 견주어 크기가 같은지 살핍니다.") +
      p("①, ②, ③, ⑤는 두 정삼각형의 한 변의 길이가 서로 같고, ④는 두 삼각형의 한 변의 길이가 서로 다릅니다.") +
      p("따라서 똑같은 정삼각형 두 개를 겹쳐 그린 것이 아닌 것은 ④입니다."));
  }
  {
    const N = [372.4, 707], Gp = [401, 658.6], Rr = [483.6, 658.6], Dd = [483.6, 707], F = [401, 707];
    const body = S([sg(N, Gp), sg(Gp, Rr), sg(Rr, Dd), sg(N, Dd)], 1.1) + DS([sg(Gp, F)]) + RM(F, 90, 180, 5) + RM(Dd, 90, 180, 5) + RM(Rr, 270, 180, 5) +
      AM(N, Dd, Gp, "60°", { r: 10, labelAt: [389.5, 703.5], leader: false }) +
      DA("M371.6 705Q358 684 399 658.6") + DA("M401.8 658Q440 634 483.5 657") + T(354, 681, "2cm", 8.5) + T(442, 652.5, "18cm", 8.5) +
      V(Gp, -3, -5, "ㄱ") + V(N, -4, 7, "ㄴ") + V(Rr, 6, -3, "ㄹ") + V(Dd, 6, 8, "ㄷ");
    add(112, 64, "직사각형과 직각삼각형으로 이루어진 사각형에서 변 ㄴㄷ의 길이 구하기",
      p("다음 사각형 ㄱㄴㄷㄹ에서 변 ㄴㄷ의 길이를 구하세요.") + fig(344, 640, 500, 716, body, "변 ㄱㄴ이 2cm, 변 ㄱㄹ이 18cm이고 각 ㄴ이 60°, 각 ㄷ과 각 ㄹ이 직각인 사각형 ㄱㄴㄷㄹ", 2.5),
      "19cm",
      p("풀이 기준: 점 ㄱ에서 변 ㄴㄷ에 수직으로 그은 선분(점선)의 아래 끝을 점 ㅁ이라 합니다.") +
      p("삼각형 ㄱㄴㅁ에서 각 ㄴ = 60°, 각 ㄱㅁㄴ = 90°이므로 각 ㄴㄱㅁ = 30°입니다.") +
      p("삼각형 ㄱㄴㅁ과 똑같은 삼각형을 선분 ㄱㅁ을 따라 뒤집어 붙이면 세 각이 모두 60°인 정삼각형이 되고, 그 한 변은 2cm입니다. 따라서 변 ㄴㅁ은 그 변의 반이므로 1cm입니다.") +
      p("사각형 ㅁㄷㄹㄱ은 직사각형이므로 변 ㅁㄷ = 변 ㄱㄹ = 18cm입니다.") +
      p("따라서 변 ㄴㄷ = 1 + 18 = 19(cm)입니다."));
  }

  // =====================================================================
  // PDF 113쪽 (인쇄 124쪽) 확인학습 65~72 — 정삼각형
  // =====================================================================
  link(113, 65, "직각삼각형을 뒤집어 정삼각형을 만들어 변 ㄱㄷ의 길이 구하기", "4-2s-u2-t43");
  {
    const eqP = (c, R, a) => [0, 1, 2].map(i => [c[0] + R * Math.cos((a + 120 * i) * Math.PI / 180), c[1] - R * Math.sin((a + 120 * i) * Math.PI / 180)]);
    const c0 = [241.6, 308.5], A = eqP(c0, 43.3, 90), B = eqP(c0, 43.3, 44);
    const X = isect(A[0], A[1], B[1], B[0]);
    const tri = t => S([sg(t[0], t[1]), sg(t[1], t[2]), sg(t[2], t[0])], 1.1);
    const body = tri(A) + tri(B) + AM(X, B[1], A[0], "135°", { r: 6.5, labelAt: [212, 281], leader: false });
    add(113, 66, "겹쳐 그린 두 정삼각형에서 각의 개수 구하기",
      p("정삼각형 2개를 겹쳐 그린 오른쪽 그림에서 크기가 45°인 각이 ㄱ개, 75°인 각이 ㄴ개, 105°인 각이 ㄷ개입니다. 이때, ㄱ × ㄴ + ㄷ의 값은 얼마인가요?") + fig(196, 258, 284, 356, body, "크기가 같은 정삼각형 두 개를 겹쳐 그린 별 모양 그림. 한 각이 135°", 2.6),
      "42",
      p("풀이 기준: 두 정삼각형의 변이 만나는 6개의 점에서 한 점마다 생기는 4개의 각을 모두 셉니다. 크기가 같은 두 정삼각형을 겹친 것이므로 꼭짓점 쪽 작은 삼각형 6개는 모두 같은 모양입니다.") +
      p("135°인 점에서는 135°, 45°, 135°, 45°의 각이 생기므로, 작은 삼각형의 꼭지각은 60°이고 한 밑각은 45°이며 다른 밑각은 180° − 60° − 45° = 75°입니다.") +
      p("밑각이 45°인 점이 3개, 75°인 점이 3개이고, 한 점에서 45°인 각이 2개씩이므로 ㄱ = 3 × 2 = 6, 75°인 각은 같은 방법으로 ㄴ = 6입니다.") +
      p("75°인 점에서는 75°, 105°, 75°, 105°의 각이 생기므로 105°인 각은 ㄷ = 3 × 2 = 6입니다.") +
      p("따라서 ㄱ × ㄴ + ㄷ = 6 × 6 + 6 = 42입니다."));
  }
  {
    const ap = [238.7, 440], sx = 25.67, sy = 21.4, P = (r, j) => [ap[0] + (j - r / 2) * sx, ap[1] + r * sy];
    const segs = [];
    for (let r = 0; r < 3; r++) for (let j = 0; j <= r; j++) { segs.push(sg(P(r, j), P(r + 1, j))); segs.push(sg(P(r, j), P(r + 1, j + 1))); }
    for (let r = 1; r <= 3; r++) for (let j = 0; j < r; j++) segs.push(sg(P(r, j), P(r, j + 1)));
    const body = shade([P(0, 0), P(3, 0), P(3, 3)], "#d6d6d6") + S(segs, 1.1) + DA("M238.3 440Q225 443 225 460") + T(218, 447, "6cm", 8);
    add(113, 67, "작은 정삼각형으로 만든 큰 정삼각형에서 모든 정삼각형의 둘레의 합 구하기",
      p("오른쪽 도형은 한 변의 길이가 6cm인 작은 정삼각형을 서로 겹치지 않게 이어 붙여서 만든 큰 정삼각형입니다. 이 도형에서 크고 작은 정삼각형을 모두 찾아 각각의 둘레의 길이를 모두 합하면 몇 cm가 되나요?") + fig(204, 434, 284, 510, body, "한 변이 6cm인 작은 정삼각형 9개를 이어 붙여 만든 큰 정삼각형", 2.6),
      "324cm",
      p("풀이 기준: 한 변이 6cm인 작은 정삼각형 9개로 이루어져 있으므로 큰 정삼각형의 한 변은 18cm입니다.") +
      p("한 변이 6cm인 정삼각형은 9개이고 둘레는 6 × 3 = 18(cm)이므로 18 × 9 = 162(cm)입니다.") +
      p("한 변이 12cm인 정삼각형은 3개이고 둘레는 12 × 3 = 36(cm)이므로 36 × 3 = 108(cm)입니다.") +
      p("한 변이 18cm인 정삼각형은 1개이고 둘레는 18 × 3 = 54(cm)입니다.") +
      p("따라서 모든 정삼각형의 둘레의 합은 162 + 108 + 54 = 324(cm)입니다."));
  }
  {
    const Ap = [160.8, 651], BL = [113.3, 729.7], BR = [207, 729.7], P1 = [135.5, 657.5], P2 = [216.2, 703.3], P3 = [134.2, 748.7];
    const X = isect(BL, Ap, P1, P2), Z = isect(P3, P2, BL, BR);
    const body = S([sg(Ap, BL), sg(Ap, BR), sg(BL, BR), sg(P1, P2), sg(P2, P3), sg(P3, P1)], 1.1) + RM(X, BL, P2, 5) +
      AM(Z, BL, P2, "㉠", { r: 7, labelAt: [165.5, 721], circled: true, leader: false });
    add(113, 68, "정삼각형 두 개를 한 각이 직각이 되도록 겹쳐 놓았을 때 ㉠의 크기 구하기",
      p("다음은 정삼각형 2개를 한 각이 직각이 되도록 겹쳐 놓은 것입니다. ㉠의 크기를 구하세요.") + fig(104, 644, 224, 756, body, "크기가 같은 정삼각형 두 개를 겹쳐 놓은 그림. 두 삼각형의 변이 한 곳에서 직각을 이루고, ㉠은 큰 삼각형의 밑변과 작은 삼각형의 한 변이 이루는 각", 2.4),
      "150°",
      p("풀이 기준: 직각으로 만나는 두 변은 위쪽 정삼각형의 왼쪽 변과 기울어진 정삼각형의 위쪽 변입니다. ㉠은 위쪽 정삼각형의 밑변과 기울어진 정삼각형의 오른쪽 아래로 향하는 변이 이루는 각 가운데 왼쪽 위의 각입니다.") +
      p("위쪽 정삼각형의 왼쪽 변과 밑변이 이루는 각은 60°이므로, 왼쪽 변을 아래로 연장하면 연장선과 밑변의 오른쪽 부분이 이루는 각은 180° − 60° = 120°입니다.") +
      p("기울어진 정삼각형에서 직각을 이루는 변과 ㉠을 만드는 변은 60°를 이루므로, ㉠을 만드는 변과 위쪽 정삼각형의 왼쪽 변이 이루는 각은 90° − 60° = 30°입니다.") +
      p("두 연장선과 밑변이 이루는 삼각형에서 나머지 한 각 = 180° − 120° − 30° = 30°입니다.") +
      p("㉠은 이 30°와 일직선을 이루므로 ㉠ = 180° − 30° = 150°입니다."));
  }
  {
    const c = [423, 157.3], R = 42.5, H = [0, 1, 2, 3, 4, 5].map(i => [c[0] + R * Math.cos(i * Math.PI / 3), c[1] - R * Math.sin(i * Math.PI / 3)]);
    const body = PG(H, 2.2, "none") + S([sg(H[0], H[3]), sg(H[1], H[4]), sg(H[2], H[5])], 1.1);
    add(113, 69, "정삼각형 6개로 만든 도형의 둘레 구하기",
      p("다음 도형은 세 변의 길이의 합이 45cm인 정삼각형 6개를 붙여서 만든 것입니다. 이 도형의 둘레는 몇 cm인가요?") + fig(376, 108, 470, 208, body, "정삼각형 6개를 붙여 만든 정육각형 모양의 도형", 2.4),
      "90cm",
      p("정삼각형의 한 변의 길이는 45 ÷ 3 = 15(cm)입니다.") +
      p("도형의 둘레는 정삼각형의 한 변 6개의 길이의 합이므로 15 × 6 = 90(cm)입니다."));
  }
  {
    const Gp = [366.7, 313], Rr = [485.8, 312.5], Mm = [424.2, 326.7], N = [381.7, 372.5], Dd = [470, 371.7];
    const body = S([sg(Gp, Mm), sg(Mm, Rr), sg(Gp, N), sg(Rr, Dd), sg(N, Dd), sg(Gp, Dd)], 1.1) + mark(Gp, Mm, 1) + mark(Mm, Rr, 1) + mark(Gp, N, 1) + mark(Rr, Dd, 1) +
      AM(Gp, N, Mm, "60°", { r: 7, labelAt: [379, 323], leader: false, font: 7 }) + AM(Rr, Mm, Dd, "60°", { r: 7, labelAt: [474.5, 325], leader: false, font: 7 }) +
      AM(Mm, Gp, Rr, "150°", { r: 7, labelAt: [425.8, 311.5], leader: false, font: 7.5 }) + AM(N, Gp, Dd, "105°", { r: 8, labelAt: [400, 364], leader: false, font: 7.5 }) +
      V(Gp, -4, -5, "ㄱ") + V(Rr, 6, -5, "ㄹ") + V(Mm, 0, 9, "ㅁ") + V(N, -4, 8, "ㄴ") + V(Dd, 4, 8, "ㄷ");
    add(113, 70, "길이가 같은 네 변과 주어진 각으로 각 ㄱㄷㄴ의 크기 구하기",
      p("변 ㄱㄴ, ㄱㅁ, ㅁㄹ, ㄷㄹ의 길이가 같은 아래 그림에서 각 ㄱㄷㄴ의 크기는 몇 도인가요?") + fig(358, 304, 496, 384, body, "사각형 ㄱㄴㄷㄹ의 위쪽 변이 점 ㅁ에서 아래로 꺾이고 대각선 ㄱㄷ이 그어진 그림. 각 ㄴㄱㅁ 60°, 각 ㄱㅁㄹ 150°, 각 ㅁㄹㄷ 60°, 각 ㄱㄴㄷ 105°", 2.5),
      "30°",
      p("풀이 기준: 변 ㄱㄴ, ㄱㅁ, ㅁㄹ, ㄷㄹ의 길이가 같고, 점 ㄱ에서 60°는 각 ㄴㄱㅁ입니다.") +
      p("삼각형 ㅁㄹㄷ은 변 ㄹㅁ과 변 ㄹㄷ의 길이가 같고 각 ㅁㄹㄷ이 60°이므로 정삼각형입니다. 따라서 변 ㅁㄷ = 변 ㅁㄹ = 변 ㄱㅁ입니다.") +
      p("삼각형 ㅁㄱㄷ은 변 ㅁㄱ과 변 ㅁㄷ의 길이가 같은 이등변삼각형이고, 각 ㄱㅁㄷ = 360° − 150° − 60° = 150°이므로 각 ㅁㄱㄷ = (180° − 150°) ÷ 2 = 15°입니다.") +
      p("각 ㄴㄱㄷ = 60° − 15° = 45°입니다.") +
      p("삼각형 ㄱㄴㄷ에서 각 ㄱㄷㄴ = 180° − 105° − 45° = 30°입니다."));
  }
  {
    const Ap = [384.2, 496.2], Gk = [351.7, 553.3], Dd = [417, 553.3], C = [449.7, 496.2], A = [426.7, 537], B = [473.7, 537], N = [408.3, 553.3], Rr = [435.8, 553.3], F = [422, 577.3], E = [450.3, 577.5];
    const body = shade([A, B, C], "#d4d4d4") + S([sg(Ap, Gk), sg(Ap, Dd), sg(Gk, Rr), sg(Ap, C), sg(C, A), sg(C, B), sg(A, B), sg(A, Dd), sg(A, E), sg(B, E), sg(N, F), sg(F, Rr), sg(F, E)], 1.1) +
      V(Gk, -2, 8, "ㄱ") + V(N, -4, 8, "ㄴ") + V(Dd, 2, 8, "ㄷ") + V(Rr, 6, 1, "ㄹ");
    add(113, 71, "정삼각형들을 이어 붙인 도형에서 색칠된 삼각형의 한 변의 길이 구하기",
      p("★Jump★ 다음 삼각형은 모두 정삼각형입니다. 선분 ㄱㄹ의 길이가 13cm, 선분 ㄴㄹ의 길이가 4cm일 때, 색칠된 삼각형의 한 변의 길이를 구하세요.") + fig(342, 490, 482, 590, body, "크기가 다른 정삼각형 여러 개를 이어 붙인 그림. 오른쪽 위의 정삼각형이 색칠되어 있고 점 ㄱ, ㄴ, ㄷ, ㄹ은 아래쪽 가로선 위에 있음", 2.4),
      "7cm",
      p("풀이 기준: 위쪽 가로선이 수평이므로 왼쪽 큰 정삼각형의 한 변은 색칠한 삼각형의 한 변과 선분 ㄷㄹ을 한 변으로 하는 작은 정삼각형의 한 변을 더한 길이입니다. 색칠한 삼각형의 한 변을 □cm, 선분 ㄷㄹ을 ○cm라 합니다.") +
      p("선분 ㄴㄹ을 한 변으로 하는 정삼각형과 그 오른쪽 아래의 정삼각형은 한 변이 4cm로 같으므로, 색칠한 삼각형의 왼쪽 아래로 향하는 변은 ○ + 4 = □입니다.") +
      p("선분 ㄱㄷ은 왼쪽 큰 정삼각형의 한 변이므로 □ + ○이고, 선분 ㄱㄹ = ㄱㄷ + ㄷㄹ = □ + ○ + ○ = 13입니다.") +
      p("□ = ○ + 4를 넣으면 ○ + 4 + ○ + ○ = 13이므로 ○ × 3 = 9, ○ = 3입니다.") +
      p("따라서 색칠한 삼각형의 한 변은 □ = 3 + 4 = 7(cm)입니다."));
  }
  {
    const BLp = [363.7, 745.8], P1 = [385.5, 710.8], Ap1 = [405.8, 675.3], V0 = [426.7, 710.8], Ap2 = [448, 675.3], P2 = [468.3, 710.8], BRp = [489.2, 746.3], b1 = [405.5, 745.8], b2 = [447.2, 745.8];
    const body = shade([BLp, P1, Ap1, V0, Ap2, P2, BRp], "#6e6e6e") + PG([BLp, P1, Ap1, V0, Ap2, P2, BRp], 1.1, "none") +
      S([sg(P1, V0), sg(V0, P2), sg(P1, b1), sg(b1, V0), sg(V0, b2), sg(b2, P2), sg(BLp, BRp)], 1.1);
    add(113, 72, "정삼각형 7개로 만든 도형의 둘레 구하기",
      p("다음 도형은 세 변의 길이의 합이 24cm인 정삼각형 7개를 겹치지 않게 이어 붙여서 만든 것입니다. 이 도형의 둘레는 몇 cm인가요?") + fig(356, 668, 498, 752, body, "정삼각형 7개를 이어 붙여 만든 산 두 개 모양의 도형", 2.4),
      "72cm",
      p("정삼각형의 한 변의 길이는 24 ÷ 3 = 8(cm)입니다.") +
      p("도형의 둘레는 아래쪽 변 3개, 왼쪽 산의 왼쪽 변 2개, 두 산 사이에 움푹 들어간 변 2개, 오른쪽 산의 오른쪽 변 2개로 이루어져 있습니다.") +
      p("둘레는 정삼각형의 한 변 3 + 2 + 2 + 2 = 9(개)의 길이의 합이므로 8 × 9 = 72(cm)입니다."));
  }

  // =====================================================================
  // PDF 114쪽 (인쇄 125쪽) 확인학습 73~80 — 이등변삼각형의 활용
  // =====================================================================
  {
    const TL = [222.1, 94.3], TR = [289.4, 94.3], BL = [222.1, 162.1], BR = [289.4, 162.1], Ap = [271.9, 64.5], Q = [255, 94.3], E = [222.6, 149.9];
    const X = isect(TL, BR, Q, E);
    const dot = ' stroke-dasharray="1.2 2.2"';
    const body = S([sg(TL, TR), sg(TR, BR), sg(BR, BL), sg(BL, TL), sg(Ap, Q), sg(Ap, TR)], 1.2) + S([sg(TL, BR), sg(Q, E)], 1.0, dot) +
      AM(X, E, BR, "", { r: 6 }) + V(X, 0, 12, "ㄱ");
    add(114, 73, "정사각형과 정삼각형을 붙여 놓은 그림에서 각 ㄱ의 크기 구하기",
      p("오른쪽 그림은 정사각형과 정삼각형을 붙여 놓은 것입니다. 점선은 정삼각형의 한 변을 연장한 선과 정사각형의 마주 보는 꼭짓점을 연결한 선분일 때, 각 ㄱ은 몇 도인가요?") + fig(214, 60, 296, 168, body, "정사각형의 윗변 위에 정삼각형이 붙어 있고, 정삼각형의 한 변을 연장한 점선과 정사각형의 대각선이 만나는 곳에 각 ㄱ이 표시된 그림", 2.6),
      "75°",
      p("풀이 기준: 정사각형의 왼쪽 위 꼭짓점을 점 ㅅ, 정삼각형의 왼쪽 변을 연장한 선이 정사각형의 윗변과 만나는 점을 점 ㅇ, 두 점선이 만나는 점을 점 ㅈ이라 합니다. 각 ㄱ은 각 ㅅㅈㅇ과 맞꼭지각입니다.") +
      p("점선이 정사각형의 꼭짓점 ㅅ에서 마주 보는 꼭짓점으로 이어지므로 정사각형의 한 각 90°를 반으로 나눈 45°가 각 ㅇㅅㅈ입니다.") +
      p("정삼각형의 한 각은 60°이므로 맞꼭지각인 각 ㅅㅇㅈ은 60°입니다.") +
      p("삼각형 ㅅㅇㅈ에서 각 ㅅㅈㅇ = 180° − 45° − 60° = 75°이고, 각 ㄱ은 이 각과 맞꼭지각이므로 75°입니다."));
  }
  {
    const Lc = [169.8, 332.8], Mc = [174.4, 361.9], Bc = [197.1, 343.1], r = 29.2;
    const Gp = [Lc[0] + Bc[0] - Mc[0], Lc[1] + Bc[1] - Mc[1]], N = [Lc[0] + Mc[0] - Bc[0], Lc[1] + Mc[1] - Bc[1]], Dd = [Mc[0] + Bc[0] - Lc[0], Mc[1] + Bc[1] - Lc[1]];
    const cir = c => `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="none" stroke-width="1.1"/>`;
    const body = cir(Lc) + cir(Mc) + cir(Bc) + S([sg(Gp, N), sg(N, Dd), sg(Dd, Gp)], 1.3) +
      V(Gp, 4, -6, "ㄱ") + V(N, -6, 2, "ㄴ") + V(Dd, 4, 7, "ㄷ") + V(Lc, -5, -3, "ㄹ") + V(Mc, 0, 9, "ㅁ") + V(Bc, 6, 0, "ㅂ");
    add(114, 74, "서로의 중심을 지나는 같은 원 3개로 반지름 구하기",
      p("크기가 같은 원 3개를 서로의 원의 중심을 지나도록 겹쳐서 삼각형 ㄱㄴㄷ을 그렸습니다. 삼각형 ㄱㄴㄷ의 세 변의 길이의 합이 36cm일 때 한 원의 반지름은 몇 cm인지 구하세요. (단, 점 ㄹ, 점 ㅁ, 점 ㅂ은 원의 중심입니다.)") + fig(136, 300, 232, 396, body, "크기가 같은 원 세 개가 서로의 중심을 지나도록 겹쳐 있고, 세 원의 바깥쪽 교점 ㄱ, ㄴ, ㄷ을 이은 삼각형 ㄱㄴㄷ", 2.5),
      "6cm",
      p("풀이 기준: 변 ㄱㄴ은 점 ㄹ을, 변 ㄴㄷ은 점 ㅁ을, 변 ㄷㄱ은 점 ㅂ을 지나고, 각 변의 양 끝은 그 점을 중심으로 하는 원 위에 있습니다.") +
      p("변 ㄱㄴ은 점 ㄹ을 중심으로 하는 원의 지름이므로 변 ㄱㄴ = 반지름 × 2입니다. 같은 방법으로 변 ㄴㄷ과 변 ㄷㄱ도 반지름의 2배입니다.") +
      p("삼각형 ㄱㄴㄷ의 세 변의 길이의 합이 36cm이므로 반지름 × 6 = 36(cm)이고, 반지름은 36 ÷ 6 = 6(cm)입니다."));
  }
  {
    const tL = [131.9, 501.4], N1 = [167.4, 523.1], P = [131.9, 544], Q = [152.1, 582.1], M = [188.3, 561.4], N2 = [209, 523.1], tR = [245.4, 501.4], S4 = [245.4, 545], R = [223.6, 582.4];
    const gr = "#bdbdbd", dk = "#4a4a4a";
    const body = shade([tL, N1, P], gr) + shade([N1, N2, M], gr) + shade([N2, tR, S4], gr) + shade([P, N1, M, Q], dk) + shade([N2, M, R, S4], dk) +
      S([sg(tL, N1), sg(N1, N2), sg(N2, tR), sg(tR, S4), sg(S4, R), sg(R, M), sg(M, Q), sg(Q, P), sg(P, tL), sg(N1, P), sg(N1, M), sg(N2, M), sg(N2, S4)], 1.2);
    add(114, 75, "정삼각형과 정사각형 색종이를 이어 붙인 도형의 둘레로 정삼각형의 세 변의 길이의 합 구하기",
      p("다음은 크기가 각각 같은 정삼각형 모양의 색종이와 정사각형 모양 색종이를 겹치지 않게 이어 붙여서 만든 도형입니다. 이 도형의 둘레가 54cm일 때, 정삼각형 모양 색종이의 세 변의 길이의 합을 구하세요.") + fig(126, 496, 252, 588, body, "정삼각형 모양 색종이 3장과 정사각형 모양 색종이 2장을 겹치지 않게 이어 붙인 나비 모양 도형", 2.4),
      "18cm",
      p("풀이 기준: 정삼각형 색종이와 정사각형 색종이의 한 변의 길이는 모두 같습니다.") +
      p("도형의 둘레는 정삼각형의 변 4개와 정사각형의 변 5개, 모두 9개의 같은 길이의 변으로 이루어져 있습니다.") +
      p("한 변의 길이는 54 ÷ 9 = 6(cm)이므로 정삼각형 모양 색종이의 세 변의 길이의 합은 6 × 3 = 18(cm)입니다."));
  }
  {
    const ap1 = [125, 701.7], bl1 = [98.7, 750], br1 = [152, 750], m1 = [112.2, 726.3], m2 = [138.7, 726.3], b1m = [125.3, 750];
    const ux = 26.2, base = i => [171.2 + ux * i, 750], mid = j => [184.3 + ux * j, 726.6], top = j => [197.4 + ux * j, 703];
    const segs = [sg(ap1, bl1), sg(ap1, br1), sg(bl1, br1), sg(m1, m2), sg(m1, b1m), sg(m2, b1m)];
    for (let j = 0; j < 4; j++) { segs.push(sg(base(j), mid(j))); segs.push(sg(mid(j), base(j + 1))); }
    for (let j = 0; j < 3; j++) { segs.push(sg(mid(j), top(j))); segs.push(sg(top(j), mid(j + 1))); }
    segs.push(sg(base(0), base(4)));
    for (let j = 0; j < 3; j++) segs.push(sg(mid(j), mid(j + 1)));
    const body = S(segs, 1.2);
    add(114, 76, "정삼각형 4개로 만든 도형의 둘레를 이용해 정삼각형 10개로 만든 도형의 둘레 구하기",
      p("다음은 크기가 같은 정삼각형 4개와 10개를 각각 겹치지 않게 이어 붙여서 만든 도형입니다. 정삼각형 4개를 이어 붙인 도형의 둘레가 24cm일 때, 정삼각형 10개를 이어 붙인 도형의 둘레를 구하세요.") + fig(92, 696, 282, 756, body, "작은 정삼각형 4개를 이어 붙인 큰 정삼각형과, 작은 정삼각형 10개를 이어 붙인 산 세 개 모양의 도형", 2.4),
      "48cm",
      p("정삼각형 4개를 이어 붙인 도형은 한 변이 정삼각형의 변 2개로 이루어진 큰 정삼각형이므로 둘레는 정삼각형의 변 6개의 길이의 합입니다.") +
      p("정삼각형의 한 변의 길이는 24 ÷ 6 = 4(cm)입니다.") +
      p("정삼각형 10개를 이어 붙인 도형의 둘레는 아래쪽 변 4개와 위쪽의 변 8개로 모두 12개의 변으로 이루어져 있습니다.") +
      p("따라서 둘레는 4 × 12 = 48(cm)입니다."));
  }
  {
    const Ga = [450.3, 140.4], Na = [427.1, 212.1], Da = [473.1, 212.1], Ra = [377.9, 155.7], Ma = isect(Ga, Na, Ra, Da);
    const body = S([sg(Ga, Ra), sg(Ra, Na), sg(Ra, Da), sg(Ga, Na), sg(Ga, Da), sg(Na, Da)], 1.1) + AM(Na, Da, Ga, "72°", { r: 8, labelAt: [440, 205], leader: false }) +
      V(Ga, 1, -5, "가") + V(Ra, -7, 0, "라") + V(Ma, 7, -2, "마") + V(Na, -2, 9, "나") + V(Da, 5, 5, "다");
    add(114, 77, "정삼각형과 이등변삼각형이 만나는 도형에서 각 가마다의 크기 구하기",
      p("다음 그림에서 삼각형 가나라는 정삼각형이고 두 변 가나와 가다의 길이는 같습니다. 이때, 각 가마다는 몇 도인가요?") + fig(368, 132, 484, 224, body, "삼각형 가나라가 정삼각형이고, 점 가에서 나와 다로 선분을 그은 그림. 각 가나다는 72°", 2.5),
      "102°",
      p("풀이 기준: 점 마는 선분 가나와 선분 라다가 만나는 점입니다.") +
      p("삼각형 가나다는 변 가나와 변 가다의 길이가 같은 이등변삼각형이므로 각 가다나 = 각 가나다 = 72°이고, 각 나가다 = 180° − 72° × 2 = 36°입니다.") +
      p("삼각형 가나라는 정삼각형이므로 각 라가나 = 60°이고, 변 라가 = 변 가나 = 변 가다입니다. 각 라가다 = 60° + 36° = 96°이고, 삼각형 가라다는 변 가라와 변 가다가 같은 이등변삼각형이므로 각 가다라 = (180° − 96°) ÷ 2 = 42°입니다.") +
      p("삼각형 가마다에서 각 마가다 = 36°, 각 가다마 = 42°이므로 각 가마다 = 180° − 36° − 42° = 102°입니다."));
  }
  {
    const TL = [393.6, 318.6], TR = [473.6, 318.6], BL = [393.6, 398.3], BR = [473.6, 398.3];
    const nt = [433.6, 350.6], nb = [433.6, 366.3], nl = [425.6, 358.5], nr = [441.6, 358.5];
    const dN = (a, b) => dirTo(a, b);
    const reflex = K.angleMark({ v: nl, from: dN(nl, BL), to: dN(nl, TL), label: "", font: 8.5, r: 6.5, leader: false });
    const body = S([sg(TL, TR), sg(TR, BR), sg(BR, BL), sg(BL, TL), sg(TL, nt), sg(nt, TR), sg(BL, nb), sg(nb, BR), sg(TL, nl), sg(nl, BL), sg(TR, nr), sg(nr, BR)], 1.2) +
      AM(TL, BL, nl, "", { r: 8 }) + reflex + DA("M396.3 326.1L389 331.3") + `<circle cx="384.3" cy="334" r="4.6" fill="#fff" stroke-width="0.8"/>` + T(384.3, 334, "㉠", 6.5) +
      T(433, 382.5, "258°", 9) + DA("M427 360Q431 369 432 376");
    add(114, 78, "정사각형 안에 똑같은 이등변삼각형 4개를 그린 그림에서 ㉠의 크기 구하기",
      p("다음은 정사각형 안에 똑같은 이등변삼각형 4개를 그린 것입니다. ㉠을 구하세요.") + fig(376, 312, 480, 404, body, "정사각형의 네 변을 밑변으로 하는 똑같은 이등변삼각형 4개를 그린 그림. 가운데 오목한 곳의 각이 258°이고 ㉠은 왼쪽 위 꼭짓점의 각", 2.5),
      "39°",
      p("풀이 기준: 258°는 왼쪽 이등변삼각형의 꼭지각 바깥쪽 각이고, ㉠은 정사각형의 왼쪽 변을 밑변으로 하는 이 이등변삼각형의 한 밑각입니다.") +
      p("이등변삼각형의 꼭지각 = 360° − 258° = 102°입니다.") +
      p("㉠ = (180° − 102°) ÷ 2 = 39°입니다."));
  }
  {
    const Gp = [354.7, 491.7], Rr = [441.7, 491.7], N = [354.7, 544.7], Dd = [485, 545], Pp = [398, 544.7];
    const body = S([sg(Gp, Rr), sg(Gp, N), sg(N, Dd), sg(Gp, Pp), sg(Pp, Rr), sg(Rr, Dd)], 1.1) + RM(Gp, 0, 270, 5) + RM(N, 90, 0, 5) +
      mark(Gp, Pp, 2) + mark(Pp, Rr, 2) + mark(Rr, Dd, 2) + AM(Pp, Gp, Rr, "80°", { r: 9, labelAt: [398.3, 531], leader: false }) +
      AM(Rr, Pp, Dd, "", { r: 8 }) + `<circle cx="440.8" cy="507.5" r="5" fill="#fff" stroke-width="0.8"/>` + T(440.8, 507.5, "가", 6.5) +
      V(Gp, -5, -2, "ㄱ") + V(Rr, 5, -4, "ㄹ") + V(N, -5, 5, "ㄴ") + V(Dd, 6, 3, "ㄷ");
    add(114, 79, "길이가 같은 세 선분이 꺾인 도형에서 각 가의 크기 구하기",
      p("다음 도형을 보고 각 가의 크기를 구하세요.") + fig(342, 484, 500, 556, body, "각 ㄴ과 각 ㄱ이 직각인 사각형 안에 길이가 같은 세 선분이 꺾이며 이어진 그림. 아래쪽 꺾인 점의 각이 80°이고 ㉮는 점 ㄹ의 오른쪽 각", 2.5),
      "80°",
      p("풀이 기준: 표시된 세 선분의 길이는 모두 같고, 각 ㄴㄱㄹ과 각 ㄱㄴㄷ은 직각이며, 아래쪽 꺾인 점을 점 ㅅ이라 합니다. 가는 각 ㅅㄹㄷ입니다.") +
      p("삼각형 ㄱㅅㄹ은 변 ㅅㄱ과 변 ㅅㄹ이 같은 이등변삼각형이고 꼭지각이 80°이므로 각 ㅅㄱㄹ = (180° − 80°) ÷ 2 = 50°입니다.") +
      p("각 ㄴㄱㅅ = 90° − 50° = 40°이므로 삼각형 ㄱㄴㅅ에서 각 ㄱㅅㄴ = 180° − 90° − 40° = 50°입니다.") +
      p("일직선의 각 180° = 50° + 80° + 각 ㄹㅅㄷ이므로 각 ㄹㅅㄷ = 50°입니다.") +
      p("삼각형 ㅅㄹㄷ은 변 ㄹㅅ과 변 ㄹㄷ이 같은 이등변삼각형이므로 각 ㄹㄷㅅ = 50°이고, 가 = 180° − 50° × 2 = 80°입니다."));
  }
  {
    const N = [365.8, 698.3], Gp = [422.8, 665.8], Dd = [430, 698.8], Mm = [506.7, 666.7], Rr = [470.3, 699.1], Bb = [520, 700];
    const body = S([sg(N, Gp), sg(Gp, Dd), sg(N, Bb), sg(Gp, Mm), sg(Mm, Rr)], 1.1) +
      AM(N, Dd, Gp, "30°", { r: 12, labelAt: [393.3, 692.5], leader: false }) + AM(Gp, Mm, Dd, "75°", { r: 8, labelAt: [440, 677], leader: false }) +
      AM(Mm, Gp, Rr, "40°", { r: 8, labelAt: [490, 676], leader: false }) + AM(Rr, Mm, Bb, "", { r: 8 }) +
      V(Gp, -2, -5, "ㄱ") + V(Mm, 7, -1, "ㅁ") + V(N, -5, 3, "ㄴ") + V(Dd, 2, 8, "ㄷ") + V(Rr, 0, 8, "ㄹ") + V(Bb, 5, 7, "ㅂ");
    add(114, 80, "이등변삼각형이 포함된 도형에서 각 ㅁㄹㅂ의 크기 구하기",
      p("삼각형 ㄱㄴㄷ은 이등변삼각형입니다. 각 ㅁㄹㅂ의 크기를 구하세요.") + fig(356, 658, 526, 712, body, "삼각형 ㄱㄴㄷ과 위쪽의 선분 ㄱㅁ, 선분 ㅁㄹ을 그은 그림. 각 ㄴ은 30°, 각 ㅁㄱㄷ은 75°, 각 ㄱㅁㄹ은 40°", 2.5),
      "40°",
      p("풀이 기준: 삼각형 ㄱㄴㄷ에서 각 ㄴ이 꼭지각이어서 변 ㄴㄱ = 변 ㄴㄷ입니다.") +
      p("각 ㄴㄱㄷ = 각 ㄴㄷㄱ = (180° − 30°) ÷ 2 = 75°입니다.") +
      p("각 ㅁㄱㄷ = 75° = 각 ㄱㄷㄴ으로 엇각이 같으므로 선분 ㄱㅁ과 직선 ㄴㅂ은 평행합니다.") +
      p("평행한 두 직선에서 엇각의 크기는 같으므로 각 ㅁㄹㅂ = 각 ㄱㅁㄹ = 40°입니다."));
  }

  // =====================================================================
  // PDF 115쪽 (인쇄 126쪽) 확인학습 81~88
  // =====================================================================
  {
    const Gp = [162.5, 129.9], N = [113.1, 185.5], Dd = [211.9, 185.5], Rr = [138.1, 157.8], Bb = [187.3, 157.6], Mm = [162.5, 185.4], Oo = [190.9, 185.5], Zz = [199.4, 171.3], T0 = [178.8, 168];
    const body = shade([N, Rr, Mm], "#c4c4c4") + shade([Mm, T0, Oo], "#d6d6d6") + shade([Bb, Zz, T0], "#d6d6d6") + shade([Rr, Bb, T0, Mm], "#5e5e5e") + shade([T0, Oo, Zz], "#5e5e5e") +
      S([sg(N, Rr), sg(Rr, Bb), sg(Bb, Zz), sg(N, Oo), sg(Rr, Mm), sg(Mm, Bb), sg(T0, Oo), sg(T0, Zz), sg(Zz, Oo)], 1.1) + DS([sg(Rr, Gp), sg(Gp, Bb), sg(Zz, Dd), sg(Oo, Dd)]) +
      AM(Mm, Rr, Bb, "", { r: 7 }) + AM(Oo, Mm, T0, "", { r: 6.5 }) + T(176.3, 181.9, "60°", 8) +
      AM(Oo, T0, Zz, "", { r: 6 }) + `<path d="M191.2 178.5Q192 189 198.2 191.6" fill="none" stroke-width="0.8"/>` + T(203, 196, "70°", 8) +
      V(Gp, 0, -4, "ㄱ") + V(Rr, -7, -3, "ㄹ") + V(Bb, 5, -3, "ㅂ") + V(Zz, 6, -2, "ㅈ") + V(T0, -4, -2, "ㅅ") + V(N, -4, 6, "ㄴ") + V(Mm, 0, 7, "ㅁ") + V(Oo, -1, 7, "ㅇ") + V(Dd, 5, 6, "ㄷ");
    add(115, 81, "이등변삼각형 모양 종이를 두 번 접은 그림에서 각 ㄹㅁㅂ의 크기 구하기",
      p("다음 그림과 같이 이등변삼각형 모양의 종이를 2번 접었습니다. 각 ㄹㅁㅂ의 크기를 구하세요.") + fig(104, 122, 222, 204, body, "이등변삼각형 ㄱㄴㄷ의 꼭짓점 ㄱ을 접어 밑변의 점 ㅁ에 닿게 하고, 오른쪽 꼭짓점 ㄷ도 접은 그림. 접힌 부분에 60°와 70°가 표시됨", 2.5),
      "80°",
      p("풀이 기준: 점 ㅅ은 꼭짓점 ㄷ을 접어 닿은 점이고, 60°는 각 ㅁㅇㅅ입니다. 70°는 접는 선 ㅇㅈ이 이루는 각 ㅇㅈㄷ(접기 전 각)으로 읽습니다. 접힌 부분은 접기 전과 모양과 크기가 같습니다.") +
      p("점 ㅇ에서 일직선의 각 180° = 60° + (각 ㅈㅇㄷ) × 2이므로 각 ㅈㅇㄷ = 60°입니다.") +
      p("삼각형 ㅇㅈㄷ에서 각 ㄷ = 180° − 60° − 70° = 50°입니다.") +
      p("삼각형 ㄱㄴㄷ은 이등변삼각형이므로 각 ㄴ = 각 ㄷ = 50°이고, 각 ㄱ = 180° − 50° × 2 = 80°입니다.") +
      p("꼭짓점 ㄱ을 접어 점 ㅁ에 닿게 했으므로 각 ㄹㅁㅂ = 각 ㄹㄱㅂ = 80°입니다."));
  }
  {
    const Gp = [216.4, 300.1], N = [106.4, 361.6], Dd = [216.4, 361.6], Rr = [180, 361.6];
    const body = S([sg(N, Gp), sg(Gp, Dd), sg(N, Dd), sg(Gp, Rr)], 1.1) + RM(Dd, 90, 180, 5) + AM(Gp, N, Rr, "30°", { r: 11, labelAt: [208, 313], leader: false }) + AM(Rr, Gp, Dd, "60°", { r: 9, labelAt: [191, 351], leader: false }) +
      DA("M181 364Q198 371 215.5 364") + T(198.6, 369.5, "6cm", 8) + V(Gp, 3, -5, "ㄱ") + V(N, -5, 3, "ㄴ") + V(Dd, 5, 1, "ㄷ") + V(Rr, -3, 5, "ㄹ");
    add(115, 82, "30°와 60°가 있는 직각삼각형을 이용해 변 ㄴㄷ의 길이 구하기",
      p("다음 그림과 같은 삼각형 ㄱㄴㄷ에서 변 ㄴㄷ의 길이를 구하세요.") + fig(94, 292, 230, 378, body, "각 ㄷ이 직각인 삼각형 ㄱㄴㄷ의 변 ㄴㄷ 위에 점 ㄹ이 있고 선분 ㄱㄹ을 그은 그림. 각 ㄴㄱㄹ은 30°, 각 ㄱㄹㄷ은 60°, 변 ㄹㄷ은 6cm", 2.5),
      "18cm",
      p("풀이 기준: 삼각형 ㄱㄹㄷ에서 각 ㄱㄷㄹ은 직각입니다.") +
      p("삼각형 ㄱㄹㄷ에서 각 ㄹㄱㄷ = 180° − 90° − 60° = 30°입니다. 삼각형 ㄱㄹㄷ을 변 ㄱㄷ을 따라 뒤집어 붙이면 세 각이 모두 60°인 정삼각형이 되므로 변 ㄱㄹ = 6 × 2 = 12(cm)입니다.") +
      p("각 ㄱㄹㄴ = 180° − 60° = 120°이므로 삼각형 ㄱㄴㄹ에서 각 ㄱㄴㄹ = 180° − 120° − 30° = 30°입니다. 각 ㄹㄱㄴ = 각 ㄹㄴㄱ = 30°이므로 변 ㄹㄴ = 변 ㄹㄱ = 12cm입니다.") +
      p("따라서 변 ㄴㄷ = 12 + 6 = 18(cm)입니다."));
  }
  {
    const Gp = [235.6, 457.3], N = [203.1, 512.5], Rr = [269.8, 512.5], Dd = [236, 540.6];
    const body = S([sg(Gp, N), sg(Gp, Rr), sg(N, Rr), sg(N, Dd), sg(Dd, Rr)], 1.1) + DA("M234.5 456.5Q196 468 202 510") + DA("M236.7 456.5Q276 468 270.5 510") +
      T(193, 483, "15cm", 8) + T(281, 483, "15cm", 8) + V(Gp, 2, -5, "ㄱ") + V(N, -7, 2, "ㄴ") + V(Rr, 8, 2, "ㄹ") + V(Dd, 0, 8, "ㄷ");
    add(115, 83, "이등변삼각형과 정삼각형을 붙여 만든 사각형의 둘레로 변 ㄷㄹ의 길이 구하기",
      p("오른쪽 도형은 이등변삼각형과 정삼각형을 겹쳐지지 않게 붙여서 만든 사각형입니다. 이 사각형의 네 변의 길이의 합이 50cm라면 변 ㄷㄹ의 길이는 얼마인가요?") + fig(176, 450, 292, 548, body, "변 ㄱㄴ과 변 ㄱㄹ이 15cm인 이등변삼각형 ㄱㄴㄹ과 정삼각형 ㄴㄷㄹ을 변 ㄴㄹ에서 붙여 만든 사각형 ㄱㄴㄷㄹ", 2.5),
      "10cm",
      p("풀이 기준: 이등변삼각형은 삼각형 ㄱㄴㄹ(변 ㄱㄴ = 변 ㄱㄹ = 15cm), 정삼각형은 삼각형 ㄴㄷㄹ이고, 사각형의 네 변은 변 ㄱㄴ, 변 ㄴㄷ, 변 ㄷㄹ, 변 ㄹㄱ입니다.") +
      p("변 ㄱㄴ과 변 ㄱㄹ의 길이의 합은 15 + 15 = 30(cm)이므로 변 ㄴㄷ과 변 ㄷㄹ의 길이의 합은 50 − 30 = 20(cm)입니다.") +
      p("정삼각형이므로 변 ㄴㄷ = 변 ㄷㄹ이고, 변 ㄷㄹ = 20 ÷ 2 = 10(cm)입니다."));
  }
  {
    const Gp = [103.1, 677.6], Mm = [172.1, 677.6], N = [103.1, 734], Dd = [162.1, 734], Rr = [217.4, 713.9], Bb = [217.1, 733.3];
    const body = S([sg(Gp, Mm), sg(Gp, N), sg(Gp, Dd), sg(Mm, Dd), sg(Mm, Rr), sg(Rr, Dd), sg(N, Bb)], 1.1) + RM(N, 90, 0, 5) +
      mark(Gp, N, 2) + mark(N, Dd, 2) + mark(Mm, Dd, 1) + mark(Mm, Rr, 1) + mark(Rr, Dd, 1) +
      AM(Gp, Mm, Dd, "", { r: 8 }) + AM(Mm, Gp, Dd, "80°", { r: 7, labelAt: [153, 687], leader: false }) + AM(Dd, Rr, Bb, "20°", { r: 9, labelAt: [190, 742], leader: true }) +
      V(Gp, 0, -5, "ㄱ") + V(Mm, 2, -5, "ㅁ") + V(N, -4, 6, "ㄴ") + V(Dd, -1, 6, "ㄷ") + V(Rr, 6, -1, "ㄹ") + V(Bb, 4, 5, "ㅂ");
    add(115, 84, "직각이등변삼각형과 정삼각형이 붙은 도형에서 각 ㄷㄱㅁ의 크기 구하기",
      p("다음 그림에서 삼각형 ㄱㄴㄷ은 직각이등변삼각형이고, 삼각형 ㄷㄹㅁ은 정삼각형입니다. 각 ㄷㄱㅁ의 크기를 구하세요.") + fig(94, 664, 232, 752, body, "직각이등변삼각형 ㄱㄴㄷ과 정삼각형 ㄷㄹㅁ이 점 ㄷ에서 만나는 그림. 각 ㄱㅁㄷ은 80°, 각 ㄹㄷㅂ은 20°", 2.5),
      "45°",
      p("풀이 기준: 직각이등변삼각형 ㄱㄴㄷ은 변 ㄴㄱ과 변 ㄴㄷ이 같고, 점 ㄴ, ㄷ, ㅂ은 한 직선 위에 있습니다.") +
      p("각 ㄴㄷㄱ = (180° − 90°) ÷ 2 = 45°이고, 정삼각형 ㄷㄹㅁ의 한 각이므로 각 ㅁㄷㄹ = 60°입니다.") +
      p("점 ㄷ에서 일직선의 각 180° = 45° + 각 ㄱㄷㅁ + 60° + 20°이므로 각 ㄱㄷㅁ = 55°입니다.") +
      p("삼각형 ㄱㄷㅁ에서 각 ㄷㄱㅁ = 180° − 80° − 55° = 45°입니다."));
  }
  {
    const Ga = [352.5, 145.8], N = [409.2, 189.2], Dd = [480, 190.8], Rr = [430, 130.3], Mm = [369.2, 189.2], Bb = [429.7, 189.7];
    const Zz = isect(Ga, N, Mm, Rr), Oo = isect(Ga, Dd, Mm, Rr), Ss = isect(Ga, Dd, Rr, Bb);
    const body = S([sg(Ga, N), sg(Ga, Dd), sg(Mm, Rr), sg(Rr, Bb), sg(Mm, Dd)], 1.1) + RM(Bb, 90, 180, 5) +
      AM(N, Ga, Dd, "142°", { r: 8, labelAt: [415, 179.5], leader: false }) + AM(Ss, Rr, Dd, "㉠", { r: 7, labelAt: [439.5, 166.7], circled: true, leader: false }) + AM(Zz, Ga, Rr, "㉡", { r: 7, labelAt: [384.7, 163], circled: true, leader: false }) +
      V(Ga, -5, -1, "ㄱ") + V(Rr, 3, -4, "ㄹ") + V(Mm, -5, 3, "ㅁ") + V(N, 0, 7, "ㄴ") + V(Bb, -1, 7, "ㅂ") + V(Dd, 6, 2, "ㄷ") + V(Ss, -5, -4, "ㅅ") + V(Oo, 8, -1, "ㅇ") + V(Zz, -8, 3, "ㅈ");
    add(115, 85, "이등변삼각형 두 개가 겹친 그림에서 ㉠과 ㉡의 크기의 차 구하기",
      p("다음 그림에서 삼각형 ㄱㄴㄷ과 삼각형 ㄹㅁㅂ은 이등변삼각형입니다. ㉠과 ㉡의 크기의 차를 구하세요.") + fig(342, 124, 496, 204, body, "삼각형 ㄱㄴㄷ과 삼각형 ㄹㅁㅂ이 겹친 그림. 각 ㄱㄴㄷ은 142°이고 각 ㄹㅂㅁ은 직각", 2.5),
      "12°",
      p("풀이 기준: 삼각형 ㄱㄴㄷ은 변 ㄴㄱ과 변 ㄴㄷ이 같고(꼭지각 142°), 삼각형 ㄹㅁㅂ은 각 ㄹㅂㅁ이 직각이며 변 ㅂㄹ과 변 ㅂㅁ이 같습니다. ㉠은 각 ㄹㅅㄷ, ㉡은 각 ㄱㅈㄹ입니다.") +
      p("삼각형 ㄱㄴㄷ에서 각 ㄱㄷㄴ = (180° − 142°) ÷ 2 = 19°입니다. 삼각형 ㅅㅂㄷ에서 각 ㅂㅅㄷ = 180° − 90° − 19° = 71°이므로 ㉠ = 180° − 71° = 109°입니다.") +
      p("삼각형 ㄹㅁㅂ에서 각 ㄹㅁㅂ = 45°입니다. 각 ㅁㄴㅈ = 180° − 142° = 38°이므로 삼각형 ㅁㄴㅈ에서 각 ㅁㅈㄴ = 180° − 45° − 38° = 97°이고, ㉡은 이 각과 맞꼭지각이므로 97°입니다.") +
      p("따라서 ㉠과 ㉡의 크기의 차는 109° − 97° = 12°입니다."));
  }
  {
    const c = [422.2, 372.7], R = 46.3, pt = a => [c[0] + R * Math.cos(a * Math.PI / 180), c[1] - R * Math.sin(a * Math.PI / 180)];
    const Gp = pt(90), Mm = pt(18), Rr = pt(-54), Dd = pt(-126), N = pt(162);
    const Pp = isect(Gp, Rr, Mm, Dd);
    const body = PG([Gp, Mm, Rr, Dd, N], 1.2, "none") + S([sg(Gp, Dd), sg(Gp, Rr), sg(N, Mm), sg(N, Rr), sg(Dd, Mm)], 1.2) +
      AM(Dd, Gp, Mm, "㉠", { r: 9, labelAt: [406.4, 394.3], circled: true, leader: false }) + AM(Pp, Mm, Rr, "㉡", { r: 7, labelAt: [452.1, 382.1], circled: true, leader: false }) +
      V(Gp, 2, -5, "ㄱ") + V(N, -6, 1, "ㄴ") + V(Mm, 7, -1, "ㅁ") + V(Dd, -5, 7, "ㄷ") + V(Rr, 5, 7, "ㄹ");
    add(115, 86, "정오각형에 대각선을 그어 만든 이등변삼각형에서 ㉠과 ㉡의 크기의 합 구하기",
      p("다음 도형에서 삼각형 ㄱㄴㄷ, 삼각형 ㄴㄷㄹ, 삼각형 ㄷㄹㅁ, 삼각형 ㄹㅁㄱ, 삼각형 ㅁㄱㄴ은 모양과 크기가 같은 이등변삼각형입니다. ㉠과 ㉡의 크기의 합은 몇 도인지 구하세요.") + fig(366, 318, 480, 424, body, "오각형 ㄱㄴㄷㄹㅁ의 모든 대각선을 그은 별 모양 그림. ㉠은 점 ㄷ에서 두 대각선 사이의 각, ㉡은 두 대각선이 만나는 점에서의 각", 2.5),
      "144°",
      p("풀이 기준: 다섯 개의 이등변삼각형이 같으므로 오각형 ㄱㄴㄷㄹㅁ은 변의 길이가 모두 같고 각의 크기도 모두 같은 정오각형입니다. ㉠은 각 ㄱㄷㅁ, ㉡은 대각선 ㄱㄹ과 대각선 ㄷㅁ이 만나는 점에서의 각 가운데 점 ㅁ과 점 ㄹ을 향한 두 선분 사이의 각입니다.") +
      p("정오각형의 한 각은 540° ÷ 5 = 108°이므로 삼각형 ㄱㄴㄷ에서 꼭지각이 108°이고 밑각은 (180° − 108°) ÷ 2 = 36°입니다. 따라서 한 꼭짓점에서 대각선 2개로 나뉜 세 각은 각각 36°이고, ㉠ = 36°입니다.") +
      p("점 ㄷ에서 각 ㅁㄷㄹ = 36°이고 점 ㄹ에서 각 ㄱㄹㄷ = 36° + 36° = 72°입니다. 두 대각선이 만나는 점을 점 ㅅ이라 하면 삼각형 ㄷㅅㄹ에서 각 ㄷㅅㄹ = 180° − 36° − 72° = 72°이므로 ㉡ = 180° − 72° = 108°입니다.") +
      p("따라서 ㉠ + ㉡ = 36° + 108° = 144°입니다."));
  }
  {
    const Gp = [368.8, 512.5], Rr = [433.3, 512.5], N = [368.8, 576.7], Dd = [433.3, 576.7], Mm = [466.2, 521.3], Bb = [498.8, 576.7];
    const body = S([sg(Gp, Rr), sg(Rr, Dd), sg(N, Gp), sg(N, Bb), sg(N, Mm), sg(Mm, Dd), sg(Mm, Bb)], 1.1) + AM(N, Gp, Mm, "", { r: 7 }) +
      V(Gp, -5, -1, "ㄱ") + V(Rr, 6, -1, "ㄹ") + V(Mm, 0, -5, "ㅁ") + V(N, -4, 5, "ㄴ") + V(Dd, 0, 7, "ㄷ") + V(Bb, 6, 3, "ㅂ");
    add(115, 87, "정사각형과 이등변삼각형, 정삼각형이 이어진 도형에서 각 ㄱㄴㅁ의 크기 구하기",
      p("사각형 ㄱㄴㄷㄹ은 정사각형, 삼각형 ㅁㄴㄷ은 이등변삼각형, 삼각형 ㅁㄷㅂ은 정삼각형입니다. 각 ㄱㄴㅁ의 크기는 몇 도인지 구하세요.") + fig(358, 506, 512, 588, body, "정사각형 ㄱㄴㄷㄹ의 변 ㄴㄷ을 늘인 직선 위에 점 ㅂ이 있고 정삼각형 ㅁㄷㅂ이 붙은 그림", 2.6),
      "60°",
      p("풀이 기준: 삼각형 ㅁㄴㄷ은 변 ㄷㄴ과 변 ㄷㅁ이 같은 이등변삼각형이고, 점 ㄴ, ㄷ, ㅂ은 한 직선 위에 있습니다.") +
      p("정삼각형 ㅁㄷㅂ의 한 각이 60°이므로 각 ㅁㄷㄴ = 180° − 60° = 120°입니다.") +
      p("삼각형 ㅁㄴㄷ에서 각 ㅁㄴㄷ = (180° − 120°) ÷ 2 = 30°입니다.") +
      p("각 ㄱㄴㅁ = 각 ㄱㄴㄷ − 각 ㅁㄴㄷ = 90° − 30° = 60°입니다."));
  }
  {
    const Gp = [449, 616.9], Rr = [515.9, 616.3], N = [449, 683.3], Dd = [515.9, 682.3], Bb = [486.9, 682.6], Mm = [468.3, 651.1];
    const body = S([sg(Gp, Rr), sg(Rr, Dd), sg(N, Dd), sg(Gp, N), sg(Gp, Bb), sg(N, Mm)], 1.1) +
      V(Gp, -5, -2, "ㄱ") + V(Rr, 5, -1, "ㄹ") + V(Mm, 5, -3, "ㅁ") + V(N, -5, 4, "ㄴ") + V(Bb, 0, 6, "ㅂ") + V(Dd, 5, 3, "ㄷ");
    add(115, 88, "정사각형과 정삼각형이 포함된 도형에서 사각형 ㄱㅂㄷㄹ의 둘레 구하기",
      p("오른쪽 도형에서 사각형 ㄱㄴㄷㄹ은 정사각형이고, 삼각형 ㄱㄴㅁ은 이등변삼각형, 삼각형 ㅁㄴㅂ은 정삼각형입니다. 사각형 ㄱㄴㄷㄹ의 네 변의 길이의 합이 68cm이고, 삼각형 ㄱㄴㅁ의 세 변의 길이의 합이 37cm일 때, 사각형 ㄱㅂㄷㄹ의 네 변의 길이의 합은 몇 cm인가요?") + fig(438, 606, 528, 696, body, "정사각형 ㄱㄴㄷㄹ의 대각선 모양으로 선분 ㄱㅂ을 긋고, 선분 ㄱㅂ 위의 점 ㅁ과 점 ㄴ을 이은 그림", 2.6),
      "61cm",
      p("풀이 기준: 삼각형 ㄱㄴㅁ은 변 ㅁㄱ과 변 ㅁㄴ이 같은 이등변삼각형이고, 점 ㄱ, ㅁ, ㅂ은 한 직선 위에 있으며 점 ㅂ은 변 ㄴㄷ 위에 있습니다.") +
      p("정사각형의 한 변은 68 ÷ 4 = 17(cm)입니다.") +
      p("삼각형 ㄱㄴㅁ의 세 변의 길이의 합이 37cm이므로 변 ㅁㄱ + 변 ㅁㄴ = 37 − 17 = 20(cm)이고, 변 ㅁㄱ = 변 ㅁㄴ이므로 변 ㅁㄴ = 10cm입니다.") +
      p("정삼각형 ㅁㄴㅂ에서 변 ㄴㅂ = 변 ㅁㅂ = 10cm이므로 변 ㄱㅂ = 변 ㄱㅁ + 변 ㅁㅂ = 10 + 10 = 20(cm)이고, 변 ㅂㄷ = 17 − 10 = 7(cm)입니다.") +
      p("사각형 ㄱㅂㄷㄹ의 네 변의 길이의 합은 20 + 7 + 17 + 17 = 61(cm)입니다."));
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
