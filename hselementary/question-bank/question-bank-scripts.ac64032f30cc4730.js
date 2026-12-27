
try {
(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("6-1 겉넓이 생성기를 불러오지 못했습니다.");

  const ids = [
    "6-1-u6-e1-exploration", "6-1-u6-e1-example-1", "6-1-u6-e1-example-2",
    "6-1-u6-e1-example-3", "6-1-u6-e1-example-4", "6-1-u6-e1-mission-1",
    "6-1-u6-e1-mission-2", "6-1-u6-e1-mission-3", "6-1-u6-e1-mission-4",
    "6-1-u6-e1-mission-5", "6-1-u6-e1-mission-6"
  ];
  const dirs = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const key = p => Array.isArray(p) ? p.join(",") : String(p);
  const esc = value => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;");
  const num = value => Number(value).toLocaleString("ko-KR");
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const fractionText = (n, d) => {
    const g = gcd(n, d);
    const a = n / g;
    const b = d / g;
    return b === 1 ? String(a) : `${a}/${b}`;
  };
  const fractionMarkup = (n, d) => {
    const g = gcd(n, d);
    const a = n / g;
    const b = d / g;
    if (b === 1) return String(a);
    return `<span class="math-fraction" role="img" aria-label="${b}분의 ${a}"><span>${a}</span><span>${b}</span></span>`;
  };

  const surfaceCells = (size, removed = []) => {
    const gone = new Set(removed.map(key));
    let exposed = 0;
    for (let z = 0; z < size; z += 1) for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
      const p = [x, y, z];
      if (gone.has(key(p))) continue;
      for (const [dx, dy, dz] of dirs) {
        const q = [x + dx, y + dy, z + dz];
        if (q.some(value => value < 0 || value >= size) || gone.has(key(q))) exposed += 1;
      }
    }
    return exposed;
  };
  const surfaceSet = cells => {
    const present = new Set(cells.map(key));
    let exposed = 0;
    for (const [x, y, z] of cells) for (const [dx, dy, dz] of dirs) if (!present.has(key([x + dx, y + dy, z + dz]))) exposed += 1;
    return exposed;
  };
  const hasNeighbor = (p, cells) => dirs.some(([dx, dy, dz]) => cells.has(key([p[0] + dx, p[1] + dy, p[2] + dz])));

  const box = (x, y, z, w, d, h, role = "solid", divisions = null) => ({ x, y, z, w, d, h, role, divisions });
  const contactArea = (a, b) => {
    const overlap = (a0, a1, b0, b1) => Math.max(0, Math.min(a1, b1) - Math.max(a0, b0));
    if (a.x + a.w === b.x || b.x + b.w === a.x) return overlap(a.y, a.y + a.d, b.y, b.y + b.d) * overlap(a.z, a.z + a.h, b.z, b.z + b.h);
    if (a.y + a.d === b.y || b.y + b.d === a.y) return overlap(a.x, a.x + a.w, b.x, b.x + b.w) * overlap(a.z, a.z + a.h, b.z, b.z + b.h);
    if (a.z + a.h === b.z || b.z + b.h === a.z) return overlap(a.x, a.x + a.w, b.x, b.x + b.w) * overlap(a.y, a.y + a.d, b.y, b.y + b.d);
    return 0;
  };
  const boxesSurface = boxes => {
    const isolated = boxes.reduce((sum, item) => sum + 2 * (item.w * item.d + item.w * item.h + item.d * item.h), 0);
    let contacts = 0;
    for (let i = 0; i < boxes.length; i += 1) for (let j = i + 1; j < boxes.length; j += 1) contacts += contactArea(boxes[i], boxes[j]);
    return { isolated, contacts, surface: isolated - 2 * contacts };
  };
  const triangularBoxes = (s, lowerGap, middleGap = lowerGap) => {
    const bottom = [0, s + lowerGap, 2 * (s + lowerGap)].map(x => box(x, 0, 0, s, s, s, "bottom-cube"));
    const middle = [
      (s + lowerGap) / 2,
      (s + lowerGap) / 2 + s + middleGap
    ].map(x => box(x, 0, s, s, s, s, "middle-cube"));
    const top = box(middle[0].x + (s + middleGap) / 2, 0, 2 * s, s, s, s, "top-cube");
    return [...bottom, ...middle, top];
  };

  const explorationBase = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 2, 0], [1, 2, 0], [0, 1, 1], [1, 1, 1], [2, 2, 1], [0, 0, 2], [1, 0, 2], [2, 2, 2]];
  // 2026-11-24: 6학년 변형 추가. pool 0은 원문(3×3×3, 답 16개) 그대로 두고, pool 1·2는 같은 조건을 4×4×4·5×5×5 정육면체로 바꾼 문항이다.
  // 남길 수 있는 가장 적은 개수 k: k개 모두 이웃이 있으면 맞닿은 면이 적어도 올림(k÷2)곳이므로 겉넓이는 6k-2×올림(k÷2) 이하이다.
  const columnCells = columns => columns.flatMap(([x, y, z0, h]) => Array.from({ length: h }, (_, index) => [x, y, z0 + index]));
  const explorationPools = [
    explorationBase,
    // 4×4×4: 바둑판처럼 서로 닿지 않는 8칸에 3층 기둥 4개와 2층 기둥 4개(20개, 맞닿은 면 12곳)
    { size: 4, cells: columnCells([[0, 0, 0, 3], [2, 0, 0, 3], [0, 2, 0, 3], [2, 2, 0, 3], [1, 1, 0, 2], [3, 1, 0, 2], [1, 3, 0, 2], [3, 3, 0, 2]]) },
    // 5×5×5: 서로 닿지 않는 13칸의 아래 2층 막대 13개와 두 모서리 칸의 위 2층 막대 2개(30개, 맞닿은 면 15곳)
    {
      size: 5,
      cells: columnCells([
        ...[[0, 0], [2, 0], [4, 0], [1, 1], [3, 1], [0, 2], [2, 2], [4, 2], [1, 3], [3, 3], [0, 4], [2, 4], [4, 4]].map(([x, y]) => [x, y, 0, 2]),
        [0, 0, 3, 2], [4, 4, 3, 2]
      ])
    }
  ];
  const mission1Base = {
    maxCells: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0], [4, 0, 0], [5, 0, 0], [6, 0, 0], [7, 0, 0]],
    minCells: [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]]
  };
  // 2026-11-24: pool 0은 원문(한 모서리 1cm)이고, pool 1·2는 같은 쌓기나무 8개의 한 모서리를 2cm·3cm로 바꾼 문항이다.
  const mission1Pools = [mission1Base, { ...mission1Base, edge: 2 }, { ...mission1Base, edge: 3 }];
  const mission5Base = [[0, 0, 1], [0, 1, 0], [0, 1, 1], [1, 0, 0], [1, 0, 1], [1, 1, 0], [1, 1, 1], [0, 0, 2]];
  const mission5Pools = [
    mission5Base,
    mission5Base.map(([x, y, z]) => [z, y, x]),
    mission5Base.map(([x, y, z]) => [y, z, x])
  ];

  // 2026-11-30 원본 대조: 원본(인쇄 54·55쪽) 겨냥도처럼 앞면(y가 큰 쪽)을 정면으로 두고 깊이를 오른쪽 위로 비스듬히 그린다(사투영).
  // 예전 등축 투영은 앞면이 비스듬히 돌아가 원본과 달랐다. 보이는 면(앞·오른쪽·위)과 그리는 순서는 그대로다.
  const DX = .45, DY = .33;
  const proj = (ox, oy, s) => (x, y, z) => ({ x: ox + (x - y * DX) * s, y: oy + (y * DY - z) * s });
  // 원본의 회색 음영(예제 1-1·Mission 2·6은 회색, Mission 1은 진한 회색, 예제 1-4는 옅은 회색).
  const SHADE = {
    gray: { "top-face": "#d2d2d2", "front-face": "#a9a9a9", "side-face": "#8c8c8c" },
    dark: { "top-face": "#8f8f8f", "front-face": "#555", "side-face": "#3f3f3f" },
    light: { "top-face": "#efefef", "front-face": "#dedede", "side-face": "#cbcbcb" }
  };
  const shadeAttr = (b, face) => b.shade ? ` style="fill:${SHADE[b.shade][face]};stroke:#222;stroke-width:1.2"` : "";
  // 공용 .geometry-diagram text 규칙(가운데 정렬·11px 굵은 글자)을 글자마다 style로 덮는다.
  const TXT = "font-size:15px;font-weight:400;fill:#222;dominant-baseline:auto";
  const txt = (x, y, value, anchor = "middle", size = 15) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" style="${TXT};font-size:${size}px;text-anchor:${anchor}" data-visual-element="length-label">${esc(value)}</text>`;
  // 점선 호: a→b로 갈 때 side=1이면 왼쪽, -1이면 오른쪽으로 부풀고 길이 글자는 호 바깥에 둔다.
  const arcLabel = (a, b, value, side = 1, bulge = 7) => {
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const nx = (b.y - a.y) / len * side, ny = -(b.x - a.x) / len * side;
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const anchor = nx > .6 ? "start" : nx < -.6 ? "end" : "middle";
    const lift = ny < -.6 ? -1 : ny > .6 ? 12 : 5;
    return `<path d="M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${(mx + nx * bulge * 2).toFixed(1)} ${(my + ny * bulge * 2).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}" style="fill:none;stroke:#444;stroke-width:1;stroke-dasharray:3 3" data-visual-element="dimension-arc"/>${txt(mx + nx * (bulge + 5), my + ny * (bulge + 5) + lift, value, anchor)}`;
  };
  // 문제 그림은 원본처럼 한 단 안에서 알맞은 크기로 줄인다(답 그림은 그대로).
  const sized = (markup, px) => markup.replace('<svg class="geometry-diagram', `<svg style="width:min(${px}px,100%)" class="geometry-diagram`);

  const iso = (b, ox = 50, oy = 190, sx = 10, sy = 7) => {
    const p = proj(ox, oy, sx);
    const gridAttr = b.gridStyle ? ` style="${b.gridStyle}"` : "";
    const c = [p(b.x, b.y, b.z + b.h), p(b.x + b.w, b.y, b.z + b.h), p(b.x + b.w, b.y + b.d, b.z + b.h), p(b.x, b.y + b.d, b.z + b.h)];
    const f = [p(b.x, b.y + b.d, b.z), p(b.x + b.w, b.y + b.d, b.z), c[2], c[3]];
    const s = [p(b.x + b.w, b.y, b.z), p(b.x + b.w, b.y + b.d, b.z), c[2], c[1]];
    const poly = values => values.map(v => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(" ");
    const cls = `source61-surface-e1-face ${b.role || ""}`;
    const lines = [];
    const divisions = b.divisions;
    if (divisions) {
      const [nx, ny, nz] = divisions;
      for (let i = 1; i < nx; i += 1) {
        const x = b.x + b.w * i / nx;
        lines.push(`<line class="source61-surface-e1-grid-line"${gridAttr} x1="${p(x, b.y, b.z + b.h).x.toFixed(1)}" y1="${p(x, b.y, b.z + b.h).y.toFixed(1)}" x2="${p(x, b.y + b.d, b.z + b.h).x.toFixed(1)}" y2="${p(x, b.y + b.d, b.z + b.h).y.toFixed(1)}"/>`);
      }
      for (let j = 1; j < ny; j += 1) {
        const y = b.y + b.d * j / ny;
        lines.push(`<line class="source61-surface-e1-grid-line"${gridAttr} x1="${p(b.x, y, b.z + b.h).x.toFixed(1)}" y1="${p(b.x, y, b.z + b.h).y.toFixed(1)}" x2="${p(b.x + b.w, y, b.z + b.h).x.toFixed(1)}" y2="${p(b.x + b.w, y, b.z + b.h).y.toFixed(1)}"/>`);
      }
      for (let i = 1; i < nx; i += 1) {
        const x = b.x + b.w * i / nx;
        lines.push(`<line class="source61-surface-e1-grid-line"${gridAttr} x1="${p(x, b.y + b.d, b.z).x.toFixed(1)}" y1="${p(x, b.y + b.d, b.z).y.toFixed(1)}" x2="${p(x, b.y + b.d, b.z + b.h).x.toFixed(1)}" y2="${p(x, b.y + b.d, b.z + b.h).y.toFixed(1)}"/>`);
      }
      for (let k = 1; k < nz; k += 1) {
        const z = b.z + b.h * k / nz;
        lines.push(`<line class="source61-surface-e1-grid-line"${gridAttr} x1="${p(b.x, b.y + b.d, z).x.toFixed(1)}" y1="${p(b.x, b.y + b.d, z).y.toFixed(1)}" x2="${p(b.x + b.w, b.y + b.d, z).x.toFixed(1)}" y2="${p(b.x + b.w, b.y + b.d, z).y.toFixed(1)}"/>`);
      }
      for (let j = 1; j < ny; j += 1) {
        const y = b.y + b.d * j / ny;
        lines.push(`<line class="source61-surface-e1-grid-line"${gridAttr} x1="${p(b.x + b.w, y, b.z).x.toFixed(1)}" y1="${p(b.x + b.w, y, b.z).y.toFixed(1)}" x2="${p(b.x + b.w, y, b.z + b.h).x.toFixed(1)}" y2="${p(b.x + b.w, y, b.z + b.h).y.toFixed(1)}"/>`);
      }
      for (let k = 1; k < nz; k += 1) {
        const z = b.z + b.h * k / nz;
        lines.push(`<line class="source61-surface-e1-grid-line"${gridAttr} x1="${p(b.x + b.w, b.y, z).x.toFixed(1)}" y1="${p(b.x + b.w, b.y, z).y.toFixed(1)}" x2="${p(b.x + b.w, b.y + b.d, z).x.toFixed(1)}" y2="${p(b.x + b.w, b.y + b.d, z).y.toFixed(1)}"/>`);
      }
    }
    return `<polygon class="${cls}" points="${poly(c)}" data-visual-element="top-face"${shadeAttr(b, "top-face")}/><polygon class="${cls}" points="${poly(f)}" data-visual-element="front-face"${shadeAttr(b, "front-face")}/><polygon class="${cls}" points="${poly(s)}" data-visual-element="side-face"${shadeAttr(b, "side-face")}/>${lines.join("")}`;
  };
  const visibleVoxelFaces = (b, present, ox, oy, sx, sy) => {
    const p = proj(ox, oy, sx);
    const poly = values => values.map(value => `${value.x.toFixed(1)},${value.y.toFixed(1)}`).join(" ");
    const cls = `source61-surface-e1-face ${b.role || "unit-cube"}`;
    const faces = [];
    if (!present.has(key([b.x, b.y, b.z + 1]))) {
      faces.push(`<polygon class="${cls}" points="${poly([p(b.x, b.y, b.z + 1), p(b.x + 1, b.y, b.z + 1), p(b.x + 1, b.y + 1, b.z + 1), p(b.x, b.y + 1, b.z + 1)])}" data-visual-element="top-face"${shadeAttr(b, "top-face")}/>`);
    }
    if (!present.has(key([b.x, b.y + 1, b.z]))) {
      faces.push(`<polygon class="${cls}" points="${poly([p(b.x, b.y + 1, b.z), p(b.x + 1, b.y + 1, b.z), p(b.x + 1, b.y + 1, b.z + 1), p(b.x, b.y + 1, b.z + 1)])}" data-visual-element="front-face"${shadeAttr(b, "front-face")}/>`);
    }
    if (!present.has(key([b.x + 1, b.y, b.z]))) {
      faces.push(`<polygon class="${cls}" points="${poly([p(b.x + 1, b.y, b.z), p(b.x + 1, b.y + 1, b.z), p(b.x + 1, b.y + 1, b.z + 1), p(b.x + 1, b.y, b.z + 1)])}" data-visual-element="side-face"${shadeAttr(b, "side-face")}/>`);
    }
    return faces.join("");
  };
  const fittedProjection = (boxes, width = 640, height = 360, padding = 30) => {
    const ratio = 9 / 14;
    const projected = [];
    for (const b of boxes) {
      for (const x of [b.x, b.x + b.w]) for (const y of [b.y, b.y + b.d]) for (const z of [b.z, b.z + b.h]) {
        projected.push({ x: x - y * DX, y: y * DY - z });
      }
    }
    if (!projected.length) return { sx: 1, sy: ratio, ox: width / 2, oy: height / 2, width, height };
    const minX = Math.min(...projected.map(point => point.x));
    const maxX = Math.max(...projected.map(point => point.x));
    const minY = Math.min(...projected.map(point => point.y));
    const maxY = Math.max(...projected.map(point => point.y));
    const rawWidth = Math.max(1, maxX - minX);
    const rawHeight = Math.max(1, maxY - minY);
    const scale = Math.min((width - padding * 2) / rawWidth, (height - padding * 2) / rawHeight);
    const geometryWidth = rawWidth * scale;
    const geometryHeight = rawHeight * scale;
    return {
      sx: scale,
      sy: scale,
      ox: (width - geometryWidth) / 2 - minX * scale,
      oy: (height - geometryHeight) / 2 - minY * scale,
      width,
      height
    };
  };
  const normalizeBoxes = boxes => {
    const minX = Math.min(...boxes.map(b => b.x));
    const minY = Math.min(...boxes.map(b => b.y));
    const minZ = Math.min(...boxes.map(b => b.z));
    return boxes.map(b => ({ ...b, x: b.x - minX, y: b.y - minY, z: b.z - minZ }));
  };
  const viewDepth = b => (b.x + b.w / 2) + (b.y + b.d / 2) + (b.z + b.h / 2);
  const boxSvg = (boxes, solved, answer, note = "", extra = null) => {
    const normalized = normalizeBoxes(boxes);
    const sorted = [...normalized].sort((a, b) => viewDepth(a) - viewDepth(b));
    const fit = fittedProjection(sorted);
    if (extra?.pad) fit.height += extra.pad;
    const all = sorted.map(b => iso({ ...b, role: `${b.role || "solid"}${solved ? " is-solved" : ""}` }, fit.ox, fit.oy, fit.sx, fit.sy)).join("") + (extra ? extra(proj(fit.ox, fit.oy, fit.sx)) : "");
    return `<svg class="geometry-diagram source61-surface-e1-diagram" viewBox="0 0 ${fit.width.toFixed(1)} ${fit.height.toFixed(1)}" role="img" aria-label="${esc(note || "직육면체 겉넓이 도형")}" data-model="continuous-boxes">${all}</svg>`;
  };
  const voxelSvg = (size, removed, solved, answer, note, options = {}) => {
    const { presentOverride = null, showRemovedShape = true } = options;
    const cells = [];
    const present = presentOverride || [];
    const selected = present.length ? new Set(present.map(key)) : null;
    for (let z = 0; z < size; z += 1) for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
      const cellKey = key([x, y, z]);
      if (selected ? !selected.has(cellKey) : (solved || showRemovedShape) && removed.has(cellKey)) continue;
      const newlyExposed = solved && [...dirs].some(([dx, dy, dz]) => removed.has(key([x + dx, y + dy, z + dz])));
      cells.push(box(x, y, z, 1, 1, 1, `unit-cube${newlyExposed ? " newly-exposed" : ""}`));
    }
    const normalized = cells.sort((a, b) => viewDepth(a) - viewDepth(b));
    const presentCells = new Set(normalized.map(cell => key([cell.x, cell.y, cell.z])));
    const fit = fittedProjection(normalized, 560, 360, 34);
    const all = normalized.map(b => visibleVoxelFaces({ ...b, role: `${b.role}${solved ? " is-solved" : ""}` }, presentCells, fit.ox, fit.oy, fit.sx, fit.sy)).join("");
    return `<svg class="geometry-diagram source61-surface-e1-diagram" viewBox="0 0 ${fit.width.toFixed(1)} ${fit.height.toFixed(1)}" role="img" aria-label="${esc(note)}" data-model="voxel-grid" data-removed="${esc([...removed].join("|"))}">${all}</svg>`;
  };
  // 원본 예제 1-3·Mission 3 〈그림 1〉: 회색 정육면체의 앞·위·오른쪽 면 가운데에 흰 정사각형 구멍이 있고, 구멍 안으로 안쪽 벽이 보인다.
  // 예제 1-3은 원본처럼 모서리 9cm와 구멍 3cm를 점선 호로 적고, Mission 3은 〈그림 2〉(앞에서 본 모양)에 400cm·100cm를 적는다.
  const tunnelBody = (P, side, hole, solved) => {
    const start = (side - hole) / 2, end = start + hole;
    const pts = values => values.map(value => `${value.x.toFixed(1)},${value.y.toFixed(1)}`).join(" ");
    const face = (name, list) => `<polygon class="source61-surface-e1-tunnel-face ${name}" points="${pts(list)}" style="fill:${SHADE.gray[`${name === "side" ? "side" : name}-face`]};stroke:#222;stroke-width:1.3"/>`;
    const outer = `${face("front", [P(0, side, 0), P(side, side, 0), P(side, side, side), P(0, side, side)])}${face("top", [P(0, 0, side), P(side, 0, side), P(side, side, side), P(0, side, side)])}${face("side", [P(side, 0, 0), P(side, side, 0), P(side, side, side), P(side, 0, side)])}`;
    const holeStyle = solved ? "" : ` style="fill:#fff;stroke:#222;stroke-width:1.2"`;
    const holePoly = (name, list) => `<polygon class="source61-surface-e1-hole ${solved ? "is-solved" : ""}" points="${pts(list)}" data-visual-element="${name}-center-hole"${holeStyle}/>`;
    const front = [P(start, side, start), P(end, side, start), P(end, side, end), P(start, side, end)];
    const top = [P(start, start, side), P(end, start, side), P(end, end, side), P(start, end, side)];
    const right = [P(side, start, start), P(side, end, start), P(side, end, end), P(side, start, end)];
    const wall = (list, fill) => solved ? "" : `<polygon points="${pts(list)}" style="fill:${fill};stroke:#222;stroke-width:.8"/>`;
    const exit = P(end, side, start + hole * DY / DX);
    const walls = `${wall([front[0], front[3], front[2], exit], "#c4c4c4")}${wall([top[0], top[3], { x: top[0].x, y: top[3].y }], "#c4c4c4")}${wall([right[1], right[0], { x: right[1].x, y: right[0].y }], "#dcdcdc")}`;
    return { markup: `${outer}${holePoly("front", front)}${holePoly("top", top)}${holePoly("side", right)}${walls}`, start, end };
  };
  const tunnelSvg = (side, hole, solved, answer, note, mode = "example") => {
    if (mode === "mission") {
      const s1 = 96 / side, P = proj(24 + side * DX * s1, 14 + side * s1, s1);
      const body = tunnelBody(P, side, hole, solved);
      const bottom = 14 + side * s1 + side * DY * s1;
      const left2 = 24 + side * s1 + side * DX * s1 + 78, top2 = bottom - side * s1, size = side * s1;
      const q = v => left2 + v * s1, r = v => bottom - v * s1;
      const st = (side - hole) / 2, en = st + hole;
      const view = `<rect x="${left2.toFixed(1)}" y="${top2.toFixed(1)}" width="${size.toFixed(1)}" height="${size.toFixed(1)}" style="fill:#fff;stroke:#222;stroke-width:1.3" data-visual-element="front-view"/><rect x="${q(st).toFixed(1)}" y="${r(en).toFixed(1)}" width="${(hole * s1).toFixed(1)}" height="${(hole * s1).toFixed(1)}" style="fill:#fff;stroke:#222;stroke-width:1.2"/>`
        + `${arcLabel({ x: left2, y: bottom }, { x: left2, y: top2 }, `${side} cm`, 1)}${arcLabel({ x: left2, y: bottom }, { x: q(side), y: bottom }, `${side} cm`, -1)}${arcLabel({ x: q(en), y: r(st) }, { x: q(en), y: r(en) }, `${hole} cm`, -1, 4)}${arcLabel({ x: q(st), y: r(st) }, { x: q(en), y: r(st) }, `${hole} cm`, -1, 4)}`;
      const captions = `${txt(24 + side * s1 * .62, bottom + 48, "〈그림 1〉")}${txt(left2 + size / 2, bottom + 48, "〈그림 2〉")}`;
      return `<svg class="geometry-diagram source61-surface-e1-diagram source61-surface-e1-tunnel" viewBox="0 0 ${(left2 + size + 70).toFixed(1)} ${(bottom + 58).toFixed(1)}" role="img" aria-label="${esc(note)}" data-model="continuous-centered-three-tunnels" data-side="${side}" data-hole="${hole}">${body.markup}${view}${captions}</svg>`;
    }
    const s1 = 150 / side, left = 66, P = proj(left + side * DX * s1, 14 + side * s1, s1);
    const body = tunnelBody(P, side, hole, solved);
    const labels = `${arcLabel(P(0, side, 0), P(0, side, side), `${side}cm`, 1)}${arcLabel(P(0, side, 0), P(side, side, 0), `${side}cm`, -1)}${arcLabel(P(body.start, side, body.start), P(body.start, side, body.end), `${hole}cm`, 1, 4)}${arcLabel(P(body.start, side, body.start), P(body.end, side, body.start), `${hole}cm`, -1, 4)}`;
    const height = 14 + side * s1 + side * DY * s1 + 34;
    return `<svg class="geometry-diagram source61-surface-e1-diagram source61-surface-e1-tunnel" viewBox="0 0 ${(left + side * s1 + side * DX * s1 + 16).toFixed(1)} ${height.toFixed(1)}" role="img" aria-label="${esc(note)}" data-model="continuous-centered-three-tunnels" data-side="${side}" data-hole="${hole}">${body.markup}${labels}</svg>`;
  };
  const layerMapSvg = (cells, note, size = 3) => {
    const present = new Set(cells.map(key));
    if (size !== 3) {
      // 4층·5층 지도: 아래층부터 1층, 2층 … 으로 적습니다. 5층은 한 줄에 3개, 다음 줄에 2개를 놓습니다.
      const cell = size === 4 ? 26 : 28;
      const perRow = size === 4 ? 4 : 3;
      const gap = size === 4 ? 36 : 40;
      const mapSize = cell * size;
      const rowHeight = mapSize + 58;
      const rows = Math.ceil(size / perRow);
      const width = 594;
      const height = 48 + rows * rowHeight - 46;
      const parts = [];
      for (let z = 0; z < size; z += 1) {
        const row = Math.floor(z / perRow);
        const inRow = Math.min(perRow, size - row * perRow);
        const left = (width - (inRow * mapSize + (inRow - 1) * gap)) / 2 + (z % perRow) * (mapSize + gap);
        const top = 48 + row * rowHeight;
        parts.push(`<text class="source61-surface-e1-layer-label" x="${left + mapSize / 2}" y="${top - 18}" text-anchor="middle">${z + 1}층${z === 0 ? "(아래)" : z === size - 1 ? "(위)" : ""}</text>`);
        for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
          parts.push(`<rect class="source61-surface-e1-layer-cell${present.has(key([x, y, z])) ? " is-present" : ""}" x="${left + x * cell}" y="${top + y * cell}" width="${cell}" height="${cell}"/>`);
        }
      }
      return `<svg class="geometry-diagram source61-surface-e1-diagram source61-surface-e1-layer-map" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(note)}" data-model="${size === 4 ? "four" : "five"}-layer-map">${parts.join("")}</svg>`;
    }
    const cell = 34;
    const starts = [42, 246, 450];
    const labels = ["아래층", "가운데층", "위층"];
    const body = [];
    for (let z = 0; z < 3; z += 1) {
      body.push(`<text class="source61-surface-e1-layer-label" x="${starts[z] + cell * 1.5}" y="30" text-anchor="middle">${labels[z]}</text>`);
      for (let y = 0; y < 3; y += 1) for (let x = 0; x < 3; x += 1) {
        body.push(`<rect class="source61-surface-e1-layer-cell${present.has(key([x, y, z])) ? " is-present" : ""}" x="${starts[z] + x * cell}" y="${48 + y * cell}" width="${cell}" height="${cell}"/>`);
      }
    }
    return `<svg class="geometry-diagram source61-surface-e1-diagram source61-surface-e1-layer-map" viewBox="0 0 594 178" role="img" aria-label="${esc(note)}" data-model="three-layer-map">${body.join("")}</svg>`;
  };
  const comparisonVoxelSvg = (groups, solved, answer, note) => {
    const render = (cells, ox, label) => {
      const boxes = cells.map(([x, y, z]) => box(x, y, z, 1, 1, 1, `unit-cube${solved ? " is-solved" : ""}`));
      const sorted = boxes.sort((a, b) => viewDepth(a) - viewDepth(b));
      const present = new Set(sorted.map(cell => key([cell.x, cell.y, cell.z])));
      return `<text class="source61-surface-e1-label" x="${ox}" y="35" text-anchor="middle">${esc(label)}</text>${sorted.map(b => visibleVoxelFaces(b, present, ox - (Math.max(...cells.map(cell => cell[0])) + 1) * 11, 250, 22, 22)).join("")}`;
    };
    const body = render(groups[0].cells, 175, groups[0].label) + render(groups[1].cells, 465, groups[1].label);
    return `<svg class="geometry-diagram source61-surface-e1-diagram" viewBox="0 0 640 320" role="img" aria-label="${esc(note)}" data-model="voxel-comparison">${body}</svg>`;
  };
  const looseCubesSvg = (count, note) => {
    const cubes = Array.from({ length: count }, (_, index) => {
      const column = index % 4;
      const row = Math.floor(index / 4);
      return iso({ ...box(0, 0, 0, 1, 1, 1, "unit-cube"), shade: "dark" }, 95 + column * 140, 112 + row * 112, 58, 58);
    }).join("");
    return `<svg class="geometry-diagram source61-surface-e1-diagram" viewBox="0 0 640 250" role="img" aria-label="${esc(note)}" data-model="loose-cubes">${cubes}</svg>`;
  };
  const separateCubeSizesSvg = (scale, note) => boxSvg([
    box(0, 0, 0, scale, scale, scale, "small"),
    box(3 * scale, 0, 0, 2 * scale, 2 * scale, 2 * scale, "middle"),
    box(8 * scale, 0, 0, 3 * scale, 3 * scale, 3 * scale, "large")
  ].map(item => ({ ...item, shade: "gray" })), false, "", note);
  // 원본 예제 1-2·Mission 2처럼 간격 길이를 적는다: 예제는 간격 바로 위 정육면체 앞면에, Mission은 아래층 간격 아래에 적는다.
  // 그림이 640 너비 좌표계를 한 단 크기로 줄여 보이므로 글자 크기를 그만큼 키운다(size).
  const gapLabels = (p, below, size) => Object.assign(P => {
    const s = p.side, g = p.lowerGap, m = p.middleGap;
    const lower = [s + g / 2, 2 * s + 1.5 * g].map(x => {
      const q = below ? P(x, s, 0) : P(x, s, s * 1.3);
      return txt(q.x, q.y + (below ? size * 1.15 : size * .35), `${g}cm`, "middle", size);
    }).join("");
    const q = P((s + g) / 2 + s + m / 2, s, 2 * s + s * .3);
    return lower + txt(q.x, q.y + size * .35, `${m}cm`, "middle", size);
  }, { pad: below ? size * 1.4 : 0 });
  const result = (prompt, answer, solution, answerVisual, sourceItemId, poolIndex, verifiedVariantCount = 3, meta = {}) => ({ prompt, answer: String(answer), solution, answerVisual, generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount, sourceItemId, ...meta });

  const generateOne = (kind, p, solved, poolIndex) => {
    if (kind === "exploration") {
      const size = Array.isArray(p) ? 3 : p.size;
      const cells = Array.isArray(p) ? p : p.cells;
      const total = size ** 3;
      const kept = cells.length;
      const remaining = new Set(cells.map(key));
      const removed = new Set();
      for (let z = 0; z < size; z += 1) for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) if (!remaining.has(key([x, y, z]))) removed.add(key([x, y, z]));
      // 생성 시 검산: 남은 칸의 겉넓이가 처음과 같고, 모든 칸에 이웃이 있으며, 한 개 적게 남기면 처음 겉넓이에 닿을 수 없어야 한다.
      const contacts = (6 * kept - surfaceSet(cells)) / 2;
      const fewer = kept - 1;
      const fewerContacts = Math.ceil(fewer / 2);
      const fewerMax = 6 * fewer - 2 * fewerContacts;
      if (remaining.size !== kept || cells.some(c => c.some(v => v < 0 || v >= size)) || surfaceSet(cells) !== 6 * size * size
        || cells.some(([x, y, z]) => !dirs.some(([dx, dy, dz]) => remaining.has(key([x + dx, y + dy, z + dz])))) || fewerMax >= 6 * size * size) {
        throw new Error(`6-1 겉넓이 개념탐구 고정 문항 ${poolIndex + 1}의 남은 정육면체 검산이 맞지 않습니다.`);
      }
      const answer = `${total - kept}개`;
      const visual = solved
        ? `<div class="source61-surface-e1-answer">${voxelSvg(size, removed, true, answer, `작은 정육면체 ${kept}개가 남은 한 가지 방법`, { presentOverride: cells })}${layerMapSvg(cells, `남은 작은 정육면체 ${kept}개의 층별 위치`, size)}</div>`
        : sized(voxelSvg(size, new Set(), false, answer, `작은 정육면체 ${total}개로 만든 ${size}×${size}×${size} 정육면체`).replace(/(<svg[^>]*>)/, '$1<style>.source61-surface-e1-face{fill:#fff!important;stroke:#222!important;stroke-width:1!important}</style>'), 230);
      return { answer, visual, prompt: `오른쪽 그림과 같이 크기가 같은 작은 정육면체 ${total}개로 만든 큰 정육면체에서 작은 정육면체 ㉠개를 덜어내어 새로운 도형을 만들었습니다. 새로 만든 도형의 겉넓이가 처음 정육면체의 겉넓이와 같을 때, ㉠은 최대 얼마입니까? (단, 남은 작은 정육면체들은 적어도 한 면이 이웃한 정육면체와 붙어 있습니다.) ${visual}`, solution: `${fewer}개를 남기면 모든 정육면체에 이웃이 있어야 하므로 맞닿은 면이 적어도 ${fewerContacts}곳입니다. 이때 겉넓이는 많아도 6×${fewer}-2×${fewerContacts}=${fewerMax}cm²이고, 더 적게 남기면 ${fewerMax}cm²보다 커질 수 없습니다. 답 그림처럼 ${kept}개를 남기면 맞닿은 면이 ${contacts}곳이고 겉넓이는 6×${kept}-2×${contacts}=${6 * kept - 2 * contacts}cm²입니다. 따라서 최대 ${total}-${kept}=${answer}를 덜어 낼 수 있습니다.` };
    }
    if (kind === "example-1") {
      const s = p.scale;
      const maxBoxes = [box(0, 0, 0, s, s, s, "small"), box(-2 * s, -s, -s, 2 * s, 2 * s, 2 * s, "middle"), box(0, -2 * s, s, 3 * s, 3 * s, 3 * s, "large")];
      const minBoxes = [box(0, 0, 0, s, s, s, "small"), box(-2 * s, -s, -s, 2 * s, 2 * s, 2 * s, "middle"), box(-2 * s, -2 * s, s, 3 * s, 3 * s, 3 * s, "large")];
      const max = boxesSurface(maxBoxes).surface;
      const min = boxesSurface(minBoxes).surface;
      const answer = `최대 ${num(max)}cm², 최소 ${num(min)}cm²`;
      const visual = solved
        ? `<div class="source61-surface-e1-comparison"><div><strong>가장 큰 경우</strong>${boxSvg(maxBoxes, true, `${num(max)}cm²`, "가장 큰 겉넓이가 되는 배치")}</div><div><strong>가장 작은 경우</strong>${boxSvg(minBoxes, true, `${num(min)}cm²`, "가장 작은 겉넓이가 되는 배치")}</div></div>`
        : sized(separateCubeSizesSvg(s, "서로 붙이기 전의 크기가 다른 정육면체 세 개"), 300);
      return { answer, visual, prompt: `오른쪽 그림과 같이 한 모서리의 길이가 ${s}cm, ${2 * s}cm, ${3 * s}cm인 정육면체가 각각 1개씩 있습니다. 3개의 정육면체를 면과 면이 맞닿도록 하여 새로운 입체도형을 만들었을 때, 겉넓이가 가장 큰 경우와 가장 작은 경우를 각각 구하세요. ${visual}`, solution: `겉넓이의 합에서 맞닿은 면을 두 번씩 뺍니다. 가장 큰 경우는 넓이가 ${s * s}cm²인 면 2곳만 맞닿습니다. 가장 작은 경우는 넓이가 ${4 * s * s}cm²인 면 1곳과 넓이가 ${s * s}cm²인 면 2곳이 맞닿습니다. ${answer}입니다.` };
    }
    if (kind === "example-2") {
      const boxes = triangularBoxes(p.side, p.lowerGap, p.middleGap);
      const surface = boxesSurface(boxes).surface;
      const answer = `${num(surface)}cm²`;
      const visual = solved ? boxSvg(boxes, solved, answer, "간격이 있는 정육면체 여섯 개") : sized(boxSvg(boxes, solved, answer, "간격이 있는 정육면체 여섯 개", gapLabels(p, false, 34)), 280);
      return { answer, visual, prompt: `한 변의 길이가 ${p.side}cm인 정육면체 6개를 오른쪽 그림과 같이 쌓았을 때, 겉넓이를 구하세요. ${visual}`, solution: `정육면체 6개를 따로 놓았을 때의 겉넓이에서 서로 맞닿은 부분을 두 번씩 뺍니다. 아래층과 가운데층은 4곳, 가운데층과 위층은 2곳이 맞닿고, 맞닿은 넓이의 합은 ${boxesSurface(boxes).contacts}cm²입니다. 따라서 겉넓이는 ${answer}입니다.` };
    }
    if (kind === "example-3") {
      const unit = p.side / 3;
      const area = 6 * p.side * p.side + 12 * p.side * unit - 18 * unit * unit;
      const answer = `${num(area)}cm²`;
      const visual = tunnelSvg(p.side, unit, solved, answer, `${p.side}cm 정육면체의 각 면 중심을 세 방향으로 관통한 ${unit}cm 정사각형 구멍`);
      if (!solved) return { answer, visual: sized(visual, 280), prompt: `오른쪽 입체도형은 한 모서리의 길이가 ${p.side}cm인 정육면체 모양에서 그림과 같이 한 변이 ${unit}cm인 정사각형 모양의 굴이 각 면의 중앙을 관통하도록 파 놓은 것입니다. 이 입체도형의 겉넓이를 구하세요. ${sized(visual, 280)}` };
      return { answer, visual, prompt: `오른쪽 입체도형은 한 모서리의 길이가 ${p.side}cm인 정육면체 모양에서 그림과 같이 한 변이 ${unit}cm인 정사각형 모양의 굴이 각 면의 중앙을 관통하도록 파 놓은 것입니다. 이 입체도형의 겉넓이를 구하세요. ${visual}`, solution: `바깥쪽 여섯 면에서 구멍 6개의 넓이를 빼고, 세 구멍의 안쪽 벽 넓이를 더합니다. 세 구멍이 가운데에서 겹치는 부분은 한 번만 세어 정리하면 6×${p.side}²+12×${p.side}×${unit}-18×${unit}²=${answer}입니다.` };
    }
    if (kind === "example-4") {
      const ratio = (p.nx + p.ny + p.nz) / 3;
      const answer = `${ratio}배`;
      // 원본 예제 1-4: 옅은 회색 정육면체에 나눈 선을 점선으로 그린다.
      const visual = solved ? boxSvg([box(0, 0, 0, p.side, p.side, p.side, "partitioned-solid", [p.nx, p.ny, p.nz])], solved, answer, `정육면체를 ${p.nx}·${p.ny}·${p.nz}칸으로 나눈 모습`)
        : sized(boxSvg([{ ...box(0, 0, 0, p.side, p.side, p.side, "partitioned-solid", [p.nx, p.ny, p.nz]), shade: "light", gridStyle: "stroke:#333;stroke-width:1;stroke-dasharray:3 3" }], solved, answer, `정육면체를 ${p.nx}·${p.ny}·${p.nz}칸으로 나눈 모습`), 210);
      return { answer, visual, prompt: `오른쪽과 같은 정육면체 모양의 나무토막을 가로로 ${p.nx}등분, 세로로 ${p.ny}등분, 높이로 ${p.nz}등분하여 쪼개서 생기는 작은 직육면체들의 겉넓이의 합은 처음 정육면체의 겉넓이의 몇 배입니까? ${visual}`, solution: `가로·세로·높이 방향으로 생기는 면을 각각 세면, 작은 직육면체들의 겉넓이 합과 처음 겉넓이의 비는 (${p.nx}+${p.ny}+${p.nz})÷3=${ratio}입니다. 따라서 ${answer}입니다.` };
    }
    if (kind === "mission-1") {
      const maxCells = p.maxCells;
      const minCells = p.minCells;
      const edge = p.edge || 1;
      const faceArea = edge * edge;
      const max = surfaceSet(maxCells) * faceArea;
      const min = surfaceSet(minCells) * faceArea;
      const answer = `최대 ${max}, 최소 ${min}`;
      const visual = solved
        ? comparisonVoxelSvg([{ cells: maxCells, label: "가장 큰 경우" }, { cells: minCells, label: "가장 작은 경우" }], true, answer, "정육면체 8개를 붙여 만든 가장 큰 경우와 가장 작은 경우")
        : sized(looseCubesSvg(8, "서로 붙이기 전의 쌓기나무 8개"), 320);
      const solution = edge === 1
        ? `가장 큰 경우는 8개를 한 줄로 붙여 맞닿은 면이 7개라서 48-2×7=34cm²입니다. 가장 작은 경우는 2×2×2 정육면체라서 24cm²입니다. ${answer}cm²입니다.`
        : `쌓기나무 한 면의 넓이는 ${edge}×${edge}=${faceArea}cm²입니다. 가장 큰 경우는 8개를 한 줄로 붙여 맞닿은 면이 7개라서 겉면은 48-2×7=34개이고 겉넓이는 34×${faceArea}=${max}cm²입니다. 가장 작은 경우는 2×2×2 정육면체 모양이라서 겉면은 24개이고 겉넓이는 24×${faceArea}=${min}cm²입니다. ${answer}cm²입니다.`;
      return { answer, visual, prompt: `한 모서리의 길이가 ${edge}cm인 쌓기나무 8개를 모두 사용하여 만든 도형 중에서 겉넓이가 가장 큰 경우와 가장 작은 경우를 각각 구하세요. (단, 면과 면은 맞닿아야 합니다.) ${visual}`, solution };
    }
    if (kind === "mission-2") {
      const boxes = triangularBoxes(p.side, p.lowerGap, p.middleGap);
      const surface = boxesSurface(boxes).surface;
      const answer = `${num(surface)}cm²`;
      const visual = solved ? boxSvg(boxes, solved, answer, "간격과 부분 접촉이 있는 정육면체 여섯 개") : sized(boxSvg(boxes.map(item => ({ ...item, shade: "gray" })), solved, answer, "간격과 부분 접촉이 있는 정육면체 여섯 개", gapLabels(p, true, 32)), 300);
      return { answer, visual, prompt: `한 모서리의 길이가 ${p.side}cm인 정육면체를 다음 그림과 같이 쌓았을 때, 겉넓이는 몇 cm²입니까? ${visual}`, solution: `아래층과 가운데층이 맞닿은 넓이는 4×((${p.side}-${p.lowerGap})÷2×${p.side})cm²이고, 가운데층과 위층이 맞닿은 넓이는 2×(((${p.side}-${p.middleGap})÷2)×${p.side})cm²입니다. 정육면체 6개의 겉넓이에서 이 넓이를 두 번씩 빼면 ${answer}입니다.` };
    }
    if (kind === "mission-3") {
      const hole = p.side / 4;
      const area = 6 * p.side * p.side + 12 * p.side * hole - 18 * hole * hole;
      const answer = `${num(area)}cm²`;
      const visual = solved ? tunnelSvg(p.side, hole, solved, answer, `${p.side}cm 정육면체의 각 면 중심을 세 방향으로 관통한 ${hole}cm 정사각형 구멍`) : sized(tunnelSvg(p.side, hole, solved, answer, `${p.side}cm 정육면체의 각 면 중심을 세 방향으로 관통한 ${hole}cm 정사각형 구멍`, "mission"), 400);
      return { answer, visual, prompt: `〈그림 1〉은 정육면체의 각 면에 수직으로 사각기둥 모양의 구멍을 뚫은 입체도형이고 〈그림 2〉는 구멍 뚫린 정육면체의 여섯 면을 정면에서 보고 나타낸 것입니다. 〈그림 1〉의 입체도형의 겉넓이는 몇 cm²입니까? ${visual}`, solution: `바깥쪽 여섯 면에서 구멍 6개의 넓이를 빼고, 세 구멍의 안쪽 벽 넓이를 더합니다. 세 구멍이 가운데에서 겹치는 부분은 한 번만 세어 정리하면 6×${p.side}²+12×${p.side}×${hole}-18×${hole}²=${answer}입니다.` };
    }
    if (kind === "mission-4") {
      const unitRemoved = [];
      for (let z = 0; z < 3; z += 1) { unitRemoved.push([1, 0, z], [2, 2, z]); }
      const answer = `${num(surfaceCells(3, unitRemoved) * p.unit * p.unit)}cm²`;
      const visual = voxelSvg(3, new Set(unitRemoved.map(key)), solved, answer, `한 변 ${p.unit}cm 단위 3×3×3 정육면체에서 두 기둥을 제거한 모습`);
      return { answer, visual, prompt: `한 모서리의 길이가 ${3 * p.unit}cm인 정육면체에서 가로·세로 ${p.unit}cm, 높이 ${3 * p.unit}cm인 직육면체 모양 기둥 2개를 그림과 같이 잘라 냈습니다. 겉넓이를 구하세요. ${visual}`, solution: `앞면 가운데와 오른쪽 뒤에서 기둥 모양으로 잘라 낸 뒤, 바깥으로 드러난 작은 정사각형을 세면 56개입니다. 작은 정사각형 한 개의 넓이는 ${p.unit}×${p.unit}cm²이므로 56×${p.unit}²=${answer}입니다.` };
    }
    if (kind === "mission-5") {
      const removed = new Set(p.removed.map(key));
      const answer = `${num(surfaceCells(4, [...removed]) * p.unit * p.unit)}cm²`;
      const visual = voxelSvg(4, removed, solved, answer, "색칠한 쌓기나무 8개를 뺀 입체");
      return { answer, visual, prompt: `한 모서리의 길이가 ${p.unit}cm인 정육면체 모양 쌓기나무를 4×4×4로 쌓은 뒤, 그림과 같이 쌓기나무 8개를 빼냈습니다. 남은 입체의 겉넓이를 구하세요. ${visual}`, solution: `그림과 같이 8개를 빼낸 뒤 바깥으로 드러난 작은 정사각형을 모두 세면 ${surfaceCells(4, [...removed])}개입니다. 작은 정사각형 한 개의 넓이는 ${p.unit}×${p.unit}=${p.unit * p.unit}cm²이므로 ${answer}입니다.` };
    }
    const original = 2 * (p.w * p.d + p.d * p.h + p.w * p.h);
    const pieces = 18 * 6 * p.unit * p.unit;
    const answer = fractionText(pieces, original) + "배";
    const cuboid = box(0, 0, 0, p.w, p.d, p.h, "partitioned-cuboid", [p.w / p.unit, p.d / p.unit, p.h / p.unit]);
    const visual = solved ? boxSvg([cuboid], solved, answer, `${p.w}×${p.d}×${p.h} 직육면체를 18개 정육면체로 나눈 모습`) : sized(boxSvg([{ ...cuboid, shade: "gray" }], solved, answer, `${p.w}×${p.d}×${p.h} 직육면체를 18개 정육면체로 나눈 모습`), 190);
    // 원문(인쇄 55쪽 Mission 6)은 작은 정육면체의 한 모서리를 주지 않으므로 풀이에서 그림의 칸 수로 구합니다.
    return { answer, visual, prompt: `다음 그림은 가로, 세로, 높이가 각각 ${p.w}cm, ${p.d}cm, ${p.h}cm인 직육면체를 쪼개어 18개의 작은 정육면체들로 나눈 것입니다. 이때, 정육면체들의 겉넓이의 합은 처음 직육면체의 겉넓이의 몇 배입니까? ${visual}`, solution: `그림에서 가로, 세로, 높이는 각각 ${p.w / p.unit}칸, ${p.d / p.unit}칸, ${p.h / p.unit}칸으로 나누어져 있으므로 작은 정육면체의 한 모서리는 ${p.w}÷${p.w / p.unit}=${p.unit}cm입니다. 작은 정육면체 겉넓이의 합은 18×6×${p.unit}×${p.unit}=${pieces}cm², 처음 직육면체의 겉넓이는 (${p.w}×${p.d}+${p.d}×${p.h}+${p.w}×${p.h})×2=${original}cm²입니다. 따라서 ${pieces}÷${original}=${fractionText(pieces, original)}배입니다.` };
  };

  const pools = {
    exploration: explorationPools,
    "example-1": [{ scale: 1 }, { scale: 2 }, { scale: 3 }],
    "example-2": [{ side: 3, lowerGap: 2, middleGap: 2 }, { side: 4, lowerGap: 2, middleGap: 3 }, { side: 5, lowerGap: 3, middleGap: 3 }],
    "example-3": [{ side: 9 }, { side: 12 }, { side: 15 }],
    "example-4": [{ side: 12, nx: 4, ny: 3, nz: 5 }, { side: 24, nx: 3, ny: 4, nz: 8 }, { side: 42, nx: 5, ny: 6, nz: 7 }],
    "mission-1": mission1Pools,
    "mission-2": [{ side: 8, lowerGap: 5, middleGap: 6 }, { side: 10, lowerGap: 6, middleGap: 7 }, { side: 12, lowerGap: 7, middleGap: 8 }],
    "mission-3": [{ side: 400 }, { side: 500 }, { side: 600 }],
    "mission-4": [{ unit: 4 }, { unit: 5 }, { unit: 6 }],
    "mission-5": mission5Pools.map(removed => ({ removed, unit: 2 })),
    "mission-6": [{ w: 6, d: 4, h: 6, unit: 2 }, { w: 9, d: 6, h: 9, unit: 3 }, { w: 12, d: 8, h: 12, unit: 4 }]
  };

  const originalKey = api.generatorKey;
  const originalGenerate = api.generate;
  api.generatorKey = type => type?.generatorKey === "sourceGrade6SurfaceE1" ? "sourceGrade6SurfaceE1" : originalKey(type);
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    if (type?.generatorKey !== "sourceGrade6SurfaceE1") return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
    const resolvedVariant = Number.isInteger(variant) ? variant : (Number.isInteger(type?.variant) ? type.variant : 0);
    const kind = ids.indexOf(type.sourceItemId) === 0 ? "exploration" : type.sourceItemId.match(/e1-(example|mission)-(\d+)/)?.[1] ? `${type.sourceItemId.match(/e1-(example|mission)-(\d+)/)[1]}-${type.sourceItemId.match(/e1-(example|mission)-(\d+)/)[2]}` : "exploration";
    const poolIndex = Math.max(0, Math.min(2, resolvedVariant % 3));
    const data = pools[kind][poolIndex];
    const problem = generateOne(kind, data, false, poolIndex);
    const answer = generateOne(kind, data, true, poolIndex);
    const meta = kind === "mission-5" ? {
      coordinatePoolMode: "verified-alternative-coordinate-pool",
      reviewEvidence: "원본 그림의 제거 좌표는 확정하지 못했으므로, 원문 유형을 보존한 명시적 대체 좌표 풀이다. 3개 풀 모두 102개 노출면으로 독립 검산했다."
    } : {};
    return { ...result(problem.prompt, answer.answer, answer.solution, answer.visual, type.sourceItemId, poolIndex, 3, meta), generator: "sourceGrade6SurfaceE1" };
  };
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 4-2 3단원 소수의 덧셈과 뺄셈(개념탐구 1~4) 잠금 원문 유형. ITEMS의 키는 앱 유형 id, sourceItemId는 원장 id입니다.
// 변형 0은 원문 수치를 보존하고, 변형 1·2는 같은 구조에서 수만 바꾼 고정 검증 풀(fixed-verified-pool)입니다.
(function(root){'use strict';
const GROUP='4-2-u3';
const ff=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`; // 분수
const mx=(w,n,d)=>`<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n,d)}</span>`; // 대분수
const wrap=(id,i,body)=>`<div class="source6-original" data-source-item-id="${id}" data-pool-index="${i}">${body}</div>`;
const ol=steps=>'<ol>'+steps.map(s=>`<li>${s}</li>`).join('')+'</ol>';
// 천분의 1 단위 정수 n을 소수 문자열로(끝의 0은 지움)
const fd=n=>{const ip=Math.floor(n/1000),fp=n%1000;const f=String(fp).padStart(3,'0').replace(/0+$/,'');return ip+(f?'.'+f:'');};
const f3=n=>`${Math.floor(n/1000)}.${String(n%1000).padStart(3,'0')}`; // 소수 세 자리 그대로
const hm=m=>{const h=Math.floor(m/60),r=m%60;return r?(h?`${h}시간 ${r}분`:`${r}분`):`${h}시간`;};
const bat=s=>{const d=String(s).slice(-1);return '013678'.includes(d);}; // 숫자를 읽을 때 받침 여부
const eun=s=>bat(s)?'은':'는', wa=s=>bat(s)?'과':'와', yeot=s=>bat(s)?'이었':'였', ga=s=>bat(s)?'이':'가', eul=s=>bat(s)?'을':'를';
const C=s=>`<p style="text-align:center">${s}</p>`;
const card=s=>`<span style="display:inline-block;min-width:1.1em;text-align:center;border:1.4px solid #222;border-radius:3px;padding:1px 7px;margin:0 3px">${s}</span>`;
const SVGS='width:100%;height:auto;display:block;margin:6px auto;font-family:inherit';

// 예제 1-1: 복명수를 소수로
function e11(p){const a1=p.kg*1000+p.g,a2=p.km*1000+p.m,a3=p.h*1000+p.mi*1000/60,q=p.mi/15;
 return {prompt:`<p>다음 □ 안에 알맞은 수를 써넣으세요.</p><p>(1) ${p.kg} kg ${p.g} g = □ kg<br>(2) ${p.km} km ${p.m} m = □ km<br>(3) ${p.h}시간 ${p.mi}분 = □시간</p>`,
 answer:`(1) ${fd(a1)} (2) ${fd(a2)} (3) ${fd(a3)}`,
 solution:ol([`(1) 1 g = 0.001 kg이므로 ${p.g} g = ${fd(p.g)} kg입니다. 따라서 ${p.kg} kg ${p.g} g = ${p.kg} + ${fd(p.g)} = ${fd(a1)} (kg)입니다.`,
  `(2) 1 m = 0.001 km이므로 ${p.m} m = ${fd(p.m)} km입니다. 따라서 ${p.km} km ${p.m} m = ${p.km} + ${fd(p.m)} = ${fd(a2)} (km)입니다.`,
  `(3) 1시간 = 60분을 똑같이 4로 나눈 하나는 15분이고, 1을 똑같이 4로 나눈 하나는 0.25이므로 15분 = 0.25시간입니다.`,
  (q>1?`${p.mi}분은 15분을 ${q}번 더한 시간이므로 ${fd(q*250)}시간이고, `:'')+`${p.h}시간 ${p.mi}분 = ${p.h} + ${fd(q*250)} = ${fd(a3)} (시간)입니다.`])};}

// 예제 1-2: 두 소수 사이를 등분한 눈금
function e12(p){const s=(p.b-p.a)/p.n,A=fd(p.a),B=fd(p.b);
 return {prompt:`<p>두 수 ${A}${wa(A)} ${B}${eul(B)} 수직선에 나타내고, 두 수 사이를 ${p.n}등분하였습니다. 두 수 사이에서 가장 작은 소수와 가장 큰 소수를 구하세요.</p><p>※ 조건 보충: ${p.n}등분한 눈금이 나타내는 소수 중에서 찾습니다. ${A}${wa(A)} ${B}${eun(B)} 넣지 않습니다.</p>`,
 answer:`${fd(p.a+s)}, ${fd(p.b-s)}`,
 solution:ol([`두 수의 차는 ${B} − ${A} = ${fd(p.b-p.a)}이고, 이것은 0.001이 ${p.b-p.a}개인 수입니다.`,
  `${p.n}등분하면 한 칸의 크기는 0.001이 ${p.b-p.a}÷${p.n}=${s}개인 수, 곧 ${fd(s)}입니다.`,
  `가장 작은 소수는 ${A}보다 한 칸 큰 ${A} + ${fd(s)} = ${fd(p.a+s)}입니다.`,
  `가장 큰 소수는 ${B}보다 한 칸 작은 ${B} − ${fd(s)} = ${fd(p.b-s)}입니다.`])};}

// 예제 1-3: 수직선 위에서 굴린 정사각형
function svg13(p){const W=540,H=114,x0=24,y=82,pp=490/p.total,side=p.sideT*pp;let t='';
 t+=`<line x1="${x0-6}" y1="${y}" x2="${(x0+p.total*pp+10).toFixed(1)}" y2="${y}" style="stroke:#222;stroke-width:1.4px"/>`;
 for(let k=0;k<=p.total;k++){const x=(x0+k*pp).toFixed(1);t+=`<line x1="${x}" y1="${y-4}" x2="${x}" y2="${y+4}" style="stroke:#222;stroke-width:1.2px"/>`;
  if(k%5===0)t+=`<text x="${x}" y="${y+22}" text-anchor="middle" style="font-size:13px;fill:#222">${fd(k*p.u)}</text>`;}
 t+=`<rect x="${x0}" y="${(y-side).toFixed(1)}" width="${side.toFixed(1)}" height="${side.toFixed(1)}" style="fill:none;stroke:#222;stroke-width:1.4px"/>`;
 t+=`<circle cx="${(x0+side).toFixed(1)}" cy="${(y-side).toFixed(1)}" r="3" style="fill:#222"/>`;
 t+=`<text x="${(x0+side+2).toFixed(1)}" y="${(y-side-8).toFixed(1)}" text-anchor="middle" style="font-size:14px;fill:#222">㉠</text>`;
 return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="수직선 위에 놓인 정사각형과 점 ㉠" style="${SVGS};max-width:520px">${t}</svg>`;}
function e13(p){const s=p.u*p.sideT;
 return {prompt:`<p>수직선 위에 정사각형을 올려놓고, 수직선을 따라 시계 방향으로 굴려서 움직였습니다. 정사각형을 두 바퀴 반 굴렸을 때, 점 ㉠이 놓이는 곳의 수는 무엇인가요?</p>${svg13(p)}`,
 answer:fd(10*s),
 solution:ol([`작은 눈금 5칸이 ${fd(5*p.u)}이므로 작은 눈금 한 칸은 ${fd(p.u)}입니다. 정사각형의 한 변은 작은 눈금 ${p.sideT}칸이므로 ${fd(s)}입니다.`,
  `정사각형은 한 번(${ff(1,4)}바퀴) 구를 때마다 한 변의 길이 ${fd(s)}만큼 오른쪽으로 갑니다. 한 바퀴는 4번 구르는 것이므로 두 바퀴 반은 10번 구르는 것입니다.`,
  `첫 번째로 구르면 점 ㉠은 수직선에 닿아 ${fd(s)} + ${fd(s)} = ${fd(2*s)}에 놓이고, 두 번째로 구를 때는 이 점을 중심으로 돌기 때문에 그대로 ${fd(2*s)}에 있습니다.`,
  `남은 8번은 두 바퀴입니다. 한 바퀴(4번)를 더 구를 때마다 점 ㉠은 다시 수직선 위에 놓이며, ${fd(s)}의 4배인 ${fd(4*s)}만큼 오른쪽으로 옮겨 갑니다.`,
  `따라서 점 ㉠이 놓이는 곳은 ${fd(2*s)} + ${fd(4*s)} + ${fd(4*s)} = ${fd(10*s)}입니다.`])};}

// 예제 1-4: 일정하게 타는 양초
function e14(p){const b=p.L-p.R;let u=p.t,w=b;const st=[`${p.t}분 동안 탄 길이는 ${fd(p.L)} − ${fd(p.R)} = ${fd(b)} (cm)입니다.`];
 if(p.L%b!==0){u=p.t/2;w=b/2;st.push(`${p.t}분 동안 ${fd(b)} cm가 타므로 그 절반인 ${u}분 동안에는 ${fd(w)} cm씩 탑니다.`);}
 const k=p.L/w,T=u*k;
 st.push(`${fd(w)}${eul(fd(w))} ${k}번 더하면 ${fd(p.L)}이므로, 양초가 모두 타는 데는 ${u}분씩 ${k}번인 ${T}분이 걸립니다.`);
 st.push(`${T}분 = ${hm(T)}입니다.`);
 return {prompt:`<p>길이가 ${fd(p.L)} cm인 양초에 불을 붙이고 ${p.t}분 뒤에 양초의 길이를 재었더니 ${fd(p.R)} cm가 되었습니다. 이 양초 하나가 모두 타는 데 몇 시간 몇 분이 걸릴까요?</p><p>※ 조건 보충: 양초는 처음부터 끝까지 같은 빠르기로 탑니다.</p>`,
 answer:hm(T),solution:ol(st)};}

// 개념탐구 2: 서로 다른 빠르기의 200 m 달리기
function x2(p){const k=2*p.a,y=4*p.b;
 return {prompt:`<p>경희는 100 m를 ${fd(p.a)}초에 달리고, 영진이는 50 m를 ${fd(p.b)}초에 달립니다. 두 사람이 각각 이와 같은 빠르기로 200 m 달리기 시합을 한다면, 경희는 영진이보다 몇 초 더 빨리 도착할까요?</p>`,
 answer:`${fd(y-k)}초`,
 solution:ol([`200 m는 100 m의 2배이므로 경희가 200 m를 달리는 데 걸리는 시간은 ${fd(p.a)} + ${fd(p.a)} = ${fd(k)} (초)입니다.`,
  `200 m는 50 m의 4배이므로 영진이가 200 m를 달리는 데 걸리는 시간은 ${fd(p.b)} + ${fd(p.b)} + ${fd(p.b)} + ${fd(p.b)} = ${fd(y)} (초)입니다.`,
  `따라서 경희는 영진이보다 ${fd(y)} − ${fd(k)} = ${fd(y-k)} (초) 더 빨리 도착합니다.`])};}

// 예제 2-1: 두 계산 결과 사이의 소수 한 자리 수
function e21(p){const A=p.a1-p.a2+p.a3,B=p.b1+p.b2-p.b3,list=[];
 for(let k=Math.floor(A/100)+1;k*100<B;k++)if(k%10)list.push(fd(k*100));
 return {prompt:`<p>㉠보다 크고 ㉡보다 작은 소수 한 자리 수는 모두 몇 개인가요?</p>${C(`㉠ = ${fd(p.a1)} − ${fd(p.a2)} + ${fd(p.a3)}&emsp;&emsp;㉡ = ${fd(p.b1)} + ${fd(p.b2)} − ${fd(p.b3)}`)}`,
 answer:`${list.length}개`,
 solution:ol([`㉠ = ${fd(p.a1)} − ${fd(p.a2)} + ${fd(p.a3)} = ${fd(p.a1-p.a2)} + ${fd(p.a3)} = ${fd(A)}입니다.`,
  `㉡ = ${fd(p.b1)} + ${fd(p.b2)} − ${fd(p.b3)} = ${fd(p.b1+p.b2)} − ${fd(p.b3)} = ${fd(B)}입니다.`,
  `${fd(A)}보다 크고 ${fd(B)}보다 작은 소수 한 자리 수는 ${list.join(', ')}입니다.`,
  `따라서 모두 ${list.length}개입니다.`])};}

// 예제 2-2: 가려진 계산식
function e22(p){const S=p.a+p.b,D=p.c-S;
 return {prompt:`<p>종이에 물감이 묻어 계산식의 일부가 보이지 않습니다. 보이지 않는 부분(■)에 들어갈 수 있는 가장 작은 소수 두 자리 수를 구하세요.</p>${C(`${fd(p.a)} + ${fd(p.b)} &gt; ${fd(p.c)} − ■`)}`,
 answer:fd(D+10),
 solution:ol([`왼쪽을 계산하면 ${fd(p.a)} + ${fd(p.b)} = ${fd(S)}이므로 ${fd(S)} &gt; ${fd(p.c)} − ■입니다.`,
  `${fd(p.c)} − ■ = ${fd(S)}${ga(fd(S))} 되는 ■는 ${fd(p.c)} − ${fd(S)} = ${fd(D)}입니다. ■가 ${fd(D)}보다 커야 ${fd(p.c)} − ■가 ${fd(S)}보다 작아집니다.`,
  `${fd(D)}보다 큰 소수 두 자리 수 중에서 가장 작은 수는 ${fd(D)} + 0.01 = ${fd(D+10)}입니다.`])};}

// 예제 2-3: 직선 위 네 사람
function e23(p){const d=p.ma-p.hm,ans=p.tm-d;
 return {prompt:`<p>민성, 태준, 민아, 혜주 네 명이 직선으로 된 길 위에 같은 방향을 보고 서 있습니다. 네 명 사이의 거리를 조사한 것이 다음과 같을 때, 태준이와 민아 사이의 거리는 몇 km인가요?</p><ul><li>태준이는 민성이보다 ${fd(p.tm)} km 앞에 있습니다.</li><li>민아는 혜주보다 ${p.ma} m 앞에 있습니다.</li><li>혜주는 민성이보다 ${fd(p.hm)} km 뒤에 있습니다.</li></ul>`,
 answer:`${fd(ans)} km`,
 solution:ol([`1 m = 0.001 km이므로 ${p.ma} m = ${fd(p.ma)} km입니다.`,
  `혜주는 민성이보다 ${fd(p.hm)} km 뒤에 있고, 민아는 혜주보다 ${fd(p.ma)} km 앞에 있으므로 민아는 민성이보다 ${fd(p.ma)} − ${fd(p.hm)} = ${fd(d)} (km) 앞에 있습니다.`,
  `태준이는 민성이보다 ${fd(p.tm)} km 앞에 있으므로 태준이와 민아 사이의 거리는 ${fd(p.tm)} − ${fd(d)} = ${fd(ans)} (km)입니다.`])};}

// 예제 2-4: 규칙에 따라 늘어놓은 소수 9개의 합
function e24(p){const f=p.f;
 return {prompt:`<p>다음과 같은 규칙에 따라 소수를 9개 늘어놓았습니다. 늘어놓은 소수 9개의 합을 구하세요.</p>${C(`${fd(f)}&emsp;${fd(2*f)}&emsp;${fd(3*f)}&emsp;${fd(4*f)}&emsp;…`)}`,
 answer:fd(45*f),
 solution:ol([`${fd(f)}부터 ${fd(f)}씩 커지는 규칙이므로 늘어놓은 수는 ${[1,2,3,4,5,6,7,8,9].map(k=>fd(k*f)).join(', ')}입니다.`,
  `첫째와 아홉째, 둘째와 여덟째, 셋째와 일곱째, 넷째와 여섯째 수를 짝 지으면 각 짝의 합은 모두 ${fd(10*f)}이고, 가운데 다섯째 수 ${fd(5*f)}${ga(fd(5*f))} 남습니다.`,
  `${fd(10*f)}${eul(fd(10*f))} 4번 더하면 ${fd(40*f)}이므로 9개의 합은 ${fd(40*f)} + ${fd(5*f)} = ${fd(45*f)}입니다.`])};}

// 개념탐구 3: 0부터 뛰어 센 수의 100번째 수
function x3(p){const d=p.d,t=fd(3*d);
 return {prompt:`<p>0부터 같은 수만큼씩 커지는 규칙으로 뛰어 세기를 하였습니다. 뛰어 센 수 중에서 이어지는 5개의 수를 골라 가장 작은 수와 둘째로 큰 수의 차를 구했더니 ${t}${yeot(t)}습니다. 0을 포함하여 작은 수부터 셀 때 100번째에 놓인 수를 구하세요.</p>`,
 answer:fd(99*d),
 solution:ol([`이어지는 5개의 수에서 가장 작은 수는 첫째 수, 둘째로 큰 수는 넷째 수이므로 두 수의 차는 3번 뛴 만큼입니다.`,
  `${t}${eun(t)} 0.001이 ${3*d}개인 수이고, ${3*d}÷3=${d}이므로 한 번에 뛰는 수는 ${fd(d)}입니다.`,
  `0이 1번째 수이므로 100번째 수는 0에서 99번 뛴 수, 곧 ${fd(d)}${eul(fd(d))} 99번 더한 수입니다.`,
  `${fd(d)}${eul(fd(d))} 100번 더하면 ${fd(d)}의 100배인 ${fd(100*d)}이므로, 99번 더한 수는 ${fd(100*d)} − ${fd(d)} = ${fd(99*d)}입니다.`])};}

// 예제 3-1: 두 사람씩 잰 몸무게의 합
function e31(p){const s1=p.j+p.s,s2=p.s+p.u,s3=p.u+p.j;
 return {prompt:`<p>지희, 정수, 승유의 몸무게를 재었더니 지희와 정수의 몸무게의 합은 ${fd(s1)} kg, 정수와 승유의 몸무게의 합은 ${fd(s2)} kg, 승유와 지희의 몸무게의 합은 ${fd(s3)} kg이었습니다. 가장 무거운 사람과 가장 가벼운 사람의 몸무게의 차는 몇 kg인지 구하세요.</p>`,
 answer:`${fd(s2-s3)} kg`,
 solution:ol([`(지희+정수)와 (정수+승유)에는 정수가 함께 들어 있으므로, 승유는 지희보다 ${fd(s2)} − ${fd(s1)} = ${fd(s2-s1)} (kg) 무겁습니다.`,
  `(정수+승유)와 (승유+지희)에는 승유가 함께 들어 있으므로, 정수는 지희보다 ${fd(s2)} − ${fd(s3)} = ${fd(s2-s3)} (kg) 무겁습니다.`,
  `(지희+정수)와 (승유+지희)에는 지희가 함께 들어 있으므로, 정수는 승유보다 ${fd(s1)} − ${fd(s3)} = ${fd(s1-s3)} (kg) 무겁습니다.`,
  `따라서 가장 무거운 사람은 정수, 가장 가벼운 사람은 지희이고 두 사람의 몸무게의 차는 ${fd(s2-s3)} kg입니다.`])};}

// 예제 3-2: 책상 위에 쌓은 책
function e32(p){const two=2*p.b,all=20*p.b;
 return {prompt:`<p>높이가 ${fd(p.h)} cm인 책상 위에 한 권의 두께가 ${fd(p.b)} cm인 책을 위로 20권 쌓았습니다. 바닥부터 가장 위에 놓인 책까지의 높이는 몇 cm인가요?</p>`,
 answer:`${fd(p.h+all)} cm`,
 solution:ol([`책 2권의 두께는 ${fd(p.b)} + ${fd(p.b)} = ${fd(two)} (cm)입니다.`,
  `20권은 2권의 10배이므로 책 20권의 두께는 ${fd(two)}의 10배인 ${fd(all)} cm입니다.`,
  `바닥부터 가장 위에 놓인 책까지의 높이는 ${fd(p.h)} + ${fd(all)} = ${fd(p.h+all)} (cm)입니다.`])};}

// 예제 3-3: 거리표
const LB=['㉮','㉯','㉰','㉱','㉲'];
function svg33(p){const cw=58,ch=30,x0=6,y0=6;let t='';
 const val={'1,0':fd(p.ab),'2,0':'★','2,1':fd(p.bc),'3,0':fd(p.ac),'4,2':fd(p.cm)};
 for(let r=0;r<5;r++)for(let c=0;c<=r;c++){const x=x0+c*cw,y=y0+r*ch,k=`${r},${c}`,lab=c===r,v=lab?LB[r]:(val[k]||'');
  t+=`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" style="fill:${(lab||v)?'#d9d6cf':'#fff'};stroke:#222;stroke-width:1.2px"/>`;
  if(v)t+=`<text x="${x+cw/2}" y="${y+20}" text-anchor="middle" style="font-size:14px;fill:#222">${v}</text>`;}
 t+=`<text x="${x0+5*cw}" y="${y0+5*ch+20}" text-anchor="end" style="font-size:13px;fill:#222">(단위: km)</text>`;
 return `<svg viewBox="0 0 ${x0*2+5*cw} ${y0+5*ch+28}" role="img" aria-label="다섯 지점 사이의 거리표" style="${SVGS};max-width:320px">${t}</svg>`;}
function e33(p){const ac2=p.ab+p.bc,cd=p.ac-ac2,de=p.cm-cd;
 return {prompt:`<p>다음은 한 직선 위에 있는 ㉮, ㉯, ㉰, ㉱, ㉲ 사이의 거리를 나타낸 표입니다. ㉱에서 ㉲까지의 거리는 몇 km인가요? (단, ★은 ㉮에서 ㉰까지의 거리로 ★ = ${fd(p.ab)} + ${fd(p.bc)}이고, ㉮에서 ㉱까지의 거리는 ${fd(p.ac)} km입니다.)</p>${svg33(p)}<p>※ 조건 보충: 다섯 지점은 직선 위에 ㉮, ㉯, ㉰, ㉱, ㉲의 순서로 놓여 있습니다.</p>`,
 answer:`${fd(de)} km`,
 solution:ol([`★ = ${fd(p.ab)} + ${fd(p.bc)} = ${fd(ac2)}이므로 ㉮에서 ㉰까지의 거리는 ${fd(ac2)} km입니다.`,
  `㉮에서 ㉱까지의 거리가 ${fd(p.ac)} km이므로 ㉰에서 ㉱까지의 거리는 ${fd(p.ac)} − ${fd(ac2)} = ${fd(cd)} (km)입니다.`,
  `표에서 ㉰에서 ㉲까지의 거리는 ${fd(p.cm)} km이므로 ㉱에서 ㉲까지의 거리는 ${fd(p.cm)} − ${fd(cd)} = ${fd(de)} (km)입니다.`])};}

// 예제 3-4: 세 막대의 합과 차
function e34(p){const big=(p.S+p.q)/2,sm=(p.S-p.q)/2,alt=sm+p.p,c=big+p.p;
 return {prompt:`<p>길이가 서로 다른 막대 ㉮, ㉯, ㉰가 있습니다. ㉮ 막대와 ㉯ 막대의 길이의 합은 ${fd(p.S)} m이고, ㉯ 막대와 ㉰ 막대의 길이의 차는 ${fd(p.p)} m이며, ㉯ 막대와 ㉮ 막대의 길이의 차는 ${fd(p.q)} m입니다. ㉰ 막대의 길이가 가장 길다고 할 때, ㉰ 막대와 가장 짧은 막대의 길이의 차를 구하세요.</p>`,
 answer:`${fd(c-sm)} m`,
 solution:ol([`㉮와 ㉯의 합이 ${fd(p.S)} m, 차가 ${fd(p.q)} m이므로 긴 쪽은 (${fd(p.S)} + ${fd(p.q)})의 반인 ${fd(big)} m, 짧은 쪽은 ${fd(p.S)} − ${fd(big)} = ${fd(sm)} (m)입니다.`,
  `㉰가 가장 길기 때문에 ㉰는 ㉯보다 ${fd(p.p)} m 깁니다.`,
  `㉯가 ${fd(sm)} m이면 ㉰는 ${fd(sm)} + ${fd(p.p)} = ${fd(alt)} (m)가 되어 ㉮(${fd(big)} m)보다 짧으므로 맞지 않습니다.`,
  `따라서 ㉯ = ${fd(big)} m, ㉮ = ${fd(sm)} m, ㉰ = ${fd(big)} + ${fd(p.p)} = ${fd(c)} (m)이고, 가장 짧은 막대는 ㉮입니다.`,
  `㉰와 ㉮의 길이의 차는 ${fd(c)} − ${fd(sm)} = ${fd(c-sm)} (m)입니다.`])};}

// 예제 4-1: □의 1/100과 1/1000의 차
function e41(p){const N=p.N,D=9*N;
 return {prompt:`<p>어떤 네 자리 자연수 □가 있습니다. □의 ${ff(1,100)}인 수와 □의 ${ff(1,1000)}인 수의 차가 ${fd(D)}일 때, □를 구하세요.</p>`,
 answer:String(N),
 solution:ol([`□의 ${ff(1,100)}인 수는 □의 ${ff(1,1000)}인 수의 10배입니다.`,
  `그러므로 두 수의 차는 □의 ${ff(1,1000)}인 수의 9배이고, ${fd(D)}${eun(fd(D))} □의 ${ff(1,1000)}인 수를 9번 더한 수입니다.`,
  `${fd(D)}${eun(fd(D))} 0.001이 ${D}개인 수이고, ${D}÷9=${N}이므로 □의 ${ff(1,1000)}인 수는 0.001이 ${N}개인 ${fd(N)}입니다.`,
  `따라서 □ = ${N}입니다.`])};}

// 예제 4-2: 1~6의 서로 다른 숫자로 만든 소수식
function e42(p){const T=p.T,X=Math.floor(T/100),Y=Math.floor(T/10)%10;
 return {prompt:`<p>㉠, ㉡, ㉢, ㉣, ㉤, ㉥은 1부터 6까지의 서로 다른 숫자입니다. 다음을 만족하는 ㉠.㉡㉢ 중에서 가장 큰 수를 구하세요.</p>${C(`${fd(T*10)} − ㉠.㉡㉢ = ㉣.㉤㉥`)}`,
 answer:p.ans,
 solution:ol([`식을 바꾸면 ㉠.㉡㉢ + ㉣.㉤㉥ = ${fd(T*10)}입니다.`,
  `소수 둘째 자리: 1부터 6까지의 서로 다른 두 숫자의 합은 3부터 11까지이므로, 일의 자리 숫자가 1이 되려면 ㉢ + ㉥ = 11입니다. ㉢, ㉥은 5와 6이고 소수 첫째 자리로 1을 받아올립니다.`,
  `소수 첫째 자리: 남은 숫자 1, 2, 3, 4 중 두 숫자의 합은 3부터 7까지이므로 ㉡ + ㉤ + 1 = ${Y}, 곧 ㉡ + ㉤ = ${Y-1}이고 받아올림이 없습니다. 일의 자리: ㉠ + ㉣ = ${X}입니다.`,
  p.split,
  `㉠.㉡㉢이 가장 크려면 ㉠, ㉡, ㉢이 각각 가장 커야 하므로 ${p.pick} 가장 큰 수는 ${p.ans}입니다.`])};}

// 예제 4-3: 수 카드로 만든 소수 세 자리 수의 넷째로 큰 수와 넷째로 작은 수
function e43(p){const all=new Set(),cs=p.cards;
 for(const a of cs)for(const b of cs)for(const c of cs)for(const d of cs){if(new Set([a,b,c,d]).size<4)continue;all.add(a*1000+b*100+c*10+d);}
 const arr=[...all].sort((x,y)=>x-y),ok=arr.filter(v=>v%10),big=ok.slice(-4).reverse(),small=ok.slice(0,4);
 const zb=arr.filter(v=>v%10===0&&v>big[3]),zs=arr.filter(v=>v%10===0&&v<small[3]);
 return {prompt:`<p>5장의 수 카드 중에서 4장을 뽑아 한 번씩 사용하여 소수 세 자리 수를 만들려고 합니다. 만들 수 있는 소수 세 자리 수 중에서 넷째로 큰 수와 넷째로 작은 수의 차를 구하세요.</p>${C(cs.map(card).join(''))}<p>※ 조건 보충: 소수 셋째 자리 숫자가 0인 수(예: ${f3(zb[0])})는 소수 두 자리 수와 같으므로 소수 세 자리 수로 보지 않습니다. 일의 자리 숫자가 0인 수(예: ${f3(small[0])})는 소수 세 자리 수로 봅니다.</p>`,
 answer:fd(big[3]-small[3]),
 solution:ol([`큰 수부터 차례로 쓰면 ${big.map(f3).join(', ')}입니다(${zb.map(f3).join(', ')}처럼 소수 셋째 자리 숫자가 0인 수는 빼고 셉니다). 넷째로 큰 수는 ${f3(big[3])}입니다.`,
  `작은 수부터 차례로 쓰면 ${small.map(f3).join(', ')}입니다${zs.length?`(${zs.map(f3).join(', ')}은 빼고 셉니다)`:''}. 넷째로 작은 수는 ${f3(small[3])}입니다.`,
  `두 수의 차는 ${f3(big[3])} − ${f3(small[3])} = ${fd(big[3]-small[3])}입니다.`])};}

// 예제 4-4: 카드 ㉠이 될 수 있는 숫자
function e44(p){const rows=[],ok=[];
 for(let g=1;g<=9;g++){if(p.d.includes(g))continue;const ds=[...p.d,g].sort((a,b)=>a-b);
  const sm=(ds[0]*1000+ds[1]*100+ds[2]*10+ds[3])*10,lg=ds[3]*1000+ds[2]*100+ds[1]*10+ds[0],df=sm-lg;
  rows.push(`㉠ = ${g}: ${fd(sm)} − ${fd(lg)} = ${fd(df)}`);if(df===p.T)ok.push(g);}
 const cand=[1,2,3,4,5,6,7,8,9].filter(g=>!p.d.includes(g));
 return {prompt:`<p>서로 다른 5장의 카드를 한 번씩 모두 사용하여 만들 수 있는 가장 작은 소수 두 자리 수와 가장 큰 소수 세 자리 수의 차가 ${fd(p.T)}일 때, ㉠이 될 수 있는 숫자를 모두 구하세요. (단, 숫자 카드 4장의 숫자는 1부터 9까지의 숫자입니다.)</p>${C([...p.d,'㉠','.'].map(card).join(' '))}`,
 answer:ok.join(', '),
 solution:ol([`카드는 서로 다르므로 ㉠은 ${p.d.join(', ')}${wa(p.d[2])} 다른 숫자 ${cand.join(', ')} 중 하나입니다.`,
  `가장 작은 소수 두 자리 수는 네 숫자를 작은 것부터 차례로 놓아 □□.□□로, 가장 큰 소수 세 자리 수는 큰 것부터 차례로 놓아 □.□□□로 만듭니다.`,
  `㉠에 따라 차를 구하면 ${rows.join(', ')}입니다.`,
  `차가 ${fd(p.T)}인 경우는 ㉠이 ${ok.join(', ')}일 때입니다.`])};}

const P=(f,list)=>list.map(f);
const ITEMS={
 '4-2-u3-t1-8':{sourceItemId:'4-2-decimal-1-example-1',key:'orig42U3E1Example1',resultContract:'multi-value',pool:P(e11,[
   {kg:5,g:640,km:4,m:78,h:4,mi:45},{kg:8,g:260,km:6,m:35,h:2,mi:15},{kg:2,g:790,km:9,m:47,h:5,mi:30}])},
 '4-2-u3-t1-9':{sourceItemId:'4-2-decimal-1-example-2',key:'orig42U3E1Example2',resultContract:'multi-value',
   answerAssumption:'두 수 사이를 등분한 눈금이 나타내는 소수(두 수 자신 제외) 중에서 찾는다.',pool:P(e12,[
   {a:32500,b:32700,n:100},{a:5300,b:5700,n:100},{a:7400,b:7900,n:100}])},
 '4-2-u3-t1-10':{sourceItemId:'4-2-decimal-1-example-3',key:'orig42U3E1Example3',resultContract:'single-value',pool:P(e13,[
   {u:30,sideT:4,total:49},{u:20,sideT:4,total:49},{u:50,sideT:3,total:39}])},
 '4-2-u3-t1-11':{sourceItemId:'4-2-decimal-1-example-4',key:'orig42U3E1Example4',resultContract:'single-value',
   answerAssumption:'양초는 처음부터 끝까지 같은 빠르기로 탄다.',pool:P(e14,[
   {L:24200,t:20,R:19800},{L:18600,t:15,R:15500},{L:30400,t:20,R:26600}])},
 '4-2-u3-t2-7':{sourceItemId:'4-2-decimal-2-exploration',key:'orig42U3E2Exploration',resultContract:'single-value',pool:P(x2,[
   {a:16080,b:8480},{a:15370,b:8120},{a:17250,b:9140}])},
 '4-2-u3-t2-8':{sourceItemId:'4-2-decimal-2-example-1',key:'orig42U3E2Example1',resultContract:'single-value',pool:P(e21,[
   {a1:7000,a2:5600,a3:1730,b1:1800,b2:4750,b3:2790},{a1:8000,a2:4700,a3:960,b1:2400,b2:3850,b3:1480},{a1:10000,a2:7200,a3:2350,b1:3600,b2:4920,b3:2640}])},
 '4-2-u3-t2-9':{sourceItemId:'4-2-decimal-2-example-2',key:'orig42U3E2Example2',resultContract:'single-value',pool:P(e22,[
   {a:9430,b:5190,c:17660},{a:8270,b:4560,c:15400},{a:6380,b:7850,c:19010}])},
 '4-2-u3-t2-10':{sourceItemId:'4-2-decimal-2-example-3',key:'orig42U3E2Example3',resultContract:'single-value',pool:P(e23,[
   {tm:523,ma:312,hm:270},{tm:648,ma:405,hm:360},{tm:735,ma:287,hm:190}])},
 '4-2-u3-t2-11':{sourceItemId:'4-2-decimal-2-example-4',key:'orig42U3E2Example4',resultContract:'single-value',pool:P(e24,[
   {f:1110},{f:120},{f:2030}])},
 '4-2-u3-t3-7':{sourceItemId:'4-2-decimal-3-exploration',key:'orig42U3E3Exploration',resultContract:'single-value',pool:P(x3,[
   {d:223},{d:142},{d:319}])},
 '4-2-u3-t3-8':{sourceItemId:'4-2-decimal-3-example-1',key:'orig42U3E3Example1',resultContract:'single-value',pool:P(e31,[
   {j:33500,s:40700,u:37900},{j:31600,s:38500,u:35200},{j:28400,s:35700,u:33900}])},
 '4-2-u3-t3-9':{sourceItemId:'4-2-decimal-3-example-2',key:'orig42U3E3Example2',resultContract:'single-value',pool:P(e32,[
   {h:78600,b:2680},{h:72500,b:3140},{h:80400,b:2450}])},
 '4-2-u3-t3-10':{sourceItemId:'4-2-decimal-3-example-3',key:'orig42U3E3Example3',resultContract:'single-value',
   answerAssumption:'다섯 지점은 직선 위에 ㉮, ㉯, ㉰, ㉱, ㉲의 순서로 놓여 있다.',pool:P(e33,[
   {ab:850,bc:740,ac:2030,cm:1070},{ab:920,bc:680,ac:2110,cm:1240},{ab:760,bc:890,ac:2240,cm:1350}])},
 '4-2-u3-t3-11':{sourceItemId:'4-2-decimal-3-example-4',key:'orig42U3E3Example4',resultContract:'single-value',pool:P(e34,[
   {S:1300,p:600,q:700},{S:1700,p:500,q:900},{S:2100,p:800,q:1100}])},
 '4-2-u3-t4-8':{sourceItemId:'4-2-decimal-4-example-1',key:'orig42U3E4Example1',resultContract:'single-value',pool:P(e41,[
   {N:5421},{N:3762},{N:7834}])},
 '4-2-u3-t4-9':{sourceItemId:'4-2-decimal-4-example-2',key:'orig42U3E4Example2',resultContract:'single-value',pool:P(e42,[
   {T:471,ans:'3.46',split:'남은 숫자 1, 2, 3, 4 중 합이 6인 두 숫자는 2와 4뿐이므로 ㉡, ㉤은 2와 4이고, ㉠, ㉣은 1과 3(합 4)입니다.',pick:'㉠ = 3, ㉡ = 4, ㉢ = 6일 때'},
   {T:561,ans:'4.36',split:'남은 숫자 1, 2, 3, 4 중 합이 5인 두 숫자는 1과 4, 2와 3입니다. ㉡, ㉤이 1과 4이면 ㉠, ㉣은 2와 3이고, ㉡, ㉤이 2와 3이면 ㉠, ㉣은 1과 4입니다(어느 쪽이든 ㉠ + ㉣ = 5).',pick:'㉠이 가장 큰 4가 되려면 ㉠, ㉣이 1과 4이고 ㉡, ㉤이 2와 3이어야 합니다. 따라서 ㉠ = 4, ㉡ = 3, ㉢ = 6일 때'},
   {T:741,ans:'4.26',split:'남은 숫자 1, 2, 3, 4 중 합이 3인 두 숫자는 1과 2뿐이므로 ㉡, ㉤은 1과 2이고, ㉠, ㉣은 3과 4(합 7)입니다.',pick:'㉠ = 4, ㉡ = 2, ㉢ = 6일 때'}])},
 '4-2-u3-t4-10':{sourceItemId:'4-2-decimal-4-example-3',key:'orig42U3E4Example3',resultContract:'single-value',
   answerAssumption:'소수 셋째 자리 숫자가 0인 수는 소수 세 자리 수로 보지 않고, 일의 자리 숫자가 0인 수는 소수 세 자리 수로 본다.',pool:P(e43,[
   {cards:[0,6,4,5,3]},{cards:[0,7,2,8,5]},{cards:[0,8,1,5,4]}])},
 '4-2-u3-t4-11':{sourceItemId:'4-2-decimal-4-example-4',key:'orig42U3E4Example4',resultContract:'multi-value',pool:P(e44,[
   {d:[8,2,5],T:17028},{d:[7,3,4],T:27027},{d:[7,2,6],T:18018}])},
};
function build(id,variant){const it=ITEMS[id],sid=it.sourceItemId,i=((variant|0)%it.pool.length+it.pool.length)%it.pool.length,p=it.pool[i];
 return {prompt:wrap(sid,i,p.prompt),answer:p.answer,solution:wrap(sid,i,p.solution),...(p.answerVisual?{answerVisual:p.answerVisual,answerKeyVisual:true}:{}),
  automaticGrading:false,resultContract:it.resultContract||'single-value',sourceItemId:sid,typeId:id,generator:it.key,generationMode:'fixed-verified-pool',
  verifiedPoolIndex:i,variant:i,verifiedVariantCount:it.pool.length,verifiedVariantTarget:3,sourceStructurePreserved:true,sourceExact:false,
  publisherAnswerVerified:false,officialAnswerVerified:false,answerVisualRequired:!!it.answerVisualRequired,...(it.answerAssumption?{answerAssumption:it.answerAssumption}:{})};}
function install(target){const api=target&&target.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;
 const flag='__orig45_'+GROUP.replace(/-/g,'_');if(api[flag])return true;
 const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),keys=new Set(Object.values(ITEMS).map(x=>x.key));
 const owns=t=>t&&(ITEMS[t.id]||keys.has(t.generatorKey));
 const ok=t=>{const it=t&&ITEMS[t.id];return !!it&&t.sourceItemId===it.sourceItemId&&t.generatorKey===it.key&&t.reviewLocked===false&&t.sourceVerified===true;};
 api.generatorKey=function(t){return owns(t)?(ok(t)?ITEMS[t.id].key:''):pk(t);};
 api.generate=function(t,rank,difficulty,seed,variant){return owns(t)?(ok(t)?build(t.id,variant===undefined?0:variant):null):pg(t,rank,difficulty,seed,variant);};
 if(Array.isArray(api.names))keys.forEach(k=>{if(!api.names.includes(k))api.names.push(k);});
 Object.defineProperty(api,flag,{value:true});return true;}
const exported=Object.freeze({GROUP,ITEMS,build,install});
root['HSE_ORIG45_'+GROUP.replace(/-/g,'_')]=exported;install(root);
})(typeof window!=='undefined'?window:globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 6-2 4단원 비례식과 비례배분, 개념탐구 3(비례식을 세워 풀기) 원문 구조 유형.
// 원문 수치를 보존한 변형 0과 수만 바꾼 변형 1·2를 고정 검증 풀(fixed-verified-pool)로 제공합니다.
(function(root){'use strict';
const GROUP='6-2-u4-e3';
const ff=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`; // 분수
const mx=(w,n,d)=>`<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n,d)}</span>`; // 대분수
const wrap=(id,i,body)=>`<div class="source6-original" data-source-item-id="${id}" data-pool-index="${i}">${body}</div>`;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};
const ol=steps=>'<ol>'+steps.map(s=>`<li>${s}</li>`).join('')+'</ol>';
const hm=m=>{const h=Math.floor(m/60),r=m%60;return r?(h?`${h}시간 ${r}분`:`${r}분`):`${h}시간`;};
const clock=m=>`${Math.floor(m/60)}시 ${m%60}분`;
const secText=s=>{const m=Math.floor(s/60),r=s%60;return r?(m?`${m}분 ${r}초`:`${r}초`):`${m}분`;};
const bat=n=>{const d=n%10;return d===0||d===1||d===3||d===6||d===7||d===8;}; // 숫자 읽기의 받침 여부
const ga=n=>bat(n)?'이':'가', yeot=n=>bat(n)?'이었':'였', eul=n=>bat(n)?'을':'를';
const kb=L=>L===1?'□':`${L}×□`;
const pct=k=>k%10?`0.${k}`:`0.${k/10}`;
const d10=x=>x%10?`${Math.floor(x/10)}.${x%10}`:`${x/10}`; // 10배 정수를 소수로

// 개념탐구: 늦어지는 시계 ㉮와 빨라지는 시계 ㉯
function exploration(r,shown){
 const slow=3600-r,fast=3600+r,g1=gcd(3600,slow),g2=gcd(3600,fast);
 const A=3600/g1,B=slow/g1,C=3600/g2,D=fast/g2,real=shown*A/B,bm=real*D/C;
 return {prompt:`<p>1시간에 ${secText(r)}씩 늦어지는 시계 ㉮와 1시간에 ${secText(r)}씩 빨라지는 시계 ㉯가 있습니다. 어느 날 정오에 두 시계 ㉮, ㉯를 모두 정확히 12시에 맞추어 놓았습니다. 시계 ㉮가 처음으로 ${clock(shown)}을 가리킬 때, 시계 ㉯는 몇 시 몇 분을 가리키고 있을까요?</p>`,
  answer:clock(bm),
  solution:ol([`실제로 1시간(3600초)이 지나는 동안 시계 ㉮는 ${slow}초, 시계 ㉯는 ${fast}초만큼 갑니다.`,
   `(실제로 흐른 시간):(시계 ㉮가 간 시간)=3600:${slow}=${A}:${B}이고, (실제로 흐른 시간):(시계 ㉯가 간 시간)=3600:${fast}=${C}:${D}입니다.`,
   `시계 ㉮가 12시부터 ${clock(shown)}까지 ${hm(shown)}=${shown}분을 갔으므로, 실제로 흐른 시간을 □분이라 하면 □:${shown}=${A}:${B}, □×${B}=${shown}×${A}, □=${real}입니다.`,
   `그동안 시계 ㉯가 간 시간을 △분이라 하면 ${real}:△=${C}:${D}, △×${C}=${real}×${D}, △=${bm}입니다.`,
   `${bm}분은 ${hm(bm)}이므로 시계 ㉯는 ${clock(bm)}을 가리킵니다.`])};
}

// 예제 1: 같은 양을 마신 뒤의 비
function example1(a,b,d,c,e){
 const L=b*c-a*e,R=d*c-d*e,k=R/L,diff=(a-b)*k;
 return {prompt:`<p>㉮와 ㉯ 두 종류의 음료수의 양을 비교하였더니 ${a}:${b}${yeot(b)}습니다. 두 음료수를 각각 ${d} mL씩 마신 다음 남은 양을 비교하였더니 ${c}:${e}${ga(e)} 되었습니다. 처음에 있던 ㉮와 ㉯ 두 음료수의 양의 차는 몇 mL일까요?</p>`,
  answer:`${diff} mL`,
  solution:ol([`처음 ㉮의 양을 ${a}×□ mL, ㉯의 양을 ${b}×□ mL라고 합니다.`,
   `${d} mL씩 마신 뒤 (${a}×□−${d}):(${b}×□−${d})=${c}:${e}이므로 외항의 곱과 내항의 곱이 같아 (${a}×□−${d})×${e}=(${b}×□−${d})×${c}입니다.`,
   `곧 ${a*e}×□−${d*e}=${b*c}×□−${d*c}이므로 ${b*c}×□와 ${a*e}×□의 차인 ${kb(L)}는 ${d*c}−${d*e}=${R}입니다.`,
   `${L===1?`□=${k}`:`□=${R}÷${L}=${k}`}이므로 처음 ㉮는 ${a*k} mL, ㉯는 ${b*k} mL입니다.`,
   `두 음료수의 처음 양의 차는 ${a*k}−${b*k}=${diff}(mL)입니다.`])};
}

// 예제 2: 한쪽은 받고 한쪽은 쓴 뒤의 비
function example2(a,b,P,M,c,e){
 const L=b*c-a*e,R=P*e+M*c,k=R/L,now=b*k-M;
 return {prompt:`<p>철호와 병식이가 지난주에 가지고 있던 용돈의 비는 ${a}:${b}${yeot(b)}습니다. 이번 주에 철호는 ${P}원을 더 받았고, 병식이는 ${M}원을 사용하여 철호와 병식이가 가지고 있는 용돈의 비가 ${c}:${e}${ga(e)} 되었습니다. 현재 병식이가 가지고 있는 용돈은 얼마일까요?</p>`,
  answer:`${now}원`,
  solution:ol([`지난주 철호의 용돈을 ${a}×□원, 병식이의 용돈을 ${b}×□원이라고 합니다.`,
   `이번 주에는 (${a}×□+${P}):(${b}×□−${M})=${c}:${e}이므로 (${a}×□+${P})×${e}=(${b}×□−${M})×${c}입니다.`,
   `곧 ${a*e}×□+${P*e}=${b*c}×□−${M*c}이므로 ${b*c}×□와 ${a*e}×□의 차인 ${kb(L)}는 ${P*e}+${M*c}=${R}입니다.`,
   `${L===1?`□=${k}`:`□=${R}÷${L}=${k}`}이므로 지난주 병식이의 용돈은 ${b}×${k}=${b*k}(원)입니다.`,
   `현재 병식이의 용돈은 ${b*k}−${M}=${now}(원)입니다.`])};
}

// 예제 3: 사과와 배를 같은 개수만큼 바꾸기
function example3(a,b,n,c,e){
 const L=b*c-a*e,R=n*(c+e),k=R/L;
 return {prompt:`<p>사과와 배가 있는데, 사과와 배의 개수의 비는 ${a}:${b}입니다. 이 중에서 배 ${n}개를 사과 ${n}개로 바꾸었더니 사과와 배의 개수의 비가 ${c}:${e}${ga(e)} 되었습니다. 처음에 있었던 사과는 몇 개일까요?</p>`,
  answer:`${a*k}개`,
  solution:ol([`처음 사과를 ${a}×□개, 배를 ${b}×□개라고 합니다.`,
   `배 ${n}개를 사과 ${n}개로 바꾸면 사과는 ${n}개 늘고 배는 ${n}개 줄어 (${a}×□+${n}):(${b}×□−${n})=${c}:${e}입니다.`,
   `외항의 곱과 내항의 곱이 같으므로 (${a}×□+${n})×${e}=(${b}×□−${n})×${c}, 곧 ${a*e}×□+${n*e}=${b*c}×□−${n*c}입니다.`,
   `${b*c}×□와 ${a*e}×□의 차인 ${kb(L)}는 ${n*e}+${n*c}=${R}이므로 ${L===1?`□=${k}`:`□=${R}÷${L}=${k}`}입니다.`,
   `처음에 있었던 사과는 ${a}×${k}=${a*k}(개)입니다.`])};
}

// 예제 4: 동전 금액의 비가 바뀐 뒤 전체 동전 수
function example4(a,b,n,p,c,e){
 const keep=100-p,coef10=b*keep/10,lhs=10*a*e,rhs=coef10*c,diff10=rhs-lhs,add=500*n;
 const k=add*e*10/diff10;
 const n5=a*k/500,n1=b*k/100,n5now=n5+n,n1now=n1*keep/100,total=n5now+n1now;
 return {prompt:`<p>우석이의 저금통에는 500원짜리와 100원짜리 동전만 들어 있고, 두 동전의 금액의 비는 ${a}:${b}${yeot(b)}습니다. 우석이가 500원짜리 동전 ${n}개를 더 넣고, 100원짜리 동전의 ${p}%를 꺼내 썼더니 두 동전의 금액의 비가 ${c}:${e}${ga(e)} 되었습니다. 지금 우석이의 저금통에는 동전이 모두 몇 개 들어 있을까요?</p>`,
  answer:`${total}개`,
  solution:ol([`처음 500원짜리 동전의 금액을 ${kb(a)}원, 100원짜리 동전의 금액을 ${b}×□원이라고 합니다.`,
   `500원짜리 동전 ${n}개를 넣으면 500원짜리 금액은 ${kb(a)}+${add}(원)이 되고, 100원짜리 동전의 ${p}%를 꺼내면 100원짜리 금액은 처음의 ${keep}%인 ${b}×□×${pct(keep)}=${d10(coef10)}×□(원)이 됩니다.`,
   `(${kb(a)}+${add}):(${d10(coef10)}×□)=${c}:${e}이므로 (${kb(a)}+${add})×${e}=${d10(coef10)}×□×${c}, 곧 ${a*e}×□+${add*e}=${d10(rhs)}×□입니다.`,
   `${d10(rhs)}×□와 ${a*e}×□의 차인 ${d10(diff10)}×□가 ${add*e}이므로 □=${add*e}÷${d10(diff10)}=${k}입니다.`,
   `처음 500원짜리는 ${a*k}÷500=${n5}(개), 100원짜리는 ${b*k}÷100=${n1}(개)입니다.`,
   `지금 500원짜리는 ${n5}+${n}=${n5now}(개), 100원짜리는 ${n1}×${pct(keep)}=${n1now}(개)이므로 모두 ${n5now}+${n1now}=${total}(개)입니다.`])};
}

// Mission 1: 빨리 가는 시계가 나중에 정확해진 시각
function mission1(r,shownStart,correctHour){
 const end=correctHour*60,shownDiff=end-shownStart,g=gcd(60,60+r),A=60/g,B=(60+r)/g,real=shownDiff*A/B,start=end-real;
 const h=Math.floor(start/60),m=start%60;
 return {prompt:`<p>1시간에 ${r}분씩 빨리 가는 시계가 있습니다. 이 시계는 오후 ㉮시 ㉯분에 ${clock(shownStart)}을 가리키고 있었고, 그날 오후 ${correctHour}시에는 정확한 시각을 가리키고 있었습니다. ㉮+㉯의 값을 구하세요.</p>`,
  answer:`${h+m}`,
  solution:ol([`이 시계는 실제로 60분이 지나는 동안 ${60+r}분을 가므로 (실제로 흐른 시간):(시계가 간 시간)=60:${60+r}=${A}:${B}입니다.`,
   `시계는 ${clock(shownStart)}에서 ${correctHour}시까지 ${hm(shownDiff)}=${shownDiff}분을 갔습니다.`,
   `그동안 실제로 흐른 시간을 □분이라 하면 □:${shownDiff}=${A}:${B}, □×${B}=${shownDiff}×${A}, □=${real}이므로 ${hm(real)}입니다.`,
   `오후 ${correctHour}시보다 ${hm(real)} 전은 오후 ${h}시 ${m}분이므로 ㉮=${h}, ㉯=${m}입니다.`,
   `㉮+㉯=${h}+${m}=${h+m}입니다.`])};
}

// Mission 2: 똑같이 자란 두 묘목
function mission2(a,b,g,c,e){
 const L=a*e-b*c,R=g*(c-e),k=R/L;
 return {prompt:`<p>지훈이는 마당에 묘목 두 그루를 심었습니다. 처음에는 두 묘목의 길이의 비가 ${a}:${b}${yeot(b)}고, 한 달 후에는 두 묘목이 똑같이 ${g} cm씩 자라서 길이의 비가 ${c}:${e}${ga(e)} 되었습니다. 두 묘목의 처음 길이는 각각 몇 cm일까요?</p>`,
  answer:`${a*k} cm, ${b*k} cm`,
  solution:ol([`처음 두 묘목의 길이를 ${a}×□ cm, ${b}×□ cm라고 합니다.`,
   `${g} cm씩 자란 뒤 (${a}×□+${g}):(${b}×□+${g})=${c}:${e}이므로 (${a}×□+${g})×${e}=(${b}×□+${g})×${c}입니다.`,
   `곧 ${a*e}×□+${g*e}=${b*c}×□+${g*c}이므로 ${a*e}×□와 ${b*c}×□의 차인 ${kb(L)}는 ${g*c}−${g*e}=${R}입니다.`,
   `${L===1?`□=${k}`:`□=${R}÷${L}=${k}`}입니다.`,
   `두 묘목의 처음 길이는 ${a}×${k}=${a*k}(cm), ${b}×${k}=${b*k}(cm)입니다.`])};
}

// Mission 3: 찾고 저금한 뒤 통장 금액의 비
function mission3(a,b,W,D,c,e){
 const L=a*e-b*c,R=W*e+D*c,k=R/L,now=a*k-W;
 return {prompt:`<p>어제까지 언니와 동생의 통장에 예금된 금액의 비는 ${a}:${b}${yeot(b)}습니다. 오늘 언니가 ${W}원을 찾고 동생은 ${D}원을 저금하여 통장에 예금된 금액의 비가 ${c}:${e}${ga(e)} 되었습니다. 현재 언니의 통장에는 얼마가 남아 있을까요?</p>`,
  answer:`${now}원`,
  solution:ol([`어제까지 언니의 예금을 ${a}×□원, 동생의 예금을 ${b}×□원이라고 합니다.`,
   `오늘은 (${a}×□−${W}):(${b}×□+${D})=${c}:${e}이므로 (${a}×□−${W})×${e}=(${b}×□+${D})×${c}입니다.`,
   `곧 ${a*e}×□−${W*e}=${b*c}×□+${D*c}이므로 ${a*e}×□와 ${b*c}×□의 차인 ${kb(L)}는 ${W*e}+${D*c}=${R}입니다.`,
   `${L===1?`□=${k}`:`□=${R}÷${L}=${k}`}이므로 어제까지 언니의 예금은 ${a}×${k}=${a*k}(원)입니다.`,
   `현재 언니의 통장에 남은 돈은 ${a*k}−${W}=${now}(원)입니다.`])};
}

// Mission 4: 연속하는 홀수 중 배수의 개수
function mission4(n,r,m){
 const gap=2*(n-1),s=gap/(r-1),big=s*r,list=[];
 for(let x=s;x<=big;x+=2)if(x%m===0)list.push(x);
 return {prompt:`<p>연속하는 ${n}개의 홀수가 있습니다. 이 중 가장 작은 수와 가장 큰 수의 비는 1:${r}입니다. 이 ${n}개의 홀수 중 ${m}의 배수는 모두 몇 개일까요?</p>`,
  answer:`${list.length}개`,
  solution:ol([`연속하는 홀수는 2씩 커지므로 가장 큰 수는 가장 작은 수보다 2×${n-1}=${gap} 큽니다.`,
   `가장 작은 수를 □라 하면 가장 큰 수는 ${r}×□이므로 ${r}×□와 □의 차인 ${r-1}×□가 ${gap}입니다.`,
   `□=${gap}÷${r-1}=${s}이므로 홀수는 ${s}부터 ${big}까지입니다.`,
   `${m}의 배수 중 홀수인 수는 ${m}에 홀수를 곱한 수이고, 이 중 ${s}부터 ${big}까지의 수는 ${list.join(', ')}입니다.`,
   `따라서 ${m}의 배수는 모두 ${list.length}개입니다.`])};
}

// Mission 5: 동생만 떡을 더 받은 뒤의 비
function mission5(a,b,g,c,e){
 const L=a*e-b*c,R=g*c,k=R/L;
 return {prompt:`<p>다연이와 동생이 가지고 있던 떡의 수의 비는 ${a}:${b}${yeot(b)}습니다. 어머니가 동생에게 떡을 ${g}개 더 주었더니 다연이와 동생이 가지고 있는 떡의 수의 비는 ${c}:${e}${ga(e)} 되었습니다. 다연이가 가지고 있던 떡은 몇 개일까요?</p>`,
  answer:`${a*k}개`,
  solution:ol([`다연이의 떡을 ${a}×□개, 동생의 떡을 ${b}×□개라고 합니다.`,
   `동생이 ${g}개를 더 받은 뒤 ${a}×□:(${b}×□+${g})=${c}:${e}이므로 ${a}×□×${e}=(${b}×□+${g})×${c}입니다.`,
   `곧 ${a*e}×□=${b*c}×□+${g*c}이므로 ${a*e}×□와 ${b*c}×□의 차인 ${kb(L)}는 ${R}입니다.`,
   `${L===1?`□=${k}`:`□=${R}÷${L}=${k}`}입니다.`,
   `다연이가 가지고 있던 떡은 ${a}×${k}=${a*k}(개)입니다.`])};
}

// Mission 6: 사다리꼴을 나눈 두 도형의 넓이의 비
function trapSvg(top,bottom,p,q){
 const W=250,bx0=45,by=200,ty=40,bx1=bx0+W,tx1=bx1-14,tx0=tx1-W*top/bottom;
 const mxp=tx1+(bx1-tx1)*p/(p+q),myp=ty+(by-ty)*p/(p+q);
 const f=v=>Math.round(v*10)/10;
 const qa=[(tx0+bx0+mxp+tx1)/4,(ty+by+myp+ty)/4],qb=[(bx0+bx1+mxp)/3+6,(by+by+myp)/3+3];
 const T=(x,y,s,anchor)=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor||'middle'}" style="font-size:14px;font-family:inherit;fill:#222">${s}</text>`;
 return `<svg viewBox="0 0 340 235" style="width:100%;max-width:340px;display:block;margin:8px auto" role="img" aria-label="사다리꼴 ㄱㄴㄷㄹ과 점 ㅁ, 선분 ㄴㅁ으로 나뉜 도형 ㉮와 ㉯">`+
  `<polygon points="${f(tx0)},${ty} ${f(tx1)},${ty} ${bx1},${by} ${bx0},${by}" style="fill:#e4e4e4;stroke:#222;stroke-width:1.4px;stroke-linejoin:round"/>`+
  `<line x1="${bx0}" y1="${by}" x2="${f(mxp)}" y2="${f(myp)}" style="stroke:#222;stroke-width:1.4px"/>`+
  T(tx0-6,ty-8,'ㄱ')+T(tx1+8,ty-8,'ㄹ')+T(bx0-10,by+18,'ㄴ')+T(bx1+10,by+18,'ㄷ')+T(mxp+8,myp+5,'ㅁ','start')+
  T(qa[0],qa[1]+5,'㉮')+T(qb[0],qb[1]+5,'㉯')+`</svg>`;
}
function mission6(p,q,m,n){
 const S1=p+q,S2=m+n,mul=S1*S2,lc=q*S2,rc=n*S1,top=lc-rc,g=gcd(top,rc),A=top/g,B=rc/g;
 return {prompt:`<p>다음 그림과 같은 사다리꼴 ㄱㄴㄷㄹ이 있습니다. 변 ㄹㄷ 위에 (선분 ㄹㅁ):(선분 ㅁㄷ)=${p}:${q}${ga(q)} 되도록 점 ㅁ을 잡고 점 ㅁ과 점 ㄴ을 이었더니, 생긴 도형 ㉮와 ㉯의 넓이의 비가 ${m}:${n}${ga(n)} 되었습니다. 선분 ㄱㄹ과 선분 ㄴㄷ의 길이의 비를 가장 간단한 자연수의 비로 나타내세요.</p>`+trapSvg(A,B,p,q),
  answer:`${A}:${B}`,
  solution:ol([`변 ㄱㄹ과 변 ㄴㄷ은 평행하고, (선분 ㄹㅁ):(선분 ㅁㄷ)=${p}:${q}이므로 점 ㅁ에서 변 ㄴㄷ까지의 거리는 사다리꼴의 높이의 ${ff(q,S1)}입니다.`,
   `㉯는 밑변이 선분 ㄴㄷ인 삼각형이므로 ㉯의 넓이는 (선분 ㄴㄷ)×(높이)÷2×${ff(q,S1)}입니다.`,
   `㉮:㉯=${m}:${n}이므로 ㉯의 넓이는 사다리꼴 전체 넓이 ((선분 ㄱㄹ)+(선분 ㄴㄷ))×(높이)÷2의 ${ff(n,S2)}입니다.`,
   `따라서 (선분 ㄴㄷ)×${ff(q,S1)}=((선분 ㄱㄹ)+(선분 ㄴㄷ))×${ff(n,S2)}이고, 양쪽에 ${mul}${eul(mul)} 곱하면 (선분 ㄴㄷ)×${lc}=((선분 ㄱㄹ)+(선분 ㄴㄷ))×${rc}입니다.`,
   `곧 (선분 ㄴㄷ)×${top}=(선분 ㄱㄹ)×${rc}이므로 (선분 ㄱㄹ):(선분 ㄴㄷ)=${top}:${rc}${g>1?`=${A}:${B}`:''}입니다.`])};
}

const ITEMS={
 '6-2-u4-e3-exploration':{key:'source62U4E3Exploration',resultContract:'single-value',answerVisualRequired:false,pool:[exploration(90,390),exploration(120,290),exploration(150,345)]},
 '6-2-u4-e3-example-1':{key:'source62U4E3Example1',resultContract:'single-value',answerVisualRequired:false,pool:[example1(3,2,200,2,1),example1(7,4,100,5,2),example1(5,4,120,3,2)]},
 '6-2-u4-e3-example-2':{key:'source62U4E3Example2',resultContract:'single-value',answerVisualRequired:false,pool:[example2(3,2,900,500,5,3),example2(4,3,600,400,2,1),example2(5,4,1000,800,3,2)]},
 '6-2-u4-e3-example-3':{key:'source62U4E3Example3',resultContract:'single-value',answerVisualRequired:false,pool:[example3(3,4,5,4,3),example3(2,3,6,3,2),example3(4,5,7,5,4)]},
 '6-2-u4-e3-example-4':{key:'source62U4E3Example4',resultContract:'single-value',answerVisualRequired:false,pool:[example4(2,3,3,20,13,12),example4(3,2,4,25,8,3),example4(1,2,2,10,20,27)]},
 '6-2-u4-e3-mission-1':{key:'source62U4E3Mission1',resultContract:'single-value',answerVisualRequired:false,pool:[mission1(3,90,5),mission1(2,143,6),mission1(4,244,7)]},
 '6-2-u4-e3-mission-2':{key:'source62U4E3Mission2',resultContract:'multi-value',answerVisualRequired:false,pool:[mission2(13,9,20,9,7),mission2(5,3,12,3,2),mission2(7,4,10,3,2)]},
 '6-2-u4-e3-mission-3':{key:'source62U4E3Mission3',resultContract:'single-value',answerVisualRequired:false,pool:[mission3(5,3,75000,10000,3,4),mission3(5,4,40000,10000,2,3),mission3(3,2,50000,25000,2,3)]},
 '6-2-u4-e3-mission-4':{key:'source62U4E3Mission4',resultContract:'single-value',answerVisualRequired:false,pool:[mission4(29,9,15),mission4(31,5,9),mission4(25,17,7)]},
 '6-2-u4-e3-mission-5':{key:'source62U4E3Mission5',resultContract:'single-value',answerVisualRequired:false,pool:[mission5(3,2,12,1,2),mission5(4,3,14,4,5),mission5(5,4,18,5,7)]},
 '6-2-u4-e3-mission-6':{key:'source62U4E3Mission6',resultContract:'single-value',answerVisualRequired:false,pool:[mission6(5,4,8,3),mission6(3,2,5,2),mission6(4,3,3,1)]},
};
function build(id,variant){const it=ITEMS[id],i=((variant|0)%it.pool.length+it.pool.length)%it.pool.length,p=it.pool[i];
 return {prompt:wrap(id,i,p.prompt),answer:p.answer,solution:wrap(id,i,p.solution),...(p.answerVisual?{answerVisual:p.answerVisual,answerKeyVisual:true}:{}),
  automaticGrading:false,resultContract:it.resultContract||'single-value',sourceItemId:id,generator:it.key,generationMode:'fixed-verified-pool',
  verifiedPoolIndex:i,variant:i,verifiedVariantCount:it.pool.length,verifiedVariantTarget:3,sourceStructurePreserved:true,sourceExact:false,
  publisherAnswerVerified:false,officialAnswerVerified:false,answerVisualRequired:!!it.answerVisualRequired,...(it.answerAssumption?{answerAssumption:it.answerAssumption}:{})};}
function install(target){const api=target&&target.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;
 const flag='__orig_'+GROUP.replace(/-/g,'_');if(api[flag])return true;
 const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),keys=new Set(Object.values(ITEMS).map(x=>x.key));
 const owns=t=>t&&(ITEMS[t.sourceItemId]||keys.has(t.generatorKey));
 const ok=t=>{const it=t&&ITEMS[t.sourceItemId];return !!it&&t.id===t.sourceItemId&&t.generatorKey===it.key&&t.reviewLocked===false&&t.sourceVerified===true;};
 api.generatorKey=function(t){return owns(t)?(ok(t)?ITEMS[t.sourceItemId].key:''):pk(t);};
 api.generate=function(t,rank,difficulty,seed,variant){return owns(t)?(ok(t)?build(t.sourceItemId,variant===undefined?0:variant):null):pg(t,rank,difficulty,seed,variant);};
 if(Array.isArray(api.names))keys.forEach(k=>{if(!api.names.includes(k))api.names.push(k);});
 Object.defineProperty(api,flag,{value:true});return true;}
const exported=Object.freeze({GROUP,ITEMS,build,install});
root['HSE_ORIG_'+GROUP.replace(/-/g,'_')]=exported;install(root);
})(typeof window!=='undefined'?window:globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 6-2 4단원 비례식과 비례배분, 개념탐구 4(연비) 원문 구조 유형. 각 문항은 같은 구조·다른 수의 검증된 3개 풀을 가집니다.
(function(root){'use strict';
const GROUP='6-2-u4-e4';
const ff=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`; // 분수
const mx=(w,n,d)=>`<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n,d)}</span>`; // 대분수
const wrap=(id,i,body)=>`<div class="source6-original" data-source-item-id="${id}" data-pool-index="${i}">${body}</div>`;
// ---- 계산·표기 도우미 ----
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const lcm=(a,b)=>a/gcd(a,b)*b;
const lcmA=a=>a.reduce(lcm);
const red=a=>{const k=a.reduce(gcd);return a.map(x=>x/k);};
const R=a=>a.join(' : ');
const fr=(n,d)=>{const k=gcd(n,d);return [n/k,d/k];};
const fs=([n,d])=>d===1?String(n):(n>d?mx(Math.floor(n/d),n%d,d):ff(n,d)); // 기약분수·대분수 표기
const bat=n=>!/[2459]$/.test(String(n)); // 숫자 끝 받침 여부
const eul=n=>n+(bat(n)?'을':'를');
const iga=n=>n+(bat(n)?'이':'가');
const ol=s=>'<ol>'+s.map(x=>`<li>${x}</li>`).join('')+'</ol>';
// "a : b" 를 간단히 한 결과 문장 조각
const simpTxt=(a,b)=>{const r=red([a,b]);return {r,txt:(r[0]===a?R([a,b]):`${R([a,b])} = ${R(r)}`)};};
// 소수 문자열 → [분자, 분모]
const dec=s=>{const [i,f='']=s.split('.');const d=Math.pow(10,f.length);return fr(parseInt(i+f,10),d);};
// [n,d] 두 수의 비 → 각 항에 곱할 수와 자연수의 비
const fracRatio=(x,y,xs,ys)=>{const m=lcm(x[1],y[1]);const a=x[0]*m/x[1],b=y[0]*m/y[1];const s=simpTxt(a,b);
 return {r:s.r,txt:(m===1?`${xs} : ${ys} = ${s.txt}`:`${xs} : ${ys}의 각 항에 ${eul(m)} 곱하면 ${s.txt}`)};};
const wa=n=>n+(bat(n)?'과':'와');
const ro=n=>n+(/[036]$/.test(String(n))?'으로':'로'); // 끝자리 1·7·8은 ㄹ받침이라 '로'
const t0=j=>j.r[0];
const ira=n=>n+(bat(n)?'이라고':'라고');
// 첫째 항이 공통인 두 비 (가:나=p:q, 가:다=r:s) 연결
const lead=(x,y,m,nm,head)=>x===y?`두 비에서 ${nm}의 값이 ${ro(x)} 같으므로`:`${head||nm+'의 값을'} ${wa(x)} ${y}의 최소공배수인 ${ro(m)} 맞추면`;
const joinFirst=(p,q,r,s,n1,n2,n3,head,eq,nm)=>{const m=lcm(p,r);const t=red([m,q*m/p,s*m/r]);
 return {r:t,txt:`${lead(p,r,m,nm||n1,head)} ${eq||n1+' : '+n2+' : '+n3+' ='} ${R(t)}입니다.`};};
// 가운데 항이 공통인 두 비 (가:나=a:b, 나:다=c:d) 연결
const joinMid=(a,b,c,d,n1,n2,n3,head,eq,nm)=>{const m=lcm(b,c);const t=red([a*m/b,m,d*m/c]);
 return {r:t,txt:`${lead(b,c,m,nm||n2,head)} ${eq||n1+' : '+n2+' : '+n3+' ='} ${R(t)}입니다.`};};

// ---- 개념탐구 본문: 이어진 비 + 최소공배수 → 세 수의 합 ----
function poolE(){return [
  {a:7,b:[3,5],c:'0.9',e:[1,2],L:1260},
  {a:5,b:[2,3],c:'0.6',e:[1,4],L:540},
  {a:3,b:[4,5],c:'0.7',e:[1,2],L:1680}].map(P=>{
  const s1=fracRatio([P.a,1],P.b,String(P.a),ff(P.b[0],P.b[1]));
  const s2=fracRatio(dec(P.c),P.e,P.c,ff(P.e[0],P.e[1]));
  const j=joinFirst(s1.r[0],s1.r[1],s2.r[1],s2.r[0],'㉮','㉯','㉰');
  const l=lcmA(j.r),k=P.L/l,v=j.r.map(x=>x*k),sum=v[0]+v[1]+v[2];
  return {prompt:`<p>자연수 ㉮, ㉯, ㉰에 대하여 ㉮ : ㉯ = ${P.a} : ${ff(P.b[0],P.b[1])}, ㉰ : ㉮ = ${P.c} : ${ff(P.e[0],P.e[1])}입니다. 세 수의 최소공배수가 ${P.L}일 때, ㉮, ㉯, ㉰의 합을 구하세요.</p>`,
   answer:String(sum),
   solution:ol([`${s1.txt}이므로 ㉮ : ㉯ = ${R(s1.r)}입니다.`,
    `${s2.txt}이므로 ㉰ : ㉮ = ${R(s2.r)}, 곧 ㉮ : ㉰ = ${R([s2.r[1],s2.r[0]])}입니다.`,
    j.txt,
    `세 수를 ${j.r[0]}×□, ${j.r[1]}×□, ${j.r[2]}×□라고 하면 ${j.r.join(', ')}의 최소공배수가 ${l}이므로 세 수의 최소공배수는 ${l}×□입니다.`,
    `${l}×□ = ${P.L}이므로 □ = ${k}입니다.`,
    `세 수는 ${v.join(', ')}이므로 합은 ${v.join(' + ')} = ${sum}입니다.`])};});}

// ---- 예제 4-1: 분수 꼴 비 두 개 → ㉠:㉡:㉢ ----
function poolX1(){return [
  {a:2,b:3,c:3,u:[3,1,5],v:[7,1,5]},
  {a:3,b:5,c:4,u:[2,1,3],v:[4,2,3]},
  {a:4,b:5,c:3,u:[1,2,7],v:[2,4,7]}].map(P=>{
  const un=P.u[0]*P.u[2]+P.u[1],vn=P.v[0]*P.v[2]+P.v[1];
  const uv=simpTxt(un,vn); // 같은 분모
  const ga=simpTxt(P.c*uv.r[0],uv.r[1]);
  const j=joinFirst(ga.r[0],ga.r[1],P.b,P.a,'㉠','㉡','㉢');
  return {prompt:`<p>${ff(1,'㉠')} : ${ff(1,'㉢')} = ${P.a} : ${P.b}이고, ${ff('㉠',P.c)} : ㉡ = ${mx(...P.u)} : ${mx(...P.v)}입니다. ㉠ : ㉡ : ㉢을 가장 간단한 자연수의 비로 나타내세요.</p>`,
   answer:R(j.r),
   solution:ol([`${ff(1,'㉠')} : ${ff(1,'㉢')} = ${P.a} : ${P.b}에서 외항의 곱과 내항의 곱이 같으므로 ${P.b} ÷ ㉠ = ${P.a} ÷ ㉢입니다. 나눈 결과가 같으므로 ㉠ : ㉢ = ${P.b} : ${P.a}입니다.`,
    `${mx(...P.u)} : ${mx(...P.v)} = ${ff(un,P.u[2])} : ${ff(vn,P.v[2])} = ${uv.txt}입니다.`,
    `${ff('㉠',P.c)} : ㉡ = ${R(uv.r)}이므로 ${ff('㉠',P.c)} = ${uv.r[0]}×□, ㉡ = ${uv.r[1]}×□라고 하면 ㉠ = ${P.c*uv.r[0]}×□입니다. 따라서 ㉠ : ㉡ = ${ga.txt}입니다.`,
    j.txt])};});}

// ---- 예제 4-2: 물병의 일부·채움 → 세 들이의 비 ----
function poolX2(){return [
  {f1:[1,2],f2:[3,5],w:[5,4],f3:[3,4]},
  {f1:[2,3],f2:[3,4],w:[4,3],f3:[5,6]},
  {f1:[1,4],f2:[3,5],w:[3,4],f3:[7,10]}].map(P=>{
  const ca=fr(P.w[0]*P.f1[1],P.f1[0]),cb=fr(P.w[1]*P.f2[1],P.f2[0]),t=P.w[0]+P.w[1],cc=fr(t*P.f3[1],P.f3[0]);
  const m=lcmA([ca[1],cb[1],cc[1]]),raw=[ca,cb,cc].map(x=>x[0]*m/x[1]),r=red(raw);
  const F=x=>ff(x[0],x[1]);
  return {prompt:`<p>물병 가, 나, 다가 있습니다. 가에는 들이의 ${F(P.f1)}만큼, 나에는 들이의 ${F(P.f2)}만큼 물이 들어 있고, 가와 나에 든 물의 양의 비는 ${R(P.w)}입니다. 가와 나의 물을 모두 비어 있는 물병 다에 부었더니 다의 ${F(P.f3)}만큼 찼습니다. 가, 나, 다의 들이의 비를 가장 간단한 자연수의 비로 나타내세요.</p>`,
   answer:R(r),
   solution:ol([`가에 든 물의 양을 ${P.w[0]}, 나에 든 물의 양을 ${ira(P.w[1])} 생각합니다.`,
    `가의 들이는 ${P.w[0]} ÷ ${F(P.f1)} = ${fs(ca)}입니다.`,
    `나의 들이는 ${P.w[1]} ÷ ${F(P.f2)} = ${fs(cb)}입니다.`,
    `다에 부은 물은 ${P.w[0]} + ${P.w[1]} = ${t}이고, 이것이 다의 들이의 ${F(P.f3)}이므로 다의 들이는 ${t} ÷ ${F(P.f3)} = ${fs(cc)}입니다.`,
    `가 : 나 : 다 = ${R([ca,cb,cc].map(fs))}${m===1?'':`의 각 항에 ${eul(m)} 곱하면 ${R(raw)}`}이고, 간단히 하면 ${R(r)}입니다.`])};});}

// ---- 예제 4-3: 기어 톱니 수의 비 → 같은 페달 회전의 거리 ----
function poolX3(){return [
  {a:[3,2],b:[5,4],D:200},
  {a:[5,4],b:[6,5],D:240},
  {a:[4,3],b:[6,5],D:250}].map(P=>{
  const j=joinMid(P.a[0],P.a[1],P.b[0],P.b[1],'1단','2단','3단','2단의 톱니 수를','1단 : 2단 : 3단의 톱니 수의 비는','2단의 톱니 수');const N=lcm(t0(j),j.r[2]),r1=N/j.r[0],r3=N/j.r[2],per=P.D/r1;const t=j.r,ans=P.D*t[0]/t[2];
  return {prompt:`<p>민지의 자전거 뒷바퀴에는 1단, 2단, 3단 기어의 톱니바퀴가 달려 있습니다. 톱니 수를 세어 보니 1단과 2단 기어의 톱니 수의 비는 ${R(P.a)}, 2단과 3단 기어의 톱니 수의 비는 ${R(P.b)}였습니다. 1단 기어에서 페달을 돌려 ${P.D} m를 달렸다면, 3단 기어에서 페달을 똑같은 횟수만큼 돌릴 때 몇 m를 가는지 구하세요.</p>`,
   answer:ans+' m',
   solution:ol([j.txt,
    `페달을 같은 횟수만큼 돌리면 체인이 지나가는 톱니 수는 1단과 3단에서 같습니다. 그 톱니 수를 ${wa(t[0])} ${t[2]}의 최소공배수인 ${ira(N)} 하면 뒷바퀴는 1단에서 ${N} ÷ ${t[0]} = ${r1}(바퀴), 3단에서 ${N} ÷ ${t[2]} = ${r3}(바퀴) 돕니다.`,
    `1단에서 뒷바퀴가 ${r1}바퀴 돌 때 ${P.D} m를 가므로 뒷바퀴가 1바퀴 돌 때 ${P.D} ÷ ${r1} = ${per} (m)를 갑니다.`,
    `따라서 3단 기어에서는 ${per} × ${r3} = ${ans} (m)를 갑니다.`])};});}

// ---- 예제 4-4: 네 마을 학생 수 ----
function poolX4(){return [
  {T:313,an:[3,4],ad:[2,5],d:7},
  {T:196,an:[2,3],ad:[3,4],d:6},
  {T:201,an:[4,5],ad:[3,2],d:9}].map(P=>{
  const s1=fracRatio([1,P.an[0]],[1,P.an[1]],ff(1,P.an[0]),ff(1,P.an[1]));
  const s2=fracRatio([1,P.ad[0]],[1,P.ad[1]],ff(1,P.ad[0]),ff(1,P.ad[1]));
  const j=joinFirst(s1.r[0],s1.r[1],s2.r[0],s2.r[1],'(가)','(나)','(다)');const t=j.r,S=t[0]+t[1]+2*t[2],k=(P.T-P.d)/S,ans=t[2]*k+P.d;
  return {prompt:`<p>윤서네 학교 학생 ${P.T}명은 모두 (가), (나), (다), (라) 네 마을에 삽니다. (가)와 (나) 마을에 사는 학생 수의 비는 ${ff(1,P.an[0])} : ${ff(1,P.an[1])}, (가)와 (다) 마을에 사는 학생 수의 비는 ${ff(1,P.ad[0])} : ${ff(1,P.ad[1])}입니다. (라) 마을에 사는 학생이 (다) 마을에 사는 학생보다 ${P.d}명 더 많을 때, (라) 마을에 사는 학생은 몇 명인지 구하세요.</p>`,
   answer:ans+'명',
   solution:ol([`${s1.txt}이므로 (가) : (나) = ${R(s1.r)}입니다.`,
    `${s2.txt}이므로 (가) : (다) = ${R(s2.r)}입니다.`,
    j.txt,
    `(가), (나), (다) 마을의 학생 수를 ${t[0]}×□, ${t[1]}×□, ${t[2]}×□라고 하면 (라) 마을의 학생 수는 ${t[2]}×□ + ${P.d}입니다.`,
    `모두 더하면 ${S}×□ + ${P.d} = ${P.T}이므로 ${S}×□ = ${P.T-P.d}, □ = ${k}입니다.`,
    `(라) 마을에 사는 학생은 ${t[2]} × ${k} + ${P.d} = ${ans}(명)입니다.`])};});}

// ---- Mission 1: 나눗셈식 → 연비 ----
function poolM1(){return [
  {a:3,b:[2,1,4],c:6,d:'2.5'},
  {a:4,b:[1,1,3],c:5,d:'1.5'},
  {a:2,b:[3,1,2],c:8,d:'3.6'}].map(P=>{
  const bn=fr(P.b[0]*P.b[2]+P.b[1],P.b[2]);
  const s1=fracRatio([P.a,1],bn,String(P.a),mx(...P.b));
  const s2=fracRatio([P.c,1],dec(P.d),String(P.c),P.d);
  const j=joinFirst(s1.r[0],s1.r[1],s2.r[0],s2.r[1],'가','나','다');
  return {prompt:`<p>다음 식을 보고 가 : 나 : 다를 가장 간단한 자연수의 비로 나타내세요.</p><p style="text-align:center">가 ÷ ${P.a} = 나 ÷ ${mx(...P.b)}, &nbsp; 가 ÷ ${P.c} = 다 ÷ ${P.d}</p>`,
   answer:R(j.r),
   solution:ol([`가 ÷ ${P.a} = 나 ÷ ${mx(...P.b)}의 값을 □라고 하면 가 = ${P.a}×□, 나 = ${mx(...P.b)}×□이므로 가 : 나 = ${P.a} : ${mx(...P.b)}입니다.`,
    `${s1.txt}입니다.`,
    `같은 방법으로 가 : 다 = ${P.c} : ${P.d}이고, ${s2.txt}입니다.`,
    j.txt])};});}

// ---- Mission 2: 세 사람의 사탕 ----
function poolM2(){return [
  {a:[3,5],b:[2,1],n:6},
  {a:[4,3],b:[5,2],n:28},
  {a:[2,3],b:[4,1],n:20}].map(P=>{
  const j=joinMid(P.a[0],P.a[1],P.b[0],P.b[1],'재용','태원','지연','태원이의 사탕 수를','재용 : 태원 : 지연의 사탕 수의 비는','태원이의 사탕 수');const t=j.r,df=t[0]-t[2],u=P.n/df,S=t[0]+t[1]+t[2];
  return {prompt:`<p>재용이와 태원이가 가진 사탕 수의 비는 ${R(P.a)}이고, 태원이와 지연이가 가진 사탕 수의 비는 ${R(P.b)}입니다. 재용이가 지연이보다 사탕을 ${P.n}개 더 많이 가지고 있다면, 세 사람이 가진 사탕은 모두 몇 개인지 구하세요.</p>`,
   answer:(u*S)+'개',
   solution:ol([j.txt,
    `재용이는 지연이보다 ${t[0]} − ${t[2]} = ${df}칸 더 많고, 이것이 ${P.n}개이므로 1칸은 ${P.n} ÷ ${df} = ${u}(개)입니다.`,
    `세 사람의 사탕은 모두 ${t[0]} + ${t[1]} + ${t[2]} = ${S}칸이므로 ${S} × ${u} = ${u*S}(개)입니다.`])};});}

// ---- Mission 3: 세 원의 공통 부분 → 넓이의 비 ----
function poolM3(){return [
  {f:[[3,10],[5,8],[4,5]]},
  {f:[[2,7],[4,9],[2,3]]},
  {f:[[3,8],[3,5],[6,7]]}].map(P=>{
  const v=P.f.map(x=>fr(x[1],x[0])),m=lcmA(v.map(x=>x[1])),raw=v.map(x=>x[0]*m/x[1]),r=red(raw);
  const F=x=>ff(x[0],x[1]),N=['㉮','㉯','㉰'];
  const lab=(x,y,t)=>`<circle cx="${x}" cy="${y}" r="15" fill="#fff" stroke="#000" stroke-width="1.4"/><text x="${x}" y="${y+1}" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#000">${t}</text>`;
  const fig=`<svg class="source62-u4e4-circles" viewBox="0 0 320 290" width="290" height="263" role="img" aria-label="세 원 ㉮, ㉯, ㉰가 서로 겹쳐 있는 그림" style="display:block;margin:10px auto;max-width:100%;height:auto"><g fill="none" stroke="#000" stroke-width="1.6"><circle cx="142" cy="130" r="69"/><circle cx="114" cy="184" r="82"/><circle cx="199" cy="180" r="102"/></g>${lab(98,51,'㉰')}${lab(69,199,'㉯')}${lab(249,195,'㉮')}</svg>`;
  return {prompt:`<p>그림과 같이 세 원 ㉮, ㉯, ㉰가 겹쳐져 있습니다. 세 원이 겹쳐진 부분의 넓이는 ㉮의 넓이의 ${F(P.f[0])}, ㉯의 넓이의 ${F(P.f[1])}, ㉰의 넓이의 ${F(P.f[2])}일 때, 원 ㉮, ㉯, ㉰의 넓이의 비를 가장 간단한 자연수의 비로 나타내세요.</p>${fig}`,
   answer:R(r),
   solution:ol([`(원 ㉮의 넓이) × ${F(P.f[0])} = (원 ㉯의 넓이) × ${F(P.f[1])} = (원 ㉰의 넓이) × ${F(P.f[2])}입니다.`,
    `세 원이 모두 겹쳐진 부분의 넓이를 1로 보면 ${N.map((n,i)=>`원 ${n}의 넓이는 1 ÷ ${F(P.f[i])} = ${fs(v[i])}`).join(', ')}입니다.`,
    `${R(v.map(fs))}의 각 항에 ${eul(m)} 곱하면 ${R(raw)}${R(raw)===R(r)?'':`이고, 간단히 하면 ${R(r)}`}입니다.`,
    `따라서 원 ㉮, ㉯, ㉰의 넓이의 비는 ${R(r)}입니다.`])};});}

// ---- Mission 4: 맞닿아 도는 세 바퀴의 회전수 ----
function poolM4(){return [
  {a:[15,16],b:[25,18]},
  {a:[4,5],b:[3,2]},
  {a:[9,10],b:[6,5]}].map(P=>{
  const m=lcm(P.a[1],P.b[1]),c=[P.a[0]*m/P.a[1],P.b[0]*m/P.b[1],m],L=lcmA(c),n=c.map(x=>L/x),r=red(n);
  return {prompt:`<p>원 모양의 바퀴 가, 나, 다가 서로 맞닿아 돌고 있습니다. 가와 다의 둘레의 길이의 비는 ${R(P.a)}이고, 나와 다의 둘레의 길이의 비는 ${R(P.b)}입니다. 같은 시간 동안 가, 나, 다 세 바퀴가 도는 횟수(회전수)의 비를 가장 간단한 자연수의 비로 나타내세요.</p>`,
   answer:R(r),
   solution:ol([`다의 둘레를 ${wa(P.a[1])} ${P.b[1]}의 최소공배수인 ${ro(m)} 맞추면 가 : 나 : 다의 둘레의 길이의 비는 ${R(c)}입니다.`,
    `맞닿아 도는 바퀴는 같은 시간 동안 둘레를 따라 움직인 길이가 같으므로 (둘레) × (회전수)가 세 바퀴 모두 같습니다.`,
    `그 길이를 ${c.join(', ')}의 최소공배수인 ${ro(L)} 보면 회전수는 ${c.map((x,i)=>`${L} ÷ ${x} = ${n[i]}`).join(', ')}입니다.`,
    `따라서 가 : 나 : 다의 회전수의 비는 ${R(n)}${R(n)===R(r)?'':` = ${R(r)}`}입니다.`])};});}

// ---- Mission 5: 세 컵의 물 ----
function poolM5(){return [
  {a:[3,4],b:'2.5',n:45},
  {a:[2,5],b:'3.5',n:40},
  {a:[4,6],b:'2.5',n:36}].map(P=>{
  const s1=fracRatio([1,P.a[0]],[1,P.a[1]],ff(1,P.a[0]),ff(1,P.a[1]));
  const s2=fracRatio([1,1],dec(P.b),'1',P.b);
  const j=joinMid(s1.r[0],s1.r[1],s2.r[0],s2.r[1],'㉮','㉯','㉰');const t=j.r,df=t[2]-t[1],u=P.n/df,v=t.map(x=>x*u);
  return {prompt:`<p>컵 ㉮, ㉯, ㉰에 물이 들어 있습니다. ㉮와 ㉯ 컵에 든 물의 양의 비는 ${ff(1,P.a[0])} : ${ff(1,P.a[1])}이고, ㉯와 ㉰ 컵에 든 물의 양의 비는 1 : ${P.b}입니다. ㉮와 ㉰ 컵의 물의 양의 합이 ㉮와 ㉯ 컵의 물의 양의 합보다 ${P.n} mL 더 많을 때, 세 컵에 든 물의 양을 각각 구하세요.</p>`,
   answer:`㉮ ${v[0]} mL, ㉯ ${v[1]} mL, ㉰ ${v[2]} mL`,
   solution:ol([`${s1.txt}이므로 ㉮ : ㉯ = ${R(s1.r)}입니다.`,
    `${s2.txt}이므로 ㉯ : ㉰ = ${R(s2.r)}입니다.`,
    j.txt,
    `두 합에 모두 ㉮가 들어 있으므로 ㉰가 ㉯보다 ${P.n} mL 더 많습니다. ${t[2]} − ${t[1]} = ${df}칸이 ${P.n} mL이므로 1칸은 ${P.n} ÷ ${df} = ${u} (mL)입니다.`,
    `㉮ = ${t[0]} × ${u} = ${v[0]} (mL), ㉯ = ${t[1]} × ${u} = ${v[1]} (mL), ㉰ = ${t[2]} × ${u} = ${v[2]} (mL)입니다.`])};});}

// ---- Mission 6: 과수원 나무 수 ----
function poolM6(){return [
  {T:520,p:50,k:[4,1,2],d:56},
  {T:300,p:75,k:[2,2,3],d:45},
  {T:360,p:40,k:[3,1,2],d:60}].map(P=>{
  const s1=simpTxt(100,P.p);const kn=fr(P.k[0]*P.k[2]+P.k[1],P.k[2]);
  const s2=fracRatio([1,1],kn,'1',mx(...P.k));
  const j=joinMid(s1.r[0],s1.r[1],s2.r[0],s2.r[1],'사과나무','배나무','감나무');const t=j.r,S=t[0]+t[1]+2*t[2],u=(P.T+P.d)/S;
  return {prompt:`<p>정인이네 과수원에는 사과나무, 배나무, 감나무, 포도나무가 모두 ${P.T}그루 있습니다. 배나무 수는 사과나무 수의 ${P.p}%이고, 감나무 수는 배나무 수의 ${mx(...P.k)}배입니다. 포도나무가 감나무보다 ${P.d}그루 더 적을 때, 사과나무는 몇 그루인지 구하세요.</p>`,
   answer:(t[0]*u)+'그루',
   solution:ol([`배나무는 사과나무의 ${P.p}%이므로 사과나무 : 배나무 = ${s1.txt}입니다.`,
    `감나무는 배나무의 ${mx(...P.k)}배이므로 배나무 : 감나무 = 1 : ${mx(...P.k)}이고, ${s2.txt}입니다.`,
    j.txt,
    `사과나무, 배나무, 감나무를 ${t[0]}×□, ${t[1]}×□, ${t[2]}×□라고 하면 포도나무는 ${t[2]}×□ − ${P.d}입니다.`,
    `모두 더하면 ${S}×□ − ${P.d} = ${P.T}이므로 ${S}×□ = ${P.T+P.d}, □ = ${u}입니다.`,
    `사과나무는 ${t[0]} × ${u} = ${t[0]*u}(그루)입니다.`])};});}

const ITEMS={
 '6-2-u4-e4-exploration':{key:'source62U4E4Exploration1',resultContract:'single-value',answerVisualRequired:false,pool:poolE()},
 '6-2-u4-e4-example-1':{key:'source62U4E4Example1',resultContract:'single-value',answerVisualRequired:false,pool:poolX1()},
 '6-2-u4-e4-example-2':{key:'source62U4E4Example2',resultContract:'single-value',answerVisualRequired:false,pool:poolX2()},
 '6-2-u4-e4-example-3':{key:'source62U4E4Example3',resultContract:'single-value',answerVisualRequired:false,pool:poolX3()},
 '6-2-u4-e4-example-4':{key:'source62U4E4Example4',resultContract:'single-value',answerVisualRequired:false,pool:poolX4()},
 '6-2-u4-e4-mission-1':{key:'source62U4E4Mission1',resultContract:'single-value',answerVisualRequired:false,pool:poolM1()},
 '6-2-u4-e4-mission-2':{key:'source62U4E4Mission2',resultContract:'single-value',answerVisualRequired:false,pool:poolM2()},
 '6-2-u4-e4-mission-3':{key:'source62U4E4Mission3',resultContract:'single-value',answerVisualRequired:false,pool:poolM3()},
 '6-2-u4-e4-mission-4':{key:'source62U4E4Mission4',resultContract:'single-value',answerVisualRequired:false,pool:poolM4()},
 '6-2-u4-e4-mission-5':{key:'source62U4E4Mission5',resultContract:'multi-value',answerVisualRequired:false,pool:poolM5()},
 '6-2-u4-e4-mission-6':{key:'source62U4E4Mission6',resultContract:'single-value',answerVisualRequired:false,pool:poolM6()},
};
function build(id,variant){const it=ITEMS[id],i=((variant|0)%it.pool.length+it.pool.length)%it.pool.length,p=it.pool[i];
 return {prompt:wrap(id,i,p.prompt),answer:p.answer,solution:wrap(id,i,p.solution),...(p.answerVisual?{answerVisual:p.answerVisual,answerKeyVisual:true}:{}),
  automaticGrading:false,resultContract:it.resultContract||'single-value',sourceItemId:id,generator:it.key,generationMode:'fixed-verified-pool',
  verifiedPoolIndex:i,variant:i,verifiedVariantCount:it.pool.length,verifiedVariantTarget:3,sourceStructurePreserved:true,sourceExact:false,
  publisherAnswerVerified:false,officialAnswerVerified:false,answerVisualRequired:!!it.answerVisualRequired,...(it.answerAssumption?{answerAssumption:it.answerAssumption}:{})};}
function install(target){const api=target&&target.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;
 const flag='__orig_'+GROUP.replace(/-/g,'_');if(api[flag])return true;
 const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),keys=new Set(Object.values(ITEMS).map(x=>x.key));
 const owns=t=>t&&(ITEMS[t.sourceItemId]||keys.has(t.generatorKey));
 const ok=t=>{const it=t&&ITEMS[t.sourceItemId];return !!it&&t.id===t.sourceItemId&&t.generatorKey===it.key&&t.reviewLocked===false&&t.sourceVerified===true;};
 api.generatorKey=function(t){return owns(t)?(ok(t)?ITEMS[t.sourceItemId].key:''):pk(t);};
 api.generate=function(t,rank,difficulty,seed,variant){return owns(t)?(ok(t)?build(t.sourceItemId,variant===undefined?0:variant):null):pg(t,rank,difficulty,seed,variant);};
 if(Array.isArray(api.names))keys.forEach(k=>{if(!api.names.includes(k))api.names.push(k);});
 Object.defineProperty(api,flag,{value:true});return true;}
const exported=Object.freeze({GROUP,ITEMS,build,install});
root['HSE_ORIG_'+GROUP.replace(/-/g,'_')]=exported;install(root);
})(typeof window!=='undefined'?window:globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 6-2 4단원 개념탐구 5 (비례배분) 원문 구조 유형. 각 문항은 원문과 같은 구조로 수만 바꾼 검증 변형 3개를 가집니다.
(function(root){'use strict';
const GROUP='6-2-u4-e5';
const ff=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`; // 분수
const mx=(w,n,d)=>`<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n,d)}</span>`; // 대분수
const wrap=(id,i,body)=>`<div class="source6-original" data-source-item-id="${id}" data-pool-index="${i}">${body}</div>`;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
const rt=(...a)=>a.join(' : ');
const eq2=(a,b,c,d)=>(a===c&&b===d)?`${a} : ${b}`:`${a} : ${b}＝${c} : ${d}`; // 같은 비면 한 번만 씀
const ol=steps=>'<ol>'+steps.map(s=>`<li>${s}</li>`).join('')+'</ol>';
const svgOpen=(w,h,label)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="width:100%;max-width:360px;height:auto;display:block;margin:8px auto;font-family:inherit">`;

// ---------- 개념탐구 (1) 투자 이익금 + (2) 선분의 비 ----------
function lineFig(pos){ // pos: ㄱ,ㄴ,ㄷ,ㄹ,ㅁ,ㅂ 위치(0~1)
  const names=['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ'],x0=20,x1=330,y=22;
  let s=svgOpen(350,52,'선분 위의 점 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ');
  s+=`<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" style="stroke:#222;stroke-width:1.4px"/>`;
  pos.forEach((p,i)=>{const x=(x0+(x1-x0)*p).toFixed(1);
    s+=`<line x1="${x}" y1="${y-7}" x2="${x}" y2="${y+7}" style="stroke:#222;stroke-width:1.4px"/>`;
    s+=`<text x="${x}" y="${y+24}" text-anchor="middle" style="font-size:14px;fill:#222">${names[i]}</text>`;});
  return s+'</svg>';
}
function exploration(P){
  const {T,Pr,A,r1,r2}=P;
  const B=Pr-A,g=gcd(A,B),ra=A/g,rb=B/g,ans1=T*rb/(ra+rb);
  const s1=r1.reduce((a,b)=>a+b),s2=r2.reduce((a,b)=>a+b),L=lcm(s1,s2),k1=L/s1,k2=L/s2;
  const C=r1[0]*k1,M=(r1[0]+r1[1])*k1,N=r2[0]*k2,R=(r2[0]+r2[1])*k2;
  const nd=C-N,rm=M-R,g2=gcd(nd,rm),ga=nd/g2,na=rm/g2;
  const fig=lineFig([0,N/L,C/L,R/L,M/L,1]);
  const prompt=`<p>(1) 갑과 을이 함께 ${T}만 원을 투자하여 ${Pr}만 원의 이익금을 얻었습니다. 이익금을 두 사람이 투자한 금액의 비로 비례배분하였더니 갑이 받은 이익금이 ${A}만 원이었습니다. 을이 투자한 금액은 얼마입니까?</p>`+
    `<p>(2) 다음 그림에서 선분의 길이는 아래 두 식을 모두 만족합니다. 선분 ㄴㄷ과 선분 ㄹㅁ의 길이의 비를 간단한 자연수의 비 가 : 나로 나타낼 때, 가＋나의 값은 얼마입니까?</p>`+fig+
    `<p>㉠ (선분 ㄱㄷ) : (선분 ㄷㅁ) : (선분 ㅁㅂ) = ${rt(...r1)}</p><p>㉡ (선분 ㄱㄴ) : (선분 ㄴㄹ) : (선분 ㄹㅂ) = ${rt(...r2)}</p>`;
  const answer=`(1) ${ans1}만 원, (2) ${ga+na}`;
  const solution=`<p>(1)</p>`+ol([
    `을이 받은 이익금은 ${Pr}－${A}＝${B}(만 원)입니다.`,
    `이익금의 비가 갑 : 을＝${eq2(A,B,ra,rb)}이므로 투자한 금액의 비도 ${ra} : ${rb}입니다.`,
    `을이 투자한 금액은 ${T}×${ff(rb,ra+rb)}＝${ans1}(만 원)입니다.`])+
    `<p>(2)</p>`+ol([
    `㉠의 비의 합은 ${s1}, ㉡의 비의 합은 ${s2}이므로 선분 ㄱㅂ의 길이를 ${s1}, ${s2}의 최소공배수인 ${L}로 놓습니다.`,
    `㉠에서 선분 ㄱㄷ＝${C}, 선분 ㄷㅁ＝${r1[1]*k1}, 선분 ㅁㅂ＝${r1[2]*k1}입니다.`,
    `㉡에서 선분 ㄱㄴ＝${N}, 선분 ㄴㄹ＝${r2[1]*k2}, 선분 ㄹㅂ＝${r2[2]*k2}입니다.`,
    `선분 ㄴㄷ＝${C}－${N}＝${nd}, 선분 ㄹㅁ＝${r2[2]*k2}－${r1[2]*k1}＝${rm}입니다.`,
    `선분 ㄴㄷ : 선분 ㄹㅁ＝${eq2(nd,rm,ga,na)}이므로 가＋나＝${ga}＋${na}＝${ga+na}입니다.`]);
  return {prompt,answer,solution};
}

// ---------- 예제 1 ----------
function ex1(P){const {N,a,b,m}=P,c=b*m,s=a+b+c,ans=N*c/s;
  return {prompt:`<p>구슬 ${N}개를 민우, 호준, 승주 세 사람이 나누어 가졌습니다. 민우와 호준이가 가진 구슬 수의 비는 ${a} : ${b}이고, 승주가 가진 구슬은 호준이가 가진 구슬의 ${m}배입니다. 승주가 가진 구슬은 몇 개입니까?</p>`,
  answer:`${ans}개`,
  solution:ol([`승주의 구슬은 호준이의 ${m}배이므로 호준 : 승주＝${b} : ${c}입니다.`,
    `민우 : 호준 : 승주＝${a} : ${b} : ${c}이고, 비의 합은 ${s}입니다.`,
    `승주가 가진 구슬은 ${N}×${ff(c,s)}＝${ans}(개)입니다.`])};}

// ---------- 예제 2 ----------
function ex2(P){const {N,M,p,q,r,s}=P,na=N*p/(p+q),nb=N*q/(p+q),u=na*r+nb*s,k=M/u,ans=r*k;
  return {prompt:`<p>은지는 사과와 배를 합하여 ${N}개를 사고 ${M}원을 냈습니다. 산 사과와 배의 개수의 비는 ${p} : ${q}이고, 사과와 배 한 개의 값의 비는 ${r} : ${s}입니다. 사과 한 개의 값은 얼마입니까?</p>`,
  answer:`${ans}원`,
  solution:ol([`사과는 ${N}×${ff(p,p+q)}＝${na}(개), 배는 ${N}×${ff(q,p+q)}＝${nb}(개)입니다.`,
    `사과 한 개의 값을 ${r}×□원, 배 한 개의 값을 ${s}×□원이라 하면 ${na}×${r}×□＋${nb}×${s}×□＝${na*r}×□＋${nb*s}×□＝${u}×□입니다.`,
    `${u}×□＝${M}이므로 □＝${M}÷${u}＝${k}입니다.`,
    `사과 한 개의 값은 ${r}×${k}＝${ans}(원)입니다.`])};}

// ---------- 예제 3 ----------
function ex3(P){const {a,b,p,q,H}=P,h=a+b,u=h/(p+q),w=p*u,l=q*u,A=a*b,B=w*l,t=H*60*A/B,hh=Math.floor(t/60),mm=t%60;
  return {prompt:`<p>둘레가 같은 직사각형 모양의 참외밭 ㉮와 ㉯가 있습니다. 참외밭 ㉮의 가로는 ${a} m, 세로는 ${b} m이고, 참외밭 ㉯의 가로와 세로의 비는 ${p} : ${q}입니다. 마을 청년들이 일정한 빠르기로 참외밭 ㉯ 전체를 일구는 데 ${H}시간이 걸렸다면, 같은 빠르기로 참외밭 ㉮ 전체를 일구는 데는 몇 시간 몇 분이 걸리겠습니까?</p>`,
  answer:`${hh}시간 ${mm}분`,
  solution:ol([`참외밭 ㉮의 둘레는 (${a}＋${b})×2＝${2*h}(m)이므로 참외밭 ㉯의 가로와 세로의 합은 ${h} m입니다.`,
    `참외밭 ㉯의 가로는 ${h}×${ff(p,p+q)}＝${w}(m), 세로는 ${h}×${ff(q,p+q)}＝${l}(m)이므로 넓이는 ${w}×${l}＝${B}(m²)입니다.`,
    `참외밭 ㉮의 넓이는 ${a}×${b}＝${A}(m²)입니다.`,
    `빠르기가 일정하므로 걸리는 시간은 넓이에 비례합니다. ${H}시간＝${H*60}분이므로 ㉮를 일구는 데 걸리는 시간은 ${H*60}×${A}÷${B}＝${t}(분)입니다.`,
    `${t}분＝${hh}시간 ${mm}분입니다.`])};}

// ---------- 예제 4 ----------
function triFig(r1,r2){ // r1=ㄱㄹ/ㄱㄷ, r2=ㄴㅁ/ㄴㄷ
  const G=[270,24],N=[22,150],D=[330,150];
  const R=[G[0]+(D[0]-G[0])*r1,G[1]+(D[1]-G[1])*r1],M=[N[0]+(D[0]-N[0])*r2,150];
  const f=v=>v.toFixed(1),cen=(...p)=>[p.reduce((s,q)=>s+q[0],0)/p.length,p.reduce((s,q)=>s+q[1],0)/p.length];
  const st='style="fill:none;stroke:#222;stroke-width:1.4px"';
  let s=svgOpen(350,176,'삼각형 ㄱㄴㄷ을 세 삼각형 ㉮, ㉯, ㉰로 나눈 그림');
  s+=`<polygon points="${G.map(f)} ${N.map(f)} ${D.map(f)}" ${st}/>`;
  s+=`<line x1="${f(G[0])}" y1="${f(G[1])}" x2="${f(M[0])}" y2="${f(M[1])}" ${st}/>`;
  s+=`<line x1="${f(R[0])}" y1="${f(R[1])}" x2="${f(M[0])}" y2="${f(M[1])}" ${st}/>`;
  const t=(x,y,c,a)=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${a||'middle'}" style="font-size:14px;fill:#222">${c}</text>`;
  s+=t(G[0],G[1]-8,'ㄱ')+t(N[0]-4,N[1]+18,'ㄴ')+t(D[0]+4,D[1]+18,'ㄷ')+t(R[0]+8,R[1]+2,'ㄹ','start')+t(M[0],M[1]+19,'ㅁ');
  const c1=cen(G,N,M),c2=cen(G,M,R),c3=cen(R,M,D);
  s+=t(c1[0],c1[1]+5,'㉮')+t(c2[0],c2[1]+5,'㉯')+t(c3[0],c3[1]+5,'㉰');
  return s+'</svg>';
}
function ex4(P){const {S,a,bTxt,b2,m,n}=P; // ㄱㄹ:ㄹㄷ = a : bTxt (b2 = 2×bTxt), ㄴㅁ:ㅁㄷ = 1/m : 1/n = n : m
  const g=gcd(2*a,b2),A1=2*a/g,A2=b2/g,ga=S*n/(n+m),rest=S-ga,gb=rest*A1/(A1+A2),gc=rest-gb;
  return {prompt:`<p>아래 그림은 삼각형 ㄱㄴㄷ을 ㉮, ㉯, ㉰ 3개의 삼각형으로 나눈 것입니다. 선분 ㄱㄹ과 선분 ㄹㄷ의 길이의 비는 ${a} : ${bTxt}이고, 선분 ㄴㅁ과 선분 ㅁㄷ의 길이의 비는 ${ff(1,m)} : ${ff(1,n)}입니다. 삼각형 ㄱㄴㄷ의 넓이가 ${S} cm²일 때, 삼각형 ㉮, ㉯, ㉰의 넓이를 각각 구하시오.</p>`+triFig(A1/(A1+A2),n/(n+m)),
  answer:`㉮ ${ga} cm², ㉯ ${gb} cm², ㉰ ${gc} cm²`,
  solution:ol([`선분 ㄴㅁ : 선분 ㅁㄷ＝${ff(1,m)} : ${ff(1,n)}＝(${ff(1,m)}×${m*n}) : (${ff(1,n)}×${m*n})＝${n} : ${m}입니다.`,
    `삼각형 ㉮와 삼각형 ㄱㅁㄷ은 높이가 같으므로 넓이의 비는 밑변의 비 ${n} : ${m}입니다. ㉮의 넓이는 ${S}×${ff(n,n+m)}＝${ga}(cm²), 삼각형 ㄱㅁㄷ의 넓이는 ${S}－${ga}＝${rest}(cm²)입니다.`,
    `선분 ㄱㄹ : 선분 ㄹㄷ＝${a} : ${bTxt}＝${A1} : ${A2}이고, 삼각형 ㉯와 ㉰는 높이가 같으므로 넓이의 비도 ${A1} : ${A2}입니다.`,
    `㉯의 넓이는 ${rest}×${ff(A1,A1+A2)}＝${gb}(cm²), ㉰의 넓이는 ${rest}－${gb}＝${gc}(cm²)입니다.`])};}

// ---------- Mission 1 ----------
function m1(P){const {S,fr}=P,L=fr.reduce((x,[n,d])=>lcm(x,d),1),pts=fr.map(([n,d])=>n*L/d),s=pts.reduce((x,y)=>x+y),mn=Math.min(...pts),ans=S*mn/s;
  return {prompt:`<p>세 변의 길이의 합이 ${S} cm인 삼각형이 있습니다. 이 삼각형의 세 변의 길이의 비는 ${fr.map(([n,d])=>ff(n,d)).join(' : ')}입니다. 가장 짧은 변의 길이는 몇 cm입니까?</p>`,
  answer:`${ans} cm`,
  solution:ol([`분모 ${fr.map(([n,d])=>d).join(', ')}의 최소공배수는 ${L}이므로 비의 각 항에 ${L}씩 곱하면 ${rt(...pts)}입니다.`,
    `비의 합은 ${s}이고 가장 짧은 변은 비의 ${mn}에 해당합니다.`,
    `가장 짧은 변의 길이는 ${S}×${ff(mn,s)}＝${ans}(cm)입니다.`])};}

// ---------- Mission 2 ----------
function m2(P){const {p,q,an,ad,bn,bd,avg,avgTxt,totTxt,unitTxt,ans}=P; // 가:나=p:q, 나×(an/ad)=다×(bn/bd)
  // 나 : 다 = bn/bd : an/ad
  const xn=bn*ad,xd=an*bd,g=gcd(xn,xd),nb=xn/g,nc=xd/g,L=lcm(q,nb),A=p*L/q,B=L,C=nc*L/nb,s=A+B+C;
  return {prompt:`<p>세 수 가, 나, 다가 있습니다. 가 : 나＝${p} : ${q}이고, 나×${ff(an,ad)}＝다×${ff(bn,bd)}입니다. 세 수 가, 나, 다의 평균이 ${avgTxt}일 때, 나의 값을 구하시오.</p>`,
  answer:`${ans}`,
  solution:ol([`나×${ff(an,ad)}＝다×${ff(bn,bd)}이므로 나 : 다＝${ff(bn,bd)} : ${ff(an,ad)}＝${nb} : ${nc}입니다.`,
    `가 : 나＝${eq2(p,q,A,B)}, 나 : 다＝${eq2(nb,nc,B,C)}이므로 가 : 나 : 다＝${A} : ${B} : ${C}입니다.`,
    `세 수의 합은 ${avgTxt}×3＝${totTxt}이고, 비의 합은 ${s}입니다.`,
    `나＝${totTxt}÷${s}×${B}＝${unitTxt}×${B}＝${ans}입니다.`])};}

// ---------- Mission 3 ----------
function m3(P){const {a,b,c,d,E,sumTxt,unitTxt,ans}=P; // 가로:세로=a:b, 가로:높이=c:d
  const L=lcm(a,c),W=L,D=b*L/a,H=d*L/c,s=W+D+H;
  return {prompt:`<p>어떤 직육면체에서 밑면의 가로와 세로의 길이의 비는 ${a} : ${b}이고, 직육면체의 가로와 높이의 비는 ${c} : ${d}입니다. 이 직육면체의 모든 모서리의 길이의 합이 ${E} cm일 때, 높이는 몇 cm입니까?</p>`,
  answer:`${ans} cm`,
  solution:ol([`가로 : 세로＝${eq2(a,b,W,D)}, 가로 : 높이＝${eq2(c,d,W,H)}이므로 가로 : 세로 : 높이＝${W} : ${D} : ${H}입니다.`,
    `직육면체에는 가로, 세로, 높이와 길이가 같은 모서리가 각각 4개씩 있으므로 가로, 세로, 높이의 합은 ${E}÷4＝${sumTxt}(cm)입니다.`,
    `비의 합은 ${s}이므로 높이는 ${sumTxt}÷${s}×${H}＝${unitTxt}×${H}＝${ans}(cm)입니다.`])};}

// ---------- Mission 4 ----------
function m4(P){const {N,M,p,q,x,y}=P; // 사탕 x개 값 = 초콜릿 y개 값 → 사탕 : 초콜릿 한 개 값 = y : x
  const nc=N*p/(p+q),nd=N*q/(p+q),u=nc*y+nd*x,k=M/u,ans=y*k;
  return {prompt:`<p>사탕과 초콜릿을 합하여 ${N}개를 사고 ${M}원을 지불했습니다. 산 사탕 수와 초콜릿 수의 비는 ${p} : ${q}이고, 사탕 ${x}개의 가격과 초콜릿 ${y}개의 가격이 같았습니다. 사탕 한 개의 가격은 얼마인지 구하시오.</p>`,
  answer:`${ans}원`,
  solution:ol([`사탕은 ${N}×${ff(p,p+q)}＝${nc}(개), 초콜릿은 ${N}×${ff(q,p+q)}＝${nd}(개)입니다.`,
    `사탕 ${x}개의 가격과 초콜릿 ${y}개의 가격이 같으므로 사탕 한 개와 초콜릿 한 개의 가격의 비는 ${y} : ${x}입니다.`,
    `사탕 한 개의 가격을 ${y}×□원, 초콜릿 한 개의 가격을 ${x}×□원이라 하면 ${nc}×${y}×□＋${nd}×${x}×□＝${u}×□＝${M}이므로 □＝${M}÷${u}＝${k}입니다.`,
    `사탕 한 개의 가격은 ${y}×${k}＝${ans}(원)입니다.`])};}

// ---------- Mission 5 ----------
function m5(P){const {td,rn,rd,S}=P; // 튤립 = 전체의 1/td, 장미 = 나머지의 rn/rd
  // 장미 = (td-1)/td × rn/rd
  const pn=(td-1)*rn,pd=td*rd,g=gcd(pn,pd),qn=pn/g,qd=pd/g;
  const L=lcm(td,qd),tu=L/td,ro=qn*L/qd,s=tu+ro,T=S*tu/s,R=S*ro/s,big=R>T?'장미':'튤립',diff=Math.abs(R-T);
  return {prompt:`<p>꽃밭에 여러 종류의 꽃을 심었습니다. 꽃밭 전체의 ${ff(1,td)}에는 튤립을 심었고, 나머지의 ${ff(rn,rd)}에는 장미를 심었습니다. 튤립을 심은 부분과 장미를 심은 부분의 넓이의 합이 ${S} m²일 때, 튤립과 장미 중 어떤 꽃을 심은 부분이 몇 m² 더 넓습니까?</p>`,
  answer:`${big}, ${diff} m²`,
  solution:ol([`튤립을 심고 남은 부분은 전체의 ${ff(td-1,td)}이므로 장미를 심은 부분은 전체의 ${ff(td-1,td)}×${ff(rn,rd)}＝${ff(qn,qd)}입니다.`,
    `튤립 : 장미＝${ff(1,td)} : ${ff(qn,qd)}＝${tu} : ${ro}입니다.`,
    `튤립을 심은 부분은 ${S}×${ff(tu,s)}＝${T}(m²), 장미를 심은 부분은 ${S}×${ff(ro,s)}＝${R}(m²)입니다.`,
    `${big==='장미'?'장미를':'튤립을'} 심은 부분이 ${Math.max(R,T)}－${Math.min(R,T)}＝${diff}(m²) 더 넓습니다.`])};}

// ---------- Mission 6 ----------
function m6(P){const {a,b,c,d,x,y,z,T}=P; // 원숭이:고릴라=a:b, 고릴라:침팬지=c:d
  const L=lcm(b,c),A=a*L/b,B=L,C=d*L/c,s=A+B+C,add=x+y+z,k=(T-add)/s;
  const f1=A*k+x,f2=B*k+y,f3=C*k+z,g=gcd(gcd(f1,f2),f3);
  return {prompt:`<p>어느 동물원에서 기르는 원숭이와 고릴라 수의 비는 ${a} : ${b}, 고릴라와 침팬지 수의 비는 ${c} : ${d}입니다. 원숭이 ${x}마리, 고릴라 ${y}마리, 침팬지 ${z}마리가 새로 들어와서 이 세 가지 동물은 모두 ${T}마리가 되었습니다. 동물들이 새로 들어온 후의 원숭이, 고릴라, 침팬지의 수를 간단한 자연수의 연비로 나타내시오.</p>`,
  answer:`${f1/g}:${f2/g}:${f3/g}`,
  solution:ol([`원숭이 : 고릴라＝${eq2(a,b,A,B)}, 고릴라 : 침팬지＝${eq2(c,d,B,C)}이므로 원숭이 : 고릴라 : 침팬지＝${A} : ${B} : ${C}입니다.`,
    `처음 수를 원숭이 ${A}×□마리, 고릴라 ${B}×□마리, 침팬지 ${C}×□마리라 하면 처음 수의 합은 ${s}×□마리입니다.`,
    `새로 들어온 동물은 ${x}＋${y}＋${z}＝${add}(마리)이므로 ${s}×□＝${T}－${add}＝${T-add}, □＝${k}입니다.`,
    `처음 수는 원숭이 ${A*k}마리, 고릴라 ${B*k}마리, 침팬지 ${C*k}마리이고, 들어온 후에는 ${f1}마리, ${f2}마리, ${f3}마리입니다.`,
    `${f1}, ${f2}, ${f3}의 최대공약수는 ${g}이므로 간단한 자연수의 비로 나타내면 ${f1} : ${f2} : ${f3}＝${f1/g} : ${f2/g} : ${f3/g}입니다.`])};}

const ITEMS={
 '6-2-u4-e5-exploration':{key:'source62U4E5Exploration1',resultContract:'multi-value',pool:[
   exploration({T:1200,Pr:150,A:90,r1:[3,2,1],r2:[3,4,5]}),
   exploration({T:1500,Pr:180,A:108,r1:[3,2,1],r2:[4,5,3]}),
   exploration({T:1600,Pr:200,A:130,r1:[2,2,1],r2:[4,5,6]})]},
 '6-2-u4-e5-example-1':{key:'source62U4E5Example1',pool:[
   ex1({N:88,a:2,b:3,m:2}),ex1({N:105,a:3,b:4,m:2}),ex1({N:120,a:4,b:5,m:3})]},
 '6-2-u4-e5-example-2':{key:'source62U4E5Example2',pool:[
   ex2({N:128,M:12840,p:7,q:9,r:5,s:8}),ex2({N:96,M:6880,p:5,q:7,r:3,s:4}),ex2({N:117,M:9490,p:4,q:5,r:7,s:9})]},
 '6-2-u4-e5-example-3':{key:'source62U4E5Example3',pool:[
   ex3({a:14,b:18,p:5,q:3,H:2}),ex3({a:12,b:16,p:5,q:2,H:2}),ex3({a:14,b:26,p:7,q:3,H:3})]},
 '6-2-u4-e5-example-4':{key:'source62U4E5Example4',resultContract:'multi-value',pool:[
   ex4({S:195,a:2,bTxt:'2.5',b2:5,m:6,n:7}),ex4({S:180,a:3,bTxt:'4.5',b2:9,m:5,n:4}),ex4({S:176,a:4,bTxt:'1.5',b2:3,m:3,n:5})]},
 '6-2-u4-e5-mission-1':{key:'source62U4E5Mission1',pool:[
   m1({S:165,fr:[[2,5],[1,2],[3,4]]}),m1({S:152,fr:[[1,3],[1,2],[3,4]]}),m1({S:162,fr:[[2,3],[3,4],[5,6]]})]},
 '6-2-u4-e5-mission-2':{key:'source62U4E5Mission2',pool:[
   m2({p:3,q:2,an:1,ad:4,bn:3,bd:5,avgTxt:'262.5',totTxt:'787.5',unitTxt:'22.5',ans:270}),
   m2({p:4,q:3,an:1,ad:3,bn:2,bd:5,avgTxt:'85.5',totTxt:'256.5',unitTxt:'13.5',ans:81}),
   m2({p:5,q:4,an:1,ad:2,bn:5,bd:6,avgTxt:'199.5',totTxt:'598.5',unitTxt:'10.5',ans:210})]},
 '6-2-u4-e5-mission-3':{key:'source62U4E5Mission3',pool:[
   m3({a:5,b:3,c:4,d:3,E:141,sumTxt:'35.25',unitTxt:'0.75',ans:'11.25'}),
   m3({a:3,b:2,c:4,d:3,E:203,sumTxt:'50.75',unitTxt:'1.75',ans:'15.75'}),
   m3({a:5,b:4,c:3,d:2,E:111,sumTxt:'27.75',unitTxt:'0.75',ans:'7.5'})]},
 '6-2-u4-e5-mission-4':{key:'source62U4E5Mission4',pool:[
   m4({N:63,M:13500,p:5,q:2,x:5,y:4}),m4({N:56,M:20400,p:4,q:3,x:3,y:2}),m4({N:81,M:13050,p:7,q:2,x:4,y:3})]},
 '6-2-u4-e5-mission-5':{key:'source62U4E5Mission5',resultContract:'multi-value',pool:[
   m5({td:4,rn:8,rd:9,S:165}),m5({td:3,rn:3,rd:4,S:150}),m5({td:2,rn:2,rd:5,S:140})]},
 '6-2-u4-e5-mission-6':{key:'source62U4E5Mission6',pool:[
   m6({a:10,b:7,c:2,d:3,x:20,y:32,z:30,T:522}),m6({a:3,b:4,c:2,d:5,x:12,y:16,z:15,T:145}),m6({a:5,b:3,c:4,d:5,x:10,y:12,z:30,T:240})]},
};
function build(id,variant){const it=ITEMS[id],i=((variant|0)%it.pool.length+it.pool.length)%it.pool.length,p=it.pool[i];
 return {prompt:wrap(id,i,p.prompt),answer:p.answer,solution:wrap(id,i,p.solution),...(p.answerVisual?{answerVisual:p.answerVisual,answerKeyVisual:true}:{}),
  automaticGrading:false,resultContract:it.resultContract||'single-value',sourceItemId:id,generator:it.key,generationMode:'fixed-verified-pool',
  verifiedPoolIndex:i,variant:i,verifiedVariantCount:it.pool.length,verifiedVariantTarget:3,sourceStructurePreserved:true,sourceExact:false,
  publisherAnswerVerified:false,officialAnswerVerified:false,answerVisualRequired:!!it.answerVisualRequired,...(it.answerAssumption?{answerAssumption:it.answerAssumption}:{})};}
function install(target){const api=target&&target.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;
 const flag='__orig_'+GROUP.replace(/-/g,'_');if(api[flag])return true;
 const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),keys=new Set(Object.values(ITEMS).map(x=>x.key));
 const owns=t=>t&&(ITEMS[t.sourceItemId]||keys.has(t.generatorKey));
 const ok=t=>{const it=t&&ITEMS[t.sourceItemId];return !!it&&t.id===t.sourceItemId&&t.generatorKey===it.key&&t.reviewLocked===false&&t.sourceVerified===true;};
 api.generatorKey=function(t){return owns(t)?(ok(t)?ITEMS[t.sourceItemId].key:''):pk(t);};
 api.generate=function(t,rank,difficulty,seed,variant){return owns(t)?(ok(t)?build(t.sourceItemId,variant===undefined?0:variant):null):pg(t,rank,difficulty,seed,variant);};
 if(Array.isArray(api.names))keys.forEach(k=>{if(!api.names.includes(k))api.names.push(k);});
 Object.defineProperty(api,flag,{value:true});return true;}
const exported=Object.freeze({GROUP,ITEMS,build,install});
root['HSE_ORIG_'+GROUP.replace(/-/g,'_')]=exported;install(root);
})(typeof window!=='undefined'?window:globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 6-2 4단원 개념탐구 6 (비례배분의 활용) 원문 구조 유형. 원문과 같은 구조·같은 물음, 수만 바꾼 검증 변형 3개씩.
(function(root){'use strict';
const GROUP='6-2-u4-e6';
const ff=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`; // 분수
const mx=(w,n,d)=>`<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n,d)}</span>`; // 대분수
const wrap=(id,i,body)=>`<div class="source6-original" data-source-item-id="${id}" data-pool-index="${i}">${body}</div>`;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};
const lcm=(a,b)=>a/gcd(a,b)*b;
const fr=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):ff(n,d);};
// 수 뒤 조사: 마지막으로 읽는 자리의 받침 (0 없음, 1 ㄹ, 2 그 밖의 받침)
const bat=n=>{n=Math.round(Number(n));const d=n%10;if(d)return [0,1,0,2,0,0,2,1,1,0][d];if(n%100)return 2;if(n%1000)return 2;return 2;};
const jo=(n,a,b)=>String(n)+(bat(n)?a:b); // 이/가, 을/를, 과/와, 이었/였
const ro=n=>String(n)+(bat(n)===2?'으로':'로');
const ol=steps=>'<ol>'+steps.map(s=>`<li>${s}</li>`).join('')+'</ol>';
const K=['㉮','㉯','㉰','㉱'];
const dec10=t=>(t%10===0?String(t/10):(Math.floor(t/10)+'.'+(t%10))); // 10배 정수 → 소수 한 자리
const m100=c=>{const w=Math.floor(c/100),r=c%100;return r===0?String(w):(w+'.'+(r%10===0?String(r/10):String(r).padStart(2,'0')));}; // cm → m

// 막대(물 위 부분 분수)로 물 깊이 구하기: 공통 단계
function rodSteps(above,unit){ // above: [[n,d],...]
 const sub=above.map(([n,d])=>{const g=gcd(d-n,d);return [(d-n)/g,d/g];});
 const W=sub.reduce((a,[m])=>lcm(a,m),1);
 const rods=sub.map(([m,d])=>W/m*d);
 return {sub,W,rods,sum:rods.reduce((a,b)=>a+b,0)};
}

// 개념탐구 (1)(2)
function exploration(p){
 const {above,totalCm,P,r1,r2}=p; const R=rodSteps(above); const u=totalCm/R.sum, h=R.W*u;
 const S1=r1[0]+r1[1],S2=r2[0]+r2[1],M=lcm(S1,S2),a1=r1[0]*M/S1,b1=r1[1]*M/S1,a2=r2[0]*M/S2,b2=r2[1]*M/S2,d=a2-a1,uu=P/d,ans2=a1*uu;
 const names=K.slice(0,3);
 const prompt=`<p>(1) 길이가 다른 3개의 막대 ${names.join(', ')}로 수조에 들어 있는 물의 높이를 재었더니 물 위로 나온 막대의 길이는 각각 막대의 ${above.map(([n,d])=>ff(n,d)).join(', ')}${bat(above[above.length-1][0])?'이었':'였'}습니다. 3개의 막대의 길이의 합이 ${m100(totalCm)} m일 때, 물의 높이는 몇 cm인가요?</p>`
  +`<p>(2) ${P}원인 과자를 은정이가 사면 은정이와 지연이의 남은 돈의 비는 ${r1[0]}:${jo(r1[1],'이','가')} 되고 지연이가 사면 은정이와 지연이의 남은 돈의 비는 ${r2[0]}:${jo(r2[1],'이','가')} 됩니다. 은정이가 과자를 산다면 남은 돈은 얼마인가요?</p>`;
 const sol=ol([
  `풀이 기준: (1) 세 막대는 모두 수조 바닥에 닿도록 수직으로 세웠다고 봅니다. (2) 남은 돈은 과자를 산 은정이에게 남은 돈으로 봅니다.`,
  `(1) 물 위로 나온 부분을 빼면 물에 잠긴 부분은 각각 막대 길이의 ${above.map(([n,d],i)=>`1 − ${ff(n,d)} = ${fr(R.sub[i][0],R.sub[i][1])}`).join(', ')}입니다. 잠긴 부분의 길이는 모두 물의 높이와 같습니다.`,
  `(1) 물의 높이를 ${R.W}칸이라 하면 ${names.map((k,i)=>`막대 ${k}는 ${R.W} ÷ ${fr(R.sub[i][0],R.sub[i][1])} = ${R.rods[i]}칸`).join(', ')}입니다.`,
  `(1) ${m100(totalCm)} m = ${totalCm} cm가 ${R.rods.join(' + ')} = ${R.sum}칸이므로 1칸은 ${totalCm} ÷ ${R.sum} = ${u} cm이고, 물의 높이는 ${R.W} × ${u} = ${h} cm입니다.`,
  `(2) 누가 과자를 사도 두 사람에게 남은 돈의 합은 처음 돈의 합보다 ${P}원 적으므로 두 경우의 남은 돈의 합은 같습니다.`,
  `(2) 비의 합 ${jo(S1,'과','와')} ${jo(S2,'을','를')} ${ro(M)} 맞추면 ${r1[0]}:${r1[1]} = ${a1}:${b1}, ${r2[0]}:${r2[1]} = ${a2}:${b2}입니다.`,
  `(2) 은정이의 처음 돈은 ${a1}칸 + ${P}원이고, 또 ${a2}칸이므로 ${d}칸이 ${P}원입니다. 1칸은 ${P} ÷ ${d} = ${uu}원입니다.`,
  `(2) 은정이가 과자를 사면 남는 돈은 ${a1} × ${uu} = ${ans2}원입니다.`]);
 return {prompt,answer:`(1) ${h} cm, (2) ${ans2}원`,solution:sol};
}

// 예제 6-1
function ex1(p){
 const {A,w,n,d,Bret}=p; const B=A*(w*d+n)/d; const g=gcd(A,B),ra=A/g,rb=B/g; const ans=Bret*ra/rb;
 const prompt=`<p>신제품을 개발하려고 ㉮ 회사는 ${A}만 원을 투자하였고, ㉯ 회사는 ㉮ 회사가 투자한 금액의 ${mx(w,n,d)}배를 투자하였습니다. 개발로 얻은 이익금은 두 회사가 투자한 금액의 비로 나누어, 각 회사가 투자한 금액과 함께 돌려받기로 하였습니다. ㉯ 회사가 돌려받을 금액이 ${Bret}만 원일 때, ㉮ 회사가 돌려받을 금액은 얼마인가요?</p>`;
 const sol=ol([
  `㉯ 회사가 투자한 금액은 ${A} × ${mx(w,n,d)} = ${B}(만 원)입니다.`,
  `투자한 금액의 비는 ㉮ : ㉯ = ${A} : ${B} = ${ra} : ${rb}입니다.`,
  `이익금도 ${ra} : ${ro(rb)} 나누므로, 투자금과 이익금을 합한 돌려받는 금액의 비도 ${ra} : ${rb}입니다.`,
  `㉮ 회사가 돌려받을 금액은 ${Bret} × ${fr(ra,rb)} = ${ans}(만 원)입니다.`]);
 return {prompt,answer:`${ans}만 원`,solution:sol};
}

// 예제 6-2
function ex2(p){
 const {r1,r2,T}=p; const boys=T*r2[0]/(r2[0]+r2[1]),girls=T-boys,og=boys*r1[1]/r1[0],ans=og-girls;
 const prompt=`<p>인혜네 학교 6학년의 남학생 수와 여학생 수의 비는 ${r1[0]}:${jo(r1[1],'이었','였')}습니다. 이번 달에 여학생 몇 명이 전학을 가서 남학생 수와 여학생 수의 비가 ${r2[0]}:${jo(r2[1],'이','가')} 되었고, 전체 학생 수는 ${T}명이 되었습니다. 이번 달에 전학 간 여학생은 몇 명인가요?</p>`;
 const sol=ol([
  `전학 간 학생은 여학생뿐이므로 남학생 수는 변하지 않았습니다.`,
  `이번 달 남학생은 ${T} × ${fr(r2[0],r2[0]+r2[1])} = ${boys}명, 여학생은 ${T} − ${boys} = ${girls}명입니다.`,
  `처음 남학생과 여학생의 비가 ${r1[0]}:${r1[1]}이므로 처음 여학생은 ${boys} × ${fr(r1[1],r1[0])} = ${og}명입니다.`,
  `전학 간 여학생은 ${og} − ${girls} = ${ans}명입니다.`]);
 return {prompt,answer:`${ans}명`,solution:sol};
}

// 예제 6-3
function ex3(p){
 const {T,a,b,p1,p2}=p; const L=p1*b,Rr=p2*a,g=gcd(L,Rr),sa=Rr/g,sb=L/g,ans=T*sa/(sa+sb);
 const prompt=`<p>세빈이와 윤건이가 가진 돈을 합하면 ${T}원입니다. 어머니의 생신 선물을 사려고 세빈이와 윤건이는 ${a}:${b}의 비로 돈을 내기로 하였고, 세빈이는 가진 돈의 ${p1}%를, 윤건이는 가진 돈의 ${p2}%를 냈습니다. 세빈이가 처음에 가지고 있던 돈은 얼마인가요?</p>`;
 const sol=ol([
  `세빈이가 낸 돈은 (세빈이의 돈) × ${fr(p1,100)}, 윤건이가 낸 돈은 (윤건이의 돈) × ${fr(p2,100)}입니다.`,
  `(세빈이의 돈) × ${p1} : (윤건이의 돈) × ${p2} = ${a} : ${b}이므로 외항의 곱과 내항의 곱이 같아 (세빈이의 돈) × ${p1*b} = (윤건이의 돈) × ${p2*a}입니다.`,
  `따라서 세빈이의 돈 : 윤건이의 돈 = ${p2*a} : ${p1*b} = ${sa} : ${sb}입니다.`,
  `세빈이가 처음에 가진 돈은 ${T} × ${fr(sa,sa+sb)} = ${ans}원입니다.`]);
 return {prompt,answer:`${ans}원`,solution:sol};
}

// 예제 6-4
function ex4(p){
 const {g,A,B,D}=p; const gg=gcd(g[0],g[1]),g1=g[0]/gg,g2=g[1]/gg,sA=A[0]+A[1],sB=B[0]+B[1];
 const m=lcm(sA/gcd(g1,sA),sB/gcd(g2,sB)); const X=g1*m,Y=g2*m;
 const aw=X*A[0]/sA,ab=X*A[1]/sA,bw=Y*B[0]/sB,bb=Y*B[1]/sB,W=aw+bw,Bk=ab+bb,diff=W-Bk,u=D/diff,ans=X*u;
 const prompt=`<p>㉮ 상자와 ㉯ 상자에 흰 구슬과 검은 구슬이 섞여 있습니다. ㉮ 상자와 ㉯ 상자의 구슬 전체의 비는 ${g[0]}:${g[1]}이고, 흰 구슬과 검은 구슬의 비는 ㉮ 상자가 ${A[0]}:${A[1]}, ㉯ 상자가 ${B[0]}:${B[1]}입니다. 두 상자의 구슬을 모두 합치면 흰 구슬이 검은 구슬보다 ${D}개 많습니다. ㉮ 상자의 구슬은 모두 몇 개인가요?</p>`;
 const sol=ol([
  `${gg>1?`${g[0]}:${g[1]} = ${g1}:${g2}이고, `:''}㉮ 상자는 ${ro(sA)}, ㉯ 상자는 ${ro(sB)} 나누어떨어지게 ㉮ 상자의 구슬을 ${X}칸, ㉯ 상자의 구슬을 ${Y}칸이라 합니다.`,
  `㉮ 상자의 흰 구슬은 ${X} × ${fr(A[0],sA)} = ${aw}칸, 검은 구슬은 ${ab}칸이고, ㉯ 상자의 흰 구슬은 ${Y} × ${fr(B[0],sB)} = ${bw}칸, 검은 구슬은 ${bb}칸입니다.`,
  `합치면 흰 구슬은 ${W}칸, 검은 구슬은 ${Bk}칸이므로 ${diff}칸이 ${D}개입니다. 1칸은 ${D} ÷ ${diff} = ${u}개입니다.`,
  `㉮ 상자의 구슬은 ${X} × ${u} = ${ans}개입니다.`]);
 return {prompt,answer:`${ans}개`,solution:sol};
}

// Mission 1
function mi1(p){
 const {a,b,pr,t}=p; const g=gcd(a,b),ra=a/g,rb=b/g,bp=pr*rb/(ra+rb),ans=b*t/bp;
 const prompt=`<p>갑이 ${a}만 원, 을이 ${b}만 원을 투자하여 이익금 ${pr}만 원을 받았습니다. 이 이익금을 투자한 금액의 비로 갑과 을에게 나누어 주려고 합니다. 갑과 을이 같은 비율로 다시 투자할 때 을이 받는 이익금이 ${t}만 원이 되려면 을은 얼마를 투자해야 하나요? (단, 투자한 금액에 대한 이익금의 비율은 늘 같습니다.)</p>`;
 const sol=ol([
  `투자한 금액의 비는 갑 : 을 = ${a} : ${b} = ${ra} : ${rb}입니다.`,
  `을이 받은 이익금은 ${pr} × ${fr(rb,ra+rb)} = ${bp}(만 원)입니다.`,
  `을은 ${b}만 원을 투자하여 ${bp}만 원을 받았으므로 다시 투자할 금액을 □만 원이라 하면 ${b} : ${bp} = □ : ${t}입니다.`,
  `${bp} × □ = ${b} × ${t} = ${b*t}이므로 □ = ${ans}, 을은 ${ans}만 원을 투자해야 합니다.`]);
 return {prompt,answer:`${ans}만 원`,solution:sol};
}

// Mission 2
function mi2(p){
 const {above,totalCm}=p; const R=rodSteps(above); const u=totalCm/R.sum,h=R.W*u;
 const names=K.slice(0,2);
 const prompt=`<p>길이가 서로 다른 막대 2개를 바닥이 평평한 연못의 같은 곳에 수직으로 세웠더니, 물 위로 나온 막대의 길이가 각각 막대 길이의 ${above.map(([n,d])=>ff(n,d)).join(', ')}${bat(above[above.length-1][0])?'이었':'였'}습니다. 두 막대의 길이의 합이 ${m100(totalCm)} m라면 막대를 세운 곳의 연못의 깊이는 몇 m인가요?</p>`;
 const sol=ol([
  `물에 잠긴 부분은 각각 막대 길이의 ${above.map(([n,d],i)=>`1 − ${ff(n,d)} = ${fr(R.sub[i][0],R.sub[i][1])}`).join(', ')}입니다. 잠긴 부분의 길이는 모두 연못의 깊이와 같습니다.`,
  `연못의 깊이를 ${R.W}칸이라 하면 ${names.map((k,i)=>`막대 ${k}는 ${R.W} ÷ ${fr(R.sub[i][0],R.sub[i][1])} = ${R.rods[i]}칸`).join(', ')}입니다.`,
  `${m100(totalCm)} m = ${totalCm} cm가 ${R.rods.join(' + ')} = ${R.sum}칸이므로 1칸은 ${totalCm} ÷ ${R.sum} = ${u} cm입니다.`,
  `연못의 깊이는 ${R.W} × ${u} = ${h} cm = ${m100(h)} m입니다.`]);
 return {prompt,answer:`${m100(h)} m`,solution:sol};
}

// Mission 3
function mi3(p){
 const {r1,r2,gain}=p; const S1=r1.reduce((a,b)=>a+b),S2=r2.reduce((a,b)=>a+b),M=lcm(S1,S2);
 const s1=r1.map(x=>x*M/S1),s2=r2.map(x=>x*M/S2),d=s2[0]-s1[0],u=gain/d,ans=M*u;
 const prompt=`<p>현수, 병민, 성훈이가 ${r1.join(':')}의 연비로 구슬을 가지고 있었습니다. 세 사람이 구슬치기를 한 후 구슬의 수를 연비로 나타내었더니 ${r2.slice(0,-1).join(':')}:${jo(r2[r2.length-1],'이','가')} 되었습니다. 현수가 딴 구슬이 ${gain}개라면, 세 사람이 가지고 있는 구슬은 모두 몇 개인가요?</p>`;
 const sol=ol([
  `풀이 기준: 구슬치기는 세 사람끼리만 하여 세 사람의 구슬 수의 합은 변하지 않았다고 봅니다.`,
  `세 사람의 구슬 수의 합은 변하지 않으므로 연비의 합 ${jo(S1,'과','와')} ${jo(S2,'을','를')} ${ro(M)} 맞춥니다.`,
  `${r1.join(':')} = ${s1.join(':')}, ${r2.join(':')} = ${s2.join(':')}입니다.`,
  `현수의 구슬은 ${s1[0]}칸에서 ${s2[0]}칸으로 ${d}칸 늘었고, 이것이 ${gain}개이므로 1칸은 ${gain} ÷ ${d} = ${u}개입니다.`,
  `세 사람의 구슬은 모두 ${M} × ${u} = ${ans}개입니다.`]);
 return {prompt,answer:`${ans}개`,solution:sol};
}

// Mission 4
function mi4(p){
 const {r1,r2}=p; const S1=r1[0]+r1[1],S2=r2[0]+r2[1],M=lcm(S1,S2);
 const a1=r1[0]*M/S1,b1=r1[1]*M/S1,a2=r2[0]*M/S2,b2=r2[1]*M/S2,pc=a2-a1,g=gcd(a2,b1),A=a2/g,B=b1/g;
 const prompt=`<p>어떤 물건을 갑이 사면 갑과 을에게 남은 돈의 비가 ${r1[0]}:${jo(r1[1],'이','가')} 되고, 을이 사면 갑과 을에게 남은 돈의 비가 ${r2[0]}:${jo(r2[1],'이','가')} 됩니다. 갑과 을이 처음 가지고 있는 돈의 비를 가장 간단한 자연수의 비로 나타내세요.</p>`;
 const sol=ol([
  `누가 물건을 사도 두 사람에게 남은 돈의 합은 같으므로 비의 합 ${jo(S1,'과','와')} ${jo(S2,'을','를')} ${ro(M)} 맞춥니다.`,
  `갑이 사면 ${r1[0]}:${r1[1]}${M!==S1?` = ${a1}:${b1}`:''}, 을이 사면 ${r2[0]}:${r2[1]}${M!==S2?` = ${a2}:${b2}`:''}입니다.`,
  `갑의 처음 돈은 ${a1}칸 + (물건값)이고 또 ${a2}칸이므로 물건값은 ${pc}칸입니다.`,
  `을의 처음 돈은 ${b1}칸이고, ${b2}칸 + ${pc}칸 = ${b2+pc}칸으로도 맞습니다.`,
  `갑 : 을 = ${a2} : ${b1}${g>1?` = ${A} : ${B}`:''}입니다.`]);
 return {prompt,answer:`${A}:${B}`,solution:sol};
}

// Mission 5
function mi5(p){
 const {fa,fb,w,fc,cd,T}=p; // fa,fb,fc: [n,d], w: [가물,나물], cd: 다:라 의 다 (10배 정수)
 const ca=w[0]*fa[1]/fa[0],cb=w[1]*fb[1]/fb[0],ws=w[0]+w[1],cc=ws*fc[1]/fc[0],cdd=cc*10/cd,sum=ca+cb+cc+cdd,u=T/sum,ans=cdd*u;
 const prompt=`<p>㉮ 컵에는 전체의 ${ff(fa[0],fa[1])}만큼, ㉯ 컵에는 전체의 ${ff(fb[0],fb[1])}만큼 물이 들어 있고, 그 물의 양의 비는 ${w[0]}:${w[1]}입니다. ㉮ 컵과 ㉯ 컵의 물을 합하여 ㉰ 컵에 담으면 ㉰ 컵의 ${ff(fc[0],fc[1])}만큼 채워집니다. ㉰ 컵과 ㉱ 컵의 들이의 비는 ${dec10(cd)}:1이고, ㉮, ㉯, ㉰, ㉱ 컵의 들이를 모두 더하면 ${T} mL일 때, ㉱ 컵의 들이는 몇 mL인가요?</p>`;
 const sol=ol([
  `㉮ 컵의 물을 ${w[0]}칸, ㉯ 컵의 물을 ${w[1]}칸이라 하면 ㉮ 컵의 들이는 ${w[0]} ÷ ${ff(fa[0],fa[1])} = ${ca}칸, ㉯ 컵의 들이는 ${w[1]} ÷ ${ff(fb[0],fb[1])} = ${cb}칸입니다.`,
  `두 컵의 물 ${ws}칸이 ㉰ 컵의 ${ff(fc[0],fc[1])}이므로 ㉰ 컵의 들이는 ${ws} ÷ ${ff(fc[0],fc[1])} = ${cc}칸입니다.`,
  `㉰ : ㉱ = ${dec10(cd)} : 1이므로 ㉱ 컵의 들이는 ${cc} ÷ ${dec10(cd)} = ${cdd}칸입니다.`,
  `네 컵의 들이의 합은 ${ca} + ${cb} + ${cc} + ${cdd} = ${sum}칸이고 이것이 ${T} mL이므로 1칸은 ${T} ÷ ${sum} = ${u} mL입니다.`,
  `㉱ 컵의 들이는 ${cdd} × ${u} = ${ans} mL입니다.`]);
 return {prompt,answer:`${ans} mL`,solution:sol};
}

// Mission 6
function mi6(p){
 const {r1,r2,T}=p; const S2=r2.reduce((a,b)=>a+b),u2=T/S2,n2=r2.map(x=>x*u2),u1=n2[0]/r1[0],n1=r1.map(x=>x*u1),ans=n2[1]-n1[1];
 const prompt=`<p>통 속에 들어 있는 빨간 구슬, 파란 구슬, 노란 구슬의 연비는 ${r1.join(':')}입니다. 여기에 파란 구슬과 노란 구슬을 더 넣었더니 세 가지 구슬의 연비가 ${r2.slice(0,-1).join(':')}:${ro(r2[r2.length-1])} 바뀌었고, 구슬은 모두 ${T}개가 되었습니다. 파란 구슬을 몇 개 더 넣었나요?</p>`;
 const sol=ol([
  `바뀐 뒤 연비의 합은 ${r2.join(' + ')} = ${S2}이므로 1칸은 ${T} ÷ ${S2} = ${u2}개이고, 빨간 구슬 ${n2[0]}개, 파란 구슬 ${n2[1]}개, 노란 구슬 ${n2[2]}개입니다.`,
  `빨간 구슬은 더 넣지 않았으므로 처음에도 ${n2[0]}개입니다. 처음 연비 ${r1.join(':')}에서 빨간 구슬 ${r1[0]}칸이 ${n2[0]}개${r1[0]>1?`이므로 1칸은 ${n2[0]} ÷ ${r1[0]} = ${u1}개`:''}입니다.`,
  `처음 파란 구슬은 ${r1[1]} × ${u1} = ${n1[1]}개입니다.`,
  `더 넣은 파란 구슬은 ${n2[1]} − ${n1[1]} = ${ans}개입니다.`]);
 return {prompt,answer:`${ans}개`,solution:sol};
}

const mk=(f,ps)=>ps.map(f);
const ITEMS={
 '6-2-u4-e6-exploration':{key:'source62U4E6Exploration1',resultContract:'multi-value',answerVisualRequired:false,
  answerAssumption:'세 막대는 모두 수조 바닥에 닿도록 수직으로 세웠다.',
  pool:mk(exploration,[
   {above:[[1,4],[1,10],[2,5]],totalCm:222,P:680,r1:[2,3],r2:[9,5]},
   {above:[[1,3],[1,6],[2,5]],totalCm:262,P:900,r1:[3,5],r2:[7,5]},
   {above:[[1,5],[1,4],[1,2]],totalCm:165,P:750,r1:[1,2],r2:[4,3]}])},
 '6-2-u4-e6-example-1':{key:'source62U4E6Example1',resultContract:'single-value',answerVisualRequired:false,
  pool:mk(ex1,[{A:3500,w:1,n:1,d:5,Bret:4800},{A:2400,w:1,n:1,d:4,Bret:3500},{A:3600,w:1,n:1,d:3,Bret:5600}])},
 '6-2-u4-e6-example-2':{key:'source62U4E6Example2',resultContract:'single-value',answerVisualRequired:false,
  pool:mk(ex2,[{r1:[10,7],r2:[5,3],T:192},{r1:[9,8],r2:[3,2],T:180},{r1:[8,7],r2:[4,3],T:210}])},
 '6-2-u4-e6-example-3':{key:'source62U4E6Example3',resultContract:'single-value',answerVisualRequired:false,
  pool:mk(ex3,[{T:22800,a:5,b:3,p1:15,p2:10},{T:25000,a:3,b:4,p1:10,p2:20},{T:28000,a:3,b:2,p1:25,p2:10}])},
 '6-2-u4-e6-example-4':{key:'source62U4E6Example4',resultContract:'single-value',answerVisualRequired:false,
  pool:mk(ex4,[{g:[15,9],A:[8,7],B:[3,2],D:700},{g:[4,5],A:[5,3],B:[3,2],D:400},{g:[7,5],A:[4,3],B:[3,2],D:600}])},
 '6-2-u4-e6-mission-1':{key:'source62U4E6Mission1',resultContract:'single-value',answerVisualRequired:false,
  pool:mk(mi1,[{a:180,b:120,pr:80,t:160},{a:200,b:150,pr:70,t:90},{a:250,b:150,pr:120,t:210}])},
 '6-2-u4-e6-mission-2':{key:'source62U4E6Mission2',resultContract:'single-value',answerVisualRequired:false,
  pool:mk(mi2,[{above:[[1,3],[1,4]],totalCm:340},{above:[[1,2],[1,3]],totalCm:280},{above:[[1,4],[2,5]],totalCm:450}])},
 '6-2-u4-e6-mission-3':{key:'source62U4E6Mission3',resultContract:'single-value',answerVisualRequired:false,
  answerAssumption:'구슬치기는 세 사람끼리만 하여 세 사람의 구슬 수의 합은 변하지 않았다.',
  pool:mk(mi3,[{r1:[4,7,5],r2:[6,7,8],gain:12},{r1:[3,5,4],r2:[5,4,6],gain:15},{r1:[2,5,3],r2:[3,4,5],gain:12}])},
 '6-2-u4-e6-mission-4':{key:'source62U4E6Mission4',resultContract:'single-value',answerVisualRequired:false,
  pool:mk(mi4,[{r1:[3,5],r2:[4,3]},{r1:[1,2],r2:[5,4]},{r1:[2,5],r2:[3,2]}])},
 '6-2-u4-e6-mission-5':{key:'source62U4E6Mission5',resultContract:'single-value',answerVisualRequired:false,
  pool:mk(mi5,[{fa:[1,2],fb:[1,5],w:[3,4],fc:[1,2],cd:28,T:360},{fa:[1,3],fb:[1,4],w:[2,3],fc:[1,2],cd:25,T:480},{fa:[1,4],fb:[2,5],w:[1,2],fc:[1,3],cd:15,T:600}])},
 '6-2-u4-e6-mission-6':{key:'source62U4E6Mission6',resultContract:'single-value',answerVisualRequired:false,
  pool:mk(mi6,[{r1:[3,4,6],r2:[6,9,14],T:145},{r1:[2,3,4],r2:[4,7,9],T:200},{r1:[1,2,3],r2:[3,7,10],T:160}])},
};
function build(id,variant){const it=ITEMS[id],i=((variant|0)%it.pool.length+it.pool.length)%it.pool.length,p=it.pool[i];
 return {prompt:wrap(id,i,p.prompt),answer:p.answer,solution:wrap(id,i,p.solution),...(p.answerVisual?{answerVisual:p.answerVisual,answerKeyVisual:true}:{}),
  automaticGrading:false,resultContract:it.resultContract||'single-value',sourceItemId:id,generator:it.key,generationMode:'fixed-verified-pool',
  verifiedPoolIndex:i,variant:i,verifiedVariantCount:it.pool.length,verifiedVariantTarget:3,sourceStructurePreserved:true,sourceExact:false,
  publisherAnswerVerified:false,officialAnswerVerified:false,answerVisualRequired:!!it.answerVisualRequired,...(it.answerAssumption?{answerAssumption:it.answerAssumption}:{})};}
function install(target){const api=target&&target.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;
 const flag='__orig_'+GROUP.replace(/-/g,'_');if(api[flag])return true;
 const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),keys=new Set(Object.values(ITEMS).map(x=>x.key));
 const owns=t=>t&&(ITEMS[t.sourceItemId]||keys.has(t.generatorKey));
 const ok=t=>{const it=t&&ITEMS[t.sourceItemId];return !!it&&t.id===t.sourceItemId&&t.generatorKey===it.key&&t.reviewLocked===false&&t.sourceVerified===true;};
 api.generatorKey=function(t){return owns(t)?(ok(t)?ITEMS[t.sourceItemId].key:''):pk(t);};
 api.generate=function(t,rank,difficulty,seed,variant){return owns(t)?(ok(t)?build(t.sourceItemId,variant===undefined?0:variant):null):pg(t,rank,difficulty,seed,variant);};
 if(Array.isArray(api.names))keys.forEach(k=>{if(!api.names.includes(k))api.names.push(k);});
 Object.defineProperty(api,flag,{value:true});return true;}
const exported=Object.freeze({GROUP,ITEMS,build,install});
root['HSE_ORIG_'+GROUP.replace(/-/g,'_')]=exported;install(root);
})(typeof window!=='undefined'?window:globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 6-2 5단원 개념탐구 1 (원주와 호의 길이) 원문 구조 유형. 각 문항은 같은 구조·다른 수의 검증된 3문항 풀입니다.
(function(root){'use strict';
const GROUP='6-2-u5-e1';
const ff=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`; // 분수
const mx=(w,n,d)=>`<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n,d)}</span>`; // 대분수
const wrap=(id,i,body)=>`<div class="source6-original" data-source-item-id="${id}" data-pool-index="${i}">${body}</div>`;

// ---------- 그림 도우미 ----------
const S='stroke:#222;stroke-width:1.4px';
const DIM='fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3';
const f=v=>{const s=(Math.round(v*10)/10).toFixed(1);return s.endsWith('.0')?s.slice(0,-2):s;};
const svg=(w,h,label,body)=>`<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:360px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const T=(x,y,t,a,sz)=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${a||'middle'}" font-size="${sz||13}" fill="#222" style="font-family:inherit">${t}</text>`;
const line=(x1,y1,x2,y2,st)=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" style="${st||S}"/>`;
const dot=(x,y)=>`<circle cx="${f(x)}" cy="${f(y)}" r="2.6" style="fill:#222"/>`;
const circ=(x,y,r,st)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" style="${st}"/>`;
const hdim=(x1,x2,y)=>line(x1,y,x2,y,DIM)+line(x1,y-4,x1,y+4,'stroke:#55524d;stroke-width:1px')+line(x2,y-4,x2,y+4,'stroke:#55524d;stroke-width:1px');
const stad=(x1,x2,cy,R,st)=>`<path d="M${f(x1)} ${f(cy-R)}L${f(x2)} ${f(cy-R)}A${f(R)} ${f(R)} 0 0 1 ${f(x2)} ${f(cy+R)}L${f(x1)} ${f(cy+R)}A${f(R)} ${f(R)} 0 0 1 ${f(x1)} ${f(cy-R)}Z" style="${st}"/>`;
// 화면에서 시계 방향으로 놓인 중심점들을 반지름 r만큼 바깥으로 감싼 끈 모양
function hull(pts,r){const n=pts.length,N=[];
 for(let i=0;i<n;i++){const [x1,y1]=pts[i],[x2,y2]=pts[(i+1)%n],L=Math.hypot(x2-x1,y2-y1);N.push([(y2-y1)/L,-(x2-x1)/L]);}
 let d='';for(let i=0;i<n;i++){const P=pts[i],Q=pts[(i+1)%n],m=N[i],m2=N[(i+1)%n];
  d+=(i?'L':'M')+f(P[0]+r*m[0])+' '+f(P[1]+r*m[1])+'L'+f(Q[0]+r*m[0])+' '+f(Q[1]+r*m[1])+'A'+f(r)+' '+f(r)+' 0 0 1 '+f(Q[0]+r*m2[0])+' '+f(Q[1]+r*m2[1]);}
 return d+'Z';}

function sectorSvg(th){const R=130,cx=180,cy=20,rad=d=>d*Math.PI/180,a1=rad(90-th/2),a2=rad(90+th/2);
 const p=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];const [x1,y1]=p(R,a1),[x2,y2]=p(R,a2),[u1,v1]=p(18,a1),[u2,v2]=p(18,a2);
 return svg(360,cy+R+12,`중심각이 ${th}도인 부채꼴`,
  `<path d="M${cx} ${cy}L${f(x1)} ${f(y1)}A${R} ${R} 0 0 1 ${f(x2)} ${f(y2)}Z" style="fill:#fff;${S}"/>`+
  `<path d="M${f(u1)} ${f(v1)}A18 18 0 0 1 ${f(u2)} ${f(v2)}" style="fill:none;stroke:#222;stroke-width:1px"/>`+T(cx,cy+40,th+'°','middle',14));}

function holesSvg(fr){const R=130,cx=180,cy=142;let x=cx-R,b=circ(cx,cy,R,'fill:#d9d9d9;'+S);
 fr.forEach(q=>{const r=R*q;b+=circ(x+r,cy,r,'fill:#fff;'+S);x+=2*r;});
 b+=line(cx-R,cy,cx+R,cy,'stroke:#222;stroke-width:1px;stroke-dasharray:5 3');
 return svg(360,284,'큰 원의 지름 위에 중심이 있는 원 구멍 다섯 개가 뚫린 그림',b);}

function sevenSvg(){const r=36,cx=180,cy=118,c=[[cx,cy]],o=[];
 for(let k=0;k<6;k++){const a=k*Math.PI/3;o.push([cx+2*r*Math.cos(a),cy+2*r*Math.sin(a)]);}
 let b=`<path d="${hull(o,r)}" style="fill:none;${S}"/>`;
 c.concat(o).forEach(([x,y])=>{b+=circ(x,y,r,'fill:#e3e3e3;stroke:#222;stroke-width:1.2px');});
 return svg(360,236,'크기가 같은 원 일곱 개를 끈으로 둘러 묶은 그림',b);}

function cansSvg(d){const r=40,y0=172,h=r*Math.sqrt(3),T1=[140,y0-h],T2=[220,y0-h],B3=[260,y0],B2=[180,y0],B1=[100,y0];
 let b=`<path d="${hull([T1,T2,B3,B1],r)}" style="fill:none;${S}"/>`;
 [T1,T2,B1,B2,B3].forEach(([x,y])=>{b+=circ(x,y,r,'fill:#d9d9d9;stroke:#222;stroke-width:1.2px');});
 const [x,y]=T1;b+=line(x-r,y,x+r,y,'stroke:#222;stroke-width:1.2px')+dot(x,y)+`<path d="M${f(x-r+2)} ${f(y+2)}Q${f(x)} ${f(y+24)} ${f(x+r-2)} ${f(y+2)}" style="${DIM}"/>`+T(x,y+29,d+' cm');
 return svg(360,226,`지름이 ${d} cm인 원 모양 캔 다섯 개를 끈으로 묶은 그림`,b);}

function nestedSvg(){const R=120,cx=180,cy=130;let b=circ(cx,cy,R,'fill:none;'+S);
 b+=circ(cx,cy-R/2,R/2,'fill:none;'+S)+circ(cx,cy+R/2,R/2,'fill:none;'+S)+circ(cx,cy+R/4,R/4,'fill:none;'+S)+circ(cx,cy+3*R/4,R/4,'fill:none;'+S);
 b+=line(cx,cy-R,cx,cy+R,'stroke:#222;stroke-width:1px');[cy-R/2,cy,cy+R/4,cy+R/2,cy+3*R/4].forEach(y=>{b+=dot(cx,y);});
 return svg(360,262,'큰 원 안에 중간 원 두 개와 작은 원 두 개가 세로로 맞닿아 있는 그림',b);}

function treesSvg(n1,s1,n2){const R=75,cy=112;
 const tree=(cx,n)=>{let b=circ(cx,cy,R,'fill:#d6d6d6;'+S)+circ(cx,cy,R*(n-1)/n,'fill:#fff;stroke:#222;stroke-width:1.1px');
  for(let k=1;k<=n-2;k++)b+=circ(cx,cy,R*k/n,'fill:none;stroke:#222;stroke-width:1.1px');return b+dot(cx,cy);};
 const cx=90,rr=R/n1;let b=tree(cx,n1)+tree(270,n2);
 b+=line(cx,cy,cx+rr,cy,'stroke:#222;stroke-width:1.2px');
 const my=cy-rr/2-7;b+=`<path d="M${f(cx)} ${f(cy-2)}Q${f(cx+rr/2)} ${f(cy-rr-12)} ${f(cx+rr)} ${f(cy-2)}" style="${DIM}"/>`;
 b+=`<path d="M${f(cx+rr/2)} ${f(my)}Q${f(cx+rr/2+8)} ${f(cy-R*0.8)} ${f(cx+R*0.72)} ${f(cy-R-12)}" style="fill:none;stroke:#222;stroke-width:0.9px"/>`+T(cx+R*0.72+3,cy-R-8,s1+' cm','start');
 b+=T(cx,cy+R+22,n1+'년 된 나무')+T(270,cy+R+22,n2+'년 된 나무');
 return svg(360,218,`굵기가 같은 ${n1}년 된 나무와 ${n2}년 된 나무의 나이테 그림`,b);}

// 스피드 스케이팅: 직선 L, 인코스 안쪽 선의 반원 지름 D, 코스 폭 w, 경주 거리 200, 원주율 3.1
function skateSvg(L,D,w){const s=340/(L+D+4*w),R0=D/2*s,R1=(D/2+w)*s,R2=(D/2+2*w)*s,cx1=10+R2,cx2=cx1+L*s,cy=28+R2,pi=3.1;
 const aIn=200-pi*D/2-L/2,aOut=200-pi*(D/2+w)-L/2,xIn=cx2-aIn*s,xOut=cx2-aOut*s,xm=(cx1+cx2)/2,bot=cy+R2;
 let b=stad(cx1,cx2,cy,R2,'fill:#fff;'+S)+stad(cx1,cx2,cy,R1,'fill:none;'+S)+stad(cx1,cx2,cy,R0,'fill:#fff;'+S);
 b+=line(cx1,cy-R0,cx1,cy+R0,DIM)+line(cx2,cy-R0,cx2,cy+R0,DIM)+dot(cx1,cy)+dot(cx2,cy);
 b+=hdim(cx1,cx2,cy-R0+11)+T(xm,cy-R0+27,L+' m')+T(cx2-7,cy+5,D+' m','end');
 b+=line(xm,cy-R2-5,xm,cy-R0,'stroke:#222;stroke-width:2px')+T(xm,cy-R2-9,'도착');
 b+=line(xIn,cy+R0,xIn,cy+R1,'stroke:#222;stroke-width:2.2px')+line(xOut,cy+R1,xOut,cy+R2,'stroke:#222;stroke-width:2.2px');
 const yO=cy+R0-27,yI=cy+R0-9;
 b+=T(cx1+4,yO,'아웃코스 출발선','start')+line(cx1+100,yO-4,xOut,cy+(R1+R2)/2,'stroke:#222;stroke-width:0.9px');
 b+=T(cx1+4,yI,'인코스 출발선','start')+line(cx1+88,yI-4,xIn,cy+(R0+R1)/2,'stroke:#222;stroke-width:0.9px');
 b+=T(xOut+4,bot+17,'출발 →','start');
 return svg(360,f(bot+24),`직선 ${L} m, 반원 지름 ${D} m인 스피드 스케이팅 트랙 그림`,b);}

// 육상 트랙: 직선 L, 1번 레인 안쪽 선의 반원 지름 D, 레인 폭 w, 3개 레인, 도착선은 위쪽 직선에서 오른쪽 끝으로부터 fb m
function trackSvg(L,D,w,fb){const wp=8,s=(340-6*wp)/(L+D),R0=D/2*s,Rk=k=>R0+k*wp,cx1=10+Rk(3),cx2=cx1+L*s,cy=34+Rk(3),pi=3.1,bot=cy+Rk(3);
 const a1=200-pi*D/2-fb,xs=k=>cx2-(a1-(k-1)*pi*w)*s,xf=cx2-fb*s;
 let b=stad(cx1,cx2,cy,Rk(3),'fill:#fff;'+S)+stad(cx1,cx2,cy,Rk(2),'fill:none;stroke:#222;stroke-width:1px')+stad(cx1,cx2,cy,Rk(1),'fill:none;stroke:#222;stroke-width:1px')+stad(cx1,cx2,cy,R0,'fill:#d9d9d9;'+S);
 b+=line(cx1,cy-Rk(3)-18,cx1,cy-Rk(3)-2,'stroke:#55524d;stroke-width:0.8px')+line(cx2,cy-Rk(3)-18,cx2,cy-Rk(3)-2,'stroke:#55524d;stroke-width:0.8px');
 b+=hdim(cx1,cx2,cy-Rk(3)-12)+`<rect x="${f((cx1+cx2)/2-20)}" y="${f(cy-Rk(3)-26)}" width="40" height="15" style="fill:#fff"/>`+T((cx1+cx2)/2,cy-Rk(3)-14,L+' m');
 b+=line(cx1,cy-R0,cx1,cy+R0,DIM)+line(cx2,cy-R0,cx2,cy+R0,DIM)+dot(cx1,cy)+dot(cx2,cy)+T(cx2-7,cy+5,D+' m','end');
 b+=line(xf,cy-Rk(3),xf,cy-R0,'stroke:#222;stroke-width:2px')+T(xf,cy-R0+17,'도착');
 for(let k=1;k<=3;k++)b+=line(xs(k),cy+Rk(k-1),xs(k),cy+Rk(k),'stroke:#222;stroke-width:2.2px');
 b+=T(xs(3)+6,bot+17,'출발 →','start');
 for(let k=1;k<=3;k++){const y=bot+16*k;b+=T(14,y,k+'번 레인','start')+line(68,y-4,cx1+8+6*k,cy+Rk(k-1)+wp/2,'stroke:#222;stroke-width:0.8px');}
 return svg(360,f(bot+56),`직선 ${L} m, 반원 지름 ${D} m인 세 레인 육상 트랙 그림`,b);}

// 개념탐구 모범 답 그림: 원 + 원 안에 꼭 맞는 정육각형 + 원 밖에 꼭 맞는 정사각형
function piBoundSvg(dLabel){const R=110,cx=180,cy=132;let b=`<rect x="${cx-R}" y="${cy-R}" width="${2*R}" height="${2*R}" style="fill:none;${S}"/>`+circ(cx,cy,R,'fill:none;'+S);
 const hv=[];for(let k=0;k<6;k++){const a=k*Math.PI/3;hv.push([cx+R*Math.cos(a),cy+R*Math.sin(a)]);}
 b+=`<path d="M${hv.map(([x,y])=>f(x)+' '+f(y)).join('L')}Z" style="fill:none;${S}"/>`;
 hv.forEach(([x,y])=>{b+=line(cx,cy,x,y,'stroke:#222;stroke-width:0.8px');});b+=dot(cx,cy);
 b+=line(cx-R,cy+R+4,cx-R,cy+R+24,'stroke:#55524d;stroke-width:0.8px')+line(cx+R,cy+R+4,cx+R,cy+R+24,'stroke:#55524d;stroke-width:0.8px')+hdim(cx-R,cx+R,cy+R+16)+T(cx,cy+R+34,dLabel);
 return svg(360,f(cy+R+42),'원 안에 꼭 맞는 정육각형과 원 밖에 꼭 맞는 정사각형을 그린 그림',b);}

const ol=a=>'<ol>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ol>';
const P=a=>a.map(x=>x.startsWith('<')?x:'<p>'+x+'</p>').join('');

// ---------- 문항 ----------
function sectorItem(key,v){return {key,resultContract:'single-value',answerVisualRequired:false,pool:v.map(([th,arc,num,den,circ,dia,r])=>({
 prompt:P([`다음 부채꼴에서 호의 길이는 ${arc} cm입니다. 이 부채꼴의 반지름은 몇 cm인지 구하세요. (원주율: 3.14)`,sectorSvg(th)]),
 answer:r+' cm',
 solution:ol([`중심각이 ${th}°이므로 호의 길이는 원주의 ${ff(th,360)} = ${ff(num,den)}입니다.`,
  `원주는 ${arc} ÷ ${ff(num,den)} = ${arc} × ${ff(den,num)} = ${circ} (cm)입니다.`,
  `지름은 ${circ} ÷ 3.14 = ${dia} (cm)이므로 반지름은 ${dia} ÷ 2 = ${r} (cm)입니다.`])}))};}

const ITEMS={
 '6-2-u5-e1-exploration':{key:'source62U5E1Exploration1',resultContract:'explanation',answerVisualRequired:true,pool:[[null],[10],[8]].map(([d])=>{
   const dl=d?`지름 ${d} cm`:'지름',hx=d?`${d} × 3 = ${d*3} (cm)`:'지름 × 3',sq=d?`${d} × 4 = ${d*4} (cm)`:'지름 × 4',lo=d?`${d*3} cm`:'지름×3',hi=d?`${d*4} cm`:'지름×4';
   return {
   prompt:P([`원주율의 크기가 3보다 큰 까닭을 그림을 그려 설명해 보세요. 또, 4보다 작은 까닭도 설명해 보세요.`+(d?` (지름이 ${d} cm인 원을 그려 설명해 보세요.)`:'')]),
   answer:`정육각형의 둘레(${lo}) < 원주 < 정사각형의 둘레(${hi})이므로 3 < 원주율 < 4`,
   answerVisual:piBoundSvg(dl),
   solution:ol([`${d?`지름이 ${d} cm인 원`:'원'}을 그리고, 원 안에 꼭짓점이 모두 원 위에 있는 정육각형을, 원 밖에 원에 꼭 맞는 정사각형을 그립니다.`,
    `정육각형은 원의 중심과 이으면 한 변이 반지름인 정삼각형 6개로 나뉘므로, 둘레는 반지름의 6배, 곧 ${hx}입니다.`,
    `원의 둘레는 정육각형의 둘레보다 바깥으로 돌아가므로 원주는 ${hx}보다 깁니다. 따라서 원주 ÷ 지름인 원주율은 3보다 큽니다.`,
    `정사각형의 한 변은 원의 지름과 같으므로 둘레는 ${sq}이고, 원은 정사각형 안에 들어가므로 원주는 이보다 짧습니다. 따라서 원주율은 4보다 작습니다.`])};})},
 '6-2-u5-e1-example-1':sectorItem('source62U5E1Example1',[[144,'21.98',2,5,'54.95','17.5','8.75'],[160,'12.56',4,9,'28.26','9','4.5'],[120,'15.7',1,3,'47.1','15','7.5']]),
 '6-2-u5-e1-example-2':{key:'source62U5E1Example2',resultContract:'single-value',answerVisualRequired:false,pool:[
   [20,60,120,[0.21,0.09,0.13,0.33,0.24]],[30,90,180,[0.18,0.12,0.3,0.1,0.3]],[16,48,96,[0.25,0.15,0.08,0.22,0.3]]].map(([D,c,t,fr])=>({
   prompt:P([`다음 그림과 같이 지름이 ${D} cm인 원의 지름에 원의 중심이 있는 원들의 구멍이 뚫려 있습니다. 색칠한 부분의 둘레의 길이는 몇 cm인가요? (원주율: 3)`,holesSvg(fr)]),
   answer:t+' cm',
   solution:ol([`풀이 기준: 그림처럼 구멍들은 큰 원의 지름을 따라 빈틈없이 이어져 있다고 봅니다.`,`색칠한 부분의 둘레는 큰 원의 원주와 구멍 다섯 개의 원주를 모두 더한 길이입니다.`,
    `구멍들의 지름을 모두 더하면 큰 원의 지름과 같은 ${D} cm입니다.`,
    `구멍들의 원주의 합은 (지름의 합) × 3 = ${D} × 3 = ${c} (cm)입니다.`,
    `큰 원의 원주는 ${D} × 3 = ${c} (cm)이므로 둘레는 ${c} + ${c} = ${t} (cm)입니다.`])}))},
 '6-2-u5-e1-example-3':{key:'source62U5E1Example3',resultContract:'single-value',answerVisualRequired:false,pool:[
   [1,2,12,'6.28','18.28'],[2,4,24,'12.56','36.56'],[3,6,36,'18.84','54.84']].map(([r,d,st,arc,t])=>({
   prompt:P([`다음 그림은 반지름이 ${r} cm인 원 7개를 끈으로 둘러 묶어 놓은 것입니다. 묶은 끈의 길이는 몇 cm인지 구하세요. (단, 매듭의 길이는 생각하지 않습니다. 원주율: 3.14)`,sevenSvg()]),
   answer:t+' cm',
   solution:ol([`끈은 곧은 부분 6개와 원에 붙어 굽은 부분 6개로 이루어져 있습니다.`,
    `곧은 부분 한 개의 길이는 맞닿은 두 원의 중심 사이의 거리, 곧 지름 ${d} cm와 같으므로 곧은 부분의 합은 ${d} × 6 = ${st} (cm)입니다.`,
    `굽은 부분 6개의 중심각을 모두 더하면 360°이므로, 굽은 부분의 합은 원 한 개의 원주 ${d} × 3.14 = ${arc} (cm)입니다.`,
    `끈의 길이는 ${st} + ${arc} = ${t} (cm)입니다.`])}))},
 '6-2-u5-e1-example-4':{key:'source62U5E1Example4',resultContract:'single-value',answerVisualRequired:false,pool:[
   [112,52,4,60,'80.6','93','12.4'],[100,50,3,56,'77.5','86.8','9.3'],[110,48,5,58,'74.4','89.9','15.5']].map(([L,D,w,D2,c1,c2,t])=>({
   prompt:P([`스피드 스케이팅 트랙은 직선 구간과 반원 모양의 곡선 구간으로 되어 있습니다. 지형이와 세정이가 200 m를 도는 스피드 스케이팅 경기를 하는데, 지형이는 인코스를, 세정이는 아웃코스를 돕니다. 인코스와 아웃코스의 폭이 각각 ${w} m일 때, 공정한 경기를 하려면 세정이는 지형이보다 몇 m 앞에서 출발해야 하나요? (단, 출발선의 위치는 각 코스의 안쪽 선을 기준으로 계산하고, 원주율은 3.1로 계산합니다.)`,skateSvg(L,D,w)]),
   answer:t+' m',
   solution:ol([`그림에서 두 사람은 출발하여 반원 모양의 곡선 구간을 한 번 지난 뒤 도착선에 닿습니다. 직선 구간의 길이 차이는 출발선 위치로 맞추므로, 곡선 구간의 길이 차이만큼 앞에서 출발하면 됩니다.`,
    `인코스 안쪽 선의 반원 지름은 ${D} m이고, 아웃코스 안쪽 선은 양쪽으로 ${w} m씩 바깥에 있으므로 지름이 ${D} + ${w} × 2 = ${D2} (m)입니다.`,
    `반원의 길이는 인코스 ${D} × 3.1 ÷ 2 = ${c1} (m), 아웃코스 ${D2} × 3.1 ÷ 2 = ${c2} (m)입니다.`,
    `따라서 세정이는 ${c2} − ${c1} = ${t} (m) 앞에서 출발해야 합니다.`])}))},
 '6-2-u5-e1-mission-1':{key:'source62U5E1Mission1',resultContract:'single-value',answerVisualRequired:false,pool:[
   [50,8,60,'21.98','2198','157','1256','942','188.4',5],[40,10,50,'25.12','2512','125.6','1256','1256','157',8],[45,8,60,'28.26','2826','141.3','1130.4','1695.6','188.4',9]]
   .map(([d1,n1,d2,m,cm,c1,l1,rest,c2,n2])=>({
   prompt:P([`희서와 은숙이가 굴렁쇠 굴리기를 하고 있습니다. 먼저 희서가 지름이 ${d1} cm인 굴렁쇠를 ${n1}바퀴 굴리고, 이어서 은숙이가 지름이 ${d2} cm인 굴렁쇠를 굴렸더니 출발점에서 ${m} m 떨어진 곳에 닿았습니다. 은숙이는 굴렁쇠를 몇 바퀴 굴렸나요? (원주율: 3.14)`]),
   answer:n2+'바퀴',
   solution:ol([`${m} m = ${cm} cm입니다.`,
    `희서의 굴렁쇠가 한 바퀴에 가는 거리는 ${d1} × 3.14 = ${c1} (cm)이므로 ${n1}바퀴에 ${c1} × ${n1} = ${l1} (cm)를 갔습니다.`,
    `은숙이가 굴린 거리는 ${cm} − ${l1} = ${rest} (cm)입니다.`,
    `은숙이의 굴렁쇠는 한 바퀴에 ${d2} × 3.14 = ${c2} (cm)를 가므로 ${rest} ÷ ${c2} = ${n2}(바퀴) 굴렸습니다.`])}))},
 '6-2-u5-e1-mission-2':{key:'source62U5E1Mission2',resultContract:'single-value',answerVisualRequired:false,pool:[
   ['15.5','5','20','62'],['18.6','6','24','74.4'],['12.4','4','16','49.6']].map(([c,d,D,t])=>({
   prompt:P([`다음 그림에서 가장 작은 원 한 개의 원주가 ${c} cm일 때, 가장 큰 원의 원주는 몇 cm인가요? (원주율: 3.1)`,nestedSvg()]),
   answer:t+' cm',
   solution:ol([`가장 작은 원의 지름은 ${c} ÷ 3.1 = ${d} (cm)입니다.`,
    `아래쪽 중간 원의 지름은 가장 작은 원 2개의 지름과 같고, 위쪽 중간 원도 아래쪽 중간 원과 크기가 같습니다. 가장 큰 원의 지름은 중간 원 2개의 지름의 합이므로 가장 작은 원 지름의 4배인 ${d} × 4 = ${D} (cm)입니다.`,
    `가장 큰 원의 원주는 ${D} × 3.1 = ${t} (cm)입니다.`])}))},
 '6-2-u5-e1-mission-3':{key:'source62U5E1Mission3',resultContract:'single-value',answerVisualRequired:false,answerAssumption:'n년 된 나무는 중심에서 나무 둘레까지가 같은 간격으로 n칸으로 나뉘고, 가장 바깥 원은 나무 둘레임',pool:[
   [6,3,9,18,2,'2, 4, 6, …, 16',8,72,'452.16'],[4,6,8,24,3,'3, 6, 9, …, 21',7,84,'527.52'],[5,4,10,20,2,'2, 4, 6, …, 18',9,90,'565.2']]
   .map(([n1,s1,n2,R,s2,list,cnt,sum,t])=>({
   prompt:P([`나이테는 1년에 한 번씩 생기므로 나이테의 수를 세어 보면 나무의 나이를 알 수 있습니다. 다음은 굵기가 같은 ${n1}년 된 나무와 ${n2}년 된 나무입니다. 각각 나이테 사이의 간격의 길이가 같다면 ${n2}년 된 나무의 나이테의 길이의 합은 모두 몇 cm인가요? (단, 나무의 둘레는 나이테의 길이에 넣지 않습니다. 원주율: 3.14)`,treesSvg(n1,s1,n2)]),
   answer:t+' cm',
   solution:ol([`풀이 기준: 그림처럼 ${n1}년 된 나무는 중심에서 나무 둘레까지가 같은 간격으로 ${n1}칸, ${n2}년 된 나무는 ${n2}칸으로 나뉘어 있고, 가장 바깥 원이 나무의 둘레라고 봅니다.`,`${n1}년 된 나무는 중심에서 둘레까지 ${s1} cm 간격으로 ${n1}칸이므로 반지름이 ${s1} × ${n1} = ${R} (cm)입니다.`,
    `${n2}년 된 나무도 굵기가 같아 반지름이 ${R} cm이고, ${n2}칸으로 나뉘므로 간격은 ${R} ÷ ${n2} = ${s2} (cm)입니다.`,
    `나무의 둘레를 빼면 나이테는 반지름이 ${list} cm인 ${cnt}개이고, 반지름의 합은 ${sum} cm입니다.`,
    `나이테의 길이의 합은 ${sum} × 2 × 3.14 = ${t} (cm)입니다.`])}))},
 '6-2-u5-e1-mission-4':{key:'source62U5E1Mission4',resultContract:'single-value',answerVisualRequired:false,answerAssumption:'매듭에 사용한 끈은 두 바퀴 전체에서 한 번만 더함',pool:[
   [18,20,36,90,'56.52','146.52','293.04','313.04'],[16,15,32,80,'50.24','130.24','260.48','275.48'],[20,25,40,100,'62.8','162.8','325.6','350.6']]
   .map(([d,k,d2,st,arc,one,two,t])=>({
   prompt:P([`다음 그림과 같이 지름이 ${d} cm인 원 모양의 음료수 캔 5개를 끈으로 두 번 감아 묶었습니다. 매듭을 짓는 데 ${k} cm를 사용했다면 사용한 끈의 길이는 적어도 몇 cm인가요? (단, 원주율은 3.14이고 끈의 두께는 생각하지 않습니다.)`,cansSvg(d)]),
   answer:t+' cm',
   solution:ol([`풀이 기준: 끈은 그림의 모양대로 캔 둘레를 두 바퀴 감았고, 매듭에 쓴 ${k} cm는 전체에서 한 번만 더합니다.`,`맞닿은 두 캔의 중심 사이의 거리는 지름 ${d} cm와 같습니다. 끈의 곧은 부분은 아래쪽 ${d2} cm, 위쪽 ${d} cm, 양옆 ${d} cm씩이므로 합이 ${d2} + ${d} + ${d} + ${d} = ${st} (cm)입니다.`,
    `굽은 부분 4개의 중심각을 모두 더하면 360°이므로 굽은 부분의 합은 캔 한 개의 원주 ${d} × 3.14 = ${arc} (cm)입니다.`,
    `한 바퀴 감는 데 ${st} + ${arc} = ${one} (cm)이므로 두 바퀴는 ${one} × 2 = ${two} (cm)입니다.`,
    `매듭에 쓴 ${k} cm를 더하면 ${two} + ${k} = ${t} (cm)입니다.`])}))},
 '6-2-u5-e1-mission-5':sectorItem('source62U5E1Mission5',[[108,'9.42',3,10,'31.4','10','5'],[135,'9.42',3,8,'25.12','8','4'],[80,'12.56',2,9,'56.52','18','9']]),
 '6-2-u5-e1-mission-6':{key:'source62U5E1Mission6',resultContract:'single-value',answerVisualRequired:false,pool:[
   [90,50,'1','2',54,'77.5','83.7','6.2',72],[80,60,'1.2','2.4',64.8,'93','100.44','7.44',64],[100,40,'1.5','3',46,'62','71.3','9.3',80]]
   .map(([L,D,w,w2,D3,c1,c3,t,fb])=>({
   prompt:P([`육상 경기장의 트랙은 직선 구간과 곡선 구간으로 이루어져 있습니다. 레인마다 곡선 구간의 거리가 다르기 때문에 공정한 경기를 하려면 출발선의 위치를 다르게 해야 합니다. 다음 트랙에서 200 m 달리기 경기를 하려고 합니다. 각 레인의 폭이 ${w} m일 때, 3번 레인의 출발선은 1번 레인의 출발선보다 몇 m 앞에 있어야 하는지 구하세요. (단, 출발선의 위치는 레인의 안쪽 선을 기준으로 생각합니다. 원주율: 3.1)`,trackSvg(L,D,+w,fb)]),
   answer:t+' m',
   solution:ol([`그림에서 선수들은 출발하여 반원 모양의 곡선 구간을 한 번 지난 뒤 도착선에 닿으므로, 곡선 구간의 길이 차이만큼 출발선을 앞에 두어야 합니다.`,
    `1번 레인 안쪽 선의 반원 지름은 ${D} m입니다. 3번 레인 안쪽 선은 1번 레인 안쪽 선보다 레인 2개만큼, 곧 ${w} × 2 = ${w2} (m) 바깥에 있으므로 지름이 ${D} + ${w2} × 2 = ${f(D3)} (m)입니다.`,
    `반원의 길이는 1번 레인 ${D} × 3.1 ÷ 2 = ${c1} (m), 3번 레인 ${f(D3)} × 3.1 ÷ 2 = ${c3} (m)입니다.`,
    `따라서 3번 레인의 출발선은 ${c3} − ${c1} = ${t} (m) 앞에 있어야 합니다.`])}))},
};

function build(id,variant){const it=ITEMS[id],i=((variant|0)%it.pool.length+it.pool.length)%it.pool.length,p=it.pool[i];
 return {prompt:wrap(id,i,p.prompt),answer:p.answer,solution:wrap(id,i,p.solution),...(p.answerVisual?{answerVisual:p.answerVisual,answerKeyVisual:true}:{}),
  automaticGrading:false,resultContract:it.resultContract||'single-value',sourceItemId:id,generator:it.key,generationMode:'fixed-verified-pool',
  verifiedPoolIndex:i,variant:i,verifiedVariantCount:it.pool.length,verifiedVariantTarget:3,sourceStructurePreserved:true,sourceExact:false,
  publisherAnswerVerified:false,officialAnswerVerified:false,answerVisualRequired:!!it.answerVisualRequired,...(it.answerAssumption?{answerAssumption:it.answerAssumption}:{})};}
function install(target){const api=target&&target.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;
 const flag='__orig_'+GROUP.replace(/-/g,'_');if(api[flag])return true;
 const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),keys=new Set(Object.values(ITEMS).map(x=>x.key));
 const owns=t=>t&&(ITEMS[t.sourceItemId]||keys.has(t.generatorKey));
 const ok=t=>{const it=t&&ITEMS[t.sourceItemId];return !!it&&t.id===t.sourceItemId&&t.generatorKey===it.key&&t.reviewLocked===false&&t.sourceVerified===true;};
 api.generatorKey=function(t){return owns(t)?(ok(t)?ITEMS[t.sourceItemId].key:''):pk(t);};
 api.generate=function(t,rank,difficulty,seed,variant){return owns(t)?(ok(t)?build(t.sourceItemId,variant===undefined?0:variant):null):pg(t,rank,difficulty,seed,variant);};
 if(Array.isArray(api.names))keys.forEach(k=>{if(!api.names.includes(k))api.names.push(k);});
 Object.defineProperty(api,flag,{value:true});return true;}
const exported=Object.freeze({GROUP,ITEMS,build,install});
root['HSE_ORIG_'+GROUP.replace(/-/g,'_')]=exported;install(root);
})(typeof window!=='undefined'?window:globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 6-2 5단원 개념탐구 2(원과 부채꼴의 넓이) 원문 구조 유형. 문항마다 같은 구조의 검증된 3문항 풀.
(function(root){'use strict';
const GROUP='6-2-u5-e2';
const ff=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`; // 분수
const mx=(w,n,d)=>`<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n,d)}</span>`; // 대분수
const wrap=(id,i,body)=>`<div class="source6-original" data-source-item-id="${id}" data-pool-index="${i}">${body}</div>`;
const PI227=mx(3,1,7);

// ── 수 표기 도우미 ──
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};
// 백분의 일 단위 정수 h → 소수 문자열
const H=h=>{const i=Math.floor(h/100),f=h%100;return String(i)+(f?'.'+String(f).padStart(2,'0').replace(/0+$/,''):'');};
// 유한소수 n/d → 소수 문자열
const DEC=(n,d)=>{let i=Math.floor(n/d),r=n%d,t='';for(let k=0;k<8&&r;k++){r*=10;t+=Math.floor(r/d);r%=d;}return String(i)+(t?'.'+t:'');};
// 분수 n/d → 자연수 또는 기약 대분수/진분수 HTML
const FR=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;if(d===1)return String(n);const w=Math.floor(n/d),r=n%d;return w?mx(w,r,d):ff(r,d);};

// ── SVG 도우미 ──
const rd=v=>Math.round(v*10)/10;
const pt=(c,r,deg)=>[rd(c[0]+r*Math.cos(deg*Math.PI/180)),rd(c[1]-r*Math.sin(deg*Math.PI/180))];
const ST='stroke:#222;stroke-width:1.4px';
const SVG=(w,h,body,label)=>`<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:360px;height:auto;display:block;margin:8px auto" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const LN=(a,b,st)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="${st||ST}"/>`;
const POLY=(ps,st)=>`<polygon points="${ps.map(p=>p.join(',')).join(' ')}" style="${st}"/>`;
const CIR=(c,r,st)=>`<circle cx="${c[0]}" cy="${c[1]}" r="${rd(r)}" style="${st}"/>`;
const DOT=c=>`<circle cx="${c[0]}" cy="${c[1]}" r="2.6" style="fill:#222"/>`;
const TX=(p,t,sz)=>`<text x="${rd(p[0])}" y="${rd(p[1])}" font-size="${sz||14}" text-anchor="middle" dominant-baseline="central" style="font-family:inherit;fill:#222">${t}</text>`;
const DIMST='fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3';
// 점선 치수 호: a→b 선분 옆으로 bulge만큼 휜 곡선, 글자는 호의 꼭대기 바깥쪽
function DIM(a,b,bulge,label,off){const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),n=[dy/L,-dx/L];
 const cp=[rd(m[0]+n[0]*bulge*2),rd(m[1]+n[1]*bulge*2)],lp=[m[0]+n[0]*(bulge+(off||12)*Math.sign(bulge)),m[1]+n[1]*(bulge+(off||12)*Math.sign(bulge))];
 return `<path d="M${a[0]},${a[1]} Q${cp[0]},${cp[1]} ${b[0]},${b[1]}" style="${DIMST}"/>`+TX(lp,label,13);}
// 각호: 꼭짓점 c, 수학 방향(반시계) a1→a2
const ARC=(c,r,a1,a2)=>{const p=pt(c,r,a1),q=pt(c,r,a2);return `<path d="M${p[0]},${p[1]} A${r},${r} 0 ${a2-a1>180?1:0} 0 ${q[0]},${q[1]}" style="fill:none;stroke:#222;stroke-width:1px"/>`;};
// 부채꼴 경로(반시계 a1→a2)
const SECT=(c,r,a1,a2,st)=>{const p=pt(c,r,a1),q=pt(c,r,a2);return `<path d="M${c[0]},${c[1]} L${p[0]},${p[1]} A${rd(r)},${rd(r)} 0 ${a2-a1>180?1:0} 0 ${q[0]},${q[1]} Z" style="${st}"/>`;};
const RIGHT=(c,a1,a2,k)=>{const u=pt([0,0],k,a1),v=pt([0,0],k,a2);return `<polyline points="${rd(c[0]+u[0])},${rd(c[1]+u[1])} ${rd(c[0]+u[0]+v[0])},${rd(c[1]+u[1]+v[1])} ${rd(c[0]+v[0])},${rd(c[1]+v[1])}" style="fill:none;stroke:#222;stroke-width:1px"/>`;};
const GRAY='fill:#cfcfcf;stroke:none';

// 개념탐구(1): 원 안의 정십이각형, 원 밖의 정사각형
function figExp1(){const c1=[92,94],c2=[270,94],R=72;
 const dod=[...Array(12)].map((_,k)=>pt(c1,R,90+30*k));
 return SVG(360,188,CIR(c1,R,'fill:none;'+ST)+POLY(dod,'fill:none;'+ST)+DOT(c1)+
  `<rect x="${c2[0]-R}" y="${c2[1]-R}" width="${2*R}" height="${2*R}" style="fill:none;${ST}"/>`+CIR(c2,R,'fill:none;'+ST)+DOT(c2),'원 안에 꼭 맞는 정십이각형과 원 밖에 꼭 맞는 정사각형');}
// 개념탐구(2): 16등분한 원 조각을 붙인 모양
function figExp2(r){const c=[66,84],R=52,body=[];
 body.push(`<path d="M${c[0]-R},${c[1]} A${R},${R} 0 0 1 ${c[0]+R},${c[1]} Z" style="${GRAY}"/>`);
 for(let k=0;k<16;k++)body.push(LN(c,pt(c,R,22.5*k),'stroke:#222;stroke-width:1px;stroke-dasharray:3 2'));
 body.push(LN([c[0]-R,c[1]],[c[0]+R,c[1]]),CIR(c,R,'fill:none;'+ST),DOT(c));
 body.push(DIM(c,pt(c,R,-11.25),-5,'',0),TX(pt(c,R+20,-14),`${r} cm`,13));
 body.push(TX([168,84],'⇨',20));
 const ch=2*R*Math.sin(Math.PI/16),hh=R*Math.cos(Math.PI/16),top=58,bot=rd(top+hh),x0=192+ch/2;
 for(let j=0;j<8;j++){const ax=x0+j*ch; // 흰 조각(꼭짓점 위)
  body.push(`<path d="M${rd(ax)},${top} L${rd(ax-ch/2)},${bot} A${R},${R} 0 0 0 ${rd(ax+ch/2)},${bot} Z" style="fill:#fff;${ST};stroke-width:1.1px"/>`);}
 for(let i=0;i<8;i++){const ax=x0+i*ch+ch/2; // 색칠 조각(꼭짓점 아래)
  body.push(`<path d="M${rd(ax)},${bot} L${rd(ax-ch/2)},${top} A${R},${R} 0 0 1 ${rd(ax+ch/2)},${top} Z" style="fill:#cfcfcf;${ST};stroke-width:1.1px"/>`);}
 const bl=[rd(x0-ch/2),rd(bot+2)],br=[rd(x0+7.5*ch),rd(bot+2)],tr=[rd(x0+8*ch),top];
 body.push(DIM(br,bl,9,'㉠',12),DIM([br[0]+3,bot],[tr[0]+3,top],-9,'㉡',12));
 return SVG(390,150,body.join(''),'반지름 '+r+'cm인 원을 16등분하여 잘라 붙인 모양');}
// 예제1·Mission1: 원 안과 원 밖의 정육각형
function figHex(mode){const O=[180,128],R=88,Ro=R/Math.cos(Math.PI/6),b=[];
 const inn=[...Array(6)].map((_,k)=>pt(O,R,90+60*k)),out=[...Array(6)].map((_,k)=>pt(O,Ro,60*k));
 if(mode==='shade'){b.push(CIR(O,R,'fill:#cfcfcf;stroke:none'),POLY(inn,'fill:#fff;stroke:none'));
  for(const p of inn.concat(out))b.push(LN(O,p,'stroke:#222;stroke-width:1px;stroke-dasharray:4 3'));}
 else for(const a of [120,60])b.push(LN(O,pt(O,Ro,a),'stroke:#222;stroke-width:1px;stroke-dasharray:4 3'));
 if(mode!=='shade')for(const a of [30,-30])b.push(LN(O,pt(O,R,a),'stroke:#222;stroke-width:1px;stroke-dasharray:4 3'));
 b.push(POLY(out,'fill:none;'+ST),CIR(O,R,'fill:none;'+ST),POLY(inn,'fill:none;'+ST),DOT(O));
 const L=[['ㄱ',pt(O,Ro,120),[-4,-14]],['ㄴ',pt(O,R,90),[0,-14]],['ㄷ',pt(O,Ro,60),[4,-14]],['ㄹ',pt(O,R,30),[14,-8]],['ㅇ',O,[12,10]]];
 if(mode!=='shade')L.push(['ㅁ',pt(O,Ro,0),[13,0]],['ㅂ',pt(O,R,-30),[14,8]]);
 for(const [t,p,d] of L)b.push(TX([p[0]+d[0],p[1]+d[1]],t,14));
 return SVG(360,256,b.join(''),'원 안의 정육각형과 원 밖의 정육각형');}
// 예제3: 정육각형 꼭짓점에 반지름이 다른 원을 번갈아 그린 모양
function figEx3(s,a,bR,idx){const u=150/(s+bR),C=[175,175],b=[],cid='u5e2ex3clip'+idx;
 const V=[...Array(6)].map((_,k)=>pt(C,s*u,90+60*k)),rad=k=>(k%2?a:bR)*u;
 b.push(`<defs><clipPath id="${cid}"><polygon points="${V.map(p=>p.join(',')).join(' ')}"/></clipPath></defs>`);
 V.forEach((p,k)=>b.push(CIR(p,rad(k),'fill:#bdbdbd;stroke:#222;stroke-width:1.2px')));
 b.push(POLY(V,'fill:#fff;'+ST));
 V.forEach((p,k)=>b.push(`<circle cx="${p[0]}" cy="${p[1]}" r="${rd(rad(k))}" clip-path="url(#${cid})" style="fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:2 2"/>`));
 V.forEach(p=>b.push(DOT(p)));
 return SVG(350,350,b.join(''),'정육각형의 꼭짓점을 중심으로 그린 원');}
// Mission2: 띠 모양 부채꼴
function figM2(o,i){const u=150/o,C=[180,196],Ro=o*u,Ri=i*u,b=[];
 const p1=pt(C,Ro,30),p2=pt(C,Ro,150),q1=pt(C,Ri,30),q2=pt(C,Ri,150);
 b.push(`<path d="M${p1[0]},${p1[1]} A${rd(Ro)},${rd(Ro)} 0 0 0 ${p2[0]},${p2[1]} L${q2[0]},${q2[1]} A${rd(Ri)},${rd(Ri)} 0 0 1 ${q1[0]},${q1[1]} Z" style="fill:#cfcfcf;${ST}"/>`);
 b.push(LN(C,q1),LN(C,q2),ARC(C,14,30,150),TX([C[0],C[1]-28],'120°',13));
 b.push(DIM(p2,C,-12,`${o} cm`,13),DIM(C,q1,-10,`${i} cm`,13));
 return SVG(360,262,b.join(''),'중심각 120°인 띠 모양 부채꼴');}
// Mission3: 원의 중심에 정육각형과 정사각형의 꼭짓점
function figM3(r){const C=[176,130],R=66,hs=78,sq=96,b=[],hc=[C[0]-hs,C[1]];
 const hex=[...Array(6)].map((_,k)=>pt(hc,hs,60*k)),u=pt([0,0],sq,65),v=pt([0,0],sq,-25);
 const sqr=[C,[rd(C[0]+u[0]),rd(C[1]+u[1])],[rd(C[0]+u[0]+v[0]),rd(C[1]+u[1]+v[1])],[rd(C[0]+v[0]),rd(C[1]+v[1])]];
 b.push(CIR(C,R,'fill:#fff;stroke:none'),SECT(C,R,120,240,GRAY),SECT(C,R,-25,65,GRAY),CIR(C,R,'fill:none;'+ST));
 b.push(POLY(hex,'fill:none;'+ST),POLY(sqr,'fill:none;'+ST),RIGHT(C,-25,65,11),DOT(C));
 b.push(DIM(C,pt(C,R,92),6,'',0).replace(/<text[\s\S]*<\/text>/,''),TX([C[0]-2,C[1]-R-13],`${r} cm`,13),TX([C[0]+3,C[1]+17],'ㄱ',14));
 return SVG(340,222,b.join(''),'원의 중심에 꼭짓점을 맞춘 정육각형과 정사각형');}
// Mission4: 정사각형 안에 꼭 맞는 원
function figM4(){return SVG(360,232,`<rect x="74" y="12" width="208" height="208" style="fill:#bdbdbd;${ST}"/>`+CIR([178,116],104,'fill:#fff;'+ST),'정사각형 안에 꼭 맞게 그린 원');}
// Mission5: 정육각형에 붙은 부채꼴 3개
function figM5(s){const u=72,C=[78,232],b=[],P=a=>pt(C,u,a);
 const T=P(90),UR=P(30),LR=P(-30),UL=P(150);
 const hex=[90,150,210,270,330,30].map(P);
 b.push(SECT(T,3*u,-30,30,'fill:#cfcfcf;'+ST),SECT(UR,2*u,270,330,'fill:#cfcfcf;'+ST),SECT(LR,u,210,270,'fill:#cfcfcf;'+ST));
 b.push(POLY(hex,'fill:#fff;'+ST),ARC(T,12,-30,30),ARC(UR,12,270,330),ARC(LR,12,210,270));
 b.push(DIM(UL,T,-8,`${s} cm`,18));
 return SVG(340,372,b.join(''),'정육각형에 붙은 부채꼴 3개');}
// Mission6: 시계
function figM6(h,m){const C=[180,130],R=112,b=[];
 b.push(CIR(C,R,'fill:#fff;'+ST));
 for(let k=0;k<60;k++){const big=k%5===0;b.push(LN(pt(C,R,90-6*k),pt(C,R-(big?9:4),90-6*k),'stroke:#222;stroke-width:'+(big?1.6:0.8)+'px'));}
 for(let k=1;k<=12;k++)b.push(TX(pt(C,R-22,90-30*k),String(k),14));
 b.push(LN(C,pt(C,52,90-30*h-m/2),'stroke:#222;stroke-width:4px;stroke-linecap:round'),LN(C,pt(C,74,90-6*m),'stroke:#222;stroke-width:2.4px;stroke-linecap:round'),DOT(C));
 return SVG(360,260,b.join(''),`${h}시 ${m}분을 가리키는 시계`);}

// ── 문항별 풀 ──
const exp1=r=>{const h2=r*r; // 정십이각형 넓이 = 3r², 정사각형 = 4r²
 const hTxt=FR(r,2),tri=FR(r*r,4);
 return {prompt:`<p>다음 그림을 보고 반지름의 길이가 ${r} cm인 원의 넓이는 ${3*h2} cm²보다 크고 ${4*h2} cm²보다 작음을 설명하시오.</p>`+figExp1(),
 answer:`원 안의 정십이각형 넓이(${3*h2} cm²)보다 크고 원 밖의 정사각형 넓이(${4*h2} cm²)보다 작기 때문`,
 solution:`<ol><li>풀이 기준: 왼쪽 그림은 원의 안쪽에 꼭 맞게 그린 정십이각형, 오른쪽 그림은 원의 바깥쪽에 꼭 맞게 그린 정사각형으로 봅니다.</li><li>원의 중심과 정십이각형의 꼭짓점을 이으면 똑같은 삼각형 12개가 생깁니다. 각 삼각형은 두 변이 반지름 ${r} cm이고, 그 사이의 각이 360°÷12=30°입니다.</li>`+
 `<li>삼각형 하나를 한 반지름(밑변)을 접는 선으로 하여 뒤집어 붙이면, 원의 중심과 두 바깥 꼭짓점을 이은 삼각형은 두 변이 ${r} cm이고 사이의 각이 30°+30°=60°이므로 한 변이 ${r} cm인 정삼각형입니다. 밑변으로 잡은 반지름에 대한 높이는 이 정삼각형의 한 변을 반으로 나눈 길이이므로 ${r}÷2=${hTxt} (cm)입니다.</li>`+
 `<li>삼각형 한 개의 넓이는 ${r}×${hTxt}÷2=${tri} (cm²)이고, 정십이각형의 넓이는 ${tri}×12=${3*h2} (cm²)입니다.</li>`+
 `<li>원 밖의 정사각형은 한 변이 원의 지름 ${2*r} cm이므로 넓이는 ${2*r}×${2*r}=${4*h2} (cm²)입니다.</li>`+
 `<li>원은 정십이각형을 품고 있고 정사각형 안에 들어 있으므로, 원의 넓이는 ${3*h2} cm²보다 크고 ${4*h2} cm²보다 작습니다.</li></ol>`};};
const exp2=r=>{const a=H(r*314); // 원주의 절반 = r×3.14 (백분의 일 단위: r×314)
 return {prompt:`<p>다음 그림은 반지름이 ${r} cm인 원을 똑같이 16조각으로 잘라 이어 붙인 것입니다. ㉠과 ㉡의 길이를 각각 구하시오. (원주율: 3.14)</p>`+figExp2(r),
 answer:`㉠ ${a} cm, ㉡ ${r} cm`,
 solution:`<ol><li>㉠은 16조각 중 8조각의 곡선 부분을 이은 길이이므로 원주의 절반입니다.</li><li>㉠=${r}×2×3.14÷2=${a} (cm)입니다.</li><li>㉡은 한 조각의 곧은 변이므로 원의 반지름과 같은 ${r} cm입니다.</li></ol>`};};
const ex1=(tin,tout)=>({prompt:`<p>그림에서 삼각형 ㄴㅇㄹ의 넓이는 ${tin} cm²이고, 삼각형 ㄱㅇㄷ의 넓이는 ${tout} cm²입니다. 원 안에 있는 정육각형과 원 밖에 있는 정육각형의 넓이를 각각 구하여, 원의 넓이가 몇 cm² 초과 몇 cm² 미만인지 나타내시오.</p>`+figHex('shade'),
 answer:`${tin*6} cm² 초과 ${tout*6} cm² 미만`,
 solution:`<ol><li>원 안의 정육각형은 삼각형 ㄴㅇㄹ과 똑같은 삼각형 6개로 나뉘므로 넓이는 ${tin}×6=${tin*6} (cm²)입니다.</li><li>원 밖의 정육각형은 삼각형 ㄱㅇㄷ과 똑같은 삼각형 6개로 나뉘므로 넓이는 ${tout}×6=${tout*6} (cm²)입니다.</li><li>원의 넓이는 원 안의 정육각형보다 크고 원 밖의 정육각형보다 작으므로 ${tin*6} cm² 초과 ${tout*6} cm² 미만입니다.</li></ol>`});
const ex2=(A,B)=>{const d=A-B,T=A*A-B*B,first=(d+1)*(d+1)-1;
 return {prompt:`<p>그림과 같이 중심이 같고 반지름이 각각 ㉠ cm, ㉡ cm인 두 원이 있습니다. 두 원의 둘레의 차는 ${H(d*628)} cm이고, 넓이의 차는 ${H(T*314)} cm²입니다. ㉠과 ㉡이 자연수일 때, ㉠×㉡의 값을 구하시오. (원주율: 3.14)</p>`+SVG(170,170,CIR([85,85],78,'fill:none;'+ST)+CIR([85,85],50,'fill:none;'+ST),'중심이 같은 두 원'),
 answer:String(A*B),
 solution:`<ol><li>둘레의 차는 (지름의 차)×3.14이므로 지름의 차는 ${H(d*628)}÷3.14=${2*d} (cm), 반지름의 차는 ${d} cm입니다.</li>`+
 `<li>넓이의 차는 (큰 반지름×큰 반지름−작은 반지름×작은 반지름)×3.14이므로 괄호 안의 값은 ${H(T*314)}÷3.14=${T}입니다.</li>`+
 `<li>반지름의 차가 ${d}인 두 자연수에서 작은 반지름을 1, 2, 3, …으로 늘려 보면 괄호 안의 값은 ${first}부터 ${2*d}씩 커집니다. 이 값이 ${T}가 되는 것은 작은 반지름이 ${B} cm, 큰 반지름이 ${A} cm일 때뿐입니다. (${A}×${A}−${B}×${B}=${T})</li>`+
 `<li>따라서 ㉠×㉡=${A}×${B}=${A*B}입니다.</li></ol>`};};
const ex3=(s,a,b,idx)=>{const k=2*(a*a+b*b); // 각 원에서 240° 부채꼴 3개씩
 return {prompt:`<p>그림은 한 변이 ${s} cm인 정육각형의 각 꼭짓점을 중심으로 하여 반지름이 ${a} cm인 원과 ${b} cm인 원을 번갈아 그린 것입니다. 색칠한 부분의 넓이를 ㉠×3.14 (cm²)라고 할 때, ㉠은 얼마입니까? (원주율: 3.14)</p>`+figEx3(s,a,b,idx),
 answer:String(k),
 solution:`<ol><li>정육각형의 한 각은 120°이므로 색칠한 부분은 각 원에서 중심각이 360°−120°=240°인 부채꼴입니다.</li>`+
 `<li>반지름이 ${a} cm인 부채꼴 3개의 넓이는 ${a}×${a}×3.14×${ff(2,3)}×3=${2*a*a}×3.14 (cm²)입니다.</li>`+
 `<li>반지름이 ${b} cm인 부채꼴 3개의 넓이는 ${b}×${b}×3.14×${ff(2,3)}×3=${2*b*b}×3.14 (cm²)입니다.</li>`+
 `<li>색칠한 부분의 넓이는 (${2*a*a}+${2*b*b})×3.14=${k}×3.14 (cm²)이므로 ㉠은 ${k}입니다.</li></ol>`};};
const ex4=(sh,lo)=>{const Lh=lo*lo*2200/7,Sh=sh*sh*2200/84; // 백분의 일 단위
 return {prompt:`<p>지석이네 학교에 있는 대형 시계의 짧은바늘은 길이가 ${sh} cm이고, 긴바늘은 길이가 ${lo} cm입니다. 긴바늘이 한 바퀴 도는 동안 짧은바늘이 지나간 부분의 넓이와 긴바늘이 지나간 부분의 넓이의 차를 구하시오. (단, 시계 중심의 크기는 생각하지 않고, 원주율은 ${PI227}로 계산합니다.)</p>`,
 answer:`${H(Lh-Sh)} cm²`,
 solution:`<ol><li>긴바늘이 한 바퀴 도는 데 1시간이 걸리고, 그동안 짧은바늘은 숫자 한 칸, 곧 360°의 ${ff(1,12)}인 30°만큼 움직입니다.</li>`+
 `<li>긴바늘이 지나간 넓이는 ${lo}×${lo}×${ff(22,7)}=${H(Lh)} (cm²)입니다.</li>`+
 `<li>짧은바늘이 지나간 넓이는 ${sh}×${sh}×${ff(22,7)}×${ff(1,12)}=${H(Sh)} (cm²)입니다.</li>`+
 `<li>두 넓이의 차는 ${H(Lh)}−${H(Sh)}=${H(Lh-Sh)} (cm²)입니다.</li></ol>`};};
const m1=(tout,tin)=>({prompt:`<p>그림에서 원 안의 정육각형과 원 밖의 정육각형의 넓이를 이용하여 원의 넓이를 어림하여 보려고 합니다. 삼각형 ㄱㅇㄷ의 넓이가 ${tout} cm²이고 삼각형 ㄹㅇㅂ의 넓이가 ${tin} cm²라면, 원의 넓이는 몇 cm² 초과 몇 cm² 미만입니까?</p>`+figHex('plain'),
 answer:`${tin*6} cm² 초과 ${tout*6} cm² 미만`,
 solution:`<ol><li>원 안의 정육각형은 삼각형 ㄹㅇㅂ과 똑같은 삼각형 6개로 나뉘므로 넓이는 ${tin}×6=${tin*6} (cm²)입니다.</li><li>원 밖의 정육각형은 삼각형 ㄱㅇㄷ과 똑같은 삼각형 6개로 나뉘므로 넓이는 ${tout}×6=${tout*6} (cm²)입니다.</li><li>원의 넓이는 두 정육각형의 넓이 사이에 있으므로 ${tin*6} cm² 초과 ${tout*6} cm² 미만입니다.</li></ol>`});
const m2=(o,i)=>{const big=o*o*314/3,sm=i*i*314/3;
 return {prompt:`<p>다음 그림에서 색칠한 부분의 넓이를 구하시오. (원주율: 3.14)</p>`+figM2(o,i),
 answer:`${H(big-sm)} cm²`,
 solution:`<ol><li>색칠한 부분은 반지름이 ${o} cm이고 중심각이 120°인 부채꼴에서 반지름이 ${i} cm이고 중심각이 120°인 부채꼴을 뺀 것입니다.</li>`+
 `<li>큰 부채꼴의 넓이는 ${o}×${o}×3.14×${ff(120,360)}=${H(big)} (cm²)입니다.</li>`+
 `<li>작은 부채꼴의 넓이는 ${i}×${i}×3.14×${ff(120,360)}=${H(sm)} (cm²)입니다.</li>`+
 `<li>색칠한 부분의 넓이는 ${H(big)}−${H(sm)}=${H(big-sm)} (cm²)입니다.</li></ol>`};};
const m3=r=>{
 return {prompt:`<p>그림과 같이 반지름이 ${r} cm인 원의 중심 ㄱ에 한 꼭짓점이 오도록 정육각형과 정사각형을 놓았습니다. 색칠한 두 부채꼴의 넓이의 합을 구하시오. (원주율: ${PI227})</p>`+figM3(r),
 answer:`${FR(r*r*11,6)} cm²`,
 solution:`<ol><li>정육각형의 한 각은 120°, 정사각형의 한 각은 90°이므로 두 부채꼴의 중심각의 합은 120°+90°=210°입니다.</li>`+
 `<li>두 부채꼴의 넓이의 합은 ${r}×${r}×${ff(22,7)}×${ff(210,360)}=${FR(r*r*11,6)} (cm²)입니다.</li></ol>`};};
const m4=(pi100)=>{const pi=DEC(pi100,100),ratio=DEC(pi100,400),cp=DEC(pi100,4),sp=DEC(10000-25*pi100,100),ans=(10000-25*pi100)/10;
 return {prompt:`<p>그림은 한 변이 ㉠ cm인 정사각형 안에 꼭 맞게 원을 그린 것입니다. 색칠한 부분의 넓이가 정사각형의 넓이의 □%일 때, □×10의 값을 구하시오. (원주율: ${pi})</p>`+figM4(),
 answer:String(ans),
 solution:`<ol><li>원의 지름은 정사각형의 한 변 ㉠ cm와 같으므로 원의 반지름은 (㉠÷2) cm입니다.</li>`+
 `<li>원의 넓이는 (㉠÷2)×(㉠÷2)×${pi}=㉠×㉠×${pi}÷4이고 정사각형의 넓이는 ㉠×㉠이므로, 원의 넓이는 정사각형 넓이의 ${pi}÷4=${ratio}배, 곧 ${cp}%입니다.</li>`+
 `<li>색칠한 부분은 정사각형에서 원을 뺀 부분이므로 100−${cp}=${sp}(%)입니다.</li>`+
 `<li>□=${sp}이므로 □×10=${ans}입니다.</li></ol>`};};
const m5=s=>{const a1=s*s*310/6,a2=4*s*s*310/6,a3=9*s*s*310/6;
 return {prompt:`<p>그림은 한 변의 길이가 ${s} cm인 정육각형에 서로 다른 부채꼴 3개가 붙어 있는 모양입니다. 색칠한 부분의 넓이를 구하시오. (원주율: 3.1)</p>`+figM5(s),
 answer:`${H(a1+a2+a3)} cm²`,
 solution:`<ol><li>정육각형의 한 각은 120°이므로 각 부채꼴의 중심각은 180°−120°=60°입니다.</li>`+
 `<li>가장 작은 부채꼴의 반지름은 정육각형의 한 변인 ${s} cm이고, 다음 부채꼴의 반지름은 ${s}+${s}=${2*s} (cm), 가장 큰 부채꼴의 반지름은 ${2*s}+${s}=${3*s} (cm)입니다.</li>`+
 `<li>세 부채꼴의 넓이는 ${s}×${s}×3.1×${ff(1,6)}=${H(a1)} (cm²), ${2*s}×${2*s}×3.1×${ff(1,6)}=${H(a2)} (cm²), ${3*s}×${3*s}×3.1×${ff(1,6)}=${H(a3)} (cm²)입니다.</li>`+
 `<li>색칠한 부분의 넓이는 ${H(a1)}+${H(a2)}+${H(a3)}=${H(a1+a2+a3)} (cm²)입니다.</li></ol>`};};
const m6=(d,h,m)=>{const r=d/2,hr=30*h+m/2,mn=6*m,big=Math.abs(hr-mn),ang=Math.min(big,360-big);
 const hrTxt=DEC(60*h+m,2);
 return {prompt:`<p>그림은 지름이 ${d} cm인 시계가 ${h}시 ${m}분을 가리키고 있는 모습입니다. 시침과 분침을 시계의 테두리까지 늘여 만든 두 부채꼴 중 작은 부채꼴의 넓이를 구하시오. (원주율: 3)</p>`+figM6(h,m),
 answer:`${FR(ang*r*r*3,360)} cm²`,
 solution:`<ol><li>분침은 1분에 6°씩 움직이므로 12를 가리킬 때부터 ${6}×${m}=${mn}°만큼 돌아가 있습니다.</li>`+
 `<li>시침은 1시간에 30°, 1분에 0.5°씩 움직이므로 12를 가리킬 때부터 30×${h}+0.5×${m}=${hrTxt}°만큼 돌아가 있습니다.</li>`+
 `<li>두 바늘 사이의 작은 각은 ${ang}°이고, 시계의 반지름은 ${d}÷2=${r} (cm)입니다.</li>`+
 `<li>작은 부채꼴의 넓이는 ${r}×${r}×3×${ff(ang,360)}=${FR(ang*r*r*3,360)} (cm²)입니다.</li></ol>`};};

const ITEMS={
 '6-2-u5-e2-exploration-1':{key:'source62U5E2Exploration1',resultContract:'strategy-explanation',answerVisualRequired:false,pool:[exp1(1),exp1(2),exp1(3)]},
 '6-2-u5-e2-exploration-2':{key:'source62U5E2Exploration2',resultContract:'two-lengths',answerVisualRequired:false,pool:[exp2(8),exp2(6),exp2(10)]},
 '6-2-u5-e2-example-1':{key:'source62U5E2Example1',resultContract:'open-range',answerVisualRequired:false,pool:[ex1(24,32),ex1(18,24),ex1(27,36)]},
 '6-2-u5-e2-example-2':{key:'source62U5E2Example2',resultContract:'single-value',answerVisualRequired:false,pool:[ex2(15,10),ex2(11,7),ex2(12,9)]},
 '6-2-u5-e2-example-3':{key:'source62U5E2Example3',resultContract:'single-value',answerVisualRequired:false,pool:[ex3(3,1,2,0),ex3(4,1,3,1),ex3(5,2,3,2)]},
 '6-2-u5-e2-example-4':{key:'source62U5E2Example4',resultContract:'single-value',answerVisualRequired:false,pool:[ex4(21,35),ex4(21,28),ex4(42,49)]},
 '6-2-u5-e2-mission-1':{key:'source62U5E2Mission1',resultContract:'open-range',answerVisualRequired:false,pool:[m1(40,25),m1(48,36),m1(20,15)]},
 '6-2-u5-e2-mission-2':{key:'source62U5E2Mission2',resultContract:'single-value',answerVisualRequired:false,pool:[m2(6,3),m2(9,6),m2(12,3)]},
 '6-2-u5-e2-mission-3':{key:'source62U5E2Mission3',resultContract:'single-value',answerVisualRequired:false,pool:[m3(6),m3(12),m3(18)]},
 '6-2-u5-e2-mission-4':{key:'source62U5E2Mission4',resultContract:'single-value',answerVisualRequired:false,pool:[m4(314),m4(310),m4(300)]},
 '6-2-u5-e2-mission-5':{key:'source62U5E2Mission5',resultContract:'single-value',answerVisualRequired:false,pool:[m5(6),m5(9),m5(12)]},
 '6-2-u5-e2-mission-6':{key:'source62U5E2Mission6',resultContract:'single-value',answerVisualRequired:false,pool:[m6(20,7,20),m6(12,4,10),m6(16,2,50)]},
};
function build(id,variant){const it=ITEMS[id],i=((variant|0)%it.pool.length+it.pool.length)%it.pool.length,p=it.pool[i];
 return {prompt:wrap(id,i,p.prompt),answer:p.answer,solution:wrap(id,i,p.solution),...(p.answerVisual?{answerVisual:p.answerVisual,answerKeyVisual:true}:{}),
  automaticGrading:false,resultContract:it.resultContract||'single-value',sourceItemId:id,generator:it.key,generationMode:'fixed-verified-pool',
  verifiedPoolIndex:i,variant:i,verifiedVariantCount:it.pool.length,verifiedVariantTarget:3,sourceStructurePreserved:true,sourceExact:false,
  publisherAnswerVerified:false,officialAnswerVerified:false,answerVisualRequired:!!it.answerVisualRequired,...(it.answerAssumption?{answerAssumption:it.answerAssumption}:{})};}
function install(target){const api=target&&target.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;
 const flag='__orig_'+GROUP.replace(/-/g,'_');if(api[flag])return true;
 const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),keys=new Set(Object.values(ITEMS).map(x=>x.key));
 const owns=t=>t&&(ITEMS[t.sourceItemId]||keys.has(t.generatorKey));
 const ok=t=>{const it=t&&ITEMS[t.sourceItemId];return !!it&&t.id===t.sourceItemId&&t.generatorKey===it.key&&t.reviewLocked===false&&t.sourceVerified===true;};
 api.generatorKey=function(t){return owns(t)?(ok(t)?ITEMS[t.sourceItemId].key:''):pk(t);};
 api.generate=function(t,rank,difficulty,seed,variant){return owns(t)?(ok(t)?build(t.sourceItemId,variant===undefined?0:variant):null):pg(t,rank,difficulty,seed,variant);};
 if(Array.isArray(api.names))keys.forEach(k=>{if(!api.names.includes(k))api.names.push(k);});
 Object.defineProperty(api,flag,{value:true});return true;}
const exported=Object.freeze({GROUP,ITEMS,build,install});
root['HSE_ORIG_'+GROUP.replace(/-/g,'_')]=exported;install(root);
})(typeof window!=='undefined'?window:globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 6-2 5단원 개념탐구 3 (복잡한 도형의 넓이 ①) 원문 구조 유형. 원문과 같은 구조·같은 물음, 수만 바꾼 검증 변형 3개씩.
(function(root){'use strict';
const GROUP='6-2-u5-e3';
const ff=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`; // 분수
const mx=(w,n,d)=>`<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n,d)}</span>`; // 대분수
const wrap=(id,i,body)=>`<div class="source6-original" data-source-item-id="${id}" data-pool-index="${i}">${body}</div>`;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};
const ol=steps=>'<ol>'+steps.map(s=>`<li>${s}</li>`).join('')+'</ol>';

// ---- 유리수(정확한 계산) ----
const Q=(n,d)=>{d=d===undefined?1:d;if(d<0){n=-n;d=-d;}const g=gcd(n,d)||1;return {n:n/g,d:d/g};};
const add=(a,b)=>Q(a.n*b.d+b.n*a.d,a.d*b.d);
const sub=(a,b)=>Q(a.n*b.d-b.n*a.d,a.d*b.d);
const mul=(...xs)=>xs.reduce((a,b)=>Q(a.n*b.n,a.d*b.d),Q(1));
const dv=(a,b)=>Q(a.n*b.d,a.d*b.n);
const isDec=d=>{while(d%2===0)d/=2;while(d%5===0)d/=5;return d===1;};
// 소수로 끝나는 수는 소수, 아니면 대분수/진분수(기약분수)
const S=q=>{if(q.d===1)return String(q.n);
 if(isDec(q.d)){let p=0,t=1;while(t%q.d!==0){t*=10;p++;}const v=String(q.n*(t/q.d)).padStart(p+1,'0');const fr=v.slice(-p).replace(/0+$/,'');return v.slice(0,-p)+(fr?'.'+fr:'');}
 const w=Math.floor(q.n/q.d),r=q.n%q.d;return w?mx(w,r,q.d):ff(r,q.d);};
const PI={'3':{q:Q(3),t:'3'},'3.1':{q:Q(31,10),t:'3.1'},'3.14':{q:Q(157,50),t:'3.14'},'22/7':{q:Q(22,7),t:mx(3,1,7)}};

// ---- 그림 도구 (모델 좌표: y 위쪽) ----
const LINE='fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round;stroke-linecap:round';
const DLINE='fill:none;stroke:#222;stroke-width:1.4px;stroke-dasharray:4 3';
const DIM='fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3';
const SHADE='fill:#cfcfcf;stroke:none';
const WHITE='fill:#fff;stroke:#222;stroke-width:1.4px';
const r1=v=>Math.round(v*10)/10;
const rad=a=>a*Math.PI/180;
const arc=(c,r,a0,a1)=>{const n=Math.max(8,Math.ceil(Math.abs(a1-a0)/3));const o=[];for(let i=0;i<=n;i++){const a=rad(a0+(a1-a0)*i/n);o.push([c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)]);}return o;};
const ang=(c,p)=>Math.atan2(p[1]-c[1],p[0]-c[0])*180/Math.PI;
// 선분 PQ를 지름으로 하는 반원 호(점 away 반대쪽), P에서 Q로
const semiArc=(P,Q2,away)=>{const c=[(P[0]+Q2[0])/2,(P[1]+Q2[1])/2],r=Math.hypot(Q2[0]-P[0],Q2[1]-P[1])/2,a=ang(c,P);
 const m1=[c[0]+r*Math.cos(rad(a+90)),c[1]+r*Math.sin(rad(a+90))],m2=[c[0]+r*Math.cos(rad(a-90)),c[1]+r*Math.sin(rad(a-90))];
 const d=m=>Math.hypot(m[0]-away[0],m[1]-away[1]);return d(m1)>d(m2)?arc(c,r,a,a+180):arc(c,r,a,a-180);};
function Fig(k){
 const els=[],bb=[];const T=p=>[p[0]*k,-p[1]*k];
 const ds=(P,close)=>'M'+P.map(p=>r1(p[0])+' '+r1(p[1])).join(' L')+(close?' Z':'');
 const tw=s=>{let w=0;for(const ch of s)w+=/[ㄱ-힣]/.test(ch)?14:(ch===' '?4:(ch==="'"?4:7.6));return w;};
 const f={
  path(pts,style,close){const P=pts.map(T);P.forEach(q=>bb.push(q));els.push(`<path d="${ds(P,close)}" style="${style}"/>`);return f;},
  text(p,s,dx,dy){const q=T(p),x=q[0]+(dx||0),y=q[1]+(dy||0),w=tw(s);bb.push([x-w/2,y-9],[x+w/2,y+9]);
   els.push(`<text x="${r1(x)}" y="${r1(y)}" text-anchor="middle" dominant-baseline="central" style="font-size:14px;fill:#222">${s}</text>`);return f;},
  dot(p){const q=T(p);els.push(`<circle cx="${r1(q[0])}" cy="${r1(q[1])}" r="2.6" style="fill:#222"/>`);return f;},
  dim(A,B,side,label,off,t){off=off||11;t=t===undefined?0.5:t;const a=T(A),b=T(B),L=Math.hypot(b[0]-a[0],b[1]-a[1]);
   const n=[(b[1]-a[1])/L*side,-(b[0]-a[0])/L*side]; // 화면 좌표 법선
   const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],c=[m[0]+n[0]*off*2,m[1]+n[1]*off*2];
   bb.push(a,b,[m[0]+n[0]*off,m[1]+n[1]*off]);
   els.push(`<path d="M${r1(a[0])} ${r1(a[1])} Q${r1(c[0])} ${r1(c[1])} ${r1(b[0])} ${r1(b[1])}" style="${DIM}"/>`);
   const u=1-t,pt=[u*u*a[0]+2*t*u*c[0]+t*t*b[0],u*u*a[1]+2*t*u*c[1]+t*t*b[1]]; // 치수 호 위의 점
   const w=tw(label),g=9+Math.abs(n[0])*w/2;const x=pt[0]+n[0]*g,y=pt[1]+n[1]*g;bb.push([x-w/2,y-9],[x+w/2,y+9]);
   els.push(`<text x="${r1(x)}" y="${r1(y)}" text-anchor="middle" dominant-baseline="central" style="font-size:13px;fill:#222">${label}</text>`);return f;},
  right(V,u1,u2,s){s=s||9;const q=T(V),d1=[u1[0],-u1[1]],d2=[u2[0],-u2[1]];
   const P=[[q[0]+d1[0]*s,q[1]+d1[1]*s],[q[0]+(d1[0]+d2[0])*s,q[1]+(d1[1]+d2[1])*s],[q[0]+d2[0]*s,q[1]+d2[1]*s]];
   els.push(`<path d="${ds(P,false)}" style="fill:none;stroke:#222;stroke-width:1px"/>`);return f;},
  angle(V,a0,a1,rp,label){const q=T(V),P=[];for(let i=0;i<=16;i++){const a=rad(a0+(a1-a0)*i/16);P.push([q[0]+rp*Math.cos(a),q[1]-rp*Math.sin(a)]);}
   els.push(`<path d="${ds(P,false)}" style="fill:none;stroke:#222;stroke-width:1px"/>`);
   const am=rad((a0+a1)/2),x=q[0]+(rp+15)*Math.cos(am),y=q[1]-(rp+15)*Math.sin(am);bb.push([x-14,y-9],[x+14,y+9]);
   els.push(`<text x="${r1(x)}" y="${r1(y)}" text-anchor="middle" dominant-baseline="central" style="font-size:13px;fill:#222">${label}</text>`);return f;},
  render(aria){const xs=bb.map(p=>p[0]),ys=bb.map(p=>p[1]);const x0=Math.min(...xs)-6,y0=Math.min(...ys)-6,w=Math.max(...xs)+6-x0,h=Math.max(...ys)+6-y0;
   return `<svg viewBox="${r1(x0)} ${r1(y0)} ${r1(w)} ${r1(h)}" role="img" aria-label="${aria}" style="width:100%;max-width:360px;height:auto;display:block;margin:8px auto;font-family:inherit">${els.join('')}</svg>`;}};
 return f;}
const cm2=q=>`${S(q)} cm²`;

// ---- 개념탐구: 정사각형 + 반원, 선분 ㄴㅁ·ㄴㄹ ----
function exploration(s){
 const h=s/2,N=[0,0],D=[s,0],R=[s,s],G=[0,s],O=[h,s],M=[h,s+h];
 const f=Fig(230/(1.5*s));
 f.path([N,M,...arc(O,h,90,0)],SHADE,true)
  .path([G,N,D,R],LINE,true).path(arc(O,h,0,180),LINE).path([N,M],LINE).path([N,R],LINE)
  .dot(M).dot(O)
  .text(G,'ㄱ',-12,0).text(N,'ㄴ',-10,10).text(D,'ㄷ',10,10).text(R,'ㄹ',12,0).text(M,'ㅁ',0,-12).text(O,'ㅇ',-3,14)
  .dim(N,D,-1,`${s} cm`);
 const pi=PI['3.1'],t1=Q(h*s,2),t2=Q(h*h,2),sec=dv(mul(Q(h*h),pi.q),Q(4)),tot=add(add(t1,t2),sec);
 const prompt=`<p>다음 그림은 정사각형과 반원을 붙여서 만든 도형입니다. 점 ㅁ이 호 ㄱㄹ의 길이를 반으로 나누는 점이고, 점 ㅇ이 반원의 중심일 때, 색칠한 부분의 넓이를 구하세요. (원주율: ${pi.t})</p>`
  +f.render('정사각형 위에 반원을 붙이고 점 ㄴ과 점 ㅁ, 점 ㄴ과 점 ㄹ을 이은 도형');
 const sol=ol([
  `풀이 기준: 그림처럼 반원은 정사각형 ㄱㄴㄷㄹ의 변 ㄱㄹ 위에 붙어 있고, 색칠한 부분은 선분 ㄴㅁ, 곡선 ㅁㄹ, 선분 ㄹㄴ으로 둘러싸인 부분으로 봅니다.`,
  `반원의 반지름은 ${s} ÷ 2 = ${h} cm입니다. 점 ㅁ은 호 ㄱㄹ의 한가운데 점이므로 선분 ㅇㅁ은 선분 ㄱㄹ과 수직이고 각 ㅁㅇㄹ은 90°입니다.`,
  `색칠한 부분을 삼각형 ㄴㅇㄹ, 삼각형 ㄴㅁㅇ, 부채꼴 ㅁㅇㄹ로 나누어 넓이를 구합니다.`,
  `삼각형 ㄴㅇㄹ은 밑변 ㅇㄹ이 ${h} cm, 높이가 ${s} cm이므로 넓이는 ${h} × ${s} ÷ 2 = ${S(t1)} cm²입니다.`,
  `삼각형 ㄴㅁㅇ은 밑변 ㅇㅁ이 ${h} cm이고, 높이는 점 ㄴ에서 선분 ㅇㅁ을 늘인 직선까지의 거리인 ${h} cm이므로 넓이는 ${h} × ${h} ÷ 2 = ${S(t2)} cm²입니다.`,
  `부채꼴 ㅁㅇㄹ은 반지름이 ${h} cm, 중심각이 90°이므로 넓이는 ${h} × ${h} × ${pi.t} ÷ 4 = ${S(sec)} cm²입니다.`,
  `색칠한 부분의 넓이는 ${S(t1)} + ${S(t2)} + ${S(sec)} = ${S(tot)} cm²입니다.`]);
 return {prompt,answer:cm2(tot),solution:sol};
}

// ---- 직각삼각형 세 변의 반원 (예제 1: 초승달 모양만, Mission 2: 삼각형도 색칠) ----
function lunes(a,b,c,piKey,triShaded){
 const N=[0,0],D=[c,0],G=[a*a/c,a*b/c],O=[c/2,0];
 const f=Fig(250/c);
 const big=(p,q)=>arc(O,c/2,ang(O,p),ang(O,q));
 const l1=[...semiArc(N,G,D),...big(G,N)], l2=[...semiArc(G,D,N),...arc(O,c/2,0,ang(O,G))];
 f.path(l1,SHADE,true).path(l2,SHADE,true);
 if(triShaded)f.path([N,D,G],SHADE,true);
 f.path(arc(O,c/2,0,180),LINE).path([N,D],LINE).path(semiArc(N,G,D),LINE).path(semiArc(G,D,N),LINE).path([N,G,D],LINE);
 const u=p=>{const L=Math.hypot(p[0]-G[0],p[1]-G[1]);return [(p[0]-G[0])/L,(p[1]-G[1])/L];};
 f.right(G,u(N),u(D));
 if(!triShaded)f.dot([G[0]/2,G[1]/2]).dot([(G[0]+c)/2,G[1]/2]).dot(O); // 예제 1 원문에만 중심 점 표시
 f.text(G,'ㄱ',-2,-14).text(N,'ㄴ',-12,8).text(D,'ㄷ',12,8)
  .dim(N,G,-1,`${a} cm`).dim(G,D,-1,`${b} cm`).dim(N,D,-1,`${c} cm`,13);
 const pi=PI[piKey],semi=r2=>dv(mul(r2,pi.q),Q(2)); // r2 = (지름÷2)²
 const ra=Q(a,2),rb=Q(b,2),rc=Q(c,2),sa=semi(mul(ra,ra)),sb=semi(mul(rb,rb)),sc=semi(mul(rc,rc)),sum=add(sa,sb),tri=Q(a*b,2);
 const st=(r,v)=>`${S(r)} × ${S(r)} × ${pi.t} ÷ 2 = ${S(v)}`;
 const q=triShaded?'색칠한 부분의 넓이를 구하세요.':'색칠한 부분의 넓이는 몇 cm²인가요?';
 const prompt=`<p>다음 그림은 삼각형 ㄱㄴㄷ의 세 변을 각각 지름으로 하는 반원을 그린 것입니다. ${q} (원주율: ${pi.t})</p>`
  +f.render('직각삼각형 ㄱㄴㄷ의 세 변을 지름으로 하는 반원을 그린 그림');
 const common=[
  `변 ㄱㄴ, 변 ㄱㄷ을 지름으로 하는 두 반원의 넓이는 각각 ${st(ra,sa)} (cm²), ${st(rb,sb)} (cm²)이고, 합은 ${S(sa)} + ${S(sb)} = ${S(sum)} cm²입니다.`,
  `변 ㄴㄷ을 지름으로 하는 큰 반원의 넓이는 ${st(rc,sc)} (cm²)이므로, 두 작은 반원의 넓이의 합과 같습니다.`];
 let sol,ans;
 if(!triShaded){ans=tri;sol=ol([
  `색칠한 부분의 넓이는 (삼각형 ㄱㄴㄷ의 넓이) + (두 작은 반원의 넓이) − (큰 반원의 넓이)입니다.`,...common,
  `따라서 색칠한 부분의 넓이는 삼각형 ㄱㄴㄷ의 넓이와 같으므로 ${a} × ${b} ÷ 2 = ${S(tri)} cm²입니다.`]);}
 else{ans=mul(tri,Q(2));sol=ol([
  `전체 도형은 삼각형 ㄱㄴㄷ과 두 작은 반원으로 이루어져 있고, 색칠하지 않은 부분은 큰 반원에서 삼각형 ㄱㄴㄷ을 뺀 부분입니다.`,...common,
  `삼각형 ㄱㄴㄷ의 넓이는 ${a} × ${b} ÷ 2 = ${S(tri)} cm²입니다.`,
  `색칠한 부분의 넓이는 (${S(tri)} + ${S(sum)}) − (${S(sc)} − ${S(tri)}) = ${S(ans)} cm²입니다.`]);}
 return {prompt,answer:cm2(ans),solution:sol};
}

// ---- 예제 2: 정사각형 안의 원·반원·사분원 ----
function square4(s){
 const r=s/4,f=Fig(230/s);
 const star=(x,y)=>[...arc([x+r,y+r],r,180,270),...arc([x+r,y-r],r,90,180),...arc([x-r,y-r],r,0,90),...arc([x-r,y+r],r,270,360)];
 [[r,3*r],[3*r,3*r],[r,r],[3*r,r]].forEach(([x,y])=>f.path(star(x,y),SHADE,true));
 f.path([[0,0],[s,0],[s,s],[0,s]],LINE,true);
 [r,2*r,3*r].forEach(y=>f.path([[0,y],[s,y]],LINE));f.path([[2*r,0],[2*r,s]],LINE);
 f.path(arc([2*r,2*r],r,0,360),LINE).path(arc([2*r,s],r,180,360),LINE).path(arc([2*r,0],r,0,180),LINE)
  .path(arc([0,2*r],r,-90,90),LINE).path(arc([s,2*r],r,90,270),LINE)
  .path(arc([0,0],r,0,90),LINE).path(arc([s,0],r,90,180),LINE).path(arc([s,s],r,180,270),LINE).path(arc([0,s],r,270,360),LINE)
  .dim([0,s],[s,s],1,`${s} cm`).dim([0,0],[0,s],1,`${s} cm`);
 const pi=PI['22/7'],sq=Q(4*r*r),c=mul(Q(r*r),pi.q),one=sub(sq,c),tot=mul(one,Q(4));
 const prompt=`<p>다음 그림은 한 변의 길이가 ${s} cm인 정사각형의 안쪽에 원, 반원, 사분원을 그린 것입니다. 색칠한 부분의 넓이를 구하세요. (원주율: ${pi.t})</p>`
  +f.render('정사각형 안에 원, 반원, 사분원을 그리고 그 사이 네 곳을 색칠한 그림');
 const sol=ol([
  `풀이 기준: 그림의 원, 반원, 사분원의 반지름은 모두 같다고 봅니다.`,
  `정사각형의 한 변 ${s} cm에 원의 반지름이 4개 들어가므로 반지름은 ${s} ÷ 4 = ${r} cm입니다.`,
  `색칠한 부분 한 개는 한 변이 ${2*r} cm인 정사각형에서 반지름이 ${r} cm인 사분원 4개, 곧 원 1개를 뺀 것입니다.`,
  `색칠한 부분 한 개의 넓이는 ${2*r} × ${2*r} − ${r} × ${r} × ${pi.t} = ${S(sq)} − ${S(c)} = ${S(one)} cm²입니다.`,
  `색칠한 부분은 4개이므로 넓이는 ${S(one)} × 4 = ${S(tot)} cm²입니다.`]);
 return {prompt,answer:cm2(tot),solution:sol};
}

// ---- 예제 3: 직각삼각형을 꼭짓점 ㄷ을 중심으로 돌리기 ----
function rotateTri(a,b,c,th){
 const N=[0,0],D=[b,0],G=[0,a];
 const rot=p=>{const t=rad(-th),x=p[0]-D[0],y=p[1]-D[1];return [D[0]+x*Math.cos(t)-y*Math.sin(t),D[1]+x*Math.sin(t)+y*Math.cos(t)];};
 const G2=rot(G),N2=rot(N),aG=ang(D,G);
 const f=Fig(220/c);
 f.path([G,...arc(D,c,aG,aG-th),N2,...arc(D,b,180-th,180)],SHADE,true)
  .path([G,N,D],LINE,true).path([G2,N2,D],LINE,true).path(arc(D,c,aG,aG-th),LINE).path(arc(D,b,180-th,180),LINE)
  .right(N,[0,1],[1,0]);
 const u=(p,q)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[0]-p[0])/L,(q[1]-p[1])/L];};
 f.right(N2,u(N2,G2),u(N2,D))
  .text(G,'ㄱ',-12,-6).text(N,'ㄴ',-10,10).text(D,'ㄷ',12,8)
  .dim(N,G,1,`${a} cm`).dim(N,D,-1,`${b} cm`).dim(G,D,-1,`${c} cm`,10,0.72);
 const pi=PI['3'],big=mul(Q(c*c),pi.q,Q(th,360)),sm=mul(Q(b*b),pi.q,Q(th,360)),ans=sub(big,sm);
 const prompt=`<p>다음 그림은 삼각형 ㄱㄴㄷ을 점 ㄷ을 중심으로 ${th}° 회전시킨 것입니다. 색칠한 부분의 넓이를 구하세요. (원주율: ${pi.t})</p>`
  +f.render(`직각삼각형 ㄱㄴㄷ을 점 ㄷ을 중심으로 ${th}도 돌린 그림`);
 const sol=ol([
  `점 ㄱ, 점 ㄴ이 옮겨 간 점을 각각 ㄱ', ㄴ'이라고 하면 색칠한 부분의 넓이는 (부채꼴 ㄱㄷㄱ'의 넓이) + (삼각형 ㄱ'ㄴ'ㄷ의 넓이) − (삼각형 ㄱㄴㄷ의 넓이) − (부채꼴 ㄴㄷㄴ'의 넓이)입니다.`,
  `삼각형 ㄱ'ㄴ'ㄷ은 삼각형 ㄱㄴㄷ을 돌린 것이므로 두 삼각형의 넓이는 같습니다. 따라서 색칠한 부분의 넓이는 (부채꼴 ㄱㄷㄱ'의 넓이) − (부채꼴 ㄴㄷㄴ'의 넓이)입니다.`,
  `부채꼴 ㄱㄷㄱ'은 반지름이 ${c} cm, 중심각이 ${th}°이므로 넓이는 ${c} × ${c} × ${pi.t} × ${ff(th,360)} = ${S(big)} cm²입니다.`,
  `부채꼴 ㄴㄷㄴ'은 반지름이 ${b} cm, 중심각이 ${th}°이므로 넓이는 ${b} × ${b} × ${pi.t} × ${ff(th,360)} = ${S(sm)} cm²입니다.`,
  `색칠한 부분의 넓이는 ${S(big)} − ${S(sm)} = ${S(ans)} cm²입니다.`]);
 return {prompt,answer:cm2(ans),solution:sol};
}

// ---- 예제 4: 직사각형과 두 사분원(부채꼴) ----
function twoSectors(w,h){
 const A=[0,0],B=[w,0],C=[w,h],D=[0,h],y2=h-Math.sqrt(h*h-w*w),phi=360-Math.acos(w/h)*180/Math.PI;
 const f=Fig(240/h);
 f.path([...arc(D,h,270,phi),[w,w],...arc(B,w,90,180)],SHADE,true)
  .path([...arc(D,h,phi,360),[w,h]],SHADE,true)
  .path([A,D,[h,h]],LINE).path([B,A],LINE).path([B,[w,y2]],LINE).path([[w,y2],[w,w]],DLINE).path([[w,w],C],LINE)
  .path(arc(D,h,270,360),LINE).path(arc(B,w,90,180),LINE)
  .right(A,[1,0],[0,1]).right(B,[-1,0],[0,1]).right(C,[-1,0],[0,-1]).right(D,[1,0],[0,-1])
  .dim(A,D,1,`${h} cm`).dim(A,B,-1,`${w} cm`);
 const pi=PI['3.14'],sh=dv(mul(Q(h*h),pi.q),Q(4)),sw=dv(mul(Q(w*w),pi.q),Q(4)),rect=Q(w*h),ans=sub(add(sh,sw),rect);
 const prompt=`<p>다음 그림은 두 부채꼴과 직사각형을 겹쳐 놓은 것입니다. 색칠한 부분의 넓이를 구하세요. (원주율: ${pi.t})</p>`
  +f.render('직사각형과 두 부채꼴을 겹쳐 놓은 그림');
 const sol=ol([
  `두 부채꼴의 넓이를 더하면 직사각형 안의 색칠하지 않은 부분은 한 번, 두 부채꼴이 겹친 부분은 두 번, 직사각형 밖으로 나간 부분은 한 번 들어갑니다. 여기서 직사각형의 넓이를 빼면 색칠한 부분만 남습니다.`,
  `큰 부채꼴은 반지름이 ${h} cm, 중심각이 90°이므로 넓이는 ${h} × ${h} × ${pi.t} ÷ 4 = ${S(sh)} cm²입니다.`,
  `작은 부채꼴은 반지름이 ${w} cm, 중심각이 90°이므로 넓이는 ${w} × ${w} × ${pi.t} ÷ 4 = ${S(sw)} cm²입니다.`,
  `직사각형의 넓이는 ${w} × ${h} = ${S(rect)} cm²입니다.`,
  `색칠한 부분의 넓이는 ${S(sh)} + ${S(sw)} − ${S(rect)} = ${S(ans)} cm²입니다.`]);
 return {prompt,answer:cm2(ans),solution:sol};
}

// ---- Mission 1: 사다리꼴 안의 두 부채꼴 ----
function trapezoid(r){
 const N=[0,0],D=[2*r,0],R=[2*r,r],G=[r,r],M=[r,0];
 const f=Fig(260/(2*r));
 f.path([G,R,...arc(D,r,90,180),...arc(N,r,0,45)],SHADE,true)
  .path([G,N,D,R],LINE,true).path(arc(D,r,90,180),LINE).path(arc(N,r,0,45),LINE) // 2026-11-30 원본 Mission 1에는 ㄱ에서 내린 점선이 없다
  .right(D,[-1,0],[0,1]).right(R,[-1,0],[0,-1])
  .text(G,'ㄱ',-8,-12).text(N,'ㄴ',-10,8).text(D,'ㄷ',12,8).text(R,'ㄹ',12,-8)
  .dim(G,R,1,`${r} cm`).dim(D,R,-1,`${r} cm`).dim(N,M,-1,`${r} cm`).dim(M,D,-1,`${r} cm`);
 const pi=PI['22/7'],trap=Q((r+2*r)*r,2),s45=mul(Q(r*r),pi.q,Q(45,360)),s90=dv(mul(Q(r*r),pi.q),Q(4)),ans=sub(sub(trap,s45),s90);
 const prompt=`<p>다음 그림과 같이 사다리꼴 ㄱㄴㄷㄹ 안에 반지름이 ${r} cm인 부채꼴을 그렸습니다. 색칠한 부분의 넓이를 구하세요. (원주율: ${pi.t})</p>`
  +f.render('사다리꼴 ㄱㄴㄷㄹ 안에 점 ㄴ과 점 ㄷ을 중심으로 하는 부채꼴을 그린 그림');
 const sol=ol([
  `사다리꼴 ㄱㄴㄷㄹ의 넓이는 (${r} + ${2*r}) × ${r} ÷ 2 = ${S(trap)} cm²입니다.`,
  `점 ㄱ에서 변 ㄴㄷ에 수직인 선분을 그으면 길이는 변 ㄹㄷ과 같은 ${r} cm이고, 변 ㄴㄷ과 만나는 점은 점 ㄴ에서 ${2*r} − ${r} = ${r} cm 떨어져 있습니다. 직각을 낀 두 변의 길이가 같은 직각삼각형이 생기므로 각 ㄱㄴㄷ은 45°입니다.`,
  `점 ㄴ을 중심으로 하는 부채꼴은 반지름이 ${r} cm, 중심각이 45°이므로 넓이는 ${r} × ${r} × ${pi.t} × ${ff(45,360)} = ${S(s45)} cm²입니다.`,
  `점 ㄷ을 중심으로 하는 부채꼴은 반지름이 ${r} cm, 중심각이 90°이므로 넓이는 ${r} × ${r} × ${pi.t} ÷ 4 = ${S(s90)} cm²입니다.`,
  `색칠한 부분의 넓이는 ${S(trap)} − ${S(s45)} − ${S(s90)} = ${S(ans)} cm²입니다.`]);
 return {prompt,answer:cm2(ans),solution:sol};
}

// ---- Mission 3: 원 3개가 꼭 맞게 들어간 직사각형 ----
function threeCircles(P){
 const d=P/8,r=d/2,f=Fig(300/(3*d));
 f.path([[0,0],[3*d,0],[3*d,d],[0,d]],SHADE,true).path([[0,0],[3*d,0],[3*d,d],[0,d]],LINE,true);
 [r,3*r,5*r].forEach(x=>f.path(arc([x,r],r,0,360),WHITE,true));
 const pi=PI['22/7'],rect=Q(3*d*d),circ=mul(Q(r*r),pi.q,Q(3)),ans=sub(rect,circ);
 const prompt=`<p>다음 그림에서 직사각형의 둘레가 ${P} cm일 때, 색칠한 부분의 넓이는 몇 cm²인가요? (원주율: ${ff(22,7)})</p>`
  +f.render('직사각형 안에 원 3개가 나란히 들어 있고 원 바깥을 색칠한 그림');
 const sol=ol([
  `풀이 기준: 그림처럼 크기가 같은 원 3개가 서로 맞닿고, 직사각형의 변에 꼭 맞게 들어 있다고 봅니다.`,
  `직사각형의 가로는 원의 지름의 3배, 세로는 원의 지름과 같으므로 둘레는 원의 지름의 (3 + 1) × 2 = 8배입니다.`,
  `원의 지름은 ${P} ÷ 8 = ${d} cm이고, 반지름은 ${d} ÷ 2 = ${r} cm입니다.`,
  `직사각형의 넓이는 ${3*d} × ${d} = ${S(rect)} cm²입니다.`,
  `원 3개의 넓이는 ${r} × ${r} × ${ff(22,7)} × 3 = ${S(circ)} cm²입니다.`,
  `색칠한 부분의 넓이는 ${S(rect)} − ${S(circ)} = ${S(ans)} cm²입니다.`]);
 return {prompt,answer:cm2(ans),solution:sol};
}

// ---- Mission 4: 정사각형 + 반원, 선분 ㄱㅁ·ㅂㅁ ----
function squareSemi(s){
 const h=s/2,G=[0,s],N=[0,0],D=[s,0],R=[s,s],O=[s,h],M=[s+h,h],B=[h,0];
 const f=Fig(250/(1.5*s));
 f.path([G,R,...arc(O,h,90,0)],SHADE,true).path([B,D,...arc(O,h,270,360)],SHADE,true)
  .path([R,G,N,D],LINE).path([R,D],LINE).path(arc(O,h,90,-90),LINE).path([G,M],LINE).path([B,M],LINE)
  .text(G,'ㄱ',-10,-8).text(N,'ㄴ',-10,8).text(D,'ㄷ',0,13).text(R,'ㄹ',0,-13).text(M,'ㅁ',13,0).text(B,'ㅂ',0,13)
  .dim(N,G,1,`${s} cm`);
 const pi=PI['3.1'],q=dv(mul(Q(h*h),pi.q),Q(4)),rt=Q(h*h,2),seg=sub(q,rt),t1=Q(s*h,2),t2=Q(h*h,2),ans=add(add(t1,t2),mul(seg,Q(2)));
 const prompt=`<p>다음 그림은 정사각형과 반원을 이어 붙여서 만든 도형입니다. 곡선 ㄹㅁ과 곡선 ㅁㄷ의 길이가 같고, 선분 ㄴㅂ과 선분 ㅂㄷ의 길이가 같을 때 색칠한 부분의 넓이를 구하세요. (원주율: ${pi.t})</p>`
  +f.render('정사각형 ㄱㄴㄷㄹ의 변 ㄹㄷ에 반원을 붙이고 선분 ㄱㅁ, 선분 ㅂㅁ을 그은 그림');
 const sol=ol([
  `반원의 반지름은 ${s} ÷ 2 = ${h} cm이고, 점 ㅁ은 반원의 호의 한가운데 점이므로 점 ㅁ은 선분 ㄹㄷ에서 ${h} cm 떨어져 있고, 선 ㄱㄹ과 선 ㄴㄷ에서 각각 ${h} cm 떨어져 있습니다.`,
  `선분 ㄹㅁ과 곡선 ㄹㅁ 사이의 넓이는 반지름이 ${h} cm인 사분원에서 직각을 낀 두 변이 ${h} cm인 삼각형을 뺀 것이므로 ${h} × ${h} × ${pi.t} ÷ 4 − ${h} × ${h} ÷ 2 = ${S(q)} − ${S(rt)} = ${S(seg)} cm²입니다. 선분 ㅁㄷ과 곡선 ㅁㄷ 사이의 넓이도 ${S(seg)} cm²입니다.`,
  `삼각형 ㄱㄹㅁ은 밑변 ㄱㄹ이 ${s} cm, 높이가 ${h} cm이므로 넓이는 ${s} × ${h} ÷ 2 = ${S(t1)} cm²입니다.`,
  `선분 ㅂㄷ은 ${s} ÷ 2 = ${h} cm이므로 삼각형 ㅂㄷㅁ의 넓이는 ${h} × ${h} ÷ 2 = ${S(t2)} cm²입니다.`,
  `색칠한 부분의 넓이는 ${S(t1)} + ${S(seg)} + ${S(t2)} + ${S(seg)} = ${S(ans)} cm²입니다.`]);
 return {prompt,answer:cm2(ans),solution:sol};
}

// ---- Mission 5: 직사각형을 점 ㄷ을 중심으로 90° 돌리기 ----
function rotateRect(a,b,c){
 const N=[0,0],D=[a,0],R=[a,b],G=[0,b],G2=[a+b,a],N2=[a,a],R2=[a+b,0];
 const f=Fig(240/Math.max(a+b,c));
 f.path([G,...arc(D,c,ang(D,G),ang(D,G2)),R2,...arc(D,b,0,90)],SHADE,true)
  .path([G,N,D,R],LINE,true).path([N2,G2,R2,D],LINE,true).path([G,D],LINE)
  .path(arc(D,c,ang(D,G),ang(D,G2)),LINE).path(arc(D,b,0,90),LINE)
  .text(G,'ㄱ',-10,-10).text(N,'ㄴ',-10,8).text(D,'ㄷ',0,14).text(R,'ㄹ',0,-14).text(G2,"ㄱ'",14,-4).text(N2,"ㄴ'",-10,10).text(R2,"ㄹ'",10,12)
  .dim(N,G,1,`${b} cm`).dim(N,D,-1,`${a} cm`).dim(G,D,-1,`${c} cm`,8);
 const pi=PI['3.1'],big=dv(mul(Q(c*c),pi.q),Q(4)),sm=dv(mul(Q(b*b),pi.q),Q(4)),ans=sub(big,sm);
 const prompt=`<p>다음 그림과 같이 직사각형 ㄱㄴㄷㄹ을 점 ㄷ을 중심으로 하여 시계 방향으로 90°만큼 돌렸습니다. 색칠한 부분의 넓이를 구하세요. (원주율: ${pi.t})</p>`
  +f.render('직사각형 ㄱㄴㄷㄹ을 점 ㄷ을 중심으로 90도 돌린 그림');
 const sol=ol([
  `색칠한 부분의 넓이는 (부채꼴 ㄱㄷㄱ'의 넓이) + (삼각형 ㄱ'ㄹ'ㄷ의 넓이) − (삼각형 ㄱㄹㄷ의 넓이) − (부채꼴 ㄹㄷㄹ'의 넓이)입니다.`,
  `삼각형 ㄱ'ㄹ'ㄷ은 삼각형 ㄱㄹㄷ을 돌린 것이므로 두 삼각형의 넓이는 같습니다. 따라서 색칠한 부분의 넓이는 (부채꼴 ㄱㄷㄱ'의 넓이) − (부채꼴 ㄹㄷㄹ'의 넓이)입니다.`,
  `부채꼴 ㄱㄷㄱ'은 반지름이 선분 ㄱㄷ의 길이인 ${c} cm, 중심각이 90°이므로 넓이는 ${c} × ${c} × ${pi.t} ÷ 4 = ${S(big)} cm²입니다.`,
  `선분 ㄹㄷ의 길이는 선분 ㄱㄴ과 같은 ${b} cm이므로 부채꼴 ㄹㄷㄹ'의 넓이는 ${b} × ${b} × ${pi.t} ÷ 4 = ${S(sm)} cm²입니다.`,
  `색칠한 부분의 넓이는 ${S(big)} − ${S(sm)} = ${S(ans)} cm²입니다.`]);
 return {prompt,answer:cm2(ans),solution:sol};
}

// ---- Mission 6: 직각이등변삼각형 + 반원 + 45° 부채꼴 ----
function triSemiSector(L){
 const h=L/2,A=[0,0],B=[L,0],C=[L,L],O=[L,h],Qp=[h,h],P=[L/Math.SQRT2,L/Math.SQRT2];
 const f=Fig(220/L);
 f.path(arc(O,h,90,180),SHADE,true).path([...arc(O,h,180,270),...arc(A,L,0,45)],SHADE,true)
  .path([A,B,C],LINE,true).path(arc(O,h,90,180),LINE).path(arc(O,h,180,270),DLINE).path(arc(A,L,0,45),LINE)
  .right(B,[-1,0],[0,1]).angle(A,0,45,24,'45°')
  .dim(A,B,-1,`${L} cm`).dim(A,P,1,`${L} cm`);
 const pi=PI['22/7'],semi=dv(mul(Q(h*h),pi.q),Q(2)),sec=mul(Q(L*L),pi.q,Q(45,360)),tri=Q(L*L,2),ans=sub(add(semi,sec),tri);
 const prompt=`<p>다음 도형은 직각삼각형, 반원, 부채꼴을 겹쳐 놓은 것입니다. 색칠한 부분의 넓이를 구하세요. (원주율: ${pi.t})</p>`
  +f.render('한 각이 45도인 직각삼각형에 반원과 부채꼴을 겹쳐 놓은 그림');
 const sol=ol([
  `직각삼각형의 한 각이 45°이므로 나머지 한 각도 45°이고, 직각을 낀 두 변의 길이는 ${L} cm로 같습니다. 그래서 반원의 지름은 ${L} cm, 반지름은 ${L} ÷ 2 = ${h} cm입니다.`,
  `반원과 부채꼴을 합치면 직각삼각형이 빈틈없이 덮이고, 두 도형이 겹친 부분은 두 번 들어갑니다. 그래서 (반원의 넓이) + (부채꼴의 넓이) − (직각삼각형의 넓이)는 두 도형이 겹친 부분과 반원 중 삼각형 밖으로 나간 부분, 곧 색칠한 부분의 넓이입니다.`,
  `반원의 넓이는 ${h} × ${h} × ${pi.t} ÷ 2 = ${S(semi)} cm²입니다.`,
  `부채꼴은 반지름이 ${L} cm, 중심각이 45°이므로 넓이는 ${L} × ${L} × ${pi.t} × ${ff(45,360)} = ${S(sec)} cm²입니다.`,
  `직각삼각형의 넓이는 ${L} × ${L} ÷ 2 = ${S(tri)} cm²입니다.`,
  `색칠한 부분의 넓이는 ${S(semi)} + ${S(sec)} − ${S(tri)} = ${S(ans)} cm²입니다.`]);
 return {prompt,answer:cm2(ans),solution:sol};
}

const SQ='정사각형의 원·반원·사분원 반지름이 모두 같다고 봅니다.';
const ITEMS={
 '6-2-u5-e3-exploration':{key:'source62U5E3Exploration1',answerAssumption:'색칠한 부분은 선분 ㄴㅁ, 곡선 ㅁㄹ, 선분 ㄹㄴ으로 둘러싸인 부분으로 봅니다.',pool:[exploration(16),exploration(12),exploration(20)]},
 '6-2-u5-e3-example-1':{key:'source62U5E3Example1',pool:[lunes(12,16,20,'3.14',false),lunes(18,24,30,'3.14',false),lunes(10,24,26,'3.14',false)]},
 '6-2-u5-e3-example-2':{key:'source62U5E3Example2',answerAssumption:SQ,pool:[square4(8),square4(12),square4(16)]},
 '6-2-u5-e3-example-3':{key:'source62U5E3Example3',pool:[rotateTri(20,15,25,72),rotateTri(16,12,20,75),rotateTri(24,18,30,80)]},
 '6-2-u5-e3-example-4':{key:'source62U5E3Example4',pool:[twoSectors(14,18),twoSectors(12,14),twoSectors(16,18)]},
 '6-2-u5-e3-mission-1':{key:'source62U5E3Mission1',pool:[trapezoid(14),trapezoid(28),trapezoid(42)]},
 '6-2-u5-e3-mission-2':{key:'source62U5E3Mission2',pool:[lunes(12,9,15,'3',true),lunes(16,12,20,'3',true),lunes(8,6,10,'3',true)]},
 '6-2-u5-e3-mission-3':{key:'source62U5E3Mission3',answerAssumption:'크기가 같은 원 3개가 서로 맞닿고 직사각형의 변에 꼭 맞게 들어 있다고 봅니다.',pool:[threeCircles(64),threeCircles(48),threeCircles(80)]},
 '6-2-u5-e3-mission-4':{key:'source62U5E3Mission4',pool:[squareSemi(16),squareSemi(12),squareSemi(24)]},
 '6-2-u5-e3-mission-5':{key:'source62U5E3Mission5',pool:[rotateRect(6,8,10),rotateRect(12,16,20),rotateRect(18,24,30)]},
 '6-2-u5-e3-mission-6':{key:'source62U5E3Mission6',pool:[triSemiSector(14),triSemiSector(28),triSemiSector(42)]},
};
function build(id,variant){const it=ITEMS[id],i=((variant|0)%it.pool.length+it.pool.length)%it.pool.length,p=it.pool[i];
 return {prompt:wrap(id,i,p.prompt),answer:p.answer,solution:wrap(id,i,p.solution),...(p.answerVisual?{answerVisual:p.answerVisual,answerKeyVisual:true}:{}),
  automaticGrading:false,resultContract:it.resultContract||'single-value',sourceItemId:id,generator:it.key,generationMode:'fixed-verified-pool',
  verifiedPoolIndex:i,variant:i,verifiedVariantCount:it.pool.length,verifiedVariantTarget:3,sourceStructurePreserved:true,sourceExact:false,
  publisherAnswerVerified:false,officialAnswerVerified:false,answerVisualRequired:!!it.answerVisualRequired,...(it.answerAssumption?{answerAssumption:it.answerAssumption}:{})};}
function install(target){const api=target&&target.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;
 const flag='__orig_'+GROUP.replace(/-/g,'_');if(api[flag])return true;
 const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),keys=new Set(Object.values(ITEMS).map(x=>x.key));
 const owns=t=>t&&(ITEMS[t.sourceItemId]||keys.has(t.generatorKey));
 const ok=t=>{const it=t&&ITEMS[t.sourceItemId];return !!it&&t.id===t.sourceItemId&&t.generatorKey===it.key&&t.reviewLocked===false&&t.sourceVerified===true;};
 api.generatorKey=function(t){return owns(t)?(ok(t)?ITEMS[t.sourceItemId].key:''):pk(t);};
 api.generate=function(t,rank,difficulty,seed,variant){return owns(t)?(ok(t)?build(t.sourceItemId,variant===undefined?0:variant):null):pg(t,rank,difficulty,seed,variant);};
 if(Array.isArray(api.names))keys.forEach(k=>{if(!api.names.includes(k))api.names.push(k);});
 Object.defineProperty(api,flag,{value:true});return true;}
const exported=Object.freeze({GROUP,ITEMS,build,install});
root['HSE_ORIG_'+GROUP.replace(/-/g,'_')]=exported;install(root);
})(typeof window!=='undefined'?window:globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 6-2 5단원 개념탐구 5 (자취의 길이와 넓이) 원문 구조 유형. 고정 검증 풀 3개씩.
(function(root){'use strict';
const GROUP='6-2-u5-e5';
const ff=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`; // 분수
const mx=(w,n,d)=>`<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n,d)}</span>`; // 대분수
const wrap=(id,i,body)=>`<div class="source6-original" data-source-item-id="${id}" data-pool-index="${i}">${body}</div>`;

// ---------- 공통 도구 ----------
const F=x=>Math.round(x*10000)/10000;           // 소수 정리
const N=x=>String(F(x));                       // 수 → 글자
const p1=x=>String(Math.round(x*10)/10);         // 그림 좌표
const ST='stroke:#222;stroke-width:1.4px';
const DIM='fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3';
const SHADE='#e8e4dc';
const svg=(w,h,body,label)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:360px;height:auto;display:block;margin:8px auto;font-family:inherit">${body}</svg>`;
const ln=(x1,y1,x2,y2,st)=>`<line x1="${p1(x1)}" y1="${p1(y1)}" x2="${p1(x2)}" y2="${p1(y2)}" style="${st||ST}"/>`;
const pl=(pts,fill,st)=>`<polygon points="${pts.map(p=>p1(p[0])+','+p1(p[1])).join(' ')}" style="fill:${fill||'none'};${st||ST}"/>`;
const ci=(cx,cy,r,fill,st)=>`<circle cx="${p1(cx)}" cy="${p1(cy)}" r="${p1(r)}" style="fill:${fill||'none'};${st||ST}"/>`;
const dot=(x,y)=>`<circle cx="${p1(x)}" cy="${p1(y)}" r="2.6" style="fill:#222"/>`;
const tx=(x,y,s,a,sz)=>`<text x="${p1(x)}" y="${p1(y)}" text-anchor="${a||'middle'}" dominant-baseline="middle" style="font-size:${sz||13}px;fill:#222">${s}</text>`;
const tw=s=>String(s).replace(/<[^>]+>/g,'').length*7.4;
// 선분 (x1,y1)-(x2,y2)에 걸친 점선 치수 호와 길이 글자. side=1이면 진행 방향의 왼쪽(화면 기준), -1이면 오른쪽.
function dim(x1,y1,x2,y2,lab,side,off){off=off||11;const mx_=(x1+x2)/2,my=(y1+y2)/2,dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy);
 let nx=dy/len,ny=-dx/len;if(side<0){nx=-nx;ny=-ny;}
 const cx=mx_+nx*off*2,cy=my+ny*off*2,ex=8+Math.abs(nx)*tw(lab)/2+Math.abs(ny)*4;
 return `<path d="M${p1(x1)} ${p1(y1)} Q${p1(cx)} ${p1(cy)} ${p1(x2)} ${p1(y2)}" style="${DIM}"/>`+tx(mx_+nx*(off+ex),my+ny*(off+ex),lab);}
// 꼭짓점 (vx,vy)에서 화면 각도 a1→a2(도, 반시계 = 위쪽) 사이의 각호
function arcAt(vx,vy,a1,a2,r){const q=d=>[vx+r*Math.cos(d*Math.PI/180),vy-r*Math.sin(d*Math.PI/180)];const s=q(a1),e=q(a2);
 return `<path d="M${p1(s[0])} ${p1(s[1])} A${r} ${r} 0 0 0 ${p1(e[0])} ${p1(e[1])}" style="fill:none;stroke:#222;stroke-width:1px"/>`;}
// 직각 표시: 꼭짓점과 두 방향(단위벡터)
function rmark(vx,vy,u,v,s){s=s||8;const a=[vx+u[0]*s,vy+u[1]*s],b=[vx+u[0]*s+v[0]*s,vy+u[1]*s+v[1]*s],c=[vx+v[0]*s,vy+v[1]*s];
 return `<polyline points="${p1(a[0])},${p1(a[1])} ${p1(b[0])},${p1(b[1])} ${p1(c[0])},${p1(c[1])}" style="fill:none;stroke:#222;stroke-width:1px"/>`;}
function arrowHead(x,y,ang){const a=ang*Math.PI/180,l=8,w=4;const bx=x-l*Math.cos(a),by=y-l*Math.sin(a);
 return `<polygon points="${p1(x)},${p1(y)} ${p1(bx-w*Math.sin(a))},${p1(by+w*Math.cos(a))} ${p1(bx+w*Math.sin(a))},${p1(by-w*Math.cos(a))}" style="fill:#222"/>`;}
function wavy(x1,y1,x2,y2,n){const pts=[];const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len;
 for(let i=0;i<=n*8;i++){const t=i/(n*8),s=Math.sin(t*n*2*Math.PI)*5;pts.push(p1(x1+dx*t+nx*s)+','+p1(y1+dy*t+ny*s));}
 return `<polyline points="${pts.join(' ')}" style="fill:none;stroke:#222;stroke-width:1.2px"/>`;}

// ---------- 개념탐구: ㄱ자 상자 둘레를 도는 원 ----------
function figExplore(P){const {r,a,b,c,d}=P,w=a-c,s=200/Math.max(a,b),x0=78,y0=34+b*s;
 const X=x=>x0+x*s,Y=y=>y0-y*s;
 const pts=[[0,0],[a,0],[a,b],[w,b],[w,d],[0,d]].map(p=>[X(p[0]),Y(p[1])]);
 const cx=X(a+r),cy=Y(b-r),R=r*s;
 return svg(Math.round(X(a)+2*R+62),Math.round(y0+44),
  pl(pts,SHADE)+ci(cx,cy,R,SHADE)+dot(cx,cy)+ln(cx,cy,cx+R,cy,'stroke:#222;stroke-width:1px')
  +`<path d="M${p1(cx)} ${p1(cy)} Q${p1(cx+R/2)} ${p1(cy-R*0.9)} ${p1(cx+R)} ${p1(cy)}" style="${DIM}"/>`+tx(cx+R+6,cy-R*0.75,r+' cm','start')
  +dim(X(w),Y(b),X(a),Y(b),c+' cm',1)+dim(X(a),Y(0),X(a),Y(b),b+' cm',1)+dim(X(0),Y(0),X(a),Y(0),a+' cm',-1)+dim(X(0),Y(0),X(0),Y(d),d+' cm',1),
  '상자 모양과 원 모양 로봇');}
function itemExplore(P){const {r,a,b,c,d}=P,w=a-c,per=2*a+2*b,arc=F(2*r*3/4),len=F(per-2*r+5*arc);
 const strip=(a+b+c+d)*2*r,q=F(2*r*2*r*3/4),pocket=F(r*r-r*r*3/4),sq=F(4*r*r-pocket),area=F(strip+5*q+sq);
 return {prompt:`<p>바닥면이 반지름 ${r} cm인 원 모양 로봇이 있습니다. 이 로봇이 그림과 같은 상자의 바깥쪽 둘레를 따라 한 바퀴 돌았을 때, 원의 중심이 움직인 거리를 구하세요. 또, 원이 지나간 부분의 넓이도 구하세요. (단, 도형의 이웃한 변은 모두 서로 수직이고, 원주율은 3으로 계산합니다.)</p>`+figExplore(P),
  answer:`${N(len)} cm, ${N(area)} cm²`,
  solution:`<ol><li>들어간 부분의 가로는 ${a}−${c}=${w} (cm), 세로는 ${b}−${d}=${b-d} (cm)이고, 상자의 둘레는 ${a}+${b}+${c}+${w}+${b-d}+${d}=${per} (cm)입니다.</li>`
  +`<li>원의 중심은 변에서 ${r} cm 떨어져 움직입니다. 바깥으로 튀어나온 꼭짓점 5곳에서는 반지름 ${r} cm인 원의 ${ff(1,4)}만큼 돌고, 안으로 들어간 꼭짓점 1곳에서는 그 꼭짓점에 닿은 두 변에서 ${r} cm씩 덜 움직입니다.</li>`
  +`<li>곧게 움직인 거리는 ${per}−${r}−${r}=${per-2*r} (cm), 꼭짓점에서 돈 거리는 ${2*r}×3×${ff(1,4)}×5=${N(5*arc)} (cm)이므로 중심이 움직인 거리는 ${per-2*r}+${N(5*arc)}=${N(len)} (cm)입니다.</li>`
  +`<li>원이 지나간 부분은 폭이 지름 ${2*r} cm인 띠입니다. 길이가 ${a} cm, ${b} cm, ${c} cm, ${d} cm인 변을 따라 생긴 직사각형 넓이는 (${a}+${b}+${c}+${d})×${2*r}=${strip} (cm²)이고, 튀어나온 꼭짓점 5곳에 생긴 반지름 ${2*r} cm인 원의 ${ff(1,4)}의 넓이는 ${2*r}×${2*r}×3×${ff(1,4)}×5=${N(5*q)} (cm²)입니다.</li>`
  +`<li>들어간 부분(한 변이 ${2*r} cm인 정사각형)에서는 안쪽 구석을 원이 닿지 못합니다. 닿지 못하는 부분은 한 변이 ${r} cm인 정사각형에서 반지름 ${r} cm인 원의 ${ff(1,4)}을 뺀 ${r*r}−${N(r*r*3/4)}=${N(pocket)} (cm²)이므로 이 정사각형에서 지나간 넓이는 ${4*r*r}−${N(pocket)}=${N(sq)} (cm²)입니다.</li>`
  +`<li>원이 지나간 부분의 넓이는 ${strip}+${N(5*q)}+${N(sq)}=${N(area)} (cm²)입니다.</li></ol>`};}

// ---------- 예제 5-1: 움푹 들어간 길을 따라 굴린 원 ----------
function figEx1(P){const {r,l1,h,m,l2}=P,tot=l1+m+l2,s=290/(tot+2*r),x0=34+r*s,y0=20+2*r*s+8;const X=x=>x0+x*s,Y=y=>y0+y*s,R=r*s;
 const path=`<polyline points="${[[0,0],[l1,0],[l1,h],[l1+m,h],[l1+m,0],[tot,0]].map(p=>p1(X(p[0]))+','+p1(Y(p[1]))).join(' ')}" style="fill:none;${ST}"/>`;
 return svg(Math.round(X(tot)+R+22),Math.round(Y(h)+40),
  path+ci(X(0),Y(-r),R,SHADE)+ci(X(tot),Y(-r),R,SHADE)+dot(X(0),Y(-r))+ln(X(0),Y(-r),X(0)+R,Y(-r),'stroke:#222;stroke-width:1px')
  +`<path d="M${p1(X(0))} ${p1(Y(-r))} Q${p1(X(0)+R/2)} ${p1(Y(-r)-R*0.9)} ${p1(X(0)+R)} ${p1(Y(-r))}" style="${DIM}"/>`+tx(X(0)+R+5,Y(-r)-R*0.75,r+' cm','start')
  +dim(X(0),Y(0),X(l1),Y(0),l1+' cm',-1,8)+dim(X(l1),Y(0),X(l1),Y(h),h+' cm',1,8)+dim(X(l1),Y(h),X(l1+m),Y(h),m+' cm',-1,8)
  +dim(X(l1+m),Y(h),X(l1+m),Y(0),h+' cm',1,8)+dim(X(l1+m),Y(0),X(tot),Y(0),l2+' cm',-1,8),'움푹 들어간 길과 원');}
function itemEx1(P){const {r,l1,h,m,l2}=P,st=l1+(h-r)+(m-2*r)+(h-r)+l2,arc=F(2*r*3.14/4),len=F(st+2*arc);
 return {prompt:`<p>반지름이 ${r} cm인 원을 그림과 같은 길을 따라 굴렸습니다. 원의 중심이 지나간 거리는 몇 cm인지 구하세요. (원주율: 3.14)</p>`+figEx1(P),
  answer:`${N(len)} cm`,
  solution:`<ol><li>원의 중심은 길에서 항상 ${r} cm 떨어져 움직입니다.</li>`
  +`<li>움푹 들어간 곳의 위쪽 두 모서리에서는 중심이 반지름 ${r} cm인 원의 ${ff(1,4)}만큼 돌아서 내려가거나 올라옵니다. 이 거리는 2×${r}×3.14×${ff(1,4)}×2=${N(2*arc)} (cm)입니다.</li>`
  +`<li>움푹 들어간 바닥의 두 구석에서는 원이 벽과 바닥에 동시에 닿으므로 중심은 벽을 따라 ${h}−${r}=${h-r} (cm)씩, 바닥을 따라 ${m}−${r}−${r}=${m-2*r} (cm)만 움직입니다.</li>`
  +`<li>곧게 움직인 거리는 ${l1}+${h-r}+${m-2*r}+${h-r}+${l2}=${st} (cm)입니다.</li>`
  +`<li>원의 중심이 지나간 거리는 ${st}+${N(2*arc)}=${N(len)} (cm)입니다.</li></ol>`};}

// ---------- 예제 5-2: 고정된 두 원 둘레를 도는 원 ----------
function figEx2(){const R=32,c=[[52,128],[52+2*R,128]],g=[c[1][0]+2*R*Math.cos(50*Math.PI/180),c[1][1]-2*R*Math.sin(50*Math.PI/180)];
 return svg(Math.round(g[0]+R+16),Math.round(c[0][1]+R+14),
  ci(c[0][0],c[0][1],R)+ci(c[1][0],c[1][1],R)+ci(g[0],g[1],R)+dot(c[0][0],c[0][1])+dot(c[1][0],c[1][1])+dot(g[0],g[1])
  +tx(c[0][0]-12,c[0][1]-10,'ㄷ',null,14)+tx(c[1][0]-12,c[1][1]-10,'ㄴ',null,14)+tx(g[0]+12,g[1]-10,'ㄱ',null,14),'서로 닿아 있는 세 원 ㄱ, ㄴ, ㄷ');}
function itemEx2(P){const {r}=P;const num=248*r,den=15,g=(x,y)=>y?g(y,x%y):x,k=g(num,den),n=num/k,d=den/k,W=Math.floor(n/d),one=2*2*r*3.1;
 const half=(()=>{const nn=124*r,dd=15,kk=g(nn,dd),a=nn/kk,b=dd/kk;return b===1?String(a):mx(Math.floor(a/b),a%b,b);})();
 return {prompt:`<p>그림과 같이 반지름이 각각 ${r} cm인 세 원 ㄱ, ㄴ, ㄷ이 서로 닿아 있습니다. 원 ㄴ과 원 ㄷ은 움직이지 않게 고정하고, 원 ㄱ이 원 ㄴ과 원 ㄷ의 둘레를 따라 한 바퀴 돌았을 때, 원 ㄱ의 중심이 움직인 거리는 몇 cm인지 구하세요. (원주율: 3.1)</p>`+figEx2(),
  answer:`${mx(W,n%d,d)} cm`,
  solution:`<ol><li>원 ㄱ의 중심은 원 ㄴ, 원 ㄷ의 중심에서 반지름의 2배인 ${2*r} cm 떨어진 곳을 지나므로, 원 ㄴ과 원 ㄷ의 중심을 각각 중심으로 하는 반지름 ${2*r} cm인 원의 일부를 그립니다.</li>`
  +`<li>원 ㄱ이 원 ㄴ과 원 ㄷ에 동시에 닿을 때 세 원의 중심을 이으면 세 변이 모두 ${2*r} cm인 정삼각형이 되므로 한 각은 60°입니다.</li>`
  +`<li>그래서 원 ㄱ의 중심은 원 ㄴ, 원 ㄷ의 중심을 중심으로 각각 360°−60°−60°=240°씩 돕니다.</li>`
  +`<li>한 쪽에서 움직인 거리는 2×${2*r}×3.1×${ff(240,360)}=${N(one)}×${ff(2,3)}=${half} (cm)입니다.</li>`
  +`<li>원 ㄱ의 중심이 움직인 거리는 ${half}×2=${mx(W,n%d,d)} (cm)입니다.</li></ol>`};}

// ---------- 예제 5-3: 직각삼각형을 굴릴 때 꼭짓점 ㄴ ----------
function figEx3(P){const {a}=P,u=60,L=[60,170],D=[60+u,170],G=[60+u,170-u*Math.sqrt(3)];
 return svg(330,215,
  ln(18,170,312,170)+pl([L,D,G])+arcAt(L[0],L[1],0,60,16)+tx(L[0]+27,L[1]-11,'60°',null,12)+rmark(D[0],D[1],[-1,0],[0,-1],8)
  +dim(L[0],L[1],D[0],D[1],a+' cm',-1,8)+dim(L[0],L[1],G[0],G[1],2*a+' cm',1,10)
  +tx(G[0],G[1]-12,'ㄱ',null,14)+tx(L[0]-12,L[1]+12,'ㄴ',null,14)+tx(D[0]+12,D[1]+12,'ㄷ',null,14)
  +`<path d="M150 64 Q190 52 214 82" style="fill:none;stroke:#222;stroke-width:1.2px"/>`+arrowHead(214,82,55),'직선 위의 삼각형 ㄱㄴㄷ');}
function itemEx3(P){const {a}=P,s1=F(2*a*3/4),s2=F(2*2*a*3*150/360),len=F(s1+s2);
 return {prompt:`<p>그림과 같은 삼각형 ㄱㄴㄷ을 직선 위에서 화살표 방향으로 한 바퀴 굴렸을 때, 점 ㄴ이 움직인 거리는 몇 cm인지 구하세요. (원주율: 3)</p>`+figEx3(P),
  answer:`${N(len)} cm`,
  solution:`<ol><li>삼각형의 세 각의 합은 180°이므로 ∠ㄱ=180°−90°−60°=30°입니다.</li>`
  +`<li>먼저 점 ㄷ을 중심으로 180°−90°=90°만큼 돕니다. 이때 점 ㄴ은 반지름 ${a} cm인 원의 일부를 그리므로 2×${a}×3×${ff(90,360)}=${N(s1)} (cm) 움직입니다.</li>`
  +`<li>다음에 점 ㄱ을 중심으로 180°−30°=150°만큼 돕니다. 이때 점 ㄴ은 반지름 ${2*a} cm인 원의 일부를 그리므로 2×${2*a}×3×${ff(150,360)}=${N(s2)} (cm) 움직입니다.</li>`
  +`<li>마지막으로 점 ㄴ을 중심으로 돌 때는 점 ㄴ이 움직이지 않습니다.</li>`
  +`<li>점 ㄴ이 움직인 거리는 ${N(s1)}+${N(s2)}=${N(len)} (cm)입니다.</li></ol>`};}

// ---------- 예제 5-4 / Mission 6: 울타리 꼭짓점에 묶인 동물 ----------
// 원본의 양·소 삽화를 알아볼 수 있게 간단한 선 그림으로 그린다. (cx,cy)는 몸통 가운데.
function animalIcon(kind,cx,cy){const o='stroke:#222;stroke-width:1.1px',e=(x,y,rx,ry,fill,st)=>`<ellipse cx="${p1(x)}" cy="${p1(y)}" rx="${rx}" ry="${ry}" style="fill:${fill};${st||o}"/>`;
 const leg=(x)=>`<rect x="${p1(cx+x)}" y="${p1(cy+7)}" width="3" height="9" style="fill:#fff;${o}"/>`;
 if(kind==='sheep')return leg(-13)+leg(-5)+leg(5)+leg(12)
  +e(cx+16,cy-6,6,7,'#555','stroke:#222;stroke-width:1px')+e(cx+22,cy-11,2,3.5,'#555','stroke:#222;stroke-width:1px')
  +[[-14,-2],[-6,-6],[3,-6],[11,-2],[-12,6],[-2,8],[8,6]].map(q=>`<circle cx="${p1(cx+q[0])}" cy="${p1(cy+q[1])}" r="8" style="fill:#fff;${o}"/>`).join('')
  +`<circle cx="${p1(cx-2)}" cy="${p1(cy)}" r="10" style="fill:#fff;stroke:none"/>`;
 return leg(-15)+leg(-7)+leg(8)+leg(15)
  +`<path d="M${p1(cx-22)} ${p1(cy-2)} q-6 4 -4 12" style="fill:none;${o}"/>`
  +e(cx,cy,24,11,'#fff')+e(cx-8,cy-3,6,4,'#222','stroke:none')+e(cx+9,cy+3,5,4,'#222','stroke:none')
  +e(cx+27,cy-4,8,7,'#fff')+e(cx+32,cy-1,4,3,'#d8c9bf','stroke:#222;stroke-width:1px')+`<path d="M${p1(cx+23)} ${p1(cy-10)} l-3 -5 M${p1(cx+31)} ${p1(cy-10)} l3 -5" style="fill:none;${o}"/>`;}
function figTie(P,animal,topDim){const {L,w,h}=P,s=150/Math.max(w,h*1.4),x0=130,y0=46+h*s;const X=x=>x0+x*s,Y=y=>y0-y*s;
 const W=Math.round(X(w)+70),H=Math.round(y0+88),kind=animal==='양'?'sheep':'cow';
 return svg(W,H,pl([[X(0),Y(0)],[X(w),Y(0)],[X(w),Y(h)],[X(0),Y(h)]],SHADE,'stroke:#222;stroke-width:1.8px')+dot(X(0),Y(0))
  +wavy(X(0),Y(0),X(0),Y(0)+46,4)+animalIcon(kind,X(0)+(kind==='sheep'?-26:30),Y(0)+62)
  +(topDim?dim(X(0),Y(h),X(w),Y(h),w+' m',1):dim(X(0),Y(0),X(w),Y(0),w+' m',-1))+dim(X(w),Y(0),X(w),Y(h),h+' m',-1),'직사각형 울타리와 끈에 묶인 '+animal);}
function itemTie(P,ex){const {L,w,h,pi}=P,big=F(L*L*pi*3/4),a1=L-w,a2=L-h,s1=F(a1*a1*pi/4),s2=F(a2*a2*pi/4),tot=F(big+s1+s2);
 const an=ex?'양':'소',eun=ex?'양은':'소는',rope=ex?'끈':'줄',pis=String(pi);
 const prompt=ex?`<p>그림과 같이 직사각형 모양 울타리의 한 꼭짓점에 양 한 마리를 길이가 ${L} m인 끈으로 묶어 놓았습니다. 이 양이 움직일 수 있는 범위의 넓이는 몇 m²인지 구하세요. (단, 양은 울타리 안으로 들어갈 수 없고 양의 크기는 생각하지 않으며, 원주율은 3으로 계산합니다.)</p>`
  :`<p>풀밭에 다음 그림과 같이 가로가 ${w} m, 세로가 ${h} m인 직사각형 모양으로 울타리를 치고 울타리의 한 귀퉁이에 길이가 ${L} m인 줄로 소를 묶어 두었습니다. 이 소가 풀을 뜯을 수 있는 풀밭의 넓이는 최대한 몇 m²인가요? (원주율: 3.1)</p>`;
 return {prompt:prompt+figTie(P,an,!ex),answer:`${N(tot)} m²`,
  solution:`<ol>${ex?'':'<li>풀이 기준: 소는 울타리 안으로 들어갈 수 없고, 소의 크기는 생각하지 않습니다.</li>'}<li>${eun} 울타리 안으로 들어갈 수 없으므로 묶인 꼭짓점을 중심으로 반지름 ${L} m인 원의 ${ff(3,4)}만큼 움직일 수 있습니다. 넓이는 ${L}×${L}×${pis}×${ff(3,4)}=${N(big)} (m²)입니다.</li>`
  +`<li>길이 ${w} m인 변을 따라 ${rope}을 감으면 ${rope}이 ${L}−${w}=${a1} (m) 남으므로, 그 끝 꼭짓점을 중심으로 반지름 ${a1} m인 원의 ${ff(1,4)}만큼 더 움직입니다. 넓이는 ${a1}×${a1}×${pis}×${ff(1,4)}=${N(s1)} (m²)입니다.</li>`
  +`<li>길이 ${h} m인 변을 따라 ${rope}을 감으면 ${rope}이 ${L}−${h}=${a2} (m) 남으므로, 반지름 ${a2} m인 원의 ${ff(1,4)}만큼 더 움직입니다. 넓이는 ${a2}×${a2}×${pis}×${ff(1,4)}=${N(s2)} (m²)입니다.</li>`
  +`<li>세 부분은 서로 겹치지 않으므로 움직일 수 있는 넓이는 ${N(big)}+${N(s1)}+${N(s2)}=${N(tot)} (m²)입니다.</li></ol>`};}

// ---------- Mission 1: 사각형 둘레를 도는 원 ----------
function quadPts(P){const {bt,rt,tp,lf}=P,th=67*Math.PI/180,A=[0,0],B=[bt,0],D=[lf*Math.cos(th),lf*Math.sin(th)];
 const dx=B[0]-D[0],dy=B[1]-D[1],dd=Math.hypot(dx,dy),aa=(tp*tp-rt*rt+dd*dd)/(2*dd),hh=Math.sqrt(tp*tp-aa*aa),mx_=D[0]+aa*dx/dd,my=D[1]+aa*dy/dd;
 const C=[mx_-hh*dy/dd,my+hh*dx/dd];return [A,B,C,D];}
function figM1(P){const q=quadPts(P),s=250/P.bt,X=p=>[p[0]*s,-p[1]*s];
 const [A,B,C,D]=q.map(X),R=P.r*s,ux=(C[0]-D[0]),uy=(C[1]-D[1]),ul=Math.hypot(ux,uy),ex=ux/ul,ey=uy/ul,nx=ey,ny=-ex; // 바깥쪽 법선
 const T=[D[0]+ux*0.2,D[1]+uy*0.2],O=[T[0]+nx*R,T[1]+ny*R],cen=[(A[0]+B[0]+C[0]+D[0])/4,(A[1]+B[1]+C[1]+D[1])/4];
 const side=(p,q2)=>{const dx=q2[0]-p[0],dy=q2[1]-p[1],mxx=(p[0]+q2[0])/2,myy=(p[1]+q2[1])/2;return ((dy)*(cen[0]-mxx)+(-dx)*(cen[1]-myy))>0?1:-1;};
 const aS=[O[0]+ex*(R+8),O[1]+ey*(R+8)],aE=[aS[0]+ex*44,aS[1]+ey*44];
 const xs=[A[0],B[0],C[0],D[0],O[0]-R,O[0]+R,aE[0]],ys=[A[1],B[1],C[1],D[1],O[1]-R,O[1]+R,aE[1]];
 const mnx=Math.min(...xs)-16,mny=Math.min(...ys)-16,W=Math.max(...xs)-mnx+16,H=Math.max(...ys)-mny+16;
 return svg(Math.round(W),Math.round(H),`<g transform="translate(${p1(-mnx)},${p1(-mny)})">`
  +pl([A,B,C,D],'#fff')+ci(O[0],O[1],R,'#d4cfc4') // 2026-11-30 원본 Mission 1의 사각형은 색칠되어 있지 않다
 +dot(O[0],O[1])+ln(aS[0],aS[1],aE[0],aE[1],'stroke:#222;stroke-width:1.2px')+arrowHead(aE[0],aE[1],Math.atan2(uy,ux)*180/Math.PI)
  +dim(A[0],A[1],B[0],B[1],P.bt+' cm',side(A,B))+dim(B[0],B[1],C[0],C[1],P.rt+' cm',side(B,C))+dim(C[0],C[1],D[0],D[1],P.tp+' cm',side(C,D))+dim(D[0],D[1],A[0],A[1],P.lf+' cm',side(D,A))+'</g>','사각형과 변을 따라 도는 원');}
function itemM1(P){const per=P.bt+P.rt+P.tp+P.lf,c=F(2*P.r*3.14),len=F(per+c);
 return {prompt:`<p>그림과 같이 사각형의 변을 따라 반지름의 길이가 ${P.r} cm인 원이 1바퀴 돌았을 때, 원의 중심이 움직인 거리는 몇 cm인지 구하세요. (원주율: 3.14)</p>`+figM1(P),
  answer:`${N(len)} cm`,
  solution:`<ol><li>원의 중심이 변을 따라 곧게 움직인 거리의 합은 사각형의 둘레와 같으므로 ${P.lf}+${P.tp}+${P.rt}+${P.bt}=${per} (cm)입니다.</li>`
  +`<li>네 꼭짓점에서 원의 중심이 돈 부분은 모두 반지름 ${P.r} cm인 원의 일부이고, 돈 각을 모두 더하면 360°이므로 합하면 반지름 ${P.r} cm인 원 한 개의 둘레가 됩니다. 그 길이는 2×${P.r}×3.14=${N(c)} (cm)입니다.</li>`
  +`<li>원의 중심이 움직인 거리는 ${per}+${N(c)}=${N(len)} (cm)입니다.</li></ol>`};}

// ---------- Mission 2: 직사각형 변 위를 지나는 원, 안쪽 넓이 ----------
function figM2(P){const {d,W,H}=P,s=220/W,x0=84,y0=48;const X=x=>x0+x*s,Y=y=>y0+y*s,R=d/2*s;
 return svg(Math.round(X(W)+62),Math.round(Y(H)+46),
  pl([[X(0),Y(0)],[X(W),Y(0)],[X(W),Y(H)],[X(0),Y(H)]])+ci(X(0),Y(0),R)+dot(X(0),Y(0))
  +ln(X(0),Y(0),X(0)-R,Y(0),'stroke:#222;stroke-width:1px')+`<path d="M${p1(X(0))} ${p1(Y(0))} Q${p1(X(0)-R/2)} ${p1(Y(0)-R*0.9)} ${p1(X(0)-R)} ${p1(Y(0))}" style="${DIM}"/>`+tx(X(0)-R-5,Y(0)-R*0.75,(d/2)+' cm','end')
  +ln(X(0)-R-10,Y(0)+R+6,X(0)-R-10,Y(0)+R+36,'stroke:#222;stroke-width:1.2px')+arrowHead(X(0)-R-10,Y(0)+R+36,90)
  +dim(X(0),Y(H),X(W),Y(H),W+' cm',-1)+dim(X(W),Y(0),X(W),Y(H),H+' cm',-1),'직사각형과 꼭짓점 위의 원');}
function itemM2(P){const {d,W,H}=P,in1=W-d,in2=H-d,area=W*H-in1*in2;
 return {prompt:`<p>지름이 ${d} cm인 원의 중심이 직사각형의 변 위를 따라 움직이고 있습니다. 이 원이 직사각형의 둘레를 한 바퀴 돌았을 때, 직사각형의 안쪽에서 원이 지나간 부분의 넓이를 구하세요. (원주율: 3)</p>`+figM2(P),
  answer:`${area} cm²`,
  solution:`<ol><li>원의 반지름은 ${d}÷2=${d/2} (cm)이므로 원은 직사각형의 안쪽으로 변에서 ${d/2} cm까지 지나갑니다. 꼭짓점에서도 원의 중심이 꼭짓점 위에 있으므로 안쪽 구석까지 모두 지나갑니다.</li>`
  +`<li>원이 지나가지 않은 안쪽 직사각형은 가로가 ${W}−${d/2}−${d/2}=${in1} (cm), 세로가 ${H}−${d/2}−${d/2}=${in2} (cm)입니다.</li>`
  +`<li>원이 지나간 부분의 넓이는 ${W}×${H}−${in1}×${in2}=${W*H}−${in1*in2}=${area} (cm²)입니다.</li></ol>`};}

// ---------- Mission 3: 직사각형을 굴릴 때 꼭짓점 ㄱ ----------
function figM3(P){const {a,b,c}=P,s=Math.min(200/a,110/b),x0=70,y0=36+b*s+20;const X=x=>x0+x*s,Y=y=>y0-y*s;
 const G=[X(0),Y(0)],Rr=[X(a),Y(0)],D=[X(a),Y(b)],Nn=[X(0),Y(b)];
 return svg(340,Math.round(y0+44),
  ln(30,y0,316,y0)+tx(326,y0,'가','middle',14)+pl([G,Rr,D,Nn])+ln(G[0],G[1],D[0],D[1])
  +dim(G[0],G[1],Rr[0],Rr[1],a+' cm',-1,8)+dim(Rr[0],Rr[1],D[0],D[1],b+' cm',1,8)+dim(G[0],G[1],D[0],D[1],c+' cm',1,9)
  +tx(G[0]-10,G[1]+12,'ㄱ',null,14)+tx(Rr[0]+10,Rr[1]+12,'ㄹ',null,14)+tx(D[0]+4,D[1]-12,'ㄷ',null,14)+tx(Nn[0]-4,Nn[1]-12,'ㄴ',null,14)
  +`<path d="M${p1(Nn[0]-30)} ${p1(Nn[1]+6)} Q${p1(Nn[0]-26)} ${p1(Nn[1]-26)} ${p1(Nn[0]-2)} ${p1(Nn[1]-30)}" style="fill:none;stroke:#222;stroke-width:1.2px"/>`+arrowHead(Nn[0]-2,Nn[1]-30,-8),'직선 가 위의 직사각형 ㄱㄴㄷㄹ');}
function itemM3(P){const {a,b,c}=P,s1=F(2*a*3/4),s2=F(2*c*3/4),s3=F(2*b*3/4),len=F(s1+s2+s3);
 return {prompt:`<p>그림과 같이 가로, 세로, 대각선이 ${a} cm, ${b} cm, ${c} cm인 직사각형 ㄱㄴㄷㄹ이 있습니다. 이 직사각형을 직선 가 위에서 한 바퀴 굴렸을 때, 점 ㄱ이 움직인 거리는 몇 cm인지 구하세요. (원주율: 3)</p>`+figM3(P),
  answer:`${N(len)} cm`,
  solution:`<ol><li>직사각형이 한 바퀴 구르는 동안 점 ㄹ, 점 ㄷ, 점 ㄴ, 점 ㄱ을 차례로 중심으로 하여 90°씩 4번 돕니다.</li>`
  +`<li>점 ㄹ을 중심으로 돌 때 점 ㄱ은 반지름 ${a} cm인 원의 ${ff(1,4)}을 그립니다: 2×${a}×3×${ff(1,4)}=${N(s1)} (cm).</li>`
  +`<li>점 ㄷ을 중심으로 돌 때 점 ㄱ은 반지름이 대각선 ${c} cm인 원의 ${ff(1,4)}을 그립니다: 2×${c}×3×${ff(1,4)}=${N(s2)} (cm).</li>`
  +`<li>점 ㄴ을 중심으로 돌 때 점 ㄱ은 반지름 ${b} cm인 원의 ${ff(1,4)}을 그립니다: 2×${b}×3×${ff(1,4)}=${N(s3)} (cm). 점 ㄱ을 중심으로 돌 때는 점 ㄱ이 움직이지 않습니다.</li>`
  +`<li>점 ㄱ이 움직인 거리는 ${N(s1)}+${N(s2)}+${N(s3)}=${N(len)} (cm)입니다.</li></ol>`};}

// ---------- Mission 4: 직각으로 굽은 선을 따라 굴린 원 ----------
function figM4(P){const {r,a,h,t,b}=P,tot=a+t+b,s=250/(tot+r),x0=44+r*s,y0=30+Math.max(h,2*r)*s+14;const X=x=>x0+x*s,Y=y=>y0-y*s,R=r*s;
 const path=`<polyline points="${[[0,0],[a,0],[a,h],[a+t,h],[a+t,0]].map(p=>p1(X(p[0]))+','+p1(Y(p[1]))).join(' ')}" style="fill:none;${ST}"/>`;
 return svg(Math.round(X(tot)+40),Math.round(y0+44),
  ln(X(0)-R-14,y0,X(tot)+24,y0)+path+ci(X(0),Y(r),R)+dot(X(0),Y(r))+ln(X(0),Y(r),X(0),Y(0),'stroke:#222;stroke-width:1px')+`<path d="M${p1(X(0))} ${p1(Y(r))} Q${p1(X(0)-R*0.9)} ${p1(Y(r/2))} ${p1(X(0))} ${p1(Y(0))}" style="${DIM}"/>`+tx(X(0)-R-4,Y(r/2)+4,r+' cm','end')
  +dot(X(tot),Y(0))+tx(X(0)-12,Y(r)-10,'ㄷ',null,14)+tx(X(0),y0+30,'ㄱ',null,14)+tx(X(tot),y0+30,'ㄴ',null,14)
  +rmark(X(a),Y(0),[-1,0],[0,-1],7)+rmark(X(a+t),Y(0),[1,0],[0,-1],7)+rmark(X(a),Y(h),[1,0],[0,1],7)+rmark(X(a+t),Y(h),[-1,0],[0,1],7)
  +dim(X(0),Y(0),X(a),Y(0),a+' cm',-1,8)+dim(X(a),Y(0),X(a),Y(h),h+' cm',-1,6)+dim(X(a),Y(h),X(a+t),Y(h),t+' cm',1,8)
  +dim(X(a+t),Y(0),X(a+t),Y(h),h+' cm',-1,6)+dim(X(a+t),Y(0),X(tot),Y(0),b+' cm',-1,8),'직각으로 굽은 선과 원');}
function itemM4(P){const {r,a,h,t,b}=P,st=(a-r)+(h-r)+t+(h-r)+(b-r),arc=F(2*r*3.14/4),len=F(st+2*arc);
 return {prompt:`<p>반지름이 ${r} cm인 원이 그림과 같이 직각으로 굽은 선을 따라 미끄러지지 않고 굴러서 점 ㄱ에서 점 ㄴ까지 움직입니다. 이때 원의 중심 ㄷ이 움직인 거리를 구하세요. (원주율: 3.14)</p>`+figM4(P),
  answer:`${N(len)} cm`,
  solution:`<ol><li>원의 중심은 선에서 항상 ${r} cm 떨어져 움직입니다.</li>`
  +`<li>벽 아래의 두 구석에서는 원이 바닥과 벽에 동시에 닿으므로 중심은 첫 바닥에서 ${a}−${r}=${a-r} (cm), 마지막 바닥에서 ${b}−${r}=${b-r} (cm), 두 벽에서 각각 ${h}−${r}=${h-r} (cm)만 곧게 움직입니다.</li>`
  +`<li>위쪽 두 모서리에서는 중심이 반지름 ${r} cm인 원의 ${ff(1,4)}만큼 돌고, 그 사이 윗면에서는 ${t} cm 움직입니다. 모서리에서 돈 거리는 2×${r}×3.14×${ff(1,4)}×2=${N(2*arc)} (cm)입니다.</li>`
  +`<li>곧게 움직인 거리는 ${a-r}+${h-r}+${t}+${h-r}+${b-r}=${st} (cm)이므로 중심 ㄷ이 움직인 거리는 ${st}+${N(2*arc)}=${N(len)} (cm)입니다.</li></ol>`};}

// ---------- Mission 5: 한 줄로 놓인 세 원 둘레를 도는 원 ----------
function figM5(){const R=26,y=150,c=[[62,y],[62+2*R,y],[62+4*R,y]],O=[62+R,y-2*R*Math.sin(Math.PI/3)];
 return svg(Math.round(c[2][0]+R+24),Math.round(y+R+14),
  c.map(p=>ci(p[0],p[1],R)).join('')+ci(O[0],O[1],R,SHADE)+dot(O[0],O[1])+tx(O[0]-11,O[1]+1,'O',null,14)
  +`<path d="M${p1(O[0]+4)} ${p1(O[1]-R-8)} Q${p1(O[0]+30)} ${p1(O[1]-R-24)} ${p1(O[0]+52)} ${p1(O[1]-R-6)}" style="fill:none;stroke:#222;stroke-width:1.2px;stroke-dasharray:4 3"/>`+arrowHead(O[0]+52,O[1]-R-6,40),'고정된 세 원과 원 O');}
function itemM5(P){const {R}=P,g=(x,y)=>y?g(y,x%y):x,num=62*R,den=3,k=g(num,den),n=num/k,d=den/k,c=F(2*2*R*3.1);
 const ans=d===1?String(n):mx(Math.floor(n/d),n%d,d);
 return {prompt:`<p>그림과 같이 반지름의 길이가 ${R} cm인 세 원이 한 줄로 서로 닿아 있으면서 고정되어 있습니다. 반지름이 ${R} cm이고 중심이 O인 원이 세 원의 둘레를 따라 한 바퀴 돌 때, 원의 중심 O가 움직인 거리를 구하세요. (원주율: 3.1)</p>`+figM5(),
  answer:`${ans} cm`,
  solution:`<ol><li>원의 중심 O는 고정된 원의 중심에서 ${R}+${R}=${2*R} (cm) 떨어진 곳을 지나므로, 고정된 세 원의 중심을 각각 중심으로 하는 반지름 ${2*R} cm인 원의 일부를 그립니다.</li>`
  +`<li>원 O가 이웃한 두 원에 동시에 닿을 때 세 중심을 이으면 세 변이 ${2*R} cm인 정삼각형이 되므로 한 각은 60°입니다.</li>`
  +`<li>양 끝의 원 둘레에서는 각각 360°−60°−60°=240°씩 돌고, 가운데 원 둘레에서는 위쪽과 아래쪽에서 각각 180°−60°−60°=60°씩 돕니다. 돈 각을 모두 더하면 240°+240°+60°+60°=600°입니다.</li>`
  +`<li>반지름 ${2*R} cm인 원의 둘레는 2×${2*R}×3.1=${N(c)} (cm)이므로 중심 O가 움직인 거리는 ${N(c)}×${ff(600,360)}=${N(c)}×${ff(5,3)}=${ans} (cm)입니다.</li></ol>`};}

// ---------- 문항 풀 ----------
const POOLS={
 '6-2-u5-e5-exploration':{key:'source62U5E5Exploration1',resultContract:'multi-value',f:itemExplore,ps:[{r:5,a:40,b:40,c:30,d:30},{r:4,a:36,b:32,c:28,d:24},{r:3,a:30,b:24,c:24,d:18}]},
 '6-2-u5-e5-example-1':{key:'source62U5E5Example1',f:itemEx1,ps:[{r:4,l1:10,h:8,m:20,l2:10},{r:3,l1:12,h:7,m:18,l2:12},{r:5,l1:8,h:10,m:25,l2:8}]},
 '6-2-u5-e5-example-2':{key:'source62U5E5Example2',f:itemEx2,ps:[{r:5},{r:10},{r:4}]},
 '6-2-u5-e5-example-3':{key:'source62U5E5Example3',f:itemEx3,ps:[{a:3},{a:4},{a:5}]},
 '6-2-u5-e5-example-4':{key:'source62U5E5Example4',f:p=>itemTie(p,true),ps:[{L:10,w:8,h:5,pi:3},{L:12,w:9,h:6,pi:3},{L:8,w:7,h:5,pi:3}]},
 '6-2-u5-e5-mission-1':{key:'source62U5E5Mission1',f:itemM1,ps:[{r:1,bt:10,rt:8,tp:6,lf:4},{r:2,bt:12,rt:9,tp:7,lf:5},{r:1,bt:11,rt:9,tp:5,lf:6}]},
 '6-2-u5-e5-mission-2':{key:'source62U5E5Mission2',f:itemM2,ps:[{d:4,W:20,H:15},{d:6,W:24,H:18},{d:2,W:16,H:10}]},
 '6-2-u5-e5-mission-3':{key:'source62U5E5Mission3',f:itemM3,ps:[{a:4,b:3,c:5},{a:8,b:6,c:10},{a:12,b:5,c:13}]},
 '6-2-u5-e5-mission-4':{key:'source62U5E5Mission4',f:itemM4,ps:[{r:1,a:2,h:2,t:4,b:2},{r:2,a:5,h:4,t:6,b:4},{r:1,a:3,h:3,t:5,b:3}]},
 '6-2-u5-e5-mission-5':{key:'source62U5E5Mission5',f:itemM5,ps:[{R:10},{R:5},{R:7}]},
 '6-2-u5-e5-mission-6':{key:'source62U5E5Mission6',f:p=>itemTie(p,false),answerAssumption:'소는 울타리 안으로 들어갈 수 없고 소의 크기는 생각하지 않는다.',ps:[{L:8,w:6,h:4,pi:3.1},{L:12,w:8,h:6,pi:3.1},{L:10,w:8,h:6,pi:3.1}]},
};
const ITEMS={};
Object.keys(POOLS).forEach(id=>{const P=POOLS[id];ITEMS[id]={key:P.key,resultContract:P.resultContract||'single-value',answerVisualRequired:false,
 ...(P.answerAssumption?{answerAssumption:P.answerAssumption}:{}),pool:P.ps.map(p=>P.f(p))};});

function build(id,variant){const it=ITEMS[id],i=((variant|0)%it.pool.length+it.pool.length)%it.pool.length,p=it.pool[i];
 return {prompt:wrap(id,i,p.prompt),answer:p.answer,solution:wrap(id,i,p.solution),...(p.answerVisual?{answerVisual:p.answerVisual,answerKeyVisual:true}:{}),
  automaticGrading:false,resultContract:it.resultContract||'single-value',sourceItemId:id,generator:it.key,generationMode:'fixed-verified-pool',
  verifiedPoolIndex:i,variant:i,verifiedVariantCount:it.pool.length,verifiedVariantTarget:3,sourceStructurePreserved:true,sourceExact:false,
  publisherAnswerVerified:false,officialAnswerVerified:false,answerVisualRequired:!!it.answerVisualRequired,...(it.answerAssumption?{answerAssumption:it.answerAssumption}:{})};}
function install(target){const api=target&&target.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;
 const flag='__orig_'+GROUP.replace(/-/g,'_');if(api[flag])return true;
 const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),keys=new Set(Object.values(ITEMS).map(x=>x.key));
 const owns=t=>t&&(ITEMS[t.sourceItemId]||keys.has(t.generatorKey));
 const ok=t=>{const it=t&&ITEMS[t.sourceItemId];return !!it&&t.id===t.sourceItemId&&t.generatorKey===it.key&&t.reviewLocked===false&&t.sourceVerified===true;};
 api.generatorKey=function(t){return owns(t)?(ok(t)?ITEMS[t.sourceItemId].key:''):pk(t);};
 api.generate=function(t,rank,difficulty,seed,variant){return owns(t)?(ok(t)?build(t.sourceItemId,variant===undefined?0:variant):null):pg(t,rank,difficulty,seed,variant);};
 if(Array.isArray(api.names))keys.forEach(k=>{if(!api.names.includes(k))api.names.push(k);});
 Object.defineProperty(api,flag,{value:true});return true;}
const exported=Object.freeze({GROUP,ITEMS,build,install});
root['HSE_ORIG_'+GROUP.replace(/-/g,'_')]=exported;install(root);
})(typeof window!=='undefined'?window:globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 6-2 5단원 원의 넓이, 개념탐구 4(복잡한 도형의 넓이 ②) 원문 구조 유형.
// 원문 수치를 보존한 변형 0과 수만 바꾼 변형 1·2를 고정 검증 풀(fixed-verified-pool)로 제공합니다.
(function(root){'use strict';
const GROUP='6-2-u5-e4';
const ff=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`; // 분수
const mx=(w,n,d)=>`<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n,d)}</span>`; // 대분수
const wrap=(id,i,body)=>`<div class="source6-original" data-source-item-id="${id}" data-pool-index="${i}">${body}</div>`;
const ol=steps=>'<ol>'+steps.map(s=>`<li>${s}</li>`).join('')+'</ol>';
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b];}return a;};
const n=x=>String(Math.round(x*10000)/10000); // 계산 결과를 유한소수로 표시
const fr=(a,b)=>{const g=gcd(a,b);return ff(a/g,b/g);};

// ---------- SVG 도우미 (화면 좌표: y 아래쪽) ----------
const r2=x=>Math.round(x*100)/100;
const P=p=>`${r2(p[0])},${r2(p[1])}`;
const rad=d=>d*Math.PI/180;
const crs=(C,A,B)=>(A[0]-C[0])*(B[1]-C[1])-(A[1]-C[1])*(B[0]-C[0]);
const arc=(C,r,A,B)=>`A${r2(r)},${r2(r)} 0 0 ${crs(C,A,B)>0?1:0} ${P(B)}`; // 180°보다 작은 호
const ST='stroke="#222" stroke-width="1.4" fill="none" stroke-linejoin="round"';
const SH='fill="#cfcfcf" stroke="none"';
const DIM='style="fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3"';
const svg=(vb,body,label)=>`<svg viewBox="${vb}" role="img" aria-label="${label}" style="width:100%;max-width:360px;height:auto;display:block;margin:8px auto" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${body}</svg>`;
const T=(p,s,a)=>`<text x="${r2(p[0])}" y="${r2(p[1])}" text-anchor="${a||'middle'}" dominant-baseline="middle" font-size="14" fill="#222">${s}</text>`;
const TB=(p,s)=>`<rect x="${r2(p[0]-8)}" y="${r2(p[1]-8)}" width="16" height="16" fill="#fff" stroke="none"/>`+T(p,s); // 점선 위 꼭짓점 이름
const dot=p=>`<circle cx="${r2(p[0])}" cy="${r2(p[1])}" r="2.8" fill="#222"/>`;
const line=(A,B)=>`<path d="M${P(A)} L${P(B)}" ${ST}/>`;
// 점선 치수 호: A→B 선분 바깥쪽(off의 부호로 방향)으로 휘어진 점선과 길이 글자
function dim(A,B,off,label,lo){const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,m=[(A[0]+B[0])/2,(A[1]+B[1])/2];
 const c=[m[0]+nx*off*2,m[1]+ny*off*2],t=[m[0]+nx*(off+(off>0?lo:-lo)),m[1]+ny*(off+(off>0?lo:-lo))];
 return `<path d="M${P(A)} Q${P(c)} ${P(B)}" ${DIM}/>`+`<rect x="${r2(t[0]-24)}" y="${r2(t[1]-9)}" width="48" height="18" fill="#fff" stroke="none"/>`+T(t,label);}
// 각호: 꼭짓점 V에서 수학 각도 t1→t2(반시계)로 그린 호와 각 글자(lp가 있으면 그 자리에 쓰고 지시선을 긋습니다)
function ang(V,t1,t2,r,label,lr,lp){const q=t=>[V[0]+r*Math.cos(rad(t)),V[1]-r*Math.sin(rad(t))],A=q(t1),B=q(t2),mid=(t1+t2)/2;
 let s=`<path d="M${P(A)} A${r},${r} 0 0 0 ${P(B)}" fill="none" stroke="#222" stroke-width="1"/>`;
 if(lp){const M=q(mid);s+=`<path d="M${P(lp[1])} L${P(M)}" fill="none" stroke="#55524d" stroke-width="0.9"/>`+T(lp[0],label);}
 else s+=T([V[0]+lr*Math.cos(rad(mid)),V[1]-lr*Math.sin(rad(mid))],label);
 return s;}
const rmark=(V,u,v,z)=>`<path d="M${P([V[0]+u[0]*z,V[1]+u[1]*z])} L${P([V[0]+(u[0]+v[0])*z,V[1]+(u[1]+v[1])*z])} L${P([V[0]+v[0]*z,V[1]+v[1]*z])}" fill="none" stroke="#222" stroke-width="1"/>`;

// ---------- 그림 ----------
function figExploration(){const a=20,b=260,c=140,Pq=[b-240/Math.SQRT2,b-240/Math.SQRT2];
 return svg('0 0 280 280',
  `<path d="M${a},${a} L${a},${b} A240,240 0 0 1 ${P(Pq)} Z" ${SH}/>`+
  `<path d="M${P(Pq)} A240,240 0 0 1 ${b},${a} A120,120 0 0 0 ${c},${c} Z" ${SH}/>`+
  `<path d="M${c},${c} A120,120 0 0 0 ${b},${b} Z" ${SH}/>`+
  `<path d="M${a},${a} H${b} V${b} H${a} Z" ${ST}/>`+
  `<path d="M${a},${b} A240,240 0 0 1 ${b},${a}" ${ST}/>`+
  `<path d="M${b},${a} A120,120 0 0 0 ${b},${b}" ${ST}/>`+line([a,a],[b,b]),'정사각형 안에 반원과 부채꼴을 그린 그림');}
function figEx1(){const r=60,s2=r*Math.SQRT2,h=r/Math.SQRT2,O=[72,100];
 const G=[O[0]-h,O[1]+h],N=[O[0]+h,O[1]+h],D=[O[0]+h,O[1]-h],L=[O[0]-h,O[1]-h];
 const Cb=[O[0],O[1]+s2],Cr=[O[0]+s2,O[1]],Ct=[O[0],O[1]-s2],Cl=[O[0]-s2,O[1]];
 const star=`M${P(G)} ${arc(Cb,r,G,N)} ${arc(Cr,r,N,D)} ${arc(Ct,r,D,L)} ${arc(Cl,r,L,G)} Z`;
 const circ=`<circle cx="${r2(Cr[0])}" cy="${r2(Cr[1])}" r="${r}"`;
 return svg('0 28 240 146',`<path d="${star}" ${SH}/>${circ} ${SH}/><path d="${star}" ${ST}/>${circ} ${ST}/>`+
  // 원본 그림처럼 대각선 ㄱㄷ, ㄴㄹ(점선, 2026-11-30)과 두 대각선이 만나는 곳의 직각 표시를 그린다.
  `<path d="M${P(G)} L${P(D)} M${P(L)} L${P(N)}" stroke="#222" stroke-width="0.9" stroke-dasharray="4 3" fill="none"/>`+rmark(O,[Math.SQRT1_2,Math.SQRT1_2],[Math.SQRT1_2,-Math.SQRT1_2],7)+dot(Cr)+
  T([G[0]-9,G[1]+10],'ㄱ')+T([N[0]-2,N[1]+15],'ㄴ')+T([D[0]-2,D[1]-15],'ㄷ')+T([L[0]-9,L[1]-10],'ㄹ'),'같은 호로 둘러싸인 모양과 원');}
function figEx2(){const r=70,A=[140,92],B=[140-r/2,92+r*Math.sqrt(3)/2],C=[140+r/2,92+r*Math.sqrt(3)/2];
 const pet=(X,Y,Z)=>{const W=[X[0]+Y[0]-Z[0],X[1]+Y[1]-Z[1]];return `<path d="M${P(X)} ${arc(Y,r,X,W)} ${arc(X,r,W,Y)} ${arc(Z,r,Y,X)} Z" ${SH}/>`;};
 const cc=p=>`<circle cx="${r2(p[0])}" cy="${r2(p[1])}" r="${r}" ${ST}/>`;
 return svg('0 0 280 245',pet(A,B,C)+pet(A,C,B)+pet(B,C,A)+cc(A)+cc(B)+cc(C)+dot(A)+dot(B)+dot(C)+
  T([A[0],A[1]-13],'ㄱ')+T([B[0]-14,B[1]+3],'ㄴ')+T([C[0]+14,C[1]+3],'ㄷ'),'세 원을 겹쳐 그린 그림');}
function figEx3(R,r){const k=190/R,V=[250,250],q=(d,f)=>[V[0]-k*d*Math.cos(rad(f)),V[1]-k*d*Math.sin(rad(f))];
 const N=q(R,0),G=q(r,30),N2=q(R,60),G2=q(r,90),B0=q(r,0);
 return svg('0 70 320 222',`<path d="M${P(N)} ${arc(V,k*R,N,N2)} L${P(G2)} ${arc(V,k*r,G2,G)} Z" ${SH}/>`+
  `<path d="M${P(N)} ${arc(V,k*R,N,N2)}" ${ST}/><path d="M${P(B0)} ${arc(V,k*r,B0,G2)}" ${ST}/>`+
  line(N,V)+line(N,G)+line(G,V)+line(N2,G2)+line(N2,V)+line(G2,V)+
  ang(V,120,180,26,'60°',0,[[V[0]-58,V[1]-15],[V[0]-44,V[1]-12]])+T([G[0]+13,G[1]-4],'ㄱ')+T([N[0]-4,N[1]+16],'ㄴ')+T([V[0]+12,V[1]+14],'ㄷ')+
  dim(N,V,13,`${R} cm`,12)+dim(G2,V,-14,`${r} cm`,24),'삼각형을 돌린 그림');}
function figEx4(r,al,be){const V=[262,240],K=200,q=f=>[V[0]-K*Math.cos(rad(f)),V[1]-K*Math.sin(rad(f))];
 const D=q(0),N=q(al),G=q(al+be),Rr=[N[0],V[1]],M=[G[0],V[1]],t=(G[0]-V[0])/(N[0]-V[0]),Sx=[G[0],V[1]+t*(N[1]-V[1])];
 const lp=[[V[0]+30,V[1]-84],[V[0]+19,V[1]-79]];
 return svg('0 0 320 300',`<path d="M${P(N)} ${arc(V,K,N,G)} L${P(M)} L${P(Rr)} Z" ${SH}/>`+
  `<path d="M${P(D)} ${arc(V,K,D,G)}" ${ST}/>`+line(D,V)+line(G,V)+line(N,V)+line(N,Rr)+line(G,M)+
  rmark(M,[1,0],[0,-1],9)+rmark(Rr,[-1,0],[0,-1],9)+
  ang(V,180-al,180,34,`${al}°`,al<30?60:52)+ang(V,180-al-be,180-al,62,`${be}°`,100,be<30?lp:null)+dim(D,V,26,`${r} cm`,12)+dim(G,V,-16,`${r} cm`,22)+
  T([G[0],G[1]-13],'ㄱ')+T([N[0]-11,N[1]-7],'ㄴ')+T([D[0]-4,D[1]+15],'ㄷ')+TB([Rr[0],Rr[1]+13],'ㄹ')+TB([M[0],M[1]+13],'ㅁ')+T([V[0]+11,V[1]+10],'ㅂ')+T([Sx[0]-11,Sx[1]-11],'ㅅ'),'부채꼴 안에 수선을 그은 그림');}
function figM1(s){const a=30,b=250,c=140;
 const sh=`M${a},${a} A110,110 0 0 0 ${b},${a} Z M${a},${b} A110,110 0 0 1 ${b},${b} Z M${c},${a} L${b},${c} L${c},${b} L${a},${c} Z`;
 return svg('0 0 320 290',`<path d="${sh}" fill-rule="evenodd" fill="#cfcfcf" stroke="none"/>`+
  `<path d="M${a},${a} H${b} V${b} H${a} Z" ${ST}/><path d="M${a},${a} A110,110 0 0 0 ${b},${a}" ${ST}/><path d="M${a},${b} A110,110 0 0 1 ${b},${b}" ${ST}/>`+
  `<path d="M${c},${a} L${b},${c} L${c},${b} L${a},${c} Z" ${ST}/>`+dim([b,a],[b,b],-14,`${s} cm`,26)+dim([a,b],[b,b],13,`${s} cm`,12),'정사각형 안에 두 반원과 마름모를 그린 그림');}
function figM2(s){const a=30,b=250,c=140;
 return svg('0 0 320 270',`<path d="M${c},${c} L${c},${a} L${a},${c} Z" ${SH}/><path d="M${c},${c} L${b},${c} L${c},${b} Z" ${SH}/>`+
  `<path d="M${c},${a} A110,110 0 0 1 ${b},${c} Z" ${SH}/><path d="M${c},${b} A110,110 0 0 1 ${a},${c} Z" ${SH}/>`+
  `<path d="M${a},${a} H${b} V${b} H${a} Z" ${ST}/><circle cx="${c}" cy="${c}" r="110" ${ST}/>`+
  `<path d="M${c},${a} L${b},${c} L${c},${b} L${a},${c} Z" ${ST}/>`+line([c,a],[c,b])+line([a,c],[b,c])+dot([c,c])+
  dim([b,a],[b,b],-14,`${s} cm`,26),'정사각형 안에 원과 마름모를 그린 그림');}
function figM3(s){const l=80,t=20,rr=300,bt=240,H=[190,130],Q=[l+220/Math.SQRT2,bt-220/Math.SQRT2];
 return svg('0 0 320 260',`<path d="M${l},${bt} L${P(H)} A110,110 0 0 0 ${l},${t} Z" ${SH}/>`+
  `<path d="M${l},${t} A220,220 0 0 1 ${P(Q)} L${rr},${t} Z" ${SH}/>`+
  `<path d="M${l},${bt} A110,110 0 0 0 ${P(H)} L${P(Q)} A220,220 0 0 1 ${rr},${bt} Z" ${SH}/>`+
  `<path d="M${l},${t} H${rr} V${bt} H${l} Z" ${ST}/><path d="M${l},${t} A220,220 0 0 1 ${rr},${bt}" ${ST}/><path d="M${l},${t} A110,110 0 0 1 ${l},${bt}" ${ST}/>`+
  line([l,bt],[rr,t])+dot([l,bt])+dot([l,130])+dim([l,t],[l,bt],14,`${s} cm`,26),'정사각형 안에 원의 일부분을 그린 그림');}
function figM4(R){const a=60,t=20,m=90,bt=160,e=270;
 return svg('-24 8 324 192',`<path d="M${a},${m} A70,70 0 0 1 200,${m} L130,${m} A35,35 0 0 0 ${a},${m} Z" ${SH}/>`+
  `<path d="M130,${m} A70,70 0 0 0 ${e},${m} A35,35 0 0 1 200,${m} Z" ${SH}/>`+
  `<path d="M${a},${t} H${e} V${bt} H${a} Z" ${ST}/><path d="M${a},${m} H${e}" style="fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3"/>`+
  `<path d="M${a},${m} A70,70 0 0 1 200,${m}" ${ST}/><path d="M${a},${m} A35,35 0 0 1 130,${m}" ${ST}/>`+
  `<path d="M130,${m} A70,70 0 0 0 ${e},${m}" ${ST}/><path d="M200,${m} A35,35 0 0 0 ${e},${m}" ${ST}/>`+
  dim([a,t],[a,bt],14,`${2*R} cm`,28)+dim([a,bt],[e,bt],13,`${3*R} cm`,12),'직사각형 안에 크고 작은 반원을 그린 그림');}
function figM5(){const c=140,R=110,h=55,cp=(x,y,r)=>`M${x-r},${y} a${r},${r} 0 1,0 ${2*r},0 a${r},${r} 0 1,0 ${-2*r},0 Z`;
 const all=cp(c,c,R)+cp(c,c-h,h)+cp(c,c+h,h)+cp(c-h,c,h)+cp(c+h,c,h);
 return svg('0 0 280 280',`<path d="${all}" fill-rule="evenodd" fill="#cfcfcf" stroke="none"/><path d="${all}" ${ST}/>`+line([c,c-R],[c,c+R])+line([c-R,c],[c+R,c]),'큰 원 안에 작은 원 4개를 겹쳐 그린 그림');}
function figM6(r,be,ga){const V=[44,240],K=200,q=f=>[V[0]+K*Math.cos(rad(f)),V[1]-K*Math.sin(rad(f))];
 const D=q(0),Rr=q(90-ga),G=q(ga),M=[G[0],V[1]],B=[Rr[0],V[1]];
 const lp=[[V[0]-6,V[1]-92],[V[0]+4,V[1]-80]];
 return svg('0 20 300 268',`<path d="M${P(G)} ${arc(V,K,G,Rr)} L${P(B)} L${P(M)} Z" ${SH}/>`+
  `<path d="M${P(D)} ${arc(V,K,D,G)}" ${ST}/>`+line(V,D)+line(V,G)+line(V,Rr)+line(G,M)+line(Rr,B)+
  rmark(M,[1,0],[0,-1],9)+rmark(B,[1,0],[0,-1],9)+
  ang(V,90-ga,90-ga+be,52,`${be}°`,0,lp)+ang(Rr,270-ga,270,20,`${ga}°`,40)+dim(V,D,26,`${r} cm`,12)+
  T([G[0],G[1]-13],'ㄱ')+T([V[0]-11,V[1]+6],'ㄴ')+T([D[0]+11,D[1]+2],'ㄷ')+T([Rr[0]+10,Rr[1]-10],'ㄹ')+TB([M[0],M[1]+13],'ㅁ')+TB([B[0],B[1]+13],'ㅂ'),'두 부채꼴을 붙여 놓은 그림');}

// ---------- 문항 ----------
function exploration(s){const S8=s*s*3.14/8,Tt=s*s/2,A=Tt-S8,h=s/2,Q4=h*h*3.14/4,t=h*h/2,C=Q4-t,half=h*h*3.14/2,up=half-C,B=S8-up,tot=A+B+C;
 return {prompt:`<p>한 변의 길이가 ${s} cm인 정사각형 안에 정사각형의 한 변을 지름으로 하는 반원과, 정사각형의 한 변을 반지름으로 하는 부채꼴을 그렸습니다. 색칠한 부분의 넓이는 몇 cm²일까요? (원주율: 3.14)</p>`+figExploration(),
  answer:`${n(tot)} cm²`,
  solution:ol([`부채꼴의 중심은 정사각형의 오른쪽 아래 꼭짓점이고, 대각선이 이 점을 지나므로 부채꼴은 중심각이 45°인 부채꼴 2개로 나뉩니다. 그 하나의 넓이는 ${s}×${s}×3.14÷8=${n(S8)}(cm²)입니다.`,
   `왼쪽 색칠한 부분은 대각선 아래쪽 삼각형에서 45° 부채꼴을 뺀 것이므로 ${s}×${s}÷2−${n(S8)}=${n(Tt)}−${n(S8)}=${n(A)}(cm²)입니다.`,
   `반원의 반지름은 ${h} cm이고, 대각선은 반원 위의 점인 정사각형의 한가운데를 지납니다. 오른쪽 아래 색칠한 부분은 반지름 ${h} cm인 사분원에서 직각삼각형을 뺀 것이므로 ${h}×${h}×3.14÷4−${h}×${h}÷2=${n(Q4)}−${n(t)}=${n(C)}(cm²)입니다.`,
   `반원의 넓이는 ${h}×${h}×3.14÷2=${n(half)}(cm²)이므로 대각선 위쪽에 있는 반원 부분은 ${n(half)}−${n(C)}=${n(up)}(cm²)입니다. 가운데 색칠한 부분은 위쪽 45° 부채꼴에서 이것을 뺀 ${n(S8)}−${n(up)}=${n(B)}(cm²)입니다.`,
   `색칠한 부분의 넓이는 ${n(A)}+${n(B)}+${n(C)}=${n(tot)}(cm²)입니다.`])};}
function example1(r){const sq=4*r*r,c=r*r*3.1,st=sq-c;
 return {prompt:`<p>다음 그림에서 호 ㄱㄴ, 호 ㄴㄷ, 호 ㄷㄹ, 호 ㄹㄱ은 모두 반지름이 ${r} cm인 원주의 일부로 그 길이가 모두 같습니다. 색칠한 부분의 넓이를 구하세요. (원주율: 3.1)</p>`+figEx1(),
  answer:`${n(sq)} cm²`,
  solution:ol([`풀이 기준: 그림처럼 네 호는 각각 원의 둘레의 ${ff(1,4)}(중심각 90°)이고, 오른쪽 원은 호 ㄴㄷ을 둘레의 일부로 하는 원으로 봅니다.`,`네 호는 반지름이 ${r} cm이고 중심각이 90°입니다. 이웃한 두 호는 점 ㄱ, ㄴ, ㄷ, ㄹ에서 만나므로 네 호의 중심을 이으면 한 변이 ${r}+${r}=${2*r}(cm)인 정사각형이 됩니다.`,
   `가운데 색칠한 모양은 이 정사각형에서 꼭짓점마다 반지름 ${r} cm인 사분원 4개를 뺀 것입니다. 사분원 4개의 넓이는 원 1개의 넓이와 같으므로 ${2*r}×${2*r}−${r}×${r}×3.1=${n(sq)}−${n(c)}=${n(st)}(cm²)입니다.`,
   `오른쪽 원의 넓이는 ${r}×${r}×3.1=${n(c)}(cm²)입니다.`,
   `색칠한 부분의 넓이는 ${n(st)}+${n(c)}=${n(sq)}(cm²)입니다.`]),
  assumption:'네 호는 각각 원의 둘레의 1/4이고, 오른쪽 원은 호 ㄴㄷ을 둘레의 일부로 하는 원으로 봅니다.'};}
function example2(r){const v=r*r*3.1/2;
 return {prompt:`<p>다음 도형은 반지름이 ${r} cm인 원 3개를 겹쳐서 그린 것입니다. 점 ㄱ, ㄴ, ㄷ이 각 원의 중심일 때, 색칠한 부분의 넓이를 구하세요. (원주율: 3.1)</p>`+figEx2(),
  answer:`${n(v)} cm²`,
  solution:ol([`각 원은 다른 두 원의 중심을 지나므로 선분 ㄱㄴ, ㄴㄷ, ㄷㄱ의 길이는 모두 반지름 ${r} cm이고, 이웃한 두 원이 만나는 점과 두 중심을 이은 삼각형도 모두 한 변이 ${r} cm인 정삼각형입니다.`,
   `색칠한 한 조각은 이런 정삼각형에 바깥쪽으로 볼록한 활꼴 2개를 붙이고 안쪽으로 오목한 활꼴 1개를 뺀 모양입니다. 세 활꼴은 모두 반지름 ${r} cm, 중심각 60°인 부채꼴에서 같은 정삼각형을 뺀 것이라 크기가 같습니다.`,
   `따라서 한 조각의 넓이는 정삼각형 1개와 활꼴 1개의 넓이의 합, 곧 반지름 ${r} cm이고 중심각이 60°인 부채꼴의 넓이와 같습니다.`,
   `색칠한 조각은 3개이므로 넓이의 합은 중심각이 60°×3=180°인 부채꼴, 곧 반원의 넓이와 같습니다. ${r}×${r}×3.1÷2=${n(v)}(cm²)입니다.`])};}
function example3(R,r){const a=R*R*3.1,b=r*r*3.1,v=(a-b)/6;
 return {prompt:`<p>다음 그림은 삼각형 ㄱㄴㄷ을 점 ㄷ을 중심으로 하여 60°만큼 돌린 것을 나타낸 것입니다. 색칠한 부분의 넓이를 구하세요. (원주율: 3.1)</p>`+figEx3(R,r),
  answer:`${n(v)} cm²`,
  solution:ol([`돌린 삼각형은 처음 삼각형 ㄱㄴㄷ과 모양과 크기가 같으므로 넓이가 같습니다.`,
   `색칠한 부분은 (반지름 ${R} cm, 중심각 60°인 부채꼴)+(돌린 삼각형)−(처음 삼각형 ㄱㄴㄷ)−(반지름 ${r} cm, 중심각 60°인 부채꼴)입니다.`,
   `두 삼각형의 넓이는 서로 없어지므로 색칠한 부분의 넓이는 두 부채꼴의 넓이의 차와 같습니다.`,
   `두 부채꼴은 모두 중심각이 60°로 원의 ${ff(1,6)}이므로 (${R}×${R}×3.1−${r}×${r}×3.1)÷6=(${n(a)}−${n(b)})÷6=${n(a-b)}÷6=${n(v)}(cm²)입니다.`])};}
function example4(r,al,be){const v=r*r*3*be/360;
 return {prompt:`<p>다음 그림에서 색칠한 부분의 넓이를 구하세요. (원주율: 3)</p>`+figEx4(r,al,be),
  answer:`${n(v)} cm²`,
  solution:ol([`풀이 기준: 그림처럼 곡선 ㄷㄱ은 점 ㅂ을 중심으로 하는 원의 일부이고, 선분 ㄴㄹ과 선분 ㄱㅁ은 모두 선분 ㄷㅂ에 수직인 것으로 봅니다.`,`점 ㄴ과 점 ㄱ은 점 ㅂ을 중심으로 하는 원 위에 있으므로 선분 ㄴㅂ과 선분 ㄱㅂ의 길이는 모두 ${r} cm입니다.`,
   `삼각형 ㄴㄹㅂ에서 각 ㄴㅂㄹ은 ${al}°입니다. 삼각형 ㄱㅁㅂ에서 각 ㄱㅂㅁ은 ${al}°+${be}°=${al+be}°이므로 각 ㅂㄱㅁ은 180°−90°−${al+be}°=${90-al-be}°입니다.`,
   `두 직각삼각형 ㄴㄹㅂ과 ㅂㅁㄱ은 세 각의 크기가 같고 가장 긴 변의 길이가 ${r} cm로 같으므로 합동이고, 넓이가 같습니다.`,
   `색칠한 부분은 (삼각형 ㄴㄹㅂ)+(부채꼴 ㄴㅂㄱ)−(삼각형 ㄱㅁㅂ)이므로 부채꼴 ㄴㅂㄱ의 넓이와 같습니다.`,
   `부채꼴 ㄴㅂㄱ의 중심각은 ${be}°이므로 넓이는 ${r}×${r}×3×${fr(be,360)}=${n(v)}(cm²)입니다.`]),
  assumption:'곡선 ㄷㄱ은 점 ㅂ을 중심으로 하는 원의 일부이고, 선분 ㄴㄹ과 선분 ㄱㅁ은 모두 선분 ㄷㅂ에 수직인 것으로 봅니다.'};}
function mission1(s){const h=s/2,dia=s*s/2,semi=h*h*3.1/2,qu=h*h*3.1/4,out=2*(semi-qu),dout=dia-2*qu,tot=out+dout;
 return {prompt:`<p>다음 그림에서 색칠한 부분의 넓이를 구하세요. (원주율: 3.1)</p>`+figM1(s),
  answer:`${n(tot)} cm²`,
  solution:ol([`두 반원의 반지름은 ${s}÷2=${h}(cm)이고, 정사각형의 각 변의 가운데 점을 이은 마름모(정사각형)의 넓이는 ${s}×${s}÷2=${n(dia)}(cm²)입니다.`,
   `마름모의 위·아래 꼭짓점은 반원의 중심이고 그 각이 90°이므로, 반원 하나 중 마름모 안에 들어가는 부분은 반지름 ${h} cm인 사분원입니다. 사분원 하나의 넓이는 ${h}×${h}×3.1÷4=${n(qu)}(cm²)입니다.`,
   `반원 하나의 넓이는 ${h}×${h}×3.1÷2=${n(semi)}(cm²)이므로, 두 반원에서 마름모 밖에 있는 색칠한 부분은 (${n(semi)}−${n(qu)})×2=${n(out)}(cm²)입니다.`,
   `마름모에서 두 반원 밖에 있는 색칠한 부분은 ${n(dia)}−${n(qu)}×2=${n(dout)}(cm²)입니다.`,
   `색칠한 부분의 넓이는 ${n(out)}+${n(dout)}=${n(tot)}(cm²)입니다.`])};}
function mission2(s){const h=s/2,tri=h*h/2,c=h*h*3.1,dia=s*s/2,seg=(c-dia)/4,tot=2*tri+2*seg;
 return {prompt:`<p>다음 그림과 같이 한 변의 길이가 ${s} cm인 정사각형 안에 원과 마름모를 그렸습니다. 색칠한 부분의 넓이를 구하세요. (원주율: 3.1)</p>`+figM2(s),
  answer:`${n(tot)} cm²`,
  solution:ol([`원의 반지름은 ${s}÷2=${h}(cm)이고, 마름모의 두 대각선은 원의 지름(${s} cm)으로 원의 중심에서 수직으로 만납니다.`,
   `마름모는 두 대각선에 의해 넓이가 ${h}×${h}÷2=${n(tri)}(cm²)인 직각삼각형 4개로 나뉘므로, 색칠한 삼각형 2개의 넓이는 ${n(tri)}×2=${n(2*tri)}(cm²)입니다.`,
   `원에서 마름모를 뺀 부분은 크기가 같은 활꼴 4개입니다. 활꼴 하나의 넓이는 (${h}×${h}×3.1−${s}×${s}÷2)÷4=(${n(c)}−${n(dia)})÷4=${n(seg)}(cm²)입니다.`,
   `색칠한 활꼴 2개의 넓이는 ${n(seg)}×2=${n(2*seg)}(cm²)입니다.`,
   `색칠한 부분의 넓이는 ${n(2*tri)}+${n(2*seg)}=${n(tot)}(cm²)입니다.`])};}
function mission3(s){const h=s/2,S8=s*s*3.1/8,half=h*h*3.1/2,seg=h*h*3.1/4-h*h/2,w1=S8-(half-seg),rr=s*s/2-S8,white=seg+w1+rr,tot=s*s-white;
 return {prompt:`<p>다음은 정사각형 안에 원의 일부분을 그린 것입니다. 색칠한 부분의 넓이는 몇 cm²일까요? (원주율: 3.1)</p>`+figM3(s),
  answer:`${n(tot)} cm²`,
  solution:ol([`큰 부채꼴은 정사각형의 왼쪽 아래 꼭짓점을 중심으로 하고 반지름이 ${s} cm, 반원은 왼쪽 변을 지름으로 하고 반지름이 ${h} cm입니다.`,
   `대각선은 큰 부채꼴을 중심각이 45°인 부채꼴 2개로 나누고, 그 하나의 넓이는 ${s}×${s}×3.1÷8=${n(S8)}(cm²)입니다. 반원의 넓이도 ${h}×${h}×3.1÷2=${n(half)}(cm²)입니다.`,
   `대각선 아래쪽 반원 부분(색칠하지 않은 활꼴)은 반지름 ${h} cm인 사분원에서 직각삼각형을 뺀 것이므로 ${h}×${h}×3.1÷4−${h}×${h}÷2=${n(seg)}(cm²)입니다.`,
   `대각선 위쪽에서 반원과 큰 부채꼴 사이의 색칠하지 않은 부분은 ${n(S8)}−(${n(half)}−${n(seg)})=${n(w1)}(cm²)입니다.`,
   `대각선 아래쪽에서 큰 부채꼴 밖의 색칠하지 않은 부분은 ${s}×${s}÷2−${n(S8)}=${n(rr)}(cm²)입니다.`,
   `색칠하지 않은 부분은 모두 ${n(seg)}+${n(w1)}+${n(rr)}=${n(white)}(cm²)이므로, 색칠한 부분의 넓이는 ${s}×${s}−${n(white)}=${n(tot)}(cm²)입니다.`])};}
function mission4(R){const big=R*R*3.1/2,sm=(R/2)*(R/2)*3.1/2,one=big-sm,tot=2*one;
 return {prompt:`<p>다음 도형은 직사각형 안에 크고 작은 반원을 그려서 만든 도형입니다. 색칠한 부분의 넓이를 구하세요. (원주율: 3.1)</p>`+figM4(R),
  answer:`${n(tot)} cm²`,
  solution:ol([`큰 반원은 직사각형의 위 또는 아래 변에 닿으므로 반지름은 세로의 반인 ${2*R}÷2=${R}(cm)이고, 지름은 ${2*R} cm입니다.`,
   `위와 아래의 큰 반원은 가로로 ${3*R}−${2*R}=${R}(cm)만큼 어긋나 있고, 작은 반원의 지름이 이 길이와 같으므로 작은 반원의 반지름은 ${R}÷2=${n(R/2)}(cm)입니다.`,
   `위쪽 색칠한 부분은 큰 반원에서 작은 반원을 뺀 것이므로 ${R}×${R}×3.1÷2−${n(R/2)}×${n(R/2)}×3.1÷2=${n(big)}−${n(sm)}=${n(one)}(cm²)입니다.`,
   `아래쪽 색칠한 부분도 같은 모양이므로 색칠한 부분의 넓이는 ${n(one)}×2=${n(tot)}(cm²)입니다.`])};}
function mission5(R){const r=R/2,lens=(r*r*3.1/4-r*r/2)*2,l4=lens*4,big=R*R*3.1,smalls=r*r*3.1*4,cover=smalls-l4,outer=big-cover,tot=l4+outer;
 return {prompt:`<p>다음 그림에서 반지름이 ${R} cm인 큰 원 안에 합동인 작은 원 4개가 겹쳐 있습니다. 색칠한 부분의 넓이를 구하세요. (원주율: 3.1)</p>`+figM5(),
  answer:`${n(tot)} cm²`,
  solution:ol([`작은 원은 큰 원의 중심과 큰 원의 둘레를 지나므로 반지름은 ${R}÷2=${n(r)}(cm)입니다.`,
   `이웃한 두 작은 원이 겹친 부분 하나는 반지름 ${n(r)} cm인 사분원에서 직각삼각형을 뺀 것 2개이므로 (${n(r)}×${n(r)}×3.1÷4−${n(r)}×${n(r)}÷2)×2=${n(lens)}(cm²)이고, 4개는 ${n(lens)}×4=${n(l4)}(cm²)입니다.`,
   `작은 원 4개의 넓이의 합은 ${n(r)}×${n(r)}×3.1×4=${n(smalls)}(cm²)이고, 겹친 부분은 두 번 세었으므로 작은 원들이 덮는 넓이는 ${n(smalls)}−${n(l4)}=${n(cover)}(cm²)입니다.`,
   `큰 원의 넓이는 ${R}×${R}×3.1=${n(big)}(cm²)이므로, 작은 원 밖의 색칠한 부분은 ${n(big)}−${n(cover)}=${n(outer)}(cm²)입니다.`,
   `색칠한 부분의 넓이는 ${n(l4)}+${n(outer)}=${n(tot)}(cm²)입니다.`])};}
function mission6(r,be,ga){const v=r*r*3.1*be/360,a1=90-ga,a2=a1+be;
 return {prompt:`<p>다음 그림과 같이 반지름이 ${r} cm인 두 개의 부채꼴을 붙여 놓았습니다. 색칠한 부분의 넓이는 몇 cm²일까요? (원주율: 3.1)</p>`+figM6(r,be,ga),
  answer:`${n(v)} cm²`,
  solution:ol([`선분 ㄴㄱ과 선분 ㄴㄹ은 부채꼴의 반지름이므로 길이가 모두 ${r} cm입니다.`,
   `삼각형 ㄹㄴㅂ에서 각 ㄹㄴㅂ은 180°−90°−${ga}°=${a1}°이므로 각 ㄱㄴㅁ은 ${a1}°+${be}°=${a2}°이고, 삼각형 ㄱㄴㅁ에서 각 ㄴㄱㅁ은 180°−90°−${a2}°=${90-a2}°입니다.`,
   `두 직각삼각형 ㄴㄱㅁ과 ㄹㄴㅂ은 세 각의 크기가 같고 가장 긴 변의 길이가 ${r} cm로 같으므로 합동이고, 넓이가 같습니다.`,
   `색칠한 부분은 (삼각형 ㄹㄴㅂ)+(부채꼴 ㄱㄴㄹ)−(삼각형 ㄱㄴㅁ)이므로 부채꼴 ㄱㄴㄹ의 넓이와 같습니다.`,
   `부채꼴 ㄱㄴㄹ의 중심각은 ${be}°이므로 넓이는 ${r}×${r}×3.1×${fr(be,360)}=${n(v)}(cm²)입니다.`])};}

const mk=(fn,args)=>args.map(a=>fn(...a));
const ITEMS={
 '6-2-u5-e4-exploration':{key:'source62U5E4Exploration',pool:mk(exploration,[[12],[10],[16]])},
 '6-2-u5-e4-example-1':{key:'source62U5E4Example1',pool:mk(example1,[[10],[8],[12]]),answerAssumption:'네 호는 각각 원의 둘레의 1/4이고, 오른쪽 원은 호 ㄴㄷ을 둘레의 일부로 하는 원으로 봅니다.'},
 '6-2-u5-e4-example-2':{key:'source62U5E4Example2',pool:mk(example2,[[8],[6],[10]])},
 '6-2-u5-e4-example-3':{key:'source62U5E4Example3',pool:mk(example3,[[10,8],[14,10],[11,7]])},
 '6-2-u5-e4-example-4':{key:'source62U5E4Example4',pool:mk(example4,[[12,35,20],[10,30,30],[6,25,40]]),answerAssumption:'곡선 ㄷㄱ은 점 ㅂ을 중심으로 하는 원의 일부이고, 선분 ㄴㄹ과 선분 ㄱㅁ은 모두 선분 ㄷㅂ에 수직인 것으로 봅니다.'},
 '6-2-u5-e4-mission-1':{key:'source62U5E4Mission1',pool:mk(mission1,[[10],[12],[8]])},
 '6-2-u5-e4-mission-2':{key:'source62U5E4Mission2',pool:mk(mission2,[[10],[12],[8]])},
 '6-2-u5-e4-mission-3':{key:'source62U5E4Mission3',pool:mk(mission3,[[10],[12],[8]])},
 '6-2-u5-e4-mission-4':{key:'source62U5E4Mission4',pool:mk(mission4,[[10],[8],[12]])},
 '6-2-u5-e4-mission-5':{key:'source62U5E4Mission5',pool:mk(mission5,[[6],[10],[8]])},
 '6-2-u5-e4-mission-6':{key:'source62U5E4Mission6',pool:mk(mission6,[[10,18,54],[12,20,55],[10,36,63]])},
};
Object.values(ITEMS).forEach(it=>{it.resultContract='single-value';it.answerVisualRequired=false;});
function build(id,variant){const it=ITEMS[id],i=((variant|0)%it.pool.length+it.pool.length)%it.pool.length,p=it.pool[i];
 return {prompt:wrap(id,i,p.prompt),answer:p.answer,solution:wrap(id,i,p.solution),...(p.answerVisual?{answerVisual:p.answerVisual,answerKeyVisual:true}:{}),
  automaticGrading:false,resultContract:it.resultContract||'single-value',sourceItemId:id,generator:it.key,generationMode:'fixed-verified-pool',
  verifiedPoolIndex:i,variant:i,verifiedVariantCount:it.pool.length,verifiedVariantTarget:3,sourceStructurePreserved:true,sourceExact:false,
  publisherAnswerVerified:false,officialAnswerVerified:false,answerVisualRequired:!!it.answerVisualRequired,...(it.answerAssumption?{answerAssumption:it.answerAssumption}:{})};}
function install(target){const api=target&&target.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;
 const flag='__orig_'+GROUP.replace(/-/g,'_');if(api[flag])return true;
 const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),keys=new Set(Object.values(ITEMS).map(x=>x.key));
 const owns=t=>t&&(ITEMS[t.sourceItemId]||keys.has(t.generatorKey));
 const ok=t=>{const it=t&&ITEMS[t.sourceItemId];return !!it&&t.id===t.sourceItemId&&t.generatorKey===it.key&&t.reviewLocked===false&&t.sourceVerified===true;};
 api.generatorKey=function(t){return owns(t)?(ok(t)?ITEMS[t.sourceItemId].key:''):pk(t);};
 api.generate=function(t,rank,difficulty,seed,variant){return owns(t)?(ok(t)?build(t.sourceItemId,variant===undefined?0:variant):null):pg(t,rank,difficulty,seed,variant);};
 if(Array.isArray(api.names))keys.forEach(k=>{if(!api.names.includes(k))api.names.push(k);});
 Object.defineProperty(api,flag,{value:true});return true;}
const exported=Object.freeze({GROUP,ITEMS,build,install});
root['HSE_ORIG_'+GROUP.replace(/-/g,'_')]=exported;install(root);
})(typeof window!=='undefined'?window:globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 6-2 1단원 (분수의 나눗셈) 개념탐구 1·3·5·6 원문 구조 유형. 각 문항은 같은 구조·다른 수의 검증된 3문항 풀입니다.
(function(root){'use strict';
const GROUP='6-2-u1';
const ff=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`; // 분수
const mx=(w,n,d)=>`<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n,d)}</span>`; // 대분수
const wrap=(id,i,body)=>`<div class="source6-original" data-source-item-id="${id}" data-pool-index="${i}">${body}</div>`;
// 번분수(분자·분모에 식이 들어가는 분수): 읽기 이름은 글자로만 둡니다.
const cfr=(num,den,label)=>`<span class="math-fraction" role="img" aria-label="${label}"><span>${num}</span><span>${den}</span></span>`;

// ---------- 분수 계산 도우미 (정확한 분수) ----------
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const Q=(n,d)=>{d=d===undefined?1:d;if(d<0){n=-n;d=-d;}const k=gcd(n,d)||1;return [n/k,d/k];};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const inv=a=>Q(a[1],a[0]);
const M=(w,n,d)=>Q(w*d+n,d); // 대분수 값
const D=s=>{const [i,f]=String(s).split('.');const k=f?f.length:0;return Q(Number(i+(f||'')),Math.pow(10,k));}; // 소수 값
const lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
// 대분수/진분수/자연수로 보이기
const sh=q=>q[1]===1?String(q[0]):(q[0]<q[1]?ff(q[0],q[1]):mx(Math.floor(q[0]/q[1]),q[0]%q[1],q[1]));
// 가분수 그대로 보이기
const im=q=>q[1]===1?String(q[0]):ff(q[0],q[1]);
const ol=a=>'<ol>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ol>';
const P=a=>a.map(x=>x.startsWith('<')?x:'<p>'+x+'</p>').join('');
// 원본의 테두리 상자
const BX=h=>`<div class="source62-orig-box" style="border:1.4px solid #222;padding:.45em .9em;margin:.5em 0">${h}</div>`;

// ---------- 그림 도우미 ----------
const S='stroke:#222;stroke-width:1.4px';
const DIM='fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3';
const f1=v=>{const s=(Math.round(v*10)/10).toFixed(1);return s.endsWith('.0')?s.slice(0,-2):s;};
const svg=(w,h,label,body)=>`<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:360px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const T=(x,y,t,a,sz)=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a||'middle'}" font-size="${sz||13}" fill="#222" style="font-family:inherit">${t}</text>`;
// 그림 안의 대분수 글자 (자연수 + 세로 분수 + 단위), (x,y)는 가운데 기준선
function svgMix(x,y,w,n,d,unit){const ws=String(w).length*7.6,fw=String(d).length>1?16:10,tw=ws+fw+4+unit.length*8,x0=x-tw/2;
 const fx=x0+ws+2+fw/2;
 return T(x0,y+5,w,'start',14)+T(fx,y-3,n,'middle',12)+`<line x1="${f1(fx-fw/2)}" y1="${f1(y)}" x2="${f1(fx+fw/2)}" y2="${f1(y)}" style="stroke:#222;stroke-width:1px"/>`+T(fx,y+12,d,'middle',12)+T(fx+fw/2+3,y+5,unit,'start',14);}
function rectSvg(W,Wl,Hv){ // W: [w,n,d] 가로(대분수), Hv: 세로(소수 문자열)
 const wv=W[0]+W[1]/W[2],hv=Number(Hv),PW=220,PH=PW*hv/wv,x0=40,y0=14,x1=x0+PW,y1=y0+PH;
 const arcB=`<path d="M${x0} ${f1(y1+4)}Q${f1((x0+x1)/2)} ${f1(y1+30)} ${x1} ${f1(y1+4)}" style="${DIM}"/>`;
 const arcR=`<path d="M${f1(x1+4)} ${y0}Q${f1(x1+30)} ${f1((y0+y1)/2)} ${f1(x1+4)} ${f1(y1)}" style="${DIM}"/>`;
 return svg(360,y1+48,`가로 ${Wl} cm, 세로 ${Hv} cm인 직사각형`,
  `<rect x="${x0}" y="${y0}" width="${f1(PW)}" height="${f1(PH)}" style="fill:#f1f1f1;${S}"/>`+arcB+arcR+
  svgMix((x0+x1)/2,y1+34,W[0],W[1],W[2],'cm')+T(x1+22,(y0+y1)/2+5,Hv+' cm','start',14));}

// ---------- 개념탐구 1: 분수 나눗셈의 이해 ----------
function e1(a,b,c,d,p,q,r,s,t){
 const A=Q(a,b),C=Q(c,d),R=div(A,C),x=sub(p,q),y=div(div(r,s),t),ans=div(x,y);
 const fa=ff(a,b),fc=ff(c,d);
 return {
  prompt:BX(P([`(1) ${fa} ÷ ${fc} = ${fa} × ${ff(d,c)}인 이유를 설명하세요.`,
   `(2) ${fa} ÷ ${fc} = ${im(R)}를 이용하여 짧은 글짓기를 해 보세요.`,
   `(3) (${im(p)} − ${im(q)}) ÷ (${im(r)} ÷ ${im(s)} ÷ ${im(t)})를 계산하세요.`])),
  answer:`(1) 페인트 ${fc} L로 벽 ${fa} m²를 칠한다고 하면, 페인트 ${ff(1,d)} L로는 ${fa} ÷ ${c} (m²)를 칠하고, 페인트 1 L로는 그 ${d}배를 칠합니다. 따라서 ${fa} ÷ ${fc} = ${fa} × ${ff(1,c)} × ${d} = ${fa} × ${ff(d,c)}입니다. `+
   `(2) 예: 페인트 ${fc} L로 벽 ${fa} m²를 칠할 수 있을 때, 페인트 1 L로 칠할 수 있는 벽의 넓이는 ${fa} ÷ ${fc} = ${im(R)} (m²)입니다. (3) ${sh(ans)}`,
  solution:ol([`(1) ${fc}는 ${ff(1,d)}이 ${c}개인 수입니다. 페인트 ${fc} L로 벽 ${fa} m²를 칠한다고 생각하면, 페인트 ${ff(1,d)} L로 칠하는 넓이는 ${fa} ÷ ${c} = ${fa} × ${ff(1,c)} (m²)입니다.`,
   `페인트 1 L는 ${ff(1,d)} L의 ${d}배이므로 칠하는 넓이는 ${fa} × ${ff(1,c)} × ${d} = ${fa} × ${ff(d,c)} (m²)입니다. 이것이 ${fa} ÷ ${fc}의 값이므로 나누는 분수의 분모와 분자를 바꾸어 곱한 것과 같습니다.`,
   `(2) 나눗셈 ${fa} ÷ ${fc}는 '${fc}만큼에 ${fa}만큼일 때 1만큼에는 얼마인가'를 구하는 식으로 쓸 수 있습니다. 예를 들어 "페인트 ${fc} L로 벽 ${fa} m²를 칠할 수 있을 때, 페인트 1 L로 칠할 수 있는 벽의 넓이는 몇 m²인가요?"라는 이야기를 만들 수 있고, 답은 ${im(R)} m²입니다.`,
   `(3) 앞의 괄호: ${im(p)} − ${im(q)} = ${im(x)}입니다.`,
   `뒤의 괄호: ${im(r)} ÷ ${im(s)} ÷ ${im(t)} = ${im(r)} × ${im(inv(s))} × ${im(inv(t))} = ${im(y)}입니다.`,
   `따라서 ${im(x)} ÷ ${im(y)} = ${im(x)} × ${im(inv(y))} = ${sh(ans)}입니다.`])};}

// ---------- 개념탐구 3: 번분수, 수 카드로 만든 (대분수)÷(대분수) ----------
function e3(p,q,r,s,cards){
 const fr=Q(r,s),inA=add(Q(q),fr),inB=sub(Q(q),fr),tA=div(Q(p),inA),tB=div(Q(p),inB),top=sub(Q(2),tA),bot=add(Q(2),tB),v1=div(top,bot);
 const fs=ff(r,s);
 const lab=`(2 − ${p} ÷ (${q} + ${s}분의 ${r})) ÷ (2 + ${p} ÷ (${q} − ${s}분의 ${r}))`;
 const big=cfr(`2 − ${cfr(p,`${q} + ${fs}`,`${q}과 ${s}분의 ${r}의 합분의 ${p}`)}`,`2 + ${cfr(p,`${q} − ${fs}`,`${q}과 ${s}분의 ${r}의 차분의 ${p}`)}`,lab);
 // 수 카드: 자연수 부분은 가장 큰 수 ÷ 가장 작은 수, 남은 네 장 중 가장 작은 수를 나누는 수의 분자로 둡니다.
 const cs=cards.slice().sort((a,b)=>a-b),hi=cs[5],lo=cs[0],rest=cs.slice(1,5),nm=rest[0],others=rest.slice(1);
 const cases=others.map(den=>{const o=others.filter(x=>x!==den);const dv=M(lo,nm,den),dd=M(hi,o[0],o[1]);return {den,o,dv,dd,qv:div(dd,dv)};});
 let best=cases[0];cases.forEach(c=>{if(lt(best.qv,c.qv))best=c;});
 const v2=best.qv;
 const cardHtml=cards.map(c=>`<span style="display:inline-block;min-width:1.4em;padding:0 .2em;border:1px solid #222;text-align:center;margin:0 .1em">${c}</span>`).join(' ');
 return {
  prompt:P([`(1) 다음을 계산하여 기약분수로 나타내어 보세요.`,`<p style="text-align:center;font-size:1.15em">${big}</p>`,
   `(2) 수 카드 ${cardHtml}를 한 번씩만 사용하여 (대분수) ÷ (대분수)를 만들려고 합니다. 나눗셈의 몫이 가장 클 때의 몫을 구해 보세요.`]),
  answer:`(1) ${sh(v1)} (2) ${sh(v2)}`,
  solution:ol([`(1) 분자와 분모 안에 있는 작은 분수식부터 계산합니다. ${q} + ${fs} = ${im(inA)}이므로 ${p} ÷ ${im(inA)} = ${im(tA)}이고, 분자는 2 − ${im(tA)} = ${im(top)}입니다.`,
   `${q} − ${fs} = ${im(inB)}이므로 ${p} ÷ ${im(inB)} = ${im(tB)}이고, 분모는 2 + ${im(tB)} = ${im(bot)}입니다.`,
   `따라서 ${im(top)} ÷ ${im(bot)} = ${im(top)} × ${im(inv(bot))} = ${sh(v1)}입니다.`,
   `(2) 몫이 가장 크려면 나누어지는 수는 크게, 나누는 수는 작게 만들어야 합니다. 자연수 부분에 가장 큰 수 ${hi}을(를) 나누어지는 수에, 가장 작은 수 ${lo}을(를) 나누는 수에 놓습니다.`,
   `나누는 수의 분수 부분은 작아야 하므로 남은 수 ${rest.join(', ')} 중 가장 작은 ${nm}을(를) 분자로 놓고, 분모를 바꾸어 가며 비교합니다. `+
    cases.map(c=>`${mx(hi,c.o[0],c.o[1])} ÷ ${mx(lo,nm,c.den)} = ${sh(c.qv)}`).join(', ')+'입니다.',
   `이 중 가장 큰 몫은 ${mx(hi,best.o[0],best.o[1])} ÷ ${mx(lo,nm,best.den)} = ${im(best.dd)} × ${im(inv(best.dv))} = ${sh(v2)}입니다.`])};}

// ---------- 개념탐구 5 Mission ----------
function m52(a,b,avg){ // 국어 = 수학×a, 과학 = 국어×b
 const c=mul(a,b),sum=add(add(Q(1),a),c),tot=avg*3,ans=div(Q(tot),sum);
 return {prompt:P([`다음은 민아의 국어, 수학, 과학 점수에 대한 설명입니다. 세 과목 점수의 평균이 ${avg}점일 때 수학 점수는 몇 점인지 구해 보세요.`,
   BX(`<ul style="margin:0;padding-left:1.2em"><li>국어 점수는 수학 점수의 ${sh(a)}배입니다.</li><li>과학 점수는 국어 점수의 ${sh(b)}배입니다.</li></ul>`)]),
  answer:sh(ans)+'점',
  solution:ol([`세 과목 점수의 합은 ${avg} × 3 = ${tot}(점)입니다.`,
   `수학 점수를 □점이라 하면 국어 점수는 □ × ${sh(a)}, 과학 점수는 □ × ${sh(a)} × ${sh(b)} = □ × ${im(c)}입니다.`,
   `세 점수의 합은 □ × (1 + ${im(a)} + ${im(c)}) = □ × ${im(sum)}이므로 □ × ${im(sum)} = ${tot}입니다.`,
   `□ = ${tot} ÷ ${im(sum)} = ${tot} × ${im(inv(sum))} = ${sh(ans)}이므로 수학 점수는 ${sh(ans)}점입니다.`])};}
function m53(r,s1,w,s2,T){ // 장미 = 카네이션×r
 const cl=mul(sub(Q(1),s1),sub(Q(1),w)),rl=mul(r,sub(Q(1),s2)),k=add(cl,rl),C=div(Q(T),k),R=mul(C,r),tot=add(C,R);
 return {prompt:P([`어느 꽃집에 있는 장미 수는 카네이션 수의 ${sh(r)}배입니다. 카네이션의 ${sh(s1)}은(는) 팔았고 나머지의 ${sh(w)}은(는) 시들어서 버렸습니다. 장미의 ${sh(s2)}을(를) 팔고 남은 카네이션과 장미의 수를 세어 보았더니 모두 ${T}송이였습니다. 이 꽃집에 처음 있던 장미와 카네이션은 모두 몇 송이인가요?`]),
  answer:sh(tot)+'송이',
  solution:ol([`처음 카네이션 수를 □송이라 하면 장미는 □ × ${sh(r)}송이입니다.`,
   `남은 카네이션은 □ × (1 − ${im(s1)}) × (1 − ${im(w)}) = □ × ${im(cl)}입니다.`,
   `남은 장미는 □ × ${im(r)} × (1 − ${im(s2)}) = □ × ${im(rl)}입니다.`,
   `남은 꽃은 □ × (${im(cl)} + ${im(rl)}) = □ × ${im(k)} = ${T}이므로 □ = ${T} ÷ ${im(k)} = ${sh(C)}입니다.`,
   `장미는 ${sh(C)} × ${sh(r)} = ${sh(R)}(송이)이므로 처음 있던 꽃은 모두 ${sh(C)} + ${sh(R)} = ${sh(tot)}(송이)입니다.`])};}
function m54(a,b,A,c,d){
 const k1=mul(a,b),O=div(Q(A),k1),k2=mul(c,d),ans=mul(O,k2);
 return {prompt:P([`직사각형 모양의 땅이 있습니다. 이 땅의 가로를 ${sh(a)}배로 줄이고 세로를 ${im(b)}배로 늘이면 넓이가 ${A} m²가 됩니다. 처음 땅의 가로를 ${sh(c)}배로 줄이고 세로를 ${im(d)}배로 늘이면 넓이는 몇 m²인가요?`]),
  answer:sh(ans)+' m²',
  solution:ol([`가로를 ${sh(a)}배, 세로를 ${sh(b)}배 하면 넓이는 ${im(a)} × ${im(b)} = ${im(k1)}(배)가 됩니다.`,
   `처음 땅의 넓이는 ${A} ÷ ${im(k1)} = ${A} × ${im(inv(k1))} = ${sh(O)} (m²)입니다.`,
   `가로를 ${sh(c)}배, 세로를 ${sh(d)}배 하면 넓이는 ${im(c)} × ${im(d)} = ${im(k2)}(배)가 됩니다.`,
   `따라서 넓이는 ${sh(O)} × ${im(k2)} = ${sh(ans)} (m²)입니다.`])};}
function m55(h,m,dist,late,total){
 const t=add(Q(h),Q(m,60)),v=div(dist,t),ans=mul(v,Q(late,60));
 return {prompt:P([`어느 자동차가 ${h}시간 ${m}분 동안 ${sh(dist)} km를 가는 빠르기로 일정하게 가다가, 중간에 빠르기를 반으로 줄였더니 줄이기 전 빠르기로 갔을 때 도착해야 할 시각보다 ${late}분 늦게 도착했습니다. 간 거리가 모두 ${total} km일 때, 중간에 반으로 줄인 빠르기로 간 거리는 몇 km인가요?`]),
  answer:sh(ans)+' km',
  solution:ol([`${h}시간 ${m}분은 ${sh(t)}시간이므로 처음 빠르기는 한 시간에 ${sh(dist)} ÷ ${sh(t)} = ${im(dist)} × ${im(inv(t))} = ${sh(v)} (km)입니다.`,
   `빠르기를 반으로 줄이면 같은 거리를 가는 데 걸리는 시간이 2배가 됩니다. 따라서 늦어진 ${late}분은 줄인 빠르기로 간 거리를 처음 빠르기로 갈 때 걸리는 시간과 같습니다.`,
   `${late}분은 ${im(Q(late,60))}시간이므로 줄인 빠르기로 간 거리는 ${sh(v)} × ${im(Q(late,60))} = ${sh(ans)} (km)입니다.`,
   `${sh(ans)} km는 전체 ${total} km보다 짧으므로 조건에 맞습니다.`])};}
function m56(p,q,g){
 const a=mul(p,p),b=mul(q,q),k=sub(a,b),H=div(g,k);
 return {prompt:P([`두 개의 공 ㉮, ㉯를 같은 높이에서 수직으로 바닥에 떨어뜨렸습니다. ㉮는 떨어진 높이의 ${sh(p)}만큼 튀어 오르고, ㉯는 떨어진 높이의 ${sh(q)}만큼 튀어 오릅니다. 두 공 ㉮, ㉯가 두 번째로 튀어 오른 높이의 차가 ${sh(g)} m일 때, 처음 공을 떨어뜨린 높이는 몇 m인지 기약분수로 나타내어 보세요.`]),
  answer:sh(H)+' m',
  solution:ol([`처음 높이를 □ m라 하면 ㉮가 두 번째로 튀어 오른 높이는 □ × ${im(p)} × ${im(p)} = □ × ${im(a)}입니다.`,
   `㉯가 두 번째로 튀어 오른 높이는 □ × ${im(q)} × ${im(q)} = □ × ${im(b)}입니다.`,
   `높이의 차는 □ × (${im(a)} − ${im(b)}) = □ × ${im(k)}이고 이것이 ${sh(g)} m입니다.`,
   `□ = ${sh(g)} ÷ ${im(k)} = ${im(g)} × ${im(inv(k))} = ${sh(H)}이므로 처음 높이는 ${sh(H)} m입니다.`])};}

// ---------- 개념탐구 6: 분수와 소수의 혼합 계산 ----------
function e6x(n,T,w,W){
 const per=div(T,Q(n)),bags=div(D(W),w),ans=mul(per,bags);
 return {prompt:P([`어느 밀가루 공장에서 밀가루 ${n}포대를 생산하는 데 ${sh(T)}시간이 걸립니다. 한 포대에 들어 있는 밀가루의 무게는 ${sh(w)} kg입니다. 어느 제빵 회사에서 빵을 만드는 데 밀가루 ${W} kg이 필요해서 이 공장에 주문하였습니다. 이 공장에서 제빵 회사에 필요한 밀가루를 생산하는 데 걸리는 시간은 모두 몇 시간인가요?`]),
  answer:sh(ans)+'시간',
  solution:ol([`필요한 포대 수는 ${W} ÷ ${sh(w)} = ${im(D(W))} × ${im(inv(w))} = ${sh(bags)}(포대)입니다.`,
   `한 포대를 생산하는 데 걸리는 시간은 ${sh(T)} ÷ ${n} = ${im(T)} × ${ff(1,n)} = ${sh(per)}(시간)입니다.`,
   `따라서 걸리는 시간은 ${sh(per)} × ${sh(bags)} = ${sh(ans)}(시간)입니다.`])};}
function e6e1(a,b){
 const ans=div(D(a),b);
 return {prompt:P([`㉠을 ㉡으로 나눈 몫은 ${a}이고, ㉠을 ㉢으로 나눈 몫은 ${sh(b)}입니다. 이때 ㉢을 ㉡으로 나눈 몫을 구해 보세요.`]),
  answer:sh(ans),
  solution:ol([`㉠ ÷ ㉡ = ${a}이므로 ㉠ = ㉡ × ${a}이고, ㉠ ÷ ㉢ = ${sh(b)}이므로 ㉠ = ㉢ × ${sh(b)}입니다.`,
   `따라서 ㉡ × ${a} = ㉢ × ${sh(b)}입니다.`,
   `양쪽을 ㉡으로 나누고 ${sh(b)}로 나누면 ㉢ ÷ ㉡ = ${a} ÷ ${sh(b)} = ${im(D(a))} × ${im(inv(b))} = ${sh(ans)}입니다.`])};}
function e6e2(a,b,c,e){
 const add2=mul(sub(Q(1),a),b),fill=add(a,add2),emp=sub(Q(1),fill),part=sub(emp,e),cap=div(D(c),part);
 return {prompt:P([`물통에 물이 ${sh(a)}만큼 들어 있습니다. 이 물통에 나머지의 ${sh(b)}만큼 물을 채운 다음, ${c} L의 물을 더 넣었더니 남은 부분이 전체의 ${sh(e)}이(가) 되었습니다. 이 물통의 들이는 몇 L인가요?`]),
  answer:sh(cap)+' L',
  solution:ol([`처음 비어 있던 부분은 전체의 1 − ${im(a)} = ${im(sub(Q(1),a))}이고, 그중 ${im(b)}을(를) 채웠으므로 더 채운 물은 전체의 ${im(sub(Q(1),a))} × ${im(b)} = ${im(add2)}입니다.`,
   `이때까지 채워진 물은 전체의 ${im(a)} + ${im(add2)} = ${im(fill)}이므로 비어 있는 부분은 전체의 ${im(emp)}입니다.`,
   `${c} L를 넣었더니 비어 있는 부분이 ${im(e)}이(가) 되었으므로 ${c} L는 전체의 ${im(emp)} − ${im(e)} = ${im(part)}입니다.`,
   `물통의 들이는 ${c} ÷ ${im(part)} = ${sh(cap)} (L)입니다.`])};}
function e6e3(k,pb,pg,N){
 const cb=mul(k,Q(100+pb,100)),cg=Q(100+pg,100),sum=add(cb,cg),G=div(Q(N),sum),B=mul(G,k),Bn=mul(B,Q(100+pb,100));
 return {prompt:P([`작년에 민호네 학교의 6학년 남학생 수는 여학생 수의 ${sh(k)}이었습니다. 올해에는 6학년 남학생이 ${pb}%, 여학생이 ${pg}% 늘어서 전체 6학년 학생 수가 ${N}명이 되었습니다. 올해 6학년 남학생 수를 구해 보세요.`]),
  answer:sh(Bn)+'명',
  solution:ol([`작년 여학생 수를 □명이라 하면 작년 남학생 수는 □ × ${im(k)}입니다.`,
   `올해 남학생 수는 □ × ${im(k)} × ${(100+pb)/100} = □ × ${im(cb)}, 올해 여학생 수는 □ × ${(100+pg)/100} = □ × ${im(cg)}입니다.`,
   `□ × (${im(cb)} + ${im(cg)}) = □ × ${im(sum)} = ${N}이므로 □ = ${N} ÷ ${im(sum)} = ${sh(G)}입니다.`,
   `작년 남학생은 ${sh(G)} × ${im(k)} = ${sh(B)}(명)이므로 올해 남학생은 ${sh(B)} × ${(100+pb)/100} = ${sh(Bn)}(명)입니다.`])};}
// ops: [['×'|'÷', 표시문자열, 값], ...]
function e6e4(exprs){
 const sym=['㉠','㉡','㉢','㉣'];
 const coef=exprs.map(ops=>ops.reduce((acc,[o,,v])=>o==='×'?mul(acc,v):div(acc,v),Q(1)));
 const order=[0,1,2,3].sort((i,j)=>lt(coef[i],coef[j])?-1:1);
 const show=i=>sym[i]+exprs[i].map(([o,t])=>` ${o} ${t}`).join('');
 const conv=i=>sym[i]+exprs[i].map(([o,t,v])=>` × ${im(o==='×'?v:inv(v))}`).join('')+` = ${sym[i]} × ${im(coef[i])}`;
 return {prompt:P([`㉠, ㉡, ㉢, ㉣은 모두 0보다 큰 수이고, 다음 네 식의 계산 결과는 모두 같습니다. ㉠, ㉡, ㉢, ㉣을 비교하여 큰 수부터 차례로 기호를 써 보세요.`,
   `<p style="text-align:center">${[0,1,2,3].map(show).join(',&nbsp;&nbsp; ')}</p>`]),
  answer:order.map(i=>sym[i]).join(', '),
  solution:ol([`각 식을 곱셈 하나로 바꿉니다. 나눗셈은 나누는 수의 역수를 곱합니다.`,
   ...[0,1,2,3].map(conv).map(s=>s+'입니다.'),
   `계산 결과가 같으므로 곱하는 수가 작을수록 처음 수가 큽니다. 곱하는 수를 작은 것부터 늘어놓으면 ${order.map(i=>im(coef[i])).join(' &lt; ')}입니다.`,
   `따라서 큰 수부터 차례로 쓰면 ${order.map(i=>sym[i]).join(', ')}입니다.`])};}
function e6m1(A,B,C){
 // (1) a ÷ (b + c) × d − e
 const [a,b,c,d,e]=A,s1=add(b,D(c)),r1=sub(mul(div(D(a),s1),d),e);
 // (2) {1 − (f+g) × (h+i)} ÷ j
 const [f,g,h,i,j]=B,s2=add(f,g),s3=add(D(h),D(i)),p2=mul(s2,s3),in2=sub(Q(1),p2),r2=div(in2,j);
 // (3) k ÷ [m × {n ÷ (o × p) − q} − t]
 const [k,m,n,o,p,q,t]=C,op=mul(o,p),nd=div(n,op),mq=sub(nd,D(q)),mm=mul(m,mq),br=sub(mm,t),r3=div(D(k),br);
 return {prompt:P([`다음을 계산해 보세요.`,
   `(1) ${a} ÷ (${sh(b)} + ${c}) × ${sh(d)} − ${sh(e)}`,
   `(2) {1 − (${sh(f)} + ${sh(g)}) × (${h} + ${i})} ÷ ${sh(j)}`,
   `(3) ${k} ÷ [${sh(m)} × {${sh(n)} ÷ (${sh(o)} × ${sh(p)}) − ${q}} − ${sh(t)}]`]),
  answer:`(1) ${sh(r1)} (2) ${sh(r2)} (3) ${sh(r3)}`,
  solution:ol([`(1) ${sh(b)} + ${c} = ${im(b)} + ${im(D(c))} = ${im(s1)}이고, ${a} ÷ ${im(s1)} = ${im(div(D(a),s1))}입니다.`,
   `${im(div(D(a),s1))} × ${sh(d)} = ${sh(mul(div(D(a),s1),d))}이고, ${sh(mul(div(D(a),s1),d))} − ${sh(e)} = ${sh(r1)}입니다.`,
   `(2) ${sh(f)} + ${sh(g)} = ${im(s2)}, ${h} + ${i} = ${im(s3)}이므로 ${im(s2)} × ${im(s3)} = ${im(p2)}입니다.`,
   `1 − ${im(p2)} = ${im(in2)}이고, ${im(in2)} ÷ ${sh(j)} = ${im(in2)} × ${im(inv(j))} = ${sh(r2)}입니다.`,
   `(3) 가장 안쪽 괄호: ${sh(o)} × ${sh(p)} = ${im(o)} × ${im(p)} = ${im(op)}입니다.`,
   `중괄호: ${sh(n)} ÷ ${im(op)} = ${im(n)} × ${im(inv(op))} = ${im(nd)}이고, ${im(nd)} − ${q} = ${im(mq)}입니다.`,
   `대괄호: ${sh(m)} × ${im(mq)} = ${im(mm)}이고, ${im(mm)} − ${sh(t)} = ${im(br)}입니다.`,
   `따라서 ${k} ÷ ${im(br)} = ${im(D(k))} × ${im(inv(br))} = ${sh(r3)}입니다.`])};}
function e6m2(a,mi,se,dist,fuel,h){
 const t=add(Q(mi),Q(se,60)),vm=div(D(a),t),vh=mul(vm,Q(60)),go=mul(vh,h),pk=div(D(fuel),dist),ans=mul(go,pk);
 return {prompt:P([`${mi}분 ${se}초 동안 ${a} km를 달리는 자동차가 있습니다. 이 자동차가 ${sh(dist)} km를 달리는 데 ${fuel} L의 휘발유를 사용했다면, 같은 빠르기로 ${sh(h)}시간 동안 달리는 데 필요한 휘발유는 몇 L인가요?`]),
  answer:sh(ans)+' L',
  solution:ol([`${mi}분 ${se}초는 ${sh(t)}분이므로 1분 동안 달리는 거리는 ${a} ÷ ${sh(t)} = ${im(D(a))} × ${im(inv(t))} = ${sh(vm)} (km)입니다.`,
   `1시간(60분) 동안 ${sh(vm)} × 60 = ${sh(vh)} (km)를 달리므로 ${sh(h)}시간 동안 ${sh(vh)} × ${im(h)} = ${sh(go)} (km)를 달립니다.`,
   `1 km를 달리는 데 필요한 휘발유는 ${fuel} ÷ ${sh(dist)} = ${im(D(fuel))} × ${im(inv(dist))} = ${im(pk)} (L)입니다.`,
   `따라서 필요한 휘발유는 ${sh(go)} × ${im(pk)} = ${sh(ans)} (L)입니다.`])};}
function e6m3(a,b,c,d,e){
 const x=mul(D(a),b),y=div(c,d),dif=lt(x,y)?sub(y,x):sub(x,y),ans=add(dif,e);
 return {prompt:P([`${a}의 ${sh(b)}배와 ${sh(c)}를 ${sh(d)}로 나눈 몫의 차보다 ${sh(e)}만큼 큰 수는 얼마인가요?`]),
  answer:sh(ans),
  solution:ol([`${a}의 ${sh(b)}배는 ${a} × ${sh(b)} = ${im(D(a))} × ${im(b)} = ${sh(x)}입니다.`,
   `${sh(c)} ÷ ${sh(d)} = ${im(c)} × ${im(inv(d))} = ${sh(y)}입니다.`,
   dif[0]===0?`두 값이 같으므로 차는 0입니다.`:`두 값의 차는 ${lt(x,y)?`${sh(y)} − ${sh(x)}`:`${sh(x)} − ${sh(y)}`} = ${sh(dif)}입니다.`,
   `구하는 수는 ${sh(dif)} + ${sh(e)} = ${sh(ans)}입니다.`])};}
function e6m4(p,q,dec,d1){
 const k=mul(D(p),q),dk=sub(Q(1),k),A=div(D(dec),dk),d2=div(mul(A,Q(2)),d1);
 return {prompt:P([`어떤 마름모의 두 대각선의 길이를 각각 ${p}배, ${sh(q)}배 하였더니 넓이가 처음보다 ${dec} cm² 줄었습니다. 처음 마름모의 한 대각선의 길이가 ${sh(d1)} cm일 때, 다른 대각선의 길이를 구해 보세요.`]),
  answer:sh(d2)+' cm',
  solution:ol([`두 대각선을 ${p}배, ${sh(q)}배 하면 넓이는 ${im(D(p))} × ${im(q)} = ${im(k)}(배)가 됩니다.`,
   `넓이가 처음 넓이의 1 − ${im(k)} = ${im(dk)}만큼 줄었으므로 처음 넓이는 ${dec} ÷ ${im(dk)} = ${sh(A)} (cm²)입니다.`,
   `마름모의 넓이는 (한 대각선) × (다른 대각선) ÷ 2이므로 다른 대각선은 ${sh(A)} × 2 ÷ ${sh(d1)} = ${im(mul(A,Q(2)))} × ${im(inv(d1))} = ${sh(d2)} (cm)입니다.`])};}
function e6m5(W1,k,W2){
 const lost=sub(D(W1),W2),drink=mul(lost,Q(k)),bottle=sub(D(W1),drink),ans=div(drink,bottle);
 return {prompt:P([`음료수가 담긴 병의 무게를 재었더니 ${W1} kg이었고, 들어 있던 음료수의 ${ff(1,k)}을(를) 마시고 난 후 무게를 재었더니 ${sh(W2)} kg이었습니다. 처음 병에 들어 있던 음료수의 무게는 병의 무게의 몇 배인가요?`]),
  answer:sh(ans)+'배',
  solution:ol([`마신 음료수의 무게는 ${W1} − ${sh(W2)} = ${im(D(W1))} − ${im(W2)} = ${im(lost)} (kg)입니다.`,
   `이것이 음료수 전체의 ${ff(1,k)}이므로 처음 음료수의 무게는 ${im(lost)} × ${k} = ${sh(drink)} (kg)입니다.`,
   `병의 무게는 ${W1} − ${sh(drink)} = ${sh(bottle)} (kg)입니다.`,
   `따라서 ${sh(drink)} ÷ ${sh(bottle)} = ${im(drink)} × ${im(inv(bottle))} = ${sh(ans)}(배)입니다.`])};}
function e6m6(W,H,s){
 const wq=M(...W),sq=M(...s),hq=D(H),nw=Math.floor(wq[0]*sq[1]/(wq[1]*sq[0])),nh=Math.floor(hq[0]*sq[1]/(hq[1]*sq[0]));
 const Wl=`${W[0]}과 ${W[2]}분의 ${W[1]}`;
 return {prompt:P([`그림과 같은 직사각형 모양의 도화지를 잘라서 한 변의 길이가 ${mx(...s)} cm인 정사각형을 최대한 많이 만들려고 합니다. 정사각형은 모두 몇 개 만들 수 있나요?`,rectSvg(W,Wl,H)]),
  answer:(nw*nh)+'개',
  solution:ol([`가로 ${mx(...W)} cm에는 ${mx(...W)} ÷ ${mx(...s)} = ${im(wq)} × ${im(inv(sq))} = ${sh(div(wq,sq))}이므로 정사각형을 ${nw}개까지 놓을 수 있습니다.`,
   `세로 ${H} cm에는 ${H} ÷ ${mx(...s)} = ${im(hq)} × ${im(inv(sq))} = ${sh(div(hq,sq))}이므로 정사각형을 ${nh}개까지 놓을 수 있습니다.`,
   `따라서 정사각형은 모두 ${nw} × ${nh} = ${nw*nh}(개) 만들 수 있습니다.`])};}

// ---------- 문항 ----------
const pool=(key,rc,arr,extra)=>Object.assign({key,resultContract:rc,answerVisualRequired:false,pool:arr},extra||{});
const ITEMS={
 '6-2-u1-e1-exploration':pool('source62U1E1Exploration1','explanation',[
   e1(5,8,4,7,Q(3,4),Q(5,8),Q(1,63),Q(3,7),Q(4,81)),
   e1(3,5,2,9,Q(5,6),Q(3,4),Q(1,45),Q(2,9),Q(3,50)),
   e1(4,9,5,7,Q(2,3),Q(4,7),Q(1,56),Q(3,8),Q(5,42))]),
 '6-2-u1-e3-exploration':pool('source62U1E3Exploration1','multi-value',[
   e3(6,3,4,5,[1,3,4,7,8,9]),e3(4,3,1,2,[1,3,5,6,7,9]),e3(6,4,2,3,[1,2,4,5,7,8])]),
 '6-2-u1-e5-mission-2':pool('source62U1E5Mission2','single-value',[
   m52(Q(3,4),M(1,1,6),84),m52(Q(5,6),M(1,1,4),69),m52(Q(4,5),M(1,1,8),90)]),
 '6-2-u1-e5-mission-3':pool('source62U1E5Mission3','single-value',[
   m53(M(1,2,3),Q(1,3),Q(3,4),Q(3,5),45),m53(M(1,1,2),Q(1,5),Q(3,4),Q(2,3),56),m53(M(1,3,4),Q(1,3),Q(1,2),Q(5,7),60)]),
 '6-2-u1-e5-mission-4':pool('source62U1E5Mission4','single-value',[
   m54(Q(4,5),Q(6,5),120,Q(3,5),Q(7,5)),m54(Q(5,7),Q(7,6),100,Q(1,2),Q(3,2)),m54(Q(2,3),Q(9,8),180,Q(3,4),Q(7,6))]),
 '6-2-u1-e5-mission-5':pool('source62U1E5Mission5','single-value',[
   m55(1,25,M(70,5,6),30,75),m55(1,10,M(52,1,2),40,80),m55(1,20,M(74,2,3),15,70)]),
 '6-2-u1-e5-mission-6':pool('source62U1E5Mission6','single-value',[
   m56(Q(1,2),Q(1,5),M(1,2,5)),m56(Q(2,3),Q(1,4),M(2,4,9)),m56(Q(3,4),Q(1,3),M(2,1,6))]),
 '6-2-u1-e6-exploration':pool('source62U1E6Exploration1','single-value',[
   e6x(4,M(6,2,3),M(9,2,5),'1156.2'),e6x(3,M(4,1,2),M(12,4,5),'1100.8'),e6x(5,M(8,3,4),M(7,3,5),'1124.8')]),
 '6-2-u1-e6-example-1':pool('source62U1E6Example1','single-value',[e6e1('3.2',Q(4,5)),e6e1('4.5',Q(3,4)),e6e1('5.6',Q(4,5))]),
 '6-2-u1-e6-example-2':pool('source62U1E6Example2','single-value',[
   e6e2(Q(2,5),Q(3,4),'3.5',Q(1,10)),e6e2(Q(1,3),Q(1,2),'2.5',Q(1,4)),e6e2(Q(1,4),Q(2,3),'4.5',Q(1,8))]),
 '6-2-u1-e6-example-3':pool('source62U1E6Example3','single-value',[e6e3(Q(3,4),4,3,362),e6e3(Q(4,5),5,2,279),e6e3(Q(2,3),5,4,261)]),
 '6-2-u1-e6-example-4':pool('source62U1E6Example4','single-value',[
   e6e4([[['×',ff(3,5),Q(3,5)],['÷','1.6',D('1.6')]],[['÷','0.3',D('0.3')],['×',mx(1,7,8),M(1,7,8)]],[['×','0.25',D('0.25')],['×',mx(2,2,3),M(2,2,3)]],[['÷',ff(4,5),Q(4,5)],['÷','1.2',D('1.2')]]]),
   e6e4([[['×',ff(2,3),Q(2,3)],['÷','0.8',D('0.8')]],[['÷','0.4',D('0.4')],['×',mx(1,1,5),M(1,1,5)]],[['×','0.75',D('0.75')],['×',mx(1,1,2),M(1,1,2)]],[['÷',ff(5,6),Q(5,6)],['÷','1.5',D('1.5')]]]),
   e6e4([[['×',ff(5,8),Q(5,8)],['÷','0.5',D('0.5')]],[['÷','0.6',D('0.6')],['×',mx(1,1,2),M(1,1,2)]],[['×','0.4',D('0.4')],['×',mx(1,3,4),M(1,3,4)]],[['÷',ff(3,4),Q(3,4)],['÷','2.4',D('2.4')]]])]),
 '6-2-u1-e6-mission-1':pool('source62U1E6Mission1','multi-value',[
   e6m1(['0.75',Q(1,2),'0.125',M(6,1,4),M(3,1,2)],[Q(1,2),Q(1,3),'0.25','0.2',Q(1,6)],['0.64',M(2,8,21),M(4,1,3),M(1,6,7),M(3,1,3),'0.6',Q(3,14)]),
   e6m1(['0.6',Q(1,4),'0.15',M(3,1,3),M(2,1,2)],[Q(1,3),Q(1,4),'0.4','0.2',Q(1,5)],['1.35',M(1,7,8),M(4,1,5),M(1,2,5),M(2,1,2),'0.8',Q(2,3)]),
   e6m1(['0.9',Q(1,5),'0.25',M(4,1,2),M(5,1,3)],[Q(1,4),Q(1,6),'0.5','0.1',Q(1,3)],['0.36',M(2,2,5),M(5,1,4),M(2,1,4),M(1,1,3),'1.5',Q(4,7)])]),
 '6-2-u1-e6-mission-2':pool('source62U1E6Mission2','single-value',[
   e6m2('3.5',2,20,M(47,1,4),'5.4',Q(2,3)),e6m2('4.2',3,30,M(36,2,5),'4.2',Q(3,4)),e6m2('2.8',2,40,M(50,2,5),'4.5',Q(5,6))]),
 '6-2-u1-e6-mission-3':pool('source62U1E6Mission3','single-value',[
   e6m3('1.25',M(1,3,5),M(3,4,5),M(1,9,10),M(6,4,5)),e6m3('1.75',M(1,1,7),M(4,1,2),M(1,4,5),M(3,2,3)),e6m3('2.25',M(1,1,3),M(5,3,5),M(2,1,3),M(2,3,4))]),
 '6-2-u1-e6-mission-4':pool('source62U1E6Mission4','single-value',[
   e6m4('0.8',M(1,1,5),'5.3',M(10,3,5)),e6m4('0.75',M(1,1,4),'6.25',M(12,1,2)),e6m4('0.6',M(1,1,2),'6.3',M(8,2,5))]),
 '6-2-u1-e6-mission-5':pool('source62U1E6Mission5','single-value',[
   e6m5('1.6',8,M(1,37,80)),e6m5('2.1',6,M(1,17,20)),e6m5('1.8',5,M(1,27,50))]),
 '6-2-u1-e6-mission-6':pool('source62U1E6Mission6','single-value',[
   e6m6([48,3,5],'31.9',[5,9,10]),e6m6([35,1,5],'22.6',[3,7,10]),e6m6([52,1,2],'30.8',[6,1,4])]),
};
function build(id,variant){const it=ITEMS[id],i=((variant|0)%it.pool.length+it.pool.length)%it.pool.length,p=it.pool[i];
 return {prompt:wrap(id,i,p.prompt),answer:p.answer,solution:wrap(id,i,p.solution),...(p.answerVisual?{answerVisual:p.answerVisual,answerKeyVisual:true}:{}),
  automaticGrading:false,resultContract:it.resultContract||'single-value',sourceItemId:id,generator:it.key,generationMode:'fixed-verified-pool',
  verifiedPoolIndex:i,variant:i,verifiedVariantCount:it.pool.length,verifiedVariantTarget:3,sourceStructurePreserved:true,sourceExact:false,
  publisherAnswerVerified:false,officialAnswerVerified:false,answerVisualRequired:!!it.answerVisualRequired,...(it.answerAssumption?{answerAssumption:it.answerAssumption}:{})};}
function install(target){const api=target&&target.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;
 const flag='__orig_'+GROUP.replace(/-/g,'_');if(api[flag])return true;
 const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),keys=new Set(Object.values(ITEMS).map(x=>x.key));
 const owns=t=>t&&(ITEMS[t.sourceItemId]||keys.has(t.generatorKey));
 const ok=t=>{const it=t&&ITEMS[t.sourceItemId];return !!it&&t.id===t.sourceItemId&&t.generatorKey===it.key&&t.reviewLocked===false&&t.sourceVerified===true;};
 api.generatorKey=function(t){return owns(t)?(ok(t)?ITEMS[t.sourceItemId].key:''):pk(t);};
 api.generate=function(t,rank,difficulty,seed,variant){return owns(t)?(ok(t)?build(t.sourceItemId,variant===undefined?0:variant):null):pg(t,rank,difficulty,seed,variant);};
 if(Array.isArray(api.names))keys.forEach(k=>{if(!api.names.includes(k))api.names.push(k);});
 Object.defineProperty(api,flag,{value:true});return true;}
const exported=Object.freeze({GROUP,ITEMS,build,install});
root['HSE_ORIG_'+GROUP.replace(/-/g,'_')]=exported;install(root);
})(typeof window!=='undefined'?window:globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 6-2 5단원 개념탐구 6 (여러 가지 문제: 원 위의 각, 겹친 넓이) 원문 구조 유형. 고정 검증 풀 3개씩.
(function(root){'use strict';
const GROUP='6-2-u5-e6';
const ff=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`; // 분수
const mx=(w,n,d)=>`<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n,d)}</span>`; // 대분수
const wrap=(id,i,body)=>`<div class="source6-original" data-source-item-id="${id}" data-pool-index="${i}">${body}</div>`;

// ---------- 공통 도구 ----------
const F=x=>Math.round(x*10000)/10000;
const N=x=>String(F(x));
const p1=x=>String(Math.round(x*10)/10);
const ST='stroke:#222;stroke-width:1.4px';
const THIN='stroke:#222;stroke-width:1px';
const DASH='stroke:#222;stroke-width:1.1px;stroke-dasharray:5 4';
const DIM='fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3';
const SHADE='#e8e4dc';
const D2R=Math.PI/180;
const svg=(w,h,body,label)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:340px;height:auto;display:block;margin:8px auto;font-family:inherit">${body}</svg>`;
const ln=(a,b,st)=>`<line x1="${p1(a[0])}" y1="${p1(a[1])}" x2="${p1(b[0])}" y2="${p1(b[1])}" style="${st||ST}"/>`;
const pl=(pts,fill,st)=>`<polygon points="${pts.map(p=>p1(p[0])+','+p1(p[1])).join(' ')}" style="fill:${fill||'none'};${st||ST}"/>`;
const ci=(cx,cy,r,fill,st)=>`<circle cx="${p1(cx)}" cy="${p1(cy)}" r="${p1(r)}" style="fill:${fill||'none'};${st||ST}"/>`;
const dot=(p,r)=>`<circle cx="${p1(p[0])}" cy="${p1(p[1])}" r="${r||2.6}" style="fill:#222"/>`;
const tx=(x,y,s,a,sz)=>`<text x="${p1(x)}" y="${p1(y)}" text-anchor="${a||'middle'}" dominant-baseline="middle" style="font-size:${sz||14}px;fill:#222">${s}</text>`;
const tw=s=>String(s).replace(/<[^>]+>/g,'').length*7.4;
// 원 위의 점: t는 맨 위에서 시계 반대 방향(왼쪽으로)으로 잰 각
const onC=(c,R,t)=>[c[0]-R*Math.sin(t*D2R),c[1]-R*Math.cos(t*D2R)];
function inter(a,b,c,d){const den=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]);const t=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/den;return [a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];}
// 꼭짓점 V에서 A쪽과 B쪽 사이의 각호(작은 쪽), lab이 있으면 이등분선 위에 글자
function ang(V,A,B,r,lab,off){const a1=Math.atan2(A[1]-V[1],A[0]-V[0]),a2=Math.atan2(B[1]-V[1],B[0]-V[0]);
 const s=[V[0]+r*Math.cos(a1),V[1]+r*Math.sin(a1)],e=[V[0]+r*Math.cos(a2),V[1]+r*Math.sin(a2)];
 const cr=Math.cos(a1)*Math.sin(a2)-Math.sin(a1)*Math.cos(a2);
 let o=`<path d="M${p1(s[0])} ${p1(s[1])} A${r} ${r} 0 0 ${cr>0?1:0} ${p1(e[0])} ${p1(e[1])}" style="fill:none;stroke:#222;stroke-width:1px"/>`;
 if(lab){let bx=Math.cos(a1)+Math.cos(a2),by=Math.sin(a1)+Math.sin(a2);const l=Math.hypot(bx,by);bx/=l;by/=l;const d=r+(off||12);o+=tx(V[0]+bx*d,V[1]+by*d,lab);}
 return o;}
function dim(a,b,lab,side,off){off=off||10;const mx_=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
 let nx=dy/len,ny=-dx/len;if(side<0){nx=-nx;ny=-ny;}
 const cx=mx_+nx*off*2,cy=my+ny*off*2,ex=8+Math.abs(nx)*tw(lab)/2+Math.abs(ny)*4;
 return `<path d="M${p1(a[0])} ${p1(a[1])} Q${p1(cx)} ${p1(cy)} ${p1(b[0])} ${p1(b[1])}" style="${DIM}"/>`+tx(mx_+nx*(off+ex),my+ny*(off+ex),lab,'middle',13);}
function rmark(V,u,v,s){s=s||9;const a=[V[0]+u[0]*s,V[1]+u[1]*s],b=[V[0]+u[0]*s+v[0]*s,V[1]+u[1]*s+v[1]*s],c=[V[0]+v[0]*s,V[1]+v[1]*s];
 return `<polyline points="${p1(a[0])},${p1(a[1])} ${p1(b[0])},${p1(b[1])} ${p1(c[0])},${p1(c[1])}" style="fill:none;stroke:#222;stroke-width:1px"/>`;}
function arrowHead(p,dir){const a=Math.atan2(dir[1],dir[0]),l=8,w=4;const bx=p[0]-l*Math.cos(a),by=p[1]-l*Math.sin(a);
 return `<polygon points="${p1(p[0])},${p1(p[1])} ${p1(bx-w*Math.sin(a))},${p1(by+w*Math.cos(a))} ${p1(bx+w*Math.sin(a))},${p1(by-w*Math.cos(a))}" style="fill:#222"/>`;}
const PNAME={3:'정삼각형',4:'정사각형',5:'정오각형',6:'정육각형',8:'정팔각형'};
const C0=[150,152],R0=112;
const circleDots=(n)=>{let o='';for(let k=0;k<n;k++)o+=dot(onC(C0,R0,360*k/n));return o;};
const lbl=(t,s,extra)=>{const p=onC(C0,R0+(extra||16),t);return tx(p[0],p[1],s);};

// ---------- 개념탐구: N등분 점 4개로 만든 사각형의 두 대각선이 이루는 작은 각 ----------
function itemExplore(P){const {n,q}=P,[a,b,c,d]=q,h=360/n/2;
 const V=q.map(k=>onC(C0,R0,360*k/n)),X=inter(V[0],V[2],V[1],V[3]);
 const s1=(b-a)+(d-c),s2=(c-b)+(n-d+a),small=Math.min(s1,s2)*h,big=Math.max(s1,s2)*h;
 const fig=svg(300,304,ci(C0[0],C0[1],R0)+circleDots(n)+dot(C0,2.4)
  +pl(V)+ln(V[0],V[2],DASH)+ln(V[1],V[3],DASH)+ang(X,V[2],V[3],16),'원 위의 점과 내접 사각형');
 const arcs=[b-a,c-b,d-c,n-d+a];
 return {prompt:`<p>그림과 같이 원의 둘레를 ${n}등분하는 점 ${n}개가 있습니다. 이 가운데 4개의 점을 이어 원에 꼭 맞게 들어가는 사각형을 만들었습니다. 이 사각형의 두 대각선이 만나서 생기는 각 중 작은 각의 크기를 구하세요.</p>`+fig,
  answer:`${N(small)}°`,
  solution:`<ol><li>둘레를 ${n}등분했으므로 이웃한 두 점과 원의 중심이 이루는 각은 360÷${n}=${360/n}°입니다. 원 위의 한 점에서 한 칸의 호를 바라보는 각은 그 절반인 ${N(h)}°입니다. (중심과 이어 생기는 이등변삼각형으로 확인할 수 있습니다.)</li>`
  +`<li>사각형의 네 변이 자르는 호는 맨 위 꼭짓점부터 차례로 ${arcs.join('칸, ')}칸입니다.</li>`
  +`<li>두 대각선이 만나는 점과 사각형의 한 변으로 삼각형을 만들면, 만나는 점에서의 바깥각은 나머지 두 각의 합입니다. 그 두 각은 원 위에서 서로 마주 보는 두 변의 호를 바라보는 각이므로, 두 대각선이 이루는 각은 마주 보는 두 호의 칸 수의 합에 ${N(h)}°를 곱한 것과 같습니다.</li>`
  +`<li>(${arcs[0]}+${arcs[2]})×${N(h)}=${N(s1*h)}°, (${arcs[1]}+${arcs[3]})×${N(h)}=${N(s2*h)}°이고, 두 각의 합은 180°입니다.</li>`
  +`<li>따라서 작은 각의 크기는 ${N(small)}°입니다.</li></ol>`};}

// ---------- 예제 1: 원 안의 두 정다각형, 반지름과 변이 만나 생기는 각 ㉮ ----------
// n: 변이 ㉮를 이루는 정다각형, m: 반지름이 이어진 정다각형(맨 위 꼭짓점 공유), k: m각형의 k번째 꼭짓점, j: n각형의 j번째와 j+1번째 꼭짓점 사이 변
function itemEx1(P){const {n,m,k,j}=P,cn=360/n,cm=360/m,tH=k*cm,tV=(j+1)*cn,diff=tV-tH,base=(180-cn)/2,ans=180-diff-base;
 const A=[...Array(n)].map((_,i)=>onC(C0,R0,cn*i)),B=[...Array(m)].map((_,i)=>onC(C0,R0,cm*i));
 const H=onC(C0,R0,tH),V1=onC(C0,R0,j*cn),V2=onC(C0,R0,tV),X=inter(C0,H,V1,V2);
 const fig=svg(300,304,ci(C0[0],C0[1],R0)+pl(A)+pl(B)+ln(C0,H)+dot(C0)+tx(C0[0]+4,C0[1]+14,'ㅇ','start')+ang(X,C0,V2,15,'㉮',10),'원 안의 두 정다각형');
 return {prompt:`<p>다음 그림은 원 안에 ${PNAME[n]}과 ${PNAME[m]}을 그린 것입니다. 점 ㅇ이 원의 중심일 때, 각 ㉮의 크기를 구하세요.</p>`+fig,
  answer:`${N(ans)}°`,
  solution:`<ol><li>풀이 기준: 그림처럼 ${PNAME[n]}과 ${PNAME[m]}은 원 안에 꼭 맞게 그려져 있고, 두 도형은 맨 위의 꼭짓점을 함께 씁니다.</li><li>원의 중심 ㅇ에서 보면 ${PNAME[m]}의 이웃한 꼭짓점 사이의 각은 360÷${m}=${cm}°, ${PNAME[n]}의 이웃한 꼭짓점 사이의 각은 360÷${n}=${cn}°입니다.</li>`
  +`<li>맨 위 꼭짓점에서 왼쪽으로 돌며 재면, 점 ㅇ과 이은 ${PNAME[m]}의 꼭짓점까지는 ${cm}×${k}=${tH}°, ㉮를 이루는 ${PNAME[n]}의 변의 아래쪽 끝 꼭짓점까지는 ${cn}×${j+1}=${tV}°입니다. 그래서 점 ㅇ에서 두 꼭짓점을 바라보는 각은 ${tV}−${tH}=${diff}°입니다.</li>`
  +`<li>점 ㅇ과 ${PNAME[n]}의 이웃한 두 꼭짓점을 이은 삼각형은 두 변이 반지름인 이등변삼각형이므로, 밑각은 (180−${cn})÷2=${N(base)}°입니다.</li>`
  +`<li>점 ㅇ, 두 선이 만나는 점, 아래쪽 끝 꼭짓점으로 이루어진 삼각형에서 ㉮=180−${diff}−${N(base)}=${N(ans)}°입니다.</li></ol>`};}

// ---------- 예제 2: 원의 일부, 중심각으로 각 ㄱㄴㄷ ----------
function itemEx2(P){const {c}=P,ans=(360-c)/2;
 const O=[44,196],R=158,mid=22,pt=a=>[O[0]+R*Math.cos(a*D2R),O[1]-R*Math.sin(a*D2R)];
 const G=pt(mid+c/2),L=pt(mid+c/2-c*0.32),D=pt(mid-c/2),s=pt(mid+c/2+14),e=pt(mid-c/2-16);
 const arc=`<path d="M${p1(s[0])} ${p1(s[1])} A${R} ${R} 0 0 1 ${p1(e[0])} ${p1(e[1])}" style="fill:none;${ST}"/>`;
 const out=(p,s_)=>{const dx=p[0]-O[0],dy=p[1]-O[1],l=Math.hypot(dx,dy);return tx(p[0]+dx/l*15,p[1]+dy/l*15,s_);};
 const fig=svg(240,330,arc+ln(O,G)+ln(O,D)+ln(G,L)+ln(L,D)+dot(O)+tx(O[0]-6,O[1]+14,'ㅇ','end')
  +ang(O,G,D,22,c+'°',18)+ang(L,G,D,13)+out(G,'ㄱ')+out(L,'ㄴ')+out(D,'ㄷ'),'원의 일부와 사각형 ㅇㄱㄴㄷ');
 return {prompt:`<p>그림은 점 ㅇ을 중심으로 하는 원의 일부를 그린 것입니다. 각 ㄱㅇㄷ의 크기가 ${c}°일 때, 각 ㄱㄴㄷ의 크기를 구하세요.</p>`+fig,
  answer:`${N(ans)}°`,
  solution:`<ol><li>점 ㅇ과 점 ㄴ을 이으면 선분 ㅇㄱ, ㅇㄴ, ㅇㄷ은 모두 반지름이므로 삼각형 ㅇㄱㄴ과 삼각형 ㅇㄴㄷ은 이등변삼각형입니다.</li>`
  +`<li>각 ㅇㄱㄴ=각 ㅇㄴㄱ=●, 각 ㅇㄴㄷ=각 ㅇㄷㄴ=▲라고 하면 각 ㄱㄴㄷ=●+▲입니다.</li>`
  +`<li>사각형 ㅇㄱㄴㄷ의 네 각의 합은 360°이므로 ${c}+●+(●+▲)+▲=360, 즉 (●+▲)×2=360−${c}=${360-c}입니다.</li>`
  +`<li>따라서 각 ㄱㄴㄷ=●+▲=${360-c}÷2=${N(ans)}°입니다.</li></ol>`};}

// ---------- 예제 3: 겹쳐 놓은 두 원, ㉮=㉯일 때 두 중심 사이의 거리 ----------
function itemEx3(P){const {dia}=P,r=dia/2,q=r*r*3.1/4,rect=2*q,d=rect/r;
 const R=72,dp=d/r*R,cx1=30+R,cx2=cx1+dp,cy=24+R,top=cy-R,hx=dp/2,iy=cy-Math.sqrt(R*R-hx*hx),mid=cx1+hx;
 const shade=`<path d="M${p1(cx1)} ${p1(top)} A${R} ${R} 0 0 1 ${p1(mid)} ${p1(iy)} A${R} ${R} 0 0 1 ${p1(cx2)} ${p1(top)} Z" style="fill:${SHADE};stroke:none"/>`;
 const fig=svg(Math.round(cx2+R+30),Math.round(cy+R+20),shade+ci(cx1,cy,R)+ci(cx2,cy,R)+ln([cx1,top],[cx2,top])+ln([cx1,top],[cx1,cy])+ln([cx2,top],[cx2,cy])+ln([cx1,cy],[cx2,cy])
  +dot([cx1,cy])+dot([cx2,cy])+tx(cx1-8,cy,'ㄱ','end')+tx(cx2+8,cy,'ㄴ','start')+tx(mid,cy-(cy-iy)*0.45,'㉮')+tx(mid,(top+iy)/2+2,'㉯',undefined,12),'겹쳐 놓은 두 원');
 return {prompt:`<p>지름이 ${dia} cm인 원 두 개를 그림과 같이 겹쳐 놓았습니다. ㉮와 ㉯의 넓이가 서로 같을 때, 선분 ㄱㄴ의 길이를 구하세요. (단, 두 점 ㄱ, ㄴ은 각각 두 원의 중심이고, 원주율은 3.1로 계산합니다.)</p>`+fig,
  answer:`${N(d)} cm`,
  solution:`<ol><li>원의 반지름은 ${dia}÷2=${N(r)} (cm)이고, 그림의 직사각형은 가로가 선분 ㄱㄴ, 세로가 ${N(r)} cm입니다.</li>`
  +`<li>직사각형은 두 원에서 각각 ${ff(1,4)}만큼씩을 합한 것에서 두 번 겹친 ㉮를 한 번 빼고, 빈 곳 ㉯를 더한 것과 같습니다. ㉮와 ㉯의 넓이가 같으므로 직사각형의 넓이는 원의 ${ff(1,4)} 두 개의 넓이와 같습니다.</li>`
  +`<li>원의 ${ff(1,4)} 두 개의 넓이는 ${N(r)}×${N(r)}×3.1×${ff(1,4)}×2=${N(rect)} (cm²)입니다.</li>`
  +`<li>선분 ㄱㄴ의 길이는 ${N(rect)}÷${N(r)}=${N(d)} (cm)입니다.</li></ol>`};}

// ---------- 예제 4: 겹친 넓이로 삼각형과 원의 넓이 비 ----------
const gcd=(a,b)=>b?gcd(b,a%b):a;
function figTriCircle(){const c=[214,104],R=66;
 return svg(300,206,pl([[20,22],[20,186],[204,104]])+ci(c[0],c[1],R)+dot([c[0]+6,c[1]]),'겹쳐진 삼각형과 원');}
function itemEx4(P){const {a,b,c}=P;// 삼각형의 1/a, 원의 b/c
 const g=gcd(a*b,c),x=a*b/g,y=c/g;
 return {prompt:`<p>그림과 같이 삼각형과 원이 겹쳐져 있습니다. 겹쳐진 부분의 넓이는 삼각형 넓이의 ${ff(1,a)}이고, 원 넓이의 ${ff(b,c)}일 때, (삼각형의 넓이) : (원의 넓이)를 가장 간단한 자연수의 비로 나타내세요. (원주율: 3.14)</p>`+figTriCircle(),
  answer:`${x} : ${y}`,
  solution:`<ol><li>겹쳐진 부분의 넓이를 □라고 하면 삼각형의 넓이는 □×${a}입니다.</li>`
  +`<li>□는 원 넓이의 ${ff(b,c)}이므로 원의 넓이는 □÷${b}×${c}=□×${b===1?c:ff(c,b)}입니다.</li>`
  +`<li>(삼각형의 넓이) : (원의 넓이)=${a} : ${b===1?c:ff(c,b)}이고, 각 항에 ${b}를 곱하면 ${a*b} : ${c}입니다.</li>`
  +(g>1?`<li>각 항을 ${g}로 나누면 ${x} : ${y}입니다.</li>`:'')
  +`<li>따라서 가장 간단한 자연수의 비는 ${x} : ${y}입니다. (원주율은 쓰이지 않습니다.)</li></ol>`};}

// ---------- Mission 1: 12등분한 원 위의 사각형 ㄱㄴㄷㄹ의 각 ㄱ, 각 ㄴ ----------
function itemM1(P){const {q}=P,n=12,names=['ㄱ','ㄴ','ㄷ','ㄹ'];
 const V=q.map(k=>onC(C0,R0,30*k));
 const arcs=[q[1]-q[0],q[2]-q[1],q[3]-q[2],n-q[3]+q[0]];// ㄱㄴ, ㄴㄷ, ㄷㄹ, ㄹㄱ
 const cen=arcs.map(x=>30*x),base=cen.map(x=>(180-x)/2);
 const aG=base[3]+base[0],aN=base[0]+base[1];
 const fig=svg(300,304,ci(C0[0],C0[1],R0)+circleDots(n)+pl(V)+ang(V[0],V[3],V[1],18)+ang(V[1],V[0],V[2],18)+q.map((k,i)=>lbl(30*k,names[i],18)).join(''),'12등분한 원 위의 사각형');
 const pair=['ㄱㄴ','ㄴㄷ','ㄷㄹ','ㄹㄱ'];
 return {prompt:`<p>그림에서 원 위에 있는 12개의 점은 원의 둘레를 12등분합니다. 각 ㄱ과 각 ㄴ의 크기를 각각 구하세요.</p>`+fig,
  answer:`각 ㄱ ${N(aG)}°, 각 ㄴ ${N(aN)}°`,
  solution:`<ol><li>원의 중심을 ㅇ이라 하고 ㅇ과 네 꼭짓점을 이으면, 두 변이 반지름인 이등변삼각형 4개가 생깁니다. 12등분이므로 한 칸에 대한 중심각은 360÷12=30°입니다.</li>`
  +`<li>`+pair.map((p,i)=>`변 ${p}은 ${arcs[i]}칸이므로 중심각 ${cen[i]}°, 밑각 (180−${cen[i]})÷2=${N(base[i])}°`).join('; ')+`입니다.</li>`
  +`<li>각 ㄱ은 삼각형 ㅇㄹㄱ과 ㅇㄱㄴ의 밑각을 더한 것이므로 ${N(base[3])}+${N(base[0])}=${N(aG)}°입니다.</li>`
  +`<li>각 ㄴ은 삼각형 ㅇㄱㄴ과 ㅇㄴㄷ의 밑각을 더한 것이므로 ${N(base[0])}+${N(base[1])}=${N(aN)}°입니다.</li></ol>`};}

// ---------- Mission 2: N등분한 원에서 두 각 ㉮, ㉯ ----------
// T: 위 점, L: 왼쪽 점, R: 오른쪽 점, A: ㉮의 꼭짓점 (모두 맨 위에서 시계 반대 방향 칸 번호)
function itemM2(P){const {n,T,L,R,A}=P,h=180/n,c1=L-T,c2=R-A,a=c1*h,b=(c1+c2)*h;
 const pT=onC(C0,R0,360*T/n),pL=onC(C0,R0,360*L/n),pR=onC(C0,R0,360*R/n),pA=onC(C0,R0,360*A/n),X=inter(pT,pA,pL,pR);
 const fig=svg(300,304,ci(C0[0],C0[1],R0)+circleDots(n)+ln(pT,pA)+ln(pL,pR)+ln(pL,pA)+ang(pA,pT,pL,24,'㉮',12)+ang(X,pT,pL,18,'㉯',12),'원 위의 점을 이은 선분');
 return {prompt:`<p>그림에서 원 위에 있는 ${n}개의 점은 원의 둘레를 ${n}등분하는 점들입니다. 각 ㉮와 각 ㉯의 크기를 각각 구하세요.</p>`+fig,
  answer:`㉮ ${N(a)}°, ㉯ ${N(b)}°`,
  solution:`<ol><li>둘레를 ${n}등분했으므로 한 칸에 대한 중심각은 360÷${n}=${360/n}°이고, 원 위의 한 점에서 한 칸의 호를 바라보는 각은 그 절반인 ${N(h)}°입니다. (중심과 이어 생기는 이등변삼각형으로 확인할 수 있습니다.)</li>`
  +`<li>㉮는 원 위의 점에서 맨 위 점과 왼쪽 점 사이의 호 ${c1}칸을 바라보는 각이므로 ㉮=${N(h)}×${c1}=${N(a)}°입니다.</li>`
  +`<li>왼쪽 점에서 ㉮의 꼭짓점과 오른쪽 점 사이의 호 ${c2}칸을 바라보는 각은 ${N(h)}×${c2}=${N(c2*h)}°입니다.</li>`
  +`<li>㉯는 왼쪽 점, ㉮의 꼭짓점, 두 선분이 만나는 점으로 이루어진 삼각형의 바깥각이므로 나머지 두 각의 합과 같습니다. ㉯=${N(a)}+${N(c2*h)}=${N(b)}°입니다.</li></ol>`};}

// ---------- Mission 3: 원 안의 두 정다각형, 두 변이 만나 생기는 각 ㉠ ----------
// m: 꼭짓점 ㄱ에서 시작하는 변(ㄱ과 다음 꼭짓점)을 가진 정다각형, n: 그 변과 만나는 변을 가진 정다각형(1번째와 2번째 꼭짓점)
function itemM3(P){const {m,n,la,lb}=P,cm=360/m,cn=360/n,inA=180*(n-2)/n,bm=(180-cm)/2,bn=(180-cn)/2,d=bn-bm,inner=180-inA-d,ans=180-inner;
 const A=[...Array(m)].map((_,i)=>onC(C0,R0,cm*i)),B=[...Array(n)].map((_,i)=>onC(C0,R0,cn*i)),X=inter(A[0],A[1],B[1],B[2]);
 let labs=lbl(0,'ㄱ',14);for(let i=1;i<m;i++)labs+=lbl(cm*i,la[i-1],16);for(let i=1;i<n;i++)labs+=lbl(cn*i,lb[i-1],16);
 const fig=svg(300,310,ci(C0[0],C0[1],R0)+pl(A)+pl(B)+ang(X,A[0],B[2],16,'㉠',11)+labs,'원 안의 두 정다각형');
 const nmA='ㄱ'+la.join(''),nmB='ㄱ'+lb.join('');
 return {prompt:`<p>다음 그림은 원 안에 ${PNAME[n]}과 ${PNAME[m]}을 그린 것입니다. 각 ㉠의 크기를 구하세요.</p>`+fig,
  answer:`${N(ans)}°`,
  solution:`<ol><li>${PNAME[n]}의 한 각의 크기는 180×(${n}−2)÷${n}=${N(inA)}°이므로 각 ㄱ${lb[0]}${lb[1]}=${N(inA)}°입니다.</li>`
  +`<li>원의 중심과 꼭짓점들을 이으면 ${PNAME[m]}의 중심각은 360÷${m}=${cm}°, ${PNAME[n]}의 중심각은 360÷${n}=${cn}°입니다. 이등변삼각형의 밑각은 각각 (180−${cm})÷2=${N(bm)}°, (180−${cn})÷2=${N(bn)}°입니다.</li>`
  +`<li>꼭짓점 ㄱ에서 원의 중심 쪽 선과 변 ㄱ${lb[0]}, 변 ㄱ${la[0]}이 이루는 각이 각각 ${N(bn)}°, ${N(bm)}°이므로 각 ${lb[0]}ㄱ${la[0]}=${N(bn)}−${N(bm)}=${N(d)}°입니다.</li>`
  +`<li>변 ㄱ${la[0]}과 변 ${lb[0]}${lb[1]}이 만나는 점을 생각하면, 꼭짓점 ㄱ, ${lb[0]}과 이 점으로 이루어진 삼각형에서 만나는 점의 각은 180−${N(inA)}−${N(d)}=${N(inner)}°입니다.</li>`
  +`<li>㉠은 이 각과 한 직선 위에서 이웃하므로 ㉠=180−${N(inner)}=${N(ans)}°입니다.</li></ol>`};}

// ---------- Mission 4: 직사각형과 반원, (가)=(나)일 때 변 ㄴㄷ ----------
function itemM4(P){const {r}=P,semi=r*r*3.14/2,h=semi/(2*r);
 const Rp=104,s=Rp/r,o=[40+Rp,40+Rp],hp=h*s,G=[o[0]-Rp,o[1]],Nn=[o[0]+Rp,o[1]],Dd=[o[0]+Rp,o[1]-hp],Rr=[o[0]-Rp,o[1]-hp];
 const xi=Math.sqrt(Rp*Rp-hp*hp);
 const shGa=`<path d="M${p1(o[0]-xi)} ${p1(o[1]-hp)} A${Rp} ${Rp} 0 0 1 ${p1(o[0]+xi)} ${p1(o[1]-hp)} Z" style="fill:${SHADE};stroke:none"/>`;
 const shNa=`<path d="M${p1(G[0])} ${p1(G[1])} L${p1(Rr[0])} ${p1(Rr[1])} L${p1(o[0]-xi)} ${p1(o[1]-hp)} A${Rp} ${Rp} 0 0 0 ${p1(G[0])} ${p1(G[1])} Z" style="fill:${SHADE};stroke:none"/>`
  +`<path d="M${p1(Nn[0])} ${p1(Nn[1])} L${p1(Dd[0])} ${p1(Dd[1])} L${p1(o[0]+xi)} ${p1(o[1]-hp)} A${Rp} ${Rp} 0 0 1 ${p1(Nn[0])} ${p1(Nn[1])} Z" style="fill:${SHADE};stroke:none"/>`;
 const semiP=`<path d="M${p1(G[0])} ${p1(G[1])} A${Rp} ${Rp} 0 0 1 ${p1(Nn[0])} ${p1(Nn[1])}" style="fill:none;${ST}"/>`;
 const ly=o[1]-hp*0.55,lc=[Rr[0]+12,o[1]-hp*0.78],rc=[Dd[0]-12,o[1]-hp*0.78];
 const arrows=`<path d="M${p1(o[0]-22)} ${p1(ly)} Q${p1(o[0]-60)} ${p1(ly-6)} ${p1(lc[0]+6)} ${p1(lc[1])}" style="fill:none;${THIN}"/>`+arrowHead(lc,[-1,-0.25])
  +`<path d="M${p1(o[0]+22)} ${p1(ly)} Q${p1(o[0]+60)} ${p1(ly-6)} ${p1(rc[0]-6)} ${p1(rc[1])}" style="fill:none;${THIN}"/>`+arrowHead(rc,[1,-0.25]);
 const fig=svg(Math.round(2*Rp+80),Math.round(o[1]+48),shGa+shNa+pl([G,Nn,Dd,Rr])+semiP+dot(o)
  +tx(o[0],(o[1]-Rp+o[1]-hp)/2+1,'(가)',undefined,13)+tx(o[0],ly,'(나)',undefined,13)+arrows
  +tx(G[0]-8,G[1]+2,'ㄱ','end')+tx(Nn[0]+8,Nn[1]+2,'ㄴ','start')+tx(Dd[0]+8,Dd[1],'ㄷ','start')+tx(Rr[0]-8,Rr[1],'ㄹ','end')+tx(o[0],o[1]+30,'ㅇ')
  +dim(G,o,r+' cm',-1,7)+dim(o,Nn,r+' cm',-1,7),'직사각형과 반원');
 return {prompt:`<p>그림과 같이 직사각형과 반원이 있습니다. 색칠한 (가)의 넓이와 (나)의 넓이가 같을 때, 변 ㄴㄷ의 길이를 구하세요. (원주율: 3.14)</p>`+fig,
  answer:`${N(h)} cm`,
  solution:`<ol><li>(가)와 (나)에 반원과 직사각형이 겹친 부분을 각각 더하면, (가)쪽은 반원이 되고 (나)쪽은 직사각형이 됩니다. (가)와 (나)의 넓이가 같으므로 반원과 직사각형의 넓이가 같습니다.</li>`
  +`<li>반원의 넓이는 ${r}×${r}×3.14÷2=${N(semi)} (cm²)입니다.</li>`
  +`<li>직사각형의 가로는 ${r}+${r}=${2*r} (cm)이므로 변 ㄴㄷ의 길이는 ${N(semi)}÷${2*r}=${N(h)} (cm)입니다.</li></ol>`};}

// ---------- Mission 5: 사분원에서 ㉮=㉯일 때 각 ㉠ ----------
function itemM5(P){const {r}=P,tri=r*r/2,phi=360*tri/(r*r*3),ans=90-phi;
 const R=212,O=[92,262],A=[O[0],O[1]-R],B=[O[0]+R,O[1]],Q=[O[0]+R*Math.sin(ans*D2R),O[1]-R*Math.cos(ans*D2R)],X=inter(O,Q,A,B);
 const sh1=pl([O,A,X],SHADE,'stroke:none');
 const sh2=`<path d="M${p1(X[0])} ${p1(X[1])} L${p1(Q[0])} ${p1(Q[1])} A${R} ${R} 0 0 1 ${p1(B[0])} ${p1(B[1])} Z" style="fill:${SHADE};stroke:none"/>`;
 const sector=`<path d="M${p1(A[0])} ${p1(A[1])} A${R} ${R} 0 0 1 ${p1(B[0])} ${p1(B[1])}" style="fill:none;${ST}"/>`;
 const cA=[(O[0]+A[0]+X[0])/3,(O[1]+A[1]+X[1])/3],cB=[(X[0]+Q[0]+B[0])/3*0.5+(Q[0]+B[0])/2*0.5,(X[1]+Q[1]+B[1])/3*0.5+(Q[1]+B[1])/2*0.5];
 const fig=svg(Math.round(B[0]+30),Math.round(O[1]+44),sh1+sh2+sector+ln(O,A)+ln(O,B)+ln(A,B)+ln(O,Q)+rmark(O,[0,-1],[1,0])
  +ang(O,A,Q,30,'㉠',11)+tx(cA[0]+2,cA[1]-14,'㉮')+tx(cB[0],cB[1],'㉯')+dim(A,O,r+' cm',-1,12)+dim(O,B,r+' cm',-1,10),'사분원과 두 색칠한 부분');
 return {prompt:`<p>다음 그림에서 ㉮ 부분과 ㉯ 부분의 넓이가 같을 때, 각 ㉠의 크기를 구하세요. (원주율: 3)</p>`+fig,
  answer:`${N(ans)}°`,
  solution:`<ol><li>풀이 기준: 그림은 반지름이 ${r} cm인 원의 ${ff(1,4)}이고, ㉮와 ㉯는 색칠한 두 부분입니다.</li><li>㉮와 ㉯에 아래쪽의 흰 삼각형을 각각 더하면, ㉮쪽은 두 반지름과 현으로 이루어진 직각삼각형이 되고, ㉯쪽은 ㉠을 뺀 나머지 각을 중심각으로 하는 부채꼴이 됩니다.</li>`
  +`<li>㉮와 ㉯의 넓이가 같으므로 직각삼각형과 부채꼴의 넓이가 같습니다. 직각삼각형의 넓이는 ${r}×${r}÷2=${N(tri)} (cm²)입니다.</li>`
  +`<li>반지름 ${r} cm인 원의 넓이는 ${r}×${r}×3=${N(r*r*3)} (cm²)이므로, 부채꼴은 원의 ${N(tri)}÷${N(r*r*3)}=${ff(1,6)}이고 중심각은 360×${ff(1,6)}=${N(phi)}°입니다.</li>`
  +`<li>따라서 ㉠=90−${N(phi)}=${N(ans)}°입니다.</li></ol>`};}

// ---------- Mission 6: 겹친 넓이로 원 ㉡의 넓이 ----------
function itemM6(P){const {a,b,c,d,S}=P;// 겹친 부분 = ㉠의 a/b = ㉡의 c/d, ㉠ = S
 const ov=S*a/b,T=ov/c*d;
 const R1=88,R2=R1*Math.sqrt(T/S),c1=[24+R1,26+R1],c2=[c1[0]+R1*0.62+R2*0.55,c1[1]+R1*0.12];
 const k1=onC(c1,R1,0),k2=[c2[0]+R2*Math.cos(50*D2R),c2[1]-R2*Math.sin(50*D2R)];
 const fig=svg(Math.round(c2[0]+R2+30),Math.round(Math.max(c1[1]+R1,c2[1]+R2)+16),ci(c1[0],c1[1],R1)+ci(c2[0],c2[1],R2)
  +`<circle cx="${p1(k1[0])}" cy="${p1(k1[1])}" r="9" style="fill:#fff;stroke:none"/>`+tx(k1[0],k1[1]+1,'㉠')
  +`<circle cx="${p1(k2[0])}" cy="${p1(k2[1])}" r="9" style="fill:#fff;stroke:none"/>`+tx(k2[0],k2[1]+1,'㉡'),'겹쳐진 두 원');
 return {prompt:`<p>그림과 같이 원 ㉠과 원 ㉡이 겹쳐져 있습니다. 겹친 부분의 넓이는 원 ㉠ 넓이의 ${ff(a,b)}이고, 원 ㉡ 넓이의 ${ff(c,d)}입니다. 원 ㉠의 넓이가 ${S} cm²라면 원 ㉡의 넓이는 몇 cm²인가요? (원주율: 3.14)</p>`+fig,
  answer:`${N(T)} cm²`,
  solution:`<ol><li>겹친 부분의 넓이는 원 ㉠ 넓이의 ${ff(a,b)}이므로 ${S}×${ff(a,b)}=${N(ov)} (cm²)입니다.</li>`
  +`<li>${N(ov)} cm²가 원 ㉡ 넓이의 ${ff(c,d)}이므로, 원 ㉡ 넓이의 ${ff(1,d)}은 ${N(ov)}÷${c}=${N(ov/c)} (cm²)입니다.</li>`
  +`<li>원 ㉡의 넓이는 ${N(ov/c)}×${d}=${N(T)} (cm²)입니다. (원주율은 쓰이지 않습니다.)</li></ol>`};}

const POOLS={
 '6-2-u5-e6-exploration':{key:'source62U5E6Exploration1',f:itemExplore,ps:[{n:12,q:[1,2,3,6]},{n:12,q:[1,2,4,8]},{n:10,q:[1,2,3,6]}]},
 '6-2-u5-e6-example-1':{key:'source62U5E6Example1',f:itemEx1,ps:[{n:5,m:6,k:2,j:1},{n:4,m:5,k:2,j:1},{n:6,m:5,k:2,j:2}]},
 '6-2-u5-e6-example-2':{key:'source62U5E6Example2',f:itemEx2,ps:[{c:86},{c:74},{c:98}]},
 '6-2-u5-e6-example-3':{key:'source62U5E6Example3',f:itemEx3,ps:[{dia:10},{dia:12},{dia:20}]},
 '6-2-u5-e6-example-4':{key:'source62U5E6Example4',f:itemEx4,ps:[{a:6,b:3,c:11},{a:4,b:2,c:9},{a:5,b:3,c:7}]},
 '6-2-u5-e6-mission-1':{key:'source62U5E6Mission1',resultContract:'multi-value',f:itemM1,ps:[{q:[2,5,7,9]},{q:[1,5,7,10]},{q:[2,4,7,10]}]},
 '6-2-u5-e6-mission-2':{key:'source62U5E6Mission2',resultContract:'multi-value',f:itemM2,ps:[{n:6,T:0,L:1,R:5,A:4},{n:10,T:0,L:2,R:8,A:7},{n:12,T:0,L:3,R:9,A:8}]},
 '6-2-u5-e6-mission-3':{key:'source62U5E6Mission3',f:itemM3,ps:[{m:4,n:5,la:['ㄴ','ㄷ','ㄹ'],lb:['ㅁ','ㅂ','ㅅ','ㅇ']},{m:5,n:6,la:['ㄴ','ㄷ','ㄹ','ㅁ'],lb:['ㅂ','ㅅ','ㅇ','ㅈ','ㅊ']},{m:3,n:4,la:['ㄴ','ㄷ'],lb:['ㄹ','ㅁ','ㅂ']}]},
 '6-2-u5-e6-mission-4':{key:'source62U5E6Mission4',f:itemM4,ps:[{r:2},{r:4},{r:6}]},
 '6-2-u5-e6-mission-5':{key:'source62U5E6Mission5',f:itemM5,ps:[{r:20},{r:10},{r:30}]},
 '6-2-u5-e6-mission-6':{key:'source62U5E6Mission6',f:itemM6,ps:[{a:3,b:8,c:2,d:3,S:64},{a:5,b:12,c:2,d:3,S:72},{a:2,b:9,c:3,d:5,S:81}]},
};
const ITEMS={};
Object.keys(POOLS).forEach(id=>{const P=POOLS[id];ITEMS[id]={key:P.key,resultContract:P.resultContract||'single-value',answerVisualRequired:false,
 ...(P.answerAssumption?{answerAssumption:P.answerAssumption}:{}),pool:P.ps.map(p=>P.f(p))};});

function build(id,variant){const it=ITEMS[id],i=((variant|0)%it.pool.length+it.pool.length)%it.pool.length,p=it.pool[i];
 return {prompt:wrap(id,i,p.prompt),answer:p.answer,solution:wrap(id,i,p.solution),...(p.answerVisual?{answerVisual:p.answerVisual,answerKeyVisual:true}:{}),
  automaticGrading:false,resultContract:it.resultContract||'single-value',sourceItemId:id,generator:it.key,generationMode:'fixed-verified-pool',
  verifiedPoolIndex:i,variant:i,verifiedVariantCount:it.pool.length,verifiedVariantTarget:3,sourceStructurePreserved:true,sourceExact:false,
  publisherAnswerVerified:false,officialAnswerVerified:false,answerVisualRequired:!!it.answerVisualRequired,...(it.answerAssumption?{answerAssumption:it.answerAssumption}:{})};}
function install(target){const api=target&&target.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;
 const flag='__orig_'+GROUP.replace(/-/g,'_');if(api[flag])return true;
 const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),keys=new Set(Object.values(ITEMS).map(x=>x.key));
 const owns=t=>t&&(ITEMS[t.sourceItemId]||keys.has(t.generatorKey));
 const ok=t=>{const it=t&&ITEMS[t.sourceItemId];return !!it&&t.id===t.sourceItemId&&t.generatorKey===it.key&&t.reviewLocked===false&&t.sourceVerified===true;};
 api.generatorKey=function(t){return owns(t)?(ok(t)?ITEMS[t.sourceItemId].key:''):pk(t);};
 api.generate=function(t,rank,difficulty,seed,variant){return owns(t)?(ok(t)?build(t.sourceItemId,variant===undefined?0:variant):null):pg(t,rank,difficulty,seed,variant);};
 if(Array.isArray(api.names))keys.forEach(k=>{if(!api.names.includes(k))api.names.push(k);});
 Object.defineProperty(api,flag,{value:true});return true;}
const exported=Object.freeze({GROUP,ITEMS,build,install});
root['HSE_ORIG_'+GROUP.replace(/-/g,'_')]=exported;install(root);
})(typeof window!=='undefined'?window:globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 6-2 6단원 개념탐구 1 (원기둥) 원문 구조 유형. 각 문항은 같은 구조·다른 수의 검증된 3문항 풀입니다.
(function(root){'use strict';
const GROUP='6-2-u6-e1';
const ff=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`; // 분수
const mx=(w,n,d)=>`<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n,d)}</span>`; // 대분수
const wrap=(id,i,body)=>`<div class="source6-original" data-source-item-id="${id}" data-pool-index="${i}">${body}</div>`;

// ---------- 수 표기 ----------
const n=v=>String(Math.round(v*10000)/10000); // 소수 오차 없이 표기
const cut1=v=>{const t=Math.floor(v*10+1e-9)/10;return t.toFixed(1);}; // 몫을 소수 첫째 자리까지 버림

// ---------- 그림 도우미 ----------
const S='stroke:#222;stroke-width:1.4px';
const DIM='fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3';
const FOLD='stroke:#222;stroke-width:1px;stroke-dasharray:3 3';
const f=v=>{const s=(Math.round(v*10)/10).toFixed(1);return s.endsWith('.0')?s.slice(0,-2):s;};
const svg=(w,h,label,body,mw)=>`<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${mw||360}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const T=(x,y,t,a,sz)=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${a||'middle'}" font-size="${sz||13}" fill="#222" style="font-family:inherit">${t}</text>`;
const line=(x1,y1,x2,y2,st)=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" style="${st||S}"/>`;
const dot=(x,y,r)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${r||2.6}" style="fill:#222"/>`;
const circ=(x,y,r,st)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" style="${st}"/>`;
const ell=(x,y,a,b,st)=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" style="${st}"/>`;
// 타원의 앞쪽(아래) 반, 뒤쪽(위) 반
const ellFront=(cx,cy,a,b,st)=>`<path d="M${f(cx-a)} ${f(cy)}A${f(a)} ${f(b)} 0 0 0 ${f(cx+a)} ${f(cy)}" style="fill:none;${st}"/>`;
const ellBack=(cx,cy,a,b,st)=>`<path d="M${f(cx-a)} ${f(cy)}A${f(a)} ${f(b)} 0 0 1 ${f(cx+a)} ${f(cy)}" style="fill:none;${st}"/>`;
// 선분 (x1,y1)-(x2,y2)에 걸친 점선 치수 호. b>0이면 진행 방향의 왼쪽(화면 기준 (-dy,dx))으로 부풂.
function dim(x1,y1,x2,y2,b,label,gap){gap=gap===undefined?5:gap;const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,mx_=(x1+x2)/2,my=(y1+y2)/2;
 const cx=mx_+nx*2*b,cy=my+ny*2*b,sg=b<0?-1:1,ux=nx*sg,uy=ny*sg,px=mx_+nx*b+ux*gap,py=my+ny*b+uy*gap;
 const anchor=ux>0.5?'start':ux<-0.5?'end':'middle',ty=uy>0.5?py+11:uy<-0.5?py-2:py+4.5;
 return `<path d="M${f(x1)} ${f(y1)}Q${f(cx)} ${f(cy)} ${f(x2)} ${f(y2)}" style="${DIM}"/>`+(label?T(px,ty,label,anchor):'');}
const arrow=(x,y)=>`<path d="M${f(x)} ${f(y-5)}L${f(x+14)} ${f(y-5)}L${f(x+14)} ${f(y-10)}L${f(x+24)} ${f(y)}L${f(x+14)} ${f(y+10)}L${f(x+14)} ${f(y+5)}L${f(x)} ${f(y+5)}Z" style="fill:#fff;stroke:#222;stroke-width:1.2px"/>`;

// 개념탐구: 원 4개 + 세로 철사 8개로 만든 원기둥 틀
function cageSvg(r,H){const a=70,b=18,cx=95,top=30,hp=a*H/r,rings=[0,1,2,3].map(j=>top+hp*j/3);
 let back='',front='';
 rings.forEach(y=>{back+=ellBack(cx,y,a,b,'stroke:#666;stroke-width:1.3px');front+=ellFront(cx,y,a,b,'stroke:#222;stroke-width:1.6px');});
 for(let k=0;k<8;k++){const t=(15+45*k)*Math.PI/180,x=cx+a*Math.cos(t),dy=b*Math.sin(t);
  if(Math.sin(t)>0)front+=line(x,top+dy,x,top+hp+dy,'stroke:#222;stroke-width:1.6px');else back+=line(x,top+dy,x,top+hp+dy,'stroke:#666;stroke-width:1.3px');}
 const body=back+front+dim(cx+a,top,cx+a,top+hp,-22,H+' cm');
 return svg(270,f(top+hp+b+12),`원 모양 철사 4개와 세로 철사 8개로 만든 높이 ${H} cm인 원기둥 모양 틀`,body,300);}

// 정사각형 안에 꼭 맞게 그린 원기둥 전개도 (위 밑면, 옆면, 아래 밑면)
function squareNetSvg(s,r,side,slot){const P=210,k=P/s,x0=slot?20:20,y0=14,d=2*r*k,h=P-2*d;
 let b=`<rect x="${x0}" y="${y0}" width="${P}" height="${P}" style="fill:#fff;${S}"/>`;
 b+=`<rect x="${x0}" y="${f(y0+d)}" width="${P}" height="${f(h)}" style="fill:#e4e4e4;${S}"/>`;
 b+=circ(x0+0.27*P,y0+d/2,d/2,'fill:#e4e4e4;'+S)+circ(x0+0.73*P,y0+P-d/2,d/2,'fill:#e4e4e4;'+S);
 if(slot)b+=`<rect x="${f(x0+0.27*P-d*0.22)}" y="${f(y0+d/2-4)}" width="${f(d*0.44)}" height="8" rx="2" style="fill:#fff;stroke:#222;stroke-width:1.1px"/>`;
 if(side==='right'){b+=dim(x0+P,y0,x0+P,y0+P,-22,n(s)+' cm');return svg(330,P+2*y0,`한 변이 ${n(s)} cm인 정사각형 안에 꼭 맞게 그린 원기둥의 전개도`,b);}
 b+=dim(x0,y0+P,x0+P,y0+P,18,n(s)+' cm');return svg(250,P+y0+48,`한 변이 ${n(s)} cm인 정사각형 모양의 원기둥 전개도`,b,280);}

// 롤러 (가로로 누운 원기둥)와 손잡이
function rollerSvg(len,r){const Lp=200,Dp=Lp*2*r/len,R=Dp/2,e=R*0.32,xl=70,xr=xl+Lp,cy=40+R;
 let b=`<path d="M${f(xl)} ${f(cy-R)}L${f(xr)} ${f(cy-R)}A${f(e)} ${f(R)} 0 0 1 ${f(xr)} ${f(cy+R)}L${f(xl)} ${f(cy+R)}Z" style="fill:#c9c9c9;${S}"/>`;
 b+=ell(xl,cy,e,R,'fill:#efefef;'+S);
 const hy=cy+R+34;
 b+=`<path d="M${f(xl)} ${f(cy)}L${f(xl-34)} ${f(cy)}L${f(xl-34)} ${f(hy)}L${f(xl+40)} ${f(hy)}L${f(xl+40)} ${f(hy+14)}" style="fill:none;stroke:#222;stroke-width:3px;stroke-linejoin:round"/>`;
 b+=`<rect x="${f(xl+31)}" y="${f(hy+14)}" width="18" height="46" rx="5" style="fill:#555;stroke:#222;stroke-width:1.2px"/>`;
 b+=dot(xl,cy,2.2)+dim(xl,cy-R,xr,cy-R,-16,n(len)+' cm');
 return svg(300,f(hy+68),`길이가 ${n(len)} cm인 원기둥 모양 롤러`,b,320);}

// 원기둥을 4등분한 입체의 전개도. pi: 원주율, letters: 꼭짓점 이름 표시 여부
function quarterNet(ox,oy,k,r,H,pi,o){const R=r*k,W=(2*r+pi*r/2)*k,Hp=H*k,X=v=>ox+v,Y=v=>oy+v;
 let b=`<path d="M${f(X(0))} ${f(Y(0))}L${f(X(R))} ${f(Y(0))}L${f(X(R))} ${f(Y(-R))}A${f(R)} ${f(R)} 0 0 1 ${f(X(2*R))} ${f(Y(0))}L${f(X(W))} ${f(Y(0))}L${f(X(W))} ${f(Y(Hp))}L${f(X(2*R))} ${f(Y(Hp))}A${f(R)} ${f(R)} 0 0 1 ${f(X(R))} ${f(Y(Hp+R))}L${f(X(R))} ${f(Y(Hp))}L${f(X(0))} ${f(Y(Hp))}Z" style="fill:${o.fill||'#fff'};${S}"/>`;
 b+=line(X(R),Y(0),X(R),Y(Hp),FOLD)+line(X(2*R),Y(0),X(2*R),Y(Hp),FOLD)+line(X(R),Y(0),X(2*R),Y(0),FOLD)+line(X(R),Y(Hp),X(2*R),Y(Hp),FOLD);
 if(o.letters){const L=(x,y,t,a)=>T(x,y,t,a||'middle',13);
  b+=L(X(-6),Y(-5),'ㄱ')+L(X(R-17),Y(-4),'ㅊ')+L(X(R),Y(-R-6),'ㅈ')+L(X(2*R+8),Y(-5),'ㅇ')+L(X(W+8),Y(-5),'ㅅ');
  b+=L(X(-6),Y(Hp+15),'ㄴ')+L(X(R-9),Y(Hp+15),'ㄷ')+L(X(R-9),Y(Hp+R+4),'ㄹ')+L(X(2*R+9),Y(Hp+15),'ㅁ')+L(X(W+8),Y(Hp+15),'ㅂ');}
 // 치수: ㄱㄴ(높이), ㅈㅊ(반지름), ㅊㅇ(반지름), ㅅㅇ(굽은 옆면의 가로)
 if(o.hLabel)b+=dim(X(0),Y(0),X(0),Y(Hp),14,o.hLabel);
 if(o.zcLabel)b+=o.zcInside?dim(X(R),Y(0),X(R),Y(-R),-9,o.zcLabel,4):dim(X(R),Y(0),X(R),Y(-R),-12,o.zcLabel,4);
 if(o.coLabel)b+=dim(X(R),Y(0),X(2*R),Y(0),9,o.coLabel,3);
 if(o.soLabel)b+=dim(X(2*R),Y(0),X(W),Y(0),9,o.soLabel,3);
 return b;}
function ex3Svg(r,H){const pi=3.14,Wc=2*r+pi*r/2,Hc=H+2*r,k=Math.min(240/Wc,250/Hc),R=r*k;
 const ox=60,oy=R+30,b=quarterNet(ox,oy,k,r,H,pi,{letters:true,hLabel:n(H)+' cm',zcLabel:n(r)+' cm',zcInside:true,coLabel:n(r)+' cm',soLabel:n(pi*r/2)+' cm'});
 return svg(f(ox+Wc*k+30),f(oy+H*k+R+24),`변 ㄱㄴ이 ${n(H)} cm, 변 ㅈㅊ과 변 ㅇㅊ이 ${n(r)} cm, 변 ㅅㅇ이 ${n(pi*r/2)} cm인 입체도형의 전개도`,b);}
function m3Svg(r,H){const a=34,eb=11,hp=a*H/r,cx=90,top=38,bot=top+hp;
 let b=`<path d="M${f(cx-a)} ${f(top)}L${f(cx-a)} ${f(bot)}A${a} ${eb} 0 0 0 ${f(cx+a)} ${f(bot)}L${f(cx+a)} ${f(top)}Z" style="fill:#e2e2e2;${S}"/>`;
 b+=ellBack(cx,bot,a,eb,'stroke:#222;stroke-width:1px;stroke-dasharray:3 3');
 b+=ell(cx,top,a,eb,'fill:#f4f4f4;'+S)+line(cx-a,top,cx+a,top,'stroke:#222;stroke-width:1.2px')+line(cx,top-eb,cx,top+eb,'stroke:#222;stroke-width:1.2px');
 b+=line(cx,top+eb,cx,bot+eb,'stroke:#222;stroke-width:1.2px');
 b+=dim(cx-a,top,cx,top,-(eb+8),n(r)+' cm',3)+dim(cx-a,top,cx-a,bot,16,n(H)+' cm');
 b+=arrow(cx+a+14,top+hp/2);
 const pi=3,Wc=2*r+pi*r/2,Hc=H+2*r,k=Math.min(160/Wc,200/Hc),R=r*k,ox=230,oy=R+20;
 b+=quarterNet(ox,oy,k,r,H,pi,{fill:'#e2e2e2',zcLabel:n(r)+' cm',coLabel:n(r)+' cm'});
 const hh=Math.max(oy+H*k+R+14,bot+eb+12);
 return svg(f(ox+Wc*k+16),f(hh),`밑면의 반지름이 ${n(r)} cm, 높이가 ${n(H)} cm인 원기둥을 4등분한 그림과 그중 한 입체도형의 전개도`,b,380);}

// 실(길)이 옆면을 N바퀴 감은 원기둥. 점 ㄱ은 윗면 왼쪽, 점 ㄴ은 아랫면 왼쪽.
function helixCyl(cx,top,a,eb,hp,N,o){const bot=top+hp;
 let b=`<path d="M${f(cx-a)} ${f(top)}L${f(cx-a)} ${f(bot)}A${f(a)} ${f(eb)} 0 0 0 ${f(cx+a)} ${f(bot)}L${f(cx+a)} ${f(top)}Z" style="fill:#e6e6e6;${S}"/>`;
 b+=ellBack(cx,bot,a,eb,'stroke:#222;stroke-width:1px;stroke-dasharray:3 3')+ell(cx,top,a,eb,'fill:#f6f6f6;'+S);
 const steps=72*N,pts=[];for(let i=0;i<=steps;i++){const p=i/steps*2*Math.PI*N;pts.push([cx-a*Math.cos(p),top+hp*i/steps+eb*Math.sin(p),Math.sin(p)>=-1e-9]);}
 let run=[pts[0]],cur=pts[1][2];const flush=(fr)=>{if(run.length>1)b+=`<polyline points="${run.map(q=>f(q[0])+','+f(q[1])).join(' ')}" style="fill:none;stroke:#222;stroke-width:${fr?1.8:1.1}px;${fr?'':'stroke-dasharray:3 3;'}"/>`;};
 for(let i=1;i<pts.length;i++){if(pts[i][2]!==cur&&i<pts.length-1){run.push(pts[i]);flush(cur);run=[pts[i]];cur=pts[i][2];}else run.push(pts[i]);}
 flush(cur);
 b+=dot(cx-a,top)+dot(cx-a,bot)+T(cx-a-8,top+4,'ㄱ','end')+T(cx-a-8,bot+4,'ㄴ','end');
 if(o.hLabel)b+=dim(cx+a,top,cx+a,bot,-18,o.hLabel);
 if(o.rLabel)b+=line(cx,bot,cx+a,bot,'stroke:#222;stroke-width:1.1px')+dot(cx,bot,2.2)+dim(cx,bot,cx+a,bot,eb+7,o.rLabel,3);
 return b;}
function ex4Svg(R){const a=30,hp=a*2*3.14,top=24;return svg(200,f(top+hp+64),`밑면의 반지름이 ${n(R)} cm인 원기둥과 점 ㄴ에서 점 ㄱ까지 옆면을 한 바퀴 도는 벌레의 길`,helixCyl(90,top,a,10,hp,1,{rLabel:n(R)+' cm'}),220);}
function m4Svg(r,H){const a=40,hp=a*H/r,top=24;return svg(230,f(top+hp+66),`밑면의 반지름이 ${n(r)} cm, 높이가 ${n(H)} cm인 원기둥에 점 ㄱ에서 점 ㄴ까지 한 바퀴 감은 실`,helixCyl(90,top,a,12,hp,1,{rLabel:n(r)+' cm',hLabel:n(H)+' cm'}),250);}

// 원기둥 6개를 한 줄로 붙인 묶음
function bundleSvg(r,h,cnt){const a=26,k=a/r,eb=a*0.38,hp=h*k,x1=22+a,cy=42,xs=[];for(let i=0;i<cnt;i++)xs.push(x1+2*a*i);const xn=xs[cnt-1];
 let b=`<path d="M${f(x1-a)} ${f(cy)}L${f(x1-a)} ${f(cy+hp)}A${f(a)} ${f(eb)} 0 0 0 ${f(x1)} ${f(cy+hp+eb)}L${f(xn)} ${f(cy+hp+eb)}A${f(a)} ${f(eb)} 0 0 0 ${f(xn+a)} ${f(cy+hp)}L${f(xn+a)} ${f(cy)}Z" style="fill:#cfcfcf;${S}"/>`;
 b+=`<path d="M${f(x1)} ${f(cy-eb)}L${f(xn)} ${f(cy-eb)}A${f(a)} ${f(eb)} 0 0 1 ${f(xn)} ${f(cy+eb)}L${f(x1)} ${f(cy+eb)}A${f(a)} ${f(eb)} 0 0 1 ${f(x1)} ${f(cy-eb)}Z" style="fill:#bdbdbd;${S}"/>`;
 xs.forEach(x=>{b+=ell(x,cy,a,eb,'fill:#f6f6f6;stroke:#222;stroke-width:1.2px');});
 const xc=xs[3];b+=line(xc,cy,xc+a,cy,'stroke:#222;stroke-width:1.1px')+dot(xc,cy,2.2)+dim(xc,cy,xc+a,cy,-(eb+7),n(r)+' cm',3);
 b+=dim(xn+a,cy,xn+a,cy+hp,-18,n(h)+' cm');
 return svg(f(xn+a+70),f(cy+hp+eb+14),`밑면의 반지름이 ${n(r)} cm, 높이가 ${n(h)} cm인 원기둥 ${cnt}개를 한 줄로 맞닿게 붙인 그림`,b,380);}

// Mission 6: 원기둥 전개도 (옆면 + 위·아래 밑면), 실 선분 선택
function m6Net(ox,oy,N,withPath){const rr=26,W=2*Math.PI*rr,Hp=74,cxC=ox+W*0.55;
 let b=circ(cxC,oy+rr,rr,'fill:#ececec;'+S)+`<rect x="${f(ox)}" y="${f(oy+2*rr)}" width="${f(W)}" height="${Hp}" style="fill:#ececec;${S}"/>`+circ(cxC,oy+2*rr+Hp+rr,rr,'fill:#ececec;'+S);
 const y0=oy+2*rr;
 if(withPath)for(let k=0;k<N;k++)b+=line(ox,y0+Hp*k/N,ox+W,y0+Hp*(k+1)/N,'stroke:#1d4ed8;stroke-width:2.2px');
 if(withPath)for(let k=1;k<N;k++)b+=dot(ox,y0+Hp*k/N,2.2)+dot(ox+W,y0+Hp*k/N,2.2);
 b+=dot(ox,y0)+dot(ox+W,y0+Hp)+T(ox-6,y0+4,'ㄱ','end')+T(ox+W+6,y0+Hp+4,'ㄴ','start');
 return b;}
function m6Svg(N){const b=helixCyl(52,40,30,10,96,N,{})+arrow(98,40+48)+m6Net(150,8,N,false);
 return svg(340,190,`점 ㄱ에서 점 ㄴ까지 옆면을 ${N}바퀴 감은 실이 있는 원기둥과 그 전개도`,b,380);}
function m6Ans(N){return svg(210,190,`옆면에 평행한 선분 ${N}개로 그린 실의 위치`,m6Net(22,8,N,true),260);}

// ---------- 문항 ----------
const UNIT='cm²';
function exp1(H,L){const r=(L-8*H)/24,c=2*3*r;return{
 prompt:`<p>길이가 ${L} cm인 철사를 남김없이 모두 사용하여 그림과 같은 원기둥 모양의 틀을 만들었습니다. 이 원기둥의 밑면의 반지름은 몇 cm입니까? (단, 철사를 이은 부분의 길이는 생각하지 않습니다.) (원주율: 3)</p>`+cageSvg(r,H),
 answer:`${n(r)} cm`,
 solution:`<ol><li>그림에서 높이 방향으로 세운 철사는 8개이고, 원 모양으로 구부린 철사는 4개입니다.</li><li>세운 철사의 길이의 합은 ${H} × 8 = ${8*H} (cm)입니다.</li><li>원 4개의 둘레의 합은 ${L} − ${8*H} = ${L-8*H} (cm)이므로, 원 한 개의 둘레는 ${L-8*H} ÷ 4 = ${n(c)} (cm)입니다.</li><li>밑면의 지름은 ${n(c)} ÷ 3 = ${n(2*r)} (cm)이므로, 반지름은 ${n(2*r)} ÷ 2 = ${n(r)} (cm)입니다.</li></ol>`};}
function ex1(r){const s=6.2*r,h=s-4*r,ans=4*s+2*h;return{
 prompt:`<p>그림과 같이 정사각형 안에 들어갈 수 있는 가장 큰 원기둥의 전개도를 그렸습니다. 이 원기둥의 전개도의 둘레는 몇 cm입니까? (원주율: 3.1)</p>`+squareNetSvg(s,r,'right',false),
 answer:`${n(ans)} cm`,
 solution:`<ol><li>옆면의 가로는 정사각형의 한 변과 같고, 옆면의 가로는 밑면의 둘레와 같으므로 밑면의 둘레는 ${n(s)} cm입니다.</li><li>밑면의 지름은 ${n(s)} ÷ 3.1 = ${n(2*r)} (cm)입니다.</li><li>정사각형의 세로는 두 밑면의 지름과 원기둥의 높이를 더한 길이이므로, 높이는 ${n(s)} − ${n(2*r)} × 2 = ${n(h)} (cm)입니다.</li><li>전개도의 둘레는 두 밑면의 둘레와 옆면의 둘레를 더한 것이므로 ${n(s)} × 2 + (${n(s)} + ${n(h)}) × 2 = ${n(2*s)} + ${n(2*(s+h))} = ${n(ans)} (cm)입니다.</li></ol>`};}
function ex2(len,turns,r){const c=6.2*r,A=c*len*turns,one=c*len,ans=4*c+2*len;return{
 prompt:`<p>그림과 같은 원기둥 모양의 롤러에 페인트를 묻힌 후 벽에 일직선으로 ${turns}바퀴 굴렸더니 페인트가 칠해진 부분의 넓이가 ${n(A)} ${UNIT}였습니다. 이 롤러와 똑같은 원기둥의 전개도를 그렸을 때, 전개도의 둘레는 몇 cm입니까? (원주율: 3.1)</p>`+rollerSvg(len,r),
 answer:`${n(ans)} cm`,
 solution:`<ol><li>롤러를 한 바퀴 굴리면 옆면의 넓이만큼 칠해지므로, 옆면의 넓이는 ${n(A)} ÷ ${turns} = ${n(one)} (${UNIT})입니다.</li><li>옆면의 세로는 롤러의 길이 ${len} cm이므로, 옆면의 가로(밑면의 둘레)는 ${n(one)} ÷ ${len} = ${n(c)} (cm)입니다.</li><li>전개도의 둘레는 두 밑면의 둘레와 옆면의 둘레를 더한 것이므로 ${n(c)} × 2 + (${n(c)} + ${len}) × 2 = ${n(2*c)} + ${n(2*(c+len))} = ${n(ans)} (cm)입니다.</li></ol>`};}
function ex3(r,H){const q=3.14*r/2,ans=2*H+4*r+4*q;return{
 prompt:`<p>그림은 어떤 입체도형의 전개도입니다. 변 ㄱㄴ의 길이는 ${H} cm이고, 변 ㅈㅊ과 변 ㅇㅊ의 길이는 ${r} cm로 같으며, 변 ㅅㅇ의 길이는 ${n(q)} cm입니다. 이 전개도의 둘레는 몇 cm입니까? (원주율: 3.14)</p>`+ex3Svg(r,H),
 answer:`${n(ans)} cm`,
 solution:`<ol><li>곡선 ㅈㅇ은 중심이 점 ㅊ이고 반지름이 ${r} cm인 원의 ${ff(1,4)}이므로, 이 입체도형은 원기둥을 똑같이 4등분한 것 중 하나입니다.</li><li>곡선 ㅈㅇ과 곡선 ㄹㅁ의 길이는 각각 ${r} × 2 × 3.14 ÷ 4 = ${n(q)} (cm)로, 변 ㅅㅇ의 길이와 같습니다.</li><li>변 ㄱㅊ은 밑면의 다른 반지름과 맞닿으므로 ${r} cm이고, 변 ㄴㄷ과 변 ㄷㄹ도 ${r} cm, 변 ㅁㅂ은 ${n(q)} cm, 변 ㅂㅅ은 ${H} cm입니다.</li><li>둘레는 ${H} × 2 + ${r} × 4 + ${n(q)} × 4 = ${2*H} + ${4*r} + ${n(4*q)} = ${n(ans)} (cm)입니다.</li></ol>`};}
function ex4(R){const c=2*R*3.14;return{
 prompt:`<p>원기둥의 점 ㄴ에 벌레가 있습니다. 이 벌레가 원기둥의 옆면을 45°의 각도를 유지하면서 일직선으로 기어 올라가 점 ㄱ에 도착하면 옆면을 한 바퀴 돌게 됩니다. 원기둥의 높이를 구하세요. (원주율: 3.14)</p>`+ex4Svg(R),
 answer:`${n(c)} cm`,
 solution:`<ol><li>원기둥의 옆면을 펼치면 가로가 밑면의 둘레, 세로가 높이인 직사각형이 되고, 한 바퀴를 돈 벌레의 길은 이 직사각형의 대각선이 됩니다.</li><li>밑면의 둘레는 ${R} × 2 × 3.14 = ${n(c)} (cm)입니다.</li><li>대각선이 가로와 45°를 이루므로 대각선으로 나뉜 삼각형은 직각이등변삼각형이고, 원기둥의 높이는 가로와 같은 ${n(c)} cm입니다.</li></ol>`};}
function m1(r){const s=6.28*r,h=s-4*r;return{
 prompt:`<p>밑면의 반지름이 ${r} cm인 원기둥 모양의 저금통을 만들려고 그림과 같이 한 변이 ${n(s)} cm인 정사각형 모양의 전개도를 그렸습니다. 저금통의 높이와 한 밑면의 둘레를 각각 구하시오. (원주율: 3.14)</p>`+squareNetSvg(s,r,'bottom',true),
 answer:`높이 ${n(h)} cm, 밑면의 둘레 ${n(s)} cm`,
 solution:`<ol><li>한 밑면의 둘레는 ${r} × 2 × 3.14 = ${n(s)} (cm)이고, 이것은 옆면의 가로이자 정사각형의 한 변과 같습니다.</li><li>정사각형의 세로는 두 밑면의 지름과 높이를 더한 길이입니다.</li><li>밑면의 지름은 ${2*r} cm이므로 저금통의 높이는 ${n(s)} − ${2*r} × 2 = ${n(h)} (cm)입니다.</li></ol>`};}
// Mission 2: 한 밑면의 둘레와 높이가 적힌 롤러 그림
function rollerSvg(c,h){const g='stroke:#222;stroke-width:1.4px',x1=98,x2=238,cy=64,ry=22,rx=9;
 const body=`<path d="M${x1} ${cy-ry}L${x2} ${cy-ry}A${rx} ${ry} 0 0 1 ${x2} ${cy+ry}L${x1} ${cy+ry}Z" style="fill:#c9c6c0;${g}"/>`
  +`<ellipse cx="${x1}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:#eceae6;${g}"/>`
  +`<path d="M${x2} ${cy-ry}A${rx} ${ry} 0 0 0 ${x2} ${cy+ry}" style="fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 3"/>`;
 const handle=`<polyline points="${x1-4},${cy+ry-4} 76,${cy+ry+6} 76,${cy+ry+44} 186,${cy+ry+44}" style="fill:none;stroke:#222;stroke-width:3px;stroke-linejoin:round"/>`
  +`<rect x="180" y="${cy+ry+44}" width="14" height="34" rx="3" style="fill:#444;${g}"/>`;
 return svg(300,176,'둘레와 높이가 적힌 원기둥 모양의 롤러',handle+body
  +`<path d="M${x1-rx-2} ${cy-6}Q${x1-rx-8} ${cy-ry-14} ${x1+8} ${cy-ry-8}" style="${DIM}"/>`+T(x1+2,20,'한 밑면의 둘레',null,12)+T(x1-rx-6,40,n(c)+' cm','end',12)
  +`<path d="M${x1} ${cy+ry+8}Q${(x1+x2)/2} ${cy+ry+30} ${x2} ${cy+ry+8}" style="${DIM}"/>`+T((x1+x2)/2+6,cy+ry+40,h+' cm',null,12),260);}
function m2(c,h){const A=21*29.7,one=c*h,need=Math.ceil(A/one-1e-9);
 // 실제로 칠할 수 있는 방법: 폭 h인 줄로 나누어 굴리기
 const opt=[[21,29.7],[29.7,21]].map(([w,l])=>({w,l,k:Math.ceil(w/h-1e-9),t:Math.ceil(Math.ceil(w/h-1e-9)*l/c-1e-9)})).find(o=>o.t===need);
 return{
 prompt:`<p>그림과 같이 한 밑면의 둘레가 ${n(c)} cm이고 높이가 ${h} cm인 원기둥 모양의 롤러가 있습니다. 이 롤러에 물감을 묻혀 가로가 210 mm, 세로가 297 mm인 A4 용지를 모두 칠하려고 합니다. 롤러를 적어도 몇 바퀴 굴려야 하는지 자연수로 나타내시오. (원주율: 3.14)</p>`+rollerSvg(c,h),
 answer:`${need}바퀴`,
 solution:`<ol><li>210 mm = 21 cm, 297 mm = 29.7 cm이므로 A4 용지의 넓이는 21 × 29.7 = 623.7 (${UNIT})입니다.</li><li>롤러를 한 바퀴 굴리면 옆면의 넓이만큼 칠해지므로 한 바퀴에 ${n(c)} × ${h} = ${n(one)} (${UNIT})를 칠합니다.</li><li>623.7 ÷ ${n(one)} = ${cut1(A/one)}…이므로 ${need-1}바퀴로는 모자라고, 적어도 ${need}바퀴를 굴려야 합니다.</li><li>실제로 ${n(opt.w)} cm인 쪽을 롤러 폭 ${h} cm로 ${opt.k}줄로 나누어 칠하면 굴리는 길이가 ${n(opt.l)} × ${opt.k} = ${n(opt.l*opt.k)} (cm)이고, ${n(opt.l*opt.k)} ÷ ${n(c)} = ${cut1(opt.l*opt.k/c)}…이므로 ${need}바퀴 안에 모두 칠할 수 있습니다.</li></ol>`};}
function m3(r,H){const q=3*r/2,ans=2*H+4*r+4*q;return{
 prompt:`<p>밑면의 반지름이 ${r} cm이고 높이가 ${H} cm인 원기둥을 왼쪽 그림과 같이 똑같이 4등분했을 때, 그중 한 입체도형의 전개도는 오른쪽과 같습니다. 이 전개도의 둘레는 몇 cm입니까? (원주율: 3)</p>`+m3Svg(r,H),
 answer:`${n(ans)} cm`,
 solution:`<ol><li>4등분한 입체도형의 밑면은 반지름이 ${r} cm인 원의 ${ff(1,4)}이고, 굽은 옆면의 가로는 밑면의 곡선 길이와 같습니다.</li><li>밑면의 곡선 부분의 길이는 ${r} × 2 × 3 ÷ 4 = ${n(q)} (cm)입니다.</li><li>전개도의 둘레에는 높이 ${H} cm인 변이 2개, 반지름 ${r} cm인 변이 4개, 길이가 ${n(q)} cm인 곡선과 변이 4개 있습니다.</li><li>둘레는 ${H} × 2 + ${r} × 4 + ${n(q)} × 4 = ${2*H} + ${4*r} + ${n(4*q)} = ${n(ans)} (cm)입니다.</li></ol>`};}
function m4(r,H){const c=2*r*3.1,ans=c*H/2;return{
 prompt:`<p>그림과 같이 원기둥의 점 ㄱ에서 점 ㄴ까지 옆면을 한 바퀴 돌도록 실을 팽팽하게 감았습니다. 이 원기둥의 전개도를 그렸을 때, 옆면에서 실을 감은 선의 아래쪽 부분의 넓이는 몇 ${UNIT}입니까? (원주율: 3.1)</p>`+m4Svg(r,H),
 answer:`${n(ans)} ${UNIT}`,
 solution:`<ol><li>옆면을 펼치면 가로가 밑면의 둘레, 세로가 높이인 직사각형이 되고, 한 바퀴 팽팽하게 감은 실은 이 직사각형의 대각선이 됩니다.</li><li>옆면의 가로는 ${r} × 2 × 3.1 = ${n(c)} (cm)입니다.</li><li>대각선은 직사각형을 넓이가 같은 두 삼각형으로 나누므로, 실 아래쪽 부분의 넓이는 ${n(c)} × ${H} ÷ 2 = ${n(ans)} (${UNIT})입니다.</li></ol>`};}
function m5(r,h){const cnt=6,st=2*(cnt-1)*2*r,cv=2*r*3.14,len=st+cv,ans=len*h;return{
 prompt:`<p>밑면의 반지름이 ${r} cm이고 높이가 ${h} cm인 원기둥 ${cnt}개가 있습니다. 이 원기둥 ${cnt}개를 그림과 같이 한 줄로 맞닿게 붙여 놓고 옆면을 포장지로 둘러 감싸려고 합니다. 필요한 포장지의 넓이는 몇 ${UNIT}입니까? (단, 겹쳐서 붙이는 부분은 생각하지 않으며, 원주율은 3.14로 계산합니다.)</p>`+bundleSvg(r,h,cnt),
 answer:`${n(ans)} ${UNIT}`,
 solution:`<ol><li>위에서 보면 포장지는 곧은 부분 2개와 양 끝의 굽은 부분으로 이루어져 있습니다.</li><li>곧은 부분 한 개의 길이는 양 끝 원기둥의 밑면의 중심 사이의 거리와 같으므로 ${2*r} × ${cnt-1} = ${2*r*(cnt-1)} (cm)이고, 2개이면 ${st} cm입니다.</li><li>양 끝의 굽은 부분을 합치면 원 한 개의 둘레가 되므로 ${2*r} × 3.14 = ${n(cv)} (cm)입니다.</li><li>포장지의 가로는 ${st} + ${n(cv)} = ${n(len)} (cm)이고, 세로는 원기둥의 높이 ${h} cm이므로 넓이는 ${n(len)} × ${h} = ${n(ans)} (${UNIT})입니다.</li></ol>`};}
function m6(N){const pts=[];for(let k=1;k<N;k++)pts.push(`위에서 세로의 ${ff(k,N)}만큼 내려온 점`);
 return{
 prompt:`<p>그림과 같이 원기둥의 한 밑면 위의 점 ㄱ에서 출발하여 원기둥의 옆면을 가장 짧게 ${N}바퀴 돌아서 점 ㄴ에 도착하도록 실을 감았습니다. 이때 실의 위치를 원기둥의 전개도에 그려 보시오.</p>`+m6Svg(N),
 answer:`옆면의 세로를 ${N}등분한 점을 차례로 잇는 평행한 선분 ${N}개`,
 answerVisual:m6Ans(N),
 solution:`<ol><li>옆면 전개도 ${N}장을 옆으로 이어 붙였다고 생각하면, 가장 짧게 감은 실은 첫째 장의 점 ㄱ에서 마지막 장의 점 ㄴ까지 곧게 이은 선분이 됩니다.</li><li>이 선분은 옆면 한 장을 지날 때마다 높이의 ${ff(1,N)}만큼 내려가므로, 왼쪽 변과 오른쪽 변을 모두 세로로 ${N}등분한 점에서 만납니다.</li><li>따라서 전개도의 옆면에는 점 ㄱ에서 오른쪽 변의 ${pts[0]}까지 그은 선분부터 왼쪽 변의 ${pts[N-2]}에서 점 ㄴ까지 그은 선분까지, 서로 평행한 선분 ${N}개를 그립니다.</li></ol>`};}

const ITEMS={
 '6-2-u6-e1-exploration-1':{key:'source62U6E1Exploration1',resultContract:'single-value',answerVisualRequired:false,pool:[exp1(15,264),exp1(12,216),exp1(20,328)]},
 '6-2-u6-e1-example-1':{key:'source62U6E1Example1',resultContract:'single-value',answerVisualRequired:false,pool:[ex1(14),ex1(10),ex1(12)]},
 '6-2-u6-e1-example-2':{key:'source62U6E1Example2',resultContract:'single-value',answerVisualRequired:false,pool:[ex2(15,4,2),ex2(20,5,3),ex2(18,3,2.5)]},
 '6-2-u6-e1-example-3':{key:'source62U6E1Example3',resultContract:'single-value',answerVisualRequired:false,pool:[ex3(1,3),ex3(2,5),ex3(3,8)]},
 '6-2-u6-e1-example-4':{key:'source62U6E1Example4',resultContract:'single-value',answerVisualRequired:false,pool:[ex4(40),ex4(25),ex4(15)]},
 '6-2-u6-e1-mission-1':{key:'source62U6E1Mission1',resultContract:'multi-value',answerVisualRequired:false,pool:[m1(5),m1(10),m1(15)]},
 '6-2-u6-e1-mission-2':{key:'source62U6E1Mission2',resultContract:'single-value',answerVisualRequired:false,pool:[m2(15.7,11),m2(18.84,15),m2(9.42,7)]},
 '6-2-u6-e1-mission-3':{key:'source62U6E1Mission3',resultContract:'single-value',answerVisualRequired:false,pool:[m3(1,3),m3(2,5),m3(3,7)]},
 '6-2-u6-e1-mission-4':{key:'source62U6E1Mission4',resultContract:'single-value',answerVisualRequired:false,pool:[m4(8,30),m4(5,20),m4(6,25)]},
 '6-2-u6-e1-mission-5':{key:'source62U6E1Mission5',resultContract:'single-value',answerVisualRequired:false,pool:[m5(3,8),m5(2,10),m5(5,7)]},
 '6-2-u6-e1-mission-6':{key:'source62U6E1Mission6',resultContract:'drawing',answerVisualRequired:true,pool:[m6(2),m6(3),m6(4)]},
};
function build(id,variant){const it=ITEMS[id],i=((variant|0)%it.pool.length+it.pool.length)%it.pool.length,p=it.pool[i];
 return {prompt:wrap(id,i,p.prompt),answer:p.answer,solution:wrap(id,i,p.solution),...(p.answerVisual?{answerVisual:p.answerVisual,answerKeyVisual:true}:{}),
  automaticGrading:false,resultContract:it.resultContract||'single-value',sourceItemId:id,generator:it.key,generationMode:'fixed-verified-pool',
  verifiedPoolIndex:i,variant:i,verifiedVariantCount:it.pool.length,verifiedVariantTarget:3,sourceStructurePreserved:true,sourceExact:false,
  publisherAnswerVerified:false,officialAnswerVerified:false,answerVisualRequired:!!it.answerVisualRequired,...(it.answerAssumption?{answerAssumption:it.answerAssumption}:{})};}
function install(target){const api=target&&target.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;
 const flag='__orig_'+GROUP.replace(/-/g,'_');if(api[flag])return true;
 const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),keys=new Set(Object.values(ITEMS).map(x=>x.key));
 const owns=t=>t&&(ITEMS[t.sourceItemId]||keys.has(t.generatorKey));
 const ok=t=>{const it=t&&ITEMS[t.sourceItemId];return !!it&&t.id===t.sourceItemId&&t.generatorKey===it.key&&t.reviewLocked===false&&t.sourceVerified===true;};
 api.generatorKey=function(t){return owns(t)?(ok(t)?ITEMS[t.sourceItemId].key:''):pk(t);};
 api.generate=function(t,rank,difficulty,seed,variant){return owns(t)?(ok(t)?build(t.sourceItemId,variant===undefined?0:variant):null):pg(t,rank,difficulty,seed,variant);};
 if(Array.isArray(api.names))keys.forEach(k=>{if(!api.names.includes(k))api.names.push(k);});
 Object.defineProperty(api,flag,{value:true});return true;}
const exported=Object.freeze({GROUP,ITEMS,build,install});
root['HSE_ORIG_'+GROUP.replace(/-/g,'_')]=exported;install(root);
})(typeof window!=='undefined'?window:globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 6-2 6단원 개념탐구 2 (원뿔) 원문 구조 유형. 고정 검증 풀 3개씩.
(function(root){'use strict';
const GROUP='6-2-u6-e2';
const ff=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`; // 분수
const mx=(w,n,d)=>`<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n,d)}</span>`; // 대분수
const wrap=(id,i,body)=>`<div class="source6-original" data-source-item-id="${id}" data-pool-index="${i}">${body}</div>`;

// ---------- 공통 도구 ----------
const F=x=>Math.round(x*10000)/10000;
const N=x=>String(F(x));
const p1=x=>String(Math.round(x*10)/10);
const ST='stroke:#222;stroke-width:1.4px';
const THIN='stroke:#222;stroke-width:1px';
const HID='fill:none;stroke:#222;stroke-width:1.1px;stroke-dasharray:4 3';
const DIM='fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3';
const SHADE='#e8e4dc',DARK='#c9c2b6';
const svg=(w,h,body,label,mw)=>`<svg viewBox="0 0 ${Math.round(w)} ${Math.round(h)}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${mw||360}px;height:auto;display:block;margin:8px auto;font-family:inherit">${body}</svg>`;
const ln=(x1,y1,x2,y2,st)=>`<line x1="${p1(x1)}" y1="${p1(y1)}" x2="${p1(x2)}" y2="${p1(y2)}" style="${st||ST}"/>`;
const ci=(cx,cy,r,fill,st)=>`<circle cx="${p1(cx)}" cy="${p1(cy)}" r="${p1(r)}" style="fill:${fill||'none'};${st||ST}"/>`;
const dot=(x,y)=>`<circle cx="${p1(x)}" cy="${p1(y)}" r="2.6" style="fill:#222"/>`;
const tx=(x,y,s,a,sz)=>`<text x="${p1(x)}" y="${p1(y)}" text-anchor="${a||'middle'}" dominant-baseline="middle" style="font-size:${sz||13}px;fill:#222">${s}</text>`;
const tw=s=>String(s).replace(/<[^>]+>/g,'').length*7.4;
const poly=(pts,st)=>`<polyline points="${pts.map(p=>p1(p[0])+','+p1(p[1])).join(' ')}" style="${st}"/>`;
const pg=(pts,fill)=>`<polygon points="${pts.map(p=>p1(p[0])+','+p1(p[1])).join(' ')}" style="fill:${fill};stroke:none"/>`;
// 선분에 걸친 점선 치수 호와 길이 글자. side=1이면 진행 방향 왼쪽(화면 기준), -1이면 오른쪽.
function dim(x1,y1,x2,y2,lab,side,off){off=off||11;const mx_=(x1+x2)/2,my=(y1+y2)/2,dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy);
 let nx=dy/len,ny=-dx/len;if(side<0){nx=-nx;ny=-ny;}
 const cx=mx_+nx*off*2,cy=my+ny*off*2,ex=8+Math.abs(nx)*tw(lab)/2+Math.abs(ny)*4;
 return `<path d="M${p1(x1)} ${p1(y1)} Q${p1(cx)} ${p1(cy)} ${p1(x2)} ${p1(y2)}" style="${DIM}"/>`+tx(mx_+nx*(off+ex),my+ny*(off+ex),lab);}
function rmark(vx,vy,u,v,s){s=s||7;const a=[vx+u[0]*s,vy+u[1]*s],b=[vx+u[0]*s+v[0]*s,vy+u[1]*s+v[1]*s],c=[vx+v[0]*s,vy+v[1]*s];
 return `<polyline points="${p1(a[0])},${p1(a[1])} ${p1(b[0])},${p1(b[1])} ${p1(c[0])},${p1(c[1])}" style="fill:none;stroke:#222;stroke-width:1px"/>`;}
function arrowHead(x,y,ang){const a=ang*Math.PI/180,l=8,w=4;const bx=x-l*Math.cos(a),by=y-l*Math.sin(a);
 return `<polygon points="${p1(x)},${p1(y)} ${p1(bx-w*Math.sin(a))},${p1(by+w*Math.cos(a))} ${p1(bx+w*Math.sin(a))},${p1(by-w*Math.cos(a))}" style="fill:#222"/>`;}
// 타원 위의 점: 중심 B, 긴 반지름 벡터 a, 앞쪽(보는 쪽) 반지름 벡터 b
const eP=(B,a,b,t)=>[B[0]+a[0]*Math.cos(t)+b[0]*Math.sin(t),B[1]+a[1]*Math.cos(t)+b[1]*Math.sin(t)];
const eArc=(B,a,b,t0,t1,n)=>{const r=[];n=n||40;for(let i=0;i<=n;i++)r.push(eP(B,a,b,t0+(t1-t0)*i/n));return r;};
// 원뿔: 꼭짓점 A, 밑면 중심 B, 밑면 긴 반지름 벡터 a, 앞쪽 벡터 b(꼭짓점에서 먼 쪽이 앞). 뒤쪽 밑면 둘레는 점선.
function cone(A,B,a,b,fill,opt){opt=opt||{};const L=[B[0]-a[0],B[1]-a[1]],R=[B[0]+a[0],B[1]+a[1]];
 const front=eArc(B,a,b,0,Math.PI),back=eArc(B,a,b,Math.PI,2*Math.PI);
 return (fill?pg([A,...front],fill)+pg(eArc(B,a,b,0,2*Math.PI,60),fill):'')
  +poly(front,'fill:none;'+ST)+poly(back,opt.backSolid?'fill:none;'+ST:HID)+ln(A[0],A[1],L[0],L[1])+ln(A[0],A[1],R[0],R[1]);}
// 똑바로 선 원뿔(높이 h px, 반지름 r px)
function upCone(cx,by,h,r,fill,k,opt){k=k||0.28;return cone([cx,by-h],[cx,by],[r,0],[0,r*k],fill,opt);}

// ---------- 개념탐구: 철사로 만든 원뿔 (모선 구하기) ----------
// 원본 수치처럼 모선이 반지름보다 길지 않으면(실제 원뿔이 되지 않음) 그림은 책처럼 낮은 원뿔로 그린다.
function wireFig(r,l,lab,showRadius){const h=l>r*1.15?Math.sqrt(l*l-r*r):r*0.6,s=125/r,rx=r*s,ry=rx*0.33,H=h*s,cx=150,by=H+40;const B=[cx,by],a=[rx,0],b=[0,ry];
 const A=[cx,by-H];const pts={ㄴ:Math.PI,ㄷ:125*Math.PI/180,ㄹ:100*Math.PI/180,ㅂ:290*Math.PI/180,ㅁ:0};
 let body=poly(eArc(B,a,b,0,2*Math.PI,80),'fill:none;'+ST);
 Object.keys(pts).forEach(k=>{const P=eP(B,a,b,pts[k]);body+=ln(A[0],A[1],P[0],P[1]);});
 if(showRadius){body+=dot(cx,by)+ln(cx,by,cx+rx,by,DIM)+dim(cx,by,cx+rx,by,lab,-1,7);
  const lp={ㄱ:[A[0],A[1]-12],ㄴ:[cx-rx-12,by],ㄷ:[eP(B,a,b,pts.ㄷ)[0]-8,eP(B,a,b,pts.ㄷ)[1]+13],ㄹ:[eP(B,a,b,pts.ㄹ)[0]+2,eP(B,a,b,pts.ㄹ)[1]+14],ㅂ:[eP(B,a,b,pts.ㅂ)[0]+11,eP(B,a,b,pts.ㅂ)[1]-10],ㅁ:[cx+rx+12,by]};
  Object.keys(lp).forEach(k=>{body+=tx(lp[k][0],lp[k][1],k);});}
 else body+=dim(A[0],A[1],cx+rx,by,lab,1,9);
 return svg(300,by+ry+22,body,'철사로 만든 원뿔 모양');}
function itemExplore(P){const {r,l}=P,C=F(r*2*3.14),W=F(C+5*l);
 return {prompt:`<p>철사 ${N(W)} cm를 겹치지 않게 모두 사용하여 다음과 같은 원뿔 모양을 만들었습니다. 선분 ㄱㅁ의 길이는 몇 cm인지 구하세요. (원주율: 3.14)</p>`+wireFig(r,l,r+' cm',true),
  answer:`${l} cm`,
  solution:`<ol><li>풀이 기준: 밑면의 반지름을 나타낸 점선은 철사가 아닌 것으로 봅니다.</li><li>철사는 밑면의 둘레와 선분 ㄱㄴ, ㄱㄷ, ㄱㄹ, ㄱㅂ, ㄱㅁ의 5개 모선에 쓰였습니다.</li>`
  +`<li>밑면의 둘레는 ${r}×2×3.14=${N(C)} (cm)입니다.</li>`
  +`<li>모선 5개의 길이의 합은 ${N(W)}−${N(C)}=${5*l} (cm)입니다.</li>`
  +`<li>원뿔의 모선은 길이가 모두 같으므로 선분 ㄱㅁ의 길이는 ${5*l}÷5=${l} (cm)입니다.</li>`
  +`</ol>`};}

// ---------- 예제 2-1 / Mission 3: 전개도의 중심각 ----------
function itemAngle(P){const {l,r,fn,fd}=P,ang=360*fn/fd;
 return {prompt:`<p>그림은 모선의 길이가 ${l} cm, 밑면의 반지름의 길이가 ${r} cm인 원뿔입니다. 이 원뿔의 옆면을 전개도로 나타내면 중심각의 크기는 몇 도인지 구하세요.</p>`+svg(200,176,upCone(100,152,134,64),'뒤쪽 밑면이 점선으로 표시된 원뿔',220),
  answer:`${ang}°`,
  solution:`<ol><li>옆면을 펼친 부채꼴의 반지름은 모선의 길이 ${l} cm와 같고, 부채꼴의 호의 길이는 밑면의 둘레 (${r}×2×원주율)와 같습니다.</li>`
  +`<li>반지름이 ${l} cm인 원의 둘레는 (${l}×2×원주율)이므로 부채꼴의 호는 이 원 둘레의 ${r}÷${l}=${ff(fn,fd)}입니다.</li>`
  +`<li>중심각도 360°의 ${ff(fn,fd)}이므로 360°×${ff(fn,fd)}=${ang}°입니다.</li></ol>`};}
function figNet(l,rc,ang){const s=150/l,L=l*s,R=rc*s,O=[150,22],mid=102,a0=(mid-ang/2)*Math.PI/180,a1=(mid+ang/2)*Math.PI/180;
 const E0=[O[0]+L*Math.cos(a0),O[1]+L*Math.sin(a0)],E1=[O[0]+L*Math.cos(a1),O[1]+L*Math.sin(a1)];
 const arc=[];for(let i=0;i<=60;i++){const t=a0+(a1-a0)*i/60;arc.push([O[0]+L*Math.cos(t),O[1]+L*Math.sin(t)]);}
 const tt=a0+(a1-a0)*0.14,C=[O[0]+(L+R)*Math.cos(tt),O[1]+(L+R)*Math.sin(tt)];
 const pts=[O,...arc];const xs=pts.map(p=>p[0]).concat([C[0]+R+50,C[0]-R]),ys=pts.map(p=>p[1]).concat([C[1]+R+14]);
 const minx=Math.min(...xs)-14,maxx=Math.max(...xs),maxy=Math.max(...ys);
 const sh=x=>x-minx;
 const S=p=>[sh(p[0]),p[1]];
 let body=`<polygon points="${pts.map(p=>p1(sh(p[0]))+','+p1(p[1])).join(' ')}" style="fill:${SHADE};${ST}"/>`
  +ci(sh(C[0]),C[1],R,SHADE)+dot(sh(C[0]),C[1])+ln(sh(C[0]),C[1],sh(C[0])+R,C[1],DIM)
  +dim(S(O)[0],O[1],S(E0)[0],E0[1],l+' cm',1,9)+`<path d="M${p1(sh(C[0]))} ${p1(C[1])} Q${p1(sh(C[0])+R/2)} ${p1(C[1]+R*0.45)} ${p1(sh(C[0])+R)} ${p1(C[1])}" style="${DIM}"/>`+tx(sh(C[0])+R+6,C[1]+11,rc+' cm','start');
 return svg(maxx-minx+10,maxy+6,body,'원뿔의 전개도');}
function itemNet(P){const {l,r,fn,fd}=P,ang=360*fn/fd,it=itemAngle(P);
 return {prompt:`<p>그림은 원뿔의 전개도입니다. 옆면인 부채꼴의 중심각의 크기를 구하세요. (원주율: 3.14)</p>`+figNet(l,r,ang),
  answer:it.answer,
  solution:`<ol><li>부채꼴의 호의 길이는 밑면인 원의 둘레와 같으므로 ${r}×2×3.14=${N(r*2*3.14)} (cm)입니다.</li>`
  +`<li>반지름이 ${l} cm인 원의 둘레는 ${l}×2×3.14=${N(l*2*3.14)} (cm)이므로 부채꼴의 호는 이 원 둘레의 ${N(r*2*3.14)}÷${N(l*2*3.14)}=${ff(fn,fd)}입니다.</li>`
  +`<li>중심각은 360°×${ff(fn,fd)}=${ang}°입니다.</li></ol>`};}

// ---------- 예제 2-2: 꼭짓점을 중심으로 굴린 원뿔의 옆면이 지나간 넓이 ----------
function figLying(r,l){const h=Math.sqrt(l*l-r*r),s=170/l,ang=-58*Math.PI/180,u=[Math.cos(ang),Math.sin(ang)],v=[-u[1],u[0]];
 const A=[40,210],B=[A[0]+u[0]*h*s,A[1]+u[1]*h*s],a=[v[0]*r*s,v[1]*r*s],b=[u[0]*r*s*0.3,u[1]*r*s*0.3];
 const tip=[B[0]+a[0]*1.0+u[0]*22,B[1]+a[1]*1.0+u[1]*22];
 const curve=`<path d="M${p1(B[0]-a[0]+u[0]*16)} ${p1(B[1]-a[1]+u[1]*16)} Q${p1(B[0]+u[0]*44)} ${p1(B[1]+u[1]*44)} ${p1(tip[0])} ${p1(tip[1])}" style="fill:none;stroke:#222;stroke-width:1px"/>`;
 const dir=Math.atan2(tip[1]-(B[1]+u[1]*44),tip[0]-(B[0]+u[0]*44))*180/Math.PI;
 return svg(260,235,cone(A,B,a,b,SHADE)+dot(A[0],A[1])+tx(A[0]-12,A[1]+4,'ㄱ')+curve+arrowHead(tip[0],tip[1],dir),'바닥에 눕혀 놓은 원뿔');}
function itemRoll(P){const {r,l,n,fn,fd}=P,arc=F(r*2*3.14*n),circ=F(l*2*3.14),big=F(l*l*3.14),area=F(big*fn/fd);
 return {prompt:`<p>밑면의 반지름이 ${r} cm, 모선의 길이가 ${l} cm인 원뿔을 그림과 같이 바닥에 눕혀 놓았습니다. 꼭짓점 ㄱ을 중심으로 원뿔이 ${n}바퀴 돌 때까지 굴렸을 때, 원뿔의 옆면이 바닥을 지나간 부분의 넓이를 구하세요. (원주율: 3.14)</p>`+figLying(r,l),
  answer:`${N(area)} cm²`,
  solution:`<ol><li>원뿔이 꼭짓점 ㄱ을 중심으로 구르면 옆면이 지나간 부분은 반지름이 모선의 길이 ${l} cm인 부채꼴 모양이 되고, 그 호의 길이는 원뿔이 구른 밑면 둘레의 길이와 같습니다.</li>`
  +`<li>${n}바퀴 동안 밑면 둘레가 굴러간 길이는 ${r}×2×3.14×${n}=${N(arc)} (cm)입니다. 반지름이 ${l} cm인 원의 둘레 ${l}×2×3.14=${N(circ)} (cm)보다 짧으므로 지나간 부분은 겹치지 않습니다.</li>`
  +`<li>지나간 부분은 반지름이 ${l} cm인 원의 ${N(arc)}÷${N(circ)}=${ff(fn,fd)}입니다.</li>`
  +`<li>넓이는 ${l}×${l}×3.14×${ff(fn,fd)}=${N(big)}×${ff(fn,fd)}=${N(area)} (cm²)입니다.</li></ol>`};}

// ---------- 예제 2-3: 모선 위의 점을 지나 한 바퀴 도는 가장 짧은 길 ----------
function figShort(l,d){const r=d/2,h=Math.sqrt(l*l-r*r),s=170/l,H=h*s,rx=r*s,cx=120,by=H+30,ry=rx*0.3;
 return svg(240,by+ry+60,upCone(cx,by,H,rx,SHADE,0.3)+tx(cx,by-H-13,'A')+tx(cx-rx-12,by-8,'B')+tx(cx+rx+12,by-8,'C')
  +dim(cx,by-H,cx-rx,by,l+' cm',-1,10)+ln(cx-rx,by+4,cx-rx,by+ry+22,THIN)+ln(cx+rx,by+4,cx+rx,by+ry+22,THIN)
  +dim(cx-rx,by+ry+18,cx+rx,by+ry+18,d+' cm',-1,5),'원뿔 ABC');}
function itemShort(P){const {l,d}=P,r=d/2,ad=l/2;
 return {prompt:`<p>그림의 원뿔에서 점 B를 출발하여 모선 AC 위의 점 D를 지나 점 B까지 가장 짧은 거리로 움직였습니다. 이때, 점 D는 점 A에서 몇 cm의 거리에 있는 점인지 구하세요.</p>`+figShort(l,d),
  answer:`${N(ad)} cm`,
  solution:`<ol><li>옆면을 모선 AB를 따라 잘라 펼치면 반지름이 ${l} cm인 부채꼴이 됩니다. 펼친 그림에서 점 B는 부채꼴의 양 끝 두 곳에 나타나므로 이를 B, B′라고 하겠습니다.</li>`
  +`<li>부채꼴의 호의 길이는 밑면의 둘레와 같으므로 반지름이 ${l} cm인 원 둘레의 ${N(r)}÷${l}=${ff(1,3)}이고, 중심각은 360°×${ff(1,3)}=120°입니다.</li>`
  +`<li>점 C는 호의 한가운데에 있으므로 모선 AC는 중심각을 60°씩 둘로 나눕니다. 가장 짧은 길은 펼친 그림에서 점 B와 점 B′를 잇는 선분이고, 이 선분과 AC가 만나는 점이 D입니다.</li>`
  +`<li>삼각형 ABB′는 AB와 AB′의 길이가 같은 이등변삼각형이고 AD가 꼭지각을 반으로 나누므로, AD는 선분 BB′와 수직입니다. 삼각형 ABD에서 각 BAD는 60°, 각 ADB는 90°, 각 ABD는 30°이므로 삼각형 ABD는 한 변이 ${l} cm인 정삼각형을 반으로 나눈 모양입니다.</li>`
  +`<li>따라서 AD는 ${l}÷2=${N(ad)} (cm)입니다.</li></ol>`};}

// ---------- 예제 2-4: 고깔 3개 포개기 ----------
const HN=['㉮','㉯','㉰'];
function stackTop(order){const placed=[];
 for(const c of order){const h=c.h,r=c.r;
  const ok=t=>{if(t<0)return false;for(const p of placed){if(p.t+p.h>t+h+1e-9)return false;const lo=Math.max(t,p.t),hi=p.t+p.h;
    for(const z of [lo,hi]){if(r*(1-(z-t)/h)<p.r*(1-(z-p.t)/p.h)-1e-9)return false;}}return true;};
  const cands=[0];placed.forEach(p=>{cands.push(p.t+p.h*(1-r/p.r),p.t+p.h-h,p.t-h*(1-p.r/r));});
  const t=Math.min(...cands.filter(ok));placed.push({t,h,r});}
 return Math.max(...placed.map(p=>p.t+p.h));}
function perms(a){return a.length<2?[a]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));}
function figHats(hs){const maxH=Math.max(...hs.map(c=>c.h)),s=96/maxH,top=34,by=top+96;let x=14,body='';
 hs.forEach((c,i)=>{const rx=c.r*s,H=c.h*s,cx=x+rx;
  const xd=cx+rx+12;
  body+=upCone(cx,by,H,rx,SHADE,0.28)+ln(cx,by-H,cx,by,DIM)+ln(cx,by,cx+rx,by,DIM)+rmark(cx,by,[0,-1],[1,0],6)
   +ln(cx+3,by-H,xd+4,by-H,'stroke:#8a857c;stroke-width:0.8px')+ln(cx+rx+3,by,xd+4,by,'stroke:#8a857c;stroke-width:0.8px')
   +dim(xd,by-H,xd,by,c.h+' cm',1,6)+dim(cx,by,cx+rx,by,c.r+' cm',-1,13)+tx(x+2,by-H-14,HN[i],'start',14);
  x+=2*rx+66;});
 return svg(x+6,by+52,body,'원뿔 모양의 고깔 세 개',420);}
function hatsData(hs){const all=perms([0,1,2]).map(o=>({o,top:stackTop(o.map(i=>hs[i]))}));
 const mn=Math.min(...all.map(x=>x.top)),mxv=Math.max(...all.map(x=>x.top));
 const lo=all.filter(x=>x.top===mn),hi=all.filter(x=>x.top===mxv);
 if(lo.length!==1||hi.length!==1)throw new Error('hats not unique');
 const ratio=hs.map(c=>c.h/c.r);const S=ratio.indexOf(Math.max(...ratio)),Fl=ratio.indexOf(Math.min(...ratio)),M=3-S-Fl;
 return {all,lo:lo[0],hi:hi[0],S,Fl,M,ratio};}
function hatsPrompt(hs,which){
 return `<p>다음과 같은 원뿔 모양의 고깔이 3개 있습니다. 고깔 위에 고깔을 포개고 또 포개어 3개의 고깔을 모두 포갤 때, 물음에 답하세요. (단, 고깔의 두께는 생각하지 않습니다.)</p>`+figHats(hs)
  +`<p>3개의 고깔을 포갰을 때, 높이를 가장 ${which==='lo'?'낮게':'높게'} 하려면 어떤 순서로 포개야 하나요? 맨 아래 고깔부터 차례로 기호를 쓰세요.</p>`;}
function hatsBasis(hs){return `<li>풀이 기준: 그림의 수는 ${hs.map((c,i)=>`${HN[i]}는 높이 ${c.h} cm, 밑면의 반지름 ${c.r} cm`).join(', ')}로 봅니다.</li>`;}
function listAll(D){return D.all.map(x=>x.o.map(i=>HN[i]).join('→')+' '+N(x.top)+' cm').join(', ');}
function itemHats(hs,which){const D=hatsData(hs),{S,Fl,M}=D,ans=(which==='lo'?D.lo:D.hi).o.map(i=>HN[i]).join(', ');
 const rs=`${HN[S]} ${N(D.ratio[S])}, ${HN[M]} ${N(D.ratio[M])}, ${HN[Fl]} ${N(D.ratio[Fl])}`;
 const st1=`<li>높이를 밑면의 반지름으로 나누면 ${rs}이므로 ${HN[S]}가 가장 뾰족하고 ${HN[Fl]}가 가장 납작합니다.</li>`;
 const st2=`<li>뾰족한 고깔 위에 더 납작한 고깔을 씌우면 위 고깔이 아래 고깔을 덮어 꼭짓점끼리 맞닿거나 바닥에 닿으므로 높이가 거의 늘지 않습니다. 반대로 납작한 고깔 위에 더 뾰족한 고깔을 씌우면 위 고깔의 밑면 테두리가 아래 고깔의 옆면에 걸려 떠오릅니다.</li>`;
 let body;
 if(which==='lo'){const s=hs[S],m=hs[M],f=hs[Fl];
  body=st1+st2+`<li>포갠 높이는 가장 높은 고깔의 높이 ${Math.max(s.h,m.h,f.h)} cm보다 낮아질 수 없습니다.</li>`
  +`<li>${HN[S]} 위에 ${HN[M]}를 씌우면 ${HN[M]}는 ${HN[S]}와 높이가 같고 밑면이 더 넓으므로 ${HN[S]}를 완전히 덮고 바닥에 닿습니다. 높이는 ${m.h} cm입니다.</li>`
  +`<li>그 위에 가장 납작한 ${HN[Fl]}를 씌우면 ${HN[Fl]}의 꼭짓점이 ${HN[M]}의 꼭짓점에 닿아 ${HN[Fl]}의 밑면은 바닥에서 ${m.h}−${f.h}=${m.h-f.h} (cm) 높이에 뜨고, 전체 높이는 ${m.h} cm 그대로입니다.</li>`
  +`<li>여섯 가지 순서의 전체 높이를 모두 구하면 ${listAll(D)}이므로 가장 낮게 하려면 ${ans} 순서로 포갭니다.</li>`;}
 else{const s=hs[S],m=hs[M],f=hs[Fl],t1=m.h-f.h,up=f.h*(f.r-s.r)/f.r,t2=t1+up;
  body=st1+st2+`<li>${HN[M]}를 맨 아래에 놓으면 높이는 ${m.h} cm입니다. 그 위에 더 납작한 ${HN[Fl]}를 씌우면 꼭짓점끼리 맞닿아 ${HN[Fl]}의 밑면은 바닥에서 ${m.h}−${f.h}=${t1} (cm) 높이에 있습니다.</li>`
  +`<li>맨 위에 가장 뾰족한 ${HN[S]}를 씌우면 ${HN[S]}의 밑면 테두리(반지름 ${s.r} cm)가 ${HN[Fl]}의 옆면에 걸립니다. ${HN[Fl]}는 높이 ${f.h} cm를 올라가는 동안 반지름이 ${f.r} cm 줄어들므로 반지름이 ${s.r} cm인 곳은 ${HN[Fl]}의 밑면에서 ${f.h}×(${f.r}−${s.r})÷${f.r}=${N(up)} (cm) 위, 바닥에서 ${t1}+${N(up)}=${N(t2)} (cm) 높이입니다.</li>`
  +`<li>전체 높이는 ${N(t2)}+${s.h}=${N(t2+s.h)} (cm)입니다.</li>`
  +`<li>여섯 가지 순서의 전체 높이를 모두 구하면 ${listAll(D)}이므로 가장 높게 하려면 ${ans} 순서로 포갭니다.</li>`;}
 return {prompt:hatsPrompt(hs,which),answer:ans,solution:`<ol>${hatsBasis(hs)}${body}</ol>`};}

// ---------- Mission 1: 물감 묻힌 원뿔 굴리기 ----------
function figPaint(r,l){const h=Math.sqrt(l*l-r*r),s=110/l,O=[150,130],R=l*s;
 const B=[O[0]-h*s,O[1]],a=[0,-r*s],b=[-r*s*0.3,0];
 return svg(300,262,ci(O[0],O[1],R,'none','fill:none;stroke:#55524d;stroke-width:1.2px;stroke-dasharray:2 3')
  +cone(O,B,a,b,DARK,{backSolid:true})+`<circle cx="${p1(O[0]+5)}" cy="${p1(O[1])}" r="3.5" style="fill:#fff;${THIN}"/>`+tx(O[0]+16,O[1]-10,'ㅇ'),'바닥에 눕힌 원뿔과 원뿔이 굴러간 자리');}
function itemPaint(P){const {c,n}=P,r=F(c/(2*3.14)),tot=F(c*n),l=F(tot/(2*3.14));
 return {prompt:`<p>밑면의 둘레가 ${N(c)} cm인 원뿔의 옆면에 물감을 묻혀 바닥에 눕혀 놓고, 꼭짓점 ㅇ을 중심으로 그림과 같이 굴렸습니다. 원뿔이 ${n}바퀴 돌았을 때 처음 굴리기 시작한 자리로 다시 돌아왔습니다. 원뿔의 모선은 몇 cm인지 구하세요. (단, 원뿔이 지나간 부분에는 모두 물감이 묻고, 원주율은 3.14로 계산합니다.)</p>`+figPaint(r,l),
  answer:`${N(l)} cm`,
  solution:`<ol><li>원뿔이 꼭짓점 ㅇ을 중심으로 한 바퀴 돌아 처음 자리로 오면, 물감이 묻은 부분은 모선의 길이를 반지름으로 하는 원이 됩니다.</li>`
  +`<li>이 원의 둘레는 원뿔의 밑면 둘레의 ${n}배이므로 ${N(c)}×${n}=${N(tot)} (cm)입니다.</li>`
  +`<li>(모선)×2×3.14=${N(tot)}이므로 모선은 ${N(tot)}÷6.28=${N(l)} (cm)입니다.</li></ol>`};}

// ---------- Mission 2: 철사 원뿔의 밑면 반지름 ----------
function itemWire2(P){const {r,l}=P,C=r*2*3,W=C+5*l;
 return {prompt:`<p>길이가 ${W} cm인 철사를 모두 사용하여 다음과 같은 원뿔 모양의 구조물을 만들었습니다. 밑면의 반지름의 길이는 몇 cm인가요? (단, 철사를 이은 부분의 길이는 생각하지 않으며, 원주율은 3으로 계산합니다.)</p>`+wireFig(r,l,l+' cm',false),
  answer:`${r} cm`,
  solution:`<ol><li>철사는 밑면의 둘레와 꼭짓점에서 밑면까지 이은 모선 5개에 쓰였고, 원뿔의 모선은 길이가 모두 ${l} cm입니다.</li>`
  +`<li>모선 5개의 길이의 합은 ${l}×5=${5*l} (cm)이므로 밑면의 둘레는 ${W}−${5*l}=${C} (cm)입니다.</li>`
  +`<li>(반지름)×2×3=${C}이므로 반지름은 ${C}÷6=${r} (cm)입니다.</li>`
  +`</ol>`};}

// ---------- Mission 4: 원을 네 부분으로 나누어 만든 원뿔 4개 ----------
function figCut(R){const s=78/R,Rp=R*s,C=[150,150],cuts=[0,90,150,210,360],fills=[DARK,SHADE,DARK,SHADE];let body='';
 for(let i=0;i<4;i++){const a0=cuts[i],a1=cuts[i+1],pts=[C];for(let k=0;k<=30;k++){const t=-(a0+(a1-a0)*k/30)*Math.PI/180;pts.push([C[0]+Rp*Math.cos(t),C[1]+Rp*Math.sin(t)]);}
  body+=pg(pts,fills[i]);
  const m=-((a0+a1)/2)*Math.PI/180,rr=Rp*(a1-a0)/360;body+=ci(C[0]+(Rp+rr+1)*Math.cos(m),C[1]+(Rp+rr+1)*Math.sin(m),rr,fills[i]);}
 body+=ci(C[0],C[1],Rp,'none');
 [90,150,210].forEach(a=>{const t=-a*Math.PI/180;body+=ln(C[0],C[1],C[0]+Rp*Math.cos(t),C[1]+Rp*Math.sin(t),THIN);});
 body+=ln(C[0],C[1],C[0]+Rp,C[1],THIN)+dot(C[0],C[1])+dim(C[0],C[1],C[0]+Rp,C[1],R+' cm',-1,7);
 return svg(300,300,body,'네 부분으로 자른 원과 원뿔 4개의 밑면');}
function itemCut(P){const {R}=P,c=F(R*2*3.14);
 return {prompt:`<p>반지름이 ${R} cm인 원을 그림과 같이 네 부분으로 잘라 크고 작은 원뿔 4개의 옆면으로 사용하였더니 꼭 맞았습니다. 원의 둘레를 (지름)×3.14로 계산할 때, 만든 원뿔 4개의 밑면의 둘레의 합은 몇 cm인지 구하세요.</p>`+figCut(R),
  answer:`${N(c)} cm`,
  solution:`<ol><li>원뿔의 옆면을 펼친 부채꼴의 호의 길이는 그 원뿔의 밑면의 둘레와 같습니다.</li>`
  +`<li>네 부채꼴의 호를 모두 이으면 처음 원의 둘레가 되므로, 원뿔 4개의 밑면의 둘레의 합은 반지름이 ${R} cm인 원의 둘레와 같습니다.</li>`
  +`<li>따라서 ${R*2}×3.14=${N(c)} (cm)입니다.</li></ol>`};}

// ---------- Mission 5: 원뿔에 감은 실 아래쪽 옆면의 넓이 ----------
function figThread(l,r){const h=Math.sqrt(l*l-r*r),s=190/l,H=h*s,rx=r*s,k=0.32,cx=130,by=H+22;const B=[cx,by];
 const al=2*Math.PI*r/l,pts=[],vis=[];
 for(let i=0;i<=120;i++){const ph=al*i/120,rho=l*Math.cos(al/2)/Math.cos(ph-al/2),psi=Math.PI-2*Math.PI*i/120;
  const rad=rho/l*rx,z=(l-rho)/l*H;pts.push([cx+rad*Math.cos(psi),by-z+rad*k*Math.sin(-psi)*-1]);vis.push(Math.sin(-psi)*-1>=0);}
 // psi: 밑면에서의 방향 (ㄱ=왼쪽에서 출발해 앞쪽으로 돈다)
 let seg='',cur=[],cv=vis[0];const flush=()=>{if(cur.length>1)seg+=poly(cur,cv?'fill:none;stroke:#222;stroke-width:1.6px':HID);};
 pts.forEach((p,i)=>{if(vis[i]!==cv){cur.push(p);flush();cur=[p];cv=vis[i];}else cur.push(p);});flush();
 return svg(270,by+rx*k+44,upCone(cx,by,H,rx,SHADE,k)+seg+dot(cx,by)+ln(cx,by,cx+rx,by,DIM)+dim(cx,by,cx+rx,by,r+' cm',-1,6)
  +dim(cx,by-H,cx-rx,by,l+' cm',-1,10)+tx(cx-rx-12,by,'ㄱ')+tx(cx+rx+12,by,'ㄴ'),'실을 감은 원뿔');}
function itemThread(P){const {l,r}=P,sec=F(l*l*3.1/4),tri=l*l/2,ar=F(sec-tri);
 return {prompt:`<p>그림과 같이 원뿔의 밑면의 한 점 ㄱ에서부터 옆면을 지나 가장 짧은 거리로 실을 한 바퀴 감았습니다. 원뿔의 옆면 중 실의 아랫부분(실과 밑면 사이)의 넓이를 구하세요. (원주율: 3.1)</p>`+figThread(l,r),
  answer:`${N(ar)} cm²`,
  solution:`<ol><li>점 ㄱ을 지나는 모선을 따라 옆면을 잘라 펼치면 반지름이 ${l} cm인 부채꼴이 되고, 점 ㄱ은 부채꼴의 양 끝 두 곳에 나타납니다.</li>`
  +`<li>부채꼴의 호의 길이는 밑면의 둘레와 같으므로 반지름이 ${l} cm인 원 둘레의 ${r}÷${l}=${ff(1,4)}이고, 중심각은 360°×${ff(1,4)}=90°입니다.</li>`
  +`<li>가장 짧은 실은 펼친 그림에서 양 끝의 두 점 ㄱ을 잇는 선분이므로, 실의 아랫부분은 부채꼴에서 두 변이 ${l} cm인 직각삼각형을 뺀 부분입니다.</li>`
  +`<li>부채꼴의 넓이는 ${l}×${l}×3.1×${ff(1,4)}=${N(sec)} (cm²), 직각삼각형의 넓이는 ${l}×${l}÷2=${tri} (cm²)입니다.</li>`
  +`<li>실의 아랫부분의 넓이는 ${N(sec)}−${tri}=${N(ar)} (cm²)입니다.</li></ol>`};}

// ---------- Mission 6: 높이가 같은 두 모자 겹쳐 쓰기 ----------
function figCaps(H,R,r){const t=H*(R-r)/R,s=165/(H+t),Hp=H*s,k=0.26,base=Hp+(t*s)+24;
 const yb=base,x1=14+R*s,x2=x1+R*s+30+r*s,dx=x2+r*s+50;
 let body=`<line x1="6" y1="${p1(yb-Hp)}" x2="${p1(dx+6)}" y2="${p1(yb-Hp)}" style="${DIM}"/><line x1="6" y1="${p1(yb)}" x2="${p1(dx+6)}" y2="${p1(yb)}" style="${DIM}"/>`
  +upCone(x1,yb,Hp,R*s,null,k)+upCone(x2,yb,Hp,r*s,null,k)
  +ln(x1,yb,x1+R*s,yb,DIM)+dot(x1,yb)+dim(x1,yb,x1+R*s,yb,R+' cm',-1,7)+ln(x2,yb,x2+r*s,yb,DIM)+dot(x2,yb)+dim(x2,yb,x2+r*s,yb,r+' cm',-1,7)
  +tx(x1,yb-Hp*0.45,'가',null,14)+tx(x2,yb-Hp*0.45,'나',null,14)+dim(dx,yb-Hp,dx,yb,H+' cm',-1,8);
 // 겹쳐 쓴 모습
 const x3=dx+56+R*s,ts=t*s,Rx=R*s,rx=r*s;
 const gA=[x3,yb-Hp],gL=[x3-Rx,yb],gR=[x3+Rx,yb],cL=[x3-rx,yb-ts],cR=[x3+rx,yb-ts];
 body+=poly(eArc([x3,yb],[Rx,0],[0,Rx*k],0,Math.PI),'fill:none;'+ST)+poly(eArc([x3,yb],[Rx,0],[0,Rx*k],Math.PI,2*Math.PI),HID)
  +ln(gL[0],gL[1],cL[0],cL[1])+ln(gR[0],gR[1],cR[0],cR[1])+ln(cL[0],cL[1],gA[0],gA[1],HID)+ln(cR[0],cR[1],gA[0],gA[1],HID)
  +upCone(x3,yb-ts,Hp,rx,null,k);
 return svg(x3+Rx+12,yb+R*s*k+40,body,'높이가 같은 두 모자와 겹쳐 쓴 모습');}
function itemCaps(P){const {H,R,r}=P,step=H/R,t=(R-r)*step;
 return {prompt:`<p>다음에서 왼쪽 그림과 같이 높이는 같고 밑면의 반지름의 길이는 다른 원뿔 모양의 종이 모자를 2개 만들었습니다. 오른쪽 그림과 같이 가 모자 위에 나 모자를 씌웠을 때의 높이는 몇 cm인지 구하세요. (단, 종이의 두께는 무시합니다.)</p>`+figCaps(H,R,r),
  answer:`${N(t+H)} cm`,
  solution:`<ol><li>나 모자는 가 모자보다 밑면이 좁으므로, 나 모자의 밑면 테두리가 가 모자의 옆면에 걸립니다. 그곳에서 가 모자의 반지름은 ${r} cm입니다.</li>`
  +`<li>가 모자는 높이 ${H} cm를 올라가는 동안 반지름이 ${R} cm 줄어들므로, ${N(step)} cm 올라갈 때마다 반지름이 1 cm씩 줄어듭니다.</li>`
  +`<li>반지름이 ${R} cm에서 ${r} cm로 ${R-r} cm 줄어드는 곳의 높이는 ${N(step)}×${R-r}=${N(t)} (cm)이므로 나 모자의 밑면은 바닥에서 ${N(t)} cm 높이에 있습니다.</li>`
  +`<li>전체 높이는 ${N(t)}+${H}=${N(t+H)} (cm)입니다.</li></ol>`};}

// ---------- 풀 ----------
const HATS=[[{h:60,r:20},{h:40,r:40},{h:60,r:30}],[{h:32,r:32},{h:48,r:16},{h:48,r:24}],[{h:54,r:27},{h:54,r:18},{h:36,r:36}]];
const POOLS={
 '6-2-u6-e2-exploration-1':{key:'source62U6E2Exploration1',f:itemExplore,answerAssumption:'밑면의 반지름을 나타낸 점선은 철사가 아니다.',ps:[{r:8,l:8},{r:5,l:13},{r:9,l:15}]},
 '6-2-u6-e2-example-1':{key:'source62U6E2Example1',f:itemAngle,ps:[{l:10,r:2.5,fn:1,fd:4},{l:12,r:4,fn:1,fd:3},{l:15,r:2.5,fn:1,fd:6}]},
 '6-2-u6-e2-example-2':{key:'source62U6E2Example2',f:itemRoll,ps:[{r:3,l:10,n:3,fn:9,fd:10},{r:2,l:7,n:3,fn:6,fd:7},{r:4,l:13,n:3,fn:12,fd:13}]},
 '6-2-u6-e2-example-3':{key:'source62U6E2Example3',f:itemShort,ps:[{l:6,d:4},{l:9,d:6},{l:12,d:8}]},
 '6-2-u6-e2-example-4-1':{key:'source62U6E2Example41',f:hs=>itemHats(hs,'lo'),ps:HATS},
 '6-2-u6-e2-example-4-2':{key:'source62U6E2Example42',f:hs=>itemHats(hs,'hi'),ps:HATS},
 '6-2-u6-e2-mission-1':{key:'source62U6E2Mission1',f:itemPaint,ps:[{c:62.8,n:3},{c:31.4,n:4},{c:37.68,n:3}]},
 '6-2-u6-e2-mission-2':{key:'source62U6E2Mission2',f:itemWire2,ps:[{r:11,l:9},{r:8,l:10},{r:5,l:13}]},
 '6-2-u6-e2-mission-3':{key:'source62U6E2Mission3',f:itemNet,ps:[{l:8,r:2,fn:1,fd:4},{l:9,r:3,fn:1,fd:3},{l:10,r:4,fn:2,fd:5}]},
 '6-2-u6-e2-mission-4':{key:'source62U6E2Mission4',f:itemCut,ps:[{R:8},{R:6},{R:10}]},
 '6-2-u6-e2-mission-5':{key:'source62U6E2Mission5',f:itemThread,ps:[{l:12,r:3},{l:8,r:2},{l:16,r:4}]},
 '6-2-u6-e2-mission-6':{key:'source62U6E2Mission6',f:itemCaps,ps:[{H:15,R:5,r:3},{H:12,R:6,r:4},{H:20,R:5,r:3}]},
};
const ITEMS={};
Object.keys(POOLS).forEach(id=>{const P=POOLS[id];ITEMS[id]={key:P.key,resultContract:P.resultContract||'single-value',answerVisualRequired:false,
 ...(P.answerAssumption?{answerAssumption:P.answerAssumption}:{}),pool:P.ps.map(p=>P.f(p))};});

function build(id,variant){const it=ITEMS[id],i=((variant|0)%it.pool.length+it.pool.length)%it.pool.length,p=it.pool[i];
 return {prompt:wrap(id,i,p.prompt),answer:p.answer,solution:wrap(id,i,p.solution),...(p.answerVisual?{answerVisual:p.answerVisual,answerKeyVisual:true}:{}),
  automaticGrading:false,resultContract:it.resultContract||'single-value',sourceItemId:id,generator:it.key,generationMode:'fixed-verified-pool',
  verifiedPoolIndex:i,variant:i,verifiedVariantCount:it.pool.length,verifiedVariantTarget:3,sourceStructurePreserved:true,sourceExact:false,
  publisherAnswerVerified:false,officialAnswerVerified:false,answerVisualRequired:!!it.answerVisualRequired,...(it.answerAssumption?{answerAssumption:it.answerAssumption}:{})};}
function install(target){const api=target&&target.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;
 const flag='__orig_'+GROUP.replace(/-/g,'_');if(api[flag])return true;
 const pk=api.generatorKey.bind(api),pg_=api.generate.bind(api),keys=new Set(Object.values(ITEMS).map(x=>x.key));
 const owns=t=>t&&(ITEMS[t.sourceItemId]||keys.has(t.generatorKey));
 const ok=t=>{const it=t&&ITEMS[t.sourceItemId];return !!it&&t.id===t.sourceItemId&&t.generatorKey===it.key&&t.reviewLocked===false&&t.sourceVerified===true;};
 api.generatorKey=function(t){return owns(t)?(ok(t)?ITEMS[t.sourceItemId].key:''):pk(t);};
 api.generate=function(t,rank,difficulty,seed,variant){return owns(t)?(ok(t)?build(t.sourceItemId,variant===undefined?0:variant):null):pg_(t,rank,difficulty,seed,variant);};
 if(Array.isArray(api.names))keys.forEach(k=>{if(!api.names.includes(k))api.names.push(k);});
 Object.defineProperty(api,flag,{value:true});return true;}
const exported=Object.freeze({GROUP,ITEMS,build,install});
root['HSE_ORIG_'+GROUP.replace(/-/g,'_')]=exported;install(root);
})(typeof window!=='undefined'?window:globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 6-2 6단원 개념탐구 4 (원기둥과 원뿔의 겉넓이) 원문 구조 유형. 각 문항은 같은 구조·다른 수의 검증된 3문항 풀입니다.
(function(root){'use strict';
const GROUP='6-2-u6-e4';
const ff=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`; // 분수
const mx=(w,n,d)=>`<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n,d)}</span>`; // 대분수
const wrap=(id,i,body)=>`<div class="source6-original" data-source-item-id="${id}" data-pool-index="${i}">${body}</div>`;
const ol=a=>'<ol>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ol>';
const P=a=>a.map(x=>x.startsWith('<')?x:'<p>'+x+'</p>').join('');
const n2=v=>String(Math.round(v*100)/100); // 계산값 표기 (소수 둘째 자리까지 정확한 값만 사용)
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fr=(a,b)=>{const g=gcd(a,b);return ff(a/g,b/g);};

// ---------- 그림 도우미 ----------
const S='stroke:#222;stroke-width:1.4px';
const THIN='stroke:#222;stroke-width:1.1px';
const HID='fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:4 3';
const DIM='fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3';
const C1='#f1f1f1',C2='#dcdcdc',C3='#c4c4c4',C4='#8f8f8f';
const f=v=>{const s=(Math.round(v*10)/10).toFixed(1);return s.endsWith('.0')?s.slice(0,-2):s;};
const svg=(w,h,label,body)=>`<svg viewBox="0 0 ${w} ${f(h)}" style="width:100%;max-width:360px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const T=(x,y,t,a,sz)=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${a||'middle'}" font-size="${sz||13}" fill="#222" style="font-family:inherit">${t}</text>`;
const line=(x1,y1,x2,y2,st)=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" style="${st||S}"/>`;
const dot=(x,y)=>`<circle cx="${f(x)}" cy="${f(y)}" r="2.4" style="fill:#222"/>`;
const rad=d=>d*Math.PI/180;
// 타원 위의 점: 각 a(도)에서 sin이 양수이면 화면 아래(앞쪽)
const E=(cx,cy,rx,ry,a)=>[cx+rx*Math.cos(rad(a)),cy+ry*Math.sin(rad(a))];
function arcPts(cx,cy,rx,ry,a0,a1){const n=Math.max(2,Math.ceil(Math.abs(a1-a0)/3)),o=[];for(let i=0;i<=n;i++)o.push(E(cx,cy,rx,ry,a0+(a1-a0)*i/n));return o;}
const seg=(pts,mv)=>pts.map((p,i)=>(i===0&&mv?'M':'L')+f(p[0])+' '+f(p[1])).join('');
const arcPath=(cx,cy,rx,ry,a0,a1,st)=>`<path d="${seg(arcPts(cx,cy,rx,ry,a0,a1),true)}" style="${st}"/>`;
const ell=(cx,cy,rx,ry,st)=>`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" style="${st}"/>`;
const poly=(ps,st)=>`<polygon points="${ps.map(p=>f(p[0])+','+f(p[1])).join(' ')}" style="${st}"/>`;
// 점선 치수 호: (x1,y1)-(x2,y2) 선분 옆으로 b만큼 휘게, 글자는 휜 쪽 바깥에
function dim(x1,y1,x2,y2,b,t,lab){const mx=(x1+x2)/2,my=(y1+y2)/2,dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L;
 const qx=mx+nx*b*2,qy=my+ny*b*2,sg=b<0?-1:1,sx=nx*sg,sy=ny*sg,o=Math.abs(b)+((lab&&lab.off)||5);
 const lx=(lab&&lab.x!==undefined)?lab.x:mx+sx*o,ly=(lab&&lab.y!==undefined)?lab.y:my+sy*o;
 const anc=(lab&&lab.a)||(sx>0.45?'start':sx<-0.45?'end':'middle');const ty=(lab&&lab.y!==undefined)?ly:ly+(sy>0.45?10:sy<-0.45?-2:4.5);
 return `<path d="M${f(x1)} ${f(y1)}Q${f(qx)} ${f(qy)} ${f(x2)} ${f(y2)}" style="${DIM}"/>`+T(lx,ty,t,anc);}
function rmark(V,A,B,s){const u=[(A[0]-V[0]),(A[1]-V[1])],v=[(B[0]-V[0]),(B[1]-V[1])],lu=Math.hypot(...u),lv=Math.hypot(...v);
 const p1=[V[0]+u[0]/lu*s,V[1]+u[1]/lu*s],p3=[V[0]+v[0]/lv*s,V[1]+v[1]/lv*s],p2=[p1[0]+v[0]/lv*s,p1[1]+v[1]/lv*s];
 return `<path d="M${f(p1[0])} ${f(p1[1])}L${f(p2[0])} ${f(p2[1])}L${f(p3[0])} ${f(p3[1])}" style="fill:none;stroke:#222;stroke-width:1px"/>`;}
// 세운 원기둥 몸통(옆면 + 앞쪽 아래 테두리)
const body=(cx,yt,yb,rx,ry,fill)=>`<path d="M${f(cx-rx)} ${f(yt)}L${f(cx-rx)} ${f(yb)}${seg(arcPts(cx,yb,rx,ry,180,0),false)}L${f(cx+rx)} ${f(yt)}${seg(arcPts(cx,yt,rx,ry,0,180),false)}Z" style="fill:${fill};${S}"/>`;

// 개념탐구: 원기둥에 꼭 맞는 구
function sphereSvg(r){const cx=180,R=70,ry=20,yt=24,yb=164,cy=94;
 let b=body(cx,yt,yb,R,ry,C1)+arcPath(cx,yb,R,ry,180,360,HID);
 b+=`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:#cfcfcf;fill-opacity:.75;${THIN}"/>`;
 b+=arcPath(cx,cy,R,ry,0,180,HID)+arcPath(cx,cy,R,ry,180,360,HID);
 b+=ell(cx,yt,R,ry,'fill:#f7f7f7;fill-opacity:.55;'+S);
 b+=line(cx,cy,cx+R,cy,THIN)+dot(cx,cy)+dim(cx,cy,cx+R,cy,-11,r+' cm',{off:9});
 return svg(360,yb+ry+8,`반지름이 ${r} cm인 구가 원기둥에 꼭 맞게 들어 있는 그림`,b);}

// 예제 1: 원기둥 3개 쌓기
function stackSvg(ds,h){const s=Math.min(220/ds[2],210/(3*h)),hp=h*s,cx=180,k=0.3;const rs=ds.map(d=>d*s/2);
 const y0=10+rs[0]*k;let b='',hid='';
 for(let i=2;i>=0;i--){const rx=rs[i],ry=rx*k,yt=y0+i*hp,yb=yt+hp;
  b+=body(cx,yt,yb,rx,ry,[C1,C2,C3][i])+ell(cx,yt,rx,ry,'fill:#f7f7f7;'+S);
  hid+=arcPath(cx,yb,rx,ry,180,360,HID);}
 const yb=y0+3*hp;return svg(360,yb+rs[2]*k+10,`밑면의 지름이 ${ds.join(' cm, ')} cm인 원기둥 3개를 큰 것부터 쌓은 그림`,b+hid);}

// 예제 2: 직각삼각형을 θ°만큼 돌린 입체
function coneSvg(r,a,l,th){const s=Math.min(190/a,120/r),cx=180,R=r*s,ry=R*0.32,Ay=22,By=Ay+a*s;
 const Pb=ph=>[cx+R*Math.cos(rad(ph)),By-ry*Math.sin(rad(ph))];const D=Pb(90-th/2),L=Pb(90+th/2),A=[cx,Ay],B=[cx,By];
 const back=[];const n=40;for(let i=0;i<=n;i++)back.push(Pb(90-th/2+th*i/n));
 let b=`<path d="M${f(cx)} ${f(Ay)}${seg(back,false)}Z" style="fill:${C1};stroke:none"/>`;
 b+=poly([A,B,D],`fill:${C2};${S}`)+poly([A,B,L],`fill:${C3};${S}`);
 b+=`<path d="${seg(back,true)}" style="${HID}"/>`+rmark(B,A,D,9);
 b+=T(cx,Ay-6,'ㄱ','middle',15)+T(cx,By+19,'ㄴ','middle',15)+T(D[0]+8,D[1]+5,'ㄷ','start',15)+T(L[0]-8,L[1]+5,'ㄹ','end',15);
 b+=dim(A[0],A[1],D[0],D[1],-14,l+' cm');
 b+=dim(B[0],B[1],D[0],D[1],8,r+' cm',{off:4});
 const ly=Ay+0.66*(By-Ay);b+=`<path d="M${f(cx)} ${f(Ay)}Q${f(cx-14)} ${f((Ay+By)/2)} ${f(cx)} ${f(By)}" style="${DIM}"/>`+T(cx-10,ly,a+' cm','end');
 return svg(360,By+28,`직각삼각형 ㄱㄴㄷ을 변 ㄱㄴ을 축으로 ${th}도 돌린 입체도형`,b);}

// 예제 3: 구멍 하나는 뚫고 하나는 판 원기둥
// 글자 뒤에 흰 테두리를 둘러 점선 위에서도 읽히게 한다.
const TL=(x,y,t,a,sz)=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${a||'middle'}" font-size="${sz||12}" fill="#222" style="font-family:inherit;paint-order:stroke;stroke:#fff;stroke-width:3px;stroke-linejoin:round">${t}</text>`;
function holesSvg(R,H,r1,r2,d){const s=Math.min(170/H,150/(2*R)),cx=180,k=0.3,rx=R*s,ry=rx*k,yt=34+ry,yb=yt+H*s;
 const x1=cx-(R-r1-1)*s,x2=cx+(R-r2-1)*s,a1=r1*s,a2=r2*s,yd=yt+d*s;
 let b=body(cx,yt,yb,rx,ry,C2)+ell(cx,yt,rx,ry,'fill:#f4f4f4;'+S);
 b+=ell(x1,yt,a1,a1*k,`fill:${C4};${S}`)+ell(x2,yt,a2,a2*k,`fill:${C3};${S}`);
 b+=line(x1-a1,yt,x1-a1,yb,HID)+line(x1+a1,yt,x1+a1,yb,HID)+ell(x1,yb,a1,a1*k,HID);
 b+=line(x2-a2,yt,x2-a2,yd,HID)+line(x2+a2,yt,x2+a2,yd,HID)+ell(x2,yd,a2,a2*k,HID);
 b+=arcPath(cx,yb,rx,ry,180,360,HID);
 b+=dim(cx-rx,yt,cx-rx,yb,14,H+' cm');
 b+=line(x2+a2,yd,cx+rx+16,yd,'stroke:#55524d;stroke-width:1px;stroke-dasharray:2 3')+line(cx+rx,yt,cx+rx+16,yt,'stroke:#55524d;stroke-width:1px;stroke-dasharray:2 3');
 b+=dim(cx+rx+12,yt,cx+rx+12,yd,-10,d+' cm');
 // 원본 그림처럼 두 구멍과 큰 원기둥의 반지름을 그림에 적는다.
 const LEAD='stroke:#55524d;stroke-width:0.9px';
 b+=line(x1,yt,x1+a1,yt,THIN)+dot(x1,yt)+line(x1+a1/2,yt,x1-a1-4,yt-ry-6,LEAD)+TL(x1-a1-6,yt-ry-9,r1+' cm','end');
 b+=line(x2,yt,x2+a2,yt,THIN)+dot(x2,yt)+line(x2+a2/2,yt,cx+rx+2,yt-ry-6,LEAD)+TL(cx+rx+4,yt-ry-9,r2+' cm','start');
 b+=line(cx,yb,cx+rx,yb,THIN)+dot(cx,yb)+TL(cx+rx/2,yb-6,R+' cm');
 return svg(360,yb+ry+10,'큰 원기둥에 작은 원기둥 구멍 두 개가 있는 그림',b);}

// 예제 4: 통나무를 n번 자르기
function logSvg(r,n){const h=(n-1)*r,s=Math.min(250/h,70/r),R=r*s,ex=R*0.3,x0=80,x1=x0+h*s,cy=14+R;
 let b=`<path d="M${f(x0)} ${f(cy-R)}L${f(x1)} ${f(cy-R)}${seg(arcPts(x1,cy,ex,R,-90,90),false)}L${f(x0)} ${f(cy+R)}Z" style="fill:${C3};${S}"/>`;
 for(let i=1;i<=n;i++){const xi=x0+h*s*i/(n+1);b+=arcPath(xi,cy,ex,R,-90,90,'fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:5 3');}
 b+=ell(x0,cy,ex,R,'fill:#eeeeee;'+S)+line(x0,cy,x0,cy-R,THIN)+dot(x0,cy);
 b+=dim(x0,cy,x0,cy-R,-(ex+12),r+' cm');
 return svg(360,cy+R+12,`밑면의 반지름이 ${r} cm인 통나무와 자를 자리 ${n}곳`,b);}

// Mission 1: 직사각형
function rectSvg(w,t){const s=Math.min(190/w,170/t),W=w*s,Hh=t*s,x0=(360-W)/2-14,y0=12;
 let b=`<rect x="${f(x0)}" y="${f(y0)}" width="${f(W)}" height="${f(Hh)}" style="fill:${C2};${S}"/>`;
 b+=dim(x0+W,y0,x0+W,y0+Hh,-14,t+' cm')+dim(x0,y0+Hh,x0+W,y0+Hh,12,w+' cm');
 return svg(360,y0+Hh+40,`가로 ${w} cm, 세로 ${t} cm인 직사각형`,b);}

// Mission 2: 원기둥의 1/3을 잘라 낸 입체
function wedgeSvg(R,H){const s=Math.min(110/R,150/H),cx=180,rx=R*s,ry=rx*0.38,yt=16+ry,yb=yt+H*s,Ct=[cx,yt],Cb=[cx,yb];
 const Pt=a=>E(cx,yt,rx,ry,a),Pb=a=>E(cx,yb,rx,ry,a);
 let b=arcPath(cx,yb,rx,ry,180,360,HID);
 b+=`<path d="${seg(arcPts(cx,yt,rx,ry,0,30),true)}${seg(arcPts(cx,yb,rx,ry,30,0),false)}Z" style="fill:${C2};${S}"/>`;
 b+=`<path d="${seg(arcPts(cx,yt,rx,ry,150,180),true)}${seg(arcPts(cx,yb,rx,ry,180,150),false)}Z" style="fill:${C2};${S}"/>`;
 b+=poly([Ct,Pt(30),Pb(30),Cb],`fill:${C3};${S}`)+poly([Ct,Pt(150),Pb(150),Cb],`fill:${C4};${S}`);
 b+=`<path d="M${f(cx)} ${f(yt)}${seg(arcPts(cx,yt,rx,ry,150,390),false)}Z" style="fill:#f2f2f2;${S}"/>`;
 const Q=Pt(200);b+=line(cx,yt,Q[0],Q[1],THIN)+dot(cx,yt)+dim(cx,yt,Q[0],Q[1],9,R+' cm',{off:3});
 b+=dim(cx+rx,yt,cx+rx,yb,-14,H+' cm');
 b+=`<path d="${seg(arcPts(cx,yb,30,30*0.38,30,150),true)}" style="fill:none;stroke:#222;stroke-width:1px"/>`+T(cx,yb+30*0.38+17,'120°');
 return svg(360,yb+ry+12,'원기둥에서 중심각 120도만큼을 잘라 낸 입체도형',b);}

// Mission 3: 반원기둥에 반원기둥 홈 4개
function grooveSvg(R,Lh,dd){const s=200/(2*R),Rs=R*s,rho=dd*s/2,x0=30,dx=Lh*s*0.5,dy=-Lh*s*0.32,yb=12+Rs-dy,cxf=x0+Rs;
 const dl=Math.hypot(dx,dy),nx=dy/dl,ny=-dx/dl; // 왼쪽 위 접점 방향
 let aT=Math.atan2(ny,nx)*180/Math.PI;if(aT<180)aT+=360;
 const frontArc=(a0,a1,ox,oy)=>arcPts(cxf+ox,yb+oy,Rs,Rs,a0,a1);
 let b=`<path d="${seg(frontArc(aT,360,0,0),true)}${seg(frontArc(360,aT,dx,dy),false)}Z" style="fill:${C2};${S}"/>`;
 let hid=`<path d="${seg(frontArc(180,aT,dx,dy),true)}" style="${HID}"/>`;
 for(let k=0;k<4;k++){const c=x0+(2*k+1)*rho;hid+=arcPath(c+dx,yb+dy,rho,rho,180,360,HID)+line(c,yb-rho,c+dx,yb-rho+dy,HID);}
 let fp=`M${f(x0)} ${f(yb)}${seg(frontArc(180,360,0,0),false)}`;
 for(let k=3;k>=0;k--){const c=x0+(2*k+1)*rho;fp+=seg(arcPts(c,yb,rho,rho,360,180),false);}
 b+=hid+`<path d="${fp}Z" style="fill:${C1};${S}"/>`+line(x0+2*Rs,yb,x0+2*Rs+dx,yb+dy,S);
 for(let k=0;k<4;k++)b+=dim(x0+2*k*rho,yb,x0+2*(k+1)*rho,yb,9,dd+' cm');
 b+=dim(x0+2*Rs,yb,x0+2*Rs+dx,yb+dy,12,Lh+' cm');
 return svg(360,yb+34,`반지름 ${R} cm인 반원기둥에서 지름 ${dd} cm인 반원기둥 4개를 잘라 낸 입체도형`,b);}

// Mission 4: 밑면에 수직인 평면으로 자른 원기둥
function chordSvg(R,H,c,h2){const s=Math.min(125/R,95/H),cx=170,rx=R*s,ry=rx*0.5,yt=14+ry,yb=yt+H*s;
 const Pt=a=>E(cx,yt,rx,ry,a),Pb=a=>E(cx,yb,rx,ry,a),M=[cx,yt+ry/2];
 let b=arcPath(cx,yb,rx,ry,180,360,HID);
 b+=`<path d="${seg(arcPts(cx,yt,rx,ry,0,30),true)}${seg(arcPts(cx,yb,rx,ry,30,0),false)}Z" style="fill:${C2};${S}"/>`;
 b+=`<path d="${seg(arcPts(cx,yt,rx,ry,150,180),true)}${seg(arcPts(cx,yb,rx,ry,180,150),false)}Z" style="fill:${C2};${S}"/>`;
 b+=poly([Pt(30),Pt(150),Pb(150),Pb(30)],`fill:${C3};${S}`);
 b+=`<path d="${seg(arcPts(cx,yt,rx,ry,150,390),true)}Z" style="fill:#f2f2f2;${S}"/>`;
 const A=Pt(30);b+=line(cx,yt,A[0],A[1],THIN)+line(cx,yt,M[0],M[1],THIN)+dot(cx,yt)+rmark(M,[cx,yt],A,7);
 b+=dim(cx,yt,A[0],A[1],-10,R+' cm',{off:2});
 b+=dim(cx,yt,M[0],M[1],13,h2+' cm',{off:3});
 const aa=Math.atan2(A[1]-yt,A[0]-cx)*180/Math.PI;b+=arcPath(cx,yt,15,15,aa,90,'fill:none;stroke:#222;stroke-width:1px');
 const bis=rad((aa+90)/2);b+=T(cx+27*Math.cos(bis)+2,yt+27*Math.sin(bis)+5,'60°','start',12);
 const B1=Pb(150),B2=Pb(30);b+=dim(B1[0],B1[1],B2[0],B2[1],10,c+' cm');
 b+=dim(cx+rx,yt,cx+rx,yb,-12,H+' cm');
 return svg(360,yb+ry+12,`밑면의 반지름이 ${R} cm인 원기둥을 밑면에 수직으로 자른 입체도형`,b);}

// Mission 5: 원기둥 3개를 차례로 파낸 입체
function digSvg(D,H,L){const s=Math.min(200/D,160/H),cx=180,k=0.3,rx=D*s/2,ry=rx*k,yt=14+ry,yb=yt+H*s;
 let b=body(cx,yt,yb,rx,ry,C2)+ell(cx,yt,rx,ry,'fill:#f4f4f4;'+S)+arcPath(cx,yb,rx,ry,180,360,HID);
 b+=ell(cx,yt,L[0][0]*s/2,L[0][0]*s/2*k,`fill:${C4};${S}`);let y=yt;
 L.forEach(([d,h],i)=>{const a=d*s/2,y2=y+h*s;if(i>0)b+=ell(cx,y,a,a*k,HID);b+=line(cx-a,y,cx-a,y2,HID)+line(cx+a,y,cx+a,y2,HID)+ell(cx,y2,a,a*k,HID);y=y2;});
 // 원본 그림처럼 파낸 원기둥마다 밑면의 지름(왼쪽)과 높이(오른쪽)를 적는다.
 y=yt;L.forEach(([d,h])=>{const a=d*s/2,y2=y+h*s;b+=line(cx-a,y,cx+a,y,'stroke:#222;stroke-width:0.9px;stroke-dasharray:2 2')+TL(cx-a-6,y+4,d+' cm','end',11)+TL(cx+a+6,(y+y2)/2+4,h+' cm','start',11);y=y2;});
 b+=dim(cx+rx,yt,cx+rx,yb,-14,H+' cm');
 return svg(360,yb+ry+10,'원기둥 가운데를 지름이 점점 작은 원기둥 3개로 차례로 파낸 그림',b);}

// Mission 6: 원기둥
function cylSvg(r,h){const s=Math.min(170/h,60/r),cx=170,rx=r*s,ry=rx*0.3,yt=34,yb=yt+h*s;
 let b=body(cx,yt,yb,rx,ry,C3)+ell(cx,yt,rx,ry,'fill:#efefef;'+S)+arcPath(cx,yb,rx,ry,180,360,HID);
 b+=line(cx,yt,cx+rx,yt,THIN)+dot(cx,yt)+dim(cx,yt,cx+rx,yt,-Math.max(6,rx*0.22),r+' cm',{a:'start',x:cx+rx+6,y:yt-12});
 b+=dim(cx+rx,yt,cx+rx,yb,-14,h+' cm');
 return svg(360,yb+ry+10,`밑면의 반지름이 ${r} cm, 높이가 ${h} cm인 원기둥`,b);}

// ---------- 문항 ----------
const ITEMS={
 '6-2-u6-e4-exploration-1':{key:'source62U6E4Exploration1',resultContract:'single-value',answerVisualRequired:false,pool:[4,5,6].map(r=>{
   const A=r*r*3.1,C=2*r*3.1,L=C*2*r,t=2*A+L;return {
   prompt:P([`그림은 원기둥에 구를 꼭 맞게 넣은 것입니다. 구의 반지름이 ${r} cm라면 원기둥의 전개도의 넓이는 몇 cm²인지 구하세요. (원주율: 3.1)`,sphereSvg(r)]),
   answer:n2(t)+' cm²',
   solution:ol([`구가 꼭 맞게 들어가므로 원기둥의 밑면의 반지름은 구의 반지름과 같은 ${r} cm이고, 원기둥의 높이는 구의 지름과 같은 ${r} × 2 = ${2*r} (cm)입니다.`,
    `밑면 한 개의 넓이는 ${r} × ${r} × 3.1 = ${n2(A)} (cm²)이므로 두 밑면의 넓이는 ${n2(A)} × 2 = ${n2(2*A)} (cm²)입니다.`,
    `옆면은 가로가 밑면의 둘레 ${r} × 2 × 3.1 = ${n2(C)} (cm), 세로가 ${2*r} cm인 직사각형이므로 넓이는 ${n2(C)} × ${2*r} = ${n2(L)} (cm²)입니다.`,
    `전개도의 넓이는 ${n2(2*A)} + ${n2(L)} = ${n2(t)} (cm²)입니다.`])};})},
 '6-2-u6-e4-example-1':{key:'source62U6E4Example1',resultContract:'single-value',answerVisualRequired:false,pool:[[[2,4,6],4],[[4,6,10],5],[[2,6,8],3]].map(([ds,h])=>{
   const rB=ds[2]/2,top=rB*rB*3.1*2,sides=ds.map(d=>d*3.1*h),side=sides.reduce((x,y)=>x+y,0),t=top+side;return {
   prompt:P([`그림은 밑면의 지름이 각각 ${ds[0]} cm, ${ds[1]} cm, ${ds[2]} cm이고 높이가 모두 ${h} cm인 원기둥 3개를 쌓아 올린 입체도형입니다. 이 입체도형의 겉넓이를 구하세요. (원주율: 3.1)`,stackSvg(ds,h)]),
   answer:n2(t)+' cm²',
   solution:ol([`위에서 내려다보면 각 원기둥의 윗면 중 보이는 부분을 모두 모은 넓이가 가장 큰 원기둥의 밑면 넓이와 같고, 아래에서 보면 가장 큰 원기둥의 밑면이 보입니다.`,
    `그래서 위아래 면의 넓이의 합은 반지름이 ${rB} cm인 원 2개의 넓이로 ${rB} × ${rB} × 3.1 × 2 = ${n2(top)} (cm²)입니다.`,
    `옆면의 넓이는 각각 ${ds[0]} × 3.1 × ${h} = ${n2(sides[0])} (cm²), ${ds[1]} × 3.1 × ${h} = ${n2(sides[1])} (cm²), ${ds[2]} × 3.1 × ${h} = ${n2(sides[2])} (cm²)이므로 합은 ${n2(side)} cm²입니다.`,
    `겉넓이는 ${n2(top)} + ${n2(side)} = ${n2(t)} (cm²)입니다.`])};})},
 '6-2-u6-e4-example-2':{key:'source62U6E4Example2',resultContract:'single-value',answerVisualRequired:false,pool:[[5,12,13,168],[6,8,10,150],[8,15,17,135]].map(([r,a,l,th])=>{
   const base=r*r*3*th/360,whole=r*l*3,lat=whole*th/360,tri=a*r/2,t=base+lat+2*tri;return {
   prompt:P([`그림은 직각삼각형을 변 ㄱㄴ을 회전축으로 ${th}° 회전하여 만든 입체도형입니다. 이 입체도형의 겉넓이를 구하세요. (원주율: 3)`,coneSvg(r,a,l,th)]),
   answer:n2(t)+' cm²',
   solution:ol([`이 입체도형의 겉면은 밑면(중심각이 ${th}°인 부채꼴), 굽은 옆면, 삼각형 ㄱㄴㄷ과 삼각형 ㄱㄴㄹ로 이루어져 있습니다. 돌린 각도는 한 바퀴의 ${fr(th,360)}입니다.`,
    `밑면의 넓이는 ${r} × ${r} × 3 × ${fr(th,360)} = ${n2(base)} (cm²)입니다.`,
    `한 바퀴 돌린 원뿔의 옆면을 펼치면 반지름이 ${l} cm인 원의 일부이고, 그 호의 길이(밑면의 둘레)는 반지름 ${l} cm인 원의 둘레의 ${fr(r,l)}입니다. 그래서 원뿔 전체의 옆면 넓이는 ${l} × ${l} × 3 × ${fr(r,l)} = ${n2(whole)} (cm²)입니다.`,
    `굽은 옆면은 그중 ${fr(th,360)}이므로 ${n2(whole)} × ${fr(th,360)} = ${n2(lat)} (cm²)입니다.`,
    `삼각형 두 개의 넓이는 ${r} × ${a} ÷ 2 × 2 = ${n2(2*tri)} (cm²)입니다.`,
    `겉넓이는 ${n2(base)} + ${n2(lat)} + ${n2(2*tri)} = ${n2(t)} (cm²)입니다.`])};})},
 '6-2-u6-e4-example-3':{key:'source62U6E4Example3',resultContract:'single-value',answerVisualRequired:false,pool:[[9,25,2,4,17],[10,20,3,4,12],[8,15,2,3,10]].map(([R,H,r1,r2,d])=>{
   const bases=(R*R*3.1-r1*r1*3.1)*2,s1=R*2*3.1*H,s2=r1*2*3.1*H,s3=r2*2*3.1*d,t=bases+s1+s2+s3;return {
   prompt:P([`다음 입체도형은 큰 원기둥에서 작은 원기둥 2개를 뺀 것입니다. 이 입체도형의 겉넓이를 구하세요. (원주율: 3.1)`,holesSvg(R,H,r1,r2,d)]),
   answer:n2(t)+' cm²',
   solution:ol([`풀이 기준: 그림의 수는 큰 원기둥의 밑면의 반지름 ${R} cm, 높이 ${H} cm이고, 밑면의 반지름이 ${r1} cm인 원기둥은 위에서 아래까지 뚫어 냈고 밑면의 반지름이 ${r2} cm인 원기둥은 위에서부터 ${d} cm 깊이만큼 파낸 것으로 봅니다.`,`반지름이 ${r2} cm인 구멍은 윗면에서 빠진 원과 같은 크기의 원이 구멍의 바닥에 생기므로 위아래 면의 넓이는 변하지 않습니다. 반지름이 ${r1} cm인 구멍은 윗면과 아랫면에서 원이 하나씩 빠집니다.`,
    `위아래 면의 넓이는 (${R} × ${R} × 3.1 − ${r1} × ${r1} × 3.1) × 2 = ${n2(bases)} (cm²)입니다.`,
    `큰 원기둥의 옆면의 넓이는 ${R} × 2 × 3.1 × ${H} = ${n2(s1)} (cm²)입니다.`,
    `뚫어 낸 구멍 안쪽의 옆면의 넓이는 ${r1} × 2 × 3.1 × ${H} = ${n2(s2)} (cm²)입니다.`,
    `파낸 구멍 안쪽의 옆면의 넓이는 ${r2} × 2 × 3.1 × ${d} = ${n2(s3)} (cm²)입니다.`,
    `겉넓이는 ${n2(bases)} + ${n2(s1)} + ${n2(s2)} + ${n2(s3)} = ${n2(t)} (cm²)입니다.`])};})},
 '6-2-u6-e4-example-4':{key:'source62U6E4Example4',resultContract:'single-value',answerVisualRequired:false,pool:[[21,5],[14,3],[28,6]].map(([r,n])=>{
   const A=r*r*22/7,N=2*n*A,L=N-2*A,C=r*2*22/7,h=L/C,p=h/(n+1);return {
   prompt:P([`그림과 같이 밑면의 반지름이 ${r} cm인 원기둥 모양의 통나무를 일정한 간격으로 ${n}번 잘랐습니다. 자른 나무 도막 전체의 겉넓이의 합이 처음 통나무의 겉넓이의 2배일 때, 자른 나무 도막 한 개의 높이는 몇 cm인가요? (원주율: ${ff(22,7)})`,logSvg(r,n)]),
   answer:n2(p)+' cm',
   solution:ol([`${n}번 자르면 나무 도막은 ${n+1}개가 되고, 한 번 자를 때마다 밑면과 같은 원이 2개씩 새로 생기므로 새로 생긴 원은 ${n} × 2 = ${2*n}(개)입니다.`,
    `원 한 개의 넓이는 ${r} × ${r} × ${ff(22,7)} = ${n2(A)} (cm²)이므로 새로 생긴 넓이는 ${n2(A)} × ${2*n} = ${n2(N)} (cm²)입니다.`,
    `겉넓이의 합이 처음의 2배가 되었으므로 새로 생긴 넓이 ${n2(N)} cm²는 처음 통나무의 겉넓이와 같습니다. 따라서 처음 통나무의 옆면의 넓이는 ${n2(N)} − ${n2(A)} × 2 = ${n2(L)} (cm²)입니다.`,
    `밑면의 둘레는 ${r} × 2 × ${ff(22,7)} = ${n2(C)} (cm)이므로 통나무의 길이는 ${n2(L)} ÷ ${n2(C)} = ${n2(h)} (cm)입니다.`,
    `나무 도막 한 개의 높이는 ${n2(h)} ÷ ${n+1} = ${n2(p)} (cm)입니다.`])};})},
 '6-2-u6-e4-mission-1':{key:'source62U6E4Mission1',resultContract:'single-value',answerVisualRequired:false,pool:[[11,13],[8,12],[14,17]].map(([w,t])=>{
   const c1=t*2*3,p1=(c1+w)*2,c2=w*2*3,p2=(c2+t)*2,dd=Math.abs(p1-p2);return {
   prompt:P([`그림의 직사각형의 가로와 세로를 기준으로 각각 한 바퀴 돌려 만든 입체도형의 전개도에서 옆면의 둘레의 차를 구하세요. (원주율: 3)`,rectSvg(w,t)]),
   answer:n2(dd)+' cm',
   solution:ol([`가로(${w} cm)를 회전축으로 돌리면 밑면의 반지름이 ${t} cm, 높이가 ${w} cm인 원기둥이 됩니다. 옆면은 가로가 ${t} × 2 × 3 = ${c1} (cm), 세로가 ${w} cm인 직사각형이므로 둘레는 (${c1} + ${w}) × 2 = ${p1} (cm)입니다.`,
    `세로(${t} cm)를 회전축으로 돌리면 밑면의 반지름이 ${w} cm, 높이가 ${t} cm인 원기둥이 됩니다. 옆면은 가로가 ${w} × 2 × 3 = ${c2} (cm), 세로가 ${t} cm인 직사각형이므로 둘레는 (${c2} + ${t}) × 2 = ${p2} (cm)입니다.`,
    `두 옆면의 둘레의 차는 ${Math.max(p1,p2)} − ${Math.min(p1,p2)} = ${dd} (cm)입니다.`])};})},
 '6-2-u6-e4-mission-2':{key:'source62U6E4Mission2',resultContract:'single-value',answerVisualRequired:false,pool:[[9,14],[6,10],[10,8]].map(([R,H])=>{
   const B=R*R*3*2/3*2,Sd=R*2*3*H*2/3,Q=R*H*2,t=B+Sd+Q;return {
   prompt:P([`그림의 입체도형은 원기둥의 ${ff(1,3)}만큼을 잘라 내고 남은 것입니다. 이 입체도형의 겉면에 색종이를 겹치지 않게 빈틈없이 붙이려고 합니다. 필요한 색종이의 넓이는 몇 cm²인지 구하세요. (원주율: 3)`,wedgeSvg(R,H)]),
   answer:n2(t)+' cm²',
   solution:ol([`남은 입체도형은 원기둥의 ${ff(2,3)}이므로 위아래 면은 원의 ${ff(2,3)}만큼인 모양 2개입니다. 넓이는 ${R} × ${R} × 3 × ${ff(2,3)} × 2 = ${n2(B)} (cm²)입니다.`,
    `굽은 옆면은 원기둥 옆면의 ${ff(2,3)}이므로 ${R} × 2 × 3 × ${H} × ${ff(2,3)} = ${n2(Sd)} (cm²)입니다.`,
    `잘라 낸 자리에 생긴 면은 가로 ${R} cm, 세로 ${H} cm인 직사각형 2개이므로 ${R} × ${H} × 2 = ${n2(Q)} (cm²)입니다.`,
    `필요한 색종이의 넓이는 ${n2(B)} + ${n2(Sd)} + ${n2(Q)} = ${n2(t)} (cm²)입니다.`])};})},
 '6-2-u6-e4-mission-3':{key:'source62U6E4Mission3',resultContract:'single-value',answerVisualRequired:false,pool:[[16,25],[12,20],[20,30]].map(([R,L])=>{
   const dd=R/2,r=dd/2,X=R*R*3/2,y=r*r*3/2,Y=y*4,ends=(X-Y)*2,big=R*2*3*L/2,gr=r*2*3*L/2*4,t=ends+big+gr;return {
   prompt:P([`다음 입체도형은 밑면의 반지름이 ${R} cm이고 높이가 ${L} cm인 원기둥의 반에서, 밑면의 지름이 ${dd} cm이고 높이가 ${L} cm인 원기둥의 반을 4번 잘라 낸 것입니다. 이 입체도형의 겉넓이를 구하세요. (원주율: 3)`,grooveSvg(R,L,dd)]),
   answer:n2(t)+' cm²',
   solution:ol([`잘라 낸 작은 반원 4개의 지름의 합은 ${dd} × 4 = ${4*dd} (cm)로 큰 반원의 지름과 같으므로, 바닥에는 평평한 면이 남지 않습니다.`,
    `앞뒤 면 한 개의 넓이는 큰 반원 ${R} × ${R} × 3 ÷ 2 = ${n2(X)} (cm²)에서 작은 반원 4개 ${r} × ${r} × 3 ÷ 2 × 4 = ${n2(Y)} (cm²)를 뺀 ${n2(X-Y)} cm²이므로, 앞뒤 면의 넓이는 ${n2(X-Y)} × 2 = ${n2(ends)} (cm²)입니다.`,
    `큰 반원기둥의 굽은 면의 넓이는 ${R} × 2 × 3 × ${L} ÷ 2 = ${n2(big)} (cm²)입니다.`,
    `잘라 낸 자리에 생긴 작은 반원기둥 4개의 굽은 면의 넓이는 ${r} × 2 × 3 × ${L} ÷ 2 × 4 = ${n2(gr)} (cm²)입니다.`,
    `겉넓이는 ${n2(ends)} + ${n2(big)} + ${n2(gr)} = ${n2(t)} (cm²)입니다.`])};})},
 '6-2-u6-e4-mission-4':{key:'source62U6E4Mission4',resultContract:'single-value',answerVisualRequired:false,pool:[[9,3,'15.6','4.5'],[6,4,'10.4','3'],[12,5,'20.8','6']].map(([R,H,c,h2])=>{
   const Sx=R*R*3.14*2/3,Tr=(+c)*(+h2)/2,B=Sx+Tr,arc=R*2*3.14*2/3,cur=arc*H,rect=(+c)*H,t=2*B+cur+rect;return {
   prompt:P([`그림과 같이 밑면의 반지름이 ${R} cm인 원기둥을 밑면에 수직인 평면으로 잘랐습니다. 남은 입체도형의 겉넓이를 구하세요. (원주율: 3.14)`,chordSvg(R,H,c,h2)]),
   answer:n2(t)+' cm²',
   solution:ol([`밑면의 중심에서 자른 선에 수직으로 그은 선분과 반지름이 이루는 각이 60°이므로, 자른 선의 양 끝과 중심을 이어 만든 각은 60° × 2 = 120°입니다. 따라서 남은 밑면은 중심각이 360° − 120° = 240°인 부채꼴과, 밑변이 ${c} cm이고 높이가 ${h2} cm인 삼각형으로 나뉩니다.`,
    `밑면 한 개의 넓이는 ${R} × ${R} × 3.14 × ${ff(2,3)} + ${c} × ${h2} ÷ 2 = ${n2(Sx)} + ${n2(Tr)} = ${n2(B)} (cm²)이므로 두 밑면의 넓이는 ${n2(B)} × 2 = ${n2(2*B)} (cm²)입니다.`,
    `굽은 옆면은 가로가 ${R} × 2 × 3.14 × ${ff(2,3)} = ${n2(arc)} (cm), 세로가 ${H} cm인 직사각형과 같으므로 넓이는 ${n2(arc)} × ${H} = ${n2(cur)} (cm²)입니다.`,
    `자른 면은 가로 ${c} cm, 세로 ${H} cm인 직사각형이므로 넓이는 ${c} × ${H} = ${n2(rect)} (cm²)입니다.`,
    `겉넓이는 ${n2(2*B)} + ${n2(cur)} + ${n2(rect)} = ${n2(t)} (cm²)입니다.`])};})},
 '6-2-u6-e4-mission-5':{key:'source62U6E4Mission5',resultContract:'single-value',answerVisualRequired:false,pool:[[20,16,[[8,6],[4,4],[2,2]]],[16,12,[[6,5],[4,3],[2,2]]],[24,18,[[10,6],[6,5],[2,3]]]].map(([D,H,L])=>{
   const R=D/2,bases=R*R*3.1*2,side=D*3.1*H,ins=L.map(([d,h])=>d*3.1*h),inS=ins.reduce((x,y)=>x+y,0),t=bases+side+inS;return {
   prompt:P([`밑면의 지름이 ${D} cm, 높이가 ${H} cm인 원기둥에서 밑면의 지름과 높이가 다음 그림과 같은 원기둥 3개를 차례로 이어서 파냈습니다. 이 입체도형의 겉넓이를 구하세요. (원주율: 3.1)`,digSvg(D,H,L)]),
   answer:n2(t)+' cm²',
   solution:ol([`풀이 기준: 그림의 수는 파낸 원기둥이 위에서부터 차례로 밑면의 지름 ${L[0][0]} cm·높이 ${L[0][1]} cm, 지름 ${L[1][0]} cm·높이 ${L[1][1]} cm, 지름 ${L[2][0]} cm·높이 ${L[2][1]} cm인 것으로 봅니다.`,`위에서 내려다보면 파낸 구멍의 바닥과 층계 모양의 면들이 윗면에서 빠진 원을 꼭 채우므로, 위아래로 보이는 면의 넓이는 처음 원기둥의 두 밑면의 넓이와 같습니다.`,
    `두 밑면의 넓이는 ${R} × ${R} × 3.1 × 2 = ${n2(bases)} (cm²)이고, 처음 원기둥의 옆면의 넓이는 ${D} × 3.1 × ${H} = ${n2(side)} (cm²)입니다.`,
    `파낸 원기둥 3개의 옆면의 넓이는 ${L.map(([d,h])=>`${d} × 3.1 × ${h}`).join(' + ')} = ${ins.map(n2).join(' + ')} = ${n2(inS)} (cm²)입니다.`,
    `겉넓이는 ${n2(bases)} + ${n2(side)} + ${n2(inS)} = ${n2(t)} (cm²)입니다.`])};})},
 '6-2-u6-e4-mission-6':{key:'source62U6E4Mission6',resultContract:'single-value',answerVisualRequired:false,pool:[[3,12],[2,10],[4,24]].map(([r,h])=>{
   const red=r*2*3.14*h,A=r*r*3.14,m=Math.round(red/A),pcs=m/2,cut=pcs-1;return {
   prompt:P([`그림의 원기둥을 회전축에 수직인 평면으로 몇 번 잘랐습니다. 자른 입체도형들의 옆면에는 모두 빨간색을 칠하고, 두 밑면에는 모두 파란색을 칠했더니 빨간색으로 칠한 넓이의 합과 파란색으로 칠한 넓이의 합이 같았습니다. 원기둥을 자른 횟수는 몇 번인가요? (원주율: 3.14)`,cylSvg(r,h)]),
   answer:cut+'번',
   solution:ol([`회전축에 수직으로 자르면 도막들의 옆면을 모두 이어 붙인 넓이는 처음 원기둥의 옆면의 넓이와 같으므로, 빨간색으로 칠한 넓이는 ${r} × 2 × 3.14 × ${h} = ${n2(red)} (cm²)입니다.`,
    `밑면 한 개의 넓이는 ${r} × ${r} × 3.14 = ${n2(A)} (cm²)이고, 파란색으로 칠한 넓이도 ${n2(red)} cm²이므로 밑면은 모두 ${n2(red)} ÷ ${n2(A)} = ${m}(개)입니다.`,
    `도막 한 개에 밑면이 2개씩 있으므로 도막은 ${m} ÷ 2 = ${pcs}(개)입니다.`,
    `도막이 ${pcs}개가 되려면 ${pcs} − 1 = ${cut}(번) 잘라야 합니다.`])};})},
};
function build(id,variant){const it=ITEMS[id],i=((variant|0)%it.pool.length+it.pool.length)%it.pool.length,p=it.pool[i];
 return {prompt:wrap(id,i,p.prompt),answer:p.answer,solution:wrap(id,i,p.solution),...(p.answerVisual?{answerVisual:p.answerVisual,answerKeyVisual:true}:{}),
  automaticGrading:false,resultContract:it.resultContract||'single-value',sourceItemId:id,generator:it.key,generationMode:'fixed-verified-pool',
  verifiedPoolIndex:i,variant:i,verifiedVariantCount:it.pool.length,verifiedVariantTarget:3,sourceStructurePreserved:true,sourceExact:false,
  publisherAnswerVerified:false,officialAnswerVerified:false,answerVisualRequired:!!it.answerVisualRequired,...(it.answerAssumption?{answerAssumption:it.answerAssumption}:{})};}
function install(target){const api=target&&target.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;
 const flag='__orig_'+GROUP.replace(/-/g,'_');if(api[flag])return true;
 const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),keys=new Set(Object.values(ITEMS).map(x=>x.key));
 const owns=t=>t&&(ITEMS[t.sourceItemId]||keys.has(t.generatorKey));
 const ok=t=>{const it=t&&ITEMS[t.sourceItemId];return !!it&&t.id===t.sourceItemId&&t.generatorKey===it.key&&t.reviewLocked===false&&t.sourceVerified===true;};
 api.generatorKey=function(t){return owns(t)?(ok(t)?ITEMS[t.sourceItemId].key:''):pk(t);};
 api.generate=function(t,rank,difficulty,seed,variant){return owns(t)?(ok(t)?build(t.sourceItemId,variant===undefined?0:variant):null):pg(t,rank,difficulty,seed,variant);};
 if(Array.isArray(api.names))keys.forEach(k=>{if(!api.names.includes(k))api.names.push(k);});
 Object.defineProperty(api,flag,{value:true});return true;}
const exported=Object.freeze({GROUP,ITEMS,build,install});
root['HSE_ORIG_'+GROUP.replace(/-/g,'_')]=exported;install(root);
})(typeof window!=='undefined'?window:globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 5-1 1~5단원 잠금 원문 유형 (5-1-a). 원문과 같은 구조·같은 물음, 수만 바꾼 검증 변형 3개씩.
// ITEMS의 키는 앱 유형 id(type id), sourceItemId는 원장 id입니다.
(function(root){'use strict';
const GROUP='5-1-a';
const ff=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`; // 분수
const mx=(w,n,d)=>`<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n,d)}</span>`; // 대분수
const wrap=(id,i,body)=>`<div class="source6-original" data-source-item-id="${id}" data-pool-index="${i}">${body}</div>`;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};
const lcm=(a,b)=>a/gcd(a,b)*b;
const lcmAll=a=>a.reduce((x,y)=>lcm(x,y),1);
// 수 뒤 조사: 마지막으로 읽는 자리의 받침 (0 없음, 1 ㄹ, 2 그 밖의 받침)
const bat=n=>{n=Math.round(Number(n));const d=n%10;if(d)return [0,1,0,2,0,0,2,1,1,0][d];return 2;};
const jo=(n,a,b)=>String(n)+(bat(n)?a:b); // 이/가, 을/를, 과/와, 은/는
const ro=n=>String(n)+(bat(n)===2?'으로':'로');
const ol=steps=>'<ol>'+steps.map(s=>`<li>${s}</li>`).join('')+'</ol>';
const note=s=>`<p>※ 조건 보충: ${s}</p>`;
const mk=(fn,ps)=>ps.map(fn);
const SV=(w,h,label,body,mw)=>`<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${mw||360}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const LN='fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round;stroke-linecap:round';
const T=(x,y,s,sz,anchor)=>`<text x="${x}" y="${y}" style="font-size:${sz||13}px;fill:#222;text-anchor:${anchor||'middle'}">${s}</text>`;
const pl=(pts,st)=>`<polyline points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" style="${st||LN}"/>`;
const ln=(x1,y1,x2,y2,st)=>`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" style="${st||LN}"/>`;
const arrow=(x,y)=>`<polygon points="${x},${y-4} ${x+8},${y} ${x},${y+4}" style="fill:#555"/>`+ln(x-6,y,x+1,y,'stroke:#555;stroke-width:2px');
const TS='border-collapse:collapse;margin:8px auto;text-align:center';
const TC='border:1px solid #444;padding:4px 8px;min-width:30px';
const TH='border:1px solid #444;padding:4px 8px;background:#eee;font-weight:normal';

/* ---------- 1단원 Mission 3: 처음 돈 구하기 ---------- */
function u1m3(p){
 const {sk,nb,nc,dr,left}=p; const half=left+dr+sk+nb*nc, ans=half*2;
 const expr=`(${left} + ${dr} + ${sk} + ${nb} × ${nc}) × 2 = ${ans}`;
 const prompt=`<p>명균이는 가지고 있던 돈의 반으로 ${sk}원짜리 스케치북 1권과 ${nb}원짜리 공책 ${nc}권을 샀습니다. 잠시 뒤 다시 가게에 가서 ${dr}원짜리 음료수를 샀더니 ${left}원이 남았습니다. 명균이가 처음에 가지고 있던 돈은 얼마인지 하나의 식으로 나타내고 답을 구하세요.</p>`
  +note(`스케치북, 공책, 음료수는 모두 처음 돈의 반으로 샀고(나머지 반은 쓰지 않았습니다), 남은 ${left}원은 그 반에서 남은 돈입니다.`);
 const sol=ol([
  `음료수를 사고 남은 ${left}원에 음료수값 ${dr}원을 더하면 음료수를 사기 전에 남아 있던 돈입니다.`,
  `여기에 스케치북값 ${sk}원과 공책값 ${nb} × ${nc} = ${nb*nc}(원)을 더하면 처음 돈의 반이 됩니다. ${left} + ${dr} + ${sk} + ${nb} × ${nc} = ${half}(원)입니다.`,
  `처음 돈은 반의 2배이므로 하나의 식으로 나타내면 ${expr}입니다.`,
  `따라서 명균이가 처음에 가지고 있던 돈은 ${ans}원입니다.`]);
 return {prompt,answer:`식: ${expr}, 답: ${ans}원`,solution:sol};
}

/* ---------- 2단원 예제 5-4: 두 수씩의 최대공약수로 최소공배수 ---------- */
function u2e54(p){
 const {pq,qr,pr}=p; // ㉮㉯, ㉯㉰, ㉮㉰ 의 최대공약수
 const A=lcm(pq,pr),B=lcm(pq,qr),C=lcm(qr,pr),L=lcmAll([A,B,C]);
 const prompt=`<p>세 자연수 ㉮, ㉯, ㉰가 있습니다. ㉮와 ㉯의 최대공약수는 ${pq}, ㉯와 ㉰의 최대공약수는 ${qr}, ㉮와 ㉰의 최대공약수는 ${pr}입니다. ㉮, ㉯, ㉰의 최소공배수를 구하세요.</p>`
  +note('㉮, ㉯, ㉰의 최소공배수가 될 수 있는 수 중에서 가장 작은 수를 구합니다.');
 const sol=ol([
  `㉮는 ${jo(pq,'과','와')} ${ro(pr)} 모두 나누어떨어지므로 ${jo(pq,'과','와')} ${pr}의 최소공배수 ${A}의 배수입니다.`,
  `같은 방법으로 ㉯는 ${jo(pq,'과','와')} ${qr}의 최소공배수 ${B}의 배수이고, ㉰는 ${jo(qr,'과','와')} ${pr}의 최소공배수 ${C}의 배수입니다.`,
  `그러므로 ㉮, ㉯, ㉰의 최소공배수는 ${A}, ${B}, ${C}의 공배수이고, ${A}, ${B}, ${C}의 최소공배수 ${L}보다 작을 수 없습니다.`,
  `㉮ = ${A}, ㉯ = ${B}, ㉰ = ${C}이면 두 수씩의 최대공약수가 ${pq}, ${qr}, ${ro(pr)} 조건에 맞고, 세 수의 최소공배수는 ${L}입니다.`,
  `따라서 구하는 최소공배수는 ${L}입니다.`]);
 return {prompt,answer:String(L),solution:sol};
}

/* ---------- 2단원 Mission 6: 몫과 최소공배수로 세 수 ---------- */
function u2m6(p){
 const {q}=p; const L=lcmAll(q), k=L, nums=q.map(x=>x*k);
 const prompt=`<p>세 자연수를 ㉮로 나누면 모두 나누어떨어지고, 몫은 각각 ${q.join(', ')}입니다. 이 세 수의 최소공배수가 ㉮ × ㉮일 때, 세 자연수를 구하세요.</p>`;
 const sol=ol([
  `세 수는 ㉮ × ${q[0]}, ㉮ × ${q[1]}, ㉮ × ${q[2]}입니다.`,
  `${q.join(', ')}의 최소공배수는 ${L}이므로 세 수의 최소공배수는 ㉮ × ${L}입니다.`,
  `㉮ × ${L} = ㉮ × ㉮이므로 ㉮ = ${L}입니다.`,
  `따라서 세 자연수는 ${L} × ${q[0]} = ${nums[0]}, ${L} × ${q[1]} = ${nums[1]}, ${L} × ${q[2]} = ${nums[2]}입니다.`]);
 return {prompt,answer:nums.join(', '),solution:sol};
}

/* ---------- 2단원 예제 7-1: 남는 개수로 학생 수 (모두) ---------- */
const divs=n=>{const r=[];for(let i=1;i<=n;i++)if(n%i===0)r.push(i);return r;};
function u2e71(p){
 const {it}=p; // [[이름,개수,남은수],...]
 const used=it.map(x=>x[1]-x[2]); const g=used.reduce(gcd); const mr=Math.max(...it.map(x=>x[2]));
 const ok=divs(g).filter(d=>d>mr);
 const prompt=`<p>${it.map(x=>`${x[0]} ${x[1]}개`).join(', ')}를 학생들에게 똑같이 나누어 주었더니 ${it.map((x,i)=>`${x[0]}${i?'은':'는'} ${x[2]}개`).join(', ')}가 남았습니다. 나누어 줄 수 있는 학생 수를 구하세요.</p>`
  +note('조건에 맞는 학생 수를 모두 구합니다.');
 const sol=ol([
  `나누어 준 개수는 ${it.map((x,i)=>`${x[0]} ${x[1]} − ${x[2]} = ${used[i]}(개)`).join(', ')}이므로 학생 수는 ${used.join(', ')}의 공약수입니다.`,
  `${used.join(', ')}의 최대공약수는 ${g}이므로 공약수는 ${divs(g).join(', ')}입니다.`,
  `남은 개수는 학생 수보다 적어야 하므로 학생 수는 가장 많이 남은 ${mr}개보다 많아야 합니다.`,
  `따라서 나누어 줄 수 있는 학생 수는 ${ok.map(x=>x+'명').join(', ')}입니다.`]);
 return {prompt,answer:ok.map(x=>x+'명').join(', '),solution:sol};
}

/* ---------- 2단원 Mission 3: 남거나 모자라는 개수로 학생 수 ---------- */
function u2m3(p){
 const {it}=p; // [[이름,개수,'부족'|'남음',수]]
 const fix=it.map(x=>x[2]==='부족'?x[1]+x[3]:x[1]-x[3]); const g=fix.reduce(gcd); const mr=Math.max(...it.map(x=>x[3]));
 const ok=divs(g).filter(d=>d>mr); const ans=ok[0];
 const st=x=>x[2]==='부족'?`${x[3]}개가 모자라`:`${x[3]}개가 남`;
 const prompt=`<p>${it[0][0]} ${it[0][1]}개, ${it[1][0]} ${it[1][1]}개, ${it[2][0]} ${it[2][1]}개를 학생들에게 똑같이 나누어 주려고 하였더니 ${it[0][0]}은 ${st(it[0])}고, ${it[1][0]}은 ${st(it[1])}고, ${it[2][0]}는 ${it[2][2]==='부족'?it[2][3]+'개가 모자랐':it[2][3]+'개가 남았'}습니다. 학생 몇 명에게 나누어 주려고 하였나요?</p>`
  +note('남거나 모자라는 개수는 학생 수보다 적습니다.');
 const sol=ol([
  `모자라는 만큼 더하고 남는 만큼 빼면 똑같이 나누어지는 개수가 됩니다. ${it.map((x,i)=>`${x[0]} ${x[1]} ${x[2]==='부족'?'+':'−'} ${x[3]} = ${fix[i]}`).join(', ')}입니다.`,
  `학생 수는 ${fix.join(', ')}의 공약수입니다. 최대공약수가 ${g}이므로 학생 수는 ${divs(g).join(', ')} 중 하나입니다.`,
  `남거나 모자라는 개수는 학생 수보다 적어야 하므로 학생 수는 가장 큰 ${mr}보다 커야 합니다.`,
  `따라서 학생은 ${ans}명입니다.`]);
 return {prompt,answer:ans+'명',solution:sol};
}

/* ---------- 2단원 개념탐구 8 Mission 6: 곱과 최대공약수·최소공배수로 세 수 ---------- */
function u2e8m6(p){
 const {P,g,L}=p; const m=L/g; const pairs=[];
 for(let a=1;a<=m;a++) if(m%a===0&&gcd(a,m/a)===1) pairs.push([a,m/a]);
 const BC=pairs.map(([a,b])=>[g*a,g*b]); const sols=BC.filter(([B])=>P%B===0).map(([B,C])=>[P/B,B,C]).sort((x,y)=>x[0]-y[0]);
 const fmt=s=>`(${s.join(', ')})`;
 const prompt=`<p>세 자연수 ㉮, ㉯, ㉰가 있습니다. ㉮와 ㉯의 곱은 ${P}이고, ㉯와 ㉰의 최대공약수는 ${g}, 최소공배수는 ${L}입니다. 이때 세 수를 모두 구하세요.</p>`
  +note('조건에 맞는 (㉮, ㉯, ㉰)를 모두 구합니다.');
 const sol=ol([
  `㉯와 ㉰는 모두 ${g}의 배수입니다. ㉯ ÷ ${jo(g,'과','와')} ㉰ ÷ ${jo(g,'은','는')} 1 말고는 공약수가 없고, 두 수의 곱은 ${L} ÷ ${g} = ${m}입니다.`,
  `곱이 ${m}이고 1 말고는 공약수가 없는 두 수는 ${pairs.map(x=>fmt(x)).join(', ')}이므로 (㉯, ㉰)는 ${BC.map(x=>fmt(x)).join(', ')}입니다.`,
  `㉮ × ㉯ = ${P}이므로 ㉯는 ${P}의 약수여야 합니다. 따라서 ㉯는 ${sols.map(s=>s[1]).sort((a,b)=>a-b).join(' 또는 ')}입니다.`,
  ...sols.map(s=>`㉯ = ${s[1]}이면 ㉮ = ${P} ÷ ${s[1]} = ${s[0]}, ㉰ = ${s[2]}입니다.`),
  `따라서 (㉮, ㉯, ㉰)는 ${sols.map(fmt).join(', ')}입니다.`]);
 return {prompt,answer:`(㉮, ㉯, ㉰) = ${sols.map(fmt).join(', ')}`,solution:sol};
}

/* ---------- 3단원 기호 암호 공통 ---------- */
const SYM_A={ // 예제 1-3 (모서리 삼각형이 있는 칸, 6갈래 기호)
 '1':[[[0,20],[20,20],[20,0],[0,20]]],'2':[[[0,0],[0,20],[20,20],[20,0]]],'3':[[[0,0],[0,20],[20,20],[0,0]]],
 '4':[[[0,0],[20,0],[20,20],[0,20]]],'5':[[[0,0],[20,0],[20,20],[0,20],[0,0]]],'6':[[[20,0],[0,0],[0,20],[20,20]]],
 '7':[[[0,0],[20,0],[20,20],[0,0]]],'8':[[[0,20],[0,0],[20,0],[20,20]]],'9':[[[20,0],[0,0],[0,20],[20,0]]],
 '+':[[[0,20],[20,20],[8.5,0]]],'(':[[[20,20],[0,20],[11.5,0]]],')':[[[-1.5,0],[10,20],[21.5,0]]],
 '×':[[[-1.5,20],[10,0],[21.5,20]]],'−':[[[0,0],[20,0],[8.5,20]]],'÷':[[[20,0],[0,0],[11.5,20]]]};
const SYM_B={ // Mission 3 (선만 있는 칸, 마름모 기호)
 '1':[[[20,0],[20,20],[0,20]]],'2':SYM_A['2'],'3':[[[0,0],[0,20],[20,20]]],'4':SYM_A['4'],'5':SYM_A['5'],'6':SYM_A['6'],
 '7':[[[0,0],[20,0],[20,20]]],'8':SYM_A['8'],'9':[[[20,0],[0,0],[0,20]]],
 '+':[[[0,20],[20,20],[20,0],[0,20]]],'−':[[[0,0],[0,20],[20,20],[0,0]]],'×':[[[0,0],[20,0],[20,20],[0,0]]],'÷':[[[20,0],[0,0],[0,20],[20,0]]]};
function codeSvg(tokens,S,label){
 const w=26*tokens.length+8; let b='';
 tokens.forEach((t,i)=>{const x=6+26*i,y=6;S[t].forEach(poly=>{b+=pl(poly.map(([a,c])=>[x+a,y+c]));});});
 return SV(w,32,label,b,Math.min(360,w*1.1));
}
function keyA(){
 let b=`<rect x="4" y="4" width="252" height="104" rx="8" style="fill:none;stroke:#222;stroke-width:1px"/>`; // 2026-11-30 원본(심화 32·33쪽)처럼 실선 둥근 테두리
 const x0=30,y0=14,c=28;
 b+=ln(x0+c,y0,x0+c,y0+3*c)+ln(x0+2*c,y0,x0+2*c,y0+3*c)+ln(x0,y0+c,x0+3*c,y0+c)+ln(x0,y0+2*c,x0+3*c,y0+2*c);
 b+=ln(x0,y0+c,x0+c,y0)+ln(x0+2*c,y0,x0+3*c,y0+c)+ln(x0,y0+2*c,x0+c,y0+3*c)+ln(x0+2*c,y0+3*c,x0+3*c,y0+2*c);
 const off={1:[5,5],3:[-5,5],7:[5,-5],9:[-5,-5]};
 for(let k=1;k<=9;k++){const i=(k-1)%3,j=Math.floor((k-1)/3),o=off[k]||[0,0];b+=T(x0+c*i+c/2+o[0],y0+c*j+c/2+5+o[1],k,12);}
 const cx=196,cy=56,r=40,dx=r*0.5,dy=r*0.866;
 b+=ln(cx-r,cy,cx+r,cy)+ln(cx-dx,cy+dy,cx+dx,cy-dy)+ln(cx-dx,cy-dy,cx+dx,cy+dy);
 const lab=[[90,')'],[30,'('],[150,'+'],[210,'−'],[270,'×'],[330,'÷']];
 lab.forEach(([a,s])=>{const t=a*Math.PI/180;b+=T((cx+26*Math.cos(t)).toFixed(1),(cy-26*Math.sin(t)+5).toFixed(1),s,14);});
 return SV(260,112,'숫자 1부터 9까지를 넣은 칸 그림과 계산 기호 6개를 넣은 갈래 그림',b,300);
}
function keyB(){
 let b=`<rect x="4" y="4" width="252" height="104" rx="8" style="fill:none;stroke:#222;stroke-width:1px"/>`; // 2026-11-30 원본(심화 32·33쪽)처럼 실선 둥근 테두리
 const x0=30,y0=14,c=28;
 b+=ln(x0+c,y0,x0+c,y0+3*c)+ln(x0+2*c,y0,x0+2*c,y0+3*c)+ln(x0,y0+c,x0+3*c,y0+c)+ln(x0,y0+2*c,x0+3*c,y0+2*c);
 for(let k=1;k<=9;k++){const i=(k-1)%3,j=Math.floor((k-1)/3);b+=T(x0+c*i+c/2,y0+c*j+c/2+5,k,12);}
 const cx=196,cy=56,h=38;
 b+=pl([[cx-h,cy],[cx,cy-h],[cx+h,cy],[cx,cy+h],[cx-h,cy]])+ln(cx-h,cy,cx+h,cy)+ln(cx,cy-h,cx,cy+h);
 b+=T(cx-11,cy-7,'+',14)+T(cx+11,cy-7,'−',14)+T(cx-11,cy+17,'×',14)+T(cx+11,cy+17,'÷',14);
 return SV(260,112,'숫자 1부터 9까지를 넣은 칸 그림과 계산 기호 4개를 넣은 마름모 그림',b,300);
}
const tokenize=s=>s.replace(/\s+/g,'').split('');
const show=s=>tokenize(s).join(' ').replace(/\( /g,'(').replace(/ \)/g,')');
function u3e13(p){
 const {expr,steps,ans}=p; const tk=tokenize(expr);
 const prompt=`<p>다음 그림의 약속에 따라 숫자와 계산 기호를 나타내었습니다. 그림을 보고 아래 문제의 계산 결과를 구하세요.</p>`+keyA()+codeSvg(tk,SYM_A,'약속에 따라 기호로 쓴 계산 문제');
 const sol=ol([
  `그림에서 각 숫자와 기호는 자신이 들어 있는 칸을 둘러싼 선의 모양으로 나타냅니다. 예를 들어 네 변이 모두 막힌 모양은 가운데 칸의 5입니다.`,
  `문제의 모양을 왼쪽부터 차례로 읽으면 ${show(expr)}입니다.`,
  `괄호 안을 먼저 계산하고, 곱셈과 나눗셈을 덧셈과 뺄셈보다 먼저 계산하면 ${steps} = ${ans}입니다.`,
  `따라서 계산 결과는 ${ans}입니다.`]);
 return {prompt,answer:String(ans),solution:sol};
}
function u3m3(p){
 const {expr,steps,ans}=p; const tk=tokenize(expr);
 const prompt=`<p>다음 그림의 약속에 따라 숫자와 계산 기호를 나타내었습니다. 그림을 보고 아래 문제의 계산 결과를 구하세요.</p>`+keyB()+codeSvg(tk,SYM_B,'약속에 따라 기호로 쓴 계산 문제');
 const sol=ol([
  `그림에서 각 숫자와 기호는 자신이 들어 있는 칸을 둘러싼 선의 모양으로 나타냅니다. 예를 들어 네 변이 모두 막힌 모양은 5이고, 마름모 안의 직각삼각형 모양은 계산 기호입니다.`,
  `문제의 모양을 왼쪽부터 차례로 읽으면 ${show(expr)}입니다.`,
  `곱셈과 나눗셈을 먼저 하고, 나머지는 앞에서부터 차례로 계산하면 ${steps} = ${ans}입니다.`,
  `따라서 계산 결과는 ${ans}입니다.`]);
 return {prompt,answer:String(ans),solution:sol};
}

/* ---------- 3단원 예제 1-4: 모스부호 생일 ---------- */
const MORSE=d=>d===0?'−−−−−':d<=5?'•'.repeat(d)+'−'.repeat(5-d):'−'.repeat(d-5)+'•'.repeat(10-d);
const SOUND=d=>MORSE(d).split('').map(c=>c==='•'?'뚜':'뚜~~').join('');
function u3e14(p){
 const {m,d}=p;
 const rows=[0,1,2,3,4].map(k=>`<tr><td style="${TC}">${k}</td><td style="${TC}">${MORSE(k)}</td><td style="${TC}">${k+5}</td><td style="${TC}">${MORSE(k+5)}</td></tr>`).join('');
 const table=`<table style="${TS}" aria-label="모스부호 기호"><thead><tr><th scope="col" style="${TH}">숫자</th><th scope="col" style="${TH}">모스부호</th><th scope="col" style="${TH}">숫자</th><th scope="col" style="${TH}">모스부호</th></tr></thead><tbody>${rows}</tbody></table>`;
 const prompt=`<p>모스부호는 점(•)과 선(−)을 이용하여 다음과 같은 규칙으로 만든 부호입니다. 모스부호를 소리로 낼 때 점(•)은 “뚜”, 선(−)은 점의 3배 길이로 “뚜~~” 소리를 냅니다. 예를 들어 1을 모스부호의 소리로 내면 “뚜 뚜~~뚜~~뚜~~뚜~~”입니다.</p>${table}<p>서준이가 “내가 태어난 달은 ‘${SOUND(m)}’이고, 태어난 날은 ‘${SOUND(d)}’야.”라고 말했습니다. 서준이의 생일은 몇 월 며칠인가요?</p>`;
 const sol=ol([
  `표를 보면 숫자 하나는 점과 선을 합하여 기호 5개로 나타냅니다.`,
  `태어난 달 “${SOUND(m)}”를 기호로 바꾸면 ${MORSE(m)}로 기호가 5개이므로 숫자 하나이고, 표에서 ${m}입니다.`,
  `태어난 날 “${SOUND(d)}”를 기호로 바꾸면 ${MORSE(d)}로 기호가 5개이므로 숫자 하나이고, 표에서 ${d}입니다.`,
  `따라서 서준이의 생일은 ${m}월 ${d}일입니다.`]);
 return {prompt,answer:`${m}월 ${d}일`,solution:sol};
}

/* ---------- 3단원 Mission 6: 색칠한 모눈으로 나타낸 수 ---------- */
const EX6=[[1,[1,0,0,0]],[2,[2,0,0,0]],[5,[0,1,0,0]],[10,[0,2,0,0]],[31,[1,1,1,0]],[51,[1,0,2,0]]];
function grid4(x,y,c,h,lw){let b='';for(let col=0;col<4;col++)for(let r=0;r<4;r++){const sh=(3-r)<h[col];b+=`<rect x="${x+col*c}" y="${y+r*c}" width="${c}" height="${c}" style="fill:${sh?'#9a9a9a':'#fff'};stroke:#222;stroke-width:${lw}px"/>`;}return b;}
function u3m6(p){
 const {h}=p; const val=h[0]*1+h[1]*5+h[2]*25+h[3]*125;
 let b=`<rect x="4" y="4" width="342" height="66" rx="8" style="fill:none;stroke:#888;stroke-width:1px"/>`;
 EX6.forEach(([n,hh],i)=>{const x=14+i*56;b+=grid4(x,10,10,hh,0.8)+T(x+20,64,n,11);});
 b+=grid4(131,84,22,h,1.4);
 const prompt=`<p>다음은 규칙에 따라 모눈에 색칠하여 수를 나타낸 것입니다. 아래쪽 그림이 나타내는 수를 구하세요.</p>`+SV(350,178,'색칠한 모눈으로 1, 2, 5, 10, 31, 51을 나타낸 그림과 구할 모눈 그림',b,360);
 const sol=ol([
  `1과 2를 보면 왼쪽 첫째 세로줄에 아래에서부터 색칠한 칸 1개는 1, 2개는 2를 나타내므로 첫째 줄의 한 칸은 1입니다.`,
  `5와 10을 보면 둘째 세로줄의 한 칸은 5를 나타냅니다.`,
  `31은 첫째, 둘째, 셋째 줄에 한 칸씩이므로 셋째 줄의 한 칸은 31 − 1 − 5 = 25입니다. 51 = 1 + 25 × 2로 이 규칙이 맞는지 확인할 수 있습니다.`,
  `아래쪽 그림은 첫째 줄 ${h[0]}칸, 둘째 줄 ${h[1]}칸, 셋째 줄 ${h[2]}칸이 색칠되어 있으므로 ${h[0]} × 1 + ${h[1]} × 5 + ${h[2]} × 25 = ${val}입니다.`,
  `따라서 그림이 나타내는 수는 ${val}입니다.`]);
 return {prompt,answer:String(val),solution:sol};
}

/* ---------- 3단원 개념탐구 2: 두 수직선의 연결 ---------- */
function u3x2(p){
 const {c,ask}=p; const f=n=>n*(n+1)/2+c; const B=f(4)+1;
 const u=20,x0=16,yt=30,yb=128; let b='';
 b+=ln(x0,yt,x0+u*5.8,yt)+T(x0+u*6.6,yt+4,'…',12);
 for(let k=0;k<=5;k++)b+=ln(x0+u*k,yt-5,x0+u*k,yt+5)+T(x0+u*k,yt-9,k,12);
 b+=ln(x0,yb,x0+u*(B+0.6),yb)+T(x0+u*(B+1.4),yb+4,'…',12);
 for(let k=0;k<=B;k++)b+=ln(x0+u*k,yb-5,x0+u*k,yb+5)+T(x0+u*k,yb+20,k,12);
 for(let k=1;k<=4;k++)b+=ln(x0+u*k,yt,x0+u*f(k),yb);
 const t=0.72;b+=ln(x0+u*5,yt,x0+u*(5+t*(f(5)-5)),yt+t*(yb-yt));
 const W=x0+u*(B+2.2);
 const fig=SV(W,156,'위쪽 수직선의 1, 2, 3, 4, 5가 아래쪽 수직선의 수와 선으로 이어진 그림',b,360);
 const table=`<table style="${TS}" aria-label="□와 △의 대응표"><tbody><tr><th scope="row" style="${TH}">□</th>${[1,2,3,4,5,6,7].map(k=>`<td style="${TC}">${k}</td>`).join('')}<td style="${TC}">…</td></tr><tr><th scope="row" style="${TH}">△</th>${[1,2,3,4,5,6,7].map(()=>`<td style="${TC}"></td>`).join('')}<td style="${TC}">…</td></tr></tbody></table>`;
 const prompt=`<p>지은이가 만든 코드를 실행하였더니 다음 그림과 같이 선이 연결되었습니다. 위쪽에 있는 수를 □, 아래쪽에 있는 수를 △라 할 때, 물음에 답하세요.</p>${fig}<p>(1) 빈칸에 알맞은 수를 써넣으세요.</p>${table}<p>(2) □와 △의 대응 관계를 식으로 나타내세요.</p><p>(3) □ = ${ask}일 때, △의 값을 구하세요.</p>`;
 const vals=[1,2,3,4,5,6,7].map(f); const a3=f(ask);
 const sol=ol([
  `(1) 그림에서 □가 1, 2, 3, 4일 때 △는 ${vals.slice(0,4).join(', ')}이고, △는 2, 3, 4씩 커져 늘어나는 수가 1씩 커집니다.`,
  `(1) 같은 규칙으로 □가 5, 6, 7일 때 △는 ${vals[3]} + 5 = ${vals[4]}, ${vals[4]} + 6 = ${vals[5]}, ${vals[5]} + 7 = ${vals[6]}입니다.`,
  `(2) △는 ${c}에 1, 2, 3, …, □를 차례로 더한 수이므로 △ = ${c} + (1 + 2 + … + □)입니다. 1부터 □까지의 합은 거꾸로 더한 합과 짝지으면 (□ + 1)이 □번이므로 □ × (□ + 1) ÷ 2입니다. 따라서 △ = □ × (□ + 1) ÷ 2 + ${c}입니다.`,
  `(3) □ = ${ask}이면 △ = ${ask} × ${ask+1} ÷ 2 + ${c} = ${a3}입니다.`]);
 return {prompt,answer:`(1) ${vals.join(', ')} (2) △ = □ × (□ + 1) ÷ 2 + ${c} (3) ${a3}`,solution:sol};
}

/* ---------- 3단원 개념탐구 2 Mission 5: 날짜와 줄넘기 횟수 ---------- */
function u3e2m5(p){
 const {s,d}=p; const v=[2,3,4,5].map(k=>s+(k-1)*d); const c0=s-d;
 const table=`<table style="${TS}" aria-label="날짜와 줄넘기 횟수"><tbody><tr><th scope="row" style="${TH}">날짜(일)</th>${[1,2,3,4,5].map(k=>`<td style="${TC}">${k}</td>`).join('')}</tr><tr><th scope="row" style="${TH}">횟수(번)</th><td style="${TC}">${s}</td>${[2,3,4,5].map(()=>`<td style="${TC}"></td>`).join('')}</tr></tbody></table>`;
 const prompt=`<p>태주는 어느 달 한 달 동안 줄넘기를 매일 하려고 합니다. 어느 날의 줄넘기 횟수는 그 전날보다 ${d}번 더 한다고 할 때, 물음에 답하세요.</p><p>(1) 줄넘기를 한 날짜와 줄넘기를 한 횟수 사이의 대응 관계를 찾아 표를 완성하세요.</p>${table}<p>(2) 줄넘기를 한 날짜를 □, 줄넘기를 한 횟수를 △라고 할 때 두 양 사이의 대응 관계를 식으로 나타내세요.</p>`;
 const sol=ol([
  `(1) 하루가 지날 때마다 ${d}번씩 늘어나므로 2일부터 5일까지의 횟수는 ${v.join(', ')}번입니다.`,
  `(2) □일에는 1일보다 ${d}번씩 (□ − 1)번 더 하므로 △ = ${s} + (□ − 1) × ${d}입니다.`,
  `(2) 이것을 간단히 하면 △ = □ × ${d} + ${c0}입니다. (□ = 1일 때 ${d} + ${c0} = ${s}로 맞습니다.)`]);
 return {prompt,answer:`(1) ${v.join(', ')} (2) △ = □ × ${d} + ${c0}`,solution:sol};
}

/* ---------- 3단원 예제 3-1: 겹쳐 그린 사각형과 삼각형 ---------- */
function nestSvg(){
 let b=''; const S=70;
 for(let st=1;st<=3;st++){const x=6+(st-1)*(S+34),y=6;
  b+=`<rect x="${x}" y="${y}" width="${S}" height="${S}" style="fill:#e4e4e4;stroke:#777;stroke-width:1px"/>`;
  let sq=[[x,y],[x+S,y],[x+S,y+S],[x,y+S]];
  for(let k=0;k<st;k++){sq=sq.map((p,i)=>[(p[0]+sq[(i+1)%4][0])/2,(p[1]+sq[(i+1)%4][1])/2]);b+=pl([...sq,sq[0]]);}
  if(st<3)b+=arrow(x+S+13,y+S/2);}
 b+=T(6+2*(S+34)+S+22,6+S/2+4,'……',12);
 return SV(330,84,'색종이 위에 정사각형을 하나, 둘, 셋 차례로 겹쳐 그린 그림',b,360);
}
function u3e31(p){
 const {ask}=p; const a=ask*4;
 const prompt=`<p>수아는 색종이에 다음과 같은 규칙으로 사각형을 계속해서 그리고 있습니다. 그린 사각형의 수를 □, 찾을 수 있는 삼각형의 수를 △라 할 때, □와 △의 대응 관계를 식으로 나타내세요. 또, □ = ${ask}일 때, △의 값을 구하세요.</p>${nestSvg()}`
  +note('색종이의 테두리는 그린 사각형으로 세지 않고, 삼각형은 크기에 관계없이 모두 셉니다.');
 const sol=ol([
  `첫째 그림은 사각형을 1개 그렸고, 색종이의 네 귀퉁이에 삼각형이 4개 생깁니다.`,
  `사각형을 하나 더 그릴 때마다 바로 바깥 사각형의 네 귀퉁이에 삼각형이 4개씩 새로 생기고, 이 삼각형들을 합쳐서 만들어지는 더 큰 삼각형은 없습니다.`,
  `그래서 □가 1, 2, 3일 때 △는 4, 8, 12이고, △ = □ × 4입니다.`,
  `□ = ${ask}일 때 △ = ${ask} × 4 = ${a}입니다.`]);
 return {prompt,answer:`△ = □ × 4, ${a}`,solution:sol};
}

/* ---------- 3단원 예제 3-2: 바둑돌 차 ---------- */
function stoneSvg(){
 let b=''; const c=13; let x=6;
 for(let n=1;n<=3;n++){const N=n+2,y=6+(5-N)*c;
  for(let r=0;r<N;r++)for(let q=0;q<N;q++){const blk=(r===0&&q===0)||(r>0&&(q===r-1||q===r));
   b+=`<circle cx="${x+q*c+c/2}" cy="${y+r*c+c/2}" r="5" style="fill:${blk?'#222':'#fff'};stroke:${blk?'#222':'#888'};stroke-width:1px"/>`;}
  x+=N*c+16;}
 b+=T(x+8,6+5*c-c/2+4,'……',12);
 return SV(x+30,6+5*c+6,'검은 바둑돌과 흰 바둑돌을 정사각형 모양으로 놓은 첫째, 둘째, 셋째 배열',b,300);
}
function u3e32(p){
 const {ask}=p; const N=ask+2,bl=ask*2+3,wh=N*N-bl,a=wh-bl;
 const prompt=`<p>바둑돌로 다음 그림과 같은 모양을 만들었습니다. 배열 순서를 □, 검은 바둑돌과 흰 바둑돌 수의 차를 △라 할 때, 흰 돌의 개수가 검은 돌의 개수보다 많은 경우 □와 △ 사이의 대응 관계를 식으로 나타내고, ${ask}번째에 놓을 검은 바둑돌과 흰 바둑돌 수의 차는 몇 개인지 구하세요.</p>${stoneSvg()}`;
 const sol=ol([
  `□번째 모양은 가로, 세로로 (□ + 2)개씩 놓여 있습니다. 검은 돌은 맨 윗줄에 1개, 그 아래 (□ + 1)줄에 2개씩이므로 □ × 2 + 3개입니다.`,
  `흰 돌은 (□ + 2) × (□ + 2) − (□ × 2 + 3)개입니다. □ = 1이면 흰 돌 4개, 검은 돌 5개로 흰 돌이 더 적습니다.`,
  `□ = 2, 3, 4이면 흰 돌은 9, 16, 25개, 검은 돌은 7, 9, 11개이므로 차는 2, 7, 14입니다. 이것은 2 × 2 − 2, 3 × 3 − 2, 4 × 4 − 2이므로 △ = □ × □ − 2입니다.`,
  `${ask}번째에는 △ = ${ask} × ${ask} − 2 = ${a}입니다. (흰 돌 ${wh}개, 검은 돌 ${bl}개로 확인할 수 있습니다.)`]);
 return {prompt,answer:`△ = □ × □ − 2, ${a}개`,solution:sol};
}

/* ---------- 3단원 예제 3-3: 종이와 누름못 ---------- */
function pinStage(x,y,r,c){
 let b='';const P=24,st=20;
 for(let i=0;i<r;i++)for(let j=0;j<c;j++)b+=`<rect x="${x+j*st}" y="${y+i*st}" width="${P}" height="${P}" style="fill:#e4e4e4;stroke:#222;stroke-width:1.2px"/>`;
 for(let i=0;i<r;i++)for(let j=0;j<c;j++)b+=`<rect x="${x+j*st}" y="${y+i*st}" width="${P}" height="${P}" style="fill:none;stroke:#555;stroke-width:0.8px;stroke-dasharray:2 2"/>`;
 const px=k=>k===0?4:k===c?c*st:k*st+2, py=k=>k===0?4:k===r?r*st:k*st+2;
 for(let i=0;i<=r;i++)for(let j=0;j<=c;j++)b+=`<circle cx="${x+px(j)}" cy="${y+py(i)}" r="1.8" style="fill:#111"/>`;
 return b;
}
function pinSvg(){
 const st=[[1,1],[1,2],[2,2],[2,3],[3,3],[3,4]]; let b='';
 let x=8; const y1=10;
 for(let k=0;k<4;k++){const [r,c]=st[k];b+=pinStage(x,y1+(2-r)*10,r,c);x+=c*20+4;b+=arrow(x+8,y1+22);x+=22;}
 let x2=40; const y2=72;
 b+=arrow(x2-14,y2+34);
 for(let k=4;k<6;k++){const [r,c]=st[k];b+=pinStage(x2,y2,r,c);x2+=c*20+4;b+=arrow(x2+8,y2+34);x2+=22;}
 b+=T(x2+4,y2+38,'…',12);
 return SV(300,142,'정사각형 종이를 겹쳐 누름못으로 붙인 여섯 단계 그림',b,360);
}
function u3e33(p){
 const {n}=p; const prod=n*(n+1), a=(n+1)*(n+2);
 const prompt=`<p>다음 그림과 같은 방법으로 정사각형 모양의 종이를 누름못으로 붙이고 있습니다. 붙인 종이 수를 □ × ○, 사용된 누름못의 수를 △라 할 때, □ × ○와 △의 관계를 식으로 나타내세요. 또, □ × ○ = ${prod}일 때, △의 값을 구하세요.</p>${pinSvg()}`
  +note('□는 세로로 놓인 종이 수, ○는 가로로 놓인 종이 수이고, 종이는 그림의 순서대로 계속 붙여 나갑니다.');
 const sol=ol([
  `종이를 겹쳐 붙인 곳에서는 누름못을 함께 쓰므로, 종이가 세로로 □장, 가로로 ○장이면 누름못은 세로로 (□ + 1)줄, 가로로 (○ + 1)줄 놓입니다.`,
  `그래서 △ = (□ + 1) × (○ + 1)입니다. 그림에서 1 × 1일 때 4개, 1 × 2일 때 6개, 2 × 2일 때 9개, 2 × 3일 때 12개로 맞습니다.`,
  `그림의 순서대로 붙이면 종이 수는 1 × 1, 1 × 2, 2 × 2, 2 × 3, 3 × 3, …이고, ${prod} = ${n} × ${n+1}이므로 □ = ${n}, ○ = ${n+1}입니다.`,
  `따라서 △ = ${n+1} × ${n+2} = ${a}입니다.`]);
 return {prompt,answer:`△ = (□ + 1) × (○ + 1), ${a}개`,solution:sol};
}

/* ---------- 3단원 Mission 5: 지그재그 선과 삼각형 ---------- */
function zigSvg(){
 let b=''; const w=22,h=44; let x=24; const y=8; const names=['첫 번째','두 번째','세 번째'];
 for(let n=1;n<=3;n++){
  b+=`<rect x="${x}" y="${y}" width="${w*n}" height="${h}" style="fill:#dcdcdc;stroke:#222;stroke-width:1.4px"/>`;
  b+=ln(x,y+h/2,x+w*n,y+h/2);
  for(let i=1;i<n;i++)b+=ln(x+w*i,y,x+w*i,y+h);
  const pts=[];for(let i=0;i<=n;i++)pts.push([x+w*i,i%2===0?y:y+h]);b+=pl(pts);
  b+=T(x+w*n/2,y+h+18,names[n-1],12);
  x+=w*n; if(n<3){b+=arrow(x+12,y+h/2);x+=30;}}
 b+=T(x+20,y+h/2+4,'…',12);
 return SV(x+34,y+h+26,'직사각형 안에 지그재그 선을 그은 첫 번째, 두 번째, 세 번째 그림',b,320);
}
function u3m5t(p){
 const {ask}=p; const a=ask*6-2;
 const prompt=`<p>다음과 같은 규칙에 따라 □번째 그림에서 만들어지는 크고 작은 삼각형의 개수를 △개라고 할 때, □와 △의 대응 관계를 식으로 나타내세요. 또, □ = ${ask}일 때, △의 값을 구하세요.</p>${zigSvg()}`;
 const sol=ol([
  `첫 번째 그림에는 작은 삼각형 2개와 큰 삼각형 2개가 있어 삼각형이 4개입니다.`,
  `한 칸을 더 붙일 때마다 새 칸 안에서 작은 삼각형 2개와 큰 삼각형 2개, 바로 앞 칸과 함께 만들어지는 삼각형 2개(큰 것 1개, 작은 것 1개)가 새로 생겨 6개씩 늘어납니다.`,
  `그래서 □가 1, 2, 3일 때 △는 4, 10, 16이고, △ = 4 + (□ − 1) × 6 = □ × 6 − 2입니다.`,
  `□ = ${ask}일 때 △ = ${ask} × 6 − 2 = ${a}입니다.`]);
 return {prompt,answer:`△ = □ × 6 − 2, ${a}개`,solution:sol};
}

/* ---------- 3단원 Mission 6: 흰색·검은색 타일 ---------- */
function tileSvg(){
 let b=''; const c=10; let x=6; const H=5*c, y0=6;
 for(let n=1;n<=5;n++){const y=y0+H-n*c;
  for(let r=0;r<n;r++)for(let q=0;q<n;q++){const k=n-Math.min(r,q);const blk=k%2===0;
   b+=`<rect x="${x+q*c}" y="${y+r*c}" width="${c}" height="${c}" style="fill:${blk?'#333':'#fff'};stroke:#222;stroke-width:1px"/>`;}
  x+=n*c+14;}
 b+=T(x+6,y0+H-4,'……',12);
 return SV(x+26,H+12,'흰색과 검은색 타일을 정사각형 모양으로 놓아 간 다섯 단계 그림',b,320);
}
function u3m6t(p){
 const {s,per}=p; const n=per/4/s;
 const odd=[],even=[];for(let k=1;k<=n;k++)(k%2?odd:even).push(2*k-1);
 const W=odd.reduce((a,b)=>a+b,0),B=even.reduce((a,b)=>a+b,0),a=Math.abs(W-B);
 const prompt=`<p>한 변의 길이가 ${s} cm인 정사각형 모양의 흰색 타일과 검은색 타일을 다음 그림과 같이 놓아 가고 있습니다. 바깥쪽 네 변의 길이의 합이 ${per} cm일 때, 흰색 타일과 검은색 타일의 개수의 차는 몇 개인가요?</p>${tileSvg()}`;
 const more=W>B?'흰색':'검은색';
 const sol=ol([
  `바깥쪽 한 변의 길이는 ${per} ÷ 4 = ${per/4}(cm)이고, 한 변에 타일이 ${per/4} ÷ ${s} = ${n}(개) 놓이므로 ${n}번째 모양입니다.`,
  `모양은 한 단계마다 바깥쪽의 위쪽 한 줄과 왼쪽 한 줄에 타일을 붙여 커지고, □번째에 붙이는 타일은 □ × 2 − 1개입니다. 홀수 번째에는 흰색, 짝수 번째에는 검은색을 붙입니다.`,
  `${n}번째 모양에서 흰색은 ${odd.join(' + ')} = ${W}(개), 검은색은 ${even.join(' + ')} = ${B}(개)입니다.`,
  `따라서 ${more} 타일이 ${W>B?W:B} − ${W>B?B:W} = ${a}(개) 더 많아 개수의 차는 ${a}개입니다.`]);
 return {prompt,answer:`${a}개`,solution:sol};
}

/* ---------- 4단원 Mission 6: 같은 수를 빼서 크기가 같은 분수 ---------- */
function u4m6(p){
 const {a,b,c,d}=p; // a/b 와 같은 분수에서 빼서 c/d
 let best=null; for(let k=1;k<200&&!best;k++){const diff=(b-a)*k;if(diff%(d-c))continue;const t=diff/(d-c);const x=a*k-c*t;if(x>=10&&x<=99&&b*k-x===d*t&&c*t>0)best={k,t,x};}
 const {k,t,x}=best; const m=(a*1-c*((b-a)/(d-c))); // ㉠ = m × □
 const wa=bat(a)?'과':'와',wc=bat(c)?'과':'와';
 const prompt=`<p>${ff(a,b)}${wa} 크기가 같은 분수의 분모와 분자에서 각각 두 자리 수 ㉠을 뺐더니 ${ff(c,d)}${wc} 크기가 같은 분수가 되었습니다. ㉠이 가장 작을 때의 값을 구하세요.</p>`;
 const sol=ol([
  `분모와 분자에서 같은 수를 빼도 분모와 분자의 차는 변하지 않습니다.`,
  `${ff(a,b)}${wa} 크기가 같은 분수를 ${ff(a+' × □',b+' × □')}라 하면 분모와 분자의 차는 ${b-a} × □입니다. ${ff(c,d)}${wc} 크기가 같은 분수 중에서 분모와 분자의 차가 ${b-a} × □인 것은 ${ff(c===1?'□':c+' × □',d+' × □')}입니다.`,
  `그러므로 분자에서 ${a} × □ − ㉠ = ${c===1?'□':c+' × □'}이고, ㉠ = ${m} × □입니다.`,
  `㉠은 두 자리 수이므로 가장 작은 경우는 □ = ${k}일 때 ㉠ = ${m} × ${k} = ${x}입니다. (${ff(a*k,b*k)}에서 ${jo(x,'을','를')} 빼면 ${ff(a*k-x,b*k-x)}이고, 이것은 ${ff(c,d)}${wc} 크기가 같습니다.)`]);
 return {prompt,answer:String(x),solution:sol};
}

/* ---------- 5단원: 서로 다른 세 단위분수의 합 ---------- */
function uf(p){
 const {n,d,reps,pick}=p; const [x,y,z]=pick; const L=lcmAll([x,y,z]), N=n*L/d;
 const show3=r=>r.map(v=>ff(1,v)).join(' + ');
 const prompt=`<p>${ff(n,d)}${bat(n)?'을':'를'} 서로 다른 세 단위분수의 합으로 나타내세요.</p>`
  +note('나타내는 방법이 여러 가지이므로, 세 분모 중 가장 큰 분모가 가장 작은 것을 답합니다.');
 const sol=ol([
  `분모를 작은 것부터 차례로 정하며 빠짐없이 찾으면, 서로 다른 세 단위분수의 합으로 나타내는 방법은 ${reps.map(show3).join(', ')}의 ${reps.length}가지입니다.`,
  `이 중에서 가장 큰 분모가 가장 작은 것은 가장 큰 분모가 ${z}인 ${show3(pick)}입니다.`,
  `확인: 분모를 ${L}로 통분하면 ${ff(n,d)} = ${ff(N,L)}이고, ${N} = ${L/x} + ${L/y} + ${L/z}이므로 ${ff(N,L)} = ${ff(L/x,L)} + ${ff(L/y,L)} + ${ff(L/z,L)} = ${show3(pick)}입니다.`]);
 return {prompt,answer:show3(pick),solution:sol};
}

const ITEMS={
 '5-1-u1-t2-8':{sourceItemId:'5-1-u1-e2-mission-3',key:'orig51U1E2Mission3',resultContract:'single-value',answerVisualRequired:false,
  answerAssumption:'스케치북·공책·음료수는 모두 처음 돈의 반으로 샀고, 남은 돈은 그 반에서 남은 돈이다.',
  pool:mk(u1m3,[{sk:1000,nb:500,nc:4,dr:600,left:3400},{sk:1200,nb:400,nc:5,dr:700,left:2100},{sk:1500,nb:600,nc:3,dr:800,left:2400}])},
 '5-1-u2-t5-6':{sourceItemId:'5-1-u2-e5-example-5-4',key:'orig51U2E5Example54',resultContract:'single-value',answerVisualRequired:false,
  answerAssumption:'세 수의 최소공배수가 될 수 있는 수 중 가장 작은 수를 구한다.',
  pool:mk(u2e54,[{pq:18,qr:12,pr:30},{pq:10,qr:15,pr:35},{pq:20,qr:12,pr:28}])},
 '5-1-u2-t5-14':{sourceItemId:'5-1-u2-e5-mission-6',key:'orig51U2E5Mission6',resultContract:'multi-value',answerVisualRequired:false,
  pool:mk(u2m6,[{q:[2,3,5]},{q:[2,3,7]},{q:[3,4,5]}])},
 '5-1-u2-t7-2':{sourceItemId:'5-1-u2-e7-example-7-1',key:'orig51U2E7Example71',resultContract:'multi-value',answerVisualRequired:false,
  answerAssumption:'조건에 맞는 학생 수를 모두 구한다.',
  pool:mk(u2e71,[{it:[['사과',60,4],['귤',131,5],['감',100,2]]},{it:[['사과',51,3],['귤',86,6],['감',113,1]]},{it:[['사과',58,4],['귤',97,7],['감',128,2]]}])},
 '5-1-u2-t7-8':{sourceItemId:'5-1-u2-e7-mission-3',key:'orig51U2E7Mission3',resultContract:'single-value',answerVisualRequired:false,
  answerAssumption:'남거나 모자라는 개수는 학생 수보다 적다.',
  pool:mk(u2m3,[{it:[['사탕',28,'부족',2],['초콜릿',48,'남음',3],['과자',69,'부족',6]]},{it:[['사탕',37,'부족',5],['초콜릿',58,'남음',2],['과자',76,'부족',8]]},{it:[['사탕',38,'부족',4],['초콜릿',68,'남음',5],['과자',75,'부족',9]]}])},
 '5-1-u2-t8-11':{sourceItemId:'5-1-u2-e8-mission-6',key:'orig51U2E8Mission6',resultContract:'multi-value',answerVisualRequired:false,
  answerAssumption:'조건에 맞는 (㉮, ㉯, ㉰)를 모두 구한다.',
  pool:mk(u2e8m6,[{P:210,g:10,L:150},{P:60,g:4,L:84},{P:126,g:6,L:210}])},
 '5-1-u3-t1-4':{sourceItemId:'5-1-u3-e1-example-1-3',key:'orig51U3E1Example13',resultContract:'single-value',answerVisualRequired:false,
  pool:mk(u3e13,[{expr:'1+(7+2)×3−(6+4)÷5',steps:'1 + 9 × 3 − 10 ÷ 5 = 1 + 27 − 2',ans:26},
   {expr:'9+(4+3)×8−(1+7)÷2',steps:'9 + 7 × 8 − 8 ÷ 2 = 9 + 56 − 4',ans:61},
   {expr:'2+(5+1)×6−(8+7)÷3',steps:'2 + 6 × 6 − 15 ÷ 3 = 2 + 36 − 5',ans:33}])},
 '5-1-u3-t1-5':{sourceItemId:'5-1-u3-e1-example-1-4',key:'orig51U3E1Example14',resultContract:'single-value',answerVisualRequired:false,
  pool:mk(u3e14,[{m:3,d:5},{m:7,d:8},{m:4,d:9}])},
 '5-1-u3-t1-8':{sourceItemId:'5-1-u3-e1-mission-3',key:'orig51U3E1Mission3',resultContract:'single-value',answerVisualRequired:false,
  pool:mk(u3m3,[{expr:'3+4+5−8',steps:'3 + 4 + 5 − 8',ans:4},{expr:'9−2+6×3',steps:'9 − 2 + 18',ans:25},{expr:'7×8÷4−1',steps:'56 ÷ 4 − 1 = 14 − 1',ans:13}])},
 '5-1-u3-t1-11':{sourceItemId:'5-1-u3-e1-mission-6',key:'orig51U3E1Mission6',resultContract:'single-value',answerVisualRequired:false,
  pool:mk(u3m6,[{h:[3,1,3,0]},{h:[2,3,1,0]},{h:[1,4,2,0]}])},
 '5-1-u3-t2':{sourceItemId:'5-1-u3-e2-exploration',key:'orig51U3E2Exploration',resultContract:'multi-value',answerVisualRequired:false,
  pool:mk(u3x2,[{c:1,ask:12},{c:3,ask:10},{c:2,ask:14}])},
 '5-1-u3-t2-9':{sourceItemId:'5-1-u3-e2-mission-5',key:'orig51U3E2Mission5',resultContract:'multi-value',answerVisualRequired:false,
  pool:mk(u3e2m5,[{s:200,d:10},{s:150,d:15},{s:120,d:20}])},
 '5-1-u3-t3-2':{sourceItemId:'5-1-u3-e3-example-3-1',key:'orig51U3E3Example31',resultContract:'multi-value',answerVisualRequired:false,
  answerAssumption:'색종이의 테두리는 그린 사각형으로 세지 않고, 삼각형은 크기에 관계없이 모두 센다.',
  pool:mk(u3e31,[{ask:6},{ask:9},{ask:13}])},
 '5-1-u3-t3-3':{sourceItemId:'5-1-u3-e3-example-3-2',key:'orig51U3E3Example32',resultContract:'multi-value',answerVisualRequired:false,
  pool:mk(u3e32,[{ask:10},{ask:12},{ask:15}])},
 '5-1-u3-t3-4':{sourceItemId:'5-1-u3-e3-example-3-3',key:'orig51U3E3Example33',resultContract:'multi-value',answerVisualRequired:false,
  answerAssumption:'□는 세로로 놓인 종이 수, ○는 가로로 놓인 종이 수이고 종이는 그림의 순서대로 붙여 나간다.',
  pool:mk(u3e33,[{n:9},{n:7},{n:11}])},
 '5-1-u3-t3-9':{sourceItemId:'5-1-u3-e3-mission-5',key:'orig51U3E3Mission5',resultContract:'multi-value',answerVisualRequired:false,
  pool:mk(u3m5t,[{ask:8},{ask:11},{ask:15}])},
 '5-1-u3-t3-10':{sourceItemId:'5-1-u3-e3-mission-6',key:'orig51U3E3Mission6',resultContract:'single-value',answerVisualRequired:false,
  pool:mk(u3m6t,[{s:3,per:204},{s:3,per:240},{s:4,per:368}])},
 '5-1-u4-t1-11':{sourceItemId:'5-1-u4-e1-mission-6',key:'orig51U4E1Mission6',resultContract:'single-value',answerVisualRequired:false,
  pool:mk(u4m6,[{a:4,b:7,c:1,d:4},{a:9,b:11,c:1,d:3},{a:8,b:9,c:1,d:2}])},
 '5-1-u5-t4':{sourceItemId:'5-1-u5-e4-exploration-1',key:'orig51U5E4Exploration1',resultContract:'single-value',answerVisualRequired:false,
  answerAssumption:'여러 표현 중 세 분모 중 가장 큰 분모가 가장 작은 것을 답한다.',
  pool:mk(uf,[{n:3,d:7,reps:[[3,11,231],[3,12,84],[3,14,42],[3,15,35],[4,6,84],[4,7,28]],pick:[4,7,28]},
   {n:4,d:7,reps:[[2,15,210],[2,16,112],[2,18,63],[2,21,42],[3,6,14]],pick:[3,6,14]},
   {n:5,d:11,reps:[[3,9,99],[3,11,33],[4,5,220]],pick:[3,11,33]}])},
 '5-1-u5-t4-11':{sourceItemId:'5-1-u5-e4-mission-5',key:'orig51U5E4Mission5',resultContract:'single-value',answerVisualRequired:false,
  answerAssumption:'여러 표현 중 세 분모 중 가장 큰 분모가 가장 작은 것을 답한다.',
  pool:mk(uf,[{n:7,d:9,reps:[[2,4,36],[2,6,9]],pick:[2,6,9]},
   {n:7,d:11,reps:[[2,8,88],[2,11,22]],pick:[2,11,22]},
   {n:11,d:15,reps:[[2,5,30],[2,6,15]],pick:[2,6,15]}])},
};
function build(id,variant){const it=ITEMS[id],sid=it.sourceItemId,i=((variant|0)%it.pool.length+it.pool.length)%it.pool.length,p=it.pool[i];
 return {prompt:wrap(sid,i,p.prompt),answer:p.answer,solution:wrap(sid,i,p.solution),...(p.answerVisual?{answerVisual:p.answerVisual,answerKeyVisual:true}:{}),
  automaticGrading:false,resultContract:it.resultContract||'single-value',sourceItemId:sid,typeId:id,generator:it.key,generationMode:'fixed-verified-pool',
  verifiedPoolIndex:i,variant:i,verifiedVariantCount:it.pool.length,verifiedVariantTarget:3,sourceStructurePreserved:true,sourceExact:false,
  publisherAnswerVerified:false,officialAnswerVerified:false,answerVisualRequired:!!it.answerVisualRequired,...(it.answerAssumption?{answerAssumption:it.answerAssumption}:{})};}
function install(target){const api=target&&target.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;
 const flag='__orig45_'+GROUP.replace(/-/g,'_');if(api[flag])return true;
 const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),keys=new Set(Object.values(ITEMS).map(x=>x.key));
 const owns=t=>t&&(ITEMS[t.id]||keys.has(t.generatorKey));
 const ok=t=>{const it=t&&ITEMS[t.id];return !!it&&t.sourceItemId===it.sourceItemId&&t.generatorKey===it.key&&t.reviewLocked===false&&t.sourceVerified===true;};
 api.generatorKey=function(t){return owns(t)?(ok(t)?ITEMS[t.id].key:''):pk(t);};
 api.generate=function(t,rank,difficulty,seed,variant){return owns(t)?(ok(t)?build(t.id,variant===undefined?0:variant):null):pg(t,rank,difficulty,seed,variant);};
 if(Array.isArray(api.names))keys.forEach(k=>{if(!api.names.includes(k))api.names.push(k);});
 Object.defineProperty(api,flag,{value:true});return true;}
const exported=Object.freeze({GROUP,ITEMS,build,install});
root['HSE_ORIG45_'+GROUP.replace(/-/g,'_')]=exported;install(root);
})(typeof window!=='undefined'?window:globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
