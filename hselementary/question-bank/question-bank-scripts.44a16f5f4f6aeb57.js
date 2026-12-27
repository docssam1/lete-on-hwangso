
try {
// 2026-12-13: 6-2 실력 예제 3-3의 읽을 수 있는 원문 도식만 잠금 상태로 등록한다.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH35;
  if (!batch) throw new Error("6-2 실력 원문 35차 등록 전에 검수 묶음을 불러와야 합니다.");
  const review = batch.items.find(item => item.sourceItemId === "6-2s-u5-e3-example-3");
  if (!review || !review.sourceReadable || review.verified) throw new Error("예제 3-3의 읽을 수 있는 잠금 검수 상태가 없습니다.");

  const prompt = `<p>오른쪽 트랙 모양의 도형에서 색칠한 부분의 넓이는 몇 cm²인가? (원주율:3.14)</p><svg viewBox="0 0 440 190" role="img" aria-label="안쪽 지름 30cm, 위아래 폭 10cm인 트랙 모양 도형. 직선 구간은 100cm이며 트랙 부분이 점무늬로 색칠되어 있다." xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:8px auto"><defs><pattern id="source62u5e3e3-track-dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".75" fill="#666"/></pattern></defs><path d="M112 24H312A50 50 0 0 1 312 124H112A50 50 0 0 1 112 24Z M112 44H312A30 30 0 0 1 312 104H112A30 30 0 0 1 112 44Z" fill="url(#source62u5e3e3-track-dots)" fill-rule="evenodd" stroke="#222" stroke-width="2"/><path d="M112 44V104M312 44V104" fill="none" stroke="#222" stroke-width="1.5" stroke-dasharray="2 4"/><path d="M120 44Q137 59 137 74Q137 89 120 104" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="2 4"/><circle cx="112" cy="74" r="2.5" fill="#222"/><circle cx="312" cy="74" r="2.5" fill="#222"/><text x="143" y="79" font-size="14">30 cm</text><text x="124" y="40" font-size="13">10 cm</text><text x="124" y="120" font-size="13">10 cm</text><path d="M112 140 Q212 160 312 140" fill="none" stroke="#222" stroke-width="1.4" stroke-dasharray="2 4"/><text x="212" y="166" text-anchor="middle" font-size="14">100 cm</text></svg>`;
  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
    prompt,
    answer: "",
    solution: "",
    sourceItemId: review.sourceItemId,
    sourceStructurePreserved: true,
    sourceExact: true,
    independentAnswerCalculated: true,
    handwrittenAnswerMatches: false,
    publisherAnswerVerified: false,
    officialAnswerVerified: false,
    automaticGrading: false,
    resultContract: "single-value"
  };
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 6단원 원문 검수 묶음 1에서 대조한 원문만 등록한다.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH37;
  if (!batch) throw new Error("6-2 실력 원문 37차 등록 전에 검수 묶음을 불러와야 합니다.");

  const P = body => `<p>${body}</p>`;
  const svg = (viewBox, label, body, width = 360) => `<svg viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${width}px;height:auto;display:block;margin:10px auto;font-family:inherit">${body}</svg>`;
  const F = (id, label) => `<g id="${id}" fill="none" stroke="#222" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${label}</g>`;

  const rollers = svg("0 0 270 180", "손잡이가 아래 왼쪽으로 이어진 비스듬한 원기둥 모양 롤러", `
    <path d="M91 37L148 94L174 120L137 144L117 120L147 101" fill="none" stroke="#222" stroke-width="2.2"/>
    <path d="M148 94L137 144L105 164L95 151L117 120" fill="none" stroke="#222" stroke-width="2.2"/>
    <path d="M105 164L92 172" stroke="#222" stroke-width="3"/><rect x="64" y="159" width="34" height="14" rx="5" fill="#666" stroke="#222" stroke-width="1.5" transform="rotate(-28 81 166)"/>
    <path d="M91 37L117 16L181 81L148 94Z" fill="#fff" stroke="#222" stroke-width="2"/>
    <path d="M91 37L148 94L137 144L80 87Z" fill="#ddd" stroke="#222" stroke-width="2"/>
    <path d="M148 94L181 81L169 130L137 144Z" fill="#bbb" stroke="#222" stroke-width="2"/>
    <ellipse cx="91" cy="37" rx="15" ry="24" fill="#fff" stroke="#222" stroke-width="2" transform="rotate(-45 91 37)"/>
    <ellipse cx="148" cy="94" rx="15" ry="24" fill="#ccc" stroke="#222" stroke-width="2" transform="rotate(-45 148 94)"/>
    <path d="M91 37L148 94" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/><text x="158" y="67" font-size="15" fill="#222" stroke="none" transform="rotate(45 158 67)">15 cm</text>`);
  const cylindersPair = svg("0 0 300 170", "높이가 다른 두 원기둥 ㄱ과 ㄴ", `
    <g fill="#fff" stroke="#222" stroke-width="2"><path d="M45 74a34 12 0 0 1 68 0v56a34 12 0 0 1-68 0z"/><ellipse cx="79" cy="74" rx="34" ry="12"/><path d="M177 40a34 12 0 0 1 68 0v90a34 12 0 0 1-68 0z"/><ellipse cx="211" cy="40" rx="34" ry="12"/></g>
    <path d="M38 74v56M255 40v90" stroke="#555" stroke-width="1.5" stroke-dasharray="3 4"/><text x="10" y="110" font-size="15">8 cm</text><text x="253" y="91" font-size="15">12 cm</text><text x="79" y="158" text-anchor="middle" font-size="16">ㄱ</text><text x="211" y="158" text-anchor="middle" font-size="16">ㄴ</text>`);
  const cylinderNet = svg("0 0 300 210", "원기둥의 전개도, 직사각형과 위아래 밑면 원 두 개", `
    <rect x="50" y="54" width="190" height="100" fill="#f4f4f4" stroke="#222" stroke-width="2"/>
    <circle cx="78" cy="54" r="28" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="212" cy="154" r="28" fill="#fff" stroke="#222" stroke-width="2"/>
    <path d="M50 54H240M50 154H240" stroke="#222" stroke-width="2"/><text x="78" y="18" text-anchor="middle" font-size="14">15.7 cm</text>`);
  const cylinderRadiusNet = svg("0 0 360 300", "원기둥 전개도, 세로 직사각형에 좌우 밑면 원 두 개가 붙어 있고 11cm와 18.84cm가 표시되어 있다", `
    <rect x="112" y="36" width="136" height="230" fill="#eee" stroke="#222" stroke-width="2"/>
    <circle cx="75" cy="65" r="36" fill="#ddd" stroke="#222" stroke-width="2"/><circle cx="285" cy="65" r="36" fill="#ddd" stroke="#222" stroke-width="2"/>
    <path d="M112 32Q180 2 248 32" fill="none" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/><text x="180" y="20" text-anchor="middle" font-size="15">11 cm</text><text x="180" y="160" text-anchor="middle" font-size="15">18.84 cm</text>`);
  const sixCylinders = svg("0 0 480 190", "높이 8cm인 원기둥 여섯 개가 옆면을 맞대어 일렬로 붙어 있다", `
    <g fill="#eee" stroke="#222" stroke-width="1.7">${Array.from({length: 6}, (_, i) => { const x = 28 + i * 64; return `<rect x="${x}" y="64" width="64" height="78"/><ellipse cx="${x + 32}" cy="64" rx="32" ry="12" fill="#fff"/><path d="M${x} 142a32 12 0 0 0 64 0" fill="#ddd"/>`; }).join("")}</g>
    <path d="M59 64v-20" stroke="#222" stroke-width="1.5"/><text x="68" y="40" font-size="14">3 cm</text><text x="424" y="108" font-size="14">8 cm</text>`);
  const netRectangleCircle = svg("0 0 360 230", "원기둥 전개도 직사각형의 네 꼭짓점과 위아래 밑면", `
    <rect x="44" y="74" width="272" height="82" fill="#eee" stroke="#222" stroke-width="2"/>
    <circle cx="104" cy="74" r="30" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="258" cy="156" r="30" fill="#fff" stroke="#222" stroke-width="2"/>
    <text x="44" y="68" font-size="16">ㄱ</text><text x="316" y="68" font-size="16">ㄴ</text><text x="316" y="176" font-size="16">ㄷ</text><text x="44" y="176" font-size="16">ㄹ</text>
    `);
  const bankNet = svg("0 0 300 310", "한 변 31.4cm인 정사각형 안에 세 가로 구획과 대각 위치의 두 밑면 원이 있는 원기둥 전개도", `
    <rect x="35" y="25" width="230" height="230" fill="#eee" stroke="#222" stroke-width="2"/>
    <path d="M35 102H265M35 178H265" fill="none" stroke="#222" stroke-width="1.7"/>
    <circle cx="73" cy="63" r="38" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="227" cy="217" r="38" fill="#fff" stroke="#222" stroke-width="2"/>
    <path d="M35 255H265" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/><text x="150" y="281" text-anchor="middle" font-size="15">31.4 cm</text>`);
  const bugCylinder = svg("0 0 320 260", "점 ㄱ과 ㄴ 및 40cm 표식이 있는 세로 원기둥", `
    <path d="M94 44a62 22 0 0 1 124 0v154a62 22 0 0 1-124 0z" fill="#555" stroke="#222" stroke-width="2"/><ellipse cx="156" cy="44" rx="62" ry="22" fill="#444" stroke="#222" stroke-width="2"/><path d="M94 198a62 22 0 0 0 124 0" fill="none" stroke="#222" stroke-width="2" stroke-dasharray="4 5"/>
    <path d="M156 198L218 198" stroke="#222" stroke-width="1.7"/><circle cx="156" cy="198" r="3" fill="#222"/><text x="218" y="218" font-size="15">40 cm</text><text x="87" y="40" font-size="15">ㄱ</text><text x="84" y="211" font-size="15">ㄴ</text>`);
  const rollerMission = svg("0 0 340 210", "비스듬한 원기둥 페인트 롤러와 연결된 꺾인 손잡이", `
    <path d="M105 78L92 110L117 143L157 120L174 130" fill="none" stroke="#222" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <rect x="165" y="123" width="42" height="18" rx="6" fill="#555" stroke="#222" stroke-width="1.5" transform="rotate(-28 186 132)"/>
    <path d="M100 53L213 25L229 64L116 92Z" fill="#ddd" stroke="#222" stroke-width="2"/>
    <path d="M100 53L118 36L231 8L213 25Z" fill="#fff" stroke="#222" stroke-width="2"/>
    <path d="M213 25L231 8L247 47L229 64Z" fill="#bbb" stroke="#222" stroke-width="2"/>
    <ellipse cx="100" cy="53" rx="12" ry="23" fill="#eee" stroke="#222" stroke-width="2" transform="rotate(-14 100 53)"/><ellipse cx="229" cy="47" rx="12" ry="23" fill="#bbb" stroke="#222" stroke-width="2" transform="rotate(-14 229 47)"/>
    <path d="M102 50L214 22" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/><text x="150" y="29" font-size="14" transform="rotate(-14 150 29)">18 cm</text><text x="244" y="68" font-size="14">3 cm</text>`);
  const coneNet20 = svg("0 0 400 270", "한 변 20cm 정사각형 안에 내접원과 오른쪽 아래 색칠된 사분원, 밑면 지름 5cm 표시", `
    <rect x="30" y="24" width="230" height="230" fill="none" stroke="#222" stroke-width="2"/><circle cx="145" cy="139" r="115" fill="none" stroke="#555" stroke-width="1.7" stroke-dasharray="4 4"/>
    <path d="M145 139L260 139A115 115 0 0 1 145 254Z" fill="#777" stroke="#222" stroke-width="1.5"/><path d="M145 24V254M30 139H260" fill="none" stroke="#555" stroke-width="1.5" stroke-dasharray="3 4"/>
    <text x="8" y="145" font-size="15">20 cm</text><rect x="318" y="92" width="54" height="62" fill="none" stroke="#222" stroke-width="1.5"/><circle cx="345" cy="123" r="24" fill="#777" stroke="#222" stroke-width="1.5"/><text x="310" y="130" text-anchor="end" font-size="14">5 cm</text>`);
  const tapedCylinder = svg("0 0 300 260", "테이프가 여러 바퀴 감긴 원기둥", `
    <path d="M76 46a70 24 0 0 1 140 0v158a70 24 0 0 1-140 0z" fill="#eee" stroke="#222" stroke-width="2"/><ellipse cx="146" cy="46" rx="70" ry="24" fill="#fff" stroke="#222" stroke-width="2"/>
    <path d="M76 84a70 24 0 0 0 140 0M76 124a70 24 0 0 0 140 0M76 164a70 24 0 0 0 140 0" fill="none" stroke="#222" stroke-width="5"/><path d="M76 84a70 24 0 0 1 140 0M76 124a70 24 0 0 1 140 0M76 164a70 24 0 0 1 140 0" fill="none" stroke="#222" stroke-width="1.5"/>`);
  const wireCones = svg("0 0 410 220", "철사로 만든 원뿔 모양 2개. 왼쪽은 꼭짓점에서 내려오는 철사가 3개이고 모선이 22cm, 오른쪽은 4개이고 모선이 20cm", `
    <g fill="none" stroke="#222" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="92" cy="172" rx="63" ry="25"/><path d="M92 40L29 172M92 40L155 172M92 40L84 196.8"/><ellipse cx="300" cy="172" rx="54" ry="21"/><path d="M300 48L246 172M300 48L354 172M300 48L282 191.8M300 48L316 151.9"/></g>
    <g fill="none" stroke="#555" stroke-width="1.5" stroke-dasharray="2 4"><path d="M97 40Q138 50 147 90M157 114Q163 140 157 168"/><path d="M305 48Q342 58 351 90M361 114Q364 142 357 169"/></g>
    <text x="132" y="107" font-size="15" fill="#222">22 cm</text><text x="338" y="107" font-size="15" fill="#222">20 cm</text>`);
  const cone10 = svg("0 0 280 220", "모선 10cm, 밑면 반지름 2.5cm인 원뿔", `
    <path d="M138 24L50 168M138 24L226 168" fill="none" stroke="#222" stroke-width="2"/><path d="M50 168A88 25 0 0 1 226 168" fill="none" stroke="#222" stroke-width="1.7" stroke-dasharray="4 4"/><path d="M226 168A88 25 0 0 1 50 168" fill="none" stroke="#222" stroke-width="2"/><path d="M138 168H226" stroke="#222" stroke-width="1.6"/><text x="187" y="88" font-size="15">10 cm</text><text x="148" y="192" font-size="14">2.5 cm</text>`);
  const rollingCone = svg("0 0 360 270", "원뿔이 점 O를 중심으로 원을 그리며 굴러가는 그림", `
    <circle cx="180" cy="132" r="100" fill="none" stroke="#222" stroke-width="2" stroke-dasharray="4 5"/>
    <path d="M80 132L154 105a26 18 0 0 1 0 54Z" fill="#777" stroke="#222" stroke-width="2"/><ellipse cx="80" cy="132" rx="11" ry="27" fill="#ddd" stroke="#222" stroke-width="2"/><circle cx="180" cy="132" r="3.5" fill="#222"/><text x="190" y="138" font-size="16">O</text><path d="M80 132L180 132" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/>`);
  const coneSectorNet = svg("0 0 500 260", "왼쪽 원뿔과 오른쪽 옆면 전개도, 원뿔의 A와 B 및 전개도의 O, A, B", `
    <path d="M102 34L48 166M102 34L156 166" fill="none" stroke="#222" stroke-width="2"/><path d="M48 166A54 19 0 0 1 156 166" fill="none" stroke="#222" stroke-width="1.6" stroke-dasharray="3 4"/><path d="M156 166A54 19 0 0 1 48 166" fill="none" stroke="#222" stroke-width="2"/><text x="38" y="185" font-size="15">A</text><text x="158" y="185" font-size="15">B</text>
    <path d="M350 28L252 164A170 170 0 0 0 448 164Z" fill="#fff" stroke="#222" stroke-width="2"/><path d="M350 28L252 164M350 28L448 164M252 164H448M350 28V194" fill="none" stroke="#222" stroke-width="1.6"/><path d="M252 164A170 170 0 0 0 448 164" fill="none" stroke="#222" stroke-width="2"/><text x="238" y="170" font-size="15">A</text><text x="445" y="170" font-size="15">A</text><text x="343" y="220" font-size="15">B</text><text x="350" y="20" font-size="15">O</text>`);
  const coneSectorAndBase = svg("0 0 370 300", "원뿔 모선의 부채꼴 전개도와 아래쪽 밑면 원", `
    <path d="M180 30L65 112A115 115 0 0 0 295 112Z" fill="#888" stroke="#222" stroke-width="2"/><path d="M180 30L65 112M180 30L295 112" stroke="#222" stroke-width="2"/><circle cx="180" cy="193" r="48" fill="#888" stroke="#222" stroke-width="2"/>`);
  const missionCone = svg("0 0 300 230", "원뿔 밑면 뒤쪽 숨은 선을 점선으로 나타낸 그림", `
    <path d="M148 25L45 168M148 25L251 168" fill="none" stroke="#222" stroke-width="2"/><path d="M45 168A103 25 0 0 1 251 168" fill="none" stroke="#222" stroke-width="1.7" stroke-dasharray="4 4"/><path d="M251 168A103 25 0 0 1 45 168" fill="none" stroke="#222" stroke-width="2"/>`);
  const coneDottedCircle = svg("0 0 360 290", "원뿔이 점선 원을 그리며 꼭짓점 O를 중심으로 회전하는 그림", `
    <circle cx="184" cy="143" r="108" fill="none" stroke="#222" stroke-width="2" stroke-dasharray="4 5"/><path d="M76 143L160 114a28 21 0 0 1 0 58Z" fill="#777" stroke="#222" stroke-width="2"/><ellipse cx="76" cy="143" rx="12" ry="29" fill="#ddd" stroke="#222" stroke-width="2"/><circle cx="184" cy="143" r="3.5" fill="#222"/><text x="194" y="149" font-size="16">O</text><path d="M76 143L184 143" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/><text x="60" y="105" font-size="14">8 cm</text>`);
  const antCone = svg("0 0 320 280", "모선 16cm와 밑면 반지름 8cm, 60도 표식이 있는 원뿔", `
    <path d="M159 26L48 206a111 30 0 0 0 222 0Z" fill="#eee" stroke="#222" stroke-width="2"/><path d="M159 26L214 206L270 206Z" fill="#888" stroke="none"/><ellipse cx="159" cy="206" rx="111" ry="30" fill="none" stroke="#222" stroke-width="2" stroke-dasharray="4 4"/><path d="M159 26L159 206M159 206L48 206" stroke="#555" stroke-width="1.6" stroke-dasharray="4 4"/><path d="M48 206L159 26L270 206" fill="none" stroke="#222" stroke-width="3"/><path d="M48 206A35 18 0 0 1 78 188" fill="none" stroke="#222" stroke-width="1.5"/><path d="M154 201h10v10h-10Z" fill="none" stroke="#222" stroke-width="1.3"/><text x="87" y="111" font-size="15">16 cm</text><text x="90" y="196" font-size="15">60°</text><text x="56" y="235" font-size="14">8 cm</text>`);

  const entries = {
    "6-2s-u6-e1-exploration": {
      prompt: P("오른쪽과 같이 밑면의 반지름이 2cm이고 높이가 15cm인 원기둥 모양의 롤러가 있다. 이 롤러로 넓이가 2826cm²인 직사각형 모양의 벽을 칠하려고 한다. 이 벽을 모두 칠하려면 롤러는 적어도 몇 바퀴 굴려야 하는가? (원주율: 3.14)") + rollers,
      answer: "15바퀴",
      solution: P("롤러가 한 바퀴 굴러갈 때 칠하는 넓이는 밑면의 둘레와 높이의 곱이다. 벽의 넓이를 한 바퀴에 칠하는 넓이로 나누어 필요한 바퀴 수를 구한다.")
    },
    "6-2s-u6-e1-example-1": {
      prompt: P("오른쪽 그림과 같이 높이가 각각 8cm, 12cm인 원기둥 ㄱ, ㄴ가 있다. 이 원기둥을 펼쳤을 때 옆면의 넓이가 168cm²로 같다면 한 밑면의 둘레는 어느 것이 몇 cm 더 긴지 구하여라.") + cylindersPair,
      answer: "ㄱ 원기둥, 7cm",
      solution: P("옆면의 넓이를 높이로 나누어 각 원기둥의 밑면 둘레를 구한 뒤 차를 비교한다.")
    },
    "6-2s-u6-e1-example-2": {
      prompt: P("오른쪽 원기둥의 전개도에서 한 밑면의 둘레는 15.7cm이고 옆면의 넓이는 78.5cm²이다. 전개도를 접어서 만든 원기둥의 높이는 몇 cm인가? (원주율: 3.14)") + cylinderNet,
      answer: "5cm",
      solution: P("원기둥의 높이는 옆면의 넓이를 밑면의 둘레로 나누어 구한다.")
    },
    "6-2s-u6-e1-example-4": {
      prompt: P("밑면의 반지름이 3cm이고 높이가 8cm인 원기둥 6개가 있다. 이 원기둥 6개를 오른쪽 그림과 같이 맞닿게 붙여 옆면을 포장지로 감싸서 붙이려고 한다. 필요한 포장지의 넓이는 몇 cm²인가? (단, 겹쳐서 붙이는 부분은 생각하지 않으며 원주율은 3.14로 계산한다.)") + sixCylinders,
      answer: "",
      solution: ""
    },
    "6-2s-u6-e1-mission-1": {
      prompt: P("다음 원기둥의 전개도에서 한 밑면의 둘레는 31.4cm이고, 높이가 8cm일 때, 직사각형 ㄱㄴㄷㄹ의 둘레의 길이를 구하여라. (원주율: 3.14)") + netRectangleCircle,
      answer: "78.8cm",
      solution: P("전개도의 직사각형의 가로는 한 밑면의 둘레와 같고 세로는 원기둥의 높이와 같다. 직사각형의 둘레는 가로와 세로의 합의 두 배이다.")
    },
    "6-2s-u6-e1-mission-2": {
      prompt: P("다음 그림과 같이 밑면의 반지름이 5cm인 원기둥 모양의 저금통을 만들려고 한 변이 31.4cm인 정사각형 모양의 전개도를 그렸다. 저금통의 높이를 구하여라.") + bankNet,
      answer: "11.4cm",
      solution: P("정사각형의 한 변에서 위아래 밑면의 지름을 빼면 원기둥의 높이가 된다.")
    },
    "6-2s-u6-e1-mission-3": {
      prompt: P("원기둥의 ㄴ 지점에 벌레가 있다. 이 벌레가 원기둥의 옆면을 45° 각도를 유지하면서 일직선으로 기어 올라가 ㄱ 지점에 도착하면 옆면을 한 바퀴 돌게 된다. 원기둥의 높이를 구하여라. (원주율: 3.14)") + bugCylinder,
      answer: "251.2cm",
      solution: P("옆면을 펼치면 벌레가 기어간 선은 직사각형의 대각선이 된다. 45°를 이루므로 직사각형의 높이는 한 밑면의 둘레와 같다. 밑면의 반지름으로 둘레를 구한다.")
    },
    "6-2s-u6-e1-mission-4": {
      prompt: P("다음과 같은 원기둥 모양의 롤러가 있다. 이 롤러에 페인트를 묻혀 벽에 대고 한 방향으로 7바퀴 굴렸다. 페인트가 묻은 벽의 넓이를 구하여라. (원주율: 3)") + rollerMission,
      answer: "2268cm²",
      solution: P("한 바퀴에 페인트가 묻는 넓이는 롤러의 길이와 밑면의 둘레의 곱이다. 이 넓이에 굴린 바퀴 수를 곱한다.")
    },
    "6-2s-u6-e1-mission-5": {
      prompt: P("다음 원기둥의 전개도를 보고 원기둥의 한 밑면의 반지름을 구하여라. (원주율: 3.14)") + cylinderRadiusNet,
      answer: "3cm",
      solution: P("직사각형의 옆면 길이 18.84cm가 밑면의 둘레와 같으므로, 밑면의 반지름은 둘레를 원주율로 나눈 값의 절반이다.")
    },
    "6-2s-u6-e1-mission-6": {
      prompt: P("반지름이 10cm인 원기둥을 다음 그림과 같이 밑면과 평행하게 테이프로 감으려고 한다. 테이프 314cm로는 원기둥을 몇 번 감을 수 있는가? (원주율: 3.14)") + tapedCylinder,
      answer: "5번",
      solution: P("한 바퀴에 필요한 테이프 길이는 밑면의 둘레이므로, 전체 테이프 길이를 한 바퀴의 길이로 나눈다.")
    },
    "6-2s-u6-e2-example-1": {
      prompt: P("철사를 사용하여 오른쪽 그림과 같이 서로 다른 원뿔 모양 2개를 만들었다. 두 원뿔 모양을 만드는 데 사용한 철사의 길이가 각각 128.8cm로 같았다면 두 원뿔 모양에서 원 모양을 만드는 데 사용한 철사의 길이의 차는 몇 cm인가? (원주율: 3.14)") + wireCones,
      answer: "14cm",
      solution: P("왼쪽 원뿔은 모선에 22cm 철사 3개를 썼으므로 원 모양에 쓴 철사는 128.8−22×3=62.8cm이다. 오른쪽 원뿔은 20cm 철사 4개를 썼으므로 128.8−20×4=48.8cm이다. 따라서 차는 62.8−48.8=14cm이다.")
    },
    "6-2s-u6-e2-example-2": {
      prompt: P("오른쪽 그림은 모선의 길이가 10cm, 밑면의 반지름의 길이가 2.5cm인 원뿔이다. 이 원뿔의 옆면을 전개도로 나타내면 중심각의 크기는 몇 도인가? (원주율: 3.14)") + cone10,
      answer: "90°",
      solution: P("옆면 전개도의 부채꼴 호의 길이는 밑면의 둘레와 같다. 부채꼴의 중심각은 밑면 둘레와 모선 길이인 원의 둘레의 비로 구한다.")
    },
    "6-2s-u6-e2-example-3": {
      prompt: P("오른쪽 그림은 밑면의 둘레의 길이가 62.8cm인 원뿔을 평면 위에서 굴려서 도형을 만들었다. 원뿔은 점 O를 중심으로 3회전하여 처음의 위치에 돌아왔다면 모선의 길이는 몇 cm인가? (원주율: 3.14)") + rollingCone,
      answer: "",
      solution: ""
    },
    "6-2s-u6-e2-example-4": {
      prompt: P("오른쪽 그림은 원뿔과 원뿔의 옆면의 전개도이다. 점 A에서 출발하여 옆면을 한 바퀴 돌아 다시 A에 돌아오는 곡선 중에서 가장 짧은 곡선을 전개도에 나타내어라.") + coneSectorNet,
      answer: "",
      solution: ""
    },
    "6-2s-u6-e2-mission-1": {
      prompt: P("다음 그림은 원뿔의 한 모선과 밑면인 원을 잘라서 펼쳐 놓은 것이다. 이 그림의 전체 둘레는 84.8cm이고 밑면의 둘레는 30.5cm이다. 원뿔의 모선의 길이는 몇 cm인가? (원주율: 3.14)") + coneSectorAndBase,
      answer: "11.9cm",
      solution: P("전체 둘레에서 부채꼴 호와 밑면 원의 둘레를 빼면 모선 두 개의 길이가 남는다. 남은 길이를 2로 나눈다.")
    },
    "6-2s-u6-e2-mission-2": {
      prompt: P("다음 그림은 모선의 길이가 12cm, 밑면의 반지름의 길이가 4cm인 원뿔이다. 이 원뿔의 옆면을 전개도로 나타내면 중심각의 크기는 몇 도인가? (원주율: 3.14)") + missionCone,
      answer: "120°",
      solution: P("밑면의 둘레는 8πcm이고 모선 길이 12cm인 원의 둘레는 24πcm이다. 두 길이의 비는 1:3이므로 전개도의 중심각은 360°의 1/3이다.")
    },
    "6-2s-u6-e2-mission-3": {
      prompt: P("밑면의 반지름의 길이가 8cm인 원뿔은 원뿔의 꼭짓점을 중심으로 하여 3바퀴 돌면 다음 그림과 같은 점선으로 된 원을 그리며 처음 장소로 돌아온다고 한다. 이때, 원뿔의 옆면을 전개도로 나타내면 그 중심각의 크기는 몇 도인가? (원주율: 3.14)") + coneDottedCircle,
      answer: "120°",
      solution: P("세 바퀴에 해당하는 회전각이 한 바퀴의 각도이므로 전개도의 중심각은 360°를 3으로 나누어 구한다.")
    },
    "6-2s-u6-e2-mission-5": {
      prompt: P("다음 그림과 같이 정사각형 모양의 종이 위에 도형을 그린 후 색칠한 부분을 오려서 원뿔의 전개도를 만들었다. 전개도로 만든 원뿔의 모선의 길이를 구하여라. (원주율: 3.14)") + coneNet20,
      answer: "10cm",
      solution: P("색칠한 옆면 전개도는 반지름이 정사각형의 반인 부채꼴이므로 그 반지름이 원뿔의 모선 길이이다.")
    },
    "6-2s-u6-e2-mission-6": {
      prompt: P("다음과 같은 원뿔을 개미가 굵은 선을 따라 올라갔다가 내려왔다. 개미가 움직인 거리는 몇 cm인가? (단, 개미의 크기는 무시한다.)") + antCone,
      answer: "32cm",
      solution: P("굵은 선은 길이가 16cm인 모선을 따라 올라간 뒤 같은 길이의 모선을 따라 내려오는 경로이다.")
    }
  };

  root.HSE_SILRYEOK_BATCH37_ORIGINALS = entries;
  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const review of batch.items) {
    if (review.sourceReadable === false) continue;
    const item = entries[review.sourceItemId];
    if (!item) throw new Error(`37차 원문 지문을 찾지 못했습니다: ${review.sourceItemId}`);
    if (review.verified && (!item.answer || !item.solution)) throw new Error(`검증된 37차 원문에 정답·풀이가 없습니다: ${review.sourceItemId}`);
    if (!review.verified && (item.answer || item.solution)) throw new Error(`잠금 유지 문항에 답 또는 풀이가 노출됩니다: ${review.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: review.contract,
      sourceItemId: review.sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review.independent,
      handwrittenAnswerMatches: review.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 6단원 원문 검수 묶음 2에서 확인한 원문만 등록한다.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH38;
  if (!batch) throw new Error("6-2 실력 원문 37차 등록 전에 검수 묶음을 불러와야 합니다.");

  const P = body => `<p>${body}</p>`;
  const svg = (viewBox, label, body, width = 420) => `<svg viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${width}px;height:auto;display:block;margin:10px auto;font-family:inherit">${body}</svg>`;
  const F = label => `<g fill="none" stroke="#222" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${label}</g>`;

  const twoCylinders = svg("0 0 470 225", "반지름 3cm 높이 10cm인 원기둥 ㄱ과 반지름 5cm 높이 5cm인 원기둥 ㄴ", `
    <g fill="#eee" stroke="#222" stroke-width="2">
      <path d="M83 62a42 14 0 0 1 84 0v100a42 14 0 0 1-84 0z"/>
      <ellipse cx="125" cy="62" rx="42" ry="14" fill="#fff"/>
      <path d="M83 162a42 14 0 0 0 84 0" fill="none" stroke-dasharray="4 4"/>
      <path d="M275 93a58 19 0 0 1 116 0v69a58 19 0 0 1-116 0z"/>
      <ellipse cx="333" cy="93" rx="58" ry="19" fill="#fff"/>
      <path d="M275 162a58 19 0 0 0 116 0" fill="none" stroke-dasharray="4 4"/>
    </g>
    ${F('<path d="M125 62H167M333 93H391M173 62V162M397 93V162" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/>')}
    <text x="170" y="52" font-size="15">3 cm</text><text x="394" y="84" font-size="15">5 cm</text>
    <text x="180" y="119" font-size="15">10 cm</text><text x="405" y="133" font-size="15">5 cm</text>
    <text x="125" y="201" text-anchor="middle" font-size="16">ㄱ</text><text x="333" y="201" text-anchor="middle" font-size="16">ㄴ</text>`);

  const entries = {
    "6-2s-u6-e4-mission-1": {
      prompt: P("다음 원기둥의 겉넓이의 차를 구하여라. (원주율: 3.14)") + twoCylinders,
      answer: "69.08cm²",
      solution: P("원기둥의 겉넓이는 밑면 두 개의 넓이와 옆면의 넓이의 합이다. 두 원기둥의 겉넓이를 각각 구한 뒤 차를 구한다.")
    }
  };

  root.HSE_SILRYEOK_BATCH38_ORIGINALS = entries;
  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const review of batch.items) {
    if (review.sourceReadable === false) continue;
    const item = entries[review.sourceItemId] || root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
    if (!item) throw new Error(`37차 원문 지문을 찾지 못했습니다: ${review.sourceItemId}`);
    if (review.verified && (!item.answer || !item.solution)) throw new Error(`검증된 37차 원문에 정답·풀이가 없습니다: ${review.sourceItemId}`);
    if (!review.verified && (item.answer || item.solution)) throw new Error(`잠금 유지 문항에 답 또는 풀이가 노출됩니다: ${review.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: review.contract,
      sourceItemId: review.sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review.independent,
      handwrittenAnswerMatches: review.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 6단원 원문 검수 묶음 3의 판독 가능한 원문만 등록한다.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH39;
  if (!batch) throw new Error("6-2 실력 원문 39차 등록 전에 검수 묶음을 불러와야 합니다.");

  const P = body => `<p>${body}</p>`;
  const svg = (viewBox, label, body, width = 430) => `<svg viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${width}px;height:auto;display:block;margin:10px auto;font-family:inherit">${body}</svg>`;
  const entries = {
    "6-2s-u6-e3-mission-2": {
      prompt: P("축구공은 구 모양의 회전체이다. 축구공의 지름이 15cm일 때, 회전시킨 가장 작은 평면도형의 넓이를 구하여라. (원주율: 3.14)"),
      answer: "",
      solution: ""
    }
  };

  root.HSE_SILRYEOK_BATCH39_ORIGINALS = entries;
  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const review of batch.items) {
    if (review.sourceReadable === false) continue;
    const item = entries[review.sourceItemId] || root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
    if (!item) throw new Error(`39차 원문 지문을 찾지 못했습니다: ${review.sourceItemId}`);
    if (review.verified && (!item.answer || !item.solution)) throw new Error(`검증된 39차 원문에 정답·풀이가 없습니다: ${review.sourceItemId}`);
    if (!review.verified && (item.answer || item.solution)) throw new Error(`잠금 유지 문항에 답 또는 풀이가 노출됩니다: ${review.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: review.contract,
      sourceItemId: review.sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review.independent,
      handwrittenAnswerMatches: review.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-14: 6-2 실력 1·2단원 잠긴 본책 문항 34개 재검수(고해상도 재렌더·원문 재전사·독립 계산·필기 대조).
// 열린 문항은 원문 prompt·answer·solution 을 이 파일에서 함께 등록한다(앞선 originals 묶음의 빈 답을 덮어쓴다).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET_U12 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;
  const L = body => `<div style="text-align:center">${body}</div>`;
  const cards = values => `<span style="white-space:nowrap">${values.map(value => `<span style="display:inline-block;min-width:1.3em;border:1px solid #222;text-align:center;margin:0 .08em">${value}</span>`).join(" ")}</span>`;
  const box = `<span style="display:inline-block;width:1.25em;height:1.25em;border:1.4px solid #222;vertical-align:middle">&nbsp;</span>`;
  const cell = (content, extra = "") => `<td style="padding:2px 7px;min-width:1.4em;${extra}">${content}</td>`;
  const ruleTop = "border-top:1.5px solid #222;";
  const longDivision = `<table class="source62-long-division" role="img" aria-label="나눗셈의 세로셈: 몫 8.㉣, 나누는 수 ㉠㉡, 나누어지는 수 39㉢.1, 곱의 세 자리는 빈칸, 그 아래 141, 141, 0" style="border-collapse:collapse;margin:10px auto;font-size:20px;text-align:center"><tbody>`
    + `<tr>${cell("")}${cell("")}${cell("")}${cell("")}${cell("8")}${cell(".")}${cell("㉣")}</tr>`
    + `<tr>${cell("㉠", "padding-right:2px")}${cell("㉡", "padding-left:2px")}${cell("3", "border-left:1.5px solid #222;" + ruleTop)}${cell("9", ruleTop)}${cell("㉢", ruleTop)}${cell(".", ruleTop)}${cell("1", ruleTop)}</tr>`
    + `<tr>${cell("")}${cell("")}${cell(box)}${cell(box)}${cell(box)}${cell("")}${cell("")}</tr>`
    + `<tr>${cell("")}${cell("")}${cell("", ruleTop)}${cell("", ruleTop)}${cell("", ruleTop)}${cell("", ruleTop)}${cell("", ruleTop)}</tr>`
    + `<tr>${cell("")}${cell("")}${cell("")}${cell("1")}${cell("4")}${cell("")}${cell("1")}</tr>`
    + `<tr>${cell("")}${cell("")}${cell("")}${cell("1")}${cell("4")}${cell("")}${cell("1")}</tr>`
    + `<tr>${cell("")}${cell("")}${cell("")}${cell("", ruleTop)}${cell("", ruleTop)}${cell("", ruleTop)}${cell("", ruleTop)}</tr>`
    + `<tr>${cell("")}${cell("")}${cell("")}${cell("")}${cell("")}${cell("")}${cell("0")}</tr>`
    + `</tbody></table>`;

  const heldNoHand = "확인 필요: 책에 풀이·답 필기가 없어 독립 계산과 대조할 수 없어 잠금을 유지합니다.";
  const heldMismatch = "확인 필요: 원문 문장·수를 확대해 다시 대조하고 독립 계산했으나 책의 필기 답이 일치하지 않아 잠금을 유지합니다.";
  const heldMulti = "확인 필요: 필기 답 상자가 서로 다른 값으로 둘 이상 적혀 있어 최종 답을 정할 수 없어 잠금을 유지합니다.";
  const heldStop = "확인 필요: 책의 필기 풀이가 최종 답에 이르기 전에 끝나 독립 계산과 대조할 수 없어 잠금을 유지합니다.";
  const releasedReason = "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";

  const originals = {
    "6-2s-u1-e1-example-2": {
      prompt: P("다음 두 식의 계산 결과가 같을 때, □ 안에 알맞은 수를 구하여라.") + L(`(가) ${M(2, 2, 5)} ÷ □ × ${F(1, 4)}　　(나) ${F(5, 6)} ÷ ${M(1, 2, 3)} × ${F(4, 5)}`),
      answer: "1 1/2",
      solution: P(`(나)를 계산하면 ${F(5, 6)} ÷ ${F(5, 3)} × ${F(4, 5)} = ${F(2, 5)}이다. (가)에서 ${F(12, 5)} × ${F(1, 4)} = ${F(3, 5)}이므로 ${F(3, 5)} ÷ □ = ${F(2, 5)}이고 □ = ${F(3, 5)} ÷ ${F(2, 5)} = ${M(1, 1, 2)}이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e1-mission-5": {
      prompt: P(`${F(11, 19)}의 분모와 분자에 각각 같은 수를 더한 후 ${M(1, 5, 8)}를 곱하였더니 ${M(1, 1, 8)}이 되었다. ${F(11, 19)}의 분모와 분자에 더한 수는 얼마인가?`),
      answer: "7",
      solution: P(`더한 후의 분수는 ${M(1, 1, 8)} ÷ ${M(1, 5, 8)} = ${F(9, 8)} ÷ ${F(13, 8)} = ${F(9, 13)} = ${F(18, 26)}이다. 분자는 11에서 18이 되고 분모는 19에서 26이 되었으므로 더한 수는 7이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e3-example-3": {
      prompt: P("준우와 민경이는 각자 가진 4장의 수 카드 중 3장을 골라 대분수를 만들었다. 두 사람이 만들 수 있는 대분수로 몫이 가장 큰 나눗셈식을 만들고, 그때의 몫을 구하여라.") + L(`준우: ${cards([3, 4, 5, 8])}　　민경: ${cards([4, 5, 6, 7])}`),
      answer: "2 5/21",
      solution: P(`나누어지는 수는 크고 나누는 수는 작아야 하므로, 한 사람의 가장 큰 대분수를 다른 사람의 가장 작은 대분수로 나눈다. 민경이의 가장 큰 대분수는 ${M(7, 5, 6)}, 준우의 가장 작은 대분수는 ${M(3, 4, 8)}이다. ${M(7, 5, 6)} ÷ ${M(3, 4, 8)} = ${F(47, 6)} × ${F(2, 7)} = ${F(47, 21)} = ${M(2, 5, 21)}이다. (준우의 ${M(8, 4, 5)}를 민경이의 ${M(4, 5, 7)}로 나누면 2보다 작다.)`),
      resultContract: "single-value"
    },
    "6-2s-u1-e6-mission-4": {
      prompt: P(`2분 20초 동안 3.5km를 달리는 자동차가 있다. 이 자동차가 ${M(47, 1, 4)}km를 달리는 데 5.4L의 휘발유를 사용했다면 같은 빠르기로 ${F(2, 3)}시간 동안 달리는 데 필요한 휘발유는 몇 L인가?`),
      answer: "6 6/7L",
      solution: P(`2분 20초는 ${M(2, 1, 3)}분이므로 1분에 3.5 ÷ ${F(7, 3)} = 1.5km를 달린다. ${F(2, 3)}시간은 40분이므로 1.5 × 40 = 60km를 달린다. ${M(47, 1, 4)}km에 5.4L를 쓰므로 1km에는 5.4 ÷ ${F(189, 4)} = ${F(4, 35)}L가 필요하다. 따라서 60 × ${F(4, 35)} = ${F(48, 7)} = ${M(6, 6, 7)}L이다.`),
      resultContract: "single-value"
    },
    "6-2s-u2-e1-example-2": {
      prompt: `<p>다음 식을 만족하는 ㉠이 소수 한 자리 수라고 할 때, ㉠이 될 수 있는 소수는 모두 몇 개인지 구하여라.</p><p>12.25 ÷ 2.8 &lt; ㉠ × 1.69 &lt; 18.56 ÷ 3.2</p>`,
      answer: "8개",
      solution: `<p>12.25 ÷ 2.8 = 4.375, 18.56 ÷ 3.2 = 5.8이므로 4.375 &lt; ㉠ × 1.69 &lt; 5.8이다. 이를 만족하는 ㉠은 약 2.59보다 크고 약 3.43보다 작다. 소수 한 자리 수는 2.6, 2.7, 2.8, 2.9, 3.1, 3.2, 3.3, 3.4의 8개이다. (3.0은 소수 한 자리 수가 아니다.)</p>`,
      resultContract: "single-value"
    },
    "6-2s-u2-e1-example-4": {
      prompt: `<p>어떤 수를 반올림하여 백의 자리까지 나타내면 300, 올림하여 십의 자리까지 나타내면 290, 반올림하여 일의 자리까지 나타내면 280이 된다. 어떤 수의 소수 첫째 자리 숫자는 십의 자리 숫자가 나타내는 수의 ${F(1, 20)}이다. 소수 한 자리 수인 어떤 수를 7.01로 나눈 몫을 구하여라.</p>`,
      answer: "40",
      solution: `<p>올림하여 십의 자리까지 290이므로 280보다 크고 290 이하이고, 반올림하여 일의 자리까지 280이므로 280.5보다 작다. 십의 자리 숫자 8이 나타내는 수는 80이고 그 ${F(1, 20)}은 4이므로 소수 첫째 자리 숫자는 4이다. 어떤 수는 280.4이고 280.4 ÷ 7.01 = 40이다.</p>`,
      resultContract: "single-value"
    },
    "6-2s-u2-e1-mission-1": {
      prompt: `<p>10.36 ÷ 1.4보다 몫이 큰 것을 모두 찾아 기호를 써라.</p><p>㉠ 0.1036 ÷ 1.4　㉡ 1.036 ÷ 0.014　㉢ 103.6 ÷ 1.4</p><p>㉣ 1.036 ÷ 1.4　㉤ 10.36 ÷ 0.14　㉥ 0.1036 ÷ 0.014</p>`,
      answer: "㉡, ㉢, ㉤",
      solution: `<p>10.36 ÷ 1.4 = 7.4이다. 나누어지는 수와 나누는 수에 같은 수를 곱해도 몫은 같다. ㉥은 10.36 ÷ 1.4와 몫이 같고, ㉡·㉢·㉤은 몫이 74이며, ㉠은 0.074, ㉣은 0.74이다. 따라서 7.4보다 큰 것은 ㉡, ㉢, ㉤이다.</p>`,
      resultContract: "ordered-set"
    },
    "6-2s-u2-e1-mission-3": {
      prompt: `<p>소수 2.5에 소수 한 자리 수 ㉠을 곱하면 3보다 크고 10보다 작은 자연수가 된다. ㉠이 될 수 있는 수는 모두 몇 개인가?</p>`,
      answer: "5개",
      solution: `<p>곱은 4, 5, 6, 7, 8, 9 중 하나이고 ㉠ = (곱) ÷ 2.5이다. ㉠은 1.6, 2, 2.4, 2.8, 3.2, 3.6인데 2는 소수 한 자리 수가 아니므로 제외하면 5개이다.</p>`,
      resultContract: "single-value"
    },
    "6-2s-u2-e1-mission-4": {
      prompt: `<p>어떤 수에 2.73을 더한 후 8.4로 나누어야 할 것을 잘못하여 2.73을 뺀 후 8.4를 곱했더니 511.56이 되었다. 바르게 계산했을 때의 값은 얼마인가?</p>`,
      answer: "7.9",
      solution: `<p>잘못 계산한 식은 (□ − 2.73) × 8.4 = 511.56이므로 □ − 2.73 = 511.56 ÷ 8.4 = 60.9이고 □ = 63.63이다. 바르게 계산하면 (63.63 + 2.73) ÷ 8.4 = 66.36 ÷ 8.4 = 7.9이다.</p>`,
      resultContract: "single-value"
    },
    "6-2s-u2-e1-mission-5": {
      prompt: `<p>수 카드 ${cards([6, 7, 0, 1, 2, 5, 8])} 중에서 6장을 골라 한 번씩 사용하여 몫이 가장 큰 (소수 두 자리 수) ÷ (소수 두 자리 수)의 나눗셈식을 만들려고 한다. 몫이 가장 클 때의 몫을 구하여라.</p>`,
      answer: "73",
      solution: `<p>몫이 가장 크려면 나누어지는 수는 가장 크게, 나누는 수는 가장 작게 만든다. 나누어지는 수는 8.76, 나누는 수는 0.12이다. 8.76 ÷ 0.12 = 73이다.</p>`,
      resultContract: "single-value"
    },
    "6-2s-u2-e1-mission-6": {
      prompt: `<p>다음 나눗셈의 계산에서 ㉠, ㉡, ㉢, ㉣은 서로 다른 숫자이다. ㉠+㉡+㉢+㉣의 값을 구하여라.</p>${longDivision}`,
      answer: "14",
      solution: `<p>마지막 계산에서 (나누는 수) × ㉣ = 141이고 141 = 47 × 3이므로 나누는 수는 47, ㉣ = 3이다. 따라서 ㉠ = 4, ㉡ = 7이다. 47 × 8 = 376이므로 39㉢ − 376 = 14에서 ㉢ = 0이다. ㉠+㉡+㉢+㉣ = 4 + 7 + 0 + 3 = 14이다.</p>`,
      resultContract: "single-value"
    },
    "6-2s-u2-e3-mission-1": {
      prompt: `<p>&lt; 2.36 &gt; = 3, &lt; 4.1 &gt; = 5와 같이 &lt; &gt;는 올림하여 일의 자리까지 나타낸 것이고, ‖6.39‖ = 6.4, ‖8.194‖ = 8.2와 같이 ‖ ‖는 반올림하여 소수 첫째 자리까지 나타낸 것일 때 다음을 계산하여라.</p><div style="text-align:center">&lt; &lt; 3.8 × 2.7 &gt; ÷ ‖8.8 ÷ 0.75‖ &gt;</div>`,
      answer: "1",
      solution: `<p>3.8 × 2.7 = 10.26이므로 &lt; 10.26 &gt; = 11이다. 8.8 ÷ 0.75 = 11.733…이므로 ‖ ‖ 안의 값은 11.7이다. 11 ÷ 11.7 = 0.940…이고 &lt; 0.940… &gt; = 1이다.</p>`,
      resultContract: "single-value"
    },
    "6-2s-u2-e3-mission-5": {
      prompt: `<p>48.2 ÷ ㉠의 몫을 올림하여 소수 첫째 자리까지 나타내면 6.4가 된다. ㉠이 소수 두 자리 수라고 할 때, ㉠이 될 수 있는 수는 모두 몇 개인가?</p>`,
      answer: "11개",
      solution: `<p>올림하여 6.4가 되려면 몫은 6.3보다 크고 6.4 이하이다. 48.2 ÷ 6.4 = 7.53125…, 48.2 ÷ 6.3 = 7.650…이므로 ㉠은 7.53125… 이상 7.650… 미만이다. 소수 두 자리 수는 7.54부터 7.65까지 12개인데, 7.60은 소수 두 자리 수가 아니므로 제외하면 11개이다.</p>`,
      resultContract: "single-value"
    },
    "6-2s-u2-e3-mission-6": {
      prompt: `<p>가로가 15.05cm, 세로가 19.35cm, 높이가 25.8cm인 직육면체 모양의 상자가 있다. 이 상자에 한 모서리의 길이가 2.15cm인 정육면체를 넣으려고 한다. 넣을 수 있는 정육면체는 모두 몇 개인가? 단, 상자의 두께는 생각하지 않는다.</p>`,
      answer: "756개",
      solution: `<p>가로에는 15.05 ÷ 2.15 = 7개, 세로에는 19.35 ÷ 2.15 = 9개, 높이에는 25.8 ÷ 2.15 = 12개를 놓을 수 있다. 7 × 9 × 12 = 756개이다.</p>`,
      resultContract: "single-value"
    }
  };

  // handwriting: match | mismatch | unclear. 잠금 사유에는 정답 값을 쓰지 않는다.
  const open = (id, contract, independent = true) => ({ sourceItemId: id, candidateTypeId: null, sourceReadable: true, verified: true, independent, handwriting: "match", contract, reason: releasedReason });
  const held = (id, contract, handwriting, reason, independent = true) => ({ sourceItemId: id, candidateTypeId: null, sourceReadable: true, verified: false, independent, handwriting, contract, reason });
  const items = [
    held("6-2s-u1-e1-exploration", "multi-part-open-response", "unclear", "확인 필요: 소문항 (3)·(4)가 서술·글짓기라 응답 형식이 정해지지 않아 잠금을 유지합니다. 원문의 기호 분수 표기는 바로잡아 등록했습니다."),
    open("6-2s-u1-e1-example-2", "single-value"),
    open("6-2s-u1-e1-mission-5", "single-value"),
    held("6-2s-u1-e2-exploration", "single-value", "unclear", heldStop),
    held("6-2s-u1-e2-example-2", "ordered-pair", "mismatch", heldMismatch),
    held("6-2s-u1-e2-example-4", "single-value", "mismatch", heldMismatch),
    open("6-2s-u1-e3-example-3", "single-value"),
    held("6-2s-u1-e5-example-4", "single-value", "unclear", heldNoHand),
    held("6-2s-u1-e6-exploration", "single-value", "mismatch", heldMismatch),
    held("6-2s-u1-e6-example-2", "single-value", "unclear", heldMulti),
    held("6-2s-u1-e6-example-3", "single-value", "unclear", heldNoHand),
    held("6-2s-u1-e6-example-4", "ordered-list", "unclear", heldNoHand),
    open("6-2s-u1-e6-mission-4", "single-value"),
    open("6-2s-u2-e1-example-2", "single-value"),
    open("6-2s-u2-e1-example-4", "single-value"),
    open("6-2s-u2-e1-mission-1", "ordered-set"),
    open("6-2s-u2-e1-mission-3", "single-value"),
    open("6-2s-u2-e1-mission-4", "single-value"),
    open("6-2s-u2-e1-mission-5", "single-value"),
    open("6-2s-u2-e1-mission-6", "single-value"),
    held("6-2s-u2-e2-mission-6", "single-value", "unclear", heldMulti),
    held("6-2s-u2-e3-example-1", "single-value", "mismatch", "확인 필요: 인쇄된 요구 단위와 책의 필기 답의 단위·값이 맞지 않아 잠금을 유지합니다."),
    held("6-2s-u2-e3-example-2", "single-value", "unclear", heldStop),
    held("6-2s-u2-e3-example-3", "single-value", "unclear", heldNoHand),
    held("6-2s-u2-e3-example-4", "single-value", "unclear", heldNoHand),
    open("6-2s-u2-e3-mission-1", "single-value"),
    open("6-2s-u2-e3-mission-5", "single-value"),
    open("6-2s-u2-e3-mission-6", "single-value"),
    held("6-2s-u2-e4-example-1", "multi-part", "mismatch", heldMismatch),
    held("6-2s-u2-e4-example-3", "single-value", "mismatch", heldMismatch),
    held("6-2s-u2-e6-example-1", "single-value", "unclear", heldStop),
    held("6-2s-u2-e6-example-2", "single-value", "unclear", heldNoHand),
    held("6-2s-u2-e6-example-3", "single-value", "unclear", heldNoHand),
    held("6-2s-u2-e6-example-4", "single-value", "unclear", heldNoHand)
  ];

  // 누적 수치(직전 묶음 40차 기준에서 이 묶음이 바꾼 만큼 반영).
  const integrityPatch = {
    itemsDirectlyCompared: 339,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 256,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 252,
    fixedOriginalVerifiedItems: 203,
    verifiedCopiedItems: 1,
    lockedItems: 730,
    handwrittenAnswerMismatches: 22,
    handwrittenAnswerUnclear: 106
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 1·2단원 재검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    if (items.length !== 34 || new Set(items.map(item => item.sourceItemId)).size !== 34
      || items.filter(item => item.verified).length !== 14
      || items.some(item => item.verified !== Boolean(originals[item.sourceItemId]))
      || items.some(item => !item.verified && !item.reason.includes("확인 필요"))
      || Object.values(originals).some(entry => !entry.prompt || !entry.answer || !entry.solution)) {
      throw new Error("6-2 실력 1·2단원 재검수 묶음의 항목 수·열림 수·원문 등록이 맞지 않습니다.");
    }
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`재검수 대상 상태 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
      const original = originals[review.sourceItemId];
      if (original) {
        root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
          prompt: original.prompt,
          answer: original.answer,
          solution: original.solution,
          resultContract: original.resultContract,
          sourceItemId: review.sourceItemId,
          sourceStructurePreserved: true,
          sourceExact: true,
          independentAnswerCalculated: true,
          handwrittenAnswerMatches: true,
          publisherAnswerVerified: false,
          officialAnswerVerified: false,
          automaticGrading: false
        };
      }
    }
    return api;
  }

  const api = { items, originals, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-14 (Sonnet): 6-2 실력 4단원 잠긴 본책 36문항 재검수. 원본 확대 재판독 후 20개를 열고 16개는 잠금을 유지한다.
// 이 파일은 원문(HSE_TEXTBOOK_ORIGINALS)과 검수 판정을 함께 싣는다. 기존 review-batch·originals 묶음보다 뒤에 실려 앞의 판정·원문을 덮어쓴다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET_U4 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}와 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;
  const L = body => `<div style="text-align:center">${body}</div>`;
  const svgBox = (viewBox, label, max, body) => `<svg viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit">${body}</svg>`;
  const T = (x, y, s, size = 14, extra = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="#222" stroke="none"${extra}>${s}</text>`;
  const ln = (a, b, c, d, extra = "") => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#222" stroke-width="1.5"${extra}/>`;

  // 개념탐구 6이 아니라 Mission 6(e1): 한 변이 1인 정사각형 6개를 이은 직사각형, 대각선, 색칠한 두 사다리꼴
  const squaresDiagonal = svgBox("0 0 330 100", "한 변의 길이가 1인 정사각형 6개를 이어 붙인 직사각형과 왼쪽 위 꼭짓점에서 오른쪽 아래 꼭짓점까지의 선분. 둘째 칸과 다섯째 칸의 선분 아래쪽이 색칠되어 있고 각각 ㉮, ㉯",
    330, `<polygon points="60,28.33 110,36.67 110,70 60,70" fill="#555" stroke="none"/><polygon points="210,53.33 260,61.67 260,70 210,70" fill="#555" stroke="none"/>`
    + `<rect x="10" y="20" width="300" height="50" fill="none" stroke="#222" stroke-width="1.5"/>`
    + [60, 110, 160, 210, 260].map(x => ln(x, 20, x, 70)).join("") + ln(10, 20, 310, 70)
    + T(77, 55, "㉮", 15, ' fill="#fff"') + T(228, 88, "㉯", 15) + ln(235, 72, 235, 66));

  const cuboid = svgBox("0 0 190 135", "점선으로 보이지 않는 모서리를 나타낸 직육면체", 190,
    `<path d="M15 50H131V125H15Z" fill="white" stroke="#222" stroke-width="1.5"/><path d="M15 50L52 17H168L131 50" fill="white" stroke="#222" stroke-width="1.5"/><path d="M131 50L168 17V92L131 125" fill="white" stroke="#222" stroke-width="1.5"/>`
    + `<path d="M15 125L52 92V17M52 92H168" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4 3"/>`);

  const rectSplit = svgBox("0 0 300 150", "직사각형 ㄱㄴㄷㄹ을 위의 ㅁ과 아래의 ㅂ을 잇는 선분으로 나눈 두 사다리꼴 (가), (나)", 300,
    `<path d="M30 25H270V115H30Z" fill="white" stroke="#222" stroke-width="1.5"/>` + ln(116, 25, 188, 115)
    + T(17, 22, "ㄱ", 15) + T(274, 22, "ㄹ", 15) + T(17, 132, "ㄴ", 15) + T(274, 132, "ㄷ", 15) + T(110, 19, "ㅁ", 15) + T(182, 132, "ㅂ", 15)
    + T(68, 76, "(가)", 16) + T(205, 76, "(나)", 16));

  const triangleSplit = svgBox("0 0 210 250", "삼각형 ㄱㄴㄷ의 변 ㄱㄷ 위의 점 ㄹ과 선분 ㄴㄹ 위의 점 ㅁ을 이어 세 삼각형 ㉮, ㉯, ㉰로 나눈 그림", 210,
    `<path d="M30 20L59.75 221H191Z" fill="white" stroke="#222" stroke-width="1.5"/>` + ln(59.75, 221, 103.2, 111.4) + ln(30, 20, 86.9, 152.5)
    + T(22, 14, "ㄱ", 15) + T(44, 240, "ㄴ", 15) + T(195, 240, "ㄷ", 15) + T(108, 112, "ㄹ", 15) + T(91, 160, "ㅁ", 15)
    + `<circle cx="58" cy="150" r="8" fill="white" stroke="#222" stroke-width="1"/>` + T(53, 155, "가", 11)
    + `<circle cx="84" cy="112" r="8" fill="white" stroke="#222" stroke-width="1"/>` + T(79, 117, "나", 11)
    + `<circle cx="125" cy="186" r="8" fill="white" stroke="#222" stroke-width="1"/>` + T(120, 191, "다", 11));

  const trapezoidPoint = svgBox("0 0 200 170", "사다리꼴 ㄱㄴㄷㄹ의 변 ㄹㄷ 위에 점 ㅁ을 잡아 선분 ㄴㅁ으로 도형 가와 도형 나로 나눈 그림. 도형 나는 삼각형 ㄴㅁㄷ", 200,
    `<polygon points="30,140 141.7,86.9 150,140" fill="#d9d9d9" stroke="none"/><path d="M30 140L58 25H132L150 140Z" fill="none" stroke="#222" stroke-width="1.5"/>` + ln(30, 140, 141.7, 86.9)
    + T(48, 20, "ㄱ", 15) + T(134, 20, "ㄹ", 15) + T(16, 150, "ㄴ", 15) + T(154, 152, "ㄷ", 15) + T(148, 90, "ㅁ", 15)
    + T(78, 82, "가", 16) + T(112, 128, "나", 16));

  const originals = {
    "6-2s-u4-e1-exploration": {
      prompt: P(`(1) ${F(3, 7)}:${F(5, 8)}=9:□일 때, □ 안에 알맞은 수를 구하여라.`) + P(`(2) 다음 비를 간단한 자연수의 비로 나타내어라.`)
        + P(`① 0.27:0.81　② ${M(2, 1, 4)}:${M(5, 2, 5)}`) + P(`③ ${M(2, 3, 5)}:1.8　④ 6.5:${M(8, 1, 2)}`),
      answer: `(1) 13 1/8, (2) ① 1:3, ② 5:12, ③ 13:9, ④ 13:17`,
      solution: P(`(1) 앞의 비의 전항 ${F(3, 7)}에 21을 곱하면 9이므로 □=${F(5, 8)}×21=${M(13, 1, 8)}이다.`) + P(`(2) ① 0.27:0.81=27:81=1:3 ② ${M(2, 1, 4)}:${M(5, 2, 5)}=${F(9, 4)}:${F(27, 5)}=45:108=5:12 ③ ${M(2, 3, 5)}:1.8=2.6:1.8=26:18=13:9 ④ 6.5:${M(8, 1, 2)}=${F(13, 2)}:${F(17, 2)}=13:17`),
      resultContract: "multi-part"
    },
    "6-2s-u4-e1-mission-6": {
      prompt: P(`다음은 한 변의 길이가 1인 정사각형 6개를 이어 붙인 것이다. 이때, ㉮와 ㉯의 넓이의 비를 간단한 자연수의 비로 나타내어라.`) + squaresDiagonal,
      answer: "3:1",
      solution: P(`선분은 정사각형 6개를 가로질러 한 칸마다 높이가 ${F(1, 6)}씩 낮아진다. ㉮는 높이가 ${F(5, 6)}, ${F(4, 6)}인 사다리꼴이므로 넓이가 (${F(5, 6)}+${F(4, 6)})×1÷2=${F(9, 12)}이고, ㉯는 높이가 ${F(2, 6)}, ${F(1, 6)}인 사다리꼴이므로 넓이가 (${F(2, 6)}+${F(1, 6)})×1÷2=${F(3, 12)}이다. 따라서 ㉮:㉯=9:3=3:1이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e2-mission-1": {
      prompt: P(`다음 비례식에서 □ 안에 알맞은 수를 구하여라.`) + P(`(1) 8:6+□=56:105`) + P(`(2) □+7:2×□+6=6:7`) + P(`(3) 3×□−600:2×□−100=6:5`) + P(`(4) 5×□+6:4×□−9=3:2`),
      answer: `(1) 9, (2) 2 3/5, (3) 800, (4) 19 1/2`,
      solution: P(`(1) 8×7=56이므로 (6+□)×7=105, 6+□=15, □=9이다.`) + P(`(2) 외항의 곱과 내항의 곱이 같으므로 (□+7)×7=(2×□+6)×6, 7×□+49=12×□+36, 5×□=13, □=${M(2, 3, 5)}이다.`) + P(`(3) (3×□−600)×5=(2×□−100)×6, 15×□−3000=12×□−600, 3×□=2400, □=800이다.`) + P(`(4) (5×□+6)×2=(4×□−9)×3, 10×□+12=12×□−27, 2×□=39, □=${M(19, 1, 2)}이다.`),
      resultContract: "multi-part"
    },
    "6-2s-u4-e3-mission-1": {
      prompt: P(`진형이와 진성이가 200m 자유형 대회에 참가했다. 시합이 시작되고 3분 30초 후에 진형이가 결승점에 도착했을 때, 진성이는 결승점까지 25m 남았다면 진성이의 200m 기록은 몇 분이 되겠는가? (단, 두 사람은 일정한 빠르기로 수영한다.)`),
      answer: "4분",
      solution: P(`3분 30초는 ${M(3, 1, 2)}분이다. 같은 시간 동안 진성이는 200−25=175m를 갔으므로 175:${F(7, 2)}=200:□이다. 175×□=${F(7, 2)}×200=700, □=4이므로 진성이의 기록은 4분이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e3-mission-3": {
      prompt: P(`어제까지 언니와 동생의 통장에 예금된 금액의 비는 5:3이었으나 오늘 언니가 75000원을 찾고 동생은 10000원을 저금하여 통장에 예금된 금액의 비가 3:4가 되었다. 현재 언니의 통장에는 얼마가 남아 있는가?`),
      answer: "75000원",
      solution: P(`어제 언니와 동생의 예금을 (5×□)원, (3×□)원이라 하면 (5×□−75000):(3×□+10000)=3:4이다. (5×□−75000)×4=(3×□+10000)×3, 20×□−300000=9×□+30000, 11×□=330000, □=30000이다. 현재 언니의 통장에는 5×30000−75000=75000원이 남아 있다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e3-mission-6": {
      prompt: P(`어느 직육면체에서 밑면의 가로와 세로의 길이의 합은 13cm이고, 가로와 높이의 길이의 합은 12cm이다. 또 세로와 높이의 길이의 비가 9:6.75일 때, 이 직육면체의 겉넓이를 구하여라.`) + cuboid,
      answer: "150cm²",
      solution: P(`(가로+세로)−(가로+높이)=13−12=1이므로 세로−높이=1cm이다. 세로:높이=9:6.75=4:3이므로 세로는 4cm, 높이는 3cm이고 가로는 13−4=9cm이다. 겉넓이는 (9×4+4×3+9×3)×2=150cm²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e4-example-1": {
      prompt: P(`${F(1, "㉠")}:${F(1, "㉢")}=2:3, ${F("㉠", 3)}:㉡=${M(3, 1, 5)}:${M(7, 1, 5)}일 때 ㉠:㉡:㉢을 간단한 자연수의 연비로 나타내어라.`),
      answer: "12:9:8",
      solution: P(`${F(1, "㉠")}:${F(1, "㉢")}=2:3이므로 ㉠:㉢=3:2이다. ${F("㉠", 3)}:㉡=${F(16, 5)}:${F(36, 5)}=4:9이므로 ㉠:㉡=12:9=4:3이다. ㉠이 3과 4의 최소공배수 12가 되도록 맞추면 ㉠:㉡:㉢=12:9:8이다.`),
      resultContract: "ordered-list"
    },
    "6-2s-u4-e4-example-4": {
      prompt: P(`가, 나, 다 세 개의 원 모양의 바퀴가 맞닿아 돌고 있다. 가와 다의 둘레의 길이의 비는 15:16이고 나와 다의 둘레의 길이의 비는 25:18이다. 가, 나, 다 세 개의 바퀴의 회전수를 간단한 자연수의 연비로 나타내어라.`),
      answer: "80:54:75",
      solution: P(`다의 둘레를 16과 18의 최소공배수 144로 맞추면 가:다=135:144, 나:다=200:144이므로 둘레의 연비는 가:나:다=135:200:144이다. 맞닿아 도는 바퀴의 회전수는 둘레에 반비례하므로 ${F(1, 135)}:${F(1, 200)}:${F(1, 144)}에 10800을 곱하면 80:54:75이다.`),
      resultContract: "ordered-list"
    },
    "6-2s-u4-e4-mission-1": {
      prompt: P(`다음을 보고 가:나:다를 간단한 자연수의 연비로 나타내어라.`) + L(`가 ÷ 3 = 나 ÷ ${M(2, 1, 4)},　가 ÷ 6 = 다 ÷ 2.5`),
      answer: "12:9:5",
      solution: P(`가 ÷ 3 = 나 ÷ ${F(9, 4)}이므로 가:나=3:${F(9, 4)}=12:9이다. 가 ÷ 6 = 다 ÷ 2.5이므로 가:다=6:2.5=12:5이다. 따라서 가:나:다=12:9:5이다.`),
      resultContract: "ordered-list"
    },
    "6-2s-u4-e4-mission-2": {
      prompt: P(`다음 그림은 직사각형 ㄱㄴㄷㄹ을 (가), (나) 두 개의 사다리꼴로 나눈 것이다. 선분 ㄱㅁ과 선분 ㄹㅁ의 비는 2:5이고, 선분 ㄹㅁ과 선분 ㅂㄷ의 비는 2:1일 때, 사다리꼴 (가)와 (나)의 넓이의 비를 간단한 자연수의 비로 나타내어라.`) + rectSplit,
      answer: "13:15",
      solution: P(`ㄱㅁ:ㅁㄹ=2:5=4:10, ㅁㄹ:ㅂㄷ=2:1=10:5이므로 ㄱㅁ=4, ㅁㄹ=10, ㅂㄷ=5로 놓을 수 있다. 윗변 ㄱㄹ=14이므로 아랫변 ㄴㄷ도 14이고 ㄴㅂ=14−5=9이다. 두 사다리꼴의 높이가 같으므로 넓이의 비는 (4+9):(10+5)=13:15이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e5-mission-1": {
      prompt: P(`둘레의 길이가 60cm인 직각삼각형이 있다. 세 변 ㉠, ㉡, ㉢의 길이의 비가 ${F(2, 15)}:${F(1, 10)}:${F(1, 6)}일 때, 삼각형의 넓이를 구하여라.`),
      answer: "150cm²",
      solution: P(`${F(2, 15)}:${F(1, 10)}:${F(1, 6)}에 30을 곱하면 4:3:5이다. 둘레가 60cm이므로 세 변은 각각 60×${F(4, 12)}=20cm, 15cm, 25cm이다. 가장 긴 변이 빗변이므로 직각을 낀 두 변은 20cm, 15cm이고 넓이는 20×15÷2=150cm²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e5-mission-2": {
      prompt: P(`세 수 가, 나, 다가 있다. 가:나=3:2이고, 나의 ${F(1, 4)}은 다의 ${F(3, 5)}와 같다. 세 수 가, 나, 다의 평균이 262.5일 때, 나의 값을 구하여라.`),
      answer: "270",
      solution: P(`나×${F(1, 4)}=다×${F(3, 5)}이므로 나:다=${F(3, 5)}:${F(1, 4)}=12:5이다. 가:나=3:2=18:12이므로 가:나:다=18:12:5이다. 세 수의 합은 262.5×3=787.5이므로 나는 787.5×${F(12, 35)}=270이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e5-mission-4": {
      prompt: P(`가로와 세로의 비가 5:3이고 가로와 높이의 비가 10:7인 직육면체가 있다. 이 직육면체의 모든 모서리의 합이 460cm일 때, 부피를 구하여라.`),
      answer: "52500cm³",
      solution: P(`가로:세로=5:3=10:6이고 가로:높이=10:7이므로 가로:세로:높이=10:6:7이다. 모든 모서리의 합은 (가로+세로+높이)×4이므로 가로+세로+높이=115cm이고, 23이 115cm이므로 한 칸은 5cm이다. 가로 50cm, 세로 30cm, 높이 35cm이므로 부피는 50×30×35=52500cm³이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e5-mission-6": {
      prompt: P(`오른쪽 그림에서 선분 ㄴㅁ과 선분 ㅁㄹ의 길이의 비는 5:3, 선분 ㄱㄹ과 선분 ㄹㄷ의 길이의 비는 4:4.8이다. 삼각형 ㄱㄴㄷ의 넓이가 264cm²일 때, 삼각형 ㉮의 넓이를 구하여라.`) + triangleSplit,
      answer: "75cm²",
      solution: P(`ㄱㄹ:ㄹㄷ=4:4.8=5:6이므로 삼각형 ㄱㄴㄹ의 넓이는 264×${F(5, 11)}=120cm²이다. 삼각형 ㄱㄴㄹ에서 ㄴㅁ:ㅁㄹ=5:3이므로 삼각형 ㉮의 넓이는 120×${F(5, 8)}=75cm²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e6-example-2": {
      prompt: P(`인혜네 학교 6학년 남학생과 여학생 수의 비는 10:7이었다. 이번 달에 여학생 몇 명이 전학 가서 남학생과 여학생 수의 비가 5:3이 되었고, 전체 학생 수는 192명이 되었다. 이번 달에 전학 간 여학생은 몇 명인가?`),
      answer: "12명",
      solution: P(`전학 간 뒤 남학생은 192×${F(5, 8)}=120명, 여학생은 72명이다. 남학생 수는 변하지 않았으므로 처음에는 남학생 120명에 여학생이 120×${F(7, 10)}=84명이었다. 전학 간 여학생은 84−72=12명이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e6-mission-1": {
      prompt: P(`갑이 180만 원, 을이 120만 원을 투자하여 이익금 80만 원을 받았다. 이 이익금을 갑과 을에게 투자한 금액의 비로 나누어 주려고 한다. 갑과 을이 같은 비율로 다시 투자할 때 을이 받을 수 있는 이익금이 160만 원이 되려면 을은 얼마를 투자해야 하는가? (단, 투자한 금액에 대한 이익금의 비율은 일정하다.)`),
      answer: "600만 원",
      solution: P(`을이 처음에 받은 이익금은 80×${F(120, 300)}=32만 원이다. 투자한 금액에 대한 이익금의 비율이 일정하므로 이익금을 160만 원으로 만들려면 투자 금액이 160÷32=5배가 되어야 한다. 따라서 을은 120×5=600만 원을 투자해야 한다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e6-mission-2": {
      prompt: P(`강당에 있는 남학생 수와 여학생 수의 비는 7:6이다. 잠시 후, 남학생 몇 명이 더 강당에 와서 남학생 수와 여학생 수의 비가 9:7이 되었다. 지금 강당에 있는 학생이 모두 96명이라면 처음 강당에 있던 남학생은 몇 명인가?`),
      answer: "49명",
      solution: P(`지금 남학생은 96×${F(9, 16)}=54명, 여학생은 42명이다. 여학생 수는 변하지 않았으므로 처음 비 7:6에서 여학생 6이 42명이고, 처음 남학생은 42×${F(7, 6)}=49명이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e6-mission-4": {
      prompt: P(`사과, 배, 감을 합하여 64개를 사고 44400원을 냈다. 사과, 배, 감의 개수의 비는 5:7:4이고, 사과, 배, 감 한 개 값의 비는 2:4:9일 때, 감 한 개의 값은 얼마인가?`),
      answer: "1350원",
      solution: P(`개수는 사과 64×${F(5, 16)}=20개, 배 28개, 감 16개이다. 한 개의 값을 2, 4, 9로 놓으면 전체 값은 2×20+4×28+9×16=296이고, 이것이 44400원이므로 1이 44400÷296=150원이다. 감 한 개의 값은 9×150=1350원이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e6-mission-5": {
      prompt: P(`오른쪽 그림과 같은 사다리꼴 ㄱㄴㄷㄹ에서 선분 ㄹㄷ 위에 (선분 ㄹㅁ):(선분 ㅁㄷ)=7:6이 되도록 점 ㅁ을 찍었다. 점 ㅁ과 점 ㄴ을 연결하여 생긴 도형 가와 도형 나의 넓이의 비는 5:2이다. 선분 ㄱㄹ과 선분 ㄴㄷ의 길이의 합이 126cm일 때, 선분 ㄴㄷ의 길이는 몇 cm인가?`) + trapezoidPoint,
      answer: "78cm",
      solution: P(`사다리꼴의 높이를 h라 하면 사다리꼴의 넓이는 (ㄱㄹ+ㄴㄷ)×h÷2이고 도형 나(삼각형 ㄴㅁㄷ)의 넓이는 그 ${F(2, 7)}이다. 삼각형 ㄴㄹㄷ의 넓이는 ㄴㄷ×h÷2이고, 삼각형 ㄴㅁㄷ은 그 ${F(6, 13)}이다. 따라서 ㄴㄷ×${F(6, 13)}=(ㄱㄹ+ㄴㄷ)×${F(2, 7)}=126×${F(2, 7)}=36이고 ㄴㄷ=36×${F(13, 6)}=78cm이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e6-mission-6": {
      prompt: P(`길이가 다른 3개의 막대 ㉮, ㉯, ㉰로 수조에 들어있는 물의 높이를 쟀더니 물 위로 나온 막대의 길이는 각각 막대의 ${F(1, 4)}, ${F(1, 10)}, ${F(2, 5)}였다. 3개의 막대의 길이의 합이 2.22m일 때, 물의 높이는 몇 cm인가?`),
      answer: "54cm",
      solution: P(`물에 잠긴 길이는 모두 물의 높이이므로 ㉮×${F(3, 4)}=㉯×${F(9, 10)}=㉰×${F(3, 5)}이다. ㉮:㉯:㉰=${F(4, 3)}:${F(10, 9)}:${F(5, 3)}=12:10:15이고 막대의 길이의 합 222cm가 37이므로 한 칸은 6cm이다. ㉮는 72cm이므로 물의 높이는 72×${F(3, 4)}=54cm이다.`),
      resultContract: "single-value"
    }
  };

  const tag = " 2026-12-14 재검수.";
  const releasedReason = "원본을 크게 확대해 원문 문장·수·단위·그림을 다시 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const open = (id, contract, note) => ({ sourceItemId: id, candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract, reason: releasedReason + (note || ""), transcriptionFixed: Boolean(note) });
  const hold = (id, readable, independent, handwriting, contract, reason) => ({ sourceItemId: id, candidateTypeId: null, sourceReadable: readable, verified: false, independent, handwriting, contract, reason: "확인 필요: " + reason + tag });

  const items = [
    open("6-2s-u4-e1-exploration", "multi-part"),
    hold("6-2s-u4-e1-example-4", true, true, "mismatch", "single-value", "원문 그림·수를 다시 대조하고 독립 계산했으나 책의 필기 답이 독립 계산과 달라 잠금을 유지합니다."),
    open("6-2s-u4-e1-mission-6", "single-value", " 도형의 인쇄선은 필기와 구분해 읽음."),
    hold("6-2s-u4-e2-exploration", false, true, "unclear", "multi-part", "소문항 일부(②~④)에는 책의 필기 답이 없고 (1)에는 틀렸다는 표시가 있어 소문항별 대조를 끝내지 못했습니다."),
    hold("6-2s-u4-e2-example-3", true, true, "unclear", "single-value", "책의 필기 풀이가 최종 답에 닿지 않아 독립 계산과 대조하지 못했습니다."),
    hold("6-2s-u4-e2-example-4", true, true, "unclear", "single-value", "책에 필기 풀이·답이 없어 독립 계산과 대조하지 못했습니다."),
    open("6-2s-u4-e2-mission-1", "multi-part", " 네 소문항 모두 필기 답과 일치. (3)번은 지운 값 옆에 다시 쓴 값을 기준으로 함."),
    hold("6-2s-u4-e3-example-1", true, true, "unclear", "single-value", "책의 필기 풀이가 지워져 최종 답을 판독할 수 없어 대조하지 못했습니다."),
    hold("6-2s-u4-e3-example-2", true, true, "unclear", "single-value", "책에 최종 답이 없고 필기 메모만 있어 독립 계산과 대조하지 못했습니다."),
    open("6-2s-u4-e3-mission-1", "single-value"),
    open("6-2s-u4-e3-mission-3", "single-value", " 필기 답 숫자의 가로획 끝이 꺾여 다른 숫자처럼 보이므로 확대해 다시 읽음."),
    open("6-2s-u4-e3-mission-6", "single-value", " 그림은 인쇄된 윤곽·점선만 옮기고 필기로 쓴 길이는 넣지 않음."),
    hold("6-2s-u4-e4-exploration", false, true, "unclear", "single-value", "책의 필기가 최종 답에 닿지 않아 독립 계산과 대조하지 못했습니다."),
    open("6-2s-u4-e4-example-1", "ordered-list", " 둘째 분수의 분자 글자가 필기와 겹쳐 있으나 풀이 구조상 ㉠으로 읽음."),
    hold("6-2s-u4-e4-example-3", false, true, "match", "ordered-list", "문장 중간의 글자가 필기에 완전히 가려져 원문 전사를 확정하지 못했습니다."),
    open("6-2s-u4-e4-example-4", "ordered-list", " 전사 수정: 둘레의 비를 준 두 바퀴를 가·나가 아니라 가·다로 바로잡음."),
    open("6-2s-u4-e4-mission-1", "ordered-list", " 전사 수정: 첫 식의 나누는 수를 분수가 아닌 자연수로 바로잡음."),
    open("6-2s-u4-e4-mission-2", "single-value", " 전사 수정: 선분 이름과 두 번째 비의 짝을 인쇄된 대로 바로잡음."),
    hold("6-2s-u4-e5-exploration", true, true, "mismatch", "multi-part", "첫 소문항의 책 필기 답이 독립 계산과 달라 잠금을 유지합니다."),
    hold("6-2s-u4-e5-example-2", false, true, "unclear", "single-value", "책의 필기 풀이가 최종 답에 닿지 않고 수직선 점 표식도 필기와 겹쳐 확정하지 못했습니다."),
    hold("6-2s-u4-e5-example-4", false, false, "unclear", "single-value", "도형의 인쇄 선·점 표식이 필기에 가려 원문 그림과 조건을 확정하지 못했습니다."),
    open("6-2s-u4-e5-mission-1", "single-value", " 필기로 그린 삼각형은 원본 인쇄 그림이 아니므로 옮기지 않음."),
    open("6-2s-u4-e5-mission-2", "single-value", " 전사 수정: 합이 아니라 평균."),
    open("6-2s-u4-e5-mission-4", "single-value", " 필기로 그린 직육면체는 원본 인쇄 그림이 아니므로 옮기지 않음."),
    open("6-2s-u4-e5-mission-6", "single-value"),
    hold("6-2s-u4-e6-exploration", true, true, "mismatch", "single-value", "원문을 다시 대조하고 독립 계산했으나 책의 필기 풀이 결과가 독립 계산과 달라 잠금을 유지합니다."),
    hold("6-2s-u4-e6-example-1", true, true, "unclear", "single-value", "책에 필기 풀이·답이 없어 독립 계산과 대조하지 못했습니다."),
    open("6-2s-u4-e6-example-2", "single-value"),
    hold("6-2s-u4-e6-example-3", true, true, "unclear", "single-value", "책의 필기 풀이가 최종 답에 닿지 않아 독립 계산과 대조하지 못했습니다."),
    hold("6-2s-u4-e6-example-4", true, true, "unclear", "multi-part", "책에 필기 풀이·답이 없어 독립 계산과 대조하지 못했습니다."),
    open("6-2s-u4-e6-mission-1", "single-value"),
    open("6-2s-u4-e6-mission-2", "single-value"),
    hold("6-2s-u4-e6-mission-3", false, false, "unclear", "single-value", "지문 일부의 수가 필기에 가려져 원문 전사를 확정하지 못했습니다."),
    open("6-2s-u4-e6-mission-4", "single-value"),
    open("6-2s-u4-e6-mission-5", "single-value", " 그림의 가·나 이름은 필기에 가려 있어 풀이 구조로 확정."),
    open("6-2s-u4-e6-mission-6", "single-value")
  ];

  const integrityPatch = {};

  function apply() {
    if (items.length !== 36 || new Set(items.map(item => item.sourceItemId)).size !== 36) throw new Error("Sonnet U4 검수 묶음은 36개 문항이어야 합니다.");
    for (const item of items.filter(entry => entry.verified)) if (!originals[item.sourceItemId]) throw new Error(`원문 누락: ${item.sourceItemId}`);
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 Sonnet U4 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`Sonnet U4 잠금 상태 오류: ${review.sourceItemId}`);
      const original = originals[review.sourceItemId];
      if (review.verified) {
        root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
          ...original, sourceItemId: review.sourceItemId, sourceStructurePreserved: true, sourceExact: true,
          independentAnswerCalculated: true, handwrittenAnswerMatches: true, publisherAnswerVerified: false, officialAnswerVerified: false, automaticGrading: false
        };
      }
      else if (root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId]) {
        // 잠긴 문항에 예전 저장 답이 남아 있으면 비워 답이 노출되지 않게 한다.
        root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = { ...root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId], answer: "", solution: "" };
      }
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.verified ? true : Boolean(type.fixedOriginalRegistered);
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
    }
    return api;
  }

  const api = { items, originals, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-14: 6-2 실력 6단원 잠긴 본책 문항 27개 재검수(Sonnet). 원본 재판독으로 열 수 있는 문항만 원문을 고쳐 등록·활성화한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET_U6 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const openReason = "원문 PDF를 크게 확대해 지문·수·단위·그림·답 형식을 다시 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록·활성화했습니다. 공식 출판사 답안지는 미확인.";
  const P = body => `<p>${body}</p>`;
  const svg = (viewBox, label, body, width = 360) => `<svg viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${width}px;height:auto;display:block;margin:10px auto;font-family:inherit">${body}</svg>`;
  const T = (x, y, s, size = 14, anchor = "start") => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="#222" stroke="none">${s}</text>`;

  /* 개념탐구 2: 직사각형(27×18)에서 120° 부채꼴을 뺀 색칠 부분과 고깔모자 */
  const hatNet = svg("0 0 470 236", "직사각형 안에 부채꼴이 있고 부채꼴 바깥이 색칠된 그림 1과 모선 18cm 밑면 지름 12cm인 원뿔 그림 2", `
    <path fill-rule="evenodd" d="M20 20H290V200H20Z M110 200H290A180 180 0 0 0 20 44.12Z" fill="#8a8a8a" stroke="none"/>
    <rect x="20" y="20" width="270" height="180" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M110 200H290A180 180 0 0 0 20 44.12Z" fill="none" stroke="#222" stroke-width="2"/>
    ${T(155, 226, "〈그림 1〉", 15, "middle")}
    <path d="M385 24L333 168M385 24L437 168" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M333 168A52 14 0 0 1 437 168" fill="none" stroke="#222" stroke-width="1.7" stroke-dasharray="4 4"/><path d="M437 168A52 14 0 0 1 333 168" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M385 168H437" fill="none" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/>
    <path d="M391 28Q452 90 442 163" fill="none" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/>
    ${T(430, 96, "18cm", 14)}${T(385, 200, "12cm", 14, "middle")}${T(385, 226, "〈그림 2〉", 15, "middle")}`, 430);

  /* 예제 2 Mission 4: 모선 ㄱㄴ의 가운데 ㄷ, ㄴ에서 ㄷ까지 옆면을 한 바퀴 도는 가장 짧은 선 */
  const coneShortest = svg("0 0 240 236", "원뿔의 꼭짓점 ㄱ, 밑면 위의 점 ㄴ, 모선 ㄱㄴ의 가운데 점 ㄷ과 ㄴ에서 ㄷ까지 옆면을 한 바퀴 돌아 긋는 선", `
    <path d="M120 12L40 190A80 20 0 0 0 200 190Z" fill="#f2f2f2" stroke="#222" stroke-width="2"/>
    <path d="M40 190A80 20 0 0 1 200 190" fill="none" stroke="#222" stroke-width="1.7" stroke-dasharray="4 4"/>
    <path d="M120 12L92 208.7" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M92 208.7C142 215 178 160 164 110" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M164 110C152 56 96 58 83 95" fill="none" stroke="#222" stroke-width="1.8" stroke-dasharray="4 4"/>
    <path d="M83 95C91 100 98 105 106 110.4" fill="none" stroke="#222" stroke-width="2"/>
    <circle cx="106" cy="110.4" r="3" fill="#222" stroke="none"/>
    ${T(126, 14, "ㄱ", 15)}${T(78, 226, "ㄴ", 15)}${T(112, 124, "ㄷ", 15)}`, 250);

  /* 예제 Mission 6: 세 원기둥을 쌓은 회전체(반지름 3·9·6cm) */
  const stackedCylinders = svg("0 0 340 200", "작은 원기둥, 큰 원기둥, 중간 원기둥이 차례로 쌓인 회전체와 각 밑면의 중심에서 가장자리까지 그은 선", `
    <g stroke="#222" stroke-width="2" stroke-linejoin="round">
      <path d="M122 104V144A48 14.4 0 0 0 218 144V104Z" fill="#8c8c8c"/>
      <path d="M98 64V104A72 21.6 0 0 0 242 104V64Z" fill="#7a7a7a"/><ellipse cx="170" cy="64" rx="72" ry="21.6" fill="#b4b4b4"/>
      <path d="M146 40V64A24 7.2 0 0 0 194 64V40Z" fill="#8c8c8c"/><ellipse cx="170" cy="40" rx="24" ry="7.2" fill="#d0d0d0"/>
    </g>
    <g stroke="#222" stroke-width="1.8" fill="none"><path d="M170 40H194M170 104H242M170 144H218"/></g>
    <g fill="#222" stroke="none"><circle cx="170" cy="40" r="2.6"/><circle cx="170" cy="104" r="2.6"/><circle cx="170" cy="144" r="2.6"/></g>
    <path d="M214 22Q196 18 190 38M92 40Q104 46 144 52" fill="none" stroke="#222" stroke-width="1.4"/>
    <path d="M90 64V104M110 104V144" stroke="#555" stroke-width="1.3" stroke-dasharray="3 4"/>
    ${T(218, 24, "3cm", 14)}${T(50, 44, "3cm", 14)}${T(48, 90, "5cm", 14)}${T(68, 130, "5cm", 14)}${T(250, 108, "9cm", 14)}${T(226, 166, "6cm", 14)}`, 340);

  /* 예제 4 Mission 2: 원기둥을 반으로 자른 입체 */
  const halfCylinder = svg("0 0 220 262", "원기둥을 지름을 포함하는 면으로 반으로 자른 입체도형, 위쪽 평평한 가장자리 6cm, 높이 10cm", `
    <g stroke="#222" stroke-width="2" stroke-linejoin="round">
      <path d="M75 60V210A45 14 0 0 0 165 210V60Z" fill="#8c8c8c"/>
      <path d="M75 60H165A45 14 0 0 1 75 60Z" fill="#c8c8c8"/>
    </g>
    <path d="M75 210H165" fill="none" stroke="#222" stroke-width="1.6" stroke-dasharray="4 4"/>
    <path d="M75 44H165" fill="none" stroke="#555" stroke-width="1.4"/><path d="M75 38V50M165 38V50" stroke="#555" stroke-width="1.4"/>
    <path d="M56 60V210" fill="none" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/>
    ${T(120, 34, "6cm", 14, "middle")}${T(4, 142, "10cm", 14)}`, 220);

  /* 예제 4 Mission 3: 모선 25cm, 높이 20cm, 밑면 반지름 15cm인 원뿔 */
  const coneTriple = svg("0 0 320 262", "밑면 반지름 15cm 높이 20cm 모선 25cm인 원뿔", `
    <path d="M160 52L60 200A100 24 0 0 0 260 200Z" fill="#9a9a9a" stroke="#222" stroke-width="2"/>
    <path d="M160 52L260 200A100 24 0 0 1 60 200Z" fill="#7a7a7a" stroke="none"/>
    <path d="M60 200A100 24 0 0 1 260 200" fill="none" stroke="#222" stroke-width="1.7" stroke-dasharray="4 4"/>
    <path d="M160 52L60 200M160 52L260 200M60 200A100 24 0 0 0 260 200" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M160 52V200M60 200H160" fill="none" stroke="#222" stroke-width="1.5" stroke-dasharray="4 4"/><path d="M148 200V188H160" fill="none" stroke="#222" stroke-width="1.3"/>
    <path d="M168 50Q290 98 266 196" fill="none" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/>
    <path d="M70 110Q112 118 156 132" fill="none" stroke="#222" stroke-width="1.3"/>
    ${T(34, 106, "20cm", 15)}${T(278, 118, "25cm", 15)}${T(10, 204, "15cm", 15)}`, 330);

  /* 예제 4 Mission 4: 반지름 5cm, 높이 14cm인 원기둥의 1/6을 잘라낸 입체 */
  const notchedCylinder = svg("0 0 300 280", "밑면 반지름 5cm 높이 14cm인 원기둥에서 6분의 1을 잘라낸 입체도형", `
    <g stroke="#222" stroke-width="2" stroke-linejoin="round">
      <path d="M90 60V210A60 20 0 0 0 160.4 229.7V79.7A60 20 0 0 1 90 60Z" fill="#f2f2f2"/>
      <path d="M210 60V210A60 20 0 0 1 206.4 216.8V66.8A60 20 0 0 0 210 60Z" fill="#f2f2f2"/>
      <path d="M150 60L206.4 66.8V216.8L150 210Z" fill="#7d7d7d"/>
      <path d="M150 60L160.4 79.7V229.7L150 210Z" fill="#555"/>
      <path d="M150 60L160.4 79.7A60 20 0 1 1 206.4 66.8Z" fill="#fff"/>
    </g>
    <path d="M160.4 229.7A60 20 0 0 0 90 210" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M150 210L206.4 216.8" fill="none" stroke="#222" stroke-width="1.4" stroke-dasharray="4 4"/>
    <path d="M226 60Q238 130 214 216" fill="none" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/>
    <path d="M186 58Q196 46 224 40" fill="none" stroke="#222" stroke-width="1.3"/>
    ${T(228, 38, "5cm", 14)}${T(236, 140, "14cm", 14)}`, 300);

  /* 예제 4 Mission 5: 지름과 높이를 2배로 늘이기 전의 원기둥 */
  const doubledCylinder = svg("0 0 250 280", "밑면의 지름 10cm 높이 15cm인 원기둥", `
    <g stroke="#222" stroke-width="2" stroke-linejoin="round">
      <path d="M60 60V210A55 18 0 0 0 170 210V60Z" fill="#8f8f8f"/>
      <ellipse cx="115" cy="60" rx="55" ry="18" fill="#cfcfcf"/>
    </g>
    <circle cx="115" cy="60" r="2.8" fill="#222"/>
    <path d="M115 60Q150 36 176 40" fill="none" stroke="#222" stroke-width="1.3"/>
    <path d="M182 74Q196 140 178 206" fill="none" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/>
    ${T(178, 36, "10cm", 14)}${T(192, 144, "15cm", 14)}`, 260);

  const entries = {
    "6-2s-u6-e2-exploration": {
      prompt: P("우진이는 생일날 쓸 고깔모자를 만들었다. 〈그림 1〉과 같이 도화지를 오려서 고깔모자를 만들었는데 〈그림 2〉와 같이 되었다. 〈그림 1〉에서 색칠한 부분의 넓이를 구하여라. (원주율: 3)") + hatNet,
      answer: "162cm²",
      solution: P("원뿔의 밑면 둘레와 옆면 전개도의 부채꼴 호의 길이가 같다는 것을 이용해 부채꼴의 중심각과 넓이를 구한다. 직사각형의 넓이에서 부채꼴의 넓이를 빼면 색칠한 부분의 넓이이다.")
    },
    "6-2s-u6-e2-mission-4": {
      prompt: P("오른쪽 그림과 같이 밑면의 반지름이 5cm, 모선의 길이가 12cm인 원뿔이 있다. 모선 ㄱㄴ의 가운데 점이 ㄷ이고, 점 ㄴ에서 점 ㄷ까지의 길이가 가장 짧도록 선을 긋고 그 선과 선분 ㄱㄴ를 따라 원뿔의 옆면을 잘라 펼쳤을 때, 옆면 중에서 선분 ㄴㄷ의 아래 부분의 넓이를 구하여라. (단, 원주율: 3)") + coneShortest,
      answer: "162cm²",
      solution: P("옆면 전개도는 반지름이 모선의 길이인 부채꼴이고 중심각은 밑면의 반지름과 모선의 길이의 비로 구한다. 점 ㄴ에서 ㄷ까지 가장 짧은 선은 전개도에서 곧은 선분이므로, 부채꼴의 넓이에서 꼭짓점 ㄱ 쪽 삼각형의 넓이를 뺀 것이 아래 부분의 넓이이다.")
    },
    "6-2s-u6-e3-mission-2": {
      prompt: P("축구공은 구 모양의 회전체이다. 축구공의 반지름이 15cm일 때, 회전시킨 가장 작은 평면도형의 넓이를 구하여라. (원주율 : 3.14)"),
      answer: "353.25cm²",
      solution: P("구는 반원을 지름을 축으로 돌려 만든 회전체이므로 회전시킨 가장 작은 평면도형은 반지름이 같은 반원이다. 원의 넓이를 구해 반으로 나눈다.")
    },
    "6-2s-u6-e3-mission-6": {
      prompt: P("다음 회전체를 회전축에 수직인 평면으로 잘랐을 때 생기는 가장 큰 단면과 가장 작은 단면의 둘레의 합을 구하여라. (원주율 : 3.14)") + stackedCylinders,
      answer: "75.36cm",
      solution: P("회전축에 수직인 평면으로 자르면 단면은 원이다. 가장 큰 원과 가장 작은 원의 반지름을 그림에서 찾아 각각의 둘레를 구해 더한다.")
    },
    "6-2s-u6-e4-mission-2": {
      prompt: P("다음 그림은 원기둥을 반으로 잘라서 만든 입체도형이다. 이 입체도형의 겉넓이를 구하여라. (원주율:3.14)") + halfCylinder,
      answer: "182.46cm²",
      solution: P("겉넓이는 반원 모양의 밑면 두 개, 굽은 옆면, 잘린 직사각형 면의 넓이를 모두 더한 것이다. 잘린 면의 가로는 밑면의 지름과 같다.")
    },
    "6-2s-u6-e4-mission-3": {
      prompt: P("다음은 어떤 평면도형을 한 변을 기준으로 돌려 만든 입체도형이다. 이 입체도형의 겉넓이를 구하여라. (원주율 : 3.1)") + coneTriple,
      answer: "1860cm²",
      solution: P("원뿔의 겉넓이는 밑면의 넓이와 옆면의 넓이의 합이다. 옆면의 넓이는 모선의 길이와 밑면의 반지름, 원주율의 곱이다.")
    },
    "6-2s-u6-e4-mission-4": {
      prompt: P("다음 입체도형은 밑면의 반지름이 5cm인 원기둥의 1/6만큼을 잘라낸 입체도형이다. 이 입체도형의 겉넓이를 구하여라. (원주율:3.14)") + notchedCylinder,
      answer: "637 1/6cm²",
      solution: P("원기둥의 밑면 두 개와 옆면은 각각 6분의 5만 남고, 잘라낸 두 면이 직사각형으로 새로 생긴다. 남은 곡면 부분과 새로 생긴 두 면의 넓이를 모두 더한다.")
    },
    "6-2s-u6-e4-mission-5": {
      prompt: P("다음 원기둥의 밑면의 지름과 높이를 각각 2배로 늘여 새로운 원기둥을 만들었을 때, 새로 만든 원기둥의 겉넓이는 처음 원기둥의 겉넓이의 몇 배가 되는가? (원주율:3.14)") + doubledCylinder,
      answer: "4배",
      solution: P("처음 원기둥의 겉넓이와 지름·높이를 2배로 늘인 원기둥의 겉넓이를 각각 구해 비교한다. 밑면 두 개의 넓이와 옆면의 넓이가 각각 몇 배가 되는지 살펴본다.")
    }
  };

  const lockedReasons = {
    "6-2s-u6-e1-example-3": "확인 필요: 8cm 표식이 밑면의 지름인지 반지름인지와 실이 감긴 아래쪽 부분의 범위를 그림에서 확정하지 못했고, 책의 필기 답이 어느 해석의 독립 계산과도 일치하지 않아 잠금을 유지합니다.",
    "6-2s-u6-e1-example-4": "확인 필요: 원문 문장·여섯 원기둥의 맞닿은 배열을 다시 대조하고 독립 계산했으나 책의 필기 답이 독립 계산과 일치하지 않아 잠금을 유지합니다.",
    "6-2s-u6-e2-example-3": "확인 필요: 원문의 회전 횟수를 다시 읽었으나 책의 필기 풀이가 지문의 횟수와 다른 값에 근거하고 있어 필기 답과 독립 계산이 일치하지 않아 잠금을 유지합니다.",
    "6-2s-u6-e2-example-4": "확인 필요: 답이 전개도 위에 그리는 선분인데 이 교재 6-2 실력에는 그림 답을 열어 둔 선례가 없고 답 그림 처리 방식이 정해지지 않아 잠금을 유지합니다. 원문 그림에는 답 선이 없어야 합니다.",
    "6-2s-u6-e3-exploration": "확인 필요: 책에 최종 답이 적혀 있지 않고 계산 줄이 일부뿐이어서 독립 계산과 대조하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e3-example-1": "확인 필요: 답이 입체도형의 겨냥도 그림이며, 이 교재 6-2 실력에서 그림 답을 여는 처리 방식이 정해지지 않아 잠금을 유지합니다.",
    "6-2s-u6-e3-example-2": "확인 필요: 회전체 그림의 치수 표식이 어두운 그림과 필기에 가려 단면 도형의 치수를 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e3-example-3": "확인 필요: 그림 속 치수 표식의 의미와 단면의 범위를 확정하지 못했고 필기 식도 독립 계산과 일치하지 않아 잠금을 유지합니다.",
    "6-2s-u6-e3-example-4": "확인 필요: 그림의 치수를 다시 읽고 독립 계산했으나 책의 필기 답 중 하나가 독립 계산과 일치하지 않아 잠금을 유지합니다.",
    "6-2s-u6-e3-mission-1": "확인 필요: 답이 평면도형과 회전축을 그리는 그림이며, 이 교재 6-2 실력에서 그림 답을 여는 처리 방식이 정해지지 않아 잠금을 유지합니다.",
    "6-2s-u6-e3-mission-3": "확인 필요: 원뿔 그림의 6cm 표식이 밑면의 반지름인지 지름인지 인쇄 그림만으로 확정하지 못해 독립 계산을 확정하지 못했습니다. 잠금을 유지합니다.",
    "6-2s-u6-e3-mission-4": "확인 필요: 책에 서로 다른 필기 답이 여러 개 적혀 있고 취소선이 겹쳐 최종 필기 답을 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e3-mission-5": "확인 필요: 그림 가의 치수 표식이 겹쳐 있어 판독하지 못해 독립 계산을 확정하지 못했습니다. 잠금을 유지합니다.",
    "6-2s-u6-e4-exploration": "확인 필요: 책의 필기 계산이 여러 번 고쳐 적혀 있고 최종 답이 적혀 있지 않아 독립 계산과 대조하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e4-example-1": "확인 필요: 전개도의 치수 표식을 다시 읽고 독립 계산했으나 책의 필기 풀이가 독립 계산과 일치하지 않아 잠금을 유지합니다.",
    "6-2s-u6-e4-example-2": "확인 필요: 책에 필기 답이 없고 계산 줄도 없어 독립 계산과 대조하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e4-example-3": "확인 필요: 책에 필기 답이 없고 계산 줄도 없어 독립 계산과 대조하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e4-example-4": "확인 필요: 책에 필기 답이 없고 계산 줄도 없어 독립 계산과 대조하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e4-mission-6": "확인 필요: 책에 필기 답이 여러 개 적혀 있고 취소선이 겹쳐 최종 필기 답을 확정하지 못해 잠금을 유지합니다."
  };

  const items = [
    ...Object.keys(entries).map(sourceItemId => ({ sourceItemId, candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: openReason })),
    ...Object.keys(lockedReasons).map(sourceItemId => ({ sourceItemId, candidateTypeId: null, sourceReadable: null, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: lockedReasons[sourceItemId] }))
  ];

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const review of items) {
    const item = entries[review.sourceItemId];
    if (!item) continue;
    root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: review.contract,
      sourceItemId: review.sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: true,
      handwrittenAnswerMatches: true,
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 6단원 Sonnet 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    if (items.length !== 27) throw new Error("6단원 Sonnet 검수 묶음은 잠긴 본책 문항 27개를 모두 다뤄야 합니다.");
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked) throw new Error(`6단원 Sonnet 검수 대상 상태 오류: ${review.sourceItemId}`);
      type.reviewReason = review.reason;
      if (!review.verified) continue;
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = true;
      type.fixedOriginalVerified = true;
      type.fixedOriginalOnly = true;
      type.sourceVerified = true;
      type.reviewLocked = false;
      type.generationMode = "fixed-textbook-original";
      type.verifiedVariantCount = 1;
      type.verifiedVariantTarget = 1;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = true;
      type.handwrittenAnswerMatches = true;
      type.answerVisualRequired = false;
      type.answerVisualStatus = "";
    }
    return api;
  }

  const api = { items, entries, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-14 (Sonnet): 6-2 실력 5단원 잠긴 본책 55문항 재검수. 원본 확대 재판독 후 21개를 열고 34개는 잠금을 유지한다.
// 이 파일은 원문(HSE_TEXTBOOK_ORIGINALS)과 검수 판정을 함께 싣는다. 기존 review-batch·originals 묶음보다 뒤에 실려 앞의 판정·원문을 덮어쓴다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET_U5 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const P = body => `<p>${body}</p>`;
  const n2 = value => Math.round(value * 100) / 100;
  const pol = (cx, cy, r, deg) => [n2(cx + r * Math.cos(deg * Math.PI / 180)), n2(cy - r * Math.sin(deg * Math.PI / 180))];
  const svgBox = (viewBox, label, max, body) => `<svg viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit">${body}</svg>`;
  const T = (x, y, s, size = 13, extra = "") => `<text x="${x}" y="${y}" font-size="${size}"${/fill=/.test(extra) ? "" : ' fill="#222"'} stroke="none"${extra}>${s}</text>`;
  const Tm = (x, y, s, size = 13, extra = "") => T(x, y, s, size, ` text-anchor="middle"${extra}`);
  const Te = (x, y, s, size = 13, extra = "") => T(x, y, s, size, ` text-anchor="end"${extra}`);
  const ln = (a, b, c, d, extra = "") => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#222" stroke-width="1.5"${extra}/>`;
  const cir = (cx, cy, r, fill = "none", extra = "") => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#222" stroke-width="1.5"${extra}/>`;
  const pth = (d, fill = "none", extra = "") => `<path d="${d}" fill="${fill}" stroke="#222" stroke-width="1.5" stroke-linejoin="round"${extra}/>`;
  // 길이 표시용 점선 호: 두 점 사이를 bulge 만큼 휘어 이은 얇은 점선
  const dim = (x1, y1, x2, y2, bulge) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    return `<path d="M${x1} ${y1}Q${n2(mx - dy / len * bulge)} ${n2(my + dx / len * bulge)} ${x2} ${y2}" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="3 3"/>`;
  };
  const square = (x, y, dx, dy, size = 8) => `<path d="M${x + dx * size} ${y}L${x + dx * size} ${y + dy * size}L${x} ${y + dy * size}" fill="none" stroke="#222" stroke-width="1.2"/>`;
  const rightMark = (P, Q, R, size) => {
    const uq = [(Q[0] - P[0]) / Math.hypot(Q[0] - P[0], Q[1] - P[1]), (Q[1] - P[1]) / Math.hypot(Q[0] - P[0], Q[1] - P[1])], ur = [(R[0] - P[0]) / Math.hypot(R[0] - P[0], R[1] - P[1]), (R[1] - P[1]) / Math.hypot(R[0] - P[0], R[1] - P[1])];
    const a = [n2(P[0] + uq[0] * size), n2(P[1] + uq[1] * size)], b = [n2(a[0] + ur[0] * size), n2(a[1] + ur[1] * size)], c = [n2(P[0] + ur[0] * size), n2(P[1] + ur[1] * size)];
    return `<path d="M${a}L${b}L${c}" fill="none" stroke="#222" stroke-width="1.2"/>`;
  };
  const dark = "#555", light = "#c4c4c4";

  // 예제 1-1: 작은 바퀴가 왼쪽, 큰 바퀴가 오른쪽인 벨트 그림
  const wheel = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#222" stroke-width="5"/>`
    + Array.from({ length: 8 }, (_, k) => { const a = pol(cx, cy, r * .1, k * 45), b = pol(cx, cy, r, k * 45); return ln(a[0], a[1], b[0], b[1], ' stroke-width="3"'); }).join("")
    + `<circle cx="${cx}" cy="${cy}" r="${n2(r * .1)}" fill="#222"/>`;
  const belt = (() => {
    const c1 = [85, 90], r1 = 44, c2 = [265, 90], r2 = 66, d = c2[0] - c1[0], nx = -(r2 - r1) / d, ny = -Math.sqrt(1 - nx * nx);
    const p1u = [n2(c1[0] + r1 * nx), n2(c1[1] + r1 * ny)], p2u = [n2(c2[0] + r2 * nx), n2(c2[1] + r2 * ny)], p1l = [p1u[0], n2(2 * c1[1] - p1u[1])], p2l = [p2u[0], n2(2 * c2[1] - p2u[1])];
    const beltPath = `<path d="M${p1u}L${p2u}A${r2} ${r2} 0 1 1 ${p2l}L${p1l}A${r1} ${r1} 0 0 1 ${p1u}Z" fill="none" stroke="#222" stroke-width="2.4"/>`;
    return svgBox("0 0 350 180", "작은 바퀴가 왼쪽, 큰 바퀴가 오른쪽에 있고 둘을 벨트로 연결한 그림", 350, beltPath + wheel(c1[0], c1[1], r1) + wheel(c2[0], c2[1], r2));
  })();

  // Mission 2(1단원): 연못과 굴렁쇠
  const pond = svgBox("0 0 300 170", "반지름이 표시된 원 모양의 연못과 굴렁쇠를 굴리는 모습", 300,
    cir(165, 82, 58, "none", ' stroke-width="2"') + `<circle cx="165" cy="82" r="2.5" fill="#222"/>` + ln(165, 82, 223, 82, ' stroke-width="1.2"') + Tm(194, 74, "9 m", 14)
    + cir(96, 128, 11, "none", ' stroke-width="2"') + ln(107, 128, 107, 72, ' stroke-width="1.2"'));

  // Mission 2(2단원): 부채꼴 모양 띠 (반지름 10cm, 18cm, 중심각 45°)
  const ringSector = (() => {
    const A = [30, 135], R = 126, r = 70, q1 = pol(A[0], A[1], r, 45), q2 = pol(A[0], A[1], R, 45);
    const body = pth(`M${A[0] + r} ${A[1]}L${A[0] + R} ${A[1]}A${R} ${R} 0 0 0 ${q2}L${q1}A${r} ${r} 0 0 1 ${A[0] + r} ${A[1]}Z`, dark)
      + ln(A[0], A[1], A[0] + R, A[1]) + ln(A[0], A[1], q2[0], q2[1])
      + pth(`M${A[0] + r} ${A[1]}A${r} ${r} 0 0 0 ${q1}`) + pth(`M${A[0] + 38} ${A[1]}A38 38 0 0 0 ${pol(A[0], A[1], 38, 45)}`, "none", ' stroke-width="1"')
      + Tm(A[0] + 56, A[1] - 6, "45°", 12) + Tm(A[0] + r / 2, A[1] + 22, "10 cm", 13) + dim(A[0], A[1] + 6, A[0] + r, A[1] + 6, 6)
      + Tm(A[0] + r + 28, A[1] + 22, "8 cm", 13) + dim(A[0] + r, A[1] + 6, A[0] + R, A[1] + 6, 6)
      + Te(52, 100, "10 cm", 13) + Te(A[0] + 76, 52, "8 cm", 13);
    return svgBox("0 0 200 160", "중심각 45°인 부채꼴에서 안쪽 반지름 10cm 바깥쪽 반지름 18cm 사이의 띠를 색칠한 도형", 250, body);
  })();

  // Mission 6(2단원): 세 원의 중심을 꼭짓점으로 하는 삼각형
  const threeCircles = (() => {
    const V = [[149, 45], [49, 219], [244, 219]], r = 41, wedge = (c, a, b) => {
      let a1 = Math.atan2(c[1] - a[1], a[0] - c[0]) * 180 / Math.PI, a2 = Math.atan2(c[1] - b[1], b[0] - c[0]) * 180 / Math.PI;
      let diff = a2 - a1; while (diff > 180) diff -= 360; while (diff < -180) diff += 360;
      const s = pol(c[0], c[1], r, a1), e = pol(c[0], c[1], r, a1 + diff);
      return `<path d="M${c}L${s}A${r} ${r} 0 0 ${diff > 0 ? 0 : 1} ${e}Z" fill="#fff" stroke="none"/>`;
    };
    const circles = V.map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="${light}" stroke="none"/>`).join("");
    const whites = wedge(V[0], V[1], V[2]) + wedge(V[1], V[0], V[2]) + wedge(V[2], V[0], V[1]);
    const rims = V.map(c => cir(c[0], c[1], r)).join("");
    const edges = ln(V[0][0], V[0][1], V[1][0], V[1][1]) + ln(V[0][0], V[0][1], V[2][0], V[2][1]) + ln(V[1][0], V[1][1], V[2][0], V[2][1]);
    const dots = V.map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="2.5" fill="#222"/>`).join("");
    return svgBox("0 0 295 270", "삼각형의 세 꼭짓점을 중심으로 하는 반지름이 같은 세 원", 280, circles + whites + rims + edges + dots);
  })();

  // Mission 2(3단원): 정사각형 안의 원과 사분원 4개
  const circleStar = (() => {
    const x0 = 30, y0 = 25, s = 160, h = s / 2, cx = x0 + h, cy = y0 + h;
    const star = `M${cx} ${y0}A${h} ${h} 0 0 1 ${x0} ${cy}A${h} ${h} 0 0 1 ${cx} ${y0 + s}A${h} ${h} 0 0 1 ${x0 + s} ${cy}A${h} ${h} 0 0 1 ${cx} ${y0}Z`;
    const ring = `M${cx - h} ${cy}A${h} ${h} 0 1 0 ${cx + h} ${cy}A${h} ${h} 0 1 0 ${cx - h} ${cy}Z`;
    return svgBox("0 0 230 225", "한 변이 16cm인 정사각형 ㄱㄴㄷㄹ 안에 원 1개와 사분원 4개를 그리고 색칠한 그림", 230,
      `<path d="${ring}${star}" fill="${light}" fill-rule="evenodd" stroke="none"/>` + `<rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="none" stroke="#222" stroke-width="1.5"/>`
      + ln(cx, y0, cx, y0 + s, ' stroke-width="1"') + ln(x0, cy, x0 + s, cy, ' stroke-width="1"') + cir(cx, cy, h) + pth(star)
      + T(14, 22, "ㄱ", 14) + T(x0 + s + 6, 22, "ㄹ", 14) + T(14, y0 + s + 16, "ㄴ", 14) + T(x0 + s + 6, y0 + s + 16, "ㄷ", 14)
      + Tm(cx, y0 + s + 28, "16 cm", 14) + dim(x0 + 4, y0 + s + 8, x0 + s - 4, y0 + s + 8, 9));
  })();

  // Mission 3(3단원): 원의 둘레를 12등분한 점과 색칠한 도형
  const circle12 = (() => {
    const c = [110, 110], r = 80, pts = Array.from({ length: 12 }, (_, k) => pol(c[0], c[1], r, k * 30));
    const body = pth(`M${c[0] - r} ${c[1]}L${c[0] + r} ${c[1]}L${c[0]} ${c[1] - r}A${r} ${r} 0 0 0 ${c[0] - r} ${c[1]}Z`, dark)
      + cir(c[0], c[1], r) + pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2.6" fill="#222"/>`).join("")
      + `<circle cx="${c[0]}" cy="${c[1]}" r="2.6" fill="#fff" stroke="#222" stroke-width="1"/>`
      + T(c[0] - 4, c[1] - r - 8, "ㄱ", 14) + T(c[0] - r - 18, c[1] + 4, "ㄴ", 14) + T(c[0] + r + 8, c[1] + 4, "ㄷ", 14);
    return svgBox("0 0 220 215", "원의 둘레를 12등분한 점 중 세 점 ㄱ ㄴ ㄷ을 이어 색칠한 도형", 220, body);
  })();

  // Mission 4(3단원): 정사각형의 네 꼭짓점을 중심으로 하는 사분원
  const fourArcs = (() => {
    const x0 = 30, y0 = 20, s = 200;
    const sectors = `M${x0} ${y0}L${x0 + 70} ${y0}A70 70 0 0 1 ${x0} ${y0 + 70}Z`
      + `M${x0 + s} ${y0}L${x0 + 70} ${y0}A130 130 0 0 0 ${x0 + s} ${y0 + 130}Z`
      + `M${x0 + s} ${y0 + s}L${x0 + s} ${y0 + 130}A70 70 0 0 0 ${x0 + 130} ${y0 + s}Z`
      + `M${x0} ${y0 + s}L${x0} ${y0 + 70}A130 130 0 0 1 ${x0 + 130} ${y0 + s}Z`;
    return svgBox("0 0 300 240", "정사각형의 네 꼭짓점을 각각 중심으로 하여 원의 일부를 그리고 가운데를 색칠한 도형", 300,
      `<path d="M${x0} ${y0}H${x0 + s}V${y0 + s}H${x0}Z${sectors}" fill="${dark}" fill-rule="evenodd" stroke="none"/>`
      + `<rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="none" stroke="#222" stroke-width="1.5"/>`
      + pth(`M${x0 + 70} ${y0}A70 70 0 0 1 ${x0} ${y0 + 70}`) + pth(`M${x0 + 70} ${y0}A130 130 0 0 1 ${x0 + s} ${y0 + 130}`)
      + pth(`M${x0 + s} ${y0 + 130}A70 70 0 0 1 ${x0 + 130} ${y0 + s}`) + pth(`M${x0} ${y0 + 70}A130 130 0 0 0 ${x0 + 130} ${y0 + s}`)
      + T(x0 + s + 22, y0 + 70, "13 cm", 14) + dim(x0 + s + 6, y0 + 4, x0 + s + 6, y0 + 126, -12)
      + T(x0 + s + 22, y0 + 170, "7 cm", 14) + dim(x0 + s + 6, y0 + 134, x0 + s + 6, y0 + s - 4, -12));
  })();

  // Mission 5(3단원): 중심이 같은 두 원
  const concentric = (() => {
    const c = [105, 100], r1 = 43, r2 = 50;
    return svgBox("0 0 230 200", "중심이 같은 두 원 사이를 색칠한 도형. 안쪽 원의 반지름 8cm, 색칠한 띠의 너비 2cm", 230,
      `<path d="M${c[0] - r2} ${c[1]}A${r2} ${r2} 0 1 0 ${c[0] + r2} ${c[1]}A${r2} ${r2} 0 1 0 ${c[0] - r2} ${c[1]}ZM${c[0] - r1} ${c[1]}A${r1} ${r1} 0 1 0 ${c[0] + r1} ${c[1]}A${r1} ${r1} 0 1 0 ${c[0] - r1} ${c[1]}Z" fill="${light}" fill-rule="evenodd" stroke="none"/>`
      + cir(c[0], c[1], r2) + cir(c[0], c[1], r1) + `<circle cx="${c[0]}" cy="${c[1]}" r="2.5" fill="#222"/>` + ln(c[0], c[1], c[0] + r1, c[1], ' stroke-width="1.2"')
      + Tm(c[0] + 22, c[1] - 4, "8 cm", 13) + T(c[0] + r2 + 6, c[1] - 6, "2 cm", 13));
  })();

  // Mission 1(4단원): 반원을 점 ㄱ을 중심으로 30° 회전
  const rotatedHalf = (() => {
    const A = [30, 190], R = 120, e = pol(A[0], A[1], 2 * R, 30);
    return svgBox("0 0 300 225", "지름이 ㄱㄴ인 반원을 점 ㄱ을 중심으로 30° 회전시킨 도형", 300,
      pth(`M${A}A${R} ${R} 0 0 1 ${e}Z`, light) + pth(`M${A}A${R} ${R} 0 0 1 ${A[0] + 2 * R} ${A[1]}Z`, "#fff")
      + ln(A[0], A[1], e[0], e[1]) + ln(A[0], A[1], A[0] + 2 * R, A[1])
      + pth(`M${A[0] + 40} ${A[1]}A40 40 0 0 0 ${pol(A[0], A[1], 40, 30)}`, "none", ' stroke-width="1"') + T(A[0] + 44, A[1] - 6, "30°", 12)
      + T(A[0] - 12, A[1] + 15, "ㄱ", 14) + T(A[0] + 2 * R + 4, A[1] + 15, "ㄴ", 14)
      + Tm(A[0] + R / 2 + 10, A[1] + 28, "12 cm", 13) + dim(A[0] + 2, A[1] + 9, A[0] + R, A[1] + 9, 7));
  })();

  // Mission 4(4단원): 사분원 안의 반원 2개
  const quarterSemis = (() => {
    const x0 = 80, yb = 225, s = 200;
    return svgBox("0 0 310 250", "반지름이 20cm인 원의 일부분 안에 지름이 20cm인 반원 2개를 그리고 색칠한 도형", 270,
      `<path d="M${x0} ${yb - s}A100 100 0 0 1 ${x0} ${yb}ZM${x0} ${yb}A100 100 0 0 1 ${x0 + s} ${yb}Z" fill="${dark}" fill-rule="evenodd" stroke="none"/>`
      + pth(`M${x0} ${yb - s}A${s} ${s} 0 0 1 ${x0 + s} ${yb}L${x0} ${yb}Z`) + pth(`M${x0} ${yb - s}A100 100 0 0 1 ${x0} ${yb}`) + pth(`M${x0} ${yb}A100 100 0 0 1 ${x0 + s} ${yb}`)
      + square(x0, yb, 1, -1, 9) + Te(x0 - 8, yb - 100, "20 cm", 13) + dim(x0 - 4, yb - s + 4, x0 - 4, yb - 4, -9)
      + Tm(x0 + 100, yb + 20, "20 cm", 13) + dim(x0 + 4, yb + 4, x0 + s - 4, yb + 4, 8));
  })();

  // Mission 1(5단원): 직각삼각형 바깥쪽을 따라 도는 원
  const triangleCircle = (() => {
    const B = [40, 195], C = [240, 195], A = [240, 45], u = [-0.8, 0.6], nrm = [-0.6, -0.8], P = [A[0] + 30 * u[0], A[1] + 30 * u[1]], cc = [n2(P[0] + 25 * nrm[0]), n2(P[1] + 25 * nrm[1])];
    return svgBox("0 0 300 230", "직각삼각형 바깥쪽에서 지름이 2cm인 원이 둘레를 따라 움직이는 그림", 300,
      `<circle cx="${cc[0]}" cy="${cc[1]}" r="25" fill="${light}" stroke="#222" stroke-width="1.5"/>` + pth(`M${A}L${B}L${C}Z`) + square(C[0], C[1], -1, -1, 9)
      + Tm(118, 106, "10 cm", 13) + T(C[0] + 10, 124, "6 cm", 13) + Tm(140, 218, "8 cm", 13) + dim(B[0] + 4, B[1] + 8, C[0] - 4, C[1] + 8, 8));
  })();

  // Mission 2(5단원): 정삼각형 둘레를 도는 원
  const triangleCircle2 = (() => {
    const L = [30, 200], Rr = [230, 200], A = [130, 26.8], d = [0.5, 0.866], nrm = [0.866, -0.5], P = [A[0] + 0.42 * 200 * d[0], A[1] + 0.42 * 200 * d[1]], cc = [n2(P[0] + 33.3 * nrm[0]), n2(P[1] + 33.3 * nrm[1])];
    return svgBox("0 0 300 285", "정삼각형의 바깥쪽 둘레를 따라 반지름이 2cm인 원이 도는 그림", 290,
      pth(`M${A}L${L}L${Rr}Z`) + `<circle cx="${cc[0]}" cy="${cc[1]}" r="33.3" fill="#fff" stroke="#222" stroke-width="1.5"/>` + ln(cc[0], cc[1], n2(P[0]), n2(P[1]), ' stroke-width="1.2"') + `<circle cx="${cc[0]}" cy="${cc[1]}" r="2.5" fill="#222"/>`
      + Te(70, 108, "12 cm", 13) + T(cc[0] + 14, cc[1] + 42, "2 cm", 13));
  })();

  // Mission 4(5단원): 정사각형과 둘레를 도는 원
  const squareCircle = svgBox("0 0 290 280", "한 변이 10cm인 정사각형과 그 오른쪽에 붙은 반지름 3cm인 원을 색칠한 그림", 290,
    `<rect x="90" y="90" width="100" height="100" fill="${dark}" stroke="#222" stroke-width="1.5"/>` + `<circle cx="220" cy="140" r="30" fill="#777" stroke="#222" stroke-width="1.5"/>`
    + Tm(140, 76, "10 cm", 13) + dim(92, 84, 188, 84, -9) + Tm(220, 144, "3 cm", 11, ' fill="#fff"'));

  // 예제 6-1: 원과 직사각형
  const circleRect = svgBox("0 0 260 135", "반지름이 8cm인 원과 직사각형 ㄱㄴㄷㄹ을 겹쳐 놓고 직사각형의 일부를 색칠한 그림", 260,
    `<path d="M60 60L197 60L197 108L60 108Z" fill="#fff" stroke="none"/>` + `<path d="M60 60H108A48 48 0 0 1 60 108Z" fill="#fff" stroke="none"/>`
    + `<path d="M108 60H197V108H60V108A48 48 0 0 0 108 60Z" fill="${dark}" stroke="none"/>`
    + `<rect x="60" y="60" width="137" height="48" fill="none" stroke="#222" stroke-width="1.5"/>` + cir(60, 60, 48) + square(60, 60, 1, 1, 8)
    + Tm(84, 52, "8 cm", 12) + T(38, 64, "ㄱ", 13) + T(42, 124, "ㄴ", 13) + T(202, 124, "ㄷ", 13) + T(202, 66, "ㄹ", 13));

  // 예제 6-3: 직각삼각형과 내접원
  const incircleFigure = (labels, tri) => {
    const [A, B, C] = tri, a = Math.hypot(B[0] - C[0], B[1] - C[1]), b = Math.hypot(A[0] - C[0], A[1] - C[1]), c = Math.hypot(A[0] - B[0], A[1] - B[1]);
    const center = [(a * A[0] + b * B[0] + c * C[0]) / (a + b + c), (a * A[1] + b * B[1] + c * C[1]) / (a + b + c)], r = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / (a + b + c);
    return { center: [n2(center[0]), n2(center[1])], r: n2(r), body: pth(`M${A}L${B}L${C}Z`) + cir(n2(center[0]), n2(center[1]), n2(r)) };
  };
  const rightIncircle1 = (() => {
    const B = [40, 150], C = [248, 150], A = [70.8, 76.2], fig = incircleFigure(null, [A, B, C]);
    return svgBox("0 0 290 195", "직각삼각형 ㄱㄴㄷ 안에 그릴 수 있는 가장 큰 원을 그린 그림", 290,
      fig.body + rightMark(A, B, C, 9)
      + Te(46, 100, "10 cm", 13) + Tm(172, 94, "24 cm", 13, ' transform="rotate(14 172 94)"') + Tm(144, 176, "26 cm", 13) + dim(B[0] + 4, B[1] + 10, C[0] - 4, C[1] + 10, 8)
      + T(A[0] - 4, A[1] - 8, "ㄱ", 14) + T(24, 164, "ㄴ", 14) + T(C[0] + 6, 164, "ㄷ", 14));
  })();

  // 예제 6-4: 삼각형과 원이 겹침
  const triCircleOverlap = (() => {
    const tip = [134, 100], r = 40, side = 120;
    return svgBox("0 0 190 200", "삼각형과 원이 겹쳐 있는 그림. 삼각형의 한 꼭짓점이 원의 중심에 놓여 있다", 190,
      pth(`M${tip}L30 40L30 160Z`) + cir(tip[0], tip[1], r) + `<circle cx="${tip[0]}" cy="${tip[1]}" r="2.5" fill="#222"/>`);
  })();

  // Mission 1(6단원): 원과 직사각형
  const quarterRect = svgBox("0 0 200 150", "반지름이 9cm인 원과 직사각형이 겹쳐 있고 겹친 사분원이 색칠되어 있는 그림", 230,
    `<path d="M70 75H130A60 60 0 0 1 70 135Z" fill="${dark}" stroke="none"/>` + `<rect x="70" y="75" width="94" height="60" fill="none" stroke="#222" stroke-width="1.5"/>` + cir(70, 75, 60)
    + Tm(94, 90, "9 cm", 11, ' fill="#fff"'));

  // Mission 2(6단원): 원과 부채꼴을 겹침
  const circleSector = (() => {
    const A = [20, 115], R = 300, e1 = pol(A[0], A[1], R, 20), e2 = pol(A[0], A[1], R, -20), c = [220, 115], r = 100;
    const circlePath = `M${c[0] - r} ${c[1]}A${r} ${r} 0 1 0 ${c[0] + r} ${c[1]}A${r} ${r} 0 1 0 ${c[0] - r} ${c[1]}Z`;
    const sectorPath = `M${A}L${e1}A${R} ${R} 0 0 1 ${e2}Z`;
    return svgBox("0 0 340 230", "반지름이 10cm인 원 가와 반지름이 30cm인 부채꼴 나를 겹쳐 놓고 겹치지 않는 부분을 색칠한 그림", 340,
      `<path d="${circlePath}${sectorPath}" fill="${light}" fill-rule="evenodd" stroke="none"/>` + pth(circlePath) + pth(sectorPath)
      + Tm(220, 38, "가", 14) + Tm(52, 120, "나", 14));
  })();

  // Mission 4(6단원): 겹친 두 원
  const twoCircles = (() => {
    const o1 = [95, 90], r1 = 61, o2 = [140, 96], r2 = 45.75, bx = o2[0] + 17.5, by = n2(o2[1] - Math.sqrt(r2 * r2 - 17.5 * 17.5));
    const tag = (x, y, s) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#222" stroke-width="1"/>` + Tm(x, y + 3.5, s, 9);
    return svgBox("0 0 220 180", "원 ㉠과 원 ㉡이 겹쳐 있는 그림", 230, cir(o1[0], o1[1], r1) + cir(o2[0], o2[1], r2) + tag(o1[0], o1[1] - r1, "㉠") + tag(n2(bx), by, "㉡"));
  })();

  // Mission 5(6단원): 직각삼각형과 내접원
  const rightIncircle2 = (() => {
    const B = [30, 225], C = [186, 225], A = [186, 17], fig = incircleFigure(null, [A, B, C]);
    return svgBox("0 0 260 255", "직각삼각형 안에 원을 꼭 맞게 그린 그림. 빗변 10cm 높이 8cm 밑변 6cm", 260,
      fig.body + square(C[0], C[1], -1, -1, 10) + Te(102, 104, "10 cm", 13) + T(C[0] + 10, 124, "8 cm", 13) + Tm(108, 247, "6 cm", 13) + dim(B[0] + 4, B[1] + 9, C[0] - 4, C[1] + 9, 7)
      + T(A[0] - 18, A[1] + 2, "ㄱ", 14) + T(14, 240, "ㄴ", 14) + T(C[0] + 8, 240, "ㄷ", 14));
  })();

  // Mission 6(6단원): 사분원과 직각삼각형
  const quarterTriangle = (() => {
    const B = [75, 160], R = 150, A = [75, 10], base = 47.1 * 5, N = [B[0] + base, B[1]], K = [B[0] + R, B[1]];
    const lx = (45000 / base) / (1 + 22500 / (base * base));
    const Q = [n2(B[0] + lx), n2(B[1] - 150 * (1 - lx / base))];
    return svgBox("0 0 360 190", "반지름이 30cm인 원의 4분의 1과 직각삼각형이 겹쳐 있는 그림", 320,
      pth(`M${A}L${Q}A${R} ${R} 0 0 0 ${A}Z`, light) + pth(`M${Q}A${R} ${R} 0 0 1 ${K}L${N}Z`, light)
      + pth(`M${A}A${R} ${R} 0 0 1 ${K}`) + ln(A[0], A[1], B[0], B[1]) + ln(B[0], B[1], N[0], N[1]) + ln(A[0], A[1], N[0], N[1]) + square(B[0], B[1], 1, -1, 9)
      + Te(B[0] - 8, 90, "30 cm", 13) + dim(B[0] - 4, A[1] + 4, B[0] - 4, B[1] - 4, 8)
      + T(Q[0] + 22, Q[1] - 22, "가", 14) + ln(Q[0] + 22, Q[1] - 26, Q[0] - 6, Q[1] - 8, ' stroke-width="1"')
      + T(K[0] + 26, K[1] - 14, "나", 14) + T(K[0] - 6, K[1] + 18, "ㄱ", 14) + T(N[0] + 2, N[1] + 18, "ㄴ", 14));
  })();

  const answerNote = " 필기 답과 독립 계산이 일치한다.";
  const releasedReason = "원문 PDF의 문장·수·단위·그림·답 형식을 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const tag = " (6-2 실력 5단원 재검수 2026-12-14)";

  const originals = {
    "6-2s-u5-e1-example-1": {
      prompt: P("오른쪽과 같이 반지름의 각각 20cm, 30cm인 두 바퀴가 있다. 두 바퀴는 길이가 4.32m인 벨트로 연결되어 있다. 두 바퀴의 회전수의 합이 60번일 때, 벨트의 회전수는 몇 번인가? (원주율 : 3.1)") + belt,
      answer: "10 1/3번",
      solution: P("바퀴의 회전수의 비는 반지름의 비의 거꾸로인 3:2이므로 두 바퀴는 각각 36번, 24번 돈다. 반지름이 20cm인 바퀴가 36번 도는 동안 벨트는 20×2×3.1×36=4464cm 움직이고, 벨트의 길이는 432cm이므로 벨트의 회전수는 4464÷432=10 1/3번이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e1-mission-2": {
      prompt: P("해림이는 반지름이 9m인 원 모양의 연못 둘레를 지름이 36cm인 굴렁쇠를 굴려가며 돌려고 한다. 굴렁쇠를 몇 바퀴 굴리면 처음의 자리로 돌아오게 되는가? (원주율 : 3.14)") + pond,
      answer: "50바퀴",
      solution: P("연못의 둘레는 9×2×3.14=56.52m=5652cm이고 굴렁쇠가 한 바퀴 구르는 길이는 36×3.14=113.04cm이다. 따라서 5652÷113.04=50바퀴를 굴려야 한다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e2-mission-2": {
      prompt: P("다음 도형에서 색칠한 부분의 넓이를 구하여라. (원주율:3.1)") + ringSector,
      answer: "86.8cm²",
      solution: P("색칠한 부분은 반지름이 18cm인 부채꼴에서 반지름이 10cm인 부채꼴을 뺀 것이다. 중심각이 45°이므로 (18×18−10×10)×3.1×45/360=224×3.1×1/8=86.8cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e2-mission-6": {
      prompt: P("세 원의 반지름은 모두 5cm이고 삼각형의 세 꼭짓점은 각각 세 원의 중심이다. 색칠한 부분의 넓이를 구하여라.(원주율:3.14)") + threeCircles,
      answer: "196.25cm²",
      solution: P("세 원의 넓이의 합은 5×5×3.14×3=235.5cm²이다. 삼각형 안쪽에 들어간 세 부채꼴의 중심각의 합은 삼각형의 세 각의 합인 180°이므로 넓이의 합은 원 반 개인 5×5×3.14÷2=39.25cm²이다. 따라서 색칠한 부분의 넓이는 235.5−39.25=196.25cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e3-mission-2": {
      prompt: P("다음 그림에서 사각형 ㄱㄴㄷㄹ은 한 변의 길이가 16cm인 정사각형이다. 정사각형 안에 원 1개와 사분원 4개를 그렸을 때, 색칠한 부분의 넓이를 구하여라. (원주율:3.14)") + circleStar,
      answer: "145.92cm²",
      solution: P("가운데 별 모양의 넓이는 정사각형의 넓이에서 사분원 4개(반지름 8cm인 원 1개)의 넓이를 뺀 16×16−8×8×3.14=55.04cm²이다. 원의 넓이는 8×8×3.14=200.96cm²이므로 색칠한 부분의 넓이는 200.96−55.04=145.92cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e3-mission-3": {
      prompt: P("다음 그림은 반지름이 10cm인 원의 둘레를 12등분하여 점을 찍은 것이다. 12등분한 점 중 세 점을 각각 ㄱ, ㄴ, ㄷ이라 할 때 색칠한 부분의 넓이는 몇 cm²인가? (원주율:3)") + circle12,
      answer: "125cm²",
      solution: P("ㄱ은 ㄴ과 ㄷ의 한가운데 점이므로 색칠한 부분은 반지름이 10cm인 사분원과 밑변과 높이가 10cm인 직각삼각형을 합한 것이다. 사분원의 넓이는 10×10×3×1/4=75cm², 삼각형의 넓이는 10×10÷2=50cm²이므로 75+50=125cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e3-mission-4": {
      prompt: P("다음 도형은 정사각형의 네 꼭짓점을 각각 원의 중심으로 하여 원의 일부를 그린 것이다. 색칠한 부분의 넓이는 몇 cm²인가? (원주율:3)") + fourArcs,
      answer: "73cm²",
      solution: P("정사각형의 한 변은 7+13=20cm이므로 넓이는 400cm²이다. 사분원은 반지름이 7cm인 것 2개, 13cm인 것 2개이므로 넓이의 합은 (7×7×2+13×13×2)×3×1/4=327cm²이다. 색칠한 부분의 넓이는 400−327=73cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e3-mission-5": {
      prompt: P("다음 그림과 같이 중심이 같은 두 원에서 색칠한 부분과 넓이가 같은 원의 지름의 길이를 구하여라. (원주율:3.14)") + concentric,
      answer: "12cm",
      solution: P("색칠한 부분의 넓이는 10×10×3.14−8×8×3.14=113.04cm²이다. 넓이가 113.04cm²인 원의 반지름을 □라 하면 □×□×3.14=113.04에서 □×□=36이므로 □=6cm이다. 따라서 지름은 12cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e4-mission-1": {
      prompt: P("반지름이 12cm인 반원을 다음 그림과 같이 점 ㄱ을 중심으로 30° 회전시켰을 때, 색칠한 부분의 넓이를 구하여라. (원주율: 3.14)") + rotatedHalf,
      answer: "150.72cm²",
      solution: P("회전하기 전과 후의 반원이 겹치는 부분을 빼고 생각하면 색칠한 부분의 넓이는 반지름이 24cm이고 중심각이 30°인 부채꼴의 넓이와 같다. 따라서 24×24×3.14×30/360=150.72cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e4-mission-4": {
      prompt: P("다음 도형은 반지름이 20cm인 원의 일부분 안에 지름이 20cm인 반원 2개를 그린 것이다. 색칠한 부분의 넓이를 구하여라. (원주율: 3)") + quarterSemis,
      answer: "200cm²",
      solution: P("반원 하나의 넓이는 10×10×3÷2=150cm²이다. 두 반원이 겹치는 부분은 사분원(10×10×3×1/4=75cm²)에서 직각이등변삼각형(10×10÷2=50cm²)을 뺀 것의 2배이므로 (75−50)×2=50cm²이다. 색칠한 부분은 두 반원에서 겹친 부분을 각각 뺀 것이므로 150+150−50−50=200cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e5-mission-1": {
      prompt: P("지름이 2cm인 원이 다음 그림과 같이 삼각형의 바깥쪽 둘레를 따라 움직였을 때, 원의 중심이 움직인 거리는 몇 cm인가? (원주율:3.14)") + triangleCircle,
      answer: "30.28cm",
      solution: P("원의 중심은 삼각형의 세 변과 같은 길이 8+6+10=24cm만큼 곧게 움직이고, 세 꼭짓점에서 합쳐 반지름이 1cm인 원의 둘레만큼 호를 그리며 움직인다. 따라서 24+1×2×3.14=30.28cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e5-mission-2": {
      prompt: P("다음 그림은 한 변의 길이가 12cm인 정삼각형의 둘레를 반지름이 2cm인 원이 돌고 있는 것이다. 원이 정삼각형의 둘레를 한바퀴 돌았을 때, 원이 지나간 곳의 넓이를 구하여라. (원주율:3.1)") + triangleCircle2,
      answer: "193.6cm²",
      solution: P("원은 삼각형의 바깥쪽에 붙어서 돈다. 변을 따라 지나간 부분은 가로 12cm, 세로 4cm(원의 지름)인 직사각형 3개이므로 12×4×3=144cm²이다. 꼭짓점에서는 반지름이 4cm이고 중심각이 120°인 부채꼴 3개가 지나가고, 합치면 반지름이 4cm인 원이므로 4×4×3.1=49.6cm²이다. 따라서 144+49.6=193.6cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e5-mission-4": {
      prompt: P("다음 그림과 같이 한 변의 길이가 10cm인 정사각형의 둘레를 따라 반지름이 3cm인 원이 돌고 있다. 원이 정사각형의 둘레를 한 바퀴 돌았을 때 원이 지나간 곳의 넓이와 정사각형의 넓이의 차를 구하여라. (원주율:3)") + squareCircle,
      answer: "248cm²",
      solution: P("원이 지나간 곳은 변을 따라 가로 10cm 세로 6cm인 직사각형 4개와 꼭짓점마다 반지름 6cm인 사분원 4개로 나뉜다. 넓이는 10×6×4+6×6×3=348cm²이다. 정사각형의 넓이는 100cm²이므로 차는 348−100=248cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-example-1": {
      prompt: P("오른쪽 그림에서 반지름이 8cm인 원과 직사각형 ㄱㄴㄷㄹ의 넓이가 같을 때, 색칠한 부분의 넓이는 몇 cm²인가? (원주율: 3)") + circleRect,
      answer: "144cm²",
      solution: P("원의 넓이는 8×8×3=192cm²이므로 직사각형의 넓이도 192cm²이다. 직사각형과 원이 겹친 부분은 사분원이고 넓이는 8×8×3×1/4=48cm²이다. 색칠한 부분은 직사각형에서 겹친 부분을 뺀 것이므로 192−48=144cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-example-3": {
      prompt: P("오른쪽 그림은 직각삼각형 ㄱㄴㄷ 안에 그릴 수 있는 가장 큰 원을 그린 것이다. 직각삼각형 ㄱㄴㄷ 안에 그린 원의 둘레는 몇 cm인지 구해 보아라. (원주율: 3.14)") + rightIncircle1,
      answer: "25.12cm",
      solution: P("직각삼각형의 넓이는 10×24÷2=120cm²이다. 원의 중심에서 세 변에 이르는 거리(원의 반지름)를 □라 하면 세 변을 밑변으로 하는 삼각형 3개의 넓이의 합이므로 (10+24+26)×□÷2=120에서 □=4cm이다. 따라서 원의 둘레는 4×2×3.14=25.12cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-example-4": {
      prompt: P("오른쪽 그림과 같이 삼각형과 원이 겹쳐져 있다. 겹쳐진 부분의 넓이는 삼각형 넓이의 1/6이고, 원 넓이의 3/11일 때, (삼각형의 넓이) : (원의 넓이)를 가장 작은 자연수의 비로 나타내어라. (원주율 : 3)").replace("1/6", `<span class="math-fraction" role="img" aria-label="6분의 1"><span>1</span><span>6</span></span>`).replace("3/11", `<span class="math-fraction" role="img" aria-label="11분의 3"><span>3</span><span>11</span></span>`) + triCircleOverlap,
      answer: "18:11",
      solution: P("겹쳐진 부분의 넓이를 1로 보면 삼각형의 넓이는 6, 원의 넓이는 11/3이다. 따라서 (삼각형):(원)=6:11/3=18:11이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-mission-1": {
      prompt: P("다음 그림에서 색칠한 부분의 넓이가 직사각형 넓이의 1/2일 때, 직사각형의 가로는 몇 cm인지 구하여라. (원주율:3.14)").replace("1/2", `<span class="math-fraction" role="img" aria-label="2분의 1"><span>1</span><span>2</span></span>`) + quarterRect,
      answer: "14.13cm",
      solution: P("색칠한 부분은 반지름이 9cm인 사분원이므로 넓이는 9×9×3.14×1/4=63.585cm²이다. 이것이 직사각형 넓이의 1/2이므로 직사각형의 넓이는 127.17cm²이다. 세로가 9cm이므로 가로는 127.17÷9=14.13cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-mission-2": {
      prompt: P("가 도형은 반지름이 10cm인 원이고, 나 도형은 반지름이 30cm인 부채꼴이다. 가 도형과 나 도형을 다음 그림과 같이 겹쳐 놓을 때, 겹치지 않는 부분의 넓이가 같다. 부채꼴 나의 중심각의 크기는 몇 도인가? (원주율 : 3)") + circleSector,
      answer: "40°",
      solution: P("겹치지 않는 부분의 넓이가 같으므로 (가 전체의 넓이)=(나 전체의 넓이)이다. 가의 넓이는 10×10×3=300cm²이므로 30×30×3×□/360=300에서 □=40이다. 따라서 중심각은 40°이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-mission-4": {
      prompt: P("다음과 같이 원 ㉠과 원 ㉡이 겹쳐 있다. 겹친 부분의 넓이는 원 ㉠의 3/8이고, 원 ㉡의 2/3이며, 원 ㉠의 넓이가 64cm²라면 원 ㉡의 넓이는 몇 cm²인가? (단, 원주율 : 3.14)").replace("3/8", `<span class="math-fraction" role="img" aria-label="8분의 3"><span>3</span><span>8</span></span>`).replace("2/3", `<span class="math-fraction" role="img" aria-label="3분의 2"><span>2</span><span>3</span></span>`) + twoCircles,
      answer: "36cm²",
      solution: P("겹친 부분의 넓이는 64×3/8=24cm²이다. 이것이 원 ㉡의 2/3이므로 원 ㉡의 넓이는 24÷2/3=24×3/2=36cm²이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-mission-5": {
      prompt: P("다음 도형은 직각삼각형 안에 원을 꼭 맞게 그린 것이다. 직각삼각형 안에 그린 원의 원주는 몇 cm인지 구하여라. (원주율:3.14)") + rightIncircle2,
      answer: "12.56cm",
      solution: P("직각삼각형의 넓이는 6×8÷2=24cm²이다. 원의 반지름을 □라 하면 세 변을 밑변으로 하는 삼각형 3개의 넓이의 합이므로 (6+10+8)×□÷2=24에서 □=2cm이다. 따라서 원주는 2×2×3.14=12.56cm이다."),
      resultContract: "single-value"
    },
    "6-2s-u5-e6-mission-6": {
      prompt: P("반지름이 30cm인 원의 1/4과 직각삼각형이 다음과 같이 겹쳐 있다. 색칠한 부분 가와 나의 넓이가 같다면 선분 ㄱㄴ의 길이는 몇 cm인가? (단, 원주율: 3.14)").replace("1/4", `<span class="math-fraction" role="img" aria-label="4분의 1"><span>1</span><span>4</span></span>`) + quarterTriangle,
      answer: "17.1cm",
      solution: P("가와 나의 넓이가 같으므로 (사분원의 넓이)=(직각삼각형의 넓이)이다. 사분원의 넓이는 30×30×3.14×1/4=706.5cm²이므로 직각삼각형의 밑변은 706.5×2÷30=47.1cm이다. 따라서 선분 ㄱㄴ의 길이는 47.1−30=17.1cm이다."),
      resultContract: "single-value"
    }
  };

  const open = (id, contract, note) => ({ sourceItemId: id, candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract, reason: releasedReason + (note || ""), transcriptionFixed: Boolean(note) });
  const hold = (id, readable, independent, handwriting, contract, reason) => ({ sourceItemId: id, candidateTypeId: null, sourceReadable: readable, verified: false, independent, handwriting, contract, reason: "확인 필요: " + reason + tag });
  const noWork = "책에 필기 풀이·답이 없어 독립 계산과 대조하지 못했습니다.";
  const mismatch = "원문을 다시 대조하고 독립 계산했으나 책의 필기 답이 독립 계산과 달라 잠금을 유지합니다.";
  const boxVsLine = "책의 필기 답 상자와 계산 줄이 서로 달라 최종 답을 확정하지 못했습니다.";
  const scribbled = "책의 필기가 겹치고 지저분해 최종 답을 판독하지 못했습니다.";
  const figureHidden = "도형의 인쇄 선·점 이름이 필기에 가려 원문 그림을 확정하지 못했습니다.";

  const items = [
    hold("6-2s-u5-e1-exploration", true, false, "unclear", "explanation", "설명을 쓰는 문항이라 정해진 답 형식이 없어 자동 확인 대상으로 삼지 않습니다."),
    open("6-2s-u5-e1-example-1", "single-value", " 전사 수정: 회전수의 합 단위를 번으로, 반지름 문장을 인쇄된 대로, 그림의 작은 바퀴를 왼쪽·큰 바퀴를 오른쪽으로 바로잡음."),
    hold("6-2s-u5-e1-example-2", false, false, "unclear", null, figureHidden),
    hold("6-2s-u5-e1-example-3", true, true, "mismatch", "ordered-pair", "책의 필기 계산과 독립 계산이 서로 달라 잠금을 유지합니다."),
    open("6-2s-u5-e1-mission-2", "single-value", " 인쇄된 연못 그림의 아이는 옮기지 않고 굴렁쇠와 막대만 남김."),
    hold("6-2s-u5-e1-mission-6", false, false, "unclear", null, "나선 모양 그림의 선과 필기가 겹치고 필기 답 상자가 서로 달라 확정하지 못했습니다."),
    hold("6-2s-u5-e2-exploration", false, false, "unclear", null, "빈칸과 필기 답 상자의 대응을 확정하지 못했습니다."),
    hold("6-2s-u5-e2-example-1", false, false, "unclear", null, noWork),
    hold("6-2s-u5-e2-example-2", false, false, "unclear", null, noWork),
    hold("6-2s-u5-e2-example-3", true, true, "unclear", "single-value", noWork),
    hold("6-2s-u5-e2-example-4", false, false, "unclear", null, noWork),
    open("6-2s-u5-e2-mission-2", "single-value", " 도형의 점선 호는 길이 표시로, 손으로 그린 선은 옮기지 않음."),
    open("6-2s-u5-e2-mission-6", "single-value", " 삼각형 각의 크기는 필기라 옮기지 않고 인쇄된 음영만 옮김."),
    hold("6-2s-u5-e3-exploration", false, false, "unclear", null, "도형 나의 그림이 복잡해 원문 그림을 확정하지 못했습니다."),
    hold("6-2s-u5-e3-example-2", false, false, "unclear", null, "초승달 모양 도형의 인쇄 구조와 필기 표시가 겹쳐 확정하지 못했습니다."),
    hold("6-2s-u5-e3-example-3", true, true, "mismatch", "single-value", mismatch),
    hold("6-2s-u5-e3-example-4", false, false, "unclear", null, "도형이 복잡하고 필기가 겹쳐 원문 그림을 확정하지 못했습니다."),
    hold("6-2s-u5-e3-mission-1", false, false, "unclear", null, scribbled),
    open("6-2s-u5-e3-mission-2", "single-value", " 사각형 꼭짓점 이름과 길이 표시는 인쇄된 대로, 가운데 별 모양의 선은 인쇄선으로 옮김."),
    open("6-2s-u5-e3-mission-3", "single-value", " 필기로 쓴 길이 50은 옮기지 않음."),
    open("6-2s-u5-e3-mission-4", "single-value", " 인쇄된 길이는 오른쪽 두 개만 옮기고 필기로 쓴 7, 13은 넣지 않음."),
    open("6-2s-u5-e3-mission-5", "single-value", " 구하는 것이 반지름이 아닌 지름임을 바로잡음."),
    hold("6-2s-u5-e3-mission-6", false, false, "unclear", null, "도형이 복잡하고 필기가 겹쳐 원문 그림을 확정하지 못했습니다."),
    hold("6-2s-u5-e4-exploration", false, false, "unclear", null, "그림이 빗금에 덮여 원문 그림을 확정하지 못했습니다."),
    hold("6-2s-u5-e4-example-1", false, true, "match", "single-value", "그림의 점 이름이 짙은 칸에 가려 원문 그림을 확정하지 못했습니다."),
    hold("6-2s-u5-e4-example-2", true, true, "unclear", "single-value", boxVsLine),
    hold("6-2s-u5-e4-example-3", false, false, "unclear", null, scribbled),
    hold("6-2s-u5-e4-example-4", false, false, "unclear", null, scribbled),
    open("6-2s-u5-e4-mission-1", "single-value", " 필기로 쓴 24, 12는 옮기지 않고 인쇄된 12cm와 30°만 옮김."),
    hold("6-2s-u5-e4-mission-2", false, false, "unclear", null, "그림이 불분명하고 필기 답의 형태가 계산 줄과 달라 확정하지 못했습니다."),
    hold("6-2s-u5-e4-mission-3", false, false, "unclear", null, "필기 수와 색칠 부분이 모호해 확정하지 못했습니다."),
    open("6-2s-u5-e4-mission-4", "single-value"),
    hold("6-2s-u5-e4-mission-5", false, false, "unclear", null, "그림이 복잡하고 필기 답 상자가 둘이라 확정하지 못했습니다."),
    hold("6-2s-u5-e4-mission-6", false, false, "unclear", null, "그림이 복잡하고 필기 답 상자가 둘이라 확정하지 못했습니다."),
    hold("6-2s-u5-e5-exploration", true, true, "mismatch", "single-value", mismatch),
    hold("6-2s-u5-e5-example-1", true, true, "unclear", "single-value", boxVsLine),
    hold("6-2s-u5-e5-example-2", false, false, "unclear", null, scribbled),
    hold("6-2s-u5-e5-example-3", false, false, "unclear", null, noWork),
    open("6-2s-u5-e5-mission-1", "single-value", " 필기로 그은 중심선과 바깥 띠는 옮기지 않음."),
    open("6-2s-u5-e5-mission-2", "single-value", " 필기로 그은 바깥 띠와 숫자는 옮기지 않고 인쇄된 12cm, 2cm만 옮김."),
    hold("6-2s-u5-e5-mission-3", false, false, "unclear", null, "그림이 불분명해 원문 그림을 확정하지 못했습니다."),
    open("6-2s-u5-e5-mission-4", "single-value", " 손으로 그린 바깥 둘레선과 연장선은 옮기지 않음."),
    hold("6-2s-u5-e5-mission-5", false, false, "unclear", null, figureHidden),
    hold("6-2s-u5-e5-mission-6", false, false, "unclear", null, "책의 필기 답이 범위 형태로 여러 개 적혀 있어 확정하지 못했습니다."),
    hold("6-2s-u5-e6-exploration", false, false, "unclear", null, noWork),
    open("6-2s-u5-e6-example-1", "single-value", " 필기로 쓴 8, 24는 옮기지 않음."),
    hold("6-2s-u5-e6-example-2", true, true, "unclear", "single-value", noWork),
    open("6-2s-u5-e6-example-3", "single-value", " 필기로 쓴 10cm 표시 동그라미와 안쪽 선은 옮기지 않음."),
    open("6-2s-u5-e6-example-4", "single-value", " 필기 기호와 빗금은 옮기지 않음."),
    open("6-2s-u5-e6-mission-1", "single-value", " 필기 9와 곡선 표시는 옮기지 않음. 그림 안의 흰 글자는 9cm로 읽음."),
    open("6-2s-u5-e6-mission-2", "single-value", " 필기 빗금과 다는 옮기지 않음."),
    hold("6-2s-u5-e6-mission-3", false, false, "unclear", null, "접은 종이의 그림 구조를 확정하지 못했습니다."),
    open("6-2s-u5-e6-mission-4", "single-value"),
    open("6-2s-u5-e6-mission-5", "single-value", " 필기 안쪽 선은 옮기지 않음."),
    open("6-2s-u5-e6-mission-6", "single-value", " 필기 다와 30은 옮기지 않음. 필기 답의 7이 1처럼 꺾여 보여 확대해 읽음.")
  ];

  const integrityPatch = {};

  function apply() {
    if (items.length !== 55 || new Set(items.map(item => item.sourceItemId)).size !== 55) throw new Error("Sonnet U5 검수 묶음은 55개 문항이어야 합니다.");
    for (const item of items.filter(entry => entry.verified)) if (!originals[item.sourceItemId]) throw new Error(`원문 누락: ${item.sourceItemId}`);
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 Sonnet U5 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`Sonnet U5 잠금 상태 오류: ${review.sourceItemId}`);
      const original = originals[review.sourceItemId];
      if (review.verified) {
        root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
          ...original, sourceItemId: review.sourceItemId, sourceStructurePreserved: true, sourceExact: true,
          independentAnswerCalculated: true, handwrittenAnswerMatches: true, publisherAnswerVerified: false, officialAnswerVerified: false, automaticGrading: false
        };
      }
      else if (root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId]) {
        // 잠긴 문항에 예전 저장 답이 남아 있으면 비워 답이 노출되지 않게 한다.
        root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = { ...root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId], answer: "", solution: "" };
      }
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.verified ? true : Boolean(type.fixedOriginalRegistered);
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
    }
    return api;
  }

  const api = { items, originals, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-14: 6-2 실력 3단원(공간과 입체) 본책 잠금 문항 재검수 (Sonnet).
// 원본 PDF를 확대해 다시 읽고, 쌓기나무 개수·앞/옆 모양·색칠된 면 수는 코드로 세어 원문 도식과 필기 답을 대조했다.
// 다시 읽어도 도식을 판독하지 못했거나 필기 답과 독립 계산이 다른 문항은 잠금을 유지한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET_U3 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  /* ---------- 쌓기나무 계산 도우미 (높이 배열: 행은 뒤쪽 → 앞쪽, 열은 왼쪽 → 오른쪽) ---------- */
  const frontView = h => h[0].map((_, c) => Math.max(...h.map(row => row[c])));
  // 오른쪽 옆에서 보면 왼쪽이 앞쪽이다: 앞쪽 행부터 읽는다.
  const sideView = h => h.map(row => Math.max(...row)).reverse();
  const total = h => h.flat().reduce((a, b) => a + b, 0);
  const exposedFaces = h => {
    const R = h.length, C = h[0].length, freq = [0, 0, 0, 0, 0, 0, 0];
    let faces = 0;
    for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) {
      for (let level = 1; level <= h[r][c]; level += 1) {
        let n = Number(level === 1) + Number(level === h[r][c]);
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const rr = r + dr, cc = c + dc;
          const other = rr >= 0 && rr < R && cc >= 0 && cc < C ? h[rr][cc] : 0;
          if (other < level) n += 1;
        }
        freq[n] += 1; faces += n;
      }
    }
    return { freq: freq.slice(0, 6), faces };
  };
  const cube = (n, m = n) => Array.from({ length: m }, () => Array(n).fill(n));
  const product = (values, count) => count === 0 ? [[]] : product(values, count - 1).flatMap(rest => values.map(v => [...rest, v]));

  /* ---------- SVG 도우미 ---------- */
  const INK = "#111";
  const text = (x, y, s, size = 15, anchor = "middle") => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${INK}" font-family="inherit">${s}</text>`;
  const svg = (viewBox, label, body, max = 640, id = "") => `<svg viewBox="${viewBox}" role="img" aria-label="${label}"${id ? ` data-sil62u3="${id}"` : ""} xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${max}px;height:auto;display:block;margin:10px auto;font-family:inherit">${body}</svg>`;
  const P = body => `<p>${body}</p>`;
  const bottomFills = (heights, rows, colOffset = 0, rowOffsetBottom = 0) => heights.flatMap((h, c) => Array.from({ length: h }, (_, k) => [rows - 1 - rowOffsetBottom - k, c + colOffset]));
  // 점선 모눈. fills 의 칸은 회색으로 채워 실선으로 두른다. 칸마다 보이지 않는 rect 를 두어 판서가 좌표를 찾게 한다.
  function grid(name, x, y, cols, rows, cell, fills = []) {
    let s = "";
    for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
      s += `<rect data-g="${name}" data-r="${r}" data-c="${c}" x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="none" stroke="none"/>`;
    }
    fills.forEach(([r, c]) => { s += `<rect x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="#d9d9d9" stroke="${INK}" stroke-width="1.6"/>`; });
    for (let c = 1; c < cols; c += 1) s += `<path d="M${x + c * cell} ${y}V${y + rows * cell}" stroke="#555" stroke-width="1" stroke-dasharray="3 3" fill="none"/>`;
    for (let r = 1; r < rows; r += 1) s += `<path d="M${x} ${y + r * cell}H${x + cols * cell}" stroke="#555" stroke-width="1" stroke-dasharray="3 3" fill="none"/>`;
    fills.forEach(([r, c]) => { s += `<rect x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="none" stroke="${INK}" stroke-width="1.6"/>`; });
    s += `<rect x="${x}" y="${y}" width="${cols * cell}" height="${rows * cell}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
    return s;
  }
  // 위에서 본 모양: 칸에 수가 적힌 것(수 있음) 또는 모양만 있는 것.
  function topShape(name, x, y, cells, cell, withNumbers = true) {
    return cells.map(([r, c, v]) => `<rect data-g="${name}" data-r="${r}" data-c="${c}"${v != null ? ` data-v="${v}"` : ""} x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="#ececec" stroke="${INK}" stroke-width="1.6"/>`
      + (withNumbers && v != null ? text(x + c * cell + cell / 2, y + r * cell + cell / 2 + 7, v, 20) : "")).join("");
  }
  function table(name, x, y, cw, rh, values) {
    let s = "";
    for (let i = 0; i < 6; i += 1) {
      s += `<rect x="${x + i * cw}" y="${y}" width="${cw}" height="${rh}" fill="none" stroke="${INK}" stroke-width="1.6"/>`
        + `<rect data-g="${name}" data-c="${i}" x="${x + i * cw}" y="${y + rh}" width="${cw}" height="${rh}" fill="none" stroke="${INK}" stroke-width="1.6"/>`
        + text(x + i * cw + cw / 2, y + rh / 2 + 6, i, 18)
        + (values ? text(x + i * cw + cw / 2, y + rh * 1.5 + 6, values[i], 18) : "");
    }
    return s;
  }
  // 등각 투영 쌓기나무(앞 오른쪽 위에서 본 그림). 높이 배열의 행은 뒤 → 앞.
  function isoStack(h, size, ox, oy, tag) {
    const R = h.length, C = h[0].length, hh = Math.sqrt(3) * size / 2, d = size / 2, maxH = Math.max(...h.flat());
    const baseY = oy + R * d + maxH * size;
    const v = (x, y, z) => `${(ox + (x + y) * hh).toFixed(1)},${(baseY + (x - y) * d - z * size).toFixed(1)}`;
    const face = pts => pts.map(p => v(...p)).join(" ");
    const cubes = [];
    for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) for (let k = 0; k < h[r][c]; k += 1) cubes.push({ x: c, y: R - 1 - r, z: k });
    cubes.sort((a, b) => b.y - a.y || a.x - b.x || a.z - b.z);
    const body = cubes.map(({ x, y, z }) => `<g data-cube="true" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round">`
      + `<polygon points="${face([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]])}" fill="#fff"/>`
      + `<polygon points="${face([[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]])}" fill="#d4d4d4"/>`
      + `<polygon points="${face([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]])}" fill="#ececec"/></g>`).join("");
    return { svg: `<g data-iso="${tag}" data-cube-count="${cubes.length}">${body}</g>`, width: (R + C) * hh, height: R * d + C * d + maxH * size, count: cubes.length };
  }

  /* ---------- 문항별 원문(지문·도식)과 독립 계산 ---------- */
  const entries = {};
  const ANS_FILL = true;

  // 예제 1-3: 위에서 본 모양(수)에서 앞·옆에서 본 모양을 그린다.
  (function () {
    const h = [[4, 2, 1], [1, 3, 0]];
    const front = frontView(h), side = sideView(h);
    if (front.join() !== "4,3,1" || side.join() !== "3,4") throw new Error("3단원 예제 1-3 계산 불일치");
    const body = answered => topShape("top", 30, 30, [[0, 0, 4], [0, 1, 2], [0, 2, 1], [1, 0, 1], [1, 1, 3]], 38)
      + `<path d="M178 49H152M159 43L152 49L159 55" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(196, 54, "옆", 15)
      + `<path d="M68 128V110M62 117L68 110L74 117" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(68, 148, "앞", 15)
      + grid("front", 260, 30, 4, 4, 30, answered ? bottomFills(front, 4) : []) + text(320, 175, "앞", 15)
      + grid("side", 440, 30, 4, 4, 30, answered ? bottomFills(side, 4) : []) + text(500, 175, "옆", 15);
    entries["6-2s-u3-e1-example-3"] = {
      prompt: P("오른쪽 그림은 쌓기나무로 쌓은 모양을 위에서 본 모양이다. 각 칸에 쓰여진 수는 그 칸에 쌓아 놓은 쌓기나무의 개수이다. 쌓아 놓은 쌓기나무를 앞, 옆에서 본 모양을 각각 그려라.")
        + svg("0 0 640 195", "위에서 본 모양과 앞·옆에서 본 모양을 그릴 빈 모눈", body(false), 640, "e1-example-3"),
      answer: "앞에서 본 모양은 왼쪽부터 4칸·3칸·1칸 높이, 옆에서 본 모양은 왼쪽부터 3칸·4칸 높이 (정답 그림 참고)",
      answerVisual: svg("0 0 640 195", "앞에서 본 모양과 옆에서 본 모양", body(true), 640),
      solution: P("앞에서 보면 각 세로줄에서 가장 높은 쌓기나무만 보인다. 왼쪽 줄부터 4개(4, 1 중 큰 수), 3개(2, 3 중 큰 수), 1개이다.")
        + P("오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄은 1, 3 중 큰 수인 3개, 뒤쪽 줄은 4, 2, 1 중 큰 수인 4개이다."),
      contract: "multi-view-drawing"
    };
  })();

  // Mission 3: 층별 모양에서 위·앞·오른쪽 옆에서 본 모양을 그린다.
  (function () {
    const L1 = [[1, 1, 1], [1, 1, 1], [1, 0, 0]], L2 = [[1, 1, 1], [1, 0, 0], [0, 0, 0]], L3 = [[1, 0, 1], [0, 0, 0], [0, 0, 0]];
    const h = L1.map((row, r) => row.map((_, c) => L1[r][c] + L2[r][c] + L3[r][c]));
    const topCells = h.flatMap((row, r) => row.map((v, c) => v ? [r, c] : null).filter(Boolean));
    const front = frontView(h), side = sideView(h);
    if (total(h) !== 13 || front.join() !== "3,2,3" || side.join() !== "1,2,3" || topCells.length !== 7) throw new Error("3단원 Mission 1-3 계산 불일치");
    const cellsOf = layer => layer.flatMap((row, r) => row.map((v, c) => v ? [r, c] : null).filter(Boolean));
    const arrow = x => `<path d="M${x} 150V132M${x - 6} 139L${x} 132L${x + 6} 139" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(x, 170, "앞", 15);
    const body = answered => [["L1", 40, "1층", L1], ["L2", 230, "2층", L2], ["L3", 420, "3층", L3]].map(([name, x, label, layer]) => text(x + 45, 20, label, 15) + grid(name, x, 30, 3, 3, 30, cellsOf(layer)) + arrow(x + 45)).join("")
      + grid("top", 40, 210, 3, 3, 30, answered ? topCells : []) + text(85, 322, "위", 15)
      + grid("front", 230, 210, 3, 3, 30, answered ? bottomFills(front, 3) : []) + text(275, 322, "앞", 15)
      + grid("side", 420, 210, 3, 3, 30, answered ? bottomFills(side, 3) : []) + text(465, 322, "오른쪽 옆", 15);
    entries["6-2s-u3-e1-mission-3"] = {
      prompt: P("다음 쌓기나무로 쌓은 모양을 층별로 나타낸 모양을 보고 위, 앞, 오른쪽 옆에서 본 모양을 각각 그려 보아라.")
        + svg("0 0 560 335", "층별로 나타낸 쌓기나무 모양과 위·앞·오른쪽 옆에서 본 모양을 그릴 빈 모눈", body(false), 560, "e1-mission-3"),
      answer: "위: 위 두 줄과 아래 줄의 왼쪽 칸, 앞: 왼쪽부터 3칸·2칸·3칸 높이, 오른쪽 옆: 왼쪽부터 1칸·2칸·3칸 높이 (정답 그림 참고)",
      answerVisual: svg("0 0 560 335", "위, 앞, 오른쪽 옆에서 본 모양", body(true), 560),
      solution: P("1층·2층·3층의 칸을 겹쳐 각 자리의 쌓기나무 수를 구하면 뒤쪽 줄은 3, 2, 3개, 가운데 줄은 2, 1, 1개, 앞쪽 줄은 1개이다.")
        + P("위에서는 쌓기나무가 있는 7칸이 보인다. 앞에서는 줄마다 가장 높은 3, 2, 3개가 보인다. 오른쪽 옆에서는 왼쪽이 앞쪽이므로 1, 2, 3개가 보인다."),
      contract: "multi-view-drawing"
    };
  })();

  // Mission 4: 위에서 본 모양(수)에서 앞·옆에서 본 모양을 그린다.
  (function () {
    const h = [[4, 1, 2], [1, 0, 3]];
    const front = frontView(h), side = sideView(h);
    if (front.join() !== "4,1,3" || side.join() !== "3,4") throw new Error("3단원 Mission 1-4 계산 불일치");
    const body = answered => topShape("top", 30, 30, [[0, 0, 4], [0, 1, 1], [0, 2, 2], [1, 0, 1], [1, 2, 3]], 38)
      + `<path d="M178 49H152M159 43L152 49L159 55" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(196, 54, "옆", 15)
      + `<path d="M68 128V110M62 117L68 110L74 117" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(68, 148, "앞", 15)
      + grid("front", 250, 20, 5, 5, 28, answered ? bottomFills(front, 5) : []) + text(320, 185, "앞", 15)
      + grid("side", 440, 20, 5, 5, 28, answered ? bottomFills(side, 5) : []) + text(510, 185, "옆", 15);
    entries["6-2s-u3-e1-mission-4"] = {
      prompt: P("오른쪽 그림에서 □ 안의 수는 그 곳에 쌓아 올린 쌓기나무의 개수이다. 쌓아 놓은 쌓기나무를 앞, 옆에서 본 모양을 각각 그려라.")
        + svg("0 0 640 200", "위에서 본 모양과 앞·옆에서 본 모양을 그릴 빈 모눈", body(false), 640, "e1-mission-4"),
      answer: "앞에서 본 모양은 왼쪽부터 4칸·1칸·3칸 높이, 옆에서 본 모양은 왼쪽부터 3칸·4칸 높이 (정답 그림 참고)",
      answerVisual: svg("0 0 640 200", "앞에서 본 모양과 옆에서 본 모양", body(true), 640),
      solution: P("앞에서는 세로줄마다 가장 높은 쌓기나무만 보이므로 왼쪽부터 4개(4, 1 중 큰 수), 1개, 3개(2, 3 중 큰 수)이다.")
        + P("오른쪽 옆에서는 왼쪽이 앞쪽이므로 앞쪽 줄 3개(1, 3 중 큰 수), 뒤쪽 줄 4개(4, 1, 2 중 큰 수)이다."),
      contract: "multi-view-drawing"
    };
  })();

  // Mission 5: 위·옆에서 본 모양과 쌓기나무 16개로 쌓은 모양의 앞에서 본 모양을 그린다.
  (function () {
    const cells = [[0, 0], [0, 1], [1, 0], [1, 1], [1, 2], [2, 1], [3, 1], [3, 2], [3, 3]];
    const sideHeights = [1, 2, 3, 1]; // 오른쪽 옆에서 본 모양(왼쪽이 앞쪽). 앞쪽 행(r=3)부터.
    const solutions = [];
    for (const combo of product([1, 2, 3], cells.length)) {
      const h = Array.from({ length: 4 }, () => Array(4).fill(0));
      cells.forEach(([r, c], i) => { h[r][c] = combo[i]; });
      if (total(h) === 16 && sideView(h).join() === sideHeights.join()) solutions.push(h);
    }
    const fronts = new Set(solutions.map(h => frontView(h).join()));
    if (!solutions.length || fronts.size !== 1 || [...fronts][0] !== "3,3,3,1") throw new Error("3단원 Mission 1-5 계산 불일치");
    const front = [3, 3, 3, 1];
    const body = answered => topShape("top", 20, 30, cells.map(([r, c]) => [r, c]), 30, false) + text(80, 175, "위", 15)
      + topShape("sideRef", 200, 60, sideHeights.flatMap((v, c) => Array.from({ length: v }, (_, k) => [3 - k, c])), 30, false) + text(260, 175, "오른쪽 옆", 15)
      + grid("front", 420, 20, 5, 5, 28, answered ? bottomFills(front, 5) : []) + text(490, 185, "앞", 15);
    entries["6-2s-u3-e1-mission-5"] = {
      prompt: P("위와 옆에서 본 모양이 각각 그림과 같이 되도록 쌓기나무를 쌓았다. 사용한 쌓기나무가 16개일 때, 쌓은 모양의 앞에서 본 모양을 그려보아라.")
        + svg("0 0 640 200", "위에서 본 모양, 오른쪽 옆에서 본 모양과 앞에서 본 모양을 그릴 빈 모눈", body(false), 640, "e1-mission-5"),
      answer: "앞에서 본 모양은 왼쪽부터 3칸·3칸·3칸·1칸 높이 (정답 그림 참고)",
      answerVisual: svg("0 0 640 200", "앞에서 본 모양", body(true), 640),
      solution: P("오른쪽 옆에서 본 모양은 왼쪽(앞쪽)부터 1, 2, 3, 1칸 높이이다. 맨 앞줄은 3칸 모두 1개, 그 뒤의 한 칸은 2개, 맨 뒤 줄은 2칸 모두 1개이다.")
        + P("셋째 줄의 세 칸에는 가장 높은 3개가 있어야 하고, 전체가 16개이므로 앞의 합 3+2+2=7개를 빼면 셋째 줄은 16−7=9개이다. 세 칸이 모두 3개이다.")
        + P("앞에서는 줄마다 가장 높은 쌓기나무가 보이므로 왼쪽부터 3개, 3개, 3개, 1개이다."),
      contract: "multi-view-drawing"
    };
  })();

  // 예제 2-3: 위·앞·오른쪽 옆에서 본 그림이 같아지도록 쌓는 방법의 수.
  (function () {
    const cells = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 2]];
    const frontGiven = [1, 2, 2], sideGiven = [1, 2, 2];
    let ways = 0;
    for (const combo of product([1, 2], cells.length)) {
      const h = Array.from({ length: 3 }, () => Array(3).fill(0));
      cells.forEach(([r, c], i) => { h[r][c] = combo[i]; });
      if (frontView(h).join() === frontGiven.join() && sideView(h).join() === sideGiven.join()) ways += 1;
    }
    if (ways !== 7) throw new Error("3단원 예제 2-3 계산 불일치");
    const body = topShape("top", 30, 20, cells, 36, false) + text(84, 160, "위", 15)
      + topShape("frontRef", 240, 56, bottomFills(frontGiven, 2), 36, false) + text(294, 160, "앞", 15)
      + topShape("sideRef", 440, 56, bottomFills(sideGiven, 2), 36, false) + text(494, 160, "오른쪽 옆", 15);
    entries["6-2s-u3-e2-example-3"] = {
      prompt: P("위, 앞, 오른쪽 옆에서 본 그림이 다음과 같은 모양이 되도록 쌓기나무를 쌓는 방법은 모두 몇 가지인가?")
        + svg("0 0 640 175", "위, 앞, 오른쪽 옆에서 본 모양", body, 640, "e2-example-3"),
      answer: "7가지",
      solution: P("위에서 본 모양의 일곱 칸 가운데 앞쪽 줄 칸과 왼쪽 두 칸은 앞·옆에서 본 모양 때문에 1개로 정해진다.")
        + P("나머지 네 칸은 1개 또는 2개이고, 가운데·오른쪽 세로줄과 뒤쪽 두 가로줄에 각각 2개인 칸이 하나 이상 있어야 한다. 이런 경우는 모두 7가지이다."),
      contract: "single-value"
    };
  })();

  // 예제 2-4: 위·앞·오른쪽 옆에서 본 모양이 모두 3×3 정사각형일 때 쌓기나무 수의 최대와 최소의 차.
  (function () {
    const sums = [];
    for (const combo of product([1, 2, 3], 9)) {
      const h = [combo.slice(0, 3), combo.slice(3, 6), combo.slice(6, 9)];
      if (frontView(h).every(v => v === 3) && sideView(h).every(v => v === 3)) sums.push(total(h));
    }
    const max = Math.max(...sums), min = Math.min(...sums);
    if (max !== 27 || min !== 15 || max - min !== 12) throw new Error("3단원 예제 2-4 계산 불일치");
    const body = grid("square", 250, 20, 3, 3, 40, Array.from({ length: 9 }, (_, i) => [Math.floor(i / 3), i % 3]));
    entries["6-2s-u3-e2-example-4"] = {
      prompt: P("위, 앞, 오른쪽 옆에서 본 모양이 모두 오른쪽 그림과 같이 되도록 쌓기나무를 쌓았다. 쌓은 쌓기나무의 개수가 최대일 때와 최소일 때의 개수의 차는 몇 개인가?")
        + svg("0 0 640 155", "위, 앞, 오른쪽 옆에서 본 모양이 모두 같은 3×3 정사각형", body, 640, "e2-example-4"),
      answer: "12개",
      solution: P("위에서 본 모양이 3×3이므로 아홉 칸에 모두 쌓기나무가 있고, 앞과 옆에서 본 모양이 3×3이므로 높이는 최대 3개이다. 가장 많이 쌓으면 3×9=27개이다.")
        + P("가장 적게 쌓으려면 앞·옆에서 줄마다 3개인 칸이 하나씩 있어야 한다. 3개인 칸을 서로 다른 줄에 3군데 두고 나머지 6칸은 1개씩 쌓으면 3×3+6=15개이다. 따라서 차는 27−15=12개이다."),
      contract: "single-value"
    };
  })();

  // Mission 2-1: 위·앞·오른쪽 옆에서 본 모양이 같아지는 쌓기 방법의 수.
  (function () {
    const cells = [[0, 1], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1]];
    const frontGiven = [1, 3, 2], sideGiven = [1, 2, 3];
    let ways = 0;
    for (const combo of product([1, 2, 3], cells.length)) {
      const h = Array.from({ length: 3 }, () => Array(3).fill(0));
      cells.forEach(([r, c], i) => { h[r][c] = combo[i]; });
      if (frontView(h).join() === frontGiven.join() && sideView(h).join() === sideGiven.join()) ways += 1;
    }
    if (ways !== 2) throw new Error("3단원 Mission 2-1 계산 불일치");
    const body = text(85, 20, "위", 15) + topShape("top", 30, 30, cells.map(([r, c]) => [r + 1, c + 1]), 26, false) + grid("topGrid", 30, 30, 4, 5, 26)
      + text(255, 20, "앞", 15) + topShape("frontRef", 200, 30, bottomFills(frontGiven, 5, 1, 1).map(([r, c]) => [r, c]), 26, false) + grid("frontGrid", 200, 30, 4, 5, 26)
      + text(425, 20, "옆", 15) + topShape("sideRef", 370, 30, bottomFills(sideGiven, 5, 1, 1).map(([r, c]) => [r, c]), 26, false) + grid("sideGrid", 370, 30, 4, 5, 26);
    entries["6-2s-u3-e2-mission-1"] = {
      prompt: P("위, 앞, 오른쪽 옆에서 본 모양이 다음과 같은 모양이 되도록 쌓기나무를 쌓는 방법은 모두 몇 가지인가?")
        + svg("0 0 540 185", "위, 앞, 옆에서 본 모양", body, 540, "e2-mission-1"),
      answer: "2가지",
      solution: P("위에서 본 모양의 여섯 칸 가운데 앞에서 본 모양의 높이가 1인 줄과 옆에서 본 모양의 높이가 1인 줄에 있는 칸은 1개로 정해진다. 맨 뒤 칸은 3개이다.")
        + P("가운데 줄의 가운데 칸만 1개 또는 2개가 가능하므로 쌓는 방법은 2가지이다."),
      contract: "single-value"
    };
  })();

  // Mission 2-6: 규칙에 따라 쌓은 (5번째) 쌓기나무의 개수.
  (function () {
    const shape = n => ({ column: [n * n, n * (n + 1), n], row: [n, 2 * n, 2 * n * (n + 1), 2 * n * n] });
    const sums = [1, 2, 3, 4, 5].map(n => { const s = shape(n); return s.column[0] + s.column[1] + s.row.reduce((a, b) => a + b, 0); });
    const given = [[1, 2, [1, 2, 4, 2]], [4, 6, [2, 4, 12, 8]], [9, 12, [3, 6, 24, 18]], [16, 20, [4, 8, 40, 32]]];
    given.forEach(([top, middle, row], i) => {
      const s = shape(i + 1);
      if (s.column[0] !== top || s.column[1] !== middle || s.row.join() !== row.join()) throw new Error("3단원 Mission 2-6 규칙 불일치");
    });
    if (sums[4] !== 180) throw new Error("3단원 Mission 2-6 계산 불일치");
    const pieces = [["첫 번째", 30, 20, given[0]], ["두 번째", 330, 20, given[1]], ["세 번째", 30, 190, given[2]], ["네 번째", 330, 190, given[3]]];
    const body = pieces.map(([name, x, y, [top, middle, row]]) => {
      const cw = 36, ch = 30, boxes = [[0, 0, top], [1, 0, middle], [2, 0, row[0]], [2, 1, row[1]], [2, 2, row[2]], [2, 3, row[3]]];
      return boxes.map(([r, c, v]) => `<rect x="${x + c * cw}" y="${y + r * ch}" width="${cw}" height="${ch}" fill="none" stroke="${INK}" stroke-width="1.6"/>` + text(x + c * cw + cw / 2, y + r * ch + 21, v, 17)).join("") + text(x + 72, y + 112, `(${name})`, 14);
    }).join("");
    entries["6-2s-u3-e2-mission-6"] = {
      prompt: P("아래 그림의 □ 안의 수는 각 자리에 쌓아올린 쌓기나무의 개수를 나타낸 것이다. 이와 같은 규칙으로 쌓기나무를 쌓을 때, (5번째)에는 쌓기나무가 모두 몇 개인지 구하여라.")
        + svg("0 0 480 330", "첫 번째부터 네 번째까지 자리마다 쌓은 쌓기나무의 개수", body, 480, "e2-mission-6"),
      answer: "180개",
      solution: P("왼쪽 세로줄은 위에서부터 1, 4, 9, 16 … (제곱수)과 2, 6, 12, 20 … (이웃한 두 수의 곱)이고 맨 아래 칸은 1, 2, 3, 4 … 이다. 아래 가로줄은 n, 2×n, 2×n×(n+1), 2×n×n 이다.")
        + P("5번째는 세로줄이 25, 30, 5이고 가로줄이 5, 10, 60, 50이다. 5가 겹치므로 25+30+5+10+60+50=180개이다."),
      contract: "single-value"
    };
  })();

  // 표를 쓰는 색칠 문항들의 공통 틀.
  const tableAnswer = freq => freq.join(", ");
  const paintSolution = body => body;

  // 예제 3-1: 한 모서리가 쌓기나무 4개인 정육면체.
  (function () {
    const { freq } = exposedFaces(cube(4));
    if (freq.join() !== "8,24,24,8,0,0") throw new Error("3단원 예제 3-1 계산 불일치");
    const iso = isoStack(cube(4), 22, 0, 0, "cube4");
    const body = answered => `<g transform="translate(40 10)">${iso.svg}</g>` + table("table", 290, 70, 52, 38, answered ? freq : null);
    entries["6-2s-u3-e3-example-1"] = {
      prompt: P("쌓기나무를 이용하여 오른쪽과 같은 정육면체 모양의 입체도형을 만들고, 바닥면을 포함한 모든 겉면에 색칠을 하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.")
        + svg("0 0 640 250", "한 모서리에 쌓기나무 4개씩인 정육면체와 색칠된 면의 수별 개수를 쓰는 표", body(false), 640, "e3-example-1"),
      answer: tableAnswer(freq),
      answerVisual: svg("0 0 640 250", "색칠된 면의 수별 쌓기나무 개수", body(true), 640),
      solution: P("한 모서리에 쌓기나무가 4개씩이므로 모두 4×4×4=64개이고, 바닥면을 포함한 여섯 면이 모두 색칠된다.")
        + P("꼭짓점의 쌓기나무는 3면, 모서리의 쌓기나무는 한 모서리에 2개씩 12모서리라 24개로 2면, 면의 쌓기나무는 한 면에 4개씩 6면이라 24개로 1면이 색칠된다. 안쪽 2×2×2=8개는 색칠되지 않는다.")
        + P("0면 8개, 1면 24개, 2면 24개, 3면 8개, 4면 0개, 5면 0개이다."),
      contract: "table"
    };
  })();

  // Mission 3-1: 위에서 본 모양(수)에서 색칠된 면의 수별 개수.
  (function () {
    const h = [[0, 2, 3], [1, 2, 1], [2, 0, 2]];
    const { freq } = exposedFaces(h);
    if (total(h) !== 13 || freq.join() !== "0,0,1,5,4,3") throw new Error("3단원 Mission 3-1 계산 불일치");
    const cells = h.flatMap((row, r) => row.map((v, c) => v ? [r, c, v] : null).filter(Boolean));
    const body = answered => topShape("top", 30, 20, cells, 46) + table("table", 220, 60, 50, 38, answered ? freq : null);
    entries["6-2s-u3-e3-mission-1"] = {
      prompt: P("오른쪽 그림은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양으로, 각 칸의 수는 그 칸에 쌓아 올린 쌓기나무의 개수이다. 이 쌓기나무 모양의 바닥면을 포함한 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.")
        + svg("0 0 540 175", "위에서 본 쌓기나무 모양과 색칠된 면의 수별 개수를 쓰는 표", body(false), 540, "e3-mission-1"),
      answer: tableAnswer(freq),
      answerVisual: svg("0 0 540 175", "색칠된 면의 수별 쌓기나무 개수", body(true), 540),
      solution: P("각 칸의 수만큼 쌓기나무를 쌓으면 모두 2+3+1+2+1+2+2=13개이다.")
        + P("쌓기나무마다 바닥면 또는 맨 위의 면, 그리고 이웃한 칸에 가려지지 않은 옆면의 수를 세면 색칠된 면의 수가 나온다. 0면 0개, 1면 0개, 2면 1개, 3면 5개, 4면 4개, 5면 3개이다."),
      contract: "table"
    };
  })();

  // Mission 3-2: 한 모서리에 쌓기나무 5개인 정육면체.
  (function () {
    const { freq } = exposedFaces(cube(5));
    if (total(cube(5)) !== 125 || freq.join() !== "27,54,36,8,0,0") throw new Error("3단원 Mission 3-2 계산 불일치");
    const iso = isoStack(cube(5), 19, 0, 0, "cube5");
    const body = answered => `<g transform="translate(20 8)">${iso.svg}</g>` + table("table", 270, 60, 52, 38, answered ? freq : null);
    entries["6-2s-u3-e3-mission-2"] = {
      prompt: P("오른쪽과 같은 정육면체 모양의 바닥면을 포함한 모든 겉면에 페인트를 칠한 후 쌓기나무를 떼어 놓았을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.")
        + svg("0 0 640 235", "한 모서리에 쌓기나무 5개씩인 정육면체와 색칠된 면의 수별 개수를 쓰는 표", body(false), 640, "e3-mission-2"),
      answer: tableAnswer(freq),
      answerVisual: svg("0 0 640 235", "색칠된 면의 수별 쌓기나무 개수", body(true), 640),
      solution: P("한 모서리에 쌓기나무가 5개씩이므로 모두 5×5×5=125개이다.")
        + P("꼭짓점은 8개로 3면, 모서리는 한 모서리에 3개씩 12모서리라 36개로 2면, 면은 한 면에 3×3=9개씩 6면이라 54개로 1면이 색칠된다. 안쪽 3×3×3=27개는 색칠되지 않는다.")
        + P("0면 27개, 1면 54개, 2면 36개, 3면 8개, 4면 0개, 5면 0개이다."),
      contract: "table"
    };
  })();

  // Mission 3-3: 쌓기나무 17개로 쌓은 모양(그림)에서 색칠된 면의 수별 개수.
  (function () {
    const h = [[3, 2, 3], [2, 2, 2], [1, 1, 1]];
    const { freq } = exposedFaces(h);
    if (total(h) !== 17 || freq.join() !== "0,1,7,5,2,2") throw new Error("3단원 Mission 3-3 계산 불일치");
    const iso = isoStack(h, 26, 0, 0, "stack17");
    const body = answered => `<g transform="translate(30 8)">${iso.svg}</g>` + table("table", 270, 130, 52, 38, answered ? freq : null);
    entries["6-2s-u3-e3-mission-3"] = {
      prompt: P("오른쪽 그림과 같이 쌓기나무 17개를 쌓은 후, 바닥면을 포함한 모든 면에 초록색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈 칸에 알맞은 수를 써넣어라.")
        + svg("0 0 640 250", "쌓기나무 17개로 쌓은 모양과 색칠된 면의 수별 개수를 쓰는 표", body(false), 640, "e3-mission-3"),
      answer: tableAnswer(freq),
      answerVisual: svg("0 0 640 250", "색칠된 면의 수별 쌓기나무 개수", body(true), 640),
      solution: P("그림에서 앞쪽 줄은 1개씩, 가운데 줄은 2개씩, 맨 뒤 줄은 3개, 2개, 3개이므로 3+2+3+2+2+2+1+1+1=17개이다.")
        + P("쌓기나무마다 바닥면 또는 맨 위의 면, 그리고 이웃한 칸에 가려지지 않은 옆면의 수를 세면 0면 0개, 1면 1개, 2면 7개, 3면 5개, 4면 2개, 5면 2개이다."),
      contract: "table"
    };
  })();

  // Mission 3-4: 모서리 5cm인 쌓기나무로 쌓은 모양의 겉넓이.
  (function () {
    const h = [[0, 0, 0, 3], [2, 3, 4, 2], [0, 1, 0, 0]];
    const { faces } = exposedFaces(h);
    if (total(h) !== 15 || faces !== 52 || faces * 25 !== 1300) throw new Error("3단원 Mission 3-4 계산 불일치");
    const cells = h.flatMap((row, r) => row.map((v, c) => v ? [r, c, v] : null).filter(Boolean));
    const body = topShape("top", 30, 20, cells, 46);
    entries["6-2s-u3-e3-mission-4"] = {
      prompt: P("한 모서리의 길이가 5cm인 정육면체 모양의 쌓기나무를 사용하여 □ 안에 있는 수만큼 쌓기나무를 쌓았다. 쌓기나무로 쌓은 모양의 겉면에 페인트를 칠했다. 페인트를 칠한 면의 넓이는 모두 몇 cm²인가? (단, 바닥에 닿는 면도 페인트를 칠한다.)")
        + svg("0 0 260 160", "위에서 본 쌓기나무 모양", body, 260, "e3-mission-4"),
      answer: "1300cm²",
      solution: P("쌓기나무는 모두 3+2+3+4+2+1=15개이고, 위·아래에서 보이는 면은 각각 6개씩 12개이다.")
        + P("옆에서 보이는 면은 앞뒤·왼쪽 오른쪽 방향마다 세어 모두 40개이다. 페인트를 칠한 면은 모두 12+40=52개이고, 한 면의 넓이는 5×5=25(cm²)이므로 52×25=1300(cm²)이다."),
      contract: "single-value"
    };
  })();

  // Mission 3-5: 두 면이 색칠된 쌓기나무가 120개인 정육면체에서 한 면도 색칠되지 않은 쌓기나무의 수.
  (function () {
    const edge = 120 / 12 + 2;
    if (edge !== 12 || (edge - 2) ** 3 !== 1000) throw new Error("3단원 Mission 3-5 계산 불일치");
    entries["6-2s-u3-e3-mission-5"] = {
      prompt: P("작은 정육면체 모양의 쌓기나무를 쌓아서 큰 정육면체를 만들었다. 큰 정육면체의 바깥쪽에 노란색 페인트를 칠했을 때, 두 면이 색칠된 쌓기나무는 120개였다. 한 면도 색칠되지 않는 쌓기나무는 모두 몇 개인가?"),
      answer: "1000개",
      solution: P("두 면이 색칠된 쌓기나무는 정육면체의 12개 모서리에서 꼭짓점을 뺀 부분에 있다. 한 모서리에 120÷12=10개씩 있다.")
        + P("한 모서리에 쌓기나무가 양 끝 2개를 더해 12개씩이므로, 한 면도 색칠되지 않는 쌓기나무는 한 모서리에 10개씩인 정육면체 모양이다. 10×10×10=1000개이다."),
      contract: "single-value"
    };
  })();

  /* ---------- 검수 결과 ---------- */
  const U = "확인 필요: 2026-12-14 원본을 크게 확대해 다시 대조했으나, ";
  const reasons = {
    unreadable: `${U}인쇄된 도식(칸별 수·배치)이 낮은 해상도와 필기에 가려 끝내 판독하지 못해 원문 등록을 보류하고 잠금을 유지합니다.`,
    solid: `${U}입체 그림의 쌓기나무 배열과 색칠 위치가 짙은 음영과 필기에 가려 원문 그림을 재구성하지 못해 등록을 보류하고 잠금을 유지합니다.`,
    mismatch: `${U}원문 도식을 읽고 독립 계산했으나 책의 필기 답이 독립 계산과 일치하지 않아 잠금을 유지합니다.`,
    handwriting: `${U}원문 도식은 읽었으나 책의 필기 답이 여러 값으로 겹쳐 쓰이거나 지워져 독립 계산과의 대조를 확정하지 못해 잠금을 유지합니다.`,
    plane: `${U}입체 그림에서 자르는 평면의 세 점과 쌓기나무 배열을 음영과 필기 때문에 확정하지 못해 원문 등록을 보류하고 잠금을 유지합니다.`
  };
  const openReason = "2026-12-14 원본을 확대해 지문·도식을 다시 읽고 쌓기나무 개수·보이는 모양·색칠된 면 수를 코드로 독립 계산해, 책의 필기 답과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const rows = [
    ["6-2s-u3-t1", "6-2s-u3-e1-exploration", "unreadable"],
    ["6-2s-u3-t2", "6-2s-u3-e1-example-1", "solid"],
    ["6-2s-u3-t3", "6-2s-u3-e1-example-2", "mismatch"],
    ["6-2s-u3-t4", "6-2s-u3-e1-example-3", "open"],
    ["6-2s-u3-t5", "6-2s-u3-e1-example-4", "solid"],
    ["6-2s-u3-t6", "6-2s-u3-e1-mission-1", "unreadable"],
    ["6-2s-u3-t7", "6-2s-u3-e1-mission-2", "solid"],
    ["6-2s-u3-t8", "6-2s-u3-e1-mission-3", "open"],
    ["6-2s-u3-t9", "6-2s-u3-e1-mission-4", "open"],
    ["6-2s-u3-t10", "6-2s-u3-e1-mission-5", "open"],
    ["6-2s-u3-t11", "6-2s-u3-e1-mission-6", "solid"],
    ["6-2s-u3-t12", "6-2s-u3-e2-exploration", "handwriting"],
    ["6-2s-u3-t14", "6-2s-u3-e2-example-2", "unreadable"],
    ["6-2s-u3-t15", "6-2s-u3-e2-example-3", "open"],
    ["6-2s-u3-t16", "6-2s-u3-e2-example-4", "open"],
    ["6-2s-u3-t17", "6-2s-u3-e2-mission-1", "open"],
    ["6-2s-u3-t18", "6-2s-u3-e2-mission-2", "handwriting"],
    ["6-2s-u3-t19", "6-2s-u3-e2-mission-3", "unreadable"],
    ["6-2s-u3-t20", "6-2s-u3-e2-mission-4", "solid"],
    ["6-2s-u3-t21", "6-2s-u3-e2-mission-5", "handwriting"],
    ["6-2s-u3-t22", "6-2s-u3-e2-mission-6", "open"],
    ["6-2s-u3-t23", "6-2s-u3-e3-exploration", "handwriting"],
    ["6-2s-u3-t24", "6-2s-u3-e3-example-1", "open"],
    ["6-2s-u3-t25", "6-2s-u3-e3-example-2", "solid"],
    ["6-2s-u3-t27", "6-2s-u3-e3-mission-1", "open"],
    ["6-2s-u3-t28", "6-2s-u3-e3-mission-2", "open"],
    ["6-2s-u3-t29", "6-2s-u3-e3-mission-3", "open"],
    ["6-2s-u3-t30", "6-2s-u3-e3-mission-4", "open"],
    ["6-2s-u3-t31", "6-2s-u3-e3-mission-5", "open"],
    ["6-2s-u3-t32", "6-2s-u3-e3-mission-6", "solid"],
    ["6-2s-u3-t33", "6-2s-u3-e4-exploration", "plane"],
    ["6-2s-u3-t34", "6-2s-u3-e4-example-1", "plane"],
    ["6-2s-u3-t35", "6-2s-u3-e4-example-2", "handwriting"],
    ["6-2s-u3-t36", "6-2s-u3-e4-example-3", "solid"],
    ["6-2s-u3-t37", "6-2s-u3-e4-example-4", "solid"],
    ["6-2s-u3-t38", "6-2s-u3-e4-mission-1", "plane"],
    ["6-2s-u3-t39", "6-2s-u3-e4-mission-2", "plane"],
    ["6-2s-u3-t40", "6-2s-u3-e4-mission-3", "plane"],
    ["6-2s-u3-t41", "6-2s-u3-e4-mission-4", "solid"],
    ["6-2s-u3-t42", "6-2s-u3-e4-mission-5", "solid"],
    ["6-2s-u3-t43", "6-2s-u3-e4-mission-6", "solid"]
  ];
  const items = rows.map(([typeId, sourceItemId, kind]) => {
    const open = kind === "open";
    const entry = entries[sourceItemId];
    if (open !== Boolean(entry)) throw new Error(`3단원 소넷 검수: 원문 등록과 판정이 어긋납니다 ${sourceItemId}`);
    return {
      typeId, sourceItemId, candidateTypeId: null,
      sourceReadable: open, verified: open, independent: open,
      handwriting: open ? "match" : (kind === "mismatch" ? "mismatch" : "unclear"),
      contract: entry ? entry.contract : null,
      reason: open ? openReason : reasons[kind]
    };
  });

  const integrityPatch = { itemsDirectlyCompared: 355, lockedItems: 730, independentlyCalculatedItems: 265, fixedOriginalItems: 262, fixedOriginalVerifiedItems: 203 };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 3단원 소넷 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    if (items.length !== 41 || new Set(items.map(item => item.sourceItemId)).size !== 41) throw new Error("3단원 소넷 검수의 항목 수 또는 중복 오류");
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || type.id !== review.typeId || !type.reviewLocked) throw new Error(`3단원 소넷 검수 잠금 상태 오류: ${review.sourceItemId}`);
      if (!review.verified) { type.reviewReason = review.reason; continue; }
      const entry = entries[review.sourceItemId];
      root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
        prompt: entry.prompt, answer: entry.answer, solution: entry.solution,
        ...(entry.answerVisual ? { answerVisual: entry.answerVisual } : {}),
        resultContract: review.contract, sourceItemId: review.sourceItemId,
        sourceStructurePreserved: true, sourceExact: true,
        independentAnswerCalculated: true, handwrittenAnswerMatches: true,
        publisherAnswerVerified: false, officialAnswerVerified: false, automaticGrading: false
      };
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = true;
      type.fixedOriginalVerified = true;
      type.fixedOriginalOnly = true;
      type.sourceVerified = true;
      type.reviewLocked = false;
      type.reviewReason = review.reason;
      type.generationMode = "fixed-textbook-original";
      type.verifiedVariantCount = 1;
      type.verifiedVariantTarget = 1;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = true;
      type.handwrittenAnswerMatches = true;
      type.answerVisualRequired = false;
      type.answerVisualStatus = "";
    }
    return api;
  }

  const api = { items, entries, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-14: 6-2 실력 1단원 잠긴 문항 2차 재검수(확인학습 + 본책). 원문 확대 재전사·독립 계산·필기 대조를 통과한 문항의 원문·답·풀이.
// 판정은 source-6-2-silryeok-review-sonnet2-u1.js 에서 한다. 이 파일은 원문만 보관한다.
(function (root) {
  "use strict";
  root.HSE_SILRYEOK_SONNET2_U1_ORIGINALS = {
    "6-2s-u1-practice-1-original": {"prompt": "<p>다음을 계산하여라.</p><div>(1) <span class=\"math-mixed-number\" role=\"img\" aria-label=\"7와 4분의 1\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>×2÷6</div><div>(2) <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>÷4×18</div><div>(3) <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 6\"><span>6</span><span>11</span></span></div><div>(4) <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span>÷(<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 2\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>)</div><div>(5) <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>÷(<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>)+<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>÷(<span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 5\"><span>5</span><span>16</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>)</div><div>(6) <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 11분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 2\"><span>2</span><span>11</span></span></span>÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 8분의 7\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 11\"><span>11</span><span>20</span></span>÷(<span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 8분의 5\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span></span>÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 2분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>)</div><div>(7) (<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>)÷(<span class=\"math-fraction\" role=\"img\" aria-label=\"63분의 1\"><span>1</span><span>63</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"81분의 4\"><span>4</span><span>81</span></span>)</div>", "answer": "(1) 2 5/12, (2) 2, (3) 77/80, (4) 2 122/135, (5) 1 7/10, (6) 16/25, (7) 1/6", "solution": "<p>(1) <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 29\"><span>29</span><span>4</span></span>×2×<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 29\"><span>29</span><span>12</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 12분의 5\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span></span>. (2) <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>×18=2. (3) <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7\"><span>7</span><span>5</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 11\"><span>11</span><span>6</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 77\"><span>77</span><span>80</span></span>. (4) <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7\"><span>7</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 15\"><span>15</span><span>49</span></span>이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 49\"><span>49</span><span>15</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"135분의 392\"><span>392</span><span>135</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 135분의 122\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"135분의 122\"><span>122</span><span>135</span></span></span>. (5) <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 20\"><span>20</span><span>9</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"28분의 15\"><span>15</span><span>28</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7\"><span>7</span><span>5</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 10분의 7\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span></span>. (6) <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 46\"><span>46</span><span>11</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"23분의 8\"><span>8</span><span>23</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 11\"><span>11</span><span>20</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 16\"><span>16</span><span>25</span></span>. (7) <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>.</p>", "resultContract": "multi-part"},
    "6-2s-u1-practice-5-original": {"prompt": "<p>다음 수직선에서 ㉮×㉯÷㉰의 값을 구하여라.</p><p><svg viewBox=\"0 0 720 145\" role=\"img\" aria-label=\"양쪽에 화살표가 있고 같은 간격의 눈금과 기호 및 수가 표시된 수직선\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:720px;height:auto;display:block;margin:10px auto\"><g fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"><path d=\"M20 44H680M20 44l10 -5v10zM680 44l-10 -5v10z\"/><path d=\"M45 35V53\"/><path d=\"M103 35V53\"/><path d=\"M161 35V53\"/><path d=\"M219 35V53\"/><path d=\"M277 35V53\"/><path d=\"M335 35V53\"/><path d=\"M393 35V53\"/><path d=\"M451 35V53\"/><path d=\"M509 35V53\"/><path d=\"M567 35V53\"/><path d=\"M625 35V53\"/><path d=\"M103 42 Q132.0 22 161 42\"/><path d=\"M161 42 Q190.0 22 219 42\"/><path d=\"M219 42 Q248.0 22 277 42\"/><path d=\"M277 42 Q306.0 22 335 42\"/><path d=\"M335 42 Q364.0 22 393 42\"/><path d=\"M393 42 Q422.0 22 451 42\"/><path d=\"M451 42 Q480.0 22 509 42\"/><path d=\"M509 42 Q538.0 22 567 42\"/></g><g fill=\"#111\" font-family=\"inherit\" font-size=\"16\" text-anchor=\"middle\"><text x=\"89\" y=\"108\">3</text><text x=\"111\" y=\"99\">7</text><path d=\"M104 103H119\" stroke=\"#111\" stroke-width=\"1.2\"/><text x=\"111\" y=\"119\">40</text></g><text x=\"219\" y=\"132\" fill=\"#111\" font-family=\"inherit\" font-size=\"17\" text-anchor=\"middle\">㉮</text><text x=\"393\" y=\"132\" fill=\"#111\" font-family=\"inherit\" font-size=\"17\" text-anchor=\"middle\">㉯</text><g fill=\"#111\" font-family=\"inherit\" font-size=\"16\" text-anchor=\"middle\"><text x=\"459\" y=\"108\">3</text><text x=\"481\" y=\"99\">1</text><path d=\"M474 103H489\" stroke=\"#111\" stroke-width=\"1.2\"/><text x=\"481\" y=\"119\">4</text></g><text x=\"567\" y=\"132\" fill=\"#111\" font-family=\"inherit\" font-size=\"17\" text-anchor=\"middle\">㉰</text></svg></p>", "answer": "3 107/655", "solution": "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 40분의 7\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 7\"><span>7</span><span>40</span></span></span>부터 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 4분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>까지는 <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 3\"><span>3</span><span>40</span></span>이고 6칸이므로 한 칸은 <span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 1\"><span>1</span><span>80</span></span>이다. ㉮=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 40분의 7\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 7\"><span>7</span><span>40</span></span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 2\"><span>2</span><span>80</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 40분의 8\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 8\"><span>8</span><span>40</span></span></span>, ㉯=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 4분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 1\"><span>1</span><span>80</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 80분의 19\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 19\"><span>19</span><span>80</span></span></span>, ㉰=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 4분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 2\"><span>2</span><span>80</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 40분의 11\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 11\"><span>11</span><span>40</span></span></span>이다. <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 5분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 80분의 19\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 19\"><span>19</span><span>80</span></span></span>÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 40분의 11\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 11\"><span>11</span><span>40</span></span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 16\"><span>16</span><span>5</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 259\"><span>259</span><span>80</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"131분의 40\"><span>40</span><span>131</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"655분의 2072\"><span>2072</span><span>655</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 655분의 107\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"655분의 107\"><span>107</span><span>655</span></span></span>.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-7-original": {"prompt": "<p>㉮=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 3분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span>, ㉯=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 5분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>, ㉰=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 8\"><span>8</span><span>5</span></span>일 때, 다음을 계산하여라.</p><div style=\"text-align:center\">(㉮÷㉯)÷(㉰÷㉮)</div>", "answer": "1 73/1152", "solution": "<p>㉮÷㉯=<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 7\"><span>7</span><span>3</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 16\"><span>16</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"48분의 35\"><span>35</span><span>48</span></span>, ㉰÷㉮=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 8\"><span>8</span><span>5</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 7\"><span>7</span><span>3</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 24\"><span>24</span><span>35</span></span>이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"48분의 35\"><span>35</span><span>48</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 24\"><span>24</span><span>35</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"1152분의 1225\"><span>1225</span><span>1152</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 1152분의 73\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"1152분의 73\"><span>73</span><span>1152</span></span></span>이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-9-original": {"prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 12\"><span>12</span><span>35</span></span>을 어떤 수로 나누어야 할 것을 잘못하여 어떤 수를 곱하였더니 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 6\"><span>6</span><span>7</span></span>이 되었다. 바르게 계산하면 얼마인지 기약분수로 나타내어라.</p>", "answer": "24/175", "solution": "<p>어떤 수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 6\"><span>6</span><span>7</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 12\"><span>12</span><span>35</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 5\"><span>5</span><span>2</span></span>이다. 바르게 계산하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 12\"><span>12</span><span>35</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 5\"><span>5</span><span>2</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"175분의 24\"><span>24</span><span>175</span></span>이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-13-original": {"prompt": "<p>다음에서 □는 어떤 분수를 나타낸다. 계산 결과가 큰 순서대로 기호를 써라.</p><div>㉠=□×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 12분의 5\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span></span>÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 6분의 5\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span>　　㉡=□÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 5분의 2\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"34분의 9\"><span>9</span><span>34</span></span></div><div>㉢=□÷<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>　　㉣=□÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 7분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 8\"><span>8</span><span>21</span></span></div>", "answer": "㉠, ㉢, ㉡, ㉣", "solution": "<p>□에 곱해지는 수로 바꾸어 비교한다. ㉠은 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 41\"><span>41</span><span>12</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 6\"><span>6</span><span>11</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"22분의 41\"><span>41</span><span>22</span></span>, ㉡은 <span class=\"math-fraction\" role=\"img\" aria-label=\"17분의 5\"><span>5</span><span>17</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 34\"><span>34</span><span>9</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 10\"><span>10</span><span>9</span></span>, ㉢은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 9\"><span>9</span><span>5</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 3\"><span>3</span><span>2</span></span>, ㉣은 <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 7\"><span>7</span><span>16</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 8\"><span>8</span><span>21</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>이다. <span class=\"math-fraction\" role=\"img\" aria-label=\"22분의 41\"><span>41</span><span>22</span></span>><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 3\"><span>3</span><span>2</span></span>><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 10\"><span>10</span><span>9</span></span>><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>이므로 ㉠, ㉢, ㉡, ㉣ 순이다.</p>", "resultContract": "ordered-list"},
    "6-2s-u1-practice-29-original": {"prompt": "<p>어떤 물탱크를 ㉮ 수도로 물을 가득 채우는 데 5시간이 걸리고, ㉯ 수도로 물을 가득 채우는 데 8시간이 걸린다고 한다. 이 물탱크에 가득 찬 물을 배수구로 모두 내보내는 데는 20시간이 걸린다. <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>만큼 물이 들어있는 이 물탱크에 ㉮ 수도와 ㉯ 수도를 함께 틀고 동시에 배수구도 열어 놓는다면 몇 시간 만에 물탱크에 물이 가득 차겠는가?</p>", "answer": "2 14/33시간", "solution": "<p>한 시간에 ㉮는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>, ㉯는 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span>만큼 채우고 배수구는 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 1\"><span>1</span><span>20</span></span>만큼 내보내므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 1\"><span>1</span><span>20</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 11\"><span>11</span><span>40</span></span>만큼 찬다. 더 채울 양은 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 11\"><span>11</span><span>40</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"33분의 80\"><span>80</span><span>33</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 33분의 14\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"33분의 14\"><span>14</span><span>33</span></span></span>(시간)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-31-original": {"prompt": "<p>다음을 계산하여라.</p><div style=\"text-align:center\">5−<span style=\"display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .15em\"><span style=\"padding:0 .25em;border-bottom:1.4px solid #111;text-align:center\">1</span><span style=\"padding:0 .25em;text-align:center\">4−<span style=\"display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .15em\"><span style=\"padding:0 .25em;border-bottom:1.4px solid #111;text-align:center\">1</span><span style=\"padding:0 .25em;text-align:center\">3−<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span></span></span></span></div>", "answer": "4 13/18", "solution": "<p>3−<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 5\"><span>5</span><span>2</span></span>이므로 4−<span class=\"math-fraction\" role=\"img\" aria-label=\"(5/2)분의 1\"><span>1</span><span>(5/2)</span></span>=4−<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 18\"><span>18</span><span>5</span></span>이다. 5−<span class=\"math-fraction\" role=\"img\" aria-label=\"(18/5)분의 1\"><span>1</span><span>(18/5)</span></span>=5−<span class=\"math-fraction\" role=\"img\" aria-label=\"18분의 5\"><span>5</span><span>18</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 18분의 13\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"18분의 13\"><span>13</span><span>18</span></span></span>이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-32-original": {"prompt": "<p>다음을 계산하여라.</p><div style=\"text-align:center\"><span style=\"display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .15em\"><span style=\"padding:0 .25em;border-bottom:1.4px solid #111;text-align:center\">1÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 2분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span></span><span style=\"padding:0 .25em;text-align:center\">4÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span></span></span>÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 7분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span></span></div>", "answer": "7/40", "solution": "<p>윗부분 1÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 2분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>, 아랫부분 4÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 10\"><span>10</span><span>3</span></span>이므로 큰 분수의 값은 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 10\"><span>10</span><span>3</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>이다. 따라서 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 7분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 7\"><span>7</span><span>40</span></span>이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-34-original": {"prompt": "<p>다음을 계산하여라.</p><div style=\"text-align:center\">{4−(<span style=\"display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .15em\"><span style=\"padding:0 .25em;border-bottom:1.4px solid #111;text-align:center\">1</span><span style=\"padding:0 .25em;text-align:center\">12−<span class=\"math-mixed-number\" role=\"img\" aria-label=\"10와 2분의 1\"><span>10</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span></span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>)×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 2분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>}÷<span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 4\"><span>4</span><span>13</span></span></div>", "answer": "1 1/12", "solution": "<p>12−<span class=\"math-mixed-number\" role=\"img\" aria-label=\"10와 2분의 1\"><span>10</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 3\"><span>3</span><span>2</span></span>이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"(3/2)분의 1\"><span>1</span><span>(3/2)</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>이다. <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 22\"><span>22</span><span>15</span></span>이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 22\"><span>22</span><span>15</span></span>×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 2분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 11\"><span>11</span><span>3</span></span>이다. 4−<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 11\"><span>11</span><span>3</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 4\"><span>4</span><span>13</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 13\"><span>13</span><span>12</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 12분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 1\"><span>1</span><span>12</span></span></span>이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-37-original": {"prompt": "<p>다음 식의 □에 알맞은 자연수를 구하여라.</p><div style=\"text-align:center\">(<span style=\"display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .15em\"><span style=\"padding:0 .25em;border-bottom:1.4px solid #111;text-align:center\">1</span><span style=\"padding:0 .25em;text-align:center\">□</span></span>+<span style=\"display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .15em\"><span style=\"padding:0 .25em;border-bottom:1.4px solid #111;text-align:center\">2</span><span style=\"padding:0 .25em;text-align:center\">□</span></span>+<span style=\"display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .15em\"><span style=\"padding:0 .25em;border-bottom:1.4px solid #111;text-align:center\">3</span><span style=\"padding:0 .25em;text-align:center\">□</span></span>+…+<span style=\"display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .15em\"><span style=\"padding:0 .25em;border-bottom:1.4px solid #111;text-align:center\">□−1</span><span style=\"padding:0 .25em;text-align:center\">□</span></span>)×<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"8와 4분의 3\"><span>8</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span></div>", "answer": "106", "solution": "<p>분자의 합 1+2+3+…+(□−1)=□×(□−1)÷2이므로 괄호 안의 값은 (□−1)÷2이다. (□−1)÷2×<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 35\"><span>35</span><span>4</span></span>에서 (□−1)÷2=<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 105\"><span>105</span><span>2</span></span>이므로 □−1=105, □=106이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-38-original": {"prompt": "<p>다음 두 나눗셈의 몫이 자연수일 때 두 나눗셈의 □ 안에 공통으로 들어갈 수 있는 자연수를 모두 구하여라.</p><div style=\"text-align:center\"><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 □\"><span>□</span><span>15</span></span>　　　　<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 □\"><span>□</span><span>20</span></span></div>", "answer": "1, 3", "solution": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 □\"><span>□</span><span>15</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 9\"><span>9</span><span>□</span></span>이므로 □는 9의 약수 1, 3, 9이다. <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 □\"><span>□</span><span>20</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 15\"><span>15</span><span>□</span></span>이므로 □는 15의 약수 1, 3, 5, 15이다. 공통으로 들어갈 수 있는 수는 1, 3이다.</p>", "resultContract": "ordered-set"},
    "6-2s-u1-practice-39-original": {"prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 6\"><span>6</span><span>7</span></span>으로 나누어도 <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 9\"><span>9</span><span>14</span></span>로 나누어도 몫이 항상 자연수가 되는 어떤 분수가 있다. 어떤 분수가 될 수 있는 수 중에서 가장 작은 분수를 구하여라.</p>", "answer": "2 4/7", "solution": "<p>어떤 분수를 <span class=\"math-fraction\" role=\"img\" aria-label=\"■분의 ▲\"><span>▲</span><span>■</span></span>라 하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"■분의 ▲\"><span>▲</span><span>■</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 7\"><span>7</span><span>6</span></span>과 <span class=\"math-fraction\" role=\"img\" aria-label=\"■분의 ▲\"><span>▲</span><span>■</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 14\"><span>14</span><span>9</span></span>가 모두 자연수여야 한다. 분자 ▲는 6과 9의 공배수, 분모 ■는 7과 14의 공약수여야 하므로 가장 작은 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 18\"><span>18</span><span>7</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 7분의 4\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span></span>이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-40-original": {"prompt": "<p>서로 다른 두 자연수 ㉮와 ㉯가 다음 식을 만족하도록 하는 순서쌍 (㉮, ㉯)는 모두 몇 쌍인가?</p><div style=\"text-align:center\">18÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 ㉮\"><span>㉮</span><span>5</span></span>=㉯</div>", "answer": "12쌍", "solution": "<p>18÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 ㉮\"><span>㉮</span><span>5</span></span>=18×<span class=\"math-fraction\" role=\"img\" aria-label=\"㉮분의 5\"><span>5</span><span>㉮</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"㉮분의 90\"><span>90</span><span>㉮</span></span>=㉯이므로 ㉮는 90의 약수이다. 90의 약수는 1, 2, 3, 5, 6, 9, 10, 15, 18, 30, 45, 90의 12개이고 ㉮≠㉯이므로 순서쌍은 12쌍이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-41-original": {"prompt": "<p>다음 나눗셈의 몫이 7에 가장 가까울 때 □ 안에 알맞은 자연수를 구하여라.</p><div style=\"text-align:center\"><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 4\"><span>4</span><span>□</span></span></div>", "answer": "50", "solution": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 4\"><span>4</span><span>□</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 □\"><span>□</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 5×□\"><span>5×□</span><span>36</span></span>이다. 이 값이 7에 가장 가까우려면 5×□가 252에 가장 가까워야 한다. □=50이면 <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 250\"><span>250</span><span>36</span></span>으로 7보다 <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 2\"><span>2</span><span>36</span></span>만큼 작고, □=51이면 <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 255\"><span>255</span><span>36</span></span>으로 7보다 <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 3\"><span>3</span><span>36</span></span>만큼 크므로 □=50이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-42-original": {"prompt": "<p>세 분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>과 ×, ÷ 기호를 각각 한 번씩만 사용하여 만든 식의 값이 자연수일 때, 그 값은 얼마인가?</p>", "answer": "3", "solution": "<p>세 분수의 순서와 ×, ÷의 자리를 바꿔 만든 12가지 식 중 값이 자연수인 것은 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>이고 값은 모두 3이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-43-original": {"prompt": "<p>수 카드 <span style=\"display:inline-block;min-width:1.4em;border:1px solid #222;text-align:center;margin:0 .1em\">3</span> <span style=\"display:inline-block;min-width:1.4em;border:1px solid #222;text-align:center;margin:0 .1em\">5</span> <span style=\"display:inline-block;min-width:1.4em;border:1px solid #222;text-align:center;margin:0 .1em\">7</span> <span style=\"display:inline-block;min-width:1.4em;border:1px solid #222;text-align:center;margin:0 .1em\">8</span> 중에서 3장을 골라 한 번씩만 사용하여 (자연수)÷(진분수)를 만들려고 한다. 나눗셈의 몫이 가장 클 때와 가장 작을 때의 몫의 차를 구하여라.</p>", "answer": "15 5/21", "solution": "<p>몫이 가장 크려면 나누어지는 수는 크게, 진분수는 작게 만든다: 8÷<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 56\"><span>56</span><span>3</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"18와 3분의 2\"><span>18</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>. 몫이 가장 작으려면 나누어지는 수는 작게, 진분수는 크게 만든다: 3÷<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 24\"><span>24</span><span>7</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 7분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span></span>. 차는 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 56\"><span>56</span><span>3</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 24\"><span>24</span><span>7</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 320\"><span>320</span><span>21</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"15와 21분의 5\"><span>15</span><span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 5\"><span>5</span><span>21</span></span></span>이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-44-original": {"prompt": "<p>수 카드 <span style=\"display:inline-block;min-width:1.4em;border:1px solid #222;text-align:center;margin:0 .1em\">3</span> <span style=\"display:inline-block;min-width:1.4em;border:1px solid #222;text-align:center;margin:0 .1em\">4</span> <span style=\"display:inline-block;min-width:1.4em;border:1px solid #222;text-align:center;margin:0 .1em\">5</span> <span style=\"display:inline-block;min-width:1.4em;border:1px solid #222;text-align:center;margin:0 .1em\">7</span>을 한 번씩만 사용하여 (가분수)÷(가분수)를 만들려고 한다. 나눗셈의 몫이 가장 클 때의 몫을 구하여라.</p>", "answer": "1 13/15", "solution": "<p>두 분수가 모두 가분수가 되려면 분자는 5, 7 또는 4, 7이어야 한다. 몫이 가장 크려면 가장 큰 가분수를 가장 작은 가분수로 나눈다: <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 7\"><span>7</span><span>3</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 5\"><span>5</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 7\"><span>7</span><span>3</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 28\"><span>28</span><span>15</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 15분의 13\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 13\"><span>13</span><span>15</span></span></span>.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-45-original": {"prompt": "<p>정희와 가나는 각자 가진 4장의 수 카드 중 3장을 골라 대분수를 만들었다. 두 사람이 만들 수 있는 대분수로 몫이 가장 작은 나눗셈식을 만들었을 때 몫을 구하여라.</p><div style=\"text-align:center\">정희: <span style=\"display:inline-block;min-width:1.4em;border:1px solid #222;text-align:center;margin:0 .1em\">5</span> <span style=\"display:inline-block;min-width:1.4em;border:1px solid #222;text-align:center;margin:0 .1em\">6</span> <span style=\"display:inline-block;min-width:1.4em;border:1px solid #222;text-align:center;margin:0 .1em\">7</span> <span style=\"display:inline-block;min-width:1.4em;border:1px solid #222;text-align:center;margin:0 .1em\">8</span>　　가나: <span style=\"display:inline-block;min-width:1.4em;border:1px solid #222;text-align:center;margin:0 .1em\">4</span> <span style=\"display:inline-block;min-width:1.4em;border:1px solid #222;text-align:center;margin:0 .1em\">5</span> <span style=\"display:inline-block;min-width:1.4em;border:1px solid #222;text-align:center;margin:0 .1em\">6</span> <span style=\"display:inline-block;min-width:1.4em;border:1px solid #222;text-align:center;margin:0 .1em\">9</span></div>", "answer": "287/558", "solution": "<p>몫이 가장 작으려면 나누어지는 수는 작게, 나누는 수는 크게 만든다. 정희의 가장 작은 대분수는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 8분의 6\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 6\"><span>6</span><span>8</span></span></span>, 가장 큰 대분수는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"8와 7분의 6\"><span>8</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 6\"><span>6</span><span>7</span></span></span>이고 가나의 가장 작은 대분수는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 9분의 5\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span></span>, 가장 큰 대분수는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"9와 6분의 5\"><span>9</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span>이다. <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 8분의 6\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 6\"><span>6</span><span>8</span></span></span>÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"9와 6분의 5\"><span>9</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span>과 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 9분의 5\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span></span>÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"8와 7분의 6\"><span>8</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 6\"><span>6</span><span>7</span></span></span> 중 작은 것은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 9분의 5\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span></span>÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"8와 7분의 6\"><span>8</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 6\"><span>6</span><span>7</span></span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 41\"><span>41</span><span>9</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"62분의 7\"><span>7</span><span>62</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"558분의 287\"><span>287</span><span>558</span></span>이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-46-original": {"prompt": "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 6분의 5\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span>L의 휘발유로 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"23와 7분의 4\"><span>23</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span></span>km를 가는 자동차가 있다. 이 자동차는 1L의 휘발유로 몇 km를 가겠는가?</p>", "answer": "12 6/7km", "solution": "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"23와 7분의 4\"><span>23</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span></span>÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 6분의 5\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 165\"><span>165</span><span>7</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 6\"><span>6</span><span>11</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 90\"><span>90</span><span>7</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"12와 7분의 6\"><span>12</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 6\"><span>6</span><span>7</span></span></span>(km)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-47-original": {"prompt": "<p>가로가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 3분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>m이고 세로가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 4\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>m인 직사각형 모양의 벽을 칠하는 데 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 4분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>L의 페인트가 사용되었다. 1L의 페인트로 몇 m²의 벽을 칠한 셈인가? 또, 1m²의 벽을 칠하는 데 필요한 페인트는 몇 L인가?</p>", "answer": "4 4/5m², 5/24L", "solution": "<p>벽의 넓이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 14\"><span>14</span><span>3</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 9\"><span>9</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 42\"><span>42</span><span>5</span></span>m²이다. 1L로 칠하는 넓이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 42\"><span>42</span><span>5</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 24\"><span>24</span><span>5</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 5분의 4\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>(m²)이고, 1m²를 칠하는 데 필요한 페인트는 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 42\"><span>42</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 5\"><span>5</span><span>24</span></span>(L)이다.</p>", "resultContract": "multi-part"},
    "6-2s-u1-practice-48-original": {"prompt": "<p>굵기가 일정한 철근 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 4분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>m의 무게가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 9분의 5\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span></span>kg이라고 한다. 이 철근 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 8분의 3\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span></span>m의 무게는 몇 kg인가?</p>", "answer": "2 1/9kg", "solution": "<p>철근 1m의 무게는 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 14\"><span>14</span><span>9</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span>kg이다. <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 8분의 3\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span></span>m의 무게는 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 19\"><span>19</span><span>8</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 19\"><span>19</span><span>9</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 9분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 1\"><span>1</span><span>9</span></span></span>(kg)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-49-original": {"prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>L의 휘발유로 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 3분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>km를 가는 자동차가 있다. 이 자동차는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 5분의 3\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>L의 휘발유로 몇 km를 갈 수 있는가?</p>", "answer": "32 2/3km", "solution": "<p>1L로 가는 거리는 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 14\"><span>14</span><span>3</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 35\"><span>35</span><span>6</span></span>km이므로 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 5분의 3\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>L로는 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 35\"><span>35</span><span>6</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 28\"><span>28</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 98\"><span>98</span><span>3</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"32와 3분의 2\"><span>32</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>(km)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-50-original": {"prompt": "<p>1L의 휘발유로 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"13와 4분의 1\"><span>13</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>km를 달리는 자동차가 있다. 출발 전 30L의 휘발유가 채워져 있었다면, 300km를 달린 후에는 얼마만큼의 휘발유가 남아 있겠는가?</p>", "answer": "7 19/53L", "solution": "<p>300km를 달리는 데 쓴 휘발유는 300÷<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 53\"><span>53</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"53분의 1200\"><span>1200</span><span>53</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"22와 53분의 44\"><span>22</span><span class=\"math-fraction\" role=\"img\" aria-label=\"53분의 44\"><span>44</span><span>53</span></span></span>(L)이다. 남은 휘발유는 30−<span class=\"math-mixed-number\" role=\"img\" aria-label=\"22와 53분의 44\"><span>22</span><span class=\"math-fraction\" role=\"img\" aria-label=\"53분의 44\"><span>44</span><span>53</span></span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"7와 53분의 19\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"53분의 19\"><span>19</span><span>53</span></span></span>(L)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-51-original": {"prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 5\"><span>5</span><span>4</span></span>시간 동안 27L의 물이 나오는 수도꼭지가 있다. 이 수도꼭지를 이용하여 135L의 물을 담을 수 있는 물통의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>만큼 물을 채우려면, 몇 시간 몇 분이 걸리는가?</p>", "answer": "3시간 45분", "solution": "<p>채울 물의 양은 135×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>=81(L)이다. 1시간에 나오는 물은 27÷<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 5\"><span>5</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 108\"><span>108</span><span>5</span></span>L이므로 81÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 108\"><span>108</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 15\"><span>15</span><span>4</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>(시간)=3시간 45분이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-52-original": {"prompt": "<p>가로가 5m이고, 세로가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 2분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>m인 직사각형 모양의 벽을 칠하는 데 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>L의 페인트가 사용되었다. 같은 방법으로 칠할 때, 5L의 페인트로는 몇 m²의 벽을 칠할 수 있겠는가?</p>", "answer": "30m²", "solution": "<p>벽의 넓이는 5×<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 9\"><span>9</span><span>2</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 45\"><span>45</span><span>2</span></span>m²이다. 1L로 칠하는 넓이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 45\"><span>45</span><span>2</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 15\"><span>15</span><span>4</span></span>=6m²이므로 5L로는 6×5=30(m²)를 칠할 수 있다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-53-original": {"prompt": "<p>오른쪽 그림과 같은 사다리꼴 모양을 칠하는 데 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 20분의 11\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 11\"><span>11</span><span>20</span></span></span>L의 페인트를 사용하였다. 같은 방법으로 칠할 때 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 7분의 5\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span></span>L의 페인트로는 몇 m²를 칠할 수 있겠는가?</p><p><svg viewBox=\"0 0 460 250\" role=\"img\" aria-label=\"윗변 3m, 아랫변 4와 4분의 3m, 높이 2와 5분의 2m인 사다리꼴\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:460px;height:auto;display:block;margin:10px auto;font-family:inherit\"><path d=\"M66 40H295L392 205H22Z\" fill=\"#8f8f8f\" stroke=\"#111\" stroke-width=\"2\"/><path d=\"M122 40V205\" stroke=\"#111\" stroke-width=\"1.4\" stroke-dasharray=\"5 4\" fill=\"none\"/><path d=\"M122 193H134V205\" stroke=\"#111\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M71 28Q183 8 290 28\" stroke=\"#444\" stroke-width=\"1.2\" stroke-dasharray=\"2 3\" fill=\"none\"/><path d=\"M30 218Q207 245 385 218\" stroke=\"#444\" stroke-width=\"1.2\" stroke-dasharray=\"2 3\" fill=\"none\"/><g fill=\"#111\" font-size=\"17\" text-anchor=\"middle\"><text x=\"183\" y=\"20\">3 m</text><text x=\"185\" y=\"243\">4</text><text x=\"207\" y=\"236\">3</text><path d=\"M200 240H214\" stroke=\"#111\"/><text x=\"207\" y=\"253\">4</text><text x=\"228\" y=\"243\">m</text></g><g fill=\"#fff\" font-size=\"17\" text-anchor=\"middle\"><text x=\"140\" y=\"128\" text-anchor=\"start\">2</text><text x=\"160\" y=\"118\">2</text><path d=\"M154 123H166\" stroke=\"#fff\" stroke-width=\"1.2\"/><text x=\"160\" y=\"138\">5</text><text x=\"182\" y=\"128\">m</text></g></svg></p>", "answer": "22 2/7m²", "solution": "<p>사다리꼴의 넓이는 (3+<span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 4분의 3\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>)×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 5분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>÷2=<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 93\"><span>93</span><span>10</span></span>m²이다. 1L로 칠하는 넓이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 93\"><span>93</span><span>10</span></span>÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 20분의 11\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 11\"><span>11</span><span>20</span></span></span>=6m²이므로 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 7분의 5\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span></span>L로는 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 26\"><span>26</span><span>7</span></span>×6=<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 156\"><span>156</span><span>7</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"22와 7분의 2\"><span>22</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span></span>(m²)를 칠할 수 있다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-54-original": {"prompt": "<p>넓이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 6분의 5\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span>m²인 벽면에 페인트를 칠하는 데 5분 15초가 걸린다. 같은 빠르기로 넓이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"23와 3분의 1\"><span>23</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span>m²인 벽면에 페인트를 칠하는 데 걸리는 시간은 몇 분인가?</p>", "answer": "21분", "solution": "<p>5분 15초=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 4분의 1\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>분이다. <span class=\"math-mixed-number\" role=\"img\" aria-label=\"23와 3분의 1\"><span>23</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span>m²는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 6분의 5\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span>m²의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 70\"><span>70</span><span>3</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 35\"><span>35</span><span>6</span></span>=4(배)이므로 걸리는 시간은 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 21\"><span>21</span><span>4</span></span>×4=21(분)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-55-original": {"prompt": "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"16와 5분의 1\"><span>16</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>L 들이 기름통에 기름을 가득 채운 다음 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span>시간 동안 사용한 후 남은 기름의 양을 다시 재었더니 5L였다. 남은 기름을 다 사용하는 데 걸리는 시간은 몇 시간인가?</p>", "answer": "25/63시간", "solution": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span>시간 동안 쓴 기름은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"16와 5분의 1\"><span>16</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>−5=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 56\"><span>56</span><span>5</span></span>L이다. 1시간에는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 56\"><span>56</span><span>5</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 63\"><span>63</span><span>5</span></span>L를 쓰므로 남은 5L를 쓰는 데 걸리는 시간은 5÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 63\"><span>63</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"63분의 25\"><span>25</span><span>63</span></span>(시간)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-56-original": {"prompt": "<p>길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"90와 5분의 2\"><span>90</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>m인 기차가 1400m 길이의 철교를 완전히 건너는데 3분 36초가 걸렸다. 이 기차가 같은 빠르기로 8분을 달린다면 몇 m를 가겠는가?</p>", "answer": "3312m", "solution": "<p>기차가 3분 36초=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 5분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>분 동안 가는 거리는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"90와 5분의 2\"><span>90</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>+1400=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1490와 5분의 2\"><span>1490</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>m이다. 1분에는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7452\"><span>7452</span><span>5</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 18\"><span>18</span><span>5</span></span>=414m를 가므로 8분 동안 414×8=3312(m)를 간다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-57-original": {"prompt": "<p>태희가 이용하는 휴대 전화 요금제의 서비스별 요금이다. 태희는 오늘 10분 동안 친구와 통화하고 데이터를 5MB 사용하였다. 오늘 태희가 이용한 요금을 구하여라. (단, 1MB는 1024KB이다.)</p><p><table style=\"border-collapse:collapse;margin:12px auto;font-size:18px\"><tbody><tr><td style=\"border:1.4px solid #222;padding:6px 18px;text-align:center;background:#e4e4e4;\"></td><td style=\"border:1.4px solid #222;padding:6px 18px;text-align:center;background:#e4e4e4;\">음성 통화</td><td style=\"border:1.4px solid #222;padding:6px 18px;text-align:center;background:#e4e4e4;\">데이터 사용</td></tr><tr><td style=\"border:1.4px solid #222;padding:6px 18px;text-align:center;background:#e4e4e4;\">사용량</td><td style=\"border:1.4px solid #222;padding:6px 18px;text-align:center;\"><span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>분</td><td style=\"border:1.4px solid #222;padding:6px 18px;text-align:center;\"><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>KB</td></tr><tr><td style=\"border:1.4px solid #222;padding:6px 18px;text-align:center;background:#e4e4e4;\">사용 요금</td><td style=\"border:1.4px solid #222;padding:6px 18px;text-align:center;\">240원</td><td style=\"border:1.4px solid #222;padding:6px 18px;text-align:center;\"><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span>원</td></tr></tbody></table></p>", "answer": "1920원", "solution": "<p>음성 통화는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>분에 240원이므로 10분은 10÷<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 15\"><span>15</span><span>4</span></span>×240=<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 8\"><span>8</span><span>3</span></span>×240=640(원)이다. 5MB=5×1024=5120KB이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>KB에 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span>원이므로 5120÷<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span>=10240×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span>=1280(원)이다. 모두 640+1280=1920(원)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-58-original": {"prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>시간 동안 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"8와 4분의 1\"><span>8</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>cm씩 타는 양초가 있다. 이 양초의 길이가 8cm일 때, 모두 타는 데 걸리는 시간을 구하여라.</p>", "answer": "32/55시간", "solution": "<p>1시간 동안 타는 길이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 33\"><span>33</span><span>4</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 55\"><span>55</span><span>4</span></span>cm이다. 8cm가 모두 타는 데 걸리는 시간은 8÷<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 55\"><span>55</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"55분의 32\"><span>32</span><span>55</span></span>(시간)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-59-original": {"prompt": "<p>길이가 28cm인 양초가 있다. 이 양초가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 4분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>분 동안 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span>cm씩 일정한 빠르기로 탄다면, 양초가 타기 시작한 지 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"20와 3분의 2\"><span>20</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>분 후에 남은 양초의 길이는 얼마인가?</p>", "answer": "19 11/15cm", "solution": "<p>1분 동안 타는 길이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>cm이다. <span class=\"math-mixed-number\" role=\"img\" aria-label=\"20와 3분의 2\"><span>20</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>분 동안 타는 길이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 62\"><span>62</span><span>3</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 124\"><span>124</span><span>15</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"8와 15분의 4\"><span>8</span><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 4\"><span>4</span><span>15</span></span></span>cm이므로 남은 길이는 28−<span class=\"math-mixed-number\" role=\"img\" aria-label=\"8와 15분의 4\"><span>8</span><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 4\"><span>4</span><span>15</span></span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"19와 15분의 11\"><span>19</span><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 11\"><span>11</span><span>15</span></span></span>(cm)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-60-original": {"prompt": "<p>길이가 15cm인 양초에 불을 붙이고 3분이 지난 후 양초의 길이를 재었더니 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"13와 5분의 1\"><span>13</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>cm였다. 이 양초가 일정한 빠르기로 탄다고 할 때, 양초가 모두 타려면 몇 분 더 걸리는가? (양초는 일정한 빠르기로 탄다.)</p>", "answer": "22분", "solution": "<p>3분 동안 탄 길이는 15−<span class=\"math-mixed-number\" role=\"img\" aria-label=\"13와 5분의 1\"><span>13</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 9\"><span>9</span><span>5</span></span>cm이므로 1분에 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>cm가 탄다. 남은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 66\"><span>66</span><span>5</span></span>cm가 모두 타려면 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 66\"><span>66</span><span>5</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>=22(분)이 더 걸린다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-61-original": {"prompt": "<p>160mL의 알코올이 들어있는 알코올램프에 불을 붙이고 4분이 지났을 때 남은 알코올의 양이 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"140와 5분의 4\"><span>140</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>mL이었다. 남은 알코올이 모두 연소 되는데 걸리는 시간은 몇 분 몇 초인가? (단, 연소 되는 알코올의 양은 일정하다.)</p>", "answer": "29분 20초", "solution": "<p>4분 동안 연소된 양은 160−<span class=\"math-mixed-number\" role=\"img\" aria-label=\"140와 5분의 4\"><span>140</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"19와 5분의 1\"><span>19</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>mL이므로 1분에 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 24\"><span>24</span><span>5</span></span>mL가 연소된다. 남은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 704\"><span>704</span><span>5</span></span>mL가 모두 연소되는 시간은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 704\"><span>704</span><span>5</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 24\"><span>24</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 88\"><span>88</span><span>3</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"29와 3분의 1\"><span>29</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span>(분)=29분 20초이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-62-original": {"prompt": "<p>형과 동생이 등산 갔다. 형이 산 전체의 높이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 9\"><span>9</span><span>10</span></span>를 오르는 데 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 4\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>시간이 걸렸고, 동생이 산 전체 높이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>를 오르는 데 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 12\"><span>12</span><span>5</span></span>시간이 걸렸다. 이와 같은 빠르기로 형과 동생이 동시에 산에 오르기 시작하여 정상에 오를 때까지 걸리는 시간의 차를 구하여라.</p>", "answer": "1 3/5시간", "solution": "<p>형이 정상까지 오르는 시간은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 9\"><span>9</span><span>5</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 9\"><span>9</span><span>10</span></span>=2시간이고 동생은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 12\"><span>12</span><span>5</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 18\"><span>18</span><span>5</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 5분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>시간이다. 두 시간의 차는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 5분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>−2=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>(시간)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-63-original": {"prompt": "<p>서윤이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 5분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>km를 가는데 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 3분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span>시간이 걸리고, 태곤이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 9분의 7\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span></span>km를 가는데 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>시간이 걸린다. 이 빠르기로 두 사람이 같은 곳에서 동시에 출발하여 반대 방향으로 쉬지 않고 갔을 때, 두 사람 사이의 거리가 10km가 될 때까지 걸리는 시간을 분수로 나타내어라.</p>", "answer": "2 88/181시간", "solution": "<p>서윤이는 1시간에 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 12\"><span>12</span><span>5</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 4\"><span>4</span><span>3</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 9\"><span>9</span><span>5</span></span>km, 태곤이는 1시간에 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 16\"><span>16</span><span>9</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 20\"><span>20</span><span>9</span></span>km를 간다. 반대 방향으로 가면 1시간에 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 9\"><span>9</span><span>5</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 20\"><span>20</span><span>9</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"45분의 181\"><span>181</span><span>45</span></span>km 멀어지므로 10÷<span class=\"math-fraction\" role=\"img\" aria-label=\"45분의 181\"><span>181</span><span>45</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"181분의 450\"><span>450</span><span>181</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 181분의 88\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"181분의 88\"><span>88</span><span>181</span></span></span>(시간)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-64-original": {"prompt": "<p>어느 공장에서 의자를 만드는 데 ㉮ 기계는 7시간 동안 18개를 만들고, ㉯ 기계는 2시간 동안 7개를 만든다. ㉮와 ㉯ 두 기계를 함께 사용하여 쉬지 않고 만들 때, 의자 68개를 만드는 데 걸리는 시간은 몇 시간 몇 분인가?</p>", "answer": "11시간 12분", "solution": "<p>1시간에 ㉮는 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 18\"><span>18</span><span>7</span></span>개, ㉯는 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 7\"><span>7</span><span>2</span></span>개를 만들므로 두 기계는 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 18\"><span>18</span><span>7</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 7\"><span>7</span><span>2</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 85\"><span>85</span><span>14</span></span>개를 만든다. 68개를 만드는 시간은 68÷<span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 85\"><span>85</span><span>14</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 56\"><span>56</span><span>5</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"11와 5분의 1\"><span>11</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>시간이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>시간은 12분이므로 11시간 12분이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-65-original": {"prompt": "<p>어떤 일을 하는 데 창수는 8일 동안 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>를 하고, 동성이는 12일 동안 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>을 한다. 이 빠르기로 창수가 5일 동안 일을 한 후 동성이가 나머지 일을 마쳤다. 동성이는 며칠 동안 일을 한 것인지 구하여라.</p>", "answer": "12일", "solution": "<p>창수가 하루에 하는 일은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>÷8=<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 1\"><span>1</span><span>20</span></span>, 동성이가 하루에 하는 일은 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>÷12=<span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 1\"><span>1</span><span>16</span></span>이다. 창수가 5일 동안 한 일은 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 1\"><span>1</span><span>20</span></span>×5=<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>이므로 남은 일은 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>이고, 동성이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 1\"><span>1</span><span>16</span></span>=12(일) 동안 일을 한다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-66-original": {"prompt": "<p>선균이는 동화책을 어제는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span>를 읽었고, 오늘은 어제 읽고 남은 부분의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>을 읽었더니 45쪽이 남았다. 이 동화책은 모두 몇 쪽인가?</p>", "answer": "84쪽", "solution": "<p>어제 읽고 남은 부분은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span>이고 오늘 읽고 남은 부분은 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"28분의 15\"><span>15</span><span>28</span></span>이다. 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"28분의 15\"><span>15</span><span>28</span></span>이 45쪽이므로 전체는 45÷<span class=\"math-fraction\" role=\"img\" aria-label=\"28분의 15\"><span>15</span><span>28</span></span>=84(쪽)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-67-original": {"prompt": "<p>정현이는 색 테이프를 사서 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>로 선물을 포장하고, 나머지의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>로 리본을 만들었더니 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>m가 남았다. 정현이가 산 색 테이프는 몇 m인가?</p>", "answer": "1 1/8m", "solution": "<p>선물을 포장하고 남은 부분은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>이고 리본을 만들고 남은 부분은 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 4\"><span>4</span><span>15</span></span>이다. 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 4\"><span>4</span><span>15</span></span>가 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>m이므로 전체는 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 4\"><span>4</span><span>15</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 9\"><span>9</span><span>8</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 8분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span></span>(m)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-68-original": {"prompt": "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"55와 4분의 1\"><span>55</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>L의 우유를 한 명에게 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>L씩 12명에게 나누어 준 다음 남은 우유를 한 명에게 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 10분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span></span>L씩 나누어 주었더니 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 17\"><span>17</span><span>20</span></span>L의 우유가 남았다. <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 10분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span></span>L씩 우유를 받은 사람은 몇 명인가?</p>", "answer": "32명", "solution": "<p>12명에게 준 우유는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 8\"><span>8</span><span>5</span></span>×12=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 96\"><span>96</span><span>5</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"19와 5분의 1\"><span>19</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>L이므로 남은 우유는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"55와 4분의 1\"><span>55</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>−<span class=\"math-mixed-number\" role=\"img\" aria-label=\"19와 5분의 1\"><span>19</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"36와 20분의 1\"><span>36</span><span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 1\"><span>1</span><span>20</span></span></span>L이다. <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 10분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span></span>L씩 나누어 주고 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 17\"><span>17</span><span>20</span></span>L가 남았으므로 나누어 준 우유는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"36와 20분의 1\"><span>36</span><span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 1\"><span>1</span><span>20</span></span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 17\"><span>17</span><span>20</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"35와 5분의 1\"><span>35</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>L이고 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"35와 5분의 1\"><span>35</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 10분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span></span>=32(명)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-69-original": {"prompt": "<p>어머니, 누나, 동생 세 사람의 나이의 합은 85살이다. 어머니의 나이는 누나 나이의 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 2분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>배이고, 어머니와 누나의 나이 차는 동생 나이의 2배이다. 이때 누나의 나이는 몇 살인가?</p>", "answer": "20살", "solution": "<p>누나의 나이를 □살이라 하면 어머니는 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 5\"><span>5</span><span>2</span></span>살이고 어머니와 누나의 나이 차는 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 3\"><span>3</span><span>2</span></span>살이므로 동생은 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>살이다. □+□×<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 5\"><span>5</span><span>2</span></span>+□×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 17\"><span>17</span><span>4</span></span>=85이므로 □=85×<span class=\"math-fraction\" role=\"img\" aria-label=\"17분의 4\"><span>4</span><span>17</span></span>=20(살)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-70-original": {"prompt": "<p>어떤 날 낮의 길이는 밤의 길이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 9\"><span>9</span><span>11</span></span>였다. 이날 낮의 길이는 몇 시간 몇 분인가?</p>", "answer": "10시간 48분", "solution": "<p>밤의 길이를 □시간이라 하면 □+□×<span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 9\"><span>9</span><span>11</span></span>=24이므로 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 20\"><span>20</span><span>11</span></span>=24, □=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 66\"><span>66</span><span>5</span></span>시간이다. 낮의 길이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 66\"><span>66</span><span>5</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 9\"><span>9</span><span>11</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 54\"><span>54</span><span>5</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"10와 5분의 4\"><span>10</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>시간이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>시간은 48분이므로 10시간 48분이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-71-original": {"prompt": "<p>효준이가 가지고 있던 돈은 주아가 가지고 있던 돈의 2배였다. 효준이는 가지고 있던 돈의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>을 사용하고, 주아는 가지고 있던 돈의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>을 사용했다. 두 사람이 사용하고 남은 돈의 합이 8500원이라면, 처음에 효준이가 가지고 있던 돈은 얼마인가?</p>", "answer": "10200원", "solution": "<p>처음 주아의 돈을 □원이라 하면 효준이의 돈은 □×2원이다. 남은 돈은 효준이가 □×2×<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>=□, 주아가 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>이므로 □+□×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 5\"><span>5</span><span>3</span></span>=8500이다. □=8500×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>=5100(원)이므로 효준이의 처음 돈은 5100×2=10200(원)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-72-original": {"prompt": "<p>규원이의 국어 점수는 수학 점수의 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 10분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span></span>배이고 과학 점수는 국어 점수의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>배이다. 수학, 국어, 과학 세 과목의 평균이 78점이라면 수학 점수는 몇 점인가?</p>", "answer": "80점", "solution": "<p>수학 점수를 □점이라 하면 국어는 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 11\"><span>11</span><span>10</span></span>, 과학은 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 11\"><span>11</span><span>10</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 33\"><span>33</span><span>40</span></span>점이다. 세 과목의 합은 78×3=234이므로 □×(1+<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 11\"><span>11</span><span>10</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 33\"><span>33</span><span>40</span></span>)=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 117\"><span>117</span><span>40</span></span>=234, □=234×<span class=\"math-fraction\" role=\"img\" aria-label=\"117분의 40\"><span>40</span><span>117</span></span>=80(점)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-73-original": {"prompt": "<p>정혜는 가족과 함께 할머니 댁에 갔다. 집에서 할머니 댁까지 거리의 <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 1\"><span>1</span><span>24</span></span>은 걸어서 가고 나머지의 <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 7\"><span>7</span><span>11</span></span>은 기차를 타고 갔다. 걷고 기차를 탄 거리를 뺀 나머지 23km는 버스를 타고 갔다면 집에서 할머니 댁까지의 거리는 몇 km인가?</p>", "answer": "66km", "solution": "<p>걷고 남은 거리는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 23\"><span>23</span><span>24</span></span>이고 기차를 타고 남은 거리는 <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 23\"><span>23</span><span>24</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 4\"><span>4</span><span>11</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"66분의 23\"><span>23</span><span>66</span></span>이다. 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"66분의 23\"><span>23</span><span>66</span></span>이 23km이므로 전체 거리는 23÷<span class=\"math-fraction\" role=\"img\" aria-label=\"66분의 23\"><span>23</span><span>66</span></span>=66(km)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-74-original": {"prompt": "<p>어떤 직사각형의 가로를 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 6분의 5\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span>배로 늘이고 세로를 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span>배로 줄였더니 넓이가 88cm²가 되었다. 처음 직사각형의 넓이는 몇 cm²인가?</p>", "answer": "54cm²", "solution": "<p>넓이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 11\"><span>11</span><span>6</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"27분의 44\"><span>44</span><span>27</span></span>(배)가 되었다. 처음 넓이를 □라 하면 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"27분의 44\"><span>44</span><span>27</span></span>=88이므로 □=88÷<span class=\"math-fraction\" role=\"img\" aria-label=\"27분의 44\"><span>44</span><span>27</span></span>=54(cm²)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-75-original": {"prompt": "<p>창수네 학교의 학생 수는 작년에 782명이었고, 올해는 804명이 되었다. 올해 남학생 수는 작년과 같고, 올해 여학생 수는 작년 여학생 수의 <span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 2\"><span>2</span><span>35</span></span>만큼 늘어났다. 올해 창수네 학교의 남학생은 몇 명인지 구하여라.</p>", "answer": "397명", "solution": "<p>늘어난 학생은 804−782=22명이고 이는 작년 여학생 수의 <span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 2\"><span>2</span><span>35</span></span>이므로 작년 여학생은 22÷<span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 2\"><span>2</span><span>35</span></span>=385명이다. 남학생은 작년과 같으므로 782−385=397(명)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-76-original": {"prompt": "<p>정원이네 학교의 작년 학생 수는 1660명이었다. 올해는 작년과 비교하여 남학생은 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>만큼 늘고, 여학생은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>만큼 줄어 전체 학생 수는 1680명이 되었다. 정원이네 학교의 작년 남학생 수를 구하여라.</p>", "answer": "960명", "solution": "<p>작년 남학생을 □명이라 하면 작년 여학생은 (1660−□)명이다. □×<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>−(1660−□)×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>=1680−1660=20이므로 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"30분의 11\"><span>11</span><span>30</span></span>=20+332=352, □=352×<span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 30\"><span>30</span><span>11</span></span>=960(명)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-77-original": {"prompt": "<p>영균이네 반 남학생 수는 전체 학생 수의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>보다 3명이 더 많고, 여학생 수는 남학생 수의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span>보다 9명이 더 많다. 영균이네 반 학생 수는 몇 명인가?</p>", "answer": "45명", "solution": "<p>반 학생 수를 □명이라 하면 남학생은 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>+3명이고 여학생은 (□×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>+3)×<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span>+9=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 78\"><span>78</span><span>7</span></span>명이다. 남학생+여학생=□이므로 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>+3+□×<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 78\"><span>78</span><span>7</span></span>=□, □×<span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 11\"><span>11</span><span>35</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 99\"><span>99</span><span>7</span></span>, □=45(명)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-78-original": {"prompt": "<p>떨어뜨린 높이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>만큼 튀어 오르는 공이 있다. 두 번째에 튀어 오른 높이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"50와 3분의 2\"><span>50</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>cm라면, 처음 공을 아래로 떨어뜨렸을 때부터 두 번째로 튀어 올랐을 때까지 공이 움직인 거리는 모두 몇 cm인가? 단, 공은 위, 아래로만 움직인다.</p>", "answer": "316 2/3cm", "solution": "<p>처음 높이를 □cm라 하면 두 번째로 튀어 오른 높이는 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>□이므로 □=<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 152\"><span>152</span><span>3</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>=114cm이다. 움직인 거리는 내려온 거리와 올라간 거리의 합 □+□×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>+□×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>+□×<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 25\"><span>25</span><span>9</span></span>=114×<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 25\"><span>25</span><span>9</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"316와 3분의 2\"><span>316</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>(cm)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-79-original": {"prompt": "<p>공을 아래로 떨어뜨렸더니 첫 번째에는 떨어진 높이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>만큼 튀어 오른 후 두 번째에는 떨어진 높이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>만큼 튀어 올랐다. 두 번째에 튀어 오른 높이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"44와 4분의 1\"><span>44</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>cm라면, 공을 아래로 떨어뜨린 후 두 번 튀어 올랐을 때까지 이 공이 움직인 거리를 구하여라.</p>", "answer": "309 3/4cm", "solution": "<p>처음 떨어뜨린 높이를 □cm라 하면 첫 번째로 튀어 오른 높이는 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>, 두 번째는 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>이다. □×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 177\"><span>177</span><span>4</span></span>이므로 □=118cm이다. 움직인 거리는 □+□×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>+□×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>+□×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 21\"><span>21</span><span>8</span></span>=118×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 21\"><span>21</span><span>8</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"309와 4분의 3\"><span>309</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>(cm)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-81-original": {"prompt": "<p>길이의 차가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"23와 8분의 3\"><span>23</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span></span>cm인 두 막대를 연못에 수직으로 넣었더니 짧은 막대는 길이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span>만큼 물에 젖었고, 긴 막대는 길이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>만큼 물에 젖었다. 연못의 깊이는 몇 cm인가?</p>", "answer": "74 3/8cm", "solution": "<p>연못의 깊이를 □cm라 하면 짧은 막대의 길이는 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 9\"><span>9</span><span>7</span></span>, 긴 막대의 길이는 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 8\"><span>8</span><span>5</span></span>이다. 두 길이의 차는 □×(<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 8\"><span>8</span><span>5</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 9\"><span>9</span><span>7</span></span>)=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 11\"><span>11</span><span>35</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 187\"><span>187</span><span>8</span></span>이므로 □=<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 187\"><span>187</span><span>8</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 35\"><span>35</span><span>11</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 595\"><span>595</span><span>8</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"74와 8분의 3\"><span>74</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span></span>(cm)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-82-original": {"prompt": "<p>길이가 다른 3개의 막대 ㉮, ㉯, ㉰를 물이 들어있는 물통에 수직으로 넣었더니 ㉯는 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>만큼, ㉰는 <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 4\"><span>4</span><span>11</span></span>만큼 물에 잠겼다. ㉮와 ㉯ 막대의 길이의 합은 240cm, ㉮와 ㉰ 막대의 길이의 합은 233cm일 때 물통에 들어있는 물의 높이를 구하여라.</p>", "answer": "12cm", "solution": "<p>물의 높이를 □cm라 하면 ㉯의 길이는 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 10\"><span>10</span><span>3</span></span>, ㉰의 길이는 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 11\"><span>11</span><span>4</span></span>이다. (㉮+㉯)−(㉮+㉰)=㉯−㉰=240−233=7이므로 □×(<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 10\"><span>10</span><span>3</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 11\"><span>11</span><span>4</span></span>)=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>=7, □=12(cm)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-83-original": {"prompt": "<p>주머니 안에 빨간색, 노란색, 파란색 구슬이 들어있다. 노란색 구슬은 42개이고, 노란색 구슬의 수는 빨간색 구슬의 수의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>보다 12개 더 많다. 빨간색, 노란색 구슬 수의 합이 전체 구슬 수의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>이라면, 파란색 구슬은 몇 개인가?</p>", "answer": "30개", "solution": "<p>빨간색 구슬을 □개라 하면 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>+12=42, □=48개이다. 빨간색과 노란색은 48+42=90개이고 이것이 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>이므로 전체는 90÷<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>=120개이다. 파란색 구슬은 120−90=30(개)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-84-original": {"prompt": "<p>길이가 서로 다른 가, 나, 다 3개의 막대로 바닥이 평평한 수영장의 깊이를 재려고 한다. 세 막대의 길이의 합은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"7와 8분의 3\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span></span>m이고 막대를 수영장의 바닥에 닿도록 수면에 수직으로 세웠을 때, 수면 위로 나온 부분의 길이는 각각 가의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>, 나의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>, 다의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>이다. 수영장의 깊이는 몇 m인가?</p>", "answer": "1 1/2m", "solution": "<p>수영장의 깊이를 □m라 하면 물에 잠긴 부분은 가의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>, 나의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>, 다의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>이므로 가=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 5\"><span>5</span><span>3</span></span>, 나=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span>, 다=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 3\"><span>3</span><span>2</span></span>이다. 세 막대의 합은 □×(<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 5\"><span>5</span><span>3</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 3\"><span>3</span><span>2</span></span>)=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 59\"><span>59</span><span>12</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 59\"><span>59</span><span>8</span></span>이므로 □=<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 59\"><span>59</span><span>8</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"59분의 12\"><span>12</span><span>59</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 3\"><span>3</span><span>2</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 2분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>(m)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-85-original": {"prompt": "<p>어느 자동차가 2시간 10분 동안 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"86와 3분의 2\"><span>86</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>km를 가는 빠르기로 일정하게 가다가 중간에 빠르기를 두 배로 하였더니 처음 빠르기로 갔을 때 도착해야 할 시각보다 24분 일찍 도착했다. 간 거리가 모두 100km일 때 중간에 빠르기를 두 배로 하여 간 거리는 몇 km인가?</p>", "answer": "32km", "solution": "<p>2시간 10분=130분이므로 처음 빠르기는 1분에 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 260\"><span>260</span><span>3</span></span>÷130=<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>km이다. 100km를 처음 빠르기로 가면 100÷<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>=150분이 걸리고 24분 일찍 도착했으므로 실제로는 126분이 걸렸다. 빠르기를 두 배로 한 거리를 □km라 하면 그 구간은 처음 빠르기보다 □÷<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>−□÷<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 4\"><span>4</span><span>3</span></span>=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>분 빨라지므로 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>=24, □=32(km)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-87-original": {"prompt": "<p>다음 두 파이프를 1m씩 잘라 무게를 재면 그 합은 몇 kg인가?</p><div>(가) 파이프: 길이 1.75m, 무게 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 4분의 1\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>kg</div><div>(나) 파이프: 길이 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 5분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>m, 무게 8.8kg</div>", "answer": "5kg", "solution": "<p>(가) 파이프 1m의 무게는 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 21\"><span>21</span><span>4</span></span>÷1.75=3kg, (나) 파이프 1m의 무게는 8.8÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 22\"><span>22</span><span>5</span></span>=2kg이다. 합은 3+2=5(kg)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-89-original": {"prompt": "<p>㉠, ㉡, ㉢, ㉣은 모두 0보다 큰 수이고, 다음 네 식의 계산 결과는 모두 같다. ㉠, ㉡, ㉢, ㉣을 비교하여 작은 수부터 차례로 기호를 써라.</p><div style=\"text-align:center\">㉠×1.75÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 20분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 1\"><span>1</span><span>20</span></span></span>, 　㉡÷2.2÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>,</div><div style=\"text-align:center\">㉢×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 2\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>÷0.4, 　㉣÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 2분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>×0.6</div>", "answer": "㉢ → ㉠ → ㉡ → ㉣", "solution": "<p>네 식의 계산 결과를 1이라 하면 ㉠×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 5\"><span>5</span><span>3</span></span>=1에서 ㉠=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>, ㉡÷2.2÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>=1에서 ㉡=<span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 44\"><span>44</span><span>25</span></span>, ㉢×<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 7\"><span>7</span><span>2</span></span>=1에서 ㉢=<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span>, ㉣×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>=1에서 ㉣=<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 5\"><span>5</span><span>2</span></span>이다. <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span><<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span><<span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 44\"><span>44</span><span>25</span></span><<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 5\"><span>5</span><span>2</span></span>이므로 작은 수부터 ㉢, ㉠, ㉡, ㉣이다.</p>", "resultContract": "ordered-list"},
    "6-2s-u1-practice-91-original": {"prompt": "<p>어느 제과점에서는 18분 36초 동안 빵 3개를 만든다고 한다. 빵 1개를 만드는데 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 25분의 6\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 6\"><span>6</span><span>25</span></span></span>kg의 밀가루가 필요하다고 할 때, 117.8kg의 밀가루로 빵을 만드는 데는 몇 시간이 걸리겠는가?</p>", "answer": "9 49/60시간", "solution": "<p>빵 1개를 만드는 데 18분 36초÷3=6분 12초=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"6와 5분의 1\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>분이 걸린다. 117.8kg의 밀가루로는 117.8÷<span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 31\"><span>31</span><span>25</span></span>=95(개)를 만들 수 있으므로 걸리는 시간은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 31\"><span>31</span><span>5</span></span>×95=589(분)=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"9와 60분의 49\"><span>9</span><span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 49\"><span>49</span><span>60</span></span></span>(시간)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-93-original": {"prompt": "<p>16.1kg의 식용유를 똑같은 병에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 10분의 3\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span></span>kg씩 모두 나누어 담은 다음 전체의 무게를 재었더니 20.3kg이었다. 빈 병 한 개의 무게는 몇 kg인가?</p>", "answer": "3/5kg", "solution": "<p>병의 수는 16.1÷<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 23\"><span>23</span><span>10</span></span>=7(개)이다. 병 7개의 무게는 20.3−16.1=4.2kg이므로 빈 병 한 개의 무게는 4.2÷7=0.6=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>(kg)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-94-original": {"prompt": "<p>4시간 30분 동안 398.25km를 달리는 자동차가 있다. 이 자동차가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"9와 5분의 3\"><span>9</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>km를 달리는데 1.2L의 휘발유를 사용했다면, 17.7L의 휘발유로는 몇 시간을 달릴 수 있는가?</p>", "answer": "1 3/5시간", "solution": "<p>1시간에 달리는 거리는 398.25÷<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 9\"><span>9</span><span>2</span></span>=88.5km이다. 1L로 달리는 거리는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 48\"><span>48</span><span>5</span></span>÷1.2=8km이므로 17.7L로는 8×17.7=141.6km를 달린다. 걸리는 시간은 141.6÷88.5=1.6=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>(시간)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-95-original": {"prompt": "<p>4개의 수 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>, 0.75, 0.8, <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>에 어떤 분수를 더하면 5개 수의 평균은 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>이다. 어떤 분수를 구하여라.</p>", "answer": "9/20", "solution": "<p>5개 수의 합은 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>×5=<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 10\"><span>10</span><span>3</span></span>이다. 4개의 수의 합은 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 173\"><span>173</span><span>60</span></span>이므로 어떤 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 10\"><span>10</span><span>3</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 173\"><span>173</span><span>60</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 200\"><span>200</span><span>60</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 173\"><span>173</span><span>60</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 27\"><span>27</span><span>60</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 9\"><span>9</span><span>20</span></span>이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-96-original": {"prompt": "<p>명근이는 어떤 수를 2.5로 나누어야 할 것을 잘못하여 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>로 나누어서 몫이 12.5가 되었다. 바르게 계산하면 몫이 얼마인가?</p>", "answer": "2", "solution": "<p>어떤 수를 □라 하면 □÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>=12.5이므로 □=12.5×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>=5이다. 바르게 계산하면 5÷2.5=2이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-98-original": {"prompt": "<p>다음 그림에서 사각형 ㄱㄴㄷㄹ은 직사각형이다. 선분 ㅅㄷ의 길이를 구하여라.</p><p><svg viewBox=\"0 0 540 310\" role=\"img\" aria-label=\"대각선이 그어진 직사각형 ㄱㄴㄷㄹ과 점 ㅁ, ㅅ, ㅂ, ㅇ, ㅈ\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:540px;height:auto;display:block;margin:10px auto;font-family:inherit\"><g transform=\"translate(60,0)\"><rect x=\"70\" y=\"40\" width=\"336\" height=\"244\" fill=\"#d4d4d4\" stroke=\"#111\" stroke-width=\"2\"/><path d=\"M70 284L406 40\" stroke=\"#111\" stroke-width=\"2\"/><path d=\"M228 40V284M70 169H406\" stroke=\"#111\" stroke-width=\"1.4\" stroke-dasharray=\"6 5\" fill=\"none\"/><path d=\"M76 36Q150 6 224 34\" stroke=\"#555\" stroke-width=\"1.3\" stroke-dasharray=\"2 3\" fill=\"none\"/><path d=\"M60 44Q22 160 64 280\" stroke=\"#555\" stroke-width=\"1.3\" stroke-dasharray=\"2 3\" fill=\"none\"/><path d=\"M300 16Q290 40 236 166\" stroke=\"#222\" stroke-width=\"1.2\" fill=\"none\"/><g fill=\"#111\" font-size=\"17\" text-anchor=\"middle\"><text x=\"150\" y=\"20\">2</text><text x=\"170\" y=\"12\">1</text><path d=\"M164 16H176\" stroke=\"#111\"/><text x=\"170\" y=\"31\">5</text><text x=\"198\" y=\"22\">cm</text><text x=\"310\" y=\"16\">1.8 cm</text><text x=\"-34\" y=\"168\">3</text><text x=\"-14\" y=\"158\">2</text><path d=\"M-20 163H-8\" stroke=\"#111\"/><text x=\"-14\" y=\"178\">5</text><text x=\"8\" y=\"170\">cm</text><text x=\"56\" y=\"38\">ㄱ</text><text x=\"228\" y=\"34\">ㅁ</text><text x=\"420\" y=\"38\">ㄹ</text><text x=\"56\" y=\"300\">ㄴ</text><text x=\"228\" y=\"300\">ㅅ</text><text x=\"420\" y=\"300\">ㄷ</text><text x=\"56\" y=\"172\">ㅂ</text><text x=\"422\" y=\"172\">ㅇ</text><text x=\"240\" y=\"190\">ㅈ</text></g></g></svg></p>", "answer": "2 19/40cm", "solution": "<p>선분 ㅅㅈ은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 5분의 2\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>−1.8=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>cm이고 선분 ㄴㅅ은 선분 ㄱㅁ과 같은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 5분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>cm이다. 삼각형 ㄹㅁㅈ과 삼각형 ㄴㅅㅈ은 모양이 같으므로 선분 ㅁㄹ의 길이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 5분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>×1.8÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 99\"><span>99</span><span>40</span></span>cm이고, 선분 ㅅㄷ은 선분 ㅁㄹ과 같아 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 40분의 19\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 19\"><span>19</span><span>40</span></span></span>cm이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-99-original": {"prompt": "<p>떨어뜨린 높이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>와 0.6만큼씩 각각 튀어 오르는 공이 2개 있다. 이 두 공을 같은 높이에서 떨어뜨렸을 때 세 번째에 튀어 오른 높이의 차가 19cm라면, 처음 공을 떨어뜨린 높이는 몇 m인가?</p>", "answer": "1 1/4m", "solution": "<p>처음 높이를 □cm라 하면 세 번째에 튀어 오른 높이는 한 공이 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"125분의 8\"><span>8</span><span>125</span></span>□, 다른 공이 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"125분의 27\"><span>27</span><span>125</span></span>□이다. 차는 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"125분의 19\"><span>19</span><span>125</span></span>=19이므로 □=125cm=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 4분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>m이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-100-original": {"prompt": "<p>영주네 밭의 0.5에는 배추를 심고, 나머지의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>에는 무를 심고, 그 나머지의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>에는 파를 심었다. 아무것도 심지 않은 밭의 넓이는 무를 심은 밭의 넓이의 몇 배가 되는지 반올림하여 소수 둘째 자리까지 나타내어라.</p>", "answer": "0.22배", "solution": "<p>밭 전체를 1이라 하면 배추를 심고 남은 밭은 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>이다. 무를 심은 밭은 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>이고 남은 밭은 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span>이다. 파를 심은 밭은 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 1\"><span>1</span><span>24</span></span>이므로 아무것도 심지 않은 밭은 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 1\"><span>1</span><span>24</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 1\"><span>1</span><span>12</span></span>이다. <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 1\"><span>1</span><span>12</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span>=0.222…이므로 반올림하여 소수 둘째 자리까지 나타내면 0.22배이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-101-original": {"prompt": "<p>간장병에 간장이 0.8만큼 들어 있고 무게는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 8분의 7\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span></span>kg이었다. 간장의 병에 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span>만큼 남았을 때 무게를 달았더니 1.74kg이었다. 처음에 들어있던 간장의 무게는 빈 간장병 무게의 몇 배인가?</p>", "answer": "2 2/41배", "solution": "<p>간장이 병의 0.8만큼 있을 때와 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span>만큼 있을 때의 무게 차는 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 15\"><span>15</span><span>8</span></span>−1.74=0.135kg이다. 0.8과 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span>의 차 0.8−<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 3\"><span>3</span><span>35</span></span>이 0.135kg이므로 병의 1만큼은 0.135÷<span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 3\"><span>3</span><span>35</span></span>=1.575kg이고 처음 간장은 1.575×0.8=1.26kg이다. 빈 병은 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 15\"><span>15</span><span>8</span></span>−1.26=0.615kg이므로 1.26÷0.615=<span class=\"math-fraction\" role=\"img\" aria-label=\"41분의 84\"><span>84</span><span>41</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 41분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"41분의 2\"><span>2</span><span>41</span></span></span>(배)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-102-original": {"prompt": "<p>은영이가 삼촌네 집에 가는데, 지하철과 버스를 타고 있던 시간은 전체 시간의 0.75이고, 지하철에 타고 있던 시간은 지하철과 버스에 타고 있던 시간의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>인 45분이었다. 삼촌네 집까지 가는데 몇 시간 몇 분이 걸렸는가?</p>", "answer": "1시간 20분", "solution": "<p>지하철과 버스를 탄 시간은 45÷<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>=60분이다. 이것이 전체 시간의 0.75이므로 전체 시간은 60÷0.75=80분=1시간 20분이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-103-original": {"prompt": "<p>어떤 삼각형의 밑변과 높이를 각각 0.8배, <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 6분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span></span>배 하였더니 넓이가 처음보다 8cm² 줄었다. 처음 삼각형의 밑변의 길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"9와 5분의 3\"><span>9</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>cm일 때 높이를 구하여라.</p>", "answer": "25cm", "solution": "<p>넓이는 0.8×<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 7\"><span>7</span><span>6</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 14\"><span>14</span><span>15</span></span>(배)가 되었으므로 줄어든 <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 1\"><span>1</span><span>15</span></span>이 8cm²이다. 처음 넓이는 8÷<span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 1\"><span>1</span><span>15</span></span>=120cm²이다. 높이는 120×2÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 48\"><span>48</span><span>5</span></span>=25(cm)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-104-original": {"prompt": "<p>처음에 동생이 형의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>만큼의 돈을 갖고 있다가, 형이 동생에게 3000원을 주어 동생이 가진 돈이 형이 가진 돈의 0.6이 되었다. 두 형제가 갖고 있던 돈의 합계를 구하여라.</p>", "answer": "40000원", "solution": "<p>형이 처음 가진 돈을 □원이라 하면 동생은 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>원이다. 3000원을 준 뒤 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>+3000=(□−3000)×0.6이므로 3000+1800=□×(0.6−<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>)=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 6\"><span>6</span><span>35</span></span>, □=4800÷<span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 6\"><span>6</span><span>35</span></span>=28000원이다. 동생은 28000×<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>=12000원이므로 합계는 40000원이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-106-original": {"prompt": "<p>그림과 같은 직사각형 모양의 도화지를 잘라 한 변의 길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 10분의 9\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 9\"><span>9</span><span>10</span></span></span>cm인 정사각형 모양을 될 수 있는 대로 많이 만들려고 한다. 정사각형은 모두 몇 개나 만들 수 있겠는가?</p><p><svg viewBox=\"0 0 480 308\" role=\"img\" aria-label=\"세로 31.9cm, 가로 48과 5분의 3cm인 직사각형\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:480px;height:auto;display:block;margin:10px auto;font-family:inherit\"><rect x=\"60\" y=\"30\" width=\"330\" height=\"217\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"2\"/><path d=\"M398 34Q420 139 398 243\" stroke=\"#444\" stroke-width=\"1.3\" stroke-dasharray=\"2 3\" fill=\"none\"/><path d=\"M66 256Q225 282 384 256\" stroke=\"#444\" stroke-width=\"1.3\" stroke-dasharray=\"2 3\" fill=\"none\"/><g fill=\"#111\" font-size=\"17\" text-anchor=\"middle\"><text x=\"446\" y=\"143\">31.9 cm</text><text x=\"205\" y=\"286\">48</text><text x=\"236\" y=\"278\">3</text><path d=\"M230 282H242\" stroke=\"#111\"/><text x=\"236\" y=\"298\">5</text><text x=\"268\" y=\"286\">cm</text></g></svg></p>", "answer": "40개", "solution": "<p>세로 31.9cm에는 31.9÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 10분의 9\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 9\"><span>9</span><span>10</span></span></span>=5.4…이므로 5개, 가로 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"48와 5분의 3\"><span>48</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>cm에는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"48와 5분의 3\"><span>48</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 10분의 9\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 9\"><span>9</span><span>10</span></span></span>=8.2…이므로 8개를 놓을 수 있다. 정사각형은 모두 5×8=40(개)이다.</p>", "resultContract": "single-value"},
    "6-2s-u1-practice-33-original": {"prompt":"<p>다음을 계산하여라.</p><div style=\"text-align:center\"><span style=\"display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .15em\"><span style=\"padding:0 .25em;border-bottom:1.4px solid #111;text-align:center\">1−<span style=\"display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .15em\"><span style=\"padding:0 .25em;border-bottom:1.4px solid #111;text-align:center\">1</span><span style=\"padding:0 .25em;text-align:center\">1+<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span></span></span><span style=\"padding:0 .25em;text-align:center\">1+<span style=\"display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .15em\"><span style=\"padding:0 .25em;border-bottom:1.4px solid #111;text-align:center\">1</span><span style=\"padding:0 .25em;text-align:center\">1−<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span></span></span></span></div>","answer":"3/35","solution":"<p>분자는 1+<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span>이므로 1−1÷<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span>=1−<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>이다. 분모는 1−<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>이므로 1+1÷<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>=1+4=5이다. 따라서 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>÷5=<span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 3\"><span>3</span><span>35</span></span>이다.</p>","resultContract":"single-value"},
    "6-2s-u1-practice-80-original": {"prompt":"<p>감자와 고구마를 합쳐서 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"280와 5분의 4\"><span>280</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>kg 있다. 이중 감자는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"30와 2분의 1\"><span>30</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>kg을 팔고, 고구마는 고구마 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>만큼을 팔았더니 남은 감자와 고구마의 양이 같아졌다. 처음 고구마의 양을 구하여라.</p>","answer":"139 1/18kg","solution":"<p>처음 고구마의 양을 □kg이라 하면 처음 감자의 양은 (<span class=\"math-mixed-number\" role=\"img\" aria-label=\"280와 5분의 4\"><span>280</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>−□)kg이다. 남은 감자는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"280와 5분의 4\"><span>280</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>−□−<span class=\"math-mixed-number\" role=\"img\" aria-label=\"30와 2분의 1\"><span>30</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"250와 10분의 3\"><span>250</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span></span>−□, 남은 고구마는 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>이므로 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"250와 10분의 3\"><span>250</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span></span>−□=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>이다. <span class=\"math-mixed-number\" role=\"img\" aria-label=\"250와 10분의 3\"><span>250</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span></span>=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 9\"><span>9</span><span>5</span></span>이므로 □=<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 2503\"><span>2503</span><span>10</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"18분의 2503\"><span>2503</span><span>18</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"139와 18분의 1\"><span>139</span><span class=\"math-fraction\" role=\"img\" aria-label=\"18분의 1\"><span>1</span><span>18</span></span></span>(kg)이다.</p>","resultContract":"single-value"},
    "6-2s-u1-practice-86-original": {"prompt":"<p>다음을 계산하여라.</p><div>(1) (3.6×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>−1.5)÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 2분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span></div><div>(2) (13.5−0.25)÷<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>−(3.4+62.6)×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></div><div>(3) (2.6−<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>)÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>−(1.75+<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>)÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 6분의 5\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span></div><div>(4) (<span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span>−0.375)×192÷1.25</div><div>(5) 1÷[1−{<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>−(0.8−<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>)×0.5}]</div><div>(6) (<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 12분의 5\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>×0.625)÷{1−(2−<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>)÷1.6}</div><div>(7) {(0.24+<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 4분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>)÷6.98−<span class=\"math-fraction\" role=\"img\" aria-label=\"28분의 11\"><span>11</span><span>28</span></span>}×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 3분의 2\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span></div>","answer":"(1) 1/5, (2) 10, (3) 1, (4) 6.4, (5) 2 2/29, (6) 5 11/21, (7) 11/28","solution":"<p>(1) 3.6×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>=2.4, 2.4−1.5=0.9=<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 9\"><span>9</span><span>10</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 9\"><span>9</span><span>10</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 9\"><span>9</span><span>2</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>. (2) 13.25×2=26.5, 66×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>=16.5, 26.5−16.5=10. (3) 2.4÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 8\"><span>8</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 3\"><span>3</span><span>2</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 23\"><span>23</span><span>12</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 23\"><span>23</span><span>6</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 3\"><span>3</span><span>2</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>=1. (4) <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 1\"><span>1</span><span>24</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 1\"><span>1</span><span>24</span></span>×192=8, 8÷1.25=6.4. (5) 0.3×0.5=0.15, <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 3\"><span>3</span><span>20</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 31\"><span>31</span><span>60</span></span>, 1−<span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 31\"><span>31</span><span>60</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 29\"><span>29</span><span>60</span></span>, 1÷<span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 29\"><span>29</span><span>60</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 29분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"29분의 2\"><span>2</span><span>29</span></span></span>. (6) <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 17\"><span>17</span><span>12</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 5\"><span>5</span><span>24</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 29\"><span>29</span><span>24</span></span>, (2−<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>)÷1.6=<span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 25\"><span>25</span><span>32</span></span>, 1−<span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 25\"><span>25</span><span>32</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 7\"><span>7</span><span>32</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 29\"><span>29</span><span>24</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 7\"><span>7</span><span>32</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 116\"><span>116</span><span>21</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 21분의 11\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 11\"><span>11</span><span>21</span></span></span>. (7) <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 100분의 49\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 49\"><span>49</span><span>100</span></span></span>÷6.98=0.5, 0.5−<span class=\"math-fraction\" role=\"img\" aria-label=\"28분의 11\"><span>11</span><span>28</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"28분의 3\"><span>3</span><span>28</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"28분의 3\"><span>3</span><span>28</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 11\"><span>11</span><span>3</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"28분의 11\"><span>11</span><span>28</span></span>.</p>","resultContract":"multi-part"},
    "6-2s-u1-practice-88-original": {"prompt":"<p>오른쪽 그림에서 가로, 세로, 대각선의 세 수를 더해도 그 값이 같아지도록 빈칸에 수를 넣을 때, ㉠÷㉡의 값을 구하여라.</p><table style=\"border-collapse:collapse;margin:8px auto;text-align:center\"><tr><td style=\"border:1px solid #222;width:3.4em;height:2.6em;padding:2px 6px\">1</td><td style=\"border:1px solid #222;width:3.4em;height:2.6em;padding:2px 6px\"><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></td><td style=\"border:1px solid #222;width:3.4em;height:2.6em;padding:2px 6px\"><span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 3분의 2\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span></td></tr><tr><td style=\"border:1px solid #222;width:3.4em;height:2.6em;padding:2px 6px\"></td><td style=\"border:1px solid #222;width:3.4em;height:2.6em;padding:2px 6px\">㉡</td><td style=\"border:1px solid #222;width:3.4em;height:2.6em;padding:2px 6px\">0.5</td></tr><tr><td style=\"border:1px solid #222;width:3.4em;height:2.6em;padding:2px 6px\">㉠</td><td style=\"border:1px solid #222;width:3.4em;height:2.6em;padding:2px 6px\"></td><td style=\"border:1px solid #222;width:3.4em;height:2.6em;padding:2px 6px\"><span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 3분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span></td></tr></table>","answer":"4/7","solution":"<p>가로 한 줄의 합은 1+<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>+<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 3분의 2\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 2분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>이다. 대각선 1+㉡+<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 3분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 2분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>이므로 ㉡=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 6분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 7\"><span>7</span><span>6</span></span>이다. 다른 대각선 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 3분의 2\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>+㉡+㉠=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 2분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>이므로 ㉠=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 2분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>−<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 3분의 2\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>−<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 6분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>이다. 따라서 ㉠÷㉡=<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 7\"><span>7</span><span>6</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>이다.</p>","resultContract":"single-value"},
    "6-2s-u1-practice-92-original": {"prompt":"<p>성욱이는 실과 시간에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"10와 5분의 4\"><span>10</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>m의 철사에서 4.8m를 잘라 쓰고 그 나머지를 석기, 예슬, 가영이에게 똑같이 나누어 주었다. 그런데 석기는 가영이에게 자기 철사의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>를 주었다. 석기가 가진 철사의 길이는 몇 m인가?</p>","answer":"1 1/5m","solution":"<p>나머지 철사는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"10와 5분의 4\"><span>10</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>−4.8=6(m)이고, 세 사람이 똑같이 나누면 한 사람이 6÷3=2(m)씩 받는다. 석기가 가영이에게 준 길이는 2×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>m이므로 석기가 가진 철사는 2−<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>(m)이다.</p>","resultContract":"single-value"},
    "6-2s-u1-practice-105-original": {"prompt":"<p>어떤 물건의 정가를 원가의 0.3만큼 이익을 붙여 정하였더니 물건이 잘 팔리지 않아 정가의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>을 할인하여 판매하였다. 이때 물건 한 개에 1000원의 이익이 생겼다면, 이 물건의 원가는 얼마인가?</p>","answer":"25000원","solution":"<p>원가를 □원이라 하면 정가는 □×1.3=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 13\"><span>13</span><span>10</span></span>이고, 판매 가격은 정가의 1−<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>이므로 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 13\"><span>13</span><span>10</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 26\"><span>26</span><span>25</span></span>이다. 이익은 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 26\"><span>26</span><span>25</span></span>−□=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 1\"><span>1</span><span>25</span></span>=1000이므로 □=1000×25=25000(원)이다.</p>","resultContract":"single-value"},
    "6-2s-u1-practice-30-original": {"prompt":"<p>A◎B=1+<span class=\"math-fraction\" role=\"img\" aria-label=\"A×B분의 1\"><span>1</span><span>A×B</span></span> 이라고 약속할 때 다음을 계산하여라.</p><p style=\"text-align:center\">(<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>◎<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>)◎<span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 1\"><span>1</span><span>14</span></span></p>","answer":"3","solution":"<p><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>◎<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>=1+1÷(<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>)=1+1÷<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>=1+6=7이다. 다시 7◎<span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 1\"><span>1</span><span>14</span></span>=1+1÷(7×<span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 1\"><span>1</span><span>14</span></span>)=1+1÷<span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>=1+2=3이다.</p>","resultContract":"single-value"},
    "6-2s-u1-practice-90-original": {"prompt":"<p>하루에 ㉮ 기계는 6.4t의 물건을 생산하고, ㉯ 기계는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 5분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>t의 물건을 생산한다. 두 기계에서 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 2분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>일 동안 생산한 물건을 1.5t 트럭에 실어 한 번에 운반하려고 한다면 필요한 트럭은 몇 대인가?</p>","answer":"32대","solution":"<p>㉮ 기계가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 2분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>일 동안 생산한 양은 6.4×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 2분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 144\"><span>144</span><span>5</span></span>(t), ㉯ 기계는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 5분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 2분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 189\"><span>189</span><span>10</span></span>(t)이므로 모두 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 477\"><span>477</span><span>10</span></span>t이다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 477\"><span>477</span><span>10</span></span>÷1.5=31.8이므로 한 번에 운반하려면 트럭이 32대 필요하다.</p>","resultContract":"single-value"},
    "6-2s-u1-practice-97-original": {"prompt":"<p>다음 도형의 색칠한 부분의 넓이는 몇 cm²인가?</p><p><svg viewBox=\"0 0 520 360\" role=\"img\" aria-label=\"윗변 3.2cm, 아랫변 5.6cm, 오른쪽 변 4와 4분의 3cm인 직각사다리꼴. 왼쪽 빗변 위의 점에서 밑변까지 점선 높이 3과 5분의 1cm, 그 점과 오른쪽 아래 꼭짓점을 이은 선 위쪽 사각형이 색칠됨\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:520px;height:auto;display:block;margin:10px auto;font-family:inherit\"><defs><pattern id=\"u1p97dot\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\"><rect width=\"5\" height=\"5\" fill=\"#bdbdbd\"/><circle cx=\"1.6\" cy=\"1.6\" r=\"1\" fill=\"#444\"/><circle cx=\"4.1\" cy=\"4.1\" r=\"1\" fill=\"#444\"/></pattern></defs><g transform=\"translate(70,40)\"><path d=\"M30 250H320V10H154Z\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"2\"/><path d=\"M119 77L154 10H320V250Z\" fill=\"url(#u1p97dot)\" stroke=\"#111\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M119 77V250\" stroke=\"#111\" stroke-width=\"1.4\" stroke-dasharray=\"5 4\" fill=\"none\"/><path d=\"M119 238H131V250\" stroke=\"#111\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M158 0Q237 -16 316 0\" stroke=\"#444\" stroke-width=\"1.2\" stroke-dasharray=\"2 3\" fill=\"none\"/><path d=\"M34 262Q175 290 316 262\" stroke=\"#444\" stroke-width=\"1.2\" stroke-dasharray=\"2 3\" fill=\"none\"/><path d=\"M334 14Q376 130 334 246\" stroke=\"#444\" stroke-width=\"1.2\" stroke-dasharray=\"2 3\" fill=\"none\"/><path d=\"M-4 112Q30 170 114 176\" stroke=\"#222\" stroke-width=\"1.2\" fill=\"none\"/><g fill=\"#111\" font-size=\"17\" text-anchor=\"middle\"><text x=\"237\" y=\"-22\">3.2 cm</text><text x=\"175\" y=\"302\">5.6 cm</text><text x=\"372\" y=\"136\">4</text><text x=\"392\" y=\"126\">3</text><path d=\"M386 130H398\" stroke=\"#111\"/><text x=\"392\" y=\"146\">4</text><text x=\"418\" y=\"136\">cm</text><text x=\"-62\" y=\"106\">3</text><text x=\"-42\" y=\"96\">1</text><path d=\"M-48 100H-36\" stroke=\"#111\"/><text x=\"-42\" y=\"116\">5</text><text x=\"-18\" y=\"106\">cm</text></g></g></svg></p>","answer":"11 47/50cm²","solution":"<p>사다리꼴 전체의 넓이는 (3.2+5.6)×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 4분의 3\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>÷2=<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 209\"><span>209</span><span>10</span></span>(cm²)이다. 색칠하지 않은 삼각형은 밑변이 5.6cm, 높이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 5분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>cm이므로 5.6×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"3와 5분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>÷2=<span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 224\"><span>224</span><span>25</span></span>(cm²)이다. 색칠한 부분의 넓이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 209\"><span>209</span><span>10</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 224\"><span>224</span><span>25</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"50분의 597\"><span>597</span><span>50</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"11와 50분의 47\"><span>11</span><span class=\"math-fraction\" role=\"img\" aria-label=\"50분의 47\"><span>47</span><span>50</span></span></span>(cm²)이다.</p>","resultContract":"single-value"}
  };
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-14: 6-2 실력 1단원 잠긴 문항 2차 재검수 판정(확인학습 + 본책). 원문은 source-6-2-silryeok-originals-sonnet2-u1.js 에 있다.
// 열린 문항은 원문 전사·독립 계산·책의 필기 답이 모두 맞은 것만이다. 잠금 사유에는 정답 값을 쓰지 않는다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET2_U1 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const items = [
    {"sourceItemId": "6-2s-u1-practice-1-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "multi-part", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-5-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-7-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-9-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-13-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "ordered-list", "reason": "원문 식을 확대 재대조하고 가려진 부분은 심화 문서의 같은 식으로 확인했으며(서두 문장 표현만 다름), 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-29-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-30-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "사용자 원본 판독 확인: 정의식 가운데 부호와 답을 사용자가 원본을 직접 보고 확인한 결정으로 확정했고, 독립 계산이 그 결정과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-31-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-32-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-33-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 식은 심화 인쇄본의 같은 문제로 확정했고, 독립 계산이 실력 필기 풀이·답과 일치합니다. 심화 필기는 풀이 없이 답만 있고 독립 계산과 다른 값이 분자 계산의 실수로 설명되어 채택하지 않았습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-34-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-37-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-38-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "ordered-set", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-39-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-40-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-41-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-42-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-43-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-44-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-45-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-46-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "가려진 대분수의 자연수 부분은 필기 계산 줄과 답 상자가 모두 같은 값을 가리켜 확정했고, 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-47-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "multi-part", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-48-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-49-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "가려진 두 대분수는 필기 계산 줄과 답 상자가 모두 같은 값을 가리켜 확정했고, 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-50-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-51-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-52-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-53-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "그림에서 가려진 높이는 심화 문서의 같은 문제와 책의 필기 식으로 확인했고, 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-54-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-55-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-56-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-57-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-58-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-59-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-60-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-61-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-62-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-63-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "심화 문서의 같은 문제와 문장·수를 하나하나 대조했고, 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-64-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-65-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "경시 답지와 심화 문서의 같은 문제와 문장·수를 하나하나 대조했고, 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-66-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-67-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-68-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-69-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-70-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-71-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "심화 문서의 같은 문제와 문장·수를 하나하나 대조했고, 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-72-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-73-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-74-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-75-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-76-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-77-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-78-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-79-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-80-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문은 심화 인쇄본의 같은 문제로 확정했고, 독립 계산이 심화 필기·교정 표시와 일치합니다. 실력 답 상자는 풀이 줄과 맞지 않는 분모 옮겨 쓰기 실수로 판단해 채택하지 않았습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-81-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-82-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-83-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-84-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-85-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-86-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "multi-part", "reason": "원문은 심화 인쇄본의 같은 문제로 확정했고, 일곱 소문항의 독립 계산이 실력 필기 답과 모두 일치합니다. 심화 필기와 다른 두 곳은 하나는 지움 표시가 있고 하나는 역수를 취하지 않은 실수로 설명되어 채택하지 않았습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-87-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-88-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "그림 칸의 수를 확대 재대조해 확정했고, 독립 계산이 필기 답 상자와 일치합니다. 필기 중간 줄에서 ㉠ 값을 칸에 적힌 수로 잘못 옮긴 계산 실수라 중간 줄은 채택하지 않았습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-89-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "ordered-list", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-90-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "사용자 원본 판독 확인: 가려진 기계 생산량과 일수를 사용자가 원본을 직접 보고 확인한 결정으로 확정했고, 독립 계산이 그 결정과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-91-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-92-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산이 필기 답 상자와 일치합니다. 필기 둘째 줄은 나누어 받은 길이를 쓰지 않은 계산 실수라 채택하지 않았습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-93-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-94-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-95-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-96-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-97-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "사용자 원본 판독 확인: 도형의 길이 표시·점선 높이·색칠 범위를 사용자가 원본을 직접 보고 확인한 결정으로 확정해 그림을 다시 그렸고, 독립 계산이 그 결정과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-98-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "심화 문서의 같은 문제와 문장·수·그림을 대조했고, 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-99-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-100-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-101-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-102-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 필기 표시에 일부 가려진 글자는 보이는 획과 필기 계산이 서로 맞아 확정했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-103-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-104-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "원문 문장·수·단위·응답 형식을 확대 재대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-105-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "가려진 할인 분수와 이익 금액은 필기 식과 답 상자가 같은 값을 가리켜 확정했습니다. 필기 첫 식은 원가를 빼는 항이 빠진 계산 실수이고 답 상자는 독립 계산과 일치합니다. 공식 출판사 답안지는 미확인."},
    {"sourceItemId": "6-2s-u1-practice-106-original", "candidateTypeId": null, "sourceReadable": true, "verified": true, "independent": true, "handwriting": "match", "contract": "single-value", "reason": "한 변의 길이는 책의 필기 계산과 심화 문서의 같은 그림 수치로 확인했고(문장 표현은 다름), 독립 계산과 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."}
  ];
  const bodyItems = [{"sourceItemId": "6-2s-u1-e5-example-4", "answer": "36m", "solution": "<p>가와 나 사이의 거리를 □m라 하면 나와 다 사이는 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 7\"><span>7</span><span>3</span></span>m, 다와 라 사이는 □×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 4\"><span>4</span><span>3</span></span>m이다. 가와 라 사이는 □×(1+<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 7\"><span>7</span><span>3</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 4\"><span>4</span><span>3</span></span>)=□×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 14\"><span>14</span><span>3</span></span>=28이므로 □=6이다. 다와 라 사이는 6×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 4\"><span>4</span><span>3</span></span>=8m이므로 라와 마 사이는 16−8=8m이다. 가와 마 사이는 28+8=36(m)이다.</p>", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 심화 문서의 같은 문제 필기 답이 일치했으며 책의 필기와 충돌이 없어 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."}, {"sourceItemId": "6-2s-u1-e6-example-3", "answer": "156명", "solution": "<p>작년 남학생과 여학생의 비는 3:4이므로 작년 남학생을 3□명, 여학생을 4□명이라 하면 올해는 3□×1.04+4□×1.03=3.12□+4.12□=7.24□=362이다. □=50이므로 올해 남학생은 150×1.04=156(명)이다.</p>", "contract": "single-value", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 심화 문서의 같은 문제 필기 답이 일치했으며 책의 필기와 충돌이 없어 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."}, {"sourceItemId": "6-2s-u1-e6-example-4", "answer": "㉠, ㉢, ㉣, ㉡", "solution": "<p>네 식의 계산 결과를 같은 값 k라 하면 ㉠×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>÷1.6=㉠×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>, ㉡÷0.3×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 8분의 7\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span></span>=㉡×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 25\"><span>25</span><span>4</span></span>, ㉢×0.25×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 3분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>=㉢×<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>, ㉣÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>÷1.2=㉣×<span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 25\"><span>25</span><span>24</span></span>이다. 곱하는 수가 작을수록 □가 크므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span><<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span><<span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 25\"><span>25</span><span>24</span></span><<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 25\"><span>25</span><span>4</span></span>에서 ㉠, ㉢, ㉣, ㉡ 순이다.</p>", "contract": "ordered-list", "reason": "원문 문장·수·단위를 확대 재대조하고 독립 계산과 심화 문서의 같은 문제 필기 답이 일치했으며 책의 필기와 충돌이 없어 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."}, {"sourceItemId":"6-2s-u1-e2-exploration","answer":"280g","solution":"<p>빈 병에 넣은 물의 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>만큼을 마셔 줄어든 무게가 424−304=120(g)이다. 처음 넣은 물의 무게는 120÷<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>=144(g)이므로 빈 물병의 무게는 424−144=280(g)이다.</p>","contract":"single-value","reason":"독립 계산을 두 가지 방법(식 풀이·수 전수 대입)으로 해 같은 값을 얻었고, 심화 인쇄본 같은 문제의 필기 답 메모와 일치합니다. 실력 필기는 최종 답 없이 끝났습니다. 공식 출판사 답안지는 미확인."}, {"sourceItemId":"6-2s-u1-e2-example-2","answer":"162,500원, 1 2/5kg","solution":"<p>설탕은 모두 15×2=30(kg)이다. 30÷<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 5분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"13와 11분의 7\"><span>13</span><span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 7\"><span>7</span><span>11</span></span></span>이므로 13봉지를 만들 수 있고 판매 금액은 13×12500=162500(원)이다. 남은 설탕은 30−13×<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 5분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>=30−<span class=\"math-mixed-number\" role=\"img\" aria-label=\"28와 5분의 3\"><span>28</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 2\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>(kg)이다.</p>","contract":"ordered-pair","reason":"독립 계산이 심화 인쇄본 같은 문제의 필기 답과 일치합니다. 실력 필기는 설탕 한 자루만 계산한 실수라 채택하지 않았습니다. 공식 출판사 답안지는 미확인."}, {"sourceItemId":"6-2s-u1-e2-example-4","answer":"7 1/2시간","solution":"<p>수도는 한 시간에 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>만큼 채우고 배수구는 한 시간에 <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 1\"><span>1</span><span>15</span></span>만큼 내보내므로 함께 열면 한 시간에 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 1\"><span>1</span><span>15</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>만큼 찬다. 더 채울 양은 1−<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>÷<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"7와 2분의 1\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>(시간)이다.</p>","contract":"single-value","reason":"독립 계산이 심화 인쇄본 같은 문제의 필기 답과 일치합니다. 실력 필기는 더 채울 양 대신 처음 들어 있던 양을 쓴 실수라 채택하지 않았습니다. 공식 출판사 답안지는 미확인."}, {"sourceItemId":"6-2s-u1-e6-exploration","answer":"205시간","solution":"<p>4포대의 무게는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"9와 5분의 2\"><span>9</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>×4=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"37와 5분의 3\"><span>37</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>(kg)이고 이만큼 만드는 데 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6와 3분의 2\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>시간이 걸린다. 1156.2÷37.6=30.75이므로 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6와 3분의 2\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>×30.75=205(시간)이다.</p>","contract":"single-value","reason":"독립 계산이 심화 인쇄본 같은 문제의 필기 답과 일치합니다. 실력 필기는 나눗셈 계산 실수와 포대 수를 시간으로 바꾸지 않은 실수라 채택하지 않았습니다. 공식 출판사 답안지는 미확인."}, {"sourceItemId":"6-2s-u1-e6-example-2","answer":"70L","contract":"single-value","solution":"<p>물통의 들이를 1이라 하면 처음 들어 있던 물은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>이고 나머지 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>만큼 채우면 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 9\"><span>9</span><span>20</span></span>이다. 채운 뒤 물은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>+<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 9\"><span>9</span><span>20</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 17\"><span>17</span><span>20</span></span>이므로 남은 부분은 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 3\"><span>3</span><span>20</span></span>이다. 3.5L를 더 넣어 남은 부분이 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>이 되었으므로 3.5L는 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 3\"><span>3</span><span>20</span></span>−<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>=<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 1\"><span>1</span><span>20</span></span>에 해당한다. 따라서 물통의 들이는 3.5÷<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 1\"><span>1</span><span>20</span></span>=70(L)이다.</p>","reason":"사용자 원본 판독 확인: 사용자가 원본을 직접 보고 확인한 결정과 독립 계산(분수 풀이·거꾸로 계산)이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."}];

  // 2026-12-16 5차: 개념탐구 1(서술형) — 사용자 결정으로 모범 답(예시 답)을 붙여 연다. (3)은 필기와 같고 (4)는 짧은 글짓기 한 편의 예시 답이다.
  (function () {
    const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
    bodyItems.push({
      sourceItemId: "6-2s-u1-e1-exploration",
      answer: "(1) 5/32 (2) ㉯는 ㉮의 2배, ㉰는 ㉮의 4배 (3) 나누는 수의 분모와 분자를 바꾸어(역수) 곱한다. (4) 예시 답: 주스 5/8L를 한 컵에 4/7L씩 나누어 담으면 35/32컵이 된다.",
      solution: `<p>(1) ${F(5, 8)}÷4 = ${F(5, 8)}×${F(1, 4)} = ${F(5, 32)}</p>`
        + `<p>(2) ㉮ = ㉡/㉠÷3 = ㉡/㉠×${F(1, 3)}, ㉯ = ㉡/㉠÷${F(3, 2)} = ㉡/㉠×${F(2, 3)}, ㉰ = ㉡/㉠÷${F(3, 4)} = ㉡/㉠×${F(4, 3)}이므로 ㉯는 ㉮의 2배, ㉰는 ㉮의 4배이다.</p>`
        + `<p>(3) 나누는 수의 분모와 분자를 바꾸어(역수) 곱한다. ${F(5, 8)}÷${F(4, 7)} = ${F(5, 8)}×${F(7, 4)} = ${F(35, 32)}</p>`
        + `<p>(4) 예시 답(글짓기에는 정해진 답이 없다): 주스 ${F(5, 8)}L를 한 컵에 ${F(4, 7)}L씩 나누어 담으면 ${F(5, 8)}÷${F(4, 7)} = ${F(35, 32)}(컵)이 된다.</p>`,
      contract: "multi-part-open-response",
      reason: "서술형(글짓기 포함) 문항이라 사용자가 모범 답으로 열기로 확인했습니다. 소문항 (1)·(2)는 독립 계산과 책의 필기 답이 일치하고, (3)은 책의 필기와 같으며, (4)는 「예시 답」으로 밝힌 한 편입니다. 자동 채점은 하지 않습니다. 공식 출판사 답안지는 미확인."
    });
  })();

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 1단원 2차 재검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const originals = root.HSE_SILRYEOK_SONNET2_U1_ORIGINALS || {};
    if (new Set(items.map(item => item.sourceItemId)).size !== items.length
      || items.some(item => item.verified !== Boolean(originals[item.sourceItemId]))
      || items.some(item => !item.verified && !item.reason.includes("확인 필요"))
      || Object.values(originals).some(entry => !entry.prompt || !entry.answer || !entry.solution)) {
      throw new Error("6-2 실력 1단원 2차 재검수 묶음의 열림 수·원문 등록이 맞지 않습니다.");
    }
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`재검수 대상 상태 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
      const original = originals[review.sourceItemId];
      if (original) {
        root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
          prompt: original.prompt,
          answer: original.answer,
          solution: original.solution,
          resultContract: original.resultContract,
          sourceItemId: review.sourceItemId,
          sourceStructurePreserved: true,
          sourceExact: true,
          independentAnswerCalculated: true,
          handwrittenAnswerMatches: true,
          publisherAnswerVerified: false,
          officialAnswerVerified: false,
          automaticGrading: false
        };
      }
    }
    const body = root.HSE_TEXTBOOK_ORIGINALS;
    for (const entry of bodyItems) {
      const type = types.find(candidate => candidate.sourceItemId === entry.sourceItemId);
      const base = body[entry.sourceItemId];
      if (!type || !type.reviewLocked || !base || !base.prompt) throw new Error(`재검수 본책 대상 상태 오류: ${entry.sourceItemId}`);
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = true;
      type.fixedOriginalVerified = true;
      type.fixedOriginalOnly = true;
      type.sourceVerified = true;
      type.reviewLocked = false;
      type.reviewReason = entry.reason;
      type.generationMode = "fixed-textbook-original";
      type.verifiedVariantCount = 1;
      type.verifiedVariantTarget = 1;
      type.resultContract = entry.contract;
      type.independentAnswerCalculated = true;
      type.handwrittenAnswerMatches = true;
      type.answerVisualRequired = false;
      type.answerVisualStatus = "";
      body[entry.sourceItemId] = {
        prompt: base.prompt,
        answer: entry.answer,
        solution: entry.solution,
        resultContract: entry.contract,
        sourceItemId: entry.sourceItemId,
        sourceStructurePreserved: true,
        sourceExact: true,
        independentAnswerCalculated: true,
        handwrittenAnswerMatches: true,
        publisherAnswerVerified: false,
        officialAnswerVerified: false,
        automaticGrading: false
      };
    }
    return api;
  }

  const api = { items, bodyItems, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-14 (Sonnet): 6-2 실력 2단원 확인학습 원문(재검수로 연 문항). 실력 PDF의 지문·필기 답과 독립 계산이 일치한 문항만 싣는다.
(function (root) {
  "use strict";
  const P = body => `<p>${body}</p>`;
  const originals = {
    "6-2s-u2-practice-3-original": {
      prompt: "<p>다음 식의 계산 결과가 모두 같을 때, ㉠, ㉡, ㉢, ㉣을 큰 것부터 차례로 나열하여라.</p><p>㉠ × 40 ÷ 1.6　㉡ × 42 ÷ 1.75<br>㉢ × 52 ÷ 3.25　㉣ × 16 ÷ 0.8</p>",
      answer: "㉢ → ㉣ → ㉡ → ㉠",
      solution: "<p>㉠의 식 = ㉠×(40÷1.6) = ㉠×25, ㉡의 식 = ㉡×(42÷1.75) = ㉡×24<br>㉢의 식 = ㉢×(52÷3.25) = ㉢×16, ㉣의 식 = ㉣×(16÷0.8) = ㉣×20<br>같은 결과 = ㉠×25 = ㉡×24 = ㉢×16 = ㉣×20<br>큰 것부터 = ㉢(×16), ㉣(×20), ㉡(×24), ㉠(×25)</p>",
      resultContract: "ordered-set"
    },
    "6-2s-u2-practice-7-original": {
      prompt: "<p>다음 식을 만족하는 ㉮는 ㉯의 몇 배인가?</p><p>39.8 = 1683.54 ÷ ㉮　㉯ = 16.8354 ÷ 3.98</p>",
      answer: "10배",
      solution: "<p>㉮ = 1683.54 ÷ 39.8 = 42.3<br>㉯ = 16.8354 ÷ 3.98 = 4.23<br>㉮ ÷ ㉯ = 42.3 ÷ 4.23 = 10배</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-9-original": {
      prompt: "<p>다음 □ 안에 들어갈 수 있는 숫자들은 모두 몇 개인가?</p><p>33.48 ÷ 5.4 &lt; 6.□ &lt; 26.13 ÷ 3.9</p>",
      answer: "4개",
      solution: "<p>왼쪽 = 33.48 ÷ 5.4 = 6.2<br>오른쪽 = 26.13 ÷ 3.9 = 6.7<br>6.□ = 6.3, 6.4, 6.5, 6.6, □에 들어갈 숫자 = 3, 4, 5, 6 (4개)</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-10-original": {
      prompt: "<p>□ 안에 들어갈 수 있는 자연수들의 합을 구하여라.</p><p>12.67 ÷ 1.81 &lt; □ &lt; 24 ÷ 1.6</p>",
      answer: "77",
      solution: "<p>왼쪽 = 12.67 ÷ 1.81 = 7<br>오른쪽 = 24 ÷ 1.6 = 15<br>자연수 = 8, 9, 10, 11, 12, 13, 14<br>합 = 8+9+10+11+12+13+14 = 77</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-11-original": {
      prompt: "<p>㉠△㉡ = (㉠+㉡) ÷ (㉠−㉡)으로 약속할 때, 다음을 계산하여라.</p><p>(1.7△1.5)△15.5</p>",
      answer: "63",
      solution: "<p>1.7△1.5 = (1.7+1.5) ÷ (1.7−1.5) = 3.2 ÷ 0.2 = 16<br>16△15.5 = (16+15.5) ÷ (16−15.5)<br>16△15.5 = 31.5 ÷ 0.5 = 63</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-12-original": {
      prompt: "<p>다음을 만족하는 ㉠과 ㉡에 대하여 ㉠+㉡의 값을 구하여라.</p><p>5.92 ÷ ㉠ = 1.6　2.7 × ㉡ = 9.18</p>",
      answer: "7.1",
      solution: "<p>㉠ = 5.92 ÷ 1.6 = 3.7<br>㉡ = 9.18 ÷ 2.7 = 3.4<br>㉠+㉡ = 3.7+3.4 = 7.1</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-17-original": {
      prompt: "<p>다음 식을 만족하는 ㉠이 소수 한 자리 수라고 할 때, ㉠이 될 수 있는 소수는 모두 몇 개인가?</p><p>30.1 ÷ 1.4 &lt; ㉠ × 3.7 &lt; 24.05</p>",
      answer: "5개",
      solution: "<p>왼쪽 = 30.1 ÷ 1.4 = 21.5<br>21.5÷3.7 = 5.8… < ㉠, ㉠ < 24.05÷3.7 = 6.5<br>㉠ = 5.9, 6.1, 6.2, 6.3, 6.4 (5개)</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-19-original": {
      prompt: "<p>어떤 수에 3.8을 곱해야 할 것을 잘못하여 5.4를 곱했더니 19.44가 되었다. 잘못 계산했을 때의 값과 바르게 계산했을 때의 값의 차를 구하여라.</p>",
      answer: "5.76",
      solution: "<p>어떤 수 = 19.44 ÷ 5.4 = 3.6<br>바르게 계산한 값 = 3.6 × 3.8 = 13.68<br>차 = 19.44 − 13.68 = 5.76</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-20-original": {
      prompt: "<p>서로 다른 세 자연수 ㉮, ㉯, ㉰를 각각 0.31배 한 다음 올림하여 일의 자리까지 나타내면 모두 16이 된다. 세 자연수 ㉮, ㉯, ㉰의 합을 구하여라.</p>",
      answer: "150",
      solution: "<p>15 < 어떤 수×0.31 ≤ 16<br>15÷0.31 = 48.3… < 어떤 수, 어떤 수 ≤ 16÷0.31 = 51.6…<br>세 자연수 = 49, 50, 51<br>합 = 49+50+51 = 150</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-21-original": {
      prompt: "<p>길이가 31.6cm인 양초가 있다. 이 양초는 1분에 0.3cm씩 타들어 간다고 한다. 양초의 길이가 12.4cm가 되는 때는 불을 붙이고 몇 분이 지났을 때인가?</p>",
      answer: "64분",
      solution: "<p>탄 길이 = 31.6−12.4 = 19.2cm<br>걸린 시간 = 19.2÷0.3 = 64분</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-22-original": {
      prompt: "<p>54.6cm의 철사로 한 변의 길이가 1.95cm인 정사각형을 만들려고 한다. 정사각형은 모두 몇 개 만들 수 있는가?</p>",
      answer: "7개",
      solution: "<p>정사각형 한 개의 둘레 = 1.95×4 = 7.8cm<br>만들 수 있는 개수 = 54.6÷7.8 = 7개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-23-original": {
      prompt: "<p>형의 멀리뛰기 기록은 동생의 멀리뛰기 기록의 1.2배이고, 동생의 멀리뛰기 기록은 누나의 멀리뛰기 기록의 1.6배이다. 형의 멀리뛰기 기록이 1.8m일 때, 누나의 멀리뛰기 기록은 몇 m인가?</p>",
      answer: "0.9375m",
      solution: "<p>동생의 기록 = 1.8÷1.2 = 1.5m<br>누나의 기록 = 1.5÷1.6 = 0.9375m</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-24-original": {
      prompt: "<p>들이가 453.6L인 물통에 1분에 3.6L의 물이 들어오고, 1분에 0.45L씩 물이 빠져나가는 구멍이 있다. 물통에 물을 받기 시작하여 물이 가득 찰 때까지 걸리는 시간은 몇 시간 몇 분인가?</p>",
      answer: "2시간 24분",
      solution: "<p>1분에 늘어나는 물 = 3.6−0.45 = 3.15L<br>걸리는 시간 = 453.6÷3.15 = 144분<br>144분 = 120분+24분 = 2시간 24분</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-25-original": {
      prompt: "<p>길이가 116.64m인 직선 도로의 양쪽에 처음부터 끝까지 깃발을 세웠다. 도로의 한쪽은 4.86m 간격으로 세웠고, 다른 한쪽은 3.24m 간격으로 세웠다. 직선 도로의 양쪽에 세운 깃발은 모두 몇 개인가? (단, 깃발의 두께는 생각하지 않는다.)</p>",
      answer: "62개",
      solution: "<p>간격 수 = 116.64÷4.86 = 24, 한쪽 깃발 = 24+1 = 25개<br>간격 수 = 116.64÷3.24 = 36, 다른 쪽 깃발 = 36+1 = 37개<br>깃발 모두 = 25+37 = 62개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-26-original": {
      prompt: "<p>길이가 9.84m인 통나무를 0.82m씩 자르려고 한다. 모두 몇 번 잘라야 하는가?</p>",
      answer: "11번",
      solution: "<p>도막 수 = 9.84÷0.82 = 12도막<br>자른 횟수 = 12−1 = 11번</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-27-original": {
      prompt: "<p>가로가 6.2cm, 세로가 5.4cm인 직사각형이 있다. 이 직사각형의 가로를 0.155cm 줄이고, 세로를 1.8cm 늘여 새로운 직사각형을 만들었을 때, 새로 만든 직사각형의 넓이는 처음 직사각형의 넓이의 몇 배가 되는가?</p>",
      answer: "1.3배",
      solution: "<p>처음 넓이 = 6.2×5.4 = 33.48cm²<br>새 가로 = 6.2−0.155 = 6.045cm, 새 세로 = 5.4+1.8 = 7.2cm<br>새 넓이 = 6.045×7.2 = 43.524cm²<br>몇 배 = 43.524÷33.48 = 1.3배</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-37-original": {
      prompt: "<p>어떤 자전거는 바퀴가 한 바퀴 돌 때 144cm씩 가고, 페달을 한 번 돌릴 때마다 바퀴는 2.5바퀴씩 돈다고 한다. 이 자전거로 46.8m를 가려면 페달을 몇 번 돌려야 하는가?</p>",
      answer: "13번",
      solution: "<p>페달 한 번에 가는 거리 = 144×2.5 = 360cm<br>46.8m = 4680cm<br>페달 횟수 = 4680÷360 = 13번</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-38-original": {
      prompt: "<p>어느 여객기에 남자 승객 140명이 탑승했다. 그중 0.8은 한국인이고, 이 인원은 한국인 여자 승객의 0.7이다. 이 여객기에 탑승한 한국인은 모두 몇 명인가?</p>",
      answer: "272명",
      solution: "<p>한국인 남자 = 140×0.8 = 112명<br>한국인 여자 = 112÷0.7 = 160명<br>한국인 모두 = 112+160 = 272명</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-39-original": {
      prompt: "<p>정아는 어제까지 소설책을 전체의 0.25만큼 읽었고 오늘은 어제까지 읽고 남은 부분의 0.2만큼 읽었더니 156쪽이 남았다. 정아가 읽고 있는 소설책은 모두 몇 쪽인가?</p>",
      answer: "260쪽",
      solution: "<p>어제 읽고 남은 부분 = 1−0.25 = 0.75<br>오늘 읽은 뒤 남은 부분 = 0.75×(1−0.2) = 0.6<br>전체 쪽수 = 156÷0.6 = 260쪽</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-42-original": {
      prompt: "<p>몫을 반올림하여 소수 첫째 자리까지 구했을 때와 소수 둘째 자리까지 구했을 때의 차를 구하여라.</p><p>4.28 ÷ 1.9</p>",
      answer: "0.05",
      solution: "<p>4.28÷1.9 = 2.252…<br>소수 첫째 자리까지 = 2.3<br>소수 둘째 자리까지 = 2.25<br>차 = 2.3−2.25 = 0.05</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-45-original": {
      prompt: "<p>두 수 ㉮, ㉯가 있다. ㉮는 51 이상 61 이하인 수이고 ㉯는 2.97 이상 5.86 이하인 수이다. ㉮÷㉯의 몫 중 가장 큰 수를 반올림하여 소수 둘째 자리까지 나타내어라.</p>",
      answer: "20.54",
      solution: "<p>㉮ = 61, ㉯ = 2.97<br>가장 큰 몫 = 61÷2.97 = 20.538…<br>20.538… → 20.54</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-46-original": {
      prompt: "<p>[ ], &lt; &gt;의 규칙을 찾아 [15.84 ÷ 4.8] × &lt;14.04 ÷ 2.7&gt;을 계산하여라.</p><p>[1.32] = 2　[0.85] = 1　[12.96] = 13<br>&lt;1.32&gt; = 1　&lt;0.85&gt; = 0　&lt;12.96&gt; = 12</p>",
      answer: "20",
      solution: "<p>[ ] = 일의 자리까지 올림, < > = 일의 자리까지 버림<br>15.84÷4.8 = 3.3 → [3.3] = 4<br>14.04÷2.7 = 5.2 → <5.2> = 5<br>4×5 = 20</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-47-original": {
      prompt: "<p>다음 나눗셈의 몫을 반올림하여 소수 둘째 자리까지 나타내면 0.61이다. 1부터 9까지의 숫자 중에서 □ 안에 들어갈 수 있는 숫자를 구하여라.</p><p>2.52□3 ÷ 4.1</p>",
      answer: "1",
      solution: "<p>0.605 이상 0.615 미만<br>0.605×4.1 = 2.4805, 0.615×4.1 = 2.5215, 2.4805 ≤ 2.52□3 < 2.5215<br>2.5213 → 알맞다, 2.5223 → 2.5215보다 커서 안 된다<br>□ = 1</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-48-original": {
      prompt: "<p>어떤 수를 3.8로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 0.7이 된다고 한다. 어떤 수 중에서 가장 작은 수를 구하여라.</p>",
      answer: "2.47",
      solution: "<p>0.65 이상 0.75 미만<br>가장 작은 어떤 수 = 0.65×3.8 = 2.47</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-49-original": {
      prompt: "<p>어떤 수를 1.9로 나눈 몫을 반올림하여 일의 자리까지 나타내면 10이다. 어떤 수가 소수 한 자리 수일 때 어떤 수는 모두 몇 개인가?</p>",
      answer: "18개",
      solution: "<p>9.5 이상 10.5 미만<br>9.5×1.9 = 18.05 ≤ 어떤 수, 어떤 수 < 10.5×1.9 = 19.95<br>18.1~18.9 → 9개, 19.1~19.9 → 9개<br>어떤 수 = 9+9 = 18개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-51-original": {
      prompt: "<p>78.25를 어떤 소수 두 자리 수로 나눈 몫을 반올림하여 소수 첫째 자리까지 구하면 18.3이다. 어떤 소수 두 자리 수를 모두 더한 값을 구하여라.</p>",
      answer: "8.55",
      solution: "<p>18.25 이상 18.35 미만<br>78.25÷18.35 = 4.26… < 어떤 수, 어떤 수 ≤ 78.25÷18.25 = 4.28…<br>어떤 수 = 4.27, 4.28<br>합 = 4.27+4.28 = 8.55</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-52-original": {
      prompt: "<p>합이 20.76, 차가 7.92인 두 수가 있다. 이 두 수 중에서 큰 수를 작은 수로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내어라.</p>",
      answer: "2.2",
      solution: "<p>큰 수 = (20.76+7.92)÷2 = 14.34<br>작은 수 = 20.76−14.34 = 6.42<br>14.34÷6.42 = 2.23… → 2.2</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-53-original": {
      prompt: "<p>러시아의 이신바예바 선수가 세운 여자 장대높이뛰기 세계신기록은 5m 6cm이고, 이신바예바 선수의 키는 1m 74cm이다. 이신바예바 선수의 기록은 자신의 키의 약 몇 배인지 반올림하여 소수 둘째 자리까지 구하여라.</p>",
      answer: "2.91배",
      solution: "<p>기록 = 5m 6cm = 506cm, 키 = 1m 74cm = 174cm<br>506÷174 = 2.908…<br>2.908… → 2.91배</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-54-original": {
      prompt: "<p>노란색 페인트 32.36L와 빨간색 페인트 23.44L를 섞어서 주황색 페인트를 만들었다. 이 페인트를 한 통에 1.8L씩 담아서 5000원씩 받고 모두 팔았다면 페인트를 팔아 벌 수 있는 금액은 얼마인가?</p>",
      answer: "155000원",
      solution: "<p>주황색 페인트 = 32.36+23.44 = 55.8L<br>통 수 = 55.8÷1.8 = 31통<br>금액 = 5000×31 = 155000원</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-55-original": {
      prompt: "<p>둘레가 74.8cm인 직사각형의 가로가 세로보다 5cm 더 길다고 한다. 이 직사각형의 가로는 세로의 몇 배인지 반올림하여 소수 둘째 자리까지 나타내어라.</p>",
      answer: "1.31배",
      solution: "<p>가로+세로 = 74.8÷2 = 37.4cm<br>세로 = (37.4−5)÷2 = 16.2cm, 가로 = 16.2+5 = 21.2cm<br>21.2÷16.2 = 1.308… → 1.31배</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-57-original": {
      prompt: "<p>20g짜리 금괴를 녹여 한 개의 무게가 3.75g인 금반지를 만들었다. 금반지 1개를 만들 때마다 0.02g의 금이 사라진다고 할 때, 만들 수 있는 금반지는 모두 몇 개인가?</p>",
      answer: "5개",
      solution: "<p>한 개에 드는 금 = 3.75+0.02 = 3.77g<br>20÷3.77 = 5.3…<br>만들 수 있는 반지 = 5개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-58-original": {
      prompt: "<p>넓이가 72.4cm²인 직사각형 모양의 종이가 있다. 세로가 9.7cm일 때 가로는 약 몇 cm인지 반올림하여 소수 둘째 자리까지 나타내어라.</p>",
      answer: "7.46cm",
      solution: "<p>가로 = 72.4÷9.7 = 7.463…<br>7.463… → 7.46cm</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-59-original": {
      prompt: "<p>대수는 한 번에 45.25kg의 쌀을 옮길 수 있다. 논에 있는 쌀 345.75kg을 대수네 집에 있는 창고로 모두 옮기려고 한다. 최소한 몇 번을 옮겨야 하는가?</p>",
      answer: "8번",
      solution: "<p>345.75÷45.25 = 7.64…<br>7번 옮기고 남은 쌀을 1번 더 옮겨요, 옮겨야 하는 횟수 = 7+1 = 8번</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-60-original": {
      prompt: "<p>밀가루 2t을 20kg들이 85자루에 담고 남은 밀가루는 9.5kg까지 넣을 수 있는 봉투에 똑같이 담으려고 한다. 봉투를 가장 적게 사용했을 때 한 봉투에는 몇 kg의 밀가루를 담아야 하겠는가?</p>",
      answer: "9.375kg",
      solution: "<p>자루에 담은 양 = 20×85 = 1700kg<br>남은 밀가루 = 2000−1700 = 300kg<br>300÷9.5 = 31.5…, 봉투 수 = 32개<br>한 봉투 = 300÷32 = 9.375kg</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-61-original": {
      prompt: "<p>지나갈 수 있는 최대 무게가 16t인 다리가 있다. 무게가 2.5t인 트럭이 이 다리를 지나가려면 트럭에는 한 개의 무게가 0.12t인 상자를 몇 개까지 실을 수 있는가?</p>",
      answer: "112개",
      solution: "<p>실을 수 있는 무게 = 16−2.5 = 13.5t<br>13.5÷0.12 = 112.5<br>실을 수 있는 상자 = 112개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-63-original": {
      prompt: "<p>어느 가게에서 사탕 한 개를 만드는 데 설탕은 26.7g과 물엿은 11.4g이 필요하다. 이 가게에서 설탕 520.8g을 사용하여 가능한 많은 사탕을 만든다고 할 때, 필요한 물엿의 양은 몇 g인가?</p>",
      answer: "216.6g",
      solution: "<p>520.8÷26.7 = 19.5…, 만들 수 있는 사탕 = 19개<br>물엿 = 11.4×19 = 216.6g</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-64-original": {
      prompt: "<p>어느 빵집에서 크림빵 한 개를 만드는 데 밀가루 35.2g과 크림 46.5g이 필요하다. 현재 이 빵집에는 크림 909.7g과 밀가루 1255.5g이 남아 있다. 남은 재료로 만들 수 있는 크림빵은 최대 몇 개인가?</p>",
      answer: "19개",
      solution: "<p>1255.5÷35.2 = 35.6…, 밀가루로 = 35개<br>909.7÷46.5 = 19.5…, 크림으로 = 19개<br>만들 수 있는 크림빵 = 19개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-67-original": {
      prompt: "<p>나눗셈의 몫을 지영이는 자연수 부분까지 구했고, 희수는 소수 첫째 자리까지 구했다. 지영이와 희수가 구한 나머지의 차는 얼마인가?</p><p>6.84 ÷ 1.6</p>",
      answer: "0.32",
      solution: "<p>6.84÷1.6 = 4…0.44, (1.6×4 = 6.4, 6.84−6.4 = 0.44)<br>6.84÷1.6 = 4.2…0.12, (1.6×4.2 = 6.72, 6.84−6.72 = 0.12)<br>차 = 0.44−0.12 = 0.32</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-69-original": {
      prompt: "<p>어떤 수를 2.9로 나누어 몫을 자연수 부분까지 구하면 몫은 5고 나머지는 2.8이다. 어떤 수를 4.2로 나누어 몫을 자연수 부분까지 구하면 나머지는 얼마인가?</p>",
      answer: "0.5",
      solution: "<p>어떤 수 = 2.9×5+2.8 = 17.3<br>17.3÷4.2 = 4…0.5, (4.2×4 = 16.8)<br>나머지 = 17.3−16.8 = 0.5</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-70-original": {
      prompt: "<p>어떤 수를 4.6으로 나눈 몫은 7.38이고 나머지는 0.042이다. 어떤 수를 7.8로 나눈 몫을 반올림하여 소수 둘째 자리까지 구하여라.</p>",
      answer: "4.36",
      solution: "<p>어떤 수 = 4.6×7.38+0.042, 4.6×7.38 = 33.948<br>어떤 수 = 33.948+0.042 = 33.99<br>33.99÷7.8 = 4.357… → 4.36</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-72-original": {
      prompt: "<p>4.83kg의 설탕이 있다. 한 명에게 0.52kg씩 나누어 주고 남는 설탕은 맨 마지막 사람에게 더 주기로 했다. 맨 마지막 사람이 받는 설탕은 몇 kg인가?</p>",
      answer: "0.67kg",
      solution: "<p>4.83÷0.52 = 9…0.15, (0.52×9 = 4.68, 4.83−4.68 = 0.15)<br>마지막 사람 = 0.52+0.15 = 0.67kg</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-81-original": {
      prompt: "<p>어느 과수원의 넓이는 293.6m²이고, 가격은 2억 2020만 원이다. 이 과수원 1m²의 가격은 얼마인가?</p>",
      answer: "75만 원",
      solution: "<p>2억 2020만 원 = 22020만 원<br>1m²의 가격 = 22020만÷293.6 = 75만 원</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-83-original": {
      prompt: "<p>굵기가 일정한 철근 8.5m의 무게가 63.75kg이다. 이 철근 3m는 몇 kg인가?</p>",
      answer: "22.5kg",
      solution: "<p>1m의 무게 = 63.75÷8.5 = 7.5kg<br>3m의 무게 = 7.5×3 = 22.5kg</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-84-original": {
      prompt: "<p>보라네 가족은 자동차를 타고 집에서 187.96km 떨어진 캠핑장으로 여행을 가려고 한다. 보라네 자동차가 48분 동안 62km를 가는 빠르기로 보라네 집에서 출발하여 2시간 6분 동안 갔을 때 캠핑장까지 남은 거리는 몇 km인가?</p>",
      answer: "25.21km",
      solution: "<p>2시간 6분 = 126분<br>1분에 가는 거리 = 62÷48 = 1.291…km, 126분 동안 = 62×126÷48 = 162.75km<br>남은 거리 = 187.96−162.75 = 25.21km</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-85-original": {
      prompt: "<p>1시간 12분 동안 273.6km를 가는 고속철도가 오전 8시에 출발하여 일정한 빠르기로 475km를 쉬지 않고 달려 도착한 시각은 오전 몇 시 몇 분인가?</p>",
      answer: "오전 10시 5분",
      solution: "<p>1시간 12분 = 1.2시간, 1시간에 가는 거리 = 273.6÷1.2 = 228km<br>475÷228 = 2…19 → 2시간과 19/228시간, 19km를 가는 시간 = 19÷228×60 = 5분<br>8시+2시간 5분 = 오전 10시 5분</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-86-original": {
      prompt: "<p>23.02L의 휘발유로 460.4km를 달리는 자동차가 있다. 이 자동차에 휘발유가 2.5L가 들어 있다면 65km를 달리려면 몇 L의 휘발유가 더 필요한가?</p>",
      answer: "0.75L",
      solution: "<p>1L로 가는 거리 = 460.4÷23.02 = 20km<br>2.5L로 가는 거리 = 20×2.5 = 50km<br>더 달릴 거리 = 65−50 = 15km<br>더 필요한 휘발유 = 15÷20 = 0.75L</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-87-original": {
      prompt: "<p>가로가 3.2m, 세로가 2.8m인 직사각형 모양의 벽을 칠하는데 5.6L의 페인트가 필요하다. 같은 방법으로 넓이가 244m²인 벽을 모두 칠하는 데에는 22L가 들어있는 페인트가 적어도 몇 통 필요한가?</p>",
      answer: "7통",
      solution: "<p>벽의 넓이 = 3.2×2.8 = 8.96m²<br>1m²에 드는 페인트 = 5.6÷8.96 = 0.625L<br>필요한 페인트 = 0.625×244 = 152.5L<br>152.5÷22 = 6.9…, 필요한 통 수 = 7통</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-89-original": {
      prompt: "<p>길이가 76m인 기차가 길이가 81.2m인 다리를 완전히 지나가는 데 12초가 걸렸다. 이 기차가 같은 빠르기로 길이가 700m인 터널을 완전히 통과하는 데 약 몇 초가 걸리겠는가? 반올림하여 소수 둘째 자리까지 구하여라.</p>",
      answer: "59.24초",
      solution: "<p>달린 거리 = 76+81.2 = 157.2m<br>1초에 가는 거리 = 157.2÷12 = 13.1m<br>달리는 거리 = 700+76 = 776m<br>776÷13.1 = 59.236… → 59.24초</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-90-original": {
      prompt: "<p>휘발유 1.5L로 15.9km를 갈 수 있는 자동차가 있다. 휘발유 1L가 2100원이라면, 이 자동차로 530km를 가는 데 필요한 휘발유의 값은 얼마인가?</p>",
      answer: "105000원",
      solution: "<p>1L로 가는 거리 = 15.9÷1.5 = 10.6km<br>필요한 휘발유 = 530÷10.6 = 50L<br>휘발유의 값 = 2100×50 = 105000원</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-91-original": {
      prompt: "<p>3분 30초 동안 65.8L의 물이 나오는 ㉮ 수도와 4분 15초 동안 73.95L의 물이 나오는 ㉯ 수도가 있다. ㉮ 수도와 ㉯ 수도에서 1분 동안 나오는 물의 양이 각각 일정할 때, 두 수도를 동시에 틀어서 235.3L의 물을 받으려면 몇 분 몇 초가 걸리겠는가?</p>",
      answer: "6분 30초",
      solution: "<p>3분 30초 = 3.5분, ㉮ 1분 = 65.8÷3.5 = 18.8L<br>4분 15초 = 4.25분, ㉯ 1분 = 73.95÷4.25 = 17.4L<br>함께 1분 = 18.8+17.4 = 36.2L<br>235.3÷36.2 = 6.5분 = 6분 30초</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-92-original": {
      prompt: "<p>물이 6분에 10.52L씩 나오는 수도꼭지가 있다. 물이 조금 담겨 있는 욕조에 이 수도꼭지를 이용하여 1시간 동안 물을 채웠더니, 욕조에 있는 물의 양은 처음에 있던 물의 양의 3.63배가 되었다. 욕조에 처음에 있던 물의 양은 몇 L인가?</p>",
      answer: "40L",
      solution: "<p>1시간 = 60분 = 6분×10, 채운 물 = 10.52×10 = 105.2L<br>늘어난 양 = 처음의 3.63−1 = 2.63배<br>처음 물의 양 = 105.2÷2.63 = 40L</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-93-original": {
      prompt: "<p>어떤 버스가 287.64km를 달리는 데 3시간 24분이 걸렸다. 이 버스는 1km를 달리는 데 0.24L의 경유가 필요하다. 이 버스가 50.76L의 경유를 사용하였다면, 몇 시간 동안 달린 셈인가?</p>",
      answer: "2.5시간",
      solution: "<p>3시간 24분 = 3.4시간, 1시간에 달리는 거리 = 287.64÷3.4 = 84.6km<br>달린 거리 = 50.76÷0.24 = 211.5km<br>달린 시간 = 211.5÷84.6 = 2.5시간</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-94-original": {
      prompt: "<p>8L의 주스가 들어있는 병의 무게는 15.9kg이다. 이 병에서 2.5L의 주스를 마시고 무게를 재어 보니 12.9kg이었다. 빈 병만의 무게는 몇 kg인가?</p>",
      answer: "6.3kg",
      solution: "<p>2.5L의 무게 = 15.9−12.9 = 3kg<br>1L의 무게 = 3÷2.5 = 1.2kg<br>8L의 무게 = 1.2×8 = 9.6kg<br>빈 병 = 15.9−9.6 = 6.3kg</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-95-original": {
      prompt: "<p>길이가 25.4cm인 양초가 있다. 이 양초에 불을 붙여 0.24cm가 타는 데 30분이 걸렸다면, 양초의 길이가 8.6cm가 되는 때는 처음 불을 붙이고 나서 몇 시간 후인가?</p>",
      answer: "35시간 후",
      solution: "<p>탄 길이 = 25.4−8.6 = 16.8cm<br>16.8÷0.24 = 70번<br>걸린 시간 = 30×70 = 2100분<br>2100분 = 2100÷60 = 35시간</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-96-original": {
      prompt: "<p>감 세 개의 무게는 51.81g이고, 귤 네 개의 무게는 66.68g이다. 같은 개수의 감과 귤을 무게가 같은 바구니에 담아 무게를 재었더니 43.2g의 차이가 생겼을 때, 한 바구니에 담았던 과일의 개수를 구하여라.</p>",
      answer: "72개",
      solution: "<p>감 한 개 = 51.81÷3 = 17.27g<br>귤 한 개 = 66.68÷4 = 16.67g<br>한 개당 차 = 17.27−16.67 = 0.6g<br>과일의 개수 = 43.2÷0.6 = 72개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-100-original": {
      prompt: "<p>준호가 가진 용돈은 형이 가진 용돈의 0.75배이고, 누나가 가진 용돈은 형이 가진 용돈의 1.6배이다. 세 사람이 가진 용돈의 합이 16750원일 때, 형이 가진 용돈은 얼마인지 구하여라.</p>",
      answer: "5000원",
      solution: "<p>준호 0.75, 형 1, 누나 1.6, 세 사람의 합 = 0.75+1+1.6 = 3.35배<br>형의 용돈 = 16750÷3.35 = 5000원</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-101-original": {
      prompt: "<p>수진이의 몸무게는 연주의 몸무게의 80%이고, 연주의 몸무게는 민호의 몸무게의 70%이다. 수진이와 연주의 몸무게의 합이 69.3kg일 때, 민호의 몸무게는 몇 kg인가?</p>",
      answer: "55kg",
      solution: "<p>연주 = 민호×0.7 = 0.7<br>수진 = 연주×0.8 = 0.7×0.8 = 0.56<br>수진+연주 = 0.56+0.7 = 1.26배<br>민호의 몸무게 = 69.3÷1.26 = 55kg</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-103-original": {
      prompt: "<p>어느 학교의 작년 6학년 학생은 385명이고, 남학생 수는 여학생 수의 1.2배였다. 작년보다 올해 남학생 수는 0.3배만큼 줄었고, 여학생 수는 0.4배만큼 늘었다고 한다. 올해 6학년 전체 학생 수는 몇 명인가?</p>",
      answer: "392명",
      solution: "<p>여학생 1, 남학생 1.2 → 합 2.2배, 작년 여학생 = 385÷2.2 = 175명<br>작년 남학생 = 385−175 = 210명<br>올해 남학생 = 210×(1−0.3) = 147명, 올해 여학생 = 175×(1+0.4) = 245명<br>올해 전체 = 147+245 = 392명</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-104-original": {
      prompt: "<p>어떤 가방을 원가의 0.25만큼 이익을 붙여 정가를 매겼다. 이 가방을 정가의 0.1만큼 할인하여 팔았을 때의 이익금이 1500원이라면 이 가방의 원가는 얼마인가?</p>",
      answer: "12000원",
      solution: "<p>정가 = 1+0.25 = 1.25<br>판매 가격 = 1.25×(1−0.1) = 1.125<br>이익 = 1.125−1 = 0.125<br>원가 = 1500÷0.125 = 12000원</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-13-original": {
      prompt: "<p>수 카드 7, 0, 6, 2, 8을 한 번씩만 사용하여 몫이 가장 크게 되도록 (소수 두 자리 수)÷(소수 한 자리 수)의 나눗셈식을 만들었을 때, 그 몫을 구하여라.</p>",
      answer: "43.8",
      solution: "<p>나누는 수 = 0.2 (카드 0, 2)<br>나누어지는 수 = 8.76<br>몫 = 8.76÷0.2 = 87.6÷2 = 43.8</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-18-original": {
      prompt: "<p>다음 나눗셈식에서 자리 숫자 ㉠이 같은 수일 때, ㉠은 얼마인가?</p><p>2㉠.4 ÷ 0.3 = ㉠8</p>",
      answer: "9",
      solution: "<p>2㉠.4÷0.3 = 2㉠4÷3 = ㉠8<br>㉠8 × 3 = 2㉠4<br>십의 자리 = ㉠×3+2 = 20+㉠, ㉠ = 9<br>98×3 = 294 → 29.4÷0.3 = 98</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-50-original": {
      prompt: "<p>23.5÷㉠의 몫을 버림하여 소수 첫째 자리까지 나타내면 3.1이 된다. ㉠이 소수 두 자리 수라고 할 때, ㉠이 될 수 있는 수는 모두 몇 개인가?</p>",
      answer: "22개",
      solution: "<p>몫 = 3.1 이상 3.2 미만<br>23.5÷3.2 = 7.34…, 23.5÷3.1 = 7.58…<br>7.35, 7.36, …, 7.58 → 58−35+1 = 24개<br>㉠이 될 수 있는 수 = 24−2 = 22개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-65-original": {
      prompt: "<p>나눗셈의 몫을 소수 첫째 자리까지 구했을 때, 나머지가 큰 것부터 차례로 기호를 써라.</p><p>㉠ 46.2 ÷ 1.56　㉡ 66.01 ÷ 3.3<br>㉢ 100.4 ÷ 28.1　㉣ 73 ÷ 12.9</p>",
      answer: "㉢ → ㉣ → ㉠ → ㉡",
      solution: "<p>㉠의 몫 = 29.6, ㉠의 나머지 = 46.2−1.56×29.6 = 0.024<br>㉡의 몫 = 20.0, ㉡의 나머지 = 66.01−3.3×20 = 0.01<br>㉢의 몫 = 3.5, ㉢의 나머지 = 100.4−28.1×3.5 = 2.05<br>㉣의 몫 = 5.6, ㉣의 나머지 = 73−12.9×5.6 = 0.76<br>2.05 > 0.76 > 0.024 > 0.01, 큰 것부터 = ㉢, ㉣, ㉠, ㉡</p>",
      resultContract: "ordered-set"
    },
    "6-2s-u2-practice-68-original": {
      prompt: "<p>27.031을 어떤 수로 나누어 몫을 소수 둘째 자리까지 구하였더니 몫이 10.39이고 나머지가 0.017이었다. 어떤 수는 얼마인가?</p>",
      answer: "2.6",
      solution: "<p>어떤 수로 나누어떨어지는 수 = 27.031−0.017 = 27.014<br>어떤 수 = 27.014÷10.39<br>어떤 수 = 27014÷10390 = 2.6</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-73-original": {
      prompt: "<p>다음 나눗셈에서 나누어지는 수에 얼마를 더하여 몫을 소수 둘째 자리에서 나누어떨어지게 하려고 한다. 더해야 하는 가장 작은 수를 구하여라.</p><p>16.32 ÷ 7.6</p>",
      answer: "0.02",
      solution: "<p>16.32÷7.6 = 2.147…<br>새 몫 = 2.15<br>새 나누어지는 수 = 7.6×2.15 = 16.34<br>더할 수 = 16.34−16.32 = 0.02</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-74-original": {
      prompt: "<p>26.32÷3.6의 몫이 소수 첫째 자리에서 나누어떨어지도록 나누어지는 수에서 가능한 작은 수를 빼려고 한다. 얼마를 빼야 하는가?</p>",
      answer: "0.04",
      solution: "<p>26.32÷3.6 = 7.31…<br>새 몫 = 7.3<br>새 나누어지는 수 = 3.6×7.3 = 26.28<br>뺄 수 = 26.32−26.28 = 0.04</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-75-original": {
      prompt: "<p>수 카드 2, 3, 4, 7, 8, 9를 모두 사용하여 몫이 가장 큰 수가 되도록 (소수 세 자리 수)÷(소수 한 자리 수)의 나눗셈식을 만들었을 때, 이 나눗셈식의 몫을 소수 둘째 자리까지 구하였을 때의 나머지를 구하여라.</p>",
      answer: "0.007",
      solution: "<p>나누는 수 = 2.3 (카드 2, 3)<br>나누어지는 수 = 9.874 (카드 9, 8, 7, 4)<br>몫 = 9.874÷2.3 = 4.29<br>나머지 = 9.874−2.3×4.29 = 9.874−9.867 = 0.007</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-76-original": {
      prompt: "<p>48.2를 어떤 수로 나누어야 할 것을 잘못하여 어떤 수를 4.82로 나누어 몫을 자연수 부분까지 구했더니 몫이 2가 되고 나머지가 2.86이 되었다. 바르게 계산하였을 때의 몫을 구하여라.</p>",
      answer: "3.856",
      solution: "<p>어떤 수 = 4.82×2+2.86 = 9.64+2.86 = 12.5<br>바른 몫 = 48.2÷12.5 = 3.856</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-77-original": {
      prompt: "<p>어떤 수를 4.9로 나누어야 할 것을 잘못하여 9.4로 나누어 몫을 자연수 부분까지 구하였더니 몫이 7이고, 나머지가 0.2였다. 바르게 계산하였을 때의 몫을 반올림하여 소수 첫째 자리까지 나타내어라.</p>",
      answer: "13.5",
      solution: "<p>어떤 수 = 9.4×7+0.2 = 65.8+0.2 = 66<br>바른 몫 = 66÷4.9 = 13.46…<br>반올림 = 13.5</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-78-original": {
      prompt: "<p>어떤 수를 2.4로 나누어 몫을 소수 첫째 자리까지 구했을 때 몫의 자연수 부분은 3이고, 나머지는 0.04였다. 어떤 수 중 가장 큰 수를 구하여라.</p>",
      answer: "9.4",
      solution: "<p>가장 큰 몫 = 3.9<br>어떤 수 = 2.4×3.9+0.04 = 9.36+0.04 = 9.4</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-97-original": {
      prompt: "<p>승민이네 밭에 배추와 무를 심었다. 밭 전체의 0.28에는 배추를 심고 나머지의 0.55에는 무를 심었다. 아무것도 심지 않은 밭의 넓이가 2.43m²라면 배추를 심은 넓이는 얼마인가?</p>",
      answer: "2.1m²",
      solution: "<p>배추 심고 남은 밭 = 1−0.28 = 0.72<br>안 심은 밭 = 0.72×(1−0.55) = 0.72×0.45 = 0.324<br>밭 전체 = 2.43÷0.324 = 7.5m²<br>배추 넓이 = 7.5×0.28 = 2.1m²</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-105-original": {
      prompt: "<p>형과 동생이 가진 돈을 합하면 5000원이다. 형은 500원을 사용하고, 동생은 600원을 사용하고 난 후, 형이 가진 돈은 동생이 가진 돈의 1.6배가 되었다. 처음에 형은 동생보다 얼마나 더 가지고 있었는가?</p>",
      answer: "800원",
      solution: "<p>처음 형 = 5000−□<br>형 = 5000−□−500 = 4500−□, 동생 = □−600<br>4500−□ = (□−600)×1.6 = □×1.6−960<br>5460 = □×2.6, 처음 동생 = 5460÷2.6 = 2100원<br>처음 형 = 5000−2100 = 2900원, 차 = 2900−2100 = 800원</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-106-original": {
      prompt: "<p>떨어뜨린 높이의 0.8만큼 튀어 오르는 공 ㉮와 떨어뜨린 높이의 0.6만큼 튀어 오르는 공 ㉯가 있다. 공 ㉮와 ㉯를 같은 높이에서 동시에 떨어뜨렸더니 두 번째로 튀어 오른 공의 높이의 차가 1.75m였다. 처음 두 공을 떨어뜨린 높이를 구하여라.</p>",
      answer: "6.25m",
      solution: "<p>㉮의 두 번째 높이 = □×0.8×0.8 = □×0.64<br>㉯의 두 번째 높이 = □×0.6×0.6 = □×0.36<br>□×0.64−□×0.36 = □×0.28 = 1.75<br>처음 높이 = 1.75÷0.28 = 6.25m</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-107-original": {
      prompt: "<p>떨어뜨린 높이의 0.4만큼 튀어 오르는 공이 있다. 세 번째로 튀어 오른 공의 높이가 1.44m였다면 세 번째 튀어 오를 때까지 공이 움직인 거리는 몇 m인가?</p>",
      answer: "49.14m",
      solution: "<p>□×0.4×0.4×0.4 = □×0.064 = 1.44, 처음 높이 = 1.44÷0.064 = 22.5m<br>첫 번째 = 22.5×0.4 = 9m, 두 번째 = 9×0.4 = 3.6m, 세 번째 = 1.44m<br>거리 = 22.5+(9+9)+(3.6+3.6)+1.44 = 49.14m</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-108-original": {
      prompt: "<p>똑같은 크기의 정사각형 5개와 똑같은 크기의 정삼각형 3개가 있다. 정사각형 한 개의 둘레는 정삼각형 한 개의 둘레의 1.2배이고 모든 도형의 둘레의 합은 229.5cm이다. 이때 정사각형 한 변의 길이는 정삼각형 한 변의 길이의 몇 배인가?</p>",
      answer: "0.9배",
      solution: "<p>□×3+□×1.2×5 = □×9 = 229.5<br>삼각형 한 개의 둘레 = 229.5÷9 = 25.5cm<br>삼각형 한 변 = 25.5÷3 = 8.5cm, 정사각형 둘레 = 25.5×1.2 = 30.6cm, 정사각형 한 변 = 30.6÷4 = 7.65cm<br>7.65÷8.5 = 0.9배</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-109-original": {
      prompt: "<p>공기 중에서 기온이 0℃일 때 소리는 1초에 331.5m를 이동하고 온도가 1℃씩 높아지면 1초에 0.61m씩 더 많이 이동한다. 공기 중에서 소리가 4초 동안 이동한 거리가 1384.56m라면 기온은 몇 ℃인가?</p>",
      answer: "24℃",
      solution: "<p>1초 이동 거리 = 1384.56÷4 = 346.14m<br>더 이동한 거리 = 346.14−331.5 = 14.64m<br>기온 = 14.64÷0.61 = 24℃</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-110-original": {
      prompt: "<p>정원이네는 밭을 가지고 있다. 이 밭의 0.55보다 23.7m² 더 많게 콩을 심고 나머지의 0.65보다 1.2m² 적게 팥을 심었다. 아무것도 심지 않은 밭의 넓이가 186m²일 때, 콩을 심은 밭의 넓이는 몇 m²인가?</p>",
      answer: "698m²",
      solution: "<p>팥 = A×0.65−1.2, 안 심은 밭 = A−(A×0.65−1.2) = A×0.35+1.2 = 186<br>A×0.35 = 184.8, A = 184.8÷0.35 = 528m²<br>밭×0.45−23.7 = 528, 밭 전체 = (528+23.7)÷0.45 = 1226m²<br>콩 = 1226×0.55+23.7 = 674.3+23.7 = 698m²</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-111-original": {
      prompt: "<p>들이의 0.3만큼 물이 들어있는 물통이 있다. 이 물통에 비어 있는 부분의 7분의 4만큼 물을 채운 후 3.2L의 물을 더 넣었더니 아직 물이 채워지지 않은 부분이 전체의 0.1이 되었다. 이 물통의 들이는 몇 L인가?</p>",
      answer: "16L",
      solution: "<p>처음 빈 부분 = □×(1−0.3) = □×0.7<br>채운 물 = □×0.7×4/7 = □×0.4<br>들어 있는 물 = □×0.3+□×0.4+3.2, 빈 부분 = □×0.1<br>□×0.7+3.2 = □×0.9, 3.2 = □×0.2, 들이 = 3.2÷0.2 = 16L</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-113-original": {
      prompt: "<p>A 수도에서는 3분 9초 동안 77.49L의 물이 나오고 B 수도에서는 5분 24초 동안 159.3L의 물이 나온다. 들이가 1495.71L인 물탱크에 물을 가득 채우기 위해 A 수도를 10분 동안 틀다가 B 수도를 중간에 함께 틀어서 물을 가득 채웠다. B 수도를 튼 시간은 몇 분 몇 초인지 구하여라.</p>",
      answer: "23분 6초",
      solution: "<p>A 1분 = 77.49÷3.15 = 24.6L<br>B 1분 = 159.3÷5.4 = 29.5L<br>A만 10분 = 24.6×10 = 246L, 남은 물 = 1495.71−246 = 1249.71L<br>함께 1분 = 24.6+29.5 = 54.1L, 함께 튼 시간 = 1249.71÷54.1 = 23.1분<br>23.1분 = 23분 6초</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-114-original": {
      prompt: "<p>세 막대가 있다. 두 개씩 짝을 지은 막대 길이의 평균이 각각 148.6cm, 147.5cm, 141.6cm이다. 가장 긴 막대는 가장 짧은 막대의 길이의 몇 배가 되는지 반올림하여 소수 첫째 자리까지 나타내어라.</p>",
      answer: "1.1배",
      solution: "<p>세 쌍의 합 = 297.2, 295, 283.2<br>세 막대의 합 = (297.2+295+283.2)÷2 = 437.7cm<br>가장 긴 막대 = 437.7−283.2 = 154.5cm<br>가장 짧은 막대 = 437.7−297.2 = 140.5cm<br>154.5÷140.5 = 1.099…, 반올림 = 1.1배</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-14-original": {
      prompt: "<p>수 카드 8, 1, 4, 5, 7을 한 번씩 모두 사용하여 다음과 같은 나눗셈을 만들려고 한다. 몫이 가장 작을 때의 몫을 구하여라.</p><p><span style=\"display:inline-block;font-size:1.15em;margin:4px 0\">□.□□)<span style=\"border-top:1.5px solid currentColor;padding:0 3px\">0.□□</span></span></p>",
      answer: "0.016",
      solution: "<p>나누는 수 □.□□ = 8.75 (카드 8, 7, 5)<br>나누어지는 수 0.□□ = 0.14<br>몫 = 0.14÷8.75 = 14÷875 = 0.016</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-115-original": {
      prompt: "<p>선주와 민준이의 몸무게의 합은 95.6kg, 민준이와 진형이의 몸무게의 합은 84.8kg, 진형이와 선주의 몸무게의 합은 75.4kg이다. 민준이의 몸무게는 선주의 몸무게의 약 몇 배인지 반올림하여 소수 둘째 자리까지 나타내어라.</p>",
      answer: "1.22배",
      solution: "<p>95.6+84.8+75.4 = 255.8, 세 사람의 합 = 255.8÷2 = 127.9kg<br>민준 = 127.9−75.4 = 52.5kg<br>선주 = 127.9−84.8 = 43.1kg<br>52.5÷43.1 = 1.218…, 반올림 = 1.22배</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-116-original": {
      prompt: "<p>조한이네 집과 영철이네 집 사이의 거리는 18km이다. 오전 10시 정각에 조한이가 영철이네 집 쪽으로 10분에 1.2km의 빠르기로 걸어가고, 영철이는 조한이가 출발한 지 20분 뒤에 10분에 0.75km의 빠르기로 조한이네 집 쪽으로 쉬지 않고 걸었다면 두 사람이 만나게 되는 시각은 오전 몇 시 몇 분인가?</p>",
      answer: "오전 11시 40분",
      solution: "<p>조한 = 1.2÷10 = 0.12km, 영철 = 0.75÷10 = 0.075km<br>20분 동안 간 거리 = 0.12×20 = 2.4km, 남은 거리 = 18−2.4 = 15.6km<br>1분에 가까워지는 거리 = 0.12+0.075 = 0.195km<br>만날 때까지 = 15.6÷0.195 = 80분<br>20+80 = 100분 = 1시간 40분, 만나는 시각 = 오전 11시 40분</p>",
      resultContract: "date-time"
    },
    "6-2s-u2-practice-118-original": {
      prompt: "<p>다음은 소희네 집에 있는 나무들의 높이에 대한 설명이다. 은행나무의 높이는 몇 m인가?</p><p>• 소희네 집에 있는 나무들 중 소나무, 감나무, 벚나무, 은행나무의 높이의 합은 9.91m이다.<br>• 소나무의 높이는 감나무의 높이의 2.4배이다.<br>• 감나무의 높이는 벚나무의 높이의 1.6배보다 0.14m 더 높다.<br>• 소나무의 높이는 3.6m이다.</p>",
      answer: "3.96m",
      solution: "<p>감나무 = 3.6÷2.4 = 1.5m<br>벚나무×1.6 = 1.5−0.14 = 1.36m, 벚나무 = 1.36÷1.6 = 0.85m<br>세 나무의 합 = 3.6+1.5+0.85 = 5.95m<br>은행나무 = 9.91−5.95 = 3.96m</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-119-original": {
      prompt: "<p>그림과 같이 길이가 같은 3개의 막대로 A, B, C 세 곳에서 연못의 깊이를 재었다. C에서는 막대의 85%가, A에서는 막대의 60%가 물 속에 잠겼고, A와 C에서 수면 위로 나온 막대의 길이의 차는 50cm였다. B에서의 연못의 깊이는 몇 cm인가?</p><p><svg viewBox=\"0 0 420 250\" role=\"img\" aria-label=\"길이가 같은 막대 세 개를 연못 A, B, C 세 곳에 세운 그림\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:420px;height:auto;display:block;margin:10px auto\">\n      <path d=\"M30 110H395\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/>\n      <path d=\"M22 176 Q60 174 100 182 L120 184 Q160 190 198 196 L222 198 Q270 204 296 212 L330 214 L398 214\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/>\n      <path d=\"M22 238H398\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\"/>\n      <rect x=\"104\" y=\"62\" width=\"12\" height=\"120\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.6\"/>\n      <rect x=\"204\" y=\"76\" width=\"12\" height=\"120\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.6\"/>\n      <rect x=\"304\" y=\"92\" width=\"12\" height=\"120\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.6\"/>\n      <text x=\"104\" y=\"54\" fill=\"#111\" font-family=\"inherit\" font-size=\"15\">A</text>\n      <text x=\"204\" y=\"68\" fill=\"#111\" font-family=\"inherit\" font-size=\"15\">B</text>\n      <text x=\"304\" y=\"84\" fill=\"#111\" font-family=\"inherit\" font-size=\"15\">C</text>\n      <path d=\"M116 76H204M216 92H304\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\" stroke-dasharray=\"2 3\"/>\n      <text x=\"120\" y=\"72\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\">23 cm</text>\n      <text x=\"222\" y=\"88\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\">27 cm</text>\n      <path d=\"M124 110 Q142 146 118 182M324 110 Q346 160 320 212\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\" stroke-dasharray=\"2 3\"/>\n      <text x=\"128\" y=\"150\" fill=\"#111\" font-family=\"inherit\" font-size=\"14\">60 %</text>\n      <text x=\"338\" y=\"166\" fill=\"#111\" font-family=\"inherit\" font-size=\"14\">85 %</text>\n      <path d=\"M52 128h10 M70 148h8 M150 124h9 M170 150h10 M232 128h9 M250 152h10 M270 176h9 M356 128h9 M368 190h10 M60 162h9\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/>\n    </svg></p>",
      answer: "143cm",
      solution: "<p>A에서 나온 부분 = 막대의 100−60 = 40%, C에서 나온 부분 = 막대의 100−85 = 15%, 차 = 막대의 25% = 50cm<br>막대 = 50÷0.25 = 200cm<br>A의 깊이 = 200×0.6 = 120cm<br>B의 깊이 = 120+23 = 143cm</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-8-original": {
      prompt: "<p>다음 직사각형과 삼각형의 넓이가 같다. 삼각형의 밑변의 길이가 7.5cm일 때, 삼각형의 밑변의 길이는 높이보다 몇 cm 더 긴지 구하여라.</p><p><svg viewBox=\"0 0 300 160\" role=\"img\" aria-label=\"직사각형(세로 4.6cm, 가로 6cm)과 삼각형(밑변 7.5cm)\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:300px;height:auto;display:block;margin:10px auto\">\n      <rect x=\"15\" y=\"50\" width=\"78\" height=\"60\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.6\"/>\n      <path d=\"M93 52 Q104 80 93 108\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/>\n      <text x=\"104\" y=\"84\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\">4.6cm</text>\n      <path d=\"M17 112 Q54 124 91 112\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/>\n      <text x=\"40\" y=\"134\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\">6cm</text>\n      <path d=\"M199 14L175 110H272Z\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n      <path d=\"M177 112 Q224 126 270 112\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/>\n      <text x=\"205\" y=\"134\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\">7.5cm</text>\n    </svg></p>",
      answer: "0.14cm",
      solution: "<p>직사각형 = 4.6×6 = 27.6cm²<br>밑변×높이 = 27.6×2 = 55.2<br>높이 = 55.2÷7.5 = 7.36cm<br>밑변−높이 = 7.5−7.36 = 0.14cm</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-40-original": {
      prompt: "<p>시계가 12시 정각을 가리키고 있다. 앞으로 몇 분 후에 이 시계의 시침과 분침이 처음으로 143°를 이루겠는가?</p>",
      answer: "26분 후",
      solution: "<p>1분에 벌어지는 각 = 6−0.5 = 5.5°<br>143÷5.5 = 26분<br>분침 6°×26 = 156°, 시침 0.5°×26 = 13°, 156−13 = 143°</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-62-original": {
      prompt: "<p>가로가 8.25m, 세로가 20.5m, 높이가 4.6m인 창고가 있다. 이 창고에 한 모서리의 길이가 1.24m인 정육면체 모양의 상자를 넣으려고 한다. 넣을 수 있는 상자는 모두 몇 개인가? 단, 상자의 두께는 생각하지 않는다.</p>",
      answer: "288개",
      solution: "<p>8.25÷1.24 = 6.6… → 6개<br>20.5÷1.24 = 16.5… → 16개<br>4.6÷1.24 = 3.7… → 3개<br>6×16×3 = 96×3 = 288개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-99-original": {
      prompt: "<p>어느 백화점의 상품권은 둘레가 44.2cm이고, 가로가 세로의 2.4배인 직사각형 모양이다. 이 백화점의 상품권의 넓이는 몇 cm²인지 구하여라.</p>",
      answer: "101.4cm²",
      solution: "<p>가로+세로 = 44.2÷2 = 22.1cm<br>□+□×2.4 = □×3.4 = 22.1, 세로 = 22.1÷3.4 = 6.5cm<br>가로 = 6.5×2.4 = 15.6cm<br>넓이 = 6.5×15.6 = 101.4cm²</p>",
      resultContract: "single-value"
    }
  };
  // 본책(예제) 잠금 해제 문항: 지문은 기존 원문 등록분(HSE_TEXTBOOK_ORIGINALS)을 그대로 쓴다.
  const base = id => {
    const found = root.HSE_TEXTBOOK_ORIGINALS && root.HSE_TEXTBOOK_ORIGINALS[id];
    if (!found || !found.prompt) throw new Error(`본책 원문 지문을 찾지 못했습니다: ${id}`);
    return found.prompt;
  };
  Object.assign(originals, {
    "6-2s-u2-e3-example-3": {
      prompt: base("6-2s-u2-e3-example-3"),
      answer: "3.18배",
      solution: "<p>□가 같을 때 나누는 수가 작을수록 몫이 크다. 가장 큰 몫 = □ ÷ 1.76, 가장 작은 몫 = □ ÷ 5.6<br>(□ ÷ 1.76) ÷ (□ ÷ 5.6) = 5.6 ÷ 1.76 = 3.181…<br>반올림하여 소수 둘째 자리까지 나타내면 3.18배이다.</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e3-example-4": {
      prompt: base("6-2s-u2-e3-example-4"),
      answer: "4.175kg",
      solution: "<p>100.2 ÷ 4.22 = 23.7…이므로 봉지는 적어도 24개가 필요하다. (23개는 23 × 4.22 = 97.06kg만 담을 수 있다.)<br>한 봉지에 담을 쌀 = 100.2 ÷ 24 = 4.175kg</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e6-example-1": {
      prompt: base("6-2s-u2-e6-example-1"),
      answer: "16.8L",
      solution: "<p>물통 들이를 1로 보면 채워지지 않은 부분은 1 − 0.2 = 0.8이다.<br>0.8의 5/8만큼 채우면 0.8 × 5/8 = 0.5가 채워지므로 채워진 부분은 0.2 + 0.5 = 0.7이다.<br>채워지지 않은 부분이 15%이면 채워진 부분은 85%이므로 2.52L는 전체의 0.85 − 0.7 = 0.15이다.<br>물통의 들이 = 2.52 ÷ 0.15 = 16.8L</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e6-example-2": {
      prompt: base("6-2s-u2-e6-example-2"),
      answer: "26℃",
      solution: "<p>1초 동안 이동한 거리 = 1736.8 ÷ 5 = 347.36m<br>0℃일 때보다 더 이동한 거리 = 347.36 − 331.5 = 15.86m<br>오른 온도 = 15.86 ÷ 0.61 = 26℃이므로 기온은 26℃이다.</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e6-example-4": {
      prompt: base("6-2s-u2-e6-example-4"),
      answer: "180cm",
      solution: "<p>수면 위로 나온 부분은 A에서 막대의 1 − 0.6 = 0.4, B에서 막대의 1 − 0.75 = 0.25이다.<br>차 = 0.4 − 0.25 = 0.15가 45cm이므로 막대의 길이 = 45 ÷ 0.15 = 300cm<br>A 지점의 깊이 = 300 × 0.6 = 180cm</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-41-original": {
      prompt: "<p>다음 나눗셈의 몫을 반올림하여 [ ]안의 지시대로 나타내어라.</p><p>(1) 3.7 ÷ 1.9　[소수 첫째 자리까지]</p><p>(2) 79.2 ÷ 8.7　[소수 둘째 자리까지]</p><p>(3) 47.68 ÷ 3.7　[소수 둘째 자리까지]</p><p>(4) 50.02 ÷ 1.77　[소수 첫째 자리까지]</p>",
      answer: "(1) 1.9, (2) 9.10, (3) 12.89, (4) 28.3",
      solution: "<p>(1) 3.7÷1.9 = 1.94… → 소수 첫째 자리까지 1.9, (2) 79.2÷8.7 = 9.103… → 소수 둘째 자리까지 9.10<br>(3) 47.68÷3.7 = 12.886… → 소수 둘째 자리까지 12.89, (4) 50.02÷1.77 = 28.25… → 소수 첫째 자리까지 28.3</p>",
      resultContract: "multi-part"
    },
    "6-2s-u2-practice-43-original": {
      prompt: "<p>다음 수 카드 3, 2, 0, 8, 6을 한 번씩 모두 사용하여 (소수 두 자리 수)÷(소수 한 자리 수)를 만들려고 한다. 몫이 가장 클 때와 가장 작을 때의 몫을 각각 반올림하여 소수 둘째 자리까지 나타낸 값의 차를 구하여라.</p>",
      answer: "43.12",
      solution: "<p>가장 클 때 = 8.63÷0.2 = 43.15<br>가장 작을 때 = 0.23÷8.6 = 0.026… → 0.03<br>차 = 43.15−0.03 = 43.12</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-56-original": {
      prompt: "<p>㉮☆㉯ = <span class=\"math-fraction\" role=\"img\" aria-label=\"㉮−㉯분의 ㉮÷㉯\"><span>㉮÷㉯</span><span>㉮−㉯</span></span>, ㉮★㉯ = <span class=\"math-fraction\" role=\"img\" aria-label=\"㉮+㉯분의 ㉮÷㉯\"><span>㉮÷㉯</span><span>㉮+㉯</span></span>와 같이 약속할 때, (6☆2)☆(2★8)의 값을 반올림하여 소수 둘째 자리까지 나타내어라.</p>",
      answer: "41.38",
      solution: "<p>6☆2 = (6÷2)÷(6−2) = 3÷4 = 0.75<br>2★8 = (2÷8)÷(2+8) = 0.25÷10 = 0.025<br>0.75☆0.025 = (0.75÷0.025)÷(0.75−0.025) = 30÷0.725<br>30÷0.725 = 41.379… → 41.38</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-66-original": {
      prompt: "<p>□ 안에 알맞은 수를 구하여라.</p><p>(1) □ ÷ 2.45 = 17 … 0.28</p><p>(2) 47.94 ÷ 2.44 = 19 … □</p><p>(3) 146.93 ÷ □ = 86.4 … 0.05</p>",
      answer: "(1) 41.93, (2) 1.58, (3) 1.7",
      solution: "<p>(1) □ = 2.45×17+0.28 = 41.65+0.28 = 41.93<br>(2) 나머지 = 47.94−2.44×19 = 47.94−46.36 = 1.58<br>(3) 나누는 수 = (146.93−0.05)÷86.4 = 146.88÷86.4 = 1.7</p>",
      resultContract: "multi-part"
    },
    "6-2s-u2-practice-71-original": {
      prompt: "<p>125.7mL의 식염수가 있다. 이것을 3.52mL씩 작은 병에 나누어 모두 담으려고 한다. 적어도 몇 개의 작은 병이 필요하겠는가? 또, 가장 적게 들어간 병에는 몇 mL가 들어가겠는가?</p>",
      answer: "36병, 2.5mL",
      solution: "<p>125.7÷3.52 = 35 … 2.5, (3.52×35 = 123.2, 125.7−123.2 = 2.5mL)<br>필요한 병 = 35+1 = 36병<br>가장 적게 든 병 = 2.5mL</p>",
      resultContract: "ordered-pair"
    },
    "6-2s-u2-practice-79-original": {
      prompt: "<p>어떤 소수를 7로 나누었더니 몫이 18.2이고 나머지는 소수 두 자리 수였다. 어떤 소수가 될 수 있는 수 중에서 가장 큰 수는 무엇인가?</p>",
      answer: "128.09",
      solution: "<p>나머지 < 7×0.1 = 0.7<br>가장 큰 나머지 = 0.69<br>어떤 수 = 7×18.2+0.69 = 127.4+0.69 = 128.09</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-80-original": {
      prompt: "<p>어떤 소수를 5.2로 나누어 몫을 소수 둘째 자리까지 구하면 0.83이고 몫을 소수 셋째 자리까지 구하면 0.835이다. 몫을 소수 둘째 자리까지 구할 때 나머지가 될 수 있는 수 중 가장 작은 수를 구하여라.</p>",
      answer: "0.026",
      solution: "<p>가장 작은 어떤 수 = 5.2×0.835 = 4.342<br>5.2×0.83 = 4.316<br>나머지 = 4.342−4.316 = 0.026</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-82-original": {
      prompt: "<p>토끼와 거북이가 경주를 하고 있다. 토끼는 1시간 30분 동안 4.95km를 가고, 거북이는 1시간 15분 동안 3.75km를 간다. 토끼와 거북이 중에서 한 시간 동안 가는 거리는 누가 몇 km 더 먼지 구하여라.</p>",
      answer: "토끼, 0.3km",
      solution: "<p>토끼 1시간 = 4.95÷1.5 = 3.3km<br>거북 1시간 = 3.75÷1.25 = 3km<br>차 = 3.3−3 = 0.3km → 토끼가 더 멀어요</p>",
      resultContract: "ordered-pair"
    },
    "6-2s-u2-practice-88-original": {
      prompt: "<p>싸다마트와 또와마트는 똑같은 포도 음료를 팔고 있다. 포도 음료가 싸다마트에서는 1.25L당 1550원이고, 또와마트에서는 0.96L당 1200원이다. 2L의 포도 음료를 산다면 어느 가게가 얼마나 더 저렴한지 구하여라.</p>",
      answer: "싸다마트, 20원",
      solution: "<p>싸다마트 1L = 1550÷1.25 = 1240원, 싸다마트 2L = 1240×2 = 2480원<br>또와마트 1L = 1200÷0.96 = 1250원, 또와마트 2L = 1250×2 = 2500원<br>차 = 2500−2480 = 20원 → 싸다마트가 더 싸요</p>",
      resultContract: "ordered-pair"
    },
    "6-2s-u2-practice-98-original": {
      prompt: "<p>성규네 밭의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>에는 무를 심고, 나머지의 25%에는 상추를 심었다. 또, 무와 상추를 심고 난 나머지의 0.75에는 호박을 심었다. 아무것도 심지 않은 밭의 넓이는 상추를 심은 밭의 넓이의 몇 배인가?</p>",
      answer: "0.75배",
      solution: "<p>무를 심고 남은 밭 = 1−1/5 = 4/5<br>상추 밭 = 4/5×25/100 = 1/5<br>남은 밭 = 4/5−1/5 = 3/5, 호박 밭 = 3/5×0.75 = 9/20, 심지 않은 밭 = 3/5−9/20 = 3/20<br>3/20÷1/5 = 3/4 = 0.75배</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-102-original": {
      prompt: "<p>어느 마을의 남학생 수는 전체 학생 수의 0.6보다 90명 적고, 여학생 수는 전체 학생 수의 0.3보다 270명 많다. 이 마을의 남학생은 몇 명인가?</p>",
      answer: "990명",
      solution: "<p>(□×0.6−90)+(□×0.3+270) = □<br>□×0.9+180 = □, □×0.1 = 180, 전체 학생 수 = 1800명<br>남학생 = 1800×0.6−90 = 990명</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e3-example-1": {
      prompt: base("6-2s-u2-e3-example-1"),
      answer: "19179.5m",
      solution: "<p>2시간 12분 = 2.2시간, 42.195km = 42195m<br>1시간에 달린 거리 = 42195 ÷ 2.2 = 19179.54…m<br>반올림하여 소수 첫째 자리까지 나타내면 19179.5m이다.</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e3-example-2": {
      prompt: base("6-2s-u2-e3-example-2"),
      answer: "7개",
      solution: "<p>몫을 반올림하여 소수 둘째 자리까지 5.17이면 몫은 5.165 이상 5.175 미만이다.<br>나누어지는 수는 7.4 × 5.165 = 38.221 이상, 7.4 × 5.175 = 38.295 미만이다.<br>38.2□5가 이 범위에 들려면 □ = 2, 3, 4, 5, 6, 7, 8이므로 모두 7개이다.</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e4-example-1": {
      prompt: base("6-2s-u2-e4-example-1"),
      answer: "566 … 6, 56 … 4.5, 5 … 4.35",
      solution: "<p>3685 ÷ 6.5 = 566 … 6 (6.5 × 566 = 3679)<br>368.5 ÷ 6.5 = 56 … 4.5 (6.5 × 56 = 364)<br>36.85 ÷ 6.5 = 5 … 4.35 (6.5 × 5 = 32.5)</p>",
      resultContract: "multi-part"
    },
    "6-2s-u2-e4-example-3": {
      prompt: base("6-2s-u2-e4-example-3"),
      answer: "61.1",
      solution: "<p>나누는 수 3.6, 몫 16이므로 3.6 × 16 = 57.6이다.<br>나머지는 나누는 수 3.6보다 작은 소수 한 자리 수이므로 가장 큰 나머지는 3.5이다.<br>어떤 수 중 가장 큰 수 = 57.6 + 3.5 = 61.1</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e6-example-3": {
      prompt: base("6-2s-u2-e6-example-3"),
      answer: "6cm",
      solution: "<p>처음 한 변을 □cm라 하면 새 직사각형은 (□+2.5) × (□+3.4)이다.<br>(□+2.5)×(□+3.4) − □×□ = □×5.9 + 8.5 = 43.9<br>□ × 5.9 = 35.4, □ = 6cm이다. (확인: 8.5 × 9.4 − 36 = 43.9)</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-29-original": {
      prompt: "<p>그림은 마름모의 각 변의 한가운데 점을 이어 직사각형을 그린 것이다. 색칠한 부분의 넓이가 18.72cm²일 때, □에 알맞은 수를 구하여라.</p><svg viewBox=\"0 0 330 205\" role=\"img\" aria-label=\"마름모와 바깥 직사각형, 안쪽 직사각형\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:330px;height:auto;display:block;margin:10px auto\"><path d=\"M148.0 22L202.0 59.5L94.0 59.5Z\" fill=\"#bdbdbd\" stroke=\"none\"/><path d=\"M256 97.0L202.0 134.5L202.0 59.5Z\" fill=\"#bdbdbd\" stroke=\"none\"/><path d=\"M148.0 172L94.0 134.5L202.0 134.5Z\" fill=\"#bdbdbd\" stroke=\"none\"/><path d=\"M40 97.0L94.0 59.5L94.0 134.5Z\" fill=\"#bdbdbd\" stroke=\"none\"/><rect x=\"40\" y=\"22\" width=\"216\" height=\"150\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"3 3\"/><path d=\"M148.0 22L256 97.0L148.0 172L40 97.0Z\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><rect x=\"94.0\" y=\"59.5\" width=\"108.0\" height=\"75.0\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><path d=\"M48 22L48 30L40 30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M248 22L248 30L256 30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M48 172L48 164L40 164\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M248 172L248 164L256 164\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M258 26Q280 97.0 258 168\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"284\" y=\"102.0\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"start\">7.2cm</text><path d=\"M44 175Q148.0 192 252 175\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><rect x=\"140.0\" y=\"186\" width=\"16\" height=\"16\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.2\"/><text x=\"162.0\" y=\"199\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"start\">cm</text></svg>",
      answer: "10.4",
      solution: "<p>색칠한 부분 = 마름모의 1/2, 마름모의 넓이 = 18.72×2 = 37.44cm²<br>바깥 직사각형의 넓이 = 37.44×2 = 74.88cm²<br>가로 □ = 74.88÷7.2 = 10.4</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-34-original": {
      prompt: "<p>다음 그림과 같은 직사각형 모양의 바닥에 한 변이 0.25m인 이등변 삼각형 모양의 타일을 빈틈없이 붙이려고 한다. 타일은 모두 몇 장이 필요한가?</p><svg viewBox=\"0 0 360 175\" role=\"img\" aria-label=\"타일 모양과 직사각형 바닥\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:360px;height:auto;display:block;margin:10px auto\"><path d=\"M22 72L22 112L62 112Z\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M22 104L30 104L30 112\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"20\" y=\"132\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"start\">0.25 m</text><path d=\"M76 92L100 92M94 87L100 92L94 97\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/><rect x=\"150\" y=\"30\" width=\"190\" height=\"100\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.6\"/><path d=\"M143 30Q138 80 143 130\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"104\" y=\"84\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"start\">3 m</text><path d=\"M152 138Q245 150 338 138\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"232\" y=\"160\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"start\">4 m</text></svg>",
      answer: "384장",
      solution: "<p>3m = 300cm, 4m = 400cm, 0.25m = 25cm<br>세로로 300÷25 = 12개, 가로로 400÷25 = 16개, 정사각형 = 12×16 = 192개<br>타일 = 192×2 = 384장</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-35-original": {
      prompt: "<p>지름이 15.4cm인 원을 2.5cm씩 겹치게 한 줄로 길게 그렸더니 전체 길이가 196cm가 되었다. 그린 원은 모두 몇 개인지 구하여라.</p><svg viewBox=\"0 0 400 160\" role=\"img\" aria-label=\"겹쳐 그린 원들\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:400px;height:auto;display:block;margin:10px auto\"><circle cx=\"60\" cy=\"58\" r=\"45\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/><circle cx=\"135.4\" cy=\"58\" r=\"45\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/><circle cx=\"335\" cy=\"58\" r=\"45\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/><text x=\"190\" y=\"62\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"start\">……</text><path d=\"M15 58L105 58\" stroke=\"#111\" stroke-width=\"1\" fill=\"none\"/><text x=\"22\" y=\"50\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">15.4cm</text><path d=\"M90.4 112L105 112\" stroke=\"#111\" stroke-width=\"1\" fill=\"none\"/><text x=\"98\" y=\"106\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">2.5cm</text><path d=\"M15 138L380 138M15 132L15 144M380 132L380 144\" stroke=\"#111\" stroke-width=\"1\" fill=\"none\"/><text x=\"197\" y=\"154\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"middle\">196 cm</text></svg>",
      answer: "15개",
      solution: "<p>전체 길이 = 15.4×□ − 2.5×(□−1) = 196<br>12.9×□ + 2.5 = 196, 12.9×□ = 193.5<br>원의 수 □ = 193.5÷12.9 = 15개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-36-original": {
      prompt: "<p>오른쪽 그림과 같이 직사각형 안에 세로로 선을 6개 그어서 합동인 직사각형 7개로 나누었다. 가로로 선을 몇 개 더 그어서 합동인 작은 직사각형을 만들었더니 직사각형 한 개의 넓이가 89.25cm²가 되었다. 가로로 그은 선은 모두 몇 개인가?</p><svg viewBox=\"0 0 330 190\" role=\"img\" aria-label=\"세로선 6개로 7등분한 직사각형\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:330px;height:auto;display:block;margin:10px auto\"><rect x=\"40\" y=\"42\" width=\"196\" height=\"113\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.6\"/><path d=\"M68.0 42L68.0 155\" stroke=\"#111\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M96.0 42L96.0 155\" stroke=\"#111\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M124.0 42L124.0 155\" stroke=\"#111\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M152.0 42L152.0 155\" stroke=\"#111\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M180.0 42L180.0 155\" stroke=\"#111\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M208.0 42L208.0 155\" stroke=\"#111\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M42 36Q138.0 24 234 36\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"138.0\" y=\"20\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"middle\">73.5cm</text><path d=\"M242 44Q254 98.5 242 153\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"258\" y=\"103.5\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"start\">42.5cm</text></svg>",
      answer: "4개",
      solution: "<p>가로 = 73.5÷7 = 10.5cm<br>세로 = 89.25÷10.5 = 8.5cm<br>42.5÷8.5 = 5칸<br>가로로 그은 선 = 5−1 = 4개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-117-original": {
      prompt: "<p>다음 그림에서 변 ㄱㄹ의 길이는 변 ㅅㅇ의 길이의 1.7배이고, 전체 도형의 넓이가 34.11cm²일 때, 선분 ㅁㄷ의 길이는 몇 cm인가?</p><svg viewBox=\"0 0 400 340\" role=\"img\" aria-label=\"겹쳐진 두 직사각형\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:10px auto\"><path d=\"M60.0 40.0L258.9 40.0L258.9 223.3L60.0 223.3Z\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M258.9 129.7L386.8 225.6L316.6 319.2L188.7 223.3Z\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M67.0 40.0L67.0 47.0L60.0 47.0\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M251.9 40.0L251.9 47.0L258.9 47.0\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M67.0 223.3L67.0 216.3L60.0 216.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M258.9 129.7L258.9 223.3L188.7 223.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"48\" y=\"36\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">ㄱ</text><text x=\"262.9\" y=\"36\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">ㄹ</text><text x=\"46\" y=\"235.3\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">ㄴ</text><text x=\"261.9\" y=\"236.3\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">ㄷ</text><text x=\"262.9\" y=\"126.70000000000002\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">ㅁ</text><text x=\"174.7\" y=\"237.3\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">ㅂ</text><text x=\"391.81999999999994\" y=\"229.64\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">ㅇ</text><text x=\"313.61999999999995\" y=\"333.24\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">ㅅ</text><path d=\"M62 34Q159.45 24 256.9 34\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"159.45\" y=\"22\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"middle\">5.1 cm</text><path d=\"M54 42Q44 131.65 54 221.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"40\" y=\"135.65\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"end\">4.7 cm</text><path d=\"M263.9 127.7Q336.9 163.7 390.8 220.6\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"336.85999999999996\" y=\"163.67000000000002\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">4.1 cm</text><path d=\"M223.8 226.3Q198.7 249.3 178.7 253.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"136.7\" y=\"265.3\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">1.8 cm</text></svg>",
      answer: "2.4cm",
      solution: "<p>변 ㅅㅇ = 5.1÷1.7 = 3cm<br>큰 직사각형 = 5.1×4.7 = 23.97cm², 기울어진 직사각형 = 3×4.1 = 12.3cm²<br>전체 = 23.97+12.3−(1.8×□)÷2 = 34.11, (1.8×□)÷2 = 36.27−34.11 = 2.16<br>1.8×□ = 2.16×2 = 4.32, 선분 ㅁㄷ = 4.32÷1.8 = 2.4cm</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-44-original": {
      prompt: "<p>수 카드 <span style=\"display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px\">9</span><span style=\"display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px\">4</span><span style=\"display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px\">8</span><span style=\"display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px\">3</span><span style=\"display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px\">6</span><span style=\"display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px\">1</span>을 □ 안에 한 번씩만 써넣어 몫이 가장 크게 되는 나눗셈식을 만들었을 때, 몫을 반올림하여 소수 둘째 자리까지 나타내어라.</p><p>□.□□ ÷ □.□□</p>",
      answer: "7.36",
      solution: "<p>몫이 가장 크려면 나누어지는 수는 가장 크게, 나누는 수는 가장 작게<br>나누어지는 수 = 9.86, 나누는 수 = 1.34<br>9.86÷1.34 = 7.358…이므로 반올림하여 소수 둘째 자리까지 = 7.36</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-112-original": {
      prompt: "<p>욕조에 물이 들어있다. 물 전체의 0.25만큼은 꽃밭에 물을 주는 데 사용하고, 전체의 0.5만큼은 빨래하는 데 사용하였다. 이때 남은 물의 0.8만큼은 운동화를 빠는 데 사용하였고 남은 물을 모두 사용하여 손을 씻었다. 손을 씻는 데 사용한 물의 양이 0.908L라고 할 때, 처음에 욕조에 들어있던 물의 양은 몇 L인가?</p>",
      answer: "18.16L",
      solution: "<p>꽃밭과 빨래에 쓰고 남은 물 = 1−0.25−0.5 = 0.25 (전체의)<br>운동화를 빨고 남은 물 = 0.25×(1−0.8) = 0.05 (전체의)<br>손을 씻는 데 쓴 물 = 전체의 0.05 = 0.908L<br>처음 물의 양 = 0.908÷0.05 = 18.16L</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-28-original": {
      prompt: "<p>아래 그림의 마름모 넓이가 32.94cm²일 때, □ 안에 알맞은 수를 구하여라.</p><svg viewBox=\"0 0 340 220\" role=\"img\" aria-label=\"마름모\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:320px;height:auto;display:block;margin:10px auto\"><path d=\"M170 59L310 125L170 191L30 125Z\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M30 125L310 125\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M170 59L170 191\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"100\" y=\"123\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"middle\">6.1 cm</text><path d=\"M172 59Q196 125 172 191\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><rect x=\"240\" y=\"22\" width=\"36\" height=\"32\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.2\"/><text x=\"282\" y=\"44\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"start\">cm</text><path d=\"M262 54Q262 92 190 99\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M184 99L193 94L193 104Z\" fill=\"#111\"/></svg>",
      answer: "5.4",
      solution: "<p>한 대각선 = 6.1×2 = 12.2cm<br>마름모의 넓이 = (한 대각선)×(다른 대각선)÷2 이므로 (12.2×□)÷2 = 32.94<br>12.2×□ = 32.94×2 = 65.88<br>□ = 65.88÷12.2 = 5.4</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-30-original": {
      prompt: "<p>오른쪽 그림과 같은 사다리꼴의 넓이가 10.656m²일 때, 선분 ㄱㄴ의 길이를 구하여라.</p><svg viewBox=\"0 0 420 260\" role=\"img\" aria-label=\"사다리꼴\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:340px;height:auto;display:block;margin:10px auto\"><path d=\"M100 50L222 50L301 210L100 210Z\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M222 50L301 50L301 210\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><path d=\"M108 210L108 202L100 202\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M293 50L293 58L301 58\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"162\" y=\"136\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"middle\">10.656 m²</text><text x=\"211\" y=\"44\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">ㄱ</text><text x=\"306\" y=\"44\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"start\">ㄴ</text><path d=\"M226 42Q262 30 298 42\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M102 44Q160 34 220 44\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"160\" y=\"28\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"middle\">2.52 m</text><path d=\"M94 52Q84 130 94 208\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"76\" y=\"134\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">3.2 m</text><path d=\"M102 218Q200 230 299 218\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><rect x=\"187\" y=\"226\" width=\"26\" height=\"22\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.2\"/></svg>",
      answer: "1.62m",
      solution: "<p>(윗변+아랫변)×높이÷2 = 넓이이므로 (2.52+□)×3.2÷2 = 10.656<br>(2.52+□)×1.6 = 10.656, 2.52+□ = 10.656÷1.6 = 6.66<br>아랫변 □ = 6.66−2.52 = 4.14m<br>선분 ㄱㄴ = 아랫변−윗변 = 4.14−2.52 = 1.62m</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e2-mission-6": {
      prompt: "<p>시계가 6시 정각을 가리키고 있다. 앞으로 몇 분 후에 이 시계의 시침과 분침이 처음으로 26°를 이루겠는가?</p>",
      answer: "28분 후",
      solution: "<p>6시 정각에 두 바늘 사이의 각 = 180°<br>1분 동안 시침 0.5°, 분침 6° 움직이므로 1분마다 두 바늘 사이는 6−0.5 = 5.5° 좁아짐<br>줄어들어야 하는 각 = 180−26 = 154°<br>걸리는 시간 = 154÷5.5 = 28분 후</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-31-original": {
      prompt: "<p>다음 그림에서 각 ㄱㄴㄷ이 직각이다. 사다리꼴 ㄱㄴㄷㄹ의 넓이가 36.45cm²일 때, 색칠된 삼각형의 넓이는 몇 cm²인가?</p><svg viewBox=\"-30 0 490 275\" role=\"img\" aria-label=\"사다리꼴과 삼각형\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:400px;height:auto;display:block;margin:10px auto\"><path d=\"M40 40L300 40L340 229Z\" fill=\"#bdbdbd\" stroke=\"none\"/><path d=\"M40 40L300 40L424 229L40 229Z\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M40 40L340 229\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M300 40L340 229\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><path d=\"M300 40L306 229\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><path d=\"M48 229L48 221L40 221\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\" stroke-linejoin=\"round\"/><path d=\"M298 229L298 221L306 221\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\" stroke-linejoin=\"round\"/><text x=\"30\" y=\"34\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">ㄱ</text><text x=\"306\" y=\"34\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"start\">ㄹ</text><text x=\"24\" y=\"245\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">ㄴ</text><text x=\"430\" y=\"245\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"start\">ㄷ</text><path d=\"M44 33Q170 22 296 33\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\" stroke-linejoin=\"round\"/><rect x=\"159\" y=\"4\" width=\"22\" height=\"18\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.2\"/><path d=\"M34 44Q24 135 34 226\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\" stroke-linejoin=\"round\"/><text x=\"20\" y=\"140\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">4.5 cm</text><path d=\"M44 238Q232 254 420 238\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\" stroke-linejoin=\"round\"/><text x=\"232\" y=\"267\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"middle\">9.8 cm</text></svg>",
      answer: "14.4cm²",
      solution: "<p>(□+9.8)×4.5÷2 = 36.45, (□+9.8)×4.5 = 72.9<br>□+9.8 = 72.9÷4.5 = 16.2, □ = 16.2−9.8 = 6.4cm<br>색칠된 삼각형 = 6.4×4.5÷2 = 14.4cm²</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-32-original": {
      prompt: "<p>다음 그림에서 삼각형 ㄱㄴㄷ의 넓이는 삼각형 ㄹㅁㄷ의 넓이의 1.35배이다. 삼각형 ㄱㄴㄷ의 넓이가 21.87cm²라면, 변 ㅁㄷ의 길이는 몇 cm인가?</p><svg viewBox=\"0 0 340 260\" role=\"img\" aria-label=\"직사각형과 삼각형\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:320px;height:auto;display:block;margin:10px auto\"><path d=\"M60 40L60 195L280 195Z\" fill=\"#bdbdbd\" stroke=\"none\"/><path d=\"M280 40L123 195L280 195Z\" fill=\"#bdbdbd\" stroke=\"none\"/><path d=\"M60 40L280 40\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\" stroke-dasharray=\"2 3\" stroke-linejoin=\"round\"/><path d=\"M60 40L60 195L280 195L280 40\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M60 40L280 195\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M280 40L123 195\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M60 48L68 48L68 40\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\" stroke-linejoin=\"round\"/><path d=\"M60 187L68 187L68 195\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\" stroke-linejoin=\"round\"/><path d=\"M272 40L272 48L280 48\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\" stroke-linejoin=\"round\"/><path d=\"M272 195L272 187L280 187\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\" stroke-linejoin=\"round\"/><text x=\"52\" y=\"36\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">ㄱ</text><text x=\"286\" y=\"36\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"start\">ㄹ</text><text x=\"52\" y=\"210\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">ㄴ</text><text x=\"123\" y=\"210\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"middle\">ㅁ</text><text x=\"286\" y=\"210\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"start\">ㄷ</text><path d=\"M52 44Q42 118 52 192\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\" stroke-linejoin=\"round\"/><text x=\"38\" y=\"122\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">5.4 cm</text><path d=\"M127 203Q205 216 278 203\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\" stroke-linejoin=\"round\"/><rect x=\"191\" y=\"214\" width=\"22\" height=\"18\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.2\"/></svg>",
      answer: "6cm",
      solution: "<p>삼각형 ㄹㅁㄷ = 21.87÷1.35 = 16.2cm²<br>ㅁㄷ×5.4÷2 = 16.2, ㅁㄷ×5.4 = 32.4<br>변 ㅁㄷ = 32.4÷5.4 = 6cm</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-33-original": {
      prompt: "<p>사다리꼴 ㄱㄴㄷㄹ의 넓이는 106.6cm²이다. 선분 ㄴㅁ과 선분 ㅁㄹ의 길이가 같을 때 삼각형 ㄱㅁㄷ의 넓이는 몇 cm²인지 구하여라.</p><svg viewBox=\"-10 0 330 310\" role=\"img\" aria-label=\"사다리꼴과 대각선\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:340px;height:auto;display:block;margin:10px auto\"><path d=\"M110 40L280 40L280 275L20 275Z\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M20 275L280 40\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M110 40L280 275\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M150 157.5L280 275\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M110 40L150 157.5\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><text x=\"102\" y=\"34\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">ㄱ</text><text x=\"288\" y=\"34\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"start\">ㄹ</text><text x=\"12\" y=\"291\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">ㄴ</text><text x=\"288\" y=\"291\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"start\">ㄷ</text><text x=\"138\" y=\"152\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">ㅁ</text><path d=\"M114 33Q195 22 276 33\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"195\" y=\"18\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"middle\">8.2 cm</text><path d=\"M24 284Q150 298 276 284\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"150\" y=\"308\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"middle\">12.3 cm</text></svg>",
      answer: "10.66cm²",
      solution: "<p>사다리꼴의 높이 = 106.6×2÷(8.2+12.3) = 213.2÷20.5 = 10.4cm<br>삼각형 ㄱㄴㄷ = 12.3×10.4÷2 = 63.96cm², 삼각형 ㄱㄹㄷ = 8.2×10.4÷2 = 42.64cm²<br>ㅁ은 ㄴㄹ의 가운데 점이므로 삼각형 ㄱㅁㄷ = (63.96−42.64)÷2 = 10.66cm²</p>",
      resultContract: "single-value"
    }
  });
  /* 2026-12-16 5차: 확인학습 15·16번 칸 채우기 세로셈(인쇄된 수와 빈칸 □를 원본대로 구분). 빈칸 표기는 소넷 1차 파일의 box 관례와 같다. */
  (function () {
    const box = `<span style="display:inline-block;width:1.15em;height:1.25em;border:1.4px solid #222;vertical-align:middle">&nbsp;</span>`;
    const wideBox = `<span style="display:inline-block;width:3.1em;height:1.25em;border:1.4px solid #222;vertical-align:middle">&nbsp;</span>`;
    const rule = "border-top:1.5px solid #222;";
    // rows: 각 행은 {열번호: 내용} 객체. cols는 전체 열 수. ruleFrom: 위쪽에 가로선을 그을 열 범위.
    function table(label, cols, rows, firstDigit, narrow = []) {
      const body = rows.map(row => {
        const tds = [];
        for (let c = 0; c < cols; c += 1) {
          if (row.skip && row.skip.includes(c)) continue;
          const content = row.cells[c] ?? "";
          let style = narrow.includes(c) ? "padding:2px 1px;min-width:.5em;text-align:center;" : "padding:2px 6px;min-width:1.2em;text-align:center;";
          if (row.rule && c >= firstDigit && c <= (row.ruleTo ?? cols - 1)) style += rule;
          if (c === 3) style += "padding-left:1px;padding-right:2px;";
          const span = row.span && row.span[c] ? ` colspan="${row.span[c]}"` : "";
          tds.push(`<td${span} style="${style}">${content}</td>`);
        }
        return `<tr>${tds.join("")}</tr>`;
      }).join("");
      return `<table class="source62-long-division" role="img" aria-label="${label}" style="border-collapse:collapse;margin:10px auto;font-size:20px;text-align:center"><tbody>${body}</tbody></table>`;
    }
    // 15번: 나누는 수 □.□, 나누어지는 수 7.□4, 몫 □.8
    const t15 = table("세로셈 칸 채우기: 몫은 빈칸과 .8, 나누는 수는 빈칸 두 개를 소수점으로 나눈 수, 나누어지는 수는 7.(빈칸)4, 아래로 6 5, 빈칸 두 자리와 4, 1 0 4, 0", 9, [
      { cells: { 6: box, 7: ".", 8: "8" } },
      { cells: { 0: box, 1: ".", 2: box, 3: ")", 4: "7", 5: ".", 6: box, 8: "4" }, rule: true, parenCol: true },
      { cells: { 4: "6", 6: "5" } },
      { cells: { 4: wideBox, 8: "4" }, rule: true, span: { 4: 3 }, skip: [5, 6] },
      { cells: { 4: "1", 6: "0", 8: "4" } },
      { cells: { 8: "0" }, rule: true }
    ], 4, [1, 5, 7]);
    originals["6-2s-u2-practice-15-original"] = {
      prompt: `<p>□ 안에 알맞은 수를 써넣어라.</p>${t15}`,
      answer: "5, 1, 3, 5, 10",
      solution: "<p>7.54÷1.3의 세로셈이다. 나누는 수와 나누어지는 수의 소수점을 한 자리씩 옮기면 75.4÷13이다.<br>몫의 소수점 앞 수 = 65÷13 = 5, 나누는 수 = 1.3, 나누어지는 수의 □ = 5(75.4)<br>75−65 = 10, 10에 4를 내려 쓴 104÷13 = 8, 13×8 = 104이므로 몫은 5.8이다. 칸에 들어갈 수를 순서대로 쓰면 5, 1, 3, 5, 10이다.</p>",
      resultContract: "ordered-list"
    };
    // 16번: 원본의 나누는 수는 「가.나」로 인쇄되어 있고(학생이 4를 필기), 몫 □□□.□
    const t16 = table("세로셈 칸 채우기: 나누는 수 가.나, 나누어지는 수 325.69, 몫과 계산 과정의 일부가 빈칸", 11, [
      { cells: { 5: box, 6: box, 8: box, 9: ".", 10: box } },
      { cells: { 0: "가", 1: ".", 2: "나", 3: ")", 4: "3", 5: "2", 6: "5", 7: ".", 8: "6", 10: "9" }, rule: true, parenCol: true },
      { cells: { 4: box, 5: box } },
      { cells: { 5: box, 6: "5" }, rule: true },
      { cells: { 5: box, 6: box } },
      { cells: { 5: "1", 6: "3", 8: "6" }, rule: true },
      { cells: { 5: box, 6: box, 8: box } },
      { cells: { 6: "1", 8: "6", 10: "9" }, rule: true },
      { cells: { 6: box, 8: box, 10: box } },
      { cells: { 10: "1" }, rule: true }
    ], 4, [1, 7, 9]);
    originals["6-2s-u2-practice-16-original"] = {
      prompt: `<p>다음 나눗셈에서 몫을 구하여라.</p>${t16}`,
      answer: "135.7",
      solution: "<p>325.69÷2.4에서 나누는 수와 나누어지는 수의 소수점을 한 자리씩 옮기면 3256.9÷24이다.<br>32÷24 = 1(24), 85÷24 = 3(72), 136÷24 = 5(120), 169÷24 = 7(168)이므로 몫은 135.7이고 나머지는 옮긴 수에서 1, 원래 나눗셈에서는 0.01이다.</p>",
      resultContract: "single-value"
    };
  })();
  root.HSE_SILRYEOK_SONNET2_U2_ORIGINALS = originals;
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
