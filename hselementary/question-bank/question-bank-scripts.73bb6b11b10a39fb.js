
try {
// 2026-12-21: 일품 6-2 · 3단원 공간과 입체 확인학습 — PDF 117~131쪽(인쇄 123~137쪽) 확인학습 1~109번.
// 틀은 source-6-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM62 에 항목을 넣는다).
// 키: 6-2i-u3-p{교재 PDF 쪽}-practice-{번호}. 인쇄 쪽 = PDF 쪽 + 6.
// 출판사 답지가 없어 정답은 직접 풀고, 쌓기나무 높이표(위에서 본 칸마다 쌓인 개수)에서 프로그램으로 다시 계산해 두 번 확인했다.
// copyOf 는 실력·심화 6-2 의 같은 문제, similarOf 는 비슷한 문제 유형이다.
(() => {
  "use strict";
  const R = window.HSE_ILPUM62 = window.HSE_ILPUM62 || {};
  const p = t => `<p>${t}</p>`;

  // ---------- 공통 도우미 ----------
  const ff = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const f1 = v => { const s = (Math.round(v * 10) / 10).toFixed(1); return s.endsWith(".0") ? s.slice(0, -2) : s; };
  const svg = (w, h, label, body, maxw) => `<svg viewBox="0 0 ${f1(w)} ${f1(h)}" style="width:100%;max-width:${maxw || Math.round(w)}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const T = (x, y, t, a, sz, extra) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "middle"}" font-size="${sz || 13}" fill="#222" style="font-family:inherit"${extra || ""}>${t}</text>`;
  const L = (x1, y1, x2, y2, st) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" style="${st || "stroke:#222;stroke-width:1.2px"}"/>`;
  const poly = (pts, st) => `<polygon points="${pts.map(p => f1(p[0]) + "," + f1(p[1])).join(" ")}" style="${st}"/>`;
  const wrapRow = items => `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:6px 14px;margin:6px 0">${items.join("")}</div>`;
  const cap = (txt, inner) => `<div style="text-align:center">${inner}<div style="font-size:14px;margin-top:-2px">${txt}</div></div>`;
  // 위/앞/옆 이름표(회색 상자)
  const tag = txt => `<span style="display:inline-block;background:#888;color:#fff;border-radius:4px;padding:0 8px;font-weight:700;font-size:14px;line-height:22px">${txt}</span>`;
  const tagged = (txt, inner) => `<div style="text-align:center">${tag(txt)}${inner}</div>`;

  // ---------- 평면 칸 그림 ----------
  // rows: 위에서 아래 줄 배열, 각 줄은 칸 값 배열. 값: 0=빈 칸, 1=색칠, 문자열/숫자(>1)=색칠하고 그 글자를 씀, "n"=빈 칸에 글자 없음.
  // opt: cols,rowsN(전체 칸 수; 없으면 rows 크기), cell(한 칸 길이), dash(점선 바탕 칸), fill(색), text(숫자 표시 여부), plain(바탕 점선 없음), frame(바깥 상자)
  function grid(rows, opt) {
    opt = opt || {};
    const R = opt.rowsN || rows.length, C = opt.cols || Math.max(...rows.map(r => r.length)), c = opt.cell || 26;
    const pad = 3, W = C * c + pad * 2, H = R * c + pad * 2, fill = opt.fill || "#b3b3b3";
    let b = "";
    if (opt.dash !== false) {
      for (let i = 0; i <= R; i += 1) b += L(pad, pad + i * c, pad + C * c, pad + i * c, "stroke:#777;stroke-width:.8px;stroke-dasharray:3 2.5");
      for (let j = 0; j <= C; j += 1) b += L(pad + j * c, pad, pad + j * c, pad + R * c, "stroke:#777;stroke-width:.8px;stroke-dasharray:3 2.5");
    }
    rows.forEach((row, i) => row.forEach((v, j) => {
      if (v === 0 || v === "" || v === undefined || v === null) return;
      b += `<rect x="${pad + j * c}" y="${pad + i * c}" width="${c}" height="${c}" style="fill:${fill};stroke:#222;stroke-width:1.2px"/>`;
      if (opt.text) b += T(pad + j * c + c / 2, pad + i * c + c / 2 + 5, v, "middle", Math.round(c * 0.6));
    }));
    return svg(W, H, opt.label || "칸 그림", b, W);
  }
  // 높이 배열(뒤→앞 줄, 왼→오른 칸)에서 세 방향 그림용 칸 값을 만든다
  function viewTop(h) { return h.map(r => r.map(v => (v > 0 ? 1 : 0))); }
  function viewFront(h) { const C = h[0].length, H = Math.max(...h.flat()), out = []; for (let z = H; z >= 1; z -= 1) { const row = []; for (let c = 0; c < C; c += 1) row.push(Math.max(...h.map(r => r[c])) >= z ? 1 : 0); out.push(row); } return out; }
  // 오른쪽 옆에서 볼 때 왼쪽이 앞, 오른쪽이 뒤
  function viewSide(h) { const R = h.length, H = Math.max(...h.flat()), out = []; for (let z = H; z >= 1; z -= 1) { const row = []; for (let r = R - 1; r >= 0; r -= 1) row.push(Math.max(...h[r]) >= z ? 1 : 0); out.push(row); } return out; }

  // ---------- 쌓기나무 입체 그림 (등각) ----------
  // cubes: [행(뒤→앞), 열(왼→오른), 층(0부터)] 목록. 앞(왼쪽 아래)과 옆(오른쪽 아래)에서 본다.
  // opt: s(모서리), color(r,c,z)->"top|left|right" 색 묶음 이름, tags(위·앞·옆 화살표), max(최대 너비), label
  const PAL = {
    n: { top: "#e4e4e4", left: "#b4b4b4", right: "#8a8a8a" },
    lt: { top: "#ffffff", left: "#f1f1f1", right: "#d9d9d9" },
    dk: { top: "#6e6e6e", left: "#4a4a4a", right: "#2c2c2c" },
    gy: { top: "#9a9a9a", left: "#767676", right: "#555555" },
    bk: { top: "#3a3a3a", left: "#1c1c1c", right: "#0a0a0a" }
  };
  function isoCubes(cubes, opt) {
    opt = opt || {};
    const s = opt.s || 26, w = s * (opt.wk || 0.866), hs = s * (opt.hk || 0.5), zs = s * (opt.zk || 1);
    const P = (r, c, z) => [(c - r) * w, (r + c) * hs - z * zs];
    const list = cubes.slice().sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]) || a[2] - b[2]);
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    const upd = p => { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); };
    list.forEach(([r, c, z]) => { upd(P(r, c, z + 1)); upd(P(r + 1, c, z)); upd(P(r, c + 1, z)); upd(P(r + 1, c + 1, z)); upd(P(r + 1, c, z + 1)); upd(P(r + 1, c + 1, z + 1)); upd(P(r, c + 1, z + 1)); });
    const board = opt.board; // [r0,c0,r1,c1] 바닥 판
    if (board) [P(board[0], board[1], 0), P(board[0], board[3], 0), P(board[2], board[3], 0), P(board[2], board[1], 0)].forEach(upd);
    const tg = opt.tags, tgs = tg === true ? "위앞옆" : tg === "front" ? "앞" : tg === "side" ? "옆" : tg === "fs" ? "앞옆" : (tg || "");
    const showTop = tgs.includes("위"), showFront = tgs.includes("앞"), showSide = tgs.includes("옆");
    const padX = tg ? 42 : 8, padT = showTop ? 40 : 8, padB = tg ? 36 : 8;
    const ox = padX - minX, oy = padT - minY;
    const st = "stroke:#222;stroke-width:1px;stroke-linejoin:round;";
    let b = "";
    const mkText = [];
    let mkb = "";
    const sh = p => [p[0] + ox, p[1] + oy];
    if (board) b += poly([P(board[0], board[1], 0), P(board[0], board[3], 0), P(board[2], board[3], 0), P(board[2], board[1], 0)].map(sh), "fill:#f2f2f2;stroke:#777;stroke-width:1px");
    list.forEach(([r, c, z]) => {
      const pal = PAL[(opt.color && opt.color(r, c, z)) || "n"];
      const a = sh(P(r, c, z + 1)), bq = sh(P(r, c + 1, z + 1)), cq = sh(P(r + 1, c + 1, z + 1)), dq = sh(P(r + 1, c, z + 1));
      const c0 = sh(P(r + 1, c + 1, z)), d0 = sh(P(r + 1, c, z)), b0 = sh(P(r, c + 1, z));
      const mk = (opt.marks || []).find(m => m[0] === r && m[1] === c && m[2] === z);
      b += poly([a, bq, cq, dq], `fill:${mk ? "#8a8a8a" : pal.top};${st}`);
      if (mk) { const x = (a[0] + cq[0]) / 2, y = (a[1] + cq[1]) / 2; mkText.push([x, y, mk[3]]); }
      b += poly([dq, cq, c0, d0], `fill:${pal.left};${st}`);
      b += poly([cq, bq, b0, c0], `fill:${pal.right};${st}`);
      if (mk) { mkb += `<circle cx="${f1((a[0] + cq[0]) / 2)}" cy="${f1((a[1] + cq[1]) / 2)}" r="${f1(s * 0.3)}" style="fill:#fff;stroke:#222;stroke-width:1px"/>` + T((a[0] + cq[0]) / 2, (a[1] + cq[1]) / 2 + s * 0.11, mk[3], "middle", s * 0.36); }
    });
    b += mkb;
    const W = maxX - minX + padX * 2 + (opt.padR || 0), H = maxY - minY + padT + padB;
    if (opt.tags) {
      const circ = (x, y, t) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="11" style="fill:#9a9a9a;stroke:#555;stroke-width:1px"/>` + T(x, y + 4.5, t, "middle", 12, ' font-weight="700"');
      const arrow = (x1, y1, x2, y2) => L(x1, y1, x2, y2, "stroke:#222;stroke-width:1.2px;stroke-dasharray:2 2") + `<polygon points="${f1(x2)},${f1(y2)} ${f1(x2 - (x2 - x1) * 0.18 + (y2 - y1) * 0.09)},${f1(y2 - (y2 - y1) * 0.18 - (x2 - x1) * 0.09)} ${f1(x2 - (x2 - x1) * 0.18 - (y2 - y1) * 0.09)},${f1(y2 - (y2 - y1) * 0.18 + (x2 - x1) * 0.09)}" style="fill:#222"/>`;
      const mx = (minX + maxX) / 2 + ox;
      if (showTop) b += circ(mx, 12, "위") + arrow(mx, 24, mx, 36);
      if (showFront) b += circ(12, H - 12, "앞") + arrow(26, H - 20, 44, H - 30);
      if (showSide) b += circ(W - 12, H - 12, "옆") + arrow(W - 26, H - 20, W - 44, H - 30);
    }
    if (opt.extra) b += opt.extra({ P: (r, c, z) => sh(P(r, c, z)), s, W, H });
    return svg(W, H, opt.label || "쌓기나무로 쌓은 모양", b, Math.min(opt.max || 320, W * 1.25));
  }
  const heightsToCubes = h => { const out = []; h.forEach((row, r) => row.forEach((v, c) => { for (let z = 0; z < v; z += 1) out.push([r, c, z]); })); return out; };
  const iso = (h, opt) => isoCubes(heightsToCubes(h), opt);
  // 위·앞·옆에서 본 모양 세 그림(정답용)
  const views = (h, names) => wrapRow((names || ["위", "앞", "옆"]).map(n => {
    const rows = n === "위" ? viewTop(h) : n === "앞" ? viewFront(h) : viewSide(h);
    return tagged(n, grid(rows, { text: false, label: n + "에서 본 모양" }));
  }));
  // 빈 칸 그림 틀(문제용)
  const blank = (n, cols, rows, cell) => tagged(n, grid([], { cols, rowsN: rows, cell, label: n + "에서 본 모양을 그리는 칸" }));
  // 쌓기나무 모양 번호 칸(숫자가 적힌 위에서 본 모양)
  const numgrid = (rows, opt) => grid(rows.map(r => r.map(v => (v ? v : 0))), Object.assign({ text: true, fill: "#bdbdbd", dash: false }, opt || {}));
  // 위에서 본 모양의 숫자(높이)로 바깥 면 수를 센다: 바닥 포함 여부
  const countFaces = (H, bottom) => {
    const R = H.length, C = H[0].length, out = [0, 0, 0, 0, 0, 0, 0];
    const h = (r, c) => (r >= 0 && r < R && c >= 0 && c < C ? H[r][c] : 0);
    for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) for (let z = 0; z < H[r][c]; z += 1) {
      let n = 0;
      if (z === 0 && bottom) n += 1;
      if (z === H[r][c] - 1) n += 1;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { if (h(r + dr, c + dc) <= z) n += 1; });
      out[n] += 1;
    }
    return out;
  };
  const padTop = (rows, n) => { const C = rows[0].length, out = rows.slice(); while (out.length < n) out.unshift(new Array(C).fill(0)); return out; };
  const padLeft = (rows, n) => rows.map(r => r.concat(new Array(Math.max(0, n - r.length)).fill(0)));
  const tbl = (head, body) => `<table style="border-collapse:collapse;margin:8px auto;text-align:center"><tr>${head.map(h => `<td style="border:1px solid #222;width:34px;height:28px">${h}</td>`).join("")}</tr><tr>${body.map(h => `<td style="border:1px solid #222;width:34px;height:28px">${h}</td>`).join("")}</tr></table>`;
  const lattice = (W, H, s) => {
    let b = ""; const w = s * 0.866, hs = s * 0.5, st = "stroke:#555;stroke-width:.8px";
    for (let k = -Math.ceil(H / hs); k * w * 2 < W + H * 2; k += 1) {
      b += L(k * w * 2, 0, k * w * 2 + (H / hs) * w, H, st) + L(k * w * 2, 0, k * w * 2 - (H / hs) * w, H, st);
    }
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;height:auto;display:block;margin:8px auto;border:1px solid #555;border-radius:8px;background:#fff" role="img" aria-label="쌓기나무를 그리는 점 눈금 칸" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="lc"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#lc)">${b}</g></svg>`;
  };


  // ================= 2차 작업(2026-12-16): 보류 문항 재작업용 도우미 =================
  PAL.wh = { top: "#ffffff", left: "#ffffff", right: "#ffffff" };
  PAL.lt2 = { top: "#f6f6f6", left: "#a9a9a9", right: "#8c8c8c" };
  PAL.dk2 = { top: "#6a6a6a", left: "#3c3c3c", right: "#222222" };
  // 직육면체(왼쪽 면 가로 L칸, 오른쪽 면 가로 W칸, 높이 H칸) 등각 그림. 왼쪽 면=앞쪽, 오른쪽 면=옆쪽.
  // o: c(한 칸), fill{top,left,right}, grid(면마다 칸 선, 기본 true), dash(선을 점선으로), shade{top:[[x,y]],left:[[x,위에서 몇째 줄]],right:[[y,위에서 몇째 줄]]},
  //    shadeFill, cut[[[x,y,z],[x,y,z]]...](자른 선), labels[{p,t,dx,dy,dot}], stroke, front(가장 앞 세로 모서리를 굵은 실선으로)
  function box3(L, W, H, o) {
    o = o || {};
    const c = o.c || 28, w = c * 0.866, hs = c * 0.5, s = c;
    const P = (x, y, z) => [(x + y) * w, (x - y) * hs - z * s];
    const fill = Object.assign({ top: "#fff", left: "#fff", right: "#fff" }, o.fill || {});
    const stroke = o.stroke || "#222";
    const dash = o.dash ? "stroke-dasharray:3 2.5;" : "";
    const gridSt = `stroke:${o.gridStroke || stroke};stroke-width:${o.gridW || 0.8}px;${dash}`;
    const edgeSt = `stroke:${stroke};stroke-width:${o.edgeW || 1.4}px;stroke-linejoin:round;${dash}`;
    const pts = [P(0, 0, H), P(L, 0, H), P(L, W, H), P(0, W, H), P(0, 0, 0), P(L, 0, 0), P(L, W, 0)];
    const labels = o.labels || [];
    let minX = Math.min(...pts.map(q => q[0])), maxX = Math.max(...pts.map(q => q[0]));
    let minY = Math.min(...pts.map(q => q[1])), maxY = Math.max(...pts.map(q => q[1]));
    labels.forEach(l => { const q = P(...l.p); minX = Math.min(minX, q[0] + (l.dx || 0) - 12); maxX = Math.max(maxX, q[0] + (l.dx || 0) + 12); minY = Math.min(minY, q[1] + (l.dy || 0) - 14); maxY = Math.max(maxY, q[1] + (l.dy || 0) + 8); });
    const pad = 6, ox = pad - minX, oy = pad - minY;
    const S = (x, y, z) => { const q = P(x, y, z); return [q[0] + ox, q[1] + oy]; };
    let b = "";
    const face = (arr, f) => poly(arr, `fill:${f};${edgeSt}`);
    const sh = o.shade || {}, shf = o.shadeFill || "#6e6e6e";
    // 윗면
    b += face([S(0, 0, H), S(L, 0, H), S(L, W, H), S(0, W, H)], fill.top);
    (sh.top || []).forEach(([x, y]) => { b += poly([S(x, y, H), S(x + 1, y, H), S(x + 1, y + 1, H), S(x, y + 1, H)], `fill:${shf};stroke:none`); });
    // 왼쪽 면
    b += face([S(0, 0, H), S(L, 0, H), S(L, 0, 0), S(0, 0, 0)], fill.left);
    (sh.left || []).forEach(([x, r]) => { b += poly([S(x, 0, H - r), S(x + 1, 0, H - r), S(x + 1, 0, H - r - 1), S(x, 0, H - r - 1)], `fill:${shf};stroke:none`); });
    // 오른쪽 면
    b += face([S(L, 0, H), S(L, W, H), S(L, W, 0), S(L, 0, 0)], fill.right);
    (sh.right || []).forEach(([y, r]) => { b += poly([S(L, y, H - r), S(L, y + 1, H - r), S(L, y + 1, H - r - 1), S(L, y, H - r - 1)], `fill:${shf};stroke:none`); });
    if (o.grid !== false) {
      for (let i = 1; i < L; i += 1) { b += L_(S(i, 0, H), S(i, W, H), gridSt) + L_(S(i, 0, H), S(i, 0, 0), gridSt); }
      for (let j = 1; j < W; j += 1) { b += L_(S(0, j, H), S(L, j, H), gridSt) + L_(S(L, j, H), S(L, j, 0), gridSt); }
      for (let k = 1; k < H; k += 1) { b += L_(S(0, 0, k), S(L, 0, k), gridSt) + L_(S(L, 0, k), S(L, W, k), gridSt); }
    }
    // 겉선 다시 그리기(칸 색 위)
    b += `<polyline points="${[S(0, 0, H), S(L, 0, H), S(L, W, H)].map(q => f1(q[0]) + "," + f1(q[1])).join(" ")}" style="fill:none;${edgeSt}"/>`;
    b += L_(S(L, 0, H), S(L, 0, 0), `stroke:${stroke};stroke-width:${o.frontW || 1.6}px;`);
    (o.cut || []).forEach(([p1, p2]) => { b += L_(S(...p1), S(...p2), `stroke:${o.cutStroke || "#222"};stroke-width:${o.cutW || 1.3}px;`); });
    labels.forEach(l => {
      const q = S(...l.p);
      if (l.dot) b += `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="2.6" style="fill:#111"/>`;
      b += T(q[0] + (l.dx || 0), q[1] + (l.dy || 0), l.t, "middle", l.size || 14);
    });
    const Wd = maxX - minX + pad * 2, Ht = maxY - minY + pad * 2;
    return svg(Wd, Ht, o.label || "쌓기나무로 쌓은 직육면체", b, o.max || Math.round(Wd * 1.1));
  }
  function L_(a, b2, st) { return `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b2[0])}" y2="${f1(b2[1])}" style="${st}"/>`; }

  const PROMPTS = {"1": "다음은 쌓기나무 10개로 만든 모양이다. 위에서 본 모양을 그려 보아라.", "2": "위에서 본 모양의 각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 앞과 옆에서 본 모양을 각각 그리세요.", "3": "오른쪽 그림은 쌓기나무 12개로 만든 모양이다. 앞과 옆에서 본 모양을 각각 그려 보아라.", "4": "위, 앞, 옆에서 본 모양이 각각 다음과 같을 때 쌓기나무의 모양을 그려 보아라.", "5": "오른쪽 그림은 쌓기나무 10개로 만든 모양이다. ①, ②, ③ 위에 쌓기나무를 각각 1개씩 더 쌓았을 때 옆에서 본 모양을 그려 보아라.", "6": "쌓기나무 12개로 만든 모양을 위, 옆에서 본 모양이다. 앞에서 본 모양을 그려 보아라.", "7": "보기는 위에서 본 모양이 오른쪽 그림과 같도록 쌓기나무로 쌓은 모양을 앞에서 본 것이다. 위에서 본 모양 위의 ①번의 자리에 알맞은 수를 구하세요.", "8": "오른쪽 모양은 쌓기나무로 만든 모양이다. 앞과 옆에서 본 모양을 각각 그려 보아라.", "9": "오른쪽 그림은 쌓기나무 15개로 만든 모양이다. ①, ②, ③ 3개의 쌓기나무를 빼냈을 때, 위와 옆에서 본 모양을 각각 그리세요.", "10": "쌓기나무 40개를 오른쪽 그림과 같이 쌓았다. 이 도형을 앞, 옆에서 본 모양을 그려 보아라.", "11": "다음 쌓기나무를 쌓아 만든 모양을 보고 위, 앞, 옆에서 본 모양을 각각 그리세요.", "12": "오른쪽 그림에서 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 위, 앞, 옆에서 본 모양을 그리세요.", "13": "다음 그림에서 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 앞, 옆에서 본 모양을 각각 그리세요.", "14": "다음 쌓기나무 12개로 쌓은 모양을 보고 위, 앞, 옆에서 본 모양을 각각 그리세요.", "15": "오른쪽 그림은 쌓기나무 12개로 쌓은 모양이다. 색칠한 쌓기나무 3개를 빼내었을 때 위, 앞, 옆에서 본 모양을 각각 그리세요.", "16": "쌓기나무 15개를 이용하여 오른쪽 그림과 같은 모양을 만들었다. 위, 앞, 옆에서 본 모양을 각각 그려 보아라.", "17": "각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 앞과 옆에서 본 모양을 각각 그리세요.", "18": "안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 오른쪽 모양은 ㉠, ㉡, ㉢, ㉣ 중 어느 방향에서 본 모양인가?", "19": "다음과 같은 모양으로 쌓기나무를 쌓았을 때, 3층에 쌓인 쌓기나무를 모두 빼낸 모양의 옆에서 본 모양을 그리세요.", "20": "안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 색칠한 자리마다 쌓기나무를 2개씩 빼내었을 때 앞, 옆에서 본 모양을 각각 그리세요.", "21": "쌓기나무로 쌓은 오른쪽 모양을 보고 위, 앞, 옆에서 본 모양을 각각 그려 보아라.", "22": "쌓기나무 10개로 쌓은 모양에 빗금 친 쌓기나무 2개를 뺀 후 위, 앞, 옆에서 본 모양을 각각 그리세요.", "23": "쌓기나무 9개로 만든 모양이다. ㉠의 자리에 쌓기나무를 3개 더 쌓았을 때 앞에서 본 모양을 그리세요.", "24": "안의 수는 그곳에 쌓아 올릴 쌓기나무의 개수이다. 완성된 모양의 앞, 옆에서 본 모양을 각각 그리세요.", "25": "쌓기나무 12개로 쌓은 모양을 위와 앞에서 본 모양이다. 이 모양을 오른쪽 옆에서 본 모양을 빈 곳에 그리세요.", "26": "오른쪽 모양에서 쌓기나무 한 개를 빼내어도 앞과 옆에서 본 모양이 모두 변하지 않게 하려고 한다. 어느 쌓기나무를 빼내야 하는지 찾아 기호를 쓰세요.", "27": "쌓기나무 8개로 쌓은 모양을 위와 앞에서 본 그림이다. 옆에서 본 모양을 그리세요.", "28": "쌓기나무의 개수가 가장 많은 것과 가장 적은 것의 차는 몇 개인가?", "29": "오른쪽 그림에서 안의 숫자는 그 곳에 쌓아 올릴 쌓기나무의 개수이다. 완성된 모양을 옆에서 볼 때 보이지 않는 쌓기나무의 개수를 구하세요.", "30": "쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 모양이다. 이 모양을 만드는 데 사용된 쌓기나무는 모두 몇 개인가?", "31": "현주는 쌓기나무 18개로 오른쪽 모양을 만들었다. 사용하고 남은 쌓기나무는 몇 개인가?", "32": "위, 앞, 옆에서 본 모양이 각각 다음과 같은 모양이 되도록 만들 때 필요한 쌓기나무의 개수를 구하세요.", "33": "다음은 쌓기나무 15개로 쌓은 모양을 위, 앞, 옆에서 본 모양을 그린 것이다. 쌓은 모양을 앞에서 볼 때, 보이지 않는 쌓기나무는 몇 개인가?", "34": "다음은 쌓기나무를 쌓아 올린 모양을 위, 앞, 옆에서 본 그림이다. 쌓기나무는 모두 몇 개를 사용하였는가?", "35": "쌓기나무를 위, 앞, 오른쪽 옆에서 본 그림이다. ★표한 자리에 쌓인 쌓기나무는 몇 개인가?", "36": "오른쪽 쌓기나무 모양에 쌓기나무를 더 쌓아서 정육면체 모양을 만들려고 한다. 가장 작은 정육면체 모양을 만들 때 더 필요한 쌓기나무는 몇 개인가?", "37": "오른쪽 그림과 같은 모양에 쌓기나무를 더 쌓아서 가장 작은 정육면체를 만들려고 한다. 더 필요한 쌓기나무는 몇 개인가?", "38": "다음과 같은 규칙으로 쌓기나무를 쌓으려고 한다. 여덟째 번 모양을 쌓는 데 필요한 쌓기나무는 모두 몇 개인가?", "39": "오른쪽 그림에서 각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 앞, 옆에서 보았을 때 보이는 쌓기나무는 각각 몇 개인지 구하세요.", "40": "오른쪽 모양은 쌓기나무 15개로 쌓은 것이다. ★표한 자리에 쌓인 쌓기나무는 몇 개인가?", "41": "다음 그림에서 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 가의 3층과 나의 3층에 쌓인 쌓기나무 수의 차는 몇 개인지 구하세요.", "42": "가와 나의 2층에 있는 쌓기나무 개수의 합을 구하세요.", "43": "다음 그림에서 안의 수는 쌓아 올린 쌓기나무의 개수이다. 가와 나의 2층에 있는 쌓기나무 개수의 합은 몇 개인가?", "44": "다음 그림에서 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 전체 쌓기나무의 수에서 1층과 2층에 쌓인 쌓기나무의 수를 빼면 몇 개 남는가?", "45": "오른쪽과 같은 규칙으로 1층부터 6층까지 쌓기나무를 쌓았다. 사용한 쌓기나무는 모두 몇 개인가?", "46": "왼쪽 그림과 같은 정육면체 모양에서 쌓기나무 몇 개를 빼내었더니 오른쪽과 같은 모양이 되었다. 빼낸 쌓기나무는 몇 개인가?", "47": "각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 전체 모양을 앞에서 봤을 때 보이는 쌓기나무는 몇 개인가?", "48": "쌓기나무로 쌓은 모양을 위, 앞, 오른쪽 옆에서 본 모양이 모두 오른쪽과 같을 때, 쌓은 쌓기나무는 모두 몇 개인가?", "49": "위와 오른쪽 옆에서 본 모양이 다음과 같을 때 쌓기나무는 가장 많게 몇 개, 가장 적게 몇 개가 필요한가?", "50": "보이는 쌓기나무의 수와 실제 쌓기나무의 수가 다를 수 있는 것을 찾아 기호를 쓰세요.", "51": "위, 앞, 옆에서 본 모양이 다음과 같은 쌓기나무 모양을 만들려고 한다. 쌓기나무를 최대로 사용할 때 필요한 쌓기나무는 몇 개인가?", "52": "쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 그림이다. 쌓기나무는 최소 몇 개이고, 최대 몇 개가 사용되었는가?", "53": "쌓기나무 7개를 쌓아서 다음 조건을 모두 만족하는 모양을 만들려고 합니다. 조건에 맞게 쌓을 수 있는 모양은 몇 가지인가?", "54": "위, 앞, 옆에서 본 모양이 다음과 같이 되도록 쌓을 때, 필요한 쌓기나무는 최대 몇 개인가?", "55": "오른쪽과 같이 쌓을 때 필요한 쌓기나무는 적어도 몇 개인가?", "56": "쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 모양이 각각 다음과 같다. 옆에서 본 모양이 왼쪽일 경우와 오른쪽일 경우 각각 사용된 쌓기나무의 수는 최대 몇 개씩인지 구하세요.", "57": "보기의 설명대로 쌓기나무를 쌓아 만들 수 있는 모양은 모두 몇 가지인가?", "58": "쌓기나무로 쌓아놓은 모양을 위, 앞, 옆에서 본 그림이다. 쌓기나무가 가장 많은 경우와 가장 적은 경우의 쌓기나무 개수의 차들 구하세요.", "59": "앞, 옆(오른쪽)에서 본 모양이 다음과 같이 되도록 쌓을 때, 필요한 쌓기나무는 최대 몇 개이고, 최소 몇 개인가?", "60": "쌓기나무로 쌓은 모양을 앞과 옆에서 본 모양이 다음과 같다. 위에서 본 모양이 정사각형일 때, 이 모양을 만들기 위해 필요한 쌓기나무는 최소한 몇 개인지 구하세요.", "61": "위, 앞, 옆에서 본 모양이 다음 그림과 같이 되도록 쌓기나무를 쌓을 때, 개수가 가장 많을 때와 가장 적을 때를 각각 구하세요.", "62": "오른쪽 모양과 같이 쌓기 위해 필요한 쌓기나무가 가장 많은 경우와 가장 적은 경우의 쌓기나무 수의 차는 몇 개인가?", "63": "위와 앞에서 본 모양이 다음과 같도록 쌓기나무를 쌓으려고 한다. 쌓기나무를 가장 많이 사용할 때와 가장 적게 사용할 때의 쌓기나무 수의 차는 몇 개인가?", "64": "위, 앞, 옆에서 본 모양이 오른쪽과 같도록 쌓기나무를 쌓으려고 한다. 모두 몇 가지를 만들 수 있는가?", "65": "앞과 오른쪽 옆에서 본 모양이 다음과 같도록 쌓기나무를 쌓으려고 한다. 쌓기나무를 가장 많이 사용할 때와 가장 적게 사용할 때의 쌓기나무 수의 차는 몇 개인가?", "66": "쌓기나무 10개를 쌓아서 가장 높은 층이 4층인 모양을 만들려고 한다. 위에서 본 모양이 오른쪽 그림과 같이 되도록 쌓는 모든 방법의 수를 구하세요.", "67": "다음 쌓기나무 모양에서 뒤쪽에 쌓인 쌓기나무는 보이지 않을 수 있다. 쌓기나무가 가장 적게 사용될 때와 가장 많이 사용될 때 쌓기나무는 각각 몇 개인지 구하세요.", "68": "[그림 1]은 한 모서리의 길이가 1cm인 작은 정육면체를 쌓아서 한 모서리의 길이가 8cm인 정육면체를 만든 것이다. [그림 1]의 정육면체를 [그림 2]와 같이 색칠한 면으로 잘랐을 때, 잘려진 작은 정육면체는 모두 몇 개인가?", "69": "다음 그림과 같이 쌓기나무 16개를 직육면체 모양으로 쌓았다. 가, 나, 다 세 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무는 몇 개인가?", "70": "쌓기나무 5개를 쌓아서 오른쪽과 같은 모양을 만들었다. 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 뒤집을 수 없고 돌려서 같은 모양은 한 가지로 센다.)", "71": "오른쪽 모양에 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가?", "72": "쌓기나무 5개를 쌓아서 다음과 같은 모양을 만들었다. 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가?", "73": "크기가 같은 두 가지 색의 정육면체 모양의 쌓기나무가 있다. 다음과 같이 쌓아 놓고 점 가, 나, 다, 라를 지나는 평면으로 잘랐을 때, 어두운 색 쌓기나무 중에서 잘린 면이 있는 쌓기나무는 모두 몇 개인가?", "74": "오른쪽 그림과 같이 쌓기나무 125개로 큰 정육면체를 만들었다. 겉면에 검은색 쌓기나무가 있는 줄의 쌓기나무는 반대편 끝까지 모두 검은색이다. 125개의 쌓기나무 중 검은색 쌓기나무는 모두 몇 개인가?", "75": "쌓기나무로 만든 다음 직육면체에서 색칠된 쌓기나무를 반대편까지 뚫어 덜어 내었다. 남아 있는 쌓기나무는 모두 몇 개인가?", "76": "쌓기나무를 쌓아 다음과 같은 직육면체 모양을 만들었다. 색칠된 쌓기나무 7개와 면이 맞닿아 있는 쌓기나무는 모두 몇 개인가?", "77": "쌓기나무 64개를 사용하여 다음과 같이 정육면체 모양을 만들었다. 색칠된 10개의 면에서 반대쪽 면 끝까지 구멍을 뚫는다면 구멍이 뚫린 쌓기나무는 모두 몇 개인지 구하세요.", "78": "작은 정육면체 모양의 쌓기나무 125개를 쌓아서 큰 정육면체를 만들었다. 두 가지 색의 쌓기나무를 다음과 같이 번갈아 가며 쌓았을 때, 125개의 쌓기나무 중에서 어두운 색 쌓기나무가 아닌 것은 모두 몇 개인가?", "79": "Jump 정육면체 모양의 36개의 투명한 유리 상자로 다음과 같이 직육면체를 만들었다. 직사각형 CFGD의 정면에서 보았을 때 보이는 모양을 그려 보아라.", "80": "쌓기나무 6개를 쌓아서 오른쪽과 같은 모양을 만들었다. 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가?", "81": "쌓기나무 5개를 쌓아서 오른쪽과 같은 모양을 만들었다. 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가?", "82": "은찬이는 크기가 같은 정육면체 모양의 블록 42개로 다음과 같은 모양을 만들었다. 모양을 고정시키기 위해 블록의 두 면이 맞닿는 부분에 양면테이프를 한 장씩 붙이려고 한다. 양면테이프는 모두 몇 장 필요한가?", "83": "오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥면을 포함한 모든 면에 초록색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈칸에 알맞은 수를 써넣어라.", "84": "오른쪽 그림과 같이 정육면체 모양으로 쌓기나무를 쌓고, 바깥쪽 면에 페인트를 칠하였다. 2개의 면이 칠해진 쌓기나무와 한 면도 색칠되지 않은 쌓기나무 개수의 차를 구하세요.", "85": "한 모서리가 3cm인 쌓기나무를 쌓아서 한 모서리가 18cm인 정육면체 모양을 만들었다. 만들어진 정육면체의 모든 면에 페인트를 칠했을 때, 2개의 면만 칠해진 쌓기나무에서 색칠된 면의 넓이는 모두 몇 cm2인지 구하세요.", "86": "쌓기나무 8개로 오른쪽과 같은 모양을 만든 후, 바닥면을 포함한 모든 겉면에 색칠을 하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.", "87": "쌓기나무 8개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 4개인 쌓기나무는 모두 몇 개인가?", "88": "쌓기나무 15개로 오른쪽과 같은 모양을 만들었다. 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "89": "오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥 면을 포함한 모든 면에 색을 칠하였다. 색칠된 면의 수가 2개인 쌓기나무는 모두 몇 개인가?", "90": "오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥면을 포함한 모든 면에 색을 칠하였다. 색칠된 면의 수가 1개인 쌓기나무는 모두 몇 개인가?", "91": "오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥 면을 포함한 모든 면에 색을 칠하였다. 색칠된 면의 수가 2개인 쌓기나무와 0개인 쌓기나무는 각각 몇 개인가?", "92": "다음 그림과 같이 쌓기나무를 직육면체 모양 가, 나, 다로 쌓은 후, 각 도형을 바닥 면을 포함한 모든 면에 색을 칠하였다. 이때, 색칠된 면이 2개인 쌓기나무의 개수를 가, 나, 다 각각 써 보아라.", "93": "다음 그림과 같이 쌓기나무를 직육면체 모양 가, 나로 쌓은 후, 각 도형을 바닥 면을 포함한 모든 면에 색을 칠하였다. 이때, 가, 나 중에서 색칠된 면이 0개인 쌓기나무는 어느 쪽이 몇 개 더 많은가?", "94": "오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥 면을 포함한 모든 면에 색을 칠하였다. 색칠된 면의 수가 1개인 쌓기나무는 몇 개인가?", "95": "쌓기나무 10개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 2개인 쌓기나무는 모두 몇 개인가?", "96": "쌓기나무 12개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 3개인 쌓기나무는 모두 몇 개인가?", "97": "오른쪽 그림과 같이 쌓기나무 60개를 사용하여 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "98": "한 모서리가 4cm인 정육면체 모양의 쌓기나무를 사용하여 안에 있는 수만큼 쌓기나무를 쌓았다. 쌓기나무로 쌓은 모양의 겉면에 페인트를 칠했다면 페인트를 칠한 면의 넓이는 모두 얼마인가? (단, 바닥에 닿는 면도 페인트를 칠한다.)", "99": "오른쪽 그림은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양으로, 각 칸의 숫자는 그 칸에 쌓아 올린 쌓기나무의 개수이다. 이 쌓기나무 모양의 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "100": "쌓기나무 15개로 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "101": "쌓기나무 11개로 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "102": "쌓기나무 9개 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "103": "쌓기나무 10개 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 3개인 쌓기나무의 개수를 구하세요.", "104": "쌓기나무 24개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "105": "오른쪽 그림과 같이 13개의 쌓기나무를 쌓은 후, 바닥 면을 포함한 모든 면에 파란색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈칸에 알맞은 수를 써넣어라.", "106": "쌓기나무 13개로 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 4개인 쌓기나무의 개수를 구하세요.", "107": "쌓기나무 9개를 이용하여 오른쪽과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "108": "쌓기나무 15개를 이용하여 오른쪽과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "109": "다음 그림은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양으로, 각 칸의 숫자는 그 칸에 쌓아 올린 쌓기나무의 개수이다. 이 쌓기나무 모양의 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 3개인 쌓기나무는 몇 개인가?"};
  // ---------- 항목 등록 ----------
  const E = (no, pdf, name, prompt, answer, solution, extra) => {
    R[`6-2i-u3-p${pdf}-practice-${no}`] = Object.assign({ unit: 3, pdfPage: pdf, printedPage: pdf + 6, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, prompt, answer, solution }, extra || {});
  };
  const COPY = (no, pdf, name, copyOf) => {
    R[`6-2i-u3-p${pdf}-practice-${no}`] = { unit: 3, pdfPage: pdf, printedPage: pdf + 6, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, copyOf };
  };
  const HOLD = (no, pdf, name, prompt, extra) => {
    R[`6-2i-u3-p${pdf}-practice-${no}`] = Object.assign({ unit: 3, pdfPage: pdf, printedPage: pdf + 6, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, prompt: prompt || PROMPTS[no], hold: true }, extra || {});
  };
  // ---------- 이 파일의 도우미 ----------
  const sumH = H => H.flat().reduce((a, b) => a + b, 0);
  const maxH = H => Math.max(...H.flat());
  const colMax = H => H[0].map((_, c) => Math.max(...H.map(r => r[c])));
  const rowMax = H => H.map(r => Math.max(...r));
  // 칸 모양(0/1 줄 배열)을 n×m 칸 틀의 (r0,c0) 위치에 놓는다. align: 모양을 틀 안에서 맞출 자리
  const place = (shape, rowsN, cols, r0, c0) => { const out = Array.from({ length: rowsN }, () => new Array(cols).fill(0)); shape.forEach((row, i) => row.forEach((v, j) => { if (v) out[r0 + i][c0 + j] = v; })); return out; };
  const gridBox = (rows, cols, rowsN, cell, label, extra) => grid(rows, Object.assign({ cols, rowsN, cell: cell || 26, label }, extra || {}));
  const gridFill = (shape, cols, rowsN, r0, c0, cell, label, extra) => gridBox(place(shape, rowsN, cols, r0, c0), cols, rowsN, cell, label, extra);
  const blankBox = (name, cols, rowsN, cell) => tagged(name, gridBox([], cols, rowsN, cell, name + "에서 본 모양을 그리는 칸"));
  // 위·앞·옆(오른쪽) 정답 그림: n칸 정사각 틀. 위는 틀의 위쪽 왼쪽, 앞·옆은 틀의 아래쪽 왼쪽에 맞춘다
  const viewShapes = H => ({ 위: viewTop(H), 앞: viewFront(H), 옆: viewSide(H) });
  const answerViews = (H, names, cols, rowsN, cell) => {
    const sh = viewShapes(H);
    return wrapRow(names.map(n => {
      const s = sh[n], r0 = n === "위" ? 0 : rowsN - s.length;
      return tagged(n, gridFill(s, cols, rowsN, r0, 0, cell || 26, n + "에서 본 모양"));
    }));
  };
  const blankViews = (names, cols, rowsN, cell) => wrapRow(names.map(n => blankBox(n, cols, rowsN, cell)));
  const textTop = H => { const cells = H.flat().filter(v => v > 0).length; return `쌓기나무가 놓인 ${cells}칸`; };
  const textFront = H => `왼쪽부터 ${colMax(H).join("개, ")}개`;
  const textSide = H => `왼쪽부터 ${viewSideHeights(H).join("개, ")}개`;
  // 오른쪽 옆에서 볼 때 왼쪽이 앞: 앞쪽 줄부터
  const viewSideHeights = H => rowMax(H).slice().reverse();
  // 숫자가 적힌 칸 그림(위에서 본 모양의 칸마다 쌓은 개수). rows: 0 이면 빈 칸. opt.tags {top,right,bottom,left}: 방향 이름표 동그라미, opt.shade: 회색 칸 "행,열" 모음
  const numView = (rows, opt) => {
    opt = opt || {};
    const R = rows.length, C = Math.max(...rows.map(r => r.length)), c = opt.cell || 30, m = 30, W = C * c + m * 2 + 4, Hh = R * c + m * 2 + 4, x0 = m + 2, y0 = m + 2;
    let b = "";
    rows.forEach((row, i) => row.forEach((v, j) => {
      if (v === 0 || v === "" || v === undefined || v === null) return;
      const sh = opt.shade && opt.shade.has(`${i},${j}`);
      b += `<rect x="${x0 + j * c}" y="${y0 + i * c}" width="${c}" height="${c}" style="fill:${sh ? "#b3b3b3" : "#fff"};stroke:#222;stroke-width:1.2px"/>` + T(x0 + j * c + c / 2, y0 + i * c + c / 2 + 6, v, "middle", Math.round(c * 0.58));
    }));
    const circ = (x, y, t) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="11" style="fill:#9a9a9a;stroke:#555;stroke-width:1px"/>` + T(x, y + 4.5, t, "middle", 12, ' font-weight="700"');
    const tg = opt.tags || {};
    if (tg.top) b += circ(x0 + C * c / 2, 13, tg.top);
    if (tg.bottom) b += circ(x0 + C * c / 2, Hh - 13, tg.bottom);
    if (tg.right) b += circ(W - 13, y0 + R * c / 2, tg.right);
    if (tg.left) b += circ(13, y0 + R * c / 2, tg.left);
    return svg(W, Hh, opt.label || "쌓은 개수를 쓴 칸 그림", b, opt.max || W * 1.25);
  };
  // 보이는 면 수(바닥 포함)별 쌓기나무 수: 인덱스 = 칠해진 면의 수
  const paintCounts = (H, bottom) => {
    const R = H.length, C = H[0].length, out = [0, 0, 0, 0, 0, 0, 0];
    const h = (r, c) => (r >= 0 && r < R && c >= 0 && c < C ? H[r][c] : 0);
    for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) for (let z = 0; z < H[r][c]; z += 1) {
      let n = 0;
      if (z === 0 && bottom) n += 1;
      if (z === H[r][c] - 1) n += 1;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { if (h(r + dr, c + dc) <= z) n += 1; });
      out[n] += 1;
    }
    return out;
  };
  // 겉넓이(칸 수): 위·아래 + 옆면
  const surfaceFaces = H => { const pc = paintCounts(H, true); return pc.reduce((a, v, i) => a + v * i, 0); };
  // 위에서 본 칸 모양(cells: [행,열])과 앞·옆(오른쪽, 왼쪽이 앞쪽) 높이 목록으로 쌓기나무 수의 최솟값·최댓값을 구한다.
  // fm: 열마다 앞에서 본 높이(없으면 null), sm: 앞쪽 줄부터 옆에서 본 높이(없으면 null)
  const bounds = (cells, fm, sm) => {
    const R = Math.max(...cells.map(c => c[0])) + 1;
    const colMaxLimit = c => (fm ? fm[c] : 99), rowMaxLimit = r => (sm ? sm[R - 1 - r] : 99);
    let lo = 1e9, hi = -1;
    const vals = new Array(cells.length).fill(1), ranges = cells.map(([r, c]) => Math.min(colMaxLimit(c), rowMaxLimit(r)));
    const rec = i => {
      if (i === cells.length) {
        const cm = {}, rm = {};
        cells.forEach(([r, c], k) => { cm[c] = Math.max(cm[c] || 0, vals[k]); rm[r] = Math.max(rm[r] || 0, vals[k]); });
        if (fm && Object.keys(cm).some(c => cm[c] !== fm[c])) return;
        if (sm && Object.keys(rm).some(r => rm[r] !== sm[R - 1 - r])) return;
        const s = vals.reduce((a, b) => a + b, 0); lo = Math.min(lo, s); hi = Math.max(hi, s); return;
      }
      for (let v = 1; v <= ranges[i]; v += 1) { vals[i] = v; rec(i + 1); }
    };
    rec(0);
    return { min: lo, max: hi };
  };
  const rowsFromHeights = (hs, H) => Array.from({ length: H }, (_, i) => hs.map(v => (v >= H - i ? 1 : 0)));
  const cellRows = (cells, R, C) => { const out = Array.from({ length: R }, () => new Array(C).fill(0)); cells.forEach(([r, c]) => { out[r][c] = 1; }); return out; };
  // 위·앞·옆 칸 그림(문제 그림): cells, 앞 높이, 옆 높이, 칸 수 n×n
  const silFig = (name, rows, cols, rowsN, r0, c0, cell) => tagged(name, gridFill(rows, cols, rowsN, r0, c0, cell || 24, name + "에서 본 모양", { dash: false }));
  const silTrio = (cells, R, C, fm, sm, n, offs) => {
    const hF = Math.max(...fm), hS = Math.max(...sm);
    const o = offs || { top: [0, 0], front: [n - hF, 0], side: [n - hS, 0] };
    return wrapRow([silFig("위", cellRows(cells, R, C), n, n, o.top[0], o.top[1]), silFig("앞", rowsFromHeights(fm, hF), n, n, o.front[0], o.front[1]), silFig("옆", rowsFromHeights(sm, hS), n, n, o.side[0], o.side[1])]);
  };
  // 열거: cells=[[행,열]...](놓일 수 있는 칸), fm=열별 앞 높이(없으면 null), sm=앞쪽 줄부터의 옆 높이(없으면 null)
  // mustFill=true 이면 칸마다 1개 이상. 반환: {min,max,count}
  const solveV = (cells, R, C, fm, sm, mustFill) => {
    const lim = ([r, c]) => Math.min(fm ? fm[c] : 9, sm ? sm[R - 1 - r] : 9);
    const vals = new Array(cells.length).fill(0);
    let lo = 1e9, hi = -1, cnt = 0;
    const rec = i => {
      if (i === cells.length) {
        const cm = new Array(C).fill(0), rm = new Array(R).fill(0);
        cells.forEach(([r, c], k) => { cm[c] = Math.max(cm[c], vals[k]); rm[r] = Math.max(rm[r], vals[k]); });
        if (fm && fm.some((v, c) => cm[c] !== v)) return;
        if (sm && sm.some((v, k) => rm[R - 1 - k] !== v)) return;
        const s = vals.reduce((a, b) => a + b, 0); lo = Math.min(lo, s); hi = Math.max(hi, s); cnt += 1; return;
      }
      for (let v = mustFill ? 1 : 0; v <= lim(cells[i]); v += 1) { vals[i] = v; rec(i + 1); }
    };
    rec(0);
    return { min: lo, max: hi, count: cnt };
  };
  const allCells = (R, C) => { const o = []; for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) o.push([r, c]); return o; };
  const capt = (t, html) => `<div style="display:inline-block;vertical-align:top;margin:0 8px 6px 0"><div style="font-weight:400;margin-bottom:4px">${t}</div>${html}</div>`;
  const heightFig = (name, hs, n, cell) => { const m = Math.max(...hs); return silFig(name, rowsFromHeights(hs, m), n, n, n - m, 0, cell); };
  const topFig = (cells, n, cell) => silFig("위", cellRows(cells, n, n), n, n, 0, 0, cell);
  const sumArr = a => a.reduce((x, y) => x + y, 0);
  // ================= PDF 117쪽 (인쇄 123쪽): 1~7번 =================
  const H1 = [[0, 0, 1], [3, 0, 2], [1, 1, 1], [1, 0, 0]];
  E(1, 117, "쌓기나무 10개로 만든 모양을 위에서 본 모양 그리기",
    p("다음은 쌓기나무 10개로 만든 모양이다. 위에서 본 모양을 그려 보아라.") + wrapRow([iso(H1, { s: 28, tags: "위앞", max: 260 }), blankBox("위", 5, 5, 26)]),
    `위에서 본 모양: ${textTop(H1)} (정답 그림 참고)`,
    p("위에서 내려다보면 쌓기나무가 놓여 있는 칸의 모양이 그대로 보입니다.") + p(`쌓기나무가 놓인 칸을 세면 ${H1.flat().filter(v => v > 0).length}칸이므로 그 칸을 모두 색칠하여 그립니다.`),
    { answerVisual: tagged("위", gridFill(viewTop(H1), 5, 5, 0, 0, 26, "위에서 본 모양")) });

  const H2 = [[3, 2, 1], [1, 0, 0], [1, 0, 0]];
  E(2, 117, "위에서 본 모양의 숫자를 보고 앞, 옆에서 본 모양 그리기",
    p("위에서 본 모양의 각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 앞과 옆에서 본 모양을 각각 그려라.") + wrapRow([numView(H2, { tags: { top: "위", right: "옆", bottom: "앞" } }), blankBox("앞", 5, 5, 26), blankBox("옆", 5, 5, 26)]),
    `앞에서 본 모양: ${textFront(H2)} 높이, 옆에서 본 모양: ${textSide(H2)} 높이 (정답 그림 참고)`,
    p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H2).join("개, ")}개이므로 왼쪽부터 ${colMax(H2).join("칸, ")}칸 높이로 그립니다.`) +
    p(`오른쪽 옆에서 보면 왼쪽이 앞쪽이고 가로줄마다 가장 높은 쌓기나무만 보입니다. 앞쪽 줄부터 ${viewSideHeights(H2).join("개, ")}개이므로 왼쪽부터 ${viewSideHeights(H2).join("칸, ")}칸 높이로 그립니다.`),
    { answerVisual: answerViews(H2, ["앞", "옆"], 5, 5, 26) });

  // 3번: 위에서 본 모양(6×6 칸 안의 9칸)은 문제에 그려져 있고 앞·옆을 그린다. 쌓기나무 12개 = 9칸 + 탑(3층) 2개 + 앞줄 오른쪽 1개
  const H3 = [[0, 1, 1], [0, 1, 3], [0, 1, 1], [1, 1, 2]];
  E(3, 117, "쌓기나무 12개로 만든 모양의 앞, 옆에서 본 모양 그리기",
    p("오른쪽 그림은 쌓기나무 12개로 만든 모양이다. 앞과 옆에서 본 모양을 각각 그려 보아라.") + wrapRow([iso(H3, { s: 28, tags: "위앞옆", max: 260 })]) + wrapRow([tagged("위", gridFill(viewTop(H3), 6, 6, 1, 1, 24, "위에서 본 모양")), blankBox("앞", 6, 6, 24), blankBox("옆", 6, 6, 24)]),
    `앞에서 본 모양: ${textFront(H3)} 높이, 옆에서 본 모양: ${textSide(H3)} 높이 (정답 그림 참고)`,
    p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H3).join("개, ")}개입니다.`) +
    p(`오른쪽 옆에서 보면 왼쪽이 앞쪽이고 가로줄마다 가장 높은 쌓기나무만 보입니다. 앞쪽 줄부터 ${viewSideHeights(H3).join("개, ")}개입니다.`),
    { answerVisual: answerViews(H3, ["앞", "옆"], 6, 6, 24) });

  COPY(4, 117, "위, 앞, 옆에서 본 모양을 보고 쌓기나무 모양 그리기", "6-2-u3-practice-16");
  COPY(5, 117, "쌓기나무를 1개씩 더 쌓은 모양을 옆에서 본 모양 그리기", "6-2-u3-practice-6");
  COPY(6, 117, "위, 옆에서 본 모양을 보고 앞에서 본 모양 그리기", "6-2-u3-practice-7");

  const H7top = [[0, 0, 2, 0, 0], [2, 4, 5, 0, 3], [0, 3, 4, 2, 2], [0, 0, 0, 1, 0]];
  const front7 = [2, 4, 5, 2, 3];
  const front7rows = Array.from({ length: 5 }, (_, i) => front7.map(v => (v >= 5 - i ? 1 : 0)));
  E(7, 117, "앞에서 본 모양과 위에서 본 모양의 숫자로 ①에 알맞은 수 구하기",
    p("보기는 위에서 본 모양이 오른쪽 그림과 같도록 쌓기나무로 쌓은 모양을 앞에서 본 것이다. 위에서 본 모양 위의 ①번의 자리에 알맞은 수를 구하여라.") +
    wrapRow([`<div style="border:1.5px solid #222;border-radius:4px;padding:4px 10px 8px;text-align:center"><div style="font-size:14px">보기</div>${grid(front7rows, { cols: 5, rowsN: 5, cell: 26, dash: false, fill: "#eee", label: "앞에서 본 모양" })}</div>`,
      `<div style="text-align:center">${numView(H7top.map((r, i) => r.map((v, j) => (i === 1 && j === 1 ? "①" : v))), { cell: 28, label: "위에서 본 모양의 숫자" })}<div style="font-size:14px;margin-top:-18px">↑ 앞</div></div>`]),
    "4",
    p("앞에서 본 모양의 보기를 보면 왼쪽 줄부터 가장 높은 쌓기나무가 2개, 4개, 5개, 2개, 3개입니다.") +
    p("위에서 본 모양에서 둘째 줄(왼쪽에서 두 번째 세로줄)에는 ① 자리와 3이 있습니다. 앞에서 볼 때 이 줄은 4개로 보이므로 이 줄에서 가장 높은 곳이 4개여야 합니다.") +
    p("3은 4보다 작으므로 ① 자리에 4개가 쌓여 있어야 합니다. 다른 줄도 확인하면 첫째 줄 2, 셋째 줄 5, 넷째 줄 2, 다섯째 줄 3으로 보기와 같습니다.") + p("따라서 ①에 알맞은 수는 4입니다."));
  // ================= PDF 118쪽 (인쇄 124쪽): 8~13번 =================
  const H12 = [[0, 0, 1], [3, 4, 2], [1, 2, 0], [0, 1, 0]];
  E(12, 118, "위에서 본 모양의 숫자를 보고 위, 앞, 옆에서 본 모양 그리기",
    p("오른쪽 그림에서 □ 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 위, 앞, 옆에서 본 모양을 그려라.") + wrapRow([numView(H12, { tags: { top: "위", right: "옆", bottom: "앞" } }), blankViews(["위", "앞", "옆"], 5, 5, 24)]),
    `위: ${textTop(H12)}, 앞: ${textFront(H12)} 높이, 옆: ${textSide(H12)} 높이 (정답 그림 참고)`,
    p(`위에서 본 모양은 쌓기나무가 놓인 칸을 그대로 그립니다. 숫자가 쓰인 칸이 ${H12.flat().filter(v => v > 0).length}칸입니다.`) +
    p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H12).join("개, ")}개이므로 ${colMax(H12).join("칸, ")}칸 높이로 그립니다.`) +
    p(`오른쪽 옆에서 보면 왼쪽이 앞쪽이고 가로줄마다 가장 높은 쌓기나무만 보입니다. 앞쪽 줄부터 ${viewSideHeights(H12).join("개, ")}개이므로 ${viewSideHeights(H12).join("칸, ")}칸 높이로 그립니다.`),
    { answerVisual: answerViews(H12, ["위", "앞", "옆"], 5, 5, 24) });

  const H13 = [[0, 3, 0], [4, 2, 1], [1, 3, 2]];
  E(13, 118, "위에서 본 모양의 숫자를 보고 앞, 옆에서 본 모양 그리기",
    p("다음 그림에서 □ 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 앞, 옆에서 본 모양을 각각 그려라.") + wrapRow([numView(H13, { tags: { top: "위", right: "옆", bottom: "앞" } }), blankViews(["앞", "옆"], 5, 5, 26)]),
    `앞: ${textFront(H13)} 높이, 옆: ${textSide(H13)} 높이 (정답 그림 참고)`,
    p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H13).join("개, ")}개이므로 ${colMax(H13).join("칸, ")}칸 높이로 그립니다.`) +
    p(`오른쪽 옆에서 보면 왼쪽이 앞쪽입니다. 앞쪽 줄부터 ${viewSideHeights(H13).join("개, ")}개이므로 ${viewSideHeights(H13).join("칸, ")}칸 높이로 그립니다.`),
    { answerVisual: answerViews(H13, ["앞", "옆"], 5, 5, 26) });

  COPY(10, 118, "쌓기나무 40개로 쌓은 모양을 앞, 옆에서 본 모양 그리기", "6-2-u3-practice-12");
  HOLD(8, 118, "쌓기나무 모양을 앞, 옆에서 본 모양 그리기");
  HOLD(9, 118, "쌓기나무 3개를 빼냈을 때 위, 옆에서 본 모양 그리기");
  HOLD(11, 118, "쌓기나무 모양을 위, 앞, 옆에서 본 모양 그리기");
  // ================= PDF 119쪽 (인쇄 125쪽): 14~20번 =================
  COPY(15, 119, "색칠한 쌓기나무 3개를 빼낸 뒤 위, 앞, 옆에서 본 모양 그리기", "6-2-u3-practice-2");
  const H17 = [[0, 2, 1], [3, 1, 2], [2, 0, 3]];
  E(17, 119, "칸의 숫자를 보고 앞, 옆에서 본 모양 그리기",
    p("각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 앞과 옆에서 본 모양을 각각 그려라.") + wrapRow([numView(H17, { tags: { top: "위", right: "옆", bottom: "앞" } }), blankViews(["앞", "옆"], 5, 5, 26)]),
    `앞: ${textFront(H17)} 높이, 옆: ${textSide(H17)} 높이 (정답 그림 참고)`,
    p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H17).join("개, ")}개이므로 ${colMax(H17).join("칸, ")}칸 높이로 그립니다.`) +
    p(`오른쪽 옆에서 보면 왼쪽이 앞쪽입니다. 앞쪽 줄부터 ${viewSideHeights(H17).join("개, ")}개이므로 ${viewSideHeights(H17).join("칸, ")}칸 높이로 그립니다.`),
    { answerVisual: answerViews(H17, ["앞", "옆"], 5, 5, 26) });
  [[14, "쌓기나무 12개로 쌓은 모양을 위, 앞, 옆에서 본 모양 그리기"], [16, "쌓기나무 15개로 쌓은 모양을 위, 앞, 옆에서 본 모양 그리기"], [18, "위에서 본 숫자와 같은 모양을 본 방향 찾기"], [19, "3층 쌓기나무를 빼낸 모양을 옆에서 본 모양 그리기"], [20, "색칠한 자리의 쌓기나무를 2개씩 빼낸 모양을 앞, 옆에서 본 모양 그리기"]].forEach(([no, name]) => HOLD(no, 119, name));
  // ================= PDF 120쪽 (인쇄 126쪽): 21~27번 =================
  const H24 = [[0, 1, 0, 0], [3, 2, 1, 2], [0, 1, 3, 0]];
  E(24, 120, "쌓아 올릴 쌓기나무의 개수를 보고 앞, 옆에서 본 모양 그리기",
    p("□ 안의 수는 그곳에 쌓아 올릴 쌓기나무의 개수이다. 완성된 모양의 앞, 옆에서 본 모양을 각각 그려라.") + wrapRow([numView(H24, { tags: { right: "옆", bottom: "앞" } }), blankViews(["앞", "옆"], 4, 4, 26)]),
    `앞: ${textFront(H24)} 높이, 옆: ${textSide(H24)} 높이 (정답 그림 참고)`,
    p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H24).join("개, ")}개이므로 ${colMax(H24).join("칸, ")}칸 높이로 그립니다.`) +
    p(`오른쪽 옆에서 보면 왼쪽이 앞쪽입니다. 앞쪽 줄부터 ${viewSideHeights(H24).join("개, ")}개이므로 ${viewSideHeights(H24).join("칸, ")}칸 높이로 그립니다.`),
    { answerVisual: answerViews(H24, ["앞", "옆"], 4, 4, 26) });
  [[21, "쌓기나무 모양을 위, 앞, 옆에서 본 모양 그리기"], [22, "빗금 친 쌓기나무 2개를 뺀 모양을 위, 앞, 옆에서 본 모양 그리기"], [23, "쌓기나무 3개를 더 쌓은 모양을 앞에서 본 모양 그리기"], [25, "위와 앞에서 본 모양을 보고 오른쪽 옆에서 본 모양 그리기"], [26, "앞과 옆에서 본 모양이 변하지 않게 빼낼 쌓기나무 찾기"], [27, "위와 앞에서 본 모양을 보고 옆에서 본 모양 그리기"]].forEach(([no, name]) => HOLD(no, 120, name));
  // ================= PDF 121쪽 (인쇄 127쪽): 28~35번 =================
  const H29 = [[4, 0, 0], [6, 5, 4], [3, 3, 0], [1, 0, 0]];
  E(29, 121, "옆에서 볼 때 보이지 않는 쌓기나무의 개수 구하기",
    p("오른쪽 그림에서 □ 안의 숫자는 그 곳에 쌓아 올릴 쌓기나무의 개수이다. 완성된 모양을 옆에서 볼 때 보이지 않는 쌓기나무의 개수를 구하여라.") + numView(H29, { tags: { right: "옆" } }),
    `${sumH(H29) - rowMax(H29).reduce((a, b) => a + b, 0)}개`,
    p(`쌓기나무는 모두 ${H29.flat().filter(v => v).join(" + ")} = ${sumH(H29)}(개)입니다.`) +
    p(`옆에서 보면 가로줄마다 가장 높은 쌓기나무만 보이므로 보이는 쌓기나무는 ${rowMax(H29).join(" + ")} = ${rowMax(H29).reduce((a, b) => a + b, 0)}(개)입니다.`) +
    p(`따라서 보이지 않는 쌓기나무는 ${sumH(H29)} − ${rowMax(H29).reduce((a, b) => a + b, 0)} = ${sumH(H29) - rowMax(H29).reduce((a, b) => a + b, 0)}(개)입니다.`));

  // 30번: 위·앞·옆 칸 모양 → 사용한 쌓기나무 수
  const c30 = [[0, 1], [1, 1], [1, 2], [2, 0], [2, 1]], f30 = [1, 3, 1], s30 = [2, 2, 3], b30 = bounds(c30, f30, s30);
  E(30, 121, "위, 앞, 옆에서 본 모양을 보고 사용된 쌓기나무의 개수 구하기",
    p("쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 모양이다. 이 모양을 만드는 데 사용된 쌓기나무는 모두 몇 개인가?") + silTrio(c30, 3, 3, f30, s30, 3, { top: [0, 0], front: [0, 0], side: [0, 0] }),
    `${b30.max}개`,
    p("위에서 본 모양에서 쌓기나무가 놓인 칸은 모두 5칸이고, 칸마다 1개 이상 쌓여 있습니다.") +
    p("앞에서 본 모양에서 왼쪽 줄은 1개, 가운데 줄은 3개, 오른쪽 줄은 1개입니다. 왼쪽 줄과 오른쪽 줄에는 칸이 하나씩뿐이므로 그 칸은 각각 1개입니다.") +
    p("오른쪽 옆에서 본 모양은 앞쪽 줄부터 2개, 2개, 3개입니다. 앞쪽 줄의 가운데 칸은 2개, 가운데 줄의 가운데 칸은 2개, 뒤쪽 줄의 칸은 3개입니다.") +
    p(`따라서 1 + 2 + 2 + 1 + 3 = ${b30.max}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-1" });

  const c32 = [[0, 1], [0, 2], [1, 1], [2, 0], [2, 1]], f32 = [3, 1, 2], s32 = [3, 1, 2], b32 = bounds(c32, f32, s32);
  E(32, 121, "위, 앞, 옆에서 본 모양에 필요한 쌓기나무의 개수 구하기",
    p("위, 앞, 옆에서 본 모양이 각각 다음과 같은 모양이 되도록 만들 때 필요한 쌓기나무의 개수를 구하여라.") + silTrio(c32, 3, 3, f32, s32, 3, { top: [0, 0], front: [0, 0], side: [0, 0] }),
    `${b32.max}개`,
    p("앞에서 본 모양의 왼쪽 줄은 3개, 가운데 줄은 1개, 오른쪽 줄은 2개입니다. 위에서 본 모양에서 왼쪽 줄에는 칸이 앞쪽에 하나뿐이므로 그 칸이 3개, 오른쪽 줄에는 뒤쪽에 칸이 하나뿐이므로 그 칸이 2개입니다. 가운데 줄의 세 칸은 1개씩입니다.") +
    p("옆에서 본 모양(앞쪽부터 3개, 1개, 2개)과 맞는지 확인합니다. 앞쪽 줄은 3개, 가운데 줄은 1개, 뒤쪽 줄은 2개로 같습니다.") +
    p(`모두 3 + 2 + 1 + 1 + 1 = ${b32.max}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-1" });

  const c33 = [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 2], [2, 3]], f33 = [3, 2, 1, 4], s33 = [4, 3, 2];
  const hid33 = 15 - f33.reduce((a, b) => a + b, 0);
  E(33, 121, "앞에서 볼 때 보이지 않는 쌓기나무의 개수 구하기",
    p("다음은 쌓기나무 15개로 쌓은 모양을 위, 앞, 옆에서 본 모양을 그린 것이다. 쌓은 모양을 앞에서 볼 때, 보이지 않는 쌓기나무는 몇 개인가?") + silTrio(c33, 3, 4, f33, s33, 4, { top: [0, 0], front: [0, 0], side: [0, 0] }),
    `${hid33}개`,
    p("앞에서 본 모양에서 쌓기나무가 보이는 개수는 왼쪽 줄부터 3개, 2개, 1개, 4개이므로 3 + 2 + 1 + 4 = 10(개)입니다.") +
    p("전체 쌓기나무는 15개이므로 앞에서 보이지 않는 쌓기나무는 15 − 10 = 5(개)입니다.") +
    p("(참고) 위·옆에서 본 모양을 함께 보면 칸마다 2, 3, 2, 1, 2, 1, 4개를 쌓아 모두 15개가 되어 15개와 맞습니다."));

  const c34 = [[1, 3], [2, 2], [2, 3], [3, 1], [3, 2], [3, 3]], f34 = [1, 1, 3], s34 = [2, 3, 2];
  E(34, 121, "위, 앞, 옆에서 본 그림을 보고 사용한 쌓기나무의 개수 구하기",
    p("다음은 쌓기나무를 쌓아 올린 모양을 위, 앞, 옆에서 본 그림이다. 쌓기나무는 모두 몇 개를 사용하였는가?") +
    wrapRow([silFig("위", cellRows(c34.map(([r, c]) => [r, c]), 5, 5), 5, 5, 0, 0), silFig("앞", rowsFromHeights(f34, 3), 5, 5, 2, 1), silFig("옆", rowsFromHeights(s34, 3), 5, 5, 2, 1)]),
    "10개",
    p("앞에서 본 모양: 왼쪽 줄부터 1개, 1개, 3개. 옆(오른쪽)에서 본 모양: 앞쪽 줄부터 2개, 3개, 2개입니다.") +
    p("위에서 본 모양의 칸을 줄별로 봅니다. 앞쪽 줄은 3칸이고 가장 높은 곳이 2개, 가운데 줄은 2칸이고 가장 높은 곳이 3개, 뒤쪽 줄은 1칸이고 2개입니다.") +
    p("앞에서 본 모양에서 왼쪽 두 줄은 1개이므로 그 줄의 칸은 1개씩입니다. 그러면 앞쪽 줄 오른쪽 칸이 2개, 가운데 줄 오른쪽 칸이 3개, 뒤쪽 줄 칸이 2개입니다.") +
    p("모두 1 + 1 + 2 + 1 + 3 + 2 = 10(개)입니다."),
    { similarOf: "6-2-u3-e2-exploration-1" });
  [[28, "쌓기나무의 개수가 가장 많은 것과 가장 적은 것의 차 구하기"], [31, "사용하고 남은 쌓기나무의 개수 구하기"], [35, "★표한 자리에 쌓인 쌓기나무의 개수 구하기"]].forEach(([no, name]) => HOLD(no, 121, name));
  // ================= PDF 122쪽 (인쇄 128쪽): 36~43번 =================
  [[36, "쌓기나무를 더 쌓아 가장 작은 정육면체 만들기"], [37, "쌓기나무를 더 쌓아 가장 작은 정육면체 만들기"], [38, "규칙에 따라 여덟째 모양에 필요한 쌓기나무의 개수 구하기"], [40, "쌓기나무 15개로 쌓은 모양에서 ★ 자리의 쌓기나무 개수 구하기"], [42, "가와 나의 2층에 있는 쌓기나무 개수의 합 구하기"]].forEach(([no, name]) => HOLD(no, 122, name));

  const H39 = [[0, 2, 2], [1, 3, 0], [0, 1, 1], [0, 0, 3]];
  const f39 = sumArr(colMax(H39)), s39 = sumArr(rowMax(H39));
  E(39, 122, "각 칸의 숫자를 보고 앞, 옆에서 보이는 쌓기나무의 개수 구하기",
    p("오른쪽 그림에서 각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 앞, 옆에서 보았을 때 보이는 쌓기나무는 각각 몇 개인지 구하세요.") + numView(H39, { tags: { top: "위", right: "옆", bottom: "앞" } }),
    `앞: ${f39}개, 옆: ${s39}개`,
    p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H39).join("개, ")}개이므로 ${colMax(H39).join(" + ")} = ${f39}(개)입니다.`) +
    p(`오른쪽 옆에서 보면 가로줄마다 가장 높은 쌓기나무만 보입니다. 뒤쪽 줄부터 ${rowMax(H39).join("개, ")}개이므로 ${rowMax(H39).join(" + ")} = ${s39}(개)입니다.`));

  const H41a = [[0, 5, 2, 3], [0, 3, 0, 3], [0, 2, 0, 2], [4, 1, 0, 3]], H41b = [[0, 3, 4, 1], [0, 1, 0, 0], [1, 2, 3, 1], [2, 0, 0, 3]];
  const n3 = H => H.flat().filter(v => v >= 3).length, a41 = n3(H41a), b41 = n3(H41b);
  E(41, 122, "가와 나의 3층에 쌓인 쌓기나무 수의 차 구하기",
    p("다음 그림에서 □ 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 가의 3층과 나의 3층에 쌓인 쌓기나무 수의 차는 몇 개인지 구하세요.") + wrapRow([capt("가", numView(H41a, {})), capt("나", numView(H41b, {}))]),
    `${Math.abs(a41 - b41)}개`,
    p("3층에 쌓인 쌓기나무는 쌓기나무가 3개 이상 쌓인 자리마다 1개씩입니다.") +
    p(`가는 3개 이상 쌓인 자리가 ${a41}곳이므로 ${a41}개, 나는 ${b41}곳이므로 ${b41}개입니다.`) +
    p(`따라서 차는 ${a41} − ${b41} = ${a41 - b41}(개)입니다.`),
    { similarOf: "6-2s-u3-t19" });

  const H43a = [[5, 1, 0, 5], [0, 3, 0, 1], [0, 7, 1, 5]], H43b = [[1, 1, 0, 0], [2, 2, 2, 0], [1, 1, 2, 1]];
  const n2 = H => H.flat().filter(v => v >= 2).length, a43 = n2(H43a), b43 = n2(H43b);
  E(43, 122, "가와 나의 2층에 있는 쌓기나무 개수의 합 구하기",
    p("다음 그림에서 □ 안의 수는 쌓아 올린 쌓기나무의 개수이다. 가와 나의 2층에 있는 쌓기나무 개수의 합은 몇 개인가?") + wrapRow([capt("가", numView(H43a, {})), capt("나", numView(H43b, {}))]),
    `${a43 + b43}개`,
    p("2층에 쌓인 쌓기나무는 쌓기나무가 2개 이상 쌓인 자리마다 1개씩입니다.") +
    p(`가는 2개 이상 쌓인 자리가 ${a43}곳이므로 ${a43}개, 나는 ${b43}곳이므로 ${b43}개입니다.`) +
    p(`따라서 합은 ${a43} + ${b43} = ${a43 + b43}(개)입니다.`),
    { similarOf: "6-2s-u3-t14" });
  // ================= PDF 123쪽 (인쇄 129쪽): 44~51번 =================
  const H44 = [[4, 3, 1, 3], [0, 2, 0, 1]];
  const in12 = H44.flat().reduce((a, v) => a + Math.min(v, 2), 0), tot44 = sumH(H44);
  E(44, 123, "1층과 2층을 뺀 쌓기나무의 개수 구하기",
    p("다음 그림에서 □ 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 전체 쌓기나무의 수에서 1층과 2층에 쌓인 쌓기나무의 수를 빼면 몇 개가 남는가?") + numView(H44, {}),
    `${tot44 - in12}개`,
    p(`전체 쌓기나무는 ${H44.flat().filter(v => v).join(" + ")} = ${tot44}(개)입니다.`) +
    p(`1층에는 쌓기나무가 놓인 자리 ${H44.flat().filter(v => v >= 1).length}곳에 1개씩, 2층에는 2개 이상 쌓인 자리 ${H44.flat().filter(v => v >= 2).length}곳에 1개씩 있으므로 1층과 2층에 쌓인 쌓기나무는 ${in12}개입니다.`) +
    p(`따라서 남는 쌓기나무는 ${tot44} − ${in12} = ${tot44 - in12}(개)입니다.`),
    { similarOf: "6-2s-u3-t14" });

  COPY(45, 123, "규칙에 따라 1층부터 6층까지 쌓은 쌓기나무의 개수 구하기", "6-2-u3-practice-17");
  HOLD(46, 123, "정육면체에서 빼낸 쌓기나무의 개수 구하기");

  const H47 = [[1, 3, 0, 0], [3, 1, 2, 0], [2, 4, 3, 1], [0, 2, 0, 0]];
  E(47, 123, "앞에서 볼 때 보이는 쌓기나무의 개수 구하기",
    p("각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 전체 모양을 앞에서 봤을 때 보이는 쌓기나무는 몇 개인가?") + numView(H47, { tags: { top: "위", right: "옆", bottom: "앞" } }),
    `${sumArr(colMax(H47))}개`,
    p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H47).join("개, ")}개입니다.`) +
    p(`따라서 ${colMax(H47).join(" + ")} = ${sumArr(colMax(H47))}(개)입니다.`));

  const c48 = [[0, 1], [1, 1], [2, 0], [2, 1], [2, 2]], r48 = solveV(c48, 3, 3, [1, 3, 1], [1, 3, 1], true);
  E(48, 123, "위, 앞, 옆에서 본 모양이 모두 같을 때 쌓은 쌓기나무의 개수 구하기",
    p("쌓기나무로 쌓은 모양을 위, 앞, 오른쪽 옆에서 본 모양이 모두 오른쪽과 같을 때, 쌓은 쌓기나무는 모두 몇 개인가?") +
    `<div style="display:inline-block">${silFig("모양", cellRows(c48, 3, 3), 3, 3, 0, 0, 30)}</div>`,
    `${r48.max}개`,
    p("위에서 본 모양은 5칸이고 앞에서 본 모양의 높이는 왼쪽부터 1개, 3개, 1개입니다. 옆에서 본 모양도 같으므로 앞쪽 줄부터 1개, 3개, 1개입니다.") +
    p("앞쪽 줄의 세 칸은 모두 1개, 가운데 줄 칸은 3개, 뒤쪽 줄 칸은 1개입니다.") +
    p(`따라서 1 + 1 + 1 + 3 + 1 = ${r48.max}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-1" });

  const c49 = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [2, 1]], r49 = solveV(c49, 3, 3, null, [3, 2, 1], true);
  E(49, 123, "위와 옆에서 본 모양을 보고 쌓기나무의 최대·최소 개수 구하기",
    p("위와 오른쪽 옆에서 본 모양이 다음과 같을 때 쌓기나무는 가장 많게 몇 개, 가장 적게 몇 개가 필요한가?") + wrapRow([topFig(c49, 3, 30), heightFig("옆", [3, 2, 1], 3, 30)]),
    `가장 많게 ${r49.max}개, 가장 적게 ${r49.min}개`,
    p("옆에서 본 모양은 앞쪽 줄부터 3개, 2개, 1개입니다. 위에서 본 모양에서 앞쪽 줄은 1칸, 가운데 줄은 2칸, 뒤쪽 줄은 3칸입니다.") +
    p("앞쪽 줄의 칸은 3개, 뒤쪽 줄의 3칸은 모두 1개입니다. 가운데 줄의 2칸은 1개 또는 2개이고 둘 중 적어도 한 칸은 2개입니다.") +
    p(`가장 많을 때는 가운데 줄 2칸이 모두 2개이므로 3 + 2 + 2 + 1 + 1 + 1 = ${r49.max}(개), 가장 적을 때는 한 칸만 2개이므로 3 + 2 + 1 + 1 + 1 + 1 = ${r49.min}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });
  HOLD(50, 123, "보이는 쌓기나무의 수와 실제 쌓기나무의 수가 다를 수 있는 것 찾기");

  const c51 = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [2, 0], [2, 1], [2, 2]], r51 = solveV(c51, 3, 3, [3, 2, 1], [3, 2, 1], true);
  E(51, 123, "위, 앞, 옆에서 본 모양을 보고 쌓기나무를 최대로 사용할 때의 개수 구하기",
    p("위, 앞, 옆에서 본 모양이 다음과 같은 쌓기나무 모양을 만들려고 한다. 쌓기나무를 최대로 사용할 때 필요한 쌓기나무는 몇 개인가?") + wrapRow([topFig(c51, 3, 30), heightFig("앞", [3, 2, 1], 3, 30), heightFig("옆", [3, 2, 1], 3, 30)]),
    `${r51.max}개`,
    p("앞에서 본 모양의 높이는 왼쪽 줄부터 3개, 2개, 1개이고 옆에서 본 모양의 높이는 앞쪽 줄부터 3개, 2개, 1개입니다. 각 칸에는 두 높이 중 작은 쪽까지 쌓을 수 있습니다.") +
    p("앞쪽 줄은 (3, 2, 1)개, 가운데 줄은 왼쪽 두 칸이 (2, 2)개, 뒤쪽 줄은 (1, 1, 1)개까지 쌓을 수 있고, 모두 쌓아도 앞과 옆에서 본 모양이 그대로입니다.") +
    p(`따라서 (3 + 2 + 1) + (2 + 2) + (1 + 1 + 1) = ${r51.max}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });
  // ================= PDF 124쪽 (인쇄 130쪽): 52~59번 =================
  const c52 = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]], r52 = solveV(c52, 3, 4, [1, 3, 2, 1], [1, 2, 3], true);
  E(52, 124, "위, 앞, 옆에서 본 그림을 보고 쌓기나무의 최소·최대 개수 구하기",
    p("쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 그림이다. 쌓기나무는 최소 몇 개이고, 최대 몇 개가 사용되었는가?") + wrapRow([silFig("위", cellRows(c52, 3, 4), 4, 4, 0, 0, 28), heightFig("앞", [1, 3, 2, 1], 4, 28), heightFig("옆(오른쪽)", [1, 2, 3], 4, 28)]),
    `최소 ${r52.min}개, 최대 ${r52.max}개`,
    p("앞에서 본 모양의 높이는 왼쪽 줄부터 1개, 3개, 2개, 1개이고, 오른쪽 옆에서 본 모양의 높이는 앞쪽 줄부터 1개, 2개, 3개입니다.") +
    p("각 칸에는 두 높이 중 작은 쪽까지 쌓을 수 있고, 앞에서 본 모양과 옆에서 본 모양이 그대로 보이려면 줄마다 가장 높은 곳이 그 높이여야 합니다.") +
    p(`이 조건을 모두 지켜 가장 적게 쌓으면 ${r52.min}개, 가장 많이 쌓으면 ${r52.max}개입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });

  const c53 = [[0, 0], [0, 1], [1, 0], [1, 1]];
  const shapes53 = (() => { const seen = new Set(); let n = 0; const rot = a => [a[2], a[0], a[3], a[1]]; for (let a = 1; a <= 3; a += 1) for (let b = 1; b <= 3; b += 1) for (let c = 1; c <= 3; c += 1) for (let d = 1; d <= 3; d += 1) { const v = [a, b, c, d]; if (sumArr(v) !== 7 || Math.max(...v) !== 3) continue; const k = []; let t = v; for (let i = 0; i < 4; i += 1) { k.push(t.join("")); t = rot(t); } const key = k.sort()[0]; if (!seen.has(key)) { seen.add(key); n += 1; } } return n; })();
  E(53, 124, "쌓기나무 7개로 조건에 맞게 쌓을 수 있는 모양의 가짓수 구하기",
    p("쌓기나무 7개를 쌓아서 다음 조건을 모두 만족하는 모양을 만들려고 합니다. 조건에 맞게 쌓을 수 있는 모양은 몇 가지인가?") +
    p("&lt;조건&gt;") + p("· 쌓기나무로 쌓은 모양은 3층입니다.") + p(`· 위에서 본 모양은 <span style="display:inline-block;vertical-align:middle">${gridFill(cellRows(c53, 2, 2), 2, 2, 0, 0, 16, "위에서 본 모양", { dash: false })}</span>입니다.`) + p("· 모양을 돌렸을 때 같은 모양은 한 가지로 생각합니다."),
    `${shapes53}가지`,
    p("위에서 본 모양이 2×2칸이므로 쌓기나무가 놓인 자리는 4칸이고, 칸마다 1개 이상이며 가장 높은 곳은 3개입니다.") +
    p("4칸에 쌓인 개수의 합이 7이고 3개인 칸이 있어야 하므로 3개, 2개, 1개, 1개입니다.") +
    p(`이 네 수를 2×2칸에 놓을 때 3개와 2개가 이웃하는 경우는 시계 방향으로 (3, 2, 1, 1)과 (3, 1, 1, 2)의 두 가지이고, 마주 보는 경우는 (3, 1, 2, 1)의 한 가지입니다. 돌려서 같은 모양은 한 가지로 세므로 모두 ${shapes53}가지입니다.`),
    { similarOf: "6-2-u3-e2-mission-6" });

  HOLD(54, 124, "위, 앞, 옆에서 본 모양을 보고 필요한 쌓기나무의 최대 개수 구하기");
  HOLD(55, 124, "그림과 같이 쌓을 때 필요한 쌓기나무의 최소 개수 구하기");

  const c56 = [[0, 1], [0, 2], [0, 3], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]];
  const r56R = solveV(c56, 3, 4, [2, 3, 2, 4], [3, 4, 2], true), r56L = solveV(c56, 3, 4, [2, 3, 2, 4], [2, 4, 3], true);
  E(56, 124, "옆에서 본 모양이 왼쪽일 때와 오른쪽일 때의 쌓기나무의 최대 개수 구하기",
    p("쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 모양이 각각 다음과 같다. 옆에서 본 모양이 왼쪽일 경우와 오른쪽일 경우 각각 사용된 쌓기나무의 수는 최대 몇 개씩인지 구하세요.") + wrapRow([silFig("위", cellRows(c56, 3, 4), 4, 4, 0, 0, 28), heightFig("앞", [2, 3, 2, 4], 4, 28), heightFig("옆", [3, 4, 2], 4, 28)]),
    `왼쪽: ${r56L.max}개, 오른쪽: ${r56R.max}개`,
    p("앞에서 본 모양의 높이는 왼쪽 줄부터 2개, 3개, 2개, 4개이고, 옆에서 본 모양의 높이는 왼쪽부터 3개, 4개, 2개입니다.") +
    p(`옆에서 본 모양이 오른쪽에서 본 것이면 왼쪽이 앞이므로 앞쪽 줄부터 3개, 4개, 2개입니다. 칸마다 쌓을 수 있는 가장 많은 개수는 앞쪽 줄 (3), 가운데 줄 (2, 3, 2, 4), 뒤쪽 줄 (2, 2, 2)이므로 3 + 11 + 6 = ${r56R.max}(개)입니다.`) +
    p(`옆에서 본 모양이 왼쪽에서 본 것이면 왼쪽이 뒤이므로 앞쪽 줄부터 2개, 4개, 3개입니다. 칸마다 쌓을 수 있는 가장 많은 개수는 앞쪽 줄 (2), 가운데 줄 (2, 3, 2, 4), 뒤쪽 줄 (3, 2, 3)이므로 2 + 11 + 8 = ${r56L.max}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });
  HOLD(57, 124, "보기의 설명대로 쌓기나무를 쌓아 만들 수 있는 모양의 가짓수 구하기");

  const c58 = [[0, 0], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1], [2, 2]], r58 = solveV(c58, 3, 3, [1, 3, 3], [3, 3, 1], true);
  E(58, 124, "위, 앞, 옆에서 본 그림에서 쌓기나무가 가장 많은 경우와 가장 적은 경우의 차 구하기",
    p("쌓기나무로 쌓아놓은 모양을 위, 앞, 옆에서 본 그림이다. 쌓기나무가 가장 많은 경우와 가장 적은 경우의 쌓기나무 개수의 차를 구하세요.") + wrapRow([silFig("위", cellRows(c58, 3, 3), 5, 5, 1, 1, 24), heightFig("앞", [1, 3, 3], 5, 24), heightFig("옆", [3, 3, 1], 5, 24)]),
    `${r58.max - r58.min}개`,
    p("앞에서 본 모양의 높이는 왼쪽 줄부터 1개, 3개, 3개이고 옆에서 본 모양의 높이는 앞쪽 줄부터 3개, 3개, 1개입니다.") +
    p("왼쪽 줄은 앞에서 본 높이가 1개이므로 세 칸 모두 1개이고, 뒤쪽 줄의 오른쪽 칸도 1개입니다. 가운데 줄 오른쪽 칸은 옆에서 본 높이 3개가 되어야 하므로 3개이고, 앞쪽 줄 가운데 칸도 앞에서 본 높이 3개가 되어야 하므로 3개입니다. 앞쪽 줄 오른쪽 칸만 1개부터 3개까지 쌓을 수 있습니다.") +
    p(`가장 많은 경우는 ${r58.max}개, 가장 적은 경우는 ${r58.min}개이므로 차는 ${r58.max} − ${r58.min} = ${r58.max - r58.min}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });

  const r59 = solveV(allCells(2, 4), 2, 4, [1, 1, 2, 3], [2, 3], false);
  E(59, 124, "앞과 옆에서 본 모양을 보고 쌓기나무의 최대·최소 개수 구하기",
    p("앞, 옆(오른쪽)에서 본 모양이 다음과 같이 되도록 쌓을 때, 필요한 쌓기나무는 최대 몇 개이고, 최소 몇 개인가? (단, 쌓기나무로 쌓은 모양은 면끼리 맞닿게 쌓았다.)") + wrapRow([heightFig("앞", [1, 1, 2, 3], 4, 28), heightFig("옆(오른쪽)", [2, 3], 4, 28)]),
    `최대 ${r59.max}개, 최소 ${r59.min}개`,
    p("앞에서 본 모양의 높이는 왼쪽 줄부터 1개, 1개, 2개, 3개이고 옆에서 본 모양의 높이는 앞쪽 줄부터 2개, 3개입니다.") +
    p("가장 많이 쌓으면 앞 줄은 (1, 1, 2, 2)개, 뒤 줄은 (1, 1, 2, 3)개로 6 + 7 = 13(개)입니다.") +
    p("가장 적게 쌓으려면 3개는 뒤 줄의 맨 오른쪽 칸에 쌓고, 2개는 앞 줄의 오른쪽에서 둘째 칸에 쌓고, 나머지 두 줄은 1개씩 쌓아 3 + 2 + 1 + 1 = 7(개)입니다.") +
    p(`따라서 최대 ${r59.max}개, 최소 ${r59.min}개입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });
  // ================= PDF 125쪽 (인쇄 131쪽): 60~67번 =================
  const r60 = solveV(allCells(3, 3), 3, 3, [1, 2, 3], [1, 2, 3], true);
  E(60, 125, "앞과 옆에서 본 모양을 보고 위에서 본 모양이 정사각형일 때 쌓기나무의 최소 개수 구하기",
    p("쌓기나무로 쌓은 모양을 앞과 옆에서 본 모양이 다음과 같다. 위에서 본 모양은 정사각형일 때, 이 모양을 만들기 위해 필요한 쌓기나무는 최소한 몇 개인지 구하세요.") + wrapRow([heightFig("앞", [1, 2, 3], 5, 24), heightFig("옆", [1, 2, 3], 5, 24)]),
    `${r60.min}개`,
    p("앞에서 본 모양은 가로 3칸, 옆에서 본 모양도 가로 3칸이므로 위에서 본 모양은 가로 3칸, 세로 3칸의 정사각형이고 9칸 모두 쌓기나무가 있습니다.") +
    p("앞에서 본 높이는 왼쪽 줄부터 1개, 2개, 3개이고, 옆에서 본 높이는 앞쪽 줄부터 1개, 2개, 3개입니다. 9칸은 모두 1개 이상이어야 하고 줄마다 가장 높은 칸이 그 높이를 가져야 합니다.") +
    p(`이 조건을 지키며 가장 적게 쌓으면 ${r60.min}개입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });

  const c61 = [[0, 2], [0, 3], [1, 0], [1, 1], [1, 2], [2, 1]], r61 = solveV(c61, 3, 4, [2, 3, 2, 1], [1, 3, 2], true);
  E(61, 125, "위, 앞, 옆에서 본 모양을 보고 쌓기나무의 최대·최소 개수 구하기",
    p("위, 앞, 옆에서 본 모양이 다음 그림과 같이 되도록 쌓기나무를 쌓을 때, 개수가 가장 많을 때와 가장 적을 때를 각각 구하세요.") + wrapRow([silFig("위", cellRows(c61, 3, 4), 4, 4, 0, 0, 28), heightFig("앞", [2, 3, 2, 1], 4, 28), heightFig("옆", [1, 3, 2], 4, 28)]),
    `가장 많을 때 ${r61.max}개, 가장 적을 때 ${r61.min}개`,
    p("앞에서 본 모양의 높이는 왼쪽 줄부터 2개, 3개, 2개, 1개이고, 옆에서 본 모양의 높이는 앞쪽 줄부터 1개, 3개, 2개입니다.") +
    p("위에서 본 모양의 앞쪽 줄 한 칸은 1개, 가운데 줄 왼쪽 두 칸은 2개와 3개, 뒤쪽 줄은 오른쪽 칸이 1개, 그 옆 칸이 2개로 정해집니다. 가운데 줄 오른쪽 칸만 1개 또는 2개입니다.") +
    p(`가장 많을 때는 ${r61.max}개, 가장 적을 때는 ${r61.min}개입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });

  const c63 = [[1, 1], [1, 2], [2, 1], [2, 2], [3, 2], [3, 3]], r63 = solveV(c63, 4, 4, [0, 3, 2, 2], null, true);
  E(63, 125, "위와 앞에서 본 모양을 보고 쌓기나무의 최대·최소 개수의 차 구하기",
    p("위와 앞에서 본 모양이 다음과 같도록 쌓기나무를 쌓으려고 한다. 쌓기나무를 가장 많이 사용할 때와 가장 적게 사용할 때의 쌓기나무 수의 차는 몇 개인가?") + wrapRow([silFig("위", cellRows(c63, 4, 4), 4, 4, 0, 0, 28), silFig("앞", rowsFromHeights([0, 3, 2, 2], 3), 4, 4, 1, 0, 28)]),
    `${r63.max - r63.min}개`,
    p("앞에서 본 모양의 높이는 왼쪽 줄부터 0개, 3개, 2개, 2개입니다. 위에서 본 모양에서 둘째 줄에는 2칸, 셋째 줄에는 3칸, 넷째 줄에는 1칸이 있습니다.") +
    p(`가장 많이 쌓으면 세로줄마다 모든 칸을 그 줄의 높이까지 쌓아 (3 + 3) + (2 + 2 + 2) + 2 = ${r63.max}(개)입니다. 가장 적게 쌓으면 세로줄마다 한 칸만 그 줄의 높이로 쌓고 나머지 칸은 1개씩이므로 (3 + 1) + (2 + 1 + 1) + 2 = ${r63.min}(개)입니다.`) +
    p(`따라서 차는 ${r63.max} − ${r63.min} = ${r63.max - r63.min}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });

  const r64 = solveV(allCells(3, 3), 3, 3, [3, 3, 3], [3, 3, 1], true);
  E(64, 125, "위, 앞, 옆에서 본 모양이 같도록 쌓기나무를 쌓는 방법의 가짓수 구하기",
    p("위, 앞, 옆에서 본 모양이 오른쪽과 같도록 쌓기나무를 쌓으려고 한다. 모두 몇 가지를 만들 수 있는가?") + wrapRow([silFig("위", cellRows(allCells(3, 3), 3, 3), 4, 4, 0, 0, 28), heightFig("앞", [3, 3, 3], 4, 28), heightFig("옆", [3, 3, 1], 4, 28)]),
    `${r64.count}가지`,
    p("위에서 본 모양은 가로 3칸, 세로 3칸이므로 9칸에 모두 쌓기나무가 있습니다. 앞에서 본 높이는 3개, 3개, 3개이고 옆에서 본 높이는 앞쪽 줄부터 3개, 3개, 1개입니다.") +
    p("뒤쪽 줄은 높이가 1개이므로 3칸 모두 1개입니다. 나머지 앞쪽 두 줄의 6칸은 각 줄에 3개인 칸이 적어도 하나, 각 세로줄에도 3개인 칸이 적어도 하나 있어야 합니다.") +
    p("세로줄마다 (앞줄만 3개, 가운데 줄만 3개, 두 줄 모두 3개)의 세 경우가 있고, 3개가 아닌 칸은 1개 또는 2개의 두 가지입니다. 세로줄 하나가 가지는 경우의 수는 2 + 2 + 1 = 5이므로 5 × 5 × 5 = 125(가지)입니다.") +
    p("이 중 앞쪽 줄에 3개인 칸이 없는 경우 2 × 2 × 2 = 8가지, 가운데 줄에 3개인 칸이 없는 경우 8가지를 빼면 125 − 8 − 8 = " + `${r64.count}(가지)입니다.`),
    { similarOf: "6-2-u3-e2-mission-4" });

  COPY(65, 125, "앞과 오른쪽 옆에서 본 모양을 보고 쌓기나무의 최대·최소 개수의 차 구하기", "6-2-u3-practice-25");
  COPY(66, 125, "쌓기나무 10개로 가장 높은 층이 4층인 모양 만들기", "6-2-u3-practice-28");
  HOLD(62, 125, "오른쪽 모양과 같이 쌓기 위해 필요한 쌓기나무가 가장 많은 경우와 가장 적은 경우의 차 구하기");
  HOLD(67, 125, "뒤쪽에 쌓인 쌓기나무가 보이지 않을 수 있을 때 쌓기나무의 최소·최대 개수 구하기");
  // ================= PDF 126~131쪽 (인쇄 132~137쪽): 68~109번 =================
  COPY(68, 126, "쌓기나무로 만든 정육면체를 평면으로 잘랐을 때 잘린 작은 정육면체의 개수 구하기", "6-2s-u3-practice-55-original");
  COPY(69, 126, "쌓기나무 16개로 쌓은 직육면체를 세 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무의 개수 구하기", "6-2s-u3-practice-56-original");
  [[70, "쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양의 가짓수 구하기"], [71, "쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양의 가짓수 구하기"], [72, "쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양의 가짓수 구하기"], [73, "두 가지 색의 쌓기나무를 쌓아 놓고 네 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무의 개수 구하기"], [74, "검은색 쌓기나무가 있는 줄을 반대편 끝까지 뺐을 때 남은 쌓기나무의 개수 구하기"]].forEach(([no, name]) => HOLD(no, 126, name));
  COPY(75, 126, "색칠된 쌓기나무를 반대편까지 뚫어 덜어 냈을 때 남은 쌓기나무의 개수 구하기", "6-2-u3-practice-63");
  [[76, "색칠된 쌓기나무와 면이 맞닿아 있는 쌓기나무의 개수 구하기"]].forEach(([no, name]) => HOLD(no, 127, name));
  COPY(77, 127, "정육면체에 구멍을 뚫었을 때 남은 쌓기나무의 개수 구하기", "6-2-u3-practice-59");
  COPY(78, 127, "두 가지 색의 쌓기나무를 번갈아 쌓았을 때 어두운 색이 아닌 쌓기나무의 개수 구하기", "6-2s-u3-practice-67-original");
  [[79, "유리 상자로 만든 직육면체를 정면에서 볼 때의 유리 상자 개수 구하기"], [80, "쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양의 가짓수 구하기"], [81, "쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양의 가짓수 구하기"], [82, "블록 42개로 만든 모양에서 필요한 양면테이프의 수 구하기"]].forEach(([no, name]) => HOLD(no, 127, name));
  for (let no = 83; no <= 90; no += 1) HOLD(no, 128, "겉면을 색칠한 쌓기나무에서 색칠된 면의 수에 따른 쌓기나무의 개수 구하기");
  for (let no = 91; no <= 97; no += 1) HOLD(no, 129, "겉면을 색칠한 쌓기나무에서 색칠된 면의 수에 따른 쌓기나무의 개수 구하기");

  const H98 = [[0, 0, 4, 0], [1, 2, 3, 2], [0, 2, 0, 0]], f98 = surfaceFaces(H98);
  E(98, 130, "쌓기나무로 쌓은 모양의 겉면의 넓이 구하기",
    p("한 모서리가 4cm인 정육면체 모양의 쌓기나무를 사용하여 □ 안에 있는 수만큼 쌓기나무를 쌓았다. 쌓기나무로 쌓은 모양의 겉면에 페인트를 칠했다면 페인트를 칠한 면의 넓이는 모두 얼마인가? (단, 바닥에 닿는 면도 페인트를 칠한다.)") + numView(H98, {}),
    `${f98 * 16}cm²`,
    p(`쌓기나무가 놓인 자리는 ${H98.flat().filter(v => v).length}칸이므로 위에서 본 면과 바닥에 닿는 면은 각각 ${H98.flat().filter(v => v).length}개씩입니다.`) +
    p(`옆면은 앞, 뒤, 왼쪽, 오른쪽에서 보이는 면을 세어 ${f98 - 2 * H98.flat().filter(v => v).length}개입니다.`) +
    p(`칠한 면은 모두 ${f98}개이고 한 면의 넓이는 4 × 4 = 16(cm²)이므로 ${f98} × 16 = ${f98 * 16}(cm²)입니다.`),
    { similarOf: "6-2-u3-e1-example-3" });
  COPY(99, 130, "쌓기나무 모양의 겉면을 칠했을 때 색칠된 면의 수가 같은 쌓기나무의 개수 구하기", "6-2-u3-practice-41");
  for (let no = 100; no <= 103; no += 1) HOLD(no, 130, "겉면을 색칠한 쌓기나무에서 색칠된 면의 수에 따른 쌓기나무의 개수 구하기");
  for (const no of [104, 106, 107, 108]) HOLD(no, 131, "겉면을 색칠한 쌓기나무에서 색칠된 면의 수에 따른 쌓기나무의 개수 구하기");
  COPY(105, 131, "13개의 쌓기나무를 쌓은 후 색칠된 면의 수가 같은 쌓기나무끼리 모으기", "6-2-u3-practice-33");

  const H109 = [[2, 1, 3], [0, 2, 0], [0, 1, 2]], pc109 = paintCounts(H109, true);
  E(109, 131, "위에서 본 모양의 숫자를 보고 색칠된 면의 수가 3개인 쌓기나무의 개수 구하기",
    p("다음 그림은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양으로, 각 칸의 숫자는 그 칸에 쌓아 올린 쌓기나무의 개수이다. 이 쌓기나무 모양의 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 3개인 쌓기나무는 몇 개인가?") + numView(H109, {}),
    `${pc109[3]}개`,
    p("쌓기나무를 하나씩 보며 위, 앞, 뒤, 왼쪽, 오른쪽, 바닥 중 겉면에 드러난 면의 수를 세어 봅니다. (바닥에 닿는 면도 칠합니다.)") +
    p(`칠해진 면이 0개, 1개, 2개, 3개, 4개, 5개인 쌓기나무는 차례로 ${pc109.slice(0, 6).join("개, ")}개이므로 3개인 쌓기나무는 ${pc109[3]}개입니다.`),
    { similarOf: "6-2-u3-e3-example-1" });
  // ================= PDF 128쪽: 83~90번 중 그림에서 칸 수를 읽을 수 있는 것 =================
  const fmtPaint = pc => `0면 ${pc[0]}개, 1면 ${pc[1]}개, 2면 ${pc[2]}개, 3면 ${pc[3]}개, 4면 ${pc[4]}개, 5면 ${pc[5]}개`;
  const box = (a, b, c) => Array.from({ length: b }, () => new Array(a).fill(c));
  const H83 = box(2, 5, 3), pc83 = paintCounts(H83, true);
  E(83, 128, "직육면체 모양으로 쌓은 후 색칠된 면의 수가 같은 쌓기나무의 개수 구하기",
    p("오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥면을 포함한 모든 면에 초록색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈칸에 알맞은 수를 써넣으세요.") + iso(H83, {}) + tbl([0, 1, 2, 3, 4, 5], ["", "", "", "", "", ""]),
    fmtPaint(pc83),
    p("그림의 직육면체는 가로 5개, 세로 2개, 높이 3층으로 쌓았으므로 쌓기나무는 모두 5 × 2 × 3 = 30(개)입니다.") +
    p("세로가 2개이므로 어느 쌓기나무든 앞이나 뒤의 면 하나는 반드시 칠해집니다. 가로 방향 양 끝과 높이 방향 위·아래 층이 겹칠 때마다 칠해진 면이 늘어납니다.") +
    p(`칠해진 면이 1개인 쌓기나무는 ${pc83[1]}개, 2개인 쌓기나무는 ${pc83[2]}개, 3개인 쌓기나무는 ${pc83[3]}개이고 0개, 4개, 5개인 쌓기나무는 없습니다. (${pc83[1]} + ${pc83[2]} + ${pc83[3]} = 30)`),
    { similarOf: "6-2-u3-e3-exploration" });

  const H84 = box(5, 5, 5), pc84 = paintCounts(H84, true);
  E(84, 128, "정육면체 모양으로 쌓은 쌓기나무에서 2개의 면이 칠해진 것과 한 면도 칠해지지 않은 것의 개수의 차 구하기",
    p("오른쪽 그림과 같이 정육면체 모양으로 쌓기나무를 쌓고, 바깥쪽 면에 페인트를 칠하였다. 2개의 면이 칠해진 쌓기나무와 한 면도 색칠되지 않은 쌓기나무 개수의 차를 구하세요. (단, 바닥에 닿는 면도 페인트를 칠한다.)") + iso(H84, {}),
    `${pc84[2] - pc84[0]}개`,
    p("한 모서리에 쌓기나무가 5개씩이므로 모두 5 × 5 × 5 = 125(개)입니다.") +
    p(`2개의 면이 칠해진 쌓기나무는 모서리마다 양 끝의 2개를 뺀 5 − 2 = 3(개)씩 12모서리에 있으므로 3 × 12 = ${pc84[2]}(개)입니다.`) +
    p(`한 면도 칠해지지 않은 쌓기나무는 안쪽의 3 × 3 × 3 = ${pc84[0]}(개)입니다.`) +
    p(`따라서 차는 ${pc84[2]} − ${pc84[0]} = ${pc84[2] - pc84[0]}(개)입니다.`),
    { similarOf: "6-2-u3-e3-mission-1" });

  const H85 = box(6, 6, 6), pc85 = paintCounts(H85, true);
  E(85, 128, "정육면체의 2개의 면만 칠해진 쌓기나무에서 색칠된 면의 넓이 구하기",
    p("한 모서리가 3cm인 쌓기나무를 쌓아서 한 모서리가 18cm인 정육면체 모양을 만들었다. 만들어진 정육면체의 모든 면에 페인트를 칠했을 때, 2개의 면만 칠해진 쌓기나무에서 색칠된 면의 넓이는 모두 몇 cm²인지 구하세요.") + iso(H85, {}),
    `${pc85[2] * 2 * 9}cm²`,
    p("한 모서리에 쌓기나무가 18 ÷ 3 = 6(개)씩 놓입니다.") +
    p(`2개의 면만 칠해진 쌓기나무는 모서리마다 양 끝의 2개를 뺀 6 − 2 = 4(개)씩 12모서리에 있으므로 4 × 12 = ${pc85[2]}(개)입니다.`) +
    p(`쌓기나무 한 면의 넓이는 3 × 3 = 9(cm²)이고 칠해진 면은 쌓기나무마다 2개이므로 ${pc85[2]} × 2 × 9 = ${pc85[2] * 2 * 9}(cm²)입니다.`),
    { similarOf: "6-2-u3-e3-mission-1" });

  const H87 = [[1, 1, 1], [1, 0, 1], [1, 1, 1]], pc87 = paintCounts(H87, true);
  E(87, 128, "쌓기나무 8개로 만든 모양에서 색칠된 면의 수가 4개인 쌓기나무의 개수 구하기",
    p("쌓기나무 8개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 4개인 쌓기나무는 모두 몇 개인가?") + iso(H87, {}),
    `${pc87[4]}개`,
    p("쌓기나무 8개가 가운데 한 칸을 비우고 둘러서 한 층으로 놓여 있습니다.") +
    p("위와 바닥의 면이 모두 칠해져 2개이고, 모서리 쪽 4개는 바깥쪽 2면, 변의 가운데 4개는 바깥쪽 1면과 가운데 빈 칸 쪽 1면이 칠해져 각각 2개가 더해집니다.") +
    p(`따라서 쌓기나무 8개가 모두 4개의 면이 칠해지므로 ${pc87[4]}개입니다.`),
    { similarOf: "6-2-u3-e3-exploration" });

  const H89 = box(2, 4, 2), pc89 = paintCounts(H89, true);
  E(89, 128, "직육면체 모양으로 쌓은 쌓기나무에서 색칠된 면의 수가 2개인 쌓기나무의 개수 구하기",
    p("오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥면을 포함한 모든 면에 색을 칠하였다. 색칠된 면의 수가 2개인 쌓기나무는 모두 몇 개인가?") + iso(H89, {}),
    `${pc89[2]}개`,
    p("가로 4개, 세로 2개, 높이 2층으로 쌓았으므로 쌓기나무는 모두 4 × 2 × 2 = 16(개)입니다.") +
    p("세로가 2개이고 높이가 2층이므로 어느 쌓기나무든 앞이나 뒤의 면 하나와 위나 바닥의 면 하나는 칠해집니다. 가로 방향 양 끝에 있는 쌓기나무는 옆면도 하나 더 칠해져 3개가 됩니다.") +
    p(`따라서 2개의 면이 칠해진 쌓기나무는 가로의 가운데 2줄에 있는 2 × 2 × 2 = ${pc89[2]}(개)입니다.`),
    { similarOf: "6-2-u3-e3-exploration" });

  const H90 = box(3, 6, 2), pc90 = paintCounts(H90, true);
  E(90, 128, "직육면체 모양으로 쌓은 쌓기나무에서 색칠된 면의 수가 1개인 쌓기나무의 개수 구하기",
    p("오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥면을 포함한 모든 면에 색을 칠하였다. 색칠된 면의 수가 1개인 쌓기나무는 모두 몇 개인가?") + iso(H90, {}),
    `${pc90[1]}개`,
    p("가로 6개, 세로 3개, 높이 2층으로 쌓았으므로 쌓기나무는 모두 6 × 3 × 2 = 36(개)입니다.") +
    p("높이가 2층이므로 어느 쌓기나무든 위나 바닥의 면 하나는 칠해집니다. 가로의 양 끝이나 세로의 앞·뒤 줄에 있으면 면이 더 칠해집니다.") +
    p(`그러므로 칠해진 면이 1개인 쌓기나무는 가로의 가운데 4줄, 세로의 가운데 1줄에 있는 4 × 1 × 2 = ${pc90[1]}(개)입니다.`),
    { similarOf: "6-2-u3-e3-exploration" });
  // 54번(124쪽): 위, 앞, 옆에서 본 모양을 보고 필요한 쌓기나무의 최대 개수
  const c54 = [[0, 0], [0, 1], [0, 3], [1, 0], [1, 1], [1, 2], [1, 3], [2, 0], [2, 1], [2, 2], [2, 3]], r54 = solveV(c54, 3, 4, [3, 3, 2, 1], [2, 2, 3], true);
  E(54, 124, "위, 앞, 옆에서 본 모양을 보고 필요한 쌓기나무의 최대 개수 구하기",
    p("위, 앞, 옆에서 본 모양이 다음과 같이 되도록 쌓을 때, 필요한 쌓기나무는 최대 몇 개인가?") + wrapRow([silFig("위", cellRows(c54, 3, 4), 4, 4, 0, 0, 28), heightFig("앞", [3, 3, 2, 1], 4, 28), heightFig("옆", [2, 2, 3], 4, 28)]),
    `${r54.max}개`,
    p("앞에서 본 모양의 높이는 왼쪽 줄부터 3개, 3개, 2개, 1개이고, 옆에서 본 모양의 높이는 앞쪽 줄부터 2개, 2개, 3개입니다.") +
    p("각 칸에는 두 높이 중 작은 쪽까지 쌓을 수 있습니다. 앞쪽 줄은 (2, 2, 2, 1)개, 가운데 줄은 (2, 2, 2, 1)개, 뒤쪽 줄은 (3, 3, 1)개까지 쌓을 수 있고, 모두 쌓아도 앞과 옆에서 본 모양이 그대로입니다.") +
    p(`따라서 (2 + 2 + 2 + 1) + (2 + 2 + 2 + 1) + (3 + 3 + 1) = ${r54.max}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });
  // ================= 유사문제 연결(copyOf 대상에 유사문제가 없을 때, 같은 풀이 방법의 유형) =================
  const SIM = {
    1: "6-2-u3-e1-example-1", 2: "6-2-u3-e1-mission-1", 3: "6-2-u3-e1-mission-1", 4: "6-2-u3-e1-mission-3", 5: "6-2-u3-e1-mission-5", 6: "6-2-u3-e1-mission-1",
    7: "6-2-u3-e1-mission-5", 10: "6-2-u3-e1-mission-1", 12: "6-2-u3-e1-example-1", 13: "6-2-u3-e1-mission-1", 15: "6-2-u3-e1-mission-6", 17: "6-2-u3-e1-mission-1",
    24: "6-2-u3-e1-mission-1", 45: "6-2-u3-e2-mission-1", 65: "6-2-u3-e2-exploration-2", 66: "6-2-u3-e2-example-1", 68: "6-2-u3-e4-mission-3-2", 69: "6-2-u3-e4-mission-2",
    75: "6-2-u3-e4-mission-5", 77: "6-2-u3-e4-mission-5", 78: "6-2-u3-e2-example-4", 99: "6-2-u3-e3-example-1", 105: "6-2-u3-e3-exploration"
  };
  Object.keys(SIM).forEach(no => { const key = Object.keys(R).find(k => new RegExp(`^6-2i-u3-p1(1[7-9]|2\\d|3[01])-practice-${no}$`).test(k)); if (key) R[key].similarOf = SIM[no]; });
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-21: 일품 6-2 · 5단원 원의 넓이 — 본책 PDF 59~68쪽(인쇄 64~73쪽): 개념탐구·예제·Mission 원문 66문항.
// 틀은 source-6-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM62 에 항목을 넣는다).
// 키: 6-2i-u5-p{교재 PDF 쪽}-{exploration|example|mission}-{번호}
// 값: { unit, pdfPage, printedPage, label, section, group, name, prompt, answer, solution, answerVisual?, hold?, copyOf?, similarOf? }
// 실력·심화 6-2 의 같은 문제는 copyOf, 방법이 같고 수가 다른 문제는 similarOf 로 연결한다.
(() => {
  "use strict";
  const R = window.HSE_ILPUM62 = window.HSE_ILPUM62 || {};

  // ---------- 마크업 도우미 ----------
  const f = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const m = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${f(n, d)}</span>`;
  const p = s => `<p>${s}</p>`;

  // ---------- SVG 도우미 (검정·회색만, 글자 획 없음) ----------
  const INK = "#222", GR = "#c9c9c9", MID = "#6b6b6b";
  const N = v => Math.round(v * 100) / 100;
  const sv = (w, h, max, label, body) => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const ln = (x1, y1, x2, y2, w = 1.4, d = "") => `<line x1="${N(x1)}" y1="${N(y1)}" x2="${N(x2)}" y2="${N(y2)}" stroke="${INK}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
  const tx = (x, y, s, fs = 15, anchor = "middle") => `<text x="${N(x)}" y="${N(y)}" font-size="${fs}" text-anchor="${anchor}" fill="#111" stroke="none" font-weight="400">${s}</text>`;
  const ci = (cx, cy, r, fill = "none", w = 1.4, d = "") => `<circle cx="${N(cx)}" cy="${N(cy)}" r="${N(r)}" fill="${fill}" stroke="${INK}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
  const dot = (x, y, r = 2.4) => `<circle cx="${N(x)}" cy="${N(y)}" r="${r}" fill="${INK}" stroke="none"/>`;
  const pg = (pts, fill = "none", w = 1.4, d = "") => `<polygon points="${pts.map(q => N(q[0]) + "," + N(q[1])).join(" ")}" fill="${fill}" stroke="${INK}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
  const pl = (pts, w = 1.4, d = "") => `<polyline points="${pts.map(q => N(q[0]) + "," + N(q[1])).join(" ")}" fill="none" stroke="${INK}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
  const rc = (x, y, w, h, fill = "none", sw = 1.4, rx = 0) => `<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="${N(h)}" rx="${rx}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
  // 수학 각도(반시계, 도) → 화면 좌표
  const P = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
  // 호 경로(조각만, 반시계 a0→a1)
  const arcD = (cx, cy, r, a0, a1) => { const s = P(cx, cy, r, a0), e = P(cx, cy, r, a1); return `M${N(s[0])} ${N(s[1])} A${N(r)} ${N(r)} 0 ${(a1 - a0) % 360 > 180 ? 1 : 0} 0 ${N(e[0])} ${N(e[1])}`; };
  const arc = (cx, cy, r, a0, a1, w = 1.4, d = "") => `<path d="${arcD(cx, cy, r, a0, a1)}" fill="none" stroke="${INK}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
  // 부채꼴(중심 포함 닫힌 도형)
  const sector = (cx, cy, r, a0, a1, fill = "none", w = 1.4) => { const s = P(cx, cy, r, a0); return `<path d="M${N(cx)} ${N(cy)} L${N(s[0])} ${N(s[1])} ${arcD(cx, cy, r, a0, a1).replace(/^M[^A]*/, "")} Z" fill="${fill}" stroke="${INK}" stroke-width="${w}"/>`; };
  // 치수선(점선) + 글자: 글자 뒤 흰 바탕
  const lab = (x, y, s, fs = 14, anchor = "middle") => `<rect x="${N(x - (anchor === "middle" ? s.length * fs * 0.3 : 0) - 2)}" y="${N(y - fs * 0.85)}" width="${N(s.length * fs * 0.6 + 4)}" height="${N(fs * 1.1)}" fill="#fff" stroke="none"/>` + tx(x, y, s, fs, anchor);
  const dim = (x1, y1, x2, y2, s, fs = 14) => ln(x1, y1, x2, y2, 1.1, "2 3.5") + lab((x1 + x2) / 2, (y1 + y2) / 2 + fs * 0.35, s, fs);
  const sq = (x, y, s) => `<path d="M${x} ${y + s} h${s} v${-s}" fill="none" stroke="${INK}" stroke-width="1"/>`;
  // 직각 표시(꼭짓점 (x,y), 두 방향 단위벡터)
  const ra = (x, y, ux, uy, vx, vy, s = 8) => `<path d="M${N(x + ux * s)} ${N(y + uy * s)} L${N(x + (ux + vx) * s)} ${N(y + (uy + vy) * s)} L${N(x + vx * s)} ${N(y + vy * s)}" fill="none" stroke="${INK}" stroke-width="1"/>`;

  const G = {
    1: "개념탐구 1 원주와 원주율",
    2: "개념탐구 2 부채꼴의 호의 길이",
    3: "개념탐구 3 원과 부채꼴의 넓이 ①",
    4: "개념탐구 4 원과 부채꼴의 넓이 ②",
    5: "개념탐구 5 색칠한 부분의 넓이 ①"
  };
  const labelOf = (section, number) => section === "exploration" ? `개념탐구 ${number}` : section === "example" ? `예제 ${number}` : `Mission ${number}`;
  const add = (pdfPage, section, number, group, name, prompt, answer, solution, extra) => {
    R[`6-2i-u5-p${pdfPage}-${section}-${number}`] = Object.assign({
      unit: 5, pdfPage, printedPage: pdfPage + 5, label: labelOf(section, number), section, group, name, prompt, answer, solution
    }, extra || {});
  };
  const link = (pdfPage, section, number, group, name, copyOf, similarOf) => {
    R[`6-2i-u5-p${pdfPage}-${section}-${number}`] = Object.assign({
      unit: 5, pdfPage, printedPage: pdfPage + 5, label: labelOf(section, number), section, group, name, copyOf
    }, similarOf ? { similarOf } : {});
  };
  const steps = list => list.map(s => p(s)).join("");

  // =====================================================================
  // 59쪽 (인쇄 64쪽) — 개념탐구 1 원주와 원주율
  // =====================================================================
  {
    const cx = 85, cy = 80, r = 66;
    const hex = [0, 1, 2, 3, 4, 5].map(i => P(cx, cy, r, 90 + 60 * i));
    const fig = sv(380, 160, 420, "원 안의 정육각형과 원 밖의 정사각형",
      ci(cx, cy, r) + pg(hex, GR) +
      rc(225, 14, 132, 132) + ci(291, 80, 66));
    add(59, "exploration", 1, G[1], "원주율이 3보다 크고 4보다 작은 까닭 설명하기",
      p("다음 그림을 보고 원주율의 크기가 3보다 크고 4보다 작은 이유를 설명해 보세요.") + fig,
      "원주는 원 안의 정육각형의 둘레(지름의 3배)보다 길고 원 밖의 정사각형의 둘레(지름의 4배)보다 짧으므로, 원주율은 3보다 크고 4보다 작습니다.",
      steps([
        "원 안의 정육각형은 한 변의 길이가 원의 반지름과 같습니다. 그래서 정육각형의 둘레는 반지름의 6배, 곧 지름의 3배입니다.",
        "원 밖의 정사각형은 한 변의 길이가 원의 지름과 같습니다. 그래서 정사각형의 둘레는 지름의 4배입니다.",
        "원의 둘레(원주)는 정육각형의 둘레보다 길고 정사각형의 둘레보다 짧으므로, 원주는 지름의 3배보다 길고 지름의 4배보다 짧습니다.",
        "원주율은 (원주) ÷ (지름)이므로 3보다 크고 4보다 작습니다."
      ]),
      { similarOf: "6-2-u5-e1-exploration" });
  }

  add(59, "example", "1-1", G[1], "굴렁쇠가 굴러간 거리 구하기",
    p("현경이는 반지름이 25 cm인 굴렁쇠를 4바퀴 굴렸습니다. 굴렁쇠가 굴러간 거리를 구하세요. (원주율은 3.1로 계산합니다.)"),
    "620 cm",
    steps([
      "굴렁쇠의 지름은 25 × 2 = 50 (cm)입니다.",
      "굴렁쇠가 한 바퀴 굴러간 거리는 원주와 같으므로 50 × 3.1 = 155 (cm)입니다.",
      "4바퀴 굴러간 거리는 155 × 4 = 620 (cm)입니다."
    ]),
    { similarOf: "6-2-u5-e1-mission-1" });
  link(59, "example", "1-2", G[1], "사분원의 호의 길이로 원주율 구하기", "6-2-u5-practice-7", "6-2-u5-e1-example-1");
  link(59, "example", "1-3", G[1], "지름 위에 원을 뚫은 도형의 둘레", "6-2-u5-e1-example-2");
  link(59, "example", "1-4", G[1], "나이테의 길이의 합", "6-2-u5-e1-mission-3");
  link(59, "example", "1-5", G[1], "트랙 출발선의 차이", "6-2-u5-e1-example-4");

  // =====================================================================
  // 60쪽 (인쇄 65쪽) — Mission (개념탐구 1)
  // =====================================================================
  add(60, "mission", 1, G[1], "원주의 차로 두 원의 반지름 구하기",
    p("수현이는 길이가 1.2 m인 끈 1개를 2개로 잘라 잘려진 끈을 이용해 원 2개를 만들었습니다. 이때, 만들어진 두 원의 원주의 길이의 차가 30 cm일 때, 두 원의 반지름의 길이를 각각 구하세요. (단, 원주율은 3으로 계산합니다.)"),
    "12.5 cm, 7.5 cm",
    steps([
      "끈의 길이는 1.2 m = 120 cm이므로, 두 원의 원주의 합은 120 cm이고 차는 30 cm입니다.",
      "큰 원의 원주는 (120 + 30) ÷ 2 = 75 (cm), 작은 원의 원주는 120 − 75 = 45 (cm)입니다.",
      "큰 원의 지름은 75 ÷ 3 = 25 (cm)이므로 반지름은 25 ÷ 2 = 12.5 (cm)입니다.",
      "작은 원의 지름은 45 ÷ 3 = 15 (cm)이므로 반지름은 15 ÷ 2 = 7.5 (cm)입니다."
    ]));

  add(60, "mission", 2, G[1], "정사각형 안의 원으로 원주율 구하기",
    p("지석이는 보름달을 찍은 사진을 오른쪽과 같이 정사각형 모양으로 꼭 맞게 잘랐습니다. 그리고 사진에 있는 보름달의 둘레의 길이와 정사각형의 둘레의 길이의 차를 12 cm로 계산했다면 지석이는 원주율을 얼마로 하여 계산한 것인가요?") +
    sv(200, 180, 220, "정사각형 안에 꼭 맞는 원", rc(30, 14, 140, 140) + ci(100, 84, 70, GR) + dim(30, 170, 170, 170, "15 cm")),
    "3.2",
    steps([
      "보름달의 지름은 정사각형의 한 변과 같은 15 cm입니다.",
      "정사각형의 둘레는 15 × 4 = 60 (cm)입니다.",
      "보름달의 둘레는 60 − 12 = 48 (cm)입니다. (정사각형의 둘레가 더 깁니다.)",
      "원주율은 (원주) ÷ (지름) = 48 ÷ 15 = 3.2입니다."
    ]));

  add(60, "mission", 3, G[1], "넓이가 30 cm²인 직사각형 안의 가장 큰 원의 둘레",
    p("가로, 세로의 길이가 모두 자연수이고 넓이가 30 cm²인 직사각형 안에 그릴 수 있는 원 중에서 크기가 가장 큰 원의 둘레를 구하세요. (단, 원주율은 3.14로 계산합니다.)") +
    sv(220, 130, 240, "넓이가 30 cm²인 직사각형", rc(30, 20, 160, 90) + tx(110, 70, "30 cm²", 17)),
    "15.7 cm",
    steps([
      "넓이가 30 cm²이고 가로, 세로가 모두 자연수인 직사각형은 1×30, 2×15, 3×10, 5×6입니다.",
      "직사각형 안에 그릴 수 있는 가장 큰 원의 지름은 짧은 변의 길이와 같습니다.",
      "짧은 변이 가장 긴 경우는 5 × 6인 직사각형이므로 가장 큰 원의 지름은 5 cm입니다.",
      "원의 둘레는 5 × 3.14 = 15.7 (cm)입니다."
    ]));

  link(60, "mission", 4, G[1], "나이테의 둘레의 합", "6-2-u5-practice-5", "6-2-u5-e1-mission-3");

  add(60, "mission", 5, G[1], "쟁반이 굴러간 바퀴 수",
    p(`반지름 21 cm인 원 모양의 쟁반을 몇 바퀴 굴렸더니 굴러간 거리가 1452 cm였습니다. 쟁반을 몇 바퀴 굴린 것인지 구하세요. (단, 원주율은 ${f(22, 7)}로 합니다.)`),
    "11바퀴",
    steps([
      `쟁반의 지름은 21 × 2 = 42 (cm)이므로 한 바퀴 굴러간 거리(원주)는 42 × ${f(22, 7)} = 132 (cm)입니다.`,
      "굴러간 거리가 1452 cm이므로 굴린 바퀴 수는 1452 ÷ 132 = 11(바퀴)입니다."
    ]),
    { similarOf: "6-2-u5-t6" });

  link(60, "mission", 6, G[1], "가장 큰 원의 원주 구하기", "6-2-u5-e1-mission-2");
  link(60, "mission", 7, G[1], "훌라후프의 반지름 구하기", "6-2-u5-practice-13", "6-2-u5-e1-mission-5");

  {
    const x0 = 80, x1 = 280, top = 40, bot = 160, mid = 100;
    const body = `<path d="M${x0} ${top} H${x1} A60 60 0 0 1 ${x1} ${bot} H${x0} A60 60 0 0 1 ${x0} ${top} Z" fill="${GR}" stroke="${INK}" stroke-width="1.5"/>` +
      ln(x0, top, x0, bot, 1.4, "4 3") + ln(x1, top, x1, bot, 1.4, "4 3") + dot(x0, mid) + dot(x1, mid) +
      `<path d="M${x0} ${top} Q${x0 + 42} ${mid} ${x0} ${bot}" fill="none" stroke="${INK}" stroke-width="1.1" stroke-dasharray="2 3.5"/>` +
      lab(x0 + 30, mid + 5, "60 m", 15) +
      `<path d="M${x0} ${bot + 4} Q${(x0 + x1) / 2} ${bot + 28} ${x1} ${bot + 4}" fill="none" stroke="${INK}" stroke-width="1.1" stroke-dasharray="2 3.5"/>` + lab((x0 + x1) / 2, bot + 26, "90 m", 15);
    add(60, "mission", 8, G[1], "트랙을 10바퀴 도는 데 20분이 걸릴 때 1분 동안 달린 거리",
      p("성희는 그림과 같이 양쪽이 반원 모양인 트랙을 따라 10바퀴 도는 데 20분이 걸렸습니다. 성희는 1분 동안 몇 m를 달린 셈인가요? (단, 원주율은 3.1로 합니다.)") +
      sv(360, 210, 400, "양쪽이 반원 모양인 트랙", body),
      "183 m",
      steps([
        "트랙의 두 반원을 합치면 지름이 60 m인 원 1개입니다. 원의 둘레는 60 × 3.1 = 186 (m)입니다.",
        "직선 구간은 두 번 있으므로 90 × 2 = 180 (m)입니다.",
        "트랙 한 바퀴의 길이는 186 + 180 = 366 (m)입니다.",
        "10바퀴는 366 × 10 = 3660 (m)이고 20분이 걸렸으므로, 1분 동안 3660 ÷ 20 = 183 (m)를 달린 셈입니다."
      ]));
  }

  // =====================================================================
  // 61쪽 (인쇄 66쪽) — 개념탐구 2 부채꼴의 호의 길이
  // =====================================================================
  {
    const d = 38, rr = d / 2;
    // 가: 2행 3열
    const gx = 40, gy = 28;
    let a = "";
    for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) a += ci(gx + rr + j * d, gy + rr + i * d, rr, GR);
    const W = 3 * d, H = 2 * d;
    a += `<path d="M${gx + rr} ${gy} H${gx + W - rr} A${rr} ${rr} 0 0 1 ${gx + W} ${gy + rr} V${gy + H - rr} A${rr} ${rr} 0 0 1 ${gx + W - rr} ${gy + H} H${gx + rr} A${rr} ${rr} 0 0 1 ${gx} ${gy + H - rr} V${gy + rr} A${rr} ${rr} 0 0 1 ${gx + rr} ${gy} Z" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
    a += tx(gx - 14, 22, "가", 17);
    // 나: 삼각형 배열(위 1, 가운데 2, 아래 3)
    const tx0 = 220, ty0 = 28;
    const cs = [[tx0 + 1.5 * d, ty0 + rr], [tx0 + d, ty0 + rr + d * 0.866], [tx0 + 2 * d, ty0 + rr + d * 0.866],
      [tx0 + rr, ty0 + rr + 1.732 * d], [tx0 + rr + d, ty0 + rr + 1.732 * d], [tx0 + rr + 2 * d, ty0 + rr + 1.732 * d]];
    cs.forEach(c => { a += ci(c[0], c[1], rr, GR); });
    // 끈: 큰 정삼각형 둘레(바깥 접선 + 세 모서리 호)
    const A1 = cs[0], B1 = cs[3], C1 = cs[5];
    // 세 꼭짓점 원의 중심을 잇는 삼각형의 바깥쪽 평행선 + 모서리 호
    const cen = [(A1[0] + B1[0] + C1[0]) / 3, (A1[1] + B1[1] + C1[1]) / 3];
    const vs = [A1, C1, B1];
    let path = "";
    const outward = (u, v) => { const dx = v[0] - u[0], dy = v[1] - u[1], L = Math.hypot(dx, dy); let nx = dy / L, ny = -dx / L; const mx = (u[0] + v[0]) / 2 - cen[0], my = (u[1] + v[1]) / 2 - cen[1]; if (nx * mx + ny * my < 0) { nx = -nx; ny = -ny; } return [nx, ny]; };
    const seg = [];
    for (let i = 0; i < 3; i++) { const u = vs[i], v = vs[(i + 1) % 3]; const o = outward(u, v); seg.push([[u[0] + o[0] * rr, u[1] + o[1] * rr], [v[0] + o[0] * rr, v[1] + o[1] * rr]]); }
    path = `M${N(seg[0][0][0])} ${N(seg[0][0][1])} L${N(seg[0][1][0])} ${N(seg[0][1][1])} A${rr} ${rr} 0 0 1 ${N(seg[1][0][0])} ${N(seg[1][0][1])} L${N(seg[1][1][0])} ${N(seg[1][1][1])} A${rr} ${rr} 0 0 1 ${N(seg[2][0][0])} ${N(seg[2][0][1])} L${N(seg[2][1][0])} ${N(seg[2][1][1])} A${rr} ${rr} 0 0 1 ${N(seg[0][0][0])} ${N(seg[0][0][1])} Z`;
    a += `<path d="${path}" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
    a += tx(tx0 - 8, 22, "나", 17);
    add(61, "exploration", 2, G[2], "통 6개를 두 가지 방법으로 묶는 끈의 길이",
      p("밑면의 지름이 16 cm인 둥근 기둥 모양의 통 6개를 오른쪽 그림과 같이 2가지 방법으로 끈을 1바퀴 돌려 묶으려고 합니다. 가에 필요한 끈의 길이와 나에 필요한 끈의 길이를 각각 구하세요. (단, 끈을 묶는 매듭은 생각하지 않습니다. 또, 원주율은 3.1로 계산합니다.)") +
      sv(360, 190, 420, "통 6개를 묶는 두 가지 방법", a),
      "가: 145.6 cm, 나: 145.6 cm",
      steps([
        "끈은 곧은 부분과 굽은 부분으로 이루어져 있습니다. 굽은 부분은 두 경우 모두 통 둘레의 곡선 6조각을 합치면 지름이 16 cm인 원의 둘레 1개와 같습니다. 16 × 3.1 = 49.6 (cm)",
        "가의 곧은 부분은 지름이 16 cm인 통의 지름 2개만큼인 긴 부분 2개와 지름 1개만큼인 짧은 부분 2개입니다. 16 × 2 × 2 + 16 × 2 = 96 (cm)이므로 가의 끈은 96 + 49.6 = 145.6 (cm)입니다.",
        "나의 곧은 부분은 한 변이 통의 지름 2개만큼인 정삼각형의 세 변입니다. 16 × 2 × 3 = 96 (cm)이므로 나의 끈은 96 + 49.6 = 145.6 (cm)입니다.",
        "따라서 가와 나에 필요한 끈의 길이는 모두 145.6 cm입니다."
      ]),
      { similarOf: "6-2-u5-e1-mission-4" });
  }

  const cap = s => `<div style="font-size:15px;margin:0 0 -4px 4px">${s}</div>`;
  const two = (a, b) => `<div style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center;align-items:flex-end"><div style="flex:1 1 220px;max-width:280px">${a}</div><div style="flex:1 1 220px;max-width:280px">${b}</div></div>`;
  const dotted = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="1.1" stroke-dasharray="2 3.5"/>`;

  // 예제 2-1
  {
    const cx = 60, cy = 140, r = 110;
    const c1 = sector(cx, cy, r, 0, 150, GR, 1.6) + arc(cx, cy, 24, 0, 150, 1.2) + tx(cx + 4, cy - 30, "150°", 14) +
      dotted(`M${cx} ${cy + 8} Q${cx + r / 2} ${cy + 26} ${cx + r} ${cy + 8}`) + lab(cx + r / 2, cy + 26, "6 cm", 14);
    const cx2 = 40, cy2 = 175, r2 = 120, a2 = 80 * Math.PI / 180;
    const c2 = sector(cx2, cy2, r2, 0, 80, GR, 1.6) + arc(cx2, cy2, r2 + 14, 0, 80, 1.3) +
      ln(cx2 + r2, cy2, cx2 + r2 + 18, cy2, 1.2) + ln(cx2 + Math.cos(a2) * r2, cy2 - Math.sin(a2) * r2, cx2 + Math.cos(a2) * (r2 + 18), cy2 - Math.sin(a2) * (r2 + 18), 1.2) +
      lab(cx2 + 128, cy2 - 62, "12.56 cm", 13) +
      dotted(`M${cx2} ${cy2 + 8} Q${cx2 + r2 / 2} ${cy2 + 26} ${cx2 + r2} ${cy2 + 8}`) + lab(cx2 + r2 / 2, cy2 + 26, "9 cm", 14);
    add(61, "example", "2-1", G[2], "중심각과 호의 길이 구하기",
      p("다음 각 그림에서 중심각의 크기와 호의 길이를 구하세요. (단, 원주율은 3.14로 계산합니다.)") +
      two(cap("(1)") + sv(200, 190, 260, "중심각이 150°인 부채꼴", c1), cap("(2)") + sv(200, 200, 260, "호의 길이가 12.56 cm인 부채꼴", c2)),
      "(1) 중심각 150°, 호의 길이 15.7 cm (2) 중심각 80°, 호의 길이 12.56 cm",
      steps([
        `(1) 중심각은 그림에 나온 150°입니다. 반지름이 6 cm인 원의 둘레는 6 × 2 × 3.14 = 37.68 (cm)이고, 호의 길이는 원주의 ${f(150, 360)}이므로 37.68 × ${f(150, 360)} = 15.7 (cm)입니다.`,
        "(2) 호의 길이는 그림에 나온 12.56 cm입니다. 반지름이 9 cm인 원의 둘레는 9 × 2 × 3.14 = 56.52 (cm)입니다.",
        `(2) 호의 길이가 원주의 몇 분의 몇인지 구하면 12.56 ÷ 56.52 = ${f(2, 9)}이므로, 중심각은 360° × ${f(2, 9)} = 80°입니다.`
      ]),
      { similarOf: "6-2-u5-e1-example-1" });
  }

  // 예제 2-2 (정사각형 둘레에 사분원을 이어 만든 도형)
  {
    const s = 14, x0 = 12 * s + 24, y0 = 3 * s + 18;
    const X = v => x0 + v * s, Y = v => y0 + v * s;
    const sec = (cx, cy, r, a0, a1) => sector(X(cx), Y(cy), r * s, a0, a1, GR, 1.5);
    const body = sec(3, 0, 3, 90, 180) + sec(3, 3, 6, 0, 90) + sec(0, 3, 9, 270, 360) + sec(0, 0, 12, 180, 270) +
      rc(X(0), Y(0), 3 * s, 3 * s, "#fff", 1.5) +
      ln(X(0) + 4, Y(3) + 16, X(3) - 4, Y(3) + 16, 1.1, "2 3.5") + lab(X(1.5), Y(3) + 21, "3 cm", 13);
    add(61, "example", "2-2", G[2], "사분원을 이어 만든 도형의 둘레",
      p(`오른쪽 도형은 한 변이 3 cm인 정사각형의 둘레에 원의 ${f(1, 4)}인 모양을 이어 만든 것입니다. 색칠한 부분의 둘레는 몇 cm인가요? (단, 원주율은 3.1로 계산합니다.)`) +
      sv(340, 260, 360, "정사각형 둘레에 사분원 4개를 이어 만든 도형", body),
      "70.5 cm",
      steps([
        "풀이 기준: 가운데 흰 정사각형의 둘레도 색칠한 부분의 둘레에 포함합니다.",
        `색칠한 부분은 반지름이 3 cm, 6 cm, 9 cm, 12 cm인 사분원 4개를 이어 붙인 도형입니다. 곡선 부분은 사분원의 호 4개이고, 그 길이는 각각 원주의 ${f(1, 4)}입니다.`,
        `호의 길이의 합은 (3 + 6 + 9 + 12) × 2 × 3.1 × ${f(1, 4)} = 30 × 2 × 3.1 ÷ 4 = 46.5 (cm)입니다.`,
        "바깥쪽 곧은 부분은 가장 큰 사분원의 위쪽 변 12 cm입니다.",
        "가운데 흰 정사각형의 둘레는 3 × 4 = 12 (cm)입니다.",
        "색칠한 부분의 둘레는 46.5 + 12 + 12 = 70.5 (cm)입니다."
      ]),
      { similarOf: "6-2s-u5-t3" });
  }

  // 예제 2-3 (서로 닿은 세 원 사이)
  {
    const r = 56;
    const A = [150, 60], B = [150 - r, 60 + r * 1.7320508], C = [150 + r, 60 + r * 1.7320508];
    const ang = (u, v) => Math.atan2(-(v[1] - u[1]), v[0] - u[0]) * 180 / Math.PI;
    const T = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2];
    const tAB = T(A, B), tBC = T(B, C), tCA = T(C, A);
    const shaded = `<path d="M${N(tAB[0])} ${N(tAB[1])} ${arcDShort(A, r, ang(A, B), ang(A, C)).replace(/^M[^A]*/, "")} ${arcDShort(C, r, ang(C, A), ang(C, B)).replace(/^M[^A]*/, "")} ${arcDShort(B, r, ang(B, C), ang(B, A)).replace(/^M[^A]*/, "")} Z" fill="${GR}" stroke="${INK}" stroke-width="1.4"/>`;
    function arcDShort(c, rad, a1, a2) {
      // a1 → a2 로 가까운 쪽 호(두 각의 차가 60°), 시작점은 첫 호만 사용
      let d = ((a2 - a1) % 360 + 540) % 360 - 180;
      const s = P(c[0], c[1], rad, a1), e = P(c[0], c[1], rad, a1 + d);
      return `M${N(s[0])} ${N(s[1])} A${rad} ${rad} 0 0 ${d > 0 ? 0 : 1} ${N(e[0])} ${N(e[1])}`;
    }
    const body = ci(A[0], A[1], r) + ci(B[0], B[1], r) + ci(C[0], C[1], r) + shaded + ln(A[0] - r, A[1], A[0] + r, A[1], 1.4) +
      dotted(`M${A[0] - r + 6} ${A[1] + 6} Q${A[0]} ${A[1] + 26} ${A[0] + r - 6} ${A[1] + 6}`) + lab(A[0], A[1] + 24, "30 cm", 14);
    add(61, "example", "2-3", G[2], "서로 닿은 세 원 사이의 둘레",
      p("오른쪽 그림에서 색칠한 부분의 둘레의 길이를 구하세요. (원주율: 3.1)") +
      sv(300, 240, 300, "서로 닿아 있는 크기가 같은 원 3개", body),
      "46.5 cm",
      steps([
        "크기가 같은 세 원이 서로 닿아 있으므로 세 원의 중심을 이으면 한 변이 30 cm인 정삼각형이 됩니다.",
        `정삼각형의 한 각은 60°이므로, 색칠한 부분의 둘레를 이루는 곡선은 각각 중심각이 60°인 호이고 길이는 원주의 ${f(60, 360)} = ${f(1, 6)}입니다.`,
        `원주는 30 × 3.1 = 93 (cm)이므로 호 한 개의 길이는 93 ÷ 6 = 15.5 (cm)입니다.`,
        "호가 3개이므로 색칠한 부분의 둘레는 15.5 × 3 = 46.5 (cm)입니다."
      ]));
  }

  link(61, "example", "2-4", G[2], "원 7개를 묶은 끈의 길이", "6-2-u5-e1-example-3");

  // =====================================================================
  // 62쪽 (인쇄 67쪽) — Mission (개념탐구 2)
  // =====================================================================
  {
    const cx = 120, cy = 120, r = 100;
    const body = sector(cx, cy, r, 0, 240, "none", 1.6) + arc(cx, cy, 24, 240, 360, 1.2) + tx(cx + 54, cy + 40, "120°", 14) +
      dotted(`M${cx + 4} ${cy - 5} Q${cx + r / 2} ${cy - 24} ${cx + r - 2} ${cy - 5}`) + lab(cx + r / 2, cy - 17, "3 cm", 14);
    add(62, "mission", 1, G[2], "부채꼴의 호의 길이 구하기",
      p(`오른쪽 부채꼴의 호의 길이를 구하세요. (원주율: ${f(22, 7)})`) + sv(240, 240, 240, "중심각이 240°인 부채꼴", body),
      `${m(12, 4, 7)} cm`,
      steps([
        "그림에서 빠진 부분의 각이 120°이므로 부채꼴의 중심각은 360° − 120° = 240°입니다.",
        `반지름이 3 cm인 원의 둘레는 3 × 2 × ${f(22, 7)} = ${f(132, 7)} (cm)입니다.`,
        `호의 길이는 원주의 ${f(240, 360)} = ${f(2, 3)}이므로 ${f(132, 7)} × ${f(2, 3)} = ${f(88, 7)} = ${m(12, 4, 7)} (cm)입니다.`
      ]),
      { similarOf: "6-2-u5-e1-example-1" });
  }
  link(62, "mission", 2, G[2], "호의 길이로 반지름 구하기", "6-2-u5-e1-example-1");

  {
    const s = 4.2, cx = 150, cy = 148, Rp = 20 / (2 * Math.sin(Math.PI / 5)) * s, r = 10 * s;
    const V = [0, 1, 2, 3, 4].map(k => P(cx, cy, Rp, 90 + 72 * k));
    const th = k => 90 + 72 * k + 36;
    let d = "";
    for (let k = 0; k < 5; k++) {
      const n = th(k), u = P(V[k][0], V[k][1], r, n), v = P(V[(k + 1) % 5][0], V[(k + 1) % 5][1], r, n), nx = P(V[(k + 1) % 5][0], V[(k + 1) % 5][1], r, n + 72);
      d += (k === 0 ? `M${N(u[0])} ${N(u[1])} ` : "") + `L${N(v[0])} ${N(v[1])} A${N(r)} ${N(r)} 0 0 0 ${N(nx[0])} ${N(nx[1])} `;
    }
    d += "Z";
    let body = V.map(c => ci(c[0], c[1], r)).join("") + `<path d="${d}" fill="none" stroke="${INK}" stroke-width="2"/>` +
      ln(V[0][0], V[0][1], V[0][0], V[0][1] - r, 1.2) + dot(V[0][0], V[0][1]) + lab(V[0][0] - 52, V[0][1] - r - 2, "10 cm", 14);
    add(62, "mission", 3, G[2], "원 5개를 묶은 끈의 길이",
      p("오른쪽 그림은 반지름이 10 cm인 원 5개를 끈으로 묶어 놓은 것입니다. 묶은 끈의 길이를 구하세요. (단, 매듭의 길이는 생각하지 않으며, 원주율은 3.1로 계산합니다.)") +
      sv(300, 270, 320, "반지름이 10 cm인 원 5개를 묶은 끈", body),
      "162 cm",
      steps([
        "끈은 곧은 부분 5개와 굽은 부분 5개로 이루어져 있습니다.",
        "곧은 부분은 이웃한 두 원의 중심 사이의 거리와 같으므로 지름과 같은 20 cm이고, 5개이므로 20 × 5 = 100 (cm)입니다.",
        "굽은 부분 5개를 모두 합치면 중심각의 합이 360°이므로 반지름이 10 cm인 원의 둘레 1개와 같습니다. 10 × 2 × 3.1 = 62 (cm)",
        "끈의 길이는 100 + 62 = 162 (cm)입니다."
      ]),
      { similarOf: "6-2-u5-e1-example-3" });
  }
  link(62, "mission", 4, G[2], "캔 5개를 두 번 묶은 끈의 길이", "6-2-u5-e1-mission-4");

  {
    const s = 22, cx = 160, cy = 120, R5 = 5 * s;
    const body = `<path d="M${cx - R5} ${cy} A${R5} ${R5} 0 0 1 ${cx + R5} ${cy} A${R5} ${R5} 0 0 1 ${cx - R5} ${cy} Z" fill="none" stroke="${INK}" stroke-width="1.6"/>` +
      `<path d="M${cx - R5} ${cy} A${3 * s} ${3 * s} 0 0 1 ${cx + s} ${cy} Z" fill="${GR}" stroke="${INK}" stroke-width="1.5"/>` +
      `<path d="M${cx - R5} ${cy} A${R5} ${R5} 0 0 0 ${cx + R5} ${cy} A${2 * s} ${2 * s} 0 0 1 ${cx + s} ${cy} Z" fill="${GR}" stroke="${INK}" stroke-width="1.5"/>` +
      ln(cx - R5, cy, cx + R5, cy, 1.5) +
      dotted(`M${cx + s + 4} ${cy - 4} Q${cx + s + 2 * s} ${cy - 22} ${cx + R5 - 4} ${cy - 4}`) + lab(cx + s + 2 * s, cy - 14, "4 cm", 14) +
      dotted(`M${cx - R5 + 4} ${cy + 6} Q${cx - R5 + 3 * s} ${cy + 22} ${cx + s - 4} ${cy + 6}`) + lab(cx - R5 + 3 * s, cy + 20, "6 cm", 14);
    add(62, "mission", 5, G[2], "큰 원의 지름 위에 반원 2개를 그린 도형의 둘레",
      p("오른쪽 그림은 큰 원의 지름 위에 2개의 반원을 그린 것입니다. 색칠한 부분의 둘레의 길이를 구하세요. (단, 원주율은 3.14로 계산합니다.)") +
      sv(320, 250, 340, "큰 원의 지름 위에 반원 2개를 그린 도형", body),
      "31.4 cm",
      steps([
        "큰 원의 지름은 6 + 4 = 10 (cm)입니다.",
        "색칠한 부분의 둘레는 지름이 6 cm인 반원의 호, 큰 원의 아래쪽 반원의 호, 지름이 4 cm인 반원의 호로 이루어져 있습니다. (지름 위의 곧은 선은 색칠한 부분 안쪽에 있거나 이웃한 색칠한 부분과 맞닿아 있어 둘레에 들어가지 않습니다.)",
        "지름이 6 cm인 반원의 호는 6 × 3.14 ÷ 2 = 9.42 (cm)입니다.",
        "큰 원의 아래쪽 반원의 호는 10 × 3.14 ÷ 2 = 15.7 (cm)입니다.",
        "지름이 4 cm인 반원의 호는 4 × 3.14 ÷ 2 = 6.28 (cm)입니다.",
        "따라서 둘레는 9.42 + 15.7 + 6.28 = 31.4 (cm)입니다."
      ]));
  }

  {
    const s = 14, x0 = 30, y0 = 20, S = 20 * s;
    const X = v => x0 + v * s, Y = v => y0 + v * s;
    const star = `M${X(10)} ${Y(0)} ` + [[20, 0, 180, 270], [20, 20, 90, 180], [0, 20, 0, 90], [0, 0, 270, 360]].map(a => arcD(X(a[0]), Y(a[1]), 10 * s, a[2], a[3]).replace(/^M[^A]*/, "")).join(" ") + " Z";
    const body = rc(x0, y0, S, S, GR, 1.6) + ci(X(10), Y(10), 10 * s, "#fff", 1.5) + `<path d="${star}" fill="${GR}" stroke="${INK}" stroke-width="1.5"/>` +
      [[0, 0, 1, 1], [20, 0, -1, 1], [0, 20, 1, -1], [20, 20, -1, -1]].map(c => ra(X(c[0]), Y(c[1]), c[2], 0, 0, c[3], 8)).join("") +
      dotted(`M${X(0) + 4} ${Y(20) + 8} Q${X(10)} ${Y(20) + 26} ${X(20) - 4} ${Y(20) + 8}`) + lab(X(10), Y(20) + 24, "20 cm", 14) +
      dotted(`M${X(20) + 8} ${Y(0) + 6} Q${X(20) + 30} ${Y(10)} ${X(20) + 8} ${Y(20) - 6}`) + lab(X(20) + 36, Y(10) + 5, "20 cm", 14);
    add(62, "mission", 6, G[2], "정사각형 안의 원과 별 모양의 둘레",
      p("오른쪽 도형에서 색칠한 부분의 둘레의 길이를 구하세요. (단, 원주율은 3.14로 합니다.)") +
      sv(400, 330, 400, "정사각형 안에 원과 별 모양을 그린 도형", body),
      "205.6 cm",
      steps([
        "풀이 기준: 가운데 별 모양과 네 모서리 부분을 모두 색칠한 부분으로 봅니다.",
        "정사각형의 둘레는 20 × 4 = 80 (cm)입니다.",
        "네 모서리 부분의 안쪽 곡선은 지름이 20 cm인 원의 둘레와 같으므로 20 × 3.14 = 62.8 (cm)입니다.",
        "가운데 별 모양의 곡선은 반지름이 10 cm인 사분원의 호 4개이므로, 합치면 반지름이 10 cm인 원의 둘레와 같습니다. 20 × 3.14 = 62.8 (cm)",
        "색칠한 부분의 둘레는 80 + 62.8 + 62.8 = 205.6 (cm)입니다."
      ]));
  }

  link(62, "mission", 7, G[2], "타일을 붙인 도형의 둘레", "6-2-u5-practice-62", "6-2-u5-e1-example-3");

  {
    const s = 30, x0 = 40, y0 = 14, S = 10 * s;
    const X = v => x0 + v * s, Y = v => y0 + v * s;
    const arcs = [[0, 0, 10, 0, 0, 10], [10, 0, 10, 10, 0, 0], [10, 10, 0, 10, 10, 0], [0, 10, 0, 0, 10, 10]];
    const q = arcs.map(a => `<path d="M${X(a[2])} ${Y(a[3])} A${10 * s} ${10 * s} 0 0 1 ${X(a[4])} ${Y(a[5])}" fill="none" stroke="${INK}" stroke-width="1.5"/>`).join("");
    const v1 = [5, 10 - 5 * Math.sqrt(3)], v2 = [5 * Math.sqrt(3), 5], v3 = [5, 5 * Math.sqrt(3)], v4 = [10 - 5 * Math.sqrt(3), 5];
    const shade = `<path d="M${X(v1[0])} ${Y(v1[1])} A${10 * s} ${10 * s} 0 0 1 ${X(v2[0])} ${Y(v2[1])} A${10 * s} ${10 * s} 0 0 1 ${X(v3[0])} ${Y(v3[1])} A${10 * s} ${10 * s} 0 0 1 ${X(v4[0])} ${Y(v4[1])} A${10 * s} ${10 * s} 0 0 1 ${X(v1[0])} ${Y(v1[1])} Z" fill="${GR}" stroke="${INK}" stroke-width="1.5"/>`;
    const body = rc(x0, y0, S, S, "none", 1.6) + shade + q +
      dotted(`M${x0 - 8} ${y0 + 6} Q${x0 - 28} ${y0 + S / 2} ${x0 - 8} ${y0 + S - 6}`) + lab(x0 - 22, y0 + S / 2 + 5, "10 cm", 13) +
      dotted(`M${x0 + 6} ${y0 + S + 8} Q${x0 + S / 2} ${y0 + S + 28} ${x0 + S - 6} ${y0 + S + 8}`) + lab(x0 + S / 2, y0 + S + 26, "10 cm", 14);
    add(62, "mission", 8, G[2], "정사각형의 꼭짓점에서 그린 사분원으로 만든 도형의 둘레",
      p("오른쪽 그림은 정사각형의 각 꼭짓점에서 사분원을 그린 것입니다. 색칠한 부분의 둘레의 길이를 구하세요. (단, 원주율은 3.14로 계산합니다.)") +
      sv(360, 380, 360, "정사각형의 각 꼭짓점에서 그린 사분원", body),
      `${m(20, 14, 15)} cm`,
      steps([
        "색칠한 부분은 반지름이 10 cm인 사분원 4개가 서로 겹치는 부분입니다. 곡선 4개가 둘레를 이룹니다.",
        "정사각형의 이웃한 두 꼭짓점과 두 사분원이 만나는 점을 이으면 한 변이 10 cm인 정삼각형이 됩니다. 그래서 정삼각형의 한 각은 60°입니다.",
        "정사각형의 한 각 90° 안에서 60° + 60° − 90° = 30°이므로, 색칠한 부분의 곡선 한 개는 중심각이 30°인 호입니다.",
        `곡선 4개의 중심각의 합은 30° × 4 = 120°이므로, 둘레는 반지름이 10 cm인 원의 둘레의 ${f(120, 360)} = ${f(1, 3)}입니다.`,
        `10 × 2 × 3.14 = 62.8 (cm)이므로 색칠한 부분의 둘레는 62.8 × ${f(1, 3)} = ${f(314, 15)} = ${m(20, 14, 15)} (cm)입니다. (약 20.93 cm)`
      ]));
  }

  // =====================================================================
  // 63쪽 (인쇄 68쪽) — 개념탐구 3 원과 부채꼴의 넓이 ①
  // =====================================================================
  link(63, "exploration", 3, G[3], "원의 넓이가 3 cm²보다 크고 4 cm²보다 작음 설명하기", "6-2-u5-e2-exploration-1");
  link(63, "example", "3-1", G[3], "정육각형 두 개로 원의 넓이 어림하기", "6-2-u5-e2-mission-1");
  link(63, "example", "3-2", G[3], "원을 잘라 붙여 만든 직사각형의 가로, 세로", "6-2s-u5-t12", "6-2-u5-e2-exploration-2");

  const rope = (len, cm) => sv(380, 70, 400, "줄", `<path d="M20 22 Q190 30 360 22" fill="none" stroke="${INK}" stroke-width="5"/>` +
    dotted(`M24 34 Q190 58 356 34`) + lab(190, 52, cm + " cm", 15));
  add(63, "example", "3-3", G[3], "줄로 만든 가장 큰 원의 넓이",
    p("다음과 같은 길이의 줄을 모두 사용하여 가장 큰 원을 만들었습니다. 줄로 만든 가장 큰 원의 넓이를 구하세요. (단, 원주율은 3.14로 계산합니다.)") + rope(0, "31.4"),
    "78.5 cm²",
    steps([
      "줄을 모두 사용해 가장 큰 원을 만들면 원의 둘레(원주)가 줄의 길이 31.4 cm와 같습니다.",
      "원의 지름은 31.4 ÷ 3.14 = 10 (cm)이므로 반지름은 10 ÷ 2 = 5 (cm)입니다.",
      "원의 넓이는 5 × 5 × 3.14 = 78.5 (cm²)입니다."
    ]));
  link(63, "example", "3-4", G[3], "부채꼴의 둘레와 넓이", "6-2-u5-practice-18", "6-2-u5-e2-mission-6");

  // =====================================================================
  // 64쪽 (인쇄 69쪽) — Mission (개념탐구 3)
  // =====================================================================
  {
    const s = 40, x0 = 70, y0 = 20, c = [x0 + 4 * s, y0 + 4 * s];
    const pts = [[c[0], y0], [x0 + 8 * s, c[1]], [c[0], y0 + 8 * s], [x0, c[1]]];
    const body = ci(c[0], c[1], 4 * s, GR, 1.5) + pg(pts, "#fff", 1.5) + rc(x0, y0, 8 * s, 8 * s, "none", 1.6) +
      ln(c[0], c[1], x0 + 8 * s, c[1], 1.3) + dot(c[0], c[1]) + lab(c[0] + 2 * s, c[1] - 6, "4 cm", 14) +
      dotted(`M${x0 - 8} ${y0 + 6} Q${x0 - 34} ${c[1]} ${x0 - 8} ${y0 + 8 * s - 6}`) + lab(x0 - 30, c[1] + 5, "8 cm", 14);
    add(64, "mission", 1, G[3], "원 안팎의 정사각형으로 원의 넓이 어림하기",
      p("오른쪽 그림은 원과 정사각형들이 겹쳐진 것입니다. 그림을 이용해서 원의 넓이는 몇 cm² 초과 몇 cm² 미만인지 구하세요.") +
      sv(440, 360, 420, "원 안팎에 정사각형을 그린 도형", body),
      "32 cm² 초과 64 cm² 미만",
      steps([
        "원 밖의 정사각형은 한 변이 8 cm이므로 넓이는 8 × 8 = 64 (cm²)입니다.",
        "원 안의 정사각형은 두 대각선의 길이가 모두 원의 지름 8 cm입니다. 이 정사각형은 두 대각선으로 크기가 같은 삼각형 4개로 나뉘고, 삼각형 한 개의 넓이는 4 × 4 ÷ 2 = 8 (cm²)이므로 넓이는 8 × 4 = 32 (cm²)입니다.",
        "원은 원 안의 정사각형보다 크고 원 밖의 정사각형보다 작으므로, 원의 넓이는 32 cm² 초과 64 cm² 미만입니다."
      ]),
      { similarOf: "6-2-u5-e2-mission-1" });
  }
  link(64, "mission", 2, G[3], "모눈으로 CD의 넓이 어림하기", "6-2-u5-practice-21", "6-2-u5-e2-mission-1");

  add(64, "mission", 3, G[3], "직사각형에서 가장 큰 원을 잘라 내고 남는 부분의 넓이",
    p("다음 직사각형에서 가장 큰 원을 잘라 내면 남는 부분의 넓이는 몇 cm²인지 구하세요. (원주율: 3.14)") +
    sv(340, 190, 340, "가로 17 cm, 세로 10 cm인 직사각형", rc(60, 20, 220, 130) + dotted(`M52 24 Q26 85 52 146`) + lab(30, 90, "10 cm", 14) + dotted(`M64 158 Q170 178 276 158`) + lab(170, 175, "17 cm", 14)),
    "91.5 cm²",
    steps([
      "직사각형 안에 그릴 수 있는 가장 큰 원의 지름은 짧은 변의 길이 10 cm와 같으므로 반지름은 5 cm입니다.",
      "직사각형의 넓이는 17 × 10 = 170 (cm²)이고, 원의 넓이는 5 × 5 × 3.14 = 78.5 (cm²)입니다.",
      "남는 부분의 넓이는 170 − 78.5 = 91.5 (cm²)입니다."
    ]));
  link(64, "mission", 4, G[3], "정육각형과 정사각형이 만든 부채꼴의 넓이의 합", "6-2-u5-e2-mission-3");

  {
    const s = 12, cx = 150, top = 24;
    // 정오각형: 한 변 12 → 외접원 반지름 = 12/(2 sin36°)
    const Rp = 12 / (2 * Math.sin(Math.PI / 5)) * s;
    const cy = top + Rp;
    const V = [0, 1, 2, 3, 4].map(k => P(cx, cy, Rp, 90 + 72 * k));
    const body = pg(V, "none", 1.6) + `<path d="M${N(V[1][0])} ${N(V[1][1])} A${12 * s} ${12 * s} 0 0 0 ${N(V[4][0])} ${N(V[4][1])}" fill="none" stroke="${INK}" stroke-width="1.5"/>` +
      (() => { const mx = (V[0][0] + V[4][0]) / 2, my = (V[0][1] + V[4][1]) / 2, dx = V[4][0] - V[0][0], dy = V[4][1] - V[0][1], L = Math.hypot(dx, dy), nx = dy / L, ny = -dx / L;
        return dotted(`M${N(V[0][0] + nx * 10 + dx / L * 8)} ${N(V[0][1] + ny * 10 + dy / L * 8)} Q${N(mx + nx * 40)} ${N(my + ny * 40)} ${N(V[4][0] + nx * 10 - dx / L * 8)} ${N(V[4][1] + ny * 10 - dy / L * 8)}`) + lab(mx + nx * 30 + 22, my + ny * 30 - 4, "12 cm", 14); })();
    add(64, "mission", 5, G[3], "정오각형의 한 꼭짓점에서 그린 부채꼴의 넓이",
      p("오른쪽 그림은 한 변의 길이가 12 cm인 정오각형의 한 꼭짓점에서 부채꼴을 그린 것입니다. 부채꼴의 넓이를 구하세요. (단, 원주율은 3.1)") +
      sv(320, 260, 320, "정오각형의 한 꼭짓점에서 그린 부채꼴", body),
      "133.92 cm²",
      steps([
        "정오각형의 한 각의 크기는 (180° × 3) ÷ 5 = 108°입니다. 그래서 부채꼴의 중심각은 108°이고 반지름은 12 cm입니다.",
        `부채꼴의 넓이는 원의 넓이의 ${f(108, 360)} = ${f(3, 10)}입니다.`,
        `반지름이 12 cm인 원의 넓이는 12 × 12 × 3.1 = 446.4 (cm²)이므로 부채꼴의 넓이는 446.4 × ${f(3, 10)} = 133.92 (cm²)입니다.`
      ]),
      { similarOf: "6-2-u5-e2-mission-3" });
  }

  {
    const cx = 170, cy = 190, R2 = 130, R1 = 65;
    const a0 = 30, a1 = 150;
    const o0 = P(cx, cy, R2, a0), o1 = P(cx, cy, R2, a1), i0 = P(cx, cy, R1, a0), i1 = P(cx, cy, R1, a1);
    const body = `<path d="M${N(i0[0])} ${N(i0[1])} L${N(o0[0])} ${N(o0[1])} A${R2} ${R2} 0 0 0 ${N(o1[0])} ${N(o1[1])} L${N(i1[0])} ${N(i1[1])} A${R1} ${R1} 0 0 1 ${N(i0[0])} ${N(i0[1])} Z" fill="${GR}" stroke="${INK}" stroke-width="1.6"/>` +
      ln(cx, cy, i0[0], i0[1], 1.6) + ln(cx, cy, i1[0], i1[1], 1.6) + arc(cx, cy, 20, 30, 150, 1.2) + tx(cx, cy - 32, "120°", 14) +
      dotted(`M${i1[0] - 14} ${i1[1] + 6} Q${i1[0] - 30} ${i1[1] + 30} ${cx - 8} ${cy + 6}`) + lab(cx - 60, cy + 4, "3 cm", 14) +
      dotted(`M${o1[0] - 6} ${o1[1] + 8} Q${o1[0] - 8} ${o1[1] + 34} ${i1[0] - 6} ${i1[1] + 18}`) + lab(o1[0] - 22, o1[1] + 52, "6 cm", 14);
    add(64, "mission", 6, G[3], "두 부채꼴 사이의 넓이",
      p("다음 그림에서 색칠한 부분의 넓이를 구하세요. (원주율: 3.14)") + sv(340, 230, 360, "중심각이 120°인 두 부채꼴 사이의 도형", body),
      "28.26 cm²",
      steps([
        `중심각이 120°이므로 부채꼴은 원의 ${f(120, 360)} = ${f(1, 3)}입니다.`,
        `반지름이 6 cm인 부채꼴의 넓이는 6 × 6 × 3.14 × ${f(1, 3)} = 37.68 (cm²)입니다.`,
        `반지름이 3 cm인 부채꼴의 넓이는 3 × 3 × 3.14 × ${f(1, 3)} = 9.42 (cm²)입니다.`,
        "색칠한 부분의 넓이는 37.68 − 9.42 = 28.26 (cm²)입니다."
      ]),
      { similarOf: "6-2-u5-t4" });
  }

  add(64, "mission", 7, G[3], "줄로 만든 가장 큰 원의 넓이",
    p("다음과 같은 길이의 줄을 모두 사용하여 가장 큰 원을 만들었습니다. 줄로 만든 가장 큰 원의 넓이를 구하세요. (단, 원주율은 3.14로 계산합니다.)") + rope(0, "25.12"),
    "50.24 cm²",
    steps([
      "줄을 모두 사용해 가장 큰 원을 만들면 원의 둘레(원주)가 줄의 길이 25.12 cm와 같습니다.",
      "원의 지름은 25.12 ÷ 3.14 = 8 (cm)이므로 반지름은 8 ÷ 2 = 4 (cm)입니다.",
      "원의 넓이는 4 × 4 × 3.14 = 50.24 (cm²)입니다."
    ]));
  link(64, "mission", 8, G[3], "시계 바늘로 만든 작은 부채꼴의 넓이", "6-2-u5-e2-mission-6");

  // =====================================================================
  // 65쪽 (인쇄 70쪽) — 개념탐구 4 원과 부채꼴의 넓이 ②
  // =====================================================================
  link(65, "exploration", 4, G[4], "직사각형 안의 원 3개 밖의 넓이", "6-2-u5-e3-mission-3");

  {
    const s = 9, x0 = 40, y0 = 40, L = 20 * s, r = 7 * s;
    const cs = [[x0, y0, 270, 360], [x0 + L, y0, 180, 270], [x0, y0 + L, 0, 90], [x0 + L, y0 + L, 90, 180]];
    const body = cs.map(c => ci(c[0], c[1], r, GR, 1.6)).join("") + rc(x0, y0, L, L, "#fff", 1.6) + cs.map(c => arc(c[0], c[1], r, c[2], c[3], 1.6)).join("");
    add(65, "example", "4-1", G[4], "정사각형의 꼭짓점에 그린 원 밖의 넓이",
      p(`오른쪽과 같이 정사각형의 꼭짓점을 원의 중심으로 하여 반지름이 7 cm인 원을 4개 그렸습니다. 색칠한 부분의 넓이의 합을 구하세요. (단, 원주율은 ${m(3, 1, 7)}로 계산합니다.)`) +
      sv(260, 260, 260, "정사각형의 꼭짓점에 중심이 있는 원 4개", body),
      "462 cm²",
      steps([
        `정사각형의 각 꼭짓점에서 그린 원은 정사각형 안쪽의 ${f(1, 4)}만 색칠하지 않았으므로, 원 한 개에서 색칠한 부분은 원의 ${f(3, 4)}입니다.`,
        `색칠한 부분은 원 4개의 ${f(3, 4)}이므로 원 ${f(3, 4)} × 4 = 3개와 같은 넓이입니다.`,
        `원 한 개의 넓이는 7 × 7 × ${f(22, 7)} = 154 (cm²)입니다. (${m(3, 1, 7)} = ${f(22, 7)})`,
        "색칠한 부분의 넓이의 합은 154 × 3 = 462 (cm²)입니다."
      ]),
      { similarOf: "6-2s-u5-t14" });
  }

  {
    const s = 3, cx0 = 90 + 30, cy = 115, sx0 = 90, sx1 = sx0 + 100 * s, R2 = 25 * s, R1 = 15 * s;
    const outer = `M${sx0} ${cy - R2} H${sx1} A${R2} ${R2} 0 0 1 ${sx1} ${cy + R2} H${sx0} A${R2} ${R2} 0 0 1 ${sx0} ${cy - R2} Z`;
    const inner = `M${sx0} ${cy - R1} H${sx1} A${R1} ${R1} 0 0 1 ${sx1} ${cy + R1} H${sx0} A${R1} ${R1} 0 0 1 ${sx0} ${cy - R1} Z`;
    const body = `<path d="${outer}" fill="${GR}" stroke="${INK}" stroke-width="1.6"/><path d="${inner}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
      ln(sx0, cy - R2, sx0, cy + R2, 1.3, "4 3") + ln(sx1, cy - R2, sx1, cy + R2, 1.3, "4 3") + dot(sx0, cy) + dot(sx1, cy) +
      lab(sx0 + 26, cy - R1 - R2 / 2 + 22, "10 cm", 12) + lab(sx0 + 26, cy + R1 + R2 / 2 - 10, "10 cm", 12) +
      lab(sx0 + 30, cy + 5, "30 cm", 14) +
      dotted(`M${sx0} ${cy + R2 + 6} Q${(sx0 + sx1) / 2} ${cy + R2 + 34} ${sx1} ${cy + R2 + 6}`) + lab((sx0 + sx1) / 2, cy + R2 + 31, "100 cm", 15);
    add(65, "example", "4-2", G[4], "트랙 모양에서 색칠한 부분의 넓이",
      p("오른쪽 그림과 같은 트랙 모양에서 색칠한 부분의 넓이는 몇 cm²인가요? (원주율: 3.14)") +
      sv(480, 220, 480, "트랙 모양의 도형", body),
      "3256 cm²",
      steps([
        "색칠한 부분은 가운데 두 직사각형 부분과 양쪽의 반원 모양 부분으로 나눌 수 있습니다.",
        "직사각형 부분은 가로 100 cm, 세로 10 cm인 직사각형 2개이므로 100 × 10 × 2 = 2000 (cm²)입니다.",
        "안쪽 도형의 폭이 30 cm이므로 안쪽 반원의 반지름은 15 cm이고, 색칠한 띠의 폭이 10 cm이므로 바깥쪽 반원의 반지름은 15 + 10 = 25 (cm)입니다.",
        "양쪽 반원 모양 부분을 합치면 (큰 원) − (작은 원)과 같습니다. 25 × 25 × 3.14 − 15 × 15 × 3.14 = (625 − 225) × 3.14 = 1256 (cm²)",
        "색칠한 부분의 넓이는 2000 + 1256 = 3256 (cm²)입니다."
      ]),
      { similarOf: "6-2s-u5-t26" });
  }

  {
    const s = 7, xr = 250, yt = 36, h = 24 * s, bx0 = xr - 30 * s, tx0 = xr - 20 * s;
    const cxx = xr - 12 * s, cyy = yt + 12 * s;
    const body = pg([[tx0, yt], [xr, yt], [xr, yt + h], [bx0, yt + h]], "none", 1.6) + ci(cxx, cyy, 12 * s, GR, 1.5) +
      ra(xr, yt, -1, 0, 0, 1, 9) + ra(xr, yt + h, -1, 0, 0, -1, 9) +
      dotted(`M${tx0 + 4} ${yt - 8} Q${(tx0 + xr) / 2} ${yt - 28} ${xr - 4} ${yt - 8}`) + lab((tx0 + xr) / 2, yt - 17, "20 cm", 14) +
      dotted(`M${bx0 + 4} ${yt + h + 8} Q${(bx0 + xr) / 2} ${yt + h + 30} ${xr - 4} ${yt + h + 8}`) + lab((bx0 + xr) / 2, yt + h + 26, "30 cm", 14);
    add(65, "example", "4-3", G[4], "사다리꼴 안에 그린 가장 큰 원의 넓이",
      p("유리는 다음과 같은 사다리꼴 모양의 종이에 가장 큰 원을 그렸습니다. 종이의 넓이가 600 cm²일 때 유리가 그린 원의 넓이를 구하세요. (단, 원주율은 3.1입니다.)") +
      sv(300, 270, 300, "사다리꼴 안에 그린 가장 큰 원", body),
      "446.4 cm²",
      steps([
        "사다리꼴의 윗변은 20 cm, 아랫변은 30 cm이므로 넓이 600 cm²에서 (20 + 30) × (높이) ÷ 2 = 600입니다.",
        "높이는 600 × 2 ÷ (20 + 30) = 24 (cm)입니다.",
        "가장 큰 원의 지름은 사다리꼴의 높이와 같은 24 cm이므로 반지름은 12 cm입니다.",
        "원의 넓이는 12 × 12 × 3.1 = 446.4 (cm²)입니다."
      ]),
      { similarOf: "6-2-u5-practice-28" });
  }

  {
    const s = 22, x0 = 24, y0 = 20, X = v => x0 + v * s, Y = v => y0 + v * s;
    const body = sector(X(6), Y(0), 10 * s, 270, 360, GR, 1.5) +
      sector(X(6), Y(6), 6 * s, 90, 180, GR, 1.5) + sector(X(4), Y(6), 4 * s, 180, 270, GR, 1.5) +
      `<path d="M${X(4)} ${Y(6)} A${2 * s} ${2 * s} 0 0 1 ${X(4)} ${Y(10)} Z" fill="${GR}" stroke="${INK}" stroke-width="1.5"/>` +
      rc(x0, y0, 16 * s, 10 * s, "none", 1.8) + ln(X(6), Y(0), X(6), Y(10), 1.5) + ln(X(0), Y(6), X(6), Y(6), 1.5) + ln(X(4), Y(6), X(4), Y(10), 1.5) + dot(X(4), Y(8)) +
      dotted(`M${X(16) + 8} ${Y(0) + 4} Q${X(16) + 34} ${Y(5)} ${X(16) + 8} ${Y(10) - 4}`) + lab(X(16) + 30, Y(5) + 5, "10 cm", 14) +
      dotted(`M${X(0) + 4} ${Y(10) + 8} Q${X(8)} ${Y(10) + 32} ${X(16) - 4} ${Y(10) + 8}`) + lab(X(8), Y(10) + 28, "16 cm", 14);
    add(65, "example", "4-4", G[4], "직사각형에 이어 붙인 색종이의 넓이의 합",
      p(`직사각형 모양의 흰 종이에 원의 ${f(1, 4)} 모양과 원의 ${f(1, 2)} 모양의 색종이를 이어 붙여서 오른쪽 그림과 같은 모양을 만들었습니다. 색종이를 이어 붙인 부분의 넓이의 합을 구하세요. (단, 원주율은 3.14로 계산합니다.)`) +
      sv(430, 300, 460, "직사각형에 색종이를 이어 붙인 도형", body),
      "125.6 cm²",
      steps([
        "가장 큰 사분원의 반지름은 직사각형의 세로와 같은 10 cm입니다. 그러면 그 왼쪽에 남는 가로는 16 − 10 = 6 (cm)입니다.",
        "왼쪽 위의 사분원은 이 가로 6 cm에 꼭 맞으므로 반지름이 6 cm입니다. 그 아래에 남는 세로는 10 − 6 = 4 (cm)입니다.",
        "그 아래의 사분원은 반지름이 4 cm이고, 그 오른쪽에 남는 가로는 6 − 4 = 2 (cm), 세로는 4 cm입니다. 이곳에는 지름이 4 cm인 반원이 있으므로 반지름은 2 cm입니다.",
        `사분원의 넓이는 원의 넓이의 ${f(1, 4)}이므로 10 × 10 × 3.14 ÷ 4 = 78.5, 6 × 6 × 3.14 ÷ 4 = 28.26, 4 × 4 × 3.14 ÷ 4 = 12.56 (cm²)입니다.`,
        "반원의 넓이는 2 × 2 × 3.14 ÷ 2 = 6.28 (cm²)입니다.",
        "색종이를 이어 붙인 부분의 넓이의 합은 78.5 + 28.26 + 12.56 + 6.28 = 125.6 (cm²)입니다."
      ]));
  }

  // =====================================================================
  // 66쪽 (인쇄 71쪽) — Mission (개념탐구 4)
  // =====================================================================
  {
    const s = 11, Rp = 8 / (2 * Math.sin(Math.PI / 5)) * s, cx = 150, cy = 140, r = 4 * s;
    const V = [0, 1, 2, 3, 4].map(k => P(cx, cy, Rp, 90 + 72 * k));
    const body = V.map(c => ci(c[0], c[1], r, "none", 1.6)).join("") + pg(V, "none", 1.5) +
      ln(V[0][0], V[0][1], V[0][0], V[0][1] + r, 1.2, "2 3.5") + ln(V[4][0], V[4][1], V[4][0] - r * 0.95, V[4][1] + r * 0.3, 1.2, "2 3.5") +
      lab(cx + 10, cy + 34, "8 cm", 13) + ln(cx + 8, cy + 22, cx + 30, cy - 6, 1, "");
    add(66, "mission", 1, G[4], "정오각형 외부에 있는 부채꼴들의 넓이의 합",
      p(`오른쪽 그림은 한 변의 길이가 8 cm인 정오각형의 각 꼭짓점을 중심으로 하는 다섯 개의 원으로 이루어진 도형입니다. 정오각형 외부에 있는 부채꼴들의 넓이의 합을 구하세요. (원주율: ${m(3, 1, 7)})`) +
      sv(300, 290, 300, "정오각형의 각 꼭짓점을 중심으로 하는 원 5개", body),
      "176 cm²",
      steps([
        "이웃한 두 원이 서로 닿아 있으므로 정오각형의 한 변 8 cm는 원의 지름과 같습니다. 그래서 원의 반지름은 4 cm입니다.",
        "정오각형의 한 각은 108°이므로 정오각형 안쪽에 있는 부채꼴의 중심각은 108°이고, 외부에 있는 부채꼴의 중심각은 360° − 108° = 252°입니다.",
        "외부 부채꼴 5개의 중심각의 합은 252° × 5 = 1260°이고, 이것은 원 1260 ÷ 360 = 3.5(개)와 같습니다.",
        `원 한 개의 넓이는 4 × 4 × ${m(3, 1, 7)} = 16 × ${f(22, 7)} = ${f(352, 7)} (cm²)입니다.`,
        `외부 부채꼴들의 넓이의 합은 ${f(352, 7)} × 3.5 = 176 (cm²)입니다.`
      ]));
  }

  {
    const s = 2.4, sx0 = 110, sx1 = sx0 + 80 * s, cy = 120, R1 = 20 * s, R2 = 40 * s;
    const outer = `M${sx0} ${cy - R2} H${sx1} A${R2} ${R2} 0 0 1 ${sx1} ${cy + R2} H${sx0} A${R2} ${R2} 0 0 1 ${sx0} ${cy - R2} Z`;
    const inner = `M${sx0} ${cy - R1} H${sx1} A${R1} ${R1} 0 0 1 ${sx1} ${cy + R1} H${sx0} A${R1} ${R1} 0 0 1 ${sx0} ${cy - R1} Z`;
    const body = `<path d="${outer}" fill="${GR}" stroke="${INK}" stroke-width="1.6"/><path d="${inner}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
      ln(sx0, cy - R2, sx0, cy + R2, 1.3, "4 3") + ln(sx1, cy - R2, sx1, cy + R2, 1.3, "4 3") +
      lab(sx1 + 20, cy - R1 - 5, "20 m", 13) + ln(sx1 + 4, cy - R2 + 4, sx1 + 4, cy - R1 - 0, 1, "") +
      lab((sx0 + sx1) / 2, cy + 5, "80 m", 14) + lab(sx1 + 24, cy + 5, "40 m", 13);
    add(66, "mission", 2, G[4], "트랙 모양에서 색칠한 부분의 넓이",
      p("다음 그림과 같은 트랙 모양에서 색칠한 부분의 넓이는 몇 m²인가요? (원주율: 3.14)") +
      sv(440, 240, 440, "트랙 모양의 도형", body),
      "6968 m²",
      steps([
        "안쪽 도형의 폭이 40 m이므로 안쪽 반원의 반지름은 20 m이고, 색칠한 띠의 폭이 20 m이므로 바깥쪽 반원의 반지름은 20 + 20 = 40 (m)입니다.",
        "직사각형 부분은 가로 80 m, 세로 20 m인 직사각형 2개이므로 80 × 20 × 2 = 3200 (m²)입니다.",
        "양쪽 반원 모양 부분을 합치면 (큰 원) − (작은 원)과 같습니다. 40 × 40 × 3.14 − 20 × 20 × 3.14 = (1600 − 400) × 3.14 = 3768 (m²)",
        "색칠한 부분의 넓이는 3200 + 3768 = 6968 (m²)입니다."
      ]),
      { similarOf: "6-2s-u5-t26" });
  }

  {
    const s = 10, x0 = 20, y0 = 36, tw = 16 * s, bw = 20 * s, h = 14 * s, cx = x0 + bw / 2;
    const body = pg([[cx - tw / 2, y0], [cx + tw / 2, y0], [x0 + bw, y0 + h], [x0, y0 + h]], "none", 1.6) + ci(cx, y0 + h / 2, 7 * s, GR, 1.5) + dot(cx, y0 + h / 2) +
      dotted(`M${cx - tw / 2 + 4} ${y0 - 8} Q${cx} ${y0 - 26} ${cx + tw / 2 - 4} ${y0 - 8}`) + lab(cx, y0 - 17, "16 cm", 14) +
      dotted(`M${x0 + 6} ${y0 + h + 8} Q${cx} ${y0 + h + 30} ${x0 + bw - 6} ${y0 + h + 8}`) + lab(cx, y0 + h + 26, "20 cm", 14);
    add(66, "mission", 3, G[4], "사다리꼴 안의 가장 큰 원의 넓이",
      p(`오른쪽 그림과 같이 사다리꼴 안에 그릴 수 있는 가장 큰 원이 있습니다. 사다리꼴의 넓이가 252 cm²일 때 원의 넓이는 몇 cm²인지 구하세요. (단, 원주율은 ${m(3, 1, 7)}로 합니다.)`) +
      sv(240, 240, 260, "사다리꼴 안의 가장 큰 원", body),
      "154 cm²",
      steps([
        "사다리꼴의 윗변은 16 cm, 아랫변은 20 cm이므로 (16 + 20) × (높이) ÷ 2 = 252입니다.",
        "높이는 252 × 2 ÷ (16 + 20) = 14 (cm)입니다.",
        "가장 큰 원의 지름은 사다리꼴의 높이와 같은 14 cm이므로 반지름은 7 cm입니다.",
        `원의 넓이는 7 × 7 × ${f(22, 7)} = 154 (cm²)입니다.`
      ]),
      { similarOf: "6-2-u5-practice-28" });
  }

  {
    const s = 8, x0 = 30, y0 = 20, S = 40 * s;
    let body = rc(x0, y0, S, S, GR, 1.6);
    [[10, 10], [30, 10], [10, 30], [30, 30]].forEach(c => { body += ci(x0 + c[0] * s, y0 + c[1] * s, 10 * s, "#fff", 1.5) + dot(x0 + c[0] * s, y0 + c[1] * s); });
    add(66, "mission", 4, G[4], "원 4개를 그린 정사각형에서 색칠한 부분의 넓이",
      p("다음 그림에서 네 원의 크기는 모두 같고 그 중심을 연결하면 둘레가 80 cm인 정사각형이 됩니다. 색칠한 부분의 넓이는 몇 cm²인가요? (원주율: 3.14)") +
      sv(380, 360, 360, "정사각형 안에 같은 크기의 원 4개", body),
      "344 cm²",
      steps([
        "풀이 기준: 그림처럼 이웃한 원은 서로 닿아 있고, 바깥쪽 원은 큰 정사각형의 변에 닿아 있습니다.",
        "네 원의 중심을 이은 정사각형의 둘레가 80 cm이므로 한 변은 80 ÷ 4 = 20 (cm)이고, 이것은 원의 지름과 같습니다. 그래서 원의 반지름은 10 cm입니다.",
        "큰 정사각형의 한 변은 원의 지름 2개의 길이와 같은 20 × 2 = 40 (cm)이므로 넓이는 40 × 40 = 1600 (cm²)입니다.",
        "원 4개의 넓이는 10 × 10 × 3.14 × 4 = 1256 (cm²)입니다.",
        "색칠한 부분의 넓이는 1600 − 1256 = 344 (cm²)입니다."
      ]));
  }

  {
    const s = 9, cx1 = 100, cy = 130, c2x = cx1 + 13 * s;
    let body = `<path d="M${cx1 - 8 * s} ${cy} A${8 * s} ${8 * s} 0 0 0 ${cx1 + 8 * s} ${cy} Z" fill="${GR}" stroke="none"/>` +
      `<path d="M${c2x - 11 * s} ${cy} A${11 * s} ${11 * s} 0 0 0 ${c2x + 11 * s} ${cy} Z" fill="${GR}" stroke="none"/>` +
      ci(cx1, cy, 8 * s) + ci(c2x, cy, 11 * s) + ln(cx1 - 8 * s, cy, c2x + 11 * s, cy, 1.5) + dot(cx1, cy) + dot(c2x, cy) +
      tx(cx1 - 3.5 * s, cy + 44, "가", 17) + tx(c2x + 6 * s, cy + 44, "나", 17) +
      dotted(`M${cx1 + 3} ${cy - 6} Q${cx1 + s} ${cy - 24} ${cx1 + 2 * s - 2} ${cy - 5}`) + lab(cx1 - 10, cy - 16, "2 cm", 13) +
      dotted(`M${cx1 + 2 * s + 2} ${cy + 8} Q${cx1 + 5 * s} ${cy + 26} ${cx1 + 8 * s - 2} ${cy + 8}`) + lab(cx1 + 5 * s, cy + 36, "6 cm", 13) +
      dotted(`M${cx1 + 8 * s + 3} ${cy - 6} Q${cx1 + 10.5 * s} ${cy - 22} ${c2x - 3} ${cy - 5}`) + lab(cx1 + 11 * s, cy - 24, "5 cm", 13);
    add(66, "mission", 5, G[4], "겹쳐지지 않는 두 부분의 넓이의 차",
      p("다음 그림은 두 원 가와 나가 서로 겹쳐 있는 모양입니다. 이때, 겹쳐지지 않는 두 부분의 넓이의 차를 구하세요. (단, 원주율은 3.1로 계산합니다.)") +
      sv(340, 280, 380, "서로 겹쳐 있는 두 원", body),
      "176.7 cm²",
      steps([
        "겹쳐지지 않는 두 부분의 넓이의 차는 (원 나의 넓이) − (원 가의 넓이)와 같습니다. 겹친 부분은 두 원에 똑같이 들어 있으므로 빼도 차가 변하지 않습니다.",
        "원 가의 반지름은 2 + 6 = 8 (cm)이고, 원 나의 반지름은 6 + 5 = 11 (cm)입니다.",
        "원 가의 넓이는 8 × 8 × 3.1 = 198.4 (cm²), 원 나의 넓이는 11 × 11 × 3.1 = 375.1 (cm²)입니다.",
        "넓이의 차는 375.1 − 198.4 = 176.7 (cm²)입니다."
      ]));
  }

  link(66, "mission", 6, G[4], "정사각형·정오각형·정육각형이 한 점에서 만날 때 부채꼴의 넓이", "6-2-u5-practice-27", "6-2-u5-e2-mission-3");
  link(66, "mission", 7, G[4], "세 원의 중심을 이은 이등변삼각형으로 세 원의 넓이의 합 구하기", "6-2-u5-practice-30");

  {
    const s = 30, x0 = 50, y0 = 50, X = v => x0 + v * s, Y = v => y0 + v * s;
    const A = [[0, 2], [8, 0], [10, 8], [2, 10]];
    const q0 = [0.9412, 3.7647], rot = pt => [10 - pt[1], pt[0]];
    const edges = [];
    let L = [[8, 0], q0], S0 = [[0, 2], q0];
    for (let k = 0; k < 4; k++) { edges.push(L, S0); L = [rot(L[0]), rot(L[1])]; S0 = [rot(S0[0]), rot(S0[1])]; }
    let body = rc(X(0), Y(0), 10 * s, 10 * s, "none", 1.6) + ci(X(5), Y(5), 3 * s, GR, 1.5) +
      pg(A.map(a => [X(a[0]), Y(a[1])]), "none", 1.3, "5 3") +
      edges.map(e => ln(X(e[0][0]), Y(e[0][1]), X(e[1][0]), Y(e[1][1]), 1.5)).join("") +
      dotted(`M${X(0) + 6} ${Y(0) - 8} Q${X(5)} ${Y(0) - 34} ${X(10) - 6} ${Y(0) - 8}`) + lab(X(5), Y(0) - 22, "10 cm", 14) +
      dotted(`M${X(0) - 8} ${Y(0) + 2} Q${X(0) - 16} ${Y(1)} ${X(0) - 8} ${Y(2) - 2}`) + lab(X(0) - 30, Y(1) + 5, "2 cm", 14);
    add(66, "mission", 8, G[4], "네 변을 접어서 생긴 작은 정사각형 안의 가장 큰 원",
      p("★Jump★ 오른쪽 그림과 같이 한 변의 길이가 10 cm인 정사각형의 각 꼭짓점에서 2 cm 떨어진 곳에 점을 찍고 각 점을 잇는 선을 따라 네 변을 접었습니다. 네 변을 접어서 생긴 작은 정사각형에 들어갈 수 있는 가장 큰 원의 넓이는 몇 cm²인가요? (원주율: 3.14)") +
      sv(400, 400, 360, "정사각형의 네 변을 접은 모양", body),
      "28.26 cm²",
      steps([
        "풀이 기준: 접은 네 변이 만드는 작은 정사각형은 큰 정사각형의 각 변에서 2 cm씩 안쪽으로 들어온 것으로 봅니다. (접힌 종이의 변이 이루는 정사각형의 중심에서 각 변까지의 거리는 10 ÷ 2 − 2 = 3 (cm)입니다.)",
        "작은 정사각형의 한 변은 10 − 2 − 2 = 6 (cm)입니다.",
        "그 안에 들어갈 수 있는 가장 큰 원의 지름은 정사각형의 한 변과 같은 6 cm이므로 반지름은 3 cm입니다.",
        "원의 넓이는 3 × 3 × 3.14 = 28.26 (cm²)입니다."
      ]),
      { similarOf: "6-2s-u5-t62" });
  }

  // =====================================================================
  // 67쪽 (인쇄 72쪽) — 개념탐구 5 색칠한 부분의 넓이 ①
  // =====================================================================
  {
    const s = 24, x0 = 40, y0 = 40, X = v => x0 + v * s, Y = v => y0 + (10 - v) * s;
    // 좌표: 사분원 중심 (0,0), 아래쪽이 y=0
    const quarter = `M${X(0)} ${Y(0)} L${X(0)} ${Y(10)} A${10 * s} ${10 * s} 0 0 1 ${X(10)} ${Y(0)} Z`;
    // 색칠: 호 ㄱㄷ와 대각선 ㄱㄷ 사이에서 반원 바깥쪽
    const seg = `M${X(0)} ${Y(10)} A${10 * s} ${10 * s} 0 0 1 ${X(10)} ${Y(0)} L${X(5)} ${Y(5)} Z`;
    const lens = `M${X(5)} ${Y(5)} A${5 * s} ${5 * s} 0 0 1 ${X(10)} ${Y(0)} Z`;
    const body = `<path d="${seg}" fill="${GR}" stroke="none"/><path d="${lens}" fill="#fff" stroke="none"/>` +
      `<path d="${quarter}" fill="none" stroke="${INK}" stroke-width="1.6"/>` +
      `<path d="M${X(0)} ${Y(0)} A${5 * s} ${5 * s} 0 0 1 ${X(10)} ${Y(0)}" fill="none" stroke="${INK}" stroke-width="1.5"/>` +
      ln(X(0), Y(10), X(10), Y(0), 1.6) + tx(X(0) - 4, Y(10) - 6, "ㄱ", 15) + tx(X(10) + 16, Y(0) + 6, "ㄷ", 15) +
      dotted(`M${X(0) - 8} ${Y(10) + 4} Q${X(0) - 30} ${Y(5)} ${X(0) - 8} ${Y(0) - 4}`) + lab(X(0) - 26, Y(5) + 5, "10 cm", 13) +
      dotted(`M${X(0) + 6} ${Y(0) + 8} Q${X(5)} ${Y(0) + 30} ${X(10) - 6} ${Y(0) + 8}`) + lab(X(5), Y(0) + 26, "10 cm", 14);
    add(67, "exploration", 5, G[5], "사분원과 반원이 겹쳐진 도형에서 색칠한 부분의 넓이",
      p("오른쪽 도형은 사분원과 반원이 겹쳐진 것입니다. 그림에서 색칠한 부분의 넓이를 구하세요. (원주율: 3)") +
      sv(330, 310, 330, "사분원과 반원이 겹쳐진 도형", body),
      "18.75 cm²",
      steps([
        "사분원의 반지름은 10 cm이므로 사분원의 넓이는 10 × 10 × 3 ÷ 4 = 75 (cm²)입니다.",
        "대각선 ㄱㄷ을 그으면 직각삼각형이 되고, 그 넓이는 10 × 10 ÷ 2 = 50 (cm²)입니다. 그래서 사분원에서 대각선 윗부분은 75 − 50 = 25 (cm²)입니다.",
        "반원은 지름이 10 cm인 반원이고 대각선 ㄱㄷ의 가운데 점을 지납니다. 그 가운데 점에서 반원의 중심과 ㄷ까지의 거리는 모두 5 cm이므로, 대각선 윗부분에 있는 반원의 일부는 반지름이 5 cm인 사분원에서 직각이등변삼각형을 뺀 모양입니다.",
        "5 × 5 × 3 ÷ 4 = 18.75 (cm²)에서 5 × 5 ÷ 2 = 12.5 (cm²)를 빼면 6.25 (cm²)입니다.",
        "색칠한 부분의 넓이는 25 − 6.25 = 18.75 (cm²)입니다."
      ]));
  }

  {
    const s = 22, x0 = 40, y0 = 40, X = v => x0 + v * s, Y = v => y0 + v * s;
    const lensPath = `M${X(0)} ${Y(5)} A${5 * s} ${5 * s} 0 0 1 ${X(5)} ${Y(0)} A${5 * s} ${5 * s} 0 0 1 ${X(0)} ${Y(5)} Z`;
    const body = `<path d="${lensPath}" fill="${GR}" stroke="${INK}" stroke-width="1.6"/>` + rc(X(0), Y(0), 5 * s, 5 * s, "none", 1.7) +
      dotted(`M${X(5) + 8} ${Y(0) + 4} Q${X(5) + 30} ${Y(2.5)} ${X(5) + 8} ${Y(5) - 4}`) + lab(X(5) + 30, Y(2.5) + 5, "5 cm", 14) +
      dotted(`M${X(0) + 4} ${Y(5) + 8} Q${X(2.5)} ${Y(5) + 28} ${X(5) - 4} ${Y(5) + 8}`) + lab(X(2.5), Y(5) + 25, "5 cm", 14);
    add(67, "example", "5-1", G[5], "정사각형 안에 사분원 2개를 그렸을 때 겹친 부분의 넓이",
      p("오른쪽 그림은 정사각형 안에 사분원 2개를 그린 것입니다. 색칠한 부분의 넓이를 구하세요. (원주율: 3.1)") +
      sv(220, 200, 230, "정사각형 안의 사분원 2개", body),
      "13.75 cm²",
      steps([
        "풀이 기준: 두 사분원이 겹쳐진 부분을 색칠한 부분으로 봅니다.",
        "사분원 1개의 넓이는 5 × 5 × 3.1 ÷ 4 = 19.375 (cm²)이므로 두 사분원의 넓이의 합은 19.375 × 2 = 38.75 (cm²)입니다.",
        "두 사분원을 합치면 정사각형 전체를 덮고, 겹친 부분은 두 번 덮입니다. 정사각형의 넓이는 5 × 5 = 25 (cm²)입니다.",
        "겹친 부분의 넓이는 38.75 − 25 = 13.75 (cm²)입니다."
      ]),
      { similarOf: "6-2s-u5-t24" });
  }

  {
    const s = 8.5, cx = 150, cy = 150, R = 16 * s, rs = 3.2 * s, xr = cx + R, xm = xr - 2 * rs;
    // 안쪽 큰 반원(지름 25.6): 왼쪽 끝 ~ xm, 아래쪽. 색칠: 큰 원 아래 반원 − 안쪽 반원 + 오른쪽 위 작은 반원
    const crescent = `M${cx - R} ${cy} A${R} ${R} 0 0 0 ${xr} ${cy} L${xm} ${cy} A${(xm - (cx - R)) / 2} ${(xm - (cx - R)) / 2} 0 0 1 ${cx - R} ${cy} Z`;
    const small = `M${xm} ${cy} A${rs} ${rs} 0 0 1 ${xr} ${cy} Z`;
    const body = `<path d="${crescent}" fill="${GR}" stroke="none"/><path d="${small}" fill="${GR}" stroke="none"/>` +
      ci(cx, cy, R, "none", 1.6) + ln(cx - R, cy, xr, cy, 1.6) +
      `<path d="M${cx - R} ${cy} A${(xm - (cx - R)) / 2} ${(xm - (cx - R)) / 2} 0 0 0 ${xm} ${cy}" fill="none" stroke="${INK}" stroke-width="1.5"/>` +
      `<path d="${small}" fill="none" stroke="${INK}" stroke-width="1.5"/>` + dot(cx, cy) +
      dotted(`M${cx - R + 6} ${cy - 8} Q${cx} ${cy - 40} ${xr - 6} ${cy - 8}`) + lab(cx, cy - 28, "32 cm", 14);
    add(67, "example", "5-2", G[5], "큰 원 안의 반원들로 만든 초승달 모양의 넓이",
      p(`오른쪽 도형에서 가장 작은 반원의 지름은 큰 원의 지름의 ${f(1, 5)}입니다. 색칠한 부분의 넓이를 구하세요. (단, 원주율은 3.1로 계산합니다.)`) +
      sv(300, 320, 320, "큰 원 안에 반원들을 그린 도형", body),
      "158.72 cm²",
      steps([
        `가장 작은 반원의 지름은 32 × ${f(1, 5)} = 6.4 (cm)이므로 반지름은 3.2 cm입니다.`,
        "가운데 흰 반원의 지름은 32 − 6.4 = 25.6 (cm)이므로 반지름은 12.8 cm입니다.",
        "큰 원의 아래쪽 반원의 넓이는 16 × 16 × 3.1 ÷ 2 = 396.8 (cm²)이고, 흰 반원의 넓이는 12.8 × 12.8 × 3.1 ÷ 2 = 253.952 (cm²)입니다. 초승달 모양의 넓이는 396.8 − 253.952 = 142.848 (cm²)입니다.",
        "가장 작은 반원의 넓이는 3.2 × 3.2 × 3.1 ÷ 2 = 15.872 (cm²)입니다.",
        "색칠한 부분의 넓이는 142.848 + 15.872 = 158.72 (cm²)입니다."
      ]),
      { similarOf: "6-2s-u5-t25" });
  }

  link(67, "example", "5-3", G[5], "직각삼각형의 세 변을 지름으로 하는 반원", "6-2-u5-e3-example-1");

  {
    const R = 10 * 12, cx = 150, cy = 140, h = R / Math.SQRT2;
    add(67, "example", "5-4", G[5], "원 안의 가장 큰 정사각형 밖의 넓이",
      p("오른쪽 그림과 같이 원 안에 가장 큰 정사각형을 그렸습니다. 반지름이 10 cm일 때, 색칠한 부분의 넓이를 구하세요. (단, 원주율은 3으로 계산합니다.)") +
      sv(300, 290, 280, "원 안에 그린 가장 큰 정사각형", ci(cx, cy, R, GR, 1.6) + rc(cx - h, cy - h, 2 * h, 2 * h, "#fff", 1.6)),
      "100 cm²",
      steps([
        "원의 넓이는 10 × 10 × 3 = 300 (cm²)입니다.",
        "원 안의 가장 큰 정사각형은 대각선이 원의 지름 20 cm와 같습니다. 이 정사각형은 밑변이 20 cm, 높이가 10 cm인 삼각형 2개로 나눌 수 있으므로 넓이는 20 × 10 ÷ 2 × 2 = 200 (cm²)입니다.",
        "색칠한 부분의 넓이는 300 − 200 = 100 (cm²)입니다."
      ]),
      { similarOf: "6-2-u5-practice-36" });
  }

  // =====================================================================
  // 68쪽 (인쇄 73쪽) — Mission (개념탐구 5)
  // =====================================================================
  link(68, "mission", 1, G[5], "정사각형 안의 반원과 대각선 사이의 넓이", "6-2-u5-practice-59", "6-2-u5-e3-example-2");

  {
    const s = 50, cx = 180, cy = 175, A = cx - 3 * s, Bx = cx - s, Cx = cx + s, Dx = cx + 3 * s;
    const hd = (xc, r, up, fill) => `<path d="M${xc - r} ${cy} A${r} ${r} 0 0 ${up ? 1 : 0} ${xc + r} ${cy} Z" fill="${fill}" stroke="none"/>`;
    const hl = (xc, r, up) => `<path d="M${xc - r} ${cy} A${r} ${r} 0 0 ${up ? 1 : 0} ${xc + r} ${cy}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
    const body = hd(cx - s, 2 * s, true, GR) + hd(cx - 2 * s, s, true, "#fff") + hd(cx + s, 2 * s, false, GR) + hd(cx + 2 * s, s, false, "#fff") +
      ci(cx, cy, 3 * s, "none", 1.7) + ln(A, cy, Dx, cy, 1.5) + hl(cx - s, 2 * s, true) + hl(cx - 2 * s, s, true) + hl(cx + s, 2 * s, false) + hl(cx + 2 * s, s, false) +
      dot(cx - 2 * s, cy) + dot(cx + 2 * s, cy) +
      dotted(`M${A + 4} ${cy + 8} Q${cx - 2 * s} ${cy + 26} ${Bx - 4} ${cy + 8}`) + lab(cx - 2 * s, cy + 24, "2 cm", 13) +
      dotted(`M${Bx + 4} ${cy + 8} Q${cx} ${cy + 26} ${Cx - 4} ${cy + 8}`) + lab(cx, cy + 24, "2 cm", 13) +
      dotted(`M${Cx + 4} ${cy - 8} Q${cx + 2 * s} ${cy - 26} ${Dx - 4} ${cy - 8}`) + lab(cx + 2 * s, cy - 22, "2 cm", 13);
    add(68, "mission", 2, G[5], "큰 원의 지름의 일부를 지름으로 하는 반원 4개",
      p("오른쪽 도형은 큰 원의 지름의 일부를 지름으로 하는 반원 4개를 그린 것입니다. 색칠한 부분의 넓이를 구하세요. (원주율: 3.1)") +
      sv(360, 360, 360, "큰 원의 지름 위에 그린 반원 4개", body),
      "9.3 cm²",
      steps([
        "큰 원의 지름은 2 + 2 + 2 = 6 (cm)이고, 지름의 일부를 지름으로 하는 반원은 위쪽에 지름 4 cm인 반원과 지름 2 cm인 반원, 아래쪽에 지름 4 cm인 반원과 지름 2 cm인 반원이 있습니다.",
        "위쪽 색칠한 부분은 (지름 4 cm인 반원) − (지름 2 cm인 반원)이므로 2 × 2 × 3.1 ÷ 2 − 1 × 1 × 3.1 ÷ 2 = 6.2 − 1.55 = 4.65 (cm²)입니다.",
        "아래쪽 색칠한 부분도 (지름 4 cm인 반원) − (지름 2 cm인 반원)이므로 4.65 cm²입니다.",
        "색칠한 부분의 넓이는 4.65 + 4.65 = 9.3 (cm²)입니다."
      ]));
  }

  {
    const s = 36, X = v => 40 + v * s, Y = v => 230 - v * s;
    const B = [0, 0], C = [10, 0], A = [3.6, 4.8];
    const scr = q => [X(q[0]), Y(q[1])];
    const half = (p1, p2, out, fill) => {
      const a = scr(p1), b = scr(p2), o = scr(out), dx = b[0] - a[0], dy = b[1] - a[1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, r = Math.hypot(dx, dy) / 2;
      const sweep = ((o[0] - mx) * dy + (o[1] - my) * (-dx)) > 0 ? 1 : 0;
      return `<path d="M${N(a[0])} ${N(a[1])} A${N(r)} ${N(r)} 0 0 ${sweep} ${N(b[0])} ${N(b[1])} Z" fill="${fill}" stroke="${INK}" stroke-width="1.5"/>`;
    };
    const body = half(B, A, [-2, 3], GR) + half(A, C, [9, 6], GR) + half(B, C, [5, 5], "#fff") +
      pg([scr(B), scr(A), scr(C)], "none", 1.5) + ra(X(A[0]), Y(A[1]), -0.6, 0.8, 0.8, 0.6, 9) +
      lab(X(1.4), Y(2.0) + 4, "6 cm", 13) + lab(X(7.6), Y(2.4) + 4, "8 cm", 13) +
      dotted(`M${X(0) + 6} ${Y(0) + 10} Q${X(5)} ${Y(0) + 30} ${X(10) - 6} ${Y(0) + 10}`) + lab(X(5), Y(0) + 27, "10 cm", 14);
    add(68, "mission", 3, G[5], "직각삼각형의 세 변을 지름으로 하는 반원에서 색칠한 부분의 넓이",
      p("다음 그림에서 색칠한 부분의 넓이를 구하세요. (단, 원주율은 3.14로 계산합니다.)") +
      sv(440, 290, 440, "직각삼각형의 세 변을 지름으로 하는 반원 3개", body),
      "24 cm²",
      steps([
        "색칠한 부분은 두 작은 반원(지름 6 cm, 8 cm)에서 가장 큰 반원(지름 10 cm)과 겹치지 않는 부분입니다.",
        "(두 작은 반원의 넓이의 합) + (직각삼각형의 넓이) − (가장 큰 반원의 넓이)가 색칠한 부분의 넓이입니다.",
        "두 작은 반원의 넓이의 합은 3 × 3 × 3.14 ÷ 2 + 4 × 4 × 3.14 ÷ 2 = 14.13 + 25.12 = 39.25 (cm²)입니다.",
        "가장 큰 반원의 넓이는 5 × 5 × 3.14 ÷ 2 = 39.25 (cm²)로 두 작은 반원의 넓이의 합과 같습니다.",
        "그래서 색칠한 부분의 넓이는 직각삼각형의 넓이와 같으므로 6 × 8 ÷ 2 = 24 (cm²)입니다."
      ]),
      { similarOf: "6-2-u5-e3-mission-2" });
  }

  {
    const s = 22, x0 = 50, y0 = 36, S = 12 * s, X = v => x0 + v * s, Y = v => y0 + v * s;
    const petal = c => `<path d="M${X(c[0])} ${Y(c[1])} A${6 * s} ${6 * s} 0 0 0 ${X(6)} ${Y(6)} A${6 * s} ${6 * s} 0 0 0 ${X(c[0])} ${Y(c[1])} Z" fill="#fff" stroke="none"/>`;
    const semi = (a, b) => `<path d="M${X(a[0])} ${Y(a[1])} A${6 * s} ${6 * s} 0 0 0 ${X(b[0])} ${Y(b[1])}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
    const body = rc(x0, y0, S, S, GR, 1.7) + [[0, 0], [12, 0], [12, 12], [0, 12]].map(petal).join("") +
      semi([0, 0], [12, 0]) + semi([12, 0], [12, 12]) + semi([12, 12], [0, 12]) + semi([0, 12], [0, 0]) + rc(x0, y0, S, S, "none", 1.7) +
      tx(X(0) - 14, Y(0) + 4, "ㄱ", 16) + tx(X(12) + 14, Y(0) + 4, "ㄹ", 16) + tx(X(0) - 14, Y(12) + 14, "ㄴ", 16) + tx(X(12) + 14, Y(12) + 14, "ㄷ", 16) +
      dotted(`M${X(0) + 6} ${Y(12) + 10} Q${X(6)} ${Y(12) + 32} ${X(12) - 6} ${Y(12) + 10}`) + lab(X(6), Y(12) + 28, "12 cm", 14);
    add(68, "mission", 4, G[5], "정사각형 안에 각 변을 지름으로 하는 반원을 그렸을 때 색칠한 부분의 넓이",
      p("다음 그림은 정사각형 ㄱㄴㄷㄹ의 내부에 각 변을 지름으로 하는 반원을 그린 것입니다. 정사각형의 한 변이 12 cm일 때, 색칠한 부분의 넓이를 구하세요. (단, 원주율은 3.1입니다.)") +
      sv(380, 360, 360, "정사각형 안에 각 변을 지름으로 하는 반원 4개", body),
      "64.8 cm²",
      steps([
        "반원 4개는 모두 지름이 12 cm, 반지름이 6 cm이고, 정사각형의 한가운데에서 서로 만납니다. 네 반원을 합치면 정사각형 전체를 덮습니다.",
        "반원 4개의 넓이의 합은 6 × 6 × 3.1 ÷ 2 × 4 = 223.2 (cm²)이고, 정사각형의 넓이는 12 × 12 = 144 (cm²)입니다.",
        "223.2 − 144 = 79.2 (cm²)는 두 번 덮인 부분, 곧 흰색 꽃잎 4개의 넓이입니다.",
        "색칠한 부분의 넓이는 (정사각형의 넓이) − (꽃잎 4개의 넓이) = 144 − 79.2 = 64.8 (cm²)입니다."
      ]));
  }

  link(68, "mission", 5, G[5], "큰 원 안의 반원들로 나눈 두 부분의 넓이의 비", "6-2-u5-practice-47");
  link(68, "mission", 6, G[5], "정사각형 안의 원·반원·사분원 사이의 넓이", "6-2-u5-e3-example-2");

  {
    const s = 18, x0 = 50, y0 = 30, X = v => x0 + v * s, Y = v => y0 + (8 - v) * s;
    const q = `M${X(0)} ${Y(0)} L${X(0)} ${Y(8)} A${8 * s} ${8 * s} 0 0 1 ${X(8)} ${Y(0)} Z`;
    const h1 = `M${X(0)} ${Y(0)} A${4 * s} ${4 * s} 0 0 1 ${X(8)} ${Y(0)} Z`;
    const h2 = `M${X(0)} ${Y(8)} A${4 * s} ${4 * s} 0 0 1 ${X(0)} ${Y(0)} Z`;
    const body = `<path d="${q}" fill="${GR}" stroke="${INK}" stroke-width="1.6"/><path d="${h1}" fill="#fff" stroke="${INK}" stroke-width="1.5"/><path d="${h2}" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` +
      `<path d="${q}" fill="none" stroke="${INK}" stroke-width="1.6"/>` + ra(X(0), Y(0), 1, 0, 0, -1, 9) +
      dotted(`M${X(0) - 8} ${Y(8) + 4} Q${X(0) - 30} ${Y(4)} ${X(0) - 8} ${Y(0) - 4}`) + lab(X(0) - 26, Y(4) + 5, "8 cm", 13) +
      dotted(`M${X(0) + 6} ${Y(0) + 10} Q${X(4)} ${Y(0) + 32} ${X(8) - 6} ${Y(0) + 10}`) + lab(X(4), Y(0) + 29, "8 cm", 14);
    add(68, "mission", 7, G[5], "사분원의 반지름을 지름으로 하는 반원 2개를 겹친 도형",
      p("오른쪽 그림은 사분원의 반지름을 지름으로 하는 반원 2개를 겹쳐 놓은 것입니다. 색칠한 부분의 넓이를 구하세요. (원주율: 3)") +
      sv(300, 250, 300, "사분원 안에 반원 2개를 겹쳐 놓은 도형", body),
      "8 cm²",
      steps([
        "사분원의 넓이는 8 × 8 × 3 ÷ 4 = 48 (cm²)입니다.",
        "반지름이 4 cm인 반원 2개의 넓이의 합은 4 × 4 × 3 ÷ 2 × 2 = 48 (cm²)로, 사분원의 넓이와 같습니다.",
        "두 반원이 겹친 부분(꽃잎 모양)의 넓이는 (반지름 4 cm인 사분원 2개) − (한 변이 4 cm인 정사각형) = 4 × 4 × 3 ÷ 4 × 2 − 4 × 4 = 24 − 16 = 8 (cm²)입니다.",
        "두 반원을 합친 넓이는 48 − 8 = 40 (cm²)이므로, 색칠한 부분의 넓이는 48 − 40 = 8 (cm²)입니다."
      ]),
      { similarOf: "6-2-u5-practice-61" });
  }

  {
    const s = 14, x0 = 40, y0 = 30, X = v => x0 + v * s, Y = v => y0 + v * s;
    const shade = `M${X(0)} ${Y(0)} A${16 * s} ${16 * s} 0 0 0 ${X(16)} ${Y(16)} A${8 * s} ${8 * s} 0 0 0 ${X(8)} ${Y(8)} A${8 * s} ${8 * s} 0 0 0 ${X(0)} ${Y(0)} Z`;
    const body = `<path d="${shade}" fill="${GR}" stroke="${INK}" stroke-width="1.6"/>` + rc(x0, y0, 16 * s, 16 * s, "none", 1.6) +
      dot(X(16), Y(0)) + dot(X(0), Y(8)) + dot(X(8), Y(16)) +
      tx(X(0) - 12, Y(0) + 2, "ㄱ", 16) + tx(X(16) + 14, Y(0) + 2, "ㄹ", 16) + tx(X(0) - 12, Y(16) + 16, "ㄴ", 16) + tx(X(16) + 14, Y(16) + 16, "ㄷ", 16) +
      tx(X(0) - 14, Y(8) + 5, "ㅁ", 16) + tx(X(8), Y(16) + 18, "ㅂ", 16);
    add(68, "mission", 8, G[5], "정사각형 안에 원의 일부를 3개 그렸을 때 색칠한 부분의 넓이",
      p("★Jump★ 다음 그림과 같이 한 변의 길이가 16 cm인 정사각형 ㄱㄴㄷㄹ 안에 점 ㄹ, ㅁ, ㅂ을 각각 중심으로 하여 원의 일부를 3개 그렸습니다. 색칠한 부분의 넓이는 몇 cm²인가요? (단, 점 ㅁ과 점 ㅂ은 변 ㄱㄴ과 변 ㄴㄷ의 가운데 점입니다.) (원주율: 3)") +
      sv(340, 330, 340, "정사각형 안에 중심이 다른 원의 일부 3개", body),
      "96 cm²",
      steps([
        "점 ㄹ을 중심으로 하는 호는 반지름이 16 cm인 사분원의 호이고, 점 ㅁ, 점 ㅂ을 중심으로 하는 호는 반지름이 8 cm인 사분원의 호입니다.",
        "대각선 ㄱㄷ을 긋고, 색칠한 부분을 대각선의 아래쪽과 위쪽으로 나누어 구합니다.",
        "아래쪽: (반지름 16 cm인 사분원) − (직각이등변삼각형 ㄱㄹㄷ) = 16 × 16 × 3 ÷ 4 − 16 × 16 ÷ 2 = 192 − 128 = 64 (cm²)",
        "위쪽: 대각선의 가운데 점과 ㄱ, ㄷ을 이은 호 2개는 각각 반지름이 8 cm인 사분원에서 직각이등변삼각형을 뺀 모양입니다. 8 × 8 × 3 ÷ 4 − 8 × 8 ÷ 2 = 48 − 32 = 16 (cm²)가 2개이므로 32 cm²입니다.",
        "색칠한 부분의 넓이는 64 + 32 = 96 (cm²)입니다."
      ]));
  }
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-21: 일품 6-2 · 5단원 원의 넓이 확인학습 — 교재 PDF 151~160쪽(인쇄 157~166쪽) 확인학습 1~80번.
// 키: 6-2i-u5-p{교재 PDF 쪽}-practice-{번호}. 틀은 source-6-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM62 에 항목을 넣는다).
// 답지가 없어 모든 문항을 직접 풀고, 다른 방법(역산·그림 좌표 계산)으로 한 번 더 확인했다. copyOf = 실력·심화 6-2 의 같은 문제, similarOf = 비슷한 유형.
// 그림은 원본 쪽 그림을 보고 검정·회색 인라인 SVG 로 다시 그렸다(치수·색칠 부분·점선 원본대로).
(() => {
  "use strict";
  const R = window.HSE_ILPUM62 = window.HSE_ILPUM62 || {};

  // ---------- 마크업 도우미 ----------
  const p = s => `<p>${s}</p>`;
  const sol = (...lines) => lines.map(p).join("");
  const f = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const m = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${f(n, d)}</span>`;
  const sup2 = "cm<sup>2</sup>";
  const INK = "#222", FILL = "#d9d9d9", FILL2 = "#bfbfbf";
  const fmt = v => String(Math.round(v * 100) / 100);
  const rad = d => d * Math.PI / 180;
  // 닫힌 따옴표 안의 SVG 속성들은 한 줄로 만든다.
  const svg = (w, h, label, body, max) => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${max || Math.round(w * 1.1)}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const T = (x, y, s, fs = 11, anchor = "middle") => `<text x="${fmt(x)}" y="${fmt(y + fs * 0.36)}" text-anchor="${anchor}" font-size="${fs}" font-weight="400" fill="#111" stroke="none">${s}</text>`;
  const BT = (x, y, s, fs = 11) => `<rect x="${fmt(x - s.length * fs * 0.3 - 2)}" y="${fmt(y - fs * 0.65)}" width="${fmt(s.length * fs * 0.6 + 4)}" height="${fmt(fs * 1.3)}" fill="#fff" stroke="none"/>` + T(x, y, s, fs);
  const LN = (a, b, o = {}) => `<path d="M${fmt(a[0])} ${fmt(a[1])}L${fmt(b[0])} ${fmt(b[1])}" stroke="${o.c || INK}" stroke-width="${o.w || 1.2}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}/>`;
  const DASH = (a, b, w = 0.9) => LN(a, b, { w, d: "3 2.4" });
  const PL = (pts, o = {}) => `<path d="M${pts.map(q => fmt(q[0]) + " " + fmt(q[1])).join("L")}${o.close ? "Z" : ""}" fill="${o.fill || "none"}" stroke="${o.c || INK}" stroke-width="${o.w || 1.2}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}/>`;
  const CIR = (c, r, o = {}) => `<circle cx="${fmt(c[0])}" cy="${fmt(c[1])}" r="${fmt(r)}" fill="${o.fill || "none"}" stroke="${o.c || INK}" stroke-width="${o.w || 1.2}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}/>`;
  const DOT = (c, r = 2) => `<circle cx="${fmt(c[0])}" cy="${fmt(c[1])}" r="${r}" fill="${INK}" stroke="none"/>`;
  // 수학 각도(위쪽이 +, 반시계 증가)로 원 위의 점
  const pt = (c, r, deg) => [c[0] + r * Math.cos(rad(deg)), c[1] - r * Math.sin(rad(deg))];
  // 반시계 방향으로 a0 → a1 호의 경로(이어 그리기용 조각)
  const arcSeg = (c, r, a0, a1) => { const span = a1 - a0, e = pt(c, r, a1); return `A${fmt(r)} ${fmt(r)} 0 ${Math.abs(span) > 180 ? 1 : 0} ${span >= 0 ? 0 : 1} ${fmt(e[0])} ${fmt(e[1])}`; };
  const ARC = (c, r, a0, a1, o = {}) => { const s = pt(c, r, a0); return `<path d="M${fmt(s[0])} ${fmt(s[1])}${arcSeg(c, r, a0, a1)}" fill="none" stroke="${o.c || INK}" stroke-width="${o.w || 1.2}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}/>`; };
  const SEC = (c, r, a0, a1, o = {}) => { const s = pt(c, r, a0); return `<path d="M${fmt(c[0])} ${fmt(c[1])}L${fmt(s[0])} ${fmt(s[1])}${arcSeg(c, r, a0, a1)}Z" fill="${o.fill || "none"}" stroke="${o.c || INK}" stroke-width="${o.w || 1.2}"/>`; };
  const PATH = (d, o = {}) => `<path d="${d}" fill="${o.fill || "none"}" stroke="${o.c || INK}" stroke-width="${o.w || 1.2}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}${o.fill && !o.stroke ? "" : ""}/>`;
  const M = q => `M${fmt(q[0])} ${fmt(q[1])}`, L = q => `L${fmt(q[0])} ${fmt(q[1])}`;
  // 점선 치수 호(변 바깥쪽)
  const DIM = (a, b, bulge, side = 1) => {
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
    const cx = mx + side * bulge * (dy / len), cy = my + side * bulge * (-dx / len);
    return `<path d="M${fmt(a[0])} ${fmt(a[1])}Q${fmt(cx)} ${fmt(cy)} ${fmt(b[0])} ${fmt(b[1])}" fill="none" stroke="${INK}" stroke-width="0.9" stroke-dasharray="3 2.4"/>`;
  };
  // 직각 표시: 꼭짓점 v 에서 a, b 쪽 방향
  const RT = (v, a, b, s = 6) => {
    const u = q => { const dx = q[0] - v[0], dy = q[1] - v[1], l = Math.hypot(dx, dy) || 1; return [dx / l * s, dy / l * s]; };
    const ua = u(a), ub = u(b);
    return PL([[v[0] + ua[0], v[1] + ua[1]], [v[0] + ua[0] + ub[0], v[1] + ua[1] + ub[1]], [v[0] + ub[0], v[1] + ub[1]]], { w: 0.9 });
  };
  const CL = (c, s, fs = 9) => CIR(c, fs * 0.8, { w: 0.8 }) + T(c[0], c[1], s, fs); // 동그라미 글자
  const BOX = html => `<div style="border:1px solid ${INK};border-radius:4px;padding:6px 18px;margin:8px auto;width:fit-content;max-width:100%;line-height:1.7">${html}</div>`;
  const FIGROW = (...f2) => `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:6px 18px">${f2.join("")}</div>`;

  const add = (page, no, name, prompt, answer, solution, extra = {}) => {
    const unit = 5;
    R[`6-2i-u${unit}-p${page}-practice-${no}`] = { unit, pdfPage: page, printedPage: page + 6, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, prompt, answer, solution, ...extra };
  };
  const link = (page, no, name, copyOf, similarOf) => {
    R[`6-2i-u5-p${page}-practice-${no}`] = { unit: 5, pdfPage: page, printedPage: page + 6, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, copyOf, ...(similarOf ? { similarOf } : {}) };
  };
  const PI = "원주율은";

  // =====================================================================
  // 151쪽 (인쇄 157쪽) 1~8
  // =====================================================================
  add(151, 1, "두 원의 원주의 차", p(`다음 두 원의 원주의 차는 몇 cm인가? (단, ${PI} 3.1로 계산한다.)`) + (() => {
    const c1 = [36, 54], c2 = [150, 54];
    const body = CIR(c1, 27) + DOT(c1) + LN(c1, pt(c1, 27, 200)) + T(18, 84, "3 cm", 11) + PATH(`M30 78Q42 80 ${fmt(pt(c1, 27, 235)[0])} ${fmt(pt(c1, 27, 235)[1])}`, { w: 0.8 }) +
      CIR(c2, 45) + DOT(c2) + LN([105, 54], [195, 54]) + DIM([107, 50], [193, 50], 7, -1) + BT(150, 40, "10 cm", 11);
    return svg(210, 110, "반지름이 3cm인 작은 원과 지름이 10cm인 큰 원", body, 260);
  })(), "12.4 cm", sol(
    "작은 원은 반지름이 3 cm이므로 지름은 3×2 = 6 (cm)입니다. 작은 원의 원주는 6×3.1 = 18.6 (cm)입니다.",
    "큰 원은 지름이 10 cm이므로 원주는 10×3.1 = 31 (cm)입니다.",
    "두 원의 원주의 차는 31 − 18.6 = 12.4 (cm)입니다."));

  add(151, 2, "원주로 지름 구하기(철사)", p(`길이가 44 cm인 철사를 남김없이 겹치지 않게 사용하여 원 1개를 만들었다. 만든 원의 지름은 몇 cm인가? (단, ${PI} ${m(3, 1, 7)}로 계산한다.)`),
    "14 cm", sol("철사를 남김없이 사용하여 원을 만들었으므로 원주는 44 cm입니다.", `(지름) = (원주) ÷ (원주율)이므로 44 ÷ ${m(3, 1, 7)} = 44 ÷ ${f(22, 7)} = 44 × ${f(7, 22)} = 14 (cm)입니다.`));

  add(151, 3, "뒷바퀴의 반지름", p(`어느 트랙터 앞바퀴의 둘레는 94.2 cm이다. 뒷바퀴의 둘레가 앞바퀴의 둘레의 2배일 때 뒷바퀴의 반지름은 몇 cm인가? (단, ${PI} 3.14로 계산한다.)`),
    "30 cm", sol("뒷바퀴의 둘레는 앞바퀴의 둘레의 2배이므로 94.2×2 = 188.4 (cm)입니다.", "뒷바퀴의 지름은 188.4 ÷ 3.14 = 60 (cm)입니다.", "반지름은 지름의 반이므로 60 ÷ 2 = 30 (cm)입니다."));

  add(151, 4, "굴러간 거리로 지름 구하기", p(`원 모양의 굴렁쇠를 같은 방향으로 5바퀴 굴렸더니 굴러간 거리가 1100 cm였다. 굴렁쇠의 지름은 몇 cm인가? (단, ${PI} ${m(3, 1, 7)}로 계산한다.)`),
    "70 cm", sol("굴렁쇠가 한 바퀴 굴러가는 거리는 굴렁쇠의 원주와 같습니다.", "한 바퀴 굴러간 거리는 1100 ÷ 5 = 220 (cm)입니다.", `지름은 220 ÷ ${m(3, 1, 7)} = 220 × ${f(7, 22)} = 70 (cm)입니다.`));

  add(151, 5, "굴러간 바퀴 수(훌라후프)", p(`반지름이 25 cm인 원 모양의 훌라후프를 같은 방향으로 몇 바퀴 굴렸더니 620 cm 굴러갔다. 이 훌라후프를 몇 바퀴 굴렸는가? (단, ${PI} 3.1로 계산한다.)`),
    "4바퀴", sol("훌라후프의 지름은 25×2 = 50 (cm)이므로 원주는 50×3.1 = 155 (cm)입니다.", "한 바퀴에 155 cm씩 굴러가므로 620 ÷ 155 = 4 (바퀴)를 굴렸습니다."));

  add(151, 6, "굴러간 바퀴 수(동전)", p(`수빈이는 지름이 2.4 cm인 100원짜리 동전을 굴렸더니 움직인 거리가 90.432 cm였다. 수빈이는 동전을 몇 바퀴 굴렸는가? (원주율: 3.14)`) + (() => {
    const c = [50, 50];
    return svg(100, 100, "100원짜리 동전", CIR(c, 44, { fill: FILL, w: 1.6 }) + CIR(c, 38, { w: 0.8 }) + T(50, 52, "100", 22), 110);
  })(), "12바퀴", sol("동전의 원주는 2.4×3.14 = 7.536 (cm)입니다.", "동전을 한 바퀴 굴리면 7.536 cm를 움직이므로 90.432 ÷ 7.536 = 12 (바퀴)를 굴렸습니다."));

  link(151, 7, "원뿔 모양 고깔이 돌아오는 회전 수", "6-2-u5-practice-14", "6-2-u5-t6");

  add(151, 8, "컴퍼스로 그린 원의 원주", p(`다음 그림과 같은 컴퍼스로 원을 그렸다. 원주는 몇 cm인가? (원주율: 3.1)`) + (() => {
    let b = "";
    // 자
    b += `<rect x="16" y="150" width="150" height="17" fill="#fff" stroke-width="1.2"/>`;
    for (let i = 0; i <= 10; i++) { const x = 20 + i * 14; b += LN([x, 150], [x, i % 5 === 0 ? 160 : 156], { w: 0.8 }); if (i) b += T(x, 164, String(i), 6); else b += T(x, 164, "0", 6); }
    // 컴퍼스 다리
    b += LN([20, 18], [20, 150], { w: 1.6 }) + PL([[16, 10], [26, 10], [26, 22], [16, 22]], { close: true, w: 1.2, fill: "#fff" });
    b += LN([24, 22], [118, 130], { w: 1.6 }) + `<rect x="114" y="116" width="8" height="26" fill="#fff" stroke-width="1.2"/>` + LN([118, 142], [118, 150], { w: 1.2 });
    // 확대 원
    const cc = [222, 112], rr = 36;
    b += CIR([118, 152], 14, { w: 1 }) + PATH(`M134 142Q150 128 ${fmt(cc[0] - rr)} ${fmt(cc[1] - 12)}`, { w: 0.9 }) + `<path d="M${fmt(cc[0] - rr - 3)} ${fmt(cc[1] - 14)}l7 1.5l-2 -7z" fill="${INK}" stroke="none"/>`;
    b += CIR(cc, rr, { w: 1.2 });
    b += `<clipPath id="z8"><circle cx="${cc[0]}" cy="${cc[1]}" r="${rr - 1}"/></clipPath><g clip-path="url(#z8)">` + `<rect x="${cc[0] - rr}" y="${cc[1] + 2}" width="${2 * rr}" height="12" fill="#bbb" stroke="none"/>` + LN([cc[0] - rr, cc[1] + 2], [cc[0] + rr, cc[1] + 2], { w: 1.4 });
    for (let k = -3; k <= 3; k++) { const x = cc[0] + k * 10; b += LN([x, cc[1] + 14], [x, cc[1] + 14 + (k % 2 === 0 ? 4 : 2)], { w: 0.8 }); }
    b += T(cc[0] - 12, cc[1] + 28, "6", 8) + T(cc[0], cc[1] + 28, "7", 8) + T(cc[0] + 12, cc[1] + 28, "8", 8);
    b += `<path d="M${cc[0]} ${cc[1] + 2}l-3 -12l6 0z" fill="${INK}" stroke="none"/>` + `<rect x="${cc[0] - 4}" y="${cc[1] - 26}" width="8" height="16" fill="#fff" stroke-width="1"/></g>`;
    return svg(270, 175, "컴퍼스의 침은 자의 눈금 0에, 연필심은 눈금 7에 있고 연필심 부분을 확대한 그림", b, 330);
  })(), "43.4 cm", sol("컴퍼스의 침은 자의 눈금 0에, 연필심은 눈금 7에 놓여 있으므로 원의 반지름은 7 cm입니다.", "지름은 7×2 = 14 (cm)이므로 원주는 14×3.1 = 43.4 (cm)입니다."));

  // =====================================================================
  // 152쪽 (인쇄 158쪽) 9~16
  // =====================================================================
  add(152, 9, "두 바퀴가 굴러간 거리의 차", p(`같은 방향으로 지름이 21 cm인 노란색 바퀴는 6바퀴, 반지름이 14 cm인 파란색 바퀴는 5바퀴 굴러갔다. 두 바퀴가 굴러간 거리의 차를 구하여라. (원주율: ${m(3, 1, 7)})`),
    "44 cm", sol(`노란색 바퀴의 원주는 21×${m(3, 1, 7)} = 21×${f(22, 7)} = 66 (cm)이므로 6바퀴 굴러간 거리는 66×6 = 396 (cm)입니다.`,
      `파란색 바퀴의 지름은 14×2 = 28 (cm)이므로 원주는 28×${f(22, 7)} = 88 (cm)이고, 5바퀴 굴러간 거리는 88×5 = 440 (cm)입니다.`,
      "두 거리의 차는 440 − 396 = 44 (cm)입니다."));

  add(152, 10, "원주로 반지름 비교하기", p("반지름이 짧은 것부터 차례로 기호를 써라. (원주율: 3.1)") + BOX("㉠ 원주가 58.9 cm인 원<br>㉡ 원주가 24.8 cm인 원<br>㉢ 지름이 10 cm인 원"),
    "㉡, ㉢, ㉠", sol("㉠ 지름은 58.9 ÷ 3.1 = 19 (cm)이므로 반지름은 19 ÷ 2 = 9.5 (cm)입니다.", "㉡ 지름은 24.8 ÷ 3.1 = 8 (cm)이므로 반지름은 8 ÷ 2 = 4 (cm)입니다.", "㉢ 지름이 10 cm이므로 반지름은 10 ÷ 2 = 5 (cm)입니다.", "반지름이 짧은 것부터 차례로 쓰면 ㉡(4 cm), ㉢(5 cm), ㉠(9.5 cm)입니다."));

  add(152, 11, "철사로 만들 수 있는 원의 개수", p("길이가 3 m인 철사를 잘라 겹치지 않게 사용하여 반지름이 8 cm인 원을 최대한 많이 만들려고 한다. 원을 몇 개까지 만들 수 있는가? (원주율: 3.14)"),
    "5개", sol("3 m = 300 cm입니다.", "반지름이 8 cm인 원의 원주는 8×2×3.14 = 50.24 (cm)입니다.", "원 5개를 만들면 50.24×5 = 251.2 (cm), 원 6개를 만들면 50.24×6 = 301.44 (cm)입니다. 300 cm로는 6개를 만들 수 없으므로 최대 5개까지 만들 수 있습니다."));

  add(152, 12, "굴러간 쟁반", p(`지름이 70 cm인 원 모양의 쟁반을 다음과 같이 3바퀴 굴렸다. 쟁반이 굴러간 거리는 몇 cm인가? (원주율: ${m(3, 1, 7)})`) + (() => {
    const c = [60, 62];
    const b = CIR(c, 48, { w: 1.6 }) + CIR(c, 42, { fill: "#eee", w: 0.9 }) + DASH([60, 14], [60, 110], 0.9) + DOT(c, 1.6) + BT(76, 64, "70 cm", 11) +
      LN([128, 62], [196, 62], { w: 1.1 }) + `<path d="M196 62l-7 -3l0 6z" fill="${INK}" stroke="none"/>` + LN([8, 110], [210, 110], { w: 1.2 });
    return svg(220, 120, "지름이 70cm인 쟁반이 바닥 위를 오른쪽으로 굴러가는 그림", b, 260);
  })(), "660 cm", sol(`쟁반의 원주는 70×${m(3, 1, 7)} = 70×${f(22, 7)} = 220 (cm)입니다.`, "3바퀴 굴러간 거리는 220×3 = 660 (cm)입니다."));

  add(152, 13, "원주율에 대한 설명", p("원주율에 대한 다음 설명 중 옳지 않은 것을 찾아 기호를 써라.") + BOX("㉠ 지름에 대한 원주의 비의 값입니다.<br>㉡ 지름이 짧아지면 원주율도 작아집니다.<br>㉢ 원주율을 소수 셋째 자리에서 반올림하면 3.14입니다."),
    "㉡", sol("㉠ 원주율은 (원주) ÷ (지름)이므로 지름에 대한 원주의 비의 값입니다. (옳음)", "㉡ 원주율은 원의 크기에 관계없이 항상 일정합니다. 지름이 짧아져도 원주율은 변하지 않습니다. (옳지 않음)", "㉢ 원주율은 3.14159…이므로 소수 셋째 자리에서 반올림하면 3.14입니다. (옳음)", "따라서 옳지 않은 것은 ㉡입니다."));

  link(152, 14, "2배씩 커지는 원의 원주 차", "6-2-u5-practice-16", "6-2-u5-e1-mission-2");

  add(152, 15, "세 원의 원주의 합", p("다음 세 원의 원주의 합을 구하여라. (단, 원주율은 3.14로 한다.)") + (() => {
    const k = 3.2, cy = 50, r = [4 * k, 7 * k, 11 * k], x1 = 22, x2 = x1 + (4 + 7) * k, x3 = x2 + (7 + 11) * k;
    const c1 = [x1, cy], c2 = [x2, cy], c3 = [x3, cy];
    const b = CIR(c1, r[0]) + CIR(c2, r[1]) + CIR(c3, r[2]) + LN(c1, [x3 + r[2], cy], { w: 1 }) + DOT(c1, 1.8) + DOT(c2, 1.8) + DOT(c3, 1.8) +
      LN(c1, [c1[0], cy - r[0]], { w: 0.9 }) + BT(12, 20, "4 cm", 10) + PATH(`M24 22Q${fmt(c1[0] - 8)} ${fmt(c1[1] - 18)} ${fmt(c1[0] - 2)} ${fmt(cy - 14)}`, { w: 0.8 }) +
      PATH(`M${fmt(c1[0])} ${fmt(cy + 3)}Q${fmt((c1[0] + x2) / 2)} ${fmt(cy + 18)} ${fmt(x2)} ${fmt(cy + 3)}`, { d: "3 2.4", w: 0.9 }) + BT((c1[0] + x2) / 2 + 2, cy + 36, "11 cm", 10) +
      PATH(`M${fmt(x2)} ${fmt(cy + 3)}Q${fmt((x2 + x3) / 2)} ${fmt(cy + 18)} ${fmt(x3)} ${fmt(cy + 3)}`, { d: "3 2.4", w: 0.9 }) + BT((x2 + x3) / 2 + 22, cy + 36, "18 cm", 10);
    return svg(300, 125, "세 원이 한 줄로 이어져 있고 첫째 원의 반지름이 4cm, 첫째와 둘째 원의 중심 사이가 11cm, 둘째와 셋째 원의 중심 사이가 18cm", b, 360);
  })(), "138.16 cm", sol("원 3개가 서로 맞닿아 있으므로 이웃한 두 원의 중심 사이의 거리는 두 원의 반지름의 합입니다.",
    "첫째 원의 반지름은 4 cm입니다. 첫째·둘째 원의 반지름의 합이 11 cm이므로 둘째 원의 반지름은 11 − 4 = 7 (cm)입니다.",
    "둘째·셋째 원의 반지름의 합이 18 cm이므로 셋째 원의 반지름은 18 − 7 = 11 (cm)입니다.",
    "세 원의 원주의 합은 (4+7+11)×2×3.14 = 22×2×3.14 = 138.16 (cm)입니다."));

  link(152, 16, "큰 원의 지름 위의 작은 원 4개", "6-2-u5-practice-12", "6-2-u5-e1-example-2");

  // =====================================================================
  // 153쪽 (인쇄 159쪽) 17~24
  // =====================================================================
  link(153, 17, "세 원의 원주의 합", "6-2-u5-practice-15", "6-2-u5-e1-mission-2");

  add(153, 18, "세 원을 붙인 도형의 둘레", p("오른쪽 그림은 크기가 다른 3개의 원 가, 나, 다를 붙여놓은 것이다. 이 도형 전체의 둘레는 몇 cm인가? (원주율: 3.14)") + (() => {
    const k = 3.2, cy = 48, d = [8 * k, 12 * k, 16 * k], x = [8, 8 + d[0], 8 + d[0] + d[1], 8 + d[0] + d[1] + d[2]];
    const cs = [[(x[0] + x[1]) / 2, cy], [(x[1] + x[2]) / 2, cy], [(x[2] + x[3]) / 2, cy]];
    let b = CIR(cs[0], d[0] / 2) + CIR(cs[1], d[1] / 2) + CIR(cs[2], d[2] / 2) + LN([x[0], cy], [x[3], cy], { w: 1.4 }) + cs.map(c => DOT(c, 1.8)).join("");
    b += T(cs[0][0], 8, "가", 12) + T(cs[1][0], 8, "나", 12) + T(cs[2][0], 8, "다", 12);
    b += PATH(`M${x[0]} ${cy - 2}Q${fmt(x[0] + 60)} ${cy - 24} ${fmt(x[2])} ${cy - 2}`, { d: "3 2.4", w: 0.9 }) + BT(x[1] + 8, cy - 10, "20 cm", 10);
    b += PATH(`M${fmt(x[1])} ${cy + 3}Q${fmt(x[2] + 50)} ${cy + 26} ${fmt(x[3])} ${cy + 3}`, { d: "3 2.4", w: 0.9 }) + BT(x[2] + 38, cy + 20, "28 cm", 10);
    b += PATH(`M${x[0]} ${cy + 3}Q${fmt((x[0] + x[3]) / 2)} ${cy + 62} ${fmt(x[3])} ${cy + 3}`, { d: "3 2.4", w: 0.9 }) + BT((x[0] + x[3]) / 2, cy + 33, "36 cm", 10);
    return svg(x[3] + 12, 110, "지름 위에 크기가 다른 세 원 가, 나, 다가 붙어 있고 가와 나의 지름의 합 20cm, 나와 다의 지름의 합 28cm, 세 원의 지름의 합 36cm가 점선으로 표시된 그림", b, 390);
  })(), "113.04 cm", sol("세 원이 서로 겹치지 않고 맞닿아 있으므로 도형 전체의 둘레는 세 원의 원주의 합입니다.",
    "가와 나의 지름의 합이 20 cm, 나와 다의 지름의 합이 28 cm, 세 원의 지름의 합이 36 cm입니다.",
    "다의 지름은 36 − 20 = 16 (cm), 가의 지름은 36 − 28 = 8 (cm), 나의 지름은 20 − 8 = 12 (cm)입니다.",
    "세 원의 원주의 합은 (8+12+16)×3.14 = 36×3.14 = 113.04 (cm)입니다."), { similarOf: "6-2s-u5-practice-12-original" });

  add(153, 19, "운동장 2바퀴 달린 거리", p("성민이는 다음 그림과 같은 모양의 운동장의 둘레를 따라 2바퀴 달렸다. 성민이가 달린 거리는 모두 몇 m인가? (단, 원주율은 3.14로 계산한다.)") + (() => {
    const x0 = 40, x1 = 190, y0 = 14, y1 = 74, c = (y0 + y1) / 2;
    const b = `<path d="M${x0} ${y0}L${x1} ${y0}A30 30 0 0 1 ${x1} ${y1}L${x0} ${y1}A30 30 0 0 1 ${x0} ${y0}Z" fill="${FILL}" stroke-width="1.6"/>` + LN([x0, y0], [x0, y1], { w: 0.9, d: "2 2" }) + LN([x1, y0], [x1, y1], { w: 0.9, d: "2 2" }) +
      RT([x0, y0], [x0 + 1, y0], [x0, y0 + 1], 5) + RT([x0, y1], [x0 + 1, y1], [x0, y1 - 1], 5) + RT([x1, y0], [x1 - 1, y0], [x1, y0 + 1], 5) + RT([x1, y1], [x1 - 1, y1], [x1, y1 - 1], 5) + DOT([x0, c], 1.6) + DOT([x1, c], 1.6) +
      DIM([x0 + 4, y0 + 5], [x0 + 4, y1 - 5], 9, 1) + BT(x0 + 20, c, "20 m", 10) + PATH(`M${x0 + 3} ${y1 + 2}Q${(x0 + x1) / 2} ${y1 + 22} ${x1 - 3} ${y1 + 2}`, { d: "3 2.4", w: 0.9 }) + BT((x0 + x1) / 2, y1 + 14, "50 m", 10);
    return svg(250, 110, "가로가 50m, 세로가 20m인 직사각형의 양 끝에 반원이 붙은 운동장", b, 310);
  })(), "325.6 m", sol("운동장 한 바퀴의 길이는 직선 부분 2개와 반원 2개(= 지름이 20 m인 원 1개의 원주)를 더한 것입니다.",
    "직선 부분은 50×2 = 100 (m), 지름이 20 m인 원의 원주는 20×3.14 = 62.8 (m)입니다.", "한 바퀴는 100 + 62.8 = 162.8 (m)이므로 2바퀴는 162.8×2 = 325.6 (m)입니다."), { similarOf: "6-2-u5-e1-example-4" });

  add(153, 20, "트랙의 길이", p("다음과 같은 모양의 트랙의 길이를 구하여라. (원주율은 3.1로 계산한다.)") + (() => {
    const x0 = 40, x1 = 190, y0 = 14, y1 = 54, c = 34;
    const b = `<path d="M${x0} ${y0}L${x1} ${y0}A20 20 0 0 1 ${x1} ${y1}L${x0} ${y1}A20 20 0 0 1 ${x0} ${y0}Z" fill="none" stroke-width="1.6"/>` + LN([x0, y0], [x0, y1], { w: 0.9 }) + LN([x1, y0], [x1, y1], { w: 0.9 }) + DOT([x0, c], 1.4) + DOT([x1, c], 1.4) +
      DIM([x1 - 5, y0 + 2], [x1 - 5, y1 - 2], 7, -1) + BT(x1 - 14, c, "8 m", 10) + PATH(`M${x0 + 3} ${y1 + 2}Q${(x0 + x1) / 2} ${y1 + 12} ${x1 - 3} ${y1 + 2}`, { d: "3 2.4", w: 0.9 }) + BT((x0 + x1) / 2, y1 + 8, "34 m", 10);
    return svg(240, 80, "직선 구간 34m, 폭 8m이고 양 끝이 반원인 트랙", b, 300);
  })(), "92.8 m", sol("트랙의 길이는 직선 부분 2개와 반원 2개(= 지름이 8 m인 원 1개의 원주)를 더한 것입니다.", "직선 부분은 34×2 = 68 (m), 지름이 8 m인 원의 원주는 8×3.1 = 24.8 (m)입니다.", "따라서 트랙의 길이는 68 + 24.8 = 92.8 (m)입니다."), { similarOf: "6-2-u5-e1-example-4" });

  add(153, 21, "색칠한 부분의 둘레(정사각형 속 사분원)", p("오른쪽 도형에서 색칠한 부분의 둘레는 몇 cm인지 구하여라. (단, 원주율은 3으로 계산한다.)") + (() => {
    const s = 100, o = [16, 14], TL = [o[0], o[1]], TR = [o[0] + s, o[1]], BL = [o[0], o[1] + s], BR = [o[0] + s, o[1] + s];
    let b = `<rect x="${o[0]}" y="${o[1]}" width="${s}" height="${s}" fill="${FILL}" stroke="none"/>`;
    // 가운데 흰 잎: 두 사분원의 교집합
    b += `<path d="${M(TL)}A${s} ${s} 0 0 1 ${fmt(BR[0])} ${fmt(BR[1])}A${s} ${s} 0 0 1 ${fmt(TL[0])} ${fmt(TL[1])}Z" fill="#fff" stroke-width="1.3"/>`;
    b += `<rect x="${o[0]}" y="${o[1]}" width="${s}" height="${s}" fill="none" stroke-width="1.3"/>` + RT(TL, [TL[0] + 1, TL[1]], [TL[0], TL[1] + 1], 6) + RT(TR, [TR[0] - 1, TR[1]], [TR[0], TR[1] + 1], 6) + RT(BR, [BR[0] - 1, BR[1]], [BR[0], BR[1] - 1], 6) + RT(BL, [BL[0] + 1, BL[1]], [BL[0], BL[1] - 1], 6) + DOT(TR, 2) + DOT(BL, 2);
    b += PATH(`M${fmt(TR[0] + 4)} ${fmt(TR[1] + 2)}Q${fmt(TR[0] + 24)} ${fmt(o[1] + s * 0.55)} ${fmt(BR[0] + 2)} ${fmt(BR[1])}`, { d: "3 2.4", w: 0.9 }) + BT(TR[0] + 16, o[1] + s * 0.5, "5 cm", 11);
    b += PATH(`M${fmt(BL[0] + 2)} ${fmt(BL[1] + 3)}Q${fmt(o[0] + s * 0.5)} ${fmt(BL[1] + 22)} ${fmt(BR[0])} ${fmt(BR[1] + 3)}`, { d: "3 2.4", w: 0.9 }) + BT(o[0] + s * 0.5, BL[1] + 14, "5 cm", 11);
    return svg(160, 150, "한 변이 5cm인 정사각형에서 마주 보는 두 꼭짓점을 중심으로 하는 사분원 두 개가 겹쳐 가운데에 잎 모양이 생기고 나머지 두 모서리 부분을 색칠한 그림", b, 210);
  })(), "35 cm", sol("색칠한 부분은 정사각형의 네 변과 사분원의 호 2개로 둘러싸여 있습니다.", "사분원의 호 1개의 길이는 5×2×3÷4 = 7.5 (cm)이므로 호 2개의 길이는 7.5×2 = 15 (cm)입니다.", "정사각형의 네 변의 길이의 합은 5×4 = 20 (cm)입니다.", "색칠한 부분의 둘레는 20 + 15 = 35 (cm)입니다."), { similarOf: "6-2-u5-e1-example-2" });

  add(153, 22, "색칠한 부분의 둘레(부채꼴)", p("오른쪽 도형에서 색칠한 부분의 둘레는 몇 cm인가? (단, 원주율은 3.1로 계산한다.)") + (() => {
    const c = [30, 108], R6 = 96, R3 = 48;
    const o1 = pt(c, R3, 0), o2 = pt(c, R3, 60), e1 = pt(c, R6, 0), e2 = pt(c, R6, 60);
    let b = `<path d="${M(o1)}${L(e1)}${arcSeg(c, R6, 0, 60)}${L(o2)}${arcSeg(c, R3, 60, 0)}Z" fill="${FILL}" stroke-width="1.5"/>`;
    b += LN(c, o1, { w: 1.5 }) + LN(c, o2, { w: 1.5 }) + ARC(c, 14, 0, 60, { w: 0.9 }) + T(c[0] + 26, c[1] - 12, "60°", 10);
    b += PATH(`M${fmt(c[0] - 4)} ${fmt(c[1] - 6)}Q${fmt(c[0] - 14)} ${fmt(c[1] - 40)} ${fmt(o2[0] - 1)} ${fmt(o2[1] - 1)}`, { d: "3 2.4", w: 0.9 }) + BT(c[0] - 14, c[1] - 56, "3 cm", 10);
    b += PATH(`M${fmt(c[0] + 2)} ${fmt(c[1] + 4)}Q${fmt(c[0] + 50)} ${fmt(c[1] + 16)} ${fmt(e1[0])} ${fmt(e1[1] + 3)}`, { d: "3 2.4", w: 0.9 }) + BT(c[0] + 52, c[1] + 14, "6 cm", 10);
    return svg(150, 135, "중심각이 60°이고 반지름이 6cm인 부채꼴에서 반지름이 3cm인 작은 부채꼴을 잘라 내고 남은 부분을 색칠한 그림", b, 190);
  })(), "15.3 cm", sol("색칠한 부분의 둘레는 바깥쪽 호, 안쪽 호, 곧은 선 2개의 길이를 모두 더한 것입니다.", `바깥쪽 호의 길이는 6×2×3.1×${f(60, 360)} = 6.2 (cm), 안쪽 호의 길이는 3×2×3.1×${f(60, 360)} = 3.1 (cm)입니다.`, "곧은 선 2개는 각각 6 − 3 = 3 (cm)이므로 합은 3×2 = 6 (cm)입니다.", "따라서 둘레는 6.2 + 3.1 + 6 = 15.3 (cm)입니다."), { similarOf: "6-2-u5-e1-example-2" });

  add(153, 23, "색칠한 부분의 둘레(3등분한 원)", p(`오른쪽 그림은 원을 크기가 같은 3개의 부채꼴로 나눈 것이다. 이때, 색칠된 부분의 둘레의 길이를 구하여라. (단, 원주율은 ${m(3, 1, 7)}로 계산한다.)`) + (() => {
    const c = [100, 88], r = 76;
    const a = [90, 210, 330];
    let b = SEC(c, r, 330, 450, { fill: FILL }) + SEC(c, r, 210, 330, { fill: FILL });
    b += CIR(c, r, { w: 1.6 });
    a.forEach(d => { b += LN(c, pt(c, r, d), { w: 1.5 }); });
    const e = pt(c, r, 210);
    b += PATH(`M${fmt(c[0] - 6)} ${fmt(c[1] + 4)}Q${fmt(c[0] - 40)} ${fmt(c[1] + 40)} ${fmt(e[0] + 6)} ${fmt(e[1] - 1)}`, { d: "3 2.4", w: 0.9 }) + BT(c[0] - 52, c[1] - 6, "18 cm", 12);
    return svg(210, 190, "원을 중심각이 같은 세 부채꼴로 나눈 그림. 부채꼴 두 개를 색칠했고 반지름은 18cm", b, 250);
  })(), `${m(111, 3, 7)} cm`, sol("원을 크기가 같은 3개의 부채꼴로 나누었으므로 부채꼴 1개의 중심각은 360°÷3 = 120°입니다.",
    "색칠된 부분은 부채꼴 2개를 붙여 놓은 모양이므로 둘레는 원주의 3분의 2인 호와 반지름 2개의 길이를 더한 것입니다. (두 부채꼴 사이의 반지름은 안쪽에 있어 둘레에 들어가지 않습니다.)",
    `원주는 18×2×${m(3, 1, 7)} = 36×${f(22, 7)} = ${f(792, 7)} (cm)이므로 호의 길이는 ${f(792, 7)}×${f(2, 3)} = ${f(528, 7)} = 75${f(3, 7)} (cm)입니다.`,
    `반지름 2개의 길이는 18×2 = 36 (cm)이므로 둘레는 75${f(3, 7)} + 36 = 111${f(3, 7)} (cm)입니다.`));

  add(153, 24, "색칠한 부분의 둘레 4가지", p("다음 그림에서 색칠한 부분의 둘레의 길이를 구하여라. (단, 원주율은 3.1로 계산한다.)") + (() => {
    let b = "";
    // (1)
    { const o = [6, 4], k = 5, c = [o[0] + 45, o[1] + 52], R1 = 8 * k, c1 = [c[0] - 4 * k, c[1]], c2 = [c[0] + 4 * k, c[1]], r = 4 * k;
      b += T(o[0] + 4, o[1] + 4, "(1)", 11) + `<path fill-rule="evenodd" d="M${fmt(c[0] - R1)} ${c[1]}A${R1} ${R1} 0 1 0 ${fmt(c[0] + R1)} ${c[1]}A${R1} ${R1} 0 1 0 ${fmt(c[0] - R1)} ${c[1]}ZM${fmt(c1[0] - r)} ${c[1]}A${r} ${r} 0 1 0 ${fmt(c1[0] + r)} ${c[1]}A${r} ${r} 0 1 0 ${fmt(c1[0] - r)} ${c[1]}ZM${fmt(c2[0] - r)} ${c[1]}A${r} ${r} 0 1 0 ${fmt(c2[0] + r)} ${c[1]}A${r} ${r} 0 1 0 ${fmt(c2[0] - r)} ${c[1]}Z" fill="${FILL}" stroke="${INK}" stroke-width="1.2"/>` + LN([c[0] - R1, c[1]], [c[0] + R1, c[1]], { w: 1.2 }) +
        DIM([c1[0] - r + 2, c[1] - 3], [c1[0] + r - 2, c[1] - 3], 7, 1) + BT(c1[0], c[1] - 11, "8 cm", 9) + DIM([c2[0] - r + 2, c[1] - 3], [c2[0] + r - 2, c[1] - 3], 7, 1) + BT(c2[0], c[1] - 11, "8 cm", 9); }
    // (2)
    { const ox = 190, y0 = 62, k = 5, x0 = ox + 10, x1 = x0 + 20 * k;
      b += T(ox + 6, 8, "(2)", 11) + `<path d="M${x0} ${y0}A${10 * k} ${10 * k} 0 0 1 ${x1} ${y0}A${5 * k} ${5 * k} 0 0 0 ${x0 + 10 * k} ${y0}A${5 * k} ${5 * k} 0 0 1 ${x0} ${y0}Z" fill="${FILL}" stroke="${INK}" stroke-width="1.2"/>` + LN([x0, y0], [x1, y0], { w: 1.2 }) + DOT([x0 + 5 * k, y0], 1.6) +
        BT(x0 + 24, y0 - 8, "10 cm", 9) + DIM([x0 + 2, y0 - 2], [x0 + 10 * k - 2, y0 - 2], 5, 1) + DIM([x0 + 10 * k + 2, y0 + 2], [x1 - 2, y0 + 2], 8, -1) + BT(x0 + 75 + 8, y0 + 22, "10 cm", 9); }
    // (3)
    { const ox = 10, oy = 150, s = 72;
      b += T(ox + 4, oy - 8, "(3)", 11) + `<rect x="${ox + 30}" y="${oy}" width="${s}" height="${s}" fill="${FILL}" stroke-width="1.2"/>` + `<circle cx="${ox + 30 + s / 2}" cy="${oy + s / 2}" r="${s / 2}" fill="#fff" stroke-width="1.2"/>` + LN([ox + 30, oy + s / 2], [ox + 30 + s, oy + s / 2], { w: 1.2 }) + DOT([ox + 30 + s / 2, oy + s / 2], 1.6) +
        DIM([ox + 32, oy + s / 2 + 2], [ox + 28 + s, oy + s / 2 + 2], 9, -1) + BT(ox + 30 + s / 2, oy + s / 2 + 12, "9 cm", 9); }
    // (4)
    { const ox = 190, oy = 150, s = 80, x0 = ox + 20;
      b += T(ox + 6, oy - 8, "(4)", 11) + `<rect x="${x0}" y="${oy}" width="${s}" height="${s}" fill="${FILL}" stroke-width="1.2"/>` + `<path d="M${x0} ${oy}A${s / 2} ${s / 2} 0 0 0 ${x0 + s} ${oy}Z" fill="#fff" stroke-width="1.2"/>` + `<path d="M${x0} ${oy + s}A${s / 2} ${s / 2} 0 0 1 ${x0 + s} ${oy + s}Z" fill="#fff" stroke-width="1.2"/>` +
        `<rect x="${x0}" y="${oy}" width="${s}" height="${s}" fill="none" stroke-width="1.2"/>` + DIM([x0 + s + 3, oy + 2], [x0 + s + 3, oy + s - 2], 9, -1) + BT(x0 + s + 24, oy + s / 2, "20 cm", 9) + DIM([x0 + 2, oy + s + 3], [x0 + s - 2, oy + s + 3], 8, -1) + BT(x0 + s / 2, oy + s + 17, "20 cm", 9); }
    return svg(330, 262, "색칠한 부분의 둘레를 구하는 네 가지 도형 (1) 큰 원 안에 지름 8cm인 작은 원 두 개 (2) 지름 10cm인 반원 세 개로 이루어진 도형 (3) 지름 9cm인 원이 들어 있는 정사각형 (4) 한 변이 20cm인 정사각형 안의 반원 두 개", b, 400);
  })(), "(1) 99.2 cm (2) 62 cm (3) 63.9 cm (4) 102 cm", sol("(1) 색칠한 부분의 둘레는 큰 원의 원주와 작은 원 2개의 원주를 더한 것입니다. 작은 원의 지름이 8 cm이므로 큰 원의 지름은 8×2 = 16 (cm)입니다. 큰 원의 원주는 16×3.1 = 49.6 (cm), 작은 원 2개의 원주는 8×3.1×2 = 49.6 (cm)이므로 둘레는 49.6 + 49.6 = 99.2 (cm)입니다.",
    "(2) 둘레는 지름이 20 cm인 원의 원주의 반, 지름이 10 cm인 원의 원주의 반 2개로 이루어져 있습니다. 20×3.1÷2 = 31 (cm), 10×3.1÷2 = 15.5 (cm)이므로 31 + 15.5 + 15.5 = 62 (cm)입니다.",
    "(3) 둘레는 정사각형의 네 변과 원의 원주를 더한 것입니다. 정사각형의 한 변은 원의 지름과 같은 9 cm이므로 9×4 = 36 (cm), 원주는 9×3.1 = 27.9 (cm)입니다. 따라서 36 + 27.9 = 63.9 (cm)입니다.",
    "(4) 둘레는 정사각형의 왼쪽·오른쪽 변 2개와 반원의 호 2개입니다. 반원 2개의 호를 합하면 지름이 20 cm인 원의 원주와 같으므로 20×3.1 = 62 (cm)이고, 변 2개는 20×2 = 40 (cm)입니다. 따라서 62 + 40 = 102 (cm)입니다."));

  // =====================================================================
  // 154쪽 (인쇄 160쪽) 25~32
  // =====================================================================
  add(154, 25, "색칠한 부분의 둘레(사분원과 반원)", p("오른쪽 도형에서 색칠한 부분의 둘레의 길이를 구하여라. (단, 원주율은 3으로 한다.)") + (() => {
    const k = 2.8, R40 = 40 * k, C = [190, 150], mid = 20 * k;
    const A = [C[0], C[1] - mid], B = [C[0] - mid, C[1]];
    let b = `<clipPath id="pr5a25"><circle cx="${fmt(B[0])}" cy="${fmt(B[1])}" r="${fmt(mid)}"/></clipPath>`;
    b += `<path d="M${fmt(C[0])} ${fmt(C[1])}L${fmt(C[0] - R40)} ${fmt(C[1])}A${R40} ${R40} 0 0 1 ${fmt(C[0])} ${fmt(C[1] - R40)}Z" fill="${FILL}" stroke-width="1.4"/>`;
    b += CIR(A, mid, { fill: "#fff", w: 1.4 }) + CIR(B, mid, { fill: "#fff", w: 1.4 }) + `<g clip-path="url(#pr5a25)">${CIR(A, mid, { fill: FILL, w: 1.4 })}</g>` + CIR(B, mid, { w: 1.4 });
    b += `<path d="M${fmt(C[0])} ${fmt(C[1])}L${fmt(C[0] - R40)} ${fmt(C[1])}A${R40} ${R40} 0 0 1 ${fmt(C[0])} ${fmt(C[1] - R40)}Z" fill="none" stroke-width="1.5"/>`;
    // 사분원 밖으로 나간 부분은 그리지 않도록 반원은 사분원 안에서 끝난다.
    b += RT(C, [C[0] - 1, C[1]], [C[0], C[1] - 1], 8) + DOT(A, 2.4) + DOT(B, 2.4);
    b += DIM([C[0] + 3, C[1] - R40 + 3], [A[0] + 3, A[1] - 2], 12, -1) + BT(C[0] + 36, C[1] - 1.5 * mid, "20 cm", 12);
    b += DIM([B[0] + 2, C[1] + 3], [C[0] - 2, C[1] + 3], 12, -1) + BT(C[0] - mid / 2 + 2, C[1] + 22, "20 cm", 12);
    return svg(250, 185, "반지름이 40cm인 사분원 안에 지름이 각각 40cm인 반원 두 개를 그리고 바깥쪽 초승달 모양과 두 반원이 겹친 부분을 색칠한 그림", b, 300);
  })(), "180 cm", sol("색칠한 부분의 둘레는 사분원의 호 1개와 반원의 호 2개입니다.",
    "큰 사분원의 반지름은 20×2 = 40 (cm)이므로 호의 길이는 40×2×3÷4 = 60 (cm)입니다.",
    "반원의 지름은 40 cm이므로 반원의 호는 40×3÷2 = 60 (cm)이고, 반원 2개이면 60×2 = 120 (cm)입니다.",
    "따라서 색칠한 부분의 둘레는 60 + 120 = 180 (cm)입니다."), { similarOf: "6-2-u5-e1-example-2" });

  add(154, 26, "큰 원의 원주 구하기", p("색칠한 부분의 둘레가 46.26 cm일 때 가장 큰 원의 원주는 몇 cm인가? (원주율: 3.14)") + (() => {
    const k = 8, O = [110, 96], rb = 9 * k, cs = [O[0] - 6 * k, O[1]], rs = 3 * k, cm = [O[0] + 3 * k, O[1]], rm = 6 * k;
    let b = `<path d="M${fmt(cm[0] - rm)} ${O[1]}A${rm} ${rm} 0 0 1 ${fmt(cm[0] + rm)} ${O[1]}Z" fill="${FILL}" stroke="none"/>` + `<path d="M${fmt(cs[0] - rs)} ${O[1]}A${rs} ${rs} 0 0 0 ${fmt(cs[0] + rs)} ${O[1]}Z" fill="${FILL}" stroke="none"/>`;
    b += CIR(O, rb, { w: 1.4 }) + CIR(cs, rs, { w: 1.4 }) + CIR(cm, rm, { w: 1.4 }) + LN([O[0] - rb, O[1]], [O[0] + rb, O[1]], { w: 1.3 }) + DOT(cs, 2.4) + DOT(O, 2.4) + DOT(cm, 2.4);
    b += DIM([cs[0] - rs + 1, O[1] - 3], [cs[0] + rs - 1, O[1] - 3], 10, 1) + BT(cs[0] - 18, O[1] - 38, "6 cm", 12) + PATH(`M${fmt(cs[0] - 4)} ${fmt(O[1] - 36)}Q${fmt(cs[0] + 6)} ${fmt(O[1] - 34)} ${fmt(cs[0] + 4)} ${fmt(O[1] - 18)}`, { w: 0.8 });
    return svg(220, 190, "가장 큰 원의 지름 위에 작은 원과 중간 원이 이어져 있고 중간 원의 위쪽 반원과 작은 원의 아래쪽 반원을 색칠한 그림. 작은 원의 지름은 6cm", b, 270);
  })(), "56.52 cm", sol("풀이 기준: 그림에서 가장 큰 원의 지름 위에 작은 원과 중간 원이 이어져 있고, 중간 원의 지름은 작은 원의 지름의 2배입니다. 색칠한 부분은 중간 원의 위쪽 반원과 작은 원의 아래쪽 반원입니다.",
    "작은 원의 지름은 6 cm, 중간 원의 지름은 6×2 = 12 (cm)입니다.",
    "색칠한 부분의 둘레는 (중간 원의 호) + (지름 12 cm) + (작은 원의 호) + (지름 6 cm)입니다.",
    "중간 원의 호는 12×3.14÷2 = 18.84 (cm), 작은 원의 호는 6×3.14÷2 = 9.42 (cm)이므로 둘레는 18.84 + 12 + 9.42 + 6 = 46.26 (cm)로 문제의 조건과 같습니다.",
    "가장 큰 원의 지름은 작은 원의 지름과 중간 원의 지름의 합이므로 6 + 12 = 18 (cm)이고, 원주는 18×3.14 = 56.52 (cm)입니다."));

  add(154, 27, "가려진 호의 길이로 원주 구하기", p("원의 중심에 한 꼭짓점이 놓이도록 정사각형과 정삼각형 모양의 종이를 오른쪽 그림과 같이 각각 한 장씩 덮었다. 종이에 가려진 호의 길이의 합이 15 cm일 때, 원의 둘레의 길이를 구하여라. (단, 원주율은 3으로 계산한다.)") + (() => {
    const O = [110, 90], r = 70;
    const tri = [pt(O, 82, 93), pt(O, 82, 33)], sq = [pt(O, 78, 218), pt(O, 78, 308)];
    const sqv = [O, sq[0], [sq[0][0] + sq[1][0] - O[0], sq[0][1] + sq[1][1] - O[1]], sq[1]];
    let b = CIR(O, r, { w: 1.3 }) + PL([O, tri[0], tri[1]], { close: true, fill: FILL, w: 1.3 }) + PL(sqv, { close: true, fill: FILL, w: 1.3 });
    b += ARC(O, r, 33, 93, { w: 1.3, d: "3 2.4" }) + ARC(O, r, 218, 308, { w: 1.3, d: "3 2.4" }) + DOT(O, 1.6);
    return svg(220, 212, "원의 중심에 한 꼭짓점을 두고 정삼각형 모양의 종이와 정사각형 모양의 종이가 원의 일부를 가리고 있는 그림", b, 260);
  })(), "36 cm", sol("정삼각형의 한 각은 60°이고 정사각형의 한 각은 90°이므로 종이에 가려진 호의 중심각의 합은 60° + 90° = 150°입니다.",
    `150°는 360°의 ${f(150, 360)} = ${f(5, 12)}이므로 가려진 호의 길이의 합은 원주의 ${f(5, 12)}입니다.`,
    `원주의 ${f(5, 12)}가 15 cm이므로 원주의 ${f(1, 12)}은 15÷5 = 3 (cm)입니다.`, "따라서 원의 둘레의 길이는 3×12 = 36 (cm)입니다."));

  add(154, 28, "색칠한 부분의 둘레(꽃잎 모양)", p("오른쪽 도형에서 색칠한 부분의 둘레의 길이를 구하여라. (단, 원주율은 3.14로 한다.)") + (() => {
    const o = [30, 14], s = 90, h = s / 2, TL = o, TR = [o[0] + s, o[1]], BL = [o[0], o[1] + s], BR = [o[0] + s, o[1] + s];
    const cT = [o[0] + h, o[1]], cL = [o[0], o[1] + h], cR = [o[0] + s, o[1] + h], cB = [o[0] + h, o[1] + s];
    let b = "";
    const petal = (id, c1, c2) => `<clipPath id="${id}"><circle cx="${c2[0]}" cy="${c2[1]}" r="${h}"/></clipPath><g clip-path="url(#${id})"><circle cx="${c1[0]}" cy="${c1[1]}" r="${h}" fill="${FILL}" stroke="none"/></g>`;
    b += petal("pr5a28a", cT, cL) + petal("pr5a28b", cT, cR) + petal("pr5a28c", cB, cL) + petal("pr5a28d", cB, cR);
    b += `<rect x="${o[0]}" y="${o[1]}" width="${s}" height="${s}" fill="none" stroke-width="1.3"/>`;
    b += `<path d="M${TL[0]} ${TL[1]}A${h} ${h} 0 0 0 ${TR[0]} ${TR[1]}M${BL[0]} ${BL[1]}A${h} ${h} 0 0 1 ${BR[0]} ${BR[1]}M${TL[0]} ${TL[1]}A${h} ${h} 0 0 1 ${BL[0]} ${BL[1]}M${TR[0]} ${TR[1]}A${h} ${h} 0 0 0 ${BR[0]} ${BR[1]}" fill="none" stroke-width="1.3"/>`;
    [[TL, [1, 0], [0, 1]], [TR, [-1, 0], [0, 1]], [BL, [1, 0], [0, -1]], [BR, [-1, 0], [0, -1]]].forEach(([v, a, c2]) => { b += RT(v, [v[0] + a[0], v[1] + a[1]], [v[0] + c2[0], v[1] + c2[1]], 6); });
    b += DIM([TL[0] - 3, TL[1] + 3], [BL[0] - 3, BL[1] - 3], 10, 1) + BT(TL[0] - 18, o[1] + h, "6 cm", 11) + DIM([BL[0] + 3, BL[1] + 3], [BR[0] - 3, BR[1] + 3], 8, -1) + BT(o[0] + h, BL[1] + 16, "6 cm", 11);
    return svg(150, 140, "한 변이 6cm인 정사각형의 각 변을 지름으로 하는 반원을 안쪽으로 그려 네 개의 꽃잎 모양이 생긴 그림", b, 190);
  })(), "37.68 cm", sol("한 변이 6 cm인 정사각형의 각 변을 지름으로 하는 반원 4개를 그린 것이므로 반원의 지름은 6 cm, 반지름은 3 cm입니다.",
    "색칠한 꽃잎 4개의 둘레는 반지름이 3 cm인 사분원의 호 8개의 길이의 합입니다. 사분원의 호 4개가 원 1개의 원주이므로 8개는 원 2개의 원주입니다.",
    "따라서 색칠한 부분의 둘레는 6×3.14×2 = 37.68 (cm)입니다."));

  add(154, 29, "색칠한 부분의 둘레(부채꼴 띠)", p("오른쪽 도형에서 색칠한 부분의 둘레의 길이는 몇 cm인가? (원주율: 3)") + (() => {
    const k = 5.2, C = [200, 135], Ro = 28 * k, Ri = 20 * k;
    const o1 = pt(C, Ro, 180), o2 = pt(C, Ro, 135), i1 = pt(C, Ri, 180), i2 = pt(C, Ri, 135);
    let b = `<path d="${M(o1)}${arcSeg(C, Ro, 180, 135)}${L(i2)}${arcSeg(C, Ri, 135, 180)}Z" fill="${FILL}" stroke-width="1.4"/>`;
    b += LN(i1, C, { w: 1.4 }) + LN(i2, C, { w: 1.4 }) + ARC(C, 26, 135, 180, { w: 0.9 }) + BT(C[0] - 44, C[1] - 9, "45°", 11);
    b += DIM([o2[0] + 2, o2[1] - 2], [i2[0] + 1, i2[1] - 2], 9, 1) + BT(i2[0] + 18, o2[1] - 12, "8 cm", 12);
    b += DIM([i2[0] + 4, i2[1] + 4], [C[0] - 3, C[1] - 4], 14, 1) + BT((i2[0] + C[0]) / 2 + 26, (i2[1] + C[1]) / 2 - 20, "20 cm", 12);
    return svg(230, 150, "부채꼴에서 중심 쪽의 작은 부채꼴을 잘라 낸 띠 모양을 색칠한 그림. 중심각은 45°, 띠의 폭은 8cm, 작은 부채꼴의 반지름은 20cm", b, 290);
  })(), "52 cm", sol("풀이 기준: 그림에서 20 cm는 안쪽 부채꼴의 반지름이고, 8 cm는 색칠한 띠의 폭입니다. 바깥쪽 부채꼴의 반지름은 20 + 8 = 28 (cm)이고 중심각은 모두 45°입니다.",
    `바깥쪽 호의 길이는 28×2×3×${f(45, 360)} = 21 (cm), 안쪽 호의 길이는 20×2×3×${f(45, 360)} = 15 (cm)입니다.`,
    "곧은 선은 폭인 8 cm가 2개이므로 8×2 = 16 (cm)입니다.", "따라서 색칠한 부분의 둘레는 21 + 15 + 16 = 52 (cm)입니다."));

  add(154, 30, "끈으로 묶은 참치캔", p("원 모양의 참치캔 3개를 그림과 같이 끈으로 묶었을 때 사용한 끈의 길이는 61 cm였다. 참치캔의 반지름은 몇 cm인가? (단, 원주율은 3.1이고 매듭의 길이는 생각하지 않는다.)") + (() => {
    const r = 32, P = [[r + 8, 150], [3 * r + 8, 150], [2 * r + 8, 150 - Math.sqrt(3) * r]];
    let b = P.map(c => CIR(c, r, { fill: FILL2, w: 1.3 })).join("");
    b += LN([P[0][0], 150 + r], [P[1][0], 150 + r], { w: 1.8 });
    // 왼쪽·오른쪽 변: 바깥쪽 법선
    const seg = (a, c2) => { const dx = c2[0] - a[0], dy = c2[1] - a[1], l = Math.hypot(dx, dy); let nx = dy / l, ny = -dx / l; const g = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3]; if ((a[0] - g[0]) * nx + (a[1] - g[1]) * ny < 0) { nx = -nx; ny = -ny; } return LN([a[0] + nx * r, a[1] + ny * r], [c2[0] + nx * r, c2[1] + ny * r], { w: 1.8 }); };
    b += seg(P[0], P[2]) + seg(P[1], P[2]);
    return svg(150, 200, "서로 맞닿은 같은 크기의 원 모양 참치캔 3개를 끈으로 한 바퀴 둘러 묶은 그림", b, 190);
  })(), "5 cm", sol("끈은 곧은 부분 3개와 캔을 따라 굽은 부분 3개로 이루어져 있습니다.",
    "곧은 부분 하나의 길이는 이웃한 두 캔의 중심 사이의 거리와 같으므로 (반지름)×2입니다. 곧은 부분 3개의 길이의 합은 (반지름)×6입니다.",
    "굽은 부분 3개는 각각 중심각이 120°인 호이므로 합치면 원 1개의 원주와 같습니다. 그 길이는 (반지름)×2×3.1 = (반지름)×6.2입니다.",
    "끈의 길이는 (반지름)×6 + (반지름)×6.2 = (반지름)×12.2 = 61 (cm)이므로 반지름은 61÷12.2 = 5 (cm)입니다."));

  add(154, 31, "색칠한 부분의 둘레(정삼각형과 부채꼴)", p("오른쪽 도형은 정삼각형의 세 꼭짓점을 각각 원의 중심으로 하여 정삼각형 안에 반지름이 7 cm인 원의 일부를 그린 것이다. 색칠한 부분의 둘레를 구하여라. (원주율: 3.1)") + (() => {
    const k = 8, s = 14 * k, A = [20, 150], Bp = [20 + s, 150], Cp = [20 + s / 2, 150 - s * Math.sqrt(3) / 2];
    let b = SEC(A, 7 * k, 0, 60, { fill: FILL2 }) + SEC(Bp, 7 * k, 120, 180, { fill: FILL2 }) + SEC(Cp, 7 * k, 240, 300, { fill: FILL2 });
    b += PL([A, Bp, Cp], { close: true, w: 1.4 }) + [A, Bp, Cp].map(q => DOT(q, 2)).join("");
    b += DIM([Cp[0] + 3, Cp[1] + 2], [(Cp[0] + Bp[0]) / 2 + 1, (Cp[1] + Bp[1]) / 2 - 1], 8, -1) + BT(Cp[0] + 50, Cp[1] + 22, "7 cm", 12);
    b += DIM([(Cp[0] + Bp[0]) / 2 + 3, (Cp[1] + Bp[1]) / 2 + 2], [Bp[0] - 1, Bp[1] - 3], 8, -1) + BT(Bp[0] - 10, Cp[1] + 80, "7 cm", 12);
    return svg(170, 170, "한 변이 14cm인 정삼각형의 세 꼭짓점을 중심으로 반지름이 7cm인 부채꼴을 그려 부채꼴 부분을 색칠한 그림", b, 220);
  })(), "63.7 cm", sol("풀이 기준: 정삼각형의 한 변은 반지름 7 cm의 2배인 14 cm이고, 색칠한 부분은 세 꼭짓점의 부채꼴 3개입니다.",
    `정삼각형의 한 각은 60°이므로 부채꼴 1개의 호의 길이는 7×2×3.1×${f(60, 360)} = ${f(43.4, 6)} (cm)이고, 3개이면 43.4÷2 = 21.7 (cm)입니다. (호 3개의 길이의 합은 원주의 ${f(1, 2)}입니다.)`,
    "곧은 부분은 반지름 7 cm가 한 부채꼴에 2개씩이므로 7×2×3 = 42 (cm)입니다.", "따라서 색칠한 부분의 둘레는 21.7 + 42 = 63.7 (cm)입니다."));

  add(154, 32, "끈으로 묶은 원 5개", p("오른쪽 그림은 반지름의 길이가 5 cm인 5개의 원을 끈으로 묶어 놓은 것이다. 묶은 끈의 길이를 구하여라. (단, 매듭의 길이는 생각하지 않으며, 원주율은 3.14로 계산한다.)") + (() => {
    const r = 22, ox = 80, oy = 150, C = { BL: [ox - r, oy], BR: [ox + r, oy], ML: [ox - r, oy - 2 * r], MR: [ox + r, oy - 2 * r], T: [ox, oy - 2 * r - Math.sqrt(3) * r] };
    let b = Object.values(C).map(c => CIR(c, r, { w: 1.3 })).join("");
    const n = [-Math.sqrt(3) / 2, -0.5];
    b += LN([ox - r, oy + r], [ox + r, oy + r], { w: 1.5 }) + LN([ox - 2 * r, oy], [ox - 2 * r, oy - 2 * r], { w: 1.5 }) + LN([ox + 2 * r, oy], [ox + 2 * r, oy - 2 * r], { w: 1.5 }) +
      LN([C.ML[0] + n[0] * r, C.ML[1] + n[1] * r], [C.T[0] + n[0] * r, C.T[1] + n[1] * r], { w: 1.5 }) + LN([2 * ox - (C.ML[0] + n[0] * r), C.ML[1] + n[1] * r], [2 * ox - (C.T[0] + n[0] * r), C.T[1] + n[1] * r], { w: 1.5 });
    return svg(160, 200, "반지름이 같은 원 5개를 위에서부터 1개, 2개, 2개로 쌓아 끈으로 한 바퀴 묶은 그림", b, 200);
  })(), "81.4 cm", sol("끈은 곧은 부분 5개와 굽은 부분으로 이루어져 있습니다.",
    "곧은 부분은 이웃한 두 원의 중심 사이의 거리와 같고, 5개 모두 반지름의 2배인 10 cm입니다(위쪽 두 개는 세 원의 중심을 이으면 한 변이 10 cm인 정삼각형이 되기 때문입니다). 따라서 10×5 = 50 (cm)입니다.",
    "굽은 부분을 모두 합치면 원 1개의 원주와 같으므로 5×2×3.14 = 31.4 (cm)입니다.", "따라서 끈의 길이는 50 + 31.4 = 81.4 (cm)입니다."));

  // =====================================================================
  // 155쪽 (인쇄 161쪽) 33~40
  // =====================================================================
  add(155, 33, "끈으로 묶은 캔 3개", p("밑면의 반지름이 8 cm인 원 모양의 음료수 캔 3개를 그림과 같이 끈으로 한 바퀴 돌려 묶었다. 이때 사용한 끈의 길이는 몇 cm인가? (단, 끈을 묶는 데 사용한 매듭의 길이는 생각하지 않는다. 또, 원주율은 3.1로 계산한다.)") + (() => {
    const r = 32, cy = 46, xs = [40, 40 + 2 * r, 40 + 4 * r];
    let b = xs.map(x => CIR([x, cy], r, { fill: "#eee", w: 1.3 })).join("") + LN([xs[0], cy - r], [xs[2], cy - r], { w: 1.8 }) + LN([xs[0], cy + r], [xs[2], cy + r], { w: 1.8 });
    b += LN([xs[0], cy], [xs[0] + r - 2, cy], { w: 1.3 }) + DOT([xs[0], cy], 2.2) + BT(xs[0] + r / 2 + 2, cy - 9, "8 cm", 11);
    return svg(210, 92, "반지름이 8cm인 캔 3개를 한 줄로 놓고 끈으로 한 바퀴 둘러 묶은 그림", b, 280);
  })(), "113.6 cm", sol("끈은 곧은 부분 2개와 굽은 부분으로 이루어져 있습니다.",
    "곧은 부분은 양 끝 캔의 중심 사이의 거리와 같습니다. 캔 하나의 지름이 8×2 = 16 (cm)이고 캔이 2칸을 이으므로 16×2 = 32 (cm)입니다. 곧은 부분 2개의 길이는 32×2 = 64 (cm)입니다.",
    "굽은 부분을 모두 합치면 캔 1개의 밑면의 둘레와 같으므로 8×2×3.1 = 49.6 (cm)입니다.", "따라서 사용한 끈의 길이는 64 + 49.6 = 113.6 (cm)입니다."), { similarOf: "6-2-u5-e1-mission-4" });

  add(155, 34, "끈으로 묶은 통조림 통 4개", p("밑면의 반지름이 9 cm인 원 모양의 통조림 통 4개를 오른쪽 그림과 같이 끈으로 한 바퀴 돌려 묶었다. 이때 사용한 끈의 길이는 몇 cm인가? (단, 끈을 묶는 데 사용한 매듭의 길이는 생각하지 않으며, 원주율은 3으로 계산한다.)") + (() => {
    const r = 30, a = 14, xs = [a + r, a + 3 * r], ys = [a + r, a + 3 * r];
    let b = "";
    xs.forEach(x => ys.forEach(y => { b += CIR([x, y], r, { fill: "#eee", w: 1.3 }) + DOT([x, y], 2); }));
    b += LN([xs[0], a], [xs[1], a], { w: 1.8 }) + LN([xs[0], ys[1] + r], [xs[1], ys[1] + r], { w: 1.8 }) + LN([a, ys[0]], [a, ys[1]], { w: 1.8 }) + LN([xs[1] + r, ys[0]], [xs[1] + r, ys[1]], { w: 1.8 });
    b += LN([xs[0], ys[0]], [xs[0], a], { w: 1.2 }) + RT([xs[0], ys[0]], [xs[0], ys[0] - 1], [xs[0] + 1, ys[0]], 6) + BT(xs[0] + 18, ys[0] - 15, "9 cm", 11);
    return svg(150, 150, "반지름이 9cm인 통조림 통 4개를 2줄로 놓고 끈으로 한 바퀴 둘러 묶은 그림", b, 190);
  })(), "126 cm", sol("끈은 곧은 부분 4개와 굽은 부분으로 이루어져 있습니다.",
    "곧은 부분은 각각 통 하나의 지름과 같은 9×2 = 18 (cm)이므로 곧은 부분 4개의 길이는 18×4 = 72 (cm)입니다.",
    "굽은 부분을 모두 합치면 통 1개의 밑면의 둘레와 같으므로 9×2×3 = 54 (cm)입니다.", "따라서 사용한 끈의 길이는 72 + 54 = 126 (cm)입니다."), { similarOf: "6-2-u5-e1-mission-4" });

  // 정사각형 둘레에 사분원을 이어 붙인 모양(소용돌이)
  const spiral = (label, sideLabel, mirror) => {
    const a = 36, x0 = 2 * a + 14, y0 = a + 12;
    const TL = [x0, y0], TR = [x0 + a, y0], BL = [x0, y0 + a], BR = [x0 + a, y0 + a];
    let b = `<path fill-rule="evenodd" d="${M(TR)}L${fmt(x0 + 5 * a)} ${y0}A${4 * a} ${4 * a} 0 0 1 ${fmt(x0 + a)} ${fmt(y0 + 4 * a)}A${3 * a} ${3 * a} 0 0 1 ${fmt(x0 - 2 * a)} ${fmt(y0 + a)}A${2 * a} ${2 * a} 0 0 1 ${x0} ${fmt(y0 - a)}A${a} ${a} 0 0 1 ${fmt(x0 + a)} ${y0}ZM${x0} ${y0}h${a}v${a}h${-a}z" fill="${FILL}" stroke-width="1.4"/>`;
    b += LN([x0 - 2 * a, y0 + a], BL, { w: 1 }) + LN(BR, [x0 + a, y0 + 4 * a], { w: 1 }) + LN(TR, BR, { w: 1 }) + LN(TL, [x0, y0 - a], { w: 1 }) + `<path d="M${x0} ${y0}h${a}v${a}h${-a}z" fill="#fff" stroke-width="1.4"/>`;
    b += RT(BL, [x0 - 1, y0 + a], [x0, y0 + a - 1], 5) + RT(BR, [x0 + a - 1, y0 + a], [x0 + a, y0 + a + 1], 5) + RT(TL, [x0, y0 - 1], [x0 + 1, y0], 5);
    const W = 7 * a + 30;
    if (mirror) b = `<g transform="translate(${W} 0) scale(-1 1)">${b}</g>` + BT(W - (x0 + a + 22), y0 + a * 0.5, sideLabel, 11); else b += BT(x0 + a + 22, y0 + a * 0.5, sideLabel, 11);
    return svg(7 * a + 30, 4 * a + y0 + 12, label, b, 300);
  };
  add(155, 35, "소용돌이 모양의 둘레(2 cm)", p("오른쪽 도형은 한 변이 2 cm인 정사각형의 둘레에 원의 " + f(1, 4) + "인 모양을 이어 붙여 만든 것이다. 색칠한 부분의 둘레는 몇 cm인가? (원주율: 3.14)") + spiral("한 변이 2cm인 흰 정사각형의 둘레에 사분원을 반지름 2cm, 4cm, 6cm, 8cm 순서로 이어 붙인 모양", "2 cm"),
    "47.4 cm", sol("풀이 기준: 색칠한 부분의 둘레는 바깥쪽 선과 가운데 흰 정사각형의 네 변을 모두 더한 것입니다. 이어 붙인 사분원의 반지름은 2 cm, 4 cm, 6 cm, 8 cm입니다.",
      `사분원의 호의 길이는 (반지름)×2×3.14÷4이므로 호 4개의 길이의 합은 (2+4+6+8)×2×3.14÷4 = 20×3.14÷2 = 31.4 (cm)입니다.`,
      "바깥쪽의 곧은 선은 가장 큰 사분원의 반지름과 같은 8 cm입니다.", "흰 정사각형의 네 변의 길이의 합은 2×4 = 8 (cm)입니다.", "따라서 색칠한 부분의 둘레는 31.4 + 8 + 8 = 47.4 (cm)입니다."));

  add(155, 36, "소용돌이 모양의 둘레(4 cm)", p("오른쪽 도형은 한 변이 4 cm인 정사각형의 둘레에 원의 " + f(1, 4) + "인 모양을 이어 붙여 만든 것이다. 색칠한 부분의 둘레는 몇 cm인가? (원주율: 3)") + spiral("한 변이 4cm인 흰 정사각형의 둘레에 사분원을 반지름 4cm, 8cm, 12cm, 16cm 순서로 이어 붙인 모양", "4 cm", true),
    "92 cm", sol("풀이 기준: 색칠한 부분의 둘레는 바깥쪽 선과 가운데 흰 정사각형의 네 변을 모두 더한 것입니다. 이어 붙인 사분원의 반지름은 4 cm, 8 cm, 12 cm, 16 cm입니다.",
      "호 4개의 길이의 합은 (4+8+12+16)×2×3÷4 = 40×3÷2 = 60 (cm)입니다.", "바깥쪽의 곧은 선은 가장 큰 사분원의 반지름과 같은 16 cm입니다.", "흰 정사각형의 네 변의 길이의 합은 4×4 = 16 (cm)입니다.", "따라서 색칠한 부분의 둘레는 60 + 16 + 16 = 92 (cm)입니다."));

  link(155, 37, "원을 16조각으로 잘라 붙이기", "6-2-u5-e2-exploration-2");

  add(155, 38, "240°인 부채꼴의 넓이", p("오른쪽 그림과 같은 부채꼴의 넓이를 구하여라. (원주율: 3.14)") + (() => {
    const O = [100, 100], r = 80;
    let b = SEC(O, r, 0, 240, { fill: FILL, w: 1.5 }) + ARC(O, 14, 0, 240, { w: 0.9 }) + BT(O[0] - 4, O[1] - 30, "240°", 11) + DIM([O[0] + 6, O[1] + 4], [O[0] + r - 3, O[1] + 4], 8, -1) + BT(O[0] + r / 2 + 10, O[1] + 24, "9 cm", 11);
    return svg(200, 200, "중심각이 240°이고 반지름이 9cm인 부채꼴", b, 230);
  })(), `169.56 ${sup2}`, sol(`부채꼴의 중심각은 240°이므로 원의 ${f(240, 360)} = ${f(2, 3)}입니다.`, "반지름이 9 cm인 원의 넓이는 9×9×3.14 = 254.34 (cm²)입니다.", `부채꼴의 넓이는 254.34×${f(2, 3)} = 169.56 (cm²)입니다.`), { similarOf: "6-2-u5-t2" });

  add(155, 39, "부채꼴에서 작은 부채꼴을 잘라낸 넓이", p("오른쪽 그림은 큰 부채꼴에서 작은 부채꼴을 잘라내어 만든 것이다. 색칠한 부분의 넓이를 구하여라. (원주율: 3.1)") + (() => {
    const O = [110, 150], R2 = 112, r2 = 56;
    const o1 = pt(O, R2, 30), i1 = pt(O, r2, 30);
    let b = `<path d="${M(pt(O, R2, 30))}${arcSeg(O, R2, 30, 150)}${L(pt(O, r2, 150))}${arcSeg(O, r2, 150, 30)}Z" fill="${FILL}" stroke-width="1.5"/>` + LN(O, pt(O, R2, 30), { w: 1.5 }) + LN(O, pt(O, R2, 150), { w: 1.5 }) + ARC(O, 18, 30, 150, { w: 0.9 }) + BT(O[0], O[1] - 32, "120°", 11);
    b += PATH(`M${fmt(O[0] - 4)} ${fmt(O[1] + 8)}Q${fmt(O[0] - 50)} ${fmt(O[1] + 28)} ${fmt(pt(O, R2, 150)[0] + 4)} ${fmt(pt(O, R2, 150)[1] + 4)}`, { d: "3 2.4", w: 0.9 }) + BT(O[0] - 66, O[1] + 12, "8 cm", 11);
    b += PATH(`M${fmt(O[0] + 5)} ${fmt(O[1] + 8)}Q${fmt(O[0] + 20)} ${fmt(O[1] + 22)} ${fmt(pt(O, r2, 30)[0] + 2)} ${fmt(pt(O, r2, 30)[1] + 3)}`, { d: "3 2.4", w: 0.9 }) + BT(O[0] + 40, O[1] + 22, "4 cm", 11);
    return svg(220, 175, "중심각이 120°이고 반지름이 8cm인 부채꼴에서 반지름이 4cm인 작은 부채꼴을 잘라낸 그림", b, 260);
  })(), `49.6 ${sup2}`, sol(`중심각이 120°이므로 부채꼴의 넓이는 원의 넓이의 ${f(120, 360)} = ${f(1, 3)}입니다.`, `큰 부채꼴의 넓이는 8×8×3.1×${f(1, 3)} = 198.4×${f(1, 3)} (cm²)이고, 작은 부채꼴의 넓이는 4×4×3.1×${f(1, 3)} = 49.6×${f(1, 3)} (cm²)입니다.`,
    `색칠한 부분의 넓이는 (198.4 − 49.6)×${f(1, 3)} = 148.8×${f(1, 3)} = 49.6 (cm²)입니다.`), { similarOf: "6-2-u5-t4" });

  add(155, 40, "넓이로 반지름 구하기(부채꼴)", p("다음 부채꼴의 넓이가 40 cm²일 때, 반지름의 길이를 구하여라. (원주율: 3)") + (() => {
    const O = [100, 70], r = 70;
    let b = SEC(O, r, 240, 540, { fill: FILL, w: 1.5 }) + ARC(O, 16, 180, 240, { w: 0.9 }) + BT(O[0] - 32, O[1] + 18, "60°", 11) + BT(O[0] + 6, O[1] - 26, "40 cm²", 11) + DOT(O, 1.8) + T(O[0] + 18, O[1] + 2, "ㅇ", 11);
    return svg(200, 160, "넓이가 40cm²인 부채꼴. 비어 있는 부분의 각이 60°", b, 230);
  })(), "4 cm", sol("부채꼴의 비어 있는 부분의 각이 60°이므로 이 부채꼴의 중심각은 360° − 60° = 300°입니다.",
    `300°는 360°의 ${f(300, 360)} = ${f(5, 6)}이므로 부채꼴의 넓이는 원의 넓이의 ${f(5, 6)}입니다.`,
    `원의 넓이를 □라 하면 □×${f(5, 6)} = 40이므로 □ = 40÷5×6 = 48 (cm²)입니다.`,
    "(반지름)×(반지름)×3 = 48이므로 (반지름)×(반지름) = 16이고, 4×4 = 16이므로 반지름은 4 cm입니다."), { similarOf: "6-2-u5-t2" });

  // =====================================================================
  // 156쪽 (인쇄 162쪽) 41~48
  // =====================================================================
  add(156, 41, "넓이로 반지름 구하기", p("넓이가 251.1 cm²인 원의 반지름은 몇 cm인가? (단, 원주율은 3.1로 계산한다.)"),
    "9 cm", sol("(원의 넓이) = (반지름)×(반지름)×(원주율)이므로 (반지름)×(반지름) = 251.1÷3.1 = 81입니다.", "9×9 = 81이므로 반지름은 9 cm입니다."), { similarOf: "6-2-u5-t1" });

  add(156, 42, "원주로 넓이 구하기", p("원주가 24.8 cm인 원의 넓이는 몇 cm²인가? (단, 원주율은 3.1로 계산한다.)"),
    `49.6 ${sup2}`, sol("지름은 24.8÷3.1 = 8 (cm)이므로 반지름은 8÷2 = 4 (cm)입니다.", "원의 넓이는 4×4×3.1 = 49.6 (cm²)입니다."), { similarOf: "6-2-u5-t1" });

  add(156, 43, "원과 삼각형의 넓이가 같을 때", p(`다음 그림에서 원과 삼각형의 넓이가 같을 때 삼각형의 높이를 구하여라. (단, 원주율은 ${m(3, 1, 7)}로 계산한다.)`) + (() => {
    const c = [48, 60], r = 40, bx = 150, by = 100;
    let b = CIR(c, r, { fill: FILL, w: 1.4 }) + DOT(c, 1.8) + LN(c, [c[0] + r, c[1]], { w: 1.4 }) + BT(c[0] + 22, c[1] - 7, "6 cm", 10);
    const A = [bx, 12], B = [bx - 36, by], C = [bx + 36, by];
    b += PL([A, B, C], { close: true, fill: FILL, w: 1.4 }) + DASH(A, [bx, by]) + RT([bx, by], [bx, by - 1], [bx + 1, by], 6) + DIM([B[0] + 2, by + 3], [C[0] - 2, by + 3], 7, -1) + BT(bx, by + 14, "15 cm", 10);
    return svg(230, 128, "반지름이 6cm인 원과 밑변이 15cm인 삼각형. 삼각형의 높이는 점선", b, 290);
  })(), `${m(15, 3, 35)} cm`, sol(`원의 넓이는 6×6×${m(3, 1, 7)} = 36×${f(22, 7)} = ${f(792, 7)} (cm²)입니다.`,
    `삼각형의 넓이는 (밑변)×(높이)÷2 = 15×(높이)÷2이고 이것이 ${f(792, 7)} cm²와 같습니다.`,
    `15×(높이) = ${f(792, 7)}×2 = ${f(1584, 7)}이므로 (높이) = ${f(1584, 7)}÷15 = ${f(1584, 105)} = ${f(528, 35)} = ${m(15, 3, 35)} (cm)입니다.`));

  add(156, 44, "도형의 둘레와 넓이(원의 3/4)", p("다음 도형의 둘레와 넓이를 각각 구하여라. (원주율: 3.1)") + (() => {
    const O = [90, 90], r = 70;
    let b = SEC(O, r, 90, 360, { fill: FILL, w: 1.5 }) + RT(O, [O[0], O[1] - 1], [O[0] + 1, O[1]], 8) + BT(O[0] + 28, O[1] + 16, "6 cm", 11) + DOT(O, 1.6);
    return svg(170, 170, "반지름이 6cm인 원의 4분의 3 모양의 도형", b, 200);
  })(), `둘레: 39.9 cm, 넓이: 83.7 ${sup2}`, sol(`이 도형은 직각이 아닌 부분이 ${f(3, 4)}인 원, 즉 반지름이 6 cm인 원의 ${f(3, 4)}입니다.`,
    `둘레는 호의 길이와 반지름 2개를 더한 것입니다. 호의 길이는 6×2×3.1×${f(3, 4)} = 27.9 (cm)이고 반지름 2개는 6×2 = 12 (cm)이므로 둘레는 27.9 + 12 = 39.9 (cm)입니다.`,
    `넓이는 6×6×3.1×${f(3, 4)} = 111.6×${f(3, 4)} = 83.7 (cm²)입니다.`), { similarOf: "6-2-u5-t2" });

  link(156, 45, "원 안의 두 원, 색칠한 부분의 넓이", "6-2-u5-practice-32", "6-2-u5-e4-mission-5");
  link(156, 46, "정육각형의 두 꼭짓점에서 그린 부채꼴", "6-2-u5-practice-31", "6-2-u5-e2-mission-3");

  add(156, 47, "원의 넓이 어림하기", p("다음 그림에서 삼각형 ㄴㅇㄹ의 넓이가 45 cm²이고 삼각형 ㄱㅇㄷ의 넓이가 60 cm²일 때, 원의 넓이는 몇 cm² 초과 몇 cm² 미만인가?") + (() => {
    const O = [130, 118], r = 84, Ro = r / Math.cos(rad(30));
    const outer = [0, 60, 120, 180, 240, 300].map(d => pt(O, Ro, d)), inner = [30, 90, 150, 210, 270, 330].map(d => pt(O, r, d));
    let b = PL(outer, { close: true, fill: "#fff", w: 1.4 }) + CIR(O, r, { fill: FILL, w: 1.2 }) + PL(inner, { close: true, w: 1.4 });
    [30, 60, 90, 120, 210, 240, 270, 300].forEach(d => { b += DASH(O, d % 60 === 0 ? pt(O, Ro, d) : pt(O, r, d), 0.8); });
    b += DOT(O, 2) + T(O[0] + 15, O[1] + 12, "ㅇ", 12) + T(outer[2][0] - 4, 8, "ㄱ", 12) + T(O[0], 8, "ㄴ", 12) + T(outer[1][0] + 4, 8, "ㄷ", 12) + T(pt(O, r, 30)[0] + 28, pt(O, r, 30)[1] - 12, "ㄹ", 12);
    return svg(260, 240, "원 안에 꼭 맞는 육각형과 원 밖에 꼭 맞는 육각형을 겹쳐 그리고 중심 ㅇ에서 꼭짓점들로 점선을 그은 그림", b, 300);
  })(), `270 ${sup2} 초과 360 ${sup2} 미만`, sol("풀이 기준: 원 안의 육각형과 원 밖의 육각형은 모두 정육각형이므로, 중심 ㅇ에서 꼭짓점들을 이으면 합동인 삼각형 6개로 나누어집니다.",
    "원 안의 정육각형은 삼각형 ㄴㅇㄹ과 같은 삼각형 6개로 이루어져 있으므로 넓이는 45×6 = 270 (cm²)입니다.",
    "원 밖의 정육각형은 삼각형 ㄱㅇㄷ과 같은 삼각형 6개로 이루어져 있으므로 넓이는 60×6 = 360 (cm²)입니다.",
    "원은 원 안의 정육각형보다 크고 원 밖의 정육각형보다 작으므로 원의 넓이는 270 cm² 초과 360 cm² 미만입니다."), { similarOf: "6-2-u5-e2-mission-1" });

  add(156, 48, "상자에서 비어 있는 부분의 넓이", p(`오른쪽 그림은 한 밑면의 둘레가 44 cm인 원통을 바닥이 정사각형 모양인 상자에 꼭 맞게 담은 것을 위에서 본 것이다. 그림에서 비어 있는 부분의 넓이는? (원주율: ${f(22, 7)})`) + (() => {
    const s = 120, o = [10, 10];
    return svg(140, 140, "정사각형 모양의 상자에 원통을 꼭 맞게 담은 것을 위에서 본 그림. 원 안은 색칠했고 정사각형 모서리 쪽이 비어 있음", `<rect x="${o[0]}" y="${o[1]}" width="${s}" height="${s}" fill="#fff" stroke-width="1.3"/>` + CIR([o[0] + s / 2, o[1] + s / 2], s / 2, { fill: "#555", w: 1.3 }), 160);
  })(), `42 ${sup2}`, sol(`원통의 밑면의 둘레가 44 cm이므로 지름은 44÷${f(22, 7)} = 44×${f(7, 22)} = 14 (cm)입니다.`,
    "원통이 정사각형 상자에 꼭 맞게 들어 있으므로 정사각형의 한 변은 원의 지름과 같은 14 cm입니다.",
    `정사각형의 넓이는 14×14 = 196 (cm²), 원의 넓이는 7×7×${f(22, 7)} = 154 (cm²)입니다.`, "비어 있는 부분의 넓이는 196 − 154 = 42 (cm²)입니다."), { similarOf: "6-2-u5-e2-mission-4" });

  // =====================================================================
  // 157쪽 (인쇄 163쪽) 49~56
  // =====================================================================
  add(157, 49, "정오각형에 감긴 실이 지나간 넓이", p("오른쪽 그림과 같이 한 변의 길이가 2 cm인 정오각형의 한 변의 연장선 방향으로 길이가 10 cm인 실이 연결되어 있다. 그림과 같이 실을 팽팽하게 당겨 돌렸을 때, 색칠한 부분의 넓이를 구하여라. (단, 원주율은 3.14로 한다.)") + (() => {
    const k = 11, V = [];
    let cur = [175, 66], dir = -37;           // 실이 처음 놓인 방향(수학 각도)
    // 정오각형: V0 에서 실 방향의 반대쪽으로 한 변, 시계 방향으로 돌며 꼭짓점
    V.push(cur);
    for (let i = 1; i <= 4; i++) { const a = dir - 72 * i; const q = V[i - 1]; V.push([q[0] + 2 * k * Math.cos(rad(a)), q[1] - 2 * k * Math.sin(rad(a))]); }
    let b = "";
    const radii = [10, 8, 6, 4, 2];
    radii.forEach((rr, i) => { b += SEC(V[i], rr * k, dir - 72 * (i + 1), dir - 72 * i, { fill: FILL, w: 1.3 }); });
    b += PL(V, { close: true, fill: "#fff", w: 1.4 });
    const t1 = pt(V[0], 10 * k, dir);
    b += LN(V[0], t1, { w: 1.3 });
    b += BT((V[0][0] + t1[0]) / 2 + 22, (V[0][1] + t1[1]) / 2 - 4, "10 cm", 11);
    const mid4 = [(V[4][0] + V[0][0]) / 2, (V[4][1] + V[0][1]) / 2];
    b += BT(V[0][0] + 28, V[0][1] - 18, "2 cm", 11) + DIM([V[4][0] - 1, V[4][1] - 3], [V[0][0] + 1, V[0][1] - 3], 4, 1);
    return svg(310, 235, "한 변이 2cm인 정오각형의 한 꼭짓점에 길이 10cm인 실을 묶어 팽팽하게 당겨 오각형 둘레를 따라 돌릴 때 실이 지나간 부채꼴 5개를 색칠한 그림", b, 380);
  })(), `138.16 ${sup2}`, sol("실을 팽팽하게 당겨 돌리면 꼭짓점마다 중심이 옮겨지면서 실이 감기므로 실이 지나간 부분은 중심이 서로 다른 부채꼴 5개입니다.",
    `정오각형의 한 바깥쪽 각은 360°÷5 = 72°이므로 부채꼴의 중심각은 모두 72°이고, 한 꼭짓점을 지날 때마다 실이 2 cm씩 감겨 반지름은 10 cm, 8 cm, 6 cm, 4 cm, 2 cm입니다.`,
    `72°는 360°의 ${f(72, 360)} = ${f(1, 5)}이므로 부채꼴 5개의 넓이의 합은 (10×10 + 8×8 + 6×6 + 4×4 + 2×2)×3.14×${f(1, 5)}입니다.`,
    `100 + 64 + 36 + 16 + 4 = 220이므로 220×3.14×${f(1, 5)} = 690.8÷5 = 138.16 (cm²)입니다.`), { similarOf: "6-2-u5-e5-example-4" });

  add(157, 50, "피자 한 조각의 둘레", p("영민이는 원 모양의 피자를 똑같이 6조각으로 나눈 다음 그중 한 조각을 먹었더니 남은 피자의 넓이가 640 cm²였다. 피자 한 조각의 둘레는 몇 cm인가? (원주율: 3)") + (() => {
    const O = [100, 100], r = 80;
    let b = CIR(O, r, { fill: "#8f8f8f", w: 1.4 }) + CIR(O, r - 11, { fill: "#f0f0f0", w: 0.9 });
    for (let i = 0; i < 6; i++) { if (i !== 4) b += LN(O, pt(O, r, i * 60 + 30), { w: 1.1 }); }
    // 떼어낸 한 조각(아래쪽 왼쪽)
    const mid = 240, dx = Math.cos(rad(mid)) * 8, dy = -Math.sin(rad(mid)) * 8;
    b += `<path d="M${fmt(O[0])} ${fmt(O[1])}L${fmt(pt(O, r + 2, 210)[0])} ${fmt(pt(O, r + 2, 210)[1])}A${r + 2} ${r + 2} 0 0 0 ${fmt(pt(O, r + 2, 270)[0])} ${fmt(pt(O, r + 2, 270)[1])}Z" fill="#fff" stroke="none"/>`;
    b += `<g transform="translate(${fmt(dx)} ${fmt(dy)})">` + SEC(O, r, 210, 270, { fill: "#f0f0f0", w: 1.4 }) + `<path d="M${fmt(pt(O, r - 11, 210)[0])} ${fmt(pt(O, r - 11, 210)[1])}${arcSeg(O, r - 11, 210, 270)}" stroke-width="0.9"/>` + `<path d="${M(pt(O, r, 210))}${arcSeg(O, r, 210, 270)}${L(pt(O, r - 11, 270))}${arcSeg(O, r - 11, 270, 210)}Z" fill="#8f8f8f" stroke-width="1.2"/></g>`;
    return svg(200, 200, "원 모양의 피자를 똑같이 6조각으로 나눈 그림. 한 조각이 떨어져 있음", b, 230);
  })(), "48 cm", sol("남은 피자는 6조각 중 5조각이므로 5조각의 넓이가 640 cm²입니다. 한 조각의 넓이는 640÷5 = 128 (cm²)이고, 피자 전체의 넓이는 128×6 = 768 (cm²)입니다.",
    "(반지름)×(반지름)×3 = 768이므로 (반지름)×(반지름) = 256이고, 16×16 = 256이므로 반지름은 16 cm입니다.",
    `한 조각의 둘레는 호의 길이와 반지름 2개를 더한 것입니다. 호의 길이는 16×2×3×${f(1, 6)} = 16 (cm)이고 반지름 2개는 16×2 = 32 (cm)이므로 둘레는 16 + 32 = 48 (cm)입니다.`), { similarOf: "6-2-u5-t2" });

  add(157, 51, "반원에서 색칠한 부분의 넓이", p("오른쪽 그림에서 색칠한 부분의 넓이를 구하여라. (원주율: 3.14)") + (() => {
    const O = [110, 110], r = 90;
    let b = `<path d="${M(pt(O, r, 180))}${arcSeg(O, r, 180, 83)}${L(O)}Z" fill="${FILL}" stroke-width="1.4"/>` + `<path d="${M(pt(O, r, 23))}${arcSeg(O, r, 23, 0)}${L(O)}Z" fill="${FILL}" stroke-width="1.4"/>` + `<path d="${M(pt(O, r, 180))}${arcSeg(O, r, 180, 0)}Z" fill="none" stroke-width="1.5"/>` + LN(O, pt(O, r, 83), { w: 1.4 }) + LN(O, pt(O, r, 23), { w: 1.4 }) + DOT(O, 2.6);
    b += ARC(O, 22, 23, 83, { w: 0.9 }) + BT(O[0] + 36, O[1] - 20, "60°", 12) + T(O[0] - 12, O[1] - 6, "O", 12) + DIM([O[0] - r + 3, O[1] + 3], [O[0] + r - 3, O[1] + 3], 10, -1) + BT(O[0], O[1] + 18, "12 cm", 12);
    return svg(230, 150, "지름이 12cm인 반원. 중심 O에서 반지름 두 개를 그어 60°인 부분은 색칠하지 않았고 나머지 두 부분을 색칠한 그림", b, 280);
  })(), `37.68 ${sup2}`, sol("색칠하지 않은 부분의 각이 60°이므로 색칠한 두 부채꼴의 중심각의 합은 반원의 중심각 180° − 60° = 120°입니다.",
    "지름이 12 cm이므로 반지름은 6 cm이고, 반지름이 6 cm인 원의 넓이는 6×6×3.14 = 113.04 (cm²)입니다.", `색칠한 부분의 넓이는 원의 넓이의 ${f(120, 360)} = ${f(1, 3)}이므로 113.04×${f(1, 3)} = 37.68 (cm²)입니다.`), { similarOf: "6-2-u5-t2" });

  add(157, 52, "빈대떡의 지름", p(`녹두는 콩과 식물로 보통 노란색이나 녹색을 띠고 소화에 좋다. 원 모양의 녹두 빈대떡을 만들어 전체의 ${f(3, 8)}을 먹었더니 남은 빈대떡의 넓이가 279 cm²이다. 빈대떡의 지름은 몇 cm인가? (원주율: 3.1)`),
    "24 cm", sol(`전체의 ${f(3, 8)}을 먹었으므로 남은 부분은 전체의 1 − ${f(3, 8)} = ${f(5, 8)}입니다.`, `전체의 ${f(1, 8)}은 279÷5 = 55.8 (cm²)이므로 빈대떡 전체의 넓이는 55.8×8 = 446.4 (cm²)입니다.`,
      "(반지름)×(반지름)×3.1 = 446.4이므로 (반지름)×(반지름) = 446.4÷3.1 = 144이고, 12×12 = 144이므로 반지름은 12 cm입니다.", "지름은 12×2 = 24 (cm)입니다."), { similarOf: "6-2-u5-t1" });

  add(157, 53, "넓이로 반지름 구하기(2문제)", p("원의 넓이가 다음과 같을 때, 원의 반지름의 길이를 구하여라. (단, 원주율은 3.14로 계산한다.)") + (() => {
    const one = (ox, area, c) => {
      let b = `<rect x="${ox}" y="6" width="104" height="32" fill="#fff" stroke-width="1.2" rx="2"/>` + T(ox + 52, 23, `넓이 : ${area} cm²`, 12) + CIR(c, 36, { fill: FILL, w: 1.3 }) + DOT(c, 1.8) + LN(c, [c[0] + 36, c[1] + 3], { w: 1.2 });
      b += `<rect x="${c[0] - 28}" y="${c[1] - 28}" width="12" height="12" fill="#fff" stroke-width="1"/>` + T(c[0] + 8, c[1] - 6, "cm", 9);
      return b;
    };
    const b = T(10, 4, "(1)", 11, "start") + T(138, 4, "(2)", 11, "start") + one(6, "113.04", [58, 84]) + one(136, "200.96", [188, 84]);
    return svg(250, 130, "넓이가 113.04cm²인 원과 넓이가 200.96cm²인 원. 각각 반지름을 □cm로 표시", b, 330);
  })(), "(1) 6 cm (2) 8 cm", sol("(원의 넓이) = (반지름)×(반지름)×3.14입니다.", "(1) (반지름)×(반지름) = 113.04÷3.14 = 36이고, 6×6 = 36이므로 반지름은 6 cm입니다.", "(2) (반지름)×(반지름) = 200.96÷3.14 = 64이고, 8×8 = 64이므로 반지름은 8 cm입니다."), { similarOf: "6-2-u5-t1" });

  add(157, 54, "구멍이 뚫린 도구로 그리는 가장 작은 원", p("일정한 간격으로 구멍이 뚫려 있는 오른쪽 도구의 구멍을 이용해 그릴 수 있는 가장 큰 원의 넓이는 198.4 cm²이다. 이 도구를 이용해 그릴 수 있는 가장 작은 원의 원주는 몇 cm인지 구하여라. (원주율: 3.1)") + (() => {
    let b = `<rect x="8" y="12" width="224" height="38" fill="${FILL}" stroke-width="1.6"/>`;
    for (let i = 0; i < 5; i++) b += DOT([24 + i * 48, 33], 3);
    return svg(240, 62, "일정한 간격으로 구멍 5개가 뚫려 있는 직사각형 모양의 도구", b, 300);
  })(), "12.4 cm", sol("구멍 사이의 간격이 일정하므로 구멍 하나를 중심(컴퍼스의 침)으로, 다른 구멍 하나를 연필이 들어가는 곳으로 하여 원을 그립니다. 반지름은 두 구멍 사이의 거리입니다.",
    "가장 큰 원은 양 끝의 구멍을 이용한 원이고, 이웃한 구멍 사이의 간격 4칸이 반지름입니다.",
    "가장 큰 원의 넓이가 198.4 cm²이므로 (반지름)×(반지름) = 198.4÷3.1 = 64이고, 8×8 = 64이므로 반지름은 8 cm입니다. 따라서 구멍 사이의 간격은 8÷4 = 2 (cm)입니다.",
    "가장 작은 원은 이웃한 구멍을 이용한 반지름 2 cm인 원이므로 원주는 2×2×3.1 = 12.4 (cm)입니다."));

  add(157, 55, "원반을 굴린 거리", p("넓이가 675 cm²인 원반을 같은 방향으로 17바퀴 굴리면 굴러간 거리는 몇 cm인가? (원주율: 3)"),
    "1530 cm", sol("(반지름)×(반지름)×3 = 675이므로 (반지름)×(반지름) = 225이고, 15×15 = 225이므로 반지름은 15 cm입니다.", "원반의 원주는 15×2×3 = 90 (cm)이므로 한 바퀴 굴러간 거리는 90 cm입니다.", "17바퀴 굴러간 거리는 90×17 = 1530 (cm)입니다."), { similarOf: "6-2-u5-t6" });

  add(157, 56, "철사로 만든 원과 직사각형의 넓이의 차", p("다음 철사로 만들 수 있는 가장 넓은 원의 넓이는 가장 넓은 직사각형의 넓이보다 몇 cm² 더 넓은가? (원주율: 3)") + (() => {
    const b = LN([10, 14], [230, 14], { w: 3 }) + DIM([12, 20], [228, 20], 9, 1) + BT(120, 34, "48 cm", 13);
    return svg(240, 48, "길이가 48cm인 철사", b, 300);
  })(), `48 ${sup2}`, sol("철사의 길이가 48 cm이므로 원을 만들면 원주가 48 cm입니다. 지름은 48÷3 = 16 (cm), 반지름은 16÷2 = 8 (cm)이고, 넓이는 8×8×3 = 192 (cm²)입니다.",
    "둘레가 일정할 때 가장 넓은 직사각형은 가로와 세로가 같은 정사각형입니다. 한 변은 48÷4 = 12 (cm)이고 넓이는 12×12 = 144 (cm²)입니다.", "두 넓이의 차는 192 − 144 = 48 (cm²)입니다."));

  // =====================================================================
  // 158쪽 (인쇄 164쪽) 57~64
  // =====================================================================
  add(158, 57, "원 위의 8등분 점과 색칠한 부분", p("오른쪽 도형은 반지름이 20 cm인 원의 둘레를 8등분하여 점을 찍은 것이다. 색칠한 부분의 넓이를 구하여라. (단, 원주율은 3.1로 계산한다.)") + (() => {
    const O = [110, 100], r = 84;
    let b = `<path d="${M(pt(O, r, 180))}${arcSeg(O, r, 180, 90)}${L(pt(O, r, 0))}Z" fill="${FILL}" stroke="none"/>` + CIR(O, r, { w: 1.4 }) + LN(pt(O, r, 180), pt(O, r, 0), { w: 1.4 }) + LN(pt(O, r, 90), pt(O, r, 0), { w: 1.4 });
    for (let d = 0; d < 360; d += 45) b += DOT(pt(O, r, d), 2.6);
    b += DOT(O, 2.6);
    return svg(220, 200, "원의 둘레를 8등분하는 점 8개와 중심에 점을 찍고, 지름과 위쪽 점에서 지름의 오른쪽 끝을 잇는 선분을 그어 위쪽 반원의 왼쪽 부분을 색칠한 그림", b, 250);
  })(), `510 ${sup2}`, sol("풀이 기준: 색칠한 부분은 반원에서 지름의 오른쪽 끝점과 위쪽 점을 이은 선분의 오른쪽에 있는 활 모양을 뺀 부분입니다. 원의 둘레를 8등분했으므로 위쪽 점과 오른쪽 끝점 사이의 중심각은 360°÷8×2 = 90°입니다.",
    "반원의 넓이는 20×20×3.1÷2 = 620 (cm²)입니다.",
    `활 모양의 넓이는 (중심각 90°인 부채꼴의 넓이) − (직각삼각형의 넓이)이므로 20×20×3.1×${f(1, 4)} − 20×20÷2 = 310 − 200 = 110 (cm²)입니다.`,
    "색칠한 부분의 넓이는 620 − 110 = 510 (cm²)입니다."), { similarOf: "6-2s-u5-t30" });

  add(158, 58, "대각선이 반지름인 원의 넓이", p("원의 중심을 한 꼭짓점으로 하여 그려진 직사각형 ㄱㄴㄷㄹ의 대각선의 길이가 9 cm일 때, 원의 넓이를 구하여라. (단, 원주율은 3으로 계산한다.)") + (() => {
    const O = [100, 90], r = 82, rw = 40, rh = 60;
    const A = O, B = [O[0], O[1] + rh], Cc = [O[0] + rw, O[1] + rh], D = [O[0] + rw, O[1]];
    const far = pt(O, r, 0);
    let b = CIR(O, r, { w: 1.4 }) + PL([A, B, Cc, D], { close: true, fill: FILL, w: 1.3 }) + LN(A, Cc, { w: 1.3 }) + DASH(D, far) + T(A[0] - 10, A[1] - 6, "ㄱ", 11) + T(D[0] + 8, D[1] + 9, "ㄹ", 11) + T(B[0] - 9, B[1] + 8, "ㄴ", 11) + T(Cc[0] + 6, Cc[1] + 12, "ㄷ", 11);
    b += BT((D[0] + far[0]) / 2 + 1, D[1] - 8, "4 cm", 11) + BT(Cc[0] + 52, Cc[1] - 12, "9 cm", 11) + PATH(`M${fmt(Cc[0] + 30)} ${fmt(Cc[1] - 16)}Q${fmt(Cc[0] + 12)} ${fmt(Cc[1] - 12)} ${fmt(Cc[0] - 6)} ${fmt(Cc[1] - 22)}`, { w: 0.8 }) + DOT(O, 2);
    return svg(222, 190, "원의 중심을 한 꼭짓점 ㄱ으로 하는 직사각형 ㄱㄴㄷㄹ. 꼭짓점 ㄷ은 원 위에 있고 대각선 ㄱㄷ의 길이는 9cm", b, 240);
  })(), `243 ${sup2}`, sol("풀이 기준: 직사각형의 한 꼭짓점 ㄱ이 원의 중심이고, 그림에서 꼭짓점 ㄷ은 원 위에 있습니다.",
    "중심 ㄱ에서 원 위의 점 ㄷ까지의 거리는 반지름이므로 대각선 ㄱㄷ의 길이 9 cm가 원의 반지름입니다.",
    "원의 넓이는 9×9×3 = 243 (cm²)입니다."));

  add(158, 59, "반원과 원 사이의 직사각형의 넓이", p("오른쪽 그림에서 반원 ㉠의 넓이는 25.12 cm²이고, 원 ㉡의 넓이는 28.26 cm²이다. 색칠한 직사각형의 넓이를 구하여라. (단, 원주율은 3.14로 계산한다.)") + (() => {
    const k = 22, x0 = 8, y0 = 8, H = 8 * k;
    let b = `<rect x="${x0}" y="${y0}" width="${10 * k}" height="${H}" fill="#fff" stroke-width="1.4"/>` + `<rect x="${x0 + 4 * k}" y="${y0 + 6 * k}" width="${6 * k}" height="${2 * k}" fill="${FILL}" stroke-width="1.3"/>` +
      `<path d="M${x0} ${y0}A${4 * k} ${4 * k} 0 0 1 ${x0} ${y0 + H}" fill="none" stroke-width="1.3"/>` + LN([x0 + 4 * k, y0], [x0 + 4 * k, y0 + H], { w: 1.3 }) + CIR([x0 + 7 * k, y0 + 3 * k], 3 * k, { w: 1.3 }) + CL([x0 + 2 * k, y0 + 4 * k], "㉠", 10) + CL([x0 + 7 * k, y0 + 3 * k], "㉡", 10);
    return svg(10 * k + 16, H + 16, "세로가 8인 직사각형 안에 왼쪽에 반원 ㉠, 오른쪽 위에 정사각형에 꼭 맞는 원 ㉡이 있고 원 아래의 직사각형을 색칠한 그림", b, 300);
  })(), `12 ${sup2}`, sol("반원 ㉠의 넓이가 25.12 cm²이므로 같은 크기의 원의 넓이는 25.12×2 = 50.24 (cm²)이고, (반지름)×(반지름) = 50.24÷3.14 = 16이므로 반지름은 4 cm, 지름은 8 cm입니다. 이 지름은 전체 도형의 세로와 같습니다.",
    "원 ㉡의 넓이가 28.26 cm²이므로 (반지름)×(반지름) = 28.26÷3.14 = 9이고, 반지름은 3 cm, 지름은 6 cm입니다. 원 ㉡은 정사각형에 꼭 맞으므로 정사각형의 한 변은 6 cm입니다.",
    "색칠한 직사각형의 가로는 정사각형의 한 변과 같은 6 cm이고, 세로는 8 − 6 = 2 (cm)입니다.", "색칠한 직사각형의 넓이는 6×2 = 12 (cm²)입니다."));

  add(158, 60, "트랙 모양의 색칠한 부분의 넓이", p("다음 그림과 같은 트랙 모양에서 색칠한 부분의 넓이를 구하여라. (단, 원주율은 3.14로 계산한다.)") + (() => {
    const k = 7, xl = 80, cy = 90, Ro = 9 * k, Ri = 5 * k, xr = xl + 20 * k;
    let b = `<path d="M${xl} ${cy - Ro}L${xr} ${cy - Ro}A${Ro} ${Ro} 0 0 1 ${xr} ${cy + Ro}L${xl} ${cy + Ro}A${Ro} ${Ro} 0 0 1 ${xl} ${cy - Ro}Z" fill="${FILL}" stroke-width="1.5"/>` +
      `<path d="M${xl} ${cy - Ri}L${xr} ${cy - Ri}A${Ri} ${Ri} 0 0 1 ${xr} ${cy + Ri}L${xl} ${cy + Ri}A${Ri} ${Ri} 0 0 1 ${xl} ${cy - Ri}Z" fill="#fff" stroke-width="1.5"/>`;
    b += DASH([xl, cy - Ro], [xl, cy + Ro]) + DASH([xr, cy - Ro], [xr, cy + Ro]);
    b += BT(xl + 14, cy - 7 * k, "4 m", 11) + BT(xl + 14, cy, "10 m", 11) + BT(xl + 14, cy + 7 * k, "4 m", 11);
    b += DIM([xl + 2, cy + Ro + 3], [xr - 2, cy + Ro + 3], 8, -1) + BT((xl + xr) / 2, cy + Ro + 18, "20 m", 11);
    return svg(xr + Ro + 16, 2 * Ro + 50, "가운데 안쪽 트랙(폭 10m, 곧은 길이 20m)을 폭 4m의 띠가 둘러싸고 있는 트랙 모양. 띠 부분을 색칠한 그림", b, 400);
  })(), `335.84 m²`, sol("풀이 기준: 곧은 부분의 길이는 20 m이고, 양 끝은 반원 모양입니다. 색칠한 부분의 넓이는 바깥 트랙의 넓이에서 안쪽 트랙의 넓이를 뺀 것입니다.",
    "안쪽 트랙은 가로 20 m, 세로 10 m인 직사각형과 지름이 10 m인 원(반원 2개)을 합친 모양이므로 넓이는 20×10 + 5×5×3.14 = 200 + 78.5 = 278.5 (m²)입니다.",
    "바깥 트랙의 폭은 10 + 4 + 4 = 18 (m)이므로 가로 20 m, 세로 18 m인 직사각형과 지름이 18 m인 원(반원 2개)을 합친 모양입니다. 넓이는 20×18 + 9×9×3.14 = 360 + 254.34 = 614.34 (m²)입니다.",
    "색칠한 부분의 넓이는 614.34 − 278.5 = 335.84 (m²)입니다."), { similarOf: "6-2s-u5-t26" });

  link(158, 61, "정육각형에 붙은 서로 다른 부채꼴 3개", "6-2-u5-e2-mission-5");

  add(158, 62, "상자에 담은 원통 사이의 빈 곳", p("오른쪽 그림은 밑면의 둘레가 48 cm인 원통을 상자에 꼭 맞게 담은 다음 위에서 본 모양을 태호가 그린 것이다. 색칠하지 않은 부분의 넓이의 합은 몇 cm²인가? (원주율: 3)") + (() => {
    const d = 56, x0 = 8, y0 = 8;
    let b = `<rect x="${x0}" y="${y0}" width="${3 * d}" height="${2 * d}" fill="#fff" stroke-width="1.4"/>`;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) b += CIR([x0 + d / 2 + i * d, y0 + d / 2 + j * d], d / 2, { fill: "#555", w: 1.2 });
    return svg(3 * d + 16, 2 * d + 16, "직사각형 상자 안에 같은 크기의 원 6개가 가로 3개, 세로 2개로 꼭 맞게 들어 있는 그림. 원은 색칠함", b, 230);
  })(), `384 ${sup2}`, sol("원통의 밑면의 둘레가 48 cm이므로 지름은 48÷3 = 16 (cm)입니다.",
    "상자에는 원통이 가로로 3개, 세로로 2개 들어 있으므로 상자의 가로는 16×3 = 48 (cm), 세로는 16×2 = 32 (cm)이고 넓이는 48×32 = 1536 (cm²)입니다.",
    "원통 한 개의 밑면의 넓이는 8×8×3 = 192 (cm²)이므로 6개의 넓이는 192×6 = 1152 (cm²)입니다.", "색칠하지 않은 부분의 넓이의 합은 1536 − 1152 = 384 (cm²)입니다."));

  add(158, 63, "정육각형 바깥쪽 부채꼴의 넓이의 합", p("정육각형의 꼭짓점을 원의 중심으로 하는 반지름이 20 cm인 원을 6개 그렸다. 정육각형 바깥에 있는 부채꼴들의 넓이의 합은 몇 cm²인가? (원주율: 3)") + (() => {
    const O = [110, 100], R6 = 82, rc = 22;
    const vs = [0, 60, 120, 180, 240, 300].map(d => pt(O, R6, d));
    let b = PL(vs, { close: true, w: 1.4 }) + vs.map(v => CIR(v, rc, { w: 1.3 })).join("");
    return svg(220, 200, "정육각형의 여섯 꼭짓점을 각각 중심으로 하는 작은 원 6개를 그린 그림", b, 250);
  })(), `4800 ${sup2}`, sol("정육각형의 한 각의 크기는 120°이므로 각 꼭짓점의 원에서 정육각형 바깥에 있는 부채꼴의 중심각은 360° − 120° = 240°입니다.",
    `반지름이 20 cm인 원의 넓이는 20×20×3 = 1200 (cm²)이므로 부채꼴 1개의 넓이는 1200×${f(240, 360)} = 1200×${f(2, 3)} = 800 (cm²)입니다.`, "부채꼴이 6개이므로 넓이의 합은 800×6 = 4800 (cm²)입니다."), { similarOf: "6-2-u5-e4-example-2" });

  add(158, 64, "이등변삼각형 2개와 사분원을 붙인 도형", p("오른쪽 도형은 한 각이 직각인 이등변삼각형 2개와 원의 " + f(1, 4) + "을 붙여 만든 것이다. 이 도형의 넓이는 몇 cm²인가? (원주율: 3)") + (() => {
    const k = 4.6, A = [10, 100], M0 = [10 + 30 * k, 100], B2 = [10 + 60 * k, 100], P = [10 + 15 * k, 100 - 15 * k], Q = [10 + 45 * k, 100 - 15 * k];
    const rr = 15 * Math.SQRT2 * k;
    let b = `<path d="${M(A)}${L(P)}${arcSeg(M0, rr, 135, 45)}${L(B2)}Z" fill="${FILL}" stroke-width="1.4"/>` + LN(P, M0, { w: 1.4 }) + LN(M0, Q, { w: 1.4 }) + RT(P, M0, A, 7) + RT(Q, M0, B2, 7);
    b += DIM([A[0] + 4, A[1] + 3], [B2[0] - 4, B2[1] + 3], 9, -1) + BT(M0[0], A[1] + 18, "60 cm", 12);
    return svg(300, 130, "밑변 60cm 위에 직각이등변삼각형 2개와 사분원을 붙인 도형", b, 340);
  })(), `787.5 ${sup2}`, sol("풀이 기준: 두 이등변삼각형의 빗변은 아래쪽 선분 위에 놓여 있고, 두 삼각형이 만나는 점이 사분원의 중심입니다. 사분원의 반지름은 이등변삼각형의 같은 변의 길이입니다.",
    "이등변삼각형 2개의 빗변의 합이 60 cm이므로 한 빗변은 30 cm입니다. 이등변삼각형 하나의 높이는 빗변의 반인 15 cm이므로 넓이는 30×15÷2 = 225 (cm²)이고, 2개의 넓이는 450 cm²입니다.",
    "직각이등변삼각형의 같은 변의 길이를 □ cm라 하면 □×□÷2 = 225이므로 □×□ = 450입니다. 사분원의 넓이는 □×□×3÷4 = 450×3÷4 = 337.5 (cm²)입니다.",
    "도형의 넓이는 450 + 337.5 = 787.5 (cm²)입니다."));

  // =====================================================================
  // 159쪽 (인쇄 165쪽) 65~72
  // =====================================================================
  add(159, 65, "오각형 꼭짓점의 원에서 바깥쪽 부분", p("다음 그림과 같이 오각형의 각 꼭짓점을 원의 중심으로 하여 반지름이 10 cm인 원을 그렸다. 색칠한 부분의 넓이의 합은 몇 cm²인가? (원주율: 3.14)") + (() => {
    const V = [[60, 26], [138, 36], [190, 104], [140, 176], [20, 148]], rc = 20;
    let b = V.map(v => CIR(v, rc, { fill: "#777", w: 0.8, c: "#777" })).join("") + PL(V, { close: true, fill: "#fff", w: 1.4 }) + V.map(v => CIR(v, rc, { w: 1.1 })).join("");
    return svg(230, 200, "오각형의 다섯 꼭짓점을 중심으로 하는 같은 크기의 원 5개를 그리고 오각형 바깥쪽에 있는 부분을 색칠한 그림", b, 260);
  })(), `1099 ${sup2}`, sol("오각형의 다섯 각의 크기의 합은 540°입니다. 오각형 안쪽에 있는 부채꼴들의 중심각의 합은 540°입니다.",
    "원 5개의 중심각의 합은 360°×5 = 1800°이므로 색칠한 부분(오각형 바깥쪽)의 중심각의 합은 1800° − 540° = 1260°입니다.",
    `1260°는 360°의 ${f(1260, 360)} = 3.5배이므로 색칠한 부분의 넓이의 합은 반지름이 10 cm인 원 3.5개의 넓이와 같습니다.`,
    "원 1개의 넓이는 10×10×3.14 = 314 (cm²)이므로 색칠한 부분의 넓이의 합은 314×3.5 = 1099 (cm²)입니다."), { similarOf: "6-2-u5-e4-example-2" });

  add(159, 66, "직각삼각형의 세 변을 지름으로 하는 반원", p("가는 세 변이 각각 6 cm, 8 cm, 10 cm인 직각삼각형이고 나는 이 직각삼각형의 각 변을 지름으로 하는 반원을 그린 것이다. ○ 안에 <, =, > 중 알맞은 기호를 써 넣어라. (원주율: 3)") + (() => {
    // 가: 직각삼각형
    const A = [20, 88], B = [110, 88], C = [110, 24];
    let b = T(12, 8, "가", 12) + PL([A, B, C], { close: true, w: 1.3 }) + RT(B, A, C, 6) +
      DIM([A[0] + 2, A[1] - 3], [C[0] - 2, C[1] + 1], 14, -1) + BT(58, 36, "10 cm", 10) + DIM([B[0] + 3, B[1] - 2], [C[0] + 3, C[1] + 2], 8, -1) + BT(138, 58, "6 cm", 10) + DIM([A[0] + 3, A[1] + 3], [B[0] - 3, B[1] + 3], 8, -1) + BT(65, 112, "8 cm", 10);
    // 나: 세 변을 지름으로 하는 반원
    const a = [190, 88], c = [190 + 90, 88], d = [190 + 90, 24];
    const mid = (p1, p2) => [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2];
    const m1 = mid(a, d), m2 = mid(a, c), m3 = mid(c, d);
    const r1 = 5 * 9, r2 = 4 * 9, r3 = 3 * 9;
    const ang = Math.atan2(-(d[1] - a[1]), d[0] - a[0]) * 180 / Math.PI; // 빗변의 수학 각도
    b += T(184, 8, "나", 12);
    b += SEC(m1, r1, ang, ang + 180, { fill: FILL, w: 1.2 }) + SEC(m2, r2, 180, 360, { fill: FILL, w: 1.2 }) + SEC(m3, r3, 270, 450, { fill: FILL, w: 1.2 });
    b += PL([a, c, d], { close: true, w: 1.3 }) + DOT(m1, 1.8) + DOT(m2, 1.8) + DOT(m3, 1.8) + CL([m1[0] - 12, m1[1] - 24], "㉠", 9) + CL([m2[0] - 4, m2[1] + 22], "㉡", 9) + CL([m3[0] + 22, m3[1] - 4], "㉢", 9);
    b += `<rect x="40" y="152" width="300" height="34" rx="5" fill="#fff" stroke-width="1.2"/>` + T(105, 169, "(㉠의 넓이)", 11) + CIR([190, 169], 9, { w: 1 }) + T(272, 169, "(㉡의 넓이)＋(㉢의 넓이)", 11);
    return svg(380, 195, "가: 세 변이 6cm, 8cm, 10cm인 직각삼각형. 나: 이 삼각형의 세 변을 지름으로 하는 반원 ㉠(빗변), ㉡(8cm인 변), ㉢(6cm인 변). 아래 상자에는 (㉠의 넓이) ○ (㉡의 넓이)+(㉢의 넓이)", b, 440);
  })(), "=", sol("세 반원의 넓이를 각각 구합니다. 반원의 지름은 삼각형의 각 변입니다.",
    "㉠은 지름이 10 cm이므로 반지름이 5 cm이고 넓이는 5×5×3÷2 = 37.5 (cm²)입니다.", "㉡은 지름이 8 cm이므로 반지름이 4 cm이고 넓이는 4×4×3÷2 = 24 (cm²)입니다.", "㉢은 지름이 6 cm이므로 반지름이 3 cm이고 넓이는 3×3×3÷2 = 13.5 (cm²)입니다.",
    "㉡과 ㉢의 넓이의 합은 24 + 13.5 = 37.5 (cm²)이므로 ㉠의 넓이와 같습니다. 따라서 ○ 안에 알맞은 기호는 =입니다."));

  add(159, 67, "직사각형 안의 원 3개 바깥 부분", p(`가로가 84 cm인 직사각형 안에 크기가 같은 원 3개를 서로 맞닿게 그렸다. 색칠한 부분의 넓이는 몇 cm²인가? (단, 원주율은 ${m(3, 1, 7)})`) + (() => {
    const d = 78, x0 = 8, y0 = 8;
    let b = `<rect x="${x0}" y="${y0}" width="${3 * d}" height="${d}" fill="#555" stroke-width="1.4"/>`;
    for (let i = 0; i < 3; i++) b += CIR([x0 + d / 2 + i * d, y0 + d / 2], d / 2, { fill: "#fff", w: 1.3 });
    b += DIM([x0 + 2, y0 + d + 3], [x0 + 3 * d - 2, y0 + d + 3], 9, -1) + BT(x0 + 1.5 * d, y0 + d + 18, "84 cm", 12);
    return svg(3 * d + 16, d + 38, "가로가 84cm인 직사각형 안에 같은 크기의 원 3개가 서로 맞닿고 위아래에도 닿게 들어 있으며 원 밖의 부분을 색칠한 그림", b, 380);
  })(), `504 ${sup2}`, sol("원 3개가 가로로 서로 맞닿아 있고 직사각형의 위아래에도 닿아 있으므로 원의 지름은 84÷3 = 28 (cm)이고, 직사각형의 세로도 28 cm입니다.",
    "직사각형의 넓이는 84×28 = 2352 (cm²)입니다.", `원의 반지름은 28÷2 = 14 (cm)이므로 원 1개의 넓이는 14×14×${m(3, 1, 7)} = 196×${f(22, 7)} = 616 (cm²)이고 3개의 넓이는 616×3 = 1848 (cm²)입니다.`,
    "색칠한 부분의 넓이는 2352 − 1848 = 504 (cm²)입니다."), { similarOf: "6-2-u5-e4-mission-5" });

  add(159, 68, "끈으로 묶은 원기둥 사이의 빈 곳", p("그림에서 반지름이 12 cm인 원기둥 3개를 끈으로 묶어 위에서 본 모양이다. 그림에서 비어 있는 부분의 넓이는 몇 cm²인가? (단, 원주율은 3.14이고 끈의 두께는 생각하지 않는다.)") + (() => {
    const r = 32, cy = 46, xs = [40, 40 + 2 * r, 40 + 4 * r];
    let b = xs.map(x => CIR([x, cy], r, { fill: "#eee", w: 1.3 })).join("") + LN([xs[0], cy - r], [xs[2], cy - r], { w: 1.4 }) + LN([xs[0], cy + r], [xs[2], cy + r], { w: 1.4 });
    b += LN([xs[1], cy], [xs[1], cy - r], { w: 1.3 }) + DOT([xs[1], cy], 2.2) + BT(xs[1] + 26, cy - r - 8, "12 cm", 11) + PATH(`M${fmt(xs[1] + 16)} ${fmt(cy - r - 2)}Q${fmt(xs[1] + 14)} ${fmt(cy - 20)} ${fmt(xs[1] + 4)} ${fmt(cy - 14)}`, { w: 0.8 });
    return svg(210, 98, "반지름이 12cm인 원기둥 3개를 한 줄로 놓고 끈으로 묶은 것을 위에서 본 그림", b, 290);
  })(), `247.68 ${sup2}`, sol("끈 안쪽 전체의 모양은 가운데 직사각형과 양쪽 끝의 반원 2개(원 1개)를 합친 모양입니다.",
    "원기둥의 지름은 12×2 = 24 (cm)입니다. 직사각형의 세로는 24 cm이고 가로는 양 끝 원의 중심 사이의 거리 24×2 = 48 (cm)이므로 넓이는 48×24 = 1152 (cm²)입니다.",
    "반지름이 12 cm인 원 1개의 넓이는 12×12×3.14 = 452.16 (cm²)이므로 끈 안쪽 전체의 넓이는 1152 + 452.16 = 1604.16 (cm²)입니다.",
    "원기둥 3개의 밑면의 넓이는 452.16×3 = 1356.48 (cm²)이므로 비어 있는 부분의 넓이는 1604.16 − 1356.48 = 247.68 (cm²)입니다."), { similarOf: "6-2-u5-e1-mission-4" });

  add(159, 69, "사분원에서 활 모양의 넓이", p("오른쪽 그림에서 색칠한 부분의 넓이를 구하여라. (원주율: 3)") + (() => {
    const k = 11, O = [46, 120], r = 10 * k, top = [O[0], O[1] - r], rt = [O[0] + r, O[1]];
    let b = `<path d="${M(top)}A${r} ${r} 0 0 1 ${fmt(rt[0])} ${fmt(rt[1])}Z" fill="${FILL}" stroke-width="1.4"/>` + LN(top, O, { w: 1.4 }) + LN(O, rt, { w: 1.4 }) + `<path d="${M(top)}A${r} ${r} 0 0 1 ${fmt(rt[0])} ${fmt(rt[1])}" fill="none" stroke-width="1.4"/>` + RT(O, top, rt, 7);
    b += DIM([O[0] - 4, top[1] + 3], [O[0] - 4, O[1] - 3], 10, 1) + BT(O[0] - 16, O[1] - r / 2, "10 cm", 11) + DIM([O[0] + 3, O[1] + 4], [rt[0] - 3, rt[1] + 4], 8, -1) + BT(O[0] + r / 2, O[1] + 18, "10 cm", 11);
    return svg(180, 150, "반지름이 10cm인 사분원에 두 끝점을 잇는 선분을 그어 호와 선분 사이를 색칠한 그림", b, 200);
  })(), `25 ${sup2}`, sol("색칠한 부분의 넓이는 (사분원의 넓이) − (직각삼각형의 넓이)입니다.", `사분원의 넓이는 10×10×3×${f(1, 4)} = 75 (cm²)입니다.`, "직각삼각형의 밑변과 높이는 모두 10 cm이므로 넓이는 10×10÷2 = 50 (cm²)입니다.", "따라서 색칠한 부분의 넓이는 75 − 50 = 25 (cm²)입니다."), { similarOf: "6-2-u5-e4-mission-3" });

  add(159, 70, "정사각형과 반원 위의 삼각형", p("다음 그림은 정사각형과 반원을 겹치지 않게 이어붙인 것이다. 점 ㅁ은 변 ㄴㄷ의 가운데 점이고 점 ㅂ은 반원의 곡선 부분의 가운데 점일 때 색칠한 부분의 넓이는 몇 cm²인가? (원주율: 3.14)") + (() => {
    const k = 7.4, x0 = 40, y0 = 24, s = 20 * k;
    const G = [x0, y0], Rr = [x0 + s, y0], N = [x0, y0 + s], D = [x0 + s, y0 + s], Mp = [x0 + s / 2, y0 + s], Bp = [x0 + s + s / 2, y0 + s / 2];
    let b = `<path d="${M(Rr)}A${s / 2} ${s / 2} 0 0 1 ${fmt(D[0])} ${fmt(D[1])}Z" fill="#fff" stroke-width="1.3"/>` + `<rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="#fff" stroke-width="1.3"/>` + PL([G, Mp, Bp], { close: true, fill: FILL2, w: 1.4 }) + DOT([x0 + s, y0 + s / 2], 2) + LN(Rr, D, { w: 1.3 });
    b += T(G[0] - 2, G[1] - 10, "ㄱ", 12) + T(Rr[0], Rr[1] - 10, "ㄹ", 12) + T(N[0] - 2, N[1] + 12, "ㄴ", 12) + T(Mp[0], Mp[1] + 12, "ㅁ", 12) + T(D[0], D[1] + 12, "ㄷ", 12) + T(Bp[0] + 12, Bp[1], "ㅂ", 12);
    b += DIM([G[0] - 3, G[1] + 2], [N[0] - 3, N[1] - 2], 12, 1) + BT(G[0] - 24, y0 + s / 2, "20 cm", 11);
    return svg(2 * 20 * k * 0.9 + 80, s + 62, "한 변이 20cm인 정사각형 ㄱㄴㄷㄹ의 오른쪽에 반원을 붙인 도형. 변 ㄴㄷ의 가운데 점 ㅁ, 반원의 곡선의 가운데 점 ㅂ과 꼭짓점 ㄱ을 이은 삼각형을 색칠함", b, 340);
  })(), `250 ${sup2}`, sol("풀이 기준: 정사각형의 한 변은 20 cm이고, 반원의 지름은 정사각형의 한 변과 같은 20 cm입니다(그림에서 반원의 지름 ㄹㄷ이 정사각형의 오른쪽 변입니다).",
    "점 ㅂ은 반원의 곡선의 가운데 점이므로 지름 ㄹㄷ의 가운데에서 오른쪽으로 반지름 10 cm 떨어져 있습니다. 따라서 ㅂ은 ㄴㄷ에서 20 + 10 = 30 (cm) 떨어져 있고, ㄴㄷ에서 위로 10 cm 높이에 있습니다.",
    "삼각형 ㄱㅁㅂ을 둘러싸는 직사각형(가로 30 cm, 세로 20 cm)의 넓이는 30×20 = 600 (cm²)입니다. 그 직사각형에서 삼각형 ㄱㅁㅂ의 바깥쪽 직각삼각형 3개를 빼면 됩니다.",
    "점 ㄱ, ㅁ, ㅂ을 이은 삼각형 ㄱㅁㅂ의 바깥쪽 삼각형은 ① 왼쪽 아래: 밑변 10 cm, 높이 20 cm → 10×20÷2 = 100 (cm²), ② 오른쪽 위: 밑변 30 cm, 높이 10 cm → 30×10÷2 = 150 (cm²), ③ 오른쪽 아래: 밑변 20 cm, 높이 10 cm → 20×10÷2 = 100 (cm²)입니다.",
    "삼각형 ㄱㅁㅂ의 넓이는 600 − 100 − 150 − 100 = 250 (cm²)입니다."));

  add(159, 71, "부채꼴과 직각삼각형 사이의 넓이", p("오른쪽 그림에서 곡선 ㄴㄹ은 점 ㄷ을 중심으로 하는 원의 일부분이다. 색칠한 부분의 넓이는 몇 cm²인지 구하여라. (원주율: 3.14)") + (() => {
    const k = 17, N = [46, 150], D = [46 + 8 * k, 150], G = [46, 150 - 8 * k];
    const Hh = [D[0] - 8 * k / Math.SQRT2, D[1] - 8 * k / Math.SQRT2], F = [Hh[0], D[1]];
    let b = PL([G, N, D], { close: true, w: 1.4 }) + `<path d="${M(N)}A${8 * k} ${8 * k} 0 0 1 ${fmt(Hh[0])} ${fmt(Hh[1])}${L(F)}Z" fill="${FILL}" stroke-width="1.3"/>` + LN(Hh, F, { w: 1.4 }) + RT(N, G, D, 7) + RT(F, Hh, D, 7);
    b += T(G[0] - 4, G[1] - 10, "ㄱ", 12) + T(N[0] - 8, N[1] + 12, "ㄴ", 12) + T(D[0] + 10, D[1] + 9, "ㄷ", 12) + T(Hh[0] + 8, Hh[1] - 12, "ㄹ", 12);
    b += DIM([G[0] - 3, G[1] + 3], [N[0] - 3, N[1] - 3], 12, 1) + BT(G[0] - 24, (G[1] + N[1]) / 2, "8 cm", 11) + DIM([N[0] + 3, N[1] + 4], [D[0] - 3, D[1] + 4], 9, -1) + BT((N[0] + D[0]) / 2, N[1] + 20, "8 cm", 11);
    return svg(222, 180, "직각을 낀 두 변이 모두 8cm인 직각삼각형 ㄱㄴㄷ. 변 ㄱㄷ 위의 점 ㄹ에서 변 ㄴㄷ에 수선을 긋고, 점 ㄷ을 중심으로 하는 곡선 ㄴㄹ과 그 수선, 변 ㄴㄷ으로 둘러싸인 부분을 색칠한 그림", b, 240);
  })(), `9.12 ${sup2}`, sol("풀이 기준: 직각삼각형 ㄱㄴㄷ의 두 변 ㄴㄷ, ㄴㄱ이 모두 8 cm이므로 각 ㄱㄷㄴ은 45°이고, 곡선 ㄴㄹ은 반지름이 8 cm인 부채꼴 ㄷㄴㄹ의 호입니다. 점 ㄹ에서 변 ㄴㄷ에 그은 수선의 발을 ㅁ이라 합니다.",
    `부채꼴 ㄷㄴㄹ의 넓이는 8×8×3.14×${f(45, 360)} = 200.96×${f(1, 8)} = 25.12 (cm²)입니다.`,
    "삼각형 ㄹㅁㄷ은 직각이등변삼각형이고 변 ㄷㄹ(8 cm)이 빗변입니다. 같은 변을 □ cm라 하면 □×□ = 8×8÷2 = 32이므로 삼각형의 넓이는 □×□÷2 = 32÷2 = 16 (cm²)입니다.",
    "색칠한 부분의 넓이는 (부채꼴 ㄷㄴㄹ의 넓이) − (삼각형 ㄹㅁㄷ의 넓이) = 25.12 − 16 = 9.12 (cm²)입니다."), { similarOf: "6-2-u5-e3-example-3" });

  add(159, 72, "직사각형 안의 큰 원과 작은 원", p("다음 그림은 가로와 세로가 각각 25 cm, 18 cm인 직사각형 안에 큰 원과 작은 원을 그려 넣은 것이다. 삼각형 ㄱㄴㄷ의 둘레가 30 cm일 때 색칠한 부분의 넓이는 몇 cm²인가? (원주율: 3.1)") + (() => {
    const k = 9.6, x0 = 14, y0 = 8, W = 25 * k, H = 18 * k;
    const Bc = [x0 + 16 * k, y0 + 9 * k], Sc = [x0 + 4 * k, y0 + 14 * k], Dd = [Bc[0], Sc[1]];
    let b = `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="${FILL}" stroke-width="1.4"/>` + CIR(Bc, 9 * k, { fill: "#fff", w: 1.3 }) + CIR(Sc, 4 * k, { fill: "#fff", w: 1.3 }) + PL([Bc, Sc, Dd], { close: true, w: 1.4 }) + RT(Dd, Bc, Sc, 7) + DOT(Bc, 2) + DOT(Sc, 2);
    b += T(Bc[0] + 4, Bc[1] - 9, "ㄱ", 11) + T(Sc[0] - 10, Sc[1] + 3, "ㄴ", 11) + T(Dd[0] + 9, Dd[1] + 10, "ㄷ", 11) + T((Bc[0] + Sc[0]) / 2 + 6, (Bc[1] + Sc[1]) / 2 - 10, "ㄹ", 11);
    b += DIM([x0 + W + 3, y0 + 2], [x0 + W + 3, y0 + H - 2], 10, -1) + BT(x0 + W + 28, y0 + H / 2, "18 cm", 11) + DIM([x0 + 2, y0 + H + 3], [x0 + W - 2, y0 + H + 3], 10, -1) + BT(x0 + W / 2, y0 + H + 22, "25 cm", 11);
    return svg(W + 74, H + 38, "가로 25cm, 세로 18cm인 직사각형 안에 큰 원과 작은 원이 서로 맞닿아 있고 직사각형의 변에도 닿아 있는 그림. 직사각형에서 두 원을 뺀 부분을 색칠함", b, 360);
  })(), `149.3 ${sup2}`, sol("풀이 기준: 그림에서 큰 원은 직사각형의 위·아래·오른쪽 변에 닿고, 작은 원은 직사각형의 왼쪽·아래쪽 변과 큰 원에 닿습니다. 점 ㄱ, ㄴ은 두 원의 중심이고 각 ㄱㄷㄴ은 직각입니다.",
    "큰 원의 지름은 직사각형의 세로와 같은 18 cm이므로 반지름은 9 cm입니다.",
    "작은 원의 반지름을 □ cm라 하면 삼각형 ㄱㄴㄷ의 세 변은 다음과 같습니다. 변 ㄱㄴ은 두 원이 맞닿아 있으므로 두 반지름의 합인 9 + □ (cm)입니다. 변 ㄱㄷ은 두 중심의 높이의 차이므로 큰 원의 중심의 높이 9 cm에서 작은 원의 중심의 높이 □ cm를 뺀 9 − □ (cm)입니다. 변 ㄴㄷ은 두 중심의 가로 거리이므로, 큰 원의 중심이 오른쪽 변에서 9 cm 떨어져 있고 작은 원의 중심이 왼쪽 변에서 □ cm 떨어져 있어 25 − 9 − □ = 16 − □ (cm)입니다.",
    "삼각형의 둘레는 (9 + □) + (9 − □) + (16 − □) = 34 − □ = 30이므로 □ = 4 (cm)입니다. 작은 원의 반지름은 4 cm입니다.",
    "직사각형의 넓이는 25×18 = 450 (cm²), 큰 원의 넓이는 9×9×3.1 = 251.1 (cm²), 작은 원의 넓이는 4×4×3.1 = 49.6 (cm²)입니다.", "색칠한 부분의 넓이는 450 − 251.1 − 49.6 = 149.3 (cm²)입니다."));

  // =====================================================================
  // 160쪽 (인쇄 166쪽) 73~80
  // =====================================================================
  add(160, 73, "원 안의 정사각형 바깥쪽 넓이", p("정사각형과 원이 오른쪽 그림과 같이 겹쳐져 있을 때 색칠한 부분의 넓이를 구하여라. (원주율: 3)") + (() => {
    const O = [100, 80], r = 70;
    const sq = [0, 90, 180, 270].map(d => pt(O, r, d));
    let b = CIR(O, r, { fill: FILL, w: 1.5 }) + PL(sq, { close: true, fill: "#fff", w: 1.4 }) + LN(pt(O, r, 180), pt(O, r, 0), { w: 1.4 }) + DOT(O, 2.2) + DIM([O[0] - r + 4, O[1] + 3], [O[0] + r - 4, O[1] + 3], 12, -1) + BT(O[0], O[1] + 18, "10 cm", 12);
    return svg(200, 165, "지름이 10cm인 원 안에 꼭짓점이 원 위에 있는 정사각형을 그리고 정사각형 바깥쪽 네 부분을 색칠한 그림", b, 240);
  })(), `25 ${sup2}`, sol("원의 지름이 10 cm이므로 반지름은 5 cm이고, 원의 넓이는 5×5×3 = 75 (cm²)입니다.",
    "정사각형의 대각선이 원의 지름인 10 cm이므로 정사각형은 밑변 10 cm, 높이 5 cm인 삼각형 2개로 나누어집니다. 넓이는 10×5÷2×2 = 50 (cm²)입니다.", "색칠한 부분의 넓이는 75 − 50 = 25 (cm²)입니다."), { similarOf: "6-2-u5-e4-mission-2" });

  link(160, 74, "정사각형의 꼭짓점에서 그린 사분원 사이", "6-2-u5-practice-46", "6-2-u5-e4-example-1");
  link(160, 75, "반원을 45° 회전시킨 도형", "6-2-u5-practice-60", "6-2-u5-e3-example-3");

  add(160, 76, "정사각형 안의 반원과 대각선", p("오른쪽 그림에서 색칠한 부분의 넓이를 구하여라. (원주율: 3.1)") + (() => {
    const k = 36, x0 = 44, y0 = 12, s = 4 * k;
    const TL = [x0, y0], TR = [x0 + s, y0], BL = [x0, y0 + s], BR = [x0 + s, y0 + s], P = [x0 + 2 * k, y0 + 2 * k], C = [x0, y0 + 2 * k];
    let b = `<path d="${M(TL)}${L(TR)}${L(P)}A${2 * k} ${2 * k} 0 0 0 ${TL[0]} ${TL[1]}Z" fill="${FILL}" stroke="none"/>` + `<rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="none" stroke-width="1.4"/>` + `<path d="${M(TL)}A${2 * k} ${2 * k} 0 0 1 ${BL[0]} ${BL[1]}" fill="none" stroke-width="1.4"/>` + LN(BL, TR, { w: 1.4 });
    b += RT(TL, TR, BL, 7) + RT(TR, TL, BR, 7) + RT(BR, TR, BL, 7) + RT(BL, TL, BR, 7);
    b += DIM([TL[0] - 3, TL[1] + 3], [BL[0] - 3, BL[1] - 3], 14, 1) + BT(TL[0] - 26, y0 + s / 2, "4 cm", 11) + DIM([BL[0] + 3, BL[1] + 3], [BR[0] - 3, BR[1] + 3], 9, -1) + BT(x0 + s / 2, y0 + s + 20, "4 cm", 11);
    return svg(x0 + s + 16, s + 40, "한 변이 4cm인 정사각형에 왼쪽 변을 지름으로 하는 반원과 대각선을 그리고 위쪽 오른쪽 부분을 색칠한 그림", b, 220);
  })(), `2.9 ${sup2}`, sol("풀이 기준: 반원은 정사각형의 왼쪽 변을 지름으로 하고, 반원의 호는 대각선 위의 점을 지납니다. 반지름은 4÷2 = 2 (cm)입니다.",
    "대각선의 위쪽 삼각형의 넓이는 4×4÷2 = 8 (cm²)입니다.",
    `반원 중 대각선의 위쪽에 있는 부분은 (반지름이 2 cm인 사분원) + (직각이등변삼각형)입니다. 사분원의 넓이는 2×2×3.1×${f(1, 4)} = 3.1 (cm²), 직각이등변삼각형의 넓이는 2×2÷2 = 2 (cm²)이므로 5.1 cm²입니다.`,
    "색칠한 부분의 넓이는 8 − 5.1 = 2.9 (cm²)입니다."), { similarOf: "6-2-u5-e4-mission-3" });

  add(160, 77, "반원 안의 두 작은 반원", p("오른쪽 도형에서 색칠한 부분의 넓이를 구하여라. (단, 원주율은 3.14로 계산한다.)") + (() => {
    const k = 22, c = [112, 96], R2 = 4 * k;
    let b = `<path d="M${c[0] - R2} ${c[1]}A${R2} ${R2} 0 0 1 ${c[0] + R2} ${c[1]}Z" fill="${FILL}" stroke-width="1.4"/>` + `<path d="M${c[0] - R2} ${c[1]}A${2 * k} ${2 * k} 0 0 1 ${c[0]} ${c[1]}Z" fill="#fff" stroke-width="1.4"/>` + `<path d="M${c[0]} ${c[1]}A${2 * k} ${2 * k} 0 0 1 ${c[0] + R2} ${c[1]}Z" fill="#fff" stroke-width="1.4"/>` + LN([c[0] - R2, c[1]], [c[0] + R2, c[1]], { w: 1.4 });
    b += DOT([c[0] - 2 * k, c[1]], 2.4) + DOT(c, 2.4) + DOT([c[0] + 2 * k, c[1]], 2.4) + DIM([c[0] - R2 + 2, c[1] + 4], [c[0] - 2, c[1] + 4], 10, -1) + BT(c[0] - 2 * k, c[1] + 22, "4 cm", 12);
    return svg(224, 124, "지름 위에 중심이 있는 큰 반원 안에 지름이 4cm인 작은 반원 2개를 그리고 큰 반원에서 작은 반원 2개를 뺀 부분을 색칠한 그림", b, 290);
  })(), `12.56 ${sup2}`, sol("풀이 기준: 두 작은 반원의 지름은 각각 4 cm이고 서로 맞닿아 있으며, 큰 반원의 지름은 두 작은 반원의 지름의 합입니다.",
    "큰 반원의 지름은 4 + 4 = 8 (cm)이므로 반지름은 4 cm이고 넓이는 4×4×3.14÷2 = 25.12 (cm²)입니다.", "작은 반원의 반지름은 2 cm이므로 작은 반원 하나의 넓이는 2×2×3.14÷2 = 6.28 (cm²)이고 2개의 넓이는 12.56 (cm²)입니다.",
    "색칠한 부분의 넓이는 25.12 − 12.56 = 12.56 (cm²)입니다."), { similarOf: "6-2-u5-e4-mission-4" });

  add(160, 78, "정사각형 안의 반원과 사분원", p(`오른쪽 그림은 정사각형의 내부에 반원과 사분원을 그린 것이다. 색칠한 부분의 넓이를 구하여라. (원주율: ${m(3, 1, 7)})`) + (() => {
    const k = 15, x0 = 40, y0 = 10, s = 8 * k;
    const TL = [x0, y0], TR = [x0 + s, y0], BL = [x0, y0 + s], BR = [x0 + s, y0 + s];
    let b = `<path d="${M(TL)}A${4 * k} ${4 * k} 0 0 1 ${BL[0]} ${BL[1]}Z" fill="#8c8c8c" stroke="none"/>` + `<path d="${M(TR)}${L(BR)}${L(BL)}${arcSeg(TL, s, -90, 0)}Z" fill="#8c8c8c" stroke="none"/>`;
    b += `<rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="none" stroke-width="1.4"/>` + `<path d="${M(TL)}A${4 * k} ${4 * k} 0 0 1 ${BL[0]} ${BL[1]}" fill="none" stroke-width="1.4"/>` + `<path d="${M(TR)}${arcSeg(TL, s, 0, -90)}" fill="none" stroke-width="1.4"/>`;
    b += DIM([TL[0] - 3, TL[1] + 3], [BL[0] - 3, BL[1] - 3], 14, 1) + BT(TL[0] - 24, y0 + s / 2, "8 cm", 11) + DIM([BL[0] + 3, BL[1] + 3], [BR[0] - 3, BR[1] + 3], 9, -1) + BT(x0 + s / 2, y0 + s + 20, "8 cm", 11);
    return svg(x0 + s + 16, s + 40, "한 변이 8cm인 정사각형 안에 왼쪽 변을 지름으로 하는 반원과 왼쪽 위 꼭짓점을 중심으로 하는 사분원을 그리고 반원과 사분원 바깥의 오른쪽 아래 부분을 색칠한 그림", b, 230);
  })(), `${m(38, 6, 7)} ${sup2}`, sol("풀이 기준: 반원은 정사각형의 왼쪽 변을 지름으로 하고, 사분원은 정사각형의 왼쪽 위 꼭짓점을 중심으로 하며 반지름이 정사각형의 한 변과 같습니다. 색칠한 부분은 반원과, 사분원 바깥쪽의 오른쪽 아래 부분입니다.",
    `반원의 반지름은 8÷2 = 4 (cm)이므로 넓이는 4×4×${m(3, 1, 7)}÷2 = 16×${f(22, 7)}÷2 = ${f(176, 7)} = ${m(25, 1, 7)} (cm²)입니다.`,
    `사분원의 넓이는 8×8×${f(22, 7)}÷4 = ${f(352, 7)} = ${m(50, 2, 7)} (cm²)이므로, 정사각형에서 사분원을 뺀 부분의 넓이는 64 − ${m(50, 2, 7)} = ${m(13, 5, 7)} (cm²)입니다.`,
    `색칠한 부분의 넓이는 ${m(25, 1, 7)} + ${m(13, 5, 7)} = ${m(38, 6, 7)} (cm²)입니다.`), { similarOf: "6-2-u5-e3-example-2" });

  add(160, 79, "원과 사분원이 겹친 꽃잎", p("오른쪽 그림에서 정사각형 안쪽에 접하는 원은 정사각형의 각 꼭짓점에서 그린 사분원과 겹쳐져 있다. 색칠한 부분의 넓이를 구하여라. (원주율: 3.14)") + (() => {
    const k = 27, x0 = 46, y0 = 8, s = 4 * k, C = [x0 + 2 * k, y0 + 2 * k];
    const cs = [[x0, y0], [x0 + s, y0], [x0, y0 + s], [x0 + s, y0 + s]];
    let b = `<clipPath id="pr5a79"><circle cx="${C[0]}" cy="${C[1]}" r="${2 * k}"/></clipPath><g clip-path="url(#pr5a79)">` + cs.map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${2 * k}" fill="${FILL}" stroke="none"/>`).join("") + `</g>`;
    b += `<rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="none" stroke-width="1.4"/>` + CIR(C, 2 * k, { w: 1.3 });
    b += `<path d="M${x0 + 2 * k} ${y0}A${2 * k} ${2 * k} 0 0 1 ${x0} ${y0 + 2 * k}M${x0 + 2 * k} ${y0}A${2 * k} ${2 * k} 0 0 0 ${x0 + s} ${y0 + 2 * k}M${x0} ${y0 + 2 * k}A${2 * k} ${2 * k} 0 0 1 ${x0 + 2 * k} ${y0 + s}M${x0 + s} ${y0 + 2 * k}A${2 * k} ${2 * k} 0 0 0 ${x0 + 2 * k} ${y0 + s}" fill="none" stroke-width="1.3"/>`;
    b += DIM([x0 - 3, y0 + 3], [x0 - 3, y0 + s - 3], 14, 1) + BT(x0 - 26, y0 + 2 * k, "4 cm", 11) + DIM([x0 + 3, y0 + s + 3], [x0 + s - 3, y0 + s + 3], 9, -1) + BT(x0 + 2 * k, y0 + s + 20, "4 cm", 11);
    return svg(x0 + s + 16, s + 40, "한 변이 4cm인 정사각형에 꼭 맞는 원과 네 꼭짓점을 중심으로 하는 사분원 네 개가 겹쳐 네 개의 꽃잎 모양이 생긴 그림. 꽃잎을 색칠함", b, 230);
  })(), `9.12 ${sup2}`, sol("풀이 기준: 사분원의 반지름은 정사각형의 한 변의 반인 2 cm이고, 원의 반지름도 2 cm입니다. 색칠한 꽃잎 4개는 원과 사분원이 겹친 부분입니다.",
    `꽃잎 하나는 (반지름이 2 cm인 사분원) × 2 − (한 변이 2 cm인 정사각형)과 같습니다. 사분원의 넓이는 2×2×3.14÷4 = 3.14 (cm²), 정사각형의 넓이는 2×2 = 4 (cm²)이므로 꽃잎 하나는 3.14×2 − 4 = 2.28 (cm²)입니다.`,
    "꽃잎이 4개이므로 색칠한 부분의 넓이는 2.28×4 = 9.12 (cm²)입니다."), { similarOf: "6-2-u5-e4-example-1" });

  add(160, 80, "정사각형 안의 두 사분원", p("오른쪽 그림에서 색칠한 부분의 넓이를 구하여라. (원주율: 3.1)") + (() => {
    const k = 24, x0 = 40, y0 = 8, s = 6 * k;
    const TL = [x0, y0], TR = [x0 + s, y0], BL = [x0, y0 + s], BR = [x0 + s, y0 + s];
    let b = `<rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="${FILL}" stroke-width="1.4"/>` + `<path d="${M(BL)}${arcSeg(TL, s, -90, 0)}${arcSeg(BR, s, 90, 180)}Z" fill="#fff" stroke-width="1.4"/>`;
    b += RT(TL, TR, BL, 7) + RT(TR, TL, BR, 7) + RT(BR, TR, BL, 7) + RT(BL, TL, BR, 7);
    b += DIM([TL[0] - 3, TL[1] + 3], [BL[0] - 3, BL[1] - 3], 14, 1) + BT(TL[0] - 24, y0 + s / 2, "6 cm", 11) + DIM([BL[0] + 3, BL[1] + 3], [BR[0] - 3, BR[1] + 3], 9, -1) + BT(x0 + s / 2, y0 + s + 20, "6 cm", 11);
    return svg(x0 + s + 16, s + 40, "한 변이 6cm인 정사각형에서 마주 보는 두 꼭짓점을 이은 두 사분원의 호 사이를 비우고 왼쪽 위와 오른쪽 아래 부분을 색칠한 그림", b, 220);
  })(), `16.2 ${sup2}`, sol("풀이 기준: 가운데 흰 부분은 반지름이 6 cm인 두 사분원이 겹친 부분입니다. 두 사분원의 중심은 정사각형의 왼쪽 위 꼭짓점과 오른쪽 아래 꼭짓점입니다.",
    `사분원 1개의 넓이는 6×6×3.1×${f(1, 4)} = 27.9 (cm²)입니다. 두 사분원을 겹쳐 놓으면 정사각형 전체를 덮고 가운데 흰 부분이 두 번 겹치므로 (흰 부분의 넓이) = 27.9×2 − 36 = 19.8 (cm²)입니다.`,
    "정사각형의 넓이는 6×6 = 36 (cm²)이므로 색칠한 부분의 넓이는 36 − 19.8 = 16.2 (cm²)입니다."));

})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-21: 일품 6-2 · 3단원 공간과 입체 — 본책 PDF 36~40쪽(인쇄 39~43쪽): Mission(개념탐구 4)·개념탐구 5·6·예제·Mission.
// 틀은 source-6-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM62 에 항목을 넣는다).
// 키: 6-2i-u3-p{교재 PDF 쪽}-{exploration|example|mission}-{번호}. 인쇄 쪽 = PDF 쪽 + 3.
// 출판사 답지가 없어 답·풀이는 직접 풀고, 다른 방법(프로그램으로 모든 경우 세기·넓이 공식 대조)으로 한 번 더 확인했다.
(function () {
  "use strict";
  const R = window.HSE_ILPUM62 = window.HSE_ILPUM62 || {};

  // ---------- 마크업 도우미 ----------
  const INK = "#222";
  const fmt = v => String(Math.round(v * 10) / 10);
  const p = s => `<p>${s}</p>`;
  const svgWrap = (w, h, body, label, max) => `<svg viewBox="0 0 ${fmt(w)} ${fmt(h)}" style="width:100%;max-width:${max || Math.round(w * 1.15)}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const tx = (x, y, s, fs = 11, anchor = "middle") => `<text x="${fmt(x)}" y="${fmt(y + fs * 0.36)}" text-anchor="${anchor}" font-size="${fs}" font-weight="400" fill="#111" stroke="none">${s}</text>`;
  // 한 줄에 그림 여러 개
  const row = (parts, gap = 14) => `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:${gap}px;margin:8px 0">${parts.join("")}</div>`;
  const cap = (html, s) => `<figure style="margin:0;text-align:center">${html}<figcaption style="font-size:13px;margin-top:2px">${s}</figcaption></figure>`;
  const eq = s => `<span class="math-inline-expression">${s}</span>`;

  // ---------- 쌓기나무 높이표 ----------
  // H[행][열] : 행은 뒷줄부터 앞줄 순서, 열은 왼쪽부터. 값은 쌓은 개수(0 = 없음). 위에서 본 그림의 수 표와 같은 모양.
  const rowsOf = H => H.length, colsOf = H => Math.max(...H.map(r => r.length));
  const hAt = (H, r, c) => (H[r] && H[r][c]) || 0;
  const total = H => H.reduce((s, r) => s + r.reduce((a, b) => a + (b || 0), 0), 0);
  const maxH = H => Math.max(...H.flat().map(v => v || 0));
  const topCells = H => { const s = []; H.forEach((r, i) => r.forEach((v, j) => { if (v > 0) s.push([j, i]); })); return s; };
  const frontView = H => Array.from({ length: colsOf(H) }, (_, c) => Math.max(0, ...H.map((r, i) => hAt(H, i, c))));
  const sideView = H => Array.from({ length: rowsOf(H) }, (_, k) => Math.max(0, ...H[rowsOf(H) - 1 - k].map(v => v || 0))); // 오른쪽 옆에서 볼 때 왼쪽이 앞줄

  // ---------- 칸 그림(위·앞·옆에서 본 모양) ----------
  const FILL = "#6e6e6e";
  // cols×rows 칸. filled: [[열,행(위에서부터 0)],…]. dashed: 빈 칸 점선. opts.cell, opts.label
  const gridSvg = (cols, rows, filled, o = {}) => {
    const c = o.cell || 20, pad = 3, w = cols * c + pad * 2, h = rows * c + pad * 2 + (o.label ? 16 : 0);
    const set = new Set((filled || []).map(a => a.join(",")));
    let body = "";
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) if (set.has(k + "," + r)) body += `<rect x="${pad + k * c}" y="${pad + r * c}" width="${c}" height="${c}" fill="${FILL}" stroke="${INK}" stroke-width="1"/>`;
    const dash = o.solid ? "" : ` stroke-dasharray="3 2.4"`;
    for (let k = 0; k <= cols; k++) body += `<path d="M${pad + k * c} ${pad}V${pad + rows * c}" stroke="${INK}" stroke-width="${k === 0 || k === cols ? 1.2 : 0.8}"${k === 0 || k === cols ? "" : dash}/>`;
    for (let r = 0; r <= rows; r++) body += `<path d="M${pad} ${pad + r * c}H${pad + cols * c}" stroke="${INK}" stroke-width="${r === 0 || r === rows ? 1.2 : 0.8}"${r === 0 || r === rows ? "" : dash}/>`;
    if (o.label) body += tx(w / 2, pad * 2 + rows * c + 7, o.label, 12);
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="display:block;overflow:visible" role="img" aria-label="${o.aria || o.label || "칸 그림"}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round">${body}</svg>`;
  };
  // 위에서 본 모양(높이표에서 칸 채우기). 행은 뒷줄이 위
  const topGrid = (H, o = {}) => gridSvg(o.cols || colsOf(H), o.rows || rowsOf(H), topCells(H).map(([x, y]) => [x + (o.dx || 0), y + (o.dy || 0)]), o);
  // 앞(또는 옆)에서 본 모양: 값 목록 → 아래에서부터 쌓인 칸
  const heightGrid = (vals, o = {}) => {
    const rows = o.rows || Math.max(...vals), cols = o.cols || vals.length, f = [];
    vals.forEach((v, k) => { for (let z = 0; z < v; z++) f.push([k + (o.dx || 0), rows - 1 - z]); });
    return gridSvg(cols, rows, f, o);
  };

  // ---------- 쌓기나무 입체 그림(등각) ----------
  // 보이는 면: 위(흰색) · 앞(연한 회색, 왼쪽 아래를 향함) · 오른쪽 옆(진한 회색, 오른쪽 아래를 향함). 뒤·왼쪽·아래는 보이지 않는다.
  const FACE = { top: "#ffffff", front: "#e4e4e4", right: "#b0b0b0" };
  const EX = [0.866, 0.5], ED = [0.866, -0.5]; // x(오른쪽) 방향, 깊이(뒤쪽) 방향 한 칸의 화면 이동
  // cells: [[x, d, z]] (d: 0 = 맨 앞줄, z: 0 = 바닥층). 반환: {body, minX, minY, maxX, maxY} (단위 길이 1)
  const isoParts = (cells, o = {}) => {
    const key = c => c.join(","), occ = new Set(cells.map(key)), U = o.U || 22;
    const pr = o.proj, P = pr ? (x, d, z) => [pr.O[0] + x * pr.ex[0] + d * pr.ed[0] - z * pr.ez[0], pr.O[1] + x * pr.ex[1] + d * pr.ed[1] - z * pr.ez[1]] : (x, d, z) => [(x * EX[0] + d * ED[0]) * U, (x * EX[1] + d * ED[1] - z) * U];
    const order = [...cells].sort((a, b) => (a[0] - a[1] + a[2]) - (b[0] - b[1] + b[2]) || a[2] - b[2]);
    let body = "", minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
    const poly = (pts, fill, dash) => { pts.forEach(q => { minX = Math.min(minX, q[0]); maxX = Math.max(maxX, q[0]); minY = Math.min(minY, q[1]); maxY = Math.max(maxY, q[1]); }); return `<path d="M${pts.map(q => fmt(q[0]) + " " + fmt(q[1])).join("L")}Z" fill="${fill}" stroke="${INK}" stroke-width="${o.w || 1}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`; };
    for (const [x, d, z] of order) {
      const f = o.faces ? o.faces(x, d, z) : { top: true, front: true, right: true };
      {
        if (f.front !== false) body += poly([P(x, d, z), P(x + 1, d, z), P(x + 1, d, z + 1), P(x, d, z + 1)], (o.fill && o.fill(x, d, z, "front")) || FACE.front);
        if (f.right !== false) body += poly([P(x + 1, d, z), P(x + 1, d + 1, z), P(x + 1, d + 1, z + 1), P(x + 1, d, z + 1)], (o.fill && o.fill(x, d, z, "right")) || FACE.right);
        if (f.top !== false) body += poly([P(x, d, z + 1), P(x + 1, d, z + 1), P(x + 1, d + 1, z + 1), P(x, d + 1, z + 1)], (o.fill && o.fill(x, d, z, "top")) || FACE.top);
      }
    }
    return { body, minX, minY, maxX, maxY, P, U };
  };
  const cellsOf = H => { const n = rowsOf(H), s = []; H.forEach((r, i) => r.forEach((v, j) => { for (let z = 0; z < (v || 0); z++) s.push([j, n - 1 - i, z]); })); return s; };
  // 높이표 → 입체 그림. o.marks: [{x,d,z,text}] 면에 쓰는 표시는 쓰지 않음. o.extra(parts) → 덧그리는 SVG 조각. o.pad
  const isoFig = (H, o = {}) => {
    const cells = o.cells || cellsOf(H), g = isoParts(cells, o), pad = o.pad || 6;
    const extra = o.extra ? o.extra(g) : { body: "", box: [g.minX, g.minY, g.maxX, g.maxY] };
    const [x0, y0, x1, y1] = extra.box, vx = x0 - pad, vy = y0 - pad, vw = x1 - x0 + pad * 2, vh = y1 - y0 + pad * 2;
    return `<svg viewBox="${fmt(vx)} ${fmt(vy)} ${fmt(vw)} ${fmt(vh)}" style="width:100%;max-width:${o.max || Math.round(vw * 1.2)}px;height:auto;display:block;margin:6px auto;font-family:inherit" role="img" aria-label="${o.aria || "쌓기나무로 쌓은 모양"}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${g.body}${extra.body}</svg>`;
  };

  // ---------- 그 밖의 부품 ----------
  const badge = t => `<span style="display:inline-block;min-width:22px;height:22px;line-height:22px;border-radius:11px;background:#333;color:#fff;font-size:13px;text-align:center;padding:0 3px;margin:0 3px">${t}</span>`;
  // 위·앞·옆 모양 그림을 가로로: [{html, label}] (label 은 동그라미 이름표)
  const viewsRow = (items, o = {}) => row(items.map(it => `<div style="text-align:center">${it.label ? `<div style="margin-bottom:3px">${badge(it.label)}</div>` : ""}${it.html}${it.after ? `<div style="margin-top:3px">${it.after}</div>` : ""}</div>`), o.gap || 18);
  // 숫자가 적힌 칸 그림(위에서 본 그림에 쌓은 개수). T: 행은 뒷줄부터, null 은 칸 없음. arrows: [{side:"right"|"bottom", text, row}]
  const numTable = (T, o = {}) => {
    const c = o.cell || 26, cols = Math.max(...T.map(r => r.length)), rows = T.length, padL = 4, padT = 4, extraR = o.right ? 44 : 0, extraB = o.bottom ? 40 : 0;
    const w = cols * c + padL * 2 + extraR, h = rows * c + padT * 2 + extraB;
    let body = "";
    T.forEach((r, i) => r.forEach((v, j) => { if (v === null || v === undefined || v === "") return; body += `<rect x="${padL + j * c}" y="${padT + i * c}" width="${c}" height="${c}" fill="#fff" stroke="${INK}" stroke-width="1.2"/>` + tx(padL + j * c + c / 2, padT + i * c + c / 2, v, o.font || 14); }));
    // 속이 빈 화살표
    const arrow = (x, y, dir) => { const pts = dir === "left" ? [[x + 14, y - 5], [x + 5, y - 5], [x + 5, y - 9], [x - 4, y], [x + 5, y + 9], [x + 5, y + 5], [x + 14, y + 5]] : [[x - 5, y + 14], [x - 5, y + 5], [x - 9, y + 5], [x, y - 4], [x + 9, y + 5], [x + 5, y + 5], [x + 5, y + 14]]; return `<path d="M${pts.map(q => fmt(q[0]) + " " + fmt(q[1])).join("L")}Z" fill="#fff" stroke="${INK}" stroke-width="1"/>`; };
    if (o.right) body += arrow(padL + cols * c + 8, padT + (o.right.row + 0.5) * c, "left") + tx(padL + cols * c + 36, padT + (o.right.row + 0.5) * c, o.right.text, 13);
    if (o.bottom) body += arrow(padL + (o.bottom.col + 0.5) * c, padT + rows * c + 8, "up") + tx(padL + (o.bottom.col + 0.5) * c, padT + rows * c + 31, o.bottom.text, 13);
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="display:block;overflow:visible" role="img" aria-label="${o.aria || "위에서 본 모양에 쌓은 개수를 쓴 그림"}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round">${body}</svg>`;
  };
  // 점 격자(입체도형을 그리는 칸) — 등각 점 종이. U=17.32 에서 쌓기나무 모서리가 점에 닿는다.
  const DOT = { sx: 15, sy: 15 / Math.sqrt(3), m: 16 };
  const dotPaper = (W = 332, Hh = 176, inner = "") => {
    let dots = "";
    for (let r = 0; DOT.m + r * DOT.sy <= Hh - DOT.m; r++) for (let x = DOT.m + (r % 2) * DOT.sx; x <= W - DOT.m; x += 2 * DOT.sx) dots += `<circle cx="${fmt(x)}" cy="${fmt(DOT.m + r * DOT.sy)}" r="1.1" fill="#222" stroke="none"/>`;
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}" height="${Hh}" style="display:block;margin:6px auto;max-width:100%;height:auto" role="img" aria-label="입체도형을 그리는 빈 점 격자" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="1" width="${W - 2}" height="${Hh - 2}" rx="5" stroke-width="1.2"/>${dots}${inner}</svg>`;
  };
  // 점 격자 위에 높이표 모양을 그린 정답 그림. ox, oy: 격자점 번호(열 k, 행 r — r 은 짝수)
  const dotFigure = (H, ox = 5, oy = 12, o = {}) => {
    const U = 2 * DOT.sy, O = [DOT.m + 30 * ox, DOT.m + DOT.sy * oy];
    const g = isoParts(o.cells || cellsOf(H), { U, w: 1.1, proj: { O, ex: [DOT.sx, DOT.sy], ed: [DOT.sx, -DOT.sy], ez: [0, U] } });
    const nx = colsOf(H), nd = rowsOf(H), lab = o.labels === false ? "" : tx(O[0] - 8, O[1] + DOT.sy * (nx) + 8, "앞", 12) + tx(O[0] + 15 * (nx + nd) + 8, O[1] + DOT.sy * (nx - nd) + 8, "옆", 12);
    return dotPaper(o.W || 332, o.Hh || 176, g.body + lab + (o.extra || ""));
  };

  // ================= PDF 36~40쪽 (인쇄 39~43쪽) =================
  const meta = (pdf, section, label, group, name) => ({ unit: 3, pdfPage: pdf, printedPage: pdf + 3, label, section, group, name });
  const G4 = "개념탐구 4 여러 가지 문제", G5 = "개념탐구 5 색칠된 면의 개수 ①", G6 = "개념탐구 6 색칠된 면의 개수 ②";
  const held = (m, text, why) => ({ ...m, prompt: p(text), answer: "", solution: "", hold: true, holdReason: why });

  // 면의 수별 개수 표(0~5). vals 가 없으면 빈 표
  const faceTable = (vals, o = {}) => {
    const th = `style="border:1.2px solid #222;padding:4px 0;width:38px;text-align:center;font-weight:400"`;
    const td = `style="border:1.2px solid #222;padding:4px 0;width:38px;height:28px;text-align:center"`;
    return `<table style="border-collapse:collapse;margin:8px auto;font-size:15px"><tr>${[0, 1, 2, 3, 4, 5].map(n => `<th ${th}>${n}</th>`).join("")}</tr><tr>${[0, 1, 2, 3, 4, 5].map(n => `<td ${td}>${vals ? vals[n] : ""}</td>`).join("")}</tr></table>`;
  };
  const tableAns = v => `0면 ${v[0]}개, 1면 ${v[1]}개, 2면 ${v[2]}개, 3면 ${v[3]}개, 4면 ${v[4]}개, 5면 ${v[5]}개`;
  const sumCheck = (v, n) => `${v.filter(x => x > 0).join("+")}=${n}`;

  // 칠해진 면의 수별 개수(바닥 면 포함). H: 행 배열(0 = 쌓기나무 없음)
  const gridH = rows => { const m = {}; rows.forEach((r, i) => r.forEach((v, j) => { if (v) m[i + "," + j] = v; })); return m; };
  const paintCount = rows => {
    const m = gridH(rows), cnt = [0, 0, 0, 0, 0, 0, 0]; let tot = 0;
    rows.forEach((r, i) => r.forEach((h, j) => { for (let z = 0; z < h; z++) { let f = (z === h - 1 ? 1 : 0) + (z === 0 ? 1 : 0); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { if ((m[(i + a) + "," + (j + b)] || 0) <= z) f++; }); cnt[f]++; tot += f; } }));
    return { cnt: cnt.slice(0, 6), tot };
  };

  // ---------- 비스듬히 그린 정육면체(원본 36쪽 ⑥, ⑦) ----------
  // 앞면 4×4, 윗면·오른쪽 옆면은 뒤쪽 위로 비스듬히. dark: {front:[[열,행]], top:[[열,앞에서부터 줄]], right:[[앞에서부터 칸,행]]}
  const obliqueCube = (o = {}) => {
    const n = 4, w = 34, h = 32, dx = 17, dy = -16, x0 = 22, y0 = 22 + n * 16, DK = "#4a4a4a";
    let b = "";
    const quad = (pts, fill) => `<path d="M${pts.map(q => fmt(q[0]) + " " + fmt(q[1])).join("L")}Z" fill="${fill}" stroke="${INK}" stroke-width="1"/>`;
    const dk = (set, c, r) => set && set.some(a => a[0] === c && a[1] === r);
    for (let c = 0; c < n; c++) for (let r = 0; r < n; r++) b += quad([[x0 + c * w, y0 + r * h], [x0 + (c + 1) * w, y0 + r * h], [x0 + (c + 1) * w, y0 + (r + 1) * h], [x0 + c * w, y0 + (r + 1) * h]], dk(o.front, c, r) ? DK : "#fff");
    for (let d = 0; d < n; d++) for (let c = 0; c < n; c++) { const X = x0 + c * w + d * dx, Y = y0 + d * dy; b += quad([[X, Y], [X + w, Y], [X + w + dx, Y + dy], [X + dx, Y + dy]], dk(o.top, c, d) ? DK : "#fff"); }
    for (let k = 0; k < n; k++) for (let r = 0; r < n; r++) { const X = x0 + n * w + k * dx, Y = y0 + r * h + k * dy; b += quad([[X, Y], [X + dx, Y + dy], [X + dx, Y + dy + h], [X, Y + h]], dk(o.right, k, r) ? DK : "#fff"); }
    b += `<path d="M${x0} ${y0}H${x0 + n * w}V${y0 + n * h}H${x0}Z" stroke-width="1.8"/><path d="M${x0} ${y0}L${x0 + dx * n} ${y0 + dy * n}H${x0 + n * w + dx * n}L${x0 + n * w} ${y0}M${x0 + n * w + dx * n} ${y0 + dy * n}V${y0 + n * h + dy * n}L${x0 + n * w} ${y0 + n * h}" stroke-width="1.8"/>`;
    let extra = "";
    if (o.pts) {
      const P = { ㄱ: [x0, y0], ㄴ: [x0 + n * w + n * dx, y0 + n * dy], ㄷ: [x0 + n * w, y0 + n * h] };
      extra += `<path d="M${P.ㄱ.join(" ")}L${P.ㄷ.join(" ")}L${P.ㄴ.join(" ")}Z" stroke-width="2"/>`;
      [["ㄱ", -12, -2], ["ㄴ", 12, -2], ["ㄷ", 4, 14]].forEach(([t, ox, oy]) => { const q = P[t]; extra += `<circle cx="${q[0]}" cy="${q[1]}" r="3" fill="#111"/>` + tx(q[0] + ox, q[1] + oy, t, 14); });
    }
    const W = x0 + n * w + n * dx + 26, H = y0 + n * h + 26;
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${Math.round(W * 1.25)}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${o.aria || "작은 정육면체 64개로 쌓은 정육면체"}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${b}${extra}</svg>`;
  };

  // 평면 ㄱ,ㄴ,ㄷ 이 지나는 칸 세기(검산용으로 쓰던 계산을 그대로 두어 정답 그림을 만든다)
  const cutCells = (dims, A, B, C) => {
    const u = [0, 1, 2].map(i => B[i] - A[i]), v = [0, 1, 2].map(i => C[i] - A[i]);
    const nn = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const f = q => nn[0] * (q[0] - A[0]) + nn[1] * (q[1] - A[1]) + nn[2] * (q[2] - A[2]);
    const out = [];
    for (let i = 0; i < dims[0]; i++) for (let j = 0; j < dims[1]; j++) for (let k = 0; k < dims[2]; k++) {
      const vals = []; for (let a = 0; a < 2; a++) for (let b2 = 0; b2 < 2; b2++) for (let c = 0; c < 2; c++) vals.push(f([i + a, j + b2, k + c]));
      if (Math.min(...vals) < 0 && Math.max(...vals) > 0) out.push([i, j, k]);
    }
    return out;
  };

  // ================= PDF 36쪽 (인쇄 39쪽) · Mission ① ~ ⑧ =================
  {
    const T = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [1, 1, 0]];
    R["6-2i-u3-p36-mission-1"] = {
      ...meta(36, "mission", "Mission 1", G4, "ㅗ 모양 쌓기나무에 1개를 더 쌓은 모양의 수"),
      similarOf: "6-2s-u3-t42",
      prompt: p("다음 모양에 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가요? (단, 뒤집을 수는 없고, 돌려서 모양이 같으면 한 가지로 셉니다.)") + isoFig(null, { cells: T, U: 30, max: 190, aria: "쌓기나무 4개로 만든 모양" }),
      answer: "12가지",
      solution: p(`풀이 기준: 그림은 쌓기나무 4개로 만든 모양이고, 바닥에 놓은 채 돌리는 것만 같은 모양으로 봅니다. 쌓기나무를 하나 더 놓을 수 있는 자리는 바닥 옆 자리와 쌓기나무 위 자리입니다.`)
        + p(`바닥 옆에 붙이는 자리는 한 줄의 양 끝 2곳, 한 줄의 앞쪽 3곳, 튀어나온 칸 양옆 2곳, 튀어나온 칸 뒤 1곳으로 ${eq("2+3+2+1=8")}(곳)이고, 뒤집을 수 없으므로 모두 서로 다른 모양입니다.`)
        + p(`쌓기나무 위에 쌓는 자리는 4개 쌓기나무 위의 4곳이고 역시 모두 서로 다릅니다.`)
        + p(`모두 ${eq("8+4=12")}(가지)입니다.`)
    };
  }
  R["6-2i-u3-p36-mission-2"] = held(meta(36, "mission", "Mission 2", G4, "쌓기나무 4개로 만든 모양에 1개를 더 쌓은 모양의 수"),
    "다음 그림과 같이 쌓기나무 4개로 만든 모양에 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 모양은 모두 몇 가지인지 구하여라. (단, 뒤집을 수 없고 돌려서 모양이 같으면 한 가지로 센다.)",
    "흐린 사진 그림에서 쌓기나무 4개의 위치(앞뒤 칸)를 하나로 읽을 수 없고, 은행의 비슷한 유형은 쌓는 자리 조건이 달라 연결하지 못함");
  R["6-2i-u3-p36-mission-3"] = { ...meta(36, "mission", "Mission 3", G4, "네 점을 지나는 평면으로 자를 때 잘린 쌓기나무의 개수"), copyOf: "6-2s-u3-t34", similarOf: "6-2-u3-e4-example-2" };
  R["6-2i-u3-p36-mission-4"] = { ...meta(36, "mission", "Mission 4", G4, "네 점을 지나는 평면으로 자른 직육면체의 잘린 쌓기나무 개수"), copyOf: "6-2s-u3-t40", similarOf: "6-2-u3-e4-mission-2" };
  R["6-2i-u3-p36-mission-5"] = { ...meta(36, "mission", "Mission 5", G4, "세 점 A, B, C를 지나는 평면으로 자른 쌓기나무 개수"), copyOf: "6-2s-u3-t38", similarOf: "6-2-u3-e4-mission-2" };
  {
    // ⑥ 64개 정육면체 ㄱ, ㄴ, ㄷ  (ㄱ = 앞면 위 왼쪽, ㄷ = 앞면 아래 오른쪽, ㄴ = 뒷면 위 오른쪽)
    const cells = cutCells([4, 4, 4], [0, 0, 4], [4, 0, 0], [4, 4, 4]);
    const layer = k => cells.filter(c => c[2] === k);
    const grids = [3, 2, 1, 0].map(k => cap(gridSvg(4, 4, layer(k).map(c => [c[0], 3 - c[1]]), { cell: 28, aria: `${k + 1}층의 위에서 본 모양` }), `${k + 1}층`));
    const empty = [3, 2, 1, 0].map(k => cap(gridSvg(4, 4, [], { cell: 28, solid: true, aria: `${k + 1}층 빈 칸` }), `${k + 1}층`));
    R["6-2i-u3-p36-mission-6"] = {
      ...meta(36, "mission", "Mission 6", G4, "정육면체를 평면으로 자른 단면의 층별 모양과 잘린 쌓기나무의 개수"),
      similarOf: "6-2-u3-e4-mission-3-1",
      prompt: p("쌓기나무 64개로 만든 정육면체를 꼭짓점 ㄱ, ㄴ, ㄷ을 통과하는 평면으로 잘랐다. 단면의 위에서 본 모양을 각 층별로 나타내고, 잘린 쌓기나무의 개수를 구하세요.") + obliqueCube({ pts: true, aria: "쌓기나무 64개로 만든 정육면체와 세 꼭짓점 ㄱ, ㄴ, ㄷ" }) + row(empty, 12),
      answer: "16개",
      answerVisual: row(grids, 12),
      solution: p(`풀이 기준: 정육면체는 한 모서리에 쌓기나무 4개씩 쌓은 것이고, ㄱ은 앞면 위 왼쪽, ㄷ은 앞면 아래 오른쪽, ㄴ은 뒷면 위 오른쪽 꼭짓점입니다. 평면이 지나가는 칸을 층마다 위에서 본 모양에 칠합니다.`)
        + p(`윗층부터 4층에서 ${eq("7")}개, 3층에서 ${eq("5")}개, 2층에서 ${eq("3")}개, 1층에서 ${eq("1")}개가 잘립니다.`)
        + p(`모두 ${eq("7+5+3+1=16")}(개)입니다.`)
    };
  }
  {
    // ⑦ 구멍 뚫기 (앞면 4×4, 윗면, 오른쪽 옆면의 색칠한 칸)
    const front = [[2, 1], [1, 2], [2, 3]], top = [[0, 2], [1, 2], [2, 2]], right = [[2, 1], [3, 1], [1, 3]];
    const set = new Set();
    front.forEach(([c, r]) => { for (let d = 0; d < 4; d++) set.add([c, d, r].join()); });
    top.forEach(([c, d]) => { for (let r = 0; r < 4; r++) set.add([c, d, r].join()); });
    right.forEach(([k, r]) => { for (let c = 0; c < 4; c++) set.add([c, k, r].join()); });
    const perRow = [0, 1, 2, 3].map(r => [...set].filter(s => Number(s.split(",")[2]) === r).length);
    R["6-2i-u3-p36-mission-7"] = {
      ...meta(36, "mission", "Mission 7", G4, "색칠한 면에서 반대편까지 구멍을 뚫을 때 구멍이 뚫리는 쌓기나무의 개수"),
      similarOf: "6-2s-u3-practice-66-original",
      prompt: p("오른쪽 그림과 같이 64개의 작은 정육면체를 쌓았다. 색칠한 면을 송곳으로 반대편까지 수직으로 구멍을 뚫었을 때, 구멍이 뚫리는 작은 정육면체는 모두 몇 개인가요?") + obliqueCube({ front, top, right, aria: "작은 정육면체 64개로 쌓은 정육면체와 색칠한 칸" }),
      answer: `${set.size}개`,
      solution: p(`풀이 기준: 정육면체는 한 모서리에 작은 정육면체 4개씩 쌓은 것이고, 색칠한 칸마다 그 칸에서 반대편까지 한 줄(4개)의 작은 정육면체에 구멍이 뚫립니다. 앞면 3칸, 윗면 3칸, 오른쪽 옆면 3칸이 색칠되어 있습니다.`)
        + p(`각 면의 색칠한 칸에서 뚫리는 줄은 ${eq("3×4=12")}(개)씩이고, 줄끼리 겹치는 작은 정육면체는 한 번만 세어야 합니다.`)
        + p(`층별로 세어 보면 윗층부터 ${perRow.join("개, ")}개이므로 모두 ${eq(perRow.join("+") + "=" + set.size)}(개)입니다.`)
    };
  }
  R["6-2i-u3-p36-mission-8"] = held(meta(36, "mission", "Mission 8", G4, "색칠된 부분의 쌓기나무를 반대편까지 빼고 남은 쌓기나무의 개수"),
    "쌓기나무를 여러 개 쌓아서 오른쪽 모양과 같이 직육면체 모양을 만들었다. 직육면체에서 색칠된 부분의 쌓기나무를 반대편까지 모두 뺀다면 남아 있는 쌓기나무는 모두 몇 개인가?",
    "흐린 사진 그림에서 직육면체의 가로·세로·높이 칸 수와 색칠한 칸의 위치를 하나로 읽을 수 없음(은행 유형은 색칠 모양이 다름)");

  // ================= PDF 37쪽 (인쇄 40쪽) · 개념탐구 5, 예제 5-1 ~ 5-4 =================
  const paintItem = (key, m, intro, H, o) => {
    const r = paintCount(H), v = r.cnt;
    R[key] = {
      ...m, similarOf: o.sim,
      prompt: p(intro) + o.fig + faceTable(null),
      answer: tableAns(v),
      answerVisual: faceTable(v),
      solution: o.sol(v)
    };
  };
  paintItem("6-2i-u3-p37-exploration-5", meta(37, "exploration", "개념탐구 5", G5, "직육면체로 쌓은 쌓기나무의 색칠된 면의 수별 개수"),
    "쌓기나무 16개를 이용하여 다음과 같은 직육면체 모양의 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]],
    { sim: "6-2-u3-e3-exploration", fig: isoFig([[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]], { U: 26, max: 220, aria: "쌓기나무 16개로 만든 직육면체" }),
      sol: v => p(`풀이 기준: 가로 4개, 세로 4개, 높이 1개로 쌓은 것이고, 쌓기나무 1개의 위와 아래가 모두 칠해집니다.`) + p(`네 모퉁이 4개는 위·아래와 옆 2면이 칠해져 4면, 모서리의 가운데 8개는 위·아래와 옆 1면이 칠해져 3면, 안쪽 4개는 위·아래 2면만 칠해집니다.`) + p(`0면·1면·5면은 없으므로 ${eq(sumCheck(v, 16))}(개)입니다.`) });
  paintItem("6-2i-u3-p37-example-5-1", meta(37, "example", "예제 5-1", G5, "2×2×2 정육면체의 색칠된 면의 수별 개수"),
    "쌓기나무를 이용하여 다음과 같은 정육면체 모양의 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    [[2, 2], [2, 2]],
    { sim: "6-2-u3-e3-mission-1", fig: isoFig([[2, 2], [2, 2]], { U: 40, max: 170, aria: "쌓기나무 8개로 만든 정육면체" }),
      sol: v => p(`풀이 기준: 한 모서리에 쌓기나무 2개씩 쌓은 정육면체입니다.`) + p(`쌓기나무 8개가 모두 꼭짓점 자리에 있어서 위(또는 아래)와 옆 2면, 모두 3면이 칠해집니다. 따라서 3면이 칠해진 쌓기나무가 ${eq("8")}개입니다.`) });
  paintItem("6-2i-u3-p37-example-5-2", meta(37, "example", "예제 5-2", G5, "3×3×3 정육면체의 색칠된 면의 수별 개수"),
    "쌓기나무를 이용하여 다음과 같은 정육면체 모양의 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    [[3, 3, 3], [3, 3, 3], [3, 3, 3]],
    { sim: "6-2-u3-e3-mission-1", fig: isoFig([[3, 3, 3], [3, 3, 3], [3, 3, 3]], { U: 30, max: 190, aria: "쌓기나무 27개로 만든 정육면체" }),
      sol: v => p(`풀이 기준: 한 모서리에 쌓기나무 3개씩 쌓은 정육면체이고, 바닥 면도 칠합니다.`) + p(`맨 위층과 맨 아래층은 같습니다. 꼭짓점 4개는 3면, 모서리 가운데 4개는 2면, 가운데 1개는 1면이 칠해집니다. 가운데층은 꼭짓점 자리 4개가 2면, 모서리 가운데 4개가 1면, 한가운데 1개는 0면입니다.`)
        + p(`0면: ${eq("1")}개, 1면: ${eq("1+4+1=6")}(개), 2면: ${eq("4+4+4=12")}(개), 3면: ${eq("4+4=8")}(개)이고, 합은 ${eq(sumCheck(v, 27))}(개)입니다.`) });
  paintItem("6-2i-u3-p37-example-5-3", meta(37, "example", "예제 5-3", G5, "계단 모양으로 쌓은 쌓기나무 14개의 색칠된 면의 수별 개수"),
    "쌓기나무 14개로 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    [[1, 1, 1], [1, 2, 2], [1, 2, 3]],
    { sim: "6-2-u3-e3-exploration", fig: isoFig([[1, 1, 1], [1, 2, 2], [1, 2, 3]], { U: 30, max: 200, aria: "쌓기나무 14개로 계단 모양으로 쌓은 모양" }),
      sol: v => p(`풀이 기준: 1층 9개, 2층 4개, 3층 1개를 쌓은 것이고, 2층 4개와 3층 1개는 가장 뒤쪽 모퉁이에 맞추어 쌓았습니다.`)
        + p(`위에서 보이는 면, 바닥 면, 옆으로 드러난 면을 쌓기나무마다 세어 칠해진 면의 수별로 모으면 1면 ${eq(String(v[1]))}개, 2면 ${eq(String(v[2]))}개, 3면 ${eq(String(v[3]))}개, 4면 ${eq(String(v[4]))}개, 5면 ${eq(String(v[5]))}개입니다.`)
        + p(`합은 ${eq(sumCheck(v, 14))}(개)입니다.`) });
  R["6-2i-u3-p37-example-5-4"] = held(meta(37, "example", "예제 5-4", G5, "위에서 본 모양이 주어진 쌓기나무 18개의 색칠된 면의 수별 개수"),
    "쌓기나무 18개로 다음과 같은 모양을 만든 후, 위에서 본 모양이 그림과 같다. 이 입체도형을 바닥 면을 포함한 모든 겉면에 색칠하였을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    "위에서 본 모양(13칸)에 수가 적혀 있지 않고, 사진에서 각 칸의 높이가 하나로 읽히지 않음");

  // ================= PDF 38쪽 (인쇄 41쪽) · Mission ① ~ ⑥ =================
  R["6-2i-u3-p38-mission-1"] = held(meta(38, "mission", "Mission 1", G5, "직육면체로 쌓은 쌓기나무의 색칠된 면의 수별 개수"),
    "다음 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥 면을 포함한 모든 면에 초록색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈칸에 알맞은 수를 써넣어라.",
    "흐린 사진 그림에서 옆면(오른쪽)의 쌓기나무 칸 수와 윗면 줄 수를 하나로 셀 수 없음");
  paintItem("6-2i-u3-p38-mission-2", meta(38, "mission", "Mission 2", G5, "6×6×6 정육면체의 색칠된 면의 수별 개수"),
    "쌓기나무를 이용하여 다음과 같은 정육면체 모양의 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    Array.from({ length: 6 }, () => Array(6).fill(6)),
    { sim: "6-2-u3-e3-mission-1", fig: isoFig(Array.from({ length: 6 }, () => Array(6).fill(6)), { U: 16, max: 220, w: 0.8, aria: "쌓기나무 216개로 만든 정육면체" }),
      sol: v => p(`풀이 기준: 한 모서리에 쌓기나무 6개씩 쌓은 정육면체이고, 바닥 면도 칠합니다.`)
        + p(`3면이 칠해진 쌓기나무는 꼭짓점 자리의 ${eq("8")}개, 2면은 모서리마다 꼭짓점을 뺀 ${eq("6-2=4")}(개)씩 12모서리라서 ${eq("4×12=48")}(개), 1면은 면마다 가장자리를 뺀 ${eq("4×4=16")}(개)씩 6면이라서 ${eq("16×6=96")}(개), 0면은 안쪽의 ${eq("4×4×4=64")}(개)입니다.`)
        + p(`합은 ${eq("64+96+48+8=216")}(개)이고 ${eq("6×6×6=216")}(개)와 같습니다.`) });
  R["6-2i-u3-p38-mission-3"] = held(meta(38, "mission", "Mission 3", G5, "쌓기나무 107개 모양에서 세 면이 칠해진 쌓기나무의 개수"),
    "쌓기나무 107개로 만든 모양을, 바닥 면을 포함한 모든 겉면에 페인트를 칠한 후 쌓기나무를 한 개씩 떼어 놓았다. 세 면에 페인트가 칠해진 쌓기나무는 모두 몇 개인가?",
    "사진 그림에서 아래층과 위층의 가로·세로 칸 수와 위층이 놓인 자리를 하나로 읽을 수 없음");
  R["6-2i-u3-p38-mission-4"] = held(meta(38, "mission", "Mission 4", G5, "쌓기나무 9개로 만든 모양의 색칠된 면의 수별 개수"),
    "쌓기나무 9개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    "어두운 사진 그림에서 쌓기나무 9개의 층별 위치(앞뒤)를 하나로 읽을 수 없음");
  {
    const H = [[1, 1, 1, 1, 1], [1, 2, 2, 2, 1], [1, 2, 3, 2, 1], [1, 2, 2, 2, 1], [1, 1, 1, 1, 1]];
    paintItem("6-2i-u3-p38-mission-5", meta(38, "mission", "Mission 5", G5, "5·3·1 모양으로 쌓은 쌓기나무 35개의 색칠된 면의 수별 개수"),
      "쌓기나무 35개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
      H,
      { sim: "6-2-u3-e3-exploration", fig: isoFig(H, { U: 22, max: 210, aria: "쌓기나무 35개로 3층으로 쌓은 모양" }),
        sol: v => p(`풀이 기준: 1층 25개(5×5), 2층 9개(3×3), 3층 1개를 가운데에 맞추어 쌓은 모양입니다.`)
          + p(`쌓기나무마다 위·아래(바닥) 면과 옆으로 드러난 면의 수를 세어 칠해진 면의 수별로 모으면 0면 ${eq(String(v[0]))}개, 1면 ${eq(String(v[1]))}개, 2면 ${eq(String(v[2]))}개, 3면 ${eq(String(v[3]))}개, 4면 ${eq(String(v[4]))}개, 5면 ${eq(String(v[5]))}개입니다.`)
          + p(`합은 ${eq(sumCheck(v, 35))}(개)입니다.`) });
  }
  {
    const Hs = Array.from({ length: 7 }, (_, r) => Array.from({ length: 7 }, (_, c) => 7 - Math.max(r, c)));
    const res = paintCount(Hs);
    R["6-2i-u3-p38-mission-6"] = {
      ...meta(38, "mission", "Mission 6", G5, "쌓기나무 140개로 쌓은 계단 모양의 겉면에 붙이는 색종이의 수"),
      similarOf: "6-2-u3-e3-mission-6-1",
      prompt: p("오른쪽 그림의 도형은 정육면체 모양의 똑같은 상자 140개를 붙여서 만들었다. 이 도형 겉면의 각 면마다 색종이를 한 장씩 붙이는데, 바닥에 수직인 면에는 빨간 색종이를 붙이고, 바닥과 평행인 면(바닥 면 포함)에는 파란 색종이를 붙였다. 빨간 색종이와 파란 색종이를 각각 몇 장씩 사용했는지 구하여라.") + isoFig(Hs, { U: 11, max: 240, w: 0.7, aria: "상자 140개를 계단 모양으로 쌓은 도형" }),
      answer: `빨간 색종이 ${res.tot - 98}장, 파란 색종이 98장`,
      solution: p(`풀이 기준: 맨 아래층부터 ${eq("7×7")}, ${eq("6×6")}, … , ${eq("1×1")}(개)씩 쌓은 7층 모양입니다. (${eq("49+36+25+16+9+4+1=140")})`)
        + p(`파란 색종이(바닥과 평행한 면): 위에서 보이는 면의 수는 맨 아래층의 ${eq("7×7=49")}(장)이고, 바닥 면도 ${eq("49")}장이므로 ${eq("49+49=98")}(장)입니다.`)
        + p(`빨간 색종이(바닥에 수직인 면): 각 층의 옆면은 그 층 둘레의 칸 수와 같습니다. 7×7층은 ${eq("7×4=28")}, 6×6층은 ${eq("6×4=24")}, 5×5층은 ${eq("20")}, 4×4층은 ${eq("16")}, 3×3층은 ${eq("12")}, 2×2층은 ${eq("8")}, 1×1층은 ${eq("4")}이므로 ${eq("28+24+20+16+12+8+4=" + (res.tot - 98))}(장)입니다.`)
    };
  }

  // ================= PDF 39쪽 (인쇄 42쪽) · 개념탐구 6, 예제 6-1 ~ 6-4 =================
  R["6-2i-u3-p39-exploration-6"] = held(meta(39, "exploration", "개념탐구 6", G6, "쌓기나무 18개를 붙이는 양면테이프의 수"),
    "수아는 쌓기나무 18개로 오른쪽과 같은 모양을 만들었다. 모양을 고정하기 위해 쌓기나무의 두 면이 맞닿는 부분에 양면테이프를 한 장씩 붙이려고 한다. 양면테이프는 모두 몇 장 필요한가?",
    "사진 그림에서 가려진 쌓기나무 18개의 층별 위치를 하나로 읽을 수 없음");
  R["6-2i-u3-p39-example-6-1"] = held(meta(39, "example", "예제 6-1", G6, "위에서 본 그림에서 다른 2개와 맞닿은 쌓기나무의 수"),
    "오른쪽 그림은 쌓기나무 11개를 붙여서 만든 입체도형을 위에서 본 그림이다. 이때, 각 쌓기나무 중 다른 2개의 쌓기나무와 맞닿아 있는 것은 모두 몇 개인가? 또, 바닥 면을 포함한 모든 겉면에 색칠하였을 때 □ 안에 색칠된 면의 수를 각각 써넣어라.",
    "위에서 본 그림에 쌓은 수가 적혀 있지 않고 계단 모양 윤곽만 있어 층 구조를 하나로 정할 수 없음");
  R["6-2i-u3-p39-example-6-2"] = held(meta(39, "example", "예제 6-2", G6, "쌓기나무 11개 입체도형의 색칠된 면의 수별 개수"),
    "11개의 쌓기나무를 이용하여 다음과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    "사진 그림에서 뒤쪽 쌓기나무의 높이를 하나로 읽을 수 없음");
  paintItem("6-2i-u3-p39-example-6-3", meta(39, "example", "예제 6-3", G6, "위에서 본 모양에 수를 쓴 쌓기나무의 색칠된 면의 수별 개수"),
    "다음 그림은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양으로, 각 칸의 숫자는 그 칸에 쌓아 올린 쌓기나무의 개수이다. 이 쌓기나무 모양의 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    [[3, 4, 2, 1], [5, 3, 2, 0], [2, 0, 3, 0]],
    { sim: "6-2-u3-e3-mission-2", fig: row([numTable([[3, 4, 2, 1], [5, 3, 2, null], [2, null, 3, null]], { cell: 30, aria: "위에서 본 모양에 쌓은 개수를 쓴 그림" })]),
      sol: v => p(`풀이 기준: 바닥 면을 포함한 모든 겉면(가운데 빈 칸 쪽 옆면 포함)을 칠하고, 쌓기나무끼리 맞닿은 면은 칠하지 않습니다. 쌓기나무는 ${eq("3+4+2+1+5+3+2+2+3=25")}(개)입니다.`)
        + p(`쌓기나무마다 위·아래(바닥) 면과 옆으로 드러난 면의 수를 세어 칠해진 면의 수별로 모으면 1면 ${eq(String(v[1]))}개, 2면 ${eq(String(v[2]))}개, 3면 ${eq(String(v[3]))}개, 4면 ${eq(String(v[4]))}개, 5면 ${eq(String(v[5]))}개입니다.`)
        + p(`합은 ${eq(sumCheck(v, 25))}(개)입니다.`) });
  R["6-2i-u3-p39-example-6-4"] = held(meta(39, "example", "예제 6-4", G6, "쌓기나무 20개로 만든 계단 모양의 색칠된 면의 수별 개수"),
    "20개의 쌓기나무를 이용하여 다음과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    "사진 그림에서 가려진 쌓기나무 20개의 층별 위치를 하나로 읽을 수 없음");

  // ================= PDF 40쪽 (인쇄 43쪽) · Mission ① ~ ⑥ =================
  R["6-2i-u3-p40-mission-1"] = held(meta(40, "mission", "Mission 1", G6, "쌓기나무 11개 입체도형의 색칠된 면의 수별 개수"),
    "11개의 쌓기나무를 이용하여 오른쪽과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    "사진 그림에서 가려진 쌓기나무의 층별 위치를 하나로 읽을 수 없음");
  {
    const T2 = [[4, null, null], [6, 5, 4], [3, 3, null], [1, null, null]];
    const res = paintCount([[4, 0, 0], [6, 5, 4], [3, 3, 0], [1, 0, 0]]);
    R["6-2i-u3-p40-mission-2"] = {
      ...meta(40, "mission", "Mission 2", G6, "쌓은 쌓기나무의 겉면에 칠한 페인트 면의 넓이"),
      similarOf: "6-2s-u3-t30",
      prompt: p("한 모서리가 1cm인 정육면체 모양의 쌓기나무를 사용하여 □ 안에 있는 수만큼 쌓기나무를 쌓았다. 쌓기나무로 쌓은 모양의 겉면에 페인트를 칠했다면 페인트를 칠한 면의 넓이는 모두 얼마인가요? (단, 바닥에 닿는 면도 페인트를 칠한다.)") + row([numTable(T2, { cell: 34, font: 17, aria: "칸마다 쌓은 쌓기나무의 수를 쓴 그림" })]),
      answer: `${res.tot}cm²`,
      solution: p(`풀이 기준: 쌓기나무의 한 면의 넓이는 ${eq("1×1=1")}(cm²)이므로 칠한 면의 수가 넓이(cm²)와 같고, 쌓기나무끼리 맞닿은 면은 칠하지 않습니다.`)
        + p(`위에서 본 칸이 7칸이므로 위에서 보이는 면 7개, 바닥 면 7개로 ${eq("7+7=14")}(개)입니다.`)
        + p(`옆면은 쌓기나무 ${eq("4+6+5+4+3+3+1=26")}(개)의 옆면 ${eq("26×4=104")}(개)에서 이웃한 두 칸이 맞닿은 면을 뺍니다. 맞닿은 면은 이웃한 칸의 낮은 쪽 높이만큼이므로 ${eq("4+5+4+3+3+3+1=23")}(곳)이고, 면 ${eq("23×2=46")}(개)를 빼면 ${eq("104-46=58")}(개)입니다.`)
        + p(`칠한 면은 모두 ${eq("14+58=" + res.tot)}(개)이므로 넓이는 ${eq(res.tot + "cm²")}입니다.`)
    };
  }
  {
    const T3 = [[null, 3, 4, null], [3, 4, 4, 3], [2, 1, 3, 3], [null, 3, null, null]];
    const rows = [[0, 3, 4, 0], [3, 4, 4, 3], [2, 1, 3, 3], [0, 3, 0, 0]];
    const res = paintCount(rows), v = res.cnt;
    R["6-2i-u3-p40-mission-3"] = {
      ...meta(40, "mission", "Mission 3", G6, "페인트를 칠한 쌓기나무를 떼어 낼 때 3개의 면이 칠해진 쌓기나무의 개수"),
      similarOf: "6-2-u3-e3-mission-2",
      prompt: p("각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 바닥 면을 포함한 모든 겉면에 페인트를 칠한 후 쌓기나무를 한 개씩 떼어 놓았다. 3개의 면에 페인트가 칠해진 쌓기나무는 모두 몇 개인가요? 또, 표의 각 칸에 알맞은 수를 써넣어라.") + row([numTable(T3, { cell: 34, font: 17, aria: "칸마다 쌓은 쌓기나무의 수를 쓴 그림" })]) + faceTable(null),
      answer: `3개의 면이 칠해진 쌓기나무 ${v[3]}개 / ${tableAns(v)}`,
      answerVisual: faceTable(v),
      solution: p(`풀이 기준: 바닥 면을 포함한 모든 겉면을 칠하고, 쌓기나무끼리 맞닿은 면은 칠하지 않습니다. 쌓기나무는 ${eq("3+4+3+4+4+3+2+1+3+3+3=33")}(개)입니다.`)
        + p(`쌓기나무마다 위·아래(바닥) 면과 옆으로 드러난 면의 수를 세어 칠해진 면의 수별로 모으면 0면 ${eq(String(v[0]))}개, 1면 ${eq(String(v[1]))}개, 2면 ${eq(String(v[2]))}개, 3면 ${eq(String(v[3]))}개, 4면 ${eq(String(v[4]))}개, 5면 ${eq(String(v[5]))}개입니다.`)
        + p(`합은 ${eq(sumCheck(v, 33))}(개)이고, 3개의 면이 칠해진 쌓기나무는 ${eq(String(v[3]))}개입니다.`)
    };
  }
  R["6-2i-u3-p40-mission-4"] = held(meta(40, "mission", "Mission 4", G6, "쌓기나무 10개 입체도형의 색칠된 면의 수별 개수"),
    "10개의 쌓기나무를 이용하여 오른쪽과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    "사진 그림에서 가려진 쌓기나무의 층별 위치를 하나로 읽을 수 없음");
  R["6-2i-u3-p40-mission-5"] = held(meta(40, "mission", "Mission 5", G6, "쌓기나무 17개 입체도형의 색칠된 면의 수별 개수"),
    "17개의 쌓기나무를 이용하여 오른쪽과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    "어두운 사진 그림에서 가려진 쌓기나무의 층별 위치를 하나로 읽을 수 없음");
  R["6-2i-u3-p40-mission-6"] = held(meta(40, "mission", "Mission 6", G6, "쌓기나무 50개로 만든 모양의 색칠된 면의 수별 개수"),
    "쌓기나무 50개로 다음과 같은 모양을 만들었다. 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    "사진 그림에서 안쪽이 비어 있는지와 층별 쌓기나무 위치를 하나로 읽을 수 없음");

  if (window.__U3C_DEV) window.__U3C = { R, paintCount, cutCells };
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-21: 일품 6-2 · 3단원 확인학습 잠금 문항 풀이(2차, 묶음 pr3fixB). pr3.js 가 먼저 실행된 뒤 같은 키를 hold 없이 덮어쓴다.
// 정답은 그림에서 읽은 높이표를 프로그램으로 다시 계산해 두 번 확인했다. 쌓기나무 1개 더 쌓기는 바닥 옆·쌓기나무 위 자리를 모두 세고 위에서 보아 돌려서 같은 것은 한 가지로 센다.
(() => {
  "use strict";
  const R = window.HSE_ILPUM62 = window.HSE_ILPUM62 || {};
  const OUT = {};
  const p = t => `<p>${t}</p>`;


  // ---------- 공통 도우미 ----------
  const ff = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const f1 = v => { const s = (Math.round(v * 10) / 10).toFixed(1); return s.endsWith(".0") ? s.slice(0, -2) : s; };
  const svg = (w, h, label, body, maxw) => `<svg viewBox="0 0 ${f1(w)} ${f1(h)}" style="width:100%;max-width:${maxw || Math.round(w)}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const T = (x, y, t, a, sz, extra) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "middle"}" font-size="${sz || 13}" fill="#222" style="font-family:inherit"${extra || ""}>${t}</text>`;
  const L = (x1, y1, x2, y2, st) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" style="${st || "stroke:#222;stroke-width:1.2px"}"/>`;
  const poly = (pts, st) => `<polygon points="${pts.map(p => f1(p[0]) + "," + f1(p[1])).join(" ")}" style="${st}"/>`;
  const wrapRow = items => `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:6px 14px;margin:6px 0">${items.join("")}</div>`;
  const cap = (txt, inner) => `<div style="text-align:center">${inner}<div style="font-size:14px;margin-top:-2px">${txt}</div></div>`;
  // 위/앞/옆 이름표(회색 상자)
  const tag = txt => `<span style="display:inline-block;background:#888;color:#fff;border-radius:4px;padding:0 8px;font-weight:700;font-size:14px;line-height:22px">${txt}</span>`;
  const tagged = (txt, inner) => `<div style="text-align:center">${tag(txt)}${inner}</div>`;

  // ---------- 평면 칸 그림 ----------
  // rows: 위에서 아래 줄 배열, 각 줄은 칸 값 배열. 값: 0=빈 칸, 1=색칠, 문자열/숫자(>1)=색칠하고 그 글자를 씀, "n"=빈 칸에 글자 없음.
  // opt: cols,rowsN(전체 칸 수; 없으면 rows 크기), cell(한 칸 길이), dash(점선 바탕 칸), fill(색), text(숫자 표시 여부), plain(바탕 점선 없음), frame(바깥 상자)
  function grid(rows, opt) {
    opt = opt || {};
    const R = opt.rowsN || rows.length, C = opt.cols || Math.max(...rows.map(r => r.length)), c = opt.cell || 26;
    const pad = 3, W = C * c + pad * 2, H = R * c + pad * 2, fill = opt.fill || "#b3b3b3";
    let b = "";
    if (opt.dash !== false) {
      for (let i = 0; i <= R; i += 1) b += L(pad, pad + i * c, pad + C * c, pad + i * c, "stroke:#777;stroke-width:.8px;stroke-dasharray:3 2.5");
      for (let j = 0; j <= C; j += 1) b += L(pad + j * c, pad, pad + j * c, pad + R * c, "stroke:#777;stroke-width:.8px;stroke-dasharray:3 2.5");
    }
    rows.forEach((row, i) => row.forEach((v, j) => {
      if (v === 0 || v === "" || v === undefined || v === null) return;
      b += `<rect x="${pad + j * c}" y="${pad + i * c}" width="${c}" height="${c}" style="fill:${fill};stroke:#222;stroke-width:1.2px"/>`;
      if (opt.text) b += T(pad + j * c + c / 2, pad + i * c + c / 2 + 5, v, "middle", Math.round(c * 0.6));
    }));
    return svg(W, H, opt.label || "칸 그림", b, W);
  }
  // 높이 배열(뒤→앞 줄, 왼→오른 칸)에서 세 방향 그림용 칸 값을 만든다
  function viewTop(h) { return h.map(r => r.map(v => (v > 0 ? 1 : 0))); }
  function viewFront(h) { const C = h[0].length, H = Math.max(...h.flat()), out = []; for (let z = H; z >= 1; z -= 1) { const row = []; for (let c = 0; c < C; c += 1) row.push(Math.max(...h.map(r => r[c])) >= z ? 1 : 0); out.push(row); } return out; }
  // 오른쪽 옆에서 볼 때 왼쪽이 앞, 오른쪽이 뒤
  function viewSide(h) { const R = h.length, H = Math.max(...h.flat()), out = []; for (let z = H; z >= 1; z -= 1) { const row = []; for (let r = R - 1; r >= 0; r -= 1) row.push(Math.max(...h[r]) >= z ? 1 : 0); out.push(row); } return out; }

  // ---------- 쌓기나무 입체 그림 (등각) ----------
  // cubes: [행(뒤→앞), 열(왼→오른), 층(0부터)] 목록. 앞(왼쪽 아래)과 옆(오른쪽 아래)에서 본다.
  // opt: s(모서리), color(r,c,z)->"top|left|right" 색 묶음 이름, tags(위·앞·옆 화살표), max(최대 너비), label
  const PAL = {
    n: { top: "#e4e4e4", left: "#b4b4b4", right: "#8a8a8a" },
    lt: { top: "#ffffff", left: "#f1f1f1", right: "#d9d9d9" },
    dk: { top: "#6e6e6e", left: "#4a4a4a", right: "#2c2c2c" },
    gy: { top: "#9a9a9a", left: "#767676", right: "#555555" },
    bk: { top: "#3a3a3a", left: "#1c1c1c", right: "#0a0a0a" }
  };
  function isoCubes(cubes, opt) {
    opt = opt || {};
    const s = opt.s || 26, w = s * (opt.wk || 0.866), hs = s * (opt.hk || 0.5), zs = s * (opt.zk || 1);
    const P = (r, c, z) => [(c - r) * w, (r + c) * hs - z * zs];
    const list = cubes.slice().sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]) || a[2] - b[2]);
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    const upd = p => { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); };
    list.forEach(([r, c, z]) => { upd(P(r, c, z + 1)); upd(P(r + 1, c, z)); upd(P(r, c + 1, z)); upd(P(r + 1, c + 1, z)); upd(P(r + 1, c, z + 1)); upd(P(r + 1, c + 1, z + 1)); upd(P(r, c + 1, z + 1)); });
    const board = opt.board; // [r0,c0,r1,c1] 바닥 판
    if (board) [P(board[0], board[1], 0), P(board[0], board[3], 0), P(board[2], board[3], 0), P(board[2], board[1], 0)].forEach(upd);
    const tg = opt.tags, tgs = tg === true ? "위앞옆" : tg === "front" ? "앞" : tg === "side" ? "옆" : tg === "fs" ? "앞옆" : (tg || "");
    const showTop = tgs.includes("위"), showFront = tgs.includes("앞"), showSide = tgs.includes("옆");
    const padX = tg ? 42 : 8, padT = showTop ? 40 : 8, padB = tg ? 36 : 8;
    const ox = padX - minX, oy = padT - minY;
    const st = "stroke:#222;stroke-width:1px;stroke-linejoin:round;";
    let b = "";
    const mkText = [];
    let mkb = "";
    const sh = p => [p[0] + ox, p[1] + oy];
    if (board) b += poly([P(board[0], board[1], 0), P(board[0], board[3], 0), P(board[2], board[3], 0), P(board[2], board[1], 0)].map(sh), "fill:#f2f2f2;stroke:#777;stroke-width:1px");
    list.forEach(([r, c, z]) => {
      const pal = PAL[(opt.color && opt.color(r, c, z)) || "n"];
      const a = sh(P(r, c, z + 1)), bq = sh(P(r, c + 1, z + 1)), cq = sh(P(r + 1, c + 1, z + 1)), dq = sh(P(r + 1, c, z + 1));
      const c0 = sh(P(r + 1, c + 1, z)), d0 = sh(P(r + 1, c, z)), b0 = sh(P(r, c + 1, z));
      const mk = (opt.marks || []).find(m => m[0] === r && m[1] === c && m[2] === z);
      b += poly([a, bq, cq, dq], `fill:${mk ? "#8a8a8a" : pal.top};${st}`);
      if (mk) { const x = (a[0] + cq[0]) / 2, y = (a[1] + cq[1]) / 2; mkText.push([x, y, mk[3]]); }
      b += poly([dq, cq, c0, d0], `fill:${pal.left};${st}`);
      b += poly([cq, bq, b0, c0], `fill:${pal.right};${st}`);
      if (mk) { mkb += `<circle cx="${f1((a[0] + cq[0]) / 2)}" cy="${f1((a[1] + cq[1]) / 2)}" r="${f1(s * 0.3)}" style="fill:#fff;stroke:#222;stroke-width:1px"/>` + T((a[0] + cq[0]) / 2, (a[1] + cq[1]) / 2 + s * 0.11, mk[3], "middle", s * 0.36); }
    });
    b += mkb;
    const W = maxX - minX + padX * 2 + (opt.padR || 0), H = maxY - minY + padT + padB;
    if (opt.tags) {
      const circ = (x, y, t) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="11" style="fill:#9a9a9a;stroke:#555;stroke-width:1px"/>` + T(x, y + 4.5, t, "middle", 12, ' font-weight="700"');
      const arrow = (x1, y1, x2, y2) => L(x1, y1, x2, y2, "stroke:#222;stroke-width:1.2px;stroke-dasharray:2 2") + `<polygon points="${f1(x2)},${f1(y2)} ${f1(x2 - (x2 - x1) * 0.18 + (y2 - y1) * 0.09)},${f1(y2 - (y2 - y1) * 0.18 - (x2 - x1) * 0.09)} ${f1(x2 - (x2 - x1) * 0.18 - (y2 - y1) * 0.09)},${f1(y2 - (y2 - y1) * 0.18 + (x2 - x1) * 0.09)}" style="fill:#222"/>`;
      const mx = (minX + maxX) / 2 + ox;
      if (showTop) b += circ(mx, 12, "위") + arrow(mx, 24, mx, 36);
      if (showFront) b += circ(12, H - 12, "앞") + arrow(26, H - 20, 44, H - 30);
      if (showSide) b += circ(W - 12, H - 12, "옆") + arrow(W - 26, H - 20, W - 44, H - 30);
    }
    if (opt.extra) b += opt.extra({ P: (r, c, z) => sh(P(r, c, z)), s, W, H });
    return svg(W, H, opt.label || "쌓기나무로 쌓은 모양", b, Math.min(opt.max || 320, W * 1.25));
  }
  const heightsToCubes = h => { const out = []; h.forEach((row, r) => row.forEach((v, c) => { for (let z = 0; z < v; z += 1) out.push([r, c, z]); })); return out; };
  const iso = (h, opt) => isoCubes(heightsToCubes(h), opt);
  // 위·앞·옆에서 본 모양 세 그림(정답용)
  const views = (h, names) => wrapRow((names || ["위", "앞", "옆"]).map(n => {
    const rows = n === "위" ? viewTop(h) : n === "앞" ? viewFront(h) : viewSide(h);
    return tagged(n, grid(rows, { text: false, label: n + "에서 본 모양" }));
  }));
  // 빈 칸 그림 틀(문제용)
  const blank = (n, cols, rows, cell) => tagged(n, grid([], { cols, rowsN: rows, cell, label: n + "에서 본 모양을 그리는 칸" }));
  // 쌓기나무 모양 번호 칸(숫자가 적힌 위에서 본 모양)
  const numgrid = (rows, opt) => grid(rows.map(r => r.map(v => (v ? v : 0))), Object.assign({ text: true, fill: "#bdbdbd", dash: false }, opt || {}));
  // 위에서 본 모양의 숫자(높이)로 바깥 면 수를 센다: 바닥 포함 여부
  const countFaces = (H, bottom) => {
    const R = H.length, C = H[0].length, out = [0, 0, 0, 0, 0, 0, 0];
    const h = (r, c) => (r >= 0 && r < R && c >= 0 && c < C ? H[r][c] : 0);
    for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) for (let z = 0; z < H[r][c]; z += 1) {
      let n = 0;
      if (z === 0 && bottom) n += 1;
      if (z === H[r][c] - 1) n += 1;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { if (h(r + dr, c + dc) <= z) n += 1; });
      out[n] += 1;
    }
    return out;
  };
  const padTop = (rows, n) => { const C = rows[0].length, out = rows.slice(); while (out.length < n) out.unshift(new Array(C).fill(0)); return out; };
  const padLeft = (rows, n) => rows.map(r => r.concat(new Array(Math.max(0, n - r.length)).fill(0)));
  const tbl = (head, body) => `<table style="border-collapse:collapse;margin:8px auto;text-align:center"><tr>${head.map(h => `<td style="border:1px solid #222;width:34px;height:28px">${h}</td>`).join("")}</tr><tr>${body.map(h => `<td style="border:1px solid #222;width:34px;height:28px">${h}</td>`).join("")}</tr></table>`;
  const lattice = (W, H, s) => {
    let b = ""; const w = s * 0.866, hs = s * 0.5, st = "stroke:#555;stroke-width:.8px";
    for (let k = -Math.ceil(H / hs); k * w * 2 < W + H * 2; k += 1) {
      b += L(k * w * 2, 0, k * w * 2 + (H / hs) * w, H, st) + L(k * w * 2, 0, k * w * 2 - (H / hs) * w, H, st);
    }
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;height:auto;display:block;margin:8px auto;border:1px solid #555;border-radius:8px;background:#fff" role="img" aria-label="쌓기나무를 그리는 점 눈금 칸" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="lc"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#lc)">${b}</g></svg>`;
  };


  // ================= 2차 작업(2026-12-16): 보류 문항 재작업용 도우미 =================
  PAL.wh = { top: "#ffffff", left: "#ffffff", right: "#ffffff" };
  PAL.lt2 = { top: "#f6f6f6", left: "#a9a9a9", right: "#8c8c8c" };
  PAL.dk2 = { top: "#6a6a6a", left: "#3c3c3c", right: "#222222" };
  // 직육면체(왼쪽 면 가로 L칸, 오른쪽 면 가로 W칸, 높이 H칸) 등각 그림. 왼쪽 면=앞쪽, 오른쪽 면=옆쪽.
  // o: c(한 칸), fill{top,left,right}, grid(면마다 칸 선, 기본 true), dash(선을 점선으로), shade{top:[[x,y]],left:[[x,위에서 몇째 줄]],right:[[y,위에서 몇째 줄]]},
  //    shadeFill, cut[[[x,y,z],[x,y,z]]...](자른 선), labels[{p,t,dx,dy,dot}], stroke, front(가장 앞 세로 모서리를 굵은 실선으로)
  function box3(L, W, H, o) {
    o = o || {};
    const c = o.c || 28, w = c * 0.866, hs = c * 0.5, s = c;
    const P = (x, y, z) => [(x + y) * w, (x - y) * hs - z * s];
    const fill = Object.assign({ top: "#fff", left: "#fff", right: "#fff" }, o.fill || {});
    const stroke = o.stroke || "#222";
    const dash = o.dash ? "stroke-dasharray:3 2.5;" : "";
    const gridSt = `stroke:${o.gridStroke || stroke};stroke-width:${o.gridW || 0.8}px;${dash}`;
    const edgeSt = `stroke:${stroke};stroke-width:${o.edgeW || 1.4}px;stroke-linejoin:round;${dash}`;
    const pts = [P(0, 0, H), P(L, 0, H), P(L, W, H), P(0, W, H), P(0, 0, 0), P(L, 0, 0), P(L, W, 0)];
    const labels = o.labels || [];
    let minX = Math.min(...pts.map(q => q[0])), maxX = Math.max(...pts.map(q => q[0]));
    let minY = Math.min(...pts.map(q => q[1])), maxY = Math.max(...pts.map(q => q[1]));
    labels.forEach(l => { const q = P(...l.p); minX = Math.min(minX, q[0] + (l.dx || 0) - 12); maxX = Math.max(maxX, q[0] + (l.dx || 0) + 12); minY = Math.min(minY, q[1] + (l.dy || 0) - 14); maxY = Math.max(maxY, q[1] + (l.dy || 0) + 8); });
    const pad = 6, ox = pad - minX, oy = pad - minY;
    const S = (x, y, z) => { const q = P(x, y, z); return [q[0] + ox, q[1] + oy]; };
    let b = "";
    const face = (arr, f) => poly(arr, `fill:${f};${edgeSt}`);
    const sh = o.shade || {}, shf = o.shadeFill || "#6e6e6e";
    // 윗면
    b += face([S(0, 0, H), S(L, 0, H), S(L, W, H), S(0, W, H)], fill.top);
    (sh.top || []).forEach(([x, y]) => { b += poly([S(x, y, H), S(x + 1, y, H), S(x + 1, y + 1, H), S(x, y + 1, H)], `fill:${shf};stroke:none`); });
    // 왼쪽 면
    b += face([S(0, 0, H), S(L, 0, H), S(L, 0, 0), S(0, 0, 0)], fill.left);
    (sh.left || []).forEach(([x, r]) => { b += poly([S(x, 0, H - r), S(x + 1, 0, H - r), S(x + 1, 0, H - r - 1), S(x, 0, H - r - 1)], `fill:${shf};stroke:none`); });
    // 오른쪽 면
    b += face([S(L, 0, H), S(L, W, H), S(L, W, 0), S(L, 0, 0)], fill.right);
    (sh.right || []).forEach(([y, r]) => { b += poly([S(L, y, H - r), S(L, y + 1, H - r), S(L, y + 1, H - r - 1), S(L, y, H - r - 1)], `fill:${shf};stroke:none`); });
    if (o.grid !== false) {
      for (let i = 1; i < L; i += 1) { b += L_(S(i, 0, H), S(i, W, H), gridSt) + L_(S(i, 0, H), S(i, 0, 0), gridSt); }
      for (let j = 1; j < W; j += 1) { b += L_(S(0, j, H), S(L, j, H), gridSt) + L_(S(L, j, H), S(L, j, 0), gridSt); }
      for (let k = 1; k < H; k += 1) { b += L_(S(0, 0, k), S(L, 0, k), gridSt) + L_(S(L, 0, k), S(L, W, k), gridSt); }
    }
    // 겉선 다시 그리기(칸 색 위)
    b += `<polyline points="${[S(0, 0, H), S(L, 0, H), S(L, W, H)].map(q => f1(q[0]) + "," + f1(q[1])).join(" ")}" style="fill:none;${edgeSt}"/>`;
    b += L_(S(L, 0, H), S(L, 0, 0), `stroke:${stroke};stroke-width:${o.frontW || 1.6}px;`);
    (o.cut || []).forEach(([p1, p2]) => { b += L_(S(...p1), S(...p2), `stroke:${o.cutStroke || "#222"};stroke-width:${o.cutW || 1.3}px;`); });
    labels.forEach(l => {
      const q = S(...l.p);
      if (l.dot) b += `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="2.6" style="fill:#111"/>`;
      b += T(q[0] + (l.dx || 0), q[1] + (l.dy || 0), l.t, "middle", l.size || 14);
    });
    const Wd = maxX - minX + pad * 2, Ht = maxY - minY + pad * 2;
    return svg(Wd, Ht, o.label || "쌓기나무로 쌓은 직육면체", b, o.max || Math.round(Wd * 1.1));
  }
  function L_(a, b2, st) { return `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b2[0])}" y2="${f1(b2[1])}" style="${st}"/>`; }

  const E = (no, pdf, name, prompt, answer, solution, extra) => {
    OUT[`6-2i-u3-p${pdf}-practice-${no}`] = Object.assign({ unit: 3, pdfPage: pdf, printedPage: pdf + 6, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, prompt, answer, solution }, extra || {});
  };
  const COPY = (no, pdf, name, copyOf, similarOf) => {
    OUT[`6-2i-u3-p${pdf}-practice-${no}`] = Object.assign({ unit: 3, pdfPage: pdf, printedPage: pdf + 6, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, copyOf }, similarOf ? { similarOf } : {});
  };
  // ---------- 이 파일의 도우미 ----------
  const sumH = H => H.flat().reduce((a, b) => a + b, 0);
  const maxH = H => Math.max(...H.flat());
  const colMax = H => H[0].map((_, c) => Math.max(...H.map(r => r[c])));
  const rowMax = H => H.map(r => Math.max(...r));
  // 칸 모양(0/1 줄 배열)을 n×m 칸 틀의 (r0,c0) 위치에 놓는다. align: 모양을 틀 안에서 맞출 자리
  const place = (shape, rowsN, cols, r0, c0) => { const out = Array.from({ length: rowsN }, () => new Array(cols).fill(0)); shape.forEach((row, i) => row.forEach((v, j) => { if (v) out[r0 + i][c0 + j] = v; })); return out; };
  const gridBox = (rows, cols, rowsN, cell, label, extra) => grid(rows, Object.assign({ cols, rowsN, cell: cell || 26, label }, extra || {}));
  const gridFill = (shape, cols, rowsN, r0, c0, cell, label, extra) => gridBox(place(shape, rowsN, cols, r0, c0), cols, rowsN, cell, label, extra);
  const blankBox = (name, cols, rowsN, cell) => tagged(name, gridBox([], cols, rowsN, cell, name + "에서 본 모양을 그리는 칸"));
  // 위·앞·옆(오른쪽) 정답 그림: n칸 정사각 틀. 위는 틀의 위쪽 왼쪽, 앞·옆은 틀의 아래쪽 왼쪽에 맞춘다
  const viewShapes = H => ({ 위: viewTop(H), 앞: viewFront(H), 옆: viewSide(H) });
  const answerViews = (H, names, cols, rowsN, cell) => {
    const sh = viewShapes(H);
    return wrapRow(names.map(n => {
      const s = sh[n], r0 = n === "위" ? 0 : rowsN - s.length;
      return tagged(n, gridFill(s, cols, rowsN, r0, 0, cell || 26, n + "에서 본 모양"));
    }));
  };
  const blankViews = (names, cols, rowsN, cell) => wrapRow(names.map(n => blankBox(n, cols, rowsN, cell)));
  const textTop = H => { const cells = H.flat().filter(v => v > 0).length; return `쌓기나무가 놓인 ${cells}칸`; };
  const textFront = H => `왼쪽부터 ${colMax(H).join("개, ")}개`;
  const textSide = H => `왼쪽부터 ${viewSideHeights(H).join("개, ")}개`;
  // 오른쪽 옆에서 볼 때 왼쪽이 앞: 앞쪽 줄부터
  const viewSideHeights = H => rowMax(H).slice().reverse();
  // 숫자가 적힌 칸 그림(위에서 본 모양의 칸마다 쌓은 개수). rows: 0 이면 빈 칸. opt.tags {top,right,bottom,left}: 방향 이름표 동그라미, opt.shade: 회색 칸 "행,열" 모음
  const numView = (rows, opt) => {
    opt = opt || {};
    const R = rows.length, C = Math.max(...rows.map(r => r.length)), c = opt.cell || 30, m = 30, W = C * c + m * 2 + 4, Hh = R * c + m * 2 + 4, x0 = m + 2, y0 = m + 2;
    let b = "";
    rows.forEach((row, i) => row.forEach((v, j) => {
      if (v === 0 || v === "" || v === undefined || v === null) return;
      const sh = opt.shade && opt.shade.has(`${i},${j}`);
      b += `<rect x="${x0 + j * c}" y="${y0 + i * c}" width="${c}" height="${c}" style="fill:${sh ? "#b3b3b3" : "#fff"};stroke:#222;stroke-width:1.2px"/>` + T(x0 + j * c + c / 2, y0 + i * c + c / 2 + 6, v, "middle", Math.round(c * 0.58));
    }));
    const circ = (x, y, t) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="11" style="fill:#9a9a9a;stroke:#555;stroke-width:1px"/>` + T(x, y + 4.5, t, "middle", 12, ' font-weight="700"');
    const tg = opt.tags || {};
    if (tg.top) b += circ(x0 + C * c / 2, 13, tg.top);
    if (tg.bottom) b += circ(x0 + C * c / 2, Hh - 13, tg.bottom);
    if (tg.right) b += circ(W - 13, y0 + R * c / 2, tg.right);
    if (tg.left) b += circ(13, y0 + R * c / 2, tg.left);
    return svg(W, Hh, opt.label || "쌓은 개수를 쓴 칸 그림", b, opt.max || W * 1.25);
  };
  // 보이는 면 수(바닥 포함)별 쌓기나무 수: 인덱스 = 칠해진 면의 수
  const paintCounts = (H, bottom) => {
    const R = H.length, C = H[0].length, out = [0, 0, 0, 0, 0, 0, 0];
    const h = (r, c) => (r >= 0 && r < R && c >= 0 && c < C ? H[r][c] : 0);
    for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) for (let z = 0; z < H[r][c]; z += 1) {
      let n = 0;
      if (z === 0 && bottom) n += 1;
      if (z === H[r][c] - 1) n += 1;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { if (h(r + dr, c + dc) <= z) n += 1; });
      out[n] += 1;
    }
    return out;
  };
  // 겉넓이(칸 수): 위·아래 + 옆면
  const surfaceFaces = H => { const pc = paintCounts(H, true); return pc.reduce((a, v, i) => a + v * i, 0); };
  // 위에서 본 칸 모양(cells: [행,열])과 앞·옆(오른쪽, 왼쪽이 앞쪽) 높이 목록으로 쌓기나무 수의 최솟값·최댓값을 구한다.
  // fm: 열마다 앞에서 본 높이(없으면 null), sm: 앞쪽 줄부터 옆에서 본 높이(없으면 null)
  const bounds = (cells, fm, sm) => {
    const R = Math.max(...cells.map(c => c[0])) + 1;
    const colMaxLimit = c => (fm ? fm[c] : 99), rowMaxLimit = r => (sm ? sm[R - 1 - r] : 99);
    let lo = 1e9, hi = -1;
    const vals = new Array(cells.length).fill(1), ranges = cells.map(([r, c]) => Math.min(colMaxLimit(c), rowMaxLimit(r)));
    const rec = i => {
      if (i === cells.length) {
        const cm = {}, rm = {};
        cells.forEach(([r, c], k) => { cm[c] = Math.max(cm[c] || 0, vals[k]); rm[r] = Math.max(rm[r] || 0, vals[k]); });
        if (fm && Object.keys(cm).some(c => cm[c] !== fm[c])) return;
        if (sm && Object.keys(rm).some(r => rm[r] !== sm[R - 1 - r])) return;
        const s = vals.reduce((a, b) => a + b, 0); lo = Math.min(lo, s); hi = Math.max(hi, s); return;
      }
      for (let v = 1; v <= ranges[i]; v += 1) { vals[i] = v; rec(i + 1); }
    };
    rec(0);
    return { min: lo, max: hi };
  };
  const rowsFromHeights = (hs, H) => Array.from({ length: H }, (_, i) => hs.map(v => (v >= H - i ? 1 : 0)));
  const cellRows = (cells, R, C) => { const out = Array.from({ length: R }, () => new Array(C).fill(0)); cells.forEach(([r, c]) => { out[r][c] = 1; }); return out; };
  // 위·앞·옆 칸 그림(문제 그림): cells, 앞 높이, 옆 높이, 칸 수 n×n
  const silFig = (name, rows, cols, rowsN, r0, c0, cell) => tagged(name, gridFill(rows, cols, rowsN, r0, c0, cell || 24, name + "에서 본 모양", { dash: false }));
  const silTrio = (cells, R, C, fm, sm, n, offs) => {
    const hF = Math.max(...fm), hS = Math.max(...sm);
    const o = offs || { top: [0, 0], front: [n - hF, 0], side: [n - hS, 0] };
    return wrapRow([silFig("위", cellRows(cells, R, C), n, n, o.top[0], o.top[1]), silFig("앞", rowsFromHeights(fm, hF), n, n, o.front[0], o.front[1]), silFig("옆", rowsFromHeights(sm, hS), n, n, o.side[0], o.side[1])]);
  };
  // 열거: cells=[[행,열]...](놓일 수 있는 칸), fm=열별 앞 높이(없으면 null), sm=앞쪽 줄부터의 옆 높이(없으면 null)
  // mustFill=true 이면 칸마다 1개 이상. 반환: {min,max,count}
  const solveV = (cells, R, C, fm, sm, mustFill) => {
    const lim = ([r, c]) => Math.min(fm ? fm[c] : 9, sm ? sm[R - 1 - r] : 9);
    const vals = new Array(cells.length).fill(0);
    let lo = 1e9, hi = -1, cnt = 0;
    const rec = i => {
      if (i === cells.length) {
        const cm = new Array(C).fill(0), rm = new Array(R).fill(0);
        cells.forEach(([r, c], k) => { cm[c] = Math.max(cm[c], vals[k]); rm[r] = Math.max(rm[r], vals[k]); });
        if (fm && fm.some((v, c) => cm[c] !== v)) return;
        if (sm && sm.some((v, k) => rm[R - 1 - k] !== v)) return;
        const s = vals.reduce((a, b) => a + b, 0); lo = Math.min(lo, s); hi = Math.max(hi, s); cnt += 1; return;
      }
      for (let v = mustFill ? 1 : 0; v <= lim(cells[i]); v += 1) { vals[i] = v; rec(i + 1); }
    };
    rec(0);
    return { min: lo, max: hi, count: cnt };
  };
  const allCells = (R, C) => { const o = []; for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) o.push([r, c]); return o; };
  const capt = (t, html) => `<div style="display:inline-block;vertical-align:top;margin:0 8px 6px 0"><div style="font-weight:400;margin-bottom:4px">${t}</div>${html}</div>`;
  const heightFig = (name, hs, n, cell) => { const m = Math.max(...hs); return silFig(name, rowsFromHeights(hs, m), n, n, n - m, 0, cell); };
  const topFig = (cells, n, cell) => silFig("위", cellRows(cells, n, n), n, n, 0, 0, cell);
  const sumArr = a => a.reduce((x, y) => x + y, 0);
  // ================= 확인학습 70~72, 80, 81: 쌓기나무 1개 더 쌓기 =================
  // 높이표(뒤→앞 줄, 왼→오른 칸)에서 바닥 옆 자리와 쌓기나무 위 자리를 모두 만들어 보고, 위에서 보아 돌려서 같아지는 것을 하나로 센다.
  const rotNorm = cells => {
    let best = null, cur = cells.map(c => c.slice());
    for (let k = 0; k < 4; k += 1) {
      cur = cur.map(([r, c, z]) => [c, -r, z]);
      const mr = Math.min(...cur.map(a => a[0])), mc = Math.min(...cur.map(a => a[1]));
      const t = cur.map(([r, c, z]) => [r - mr, c - mc, z]).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]).join(";");
      if (best === null || t < best) best = t;
    }
    return best;
  };
  const addOne = H => {
    const cells = heightsToCubes(H), h = new Map();
    cells.forEach(([r, c, z]) => h.set(r + "," + c, Math.max(h.get(r + "," + c) || 0, z + 1)));
    const base = rotNorm(cells), seen = new Map();
    h.forEach((k, key) => {
      const [r, c] = key.split(",").map(Number);
      const tryAdd = (rr, cc, zz, kind) => { const n = rotNorm(cells.concat([[rr, cc, zz]])); if (n !== base && !seen.has(n)) seen.set(n, kind); };
      tryAdd(r, c, k, "top");
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { if (!h.has((r + dr) + "," + (c + dc))) tryAdd(r + dr, c + dc, 0, "side"); });
    });
    let side = 0, top = 0; seen.forEach(v => { if (v === "side") side += 1; else top += 1; });
    return { side, top, total: side + top };
  };
  const addOneFig = (H, extra) => iso(H, Object.assign({ s: 28, max: 260 }, extra || {}));

  COPY(70, 126, "쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양의 가짓수 구하기", "6-2s-u3-practice-58-original", "6-2-u3-e4-example-4");
  COPY(71, 126, "쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양의 가짓수 구하기", "6-2s-u3-t42", "6-2-u3-e4-mission-4");
  COPY(80, 127, "쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양의 가짓수 구하기", "6-2-u3-practice-54", "6-2-u3-e4-example-4");

  const H72 = [[1, 2, 1], [1, 0, 0]], a72 = addOne(H72);
  E(72, 126, "쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양의 가짓수 구하기",
    p("쌓기나무 5개를 쌓아서 다음과 같은 모양을 만들었다. 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 뒤집을 수 없고 돌려서 같은 모양은 한 가지로 센다.)") + addOneFig(H72),
    `${a72.total}가지`,
    p("쌓기나무 1개를 더 놓을 수 있는 자리를 바닥에 놓는 경우와 쌓기나무 위에 올리는 경우로 나누어 찾습니다.") +
    p(`바닥에 붙이는 자리는 모두 ${a72.side}곳이고, 돌려 보아도 같아지는 모양이 없으므로 ${a72.side}가지입니다.`) +
    p(`쌓기나무 위에 올리는 자리는 쌓기나무가 놓인 4곳이고, 이것도 모두 다른 모양이므로 ${a72.top}가지입니다.`) +
    p(`따라서 새로운 모양은 모두 ${a72.side} + ${a72.top} = ${a72.total}(가지)입니다.`),
    { similarOf: "6-2-u3-e4-mission-4" });

  const H81 = [[0, 2], [1, 1], [1, 0]], a81 = addOne(H81);
  E(81, 127, "쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양의 가짓수 구하기",
    p("쌓기나무 5개를 쌓아서 오른쪽과 같은 모양을 만들었다. 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 뒤집을 수 없고 돌렸을 때 같은 모양은 한 가지로 센다.)") + addOneFig(H81),
    `${a81.total}가지`,
    p("쌓기나무 1개를 더 놓을 수 있는 자리를 바닥에 놓는 경우와 쌓기나무 위에 올리는 경우로 나누어 찾습니다.") +
    p(`바닥에 붙이는 자리는 모두 ${a81.side}곳이고, 돌려서 같아지는 모양이 없으므로 ${a81.side}가지입니다.`) +
    p(`쌓기나무 위에 올리는 자리는 쌓기나무가 놓인 4곳이고, 모두 다른 모양이므로 ${a81.top}가지입니다.`) +
    p(`따라서 새로운 모양은 모두 ${a81.side} + ${a81.top} = ${a81.total}(가지)입니다.`),
    { similarOf: "6-2-u3-e4-mission-4" });

  // ================= 확인학습 82: 블록 42개로 만든 모양에 필요한 양면테이프 =================
  // 위에서 본 칸마다 쌓인 개수(뒤줄부터, 왼쪽부터). 그림에서 보이지 않는 안쪽은 빈틈없이 채워져 있다고 본다.
  const H82 = [[6, 4, 2, 3, 1, 1], [4, 3, 2, 2, 1, 0], [3, 2, 2, 1, 0, 0], [2, 1, 1, 0, 0, 0], [1, 0, 0, 0, 0, 0]];
  const tape82 = (() => {
    const Rn = H82.length, Cn = H82[0].length, g = (r, c) => (r >= 0 && r < Rn && c >= 0 && c < Cn ? H82[r][c] : 0);
    let vert = 0, hx = 0, hy = 0;
    for (let r = 0; r < Rn; r += 1) for (let c = 0; c < Cn; c += 1) {
      if (g(r, c) > 0) vert += g(r, c) - 1;
      hx += Math.min(g(r, c), g(r, c + 1)); hy += Math.min(g(r, c), g(r + 1, c));
    }
    // 두 번째 방법: 블록 하나하나를 놓고 이웃한 쌍을 센다
    const set = new Set(heightsToCubes(H82).map(a => a.join(",")));
    let pairs = 0;
    heightsToCubes(H82).forEach(([r, c, z]) => { [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(([a, b, d]) => { if (set.has([r + a, c + b, z + d].join(","))) pairs += 1; }); });
    return { vert, hx, hy, total: vert + hx + hy, pairs, blocks: sumH(H82) };
  })();
  E(82, 127, "블록 42개로 만든 모양에서 필요한 양면테이프의 수 구하기",
    p("은찬이는 크기가 같은 정육면체 모양의 블록 42개로 다음과 같은 모양을 만들었다. 모양을 고정시키기 위해 블록의 두 면이 맞닿는 부분에 양면테이프를 한 장씩 붙이려고 한다. 양면테이프는 모두 몇 장 필요한가?") + iso(H82, { s: 20, max: 340 }),
    `${tape82.total}장`,
    p("풀이 기준: 그림에서 보이는 모양대로 위에서 본 칸마다 쌓인 블록의 수를 세어 표로 나타냅니다. 보이지 않는 안쪽에는 빈 곳이 없다고 봅니다.") +
    numView(H82, { cell: 30, label: "위에서 본 칸마다 쌓인 블록의 수(위쪽이 뒷줄)" }) +
    p(`칸마다 쌓인 블록의 수를 모두 더하면 ${tape82.blocks}개로 문제의 블록 수와 같습니다.`) +
    p(`위아래로 맞닿는 곳은 쌓인 칸마다 (쌓인 개수 − 1)곳이므로 모두 ${tape82.vert}곳입니다.`) +
    p(`옆으로 맞닿는 곳은 이웃한 두 칸 가운데 쌓인 개수가 더 적은 쪽만큼 생깁니다. 왼쪽과 오른쪽으로 이웃한 칸에서 ${tape82.hx}곳, 앞쪽과 뒤쪽으로 이웃한 칸에서 ${tape82.hy}곳입니다.`) +
    p(`따라서 양면테이프는 ${tape82.vert} + ${tape82.hx} + ${tape82.hy} = ${tape82.total}(장) 필요합니다.`));

  // ================= 확인학습 88: 쌓기나무 15개로 만든 모양의 색칠된 면의 수 =================
  const H88 = [[2, 2, 2], [2, 2, 2], [1, 1, 1]], pc88 = paintCounts(H88, true);
  E(88, 128, "쌓기나무로 만든 모양의 색칠된 면의 수가 같은 쌓기나무의 개수 구하기",
    p("쌓기나무 15개로 오른쪽과 같은 모양을 만들었다. 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.") + iso(H88, { s: 30, max: 260 }) + tbl([0, 1, 2, 3, 4, 5], ["", "", "", "", "", ""]),
    `색칠된 면의 수 0, 1, 2, 3, 4, 5개인 쌓기나무: ${pc88.slice(0, 6).join("개, ")}개`,
    p("풀이 기준: 위에서 본 모양의 칸마다 쌓은 개수를 세어 보면 뒤쪽 두 줄은 2개씩, 앞쪽 한 줄은 1개씩 쌓여 있습니다. 바닥에 닿은 면도 칠합니다.") +
    p("쌓기나무를 하나씩 보며 위, 아래, 앞, 뒤, 왼쪽, 오른쪽 중 겉으로 드러난 면의 수를 셉니다.") +
    p("앞줄 3개: 왼쪽·오른쪽 끝은 위, 아래, 앞, 옆면이 칠해져 4개, 가운데는 위, 아래, 앞면 3개입니다.") +
    p("가운데 줄 1층 3개: 아래와 끝의 옆면만 칠해져 2개, 1개, 2개입니다. 가운데 줄 2층 3개: 위와 앞면, 끝의 옆면을 세어 3개, 2개, 3개입니다.") +
    p("뒷줄 1층 3개: 아래, 뒷면과 끝의 옆면을 세어 3개, 2개, 3개이고, 2층 3개: 위, 뒷면과 끝의 옆면을 세어 3개, 2개, 3개입니다.") +
    p(`따라서 색칠된 면의 수가 0개, 1개, 2개, 3개, 4개, 5개인 쌓기나무는 각각 ${pc88.slice(0, 6).join("개, ")}개입니다. (합 ${pc88.slice(0, 6).reduce((a, b) => a + b, 0)}개)`),
    { answerVisual: tbl([0, 1, 2, 3, 4, 5], pc88.slice(0, 6)), similarOf: "6-2-u3-e3-example-1" });

  Object.assign(R, OUT);
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-21: 일품 6-2 · 5단원 원의 넓이 확인학습 — 교재 PDF 161~169쪽(인쇄 167~175쪽) 확인학습 81~144번.
// 키: 6-2i-u5-p{교재 PDF 쪽}-practice-{번호}. 틀은 source-6-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM62 에 항목을 넣는다).
// 답지가 없어 모든 문항을 직접 풀고, 다른 방법(그림 좌표 격자 적분·각도 좌표 계산·이동 경로 공식)으로 한 번 더 확인했다. copyOf = 실력·심화 6-2 의 같은 문제, similarOf = 비슷한 유형.
// 그림은 원본 쪽 그림을 보고 검정·회색 인라인 SVG 로 다시 그렸다(치수·색칠 부분·점선 원본대로).
(() => {
  "use strict";
  const R = window.HSE_ILPUM62 = window.HSE_ILPUM62 || {};

  // ---------- 마크업 도우미 ----------
  const p = s => `<p>${s}</p>`;
  const sol = (...lines) => lines.map(p).join("");
  const f = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const m = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${f(n, d)}</span>`;
  const sup2 = "cm<sup>2</sup>";
  const INK = "#222", FILL = "#d9d9d9", FILL2 = "#bfbfbf";
  const fmt = v => String(Math.round(v * 100) / 100);
  const rad = d => d * Math.PI / 180;
  // 닫힌 따옴표 안의 SVG 속성들은 한 줄로 만든다.
  const svg = (w, h, label, body, max) => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${max || Math.round(w * 1.1)}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const T = (x, y, s, fs = 11, anchor = "middle") => `<text x="${fmt(x)}" y="${fmt(y + fs * 0.36)}" text-anchor="${anchor}" font-size="${fs}" font-weight="400" fill="#111" stroke="none">${s}</text>`;
  const BT = (x, y, s, fs = 11) => `<rect x="${fmt(x - s.length * fs * 0.3 - 2)}" y="${fmt(y - fs * 0.65)}" width="${fmt(s.length * fs * 0.6 + 4)}" height="${fmt(fs * 1.3)}" fill="#fff" stroke="none"/>` + T(x, y, s, fs);
  const LN = (a, b, o = {}) => `<path d="M${fmt(a[0])} ${fmt(a[1])}L${fmt(b[0])} ${fmt(b[1])}" stroke="${o.c || INK}" stroke-width="${o.w || 1.2}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}/>`;
  const DASH = (a, b, w = 0.9) => LN(a, b, { w, d: "3 2.4" });
  const PL = (pts, o = {}) => `<path d="M${pts.map(q => fmt(q[0]) + " " + fmt(q[1])).join("L")}${o.close ? "Z" : ""}" fill="${o.fill || "none"}" stroke="${o.c || INK}" stroke-width="${o.w || 1.2}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}/>`;
  const CIR = (c, r, o = {}) => `<circle cx="${fmt(c[0])}" cy="${fmt(c[1])}" r="${fmt(r)}" fill="${o.fill || "none"}" stroke="${o.c || INK}" stroke-width="${o.w || 1.2}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}/>`;
  const DOT = (c, r = 2) => `<circle cx="${fmt(c[0])}" cy="${fmt(c[1])}" r="${r}" fill="${INK}" stroke="none"/>`;
  // 수학 각도(위쪽이 +, 반시계 증가)로 원 위의 점
  const pt = (c, r, deg) => [c[0] + r * Math.cos(rad(deg)), c[1] - r * Math.sin(rad(deg))];
  // 반시계 방향으로 a0 → a1 호의 경로(이어 그리기용 조각)
  const arcSeg = (c, r, a0, a1) => { const span = a1 - a0, e = pt(c, r, a1); return `A${fmt(r)} ${fmt(r)} 0 ${Math.abs(span) > 180 ? 1 : 0} ${span >= 0 ? 0 : 1} ${fmt(e[0])} ${fmt(e[1])}`; };
  const ARC = (c, r, a0, a1, o = {}) => { const s = pt(c, r, a0); return `<path d="M${fmt(s[0])} ${fmt(s[1])}${arcSeg(c, r, a0, a1)}" fill="none" stroke="${o.c || INK}" stroke-width="${o.w || 1.2}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}/>`; };
  const SEC = (c, r, a0, a1, o = {}) => { const s = pt(c, r, a0); return `<path d="M${fmt(c[0])} ${fmt(c[1])}L${fmt(s[0])} ${fmt(s[1])}${arcSeg(c, r, a0, a1)}Z" fill="${o.fill || "none"}" stroke="${o.c || INK}" stroke-width="${o.w || 1.2}"/>`; };
  const PATH = (d, o = {}) => `<path d="${d}" fill="${o.fill || "none"}" stroke="${o.c || INK}" stroke-width="${o.w || 1.2}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}${o.fill && !o.stroke ? "" : ""}/>`;
  const M = q => `M${fmt(q[0])} ${fmt(q[1])}`, L = q => `L${fmt(q[0])} ${fmt(q[1])}`;
  // 점선 치수 호(변 바깥쪽)
  const DIM = (a, b, bulge, side = 1) => {
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
    const cx = mx + side * bulge * (dy / len), cy = my + side * bulge * (-dx / len);
    return `<path d="M${fmt(a[0])} ${fmt(a[1])}Q${fmt(cx)} ${fmt(cy)} ${fmt(b[0])} ${fmt(b[1])}" fill="none" stroke="${INK}" stroke-width="0.9" stroke-dasharray="3 2.4"/>`;
  };
  // 직각 표시: 꼭짓점 v 에서 a, b 쪽 방향
  const RT = (v, a, b, s = 6) => {
    const u = q => { const dx = q[0] - v[0], dy = q[1] - v[1], l = Math.hypot(dx, dy) || 1; return [dx / l * s, dy / l * s]; };
    const ua = u(a), ub = u(b);
    return PL([[v[0] + ua[0], v[1] + ua[1]], [v[0] + ua[0] + ub[0], v[1] + ua[1] + ub[1]], [v[0] + ub[0], v[1] + ub[1]]], { w: 0.9 });
  };
  const CL = (c, s, fs = 9) => CIR(c, fs * 0.8, { w: 0.8 }) + T(c[0], c[1], s, fs); // 동그라미 글자
  const BOX = html => `<div style="border:1px solid ${INK};border-radius:4px;padding:6px 18px;margin:8px auto;width:fit-content;max-width:100%;line-height:1.7">${html}</div>`;
  const FIGROW = (...f2) => `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:6px 18px">${f2.join("")}</div>`;

  const add = (page, no, name, prompt, answer, solution, extra = {}) => {
    const unit = 5;
    R[`6-2i-u${unit}-p${page}-practice-${no}`] = { unit, pdfPage: page, printedPage: page + 6, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, prompt, answer, solution, ...extra };
  };
  const link = (page, no, name, copyOf, similarOf) => {
    R[`6-2i-u5-p${page}-practice-${no}`] = { unit: 5, pdfPage: page, printedPage: page + 6, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, copyOf, ...(similarOf ? { similarOf } : {}) };
  };
  const PI = "원주율은";
  const GR = "#c9c9c9";
  let UIDN = 0; const uid = () => `p5b${++UIDN}`;
  // 클립: shape(clip 모양) 안에만 fill 모양을 칠한다
  const CLIP = (clipShape, fillShape) => { const id = uid(); return `<clipPath id="${id}">${clipShape}</clipPath><g clip-path="url(#${id})">${fillShape}</g>`; };
  const cir = (c, r, o = "") => `<circle cx="${fmt(c[0])}" cy="${fmt(c[1])}" r="${fmt(r)}" ${o}/>`;
  const rct = (x, y, w, h, o = "") => `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" ${o}/>`;
  const GF = `fill="${GR}" stroke="none"`;
  const WF = `fill="#fff" stroke="none"`;
  const D2 = v => String(Math.round(v * 100) / 100);

  // =====================================================================
  // 161쪽 (인쇄 167쪽) 81~88
  // =====================================================================
  add(161, 81, "두 원이 겹친 부분의 넓이", p("반지름이 10 cm인 원 두 개가 다음 그림과 같이 겹쳐 있다. 겹쳐진 부분의 넓이는? (원주율: 3.14)") + (() => {
    const k = 6, r = 60, c1 = [70, 70], c2 = [70 + 10 * Math.SQRT2 * k, 70];
    const P = [c1[0] + r * Math.SQRT1_2, c1[1] - r * Math.SQRT1_2], Q = [P[0], c1[1] + r * Math.SQRT1_2];
    const b = CLIP(cir(c2, r), cir(c1, r, GF)) + CIR(c1, r) + CIR(c2, r) + DOT(c2) + LN(c1, P) + LN(c1, Q) + RT(c1, P, Q, 8) + DIM(c1, P, 7, 1) + BT(c1[0] + 8, c1[1] - 52, "10 cm", 11);
    return svg(230, 140, "반지름이 10 cm인 두 원이 겹쳐 있고 겹친 부분(두 원의 중심 사이 거리는 한쪽 원의 중심에서 본 90° 부채꼴이 되는 거리)이 색칠됨", b, 270);
  })(), `57 ${sup2}`, sol(
    "두 원의 중심과 두 원이 만나는 두 점을 이으면 네 변이 모두 10 cm이고 한 각이 90°인 정사각형이 됩니다. 겹쳐진 부분은 중심각이 90°인 부채꼴 2개를 합친 것에서 이 정사각형을 한 번 뺀 것과 같습니다.",
    "중심각이 90°이고 반지름이 10 cm인 부채꼴의 넓이는 3.14×10×10÷4 = 78.5 (cm²)입니다.",
    "정사각형의 넓이는 10×10 = 100 (cm²)이므로 겹쳐진 부분의 넓이는 78.5×2 − 100 = 57 (cm²)입니다.") , { similarOf: "6-2-u5-e4-mission-3" });

  add(161, 82, "바람개비 모양에서 색칠한 부분의 넓이", p(`오른쪽 그림에서 색칠한 부분의 넓이를 구하여라. (단, 원주율은 3으로 한다.)`) + (() => {
    const O = [90, 90], R = 72, h = R / 2;
    const half = (c, d) => d; // (사용 안 함)
    const arms = `<path d="M${O[0]} ${O[1] - R}A${h} ${h} 0 0 1 ${O[0]} ${O[1]}Z" ${WF}/><path d="M${O[0] - R} ${O[1]}A${h} ${h} 0 0 1 ${O[0]} ${O[1]}Z" ${WF}/><path d="M${O[0]} ${O[1]}A${h} ${h} 0 0 0 ${O[0]} ${O[1] + R}Z" ${WF}/><path d="M${O[0]} ${O[1]}A${h} ${h} 0 0 0 ${O[0] + R} ${O[1]}Z" ${WF}/>`;
    const arcs = `<path d="M${O[0]} ${O[1] - R}A${h} ${h} 0 0 1 ${O[0]} ${O[1]}"/><path d="M${O[0] - R} ${O[1]}A${h} ${h} 0 0 1 ${O[0]} ${O[1]}"/><path d="M${O[0]} ${O[1]}A${h} ${h} 0 0 0 ${O[0]} ${O[1] + R}"/><path d="M${O[0]} ${O[1]}A${h} ${h} 0 0 0 ${O[0] + R} ${O[1]}"/>`;
    const b = cir(O, R, `fill="${GR}" stroke="none"`) + arms + CIR(O, R) + arcs + LN([O[0] - R, O[1]], [O[0] + R, O[1]]) + LN([O[0], O[1] - R], [O[0], O[1] + R]) +
      DOT(O, 2.2) + DOT([O[0], O[1] - h]) + DOT([O[0], O[1] + h]) + DOT([O[0] - h, O[1]]) + DOT([O[0] + h, O[1]]) +
      DIM(O, [O[0] + R, O[1]], 16, -1) + LN([O[0] + R * 0.55, O[1] + 14], [O[0] + R + 14, O[1] + 18], { w: 0.8 }) + T(O[0] + R + 36, O[1] + 20, "12 cm", 11);
    return svg(230, 180, "원의 중심에서 지름 방향으로 그은 두 선과 네 개의 반원 모양의 흰 부분이 있는 바람개비 모양", b, 270);
  })(), `216 ${sup2}`, sol(
    "풀이 기준: 12 cm는 큰 원의 반지름(원의 중심에서 원 위의 점까지의 거리)입니다.",
    "큰 원의 넓이는 3×12×12 = 432 (cm²)입니다.",
    "흰 부분은 반지름이 12÷2 = 6 (cm)인 원의 반원 4개이므로, 반지름이 6 cm인 원 2개와 같습니다. 그 넓이는 3×6×6×2 = 216 (cm²)입니다.",
    "색칠한 부분의 넓이는 432 − 216 = 216 (cm²)입니다."), { similarOf: "6-2-u5-e4-mission-5" });

  add(161, 83, "정사각형 안에 원과 반원을 그린 도형", p("오른쪽 그림에서 색칠한 부분은 몇 cm²인지 구하여라. (원주율: 3.1)") + (() => {
    const O = [70, 70], R = 54, h = R / 2;
    const b = rct(O[0] - R, O[1] - R, 2 * R, 2 * R, `fill="${GR}" stroke="none"`) + cir(O, R, `fill="#fff" stroke="none"`) +
      `<path d="M${O[0] - R} ${O[1]}A${h} ${h} 0 0 0 ${O[0]} ${O[1]}Z" ${GF}/><path d="M${O[0]} ${O[1]}A${h} ${h} 0 0 1 ${O[0] + R} ${O[1]}Z" ${GF}/>` +
      rct(O[0] - R, O[1] - R, 2 * R, 2 * R) + CIR(O, R) + `<path d="M${O[0] - R} ${O[1]}A${h} ${h} 0 0 0 ${O[0]} ${O[1]}A${h} ${h} 0 0 1 ${O[0] + R} ${O[1]}"/>` + LN([O[0] - R, O[1]], [O[0] + R, O[1]]) +
      DOT([O[0] - h, O[1]]) + DOT([O[0] + h, O[1]]) + BT(O[0] - R + 12, O[1] - 12, "3 cm", 11) + LN([O[0] - R, O[1] - 2], [O[0] - h, O[1] - 2], { w: 0.8 });
    return svg(140, 140, "정사각형 안에 꼭 맞는 원이 있고, 원의 지름 위에 두 반원이 S자 모양으로 이어져 있다. 정사각형의 네 귀퉁이와 두 반원이 색칠됨", b, 170);
  })(), `60.3 ${sup2}`, sol(
    "작은 반원의 반지름이 3 cm이므로 큰 원의 반지름은 3×2 = 6 (cm), 정사각형의 한 변은 6×2 = 12 (cm)입니다.",
    "정사각형의 넓이는 12×12 = 144 (cm²), 큰 원의 넓이는 3.1×6×6 = 111.6 (cm²)이므로 정사각형에서 원 밖의 색칠한 부분은 144 − 111.6 = 32.4 (cm²)입니다.",
    "원 안의 색칠한 두 반원은 반지름이 3 cm인 원 1개와 같으므로 3.1×3×3 = 27.9 (cm²)입니다.",
    "색칠한 부분의 넓이는 32.4 + 27.9 = 60.3 (cm²)입니다."), { similarOf: "6-2-u5-e4-example-4" });

  link(161, 84, "정사각형 안에 원과 원의 일부분", "6-2s-u5-practice-46-original", "6-2-u5-e4-mission-3");

  add(161, 85, "두 원 안의 별 모양 넓이", p(`오른쪽 그림에서 정사각형 ㄱㄴㄷㄹ의 대각선은 14 cm이고, 원은 정사각형의 한 변을 각각 반지름으로 한다. 이때 색칠한 부분의 넓이를 구하여라. (원주율: 3.1)`) + (() => {
    const k = 6.4, s = Math.sqrt(98) * k, u = 7 * k, cy = 80, C1 = [s + 4, cy], C2 = [C1[0] + 14 * k, cy];
    const star = C => { const V = [[C[0] - u, cy - u], [C[0] + u, cy - u], [C[0] + u, cy + u], [C[0] - u, cy + u]]; return { V, d: `M${fmt(V[0][0])} ${fmt(V[0][1])}` + [1, 2, 3, 0].map(i => `A${fmt(s)} ${fmt(s)} 0 0 0 ${fmt(V[i][0])} ${fmt(V[i][1])}`).join("") + "Z" }; };
    const s1 = star(C1), s2 = star(C2), top = [C1[0] + u, cy - u], bot = [C1[0] + u, cy + u];
    const b = `<path d="${s1.d}" ${GF}/><path d="${s2.d}" ${GF}/>` + CIR(C1, s) + CIR(C2, s) + `<path d="${s1.d}"/><path d="${s2.d}"/>` +
      LN(s1.V[0], s1.V[2]) + LN(s1.V[1], s1.V[3]) + LN(s2.V[0], s2.V[2]) + LN(s2.V[1], s2.V[3]) + DOT(top, 2.4) + DOT(bot, 2.4) + DASH(top, bot) + DIM(top, bot, 9, 1) +
      T(top[0], top[1] - 12, "ㄱ", 11) + T(bot[0], bot[1] + 13, "ㄷ", 11) + T(C1[0] - 11, cy + 8, "ㄴ", 11) + T(C2[0] + 12, cy + 8, "ㄹ", 11) +
      LN([top[0] - 14, top[1] + 30], [top[0] - 32, top[1] - 4], { w: 0.8 }) + T(top[0] - 50, top[1] - 12, "14 cm", 11);
    return svg(C2[0] + s + 8, 2 * s + 16, "두 원이 서로의 중심을 지나듯 이어져 있고, 각 원 안에 네 점이 원 위에 있는 별 모양이 색칠됨. 가운데 점선은 대각선 14 cm", b, 330);
  })(), `176.4 ${sup2}`, sol(
    "정사각형 ㄱㄴㄷㄹ은 대각선이 14 cm이므로 (한 변)×(한 변) = 14×14÷2 = 98입니다. 원의 반지름은 한 변의 길이이므로 (반지름)×(반지름) = 98입니다.",
    "색칠한 별 모양 하나는 변이 반지름인 호 4개로 둘러싸여 있고, 원의 중심에서 본 네 점을 이은 정사각형(대각선이 반지름의 2배, 넓이 = 반지름×반지름×2)에서 활꼴 4개를 뺀 모양입니다.",
    "활꼴 하나는 (반지름이 r인 사분원) − (직각을 낀 두 변이 r인 직각삼각형)이므로 3.1×98÷4 − 98÷2 = 75.95 − 49 = 26.95 (cm²)입니다.",
    "별 모양 하나의 넓이는 98×2 − 26.95×4 = 196 − 107.8 = 88.2 (cm²)입니다.",
    "색칠한 부분은 별 모양 2개이므로 88.2×2 = 176.4 (cm²)입니다."), { similarOf: "6-2-u5-e4-example-1" });

  link(161, 86, "정삼각형의 각 변을 지름으로 하는 반원 3개", "6-2-u5-practice-61", "6-2-u5-e3-example-1");

  add(161, 87, "반원과 사분원으로 둘러싸인 도형", p("오른쪽 그림에서 색칠한 부분의 넓이를 구하여라. (원주율: 3.14)") + (() => {
    const k = 8, x0 = 24, x1 = x0 + 12 * k, y0 = 20 + 48, yb = y0 + 6 * k, mx = (x0 + x1) / 2, r = 6 * k;
    const b = `<path d="M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y0}Z" ${GF}/>` +
      `<path d="M${x0} ${y0}L${x1} ${y0}L${x1} ${yb}L${x0} ${yb}Z" ${GF}/>` +
      `<path d="M${x0} ${yb}L${x0} ${y0}A${r} ${r} 0 0 1 ${mx} ${yb}Z" ${WF}/><path d="M${x1} ${yb}L${x1} ${y0}A${r} ${r} 0 0 0 ${mx} ${yb}Z" ${WF}/>` +
      `<path d="M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y0}"/><path d="M${x0} ${y0}A${r} ${r} 0 0 1 ${mx} ${yb}"/><path d="M${x1} ${y0}A${r} ${r} 0 0 0 ${mx} ${yb}"/>` +
      DASH([x0, y0], [x1, y0]) + DASH([x0, y0], [x0, yb]) + DASH([x1, y0], [x1, yb]) + DASH([x0, yb], [x1, yb]) + DOT([mx, y0]) + RT([x0, y0], [x0 + 1, y0], [x0, y0 + 1], 6) + RT([x1, y0], [x1 - 1, y0], [x1, y0 + 1], 6) + RT([x0, yb], [x0 + 1, yb], [x0, yb - 1], 6) + RT([x1, yb], [x1 - 1, yb], [x1, yb - 1], 6) +
      BT(mx, y0 + 12, "12 m", 11) + DIM([x0, y0], [x0, yb], 12, 1) + BT(x0 - 14, (y0 + yb) / 2, "6 m", 11);
    return svg(150, 150, "지름이 12 m인 반원 아래에 가로 12 m, 세로 6 m인 직사각형이 있고, 직사각형의 아래쪽 두 꼭짓점을 중심으로 하는 사분원 두 개를 뺀 부분까지 색칠됨", b, 190);
  })(), `72 m²`, sol(
    "반원의 지름이 12 m이므로 반지름은 6 m이고, 반원의 넓이는 3.14×6×6÷2 = 56.52 (m²)입니다.",
    "직사각형의 가로는 12 m, 세로는 6 m이므로 넓이는 12×6 = 72 (m²)입니다.",
    "직사각형에서 아래쪽 두 꼭짓점을 중심으로 하는 반지름 6 m의 사분원 2개(합하면 반원 1개와 같은 56.52 m²)는 색칠하지 않습니다.",
    "색칠한 부분의 넓이는 56.52 + 72 − 56.52 = 72 (m²)입니다."), { similarOf: "6-2-u5-e4-mission-4" });

  add(161, 88, "반원과 직사각형에서 색칠한 부분의 넓이", p("오른쪽 도형에서 색칠한 부분의 넓이를 구하여라. (원주율: 3.14)") + (() => {
    const k = 8, x0 = 14, x1 = x0 + 14 * k, y0 = 70, yb = y0 + 7 * k, mx = (x0 + x1) / 2, r = 7 * k;
    const b = `<path d="M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y0}Z" ${GF}/><path d="M${x0} ${y0}L${x1} ${y0}L${x1} ${yb}L${x0} ${yb}Z" ${GF}/><path d="M${x0} ${yb}A${r} ${r} 0 0 1 ${x1} ${yb}Z" ${WF}/>` +
      `<path d="M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y0}"/>` + LN([x0, y0], [x0, yb]) + LN([x1, y0], [x1, yb]) + LN([x0, yb], [x1, yb]) + `<path d="M${x0} ${yb}A${r} ${r} 0 0 1 ${x1} ${yb}"/>` +
      DASH([x0, y0], [x1, y0]) + DOT([mx, y0]) + DIM([x1, y0], [x1, yb], 9, -1) + T(x1 + 24, (y0 + yb) / 2, "7 cm", 11) + DIM([x0, yb], [x1, yb], 8, -1) + T(mx, yb + 20, "14 cm", 11);
    return svg(190, 170, "위쪽 반원과 직사각형이 이어진 도형에서 직사각형의 아래쪽 변을 지름으로 하는 반원 모양을 뺀 부분이 색칠됨", b, 230);
  })(), `98 ${sup2}`, sol(
    "위쪽 반원의 지름이 14 cm이므로 반지름은 7 cm이고, 넓이는 3.14×7×7÷2 = 76.93 (cm²)입니다.",
    "직사각형은 가로 14 cm, 세로 7 cm이므로 넓이는 14×7 = 98 (cm²)입니다.",
    "직사각형 안의 흰 부분은 지름이 14 cm인 반원이므로 넓이가 위쪽 반원과 같은 76.93 cm²입니다.",
    "색칠한 부분의 넓이는 76.93 + 98 − 76.93 = 98 (cm²)입니다."), { similarOf: "6-2-u5-e4-mission-4" });

  // =====================================================================
  // 162쪽 (인쇄 168쪽) 89~96
  // =====================================================================
  link(162, 89, "중심이 같은 세 원", "6-2-u5-practice-57", "6-2-u5-e2-example-2");

  add(162, 90, "직사각형과 반원 두 개", p(`다음 그림에서 색칠한 부분의 넓이를 구하여라. (원주율: ${m(3, 1, 7)})`) + (() => {
    const k = 8, x0 = 20, x1 = x0 + 20 * k, y0 = 30, y1 = y0 + 5 * k, xm = x0 + 10 * k, r = 5 * k;
    const b = `<path d="M${x0} ${y0}L${x1} ${y0}L${x1} ${y1}A${r} ${r} 0 0 1 ${xm} ${y1}A${r} ${r} 0 0 0 ${x0} ${y1}Z" ${GF}/>` +
      `<path d="M${x0} ${y1}A${r} ${r} 0 0 1 ${xm} ${y1}Z" ${WF}/>` +
      LN([x0, y0], [x1, y0]) + LN([x0, y0], [x0, y1]) + LN([x1, y0], [x1, y1]) + `<path d="M${x0} ${y1}A${r} ${r} 0 0 1 ${xm} ${y1}"/><path d="M${xm} ${y1}A${r} ${r} 0 0 0 ${x1} ${y1}"/>` +
      DASH([x0, y1], [x1, y1]) + DOT([x0 + r, y1]) + DOT([x1 - r, y1]) + DIM([x0, y0], [x1, y0], 9, 1) + BT((x0 + x1) / 2, y0 - 8, "20 cm", 11) + DIM([x0, y1], [xm, y1], 9, -1) + BT((x0 + xm) / 2, y1 + 18, "10 cm", 11);
    return svg(200, 150, "가로 20 cm, 세로 5 cm인 직사각형의 위쪽 반원(지름 10 cm)을 뺀 곳과, 직사각형 아래로 나온 반원(지름 10 cm)이 색칠됨", b, 260);
  })(), `100 ${sup2}`, sol(
    "직사각형의 가로는 20 cm이고, 세로는 반원의 반지름과 같은 10÷2 = 5 (cm)입니다.",
    "직사각형 안의 흰 반원과 직사각형 아래로 나온 색칠한 반원은 지름이 10 cm로 같으므로 넓이가 같습니다.",
    `따라서 아래로 나온 반원을 흰 반원 자리로 옮기면 색칠한 부분은 가로 20 cm, 세로 5 cm인 직사각형과 같으므로 20×5 = 100 (cm²)입니다. (원주율은 계산에 쓰이지 않습니다.)`), { similarOf: "6-2-u5-e4-mission-4" });

  add(162, 91, "(보류) 바람개비 모양에서 색칠한 부분의 넓이", p("오른쪽 그림에서 색칠한 부분의 넓이를 구하여라. (원주율: 3.14)"), "", "", { hold: true, holdReason: "교재 스캔 그림에 색칠된 부분이 보이지 않아 어느 부분을 구하는 문제인지 정할 수 없음" });

  link(162, 92, "정삼각형과 반원으로 이루어진 도형의 둘레와 넓이", "6-2-u5-practice-56", "6-2-u5-e1-example-2");

  add(162, 93, "큰 원 안의 네 작은 원", p("오른쪽 그림에서 색칠한 부분의 넓이를 구하여라. (원주율: 3.1)") + (() => {
    const O = [80, 80], R = 72, h = R / 2, cs = [[-h, 0], [h, 0], [0, -h], [0, h]].map(q => [O[0] + q[0], O[1] + q[1]]);
    let b = cir(O, R, `fill="${GR}" stroke="none"`) + cs.map(c => cir(c, h, WF)).join("");
    // 꽃잎(이웃한 두 작은 원이 겹친 부분)
    for (let i = 0; i < 4; i++) { const a = cs[i], c2 = cs[[2, 3, 1, 0][i]]; b += CLIP(cir(a, h), cir(c2, h, GF)); }
    b += CIR(O, R) + cs.map(c => CIR(c, h)).join("") + LN([O[0] - R, O[1]], [O[0] + R, O[1]]) + LN([O[0], O[1] - R], [O[0], O[1] + R]) + cs.map(c => DOT(c)).join("") +
      DIM([O[0] - R, O[1]], O, 10, 1) + BT(O[0] - R * 0.5, O[1] - 18, "6 cm", 11);
    return svg(160, 160, "반지름이 6 cm인 큰 원 안에 반지름이 3 cm인 작은 원 4개가 있다. 작은 원끼리 겹친 꽃잎 4개와 큰 원 가장자리의 초승달 모양 4개가 색칠됨", b, 200);
  })(), `39.6 ${sup2}`, sol(
    "큰 원의 반지름은 6 cm, 작은 원의 반지름은 6÷2 = 3 (cm)입니다. 큰 원의 넓이는 3.1×6×6 = 111.6 (cm²), 작은 원 4개의 넓이의 합은 3.1×3×3×4 = 111.6 (cm²)로 같습니다.",
    "큰 원의 넓이와 작은 원 4개의 넓이의 합이 같으므로, 작은 원이 겹쳐 두 번 더해진 부분(꽃잎 4개)의 넓이와 작은 원이 닿지 않은 큰 원의 가장자리 부분(초승달 4개)의 넓이가 같습니다.",
    "꽃잎 1개는 (사분원 − 직각이등변삼각형)×2이므로 (3.1×3×3÷4 − 3×3÷2)×2 = (6.975 − 4.5)×2 = 4.95 (cm²)이고, 4개는 4.95×4 = 19.8 (cm²)입니다.",
    "색칠한 부분은 꽃잎과 초승달이므로 19.8×2 = 39.6 (cm²)입니다."), { similarOf: "6-2-u5-e4-mission-5" });

  add(162, 94, "정사각형 안의 원과 부채꼴 모양", p("오른쪽 그림에서 색칠한 부분의 넓이를 구하여라. (원주율: 3.14)") + (() => {
    const k = 9, x0 = 20, y0 = 14, s = 16 * k, r = 8 * k, c = [x0 + r, y0 + s - r], tl = [x0, y0], tr = [x0 + s, y0];
    const b = rct(x0, y0 + s / 2, r, r, GF) + rct(x0 + r, y0 + s / 2, r, r, GF) + cir(c, r, WF) +
      CLIP(cir(c, r), cir(tl, r, GF)) + CLIP(cir(c, r), cir(tr, r, GF)) +
      rct(x0, y0, s, s) + CIR(c, r) + `<path d="M${x0 + r} ${y0}A${r} ${r} 0 0 1 ${x0} ${y0 + r}"/><path d="M${x0 + r} ${y0}A${r} ${r} 0 0 0 ${x0 + s} ${y0 + r}"/>` +
      RT([x0, y0], [x0 + 1, y0], [x0, y0 + 1], 6) + RT([x0 + s, y0], [x0 + s - 1, y0], [x0 + s, y0 + 1], 6) + DIM([x0 + s, y0], [x0 + s, y0 + r], 9, -1) + T(x0 + s + 26, y0 + r / 2, "8 cm", 11) + DIM([x0, y0 + s], [x0 + s, y0 + s], 9, -1) + BT(x0 + s / 2, y0 + s + 18, "16 cm", 11);
    return svg(230, 190, "한 변이 16 cm인 정사각형 안에 반지름이 8 cm인 원과, 위쪽 두 꼭짓점을 중심으로 하는 사분원 두 개를 그렸다. 위쪽 두 꼭짓점의 사분원과 원이 겹친 부분 둘, 아래쪽 두 귀퉁이의 부분이 색칠됨", b, 270);
  })(), `100.48 ${sup2}`, sol(
    "원의 반지름은 16÷2 = 8 (cm)입니다. 위쪽 두 꼭짓점을 중심으로 하는 사분원의 반지름도 8 cm입니다.",
    "위쪽의 색칠한 부분 하나는 중심각 90°, 반지름 8 cm인 부채꼴 2개를 겹친 모양이므로 (3.14×8×8÷4 − 8×8÷2)×2 = (50.24 − 32)×2 = 36.48 (cm²)이고, 두 개는 36.48×2 = 72.96 (cm²)입니다.",
    "아래쪽 귀퉁이의 색칠한 부분 하나는 한 변이 8 cm인 정사각형에서 사분원을 뺀 것이므로 8×8 − 50.24 = 13.76 (cm²)이고, 두 개는 13.76×2 = 27.52 (cm²)입니다.",
    "색칠한 부분의 넓이는 72.96 + 27.52 = 100.48 (cm²)입니다."), { similarOf: "6-2-u5-e4-mission-3" });

  add(162, 95, "정사각형 안의 원의 일부분과 별 모양", p("오른쪽 그림에서 색칠한 부분의 넓이를 구하여라. (원주율: 3.14)") + (() => {
    const k = 14, x0 = 14, y0 = 14, s = 8 * k, r = 2 * k, pts = [[2, 0], [6, 0], [8, 2], [8, 6], [6, 8], [2, 8], [0, 6], [0, 2]].map(q => [x0 + q[0] * k, y0 + s - q[1] * k]);
    const A = (a, b2) => CLIP(cir(a, r), cir(b2, r, GF));
    const corner = [[0, 1], [2, 3], [4, 5], [6, 7]];
    // 모서리 겹침: (2,0)&(0,2), (6,0)&(8,2), (8,6)&(6,8), (2,8)&(0,6)
    const pairs = [[0, 7], [1, 2], [3, 4], [5, 6]];
    const b = rct(x0, y0, s, s, GF) + CLIP(rct(x0, y0, s, s), pts.map(c => cir(c, r, WF)).join("")) + pairs.map(q => A(pts[q[0]], pts[q[1]])).join("") +
      CLIP(rct(x0, y0, s, s), pts.map(c => CIR(c, r)).join("")) + rct(x0, y0, s, s) + DIM([x0, y0 + s], [x0 + s, y0 + s], 9, -1) + BT(x0 + s / 2, y0 + s + 18, "8 cm", 11);
    return svg(150, 160, "한 변이 8 cm인 정사각형의 각 변 위에 반지름이 2 cm인 반원 8개가 있어 흰 반원들이 서로 맞닿고, 모서리에서는 두 반원이 겹쳐 꽃잎 모양을 이룬다. 가운데 별 모양과 네 모서리의 꽃잎 모양이 색칠됨", b, 190);
  })(), `32 ${sup2}`, sol(
    "정사각형의 한 변이 8 cm이고 각 변 위의 반원은 반지름이 2 cm인 원의 반쪽입니다.",
    "모서리의 색칠한 부분 하나는 반지름이 2 cm인 사분원 2개를 겹친 모양이므로 (3.14×2×2÷4 − 2×2÷2)×2 = (3.14 − 2)×2 = 2.28 (cm²)이고, 4개는 2.28×4 = 9.12 (cm²)입니다.",
    "반원 8개의 넓이의 합은 반지름이 2 cm인 원 4개의 넓이와 같은 3.14×2×2×4 = 50.24 (cm²)인데, 모서리의 겹친 부분(9.12 cm²)이 두 번 더해졌으므로 반원 8개가 덮는 부분은 50.24 − 9.12 = 41.12 (cm²)입니다.",
    "정사각형의 넓이 64 cm²에서 반원 8개가 덮는 부분 41.12 cm²를 빼면 가운데 별 모양의 넓이는 64 − 41.12 = 22.88 (cm²)입니다.",
    "색칠한 부분은 가운데 별 모양과 모서리의 겹친 부분이므로 22.88 + 9.12 = 32 (cm²)입니다."), { similarOf: "6-2-u5-e4-mission-3" });

  add(162, 96, "정사각형 안의 두 원의 일부분", p("오른쪽 그림에서 색칠한 부분의 넓이를 구하여라. (원주율: 3.1)") + (() => {
    const k = 12, x0 = 36, y0 = 12, s = 10 * k, r = 5 * k, A = [x0 + r, y0 + s], B = [x0 + s, y0 + r];
    const sq = rct(x0, y0, s, s);
    const b = CLIP(sq, cir(A, r, GF)) + CLIP(sq, cir(B, r, GF)) + CLIP(cir(A, r), cir(B, r, WF)) + CLIP(sq, CIR(A, r) + CIR(B, r)) + sq +
      DIM([x0, y0], [x0, y0 + s], 12, 1) + BT(x0 - 14, y0 + s / 2, "10 cm", 10) + DIM([x0, y0 + s], [x0 + s, y0 + s], 9, -1) + BT(x0 + s / 2, y0 + s + 17, "10 cm", 11);
    return svg(185, 165, "한 변이 10 cm인 정사각형 안에, 아래 변의 가운데를 중심으로 하는 반지름 5 cm 원과 오른쪽 변의 가운데를 중심으로 하는 반지름 5 cm 원을 그렸다. 두 원이 겹친 렌즈 모양을 뺀 두 부분이 색칠됨", b, 200);
  })(), `50 ${sup2}`, sol(
    "정사각형의 한 변이 10 cm이므로 두 원의 반지름은 10÷2 = 5 (cm)입니다.",
    "정사각형 안에 있는 반원 하나의 넓이는 3.1×5×5÷2 = 38.75 (cm²)입니다.",
    "두 반원이 겹친 부분은 중심각이 90°, 반지름이 5 cm인 부채꼴 2개를 겹친 모양이므로 (3.1×5×5÷4 − 5×5÷2)×2 = (19.375 − 12.5)×2 = 13.75 (cm²)입니다.",
    "색칠한 부분은 반원 2개에서 겹친 부분을 각각 뺀 것이므로 (38.75 − 13.75)×2 = 50 (cm²)입니다."), { similarOf: "6-2-u5-e4-mission-3" });

  // =====================================================================
  // 163쪽 (인쇄 169쪽) 97~104
  // =====================================================================
  add(163, 97, "사분원과 두 반원으로 이루어진 도형의 둘레와 넓이", p("오른쪽 도형에서 색칠한 부분의 둘레와 넓이를 각각 구하여라. (단, 원주율은 3.14로 계산한다.)") + (() => {
    const k = 25, O = [130, 120], L = [O[0] - 4 * k, O[1]], Tp = [O[0], O[1] - 4 * k], r2 = 2 * k, M1 = [O[0] - r2, O[1]], M2 = [O[0], O[1] - r2];
    const q = `M${L[0]} ${L[1]}A${4 * k} ${4 * k} 0 0 1 ${Tp[0]} ${Tp[1]}L${O[0]} ${O[1]}Z`;
    const s1 = `M${L[0]} ${L[1]}A${r2} ${r2} 0 0 1 ${O[0]} ${O[1]}Z`, s2 = `M${Tp[0]} ${Tp[1]}A${r2} ${r2} 0 0 0 ${O[0]} ${O[1]}Z`;
    const b = `<path d="${q}" ${GF}/><path d="${s1}" ${WF}/><path d="${s2}" ${WF}/>` + CLIP(`<path d="${s1}"/>`, `<path d="${s2}" ${GF}/>`) +
      `<path d="${q}"/><path d="M${L[0]} ${L[1]}A${r2} ${r2} 0 0 1 ${O[0]} ${O[1]}"/><path d="M${Tp[0]} ${Tp[1]}A${r2} ${r2} 0 0 0 ${O[0]} ${O[1]}"/>` + DOT(M1) + DOT(M2) + DOT(O) +
      DIM(L, O, 12, -1) + BT(M1[0], O[1] + 19, "4 cm", 11) + DIM(Tp, O, 12, -1) + BT(O[0] + 30, M2[1], "4 cm", 11) + RT(O, [O[0] - 1, O[1]], [O[0], O[1] - 1], 7);
    return svg(210, 160, "반지름이 4 cm인 사분원 안에, 사분원의 두 반지름을 각각 지름으로 하는 반원 두 개가 있다. 사분원에서 두 반원이 덮는 부분(초승달 모양)과 두 반원이 겹친 부분이 색칠됨", b, 250);
  })(), `둘레 18.84 cm, 넓이 4.56 ${sup2}`, sol(
    "풀이 기준: 색칠한 부분의 둘레는 색칠한 두 부분(초승달 모양과 꽃잎 모양)의 둘레를 모두 더한 길이입니다.",
    "큰 사분원의 반지름은 4 cm, 두 반원의 반지름은 4÷2 = 2 (cm)입니다.",
    "[둘레] 초승달 모양은 큰 사분원의 호 2×3.14×4÷4 = 6.28 (cm)와 반지름이 2 cm인 사분원의 호 2개(2×3.14×2÷4×2 = 6.28 cm)로 둘러싸여 12.56 cm입니다. 꽃잎 모양은 반지름이 2 cm인 사분원의 호 2개이므로 6.28 cm입니다. 따라서 둘레는 12.56 + 6.28 = 18.84 (cm)입니다.",
    "[넓이] 꽃잎 모양 하나는 반지름 2 cm인 사분원 2개를 겹친 모양이므로 (3.14×2×2÷4 − 2×2÷2)×2 = (3.14 − 2)×2 = 2.28 (cm²)입니다.",
    "큰 사분원의 넓이는 3.14×4×4÷4 = 12.56 (cm²), 두 반원의 넓이의 합은 3.14×2×2÷2×2 = 12.56 (cm²)로 같습니다. 두 반원이 겹친 부분(꽃잎)이 두 번 더해졌으므로 초승달 모양의 넓이는 꽃잎의 넓이와 같은 2.28 cm²입니다.",
    "색칠한 부분의 넓이는 2.28 + 2.28 = 4.56 (cm²)입니다."), { similarOf: "6-2-u5-e4-example-4" });

  add(163, 98, "원과 직사각형이 겹친 부분(선분의 길이)", p(`원과 직사각형이 오른쪽 그림과 같이 겹쳐 있고 겹쳐진 부분의 넓이는 직사각형의 넓이의 ${f(3, 8)}이다. 선분 ㄴㄷ의 길이를 구하여라. (단, 원주율은 3으로 계산한다.)`) + (() => {
    const k = 8, R = 8 * k, G = [84, 84], Nn = [84, 84 + R], Dd = [84 + 16 * k, 84 + R], Rr = [84 + 16 * k, 84];
    const b = CIR(G, R) + PL([G, Rr, Dd, Nn], { close: true }) + DOT(G) + DASH([G[0] - R, G[1]], G) + DIM([G[0] - R, G[1]], [G[0] + R, G[1]], 14, 1) + BT(G[0] - 4, G[1] - 40, "16 cm", 11) +
      RT(G, [G[0] + 1, G[1]], [G[0], G[1] + 1], 7) + RT(Nn, [Nn[0], Nn[1] - 1], [Nn[0] + 1, Nn[1]], 7) + RT(Rr, [Rr[0] - 1, Rr[1]], [Rr[0], Rr[1] + 1], 7) + RT(Dd, [Dd[0] - 1, Dd[1]], [Dd[0], Dd[1] - 1], 7) +
      T(G[0] - 12, G[1] + 11, "ㄱ", 11) + T(Nn[0] - 8, Nn[1] + 12, "ㄴ", 11) + T(Dd[0] + 9, Dd[1] + 12, "ㄷ", 11) + T(Rr[0] + 9, Rr[1] - 10, "ㄹ", 11);
    return svg(250, 180, "지름이 16 cm인 원의 중심 ㄱ이 직사각형 ㄱㄴㄷㄹ의 한 꼭짓점이고, 점 ㄴ이 원 위에 있다. 원과 직사각형이 겹친 부분은 색칠하지 않았다", b, 300);
  })(), "16 cm", sol(
    "원의 지름이 16 cm이므로 반지름은 8 cm이고, 점 ㄱ이 원의 중심이며 점 ㄴ이 원 위에 있으므로 (선분 ㄱㄴ) = 8 cm입니다.",
    "직사각형의 꼭짓점 ㄱ에서 직각이므로 겹쳐진 부분은 중심각이 90°인 부채꼴, 즉 원의 " + f(1, 4) + "입니다. 그 넓이는 3×8×8÷4 = 48 (cm²)입니다.",
    `겹쳐진 부분이 직사각형의 ${f(3, 8)}이므로 직사각형의 넓이는 48 ÷ ${f(3, 8)} = 48×${f(8, 3)} = 128 (cm²)입니다.`,
    "직사각형의 넓이가 (선분 ㄱㄴ)×(선분 ㄴㄷ) = 8×(선분 ㄴㄷ) = 128이므로 (선분 ㄴㄷ) = 128÷8 = 16 (cm)입니다."), { similarOf: "6-2-u5-e6-example-4" });

  add(163, 99, "넓이가 같은 원과 직사각형", p("오른쪽 그림에서 반지름이 6 cm인 원과 직사각형 ㄱㄴㄷㄹ의 넓이가 같을 때, 색칠한 부분의 넓이를 구하여라. (단, 원주율은 3으로 계산한다.)") + (() => {
    const k = 12, R = 6 * k, G = [84, 84], Nn = [84, 84 + R], Dd = [84 + 18 * k, 84 + R], Rr = [84 + 18 * k, 84];
    const b = PL([G, Rr, Dd, Nn], { close: true, fill: GR }) + cir(G, R, `fill="#fff" stroke="none"`) + PL([G, Rr, Dd, Nn], { close: true }) + CIR(G, R) +
      DOT(G) + LN(G, [G[0] + R, G[1]]) + LN(G, Nn) + BT(G[0] + 30, G[1] - 9, "6 cm", 11) +
      RT(G, [G[0] + 1, G[1]], [G[0], G[1] + 1], 7) + RT(Nn, [Nn[0], Nn[1] - 1], [Nn[0] + 1, Nn[1]], 7) + RT(Rr, [Rr[0] - 1, Rr[1]], [Rr[0], Rr[1] + 1], 7) + RT(Dd, [Dd[0] - 1, Dd[1]], [Dd[0], Dd[1] - 1], 7) +
      T(G[0] - 12, G[1] + 2, "ㄱ", 11) + T(Nn[0] - 6, Nn[1] + 12, "ㄴ", 11) + T(Dd[0] + 9, Dd[1] + 12, "ㄷ", 11) + T(Rr[0] + 9, Rr[1] - 10, "ㄹ", 11);
    return svg(340, 175, "반지름이 6 cm이고 중심이 ㄱ인 원이 직사각형 ㄱㄴㄷㄹ과 한 귀퉁이에서 겹쳐 있다. 직사각형에서 원과 겹친 부분을 뺀 부분이 색칠됨", b, 380);
  })(), `81 ${sup2}`, sol(
    "원의 넓이는 3×6×6 = 108 (cm²)이고, 직사각형의 넓이도 108 cm²입니다.",
    "점 ㄱ이 원의 중심이고 점 ㄴ이 원 위에 있으므로 (선분 ㄱㄴ) = 6 cm이고, 꼭짓점 ㄱ에서 직각이므로 직사각형과 원이 겹친 부분은 원의 " + f(1, 4) + "입니다. 그 넓이는 108÷4 = 27 (cm²)입니다.",
    "색칠한 부분은 직사각형에서 겹친 부분을 뺀 것이므로 108 − 27 = 81 (cm²)입니다."), { similarOf: "6-2-u5-e6-mission-4" });

  add(163, 100, "원과 직각삼각형이 겹친 부분(반지름)", p(`오른쪽 그림과 같이 원과 직각삼각형이 겹쳐져 있다. 겹친 부분의 넓이가 원의 넓이의 ${f(1, 4)}이고, 직각삼각형의 넓이의 ${f(2, 5)}일 때 원의 반지름은 몇 cm인가? (원주율: 3)`) + (() => {
    const k = 10, V = [120, 80], A = [V[0] - 10 * k, V[1]], T0 = [V[0], V[1] - 6 * k], r = 4 * k;
    const b = SEC(V, r, 90, 180, { fill: GR, w: 0.01 }).replace('stroke-width="0.01"', 'stroke="none"') + CIR(V, r) + PL([A, V, T0], { close: true }) + RT(V, [V[0] - 1, V[1]], [V[0], V[1] - 1], 7) + DIM(A, V, 11, -1) + BT((A[0] + V[0]) / 2, V[1] + 24, "10 cm", 11) + DIM(T0, V, 9, -1) + BT(V[0] + 30, T0[1] + 24, "6 cm", 11);
    return svg(220, 150, "가로 10 cm, 세로 6 cm인 직각삼각형의 직각인 꼭짓점이 원의 중심과 같다. 원과 삼각형이 겹친 부분(원의 사분의 일)이 색칠됨", b, 260);
  })(), "4 cm", sol(
    `직각삼각형의 넓이는 10×6÷2 = 30 (cm²)입니다. 겹친 부분의 넓이는 이 넓이의 ${f(2, 5)}이므로 30×${f(2, 5)} = 12 (cm²)입니다.`,
    `겹친 부분이 원의 ${f(1, 4)}이므로 원의 넓이는 12×4 = 48 (cm²)입니다.`,
    "원의 넓이는 3×(반지름)×(반지름) = 48이므로 (반지름)×(반지름) = 16, 반지름은 4 cm입니다."), { similarOf: "6-2-u5-e6-example-4" });

  add(163, 101, "색칠한 두 부분의 넓이가 같을 때", p("오른쪽 그림에서 색칠한 두 부분의 넓이는 같다. 이때, 선분 ㄱㄴ의 길이는 몇 cm인지 구하여라. (원주율: 3)") + (() => {
    const k = 10, N = [24, 130], D = [N[0] + 14 * k, 130], Gp = [N[0], 130 - 10.5 * k], M = [N[0] + 7 * k, 130], r = 7 * k;
    const tri = PL([Gp, N, D], { close: true, fill: GR, c: "none" }), semi = `<path d="M${N[0]} ${N[1]}A${r} ${r} 0 0 1 ${D[0]} ${D[1]}Z" ${GF}/>`;
    const b = tri + semi + CLIP(PL([Gp, N, D], { close: true, c: "none" }), `<path d="M${N[0]} ${N[1]}A${r} ${r} 0 0 1 ${D[0]} ${D[1]}Z" ${WF}/>`) +
      PL([Gp, N, D], { close: true }) + `<path d="M${N[0]} ${N[1]}A${r} ${r} 0 0 1 ${D[0]} ${D[1]}"/>` + DOT(M) + RT(N, [N[0], N[1] - 1], [N[0] + 1, N[1]], 7) + DIM(N, D, 11, -1) + BT(M[0], N[1] + 24, "14 cm", 11) +
      T(Gp[0] - 4, Gp[1] - 11, "ㄱ", 11) + T(N[0] - 9, N[1] + 6, "ㄴ", 11) + T(D[0] + 10, D[1] + 4, "ㄷ", 11);
    return svg(200, 175, "직각삼각형 ㄱㄴㄷ의 변 ㄴㄷ을 지름으로 하는 반원이 삼각형과 겹쳐 있다. 삼각형에서 반원 밖의 부분과 반원에서 삼각형 밖의 부분이 색칠됨", b, 240);
  })(), "10.5 cm", sol(
    "색칠한 두 부분의 넓이가 같으므로, 두 부분에 겹친 부분(삼각형과 반원이 겹친 흰 부분)을 각각 더하면 삼각형 ㄱㄴㄷ의 넓이와 반원의 넓이도 같습니다.",
    "반원의 지름이 14 cm이므로 반지름은 7 cm이고, 반원의 넓이는 3×7×7÷2 = 73.5 (cm²)입니다.",
    "삼각형 ㄱㄴㄷ의 넓이는 14×(선분 ㄱㄴ)÷2 = 73.5이므로 7×(선분 ㄱㄴ) = 73.5, (선분 ㄱㄴ) = 73.5÷7 = 10.5 (cm)입니다."), { similarOf: "6-2-u5-e6-mission-4" });

  add(163, 102, "원과 직사각형이 겹친 부분(원의 반지름)", p(`원과 직사각형이 그림과 같이 겹쳐 있고 겹쳐진 부분의 넓이는 직사각형의 넓이의 ${f(4, 9)}, 원의 넓이의 ${f(1, 6)}이다. 원의 반지름은 몇 cm인지 구하여라. (원주율: 3)`) + (() => {
    const k = 8.5, C = [84, 82], r = 8 * k, a = 2.0 * k, bb = 2.4 * k, X = [C[0] + a, C[1] + bb], w = 9 * k, h2 = 8 * k;
    const rect = rct(X[0], X[1], w, h2);
    const b = CLIP(cir(C, r), rct(X[0], X[1], w, h2, GF)) + CIR(C, r) + rect + DIM([X[0] + w, X[1]], [X[0] + w, X[1] + h2], 10, -1) + T(X[0] + w + 28, X[1] + h2 / 2, "8 cm", 11) + DIM([X[0], X[1] + h2], [X[0] + w, X[1] + h2], 9, -1) + BT(X[0] + w / 2, X[1] + h2 + 19, "9 cm", 11);
    return svg(250, 205, "원과 가로 9 cm, 세로 8 cm인 직사각형이 직사각형의 한 귀퉁이에서 겹쳐 있고 겹친 부분이 색칠됨", b, 290);
  })(), "8 cm", sol(
    `직사각형의 넓이는 9×8 = 72 (cm²)이고, 겹쳐진 부분의 넓이는 72×${f(4, 9)} = 32 (cm²)입니다.`,
    `겹쳐진 부분이 원의 ${f(1, 6)}이므로 원의 넓이는 32×6 = 192 (cm²)입니다.`,
    "원의 넓이가 3×(반지름)×(반지름) = 192이므로 (반지름)×(반지름) = 64, 반지름은 8 cm입니다."), { similarOf: "6-2-u5-e6-example-4" });

  add(163, 103, "넓이가 같은 두 부분으로 변의 길이 구하기", p(`오른쪽 그림에서 ㉮와 ㉯의 넓이가 같을 때 ㉠의 길이를 구하여라. (원주율: ${m(3, 1, 7)})`) + (() => {
    const k = 8, Rr = [150, 34], Cc = [150, 34 + 14 * k], B = [150 - 16 * k, Cc[1]], P = [150 - 6 * k, 34], Lt = [150 - 14 * k, 34];
    const b = `<path d="M${Lt[0]} ${Lt[1]}A${14 * k} ${14 * k} 0 0 0 ${Cc[0]} ${Cc[1]}"/>` + LN(Lt, Rr) + LN(Rr, Cc) + LN(B, Cc) + LN(P, B) +
      RT(Rr, [Rr[0] - 1, Rr[1]], [Rr[0], Rr[1] + 1], 7) + RT(Cc, [Cc[0] - 1, Cc[1]], [Cc[0], Cc[1] - 1], 7) + CL([66, 70], "㉮", 11) + CL([54, 133], "㉯", 11) +
      DIM(P, Rr, 8, 1) + CL([(P[0] + Rr[0]) / 2, 14], "㉠", 11) + DIM(Rr, Cc, 12, -1) + T(Rr[0] + 28, (Rr[1] + Cc[1]) / 2, "14 cm", 11) + DIM(B, Cc, 9, -1) + BT((B[0] + Cc[0]) / 2, Cc[1] + 19, "16 cm", 11);
    return svg(200, 190, "오른쪽 위 꼭짓점을 중심으로 하는 반지름 14 cm의 사분원 호와, 윗변 위의 한 점에서 왼쪽 아래 꼭짓점으로 그은 선분이 서로 만나 ㉮, ㉯ 두 부분을 이룬다", b, 240);
  })(), "6 cm", sol(
    `사분원의 반지름이 14 cm이므로 사분원의 넓이는 ${m(3, 1, 7)}×14×14÷4 = ${f(22, 7)}×196÷4 = 154 (cm²)입니다.`,
    "㉮와 ㉯의 넓이가 같으므로, 사분원과 사다리꼴(윗변 ㉠, 아랫변 16 cm, 높이 14 cm)의 넓이도 같습니다.",
    "사다리꼴의 넓이는 (㉠ + 16)×14÷2 = 154이므로 (㉠ + 16)×7 = 154, ㉠ + 16 = 22, ㉠ = 6 (cm)입니다."), { similarOf: "6-2-u5-e6-mission-4" });

  add(163, 104, "(보류) 원과 직사각형의 넓이가 같을 때 변 ㄴㄷ의 길이", p("다음 그림에서 원의 넓이와 직사각형 ㄱㄴㄷㄹ의 넓이가 같을 때 변 ㄴㄷ의 길이를 구하여라. (원주율: 3)"), "", "", { hold: true, holdReason: "교재 스캔 그림에서 치수(숫자)가 읽히지 않아 문제 조건을 정할 수 없음" });

  // =====================================================================
  // 164쪽 (인쇄 170쪽) 105~109
  // =====================================================================
  add(164, 105, "사분원에서 반원을 뺀 모양의 둘레와 넓이", p("오른쪽 그림에서 색칠한 부분의 둘레와 넓이를 각각 구하여라. (단, 원주율은 3.14로 계산한다.)") + (() => {
    const k = 14, x0 = 24, y0 = 24, s = 8 * k, TL = [x0, y0], TR = [x0 + s, y0], BL = [x0, y0 + s], BR = [x0 + s, y0 + s], r2 = 4 * k;
    const q = `M${BL[0]} ${BL[1]}A${s} ${s} 0 0 1 ${TR[0]} ${TR[1]}L${BR[0]} ${BR[1]}Z`, h = `M${TR[0]} ${TR[1]}A${r2} ${r2} 0 0 0 ${BR[0]} ${BR[1]}Z`;
    const b = `<path d="${q}" ${GF}/><path d="${h}" ${WF}/>` + PL([TL, TR, BR, BL], { close: true }) + `<path d="M${BL[0]} ${BL[1]}A${s} ${s} 0 0 1 ${TR[0]} ${TR[1]}"/><path d="${h.replace("Z", "")}"/>` +
      RT(TL, [TL[0] + 1, TL[1]], [TL[0], TL[1] + 1], 7) + RT(BL, [BL[0] + 1, BL[1]], [BL[0], BL[1] - 1], 7) + RT(BR, [BR[0] - 1, BR[1]], [BR[0], BR[1] - 1], 7) + RT(TR, [TR[0] - 1, TR[1]], [TR[0], TR[1] + 1], 7) +
      DIM(TL, TR, 12, 1) + BT(x0 + s / 2, y0 - 16, "8 cm", 11) + DIM(TR, BR, 12, -1) + T(TR[0] + 32, y0 + s / 2, "8 cm", 11);
    return svg(240, 170, "한 변이 8 cm인 정사각형에서 오른쪽 아래 꼭짓점을 중심으로 하는 사분원을 그리고, 오른쪽 변을 지름으로 하는 반원을 뺀 초승달 모양이 색칠됨", b, 270);
  })(), `둘레 33.12 cm, 넓이 25.12 ${sup2}`, sol(
    "색칠한 부분은 반지름이 8 cm인 사분원에서 지름이 8 cm인 반원을 뺀 모양입니다.",
    "[둘레] 큰 사분원의 호는 2×3.14×8÷4 = 12.56 (cm), 반원의 호는 3.14×8÷2 = 12.56 (cm), 아래쪽 곧은 선은 8 cm입니다. 따라서 둘레는 12.56 + 12.56 + 8 = 33.12 (cm)입니다.",
    "[넓이] 사분원의 넓이는 3.14×8×8÷4 = 50.24 (cm²), 반원의 넓이는 3.14×4×4÷2 = 25.12 (cm²)이므로 색칠한 부분의 넓이는 50.24 − 25.12 = 25.12 (cm²)입니다."), {});

  add(164, 106, "정사각형 안쪽에 사분원을 그린 도형의 둘레", p("오른쪽 그림은 정사각형 안쪽에 각 꼭짓점에서 사분원을 그린 것이다. 색칠한 부분의 둘레의 길이를 구하여라. (원주율: 3)") + (() => {
    const k = 12, x0 = 24, y0 = 16, s = 10 * k, C = [x0 + s / 2, y0 + s / 2], Rr = s;
    const rot = (q, n) => { let d = [q[0] - C[0], q[1] - C[1]]; for (let i = 0; i < n; i++) d = [-d[1], d[0]]; return [C[0] + d[0], C[1] + d[1]]; };
    const TL = [x0, y0], TR = [x0 + s, y0], BL = [x0, y0 + s], BR = [x0 + s, y0 + s], Ap = [C[0], y0 + s * (1 - Math.sqrt(0.75))];
    let b = "";
    for (let n = 0; n < 4; n++) { const a = rot(TL, n), c = rot(TR, n), e = rot(Ap, n); b += `<path d="M${fmt(a[0])} ${fmt(a[1])}L${fmt(c[0])} ${fmt(c[1])}A${Rr} ${Rr} 0 0 0 ${fmt(e[0])} ${fmt(e[1])}A${Rr} ${Rr} 0 0 0 ${fmt(a[0])} ${fmt(a[1])}Z" ${GF}/>`; }
    b += rct(x0, y0, s, s);
    for (let n = 0; n < 4; n++) { const a = rot(TL, n), c = rot(BR, n); b += `<path d="M${fmt(a[0])} ${fmt(a[1])}A${Rr} ${Rr} 0 0 1 ${fmt(c[0])} ${fmt(c[1])}"/>`; }
    b += DIM(BL, BR, 9, -1) + BT(x0 + s / 2, y0 + s + 18, "10 cm", 11);
    return svg(190, 175, "한 변이 10 cm인 정사각형의 네 꼭짓점을 각각 중심으로 하여 한 변의 길이를 반지름으로 하는 사분원을 그렸다. 각 변 가까이의 뾰족한 세 모서리 모양 4개가 색칠됨", b, 230);
  })(), "80 cm", sol(
    "정사각형의 한 변이 10 cm이므로 사분원의 반지름은 10 cm입니다.",
    "색칠한 부분은 4개이고, 위쪽 한 개를 보면 정사각형의 윗변(10 cm)과 사분원의 호 2개로 둘러싸여 있습니다. 두 호가 만나는 점과 사분원의 중심(정사각형의 아래 두 꼭짓점)을 이으면 한 변이 10 cm인 정삼각형이 생기므로, 호 하나의 중심각은 90° − 60° = 30°입니다.",
    "호 하나의 길이는 2×3×10×" + f(30, 360) + " = 5 (cm)이므로 색칠한 부분 하나의 둘레는 10 + 5 + 5 = 20 (cm)입니다.",
    "색칠한 부분이 4개이므로 둘레의 길이는 20×4 = 80 (cm)입니다."), {});

  add(164, 107, "두 원과 직사각형으로 이루어진 도형의 둘레", p(`다음 도형에서 색칠한 부분의 둘레는 몇 cm인가? (원주율: ${m(3, 1, 7)})`) + (() => {
    const k = 10, x0 = 16, y0 = 16, C1 = [x0 + 7 * k, y0 + 7 * k], C2 = [x0 + 14 * k, y0 + 7 * k], r = 7 * k, w = 21 * k, h2 = 14 * k;
    const b = rct(x0, y0, w, h2, GF) + CLIP(rct(x0, y0, w, h2), cir(C1, r, WF) + cir(C2, r, WF)) + CLIP(cir(C1, r), cir(C2, r, GF)) + rct(x0, y0, w, h2) + CIR(C1, r) + CIR(C2, r) + DOT(C1) + DOT(C2) +
      RT([x0, y0], [x0 + 1, y0], [x0, y0 + 1], 7) + RT([x0 + w, y0], [x0 + w - 1, y0], [x0 + w, y0 + 1], 7) + RT([x0, y0 + h2], [x0 + 1, y0 + h2], [x0, y0 + h2 - 1], 7) + RT([x0 + w, y0 + h2], [x0 + w - 1, y0 + h2], [x0 + w, y0 + h2 - 1], 7) +
      DIM([x0 + w, y0], [x0 + w, y0 + h2], 12, -1) + T(x0 + w + 32, y0 + h2 / 2, "14 cm", 11);
    return svg(290, 180, "가로로 나란히 놓인 지름 14 cm인 두 원이 서로 상대 원의 중심을 지나고, 이 두 원이 꼭 맞게 들어가는 직사각형 안에서 두 원이 겹친 부분과 원 밖의 부분이 색칠됨", b, 330);
  })(), "158 cm", sol(
    `두 원의 지름이 14 cm이므로 반지름은 7 cm이고, 각 원이 서로 다른 원의 중심을 지나므로 직사각형의 가로는 7 + 7 + 7 = 21 (cm), 세로는 14 cm입니다. 원주율을 ${f(22, 7)}로 계산합니다.`,
    `① 두 원이 겹친 부분(가운데): 두 중심과 두 교점을 이으면 한 변이 7 cm인 정삼각형 2개가 되어 호 하나의 중심각이 120°입니다. 호 2개의 길이는 2×${f(22, 7)}×7×${f(120, 360)}×2 = ${m(29, 1, 3)} (cm)입니다.`,
    `② 직사각형의 네 귀퉁이 부분 4개: 각각 직사각형의 두 변 7 cm, 7 cm와 사분원의 호 2×${f(22, 7)}×7÷4 = 11 (cm)로 둘러싸여 7 + 7 + 11 = 25 (cm)이고, 4개는 25×4 = 100 (cm)입니다.`,
    `③ 위·아래 가운데 부분 2개: 각각 직사각형의 변 7 cm와 호 2개(중심각이 30°씩)로 둘러싸여 7 + 2×${f(22, 7)}×7×${f(30, 360)}×2 = 7 + ${m(7, 1, 3)} = ${m(14, 1, 3)} (cm)이고, 2개는 ${m(28, 2, 3)} cm입니다.`,
    `따라서 색칠한 부분의 둘레는 ${m(29, 1, 3)} + 100 + ${m(28, 2, 3)} = 158 (cm)입니다.`), {});

  add(164, 108, "부채꼴에서 반원을 뺀 모양의 둘레", p("다음 그림에서 색칠한 부분의 둘레의 길이를 구하여라. (원주율: 3.14)") + (() => {
    const k = 2.6, R = 60 * k, V = [96, 168], Lp = pt(V, R, 150), Rp = pt(V, R, 30), Mc = [(V[0] + Lp[0]) / 2, (V[1] + Lp[1]) / 2], rs = R / 2;
    const sector = `M${fmt(V[0])} ${fmt(V[1])}L${fmt(Lp[0])} ${fmt(Lp[1])}A${fmt(R)} ${fmt(R)} 0 0 1 ${fmt(Rp[0])} ${fmt(Rp[1])}Z`, semi = `M${fmt(Lp[0])} ${fmt(Lp[1])}A${fmt(rs)} ${fmt(rs)} 0 0 1 ${fmt(V[0])} ${fmt(V[1])}Z`;
    const b = `<path d="${sector}" ${GF}/><path d="${semi}" ${WF}/><path d="${sector}"/><path d="${semi.replace("Z", "")}"/>` + ARC(V, 24, 30, 150, { w: 0.9 }) + T(V[0] - 1, V[1] - 38, "120°", 11) + DIM(V, Rp, 12, -1) + BT((V[0] + Rp[0]) / 2 + 30, (V[1] + Rp[1]) / 2 + 22, "60 cm", 11);
    return svg(300, 200, "중심각이 120°이고 반지름이 60 cm인 부채꼴에서, 한 반지름을 지름으로 하는 반원 모양을 뺀 부분이 색칠됨", b, 330);
  })(), "279.8 cm", sol(
    "풀이 기준: 흰 부분은 부채꼴의 한 반지름(60 cm)을 지름으로 하는 반원이고, 색칠한 부분의 둘레는 색칠한 부분을 둘러싼 선 전체의 길이입니다.",
    "색칠한 부분의 둘레는 큰 부채꼴의 호, 부채꼴의 곧은 반지름 1개, 반원의 호로 이루어져 있습니다.",
    `큰 부채꼴의 호는 2×3.14×60×${f(120, 360)} = 125.6 (cm), 곧은 선은 60 cm, 반원의 호는 3.14×60÷2 = 94.2 (cm)입니다.`,
    "따라서 둘레는 125.6 + 60 + 94.2 = 279.8 (cm)입니다."), {});

  // 원주를 12등분한 원 그림(12개의 점, 위쪽이 0번, 시계 방향으로 1, 2, …)
  const INSC = (c, R, spec) => {
    const P = i => pt(c, R, 90 - 30 * i);
    let b = CIR(c, R, { w: 1.4 });
    for (let i = 0; i < 12; i++) b += DOT(P(i), 1.8);
    (spec.chords || []).forEach(q => { b += LN(P(q[0]), P(q[1]), { w: 1.2 }); });
    Object.keys(spec.names || {}).forEach(nm => { const i = spec.names[nm], a = pt(c, R + 11, 90 - 30 * i); b += T(a[0], a[1], nm, 11); });
    if (spec.center) b += DOT(c, 2.2);
    return b;
  };
  const insc = (R, spec, w = 150) => svg(2 * R + 36, 2 * R + 30, spec.label || "원 위의 12개의 점이 원주를 12등분하고, 점들을 이은 도형이 그려져 있다", INSC([R + 18, R + 15], R, spec), w);

  add(164, 109, "12등분한 원에서 각의 크기(1)~(4)", p("다음 그림에서 원 위에 있는 12개의 점이 원주를 12등분할 때, 각 ㄱㄴㄷ의 크기를 각각 구하여라.") +
    FIGROW(
      p("(1)") + insc(62, { names: { ㄱ: 9, ㄴ: 5, ㄷ: 2 }, chords: [[9, 5], [5, 2]], center: true, label: "(1) 원 위의 세 점 ㄱ, ㄴ, ㄷ과 두 선분 ㄱㄴ, ㄴㄷ" }),
      p("(2)") + insc(62, { names: { ㄱ: 0, ㄴ: 2, ㄷ: 8 }, chords: [[0, 2], [2, 8]], center: true, label: "(2) 원 위의 세 점 ㄱ, ㄴ, ㄷ과 두 선분 ㄱㄴ, ㄴㄷ(ㄴㄷ은 원의 중심을 지남)" }),
      p("(3)") + insc(62, { names: { ㄱ: 9, ㄴ: 11, ㄷ: 0 }, chords: [[9, 11], [11, 0]], center: true, label: "(3) 원 위의 세 점 ㄱ, ㄴ, ㄷ과 두 선분 ㄱㄴ, ㄴㄷ" }),
      p("(4)") + insc(62, { names: { ㄱ: 1, ㄴ: 5, ㄷ: 2 }, chords: [[1, 5], [5, 2]], center: true, label: "(4) 원 위의 세 점 ㄱ, ㄴ, ㄷ과 두 선분 ㄱㄴ, ㄴㄷ" })),
    "(1) 75° (2) 60° (3) 135° (4) 15°", sol(
      "원주를 12등분하면 이웃한 두 점 사이의 호는 모두 360°÷12 = 30°이고, 한 호에 대한 원주각은 그 호의 중심각의 반이므로 15°입니다.",
      "각 ㄱㄴㄷ은 점 ㄴ을 지나지 않는 호 ㄱㄷ에 대한 원주각이므로, 그 호 안에 들어 있는 30°짜리 호의 개수에 15°를 곱하면 됩니다.",
      "(1) 호 ㄱㄷ(점 ㄴ이 없는 쪽)은 30°짜리 5개이므로 15°×5 = 75°입니다.",
      "(2) 선분 ㄴㄷ이 원의 중심을 지나므로 호 ㄱㄷ(점 ㄴ이 없는 쪽)은 30°짜리 4개이고 15°×4 = 60°입니다.",
      "(3) 호 ㄱㄷ(점 ㄴ이 없는 쪽)은 30°짜리 9개이므로 15°×9 = 135°입니다.",
      "(4) 호 ㄱㄷ(점 ㄴ이 없는 쪽)은 30°짜리 1개이므로 15°×1 = 15°입니다."), { similarOf: "6-2-u5-e6-mission-1" });

  // =====================================================================
  // 165쪽 (인쇄 171쪽) 110~114
  // =====================================================================
  add(165, 110, "12등분한 원에서 삼각형의 세 내각 (1)~(3)", p("다음 그림에서 원 위에 있는 12개의 점이 원주를 12등분할 때, 삼각형 ㄱㄴㄷ의 세 내각의 크기를 각각 구하여라.") +
    FIGROW(
      p("(1)") + insc(62, { names: { ㄱ: 11, ㄴ: 9, ㄷ: 2 }, chords: [[11, 9], [9, 2], [2, 11]], center: true, label: "(1) 원 위의 세 점 ㄱ, ㄴ, ㄷ을 꼭짓점으로 하는 삼각형" }),
      p("(2)") + insc(62, { names: { ㄱ: 11, ㄴ: 9, ㄷ: 5 }, chords: [[11, 9], [9, 5], [5, 11]], center: true, label: "(2) 원 위의 세 점 ㄱ, ㄴ, ㄷ을 꼭짓점으로 하는 삼각형(변 ㄱㄷ은 원의 중심을 지남)" }),
      p("(3)") + insc(62, { names: { ㄱ: 11, ㄴ: 8, ㄷ: 0 }, chords: [[11, 8], [8, 0], [0, 11]], center: true, label: "(3) 원 위의 세 점 ㄱ, ㄴ, ㄷ을 꼭짓점으로 하는 삼각형" })),
    "(1) 각 ㄱ 105°, 각 ㄴ 45°, 각 ㄷ 30° (2) 각 ㄱ 60°, 각 ㄴ 90°, 각 ㄷ 30° (3) 각 ㄱ 120°, 각 ㄴ 15°, 각 ㄷ 45°", sol(
      "원주를 12등분하면 이웃한 두 점 사이의 호는 30°이고, 호 하나에 대한 원주각은 15°입니다. 삼각형의 각 꼭짓점의 각은 그 꼭짓점을 지나지 않는 맞은편 호에 대한 원주각입니다.",
      "(1) 각 ㄱ은 호 ㄴㄷ(점 ㄱ이 없는 쪽) 7개이므로 15°×7 = 105°, 각 ㄴ은 호 ㄱㄷ 3개이므로 45°, 각 ㄷ은 호 ㄱㄴ 2개이므로 30°입니다. (105° + 45° + 30° = 180°)",
      "(2) 각 ㄱ은 호 ㄴㄷ 4개이므로 60°, 각 ㄴ은 호 ㄱㄷ 6개이므로 90°, 각 ㄷ은 호 ㄱㄴ 2개이므로 30°입니다. (60° + 90° + 30° = 180°)",
      "(3) 각 ㄱ은 호 ㄴㄷ 8개이므로 120°, 각 ㄴ은 호 ㄱㄷ 1개이므로 15°, 각 ㄷ은 호 ㄱㄴ 3개이므로 45°입니다. (120° + 15° + 45° = 180°)"), { similarOf: "6-2-u5-e6-mission-1" });

  add(165, 111, "12등분한 원에서 두 내각의 크기의 차", p("다음 그림에서 원 위에 있는 12개의 점이 원주를 12등분할 때, 사각형 ㄱㄴㄷㄹ에서 각 ㄴ과 각 ㄹ의 크기의 차를 구하여라.") +
    insc(70, { names: { ㄱ: 0, ㄴ: 10, ㄷ: 7, ㄹ: 4 }, chords: [[0, 10], [10, 7], [7, 4], [4, 0]], center: true, label: "원 위의 네 점 ㄱ, ㄴ, ㄷ, ㄹ을 꼭짓점으로 하는 사각형" }, 180),
    "30°", sol(
      "원주를 12등분하면 이웃한 두 점 사이의 호는 30°이고, 호 하나에 대한 원주각은 15°입니다.",
      "각 ㄴ은 호 ㄱㄷ(점 ㄴ이 없는 쪽) 7개에 대한 원주각이므로 15°×7 = 105°입니다.",
      "각 ㄹ은 호 ㄷㄱ(점 ㄹ이 없는 쪽) 5개에 대한 원주각이므로 15°×5 = 75°입니다.",
      "따라서 두 각의 크기의 차는 105° − 75° = 30°입니다."), { similarOf: "6-2-u5-e6-mission-1" });

  add(165, 112, "12등분한 원에서 사각형의 네 내각", p("다음 그림에서 원 위에 있는 12개의 점이 원주를 12등분할 때, 사각형 ㄱㄴㄷㄹ의 네 내각의 크기를 각각 구하여라.") +
    insc(70, { names: { ㄱ: 0, ㄴ: 11, ㄷ: 9, ㄹ: 4 }, chords: [[0, 11], [11, 9], [9, 4], [4, 0]], center: true, label: "원 위의 네 점 ㄱ, ㄴ, ㄷ, ㄹ을 꼭짓점으로 하는 사각형" }, 180),
    "각 ㄱ 105°, 각 ㄴ 135°, 각 ㄷ 75°, 각 ㄹ 45°", sol(
      "원주를 12등분하면 이웃한 두 점 사이의 호는 30°이고, 호 하나에 대한 원주각은 15°입니다. 각 꼭짓점의 각은 그 꼭짓점을 지나지 않는 맞은편 호에 대한 원주각입니다.",
      "각 ㄱ은 호 ㄴㄹ(점 ㄱ이 없는 쪽) 7개이므로 105°, 각 ㄴ은 호 ㄱㄷ 9개이므로 135°, 각 ㄷ은 호 ㄴㄹ(점 ㄷ이 없는 쪽) 5개이므로 75°, 각 ㄹ은 호 ㄷㄱ 3개이므로 45°입니다.",
      "네 각의 합은 105° + 135° + 75° + 45° = 360°입니다."), { similarOf: "6-2-u5-e6-mission-1" });

  link(165, 113, "원에 내접하는 삼각형(변 ㄴㄷ이 지름)", "6-2-u5-practice-89", "6-2-u5-e6-mission-2");

  add(165, 114, "원 안의 정삼각형과 정오각형", p("오른쪽 그림과 같이 원 안에 정삼각형과 정오각형이 그려져 있다. 각 ㉮, ㉯의 크기를 각각 구하여라. (단, 겹치는 꼭짓점을 지나는 두 도형의 대칭축은 일치한다.)") + (() => {
    const c = [90, 90], R = 70, T3 = [0, 120, 240].map(a => pt(c, R, a)), P5 = [0, 72, 144, 216, 288].map(a => pt(c, R, a));
    const inter = (a, b, c2, d) => { const x1 = a[0], y1 = a[1], x2 = b[0], y2 = b[1], x3 = c2[0], y3 = c2[1], x4 = d[0], y4 = d[1], den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4); const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den; return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)]; };
    const X = inter(T3[0], T3[1], P5[1], P5[2]), Z = inter(T3[1], T3[2], P5[3], P5[4]);
    const mark = (v, a, b2, s) => { const u = q => { const dx = q[0] - v[0], dy = q[1] - v[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; }, ua = u(a), ub = u(b2), bis = [ua[0] + ub[0], ua[1] + ub[1]], bl = Math.hypot(bis[0], bis[1]);
      const p1 = [v[0] + 11 * ua[0], v[1] + 11 * ua[1]], p2 = [v[0] + 11 * ub[0], v[1] + 11 * ub[1]], cross = ua[0] * ub[1] - ua[1] * ub[0];
      return `<path d="M${fmt(p1[0])} ${fmt(p1[1])}A11 11 0 0 ${cross > 0 ? 1 : 0} ${fmt(p2[0])} ${fmt(p2[1])}" stroke-width="0.9"/>` + CL([v[0] + 25 * bis[0] / bl, v[1] + 25 * bis[1] / bl], s, 9); };
    const b = CIR(c, R) + PL(T3, { close: true }) + PL(P5, { close: true }) + mark(X, T3[0], P5[1], "㉮") + mark(Z, T3[2], P5[3], "㉯");
    return svg(180, 180, "원 안에 정삼각형과 정오각형이 한 꼭짓점을 공유하며 그려져 있고, 두 도형의 변이 만나서 생긴 각 ㉮, ㉯가 표시되어 있다", b, 220);
  })(), "㉮ 48°, ㉯ 108°", sol(
    "정삼각형의 이웃한 꼭짓점 사이의 호는 360°÷3 = 120°, 정오각형의 이웃한 꼭짓점 사이의 호는 360°÷5 = 72°입니다. 겹치는 꼭짓점을 지나는 대칭축이 일치하므로, 그 꼭짓점에서 정삼각형의 다음 꼭짓점은 120°, 정오각형의 다음 꼭짓점들은 72°, 144°, … 떨어져 있습니다.",
    "원 안에서 두 현이 만나서 생기는 각의 크기는 마주 보는 두 호의 크기의 합의 절반입니다.",
    "㉮는 마주 보는 호가 72°와 24°(= 144° − 120°)이므로 (72° + 24°)÷2 = 48°입니다.",
    "㉯는 마주 보는 호가 24°(= 144° − 120°)와 192°(= 360° − 168°)이므로 (24° + 192°)÷2 = 108°입니다."), { similarOf: "6-2-u5-e6-example-1" });

  // =====================================================================
  // 166쪽 (인쇄 172쪽) 115~122
  // =====================================================================
  // 꼭짓점 v 에서 점 a, b 쪽으로 가는 두 변 사이의 각 표시(호 + 글자). s 가 없으면 호만.
  const ANG = (v, a, b2, r, s, o = {}) => {
    const u = q => { const dx = q[0] - v[0], dy = q[1] - v[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; }, ua = u(a), ub = u(b2), bis = [ua[0] + ub[0], ua[1] + ub[1]], bl = Math.hypot(bis[0], bis[1]);
    const p1 = [v[0] + r * ua[0], v[1] + r * ua[1]], p2 = [v[0] + r * ub[0], v[1] + r * ub[1]], cross = ua[0] * ub[1] - ua[1] * ub[0];
    let out = `<path d="M${fmt(p1[0])} ${fmt(p1[1])}A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${fmt(p2[0])} ${fmt(p2[1])}" stroke-width="0.9"/>`;
    if (s) { const d = o.d || r + 12, at = [v[0] + d * bis[0] / bl, v[1] + d * bis[1] / bl]; out += o.circle ? CL(at, s, o.fs || 9) : T(at[0], at[1], s, o.fs || 10); }
    return out;
  };
  const crossPt = (a, b, c2, d) => { const x1 = a[0], y1 = a[1], x2 = b[0], y2 = b[1], x3 = c2[0], y3 = c2[1], x4 = d[0], y4 = d[1], den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4), t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den; return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)]; };

  add(166, 115, "직각이등변삼각형과 반원을 번갈아 그린 도형", p("★Jump★ 다음 그림은 직각이등변삼각형과 반원을 교대로 그린 것이며, 가장 작은 원의 반지름은 15 cm이다. 색칠한 부분의 넓이를 구하여라. (단, 원주율은 3.14로 계산한다.)") + (() => {
    const k = 4.4, O = [150, 140], P = (x, y) => [O[0] + x * k, O[1] - y * k], s2 = 15 * Math.SQRT2;
    const semi = r => `M${fmt(O[0] - r * k)} ${fmt(O[1])}A${fmt(r * k)} ${fmt(r * k)} 0 0 1 ${fmt(O[0] + r * k)} ${fmt(O[1])}Z`, tri = h => `M${fmt(P(-h, 0)[0])} ${fmt(O[1])}L${fmt(P(h, 0)[0])} ${fmt(O[1])}L${fmt(O[0])} ${fmt(P(0, h)[1])}Z`;
    const BK = `fill="#111" stroke="#111"`;
    const b = `<path d="${semi(30)}" fill="#fff"/><path d="${tri(30)}" ${BK}/><path d="${semi(s2)}" fill="#fff"/><path d="${tri(s2)}" ${BK}/><path d="${semi(15)}" fill="#fff"/><path d="${tri(15)}" fill="#fff"/>` +
      `<path d="${semi(30)}" fill="none"/><path d="${semi(s2)}" fill="none"/><path d="${semi(15)}" fill="none"/><path d="${tri(15)}" fill="none"/>` + LN(P(-30, 0), P(30, 0)) + DOT(O, 2.4) + DIM(O, P(15, 0), 9, -1) + BT(O[0] + 20, O[1] + 20, "15 cm", 11);
    return svg(300, 175, "아래쪽의 지름이 같은 선 위에 반원과 직각이등변삼각형이 번갈아 겹쳐 있다. 가장 큰 삼각형과 다음 반원 사이, 둘째 삼각형과 가장 작은 반원 사이가 검게 색칠됨", b, 360);
  })(), `290.25 ${sup2}`, sol(
    "풀이 기준: 그림에서 삼각형의 직각을 낀 두 변은 바로 안쪽 반원의 지름과 같고, 반원은 삼각형의 안쪽에 꼭 맞게 닿아 있습니다.",
    "가장 작은 반원은 반지름이 15 cm이므로 (반지름)×(반지름) = 15×15 = 225입니다.",
    "그 바깥의 삼각형(가운데 삼각형)은 직각을 낀 두 변이 30 cm인 직각이등변삼각형이므로 넓이가 30×30÷2 = 450 (cm²)입니다. 이 삼각형 2개를 붙이면 한 변이 30 cm인 정사각형이므로 (빗변)×(빗변) = 30×30×2 = 1800입니다. 둘째 반원의 지름이 이 빗변이므로 (지름)×(지름) = 1800, (반지름)×(반지름) = 1800÷4 = 450입니다.",
    "가장 큰 삼각형은 직각을 낀 두 변이 둘째 반원의 지름이므로 넓이가 (지름)×(지름)÷2 = 1800÷2 = 900 (cm²)입니다.",
    "색칠한 부분은 (가장 큰 삼각형 − 둘째 반원) + (가운데 삼각형 − 가장 작은 반원)이므로 (900 − 3.14×450÷2) + (450 − 3.14×225÷2) = (900 − 706.5) + (450 − 353.25) = 193.5 + 96.75 = 290.25 (cm²)입니다."), {});

  add(166, 116, "원 안의 정삼각형과 정오각형에서 각의 크기", p("원 안에 정삼각형 ㄱㄴㄷ과 정오각형 ㄷㄹㅁㅂㅅ을 오른쪽과 같이 그렸다. 점 ㅇ이 원의 중심일 때, 각 ㅂㅇㄴ의 크기를 구하여라. (단, 겹치는 꼭짓점을 지나는 두 도형의 대칭축은 일치한다.)") + (() => {
    const c = [100, 98], R = 74, A = { ㄷ: -30, ㄹ: 42, ㅁ: 114, ㅂ: 186, ㅅ: 258, ㄱ: 90, ㄴ: 210 }, Pn = nm => pt(c, R, A[nm]);
    let b = CIR(c, R) + [["ㄱ", "ㄴ"], ["ㄴ", "ㄷ"], ["ㄷ", "ㄱ"], ["ㄷ", "ㄹ"], ["ㄹ", "ㅁ"], ["ㅁ", "ㅂ"], ["ㅂ", "ㅅ"], ["ㅅ", "ㄷ"]].map(q => LN(Pn(q[0]), Pn(q[1]))).join("") + LN(c, Pn("ㅂ")) + LN(c, Pn("ㄴ")) + DOT(c, 2.4) + T(c[0] + 10, c[1] - 14, "ㅇ", 11) + ANG(c, Pn("ㅂ"), Pn("ㄴ"), 16);
    Object.keys(A).forEach(nm => { const q = pt(c, R + 11, A[nm]); b += T(q[0], q[1], nm, 11); });
    return svg(200, 200, "원 안에 정삼각형 ㄱㄴㄷ과 정오각형 ㄷㄹㅁㅂㅅ이 점 ㄷ을 공유하며 그려져 있고, 원의 중심 ㅇ에서 점 ㅂ, ㄴ으로 선분을 그었다", b, 240);
  })(), "24°", sol(
    "정삼각형의 이웃한 꼭짓점 사이의 호는 360°÷3 = 120°, 정오각형의 이웃한 꼭짓점 사이의 호는 360°÷5 = 72°이며, 중심 ㅇ에서 본 각의 크기는 호의 크기와 같습니다.",
    "겹치는 꼭짓점 ㄷ을 지나는 대칭축이 일치하므로 점 ㄷ에서 점 ㅂ까지의 호는 72°×3 = 216°이고, 점 ㄷ에서 점 ㄴ까지의 호는 120°×2 = 240°입니다. (두 호는 점 ㄷ에서 같은 방향으로 센 호입니다.)",
    "따라서 각 ㅂㅇㄴ은 두 호의 차이므로 240° − 216° = 24°입니다."), { similarOf: "6-2-u5-e6-example-1" });

  add(166, 117, "원주의 6등분점으로 만든 선분에서 각의 크기", p("오른쪽 그림에서 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ은 원주의 6등분점이다. 각 ㉠과 각 ㉡의 크기를 각각 구하여라.") + (() => {
    const c = [100, 98], R = 74, A = { ㄱ: 90, ㅂ: 30, ㅁ: -30, ㄹ: -90, ㄷ: -150, ㄴ: 150 }, Pn = nm => pt(c, R, A[nm]);
    const Xp = crossPt(Pn("ㄴ"), Pn("ㄹ"), Pn("ㄷ"), Pn("ㅁ"));
    let b = CIR(c, R) + [["ㄴ", "ㄹ"], ["ㄴ", "ㅁ"], ["ㄷ", "ㅁ"], ["ㄷ", "ㄹ"]].map(q => LN(Pn(q[0]), Pn(q[1]))).join("") + Object.keys(A).map(nm => DOT(Pn(nm), 1.8)).join("") +
      ANG(Xp, Pn("ㅁ"), Pn("ㄹ"), 12, "㉠", { circle: true, d: 26 }) + ANG(Pn("ㅁ"), Pn("ㄴ"), Pn("ㄷ"), 18, "㉡", { circle: true, d: 34 });
    Object.keys(A).forEach(nm => { const q = pt(c, R + 11, A[nm]); b += T(q[0], q[1], nm, 11); });
    return svg(200, 200, "원주를 6등분하는 점 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ 중 선분 ㄴㄹ, ㄴㅁ, ㄷㅁ, ㄷㄹ이 그려져 있고, 선분 ㄴㄹ과 ㄷㅁ이 만나서 생긴 각 ㉠과 점 ㅁ에서의 각 ㉡이 표시되어 있다", b, 240);
  })(), "㉠ 60°, ㉡ 30°", sol(
    "원주를 6등분하면 이웃한 두 점 사이의 호는 360°÷6 = 60°이고, 호 하나에 대한 원주각은 30°입니다.",
    "각 ㉡은 호 ㄴㄷ(60°)에 대한 원주각이므로 60°÷2 = 30°입니다.",
    "각 ㉠은 선분 ㄴㄹ과 선분 ㄷㅁ이 원 안에서 만나서 생긴 각이므로, 마주 보는 두 호(호 ㅁㄹ와 호 ㄷㄴ, 각각 60°)의 합의 절반입니다. (60° + 60°)÷2 = 60°입니다."), { similarOf: "6-2-u5-e6-mission-2" });

  add(166, 118, "원의 중심과 두 현에서 각의 크기", p("다음 그림에서 점 ㄱ은 원의 중심일 때, 각 ㉮의 크기를 구하시오.") + (() => {
    const R = 72, c = [100, 92], r2 = d => d * Math.PI / 180, A = [c[0] - R * Math.cos(r2(12)), c[1] - R * Math.sin(r2(12))], B = [c[0] + R * Math.cos(r2(12)), A[1]];
    const x = (A[0] * Math.tan(r2(40)) + B[0] * Math.tan(r2(38))) / (Math.tan(r2(40)) + Math.tan(r2(38))), Tt = [x, A[1] - (x - A[0]) * Math.tan(r2(40))];
    const b = CIR(c, R) + LN(A, B) + LN(A, Tt) + LN(B, Tt) + LN(A, c) + LN(c, B) + DOT(c, 2.4) + T(c[0], c[1] + 14, "ㄱ", 11) +
      ANG(A, Tt, B, 22, "㉮", { circle: true, d: 36 }) + ANG(B, Tt, A, 24, "38°", { d: 44, fs: 10 }) + ANG(B, A, c, 18, "12°", { d: 36, fs: 10 });
    return svg(200, 200, "점 ㄱ이 중심인 원에서, 한 현의 양 끝에서 원 위의 한 점에 선분을 긋고 중심으로도 선분을 그었다. 현과 이루는 각이 오른쪽 끝에서 38°와 12°, 왼쪽 끝에서 ㉮이다", b, 240);
  })(), "40°", sol(
    "점 ㄱ(중심)과 현의 양 끝점으로 이루어진 삼각형은 두 변이 반지름으로 같은 이등변삼각형이므로 현의 왼쪽 끝에서의 각도 12°이고, 중심에서의 각은 180° − 12° − 12° = 156°입니다.",
    "중심각이 156°인 호의 반대쪽 호는 360° − 156° = 204°이므로, 이 호에 대한 원주각(원 위의 점에서 현의 두 끝점을 본 각)은 204°÷2 = 102°입니다.",
    "삼각형의 세 각의 합은 180°이므로 ㉮ = 180° − 102° − 38° = 40°입니다."), { similarOf: "6-2-u5-e6-example-2" });

  // ---- 굴러가는 원 그림 ----
  const ROLLFIG = (r, rl, label, w = 300) => {
    const k = 9, y = 78, c1 = [48, y - r * k], c2 = [w - 56, y - r * k];
    return svg(w, 110, label, LN([10, y], [w - 10, y], { w: 1.3 }) + CIR(c1, r * k) + DOT(c1) + LN(c1, pt(c1, r * k, 30)) + T(c1[0] + r * k + 14, c1[1] - 14, rl, 11) + CIR(c2, r * k) + DOT(c2) + `<path d="M${c1[0] + r * k + 24} ${c1[1] + 6}L${c2[0] - r * k - 20} ${c1[1] + 6}" stroke-dasharray="3 2.4" stroke-width="0.9"/><path d="M${c2[0] - r * k - 26} ${c1[1] + 2}l8 4l-8 4" stroke-width="1"/>`, w + 20);
  };
  add(166, 119, "한 바퀴 굴러간 원이 지나간 자리의 넓이", p("반지름이 5 cm인 원이 직선을 따라 한 바퀴 굴러 이동하였다. 원이 지나간 자리의 넓이를 구하여라. (단, 원주율은 3으로 계산한다.)") + ROLLFIG(4, "5 cm", "직선 위에서 반지름이 5 cm인 원이 오른쪽으로 한 바퀴 굴러 이동하는 그림"), `375 ${sup2}`, sol(
    "원이 한 바퀴 구르면 원의 중심은 원주만큼 움직이므로 2×3×5 = 30 (cm)를 갑니다.",
    "원이 지나간 자리는 가로 30 cm, 세로(원의 지름) 10 cm인 직사각형과, 양 끝의 반원 2개(= 원 1개)입니다.",
    "직사각형의 넓이는 30×10 = 300 (cm²), 원의 넓이는 3×5×5 = 75 (cm²)이므로 원이 지나간 자리의 넓이는 300 + 75 = 375 (cm²)입니다."), { similarOf: "6-2-u5-e5-exploration" });

  add(166, 120, "5초 동안 굴러간 원이 지나간 자리의 넓이", p("반지름이 2 cm인 원이 직선을 따라 굴러 이동하였다. 1초에 3 cm씩 가는 빠르기로 5초 동안 이동하였다면 원이 지나간 자리의 넓이는 몇 cm²인가? (단, 원주율은 3.14로 계산한다.)") + ROLLFIG(3, "2 cm", "직선 위에서 반지름이 2 cm인 원이 오른쪽으로 굴러 이동하는 그림"), `72.56 ${sup2}`, sol(
    "원의 중심은 1초에 3 cm씩 5초 동안 3×5 = 15 (cm)를 움직였습니다.",
    "원이 지나간 자리는 가로 15 cm, 세로(원의 지름) 4 cm인 직사각형과, 양 끝의 반원 2개(= 원 1개)입니다.",
    "직사각형의 넓이는 15×4 = 60 (cm²), 원의 넓이는 3.14×2×2 = 12.56 (cm²)이므로 지나간 자리의 넓이는 60 + 12.56 = 72.56 (cm²)입니다."), { similarOf: "6-2-u5-e5-exploration" });

  add(166, 121, "정사각형의 둘레를 한 바퀴 돈 원이 지나간 자리", p("반지름이 3 cm인 원이 한 변이 9 cm인 정사각형의 둘레를 그림과 같이 한 바퀴 돌았다. 원이 지나간 자리의 넓이를 구하여라. (단, 원주율은 3으로 계산한다.)") + (() => {
    const k = 8, x0 = 40, y0 = 62, s = 9 * k, r = 3 * k, c = [x0 + 2, y0 - r];
    const b = rct(x0, y0, s, s) + CIR(c, r) + DOT(c) + LN(c, pt(c, r, 30)) + T(c[0] + r + 22, c[1] - 6, "3 cm", 11) + `<path d="M${c[0] + r + 8} ${c[1] + 14}L${c[0] + r + 36} ${c[1] + 14}l-6 -3m6 3l-6 3" stroke-width="1"/>` +
      DIM([x0 + s, y0], [x0 + s, y0 + s], 9, -1) + T(x0 + s + 26, y0 + s / 2, "9 cm", 11);
    return svg(210, 160, "한 변이 9 cm인 정사각형의 위쪽 변 왼쪽 끝 위에 반지름이 3 cm인 원이 있고, 오른쪽으로 돌기 시작한다", b, 240);
  })(), `324 ${sup2}`, sol(
    "원이 정사각형의 바깥쪽 둘레를 따라 한 바퀴 돌면, 지나간 자리는 길이가 9 cm이고 폭이 원의 지름 6 cm인 직사각형 4개와 네 모서리의 부채꼴(중심각 90°) 4개입니다.",
    "직사각형 4개의 넓이는 9×6×4 = 216 (cm²)입니다. 네 모서리의 부채꼴(반지름 6 cm, 중심각 90°) 4개를 모으면 반지름이 6 cm인 원 1개가 되므로 3×6×6 = 108 (cm²)입니다.",
    "따라서 원이 지나간 자리의 넓이는 216 + 108 = 324 (cm²)입니다."), { similarOf: "6-2-u5-e5-exploration" });

  add(166, 122, "직사각형의 변을 따라 도는 원이 지나간 부분", p("가로가 20 cm이고 세로가 10 cm인 직사각형의 변을 따라 지름이 10 cm인 원이 돌고 있다. 직사각형의 변을 따라 한 바퀴 돌아 제자리로 왔을 때, 이 원이 지나간 부분의 넓이를 구하여라. (원주율: 3)") + (() => {
    const k = 6, x0 = 50, y0 = 70, w = 20 * k, h = 10 * k, r = 5 * k, c = [x0 + 20, y0 - r];
    const b = rct(x0, y0, w, h) + CIR(c, r) + DOT(c) + `<path d="M${c[0] + r + 6} ${c[1] - r + 4}Q${c[0] + r + 24} ${c[1] - r - 8} ${c[0] + r + 24} ${c[1]}l-3 -6m3 6l4 -6" stroke-width="1"/>` +
      DIM([x0, y0], [x0 + w, y0], 8, 1) + BT(x0 + w / 2, y0 + 17, "20 cm", 10) + DIM([x0 + w, y0], [x0 + w, y0 + h], 9, -1) + T(x0 + w + 30, y0 + h / 2, "10 cm", 11);
    return svg(230, 170, "가로 20 cm, 세로 10 cm인 직사각형의 윗변 왼쪽 위에 지름이 10 cm인 원이 있고, 오른쪽으로 돌기 시작한다", b, 270);
  })(), `900 ${sup2}`, sol(
    "원이 직사각형의 바깥쪽을 한 바퀴 돌면 지나간 자리는 폭이 원의 지름 10 cm인 직사각형 모양 4개와 네 모서리의 부채꼴(중심각 90°) 4개입니다.",
    "가로 변을 따라 지나간 부분은 20×10 = 200 (cm²)가 2개이므로 400 cm², 세로 변을 따라 지나간 부분은 10×10 = 100 (cm²)가 2개이므로 200 cm²입니다.",
    "네 모서리의 부채꼴(반지름 10 cm, 중심각 90°) 4개를 모으면 반지름이 10 cm인 원 1개가 되므로 3×10×10 = 300 (cm²)입니다.",
    "따라서 원이 지나간 부분의 넓이는 400 + 200 + 300 = 900 (cm²)입니다."), { similarOf: "6-2-u5-e5-exploration" });

  // =====================================================================
  // 167쪽 (인쇄 173쪽) 123~130
  // =====================================================================
  add(167, 123, "2바퀴 굴러간 원이 지나간 자리의 넓이", p(`지름이 14 cm인 원이 직선 위에서 2바퀴 굴러 이동하였다. 이때 원이 지나간 자리의 넓이는 몇 cm²인가? (단, 원주율은 ${m(3, 1, 7)}로 한다.)`) + (() => {
    const k = 4.5, r = 7 * k, y = 80, cs = [44, 150, 256];
    const b = LN([10, y], [300, y], { w: 1.3 }) + cs.map((x, i) => `<circle cx="${x}" cy="${y - r}" r="${r}" ${i === 1 ? 'stroke-dasharray="3 2.4" stroke-width="0.9"' : ""}/>`).join("") + DOT([cs[2], y - r]) + LN([cs[0], y - 2 * r], [cs[0], y], { w: 0.9 }) + T(cs[0] + 2, y - 2 * r - 9, "14 cm", 10, "middle");
    return svg(310, 100, "직선 위에서 지름이 14 cm인 원이 오른쪽으로 굴러 가는 그림(처음 위치, 중간 위치는 점선, 마지막 위치)", b, 360);
  })(), `1386 ${sup2}`, sol(
    `원이 한 바퀴 구르면 원의 중심은 원주만큼 움직이므로 14×${m(3, 1, 7)} = 14×${f(22, 7)} = 44 (cm)를 갑니다. 2바퀴 구르면 44×2 = 88 (cm)를 갑니다.`,
    "원이 지나간 자리는 가로 88 cm, 세로(원의 지름) 14 cm인 직사각형과, 양 끝의 반원 2개(= 원 1개)입니다.",
    `직사각형의 넓이는 88×14 = 1232 (cm²), 원의 넓이는 7×7×${f(22, 7)} = 154 (cm²)이므로 지나간 자리의 넓이는 1232 + 154 = 1386 (cm²)입니다.`), { similarOf: "6-2-u5-e5-exploration" });

  add(167, 124, "정사각형의 둘레를 한 바퀴 돈 원이 지나간 자리(원 5 cm)", p("그림과 같이 반지름이 5 cm인 원이 있다. 이 원이 한 변이 18 cm인 정사각형의 둘레를 따라 한 바퀴 돌 때 원이 지나간 자리의 넓이는 몇 cm²인가? (원주율: 3.1)") + (() => {
    const k = 5.5, x0 = 24, s = 18 * k, r = 5 * k, y0 = 14 + 2 * r, c = [x0 + s / 2, y0 - r];
    const b = rct(x0, y0, s, s) + CIR(c, r) + DOT(c) + LN(c, pt(c, r, 150)) + BT(c[0] - 6, c[1] - 8, "5 cm", 10) + DIM([x0, y0 + s], [x0 + s, y0 + s], 8, -1) + BT(x0 + s / 2, y0 + s + 17, "18 cm", 10);
    return svg(150, 190, "한 변이 18 cm인 정사각형의 윗변 위에 반지름이 5 cm인 원이 놓여 있다", b, 180);
  })(), `1030 ${sup2}`, sol(
    "원이 지나간 자리는 한 변이 18 cm이고 폭이 원의 지름 10 cm인 직사각형 4개와 네 모서리의 부채꼴(중심각 90°) 4개입니다.",
    "직사각형 4개의 넓이는 18×10×4 = 720 (cm²)입니다. 네 모서리의 부채꼴(반지름 10 cm, 중심각 90°) 4개를 모으면 반지름이 10 cm인 원 1개가 되므로 3.1×10×10 = 310 (cm²)입니다.",
    "따라서 원이 지나간 자리의 넓이는 720 + 310 = 1030 (cm²)입니다."), { similarOf: "6-2-u5-e5-exploration" });

  add(167, 125, "정삼각형의 둘레를 따라 움직인 원이 지나간 자리", p("오른쪽 그림과 같이 한 변이 30 cm인 정삼각형의 둘레를 따라 반지름이 5 cm인 원을 움직였다. 원이 지나간 자리의 넓이는 몇 cm²인가? (원주율: 3.14)") + (() => {
    const k = 3.6, s = 30 * k, A = [30, 140], B = [30 + s, 140], Cc = [30 + s / 2, 140 - s * Math.sqrt(3) / 2], r = 5 * k, c = [B[0] + 6, B[1] - 22];
    const b = PL([A, B, Cc], { close: true, fill: "#e6e6e6" }) + CIR(c, r) + DOT(c) + LN(c, pt(c, r, 20)) + T(c[0] + r + 14, c[1] - 6, "5 cm", 10) + DIM(A, Cc, 9, 1) + BT(A[0] + 20, A[1] - s * 0.6, "30 cm", 10);
    return svg(210, 160, "한 변이 30 cm인 정삼각형의 오른쪽 아래 꼭짓점 가까이에 반지름이 5 cm인 원이 있고 변을 따라 움직인다", b, 250);
  })(), `1214 ${sup2}`, sol(
    "원이 정삼각형의 바깥쪽 둘레를 따라 한 바퀴 돌면 지나간 자리는 한 변이 30 cm이고 폭이 원의 지름 10 cm인 직사각형 3개와 세 모서리의 부채꼴 3개입니다.",
    "직사각형 3개의 넓이는 30×10×3 = 900 (cm²)입니다. 세 모서리의 부채꼴(반지름 10 cm)은 중심각의 합이 360°이므로 반지름이 10 cm인 원 1개와 같아 3.14×10×10 = 314 (cm²)입니다.",
    "따라서 원이 지나간 자리의 넓이는 900 + 314 = 1214 (cm²)입니다."), { similarOf: "6-2-u5-e5-exploration" });

  add(167, 126, "정삼각형의 둘레를 한 바퀴 도는 작은 원", p(`한 변이 20 cm인 정삼각형의 둘레를 지름이 4 cm인 원으로 한 바퀴 돌리려고 한다. 원이 지나간 자리의 넓이를 구하여라. (원주율: ${m(3, 1, 7)})`) + (() => {
    const k = 6, s = 20 * k, A = [52, 120], B = [52 + s, 120], Cc = [52 + s / 2, 120 - s * Math.sqrt(3) / 2], r = 2 * k, c = [A[0] - 26, A[1] - 8];
    const b = PL([A, B, Cc], { close: true }) + CIR(c, r) + DOT(c) + LN([c[0] - r * 0.7, c[1] + r * 0.7], [c[0] + r * 0.7, c[1] - r * 0.7], { w: 0.9 }) + T(c[0] - 10, c[1] - r - 7, "4 cm", 10) + DIM(A, B, 8, -1) + BT((A[0] + B[0]) / 2, A[1] + 18, "20 cm", 10);
    return svg(205, 150, "한 변이 20 cm인 정삼각형의 왼쪽 아래 꼭짓점 가까이에 지름이 4 cm인 원이 있다", b, 230);
  })(), `${m(290, 2, 7)} ${sup2}`, sol(
    "원의 지름이 4 cm이므로 반지름은 2 cm입니다. 원이 지나간 자리는 한 변이 20 cm이고 폭이 원의 지름 4 cm인 직사각형 3개와 세 모서리의 부채꼴 3개입니다.",
    "직사각형 3개의 넓이는 20×4×3 = 240 (cm²)입니다. 세 모서리의 부채꼴(반지름 4 cm)은 중심각의 합이 360°이므로 반지름이 4 cm인 원 1개와 같아 " + `${m(3, 1, 7)}×4×4 = ${f(22, 7)}×16 = ${m(50, 2, 7)} (cm²)입니다.`,
    `따라서 원이 지나간 자리의 넓이는 240 + ${m(50, 2, 7)} = ${m(290, 2, 7)} (cm²)입니다.`), { similarOf: "6-2-u5-e5-exploration" });

  add(167, 127, "사각형의 변을 따라 돈 원의 중심이 움직인 거리", p("오른쪽 그림과 같은 사각형의 변을 따라 반지름의 길이가 1 cm인 원이 1바퀴 돌았을 때, 원의 중심이 움직인 거리를 구하여라. (원주율: 3)") + (() => {
    const k = 12, A = [44, 100], B = [44 + 10 * k, 100], D = [44, 100 - 4 * k], Cc = [44 + 5.40 * k, 100 - 6.51 * k], r = k;
    const c = [(Cc[0] + D[0]) / 2 - 8, (Cc[1] + D[1]) / 2 - 12];
    const b = PL([A, B, Cc, D], { close: true }) + CIR(c, r) + DOT(c) + DIM(A, D, 8, 1) + BT(A[0] - 18, (A[1] + D[1]) / 2, "4 cm", 10) + DIM(D, Cc, 6, 1) + BT((D[0] + Cc[0]) / 2 - 6, (D[1] + Cc[1]) / 2 + 12, "6 cm", 10) + DIM(Cc, B, 6, 1) + BT((Cc[0] + B[0]) / 2 + 22, (Cc[1] + B[1]) / 2 - 2, "8 cm", 10) + DIM(A, B, 8, -1) + BT((A[0] + B[0]) / 2, A[1] + 17, "10 cm", 10);
    return svg(205, 160, "변의 길이가 4 cm, 6 cm, 8 cm, 10 cm인 사각형의 윗쪽 변 가까이에 반지름이 1 cm인 원이 있다", b, 230);
  })(), "34 cm", sol(
    "원이 사각형의 바깥쪽 둘레를 따라 한 바퀴 돌 때 원의 중심이 움직인 길은, 사각형의 각 변과 같은 길이의 선분 4개와 네 모서리의 부채꼴(중심각의 합 360°)의 호입니다.",
    "선분 4개의 길이의 합은 사각형의 둘레와 같은 4 + 6 + 8 + 10 = 28 (cm)입니다.",
    "네 모서리의 호를 모으면 반지름이 1 cm인 원의 둘레 한 바퀴가 되므로 2×3×1 = 6 (cm)입니다.",
    "따라서 원의 중심이 움직인 거리는 28 + 6 = 34 (cm)입니다."), { similarOf: "6-2-u5-e5-mission-1" });

  add(167, 128, "평행사변형의 변을 따라 돈 원의 중심이 움직인 거리", p("오른쪽 그림과 같이 평행사변형 ㄱㄴㄷㄹ의 변을 따라 반지름의 길이가 1 cm인 원 ㅇ이 1바퀴 돌았을 때, 원의 중심이 움직인 거리를 구하여라. (원주율: 3.1)") + (() => {
    const k = 22, Nn = [26, 100], Dd = [26 + 4 * k, 100], G = [Nn[0] + 1.73 * k, 100 - k], Rr = [Dd[0] + 1.73 * k, 100 - k], c = [(G[0] + Rr[0]) / 2, G[1] - k - 1];
    const b = PL([Nn, Dd, Rr, G], { close: true }) + CIR(c, k) + DOT(c) + T(c[0] - 1, c[1] + 10, "ㅇ", 9) + T(c[0] + k + 12, c[1] - 2, "1 cm", 10) + T(G[0] - 9, G[1] - 2, "ㄱ", 11) + T(Rr[0] + 9, Rr[1] - 2, "ㄹ", 11) + T(Nn[0] - 10, Nn[1] + 5, "ㄴ", 11) + T(Dd[0] + 9, Dd[1] + 7, "ㄷ", 11) +
      DIM(Nn, Dd, 7, -1) + BT((Nn[0] + Dd[0]) / 2, Nn[1] + 17, "4 cm", 10) + DIM(Dd, Rr, 7, -1) + T(Rr[0] + 24, (Dd[1] + Rr[1]) / 2 + 5, "2 cm", 10);
    return svg(230, 150, "밑변이 4 cm, 다른 변이 2 cm인 평행사변형 ㄱㄴㄷㄹ의 윗변 위에 반지름이 1 cm인 원 ㅇ이 놓여 있다", b, 270);
  })(), "18.2 cm", sol(
    "원이 평행사변형의 바깥쪽 둘레를 따라 한 바퀴 돌 때 원의 중심이 움직인 길은, 평행사변형의 각 변과 같은 길이의 선분 4개와 네 모서리의 부채꼴의 호입니다.",
    "선분 4개의 길이의 합은 평행사변형의 둘레와 같은 (4 + 2)×2 = 12 (cm)입니다.",
    "네 모서리의 호를 모으면 반지름이 1 cm인 원의 둘레 한 바퀴가 되므로 2×3.1×1 = 6.2 (cm)입니다.",
    "따라서 원의 중심이 움직인 거리는 12 + 6.2 = 18.2 (cm)입니다."), { similarOf: "6-2-u5-e5-mission-1" });

  add(167, 129, "정오각형의 둘레를 한 바퀴 돈 원이 지나간 자리", p("오른쪽 그림과 같이 반지름의 길이가 3 cm인 원을 한 변의 길이가 8 cm인 정오각형의 변을 따라 한 바퀴 돌렸을 때, 원이 지나간 자리의 넓이를 구하여라. (원주율: 3.1)") + (() => {
    const k = 7.5, cx = 95, cy = 110, Rr = 8 * k / (2 * Math.sin(Math.PI / 5)), V = [0, 1, 2, 3, 4].map(i => pt([cx, cy], Rr, 90 + 72 * i)), r = 3 * k, c = [V[4][0] + 6, V[4][1] - 30];
    const b = PL(V, { close: true }) + CIR(c, r, {}) + DOT(c) + LN(c, pt(c, r, 20)) + T(c[0] + r + 14, c[1] - 6, "3 cm", 10) + DIM(V[2], V[3], 6, -1) + BT((V[2][0] + V[3][0]) / 2, V[2][1] + 15, "8 cm", 10);
    return svg(210, 190, "한 변이 8 cm인 정오각형의 오른쪽 위 꼭짓점 가까이에 반지름이 3 cm인 원이 있다", b, 250);
  })(), `351.6 ${sup2}`, sol(
    "원이 정오각형의 바깥쪽 둘레를 따라 한 바퀴 돌면 지나간 자리는 한 변이 8 cm이고 폭이 원의 지름 6 cm인 직사각형 5개와 다섯 모서리의 부채꼴 5개입니다.",
    "직사각형 5개의 넓이는 8×6×5 = 240 (cm²)입니다. 다섯 모서리의 부채꼴(반지름 6 cm)은 중심각의 합이 360°이므로 반지름이 6 cm인 원 1개와 같아 3.1×6×6 = 111.6 (cm²)입니다.",
    "따라서 원이 지나간 자리의 넓이는 240 + 111.6 = 351.6 (cm²)입니다."), { similarOf: "6-2-u5-e5-exploration" });

  add(167, 130, "직사각형의 변을 따라 돈 원의 중심이 이동한 거리", p("오른쪽 그림과 같이 반지름의 길이가 3 cm인 원을 직사각형의 변을 따라 한 바퀴 돌렸을 때, 원의 중심이 이동한 거리를 구하여라. (원주율: 3.14)") + (() => {
    const k = 6, x0 = 60, y0 = 56, w = 8 * k, h = 10 * k, r = 3 * k, c = [x0 + w / 2 + 4, y0 - r];
    const b = rct(x0, y0, w, h) + `<rect x="${x0 - r}" y="${y0 - r}" width="${w + 2 * r}" height="${h + 2 * r}" rx="${r}" stroke-dasharray="1.5 2.4" stroke-width="1.1"/>` + CIR(c, r) + DOT(c) + LN(c, pt(c, r, 20)) + T(c[0] + r + 12, c[1] - 8, "3 cm", 10) + DIM([x0, y0], [x0, y0 + h], 9, 1) + T(x0 - 33, y0 + h / 2, "10 cm", 10) + DIM([x0, y0 + h], [x0 + w, y0 + h], 6, -1) + BT(x0 + w / 2, y0 + h + 14, "8 cm", 10);
    return svg(180, 175, "가로 8 cm, 세로 10 cm인 직사각형의 윗변 위에 반지름이 3 cm인 원이 있고, 원의 중심이 움직이는 길이 점선으로 직사각형을 둘러싸고 있다", b, 210);
  })(), "54.84 cm", sol(
    "원의 중심이 움직인 길은, 직사각형의 각 변과 같은 길이의 선분 4개와 네 모서리의 부채꼴의 호입니다.",
    "선분 4개의 길이의 합은 직사각형의 둘레와 같은 (8 + 10)×2 = 36 (cm)입니다.",
    "네 모서리의 호를 모으면 반지름이 3 cm인 원의 둘레 한 바퀴가 되므로 2×3.14×3 = 18.84 (cm)입니다.",
    "따라서 원의 중심이 이동한 거리는 36 + 18.84 = 54.84 (cm)입니다."), { similarOf: "6-2-u5-e5-mission-1" });

  // =====================================================================
  // 168쪽 (인쇄 174쪽) 131~137
  // =====================================================================
  // 동물 그림(염소·소)을 간단한 실루엣으로
  const ANIMAL = (x, y, flip = 1) => `<g transform="translate(${x} ${y}) scale(${flip} 1)" fill="#111" stroke="none"><ellipse cx="0" cy="0" rx="11" ry="6"/><circle cx="-12" cy="-5" r="3.6"/><rect x="-8" y="3" width="2.2" height="8"/><rect x="-3" y="3" width="2.2" height="8"/><rect x="4" y="3" width="2.2" height="8"/><rect x="8" y="3" width="2.2" height="8"/><path d="M10 -2l5 -3l0 2z"/></g>`;
  add(168, 131, "연못 둘레에서 염소가 움직일 수 있는 부분의 둘레", p("정사각형 모양의 연못이 있다. 이 연못의 한 꼭짓점에 오른쪽 그림과 같이 길이가 10 m인 끈을 매어서 염소에게 풀을 뜯을 수 있게 하려고 한다. 이 염소가 가장 멀리까지 움직일 때, 염소가 움직일 수 있는 부분의 둘레의 길이를 구하여라. (단, 연못 안으로는 염소가 들어갈 수 없으며, 원주율은 3으로 계산한다.)") + (() => {
    const k = 8, x0 = 24, y0 = 30, s = 5 * k, Cn = [x0 + s, y0 + s];
    const b = rct(x0, y0, s, s, `fill="#bdbdbd"`) + `<path d="M${Cn[0]} ${Cn[1]}C${Cn[0] + 24} ${Cn[1] + 12} ${Cn[0] + 30} ${Cn[1] - 26} ${Cn[0] + 54} ${Cn[1] - 8}S${Cn[0] + 84} ${Cn[1] - 18} ${Cn[0] + 100} ${Cn[1] - 6}" stroke-width="1.1"/>` + ANIMAL(Cn[0] + 116, Cn[1] - 2, 1) +
      T(Cn[0] + 60, Cn[1] - 30, "10 m", 10) + DIM([x0, y0 + s], [x0 + s, y0 + s], 7, -1) + T(x0 + s / 2, y0 + s + 18, "5 m", 10) + DIM([x0 + s, y0], [x0 + s, y0 + s], 7, -1) + T(x0 + s + 18, y0 + s / 2, "5 m", 10);
    return svg(210, 110, "한 변이 5 m인 정사각형 연못의 오른쪽 아래 꼭짓점에 길이가 10 m인 끈으로 염소가 매여 있다", b, 260);
  })(), "60 m", sol(
    "풀이 기준: 움직일 수 있는 부분의 둘레는 연못의 둘레를 뺀 바깥쪽 테두리(호들)의 길이입니다.",
    "염소는 끈이 10 m이므로 묶여 있는 꼭짓점을 중심으로 반지름이 10 m, 중심각이 360° − 90° = 270°인 부채꼴 모양을 움직일 수 있습니다. 이 호의 길이는 2×3×10×" + f(270, 360) + " = 45 (m)입니다.",
    "끈이 연못의 이웃한 두 꼭짓점을 돌아가면 남는 끈은 10 − 5 = 5 (m)이고, 중심각이 90°인 부채꼴을 2개 더 움직일 수 있습니다. 이 호 하나의 길이는 2×3×5×" + f(90, 360) + " = 7.5 (m)이므로 2개는 15 m입니다.",
    "따라서 움직일 수 있는 부분의 둘레는 45 + 15 = 60 (m)입니다."), { similarOf: "6-2-u5-e5-mission-6" });

  add(168, 132, "정사각형 울타리의 꼭짓점에 묶인 소가 움직일 수 있는 부분", p("다음 그림과 같이 한 변이 8 m인 정사각형 모양의 울타리의 한 꼭짓점에 길이가 10 m인 끈으로 소를 묶어 놓았다. 소가 움직일 수 있는 부분의 넓이는 최대 몇 m²인가? (단, 원주율은 3.14이고 울타리 안으로는 소가 들어갈 수 없다.)") + (() => {
    const k = 8, x0 = 36, y0 = 24, s = 8 * k, Cn = [x0 + s, y0 + s];
    const b = rct(x0, y0, s, s) + DASH([x0, y0], [x0 + s, y0]) + DIM([x0, y0], [x0 + s, y0], 7, 1) + T(x0 + s / 2, y0 - 12, "8 m", 10) + DIM([x0, y0], [x0, y0 + s], 7, 1) + T(x0 - 22, y0 + s / 2, "8 m", 10) +
      `<path d="M${Cn[0]} ${Cn[1]}C${Cn[0] + 8} ${Cn[1] + 10} ${Cn[0] + 12} ${Cn[1] - 4} ${Cn[0] + 20} ${Cn[1] + 2}" stroke-width="1.1"/>` + ANIMAL(Cn[0] + 36, Cn[1] + 4, 1) + T(Cn[0] + 30, Cn[1] - 8, "10 m", 10);
    return svg(190, 140, "한 변이 8 m인 정사각형 울타리의 오른쪽 아래 꼭짓점에 길이가 10 m인 끈으로 소가 매여 있다", b, 230);
  })(), "241.78 m²", sol(
    "소는 끈이 10 m이므로 묶여 있는 꼭짓점을 중심으로 반지름이 10 m, 중심각이 360° − 90° = 270°인 부채꼴 모양을 움직일 수 있습니다. 넓이는 3.14×10×10×" + f(270, 360) + " = 235.5 (m²)입니다.",
    "끈이 울타리의 이웃한 두 꼭짓점을 돌아가면 남는 끈은 10 − 8 = 2 (m)이고, 반지름이 2 m이고 중심각이 90°인 부채꼴을 2개 더 움직일 수 있습니다. 넓이는 3.14×2×2×" + f(90, 360) + "×2 = 6.28 (m²)입니다.",
    "따라서 소가 움직일 수 있는 부분의 넓이는 235.5 + 6.28 = 241.78 (m²)입니다."), { similarOf: "6-2-u5-e5-example-4" });

  link(168, 133, "정사각형 염소 우리와 6 m 끈", "6-2-u5-practice-72", "6-2-u5-e5-mission-6");

  add(168, 134, "정사각형 두 개의 둘레를 도는 원의 중심이 지나는 길이", p("오른쪽 그림과 같이 한 변이 8 cm인 정사각형 2개가 놓여 있다. 반지름이 2 cm인 원이 정사각형 2개로 이루어진 도형의 둘레를 따라 회전하면서 1바퀴 돌 때 원의 중심이 지나는 길이는 몇 cm인가? (원주율: 3.1)") + (() => {
    const k = 6, x0 = 60, y0 = 36, s = 8 * k;
    const b = rct(x0, y0, s, s) + rct(x0 + s, y0 + s, s, s) + CIR([x0 - 12, y0 - 12 + 4], 2 * k);
    return svg(210, 150, "한 변이 8 cm인 정사각형 두 개가 한 꼭짓점에서 서로 만나도록 비스듬히 놓여 있고, 왼쪽 위 정사각형의 왼쪽 위에 반지름이 2 cm인 원이 있다", b, 250);
  })(), "74.6 cm", sol(
    "원이 도형의 바깥쪽 둘레를 따라 돌 때 원의 중심은 도형의 둘레에서 2 cm 떨어져서 움직입니다. 도형의 둘레는 8×4×2 = 64 (cm)입니다.",
    "볼록한 모서리 6곳에서는 반지름 2 cm인 사분원의 호가 더해지고, 호 하나의 길이는 2×3.1×2÷4 = 3.1 (cm)이므로 3.1×6 = 18.6 (cm)가 더해집니다.",
    "두 정사각형이 만나는 곳의 오목한 모서리 2곳에서는 변을 따라 가는 길이가 2 cm씩 두 번 줄어 4 cm씩, 모두 8 cm가 빠집니다.",
    "따라서 원의 중심이 지나는 길이는 64 + 18.6 − 8 = 74.6 (cm)입니다."), { similarOf: "6-2-u5-e5-mission-1" });

  link(168, 135, "도형의 둘레를 도는 원의 중심이 지나간 길이", "6-2-u5-practice-73", "6-2-u5-e5-example-1");

  add(168, 136, "정사각형 안에서 자유롭게 움직이는 원이 지나갈 수 있는 영역", p("오른쪽 그림과 같이 한 변의 길이가 8 cm인 정사각형 안에서 반지름의 길이가 1 cm인 원이 자유롭게 움직인다. 원이 움직일 수 있는 영역의 넓이를 구하여라. (원주율: 3.1)") + (() => {
    const k = 10, x0 = 20, y0 = 16, s = 8 * k, c = [x0 + 3 * k, y0 + 1.5 * k];
    const b = rct(x0, y0, s, s) + CIR(c, k) + DOT(c) + LN(c, pt(c, k, 160)) + T(c[0] + k + 16, c[1] + 2, "1 cm", 10) + DIM([x0 + s, y0], [x0 + s, y0 + s], 9, -1) + T(x0 + s + 26, y0 + s / 2, "8 cm", 10);
    return svg(170, 130, "한 변이 8 cm인 정사각형 안에 반지름이 1 cm인 원이 있다", b, 200);
  })(), `63.1 ${sup2}`, sol(
    "원의 중심이 움직일 수 있는 곳은 정사각형의 각 변에서 1 cm씩 안쪽인, 한 변이 8 − 2 = 6 (cm)인 정사각형 안입니다.",
    "원이 움직일 수 있는 영역은 이 정사각형(6×6 = 36 cm²), 그 네 변 바깥에 붙는 폭 1 cm인 직사각형 4개(6×1×4 = 24 cm²), 네 모서리의 사분원 4개(합하면 반지름 1 cm인 원 1개 = 3.1×1×1 = 3.1 cm²)로 이루어져 있습니다.",
    "따라서 영역의 넓이는 36 + 24 + 3.1 = 63.1 (cm²)입니다."), { similarOf: "6-2-u5-e5-example-1" });

  link(168, 137, "큰 정삼각형의 변을 따라 굴린 작은 정삼각형의 꼭짓점이 움직인 거리", "6-2-u5-practice-75", "6-2-u5-e5-example-3");

  // =====================================================================
  // 169쪽 (인쇄 175쪽) 138~144
  // =====================================================================
  add(169, 138, "도형의 둘레를 따라 돈 원이 지나간 자리의 바깥쪽 둘레", p("다음 그림과 같이 반지름의 길이가 1 cm인 원의 중심이 도형의 둘레를 따라 회전하면서 1바퀴 돌았다. 원이 지나간 자리 중에서 바깥쪽의 둘레는 몇 cm인가? (원주율: 3)") + (() => {
    const k = 9, x0 = 30, y0 = 28, P = [[0, 0], [16, 0], [16, 6], [11, 6], [11, 10], [5, 10], [5, 6], [0, 6]].map(q => [x0 + q[0] * k, y0 + q[1] * k]);
    const c = [x0, y0 + 3 * k];
    const b = PL(P, { close: true }) + CIR(c, k) + `<path d="M${c[0] - 22} ${c[1] - 8}l0 32l-3 -7m3 7l3 -7" stroke-width="1"/>` + DIM(P[0], P[1], 9, 1) + BT((P[0][0] + P[1][0]) / 2, y0 - 14, "16 cm", 10) + DIM(P[1], P[2], 10, -1) + T(P[1][0] + 28, (P[1][1] + P[2][1]) / 2, "6 cm", 10) + DIM(P[3], P[4], 7, -1) + T(P[3][0] + 22, (P[3][1] + P[4][1]) / 2 + 6, "4 cm", 10);
    return svg(230, 150, "가로 16 cm, 세로 6 cm인 직사각형 아래 가운데에 가로 6 cm, 세로 4 cm인 직사각형이 붙은 T자 모양 도형의 왼쪽 변 위에 반지름이 1 cm인 원이 있다", b, 270);
  })(), "57 cm", sol(
    "도형의 둘레는 16 + 6 + 5 + 4 + 6 + 4 + 5 + 6 = 52 (cm)입니다.",
    "원의 중심이 도형의 둘레를 따라 움직이므로, 원이 지나간 자리의 바깥쪽 둘레는 도형의 둘레에서 1 cm 떨어진 선입니다.",
    "볼록한 모서리 6곳에서는 반지름 1 cm인 사분원의 호가 더해지고, 호 하나의 길이는 2×3×1÷4 = 1.5 (cm)이므로 1.5×6 = 9 (cm)가 더해집니다. 오목한 모서리 2곳에서는 변을 따라 가는 길이가 1 cm씩 두 번 줄어 2 cm씩, 모두 4 cm가 빠집니다.",
    "따라서 바깥쪽의 둘레는 52 + 9 − 4 = 57 (cm)입니다."), { similarOf: "6-2-u5-e5-mission-1" });

  add(169, 139, "(보류) 원형 로봇청소기가 닿지 않는 부분의 넓이", p("다음 그림과 같은 방을 반지름의 길이가 20 cm인 원형 로봇청소기로 청소할 때, 청소기가 닿지 않는 부분의 넓이를 구하여라. (단, 방과 가구는 모두 직사각형이고 탁자, 책장, 책상 밑에는 청소기가 들어갈 수 없다. 원주율: 3)"), "", "", { hold: true, holdReason: "교재 그림에 방과 가구의 치수(숫자)가 없어 문제 조건을 정할 수 없음" });

  add(169, 140, "직사각형 안쪽을 한 바퀴 돈 원이 칠하지 못한 부분", p("오른쪽 그림과 같이 가로, 세로의 길이가 각각 8 cm, 6 cm인 직사각형의 내부에서 반지름의 길이가 1 cm인 원이 변을 따라 한 바퀴 돌 때, 원이 지나간 자리에는 페인트가 칠해진다고 한다. 원의 중심이 A에서 출발하여 다시 점 A까지 왔을 때, 직사각형의 내부에서 페인트가 칠해지지 않은 부분의 넓이를 구하여라. (원주율: 3.14)") + (() => {
    const k = 10, x0 = 34, y0 = 16, w = 8 * k, h = 6 * k, band = `<path d="M${x0 + k} ${y0 + h - k}L${x0 + w - k} ${y0 + h - k}L${x0 + w - k} ${y0 + k}L${x0 + 4 * k} ${y0 + k}" stroke="${GR}" stroke-width="${2 * k}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    const A = [x0 + k, y0 + h - k], B = [x0 + 4 * k, y0 + k];
    const b = CLIP(rct(x0, y0, w, h), band) + rct(x0, y0, w, h) + CIR(A, k, { fill: "#a9a9a9" }) + CIR(B, k, { fill: "#a9a9a9" }) + DOT(A) + DOT(B) + T(A[0] + 8, A[1] + 1, "A", 10) + LN(B, pt(B, k, 270), { w: 0.9 }) + T(B[0] - 24, B[1] + 10, "1 cm", 9) +
      `<path d="M${A[0] + 20} ${A[1]}l16 0l-4 -3m4 3l-4 3" stroke-width="1"/>` + DIM([x0, y0], [x0, y0 + h], 9, 1) + T(x0 - 22, y0 + h / 2, "6 cm", 10) + DIM([x0, y0 + h], [x0 + w, y0 + h], 6, -1) + T(x0 + w / 2, y0 + h + 17, "8 cm", 10);
    return svg(190, 130, "가로 8 cm, 세로 6 cm인 직사각형의 안쪽에서 반지름이 1 cm인 원이 점 A에서 출발하여 변을 따라 오른쪽, 위쪽으로 지나가며 칠한 자리가 색칠되어 있다", b, 230);
  })(), `8.86 ${sup2}`, sol(
    "원의 중심이 A에서 출발하여 직사각형의 안쪽 변을 따라 한 바퀴 돌아 다시 A로 오면, 변에서 지름 2 cm 이내가 모두 칠해집니다. 칠해지지 않는 부분은 가운데의 직사각형과 네 모서리의 작은 조각 4개입니다.",
    "가운데 직사각형은 가로가 8 − 2×2 = 4 (cm), 세로가 6 − 2×2 = 2 (cm)이므로 넓이가 4×2 = 8 (cm²)입니다.",
    "모서리의 조각 하나는 한 변이 1 cm인 정사각형에서 반지름 1 cm인 사분원을 뺀 것이므로 1×1 − 3.14×1×1÷4 = 0.215 (cm²)이고, 4개는 0.86 cm²입니다.",
    "따라서 칠해지지 않은 부분의 넓이는 8 + 0.86 = 8.86 (cm²)입니다."), { similarOf: "6-2-u5-e5-mission-1" });

  add(169, 141, "정육각형 말뚝의 꼭짓점에 묶인 소가 움직일 수 있는 영역", p("다음 그림과 같이 정육각형 모양의 말뚝의 점 ㄱ에 소가 9 m의 줄에 매여져 있다. 말뚝의 한 변의 길이가 6 m라고 할 때, 소가 움직일 수 있는 영역의 넓이를 구하여라. (단, 정육각형 모양 안으로는 소가 들어갈 수 없으며, 원주율은 3.1로 계산한다.)") + (() => {
    const k = 8, c = [86, 100], Hx = i => pt(c, 6 * k, 90 - 60 * i), V = [0, 1, 2, 3, 4, 5].map(Hx), G = V[1];
    const b = PL(V, { close: true }) + `<path d="M${fmt(G[0])} ${fmt(G[1])}L${fmt(G[0] + 9 * k * Math.cos(rad(25)))} ${fmt(G[1] - 9 * k * Math.sin(rad(25)))}" stroke-width="1.1"/>` + ANIMAL(G[0] + 9 * k * Math.cos(rad(25)) + 14, G[1] - 9 * k * Math.sin(rad(25)) - 6, 1) + T(G[0] + 34, G[1] - 22, "9 m", 10) + DIM(V[5], V[0], 5, 1) + BT((V[5][0] + V[0][0]) / 2 - 12, (V[5][1] + V[0][1]) / 2 - 12, "6 m", 9) + T(G[0] + 9, G[1] + 11, "ㄱ", 11);
    return svg(260, 190, "한 변이 6 m인 정육각형의 오른쪽 위 꼭짓점 ㄱ에 9 m의 줄로 소가 매여 있다", b, 300);
  })(), "176.7 m²", sol(
    "정육각형의 한 내각은 120°이므로 점 ㄱ에서 소는 반지름이 9 m이고 중심각이 360° − 120° = 240°인 부채꼴 모양을 움직일 수 있습니다. 넓이는 3.1×9×9×" + f(240, 360) + " = 167.4 (m²)입니다.",
    "줄이 이웃한 두 꼭짓점을 돌아가면 남는 줄은 9 − 6 = 3 (m)이고, 정육각형의 바깥쪽 각(한 바퀴 360°에서 120°를 뺀 부분의 반)에 해당하는 중심각 60°인 부채꼴을 2개 더 움직일 수 있습니다. 넓이는 3.1×3×3×" + f(60, 360) + "×2 = 9.3 (m²)입니다.",
    "따라서 소가 움직일 수 있는 영역의 넓이는 167.4 + 9.3 = 176.7 (m²)입니다."), { similarOf: "6-2-u5-e5-mission-6" });

  add(169, 142, "직사각형의 안과 밖을 도는 두 원의 중심이 움직인 거리의 합", p("다음 그림과 같이 가로의 길이가 9 cm, 세로의 길이가 6 cm인 직사각형이 있다. 반지름의 길이가 1 cm인 두 원이 직사각형의 변을 따라 각각 내부와 외부에서 한 바퀴 돌 때, 두 원의 중심이 움직인 거리의 합을 구하여라. (원주율: 3.1)") + (() => {
    const k = 12, x0 = 50, y0 = 40, w = 9 * k, h = 6 * k, c1 = [x0 + 20, y0 - k], c2 = [x0 + 5 * k, y0 + k];
    const b = rct(x0, y0, w, h) + CIR(c1, k) + DOT(c1) + LN(c1, pt(c1, k, 20)) + T(c1[0] + k + 20, c1[1] - 2, "1 cm", 10) + CIR(c2, k) + DOT(c2) + LN(c2, pt(c2, k, 20)) + T(c2[0] + k + 20, c2[1] - 6, "1 cm", 10) +
      DIM([x0, y0], [x0, y0 + h], 8, 1) + T(x0 - 24, y0 + h / 2, "6 cm", 10) + DIM([x0, y0 + h], [x0 + w, y0 + h], 6, -1) + T(x0 + w / 2, y0 + h + 17, "9 cm", 10);
    return svg(215, 160, "가로 9 cm, 세로 6 cm인 직사각형의 윗변 바깥쪽과 안쪽에 반지름이 1 cm인 원이 하나씩 있다", b, 240);
  })(), "58.2 cm", sol(
    "[안쪽에서 도는 원] 원의 중심은 직사각형의 변에서 1 cm씩 안쪽에 있으므로 가로 9 − 2 = 7 (cm), 세로 6 − 2 = 4 (cm)인 직사각형을 따라 움직입니다. 움직인 거리는 (7 + 4)×2 = 22 (cm)입니다.",
    "[바깥쪽에서 도는 원] 원의 중심은 직사각형의 둘레와 같은 길이의 선분 (9 + 6)×2 = 30 (cm)과, 네 모서리의 호(합하면 반지름 1 cm인 원의 둘레) 2×3.1×1 = 6.2 (cm)를 움직입니다. 움직인 거리는 30 + 6.2 = 36.2 (cm)입니다.",
    "따라서 두 원의 중심이 움직인 거리의 합은 22 + 36.2 = 58.2 (cm)입니다."), { similarOf: "6-2-u5-e5-mission-2" });

  link(169, 143, "직사각형을 직선 위에서 1바퀴 굴렸을 때 점 ㄱ이 움직인 거리", "6-2-u5-practice-74", "6-2-u5-e5-mission-3");

  add(169, 144, "네 원의 둘레를 한 바퀴 도는 원의 중심이 움직인 거리", p("다음 그림과 같이 반지름의 길이가 5 cm인 네 원이 서로 접하면서 고정되어 있다. 이때, 반지름이 5 cm이고 중심이 ㅇ인 원이 네 원의 둘레를 1회전할 때, 원의 중심 ㅇ가 움직인 거리를 구하여라. (원주율: 3)") + (() => {
    const k = 4, r = 5 * k, y = 108, xs = [40, 80, 120, 160].map(v => v + 14), cy = y - r, mv = [xs[0] + r * 0.2 - 8, y - 2 * r - Math.sqrt(3) * r * 0.0 - 22];
    const nest = i => [xs[i] + r, y - r - r * Math.sqrt(3)];
    const b = xs.map(x => CIR([x, y - r], r)).join("") + CIR([xs[0] - 4, y - r - 2 * r * 0.88 - 2], r) + `<circle cx="${fmt(nest(0)[0])}" cy="${fmt(nest(0)[1])}" r="${r}" stroke-dasharray="3 2.4" stroke-width="0.9"/><circle cx="${fmt(nest(1)[0])}" cy="${fmt(nest(1)[1])}" r="${r}" stroke-dasharray="3 2.4" stroke-width="0.9"/>` + DOT([xs[0] - 4, y - r - 2 * r * 0.88 - 2]) + T(xs[0] + 4, y - r - 2 * r * 0.88 + 6, "ㅇ", 10);
    return svg(230, 130, "반지름이 5 cm인 네 원이 한 줄로 서로 닿아 있고, 그 위에 반지름이 5 cm인 원 ㅇ이 놓여 있으며 원 ㅇ이 돌아갈 때의 위치가 점선으로 그려져 있다", b, 270);
  })(), "120 cm", sol(
    "움직이는 원의 중심 ㅇ는 고정된 원의 중심에서 5 + 5 = 10 (cm) 떨어진 곳을 지나므로, 각 고정된 원의 중심을 중심으로 하는 반지름이 10 cm인 호를 따라 움직입니다.",
    "이웃한 두 고정된 원의 중심과 움직이는 원의 중심을 이으면 한 변이 10 cm인 정삼각형이 되므로, 가운데 두 원 둘레에서는 중심각이 60°인 호가 위쪽과 아래쪽에 하나씩(각 원마다 2개) 있고, 양 끝의 두 원 둘레에서는 중심각이 360° − 120° = 240°인 호가 하나씩 있습니다.",
    "중심각의 합은 60°×4 + 240°×2 = 720°이므로 원의 중심 ㅇ가 움직인 거리는 반지름 10 cm인 원의 둘레의 2배인 2×3×10×2 = 120 (cm)입니다."), { similarOf: "6-2-u5-e5-mission-5" });

  // 같은 풀이 방법의 심화 유형(유사문제 출처) 연결
  [[164, 105, "6-2-u5-e4-example-4"], [164, 106, "6-2-u5-e1-mission-4"], [164, 107, "6-2-u5-e1-example-3"], [164, 108, "6-2-u5-e4-mission-6"], [166, 115, "6-2-u5-e3-example-1"]]
    .forEach(([pg, no, sid]) => { R[`6-2i-u5-p${pg}-practice-${no}`].similarOf = sid; });
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
