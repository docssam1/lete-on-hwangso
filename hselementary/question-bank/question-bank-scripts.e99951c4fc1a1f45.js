
try {
(function (root, factory) {
  "use strict";

  const exported = factory(root || {});
  if (typeof module !== "undefined" && module.exports) module.exports = exported;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const GENERATOR_KEY = "sourceGrade4AdvancedParallelAngle";
  const SOURCE_IDS = Object.freeze([
    "4-2-u4-e2-exploration",
    "4-2-u4-e2-example-2-3",
    "4-2-u4-e2-example-2-4",
    "4-2-u4-e2-mission-1",
    "4-2-u4-e2-mission-2",
    "4-2-u4-e2-mission-3",
    "4-2-u4-e2-mission-4",
    "4-2-u4-e2-mission-5",
    "4-2-u4-e2-mission-6"
  ]);
  const SOURCE_ID_SET = new Set(SOURCE_IDS);
  const ABILITY_SOURCE_ID = "4-2-quad-2-example-2-1";

  const KINDS = Object.freeze({
    [SOURCE_IDS[0]]: "exploration",
    [SOURCE_IDS[1]]: "example-2-3",
    [SOURCE_IDS[2]]: "example-2-4",
    [SOURCE_IDS[3]]: "mission-1",
    [SOURCE_IDS[4]]: "mission-2",
    [SOURCE_IDS[5]]: "mission-3",
    [SOURCE_IDS[6]]: "mission-4",
    [SOURCE_IDS[7]]: "mission-5",
    [SOURCE_IDS[8]]: "mission-6"
  });

  const POOLS = Object.freeze({
    exploration: Object.freeze([
      { top: 0, bottom: 18, connector: 112, secondConnector: 90 },
      { top: -4, bottom: 16, connector: 108, secondConnector: 90 },
      { top: 3, bottom: 22, connector: 116, secondConnector: 90 }
    ]),
    "example-2-3": Object.freeze([
      { left: -40, bridge: -8, right: 55 },
      { left: -46, bridge: -12, right: 49 },
      { left: -35, bridge: -3, right: 61 }
    ]),
    "example-2-4": Object.freeze([
      { large: 135, small: 24, first: 40 },
      { large: 128, small: 18, first: 38 },
      { large: 142, small: 27, first: 45 }
    ]),
    "mission-1": Object.freeze([
      { first: 46, second: 32, base: 15 },
      { first: 41, second: 35, base: 12 },
      { first: 52, second: 28, base: 18 }
    ]),
    "mission-2": Object.freeze([
      { firstGiven: 65, secondGiven: 128 },
      { firstGiven: 58, secondGiven: 123 },
      { firstGiven: 72, secondGiven: 135 }
    ]),
    "mission-3": Object.freeze([
      { first: 120, second: 110, equal: 50 },
      { first: 115, second: 105, equal: 55 },
      { first: 125, second: 112, equal: 48 }
    ]),
    "mission-4": Object.freeze([
      { left: 55, middle: 65, row: 60, right: 55 },
      { left: 52, middle: 62, row: 64, right: 52 },
      { left: 58, middle: 68, row: 56, right: 58 }
    ]),
    "mission-5": Object.freeze([
      { outer: 72, gap: 22, unused: 40 },
      { outer: 68, gap: 19, unused: 37 },
      { outer: 76, gap: 25, unused: 42 }
    ]),
    "mission-6": Object.freeze([
      { given: 40 },
      { given: 35 },
      { given: 45 }
    ])
  });

  const esc = value => String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;");
  const round = value => Math.round(value * 1000) / 1000;
  const normalize = angle => ((Number(angle) % 360) + 360) % 360;
  const normalizeLine = angle => normalize(angle) % 180;
  const clockwise = (from, to) => normalize(to - from);
  const point = (x, y) => ({ x: Number(x), y: Number(y) });
  const pointAt = (origin, angle, distance) => {
    const radians = normalize(angle) * Math.PI / 180;
    return point(origin.x + Math.cos(radians) * distance, origin.y + Math.sin(radians) * distance);
  };
  const angleOf = (origin, target) => normalize(Math.atan2(target.y - origin.y, target.x - origin.x) * 180 / Math.PI);
  const line = (name, origin, angle) => ({ name, origin: point(origin.x, origin.y), angle: normalize(angle) });
  const linePoint = (modelLine, distance) => pointAt(modelLine.origin, modelLine.angle, distance);
  const intersection = (first, second) => {
    const a = linePoint(first, 1);
    const b = linePoint(second, 1);
    const dax = a.x - first.origin.x;
    const day = a.y - first.origin.y;
    const dbx = b.x - second.origin.x;
    const dby = b.y - second.origin.y;
    const denominator = dax * dby - day * dbx;
    if (Math.abs(denominator) < 1e-9) return null;
    const dx = second.origin.x - first.origin.x;
    const dy = second.origin.y - first.origin.y;
    const t = (dx * dby - dy * dbx) / denominator;
    return point(first.origin.x + t * dax, first.origin.y + t * day);
  };
  const requireIntersection = (first, second, label) => {
    const result = intersection(first, second);
    if (!result || !Number.isFinite(result.x) || !Number.isFinite(result.y)) throw new Error(`${label} 교점을 계산하지 못했습니다.`);
    return result;
  };
  const fmt = value => round(value).toString();
  const attrs = values => Object.entries(values).map(([name, value]) => ` ${name}="${esc(value)}"`).join("");
  const encoded = value => encodeURIComponent(JSON.stringify(value));

  const svgStyle = `<style>
    .source42-pa{font-family:Pretendard,"Malgun Gothic",Arial,sans-serif;overflow:visible}
    .source42-pa .pa-line{fill:none;stroke:#222;stroke-width:1.25;stroke-linecap:round;vector-effect:non-scaling-stroke}
    .source42-pa .pa-line.is-answer{stroke:#222;stroke-width:1.25}
    .source42-pa .pa-guide{fill:none;stroke:#666;stroke-width:1;stroke-dasharray:4 3;vector-effect:non-scaling-stroke}
    .source42-pa .pa-point{fill:#222;stroke:none}
    .source42-pa .pa-arc{fill:none;stroke:#222;stroke-width:1;stroke-linecap:round;vector-effect:non-scaling-stroke}
    .geometry-diagram.source42-pa text{font-family:Pretendard,"Malgun Gothic",Arial,sans-serif;font-size:18px;font-weight:400;letter-spacing:0;fill:#111;stroke:none;text-shadow:none}
    .geometry-diagram.source42-pa .pa-name{font-family:Pretendard,"Malgun Gothic",Arial,sans-serif;font-size:17px;dominant-baseline:middle}
    .source42-pa .pa-value,.source42-pa .pa-target{text-anchor:middle;dominant-baseline:middle}
    .source42-pa .pa-answer-note{text-anchor:middle}
    .source42-pa .pa-parallel{fill:none;stroke:#222;stroke-width:1;stroke-linecap:round;vector-effect:non-scaling-stroke}
    .source42-pa .pa-right{fill:none;stroke:#222;stroke-width:1;vector-effect:non-scaling-stroke}
    .source42-pa .pa-leader{fill:none;stroke:#222;stroke-width:.8;vector-effect:non-scaling-stroke}
  </style>`;

  const svgLine = (modelLine, length = 560, extraClass = "") => {
    const start = linePoint(modelLine, -length / 2);
    const end = linePoint(modelLine, length / 2);
    return `<line class="pa-line${extraClass ? ` ${extraClass}` : ""}" data-line-name="${esc(modelLine.name)}" data-line-angle="${fmt(modelLine.angle)}" x1="${fmt(start.x)}" y1="${fmt(start.y)}" x2="${fmt(end.x)}" y2="${fmt(end.y)}"/>`;
  };
  const svgSegment = (name, start, end, extraClass = "") => `<line class="pa-line${extraClass ? ` ${extraClass}` : ""}" data-line-name="${esc(name)}" data-line-angle="${fmt(angleOf(start, end))}" x1="${fmt(start.x)}" y1="${fmt(start.y)}" x2="${fmt(end.x)}" y2="${fmt(end.y)}"/>`;
  const frameEnds = (modelLine, frame = { left: 55, right: 485, top: 35, bottom: 300 }) => {
    const direction = pointAt(point(0, 0), modelLine.angle, 1);
    let low = -Infinity;
    let high = Infinity;
    for (const [origin, delta, min, max] of [[modelLine.origin.x, direction.x, frame.left, frame.right], [modelLine.origin.y, direction.y, frame.top, frame.bottom]]) {
      if (Math.abs(delta) < 1e-9) {
        if (origin < min || origin > max) throw new Error(`${modelLine.name} 직선이 그림 영역 밖에 있습니다.`);
        continue;
      }
      const a = (min - origin) / delta;
      const b = (max - origin) / delta;
      low = Math.max(low, Math.min(a, b));
      high = Math.min(high, Math.max(a, b));
    }
    if (low >= high) throw new Error(`${modelLine.name} 직선의 표시 구간이 없습니다.`);
    return [linePoint(modelLine, low), linePoint(modelLine, high)];
  };
  const framedLine = (modelLine, label = "", labelEnd = 0, frame = { left: 55, right: 485, top: 35, bottom: 300 }) => {
    const ends = frameEnds(modelLine, frame);
    const end = ends[labelEnd];
    const namePoint = Math.abs(end.y - frame.top) < .01 ? point(end.x, end.y - 18)
      : Math.abs(end.y - frame.bottom) < .01 ? point(end.x, end.y + 18)
        : point(end.x + (Math.abs(end.x - frame.left) < .01 ? -23 : 23), end.y);
    return svgSegment(modelLine.name, ends[0], ends[1]) + (label ? svgText(namePoint, label) : "");
  };
  const svgPoint = position => `<circle class="pa-point" cx="${fmt(position.x)}" cy="${fmt(position.y)}" r="1.5"/>`;
  const svgText = (position, value, className = "pa-name", anchor = "middle") => `<text class="${className}" x="${fmt(position.x)}" y="${fmt(position.y)}" text-anchor="${anchor}">${esc(value)}</text>`;
  const lineLabel = (modelLine, value, distance, dx = 0, dy = 0, anchor = "middle") => {
    const base = linePoint(modelLine, distance);
    return svgText(point(base.x + dx, base.y + dy), value, "pa-name", anchor);
  };
  const pathPoint = position => `${fmt(position.x)} ${fmt(position.y)}`;

  const angleMark = ({ role, vertex, rayA, rayB, label, value, solved, direction = "minor", radius = 22, labelRadius = 43, labelPosition = null, labelClearance = 10 }) => {
    const firstAngle = angleOf(vertex, rayA);
    const secondAngle = angleOf(vertex, rayB);
    const cw = clockwise(firstAngle, secondAngle);
    let sweep = 1;
    let span = cw;
    if (direction === "ccw" || (direction === "minor" && cw > 180)) {
      sweep = 0;
      span = normalize(firstAngle - secondAngle);
    }
    if (direction === "cw") {
      sweep = 1;
      span = cw;
    }
    if (!(span > 0 && span < 180.0001)) throw new Error(`${role}의 표시각 ${span}°가 올바르지 않습니다.`);
    if (Math.abs(span - Number(value)) > 0.01) throw new Error(`${role}의 방향 모델 ${round(span)}°와 값 ${value}°가 다릅니다.`);
    const endAngle = sweep ? firstAngle + span : firstAngle - span;
    const bisectorAngle = sweep ? firstAngle + span / 2 : firstAngle - span / 2;
    const resolvedRadius = Math.max(radius, Math.ceil(11 / (span * Math.PI / 180)));
    const startPoint = pointAt(vertex, firstAngle, resolvedRadius);
    const endPoint = pointAt(vertex, endAngle, resolvedRadius);
    const shownLabel = solved && /^㉠|㉡|㉢|㉣$/.test(label) ? `${value}°` : label;
    const targetLabel = /^㉠|㉡|㉢|㉣$/.test(label);
    const fontSize = 18;
    const estimatedWidth = Array.from(shownLabel).reduce((width, character) => width + fontSize * (/\d/.test(character) ? 0.62 : character === "°" ? 0.55 : 1), 0);
    const halfWidth = estimatedWidth / 2;
    const halfHeight = fontSize * 0.58;
    const projectedHalfSize = [firstAngle, endAngle].map(angle => {
      const radians = angle * Math.PI / 180;
      return halfWidth * Math.abs(Math.sin(radians)) + halfHeight * Math.abs(Math.cos(radians));
    });
    const halfSpanSine = Math.sin(span * Math.PI / 360);
    const collisionFreeLabelRadius = Math.ceil((Math.max(...projectedHalfSize) + labelClearance) / Math.max(halfSpanSine, 0.08));
    const resolvedLabelRadius = Math.max(labelRadius, collisionFreeLabelRadius, resolvedRadius + 12);
    const midpoint = pointAt(vertex, bisectorAngle, resolvedRadius);
    const labelPoint = labelPosition ? point(labelPosition.x, labelPosition.y) : pointAt(vertex, bisectorAngle, resolvedLabelRadius);
    const metadata = {
      "data-angle-role": role,
      "data-angle-value": value,
      "data-angle-vertex": `${fmt(vertex.x)},${fmt(vertex.y)}`,
      "data-angle-ray-a": `${fmt(rayA.x)},${fmt(rayA.y)}`,
      "data-angle-ray-b": `${fmt(rayB.x)},${fmt(rayB.y)}`,
      "data-angle-midpoint": `${fmt(midpoint.x)},${fmt(midpoint.y)}`,
      "data-angle-start": fmt(firstAngle),
      "data-angle-start-direction": fmt(firstAngle),
      "data-angle-span": fmt(span),
      "data-angle-center": `${fmt(vertex.x)},${fmt(vertex.y)}`,
      "data-angle-radius": resolvedRadius,
      "data-angle-label-radius": resolvedLabelRadius,
      "data-angle-label-mode": labelPosition ? "leader" : "bisector",
      "data-angle-sweep": sweep
    };
    const leaderStart = point(labelPoint.x + (midpoint.x > labelPoint.x ? halfWidth + 4 : -halfWidth - 4), labelPoint.y);
    const leader = labelPosition ? `<path class="pa-leader" data-leader-end="${fmt(midpoint.x)},${fmt(midpoint.y)}" d="M ${pathPoint(leaderStart)} Q ${fmt(midpoint.x)} ${fmt(labelPoint.y)} ${pathPoint(midpoint)}"/>` : "";
    return `<g class="pa-angle ${targetLabel ? "is-target" : "is-given"}"${attrs(metadata)}><path class="pa-arc"${attrs(metadata)} d="M ${pathPoint(startPoint)} A ${resolvedRadius} ${resolvedRadius} 0 0 ${sweep} ${pathPoint(endPoint)}"/>${leader}<text class="${targetLabel ? "pa-target" : "pa-value"}" data-angle-label-role="${esc(role)}" x="${fmt(labelPoint.x)}" y="${fmt(labelPoint.y)}">${esc(shownLabel)}</text></g>`;
  };
  const markByAngles = options => angleMark({
    ...options,
    rayA: pointAt(options.vertex, options.start, 50),
    rayB: pointAt(options.vertex, options.direction === "ccw" ? options.start - options.value : options.start + options.value, 50),
    direction: options.direction || "cw"
  });
  const parallelMark = (modelLine, center, index = 1) => {
    const normal = modelLine.angle + 90;
    const along = pointAt(center, modelLine.angle, index === 1 ? -5 : 5);
    const a = pointAt(along, normal, -6);
    const b = pointAt(along, normal, 6);
    const c = pointAt(pointAt(along, modelLine.angle, 7), normal, -6);
    const d = pointAt(pointAt(along, modelLine.angle, 7), normal, 6);
    return `<path class="pa-parallel" d="M ${pathPoint(a)} L ${pathPoint(b)}${index === 2 ? ` M ${pathPoint(c)} L ${pathPoint(d)}` : ""}"/>`;
  };
  const rightMark = (vertex, horizontalAngle = 0, size = 12) => {
    const a = pointAt(vertex, horizontalAngle, size);
    const b = pointAt(a, horizontalAngle + 90, size);
    const c = pointAt(vertex, horizontalAngle + 90, size);
    return `<path class="pa-right" d="M ${pathPoint(a)} L ${pathPoint(b)} L ${pathPoint(c)}"/>`;
  };
  const wrapSvg = (kindLabel, sourceItemId, poolIndex, solved, content, model, width = 540, height = 340) => `<svg class="geometry-diagram source42-pa" style="display:block;width:min(${width}px,100%);height:auto;margin:12px auto;overflow:visible" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(`${kindLabel} ${solved ? "정답" : "문제"} 그림`)}" data-phase="${solved ? "answer" : "problem"}" data-source-item="${esc(sourceItemId)}" data-pool-index="${poolIndex}" data-model-kind="${esc(model.kind || kindLabel)}" data-direction-model="${encoded(model)}">${svgStyle}${content}</svg>`;

  const deriveCase = (kind, rawData) => {
    const data = JSON.parse(JSON.stringify(rawData));
    if (kind === "exploration") {
      const upper = clockwise(data.top, data.connector);
      const lower = clockwise(data.connector + 180, data.bottom);
      const secondConnector = data.secondConnector ?? 90;
      const secondUpper = clockwise(data.top, secondConnector);
      const secondLower = clockwise(secondConnector + 180, data.bottom);
      return { ...data, secondConnector, upper, lower, secondUpper, secondLower, firstSum: upper + lower, secondSum: secondUpper + secondLower, answer: "㉠+㉡과 ㉢+㉣은 같습니다." };
    }
    if (kind === "example-2-3") {
      const values = [data.bridge - data.left, 90 + data.left, data.right - data.bridge, 90 - data.right];
      return { ...data, values, sum: values.reduce((sum, value) => sum + value, 0), answer: "180°" };
    }
    if (kind === "example-2-4") {
      const second = data.large - data.small - data.first;
      return { ...data, descending: 180 - data.large, rising: 180 - data.first, steep: 180 - data.first - data.small, second, sum: data.first + second, answer: `${data.large - data.small}°` };
    }
    if (kind === "mission-1") {
      const target = 180 - data.first - data.second;
      return { ...data, connector: data.base + data.first, cross: data.base - data.second, target, answer: `${target}°` };
    }
    if (kind === "mission-2") {
      const firstTarget = data.secondGiven - data.firstGiven;
      const secondTarget = 270 - data.secondGiven;
      const difference = secondTarget - firstTarget;
      return { ...data, firstTarget, secondTarget, difference, answer: `${difference}°` };
    }
    if (kind === "mission-3") {
      const directions = [180 - data.first, 180 - data.second, data.equal, 0, 0];
      return { ...data, directions, candidates: ["라와 마"], answer: "라와 마" };
    }
    if (kind === "mission-4") {
      const directions = {
        row: 0,
        a: 180 - data.row,
        diagonal: 180 - data.row - data.left,
        b: 180 - data.row - data.left + data.middle,
        c: 180 - data.row - data.left + data.right
      };
      const corresponding = [directions.a, directions.b, directions.diagonal, data.right];
      const sum = corresponding.reduce((total, value) => total + value, 0);
      return { ...data, directions, displayed: [data.left, data.middle, data.row, data.right], corresponding, target: directions.c, sum, answer: `${sum}°` };
    }
    if (kind === "mission-5") {
      const target = data.outer - data.gap;
      return { ...data, target, leftInner: target, rightInner: data.outer + data.unused, answer: `${target}°` };
    }
    if (kind === "mission-6") {
      const target = 90 + data.given;
      return { ...data, target, answer: `${target}°` };
    }
    throw new Error(`지원하지 않는 평행선 각 유형입니다: ${kind}`);
  };

  const explorationDiagram = (facts, solved, sourceItemId, poolIndex) => {
    const origin = point(55, 55);
    const top = line("윗선", origin, facts.top);
    const bottom = line("아랫선", origin, facts.bottom);
    const first = line("첫째 선분", linePoint(top, 250), facts.connector);
    const second = line("둘째 선분", linePoint(top, 335), facts.secondConnector);
    const p1 = requireIntersection(top, first, "윗선과 첫째 선분");
    const p2 = requireIntersection(bottom, first, "아랫선과 첫째 선분");
    const p3 = requireIntersection(top, second, "윗선과 둘째 선분");
    const p4 = requireIntersection(bottom, second, "아랫선과 둘째 선분");
    const marks = [
      markByAngles({ role: "circle-1", vertex: p1, start: facts.top, value: facts.upper, label: "㉠", solved: false, radius: 19, labelRadius: 36 }),
      markByAngles({ role: "circle-2", vertex: p2, start: facts.connector + 180, value: facts.lower, label: "㉡", solved: false, radius: 19, labelRadius: 38 }),
      markByAngles({ role: "circle-3", vertex: p3, start: facts.top, value: facts.secondUpper, label: "㉢", solved: false, radius: 19, labelRadius: 36 }),
      markByAngles({ role: "circle-4", vertex: p4, start: facts.secondConnector + 180, value: facts.secondLower, label: "㉣", solved: false, radius: 19, labelRadius: 38 })
    ].join("");
    const answerNote = solved ? svgText(point(270, 286), "두 합은 같습니다.", "pa-answer-note") : "";
    const model = { kind: "exploration", origin, lines: [top, bottom, first, second].map(item => [item.name, item.angle]), values: [facts.upper, facts.lower, facts.secondUpper, facts.secondLower], answer: facts.answer };
    return wrapSvg("두 각의 합 비교", sourceItemId, poolIndex, solved, `${svgSegment(top.name, origin, linePoint(top, 435))}${svgSegment(bottom.name, origin, linePoint(bottom, 465))}${svgSegment(first.name, p1, p2)}${svgSegment(second.name, p3, p4)}${marks}${answerNote}`, model);
  };

  const example23Diagram = (facts, solved, sourceItemId, poolIndex) => {
    const leftParallel = line("가", point(125, 150), 90);
    const rightParallel = line("나", point(415, 150), 90);
    const bridge = line("가로지르는 선", point(270, 104), facts.bridge);
    const leftTop = linePoint(bridge, -48);
    const rightTop = linePoint(bridge, 48);
    const leftSlant = line("왼쪽 빗선", leftTop, facts.left);
    const rightSlant = line("오른쪽 빗선", rightTop, facts.right);
    const leftBottom = requireIntersection(leftParallel, leftSlant, "가와 왼쪽 빗선");
    const rightBottom = requireIntersection(rightParallel, rightSlant, "나와 오른쪽 빗선");
    const [a, b, c, d] = facts.values;
    const marks = [
      markByAngles({ role: "circle-1", vertex: leftTop, start: facts.left + 180, value: a, label: "㉠", solved: false, radius: 17, labelRadius: 34 }),
      markByAngles({ role: "circle-2", vertex: leftBottom, start: 90, value: b, label: "㉡", solved: false, radius: 18, labelRadius: 37 }),
      markByAngles({ role: "circle-3", vertex: rightTop, start: facts.bridge, value: c, label: "㉢", solved: false, radius: 17, labelRadius: 35 }),
      markByAngles({ role: "circle-4", vertex: rightBottom, start: facts.right + 180, value: d, label: "㉣", solved: false, radius: 18, labelRadius: 37 })
    ].join("");
    const guides = solved ? [leftTop, rightTop].map(vertex => `<line class="pa-guide" data-guide-kind="parallel-through-vertex" x1="${fmt(vertex.x)}" y1="${fmt(vertex.y - 45)}" x2="${fmt(vertex.x)}" y2="${fmt(vertex.y + 120)}"/>`).join("") : "";
    const model = { kind: "example-2-3", lines: [["가", 90], ["나", 90], ["가로지르는 선", facts.bridge], ["왼쪽 빗선", facts.left], ["오른쪽 빗선", facts.right]], values: facts.values, sum: facts.sum };
    return wrapSvg("두 평행선에 걸친 네 각", sourceItemId, poolIndex, solved, `${framedLine(leftParallel, "가")}${framedLine(rightParallel, "나")}${framedLine(bridge)}${svgSegment(leftSlant.name, leftTop, pointAt(leftBottom, facts.left + 180, 55))}${svgSegment(rightSlant.name, rightTop, pointAt(rightBottom, facts.right, 55))}${guides}${marks}`, model);
  };

  const example24Diagram = (facts, solved, sourceItemId, poolIndex) => {
    const top = line("가", point(270, 65), 0);
    const bottom = line("나", point(270, 270), 0);
    const descending = line("내려가는 빗선", point(160, 65), facts.descending);
    const risingCross = point(420, 105);
    const rising = line("완만한 빗선", risingCross, facts.rising);
    const steep = line("가파른 빗선", risingCross, facts.steep);
    const topCross = requireIntersection(top, descending, "가와 내려가는 빗선");
    const firstTarget = requireIntersection(bottom, rising, "나와 완만한 빗선");
    const secondTarget = requireIntersection(descending, steep, "두 빗선");
    const marks = [
      markByAngles({ role: "large-given", vertex: topCross, start: facts.descending, value: facts.large, label: `${facts.large}°`, solved, radius: 17, labelRadius: 36 }),
      markByAngles({ role: "small-given", vertex: risingCross, start: facts.steep, value: facts.small, label: `${facts.small}°`, solved, radius: 18, labelRadius: 38, labelPosition: point(438, 145) }),
      markByAngles({ role: "circle-1", vertex: firstTarget, start: facts.rising + 180, value: facts.first, label: "㉠", solved: false, radius: 18, labelRadius: 37, labelClearance: 7 }),
      markByAngles({ role: "circle-2", vertex: secondTarget, start: facts.descending + 180, value: facts.second, label: "㉡", solved: false, radius: 18, labelRadius: 39 })
    ].join("");
    const model = { kind: "example-2-4", lines: [["가", 0], ["나", 0], ["내려가는 빗선", facts.descending], ["완만한 빗선", facts.rising], ["가파른 빗선", facts.steep]], givens: [facts.large, facts.small], targets: [facts.first, facts.second], sum: facts.sum };
    return wrapSvg("평행선과 세 빗선", sourceItemId, poolIndex, solved, `${framedLine(top, "가")}${framedLine(bottom, "나")}${framedLine(descending)}${framedLine(rising)}${framedLine(steep)}${marks}`, model);
  };

  const mission1Diagram = (facts, solved, sourceItemId, poolIndex) => {
    const upper = line("가", point(270, 64), facts.base);
    const lower = line("나", point(270, 232), facts.base);
    const g = linePoint(upper, -92);
    const d = linePoint(upper, 98);
    const steep = line("ㄱㄴㄹㅂ", g, facts.connector);
    const ndLine = line("ㄴㄷ", d, facts.cross);
    const n = requireIntersection(steep, ndLine, "ㄱㄴㄹㅂ와 ㄴㄷ");
    const b = requireIntersection(lower, steep, "나와 ㄱㄴㄹㅂ");
    const r = point(n.x + (b.x - n.x) * 0.34, n.y + (b.y - n.y) * 0.34);
    const mrLine = line("ㅁㄹ", r, facts.cross);
    const m = requireIntersection(lower, mrLine, "나와 ㅁㄹ");
    const marks = [
      markByAngles({ role: "first-given", vertex: g, start: facts.base, value: facts.first, label: `${facts.first}°`, solved, radius: 17, labelRadius: 35, labelClearance: 4 }),
      markByAngles({ role: "second-given", vertex: d, start: facts.cross + 180, value: facts.second, label: `${facts.second}°`, solved, radius: 17, labelRadius: 92, labelClearance: 4 }),
      markByAngles({ role: "target", vertex: r, start: facts.connector, value: facts.target, label: "㉠", solved, radius: 20, labelRadius: 30, labelClearance: 4 })
    ].join("");
    const labels = [
      [pointAt(linePoint(upper, -215), facts.base + 90, 32), "가"],
      [pointAt(linePoint(lower, -250), facts.base - 90, 14), "나"],
      [pointAt(g, facts.base - 90, 24), "ㄱ"], [pointAt(n, facts.connector + 90, 24), "ㄴ"],
      [pointAt(d, facts.base - 90, 24), "ㄷ"], [pointAt(r, facts.connector - 90, 26), "ㄹ"],
      [pointAt(m, facts.base + 90, 25), "ㅁ"], [pointAt(b, facts.base + 90, 25), "ㅂ"]
    ].map(([position, name]) => svgText(position, name)).join("");
    const alongSteep = value => (value.x - g.x) * Math.cos(facts.connector * Math.PI / 180) + (value.y - g.y) * Math.sin(facts.connector * Math.PI / 180);
    const model = {
      kind: "mission-1",
      lines: [["가", facts.base], ["나", facts.base], ["ㄱㄴㄹㅂ", facts.connector], ["ㄴㄷ", facts.cross], ["ㅁㄹ", facts.cross]],
      points: Object.fromEntries(Object.entries({ "ㄱ": g, "ㄴ": n, "ㄷ": d, "ㄹ": r, "ㅁ": m, "ㅂ": b }).map(([name, value]) => [name, [round(value.x), round(value.y)]])),
      pointOrder: [g, n, r, b].map(alongSteep),
      distinctMiddlePoints: Math.hypot(n.x - r.x, n.y - r.y),
      givens: [facts.first, facts.second],
      target: facts.target,
      targetVertex: "ㄹ",
      targetRays: ["ㅂ", "ㅁ"]
    };
    return wrapSvg("평행선과 나란한 선분", sourceItemId, poolIndex, solved, `${svgLine(upper, 430)}${svgLine(lower, 430)}${svgSegment("ㄱㄴㄹㅂ", g, b)}${svgSegment("ㄴㄷ", n, d)}${svgSegment("ㅁㄹ", m, r)}${[g, n, d, r, m, b].map(svgPoint).join("")}${marks}${labels}`, model);
  };

  const mission2Diagram = (facts, solved, sourceItemId, poolIndex) => {
    const upper = line("가", point(270, 80), 0);
    const lower = line("나", point(270, 190), 0);
    const vertical = line("다", point(220, 80), 90);
    const firstSlant = line("첫째 빗선", vertical.origin, facts.firstGiven);
    const center = requireIntersection(firstSlant, lower, "두 빗선과 나");
    const secondSlant = line("둘째 빗선", center, facts.secondGiven);
    const firstTop = requireIntersection(upper, firstSlant, "가와 첫째 빗선");
    const secondTop = requireIntersection(upper, secondSlant, "가와 둘째 빗선");
    const secondTarget = requireIntersection(vertical, secondSlant, "다와 둘째 빗선");
    const marks = [
      markByAngles({ role: "first-given", vertex: firstTop, start: 180, value: facts.firstGiven, label: `${facts.firstGiven}°`, solved, radius: 18, labelRadius: 38 }),
      markByAngles({ role: "second-given", vertex: secondTop, start: 180, value: facts.secondGiven, label: `${facts.secondGiven}°`, solved, radius: 18, labelRadius: 40 }),
      markByAngles({ role: "circle-1", vertex: center, start: facts.firstGiven, value: facts.firstTarget, label: "㉠", solved, radius: 18, labelRadius: 34 }),
      markByAngles({ role: "circle-2", vertex: secondTarget, start: facts.secondGiven, value: facts.secondTarget, label: "㉡", solved, radius: 27, labelRadius: 40, labelClearance: 4 })
    ].join("");
    const model = { kind: "mission-2", lines: [["가", 0], ["나", 0], ["다", 90], ["첫째 빗선", facts.firstGiven], ["둘째 빗선", facts.secondGiven]], intersections: { upperCommon: firstTop, lowerCommon: center, secondTarget }, givens: [facts.firstGiven, facts.secondGiven], targets: [facts.firstTarget, facts.secondTarget], difference: facts.difference };
    const frame = { left: 55, right: 485, top: 35, bottom: 340 };
    return wrapSvg("평행선과 수직선", sourceItemId, poolIndex, solved, `${framedLine(upper, "가", 0, frame)}${framedLine(lower, "나", 0, frame)}${framedLine(vertical, "다", 0, frame)}${framedLine(firstSlant, "", 0, frame)}${framedLine(secondSlant, "", 0, frame)}${rightMark(firstTop)}${marks}`, model, 540, 380);
  };

  const mission3Diagram = (facts, solved, sourceItemId, poolIndex) => {
    const top = line("라", point(270, 90), 0);
    const bottom = line("마", point(270, 215), 0);
    const a = line("가", point(145, 155), 180 - facts.first);
    const b = line("나", point(270, 155), 180 - facts.second);
    const c = line("다", point(365, 155), facts.equal);
    const aBottom = requireIntersection(a, bottom, "가와 마");
    const bBottom = requireIntersection(b, bottom, "나와 마");
    const cTop = requireIntersection(c, top, "다와 라");
    const cBottom = requireIntersection(c, bottom, "다와 마");
    const marks = [
      markByAngles({ role: "first-given", vertex: aBottom, start: a.angle, value: facts.first, label: `${facts.first}°`, solved, radius: 17, labelRadius: 35 }),
      markByAngles({ role: "second-given", vertex: bBottom, start: b.angle, value: facts.second, label: `${facts.second}°`, solved, radius: 17, labelRadius: 36 }),
      markByAngles({ role: "equal-top", vertex: cTop, start: 0, value: facts.equal, label: `${facts.equal}°`, solved, radius: 17, labelRadius: 34 }),
      markByAngles({ role: "equal-bottom", vertex: cBottom, start: 180, value: facts.equal, label: `${facts.equal}°`, solved, radius: 17, labelRadius: 34 })
    ].join("");
    const answerLines = `${framedLine(top, "라", 1)}${framedLine(bottom, "마", 1)}`;
    const model = { kind: "mission-3", lineNames: ["가", "나", "다", "라", "마"], directions: facts.directions, candidates: facts.candidates };
    return wrapSvg("평행한 두 직선 찾기", sourceItemId, poolIndex, solved, `${answerLines}${framedLine(a, "가")}${framedLine(b, "나")}${framedLine(c, "다")}${marks}${solved ? svgText(point(270, 324), "라 ∥ 마", "pa-answer-note") : ""}`, model);
  };

  const mission4Diagram = (facts, solved, sourceItemId, poolIndex) => {
    const directions = facts.directions;
    const row = line("라", point(270, 205), directions.row);
    const diagonal = line("마", point(270, 150), directions.diagonal);
    const a = line("가", point(150, 205), directions.a);
    const b = line("나", point(245, 205), directions.b);
    const c = line("다", point(390, 205), directions.c);
    const aDiagonal = requireIntersection(a, diagonal, "가와 마");
    const bDiagonal = requireIntersection(b, diagonal, "나와 마");
    const aRow = requireIntersection(a, row, "가와 라");
    const cDiagonal = requireIntersection(c, diagonal, "다와 마");
    const target = requireIntersection(c, row, "다와 라");
    const marks = [
      markByAngles({ role: "left-given", vertex: aDiagonal, start: directions.diagonal, value: facts.left, label: `${facts.left}°`, solved, radius: 16, labelRadius: 34 }),
      markByAngles({ role: "middle-given", vertex: bDiagonal, start: directions.diagonal + 180, value: facts.middle, label: `${facts.middle}°`, solved, radius: 16, labelRadius: 34 }),
      markByAngles({ role: "row-given", vertex: aRow, start: directions.a, value: facts.row, label: `${facts.row}°`, solved, radius: 16, labelRadius: 34 }),
      markByAngles({ role: "right-given", vertex: cDiagonal, start: directions.diagonal + 180, value: facts.right, label: `${facts.right}°`, solved, radius: 16, labelRadius: 34 }),
      markByAngles({ role: "circle-1", vertex: target, start: directions.c + 180, value: facts.target, label: "㉠", solved, direction: "ccw", radius: 20, labelRadius: 41 })
    ].join("");
    const model = {
      kind: "mission-4",
      lines: [["가", directions.a], ["나", directions.b], ["다", directions.c], ["라", directions.row], ["마", directions.diagonal]],
      displayedGivens: facts.displayed,
      corresponding: facts.corresponding,
      target: facts.target,
      sum: facts.sum
    };
    const frame = { left: 55, right: 485, top: 35, bottom: 340 };
    return wrapSvg("동위각 네 개의 합", sourceItemId, poolIndex, solved, `${framedLine(row, "라", 1, frame)}${framedLine(diagonal, "마", 1, frame)}${framedLine(a, "가", 0, frame)}${framedLine(b, "나", 0, frame)}${framedLine(c, "다", 0, frame)}${marks}`, model, 540, 380);
  };

  const mission5Diagram = (facts, solved, sourceItemId, poolIndex) => {
    const top = line("가", point(270, 58), 0);
    const bottom = line("나", point(270, 220), 0);
    const leftOuter = line("다", point(185, 58), facts.outer);
    const rightOuter = line("라", point(390, 58), facts.outer);
    const leftJoint = linePoint(leftOuter, 76);
    const rightJoint = linePoint(rightOuter, 72);
    const leftInner = line("왼쪽 안쪽선", leftJoint, facts.leftInner);
    const rightInner = line("오른쪽 안쪽선", rightJoint, facts.rightInner);
    const topLeft = requireIntersection(top, leftOuter, "가와 다");
    const topRight = requireIntersection(top, rightOuter, "가와 라");
    const lowerTarget = requireIntersection(bottom, leftInner, "나와 왼쪽 안쪽선");
    const apex = requireIntersection(leftInner, rightInner, "안쪽 두 선");
    const marks = [
      markByAngles({ role: "outer-given", vertex: topRight, start: 0, value: facts.outer, label: `${facts.outer}°`, solved, radius: 18, labelRadius: 38 }),
      markByAngles({ role: "gap-given", vertex: leftJoint, start: facts.leftInner, value: facts.gap, label: `${facts.gap}°`, solved, radius: 17, labelRadius: 35, labelPosition: point(leftJoint.x - 60, leftJoint.y + 35) }),
      markByAngles({ role: "unused-given", vertex: rightJoint, start: facts.outer, value: facts.unused, label: `${facts.unused}°`, solved, radius: 17, labelRadius: 36, labelPosition: point(rightJoint.x + 70, rightJoint.y + 33) }),
      markByAngles({ role: "target", vertex: lowerTarget, start: 0, value: facts.target, label: "㉠", solved, radius: 20, labelRadius: 40, labelClearance: 4 })
    ].join("");
    const model = { kind: "mission-5", lines: [["가", 0], ["나", 0], ["다", facts.outer], ["라", facts.outer], ["왼쪽 안쪽선", facts.leftInner], ["오른쪽 안쪽선", facts.rightInner]], givens: [facts.outer, facts.gap, facts.unused], target: facts.target, targetIntersection: "나-왼쪽 안쪽선", apex: [round(apex.x), round(apex.y)] };
    const frame = { left: 55, right: 485, top: 35, bottom: 330 };
    return wrapSvg("두 쌍의 평행선", sourceItemId, poolIndex, solved, `${framedLine(top, "가", 0, frame)}${framedLine(bottom, "나", 0, frame)}${framedLine(leftOuter, "다", 0, frame)}${framedLine(rightOuter, "라", 0, frame)}${svgSegment(leftInner.name, leftJoint, apex)}${svgSegment(rightInner.name, rightJoint, apex)}${marks}`, model, 540, 360);
  };

  const mission6Diagram = (facts, solved, sourceItemId, poolIndex) => {
    const horizontal = line("가", point(270, 98), 0);
    const vertical = line("나", point(188, 155), 90);
    const upperSlant = line("라", point(350, 98), facts.given);
    const lowerCross = point(188, 222);
    const lowerSlant = line("다", lowerCross, facts.given);
    const upperCross = requireIntersection(horizontal, upperSlant, "가와 라");
    const perpendicular = requireIntersection(horizontal, vertical, "가와 나");
    const marks = [
      markByAngles({ role: "given", vertex: upperCross, start: 0, value: facts.given, label: `${facts.given}°`, solved, radius: 18, labelRadius: 37 }),
      markByAngles({ role: "target", vertex: lowerCross, start: 90, value: facts.target, label: "㉠", solved, radius: 21, labelRadius: 43 })
    ].join("");
    const model = { kind: "mission-6", lines: [["가", 0], ["나", 90], ["다", facts.given], ["라", facts.given]], perpendicular: ["가", "나"], parallel: ["다", "라"], given: facts.given, target: facts.target };
    const lowerStart = linePoint(lowerSlant, -90);
    return wrapSvg("수직선과 평행한 빗선", sourceItemId, poolIndex, solved, `${framedLine(horizontal, "가")}${framedLine(vertical, "나")}${framedLine(upperSlant, "라")}${svgSegment(lowerSlant.name, lowerStart, linePoint(lowerSlant, 120))}${svgText(pointAt(lowerStart, facts.given - 90, 23), "다")}${rightMark(perpendicular)}${marks}`, model);
  };

  const diagrams = Object.freeze({
    exploration: explorationDiagram,
    "example-2-3": example23Diagram,
    "example-2-4": example24Diagram,
    "mission-1": mission1Diagram,
    "mission-2": mission2Diagram,
    "mission-3": mission3Diagram,
    "mission-4": mission4Diagram,
    "mission-5": mission5Diagram,
    "mission-6": mission6Diagram
  });

  const promptFor = (kind, facts) => {
    if (kind === "exploration") return "그림에서 ㉠과 ㉡의 크기의 합과 ㉢과 ㉣의 크기의 합을 비교하세요.";
    if (kind === "example-2-3") return "그림에서 직선 가와 나는 서로 평행합니다. ㉠+㉡+㉢+㉣을 구하세요.";
    if (kind === "example-2-4") return `그림에서 직선 가와 나는 서로 평행합니다. ㉠과 ㉡의 크기의 합을 구하세요.`;
    if (kind === "mission-1") return "그림에서 직선 가와 나, 선분 ㄴㄷ과 선분 ㅁㄹ은 각각 서로 평행합니다. ㉠의 크기를 구하세요.";
    if (kind === "mission-2") return "그림에서 직선 가와 나는 서로 평행하고 직선 가와 다는 서로 수직입니다. ㉠과 ㉡의 크기의 차를 구하세요.";
    if (kind === "mission-3") return "그림에서 평행한 두 직선을 찾아 쓰세요.";
    if (kind === "mission-4") return "그림에서 각 ㉠의 동위각들을 모두 더하면 몇 도인지 구하세요.";
    if (kind === "mission-5") return "그림에서 직선 가와 나, 직선 다와 라는 각각 서로 평행합니다. ㉠의 크기를 구하세요.";
    if (kind === "mission-6") return "그림에서 직선 가와 나는 서로 수직이고, 직선 다와 라는 서로 평행합니다. ㉠의 크기를 구하세요.";
    throw new Error(`문장을 만들 수 없는 유형입니다: ${kind}`);
  };

  const solutionFor = (kind, facts) => {
    if (kind === "exploration") return `두 삼각형은 왼쪽 꼭짓점의 각을 함께 사용합니다. 나머지 두 내각의 합이 같으므로, 이 내각들과 각각 한 평각을 이루는 표시된 두 각의 합도 같습니다. <span class="math-inline-expression">㉠+㉡=㉢+㉣</span>`;
    if (kind === "example-2-3") return `꺾인 두 꼭짓점을 지나고 직선 가와 평행한 보조선을 그었습니다. 엇각을 이용해 ㉡과 ㉣을 옮기면, ㉠+㉡과 ㉢+㉣은 두 평행선 안쪽에서 가로지르는 선의 같은 쪽에 있는 두 각이 됩니다. 따라서 <span class="math-inline-expression">㉠+㉡+㉢+㉣=180°</span>입니다.`;
    if (kind === "example-2-4") return `평행선의 엇각과 삼각형의 세 각의 합을 이용하면, 주어진 ${facts.large}°는 ㉠, ㉡, ${facts.small}°의 합과 같습니다. 따라서 <span class="math-inline-expression">㉠+㉡=${facts.large}°-${facts.small}°=${facts.sum}°</span>입니다.`;
    if (kind === "mission-1") return `삼각형 ㄱㄴㄷ의 세 각의 합은 180°이므로 각 ㄱㄴㄷ은 <span class="math-inline-expression">180°-${facts.first}°-${facts.second}°=${facts.target}°</span>입니다. ㄴㄷ과 ㅁㄹ이 평행하므로 각 ㅁㄹㅂ은 각 ㄱㄴㄷ과 엇각으로 같습니다.`;
    if (kind === "mission-2") return `맞꼭지각과 엇각을 이용하면 <span class="math-inline-expression">㉠=${facts.secondGiven}°-${facts.firstGiven}°=${facts.firstTarget}°</span>, <span class="math-inline-expression">㉡=270°-${facts.secondGiven}°=${facts.secondTarget}°</span>입니다. <span class="math-inline-expression">${facts.secondTarget}°-${facts.firstTarget}°=${facts.difference}°</span>`;
    if (kind === "mission-3") return `직선 다가 두 직선을 가로지를 때 표시된 두 엇각이 모두 ${facts.equal}°로 같습니다. 따라서 평행한 두 직선은 라와 마입니다.`;
    if (kind === "mission-4") return `동위각은 각각 ${facts.corresponding.join("°, ")}°입니다. <span class="math-inline-expression">${facts.corresponding.join("°+")}°=${facts.sum}°</span>`;
    if (kind === "mission-5") return `평행선의 엇각을 이용하면 <span class="math-inline-expression">${facts.outer}°-${facts.gap}°=${facts.target}°</span>`;
    if (kind === "mission-6") return `수직인 두 직선과 동위각을 이용하면 <span class="math-inline-expression">90°+${facts.given}°=${facts.target}°</span>`;
    throw new Error(`풀이를 만들 수 없는 유형입니다: ${kind}`);
  };

  const difficultyEvidenceFor = kind => {
    if (kind !== "mission-1") return { sourceTier: "심화", sourceStructurePreserved: true };
    return {
      sourceTier: "심화",
      sourceTask: "Mission 1",
      sourceStructurePreserved: true,
      requiredParallelPairs: [["가", "나"], ["ㄴㄷ", "ㅁㄹ"]],
      givenAngleCount: 2,
      reasoningSteps: ["두 주어진 각으로 나머지 각을 구하기", "평행 관계를 이용해 목표각으로 옮기기"],
      numericChangeOnly: false
    };
  };

  const buildGenerated = (sourceItemId, poolIndex) => {
    const kind = KINDS[sourceItemId];
    if (!kind) throw new Error(`등록되지 않은 평행선 각 원문 ID입니다: ${sourceItemId}`);
    const pool = POOLS[kind];
    if (!pool || pool.length !== 3) throw new Error(`${sourceItemId}의 검증 풀이 정확히 3개가 아닙니다.`);
    const data = pool[poolIndex];
    const facts = deriveCase(kind, data);
    const problemDiagram = diagrams[kind](facts, false, sourceItemId, poolIndex);
    const answerDiagram = diagrams[kind](facts, true, sourceItemId, poolIndex);
    const difficultyEvidence = difficultyEvidenceFor(kind);
    const evidenceModel = {
      sourceItemId,
      kind,
      poolIndex,
      data,
      facts,
      answer: facts.answer,
      uniqueAnswerCount: 1,
      difficultyEvidence
    };
    const evidence = `<span hidden data-source-item="${esc(sourceItemId)}" data-pool-index="${poolIndex}" data-answer-contract="single" data-unique-answer-count="1" data-geometry-model="${encoded(evidenceModel)}"></span>`;
    return {
      prompt: `${promptFor(kind, facts)}${problemDiagram}${evidence}`,
      answer: facts.answer,
      solution: solutionFor(kind, facts),
      answerVisual: `<div class="verified-answer-diagram source42-parallel-angle-answer" data-answer-source="${esc(sourceItemId)}" data-verified-pool-index="${poolIndex}">${answerDiagram}</div>`,
      generationMode: "fixed-verified-pool",
      verifiedPoolIndex: poolIndex,
      verifiedVariantCount: 3,
      sourceItemId,
      generator: GENERATOR_KEY,
      variantProvenance: poolIndex === 0 ? "source-values" : "source-structure-variant",
      answerCandidateCount: 1,
      answerVisualRequired: true,
      answerVisualStatus: "verified",
      difficultyDesign: "source-structure",
      difficultyEvidence
    };
  };

  const allTypes = curriculum => (curriculum?.semesters || [])
    .flatMap(semester => semester.units || [])
    .flatMap(unit => unit.subunits || [])
    .flatMap(subunit => subunit.types || []);

  const markReady = targetRoot => {
    const matches = allTypes(targetRoot.HSE_CURRICULUM).filter(type => SOURCE_ID_SET.has(type.sourceItemId));
    matches.forEach(type => Object.assign(type, {
      generatorKey: GENERATOR_KEY,
      reviewLocked: false,
      reviewReason: "",
      generationMode: "fixed-verified-pool",
      verifiedVariantTarget: 3,
      verifiedVariantCount: 3,
      verifiedVariantProvenance: ["source-values", "source-structure-variant", "source-structure-variant"],
      answerVisualRequired: true,
      answerVisualStatus: "verified",
      status: "verified"
    }));
    return matches;
  };

  const install = targetRoot => {
    const api = targetRoot?.HSE_GENERATORS;
    if (!api || typeof api.generate !== "function" || typeof api.generatorKey !== "function") return false;
    if (api.__sourceGrade4AdvancedParallelAngleInstalled) {
      markReady(targetRoot);
      return true;
    }
    const originalGeneratorKey = api.generatorKey.bind(api);
    const originalGenerate = api.generate.bind(api);
    api.generatorKey = type => SOURCE_ID_SET.has(type?.sourceItemId) || type?.generatorKey === GENERATOR_KEY
      ? GENERATOR_KEY
      : originalGeneratorKey(type);
    api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
      if (!SOURCE_ID_SET.has(type?.sourceItemId) && type?.generatorKey !== GENERATOR_KEY) {
        return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
      }
      if (!SOURCE_ID_SET.has(type?.sourceItemId)) throw new Error(`허용되지 않은 ${GENERATOR_KEY} 원문 ID입니다: ${type?.sourceItemId || "없음"}`);
      const requestedVariant = Number.isInteger(variant) ? variant : Number.isInteger(type?.variant) ? type.variant : 0;
      const poolIndex = ((requestedVariant % 3) + 3) % 3;
      return buildGenerated(type.sourceItemId, poolIndex);
    };
    Object.defineProperty(api, "__sourceGrade4AdvancedParallelAngleInstalled", { value: true, configurable: false });
    markReady(targetRoot);
    return true;
  };

  const exported = Object.freeze({
    GEOMETRY: Object.freeze({ esc, fmt, attrs, encoded, requireIntersection, svgStyle, svgLine, svgSegment, framedLine, svgPoint, svgText, lineLabel, angleMark, markByAngles, parallelMark, rightMark, wrapSvg }),
    GENERATOR_KEY,
    SOURCE_IDS,
    ABILITY_SOURCE_ID,
    POOLS,
    normalize,
    normalizeLine,
    clockwise,
    point,
    pointAt,
    angleOf,
    line,
    intersection,
    deriveCase,
    buildGenerated,
    markReady,
    install
  });
  root.HSE_SOURCE_42_PARALLEL_ANGLE = exported;
  install(root);
  return exported;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const base = root.HSE_SOURCE_42_PARALLEL_ANGLE;
  if (!base?.GEOMETRY) throw new Error("평행선 좌표 렌더러를 먼저 불러와야 합니다.");
  const { point, pointAt, angleOf, line, normalize } = base;
  const { esc, encoded, requireIntersection, svgSegment, svgText, angleMark, rightMark, wrapSvg } = base.GEOMETRY;
  const GENERATOR_KEY = "sourceGrade4AdvancedParallelAngleChainOne";
  const POOLS = Object.freeze({
    exploration: [{ apex: 70, bottom: 38 }, { apex: 64, bottom: 34 }, { apex: 76, bottom: 42 }],
    "example-3-1": [{ top: 15, bend: 50, bottom: 45, middle: 30 }, { top: 18, bend: 58, bottom: 32, middle: 34 }, { top: 22, bend: 64, bottom: 35, middle: 28 }],
    "example-3-2": [{ exterior: 162, bottom: 37, middle: 105 }, { exterior: 156, bottom: 42, middle: 110 }, { exterior: 168, bottom: 34, middle: 100 }],
    "example-3-3": [{ top: 20, bend: 60, aux: 120 }, { top: 24, bend: 68, aux: 116 }, { top: 18, bend: 64, aux: 124 }],
    "example-3-4": [{ given: 70 }, { given: 64 }, { given: 68 }],
    "mission-1": [{ top: 40, internal: 100, bottom: 30 }, { top: 35, internal: 105, bottom: 28 }, { top: 46, internal: 112, bottom: 34 }],
    "mission-2": [{ top: 22, bend: 32 }, { top: 18, bend: 35 }, { top: 26, bend: 28 }],
    "mission-3": [{ top: 42, bottomLeft: 32, bottomRight: 35 }, { top: 38, bottomLeft: 28, bottomRight: 40 }, { top: 47, bottomLeft: 36, bottomRight: 31 }],
    "mission-4": [{ top: 36, bottom: 54, ratio: 4 }, { top: 41, bottom: 59, ratio: 4 }, { top: 34, bottom: 51, ratio: 4 }],
    "mission-5": [{ given: 60 }, { given: 55 }, { given: 65 }],
    "mission-6": [{ upper: 95, exterior: 80 }, { upper: 100, exterior: 75 }, { upper: 88, exterior: 82 }]
  });
  const SOURCE_IDS = Object.freeze(Object.keys(POOLS).map(kind => `4-2-u4-e3-${kind}`));
  const SOURCE_ID_SET = new Set(SOURCE_IDS);
  const kindOf = id => id.replace("4-2-u4-e3-", "");
  const deriveCase = (kind, data) => {
    let target;
    let targets;
    switch (kind) {
      case "exploration": target = data.apex + 90 - data.bottom; break;
      case "example-3-1": targets = [data.bend - data.top + data.middle, data.bottom + data.middle]; target = Math.abs(targets[0] - targets[1]); break;
      case "example-3-2": targets = [360 - data.exterior - data.middle, data.middle + data.bottom]; target = targets[0] + targets[1]; break;
      case "example-3-3": target = data.aux - data.bend - data.top; break;
      case "example-3-4": target = data.given - 45; break;
      case "mission-1": target = data.internal - data.bottom - data.top; break;
      case "mission-2": target = 90 - data.top - data.bend; break;
      case "mission-3": targets = [data.top + data.bottomRight, data.bottomLeft + data.bottomRight]; target = targets[0] + targets[1]; break;
      case "mission-4": target = (data.top + data.bottom) / (data.ratio + 1); break;
      case "mission-5": target = 2 * data.given; break;
      case "mission-6": target = data.upper + 90 - data.exterior; break;
      default: throw new Error(`알 수 없는 평행선 원문: ${kind}`);
    }
    return { ...data, target, targets, answer: `${target}°` };
  };

  const atY = (origin, direction, y) => requireIntersection(line("ray", origin, direction), line("horizontal", point(0, y), 0), "가로선");
  const cross = (a, da, b, db) => requireIntersection(line("first", a, da), line("second", b, db), "선분");
  const near = (p, dx, dy) => point(p.x + dx, p.y + dy);

  function draw(kind, data, sourceItemId, poolIndex, solved) {
    const facts = deriveCase(kind, data);
    const points = {};
    const segments = [];
    const angles = [];
    const relations = [];
    let content = "";
    let width = 560;
    let height = 390;
    const set = (id, p) => { points[id] = p; return p; };
    const seg = (id, a, b) => { segments.push({ id, a, b }); content += svgSegment(id, a, b); };
    const name = (p, label, dx = 0, dy = 0) => { content += svgText(near(p, dx, dy), label); };
    const horizontals = (upper, lower, labels = ["가", "나"]) => {
      seg("upper", point(55, upper), point(505, upper));
      seg("lower", point(55, lower), point(505, lower));
      name(point(31, upper), labels[0]); name(point(31, lower), labels[1]);
      relations.push({ kind: "parallel", segments: ["upper", "lower"] });
    };
    // 2026-11-24: 각도 글자가 그 각의 두 변이 아닌 다른 선분(정사각형 변 등)에 닿으면 이등분선을 따라 조금씩 밀어낸다.
    const labelBox = html => {
      const match = html.match(/<text class="pa-(?:target|value)"[^>]* x="([-\d.]+)" y="([-\d.]+)">([^<]*)<\/text>/);
      if (!match) return null;
      const width = Array.from(match[3]).reduce((sum, character) => sum + 18 * (/\d/.test(character) ? 0.62 : character === "°" ? 0.55 : 1), 0);
      return { x: Number(match[1]), y: Number(match[2]), hw: width / 2 + 6, hh: 18 * 0.58 + 6 };
    };
    const segmentHitsBox = (a, b, box) => {
      let t0 = 0, t1 = 1;
      const dx = b.x - a.x, dy = b.y - a.y;
      for (const [p, q] of [[-dx, a.x - (box.x - box.hw)], [dx, (box.x + box.hw) - a.x], [-dy, a.y - (box.y - box.hh)], [dy, (box.y + box.hh) - a.y]]) {
        if (p === 0) { if (q < 0) return false; continue; }
        const r = q / p;
        if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
      }
      return true;
    };
    const mark = (role, vertex, rayA, rayB, value, target = false, extra = {}) => {
      angles.push({ role, vertex, rayA, rayB, value, target });
      const radius = Math.max(28, Math.ceil(26 / (value * Math.PI / 180)));
      const draw = labelRadius => angleMark({ role, vertex, rayA, rayB, value, label: target ? (role === "target-b" ? "㉡" : "㉠") : `${value}°`, solved, radius, labelRadius, ...extra });
      const clear = html => {
        const box = labelBox(html);
        return !box || !segments.some(item => segmentHitsBox(item.a, item.b, box));
      };
      const labelRadius = Math.max(64, radius + 36);
      let html = draw(labelRadius);
      // 문제(㉠)와 풀이(수치) 글자 모두 같은 자리를 쓰므로, 더 넓은 풀이 글자 기준으로 비어 있는지 본다.
      const widest = options => angleMark({ role, vertex, rayA, rayB, value, label: `${value}°`, solved: true, radius, labelRadius, ...extra, ...options });
      if (!extra.labelPosition && !(clear(html) && clear(widest({})))) {
        // 이등분선 자리가 다른 선분에 닿으면, 호의 가운데에서 가까운 빈자리에 글자를 두고 지시선으로 잇는다.
        const mid = (html.match(/data-angle-midpoint="([-\d.]+),([-\d.]+)"/) || []).slice(1).map(Number);
        const inside = box => box.x - box.hw >= 0 && box.x + box.hw <= width && box.y - box.hh >= 0 && box.y + box.hh <= height;
        let chosen = null;
        if (mid.length === 2) for (const distance of [44, 56, 70, 86]) {
          for (const degrees of [-90, -60, -120, -30, -150, 0, 180, 30, 150, 60, 120, 90]) {
            const candidate = point(mid[0] + distance * Math.cos(degrees * Math.PI / 180), mid[1] + distance * Math.sin(degrees * Math.PI / 180));
            const trial = widest({ labelPosition: candidate });
            const box = labelBox(trial);
            // 꼭짓점 이름(ㄱ, ㄴ …)이 놓이는 꼭짓점 가까이와 이미 그린 글자 자리는 피한다.
            const nearVertex = box && Object.values(points).some(p => Math.abs(p.x - box.x) < box.hw + 22 && Math.abs(p.y - box.y) < box.hh + 22);
            const nearText = box && [...content.matchAll(/<text[^>]* x="([-\d.]+)" y="([-\d.]+)"/g)].some(m => Math.abs(Number(m[1]) - box.x) < box.hw + 14 && Math.abs(Number(m[2]) - box.y) < box.hh + 10);
            if (box && inside(box) && clear(trial) && !nearVertex && !nearText) { chosen = candidate; break; }
          }
          if (chosen) break;
        }
        if (chosen) html = angleMark({ role, vertex, rayA, rayB, value, label: target ? (role === "target-b" ? "㉡" : "㉠") : `${value}°`, solved, radius, labelRadius, ...extra, labelPosition: chosen });
      }
      content += html;
    };
    const right = (vertex, direction, owners) => { content += rightMark(vertex, direction, 13); relations.push({ kind: "perpendicular", owners, vertex, direction }); };

    if (kind === "exploration") {
      const O = set("O", point(270, 318));
      const S = set("S", pointAt(O, 180 + data.bottom, 140));
      const A = set("A", pointAt(S, data.bottom - 90, 235));
      const upperY = 130;
      const B = set("B", atY(S, data.bottom - 90, upperY));
      const C = set("C", atY(A, data.bottom + 90 - data.apex, upperY));
      horizontals(upperY, O.y, ["ㄱ", "ㄷ"]);
      name(point(526, upperY), "ㄴ"); name(point(526, O.y), "ㄹ");
      seg("AS", A, S); seg("AC", A, C); seg("SO", S, O);
      mark("apex", A, S, C, data.apex);
      mark("bottom", O, pointAt(O, 180, 100), S, data.bottom);
      mark("target", C, pointAt(C, 0, 100), A, facts.target, true);
      right(S, angleOf(S, A), ["AS", "SO"]);
      name(A, "ㅁ", 0, -19); name(B, "ㅂ", -20, -18); name(C, "ㅈ", 0, 21); name(S, "ㅅ", -22, 0); name(O, "ㅇ", 0, 23);
    } else if (kind === "example-3-1") {
      const A = set("A", point(105, 45));
      const B = set("B", pointAt(A, data.top, 275));
      const C = set("C", pointAt(B, 180 - (data.bend - data.top), 165));
      const D = set("D", pointAt(C, data.middle, 135));
      const E = set("E", pointAt(D, 180 - data.bottom, 105));
      height = Math.max(390, E.y + 45);
      horizontals(A.y, E.y);
      seg("AB", A, B); seg("BC", B, C); seg("CD", C, D); seg("DE", D, E);
      mark("top", A, pointAt(A, 0, 100), B, data.top);
      mark("bend", B, A, C, data.bend);
      mark("target-a", C, B, D, facts.targets[0], true);
      mark("target-b", D, C, E, facts.targets[1], true);
      mark("bottom", E, D, pointAt(E, 0, 100), data.bottom);
    } else if (kind === "example-3-2") {
      const acute = 180 - data.exterior;
      const A = set("A", point(150, 90));
      const B = set("B", pointAt(A, acute, 250));
      const C = set("C", pointAt(B, data.middle, 125));
      const D = set("D", pointAt(C, 180 - data.bottom, 90));
      height = Math.max(390, D.y + 60);
      horizontals(A.y, D.y);
      seg("AB", pointAt(A, acute + 180, 65), B); seg("BC", B, C); seg("CD", C, pointAt(D, 180 - data.bottom, 38));
      mark("exterior", A, pointAt(A, 0, 100), pointAt(A, acute + 180, 100), data.exterior);
      mark("target-a", B, A, C, facts.targets[0], true);
      mark("target-b", C, B, D, facts.targets[1], true);
      mark("bottom", D, C, pointAt(D, 0, 100), data.bottom);
    } else if (kind === "example-3-3") {
      const A = set("A", point(105, 150));
      const T = set("T", pointAt(A, -data.top, 160));
      const B = set("B", cross(T, 180 - data.top - data.bend, A, facts.target));
      const P = set("P", atY(A, -data.top, 65));
      const Q = set("Q", atY(A, facts.target, B.y + 55));
      height = Q.y + 80;
      horizontals(P.y, Q.y);
      seg("AP", A, pointAt(P, -data.top, 80)); seg("AQ", A, pointAt(Q, facts.target, 60)); seg("TB", T, B);
      mark("top", P, pointAt(P, 0, 100), pointAt(P, -data.top, 100), data.top);
      mark("bend", T, A, B, data.bend);
      mark("aux", B, T, Q, data.aux);
      mark("target", Q, pointAt(Q, 0, 100), pointAt(Q, facts.target, 100), facts.target, true);
    } else if (kind === "example-3-4") {
      const D = set("D", point(250, 300));
      const N = set("N", pointAt(D, 180 + data.given, 125));
      const G = set("G", pointAt(N, data.given - 90, 125));
      const R = set("R", pointAt(G, data.given, 125));
      const P = set("P", atY(N, facts.target, G.y));
      const Q = set("Q", atY(N, facts.target, D.y));
      seg("upper", point(30, G.y), point(545, G.y));
      seg("lower", point(30, D.y), point(545, D.y));
      name(point(10, G.y), "가"); name(point(10, D.y), "나");
      relations.push({ kind: "parallel", segments: ["upper", "lower"] });
      seg("GN", G, N); seg("ND", N, D); seg("DR", D, R); seg("RG", R, G); seg("PQ", P, Q);
      relations.push({ kind: "square", vertices: [G, N, D, R] });
      mark("given", D, pointAt(D, 180, 100), N, data.given);
      mark("target", P, pointAt(P, 0, 100), Q, facts.target, true);
      name(G, "ㄱ", 0, -22); name(N, "ㄴ", -25, 19); name(D, "ㄷ", 0, 24); name(R, "ㄹ", 27, -18);
    } else if (kind === "mission-1") {
      const A = set("A", point(155, 65));
      const P = set("P", pointAt(A, data.top, 100));
      const K = set("K", pointAt(P, data.top, 155));
      const Q = set("Q", cross(P, data.internal - data.bottom, K, 180 - data.bottom));
      const D = set("D", pointAt(Q, 180 - data.bottom, 95));
      height = Math.max(390, D.y + 55);
      horizontals(A.y, D.y);
      seg("AK", pointAt(A, data.top + 180, 48), K); seg("KD", K, pointAt(D, 180 - data.bottom, 45)); seg("PQ", P, Q);
      mark("top", A, pointAt(A, 180, 100), pointAt(A, data.top + 180, 100), data.top);
      mark("internal", Q, P, D, data.internal);
      mark("bottom", D, pointAt(D, 180, 100), pointAt(D, 180 - data.bottom, 100), data.bottom);
      mark("target", P, K, Q, facts.target, true);
    } else if (kind === "mission-2") {
      const T = set("T", point(370, 60));
      const P = set("P", pointAt(T, 180 - data.top, 140));
      const M = set("M", pointAt(P, 180 - data.top - data.bend, 135));
      const B = set("B", pointAt(M, facts.target, 200));
      height = Math.max(390, B.y + 55);
      horizontals(T.y, B.y);
      seg("TP", T, pointAt(P, 180 - data.top, 70)); seg("PM", P, M); seg("MB", M, B);
      mark("top", T, pointAt(T, 180, 100), P, data.top);
      mark("bend", P, pointAt(P, 180 - data.top, 100), M, data.bend);
      right(M, angleOf(M, P), ["PM", "MB"]);
      mark("target", B, pointAt(B, 180, 100), M, facts.target, true);
    } else if (kind === "mission-3") {
      const A = set("A", point(300, 60));
      const P = set("P", pointAt(A, 180 - data.top, 150));
      const B = set("B", atY(P, data.bottomRight, 320));
      const C = set("C", point(135, 320));
      const Q = set("Q", cross(P, data.bottomRight, C, -data.bottomLeft));
      horizontals(A.y, B.y);
      seg("AP", A, P); seg("PB", P, B); seg("CQ", C, Q);
      mark("top", A, pointAt(A, 180, 100), P, data.top);
      mark("bottom-left", C, Q, pointAt(C, 0, 100), data.bottomLeft);
      mark("bottom-right", B, pointAt(B, 180, 100), P, data.bottomRight);
      mark("target-a", P, A, Q, facts.targets[0], true);
      mark("target-b", Q, P, C, facts.targets[1], true);
    } else if (kind === "mission-4") {
      const G = set("G", point(165, 60));
      const N = set("N", pointAt(G, data.top, 195));
      const R = set("R", atY(N, 180 - data.bottom, 325));
      const D = set("D", atY(N, 180 - data.bottom + facts.target, 325));
      horizontals(G.y, R.y);
      seg("GN", G, N); seg("ND", N, D); seg("NR", N, R);
      mark("top", G, pointAt(G, 0, 100), N, data.top);
      mark("bottom", R, N, pointAt(R, 0, 100), data.bottom);
      mark("target", N, D, R, facts.target, true);
      name(G, "ㄱ", 0, -23); name(N, "ㄴ", 23, 0); name(D, "ㄷ", 0, 24); name(R, "ㄹ", 0, 24);
    } else if (kind === "mission-5") {
      const G = set("G", point(170, 70));
      const B = set("B", point(350, 70));
      const M = set("M", pointAt(B, data.given, 130));
      const R = set("R", pointAt(M, 180 - data.given, 130));
      const D = set("D", point(R.x - 180, R.y));
      const N = set("N", pointAt(G, 180 - data.given, 130));
      seg("GB", point(65, G.y), point(505, G.y)); seg("DR", point(65, D.y), point(505, D.y));
      seg("GN", G, N); seg("ND", N, D); seg("BM", B, M); seg("MR", M, R);
      relations.push({ kind: "parallel", segments: ["GB", "DR"] }, { kind: "parallel", segments: ["GN", "MR"] }, { kind: "parallel", segments: ["ND", "BM"] });
      mark("top", B, pointAt(B, 0, 100), M, data.given);
      mark("bottom", R, M, pointAt(R, 0, 100), data.given);
      mark("target", N, G, D, facts.target, true);
      name(G, "ㄱ", 0, -22); name(B, "ㅂ", 0, -22); name(M, "ㅁ", 24, 0); name(R, "ㄹ", 0, 25); name(D, "ㄷ", 0, 25); name(N, "ㄴ", -24, 0);
    } else if (kind === "mission-6") {
      const L = set("L", point(360, 295));
      const M = set("M", pointAt(L, -data.exterior, 200));
      const G = set("G", pointAt(M, 270 - data.exterior, 200));
      const N = set("N", atY(G, 90 - data.exterior + data.upper, 205));
      const D = set("D", point(260, 350));
      const B = set("B", point(65, N.y));
      const S = set("S", point(490, L.y));
      seg("GN", G, N); seg("ND", N, D); seg("DL", D, L); seg("LM", L, M); seg("MG", M, G); seg("BN", B, N); seg("LS", L, S);
      relations.push({ kind: "parallel", segments: ["BN", "LS"] });
      right(M, angleOf(M, L), ["LM", "MG"]);
      mark("upper", G, M, N, data.upper);
      mark("exterior", L, M, S, data.exterior);
      mark("target", N, B, G, facts.target, true);
      name(G, "ㄱ", -3, -22); name(N, "ㄴ", -13, 23); name(D, "ㄷ", 0, 24); name(L, "ㄹ", 5, 23); name(M, "ㅁ", 23, -6); name(B, "ㅂ", -20, 0); name(S, "ㅅ", 20, 0);
    }

    const model = { sourceItemId, poolIndex, kind, data, points, segments, angles, relations, answer: facts.answer, uniqueAnswerCount: 1 };
    return wrapSvg("평행선 사이의 각도", sourceItemId, poolIndex, solved, content, model, width, height)
      .replace('class="geometry-diagram source42-pa"', 'class="geometry-diagram source42-pa source42-pac1"');
  }

  const promptFor = (kind, data) => {
    if (kind === "exploration") return "직선 ㄱㄴ과 ㄷㄹ은 서로 평행합니다. ㉠의 크기를 구하세요.";
    if (kind === "example-3-4") return "직선 가와 나는 서로 평행하고, 사각형 ㄱㄴㄷㄹ은 정사각형입니다. ㉠의 크기를 구하세요.";
    if (kind === "mission-4") return `직선 가와 나는 서로 평행합니다. 각 ㄱㄴㄷ의 크기가 각 ㄷㄴㄹ의 크기의 ${data.ratio}배일 때, ㉠의 크기를 구하세요.`;
    if (kind === "mission-5") return "선분 ㄱㅂ과 ㄷㄹ, 선분 ㄱㄴ과 ㅁㄹ, 선분 ㄴㄷ과 ㅂㅁ은 각각 서로 평행합니다. ㉠의 크기를 구하세요.";
    if (kind === "mission-6") return "선분 ㅂㄴ과 ㄹㅅ은 서로 평행합니다. ㉠의 크기를 구하세요.";
    return `직선 가와 나는 서로 평행합니다. ${kind === "example-3-1" ? "㉠과 ㉡의 크기의 차를" : ["example-3-2", "mission-3"].includes(kind) ? "㉠과 ㉡의 크기의 합을" : "㉠의 크기를"} 구하세요.`;
  };
  const solutionFor = (kind, d, f) => {
    switch (kind) {
      case "exploration": return `직각과 ${d.bottom}°를 이용하면 위쪽 삼각형의 왼쪽 각은 ${90 - d.bottom}°입니다. 삼각형의 나머지 각과 한 평각을 이루므로 ㉠은 ${d.apex}°+${90 - d.bottom}°=${f.target}°입니다.`;
      case "example-3-1": return `꺾인 점마다 직선 가와 평행한 선을 그어 봅니다. ㉠과 ㉡에는 같은 크기의 각이 하나씩 포함됩니다. 나머지 부분은 각각 ${d.bend}°-${d.top}°=${d.bend - d.top}°, ${d.bottom}°이므로 차는 ${f.target}°입니다.`;
      case "example-3-2": return `위쪽 직선과 빗선이 이루는 작은 각은 180°-${d.exterior}°=${180 - d.exterior}°입니다. 꺾인 점을 지나 평행선을 그으면 ㉠+㉡=180°+${180 - d.exterior}°+${d.bottom}°=${f.target}°입니다.`;
      case "example-3-3": return `삼각형의 아래쪽 안쪽 각은 180°-${d.aux}°=${180 - d.aux}°입니다. 왼쪽 각은 180°-${d.bend}°-${180 - d.aux}°=${d.aux - d.bend}°이므로 ㉠=${d.aux - d.bend}°-${d.top}°=${f.target}°입니다.`;
      case "example-3-4": return `정사각형의 대각선은 꼭짓점의 직각을 똑같이 나누므로 각각 45°입니다. 평행한 직선에서 같은 크기의 각을 이용하면 ㉠=${d.given}°-45°=${f.target}°입니다.`;
      case "mission-1": return `꺾인 점을 지나 두 직선과 평행한 선을 그어 각을 나누면 ${d.top}°+㉠+${d.bottom}°=${d.internal}°입니다. 따라서 ㉠=${d.internal}°-${d.top}°-${d.bottom}°=${f.target}°입니다.`;
      case "mission-2": return `꺾인 점을 지나는 평행선을 그으면 직각 안에 ${d.top}°, ${d.bend}°, ㉠이 들어갑니다. ㉠=90°-${d.top}°-${d.bend}°=${f.target}°입니다.`;
      case "mission-3": return `평행선을 이용하면 ㉠=${d.top}°+${d.bottomRight}°=${f.targets[0]}°, ㉡=${d.bottomLeft}°+${d.bottomRight}°=${f.targets[1]}°입니다. 두 각의 합은 ${f.targets[0]}°+${f.targets[1]}°=${f.target}°입니다.`;
      case "mission-4": return `각 ㄱㄴㄹ은 ${d.top}°+${d.bottom}°=${d.top + d.bottom}°입니다. 큰 각이 작은 각의 ${d.ratio}배이므로 ㉠=(${d.top + d.bottom}°)÷${d.ratio + 1}=${f.target}°입니다.`;
      case "mission-5": return `점 ㄴ을 지나 선분 ㄱㅂ과 평행한 선을 그으면, 세 쌍의 평행한 선분에 의해 ㉠이 ${d.given}°인 두 각으로 나뉩니다. 따라서 ㉠=${d.given}°+${d.given}°=${f.target}°입니다.`;
      case "mission-6": return `점 ㄱ을 지나 선분 ㄹㅅ과 평행한 선을 그으면 선분 ㄱㅁ과 이루는 작은 각은 90°-${d.exterior}°=${90 - d.exterior}°입니다. 따라서 ㉠=${d.upper}°+${90 - d.exterior}°=${f.target}°입니다.`;
      default: throw new Error(kind);
    }
  };
  const difficultyEvidence = Object.freeze({ baseline: "source-advanced", sourceStructurePreserved: true, reasoningSteps: ["평행한 선에서 같은 크기의 각 찾기", "원문의 꺾은선·직각·도형 조건 연결하기", "목표각 또는 두 각의 합·차 구하기"], numericChangeOnly: true, difficultyAdjustmentEnabled: false, adjustment: "원문과 같은 풀이 구조의 고정 3문항이며 난이도 상승·하락을 주장하지 않습니다." });
  const buildGenerated = (sourceItemId, poolIndex = 0) => {
    if (!SOURCE_ID_SET.has(sourceItemId)) throw new Error(`등록되지 않은 원문: ${sourceItemId}`);
    if (!Number.isInteger(poolIndex) || poolIndex < 0 || poolIndex > 2) throw new Error("검증된 3개 변형만 사용할 수 있습니다.");
    const kind = kindOf(sourceItemId);
    const data = POOLS[kind][poolIndex];
    const facts = deriveCase(kind, data);
    const evidenceModel = { sourceItemId, kind, poolIndex, data, facts, answer: facts.answer, uniqueAnswerCount: 1, difficultyEvidence };
    const evidence = `<span hidden data-source-item="${sourceItemId}" data-pool-index="${poolIndex}" data-answer-contract="single" data-unique-answer-count="1" data-geometry-model="${encoded(evidenceModel)}"></span>`;
    return {
      prompt: `${promptFor(kind, data)}${draw(kind, data, sourceItemId, poolIndex, false)}${evidence}`,
      answer: facts.answer,
      solution: solutionFor(kind, data, facts),
      answerVisual: `<div class="verified-answer-diagram source42-parallel-angle-answer" data-answer-source="${sourceItemId}" data-verified-pool-index="${poolIndex}">${draw(kind, data, sourceItemId, poolIndex, true)}</div>`,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: 3,
      sourceItemId, generator: GENERATOR_KEY, variantProvenance: poolIndex === 0 ? "source-values" : "source-structure-variant",
      answerCandidateCount: 1, answerVisualRequired: true, answerVisualStatus: "verified", difficultyDesign: "source-structure", difficultyEvidence,
      difficulty: "심화 기준",
      sourceAnswerConflict: kind === "mission-6" && poolIndex === 0 ? { handwritten: "125°", independentlyVerified: "105°", basis: "parallel-and-right-angle-direction-model" } : null
    };
  };
  const allTypes = curriculum => (curriculum?.semesters || []).flatMap(s => s.units || []).flatMap(u => u.subunits || []).flatMap(s => s.types || []);
  const markReady = targetRoot => {
    const matches = allTypes(targetRoot.HSE_CURRICULUM).filter(t => SOURCE_ID_SET.has(t.sourceItemId));
    matches.forEach(type => Object.assign(type, { generatorKey: GENERATOR_KEY, reviewLocked: false, reviewReason: "", generationMode: "fixed-verified-pool", verifiedVariantTarget: 3, verifiedVariantCount: 3, verifiedVariantProvenance: ["source-values", "source-structure-variant", "source-structure-variant"], answerVisualRequired: true, answerVisualStatus: "verified", status: "verified" }));
    return matches;
  };
  const install = targetRoot => {
    const api = targetRoot?.HSE_GENERATORS;
    if (!api?.generate || !api?.generatorKey) return false;
    if (api.__sourceGrade4AdvancedParallelAngleChainOneInstalled) { markReady(targetRoot); return true; }
    const previousKey = api.generatorKey.bind(api);
    const previousGenerate = api.generate.bind(api);
    api.generatorKey = type => SOURCE_ID_SET.has(type?.sourceItemId) ? GENERATOR_KEY : previousKey(type);
    api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
      if (!SOURCE_ID_SET.has(type?.sourceItemId)) return previousGenerate(type, levelRank, difficultyOffset, seed, variant);
      return buildGenerated(type.sourceItemId, ((variant % 3) + 3) % 3);
    };
    Object.defineProperty(api, "__sourceGrade4AdvancedParallelAngleChainOneInstalled", { value: true });
    markReady(targetRoot);
    return true;
  };
  const api = Object.freeze({ GENERATOR_KEY, SOURCE_IDS, POOLS, deriveCase, buildGenerated, markReady, install });
  root.HSE_SOURCE_42_PARALLEL_ANGLE_CHAIN_ONE = api;
  install(root);
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory(root || {});
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const base = root.HSE_SOURCE_42_PARALLEL_ANGLE;
  if (!base?.GEOMETRY) throw new Error("평행선 좌표 렌더러를 먼저 불러와야 합니다.");
  const { point, pointAt } = base;
  const { encoded, svgSegment, svgText, angleMark, wrapSvg } = base.GEOMETRY;
  const GENERATOR_KEY = "sourceGrade4AdvancedParallelAngleChainTwoMission3";
  const SOURCE_IDS = Object.freeze(["4-2-u4-e4-mission-3"]);
  const SOURCE_ID_SET = new Set(SOURCE_IDS);
  const POOLS = Object.freeze([
    Object.freeze({ upper: 20, lower: 30, steep: 45 }),
    Object.freeze({ upper: 24, lower: 32, steep: 45 }),
    Object.freeze({ upper: 18, lower: 35, steep: 45 })
  ]);

  const near = (position, dx, dy) => point(position.x + dx, position.y + dy);

  const deriveCase = data => {
    const targets = [data.steep - data.upper, 90 - data.steep, 90 - data.lower];
    const target = 180 - data.upper - data.lower;
    if (!targets.every(value => Number.isFinite(value) && value > 0 && value < 180)) {
      throw new Error("세 표시각이 모두 양의 작은 각이 되도록 변형값을 정해야 합니다.");
    }
    if (targets.reduce((sum, value) => sum + value, 0) !== target) {
      throw new Error("꺾은선의 세 표시각 합이 평행선의 독립 답과 일치하지 않습니다.");
    }
    return { ...data, targets, target, answer: `${target}°` };
  };

  function draw(data, sourceItemId, poolIndex, solved) {
    const facts = deriveCase(data);
    const points = {};
    const segments = [];
    const angles = [];
    const relations = [];
    let content = "";
    const set = (id, position) => { points[id] = position; return position; };
    const seg = (id, start, end) => {
      segments.push({ id, start, end });
      content += svgSegment(id, start, end);
    };
    const mark = (role, vertex, rayA, rayB, value, label, labelPosition) => {
      angles.push({ role, vertex, rayA, rayB, value, label });
      content += angleMark({
        role,
        vertex,
        rayA,
        rayB,
        value,
        label,
        solved,
        radius: role === "upper-given" ? 64 : 28,
        labelRadius: 62,
        labelPosition
      });
    };

    const upperY = 60;
    const lowerY = 380;
    const top = set("top", point(372, upperY));
    const bend = set("bend", pointAt(top, 180 - data.steep, 225));
    const shallowEnd = set("shallowEnd", pointAt(top, 180 - data.upper, 180));
    const steepExtension = set("steepExtension", pointAt(bend, 180 - data.steep, 58));
    const lowerBend = set("lowerBend", pointAt(bend, 90, 80));
    const verticalEnd = set("verticalEnd", pointAt(lowerBend, 90, 30));
    const diagonalLength = (lowerY - lowerBend.y) / Math.sin(data.lower * Math.PI / 180);
    const lowerCross = set("lowerCross", pointAt(lowerBend, data.lower, diagonalLength));
    const diagonalEnd = set("diagonalEnd", pointAt(lowerCross, data.lower, 82));
    const upperLeft = set("upperLeft", pointAt(top, 180, 90));
    const lowerRight = set("lowerRight", pointAt(lowerCross, 0, 90));

    seg("upper", point(55, upperY), point(505, upperY));
    seg("lower", point(55, lowerY), point(505, lowerY));
    seg("shallow", top, shallowEnd);
    seg("steep-chain", top, steepExtension);
    seg("vertical", bend, verticalEnd);
    seg("lower-diagonal", lowerBend, diagonalEnd);
    relations.push({ kind: "parallel", segments: ["upper", "lower"] });

    content += svgText(near(point(55, upperY), -22, 0), "가");
    content += svgText(near(point(55, lowerY), -22, 0), "나");

    // Each marked sector uses the two visible rays that bound it.
    mark("upper-given", top, upperLeft, shallowEnd, data.upper, `${data.upper}°`);
    mark("target-a", top, shallowEnd, bend, facts.targets[0], "㉠");
    mark("target-b", bend, steepExtension, lowerBend, facts.targets[1], "㉡");
    mark("target-c", lowerBend, verticalEnd, lowerCross, facts.targets[2], "㉢");
    mark("lower-given", lowerCross, lowerRight, diagonalEnd, data.lower, `${data.lower}°`);

    const model = {
      sourceItemId,
      poolIndex,
      data,
      points,
      segments,
      angles,
      relations,
      answer: facts.answer,
      uniqueAnswerCount: 1
    };
    return wrapSvg("평행선과 꺾은선의 각", sourceItemId, poolIndex, solved, content, model, 560, 480)
      .replace('class="geometry-diagram source42-pa"', 'class="geometry-diagram source42-pa source42-pac2m3"');
  }

  const promptFor = () => "다음 그림에서 직선 가와 나는 평행할 때, ㉠, ㉡, ㉢의 합을 구하여라.";
  const solutionFor = facts => `㉠=${facts.steep}°-${facts.upper}°=${facts.targets[0]}°, ㉡=90°-${facts.steep}°=${facts.targets[1]}°, ㉢=90°-${facts.lower}°=${facts.targets[2]}°입니다. 따라서 합은 ${facts.targets[0]}°+${facts.targets[1]}°+${facts.targets[2]}°=${facts.target}°입니다.`;

  const buildGenerated = (sourceItemId, poolIndex = 0) => {
    if (!SOURCE_ID_SET.has(sourceItemId)) throw new Error(`등록되지 않은 원문: ${sourceItemId}`);
    if (!Number.isInteger(poolIndex) || poolIndex < 0 || poolIndex >= POOLS.length) throw new Error("검증된 3개 변형만 사용할 수 있습니다.");
    const data = POOLS[poolIndex];
    const facts = deriveCase(data);
    const evidenceModel = { sourceItemId, poolIndex, data, targets: facts.targets, independentAnswer: facts.target, uniqueAnswerCount: 1 };
    const evidence = `<span hidden data-source-item="${sourceItemId}" data-pool-index="${poolIndex}" data-answer-contract="single" data-unique-answer-count="1" data-geometry-model="${encoded(evidenceModel)}"></span>`;
    return {
      prompt: `${promptFor()}${draw(data, sourceItemId, poolIndex, false)}${evidence}`,
      answer: facts.answer,
      solution: solutionFor(facts),
      answerVisual: `<div class="verified-answer-diagram source42-parallel-angle-answer" data-answer-source="${sourceItemId}" data-verified-pool-index="${poolIndex}">${draw(data, sourceItemId, poolIndex, true)}</div>`,
      generationMode: "fixed-verified-pool",
      verifiedPoolIndex: poolIndex,
      verifiedVariantCount: POOLS.length,
      sourceItemId,
      generator: GENERATOR_KEY,
      variantProvenance: poolIndex === 0 ? "source-values" : "source-structure-variant",
      answerCandidateCount: 1,
      answerVisualRequired: true,
      answerVisualStatus: "verified",
      difficultyDesign: "source-structure",
      difficulty: "심화 기준"
    };
  };

  const allTypes = curriculum => (curriculum?.semesters || [])
    .flatMap(semester => semester.units || [])
    .flatMap(unit => unit.subunits || [])
    .flatMap(subunit => subunit.types || []);
  const markReady = targetRoot => {
    const matches = allTypes(targetRoot?.HSE_CURRICULUM).filter(type => SOURCE_ID_SET.has(type.sourceItemId));
    matches.forEach(type => Object.assign(type, {
      generatorKey: GENERATOR_KEY,
      reviewLocked: false,
      reviewReason: "",
      generationMode: "fixed-verified-pool",
      verifiedVariantTarget: POOLS.length,
      verifiedVariantCount: POOLS.length,
      verifiedVariantProvenance: ["source-values", "source-structure-variant", "source-structure-variant"],
      answerVisualRequired: true,
      answerVisualStatus: "verified",
      status: "verified"
    }));
    return matches;
  };
  const install = targetRoot => {
    const generatorApi = targetRoot?.HSE_GENERATORS;
    if (!generatorApi?.generate || !generatorApi?.generatorKey) return false;
    if (generatorApi.__sourceGrade4AdvancedParallelAngleChainTwoMission3Installed) {
      markReady(targetRoot);
      return true;
    }
    const previousKey = generatorApi.generatorKey.bind(generatorApi);
    const previousGenerate = generatorApi.generate.bind(generatorApi);
    generatorApi.generatorKey = type => SOURCE_ID_SET.has(type?.sourceItemId) ? GENERATOR_KEY : previousKey(type);
    generatorApi.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
      if (!SOURCE_ID_SET.has(type?.sourceItemId)) return previousGenerate(type, levelRank, difficultyOffset, seed, variant);
      return buildGenerated(type.sourceItemId, ((variant % POOLS.length) + POOLS.length) % POOLS.length);
    };
    Object.defineProperty(generatorApi, "__sourceGrade4AdvancedParallelAngleChainTwoMission3Installed", { value: true });
    markReady(targetRoot);
    return true;
  };

  const api = Object.freeze({ GENERATOR_KEY, SOURCE_IDS, POOLS, buildGenerated, markReady, install });
  root.HSE_SOURCE_42_PARALLEL_ANGLE_CHAIN_TWO_MISSION3 = api;
  install(root);
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("6-1 부피 개념탐구 2 생성기를 불러오지 못했습니다.");

  const generatorKey = "sourceGrade6VolumeE2";
  const ids = Object.freeze([
    "6-1-u6-e2-exploration", "6-1-u6-e2-example-1", "6-1-u6-e2-example-2", "6-1-u6-e2-example-3", "6-1-u6-e2-example-4", "6-1-u6-e2-mission-1",
    "6-1-u6-e2-mission-2", "6-1-u6-e2-mission-3", "6-1-u6-e2-mission-4", "6-1-u6-e2-mission-5", "6-1-u6-e2-mission-6"
  ]);
  const idSet = new Set(ids);
  const esc = value => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;");
  const num = value => Number(value).toLocaleString("ko-KR");
  const key = point => Array.isArray(point) ? point.join(",") : String(point);

  const pools = Object.freeze({
    exploration: Object.freeze([
      { width: 30, height: 24, cut: 6 },
      { width: 28, height: 20, cut: 4 },
      { width: 36, height: 26, cut: 5 }
    ]),
    "example-1": Object.freeze([{ cubes: 12 }, { cubes: 24 }, { cubes: 36 }]),
    "example-2": Object.freeze([
      { totalLength: 8, totalDepth: 3, totalHeight: 3, columnHeights: [3, 2, 1], depthRows: 4 },
      { totalLength: 9, totalDepth: 4, totalHeight: 6, columnHeights: [3, 2, 1], depthRows: 4 },
      { totalLength: 12, totalDepth: 6, totalHeight: 3, columnHeights: [3, 2, 1], depthRows: 4 }
    ]),
    "example-3": Object.freeze([
      // 원문(인쇄 56쪽 예제 2-3): 앞에서 본 단면의 밑변 36m, 높은 부분 높이 20m·윗변 16m, 낮은 부분 높이 8m·윗변 16m, 안쪽 길이 40m.
      { width: 36, depth: 40, highHeight: 20, highTop: 16, lowTop: 16, lowHeight: 8 },
      { width: 30, depth: 30, highHeight: 20, highTop: 10, lowTop: 16, lowHeight: 5 },
      { width: 40, depth: 50, highHeight: 20, highTop: 16, lowTop: 16, lowHeight: 6 }
    ]),
    "example-4": Object.freeze([
      { width: 3, depth: 10, height: 4 },
      { width: 5, depth: 9, height: 6 },
      { width: 7, depth: 11, height: 5 }
    ]),
    "mission-1": Object.freeze([{ cubes: 48 }, { cubes: 60 }, { cubes: 72 }]),
    "mission-2": Object.freeze([
      { rope: 110, cubeLeft: 22, cuboidLeft: 14 },
      { rope: 120, cubeLeft: 24, cuboidLeft: 12 },
      { rope: 96, cubeLeft: 16, cuboidLeft: 8 }
    ]),
    "mission-3": Object.freeze([{ unit: 10 }, { unit: 8 }, { unit: 12 }]),
    "mission-4": Object.freeze([
      { boardLength: 25, boardDepth: 11, flatHeight: 1, cuboidLength: 10, cuboidDepth: 6, rightGap: 7 },
      { boardLength: 32, boardDepth: 12, flatHeight: 1, cuboidLength: 8, cuboidDepth: 6, rightGap: 8 },
      { boardLength: 28, boardDepth: 10, flatHeight: 1, cuboidLength: 8, cuboidDepth: 6, rightGap: 6 }
    ]),
    "mission-5": Object.freeze([
      { width: 8, height: 6, depth: 12 },
      { width: 10, height: 7, depth: 9 },
      { width: 12, height: 8, depth: 10 }
    ]),
    "mission-6": Object.freeze([
      { unit: 5 },
      { unit: 4 },
      { unit: 6 }
    ])
  });

  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const factorTriples = cubes => {
    const result = [];
    for (let a = 1; a * a * a <= cubes; a += 1) {
      if (cubes % a) continue;
      for (let b = a; b * b <= cubes / a; b += 1) {
        if (cubes % (a * b)) continue;
        result.push([a, b, cubes / (a * b)]);
      }
    }
    return result;
  };
  const explorationFacts = data => {
    const baseWidth = data.width - 2 * data.cut;
    const baseHeight = data.height - 2 * data.cut;
    return {
      baseWidth,
      baseHeight,
      paperPerimeter: 2 * (data.width + data.height),
      sideDifference: data.width - data.height,
      blockCount: baseWidth * baseHeight * data.cut
    };
  };
  const factorFacts = data => {
    const triples = factorTriples(data.cubes);
    return {
      triples,
      shortestCandidates: [...new Set(triples.map(triple => triple[0]))],
      allDifferent: triples.filter(triple => triple[0] < triple[1] && triple[1] < triple[2])
    };
  };
  const ropeFacts = data => {
    const cubeUsed = data.rope - data.cubeLeft;
    const cuboidUsed = data.rope - data.cuboidLeft;
    const usedDifference = cuboidUsed - cubeUsed;
    const side = cubeUsed / 8;
    const height = (cuboidUsed - 6 * side) / 2;
    return { cubeUsed, cuboidUsed, usedDifference, side, height, volume: side * side * height };
  };
  // 원문(인쇄 57쪽 Mission 3): 바닥 50cm×50cm, 한 칸 10cm. 앞에서 뒤로 가며 칸의 높이 1·3·5·5·5칸,
  // 왼쪽에서 오른쪽으로 가며 높이 5·5·5·4·2칸인 두 방향 계단입니다. 각 칸의 높이는 두 값 중 작은 값입니다.
  const stairRows = Object.freeze([1, 3, 5, 5, 5]);
  const stairColumns = Object.freeze([5, 5, 5, 4, 2]);
  const stairFacts = data => {
    const u = data.unit;
    const heights = stairColumns.map(column => stairRows.map(row => Math.min(column, row)));
    const cellCount = heights.flat().reduce((sum, value) => sum + value, 0);
    // 층별로 보면 t층은 가로 columns≥t칸, 세로 rows≥t칸인 직사각형입니다.
    const layers = [1, 2, 3, 4, 5].map(layer => ({
      layer,
      across: stairColumns.filter(value => value >= layer).length,
      deep: stairRows.filter(value => value >= layer).length
    }));
    const layerVolumes = layers.map(item => item.across * u * item.deep * u * u);
    const occupied = new Set();
    heights.forEach((column, x) => column.forEach((height, y) => { for (let z = 0; z < height; z += 1) occupied.add(`${x},${y},${z}`); }));
    let exposedFaces = 0;
    occupied.forEach(cell => {
      const [x, y, z] = cell.split(",").map(Number);
      [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(([dx, dy, dz]) => { if (!occupied.has(`${x + dx},${y + dy},${z + dz}`)) exposedFaces += 1; });
    });
    const topBottomArea = 2 * 25 * u * u;
    const frontBackArea = 2 * stairColumns.reduce((sum, value) => sum + value, 0) * u * u;
    const sidesArea = 2 * stairRows.reduce((sum, value) => sum + value, 0) * u * u;
    return {
      side: 5 * u,
      heights,
      cellCount,
      layers,
      layerVolumes,
      volume: cellCount * u * u * u,
      surface: topBottomArea + frontBackArea + sidesArea,
      exposedSurface: exposedFaces * u * u,
      topBottomArea,
      frontBackArea,
      sidesArea
    };
  };
  const congruentStairFacts = data => {
    const columnCount = data.columnHeights.length;
    const maxLayers = Math.max(...data.columnHeights);
    const profileCells = data.columnHeights.reduce((sum, value) => sum + value, 0);
    const blockCount = profileCells * data.depthRows;
    const boundingCellCount = columnCount * data.depthRows * maxLayers;
    const blockLength = data.totalLength / columnCount;
    const blockDepth = data.totalDepth / data.depthRows;
    const blockHeight = data.totalHeight / maxLayers;
    const blockVolume = blockLength * blockDepth * blockHeight;
    const volume = blockCount * blockVolume;
    const profileArea = profileCells * blockLength * blockHeight;
    const frontBackArea = 2 * profileArea;
    const topBottomArea = 2 * data.totalLength * data.totalDepth;
    const stepEndArea = 2 * data.totalHeight * data.totalDepth;
    const surface = frontBackArea + topBottomArea + stepEndArea;
    const occupied = new Set();
    data.columnHeights.forEach((height, x) => {
      for (let y = 0; y < data.depthRows; y += 1) for (let z = 0; z < height; z += 1) occupied.add(`${x},${y},${z}`);
    });
    const faces = [
      [1, 0, 0, blockDepth * blockHeight], [-1, 0, 0, blockDepth * blockHeight],
      [0, 1, 0, blockLength * blockHeight], [0, -1, 0, blockLength * blockHeight],
      [0, 0, 1, blockLength * blockDepth], [0, 0, -1, blockLength * blockDepth]
    ];
    let exposedSurface = 0;
    occupied.forEach(cell => {
      const [x, y, z] = cell.split(",").map(Number);
      faces.forEach(([dx, dy, dz, area]) => { if (!occupied.has(`${x + dx},${y + dy},${z + dz}`)) exposedSurface += area; });
    });
    return {
      columnCount, maxLayers, profileCells, blockCount, boundingCellCount,
      blockLength, blockDepth, blockHeight, blockVolume, volume, profileArea,
      frontBackArea, topBottomArea, stepEndArea, surface, exposedSurface
    };
  };
  const earthworkFacts = data => {
    // 앞에서 본 단면: 높은 부분(윗변 highTop, 높이 highHeight) - 비스듬한 부분 - 낮은 부분(윗변 lowTop, 높이 lowHeight), 밑변 width.
    const slopeRun = data.width - data.highTop - data.lowTop;
    const highArea = data.highTop * data.highHeight;
    const slopeArea = slopeRun * (data.highHeight + data.lowHeight) / 2;
    const lowArea = data.lowTop * data.lowHeight;
    const crossSection = highArea + slopeArea + lowArea;
    const totalVolume = crossSection * data.depth;
    const baseArea = data.width * data.depth;
    const finalHeight = crossSection / data.width;
    const drop = data.highHeight - data.lowHeight;
    // 높이 h보다 위에 있는 흙(깎는 쪽)과 h보다 아래의 빈 곳(채우는 쪽)의 단면 넓이를 2×drop배 한 정수로 비교합니다.
    const cutTimes = h => 2 * drop * data.highTop * (data.highHeight - h) + slopeRun * (data.highHeight - h) * (data.highHeight - h);
    const fillTimes = h => 2 * drop * data.lowTop * (h - data.lowHeight) + slopeRun * (h - data.lowHeight) * (h - data.lowHeight);
    const heightCandidates = [];
    for (let candidate = data.lowHeight + 1; candidate < data.highHeight; candidate += 1) if (cutTimes(candidate) === fillTimes(candidate)) heightCandidates.push(candidate);
    const cutCrossSection = cutTimes(finalHeight) / (2 * drop);
    const fillCrossSection = fillTimes(finalHeight) / (2 * drop);
    return {
      slopeRun, highArea, slopeArea, lowArea, crossSection, totalVolume,
      baseArea, finalHeight, cutCrossSection, fillCrossSection, heightCandidates
    };
  };
  const soilSolidsFacts = data => {
    const cubeSide = data.boardDepth - data.cuboidDepth;
    const totalVolume = data.boardLength * data.boardDepth * data.flatHeight;
    const cubeVolume = cubeSide * cubeSide * cubeSide;
    const cuboidBaseArea = data.cuboidLength * data.cuboidDepth;
    const cuboidVolume = totalVolume - cubeVolume;
    // Work with doubled values so every verified half-centimeter height stays exact.
    const doubledHeight = 2 * cuboidVolume / cuboidBaseArea;
    const cubeX = 0;
    const cubeY = data.cuboidDepth;
    const cuboidX = data.boardLength - data.rightGap - data.cuboidLength;
    const cuboidY = 0;
    const fits = Number.isInteger(cubeSide) && cubeSide > 0
      && Number.isInteger(doubledHeight) && doubledHeight > 0
      && cubeX >= 0 && cubeY >= 0 && cubeX + cubeSide <= data.boardLength && cubeY + cubeSide <= data.boardDepth
      && cuboidX >= 0 && cuboidY >= 0 && cuboidX + data.cuboidLength + data.rightGap === data.boardLength
      && cuboidY + data.cuboidDepth <= data.boardDepth
      && (cubeX + cubeSide <= cuboidX || cuboidX + data.cuboidLength <= cubeX || cubeY + cubeSide <= cuboidY || cuboidY + data.cuboidDepth <= cubeY);
    if (!fits || cubeVolume >= totalVolume || cuboidVolume * 2 !== cuboidBaseArea * doubledHeight) throw new Error("흙 부피 보존 풀의 배치 또는 정확한 높이가 성립하지 않습니다.");
    return { cubeSide, totalVolume, cubeVolume, cuboidBaseArea, cuboidVolume, doubledHeight, heightWhole: Math.floor(doubledHeight / 2), cubeX, cubeY, cuboidX, cuboidY };
  };
  const wrappedTriangleFacts = data => {
    const width = 4 * data.unit;
    const depth = 3 * data.unit;
    const height = data.unit;
    const unfoldedHeight = depth + height;
    const paperArea = width * unfoldedHeight / 2;
    const candidates = [];
    for (let candidate = 1; candidate <= 100; candidate += 1) {
      if (4 * candidate * (candidate + 3 * candidate) / 2 === paperArea) candidates.push(candidate);
    }
    if (candidates.length !== 1 || candidates[0] !== data.unit) throw new Error("삼각형 종이의 넓이에서 가장 짧은 모서리가 하나로 정해지지 않습니다.");
    return { width, depth, height, unfoldedHeight, paperArea, squareArea: paperArea / 8, candidates, volume: width * depth * height };
  };
  const threeRopeFacts = data => {
    const ropeA = 2 * (data.depth + data.height);
    const ropeB = 2 * (data.width + data.height);
    const ropeC = 4 * (data.width + data.height + data.depth);
    const sideSum = ropeC / 4;
    const candidates = [];
    for (let width = 1; width < sideSum; width += 1) {
      for (let height = 1; height < sideSum - width; height += 1) {
        const depth = sideSum - width - height;
        if (2 * (depth + height) === ropeA && 2 * (width + height) === ropeB) candidates.push([width, height, depth]);
      }
    }
    return {
      ropeA,
      ropeB,
      ropeC,
      sideSum,
      hardDifference: ropeC - ropeA - ropeB,
      candidates,
      volume: data.width * data.height * data.depth
    };
  };
  const twoLoopRopeFacts = data => {
    const ropeA = 2 * (data.depth + data.height);
    const ropeB = 2 * (data.width + data.height);
    const horizontalRope = 2 * (data.width + data.depth);
    const ropeC = ropeB + horizontalRope;
    const depthHeight = ropeA / 2;
    const widthHeight = ropeB / 2;
    const widthDepth = horizontalRope / 2;
    const candidates = [];
    // Check the visible rope contract by enumerating positive-integer boxes separately.
    for (let width = 1; width < ropeC; width += 1) {
      for (let depth = 1; depth < ropeC; depth += 1) {
        for (let height = 1; height < ropeC; height += 1) {
          if (2 * (depth + height) === ropeA && 2 * (width + height) === ropeB && ropeB + 2 * (width + depth) === ropeC) candidates.push([width, depth, height]);
        }
      }
    }
    return { ropeA, ropeB, horizontalRope, ropeC, depthHeight, widthHeight, widthDepth, candidates, volume: data.width * data.depth * data.height };
  };
  const fractionMarkup = (numerator, denominator) => {
    const divisor = gcd(numerator, denominator);
    const n = numerator / divisor;
    const d = denominator / divisor;
    if (d === 1) return String(n);
    return `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  };
  const row = (label, value) => `<div class="source61-math-row"><span>${esc(label)}</span><b>${value}</b></div>`;
  const board = (title, rows) => `<div class="source61-math-board"><strong>${esc(title)}</strong>${rows.join("")}</div>`;
  const support = (level, message) => level === 0 ? `<p class="question-step" data-step-evidence="guided">먼저 ${message}</p>` : "";
  const challenge = (level, message) => level === 2 ? `<p class="question-step source61-challenge" data-step-evidence="independent-reasoning">${message}</p>` : "";

  const text = (x, y, value, className = "source61-volume-e2-label", anchor = "middle", role = "") => `<text class="${className}" x="${x}" y="${y}" text-anchor="${anchor}" style="text-anchor:${anchor}"${role ? ` data-visual-element="${role}"` : ""}>${esc(value)}</text>`;
  const line = (x1, y1, x2, y2, className = "source61-volume-e2-line", role = "") => `<line class="${className}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${role ? ` data-visual-element="${role}"` : ""}/>`;
  const rect = (x, y, width, height, className = "source61-volume-e2-face", role = "") => `<rect class="${className}" x="${x}" y="${y}" width="${width}" height="${height}"${role ? ` data-visual-element="${role}"` : ""}/>`;
  const circle = (cx, cy, radius, className, role = "") => `<circle class="${className}" cx="${cx}" cy="${cy}" r="${radius}"${role ? ` data-visual-element="${role}"` : ""}/>`;
  // 길이는 교재처럼 가는 점선 호로 나타낸다. sign=1이면 선분 진행 방향의 오른쪽(아래·오른쪽 위), -1이면 반대쪽으로 부푼다.
  const arcDim = (a, b, bulge, role = "", sign = 1) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
    const cx = (a[0] + b[0]) / 2 + (-dy / len) * bulge * 2 * sign, cy = (a[1] + b[1]) / 2 + (dx / len) * bulge * 2 * sign;
    return `<path class="source61-volume-e2-dimension" d="M${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke-dasharray="3 3"${role ? ` data-visual-element="${role}"` : ""}/>`;
  };
  const polygon = (points, className = "source61-volume-e2-face", role = "") => `<polygon class="${className}" points="${points.map(point => point.join(",")).join(" ")}"${role ? ` data-visual-element="${role}"` : ""}/>`;

  const svgStyle = `<style>.source61-volume-e2-diagram .source61-volume-e2-sheet{fill:#f8fbfd;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-face,.source61-volume-e2-diagram .source61-volume-e2-box{fill:#edf6fb;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-box-top{fill:#fff0bd;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-box-side{fill:#dceffd;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-fold{fill:none;stroke:#7891a5;stroke-width:1.5;stroke-dasharray:5 4}.source61-volume-e2-diagram .source61-volume-e2-grid{fill:none;stroke:#8ca7b8;stroke-width:.65}.source61-volume-e2-diagram .source61-volume-e2-unit-cube,.source61-volume-e2-diagram .source61-volume-e2-card{fill:#edf6fb;stroke:#294963;stroke-width:1.4}.source61-volume-e2-diagram .source61-volume-e2-card-solved{fill:#fff0bd;stroke:#b77909;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-rope{fill:none;stroke:#c47b18;stroke-width:4;stroke-linecap:round;stroke-linejoin:round}.source61-volume-e2-diagram .source61-volume-e2-rope.is-solved{stroke:#b33d35}.source61-volume-e2-diagram .source61-volume-e2-rope-hidden{fill:none;stroke:#c47b18;stroke-width:2.4;stroke-dasharray:5 4;stroke-linecap:round;opacity:.72}.source61-volume-e2-diagram .source61-volume-e2-rope-hidden.is-solved{stroke:#b33d35}.source61-volume-e2-diagram .source61-volume-e2-rope-knot{fill:#fff;stroke:#c47b18;stroke-width:3}.source61-volume-e2-diagram .source61-volume-e2-rope-knot.is-solved{stroke:#b33d35}.source61-volume-e2-diagram .source61-volume-e2-stair-cell{fill:#edf6fb;stroke:#294963;stroke-width:1.4}.source61-volume-e2-diagram .source61-volume-e2-stair-cell.is-solved{fill:#fff0bd}.source61-volume-e2-diagram .source61-volume-e2-soil-front{fill:#d9e7d0;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-soil-high{fill:#c9dfb8;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-soil-low{fill:#e3edd9;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-soil-cliff{fill:#b7ceb0;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-soil-cut{fill:#f5b7ae;fill-opacity:.82;stroke:#b33d35;stroke-width:1.5}.source61-volume-e2-diagram .source61-volume-e2-soil-fill{fill:#b7dcf0;fill-opacity:.9;stroke:#2175a6;stroke-width:1.5}.source61-volume-e2-diagram .source61-volume-e2-final-level{fill:none;stroke:#b33d35;stroke-width:3;stroke-dasharray:8 5}.source61-volume-e2-diagram .source61-volume-e2-line,.source61-volume-e2-diagram .source61-volume-e2-outline,.source61-volume-e2-diagram .source61-volume-e2-depth,.source61-volume-e2-diagram .source61-volume-e2-dimension,.source61-volume-e2-diagram .source61-volume-e2-extension{fill:none;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-dimension{stroke:#6d8394;stroke-width:1.4}.source61-volume-e2-diagram .source61-volume-e2-extension{stroke:#9aacb9;stroke-width:1}.source61-volume-e2-diagram .source61-volume-e2-perimeter{fill:none;stroke:#c53b32;stroke-width:4.5;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 1px #fff)}.source61-volume-e2-diagram .source61-volume-e2-label,.source61-volume-e2-diagram .source61-volume-e2-measure,.source61-volume-e2-diagram .source61-volume-e2-note,.source61-volume-e2-diagram .source61-volume-e2-title,.source61-volume-e2-diagram .source61-volume-e2-answer-label{font-family:Pretendard,"Malgun Gothic",Arial,sans-serif;font-size:11px;font-weight:850;fill:#183b56!important;paint-order:stroke;stroke:#fff;stroke-width:2px;stroke-linejoin:round}.source61-volume-e2-diagram .source61-volume-e2-title{font-size:13px;font-weight:950}.source61-volume-e2-diagram .source61-volume-e2-note{font-size:10px;fill:#526b7d!important}.source61-volume-e2-diagram .source61-volume-e2-answer-label{font-size:11px;font-weight:950;fill:#9a6500!important}.source61-volume-e2-diagram[data-model-key="three-rope-box"] .source61-volume-e2-title{font-size:22px}.source61-volume-e2-diagram[data-model-key="three-rope-box"] .source61-volume-e2-note{font-size:20px}.source61-volume-e2-diagram[data-model-key="three-rope-box"] .source61-volume-e2-answer-label{font-size:20px}.source61-volume-e2-diagram[data-model-key="congruent-block-stair"] .source61-volume-e2-title{font-size:20px}.source61-volume-e2-diagram[data-model-key="congruent-block-stair"] .source61-volume-e2-note{font-size:17px}.source61-volume-e2-diagram[data-model-key="congruent-block-stair"] .source61-volume-e2-measure,.source61-volume-e2-diagram[data-model-key="congruent-block-stair"] .source61-volume-e2-answer-label{font-size:18px}.source61-volume-e2-diagram[data-model-key="earthwork-leveling"] .source61-volume-e2-title{font-size:18px}.source61-volume-e2-diagram[data-model-key="earthwork-leveling"] .source61-volume-e2-note{font-size:15px}.source61-volume-e2-diagram[data-model-key="earthwork-leveling"] .source61-volume-e2-measure,.source61-volume-e2-diagram[data-model-key="earthwork-leveling"] .source61-volume-e2-answer-label{font-size:16px}.source61-volume-e2-diagram[data-model-key="soil-solids-flattened-volume"] .source61-volume-e2-title{font-size:20px}.source61-volume-e2-diagram[data-model-key="soil-solids-flattened-volume"] .source61-volume-e2-measure{font-size:19px}.source61-volume-e2-diagram[data-model-key="soil-solids-flattened-volume"] .source61-volume-e2-answer-label{font-size:17px}</style>`;
  const svg = (kind, data, poolIndex, solved, content, required, width = 640, height = 360) => `<svg class="geometry-diagram source61-volume-e2-diagram" style="display:block;width:min(${Math.min(width, 640)}px,100%);height:auto;margin:12px auto;overflow:visible" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(`${kind} ${solved ? "정답 그림" : "문제 그림"}`)}" data-phase="${solved ? "answer" : "problem"}" data-model-key="${kind}" data-source61-volume-e2-values="${esc(data.values.join(","))}" data-difficulty-level="${data.level}" data-required-elements="${required.join(",")}" data-pool-index="${poolIndex}">${svgStyle}${content}</svg>`;

  const explorationSvg = (data, poolIndex, solved) => {
    const scale = Math.min(9.2, 300 / data.width, 190 / data.height);
    const sheetWidth = data.width * scale;
    const sheetHeight = data.height * scale;
    const left = 40;
    const top = 60;
    const cut = data.cut * scale;
    const right = left + sheetWidth;
    const bottom = top + sheetHeight;
    const outline = [[left + cut, top], [right - cut, top], [right - cut, top + cut], [right, top + cut], [right, bottom - cut], [right - cut, bottom - cut], [right - cut, bottom], [left + cut, bottom], [left + cut, bottom - cut], [left, bottom - cut], [left, top + cut], [left + cut, top + cut]];
    const baseLeft = left + cut;
    const baseTop = top + cut;
    const baseWidth = sheetWidth - 2 * cut;
    const baseHeight = sheetHeight - 2 * cut;
    const grid = [];
    if (solved) {
      const gridStep = Math.max(3, Math.min(baseWidth / (data.width - 2 * data.cut), baseHeight / (data.height - 2 * data.cut)));
      for (let x = 1; x < data.width - 2 * data.cut; x += 1) grid.push(line(baseLeft + x * gridStep, baseTop, baseLeft + x * gridStep, baseTop + baseHeight, "source61-volume-e2-grid", "base-grid"));
      for (let y = 1; y < data.height - 2 * data.cut; y += 1) grid.push(line(baseLeft, baseTop + y * gridStep, baseLeft + baseWidth, baseTop + y * gridStep, "source61-volume-e2-grid", "base-grid"));
    }
    const widthDimensionY = top - 24;
    const heightDimensionX = left - 26;
    const cutDimensionY = top + cut / 2;
    const cutDimensionX = left + cut / 2;
    const showPaperNumbers = solved || data.level !== 2;
    const problemSummary = data.level === 0
      ? `접은 뒤 밑면 ${data.baseWidth}cm × ${data.baseHeight}cm`
      : data.level === 2
        ? `종이 둘레 ${data.paperPerimeter}cm · 가로가 세로보다 ${data.sideDifference}cm 더 김`
        : "네 모서리에서 같은 정사각형을 자름";
    const dimensions = [
      line(left, widthDimensionY, right, widthDimensionY, "source61-volume-e2-dimension", "paper-width-dimension"),
      line(left, top, left, widthDimensionY, "source61-volume-e2-extension", "paper-width-start"),
      line(right, top, right, widthDimensionY, "source61-volume-e2-extension", "paper-width-end"),
      text(left + sheetWidth / 2, widthDimensionY - 6, showPaperNumbers ? (solved ? `전체 가로 ${data.width}cm` : `${data.width}cm`) : "전체 가로: 먼저 구하기", "source61-volume-e2-measure"),
      line(heightDimensionX, top, heightDimensionX, bottom, "source61-volume-e2-dimension", "paper-height-dimension"),
      line(heightDimensionX, top, left, top, "source61-volume-e2-extension", "paper-height-start"),
      line(heightDimensionX, bottom, left, bottom, "source61-volume-e2-extension", "paper-height-end"),
      text(18, top + sheetHeight / 2, showPaperNumbers ? (solved ? `전체 세로 ${data.height}cm` : `${data.height}cm`) : "전체 세로: 먼저 구하기", "source61-volume-e2-measure", "start"),
      line(left, cutDimensionY, left + cut, cutDimensionY, "source61-volume-e2-cut-dimension", "cut-width-dimension"),
      line(left, top, left, cutDimensionY, "source61-volume-e2-extension", "cut-width-start"),
      line(left + cut, top, left + cut, cutDimensionY, "source61-volume-e2-extension", "cut-width-end"),
      text(cutDimensionX, cutDimensionY - 5, `${data.cut}cm`, "source61-volume-e2-note"),
      line(cutDimensionX, top, cutDimensionX, top + cut, "source61-volume-e2-cut-dimension", "cut-height-dimension"),
      line(left, top, cutDimensionX, top, "source61-volume-e2-extension", "cut-height-start"),
      line(left, top + cut, cutDimensionX, top + cut, "source61-volume-e2-extension", "cut-height-end"),
      text(left + cut + 8, top + cut / 2 + 4, `${data.cut}cm`, "source61-volume-e2-note", "start"),
      text(left + sheetWidth / 2, bottom + 22, solved ? `밑면 ${data.baseWidth}cm × ${data.baseHeight}cm` : data.level === 1 ? "" : problemSummary, "source61-volume-e2-note")
    ];
    const solvedLabels = solved ? [
      text(430, 74, `높이 ${data.cut}cm`, "source61-volume-e2-answer-label", "start"),
      text(430, 105, `블록 수 = ${data.baseWidth} × ${data.baseHeight} × ${data.cut}`, "source61-volume-e2-answer-label", "start"),
      text(430, 135, `= ${data.blockCount}개`, "source61-volume-e2-answer-label", "start"),
      text(430, 176, `1cm³ 정육면체 ${data.blockCount}개`, "source61-volume-e2-answer-label", "start"),
      text(430, 220, "밑면 격자 = 1cm 간격", "source61-volume-e2-note", "start")
    ] : [];
    // 2026-11-30 원본 대조: 원본 개념탐구 2 그림은 자르기 전 도화지(회색 직사각형)에 접는 선을 점선으로 긋고 30cm·24cm·6cm만 적는다.
    const sheetOutline = solved ? outline : [[left, top], [right, top], [right, bottom], [left, bottom]];
    const content = `${solved ? polygon(sheetOutline, "source61-volume-e2-sheet is-solved", "paper-net") : `<polygon class="source61-volume-e2-sheet" points="${sheetOutline.map(point => point.join(",")).join(" ")}" style="fill:#cfcfcf;stroke:#222;stroke-width:1.4" data-visual-element="paper-net"/>`}${line(baseLeft, top, baseLeft, bottom, "source61-volume-e2-fold", "fold-line")}${line(right - cut, top, right - cut, bottom, "source61-volume-e2-fold", "fold-line")}${line(left, baseTop, right, baseTop, "source61-volume-e2-fold", "fold-line")}${line(left, bottom - cut, right, bottom - cut, "source61-volume-e2-fold", "fold-line")}${grid.join("")}${dimensions.join("")}${solvedLabels.join("")}`;
    return svg("cut-corners-box", { values: [data.width, data.height, data.cut, data.blockCount], level: data.level }, poolIndex, solved, content, ["paper-net", "fold-line", "paper-width-dimension", "paper-width-start", "paper-width-end", "paper-height-dimension", "paper-height-start", "paper-height-end", "cut-width-dimension", "cut-width-start", "cut-width-end", "cut-height-dimension", "cut-height-start", "cut-height-end", ...(solved ? ["base-grid"] : [])], solved ? 640 : 380, 320);
  };

  const factorSvg = (data, poolIndex, solved) => {
    const triples = data.triples;
    const cells = [];
    const columns = data.cubes <= 12 ? 6 : data.cubes <= 24 ? 8 : 9;
    const cell = data.cubes <= 12 ? 24 : 20;
    const startX = 38;
    const startY = 68;
    const rows = Math.ceil(data.cubes / columns);
    for (let index = 0; index < data.cubes; index += 1) {
      const x = startX + (index % columns) * (cell + 4);
      const y = startY + Math.floor(index / columns) * (cell + 4);
      cells.push(rect(x, y, cell, cell, "source61-volume-e2-unit-cube", "unit-cube"));
    }
    const factorRows = triples.map((triple, index) => {
      const column = index % 3;
      const rowIndex = Math.floor(index / 3);
      const x = 364 + column * 88;
      const y = 62 + rowIndex * 42;
      const fill = solved ? " source61-volume-e2-factor-card-solved is-solved" : "";
      return `<g class="source61-volume-e2-factor-card${fill}" data-visual-element="factor-triple">${rect(x, y, 78, 30, `source61-volume-e2-card${fill}`, "factor-card")}${text(x + 39, y + 16, `${triple[0]} × ${triple[1]} × ${triple[2]}`, "source61-volume-e2-factor-label")}</g>`;
    }).join("");
    const problemNote = data.level === 0
      ? `가장 짧은 변으로 가능한 길이: ${data.shortestCandidates.map(value => `${value}cm`).join(", ")}`
      : data.level === 2
        ? "전체 모양 수와 세 변의 길이가 모두 다른 모양 수"
        : "모양을 바꾸어 붙여 보세요";
    const resultLabels = data.level === 2
      ? `${text(190, 238, `전체 ${triples.length}가지`, "source61-volume-e2-answer-label")}${text(190, 260, `세 변의 길이가 모두 다른 경우 ${data.allDifferent.length}가지`, "source61-volume-e2-answer-label")}`
      : text(190, 252, `${triples.length}가지`, "source61-volume-e2-answer-label");
    const content = `${text(190, 28, solved ? `정육면체 ${data.cubes}개의 세 변 모든 경우 찾기` : `1cm³ 정육면체 ${data.cubes}개`, "source61-volume-e2-title")}${cells.join("")}${solved ? `${text(190, 48, `세 변의 길이를 작은 수부터 차례로 놓고 곱이 ${data.cubes}`, "source61-volume-e2-note")}${factorRows}${resultLabels}` : text(190, 252, problemNote, "source61-volume-e2-note")}`;
    return svg("distinct-cuboids", { values: [data.cubes, triples.length, data.allDifferent.length], level: data.level }, poolIndex, solved, content, solved ? ["unit-cube", "factor-triple", "factor-card"] : ["unit-cube"], 640, 280);
  };

  // 원본: 불투명한 상자(앞면 회색·오른쪽 면 진한 회색·윗면 흰색)에 굵은 검은 끈. 가려진 부분의 끈은 그리지 않는다.
  // band=true(예제 2-4): 앞·윗면은 흰색, 오른쪽 면은 연한 회색이고 끈은 가는 두 줄의 띠로 그린다.
  const opaqueFaces = (markup, band = false) => markup
    .replace(/<polygon class="source61-volume-e2-box-top"/g, '<polygon style="fill:#fff;stroke:#111;stroke-width:1.3" class="source61-volume-e2-box-top"')
    .replace(/<polygon class="source61-volume-e2-box-side"/g, `<polygon style="fill:${band ? "#c9c9c9" : "#8e8e8e"};stroke:#111;stroke-width:1.3" class="source61-volume-e2-box-side"`)
    .replace(/<polygon class="source61-volume-e2-box"/g, `<polygon style="fill:${band ? "#fff" : "#bdbdbd"};stroke:#111;stroke-width:1.3" class="source61-volume-e2-box"`);
  const opaqueRope = (markup, band = false) => markup
    .replace(/<path class="source61-volume-e2-rope-hidden/g, '<path style="fill:none;stroke:none" class="source61-volume-e2-rope-hidden')
    .replace(/<path class="source61-volume-e2-rope( is-solved)?"/g, '<path style="fill:none;stroke:#111;stroke-width:5;stroke-linecap:butt;stroke-linejoin:miter" class="source61-volume-e2-rope$1"')
    .replace(/(<path style="fill:none;stroke:#111;stroke-width:5;[^"]*" class="source61-volume-e2-rope[^"]*" d="([^"]*)"[^>]*\/>)/g, (all, whole, d) => band ? `${whole}<path d="${d}" style="fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:butt;stroke-linejoin:miter"/>` : whole);
  const cuboidBody = (x, y, width, height, depth, solved, role, dimensionText = "") => {
    const dx = depth;
    const dy = -depth * 0.58;
    const front = [[x, y], [x + width, y], [x + width, y + height], [x, y + height]];
    const top = [[x, y], [x + dx, y + dy], [x + width + dx, y + dy], [x + width, y]];
    const side = [[x + width, y], [x + width + dx, y + dy], [x + width + dx, y + height + dy], [x + width, y + height]];
    const joinX = x + width / 2;
    const joinY = y + height / 2;
    const topFront = [joinX, y];
    const topBack = [joinX + dx, y + dy];
    const bottomBack = [joinX + dx, y + height + dy];
    const bottomFront = [joinX, y + height];
    const rightFront = [x + width, joinY];
    const rightBack = [x + width + dx, joinY + dy];
    const leftBack = [x + dx, joinY + dy];
    const leftFront = [x, joinY];
    // 원본 Mission 2: 불투명한 상자(앞면 회색·오른쪽 면 진한 회색·윗면 흰색)에 굵은 검은 끈. 보이는 면에 놓인 끈만 그린다(윗면 앞뒤, 앞면 세로·가로, 오른쪽 면 가로).
    const visibleRope = [[topBack, topFront, bottomFront], [leftFront, rightFront, rightBack]];
    const ropePath = visibleRope.map(run => run.map((point, index) => `${index ? "L" : "M"}${point[0]} ${point[1]}`).join(" ")).join(" ");
    const continuousRope = `<path class="source61-volume-e2-rope${solved ? " is-solved" : ""}" d="${ropePath}" style="fill:none;stroke:#111;stroke-width:5;stroke-linejoin:miter;stroke-linecap:butt" data-visual-element="${role}-continuous-rope" data-rope-join="${joinX},${joinY}" data-rope-style="surface-cross" data-rope-loop-count="2"/>`;
    const knot = solved ? circle(joinX, joinY, 5, `source61-volume-e2-rope-knot is-solved`, `${role}-rope-knot`) : circle(joinX, joinY, 0.1, "source61-volume-e2-rope-knot", `${role}-rope-knot`).replace("<circle ", '<circle style="fill:none;stroke:none" ');
    // 원본 Mission 2 그림에는 "매듭" 글자가 없으므로 답 그림에만 적는다.
    const knotLabel = solved ? text(joinX + 9, joinY - 8, "매듭", "source61-volume-e2-note", "start") : "";
    const dimensions = solved && dimensionText ? text(x + width / 2, y + height + 25, dimensionText, "source61-volume-e2-answer-label") : "";
    const shade = (markup, fill) => markup.replace("<polygon ", `<polygon style="fill:${fill};stroke:#111;stroke-width:1.3" `);
    return `${shade(polygon(front, `source61-volume-e2-box${solved ? " is-solved" : ""}`, `${role}-front`), "#bdbdbd")}${shade(polygon(top, "source61-volume-e2-box-top", `${role}-top`), "#fff")}${shade(polygon(side, "source61-volume-e2-box-side", `${role}-side`), "#8e8e8e")}${continuousRope}${knot}${knotLabel}${dimensions}`;
  };

  const ropeSvg = (data, poolIndex, solved) => {
    // 2026-11-30 원본 대조: 원본 Mission 2의 두 상자는 단 너비의 절반 가까이 되게 크게 그려져 있어 비율을 유지한 채 키운다.
    const boxScale = 118 / Math.max(data.side, data.height);
    const cube = { side: data.side * boxScale, x: 80, y: 62 + (data.height - data.side) * boxScale };
    const cuboid = { s: data.side * boxScale, h: data.height * boxScale, x: 380, y: 62 };
    const cubeMeasure = solved ? `밑면 한 변 ${data.side}cm · 높이 ${data.side}cm` : "";
    const cuboidMeasure = solved ? `밑면 한 변 ${data.side}cm · 높이 ${data.height}cm` : "";
    const cubeBase = solved ? `가로 둘레 4×${data.side}cm=${4 * data.side}cm` : "";
    const cubeVertical = solved ? `위아래 둘레 2×${data.side}cm+2×${data.side}cm=${4 * data.side}cm` : "";
    const cuboidBase = solved ? `가로 둘레 4×${data.side}cm=${4 * data.side}cm` : "";
    const cuboidVertical = solved ? `위아래 둘레 2×${data.side}cm+2×${data.height}cm=${2 * data.side + 2 * data.height}cm` : "";
    const problemLengths = data.level === 0
      ? `${text(170, 226, `가에서 사용한 끈 ${data.cubeUsed}cm`, "source61-volume-e2-note")}${text(470, 226, `나에서 사용한 끈 ${data.cuboidUsed}cm`, "source61-volume-e2-note")}`
      : data.level === 2
        ? `${text(170, 226, `전체 끈 ${data.rope}cm · 가에서 남은 끈 ${data.cubeLeft}cm`, "source61-volume-e2-note")}${text(470, 226, `나는 가보다 사용한 끈이 ${data.usedDifference}cm 더 김`, "source61-volume-e2-note")}`
        : "";
    const answerDetails = `${text(170, 226, cubeMeasure, "source61-volume-e2-answer-label")}${text(170, 248, cubeBase, "source61-volume-e2-answer-label")}${text(170, 270, cubeVertical, "source61-volume-e2-answer-label")}${text(470, 226, cuboidMeasure, "source61-volume-e2-answer-label")}${text(470, 248, cuboidBase, "source61-volume-e2-answer-label")}${text(470, 270, cuboidVertical, "source61-volume-e2-answer-label")}${text(170, 304, `가 전체 끈 길이 8×${data.side}cm=${8 * data.side}cm`, "source61-volume-e2-answer-label")}${text(470, 304, `나 전체 끈 길이 6×${data.side}cm+2×${data.height}cm=${6 * data.side + 2 * data.height}cm`, "source61-volume-e2-answer-label")}`;
    const content = `${text(170, 24, solved ? "가: 정육면체 상자" : "가", "source61-volume-e2-title")}${text(470, 24, solved ? "나: 밑면이 정사각형인 직육면체" : "나", "source61-volume-e2-title")}${cuboidBody(cube.x, cube.y, cube.side, cube.side, 34, solved, "cube", cubeMeasure)}${cuboidBody(cuboid.x, cuboid.y, cuboid.s, cuboid.h, 34, solved, "cuboid", cuboidMeasure)}${solved ? answerDetails : problemLengths}`;
    return svg("rope-wrapped-box", { values: [data.rope, data.cubeLeft, data.cuboidLeft, data.side, data.height, data.volume], level: data.level }, poolIndex, solved, content, ["cube-continuous-rope", "cuboid-continuous-rope", "cube-rope-knot", "cuboid-rope-knot", "cube-front", "cuboid-front"], 640, solved || data.level ? 345 : 225);
  };

  const twoLoopRopeSvg = (data, poolIndex, solved) => {
    const path = (segments, className, role, loop) => `<path class="${className}${solved ? " is-solved" : ""}" d="${segments.map(segment => segment.map((point, index) => `${index ? "L" : "M"}${point[0]} ${point[1]}`).join(" ")).join(" ")}" data-visual-element="${role}" data-rope-loop="${loop}"/>`;
    const midpoint = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const box = (x, y, role, loops) => {
      const width = 92;
      const height = 68;
      const dx = 32;
      const dy = -20;
      const frontTopLeft = [x, y];
      const frontTopRight = [x + width, y];
      const frontBottomRight = [x + width, y + height];
      const frontBottomLeft = [x, y + height];
      const backTopLeft = [x + dx, y + dy];
      const backTopRight = [x + width + dx, y + dy];
      const backBottomRight = [x + width + dx, y + height + dy];
      const backBottomLeft = [x + dx, y + height + dy];
      const faces = `${polygon([frontTopLeft, frontTopRight, frontBottomRight, frontBottomLeft], "source61-volume-e2-box", `${role}-front`)}${polygon([frontTopLeft, backTopLeft, backTopRight, frontTopRight], "source61-volume-e2-box-top", `${role}-top`)}${polygon([frontTopRight, backTopRight, backBottomRight, frontBottomRight], "source61-volume-e2-box-side", `${role}-side`)}`;
      const depthHeight = () => {
        const frontTop = midpoint(frontTopLeft, frontTopRight);
        const backTop = midpoint(backTopLeft, backTopRight);
        const backBottom = midpoint(backBottomLeft, backBottomRight);
        const frontBottom = midpoint(frontBottomLeft, frontBottomRight);
        return `${path([[frontTop, backTop], [frontTop, frontBottom]], "source61-volume-e2-rope", `${role}-depth-height-visible`, "depth-height")}${path([[backTop, backBottom], [backBottom, frontBottom]], "source61-volume-e2-rope-hidden", `${role}-depth-height-hidden`, "depth-height")}`;
      };
      const widthHeight = () => {
        const topLeft = midpoint(frontTopLeft, backTopLeft);
        const topRight = midpoint(frontTopRight, backTopRight);
        const bottomRight = midpoint(frontBottomRight, backBottomRight);
        const bottomLeft = midpoint(frontBottomLeft, backBottomLeft);
        return `${path([[topLeft, topRight], [topRight, bottomRight]], "source61-volume-e2-rope", `${role}-width-height-visible`, "width-height")}${path([[bottomRight, bottomLeft], [bottomLeft, topLeft]], "source61-volume-e2-rope-hidden", `${role}-width-height-hidden`, "width-height")}`;
      };
      const widthDepth = () => {
        const frontLeft = midpoint(frontTopLeft, frontBottomLeft);
        const frontRight = midpoint(frontTopRight, frontBottomRight);
        const backRight = midpoint(backTopRight, backBottomRight);
        const backLeft = midpoint(backTopLeft, backBottomLeft);
        return `${path([[frontLeft, frontRight], [frontRight, backRight]], "source61-volume-e2-rope", `${role}-width-depth-visible`, "width-depth")}${path([[backRight, backLeft], [backLeft, frontLeft]], "source61-volume-e2-rope-hidden", `${role}-width-depth-hidden`, "width-depth")}`;
      };
      const ropeMarkup = `${loops.includes("depth-height") ? depthHeight() : ""}${loops.includes("width-height") ? widthHeight() : ""}${loops.includes("width-depth") ? widthDepth() : ""}`;
      const dimensions = solved && role === "box-c" ? `${line(frontBottomLeft[0], frontBottomLeft[1] + 13, frontBottomRight[0], frontBottomRight[1] + 13, "source61-volume-e2-dimension", "two-loop-width-dimension")}${text(x + width / 2, y + height + 30, `가로 ${data.width}cm`, "source61-volume-e2-answer-label")}${line(x - 13, y, x - 13, y + height, "source61-volume-e2-dimension", "two-loop-height-dimension")}${text(x - 18, y + height / 2 + 4, `높이 ${data.height}cm`, "source61-volume-e2-answer-label", "end")}${path([[frontTopRight, backTopRight]], "source61-volume-e2-dimension", "two-loop-depth-dimension", "dimension")}${text(x + width + dx / 2, y + dy - 8, `깊이 ${data.depth}cm`, "source61-volume-e2-answer-label")}` : "";
      return `${opaqueFaces(faces, true)}${opaqueRope(ropeMarkup, true)}${dimensions}`;
    };
    // 원본 예제 2-4는 세 상자 아래에 끈 길이(28cm 등)만 적고 가·나·다 이름이 없다.
    const caption = (x, title, first = "", second = "") => `${solved ? text(x, 26, title, "source61-volume-e2-title") : ""}${first ? text(x, 202, first, solved ? "source61-volume-e2-answer-label" : "source61-volume-e2-note") : ""}${second ? text(x, 232, second, solved ? "source61-volume-e2-answer-label" : "source61-volume-e2-note") : ""}`;
    const aCaption = solved ? [`깊이+높이 = ${data.depthHeight}cm`, `2배 = ${data.ropeA}cm`] : [`${data.ropeA}cm`];
    const bCaption = solved ? [`가로+높이 = ${data.widthHeight}cm`, `2배 = ${data.ropeB}cm`] : [`${data.ropeB}cm`];
    const cCaption = solved ? [] : [`${data.ropeC}cm`];
    const answerSummary = solved ? `${rect(56, 252, 528, 96, "source61-volume-e2-card-solved", "two-loop-answer-card")}${text(320, 278, `나의 고리 ${data.ropeB}cm + 수평 고리 ${data.horizontalRope}cm = 다의 끈 ${data.ropeC}cm`, "source61-volume-e2-answer-label")}${text(320, 308, `가로 ${data.width}cm · 깊이 ${data.depth}cm · 높이 ${data.height}cm`, "source61-volume-e2-answer-label")}${text(320, 338, `부피 ${data.width}×${data.depth}×${data.height}=${num(data.volume)}cm³`, "source61-volume-e2-answer-label")}` : "";
    const twoLoopType = `<style>.source61-volume-e2-diagram[data-model-key="two-loop-rope-box"] .source61-volume-e2-title{font-size:24px}.source61-volume-e2-diagram[data-model-key="two-loop-rope-box"] .source61-volume-e2-note{font-size:22px}.source61-volume-e2-diagram[data-model-key="two-loop-rope-box"] .source61-volume-e2-answer-label{font-size:22px}</style>`;
    const content = `${twoLoopType}${box(20, 90, "box-a", ["depth-height"])}${box(240, 90, "box-b", ["width-height"])}${box(460, 90, "box-c", ["width-height", "width-depth"])}${caption(100, "가", ...aCaption)}${caption(305, "나", ...bCaption)}${caption(525, "다", ...cCaption)}${answerSummary}`;
    const required = [
      "box-a-front", "box-a-top", "box-a-side", "box-a-depth-height-visible", "box-a-depth-height-hidden",
      "box-b-front", "box-b-top", "box-b-side", "box-b-width-height-visible", "box-b-width-height-hidden",
      "box-c-front", "box-c-top", "box-c-side", "box-c-width-height-visible", "box-c-width-height-hidden", "box-c-width-depth-visible", "box-c-width-depth-hidden"
    ];
    if (solved) required.push("two-loop-width-dimension", "two-loop-height-dimension", "two-loop-depth-dimension", "two-loop-answer-card");
    return svg("two-loop-rope-box", { values: [data.width, data.depth, data.height, data.ropeA, data.ropeB, data.ropeC], level: data.level }, poolIndex, solved, content, required, 640, 352);
  };

  const threeRopeSvg = (data, poolIndex, solved) => {
    const path = (points, className, role) => `<path class="${className}${solved ? " is-solved" : ""}" d="${points.map((point, index) => `${index ? "L" : "M"}${point[0]} ${point[1]}`).join(" ")}" data-visual-element="${role}"/>`;
    const segmentedPath = (segments, className, role) => `<path class="${className}${solved ? " is-solved" : ""}" d="${segments.map(segment => segment.map((point, index) => `${index ? "L" : "M"}${point[0]} ${point[1]}`).join(" ")).join(" ")}" data-visual-element="${role}"/>`;
    const midpoint = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const box = (x, y, role, loops) => {
      const width = 96;
      const height = 72;
      const dx = 34;
      const dy = -22;
      const frontTopLeft = [x, y];
      const frontTopRight = [x + width, y];
      const frontBottomRight = [x + width, y + height];
      const frontBottomLeft = [x, y + height];
      const backTopLeft = [x + dx, y + dy];
      const backTopRight = [x + width + dx, y + dy];
      const backBottomRight = [x + width + dx, y + height + dy];
      const backBottomLeft = [x + dx, y + height + dy];
      const faces = `${polygon([frontTopLeft, frontTopRight, frontBottomRight, frontBottomLeft], "source61-volume-e2-box", `${role}-front`)}${polygon([frontTopLeft, backTopLeft, backTopRight, frontTopRight], "source61-volume-e2-box-top", `${role}-top`)}${polygon([frontTopRight, backTopRight, backBottomRight, frontBottomRight], "source61-volume-e2-box-side", `${role}-side`)}`;
      const depthHeight = () => {
        const frontTop = midpoint(frontTopLeft, frontTopRight);
        const backTop = midpoint(backTopLeft, backTopRight);
        const backBottom = midpoint(backBottomLeft, backBottomRight);
        const frontBottom = midpoint(frontBottomLeft, frontBottomRight);
        return `${segmentedPath([[frontTop, backTop], [frontTop, frontBottom]], "source61-volume-e2-rope", `${role}-depth-height-visible`)}${segmentedPath([[backTop, backBottom], [backBottom, frontBottom]], "source61-volume-e2-rope-hidden", `${role}-depth-height-hidden`)}`;
      };
      const widthHeight = () => {
        const topLeft = midpoint(frontTopLeft, backTopLeft);
        const topRight = midpoint(frontTopRight, backTopRight);
        const bottomRight = midpoint(frontBottomRight, backBottomRight);
        const bottomLeft = midpoint(frontBottomLeft, backBottomLeft);
        return `${segmentedPath([[topLeft, topRight], [topRight, bottomRight]], "source61-volume-e2-rope", `${role}-width-height-visible`)}${segmentedPath([[bottomRight, bottomLeft], [bottomLeft, topLeft]], "source61-volume-e2-rope-hidden", `${role}-width-height-hidden`)}`;
      };
      const widthDepth = () => {
        const frontLeft = midpoint(frontTopLeft, frontBottomLeft);
        const frontRight = midpoint(frontTopRight, frontBottomRight);
        const backRight = midpoint(backTopRight, backBottomRight);
        const backLeft = midpoint(backTopLeft, backBottomLeft);
        return `${segmentedPath([[frontLeft, frontRight], [frontRight, backRight]], "source61-volume-e2-rope", `${role}-width-depth-visible`)}${segmentedPath([[backRight, backLeft], [backLeft, frontLeft]], "source61-volume-e2-rope-hidden", `${role}-width-depth-hidden`)}`;
      };
      const ropeMarkup = `${loops.includes("depth-height") ? depthHeight() : ""}${loops.includes("width-height") ? widthHeight() : ""}${loops.includes("width-depth") ? widthDepth() : ""}`;
      const dimensions = solved && role === "box-c" ? `${line(frontBottomLeft[0], frontBottomLeft[1] + 12, frontBottomRight[0], frontBottomRight[1] + 12, "source61-volume-e2-dimension", "box-width-dimension")}${text(x + width / 2, y + height + 28, `${data.width}cm`, "source61-volume-e2-answer-label")}${line(x - 12, y, x - 12, y + height, "source61-volume-e2-dimension", "box-height-dimension")}${text(x - 18, y + height / 2 + 4, `${data.height}cm`, "source61-volume-e2-answer-label", "end")}${path([frontTopRight, backTopRight], "source61-volume-e2-dimension", "box-depth-dimension")}${text(x + width + dx / 2, y + dy - 8, `${data.depth}cm`, "source61-volume-e2-answer-label")}` : "";
      return `${opaqueFaces(faces)}${opaqueRope(ropeMarkup)}${dimensions}`;
    };
    const easy = data.level === 0;
    const hard = data.level === 2;
    const caption = (x, title, first, second = "") => `${text(x, 30, title, "source61-volume-e2-title")}${text(x, 214, first, solved ? "source61-volume-e2-answer-label" : "source61-volume-e2-note")}${second ? text(x, 244, second, solved ? "source61-volume-e2-answer-label" : "source61-volume-e2-note") : ""}`;
    const aCaption = solved ? [`세로+높이=${data.ropeA / 2}cm`, `2배=${data.ropeA}cm`] : easy ? [`끈 ${data.ropeA}cm`, "세로+높이의 2배"] : [`${data.ropeA}cm`, ""];
    const bCaption = solved ? [`가로+높이=${data.ropeB / 2}cm`, `2배=${data.ropeB}cm`] : easy ? [`끈 ${data.ropeB}cm`, "가로+높이의 2배"] : [`${data.ropeB}cm`, ""];
    const cCaption = solved ? [`세 변의 합=${data.sideSum}cm`, `4배=${data.ropeC}cm`] : hard ? ["가·나의 합보다", `${data.hardDifference}cm 더 김`] : easy ? [`끈 ${data.ropeC}cm`, "세 변의 합의 4배"] : [`${data.ropeC}cm`, ""];
    const answerSummary = solved ? `${text(320, 284, `가로 ${data.width}cm · 세로 ${data.depth}cm · 높이 ${data.height}cm`, "source61-volume-e2-answer-label")}${text(320, 314, `부피 ${data.width}×${data.depth}×${data.height}=${num(data.volume)}cm³`, "source61-volume-e2-answer-label")}` : "";
    const content = `${box(35, 88, "box-a", ["depth-height"])}${box(250, 88, "box-b", ["width-height"])}${box(465, 88, "box-c", ["depth-height", "width-height", "width-depth"])}${caption(100, "가", ...aCaption)}${caption(315, "나", ...bCaption)}${caption(530, "다", ...cCaption)}${answerSummary}`;
    const required = [
      "box-a-front", "box-a-top", "box-a-side", "box-a-depth-height-visible", "box-a-depth-height-hidden",
      "box-b-front", "box-b-top", "box-b-side", "box-b-width-height-visible", "box-b-width-height-hidden",
      "box-c-front", "box-c-top", "box-c-side", "box-c-depth-height-visible", "box-c-depth-height-hidden",
      "box-c-width-height-visible", "box-c-width-height-hidden", "box-c-width-depth-visible", "box-c-width-depth-hidden"
    ];
    if (solved) required.push("box-width-dimension", "box-height-dimension", "box-depth-dimension");
    return svg("three-rope-box", { values: [data.width, data.height, data.depth, data.ropeA, data.ropeB, data.ropeC, data.volume], level: data.level }, poolIndex, solved, content, required, 640, 338);
  };

  const congruentStairSvg = (data, poolIndex, solved) => {
    const heights = data.columnHeights;
    const columns = heights.length;
    const maxLayers = Math.max(...heights);
    const cellWidth = 54;
    const cellHeight = 44;
    const depthX = 96;
    const depthY = -58;
    const canvasWidth = solved ? 420 : 460;
    const canvasHeight = solved ? 610 : 350;
    const baseX = solved ? 82 : 92;
    const baseY = solved ? 250 : 230;
    const solvedClass = solved ? " is-solved" : "";
    const profile = [[baseX, baseY], [baseX + columns * cellWidth, baseY], [baseX + columns * cellWidth, baseY - heights[columns - 1] * cellHeight]];
    for (let column = columns - 1; column >= 0; column -= 1) {
      const x = baseX + column * cellWidth;
      profile.push([x, baseY - heights[column] * cellHeight]);
      if (column > 0 && heights[column - 1] !== heights[column]) profile.push([x, baseY - heights[column - 1] * cellHeight]);
    }
    const backProfile = profile.map(([x, y]) => [x + depthX, y + depthY]);
    const backFace = polygon(backProfile, `source61-volume-e2-box-side${solvedClass}`, "congruent-stair-back-profile");
    const topFaces = heights.map((height, column) => {
      const x1 = baseX + column * cellWidth;
      const x2 = x1 + cellWidth;
      const y = baseY - height * cellHeight;
      return polygon([[x1, y], [x1 + depthX, y + depthY], [x2 + depthX, y + depthY], [x2, y]], `source61-volume-e2-box-top${solvedClass}`, "congruent-stair-top-face");
    }).join("");
    const riserFaces = heights.map((height, column) => {
      const nextHeight = column === columns - 1 ? 0 : heights[column + 1];
      if (height === nextHeight) return "";
      const x = baseX + (column + 1) * cellWidth;
      const top = baseY - height * cellHeight;
      const bottom = baseY - nextHeight * cellHeight;
      return polygon([[x, top], [x + depthX, top + depthY], [x + depthX, bottom + depthY], [x, bottom]], `source61-volume-e2-face${solvedClass}`, "congruent-stair-riser-face");
    }).join("");
    const depthGrid = heights.map((height, column) => {
      const x1 = baseX + column * cellWidth;
      const x2 = x1 + cellWidth;
      const y = baseY - height * cellHeight;
      return Array.from({ length: data.depthRows - 1 }, (_, index) => {
        const ratio = (index + 1) / data.depthRows;
        return line(x1 + depthX * ratio, y + depthY * ratio, x2 + depthX * ratio, y + depthY * ratio, "source61-volume-e2-grid", "congruent-stair-depth-grid");
      }).join("");
    }).join("");
    const riserGrid = heights.map((height, column) => {
      const nextHeight = column === columns - 1 ? 0 : heights[column + 1];
      if (height === nextHeight) return "";
      const x = baseX + (column + 1) * cellWidth;
      const top = baseY - height * cellHeight;
      const bottom = baseY - nextHeight * cellHeight;
      return Array.from({ length: data.depthRows - 1 }, (_, index) => {
        const ratio = (index + 1) / data.depthRows;
        return line(x + depthX * ratio, top + depthY * ratio, x + depthX * ratio, bottom + depthY * ratio, "source61-volume-e2-grid", "congruent-stair-riser-grid");
      }).join("");
    }).join("");
    const frontCells = heights.map((height, column) => Array.from({ length: height }, (_, layer) => rect(
      baseX + column * cellWidth,
      baseY - (layer + 1) * cellHeight,
      cellWidth,
      cellHeight,
      `source61-volume-e2-stair-cell${solvedClass}`,
      "congruent-stair-front-cell"
    )).join("")).join("");
    const profileOutline = `<path class="source61-volume-e2-${solved ? "perimeter is-solved" : "outline"}" d="${profile.map(([x, y], index) => `${index ? "L" : "M"}${x} ${y}`).join(" ")} Z" data-visual-element="congruent-stair-profile-outline" data-cell-count="${data.profileCells}"/>`;
    const lengthDimension = `${line(baseX, baseY + 16, baseX + columns * cellWidth, baseY + 16, "source61-volume-e2-dimension", "congruent-stair-length-dimension")}${line(baseX, baseY, baseX, baseY + 16, "source61-volume-e2-extension", "congruent-stair-length-start")}${line(baseX + columns * cellWidth, baseY, baseX + columns * cellWidth, baseY + 16, "source61-volume-e2-extension", "congruent-stair-length-end")}${text(baseX + columns * cellWidth / 2, baseY + 40, `${data.totalLength}cm`, "source61-volume-e2-measure")}`;
    const heightDimension = `${line(baseX - 18, baseY, baseX - 18, baseY - maxLayers * cellHeight, "source61-volume-e2-dimension", "congruent-stair-height-dimension")}${line(baseX - 18, baseY, baseX, baseY, "source61-volume-e2-extension", "congruent-stair-height-start")}${line(baseX - 18, baseY - maxLayers * cellHeight, baseX, baseY - maxLayers * cellHeight, "source61-volume-e2-extension", "congruent-stair-height-end")}${text(baseX - 8, baseY - maxLayers * cellHeight / 2 + 5, `${data.totalHeight}cm`, "source61-volume-e2-measure", "end")}`;
    const depthDimension = `${line(baseX, baseY - maxLayers * cellHeight, baseX + depthX, baseY - maxLayers * cellHeight + depthY, "source61-volume-e2-dimension", "congruent-stair-depth-dimension")}${text(baseX + depthX / 2, baseY - maxLayers * cellHeight + depthY / 2 - 10, `${data.totalDepth}cm`, "source61-volume-e2-measure")}`;
    const levelLabels = solved ? heights.map((height, column) => text(baseX + (column + 0.5) * cellWidth, baseY - height * cellHeight - 12, `${height}층`, "source61-volume-e2-answer-label")).join("") : "";
    const answerCard = solved ? `${rect(20, 320, 380, 270, "source61-volume-e2-card-solved", "congruent-stair-answer-card")}${text(40, 350, "그림의 칸과 실제 길이로 확인", "source61-volume-e2-title", "start")}${text(40, 380, `앞면 ${heights.join("+")}=${data.profileCells}칸`, "source61-volume-e2-answer-label", "start")}${text(40, 406, `깊이 ${data.depthRows}줄 → 조각 ${data.blockCount}개`, "source61-volume-e2-answer-label", "start")}${text(40, 432, `가득 채우면 ${data.columnCount}×${data.depthRows}×${data.maxLayers}=${data.boundingCellCount}칸`, "source61-volume-e2-note", "start")}${text(40, 458, `한 조각 부피 ${num(data.totalLength * data.totalDepth * data.totalHeight)}÷${data.boundingCellCount}=${num(data.blockVolume)}cm³`, "source61-volume-e2-note", "start")}${text(40, 484, `부피 ${data.blockCount}×${num(data.blockVolume)}=${num(data.volume)}cm³`, "source61-volume-e2-answer-label", "start")}${line(38, 502, 382, 502, "source61-volume-e2-fold", "congruent-stair-answer-rule")}${text(40, 528, `앞·뒤 ${num(data.frontBackArea)}cm² · 위·아래 ${num(data.topBottomArea)}cm²`, "source61-volume-e2-note", "start")}${text(40, 554, `양 끝과 계단 면 ${num(data.stepEndArea)}cm²`, "source61-volume-e2-note", "start")}${text(40, 580, `겉넓이 ${num(data.surface)}cm²`, "source61-volume-e2-answer-label", "start")}` : "";
    const guide = !solved && data.level === 0 ? text(canvasWidth / 2, 324, `앞면 ${heights.join("+")}칸 · 깊이 ${data.depthRows}줄`, "source61-volume-e2-note") : "";
    const content = `${solved ? text(canvasWidth / 2, 24, "같은 직육면체로 쌓은 계단", "source61-volume-e2-title") : ""}${backFace}${topFaces}${riserFaces}${depthGrid}${riserGrid}${frontCells}${profileOutline}${lengthDimension}${heightDimension}${depthDimension}${levelLabels}${answerCard}${guide}`;
    const required = [
      "congruent-stair-back-profile", "congruent-stair-top-face", "congruent-stair-riser-face",
      "congruent-stair-depth-grid", "congruent-stair-riser-grid", "congruent-stair-front-cell",
      "congruent-stair-profile-outline", "congruent-stair-length-dimension", "congruent-stair-height-dimension",
      "congruent-stair-depth-dimension"
    ];
    if (solved) required.push("congruent-stair-answer-card", "congruent-stair-answer-rule");
    return svg("congruent-block-stair", { values: [data.totalLength, data.totalDepth, data.totalHeight, data.depthRows, ...heights, data.blockCount, data.volume, data.surface], level: data.level }, poolIndex, solved, content, required, canvasWidth, canvasHeight);
  };

  const earthworkSvg = (data, poolIndex, solved) => {
    // 원문 그림처럼 앞에서 본 단면(밑변·높이·윗변)을 앞에 두고 안쪽 길이는 왼쪽 위로 그린 입체입니다.
    const facts = earthworkFacts(data);
    const k = Math.min(330 / data.width, 180 / data.highHeight);
    const originX = 232;
    const originY = 300;
    const back = [-128, -100];
    const P = (x, y, z) => [Math.round((originX + x * k + z * back[0]) * 10) / 10, Math.round((originY - y * k + z * back[1]) * 10) / 10];
    const W = data.width, H = data.highHeight, L = data.lowHeight;
    const slopeTopX = data.highTop;
    const slopeBottomX = W - data.lowTop;
    const profile = [[0, 0], [W, 0], [W, L], [slopeBottomX, L], [slopeTopX, H], [0, H]];
    const solvedClass = solved ? " is-solved" : "";
    const faces = [
      polygon([P(slopeBottomX, L, 0), P(W, L, 0), P(W, L, 1), P(slopeBottomX, L, 1)], `source61-volume-e2-soil-low${solvedClass}`, "earthwork-low-top"),
      polygon([P(slopeTopX, H, 0), P(slopeBottomX, L, 0), P(slopeBottomX, L, 1), P(slopeTopX, H, 1)], `source61-volume-e2-soil-cliff${solvedClass}`, "earthwork-slope-face"),
      polygon([P(0, H, 0), P(slopeTopX, H, 0), P(slopeTopX, H, 1), P(0, H, 1)], `source61-volume-e2-soil-high${solvedClass}`, "earthwork-high-top"),
      polygon([P(0, 0, 0), P(0, H, 0), P(0, H, 1), P(0, 0, 1)], `source61-volume-e2-soil-low${solvedClass}`, "earthwork-side-face"),
      polygon(profile.map(([x, y]) => P(x, y, 0)), `source61-volume-e2-soil-front${solvedClass}`, "earthwork-front-profile")
    ].join("");
    const dimension = (from, to, role) => line(from[0], from[1], to[0], to[1], "source61-volume-e2-dimension", role);
    const offset = ([x, y], dx, dy) => [x + dx, y + dy];
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const backLeftBottom = P(0, 0, 1), backLeftTop = P(0, H, 1);
    const heightFrom = offset(backLeftBottom, -18, 0), heightTo = offset(backLeftTop, -18, 0);
    const depthFrom = offset(P(0, 0, 0), -14, 12), depthTo = offset(backLeftBottom, -14, 12);
    const widthFrom = offset(P(0, 0, 0), 0, 22), widthTo = offset(P(W, 0, 0), 0, 22);
    const lowHeightFrom = offset(P(W, 0, 0), 18, 0), lowHeightTo = offset(P(W, L, 0), 18, 0);
    const lowTopFrom = offset(P(slopeBottomX, L, 0), 0, -16), lowTopTo = offset(P(W, L, 0), 0, -16);
    const highTopFrom = offset(P(0, H, 0), 0, 18), highTopTo = offset(P(slopeTopX, H, 0), 0, 18);
    const dimensions = [
      dimension(heightFrom, heightTo, "earthwork-high-height-dimension"),
      text(heightFrom[0] - 8, mid(heightFrom, heightTo)[1] + 5, `${H}m`, "source61-volume-e2-measure", "end"),
      dimension(depthFrom, depthTo, "earthwork-depth-dimension"),
      text(mid(depthFrom, depthTo)[0] - 12, mid(depthFrom, depthTo)[1] + 14, `${data.depth}m`, "source61-volume-e2-measure", "end"),
      dimension(highTopFrom, highTopTo, "earthwork-high-top-dimension"),
      text(mid(highTopFrom, highTopTo)[0], highTopFrom[1] + 18, `${data.highTop}m`, "source61-volume-e2-measure"),
      dimension(lowTopFrom, lowTopTo, "earthwork-low-top-dimension"),
      !solved && data.level === 2 ? "" : text(mid(lowTopFrom, lowTopTo)[0], lowTopFrom[1] - 7, `${data.lowTop}m`, "source61-volume-e2-measure"),
      dimension(lowHeightFrom, lowHeightTo, "earthwork-low-height-dimension"),
      text(lowHeightFrom[0] + 8, mid(lowHeightFrom, lowHeightTo)[1] + 5, `${L}m`, "source61-volume-e2-measure", "start"),
      dimension(widthFrom, widthTo, "earthwork-width-dimension"),
      text(mid(widthFrom, widthTo)[0], widthFrom[1] + 18, `${W}m`, "source61-volume-e2-measure")
    ].join("");
    const highTopCenter = mid(P(0, H, 0), P(slopeTopX, H, 1));
    const lowTopCenter = mid(P(slopeBottomX, L, 0), P(W, L, 1));
    const regionLabels = `${text(highTopCenter[0], highTopCenter[1] + 6, "가", "source61-volume-e2-title")}${text(lowTopCenter[0], lowTopCenter[1] + 6, "나", "source61-volume-e2-title")}`;
    const finalH = facts.finalHeight;
    const slopeX = h => slopeTopX + (slopeBottomX - slopeTopX) * (H - h) / (H - L);
    const solvedOverlay = solved ? `${polygon([P(0, H, 0), P(slopeTopX, H, 0), P(slopeX(finalH), finalH, 0), P(0, finalH, 0)], "source61-volume-e2-soil-cut is-solved", "earthwork-cut-area")}${polygon([P(slopeX(finalH), finalH, 0), P(W, finalH, 0), P(W, L, 0), P(slopeBottomX, L, 0)], "source61-volume-e2-soil-fill is-solved", "earthwork-fill-area")}${line(...P(0, finalH, 0), ...P(W, finalH, 0), "source61-volume-e2-final-level is-solved", "earthwork-final-level")}${text(P(W, finalH, 0)[0] + 30, P(W, finalH, 0)[1] + 5, `${finalH}m`, "source61-volume-e2-answer-label", "start")}` : "";
    const answerCard = solved ? `${rect(38, 374, 564, 204, "source61-volume-e2-card-solved", "earthwork-answer-card")}${text(58, 404, "앞에서 본 단면으로 흙의 양 확인", "source61-volume-e2-title", "start")}${text(58, 438, `비스듬한 부분의 가로: ${W}-${data.highTop}-${data.lowTop}=${facts.slopeRun}m`, "source61-volume-e2-answer-label", "start")}${text(58, 470, `단면: ${data.highTop}×${H}+(${H}+${L})×${facts.slopeRun}÷2+${data.lowTop}×${L}=${num(facts.crossSection)}m²`, "source61-volume-e2-answer-label", "start")}${text(58, 502, `흙의 부피: ${num(facts.crossSection)}×${data.depth}=${num(facts.totalVolume)}m³`, "source61-volume-e2-answer-label", "start")}${text(58, 534, `나중 높이: ${num(facts.totalVolume)}÷(${W}×${data.depth})=${finalH}m`, "source61-volume-e2-answer-label", "start")}${text(58, 562, `깎은 단면 = 채운 단면 = ${num(facts.cutCrossSection)}m²`, "source61-volume-e2-note", "start")}` : "";
    const content = `${faces}${solvedOverlay}${dimensions}${regionLabels}${answerCard}`;
    const required = [
      "earthwork-front-profile", "earthwork-high-top", "earthwork-slope-face", "earthwork-low-top", "earthwork-side-face",
      "earthwork-high-height-dimension", "earthwork-depth-dimension", "earthwork-high-top-dimension",
      "earthwork-low-top-dimension", "earthwork-low-height-dimension", "earthwork-width-dimension"
    ];
    if (solved) required.push("earthwork-cut-area", "earthwork-fill-area", "earthwork-final-level", "earthwork-answer-card");
    return svg("earthwork-leveling", { values: [W, data.depth, H, data.highTop, data.lowTop, L, finalH], level: data.level }, poolIndex, solved, content, required, 640, solved ? 600 : 360);
  };

  const soilSolidsSvg = (data, poolIndex, solved) => {
    const facts = soilSolidsFacts(data);
    const board = (originX, originY, scale, heightScale, flat) => {
      const point = (x, y, z = 0) => [originX + x * scale + y * scale * 0.42, originY - y * scale * 0.42 - z * heightScale];
      const plan = [point(0, 0), point(data.boardLength, 0), point(data.boardLength, data.boardDepth), point(0, data.boardDepth)];
      const solid = (x, y, width, depth, height, role, label) => {
        const front = [point(x, y), point(x + width, y), point(x + width, y, height), point(x, y, height)];
        const side = [point(x + width, y), point(x + width, y + depth), point(x + width, y + depth, height), point(x + width, y, height)];
        const top = [point(x, y, height), point(x + width, y, height), point(x + width, y + depth, height), point(x, y + depth, height)];
        const hidden = `${line(...point(x, y + depth), ...point(x + width, y + depth), "source61-volume-e2-fold", `${role}-hidden-base`)}${line(...point(x, y + depth), ...point(x, y + depth, height), "source61-volume-e2-fold", `${role}-hidden-edge`)}`;
        return `${hidden}${polygon(front, `source61-volume-e2-soil-front${solved ? " is-solved" : ""}`, `${role}-front-face`)}${polygon(side, `source61-volume-e2-soil-cliff${solved ? " is-solved" : ""}`, `${role}-side-face`)}${polygon(top, `source61-volume-e2-soil-high${solved ? " is-solved" : ""}`, `${role}-top-face`)}${text((top[0][0] + top[2][0]) / 2, (top[0][1] + top[2][1]) / 2 + 4, label, solved ? "source61-volume-e2-answer-label" : "source61-volume-e2-title")}`;
      };
      const boardFace = `${polygon(plan, "source61-volume-e2-sheet", flat ? "flattened-board-plan" : "initial-board-plan")}${line(...plan[0], ...plan[1], "source61-volume-e2-outline", flat ? "flattened-board-front" : "initial-board-front")}${line(...plan[2], ...plan[3], "source61-volume-e2-fold", flat ? "flattened-board-hidden" : "initial-board-hidden")}`;
      return { point, boardFace, solid };
    };
    const initialOriginX = 30;
    const initialScale = Math.min(8, 275 / (data.boardLength + data.boardDepth * 0.42));
    const flatOriginX = 350;
    const flatScale = Math.min(6.4, 240 / (data.boardLength + data.boardDepth * 0.42));
    const initial = board(initialOriginX, 272, initialScale, 10, false);
    const flat = board(flatOriginX, 244, flatScale, 11, true);
    const cube = initial.solid(facts.cubeX, facts.cubeY, facts.cubeSide, facts.cubeSide, facts.cubeSide, "soil-cube", "가");
    const cuboid = initial.solid(facts.cuboidX, facts.cuboidY, data.cuboidLength, data.cuboidDepth, facts.doubledHeight / 2, "soil-cuboid", "나");
    const flatSolid = flat.solid(0, 0, data.boardLength, data.boardDepth, data.flatHeight, "flattened-soil", solved ? "고르게 편 흙" : "");
    const initialLengthY = 306;
    const initialDepthStart = initial.point(data.boardLength, 0);
    const initialDepthEnd = initial.point(data.boardLength, data.boardDepth);
    const cuboidStart = initial.point(facts.cuboidX, 0);
    const cuboidEnd = initial.point(facts.cuboidX + data.cuboidLength, 0);
    const cuboidDepthEnd = initial.point(facts.cuboidX, data.cuboidDepth);
    const gapEnd = initial.point(data.boardLength, 0);
    const flatLengthY = 262;
    const flatDepthStart = flat.point(data.boardLength, 0);
    const flatDepthEnd = flat.point(data.boardLength, data.boardDepth);
    const dimensions = [
      arcDim([initial.point(0, 0)[0], initial.point(0, 0)[1] + 20], [initial.point(data.boardLength, 0)[0], initial.point(data.boardLength, 0)[1] + 20], 14, "initial-board-length-dimension"),
      text(initialOriginX + data.boardLength * initialScale / 2, initialLengthY + 22, `${data.boardLength}cm`, "source61-volume-e2-measure", "middle", "initial-board-length-label"),
      arcDim(initialDepthStart, initialDepthEnd, 7, "initial-board-depth-dimension"),
      text(initialDepthEnd[0] + 12, initialDepthEnd[1] - 12, `${data.boardDepth}cm`, "source61-volume-e2-measure", "start", "initial-board-depth-label"),
      arcDim(cuboidStart, cuboidEnd, 8, "cuboid-length-dimension"),
      text((cuboidStart[0] + cuboidEnd[0]) / 2, cuboidStart[1] + 22, `${data.cuboidLength}cm`, "source61-volume-e2-measure", "middle", "cuboid-length-label"),
      arcDim(cuboidStart, cuboidDepthEnd, 6, "cuboid-depth-dimension", -1),
      text((cuboidStart[0] + cuboidDepthEnd[0]) / 2 - 8, (cuboidStart[1] + cuboidDepthEnd[1]) / 2 - 12, `${data.cuboidDepth}cm`, "source61-volume-e2-measure", "end", "cuboid-depth-label"),
      arcDim(cuboidEnd, gapEnd, 6, "right-gap-dimension"),
      text((cuboidEnd[0] + gapEnd[0]) / 2, cuboidEnd[1] - 12, `${data.rightGap}cm`, "source61-volume-e2-measure", "middle", "right-gap-label"),
      arcDim([flat.point(0, 0)[0], flat.point(0, 0)[1] + 14], [flat.point(data.boardLength, 0)[0], flat.point(data.boardLength, 0)[1] + 14], 12, "flattened-length-dimension"),
      text(flatOriginX + data.boardLength * flatScale / 2, flatLengthY + 22, `${data.boardLength}cm`, "source61-volume-e2-measure", "middle", "flattened-length-label"),
      arcDim(flatDepthStart, flatDepthEnd, 7, "flattened-depth-dimension"),
      text(Math.min(flatDepthEnd[0] + 12, 590), flatDepthEnd[1] - 10, `${data.boardDepth}cm`, "source61-volume-e2-measure", "start", "flattened-depth-label"),
      arcDim(flat.point(data.boardLength, 0), flat.point(data.boardLength, 0, data.flatHeight), 5, "flattened-height-dimension"),
      text(flat.point(data.boardLength, 0, data.flatHeight)[0] + 14, flat.point(data.boardLength, 0, data.flatHeight)[1] + 12, `${data.flatHeight}cm`, "source61-volume-e2-measure", "start", "flattened-height-label")
    ].join("");
    const mixedFraction = solved ? `<g data-visual-element="cuboid-height-mixed-fraction" class="is-solved"><text class="source61-volume-e2-answer-label" x="500" y="474" text-anchor="middle" data-visual-element="cuboid-height-whole">${facts.heightWhole}</text><text class="source61-volume-e2-answer-label" x="528" y="455" text-anchor="middle" data-visual-element="cuboid-height-numerator">1</text><line class="source61-volume-e2-line is-solved" x1="518" y1="465" x2="538" y2="465" data-visual-element="cuboid-height-fraction-bar"/><text class="source61-volume-e2-answer-label" x="528" y="487" text-anchor="middle" data-visual-element="cuboid-height-denominator">2</text><text class="source61-volume-e2-answer-label" x="560" y="474" text-anchor="start" data-visual-element="cuboid-height-unit">cm</text></g>` : "";
    const answerCard = solved ? `${rect(26, 350, 588, 150, "source61-volume-e2-card-solved", "soil-volume-answer-card")}${text(48, 377, "흙의 양은 그대로", "source61-volume-e2-title", "start")}${text(48, 404, `전체 흙 ${data.boardLength}×${data.boardDepth}×${data.flatHeight}=${facts.totalVolume}cm³`, "source61-volume-e2-answer-label", "start", "soil-total-volume-calc")}${text(48, 431, `가의 한 변 ${data.boardDepth}-${data.cuboidDepth}=${facts.cubeSide}cm`, "source61-volume-e2-answer-label", "start", "soil-cube-side-calc")}${text(48, 458, `가의 부피 ${facts.cubeSide}×${facts.cubeSide}×${facts.cubeSide}=${facts.cubeVolume}cm³`, "source61-volume-e2-answer-label", "start", "soil-cube-volume-calc")}${text(322, 404, `나의 밑면 ${data.cuboidLength}×${data.cuboidDepth}=${facts.cuboidBaseArea}cm²`, "source61-volume-e2-answer-label", "start", "soil-cuboid-base-area-calc")}${text(322, 431, `나의 부피 ${facts.totalVolume}-${facts.cubeVolume}=${facts.cuboidVolume}cm³`, "source61-volume-e2-answer-label", "start", "soil-cuboid-volume-calc")}${text(322, 474, `나의 높이 ${facts.cuboidVolume}÷${facts.cuboidBaseArea}=`, "source61-volume-e2-answer-label", "start", "soil-cuboid-height-calc")}${mixedFraction}` : "";
    // 원본 Mission 4는 두 그림 아래에 [그림1]·[그림2]만 적는다(제목 글귀 없음).
    const content = `${solved ? `${text(170, 25, "처음 쌓은 흙", "source61-volume-e2-title")}${text(490, 25, "모두 고르게 편 흙", "source61-volume-e2-title")}` : `${text(170, 384, "[그림 1]", "source61-volume-e2-title")}${text(490, 384, "[그림 2]", "source61-volume-e2-title")}`}${initial.boardFace}${cube}${cuboid}${flat.boardFace}${flatSolid}${dimensions}${answerCard}`;
    const required = [
      "initial-board-plan", "initial-board-front", "initial-board-hidden", "soil-cube-front-face", "soil-cube-side-face", "soil-cube-top-face", "soil-cube-hidden-base", "soil-cube-hidden-edge",
      "soil-cuboid-front-face", "soil-cuboid-side-face", "soil-cuboid-top-face", "soil-cuboid-hidden-base", "soil-cuboid-hidden-edge", "initial-board-length-dimension", "initial-board-depth-dimension", "cuboid-length-dimension", "cuboid-depth-dimension", "right-gap-dimension",
      "initial-board-length-label", "initial-board-depth-label", "cuboid-length-label", "cuboid-depth-label", "right-gap-label",
      "flattened-board-plan", "flattened-board-front", "flattened-board-hidden", "flattened-soil-front-face", "flattened-soil-side-face", "flattened-soil-top-face", "flattened-height-dimension", "flattened-length-dimension", "flattened-depth-dimension", "flattened-length-label", "flattened-depth-label", "flattened-height-label"
    ];
    if (solved) required.push("soil-volume-answer-card", "soil-total-volume-calc", "soil-cube-side-calc", "soil-cube-volume-calc", "soil-cuboid-base-area-calc", "soil-cuboid-volume-calc", "soil-cuboid-height-calc", "cuboid-height-mixed-fraction", "cuboid-height-whole", "cuboid-height-numerator", "cuboid-height-fraction-bar", "cuboid-height-denominator", "cuboid-height-unit");
    return svg("soil-solids-flattened-volume", { values: [data.boardLength, data.boardDepth, data.flatHeight, data.cuboidLength, data.cuboidDepth, data.rightGap, facts.cubeSide, facts.doubledHeight], level: data.level }, poolIndex, solved, content, required, 640, solved ? 520 : 395);
  };

  const wrappedTriangleSvg = (data, poolIndex, solved) => {
    const facts = wrappedTriangleFacts(data);
    const frontTopLeft = [118, 132];
    const frontTopRight = [398, 132];
    const frontBottomLeft = [118, 222];
    const frontBottomRight = [398, 222];
    const projection = [88, -66];
    const backTopLeft = [frontTopLeft[0] + projection[0], frontTopLeft[1] + projection[1]];
    const backTopRight = [frontTopRight[0] + projection[0], frontTopRight[1] + projection[1]];
    const backBottomRight = [frontBottomRight[0] + projection[0], frontBottomRight[1] + projection[1]];
    const backBottomLeft = [frontBottomLeft[0] + projection[0], frontBottomLeft[1] + projection[1]];
    const apexShare = 0.5;
    const apex = [backTopLeft[0] + (backTopRight[0] - backTopLeft[0]) * apexShare, backTopLeft[1]];
    // The intersections come from unfolding the top face beside the front face.
    const leftFoldShare = apexShare * facts.height / facts.unfoldedHeight;
    const rightFoldShare = 1 - (1 - apexShare) * facts.height / facts.unfoldedHeight;
    const foldLeft = [frontTopLeft[0] + (frontTopRight[0] - frontTopLeft[0]) * leftFoldShare, frontTopLeft[1]];
    const foldRight = [frontTopLeft[0] + (frontTopRight[0] - frontTopLeft[0]) * rightFoldShare, frontTopLeft[1]];
    const localStyle = `<style>.source61-volume-e2-diagram .wrapped-paper-front{fill:#91d5ea;fill-opacity:.78;stroke:#136d8a;stroke-width:2.4}.source61-volume-e2-diagram .wrapped-paper-top{fill:#b9e9f5;fill-opacity:.86;stroke:#136d8a;stroke-width:2.4}.source61-volume-e2-diagram .wrapped-paper-outline{fill:none;stroke:#136d8a;stroke-width:3;stroke-linejoin:round}.source61-volume-e2-diagram[data-model-key="cuboid-wrapped-triangle-paper-volume"] .source61-volume-e2-label,.source61-volume-e2-diagram[data-model-key="cuboid-wrapped-triangle-paper-volume"] .source61-volume-e2-measure{font-size:17px}.source61-volume-e2-diagram[data-model-key="cuboid-wrapped-triangle-paper-volume"] .source61-volume-e2-title{font-size:20px}.source61-volume-e2-diagram[data-model-key="cuboid-wrapped-triangle-paper-volume"] .source61-volume-e2-note{font-size:15px}.source61-volume-e2-diagram[data-model-key="cuboid-wrapped-triangle-paper-volume"] .source61-volume-e2-answer-label{font-size:17px}</style>`;
    const faces = `${polygon([frontTopLeft, frontTopRight, frontBottomRight, frontBottomLeft], "source61-volume-e2-box", "wrapped-box-front-face")}${polygon([frontTopLeft, backTopLeft, backTopRight, frontTopRight], "source61-volume-e2-box-top", "wrapped-box-top-face")}${polygon([frontTopRight, backTopRight, backBottomRight, frontBottomRight], "source61-volume-e2-box-side", "wrapped-box-right-face")}${line(...backTopLeft, ...backBottomLeft, "source61-volume-e2-fold", "wrapped-box-hidden-left")}${line(...backBottomLeft, ...backBottomRight, "source61-volume-e2-fold", "wrapped-box-hidden-bottom")}`;
    const paper = `${polygon([frontBottomLeft, frontBottomRight, foldRight, foldLeft], "wrapped-paper-front", "wrapped-paper-front-part")}${polygon([foldLeft, foldRight, apex], "wrapped-paper-top", "wrapped-paper-top-part")}${line(...frontBottomLeft, ...foldLeft, "wrapped-paper-outline", "wrapped-paper-left-edge")}${line(...foldLeft, ...apex, "wrapped-paper-outline", "wrapped-paper-left-top-edge")}${line(...apex, ...foldRight, "wrapped-paper-outline", "wrapped-paper-right-top-edge")}${line(...foldRight, ...frontBottomRight, "wrapped-paper-outline", "wrapped-paper-right-edge")}${line(...frontBottomLeft, ...frontBottomRight, "wrapped-paper-outline", "wrapped-paper-base-edge")}`;
    const vertexLabels = [
      [frontTopLeft, "ㄴ", -16, 4, "vertex-n"], [frontTopRight, "ㄷ", 12, -8, "vertex-d"], [frontBottomLeft, "ㅂ", -17, 6, "vertex-b"],
      [frontBottomRight, "ㅅ", 10, 19, "vertex-s"], [backTopLeft, "ㄱ", -15, -5, "vertex-g"], [backTopRight, "ㄹ", 10, -7, "vertex-r"],
      [backBottomRight, "ㅇ", 13, 8, "vertex-o"], [apex, "ㅈ", 0, -12, "vertex-j"]
    ].map(([point, label, dx, dy, role]) => text(point[0] + dx, point[1] + dy, label, "source61-volume-e2-label", "middle", role)).join("");
    // 원본 Mission 6 그림은 꼭짓점 이름(ㄱ~ㅈ, 종이가 모서리 ㄴㄷ과 만나는 점 ㅁ)만 적는다. 길이 관계·종이 넓이는 문제 글에 있으므로 답 그림에만 둔다.
    const pointM = solved ? "" : text(foldLeft[0] + 4, foldLeft[1] + 18, "ㅁ", "source61-volume-e2-label", "middle", "vertex-m");
    const relationLabels = !solved ? "" : `${text(258, 250, "ㄴㄷ = ㄷㅅ의 4배", "source61-volume-e2-measure", "middle", "width-ratio-label")}${text(622, 124, "ㄷㄹ = ㄷㅅ의 3배", "source61-volume-e2-measure", "end", "depth-ratio-label")}${text(258, 184, `종이 넓이 ${facts.paperArea}cm²`, "source61-volume-e2-title", "middle", "paper-area-label")}`;
    let answerPanel = "";
    if (solved) {
      const netBaseLeft = [78, 424];
      const netBaseRight = [326, 424];
      const netApex = [202, 286];
      const foot = [202, 424];
      answerPanel = `${rect(24, 268, 592, 258, "source61-volume-e2-card-solved", "wrapped-answer-card")}${text(44, 298, "종이를 한 평면에 펼쳐 보기", "source61-volume-e2-title", "start")}${polygon([netBaseLeft, netBaseRight, netApex], "wrapped-paper-top is-solved", "unfolded-paper-triangle")}${line(...netApex, ...foot, "source61-volume-e2-fold is-solved", "unfolded-paper-height")}${line(foot[0], foot[1], foot[0] + 15, foot[1], "source61-volume-e2-line is-solved", "unfolded-right-angle-horizontal")}${line(foot[0] + 15, foot[1], foot[0] + 15, foot[1] - 15, "source61-volume-e2-line is-solved", "unfolded-right-angle-vertical")}${text(202, 450, `밑변 ${facts.width}cm`, "source61-volume-e2-answer-label", "middle", "unfolded-base-label")}${text(218, 352, `높이 ${facts.height}+${facts.depth}=${facts.unfoldedHeight}cm`, "source61-volume-e2-answer-label", "start", "unfolded-height-label")}${text(356, 326, `${facts.paperArea}÷8=${facts.squareArea}`, "source61-volume-e2-answer-label", "start", "unit-square-area-calc")}${text(356, 358, `${data.unit}×${data.unit}=${facts.squareArea}`, "source61-volume-e2-answer-label", "start", "unit-length-calc")}${text(356, 398, `가로 ${facts.width}cm · 세로 ${facts.depth}cm`, "source61-volume-e2-answer-label", "start", "box-width-depth-calc")}${text(356, 430, `높이 ${facts.height}cm`, "source61-volume-e2-answer-label", "start", "box-height-calc")}${text(356, 474, `부피 ${facts.width}×${facts.depth}×${facts.height}`, "source61-volume-e2-answer-label", "start", "box-volume-expression")}${text(356, 504, `= ${num(facts.volume)}cm³`, "source61-volume-e2-answer-label", "start", "box-volume-answer")}`;
    }
    const content = `${localStyle}${solved ? text(320, 28, "직육면체와 펼친 종이로 답 확인", "source61-volume-e2-title") : ""}${faces}${paper}${vertexLabels}${pointM}${relationLabels}${answerPanel}`;
    const required = ["wrapped-box-front-face", "wrapped-box-top-face", "wrapped-box-right-face", "wrapped-paper-front-part", "wrapped-paper-top-part", "wrapped-paper-left-edge", "wrapped-paper-left-top-edge", "wrapped-paper-right-top-edge", "wrapped-paper-right-edge", "wrapped-paper-base-edge", "vertex-n", "vertex-d", "vertex-b", "vertex-s", "vertex-g", "vertex-r", "vertex-o", "vertex-j", ...(solved ? ["width-ratio-label", "depth-ratio-label", "paper-area-label"] : [])];
    if (solved) required.push("wrapped-answer-card", "unfolded-paper-triangle", "unfolded-paper-height", "unfolded-right-angle-horizontal", "unfolded-right-angle-vertical", "unfolded-base-label", "unfolded-height-label", "unit-square-area-calc", "unit-length-calc", "box-width-depth-calc", "box-height-calc", "box-volume-expression", "box-volume-answer");
    return svg("cuboid-wrapped-triangle-paper-volume", { values: [data.unit, facts.paperArea, facts.width, facts.depth, facts.height, facts.volume], level: data.level }, poolIndex, solved, content, required, 640, solved ? 548 : 282);
  };

  const stairSvg = (data, poolIndex, solved) => {
    // 원문 그림처럼 앞쪽과 오른쪽으로 10cm씩 내려가는 입체를 층별 직사각형으로 쌓아 그립니다.
    const c = 44;
    const originX = 150;
    const originY = 330;
    const P = (x, y, z) => [Math.round((originX + x * c + y * c * .55) * 10) / 10, Math.round((originY - z * c - y * c * .42) * 10) / 10];
    const layers = data.layers.map(item => ({ t: item.layer, X: item.across, Y: 5 - item.deep }));
    const solvedClass = solved ? " is-solved" : "";
    const groups = key => layers.reduce((list, item) => {
      const last = list[list.length - 1];
      if (last && last[0][key] === item[key]) last.push(item); else list.push([item]);
      return list;
    }, []);
    const fronts = groups("Y").map(group => {
      const Y = group[0].Y;
      const points = [[0, group[0].t - 1]];
      group.forEach(item => { points.push([item.X, item.t - 1], [item.X, item.t]); });
      points.push([0, group[group.length - 1].t]);
      return polygon(points.map(([x, z]) => P(x, Y, z)), `source61-volume-e2-face${solvedClass}`, "stair-front-face");
    }).join("");
    const rights = groups("X").map(group => {
      const X = group[0].X;
      const points = [[group[0].Y, group[0].t - 1], [5, group[0].t - 1], [5, group[group.length - 1].t]];
      [...group].reverse().forEach(item => { points.push([item.Y, item.t], [item.Y, item.t - 1]); });
      return polygon(points.map(([y, z]) => P(X, y, z)), `source61-volume-e2-box-side${solvedClass}`, "stair-right-face");
    }).join("");
    const tops = layers.map((item, index) => {
      const next = layers[index + 1];
      const points = next
        ? [[0, item.Y], [item.X, item.Y], [item.X, 5], [next.X, 5], [next.X, next.Y], [0, next.Y]]
        : [[0, item.Y], [item.X, item.Y], [item.X, 5], [0, 5]];
      return polygon(points.map(([x, y]) => P(x, y, item.t)), `source61-volume-e2-box-top${solvedClass}`, "stair-top-face");
    }).join("");
    const unitText = `${data.unit}cm`;
    const sideText = `${5 * data.unit}cm`;
    const dim = (from, to, label, dx, dy, anchor = "middle", role = "stair-unit-dimension") => {
      const a = P(...from), b = P(...to);
      return `${line(a[0], a[1], b[0], b[1], "source61-volume-e2-dimension", role)}${text((a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy, label, "source61-volume-e2-measure", anchor)}`;
    };
    const hideUnits = !solved && data.level === 2;
    const dimensions = (hideUnits ? [] : [
      dim([0, 0, 1], [0, 1, 1], unitText, -10, 2, "end"),
      dim([0, 1, 3], [0, 2, 3], unitText, -10, 2, "end"),
      dim([5, 0, 0], [5, 0, 1], unitText, -6, 5, "end"),
      dim([5, 1, 1], [5, 1, 2], unitText, -6, 5, "end"),
      dim([4, 1, 2], [4, 1, 3], unitText, -6, 5, "end"),
      dim([4, 2, 3], [4, 2, 4], unitText, -6, 5, "end"),
      dim([3, 2, 4], [3, 2, 5], unitText, -6, 5, "end"),
      dim([3, 5, 4], [4, 5, 4], unitText, 6, -8, "start"),
      dim([4, 5, 2], [5, 5, 2], unitText, 6, -8, "start")
    ]).concat([
      dim([0, 0, 0], [5, 0, 0], sideText, 0, 22, "middle", "stair-side-dimension"),
      dim([5, 0, 0], [5, 5, 0], sideText, 22, 16, "start", "stair-side-dimension")
    ]).join("");
    const u = data.unit;
    const table = solved ? `${rect(30, 372, 580, 214, `source61-volume-e2-card${solvedClass}`, "answer-table")}${text(48, 396, "층별 부피와 겉넓이 근거", "source61-volume-e2-title", "start")}${data.layers.map((item, index) => text(48, 420 + index * 22, `${item.layer}층: ${item.across * u}×${item.deep * u}×${u}=${num(data.layerVolumes[index])}cm³`, "source61-volume-e2-answer-label", "start")).join("")}${line(44, 528, 596, 528, "source61-volume-e2-fold", "answer-table-rule")}${text(48, 548, `부피 ${num(data.volume)}cm³`, "source61-volume-e2-answer-label", "start")}${text(48, 572, `겉넓이 ${num(data.topBottomArea)}+${num(data.frontBackArea)}+${num(data.sidesArea)}=${num(data.surface)}cm²`, "source61-volume-e2-answer-label", "start")}` : "";
    const content = `${tops}${fronts}${rights}${dimensions}${table}`;
    const required = ["stair-front-face", "stair-right-face", "stair-top-face", ...(hideUnits ? [] : ["stair-unit-dimension"]), "stair-side-dimension"];
    if (solved) required.push("answer-table", "answer-table-rule");
    return svg("two-way-stair-solid", { values: [data.unit, 5 * data.unit, data.volume, data.surface], level: data.level }, poolIndex, solved, content, required, 640, solved ? 600 : 360);
  };

  const build = (kind, data, poolIndex, solved, level) => {
    if (kind === "exploration") {
      const facts = explorationFacts(data);
      const model = { ...data, ...facts, level };
      const firstStep = level === 0
        ? `접은 뒤 밑면 가로 ${facts.baseWidth}cm와 세로 ${facts.baseHeight}cm가 주어졌고, 높이는 잘라 낸 정사각형의 한 변인 ${data.cut}cm입니다.`
        : level === 2
          ? `종이의 가로와 세로의 합은 ${facts.paperPerimeter}÷2=${data.width + data.height}cm입니다. 가로가 세로보다 ${facts.sideDifference}cm 더 기므로 가로는 (${data.width + data.height}+${facts.sideDifference})÷2=${data.width}cm, 세로는 ${data.width + data.height}-${data.width}=${data.height}cm입니다. 접은 뒤 밑면은 가로 ${data.width}-2×${data.cut}=${facts.baseWidth}cm, 세로 ${data.height}-2×${data.cut}=${facts.baseHeight}cm입니다.`
          : `접은 뒤 밑면은 가로 ${data.width}-2×${data.cut}=${facts.baseWidth}cm, 세로 ${data.height}-2×${data.cut}=${facts.baseHeight}cm이고, 높이는 ${data.cut}cm입니다.`;
      return { answer: `${num(facts.blockCount)}개`, visual: explorationSvg(model, poolIndex, solved), solution: `${firstStep} 따라서 1cm³ 정육면체의 개수는 ${facts.baseWidth}×${facts.baseHeight}×${data.cut}=${num(facts.blockCount)}개입니다.` };
    }
    if (kind === "example-1" || kind === "mission-1") {
      const facts = factorFacts(data);
      const model = { ...data, ...facts, level };
      const allCases = facts.triples.map(triple => triple.join("×")).join(", ");
      const differentCases = facts.allDifferent.map(triple => triple.join("×")).join(", ");
      const firstStep = level === 0
        ? `가장 짧은 변으로 가능한 길이가 ${facts.shortestCandidates.map(value => `${value}cm`).join(", ")}로 주어졌으므로, 각 길이부터 시작해 세 변의 길이를 작은 수부터 차례로 놓습니다.`
        : level === 2
          ? "먼저 서로 다른 직육면체의 모든 경우를 빠짐없이 찾고, 그중 세 변의 길이가 모두 다른 경우를 다시 가릅니다."
          : "세 변의 길이를 작은 수부터 차례로 놓고, 가능한 경우를 빠짐없이 찾습니다.";
      const ending = level === 2
        ? `모두 ${facts.triples.length}가지이고, 세 변의 길이가 모두 다른 경우는 ${differentCases}이므로 ${facts.allDifferent.length}가지입니다.`
        : `서로 다른 직육면체는 ${facts.triples.length}가지입니다.`;
      const answer = level === 2 ? `전체 ${facts.triples.length}가지, 세 변의 길이가 모두 다른 경우 ${facts.allDifferent.length}가지` : `${facts.triples.length}가지`;
      return { answer, visual: factorSvg(model, poolIndex, solved), solution: `${firstStep} 세 변의 곱이 ${data.cubes}가 되는 경우는 ${allCases}입니다. ${ending}` };
    }
    if (kind === "example-2") {
      const facts = congruentStairFacts(data);
      const monotone = data.columnHeights.every((height, index) => height > 0 && (!index || data.columnHeights[index - 1] >= height));
      if (!monotone || Math.abs(facts.exposedSurface - facts.surface) > 1e-8 || ![facts.blockCount, facts.blockVolume, facts.volume, facts.surface].every(Number.isInteger)) throw new Error("계단 직육면체의 칸·노출 면 계산이 한 답으로 정해지지 않습니다.");
      const model = { ...data, ...facts, level };
      const countStep = `앞에서 본 계단은 ${data.columnHeights.join("+")}=${facts.profileCells}칸이고 깊이 방향으로 ${data.depthRows}줄이므로 직육면체는 ${facts.profileCells}×${data.depthRows}=${facts.blockCount}개입니다.`;
      const firstStep = level === 0
        ? `앞면 ${data.columnHeights.join("+")}칸과 깊이 ${data.depthRows}줄이 주어졌습니다. ${countStep}`
        : level === 2
          ? `먼저 그림의 칸을 빠짐없이 셉니다. ${countStep}`
          : `그림을 앞면의 계단 칸과 뒤쪽 깊이 줄로 나누어 봅니다. ${countStep}`;
      const fullVolume = data.totalLength * data.totalDepth * data.totalHeight;
      const volumeStep = `전체 ${facts.boundingCellCount}칸을 가득 채운 직육면체의 부피는 ${data.totalLength}×${data.totalDepth}×${data.totalHeight}=${num(fullVolume)}cm³이므로 한 조각의 부피는 ${num(fullVolume)}÷${facts.boundingCellCount}=${num(facts.blockVolume)}cm³입니다. 따라서 부피는 ${facts.blockCount}×${num(facts.blockVolume)}=${num(facts.volume)}cm³입니다.`;
      const surfaceStep = `앞면과 뒷면의 넓이 합은 ${num(facts.frontBackArea)}cm², 위쪽과 아래쪽의 넓이 합은 ${num(facts.topBottomArea)}cm², 양 끝과 계단의 세로 면 넓이 합은 ${num(facts.stepEndArea)}cm²입니다. 따라서 겉넓이는 ${num(facts.frontBackArea)}+${num(facts.topBottomArea)}+${num(facts.stepEndArea)}=${num(facts.surface)}cm²입니다.`;
      const answer = level === 2 ? `직육면체 ${facts.blockCount}개, 겉넓이 ${num(facts.surface)}cm², 부피 ${num(facts.volume)}cm³` : `겉넓이 ${num(facts.surface)}cm², 부피 ${num(facts.volume)}cm³`;
      return { answer, visual: congruentStairSvg(model, poolIndex, solved), solution: `${firstStep} ${volumeStep} ${surfaceStep}` };
    }
    if (kind === "example-3") {
      const facts = earthworkFacts(data);
      if (!Number.isInteger(facts.finalHeight) || facts.slopeRun <= 0 || facts.heightCandidates.length !== 1 || facts.heightCandidates[0] !== facts.finalHeight || facts.cutCrossSection !== facts.fillCrossSection) throw new Error("흙을 옮긴 뒤의 높이가 한 자연수로 정해지지 않습니다.");
      const model = { ...data, ...facts, level };
      const firstStep = level === 0
        ? `비스듬한 부분의 가로 길이는 ${facts.slopeRun}m로 주어졌습니다.`
        : level === 2
          ? `낮은 부분의 윗변은 ${data.highTop}+${data.lowTop - data.highTop}=${data.lowTop}m이므로 비스듬한 부분의 가로 길이는 ${data.width}-${data.highTop}-${data.lowTop}=${facts.slopeRun}m입니다.`
          : `앞에서 본 단면에서 비스듬한 부분의 가로 길이는 ${data.width}-${data.highTop}-${data.lowTop}=${facts.slopeRun}m입니다.`;
      const crossSections = `앞에서 본 단면의 넓이는 높은 부분 ${data.highTop}×${data.highHeight}=${num(facts.highArea)}m², 비스듬한 부분 (${data.highHeight}+${data.lowHeight})×${facts.slopeRun}÷2=${num(facts.slopeArea)}m², 낮은 부분 ${data.lowTop}×${data.lowHeight}=${num(facts.lowArea)}m²를 더한 ${num(facts.crossSection)}m²입니다. 흙의 부피는 ${num(facts.crossSection)}×${data.depth}=${num(facts.totalVolume)}m³입니다.`;
      const leveling = `흙을 옮겨도 전체 부피는 같으므로 나중 높이는 ${num(facts.totalVolume)}÷(${data.width}×${data.depth})=${facts.finalHeight}m입니다. 다시 확인하면 깎은 쪽 단면 넓이와 채운 쪽 단면 넓이는 각각 ${num(facts.cutCrossSection)}m²로 같습니다.`;
      return { answer: `${facts.finalHeight}m`, visual: earthworkSvg(model, poolIndex, solved), solution: `${firstStep} ${crossSections} ${leveling}` };
    }
    if (kind === "example-4") {
      const facts = twoLoopRopeFacts(data);
      const expected = [data.width, data.depth, data.height];
      if (facts.candidates.length !== 1 || facts.candidates[0].some((value, index) => value !== expected[index])) throw new Error("두 고리 끈 조건에서 상자의 세 변이 하나로 정해지지 않습니다.");
      const model = { ...data, ...facts, level };
      const firstStep = level === 0
        ? `가의 끈 길이의 절반은 ${facts.ropeA}÷2=${facts.depthHeight}cm이고, 나의 끈 길이의 절반은 ${facts.ropeB}÷2=${facts.widthHeight}cm입니다. 다에서는 나의 고리 ${facts.ropeB}cm를 빼면 수평 고리는 ${facts.ropeC}-${facts.ropeB}=${facts.horizontalRope}cm입니다.`
        : level === 2
          ? `다의 끈에는 나의 고리 ${facts.ropeB}cm가 함께 들어 있습니다. 따라서 수평 고리는 ${facts.ropeC}-${facts.ropeB}=${facts.horizontalRope}cm입니다.`
          : `가의 끈은 깊이와 높이를, 나의 끈은 가로와 높이를 각각 한 바퀴 돕니다. 다의 끈은 나의 고리와 수평 고리 두 개로 되어 있으므로 수평 고리는 ${facts.ropeC}-${facts.ropeB}=${facts.horizontalRope}cm입니다.`;
      const dimensions = `깊이와 높이의 합은 ${facts.ropeA}÷2=${facts.depthHeight}cm, 가로와 높이의 합은 ${facts.ropeB}÷2=${facts.widthHeight}cm, 가로와 깊이의 합은 ${facts.horizontalRope}÷2=${facts.widthDepth}cm입니다. 가로는 (${facts.widthHeight}+${facts.widthDepth}-${facts.depthHeight})÷2=${data.width}cm, 깊이는 ${facts.widthDepth}-${data.width}=${data.depth}cm, 높이는 ${facts.widthHeight}-${data.width}=${data.height}cm입니다.`;
      return { answer: `${num(facts.volume)}cm³`, visual: twoLoopRopeSvg(model, poolIndex, solved), solution: `${firstStep} ${dimensions} 따라서 상자의 부피는 ${data.width}×${data.depth}×${data.height}=${num(facts.volume)}cm³입니다.` };
    }
    if (kind === "mission-2") {
      const facts = ropeFacts(data);
      if (![facts.side, facts.height, facts.volume].every(Number.isInteger)) throw new Error("끈 고정 풀 계산 결과가 자연수가 아닙니다.");
      const model = { ...data, ...facts, level };
      const firstStep = level === 0
        ? `가에서 사용한 끈은 ${facts.cubeUsed}cm, 나에서 사용한 끈은 ${facts.cuboidUsed}cm로 주어졌습니다.`
        : level === 2
          ? `가에서 사용한 끈은 ${data.rope}-${data.cubeLeft}=${facts.cubeUsed}cm입니다. 나는 가보다 사용한 끈이 ${facts.usedDifference}cm 더 길므로 나에서 사용한 끈은 ${facts.cubeUsed}+${facts.usedDifference}=${facts.cuboidUsed}cm입니다.`
          : `가의 전체 끈에서 남은 끈을 빼면 ${data.rope}-${data.cubeLeft}=${facts.cubeUsed}cm이고, 나도 같은 방법으로 ${data.rope}-${data.cuboidLeft}=${facts.cuboidUsed}cm를 사용했습니다.`;
      const loopSteps = `가의 밑면 한 변은 ${facts.cubeUsed}÷8=${facts.side}cm입니다. 가로 둘레는 4×${facts.side}=${4 * facts.side}cm이고, 위아래 둘레는 2×${facts.side}+2×${facts.side}=${4 * facts.side}cm입니다. 나의 가로 둘레는 4×${facts.side}=${4 * facts.side}cm이고, 위아래 둘레에는 밑면 한 변 두 개와 높이 두 개가 있습니다. 따라서 나의 높이는 (${facts.cuboidUsed}-6×${facts.side})÷2=${facts.height}cm입니다.`;
      return { answer: `${num(facts.volume)}cm³`, visual: ropeSvg(model, poolIndex, solved), solution: `${firstStep} ${loopSteps} 나의 부피는 ${facts.side}×${facts.side}×${facts.height}=${num(facts.volume)}cm³입니다.` };
    }
    if (kind === "mission-4") {
      const facts = soilSolidsFacts(data);
      const model = { ...data, ...facts, level };
      const answer = `${facts.heightWhole} 1/2cm`;
      const firstStep = level === 0
        ? "그림의 깊이 차로 가의 한 변을 먼저 구하고, 고르게 편 흙의 부피부터 계산합니다."
        : level === 2
          ? "그림에 표시된 길이에서 가의 한 변과 나의 밑면 넓이를 직접 찾아야 합니다."
          : "흙을 다시 펴도 전체 양은 같습니다.";
      const steps = `전체 흙의 부피는 ${data.boardLength}×${data.boardDepth}×${data.flatHeight}=${facts.totalVolume}cm³입니다. 가의 한 변은 ${data.boardDepth}-${data.cuboidDepth}=${facts.cubeSide}cm이므로 가의 부피는 ${facts.cubeSide}×${facts.cubeSide}×${facts.cubeSide}=${facts.cubeVolume}cm³입니다. 나의 밑면 넓이는 ${data.cuboidLength}×${data.cuboidDepth}=${facts.cuboidBaseArea}cm²입니다. 나의 남은 부피는 ${facts.totalVolume}-${facts.cubeVolume}=${facts.cuboidVolume}cm³입니다. 따라서 나의 높이는 ${facts.cuboidVolume}÷${facts.cuboidBaseArea}=${answer}입니다.`;
      return { answer, visual: soilSolidsSvg(model, poolIndex, solved), solution: `${firstStep} ${steps}` };
    }
    if (kind === "mission-5") {
      const facts = threeRopeFacts(data);
      const expected = [data.width, data.height, data.depth];
      if (facts.candidates.length !== 1 || facts.candidates[0].some((value, index) => value !== expected[index])) throw new Error("세 끈 길이에서 상자의 세 변이 하나로 정해지지 않습니다.");
      const model = { ...data, ...facts, level };
      const firstStep = level === 0
        ? `가의 끈 길이의 절반은 ${facts.ropeA}÷2=${facts.ropeA / 2}cm, 나의 끈 길이의 절반은 ${facts.ropeB}÷2=${facts.ropeB / 2}cm이고, 다의 끈 길이의 1/4은 ${facts.ropeC}÷4=${facts.sideSum}cm입니다.`
        : level === 2
          ? `다에서 사용한 끈은 ${facts.ropeA}+${facts.ropeB}+${facts.hardDifference}=${facts.ropeC}cm입니다. 세 방향의 끈을 모두 더한 길이는 가로, 세로, 높이의 합의 4배이므로 세 변의 합은 ${facts.ropeC}÷4=${facts.sideSum}cm입니다.`
          : `가의 끈은 세로와 높이를 각각 두 번 지나므로 세로와 높이의 합은 ${facts.ropeA}÷2=${facts.ropeA / 2}cm입니다. 나에서도 같은 방법으로 가로와 높이의 합은 ${facts.ropeB}÷2=${facts.ropeB / 2}cm입니다. 다의 세 방향 끈을 모두 더하면 가로, 세로, 높이가 각각 네 번씩 들어가므로 세 변의 합은 ${facts.ropeC}÷4=${facts.sideSum}cm입니다.`;
      const dimensions = `가로는 ${facts.sideSum}-${facts.ropeA / 2}=${data.width}cm, 세로는 ${facts.sideSum}-${facts.ropeB / 2}=${data.depth}cm이고, 높이는 ${facts.sideSum}-${data.width}-${data.depth}=${data.height}cm입니다.`;
      return { answer: `${num(facts.volume)}cm³`, visual: threeRopeSvg(model, poolIndex, solved), solution: `${firstStep} ${dimensions} 따라서 상자의 부피는 ${data.width}×${data.depth}×${data.height}=${num(facts.volume)}cm³입니다.` };
    }
    if (kind === "mission-6") {
      const facts = wrappedTriangleFacts(data);
      const model = { ...data, ...facts, level };
      const firstStep = level === 0
        ? `종이를 펼친 삼각형의 밑변은 가장 짧은 모서리의 4배이고, 높이는 가장 짧은 모서리의 1배와 3배를 더한 4배입니다.`
        : level === 2
          ? "삼각형 종이 한 장을 앞면과 윗면이 만나는 모서리를 따라 펼쳐, 한 삼각형으로 생각합니다."
          : "앞면과 윗면에 걸쳐 붙인 삼각형 종이 한 장을 펼쳐 봅니다.";
      const steps = `가장 짧은 모서리로 만든 정사각형의 넓이는 ${facts.paperArea}÷8=${facts.squareArea}cm²입니다. ${data.unit}×${data.unit}=${facts.squareArea}이므로 가장 짧은 모서리는 ${data.unit}cm입니다. 가로는 ${data.unit}×4=${facts.width}cm, 세로는 ${data.unit}×3=${facts.depth}cm입니다. 따라서 부피는 ${facts.width}×${facts.depth}×${facts.height}=${num(facts.volume)}cm³입니다.`;
      return { answer: `${num(facts.volume)}cm³`, visual: wrappedTriangleSvg(model, poolIndex, solved), solution: `${firstStep} ${steps}` };
    }
    const facts = stairFacts(data);
    if (facts.exposedSurface !== facts.surface || facts.volume !== facts.layerVolumes.reduce((sum, value) => sum + value, 0)) throw new Error("두 방향 계단 입체의 겉넓이·부피 계산이 한 답으로 정해지지 않습니다.");
    const model = { ...data, ...facts, level };
    const u = data.unit;
    const firstStep = level === 0
      ? `각 층의 높이는 ${u}cm입니다. 층마다 위에서 본 모양은 직사각형입니다.`
      : level === 2
        ? `계단 한 층의 높이와 한 칸의 너비는 ${5 * u}÷5=${u}cm입니다. 높이 ${u}cm씩 다섯 층으로 나누면 층마다 위에서 본 모양은 직사각형입니다.`
      : `그림을 높이 ${u}cm씩 다섯 층으로 나누면 층마다 위에서 본 모양은 직사각형입니다.`;
    const layers = facts.layers.map((item, index) => `${item.layer}층 ${item.across * u}×${item.deep * u}×${u}=${num(facts.layerVolumes[index])}cm³`).join(", ");
    const surfaceStep = `이웃한 두 면이 모두 수직이므로 위와 아래에서 보이는 면의 넓이는 각각 ${5 * u}×${5 * u}=${num(25 * u * u)}cm², 앞과 뒤에서 보이는 면의 넓이는 각각 (${stairColumns.map(value => value * u).join("+")})×${u}=${num(facts.frontBackArea / 2)}cm², 왼쪽과 오른쪽에서 보이는 면의 넓이는 각각 (${stairRows.map(value => value * u).join("+")})×${u}=${num(facts.sidesArea / 2)}cm²입니다. 따라서 겉넓이는 (${num(25 * u * u)}+${num(facts.frontBackArea / 2)}+${num(facts.sidesArea / 2)})×2=${num(facts.surface)}cm²입니다.`;
    return { answer: `겉넓이 ${num(facts.surface)}cm², 부피 ${num(facts.volume)}cm³`, visual: stairSvg(model, poolIndex, solved), solution: `${firstStep} ${surfaceStep} 부피는 ${layers}을 더한 ${num(facts.volume)}cm³입니다.` };
  };

  const promptFor = (kind, data, level) => {
    if (kind === "exploration") {
      if (level === 1) return "다음과 같은 방법으로 만든 상자에 한 모서리의 길이가 1cm인 정육면체 모양의 블록을 빈틈없이 가득 채우면 모두 몇 개 쌓을 수 있습니까? (단, 상자의 두께는 생각하지 않습니다.)";
      const facts = explorationFacts(data);
      const condition = level === 0
        ? `가로 ${data.width}cm, 세로 ${data.height}cm인 종이의 네 모서리에서 한 변 ${data.cut}cm인 정사각형을 잘라 내고 접었습니다. 접은 뒤 상자의 밑면은 가로 ${facts.baseWidth}cm, 세로 ${facts.baseHeight}cm입니다.`
        : level === 2
          ? `둘레가 ${facts.paperPerimeter}cm이고 가로가 세로보다 ${facts.sideDifference}cm 더 긴 종이의 네 모서리에서 한 변 ${data.cut}cm인 정사각형을 잘라 내고 접었습니다. 종이의 가로와 세로를 먼저 구하세요.`
          : `가로 ${data.width}cm, 세로 ${data.height}cm인 종이의 네 모서리에서 한 변 ${data.cut}cm인 정사각형을 잘라 내고 접었습니다.`;
      return `${condition} 열린 상자에 1cm³ 정육면체는 몇 개 들어가는지 구하세요. (상자의 두께는 생각하지 않습니다.)`;
    }
    if ((kind === "example-1" || kind === "mission-1") && level === 1) {
      return kind === "example-1"
        ? `지민이는 한 모서리의 길이가 1cm인 정육면체 모양의 쌓기나무 ${data.cubes}개로 직육면체를 만들려고 합니다. 만들 수 있는 서로 다른 모양의 직육면체는 모두 몇 가지입니까? (단, 돌리거나 뒤집어서 같은 모양이 되는 것은 한 가지로 생각합니다.)`
        : `한 변이 1cm인 정육면체 ${data.cubes}개를 모두 사용하여 직육면체를 만들려고 합니다. 만들 수 있는 모양은 모두 몇 가지입니까? (단, 돌리거나 뒤집어서 같은 모양이 되는 것은 한 가지로 생각합니다.)`;
    }
    if (kind === "example-1" || kind === "mission-1") {
      const facts = factorFacts(data);
      const extra = level === 0
        ? ` 가장 짧은 변으로 가능한 길이는 ${facts.shortestCandidates.map(value => `${value}cm`).join(", ")}입니다. 서로 다른 직육면체는 몇 가지인가요?`
        : level === 2
          ? " 서로 다른 직육면체의 전체 가지 수와 그중 세 변의 길이가 모두 다른 경우의 수도 차례로 구하세요."
          : " 서로 다른 직육면체는 몇 가지인가요?";
      return `한 모서리의 길이가 1cm인 정육면체 ${data.cubes}개를 모두 사용하여 직육면체를 만들려고 합니다. 회전하거나 뒤집어 같은 모양이 되는 것은 한 가지로 셉니다.${extra}`;
    }
    if (kind === "example-2") {
      const facts = congruentStairFacts(data);
      const dimensions = `전체 가로 ${data.totalLength}cm, 깊이 ${data.totalDepth}cm, 높이 ${data.totalHeight}cm`;
      if (level === 0) return `모양과 크기가 같은 직육면체 ${facts.blockCount}개를 그림처럼 계단 모양으로 쌓았습니다. ${dimensions}입니다. 앞에서 본 계단의 칸 수는 높은 쪽부터 ${data.columnHeights.join("칸, ")}칸이고 깊이 방향은 ${data.depthRows}줄입니다. 이 입체도형의 겉넓이와 부피를 구하세요.`;
      if (level === 2) return `모양과 크기가 같은 직육면체를 그림처럼 계단 모양으로 쌓았습니다. ${dimensions}입니다. 사용한 직육면체의 수, 입체도형의 겉넓이와 부피를 모두 구하세요.`;
      return `오른쪽 그림은 모양과 크기가 같은 직육면체 ${facts.blockCount}개를 쌓아서 만든 입체도형입니다. 이 입체도형의 겉넓이와 부피를 구하세요.`;
    }
    if (kind === "example-3") {
      const facts = earthworkFacts(data);
      const lowTopGap = data.lowTop - data.highTop;
      const easy = level === 0 ? ` 비스듬한 부분의 가로 길이는 ${facts.slopeRun}m입니다.` : level === 2 ? ` 낮은 부분의 윗변의 길이는 ${lowTopGap ? `높은 부분의 윗변보다 ${lowTopGap}m 깁니다` : "높은 부분의 윗변의 길이와 같습니다"}.` : "";
      return `오른쪽 그림과 같이 흙이 쌓여 있습니다.${easy} 높은 부분의 흙을 깎아서 낮은 부분에 쌓아 흙의 높이를 같게 만들려고 합니다. 나중에 만드는 흙의 높이는 몇 m입니까?`;
    }
    if (kind === "example-4" && level === 1) return "똑같은 상자를 묶는 데 필요한 끈의 길이가 각각 다음 그림과 같습니다. 이 상자의 부피는 몇 cm³입니까? (단, 매듭의 길이는 생각하지 않습니다.)";
    if (kind === "example-4") {
      const facts = twoLoopRopeFacts(data);
      const condition = level === 0
        ? `가의 끈은 깊이와 높이를 한 바퀴 돌고, 나의 끈은 가로와 높이를 한 바퀴 돕니다. 다의 끈은 나의 고리와 가로·깊이를 도는 수평 고리로 되어 있습니다. 세 끈의 길이는 그림과 같이 ${facts.ropeA}cm, ${facts.ropeB}cm, ${facts.ropeC}cm입니다.`
        : level === 2
          ? `세 끈의 길이는 그림과 같이 ${facts.ropeA}cm, ${facts.ropeB}cm, ${facts.ropeC}cm입니다. 다에는 나의 고리가 함께 들어 있다는 점을 이용하세요.`
          : `세 끈의 길이는 그림과 같이 ${facts.ropeA}cm, ${facts.ropeB}cm, ${facts.ropeC}cm입니다.`;
      return `똑같은 직육면체 모양 상자를 그림처럼 묶었습니다. ${condition} 이 상자의 부피를 구하세요. (단, 매듭의 길이는 생각하지 않습니다.)`;
    }
    if (kind === "mission-2" && level === 1) return `정육면체 모양 가 상자와 직육면체 모양 나 상자의 밑면은 서로 합동인 정사각형 모양입니다. 길이가 ${data.rope}cm인 끈 2개를 각각 한 개씩 사용하여 다음과 같이 둘러 묶었더니 남은 끈의 길이가 가 상자는 ${data.cubeLeft}cm, 나 상자는 ${data.cuboidLeft}cm였습니다. 나 상자의 부피는 몇 cm³인지 구하세요. (단, 매듭의 길이는 생각하지 않습니다.)`;
    if (kind === "mission-2") {
      const facts = ropeFacts(data);
      const condition = level === 0
        ? `가에서 실제 사용한 끈은 ${facts.cubeUsed}cm이고, 나에서 실제 사용한 끈은 ${facts.cuboidUsed}cm입니다.`
        : level === 2
          ? `각 끈의 길이는 ${data.rope}cm이고, 가에서 남은 끈은 ${data.cubeLeft}cm입니다. 나는 가보다 사용한 끈이 ${facts.usedDifference}cm 더 깁니다.`
          : `끈의 길이는 ${data.rope}cm이고, 가에서 남은 끈은 ${data.cubeLeft}cm, 나에서 남은 끈은 ${data.cuboidLeft}cm입니다.`;
      return `정육면체 상자 가와 밑면이 가와 같은 정사각형인 직육면체 상자 나를 같은 길이의 끈으로 각각 그림처럼 묶었습니다. ${condition} 나의 부피를 구하세요. (단, 매듭의 길이는 생각하지 않습니다.)`;
    }
    if (kind === "mission-4") {
      if (level === 0) return `그림과 같이 가로 ${data.boardLength}cm, 세로 ${data.boardDepth}cm인 직사각형 모양 판에 흙으로 정육면체 모양 가와 직육면체 모양 나를 만들었습니다. 나의 밑면은 가로 ${data.cuboidLength}cm, 세로 ${data.cuboidDepth}cm입니다. 흙을 모두 고르게 펴서 가로 ${data.boardLength}cm, 세로 ${data.boardDepth}cm, 높이 ${data.flatHeight}cm인 직육면체로 만들었습니다. 나에 처음 쌓여 있던 흙의 높이를 구하세요.`;
      if (level === 2) return `그림과 같이 판 위의 흙으로 정육면체 모양 가와 직육면체 모양 나를 만들었다가, 모두 고르게 펴서 높이 ${data.flatHeight}cm인 직육면체로 만들었습니다. 가의 한 변이나 나의 밑면 넓이는 직접 알려주지 않았습니다. 표시된 그림의 길이를 이용하여 나에 처음 쌓여 있던 흙의 높이를 구하세요.`;
      return `도현이는 [그림 1]과 같이 가로가 ${data.boardLength}cm, 세로가 ${data.boardDepth}cm인 직사각형 모양의 판에 흙을 쌓아 정육면체 모양 가와 직육면체 모양 나를 만들었습니다. 그리고 이것을 다시 모두 평평하게 만들어 [그림 2]와 같이 높이가 ${data.flatHeight}cm인 직육면체 모양을 만들었습니다. 나의 흙이 쌓여 있던 높이는 몇 cm인지 구하세요.`;
    }
    if (kind === "mission-5" && level === 1) return "같은 크기의 직육면체 모양 상자 3개를 다음 그림과 같이 끈으로 둘러 묶었더니 사용한 끈의 길이가 각각 다음과 같았습니다. 상자의 부피는 몇 cm³입니까? (단, 매듭의 길이는 생각하지 않습니다.)";
    if (kind === "mission-5") {
      const facts = threeRopeFacts(data);
      const condition = level === 0
        ? `가의 끈은 세로와 높이의 합의 2배, 나의 끈은 가로와 높이의 합의 2배, 다의 세 방향 끈은 가로·세로·높이의 합의 4배입니다.`
        : level === 2
          ? `가와 나에서 사용한 끈은 각각 ${facts.ropeA}cm, ${facts.ropeB}cm이고, 다에서 사용한 끈은 가와 나에서 사용한 끈의 합보다 ${facts.hardDifference}cm 더 깁니다.`
          : `가, 나, 다에서 사용한 끈의 길이는 각각 ${facts.ropeA}cm, ${facts.ropeB}cm, ${facts.ropeC}cm입니다.`;
      return `같은 크기의 직육면체 모양 상자 세 개를 그림처럼 서로 다른 방향의 끈으로 둘러 묶었습니다. ${condition} 상자 한 개의 부피를 구하세요. (단, 매듭의 길이는 생각하지 않습니다.)`;
    }
    if (kind === "mission-6") {
      const facts = wrappedTriangleFacts(data);
      const condition = level === 0
        ? "종이를 펼치면 삼각형의 밑변은 가장 짧은 모서리의 4배이고, 높이는 가장 짧은 모서리의 1배와 3배를 더한 길이입니다."
        : level === 2
          ? "그림의 모서리 이름과 종이가 꺾인 자리를 이용하여 삼각형 종이를 한 평면에 펼쳐 생각하세요."
          : "";
      if (level === 1) return `직육면체에서 모서리 ㄴㄷ의 길이는 모서리 ㄷㅅ의 길이의 4배이고 모서리 ㄷㄹ의 길이는 모서리 ㄷㅅ의 길이의 3배입니다. 이 직육면체의 겉면에 다음 그림과 같이 넓이가 ${facts.paperArea}cm²인 삼각형 모양의 종이 ㅈㅂㅅ을 붙였습니다. 이 직육면체의 부피는 몇 cm³입니까?`;
      return `직육면체에서 모서리 ㄴㄷ의 길이는 모서리 ㄷㅅ의 길이의 4배이고, 모서리 ㄷㄹ의 길이는 모서리 ㄷㅅ의 길이의 3배입니다. 이 직육면체의 겉면에 그림과 같이 넓이가 ${facts.paperArea}cm²인 삼각형 모양의 종이 한 장을 붙였습니다. ${condition} 이 직육면체의 부피는 몇 cm³인지 구하세요.`;
    }
    const easy = level === 0 ? ` 각 층의 높이는 모두 ${data.unit}cm입니다.` : level === 2 ? ` 계단의 한 층 높이와 계단 한 칸의 너비는 모두 같고, 바닥의 한 변 ${5 * data.unit}cm는 그 길이의 5배입니다.` : "";
    return `다음은 이웃한 두 면이 모두 수직인 입체도형입니다.${easy} 이 입체도형의 겉넓이와 부피를 각각 구하세요.`;
  };

  const helpFor = (kind, data) => kind === "exploration" ? "주어진 밑면의 두 길이와 상자 높이를 차례로 곱해 보세요."
    : kind === "example-1" || kind === "mission-1" ? "주어진 가장 짧은 변 후보마다 나머지 두 변을 빠짐없이 찾아보세요."
      : kind === "example-2" ? "앞에서 보이는 계단의 칸 수에 깊이 방향의 줄 수를 곱해 조각 수부터 확인해 보세요."
        : kind === "example-3" ? "앞에서 본 단면을 높은 부분, 비스듬한 부분, 낮은 부분으로 나누어 넓이를 구해 보세요."
        : kind === "example-4" ? "다의 끈에서 나의 고리 길이를 빼 수평 고리 길이부터 찾아보세요."
        : kind === "mission-2" ? "주어진 사용 길이에서 가의 밑면 한 변을 먼저 찾아보세요."
          : kind === "mission-4" ? `${data.boardDepth}-${data.cuboidDepth}으로 가의 한 변을 찾고, 고르게 편 흙 전체의 부피를 먼저 구해 보세요.`
          : kind === "mission-5" ? "가와 나의 끈 길이는 2로, 다의 끈 길이는 4로 나누어 세 변의 합을 비교해 보세요."
          : kind === "mission-6" ? "삼각형 종이를 앞면과 윗면이 만나는 모서리에서 펼쳐 밑변과 높이를 살펴보세요."
          : "입체도형을 높이가 같은 층으로 나누어 층마다 직사각형의 넓이를 구해 보세요.";
  const challengeFor = kind => kind === "exploration" ? "종이의 둘레와 두 길이의 차로 가로와 세로를 먼저 구해 보세요."
    : kind === "example-1" || kind === "mission-1" ? "모든 경우를 찾은 뒤 세 변의 길이가 모두 다른 경우만 다시 가려 보세요."
      : kind === "example-2" ? "문제에 조각 수가 없으므로 계단의 각 층과 깊이 줄을 그림에서 직접 세어 보세요."
        : kind === "example-3" ? "안쪽 길이가 어디서나 같다는 점을 이용하여 앞에서 본 단면의 넓이만으로 나중 높이를 구해 보세요."
        : kind === "example-4" ? "세 가지 두 변의 합을 모두 구한 뒤, 두 합을 더하고 남은 한 합을 빼서 가로를 찾아보세요."
        : kind === "mission-2" ? "가에서 사용한 끈을 구한 뒤, 두 상자가 사용한 끈의 차로 나의 사용 길이를 찾아보세요."
          : kind === "mission-4" ? "그림의 치수에서 가의 한 변과 나의 밑면 넓이를 차례로 찾아, 흙의 전체 부피가 그대로임을 이용해 보세요."
          : kind === "mission-5" ? "먼저 다에서 사용한 끈의 길이를 관계로 구하고, 세 변의 합에서 두 변의 합을 각각 빼 보세요."
          : kind === "mission-6" ? "종이 한 장을 펼쳤을 때 생기는 삼각형의 밑변과 높이를 모서리의 배수 관계로 나타내 보세요."
          : "겉넓이는 위·앞·옆에서 본 모양의 넓이를 각각 두 번씩 더해 구할 수 있는지 확인해 보세요.";

  const kindOf = sourceItemId => {
    if (sourceItemId === ids[0]) return "exploration";
    const match = sourceItemId.match(/e2-(example|mission)-(\d+)$/);
    return match ? `${match[1]}-${match[2]}` : "";
  };
  const valuesFor = (kind, data) => {
    if (kind === "exploration") return [data.width, data.height, data.cut];
    if (kind === "example-1" || kind === "mission-1") return [data.cubes];
    if (kind === "example-2") return [data.totalLength, data.totalDepth, data.totalHeight, data.depthRows, ...data.columnHeights];
    if (kind === "example-3") return [data.width, data.depth, data.highHeight, data.highTop, data.lowTop, data.lowHeight];
    if (kind === "example-4") return [data.width, data.depth, data.height];
    if (kind === "mission-2") return [data.rope, data.cubeLeft, data.cuboidLeft];
    if (kind === "mission-4") return [data.boardLength, data.boardDepth, data.flatHeight, data.cuboidLength, data.cuboidDepth, data.rightGap];
    if (kind === "mission-5") return [data.width, data.height, data.depth];
    if (kind === "mission-6") return [data.unit, wrappedTriangleFacts(data).paperArea];
    return [data.unit, 5 * data.unit, ...stairRows, ...stairColumns];
  };
  const markInventory = () => {
    const items = window.HSE_SOURCE_INVENTORY_GRADE6?.items;
    if (Array.isArray(items)) items.filter(item => idSet.has(item.sourceItemId)).forEach(item => {
      Object.assign(item, {
      generatorKey, reviewLocked: false, reviewReason: "", answerVisualStatus: "verified", verifiedVariantCount: 3,
      verifiedVariantProvenance: ["source-values", "source-structure-variant", "source-structure-variant"]
      });
      if (item.sourceItemId === "6-1-u6-e2-mission-4") Object.assign(item, { commonTypeId: "soil-solids-flattened-volume-height", typeLabel: "흙을 평평하게 펴기 전 직육면체의 높이 구하기" });
      if (item.sourceItemId === "6-1-u6-e2-mission-6") Object.assign(item, { commonTypeId: "cuboid-wrapped-triangle-paper-volume", typeLabel: "겉면에 붙인 삼각형 종이의 넓이로 직육면체의 부피 구하기" });
    });
    const semesters = window.HSE_CURRICULUM?.semesters || [];
    semesters.flatMap(semester => semester.units || []).flatMap(unit => unit.subunits || []).flatMap(subunit => subunit.types || []).filter(type => idSet.has(type.sourceItemId)).forEach(type => Object.assign(type, { generatorKey, reviewLocked: false, verifiedVariantCount: 3 }));
  };

  const originalKey = api.generatorKey;
  const originalGenerate = api.generate;
  api.generatorKey = type => idSet.has(type?.sourceItemId) || type?.generatorKey === generatorKey ? generatorKey : originalKey(type);
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    if (!idSet.has(type?.sourceItemId) && type?.generatorKey !== generatorKey) return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
    const kind = kindOf(type.sourceItemId);
    if (!kind || !pools[kind]) throw new Error(`지원하지 않는 6-1 부피 E2 유형입니다: ${type.sourceItemId}`);
    const resolvedVariant = Number.isInteger(variant) ? variant : (Number.isInteger(type?.variant) ? type.variant : 0);
    const poolIndex = ((Number(resolvedVariant) || 0) % 3 + 3) % 3;
    const data = { ...pools[kind][poolIndex] };
    data.values = valuesFor(kind, data);
    const level = Math.max(0, Math.min(2, 1 + Number(difficultyOffset || 0)));
    const problem = build(kind, data, poolIndex, false, level);
    const answer = build(kind, data, poolIndex, true, level);
    const problemPrompt = promptFor(kind, data, level);
    const help = helpFor(kind, data);
    const challengeText = challengeFor(kind);
    const evidence = `<span hidden data-source-item="${type.sourceItemId}" data-pool-index="${poolIndex}" data-values="${esc(data.values.join(","))}" data-difficulty="${level}"></span>`;
    return {
      prompt: `${problemPrompt}${support(level, help)}${challenge(level, challengeText)}${kind === "exploration" && level === 1 ? `<div class="source61-volume-e2-makebox" style="border:1px dashed #555;border-radius:8px;padding:6px 14px 10px;margin:10px 0"><div style="font-size:14px;font-weight:700">◉ 상자 만들기</div>${problem.visual}<div style="font-size:14px">도화지의 네 모퉁이를 정사각형 모양으로 오려낸 후 접으면 뚜껑이 없는 직육면체 모양의 상자가 완성됩니다.</div></div>` : problem.visual}${evidence}`,
      answer: answer.answer,
      solution: answer.solution,
      answerVisual: `<div class="verified-answer-diagram source61-volume-e2-answer" data-answer-source="${type.sourceItemId}" data-verified-pool-index="${poolIndex}">${answer.visual}</div>`,
      generationMode: "fixed-verified-pool",
      verifiedPoolIndex: poolIndex,
      verifiedVariantCount: 3,
      sourceItemId: type.sourceItemId,
      generator: generatorKey,
      variantProvenance: poolIndex === 0 ? "source-values" : "source-structure-variant",
      difficultyDesign: ["guided", "source", "independent-reasoning"][level]
    };
  };
  markInventory();
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("6-1 부피 개념탐구 3 생성기를 불러오지 못했습니다.");

  const sourceItemId = "6-1-u6-e3-mission-3";
  const generatorKey = "sourceGrade6VolumeE3Mission3";
  const pools = Object.freeze([
    // 원문 그림(인쇄 59쪽): 높이 20cm 기둥(폭 □) 다음 높이 10cm·폭 18cm 계단, 높이 6cm·폭 10cm 계단. 위에서부터 내려가는 높이 10, 4, 6. 밑면 폭 28+□.
    Object.freeze({ unknown: 7, drops: Object.freeze([10, 4, 6]), runs: Object.freeze([18, 10]), prismHeight: 12, volume: 4560 }),
    Object.freeze({ unknown: 4, drops: Object.freeze([5, 3, 8]), runs: Object.freeze([8, 14]), prismHeight: 10, volume: 2640 }),
    Object.freeze({ unknown: 5, drops: Object.freeze([7, 5, 12]), runs: Object.freeze([12, 16]), prismHeight: 15, volume: 7740 })
  ]);
  const esc = value => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;");
  const num = value => Number(value).toLocaleString("ko-KR");

  const facts = data => {
    const [drop1, drop2, drop3] = data.drops;
    const [run2, run3] = data.runs;
    const totalDrop = drop1 + drop2 + drop3;
    const baseWidth = data.unknown + run2 + run3;
    const strips = [
      { width: data.unknown, height: drop1 },
      { width: data.unknown + run2, height: drop2 },
      { width: baseWidth, height: drop3 }
    ];
    const baseArea = strips.reduce((sum, strip) => sum + strip.width * strip.height, 0);
    const candidates = [];
    for (let candidate = 1; candidate <= 100; candidate += 1) {
      const candidateArea = drop1 * candidate + drop2 * (candidate + run2) + drop3 * (candidate + run2 + run3);
      if (candidateArea * data.prismHeight === data.volume) candidates.push(candidate);
    }
    return { drop1, drop2, drop3, run2, run3, totalDrop, baseWidth, strips, baseArea, candidates };
  };

  const netSvg = (data, solved, poolIndex) => {
    const f = facts(data);
    // 원문 그림과 같은 순서: □, 20cm | 밑면 쪽 | 6cm, 10cm, 4cm, 18cm, 10cm (밑면 둘레를 오른쪽 아래 모서리부터 시계 반대 방향으로 펼침)
    const perimeterEdges = [data.unknown, f.totalDrop, f.baseWidth, f.drop3, f.run3, f.drop2, f.run2, f.drop1];
    const edgeRoles = ["unknown", "total-drop", "base", "drop-3", "run-3", "drop-2", "run-2", "drop-1"];
    const scale = Math.min(9, 600 / perimeterEdges.reduce((sum, value) => sum + value, 0));
    const stripX = 30;
    const stripY = 70 + f.totalDrop * scale;
    const stripHeight = data.prismHeight * scale;
    const attachIndex = 2;
    const attachX = stripX + perimeterEdges.slice(0, attachIndex).reduce((sum, value) => sum + value, 0) * scale;
    const point = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;
    const polygonPoints = [
      [attachX, stripY],
      [attachX, stripY - f.totalDrop * scale],
      [attachX + data.unknown * scale, stripY - f.totalDrop * scale],
      [attachX + data.unknown * scale, stripY - (f.totalDrop - f.drop1) * scale],
      [attachX + (data.unknown + f.run2) * scale, stripY - (f.totalDrop - f.drop1) * scale],
      [attachX + (data.unknown + f.run2) * scale, stripY - f.drop3 * scale],
      [attachX + f.baseWidth * scale, stripY - f.drop3 * scale],
      [attachX + f.baseWidth * scale, stripY]
    ];
    let cursor = stripX;
    const segments = [];
    const strip = perimeterEdges.map((length, index) => {
      const width = length * scale;
      segments.push({ x: cursor, width });
      const rect = `<rect class="source61-vs-e3-net-face ${index % 2 ? "source61-vs-e3-net-b" : "source61-vs-e3-net-a"}" x="${cursor.toFixed(1)}" y="${stripY.toFixed(1)}" width="${width.toFixed(1)}" height="${stripHeight.toFixed(1)}" data-lateral-edge="${index + 1}" data-edge-role="${edgeRoles[index]}"/>`;
      cursor += width;
      return rect;
    }).join("");
    const base = `<polygon class="source61-vs-e3-net-face source61-vs-e3-net-c" points="${polygonPoints.map(value => point(value[0], value[1])).join(" ")}" data-base-face="step-polygon"/>`;
    const secondBase = `<polygon class="source61-vs-e3-net-face source61-vs-e3-net-c${solved ? " is-solved" : ""}" points="${polygonPoints.map(value => point(value[0], 2 * stripY + stripHeight - value[1])).join(" ")}" data-base-face="second-step-polygon"/>`;
    const label = (x, y, text, cls = "source61-vs-e3-measure", anchor = "middle") => `<text class="${cls}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" style="text-anchor:${anchor}">${esc(text)}</text>`;
    const verticalLabel = (x, y, text, cls = "source61-vs-e3-measure") => `<text class="${cls}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" transform="rotate(-90 ${x.toFixed(1)} ${y.toFixed(1)})" style="text-anchor:middle">${esc(text)}</text>`;
    const segmentCenter = index => segments[index].x + segments[index].width / 2;
    const stripBottom = stripY + stripHeight;
    const topX = attachX + data.unknown * scale / 2;
    // 이름표 순서는 문제 그림 힌트 정책(이름표 순번 6, 8 제거)과 맞춥니다: 6번째·8번째는 원문에 없는 안내 이름표입니다.
    const labels = [
      label(topX, stripY - f.totalDrop * scale - 10, solved ? `${data.unknown}cm` : "□ cm", solved ? "source61-vs-e3-result-label" : "source61-vs-e3-measure"),
      verticalLabel(attachX - 12, stripY - f.totalDrop * scale / 2, `${f.totalDrop}cm`),
      label(segmentCenter(6), stripBottom + 22, `${f.run2}cm`),
      label(segmentCenter(4), stripBottom + 22, `${f.run3}cm`),
      label(segmentCenter(3), stripY - 8, `${f.drop3}cm`),
      label(segmentCenter(5), stripY - 8, `${f.drop2}cm`),
      label(78, 26, "옆면 높이", "source61-vs-e3-note"),
      `<line class="source61-vs-e3-dimension" x1="${(attachX - 14).toFixed(1)}" y1="${stripY.toFixed(1)}" x2="${(attachX - 14).toFixed(1)}" y2="${stripBottom.toFixed(1)}"/>`,
      verticalLabel(attachX - 22, stripY + stripHeight / 2, `${data.prismHeight}cm`)
    ].join("");
    const solvedText = solved
      ? `${label(560, 30, `밑넓이 ${num(f.baseArea)}cm²`, "source61-vs-e3-result-label")}${label(560, 52, `빈칸 ${data.unknown}cm`, "source61-vs-e3-result-label")}`
      : label(560, 30, "계단 밑면 2개", "source61-vs-e3-note");
    const height = Math.ceil(2 * stripY + stripHeight - 70 + 30);
    return `<svg class="geometry-diagram source61-vs-e3-diagram" viewBox="0 0 660 ${height}" role="img" aria-label="${solved ? "빈칸 길이를 표시한" : "빈칸 길이를 묻는"} 입체도형 전개도" data-source61-vs-e3-structure="step-prism-net-unknown-edge" data-source61-vs-e3-model="right-step-prism-net" data-phase="${solved ? "answer" : "problem"}" data-pool="${poolIndex}">${strip}${base}${secondBase}${labels}${solvedText}</svg>`;
  };

  const promptFor = (data, level) => {
    const guide = level === 0
      ? " 먼저 부피를 옆면의 높이로 나누어 밑넓이를 구하고, 계단 모양 밑면을 높이가 다른 세 직사각형으로 나누어 보세요."
      : level === 2
        ? " 전개도에 표시된 길이만 사용하여 빈칸에 알맞은 길이가 하나뿐임을 확인하세요."
        : "";
    return `다음 전개도를 접어서 만든 입체도형의 부피는 ${num(data.volume)}cm³입니다. □ 안에 알맞은 수를 구하세요.${guide}`;
  };

  const solutionFor = data => {
    const f = facts(data);
    const middleHeight = f.drop3 + f.drop2;
    return `전개도를 접으면 밑면이 계단 모양인 각기둥이 되고, 높이는 ${data.prismHeight}cm입니다. 밑넓이는 ${num(data.volume)}÷${data.prismHeight}=${num(f.baseArea)}cm²입니다. 밑면의 세 기둥의 높이는 ${f.totalDrop}cm, ${f.drop3}+${f.drop2}=${middleHeight}cm, ${f.drop3}cm이고 가로는 □cm, ${f.run2}cm, ${f.run3}cm입니다. 밑넓이는 ${f.totalDrop}×□+${middleHeight}×${f.run2}+${f.drop3}×${f.run3}=${f.totalDrop}×□+${middleHeight * f.run2 + f.drop3 * f.run3}이므로 ${f.totalDrop}×□=${num(f.baseArea)}-${middleHeight * f.run2 + f.drop3 * f.run3}=${num(f.baseArea - middleHeight * f.run2 - f.drop3 * f.run3)}, □=${data.unknown}입니다. 1cm부터 100cm까지 확인해도 조건을 만족하는 자연수는 ${data.unknown} 하나뿐입니다.`;
  };

  const markInventory = () => {
    const patch = item => Object.assign(item, {
      generatorKey,
      reviewLocked: false,
      reviewReason: "",
      answerVisualStatus: "verified",
      generationMode: "fixed-verified-pool",
      verifiedVariantTarget: 3,
      verifiedVariantCount: 3,
      verifiedVariantProvenance: ["source-values", "source-structure-variant", "source-structure-variant"]
    });
    const items = window.HSE_SOURCE_INVENTORY_GRADE6?.items;
    if (Array.isArray(items)) items.filter(item => item.sourceItemId === sourceItemId).forEach(patch);
    const semesters = window.HSE_CURRICULUM?.semesters || [];
    semesters.flatMap(semester => semester.units || []).flatMap(unit => unit.subunits || []).flatMap(subunit => subunit.types || []).filter(type => type.sourceItemId === sourceItemId).forEach(patch);
  };

  const originalKey = api.generatorKey;
  const originalGenerate = api.generate;
  api.generatorKey = type => type?.sourceItemId === sourceItemId || type?.generatorKey === generatorKey ? generatorKey : originalKey(type);
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    if (type?.sourceItemId !== sourceItemId && type?.generatorKey !== generatorKey) return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
    const poolIndex = ((Number(variant) || 0) % pools.length + pools.length) % pools.length;
    const data = pools[poolIndex];
    const f = facts(data);
    if (f.baseArea * data.prismHeight !== data.volume || f.candidates.length !== 1 || f.candidates[0] !== data.unknown) throw new Error(`${sourceItemId}: 단일 정답 검산에 실패했습니다.`);
    const level = Math.max(0, Math.min(2, 1 + Number(difficultyOffset || 0)));
    const evidence = `<span hidden data-source-item="${sourceItemId}" data-pool-index="${poolIndex}" data-values="${esc([data.unknown, ...data.drops, ...data.runs, data.prismHeight, data.volume].join(","))}" data-difficulty="${level}"></span>`;
    return {
      prompt: `${promptFor(data, level)}${netSvg(data, false, poolIndex)}${evidence}`,
      answer: `${data.unknown}cm`,
      solution: solutionFor(data),
      answerVisual: `<div class="verified-answer-diagram source61-answer-diagram source61-vs-e3-answer" data-answer-source="${sourceItemId}" data-verified-pool-index="${poolIndex}">${netSvg(data, true, poolIndex)}<div class="solution-answer-caption">같은 전개도에서 밑넓이와 빈칸을 다시 확인한 답</div></div>`,
      generationMode: "fixed-verified-pool",
      verifiedPoolIndex: poolIndex,
      verifiedVariantCount: 3,
      sourceItemId,
      generator: generatorKey,
      variantProvenance: poolIndex === 0 ? "source-values" : "source-structure-variant",
      difficultyDesign: ["guided", "source", "independent-reasoning"][level]
    };
  };
  markInventory();
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("6-1 소수의 나눗셈 Mission 4 생성기를 불러오지 못했습니다.");

  const sourceItemId = "6-1-u3-e1-mission-4";
  const generatorKey = "sourceGrade6DecimalDivisionE1Mission4";
  const pools = Object.freeze([
    Object.freeze({ divisor: 8, dividend: 58.8, quotient: 7.35 }),
    // 2026-11-24: 변형은 첫째 곱(십의 자리만 보임)으로 몫의 일의 자리가 하나로 정해지는 수치로 바꿈.
    // 예전 51.6÷8(40·48)과 52.5÷6(42·48)은 ㉠이 두 가지(5.45·6.45, 7.75·8.75)로 성립했다.
    Object.freeze({ divisor: 8, dividend: 37.2, quotient: 4.65 }),
    Object.freeze({ divisor: 6, dividend: 55.5, quotient: 9.25 })
  ]);

  const facts = data => {
    const dividendTenths = Math.round(data.dividend * 10);
    const quotientHundredths = Math.round(data.quotient * 100);
    const dividendDigits = [Math.floor(dividendTenths / 100), Math.floor(dividendTenths / 10) % 10, dividendTenths % 10];
    const quotientDigits = [Math.floor(quotientHundredths / 100), Math.floor(quotientHundredths / 10) % 10, quotientHundredths % 10];
    const firstPartial = dividendDigits[0] * 10 + dividendDigits[1];
    const product1 = data.divisor * quotientDigits[0];
    const remainder1 = firstPartial - product1;
    const secondPartial = remainder1 * 10 + dividendDigits[2];
    const product2 = data.divisor * quotientDigits[1];
    const remainder2 = secondPartial - product2;
    const thirdPartial = remainder2 * 10;
    const product3 = data.divisor * quotientDigits[2];
    const remainder3 = thirdPartial - product3;
    const candidates = [];
    for (let hundredths = 1; hundredths <= 999; hundredths += 1) {
      if (data.divisor * hundredths === Math.round(data.dividend * 100)) candidates.push(hundredths / 100);
    }
    return { dividendDigits, quotientDigits, firstPartial, product1, remainder1, secondPartial, product2, remainder2, thirdPartial, product3, remainder3, candidates };
  };

  const digits = value => String(value).padStart(2, "0").split("");
  const poolIndexForSeed = seed => {
    let hash = 2166136261;
    for (const character of String(seed ?? 0)) {
      hash ^= character.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0) % pools.length;
  };
  const cell = (row, column, value, className = "") => `<span class="source61-division-cell ${className}" style="grid-row:${row};grid-column:${column}">${value}</span>`;
  const line = (row, from, to) => `<span class="source61-division-line" style="grid-row:${row};grid-column:${from}/${to}"></span>`;
  const board = (data, solved, poolIndex) => {
    const f = facts(data);
    const [p1a, p1b] = digits(f.product1);
    const [p2a, p2b] = digits(f.product2);
    const [t3a, t3b] = digits(f.thirdPartial);
    const [p3a, p3b] = digits(f.product3);
    const q = solved ? f.quotientDigits : ["㉠", "㉡", "㉢"];
    const dividend = solved ? f.dividendDigits : ["㉣", "㉤", f.dividendDigits[2]];
    const product1 = solved ? [p1a, p1b] : [p1a, "㉥"];
    const secondPartial = solved ? [String(f.remainder1), String(f.secondPartial % 10)] : [String(f.remainder1), "㉦"];
    const product2 = solved ? [p2a, p2b] : ["㉧", "㉨"];
    const thirdPartial = solved ? [t3a, t3b] : ["㉩", "㉪"];
    const product3 = solved ? [p3a, p3b] : ["㉫", "㉬"];
    const markup = [
      cell(1, 3, q[0], solved ? "is-answer" : "is-symbol"), cell(1, 4, ".", "is-decimal"), cell(1, 5, q[1], solved ? "is-answer" : "is-symbol"), cell(1, 6, q[2], solved ? "is-answer" : "is-symbol"),
      cell(2, 1, data.divisor, "is-divisor"), `<span class="source61-division-bracket" style="grid-row:2;grid-column:2/7"></span>`,
      cell(2, 2, dividend[0], solved ? "" : "is-symbol"), cell(2, 3, dividend[1], solved ? "" : "is-symbol"), cell(2, 4, ".", "is-decimal"), cell(2, 5, dividend[2]),
      cell(3, 2, product1[0]), cell(3, 3, product1[1], solved ? "" : "is-symbol"), line(3, 2, 4),
      cell(4, 3, secondPartial[0]), cell(4, 5, secondPartial[1], solved ? "" : "is-symbol"),
      cell(5, 3, product2[0], solved ? "" : "is-symbol"), cell(5, 5, product2[1], solved ? "" : "is-symbol"), line(5, 3, 6),
      cell(6, 5, thirdPartial[0], solved ? "" : "is-symbol"), cell(6, 6, thirdPartial[1], solved ? "" : "is-symbol"),
      cell(7, 5, product3[0], solved ? "" : "is-symbol"), cell(7, 6, product3[1], solved ? "" : "is-symbol"), line(7, 5, 7),
      cell(8, 6, f.remainder3, "is-remainder")
    ].join("");
    return `<div class="source61-long-division ${solved ? "is-solved" : ""}" role="img" aria-label="${solved ? "숫자를 모두 채운" : "기호로 일부 숫자를 가린"} 소수 나눗셈 세로셈" data-source61-division-model="decimal-long-division-place-grid" data-source61-division-phase="${solved ? "answer" : "problem"}" data-pool="${poolIndex}" data-quotient-symbols="㉠.㉡㉢"><strong>${solved ? "같은 자리에 숫자를 채운 답" : "기호의 자리를 따라 계산하세요"}</strong><div class="source61-division-grid">${markup}</div>${solved ? `<p class="source61-division-result">㉠.㉡㉢ = ${data.quotient.toFixed(2)}</p>` : ""}</div>`;
  };

  const solution = data => {
    const f = facts(data);
    return `${f.firstPartial}÷${data.divisor}의 몫은 ${f.quotientDigits[0]}, 나머지는 ${f.remainder1}이므로 먼저 ${f.product1}을 뺍니다. ${f.secondPartial}÷${data.divisor}의 몫은 ${f.quotientDigits[1]}, 나머지는 ${f.remainder2}이므로 ${f.product2}를 뺍니다. ${f.thirdPartial}÷${data.divisor}=${f.quotientDigits[2]}이므로 몫은 ${data.quotient.toFixed(2)}입니다. ${data.quotient.toFixed(2)}×${data.divisor}=${data.dividend.toFixed(1)}로 다시 확인됩니다.`;
  };

  const markInventory = () => {
    const patch = item => Object.assign(item, {
      generatorKey, reviewLocked: false, reviewReason: "", answerVisualStatus: "verified",
      generationMode: "fixed-verified-pool", verifiedVariantTarget: 3, verifiedVariantCount: 3,
      verifiedVariantProvenance: ["source-values", "source-structure-variant", "source-structure-variant"], variant: 0
    });
    if (Array.isArray(window.HSE_SOURCE_INVENTORY_GRADE6?.items)) window.HSE_SOURCE_INVENTORY_GRADE6.items.filter(item => item.sourceItemId === sourceItemId).forEach(patch);
    const semesters = window.HSE_CURRICULUM?.semesters || [];
    semesters.flatMap(semester => semester.units || []).flatMap(unit => unit.subunits || []).flatMap(subunit => subunit.types || []).filter(type => type.sourceItemId === sourceItemId).forEach(patch);
  };

  const originalKey = api.generatorKey;
  const originalGenerate = api.generate;
  api.generatorKey = type => type?.sourceItemId === sourceItemId || type?.generatorKey === generatorKey ? generatorKey : originalKey(type);
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    if (type?.sourceItemId !== sourceItemId && type?.generatorKey !== generatorKey) return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
    const poolIndex = poolIndexForSeed(seed);
    const data = pools[poolIndex];
    const f = facts(data);
    if (f.remainder3 !== 0 || f.candidates.length !== 1 || f.candidates[0] !== data.quotient) throw new Error(`${sourceItemId}: 단일 정답 검산에 실패했습니다.`);
    const level = Math.max(0, Math.min(2, 1 + Number(difficultyOffset || 0)));
    const extra = level === 0
      ? `<p class="question-step" data-step-evidence="guided">먼저 소수점 앞의 두 자리 수에서 ${data.divisor}를 몇 번 뺄 수 있는지 생각하세요.</p>`
      : level === 2 ? `<p class="question-step source61-challenge" data-step-evidence="independent-reasoning">각 단계의 곱과 나머지를 확인하여 몫이 하나로 정해지는 까닭을 설명해 보세요.</p>` : "";
    const evidence = `<span hidden data-source61-division-kind="masked-decimal-long-division" data-source-item="${sourceItemId}" data-values="${[data.divisor, data.dividend, data.quotient, f.product1, f.secondPartial, f.product2, f.thirdPartial, f.product3].join(",")}" data-difficulty-design="${["guided", "source", "independent-reasoning"][level]}"></span>`;
    return {
      prompt: `다음 나눗셈의 몫인 ㉠.㉡㉢을 구하세요.${board(data, false, poolIndex)}${extra}${evidence}`,
      answer: data.quotient.toFixed(2),
      solution: solution(data),
      answerVisual: `<div class="verified-answer-diagram source61-answer-diagram source61-division-answer" data-answer-source="${sourceItemId}" data-verified-pool-index="${poolIndex}">${board(data, true, poolIndex)}<div class="solution-answer-caption">문제와 같은 세로셈 자리에 숫자를 채워 확인한 답</div></div>`,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: 3,
      sourceItemId, generator: generatorKey, variantProvenance: poolIndex === 0 ? "source-values" : "source-structure-variant",
      difficultyDesign: ["guided", "source", "independent-reasoning"][level]
    };
  };
  if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
  markInventory();
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("6-1 소수의 나눗셈 Mission 3 생성기를 불러오지 못했습니다.");

  const sourceItemId = "6-1-u3-e1-mission-3";
  const generatorKey = "sourceGrade6DecimalDivisionE1Mission3";
  const pools = Object.freeze([
    Object.freeze({ base: 13, squareSide: 7.5, height: 4.8 }),
    Object.freeze({ base: 12.5, squareSide: 6.8, height: 5.2 }),
    Object.freeze({ base: 14, squareSide: 8.5, height: 6.3 })
  ]);
  const fmt = value => Number(value).toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
  const esc = value => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const poolIndexForSeed = seed => {
    let hash = 2166136261;
    for (const character of String(seed ?? 0)) {
      hash ^= character.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0) % pools.length;
  };
  const facts = data => {
    const squareArea = Math.round(data.squareSide * data.squareSide * 100) / 100;
    const parallelogramArea = Math.round(data.base * data.height * 100) / 100;
    const totalArea = Math.round((squareArea + parallelogramArea) * 100) / 100;
    const candidates = [];
    for (let tenths = 1; tenths <= 999; tenths += 1) {
      const candidate = tenths / 10;
      if (Math.abs(data.base * candidate + squareArea - totalArea) < 1e-9) candidates.push(candidate);
    }
    return { squareArea, parallelogramArea, totalArea, candidates };
  };
  const pointText = point => `${point.x.toFixed(2)},${point.y.toFixed(2)}`;
  const rightMark = (corner, first, second, size = 10) => {
    const unit = vector => {
      const length = Math.hypot(vector.x, vector.y);
      return { x: vector.x / length, y: vector.y / length };
    };
    const u = unit({ x: first.x - corner.x, y: first.y - corner.y });
    const v = unit({ x: second.x - corner.x, y: second.y - corner.y });
    const p1 = { x: corner.x + u.x * size, y: corner.y + u.y * size };
    const middle = { x: p1.x + v.x * size, y: p1.y + v.y * size };
    const p2 = { x: corner.x + v.x * size, y: corner.y + v.y * size };
    return `<path class="source61-e1m3-right-angle" d="M${pointText(p1)} L${pointText(middle)} L${pointText(p2)}"/>`;
  };
  const model = data => {
    const scale = Math.min(14, 220 / data.base, 105 / data.squareSide);
    const sideDx = Math.sqrt(data.squareSide * data.squareSide - data.height * data.height) * scale;
    const sideDy = data.height * scale;
    const A = { x: 92, y: 132 };
    const B = { x: A.x + data.base * scale, y: A.y };
    const C = { x: B.x + sideDx, y: B.y + sideDy };
    const D = { x: A.x + sideDx, y: A.y + sideDy };
    const squareOffset = { x: sideDy, y: -sideDx };
    const E = { x: B.x + squareOffset.x, y: B.y + squareOffset.y };
    const F = { x: C.x + squareOffset.x, y: C.y + squareOffset.y };
    const H = { x: A.x, y: D.y };
    return { scale, A, B, C, D, E, F, H };
  };
  const svg = (data, solved, poolIndex) => {
    const f = facts(data);
    const m = model(data);
    const points = Object.entries(m).filter(([name]) => /^[A-H]$/.test(name)).map(([name, point]) => `${name}:${pointText(point)}`).join(";");
    const baseMid = { x: (m.A.x + m.B.x) / 2, y: m.A.y - 14 };
    const outerMid = { x: (m.E.x + m.F.x) / 2, y: (m.E.y + m.F.y) / 2 };
    const outwardLength = Math.hypot(m.E.x - m.B.x, m.E.y - m.B.y);
    const sideLabel = {
      x: outerMid.x + (m.E.x - m.B.x) / outwardLength * 22,
      y: outerMid.y + (m.E.y - m.B.y) / outwardLength * 22
    };
    const targetY = (m.A.y + m.H.y) / 2;
    const target = solved
      ? `<text class="source61-e1m3-target is-solved" x="28" y="${targetY}">${fmt(data.height)}</text>`
      : `<rect class="source61-e1m3-blank" x="6" y="${(targetY - 16).toFixed(2)}" width="44" height="32"/>`;
    // 원본 Mission 3: 길이(밑변·정사각형 한 변·높이)는 점선 호로 표시, 도형은 색칠 없이 흰색, 붙인 변 B-C는 점선.
    const arc = (a, b, bend) => {
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const nx = (b.y - a.y) / length, ny = -(b.x - a.x) / length;
      return `<path class="source61-e1m3-dimension-arc" d="M${pointText(a)} Q${(mx + nx * bend).toFixed(2)},${(my + ny * bend).toFixed(2)} ${pointText(b)}" style="fill:none;stroke:#333;stroke-width:1;stroke-dasharray:3 3"/>`;
    };
    const arcs = `${arc(m.A, m.B, 16)}${arc(m.E, m.F, -16)}${arc(m.H, m.A, 14)}`;
    const solutionLayer = solved
      ? `<path class="source61-e1m3-solution-highlight" d="M${pointText(m.A)} L${pointText(m.H)}"/><text class="source61-e1m3-result" x="260" y="270">높이 ${fmt(data.height)}cm</text>`
      : "";
    return `<svg class="geometry-diagram source61-e1m3-diagram ${solved ? "is-solved" : ""}" viewBox="0 0 520 290" role="img" aria-label="${solved ? "높이를 표시한" : "높이를 묻는"} 평행사변형과 정사각형을 이어 붙인 도형" data-source61-e1m3-model="joined-parallelogram-square" data-source61-e1m3-phase="${solved ? "answer" : "problem"}" data-source61-e1m3-points="${points}" data-source61-e1m3-segments="A-B;B-C;C-D;D-A;B-E;E-F;F-C;A-H" data-shared-segment="B-C" data-base="${data.base}" data-square-side="${data.squareSide}" data-height="${data.height}" data-scale="${m.scale}" data-total-area="${f.totalArea}" data-pool="${poolIndex}">
      <polygon class="source61-e1m3-parallelogram" points="${pointText(m.A)} ${pointText(m.B)} ${pointText(m.C)} ${pointText(m.D)}" style="fill:#fff;stroke:none"/>
      <polygon class="source61-e1m3-square" points="${pointText(m.B)} ${pointText(m.E)} ${pointText(m.F)} ${pointText(m.C)}" style="fill:#fff;stroke:none"/>
      <path class="source61-e1m3-outline" d="M${pointText(m.C)} L${pointText(m.D)} L${pointText(m.A)} L${pointText(m.B)} L${pointText(m.E)} L${pointText(m.F)} Z" style="fill:none;stroke:#222;stroke-width:1.6;stroke-linejoin:round"/>
      <path class="source61-e1m3-shared" d="M${pointText(m.B)} L${pointText(m.C)}" style="stroke:#222;stroke-width:1.5;stroke-dasharray:3 3"/>
      <path class="source61-e1m3-height" d="M${pointText(m.A)} L${pointText(m.H)}"/>
      <path class="source61-e1m3-extension" d="M${pointText(m.H)} L${pointText(m.D)}"/>
      ${rightMark(m.H, m.A, m.D, 10)}
      ${rightMark(m.B, m.C, m.E, 9)}
      ${rightMark(m.E, m.B, m.F, 9)}
      ${rightMark(m.F, m.E, m.C, 9)}
      ${rightMark(m.C, m.F, m.B, 9)}
      <text class="source61-e1m3-measure" x="${baseMid.x}" y="${baseMid.y}">${fmt(data.base)}cm</text>
      <text class="source61-e1m3-measure" x="${sideLabel.x}" y="${sideLabel.y}">${fmt(data.squareSide)}cm</text>
      ${arcs}${target}<text class="source61-e1m3-unit" x="54" y="${targetY}">cm</text>
      ${solutionLayer}
    </svg>`;
  };
  const mathBoard = (data, f) => `<div class="source61-math-board source61-e1m3-board"><strong>넓이를 나누어 확인</strong><div class="source61-math-row"><span>정사각형</span><b>${fmt(data.squareSide)}×${fmt(data.squareSide)}=${fmt(f.squareArea)}cm²</b></div><div class="source61-math-row"><span>평행사변형</span><b>${fmt(f.totalArea)}-${fmt(f.squareArea)}=${fmt(f.parallelogramArea)}cm²</b></div><div class="source61-math-row"><span>높이</span><b>${fmt(f.parallelogramArea)}÷${fmt(data.base)}=${fmt(data.height)}cm</b></div></div>`;

  const markInventory = () => {
    const patch = item => Object.assign(item, {
      generatorKey, reviewLocked: false, reviewReason: "", answerVisualStatus: "verified",
      generationMode: "fixed-verified-pool", verifiedVariantTarget: 3, verifiedVariantCount: 3,
      verifiedVariantProvenance: ["source-values", "source-structure-variant", "source-structure-variant"], variant: 0
    });
    if (Array.isArray(window.HSE_SOURCE_INVENTORY_GRADE6?.items)) window.HSE_SOURCE_INVENTORY_GRADE6.items.filter(item => item.sourceItemId === sourceItemId).forEach(patch);
    const semesters = window.HSE_CURRICULUM?.semesters || [];
    semesters.flatMap(semester => semester.units || []).flatMap(unit => unit.subunits || []).flatMap(subunit => subunit.types || []).filter(type => type.sourceItemId === sourceItemId).forEach(patch);
  };

  const originalKey = api.generatorKey;
  const originalGenerate = api.generate;
  api.generatorKey = type => type?.sourceItemId === sourceItemId || type?.generatorKey === generatorKey ? generatorKey : originalKey(type);
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    if (type?.sourceItemId !== sourceItemId && type?.generatorKey !== generatorKey) return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
    const poolIndex = poolIndexForSeed(seed);
    const data = pools[poolIndex];
    const f = facts(data);
    if (!(data.squareSide > data.height) || f.candidates.length !== 1 || f.candidates[0] !== data.height) throw new Error(`${sourceItemId}: 단일 정답 또는 도형 조건 검산에 실패했습니다.`);
    const level = Math.max(0, Math.min(2, 1 + Number(difficultyOffset || 0)));
    const extra = level === 0
      ? `<p class="question-step" data-step-evidence="guided">전체 넓이에서 정사각형의 넓이를 먼저 빼어 평행사변형의 넓이를 구하세요.</p>`
      : level === 2 ? `<p class="question-step source61-challenge" data-step-evidence="independent-reasoning">두 도형이 겹치지 않는다는 조건을 이용하여 높이가 하나로 정해지는 까닭도 설명해 보세요.</p>` : "";
    const evidence = `<span hidden data-source61-e1m3-kind="joined-area-height" data-source-item="${sourceItemId}" data-values="${esc([data.base, data.squareSide, data.height, f.squareArea, f.parallelogramArea, f.totalArea].join(","))}" data-difficulty-design="${["guided", "source", "independent-reasoning"][level]}"></span>`;
    return {
      prompt: `다음은 평행사변형과 정사각형을 겹치지 않게 이어 붙여서 만든 도형입니다. 이 도형의 넓이가 ${fmt(f.totalArea)}cm²일 때 □ 안에 알맞은 수를 써넣으세요.${svg(data, false, poolIndex)}${extra}${evidence}`,
      answer: `${fmt(data.height)}cm`,
      solution: `정사각형의 넓이는 ${fmt(data.squareSide)}×${fmt(data.squareSide)}=${fmt(f.squareArea)}cm²입니다. 평행사변형의 넓이는 ${fmt(f.totalArea)}-${fmt(f.squareArea)}=${fmt(f.parallelogramArea)}cm²이고, 밑변이 ${fmt(data.base)}cm이므로 높이는 ${fmt(f.parallelogramArea)}÷${fmt(data.base)}=${fmt(data.height)}cm입니다.`,
      answerVisual: `<div class="verified-answer-diagram source61-answer-diagram source61-e1m3-answer" data-answer-source="${sourceItemId}" data-verified-pool-index="${poolIndex}">${svg(data, true, poolIndex)}${mathBoard(data, f)}<div class="solution-answer-caption">문제와 같은 도형에서 넓이를 나누어 확인한 답</div></div>`,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: 3,
      sourceItemId, generator: generatorKey, variantProvenance: poolIndex === 0 ? "source-values" : "source-structure-variant",
      difficultyDesign: ["guided", "source", "independent-reasoning"][level]
    };
  };
  if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
  markInventory();
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("6-1 소수의 나눗셈 개념탐구 2 예제 2 생성기를 불러오지 못했습니다.");

  const sourceItemId = "6-1-u3-e2-example-2";
  const generatorKey = "sourceGrade6DecimalDivisionE2Example2";
  const pools = Object.freeze([
    Object.freeze({ side: 2.4 }),
    Object.freeze({ side: 3.6 }),
    Object.freeze({ side: 4.2 })
  ]);
  const fmt = value => Number(value).toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
  const poolIndexForSeed = seed => {
    let hash = 2166136261;
    for (const character of String(seed ?? 0)) {
      hash ^= character.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0) % pools.length;
  };
  const facts = data => {
    const leftParallel = Math.round(data.side / 6 * 100) / 100;
    const rightParallel = Math.round(data.side / 3 * 100) / 100;
    const areaByTrapezoid = Math.round((leftParallel + rightParallel) * data.side / 2 * 100) / 100;
    const areaBySquareRatio = Math.round(data.side * data.side / 4 * 100) / 100;
    const candidates = [areaByTrapezoid, areaBySquareRatio].filter((value, index, all) => all.indexOf(value) === index);
    return { leftParallel, rightParallel, areaByTrapezoid, areaBySquareRatio, candidates };
  };
  const model = () => {
    const x0 = 80, y0 = 70, side = 125;
    const A = { x: x0, y: y0 };
    const G = { x: x0 + side, y: y0 + side / 3 };
    const N = { x: x0 + side, y: y0 + side / 2 };
    const D = { x: x0 + side * 2, y: y0 + side };
    const R = { x: x0 + side * 2, y: y0 + side * 2 / 3 };
    const lowerEnd = D;
    const upperEnd = { x: x0 + side * 3, y: y0 + side };
    return { x0, y0, side, A, G, N, D, R, lowerEnd, upperEnd };
  };
  const pointText = point => `${point.x.toFixed(4)},${point.y.toFixed(4)}`;
  const svg = (data, solved, poolIndex) => {
    const m = model();
    const f = facts(data);
    const points = `A:${pointText(m.A)};G:${pointText(m.G)};N:${pointText(m.N)};D:${pointText(m.D)};R:${pointText(m.R)};L:${pointText(m.lowerEnd)};U:${pointText(m.upperEnd)}`;
    const targetPoints = [m.G, m.N, m.D, m.R].map(pointText).join(" ");
    const labels = [
      ["ㄱ", m.G.x - 13, m.G.y - 12],
      ["ㄴ", m.N.x - 13, m.N.y + 14],
      ["ㄷ", m.D.x + 15, m.D.y - 11],
      ["ㄹ", m.R.x + 15, m.R.y - 7]
    ].map(([label, x, y]) => `<text class="source61-e2ex2-point-label" x="${x}" y="${y}">${label}</text>`).join("");
    const topDimensions = [0, 1, 2].map(index => {
      const left = m.x0 + index * m.side;
      // 원본 예제 2-2: 길이는 변 바깥쪽 점선 호
      return `<path class="source61-e2ex2-dimension" d="M${left},${m.y0} Q${left + m.side / 2},${m.y0 - 30} ${left + m.side},${m.y0}" style="stroke:#333;stroke-width:1;stroke-dasharray:3 3"/><text class="source61-e2ex2-measure" x="${left + m.side / 2}" y="${m.y0 - 24}">${fmt(data.side)}cm</text>`;
    }).join("");
    const answerLayer = solved
      ? `<text class="source61-e2ex2-result" x="250" y="238">사각형 ㄱㄴㄷㄹ의 넓이 ${fmt(f.areaByTrapezoid)}cm²</text>`
      : "";
    return `<svg class="geometry-diagram source61-e2ex2-diagram ${solved ? "is-solved" : ""}" viewBox="0 0 500 260" role="img" aria-label="정사각형 세 개와 두 선분으로 만든 사각형 ㄱㄴㄷㄹ" data-source61-e2ex2-model="three-joined-squares-two-segments" data-source61-e2ex2-phase="${solved ? "answer" : "problem"}" data-source61-e2ex2-points="${points}" data-target-order="G-N-D-R" data-source61-e2ex2-side="${data.side}" data-source61-e2ex2-area="${f.areaByTrapezoid}" data-pool="${poolIndex}">
      <rect class="source61-e2ex2-square-strip" x="${m.x0}" y="${m.y0}" width="${m.side * 3}" height="${m.side}"/>
      <path class="source61-e2ex2-divider" d="M${m.x0 + m.side},${m.y0} V${m.y0 + m.side} M${m.x0 + m.side * 2},${m.y0} V${m.y0 + m.side}"/>
      <polygon class="source61-e2ex2-target ${solved ? "is-solved" : ""}" points="${targetPoints}"${solved ? "" : ' style="fill:#d4d4d4;fill-opacity:1"'}/>
      <path class="source61-e2ex2-segment" d="M${pointText(m.A)} L${pointText(m.upperEnd)} M${pointText(m.A)} L${pointText(m.lowerEnd)}"/>
      ${topDimensions}
      <path class="source61-e2ex2-dimension" d="M${m.x0},${m.y0} Q${m.x0 - 30},${m.y0 + m.side / 2} ${m.x0},${m.y0 + m.side}" style="stroke:#333;stroke-width:1;stroke-dasharray:3 3"/>
      <text class="source61-e2ex2-measure" x="38" y="${m.y0 + m.side / 2}">${fmt(data.side)}cm</text>
      ${labels}${answerLayer}
    </svg>`;
  };
  const mathBoard = (data, f) => `<div class="source61-math-board source61-e2ex2-board"><strong>평행한 두 변을 구해 확인</strong><div class="source61-math-row"><span>ㄱㄴ</span><b>${fmt(data.side)}÷6=${fmt(f.leftParallel)}cm</b></div><div class="source61-math-row"><span>ㄹㄷ</span><b>${fmt(data.side)}÷3=${fmt(f.rightParallel)}cm</b></div><div class="source61-math-row"><span>넓이</span><b>(${fmt(f.leftParallel)}+${fmt(f.rightParallel)})×${fmt(data.side)}÷2=${fmt(f.areaByTrapezoid)}cm²</b></div></div>`;

  const markInventory = () => {
    const patch = item => Object.assign(item, {
      generatorKey, reviewLocked: false, reviewReason: "", answerVisualStatus: "verified",
      generationMode: "fixed-verified-pool", verifiedVariantTarget: 3, verifiedVariantCount: 3,
      verifiedVariantProvenance: ["source-values", "source-structure-variant", "source-structure-variant"], variant: 0
    });
    if (Array.isArray(window.HSE_SOURCE_INVENTORY_GRADE6?.items)) window.HSE_SOURCE_INVENTORY_GRADE6.items.filter(item => item.sourceItemId === sourceItemId).forEach(patch);
    const semesters = window.HSE_CURRICULUM?.semesters || [];
    semesters.flatMap(semester => semester.units || []).flatMap(unit => unit.subunits || []).flatMap(subunit => subunit.types || []).filter(type => type.sourceItemId === sourceItemId).forEach(patch);
  };

  const originalKey = api.generatorKey;
  const originalGenerate = api.generate;
  api.generatorKey = type => type?.sourceItemId === sourceItemId || type?.generatorKey === generatorKey ? generatorKey : originalKey(type);
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    if (type?.sourceItemId !== sourceItemId && type?.generatorKey !== generatorKey) return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
    const poolIndex = poolIndexForSeed(seed);
    const data = pools[poolIndex];
    const f = facts(data);
    if (f.candidates.length !== 1 || f.areaByTrapezoid !== f.areaBySquareRatio) throw new Error(`${sourceItemId}: 두 독립 계산의 답이 하나로 일치하지 않습니다.`);
    const level = Math.max(0, Math.min(2, 1 + Number(difficultyOffset || 0)));
    const extra = level === 0
      ? `<p class="question-step" data-step-evidence="guided">두 선분이 첫째와 둘째 세로선에서 만나는 높이를 먼저 구해 보세요.</p>`
      : level === 2 ? `<p class="question-step source61-challenge" data-step-evidence="independent-reasoning">사각형 ㄱㄴㄷㄹ의 평행한 두 변의 길이가 어떻게 정해지는지 그림을 이용해 설명해 보세요.</p>` : "";
    const difficultyDesign = ["guided", "source", "independent-reasoning"][level];
    const evidence = `<span hidden data-source61-e2ex2-kind="three-square-intersection-quadrilateral" data-source-item="${sourceItemId}" data-values="${[data.side, f.leftParallel, f.rightParallel, f.areaByTrapezoid].join(",")}" data-difficulty-design="${difficultyDesign}"></span>`;
    return {
      prompt: `다음 그림과 같이 한 변이 ${fmt(data.side)}cm인 정사각형 3개를 겹치지 않게 붙여 놓았습니다. 사각형 ㄱㄴㄷㄹ의 넓이는 몇 cm²인가요?${svg(data, false, poolIndex)}${extra}${evidence}`,
      answer: `${fmt(f.areaByTrapezoid)}cm²`,
      solution: `ㄱㄴ은 ${fmt(data.side)}÷6=${fmt(f.leftParallel)}cm이고, ㄹㄷ은 ${fmt(data.side)}÷3=${fmt(f.rightParallel)}cm입니다. 두 변 사이의 거리는 ${fmt(data.side)}cm이므로 사각형 ㄱㄴㄷㄹ의 넓이는 (${fmt(f.leftParallel)}+${fmt(f.rightParallel)})×${fmt(data.side)}÷2=${fmt(f.areaByTrapezoid)}cm²입니다.`,
      answerVisual: `<div class="verified-answer-diagram source61-answer-diagram source61-e2ex2-answer" data-answer-source="${sourceItemId}" data-verified-pool-index="${poolIndex}">${svg(data, true, poolIndex)}${mathBoard(data, f)}<div class="solution-answer-caption">문제와 같은 점·선분에서 넓이를 다시 계산한 답</div></div>`,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: 3,
      sourceItemId, generator: generatorKey, variantProvenance: poolIndex === 0 ? "source-values" : "source-structure-variant", difficultyDesign
    };
  };
  if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
  markInventory();
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("6-1 소수의 나눗셈 개념탐구 2 예제 2-4 생성기를 불러오지 못했습니다.");

  const sourceItemId = "6-1-u3-e2-example-4";
  const generatorKey = "sourceGrade6DecimalDivisionE2Example4";
  const pools = Object.freeze([
    Object.freeze({ rectangleWidth: 5, triangleBase: 9, gap: 8.7, periodSeconds: 3, distancePerPeriod: 1.95, elapsedSeconds: 20 }),
    Object.freeze({ rectangleWidth: 4.8, triangleBase: 8, gap: 8.3, periodSeconds: 4, distancePerPeriod: 3.12, elapsedSeconds: 15 }),
    Object.freeze({ rectangleWidth: 6, triangleBase: 10, gap: 9.3, periodSeconds: 5, distancePerPeriod: 3.75, elapsedSeconds: 18 })
  ]);
  const round = (value, places = 6) => Math.round((Number(value) + Number.EPSILON) * 10 ** places) / 10 ** places;
  const fmt = value => round(value).toFixed(6).replace(/0+$/, "").replace(/\.$/, "");
  const poolIndexForSeed = seed => {
    let hash = 2166136261;
    for (const character of String(seed ?? 0)) {
      hash ^= character.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0) % pools.length;
  };
  const facts = data => {
    const triangleHeight = round(data.triangleBase / 2);
    const movedDistance = round(data.distancePerPeriod * data.elapsedSeconds / data.periodSeconds);
    const overlapWidth = round(movedDistance - data.gap);
    const areaByTriangle = round(overlapWidth * overlapWidth / 2);
    return { triangleHeight, movedDistance, overlapWidth, areaByTriangle };
  };
  const model = data => {
    const f = facts(data);
    const x0 = 50;
    const baseline = 185;
    const scale = Math.min(18, 460 / (data.rectangleWidth + data.gap + data.triangleBase));
    const rectangleHeight = f.triangleHeight * scale;
    const initialLeft = x0;
    const initialRight = initialLeft + data.rectangleWidth * scale;
    const triangleLeft = initialRight + data.gap * scale;
    const triangleRight = triangleLeft + data.triangleBase * scale;
    const apex = { x: triangleLeft + data.triangleBase * scale / 2, y: baseline - rectangleHeight };
    const finalLeft = initialLeft + f.movedDistance * scale;
    const finalRight = finalLeft + data.rectangleWidth * scale;
    const overlapTop = { x: finalRight, y: baseline - f.overlapWidth * scale };
    return {
      scale, baseline, rectangleHeight, initialLeft, initialRight, triangleLeft, triangleRight, apex, finalLeft, finalRight,
      overlap: [{ x: triangleLeft, y: baseline }, { x: finalRight, y: baseline }, overlapTop]
    };
  };
  const point = value => `${round(value.x, 4).toFixed(4)},${round(value.y, 4).toFixed(4)}`;
  // 원본 예제 2-4: 두 도형 사이에 굵은 화살표(➡)만 두고 "오른쪽으로 이동" 글귀는 없다. 길이는 아래쪽 점선 호.
  const blockArrow = (cx, cy, direction) => `<path class="source61-e2ex4-arrow" d="M${cx - 13 * direction},${cy - 4} H${cx + 2 * direction} V${cy - 10} L${cx + 14 * direction},${cy} L${cx + 2 * direction},${cy + 10} V${cy + 4} H${cx - 13 * direction} Z" style="fill:#333;stroke:none"/>`;
  const dimArc = (x1, x2, y) => `<path class="source61-e2ex4-dimension" d="M${x1},${y} Q${(x1 + x2) / 2},${y + 30} ${x2},${y}" style="stroke:#333;stroke-width:1;stroke-dasharray:3 3"/>`;
  const svg = (data, solved, poolIndex) => {
    const f = facts(data);
    const m = model(data);
    const top = m.baseline - m.rectangleHeight;
    const points = [
      `IL:${point({ x: m.initialLeft, y: m.baseline })}`,
      `IR:${point({ x: m.initialRight, y: m.baseline })}`,
      `TL:${point({ x: m.triangleLeft, y: m.baseline })}`,
      `TA:${point(m.apex)}`,
      `TR:${point({ x: m.triangleRight, y: m.baseline })}`,
      `FL:${point({ x: m.finalLeft, y: m.baseline })}`,
      `FR:${point({ x: m.finalRight, y: m.baseline })}`,
      `OT:${point(m.overlap[2])}`
    ].join(";");
    const initialRect = `<rect class="source61-e2ex4-rectangle ${solved ? "is-initial" : ""}"${solved ? "" : ' style="fill:#d9d9d9;stroke:#222"'} x="${m.initialLeft}" y="${top}" width="${data.rectangleWidth * m.scale}" height="${m.rectangleHeight}"/>`;
    const triangle = `<polygon class="source61-e2ex4-triangle" style="fill:#8f8f8f;stroke:#222" points="${point({ x: m.triangleLeft, y: m.baseline })} ${point(m.apex)} ${point({ x: m.triangleRight, y: m.baseline })}"/><path class="source61-e2ex4-right-angle" d="M${m.apex.x - 9},${m.apex.y + 9} L${m.apex.x},${m.apex.y + 18} L${m.apex.x + 9},${m.apex.y + 9}"/>`;
    const answerLayer = solved ? `<rect class="source61-e2ex4-rectangle is-final" x="${m.finalLeft}" y="${top}" width="${data.rectangleWidth * m.scale}" height="${m.rectangleHeight}"/><polygon class="source61-e2ex4-overlap is-solved" points="${m.overlap.map(point).join(" ")}"/><path class="source61-e2ex4-move-bracket" d="M${m.initialLeft},48 H${m.finalLeft} M${m.initialLeft},43 V53 M${m.finalLeft},43 V53"/><text class="source61-e2ex4-move-label" x="${(m.initialLeft + m.finalLeft) / 2}" y="31">${fmt(f.movedDistance)}cm 이동</text><text class="source61-e2ex4-result" x="280" y="280">겹친 넓이 ${fmt(f.areaByTriangle)}cm²</text>` : `${blockArrow((m.initialRight + m.triangleLeft) / 2, (top + m.baseline) / 2, 1)}`;
    const dimensionY = m.baseline + 31;
    return `<svg class="geometry-diagram source61-e2ex4-diagram ${solved ? "is-solved" : ""}" viewBox="0 0 560 300" role="img" aria-label="오른쪽으로 이동하는 직사각형과 직각이등변삼각형" data-source61-e2ex4-model="moving-rectangle-right-isosceles-overlap" data-source61-e2ex4-phase="${solved ? "answer" : "problem"}" data-source61-e2ex4-points="${points}" data-source61-e2ex4-values="${[data.rectangleWidth, data.triangleBase, data.gap, data.periodSeconds, data.distancePerPeriod, data.elapsedSeconds, f.movedDistance, f.overlapWidth, f.areaByTriangle].join(",")}" data-pool="${poolIndex}">
      <path class="source61-e2ex4-guide" d="M${m.initialLeft},${top} H${m.triangleRight + 12} M${m.initialLeft},${m.baseline} H${m.triangleRight + 12}"/>
      ${initialRect}${triangle}${answerLayer}
      ${dimArc(m.initialLeft, m.initialRight, m.baseline + 2)}
      <text class="source61-e2ex4-measure" x="${(m.initialLeft + m.initialRight) / 2}" y="${m.baseline + 30}">${fmt(data.rectangleWidth)}cm</text>
      ${dimArc(m.initialRight, m.triangleLeft, m.baseline + 2)}
      <text class="source61-e2ex4-measure" x="${(m.initialRight + m.triangleLeft) / 2}" y="${m.baseline + 30}">${fmt(data.gap)}cm</text>
      ${dimArc(m.triangleLeft, m.triangleRight, m.baseline + 2)}
      <text class="source61-e2ex4-measure" x="${(m.triangleLeft + m.triangleRight) / 2}" y="${m.baseline + 30}">${fmt(data.triangleBase)}cm</text>
    </svg>`;
  };
  const row = (label, value) => `<div class="source61-math-row"><span>${label}</span><b>${value}</b></div>`;
  const mathBoard = (data, f) => `<div class="source61-math-board source61-e2ex4-board"><strong>이동한 거리와 겹친 넓이</strong>${row("이동한 거리", `${fmt(data.distancePerPeriod)}÷${data.periodSeconds}×${data.elapsedSeconds}=${fmt(f.movedDistance)}cm`)}${row("겹친 가로", `${fmt(f.movedDistance)}-${fmt(data.gap)}=${fmt(f.overlapWidth)}cm`)}${row("겹친 넓이", `${fmt(f.overlapWidth)}×${fmt(f.overlapWidth)}÷2=${fmt(f.areaByTriangle)}cm²`)}</div>`;

  const markInventory = () => {
    const patch = item => Object.assign(item, {
      generatorKey, reviewLocked: false, reviewReason: "", answerVisualStatus: "verified",
      generationMode: "fixed-verified-pool", verifiedVariantTarget: 3, verifiedVariantCount: 3,
      verifiedVariantProvenance: ["source-values", "source-structure-variant", "source-structure-variant"], variant: 0
    });
    if (Array.isArray(window.HSE_SOURCE_INVENTORY_GRADE6?.items)) window.HSE_SOURCE_INVENTORY_GRADE6.items.filter(item => item.sourceItemId === sourceItemId).forEach(patch);
    const semesters = window.HSE_CURRICULUM?.semesters || [];
    semesters.flatMap(semester => semester.units || []).flatMap(unit => unit.subunits || []).flatMap(subunit => subunit.types || []).filter(type => type.sourceItemId === sourceItemId).forEach(patch);
  };

  const originalKey = api.generatorKey;
  const originalGenerate = api.generate;
  api.generatorKey = type => type?.sourceItemId === sourceItemId || type?.generatorKey === generatorKey ? generatorKey : originalKey(type);
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    if (type?.sourceItemId !== sourceItemId && type?.generatorKey !== generatorKey) return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
    const poolIndex = poolIndexForSeed(seed);
    const data = pools[poolIndex];
    const f = facts(data);
    const m = model(data);
    const polygonArea = Math.abs(m.overlap.reduce((sum, current, index) => { const next = m.overlap[(index + 1) % m.overlap.length]; return sum + current.x * next.y - next.x * current.y; }, 0)) / 2 / (m.scale * m.scale);
    if (!(f.overlapWidth > 0 && f.overlapWidth < f.triangleHeight) || round(polygonArea) !== f.areaByTriangle) throw new Error(`${sourceItemId}: 이동 뒤 겹친 도형과 넓이가 하나로 정해지지 않습니다.`);
    const level = Math.max(0, Math.min(2, 1 + Number(difficultyOffset || 0)));
    const extra = level === 0
      ? `<p class="question-step" data-step-evidence="guided">먼저 ${data.elapsedSeconds}초 동안 움직인 거리에서 처음 두 도형 사이의 거리를 빼 보세요.</p>`
      : level === 2 ? `<p class="question-step source61-challenge" data-step-evidence="independent-reasoning">겹친 부분이 왜 밑변과 높이가 같은 직각이등변삼각형이 되는지 그림을 이용해 설명해 보세요.</p>` : "";
    const difficultyDesign = ["guided", "source", "independent-reasoning"][level];
    const values = [data.rectangleWidth, data.triangleBase, data.gap, data.periodSeconds, data.distancePerPeriod, data.elapsedSeconds, f.movedDistance, f.overlapWidth, f.areaByTriangle];
    const evidence = `<span hidden data-source61-e2ex4-kind="moving-rectangle-right-isosceles-overlap" data-source-item="${sourceItemId}" data-values="${values.join(",")}" data-result-contract="single-value" data-difficulty-design="${difficultyDesign}"></span>`;
    return {
      prompt: `그림과 같은 직사각형과 직각이등변삼각형이 있습니다. 직사각형이 ${data.periodSeconds}초에 ${fmt(data.distancePerPeriod)}cm씩 화살표 방향으로 평행하게 움직인다면 ${data.elapsedSeconds}초 후 두 도형이 서로 겹쳐지는 부분의 넓이는 몇 cm²인가요?${svg(data, false, poolIndex)}${extra}${evidence}`,
      answer: `${fmt(f.areaByTriangle)}cm²`,
      solution: `직사각형은 ${fmt(data.distancePerPeriod)}÷${data.periodSeconds}×${data.elapsedSeconds}=${fmt(f.movedDistance)}cm 움직입니다. 처음 간격을 빼면 겹친 부분의 밑변과 높이는 각각 ${fmt(f.movedDistance)}-${fmt(data.gap)}=${fmt(f.overlapWidth)}cm입니다. 따라서 넓이는 ${fmt(f.overlapWidth)}×${fmt(f.overlapWidth)}÷2=${fmt(f.areaByTriangle)}cm²입니다.`,
      answerVisual: `<div class="verified-answer-diagram source61-answer-diagram source61-e2ex4-answer" data-answer-source="${sourceItemId}" data-verified-pool-index="${poolIndex}">${svg(data, true, poolIndex)}${mathBoard(data, f)}<div class="solution-answer-caption">문제와 같은 도형을 옮겨 겹친 부분을 확인한 답</div></div>`,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: 3,
      sourceItemId, generator: generatorKey, variantProvenance: poolIndex === 0 ? "source-values" : "source-structure-variant", difficultyDesign
    };
  };
  if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
  markInventory();
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("6-1 소수의 나눗셈 개념탐구 2 Mission 6 생성기를 불러오지 못했습니다.");

  const sourceItemId = "6-1-u3-e2-mission-6";
  const generatorKey = "sourceGrade6DecimalDivisionE2Mission6";
  const pools = Object.freeze([
    Object.freeze({ triangleBase: 3, rectangleWidth: 6, gap: 10, trianglePeriod: 2, triangleDistance: 3.2, rectanglePeriod: 3, rectangleDistance: 2.1, elapsedSeconds: 5 }),
    Object.freeze({ triangleBase: 4, rectangleWidth: 6.5, gap: 9.2, trianglePeriod: 2, triangleDistance: 2.4, rectanglePeriod: 3, rectangleDistance: 1.8, elapsedSeconds: 6 }),
    Object.freeze({ triangleBase: 5, rectangleWidth: 7, gap: 12.4, trianglePeriod: 3, triangleDistance: 3.6, rectanglePeriod: 4, rectangleDistance: 2.4, elapsedSeconds: 8 })
  ]);
  const round = (value, places = 6) => Math.round((Number(value) + Number.EPSILON) * 10 ** places) / 10 ** places;
  const fmt = value => round(value).toFixed(6).replace(/0+$/, "").replace(/\.$/, "");
  const poolIndexForSeed = seed => {
    let hash = 2166136261;
    for (const character of String(seed ?? 0)) {
      hash ^= character.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0) % pools.length;
  };
  const facts = data => {
    const triangleHeight = round(data.triangleBase / 2);
    const triangleMove = round(data.triangleDistance * data.elapsedSeconds / data.trianglePeriod);
    const rectangleMove = round(data.rectangleDistance * data.elapsedSeconds / data.rectanglePeriod);
    const closedDistance = round(triangleMove + rectangleMove);
    const overlapWidth = round(closedDistance - data.gap);
    const overlapArea = round(overlapWidth * overlapWidth / 2);
    return { triangleHeight, triangleMove, rectangleMove, closedDistance, overlapWidth, overlapArea };
  };
  const model = data => {
    const f = facts(data);
    const x0 = 44;
    const baseline = 188;
    const totalWidth = data.triangleBase + data.gap + data.rectangleWidth;
    const scale = Math.min(23, 472 / totalWidth);
    const triangleLeft = x0;
    const triangleRight = triangleLeft + data.triangleBase * scale;
    const triangleApex = { x: triangleLeft + data.triangleBase * scale / 2, y: baseline - f.triangleHeight * scale };
    const rectangleLeft = triangleRight + data.gap * scale;
    const rectangleRight = rectangleLeft + data.rectangleWidth * scale;
    const rectangleTop = baseline - f.triangleHeight * scale;
    const finalTriangleLeft = triangleLeft + f.triangleMove * scale;
    const finalTriangleRight = triangleRight + f.triangleMove * scale;
    const finalTriangleApex = { x: triangleApex.x + f.triangleMove * scale, y: triangleApex.y };
    const finalRectangleLeft = rectangleLeft - f.rectangleMove * scale;
    const finalRectangleRight = rectangleRight - f.rectangleMove * scale;
    const overlapTop = { x: finalRectangleLeft, y: baseline - f.overlapWidth * scale };
    return {
      scale, baseline, triangleLeft, triangleRight, triangleApex, rectangleLeft, rectangleRight, rectangleTop,
      finalTriangleLeft, finalTriangleRight, finalTriangleApex, finalRectangleLeft, finalRectangleRight,
      overlap: [{ x: finalRectangleLeft, y: baseline }, { x: finalTriangleRight, y: baseline }, overlapTop]
    };
  };
  const point = value => `${round(value.x, 4).toFixed(4)},${round(value.y, 4).toFixed(4)}`;
  const rightAngle = apex => `<path class="source61-e2m6-right-angle" d="M${apex.x - 8},${apex.y + 8} L${apex.x},${apex.y + 16} L${apex.x + 8},${apex.y + 8}"/>`;
  const triangle = (left, apex, right, className) => `<polygon class="source61-e2m6-triangle ${className}" points="${point({ x: left, y: apex.y + (apex.x - left) })} ${point(apex)} ${point({ x: right, y: apex.y + (right - apex.x) })}"/>${rightAngle(apex)}`;
  // 원본 Mission 6: 삼각형 오른쪽에 ➡, 직사각형 왼쪽에 ⬅ 굵은 화살표만 두고 "오른쪽"·"왼쪽" 글귀는 없다. 두 도형은 회색, 길이는 아래쪽 점선 호.
  const blockArrow = (cx, cy, direction) => `<path class="source61-e2m6-arrow" d="M${cx - 12 * direction},${cy - 4} H${cx + 2 * direction} V${cy - 9} L${cx + 13 * direction},${cy} L${cx + 2 * direction},${cy + 9} V${cy + 4} H${cx - 12 * direction} Z" style="fill:#333;stroke:none"/>`;
  const dimArc = (x1, x2, y) => `<path class="source61-e2m6-dimension" d="M${x1},${y} Q${(x1 + x2) / 2},${y + 28} ${x2},${y}" style="stroke:#333;stroke-width:1;stroke-dasharray:3 3"/>`;
  const svg = (data, solved, poolIndex) => {
    const f = facts(data);
    const m = model(data);
    const points = [
      `ITL:${point({ x: m.triangleLeft, y: m.baseline })}`,
      `ITA:${point(m.triangleApex)}`,
      `ITR:${point({ x: m.triangleRight, y: m.baseline })}`,
      `IRL:${point({ x: m.rectangleLeft, y: m.baseline })}`,
      `IRR:${point({ x: m.rectangleRight, y: m.baseline })}`,
      `FTL:${point({ x: m.finalTriangleLeft, y: m.baseline })}`,
      `FTA:${point(m.finalTriangleApex)}`,
      `FTR:${point({ x: m.finalTriangleRight, y: m.baseline })}`,
      `FRL:${point({ x: m.finalRectangleLeft, y: m.baseline })}`,
      `FRR:${point({ x: m.finalRectangleRight, y: m.baseline })}`,
      `OT:${point(m.overlap[2])}`
    ].join(";");
    const values = [data.triangleBase, data.rectangleWidth, data.gap, data.trianglePeriod, data.triangleDistance, data.rectanglePeriod, data.rectangleDistance, data.elapsedSeconds, f.triangleMove, f.rectangleMove, f.overlapWidth, f.overlapArea];
    const initialTriangle = triangle(m.triangleLeft, m.triangleApex, m.triangleRight, solved ? "is-initial" : "").replace('"/>', solved ? '"/>' : '" style="fill:#d9d9d9;stroke:#222"/>');
    const initialRectangle = `<rect class="source61-e2m6-rectangle ${solved ? "is-initial" : ""}"${solved ? "" : ' style="fill:#d9d9d9;stroke:#222"'} x="${m.rectangleLeft}" y="${m.rectangleTop}" width="${data.rectangleWidth * m.scale}" height="${f.triangleHeight * m.scale}"/>`;
    const midY = (m.triangleApex.y + m.baseline) / 2;
    const moveArrows = solved ? "" : `${blockArrow(m.triangleRight + 26, midY, 1)}${blockArrow(m.rectangleLeft - 26, midY, -1)}`;
    const answerLayer = solved ? `${triangle(m.finalTriangleLeft, m.finalTriangleApex, m.finalTriangleRight, "is-final")}<rect class="source61-e2m6-rectangle is-final" x="${m.finalRectangleLeft}" y="${m.rectangleTop}" width="${data.rectangleWidth * m.scale}" height="${f.triangleHeight * m.scale}"/><polygon class="source61-e2m6-overlap is-solved" points="${m.overlap.map(point).join(" ")}"/><text class="source61-e2m6-result" x="280" y="279">겹친 넓이 ${fmt(f.overlapArea)}cm²</text>` : "";
    const dimensionY = m.baseline + 28;
    return `<svg class="geometry-diagram source61-e2m6-diagram ${solved ? "is-solved" : ""}" viewBox="0 0 560 300" role="img" aria-label="서로 마주 보며 움직이는 직각이등변삼각형과 직사각형" data-source61-e2m6-model="opposing-moving-shapes-overlap" data-source61-e2m6-phase="${solved ? "answer" : "problem"}" data-source61-e2m6-points="${points}" data-source61-e2m6-values="${values.join(",")}" data-pool="${poolIndex}">
      <path class="source61-e2m6-guide" d="M${m.triangleLeft - 8},${m.triangleApex.y} H${m.rectangleRight + 8} M${m.triangleLeft - 8},${m.baseline} H${m.rectangleRight + 8}"/>
      ${initialTriangle}${initialRectangle}${moveArrows}${answerLayer}
      ${dimArc(m.triangleLeft, m.triangleRight, m.baseline + 2)}
      <text class="source61-e2m6-measure" x="${(m.triangleLeft + m.triangleRight) / 2}" y="${m.baseline + 28}">${fmt(data.triangleBase)}cm</text>
      ${dimArc(m.triangleRight, m.rectangleLeft, m.baseline + 2)}
      <text class="source61-e2m6-measure" x="${(m.triangleRight + m.rectangleLeft) / 2}" y="${m.baseline + 28}">${fmt(data.gap)}cm</text>
      ${dimArc(m.rectangleLeft, m.rectangleRight, m.baseline + 2)}
      <text class="source61-e2m6-measure" x="${(m.rectangleLeft + m.rectangleRight) / 2}" y="${m.baseline + 28}">${fmt(data.rectangleWidth)}cm</text>
    </svg>`;
  };
  const row = (label, value) => `<div class="source61-math-row"><span>${label}</span><b>${value}</b></div>`;
  const mathBoard = (data, f) => `<div class="source61-math-board source61-e2m6-board"><strong>두 도형이 움직인 거리와 겹친 넓이</strong>${row("삼각형 이동", `${fmt(data.triangleDistance)}÷${data.trianglePeriod}×${data.elapsedSeconds}=${fmt(f.triangleMove)}cm`)}${row("직사각형 이동", `${fmt(data.rectangleDistance)}÷${data.rectanglePeriod}×${data.elapsedSeconds}=${fmt(f.rectangleMove)}cm`)}${row("겹친 가로", `${fmt(f.triangleMove)}+${fmt(f.rectangleMove)}-${fmt(data.gap)}=${fmt(f.overlapWidth)}cm`)}${row("겹친 넓이", `${fmt(f.overlapWidth)}×${fmt(f.overlapWidth)}÷2=${fmt(f.overlapArea)}cm²`)}</div>`;

  const markInventory = () => {
    const patch = item => Object.assign(item, {
      generatorKey, reviewLocked: false, reviewReason: "", answerVisualStatus: "verified",
      generationMode: "fixed-verified-pool", verifiedVariantTarget: 3, verifiedVariantCount: 3,
      verifiedVariantProvenance: ["source-values", "source-structure-variant", "source-structure-variant"], variant: 0
    });
    if (Array.isArray(window.HSE_SOURCE_INVENTORY_GRADE6?.items)) window.HSE_SOURCE_INVENTORY_GRADE6.items.filter(item => item.sourceItemId === sourceItemId).forEach(patch);
    const semesters = window.HSE_CURRICULUM?.semesters || [];
    semesters.flatMap(semester => semester.units || []).flatMap(unit => unit.subunits || []).flatMap(subunit => subunit.types || []).filter(type => type.sourceItemId === sourceItemId).forEach(patch);
  };

  const originalKey = api.generatorKey;
  const originalGenerate = api.generate;
  api.generatorKey = type => type?.sourceItemId === sourceItemId || type?.generatorKey === generatorKey ? generatorKey : originalKey(type);
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    if (type?.sourceItemId !== sourceItemId && type?.generatorKey !== generatorKey) return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
    const poolIndex = poolIndexForSeed(seed);
    const data = pools[poolIndex];
    const f = facts(data);
    if (!(f.overlapWidth > 0 && f.overlapWidth <= f.triangleHeight)) throw new Error(`${sourceItemId}: 겹친 부분이 하나의 직각삼각형으로 정해지지 않습니다.`);
    const level = Math.max(0, Math.min(2, 1 + Number(difficultyOffset || 0)));
    const extra = level === 0
      ? `<p class="question-step" data-step-evidence="guided">먼저 ${data.elapsedSeconds}초 동안 두 도형이 각각 움직인 거리를 구해 더해 보세요.</p>`
      : level === 2 ? `<p class="question-step source61-challenge" data-step-evidence="independent-reasoning">겹친 부분의 밑변과 높이가 왜 같은지 그림을 이용해 설명해 보세요.</p>` : "";
    const difficultyDesign = ["guided", "source", "independent-reasoning"][level];
    const evidence = `<span hidden data-source61-e2m6-kind="opposing-moving-shapes-overlap" data-source-item="${sourceItemId}" data-result-contract="single-value" data-difficulty-design="${difficultyDesign}"></span>`;
    return {
      prompt: `그림과 같은 직각이등변삼각형과 직사각형이 있습니다. 직각이등변삼각형은 ${data.trianglePeriod}초에 ${fmt(data.triangleDistance)}cm, 직사각형은 ${data.rectanglePeriod}초에 ${fmt(data.rectangleDistance)}cm씩 화살표 방향으로 각각 평행하게 움직입니다. ${data.elapsedSeconds}초 후 두 도형이 서로 겹쳐진 부분의 넓이는 몇 cm²인가요?${svg(data, false, poolIndex)}${extra}${evidence}`,
      answer: `${fmt(f.overlapArea)}cm²`,
      solution: `직각이등변삼각형은 ${fmt(data.triangleDistance)}÷${data.trianglePeriod}×${data.elapsedSeconds}=${fmt(f.triangleMove)}cm, 직사각형은 ${fmt(data.rectangleDistance)}÷${data.rectanglePeriod}×${data.elapsedSeconds}=${fmt(f.rectangleMove)}cm 움직입니다. 두 이동 거리를 더하고 처음 간격을 빼면 겹친 부분의 밑변과 높이는 각각 ${fmt(f.triangleMove)}+${fmt(f.rectangleMove)}-${fmt(data.gap)}=${fmt(f.overlapWidth)}cm입니다. 따라서 넓이는 ${fmt(f.overlapWidth)}×${fmt(f.overlapWidth)}÷2=${fmt(f.overlapArea)}cm²입니다.`,
      answerVisual: `<div class="verified-answer-diagram source61-answer-diagram source61-e2m6-answer" data-answer-source="${sourceItemId}" data-verified-pool-index="${poolIndex}">${svg(data, true, poolIndex)}${mathBoard(data, f)}<div class="solution-answer-caption">문제와 같은 두 도형을 옮겨 겹친 부분을 확인한 답</div></div>`,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: 3,
      sourceItemId, generator: generatorKey, variantProvenance: poolIndex === 0 ? "source-values" : "source-structure-variant", difficultyDesign
    };
  };
  if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
  markInventory();
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("6-1 소수의 나눗셈 개념탐구 4 예제 4-1 생성기를 불러오지 못했습니다.");

  const sourceItemId = "6-1-u3-e4-example-1";
  const generatorKey = "sourceGrade6DecimalDivisionE4Example1";
  const pools = Object.freeze([
    Object.freeze({ columns: 4, topStart: 1, apexColumn: 3, totalWidth: 15.2, cellHeight: 2.5 }),
    Object.freeze({ columns: 5, topStart: 1, apexColumn: 4, totalWidth: 17.5, cellHeight: 2.4 }),
    Object.freeze({ columns: 5, topStart: 2, apexColumn: 4, totalWidth: 18, cellHeight: 2.2 })
  ]);
  const round = (value, places = 6) => Math.round((Number(value) + Number.EPSILON) * 10 ** places) / 10 ** places;
  const fmt = value => round(value).toFixed(6).replace(/0+$/, "").replace(/\.$/, "");
  const poolIndexForSeed = seed => {
    let hash = 2166136261;
    for (const character of String(seed ?? 0)) {
      hash ^= character.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0) % pools.length;
  };
  const facts = data => {
    const cellWidth = round(data.totalWidth / data.columns);
    const topCellCount = data.columns - data.topStart;
    // 원문 그림: 아래 두 줄은 모두 채우고 맨 윗줄만 topStart부터 채운다(3줄). ㄴㄷ은 맨 아랫줄 위 선에 있다.
    const cellCount = 2 * data.columns + topCellCount;
    const cellArea = round(cellWidth * data.cellHeight);
    const wholeArea = round(cellCount * cellArea);
    const triangleHeight = round(2 * data.cellHeight);
    const triangleArea = round(data.totalWidth * triangleHeight / 2);
    const ratio = round(wholeArea / triangleArea);
    return { cellWidth, topCellCount, cellCount, cellArea, wholeArea, triangleHeight, triangleArea, ratio };
  };
  const model = data => {
    const width = 430;
    const cellWidth = width / data.columns;
    const cellHeight = Math.min(64, cellWidth * data.cellHeight / (data.totalWidth / data.columns));
    const left = 54;
    const baseline = 232;
    const pointAt = (column, row) => ({ x: left + column * cellWidth, y: baseline - row * cellHeight });
    const cells = [];
    for (let row = 0; row < 2; row += 1) for (let column = 0; column < data.columns; column += 1) cells.push({ column, row });
    for (let column = data.topStart; column < data.columns; column += 1) cells.push({ column, row: 2 });
    return {
      width, cellWidth, cellHeight, left, baseline, cells, pointAt,
      triangle: [pointAt(0, 1), pointAt(data.apexColumn, 3), pointAt(data.columns, 1)]
    };
  };
  const point = value => `${round(value.x, 4).toFixed(4)},${round(value.y, 4).toFixed(4)}`;
  // 원본 예제 4-1: 칸 전체 회색, 길이는 점선 호(아래 전체 너비, 오른쪽 아래 칸 높이)이고 높이 글자는 가로로 쓴다.
  const svg = (data, solved, poolIndex) => {
    const f = facts(data);
    const m = model(data);
    const [leftVertex, apex, rightVertex] = m.triangle;
    const points = `N:${point(leftVertex)};G:${point(apex)};D:${point(rightVertex)}`;
    const cells = m.cells.map(cell => `${cell.column},${cell.row}`).join(";");
    const cellRects = m.cells.map(cell => {
      const topLeft = m.pointAt(cell.column, cell.row + 1);
      return `<rect class="source61-e4ex1-cell" x="${topLeft.x}" y="${topLeft.y}" width="${m.cellWidth}" height="${m.cellHeight}"${solved ? "" : ' style="fill:#d9d9d9;stroke:#222"'}/>`;
    }).join("");
    const triangleFill = solved ? `<polygon class="source61-e4ex1-target is-solved" points="${m.triangle.map(point).join(" ")}"/>` : "";
    const dimensionY = m.baseline + 27;
    const rightX = m.left + m.width + 27;
    return `<svg class="geometry-diagram source61-e4ex1-diagram ${solved ? "is-solved" : ""}" viewBox="0 0 560 325" role="img" aria-label="같은 크기의 직사각형을 이어 붙인 도형과 삼각형" data-source61-e4ex1-model="equal-rectangle-grid-triangle-area-ratio" data-source61-e4ex1-phase="${solved ? "answer" : "problem"}" data-source61-e4ex1-points="${points}" data-source61-e4ex1-cells="${cells}" data-source61-e4ex1-values="${[data.columns, data.topStart, data.apexColumn, data.totalWidth, data.cellHeight, f.cellCount, f.wholeArea, f.triangleArea, f.ratio].join(",")}" data-pool="${poolIndex}">
      <g class="source61-e4ex1-grid">${cellRects}</g>${triangleFill}
      <polyline class="source61-e4ex1-triangle" points="${m.triangle.map(point).join(" ")} ${point(leftVertex)}"/>
      <text class="source61-e4ex1-point-label" x="${leftVertex.x - 17}" y="${leftVertex.y}">ㄴ</text>
      <text class="source61-e4ex1-point-label" x="${apex.x}" y="${apex.y - 17}">ㄱ</text>
      <text class="source61-e4ex1-point-label" x="${rightVertex.x + 17}" y="${rightVertex.y}">ㄷ</text>
      <path class="source61-e4ex1-dimension" d="M${m.left},${m.baseline} Q${m.left + m.width / 2},${m.baseline + 44} ${m.left + m.width},${m.baseline}" style="fill:none;stroke:#333;stroke-width:1;stroke-dasharray:3 3"/>
      <text class="source61-e4ex1-measure" x="${m.left + m.width / 2}" y="${m.baseline + 24}">${fmt(data.totalWidth)}cm</text>
      <path class="source61-e4ex1-dimension" d="M${m.left + m.width},${m.baseline - m.cellHeight} Q${m.left + m.width + 14},${m.baseline - m.cellHeight / 2} ${m.left + m.width},${m.baseline}" style="fill:none;stroke:#333;stroke-width:1;stroke-dasharray:3 3"/>
      <text class="source61-e4ex1-measure" x="${m.left + m.width + 38}" y="${m.baseline - m.cellHeight / 2}">${fmt(data.cellHeight)}cm</text>
      ${solved ? `<text class="source61-e4ex1-result" x="280" y="313">도형 전체는 삼각형의 ${fmt(f.ratio)}배</text>` : ""}
    </svg>`;
  };
  const row = (label, value) => `<div class="source61-math-row"><span>${label}</span><b>${value}</b></div>`;
  const mathBoard = (data, f) => `<div class="source61-math-board source61-e4ex1-board"><strong>전체 도형과 삼각형의 넓이</strong>${row("같은 직사각형", `${f.cellCount}개`)}${row("직사각형 한 칸", `${fmt(f.cellWidth)}×${fmt(data.cellHeight)}=${fmt(f.cellArea)}cm²`)}${row("도형 전체", `${fmt(f.cellArea)}×${f.cellCount}=${fmt(f.wholeArea)}cm²`)}${row("삼각형", `${fmt(data.totalWidth)}×${fmt(f.triangleHeight)}÷2=${fmt(f.triangleArea)}cm²`)}${row("몇 배", `${fmt(f.wholeArea)}÷${fmt(f.triangleArea)}=${fmt(f.ratio)}배`)}</div>`;

  const markInventory = () => {
    const patch = item => Object.assign(item, {
      generatorKey, reviewLocked: false, reviewReason: "", answerVisualStatus: "verified",
      generationMode: "fixed-verified-pool", verifiedVariantTarget: 3, verifiedVariantCount: 3,
      verifiedVariantProvenance: ["source-values", "source-structure-variant", "source-structure-variant"], variant: 0
    });
    if (Array.isArray(window.HSE_SOURCE_INVENTORY_GRADE6?.items)) window.HSE_SOURCE_INVENTORY_GRADE6.items.filter(item => item.sourceItemId === sourceItemId).forEach(patch);
    const semesters = window.HSE_CURRICULUM?.semesters || [];
    semesters.flatMap(semester => semester.units || []).flatMap(unit => unit.subunits || []).flatMap(subunit => subunit.types || []).filter(type => type.sourceItemId === sourceItemId).forEach(patch);
  };

  const originalKey = api.generatorKey;
  const originalGenerate = api.generate;
  api.generatorKey = type => type?.sourceItemId === sourceItemId || type?.generatorKey === generatorKey ? generatorKey : originalKey(type);
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    if (type?.sourceItemId !== sourceItemId && type?.generatorKey !== generatorKey) return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
    const poolIndex = poolIndexForSeed(seed);
    const data = pools[poolIndex];
    const f = facts(data);
    if (!(f.cellCount > 0 && f.triangleArea > 0 && Number.isFinite(f.ratio))) throw new Error(`${sourceItemId}: 두 넓이의 비가 하나로 정해지지 않습니다.`);
    const level = Math.max(0, Math.min(2, 1 + Number(difficultyOffset || 0)));
    const extra = level === 0
      ? `<p class="question-step" data-step-evidence="guided">먼저 같은 크기의 직사각형이 모두 몇 개인지 세고, 삼각형의 밑변과 높이를 찾아보세요.</p>`
      : level === 2 ? `<p class="question-step source61-challenge" data-step-evidence="independent-reasoning">직사각형 한 칸의 넓이를 직접 구하지 않고도 몇 배인지 구할 수 있는 까닭을 설명해 보세요.</p>` : "";
    const difficultyDesign = ["guided", "source", "independent-reasoning"][level];
    const evidence = `<span hidden data-source61-e4ex1-kind="equal-rectangle-grid-triangle-area-ratio" data-source-item="${sourceItemId}" data-result-contract="single-value" data-difficulty-design="${difficultyDesign}"></span>`;
    return {
      prompt: `다음은 크기가 같은 직사각형을 겹치지 않게 이어 붙여 만든 도형 위에 삼각형 ㄱㄴㄷ을 그린 것입니다. 도형 전체의 넓이는 삼각형 ㄱㄴㄷ의 넓이의 몇 배인지 소수로 나타내세요.${svg(data, false, poolIndex)}${extra}${evidence}`,
      answer: `${fmt(f.ratio)}배`,
      solution: `같은 크기의 직사각형은 모두 ${f.cellCount}개이고, 한 칸의 넓이는 ${fmt(f.cellWidth)}×${fmt(data.cellHeight)}=${fmt(f.cellArea)}cm²이므로 도형 전체의 넓이는 ${fmt(f.wholeArea)}cm²입니다. 삼각형 ㄱㄴㄷ의 밑변은 ${fmt(data.totalWidth)}cm, 높이는 ${fmt(f.triangleHeight)}cm이므로 넓이는 ${fmt(data.totalWidth)}×${fmt(f.triangleHeight)}÷2=${fmt(f.triangleArea)}cm²입니다. 따라서 ${fmt(f.wholeArea)}÷${fmt(f.triangleArea)}=${fmt(f.ratio)}배입니다.`,
      answerVisual: `<div class="verified-answer-diagram source61-answer-diagram source61-e4ex1-answer" data-answer-source="${sourceItemId}" data-verified-pool-index="${poolIndex}">${svg(data, true, poolIndex)}${mathBoard(data, f)}<div class="solution-answer-caption">문제와 같은 격자와 삼각형에서 두 넓이를 확인한 답</div></div>`,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: 3,
      sourceItemId, generator: generatorKey, variantProvenance: poolIndex === 0 ? "source-values" : "source-structure-variant", difficultyDesign
    };
  };
  if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
  markInventory();
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("6-1 소수의 나눗셈 개념탐구 4 Mission 4 생성기를 불러오지 못했습니다.");

  const sourceItemId = "6-1-u3-e4-mission-4";
  const generatorKey = "sourceGrade6DecimalDivisionE4Mission4";
  const pools = Object.freeze([
    Object.freeze({ nr: 6, side: 4.4 }),
    Object.freeze({ nr: 4.8, side: 3.6 }),
    Object.freeze({ nr: 7.5, side: 5.2 })
  ]);
  const round = (value, places = 6) => Math.round((Number(value) + Number.EPSILON) * 10 ** places) / 10 ** places;
  const fmt = value => round(value).toFixed(6).replace(/0+$/, "").replace(/\.$/, "");
  const poolIndexForSeed = seed => {
    let hash = 2166136261;
    for (const character of String(seed ?? 0)) {
      hash ^= character.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0) % pools.length;
  };
  const facts = data => {
    const rm = round(3 * data.side);
    const nm = round(data.nr + rm);
    const largeSide = round(data.nr + 2 * data.side);
    return { rm, nm, largeSide };
  };
  const model = data => {
    const f = facts(data);
    const h = Math.sqrt(3) / 2;
    const N = { x: 0, y: 0 };
    const D = { x: data.side, y: 0 };
    const R = { x: data.nr, y: 0 };
    const M = { x: f.nm, y: 0 };
    const Q = { x: data.nr / 2, y: h * data.nr };
    const G = { x: data.side / 2, y: -h * data.side };
    const U = { x: data.side - f.largeSide / 2, y: -h * f.largeSide };
    const V = { x: data.side + f.largeSide / 2, y: -h * f.largeSide };
    const L = { x: G.x - (data.nr + data.side), y: G.y };
    // 2026-11-24: 원본 그림처럼 왼쪽 아래를 닫는다. ㄱ에서 ㄴ을 지나 ㄴㄹ만큼 더 간 점 B로
    // 정삼각형 L-ㄱ-B(한 변 ㄴㄹ+ㄱㄴ)와 정삼각형 ㄴ-B-Q(한 변 ㄴㄹ)가 생겨야 왼쪽 정삼각형의 한 변을 알 수 있다.
    const B = { x: -data.nr / 2, y: h * data.nr };
    const points = { G, N, D, R, M, Q, U, V, L, B };
    const bounds = Object.values(points).reduce((box, point) => ({
      minX: Math.min(box.minX, point.x), maxX: Math.max(box.maxX, point.x),
      minY: Math.min(box.minY, point.y), maxY: Math.max(box.maxY, point.y)
    }), { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity });
    const scale = Math.min(480 / (bounds.maxX - bounds.minX), 210 / (bounds.maxY - bounds.minY));
    const screen = point => ({ x: round(55 + (point.x - bounds.minX) * scale, 3), y: round(35 + (point.y - bounds.minY) * scale, 3) });
    return { ...points, f, h, scale, screen };
  };
  const keyPoint = point => `${round(point.x, 4).toFixed(4)},${round(point.y, 4).toFixed(4)}`;
  const svg = (data, solved, poolIndex) => {
    const m = model(data);
    const at = name => m.screen(m[name]);
    const pointText = name => keyPoint(m[name]);
    const line = (from, to, className = "source61-e4m4-edge") => {
      const a = at(from), b = at(to);
      return `<line class="${className}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`;
    };
    const triangle = [at("G"), at("N"), at("D")];
    const baseline = at("N").y;
    const n = at("N"), r = at("R"), mPoint = at("M");
    const longDimensionY = baseline + 29;
    const shortDimensionY = baseline + 55;
    // 원본 Mission 4 그림에는 ㄴㅁ·ㄴㄹ 길이 표시가 없다(지문에만 있음) → 치수선과 길이 글자는 답 그림에만 둔다.
    const measureLayer = `<g class="source61-e4m4-dimension">${line("N", "M", "source61-e4m4-guide")}${`<path d="M${n.x},${longDimensionY} H${mPoint.x} M${n.x},${longDimensionY - 5} V${longDimensionY + 5} M${mPoint.x},${longDimensionY - 5} V${longDimensionY + 5}"/>`}${`<path d="M${n.x},${shortDimensionY} H${r.x} M${n.x},${shortDimensionY - 5} V${shortDimensionY + 5} M${r.x},${shortDimensionY - 5} V${shortDimensionY + 5}"/>`}</g>
      <text class="source61-e4m4-measure" x="${round((n.x + mPoint.x) / 2, 3)}" y="${longDimensionY + 17}">ㄴㅁ ${fmt(m.f.nm)}cm</text>
      <text class="source61-e4m4-measure" x="${round((n.x + r.x) / 2, 3)}" y="${shortDimensionY + 17}">ㄴㄹ ${fmt(data.nr)}cm</text>`;
    const pointData = ["G", "N", "D", "R", "M"].map(name => `${name}:${pointText(name)}`).join(";");
    return `<svg class="geometry-diagram source61-decimal-e4-diagram source61-e4m4-diagram ${solved ? "is-solved" : ""}" viewBox="0 0 600 345" role="img" aria-label="정삼각형이 이어진 도형" data-source61-e4-structure="equilateral-triangle-segment-chain" data-source61-e4-values="${[data.nr, m.f.nm, data.side, m.f.rm, m.f.largeSide].join(",")}" data-source61-e4m4-model="equilateral-triangle-segment-chain" data-source61-e4m4-phase="${solved ? "answer" : "problem"}" data-source61-e4m4-points="${pointData}" data-source61-e4m4-values="${[data.nr, m.f.nm, data.side, m.f.rm, m.f.largeSide].join(",")}" data-pool="${poolIndex}">
      ${solved ? `<polygon class="source61-e4m4-target is-solved" points="${triangle.map(keyPoint).join(" ")}"/>` : ""}
      <g class="source61-e4m4-shape">${line("U", "V")}${line("V", "D")}${line("D", "U")}${line("V", "M")}${line("M", "D")}${line("U", "L")}${line("L", "G")}${line("G", "N")}${line("N", "D")}${line("N", "Q")}${line("Q", "R")}${line("N", "R")}${line("L", "B")}${line("N", "B")}${line("B", "Q")}</g>
      ${solved ? line("R", "M", "source61-e4m4-rm is-solved") : ""}
      ${solved ? measureLayer : ""}
      <text class="source61-e4m4-label" x="${at("G").x}" y="${at("G").y - 15}">ㄱ</text><text class="source61-e4m4-label" x="${at("N").x - 14}" y="${at("N").y - 10}">ㄴ</text><text class="source61-e4m4-label" x="${at("D").x}" y="${at("D").y + 20}">ㄷ</text><text class="source61-e4m4-label" x="${at("R").x + 12}" y="${at("R").y + 20}">ㄹ</text><text class="source61-e4m4-label" x="${at("M").x}" y="${at("M").y + 20}">ㅁ</text>
      ${solved ? `<text class="source61-e4m4-result source61-e4-result-label" x="300" y="333">정삼각형 ㄱㄴㄷ의 한 변은 ${fmt(data.side)}cm</text>` : ""}
    </svg>`;
  };
  const row = (label, value) => `<div class="source61-math-row"><span>${label}</span><b>${value}</b></div>`;
  const mathBoard = (data, f) => `<div class="source61-math-board source61-e4m4-board"><strong>선분의 길이 관계</strong>${row("ㄹㅁ", `${fmt(f.nm)}-${fmt(data.nr)}=${fmt(f.rm)}cm`)}${row("정삼각형 ㄱㄴㄷ의 한 변", `${fmt(f.rm)}÷3=${fmt(data.side)}cm`)}${row("확인", `${fmt(data.nr)}+3×${fmt(data.side)}=${fmt(f.nm)}cm`)}</div>`;
  const markInventory = () => {
    const patch = item => Object.assign(item, {
      generatorKey, reviewLocked: false, reviewReason: "", answerVisualStatus: "verified",
      generationMode: "fixed-verified-pool", verifiedVariantTarget: 3, verifiedVariantCount: 3,
      verifiedVariantProvenance: ["source-values", "source-structure-variant", "source-structure-variant"], variant: 0
    });
    if (Array.isArray(window.HSE_SOURCE_INVENTORY_GRADE6?.items)) window.HSE_SOURCE_INVENTORY_GRADE6.items.filter(item => item.sourceItemId === sourceItemId).forEach(patch);
    const semesters = window.HSE_CURRICULUM?.semesters || [];
    semesters.flatMap(semester => semester.units || []).flatMap(unit => unit.subunits || []).flatMap(subunit => subunit.types || []).filter(type => type.sourceItemId === sourceItemId).forEach(patch);
  };

  const originalKey = api.generatorKey;
  const originalGenerate = api.generate;
  api.generatorKey = type => type?.sourceItemId === sourceItemId || type?.generatorKey === generatorKey ? generatorKey : originalKey(type);
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    if (type?.sourceItemId !== sourceItemId && type?.generatorKey !== generatorKey) return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
    const poolIndex = poolIndexForSeed(seed);
    const data = pools[poolIndex];
    const f = facts(data);
    if (!(f.rm > 0 && f.nm > data.nr && Number.isFinite(data.side) && round(f.nm - data.nr) === f.rm && round(f.rm / 3) === data.side)) throw new Error(`${sourceItemId}: 정삼각형 선분 관계가 하나로 정해지지 않습니다.`);
    const level = Math.max(0, Math.min(2, 1 + Number(difficultyOffset || 0)));
    const extra = level === 0 ? `<p class="question-step" data-step-evidence="guided">먼저 ㄹㅁ의 길이를 구한 뒤, 몇 개의 같은 변으로 이루어졌는지 세어 보세요.</p>` : level === 2 ? `<p class="question-step source61-challenge" data-step-evidence="independent-reasoning">ㄹㅁ이 정삼각형 ㄱㄴㄷ의 한 변 3개와 같은 길이인 까닭을 그림의 정삼각형을 따라 설명해 보세요.</p>` : "";
    const difficultyDesign = ["guided", "source", "independent-reasoning"][level];
    const evidence = `<span hidden data-source61-e4m4-kind="equilateral-triangle-segment-chain" data-source-item="${sourceItemId}" data-result-contract="single-value" data-difficulty-design="${difficultyDesign}"></span>`;
    return {
      prompt: `다음 도형은 모두 정삼각형으로 이루어져 있습니다. 선분 ㄴㅁ의 길이가 ${fmt(f.nm)}cm이고 선분 ㄴㄹ의 길이가 ${fmt(data.nr)}cm일 때, 정삼각형 ㄱㄴㄷ의 한 변은 몇 cm인가요?${svg(data, false, poolIndex)}${extra}${evidence}`,
      answer: `${fmt(data.side)}cm`,
      solution: `ㄹㅁ의 길이는 ${fmt(f.nm)}-${fmt(data.nr)}=${fmt(f.rm)}cm입니다. 그림에서 ㄹㅁ은 정삼각형 ㄱㄴㄷ의 한 변 3개와 같은 길이이므로, 한 변의 길이는 ${fmt(f.rm)}÷3=${fmt(data.side)}cm입니다.`,
      answerVisual: `<div class="verified-answer-diagram source61-answer-diagram source61-decimal-e4-answer source61-e4m4-answer" data-answer-source="${sourceItemId}" data-verified-pool-index="${poolIndex}">${svg(data, true, poolIndex)}${mathBoard(data, f)}<div class="solution-answer-caption">문제와 같은 정삼각형 접합과 선분으로 확인한 답</div></div>`,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: 3,
      sourceItemId, generator: generatorKey, variantProvenance: poolIndex === 0 ? "source-values" : "source-structure-variant", difficultyDesign
    };
  };
  if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
  markInventory();
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("개념탐구 6 텍스트 생성기에는 HSE_GENERATORS가 필요합니다.");

  const fmt = value => Number(value).toFixed(3).replace(/\.?0+$/, "");
  const positive = (...values) => {
    if (values.some(value => !Number.isFinite(value) || value <= 0)) throw new Error("양수 조건을 만족하지 않습니다.");
  };
  const people = (...values) => {
    positive(...values);
    if (values.some(value => !Number.isInteger(value))) throw new Error("학생 수는 양의 정수여야 합니다.");
  };
  const table = (rows, answer) => `<table class="problem-table source62-e6-text-answer-table" data-phase="answer"><thead><tr><th scope="col">항목</th><th scope="col">값</th></tr></thead><tbody>${[...rows, ["답", answer]].map(([label, value]) => `<tr><th scope="row">${label}</th><td>${value}</td></tr>`).join("")}</tbody></table>`;
  const freezePools = rows => Object.freeze(rows.map(row => Object.freeze(row)));

  // Integer lengths are hundredths of a metre, weights tenths of a kg, heights thousandths of a metre.
  const definitions = [
    {
      suffix: "example-4", key: "sourceGrade6SecondDecimalDivisionE6Example4Text",
      pools: freezePools([[800, 700], [400, 600], [1200, 900]]),
      designs: ["last-gender-counts-given", "source-opposite-yearly-changes", "current-total-from-yearly-increase"],
      steps: [3, 8, 9],
      build([boys, girls], level) {
        const total = boys + girls, currentBoys = boys * 95 / 100, currentGirls = girls * 108 / 100;
        people(boys, girls, currentBoys, currentGirls);
        const currentTotal = currentBoys + currentGirls, difference = Math.abs(currentBoys - currentGirls);
        positive(currentTotal - total);
        const last = level === 0
          ? `작년에 규원이네 마을 학생 수는 남학생 ${boys}명, 여학생 ${girls}명이었습니다.`
          : `작년에 규원이네 마을 학생 수는 남학생과 여학생을 합하여 ${total}명이었습니다.`;
        const current = level === 0 ? "" : level === 1
          ? ` 모두 ${currentTotal}명이 되었습니다.`
          : ` 올해 전체 학생 수는 작년보다 ${currentTotal - total}명 늘었습니다.`;
        const prompt = `${last} 올해는 작년 남학생의 0.05만큼이 줄고 작년 여학생의 0.08만큼이 늘었습니다.${current} 올해 남학생과 여학생 수의 차는 몇 명입니까?`;
        const reconstruction = level === 2 ? `올해 전체 학생 수는 ${total}+${currentTotal - total}=${currentTotal}명입니다. ` : "";
        const inverse = level === 0 ? "" : `작년 여학생 수는 (${currentTotal}-${total}×0.95)÷(1.08-0.95)=${girls}명이고, 작년 남학생 수는 ${total}-${girls}=${boys}명입니다. `;
        const answer = `${difference}명`;
        return { prompt, answer, solution: `${reconstruction}${inverse}올해 남학생은 ${boys}×0.95=${currentBoys}명, 여학생은 ${girls}×1.08=${currentGirls}명이므로 두 수의 차는 ${Math.max(currentBoys, currentGirls)}-${Math.min(currentBoys, currentGirls)}=${difference}명입니다.`, rows: [["작년 남학생", `${boys}명`], ["작년 여학생", `${girls}명`], ["올해 남학생", `${currentBoys}명`], ["올해 여학생", `${currentGirls}명`]] };
      }
    },
    {
      suffix: "mission-1", key: "sourceGrade6SecondDecimalDivisionE6Mission1Text",
      pools: freezePools([[150], [200], [250]]),
      designs: ["last-gender-counts-given", "source-last-year-gender-ratio", "gender-ratio-from-relative-excess"],
      steps: [2, 5, 6],
      build([boys], level) {
        const girls = boys * 13 / 10, total = boys + girls;
        const currentBoys = boys * 11 / 10, currentGirls = girls * 8 / 10;
        people(boys, girls, currentBoys, currentGirls);
        const last = level === 0 ? `어느 학교의 작년 6학년 남학생은 ${boys}명, 여학생은 ${girls}명이었습니다.`
          : `어느 학교의 작년 6학년 학생은 ${total}명이고, ${level === 1 ? "여학생 수는 남학생 수의 1.3배였습니다." : "여학생 수는 남학생 수보다 남학생 수의 0.3배만큼 더 많았습니다."}`;
        const prompt = `${last} 작년보다 올해 남학생 수는 0.1배만큼 늘었고, 여학생 수는 0.2배만큼 줄었습니다. 올해 6학년 남학생과 여학생은 각각 몇 명입니까?`;
        const reconstruction = level === 2 ? "작년 여학생 수는 남학생 수의 1+0.3=1.3배입니다. " : "";
        const inverse = level === 0 ? "" : `작년 남학생은 ${total}÷(1+1.3)=${boys}명, 여학생은 ${total}-${boys}=${girls}명입니다. `;
        const answer = `남학생 ${currentBoys}명, 여학생 ${currentGirls}명`;
        return { prompt, answer, solution: `${reconstruction}${inverse}올해 남학생은 ${boys}×(1+0.1)=${currentBoys}명이고 여학생은 ${girls}×(1-0.2)=${currentGirls}명입니다.`, rows: [["작년 남학생", `${boys}명`], ["작년 여학생", `${girls}명`], ["올해 남학생", `${currentBoys}명`], ["올해 여학생", `${currentGirls}명`]] };
      }
    },
    {
      suffix: "mission-2", key: "sourceGrade6SecondDecimalDivisionE6Mission2Text",
      pools: freezePools([[1350], [1800], [2400]]),
      designs: ["both-whole-tape-shares-given", "source-nested-tape-share", "remainder-from-equal-pieces"],
      steps: [3, 4, 5],
      build([length], level) {
        const first = length * 30 / 100, second = first * 80 / 100, remainder = length - first - second;
        positive(first, second, remainder);
        const secondShare = level === 0 ? "나영이는 전체의 0.24를" : "나영이는 혜진이가 가진 것의 0.8배를";
        const remainderStatement = level === 2
          ? `승철이가 가진 색 테이프를 길이가 같은 3조각으로 잘랐더니 한 조각의 길이가 ${fmt(remainder / 300)}m였다면`
          : `승철이가 가진 색 테이프의 길이가 ${fmt(remainder / 100)}m라면`;
        const prompt = `혜진, 나영, 승철 세 사람은 색 테이프 한 개를 나누어 가졌습니다. 혜진이는 전체의 0.3을, ${secondShare}, 승철이는 혜진이와 나영이가 갖고 남은 나머지를 모두 가졌습니다. ${remainderStatement} 처음에 있던 색 테이프의 길이는 몇 m입니까?`;
        const reconstruction = level === 2 ? `승철이가 가진 전체 길이는 ${fmt(remainder / 300)}×3=${fmt(remainder / 100)}m입니다. ` : "";
        const nested = level === 0 ? "" : "나영이가 가진 길이는 전체의 0.3×0.8=0.24입니다. ";
        const answer = `${fmt(length / 100)}m`;
        return { prompt, answer, solution: `${reconstruction}${nested}승철이가 가진 길이는 전체의 1-0.3-0.24=0.46이므로 처음 길이는 ${fmt(remainder / 100)}÷0.46=${answer}입니다.`, rows: [["혜진", `${fmt(first / 100)}m`], ["나영", `${fmt(second / 100)}m`], ["승철", `${fmt(remainder / 100)}m`]] };
      }
    },
    {
      suffix: "mission-3", key: "sourceGrade6SecondDecimalDivisionE6Mission3Text",
      pools: freezePools([[514, 437, 385], [437, 377, 324], [590, 504, 442]]),
      designs: ["dog-weight-given", "source-three-animal-pair-sums", "third-pair-from-pair-difference"],
      steps: [4, 6, 7],
      build([dogTurtle, turtleMonkey, monkeyDog], level) {
        const turtle = (dogTurtle + turtleMonkey - monkeyDog) / 2;
        const dog = dogTurtle - turtle, monkey = turtleMonkey - turtle;
        positive(turtle, dog, monkey);
        const roundedTenths = Math.floor((20 * turtle + monkey) / (2 * monkey));
        const rounding = "거북의 무게는 원숭이의 무게의 약 몇 배인지 반올림하여 소수 첫째 자리까지 나타내세요.";
        const prompt = level === 0
          ? `개의 무게는 ${fmt(dog / 10)}kg이고, 개와 거북의 무게의 합은 ${fmt(dogTurtle / 10)}kg, 원숭이와 개의 무게의 합은 ${fmt(monkeyDog / 10)}kg입니다. ${rounding}`
          : `개와 거북의 무게의 합은 ${fmt(dogTurtle / 10)}kg, 거북과 원숭이의 무게의 합은 ${fmt(turtleMonkey / 10)}kg입니다. ${level === 1 ? `원숭이와 개의 무게의 합은 ${fmt(monkeyDog / 10)}kg입니다.` : `원숭이와 개의 무게의 합은 개와 거북의 무게의 합보다 ${fmt((dogTurtle - monkeyDog) / 10)}kg 가볍습니다.`} ${rounding}`;
        const reconstruction = level === 2 ? `원숭이와 개의 무게의 합은 ${fmt(dogTurtle / 10)}-${fmt((dogTurtle - monkeyDog) / 10)}=${fmt(monkeyDog / 10)}kg입니다. ` : "";
        const inverse = level === 0
          ? `거북은 ${fmt(dogTurtle / 10)}-${fmt(dog / 10)}=${fmt(turtle / 10)}kg, 원숭이는 ${fmt(monkeyDog / 10)}-${fmt(dog / 10)}=${fmt(monkey / 10)}kg입니다. `
          : `거북은 (${fmt(dogTurtle / 10)}+${fmt(turtleMonkey / 10)}-${fmt(monkeyDog / 10)})÷2=${fmt(turtle / 10)}kg이고, 원숭이는 ${fmt(turtleMonkey / 10)}-${fmt(turtle / 10)}=${fmt(monkey / 10)}kg입니다. `;
        const answer = `약 ${fmt(roundedTenths / 10)}배`;
        return { prompt, answer, solution: `${reconstruction}${inverse}${fmt(turtle / 10)}÷${fmt(monkey / 10)}의 몫을 반올림하여 소수 첫째 자리까지 나타내면 ${answer}입니다.`, rows: [["개", `${fmt(dog / 10)}kg`], ["거북", `${fmt(turtle / 10)}kg`], ["원숭이", `${fmt(monkey / 10)}kg`]] };
      }
    },
    {
      suffix: "mission-4", key: "sourceGrade6SecondDecimalDivisionE6Mission4Text",
      pools: freezePools([[5000], [8000], [10000]]),
      designs: ["first-bounce-difference", "source-second-bounce-difference", "third-bounce-difference"],
      steps: [2, 4, 6],
      build([height], level) {
        const times = level + 1, ordinal = ["첫", "두", "세"][level];
        const highCoefficient = 7 ** times, lowCoefficient = 4 ** times, denominator = 10 ** times;
        const high = height * highCoefficient / denominator, low = height * lowCoefficient / denominator;
        positive(height, high, low, high - low);
        const prompt = `두 개의 공을 일정한 높이에서 떨어뜨리면 하나는 떨어뜨린 높이의 0.7만큼 튀어 오르고, 다른 하나는 떨어진 높이의 0.4만큼 튀어 오릅니다. 두 공을 같은 높이에서 떨어뜨렸을 때, ${ordinal} 번째로 튀어 오르는 높이의 차가 ${fmt((high - low) / 1000)}m라면 처음 공을 떨어뜨린 높이는 몇 m입니까?`;
        const coefficients = times === 1 ? "각각 처음 높이의 0.7배와 0.4배"
          : `각각 처음 높이의 0.7${"×0.7".repeat(times - 1)}=${fmt(highCoefficient / denominator)}배와 0.4${"×0.4".repeat(times - 1)}=${fmt(lowCoefficient / denominator)}배`;
        const answer = `${fmt(height / 1000)}m`;
        return { prompt, answer, solution: `${ordinal} 번째 높이는 ${coefficients}입니다. 따라서 처음 높이는 ${fmt((high - low) / 1000)}÷(${fmt(highCoefficient / denominator)}-${fmt(lowCoefficient / denominator)})=${answer}입니다.`, rows: [[`${ordinal} 번째 높은 공`, `${fmt(high / 1000)}m`], [`${ordinal} 번째 낮은 공`, `${fmt(low / 1000)}m`], ["높이의 차", `${fmt((high - low) / 1000)}m`]] };
      }
    },
    {
      suffix: "mission-5", key: "sourceGrade6SecondDecimalDivisionE6Mission5Text",
      pools: freezePools([[180, 140, 468, 32], [160, 120, 300, 20], [210, 150, 400, 40]]),
      designs: ["front-revolutions-given", "source-wheel-revolution-difference", "second-leg-from-total-revolution-difference"],
      steps: [1, 4, 5],
      build([front, rear, extra, firstLegExtra], level) {
        const frontTurns = extra * rear / (front - rear), rearTurns = frontTurns + extra;
        people(frontTurns, rearTurns, firstLegExtra * rear / (front - rear));
        const distance = front * frontTurns;
        positive(front, rear, distance);
        const condition = level === 0 ? `이 자전거로 일정한 거리를 달리자 앞바퀴가 ${frontTurns}번 회전하였습니다. 이 자전거가 달린 거리는 몇 m입니까?`
          : level === 1 ? `이 자전거로 일정한 거리를 달리자 뒷바퀴는 앞바퀴보다 ${extra}번 더 많이 회전하였습니다. 이 자전거가 달린 거리는 몇 m입니까?`
          : `이 자전거로 두 구간을 연달아 달리자 전체에서 뒷바퀴는 앞바퀴보다 ${extra + firstLegExtra}번 더 많이 회전하였습니다. 첫 구간에서는 뒷바퀴가 앞바퀴보다 ${firstLegExtra}번 더 많이 회전하였습니다. 두 번째 구간에서 달린 거리는 몇 m입니까?`;
        const prompt = `앞바퀴의 둘레는 ${fmt(front / 100)}m, 뒷바퀴 둘레는 ${fmt(rear / 100)}m인 자전거가 있습니다. ${condition}`;
        const reconstruction = level === 2 ? `두 번째 구간의 회전 수 차는 ${extra + firstLegExtra}-${firstLegExtra}=${extra}번입니다. ` : "";
        const inverse = level === 0 ? "" : `앞바퀴와 같은 횟수만큼 뒷바퀴가 돌면 거리의 차는 한 번당 ${fmt(front / 100)}-${fmt(rear / 100)}=${fmt((front - rear) / 100)}m입니다. 이 차이를 뒷바퀴의 추가 ${extra}번 회전이 메우므로 앞바퀴 회전 수는 ${extra}×${fmt(rear / 100)}÷${fmt((front - rear) / 100)}=${frontTurns}번입니다. `;
        const answer = `${fmt(distance / 100)}m`;
        return { prompt, answer, solution: `${reconstruction}${inverse}거리는 ${fmt(front / 100)}×${frontTurns}=${answer}입니다. 뒷바퀴도 ${fmt(rear / 100)}×${rearTurns}=${answer}로 같은 거리를 갑니다.`, rows: [["앞바퀴 회전", `${frontTurns}번`], ["뒷바퀴 회전", `${rearTurns}번`]] };
      }
    },
    {
      suffix: "mission-6", key: "sourceGrade6SecondDecimalDivisionE6Mission6Text",
      pools: freezePools([[22, 18, 8950, 8250], [18, 12, 8800, 8000], [24, 16, 9100, 8100]]),
      designs: ["boys-score-total-given", "source-weighted-class-average", "gender-count-difference-and-average-gap"],
      steps: [4, 5, 6],
      build([boys, girls, maleAverage, femaleAverage], level) {
        people(boys, girls);
        const maleTotal = boys * maleAverage, femaleTotal = girls * femaleAverage;
        const average = (maleTotal + femaleTotal) / (boys + girls);
        positive(maleAverage - average, average - femaleAverage);
        if (!Number.isInteger(average)) throw new Error("전체 평균은 소수 둘째 자리 이내여야 합니다.");
        const male = level === 0 ? `남학생 ${boys}명의 점수의 합은 ${fmt(maleTotal / 100)}점`
          : level === 1 ? `남학생 ${boys}명의 평균 점수는 ${fmt(maleAverage / 100)}점`
          : `남학생들의 평균 점수는 ${fmt(maleAverage / 100)}점`;
        const difference = level === 2 ? ` 남학생 수는 여학생 수보다 ${boys - girls}명 더 많습니다.` : "";
        const female = level === 2 ? `여학생들의 평균 점수는 남학생들의 평균 점수보다 ${fmt((maleAverage - femaleAverage) / 100)}점 낮습니다.`
          : `여학생들의 평균 점수는 ${fmt(femaleAverage / 100)}점입니다.`;
        const prompt = `민재네 반 전체 학생의 수학 시험 평균 점수는 ${fmt(average / 100)}점이고, ${male}, ${female}${difference} 민재네 반 여학생은 모두 몇 명입니까?`;
        const inverse = level === 2
          ? `여학생 평균은 ${fmt(maleAverage / 100)}-${fmt((maleAverage - femaleAverage) / 100)}=${fmt(femaleAverage / 100)}점입니다. 남학생 한 명의 평균 초과분은 ${fmt(maleAverage / 100)}-${fmt(average / 100)}=${fmt((maleAverage - average) / 100)}점이고, 여학생 한 명의 평균 부족분은 ${fmt(average / 100)}-${fmt(femaleAverage / 100)}=${fmt((average - femaleAverage) / 100)}점입니다. 같은 수의 남녀를 짝지으면 한 쌍의 부족분은 ${fmt((average - femaleAverage) / 100)}-${fmt((maleAverage - average) / 100)}=${fmt((2 * average - maleAverage - femaleAverage) / 100)}점입니다. 추가 남학생 ${boys - girls}명의 초과분을 메우는 여학생 수는 ${boys - girls}×${fmt((maleAverage - average) / 100)}÷${fmt((2 * average - maleAverage - femaleAverage) / 100)}=${girls}명입니다.`
          : `${level === 1 ? `남학생 점수의 합은 ${boys}×${fmt(maleAverage / 100)}=${fmt(maleTotal / 100)}점입니다. ` : ""}남학생들의 점수 합이 전체 평균을 기준으로 한 합보다 ${fmt(maleTotal / 100)}-${boys}×${fmt(average / 100)}=${fmt((maleTotal - boys * average) / 100)}점 많습니다. 여학생 한 명당 ${fmt(average / 100)}-${fmt(femaleAverage / 100)}=${fmt((average - femaleAverage) / 100)}점씩 부족하므로 여학생 수는 ${fmt((maleTotal - boys * average) / 100)}÷${fmt((average - femaleAverage) / 100)}=${girls}명입니다.`;
        const answer = `${girls}명`;
        return { prompt, answer, solution: inverse, rows: [["남학생", `${boys}명`], ["여학생", `${girls}명`], ["전체 학생", `${boys + girls}명`], ["전체 점수 합", `${fmt((maleTotal + femaleTotal) / 100)}점`], ["전체 평균", `${fmt(average / 100)}점`]] };
      }
    }
  ];

  const byId = new Map(definitions.map(definition => [`6-2-u2-e6-${definition.suffix}`, definition]));
  const byKey = new Map(definitions.map(definition => [definition.key, definition]));
  const resolve = type => type?.sourceItemId ? byId.get(type.sourceItemId) : byKey.get(type?.generatorKey);
  const originalKey = api.generatorKey;
  const originalGenerate = api.generate;
  api.generatorKey = type => {
    const definition = resolve(type);
    return definition ? (type.reviewLocked ? "" : definition.key) : originalKey(type);
  };
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    const definition = resolve(type);
    if (!definition) return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
    if (type.reviewLocked) return null;
    if (!Number.isInteger(variant)) throw new Error("고정 변형 번호는 정수여야 합니다.");
    const poolIndex = ((variant % 3) + 3) % 3;
    const offset = Number(difficultyOffset ?? 0);
    if (![-1, 0, 1].includes(offset)) throw new Error("난이도는 -1, 0, +1이어야 합니다.");
    const level = offset + 1, sourceItemId = `6-2-u2-e6-${definition.suffix}`;
    const item = definition.build(definition.pools[poolIndex], level);
    const difficultyDesign = definition.designs[level];
    return {
      prompt: item.prompt, answer: item.answer, solution: item.solution,
      answerVisual: `<div class="source62-e6-text-answer" data-answer-source="${sourceItemId}" data-verified-pool-index="${poolIndex}" data-difficulty-design="${difficultyDesign}">${table(item.rows, item.answer)}</div>`,
      sourceItemId, generator: definition.key, generationMode: "fixed-verified-pool",
      verifiedPoolIndex: poolIndex, verifiedVariantCount: 3, verifiedVariantTarget: 3,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`, difficultyDesign, reasoningSteps: definition.steps[level],
      variantProvenance: poolIndex === 0 && level === 1 ? "source-values" : "source-structure-variant"
    };
  };
  if (Array.isArray(api.names)) for (const { key } of definitions) if (!api.names.includes(key)) api.names.push(key);
  // Registration only: inventory and curriculum release decisions belong to the integrator.
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("개념탐구 3 생성기에는 HSE_GENERATORS가 필요합니다.");

  const freeze = value => {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };
  const math = expression => `<span class="math-inline-expression">${expression}</span>`;
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));

  // All finite lengths and weights use integer thousandths; no binary decimal rounding.
  const units = text => {
    if (!/^\d+(?:\.\d{1,3})?$/.test(String(text))) throw new Error("소수는 세 자리 이내여야 합니다.");
    const [whole, fraction = ""] = String(text).split(".");
    return BigInt(whole) * 1000n + BigInt(fraction.padEnd(3, "0"));
  };
  const decimal = (value, places, trim = false) => {
    const digits = String(value).padStart(places + 1, "0");
    if (!places) return digits;
    const result = `${digits.slice(0, -places)}.${digits.slice(-places)}`;
    return trim ? result.replace(/0+$/, "").replace(/\.$/, "") : result;
  };
  const measure = value => decimal(value, 3, true);
  const positive = (...values) => {
    if (values.some(value => value <= 0n)) throw new Error("길이와 무게는 양수여야 합니다.");
  };
  const longDivision = (numerator, denominator, places) => {
    positive(numerator, denominator);
    let remainder = numerator % denominator;
    const digits = [];
    for (let index = 0; index < places; index += 1) {
      remainder *= 10n;
      digits.push(Number(remainder / denominator));
      remainder %= denominator;
    }
    return { integer: numerator / denominator, digits, remainder };
  };
  const rounded = (numerator, denominator, places) => {
    const division = longDivision(numerator, denominator, places + 1);
    const kept = division.digits.slice(0, places).join("");
    return BigInt(`${division.integer}${kept}`) + (division.digits[places] >= 5 ? 1n : 0n);
  };
  const prefix = (numerator, denominator) => {
    const division = longDivision(numerator, denominator, 3);
    return `${division.integer}.${division.digits.join("")}`;
  };
  const exactShare = (total, count) => {
    positive(total, count);
    if (total % count !== 0n) throw new Error("한 봉지의 무게는 소수 셋째 자리 이내로 정확히 나타나야 합니다.");
    return measure(total / count);
  };
  const repeatingBlock = (numerator, denominator) => {
    let remainder = numerator % denominator;
    const seen = new Map(), digits = [];
    while (remainder && !seen.has(remainder)) {
      if (digits.length >= 100) throw new Error("반복 묶음을 확인하지 못했습니다.");
      seen.set(remainder, digits.length);
      remainder *= 10n;
      digits.push(Number(remainder / denominator));
      remainder %= denominator;
    }
    if (!remainder || seen.get(remainder) !== 0 || digits.length !== 3) throw new Error("세 숫자가 처음부터 반복되어야 합니다.");
    return digits;
  };
  const evidence = (page, numbers, target, answer, handwriting, agrees) => freeze({
    sourceImage: `e3-original-${page === 22 ? "020" : "021"}.png`, printedPage: page,
    originalNumbers: numbers, originalTarget: target, originalAnswer: answer,
    originalAnswerStatus: "independently-computed", publisherAnswerVerified: false,
    handwritingReading: handwriting, handwritingReadingConfirmed: true,
    handwrittenAnswerVerified: false, handwritingAgreesWithCalculation: agrees,
    handwritingConflict: !agrees,
    conflictEvidence: agrees ? null : { calculatedAnswer: answer, handwritingReading: handwriting,
      status: "unresolved-handwriting-conflict", resolution: "do-not-auto-unlock" }
  });

  const roundingDefinition = (number, rows, handwriting, sourceAnswer) => ({
    suffix: `exploration-${number}`, key: `sourceGrade6DecimalE3Exploration${number}`,
    pools: freeze(rows), designs: ["quotient-first-three-digits-given", "source-division-then-round", "reconstruct-dividend-then-round"],
    steps: [1, 2, 3],
    source: evidence(22, { dividend: rows[0][0], divisor: rows[0][1] }, "반올림하여 소수 둘째 자리까지", sourceAnswer, handwriting, number !== 3),
    build([dividend, divisor, added], level) {
      const numerator = units(dividend), denominator = units(divisor), addend = units(added);
      const before = prefix(numerator, denominator);
      const answer = decimal(rounded(numerator, denominator, 2), 2);
      const instruction = "몫을 반올림하여 소수 둘째 자리까지 구하세요.";
      const prompt = level === 0
        ? `${math(`${dividend}÷${divisor}`)}의 몫에서 소수 셋째 자리까지 차례로 적으면 ${math(before)}입니다. ${instruction}`
        : level === 1 ? `${math(`${dividend}÷${divisor}`)}의 ${instruction}`
        : `${measure(numerator + addend)}에서 ${added}를 뺀 수를 ${divisor}로 나누려고 합니다. ${instruction}`;
      const reconstruction = level === 2 ? `나누어지는 수는 ${math(`${measure(numerator + addend)}-${added}=${dividend}`)}입니다. ` : "";
      const division = level === 0 ? "" : `나눗셈의 몫에서 소수 셋째 자리까지 적으면 ${math(before)}입니다. `;
      const third = longDivision(numerator, denominator, 3).digits[2];
      return { prompt, answer, solution: `${reconstruction}${division}소수 셋째 자리 숫자 ${third}을 보고 반올림하면 ${math(answer)}입니다.`,
        rows: [["소수 셋째 자리까지", before], ["답", answer]],
        exactValues: { dividend, divisor, quotientPrefix: before, roundedHundredths: answer } };
    }
  });

  const definitions = [
    roundingDefinition(1, [["21.8", "3.2", "10"], ["18.7", "2.8", "6"], ["32.9", "4.8", "8"]], "6.81", "6.81"),
    roundingDefinition(2, [["20.5", "3.21", "10"], ["19.6", "2.31", "8"], ["26.4", "4.17", "12"]], "6.39", "6.39"),
    roundingDefinition(3, [["27.72", "30.7", "10"], ["36.48", "40.3", "12"], ["18.54", "25.6", "5"]], "0.81", "0.90"),
    {
      suffix: "example-1", key: "sourceGrade6DecimalE3Example1",
      pools: freeze([["4.7", "3.7", "3.2"], ["5.7", "3.7", "2.4"], ["6.7", "3.7", "1.8"]]),
      designs: ["repeating-three-digit-block-given", "source-derive-repeating-block", "reconstruct-dividend-and-derive-block"],
      steps: [4, 5, 6],
      source: evidence(22, { dividend: "4.7", divisor: "3.7", decimalPlaces: 100 }, "소수 100째 자리까지 반올림한 몫의 각 자리 수의 합", "301", "301", true),
      build([dividend, divisor, added], level) {
        const numerator = units(dividend), denominator = units(divisor), addend = units(added);
        const block = repeatingBlock(numerator, denominator), blockText = block.join("");
        const division = longDivision(numerator, denominator, 101);
        const roundedText = String(rounded(numerator, denominator, 100)).padStart(101, "0");
        const integerText = roundedText.slice(0, -100), fraction = roundedText.slice(-100);
        // These pools have no rounding carry into the first 99 digits.
        if (fraction.slice(0, 99) !== blockText.repeat(33)) throw new Error("반올림으로 앞의 반복 묶음이 바뀌었습니다.");
        const last = Number(fraction[99]), blockSum = block.reduce((sum, digit) => sum + digit, 0);
        const integerSum = [...integerText].reduce((sum, digit) => sum + Number(digit), 0);
        const sum = [...roundedText].reduce((total, digit) => total + Number(digit), 0);
        const instruction = "몫을 반올림하여 소수 100째 자리까지 구했을 때, 몫의 각 자리 수의 합을 구하세요.";
        const prompt = level === 0
          ? `${math(`${dividend}÷${divisor}`)}의 몫은 정수 부분이 ${division.integer}이고, 소수 부분에서는 ${blockText}이 처음부터 계속 반복됩니다. ${instruction}`
          : level === 1 ? `${math(`${dividend}÷${divisor}`)}의 ${instruction}`
          : `${measure(numerator + addend)}에서 ${added}를 뺀 수를 ${divisor}로 나눕니다. ${instruction}`;
        const reconstruction = level === 2 ? `나누어지는 수는 ${math(`${measure(numerator + addend)}-${added}=${dividend}`)}입니다. ` : "";
        const repeated = level === 0 ? "" : `나눗셈을 하면 몫은 ${math(`${division.integer}.${blockText}${blockText}...`)}으로, ${blockText}이 반복됩니다. `;
        const answer = String(sum);
        return { prompt, answer,
          solution: `${reconstruction}${repeated}소수 99째 자리까지는 ${blockText}이 33번 반복됩니다. 이 부분의 숫자의 합은 ${math(`(${block.join("+")})×33=${blockSum * 33}`)}입니다. 소수 100째 자리 숫자는 ${division.digits[99]}, 101째 자리 숫자는 ${division.digits[100]}이므로 반올림한 마지막 숫자는 ${last}입니다. 정수 부분의 숫자의 합은 ${integerSum}이므로 모두 더하면 ${math(`${blockSum * 33}+${last}+${integerSum}=${answer}`)}입니다.`,
          rows: [["반복 묶음", `${blockText}, 33번`], ["소수 100째 자리 (반올림 후)", String(last)], ["정수 부분의 숫자의 합", String(integerSum)], ["답", answer]],
          exactValues: { dividend, divisor, decimalPlaces: 100, repeatingBlock: blockText, blockCount: 33,
            roundingDigit: division.digits[100], lastRoundedDigit: last, integerPart: integerText,
            roundedFractionDigits: fraction, digitSum: sum } };
      }
    },
    {
      suffix: "example-4", key: "sourceGrade6DecimalE3Example4",
      pools: freeze([["100.2", "4.22", "40.2"], ["84", "4.3", "32"], ["63", "3.6", "21"]]),
      designs: ["bag-count-given", "source-minimum-bags-and-equal-share", "combine-two-rice-amounts-before-bag-count"],
      steps: [1, 3, 4],
      source: evidence(22, { totalKg: "100.2", capacityKg: "4.22" }, "가장 적은 봉지에 똑같이 나눌 때 한 봉지의 쌀 무게", "4.175kg", "4.175kg", true),
      build([totalText, capacityText, firstText], level) {
        const total = units(totalText), capacity = units(capacityText), first = units(firstText);
        positive(total, capacity, first, total - first);
        const bags = (total + capacity - 1n) / capacity;
        const share = exactShare(total, bags), answer = `${share}kg`;
        if ((bags - 1n) * capacity >= total || bags * capacity < total) throw new Error("최소 봉지 수가 잘못되었습니다.");
        const rice = level === 2 ? `${firstText}kg과 ${measure(total - first)}kg의 쌀을 합하여` : `${totalText}kg의 쌀을`;
        const prompt = level === 0
          ? `${totalText}kg의 쌀을 ${capacityText}kg까지 넣을 수 있는 봉지 ${bags}개에 똑같이 나누어 담으려고 합니다. 한 봉지에 몇 kg씩 담아야 하나요?`
          : `${rice} ${capacityText}kg까지 넣을 수 있는 봉지에 똑같이 나누어 담으려고 합니다. 봉지를 가장 적게 사용했을 때 한 봉지에는 몇 kg씩 담아야 하나요?`;
        const reconstruction = level === 2 ? `쌀의 전체 무게는 ${math(`${firstText}+${measure(total - first)}=${totalText}`)}kg입니다. ` : "";
        const minimum = level === 0 ? "" : `${math(`${totalText}÷${capacityText}=${prefix(total, capacity)}...`)}입니다. ${bags - 1n}개에는 ${math(`${capacityText}×${bags - 1n}=${measure(capacity * (bags - 1n))}`)}kg까지만 넣을 수 있어 부족합니다. ${bags}개에는 ${measure(capacity * bags)}kg까지 넣을 수 있으므로 최소 ${bags}개가 필요합니다. `;
        return { prompt, answer, solution: `${reconstruction}${minimum}한 봉지에 넣을 무게는 ${math(`${totalText}÷${bags}=${share}`)}kg입니다.`,
          rows: [["봉지 수", `${bags}개`], ["답", answer]],
          exactValues: { totalKg: totalText, capacityKg: capacityText, minimumBags: String(bags), shareKg: share } };
      }
    },
    {
      suffix: "mission-1", key: "sourceGrade6DecimalE3Mission1",
      pools: freeze([["6.348", "2.14", "3.2"], ["7.125", "2.4", "3.1"], ["8.256", "3.2", "4.1"]]),
      designs: ["quotient-first-three-digits-given", "source-two-rounded-quotients-and-difference", "reconstruct-dividend-before-two-roundings"],
      steps: [3, 4, 5],
      source: evidence(23, { dividend: "6.348", divisor: "2.14" }, "소수 첫째 자리와 둘째 자리까지 각각 반올림한 몫의 차", "0.03", "0.03 (0.01은 지워짐)", true),
      build([dividend, divisor, added], level) {
        const numerator = units(dividend), denominator = units(divisor), addend = units(added);
        const before = prefix(numerator, denominator);
        const tenths = rounded(numerator, denominator, 1), hundredths = rounded(numerator, denominator, 2);
        const difference = tenths * 10n >= hundredths ? tenths * 10n - hundredths : hundredths - tenths * 10n;
        const first = decimal(tenths, 1), second = decimal(hundredths, 2), answer = decimal(difference, 2);
        const instruction = "몫을 반올림하여 소수 첫째 자리까지 구한 몫과 반올림하여 소수 둘째 자리까지 구한 몫의 차를 구하세요.";
        const boxed = `<div class="source62-orig-box" style="border:1.4px solid #222;background:#fff;padding:.4em .8em;margin:.5em 0;text-align:center">${math(`${dividend}÷${divisor}`)}</div>`;
        const prompt = level === 0
          ? `다음 나눗셈의 ${instruction}${boxed}몫을 소수 셋째 자리까지 차례로 적으면 ${math(before)}입니다.`
          : level === 1 ? `다음 나눗셈의 ${instruction}${boxed}`
          : `${measure(numerator + addend)}에서 ${added}를 뺀 수를 ${divisor}로 나눕니다. ${instruction}`;
        const reconstruction = level === 2 ? `나누어지는 수는 ${math(`${measure(numerator + addend)}-${added}=${dividend}`)}입니다. ` : "";
        const quotient = level === 0 ? "" : `몫에서 소수 셋째 자리까지 적으면 ${math(before)}입니다. `;
        const ordered = tenths * 10n >= hundredths ? [first, second] : [second, first];
        return { prompt, answer, solution: `${reconstruction}${quotient}반올림하여 소수 첫째 자리까지 구하면 ${math(first)}, 소수 둘째 자리까지 구하면 ${math(second)}입니다. 두 수의 차는 ${math(`${ordered[0]}-${ordered[1]}=${answer}`)}입니다.`,
          rows: [["소수 첫째 자리까지", first], ["소수 둘째 자리까지", second], ["답", answer]],
          exactValues: { dividend, divisor, quotientPrefix: before, roundedTenths: first, roundedHundredths: second, difference: answer } };
      }
    },
    {
      suffix: "mission-3", key: "sourceGrade6DecimalE3Mission3",
      pools: freeze([["2.94", "3.4", "0.86", "0.1"], ["1.98", "2.6", "0.77", "0.1"], ["3.59", "3.8", "0.94", "0.1"]]),
      designs: ["rounding-interval-given", "source-one-missing-dividend-digit", "reconstruct-dividend-with-one-missing-digit"],
      steps: [2, 3, 4],
      source: evidence(23, { dividendTemplate: "2.94□5", divisor: "3.4", roundedHundredths: "0.86", blankCount: 1 }, "반올림한 몫이 0.86일 때 한 칸에 들어갈 숫자", "0", "0", true),
      build([baseText, divisor, targetText, added], level) {
        const base = units(baseText), addend = units(added), denominator = units(divisor) * 10n;
        const target = units(targetText) / 10n;
        if (units(targetText) % 10n) throw new Error("목표 몫은 소수 둘째 자리까지여야 합니다.");
        const lower = target * 10n - 5n, upper = target * 10n + 5n;
        positive(base - addend, lower);
        const candidates = [];
        for (let digit = 0; digit <= 9; digit += 1) {
          const numerator = base * 10n + BigInt(digit) * 10n + 5n;
          if (rounded(numerator, denominator, 2) === target) candidates.push(digit);
        }
        if (candidates.length !== 1) throw new Error("빈칸에 들어갈 숫자는 하나여야 합니다.");
        const answer = String(candidates[0]), template = `${baseText}□5`;
        const expression = level === 2 ? `(${measure(base - addend)}□5+${added})÷${divisor}` : `${template}÷${divisor}`;
        const prompt = `${math(expression)}의 몫을 반올림하여 소수 둘째 자리까지 나타내면 ${targetText}입니다. ${level === 0 ? `반올림하기 전의 몫은 ${decimal(lower, 3)} 이상 ${decimal(upper, 3)} 미만입니다. ` : ""}□ 안에 알맞은 숫자를 구하세요.`;
        const candidateText = `${baseText}${answer}5`;
        const lowerDividend = decimal(lower * units(divisor), 6, true), upperDividend = decimal(upper * units(divisor), 6, true);
        const reconstruction = level === 2 ? `${added}를 더한 뒤 나누어지는 수는 ${template}입니다. ` : "";
        const interval = level === 0 ? "" : `반올림하기 전의 몫은 ${decimal(lower, 3)} 이상 ${decimal(upper, 3)} 미만입니다. `;
        return { prompt, answer, solution: `${reconstruction}${interval}나누어지는 수는 ${math(`${decimal(lower, 3)}×${divisor}=${lowerDividend}`)} 이상, ${math(`${decimal(upper, 3)}×${divisor}=${upperDividend}`)} 미만이어야 합니다. ${template}에서 이 범위에 들어가는 수는 ${candidateText}뿐이므로 □ 안의 숫자는 ${answer}입니다.`,
          rows: [["가능한 수", candidateText], ["답", answer]],
          exactValues: { dividendTemplate: template, inputTemplate: level === 2 ? `${measure(base - addend)}□5` : template,
            added: level === 2 ? added : "0", divisor, roundedHundredths: targetText, candidates,
            lowerQuotientInclusive: decimal(lower, 3), upperQuotientExclusive: decimal(upper, 3),
            lowerDividendInclusive: lowerDividend, upperDividendExclusive: upperDividend, dividend: candidateText } };
      }
    },
    {
      suffix: "mission-4", key: "sourceGrade6DecimalE3Mission4",
      pools: freeze([["16", "2.5", "0.12", "0.5"], ["14", "2.3", "0.15", "0.5"], ["18", "3.1", "0.14", "0.6"]]),
      designs: ["available-box-weight-given", "source-subtract-truck-then-whole-box-count", "combine-truck-and-equipment-before-box-count"],
      steps: [2, 3, 4],
      source: evidence(23, { bridgeLimitT: "16", truckT: "2.5", boxT: "0.12" }, "다리를 지날 수 있는 상자의 최대 개수", "112개", "112개", true),
      build([limitText, truckText, boxText, equipmentText], level) {
        const limit = units(limitText), truck = units(truckText), box = units(boxText), equipment = units(equipmentText);
        const available = limit - truck;
        positive(limit, truck, box, equipment, available, truck - equipment);
        const count = available / box;
        if (truck + count * box > limit || truck + (count + 1n) * box <= limit) throw new Error("상자의 최대 개수가 잘못되었습니다.");
        const prompt = level === 0
          ? `상자를 실을 수 있는 무게가 ${measure(available)}t인 트럭이 있습니다. 한 개의 무게가 ${boxText}t인 상자를 몇 개까지 실을 수 있나요?`
          : level === 1
            ? `지나갈 수 있는 최대 무게가 ${limitText}t인 다리가 있습니다. 무게가 ${truckText}t인 트럭이 이 다리를 지나가려면, 한 개의 무게가 ${boxText}t인 상자를 몇 개까지 실을 수 있나요?`
            : `지나갈 수 있는 최대 무게가 ${limitText}t인 다리가 있습니다. 트럭의 무게는 ${measure(truck - equipment)}t이고, 트럭에 고정된 장비의 무게는 ${equipmentText}t입니다. 트럭과 장비와 상자의 무게를 모두 합하여 다리의 최대 무게를 넘지 않으려면, 한 개의 무게가 ${boxText}t인 상자를 몇 개까지 실을 수 있나요?`;
        const reconstruction = level === 2 ? `트럭과 장비의 무게는 ${math(`${measure(truck - equipment)}+${equipmentText}=${truckText}`)}t입니다. ` : "";
        const payload = level === 0 ? "" : `상자에 쓸 수 있는 무게는 ${math(`${limitText}-${truckText}=${measure(available)}`)}t입니다. `;
        const answer = `${count}개`;
        return { prompt, answer, solution: `${reconstruction}${payload}${math(`${measure(available)}÷${boxText}=${prefix(available, box)}...`)}이므로 상자는 ${count}개까지 실을 수 있습니다. ${count}개의 무게는 ${math(`${boxText}×${count}=${measure(box * count)}`)}t입니다. ${count + 1n}개의 무게는 ${measure(box * (count + 1n))}t로 ${measure(available)}t를 넘으므로 최대 ${answer}입니다.`,
          rows: [["상자에 쓸 수 있는 무게", `${measure(available)}t`], ["답", answer]],
          exactValues: { bridgeLimitT: limitText, truckT: truckText, boxT: boxText, availableT: measure(available),
            maximumBoxes: String(count), lastAllowedBoxesT: measure(box * count), nextBoxesT: measure(box * (count + 1n)) } };
      }
    },
    {
      suffix: "mission-6", key: "sourceGrade6DecimalE3Mission6",
      pools: freeze([["15.05", "19.35", "25.8", "2.15"], ["12.6", "16.8", "21", "2.1"], ["14.4", "21.6", "25.2", "1.8"]]),
      designs: ["axis-counts-given", "source-three-dimension-quotients-and-product", "reserved-width-before-three-axis-counts"],
      steps: [2, 5, 6],
      source: evidence(23, { widthCm: "15.05", depthCm: "19.35", heightCm: "25.8", cubeEdgeCm: "2.15" }, "상자에 넣을 수 있는 정육면체 수, 상자의 두께는 생각하지 않음", "756개", "756개 (693개는 지워짐)", true),
      build([widthText, depthText, heightText, edgeText], level) {
        const dimensions = [widthText, depthText, heightText].map(units), edge = units(edgeText);
        positive(...dimensions, edge);
        if (dimensions.some(dimension => dimension % edge !== 0n)) throw new Error("각 방향의 길이는 정육면체 모서리 길이의 정수 배여야 합니다.");
        const counts = dimensions.map(dimension => dimension / edge);
        const total = counts.reduce((product, count) => product * count, 1n);
        const answer = `${total}개`;
        const size = `가로가 ${level === 2 ? measure(dimensions[0] + edge) : widthText}cm, 세로가 ${depthText}cm, 높이가 ${heightText}cm인 직육면체 모양의 상자가 있습니다.`;
        const prompt = level === 0
          ? `상자에 한 모서리의 길이가 ${edgeText}cm인 정육면체를 빈틈없이 넣었습니다. 가로 방향 한 줄에 ${counts[0]}개, 세로 방향 한 줄에 ${counts[1]}개가 놓이고, 높이 방향으로 ${counts[2]}층이 쌓였습니다. 정육면체는 모두 몇 개인가요?`
          : `${size} 한 모서리의 길이가 ${edgeText}cm인 정육면체를 넣으려고 합니다. ${level === 2 ? `가로 방향으로 폭 ${edgeText}cm인 부분은 상자의 세로와 높이 전체에 걸쳐 비워 두고, 나머지 부분에만 정육면체를 넣습니다. ` : ""}넣을 수 있는 정육면체는 모두 몇 개인가요? 단, 상자의 두께는 생각하지 않습니다.`;
        const reconstruction = level === 2 ? `정육면체를 넣는 부분의 가로 길이는 ${math(`${measure(dimensions[0] + edge)}-${edgeText}=${widthText}`)}cm입니다. ` : "";
        const axes = level === 0 ? "" : `가로 방향에는 ${math(`${widthText}÷${edgeText}=${counts[0]}`)}개, 세로 방향에는 ${math(`${depthText}÷${edgeText}=${counts[1]}`)}개, 높이 방향에는 ${math(`${heightText}÷${edgeText}=${counts[2]}`)}개가 들어갑니다. `;
        const perLayer = counts[0] * counts[1];
        return { prompt, answer, solution: `${reconstruction}${axes}한 층에는 ${math(`${counts[0]}×${counts[1]}=${perLayer}`)}개가 들어갑니다. ${counts[2]}층을 쌓으면 ${math(`${perLayer}×${counts[2]}=${total}`)}개입니다.`,
          rows: [["가로 방향", `${counts[0]}개`], ["세로 방향", `${counts[1]}개`], ["높이 방향", `${counts[2]}층`], ["답", answer]],
          exactValues: { widthCm: widthText, depthCm: depthText, heightCm: heightText, cubeEdgeCm: edgeText,
            outerWidthCm: level === 2 ? measure(dimensions[0] + edge) : widthText,
            reservedWidthCm: level === 2 ? edgeText : "0", cubeCount: String(total) },
          dimensionQuotients: { width: String(counts[0]), depth: String(counts[1]), height: String(counts[2]) },
          axisCounts: { width: Number(counts[0]), depth: Number(counts[1]), height: Number(counts[2]) } };
      }
    }
  ];
  freeze(definitions);

  const byId = new Map(definitions.map(definition => [`6-2-u2-e3-${definition.suffix}`, definition]));
  const byKey = new Map(definitions.map(definition => [definition.key, definition]));
  const centralIds = new Set(["6-2-u2-e3-example-2", "6-2-u2-e3-mission-2"]);
  const centralKeys = new Set(["sourceGrade6SecondDecimalDivisionE3Example2", "sourceGrade6SecondDecimalDivisionE3Mission2"]);
  const resolve = type => type?.sourceItemId ? byId.get(type.sourceItemId) : byKey.get(type?.generatorKey);
  const originalKey = api.generatorKey, originalGenerate = api.generate;
  api.generatorKey = type => {
    const definition = resolve(type);
    return definition ? (type.reviewLocked ? "" : definition.key) : originalKey(type);
  };
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    const definition = resolve(type);
    if (!definition) {
      if (!centralIds.has(type?.sourceItemId) && !centralKeys.has(type?.generatorKey)) return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
      if (type.reviewLocked) return null;
      const offset = difficultyOffset ?? 0;
      if (![-1, 0, 1].includes(offset) || !Number.isSafeInteger(variant) || variant < 0) throw new Error("난이도와 고정 변형 번호가 올바르지 않습니다.");
      return originalGenerate(type, levelRank, offset, seed, variant);
    }
    if (type.reviewLocked) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new Error("고정 변형 번호는 영 이상의 안전한 정수여야 합니다.");
    const offset = difficultyOffset ?? 0;
    if (![-1, 0, 1].includes(offset)) throw new Error("난이도는 -1, 0, +1이어야 합니다.");
    const level = offset + 1, poolIndex = ((variant % 3) + 3) % 3;
    const sourceItemId = `6-2-u2-e3-${definition.suffix}`, difficultyDesign = definition.designs[level];
    const item = definition.build(definition.pools[poolIndex], level);
    const normal = 'style="color:#000;font-weight:400"';
    const rows = item.rows.map(([label, value]) => `<tr><th scope="row" ${normal}>${esc(label)}</th><td ${normal}>${esc(value)}</td></tr>`).join("");
    return {
      prompt: item.prompt, answer: item.answer, solution: item.solution,
      answerVisual: `<table class="problem-table source62-e3-answer-table" data-phase="answer" data-answer-source="${sourceItemId}" data-print-weight="compact" data-verified-pool-index="${poolIndex}" data-difficulty-design="${difficultyDesign}" ${normal}><thead><tr><th scope="col" ${normal}>항목</th><th scope="col" ${normal}>값</th></tr></thead><tbody>${rows}</tbody></table>`,
      sourceItemId, generator: definition.key, generationMode: "fixed-verified-pool",
      verifiedPoolIndex: poolIndex, verifiedVariantCount: 3, verifiedVariantTarget: 3,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`, variantProvenance: poolIndex === 0 && level === 1 ? "source-values" : "source-structure-variant",
      difficultyDesign, difficultyLevel: level, difficultyRank: level, difficultyOffset: offset, levelRank,
      sourceDifficultyRank: 1, reasoningSteps: definition.steps[level], sourceStepCount: definition.steps[1],
      difficultyStepDelta: definition.steps[level] - definition.steps[1],
      sourceEvidence: definition.source, sourceAnswer: definition.source.originalAnswer,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      exactValues: freeze(item.exactValues),
      ...(item.dimensionQuotients ? { dimensionQuotients: freeze(item.dimensionQuotients), axisCounts: freeze(item.axisCounts) } : {})
    };
  };
  if (Array.isArray(api.names)) for (const { key } of definitions) if (!api.names.includes(key)) api.names.push(key);
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("개념탐구 4 생성기에는 HSE_GENERATORS가 필요합니다.");
  const freeze = value => {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };
  const check = (condition, message) => { if (!condition) throw new Error(message); };
  const S = 1000000n;
  const normal = 'style="color:#000;font-weight:400"';
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const math = expression => `<span class="math-inline-expression" ${normal}>${esc(expression)}</span>`;
  const unit = text => {
    check(/^\d+(?:\.\d{1,6})?$/.test(String(text)), "정확한 소수는 여섯 자리 이내여야 합니다.");
    const [whole, fraction = ""] = String(text).split(".");
    return BigInt(whole) * S + BigInt(fraction.padEnd(6, "0"));
  };
  const decimal = (value, places, trim = false) => {
    check(value >= 0n, "음수는 사용할 수 없습니다.");
    const digits = String(value).padStart(places + 1, "0");
    if (!places) return digits;
    const result = `${digits.slice(0, -places)}.${digits.slice(-places)}`;
    return trim ? result.replace(/0+$/, "").replace(/\.$/, "") : result;
  };
  const fmt = value => decimal(value, 6, true);
  const scale = places => 10n ** BigInt(places);
  const positive = (...values) => check(values.every(value => value > 0n), "나누어지는 수와 나누는 수는 양수여야 합니다.");
  const product = (divisor, quotientTicks, places) => {
    const numerator = divisor * quotientTicks;
    check(numerator % scale(places) === 0n, "곱을 정수 단위로 정확히 나타낼 수 없습니다.");
    return numerator / scale(places);
  };
  const divide = (dividend, divisor, places) => {
    positive(dividend, divisor);
    const ticks = dividend * scale(places) / divisor;
    const remainder = dividend - product(divisor, ticks, places);
    check(remainder >= 0n && remainder * scale(places) < divisor, "몫을 버림한 나머지 범위가 잘못되었습니다.");
    return { ticks, quotient: decimal(ticks, places), remainder, remainderText: fmt(remainder) };
  };
  const round = (dividend, divisor, places) => (2n * dividend * scale(places) + divisor) / (2n * divisor);
  const source = (page, numbers, target, answer, reading, confirmed = true, agrees = true, readings = []) => freeze({
    sourceImage: `source-${page === 24 ? "022" : "023"}.png`, printedPage: page,
    originalNumbers: numbers, originalTarget: target, originalAnswer: answer,
    originalAnswerStatus: "independently-computed", publisherAnswerVerified: false,
    handwritingReading: reading, handwritingReadingConfirmed: Boolean(reading) && confirmed,
    handwrittenAnswerVerified: false, handwritingAgreesWithCalculation: reading && confirmed ? agrees : null,
    handwritingStatus: !reading ? "not-visible" : confirmed ? "legible-single-reading" : "ambiguous",
    handwritingReadings: readings,
    quotientMode: "truncate-at-stated-place", roundingMode: "half-up-only-when-explicitly-stated"
  });
  const splitDivisor = (divisor, part) => {
    const d = unit(divisor), p = unit(part);
    positive(d - p, p);
    return { expression: `(${fmt(d - p)}+${part})`, words: `${fmt(d - p)}와 ${part}를 더한 수`,
      solution: `나누는 수는 ${math(`${fmt(d - p)}+${part}=${divisor}`)}입니다. ` };
  };
  const table = (rows, phase, attributes = "") => `<table class="problem-table source62-e4-${phase}-table" data-phase="${phase}" ${attributes} ${normal}><tbody>${rows.map(([label, value]) => `<tr>${label ? `<th scope="row" ${normal}>${esc(label)}</th>` : ""}<td ${normal}>${value}</td></tr>`).join("")}</tbody></table>`;
  const finalRemainder = (dividend, divisorText, places) => {
    const result = divide(dividend, unit(divisorText), places);
    return { ...result, solution: `몫을 소수 ${places === 1 ? "첫째" : "둘째"} 자리까지 구하면 ${math(result.quotient)}입니다. 나머지는 ${math(`${fmt(dividend)}-${divisorText}×${result.quotient}`)}으로 계산하여 ${math(result.remainderText)}입니다.` };
  };
  const uniqueExtreme = (candidates, chooseMaximum) => {
    check(candidates.length > 0, "조건을 만족하는 후보가 없습니다.");
    const selected = candidates.reduce((best, current) => (chooseMaximum ? current.dividend > best.dividend : current.dividend < best.dividend) ? current : best);
    check(candidates.filter(candidate => candidate.dividend === selected.dividend).length === 1, "최소 또는 최대 후보는 하나여야 합니다.");
    return selected;
  };
  const candidateEvidence = candidates => candidates.map(candidate => ({ quotient: candidate.quotient, dividend: fmt(candidate.dividend) }));

  // The fixed remainder determines the original dividend for each finite quotient tick.
  const roundedCandidates = (divisor, remainder, places, target, roundedPlaces) => {
    positive(divisor, target);
    check(remainder >= 0n && remainder * scale(places) < divisor, "주어진 나머지는 다음 몫 한 칸보다 작아야 합니다.");
    check(places > roundedPlaces, "후보 몫은 반올림 자리보다 더 길어야 합니다.");
    const high = (target + 1n) * scale(places - roundedPlaces);
    const candidates = [];
    for (let ticks = 0n; ticks <= high; ticks += 1n) {
      const dividend = product(divisor, ticks, places) + remainder;
      if (dividend <= 0n || round(dividend, divisor, roundedPlaces) !== target) continue;
      const result = divide(dividend, divisor, places);
      check(result.ticks === ticks && result.remainder === remainder, "후보를 원래 조건에 되넣은 결과가 다릅니다.");
      candidates.push({ dividend, quotient: result.quotient });
    }
    return candidates;
  };

  const additionDefinition = (suffix, places, pools, original) => ({
    suffix, key: `sourceGrade6DecimalE4${suffix === "example-2" ? "Example2" : "Mission4"}`,
    pools, source: original, steps: [2, 3, 4],
    designs: ["next-exact-quotient-given", "source-next-exact-quotient-and-minimum-addition", "reconstruct-dividend-before-minimum-addition"],
    build([dividendText, divisorText, added], level) {
      const dividend = unit(dividendText), divisor = unit(divisorText), addend = unit(added);
      positive(dividend, divisor, addend);
      const first = dividend * scale(places) / divisor, candidates = [];
      // Below this tick the exact dividend is too small; above it additions grow strictly.
      for (let ticks = first; ticks <= first + 1n; ticks += 1n) {
        const exactDividend = product(divisor, ticks, places);
        if (exactDividend >= dividend) candidates.push({ dividend: exactDividend, quotient: decimal(ticks, places) });
      }
      const selected = uniqueExtreme(candidates, false), addition = selected.dividend - dividend;
      const result = divide(selected.dividend, divisor, places);
      check(result.remainder === 0n, "더한 뒤 나머지는 0이어야 합니다.");
      check(selected.dividend - product(divisor, 1n, places) < dividend, "더 작은 양으로도 나누어떨어집니다.");
      const place = places === 1 ? "첫째" : "둘째";
      const expression = `${level === 2 ? `(${fmt(dividend + addend)}-${added})` : dividendText}÷${divisorText}`;
      const prompt = level === 0
        ? `${dividendText}에 어떤 수를 더한 뒤 ${divisorText}로 나누면 몫이 ${selected.quotient}이고 나머지가 없습니다. 더한 수를 구하세요.`
        : `${math(expression)}의 몫이 소수 ${place} 자리에서 나누어떨어지도록 나누어지는 수에 어떤 수를 더하려고 합니다. 더할 수 있는 가장 작은 수를 구하세요.`;
      const reconstruction = level === 2 ? `나누어지는 수는 ${math(`${fmt(dividend + addend)}-${added}=${dividendText}`)}입니다. ` : "";
      const smallest = level === 0 ? "" : `소수 ${place} 자리까지 나누어떨어지는 가장 작은 몫은 ${math(selected.quotient)}입니다. `;
      const answer = fmt(addition);
      return { prompt, answer, solution: `${reconstruction}${smallest}나머지가 없는 나누어지는 수는 ${math(`${divisorText}×${selected.quotient}=${fmt(selected.dividend)}`)}입니다. 더할 수는 ${math(`${fmt(selected.dividend)}-${dividendText}=${answer}`)}입니다.`,
        rows: [["나누어떨어지는 몫", selected.quotient], ["답", answer]],
        exactValues: { dividend: dividendText, divisor: divisorText, decimalPlaces: places,
          nextExactQuotient: selected.quotient, exactDividend: fmt(selected.dividend), addition: answer,
          candidateEnumeration: candidateEvidence(candidates), extremeCandidateCount: 1 } };
    }
  });

  const definitions = [
    {
      suffix: "exploration-1", key: "sourceGrade6DecimalE4Exploration1",
      pools: [["24.64", "3.75", "8"], ["31.82", "4.2", "10"], ["19.57", "2.6", "6"]],
      designs: ["ring-count-given-find-leftover", "source-whole-ring-count-and-leftover", "combine-two-gold-amounts-before-ring-count"], steps: [1, 2, 3],
      source: source(24, { goldG: "24.64", perRingG: "3.75" }, "만들 수 있는 반지의 최대 개수와 남는 금의 무게", "6개, 2.14g", "6개, 2.14g"),
      build([goldText, ringText, otherText], level) {
        const gold = unit(goldText), ring = unit(ringText), other = unit(otherText);
        positive(gold - other, ring, other);
        const result = divide(gold, ring, 0), count = String(result.ticks);
        const prompt = level === 0
          ? `금 ${goldText}g으로 반지 ${count}개를 만들었습니다. 반지 한 개에는 금 ${ringText}g이 들어갑니다. 남는 금은 몇 g인가요?`
          : `금 ${ringText}g으로 반지 한 개를 만듭니다. ${level === 1 ? `금 ${goldText}g으로` : `금 ${fmt(gold - other)}g과 ${otherText}g을 합하여`} 반지를 몇 개까지 만들 수 있나요? 그리고 남는 금은 몇 g인가요?`;
        const reconstruction = level === 2 ? `금의 전체 무게는 ${math(`${fmt(gold - other)}+${otherText}=${goldText}`)}g입니다. ` : "";
        const whole = level === 0 ? "" : `반지를 ${count}개 만들면 금 ${fmt(product(ring, result.ticks, 0))}g을 쓰며, ${result.ticks + 1n}개에는 ${fmt(product(ring, result.ticks + 1n, 0))}g이 필요하여 부족합니다. `;
        const answer = level === 0 ? `${result.remainderText}g` : `${count}개, ${result.remainderText}g`;
        return { prompt, answer, solution: `${reconstruction}${whole}남는 금은 ${math(`${goldText}-${ringText}×${count}`)}으로 계산하여 ${result.remainderText}g입니다.`,
          rows: [...(level === 0 ? [] : [["반지", `${count}개`]]), ["남는 금", `${result.remainderText}g`]],
          exactValues: { goldG: goldText, perRingG: ringText, ringCount: count, remainderG: result.remainderText } };
      }
    },
    {
      suffix: "exploration-2", key: "sourceGrade6DecimalE4Exploration2",
      pools: [["7.13", "2.47", "0.5"], ["5.24", "3.68", "0.4"], ["8.36", "1.59", "0.6"]],
      designs: ["minimum-dividend-given", "source-zero-hundredth-remainder-attains-minimum", "derive-divisor-before-minimum-remainder"], steps: [2, 4, 5],
      source: source(24, { divisor: "7.13", truncatedHundredths: "2.47" }, "몫을 소수 첫째 자리까지 구할 때 가능한 가장 작은 나머지", "0.4991", null, false, null),
      build([divisorText, quotientText, part], level) {
        const divisor = unit(divisorText), quotientTicks = unit(quotientText) / 10000n;
        check(unit(quotientText) % 10000n === 0n, "몫은 소수 둘째 자리까지여야 합니다.");
        const minimumDividend = product(divisor, quotientTicks, 2), split = splitDivisor(divisorText, part);
        const result = finalRemainder(minimumDividend, divisorText, 1);
        const upper = product(divisor, quotientTicks + 1n, 2);
        check(divide(minimumDividend, divisor, 2).remainder === 0n, "최소 나누어지는 수의 둘째 자리 나머지는 0입니다.");
        check(result.ticks === quotientTicks / 10n && upper > minimumDividend, "몫과 최소값의 범위가 잘못되었습니다.");
        const prompt = level === 0
          ? `${fmt(minimumDividend)}를 ${divisorText}로 나누어 몫을 소수 첫째 자리까지 구할 때 나머지를 구하세요.`
          : `어떤 수를 ${level === 2 ? split.words : divisorText}로 나누어 몫을 소수 둘째 자리까지 구하면 ${quotientText}입니다. 몫을 소수 첫째 자리까지 구할 때, 나머지가 될 수 있는 수 중 가장 작은 수를 구하세요.`;
        const minimum = level === 0 ? "" : `소수 둘째 자리까지 구한 나머지가 0일 때 어떤 수가 가장 작습니다. 이때 어떤 수는 ${math(`${divisorText}×${quotientText}=${fmt(minimumDividend)}`)}입니다. 그보다 큰 수는 첫째 자리까지의 몫이 같고 나머지만 더 커집니다. `;
        return { prompt, answer: result.remainderText, solution: `${level === 2 ? split.solution : ""}${minimum}${result.solution}`,
          rows: [["가장 작은 어떤 수", fmt(minimumDividend)], ["답", result.remainderText]],
          exactValues: { divisor: divisorText, truncatedHundredths: quotientText, minimumDividend: fmt(minimumDividend),
            dividendUpperExclusive: fmt(upper), hundredthRemainderAtMinimum: "0", truncatedTenths: result.quotient,
            minimumRemainder: result.remainderText, minimumAttained: true, monotonicRemainder: true } };
      }
    },
    {
      suffix: "example-1", key: "sourceGrade6DecimalE4Example1",
      pools: [[["3685", "368.5", "36.85"], "6.5", "2"], [["2478", "247.8", "24.78"], "4.3", "1"], [["1597", "159.7", "15.97"], "3.2", "1"]],
      designs: ["three-whole-quotients-given", "source-three-whole-quotients-and-remainders", "derive-shared-divisor-before-three-divisions"], steps: [3, 6, 7],
      source: source(24, { dividends: ["3685", "368.5", "36.85"], divisor: "6.5" }, "세 식의 자연수 부분까지의 몫과 나머지", "566, 6; 56, 4.5; 5, 4.35", "첫 식은 희미함; 둘째 56, 4.5; 셋째 5, 4.35", false, null,
        [{ row: 1, reading: "566, 6으로 희미하게 보임", confirmed: false, status: "faint" },
          { row: 2, reading: "56, 4.5", confirmed: true, status: "legible" },
          { row: 3, reading: "5, 4.35", confirmed: true, status: "legible" }]),
      build([dividendTexts, divisorText, part], level) {
        const divisor = unit(divisorText), split = splitDivisor(divisorText, part);
        const results = dividendTexts.map(text => divide(unit(text), divisor, 0));
        const expressions = dividendTexts.map((text, index) => ["", math(`${text}÷${level === 2 ? split.expression : divisorText}=${level === 0 ? results[index].quotient : "□"} … □`)]);
        const prompt = `${level === 2 ? `나누는 수는 ${split.words}입니다. ` : ""}${level === 0 ? '다음 식에서 나머지를 각각 <span class="source62-e4-command">구하세요.</span>' : '다음 나눗셈의 몫을 자연수 부분까지 구하고 나머지를 <span class="source62-e4-command">구하세요.</span>'}${table(expressions, "problem")}`;
        const answer = level === 0 ? results.map(result => result.remainderText).join(", ") : results.map(result => `${result.quotient}, ${result.remainderText}`).join("; ");
        const solution = results.map((result, index) => `${dividendTexts[index]}의 몫은 ${result.quotient}이고, 나머지는 ${math(`${dividendTexts[index]}-${divisorText}×${result.quotient}`)}으로 계산하여 ${result.remainderText}입니다.`).join(" ");
        return { prompt, answer, solution: `${level === 2 ? split.solution : ""}${solution}`,
          rows: results.map((result, index) => [dividendTexts[index], level === 0 ? `나머지 ${result.remainderText}` : `몫 ${result.quotient}, 나머지 ${result.remainderText}`]),
          exactValues: { divisor: divisorText, decimalPlaces: 0, divisions: results.map((result, index) => ({ dividend: dividendTexts[index], quotient: result.quotient, remainder: result.remainderText })) } };
      }
    },
    additionDefinition("example-2", 1, [["4.88", "2.75", "1"], ["5.16", "3.2", "1"], ["7.34", "4.1", "1"]],
      source(24, { dividend: "4.88", divisor: "2.75", exactQuotientPlaces: 1 }, "몫이 소수 첫째 자리에서 나누어떨어지게 더할 가장 작은 수", "0.07", "0.07 또는 0.007; 덧그림 때문에 확정 불가", false, null)),
    {
      suffix: "example-3", key: "sourceGrade6DecimalE4Example3",
      pools: [["2.6", "0.02", "3.5", "1.4", "0.5"], ["3.4", "0.03", "2.8", "1.6", "0.5"], ["4.2", "0.04", "1.9", "1.3", "0.5"]],
      designs: ["minimum-original-dividend-given", "source-smallest-dividend-from-remainder-and-rounding", "derive-first-divisor-before-smallest-dividend"], steps: [2, 5, 6],
      source: source(24, { firstDivisor: "2.6", hundredthRemainder: "0.02", roundedTenths: "3.5", secondDivisor: "1.4" }, "조건을 만족하는 가장 작은 수를 1.4로 나누어 둘째 자리까지 구한 나머지", "0.002", "0.002"),
      build([divisorText, remainderText, roundedText, secondText, part], level) {
        const divisor = unit(divisorText), remainder = unit(remainderText), target = unit(roundedText) / 100000n;
        check(unit(roundedText) % 100000n === 0n, "반올림한 몫은 소수 첫째 자리까지여야 합니다.");
        const candidates = roundedCandidates(divisor, remainder, 2, target, 1), selected = uniqueExtreme(candidates, false);
        const result = finalRemainder(selected.dividend, secondText, 2), split = splitDivisor(divisorText, part);
        const prompt = level === 0
          ? `${fmt(selected.dividend)}를 ${secondText}로 나누어 몫을 소수 둘째 자리까지 구했을 때의 나머지를 구하세요.`
          : `어떤 수를 ${level === 2 ? split.words : divisorText}로 나눈 몫을 소수 둘째 자리까지 구했을 때의 나머지는 ${remainderText}이고, 몫을 반올림하여 소수 첫째 자리까지 나타내면 ${roundedText}가 됩니다. 어떤 수 중 가장 작은 수를 ${secondText}로 나누어 몫을 소수 둘째 자리까지 구했을 때의 나머지를 구하세요.`;
        const minimum = level === 0 ? "" : `반올림하여 ${roundedText}가 되는 몫은 ${decimal(target * 10n - 5n, 2)} 이상 ${decimal(target * 10n + 5n, 2)} 미만입니다. 주어진 나머지를 포함하여 되넣어 확인하면, 조건을 만족하는 둘째 자리까지의 몫은 ${candidates[0].quotient}부터 ${candidates[candidates.length - 1].quotient}까지입니다. 가장 작은 몫은 ${selected.quotient}이므로 가장 작은 어떤 수는 ${math(`${divisorText}×${selected.quotient}+${remainderText}`)}으로 계산하여 ${fmt(selected.dividend)}입니다. `;
        return { prompt, answer: result.remainderText, solution: `${level === 2 ? split.solution : ""}${minimum}${result.solution}`,
          rows: [["가장 작은 어떤 수", fmt(selected.dividend)], ["새 나눗셈의 몫", result.quotient], ["답", result.remainderText]],
          exactValues: { firstDivisor: divisorText, hundredthRemainder: remainderText, roundedTenths: roundedText, secondDivisor: secondText,
            candidateEnumeration: candidateEvidence(candidates), extremeCandidateCount: 1, minimumDividend: fmt(selected.dividend),
            selectedHundredths: selected.quotient, newQuotient: result.quotient, newRemainder: result.remainderText } };
      }
    },
    {
      suffix: "mission-1", key: "sourceGrade6DecimalE4Mission1",
      pools: [
        [["3.5", "2.9"], ["12.28", "0.15"], ["15.01", "5.31"], ["8.8", "6.23"]],
        [["4.2", "3.1"], ["9.7", "0.23"], ["12.4", "4.7"], ["7.6", "5.9"]],
        [["5.94", "4.3"], ["11.29", "0.17"], ["17.08", "6.2"], ["9.1", "6.7"]]
      ],
      designs: ["four-truncated-tenths-quotients-given", "source-four-remainders-and-descending-order", "reconstruct-first-dividend-before-four-remainders"], steps: [5, 9, 10],
      source: source(25, { expressions: [["3.5", "2.9"], ["12.28", "0.15"], ["15.01", "5.31"], ["8.8", "6.23"]], decimalPlaces: 1 }, "소수 첫째 자리까지 구한 나머지가 큰 순서", "ㄷ, ㄹ, ㄱ, ㄴ", "ㄷ, ㄹ, ㄱ, ㄴ"),
      build(pairs, level) {
        const labels = ["㉠", "㉡", "㉢", "㉣"], results = pairs.map(([a, d]) => divide(unit(a), unit(d), 1));
        check(new Set(results.map(result => result.remainderText)).size === 4, "나머지가 같으면 순서를 하나로 정할 수 없습니다.");
        const ordered = labels.map((label, index) => ({ label, index, remainder: results[index].remainder })).sort((a, b) => a.remainder > b.remainder ? -1 : 1);
        const expressions = pairs.map(([a, d], index) => [labels[index], math(`${level === 2 && index === 0 ? `(${fmt(unit(a) - unit("0.5"))}+0.5)` : a}÷${d}${level === 0 ? `=${results[index].quotient} … □` : ""}`)]);
        const prompt = `다음 나눗셈의 몫을 소수 첫째 자리까지 구했을 때, 나머지가 큰 순서대로 기호를 쓰세요.<div class="source62-e4-problem-grid" data-phase="problem" style="display:grid;grid-template-columns:1fr 1fr;gap:.4em 1.5em;margin:.6em 0">${expressions.map(([label, value]) => `<div><span>${label}</span> ${value}</div>`).join("")}</div>`;
        const reconstruction = level === 2 ? `㉠의 나누어지는 수는 ${math(`${fmt(unit(pairs[0][0]) - unit("0.5"))}+0.5=${pairs[0][0]}`)}입니다. ` : "";
        const answer = ordered.map(item => item.label).join(", ");
        const calculations = pairs.map(([a, d], index) => `${labels[index]}의 몫은 ${results[index].quotient}이며, 나머지는 ${math(`${a}-${d}×${results[index].quotient}`)}으로 계산하여 ${results[index].remainderText}입니다.`).join(" ");
        return { prompt, answer, solution: `${reconstruction}${calculations}나머지를 큰 순서대로 비교하면 ${answer}입니다.`,
          rows: [...labels.map((label, index) => [label, `나머지 ${results[index].remainderText}`]), ["답", answer]],
          exactValues: { decimalPlaces: 1, divisions: pairs.map(([a, d], index) => ({ label: labels[index], dividend: a, divisor: d, quotient: results[index].quotient, remainder: results[index].remainderText })), descendingLabels: ordered.map(item => item.label), distinctRemainderCount: 4 } };
      }
    },
    {
      suffix: "mission-2", key: "sourceGrade6DecimalE4Mission2",
      pools: [["13.7", "1.26", "0.5"], ["9.4", "2.37", "0.5"], ["11.6", "3.48", "0.6"]],
      designs: ["original-dividend-given", "source-exact-quotient-to-tenths-remainder", "derive-divisor-before-exact-quotient-reconstruction"], steps: [2, 3, 4],
      source: source(25, { divisor: "13.7", exactQuotient: "1.26" }, "몫을 소수 첫째 자리까지 구했을 때의 나머지", "0.822", "0.822와 1.192가 모두 남아 있음", false, null,
        [{ reading: "0.822", confirmed: true, status: "visible" },
          { reading: "1.192", confirmed: true, status: "visible-not-cancelled" }]),
      build([divisorText, quotientText, part], level) {
        const divisor = unit(divisorText), quotientTicks = unit(quotientText) / 10000n;
        const dividend = product(divisor, quotientTicks, 2), result = finalRemainder(dividend, divisorText, 1), split = splitDivisor(divisorText, part);
        check(unit(quotientText) % 10000n === 0n && divide(dividend, divisor, 2).remainder === 0n, "주어진 몫은 정확한 몫이어야 합니다.");
        const prompt = level === 0
          ? `${fmt(dividend)}를 ${divisorText}로 나누어 몫을 소수 첫째 자리까지 구할 때 나머지를 구하세요.`
          : `어떤 수를 ${level === 2 ? split.words : divisorText}로 나눈 몫은 ${quotientText}이고 나머지가 없습니다. 어떤 수를 ${level === 2 ? "처음과 같은 나누는 수" : divisorText}로 나누어 몫을 소수 첫째 자리까지 구할 때 나머지를 구하세요.`;
        const original = level === 0 ? "" : `어떤 수는 ${math(`${divisorText}×${quotientText}=${fmt(dividend)}`)}입니다. `;
        return { prompt, answer: result.remainderText, solution: `${level === 2 ? split.solution : ""}${original}${result.solution}`,
          rows: [["어떤 수", fmt(dividend)], ["답", result.remainderText]],
          exactValues: { divisor: divisorText, exactQuotient: quotientText, dividend: fmt(dividend), truncatedTenths: result.quotient, remainder: result.remainderText } };
      }
    },
    {
      suffix: "mission-3", key: "sourceGrade6DecimalE4Mission3",
      pools: [["2.9", "5", "2.8", "4.2", "0.5"], ["3.6", "4", "2.6", "3.8", "0.5"], ["4.7", "3", "1.9", "2.6", "0.5"]],
      designs: ["original-dividend-given", "source-whole-quotient-and-remainder-reconstruction", "derive-first-divisor-before-reconstruction"], steps: [2, 4, 5],
      source: source(25, { firstDivisor: "2.9", wholeQuotient: "5", wholeRemainder: "2.8", secondDivisor: "4.2" }, "어떤 수를 4.2로 나누어 몫을 소수 첫째 자리까지 구한 나머지", "0.08", "0.08"),
      build([divisorText, wholeText, remainderText, secondText, part], level) {
        check(/^\d+$/.test(wholeText), "자연수 부분의 몫은 정수여야 합니다.");
        const divisor = unit(divisorText), whole = BigInt(wholeText), remainder = unit(remainderText);
        check(remainder >= 0n && remainder < divisor, "자연수 부분까지 구한 나머지는 나누는 수보다 작아야 합니다.");
        const dividend = divisor * whole + remainder, result = finalRemainder(dividend, secondText, 1), split = splitDivisor(divisorText, part);
        const prompt = level === 0
          ? `${fmt(dividend)}를 ${secondText}로 나누어 몫을 소수 첫째 자리까지 구했을 때의 나머지를 구하세요.`
          : `어떤 수를 ${level === 2 ? split.words : divisorText}로 나누어 몫을 자연수 부분까지 구했더니 몫은 ${wholeText}이고 나머지는 ${remainderText}였습니다. 어떤 수를 ${secondText}로 나누어 몫을 소수 첫째 자리까지 구했을 때의 나머지를 구하세요.`;
        const reconstruction = level === 0 ? "" : `어떤 수는 ${math(`${divisorText}×${wholeText}+${remainderText}`)}으로 계산하여 ${fmt(dividend)}입니다. `;
        return { prompt, answer: result.remainderText, solution: `${level === 2 ? split.solution : ""}${reconstruction}${result.solution}`,
          rows: [["어떤 수", fmt(dividend)], ["새 나눗셈의 몫", result.quotient], ["답", result.remainderText]],
          exactValues: { firstDivisor: divisorText, wholeQuotient: wholeText, wholeRemainder: remainderText, secondDivisor: secondText, dividend: fmt(dividend), newQuotient: result.quotient, newRemainder: result.remainderText } };
      }
    },
    additionDefinition("mission-4", 2, [["1.36", "0.75", "0.5"], ["2.16", "1.25", "0.5"], ["3.27", "1.6", "0.4"]],
      source(25, { dividend: "1.36", divisor: "0.75", exactQuotientPlaces: 2 }, "몫이 소수 둘째 자리에서 나누어떨어지게 더한 가장 작은 수", "0.005", "0.005 (위 필기는 지워짐)")),
    {
      suffix: "mission-5", key: "sourceGrade6DecimalE4Mission5",
      pools: [["3", "0.1", "7", "5", "0.5"], ["4", "0.2", "6", "3.4", "0.5"], ["2.5", "0.15", "5", "4.2", "0.5"]],
      designs: ["maximum-original-dividend-given", "source-largest-dividend-from-remainder-and-whole-rounding", "derive-first-divisor-before-largest-dividend"], steps: [2, 5, 6],
      source: source(25, { firstDivisor: "3", tenthRemainder: "0.1", roundedWhole: "7", secondDivisor: "5" }, "조건을 만족하는 가장 큰 수를 5로 나누어 첫째 자리까지 구한 나머지", "0.3", "0.3"),
      build([divisorText, remainderText, wholeText, secondText, part], level) {
        check(/^\d+$/.test(wholeText), "반올림한 자연수는 정수여야 합니다.");
        const divisor = unit(divisorText), remainder = unit(remainderText), target = BigInt(wholeText);
        const candidates = roundedCandidates(divisor, remainder, 1, target, 0), selected = uniqueExtreme(candidates, true);
        const result = finalRemainder(selected.dividend, secondText, 1), split = splitDivisor(divisorText, part);
        const prompt = level === 0
          ? `${fmt(selected.dividend)}를 ${secondText}로 나누어 몫을 소수 첫째 자리까지 구했을 때의 나머지를 구하세요.`
          : `어떤 수를 ${level === 2 ? split.words : divisorText}로 나누어 몫을 소수 첫째 자리까지 구하면 ${remainderText}이 남습니다. 또, 몫을 반올림하여 자연수까지 나타내면 ${wholeText}이 됩니다. 어떤 수 중에서 가장 큰 수를 ${secondText}로 나누어 몫을 소수 첫째 자리까지 구했을 때의 나머지를 구하세요.`;
        const maximum = level === 0 ? "" : `반올림하여 ${wholeText}이 되는 몫은 ${decimal(target * 10n - 5n, 1)} 이상 ${decimal(target * 10n + 5n, 1)} 미만입니다. 주어진 나머지를 포함하여 되넣어 확인하면, 조건을 만족하는 첫째 자리까지의 몫은 ${candidates[0].quotient}부터 ${candidates[candidates.length - 1].quotient}까지입니다. 가장 큰 몫은 ${selected.quotient}이므로 가장 큰 어떤 수는 ${math(`${divisorText}×${selected.quotient}+${remainderText}`)}으로 계산하여 ${fmt(selected.dividend)}입니다. `;
        return { prompt, answer: result.remainderText, solution: `${level === 2 ? split.solution : ""}${maximum}${result.solution}`,
          rows: [["가장 큰 어떤 수", fmt(selected.dividend)], ["새 나눗셈의 몫", result.quotient], ["답", result.remainderText]],
          exactValues: { firstDivisor: divisorText, tenthRemainder: remainderText, roundedWhole: wholeText, secondDivisor: secondText,
            candidateEnumeration: candidateEvidence(candidates), extremeCandidateCount: 1, maximumDividend: fmt(selected.dividend),
            selectedTenths: selected.quotient, newQuotient: result.quotient, newRemainder: result.remainderText } };
      }
    },
    {
      suffix: "mission-6", key: "sourceGrade6DecimalE4Mission6",
      pools: [["2.11", "0.0186", "2.55", "0.5"], ["3.17", "0.0225", "1.84", "0.5"], ["1.83", "0.0124", "3.27", "0.5"]],
      designs: ["truncated-hundredths-quotient-given", "source-truncate-three-then-round-two-to-reconstruct", "derive-divisor-before-two-stage-quotient-inference"], steps: [2, 4, 5],
      source: source(25, { divisor: "2.11", hundredthRemainder: "0.0186", truncatedPlacesBeforeRounding: 3, roundedHundredths: "2.55" }, "둘째 자리 나머지와 셋째 자리 몫의 반올림으로 어떤 수 구하기", "5.378", "5.378 (위 필기는 지워짐)"),
      build([divisorText, remainderText, targetText, part], level) {
        const divisor = unit(divisorText), remainder = unit(remainderText), target = unit(targetText) / 10000n;
        check(unit(targetText) % 10000n === 0n, "반올림한 몫은 소수 둘째 자리까지여야 합니다.");
        check(remainder >= 0n && remainder * 100n < divisor, "둘째 자리까지 구한 나머지 범위가 잘못되었습니다.");
        const candidates = [];
        for (let ticks = 0n; ticks <= target + 1n; ticks += 1n) {
          const dividend = product(divisor, ticks, 2) + remainder;
          if (dividend <= 0n) continue;
          const third = divide(dividend, divisor, 3);
          if ((third.ticks + 5n) / 10n !== target) continue;
          const second = divide(dividend, divisor, 2);
          check(second.ticks === ticks && second.remainder === remainder, "어떤 수를 둘째 자리 조건에 되넣으면 일치해야 합니다.");
          candidates.push({ dividend, quotient: second.quotient, truncatedThousandths: third.quotient });
        }
        check(candidates.length === 1, "두 자리 조건을 모두 만족하는 어떤 수는 하나여야 합니다.");
        const selected = candidates[0], split = splitDivisor(divisorText, part), answer = fmt(selected.dividend);
        const tail = divide(remainder, divisor, 3), carry = (tail.ticks + 5n) / 10n;
        check(unit(selected.quotient) / 10000n + carry === target, "나머지에서 찾은 반올림 변화가 일치하지 않습니다.");
        const prompt = level === 0
          ? `어떤 수를 ${divisorText}로 나누어 몫을 소수 둘째 자리까지 구하면 몫은 ${selected.quotient}이고 나머지는 ${remainderText}입니다. 어떤 수를 구하세요.`
          : `어떤 수를 ${level === 2 ? split.words : divisorText}로 나누어 몫을 소수 둘째 자리까지 구했더니 나머지가 ${remainderText}이었습니다. 소수 셋째 자리까지 구한 몫을 반올림하여 소수 둘째 자리까지 나타냈더니 ${targetText}가 되었습니다. 어떤 수를 구하세요.`;
        const inference = level === 0 ? "" : `둘째 자리 뒤로 이어지는 부분은 ${math(`${remainderText}÷${divisorText}`)}입니다. 이 부분을 소수 셋째 자리까지 구하면 ${tail.quotient}입니다. 소수 셋째 자리 숫자가 ${tail.ticks}이므로 반올림할 때 둘째 자리 숫자가 ${carry === 1n ? "1 커집니다" : "그대로입니다"}. 따라서 둘째 자리까지 구한 몫은 ${math(`${targetText}-${decimal(carry, 2)}=${selected.quotient}`)}이고, 셋째 자리까지의 몫은 ${selected.truncatedThousandths}입니다. `;
        return { prompt, answer, solution: `${level === 2 ? split.solution : ""}${inference}어떤 수는 ${math(`${divisorText}×${selected.quotient}+${remainderText}`)}으로 계산하여 ${answer}입니다.`,
          rows: [["소수 둘째 자리까지의 몫", selected.quotient], ...(level === 0 ? [] : [["소수 셋째 자리까지의 몫", selected.truncatedThousandths]]), ["답", answer]],
          exactValues: { divisor: divisorText, hundredthRemainder: remainderText, roundedHundredths: targetText,
            truncatedHundredths: selected.quotient, truncatedThousandths: selected.truncatedThousandths,
            remainderQuotientThousandths: tail.quotient, roundingCarryHundredths: String(carry),
            candidateEnumeration: candidateEvidence(candidates), candidateCount: 1, dividend: answer } };
      }
    }
  ];

  for (const definition of definitions) {
    check(definition.pools.length === 3 && new Set(definition.pools.map(pool => JSON.stringify(pool))).size === 3, "세 고정 풀의 조건은 서로 달라야 합니다.");
    check(definition.steps[0] < definition.steps[1] && definition.steps[1] < definition.steps[2], "난이도별 풀이 단계 수가 늘어나야 합니다.");
    definition.sourceItemId = `6-2-u2-e4-${definition.suffix}`;
    definition.generatorKey = definition.key;
  }
  freeze(definitions);
  const byId = new Map(definitions.map(definition => [definition.sourceItemId, definition]));
  const byKey = new Map(definitions.map(definition => [definition.key, definition]));
  const resolve = type => type?.sourceItemId ? byId.get(type.sourceItemId) : byKey.get(type?.generatorKey);
  const originalKey = api.generatorKey, originalGenerate = api.generate;
  api.generatorKey = type => {
    const definition = resolve(type);
    return definition ? (type.reviewLocked ? "" : definition.key) : originalKey(type);
  };
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    const definition = resolve(type);
    if (!definition) return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
    if (type.reviewLocked) return null;
    check(Number.isSafeInteger(variant) && variant >= 0, "고정 변형 번호는 영 이상의 안전한 정수여야 합니다.");
    const offset = difficultyOffset ?? 0;
    check([-1, 0, 1].includes(offset), "난이도는 -1, 0, +1이어야 합니다.");
    const level = offset + 1, poolIndex = variant % 3, difficultyDesign = definition.designs[level];
    const item = definition.build(definition.pools[poolIndex], level), sourceItemId = definition.sourceItemId;
    return {
      prompt: item.prompt, answer: item.answer, solution: item.solution,
      answerVisual: table(item.rows.map(([label, value]) => [label, esc(value)]), "answer", `data-answer-source="${sourceItemId}" data-print-weight="compact" data-verified-pool-index="${poolIndex}" data-difficulty-design="${difficultyDesign}"`),
      sourceItemId, generator: definition.key, generationMode: "fixed-verified-pool",
      verifiedPoolIndex: poolIndex, verifiedVariantCount: 3, verifiedVariantTarget: 3,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`, variantProvenance: poolIndex === 0 && level === 1 ? "source-values" : "source-structure-variant",
      difficultyDesign, difficultyLevel: level, difficultyRank: level, difficultyOffset: offset, levelRank,
      sourceDifficultyRank: 1, reasoningSteps: definition.steps[level], sourceStepCount: definition.steps[1],
      difficultyStepDelta: definition.steps[level] - definition.steps[1],
      sourceEvidence: definition.source, sourceAnswer: definition.source.originalAnswer,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false, exactValues: freeze(item.exactValues)
    };
  };
  if (Array.isArray(api.names)) for (const { key } of definitions) if (!api.names.includes(key)) api.names.push(key);
  window.HSE_SOURCE_GRADE6_DECIMAL_E4 = freeze({ definitions,
    sourceItemIds: definitions.map(definition => definition.sourceItemId),
    excludedSourceItems: [{ sourceItemId: "6-2-u2-e4-example-4", reason: "handwriting-conflict-requires-integrator-review" }],
    registrationOnly: true, publisherAnswerVerified: false });
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("E2 도형 생성기에는 HSE_GENERATORS가 필요합니다.");
  const check = (condition, message) => { if (!condition) throw new Error(message); };
  const freeze = value => {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const rational = (numerator, denominator = 1n) => {
    check(denominator !== 0n, "0으로 나눌 수 없습니다.");
    if (denominator < 0n) { numerator = -numerator; denominator = -denominator; }
    const divisor = gcd(numerator < 0n ? -numerator : numerator, denominator);
    return { n: numerator / divisor, d: denominator / divisor };
  };
  const integer = value => rational(BigInt(value));
  const decimal = text => {
    check(/^\d+(?:\.\d+)?$/.test(String(text)), "유한 소수가 필요합니다.");
    const [whole, fraction = ""] = String(text).split(".");
    return rational(BigInt(whole + fraction), 10n ** BigInt(fraction.length));
  };
  const add = (a, b) => rational(a.n * b.d + b.n * a.d, a.d * b.d);
  const sub = (a, b) => rational(a.n * b.d - b.n * a.d, a.d * b.d);
  const mul = (a, b) => rational(a.n * b.n, a.d * b.d);
  const div = (a, b) => rational(a.n * b.d, a.d * b.n);
  const compare = (a, b) => a.n * b.d - b.n * a.d;
  const equal = (a, b) => compare(a, b) === 0n;
  const positive = (...values) => check(values.every(value => value.n > 0n), "길이와 넓이는 양수여야 합니다.");
  const fmt = value => {
    check(value.n >= 0n, "표시할 값은 음수가 아니어야 합니다.");
    let remainder = value.n % value.d, text = String(value.n / value.d), count = 0;
    if (remainder) text += ".";
    while (remainder) {
      check(count++ < 6, "표시할 답은 소수 여섯 자리 이내로 정확해야 합니다.");
      remainder *= 10n;
      text += String(remainder / value.d);
      remainder %= value.d;
    }
    return text;
  };
  const fractionText = value => `${value.n}/${value.d}`;
  const number = value => Number(value.n) / Number(value.d);
  const point = (x, y) => ({ x, y });
  const minus = (a, b) => point(sub(a.x, b.x), sub(a.y, b.y));
  const cross = (a, b) => sub(mul(a.x, b.y), mul(a.y, b.x));
  const two = integer(2), zero = integer(0);

  function intersection(a, b, c, d) {
    const ab = minus(b, a), cd = minus(d, c), determinant = cross(ab, cd);
    check(determinant.n !== 0n, "교차하는 두 선이 평행합니다.");
    const t = div(cross(minus(c, a), cd), determinant);
    const u = div(cross(minus(c, a), ab), determinant);
    check(compare(t, zero) > 0n && compare(t, integer(1)) < 0n && compare(u, zero) > 0n && compare(u, integer(1)) < 0n, "교점은 두 선분의 안쪽에 있어야 합니다.");
    return point(add(a.x, mul(t, ab.x)), add(a.y, mul(t, ab.y)));
  }
  function area(points, names) {
    let twice = zero;
    names.forEach((name, index) => {
      const a = points[name], b = points[names[(index + 1) % names.length]];
      twice = add(twice, sub(mul(a.x, b.y), mul(a.y, b.x)));
    });
    return div(rational(twice.n < 0n ? -twice.n : twice.n, twice.d), two);
  }
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const math = expression => `<span class="math-inline-expression">${esc(expression)}</span>`;
  const coord = value => Number(value.toFixed(4));
  const vector = (a, b) => ({ x: b.x - a.x, y: b.y - a.y });
  const normalized = v => {
    const length = Math.hypot(v.x, v.y);
    check(length > 0, "방향을 구할 수 없는 선분입니다.");
    return { x: v.x / length, y: v.y / length };
  };
  const normal = (a, b) => { const v = normalized(vector(a, b)); return { x: -v.y, y: v.x }; };

  function project(world, leftName, rightName, topName, bounds) {
    const left = world[leftName].x, right = world[rightName].x, height = world[topName].y;
    positive(sub(right, left), height);
    return Object.fromEntries(Object.entries(world).map(([name, p]) => [name, {
      x: bounds.left + number(div(sub(p.x, left), sub(right, left))) * (bounds.right - bounds.left),
      y: bounds.bottom - number(div(p.y, height)) * (bounds.bottom - bounds.top)
    }]));
  }
  function projectMetric(world, leftName, rightName, topName, bounds) {
    const left = world[leftName].x, bottom = world[leftName].y;
    const width = sub(world[rightName].x, left), height = sub(world[topName].y, bottom);
    positive(width, height);
    const availableWidth = integer(bounds.right - bounds.left), availableHeight = integer(bounds.bottom - bounds.top);
    const sx = div(availableWidth, width), sy = div(availableHeight, height);
    const scale = compare(sx, sy) < 0n ? sx : sy;
    const originX = add(integer(bounds.left), div(sub(availableWidth, mul(width, scale)), two));
    const originY = sub(integer(bounds.bottom), div(sub(availableHeight, mul(height, scale)), two));
    return Object.fromEntries(Object.entries(world).map(([name, p]) => [name, {
      x: number(add(originX, mul(sub(p.x, left), scale))),
      y: number(sub(originY, mul(sub(p.y, bottom), scale)))
    }]));
  }
  const line = (points, from, to, role, extra = "") => `<line data-layout-role="${role}" data-from="${from}" data-to="${to}" x1="${coord(points[from].x)}" y1="${coord(points[from].y)}" x2="${coord(points[to].x)}" y2="${coord(points[to].y)}" ${extra}/>`;
  function rightAngle(points, vertex, first, second, className) {
    const p = points[vertex], u = normalized(vector(p, points[first])), v = normalized(vector(p, points[second])), radius = 10;
    check(Math.abs(u.x * v.x + u.y * v.y) < 1e-10, "직각 표시는 실제 수직인 선에만 붙일 수 있습니다.");
    const a = { x: p.x + u.x * radius, y: p.y + u.y * radius };
    const b = { x: a.x + v.x * radius, y: a.y + v.y * radius };
    const c = { x: p.x + v.x * radius, y: p.y + v.y * radius };
    return `<path class="${className}" data-layout-role="right-angle" data-owner-id="right-angle-${vertex}" data-angle-vertex="${vertex}" data-angle-start="${first}" data-angle-end="${second}" d="M${coord(a.x)},${coord(a.y)} L${coord(b.x)},${coord(b.y)} L${coord(c.x)},${coord(c.y)}"/>`;
  }
  function outward(points, name, previous, next) {
    const u = normalized(vector(points[name], points[previous])), v = normalized(vector(points[name], points[next]));
    return normalized({ x: -u.x - v.x, y: -u.y - v.y });
  }
  const text = (value, p, attributes = "", className = "") => `<text${className ? ` class="${className}"` : ""} x="${coord(p.x)}" y="${coord(p.y)}" dominant-baseline="middle" ${attributes}>${esc(value)}</text>`;
  function pointLabel(points, name, direction, distance = 25) {
    const p = points[name], position = { x: p.x + direction.x * distance, y: p.y + direction.y * distance };
    return text(name, position, `data-label-for="${name}" data-owner-id="point-${name}" data-layout-role="point-label" data-label-normal="${coord(direction.x)},${coord(direction.y)}" data-label-distance="${distance}"`);
  }
  const modelEvidence = (world, svgPoints, polygons, segments, projection = "common-axis-affine") => freeze({
    worldPoints: Object.fromEntries(Object.entries(world).map(([name, p]) => [name, { x: fractionText(p.x), y: fractionText(p.y) }])),
    svgPoints: Object.fromEntries(Object.entries(svgPoints).map(([name, p]) => [name, { x: coord(p.x), y: coord(p.y) }])),
    polygons, segments, projection
  });
  const sourceEvidence = (mission, numbers, answer, reading) => freeze({
    sourceImage: `mission${mission}-source.png`, pdfPage: 19, printedPage: 21,
    originalNumbers: numbers, originalAnswer: answer, originalAnswerStatus: "independently-computed",
    publisherAnswerVerified: false, handwritingReading: reading,
    handwritingStatus: mission === 3 ? "ambiguous" : "legible",
    handwritingReadingConfirmed: mission !== 3, handwrittenAnswerVerified: false,
    handwritingAgreesWithCalculation: mission === 3 ? null : true,
    handwritingConflict: mission === 3 ? null : false
  });

  function mission3(data, level) {
    const [height100, large100, small100] = data;
    const height = rational(BigInt(height100), 100n), large = rational(BigInt(large100), 100n), small = rational(BigInt(small100), 100n);
    const gap = sub(large, small), ratio = div(large, small);
    positive(height, large, small, gap);
    const largeArea = div(mul(height, large), two), smallArea = div(mul(height, small), two), sumArea = add(largeArea, smallArea);
    const world = { "ㄱ": point(zero, height), "ㄴ": point(zero, zero), "ㄷ": point(large, zero), "ㄹ": point(large, height), "ㅁ": point(gap, zero) };
    const points = project(world, "ㄴ", "ㄷ", "ㄱ", { left: 100, right: 380, top: 36, bottom: 184 });
    const crossPoint = intersection(world["ㄱ"], world["ㄷ"], world["ㄹ"], world["ㅁ"]);
    const shadePoints = project({ ...world, cross: crossPoint }, "ㄴ", "ㄷ", "ㄱ", { left: 100, right: 380, top: 36, bottom: 184 });
    check(equal(area(world, ["ㄱ", "ㄴ", "ㄷ"]), largeArea) && equal(area(world, ["ㄹ", "ㅁ", "ㄷ"]), smallArea), "삼각형의 넓이와 모델이 다릅니다.");
    const segments = [["ㄱ", "ㄹ", "equal-height-guide"], ["ㄱ", "ㄴ", "large-height"], ["ㄴ", "ㄷ", "shared-baseline"], ["ㄱ", "ㄷ", "large-sloping-side"], ["ㄹ", "ㄷ", "small-height"], ["ㄹ", "ㅁ", "small-sloping-side"]];
    const labels = pointLabel(points, "ㄱ", outward(points, "ㄱ", "ㄴ", "ㄹ"))
      + pointLabel(points, "ㄴ", outward(points, "ㄴ", "ㄱ", "ㄷ"))
      + pointLabel(points, "ㄷ", outward(points, "ㄷ", "ㄴ", "ㄹ"))
      + pointLabel(points, "ㄹ", outward(points, "ㄹ", "ㄱ", "ㄷ"))
      + pointLabel(points, "ㅁ", normal(points["ㄴ"], points["ㄷ"]));
    const heightMid = { x: points["ㄱ"].x - 66, y: (points["ㄱ"].y + points["ㄴ"].y) / 2 };
    const dimensionX = points["ㄱ"].x - 28;
    const answer = `${fmt(gap)}cm`;
    const diagram = solved => `<svg class="geometry-diagram source62-overlap-triangle-bases" data-renderer="source62-e2-model" viewBox="0 0 460 270" role="img" aria-label="같은 높이의 삼각형 ㄱㄴㄷ과 ㄹㅁㄷ, 점 ㄴ·ㅁ·ㄷ 순서" data-geometry-kind="same-height-overlap-triangles" data-source-item="6-2-u2-e2-mission-3" data-phase="${solved ? "answer" : "problem"}" data-target-segment="ㄴ-ㅁ">
      <polygon class="source62-e2-source-shade" data-layout-role="source-shading" data-owner-id="triangle-union" points="${["ㄱ", "ㄴ", "ㄷ", "ㄹ", "cross"].map(name => `${coord(shadePoints[name].x)},${coord(shadePoints[name].y)}`).join(" ")}"/>
      ${segments.map(([from, to, role]) => line(points, from, to, role, role === "equal-height-guide" ? 'stroke-dasharray="5 4"' : "")).join("")}
      ${rightAngle(points, "ㄴ", "ㄱ", "ㄷ", "source62-triangle-right-angle")}${rightAngle(points, "ㄹ", "ㄱ", "ㄷ", "source62-triangle-right-angle")}${rightAngle(points, "ㄷ", "ㄹ", "ㄴ", "source62-triangle-right-angle")}
      <g data-owner-id="large-height" data-layout-role="dimension"><line class="source62-triangle-measure" x1="${dimensionX}" y1="36" x2="${dimensionX}" y2="184"/><path class="source62-triangle-measure-tick" d="M${dimensionX - 5},36h10 M${dimensionX - 5},184h10"/>${text(`${fmt(height)}cm`, heightMid, 'data-owner-id="large-height" data-layout-role="given-value"', "source62-triangle-height-label")}</g>
      ${labels}${solved ? `${line(points, "ㄴ", "ㅁ", "target-segment", 'class="source62-triangle-target"')}${text(answer, { x: (points["ㄴ"].x + points["ㅁ"].x) / 2, y: points["ㄴ"].y + 62 }, 'data-owner-id="target-segment" data-layout-role="answer-value"', "source62-triangle-answer-label")}` : ""}
    </svg>`;
    const given = level === 0 ? `선분 ㄴㄷ의 길이는 ${fmt(large)}cm입니다.` : level === 1 ? `삼각형 ㄱㄴㄷ의 넓이는 ${fmt(largeArea)}cm²입니다.` : `두 삼각형의 넓이의 합은 ${fmt(sumArea)}cm²입니다.`;
    const areaStep = level === 2 ? `작은 삼각형의 넓이는 ${math(`${fmt(sumArea)}÷${fmt(add(ratio, integer(1)))}=${fmt(smallArea)}`)}cm²입니다. 큰 삼각형의 넓이는 ${math(`${fmt(smallArea)}×${fmt(ratio)}=${fmt(largeArea)}`)}cm²입니다. ` : "";
    const baseStep = level === 0 ? "" : `ㄴㄷ의 길이는 ${math(`${fmt(largeArea)}×2÷${fmt(height)}=${fmt(large)}`)}cm입니다. `;
    return {
      prompt: `그림에서 삼각형 ㄱㄴㄷ의 넓이는 삼각형 ㄹㅁㄷ의 넓이의 ${fmt(ratio)}배입니다. ${given} 선분 ㄴㅁ의 길이는 몇 cm인가요?${diagram(false)}`,
      answer, solution: `${areaStep}${baseStep}두 삼각형의 높이가 같으므로 밑변의 비도 같습니다. ㅁㄷ은 ${math(`${fmt(large)}÷${fmt(ratio)}=${fmt(small)}`)}cm입니다. ㄴㅁ은 ${math(`${fmt(large)}-${fmt(small)}=${fmt(gap)}`)}cm입니다.`,
      answerVisual: diagram(true),
      exactValues: { height: fmt(height), ratio: fmt(ratio), largeBase: fmt(large), smallBase: fmt(small), largeArea: fmt(largeArea), smallArea: fmt(smallArea), sumArea: fmt(sumArea), targetLength: fmt(gap) },
      geometryModel: modelEvidence(world, points, [{ id: "large-triangle", vertices: ["ㄱ", "ㄴ", "ㄷ"], area: fmt(largeArea) }, { id: "small-triangle", vertices: ["ㄹ", "ㅁ", "ㄷ"], area: fmt(smallArea) }], segments),
      intersection: { x: fractionText(crossPoint.x), y: fractionText(crossPoint.y) }
    };
  }

  function mission4(data, level) {
    const [left100, right100, union100, base100] = data;
    const leftArea = rational(BigInt(left100), 100n), rightArea = rational(BigInt(right100), 100n), union = rational(BigInt(union100), 100n), base = rational(BigInt(base100), 100n);
    const sum = add(leftArea, rightArea), overlap = sub(sum, union), outside = sub(sum, mul(two, overlap));
    const height = div(mul(two, overlap), base), leftHeight = mul(height, decimal("1.5")), rightHeight = mul(height, decimal("1.3"));
    const leftBase = div(mul(two, leftArea), leftHeight), rightBase = div(mul(two, rightArea), rightHeight), sx = div(base, two);
    positive(overlap, outside, height, sub(leftBase, base), sub(rightBase, base));
    const world = {
      "ㄴ": point(sub(base, leftBase), zero), "ㅁ": point(zero, zero), "ㄷ": point(base, zero), "ㅂ": point(rightBase, zero),
      "ㄱ": point(add(base, mul(sub(sx, base), div(leftHeight, height))), leftHeight),
      "ㄹ": point(mul(sx, div(rightHeight, height)), rightHeight)
    };
    world["ㅅ"] = intersection(world["ㄱ"], world["ㄷ"], world["ㄹ"], world["ㅁ"]);
    world["ㅇ"] = point(world["ㅅ"].x, zero);
    check(equal(world["ㅅ"].x, sx) && equal(world["ㅅ"].y, height), "실제 교점이 겹친 삼각형의 꼭짓점과 다릅니다.");
    const baseline = ["ㄴ", "ㅁ", "ㅇ", "ㄷ", "ㅂ"];
    check(baseline.every((name, index) => index === 0 || compare(world[baseline[index - 1]].x, world[name].x) < 0n), "밑변은 ㄴ·ㅁ·ㅇ·ㄷ·ㅂ 순서여야 합니다.");
    check(equal(area(world, ["ㄱ", "ㄴ", "ㄷ"]), leftArea) && equal(area(world, ["ㄹ", "ㅁ", "ㅂ"]), rightArea) && equal(area(world, ["ㅅ", "ㅁ", "ㄷ"]), overlap), "원문 넓이와 실제 삼각형의 넓이비가 다릅니다.");
    const points = project(world, "ㄴ", "ㅂ", "ㄱ", { left: 40, right: 460, top: 40, bottom: 330 });
    const segments = [["ㄱ", "ㄴ", "left-outer-side"], ["ㄱ", "ㄷ", "left-crossing-side"], ["ㄴ", "ㄷ", "left-base"], ["ㄹ", "ㅁ", "right-crossing-side"], ["ㄹ", "ㅂ", "right-outer-side"], ["ㅁ", "ㅂ", "right-base"], ["ㅅ", "ㅇ", "target-height"]];
    const down = normal(points["ㄴ"], points["ㅂ"]);
    const su = normalized(vector(points["ㅅ"], points["ㄱ"])), sv = normalized(vector(points["ㅅ"], points["ㅁ"]));
    const crossLabelNormal = normalized({ x: su.x + sv.x, y: su.y + sv.y });
    const labels = pointLabel(points, "ㄱ", outward(points, "ㄱ", "ㄴ", "ㄷ"))
      + pointLabel(points, "ㄹ", outward(points, "ㄹ", "ㅁ", "ㅂ"))
      + pointLabel(points, "ㄴ", outward(points, "ㄴ", "ㄱ", "ㄷ"))
      + pointLabel(points, "ㅂ", outward(points, "ㅂ", "ㄹ", "ㅁ"))
      + ["ㅁ", "ㅇ", "ㄷ"].map(name => pointLabel(points, name, down)).join("")
      + pointLabel(points, "ㅅ", crossLabelNormal, 28);
    const answer = `${fmt(height)}cm`, bracketY = points["ㅇ"].y + 50;
    const viewportTopPadding = 16;
    const diagram = solved => `<svg class="geometry-diagram source62-overlap-height" data-renderer="source62-e2-model" viewBox="0 ${-viewportTopPadding} 500 ${460 + viewportTopPadding}" role="img" aria-label="왼쪽 꼭짓점이 더 높은 두 삼각형의 실제 교점 ㅅ, 겹친 삼각형 ㅅㅁㄷ과 높이 ㅅㅇ" data-geometry-kind="two-overlapping-triangles-height" data-source-item="6-2-u2-e2-mission-4" data-phase="${solved ? "answer" : "problem"}" data-target-segment="ㅅ-ㅇ">
      <polygon class="source62-overlap-region" data-layout-role="overlap-region" data-owner-id="triangle-ㅅㅁㄷ" points="${["ㅅ", "ㅁ", "ㄷ"].map(name => `${coord(points[name].x)},${coord(points[name].y)}`).join(" ")}"/>
      ${segments.map(([from, to, role]) => line(points, from, to, role, role === "target-height" ? 'stroke-dasharray="5 4"' : "")).join("")}
      
      ${rightAngle(points, "ㅇ", "ㅅ", "ㄷ", "source62-overlap-right-angle")}${labels}
      <path class="source62-overlap-bracket" data-layout-role="dimension" data-owner-id="segment-ㅁㄷ" d="M${coord(points["ㅁ"].x)},${bracketY - 14} Q${coord((points["ㅁ"].x + points["ㄷ"].x) / 2)},${bracketY + 14} ${coord(points["ㄷ"].x)},${bracketY - 14}" style="fill:none;stroke:#222;stroke-width:1;stroke-dasharray:4 3"/>
      ${text(`${fmt(base)}cm`, { x: points["ㅇ"].x, y: bracketY + 25 }, 'data-owner-id="segment-ㅁㄷ" data-layout-role="given-value"', "source62-overlap-base-label")}
      ${solved ? text(`ㅅㅇ = ${answer}`, { x: points["ㅇ"].x, y: bracketY + 64 }, 'data-owner-id="target-height" data-layout-role="answer-value"', "source62-overlap-result") : ""}
    </svg>`;
    const given = level === 0 ? `겹친 부분의 넓이는 ${fmt(overlap)}cm²입니다.` : level === 1 ? `삼각형 ㄱㄴㄷ의 넓이는 ${fmt(leftArea)}cm², 삼각형 ㄹㅁㅂ의 넓이는 ${fmt(rightArea)}cm²이고 전체 넓이는 ${fmt(union)}cm²입니다.` : `두 삼각형의 넓이의 합은 ${fmt(sum)}cm²이고 겹치지 않은 두 부분의 넓이의 합은 ${fmt(outside)}cm²입니다.`;
    const areaStep = level === 0 ? "" : level === 1 ? `겹친 넓이는 ${math(`${fmt(leftArea)}+${fmt(rightArea)}-${fmt(union)}=${fmt(overlap)}`)}cm²입니다. ` : `두 넓이의 합에서 겹치지 않은 넓이를 빼면 겹친 넓이가 두 번 남습니다. 겹친 넓이는 ${math(`(${fmt(sum)}-${fmt(outside)})÷2=${fmt(overlap)}`)}cm²입니다. `;
    return { prompt: `그림과 같이 두 삼각형을 겹쳐 놓았습니다. ${given} 선분 ㅅㅇ의 길이는 몇 cm인가요?${diagram(false)}`,
      answer, solution: `${areaStep}겹친 삼각형의 밑변 ㅁㄷ은 ${fmt(base)}cm이므로 높이 ㅅㅇ은 ${math(`${fmt(overlap)}×2÷${fmt(base)}=${fmt(height)}`)}cm입니다.`, answerVisual: diagram(true),
      exactValues: { leftArea: fmt(leftArea), rightArea: fmt(rightArea), unionArea: fmt(union), sumArea: fmt(sum), nonoverlapArea: fmt(outside), overlapArea: fmt(overlap), overlapBase: fmt(base), targetHeight: fmt(height) },
      geometryModel: modelEvidence(world, points, [{ id: "left-triangle", vertices: ["ㄱ", "ㄴ", "ㄷ"], area: fmt(leftArea) }, { id: "right-triangle", vertices: ["ㄹ", "ㅁ", "ㅂ"], area: fmt(rightArea) }, { id: "overlap-triangle", vertices: ["ㅅ", "ㅁ", "ㄷ"], area: fmt(overlap) }], segments)
    };
  }

  function mission6(data, level) {
    const [top100, left100, right100, bottomHeightText] = data;
    const topRight = rational(BigInt(top100), 100n), bottomLeft = rational(BigInt(left100), 100n), bottomRight = rational(BigInt(right100), 100n), bottomHeight = decimal(bottomHeightText);
    positive(topRight, bottomLeft, bottomRight, bottomHeight);
    const leftWidth = div(bottomLeft, bottomHeight), rightWidth = div(bottomRight, bottomHeight), topHeight = div(topRight, rightWidth);
    const topLeft = mul(leftWidth, topHeight), totalWidth = add(leftWidth, rightWidth), totalHeight = add(topHeight, bottomHeight), bottomTotal = add(bottomLeft, bottomRight);
    const world = {
      TL: point(zero, totalHeight), TC: point(leftWidth, totalHeight), TR: point(totalWidth, totalHeight),
      ML: point(zero, bottomHeight), C: point(leftWidth, bottomHeight), MR: point(totalWidth, bottomHeight),
      BL: point(zero, zero), BC: point(leftWidth, zero), BR: point(totalWidth, zero)
    };
    const regionData = [
      { id: "top-left", names: ["TL", "TC", "C", "ML"], value: topLeft },
      { id: "top-right", names: ["TC", "TR", "MR", "C"], value: topRight },
      { id: "bottom-left", names: ["ML", "C", "BC", "BL"], value: bottomLeft },
      { id: "bottom-right", names: ["C", "MR", "BR", "BC"], value: bottomRight }
    ];
    check(regionData.every(region => equal(area(world, region.names), region.value)), "네 직사각형의 실제 넓이와 조건이 다릅니다.");
    const points = projectMetric(world, "BL", "BR", "TL", { left: 28, right: 472, top: 30, bottom: 320 });
    const segments = [["TL", "TR", "top-edge"], ["TR", "BR", "right-edge"], ["BR", "BL", "bottom-edge"], ["BL", "TL", "left-edge"], ["TC", "BC", "column-divider"], ["ML", "MR", "row-divider"]];
    const answer = `${fmt(topLeft)}cm²`;
    const diagram = solved => {
      const labels = regionData.map(region => {
        const vertices = region.names.map(name => points[name]);
        const center = { x: vertices.reduce((sum, p) => sum + p.x, 0) / 4, y: vertices.reduce((sum, p) => sum + p.y, 0) / 4 };
        const target = region.id === "top-left", hidden = !solved && level === 2 && region.id === "bottom-right";
        const value = !solved && target ? "㉠" : hidden ? "□" : fmt(region.value);
        check(Math.max(...vertices.map(p => p.x)) - Math.min(...vertices.map(p => p.x)) >= 100, "숫자와 넓이 단위를 한 줄로 읽을 수 있는 칸이 필요합니다.");
        return `<text class="source62-four-rect-label${target ? " is-target" : ""}" x="${coord(center.x)}" y="${coord(center.y)}" dominant-baseline="middle" data-owner-id="${region.id}" data-layout-role="${!solved && (target || hidden) ? "unknown-area" : solved && (target || level === 2 && region.id === "bottom-right") ? "answer-value" : "given-area"}">${esc(value)}<tspan class="source62-four-rect-unit" dx="3">cm²</tspan></text>`;
      }).join("");
      return `<svg class="geometry-diagram source62-four-rect" data-renderer="source62-e2-model" viewBox="0 0 500 350" role="img" aria-label="같은 행과 열의 경계가 이어진 네 직사각형" data-source-item="6-2-u2-e2-mission-6" data-phase="${solved ? "answer" : "problem"}" data-geometry-kind="four-adjacent-rectangles">
        <rect class="source62-four-rect-outline" data-owner-id="outer-rectangle" data-layout-role="outline" x="${coord(points.TL.x)}" y="${coord(points.TL.y)}" width="${coord(coord(points.TR.x) - coord(points.TL.x))}" height="${coord(coord(points.BL.y) - coord(points.TL.y))}"/>
        ${line(points, "TC", "BC", "column-divider", 'class="source62-four-rect-divider"')}${line(points, "ML", "MR", "row-divider", 'class="source62-four-rect-divider"')}${labels}
      </svg>`;
    };
    const condition = level === 0 ? ` 왼쪽 직사각형들의 너비는 ${fmt(leftWidth)}cm이고, 오른쪽 직사각형들의 너비는 ${fmt(rightWidth)}cm입니다.` : level === 2 ? ` 아랫줄 두 직사각형의 넓이의 합은 ${fmt(bottomTotal)}cm²입니다.` : "";
    const reconstruction = level === 2 ? `오른쪽 아래 넓이는 ${math(`${fmt(bottomTotal)}-${fmt(bottomLeft)}=${fmt(bottomRight)}`)}cm²입니다. ` : "";
    const relation = level === 0 ? "" : `아랫줄의 높이가 같으므로 왼쪽과 오른쪽 너비의 비는 ${fmt(bottomLeft)}:${fmt(bottomRight)}입니다. 윗줄도 같은 너비의 비를 가집니다. `;
    const calculation = level === 0 ? `${fmt(topRight)}×${fmt(leftWidth)}÷${fmt(rightWidth)}=${fmt(topLeft)}` : `${fmt(topRight)}×${fmt(bottomLeft)}÷${fmt(bottomRight)}=${fmt(topLeft)}`;
    return { prompt: `그림과 같이 4개의 직사각형을 이어 붙였습니다.${condition} ㉠에 알맞은 넓이를 구하세요.${diagram(false)}`,
      answer, solution: `${reconstruction}${relation}㉠의 넓이는 ${math(calculation)}cm²입니다.`, answerVisual: diagram(true),
      exactValues: { topRightArea: fmt(topRight), bottomLeftArea: fmt(bottomLeft), bottomRightArea: fmt(bottomRight), bottomTotalArea: fmt(bottomTotal), targetArea: fmt(topLeft), leftWidth: fmt(leftWidth), rightWidth: fmt(rightWidth), bottomHeight: fmt(bottomHeight), hiddenBottomRight: level === 2 },
      geometryModel: modelEvidence(world, points, regionData.map(region => ({ id: region.id, vertices: region.names, area: fmt(region.value) })), segments, "equal-metric")
    };
  }

  const definitions = freeze([
    { sourceItemId: "6-2-u2-e2-mission-3", key: "sourceGrade6SecondDecimalDivisionE2Mission3", build: mission3,
      pools: [[390, 480, 384], [420, 600, 500], [480, 750, 600]],
      designs: ["large-base-given", "source-large-area", "sum-of-triangle-areas"], steps: [2, 3, 5],
      source: sourceEvidence(3, { heightCm: "3.9", largeAreaCm2: "9.36", areaRatio: "1.25" }, "0.96cm", "분수에 취소선과 덧쓰기가 있어 최종 답은 판독 불가") },
    { sourceItemId: "6-2-u2-e2-mission-4", key: "sourceGrade6SecondDecimalDivisionE2Mission4", build: mission4,
      pools: [[4680, 3030, 5970, 320], [5640, 4260, 8040, 310], [6120, 3960, 7830, 360]],
      designs: ["overlap-area-given", "source-two-areas-and-union", "area-sum-and-nonoverlap-sum"], steps: [1, 2, 3],
      source: sourceEvidence(4, { leftAreaCm2: "46.8", rightAreaCm2: "30.3", unionAreaCm2: "59.7", overlapBaseCm: "3.2" }, "10.875cm", "10.875") },
    { sourceItemId: "6-2-u2-e2-mission-6", key: "sourceGrade6SecondDecimalDivisionE2Mission6", build: mission6,
      pools: [[600, 925, 555, "2.5"], [480, 720, 600, "2.4"], [735, 1260, 525, "2.5"]],
      designs: ["three-areas-and-column-widths", "source-three-rectangle-areas", "bottom-row-total-with-hidden-bottom-right"], steps: [1, 2, 3],
      source: sourceEvidence(6, { topRightCm2: "6", bottomLeftCm2: "9.25", bottomRightCm2: "5.55" }, "10cm²", "10") }
  ]);
  const byId = new Map(definitions.map(definition => [definition.sourceItemId, definition]));
  const byKey = new Map(definitions.map(definition => [definition.key, definition]));
  const resolve = type => type?.sourceItemId ? byId.get(type.sourceItemId) : byKey.get(type?.generatorKey);
  const originalKey = api.generatorKey, originalGenerate = api.generate;
  api.generatorKey = type => {
    const definition = resolve(type);
    return definition ? type.reviewLocked ? "" : definition.key : originalKey(type);
  };
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    const definition = resolve(type);
    if (!definition) return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
    if (type.reviewLocked) return null;
    check(Number.isSafeInteger(variant) && variant >= 0, "고정 변형 번호는 영 이상의 안전한 정수여야 합니다.");
    const offset = difficultyOffset ?? 0;
    check([-1, 0, 1].includes(offset), "난이도는 -1, 0, +1이어야 합니다.");
    const level = offset + 1, poolIndex = variant % 3, item = definition.build(definition.pools[poolIndex], level);
    const sourceItemId = definition.sourceItemId, difficultyDesign = definition.designs[level];
    return { ...item,
      solution: `<span data-renderer="source62-e2-model">${item.solution}</span>`,
      answerVisual: `<div data-renderer="source62-e2-model" data-answer-source="${sourceItemId}" data-print-weight="compact">${item.answerVisual}</div>`,
      sourceItemId, generator: definition.key, generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex,
      verifiedVariantCount: 3, verifiedVariantTarget: 3, verifiedVariantId: `${sourceItemId}:v${poolIndex}`,
      variantProvenance: poolIndex === 0 && level === 1 ? "source-values" : "source-structure-variant",
      difficultyDesign, difficultyLevel: level, difficultyRank: level, difficultyOffset: offset, levelRank,
      sourceDifficultyRank: 1, reasoningSteps: definition.steps[level], sourceStepCount: definition.steps[1], difficultyStepDelta: definition.steps[level] - definition.steps[1],
      exactValues: freeze(item.exactValues), sourceEvidence: definition.source, sourceAnswer: definition.source.originalAnswer,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false
    };
  };
  if (Array.isArray(api.names)) for (const { key } of definitions) if (!api.names.includes(key)) api.names.push(key);
  const publicApi = freeze({ definitions, registrationOnly: true, renderer: "source62-e2-model" });
  window.HSE_SOURCE_GRADE6_E2_GEOMETRY = publicApi;
  if (typeof module !== "undefined") module.exports = publicApi;
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("높이표 생성기에는 HSE_GENERATORS가 필요합니다.");
  const check = (value, message) => { if (!value) throw new Error(message); };
  const freeze = value => {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };
  const esc = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const expression = value => `<span class="math-inline-expression">${value}</span>`;
  const areaText = value => expression(`${value}cm²`);
  function validate(h) {
    check(Array.isArray(h) && h.length >= 2 && h.length <= 6, "높이표의 행 수가 올바르지 않습니다.");
    check(h.every(row => Array.isArray(row) && row.length === h[0].length && row.length >= 2 && row.length <= 6 && row.every(n => Number.isSafeInteger(n) && n >= 0 && n <= 6)), "높이표의 칸과 높이가 올바르지 않습니다.");
    check(h.flat().some(Boolean), "쌓기나무가 필요합니다.");
  }
  const total = h => h.flat().reduce((s, n) => s + n, 0);
  function views(h) {
    validate(h);
    // Row indices increase toward the front, opposite the world y axis.
    const front = h[0].map((_, x) => Math.max(...h.map(row => row[x])));
    const left = h.map(row => Math.max(...row));
    return { front, back: [...front].reverse(), left, right: [...left].reverse() };
  }
  function exposed(h, bottom = false) {
    validate(h);
    const at = (y, x) => h[y]?.[x] || 0;
    const front = h[0].map(() => 0), back = [...front];
    const left = h.map(() => 0), right = [...left];
    let top = 0;
    h.forEach((row, y) => row.forEach((v, x) => {
      if (v) top++;
      front[x] += Math.max(v - at(y + 1, x), 0);
      back[x] += Math.max(v - at(y - 1, x), 0);
      left[y] += Math.max(v - at(y, x - 1), 0);
      right[y] += Math.max(v - at(y, x + 1), 0);
    }));
    return { top, bottom: bottom ? top : 0, front, back, left, right,
      area: top * (bottom ? 2 : 1) + [...front, ...back, ...left, ...right].reduce((s, n) => s + n, 0) };
  }
  const svg = (id, phase, body, w, height, label) => `<svg class="geometry-diagram source62-height" data-renderer="source62-height-views" data-source-item="${id}" data-phase="${phase}" width="${w}" height="${height}" viewBox="0 0 ${w} ${height}" role="img" aria-label="${esc(label)}">${body}</svg>`;
  const text = (x, y, value, owner, extra = "") => `<text x="${x}" y="${y}" dominant-baseline="middle" data-owner-id="${owner}" ${extra}>${esc(value)}</text>`;
  const badgeSvg = (cx, cy, t) => { const w = Math.max(26, t.length * 15 + 14); return `<rect class="height-badge" x="${cx - w / 2}" y="${cy - 11}" width="${w}" height="22" rx="11"/><text class="height-badge-text" x="${cx}" y="${cy + 1}" dominant-baseline="middle">${esc(t)}</text>`; };
  function heightChart(h, id, phase, hidden = null, directions = false, sourceStyle = false) {
    const c = 32, cols = h[0].length, rows = h.length, left = directions ? 68 : 20, top = directions ? 40 : 20;
    const width = left * 2 + cols * c, height = top * 2 + rows * c;
    const isHidden = (y, x) => hidden && (Array.isArray(hidden[0]) ? hidden : [hidden]).some(([hy,hx]) => hy === y && hx === x);
    const cells = h.map((row, y) => row.map((v, x) => v ? `<rect data-owner-id="cell-${y}-${x}" x="${left + x * c}" y="${top + y * c}" width="${c}" height="${c}" class="height-cell${sourceStyle && isHidden(y,x) ? " height-blank" : ""}"/>${sourceStyle && isHidden(y,x) ? "" : text(left + (x + .5) * c, top + (y + .5) * c, isHidden(y,x) ? "□" : v, `cell-${y}-${x}`)}` : "").join("")).join("");
    const lines = Array.from({ length: cols + 1 }, (_, x) => `<line class="height-grid" x1="${left + x * c}" y1="${top}" x2="${left + x * c}" y2="${top + rows * c}"/>`).join("") + Array.from({ length: rows + 1 }, (_, y) => `<line class="height-grid" x1="${left}" y1="${top + y * c}" x2="${left + cols * c}" y2="${top + y * c}"/>`).join("");
    const labels = directions ? `${text(width / 2, 18, "뒤쪽", "back")}${text(width / 2, height - 18, "앞쪽", "front")}${text(31, height / 2, "왼쪽", "left")}${text(width - 31, height / 2, "오른쪽", "right")}` : "";
    const frame = sourceStyle ? `<rect class="height-frame" x="1" y="1" width="${width - 2}" height="${height - 2}" rx="8"/>` : "";
    return svg(id, phase, frame + cells + lines + labels, width, height, directions ? "앞쪽이 아래에 표시된 바닥 칸별 높이표" : "칸마다 쌓인 쌓기나무 수를 적은 위에서 본 그림");
  }
  function profile(values, label, id, phase, empty = false, rows = null, columns = values.length, badgeLabel = null) {
    const c = 27, n = rows || Math.max(...values), left = 18 + (columns - values.length) * c / 2, top = 14, width = columns * c + 36, height = n * c + 54;
    const cells = empty ? "" : values.map((v, x) => Array.from({ length: v }, (_, z) => `<rect class="height-answer-cell" data-owner-id="${label}-${x}-${z}" x="${left + x * c}" y="${top + (n - z - 1) * c}" width="${c}" height="${c}"/>`).join("")).join("");
    const lines = Array.from({ length: values.length + 1 }, (_, x) => `<line class="height-grid" x1="${left + x * c}" y1="${top}" x2="${left + x * c}" y2="${top + n * c}"/>`).join("") + Array.from({ length: n + 1 }, (_, y) => `<line class="height-grid" x1="${left}" y1="${top + y * c}" x2="${left + values.length * c}" y2="${top + y * c}"/>`).join("");
    return svg(id, phase, cells + lines + (badgeLabel ? badgeSvg(width / 2, height - 16, badgeLabel) : text(width / 2, height - 18, label, label)), width, height, `${label} 모양을 그리는 격자`);
  }
  function rightShape(values, id) {
    const c = 27, n = Math.max(...values), left = 12, top = 8, width = values.length * c + 24, height = n * c + 46;
    const cells = values.map((v, x) => Array.from({ length: v }, (_, z) => `<rect class="height-answer-cell height-footprint-cell" data-owner-id="오른쪽-${x}-${z}" x="${left + x * c}" y="${top + (n - z - 1) * c}" width="${c}" height="${c}"/>`).join("")).join("");
    const cx = width / 2;
    return svg(id, "problem", cells + text(cx - 26, height - 16, "오른쪽", "오른쪽") + badgeSvg(cx + 30, height - 16, "옆"), width, height, "오른쪽 옆에서 본 모양");
  }
  const group = body => `<div class="source62-height-panels">${body}</div>`;
  function footprint(h, id, givenRow = null) {
    const c = 27, left = 12, top = 8, width = h[0].length * c + 24, height = h.length * c + 46;
    const cells = h.map((row,y) => row.map((v,x) => v ? `<rect class="height-answer-cell height-footprint-cell" data-owner-id="floor-${y}-${x}" x="${left+x*c}" y="${top+y*c}" width="${c}" height="${c}"/>${y === givenRow ? text(left+(x+.5)*c,top+(y+.5)*c,v,`given-${y}-${x}`) : ""}` : "").join("")).join("");
    return svg(id,"problem",cells+badgeSvg(left+h[0].length*c/2,height-16,"위"),width,height,"위에서 본 쌓기나무의 바닥 모양");
  }
  const sum = values => values.reduce((s, n) => s + n, 0);
  // Book p.32 예제 1-3 answer is the number only; no added face drawings, just the direction-by-direction sum as text.
  function areaAnswer(f, id) {
    const parts = [f.top, ...[f.front, f.back, f.left, f.right].map(sum)];
    return `<p class="source62-height source62-face-sum" data-source-item="${id}" data-phase="answer">윗면, 앞쪽, 뒤쪽, 왼쪽, 오른쪽을 향한 면의 넓이를 더하면 ${expression(`${parts.join("+")}=${f.area}cm²`)}입니다.</p>`;
  }
  const id1 = "6-2-u3-e1-exploration", id2 = "6-2-u3-e1-example-3", id3 = "6-2-u3-e1-mission-2", id4 = "6-2-u3-e1-mission-4";
  const definitions = freeze([
    { sourceItemId: id1, key: "sourceGrade6SecondSpaceE1HeightViews", kind: "four-views", steps: [2, 4, 5],
      pools: [
        [[0,0,0,0,0,0],[0,0,1,0,0,0],[0,2,3,4,1,0],[1,1,2,2,0,0],[0,0,0,1,0,0],[0,0,0,0,0,0]],
        [[0,1,0,0],[2,3,4,0],[1,2,1,2],[0,0,1,0]],
        [[0,0,1,0],[1,4,3,2],[0,2,2,1],[0,0,1,0]]
      ] },
    { sourceItemId: id2, key: "sourceGrade6SecondSpaceE1ExposedArea", kind: "surface-without-bottom", steps: [1, 3, 4],
      pools: [[[1,3,3],[2,1,2]], [[2,4,2],[1,2,3]], [[3,2,4],[1,3,2]]] },
    { sourceItemId: id3, key: "sourceGrade6SecondSpaceE1Mission2", kind: "front-from-top-right-total", steps: [2,4,5],
      pools: [
        [[1,1,0,0],[3,3,3,0],[0,2,0,0],[0,1,1,1]],
        [[2,2,0,0],[1,1,1,0],[0,3,3,0],[0,0,1,1]],
        [[0,1,1,0],[2,2,2,0],[0,0,3,0],[0,1,1,1]]
      ] },
    { sourceItemId: id4, key: "sourceGrade6SecondSpaceE1Mission4", kind: "two-heights-from-surface", steps: [2,4,5],
      pools: [[[1,3,2],[1,2,2]], [[1,4,2],[1,2,2]], [[1,5,2],[1,2,2]]] }
  ]);
  function build(definition, pool, level) {
    const h = definition.pools[pool].map(row => [...row]);
    validate(h);
    const id = definition.sourceItemId;
    if (definition.kind === "front-from-top-right-total") {
      const v = views(h), count = total(h), floorCount = h.flat().filter(Boolean).length;
      const rowMaxima = h.map(row=>row.filter(Boolean).length > 1 ? Math.max(...row) : 0);
      const givenRow = level === 0 ? rowMaxima.indexOf(Math.max(...rowMaxima)) : null;
      const countCondition = level === 2 ? `위 그림처럼 바닥에 한 층을 놓은 다음 그 위에 ${count-floorCount}개를 더 쌓았습니다.` : `사용한 쌓기나무는 모두 ${count}개입니다.`;
      const scaffold = givenRow === null ? "" : " 위 그림에 적힌 수는 그 칸에 쌓은 쌓기나무의 개수입니다.";
      const heights = h.map(row=>Math.max(...row));
      const terms = h.map((row,y)=>`${row.filter(Boolean).length}×${heights[y]}`).join("+");
      const lead = level === 1 ? `위와 옆에서 본 모양이 각각 다음 그림과 같이 되도록 쌓기나무를 쌓았습니다. 사용한 쌓기나무가 ${count}개일 때, 쌓은 모양의 앞에서 본 모양을 그리세요.` : `위와 옆에서 본 모양이 각각 다음 그림과 같이 되도록 쌓기나무를 쌓았습니다. ${countCondition}${scaffold} 쌓은 모양의 앞에서 본 모양을 그리세요.`;
      const pad = a => [...a, ...Array(Math.max(0, 5 - a.length)).fill(0)];
      return { prompt: `${lead}${group(footprint(h,id,givenRow)+rightShape(v.right,id))}${profile(pad(Array(v.front.length).fill(0)),"앞",id,"problem",true,5,5,"앞")}`,
        answer: "그림 참조", answerVisual: profile(pad(v.front),"앞",id,"answer",false,5,5,"앞"),
        solution: `${level === 2 ? `바닥 한 층의 ${floorCount}개에 더 쌓은 ${count-floorCount}개를 더하면 모두 ${count}개입니다. ` : ""}위에서 본 각 줄의 칸을 오른쪽 모양의 높이까지 채우면 ${expression(`${terms}=${count}`)}개입니다. 실제 사용한 수와 같으므로 모든 칸이 그 높이까지 차 있습니다. 각 세로줄에서 가장 높은 칸을 앞모양에 나타냅니다.`,
        model: { heights:h, total:count, views:v, givenRow }, design: ["given-height-row", "source-top-right-total", "floor-count-and-added-cubes"][level] };
    }
    if (definition.kind === "two-heights-from-surface") {
      const f = exposed(h,true), unknowns = [[0,1],[1,0]], unitArea = level === 2 ? 4 : 1, target = f.area * unitArea;
      const scaffold = level === 0 ? ` 아래쪽 □에 들어갈 수는 ${h[1][0]}입니다.` : "";
      const baseCount = "위쪽 □가 1 또는 2이고 아래쪽 □가 1이면 윗면 6개, 밑면 6개, 옆면 18개로 모두 30개입니다. 아래쪽 □를 2로 바꾸면 옆면은 20개가 되어 모두 32개입니다. 두 □는 서로 이웃하지 않습니다. 높이가 2를 넘으면 윗면과 밑면의 개수는 같고, 한 층 높아질 때마다 옆면이 4개씩 늘어납니다. ";
      const lowerStep = level === 0 ? "아래쪽 □는 주어진 대로 1입니다. " : `아래쪽 □가 2 이상이면 면의 개수는 32에서 4씩 늘어난 값만 가능합니다. ${f.area}는 4로 나누면 2가 남으므로 아래쪽 □는 1입니다. `;
      return { prompt: `${level === 2 ? "쌓기나무의 한 모서리의 길이는 2cm입니다." : `쌓기나무의 한 면의 넓이는 ${areaText(1)}입니다.`} 그림은 완성된 모양을 위에서 본 그림이며, □ 안의 수는 그곳에 쌓아 올릴 쌓기나무의 개수입니다. 완성된 모양에서 보이는 면의 넓이가 ${areaText(target)}가 되도록 □ 안에 알맞은 수의 합을 구하세요. 단, 바닥에 닿은 면도 보이는 면으로 생각합니다.${scaffold}${heightChart(h,id,"problem",unknowns,false,true)}`,
        answer: String(h[0][1]+h[1][0]), answerVisual: heightChart(h,id,"answer"),
        solution: `${level === 2 ? `한 면의 넓이는 ${expression("2×2=4cm²")}이므로 겉에 드러난 면은 ${expression(`${target}÷4=${f.area}`)}개입니다. ` : ""}${baseCount}${lowerStep}위쪽 □는 ${expression(`(${f.area}-30)÷4+2=${h[0][1]}`)}입니다. 두 수의 합은 ${expression(`${h[0][1]}+1=${h[0][1]+1}`)}입니다.`,
        model: {heights:h, target, unitArea, includeBottom:true, unknowns}, design: ["one-height-given", "source-bottom-included-surface", "edge-to-face-area-and-height"][level] };
    }
    let hidden = null;
    if (level === 2) {
      const maximum = Math.max(...h.flat());
      h.forEach((row, y) => row.forEach((v, x) => { if (!hidden && v === maximum) hidden = [y, x]; }));
    }
    const missingCondition = hidden ? ` 사용한 쌓기나무는 모두 ${total(h)}개입니다.` : "";
    const hiddenStep = hidden ? `□에 쌓인 수는 전체 ${total(h)}개에서 나머지 칸의 ${total(h) - h[hidden[0]][hidden[1]]}개를 빼면 ${h[hidden[0]][hidden[1]]}개입니다. ` : "";
    if (definition.kind === "four-views") {
      const v = views(h), names = { front: "앞쪽", back: "뒤쪽", left: "왼쪽", right: "오른쪽" };
      // 2026-11-25: 쉬움 난이도에서 앞쪽 모양을 미리 칠해 두던 것(원문에 없는 정답 일부)을 빼고, 네 칸 모두 빈칸으로 둔다.
      const known = null;
      const grids = Object.entries(v).map(([direction, values]) => profile(values, names[direction], id, "problem", direction !== known, Math.max(...h.flat()))).join("");
      const answer = "그림 참조";
      return { prompt: `그림의 수는 각 칸에 쌓은 쌓기나무의 개수입니다.${missingCondition} 앞쪽, 뒤쪽, 왼쪽, 오른쪽에서 본 모양을 각각 그리세요.${heightChart(h, id, "problem", hidden, true)}${group(grids)}`,
        answer, solution: `${hiddenStep}같은 방향으로 겹치는 칸 중 가장 높은 칸까지 보입니다. 뒤쪽은 앞쪽의 좌우가 바뀌고, 오른쪽은 왼쪽의 좌우가 바뀝니다.`,
        answerVisual: group(Object.entries(v).map(([direction, values]) => profile(values, names[direction], id, "answer")).join("")),
        model: { heights: h, hidden, total: total(h), views: v }, design: ["front-view-scaffold", "source-four-directions", "missing-height-and-four-directions"][level] };
    }
    const f = exposed(h), sides = f.area - f.top;
    const hint = level === 0 ? ` 보이는 옆면의 넓이의 합은 ${areaText(sides)}입니다.` : "";
    return { prompt: `한 모서리가 1cm인 쌓기나무를 그림과 같이 쌓았습니다. 수는 각 칸에 쌓은 쌓기나무의 개수입니다.${missingCondition}${hint} 밑면을 제외하고 겉에 드러난 면의 넓이를 구하세요.${heightChart(h, id, "problem", hidden)}`,
      answer: `${f.area}cm²`, solution: `${hiddenStep}윗면은 ${areaText(f.top)}입니다. 앞쪽, 뒤쪽, 왼쪽, 오른쪽을 향한 면은 각각 ${[f.front,f.back,f.left,f.right].map(v=>areaText(sum(v))).join(", ")}입니다. 모두 더하면 ${expression(`${[f.top,f.front,f.back,f.left,f.right].map(v=>Array.isArray(v)?sum(v):v).join("+")}=${f.area}cm²`)}입니다. 밑면은 더하지 않습니다.`,
      answerVisual: areaAnswer(f, id), model: { heights: h, hidden, total: total(h), faces: f }, design: ["side-area-given", "source-bottom-excluded", "missing-height-and-exposed-area"][level] };
  }
  const previousKey = api.generatorKey, previousGenerate = api.generate;
  const resolve = type => definitions.find(d => type?.sourceItemId === d.sourceItemId || type?.generatorKey === d.key);
  api.generatorKey = type => { const d = resolve(type); return d ? type.reviewLocked ? "" : d.key : previousKey(type); };
  api.generate = (type, rank, offset, seed, variant = 0) => {
    const d = resolve(type);
    if (!d) return previousGenerate(type, rank, offset, seed, variant);
    if (type.reviewLocked) return null;
    check(Number.isSafeInteger(variant) && variant >= 0, "고정 변형 번호는 영 이상의 안전한 정수여야 합니다.");
    offset ??= 0;
    check([-1,0,1].includes(offset), "난이도는 -1, 0, +1이어야 합니다.");
    const level = offset + 1, pool = variant % 3, item = build(d, pool, level);
    return { ...item, sourceItemId: d.sourceItemId, generator: d.key,
      answerVisual: `<div data-answer-source="${d.sourceItemId}" data-print-weight="compact">${item.answerVisual}</div>`,
      generationMode: "fixed-verified-pool", verifiedVariantCount: 3, verifiedVariantTarget: 3, verifiedPoolIndex: pool,
      verifiedVariantId: `${d.sourceItemId}:v${pool}`, variantProvenance: pool === 0 && level === 1 ? "source-values" : "source-structure-variant",
      difficultyLevel: level, difficultyRank: level, difficultyOffset: offset, levelRank: rank, sourceDifficultyRank: 1,
      difficultyDesign: item.design, reasoningSteps: d.steps[level], sourceStepCount: d.steps[1], difficultyStepDelta: d.steps[level] - d.steps[1],
      publisherAnswerVerified: false, handwrittenAnswerVerified: false, model: freeze(item.model) };
  };
  for (const d of definitions) if (!api.names.includes(d.key)) api.names.push(d.key);
  window.HSE_SOURCE_GRADE6_HEIGHT_VIEWS = freeze({ definitions, views, exposed, registrationOnly: true });
  if (typeof module !== "undefined") module.exports = window.HSE_SOURCE_GRADE6_HEIGHT_VIEWS;
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const freeze = value => {
    if (value && typeof value === "object") { Object.values(value).forEach(freeze); Object.freeze(value); }
    return value;
  };
  const definitions = [
    { sourceItemId: "6-2-u3-e1-example-4", sourcePage: 30, printedPage: 32,
      countGiven: true, releaseStatus: "locked", publisherAnswerVerified: false,
      pools: [
        { heights: [[3,0,0],[1,1,2],[0,1,0]], top: [[1,0,0],[1,1,1],[0,1,0]], front: [3,1,2], right: [1,2,3], total: 8 },
        { heights: [[3,0,0],[1,2,1],[0,1,0]], top: [[1,0,0],[1,1,1],[0,1,0]], front: [3,2,1], right: [1,2,3], total: 8 },
        { heights: [[2,0,0],[2,2,3],[0,2,0]], top: [[1,0,0],[1,1,1],[0,1,0]], front: [2,2,3], right: [2,3,2], total: 11 }
      ] },
    { sourceItemId: "6-2-u3-e1-mission-3", sourcePage: 31, printedPage: 33,
      countGiven: false, releaseStatus: "locked", publisherAnswerVerified: false,
      pools: [
        { heights: [[3,2],[2,0],[1,0]], top: [[1,1],[1,0],[1,0]], front: [3,2], right: [1,2,3] },
        { heights: [[4,2],[1,0],[2,0]], top: [[1,1],[1,0],[1,0]], front: [4,2], right: [2,1,4] },
        { heights: [[3,3],[2,0],[1,0]], top: [[1,1],[1,0],[1,0]], front: [3,3], right: [1,2,3] }
      ] }
  ];
  function validateHeights(h) {
    if (!Array.isArray(h) || h.length < 1 || h.length > 6 || !Array.isArray(h[0]) || h[0].length < 1 || h[0].length > 6 ||
      !Array.from({length:h.length},(_,z) => Object.hasOwn(h,z) && Array.isArray(h[z]) && h[z].length === h[0].length &&
        Array.from({length:h[z].length},(_,x) => Object.hasOwn(h[z],x) && Number.isSafeInteger(h[z][x]) && h[z][x] >= 0 && h[z][x] <= 6).every(Boolean)).every(Boolean) || !h.flat().some(Boolean)) throw new Error("Invalid cube height matrix");
  }
  function cubes(h) {
    validateHeights(h);
    // x increases rightward, z increases toward the front, y increases upward.
    return h.flatMap((row,z) => row.flatMap((n,x) => Array.from({length:n},(_,y) => [x,y,z])));
  }
  const api = freeze({ definitions, validateHeights, cubes, registrationOnly: true });
  if (typeof window !== "undefined") window.HSE_SOURCE_GRADE6_STACK_MODELS = api;
  if (typeof module !== "undefined") module.exports = api;
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api = window.HSE_GENERATORS;
  const models = window.HSE_SOURCE_GRADE6_STACK_MODELS || (typeof module !== "undefined" ? require("./source-6-2-stack-models.js") : null);
  if (!api || !models) throw new Error("쌓기나무 생성기의 연결이 필요합니다.");
  const check = (value,message) => { if (!value) throw new Error(message); };
  const sum = values => values.reduce((s,n)=>s+n,0);
  const definitions = models.definitions.map((d,index)=>Object.freeze({...d,key:index===0 ? "sourceGrade6SecondSpaceE1StackExample4" : "sourceGrade6SecondSpaceE1StackMission3",steps:[2,4,5]}));
  // First filled grid column per view. Book p.33 Mission 3 draws 위 and 앞 at the 3rd-4th of five columns.
  const columnStarts={"6-2-u3-e1-mission-3":{"위":2,"앞":2,"오른쪽":1}};
  function view(pool, name, cue, hideRight, sourceItemId) {
    const top=name==="위", values=top ? pool.top : name==="앞" ? pool.front : pool.right, start=columnStarts[sourceItemId]?.[name] ?? 1;
    const n=top ? 5 : Math.max(5,Math.max(...values)+2), c=18, left=10, y0=10, width=110, height=n*c+20+(hideRight ? 22 : 0);
    const cells=[];
    if(top) values.forEach((row,r)=>row.forEach((filled,col)=>{if(filled)cells.push(`<rect class="stack-view-cell" x="${left+(col+start)*c}" y="${y0+(r+1)*c}" width="${c}" height="${c}"/>`);}));
    else values.forEach((v,col)=>{if(hideRight&&col===1)return;for(let z=0;z<v;z++)cells.push(`<rect class="stack-view-cell" x="${left+(col+start)*c}" y="${y0+(n-2-z)*c}" width="${c}" height="${c}"/>`);});
    const grid=[];
    for(let i=0;i<=5;i++)grid.push(`<line x1="${left+i*c}" y1="${y0}" x2="${left+i*c}" y2="${y0+n*c}"/>`);
    for(let i=0;i<=n;i++)grid.push(`<line x1="${left}" y1="${y0+i*c}" x2="${left+5*c}" y2="${y0+i*c}"/>`);
    const marker=top&&cue ? `<text x="${left+(cue[1]+start+.5)*c}" y="${y0+(cue[0]+1.5)*c}" dominant-baseline="central">㉠</text>` : hideRight ? `<text x="${left+(start+1.5)*c}" y="${height-10}" dominant-baseline="central">□</text>` : "";
    const shown=name==="오른쪽" ? "옆" : name, badge=(t,c="")=>`<figcaption class="stack-view-badge ${c}">${t}</figcaption>`;
    const svg=`<svg class="source62-stack-view" data-view="${name}" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${shown}에서 본 모양">${cells.join("")}${grid.join("")}${marker}</svg>`;
    return `<figure>${badge(shown)}${top ? `<div class="stack-view-row">${svg}${badge("옆","stack-side-direction")}</div>${badge("앞","stack-front-direction")}` : svg}</figure>`;
  }
  function dots() {
    const width=332,height=176,margin=16,sx=15,sy=sx/Math.sqrt(3),circles=[];
    for(let r=0; margin+r*sy<=height-margin; r++)for(let x=margin+(r%2)*sx; x<=width-margin; x+=2*sx)circles.push(`<circle cx="${x}" cy="${(margin+r*sy).toFixed(6)}" r="1.1"/>`);
    return `<svg class="source62-stack-dotgrid" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="입체 모양을 그리는 빈 등각 점격자"><rect x="1" y="1" width="${width-2}" height="${height-2}" rx="4"/>${circles.join("")}</svg>`;
  }
  function build(d,poolIndex,level) {
    const pool=d.pools[poolIndex], h=pool.heights, total=sum(h.flat()), floor=sum(pool.top.flat()), cue=level===0 ? d.countGiven ? [1,0] : [0,0] : null;
    let condition=d.countGiven ? level===2 ? `위 그림처럼 바닥에 한 층을 놓은 다음 그 위에 ${total-floor}개를 더 쌓았습니다.` : `사용한 쌓기나무는 모두 ${pool.total}개입니다.` : "";
    if(cue)condition+=` 위 그림의 ㉠칸에는 쌓기나무 ${h[cue[0]][cue[1]]}개가 쌓여 있습니다.`;
    const hiddenFront=!d.countGiven&&level===2;
    if(hiddenFront)condition=`앞에서 본 두 세로줄에 색칠할 칸 수의 합은 ${sum(pool.front)}칸입니다. □에 알맞은 높이를 먼저 구하세요.`;
    const lead=level===1 ? (d.countGiven ? `쌓기나무 ${pool.total}개로 쌓은 모양 중에서 위, 앞, 오른쪽 옆에서 본 모양이 다음과 같은 모양을 점격자에 그리세요.` : `위, 앞, 오른쪽 옆에서 본 모양이 다음과 같을 때 쌓은 쌓기나무의 모양을 점격자에 그리세요.`) : `위, 앞, 오른쪽 옆에서 본 모양이 그림과 같도록 쌓기나무를 쌓았습니다. ${condition ? condition+" " : ""}쌓은 모양을 점격자에 그리세요.`;
    const prompt=`${lead}<div class="source62-stack-projections">${view(pool,"위",cue,false,d.sourceItemId)}${view(pool,"앞",null,hiddenFront,d.sourceItemId)}${view(pool,"오른쪽",null,false,d.sourceItemId)}</div>${dots()}`;
    const equation=value=>`<span class="math-inline-expression">${value}</span>`;
    const prelim=level===2 ? d.countGiven ? `바닥의 ${floor}개에 더 쌓은 ${total-floor}개를 더하면 ${equation(`${floor}+${total-floor}=${total}`)}개입니다. ` : `□의 높이는 ${equation(`${sum(pool.front)}-${pool.front[0]}=${pool.front[1]}`)}칸입니다. ` : "";
    const solution=d.countGiven ? `${prelim}뒤쪽 한 칸에는 ${h[0][0]}개, 맨 앞 칸에는 ${h[2][1]}개, 가운데 오른쪽 칸에는 ${h[1][2]}개가 쌓입니다. 나머지 두 칸에는 모두 ${equation(`${total}-${h[0][0]}-${h[2][1]}-${h[1][2]}=${h[1][0]+h[1][1]}`)}개가 필요합니다. 앞과 오른쪽의 모양에 맞게 쌓으면 정답 그림과 같습니다.` : `${prelim}앞에서 본 오른쪽 세로줄은 ${pool.front[1]}칸이므로 뒤쪽 오른쪽 칸에 ${h[0][1]}개가 쌓입니다. 오른쪽에서 본 가운데 줄은 ${h[1][0]}칸, 앞쪽 줄은 ${h[2][0]}칸입니다. 뒤쪽 왼쪽 칸에 ${h[0][0]}개를 쌓으면 세 모양이 모두 조건과 같습니다.`;
    return {prompt,answer:"그림 참조",answerKeyVisual:true,solution,
      answerVisual:`<div class="source62-stack-answer" data-answer-source="${d.sourceItemId}" data-print-weight="compact"><img src="./assets/source-6-2-stacks/${d.sourceItemId}-v${poolIndex}.png" width="1280" height="1040" alt="앞쪽과 오른쪽이 표시된 정답 입체 그림"></div>`,
      model:{heights:h.map(row=>[...row]),cue,hiddenFront},difficultyDesign:level===0 ? "given-one-cell-height" : level===1 ? "source-three-projections" : d.countGiven ? "floor-plus-added-count" : "missing-front-height-from-sum"};
  }
  const previousKey=api.generatorKey, previousGenerate=api.generate;
  const ownsKey=type=>definitions.some(d=>d.key===type?.generatorKey);
  const resolve=type=>definitions.find(d=>d.sourceItemId===type?.sourceItemId&&(!ownsKey(type)||d.key===type.generatorKey));
  api.generatorKey=type=>{const d=resolve(type);return d ? type.reviewLocked ? "" : d.key : ownsKey(type) ? "" : previousKey(type);};
  api.generate=(type,rank,offset,seed,variant=0)=>{
    const d=resolve(type);
    if(!d)return ownsKey(type) ? null : previousGenerate(type,rank,offset,seed,variant);
    if(type.reviewLocked)return null;
    offset??=0;
    check([-1,0,1].includes(offset),"난이도는 -1, 0, +1이어야 합니다.");
    check(Number.isSafeInteger(variant)&&variant>=0,"고정 변형 번호가 올바르지 않습니다.");
    const level=offset+1,poolIndex=variant%3,item=build(d,poolIndex,level);
    return {...item,sourceItemId:d.sourceItemId,generator:d.key,generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:poolIndex,verifiedVariantId:`${d.sourceItemId}:v${poolIndex}`,
      variantProvenance:poolIndex===0&&level===1 ? "source-values" : "source-structure-variant",difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,levelRank:rank,sourceDifficultyRank:1,reasoningSteps:d.steps[level],sourceStepCount:d.steps[1],difficultyStepDelta:d.steps[level]-d.steps[1],publisherAnswerVerified:false,handwrittenAnswerVerified:false};
  };
  for(const d of definitions)if(!api.names.includes(d.key))api.names.push(d.key);
  window.HSE_SOURCE_GRADE6_STACK_QUESTIONS=Object.freeze({definitions,registrationOnly:true});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.HSE62_SOLID = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  // 6-2 심화 3단원 쌓기나무 입체그림을 배치 데이터에서 SVG로 그린다.
  // heights: 뒤 → 앞 줄, 왼쪽 → 오른쪽 칸의 쌓은 개수. 위·앞·오른쪽 옆면이 보인다.
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const f = n => Math.round(n * 100) / 100;
  const INK = "#111";
  const FILLS = {
    white: { top: "#ffffff", front: "#ffffff", right: "#ffffff" },
    gray: { top: "#e4e4e4", front: "#cfcfcf", right: "#b4b4b4" },
    iso: { top: "#e9e9e9", front: "#bdbdbd", right: "#8f8f8f" },
    dark: { top: "#2a2a2a", front: "#141414", right: "#000000" },
    black: { top: "#4a4a4a", front: "#1c1c1c", right: "#000000" },
    stripe: { top: "#9a9a9a", front: "#8a8a8a", right: "#4a4a4a" },
    pale: { top: "#ffffff", front: "#f1f1f1", right: "#cdcdcd" }
  };
  function projector(kind, s, depth) {
    if (kind === "iso") {
      const c = 0.866 * s, h = 0.5 * s;
      return (x, y, d) => [c * (x + d), h * (x - d) - s * y];
    }
    const dx = (depth ? depth[0] : 0.34) * s, dy = (depth ? depth[1] : 0.3) * s;
    return (x, y, d) => [s * x + dx * d, -s * y - dy * d];
  }
  function poly(points, fill, stroke, width) {
    return `<polygon points="${points.map(p => `${f(p[0])},${f(p[1])}`).join(" ")}" fill="${fill}" stroke="${stroke || INK}" stroke-width="${width}" stroke-linejoin="round"/>`;
  }
  // 한 입체를 그린다. 반환: {body,width,height,bb,P}. P(x,y,d)는 최종 좌표.
  function solid(o) {
    const h = o.heights, rows = h.length, cols = h[0].length, s = o.cell || 30, kind = o.kind || "iso";
    const P0 = projector(kind, s, o.depth), sw = o.stroke || Math.max(1, s / 22);
    const cells = [];
    for (let z = 0; z < rows; z++) for (let x = 0; x < cols; x++) for (let y = 0; y < h[z][x]; y++) cells.push({ x, y, z, d: rows - 1 - z });
    cells.sort((a, b) => (a.x + a.y - a.d) - (b.x + b.y - b.d) || a.x - b.x || a.y - b.y || b.d - a.d);
    const maxH = Math.max(...h.flat());
    const drop = o.floor ? (o.floor.drop ?? 1.8) : 0;
    // 범위 계산
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    const take = p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); };
    for (const c of cells) for (const [dx, dy, dd] of [[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]]) take(P0(c.x + dx, c.y + dy, c.d + dd));
    if (o.floor) for (const [px, pd] of [[0,0],[cols,0],[cols,rows],[0,rows]]) take(P0(px, -drop, pd));
    const m = o.margin || {}, ml = m.l ?? 6, mt = m.t ?? 6, mr = m.r ?? 6, mb = m.b ?? 6;
    const ox = ml - x0, oy = mt - y0;
    const P = (x, y, d) => { const p = P0(x, y, d); return [p[0] + ox, p[1] + oy]; };
    const out = [];
    if (o.floor) {
      const dash = `stroke-dasharray="${f(s / 8)} ${f(s / 8)}"`, line = (a, b) => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${INK}" stroke-width="${f(sw * 0.8)}" ${dash}/>`;
      for (const [px, pd] of [[0,0],[cols,0],[cols,rows]]) out.push(line(P(px, 0, pd), P(px, -drop, pd)));
      for (let i = 0; i <= cols; i++) out.push(line(P(i, -drop, 0), P(i, -drop, rows)));
      for (let j = 0; j <= rows; j++) out.push(line(P(0, -drop, j), P(cols, -drop, j)));
    }
    const fillOf = (face, c) => {
      const scheme = (o.scheme && o.scheme(face, c)) || "white";
      return typeof scheme === "string" ? FILLS[scheme][face] : scheme[face];
    };
    for (const c of cells) {
      const { x, y, d } = c;
      const topVisible = y === h[c.z][x] - 1 || true;
      const C3 = {
        top: [[x, y + 1, d], [x + 1, y + 1, d], [x + 1, y + 1, d + 1], [x, y + 1, d + 1]],
        front: [[x, y, d], [x + 1, y, d], [x + 1, y + 1, d], [x, y + 1, d]],
        right: [[x + 1, y, d], [x + 1, y, d + 1], [x + 1, y + 1, d + 1], [x + 1, y + 1, d]]
      };
      const parts = ["top", "front", "right"].map(face => {
        let svg = poly(C3[face].map(p => P(p[0], p[1], p[2])), fillOf(face, c), INK, sw);
        if (o.faceLines) for (const [a, b] of o.faceLines(face, C3[face], c)) {
          const pa = P(a[0], a[1], a[2]), pb = P(b[0], b[1], b[2]);
          svg += `<line x1="${f(pa[0])}" y1="${f(pa[1])}" x2="${f(pb[0])}" y2="${f(pb[1])}" stroke="${INK}" stroke-width="${f(o.lineWidth || sw * 2)}" stroke-linecap="round"/>`;
        }
        return svg;
      });
      out.push(`<g data-cell="${x},${y},${c.z}"${o.markDark && o.markDark(c) ? ' data-dark="1"' : ""}>${parts.join("")}</g>`);
    }
    for (const lb of o.labels || []) {
      const top = h[lb.z][lb.x] - 1, d = rows - 1 - lb.z;
      const c = [P(lb.x, top + 1, d), P(lb.x + 1, top + 1, d), P(lb.x + 1, top + 1, d + 1), P(lb.x, top + 1, d + 1)];
      const cx = (c[0][0] + c[2][0]) / 2 + (lb.dx || 0), cy = (c[0][1] + c[2][1]) / 2 + (lb.dy || 0), r = (lb.r || s * 0.26);
      out.push(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="#fff" stroke="${INK}" stroke-width="${f(sw * 0.8)}"/>` +
        `<text x="${f(cx)}" y="${f(cy + r * 0.38)}" text-anchor="middle" font-size="${f(r * 1.25)}" fill="${INK}" font-family="inherit">${esc(lb.text)}</text>`);
    }
    const width = x1 - x0 + ml + mr, height = y1 - y0 + mt + mb;
    const bb = { x0: ml, y0: mt, x1: ml + x1 - x0, y1: mt + y1 - y0 };
    return { body: out.join(""), width, height, bb, P, s, sw };
  }
  function arrow(a, b, o = {}) {
    const w = o.width || 1.3, L = o.head || 7, dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
    const p1 = [b[0] - ux * L + uy * L * 0.42, b[1] - uy * L - ux * L * 0.42], p2 = [b[0] - ux * L - uy * L * 0.42, b[1] - uy * L + ux * L * 0.42];
    return `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0] - ux * L * 0.5)}" y2="${f(b[1] - uy * L * 0.5)}" stroke="${INK}" stroke-width="${w}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}/>` +
      `<polygon points="${f(b[0])},${f(b[1])} ${f(p1[0])},${f(p1[1])} ${f(p2[0])},${f(p2[1])}" fill="${INK}"/>`;
  }
  function text(x, y, t, o = {}) {
    return `<text x="${f(x)}" y="${f(y)}" text-anchor="${o.anchor || "middle"}" font-size="${o.size || 14}" font-weight="${o.weight || 400}" fill="${o.fill || INK}" font-family="inherit">${esc(t)}</text>`;
  }
  // 위·앞·옆 같은 방향 글자: 괄호 글자 또는 둥근 배지
  function badge(cx, cy, t, o = {}) {
    const size = o.size || 14, w = (o.w || size * 1.9), h = o.h || size * 1.5;
    const shape = o.circle ? `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(o.r || size * 0.95)}" fill="${o.fill || "#bdbdbd"}"/>` :
      `<rect x="${f(cx - w / 2)}" y="${f(cy - h / 2)}" width="${f(w)}" height="${f(h)}" rx="${f(h * 0.28)}" fill="${o.fill || "#bdbdbd"}"/>`;
    return shape + text(cx, cy + size * 0.36, t, { size, weight: 600, fill: o.color || INK });
  }
  // 주어진 크기의 svg 한 장으로 묶는다
  function wrap(w, h, body, o = {}) {
    return `<svg class="${o.cls || "source62-solid"}"${o.attrs ? " " + o.attrs : ""} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(w)} ${f(h)}" width="${f(w)}" height="${f(h)}" role="img" aria-label="${esc(o.label || "쌓기나무 입체 그림")}">${body}</svg>`;
  }
  // 모눈 칸에 모양을 나타내는 상자.
  // o: {cols,rows,cell,filled(r,c)->bool,outer:"solid"|"dashed",inner:"dashed"|"dotted"|"solid",fill,label:{text,pos:"below"|"above",badge},label2}
  function viewBox(o) {
    const cols = o.cols, rows = o.rows, c = o.cell || 24, pad = 4;
    const top = o.top ?? 0, left = o.left ?? 0, right = o.right ?? 0, bottom = o.bottom ?? 0;
    const w = cols * c + pad * 2 + left + right, h = rows * c + pad * 2 + top + bottom, X = pad + left, Y = pad + top, out = [];
    if (o.filled) for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) if (o.filled(r, q)) {
      out.push(`<rect class="stack-view-cell" data-r="${r}" data-c="${q}" x="${X + q * c}" y="${Y + r * c}" width="${c}" height="${c}" fill="${o.fill || "#8e8e8e"}" stroke="${INK}" stroke-width="1.6"/>`);
    }
    const dash = o.inner === "dotted" ? "1.5 2.5" : o.inner === "solid" ? "" : "4 3";
    const da = dash ? ` stroke-dasharray="${dash}"` : "";
    for (let q = 1; q < cols; q++) out.push(`<line x1="${X + q * c}" y1="${Y}" x2="${X + q * c}" y2="${Y + rows * c}" stroke="${INK}" stroke-width="0.9"${da}/>`);
    for (let r = 1; r < rows; r++) out.push(`<line x1="${X}" y1="${Y + r * c}" x2="${X + cols * c}" y2="${Y + r * c}" stroke="${INK}" stroke-width="0.9"${da}/>`);
    if (o.filled) for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) if (o.filled(r, q)) {
      out.push(`<rect x="${X + q * c}" y="${Y + r * c}" width="${c}" height="${c}" fill="none" stroke="${INK}" stroke-width="1.6"/>`);
    }
    const outerDash = o.outer === "dashed" ? ` stroke-dasharray="4 3"` : "";
    out.push(`<rect x="${X}" y="${Y}" width="${cols * c}" height="${rows * c}" fill="none" stroke="${INK}" stroke-width="${o.outer === "dashed" ? 1 : 1.8}"${outerDash}/>`);
    if (o.label) {
      const lb = o.label, cx = X + cols * c / 2, size = lb.size || 15;
      if (lb.pos === "above") out.push(lb.badge ? badge(cx, Y - 16, lb.text, { size, circle: lb.circle }) : text(cx, Y - 8, lb.text, { size }));
      else out.push(text(cx, Y + rows * c + size + 4, lb.text, { size }));
    }
    for (const extra of o.extras || []) out.push(extra(X, Y, cols * c, rows * c));
    return { svg: wrap(w, h, out.join(""), { cls: "source62-stack-view", label: o.aria || `${o.label?.text || ""} 모양 격자`,
      attrs: `data-view="${esc(o.view ?? o.label?.text ?? "")}" data-cols="${cols}" data-rows="${rows}" data-state="${o.filled ? "filled" : "blank"}"` }), w, h };
  }
  return Object.freeze({ solid, arrow, text, badge, wrap, viewBox, FILLS, INK, esc, f });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const S = typeof module === "object" && module.exports ? require("./source-6-2-solid-svg.js") : root.HSE62_SOLID;
  const api = factory(S);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.HSE62_SOLID_FIGURES = api;
})(typeof window !== "undefined" ? window : globalThis, function (S) {
  "use strict";
  if (!S) throw new Error("쌓기나무 입체 그림 그리개를 먼저 불러와야 합니다.");
  const { solid, arrow, text, badge, wrap, viewBox, f } = S;
  const kana = i => String.fromCodePoint(0x3260 + i);
  const keyOf = c => c.join(",");

  // ---------- 입체 그림 (원본 교재와 같은 시점·방향 글자) ----------
  // 138 예제 1-1: 사각(빗각) 투영, 흰 면, (위)(옆)(앞) 화살표
  function example11(heights, o = {}) {
    const s = o.cell || 26, rows = heights.length, cols = heights[0].length;
    const g = solid({ heights, kind: "oblique", cell: s, scheme: () => "white", margin: { l: 22, t: 54, r: 70, b: 50 } });
    const body = [g.body], bb = g.bb;
    const topX = g.P(cols * 0.55, 0, rows * 0.5)[0];
    body.push(text(topX, bb.y0 - 34, "(위)", { size: 14 }), arrow([topX, bb.y0 - 28], [topX, bb.y0 - 8], { width: 2.2, head: 8 }));
    const ym = bb.y0 + (bb.y1 - bb.y0) * 0.38;
    body.push(arrow([bb.x1 + 40, ym], [bb.x1 + 6, ym], { width: 2.2, head: 8 }), text(bb.x1 + 44, ym + 5, "(옆)", { size: 14, anchor: "start" }));
    const fm = g.P(cols * 0.3, 0, 0);
    body.push(arrow([fm[0] - 2, bb.y1 + 22], [fm[0] + 10, bb.y1 + 8], { width: 2.2, head: 8 }), text(fm[0] - 12, bb.y1 + 40, "(앞)", { size: 14 }));
    return wrap(g.width, g.height, body.join(""), { label: "쌓기나무로 만든 모양 (위, 옆, 앞 방향 표시)" });
  }
  // 139 예제 1-2: 등각 투영, 기호 ㉠~㉦, 바닥 점선 격자, 앞·옆 화살표
  function example12(heights, labelledColumns, o = {}) {
    const s = o.cell || 30, rows = heights.length, cols = heights[0].length;
    const g = solid({ heights, kind: "iso", cell: s, scheme: () => "iso", floor: { drop: 1.6 },
      labels: labelledColumns.map(([x, z], i) => ({ x, z, text: kana(i), r: s * 0.27 })), margin: { l: 44, t: 12, r: 50, b: 44 } });
    const body = [g.body], bb = g.bb;
    const m = g.P(cols * 0.45, -1.6, 0), r = g.P(cols, -1.6, rows * 0.5);
    body.push(text(m[0] - 34, m[1] + 30, "앞", { size: 15 }), arrow([m[0] - 22, m[1] + 22], [m[0] - 3, m[1] + 6], { width: 1.2, head: 6 }));
    body.push(text(r[0] + 30, r[1] + 30, "옆", { size: 15 }), arrow([r[0] + 20, r[1] + 22], [r[0] + 3, r[1] + 7], { width: 1.2, head: 6, dash: "3 2" }));
    return wrap(g.width, g.height, body.join(""), { label: "기호가 표시된 쌓기나무 입체 그림" });
  }
  // 142 Mission 1: 사각 투영, 점 무늬 회색, 위·앞·옆 화살표
  function mission1(heights, o = {}) {
    const s = o.cell || 28, rows = heights.length, cols = heights[0].length;
    const g = solid({ heights, kind: "oblique", depth: [0.45, 0.43], cell: s, scheme: () => "gray", margin: { l: 30, t: 58, r: 64, b: 54 } });
    const body = [g.body], bb = g.bb;
    const topX = g.P(cols * 0.5, 0, rows * 0.5)[0];
    body.push(text(topX, bb.y0 - 34, "위", { size: 15 }), arrow([topX, bb.y0 - 28], [topX, bb.y0 - 8], { width: 1.4, head: 6 }));
    const ym = bb.y0 + (bb.y1 - bb.y0) * 0.55;
    body.push(arrow([bb.x1 + 38, ym], [bb.x1 + 8, ym], { width: 1.3, head: 6, dash: "3 2" }), text(bb.x1 + 42, ym + 5, "옆", { size: 15, anchor: "start" }));
    const fm = g.P(cols * 0.25, 0, 0);
    body.push(arrow([fm[0] - 12, bb.y1 + 24], [fm[0] + 4, bb.y1 + 8], { width: 1.3, head: 6 }), text(fm[0] - 18, bb.y1 + 40, "앞", { size: 15 }));
    return wrap(g.width, g.height, body.join(""), { label: "쌓기나무 입체 그림 (위, 앞, 옆 방향 표시)" });
  }
  // 146 Mission 5 / 147 Mission 6: 등각 투영, 둥근 방향 배지
  function isoWithBadges(heights, o = {}) {
    const s = o.cell || 30, rows = heights.length, cols = heights[0].length, dark = new Set((o.dark || []).map(keyOf));
    const g = solid({ heights, kind: "iso", cell: s, margin: { l: 44, t: 70, r: 56, b: 52 },
      markDark: c => dark.has(keyOf([c.x, c.y, c.z])),
      scheme: (face, c) => dark.has(keyOf([c.x, c.y, c.z])) ? "black" : "iso",
      labels: (o.labels || []).map((lb, i) => ({ x: lb.x, z: lb.z, text: lb.text, r: s * 0.27 })) });
    const body = [g.body], bb = g.bb, bd = { size: 13, circle: true, fill: "#bdbdbd", r: 14 };
    const c = g.P(cols / 2, heights.flat().reduce((a, b) => Math.max(a, b), 0), rows / 2)[0];
    body.push(badge(c - 4, bb.y0 - 44, "위", bd), arrow([c - 4, bb.y0 - 28], [c - 4, bb.y0 - 6], { width: 1.6, head: 7 }));
    const fm = g.P(cols * 0.35, 0, 0), rm = g.P(cols, 0, rows * 0.55);
    body.push(badge(fm[0] - 30, fm[1] + 30, "앞", bd), arrow([fm[0] - 12, fm[1] + 28], [fm[0] + 8, fm[1] + 16], { width: 1.6, head: 7 }));
    body.push(badge(rm[0] + 34, rm[1] + 30, "옆", bd), arrow([rm[0] + 18, rm[1] + 26], [rm[0] + 1, rm[1] + 12], { width: 1.6, head: 7 }));
    return wrap(g.width, g.height, body.join(""), { label: "쌓기나무 입체 그림 (위, 앞, 옆 방향 표시)" });
  }
  // 153 예제 2-4: 등각 투영, 어두운 색·밝은 색 직육면체 (방향 글자 없음)
  function colorCuboid(height, top, front, right, o = {}) {
    const s = o.cell || (height > 5 ? 22 : 26), cols = 4, rows = 4;
    const heights = Array.from({ length: rows }, () => Array(cols).fill(height));
    const dark = (face, c) => face === "top" ? top[c.z][c.x] : face === "front" ? front[c.x] : right[c.z];
    const dkFill = { top: "#8c8c8c", front: "#6a6a6a", right: "#2e2e2e" }, ltFill = { top: "#ffffff", front: "#e4e4e4", right: "#c4c4c4" };
    const g = solid({ heights, kind: "iso", cell: s, margin: { l: 8, t: 8, r: 8, b: 8 },
      scheme: (face, c) => {
        // 겉으로 보이는 면만 색이 정해진다: 위쪽 층 윗면, 앞 줄 앞면, 오른쪽 줄 옆면
        const visible = face === "top" ? c.y === height - 1 : face === "front" ? c.z === rows - 1 : c.x === cols - 1;
        if (!visible) return "white";
        return { top: dark(face, c) ? dkFill.top : ltFill.top, front: dark(face, c) ? dkFill.front : ltFill.front, right: dark(face, c) ? dkFill.right : ltFill.right };
      } });
    return wrap(g.width, g.height, g.body, { label: "두 가지 색 쌓기나무로 만든 직육면체 입체 그림" });
  }

  // 세 점 A(w,h,d)·B(0,h,0)·C(w,0,0)을 지나는 평면이 면에 남기는 선 (면 모서리와 평면이 만나는 점을 이은 선분)
  function planeFaceLines(w, h, d) {
    const A = [w, h, d], B = [0, h, 0], Cc = [w, 0, 0], u = [Cc[0] - B[0], Cc[1] - B[1], Cc[2] - B[2]], v = [A[0] - B[0], A[1] - B[1], A[2] - B[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], c = n[0] * B[0] + n[1] * B[1] + n[2] * B[2];
    const val = p => n[0] * p[0] + n[1] * p[1] + n[2] * p[2] - c, eps = 1e-9;
    return corners => {
      const pts = [];
      for (let i = 0; i < 4; i++) {
        const a = corners[i], b = corners[(i + 1) % 4], fa = val(a), fb = val(b);
        if (Math.abs(fa) < eps) pts.push(a);
        if (fa * fb < -eps) { const k = fa / (fa - fb); pts.push([a[0] + k * (b[0] - a[0]), a[1] + k * (b[1] - a[1]), a[2] + k * (b[2] - a[2])]); }
      }
      const uniq = []; for (const p of pts) if (!uniq.some(q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 1e-6)) uniq.push(p);
      if (uniq.length !== 2) return [];
      return [uniq];
    };
  }
  // 173·180·181: 쌓기나무 w×h×d 직육면체와 A·B·C 세 점을 지나는 평면의 자국 (사각 투영)
  function cutSolid(w, h, d, o = {}) {
    const s = o.cell || (w >= 5 ? 32 : 38), heights = Array.from({ length: d }, () => Array(w).fill(h)), lines = planeFaceLines(w, h, d);
    const g = solid({ heights, kind: "oblique", depth: [0.5, 0.44], cell: s, scheme: () => "white", stroke: 1, lineWidth: 2.4,
      faceLines: (face, corners) => lines(corners), margin: { l: 30, t: 30, r: 34, b: 38 } });
    const body = [g.body], P = g.P, dot = p => body.push(`<circle cx="${f(P(p[0], p[1], p[2])[0])}" cy="${f(P(p[0], p[1], p[2])[1])}" r="4.2" fill="#000"/>`);
    if (o.points !== false) { dot([w, h, d]); dot([0, h, 0]); dot([w, 0, 0]); }
    if (o.letters !== false) {
      const L = (p, t, dx, dy) => body.push(text(P(p[0], p[1], p[2])[0] + dx, P(p[0], p[1], p[2])[1] + dy, t, { size: 18 }));
      L([w, h, d], "A", 15, -3); L([0, h, 0], "B", -15, 2); L([w, 0, 0], "C", 2, 24);
    }
    return wrap(g.width, g.height, body.join(""), { label: `${w}×${h}×${d} 쌓기나무 직육면체와 세 점 A, B, C를 지나는 평면` });
  }
  // 184 Mission 6: 투명한 유리상자로 만든 직육면체(등각, 흰 면, 꼭짓점 글자 A~G)
  function transparentBox(w, h, d, o = {}) {
    const s = o.cell || 38, heights = Array.from({ length: d }, () => Array(w).fill(h));
    const g = solid({ heights, kind: "iso", cell: s, scheme: () => "white", stroke: 1.3, margin: { l: 34, t: 40, r: 34, b: 40 } });
    const body = [g.body], P = g.P, L = (x, y, dd, t, dx, dy, anchor) => body.push(text(P(x, y, dd)[0] + dx, P(x, y, dd)[1] + dy, t, { size: 18, anchor: anchor || "middle" }));
    L(0, h, d, "A", 0, -8); L(0, h, 0, "B", -9, -3, "end"); L(w, h, 0, "C", -9, 24, "end"); L(w, h, d, "D", 9, -3, "start");
    L(0, 0, 0, "E", -9, 8, "end"); L(w, 0, 0, "F", 0, 22); L(w, 0, d, "G", 9, 8, "start");
    return wrap(g.width, g.height, body.join(""), { label: "투명한 유리상자로 만든 직육면체 (꼭짓점 A~G)" });
  }

  // ---------- 모양 칸 (답 그리기 격자) ----------
  const fillColor = "#c8c8c8";
  function topFilled(top, rowOff = 0, colOff = 0) { return (r, c) => !!(top[r - rowOff] && top[r - rowOff][c - colOff]); }
  function frontFilled(values, rowsTotal, colOff = 0) { return (r, c) => c - colOff >= 0 && c - colOff < values.length && rowsTotal - r <= values[c - colOff]; }
  // 138: 하나의 점선 상자 안에 위·앞·옆 칸 세 개 (이어진 점선 모눈)
  function singleBox138(v, filledPhase, cell = 22) {
    const cols = 13, rows = 5;
    const pos = { top: 1, front: 5, right: 9 };
    const filled = (r, c) => {
      if (!filledPhase) return false;
      const t = r - 1, tc = c - pos.top; if (t >= 0 && t < v.top.length && tc >= 0 && tc < v.top[0].length && v.top[t][tc]) return true;
      for (const k of ["front", "right"]) { const i = c - pos[k]; if (i >= 0 && i < v[k].length && 4 - r <= v[k][i]) return true; }
      return false;
    };
    const lab = (t, center) => (X, Y) => text(X + center * cell, Y + 4.5 * cell + 5, t, { size: 14 });
    return viewBox({ cols, rows, cell, filled, fill: fillColor, outer: "dashed", inner: "dotted",
      extras: [lab("(위)", 2.5), lab("(앞)", 6.5), lab("(옆)", 10.5)], aria: "위, 앞, 옆에서 본 모양을 그리는 점선 모눈" }).svg;
  }
  // 142·147처럼 칸이 따로인 상자
  function separateViews(list, o = {}) {
    return list.map(v => viewBox({ cols: v.cols, rows: v.rows, cell: o.cell || 24, filled: v.filled, fill: o.fill || fillColor,
      outer: o.outer || "solid", inner: o.inner || "dashed",
      label: v.label ? { text: v.label, pos: o.pos || "below", badge: o.badge, circle: o.circle, size: o.size || 15 } : null,
      top: o.pos === "above" ? 32 : 0, bottom: (o.pos === "above" ? 0 : 24) + (v.bottom || 0), right: v.right || 0, extras: v.extras,
      aria: `${v.label || ""}에서 본 모양 격자` }).svg).join("");
  }
  const sideBadge = (cx, cy, t) => badge(cx, cy, t, { size: 12, circle: true, fill: "#555", color: "#fff", r: 13 });
  return Object.freeze({ cutSolid, planeFaceLines, transparentBox, sideBadge, example11, example12, mission1, isoWithBadges, colorCuboid, singleBox138, separateViews, topFilled, frontFilled, fillColor, kana });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api = window.HSE_GENERATORS;
  const sourceItemId = "6-2-u3-e1-example-1", key = "sourceGrade6SecondSpaceE1StackObservation";
  const freeze = value => {
    if (value && typeof value === "object") { Object.values(value).forEach(freeze); Object.freeze(value); }
    return value;
  };
  // Rows run from back to front. The original six columns account for all ten cubes.
  const pools = freeze([
    [[0,0,2],[3,1,2],[1,0,1]],
    [[0,0,2],[4,1,2],[1,0,1]],
    [[0,0,2],[2,1,2],[1,0,1]]
  ]);
  const definitions = freeze([
    {sourceItemId,key,pools,names:["위","앞","오른쪽"],hardNames:["위","앞","오른쪽","뒤","왼쪽"],given:"위",steps:[2,3,5]},
    {sourceItemId:"6-2-u3-e1-mission-1",key:"sourceGrade6SecondSpaceE1StackObservationMission1",
      pools:[[[0,2,1],[2,1,0],[0,1,0],[0,3,0]],[[0,3,1],[2,1,0],[0,1,0],[0,3,0]],[[0,2,1],[2,1,0],[0,1,0],[0,2,0]]],
      names:["앞","오른쪽"],hardNames:["앞","오른쪽","뒤","왼쪽"],given:"앞",steps:[1,2,4]}
  ]);
  function views(h) {
    const front = h[0].map((_,x) => Math.max(...h.map(row => row[x])));
    const right = h.map(row => Math.max(...row)).reverse();
    return { top:h.map(row => row.map(n => +!!n)), front, right, back:[...front].reverse(), left:[...right].reverse() };
  }
  const F = window.HSE62_SOLID_FIGURES;
  if (!F) throw new Error("쌓기나무 입체 그림 그리개를 먼저 불러와야 합니다.");
  const label = name => name === "오른쪽" ? "옆" : name;
  const speak = (name, level) => name === "오른쪽" ? (level === 2 ? "옆(오른쪽)" : "옆") : name;
  const keyOf = {"위":"top","앞":"front","오른쪽":"right","뒤":"back","왼쪽":"left"};
  // 한 방향 모양 칸: 위는 줄×칸, 나머지는 칸 수×층 수
  function viewSpec(values, name, minCols, minRows) {
    const top = name === "위", cols = Math.max(minCols, top ? values[0].length : values.length);
    const rows = top ? Math.max(minRows, values.length) : Math.max(minRows, Math.max(...values));
    return {cols, rows, top, values};
  }
  function filledOf(spec) {
    return spec.top ? F.topFilled(spec.values) : F.frontFilled(spec.values, spec.rows);
  }
  function separate(v, names, filledNames, o) {
    const list = names.map(name => {
      const spec = viewSpec(v[keyOf[name]], name, o.minCols, o.minRows);
      return {cols:spec.cols, rows:spec.rows, label:label(name), filled:filledNames.includes(name) ? filledOf(spec) : null};
    });
    return `<div class="source62-solid-views" data-layout="separate">${F.separateViews(list,{cell:o.cell||24,outer:o.outer||"solid",inner:o.inner||"dashed"})}</div>`;
  }
  function boxes(definition, v, names, filledNames, level) {
    if (definition.sourceItemId === "6-2-u3-e1-example-1" && level < 2) {
      const vs = {top:v.top, front:v.front, right:v.right}, show = {};
      for (const name of filledNames) show[keyOf[name]] = v[keyOf[name]];
      const data = {top:show.top ? v.top : [], front:show.front || [], right:show.right || []};
      return `<div class="source62-solid-views" data-layout="single-box">${F.singleBox138(data, filledNames.length > 0)}</div>`;
    }
    const opts = definition.sourceItemId === "6-2-u3-e1-example-1" ? {minCols:3,minRows:3,outer:"dashed",inner:"dotted"} : {minCols:4,minRows:4,outer:"solid",inner:"dashed"};
    return separate(v, names, filledNames, opts);
  }
  function picture(definition, h) {
    return definition.sourceItemId === "6-2-u3-e1-example-1" ? F.example11(h) : F.mission1(h);
  }
  function build(definition, poolIndex, level) {
    const h = definition.pools[poolIndex], v = views(h), total = h.flat().reduce((a,b) => a+b,0);
    const names = level === 2 ? definition.hardNames : definition.names;
    const first = definition.sourceItemId === "6-2-u3-e1-example-1";
    const given = level === 0 ? definition.given : null;
    const requested = level === 0 ? names.filter(name=>name!==definition.given) : names;
    const askNames = requested.map(name => speak(name, level)).join(", ");
    const lead = first ? `왼쪽 그림은 쌓기나무 ${total}개로 만든 모양입니다.` : `쌓기나무 ${total}개로 쌓은 모양입니다.`;
    const scaffold = level === 0 ? ` ${speak(definition.given, level)}에서 본 모양은 그려져 있습니다.` : "";
    const text = `${lead}${scaffold} ${first || level === 2 ? askNames : askNames.replace(", ", "과 ")}에서 본 모양을${requested.length>1 ? " 각각" : ""} 그려 보세요.`;
    const fig = `<div class="source62-observation-picture">${picture(definition, h)}</div>`;
    const problemBoxes = boxes(definition, v, names, given ? [given] : [], level);
    return {
      prompt:`<p class="source62-solid-text">${text}</p><div class="source62-solid-row" data-source="${definition.sourceItemId}">${fig}${problemBoxes}</div>`,
      answer:"그림 참조", answerKeyVisual:true,
      answerVisual:`<div class="source62-observation-answer" data-answer-source="${definition.sourceItemId}" data-print-weight="compact">${boxes(definition, v, names, names, level)}</div>`,
      solution:`앞에서는 같은 세로줄에 겹치는 기둥 중 가장 높은 기둥까지 보입니다. 옆에서는 앞쪽 기둥이 왼쪽에 보입니다.${level===2 ? " 뒤쪽과 왼쪽의 모양은 각각 앞쪽과 옆 모양의 좌우가 바뀝니다." : ""}`,
      difficultyDesign:definition.given === "위" ? ["top-view-given","source-solid-to-three-views","solid-to-five-views"][level] : ["front-view-given","source-solid-to-two-views","solid-to-four-views"][level]
    };
  }
  const previousKey = api.generatorKey, previousGenerate = api.generate;
  const ownsKey = type => definitions.some(d=>d.key===type?.generatorKey);
  const ownsSource = type => definitions.some(d=>d.sourceItemId===type?.sourceItemId);
  const resolve = type => definitions.find(d=>d.sourceItemId===type?.sourceItemId && (!type.generatorKey || d.key===type.generatorKey));
  api.generatorKey = type => {const d=resolve(type);return d ? type.reviewLocked ? "" : d.key : ownsKey(type) || ownsSource(type) ? "" : previousKey(type);};
  api.generate = (type,rank,offset,seed,variant=0) => {
    const d=resolve(type);
    if (!d) return ownsKey(type) || ownsSource(type) ? null : previousGenerate(type,rank,offset,seed,variant);
    if (type.reviewLocked) return null;
    offset ??= 0;
    if (![-1,0,1].includes(offset) || !Number.isSafeInteger(variant) || variant < 0) throw new Error("쌓기나무 문항의 난이도 또는 변형 번호가 올바르지 않습니다.");
    const level = offset+1, pool = variant%d.pools.length;
    return {...build(d,pool,level), sourceItemId:d.sourceItemId, generator:d.key, generationMode:"fixed-verified-pool", verifiedVariantCount:3, verifiedVariantTarget:3,
      verifiedPoolIndex:pool, verifiedVariantId:`${d.sourceItemId}:v${pool}`, variantProvenance:pool===0 && level===1 ? "source-values" : "source-structure-variant",
      difficultyLevel:level, difficultyRank:level, difficultyOffset:offset, levelRank:rank, sourceDifficultyRank:1,
      reasoningSteps:d.steps[level], sourceStepCount:d.steps[1], difficultyStepDelta:d.steps[level]-d.steps[1], publisherAnswerVerified:false, handwrittenAnswerVerified:false};
  };
  for(const d of definitions) if (!api.names.includes(d.key)) api.names.push(d.key);
  window.HSE_SOURCE_GRADE6_STACK_OBSERVATION = freeze({sourceItemId,key,pools,definitions,views,registrationOnly:true});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const freeze = value => {
    if (value && typeof value === "object") { Object.values(value).forEach(freeze); Object.freeze(value); }
    return value;
  };
  const models = typeof module !== "undefined" ? require("./source-6-2-stack-models.js") : window.HSE_SOURCE_GRADE6_STACK_MODELS;
  const definitions = freeze([
    {sourceItemId:"6-2-u3-e1-example-2",operation:"remove-one-labelled-top",requestedViews:["front","right"],
      labelledColumns:[[1,0],[0,0],[1,1],[2,1],[1,2],[2,0],[2,2]],
      pools:[[[2,3,1],[0,2,2],[0,2,1]],[[3,3,1],[0,2,2],[0,2,1]],[[2,3,1],[0,2,2],[0,3,1]]]},
    {sourceItemId:"6-2-u3-e1-mission-5",operation:"add-to-labelled-columns",requestedViews:["right"],givenViews:["top"],
      additions:[{column:[0,2],count:2},{column:[1,1],count:1}],
      pools:[[[0,0,2],[3,2,1],[1,0,0]],[[0,0,3],[3,2,1],[1,0,0]],[[0,0,2],[4,2,1],[1,0,0]]]},
    {sourceItemId:"6-2-u3-e1-mission-6",operation:"remove-marked-cubes",requestedViews:["top","front","right"],
      markedCells:[[0,1,1],[1,2,1],[1,0,2]],countGiven:true,
      pools:[[[0,2,2,1],[2,3,0,0],[0,1,0,0]],[[0,2,3,1],[2,3,0,0],[0,1,0,0]],[[0,2,2,2],[2,3,0,0],[0,1,0,0]]]}
  ]);
  function project(cells, rows, cols) {
    const top = Array.from({length:rows},()=>Array(cols).fill(0)), front = Array(cols).fill(0), right = Array(rows).fill(0);
    for (const [x,y,z] of cells) {top[z][x]=1;front[x]=Math.max(front[x],y+1);right[rows-1-z]=Math.max(right[rows-1-z],y+1);}
    return {top,front,right};
  }
  const address = cell => cell.join(",");
  function remove(cells, target) {
    if (!cells.some(cell=>address(cell)===address(target))) throw new Error("Removal target is not occupied");
    return cells.filter(cell=>address(cell)!==address(target));
  }
  function solve(id, variant=0) {
    const definition = definitions.find(d=>d.sourceItemId===id);
    if (!definition || !Number.isSafeInteger(variant) || variant<0 || variant>=definition.pools.length) throw new Error("Invalid operation source or variant");
    const heights = definition.pools[variant], cells = models.cubes(heights), rows=heights.length, cols=heights[0].length;
    const original = project(cells,rows,cols);
    if (definition.operation==="remove-one-labelled-top") {
      const trials = definition.labelledColumns.map(([x,z],index)=>{
        const target=[x,heights[z][x]-1,z], after=project(remove(cells,target),rows,cols);
        return {label:String.fromCodePoint(0x3260+index),target,after,
          qualifies:definition.requestedViews.every(name=>JSON.stringify(original[name])===JSON.stringify(after[name]))};
      });
      return {definition,heights,cells,original,trials,answer:trials.filter(t=>t.qualifies).map(t=>t.label)};
    }
    let afterCells;
    if (definition.operation==="add-to-labelled-columns") {
      afterCells=cells.concat(definition.additions.flatMap(({column:[x,z],count})=>Array.from({length:count},(_,i)=>[x,heights[z][x]+i,z])));
    } else afterCells=definition.markedCells.reduce(remove,cells);
    const after=project(afterCells,rows,cols);
    return {definition,heights,cells,original,afterCells,after,answer:Object.fromEntries(definition.requestedViews.map(name=>[name,after[name]]))};
  }
  const api=freeze({definitions,project,remove,solve,registrationOnly:true,learnerReleaseVerified:false});
  if (typeof module!=="undefined") module.exports=api;
  if (typeof window!=="undefined") window.HSE_SOURCE_GRADE6_STACK_OPERATIONS=api;
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("./source-6-2-stack-operations.js"));
  } else if (typeof define === "function" && define.amd) {
    define(["./source-6-2-stack-operations.js"], factory);
  } else {
    root.HSE_SOURCE_GRADE6_STACK_OPERATION_QUESTION_CONTRACTS = factory(root.HSE_SOURCE_GRADE6_STACK_OPERATIONS);
  }
})(typeof window !== "undefined" ? window : globalThis, function (operations) {
  "use strict";
  if (!operations || typeof operations.solve !== "function" || !Array.isArray(operations.definitions)) {
    throw new Error("Stack operations must be loaded before question contracts");
  }
  const clone = value => Array.isArray(value) ? value.map(clone) :
    value && typeof value === "object" ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, clone(item)])) : value;
  function freeze(value) {
    if (value && (typeof value === "object" || typeof value === "function") && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  }
  const sourceIds = ["6-2-u3-e1-example-2", "6-2-u3-e1-mission-5", "6-2-u3-e1-mission-6"];
  const definitions = freeze(sourceIds.map(sourceItemId => {
    const source = operations.definitions.find(item => item.sourceItemId === sourceItemId);
    if (!source || source.pools.length !== 3) throw new Error("Expected three fixed models for each operation source");
    return { sourceItemId, variantCount: 3, levels: [0, 1, 2], sourceStepCount: sourceItemId.endsWith("mission-6") ? 4 : 3,
      sourceRef: clone(source), officialAnswerVerified: false };
  }));
  const labels = Array.from({ length: 7 }, (_, index) => String.fromCodePoint(0x3260 + index));
  const viewConvention = freeze({ heightRows: "back-to-front", heightColumns: "left-to-right",
    cellAxes: ["right", "up", "front"], topRows: "back-to-front", topColumns: "left-to-right",
    frontProfile: "left-to-right", rightProfile: "front-to-back", backProfile: "reverse-front",
    leftProfile: "reverse-right", preserveEmptyRowsAndColumns: true, removalGravity: false });
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const names = { top: "위", front: "앞", right: "오른쪽", back: "뒤", left: "왼쪽" };
  function viewsWithOpposites(views) {
    return { ...clone(views), back: views.front.slice().reverse(), left: views.right.slice().reverse() };
  }
  function heightsOf(cells, heights) {
    const result = heights.map(row => row.map(() => 0));
    for (const [x, y, z] of cells) result[z][x] = Math.max(result[z][x], y + 1);
    return result;
  }
  function generate(sourceItemId, variant, level) {
    const definition = definitions.find(item => item.sourceItemId === sourceItemId);
    if (!definition || !Number.isSafeInteger(variant) || variant < 0 || variant >= definition.variantCount ||
        !Number.isSafeInteger(level) || level < 0 || level > 2) throw new RangeError("Invalid operation source, variant or level");
    const result = operations.solve(sourceItemId, variant), source = definition.sourceRef;
    const before = viewsWithOpposites(result.original);
    const contract = { sourceItemId, variant, level, sourceRef: source, variantCount: 3, viewConvention,
      registrationOnly: true, officialAnswerVerified: false, learnerReleaseVerified: false,
      beforeHeights: clone(result.heights),
      givenSolid: { cells: clone(result.cells), labels: [], markedCells: [] },
      givenViews: {}, givenViewStages: {}, answerViews: {}, requestedViews: [],
      answerLabels: [], secondaryAnswerLabels: [], secondaryRequestedViews: [],
      reasoningSteps: [], sourceStepCount: definition.sourceStepCount };
    function give(name, stage, views) {
      contract.givenViews[name] = clone(views[name]);
      contract.givenViewStages[name] = stage;
    }
    let structuralChange;
    if (sourceItemId === sourceIds[0]) {
      contract.answerKind = "labels";
      contract.operation = { kind: source.operation, independentRemovals: true, removeCountPerTrial: 1 };
      contract.givenSolid.labels = result.trials.map(trial => ({ label: trial.label, cell: clone(trial.target) }));
      contract.requestedViews = ["front", "right"];
      contract.answerViews = { front: clone(before.front), right: clone(before.right) };
      contract.answerLabels = result.answer.slice();
      contract.removalTrials = result.trials.map(trial => {
        const afterCells = result.cells.filter(cell => !same(cell, trial.target));
        return { label: trial.label, removedCell: clone(trial.target), qualifies: trial.qualifies,
          changesTop: !same(before.top, trial.after.top), afterHeights: heightsOf(afterCells, result.heights),
          afterViews: viewsWithOpposites(trial.after) };
      });
      contract.promptText = `${level === 0 ? "쌓기나무로 만든 입체도형과 앞, 오른쪽에서 본 모양입니다." : "쌓기나무로 만든 입체도형입니다."} ${labels.join(", ")}의 쌓기나무를 각각 한 개씩 따로 빼었을 때, 앞과 오른쪽에서 본 모양이 모두 변하지 않는 쌓기나무의 기호를 모두 쓰시오.`;
      const collectStep = `두 모양이 모두 변하지 않는 기호는 ${contract.answerLabels.join(", ")}입니다.`;
      contract.reasoningSteps = level === 0 ?
        ["일곱 기호의 쌓기나무를 각각 한 개씩 따로 뺀 모양을 주어진 앞과 오른쪽 모양과 비교합니다.", collectStep] :
        ["일곱 기호의 쌓기나무를 각각 한 개씩 따로 뺀 모습을 생각합니다.",
          "각각 앞과 오른쪽에서 본 모양을 빼기 전과 비교합니다.", collectStep];
      contract.solutionText = `${contract.answerLabels.join(", ")}을 각각 하나씩 빼면 앞과 오른쪽에서 본 모양이 모두 변하지 않습니다. 나머지 기호의 쌓기나무를 빼면 둘 중 적어도 한 모양이 변합니다.`;
      if (level === 0) { give("front", "before", before); give("right", "before", before); }
      if (level === 2) {
        // TOP is a separate label question, never another condition on the primary answer set.
        contract.secondaryRequestedViews = ["top"];
        contract.secondaryAnswerLabels = contract.removalTrials.filter(trial => trial.qualifies && trial.changesTop).map(trial => trial.label);
        contract.promptText += " 또, 그 기호 중에서 위에서 본 모양이 변하는 쌓기나무의 기호를 모두 쓰시오.";
        const secondaryText = `그중 위에서 본 모양이 변하는 기호는 ${contract.secondaryAnswerLabels.join(", ")}입니다.`;
        contract.reasoningSteps.push(secondaryText);
        contract.solutionText += ` ${secondaryText}`;
      }
      structuralChange = ["빼기 전 앞과 오른쪽에서 본 모양을 함께 제공합니다.", "기호가 표시된 입체도형만 제공합니다.",
        "앞과 오른쪽 모양을 유지하는 기호를 찾은 뒤, 그중 위 모양이 변하는 기호를 따로 찾습니다."][level];
    } else {
      const after = viewsWithOpposites(result.after);
      contract.answerKind = "views";
      contract.afterHeights = heightsOf(result.afterCells, result.heights);
      if (sourceItemId === sourceIds[1]) {
        contract.operation = { kind: source.operation, additions: source.additions.map((addition, index) => ({
          label: labels[index], column: clone(addition.column), count: addition.count })) };
        contract.givenSolid.labels = source.additions.map(({ column: [x, z] }, index) => ({
          label: labels[index], cell: [x, result.heights[z][x] - 1, z] }));
        give("top", "before", before);
        if (level === 0) give("right", "before", before);
        contract.requestedViews = level === 2 ? ["right", "front"] : ["right"];
        contract.promptText = `쌓기나무로 만든 입체도형과 위에서 본 모양${level === 0 ? ", 더 쌓기 전 오른쪽에서 본 모양" : ""}입니다. ${labels[0]} 위에 쌓기나무 2개, ${labels[1]} 위에 쌓기나무 1개를 더 쌓았을 때, ${level === 2 ? "오른쪽과 앞에서 본 모양을 각각" : "오른쪽에서 본 모양을"} 그리시오.`;
        contract.reasoningSteps = level === 0 ?
          [`${labels[0]} 위에 쌓기나무 2개, ${labels[1]} 위에 쌓기나무 1개를 더 쌓습니다.`,
            "주어진 더 쌓기 전 오른쪽 모양에서 달라지는 부분을 확인하여, 더 쌓은 뒤 오른쪽 모양을 그립니다."] :
          [`${labels[0]} 위에 쌓기나무 2개를 더 쌓습니다.`, `${labels[1]} 위에 쌓기나무 1개를 더 쌓습니다.`,
            "더 쌓은 뒤 오른쪽에서 본 모양을 구합니다."];
        if (level === 2) contract.reasoningSteps.push("같은 입체도형을 앞에서 본 모양도 구합니다.");
        structuralChange = ["더 쌓기 전 오른쪽에서 본 모양도 함께 제공합니다.", "입체도형과 위에서 본 모양을 주고, 오른쪽 모양만 묻습니다.",
          "더 쌓는 조건은 그대로 두고 앞에서 본 모양도 묻습니다."][level];
      } else {
        contract.operation = { kind: source.operation, removeAllMarked: true, markedColor: "black" };
        contract.givenSolid.markedCells = clone(source.markedCells);
        contract.totalGiven = result.cells.length;
        contract.requestedViews = level === 0 ? ["front", "right"] : level === 1 ? ["top", "front", "right"] : ["top", "front", "right", "back", "left"];
        if (level === 0) give("top", "after", after);
        contract.promptText = `쌓기나무 ${contract.totalGiven}개로 만든 입체도형입니다. 검은색 쌓기나무 ${source.markedCells.length}개를 모두 빼었을 때, ${level === 0 ? "앞과 오른쪽" : level === 1 ? "위, 앞, 오른쪽" : "위, 앞, 오른쪽, 뒤, 왼쪽"}에서 본 모양을 각각 그리시오.${level === 0 ? " 검은색 쌓기나무를 모두 뺀 뒤 위에서 본 모양이 주어져 있습니다." : ""}`;
        contract.reasoningSteps = ["검은색 쌓기나무를 모두 빼고 남은 쌓기나무를 확인합니다.",
          ...contract.requestedViews.map(name => `${names[name]}에서 본 모양을 구합니다.`)];
        structuralChange = ["모두 뺀 뒤 위에서 본 모양을 주고, 앞과 오른쪽 모양만 묻습니다.", "전체 쌓기나무 수와 색칠된 입체도형을 주고 세 방향 모양을 묻습니다.",
          "빼는 조건은 그대로 두고 뒤와 왼쪽에서 본 모양도 묻습니다."][level];
      }
      contract.answerViews = Object.fromEntries(contract.requestedViews.map(name => [name, clone(after[name])]));
      contract.solutionText = `${contract.reasoningSteps.join(" ")} ${contract.requestedViews.map(name => names[name]).join(", ")}에서 본 모양은 정답 그림과 같습니다.`;
    }
    contract.difficultyDesign = { mode: ["easy", "source", "hard"][level], structuralChange,
      givenViews: Object.keys(contract.givenViews), requestedViews: contract.requestedViews.slice(),
      secondaryRequestedViews: contract.secondaryRequestedViews.slice(), empiricallyCalibrated: false };
    return freeze(contract);
  }
  return freeze({ definitions, generate, variantCount: 3, levels: [0, 1, 2], viewConvention, registrationOnly: true,
    officialAnswerVerified: false, learnerReleaseVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api = window.HSE_GENERATORS;
  const contracts = window.HSE_SOURCE_GRADE6_STACK_OPERATION_QUESTION_CONTRACTS;
  const names = {top:"위",front:"앞",right:"오른쪽",back:"뒤",left:"왼쪽"};
  const definitions = Object.freeze([
    {sourceItemId:"6-2-u3-e1-example-2",key:"sourceGrade6SecondSpaceE1StackRemovalLabels"},
    {sourceItemId:"6-2-u3-e1-mission-5",key:"sourceGrade6SecondSpaceE1StackAddViews"},
    {sourceItemId:"6-2-u3-e1-mission-6",key:"sourceGrade6SecondSpaceE1StackRemoveBlackViews"}
  ].map(Object.freeze));
  if (!api || !contracts) throw new Error("쌓기나무 연산과 문제 조건을 먼저 불러와야 합니다.");
  const F = window.HSE62_SOLID_FIGURES;
  if (!F) throw new Error("쌓기나무 입체 그림 그리개를 먼저 불러와야 합니다.");
  const label = {top:"위",front:"앞",right:"옆",back:"뒤",left:"왼쪽"};
  const ask = (keys, level) => keys.map(k => k === "right" && level === 2 ? "옆(오른쪽)" : label[k]).join(", ");
  function spec(values, key, minCols, minRows) {
    const top = key === "top", cols = Math.max(minCols, top ? values[0].length : values.length);
    const rows = top ? Math.max(minRows, values.length) : Math.max(minRows, Math.max(...values));
    return {cols, rows, filled: top ? F.topFilled(values) : F.frontFilled(values, rows)};
  }
  // 위·앞·옆 등 칸 묶음. id별로 원본 모양(꼬리표 배지·점선 상자)을 따른다.
  // items: [{k:"top"|"front"|…, values, filled}] — 같은 방향이 주어진 모양과 그릴 모양으로 두 번 나올 수 있다.
  function panels(id, items) {
    const mission6 = id.endsWith("mission-6");
    const list = items.map(({k, values, filled}) => {
      const s = spec(values, k, mission6 ? 4 : 3, mission6 ? 4 : 3);
      const item = {cols:s.cols, rows:s.rows, label:label[k], filled:filled ? s.filled : null};
      if (mission6 && k === "top") {
        item.right = 40; item.bottom = 34;
        item.extras = [(X,Y,W,H) => F.sideBadge(X+W+22, Y+H/2, "옆") + F.sideBadge(X+W/2, Y+H+22, "앞")];
      }
      return item;
    });
    return `<div class="source62-solid-views" data-phase="${items.some(i => i.filled) ? "filled" : "blank"}">${F.separateViews(list, mission6 ?
      {cell:26,pos:"above",badge:true,circle:true,outer:"dashed",inner:"dotted",fill:"#a8a8a8"} :
      {cell:30,pos:"above",badge:true,circle:false,outer:"dashed",inner:"dashed",fill:"#a8a8a8"})}</div>`;
  }
  function itemsOf(q, answerFilled) {
    const out = Object.entries(q.givenViews).map(([k, values]) => ({k, values, filled:true}));
    if (q.answerKind === "views") for (const [k, values] of Object.entries(q.answerViews)) out.push({k, values, filled:answerFilled});
    return out;
  }
  function figure(id, q, heights, withLabels) {
    if (id.endsWith("example-2")) return F.example12(heights, q.givenSolid.labels.map(l => [l.cell[0], l.cell[2]]));
    if (id.endsWith("mission-5")) return F.isoWithBadges(heights, {labels:withLabels ? q.givenSolid.labels.map(l => ({x:l.cell[0], z:l.cell[2], text:l.label})) : []});
    return F.isoWithBadges(heights, {dark:withLabels ? q.givenSolid.markedCells : []});
  }
  function promptText(id, q, level) {
    const L = q.givenSolid.labels.map(l => l.label), op = q.operation;
    if (id.endsWith("example-2")) {
      return `쌓기나무로 만든 오른쪽 모양에서 쌓기나무 1개를 빼내려고 합니다. 쌓기나무를 빼내어도 앞과 옆에서 본 모양이 달라지지 않는 곳의 기호를 모두 쓰세요.` +
        (level === 0 ? " 빼기 전 앞과 옆에서 본 모양이 그려져 있습니다." : "") +
        (level === 2 ? " 또, 그 기호 중에서 위에서 본 모양이 변하는 곳의 기호를 모두 쓰세요." : "");
    }
    if (id.endsWith("mission-5")) {
      const a = op.additions;
      return `다음은 쌓기나무로 쌓은 모양과 위에서 본 모양입니다.${level === 0 ? " 더 쌓기 전 옆에서 본 모양도 그려져 있습니다." : ""} 쌓기나무를 ${a[0].label}에 ${a[0].count}개, ${a[1].label}에 ${a[1].count}개를 더 쌓아 올렸을 때 ${level === 2 ? "옆과 앞" : "옆"}에서 본 모양을 그려 보세요.`;
    }
    return `다음은 쌓기나무 ${q.totalGiven}개로 쌓은 모양입니다. 색칠된 쌓기나무 ${q.givenSolid.markedCells.length}개를 빼내었을 때 ${ask(q.requestedViews, level)}에서 본 모양을 각각 그려 보세요.` +
      (level === 0 ? " 색칠된 쌓기나무를 모두 뺀 뒤 위에서 본 모양이 주어져 있습니다." : "");
  }
  function build(d, pool, level) {
    const q = contracts.generate(d.sourceItemId,pool,level), id = d.sourceItemId;
    const given = Object.keys(q.givenViews).length ? q.givenViews : {};
    const answerKeys = Object.keys(q.answerViews);
    const picBefore = figure(id, q, q.beforeHeights, true);
    const text = `<p class="source62-solid-text">${promptText(id,q,level)}</p>`;
    let problem;
    const shownItems = itemsOf(q, false);
    const viewsBlock = shownItems.length ? panels(id, shownItems) : "";
    if (id.endsWith("mission-6")) {
      problem = text + `<div class="source62-solid-row source62-operation-picture" data-draw="1" data-source="${id}">${picBefore}<span class="source62-solid-arrow" aria-hidden="true">&#x2794;</span>${viewsBlock}</div>`;
    } else if (id.endsWith("mission-5")) {
      problem = `<div class="source62-solid-split source62-operation-picture" data-draw="1" data-source="${id}">${text}<div class="source62-solid-fig">${picBefore}</div></div>${viewsBlock}`;
    } else {
      problem = `<div class="source62-solid-split source62-operation-picture" data-source="${id}">${text}<div class="source62-solid-fig">${picBefore}</div></div>` + (viewsBlock ? `<p class="source62-solid-hint-none"></p>${viewsBlock}` : "");
    }
    const labels = q.answerKind === "labels" ? `<p class="source62-operation-label-answer">${level === 2 ? "(1) " : ""}${q.answerLabels.join(", ")}${level === 2 ? `<br>(2) ${q.secondaryAnswerLabels.join(", ")}` : ""}</p>` : "";
    const after = q.answerKind === "views" ? `<div class="source62-operation-after">${figure(id, q, q.afterHeights, false)}</div>` : "";
    return {
      prompt:problem,
      answer:q.answerKind === "labels" ? q.answerLabels.join(", ")+(level===2 ? ` / ${q.secondaryAnswerLabels.join(", ")}` : "") : "그림 참조",
      answerKeyVisual:true,
      answerVisual:`<div class="source62-operation-answer" data-answer-source="${id}" data-print-weight="compact">${labels}${after}${answerKeys.length ? panels(id, answerKeys.map(k => ({k, values:q.answerViews[k], filled:true}))) : ""}</div>`,
      solution:q.solutionText.replace(/오른쪽/g, "옆"),
      difficultyDesign:q.difficultyDesign,
      difficultyLevel:level,difficultyRank:level,difficultyOffset:level-1,sourceDifficultyRank:1,
      reasoningSteps:q.reasoningSteps.length,sourceStepCount:q.sourceStepCount,difficultyStepDelta:q.reasoningSteps.length-q.sourceStepCount,
      publisherAnswerVerified:false,handwrittenAnswerVerified:false
    };
  }
  const previousKey=api.generatorKey, previousGenerate=api.generate;
  const owned = type => definitions.some(d=>d.sourceItemId===type?.sourceItemId || d.key===type?.generatorKey);
  const resolve = type => definitions.find(d=>d.sourceItemId===type?.sourceItemId && (!type.generatorKey || type.generatorKey===d.key));
  api.generatorKey = type => { const d=resolve(type);return d ? type.reviewLocked ? "" : d.key : owned(type) ? "" : previousKey(type); };
  api.generate = (type,rank,offset,seed,variant=0) => {
    const d=resolve(type);
    if (!d) return owned(type) ? null : previousGenerate(type,rank,offset,seed,variant);
    if (type.reviewLocked) return null;
    offset ??= 0;
    if (![-1,0,1].includes(offset) || !Number.isSafeInteger(variant) || variant<0) throw new Error("쌓기나무 문항의 난이도 또는 변형 번호가 올바르지 않습니다.");
    const level=offset+1,pool=variant%3;
    return {...build(d,pool,level),sourceItemId:d.sourceItemId,generator:d.key,levelRank:rank,generationMode:"fixed-verified-pool",
      verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${d.sourceItemId}:v${pool}`,
      variantProvenance:pool===0 && level===1 ? "source-values" : "source-structure-variant"};
  };
  for (const d of definitions) if (!api.names.includes(d.key)) api.names.push(d.key);
  window.HSE_SOURCE_GRADE6_STACK_OPERATION_QUESTIONS=Object.freeze({definitions,panels,registrationOnly:true});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
