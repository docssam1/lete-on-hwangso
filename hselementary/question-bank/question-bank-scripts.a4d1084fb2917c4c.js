
try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CONGRUENCE_PAGE31 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const definitions = Object.freeze([
    Object.freeze({ sourceItemId: "5-2-u3-e4-example-2", generatorKey: "source52EquilateralAngleChaseExample2", publicReady: true }),
    Object.freeze({ sourceItemId: "5-2-u3-e4-mission-1", generatorKey: "source52SquareAnglePage31Mission1", publicReady: true }),
    Object.freeze({ sourceItemId: "5-2-u3-e4-mission-2", generatorKey: "source52SemicircleAnglePage31Mission2", publicReady: true }),
    Object.freeze({ sourceItemId: "5-2-u3-e4-mission-3", generatorKey: "source52EquilateralRotationPage31Mission3", publicReady: true }),
    Object.freeze({ sourceItemId: "5-2-u3-e4-mission-4", generatorKey: "source52SquareTrisectionAreaPage31Mission4", publicReady: true }),
    Object.freeze({ sourceItemId: "5-2-u3-e4-mission-5", generatorKey: "source52CongruentTriangleAreaPage31Mission5", publicReady: true }),
    Object.freeze({ sourceItemId: "5-2-u3-e4-mission-6", generatorKey: "source52TrapezoidMidpointPage31Mission6", publicReady: true }),
    Object.freeze({ sourceItemId: "5-2-u3-e4-mission-6-original", generatorKey: "source52TrapezoidMidpointPage31Mission6Original", publicReady: true }),
    Object.freeze({ sourceItemId: "5-2-u3-e4-mission-3-original", generatorKey: "source52EquilateralRotationPage31Mission3Original", publicReady: true }),
    Object.freeze({ sourceItemId: "5-2-u3-e4-mission-4-original", generatorKey: "source52SquareTrisectionAreaPage31Mission4Original", publicReady: true }),
    Object.freeze({ sourceItemId: "5-2-u3-e4-mission-5-original", generatorKey: "source52CongruentTriangleAreaPage31Mission5Original", publicReady: true }),
    Object.freeze({ sourceItemId: "5-2-u3-e4-mission-1-original", generatorKey: "source52SquareAnglePage31Mission1Original", publicReady: true }),
    Object.freeze({ sourceItemId: "5-2-u3-e4-mission-2-original", generatorKey: "source52SemicircleAnglePage31Mission2Original", publicReady: true }),
    Object.freeze({ sourceItemId: "5-2-u3-e4-example-2-original", generatorKey: "source52EquilateralAngleChaseExample2Original", publicReady: true })
  ]);
  const squareAlphas = [9, 14, 19];
  const circleBaseVertices = [48, 57, 72];
  const triangleBaseTargets = [128, 136, 152];
  const areaBaseHeights = [10, 14, 18];
  const areaBaseWidths = [6, 10, 14];
  const trapezoidTopBases = [12, 16, 20, 24];
  const trapezoidBottomBases = [8, 10, 14, 18];
  const trapezoidBaseHeights = [6, 8, 10, 12];
  const difficultyDeltas = [-2, 0, 2];
  const equilateralExampleAlphas = [28, 34, 40, 24];
  const equilateralExampleBetas = [22, 24, 26, 30];
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const point = (x, y) => `${Number(x.toFixed(2))},${Number(y.toFixed(2))}`;
  const rad = degree => degree * Math.PI / 180;
  const fmt = value => Number(value).toLocaleString("ko-KR");

  function angleMark(vertex, first, second, radius = 18) {
    const start = Math.atan2(first.y - vertex.y, first.x - vertex.x);
    const end = Math.atan2(second.y - vertex.y, second.x - vertex.x);
    let delta = (end - start + Math.PI * 3) % (Math.PI * 2) - Math.PI;
    if (Math.abs(delta) < 1e-6) delta = Math.PI / 18;
    const finish = start + delta;
    const a = { x: vertex.x + radius * Math.cos(start), y: vertex.y + radius * Math.sin(start) };
    const b = { x: vertex.x + radius * Math.cos(finish), y: vertex.y + radius * Math.sin(finish) };
    const sweep = delta >= 0 ? 1 : 0;
    const d = `M${point(a.x,a.y)} A${radius} ${radius} 0 0 ${sweep} ${point(b.x,b.y)}`;
    const middle = start + delta / 2;
    const label = { x: vertex.x + (radius + 12) * Math.cos(middle), y: vertex.y + (radius + 12) * Math.sin(middle) };
    return { d, label };
  }

  function equalTick(first, second, length = 11) {
    const dx = second.x - first.x, dy = second.y - first.y;
    const magnitude = Math.hypot(dx, dy) || 1;
    const middle = { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 };
    const px = -dy / magnitude * length / 2, py = dx / magnitude * length / 2;
    return `<line class="source52-equal-mark" x1="${(middle.x-px).toFixed(2)}" y1="${(middle.y-py).toFixed(2)}" x2="${(middle.x+px).toFixed(2)}" y2="${(middle.y+py).toFixed(2)}"/>`;
  }

  function equalDoubleTick(first, second, length = 11) {
    const dx = second.x - first.x, dy = second.y - first.y;
    const magnitude = Math.hypot(dx, dy) || 1;
    const ux = dx / magnitude, uy = dy / magnitude;
    const px = -uy * length / 2, py = ux * length / 2;
    const middle = { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 };
    return [-3, 3].map(offset => {
      const x = middle.x + ux * offset, y = middle.y + uy * offset;
      return `<line class="source52-equal-mark" x1="${(x-px).toFixed(2)}" y1="${(y-py).toFixed(2)}" x2="${(x+px).toFixed(2)}" y2="${(y+py).toFixed(2)}"/>`;
    }).join("");
  }

  // 2026-11-30 원본 p.31 Mission 1처럼 목표각 ∠ㄹㅁㅂ은 "㉠" 글자 대신 회색 음영 부채꼴로 둔다.
  function squareDiagram(alpha, beta) {
    const g = { x: 70, y: 38 }, n = { x: 410, y: 38 }, d = { x: 410, y: 378 }, l = { x: 70, y: 378 };
    const side = n.x - g.x;
    const m = { x: l.x, y: g.y + side * Math.tan(rad(alpha)) };
    const b = { x: d.x - side * Math.tan(rad(beta)), y: d.y };
    const square = `${point(g.x,g.y)} ${point(n.x,n.y)} ${point(d.x,d.y)} ${point(l.x,l.y)}`;
    const alphaMark = angleMark(n,g,m,22), betaMark = angleMark(n,d,b,22), targetMark = angleMark(m,n,b,22);
    return `<svg class="source52-p31-diagram source52-p31-square" data-source52-figure="square-angle" viewBox="0 0 480 440" role="img" aria-label="정사각형 안에서 두 선분이 만나는 각 그림" xmlns="http://www.w3.org/2000/svg"><polygon points="${square}"/><line x1="${n.x}" y1="${n.y}" x2="${m.x}" y2="${m.y}"/><line x1="${n.x}" y1="${n.y}" x2="${b.x}" y2="${b.y}"/><line x1="${m.x}" y1="${m.y}" x2="${b.x}" y2="${b.y}"/><path class="source52-angle-mark" d="${alphaMark.d}"/><path class="source52-angle-mark" d="${betaMark.d}"/><path class="source52-target-shade" d="M${point(m.x,m.y)} L${targetMark.d.slice(1)} Z" style="fill:#c8c8c8;stroke:none"/><path class="source52-angle-mark" d="${targetMark.d}"/><text class="source52-angle-label" style="paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round" x="${Number((alphaMark.label.x-10).toFixed(1))}" y="${Number((alphaMark.label.y+4).toFixed(1))}">${alpha}°</text><text class="source52-angle-label" style="paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round" x="${Number((betaMark.label.x-8).toFixed(1))}" y="${Number((betaMark.label.y+4).toFixed(1))}">${beta}°</text><text x="50" y="30">ㄱ</text><text x="418" y="30">ㄹ</text><text x="418" y="398">ㄷ</text><text x="48" y="398">ㄴ</text><text x="47" y="${Number((m.y+6).toFixed(1))}">ㅁ</text><text x="${Number((b.x+5).toFixed(1))}" y="400">ㅂ</text></svg>`;
  }

  function squareProofDiagram(alpha, beta) {
    const g = { x: 130, y: 270 }, n = { x: 370, y: 270 }, d = { x: 370, y: 510 }, l = { x: 130, y: 510 };
    const side = n.x - g.x;
    const m = { x: l.x, y: g.y + side * Math.tan(rad(alpha)) };
    const b = { x: d.x - side * Math.tan(rad(beta)), y: d.y };
    const s = { x: l.x + side * (1 - Math.tan(rad(alpha))), y: d.y };
    const e = { x: g.x, y: g.y - side * Math.tan(rad(beta)) };
    const square = `${point(g.x,g.y)} ${point(n.x,n.y)} ${point(d.x,d.y)} ${point(l.x,l.y)}`;
    const alphaMark = angleMark(n,g,m,19), betaMark = angleMark(n,d,b,19);
    return `<svg class="source52-p31-diagram source52-p31-proof-diagram" data-source52-figure="square-angle-proof" viewBox="0 0 500 560" role="img" aria-label="대각선 ㄴㄹ에 대한 대칭점 ㅅ과 ㄱㄴ을 연장해 만든 점 ㅇ을 표시한 풀이 그림" xmlns="http://www.w3.org/2000/svg"><polygon points="${square}"/><line class="source52-construction-line" x1="${l.x}" y1="${l.y}" x2="${n.x}" y2="${n.y}"/><line x1="${n.x}" y1="${n.y}" x2="${m.x}" y2="${m.y}"/><line x1="${n.x}" y1="${n.y}" x2="${b.x}" y2="${b.y}"/><line x1="${n.x}" y1="${n.y}" x2="${e.x}" y2="${e.y}"/><line class="source52-construction-line" x1="${e.x}" y1="${e.y}" x2="${g.x}" y2="${g.y}"/><line class="source52-construction-line" x1="${l.x}" y1="${l.y}" x2="${s.x}" y2="${s.y}"/>${equalTick(l,m)}${equalTick(l,s)}${equalDoubleTick(g,e)}${equalDoubleTick(d,b)}<path class="source52-angle-mark" d="${alphaMark.d}"/><path class="source52-angle-mark" d="${betaMark.d}"/><text x="108" y="266">ㄱ</text><text x="378" y="266">ㄹ</text><text x="378" y="535">ㄷ</text><text x="108" y="535">ㄴ</text><text x="108" y="${Number((m.y+7).toFixed(1))}">ㅁ</text><text x="${Number((b.x-24).toFixed(1))}" y="535">ㅂ</text><text x="${Number((s.x+7).toFixed(1))}" y="535">ㅅ</text><text x="108" y="${Number((e.y-6).toFixed(1))}">ㅇ</text></svg>`;
  }

  function circlePoint(cx, cy, radius, angle) {
    return { x: cx + radius * Math.cos(rad(angle)), y: cy - radius * Math.sin(rad(angle)) };
  }
  // 2026-11-30 원본 p.31 Mission 2: 문제 그림(bookStyle)은 반원 안을 회색으로 칠하고 같은 길이 표시·중심 점·목표각 호·x/㉠ 힌트를 두지 않는다(풀이 그림은 그대로).
  function semicircleDiagram(baseVertexAngle, x, centralArc, showHints = true, showMarker = showHints, bookStyle = false) {
    const cx = 250, cy = 260, r = 190;
    const g = circlePoint(cx,cy,r,180), rr = circlePoint(cx,cy,r,180-x), m = circlePoint(cx,cy,r,2*x), b = circlePoint(cx,cy,r,x), n = circlePoint(cx,cy,r,0);
    const labels = (p, text, dx, dy) => `<text x="${Number((p.x+dx).toFixed(2))}" y="${Number((p.y+dy).toFixed(2))}">${text}</text>`;
    const givenMark = angleMark(rr,{x:cx,y:cy},m,16);
    const targetMark = angleMark(m,rr,b,17);
    const firstEqual = `<line class="source52-equal-mark" x1="${g.x}" y1="${g.y}" x2="${rr.x}" y2="${rr.y}"/>`;
    const xOne = { x: cx + 45*Math.cos(rad(1.5*x)), y: cy - 45*Math.sin(rad(1.5*x)) };
    const xTwo = { x: cx + 68*Math.cos(rad(x/2)), y: cy - 68*Math.sin(rad(x/2)) };
    return `<svg class="source52-p31-diagram source52-p31-circle" data-source52-figure="semicircle-angle" data-central-arc="${centralArc}" viewBox="0 0 500 330" role="img" aria-label="지름 ㄱㄷㄴ, 같은 현 ㄱㄹ과 ㅁㅂ, 같은 중심각, 목표각 ${showMarker ? "㉠" : "ㄹㅁㅂ"}을 표시한 반원" xmlns="http://www.w3.org/2000/svg">${bookStyle ? `<path class="source52-semicircle-shade" d="M${point(g.x,g.y)} A${r} ${r} 0 0 1 ${point(n.x,n.y)} Z" style="fill:#d6d6d6;stroke:none"/>` : ""}<path class="source52-circle-arc" d="M${point(g.x,g.y)} A${r} ${r} 0 0 1 ${point(n.x,n.y)}"/><line x1="${g.x}" y1="${g.y}" x2="${n.x}" y2="${n.y}"/><line x1="${cx}" y1="${cy}" x2="${rr.x}" y2="${rr.y}"/><line x1="${cx}" y1="${cy}" x2="${m.x}" y2="${m.y}"/><line x1="${cx}" y1="${cy}" x2="${b.x}" y2="${b.y}"/><line x1="${g.x}" y1="${g.y}" x2="${rr.x}" y2="${rr.y}"/><line x1="${rr.x}" y1="${rr.y}" x2="${m.x}" y2="${m.y}"/><line x1="${m.x}" y1="${m.y}" x2="${b.x}" y2="${b.y}"/><line x1="${b.x}" y1="${b.y}" x2="${n.x}" y2="${n.y}"/>${bookStyle ? "" : `${equalTick(g,rr)}${equalTick(m,b)}<circle cx="${cx}" cy="${cy}" r="4"/>`}<path class="source52-angle-mark" d="${givenMark.d}"/>${bookStyle ? "" : `<path class="source52-angle-mark" d="${targetMark.d}"/>`}<text x="${cx+8}" y="${cy+18}">ㄷ</text>${labels(g,"ㄱ",-20,18)}${labels(rr,"ㄹ",-14,-10)}${labels(m,"ㅁ",-4,-12)}${labels(b,"ㅂ",-1,-12)}${labels(n,"ㄴ",8,18)}<text class="source52-angle-label" x="${Number((givenMark.label.x-16).toFixed(1))}" y="${Number((givenMark.label.y+4).toFixed(1))}">${baseVertexAngle}°</text>${showHints ? `<text class="source52-angle-label" x="${Number(xOne.x.toFixed(1))}" y="${Number(xOne.y.toFixed(1))}">x</text><text class="source52-angle-label" x="${Number(xTwo.x.toFixed(1))}" y="${Number(xTwo.y.toFixed(1))}">x</text>` : ""}${showMarker ? `<text class="source52-target-label" x="${Number((targetMark.label.x-8).toFixed(1))}" y="${Number((targetMark.label.y+4).toFixed(1))}">㉠</text>` : ""}</svg>`;
  }

  function equilateralDiagram(target, delta) {
    const d = { x: 80, y: 175 }, dm = 146;
    const angleAtD = delta;
    const dn = dm * Math.sin(rad(target)) / Math.sin(rad(target + angleAtD));
    const n = { x: d.x + dn, y: d.y };
    const g = { x: d.x + dn * Math.cos(rad(-60)), y: d.y - dn * Math.sin(rad(-60)) };
    const m = { x: d.x + dm * Math.cos(rad(angleAtD)), y: d.y - dm * Math.sin(rad(angleAtD)) };
    const r0 = { x: d.x + dm * Math.cos(rad(angleAtD - 60)), y: d.y - dm * Math.sin(rad(angleAtD - 60)) };
    // 2026-11-30 원본 p.31 Mission 3과 같은 방향(ㄱ 위, ㄴ 왼쪽 아래, ㄷ 오른쪽 아래, ㅁ 아래)이 되도록 ㄷ을 중심으로 180° 돌려 그린다.
    const turn = p => ({ x: 2 * d.x - p.x, y: 2 * d.y - p.y });
    const n0 = { ...n }, g0 = { ...g }, m0 = { ...m };
    const r = turn(r0); Object.assign(n, turn(n0)); Object.assign(g, turn(g0)); Object.assign(m, turn(m0));
    const a = (p,q) => `<line x1="${p.x.toFixed(2)}" y1="${p.y.toFixed(2)}" x2="${q.x.toFixed(2)}" y2="${q.y.toFixed(2)}"/>`;
    const text = (p,label,dx,dy) => `<text x="${(p.x+dx).toFixed(2)}" y="${(p.y+dy).toFixed(2)}">${label}</text>`;
    const givenMark = angleMark(m,n,d,18);
    const targetMark = angleMark(r,g,m,18);
    const points = [d,n,g,m,r,givenMark.label,targetMark.label];
    const left = Math.floor(Math.min(...points.map(p=>p.x))-38), top = Math.floor(Math.min(...points.map(p=>p.y))-38);
    const right = Math.ceil(Math.max(...points.map(p=>p.x))+38), bottom = Math.ceil(Math.max(...points.map(p=>p.y))+38);
    return `<svg class="source52-p31-diagram source52-p31-equilateral" data-source52-figure="equilateral-rotation" data-target-angle="${target}" viewBox="${left} ${top} ${right-left} ${bottom-top}" role="img" aria-label="공통 꼭짓점 ㄷ을 둔 두 정삼각형, 주어진 각과 목표각 ㄱㄹㅁ 그림" xmlns="http://www.w3.org/2000/svg">${a(d,n)}${a(n,g)}${a(g,d)}${a(d,m)}${a(m,r)}${a(r,d)}${a(m,n)}${a(r,g)}<path class="source52-angle-mark" d="${givenMark.d}"/><path class="source52-angle-mark" d="${targetMark.d}"/><text class="source52-angle-label" style="paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round" x="${(givenMark.label.x-20).toFixed(2)}" y="${(givenMark.label.y+4).toFixed(2)}">${target}°</text>${text(g,"ㄱ",-6,-12)}${text(n,"ㄴ",-22,16)}${text(d,"ㄷ",8,16)}${text(r,"ㄹ",10,-4)}${text(m,"ㅁ",-6,24)}</svg>`;
  }

  // 원문의 방향과 각 ㉮ 표시를 유지한다. 길이는 각도 조건을 만족하도록 재구성한다.
  function equilateralMission3OriginalDiagram() {
    const d = {x: 300, y: 300}, dm = 75, delta = 25;
    const dn = dm * Math.sin(rad(140)) / Math.sin(rad(140 + delta));
    const n = {x: d.x-dn, y:d.y};
    const g = {x:d.x-dn*Math.cos(rad(-60)), y:d.y+dn*Math.sin(rad(-60))};
    const m = {x:d.x-dm*Math.cos(rad(delta)), y:d.y+dm*Math.sin(rad(delta))};
    const r = {x:d.x-dm*Math.cos(rad(delta-60)), y:d.y+dm*Math.sin(rad(delta-60))};
    const line = (a,b) => `<line x1="${a.x.toFixed(2)}" y1="${a.y.toFixed(2)}" x2="${b.x.toFixed(2)}" y2="${b.y.toFixed(2)}"/>`;
    const label = (p,t,dx,dy) => `<text x="${(p.x+dx).toFixed(2)}" y="${(p.y+dy).toFixed(2)}">${t}</text>`;
    const mark = angleMark(r,g,m,18);
    return `<svg class="source52-p31-diagram source52-p31-equilateral" data-source52-figure="equilateral-rotation-original" data-g="${point(g.x,g.y)}" data-n="${point(n.x,n.y)}" data-d="${point(d.x,d.y)}" data-r="${point(r.x,r.y)}" data-m="${point(m.x,m.y)}" viewBox="65 90 260 255" role="img" aria-label="원문의 두 정삼각형과 각 ㉮" xmlns="http://www.w3.org/2000/svg">${line(g,n)}${line(n,d)}${line(d,g)}${line(d,r)}${line(r,m)}${line(m,d)}${line(n,m)}${line(g,r)}<path class="source52-angle-mark" d="${mark.d}"/><text class="source52-target-label" x="${(mark.label.x-12).toFixed(2)}" y="${(mark.label.y+4).toFixed(2)}">㉮</text>${label(g,"ㄱ",-8,-10)}${label(n,"ㄴ",-20,10)}${label(d,"ㄷ",8,10)}${label(r,"ㄹ",8,-5)}${label(m,"ㅁ",-8,24)}</svg>`;
  }

  function buildMission3Original() {
    const prompt = `<div class="source52-p31-question"><p>다음 삼각형 ㄱㄴㄷ과 삼각형 ㄷㄹㅁ은 정삼각형이고 각 ㄴㅁㄷ이 140°일 때, 각 ㉮의 크기를 구하여라.</p>${equilateralMission3OriginalDiagram()}</div>`;
    const solution = `<div class="source52-p31-solution"><ol><li>점 ㄷ을 중심으로 60° 회전하면 ㄴ은 ㄱ으로, ㅁ은 ㄹ로 옮겨집니다. 따라서 ∠ㄱㄹㄷ=∠ㄴㅁㄷ=140°입니다.</li><li>정삼각형 ㄷㄹㅁ에서 ∠ㄷㄹㅁ=60°입니다. 점 ㄹ 둘레의 각의 합은 360°이므로 각 ㉮는 360°−140°−60°=<b>160°</b>입니다.</li></ol></div>`;
    return result("5-2-u3-e4-mission-3-original",0,0,prompt,"160°",solution,{targetAngle:140,rotationDegrees:60,answer:160},false,answerVisual("각 ㉮","160°","∠ㄱㄹㅁ"));
  }

  // 2026-11-30 원본 p.30 예제 4-2처럼 문제 그림의 목표각 ∠ㄴㅁㄱ은 "㉠" 글자 대신 회색 음영 부채꼴로 둔다(풀이 그림은 그대로).
  function equilateralExampleDiagram(alpha, beta, showCorrespondingAngle = false, original = false) {
    const n = { x: 88, y: 338 }, d = { x: 428, y: 338 };
    const side = d.x - n.x;
    const g = { x: (n.x + d.x) / 2, y: n.y - side * Math.sqrt(3) / 2 };
    const innerSide = side * Math.sin(rad(beta)) / Math.sin(rad(alpha + beta));
    const m = { x: n.x + innerSide * Math.cos(rad(alpha - 60)), y: n.y + innerSide * Math.sin(rad(alpha - 60)) };
    const r = { x: n.x + innerSide * Math.cos(rad(alpha)), y: n.y + innerSide * Math.sin(rad(alpha)) };
    const line = (a, b) => `<line x1="${a.x.toFixed(2)}" y1="${a.y.toFixed(2)}" x2="${b.x.toFixed(2)}" y2="${b.y.toFixed(2)}"/>`;
    const label = (p, text, dx, dy) => `<text x="${(p.x + dx).toFixed(2)}" y="${(p.y + dy).toFixed(2)}">${text}</text>`;
    const alphaMark = angleMark(n, g, m, 22), betaMark = angleMark(d, n, r, 22), targetMark = angleMark(m, n, g, 22);
    const alphaLabel = { x: n.x + (alphaMark.label.x - n.x) * 2.2, y: n.y + (alphaMark.label.y - n.y) * 2.2 };
    const betaLabel = { x: d.x + (betaMark.label.x - d.x) * 2.4, y: d.y + (betaMark.label.y - d.y) * 2.4 };
    const correspondingMark = showCorrespondingAngle ? angleMark(r, n, d, 22) : null;
    const target = 180 - alpha - beta;
    return `<svg class="source52-p31-diagram source52-p31-equilateral-example" data-source52-figure="equilateral-angle-chase-example2" data-alpha="${alpha}" data-beta="${beta}" data-target-angle="${target}" data-n="${point(n.x,n.y)}" data-d="${point(d.x,d.y)}" data-g="${point(g.x,g.y)}" data-m="${point(m.x,m.y)}" data-r="${point(r.x,r.y)}" viewBox="${original ? "50 5 420 455" : "0 0 520 500"}" role="img" aria-label="정삼각형 ㄱㄴㄷ과 ㄴㄹㅁ, 주어진 두 각과 목표각 그림" xmlns="http://www.w3.org/2000/svg">${line(g,n)}${line(n,d)}${line(d,g)}${line(n,m)}${line(m,r)}${line(r,n)}${line(m,g)}${line(d,r)}<path class="source52-angle-mark" d="${alphaMark.d}"/><path class="source52-angle-mark" d="${betaMark.d}"/><path class="source52-angle-mark" d="${targetMark.d}"/>${correspondingMark ? `<path class="source52-angle-mark source52-corresponding-angle-mark" d="${correspondingMark.d}"/>` : ""}<text class="source52-angle-label" text-anchor="middle" x="${alphaLabel.x.toFixed(2)}" y="${(alphaLabel.y + 4).toFixed(2)}">${alpha}°</text><text class="source52-angle-label" text-anchor="middle" x="${betaLabel.x.toFixed(2)}" y="${(betaLabel.y + 4).toFixed(2)}">${beta}°</text>${showCorrespondingAngle ? `<text class="source52-target-label" x="${(targetMark.label.x - 8).toFixed(2)}" y="${(targetMark.label.y + 4).toFixed(2)}">㉠</text>` : `<path class="source52-target-shade" d="M${m.x.toFixed(2)} ${m.y.toFixed(2)} L${targetMark.d.slice(1)} Z" style="fill:#c8c8c8;stroke:none"/>`}${correspondingMark ? `<text class="source52-target-label" x="${(correspondingMark.label.x - 8).toFixed(2)}" y="${(correspondingMark.label.y + 4).toFixed(2)}">㉠</text>` : ""}${label(g,"ㄱ",-9,-10)}${label(n,"ㄴ",-20,24)}${label(d,"ㄷ",8,24)}${label(r,"ㄹ",8,20)}${label(m,"ㅁ",9,-8)}</svg>`;
  }

  function buildEquilateralExample2(variant, offset, original = false) {
    const alpha = original ? 35 : equilateralExampleAlphas[variant];
    const beta = original ? 20 : equilateralExampleBetas[variant] + difficultyDeltas[offset + 1];
    const firstAtN = 60 - alpha;
    const secondAtN = 60 - firstAtN;
    const target = 180 - alpha - beta;
    const prompt = original ? `<div class="source52-p31-question"><p>오른쪽 그림에서 삼각형 ㄱㄴㄷ과 삼각형 ㄴㄹㅁ은 정삼각형이다. 각 ㄴㅁㄱ의 크기를 구하여라.</p>${equilateralExampleDiagram(alpha,beta,false,true)}</div>` : `<div class="source52-p31-question"><p>정삼각형 ㄱㄴㄷ과 정삼각형 ㄴㄹㅁ이 있습니다. ∠ㄱㄴㅁ=${alpha}°, ∠ㄴㄷㄹ=${beta}°일 때 ∠ㄴㅁㄱ의 크기를 구하세요.</p>${equilateralExampleDiagram(alpha,beta)}</div>`;
    const solution = `<div class="source52-p31-solution"><ol><li>△ㄱㄴㄷ은 정삼각형이므로 ∠ㄱㄴㄷ=60°입니다. 따라서 ∠ㅁㄴㄷ=60°−${alpha}°=${firstAtN}°입니다.</li><li>△ㄴㄹㅁ도 정삼각형이므로 ∠ㄹㄴㅁ=60°입니다. 그러므로 △ㄴㄷㄹ의 ∠ㄴ은 60°−${firstAtN}°=${secondAtN}°입니다.</li><li>△ㄴㄷㄹ에서 세 각의 합은 180°입니다. 따라서 ∠ㄴㄹㄷ=180°−${secondAtN}°−${beta}°=${target}°입니다.</li><li>ㄴ을 중심으로 시계 방향 60° 회전하면 ㅁ은 ㄹ로, ㄱ은 ㄷ으로 옮겨집니다. 회전은 각의 크기를 보존하므로 ∠ㄴㅁㄱ=∠ㄴㄹㄷ=${target}°입니다.</li></ol>${equilateralExampleDiagram(alpha,beta,true)}</div>`;
    return result(original ? "5-2-u3-e4-example-2-original" : "5-2-u3-e4-example-2",variant,offset,prompt,`${target}°`,solution,{alpha,beta,firstAtN,secondAtN,target,rotationDegrees:60},false,answerVisual("정삼각형 회전으로 구한 목표각",`${target}°`));
  }

  // 2026-11-30 원본 p.31 Mission 5처럼 ㄱㄴ·ㅁㄹ 길이는 바깥으로 부푼 점선 호와 그 옆 글자로 나타낸다.
  function congruentTriangleAreaDiagram(height, width) {
    const total = height + width;
    const scale = 228 / total;
    const baseline = 302;
    const n = { x: 132, y: baseline };
    const d = { x: n.x + width * scale, y: baseline };
    const r = { x: n.x + total * scale, y: baseline };
    const g = { x: n.x, y: baseline - height * scale };
    const m = { x: r.x, y: baseline - width * scale };
    const pointString = p => point(p.x, p.y);
    const rightAngle = (p, dx, dy, size = 13) => `<path class="source52-right-angle-mark" d="M${point(p.x + dx * size,p.y)} L${point(p.x + dx * size,p.y + dy * size)} L${point(p.x,p.y + dy * size)}"/>`;
    return `<svg class="source52-p31-diagram source52-p31-area" data-source52-figure="congruent-triangle-area" data-height="${height}" data-width="${width}" data-g="${pointString(g)}" data-d="${pointString(d)}" data-m="${pointString(m)}" data-n="${pointString(n)}" data-r="${pointString(r)}" viewBox="0 0 500 370" role="img" aria-label="서로 합동인 두 직각삼각형이 이어져 있고, 가운데 삼각형 ㄱㄷㅁ의 넓이를 구하는 그림" xmlns="http://www.w3.org/2000/svg"><polygon class="source52-area-target" points="${pointString(g)} ${pointString(d)} ${pointString(m)}"/><line x1="${n.x}" y1="${n.y}" x2="${g.x}" y2="${g.y}"/><line x1="${n.x}" y1="${n.y}" x2="${d.x}" y2="${d.y}"/><line x1="${d.x}" y1="${d.y}" x2="${g.x}" y2="${g.y}"/><line x1="${d.x}" y1="${d.y}" x2="${r.x}" y2="${r.y}"/><line x1="${r.x}" y1="${r.y}" x2="${m.x}" y2="${m.y}"/><line x1="${d.x}" y1="${d.y}" x2="${m.x}" y2="${m.y}"/>${rightAngle(n,1,-1)}${rightAngle(r,-1,-1)}<path class="source52-measure-guide" d="M${point(g.x,g.y)} Q${point(g.x-34,(g.y+n.y)/2)} ${point(n.x,n.y)} M${point(m.x,m.y)} Q${point(m.x+30,(m.y+r.y)/2)} ${point(r.x,r.y)}" style="fill:none;stroke:#222;stroke-width:1.1;stroke-dasharray:4 3"/><text x="${g.x-26}" y="${g.y-4}">ㄱ</text><text x="${n.x-27}" y="${n.y+24}">ㄴ</text><text x="${d.x-10}" y="${d.y+24}">ㄷ</text><text x="${r.x+7}" y="${r.y+24}">ㄹ</text><text x="${m.x+7}" y="${m.y+4}">ㅁ</text><text class="source52-length-label" x="${n.x-20}" y="${(g.y+n.y)/2+5}" style="text-anchor:end">${height} cm</text><text class="source52-length-label" x="${r.x+18}" y="${(m.y+r.y)/2+5}" style="text-anchor:start">${width} cm</text></svg>`;
  }

  function congruentTriangleAreaProofDiagram(height, width) {
    const total = height + width;
    const scale = 228 / total;
    const baseline = 302;
    const n = { x: 76, y: baseline };
    const d = { x: n.x + width * scale, y: baseline };
    const r = { x: n.x + total * scale, y: baseline };
    const g = { x: n.x, y: baseline - height * scale };
    const m = { x: r.x, y: baseline - width * scale };
    const pointString = p => point(p.x, p.y);
    return `<svg class="source52-p31-diagram source52-p31-area-proof" viewBox="0 0 500 370" role="img" aria-label="점 ㅂ을 더해 직사각형을 만들고 삼각형 ㄱㄷㅁ을 남긴 넓이 풀이 그림" xmlns="http://www.w3.org/2000/svg"><polygon class="source52-area-target" points="${pointString(g)} ${pointString(d)} ${pointString(m)}"/><rect class="source52-construction-line" x="${n.x}" y="${g.y}" width="${total*scale}" height="${height*scale}"/><line x1="${n.x}" y1="${n.y}" x2="${g.x}" y2="${g.y}"/><line x1="${n.x}" y1="${n.y}" x2="${d.x}" y2="${d.y}"/><line x1="${d.x}" y1="${d.y}" x2="${g.x}" y2="${g.y}"/><line x1="${d.x}" y1="${d.y}" x2="${r.x}" y2="${r.y}"/><line x1="${r.x}" y1="${r.y}" x2="${m.x}" y2="${m.y}"/><line x1="${d.x}" y1="${d.y}" x2="${m.x}" y2="${m.y}"/><text x="${g.x-25}" y="${g.y-4}">ㄱ</text><text x="${n.x-26}" y="${n.y+24}">ㄴ</text><text x="${d.x-10}" y="${d.y+24}">ㄷ</text><text x="${r.x+8}" y="${r.y+24}">ㄹ</text><text x="${m.x+8}" y="${m.y+3}">ㅁ</text><text x="${r.x+8}" y="${g.y+4}">ㅂ</text></svg>`;
  }

  function buildMission5(variant, offset, original = false) {
    const height = original ? 16 : areaBaseHeights[variant] + 2 * offset;
    const width = original ? 8 : areaBaseWidths[variant];
    const totalWidth = height + width;
    const topGap = height - width;
    const leftCorner = height * width / 2;
    const rightCorner = height * width / 2;
    const topCorner = totalWidth * topGap / 2;
    const rectangleArea = height * totalWidth;
    const answer = rectangleArea - leftCorner - rightCorner - topCorner;
    const prompt = `<div class="source52-p31-question"><p>삼각형 ㄱㄴㄷ과 삼각형 ㄷㄹㅁ은 서로 합동입니다. ㄱㄴ=${height}cm, ㄹㅁ=${width}cm일 때 삼각형 ㄱㄷㅁ의 넓이를 구하세요.</p>${congruentTriangleAreaDiagram(height,width)}</div>`;
    const solution = `<div class="source52-p31-solution"><ol><li>합동 표기 순서대로 대응점을 맞추면 ㄱ↔ㄷ, ㄴ↔ㄹ, ㄷ↔ㅁ입니다.<br>따라서 ㄴㄷ=ㄹㅁ=${width}cm, ㄷㄹ=ㄱㄴ=${height}cm입니다.</li><li>ㄱ과 같은 높이의 점 ㅂ을 ㄹ 위에 잡아 직사각형 ㄱㄴㄹㅂ을 만듭니다.${congruentTriangleAreaProofDiagram(height,width)}직사각형의 가로는 ${totalWidth}cm, 세로는 ${height}cm이므로 넓이는 ${height}×${totalWidth}=${rectangleArea}cm²입니다.</li><li>직사각형에서 삼각형 ㄱㄷㅁ을 제외한 세 부분을 뺍니다. 왼쪽 아래와 오른쪽 아래 삼각형은 각각 ${height}×${width}÷2=${leftCorner}cm²이고, 위쪽 삼각형은 ${totalWidth}×(${height}−${width})÷2=${topCorner}cm²입니다.</li><li>따라서 삼각형 ㄱㄷㅁ의 넓이는 ${rectangleArea}−${leftCorner}−${rightCorner}−${topCorner}=${answer}cm²입니다.</li></ol></div>`;
    return result(original ? "5-2-u3-e4-mission-5-original" : "5-2-u3-e4-mission-5", variant, offset, prompt, `${answer}cm²`, solution, { height, width, totalWidth, topGap, rectangleArea, leftCorner, rightCorner, topCorner, answer }, false, triangleAreaAnswerVisual("삼각형 넓이", `${answer}cm²`));
  }

  // 2026-11-30 원본 p.31 Mission 6처럼 직각 표시는 사다리꼴 안쪽, 문제 그림에는 색칠·치수 끝 눈금 없음(길이 호는 figure-dimension-arcs.js가 그림).
  function trapezoidMidpointDiagram(top, bottom, height, proof = false) {
    const scale = Math.min(14, 240 / top, 180 / height);
    const x0 = 112;
    const y0 = 80;
    const r = { x: x0, y: y0 };
    const d = { x: x0 + top * scale, y: y0 };
    const g = { x: x0, y: y0 + height * scale };
    const n = { x: x0 + bottom * scale, y: y0 + height * scale };
    const m = { x: (d.x+n.x)/2, y: (d.y+n.y)/2 };
    const p = { x: x0, y: m.y };
    const pt = value => point(value.x, value.y);
    const rightAngle = (v, dx, dy) => `<path class="source52-right-angle-mark" d="M${point(v.x+dx*12,v.y)} L${point(v.x+dx*12,v.y+dy*12)} L${point(v.x,v.y+dy*12)}"/>`;
    const construction = proof ? `<line class="source52-midpoint-line" data-construction="diagonal-rn" x1="${r.x}" y1="${r.y}" x2="${n.x}" y2="${n.y}"/>` : "";
    return `<svg class="source52-p31-diagram source52-p31-trapezoid${proof ? " source52-p31-trapezoid-proof" : ""}" data-source52-figure="trapezoid-midpoint-area" data-top="${top}" data-bottom="${bottom}" data-height="${height}" data-g="${pt(g)}" data-n="${pt(n)}" data-d="${pt(d)}" data-r="${pt(r)}" data-m="${pt(m)}" data-p="${pt(p)}" viewBox="0 0 420 330" role="img" aria-label="윗변 ${top}cm, 아랫변 ${bottom}cm, 높이 ${height}cm인 사다리꼴과 옆변의 중점 ㅁ, 목표 삼각형 ㄱㄹㅁ의 넓이를 구하는 그림${proof ? " 및 보조선 ㄹㄴ" : ""}" xmlns="http://www.w3.org/2000/svg">${proof ? `<polygon class="source52-area-target" points="${pt(g)} ${pt(r)} ${pt(m)}"/>` : ""}<path d="M${pt(g)} L${pt(n)} L${pt(d)} L${pt(r)} Z"/><line x1="${g.x}" y1="${g.y}" x2="${r.x}" y2="${r.y}"/><line x1="${r.x}" y1="${r.y}" x2="${d.x}" y2="${d.y}"/><line x1="${d.x}" y1="${d.y}" x2="${m.x}" y2="${m.y}"/><line x1="${n.x}" y1="${n.y}" x2="${m.x}" y2="${m.y}"/><line x1="${g.x}" y1="${g.y}" x2="${m.x}" y2="${m.y}"/>${rightAngle(g,1,-1)}${rightAngle(r,1,1)}${construction}<text x="${r.x-26}" y="${r.y-6}">ㄹ</text><text x="${d.x+7}" y="${d.y+5}">ㄷ</text><text x="${n.x+7}" y="${n.y+8}">ㄴ</text><text x="${g.x-28}" y="${g.y+8}">ㄱ</text><text x="${m.x+8}" y="${m.y+1}">ㅁ</text><text class="source52-length-label" x="${(r.x+d.x)/2-22}" y="${y0-16}">${top}cm</text><text class="source52-length-label" x="${(g.x+n.x)/2-22}" y="${g.y+36}">${bottom}cm</text><text class="source52-length-label" x="${x0-58}" y="${(g.y+r.y)/2+4}">${height}cm</text></svg>`;
  }

  function buildMission6(variant, offset, original = false) {
    const top = original ? 10 : trapezoidTopBases[variant];
    const bottom = original ? 8 : trapezoidBottomBases[variant];
    const height = original ? 6 : trapezoidBaseHeights[variant] + 2 * offset;
    const midpointWidth = (top+bottom)/2;
    const answer = height*midpointWidth/2;
    const prompt = `<div class="source52-p31-question"><p>사다리꼴 ㄱㄴㄷㄹ에서 선분 ㄱㄴ과 선분 ㄷㄹ은 각각 선분 ㄱㄹ에 수직입니다. 삼각형 ㄱㄹㅁ의 넓이를 구하세요. (단, 점 ㅁ은 변 ㄴㄷ의 한가운데 점입니다.)</p>${original ? trapezoidMidpointDiagram(top,bottom,height).replace('viewBox="0 0 420 330"','viewBox="55 45 250 190"') : trapezoidMidpointDiagram(top,bottom,height)}</div>`;
    const solution = `<div class="source52-p31-solution"><ol><li>보조선 ㄹㄴ을 긋습니다. 점 ㅁ은 ㄴㄷ의 한가운데이므로 ㄴㅁ=ㅁㄷ입니다.${trapezoidMidpointDiagram(top,bottom,height,true)}</li><li>△ㄱㄴㅁ과 △ㄱㅁㄷ은 밑변 ㄴㅁ과 ㅁㄷ이 같고 ㄱ에서 이 직선까지의 높이도 같으므로 넓이가 같습니다. 따라서 △ㄱㄴㅁ은 △ㄱㄴㄷ의 절반입니다.</li><li>△ㄱㄴㄷ과 △ㄱㄴㄹ은 밑변 ㄱㄴ이 같고 ㄷ과 ㄹ이 ㄱㄴ에 평행한 선 위에 있으므로 높이도 같아 넓이가 같습니다. 따라서 △ㄱㄴㅁ은 △ㄱㄴㄹ의 절반입니다. 같은 방법으로 △ㄹㅁㄷ은 △ㄹㄴㄷ의 절반입니다.</li><li>사다리꼴에서 △ㄱㄹㅁ을 빼면 △ㄱㄴㅁ과 △ㄹㅁㄷ이 남습니다. 두 넓이의 합은 △ㄱㄴㄹ과 △ㄹㄴㄷ의 넓이 합의 절반, 즉 사다리꼴 넓이의 절반이므로 △ㄱㄹㅁ도 나머지 절반입니다.</li><li>사다리꼴의 넓이는 (${top}+${bottom})×${height}÷2=${(top+bottom)*height/2}cm²입니다. 따라서 △ㄱㄹㅁ의 넓이는 ${(top+bottom)*height/2}÷2=${answer}cm²입니다.</li></ol></div>`;
    return result(original ? "5-2-u3-e4-mission-6-original" : "5-2-u3-e4-mission-6",variant,offset,prompt,`${answer}cm²`,solution,{top,bottom,height,midpointWidth,answer},false,triangleAreaAnswerVisual("삼각형 넓이",`${answer}cm²`));
  }

  function buildMission1(variant, offset, original = false) {
    const alpha = original ? 20 : squareAlphas[variant] + difficultyDeltas[offset + 1];
    const beta = 45 - alpha;
    const answer = 90 - alpha;
    const prompt = `<div class="source52-p31-question"><p>정사각형 ㄱㄴㄷㄹ에서 점 ㅁ은 변 ㄱㄴ 위에, 점 ㅂ은 변 ㄴㄷ 위에 있습니다. ∠ㄱㄹㅁ=${alpha}°, ∠ㄷㄹㅂ=${beta}°일 때 ∠ㄹㅁㅂ을 구하세요.</p>${squareDiagram(alpha,beta)}</div>`;
    const solution = `<div class="source52-p31-solution"><p>풀이에 필요한 점 ㅅ과 점 ㅇ은 그림과 같이 잡습니다.</p>${squareProofDiagram(alpha,beta)}<ol><li>대각선 ㄴㄹ에 대해 점 ㅁ을 대칭이동한 점을 ㅅ이라 둡니다. △ㄴㄹㅁ과 △ㄴㄹㅅ은 ㄴㄹ을 공통으로 하고 ㄴㅁ=ㄴㅅ, 두 변 사이의 각이 각각 45°이므로 합동입니다. 따라서 ∠ㄴㄹㅅ=45°−${alpha}°=${beta}°이고, ∠ㅅㄹㄷ=${alpha}°입니다.</li><li>ㄴㄱ을 ㄱ 너머로 연장하고 ㄱㅇ=ㄷㅂ이 되게 점 ㅇ을 잡습니다. △ㄹㄷㅂ과 △ㄹㄱㅇ은 두 변과 그 사이의 각이 각각 같아 합동이므로 ㄹㅂ=ㄹㅇ, ∠ㄱㄹㅇ=${beta}°입니다.</li><li>∠ㅂㄹㅁ=90°−${alpha}°−${beta}°=45°이고 ∠ㅁㄹㅇ=${alpha}°+${beta}°=45°입니다. ㄹㅂ=ㄹㅇ, ㄹㅁ은 공통이고 두 변 사이의 각도 45°로 같으므로 △ㄹㅂㅁ과 △ㄹㅇㅁ은 합동입니다. 직각삼각형 ㄹㄱㅇ에서 ∠ㄹㅇㄱ=90°−${beta}°이고 ㄱ, ㅇ, ㅁ이 한 직선 위에 있으므로 △ㄹㅇㅁ의 나머지 각은 ∠ㄹㅁㅇ=90°−${alpha}°입니다. 따라서 ∠ㄹㅁㅂ=∠ㄹㅁㅇ=90°−${alpha}°=<b>${answer}°</b>입니다.</li></ol></div>`;
    return result(original ? "5-2-u3-e4-mission-1-original" : "5-2-u3-e4-mission-1", variant, offset, prompt, `${answer}°`, solution, { alpha, beta, answer }, false, answerVisual("정사각형 안의 목표각", `${answer}°`, "∠ㄹㅁㅂ"));
  }

  function buildMission2(variant, offset, original = false) {
    const vertexAngle = original ? 60 : circleBaseVertices[variant] + 3 * difficultyDeltas[offset + 1];
    const arcRM = 180 - 2 * vertexAngle;
    const equalArc = (180 - arcRM) / 3;
    const answer = 180 - (arcRM + equalArc) / 2;
    const prompt = `<div class="source52-p31-question"><p>중심이 ㄷ인 반원의 호 위에 ㄱ, ㄹ, ㅁ, ㅂ, ㄴ이 차례로 놓여 있습니다. ㄷㄹ=ㄷㅁ이고, ㄱㄹ=ㅁㅂ이며, ∠ㅁㄷㅂ=∠ㅂㄷㄴ입니다. ∠ㄷㄹㅁ=${vertexAngle}°일 때 ∠ㄹㅁㅂ을 구하세요.</p>${semicircleDiagram(vertexAngle,equalArc,arcRM,false,false,true)}</div>`;
    const solution = `<div class="source52-p31-solution"><ol><li>ㄷㄹ과 ㄷㅁ은 반지름이므로 △ㄷㄹㅁ은 이등변삼각형입니다. 두 밑각은 각각 ${vertexAngle}°이므로 ∠ㄹㄷㅁ=180°−${vertexAngle}°−${vertexAngle}°=${arcRM}°입니다.</li><li>ㄷㄱ, ㄷㄹ, ㄷㅁ, ㄷㅂ은 모두 반지름이고 ㄱㄹ=ㅁㅂ이므로 △ㄷㄱㄹ과 △ㄷㅁㅂ은 세 변의 길이가 각각 같아 합동입니다. 따라서 ∠ㄱㄷㄹ=∠ㅁㄷㅂ이고, 문제에서 ∠ㅁㄷㅂ=∠ㅂㄷㄴ이므로 이 세 각은 같습니다.</li><li>그 세 각을 각각 x°라 하면 반원에서 3x+${arcRM}=180입니다. 따라서 x=${fmt(equalArc)}이고 ∠ㅁㄷㅂ=${fmt(equalArc)}°입니다.</li><li>△ㄷㅁㅂ도 두 반지름이 같은 이등변삼각형이므로 ∠ㄷㅁㅂ=(180°−${fmt(equalArc)}°)÷2=${fmt((180-equalArc)/2)}°입니다. 그림에서 ㄷㅁ은 ∠ㄹㅁㅂ 안에 있으므로 ∠ㄹㅁㅂ=${vertexAngle}°+${fmt((180-equalArc)/2)}°=${fmt(answer)}°입니다.</li></ol></div>`;
    const illustratedSolution = solution.replace("</ol></div>", `</ol>${semicircleDiagram(vertexAngle,equalArc,arcRM,true,!original)}</div>`);
    return result(original ? "5-2-u3-e4-mission-2-original" : "5-2-u3-e4-mission-2", variant, offset, prompt, `${fmt(answer)}°`, illustratedSolution, { vertexAngle, centralArc: arcRM, equalArc, answer }, false, answerVisual("반원 속 목표각", `${fmt(answer)}°`, original ? "∠ㄹㅁㅂ" : "㉠"));
  }

  function buildMission3(variant, offset) {
    const given = triangleBaseTargets[variant] + difficultyDeltas[offset + 1];
    const rotation = 60, answer = 300 - given;
    const prompt = `<div class="source52-p31-question"><p>정삼각형 ㄱㄴㄷ과 정삼각형 ㄷㄹㅁ이 있습니다. ∠ㄴㅁㄷ=${given}°일 때 그림의 ∠ㄱㄹㅁ의 크기를 구하세요.</p>${equilateralDiagram(given,10)}</div>`;
    const solution = `<div class="source52-p31-solution"><ol><li>점 ㄷ을 중심으로 시계 방향 ${rotation}° 회전하면 ㄴ은 ㄱ으로, ㅁ은 ㄹ로 옮겨지고 ㄷ은 그대로입니다. 따라서 ∠ㄱㄹㄷ=∠ㄴㅁㄷ=${given}°입니다.</li><li>정삼각형 ㄷㄹㅁ에서 ∠ㄷㄹㅁ=60°입니다. 그림에서 ∠ㄱㄹㅁ은 점 ㄹ의 나머지 각이므로 ∠ㄱㄹㅁ=360°−${given}°−60°=<b>${answer}°</b>입니다.</li></ol></div>`;
    return result("5-2-u3-e4-mission-3", variant, offset, prompt, `${answer}°`, solution, { targetAngle: given, rotationDegrees: rotation, answer }, false, answerVisual("정삼각형의 목표각", `${answer}°`, "∠ㄱㄹㅁ"));
  }

  function trisectionSquareDiagram(k, outerArea, answer) {
    const g = { x: 72, y: 44 }, n = { x: 72, y: 320 }, d = { x: 348, y: 320 }, r = { x: 348, y: 44 };
    const side = r.x - g.x;
    const m = { x: g.x + 2 * side / 3, y: g.y };
    const o = { x: r.x, y: r.y + 2 * side / 3 };
    const s = { x: n.x + side / 3, y: n.y };
    const b = { x: n.x, y: g.y + side / 3 };
    const coords = p => `${Number(p.x.toFixed(2))},${Number(p.y.toFixed(2))}`;
    const polygon = [m, b, s, o].map(coords).join(" ");
    // 2026-11-30 원본 p.31 Mission 4처럼 네 귀퉁이 삼각형을 회색으로 칠하고 작은 정사각형은 흰색으로 둔다.
    const triangle = points => `<polygon class="source52-corner-triangle" points="${points.map(coords).join(" ")}" style="fill:#d6d6d6"/>`;
    return `<svg class="source52-p31-diagram source52-p31-square-trisection" data-source52-figure="square-trisection-inner-area" data-k="${k}" data-side-length="${3*k}" data-outer-area="${outerArea}" data-g="${coords(g)}" data-n="${coords(n)}" data-d="${coords(d)}" data-r="${coords(r)}" data-m="${coords(m)}" data-b="${coords(b)}" data-s="${coords(s)}" data-o="${coords(o)}" viewBox="0 0 420 365" role="img" aria-label="넓이가 ${outerArea}제곱센티미터인 정사각형의 각 변을 삼등분한 점을 이어 만든 작은 정사각형의 넓이 그림" xmlns="http://www.w3.org/2000/svg">${triangle([g,m,b])}${triangle([r,m,o])}${triangle([d,o,s])}${triangle([n,s,b])}<polygon class="source52-area-target" points="${polygon}" style="fill:#fff"/><path d="M${coords(g)} L${coords(r)} L${coords(d)} L${coords(n)} Z"/><path d="M${coords(m)} L${coords(b)} L${coords(s)} L${coords(o)} Z"/><text x="48" y="38">ㄱ</text><text x="356" y="38">ㄹ</text><text x="356" y="342">ㄷ</text><text x="48" y="342">ㄴ</text><text x="245" y="28">ㅁ</text><text x="54" y="140">ㅂ</text><text x="154" y="352">ㅅ</text><text x="356" y="232">ㅇ</text></svg>`;
  }

  function buildMission4(variant, offset, original = false) {
    const k = original ? 5 : [8, 11, 14][variant] + offset;
    const side = 3 * k;
    const outerArea = side * side;
    const trisectedLength = k;
    const cornerArea = (trisectedLength * 2 * trisectedLength) / 2;
    const answer = outerArea - 4 * cornerArea;
    const prompt = `<div class="source52-p31-question"><p>넓이가 ${outerArea}cm²인 정사각형 ㄱㄴㄷㄹ의 각 변의 삼등분점을 이어 작은 정사각형 ㅁㅂㅅㅇ을 그렸습니다. 작은 정사각형 ㅁㅂㅅㅇ의 넓이를 구하세요.</p>${trisectionSquareDiagram(k, outerArea, answer)}</div>`;
    const solution = `<div class="source52-p31-solution"><ol><li>바깥 정사각형의 넓이는 ${outerArea}cm²=${side}cm×${side}cm이므로 한 변은 ${side}cm입니다. 한 변을 3등분한 길이는 ${side}÷3=${trisectedLength}cm이므로, 각 모서리의 삼각형 두 변은 ${trisectedLength}cm와 ${2*trisectedLength}cm입니다.</li><li>모서리의 직각삼각형 하나의 넓이는 ${trisectedLength}×${2*trisectedLength}÷2=${cornerArea}cm²입니다. 이런 삼각형은 네 개이므로 넓이의 합은 ${cornerArea}×4=${4*cornerArea}cm²입니다.</li><li>작은 정사각형의 넓이는 바깥 정사각형에서 네 삼각형의 넓이를 뺀 값입니다.<br>${outerArea}−${4*cornerArea}=${answer}cm²</li></ol></div>`;
    return result(original ? "5-2-u3-e4-mission-4-original" : "5-2-u3-e4-mission-4", variant, offset, prompt, `${answer}cm²`, solution, { k, side, outerArea, trisectedLength, cornerArea, answer }, false, areaAnswerVisual("작은 정사각형 넓이", `${answer}cm²`));
  }

  function answerVisual(label, answer, marker = "㉠") {
    return `<svg class="source52-p31-answer-visual" viewBox="0 0 320 72" role="img" aria-label="${esc(label)}: ${esc(answer)}" xmlns="http://www.w3.org/2000/svg"><path d="M18 54 A32 32 0 0 1 45 24" fill="none" stroke="#2f6b4a" stroke-width="3"/><text x="62" y="48" fill="#191511" font-size="21" font-family="serif">${esc(marker)} = ${esc(answer)}</text></svg>`;
  }

  function triangleAreaAnswerVisual(label, answer) {
    return `<svg class="source52-p31-answer-visual" viewBox="0 0 360 72" role="img" aria-label="${esc(label)}: ${esc(answer)}" xmlns="http://www.w3.org/2000/svg"><polygon points="18,60 42,12 66,60" fill="#e9f0e7" stroke="#2f6b4a" stroke-width="3"/><text x="82" y="46" fill="#191511" font-size="18" font-family="serif">${esc(label)} = ${esc(answer)}</text></svg>`;
  }

  function areaAnswerVisual(label, answer) {
    return `<svg class="source52-p31-answer-visual" viewBox="0 0 360 72" role="img" aria-label="${esc(label)}: ${esc(answer)}" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="12" width="48" height="48" fill="#e9f0e7" stroke="#2f6b4a" stroke-width="3"/><text x="82" y="46" fill="#191511" font-size="18" font-family="serif">${esc(label)} = ${esc(answer)}</text></svg>`;
  }

  function result(sourceItemId, variant, offset, prompt, answer, solution, answerModel, reviewLocked, answerVisual) {
    const definition = definitions.find(item => item.sourceItemId === sourceItemId);
    const variantCount = sourceItemId.endsWith("-original") ? 1 : ["5-2-u3-e4-mission-6", "5-2-u3-e4-example-2"].includes(sourceItemId) ? 4 : 3;
    return Object.freeze({
      prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${offset}" data-level="${offset+1}">${prompt}</div>`,
      answer,
      solution: `<div data-source-answer="${sourceItemId}">${solution}</div>`,
      sourceItemId, generator: definition.generatorKey,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: variant,
      verifiedVariantCount: variantCount, verifiedVariantTarget: variantCount,
      verifiedVariantId: `${sourceItemId}:v${variant}`, difficultyOffset: offset,
      difficultyLevel: offset + 1, difficultyRank: offset + 1,
      sourceStructurePreserved: true, answerVisualRequired: true,
      answerVisualStatus: "verified-reconstruction",
      answerVisual,
      publisherKeyVerified: false, publisherAnswerVerified: false,
      handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      answerModel, reviewLocked
    });
  }

  function getQuestion(sourceItemId, variant = 0, difficultyOffset = 0) {
    const variantCount = sourceItemId.endsWith("-original") ? 1 : ["5-2-u3-e4-mission-6", "5-2-u3-e4-example-2"].includes(sourceItemId) ? 4 : 3;
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= variantCount || ![-1,0,1].includes(difficultyOffset)) return null;
    if (sourceItemId === definitions[0].sourceItemId) return buildEquilateralExample2(variant,difficultyOffset);
    if (sourceItemId === definitions[1].sourceItemId) return buildMission1(variant,difficultyOffset);
    if (sourceItemId === definitions[2].sourceItemId) return buildMission2(variant,difficultyOffset);
    if (sourceItemId === definitions[3].sourceItemId) return buildMission3(variant,difficultyOffset);
    if (sourceItemId === definitions[4].sourceItemId) return buildMission4(variant,difficultyOffset);
    if (sourceItemId === definitions[5].sourceItemId) return buildMission5(variant,difficultyOffset);
    if (sourceItemId === definitions[6].sourceItemId) return buildMission6(variant,difficultyOffset);
    if (sourceItemId === definitions[7].sourceItemId) return buildMission6(0,0,true);
    if (sourceItemId === definitions[8].sourceItemId) return buildMission3Original();
    if (sourceItemId === definitions[9].sourceItemId) return buildMission4(0,0,true);
    if (sourceItemId === definitions[10].sourceItemId) return buildMission5(0,0,true);
    if (sourceItemId === definitions[11].sourceItemId) return buildMission1(0,0,true);
    if (sourceItemId === definitions[12].sourceItemId) return buildMission2(0,0,true);
    if (sourceItemId === definitions[13].sourceItemId) return buildEquilateralExample2(0,0,true);
    return null;
  }
  const keyFor = sourceItemId => definitions.find(item => item.sourceItemId === sourceItemId)?.generatorKey || "";
  const isPublicReady = sourceItemId => Boolean(definitions.find(item => item.sourceItemId === sourceItemId)?.publicReady);

  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52CongruencePage31Installed) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const related = type => definitions.find(def => type && (type.id === def.sourceItemId || type.sourceItemId === def.sourceItemId || type.generatorKey === def.generatorKey));
    generators.generatorKey = type => {
      const def = related(type);
      return !def ? previousKey(type) : type.id === def.sourceItemId && type.sourceItemId === def.sourceItemId && type.generatorKey === def.generatorKey && type.reviewLocked === false && type.sourceVerified === true ? def.generatorKey : "";
    };
    generators.generate = (type, rank, difficulty, seed, variant = 0) => {
      const def = related(type);
      return !def ? previousGenerate(type,rank,difficulty,seed,variant) : generators.generatorKey(type) ? getQuestion(def.sourceItemId,variant,difficulty ?? 0) : null;
    };
    for (const def of definitions) if (Array.isArray(generators.names) && !generators.names.includes(def.generatorKey)) generators.names.push(def.generatorKey);
    Object.defineProperty(generators,"__source52CongruencePage31Installed",{value:true});
    return true;
  }
  return Object.freeze({ definitions, getQuestion, keyFor, isPublicReady, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE49_M4 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e1-mission-4";
  const generatorKey = "source52Cuboid27CubesPage49Mission4";
  const dimensions = Object.freeze({ width: 3, height: 3, depth: 3 });
  const pieceCount = dimensions.width * dimensions.height * dimensions.depth;
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 45, sourcePrintedPage: 49 });

  function verifyModel() {
    const { width, height, depth } = dimensions;
    if (width !== 3 || height !== 3 || depth !== 3) throw new Error("원문 격자는 가로 3칸, 높이 3칸, 깊이 3칸이어야 합니다.");
    const frontPieces = width * height;
    if (frontPieces !== 9 || pieceCount !== 27) throw new Error("격자 한 칸씩 나뉜 조각은 27개 격자 조각이어야 합니다.");
    return Object.freeze({ ...dimensions, frontPieces, pieceCount, formula: "3³ + 2³ + 1³", answer: 36,
      interpretation: "모든 격자 경계 정육면체를 세고 전체를 포함한다" });
  }

  function diagram() {
    verifyModel();
    const edge = (x1, y1, x2, y2, cls = "outline") => `<line class="source52-p49m4-${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    const frontLeft = 50, frontTop = 68, cell = 55, depthX = 22, depthY = 17;
    const frontRight = frontLeft + 3 * cell, frontBottom = frontTop + 3 * cell;
    const backLeft = frontLeft + 3 * depthX, backRight = frontRight + 3 * depthX;
    const backTop = frontTop - 3 * depthY, backBottom = frontBottom - 3 * depthY;
    const lines = [];
    // Front: three columns by three rows.
    for (let x = 1; x < 3; x++) lines.push(edge(frontLeft + x * cell, frontTop, frontLeft + x * cell, frontBottom, "grid"));
    for (let y = 1; y < 3; y++) lines.push(edge(frontLeft, frontTop + y * cell, frontRight, frontTop + y * cell, "grid"));
    // Top: three columns by three depth rows.
    for (let x = 1; x < 3; x++) lines.push(edge(frontLeft + x * cell, frontTop, frontLeft + x * cell + 3 * depthX, backTop, "grid"));
    for (let z = 1; z < 3; z++) lines.push(edge(frontLeft + z * depthX, frontTop - z * depthY, frontRight + z * depthX, frontTop - z * depthY, "grid"));
    // Right: three depth columns by three rows.
    for (let z = 1; z < 3; z++) lines.push(edge(frontRight + z * depthX, frontTop - z * depthY, frontRight + z * depthX, frontBottom - z * depthY, "grid"));
    for (let y = 1; y < 3; y++) lines.push(edge(frontRight, frontTop + y * cell, backRight, frontTop + y * cell - 3 * depthY, "grid"));
    const outline = [
      edge(frontLeft, frontTop, frontRight, frontTop), edge(frontRight, frontTop, frontRight, frontBottom),
      edge(frontRight, frontTop, backRight, backTop),
      edge(backRight, backTop, backRight, backBottom), edge(backRight, backBottom, frontRight, frontBottom),
      edge(frontRight, frontBottom, frontLeft, frontBottom), edge(frontLeft, frontBottom, frontLeft, frontTop),
      edge(frontLeft, frontTop, backLeft, backTop), edge(backLeft, backTop, backRight, backTop)
    ].join("");
    // 교재 그림은 바깥 모서리와 격자선 굵기가 같다(바깥선 강조 없음).
    return `<svg class="source52-p49m4-diagram" viewBox="0 0 430 245" role="img" aria-label="그어진 선을 따라 가로 세 칸, 높이 세 칸, 깊이 세 칸으로 나뉜 직육면체" xmlns="http://www.w3.org/2000/svg"><g>${lines.join("")}${outline.replace(/class="source52-p49m4-outline"/g, 'class="source52-p49m4-outline" style="stroke-width:1.7"')}</g></svg>`;
  }

  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: n×n×n 칸으로 나뉜 쌓기나무 정육면체(원본 diagram의 3을 n으로 바꾼 같은 양식, 그림 크기는 비슷하게 줄임).
function diagramV(n){const edge=(x1,y1,x2,y2,cls="outline")=>`<line class="source52-p49m4-${cls}" x1="${+x1.toFixed(1)}" y1="${+y1.toFixed(1)}" x2="${+x2.toFixed(1)}" y2="${+y2.toFixed(1)}"/>`;
const frontLeft=50,frontTop=68,cell=165/n,depthX=66/n,depthY=51/n,frontRight=frontLeft+n*cell,frontBottom=frontTop+n*cell,backLeft=frontLeft+n*depthX,backRight=frontRight+n*depthX,backTop=frontTop-n*depthY,backBottom=frontBottom-n*depthY,lines=[];
for(let x=1;x<n;x++)lines.push(edge(frontLeft+x*cell,frontTop,frontLeft+x*cell,frontBottom,"grid"));for(let y=1;y<n;y++)lines.push(edge(frontLeft,frontTop+y*cell,frontRight,frontTop+y*cell,"grid"));
for(let x=1;x<n;x++)lines.push(edge(frontLeft+x*cell,frontTop,frontLeft+x*cell+n*depthX,backTop,"grid"));for(let z=1;z<n;z++)lines.push(edge(frontLeft+z*depthX,frontTop-z*depthY,frontRight+z*depthX,frontTop-z*depthY,"grid"));
for(let z=1;z<n;z++)lines.push(edge(frontRight+z*depthX,frontTop-z*depthY,frontRight+z*depthX,frontBottom-z*depthY,"grid"));for(let y=1;y<n;y++)lines.push(edge(frontRight,frontTop+y*cell,backRight,frontTop+y*cell-n*depthY,"grid"));
const outline=[edge(frontLeft,frontTop,frontRight,frontTop),edge(frontRight,frontTop,frontRight,frontBottom),edge(frontRight,frontTop,backRight,backTop),edge(backRight,backTop,backRight,backBottom),edge(backRight,backBottom,frontRight,frontBottom),edge(frontRight,frontBottom,frontLeft,frontBottom),edge(frontLeft,frontBottom,frontLeft,frontTop),edge(frontLeft,frontTop,backLeft,backTop),edge(backLeft,backTop,backRight,backTop)].join("");
return `<svg class="source52-p49m4-diagram" viewBox="0 0 430 245" role="img" aria-label="그어진 선을 따라 가로 ${n}칸, 높이 ${n}칸, 깊이 ${n}칸으로 나뉜 직육면체" xmlns="http://www.w3.org/2000/svg"><g>${lines.join("")}${outline.replace(/class="source52-p49m4-outline"/g,'class="source52-p49m4-outline" style="stroke-width:1.7"')}</g></svg>`;}
const KW={1:'한',2:'두',3:'세',4:'네',5:'다섯'};
const variantOf=n=>{const parts=[];let tot=0;for(let k=1;k<=n;k++){const c=(n-k+1)**3;tot+=c;parts.push({k,c});}
return {answer:`${tot}개`,prompt:`<p>다음 그림은 쌓기나무 ${n**3}개로 만든 정육면체입니다. 이 도형에서 선을 따라 잘라서 만들 수 있는 크고 작은 정육면체가 모두 몇 개인가? (단, 그대로 둔 전체 모양도 한 가지로 봅니다.)</p>${diagramV(n)}`,solution:`<p>격자선으로 만들 수 있는 정육면체를 크기별로 빠짐없이 세어 봅시다. 전체 모양도 한 가지로 셉니다.</p><ol>${parts.map(({k,c})=>k===1?`<li>한 칸짜리 정육면체는 ${n}×${n}×${n}=${c}개입니다.</li>`:k===n?`<li>${KW[k]} 칸짜리 정육면체는 전체 모양 1개입니다.${''}</li>`:`<li>${KW[k]} 칸짜리는 시작 칸이 각 방향에 ${n-k+1}개씩이므로 ${n-k+1}×${n-k+1}×${n-k+1}=${c}개입니다.</li>`).join('')}</ol><p>따라서 모두 ${parts.map(p=>p.c).join('+')}=<strong>${tot}</strong>개입니다.</p><p class="source52-p49m4-final-answer">답: ${tot}개</p>`,answerVisual:diagramV(n),answerModel:{width:n,height:n,depth:n,pieceCount:n**3,formula:parts.map(p=>`${n-p.k+1}³`).join(' + '),answer:tot}};};
const VARIANTS=Object.freeze([variantOf(4),variantOf(5)]);
function makeQuestion(pool=0){const q=makeQuestion0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function makeQuestion0() {
    const answerModel = verifyModel();
    const prompt = `<div class="source52-p49m4-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음 그림은 쌓기나무 27개로 만든 정육면체입니다. 이 도형에서 선을 따라 잘라서 만들 수 있는 크고 작은 정육면체가 모두 몇 개인가? (단, 그대로 둔 전체 모양도 한 가지로 봅니다.)</p>${diagram()}</div>`;
    const solution = `<div class="source52-p49m4-solution" data-source-answer="${sourceItemId}"><p>격자선으로 만들 수 있는 정육면체를 크기별로 빠짐없이 세어 봅시다. 전체 모양도 한 가지로 셉니다.</p><ol><li>한 칸짜리 정육면체는 3×3×3=27개입니다.</li><li>두 칸짜리는 시작 칸이 각 방향에 2개씩이므로 2×2×2=8개입니다.</li><li>세 칸짜리 정육면체는 전체 모양 1개입니다. 따라서 모두 27+8+1=<strong>36</strong>개입니다.</li></ol><p class="source52-p49m4-final-answer">답: 36개</p></div>`;
    return Object.freeze({ prompt, answer: "36개", solution, answerVisual: diagram(), sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0,
      poolIndex: 0, verifiedPoolIndex: 0, verifiedVariantId: `${sourceItemId}:all-grid-cubes-including-whole`, difficultyOffset: 0,
      difficultyLevel: 2, difficultyRank: 2, sourceStructurePreserved: true, answerVisualRequired: true,
      answerVisualStatus: "verified-reconstruction", publisherKeyVerified: false, publisherAnswerVerified: false,
      handwrittenAnswerVerified: false, answerVerification: "independent-grid-cube-count-including-whole", generationMode: "fixed-verified-pool",
      verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P49M4Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && [0,1,2].includes(Number(variant)) ? makeQuestion(Number(variant)) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P49M4Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, dimensions, pieceCount, verifyModel, diagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE49_M2 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e1-mission-2";
  const generatorKey = "source52CuboidViewsSidePerimeterPage49Mission2";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 45, sourcePrintedPage: 49 });
  const source = Object.freeze({ frontWidthCm: 7, frontHeightCm: 10, topWidthCm: 7, topDepthCm: 5 });

  function verifyModel() {
    const { frontWidthCm, frontHeightCm, topWidthCm, topDepthCm } = source;
    if (frontWidthCm !== topWidthCm) throw new Error("앞면과 윗면의 공통 가로 길이가 일치해야 합니다.");
    const sidePerimeterCm = 2 * (frontHeightCm + topDepthCm);
    if (sidePerimeterCm !== 30) throw new Error("옆면은 10cm×5cm 직사각형이고 둘레는 30cm여야 합니다.");
    return Object.freeze({ widthCm: frontWidthCm, heightCm: frontHeightCm, depthCm: topDepthCm, sidePerimeterCm });
  }

  // 교재처럼 길이는 변 바깥쪽 점선 호와 가로 글자로 나타낸다.
  const arc = (x1, y1, x2, y2, bulge) => { const L = Math.hypot(x2 - x1, y2 - y1), nx = (y2 - y1) / L, ny = -(x2 - x1) / L; return `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + nx * bulge * 2} ${(y1 + y2) / 2 + ny * bulge * 2} ${x2} ${y2}" style="fill:none;stroke:#222;stroke-width:1;stroke-dasharray:4 3"/>`; };

  function viewsDiagram(includeSide = false) {
    const model = verifyModel();
    return `<svg class="source52-p49m2-views" viewBox="-8 -10 ${includeSide ? 616 : 426} 260" role="img" aria-label="${includeSide ? "앞에서 본 7cm와 10cm, 위에서 본 7cm와 5cm, 옆면의 높이 10cm와 깊이 5cm" : "앞에서 본 직사각형은 가로 7cm 세로 10cm, 위에서 본 직사각형은 가로 7cm 세로 5cm"}" xmlns="http://www.w3.org/2000/svg">
      <g class="source52-p49m2-view">
        <rect x="72" y="36" width="112" height="160" />
        ${arc(72, 36, 184, 36, 12)}${arc(72, 196, 72, 36, 14)}
        <text style="paint-order:stroke;stroke:#fff;stroke-width:6px" x="128" y="31" text-anchor="middle">7cm</text><text x="54" y="124" text-anchor="end">10cm</text>
        <text class="source52-p49m2-label" x="128" y="225" text-anchor="middle">앞</text>
      </g>
      <g class="source52-p49m2-view">
        <rect x="264" y="71" width="112" height="80" />
        ${arc(264, 71, 376, 71, 12)}${arc(264, 151, 264, 71, 10)}
        <text style="paint-order:stroke;stroke:#fff;stroke-width:6px" x="320" y="66" text-anchor="middle">7cm</text><text x="250" y="119" text-anchor="end">5cm</text>
        <text class="source52-p49m2-label" x="320" y="186" text-anchor="middle">위</text>
      </g>
      ${includeSide ? `<g class="source52-p49m2-result">
        <rect x="455" y="36" width="80" height="160" />
        ${arc(455, 36, 535, 36, 10)}${arc(455, 196, 455, 36, 14)}
        <text style="paint-order:stroke;stroke:#fff;stroke-width:6px" x="495" y="33" text-anchor="middle">5cm</text><text x="437" y="124" text-anchor="end">10cm</text>
        <text class="source52-p49m2-label" x="495" y="225" text-anchor="middle">옆</text>
      </g>` : ""}
    </svg>`;
  }

  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 앞(가로 w, 높이 h)·위(가로 w, 깊이 d)에서 본 모양. 길이에 비례해 그리고(1cm=s px) 점선 호·글자 양식은 원본과 같다.
function viewsDiagramV(w,h,d,includeSide){const s=Math.min(16,160/h,112/w),ws=w*s,hs=h*s,ds=d*s,f=v=>+v.toFixed(1),cy=36+hs/2,ty=cy-5-ds/2,bot=36+hs+29;
return `<svg class="source52-p49m2-views" viewBox="-8 -10 ${includeSide?616:426} 260" role="img" aria-label="${includeSide?`앞에서 본 ${w}cm와 ${h}cm, 위에서 본 ${w}cm와 ${d}cm, 옆면의 높이 ${h}cm와 깊이 ${d}cm`:`앞에서 본 직사각형은 가로 ${w}cm 세로 ${h}cm, 위에서 본 직사각형은 가로 ${w}cm 세로 ${d}cm`}" xmlns="http://www.w3.org/2000/svg">
      <g class="source52-p49m2-view"><rect x="72" y="36" width="${f(ws)}" height="${f(hs)}" />${arc(72,36,72+f(ws),36,12)}${arc(72,36+f(hs),72,36,14)}<text style="paint-order:stroke;stroke:#fff;stroke-width:6px" x="${f(72+ws/2)}" y="31" text-anchor="middle">${w}cm</text><text x="54" y="${f(cy+4)}" text-anchor="end">${h}cm</text><text class="source52-p49m2-label" x="${f(72+ws/2)}" y="${f(bot)}" text-anchor="middle">앞</text></g>
      <g class="source52-p49m2-view"><rect x="264" y="${f(ty)}" width="${f(ws)}" height="${f(ds)}" />${arc(264,f(ty),264+f(ws),f(ty),12)}${arc(264,f(ty+ds),264,f(ty),10)}<text style="paint-order:stroke;stroke:#fff;stroke-width:6px" x="${f(264+ws/2)}" y="${f(ty-5)}" text-anchor="middle">${w}cm</text><text x="250" y="${f(ty+ds/2+4)}" text-anchor="end">${d}cm</text><text class="source52-p49m2-label" x="${f(264+ws/2)}" y="${f(bot)}" text-anchor="middle">위</text></g>
      ${includeSide?`<g class="source52-p49m2-result"><rect x="455" y="36" width="${f(ds)}" height="${f(hs)}" />${arc(455,36,455+f(ds),36,10)}${arc(455,36+f(hs),455,36,14)}<text style="paint-order:stroke;stroke:#fff;stroke-width:6px" x="${f(455+ds/2)}" y="33" text-anchor="middle">${d}cm</text><text x="437" y="${f(cy+4)}" text-anchor="end">${h}cm</text><text class="source52-p49m2-label" x="${f(455+ds/2)}" y="${f(bot)}" text-anchor="middle">옆</text></g>`:''}
    </svg>`;}
const variantOf=(w,h,d)=>{const p=2*(h+d);return {answer:`${p}cm`,prompt:`<p>다음은 어떤 직육면체를 앞과 위에서 본 모양입니다. 이 직육면체를 옆에서 보았을 때 보이는 면의 둘레는 몇 cm인가요?</p>${viewsDiagramV(w,h,d,false)}`,solution:`<p>앞에서 본 그림과 위에서 본 그림의 가로가 모두 ${w}cm이므로 두 그림은 직육면체의 같은 가로 방향을 나타냅니다.</p>${viewsDiagramV(w,h,d,true)}<ol><li>앞에서 본 그림에서 직육면체의 높이는 ${h}cm입니다.</li><li>위에서 본 그림에서 직육면체의 깊이는 ${d}cm입니다. 따라서 옆에서 보이는 면은 가로 ${d}cm, 세로 ${h}cm인 직사각형입니다.</li><li>옆면의 둘레는 <strong>2×(${h}+${d})=${p}cm</strong>입니다.</li></ol><p class="source52-p49m2-final-answer">답: ${p}cm</p>`};};
const VARIANTS=Object.freeze([variantOf(8,12,5),variantOf(9,7,6)]);
function makeQuestion(pool=0){const q=makeQuestion0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function makeQuestion0() {
    const model = verifyModel();
    const prompt = `<div class="source52-p49m2-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음은 어떤 직육면체를 앞과 위에서 본 모양입니다. 이 직육면체를 옆에서 보았을 때 보이는 면의 둘레는 몇 cm인가요?</p>${viewsDiagram(false)}</div>`;
    const solution = `<div class="source52-p49m2-solution" data-source-answer="${sourceItemId}"><p>앞에서 본 그림과 위에서 본 그림의 가로가 모두 7cm이므로 두 그림은 직육면체의 같은 가로 방향을 나타냅니다.</p>${viewsDiagram(true)}<ol><li>앞에서 본 그림에서 직육면체의 높이는 10cm입니다.</li><li>위에서 본 그림에서 직육면체의 깊이는 5cm입니다. 따라서 옆에서 보이는 면은 가로 5cm, 세로 10cm인 직사각형입니다.</li><li>옆면의 둘레는 <strong>2×(10+5)=30cm</strong>입니다.</li></ol><p class="source52-p49m2-final-answer">답: 30cm</p></div>`;
    return Object.freeze({ prompt, answer: "30cm", solution, sourceItemId, generator: generatorKey,
      variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0,
      verifiedVariantId: `${sourceItemId}:fixed-front-top-views`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2,
      sourceStructurePreserved: true, answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-front-top-shared-dimension-side-perimeter", generationMode: "fixed-verified-pool",
      verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel: model });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P49M2Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && [0,1,2].includes(Number(variant)) ? makeQuestion(Number(variant)) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P49M2Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, source, verifyModel, viewsDiagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE49_M3 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e1-mission-3";
  const generatorKey = "source52CuboidTapeWrapPage49Mission3";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 45, sourcePrintedPage: 49 });
  const source = Object.freeze({ widthCm: 30, depthCm: 24, heightCm: 35, wrapsPerLoop: 2, knotCm: 16, loopCount: 3 });

  function verifyModel() {
    const { widthCm: w, depthCm: d, heightCm: h, wrapsPerLoop, knotCm, loopCount } = source;
    const loops = Object.freeze([
      Object.freeze({ directions: "가로·높이", perimeterCm: 2 * (w + h) }),
      Object.freeze({ directions: "세로·높이", perimeterCm: 2 * (d + h) }),
      Object.freeze({ directions: "가로·세로", perimeterCm: 2 * (w + d) })
    ]);
    const oneWrapCm = loops.reduce((sum, loop) => sum + loop.perimeterCm, 0);
    const wrappedTapeCm = wrapsPerLoop * oneWrapCm;
    const knotTapeCm = loopCount * knotCm;
    const totalCm = wrappedTapeCm + knotTapeCm;
    if (loops.map(loop => loop.perimeterCm).join(",") !== "130,118,108" || oneWrapCm !== 356 || wrappedTapeCm !== 712 || knotTapeCm !== 48 || totalCm !== 760) {
      throw new Error("세 방향 고리의 길이·두 번 감기·세 매듭 길이 합이 원문 조건과 일치해야 합니다.");
    }
    return Object.freeze({ loops, oneWrapCm, wrapsPerLoop, wrappedTapeCm, knotCount: loopCount, knotCm, knotTapeCm, totalCm, answerCm: totalCm });
  }

  function knot(x, y, rotate = 0) {
    return `<g class="source52-p49m3-knot" transform="translate(${x} ${y}) rotate(${rotate})"><path d="M0 0C-13 -12 -22 -7 -19 0C-15 7 -7 5 0 0C7 -5 15 -7 19 0C22 7 13 12 0 0M0 0l-4 16m4-16 5 16"/></g>`;
  }

  function diagram({ solution = false } = {}) {
    const model = verifyModel();
    // 교재 그림처럼 높이(35)가 가로(30)보다 긴 상자, 각 면의 가운데를 지나는 가는 테이프 선, 길이는 점선 호로 나타낸다.
    const arc = (x1, y1, x2, y2, bulge) => { const L = Math.hypot(x2 - x1, y2 - y1), nx = (y2 - y1) / L, ny = -(x2 - x1) / L; return `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + nx * bulge * 2} ${(y1 + y2) / 2 + ny * bulge * 2} ${x2} ${y2}" style="stroke:#222;stroke-width:1;stroke-dasharray:4 3"/>`; };
    const tape = d => `<path d="${d}" style="stroke-width:1.6"/>`;
    return `<svg class="source52-p49m3-diagram" viewBox="20 -5 560 470" style="width:min(100%,420px)" role="img" aria-label="가로 30cm, 세로 24cm, 높이 35cm인 상자에 세 방향으로 각 방향의 테이프와 세 개의 매듭, 각 테이프는 두 번 감음${solution ? "; 각 고리 둘레 130cm, 118cm, 108cm" : ""}" xmlns="http://www.w3.org/2000/svg">
      <g class="source52-p49m3-cuboid">
        <path d="M100 120H340L450 10H210Z M100 120V400H340V120 M340 120 450 10V290L340 400"/>
      </g>
      <g class="source52-p49m3-wraps" data-loop-count="${model.loops.length}" data-wraps-per-loop="${model.wrapsPerLoop}">
        <!-- The source illustrates one line per direction; the text specifies two wraps. -->
        ${tape("M100 260H340L450 150")}
        ${tape("M155 65H395V345")}
        ${tape("M220 400V120L330 10")}
      </g>
      ${knot(275, 65, 0)}${knot(220, 150, 0)}${knot(395, 205, -40)}
      <g class="source52-p49m3-dimensions">
        ${arc(340, 400, 100, 400, 18)}${arc(450, 290, 340, 400, 12)}${arc(450, 10, 450, 290, 16)}
        <text x="150" y="452" text-anchor="middle">30cm</text>
        <text x="470" y="390" text-anchor="middle">24cm</text>
        <text x="520" y="80" text-anchor="middle">35cm</text>
      </g>
    </svg>`;
  }

  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
const relabel=(svg,w,d,h,loops)=>svg.replace('가로 30cm, 세로 24cm, 높이 35cm',`가로 ${w}cm, 세로 ${d}cm, 높이 ${h}cm`).replace('>30cm<',`>${w}cm<`).replace('>24cm<',`>${d}cm<`).replace('>35cm<',`>${h}cm<`).replace('각 고리 둘레 130cm, 118cm, 108cm',`각 고리 둘레 ${loops.join('cm, ')}cm`);
const NUMW=['','한','두','세'];
const variantOf=(w,d,h,wraps,knot)=>{const l=[2*(w+h),2*(d+h),2*(w+d)],one=l[0]+l[1]+l[2],wr=wraps*one,kn=3*knot,total=wr+kn;
return {answer:`${total}cm`,prompt:`<p>다음 그림과 같은 상자를 색 테이프로 묶었다. 색 테이프는 ${wraps}번씩 감았고, 매듭을 묶는 데 ${knot}cm씩 사용했다. 사용한 색 테이프는 모두 몇 cm인가요?</p>${relabel(diagram(),w,d,h,l)}`,
solution:`<p>그림에는 세 방향의 고리가 있고, 각 고리 둘레를 ${NUMW[wraps]} 번씩 감습니다. 매듭은 세 고리에 하나씩 있습니다.</p>${relabel(diagram({solution:true}),w,d,h,l)}<ol><li>가로와 높이 방향 고리: 2×(${w}+${h})=${l[0]}cm</li><li>세로와 높이 방향 고리: 2×(${d}+${h})=${l[1]}cm</li><li>가로와 세로 방향 고리: 2×(${w}+${d})=${l[2]}cm</li><li>세 고리를 ${NUMW[wraps]} 번씩 감은 길이: ${wraps}×(${l[0]}+${l[1]}+${l[2]})=${wr}cm</li><li>세 매듭에 쓴 길이: 3×${knot}=${kn}cm</li></ol><p>모두 ${wr}+${kn}=<strong>${total}cm</strong>입니다.</p><p class="source52-p49m3-final-answer">답: ${total}cm</p>`};};
const VARIANTS=Object.freeze([variantOf(36,28,42,2,18),variantOf(25,20,30,3,14)]);
function makeQuestion(pool=0){const q=makeQuestion0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function makeQuestion0() {
    const model = verifyModel();
    const prompt = `<div class="source52-p49m3-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음 그림과 같은 상자를 색 테이프로 묶었다. 색 테이프는 2번씩 감았고, 매듭을 묶는 데 16cm씩 사용했다. 사용한 색 테이프는 모두 몇 cm인가요?</p>${diagram()}</div>`;
    const solution = `<div class="source52-p49m3-solution" data-source-answer="${sourceItemId}"><p>그림에는 세 방향의 고리가 있고, 각 고리 둘레를 두 번씩 감습니다. 매듭은 세 고리에 하나씩 있습니다.</p>${diagram({ solution: true })}<ol><li>가로와 높이 방향 고리: 2×(30+35)=130cm</li><li>세로와 높이 방향 고리: 2×(24+35)=118cm</li><li>가로와 세로 방향 고리: 2×(30+24)=108cm</li><li>세 고리를 두 번씩 감은 길이: 2×(130+118+108)=712cm</li><li>세 매듭에 쓴 길이: 3×16=48cm</li></ol><p>모두 712+48=<strong>760cm</strong>입니다.</p><p class="source52-p49m3-final-answer">답: 760cm</p></div>`;
    return Object.freeze({ prompt, answer: "760cm", solution, sourceItemId, generator: generatorKey,
      variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0,
      verifiedVariantId: `${sourceItemId}:fixed-three-double-wraps`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2,
      sourceStructurePreserved: true, answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-three-loop-double-wrap-and-knots-model", generationMode: "fixed-verified-pool",
      verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel: model });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P49M3Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && [0,1,2].includes(Number(variant)) ? makeQuestion(Number(variant)) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P49M3Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, source, verifyModel, diagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_CUBOID_PAGE49_MISSION6=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const sourceItemId="5-2-u5-e1-mission-6",generatorKey="source52CuboidNinePieceEdgeSumPage49Mission6";
  function verifyModel(){const side=6,divisions=3,pieces=divisions*divisions,sumWidths=divisions*side,sumDepths=divisions*side,sumHeights=pieces*side,answer=4*(sumWidths+sumDepths+sumHeights);if(pieces!==9||answer!==360)throw new Error("원문 그림의 3×3 분할과 6cm 변에서 답을 재현하지 못했습니다.");return Object.freeze({side,divisions,pieces,sumWidths,sumDepths,sumHeights,answer});}
  function diagram(){const lines=[];const x0=66,y0=104,w=190,h=190,dx=74,dy=-50;const x1=x0+w,y1=y0+h,bx0=x0+dx,bx1=x1+dx,by=y0+dy;for(let i=0;i<=3;i++){const t=i/3,frontX=x0+w*t,backX=frontX+dx,depthX=x0+dx*t,depthY=y0+dy*t;lines.push(`<line class="source52-p49m6-cut" x1="${frontX}" y1="${y0}" x2="${backX}" y2="${by}"/>`);lines.push(`<line class="source52-p49m6-cut" x1="${depthX}" y1="${depthY}" x2="${x1+dx*t}" y2="${y0+dy*t}"/>`);lines.push(`<line class="source52-p49m6-cut" x1="${frontX}" y1="${y0}" x2="${frontX}" y2="${y1}"/>`);lines.push(`<line class="source52-p49m6-cut" x1="${x1+dx*t}" y1="${y0+dy*t}" x2="${x1+dx*t}" y2="${y1+dy*t}"/>`);}const outline=`<path class="source52-p49m6-outline" style="stroke-width:1.8;fill:#fff" d="M${x0} ${y0}H${x1}L${bx1} ${by}H${bx0}Z M${x1} ${y0}V${y1}L${bx1} ${by+h}V${by} M${x0} ${y1}H${x1}"/>`;return `<svg class="source52-p49m6-diagram" viewBox="0 0 430 340" role="img" aria-label="한 변이 6cm인 정육면체의 윗면을 3 곱하기 3으로 나누고 각 조각을 높이 6cm로 자른 그림" xmlns="http://www.w3.org/2000/svg">${outline}${lines.join("")}<text x="${bx1+18}" y="${by+h/2}" class="source52-p49m6-label">6 cm</text></svg>`;}
  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 한 모서리 side인 정육면체의 윗면을 n×n으로 나누어 높이 side로 자른 그림(원본 diagram의 3을 n으로 바꾼 같은 양식).
function diagramV(side,n){const lines=[];const x0=66,y0=104,w=190,h=190,dx=74,dy=-50;const x1=x0+w,y1=y0+h,bx0=x0+dx,bx1=x1+dx,by=y0+dy;for(let i=0;i<=n;i++){const t=i/n,frontX=x0+w*t,backX=frontX+dx,depthX=x0+dx*t,depthY=y0+dy*t;lines.push(`<line class="source52-p49m6-cut" x1="${frontX}" y1="${y0}" x2="${backX}" y2="${by}"/>`);lines.push(`<line class="source52-p49m6-cut" x1="${depthX}" y1="${depthY}" x2="${x1+dx*t}" y2="${y0+dy*t}"/>`);lines.push(`<line class="source52-p49m6-cut" x1="${frontX}" y1="${y0}" x2="${frontX}" y2="${y1}"/>`);lines.push(`<line class="source52-p49m6-cut" x1="${x1+dx*t}" y1="${y0+dy*t}" x2="${x1+dx*t}" y2="${y1+dy*t}"/>`);}const outline=`<path class="source52-p49m6-outline" style="stroke-width:1.8;fill:#fff" d="M${x0} ${y0}H${x1}L${bx1} ${by}H${bx0}Z M${x1} ${y0}V${y1}L${bx1} ${by+h}V${by} M${x0} ${y1}H${x1}"/>`;return `<svg class="source52-p49m6-diagram" viewBox="0 0 430 340" role="img" aria-label="한 변이 ${side}cm인 정육면체의 윗면을 ${n} 곱하기 ${n}으로 나누고 각 조각을 높이 ${side}cm로 자른 그림" xmlns="http://www.w3.org/2000/svg">${outline}${lines.join("")}<text x="${bx1+18}" y="${by+h/2}" class="source52-p49m6-label">${side} cm</text></svg>`;}
const NW={2:'두',4:'네'},NP={2:'네',4:'열여섯'},NB={2:'두',4:'네'};
const variantOf=(side,n)=>{const p=n*n,sw=n*side,sh=p*side,t=4*(sw+sw+sh);return {answer:`${t}cm`,prompt:`<p>한 모서리가 ${side}cm인 정육면체를 다음 그림과 같이 ${p}개의 직육면체로 잘랐습니다. 직육면체 ${p}개의 모든 모서리의 길이를 더하면 몇 cm인가요?</p>${diagramV(side,n)}`,solution:`<p>윗면을 두 방향으로 각각 ${NW[n]} 부분으로 나누었으므로 조각의 너비가 서로 달라도 길이의 합으로 구할 수 있습니다.</p><ol><li>${NP[n]} 조각의 가로 길이 합은 원래 가로 ${side}cm의 ${NB[n]} 배인 ${sw}cm입니다.</li><li>${NP[n]} 조각의 세로 길이 합도 원래 세로 ${side}cm의 ${NB[n]} 배인 ${sw}cm입니다.</li><li>높이는 모두 ${side}cm이므로 ${NP[n]} 조각의 높이 합은 ${p}×${side}=${sh}cm입니다.</li><li>직육면체마다 각 방향의 모서리가 네 개씩이므로 모든 모서리 길이의 합은 4×(${sw}+${sw}+${sh})=${t}cm입니다.</li></ol><p class="source52-p49m6-equation">4×(${sw}+${sw}+${sh})=${t}cm</p><p class="source52-p49m6-answer">답: ${t}cm</p>`,answerVisual:diagramV(side,n),answerModel:{pieceCount:p,sumWidths:sw,sumDepths:sw,sumHeights:sh,total:t}};};
const VARIANTS=Object.freeze([variantOf(9,2),variantOf(5,4)]);
function build(pool=0){const q=build0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function build0() {const model=verifyModel(),prompt=`<div class="source52-p49m6-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>한 모서리가 6cm인 정육면체를 다음 그림과 같이 9개의 직육면체로 잘랐습니다. 직육면체 9개의 모든 모서리의 길이를 더하면 몇 cm인가요?</p>${diagram()}</div>`,solution=`<div class="source52-p49m6-solution" data-source-answer="${sourceItemId}"><p>윗면을 두 방향으로 각각 세 부분으로 나누었으므로 조각의 너비가 서로 달라도 길이의 합으로 구할 수 있습니다.</p><ol><li>아홉 조각의 가로 길이 합은 원래 가로 6cm의 세 배인 18cm입니다.</li><li>아홉 조각의 세로 길이 합도 원래 세로 6cm의 세 배인 18cm입니다.</li><li>높이는 모두 6cm이므로 아홉 조각의 높이 합은 9×6=54cm입니다.</li><li>직육면체마다 각 방향의 모서리가 네 개씩이므로 모든 모서리 길이의 합은 4×(18+18+54)=360cm입니다.</li></ol><p class="source52-p49m6-equation">4×(18+18+54)=360cm</p><p class="source52-p49m6-answer">답: 360cm</p></div>`;return Object.freeze({prompt,answer:"360cm",solution,answerVisual:diagram(),sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:3-by-3-two-direction-cut`,generationMode:"fixed-verified-pool",verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:"verified-reconstruction",sourcePdfPage:45,sourcePrintedPage:49,publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-piece-edge-sum",questionModel:model,answerModel:{pieceCount:model.pieces,sumWidths:model.sumWidths,sumDepths:model.sumDepths,sumHeights:model.sumHeights,total:model.answer}});}
  function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
  function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type))return null;if(![0,1,2].includes(Number(variant)))return null;return build(Number(variant));}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52U5P49M6Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,"__source52U5P49M6Installed",{value:true});return true;}
  return Object.freeze({sourceItemId,generatorKey,verifyModel,diagram,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE48_E12 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e1-example-2";
  const generatorKey = "source52CuboidViewsPage48Example12";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 44, sourcePrintedPage: 48 });
  const dimensions = Object.freeze({ width: 12, depth: 4, height: 10 });
  const answerCm = 4 * (dimensions.width + dimensions.depth + dimensions.height);

  function verifyModel() {
    const { width, depth, height } = dimensions;
    if (width <= 0 || depth <= 0 || height <= 0) throw new Error("모서리 길이는 양수여야 합니다.");
    if (width !== 12 || depth !== 4 || height !== 10) throw new Error("원문 세 방향 치수가 바뀌었습니다.");
    if (answerCm !== 104) throw new Error("모든 모서리 합은 104cm여야 합니다.");
    return Object.freeze({ width, depth, height, edgeCount: 12, answerCm, formula: "4 × (12 + 4 + 10)" });
  }

  function diagram({ mobile = false } = {}) {
    verifyModel();
    const attrs = 'fill="none" stroke="#29251f" stroke-width="2.2"';
    const dim = 'fill="none" stroke="#71695c" stroke-width="1.35"';
    const text = (x, y, value, klass = "dimension") => `<text class="source52-p48e12-${klass}" x="${x}" y="${y}">${value}</text>`;
    // 교재처럼 길이는 변 바깥쪽 점선 호 위에 쓴다(옆 그림 10cm 호는 figure-dimension-arcs.js가 덧그린다).
    const arc = (x1, y1, x2, y2, bulge) => { const L = Math.hypot(x2 - x1, y2 - y1), nx = (y2 - y1) / L, ny = -(x2 - x1) / L; return `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + nx * bulge * 2} ${(y1 + y2) / 2 + ny * bulge * 2} ${x2} ${y2}" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="4 3"/>`; };
        const top = `<g class="source52-p48e12-view"><rect x="72" y="58" width="216" height="72" ${attrs}/>${arc(288, 130, 72, 130, 16)}${arc(288, 58, 288, 130, 9)}${text(180,152,"12cm").replace("<text ", '<text style="paint-order:stroke;stroke:#fff;stroke-width:6px" ')}${text(328,100,"4cm")}${text(180,214,"위","view-label")}</g>`;
    const side = `<g class="source52-p48e12-view"><rect x="475" y="22" width="72" height="180" ${attrs}/>${text(511,234,"4cm")}${text(594,118,"10cm")}${text(511,272,"옆","view-label")}</g>`;
    if (mobile) {
      return `<div class="source52-p48e12-mobile"><svg viewBox="40 38 330 205" role="img" aria-label="위에서 본 직육면체: 가로 12cm, 세로 4cm" xmlns="http://www.w3.org/2000/svg">${top}</svg><svg viewBox="450 6 190 284" role="img" aria-label="옆에서 본 직육면체: 가로 4cm, 높이 10cm" xmlns="http://www.w3.org/2000/svg">${side}</svg></div>`;
    }
    return `<svg class="source52-p48e12-desktop" viewBox="35 0 620 300" role="img" aria-label="위에서 본 그림은 12cm와 4cm, 옆에서 본 그림은 4cm와 10cm인 직육면체" xmlns="http://www.w3.org/2000/svg">${top}${side}</svg>`;
  }

  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 위에서 본 그림(가로 w, 세로 d)과 옆에서 본 그림(가로 d, 높이 h). 1cm=18px로 비례해 그린다.
function diagramV(w,d,h,mobile=false){const k=18,W=w*k,D=d*k,Dp=d*k,H=h*k,attrs='fill="none" stroke="#29251f" stroke-width="2.2"';
const text=(x,y,value,klass="dimension")=>`<text class="source52-p48e12-${klass}" x="${x}" y="${y}">${value}</text>`;
const arc=(x1,y1,x2,y2,bulge)=>{const L=Math.hypot(x2-x1,y2-y1),nx=(y2-y1)/L,ny=-(x2-x1)/L;return `<path d="M${x1} ${y1} Q${(x1+x2)/2+nx*bulge*2} ${(y1+y2)/2+ny*bulge*2} ${x2} ${y2}" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="4 3"/>`;};
const top=`<g class="source52-p48e12-view"><rect x="72" y="58" width="${W}" height="${D}" ${attrs}/>${arc(72+W,58+D,72,58+D,16)}${arc(72+W,58,72+W,58+D,9)}${text(72+W/2,58+D+22,w+"cm").replace("<text ",'<text style="paint-order:stroke;stroke:#fff;stroke-width:6px" ')}${text(72+W+40,58+D/2+6,d+"cm")}${text(72+W/2,Math.max(214,58+D+44),"위","view-label")}</g>`;
const side=`<g class="source52-p48e12-view"><rect x="475" y="22" width="${Dp}" height="${H}" ${attrs}/>${text(475+Dp/2,22+H+32,d+"cm")}${text(475+Dp+47,22+H/2+6,h+"cm")}${text(475+Dp/2,272,"옆","view-label")}</g>`;
if(mobile)return `<div class="source52-p48e12-mobile"><svg viewBox="40 38 330 205" role="img" aria-label="위에서 본 직육면체: 가로 ${w}cm, 세로 ${d}cm" xmlns="http://www.w3.org/2000/svg">${top}</svg><svg viewBox="450 6 190 284" role="img" aria-label="옆에서 본 직육면체: 가로 ${d}cm, 높이 ${h}cm" xmlns="http://www.w3.org/2000/svg">${side}</svg></div>`;
return `<svg class="source52-p48e12-desktop" viewBox="35 0 620 300" role="img" aria-label="위에서 본 그림은 ${w}cm와 ${d}cm, 옆에서 본 그림은 ${d}cm와 ${h}cm인 직육면체" xmlns="http://www.w3.org/2000/svg">${top}${side}</svg>`;}
const variantOf=(w,d,h)=>{const t=4*(w+d+h);return {answer:`${t}cm`,prompt:`<p>어떤 직육면체를 위와 옆에서 본 그림이 다음과 같다. 이 직육면체의 모든 모서리의 합은 몇 cm인가?</p>${diagramV(w,d,h)}${diagramV(w,d,h,true)}`,solution:`<p>모든 모서리의 길이를 더해 봅시다.</p><ol><li>위에서 본 그림에서 가로는 ${w}cm, 세로는 ${d}cm입니다.</li><li>옆에서 본 그림에서 세로는 ${d}cm, 높이는 ${h}cm입니다.</li><li>직육면체에는 각 방향의 모서리가 4개씩 있으므로 <strong>4 × (${w} + ${d} + ${h}) = ${t}</strong>입니다.</li></ol><p class="source52-p48e12-final-answer">답: ${t}cm</p>${diagramV(w,d,h)}${diagramV(w,d,h,true)}`};};
const VARIANTS=Object.freeze([variantOf(11,6,8),variantOf(9,5,10)]);
function makeQuestion(pool=0){const q=makeQuestion0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function makeQuestion0() {
    const answerModel = verifyModel();
    const prompt = `<div class="source52-p48e12-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>어떤 직육면체를 위와 옆에서 본 그림이 다음과 같다. 이 직육면체의 모든 모서리의 합은 몇 cm인가?</p>${diagram()}${diagram({ mobile: true })}</div>`;
    const solution = `<div class="source52-p48e12-solution" data-source-answer="${sourceItemId}"><p>모든 모서리의 길이를 더해 봅시다.</p><ol><li>위에서 본 그림에서 가로는 12cm, 세로는 4cm입니다.</li><li>옆에서 본 그림에서 세로는 4cm, 높이는 10cm입니다.</li><li>직육면체에는 각 방향의 모서리가 4개씩 있으므로 <strong>4 × (12 + 4 + 10) = 104</strong>입니다.</li></ol><p class="source52-p48e12-final-answer">답: 104cm</p>${diagram()}${diagram({ mobile: true })}</div>`;
    return Object.freeze({ prompt, answer: "104cm", solution, sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0,
      verifiedVariantId: `${sourceItemId}:source-orthographic-views`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2,
      sourceStructurePreserved: true, answerVisualRequired: false, answerVisualStatus: "not-required", publisherKeyVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-three-dimension-edge-sum",
      generationMode: "fixed-verified-pool", verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P48E12Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && [0,1,2].includes(Number(variant)) ? makeQuestion(Number(variant)) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P48E12Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, dimensions, answerCm, verifyModel, diagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_P48_EX1=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const sourceItemId='5-2-u5-e1-exploration',generatorKey='source52CuboidPropertiesPage48Exploration1';
function diagram(){return `<svg class="p48ex1-diagram" viewBox="0 0 250 240" role="img" aria-label="앞면의 꼭짓점이 ㄱ ㄴ ㅂ ㅁ이고 뒷면의 꼭짓점이 ㄹ ㄷ ㅅ ㅇ인 직육면체. 보이지 않는 모서리는 점선"><g stroke="none"><path fill="#d4d4d4" d="M35 75 H155 V210 H35 Z"/><path fill="#9c9c9c" d="M155 75 L205 25 V160 L155 210 Z"/></g><g fill="none" stroke="#191511" stroke-width="1.7" stroke-linejoin="round"><path stroke-dasharray="4 3" d="M85 25 V160 M35 210 L85 160 H205"/><path d="M35 75 L85 25 H205 L155 75 Z M35 75 H155 V210 H35 Z M155 75 L205 25 V160 L155 210"/></g><g fill="#191511" font-size="20" font-family="sans-serif"><text x="14" y="78">ㄱ</text><text x="159" y="96">ㄴ</text><text x="209" y="24">ㄷ</text><text x="77" y="19">ㄹ</text><text x="14" y="216">ㅁ</text><text x="157" y="230">ㅂ</text><text x="210" y="168">ㅅ</text><text x="66" y="160">ㅇ</text></g></svg>`;}
function build(){const prompt=`<div class="p48ex1-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음 직육면체를 보고 물음에 답하여라.</p><div class="p48ex1-layout"><ol><li>보이지 않는 면을 모두 써라.</li><li>보이지 않는 모서리를 모두 써라.</li><li>두 밑면 중 한 밑면이 면 <span class="p48ex1-face">ㄴㅂㅅㄷ</span>일 때, 다른 한 밑면은 무엇인가?</li><li>면 <span class="p48ex1-face">ㄱㅁㅂㄴ</span>이 밑면일 때, 옆면을 모두 찾아 써라.</li><li>꼭짓점, 모서리, 면의 개수는 각각 몇 개인가?</li><li>전개도를 만들기 위해 몇 개의 모서리를 잘라야 하는가?</li></ol>${diagram()}</div></div>`;const solution=`<div class="p48ex1-solution" data-source-answer="${sourceItemId}"><p>① 보이지 않는 면은 <strong>ㄱㄹㅇㅁ, ㄹㄷㅅㅇ, ㅁㅂㅅㅇ</strong>입니다.</p><p>② 점선으로 나타난 보이지 않는 모서리는 <strong>ㄹㅇ, ㅇㅅ, ㅇㅁ</strong>입니다.</p><p>③ 면 ㄴㅂㅅㄷ과 마주 보는 면은 <strong>ㄱㅁㅇㄹ</strong>입니다.</p><p>④ 면 ㄱㅁㅂㄴ과 마주 보는 면을 다른 밑면으로 두면, 옆면은 <strong>ㄱㄴㄷㄹ, ㄴㅂㅅㄷ, ㅁㅂㅅㅇ, ㄱㅁㅇㄹ</strong>입니다.</p><p>⑤ 꼭짓점은 <strong>8개</strong>, 모서리는 <strong>12개</strong>, 면은 <strong>6개</strong>입니다.</p><p>⑥ 여섯 면이 한 덩어리의 전개도로 이어지려면 모서리 5개를 남겨야 합니다. 나머지 <strong>12−5=7개</strong>의 모서리를 자릅니다.</p></div>`;return Object.freeze({prompt,solution,answer:'각 물음의 답은 풀이 참고',answerVisual:'',answerVisualRequired:false,answerVisualStatus:'not-required',automaticGrading:false,resultContract:'ordered-tuple',sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:six-cuboid-properties`,generationMode:'fixed-verified-pool',verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:44,sourcePrintedPage:48,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'independent-vertex-edge-face-incidence-and-net-cuts'});}
function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=='function'||typeof bank.generate!=='function')return false;if(bank.__source52P48Ex1Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:''):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?(resolves(type)&&Number(variant)===0?build():null):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,'__source52P48Ex1Installed',{value:true});return true;}
return Object.freeze({sourceItemId,generatorKey,diagram,build,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_P48_E14=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const sourceItemId='5-2-u5-e1-example-4',generatorKey='source52CuboidThreeLoopPage48Example14';
function diagram(){return `<svg class="p48e14-diagram" viewBox="0 0 400 195" role="img" aria-label="직육면체를 서로 다른 세 방향으로 끈으로 묶은 그림"><g fill="none" stroke="#191511" stroke-width="2" stroke-linejoin="round"><path d="M55 85 H275 L345 40 H125 Z M55 85 V155 H275 V85 M275 155 L345 110 V40"/><g stroke-width="2.6"><path d="M55 120 H275 L345 75 M90 62.5 H310 V132.5 M165 155 V85 L235 40"/></g></g></svg>`;}
// VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
const VARIANTS=Object.freeze([
{answer:'16cm',prompt:`<p>길이가 144cm인 끈으로 그림과 같은 직육면체를 묶었다. 가로는 높이의 2배이고, 세로보다 4cm 길 때, 가로는 몇 cm인가? (단, 매듭의 길이는 생각하지 않는다.)</p>${diagram()}`,solution:'<p>끈을 세 방향으로 한 바퀴씩 두르면 가로, 세로, 높이가 각각 네 번씩 나타납니다. 따라서 세 변의 길이 합은 144÷4=36cm입니다.</p><p>높이를 한 부분으로 보면 가로는 두 부분이고 세로는 두 부분보다 4cm 짧습니다. 그러므로 다섯 부분에서 4cm를 뺀 길이가 36cm입니다.</p><p>한 부분은 (36+4)÷5=8cm이므로 가로는 8×2=<strong>16cm</strong>입니다.</p><p>확인: 가로 16cm, 세로 12cm, 높이 8cm일 때 세 방향 끈의 길이는 56cm, 40cm, 48cm로 합이 144cm입니다.</p>',answerModel:{width:16,depth:12,height:8,ropeLength:144}},
{answer:'24cm',prompt:`<p>길이가 192cm인 끈으로 그림과 같은 직육면체를 묶었다. 가로는 높이의 4배이고, 세로보다 6cm 길 때, 가로는 몇 cm인가? (단, 매듭의 길이는 생각하지 않는다.)</p>${diagram()}`,solution:'<p>끈을 세 방향으로 한 바퀴씩 두르면 가로, 세로, 높이가 각각 네 번씩 나타납니다. 따라서 세 변의 길이 합은 192÷4=48cm입니다.</p><p>높이를 한 부분으로 보면 가로는 네 부분이고 세로는 네 부분보다 6cm 짧습니다. 그러므로 아홉 부분에서 6cm를 뺀 길이가 48cm입니다.</p><p>한 부분은 (48+6)÷9=6cm이므로 가로는 6×4=<strong>24cm</strong>입니다.</p><p>확인: 가로 24cm, 세로 18cm, 높이 6cm일 때 세 방향 끈의 길이는 84cm, 48cm, 60cm로 합이 192cm입니다.</p>',answerModel:{width:24,depth:18,height:6,ropeLength:192}}
]);
function build(pool=0){const q=build0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function build0(){return Object.freeze({prompt:`<div class="p48e14-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>길이가 120cm인 끈으로 그림과 같은 직육면체를 묶었다. 가로는 높이의 3배이고, 세로보다 5cm 길 때, 가로는 몇 cm인가? (단, 매듭의 길이는 생각하지 않는다.)</p>${diagram()}</div>`,answer:'15cm',solution:`<div class="p48e14-solution" data-source-answer="${sourceItemId}"><p>끈을 세 방향으로 한 바퀴씩 두르면 가로, 세로, 높이가 각각 네 번씩 나타납니다. 따라서 세 변의 길이 합은 120÷4=30cm입니다.</p><p>높이를 한 부분으로 보면 가로는 세 부분이고 세로는 세 부분보다 5cm 짧습니다. 그러므로 일곱 부분에서 5cm를 뺀 길이가 30cm입니다.</p><p>한 부분은 (30+5)÷7=5cm이므로 가로는 5×3=<strong>15cm</strong>입니다.</p><p>확인: 가로 15cm, 세로 10cm, 높이 5cm일 때 세 방향 끈의 길이는 50cm, 40cm, 30cm로 합이 120cm입니다.</p></div>`,answerVisual:'',answerVisualRequired:false,answerVisualStatus:'not-required',answerModel:{width:15,depth:10,height:5,ropeLength:120},sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:three-loop`,generationMode:'fixed-verified-pool',verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:44,sourcePrintedPage:48,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'independent-three-loop-equations-and-substitution'});}
function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=='function'||typeof bank.generate!=='function')return false;if(bank.__source52P48E14Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:''):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?(resolves(type)&&build(Number(variant))):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,'__source52P48E14Installed',{value:true});return true;}
return Object.freeze({sourceItemId,generatorKey,diagram,build,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_U5_THREE_ROPE_SHORTEST=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const id='5-2-u5-e1-example-4-three-rope-shortest',key='source52U5ThreeRopeShortest';
const cases=Object.freeze([[5,7,9],[4,7,10],[3,7,11],[6,10,15]]);
function build(root,i){if(!Number.isInteger(i)||i<0||i>=cases.length)return null;const source=root.HSE_SOURCE52_P48_E14;if(!source)return null;const [x,y,z]=cases[i],lengths=[2*(x+y),2*(x+z),2*(y+z)].sort((a,b)=>a-b),[a,b,c]=lengths;return {prompt:`<div data-source-item-id="${id}" data-pool-index="${i}"><p>그림처럼 직육면체를 서로 다른 세 방향으로 한 바퀴씩 묶는 데 필요한 세 끈의 길이는 각각 ${a}cm, ${b}cm, ${c}cm입니다. 매듭의 길이와 끈의 두께는 생각하지 않습니다. 이 직육면체의 가장 짧은 모서리는 몇 cm인가요?</p>${source.diagram()}</div>`,solution:`<div data-source-answer="${id}"><p>모서리 길이를 짧은 순서대로 가, 나, 다라 하면 세 끈의 길이는 각각 2×(가+나), 2×(가+다), 2×(나+다)입니다.</p><p>두 짧은 끈의 길이에서 가장 긴 끈의 길이를 빼면 4×가가 남습니다. 따라서 (${a}+${b}−${c})÷4=<strong>${x}cm</strong>입니다.</p><p>확인: 세 모서리가 ${x}cm, ${y}cm, ${z}cm일 때 세 끈의 길이는 ${a}cm, ${b}cm, ${c}cm입니다.</p></div>`,answer:String(x),automaticGrading:true,resultContract:'single-value',sourceItemId:id,sourceParentItemId:'5-2-u5-e1-example-4',generator:key,variant:i,variantIndex:i,poolIndex:i,verifiedPoolIndex:i,verifiedVariantCount:4,verifiedVariantTarget:4,generationMode:'fixed-verified-pool',variantProvenance:'synthetic-three-separate-rope-lengths',publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'independent-pairwise-sum-enumeration'};}
function install(root){const api=root?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__u5ThreeRopeShortestInstalled)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api),match=t=>t&&(t.id===id||t.sourceItemId===id||t.generatorKey===key),valid=t=>t?.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false;api.generatorKey=t=>match(t)?(valid(t)?key:''):oldKey(t);api.generate=(t,u,d,s,v=0)=>match(t)?(valid(t)?build(root,v):null):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,'__u5ThreeRopeShortestInstalled',{value:true});return true;}
return Object.freeze({id,key,cases,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE48_E13 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e1-example-3";
  const generatorKey = "source52CuboidFourPiecesPage48Example13";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 44, sourcePrintedPage: 48 });
  const source = Object.freeze({ width: 7, depth: 5, height: 3, xCutRatio: 1 / 3, depthCutRatio: 0.43 });

  function verifyModel() {
    const { width, depth, height } = source;
    for (const [xCutRatio, depthCutRatio] of [[source.xCutRatio, source.depthCutRatio], [0.19, 0.28], [0.67, 0.81]]) {
      if (xCutRatio <= 0 || xCutRatio >= 1 || depthCutRatio <= 0 || depthCutRatio >= 1) throw new Error("두 절단은 각각 직육면체 안쪽에 있어야 합니다.");
      const cutWidths = [width * xCutRatio, width * (1 - xCutRatio)];
      const cutDepths = [depth * depthCutRatio, depth * (1 - depthCutRatio)];
      const cutPieces = cutWidths.flatMap(pieceWidth => cutDepths.map(pieceDepth => ({ width: pieceWidth, depth: pieceDepth, height })));
      const cutTotals = [
        cutPieces.reduce((sum, piece) => sum + piece.width, 0),
        cutPieces.reduce((sum, piece) => sum + piece.depth, 0),
        cutPieces.reduce((sum, piece) => sum + piece.height, 0)
      ];
      const cutEdgeTotal = cutPieces.reduce((sum, piece) => sum + 4 * (piece.width + piece.depth + piece.height), 0);
      if (cutPieces.length !== 4 || Math.abs(cutTotals[0] - 14) > 1e-9 || Math.abs(cutTotals[1] - 10) > 1e-9 || cutTotals[2] !== 12 || Math.abs(cutEdgeTotal - 144) > 1e-9) {
        throw new Error("절단 위치와 관계없이 네 조각의 모서리 합은 144cm여야 합니다.");
      }
    }
    const widths = [width * source.xCutRatio, width * (1 - source.xCutRatio)];
    const depths = [depth * source.depthCutRatio, depth * (1 - source.depthCutRatio)];
    const pieces = widths.flatMap(pieceWidth => depths.map(pieceDepth => Object.freeze({ width: pieceWidth, depth: pieceDepth, height })));
    if (pieces.length !== 4 || pieces.some(piece => piece.width <= 0 || piece.depth <= 0 || piece.height !== 3)) throw new Error("원문처럼 네 개의 양의 크기 직육면체가 만들어져야 합니다.");
    const sumWidth = pieces.reduce((sum, piece) => sum + piece.width, 0);
    const sumDepth = pieces.reduce((sum, piece) => sum + piece.depth, 0);
    const sumHeight = pieces.reduce((sum, piece) => sum + piece.height, 0);
    const sumPieceEdgeLengths = pieces.reduce((sum, piece) => sum + 4 * (piece.width + piece.depth + piece.height), 0);
    if (Math.abs(sumWidth - 14) > 1e-9 || Math.abs(sumDepth - 10) > 1e-9 || sumHeight !== 12 || Math.abs(sumPieceEdgeLengths - 144) > 1e-9) {
      throw new Error("네 조각의 전체 모서리 길이 합은 144cm여야 합니다.");
    }
    return Object.freeze({ width, depth, height, pieces: pieces.map(piece => Object.freeze({ ...piece })), sumWidth, sumDepth, sumHeight,
      edgeCount: 12, answerCm: 144, formula: "4 × (2 × 7 + 2 × 5 + 4 × 3)" });
  }

  function diagram() {
    verifyModel();
    const edge = (x1, y1, x2, y2, cls = "edge") => `<line class="source52-p48e13-${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    const label = (x, y, value, cls = "dimension") => `<text class="source52-p48e13-${cls}" x="${x}" y="${y}">${value}</text>`;
    const A = [110, 270], B = [460, 270], C = [560, 170], D = [210, 170];
    const At = [110, 120], Bt = [460, 120], Ct = [560, 20], Dt = [210, 20];
    const xRatio = source.xCutRatio, dRatio = source.depthCutRatio;
    const xf = A[0] + (B[0] - A[0]) * xRatio;
    const xb = D[0] + (C[0] - D[0]) * xRatio;
    const yf = At[1] + (Dt[1] - At[1]) * dRatio;
    const yr = Bt[1] + (Ct[1] - Bt[1]) * dRatio;
    const yFrontSide = B[1] + (C[1] - B[1]) * dRatio;

    const outer = [
      edge(...At, ...Bt), edge(...Bt, ...Ct), edge(...Ct, ...Dt), edge(...Dt, ...At),
      edge(...At, ...A), edge(...A, ...B), edge(...B, ...Bt), edge(...B, ...C), edge(...C, ...Ct),
    ].join("");
    const cuts = [
      edge(xf, At[1], xf, A[1], "cut-edge"), edge(xf, At[1], xb, Dt[1], "cut-edge"),
      edge(At[0] + (Dt[0] - At[0]) * dRatio, yf, Bt[0] + (Ct[0] - Bt[0]) * dRatio, yf, "cut-edge"), edge(Bt[0] + (Ct[0] - Bt[0]) * dRatio, yr, B[0] + (C[0] - B[0]) * dRatio, yFrontSide, "cut-edge")
    ].join("");
    // 교재처럼 길이는 모서리 바깥쪽 점선 호로 나타낸다(가로 7cm 호 가운데에 글자).
    const arc = (x1, y1, x2, y2, bulge) => { const L = Math.hypot(x2 - x1, y2 - y1), nx = (y2 - y1) / L, ny = -(x2 - x1) / L; return `<path class="source52-p48e13-dimension-line" style="stroke:#222;stroke-width:1;stroke-dasharray:4 3" d="M${x1} ${y1} Q${(x1 + x2) / 2 + nx * bulge * 2} ${(y1 + y2) / 2 + ny * bulge * 2} ${x2} ${y2}"/>`; };
    const dimensionLines = [
      arc(B[0], B[1], A[0], A[1], 22), `<rect x="250" y="279" width="70" height="28" fill="#fff" stroke="none"/>`,
      arc(C[0], C[1], B[0], B[1], 14), arc(Ct[0], Ct[1], C[0], C[1], 12)
    ].join("");
    const arrows = "";
    return `<svg class="source52-p48e13-diagram" viewBox="65 -2 600 350" role="img" aria-label="가로 7cm, 세로 5cm, 높이 3cm인 직육면체를 밑면의 두 방향으로 잘라 네 개의 직육면체로 나눈 그림" xmlns="http://www.w3.org/2000/svg"><g class="source52-p48e13-solid">${outer}${cuts}</g><g class="source52-p48e13-dimensions">${dimensionLines}${arrows}${label(285,302,"7cm")}${label(548,250,"5cm")}${label(612,100,"3cm")}</g></svg>`;
  }

  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
const relabel=(svg,w,d,h)=>svg.replace('가로 7cm, 세로 5cm, 높이 3cm',`가로 ${w}cm, 세로 ${d}cm, 높이 ${h}cm`).replace('>7cm<',`>${w}cm<`).replace('>5cm<',`>${d}cm<`).replace('>3cm<',`>${h}cm<`);
const variantOf=(w,d,h)=>{const sw=2*w,sd=2*d,sh=4*h,t=4*(sw+sd+sh);return {answer:`${t}cm`,prompt:`<p>가로, 세로, 높이가 각각 ${w}cm, ${d}cm, ${h}cm인 직육면체를 그림과 같이 네 개의 작은 직육면체로 잘랐다. 네 개의 직육면체에 있는 모서리의 길이를 모두 더하면 몇 cm인가?</p>${relabel(diagram(),w,d,h)}`,solution:`<p>절단 위치가 달라도 네 조각의 가로 길이 합은 원래 가로의 두 배, 세로 길이 합은 원래 세로의 두 배입니다.</p><ol><li>네 조각에서 가로 길이의 합은 2×${w}=${sw}cm입니다.</li><li>세로 길이의 합은 2×${d}=${sd}cm이고, 높이 길이의 합은 4×${h}=${sh}cm입니다.</li><li>직육면체 한 개의 모서리 길이 합은 가로·세로·높이 합의 4배입니다. 따라서 네 조각의 모서리 길이 합은 <strong>4×(${sw}+${sd}+${sh})=${t}cm</strong>입니다.</li></ol><p class="source52-p48e13-final-answer">답: ${t}cm</p>`};};
const VARIANTS=Object.freeze([variantOf(14,10,6),variantOf(9,6,4)]);
function makeQuestion(pool=0){const q=makeQuestion0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function makeQuestion0() {
    const answerModel = verifyModel();
    const prompt = `<div class="source52-p48e13-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>가로, 세로, 높이가 각각 7cm, 5cm, 3cm인 직육면체를 그림과 같이 네 개의 작은 직육면체로 잘랐다. 네 개의 직육면체에 있는 모서리의 길이를 모두 더하면 몇 cm인가?</p>${diagram()}</div>`;
    const solution = `<div class="source52-p48e13-solution" data-source-answer="${sourceItemId}"><p>절단 위치가 달라도 네 조각의 가로 길이 합은 원래 가로의 두 배, 세로 길이 합은 원래 세로의 두 배입니다.</p><ol><li>네 조각에서 가로 길이의 합은 2×7=14cm입니다.</li><li>세로 길이의 합은 2×5=10cm이고, 높이 길이의 합은 4×3=12cm입니다.</li><li>직육면체 한 개의 모서리 길이 합은 가로·세로·높이 합의 4배입니다. 따라서 네 조각의 모서리 길이 합은 <strong>4×(14+10+12)=144cm</strong>입니다.</li></ol><p class="source52-p48e13-final-answer">답: 144cm</p></div>`;
    return Object.freeze({ prompt, answer: "144cm", solution, sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0,
      verifiedVariantId: `${sourceItemId}:source-two-direction-four-piece-cut`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2,
      sourceStructurePreserved: true, answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-four-piece-edge-sum-partition-model", generationMode: "fixed-verified-pool", verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P48E13Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? (type.id === sourceItemId || type.id === "5-2-u5-t1-3") && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && [0,1,2].includes(Number(variant)) ? makeQuestion(Number(variant)) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P48E13Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, source, verifyModel, diagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE49_M5 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e1-mission-5";
  const generatorKey = "source52CuboidEightBlocksPage49Mission5";
  const block = Object.freeze({ length: 5, width: 3, height: 1, count: 8 });
  const allocations = Object.freeze([
    [8, 1, 1], [1, 8, 1], [1, 1, 8],
    [4, 2, 1], [4, 1, 2], [2, 4, 1], [2, 1, 4], [1, 4, 2], [1, 2, 4],
    [2, 2, 2]
  ].map(row => Object.freeze(row)));
  const dimensions = allocation => Object.freeze([block.length * allocation[0], block.width * allocation[1], block.height * allocation[2]]);
  const canonical = dims => [...dims].sort((a, b) => b - a).join("×");
  const arrangements = Object.freeze(allocations.map((allocation, index) => Object.freeze({
    index: index + 1,
    blocks: allocation,
    dims: dimensions(allocation),
    canonicalDimensions: canonical(dimensions(allocation))
  })));
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 45, sourcePrintedPage: 49 });

  function verifyModel() {
    if (block.length !== 5 || block.width !== 3 || block.height !== 1 || block.count !== 8) throw new Error("원문 블록은 5×3×1cm 8개여야 합니다.");
    if (allocations.length !== 10 || allocations.some(([a, b, c]) => a * b * c !== block.count)) throw new Error("블록 수가 8개인 축별 배열을 빠짐없이 열거해야 합니다.");
    const uniqueDims = new Set(arrangements.map(row => row.canonicalDimensions));
    if (uniqueDims.size !== arrangements.length) throw new Error("회전·뒤집기 동치로 합친 뒤 결과 크기가 중복됩니다.");
    const groups = [allocations.filter(row => row.slice().sort((a, b) => b - a).join(",") === "8,1,1").length,
      allocations.filter(row => row.slice().sort((a, b) => b - a).join(",") === "4,2,1").length,
      allocations.filter(row => row[0] === 2 && row[1] === 2 && row[2] === 2).length];
    if (groups.join(",") !== "3,6,1") throw new Error("8개 블록 분배는 3+6+1가지여야 합니다.");
    return Object.freeze({ block, allocations, arrangements, groups: Object.freeze(groups), answer: 10 });
  }

  function diagram() {
    const line = (x1, y1, x2, y2, cls = "outline") => `<line class="source52-p49m5-${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    const left = 75, top = 116, frontW = 210, frontH = 48, depthX = 105, depthY = -70;
    const right = left + frontW, bottom = top + frontH, backLeft = left + depthX, backRight = right + depthX, backTop = top + depthY, backBottom = bottom + depthY;
    const outline = [line(left, top, right, top), line(right, top, right, bottom), line(right, top, backRight, backTop), line(backRight, backTop, backRight, backBottom),
      line(backRight, backBottom, right, bottom), line(right, bottom, left, bottom), line(left, bottom, left, top),
      line(left, top, backLeft, backTop), line(backLeft, backTop, backRight, backTop)].join("");
    // 교재처럼 5cm는 앞 밑변, 3cm는 오른쪽 아래 뒤로 가는 모서리, 1cm는 뒤 오른쪽 세로 모서리 바깥 점선 호로 나타낸다.
    const arc = (x1, y1, x2, y2, bulge) => { const L = Math.hypot(x2 - x1, y2 - y1), nx = (y2 - y1) / L, ny = -(x2 - x1) / L; return `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + nx * bulge * 2} ${(y1 + y2) / 2 + ny * bulge * 2} ${x2} ${y2}" style="fill:none;stroke:#222;stroke-width:1;stroke-dasharray:4 3"/>`; };
    const dimensions = `<g class="source52-p49m5-dimensions">
      ${arc(right, bottom, left, bottom, 13)}<rect x="${left + frontW / 2 - 24}" y="${bottom + 4}" width="48" height="22" style="fill:#fff;stroke:none"/><text x="${left + frontW / 2}" y="${bottom + 22}" text-anchor="middle">5cm</text>
      ${arc(backRight, backBottom, right, bottom, 10)}<text x="${(right + backRight) / 2 + 34}" y="${(bottom + backBottom) / 2 + 22}" text-anchor="middle">3cm</text>
      ${arc(backRight, backTop, backRight, backBottom, 8)}<text x="${backRight + 20}" y="${(backTop + backBottom) / 2 + 6}">1cm</text>
    </g>`;
    return `<svg class="source52-p49m5-diagram" viewBox="0 0 452 235" role="img" aria-label="5cm, 3cm, 1cm 변의 길이를 가진 직육면체 한 개" xmlns="http://www.w3.org/2000/svg"><g>${outline}</g>${dimensions}</svg>`;
  }

  function arrangementTable() {
    return `<div class="source52-p49m5-table-wrap"><table class="source52-p49m5-table"><caption>축별 블록 수와 완성한 직육면체의 크기</caption><thead><tr><th scope="col">가로·세로·높이 방향 블록 수</th><th scope="col">완성한 직육면체 크기(회전·뒤집기 동치)</th></tr></thead><tbody>${arrangements.map(row => `<tr><td>${row.blocks.join("×")}개</td><td>${row.canonicalDimensions}cm</td></tr>`).join("")}</tbody></table></div>`;
  }

  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 블록의 세 길이와 개수만 다르다. 축별 블록 수(x,y,z), x·y·z=개수를 모두 열거하고 회전·뒤집기 동치(큰 순 정렬)로 합쳐 센다.
const allocFor=N=>{const r=[];for(let x=1;x<=N;x++)for(let y=1;y<=N;y++)for(let z=1;z<=N;z++)if(x*y*z===N)r.push([x,y,z]);return r;};
const diagramV=(a,b,c)=>diagram().replace('가로, 세로, 높이',"가로, 세로, 높이").replace(/>([531])cm</g,(m,n)=>`>${{5:a,3:b,1:c}[n]}cm<`).replace('5cm, 3cm, 1cm 변의 길이를',`${a}cm, ${b}cm, ${c}cm 변의 길이를`);
const variantOf=(a,b,c,N)=>{const rows=allocFor(N).map(al=>({blocks:al,dims:[a*al[0],b*al[1],c*al[2]].sort((p,q)=>q-p)})),seen=new Set(),uniq=[];for(const r of rows){const k=r.dims.join('×');if(!seen.has(k)){seen.add(k);uniq.push({blocks:r.blocks,canonicalDimensions:k});}}
const pat=new Map();for(const r of rows){const k=r.blocks.slice().sort((p,q)=>q-p).join(',');pat.set(k,(pat.get(k)||0)+1);}
const groups=[...pat].map(([k,n])=>`(${k})의 순서 바꾸기 ${n}가지`).join(', '),sum=[...pat.values()].join('+'),tot=rows.length;
if(uniq.length!==tot)throw new Error('회전·뒤집기 동치로 합친 크기가 겹칩니다.');
const table=`<div class="source52-p49m5-table-wrap"><table class="source52-p49m5-table"><caption>축별 블록 수와 완성한 직육면체의 크기</caption><thead><tr><th scope="col">가로·세로·높이 방향 블록 수</th><th scope="col">완성한 직육면체 크기(회전·뒤집기 동치)</th></tr></thead><tbody>${uniq.map(row=>`<tr><td>${row.blocks.join("×")}개</td><td>${row.canonicalDimensions}cm</td></tr>`).join("")}</tbody></table></div>`;
return {answer:`${tot}가지`,prompt:`<p>가로, 세로, 높이가 각각 ${a}cm, ${b}cm, ${c}cm인 직육면체 ${N}개를 차곡차곡 쌓아 한 개의 직육면체를 만들려고 합니다. 같은 크기의 면끼리 닿게 하여 만들고, 돌리거나 뒤집어서 겹치는 모양은 같은 것으로 볼 때 서로 다른 직육면체는 모두 몇 개인가요?</p>${diagramV(a,b,c)}`,solution:`<p>각 조각은 ${a}cm, ${b}cm, ${c}cm의 서로 다른 변을 가집니다. 같은 크기의 면끼리 맞닿으면 같은 길이 방향끼리 이어지므로, 큰 직육면체의 세 방향에 놓인 조각 수를 각각 a, b, c라고 할 수 있습니다.</p><ol><li>조각이 모두 ${N}개이므로 <strong>a×b×c=${N}</strong>입니다.</li><li>${N}을 세 방향으로 나누는 방법은 ${groups}입니다. 모두 ${sum}=${tot}가지입니다.</li><li>완성한 크기를 회전·뒤집기 동치로 한 번 더 합쳐 확인해도 ${tot}가지 크기는 서로 겹치지 않습니다.</li></ol>${table}<p class="source52-p49m5-final-answer">답: ${tot}가지</p>`,answerVisual:diagramV(a,b,c),answerModel:{block:{length:a,width:b,height:c,count:N},answer:tot}};};
const VARIANTS=Object.freeze([variantOf(7,3,2,6),variantOf(5,2,1,9)]);
function makeQuestion(pool=0){const q=makeQuestion0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function makeQuestion0() {
    const answerModel = verifyModel();
    const prompt = `<div class="source52-p49m5-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>가로, 세로, 높이가 각각 5cm, 3cm, 1cm인 직육면체 8개를 차곡차곡 쌓아 한 개의 직육면체를 만들려고 합니다. 같은 크기의 면끼리 닿게 하여 만들고, 돌리거나 뒤집어서 겹치는 모양은 같은 것으로 볼 때 서로 다른 직육면체는 모두 몇 개인가요?</p>${diagram()}</div>`;
    const solution = `<div class="source52-p49m5-solution" data-source-answer="${sourceItemId}"><p>각 조각은 5cm, 3cm, 1cm의 서로 다른 변을 가집니다. 같은 크기의 면끼리 맞닿으면 같은 길이 방향끼리 이어지므로, 큰 직육면체의 세 방향에 놓인 조각 수를 각각 a, b, c라고 할 수 있습니다.</p><ol><li>조각이 모두 8개이므로 <strong>a×b×c=8</strong>입니다.</li><li>8을 세 방향으로 나누는 방법은 (8,1,1)의 순서 바꾸기 3가지, (4,2,1)의 순서 바꾸기 6가지, (2,2,2) 1가지입니다. 모두 3+6+1=10가지입니다.</li><li>완성한 크기를 회전·뒤집기 동치로 한 번 더 합쳐 확인해도 열 가지 크기는 서로 겹치지 않습니다.</li></ol>${arrangementTable()}<p class="source52-p49m5-final-answer">답: 10가지</p></div>`;
    return Object.freeze({ prompt, answer: "10가지", solution, answerVisual: diagram(), sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0,
      poolIndex: 0, verifiedPoolIndex: 0, verifiedVariantId: `${sourceItemId}:ten-distinct-prism-arrangements`, difficultyOffset: 0,
      difficultyLevel: 2, difficultyRank: 2, sourceStructurePreserved: true, answerVisualRequired: true,
      answerVisualStatus: "verified-reconstruction", publisherKeyVerified: false, publisherAnswerVerified: false,
      handwrittenAnswerVerified: false, answerVerification: "independent-distinct-dimensions-factor-triples", generationMode: "fixed-verified-pool",
      verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P49M5Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? (type.id === sourceItemId || type.id === "5-2-u5-t1-5") && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && [0,1,2].includes(Number(variant)) ? makeQuestion(Number(variant)) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P49M5Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, block, allocations, arrangements, verifyModel, diagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_CUBOID_PAGE50_EXAMPLE21=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const sourceItemId="5-2-u5-e2-example-2-1",generatorKey="source52CuboidNetSegmentLengthPage50Example21";
  function verifyModel(){const sideHeight=16,coloredArea=192,shadedWidth=coloredArea/sideHeight,otherWidth=8,widths=[otherWidth,shadedWidth,otherWidth,shadedWidth],segmentLength=widths.reduce((sum,value)=>sum+value,0);if(shadedWidth!==12||widths.join(",")!=="8,12,8,12"||segmentLength!==40)throw new Error("원문 치수에서 네 옆면 폭과 ㄱㄹ 길이가 하나로 정해지지 않습니다.");return Object.freeze({sideHeight,coloredArea,shadedWidth,otherWidth,widths:Object.freeze(widths),segmentLength});}
  // 교재처럼 길이는 변 바깥쪽 점선 호와 가로 글자로, 색칠한 면은 진한 회색, 전개도 바깥선은 보통 굵기.
  const arc=(x1,y1,x2,y2,b)=>{const L=Math.hypot(x2-x1,y2-y1),nx=(y2-y1)/L,ny=-(x2-x1)/L;return `<path d="M${x1} ${y1} Q${(x1+x2)/2+nx*b*2} ${(y1+y2)/2+ny*b*2} ${x2} ${y2}" style="fill:none;stroke:#222;stroke-width:1;stroke-dasharray:4 3"/>`;};
  function diagram(){const m=verifyModel(),scale=7,x0=52,y0=88,h=m.sideHeight*scale,widths=m.widths.map(v=>v*scale),xs=[x0];for(const w of widths)xs.push(xs.at(-1)+w);const row=`<rect x="${xs[3]}" y="${y0}" width="${widths[3]}" height="${h}" class="source52-p50e21-shaded" style="fill:#a0a0a0"/><rect x="${x0}" y="${y0}" width="${xs[4]-x0}" height="${h}" class="source52-p50e21-net" style="stroke-width:1.8"/>${widths.slice(0,3).map((_,i)=>`<line class="source52-p50e21-fold" x1="${xs[i+1]}" y1="${y0}" x2="${xs[i+1]}" y2="${y0+h}"/>`).join("")}`;
    const tabs=`<rect x="${xs[3]}" y="${y0-m.otherWidth*scale}" width="${widths[3]}" height="${m.otherWidth*scale}" class="source52-p50e21-net" style="stroke-width:1.8"/><rect x="${xs[1]}" y="${y0+h}" width="${widths[1]}" height="${m.otherWidth*scale}" class="source52-p50e21-net" style="stroke-width:1.8"/>`;
    const topEdge=`<text class="source52-p50e21-endpoint" x="${x0-10}" y="${y0-7}">ㄱ</text><text class="source52-p50e21-endpoint" x="${xs[4]+4}" y="${y0-7}">ㄹ</text><text class="source52-p50e21-endpoint" x="${x0-10}" y="${y0+h+18}">ㄴ</text><text class="source52-p50e21-endpoint" x="${xs[4]+4}" y="${y0+h+18}">ㄷ</text>`;
    return `<svg class="source52-p50e21-diagram" viewBox="-25 0 ${xs[4]+65} ${y0+h+m.otherWidth*scale+45}" role="img" aria-label="높이 16cm, 윗면의 세로 8cm, 색칠한 가 면의 넓이 192제곱센티미터인 직육면체 전개도; ㄱ과 ㄹ은 네 옆면 띠의 양 끝점" xmlns="http://www.w3.org/2000/svg"><g>${row}${tabs}${topEdge}${arc(x0,y0+h,x0,y0,13)}<text class="source52-p50e21-label" x="${x0-15}" y="${y0+h/2+5}" text-anchor="end">16cm</text><circle class="source52-p50e21-face-circle" cx="${xs[3]+widths[3]/2}" cy="${y0+h/2-5}" r="12"/><text class="source52-p50e21-label" x="${xs[3]+widths[3]/2}" y="${y0+h/2-5}" text-anchor="middle" dominant-baseline="middle">가</text>${arc(xs[3],y0,xs[3],y0-m.otherWidth*scale,8)}<text class="source52-p50e21-label" x="${xs[3]-10}" y="${y0-m.otherWidth*scale/2+5}" text-anchor="end">8cm</text></g></svg>`;
  }
  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 높이·색칠한 면의 넓이·윗면 세로만 다르다(원본 diagram 함수를 그대로 복사해 값만 인자로 받음).
function diagramV(m){const scale=7,x0=52,y0=88,h=m.sideHeight*scale,widths=m.widths.map(v=>v*scale),xs=[x0];for(const w of widths)xs.push(xs.at(-1)+w);const row=`<rect x="${xs[3]}" y="${y0}" width="${widths[3]}" height="${h}" class="source52-p50e21-shaded" style="fill:#a0a0a0"/><rect x="${x0}" y="${y0}" width="${xs[4]-x0}" height="${h}" class="source52-p50e21-net" style="stroke-width:1.8"/>${widths.slice(0,3).map((_,i)=>`<line class="source52-p50e21-fold" x1="${xs[i+1]}" y1="${y0}" x2="${xs[i+1]}" y2="${y0+h}"/>`).join("")}`;
    const tabs=`<rect x="${xs[3]}" y="${y0-m.otherWidth*scale}" width="${widths[3]}" height="${m.otherWidth*scale}" class="source52-p50e21-net" style="stroke-width:1.8"/><rect x="${xs[1]}" y="${y0+h}" width="${widths[1]}" height="${m.otherWidth*scale}" class="source52-p50e21-net" style="stroke-width:1.8"/>`;
    const topEdge=`<text class="source52-p50e21-endpoint" x="${x0-10}" y="${y0-7}">ㄱ</text><text class="source52-p50e21-endpoint" x="${xs[4]+4}" y="${y0-7}">ㄹ</text><text class="source52-p50e21-endpoint" x="${x0-10}" y="${y0+h+18}">ㄴ</text><text class="source52-p50e21-endpoint" x="${xs[4]+4}" y="${y0+h+18}">ㄷ</text>`;
    return `<svg class="source52-p50e21-diagram" viewBox="-25 0 ${xs[4]+65} ${y0+h+m.otherWidth*scale+45}" role="img" aria-label="높이 ${m.sideHeight}cm, 윗면의 세로 ${m.otherWidth}cm, 색칠한 가 면의 넓이 ${m.coloredArea}제곱센티미터인 직육면체 전개도; ㄱ과 ㄹ은 네 옆면 띠의 양 끝점" xmlns="http://www.w3.org/2000/svg"><g>${row}${tabs}${topEdge}${arc(x0,y0+h,x0,y0,13)}<text class="source52-p50e21-label" x="${x0-15}" y="${y0+h/2+5}" text-anchor="end">${m.sideHeight}cm</text><circle class="source52-p50e21-face-circle" cx="${xs[3]+widths[3]/2}" cy="${y0+h/2-5}" r="12"/><text class="source52-p50e21-label" x="${xs[3]+widths[3]/2}" y="${y0+h/2-5}" text-anchor="middle" dominant-baseline="middle">가</text>${arc(xs[3],y0,xs[3],y0-m.otherWidth*scale,8)}<text class="source52-p50e21-label" x="${xs[3]-10}" y="${y0-m.otherWidth*scale/2+5}" text-anchor="end">${m.otherWidth}cm</text></g></svg>`;
  }
const variantOf=(h,A,o)=>{const sh=A/h,seg=2*(o+sh),m={sideHeight:h,coloredArea:A,shadedWidth:sh,otherWidth:o,widths:[o,sh,o,sh],segmentLength:seg};return {answer:`${seg}cm`,prompt:`<p>직육면체의 전개도에서 색칠한 ㉮면의 넓이가 ${A}cm²라고 합니다. 선분 ㄱㄹ의 길이는 몇 cm인가요?</p>${diagramV(m)}`,solution:`<p>전개도의 옆면 네 장은 직육면체를 둘러싸므로 폭이 차례로 ${o}cm, ${sh}cm, ${o}cm, ${sh}cm입니다.</p><ol><li>색칠한 면의 높이는 ${h}cm이고 넓이는 ${A}cm²입니다. 따라서 그 폭은 ${A}÷${h}=${sh}cm입니다.</li><li>윗면에 표시된 ${o}cm는 나머지 옆면 폭과 번갈아 나타납니다. 네 옆면의 폭은 ${o}, ${sh}, ${o}, ${sh}cm입니다.</li><li>ㄱㄹ은 네 옆면을 펼친 윗변 전체이므로 ${o}+${sh}+${o}+${sh}=<strong>${seg}cm</strong>입니다.</li></ol><p class="source52-p50e21-equation">ㄱㄹ = 2×(${o}+${sh})=${seg}cm</p><p class="source52-p50e21-answer">답: ${seg}cm</p>`,answerVisual:diagramV(m)};};
const VARIANTS=Object.freeze([variantOf(18,270,9),variantOf(14,154,6)]);
function build(pool=0){const q=build0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function build0() {const m=verifyModel(),prompt=`<div class="source52-p50e21-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>직육면체의 전개도에서 색칠한 ㉮면의 넓이가 192cm²라고 합니다. 선분 ㄱㄹ의 길이는 몇 cm인가요?</p>${diagram()}</div>`,solution=`<div class="source52-p50e21-solution" data-source-answer="${sourceItemId}"><p>전개도의 옆면 네 장은 직육면체를 둘러싸므로 폭이 차례로 8cm, 12cm, 8cm, 12cm입니다.</p><ol><li>색칠한 면의 높이는 16cm이고 넓이는 192cm²입니다. 따라서 그 폭은 192÷16=12cm입니다.</li><li>윗면에 표시된 8cm는 나머지 옆면 폭과 번갈아 나타납니다. 네 옆면의 폭은 8, 12, 8, 12cm입니다.</li><li>ㄱㄹ은 네 옆면을 펼친 윗변 전체이므로 8+12+8+12=<strong>40cm</strong>입니다.</li></ol><p class="source52-p50e21-equation">ㄱㄹ = 2×(8+12)=40cm</p><p class="source52-p50e21-answer">답: 40cm</p></div>`;return Object.freeze({prompt,answer:"40cm",solution,answerVisual:diagram(),sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:four-side-face-strip`,generationMode:"fixed-verified-pool",verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:"verified-reconstruction",sourcePdfPage:46,sourcePrintedPage:50,publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-colored-face-area-and-net-side-strip",questionModel:{coloredFaceArea:192,sideHeight:16,topFlapWidth:8},answerModel:{sideWidths:m.widths,segmentLength:m.segmentLength}});}
  function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
  function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type))return null;if(![0,1,2].includes(Number(variant)))return null;return build(Number(variant));}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52U5P50E21Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,"__source52U5P50E21Installed",{value:true});return true;}
  return Object.freeze({sourceItemId,generatorKey,verifyModel,diagram,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE52_P50_E22 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u5-e2-example-2-2";
  const generatorKey = "source52CuboidSquarePaperNetEdgeSumPage50Example22";
  function verifyModel() {
    const side = 20, flapHeight = 4, bottomOpening = side - 14;
    const topOpening = bottomOpening;
    const otherWidth = (side - 2 * bottomOpening) / 2;
    const sideWidths = [otherWidth, bottomOpening, otherWidth, bottomOpening];
    const height = side - 2 * flapHeight;
    const dimensions = [height, sideWidths[0], sideWidths[1]];
    if(side!==20||flapHeight!==4||topOpening!==6||bottomOpening!==6||sideWidths.join(",")!=="4,6,4,6"||height!==12||dimensions.join(",")!=="12,4,6") throw new Error("원문 절단 그림에서 직육면체 전개도가 하나로 정해지지 않습니다.");
    return Object.freeze({ side, flapHeight, topOpening, bottomOpening, sideWidths, height, dimensions, edgeSum: 4 * dimensions.reduce((a,b)=>a+b,0) });
  }
  // 문제 그림은 교재처럼 정사각형 종이와 잘라 낼 세 부분만 그린다(면 경계선은 풀이 그림에만). 길이는 점선 호로 표시한다.
  const arc=(x1,y1,x2,y2,b)=>{const L=Math.hypot(x2-x1,y2-y1),nx=(y2-y1)/L,ny=-(x2-x1)/L;return `<path d="M${x1} ${y1} Q${(x1+x2)/2+nx*b*2} ${(y1+y2)/2+ny*b*2} ${x2} ${y2}" style="fill:none;stroke:#222;stroke-width:1;stroke-dasharray:4 3"/>`;};
  function diagram({ showFolds = false } = {}) {
    const m=verifyModel(), s=14, x=50, y=38, w=m.side*s, h=m.side*s;
    const cut = `<rect class="source52-p50e22-cut" style="fill:#aaa !important" x="${x}" y="${y}" width="${4*s}" height="${4*s}"/><rect class="source52-p50e22-cut" style="fill:#aaa !important" x="${x+10*s}" y="${y}" width="${10*s}" height="${4*s}"/><rect class="source52-p50e22-cut" style="fill:#aaa !important" x="${x}" y="${y+16*s}" width="${14*s}" height="${4*s}"/>`;
    const faceStrip = `<rect class="source52-p50e22-net" x="${x}" y="${y+4*s}" width="${w}" height="${12*s}"/>${showFolds ? `<line class="source52-p50e22-fold" x1="${x+4*s}" y1="${y+4*s}" x2="${x+4*s}" y2="${y+16*s}"/><line class="source52-p50e22-fold" x1="${x+10*s}" y1="${y+4*s}" x2="${x+10*s}" y2="${y+16*s}"/><line class="source52-p50e22-fold" x1="${x+14*s}" y1="${y+4*s}" x2="${x+14*s}" y2="${y+16*s}"/>` : ""}`;
    const flaps = `<rect class="source52-p50e22-flap" x="${x+4*s}" y="${y}" width="${6*s}" height="${4*s}"/><rect class="source52-p50e22-flap" x="${x+14*s}" y="${y+16*s}" width="${6*s}" height="${4*s}"/>`;
    return `<svg class="geometry-diagram source52-p50e22-diagram" viewBox="-38 0 418 400" role="img" aria-label="20cm 정사각형 종이에서 색칠한 부분 세 곳을 자른 직육면체 전개도"><rect class="source52-p50e22-outline" style="stroke-width:1.8" x="${x}" y="${y}" width="${w}" height="${h}"/>${showFolds ? faceStrip + flaps : ""}${cut.replace(/fill:#aaa !important"/g, 'fill:#c8c8c8 !important;stroke-width:1.8"')}${arc(x,y+4*s,x,y,9)}<text class="source52-p50e22-label" x="${x-11}" y="${y+2*s}" text-anchor="end" style="text-anchor:end" dominant-baseline="middle">4cm</text>${arc(x+14*s,y+h,x,y+h,14)}<rect x="${x+7*s-26}" y="${y+h+4}" width="52" height="20" style="fill:#fff;stroke:none"/><text class="source52-p50e22-label" x="${x+7*s}" y="${y+h+20}" text-anchor="middle">14cm</text></svg>`;
  }
  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 정사각형 종이 한 변 S, 위·아래로 접는 높이 f, 옆면 폭 w1·bo(S=2w1+2bo). 길이에 비례해 가로 280px로 그린다(원본 diagram과 같은 양식).
function diagramV(S,f,w1,bo,showFolds=false){const s=280/S,x=50,y=38,w=S*s,h=S*s,F=v=>+v.toFixed(1);
const cut=`<rect class="source52-p50e22-cut" style="fill:#c8c8c8 !important;stroke-width:1.8" x="${x}" y="${y}" width="${F(w1*s)}" height="${F(f*s)}"/><rect class="source52-p50e22-cut" style="fill:#c8c8c8 !important;stroke-width:1.8" x="${F(x+(w1+bo)*s)}" y="${y}" width="${F((S-w1-bo)*s)}" height="${F(f*s)}"/><rect class="source52-p50e22-cut" style="fill:#c8c8c8 !important;stroke-width:1.8" x="${x}" y="${F(y+(S-f)*s)}" width="${F((S-bo)*s)}" height="${F(f*s)}"/>`;
const ln=xx=>`<line class="source52-p50e22-fold" x1="${F(x+xx*s)}" y1="${F(y+f*s)}" x2="${F(x+xx*s)}" y2="${F(y+(S-f)*s)}"/>`;
const faceStrip=`<rect class="source52-p50e22-net" x="${x}" y="${F(y+f*s)}" width="${w}" height="${F((S-2*f)*s)}"/>${showFolds?ln(w1)+ln(w1+bo)+ln(2*w1+bo):''}`;
const flaps=`<rect class="source52-p50e22-flap" x="${F(x+w1*s)}" y="${y}" width="${F(bo*s)}" height="${F(f*s)}"/><rect class="source52-p50e22-flap" x="${F(x+(S-bo)*s)}" y="${F(y+(S-f)*s)}" width="${F(bo*s)}" height="${F(f*s)}"/>`;
const arc=(x1,y1,x2,y2,b)=>{const L=Math.hypot(x2-x1,y2-y1),nx=(y2-y1)/L,ny=-(x2-x1)/L;return `<path d="M${F(x1)} ${F(y1)} Q${F((x1+x2)/2+nx*b*2)} ${F((y1+y2)/2+ny*b*2)} ${F(x2)} ${F(y2)}" style="fill:none;stroke:#222;stroke-width:1;stroke-dasharray:4 3"/>`;};
return `<svg class="geometry-diagram source52-p50e22-diagram" viewBox="-38 0 418 400" role="img" aria-label="${S}cm 정사각형 종이에서 색칠한 부분 세 곳을 자른 직육면체 전개도"><rect class="source52-p50e22-outline" style="stroke-width:1.8" x="${x}" y="${y}" width="${w}" height="${h}"/>${showFolds?faceStrip+flaps:''}${cut}${arc(x,y+f*s,x,y,9)}<text class="source52-p50e22-label" x="${x-11}" y="${F(y+f*s/2)}" text-anchor="end" style="text-anchor:end" dominant-baseline="middle">${f}cm</text>${arc(x+(S-bo)*s,y+h,x,y+h,14)}<rect x="${F(x+(S-bo)*s/2-26)}" y="${F(y+h+4)}" width="52" height="20" style="fill:#fff;stroke:none"/><text class="source52-p50e22-label" x="${F(x+(S-bo)*s/2)}" y="${F(y+h+20)}" text-anchor="middle">${S-bo}cm</text></svg>`;}
const variantOf=(S,f,bo)=>{const w1=(S-2*bo)/2,H=S-2*f,t=4*(H+w1+bo);return {answer:`${t}cm`,prompt:`<p>한 변의 길이가 ${S}cm인 정사각형 모양의 종이에서 색칠한 부분을 잘라 낸 다음, 남은 종이를 접어 직육면체를 만들었습니다. 직육면체의 모든 모서리 길이의 합을 구하세요.</p>${diagramV(S,f,w1,bo)}`,solution:`<ol><li>아래쪽에서 ${S-bo}cm를 잘라 내고 남은 면의 가로는 ${S}−${S-bo}=<strong>${bo}cm</strong>입니다.</li><li>서로 마주 보는 윗면과 밑면은 같은 크기이므로, 위와 아래에 남은 면의 세로는 그림에 표시된 ${f}cm로 같습니다. 따라서 옆면 띠의 높이는 ${S}−${f}−${f}=<strong>${H}cm</strong>입니다.</li><li>옆면 네 장의 폭은 ${w1}cm와 ${bo}cm가 번갈아 나타납니다. 실제로 ${w1}+${bo}+${w1}+${bo}=${S}cm이므로 직육면체의 세 변은 ${w1}cm, ${bo}cm, ${H}cm입니다.</li><li>모든 모서리 길이의 합은 같은 길이의 모서리 네 개씩이므로 4×(${w1}+${bo}+${H})=<strong>${t}cm</strong>입니다.</li></ol><p class="source52-p50e22-answer">답: ${t}cm</p>`,answerVisual:diagramV(S,f,w1,bo,true),answerModel:{dimensions:[H,w1,bo],sideWidths:[w1,bo,w1,bo],edgeSum:t}};};
const VARIANTS=Object.freeze([variantOf(26,5,8),variantOf(22,3,6)]);
function build(pool=0){const q=build0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function build0() {
    const m=verifyModel();
    const prompt=`<div class="source52-p50e22-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>한 변의 길이가 20cm인 정사각형 모양의 종이에서 색칠한 부분을 잘라 낸 다음, 남은 종이를 접어 직육면체를 만들었습니다. 직육면체의 모든 모서리 길이의 합을 구하세요.</p>${diagram()}</div>`;
    const solution=`<div class="source52-p50e22-solution" data-source-answer="${sourceItemId}"><ol><li>아래쪽에서 14cm를 잘라 내고 남은 면의 가로는 20−14=<strong>6cm</strong>입니다.</li><li>서로 마주 보는 윗면과 밑면은 같은 크기이므로, 위와 아래에 남은 면의 세로는 그림에 표시된 4cm로 같습니다. 따라서 옆면 띠의 높이는 20−4−4=<strong>12cm</strong>입니다.</li><li>옆면 네 장의 폭은 4cm와 6cm가 번갈아 나타납니다. 실제로 4+6+4+6=20cm이므로 직육면체의 세 변은 4cm, 6cm, 12cm입니다.</li><li>모든 모서리 길이의 합은 같은 길이의 모서리 네 개씩이므로 4×(4+6+12)=<strong>88cm</strong>입니다.</li></ol><p class="source52-p50e22-answer">답: 88cm</p></div>`;
    return Object.freeze({prompt,answer:"88cm",solution,answerVisual:diagram({ showFolds: true }),sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:square-paper-cuboid-net`,generationMode:"fixed-verified-pool",verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:"verified-reconstruction",sourcePdfPage:46,sourcePrintedPage:50,publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-cut-net-dimensions-and-edge-count",questionModel:{paperSide:20,cutHeight:4,bottomCutWidth:14},answerModel:{dimensions:m.dimensions,sideWidths:m.sideWidths,edgeSum:m.edgeSum}});
  }
  function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
  function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type)||![0,1,2].includes(Number(variant)))return null;return build(Number(variant));}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52U5P50E22Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,"__source52U5P50E22Installed",{value:true});return true;}
  return Object.freeze({sourceItemId,generatorKey,verifyModel,diagram,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE52_P50_E23=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const sourceItemId="5-2-u5-e2-example-2-3",generatorKey="source52CubeNetCandidateFacePage50Example23";
  const base=Object.freeze([[2,1],[0,2],[1,2],[2,2],[2,3]]);
  const candidates=Object.freeze({1:[2,0],2:[1,1],3:[0,1],4:[-1,2],5:[0,3],6:[1,3],7:[2,4],8:[3,3],9:[3,2],10:[3,1]});
  const valid=Object.freeze([4,8,9,10]);
  function verifyModel(){
    const vec=(x,y,z)=>[x,y,z],same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
    function classify(cells){
      const set=new Set(cells.map(([x,y])=>`${x},${y}`));let edges=0;
      for(const [x,y] of cells){if(set.has(`${x+1},${y}`))edges++;if(set.has(`${x},${y+1}`))edges++;}
      if(edges!==5)return "overlap-cycle";
      const root=[...cells].sort((a,b)=>a[1]-b[1]||a[0]-b[0])[0],frames=new Map([[`${root[0]},${root[1]}`,[vec(1,0,0),vec(0,1,0),vec(0,0,1)]]]),queue=[root];
      while(queue.length){const [x,y]=queue.shift(),[u,v,n]=frames.get(`${x},${y}`),neighbors=[
        [1,0,[n.map(a=>-a),v,u]],[-1,0,[n,v,u.map(a=>-a)]],
        [0,1,[u,n.map(a=>-a),v]],[0,-1,[u,n,v.map(a=>-a)]]
      ];
      for(const [dx,dy,frame] of neighbors){const key=`${x+dx},${y+dy}`;if(!set.has(key))continue;if(frames.has(key)){if(!same(frames.get(key),frame))return "overlap-cycle";}else{frames.set(key,frame);queue.push([x+dx,y+dy]);}}
      }
      const normals=new Set([...frames.values()].map(frame=>JSON.stringify(frame[2])));
      return normals.size===6?"valid":"duplicate-face";
    }
    const checks=Object.fromEntries(Object.entries(candidates).map(([n,pos])=>[n,classify([...base,pos])]));
    const verified=Object.keys(checks).filter(n=>checks[n]==="valid").map(Number);
    if(verified.join(",")!==valid.join(","))throw new Error(`원문 정육면체 전개도 후보가 유일하게 판정되지 않습니다: ${verified}`);
    return Object.freeze({base,candidates,checks,valid,validCount:valid.length});
  }
  function diagram(){
    const {side=64,x0=105,y0=55}=Object.create(null),m=verifyModel();
    const colored=m.base.map(([cx,cy])=>`<g class="source52-p50e23-cell source52-p50e23-base"><rect style="fill:#b4b4b4" x="${x0+cx*side}" y="${y0+cy*side}" width="${side}" height="${side}"/></g>`).join("");
    const labels=Object.entries(m.candidates).map(([n,[cx,cy]])=>`<g class="source52-p50e23-cell"><rect x="${x0+cx*side}" y="${y0+cy*side}" width="${side}" height="${side}"/><circle cx="${x0+(cx+.5)*side}" cy="${y0+(cy+.5)*side}" r="15"/><text x="${x0+(cx+.5)*side}" y="${y0+(cy+.5)*side}">${n}</text></g>`).join("");
    const seamPath=`M${x0+side} ${y0+2*side}v${side} M${x0+2*side} ${y0+2*side}v${side} M${x0+2*side} ${y0+2*side}h${side} M${x0+2*side} ${y0+3*side}h${side}`;
    // 교재처럼 색칠한 다섯 면은 중간 회색, 면 사이 접는 선은 회색 위 가는 점선.
    const seams=`<path class="source52-p50e23-fold" style="stroke:#555;stroke-width:1.2" d="${seamPath}"/>`;
    return `<svg class="geometry-diagram source52-p50e23-diagram" viewBox="0 0 500 420" role="img" aria-label="색칠한 다섯 면과 번호 1부터 10까지 중 하나를 더해 정육면체 전개도가 되는지 확인하는 그림">${colored}${labels}${seams}</svg>`;
  }
  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 색칠한 다섯 칸과 이웃한 열 칸(번호 ①~⑩, 위에서 아래·왼쪽에서 오른쪽)에서 정육면체 전개도가 되는 칸. 원본 diagram과 같은 양식. 판정은 python으로 접어서(굴려서) 확인했다.
function diagramV(base,candidates){const side=64,minx=Math.min(...base.concat(candidates).map(c=>c[0])),miny=Math.min(...base.concat(candidates).map(c=>c[1])),x0=41-minx*side,y0=55-miny*side;const has=(x,y)=>base.some(c=>c[0]===x&&c[1]===y);
 const colored=base.map(([cx,cy])=>`<g class="source52-p50e23-cell source52-p50e23-base"><rect style="fill:#b4b4b4" x="${x0+cx*side}" y="${y0+cy*side}" width="${side}" height="${side}"/></g>`).join("");
 const labels=candidates.map(([cx,cy],i)=>`<g class="source52-p50e23-cell"><rect x="${x0+cx*side}" y="${y0+cy*side}" width="${side}" height="${side}"/><circle cx="${x0+(cx+.5)*side}" cy="${y0+(cy+.5)*side}" r="15"/><text x="${x0+(cx+.5)*side}" y="${y0+(cy+.5)*side}">${i+1}</text></g>`).join("");
 let sp='';for(const [x,y] of base){if(has(x+1,y))sp+=`M${x0+(x+1)*side} ${y0+y*side}v${side} `;if(has(x,y+1))sp+=`M${x0+x*side} ${y0+(y+1)*side}h${side} `;}
 return `<svg class="geometry-diagram source52-p50e23-diagram" viewBox="0 0 500 420" role="img" aria-label="색칠한 다섯 면과 번호 1부터 10까지 중 하나를 더해 정육면체 전개도가 되는지 확인하는 그림">${colored}${labels}<path class="source52-p50e23-fold" style="stroke:#555;stroke-width:1.2" d="${sp}"/></svg>`;}
const variantOf=(base,candidates,checks)=>{const valid=checks.map((r,i)=>r==='valid'?i+1:0).filter(Boolean),cyc=checks.map((r,i)=>r==='cycle'?i+1:0).filter(Boolean),dup=checks.map((r,i)=>r==='dup'?i+1:0).filter(Boolean),ans=valid.join(', ');
 const rows=checks.map((r,i)=>`<tr><th>${i+1}</th><td>${r==='valid'?'가능':r==='cycle'?'면이 겹치는 고리가 생김':'접었을 때 두 면이 같은 방향으로 겹침'}</td></tr>`).join('');
 const note=(cyc.length?`${cyc.join(', ')}은 이미 연결된 면 사이에 고리가 생겨 정육면체 전개도가 되지 않습니다. `:'')+`${dup.join(', ')}은 접었을 때 두 면이 같은 방향에 놓입니다. ${valid.join(', ')}은 여섯 면이 서로 다른 방향을 차지해 모두 가능합니다.`;
 return {answer:ans,prompt:`<p>다음 그림에서 색칠한 부분과 ①부터 ⑩까지의 면 중 하나를 골라 정육면체의 전개도를 만들려고 합니다. 고를 수 있는 면을 모두 쓰세요.</p>${diagramV(base,candidates)}`,solution:`<p>색칠한 다섯 칸에 후보 면을 하나씩 붙여 여섯 칸의 접힘 방향을 확인합니다. 번호가 있는 면의 개수만 세지 않고, 접은 뒤 서로 다른 여섯 방향을 차지하는지도 살펴봅니다.</p><table class="source52-p50e23-table"><thead><tr><th>번호</th><th>접었을 때</th></tr></thead><tbody>${rows}</tbody></table><p>${note}</p><p class="source52-p50e23-answer">답: ${ans}</p>`,answerVisual:diagramV(base,candidates),answerModel:{validCandidates:valid,invalidCandidates:cyc.concat(dup).sort((a,b)=>a-b)}};};
const VARIANTS=Object.freeze([variantOf([[1, 0], [1, 1], [2, 1], [1, 2], [1, 3]],[[1, -1], [0, 0], [2, 0], [0, 1], [3, 1], [0, 2], [2, 2], [0, 3], [2, 3], [1, 4]],["dup", "valid", "cycle", "valid", "dup", "valid", "cycle", "valid", "dup", "dup"]),variantOf([[1, 0], [2, 0], [1, 1], [1, 2], [0, 2]],[[1, -1], [2, -1], [0, 0], [3, 0], [0, 1], [2, 1], [-1, 2], [2, 2], [0, 3], [1, 3]],["valid", "valid", "dup", "dup", "cycle", "cycle", "dup", "dup", "valid", "valid"])]);
function build(pool=0){const q=build0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function build0() {
    const m=verifyModel();
    const prompt=`<div class="source52-p50e23-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음 그림에서 색칠한 부분과 ①부터 ⑩까지의 면 중 하나를 골라 정육면체의 전개도를 만들려고 합니다. 고를 수 있는 면을 모두 쓰세요.</p>${diagram()}</div>`;
    const outcomes=Object.entries(m.checks).map(([n,result])=>`<tr><th>${n}</th><td>${result==="valid"?"가능":result==="overlap-cycle"?"면이 겹치는 고리가 생김":"접었을 때 두 면이 같은 방향으로 겹침"}</td></tr>`).join("");
    const solution=`<div class="source52-p50e23-solution" data-source-answer="${sourceItemId}"><p>색칠한 다섯 칸에 후보 면을 하나씩 붙여 여섯 칸의 접힘 방향을 확인합니다. 번호가 있는 면의 개수만 세지 않고, 접은 뒤 서로 다른 여섯 방향을 차지하는지도 살펴봅니다.</p><table class="source52-p50e23-table"><thead><tr><th>번호</th><th>접었을 때</th></tr></thead><tbody>${outcomes}</tbody></table><p>2와 6은 이미 연결된 면 사이에 고리가 생겨 정육면체 전개도가 되지 않습니다. 1, 3, 5, 7은 접었을 때 두 면이 같은 방향에 놓입니다. 4, 8, 9, 10은 여섯 면이 서로 다른 방향을 차지해 모두 가능합니다.</p><p class="source52-p50e23-answer">답: 4, 8, 9, 10</p></div>`;
    return Object.freeze({prompt,answer:"4, 8, 9, 10",solution,answerVisual:diagram(),sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:candidate-face-folds`,generationMode:"fixed-verified-pool",verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:"verified-reconstruction",sourcePdfPage:46,sourcePrintedPage:50,publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"all-ten-face-candidates-fold-orientation-and-overlap-check",questionModel:{shadedFaces:5,numberedCandidates:10},answerModel:{validCandidates:m.valid,invalidCandidates:Object.keys(m.checks).map(Number).filter(n=>!m.valid.includes(n))}});
  }
  function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
  function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type)||![0,1,2].includes(Number(variant)))return null;return build(Number(variant));}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52U5P50E23Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,"__source52U5P50E23Installed",{value:true});return true;}
  return Object.freeze({sourceItemId,generatorKey,base,candidates,verifyModel,diagram,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE52_P50_E24=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const sourceItemId="5-2-u5-e2-example-2-4",generatorKey="source52CuboidNetPerimeterExtremaPage50Example24";
  const faces=Object.freeze({
    minimum:[[-3,0,0,4,"3×4"],[0,0,6,4,"6×4"],[6,0,9,4,"3×4"],[0,-3,6,0,"6×3"],[0,4,6,7,"6×3"],[0,7,6,11,"6×4"]],
    maximum:[[0,0,6,4,"6×4"],[6,0,9,4,"3×4"],[9,0,15,4,"6×4"],[6,-6,9,0,"3×6"],[6,4,9,10,"3×6"],[6,10,9,14,"3×4"]]
  });
  function measureLayout(layout){
    let seams=0,edges=0;const links=new Map(layout.map((_,i)=>[i,new Set()]));
    for(let i=0;i<layout.length;i++)for(let j=i+1;j<layout.length;j++){
      const [ax,ay,bx,by,label]=layout[i],[cx,cy,dx,dy,other]=layout[j];
      if(Math.min(bx,dx)-Math.max(ax,cx)>1e-8&&Math.min(by,dy)-Math.max(ay,cy)>1e-8)throw new Error("예시 전개도 면이 겹칩니다.");
      const vertical=(Math.abs(bx-cx)<1e-8||Math.abs(dx-ax)<1e-8)?Math.max(0,Math.min(by,dy)-Math.max(ay,cy)):0;
      const horizontal=(Math.abs(by-cy)<1e-8||Math.abs(dy-ay)<1e-8)?Math.max(0,Math.min(bx,dx)-Math.max(ax,cx)):0;
      const shared=vertical||horizontal;
      if(shared>0){edges++;seams+=shared;links.get(i).add(j);links.get(j).add(i);}
    }
    const seen=new Set([0]),queue=[0];while(queue.length){const i=queue.shift();for(const j of links.get(i))if(!seen.has(j)){seen.add(j);queue.push(j);}}
    if(edges!==5||seen.size!==6)throw new Error("예시 전개도는 여섯 면이 접힘 변 다섯 개로 연결되어야 합니다.");
    for(const [x0,y0,x1,y1,label] of layout){const dims=[x1-x0,y1-y0].sort((a,b)=>a-b).join("×");if(dims!==label.split("×").map(Number).sort((a,b)=>a-b).join("×"))throw new Error("전개도 면 치수 표시가 맞지 않습니다.");}
    return seams;
  }
  function verifyModel(){
    const dimensions=[6,4,3],facePerimeterSum=2*(2*(6+4)+2*(6+3)+2*(4+3));
    const minimumSeamSum=measureLayout(faces.minimum),maximumSeamSum=measureLayout(faces.maximum);
    const minimumPerimeter=facePerimeterSum-2*minimumSeamSum,maximumPerimeter=facePerimeterSum-2*maximumSeamSum;
    if(facePerimeterSum!==104||minimumSeamSum!==26||maximumSeamSum!==17||minimumPerimeter!==52||maximumPerimeter!==70)throw new Error("원문 직육면체 전개도의 둘레 극값이 검증되지 않았습니다.");
    return Object.freeze({dimensions,facePerimeterSum,minimumSeamSum,maximumSeamSum,minimumPerimeter,maximumPerimeter});
  }
  function cubeDiagram(){return `<svg class="geometry-diagram source52-p50e24-cuboid" viewBox="0 0 360 250" role="img" aria-label="가로 6cm, 세로 3cm, 높이 4cm인 직육면체"><path d="M64 80 224 80 286 38 126 38Z M224 80 286 38 286 158 224 200Z M64 80 224 80 224 200 64 200Z" class="source52-p50e24-solid"/><path d="M64 200 126 158 M126 38 126 158 286 158" class="source52-p50e24-hidden"/><text x="206" y="26" text-anchor="middle">6cm</text><text x="306" y="104">4cm</text><text x="270" y="204" text-anchor="middle">3cm</text></svg>`;}
  function netSvg(kind){
    const scale=15,area=kind==="minimum"?faces.minimum:faces.maximum,coords=area.map(([x0,y0,x1,y1,label])=>({x:x0,y:y0,w:x1-x0,h:y1-y0,label}));
    const minX=Math.min(...coords.map(f=>f.x)),maxX=Math.max(...coords.map(f=>f.x+f.w)),minY=Math.min(...coords.map(f=>f.y)),maxY=Math.max(...coords.map(f=>f.y+f.h));
    const pad=20,x0=pad-minX*scale,y0=pad-minY*scale,width=(maxX-minX)*scale+2*pad,height=(maxY-minY)*scale+2*pad;
    const rects=coords.map(f=>`<g><rect x="${x0+f.x*scale}" y="${y0+f.y*scale}" width="${f.w*scale}" height="${f.h*scale}"/><text x="${x0+(f.x+f.w/2)*scale}" y="${y0+(f.y+f.h/2)*scale}">${f.label}</text></g>`).join("");
    return `<svg class="source52-p50e24-net" viewBox="0 0 ${width} ${height}" role="img" aria-label="${kind==="minimum"?"둘레가 가장 짧은":"둘레가 가장 긴"} 직육면체 전개도 예"><rect class="source52-p50e24-bg" x="0" y="0" width="${width}" height="${height}"/>${rects}</svg>`;
  }
  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 직육면체 세 길이만 다르다. 전개도 예는 python으로 신장 트리 384가지를 평면에 펼쳐(겹침 없음 확인) 둘레가 가장 짧은/긴 것을 골랐다. 그림 양식(netSvg·cubeDiagram)은 원본과 같다.
function cubeDiagramV(w,d,h){return cubeDiagram().replace('>6cm<',`>${w}cm<`).replace('>4cm<',`>${h}cm<`).replace('>3cm<',`>${d}cm<`).replace('가로 6cm, 세로 3cm, 높이 4cm',`가로 ${w}cm, 세로 ${d}cm, 높이 ${h}cm`);}
function netSvgV(layout,kind){const scale=15,coords=layout.map(([x0,y0,x1,y1,label])=>({x:x0,y:y0,w:x1-x0,h:y1-y0,label}));const minX=Math.min(...coords.map(f=>f.x)),maxX=Math.max(...coords.map(f=>f.x+f.w)),minY=Math.min(...coords.map(f=>f.y)),maxY=Math.max(...coords.map(f=>f.y+f.h));const pad=20,x0=pad-minX*scale,y0=pad-minY*scale,width=(maxX-minX)*scale+2*pad,height=(maxY-minY)*scale+2*pad;const rects=coords.map(f=>`<g><rect x="${x0+f.x*scale}" y="${y0+f.y*scale}" width="${f.w*scale}" height="${f.h*scale}"/><text x="${x0+(f.x+f.w/2)*scale}" y="${y0+(f.y+f.h/2)*scale}">${f.label}</text></g>`).join("");return `<svg class="source52-p50e24-net" viewBox="0 0 ${width} ${height}" role="img" aria-label="${kind==="minimum"?"둘레가 가장 짧은":"둘레가 가장 긴"} 직육면체 전개도 예"><rect class="source52-p50e24-bg" x="0" y="0" width="${width}" height="${height}"/>${rects}</svg>`;}
const variantOf=(w,d,h,sMin,sMax,layMin,layMax)=>{const s=[w,d,h].sort((a,b)=>a-b),tot=8*(w+d+h),pMax=tot-2*sMin,pMin=tot-2*sMax;return {answer:`가장 길 때 ${pMax}cm, 가장 짧을 때 ${pMin}cm`,prompt:`<p>다음 직육면체의 전개도를 그렸을 때, 전개도의 둘레의 길이가 가장 길 때와 가장 짧을 때의 길이를 각각 구하세요.</p>${cubeDiagramV(w,d,h)}`,solution:`<p>직육면체의 여섯 면은 ${Math.max(w,h)}×${Math.min(w,h)}cm 두 장, ${Math.max(w,d)}×${Math.min(w,d)}cm 두 장, ${Math.max(h,d)}×${Math.min(h,d)}cm 두 장입니다. 여섯 면을 따로 놓았을 때 둘레의 합은 2×[2(${w}+${h})+2(${w}+${d})+2(${h}+${d})]=${tot}cm입니다.</p><p>전개도에서 서로 붙인 변은 안쪽에 놓여 바깥 둘레에 포함되지 않습니다. 붙인 변 길이의 합을 Σ라 하면 전개도 둘레는 ${tot}−2Σ입니다. 직육면체에서 같은 방향의 모서리 4개는 네 옆면을 한 바퀴 연결합니다. 전개도에서 이 4개를 모두 붙여 두면 옆면이 고리처럼 닫혀 평평하게 펼칠 수 없으므로, 같은 방향의 연결 변은 최대 3개입니다. 따라서 Σ는 적어도 3×${s[0]}+2×${s[1]}=${sMin}cm이고, 많아도 3×${s[2]}+2×${s[1]}=${sMax}cm입니다.</p><p>제시한 두 전개도는 각각 극값을 만드는 예입니다. 가장 짧은 둘레는 ${tot}−2×${sMax}=<strong>${pMin}cm</strong>, 가장 긴 둘레는 ${tot}−2×${sMin}=<strong>${pMax}cm</strong>입니다.</p><p class="source52-p50e24-answer">답: 가장 길 때 ${pMax}cm, 가장 짧을 때 ${pMin}cm</p>`,answerVisual:`<div class="source52-p50e24-witness"><figure><figcaption>가장 짧은 둘레 · Σ=${sMax}cm · 면 치수 cm</figcaption>${netSvgV(layMax,"minimum")}</figure><figure><figcaption>가장 긴 둘레 · Σ=${sMin}cm · 면 치수 cm</figcaption>${netSvgV(layMin,"maximum")}</figure></div>`,answerModel:{facePerimeterSum:tot,seamLengthSumExtrema:[sMin,sMax],perimeterExtrema:[pMax,pMin]}};};
const VARIANTS=Object.freeze([variantOf(8,4,5,22,34,[[8, 13, 12, 18, "4×5"], [0, 13, 8, 18, "8×5"], [12, 13, 20, 18, "8×5"], [8, 5, 12, 13, "4×8"], [8, 18, 12, 26, "4×8"], [8, 0, 12, 5, "4×5"]],[[12, 9, 16, 14, "4×5"], [4, 9, 12, 14, "8×5"], [0, 9, 4, 14, "4×5"], [4, 5, 12, 9, "8×4"], [4, 14, 12, 18, "8×4"], [4, 0, 12, 5, "8×5"]]),
variantOf(9,5,6,27,39,[[9, 15, 14, 21, "5×6"], [0, 15, 9, 21, "9×6"], [14, 15, 23, 21, "9×6"], [9, 6, 14, 15, "5×9"], [9, 21, 14, 30, "5×9"], [9, 0, 14, 6, "5×6"]],[[14, 11, 19, 17, "5×6"], [5, 11, 14, 17, "9×6"], [0, 11, 5, 17, "5×6"], [5, 6, 14, 11, "9×5"], [5, 17, 14, 22, "9×5"], [5, 0, 14, 6, "9×6"]])]);
function build(pool=0){const q=build0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function build0() {
    const m=verifyModel();
    const prompt=`<div class="source52-p50e24-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음 직육면체의 전개도를 그렸을 때, 전개도의 둘레의 길이가 가장 길 때와 가장 짧을 때의 길이를 각각 구하세요.</p>${cubeDiagram()}</div>`;
    const solution=`<div class="source52-p50e24-solution" data-source-answer="${sourceItemId}"><p>직육면체의 여섯 면은 6×4cm 두 장, 6×3cm 두 장, 4×3cm 두 장입니다. 여섯 면을 따로 놓았을 때 둘레의 합은 2×[2(6+4)+2(6+3)+2(4+3)]=104cm입니다.</p><p>전개도에서 서로 붙인 변은 안쪽에 놓여 바깥 둘레에 포함되지 않습니다. 붙인 변 길이의 합을 Σ라 하면 전개도 둘레는 104−2Σ입니다. 직육면체에서 같은 방향의 모서리 4개는 네 옆면을 한 바퀴 연결합니다. 전개도에서 이 4개를 모두 붙여 두면 옆면이 고리처럼 닫혀 평평하게 펼칠 수 없으므로, 같은 방향의 연결 변은 최대 3개입니다. 따라서 Σ는 적어도 3×3+2×4=17cm이고, 많아도 3×6+2×4=26cm입니다.</p><p>제시한 두 전개도는 각각 극값을 만드는 예입니다. 가장 짧은 둘레는 104−2×26=<strong>52cm</strong>, 가장 긴 둘레는 104−2×17=<strong>70cm</strong>입니다.</p><p class="source52-p50e24-answer">답: 가장 길 때 70cm, 가장 짧을 때 52cm</p></div>`;
    return Object.freeze({prompt,answer:"가장 길 때 70cm, 가장 짧을 때 52cm",solution,answerVisual:`<div class="source52-p50e24-witness"><figure><figcaption>가장 짧은 둘레 · Σ=26cm · 면 치수 cm</figcaption>${netSvg("minimum")}</figure><figure><figcaption>가장 긴 둘레 · Σ=17cm · 면 치수 cm</figcaption>${netSvg("maximum")}</figure></div>`,sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:all-net-perimeter-extrema`,generationMode:"fixed-verified-pool",verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:"verified-reconstruction",sourcePdfPage:46,sourcePrintedPage:50,publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"spanning-tree-edge-bounds-and-net-witnesses",questionModel:{dimensions:m.dimensions},answerModel:{facePerimeterSum:m.facePerimeterSum,seamLengthSumExtrema:[m.maximumSeamSum,m.minimumSeamSum],perimeterExtrema:[m.maximumPerimeter,m.minimumPerimeter]}});
  }
  function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
  function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type)||![0,1,2].includes(Number(variant)))return null;return build(Number(variant));}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52U5P50E24Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,"__source52U5P50E24Installed",{value:true});return true;}
  return Object.freeze({sourceItemId,generatorKey,faces,verifyModel,cubeDiagram,netSvg,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE52_P51_M1=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const sourceItemId="5-2-u5-e2-mission-1",generatorKey="source52CuboidNetPaperPerimeterPage51Mission1";
  const faces=Object.freeze([
    {x:0,y:2,w:6,h:4,label:"6×4"},
    {x:6,y:2,w:2,h:4,label:"2×4"},
    {x:8,y:2,w:6,h:4,label:"6×4"},
    {x:8,y:0,w:6,h:2,label:"6×2"},
    {x:8,y:6,w:6,h:2,label:"6×2"},
    {x:14,y:6,w:4,h:2,label:"4×2"}
  ]);
  function verifyModel(){
    const facePerimeterSum=2*(2*(6+4)+2*(2+4)+2*(6+4)+2*(2+4)+2*(6+2)+2*(6+2))/2;
    const seams=[];
    for(let i=0;i<faces.length;i++)for(let j=i+1;j<faces.length;j++){
      const a=faces[i],b=faces[j];
      if(Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)>0&&Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)>0)throw new Error("원문 전개도 면이 겹칩니다.");
      const vertical=(a.x+a.w===b.x||b.x+b.w===a.x)?Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)):0;
      const horizontal=(a.y+a.h===b.y||b.y+b.h===a.y)?Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)):0;
      if(vertical||horizontal)seams.push(vertical||horizontal);
    }
    const sorted=seams.slice().sort((a,b)=>a-b);
    const seamSum=seams.reduce((sum,n)=>sum+n,0),perimeter=facePerimeterSum-2*seamSum;
    if(facePerimeterSum!==96||sorted.join(",")!=="2,4,4,6,6"||seamSum!==22||perimeter!==52)throw new Error("p.51 Mission 1 원문 전개도 둘레 검증에 실패했습니다.");
    return Object.freeze({dimensions:[6,2,4],faceCount:faces.length,facePerimeterSum,seamsCm:Object.freeze(sorted),seamSum,perimeterCm:perimeter});
  }
  // 교재처럼 2cm(세로)는 오른쪽 아래 뒤로 가는 모서리 옆에 쓴다.
  function cubeSvg(){return `<svg class="source52-p51m1-cube" viewBox="0 0 360 240" role="img" aria-label="가로 6cm, 세로 2cm, 높이 4cm인 직육면체"><path d="M55 72h170v112H55z M225 72l65-43v112l-65 43z M55 72l65-43h170l-65 43" class="solid"/><path d="M55 184l65-43 M120 29v112h170" class="hidden"/><text x="140" y="211">6cm</text><text x="318" y="96">4cm</text><text x="302" y="172">2cm</text></svg>`;}
  function netSvg(showDimensions=false){
    const scale=20,pad=18;
    const edgeMap=new Map();
    const add=(x1,y1,x2,y2)=>{const a=`${x1},${y1}`,b=`${x2},${y2}`,k=[a,b].sort().join("|");edgeMap.set(k,(edgeMap.get(k)||0)+1);};
    for(const f of faces){const x0=f.x,y0=f.y,x1=f.x+f.w,y1=f.y+f.h;for(let x=x0;x<x1;x++){add(x,y0,x+1,y0);add(x,y1,x+1,y1);}for(let y=y0;y<y1;y++){add(x0,y,x0,y+1);add(x1,y,x1,y+1);}}
    const edgeLines=[...edgeMap].map(([key,count])=>{const [a,b]=key.split("|");const [x1,y1]=a.split(",").map(Number),[x2,y2]=b.split(",").map(Number);return `<line class="${count===2?"fold":"cut"}" x1="${pad+x1*scale}" y1="${pad+y1*scale}" x2="${pad+x2*scale}" y2="${pad+y2*scale}"/>`;}).join("");
    const rects=showDimensions?faces.map(f=>`<text x="${pad+(f.x+f.w/2)*scale}" y="${pad+(f.y+f.h/2)*scale}">${f.label}</text>`).join(""):"";
    return `<svg class="source52-p51m1-net" viewBox="0 0 396 196" role="img" aria-label="직육면체 전개도: 접힘선 다섯 곳으로 여섯 면이 연결된 원문 배치">${edgeLines}${rects}</svg>`;
  }
  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 원본과 같은 모양의 전개도(띠 a·b·a, 위·아래 면 a×b, 오른쪽 아래 면 c×b)에서 가로·세로·높이 a·b·c만 다르다.
const facesOf=(a,b,c)=>[{x:0,y:b,w:a,h:c},{x:a,y:b,w:b,h:c},{x:a+b,y:b,w:a,h:c},{x:a+b,y:0,w:a,h:b},{x:a+b,y:b+c,w:a,h:b},{x:2*a+b,y:b+c,w:c,h:b}].map(f=>({...f,label:`${f.w}×${f.h}`}));
function netSvgV(a,b,c,showDimensions=false){const faces=facesOf(a,b,c),W=2*a+b+c,H=2*b+c,scale=Math.min(20,360/W),pad=18;
const edgeMap=new Map();const add=(x1,y1,x2,y2)=>{const p=`${x1},${y1}`,q=`${x2},${y2}`,k=[p,q].sort().join("|");edgeMap.set(k,(edgeMap.get(k)||0)+1);};
for(const f of faces){const x0=f.x,y0=f.y,x1=f.x+f.w,y1=f.y+f.h;for(let x=x0;x<x1;x++){add(x,y0,x+1,y0);add(x,y1,x+1,y1);}for(let y=y0;y<y1;y++){add(x0,y,x0,y+1);add(x1,y,x1,y+1);}}
const edgeLines=[...edgeMap].map(([key,count])=>{const [p,q]=key.split("|");const [x1,y1]=p.split(",").map(Number),[x2,y2]=q.split(",").map(Number);return `<line class="${count===2?"fold":"cut"}" x1="${pad+x1*scale}" y1="${pad+y1*scale}" x2="${pad+x2*scale}" y2="${pad+y2*scale}"/>`;}).join("");
const rects=showDimensions?faces.map(f=>`<text x="${pad+(f.x+f.w/2)*scale}" y="${pad+(f.y+f.h/2)*scale}">${f.label}</text>`).join(""):"";
return `<svg class="source52-p51m1-net" viewBox="0 0 ${36+W*scale} ${36+H*scale}" role="img" aria-label="직육면체 전개도: 접힘선 다섯 곳으로 여섯 면이 연결된 원문 배치">${edgeLines}${rects}</svg>`;}
const cubeSvgV=(a,b,c)=>cubeSvg().replace('>6cm<',`>${a}cm<`).replace('>4cm<',`>${c}cm<`).replace('>2cm<',`>${b}cm<`).replace('가로 6cm, 세로 2cm, 높이 4cm',`가로 ${a}cm, 세로 ${b}cm, 높이 ${c}cm`);
const variantOf=(a,b,c)=>{const tot=8*(a+b+c),seams=[c,c,a,a,b],sum=seams.reduce((x,y)=>x+y,0),p=tot-2*sum;return {answer:`${p}cm`,prompt:`<p>가로, 세로, 높이가 각각 ${a}cm, ${b}cm, ${c}cm인 직육면체를 아래 전개도와 같은 형태로 직사각형 모양의 도화지에 그리려고 합니다. 그려진 전개도의 둘레는 몇 cm인가요?</p><div class="source52-p51m1-figures">${cubeSvgV(a,b,c)}${netSvgV(a,b,c)}</div>`,solution:`<p>여섯 면의 둘레를 각각 더하면 ${tot}cm입니다.</p><p>전개도에서 맞닿은 다섯 접힘선의 길이는 ${c}cm, ${c}cm, ${a}cm, ${a}cm, ${b}cm입니다. 각 접힘선은 두 면의 둘레에 한 번씩 세어졌지만 전개도의 바깥 둘레에는 들어가지 않으므로, 각각 두 번씩 빼야 합니다.</p><p>${tot}−2×(${c}+${c}+${a}+${a}+${b})=${tot}−${2*sum}=<strong>${p}(cm)</strong></p><p class="source52-p51m1-answer">답: ${p}cm</p>`,answerVisual:`<div class="source52-p51m1-solution-net">${netSvgV(a,b,c,true)}</div>`,answerModel:{dimensions:[a,b,c],facesCount:6,seamsCm:seams.slice().sort((x,y)=>x-y),seamSum:sum,perimeterCm:p}};};
const VARIANTS=Object.freeze([variantOf(7,3,4),variantOf(5,2,6)]);
function build(pool=0){const q=build0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function build0() {
    const model=verifyModel();
    const prompt=`<div class="source52-p51m1-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>가로, 세로, 높이가 각각 6cm, 2cm, 4cm인 직육면체를 아래 전개도와 같은 형태로 직사각형 모양의 도화지에 그리려고 합니다. 그려진 전개도의 둘레는 몇 cm인가요?</p><div class="source52-p51m1-figures">${cubeSvg()}${netSvg()}</div></div>`;
    const solution=`<div class="source52-p51m1-solution" data-source-answer="${sourceItemId}"><p>여섯 면의 둘레를 각각 더하면 96cm입니다.</p><p>전개도에서 맞닿은 다섯 접힘선의 길이는 4cm, 4cm, 6cm, 6cm, 2cm입니다. 각 접힘선은 두 면의 둘레에 한 번씩 세어졌지만 전개도의 바깥 둘레에는 들어가지 않으므로, 각각 두 번씩 빼야 합니다.</p><p>96−2×(4+4+6+6+2)=96−44=<strong>52(cm)</strong></p><p class="source52-p51m1-answer">답: 52cm</p></div>`;
    return Object.freeze({prompt,answer:"52cm",solution,answerVisualRequired:true,answerVisual:`<div class="source52-p51m1-solution-net">${netSvg(true)}</div>`,sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:source-net-perimeter-52cm`,generationMode:"fixed-verified-pool",verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,answerVisualStatus:"verified-reconstruction",sourcePdfPage:47,sourcePrintedPage:51,publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"reconstructed-source-net-five-seam-perimeter",questionModel:model,answerModel:model});
  }
  function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
  function resolves(type){return Boolean(type&&type.id==="5-2-u5-e2-mission-1"&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type)||![0,1,2].includes(Number(variant)))return null;return build(Number(variant));}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52P51M1Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,"__source52P51M1Installed",{value:true});return true;}
  return Object.freeze({sourceItemId,generatorKey,faces,verifyModel,cubeSvg,netSvg,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE52_P51_M2=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const sourceItemId="5-2-u5-e2-mission-2",generatorKey="source52CuboidNetPaperEdgeSumPage51Mission2";
  const sourceFaces=Object.freeze([
    {x:0,y:6,w:6,h:18,kind:"side",label:"18×6"},
    {x:6,y:6,w:9,h:18,kind:"side",label:"18×9"},
    {x:15,y:6,w:6,h:18,kind:"side",label:"18×6"},
    {x:21,y:6,w:9,h:18,kind:"side",label:"18×9"},
    {x:6,y:0,w:9,h:6,kind:"cap",label:"9×6"},
    {x:21,y:24,w:9,h:6,kind:"cap",label:"9×6"}
  ]);
  function verifyModel(){
    const overlaps=[];
    for(let i=0;i<sourceFaces.length;i++)for(let j=i+1;j<sourceFaces.length;j++){
      const a=sourceFaces[i],b=sourceFaces[j];
      const overlapW=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x);
      const overlapH=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);
      if(overlapW>0&&overlapH>0)overlaps.push([i,j]);
    }
    if(overlaps.length)throw new Error("p.51 Mission 2의 여섯 면 배치가 겹칩니다.");
    const seams=[];
    for(let i=0;i<sourceFaces.length;i++)for(let j=i+1;j<sourceFaces.length;j++){
      const a=sourceFaces[i],b=sourceFaces[j];
      const vertical=(a.x+a.w===b.x||b.x+b.w===a.x)?Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)):0;
      const horizontal=(a.y+a.h===b.y||b.y+b.h===a.y)?Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)):0;
      if(vertical||horizontal)seams.push(vertical||horizontal);
    }
    const sorted=seams.slice().sort((a,b)=>a-b);
    const cuboidEdges=[18,9,6],edgeSum=4*cuboidEdges.reduce((a,b)=>a+b,0);
    const paperArea=30*30,netArea=sourceFaces.reduce((s,f)=>s+f.w*f.h,0);
    if(sourceFaces.length!==6||sorted.join(",")!=="9,9,18,18,18"||edgeSum!==132||netArea!==648||paperArea!==900)throw new Error("p.51 Mission 2의 원문 전개도·직육면체 모서리 합 검증에 실패했습니다.");
    return Object.freeze({paperCm:[30,30],stripHeightCm:18,marginTopCm:6,marginBottomCm:6,sideWidthsCm:Object.freeze([6,9,6,9]),cuboidDimensionsCm:Object.freeze(cuboidEdges),faceCount:sourceFaces.length,netAreaCm2:netArea,paperAreaCm2:paperArea,edgeSumCm:edgeSum,seamsCm:Object.freeze(sorted)});
  }
  function netSvg(showDimensions=true){
    const ox=56,oy=25,s=9,px=x=>ox+x*s,py=y=>oy+y*s;
    const lines=[
      [0,0,30,0,"paper-edge"],[30,0,30,30,"paper-edge"],[30,30,0,30,"paper-edge"],[0,30,0,0,"paper-edge"],
      [0,6,6,6,"cut"],[15,6,30,6,"cut"],[0,24,21,24,"cut"],
      [6,0,6,6,"cut"],[15,0,15,6,"cut"],[21,24,21,30,"cut"],
      ...(showDimensions?[[6,6,6,24,"fold"],[15,6,15,24,"fold"],[21,6,21,24,"fold"],
      [6,6,15,6,"fold"],[21,24,30,24,"fold"]]:[])
    ];
    // 교재처럼 종이 전체를 옅은 회색으로 칠하고, 종이 테두리도 다른 선과 같은 굵기로 그린다.
    const lineMarkup=`<rect x="${px(0)}" y="${py(0)}" width="${30*s}" height="${30*s}" style="fill:#d6d6d6;stroke:none"/>`+lines.map(([x1,y1,x2,y2,kind])=>`<line class="${kind}"${kind==="paper-edge"?' style="stroke-width:1.75"':''} x1="${px(x1)}" y1="${py(y1)}" x2="${px(x2)}" y2="${py(y2)}"/>`).join("");
    const labels=`<text x="${px(-4.1)}" y="${py(15)}">18cm</text>${showDimensions?`<text x="${px(3)}" y="${py(15)}">6</text><text x="${px(10.5)}" y="${py(15)}">9</text><text x="${px(18)}" y="${py(15)}">6</text><text x="${px(25.5)}" y="${py(15)}">9</text><text x="${px(10.5)}" y="${py(3)}">9×6</text><text x="${px(25.5)}" y="${py(27)}">9×6</text><text class="paper-label" x="${px(15)}" y="${py(31.7)}">30cm</text>`:""}`;
    const bracket=`<path class="measurement" d="M ${px(-.5)} ${py(6)} Q ${px(-2)} ${py(15)} ${px(-.5)} ${py(24)}"/>`;
    return `<svg class="source52-p51m2-net" viewBox="0 0 356 335" role="img" aria-label="한 변이 30cm인 정사각형 종이 안에 그린 직육면체 전개도. 가운데 띠 높이는 18cm입니다.">${lineMarkup}${bracket}${labels}</svg>`;
  }
  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 한 변 S인 정사각형 종이에 그린 전개도(가운데 띠 높이 H=S-2a, 옆면 폭 a·b·a·b, a+b=S/2). 길이에 비례해 가로 270px로 그린다.
function netSvgV(S,a,showDimensions=true){const b=S/2-a,H=S-2*a,M=a,ox=56,oy=25,s=270/S,px=x=>ox+x*s,py=y=>oy+y*s,f=v=>+v.toFixed(1);
const lines=[[0,0,S,0,"paper-edge"],[S,0,S,S,"paper-edge"],[S,S,0,S,"paper-edge"],[0,S,0,0,"paper-edge"],[0,M,a,M,"cut"],[a+b,M,S,M,"cut"],[0,S-M,2*a+b,S-M,"cut"],[a,0,a,M,"cut"],[a+b,0,a+b,M,"cut"],[2*a+b,S-M,2*a+b,S,"cut"],
...(showDimensions?[[a,M,a,S-M,"fold"],[a+b,M,a+b,S-M,"fold"],[2*a+b,M,2*a+b,S-M,"fold"],[a,M,a+b,M,"fold"],[2*a+b,S-M,S,S-M,"fold"]]:[])];
const lineMarkup=`<rect x="${px(0)}" y="${py(0)}" width="${S*s}" height="${S*s}" style="fill:#d6d6d6;stroke:none"/>`+lines.map(([x1,y1,x2,y2,kind])=>`<line class="${kind}"${kind==="paper-edge"?' style="stroke-width:1.75"':''} x1="${f(px(x1))}" y1="${f(py(y1))}" x2="${f(px(x2))}" y2="${f(py(y2))}"/>`).join("");
const labels=`<text x="${f(px(-4.1*30/S))}" y="${f(py(S/2))}">${H}cm</text>${showDimensions?`<text x="${f(px(a/2))}" y="${f(py(S/2))}">${a}</text><text x="${f(px(a+b/2))}" y="${f(py(S/2))}">${b}</text><text x="${f(px(a+b+a/2))}" y="${f(py(S/2))}">${a}</text><text x="${f(px(2*a+b+b/2))}" y="${f(py(S/2))}">${b}</text><text x="${f(px(a+b/2))}" y="${f(py(M/2))}">${b}×${a}</text><text x="${f(px(2*a+b+b/2))}" y="${f(py(S-M/2))}">${b}×${a}</text><text class="paper-label" x="${f(px(S/2))}" y="${f(py(S+1.7))}">${S}cm</text>`:""}`;
const bracket=`<path class="measurement" d="M ${f(px(-.5))} ${f(py(M))} Q ${f(px(-2))} ${f(py(S/2))} ${f(px(-.5))} ${f(py(S-M))}"/>`;
return `<svg class="source52-p51m2-net" viewBox="0 0 356 335" role="img" aria-label="한 변이 ${S}cm인 정사각형 종이 안에 그린 직육면체 전개도. 가운데 띠 높이는 ${H}cm입니다.">${lineMarkup}${bracket}${labels}</svg>`;}
const variantOf=(S,a)=>{const b=S/2-a,H=S-2*a,t=4*(H+a+b);return {answer:`${t}cm`,prompt:`<p>한 변이 ${S}cm인 정사각형 모양의 종이에 다음과 같이 직육면체의 전개도를 그렸다. 그린 직육면체의 전개도를 접어 직육면체를 만들었을 때, 만든 직육면체의 모든 모서리의 길이의 합을 구하여라.</p><div class="source52-p51m2-figure">${netSvgV(S,a,false)}</div>`,solution:`<p>정사각형 종이의 한 변은 ${S}cm이고, 가운데 옆면 띠의 높이는 ${H}cm입니다. 남는 길이 ${S}−${H}=${S-H}cm가 위와 아래에 똑같이 나뉘므로, 전개도에서 위·아래 면의 한 변은 각각 ${a}cm입니다.</p><p>네 옆면의 폭은 짧은 것과 긴 것이 번갈아 두 번씩 나타나고, 종이 한 변의 길이가 ${S}cm이므로 두 폭의 합은 ${S}÷2=${S/2}cm입니다. 한 폭이 ${a}cm이므로 다른 폭은 ${S/2}−${a}=${b}cm입니다. 따라서 직육면체의 세 변은 ${H}cm, ${a}cm, ${b}cm입니다.</p><p>직육면체에는 길이 ${H}cm, ${a}cm, ${b}cm인 모서리가 각각 4개씩 있습니다.</p><p>4×(${H}+${a}+${b})=4×${H+a+b}=<strong>${t}(cm)</strong></p><p class="source52-p51m2-answer">답: ${t}cm</p>`,answerVisual:`<div class="source52-p51m2-solution-net">${netSvgV(S,a,true)}</div>`,answerModel:{paperCm:[S,S],stripHeightCm:H,cuboidDimensionsCm:[H,a,b],edgeSumCm:t}};};
const VARIANTS=Object.freeze([variantOf(36,8),variantOf(28,5)]);
function build(pool=0){const q=build0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function build0() {
    const model=verifyModel();
    const prompt=`<div class="source52-p51m2-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>한 변이 30cm인 정사각형 모양의 종이에 다음과 같이 직육면체의 전개도를 그렸다. 그린 직육면체의 전개도를 접어 직육면체를 만들었을 때, 만든 직육면체의 모든 모서리의 길이의 합을 구하여라.</p><div class="source52-p51m2-figure">${netSvg(false)}</div></div>`;
    const solution=`<div class="source52-p51m2-solution" data-source-answer="${sourceItemId}"><p>정사각형 종이의 한 변은 30cm이고, 가운데 옆면 띠의 높이는 18cm입니다. 남는 길이 30−18=12cm가 위와 아래에 똑같이 나뉘므로, 전개도에서 위·아래 면의 한 변은 각각 6cm입니다.</p><p>네 옆면의 폭은 짧은 것과 긴 것이 번갈아 두 번씩 나타나고, 종이 한 변의 길이가 30cm이므로 두 폭의 합은 30÷2=15cm입니다. 한 폭이 6cm이므로 다른 폭은 15−6=9cm입니다. 따라서 직육면체의 세 변은 18cm, 6cm, 9cm입니다.</p><p>직육면체에는 길이 18cm, 6cm, 9cm인 모서리가 각각 4개씩 있습니다.</p><p>4×(18+6+9)=4×33=<strong>132(cm)</strong></p><p class="source52-p51m2-answer">답: 132cm</p></div>`;
    return Object.freeze({prompt,answer:"132cm",solution,answerVisualRequired:true,answerVisual:`<div class="source52-p51m2-solution-net">${netSvg(true)}</div>`,sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:30cm-square-net-edge-sum-132cm`,generationMode:"fixed-verified-pool",verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,answerVisualStatus:"verified-reconstruction",sourcePdfPage:47,sourcePrintedPage:51,publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"30cm-paper-square-18cm-side-strip-and-six-source-net-faces",questionModel:model,answerModel:model});
  }
  function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
  function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type)||![0,1,2].includes(Number(variant)))return null;return build(Number(variant));}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52P51M2Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,"__source52P51M2Installed",{value:true});return true;}
  return Object.freeze({sourceItemId,generatorKey,sourceFaces,verifyModel,netSvg,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE52_P51_M3=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const sourceItemId="5-2-u5-e2-mission-3",generatorKey="source52CuboidNetMinPerimeterPage51Mission3";
  const faces=Object.freeze([
    {id:"left",x:-2,y:2,w:2,h:3,label:"2×3"},{id:"front",x:0,y:2,w:4,h:3,label:"4×3"},
    {id:"right",x:4,y:2,w:2,h:3,label:"2×3"},{id:"top",x:0,y:0,w:4,h:2,label:"4×2"},
    {id:"bottom",x:0,y:5,w:4,h:2,label:"4×2"},{id:"back",x:0,y:-3,w:4,h:3,label:"4×3"}
  ]);
  const seams=Object.freeze([["left","front",3],["front","right",3],["front","top",4],["front","bottom",4],["top","back",4]]);
  function verifyModel(){
    for(let i=0;i<faces.length;i++)for(let j=i+1;j<faces.length;j++){const a=faces[i],b=faces[j];const w=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),h=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);if(w>0&&h>0)throw new Error("p.51 Mission 3 전개도 면이 겹칩니다.");}
    if(faces.length!==6||seams.length!==5||seams.reduce((s,e)=>s+e[2],0)!==18)throw new Error("p.51 Mission 3 최소 전개도의 여섯 면·다섯 접힘 변 검증 실패");
    const facePerimeters=4*(4+2)+4*(4+3)+4*(2+3),perimeter=facePerimeters-2*seams.reduce((s,e)=>s+e[2],0);
    if(facePerimeters!==72||perimeter!==36)throw new Error("p.51 Mission 3 둘레 계산 검증 실패");
    return Object.freeze({dimensionsCm:Object.freeze([4,2,3]),faces:6,seams:5,seamLengthSumCm:18,totalFacePerimeterCm:72,netPerimeterCm:perimeter,minimumPerimeterCm:36,maximumPerimeterCm:48});
  }
  function netSvg(){const s=40,X=x=>48+(x+2)*s,Y=y=>420-(y+3)*s;const markup=faces.map(f=>`<g><rect x="${X(f.x)}" y="${Y(f.y+f.h)}" width="${f.w*s}" height="${f.h*s}"/><text x="${X(f.x+f.w/2)}" y="${Y(f.y+f.h/2)}">${f.label}</text></g>`).join("");return `<svg class="source52-p51m3-net" viewBox="0 0 420 460" role="img" aria-label="최소 둘레 전개도: 4 곱하기 3 면을 가운데에 두고, 양옆에 2 곱하기 3 면, 위아래에 4 곱하기 2 면, 위 면 바깥에 나머지 4 곱하기 3 면을 붙인 그림">${markup}<text class="caption" x="210" y="450">각 면의 크기(cm)</text></svg>`;}
  // 교재 그림 이름표는 "위·앞·옆"이다.
  function viewsSvg(){return `<svg class="source52-p51m3-views" viewBox="0 0 560 190" role="img" aria-label="위에서 본 모양은 가로 4cm, 세로 2cm, 앞에서 본 모양은 가로 4cm, 세로 3cm, 옆에서 본 모양은 가로 2cm, 세로 3cm"><g><rect x="24" y="70" width="120" height="60"/><text x="84" y="147">4cm</text><text x="170" y="100">2cm</text><text class="caption" x="84" y="176">위</text></g><g><rect x="224" y="40" width="120" height="90"/><text x="284" y="147">4cm</text><text x="370" y="85">3cm</text><text class="caption" x="284" y="176">앞</text></g><g><rect x="424" y="40" width="60" height="90"/><text x="454" y="147">2cm</text><text x="510" y="85">3cm</text><text class="caption" x="454" y="176">옆</text></g></svg>`;}
  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 세 방향(위·앞·옆)에서 본 모양의 길이만 다르다. 가장 짧은 둘레 전개도는 python으로 신장 트리 384가지를 평면에 펼쳐(겹침 없음) 구했다.
function viewsSvgV(w,d,h){const k=30,hm=Math.max(d,h),base=40+hm*k,x1=24,x2=x1+w*k+80,x3=x2+w*k+80,VW=x3+d*k+76;
return `<svg class="source52-p51m3-views" viewBox="0 0 ${VW} ${base+60}" role="img" aria-label="위에서 본 모양은 가로 ${w}cm, 세로 ${d}cm, 앞에서 본 모양은 가로 ${w}cm, 세로 ${h}cm, 옆에서 본 모양은 가로 ${d}cm, 세로 ${h}cm"><g><rect x="${x1}" y="${base-d*k}" width="${w*k}" height="${d*k}"/><text x="${x1+w*k/2}" y="${base+17}">${w}cm</text><text x="${x1+w*k+26}" y="${base-d*k/2}">${d}cm</text><text class="caption" x="${x1+w*k/2}" y="${base+46}">위</text></g><g><rect x="${x2}" y="${base-h*k}" width="${w*k}" height="${h*k}"/><text x="${x2+w*k/2}" y="${base+17}">${w}cm</text><text x="${x2+w*k+26}" y="${base-h*k/2}">${h}cm</text><text class="caption" x="${x2+w*k/2}" y="${base+46}">앞</text></g><g><rect x="${x3}" y="${base-h*k}" width="${d*k}" height="${h*k}"/><text x="${x3+d*k/2}" y="${base+17}">${d}cm</text><text x="${x3+d*k+26}" y="${base-h*k/2}">${h}cm</text><text class="caption" x="${x3+d*k/2}" y="${base+46}">옆</text></g></svg>`;}
function netSvgV(layout){const mxw=Math.max(...layout.map(f=>f[2])),mxh=Math.max(...layout.map(f=>f[3])),s=Math.min(40,340/mxw,380/mxh),X=x=>40+x*s,Y=y=>20+y*s,VW=80+mxw*s,VH=60+mxh*s;const markup=layout.map(([x0,y0,x1,y1,label])=>`<g><rect x="${X(x0)}" y="${Y(y0)}" width="${(x1-x0)*s}" height="${(y1-y0)*s}"/><text x="${X((x0+x1)/2)}" y="${Y((y0+y1)/2)}">${label}</text></g>`).join("");return `<svg class="source52-p51m3-net" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="최소 둘레 전개도 예">${markup}<text class="caption" x="${VW/2}" y="${VH-10}">각 면의 크기(cm)</text></svg>`;}
const variantOf=(w,d,h,sMax,lay)=>{const s=[w,d,h].sort((a,b)=>a-b),tf=4*(w+d)+4*(w+h)+4*(d+h),p=tf-2*sMax;return {answer:`${p}cm`,prompt:`<p>다음은 어떤 직육면체를 세 방향에서 본 모양을 그린 것이다. 이 직육면체의 전개도를 그렸을 때, 전개도의 둘레가 가장 짧은 경우의 둘레를 구하여라.</p><div class="source52-p51m3-views">${viewsSvgV(w,d,h)}</div>`,solution:`<p>세 방향에서 본 모양을 비교하면 직육면체의 세 변은 ${w}cm, ${d}cm, ${h}cm입니다. 따라서 여섯 면은 ${w}×${d}cm 두 장, ${w}×${h}cm 두 장, ${d}×${h}cm 두 장입니다.</p><p>여섯 면의 둘레를 모두 더하면 4×(${w}+${d})+4×(${w}+${h})+4×(${d}+${h})=${tf}cm입니다. 전개도에서 서로 붙여 접는 변은 바깥 둘레에서 두 번씩 빠집니다.</p><p>전개도에는 여섯 면을 이어 주는 접힘 변이 다섯 개 있습니다. ${s[2]}cm인 모서리 네 개를 모두 이어 두면 네 면이 고리처럼 닫혀 펼칠 수 없으므로, 그중 적어도 하나는 잘라야 합니다. 따라서 ${s[2]}cm인 접힘 변은 많아야 세 개이고, 나머지 두 접힘 변은 각각 ${s[1]}cm 이하입니다.</p><p>접힘 변의 길이 합은 ${s[2]}×3+${s[1]}×2=${sMax}cm 이하입니다. 그림처럼 ${s[2]}cm 세 개와 ${s[1]}cm 두 개로 실제 전개도를 만들 수 있으므로 ${sMax}cm가 가장 큽니다.</p><p>${tf}−2×${sMax}=<strong>${p}(cm)</strong></p><p class="source52-p51m3-answer">답: ${p}cm</p>`,answerVisual:`<div class="source52-p51m3-net-wrap">${netSvgV(lay)}</div>`,answerModel:{dimensionsCm:[w,d,h],seamLengthSumCm:sMax,totalFacePerimeterCm:tf,netPerimeterCm:p,minimumPerimeterCm:p}};};
const VARIANTS=Object.freeze([variantOf(6,3,4,26,[[9, 7, 12, 11, "3×4"], [3, 7, 9, 11, "6×4"], [0, 7, 3, 11, "3×4"], [3, 4, 9, 7, "6×3"], [3, 11, 9, 14, "6×3"], [3, 0, 9, 4, "6×4"]]),
variantOf(5,2,4,23,[[7, 6, 9, 10, "2×4"], [2, 6, 7, 10, "5×4"], [0, 6, 2, 10, "2×4"], [2, 4, 7, 6, "5×2"], [2, 10, 7, 12, "5×2"], [2, 0, 7, 4, "5×4"]])]);
function build(pool=0){const q=build0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function build0() {const model=verifyModel();const prompt=`<div class="source52-p51m3-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음은 어떤 직육면체를 세 방향에서 본 모양을 그린 것이다. 이 직육면체의 전개도를 그렸을 때, 전개도의 둘레가 가장 짧은 경우의 둘레를 구하여라.</p><div class="source52-p51m3-views">${viewsSvg()}</div></div>`;const solution=`<div class="source52-p51m3-solution" data-source-answer="${sourceItemId}"><p>세 방향에서 본 모양을 비교하면 직육면체의 세 변은 4cm, 2cm, 3cm입니다. 따라서 여섯 면은 4×2cm 두 장, 4×3cm 두 장, 2×3cm 두 장입니다.</p><p>여섯 면의 둘레를 모두 더하면 4×(4+2)+4×(4+3)+4×(2+3)=72cm입니다. 전개도에서 서로 붙여 접는 변은 바깥 둘레에서 두 번씩 빠집니다.</p><p>전개도에는 여섯 면을 이어 주는 접힘 변이 다섯 개 있습니다. 4cm인 모서리 네 개를 모두 이어 두면 네 면이 고리처럼 닫혀 펼칠 수 없으므로, 그중 적어도 하나는 잘라야 합니다. 따라서 4cm인 접힘 변은 많아야 세 개이고, 나머지 두 접힘 변은 각각 3cm 이하입니다.</p><p>접힘 변의 길이 합은 4×3+3×2=18cm 이하입니다. 그림처럼 4cm 세 개와 3cm 두 개로 실제 전개도를 만들 수 있으므로 18cm가 가장 큽니다.</p><p>72−2×18=<strong>36(cm)</strong></p><p class="source52-p51m3-answer">답: 36cm</p></div>`;return Object.freeze({prompt,answer:"36cm",solution,answerVisualRequired:true,answerVisual:`<div class="source52-p51m3-net-wrap">${netSvg()}</div>`,sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:minimum-net-perimeter-36cm`,generationMode:"fixed-verified-pool",verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,answerVisualStatus:"verified-reconstruction",sourcePdfPage:47,sourcePrintedPage:51,publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"face-adjacency-edge-bound-with-valid-net-witness",questionModel:model,answerModel:model});}
  function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
  function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type)||![0,1,2].includes(Number(variant)))return null;return build(Number(variant));}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52P51M3Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,"__source52P51M3Installed",{value:true});return true;}
  return Object.freeze({sourceItemId,generatorKey,faces,seams,verifyModel,netSvg,viewsSvg,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE52_P51_M4=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const sourceItemId="5-2-u5-e2-mission-4",generatorKey="source52TwoCubeNetsOverlapPage51Mission4";
  const nets=Object.freeze([
    Object.freeze({id:"first",base:"나",faces:Object.freeze([{id:"다",x:-1,y:0},{id:"나",x:0,y:0},{id:"가",x:0,y:1},{id:"라",x:-1,y:-1},{id:"마",x:-2,y:-1},{id:"바",x:-2,y:-2}])}),
    Object.freeze({id:"second",base:"사",faces:Object.freeze([{id:"사",x:1,y:0},{id:"아",x:2,y:0},{id:"자",x:2,y:-1},{id:"차",x:2,y:-2},{id:"카",x:3,y:-2},{id:"타",x:2,y:-3}])})
  ]);
  const V=Object.freeze({E:Object.freeze([1,0,0]),W:Object.freeze([-1,0,0]),N:Object.freeze([0,1,0]),S:Object.freeze([0,-1,0]),B:Object.freeze([0,0,-1])});
  function neg(a){return a.map(x=>-x)}
  function foldNet(net){const byPosition=new Map(net.faces.map(f=>[`${f.x},${f.y}`,f.id])),orientations=new Map([[net.base,{u:V.E,v:V.N,n:V.B}]]),queue=[net.base],moves=[[1,0,"E"],[-1,0,"W"],[0,1,"N"],[0,-1,"S"]];while(queue.length){const faceId=queue.shift(),face=net.faces.find(f=>f.id===faceId),o=orientations.get(faceId);for(const[dx,dy,d]of moves){const next=byPosition.get(`${face.x+dx},${face.y+dy}`);if(!next||orientations.has(next))continue;let n;if(d==="E")n={u:neg(o.n),v:o.v,n:o.u};else if(d==="W")n={u:o.n,v:o.v,n:neg(o.u)};else if(d==="N")n={u:o.u,v:neg(o.n),n:o.v};else n={u:o.u,v:o.n,n:neg(o.v)};orientations.set(next,n);queue.push(next);}}return orientations;}
  function verifyModel(){const first=foldNet(nets[0]),second=foldNet(nets[1]);for(let i=0;i<nets.length;i++){if(nets[i].faces.length!==6)throw new Error("각 전개도는 여섯 면이어야 합니다.");const normals=new Set([...((i===0?first:second).values())].map(o=>o.n.join(",")));if(normals.size!==6)throw new Error("전개도 접힘 결과에서 여섯 면 방향이 겹칩니다.");}
    const shared={first:findNormal(first,V.E),second:findNormal(second,V.W)};if(first.get(nets[0].base).n.join(",")!==V.B.join(",")||second.get(nets[1].base).n.join(",")!==V.B.join(",")||shared.first!=="바"||shared.second!=="차")throw new Error("나·사 바닥 조건의 두 정육면체 겹침 면 검증 실패");
    return Object.freeze({sameSizeCubes:2,facesPerNet:Object.freeze([6,6]),bottomFaces:Object.freeze(["나","사"]),firstNetSideFacingSecond:shared.first,secondNetSideFacingFirst:shared.second,overlap:Object.freeze([shared.first,shared.second])});}
  function findNormal(orientations,wanted){return [...orientations].find(([,o])=>o.n.join(",")===wanted.join(","))?.[0]||null;}
  function netSvg(){
    const all=nets.flatMap(n=>n.faces.map(f=>({...f,netId:n.id}))),s=62,px=x=>38+(x+2)*s,py=y=>48+(3-y)*s;
    const occupied=new Map(all.map(f=>[`${f.x},${f.y}`,f]));
    const faces=all.map(f=>`<g class="face ${f.netId}"><rect x="${px(f.x)}" y="${py(f.y+1)}" width="${s}" height="${s}"/><text x="${px(f.x+.5)}" y="${py(f.y+.5)}">${f.id}</text></g>`).join("");
    const edges=[];
    for(const f of all){
      for(const [dx,dy,x1,y1,x2,y2] of [[-1,0,f.x,f.y,f.x,f.y+1],[1,0,f.x+1,f.y,f.x+1,f.y+1],[0,-1,f.x,f.y,f.x+1,f.y],[0,1,f.x,f.y+1,f.x+1,f.y+1]]){
        const neighbor=occupied.get(`${f.x+dx},${f.y+dy}`);
        if(neighbor&&(dx<0||dy<0))continue;
        const kind=!neighbor?"boundary":neighbor.netId===f.netId?"fold":"join";
        edges.push(`<line class="${kind}" x1="${px(x1)}" y1="${py(y1)}" x2="${px(x2)}" y2="${py(y2)}"/>`);
      }
    }
    return `<svg class="source52-p51m4-net" viewBox="0 0 448 460" role="img" aria-label="두 정육면체 전개도의 재현. 첫째 전개도의 나와 둘째 전개도의 사가 바닥면이고, 두 전개도는 나와 사의 변에서 붙어 있습니다.">${faces}<g class="net-edges">${edges.join("")}</g></svg>`;
  }
  function build(){const model=verifyModel();const prompt=`<div class="source52-p51m4-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음 전개도는 크기가 똑같은 2개의 정육면체의 전개도를 붙인 모양이다. 면 나와 면 사가 바닥면에 닿도록 전개도를 접었을 때, 두 정육면체가 서로 겹쳐지는 면은 무엇과 무엇인가?</p><div class="source52-p51m4-figure">${netSvg()}</div></div>`;const solution=`<div class="source52-p51m4-solution" data-source-answer="${sourceItemId}"><p>바닥면 나와 사가 맞닿은 변의 양쪽에 있으므로, 두 정육면체에서 이 변 위로 세워지는 면이 서로 겹칩니다.</p><p>첫째 전개도를 접으면 면 다와 면 바는 서로 마주 봅니다. 면 다가 접힌 반대쪽, 즉 면 사가 있는 쪽에 면 바가 세워집니다.</p><p>둘째 전개도를 접으면 면 아와 면 차는 서로 마주 봅니다. 면 아가 접힌 반대쪽, 즉 면 나가 있는 쪽에 면 차가 세워집니다. 따라서 첫째 정육면체의 바와 둘째 정육면체의 차가 서로 겹칩니다.</p><p class="source52-p51m4-answer">답: 바와 차</p></div>`;return Object.freeze({prompt,answer:"바와 차",solution,answerVisualRequired:false,answerVisualStatus:"not-required",sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:bottom-na-sa-overlap-ba-cha`,generationMode:"fixed-verified-pool",verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:47,sourcePrintedPage:51,publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-cube-net-fold-orientation-propagation",questionModel:model,answerModel:model});}
  function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
  function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type)||Number(variant)!==0)return null;return build();}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52P51M4Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,"__source52P51M4Installed",{value:true});return true;}
  return Object.freeze({sourceItemId,generatorKey,nets,foldNet,verifyModel,netSvg,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_P53_M5=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const sourceItemId='5-2-u5-e3-mission-5',generatorKey='source52LabeledCubeNetsPage53Mission5';
const nets=Object.freeze([[[0,1],[1,1],[2,1],[3,1],[2,0],[2,2]],[[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]]]);
const views=Object.freeze([[['나',-90],['가',-90],['바',0]],[['라',-90],['마',0],['다',-90]],[['나',90],['다',90],['마',180]]]);
function glyph(char,angle){return `<text x="50" y="50" text-anchor="middle" dominant-baseline="central" transform="rotate(${angle} 50 50)">${char}</text>`;}
function cube(view){return `<svg class="p53m5-cube" viewBox="0 0 120 110" role="img" aria-label="윗면 ${view[0][0]}, 왼쪽 면 ${view[1][0]}, 오른쪽 면 ${view[2][0]}인 정육면체"><path fill="#fff" stroke="#191511" stroke-width="1.5" stroke-linejoin="round" d="M20 30 L60 10 L100 30 V70 L60 90 L20 70 Z M20 30 L60 50 L100 30 M60 50 V90"/><g font-family="sans-serif" font-size="51" fill="#191511"><g transform="matrix(.4 -.2 .4 .2 20 30)">${glyph(...view[0])}</g><g transform="matrix(.4 .2 0 .4 20 30)">${glyph(...view[1])}</g><g transform="matrix(.4 -.2 0 .4 60 50)">${glyph(...view[2])}</g></g></svg>`;}
function net(index,answer){const size=38,ox=12,oy=12,cells=nets[index],shaded=index===0?[[1,1],[3,1]]:[[0,0],[2,1]];let svg=cells.map(([x,y])=>`<rect x="${ox+x*size}" y="${oy+y*size}" width="${size}" height="${size}" fill="${shaded.some(([a,b])=>a===x&&b===y)?'#dedede':'#fff'}" stroke="#191511" stroke-width="1.3"/>`).join('');const text=(x,y,label,angle,cls)=>`<text class="${cls}" x="${ox+x*size+size/2}" y="${oy+y*size+size/2}" text-anchor="middle" dominant-baseline="central" transform="rotate(${angle} ${ox+x*size+size/2} ${oy+y*size+size/2})">${label}</text>`;if(index===0){svg+=text(2,0,'나',90,'given');if(answer)svg+=text(1,1,'다',90,'answer-letter')+text(3,1,'가',-90,'answer-letter');}else{svg+=text(2,2,'바',-90,'given');if(answer)svg+=text(0,0,'가',90,'answer-letter')+text(2,1,'다',0,'answer-letter');}return `<svg class="p53m5-net" viewBox="0 0 180 140" role="img" aria-label="${index+1}번 전개도${answer?'의 색칠한 칸에 글자를 방향에 맞게 쓴 답':'와 기준 글자, 색칠한 두 칸'}"><g font-family="sans-serif" font-size="23" fill="#191511">${svg}</g></svg>`;}
function build(){const prompt=`<div class="p53m5-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음 그림은 6개의 면에 가, 나, 다, 라, 마, 바가 적힌 정육면체를 여러 방향에서 본 것이다. 다음 각 전개도의 색칠된 면에 알맞은 문자를 방향을 생각하여 써 넣어라.</p><div class="p53m5-cubes">${views.map(cube).join('')}</div><div class="p53m5-nets"><figure><figcaption>(1)</figcaption>${net(0,false)}</figure><figure><figcaption>(2)</figcaption>${net(1,false)}</figure></div></div>`;const solution=`<div class="p53m5-solution" data-source-answer="${sourceItemId}"><p>첫째와 셋째 정육면체는 나가 위에 있고 나머지 두 면이 서로 마주 봅니다. 따라서 가와 다, 바와 마가 각각 마주 보는 면이고, 나와 라도 마주 봅니다.</p><p>전개도 (1)의 나, (2)의 바가 적힌 방향을 기준으로 각 칸을 접어 입체의 면과 맞춥니다. 글자도 같은 면에 함께 붙어 돌아가므로 글자의 윗방향까지 비교합니다.</p><p>(1)의 색칠한 면에는 왼쪽부터 다, 가를 쓰고, (2)에는 위쪽 가, 아래쪽 다를 씁니다. 각 글자를 돌리는 방향은 답 그림을 확인합니다.</p></div>`;return Object.freeze({prompt,solution,answer:'문자와 방향은 풀이 그림 참고',answerVisual:`<div class="p53m5-answer-nets"><figure><figcaption>(1)</figcaption>${net(0,true)}</figure><figure><figcaption>(2)</figcaption>${net(1,true)}</figure></div>`,answerKeyVisual:true,answerVisualRequired:true,answerVisualStatus:'verified-reconstruction',automaticGrading:false,resultContract:'ordered-labels-with-orientation',sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:rotated-labels`,generationMode:'fixed-verified-pool',verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:49,sourcePrintedPage:53,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'source-face-rectification-and-folded-net-rotation'});}
function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=='function'||typeof bank.generate!=='function')return false;if(bank.__source52P53M5Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:''):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?(resolves(type)&&Number(variant)===0?build():null):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,'__source52P53M5Installed',{value:true});return true;}
return Object.freeze({sourceItemId,generatorKey,nets,views,cube,net,build,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_P53_M2=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const sourceItemId='5-2-u5-e3-mission-2',generatorKey='source52ShadedCubeNetPage53Mission2';
const cells=Object.freeze([[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]]);
function cubeSvg(){return `<svg class="p53m2-cube" viewBox="0 0 205 190" role="img" aria-label="가운데점 ㅈ과 ㅊ이 표시된, 일부 면이 색칠된 정육면체"><path fill="#fff" stroke="#191511" stroke-width="1.5" d="M35 45 L95 15 L155 45 L95 75 Z M35 45 L95 75 V155 L35 125 Z M95 75 L155 45 V125 L95 155 Z"/><path fill="#d1d1d1" d="M35 45 L95 75 V155 L35 125 Z M95 75 L155 85 V125 L95 155 Z"/><g fill="none" stroke="#191511" stroke-width="1.5" stroke-linejoin="round"><path stroke-dasharray="4 3" d="M95 15 V95 M35 125 L95 95 L155 125 M35 45 L95 55 L155 85"/><path d="M35 45 L95 15 L155 45 L95 75 Z M35 45 V125 L95 155 L155 125 V45 M95 75 V155 M95 75 L155 85"/></g><g fill="#191511" font-size="13" font-family="sans-serif"><text x="13" y="46">ㄱ</text><text x="89" y="12">ㄹ</text><text x="161" y="47">ㄷ</text><text x="100" y="91">ㄴ</text><text x="12" y="129">ㅁ</text><text x="78" y="112">ㅇ</text><text x="88" y="173">ㅂ</text><text x="161" y="129">ㅅ</text><text x="79" y="54">ㅈ</text><text x="161" y="88">ㅊ</text></g></svg>`;}
function netSvg(answer=false){const s=44,ox=20,oy=18;const squares=cells.map(([x,y])=>`<rect x="${ox+x*s}" y="${oy+y*s}" width="${s}" height="${s}"/>`).join('');const fill=answer?'<g class="answer-shading" fill="#bdbdbd"><path d="M20 18 H64 V62 H20 Z M64 18 H108 V40 L64 62 Z M130 62 H152 V106 H130 Z M130 106 H152 V150 H108 Z M152 106 H196 V150 H152 Z"/></g>':'';return `<svg class="p53m2-net" viewBox="0 0 220 170" role="img" aria-label="${answer?'색칠한 부분을 옮긴 정육면체 전개도':'여섯 칸의 정육면체 전개도와 꼭짓점 ㄱ ㄴ ㄷ ㄹ'}"><g fill="#fff">${squares}</g>${fill}<path fill="none" stroke="#191511" stroke-width="1.5" stroke-linejoin="round" d="M20 18 H108 V62 H152 V106 H196 V150 H108 V106 H64 V62 H20 Z"/><path fill="none" stroke="#191511" stroke-width="1.3" stroke-dasharray="4 3" d="M64 18 V62 H108 M108 62 V106 H152 M152 106 V150"/><g fill="#191511" font-size="12" font-family="sans-serif"><text x="49" y="76">ㄱ</text><text x="110" y="59">ㄹ</text><text x="49" y="106">ㄴ</text><text x="94" y="120">ㄷ</text></g></svg>`;}
function build(){const prompt=`<div class="p53m2-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>정육면체의 면을 바닥에 닿는 면을 포함하여 왼쪽과 같이 색칠하였다. 이때 점 ㅈ과 점 ㅊ은 모서리의 가운데점이다. 이 정육면체의 전개도를 오른쪽과 같이 그렸을 때, 색칠한 면을 전개도에서 찾아 색칠하여라.</p><div class="p53m2-figures"><figure>${cubeSvg()}</figure><figure>${netSvg(false)}</figure></div></div>`;const solution=`<div class="p53m2-solution" data-source-answer="${sourceItemId}"><p>전개도에서 ㄱ, ㄴ, ㄷ, ㄹ이 적힌 가운데 칸은 정육면체의 윗면이므로 색칠하지 않습니다. ㄱㄴ에 붙는 면은 전체를 색칠하고, 바닥면도 전체를 색칠합니다.</p><p>점 ㅈ은 ㄹ에서 바닥 쪽 꼭짓점까지의 가운데점이고 점 ㅊ은 ㄷ에서 바닥 쪽 꼭짓점까지의 가운데점입니다. 접었을 때 이어지는 같은 모서리의 가운데점을 찾아 색칠 경계를 옮깁니다.</p><p>나머지 세 면은 각각 그림처럼 일부만 색칠합니다. 접는 선에서 색칠 영역과 경계가 끊기지 않는지 확인합니다.</p></div>`;return Object.freeze({prompt,solution,answer:'전개도의 색칠은 풀이 그림 참고',answerVisual:`<div class="p53m2-answer-figure">${netSvg(true)}</div>`,answerKeyVisual:true,answerVisualRequired:true,answerVisualStatus:'verified-reconstruction',automaticGrading:false,resultContract:'constructed-shaded-figure',sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:shaded-cube-net`,generationMode:'fixed-verified-pool',verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:49,sourcePrintedPage:53,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'independent-six-face-midpoint-shading'});}
function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=='function'||typeof bank.generate!=='function')return false;if(bank.__source52P53M2Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:''):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?(resolves(type)&&Number(variant)===0?build():null):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,'__source52P53M2Installed',{value:true});return true;}
return Object.freeze({sourceItemId,generatorKey,cells,cubeSvg,netSvg,build,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_P53_M6=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const sourceItemId='5-2-u5-e3-mission-6',generatorKey='source52TwoRubberBandsNetPage53Mission6';
const cells=Object.freeze([[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]]);
function cubeSvg(){return `<svg class="p53m6-cube" viewBox="0 0 230 210" role="img" aria-label="정육면체의 모서리 중점을 지나는 두 개의 고무줄이 걸린 그림"><g class="faces"><path d="M50 30 H150 L200 80 H100 Z"/><path d="M100 80 H200 V180 H100 Z"/><path d="M50 30 L100 80 V180 L50 130 Z"/></g><path class="hidden" d="M150 30 V130 H50 M150 130 L200 180"/><g class="bands"><path d="M75 55 L150 80 V180 M75 55 V155 M100 30 L175 55"/><path class="hidden" d="M75 155 L150 180 M100 30 V130 L175 155 V55"/></g></svg>`;}
function netSvg(answer=false){const s=42,ox=15,oy=15;const squares=cells.map(([x,y])=>`<rect x="${ox+x*s}" y="${oy+y*s}" width="${s}" height="${s}"/>`).join('');return `<svg class="p53m6-net" viewBox="0 0 240 120" role="img" aria-label="${answer?'두 줄의 전개도에 고무줄 두 개가 지나는 선을 완성한 그림':'윗줄 세 칸과 아랫줄 세 칸의 전개도. 아랫줄 왼쪽 칸에 두 대각선 일부가 주어져 있습니다'}"><g class="net-squares">${squares}</g><path class="net-outline" d="M15 15 H141 V57 H225 V99 H99 V57 H15 Z"/><path class="net-folds" d="M57 15 V57 M99 15 V57 H141 M141 57 V99 M183 57 V99"/><path class="given-lines" d="M120 57 L141 78 M99 78 L120 99"/>${answer?'<path class="answer-lines" d="M36 15 V57 M78 15 V57 M120 15 V57 M141 78 H183 M183 78 L204 57 M204 99 L225 78"/>':''}</svg>`;}
function build(){const prompt=`<div class="p53m6-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>[그림 1]과 같이 정육면체에서 모서리의 중점을 지나도록 2개의 고무줄을 걸었다. [그림 2]의 전개도에 고무줄이 지나간 자리를 그려 넣어라.</p><div class="p53m6-figures"><figure>${cubeSvg()}<figcaption>[그림 1]</figcaption></figure><figure>${netSvg(false)}<figcaption>[그림 2]</figcaption></figure></div></div>`;const solution=`<div class="p53m6-solution" data-source-answer="${sourceItemId}"><p>전개도의 아랫줄 왼쪽 칸에 이미 그어진 두 선분을 기준으로 고무줄이 만나는 변의 중점을 찾습니다. 접었을 때 같은 모서리의 중점에서 선이 이어져야 합니다.</p><p>윗줄의 세 칸에는 각각 세로 중간선을, 아랫줄 가운데 칸에는 가로 중간선을 긋습니다. 아랫줄 오른쪽 칸에서는 왼쪽 중점과 위쪽 중점, 아래쪽 중점과 오른쪽 중점을 각각 잇습니다.</p><p>기존 두 선분과 추가한 선분을 모두 접으면 두 고무줄이 각각 한 바퀴 이어집니다. 완성한 모양은 정답 그림에서 확인하세요.</p></div>`;return Object.freeze({prompt,solution,answer:'전개도에 그린 선은 풀이 그림 참고',answerVisual:`<div class="p53m6-answer-figure">${netSvg(true)}</div>`,answerKeyVisual:true,answerVisualRequired:true,answerVisualStatus:'verified-reconstruction',automaticGrading:false,resultContract:'constructed-figure',sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:two-midpoint-bands`,generationMode:'fixed-verified-pool',verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:49,sourcePrintedPage:53,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'independent-folded-cube-two-parallel-plane-intersections'});}
function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=='function'||typeof bank.generate!=='function')return false;if(bank.__source52P53M6Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:''):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?(resolves(type)&&Number(variant)===0?build():null):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,'__source52P53M6Installed',{value:true});return true;}
return Object.freeze({sourceItemId,generatorKey,cells,cubeSvg,netSvg,build,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_P53_M4=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const sourceItemId='5-2-u5-e3-mission-4',generatorKey='source52FoldedTrianglePage53Mission4';
const cells=Object.freeze([[1,0],[1,1],[2,1],[3,1],[0,2],[1,2]]);
function netSvg(){const s=50,ox=15,oy=15;const squares=cells.map(([x,y])=>`<rect x="${ox+x*s}" y="${oy+y*s}" width="${s}" height="${s}"/>`).join('');return `<svg class="p53m4-net" viewBox="0 0 230 190" role="img" aria-label="여섯 면으로 된 전개도의 세 면에 연결된 대각선이 그어져 있고 왼쪽 아래 면의 꼭짓점은 ㄱ ㄴ ㄷ ㄹ입니다"><g class="net-squares">${squares}</g><path class="net-outline" d="M65 15 H115 V65 H215 V115 H115 V165 H15 V115 H65 Z"/><path class="net-folds" d="M65 65 H115 M115 65 V115 M165 65 V115 M65 115 H115 M65 115 V165"/><path class="net-lines" d="M15 115 L65 165 L115 115 L65 65"/><g class="labels"><text x="0" y="112">ㄱ</text><text x="0" y="181">ㄴ</text><text x="58" y="181">ㄷ</text><text x="49" y="110">ㄹ</text></g></svg>`;}
function cubeSvg(answer=false){return `<svg class="p53m4-cube" viewBox="0 0 220 205" role="img" aria-label="${answer?'앞면, 오른쪽 면, 윗면에 대각선을 그어 삼각형을 이룬 정육면체':'앞면 네 꼭짓점에 ㄱ ㄴ ㄷ ㄹ이 적힌 선 없는 정육면체'}"><g class="faces"><path d="M30 75 L80 25 H180 L130 75 Z"/><path class="front" d="M30 75 H130 V175 H30 Z"/><path class="right" d="M130 75 L180 25 V125 L130 175 Z"/></g><path class="hidden" d="M80 25 V125 H180 M80 125 L30 175"/>${answer?'<path class="answer-lines" d="M30 75 L130 175 L180 25 Z"/>':''}<g class="labels"><text x="10" y="75">ㄱ</text><text x="10" y="193">ㄴ</text><text x="130" y="193">ㄷ</text><text x="133" y="80">ㄹ</text></g></svg>`;}
function build(){const prompt=`<div class="p53m4-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>정육면체의 전개도에서 선을 그은 후 접었을 때, 정육면체에는 선이 어떻게 나타나는지 그려 보아라.</p><div class="p53m4-figures">${netSvg()}${cubeSvg(false)}</div></div>`;const solution=`<div class="p53m4-solution" data-source-answer="${sourceItemId}"><p>전개도의 ㄱㄴㄷㄹ 면을 정육면체의 앞면에 맞추면 ㄱ에서 ㄷ까지 앞면의 대각선이 생깁니다.</p><p>ㄷ에서 이어진 선은 오른쪽 면의 대각선이 되고, 그 끝에서 이어지는 선은 윗면을 지나 ㄱ으로 돌아옵니다. 세 면의 선분은 정답 그림처럼 하나의 삼각형으로 이어집니다.</p></div>`;return Object.freeze({prompt,solution,answer:'정육면체에 그린 선은 풀이 그림 참고',answerVisual:`<div class="p53m4-answer-figure">${cubeSvg(true)}</div>`,answerKeyVisual:true,answerVisualRequired:true,answerVisualStatus:'verified-reconstruction',automaticGrading:false,resultContract:'constructed-figure',sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:three-face-triangle`,generationMode:'fixed-verified-pool',verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:49,sourcePrintedPage:53,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'independent-3d-folded-three-face-diagonal-endpoints'});}
function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=='function'||typeof bank.generate!=='function')return false;if(bank.__source52P53M4Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:''):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?(resolves(type)&&Number(variant)===0?build():null):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,'__source52P53M4Installed',{value:true});return true;}
return Object.freeze({sourceItemId,generatorKey,cells,netSvg,cubeSvg,build,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_P53_M1=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const sourceItemId='5-2-u5-e3-mission-1',generatorKey='source52CubeLoopNetPage53Mission1';
const cells=Object.freeze([[0,0],[1,0],[1,1],[2,1],[3,1],[3,2]]);
function cubeSvg(){return `<svg class="p53m1-cube" viewBox="0 0 220 215" role="img" aria-label="정육면체의 네 면을 한 바퀴 도는 선. 위쪽 면과 오른쪽 면은 실선이고 보이지 않는 면은 점선입니다."><g class="faces"><path d="M28 68 L88 15 L188 37 L128 90 Z"/><path d="M28 68 L128 90 V190 L28 168 Z"/><path class="side" d="M128 90 L188 37 V137 L128 190 Z"/></g><path class="hidden" d="M88 15 V115 L28 168 M88 115 L188 137"/><g class="loop"><path d="M58 41.5 L158 63.5 V163.5"/><path class="hidden" d="M58 41.5 V141.5 L158 163.5"/></g></svg>`;}
function netSvg(answer=false){const s=50,ox=15,oy=15;const squares=cells.map(([x,y])=>`<rect x="${ox+x*s}" y="${oy+y*s}" width="${s}" height="${s}"/>`).join('');return `<svg class="p53m1-net" viewBox="0 0 230 180" role="img" aria-label="${answer?'왼쪽 위 칸에 세로 중간선이 있고 가운데 가로줄 세 칸에는 가로 중간선이 이어진 전개도':'왼쪽 위 칸에 세로 중간선이 하나 그어진 여섯 면의 전개도'}"><g class="net-squares">${squares}</g><path class="net-outline" d="M15 15 H115 V65 H215 V165 H165 V115 H65 V65 H15 Z"/><path class="net-folds" d="M65 15 V115 M65 65 H115 M115 65 V115 M165 65 V165 M165 115 H215"/><path class="given-line" d="M40 15 V65"/>${answer?'<path class="answer-lines" d="M65 90 H215"/>':''}</svg>`;}
function build(){const prompt=`<div class="p53m1-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>정육면체의 겨냥도를 보고, 전개도에 선이 지나간 자리를 그려 넣어라.</p><div class="p53m1-figures">${cubeSvg()}${netSvg(false)}</div></div>`;const solution=`<div class="p53m1-solution" data-source-answer="${sourceItemId}"><p>정육면체의 선은 네 면을 이어 한 바퀴 돕니다. 전개도 왼쪽 위 칸에 이미 그어진 선은 그중 한 면에 해당합니다.</p><p>전개도를 접었을 때 선이 이어지는 면을 따라가면 가운데 가로줄 세 칸의 한가운데를 지납니다. 각 칸의 가로 중간선을 이으면 나머지 두 칸에는 선이 지나가지 않습니다.</p><p>완성한 전개도는 정답 그림에서 확인하세요.</p></div>`;return Object.freeze({prompt,solution,answer:'전개도에 그린 선은 풀이 그림 참고',answerVisual:`<div class="p53m1-answer-figure">${netSvg(true)}</div>`,answerKeyVisual:true,answerVisualRequired:true,answerVisualStatus:'verified-reconstruction',automaticGrading:false,resultContract:'constructed-figure',sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:source-loop-net`,generationMode:'fixed-verified-pool',verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:49,sourcePrintedPage:53,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'source-given-line-and-independent-cube-plane-intersection'});}
function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=='function'||typeof bank.generate!=='function')return false;if(bank.__source52P53M1Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:''):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?(resolves(type)&&Number(variant)===0?build():null):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,'__source52P53M1Installed',{value:true});return true;}
return Object.freeze({sourceItemId,generatorKey,cells,cubeSvg,netSvg,build,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_P53_M3=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const sourceItemId='5-2-u5-e3-mission-3',generatorKey='source52CubeVertexProductsPage53Mission3';
const cells=Object.freeze([[0,0,2],[1,0,6],[1,1,8],[2,1,12],[2,2,10],[3,2,4]]);
const opposite=Object.freeze([[2,12],[6,10],[8,4]]);
function calculate(){const products=[];for(const a of opposite[0])for(const b of opposite[1])for(const c of opposite[2])products.push(a*b*c);products.sort((a,b)=>a-b);const gcd=(a,b)=>b?gcd(b,a%b):a;return Object.freeze({products,secondSmallest:products[1],fourthLargest:products[products.length-4],answer:gcd(products[1],products[products.length-4])});}
function netSvg(){const side=50,ox=18,oy=18;const squares=cells.map(([x,y,n])=>`<g><rect x="${ox+x*side}" y="${oy+y*side}" width="${side}" height="${side}"/><text x="${ox+(x+.5)*side}" y="${oy+(y+.55)*side}">${n}</text></g>`).join('');return `<svg class="p53m3-net" viewBox="0 0 236 186" role="img" aria-label="계단 모양 전개도의 윗줄에 2와 6, 가운데 줄에 8과 12, 아랫줄에 10과 4가 있습니다">${squares}<path class="p53m3-outline" d="M18 18 H118 V68 H168 V118 H218 V168 H118 V118 H68 V68 H18 Z"/><path class="p53m3-folds" d="M68 18 V68 H118 V118 H168 V168"/></svg>`;}
// VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 같은 계단 모양 전개도, 면의 수만 다르다(마주 보는 면: 윗줄 첫째↔가운데줄 둘째, 윗줄 둘째↔아랫줄 첫째, 가운데줄 첫째↔아랫줄 둘째). 꼭짓점 곱 여덟 개는 완전 탐색.
function netSvgV(v){const side=50,ox=18,oy=18,cs=[[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]];const squares=cs.map(([x,y],i)=>`<g><rect x="${ox+x*side}" y="${oy+y*side}" width="${side}" height="${side}"/><text x="${ox+(x+.5)*side}" y="${oy+(y+.55)*side}">${v[i]}</text></g>`).join('');return `<svg class="p53m3-net" viewBox="0 0 236 186" role="img" aria-label="계단 모양 전개도의 윗줄에 ${v[0]}와 ${v[1]}, 가운데 줄에 ${v[2]}와 ${v[3]}, 아랫줄에 ${v[4]}와 ${v[5]}가 있습니다">${squares}<path class="p53m3-outline" d="M18 18 H118 V68 H168 V118 H218 V168 H118 V118 H68 V68 H18 Z"/><path class="p53m3-folds" d="M68 18 V68 H118 V118 H168 V168"/></svg>`;}
const euclid=(a,b)=>{const out=[];while(b){const q=Math.floor(a/b),r=a%b;out.push(r?`${a}=${b}${q>1?'×'+q:''}+${r}`:`${a}=${b}×${q}`);[a,b]=[b,r];}return {text:out.join(', '),g:a};};
const variantOf=(v)=>{const opp=[[v[0],v[3]],[v[1],v[4]],[v[2],v[5]]],pr=[];for(const a of opp[0])for(const b of opp[1])for(const c of opp[2])pr.push(a*b*c);pr.sort((a,b)=>a-b);const s2=pr[1],f4=pr[pr.length-4],e=euclid(f4,s2);
return {answer:String(e.g),prompt:`<p>다음 전개도로 정육면체를 만들었을 때, 한 꼭짓점에서 만나는 세 면의 수를 곱하여 나온 수 중에서 둘째 번으로 작은 수와 넷째 번으로 큰 수의 최대공약수를 구하여라.</p>${netSvgV(v)}`,solution:`<p>전개도를 접으면 서로 마주 보는 면의 수는 ${opp.map(p=>p[0]+'와 '+p[1]).join(', ')}입니다. 각 꼭짓점에서는 세 쌍 중 하나씩 만납니다.</p><p>여덟 꼭짓점에서 얻는 곱을 작은 수부터 나열하면 ${pr.join(', ')}입니다. 둘째로 작은 수는 ${s2}, 넷째로 큰 수는 ${f4}입니다.</p><p>${e.text}이므로 최대공약수는 <strong>${e.g}</strong>입니다.</p>`,answerModel:{products:pr,secondSmallest:s2,fourthLargest:f4,answer:e.g}};};
const VARIANTS=Object.freeze([variantOf([4,3,12,5,10,8]),variantOf([8,10,9,11,6,2])]);
function build(pool=0){const q=build0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function build0() {const m=calculate();if(m.answer!==16||m.secondSmallest!==80||m.fourthLargest!==288)throw Error('원본 꼭짓점 곱 검산 실패');const prompt=`<div class="p53m3-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음 전개도로 정육면체를 만들었을 때, 한 꼭짓점에서 만나는 세 면의 수를 곱하여 나온 수 중에서 둘째 번으로 작은 수와 넷째 번으로 큰 수의 최대공약수를 구하여라.</p>${netSvg()}</div>`;const solution=`<div class="p53m3-solution" data-source-answer="${sourceItemId}"><p>전개도를 접으면 서로 마주 보는 면의 수는 2와 12, 6과 10, 8과 4입니다. 각 꼭짓점에서는 세 쌍 중 하나씩 만납니다.</p><p>여덟 꼭짓점에서 얻는 곱을 작은 수부터 나열하면 ${m.products.join(', ')}입니다. 둘째로 작은 수는 ${m.secondSmallest}, 넷째로 큰 수는 ${m.fourthLargest}입니다.</p><p>288=80×3+48, 80=48+32, 48=32+16, 32=16×2이므로 최대공약수는 <strong>16</strong>입니다.</p></div>`;return Object.freeze({prompt,solution,answer:'16',answerVisualRequired:false,answerVisualStatus:'not-required',sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:original-six-numbers`,generationMode:'fixed-verified-pool',verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:49,sourcePrintedPage:53,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'independent-cube-fold-eight-products-and-gcd',questionModel:{cells},answerModel:m});}
function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=='function'||typeof bank.generate!=='function')return false;if(bank.__source52P53M3Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:''):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?(resolves(type)&&[0,1,2].includes(Number(variant))?build(Number(variant)):null):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,'__source52P53M3Installed',{value:true});return true;}
return Object.freeze({sourceItemId,generatorKey,cells,opposite,calculate,netSvg,build,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
