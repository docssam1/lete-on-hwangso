
try {
// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 2. 직접 대조한 교재 원문만 등록한다.
(function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}와 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;
  const L = body => `<div style="text-align:center">${body}</div>`;
  const complexFraction = (numerator, denominator) => `<span role="img" style="display:inline-flex;flex-direction:column;align-items:stretch;vertical-align:middle;text-align:center;line-height:1.05;white-space:nowrap;margin:0 .08em"><span style="padding:0 .14em .06em;border-bottom:1px solid #222">${numerator}</span><span style="display:flex;align-items:center;justify-content:center;padding:.06em .12em 0">${denominator}</span></span>`;
  const cards = values => `<span style="white-space:nowrap">${values.map(value => `<span style="display:inline-block;min-width:1.25em;border:1px solid #222;text-align:center;margin:0 .08em">${value}</span>`).join(" ")}</span>`;
  const trapezoid = `<svg viewBox="0 0 340 245" role="img" aria-label="윗변 2와 3분의 1미터, 왼쪽 높이 2미터, 아랫변 3과 6분의 1미터인 음영 사다리꼴 벽" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:340px;height:auto;display:block;margin:10px auto;font-family:inherit"><defs><pattern id="source62-wall-dots" width="2" height="2" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".95" fill="#111"/></pattern></defs><polygon points="75,55 220,55 265,175 75,175" fill="url(#source62-wall-dots)" stroke="#222" stroke-width="1.5"/><path d="M75 42 Q147 12 220 42" fill="none" stroke="#555" stroke-width="1" stroke-dasharray="2 4"/><text x="147" y="31" text-anchor="middle" font-size="15">2⅓ m</text><path d="M61 55 Q31 115 61 175" fill="none" stroke="#555" stroke-width="1" stroke-dasharray="2 4"/><text x="36" y="119" text-anchor="middle" font-size="15">2 m</text><path d="M75 189 Q170 220 265 189" fill="none" stroke="#555" stroke-width="1" stroke-dasharray="2 4"/><text x="170" y="216" text-anchor="middle" font-size="15">3⅙ m</text></svg>`;

  const originals = {
    "6-2s-u1-e2-mission-4": {
      prompt: P(`정현이의 시계는 하루에 ${F(1, 6)}분씩 빨라지고, 장훈이의 시계는 하루에 ${F(1, 10)}분씩 늦어진다. 두 사람의 시계가 5월 2일 낮 12시 정각에 정확한 시각을 가리키고 있었다면 두 사람의 시계가 처음으로 ${F(4, 15)}시간만큼 차이가 나는 때는 몇 월 며칠 몇 시인가?`),
      answer: "7월 1일 낮 12시",
      solution: P(`두 시계의 차이는 하루에 ${F(1, 6)}+${F(1, 10)}=${F(4, 15)}분씩 커진다. ${F(4, 15)}시간은 16분이므로 60일 뒤이며, 5월 2일 낮 12시에서 60일 뒤는 7월 1일 낮 12시이다.`),
      resultContract: "date-time"
    },
    "6-2s-u1-e3-example-4": {
      prompt: P(`다음을 계산하여라.`) + L(`2 − ${complexFraction("1", [1, 3, 5, 7, 9, 11, 13, 15].map(n => complexFraction(String(n), "17")).join(`<span style="padding:0 .08em">+</span>`))}`),
      answer: "111/64",
      solution: P(`${complexFraction("1", [1, 3, 5, 7, 9, 11, 13, 15].map(n => complexFraction(String(n), "17")).join(`<span style="padding:0 .08em">+</span>`))}=${complexFraction("64", "17")}이므로, ${complexFraction("1", complexFraction("64", "17"))}=${F(17, 64)}이다. 따라서 2−${F(17, 64)}=${F(111, 64)}이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e3-mission-1": {
      prompt: P(`가△나=${F("가+나", "가−나")}라고 할 때, 다음을 계산하여라.`) + L(`(${F(1, 3)}△${F(1, 4)})△${F(1, 5)}`),
      answer: "18/17",
      solution: P(`${F(1, 3)}△${F(1, 4)}=7이고, 7△${F(1, 5)}=${F(18, 17)}이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e3-mission-2": {
      prompt: P(`다음을 계산하여라.`) + L(`5+${complexFraction("1", `4+${complexFraction("1", `3+${complexFraction("1", "2")}`)}`)}`),
      answer: "5 7/30",
      solution: P(`3+${F(1, 2)}=${F(7, 2)}, 4+${F(2, 7)}=${F(30, 7)}이므로, 5+${F(7, 30)}=${M(5, 7, 30)}이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e3-mission-3": {
      prompt: P(`다음 식이 성립하도록 하는 자연수 ㉮와 ㉯를 정할 때, ㉮+㉯가 될 수 있는 수 중 가장 작은 수를 구하여라.`) + L(`21÷${F("㉮", 3)}=㉯`),
      answer: "16",
      solution: P(`㉮가 63의 약수일 때 ㉯=${F(63, "㉮")}이다. 자연수 순서쌍은 (1,63), (3,21), (7,9), (9,7), (21,3), (63,1)이고, ㉮+㉯의 가장 작은 값은 16이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e3-mission-4": {
      prompt: P(`수 카드 ${cards([2, 3, 5, 7])}을 한 번씩 모두 사용하여 (가분수)÷(진분수)를 만들려고 한다. 나눗셈의 몫이 가장 클 때의 몫을 구하여라.`),
      answer: "5 5/6",
      solution: P(`가장 큰 몫은 ${F(7, 2)}÷${F(3, 5)}=${F(35, 6)}=${M(5, 5, 6)}이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e3-mission-5": {
      prompt: P(`${M(1, 13, 14)}으로 나누어도 결과가 자연수가 되고, ${M(2, 4, 7)}로 나누어도 결과가 자연수가 되는 분수 중 가장 작은 분수를 구하여라.`),
      answer: "7 5/7",
      solution: P(`${M(1, 13, 14)}=${F(27, 14)}, ${M(2, 4, 7)}=${F(18, 7)}이다. 분자의 최소공배수는 27과 18의 최소공배수인 54이고, 분모의 최대공약수는 14와 7의 최대공약수인 7이다. 따라서 가장 작은 분수는 ${F(54, 7)}=${M(7, 5, 7)}이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e3-mission-6": {
      prompt: P(`㉠, ㉡, ㉢은 1부터 9까지의 서로 다른 자연수이고, ${F(4, "㉠")}, ${F(3, "㉡")}, ${F(2, "㉢")}는 모두 진분수이다. ${F(4, "㉠")}×${F(3, "㉡")}÷${F(2, "㉢")}=1일 때, 세 자리 수 ㉠㉡㉢은 얼마인가?`),
      answer: "946",
      solution: P(`㉠㉡=6×㉢을 만족하고 세 분수가 모두 진분수이며 세 수가 서로 다르도록 하는 수는 ㉠=9, ㉡=4, ㉢=6이다. 따라서 세 자리 수는 946이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-exploration": {
      prompt: P(`가로가 4m, 세로가 ${M(3, 5, 8)}m인 직사각형 모양의 벽을 칠하는 데 페인트를 ${M(2, 1, 6)}L 사용했다. 같은 방법으로 칠할 때, 26L의 페인트로 칠할 수 있는 벽의 넓이는 몇 m²인가?`),
      answer: "174m²",
      solution: P(`처음 벽의 넓이는 4×${M(3, 5, 8)}=${F(29, 2)}m²이다. 같은 비율로 26L의 페인트를 사용하면 ${F(29, 2)}×26÷${M(2, 1, 6)}=174m²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-example-1": {
      prompt: P(`1분 20초 동안 ${M(4, 2, 3)}L의 물이 나오는 수도가 있다. 이 수도에서 1분에 몇 L의 물이 나오는가? 또, 이 수도꼭지로 물 1L를 받으려면 몇 분이 걸리겠는가?`),
      answer: "3 1/2L/분, 2/7분",
      solution: P(`1분 20초는 ${F(4, 3)}분이므로 1분에 나오는 물은 ${M(4, 2, 3)}÷${F(4, 3)}=${F(7, 2)}L이다. 물 1L를 받는 데 걸리는 시간은 1÷${F(7, 2)}=${F(2, 7)}분이다.`),
      resultContract: "ordered-pair"
    },
    "6-2s-u1-e4-example-2": {
      prompt: P(`길이가 13cm인 양초에 불을 붙이고 ${M(1, 3, 5)}시간이 지난 후 남은 길이를 재어 보니 ${M(7, 2, 3)}cm였다. 남은 양초가 다 타는 데 걸리는 시간은 몇 시간 몇 분인가? (단, 양초가 타는 데 걸리는 시간은 일정하다.)`),
      answer: "2시간 18분",
      solution: P(`${M(1, 3, 5)}시간 동안 탄 길이는 13−${M(7, 2, 3)}=${F(16, 3)}cm이다. 남은 길이 ${M(7, 2, 3)}cm가 타는 데 걸리는 시간은 ${M(7, 2, 3)}÷(${F(16, 3)}÷${M(1, 3, 5)})=${F(23, 10)}시간, 즉 2시간 18분이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-example-3": {
      prompt: P(`${F(3, 5)}L의 휘발유로 ${M(9, 7, 10)}km를 달리는 자동차가 있다. 휘발유 32L를 넣은 후 291km를 달렸다면 자동차에 남은 휘발유는 몇 L인가?`),
      answer: "14L",
      solution: P(`291km는 ${M(9, 7, 10)}km의 30배이므로 사용한 휘발유는 ${F(3, 5)}×30=18L이다. 남은 휘발유는 32−18=14L이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-example-4": {
      prompt: P(`일정한 빠르기로 지선이는 ${M(1, 1, 7)}km를 가는 데 ${F(2, 5)}시간이 걸리고, 지나는 ${M(4, 1, 5)}km를 가는 데 ${M(3, 1, 2)}시간이 걸린다. 같은 빠르기로 두 사람이 같은 곳에서 동시에 출발하여 10km 떨어진 장소에 간다면 누가 몇 시간 몇 분 더 먼저 도착하겠는가?`),
      answer: "지선이가 4시간 50분 먼저",
      solution: P(`지선이가 10km를 가는 데는 3시간 30분, 지나는 8시간 20분이 걸린다. 따라서 지선이가 4시간 50분 먼저 도착한다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-mission-1": {
      prompt: P(`다음 그림과 같은 벽을 칠하는 데 페인트를 ${M(1, 1, 2)}L 사용하였다. 페인트 12L로 넓이가 90m²인 벽을 같은 방법으로 칠한다면 페인트가 칠해지지 않은 부분의 넓이는 몇 m²인가?`) + trapezoid,
      answer: "46m²",
      solution: P(`그림의 벽 넓이는 ( ${M(2, 1, 3)}+${M(3, 1, 6)} )×2÷2=5${F(1, 2)}m²이다. 페인트 12L로 칠할 수 있는 넓이는 5${F(1, 2)}×12÷${M(1, 1, 2)}=44m²이므로 칠해지지 않은 넓이는 90−44=46m²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-mission-2": {
      prompt: P(`길이가 ${F(9, 20)}km인 고속열차가 일정한 빠르기로 길이가 ${M(8, 1, 12)}km인 어떤 다리를 완전히 통과하는 데 ${M(2, 3, 5)}분이 걸렸다. 같은 빠르기로 이 열차가 1시간 30분 동안 달린 거리는 몇 km인지 기약분수로 나타내어라.`),
      answer: "295 5/13km",
      solution: P(`다리를 완전히 통과할 때 간 거리는 열차와 다리 길이의 합 ${F(128, 15)}km이다. 속력은 분당 ${F(128, 39)}km이고, 90분 동안 달린 거리는 ${F(3840, 13)}=${M(295, 5, 13)}km이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-mission-3": {
      prompt: P(`길이가 30cm인 양초가 있다. 이 양초에 불을 붙이고 ${M(1, 2, 3)}시간이 지난 후 남은 양초의 길이를 쟀더니 ${M(22, 1, 2)}cm였다. 몇 시간 몇 분이 더 지나면 남은 양초의 길이가 15cm로 되겠는가? (양초는 일정한 빠르기로 탄다.)`),
      answer: "1시간 40분",
      solution: P(`${M(1, 2, 3)}시간 동안 탄 길이는 30−${M(22, 1, 2)}=7${F(1, 2)}cm이다. 남은 길이가 15cm가 되려면 다시 7${F(1, 2)}cm가 타야 하므로 1시간 40분이 걸린다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-mission-4": {
      prompt: P(`${F(17, 20)}m²의 화단을 만드는 데 ${M(2, 4, 5)}kg의 거름이 필요하다. 거름 1.2kg의 가격이 1440원일 때, 17m²의 화단을 만드는 데 필요한 거름의 값은 얼마인가?`),
      answer: "67,200원",
      solution: P(`1m²에 필요한 거름은 ${M(2, 4, 5)}÷${F(17, 20)}kg이다. 17m²에는 56kg이 필요하고, 거름 1kg의 가격은 1440÷1.2=1200원이므로 56×1200=67,200원이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-mission-5": {
      prompt: P(`어떤 일을 하는 데 영명이는 9일 동안 전체의 ${F(3, 4)}을 하고, 민구는 15일 동안 전체의 ${F(5, 12)}을 한다. 이 빠르기로 영명이가 4일 동안 일을 한 후 민구가 일을 마치려고 한다. 민구는 며칠 동안 일을 해야 하는지 구하여라.`),
      answer: "24일",
      solution: P(`영명이는 하루에 전체 일의 ${F(1, 12)}을 하고 4일 동안 ${F(1, 3)}을 한다. 남은 일은 ${F(2, 3)}이고, 민구는 하루에 ${F(1, 36)}씩 하므로 24일이 걸린다.`),
      resultContract: "single-value"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH2?.items.find(entry => entry.sourceItemId === sourceItemId);
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...item,
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review?.independent === true,
      handwrittenAnswerMatches: review?.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 1단원 3차 대조 원문. 불일치 copy 후보는 고정 원문만 사용한다.
(function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}와 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;
  const L = body => `<div style="text-align:center">${body}</div>`;
  const numberLine = `<svg viewBox="0 0 560 82" role="img" aria-label="가, 나, 다, 라, 마가 표시된 수평선" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:560px;height:auto;display:block;margin:8px auto"><path d="M24 24H536" fill="none" stroke="#111" stroke-width="1.5"/><path d="M24 15V33M112 15V33M312 15V33M414 15V33M536 15V33" fill="none" stroke="#111" stroke-width="1.5"/><g fill="#111" font-family="inherit" font-size="16" text-anchor="middle"><text x="24" y="62">가</text><text x="112" y="62">나</text><text x="312" y="62">다</text><text x="414" y="62">라</text><text x="536" y="62">마</text></g></svg>`;

  const originals = {
    "6-2s-u1-e4-mission-6": {
      prompt: P(`형진이와 주희네 집은 4km 떨어져 있다. 두 사람이 각자의 집에서 서로의 집을 향해 동시에 출발한 후 형진이가 ${M(1, 3, 5)}km를 걸은 후 주희를 만났다. 주희는 2분 동안 ${F(16, 45)}km를 가는 빠르기로 걸었다면 두 사람이 만나는 데 걸리는 시간은 몇 분 몇 초인가?`),
      answer: "13분 30초",
      solution: P(`주희가 걸은 거리는 4−${M(1, 3, 5)}=${M(2, 2, 5)}km이다. 주희의 빠르기는 분당 ${F(16, 45)}÷2=${F(8, 45)}km이므로 만나는 데 걸린 시간은 ${M(2, 2, 5)}÷${F(8, 45)}=${F(27, 2)}분, 즉 13분 30초이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-exploration": {
      prompt: P(`길이가 다른 3개의 막대 ㉠, ㉡, ㉢을 물이 들어있는 물통에 수직으로 넣었더니 ㉠은 ${F(3, 7)}만큼, ㉡은 ${F(5, 8)}만큼 물에 잠겼다. ㉠과 ㉢의 길이의 합이 127cm이고, 막대 ㉡과 ㉢의 길이의 합이 116cm일 때 물통에 들어있는 물의 높이는 몇 cm인지 구하여라. (단, 막대의 두께는 생각하지 않는다.)`),
      answer: "15cm",
      solution: P(`㉠과 ㉢의 길이의 합과 ㉡과 ㉢의 길이의 차이는 127−116=11cm이다. 물의 높이를 □cm라 하면 ㉠의 길이는 □×${F(7, 3)}, ㉡의 길이는 □×${F(8, 5)}이므로 □×(${F(7, 3)}−${F(8, 5)})=11이다. 따라서 물의 높이는 15cm이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-example-1": {
      prompt: P(`하루를 낮과 밤으로 구분했을 때 어느 동짓날의 낮의 길이가 밤의 길이의 ${F(13, 19)}이라면 이날 밤의 길이는 몇 시간 몇 분인지 구하여라.`),
      answer: "14시간 15분",
      solution: P(`낮과 밤의 길이의 비는 13:19이므로 밤의 길이는 24×${F(19, 32)}=${F(57, 4)}시간이다. ${F(57, 4)}시간은 14시간 15분이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-example-2": {
      prompt: P(`직사각형의 한 변의 길이는 ${F(3, 4)}만큼 늘이고, 다른 한 변의 길이는 ${F(2, 7)}만큼 줄여서 새로운 직사각형을 만들었다. 나중 직사각형의 넓이가 280cm²일 때, 처음 직사각형 넓이는 얼마인가?`),
      answer: "224cm²",
      solution: P(`나중 직사각형의 넓이는 처음 넓이의 ${M(1, 1, 4)}×${F(5, 7)}=${F(5, 4)}배이다. 처음 넓이는 280÷${F(5, 4)}=224cm²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-example-3": {
      prompt: P(`가나네 학교의 작년 학생 수는 316명이었고, 올해 학생 수는 349명이다. 올해 남학생 수는 작년과 같고, 여학생 수는 작년 여학생 수보다 ${F(3, 14)}만큼 늘었다. 올해 가나네 학교의 남학생은 몇 명인지 구하여라.`),
      answer: "162명",
      solution: P(`올해 늘어난 학생 수는 여학생 수가 늘어난 수와 같으므로 349−316=33명이다. 작년 여학생 수의 ${F(3, 14)}가 33명이므로 작년 여학생 수는 154명이고, 작년 남학생 수는 316−154=162명이다. 올해 남학생 수는 작년과 같으므로 162명이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-example-4": {
      prompt: P(`다음 그림에서 나와 다 사이의 거리는 가와 나 사이의 거리의 ${M(2, 1, 3)}배이고, 다와 라 사이의 거리는 가와 나 사이의 거리의 ${M(1, 1, 3)}배이다. 가와 라 사이의 거리는 28m이고 다와 마 사이의 거리는 16m일 때, 가와 마 사이의 거리는 몇 m인가?`) + numberLine,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u1-e5-mission-1": {
      prompt: P(`장훈이가 잡은 붕어를 머리, 몸통, 꼬리로 나누어 비교하였더니 머리 길이는 전체의 ${F(2, 9)}, 꼬리의 길이는 머리 길이의 ${F(3, 4)}이다. 몸통의 길이가 ${M(23, 3, 8)}cm일 때, 장훈이가 잡은 붕어의 길이는 몇 cm인가?`),
      answer: "38 1/4cm",
      solution: P(`꼬리의 길이는 전체 길이의 ${F(2, 9)}×${F(3, 4)}=${F(1, 6)}이다. 따라서 몸통은 전체 길이의 1−${F(2, 9)}−${F(1, 6)}=${F(11, 18)}이다. 전체 길이는 ${M(23, 3, 8)}÷${F(11, 18)}=${M(38, 1, 4)}cm이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-mission-2": {
      prompt: P(`다음은 민아의 국어, 수학, 과학 점수에 대한 설명이다. 세 과목 점수의 평균이 84점이라면 수학 점수는 몇 점인지 구하여라.`) + `<p>• 국어 점수는 수학 점수의 ${F(3, 4)}배이다.</p><p>• 과학 점수는 국어 점수의 ${M(1, 1, 6)}배이다.</p>`,
      answer: "96점",
      solution: P(`수학 점수를 □점이라 하면 국어 점수는 □×${F(3, 4)}점, 과학 점수는 □×${F(3, 4)}×${M(1, 1, 6)}=□×${F(7, 8)}점이다. 세 점수의 합은 84×3=252점이므로 □+□×${F(3, 4)}+□×${F(7, 8)}=252이다. 따라서 수학 점수는 96점이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-mission-3": {
      prompt: P(`어느 꽃집에 있는 장미 수는 카네이션 수의 ${M(1, 2, 3)}배이다. 카네이션의 ${F(1, 3)}은 팔았고 나머지의 ${F(3, 4)}은 시들어서 버렸다. 장미의 ${F(3, 5)}을 팔고 남은 카네이션과 장미의 수를 세어 보았더니 모두 45송이였다. 이 꽃집에 처음 있던 장미와 카네이션은 모두 몇 송이인가?`),
      answer: "144송이",
      solution: P(`처음 카네이션 수를 □송이라 하면 남은 카네이션은 □×${F(2, 3)}×${F(1, 4)}=□×${F(1, 6)}송이다. 장미는 □×${M(1, 2, 3)}이고, 남은 장미는 □×${M(1, 2, 3)}×${F(2, 5)}=□×${F(2, 3)}송이다. 남은 수가 45송이이므로 □×(${F(1, 6)}+${F(2, 3)})=45, 처음 카네이션은 54송이, 장미는 90송이다. 합은 144송이이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-mission-4": {
      prompt: P(`직사각형 모양의 땅이 있다. 이 땅의 가로를 ${F(4, 5)}배로 줄이고, 세로를 ${F(6, 5)}배로 늘이면 넓이가 120m²가 된다. 처음 땅의 가로를 ${F(3, 5)}배로 줄이고, 세로를 ${F(7, 5)}배로 늘이면 넓이는 몇 m²인가?`),
      answer: "105m²",
      solution: P(`첫 번째 변형 뒤 넓이는 처음 넓이의 ${F(4, 5)}×${F(6, 5)}=${F(24, 25)}배이므로 처음 넓이는 120÷${F(24, 25)}=125m²이다. 두 번째 변형 뒤 넓이는 125×${F(3, 5)}×${F(7, 5)}=105m²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-mission-5": {
      prompt: P(`두 개의 공 ㉮, ㉯를 같은 높이에서 수직으로 바닥에 떨어뜨렸다. ㉮는 떨어진 높이의 ${F(1, 2)}만큼 튀어 오르고 ㉯는 떨어진 높이의 ${F(1, 5)}만큼 튀어 오른다. 두 공 ㉮, ㉯가 두 번째로 튀어 오른 높이의 차가 ${M(1, 2, 5)}m일 때, 처음 공을 떨어뜨린 높이는 몇 m인지 기약분수로 나타내어라.`),
      answer: "6 2/3m",
      solution: P(`처음 높이를 □m라 하면 두 번째로 튀어 오른 높이의 차는 □×${F(1, 2)}×${F(1, 2)}−□×${F(1, 5)}×${F(1, 5)}=□×${F(21, 100)}이다. □×${F(21, 100)}=${M(1, 2, 5)}이므로 처음 높이는 ${M(6, 2, 3)}m이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-mission-6": {
      prompt: P(`어느 자동차가 1시간 25분 동안 ${M(70, 5, 6)}km를 가는 빠르기로 일정하게 가다가, 중간에 빠르기를 반으로 줄였더니 줄이기 전 빠르기로 갔을 때 도착해야 할 시각보다 30분 늦게 도착하였다. 간 거리가 모두 75km일 때, 중간에 속도를 줄인 빠르기로 간 거리는 몇 km인가?`),
      answer: "25km",
      solution: P(`빠르기를 줄이기 전 속력은 ${M(70, 5, 6)}÷${F(17, 12)}=50km/h이다. 빠르기를 반으로 줄여 간 거리만큼 이동 시간이 늘어난다. 30분 동안 50km/h로 갈 수 있는 거리는 25km이므로, 중간에 속도를 줄인 빠르기로 간 거리는 25km이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e6-exploration": {
      prompt: P(`어느 밀가루 공장에서 밀가루 4포대를 생산하는 데 ${M(6, 2, 3)}시간이 걸린다고 한다. 한 포대에 들어있는 밀가루의 무게는 ${M(9, 2, 5)}kg이다. 어느 제빵 회사에서 빵을 만드는 데 밀가루 1156.2kg이 필요해서 이 공장에 주문하였다. 이 공장에서 제빵 회사에 필요한 밀가루를 생산하는 데 걸리는 시간은 모두 몇 시간인가?`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u1-e6-example-1": {
      prompt: P(`㉠을 ㉡으로 나눈 몫은 3.2이고, ㉠을 ㉢으로 나눈 몫은 ${F(4, 5)}이다. 이때 ㉢을 ㉡으로 나눈 몫을 구하여라.`),
      answer: "4",
      solution: P(`㉠÷㉡=3.2이고 ㉠÷㉢=${F(4, 5)}이다. 따라서 ㉢÷㉡=(㉠÷㉡)÷(㉠÷㉢)=3.2÷${F(4, 5)}=4이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e6-example-2": {
      prompt: P(`물통에 물이 ${F(2, 5)}만큼 들어있다. 이 물통에 나머지의 ${F(3, 4)}만큼 물을 채운 다음, 3.5L의 물을 더 넣었더니 남은 부분이 전체의 ${F(1, 10)}이 되었다. 이 물통의 들이는 몇 L인가?`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u1-e6-example-3": {
      prompt: P(`작년에 민호네 학교의 6학년 남학생 수는 여학생 수의 ${F(3, 4)}이었다. 올해에는 6학년 남학생이 4%, 여학생이 3% 증가하여 전체 6학년 학생 수는 362명이 되었다. 올해 6학년 남학생 수를 구하여라.`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u1-e6-example-4": {
      prompt: P(`㉠, ㉡, ㉢, ㉣은 모두 0보다 큰 수이고, 다음 네 식의 계산 결과는 모두 같다. ㉠, ㉡, ㉢, ㉣을 비교하여 큰 수부터 차례로 기호를 써라.`) + P(`㉠ × ${F(3, 5)} ÷ 1.6,　㉡ ÷ 0.3 × ${M(1, 7, 8)},　㉢ × 0.25 × ${M(2, 2, 3)},　㉣ ÷ ${F(4, 5)} ÷ 1.2`),
      answer: "",
      solution: "",
      resultContract: "ordered-list"
    },
    "6-2s-u1-e6-mission-1": {
      prompt: P(`다음을 계산하여라.`) + `<p>(1) 0.75 ÷ (${F(1, 2)} + 0.125) × ${M(6, 1, 4)} − ${M(3, 1, 2)}</p><p>(2) {1 − (${F(1, 2)} + ${F(1, 3)}) × (0.25 + 0.2)} ÷ ${F(1, 6)}</p><p>(3) 0.64 ÷ [${M(2, 8, 21)} × {${M(4, 1, 3)} ÷ (${M(1, 6, 7)} × ${M(3, 1, 3)}) − 0.6} − ${F(3, 14)}]</p>`,
      answer: "4; 15/4; 672/25",
      solution: P(`(1) 0.75÷0.625×6.25−3.5=4이다. (2) 1−${F(5, 6)}×${F(9, 20)}=${F(5, 8)}이므로 ${F(5, 8)}÷${F(1, 6)}=${F(15, 4)}이다. (3) 괄호 안은 ${F(7, 10)}−${F(3, 5)}=${F(1, 10)}이고, 대괄호 안은 ${F(50, 21)}×${F(1, 10)}−${F(3, 14)}=${F(1, 42)}이다. 따라서 ${F(16, 25)}÷${F(1, 42)}=${F(672, 25)}이다.`),
      resultContract: "multi-part"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH3?.items.find(entry => entry.sourceItemId === sourceItemId);
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...item,
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review?.independent === true,
      handwrittenAnswerMatches: review?.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 4. 확인된 원문만 고정 문항으로 제공한다.
(function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}와 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;
  const fractionText = (n, d) => `${n}/${d}`;
  const sourceId = n => `6-2s-u1-practice-${n}-original`;
  const svgFraction = (x, y, n, d) => `<g fill="#111" font-family="inherit" font-size="16" text-anchor="middle"><text x="${x}" y="${y}">${n}</text><path d="M${x - 11} ${y + 4}H${x + 11}" stroke="#111" stroke-width="1.2"/><text x="${x}" y="${y + 21}">${d}</text></g>`;
  const svgMixed = (x, y, w, n, d) => `<g fill="#111" font-family="inherit" font-size="16" text-anchor="middle"><text x="${x - 14}" y="${y + 6}">${w}</text><text x="${x + 8}" y="${y - 3}">${n}</text><path d="M${x + 1} ${y + 1}H${x + 16}" stroke="#111" stroke-width="1.2"/><text x="${x + 8}" y="${y + 17}">${d}</text></g>`;

  function numberLine4() {
    const x0 = 42, step = 78, y = 54;
    const ticks = Array.from({ length: 8 }, (_, i) => {
      const x = x0 + step * i;
      return `<path d="M${x} ${y - 9}V${y + 10}"/>`;
    }).join("");
    const arcs = Array.from({ length: 7 }, (_, i) => {
      const x = x0 + step * i;
      return `<path d="M${x} ${y - 2} Q${x + step / 2} ${y - 35} ${x + step} ${y - 2}"/>`;
    }).join("");
    const pointX = x0 + step * 5;
    return `<svg viewBox="0 0 700 140" role="img" aria-label="8/25부터 3/5까지 같은 간격으로 나눈 수직선과 표시점" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:700px;height:auto;display:block;margin:10px auto"><g fill="none" stroke="#111" stroke-width="1.6"><path d="M${x0} ${y}H${x0 + step * 7}"/>${ticks}${arcs}<path d="M${pointX} ${y + 11}V${y + 30}"/></g>${svgFraction(x0, y + 53, 8, 25)}<text x="${pointX}" y="${y + 55}" fill="#111" font-family="inherit" font-size="18" text-anchor="middle">㉠</text>${svgFraction(x0 + step * 7, y + 53, 3, 5)}</svg>`;
  }

  function numberLine5() {
    const x0 = 45, step = 58, y = 44;
    const ticks = Array.from({ length: 11 }, (_, i) => {
      const x = x0 + step * i;
      return `<path d="M${x} ${y - 9}V${y + 9}"/>`;
    }).join("");
    const arcs = Array.from({ length: 10 }, (_, i) => {
      const x = x0 + step * i;
      return `<path d="M${x} ${y - 2} Q${x + step / 2} ${y - 22} ${x + step} ${y - 2}"/>`;
    }).join("");
    const xOf = i => x0 + step * i;
    return `<svg viewBox="0 0 720 145" role="img" aria-label="양쪽에 화살표가 있고 같은 간격의 눈금과 기호 및 수가 표시된 수직선" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:720px;height:auto;display:block;margin:10px auto"><g fill="none" stroke="#111" stroke-width="1.6"><path d="M20 ${y}H680M20 ${y}l10 -5v10zM680 ${y}l-10 -5v10z"/>${ticks}${arcs}</g>${svgMixed(xOf(1), y + 58, 3, 7, 40)}<text x="${xOf(3)}" y="${y + 88}" fill="#111" font-family="inherit" font-size="17" text-anchor="middle">㉠</text><text x="${xOf(6)}" y="${y + 88}" fill="#111" font-family="inherit" font-size="17" text-anchor="middle">㉡</text>${svgMixed(xOf(7), y + 58, 3, 1, 4)}<text x="${xOf(9)}" y="${y + 88}" fill="#111" font-family="inherit" font-size="17" text-anchor="middle">㉢</text></svg>`;
  }

  function tape14() {
    return `<svg viewBox="0 0 620 150" role="img" aria-label="양쪽의 흰 부분과 가운데 색칠한 부분으로 이루어진 색 테이프" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:620px;height:auto;display:block;margin:10px auto"><path d="M55 46 Q310 0 565 46" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="2 4"/><text x="310" y="34" text-anchor="middle" font-size="17" font-family="inherit">전체 길이</text><rect x="55" y="54" width="90" height="44" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="145" y="54" width="354" height="44" fill="#111" stroke="#111" stroke-width="1.4"/><rect x="499" y="54" width="66" height="44" fill="#fff" stroke="#111" stroke-width="1.4"/><text x="100" y="126" text-anchor="middle" font-size="17" font-family="inherit">22 cm</text><text x="532" y="126" text-anchor="middle" font-size="17" font-family="inherit">12 cm</text></svg>`;
  }

  function tape15() {
    const startX = 46, width = 500, topY = 22, rowHeight = 36;
    const divisions = (count, y) => Array.from({ length: count + 1 }, (_, i) => `<path d="M${startX + i * width / count} ${y}V${y + rowHeight}"/>`).join("");
    return `<svg viewBox="0 0 600 170" role="img" aria-label="같은 길이의 색 테이프를 세 부분, 다섯 부분, 일곱 부분으로 나눈 세 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:600px;height:auto;display:block;margin:10px auto"><g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="${startX}" y="${topY}" width="${width}" height="${rowHeight}"/><rect x="${startX}" y="${topY + 52}" width="${width}" height="${rowHeight}"/><rect x="${startX}" y="${topY + 104}" width="${width}" height="${rowHeight}"/></g><g fill="none" stroke="#111" stroke-width="1.2">${divisions(3, topY)}${divisions(5, topY + 52)}${divisions(7, topY + 104)}</g></svg>`;
  }

  const originals = {
    "6-2s-u1-e6-mission-2": {
      prompt: P(`${M(50, 2, 5)}kg의 콩을 한 봉지에 2.1kg씩 나누어 담아 9봉지를 만들고, 나머지는 한 봉지에 ${M(3, 1, 2)}kg씩 담아 몇 봉지를 만들었더니 남은 콩이 없었다. ${M(3, 1, 2)}kg씩 들어있는 콩은 몇 봉지인지 구하여라.`),
      answer: "9봉지",
      solution: P(`처음 콩의 양에서 2.1kg씩 담은 9봉지의 양을 빼면 ${M(31, 1, 2)}kg이다. ${M(31, 1, 2)}÷${M(3, 1, 2)}=9이므로 ${M(3, 1, 2)}kg씩 담은 봉지는 9봉지이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e6-mission-3": {
      prompt: P(`꽃밭 전체의 0.375에는 국화를 심고, 나머지의 ${F(1, 3)}에는 장미를 심고, 그 나머지의 40%에는 튤립을 심었습니다. 아무것도 심지 않은 꽃밭의 넓이가 12.5m²라면 전체 꽃밭의 넓이는 얼마인가?`),
      answer: "50m²",
      solution: P(`국화를 심고 남은 부분은 ${F(5, 8)}이고, 장미를 심고 남은 부분은 ${F(5, 8)}×${F(2, 3)}=${F(5, 12)}이다. 이 부분의 40%인 ${F(1, 6)}에 튤립을 심었으므로 아무것도 심지 않은 부분은 ${F(1, 4)}이다. 전체 넓이는 12.5÷${F(1, 4)}=50m²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e6-mission-4": {
      prompt: P(`2분 20초 동안 3.5km를 달리는 자동차가 있다. 이 자동차가 ${M(47, 1, 4)}km를 달리는 데 5.4L의 휘발유를 사용했다면 같은 빠르기로 ${F(2, 3)}시간 동안 달리는 데 필요한 휘발유는 몇 L인가?`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u1-e6-mission-5": {
      prompt: P(`어느 마름모의 두 대각선의 길이를 각각 0.8배, ${M(1, 1, 5)}배 하였더니 넓이가 처음보다 5.3cm² 줄었다. 처음 마름모의 한 대각선의 길이가 ${M(10, 3, 5)}cm일 때, 다른 대각선의 길이를 구하여라.`),
      answer: "25cm",
      solution: P(`두 대각선의 곱은 처음의 0.8×${M(1, 1, 5)}=0.96배가 된다. 넓이 감소량은 처음 넓이의 0.04이므로 처음 넓이는 5.3÷0.04=132.5cm²이다. 마름모의 넓이는 두 대각선의 곱의 절반이므로 다른 대각선의 길이는 2×132.5÷${M(10, 3, 5)}=25cm이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e6-mission-6": {
      prompt: P(`어느 높이에서 공 ㉠, ㉡은 각각 떨어진 높이의 0.3, ${F(2, 5)}만큼 다시 튀어 오른다고 한다. 두 개의 공을 같은 높이에서 떨어뜨려 두 번째에 튀어 오른 높이의 차가 3.64cm이면, 처음 공을 떨어뜨린 높이는 몇 cm인가?`),
      answer: "52cm",
      solution: P(`처음 높이를 □cm라 하면 두 번째로 튀어 오른 높이의 차는 □×(0.4²−0.3²)=□×0.07이다. 따라서 □=3.64÷0.07=52이므로 처음 높이는 52cm이다.`),
      resultContract: "single-value"
    },
    [sourceId(1)]: {
      prompt: P("다음을 계산하여라.") + `<div>(1) ${M(7, 1, 4)}×2÷6</div><div>(2) ${F(4, 9)}÷4×18</div><div>(3) ${F(3, 8)}÷${F(5, 7)}÷${F(6, 11)}</div><div>(4) ${F(8, 9)}÷(${F(3, 7)}÷${M(1, 2, 5)})</div><div>(5) ${F(2, 3)}÷(${F(5, 6)}÷${F(3, 8)})+${F(3, 4)}÷(${F(5, 16)}÷${F(7, 12)})</div><div>(6) ${M(4, 2, 11)}÷${M(2, 7, 8)}×${F(11, 20)}÷(${M(5, 5, 8)}÷${M(4, 1, 2)})</div><div>(7) (${F(3, 4)}−${F(3, 8)})÷(${F(1, 63)}÷${F(3, 7)}÷${F(4, 81)})</div>`,
      answer: "",
      solution: "",
      resultContract: "multi-part"
    },
    [sourceId(2)]: {
      prompt: P("다음에서 계산 결과가 큰 순서대로 기호를 써라.") + `<div>㉠ 4÷${F(1, 8)}　 ㉡ 10÷${F(15, 16)}　 ㉢ ${F(3, 8)}÷${F(7, 8)}</div><div>㉣ ${F(3, 4)}÷${F(1, 2)}　 ㉤ ${F(5, 9)}÷${F(3, 5)}　 ㉥ ${F(7, 12)}÷${F(5, 6)}</div>`,
      answer: "㉠, ㉡, ㉣, ㉤, ㉥, ㉢",
      solution: P(`각 계산 결과는 ㉠ 32, ㉡ ${fractionText(32, 3)}, ㉢ ${fractionText(3, 7)}, ㉣ ${fractionText(3, 2)}, ㉤ ${fractionText(25, 27)}, ㉥ ${fractionText(7, 10)}이다. 큰 순서대로 쓰면 ㉠, ㉡, ㉣, ㉤, ㉥, ㉢이다.`),
      resultContract: "ordered-list"
    },
    [sourceId(3)]: {
      prompt: P("다음을 계산한 결과가 모두 같다고 할 때, A, B, C, D를 큰 것부터 차례로 나열하여라.") + `<div>A÷${M(1, 4, 5)}　 B×${F(4, 7)}　 C÷${M(1, 2, 3)}　 D×${F(5, 8)}</div>`,
      answer: "A, B, C, D",
      solution: P(`공통 계산 결과를 □라 하면 A=□×${M(1, 4, 5)}, B=□÷${F(4, 7)}, C=□×${M(1, 2, 3)}, D=□÷${F(5, 8)}이다. 각각의 계수는 ${F(9, 5)}, ${F(7, 4)}, ${F(5, 3)}, ${F(8, 5)}이므로 A>B>C>D이다.`),
      resultContract: "ordered-list"
    },
    [sourceId(4)]: {
      prompt: P(`다음 수직선에서 ㉠÷${F(12, 25)}의 값을 기약분수로 나타내어라.`) + numberLine4(),
      answer: "13/12",
      solution: P(`8/25부터 3/5까지는 7/25 차이이고, 수직선은 이를 7등분하였다. 표시된 점은 8/25에서 다섯 칸 오른쪽이므로 ㉠=8/25+5/25=13/25이다. 따라서 ㉠÷12/25=13/12이다.`),
      resultContract: "single-value"
    },
    [sourceId(5)]: {
      prompt: P("다음 수직선에서 ㉠×㉡÷㉢의 값을 구하여라.") + numberLine5(),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    [sourceId(6)]: {
      prompt: P(`㉮★㉯=(㉮−㉯)÷㉯라고 할 때 다음을 계산하여라.`) + `<div style="text-align:center">${F(14, 9)}★${F(1, 3)}</div>`,
      answer: "3 2/3",
      solution: P(`(${F(14, 9)}−${F(1, 3)})÷${F(1, 3)}=${F(11, 9)}÷${F(1, 3)}=${F(11, 3)}=3 2/3이다.`),
      resultContract: "single-value"
    },
    [sourceId(7)]: {
      prompt: P(`㉠=${M(2, 1, 3)}, ㉡=${M(3, 1, 5)}, ㉢=${F(8, 5)}일 때, 다음을 계산하여라.`) + `<div style="text-align:center">(㉠÷㉡)÷(㉢÷㉠)</div>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    [sourceId(8)]: {
      prompt: P(`${F(13, 6)}의 분모와 분자에 각각 어떤 수를 더한 후 ${F(4, 5)}를 곱하였더니 ${F(16, 15)}이 되었다. 어떤 수를 더했는지 구하여라.`),
      answer: "15",
      solution: P(`어떤 수를 □라 하면 (${F(13, 1)}+□)/(${F(6, 1)}+□)×${F(4, 5)}=${F(16, 15)}이다. 양변을 정리하면 3(13+□)=4(6+□)이므로 □=15이다.`),
      resultContract: "single-value"
    },
    [sourceId(9)]: {
      prompt: P(`${F(12, 35)}를 어떤 수로 나누어야 할 것을 잘못하여 어떤 수로 곱하였더니 ${F(6, 7)}이 되었다. 바르게 계산하면 얼마인지 기약분수로 나타내어라.`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    [sourceId(10)]: {
      prompt: P("㉡에 알맞은 기약분수를 구하여라.") + `<div style="text-align:center">12÷${F(8, 11)}=㉠　　${F(9, 8)}÷㉠=㉡</div>`,
      answer: "3/44",
      solution: P(`㉠=12÷${F(8, 11)}=${F(33, 2)}이다. 따라서 ㉡=${F(9, 8)}÷${F(33, 2)}=${F(3, 44)}이다.`),
      resultContract: "single-value"
    },
    [sourceId(11)]: {
      prompt: P("□ 안에 들어갈 수 있는 자연수를 모두 더한 값을 구하여라.") + `<div style="text-align:center">${F(9, 20)}÷${F(1, 5)} &lt; ${M(2, 1, 4)}÷${F("□", 4)}</div>`,
      answer: "6",
      solution: P(`왼쪽은 9/4이고 오른쪽은 9/□이다. 부등식이 성립하는 자연수는 1, 2, 3이므로 그 합은 6이다.`),
      resultContract: "single-value"
    },
    [sourceId(12)]: {
      prompt: P(`서로 다른 두 수 가, 나가 있다. 가의 ${F(1, 3)}배는 나의 ${F(4, 5)}배와 같고 가와 나의 차는 21일 때, 가와 나의 합을 구하여라.`),
      answer: "51",
      solution: P(`가/3=4나/5이므로 가:나는 12:5이다. 두 수의 차 7칸이 21이므로 한 칸은 3이다. 합은 17×3=51이다.`),
      resultContract: "single-value"
    },
    [sourceId(13)]: {
      prompt: P("다음에 □는 어떤 분수를 나타낸다. 계산 결과가 큰 순서대로 기호를 써라.") + `<div>㉠=□×${F(5, 12)}÷${M(1, 5, 6)}　 ㉡=□÷${M(3, 2, 5)}÷${F(9, 34)}</div><div>㉢=□÷${F(5, 9)}×${F(5, 6)}　 ㉣=□÷${M(2, 2, 7)}×${F(8, 21)}</div>`,
      answer: "",
      solution: "",
      resultContract: "ordered-list"
    },
    [sourceId(14)]: {
      prompt: P(`색칠한 부분은 색 테이프 전체 길이의 ${F(7, 12)}이다. 이 색 테이프의 전체 길이는 몇 cm인가?`) + tape14(),
      answer: "81.6cm",
      solution: P(`색칠하지 않은 부분은 전체의 5/12이고 길이는 22+12=34cm이다. 전체 길이는 34÷${F(5, 12)}=81.6cm이다.`),
      resultContract: "single-value"
    },
    [sourceId(15)]: {
      prompt: P("세빈이가 가진 색 테이프를 5등분한 것 중 한 개와 3등분한 것 중 한 개의 길이는 14cm 차이가 난다. 이 색 테이프를 7등분한 것 중 한 개와 5등분한 것 중 한 개의 차이는 몇 cm인가?") + tape15(),
      answer: "6cm",
      solution: P(`전체 길이를 □cm라 하면 □/3−□/5=14이다. 따라서 전체 길이는 105cm이고, 구하는 차는 105×(1/5−1/7)=6cm이다.`),
      resultContract: "single-value"
    },
    [sourceId(16)]: {
      prompt: P(`길이가 62m인 열차가 길이가 570m인 터널을 통과하는 데 터널에 들어가는 순간부터 달리던 빠르기의 ${F(2, 5)}로 줄여서 달렸더니 터널을 완전히 빠져나오는 데 40초가 걸렸다. 이 열차가 빠르기를 줄이기 전에는 1시간에 몇 km를 달렸겠는가?`),
      answer: "142.2km/h",
      solution: P(`열차가 터널을 완전히 빠져나올 때까지 간 거리는 62+570=632m이다. 줄인 뒤 속력은 632÷40=15.8m/s이고, 줄이기 전 속력은 15.8÷${F(2, 5)}=39.5m/s이다. 이를 시속으로 바꾸면 39.5×3.6=142.2km/h이다.`),
      resultContract: "single-value"
    },
    [sourceId(17)]: {
      prompt: P(`어떤 그릇에 물을 가득 채워 4번 부었더니 5L가 되었다. 이 그릇을 사용하여 들이가 ${M(7, 2, 9)}L인 빈 수조에 물을 가득 채우려면 적어도 몇 번 부어야 하는지 구하여라.`),
      answer: "6번",
      solution: P(`그릇 한 번의 양은 5÷4=5/4L이다. 필요한 횟수는 ${M(7, 2, 9)}÷${F(5, 4)}=52/9회이므로 적어도 6번 부어야 한다.`),
      resultContract: "single-value"
    },
    [sourceId(18)]: {
      prompt: P(`한 상자에 5kg씩 굴이 들어있는 상자가 6개 있다. 굴을 한 봉지에 ${M(1, 4, 5)}kg씩 담아서 4000원씩 받고 팔려고 한다. 봉지에 담은 굴을 모두 판다면 받을 수 있는 금액은 얼마인가?`),
      answer: "64000원",
      solution: P(`굴은 모두 5×6=30kg이다. ${M(1, 4, 5)}kg씩 담으면 16봉지를 만들 수 있으므로 받을 금액은 16×4000=64000원이다.`),
      resultContract: "single-value"
    },
    [sourceId(19)]: {
      prompt: P(`가로가 ${M(2, 1, 3)}m인 직사각형 모양의 꽃밭의 ${F(2, 5)}에 무궁화를 심었는데, 그 넓이는 ${M(1, 3, 4)}m²이다. 꽃밭의 세로가 ㉠/㉡m일 때, ㉠×㉡의 값은 얼마인가? 단, ㉠/㉡은 기약분수이다.`),
      answer: "120",
      solution: P(`꽃밭 전체 넓이는 ${M(1, 3, 4)}÷${F(2, 5)}=35/8m²이다. 세로는 35/8÷7/3=15/8m이므로 ㉠×㉡=15×8=120이다.`),
      resultContract: "single-value"
    },
    [sourceId(20)]: {
      prompt: P(`수빈이의 시계는 하루에 ${F(1, 3)}분씩 빨라지고, 동주의 시계는 하루에 ${F(1, 5)}분씩 느려진다고 한다. 3월 2일 낮 12시에 두 사람의 시계를 정확히 맞추었다면 두 사람의 시계가 ${F(2, 5)}시간만큼 차이가 나게 될 때는 몇 월 며칠 몇 시인가?`),
      answer: "4월 16일 낮 12시",
      solution: P(`하루에 두 시계의 차이는 1/3+1/5=8/15분씩 커진다. 2/5시간은 24분이므로 24÷8/15=45일 뒤이다. 3월 2일 낮 12시에서 45일 뒤는 4월 16일 낮 12시이다.`),
      resultContract: "single-value"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH4?.items.find(entry => entry.sourceItemId === sourceItemId);
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...item,
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review?.independent === true,
      handwrittenAnswerMatches: review?.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 5. 직접 대조한 원문만 등록한다.
(function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}와 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;

  function rhombus() {
    return `<svg viewBox="0 0 360 220" role="img" aria-label="대각선이 그려진 점무늬 마름모" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:360px;height:auto;display:block;margin:10px auto"><defs><pattern id="source62-u1-p23-dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".7" fill="#222"/></pattern></defs><polygon points="38,110 180,30 322,110 180,190" fill="url(#source62-u1-p23-dots)" stroke="#222" stroke-width="1.5"/><path d="M38 110H322M180 30V190" fill="none" stroke="#222" stroke-width="1.1"/><text x="180" y="216" text-anchor="middle" font-size="17" font-family="inherit">8¾ cm</text></svg>`;
  }

  function parallelogramAndTrapezoid() {
    const fraction = (x, y, numerator, denominator) => `<g fill="#111" font-family="inherit" font-size="17" text-anchor="middle"><text x="${x}" y="${y}">${numerator}</text><path d="M${x - 10} ${y + 4}H${x + 10}" stroke="#111" stroke-width="1"/><text x="${x}" y="${y + 22}">${denominator}</text><text x="${x + 23}" y="${y + 17}">m</text></g>`;
    return `<svg viewBox="0 0 600 270" role="img" aria-label="밑변과 높이가 표시된 평행사변형 가와 사다리꼴 나" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:600px;height:auto;display:block;margin:10px auto"><g fill="none" stroke="#222" stroke-width="1.5"><path d="M35 175L105 45H225L155 175Z"/><path d="M210 175V45M201 175H210V166" stroke-dasharray="2 3"/><path d="M380 175L430 78H500L550 175Z"/><path d="M465 78V175M455 175H465V165" stroke-dasharray="2 3"/></g>${fraction(130, 207, 5, 12)}${fraction(237, 102, 3, 5)}${fraction(465, 52, 3, 8)}${fraction(465, 207, 7, 8)}<g fill="#111" font-family="inherit" font-size="18" text-anchor="middle"><text x="130" y="28">가</text><text x="465" y="28">나</text></g></svg>`;
  }

  function overlappingSquares() {
    return `<svg viewBox="0 0 430 300" role="img" aria-label="점무늬 ㉡ 정사각형과 ㉠ 정사각형이 겹쳐 있고 교집합에 ㉢이 표시된 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:430px;height:auto;display:block;margin:10px auto"><defs><pattern id="source62-u1-p25-dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".7" fill="#333"/></pattern></defs><g transform="rotate(-28 155 150)"><rect x="65" y="60" width="180" height="180" fill="#fff" stroke="#222" stroke-width="1.5"/></g><g transform="rotate(18 250 150)"><rect x="160" y="60" width="180" height="180" fill="url(#source62-u1-p25-dots)" stroke="#222" stroke-width="1.5"/></g><g fill="#fff" stroke="#222" stroke-width="1"><circle cx="103" cy="152" r="14"/><circle cx="218" cy="147" r="14"/><circle cx="324" cy="155" r="14"/></g><g fill="#111" font-family="inherit" font-size="14" text-anchor="middle" dominant-baseline="central"><text x="103" y="152">㉠</text><text x="218" y="147">㉢</text><text x="324" y="155">㉡</text></g></svg>`;
  }

  const originals = {
    "6-2s-u1-practice-21-original": {
      prompt: P(`어느 장난감 공장에서 한 사람이 장난감 한 개를 만드는 데 ${F(7, 9)}시간이 걸린다고 한다. 3명이 하루에 ${M(4, 2, 3)}시간씩 6일 동안 만든다면 몇 개의 장난감을 만들 수 있겠는가? (단, 3명이 일을 하는 빠르기는 같다.)`),
      answer: "108개",
      solution: P(`한 사람이 장난감 한 개를 만드는 데 ${F(7, 9)}시간이 걸리므로, 3명이 6일 동안 일한 시간으로 만들 수 있는 장난감 수를 계산한다. 3×${M(4, 2, 3)}×6÷${F(7, 9)}이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-practice-22-original": {
      prompt: P(`빈 욕조에 수도를 틀어 놓고 14분 후에 보았더니 전체의 ${F(1, 4)}만큼 물이 찼다. 같은 크기의 욕조에 전체의 ${F(3, 8)}만큼 물을 채우려면 몇 분 동안 수도를 틀어야 하는가? (단, 수도에서 나오는 물의 양은 일정하다.)`),
      answer: "21분",
      solution: P(`14분 동안 전체의 ${F(1, 4)}가 채워지므로 전체를 채우는 데 걸리는 시간에 대한 비례식으로 ${F(3, 8)}를 채우는 시간을 구한다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-practice-23-original": {
      prompt: P(`다음 그림에서 마름모의 넓이는 ${M(24, 1, 2)}cm²이다. 한 대각선의 길이가 ${M(8, 3, 4)}cm일 때 다른 대각선의 길이는 몇 cm인지 기약분수로 나타내어라.`) + rhombus(),
      answer: "5 3/5cm",
      solution: P(`마름모의 넓이는 두 대각선의 곱의 절반이다. 다른 대각선의 길이는 2×${M(24, 1, 2)}÷${M(8, 3, 4)}로 구한다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-practice-24-original": {
      prompt: P(`평행사변형 가와 사다리꼴 나의 넓이는 같다. 사다리꼴 나의 높이는 몇 m인지 기약분수로 나타내어라.`) + parallelogramAndTrapezoid(),
      answer: "2/5m",
      solution: P(`평행사변형 가의 넓이는 ${F(5, 12)}×${F(3, 5)}m²이다. 사다리꼴 나의 넓이는 (${F(3, 8)}+${F(7, 8)})×높이÷2이므로 두 넓이를 같게 놓아 높이를 구한다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-practice-25-original": {
      prompt: P(`두 정사각형을 다음 그림과 같이 겹쳐 놓았다. ㉢의 넓이는 정사각형 ㉠의 넓이의 ${F(2, 7)}이고, 정사각형 ㉡의 넓이의 ${F(18, 151)}이다. 정사각형 ㉠의 한 변의 길이가 ${M(4, 1, 2)}cm일 때, 정사각형 ㉡의 넓이는 몇 cm²인가?`) + overlappingSquares(),
      answer: "48 15/28cm²",
      solution: P(`정사각형 ㉠의 넓이를 구한 뒤 ㉢의 넓이를 ${F(2, 7)}배로 구한다. ㉢의 넓이는 정사각형 ㉡의 넓이의 ${F(18, 151)}이므로, ㉢의 넓이를 ${F(18, 151)}로 나누어 정사각형 ㉡의 넓이를 구한다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-practice-26-original": {
      prompt: P(`빈 수조에 전체 들이의 ${F(1, 8)}만큼 물을 넣고 그 무게를 재어 보니 925g이었고, 넣은 물의 ${F(3, 10)}만큼 물을 덜어 낸 후 다시 무게를 재어 보니 766g이었다. 빈 수조의 무게는 몇 g인지 구하여라.`),
      answer: "395g",
      solution: P(`두 번 잰 무게의 차는 물에서 덜어 낸 양이며, 이는 전체 들이의 ${F(1, 8)}×${F(3, 10)}에 해당한다. 처음 넣은 물의 무게를 이용해 빈 수조의 무게를 구한다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-practice-27-original": {
      prompt: P(`둘레가 1080m인 어떤 아파트 단지 둘레에 ${M(5, 1, 7)}m 간격으로 나무가 심어 있다. 아파트 단지를 재건축할 때, 이 나무들을 뽑아 새로 만든 324m 도로 양쪽에 처음과 같은 간격으로 옮겨 심는다고 한다. 도로의 처음과 끝에 나무를 심는다고 할 때, 옮겨 심고 몇 그루의 나무가 남겠는가?`),
      answer: "82그루",
      solution: P(`아파트 단지 둘레의 나무 수를 먼저 구한다. 새 도로 한쪽에 심는 나무 수는 양 끝을 포함하여 324m를 처음과 같은 간격으로 나눈 구간 수에 1을 더한 값이며, 도로 양쪽에 심을 수를 빼서 남는 나무 수를 구한다.`),
      resultContract: "single-value"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH5?.items.find(entry => entry.sourceItemId === sourceItemId);
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...item,
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review?.independent === true,
      handwrittenAnswerMatches: review?.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 1단원 6차 묶음. 읽을 수 있고 직접 대조한 원문만 등록한다.
(function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}와 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;
  const nestedFraction = (numerator, denominator, label) => `<span class="math-fraction" role="img" aria-label="${label}"><span>${numerator}</span><span>${denominator}</span></span>`;
  const f = (n, d, label = `${d}분의 ${n}`) => nestedFraction(n, d, label);
  const sourceId = n => `6-2s-u1-practice-${n}-original`;

  const originals = {
    [sourceId(28)]: {
      prompt: P(`나영이네 학교의 학생 수는 작년에 876명이었는데 올해는 900명이 되었다. 작년과 올해의 남학생 수는 같고, 올해 여학생 수는 작년 여학생 수의 ${F(1, 20)}만큼 늘었다고 한다. 올해 남학생 수는 몇 명인가?`),
      answer: "396명",
      solution: P(`학생 수의 차는 여학생 수가 늘어난 양이다. 작년 여학생 수의 ${F(1, 20)}가 24명이므로 작년 여학생 수를 구한 뒤 전체 학생 수에서 빼어 남학생 수를 구한다.`),
      resultContract: "single-value"
    },
    [sourceId(30)]: {
      prompt: P(`A⊙B=${F(1, "A×B")}라고 약속할 때 다음을 계산하여라.`) + `<div style="text-align:center">(${F(1, 2)}⊙${F(1, 3)})⊙${F(1, 14)}</div>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },

    [sourceId(33)]: {
      prompt: P("다음을 계산하여라.") + `<div style="text-align:center">${f(1, `1+${F(3, 4)}`, "1과 4분의 3의 합분의 1")}+${f(1, `1−${F(3, 4)}`, "1에서 4분의 3을 뺀 수분의 1")}</div>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },

  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH6?.items.find(entry => entry.sourceItemId === sourceItemId);
    if (!review || review.sourceReadable === false) throw new Error(`6-2 실력 6차 원문 대조 상태를 찾지 못했습니다: ${sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...item,
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review.independent === true,
      handwrittenAnswerMatches: review.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 1단원 7차 묶음. 직접 대조한 원문만 등록한다.
(function (root) {
  "use strict";

  const F = (n, d, label = `${d}분의 ${n}`) => `<span class="math-fraction" role="img" aria-label="${label}"><span>${n}</span><span>${d}</span></span>`;
  const P = body => `<p>${body}</p>`;
  const inner = F(1, 4);
  const nested = F(1, `4+${inner}`, "4와 4분의 1의 합분의 1");
  const denominator = `4+${nested}`;
  const blankFraction = F("□", denominator, "4 더하기, 4 더하기 4분의 1의 역수를 분모로 하는 분수");
  const sourceItemId = "6-2s-u1-practice-35-original";
  const review = root.HSE_SILRYEOK_BATCH7?.items.find(entry => entry.sourceItemId === sourceItemId);
  if (!review || review.sourceReadable === false) throw new Error(`6-2 실력 7차 원문 대조 상태를 찾지 못했습니다: ${sourceItemId}`);

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt: P("다음 □ 안에 알맞은 수를 구하여라.") + `<div style="text-align:center">${blankFraction}=${F(85, 216)}</div>`,
    answer: "1 2/3",
    solution: P(`분모는 4+1÷(4+1/4)=72/17이다. 따라서 □÷(72/17)=85/216이고, □=85/216×72/17=5/3이다.`),
    resultContract: "single-value",
    sourceItemId,
    sourceStructurePreserved: true,
    sourceExact: true,
    independentAnswerCalculated: review.independent === true,
    handwrittenAnswerMatches: review.handwriting === "match",
    publisherAnswerVerified: false,
    officialAnswerVerified: false,
    automaticGrading: false
  };
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 1단원 8차 묶음의 직접 대조 원문.
(function (root) {
  "use strict";
  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const P = body => `<p>${body}</p>`;
  const sourceItemId = "6-2s-u1-practice-36-original";
  const review = root.HSE_SILRYEOK_BATCH8?.items.find(item => item.sourceItemId === sourceItemId);
  if (!review?.verified || review.sourceReadable !== true) {
    throw new Error("6-2 실력 확인학습 36번의 원문·정답 검증 상태가 확인되지 않았습니다.");
  }

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt: P(`단위분수 ${F(1, 3)}, ${F(1, 4)}, ${F(1, 5)}, ${F(1, 9)}을 단위분수 ${F(1, "㉠")}로 나눈 값이 모두 자연수가 되었다. 이때 ㉠의 값이 될 수 있는 가장 작은 수는 얼마인가?`),
    answer: "180",
    solution: P(`각 몫이 자연수가 되려면 ㉠은 각 단위분수의 분모로 나누어떨어져야 한다. 따라서 3, 4, 5, 9의 공배수 중 가장 작은 수를 구한다.`),
    resultContract: "single-value",
    sourceItemId,
    sourceStructurePreserved: true,
    sourceExact: true,
    independentAnswerCalculated: true,
    handwrittenAnswerMatches: true,
    publisherAnswerVerified: false,
    officialAnswerVerified: false,
    automaticGrading: false
  };
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 11의 원문 고정 등록.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH11;
  if (!batch) throw new Error("6-2 실력 원문 11차 등록 전에 검수 묶음을 불러와야 합니다.");

  const svg = {
    rectangles: `<svg viewBox="0 0 440 250" role="img" aria-label="겹쳐 놓은 두 직사각형과 길이 표시"><defs><pattern id="source62-u2-e2-hatch" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M-2,2 L2,-2 M0,8 L8,0 M6,10 L10,6" stroke="#777" stroke-width="0.8"/></pattern></defs><path d="M35 33 H355 V177 H163 V105 H35 Z" fill="url(#source62-u2-e2-hatch)"/><g fill="none" stroke="#111" stroke-width="2"><path d="M35 33 H355 V105 H35 Z"/><path d="M163 33 H355 V177 H163 Z"/><path d="M163 202 Q259 224 355 202" stroke-dasharray="2 5"/><path d="M19 33 Q3 69 19 105" stroke-dasharray="2 5"/><path d="M374 33 Q394 105 374 177" stroke-dasharray="2 5"/></g><g font-family="sans-serif" font-size="16" fill="#111"><text x="25" y="28">ㄱ</text><text x="356" y="28">ㄴ</text><text x="356" y="122">ㄷ</text><text x="22" y="122">ㄹ</text><text x="154" y="28">ㅁ</text><text x="363" y="51">ㅂ</text><text x="356" y="169">ㅅ</text><text x="155" y="169">ㅇ</text><text x="220" y="223">9.6 cm</text><text x="1" y="75">3.6 cm</text><text x="379" y="111">7.2 cm</text></g></svg>`,
    trapezoid: `<svg viewBox="0 0 440 300" role="img" aria-label="대각선을 그은 사다리꼴과 중점"><defs><pattern id="source62-u2-e2-e4-hatch" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M-2,2 L2,-2 M0,7 L7,0 M5,9 L9,5" stroke="#666" stroke-width="0.8"/></pattern></defs><g fill="none" stroke="#111" stroke-width="2"><path d="M70 55 H370 L325 250 H115 Z"/><path d="M70 55 L325 250"/><path d="M115 250 L370 55"/><path d="M70 28 Q220 6 370 28" stroke-dasharray="2 5"/><path d="M115 275 Q220 294 325 275" stroke-dasharray="2 5"/></g><path d="M70 55 L242.5 152.5 L325 250 Z" fill="url(#source62-u2-e2-e4-hatch)" stroke="#111" stroke-width="1.6"/><g font-family="sans-serif" font-size="16" fill="#111"><text x="52" y="52">ㄱ</text><text x="373" y="52">ㄴ</text><text x="327" y="269">ㄷ</text><text x="97" y="269">ㄹ</text><text x="244" y="147">ㅁ</text><text x="176" y="21">13.2 cm</text><text x="180" y="297">9.6 cm</text></g></svg>`,
    tape: `<svg viewBox="0 0 470 130" role="img" aria-label="2.5센티미터씩 겹쳐 이은 색 테이프"><defs><pattern id="source62-tape-dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="0.8" fill="#555"/></pattern></defs><path d="M22 60 H164 V94 H22 Z M152 60 H294 V94 H152 Z M282 60 H424 V94 H282 Z" fill="url(#source62-tape-dots)"/><rect x="152" y="60" width="12" height="34" fill="#888"/><rect x="282" y="60" width="12" height="34" fill="#888"/><g fill="none" stroke="#111" stroke-width="2"><path d="M22 60 H164 V94 H22 Z M152 60 H294 V94 H152 Z M282 60 H424 V94 H282 Z"/><path d="M22 42 Q93 23 164 42 M152 42 Q223 23 294 42" stroke-dasharray="2 5"/><path d="M152 101 Q158 111 164 101 M282 101 Q288 111 294 101" stroke-dasharray="2 5"/></g><g font-family="sans-serif" font-size="16" fill="#111"><text x="71" y="34">26 cm</text><text x="201" y="34">26 cm</text><text x="145" y="123">2.5 cm</text><text x="275" y="123">2.5 cm</text><text x="429" y="82">···</text></g></svg>`,
    triangleRatio: `<svg viewBox="0 0 430 300" role="img" aria-label="직사각형 안의 두 삼각형과 길이 표시"><g fill="none" stroke="#111" stroke-width="2"><path d="M90 50 V250 H350 V50"/><path d="M90 50 H350" stroke-dasharray="2 5"/><path d="M90 50 L350 250 M350 50 L142 250"/><path d="M55 50 Q35 150 55 250" stroke-dasharray="2 5"/></g><g font-family="sans-serif" font-size="16" fill="#111"><text x="72" y="48">ㄱ</text><text x="352" y="48">ㄹ</text><text x="352" y="270">ㄷ</text><text x="72" y="270">ㄴ</text><text x="139" y="270">ㅁ</text><text x="8" y="154">3.9 cm</text></g></svg>`,
    overlapTriangles: `<svg viewBox="0 0 440 290" role="img" aria-label="겹친 두 삼각형과 음영으로 표시한 겹친 부분"><defs><pattern id="source62-u2-e2-m4-hatch" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M-2,2 L2,-2 M0,7 L7,0 M5,9 L9,5" stroke="#666" stroke-width="0.8"/></pattern></defs><g fill="none" stroke="#111" stroke-width="2"><path d="M112 34 L35 238 H274 Z"/><path d="M274 66 L160 238 H390 Z"/><path d="M211 114 V238"/><path d="M160 258 Q217 277 274 258" stroke-dasharray="2 5"/></g><path d="M211 114 L160 238 L274 238 Z" fill="url(#source62-u2-e2-m4-hatch)" stroke="#111" stroke-width="1.5"/><g font-family="sans-serif" font-size="16" fill="#111"><text x="105" y="30">ㄱ</text><text x="268" y="62">ㄴ</text><text x="275" y="257">ㄷ</text><text x="20" y="257">ㄹ</text><text x="150" y="257">ㅁ</text><text x="386" y="257">ㅂ</text><text x="204" y="109">ㅅ</text><text x="221" y="259">ㅇ</text><text x="202" y="284">3.2 cm</text></g></svg>`
  };

  const items = [
    {
      sourceItemId: "6-2s-u2-e1-exploration",
      prompt: `<p>(1) 다음 □ 안에 알맞은 수를 넣으시오.</p><p>34.567 ÷ 8.76 = □ ÷ 87.6 = □ ÷ 876 = □ ÷ 8760</p><p>(2) 다음 계산을 하여라.</p><p>85.323 ÷ 3.57</p>`,
      answer: "345.67, 3456.7, 34567; 23.9",
      solution: `<p>(1) 나누는 수에 각각 10, 100, 1000을 곱한 만큼 나누어지는 수도 곱한다.</p><p>(2) 3.57 × 23.9 = 85.323이므로 몫은 23.9이다.</p>`,
      resultContract: "multi-part"
    },
    {
      sourceItemId: "6-2s-u2-e1-example-1",
      prompt: `<p>다음 중 0.672 ÷ 0.56과 몫이 같은 것은 어느 것인가?</p><p>① 672 ÷ 5.6　② 67.2 ÷ 5.6　③ 6.72 ÷ 0.56　④ 67.2 ÷ 56　⑤ 6.72 ÷ 56</p>`,
      answer: "④",
      solution: `<p>0.672 ÷ 0.56 = 1.2이고, 67.2 ÷ 56 = 1.2이므로 ④이다.</p>`,
      resultContract: "single-choice"
    },
    {
      sourceItemId: "6-2s-u2-e1-example-2",
      prompt: `<p>다음 식을 만족하는 ㉠이 소수 한 자리 수라고 할 때, ㉠이 될 수 있는 소수는 모두 몇 개인지 구하여라.</p><p>12.25 ÷ 2.8 &lt; ㉠ × 1.69 &lt; 18.56 ÷ 3.2</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e1-example-3",
      prompt: `<p>다음 나눗셈 (가), (나)를 만족하는 ㉠은 ㉡의 몇 배인가?</p><p>(가) 207.84 ÷ ㉠ = 3247.5</p><p>(나) 20.784 ÷ ㉡ = 32.475</p>`,
      answer: "0.1배",
      solution: `<p>㉠ = 207.84 ÷ 3247.5 = 0.064이고 ㉡ = 20.784 ÷ 32.475 = 0.64이다. 0.064 ÷ 0.64 = 0.1이므로 ㉠은 ㉡의 0.1배이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e1-mission-1",
      prompt: `<p>10.36 ÷ 1.4보다 몫이 큰 것을 모두 찾아 기호를 써라.</p><p>① 0.1036 ÷ 1.4　② 1.036 ÷ 0.014　③ 103.6 ÷ 1.4</p><p>④ 1.036 ÷ 1.4　⑤ 10.36 ÷ 0.14　⑥ 0.1036 ÷ 0.014</p>`,
      answer: "",
      solution: "",
      resultContract: "ordered-set"
    },
    {
      sourceItemId: "6-2s-u2-e1-mission-2",
      prompt: `<p>□ 안에 공통으로 들어갈 수 있는 자연수는 모두 몇 개인가?</p><p>19.98 ÷ 2.22 &lt; □ &lt; 53.2 ÷ 3.5</p><p>17.136 ÷ 1.36 &lt; □ &lt; 6.8 ÷ 0.4</p>`,
      answer: "3개",
      solution: `<p>첫째 식에서 9 &lt; □ &lt; 15.2이고, 둘째 식에서 12.6 &lt; □ &lt; 17이다. 공통으로 들어가는 자연수는 13, 14, 15의 세 개이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e1-mission-4",
      prompt: `<p>어떤 수에 2.73을 더한 후 8.4로 나누어야 할 것을 잘못하여 2.73을 뺀 후 8.4를 곱했더니 511.56이 되었다. 바르게 계산했을 때의 값은 얼마인가?</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e1-mission-5",
      prompt: `<p>수 카드 6, 7, 0, 1, 2, 5, 8 중에서 6장을 골라 한 번씩 사용하여 몫이 가장 큰 (소수 두 자리 수) ÷ (소수 두 자리 수)의 나눗셈식을 만들려고 한다. 몫이 가장 클 때의 몫을 구하여라.</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-exploration",
      prompt: `<p>직사각형 ㅁㅂㅅㅇ의 넓이는 직사각형 ㄱㄴㄷㄹ의 넓이의 1.2배이다. 선분 ㄱㅁ의 길이는 몇 cm인가?</p>${svg.rectangles}`,
      answer: "6.4 cm",
      solution: `<p>직사각형 ㅁㅂㅅㅇ의 넓이는 9.6 × 7.2 = 69.12 cm²이다. 직사각형 ㄱㄴㄷㄹ의 넓이는 69.12 ÷ 1.2 = 57.6 cm²이다. 높이가 3.6 cm이므로 ㄱㄴ = 57.6 ÷ 3.6 = 16 cm이다. 따라서 ㄱㅁ = 16 − 9.6 = 6.4 cm이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-example-1",
      prompt: `<p>형의 몸무게는 누나의 몸무게의 1.4배이고, 내 몸무게는 누나의 몸무게의 1.3배이다. 형의 몸무게가 52.5kg일 때, 내 몸무게는 얼마인가?</p>`,
      answer: "48.75kg",
      solution: `<p>누나의 몸무게는 52.5 ÷ 1.4 = 37.5 kg이다. 내 몸무게는 37.5 × 1.3 = 48.75 kg이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-example-2",
      prompt: `<p>어떤 자전거는 바퀴가 한 번 돌 때 63.2cm씩 가고 페달을 한 번 돌릴 때마다 4.5바퀴씩 돈다. 이 자전거로 213.3m를 가려면 페달을 몇 번 돌려야 하는가?</p>`,
      answer: "75번",
      solution: `<p>페달을 한 번 돌릴 때 가는 거리는 63.2 × 4.5 = 284.4 cm = 2.844 m이다. 213.3 ÷ 2.844 = 75이므로 75번이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-example-3",
      prompt: `<p>시계가 12시 정각을 가리키고 있다. 앞으로 몇 분 후에 이 시계의 시침과 분침이 처음으로 176°를 이루겠는가?</p>`,
      answer: "32분",
      solution: `<p>분침은 1분에 6°, 시침은 1분에 0.5° 움직이므로 두 바늘의 각도 차는 1분에 5.5°씩 커진다. 5.5 × 32 = 176이므로 처음으로 176°가 되는 때는 32분 후이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-example-4",
      prompt: `<p>사다리꼴 ㄱㄴㄷㄹ의 넓이는 131.1cm²이다. 선분 ㄹㅁ과 선분 ㅁㄴ의 길이가 같을 때 색칠한 부분의 넓이는 몇 cm²인가?</p>${svg.trapezoid}`,
      answer: "10.35 cm²",
      solution: `<p>사다리꼴의 높이는 131.1 × 2 ÷ (13.2 + 9.6) = 11.5 cm이다. ㄹㅁ = ㅁㄴ이므로 ㅁ은 대각선 ㄹㄴ의 중점이다. 색칠한 삼각형의 넓이는 (13.2 − 9.6) × 11.5 ÷ 4 = 10.35 cm²이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-mission-1",
      prompt: `<p>길이가 138.6m인 기차 승강장의 양쪽에 처음부터 끝까지 소화기를 놓았다. 직선인 승강장에 소화기를 한쪽은 12.6m 간격으로 놓았고, 다른 한쪽은 9.9m 간격으로 놓았다면 놓은 소화기는 모두 몇 개인가? (단, 소화기의 두께는 생각하지 않는다.)</p>`,
      answer: "27개",
      solution: `<p>12.6m 간격으로는 138.6 ÷ 12.6 = 11구간이므로 12개를 놓는다. 9.9m 간격으로는 138.6 ÷ 9.9 = 14구간이므로 15개를 놓는다. 모두 12 + 15 = 27개이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-mission-2",
      prompt: `<p>그림과 같이 한 장의 길이가 26cm인 색 테이프를 2.5cm씩 겹치게 이었더니 이은 색 테이프의 전체 길이가 449cm가 되었다. 이은 색 테이프는 모두 몇 장인지 구하여라.</p>${svg.tape}`,
      answer: "19장",
      solution: `<p>테이프를 n장 이으면 전체 길이는 26n − 2.5(n − 1) cm이다. 26n − 2.5(n − 1) = 449를 풀면 n = 19이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-mission-3",
      prompt: `<p>다음 그림에서 삼각형 ㄱㄴㄷ의 넓이는 삼각형 ㄹㅁㄷ의 넓이의 1.25배이다. 삼각형 ㄱㄴㄷ의 넓이가 9.36cm²라면 선분 ㄴㅁ의 길이는 몇 cm인가?</p>${svg.triangleRatio}`,
      answer: "0.96 cm",
      solution: `<p>직사각형의 밑변은 9.36 × 2 ÷ 3.9 = 4.8 cm이다. 삼각형 ㄹㅁㄷ의 넓이는 9.36 ÷ 1.25 = 7.488 cm²이므로 밑변 ㄹㄷ의 길이는 7.488 × 2 ÷ 3.9 = 3.84 cm이다. 따라서 ㄴㅁ = 4.8 − 3.84 = 0.96 cm이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-mission-4",
      prompt: `<p>삼각형 ㄱㄴㄷ의 넓이는 46.8cm²이고, 삼각형 ㄹㅁㅂ의 넓이는 30.3cm²이다. 두 삼각형을 그림과 같이 겹쳐 놓았을 때, 전체 넓이가 59.7cm²라면 선분 ㅅㅇ의 길이는 몇 cm인가?</p>${svg.overlapTriangles}`,
      answer: "10.875 cm",
      solution: `<p>겹친 부분의 넓이는 46.8 + 30.3 − 59.7 = 17.4 cm²이다. 겹친 삼각형의 밑변이 3.2 cm이므로 높이 ㅅㅇ은 17.4 × 2 ÷ 3.2 = 10.875 cm이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-mission-5",
      prompt: `<p>정은이와 우석이는 31.9km 떨어진 위치에서 오전 9시 정각에 서로 마주 보며 동시에 걷기 시작하였다. 정은이는 한 시간 동안 2.7km를 가는 빠르기로, 우석이는 한 시간 동안 3.1km를 가는 빠르기로 걸었다면, 두 사람이 만나게 되는 시각은 오후 몇 시 몇 분인가?</p>`,
      answer: "오후 2시 30분",
      solution: `<p>두 사람의 합한 빠르기는 2.7 + 3.1 = 5.8 km/h이다. 만날 때까지 걸리는 시간은 31.9 ÷ 5.8 = 5.5시간, 즉 5시간 30분이다. 오전 9시에서 5시간 30분 뒤는 오후 2시 30분이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e2-mission-6",
      prompt: `<p>시계가 6시 정각을 가리키고 있다. 앞으로 몇 분 후에 이 시계의 시침과 분침이 처음으로 26°를 이루겠는가?</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-exploration-1",
      prompt: `<p>다음 나눗셈의 몫을 반올림하여 소수 둘째 자리까지 구하여라.</p><p>(1) 21.8 ÷ 3.2</p>`,
      answer: "6.81",
      solution: `<p>21.8 ÷ 3.2 = 6.8125이므로 소수 둘째 자리까지 반올림하면 6.81이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-exploration-2",
      prompt: `<p>다음 나눗셈의 몫을 반올림하여 소수 둘째 자리까지 구하여라.</p><p>(2) 20.5 ÷ 3.21</p>`,
      answer: "6.39",
      solution: `<p>20.5 ÷ 3.21 = 2050 ÷ 321이다. 몫을 소수 둘째 자리까지 반올림하면 6.39이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-exploration-3",
      prompt: `<p>다음 나눗셈의 몫을 반올림하여 소수 둘째 자리까지 구하여라.</p><p>(3) 27.72 ÷ 30.7</p>`,
      answer: "0.90",
      solution: `<p>27.72 ÷ 30.7 = 0.9029…이므로 소수 둘째 자리까지 반올림하면 0.90이다.</p>`,
      resultContract: "single-value"
    }
  ];

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const item of items) {
    const review = batch.items.find(candidate => candidate.sourceItemId === item.sourceItemId);
    if (!review?.sourceReadable) throw new Error(`6-2 실력 원문 11의 읽기 확인이 되지 않았습니다: ${item.sourceItemId}`);
    const active = review.verified === true;
    if (active && (!item.answer || !item.solution)) throw new Error(`검증된 원문에 정답·풀이가 없습니다: ${item.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[item.sourceItemId] = {
      prompt: item.prompt,
      answer: active ? item.answer : "",
      solution: active ? item.solution : "",
      resultContract: item.resultContract,
      sourceItemId: item.sourceItemId,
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
// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 12의 읽을 수 있는 원문 고정 등록.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH12;
  if (!batch) throw new Error("6-2 실력 원문 12차 등록 전에 검수 묶음을 불러와야 합니다.");

  const items = [
    {
      sourceItemId: "6-2s-u2-e3-example-1",
      prompt: `<p>마라톤 경기에서 어떤 선수가 42.195km를 2시간 12분에 달려 우승하였다. 이 선수는 1시간에 약 몇 m를 달린 셈인지 반올림하여 소수 첫째 자리까지 나타내어라.</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-example-2",
      prompt: `<p>다음 나눗셈의 몫을 반올림하여 소수 둘째 자리까지 구하면 5.17이다. 0에서 9까지의 수 중에서 □ 안에 들어갈 수 있는 수는 모두 몇 개인가?</p><p>38.2□5 ÷ 7.4</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-example-3",
      prompt: `<p>다음에서 □는 모두 같은 수일 때, 가장 큰 몫은 가장 작은 몫의 약 몇 배인지 반올림하여 소수 둘째 자리까지 나타내어라.</p><p>□ ÷ 3.2,　□ ÷ 5.6,　□ ÷ 1.76</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-example-4",
      prompt: `<p>100.2kg의 쌀을 4.22kg까지 넣을 수 있는 봉지에 똑같이 나누어 담으려고 한다. 봉지를 가장 적게 사용했을 때 한 봉지에는 몇 kg의 쌀을 담아야 하는지 구하여라.</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-mission-2",
      prompt: `<p>다음의 수 카드를 한 번씩 모두 사용하여 (소수 두 자리 수) ÷ (소수 두 자리 수)의 나눗셈식을 만들려고 한다. 몫이 가장 크게 되는 나눗셈식의 몫을 반올림하여 소수 둘째 자리까지 구하여라.</p><p><span style="display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px">2</span><span style="display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px">1</span><span style="display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px">5</span><span style="display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px">3</span><span style="display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px">7</span><span style="display:inline-block;border:1px solid #111;padding:0 5px">4</span></p>`,
      answer: "6.13",
      solution: `<p>몫을 크게 하려면 나누어지는 수를 크게, 나누는 수를 작게 만든다. 가장 큰 수는 7.54, 가장 작은 수는 1.23이므로 7.54 ÷ 1.23 = 6.1300…이다. 반올림하여 소수 둘째 자리까지 구하면 6.13이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-mission-3",
      prompt: `<p>나눗셈의 몫을 반올림하여 소수 둘째 자리까지 나타내면 0.86이라고 한다. □ 안에 알맞은 숫자를 구하여라.</p><p>2.94□5 ÷ 3.4</p>`,
      answer: "0",
      solution: `<p>2.9405 ÷ 3.4는 0.86으로 반올림되고, □에 1 이상을 넣으면 몫이 0.87로 반올림된다. 따라서 □ 안의 숫자는 0이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-mission-4",
      prompt: `<p>둘레가 84.6cm인 직사각형의 가로는 세로보다 4cm 더 길다고 한다. 이 직사각형의 가로는 세로의 약 몇 배인지 반올림하여 소수 첫째 자리까지 구하여라.</p>`,
      answer: "약 1.2배",
      solution: `<p>가로와 세로의 합은 84.6 ÷ 2 = 42.3cm이다. 가로를 세로보다 4cm 길게 두면 세로는 19.15cm, 가로는 23.15cm이다. 23.15 ÷ 19.15 = 1.208…이므로 반올림하여 소수 첫째 자리까지 나타내면 약 1.2배이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-mission-5",
      prompt: `<p>48.2 ÷ ㉠의 몫을 올림하여 소수 첫째 자리까지 나타내면 6.4가 된다. ㉠이 소수 두 자리 수라고 할 때, ㉠이 될 수 있는 수는 모두 몇 개인가?</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e3-mission-6",
      prompt: `<p>가로가 15.05cm, 세로가 19.35cm, 높이가 25.8cm인 직육면체 모양의 상자가 있다. 이 상자에 한 모서리의 길이가 2.15cm인 정육면체를 넣으려고 한다. 넣을 수 있는 정육면체는 모두 몇 개인가? 단, 상자의 두께는 생각하지 않는다.</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-exploration-1",
      prompt: `<p>금 3.75g으로 반지 한 개를 만든다면 금 24.64g으로 반지를 몇 개까지 만들 수 있는가?</p>`,
      answer: "6개",
      solution: `<p>24.64 ÷ 3.75 = 6…2.14이므로 반지를 6개까지 만들 수 있다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-exploration-2",
      prompt: `<p>금 3.75g으로 반지 한 개를 만든다면 금 24.64g으로 반지를 몇 개까지 만들 수 있는가?</p><p>그리고 남는 금은 몇 g인가?</p>`,
      answer: "2.14g",
      solution: `<p>금 24.64g에서 3.75g짜리 반지 6개를 만들고 남는 양은 24.64 − 3.75 × 6 = 2.14g이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-example-1",
      prompt: `<p>나눗셈의 몫을 자연수 부분까지 구하고 나머지를 구하여라.</p><p>3685 ÷ 6.5 = □ … □</p><p>368.5 ÷ 6.5 = □ … □</p><p>36.85 ÷ 6.5 = □ … □</p>`,
      answer: "",
      solution: "",
      resultContract: "multi-part"
    },
    {
      sourceItemId: "6-2s-u2-e4-example-2",
      prompt: `<p>나눗셈의 나누어지는 수에 얼마를 더하여 몫을 소수 첫째 자리에서 나누어떨어지게 하려고 한다. 더해야 하는 가장 작은 수를 구하여라.</p><p>50.5 ÷ 9.2</p>`,
      answer: "0.1",
      solution: `<p>50.5보다 큰 9.2의 0.1배의 배수 중 가장 가까운 수는 50.6이다. 50.6 − 50.5 = 0.1이므로 더해야 하는 가장 작은 수는 0.1이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-example-3",
      prompt: `<p>어떤 수를 3.6으로 나눈 몫을 일의 자리까지 구하였더니 몫은 16이고 나머지는 소수 한 자리였다. 어떤 수가 될 수 있는 수 중에서 가장 큰 수는 무엇인가?</p>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-example-4",
      prompt: `<p>어떤 수를 1.5로 나누어 몫을 소수 첫째 자리까지 구하면 7.3이고, 몫을 소수 둘째 자리까지 구하면 7.34이다. 몫을 소수 첫째 자리까지 구할 때, 나머지가 될 수 있는 수 중에서 가장 작은 수를 구하여라.</p>`,
      answer: "0.06",
      solution: `<p>몫을 소수 첫째 자리까지 구하면 7.3이고 소수 둘째 자리까지 구하면 7.34이므로, 소수 둘째 자리에서 멈춘 몫은 7.34 이상이다. 가장 작은 나머지는 1.5 × (7.34 − 7.3) = 0.06이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-mission-1",
      prompt: `<p>나눗셈의 몫을 자연수 부분까지 구했을 때, 나머지가 큰 순서대로 기호를 써라.</p><p>㉠ 0.65 ÷ 2.9　　㉡ 12.28 ÷ 0.15</p><p>㉢ 15.01 ÷ 5.31　　㉣ 8.8 ÷ 6.23</p>`,
      answer: "ㄷ, ㄹ, ㄱ, ㄴ",
      solution: `<p>각 나눗셈의 몫을 자연수 부분까지 구했을 때 나머지는 ㉠ 0.65, ㉡ 0.13, ㉢ 4.39, ㉣ 2.57이다. 큰 순서대로 ㉢, ㉣, ㉠, ㉡이다.</p>`,
      resultContract: "ordered-set"
    }
  ];

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const item of items) {
    const review = batch.items.find(candidate => candidate.sourceItemId === item.sourceItemId);
    if (!review?.sourceReadable) throw new Error(`6-2 실력 원문 12의 읽기 확인이 되지 않았습니다: ${item.sourceItemId}`);
    const active = review.verified === true;
    if (active && (!item.answer || !item.solution)) throw new Error(`검증된 원문에 정답·풀이가 없습니다: ${item.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[item.sourceItemId] = {
      prompt: item.prompt,
      answer: active ? item.answer : "",
      solution: active ? item.solution : "",
      resultContract: item.resultContract,
      sourceItemId: item.sourceItemId,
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
// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 13에서 확인한 고정 원문.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH13;
  if (!batch) throw new Error("6-2 실력 원문 13차 등록 전에 검수 묶음을 불러와야 합니다.");

  const items = [
    {
      sourceItemId: "6-2s-u2-e4-mission-2",
      prompt: `<p>어떤 수를 13.7로 나눈 몫은 1.26이고 나머지가 없다. 어떤 수를 13.7로 나눈 몫을 소수 첫째 자리까지 구할 때, 나머지는 얼마인가?</p>`,
      answer: "0.822",
      solution: `<p>어떤 수는 13.7 × 1.26 = 17.262이다. 몫을 소수 첫째 자리까지 구하면 1.2이므로 나머지는 17.262 − 13.7 × 1.2 = 0.822이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-mission-3",
      prompt: `<p>어떤 수를 2.9로 나누어 몫을 일의 자리까지 구했더니 몫은 5이고 나머지는 2.8이었다. 어떤 수를 4.2로 나눈 몫을 소수 첫째 자리까지 구하였을 때의 나머지를 구하여라.</p>`,
      answer: "0.08",
      solution: `<p>어떤 수는 2.9 × 5 + 2.8 = 17.3이다. 17.3 ÷ 4.2를 소수 첫째 자리까지 구하면 몫은 4.1이고, 나머지는 17.3 − 4.2 × 4.1 = 0.08이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-mission-4",
      prompt: `<p>다음 나눗셈의 몫이 소수 둘째 자리에서 나누어떨어지도록 하려면 나누어지는 수에 얼마를 더해야 하는지 가장 작은 수를 구하여라.</p><p>20.25 ÷ 3.3</p>`,
      answer: "0.012",
      solution: `<p>몫이 소수 둘째 자리에서 나누어떨어지는 수 중 20.25보다 큰 가장 가까운 나누어지는 수는 3.3 × 6.14 = 20.262이다. 20.262 − 20.25 = 0.012이므로 더해야 하는 가장 작은 수는 0.012이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-mission-5",
      prompt: `<p>어떤 수를 9로 나눈 몫을 일의 자리까지 구하였더니 몫은 18이고 나머지는 소수 두 자리 수였다. 어떤 수가 될 수 있는 수 중에서 가장 큰 수는 무엇인가?</p>`,
      answer: "170.99",
      solution: `<p>나머지가 소수 두 자리 수 중 가장 큰 수는 8.99이다. 따라서 어떤 수가 될 수 있는 수 중 가장 큰 수는 9 × 18 + 8.99 = 170.99이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-mission-6",
      prompt: `<p>어떤 수를 7.13으로 나누어 몫을 소수 둘째 자리까지 구하면 2.47이다. 몫을 소수 첫째 자리까지 구할 때, 나머지가 될 수 있는 수 중에서 가장 작은 수를 구하여라.</p>`,
      answer: "0.4991",
      solution: `<p>몫을 소수 첫째 자리까지 구하면 2.4이다. 따라서 나머지는 7.13 × (2.47 − 2.4) = 0.4991이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-exploration-1",
      prompt: `<p>어떤 자동차가 276.3km를 달리는 데 4시간 30분이 걸렸다. 이 자동차가 1km를 달리는 데 0.15L의 휘발유가 필요하다. 이 자동차가 27.63L의 휘발유를 사용하였다면, 몇 시간 동안 달린 셈인가?</p>`,
      answer: "3시간",
      solution: `<p>자동차의 빠르기는 276.3 ÷ 4.5 = 61.4km/h이다. 27.63L로 달린 거리는 27.63 ÷ 0.15 = 184.2km이다. 따라서 달린 시간은 184.2 ÷ 61.4 = 3시간이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-example-1",
      prompt: `<p>5분에 0.8mm씩 타는 양초가 있다. 이 양초의 처음 길이가 23.5cm이었을 때 몇 시간 몇 분 후 양초의 길이가 16.06cm가 되는지 구하여라.</p>`,
      answer: "7시간 45분",
      solution: `<p>양초의 길이 차는 23.5 − 16.06 = 7.44cm = 74.4mm이다. 걸리는 시간은 74.4 ÷ 0.8 × 5 = 465분이므로 7시간 45분이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-example-2",
      prompt: `<p>1.2L의 휘발유로 17.4km를 갈 수 있는 자동차가 있다. 휘발유 1L의 가격이 1480원일 때, 이 자동차가 348km를 가는 데 필요한 휘발유의 값은 얼마인가?</p>`,
      answer: "35520원",
      solution: `<p>348km를 가는 데 필요한 휘발유는 348 ÷ 17.4 × 1.2 = 24L이다. 휘발유 값은 24 × 1480 = 35520원이다.</p>`,
      resultContract: "single-value"
    }
  ];

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const item of items) {
    const review = batch.items.find(candidate => candidate.sourceItemId === item.sourceItemId);
    if (!review?.sourceReadable || !review.verified) throw new Error(`13차 검증 고정 원문을 찾지 못했습니다: ${item.sourceItemId}`);
    if (!item.answer || !item.solution) throw new Error(`검증된 원문에 정답·풀이가 없습니다: ${item.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[item.sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: item.resultContract,
      sourceItemId: item.sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: true,
      handwrittenAnswerMatches: true,
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 14에서 확인한 고정 원문.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH14;
  if (!batch) throw new Error("6-2 실력 원문 14차 등록 전에 검수 묶음을 불러와야 합니다.");

  const items = [
    {
      sourceItemId: "6-2s-u2-e5-example-3",
      prompt: `<p>벽 1.5m²를 칠하는 데 페인트 3.15L가 필요하다. 같은 방법으로 73.5m²의 벽을 칠하기 위해서는 한 통에 2.7L가 들어있는 페인트를 적어도 몇 통 사야 하는지 구하여라.</p>`,
      answer: "58통",
      solution: `<p>1m²의 벽을 칠하는 데 페인트는 3.15 ÷ 1.5 = 2.1L 필요하다. 73.5m²의 벽에는 2.1 × 73.5 = 154.35L 필요하다. 154.35 ÷ 2.7 = 57.166…이므로 적어도 58통 사야 한다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-example-4",
      prompt: `<p>3분 15초 동안 54.6L의 물이 나오는 ㉮ 수도와 2분 30초 동안 38.1L의 물이 나오는 ㉯ 수도가 있다. ㉮ 수도와 ㉯ 수도에서 1분 동안 나오는 물의 양이 각각 일정할 때, 두 수도를 동시에 틀어서 280.35L의 물을 받으려면 몇 분 몇 초가 걸리는가?</p>`,
      answer: "8분 45초",
      solution: `<p>㉮ 수도는 1분에 54.6 ÷ 3.25 = 16.8L, ㉯ 수도는 1분에 38.1 ÷ 2.5 = 15.24L 나온다. 두 수도를 동시에 틀면 1분에 32.04L 나오므로 280.35 ÷ 32.04 = 8.75분, 즉 8분 45초이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-mission-1",
      prompt: `<p>민수는 걸어서 1시간 6분 동안 4.18km를 간다. 같은 빠르기로 45.29km를 가려면 약 몇 시간이 걸리는지 반올림하여 소수 첫째 자리까지 구하여라.</p>`,
      answer: "11.9시간",
      solution: `<p>1시간 6분은 1.1시간이다. 같은 빠르기로 45.29km를 가는 데 걸리는 시간은 45.29 ÷ (4.18 ÷ 1.1) = 11.918…시간이다. 반올림하여 소수 첫째 자리까지 나타내면 11.9시간이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-mission-2",
      prompt: `<p>달달 가게와 상큼 가게에서 똑같은 감귤음료를 팔고 있다. 감귤음료가 달달 가게에서는 0.8L당 920원이고, 상큼 가게에서는 0.75L당 870원이다. 2L의 감귤음료가 필요할 때 어느 가게에서 사는 것이 얼마나 더 싼지 구하여라.</p>`,
      answer: "달달 가게에서 20원 더 싸다.",
      solution: `<p>달달 가게의 1L 값은 920 ÷ 0.8 = 1150원이고, 상큼 가게의 1L 값은 870 ÷ 0.75 = 1160원이다. 2L를 살 때 값의 차이는 (1160 − 1150) × 2 = 20원이다. 따라서 달달 가게에서 사는 것이 20원 더 싸다.</p>`,
      resultContract: "multi-part"
    },
    {
      sourceItemId: "6-2s-u2-e5-mission-3",
      prompt: `<p>길이가 일정한 철근 1.24m의 무게는 32.24kg이다. 철근 1m의 값이 15000원이라면, 이 철근 66.04kg의 값을 구하여라.</p>`,
      answer: "38100원",
      solution: `<p>철근 1m의 무게는 32.24 ÷ 1.24 = 26kg이다. 66.04kg인 철근의 길이는 66.04 ÷ 26 = 2.54m이다. 값은 2.54 × 15000 = 38100원이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-mission-4",
      prompt: `<p>굵기가 일정한 전선 4.8m를 담은 상자의 무게를 재어 보니 9.76kg이었다. 전선은 1.3m 사용하고 남은 전선과 상자의 무게를 재어 보니 7.55kg이었다. 빈 상자의 무게는 몇 kg인가?</p>`,
      answer: "1.6kg",
      solution: `<p>사용한 전선 1.3m의 무게는 9.76 − 7.55 = 2.21kg이므로 전선 1m의 무게는 2.21 ÷ 1.3 = 1.7kg이다. 빈 상자의 무게는 9.76 − 1.7 × 4.8 = 1.6kg이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-mission-5",
      prompt: `<p>길이가 102m인 기차가 1971.9m인 터널을 완전히 통과하는 데 93초가 걸렸다. 이 기차가 같은 빠르기로 길이가 3500m인 터널을 완전히 통과하는 데 걸리는 시간은 몇 초인지 반올림하여 소수 둘째 자리까지 나타내어라.</p>`,
      answer: "161.52초",
      solution: `<p>기차가 93초 동안 간 거리는 1971.9 + 102 = 2073.9m이므로 빠르기는 2073.9 ÷ 93 = 22.3m/s이다. 길이가 3500m인 터널을 통과할 때 기차가 가는 거리는 3500 + 102 = 3602m이다. 걸리는 시간은 3602 ÷ 22.3 = 161.524…초이므로 반올림하여 소수 둘째 자리까지 나타내면 161.52초이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-mission-6",
      prompt: `<p>132.3L 들이 수조의 바닥에 구멍이 나서 3분에 2.4L의 물이 샌다고 한다. 비어 있는 이 수조에 6분 동안 19.2L의 물이 나오는 수도꼭지 ㉮와 3분 12초 동안 12.48L의 물이 나오는 수도꼭지 ㉯를 동시에 틀어서 물을 받으려고 한다. 수조를 가득 채우는 데 몇 분이 걸리겠는가?</p>`,
      answer: "21분",
      solution: `<p>㉮ 수도꼭지는 1분에 19.2 ÷ 6 = 3.2L, ㉯ 수도꼭지는 1분에 12.48 ÷ 3.2 = 3.9L의 물을 낸다. 1분 동안 채워지는 물은 3.2 + 3.9 − 2.4 ÷ 3 = 6.3L이다. 132.3 ÷ 6.3 = 21이므로 21분 걸린다.</p>`,
      resultContract: "single-value"
    }
  ];

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const item of items) {
    const review = batch.items.find(candidate => candidate.sourceItemId === item.sourceItemId);
    if (!review?.sourceReadable || !review.verified) throw new Error(`14차 검증 고정 원문을 찾지 못했습니다: ${item.sourceItemId}`);
    if (!item.answer || !item.solution) throw new Error(`검증된 원문에 정답·풀이가 없습니다: ${item.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[item.sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: item.resultContract,
      sourceItemId: item.sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: true,
      handwrittenAnswerMatches: true,
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 단원 2 검수 묶음 15에서 대조한 원문 고정 문항.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH15;
  if (!batch) throw new Error("6-2 실력 원문 15차 등록 전에 검수 묶음을 불러와야 합니다.");

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const P = body => `<p>${body}</p>`;

  function pondRods() {
    return `<svg viewBox="0 0 420 220" role="img" aria-label="A와 B 두 지점의 연못에 세워 둔 길이가 같은 막대 두 개" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:420px;height:auto;display:block;margin:10px auto">
      <path d="M26 88H394" fill="none" stroke="#111" stroke-width="1.4"/>
      <path d="M24 178 Q58 174 92 178 Q155 188 214 194 T330 205 T396 198" fill="none" stroke="#111" stroke-width="1.4"/>
      <path d="M24 182l-8 10m25-12l-8 10m26-9l-8 10m27-9l-8 10m28-8l-8 10m28-7l-8 10m29-6l-8 10m29-5l-8 10m29-4l-8 10m29-3l-8 10m28-2l-8 10m28-1l-8 10m27 0l-8 10m27-1l-8 10m27-2l-8 10m27-3l-8 10" fill="none" stroke="#111" stroke-width="1"/>
      <path d="M89 28H95V178H89ZM273 50H279V200H273Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
      <text x="82" y="26" fill="#111" font-family="inherit" font-size="16">A</text>
      <text x="267" y="48" fill="#111" font-family="inherit" font-size="16">B</text>
      <path d="M45 50H340M122 28 Q136 39 122 50" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="2 3"/>
      <text x="102" y="43" fill="#111" font-family="inherit" font-size="14">45cm</text>
      <path d="M112 88 Q128 133 112 178M296 88 Q312 144 296 200" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="2 3"/>
      <text x="125" y="131" fill="#111" font-family="inherit" font-size="14">0.6</text>
      <text x="309" y="142" fill="#111" font-family="inherit" font-size="14">0.75</text>
      <path d="M35 105h10 M57 119h8 M33 133h12 M155 111h9 M176 126h11 M140 146h9 M180 154h12 M60 161h9 M105 170h10 M230 108h9 M251 123h12 M305 108h10 M330 133h9 M348 150h12 M300 169h9" fill="none" stroke="#111" stroke-width="1"/>
    </svg>`;
  }

  const items = [
    {
      sourceItemId: "6-2s-u2-e6-exploration-1",
      prompt: P("작년에 규원이네 마을 학생 수는 남학생과 여학생을 합하여 1500명이었다. 올해는 남학생의 0.05만큼이 줄고 여학생의 0.08만큼이 늘어 모두 1516명이 되었다. 올해 남학생과 여학생 수의 차는 몇 명인가?"),
      answer: "4명",
      solution: P("작년 남학생 수를 □명이라 하면 작년 여학생 수는 (1500−□)명이다. 올해 전체 학생 수는 □×0.95+(1500−□)×1.08=1516이므로 작년 남학생은 800명, 여학생은 700명이다. 올해는 남학생 760명, 여학생 756명이므로 두 수의 차는 4명이다."),
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-example-1",
      prompt: P(`어느 물통에 물통 들이의 0.2만큼 물이 채워져 있다. 이 물통에 채워지지 않은 부분의 ${F(5, 8)}만큼 물을 채우고 2.52L의 물을 더 넣었더니 아직도 물이 채워지지 않은 부분이 전체 들이의 15%가 되었다. 이 물통의 들이는 몇 L인가?`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-example-2",
      prompt: P("공기 중에서 기온이 0℃일 때 소리는 1초에 331.5m를 이동하고 온도가 1℃씩 높아지면 1초에 0.61m씩 더 많이 이동한다. 공기 중에서 소리가 5초 동안 이동한 거리가 1736.8m라면 기온은 몇 ℃인가?"),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-example-3",
      prompt: P("어떤 정사각형에서 가로를 2.5cm, 세로를 3.4cm 늘여 직사각형을 만들면 넓이가 처음보다 43.9cm² 더 늘어난다고 한다. 처음 정사각형의 한 변의 길이를 구하여라."),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-example-4",
      prompt: P("그림과 같이 길이가 같은 2개의 막대로 A, B 두 곳의 연못의 깊이를 쟀다. A 지점에서는 막대가 0.6만큼 물에 잠겼고, B지점에서는 0.75만큼 물에 잠겼다. 수면 위로 나온 막대의 길이의 차는 45cm였다. A 지점에서 연못의 깊이를 구하여라.") + pondRods(),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-mission-1",
      prompt: P("준서의 몸무게는 승영이의 몸무게의 1.5배이고, 민주의 몸무게는 승영이의 몸무게의 0.9배이다. 준서와 민주의 몸무게의 합이 114kg라면 승영이의 몸무게는 몇 kg인가?"),
      answer: "47.5kg",
      solution: P("승영이의 몸무게를 □kg이라 하면 (1.5+0.9)×□=114이다. 따라서 □=114÷2.4=47.5이므로 승영이의 몸무게는 47.5kg이다."),
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-mission-2",
      prompt: P("혜진, 나영, 승철 세 사람은 색 테이프 한 개를 나누어 가졌다. 혜진이는 전체의 0.3배를, 나영이는 혜진이가 가진 것의 0.8배를, 승철이는 혜진이와 나영이가 갖고 남은 나머지를 모두 가졌다. 승철이가 가진 색 테이프의 길이가 6.21m라면 처음에 있던 색 테이프의 길이는 몇 m인가?"),
      answer: "13.5m",
      solution: P("처음 색 테이프의 길이를 □m라 하면 혜진이는 0.3□m, 나영이는 0.3□×0.8=0.24□m를 가졌다. 승철이는 전체의 1−0.3−0.24=0.46을 가졌으므로 0.46□=6.21이다. 따라서 □=6.21÷0.46=13.5m이다."),
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-mission-3",
      prompt: P("개와 거북의 무게의 합은 51.4kg, 거북과 원숭이의 무게의 합은 43.7kg, 원숭이와 개의 무게의 합은 38.5kg이다. 거북의 무게는 원숭이의 무게의 약 몇 배인지 반올림하여 소수 첫째 자리까지 나타내어라."),
      answer: "약 1.8배",
      solution: P("거북의 무게는 (51.4+43.7−38.5)÷2=28.3kg이고, 원숭이의 무게는 43.7−28.3=15.4kg이다. 28.3÷15.4≈1.837…이므로 반올림하여 소수 첫째 자리까지 나타내면 약 1.8배이다."),
      resultContract: "single-value"
    }
  ];

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const item of items) {
    const review = batch.items.find(candidate => candidate.sourceItemId === item.sourceItemId);
    if (!review?.sourceReadable) throw new Error(`15차 원문 대조 항목을 찾지 못했습니다: ${item.sourceItemId}`);
    if (review.verified && (!item.answer || !item.solution)) throw new Error(`활성화 원문에 정답·풀이가 없습니다: ${item.sourceItemId}`);
    if (!review.verified && (item.answer || item.solution)) throw new Error(`잠금 원문에 정답 또는 풀이를 공개하지 않습니다: ${item.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[item.sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: item.resultContract,
      sourceItemId: item.sourceItemId,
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
// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 16에서 직접 대조한 원문.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH16;
  if (!batch) throw new Error("6-2 실력 원문 16차 등록 전에 검수 묶음을 불러와야 합니다.");

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const P = body => `<p>${body}</p>`;
  const B = () => `<span data-source-answer-blank="true" role="img" aria-label="빈칸" style="display:inline-block;width:3.3em;height:1.1em;vertical-align:middle;border-top:1px dotted #111;border-bottom:1px solid #111;margin:0 .12em"></span>`;
  const items = [
    {
      sourceItemId: "6-2s-u2-e6-mission-4",
      prompt: P(`두 개의 공 ㉮와 ㉯를 지면에 수직으로 떨어뜨리면, ㉮는 처음 높이의 0.4만큼 튀어 오르고 ㉯는 처음 높이의 ${F(1, 4)}만큼 튀어 오른다. 두 공 ㉮, ㉯를 같은 높이에서 떨어뜨려 두 번째에 튀어 오른 높이의 차가 1.95m일 때, 처음 공을 떨어뜨린 높이는 몇 m인가?`),
      answer: "20m",
      solution: P(`처음 높이를 □m라 하면 두 번째로 튀어 오른 높이는 ㉮가 □×0.4×0.4, ㉯가 □×${F(1, 4)}×${F(1, 4)}이다. 차가 1.95m이므로 □×0.16−□×${F(1, 16)}=1.95이다. 따라서 처음 높이는 20m이다.`),
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-mission-5",
      prompt: P("둘레가 같은 정사각형과 직사각형이 있다. 정사각형의 넓이는 225cm<sup>2</sup>이고 직사각형의 세로는 가로의 0.2배이다. 직사각형의 넓이는 몇 cm<sup>2</sup>인가?"),
      answer: "125cm²",
      solution: P("정사각형의 한 변은 15cm이고 둘레는 60cm이다. 직사각형의 가로를 □cm라 하면 (□+0.2□)×2=60이므로 가로는 25cm, 세로는 5cm이다. 직사각형의 넓이는 25×5=125cm²이다."),
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e6-mission-6",
      prompt: P("명수와 지연이는 4.988km 떨어진 위치에서 서로 마주 보고 서 있다. 오전 10시에 명수가 지연이 쪽으로 한 시간에 2.46km를 가는 빠르기로 걸어가고, 지연이는 명수가 출발한 지 10분 뒤에 한 시간에 1.9km를 가는 빠르기로 명수 쪽으로 걸었다면, 두 사람이 만나는 시각은 언제인가?"),
      answer: "오전 11시 13분",
      solution: P("명수가 처음 10분 동안 간 거리는 2.46×(10÷60)=0.41km이다. 남은 거리는 4.988−0.41=4.578km이고, 두 사람의 합한 빠르기는 2.46+1.9=4.36km/h이다. 10분 뒤부터 만날 때까지 걸리는 시간은 4.578÷4.36=1.05시간, 즉 1시간 3분이다. 따라서 두 사람은 오전 11시 13분에 만난다."),
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-practice-1-original",
      prompt: P("□ 안에 알맞은 수를 써라.") + P(`5.32 ÷ 0.19 = ${B()} ÷ 19 = ${B()}`),
      answer: "532, 28",
      solution: P("5.32 ÷ 0.19 = 532 ÷ 19이고, 532 ÷ 19 = 28이다. 두 빈칸에 들어갈 수를 순서대로 쓴다."),
      resultContract: "multi-part"
    }
  ];

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const item of items) {
    const review = batch.items.find(candidate => candidate.sourceItemId === item.sourceItemId);
    if (!review?.sourceReadable || !review.verified) throw new Error(`16차 활성화 원문 검수 기록을 찾지 못했습니다: ${item.sourceItemId}`);
    if (!item.answer || !item.solution) throw new Error(`활성화 원문에 정답·풀이가 없습니다: ${item.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[item.sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: item.resultContract,
      sourceItemId: item.sourceItemId,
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
// 2026-12-13: 6-2 실력 2단원 검수 묶음 17의 원문 확인학습.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH17;
  if (!batch) throw new Error("6-2 실력 원문 17차 등록 전에 검수 묶음을 불러와야 합니다.");

  const P = body => `<p>${body}</p>`;
  const items = [
    {
      sourceItemId: "6-2s-u2-practice-2-original",
      prompt: P("다음 계산의 몫이 큰 것부터 차례로 기호를 써라.") + P("㉠ 1.86 ÷ 1.24　㉡ 5.52 ÷ 2.4<br>㉢ 7.8 ÷ 3.9　㉣ 8.64 ÷ 7.2"),
      answer: "㉡ → ㉢ → ㉠ → ㉣",
      solution: P("네 나눗셈의 몫을 각각 계산해 크기를 비교하면 ㉡, ㉢, ㉠, ㉣ 순이다."),
      resultContract: "ordered-set"
    },
    {
      sourceItemId: "6-2s-u2-practice-3-original",
      prompt: P("다음 식의 계산 결과가 모두 같을 때, ㉠, ㉡, ㉢, ㉣을 큰 것부터 차례로 나열하여라.") + P("㉠ × 40 ÷ 1.6　㉡ × 42 ÷ 1.75<br>㉢ × 52 ÷ 3.25　㉣ × 16 ÷ 0.8"),
      answer: "",
      solution: "",
      resultContract: "ordered-set"
    },
    {
      sourceItemId: "6-2s-u2-practice-4-original",
      prompt: P("□ 안에 알맞은 수를 작은 것부터 차례로 기호를 써라.") + P("㉠ 1.955 ÷ □ = 0.85<br>㉡ 1.25 × □ = 3.5<br>㉢ 6.048 ÷ 1.12 = □"),
      answer: "㉠ → ㉡ → ㉢",
      solution: P("각 식의 빈칸을 계산하면 ㉠의 값은 2.3, ㉡의 값은 2.8, ㉢의 값은 5.4이다. 따라서 작은 것부터의 순서는 ㉠, ㉡, ㉢이다."),
      resultContract: "ordered-set"
    },
    {
      sourceItemId: "6-2s-u2-practice-5-original",
      prompt: P("2.862 ÷ 1.08과 몫이 같은 나눗셈을 모두 찾아라.") + P("① 28.62 ÷ 10.8　② 28.62 ÷ 1.08　③ 2.862 ÷ 108<br>④ 286.2 ÷ 10.8　⑤ 286.2 ÷ 108"),
      answer: "①, ⑤",
      solution: P("나눗셈에서 나누어지는 수와 나누는 수를 같은 수만큼 곱하면 몫은 같다. 이에 해당하는 보기는 ①과 ⑤이다."),
      resultContract: "multiple-select"
    }
  ];

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const item of items) {
    const review = batch.items.find(candidate => candidate.sourceItemId === item.sourceItemId);
    if (!review?.sourceReadable) throw new Error(`17차 원문 전사 검수 기록을 찾지 못했습니다: ${item.sourceItemId}`);
    if (review.verified && (!item.answer || !item.solution)) throw new Error(`활성화 원문에 정답·풀이가 없습니다: ${item.sourceItemId}`);
    if (!review.verified && (item.answer || item.solution)) throw new Error(`잠금 원문에 공개 정답·풀이가 있습니다: ${item.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[item.sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: item.resultContract,
      sourceItemId: item.sourceItemId,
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
// 2026-12-13: 6-2 실력 18차 검수에서 원문과 독립 계산·필기 답이 일치한 확인학습만 등록한다.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH18;
  if (!batch) throw new Error("6-2 실력 원문 18차 등록 전에 검수 묶음을 불러와야 합니다.");

  const sourceItemId = "6-2s-u2-practice-6-original";
  const review = batch.items.find(item => item.sourceItemId === sourceItemId);
  if (!review?.sourceReadable || !review.verified || !review.independent || review.handwriting !== "match") {
    throw new Error(`18차 원문 등록 전 확인 상태가 올바르지 않습니다: ${sourceItemId}`);
  }

  const P = body => `<p>${body}</p>`;
  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt: P("다음에서 ㉠+㉡+㉢의 값을 구하여라.")
      + `<div style="display:block;width:max-content;max-width:100%;margin:.3em auto;padding:.25em .6em;border:1px solid #222;text-align:left;line-height:1.9">㉠ = 1.88 ÷ 0.47<br>㉡ = 18.8 ÷ 0.47<br>㉢ = 188 ÷ 0.47</div>`,
    answer: "444",
    solution: P("㉠=1.88÷0.47=4, ㉡=18.8÷0.47=40, ㉢=188÷0.47=400이다. 따라서 ㉠+㉡+㉢=4+40+400=444이다."),
    resultContract: "single-value",
    sourceItemId,
    sourceStructurePreserved: true,
    sourceExact: true,
    independentAnswerCalculated: true,
    handwrittenAnswerMatches: true,
    publisherAnswerVerified: false,
    officialAnswerVerified: false,
    automaticGrading: false
  };
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 3단원 첫 묶음에서 원문·규칙 그림·계산·필기 답이 일치한 문항만 등록한다.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH21;
  if (!batch) throw new Error("6-2 실력 원문 21차 등록 전에 검수 묶음을 불러와야 합니다.");
  const review = batch.items.find(item => item.sourceItemId === "6-2s-u3-e2-example-1");
  if (!review?.sourceReadable || !review.verified || !review.independent || review.handwriting !== "match") {
    throw new Error("6-2 실력 예제 2-1의 원문·답 검증 상태를 찾지 못했습니다.");
  }

  const P = body => `<p>${body}</p>`;
  const cube = (i, j, k, originX, originY, size, stage, column, level) => {
    const h = Math.sqrt(3) * size / 2;
    const d = size / 2;
    const vertex = (x, y, z) => `${originX + (x + y) * h},${originY + (x - y) * d - z * size}`;
    const face = points => points.map(([x, y, z]) => vertex(x, y, z)).join(" ");
    const top = face([[i, j, k + 1], [i + 1, j, k + 1], [i + 1, j + 1, k + 1], [i, j + 1, k + 1]]);
    const left = face([[i, j, k], [i + 1, j, k], [i + 1, j, k + 1], [i, j, k + 1]]);
    const right = face([[i + 1, j, k], [i + 1, j + 1, k], [i + 1, j + 1, k + 1], [i + 1, j, k + 1]]);
    return `<g data-stack-step="${stage}" data-cube-column="${column}" data-cube-level="${level}" data-cube="true" stroke="#111" stroke-width="1.2" stroke-linejoin="round">
      <polygon points="${top}" fill="#fff" fill-opacity="1"/>
      <polygon points="${left}" fill="#ddd" fill-opacity="1"/>
      <polygon points="${right}" fill="#f4f4f4" fill-opacity="1"/>
    </g>`;
  };
  function stack(index, startX) {
    const size = 18;
    const depth = size / 2;
    const originY = index <= 3 ? 146 : 146 - (index - 1) * depth;
    const cubes = [];
    if (index <= 3) {
      for (let j = 0; j < index; j += 1) {
        for (let k = 0; k <= j; k += 1) cubes.push({ i: 0, j, k, column: j, level: k, stage: index });
      }
    } else {
      for (let i = 0; i < index; i += 1) {
        for (let k = 0; k < index - i; k += 1) cubes.push({ i, j: 0, k, column: i, level: k, stage: index });
      }
    }
    cubes.sort((a, b) => b.j - a.j || a.i - b.i || a.k - b.k);
    return cubes.map(({ i, j, k, stage, column, level }) => cube(i, j, k, startX, originY, size, stage, column, level)).join("");
  }
  const names = ["첫째", "둘째", "셋째", "넷째", "다섯째"];
  const steps = `<svg viewBox="0 0 820 220" role="img" aria-label="첫째부터 다섯째까지 쌓기나무 모양" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:820px;height:auto;display:block;margin:10px auto">
    ${names.map((name, index) => `<g transform="translate(${index * 156},0)">${stack(index + 1, 18)}<text x="${(18 + Math.sqrt(3) * 18 / 2 + index * Math.sqrt(3) * 18 / 4).toFixed(3)}" y="202" transform="translate(${(index * Math.sqrt(3) * 18 / 8).toFixed(3)},0)" text-anchor="middle" fill="#111" font-family="inherit" font-size="14">${name}</text></g>`).join("")}
    <text x="788" y="150" text-anchor="middle" fill="#111" font-family="inherit" font-size="18">…</text>
  </svg>`;
  const sourceItemId = review.sourceItemId;
  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt: P("오른쪽 그림과 같은 규칙으로 쌓기나무를 쌓으려고 한다. 규칙을 찾아 여섯 번째 모양을 쌓는 데 필요한 쌓기나무는 모두 몇 개인지 구하여라.") + steps,
    answer: "21개",
    solution: P("각 모양의 쌓기나무 수는 1, 3, 6, 10, 15개이고, 늘어나는 수는 차례로 2개, 3개, 4개, 5개이다. 다음에는 6개 늘어나므로 여섯 번째 모양에는 15+6=21개가 필요하다."),
    resultContract: review.contract,
    sourceItemId,
    sourceStructurePreserved: true,
    sourceExact: true,
    independentAnswerCalculated: true,
    handwrittenAnswerMatches: true,
    publisherAnswerVerified: false,
    officialAnswerVerified: false,
    automaticGrading: false
  };
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 3단원 묶음 2에서 원문·위쪽 도식·표·독립 계산·필기 답이 일치한 문항만 등록한다.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH22;
  if (!batch) throw new Error("6-2 실력 원문 22차 등록 전에 검수 묶음을 불러와야 합니다.");
  const sourceItemId = "6-2s-u3-e3-example-3";
  const review = batch.items.find(item => item.sourceItemId === sourceItemId);
  if (!review?.sourceReadable || !review.verified || !review.independent || review.handwriting !== "match") {
    throw new Error("6-2 실력 예제 3-3의 원문·답 검증 상태를 찾지 못했습니다.");
  }

  const prompt = `<p>다음 그림은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양으로, 각 칸의 수는 그 칸에 쌓아 올린 쌓기나무의 개수이다. 이 쌓기나무 모양의 바닥면을 포함한 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.</p>`;
  const diagram = `<svg viewBox="0 0 900 250" role="img" aria-label="위에서 본 쌓기나무 높이 도식과 색칠된 면 수별 응답표" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:900px;height:auto;display:block;margin:10px auto">
    <g fill="none" stroke="#111" stroke-width="2">
      <rect x="140" y="25" width="58" height="58"/><rect x="198" y="25" width="58" height="58"/>
      <rect x="24" y="83" width="58" height="58"/><rect x="82" y="83" width="58" height="58"/><rect x="140" y="83" width="58" height="58"/><rect x="198" y="83" width="58" height="58"/>
      <rect x="24" y="141" width="58" height="58"/><rect x="82" y="141" width="58" height="58"/><rect x="140" y="141" width="58" height="58"/>
    </g>
    <g fill="#111" font-family="inherit" font-size="34" text-anchor="middle" dominant-baseline="central">
      <text x="169" y="54">2</text><text x="227" y="54">2</text>
      <text x="53" y="112">4</text><text x="111" y="112">3</text><text x="169" y="112">2</text><text x="227" y="112">1</text>
      <text x="53" y="170">3</text><text x="111" y="170">2</text><text x="169" y="170">1</text>
    </g>
    <g fill="none" stroke="#111" stroke-width="2">
      <path d="M370 77H844V181H370Z M449 77V181 M528 77V181 M607 77V181 M686 77V181 M765 77V181 M370 129H844"/>
    </g>
    <g fill="#111" font-family="inherit" font-size="31" text-anchor="middle" dominant-baseline="central">
      <text x="409.5" y="103">0</text><text x="488.5" y="103">1</text><text x="567.5" y="103">2</text><text x="646.5" y="103">3</text><text x="725.5" y="103">4</text><text x="804.5" y="103">5</text>
    </g>
  </svg>`;
  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt: prompt + diagram,
    answer: "0, 2, 5, 7, 5, 1",
    solution: "각 칸에 표시된 높이대로 쌓기나무를 놓고, 각 쌓기나무의 위·아래·네 옆면 가운데 다른 쌓기나무와 맞닿지 않은 면을 세어 노출 면 수별로 분류한 뒤 개수를 합산한다.",
    resultContract: review.contract,
    sourceItemId,
    sourceStructurePreserved: true,
    sourceExact: true,
    independentAnswerCalculated: true,
    handwrittenAnswerMatches: true,
    publisherAnswerVerified: false,
    officialAnswerVerified: false,
    automaticGrading: false
  };
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 1. 확정되지 않은 답은 비워 두고 잠근다.
(function (root) {
  "use strict";
  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const P = body => `<p>${body}</p>`;
  const L = body => `<div style="text-align:center">${body}</div>`;
  const rectangleArrange = `<svg viewBox="0 0 240 240" role="img" aria-label="합동인 직사각형 네 개를 붙여 만든 정사각형과 가운데의 색칠되지 않은 정사각형" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:240px;height:auto;display:block;margin:8px auto"><rect x="10" y="10" width="146" height="73" fill="#ddd" stroke="#222" stroke-width="1.5"/><rect x="156" y="10" width="73" height="146" fill="#ddd" stroke="#222" stroke-width="1.5"/><rect x="83" y="156" width="146" height="73" fill="#ddd" stroke="#222" stroke-width="1.5"/><rect x="10" y="83" width="73" height="146" fill="#ddd" stroke="#222" stroke-width="1.5"/><rect x="83" y="83" width="73" height="73" fill="white" stroke="#222" stroke-width="1.5"/></svg>`;
  const trapezoid = `<svg viewBox="0 0 230 190" role="img" aria-label="윗변 ㉮, 아랫변 ㉯, 오른쪽 높이 ㉰가 표시된 사다리꼴" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:230px;height:auto;display:block;margin:8px auto"><path d="M70 28L170 28L170 160L20 160Z" fill="#eee" stroke="#222" stroke-width="2"/><line x1="170" y1="28" x2="170" y2="160" stroke="#222" stroke-width="2"/><text x="120" y="20" text-anchor="middle" font-size="20">㉮</text><text x="95" y="184" text-anchor="middle" font-size="20">㉯</text><text x="194" y="100" text-anchor="middle" font-size="20">㉰</text></svg>`;
  const overlap = `<svg viewBox="0 0 250 220" role="img" aria-label="점무늬 직각삼각형 ㉮와 정사각형 ㉯가 겹치고 공통 부분은 짙은 점무늬로 표시된 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:250px;height:auto;display:block;margin:8px auto"><defs><pattern id="source62u4baseDots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="#555"/></pattern><pattern id="source62u4dots" width="2" height="2" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".95" fill="#222"/></pattern></defs><path d="M34 18L34 194L174 194Z" fill="url(#source62u4baseDots)" stroke="#222" stroke-width="2"/><rect x="92" y="112" width="82" height="82" fill="url(#source62u4baseDots)" stroke="#222" stroke-width="2"/><path d="M92 112L108.75 112L174 194L92 194Z" fill="url(#source62u4dots)" stroke="#222" stroke-width="1"/><path d="M34 184H44V194" fill="none" stroke="#222" stroke-width="1.2"/><text x="73" y="142" font-size="20">㉮</text><text x="143" y="154" font-size="20">㉯</text></svg>`;
  const originals = {
    "6-2s-u4-e1-example-1": {
      prompt: P(`비율이 ${F(3, 4)}인 자연수의 비 중에서 전항과 후항의 합이 30보다 크고 100보다 작은 비는 모두 몇 개인가?`),
      answer: "10개",
      solution: P(`비율이 ${F(3, 4)}인 자연수의 비는 3:4의 배수이다. 전항과 후항의 합이 30보다 크고 100보다 작은 경우를 세면 10개이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e1-example-2": {
      prompt: P(`형의 키는 어머니의 키의 ${F(6, 7)}이고, 동생의 키는 형의 키의 ${F(11, 12)}이다. 어머니와 동생의 키의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "14:11",
      solution: P(`동생의 키는 어머니 키의 ${F(6, 7)}×${F(11, 12)}=${F(11, 14)}이므로 어머니와 동생의 키의 비는 14:11이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e1-example-3": {
      prompt: P(`들이가 96L인 물통은 가 수도에서 물을 받았고, 들이가 114L인 물통은 나 수도에서 물을 받았다. 두 물통에 각각 가득 받는 데 걸린 시간이 같았다면 1분에 가 수도와 나 수도에서 나오는 물의 양의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "16:19",
      solution: P(`같은 시간 동안 받은 물의 양의 비와 1분 동안 나오는 물의 양의 비는 같다. 96:114를 간단히 하면 16:19이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e1-example-4": {
      prompt: P(`오른쪽 그림은 합동인 직사각형 4개를 겹치지 않게 붙여 만든 정사각형이다. 직사각형 한 개의 넓이는 405cm²이고, 직사각형으로 둘러싸인 부분(색칠되지 않은 부분)의 넓이는 144cm²이다. 세로가 가로보다 길 때, 가로와 세로의 길이의 비를 간단한 자연수의 비로 나타내어라.`) + rectangleArrange,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u4-e1-mission-1": {
      prompt: P(`48:40과 비율이 같은 비를 구하려고 한다. 전항과 후항이 자연수로 이루어진 비 중에서 후항이 10보다 크고 30보다 작은 비는 모두 몇 개인가?`),
      answer: "3개",
      solution: P(`48:40을 간단히 하면 6:5이다. 후항이 10보다 크고 30보다 작은 자연수인 경우를 세면 3개이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e1-mission-2": {
      prompt: P(`같은 수학 문제집을 한 권 푸는데 윤서는 45일이 걸렸고, 라나는 55일 걸렸다. 윤서와 라나가 한 달에 문제집을 푼 양을 간단한 자연수의 비로 나타내어라. (단, 매일 문제집을 푼 양은 각자 같다.)`),
      answer: "11:9",
      solution: P(`하루에 푼 양의 비는 ${F(1, 45)}:${F(1, 55)}=55:45=11:9이다. 한 달 동안 푼 양의 비도 11:9이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e1-mission-3": {
      prompt: P(`재현이의 몸무게는 준범이 몸무게의 ${F(5, 8)}이고, 현우의 몸무게는 재현이 몸무게의 1${F(2, 5)}배이다. 준범이와 현우의 몸무게의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "8:7",
      solution: P(`재현이와 준범이의 몸무게의 비는 5:8이고, 현우는 재현이의 ${F(7, 5)}배이다. 준범이와 현우의 몸무게의 비를 간단히 하면 8:7이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e1-mission-4": {
      prompt: P(`7600원을 형과 동생이 나누어 가지려고 한다. 형이 동생보다 2400원 더 많이 가진다면, 형과 동생이 가지게 되는 돈의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "25:13",
      solution: P(`동생은 2600원, 형은 5000원을 가지므로 형과 동생이 가지는 돈의 비는 5000:2600=25:13이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e1-mission-5": {
      prompt: P(`겉넓이가 각각 5400cm², 3750cm²인 정육면체 ㉮와 ㉯가 있다. 두 정육면체 ㉮와 ㉯의 모든 모서리의 합의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "6:5",
      solution: P(`정육면체의 한 모서리의 길이는 각각 30cm, 25cm이므로 모든 모서리 길이의 비도 30:25=6:5이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e2-example-1": {
      prompt: P(`다음은 ㉮, ㉯, ㉰ 세 그릇의 들이의 비를 나타낸 것이다. ㉮ 그릇의 들이가 20L일 때, ㉰ 그릇의 들이는 몇 L인가?`) + L(`㉮:㉯ = ${F(1, 5)}:${F(1, 4)}　　㉯:㉰ = 4:7`),
      answer: "43 3/4L",
      solution: P(`㉮:㉯=${F(4, 5)}이고 ㉯:㉰=4:7이므로 ㉮:㉯:㉰=16:20:35이다. ㉮가 20L일 때 ㉰는 43${F(3, 4)}L이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e2-example-2": {
      prompt: P(`두 상품 ㉮와 ㉯가 있다. ㉮의 정가에 정가의 35%를 더 붙인 금액과 ㉯의 정가에서 10% 할인한 금액이 같다고 한다. 두 상품 ㉮와 ㉯의 정가의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "2:3",
      solution: P(`㉮의 정가를 a, ㉯의 정가를 b라 하면 1.35a=0.9b이므로 a:b=2:3이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e2-example-3": {
      prompt: P(`운수는 가지고 있던 철사의 ${F(5, 8)}을 사용하고, 석재는 가지고 있던 철사의 ${F(7, 12)}을 사용하였더니 운수와 석재에게 남은 철사의 비가 5:7이었다. 운수와 석재가 처음에 가지고 있던 철사의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u4-e2-example-4": {
      prompt: P(`크기가 다른 병 ㉮와 ㉯가 있다. 병 ㉮에는 주스가 전체의 ${F(2, 3)}만큼, 병 ㉯에는 주스가 전체의 40%만큼 들어있다. 이 두 개의 병에서 같은 양의 주스를 마셨더니 병 ㉮에는 전체의 ${F(1, 6)}, 병 ㉯에는 전체의 ${F(1, 5)}만큼 남았다. 병 ㉮와 병 ㉯의 들이의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u4-e2-mission-2": {
      prompt: P(`다음 사다리꼴에서 ㉮와 ㉯의 길이의 비는 3:5이고, ㉯와 ㉰의 길이의 비는 8:9이다. ㉮의 길이가 7.2cm일 때 사다리꼴의 넓이는 몇 cm²인가? 소수로 나타내어라.`) + trapezoid,
      answer: "129.6cm²",
      solution: P(`㉯의 길이는 12cm, 높이 ㉰의 길이는 13.5cm이다. 사다리꼴의 넓이는 (7.2+12)×13.5÷2=129.6cm²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e2-mission-3": {
      prompt: P(`과일 가게에서 수박 한 통을 정가에서 16% 할인하여 판매한 금액은 파인애플 한 개를 정가에서 ${F(1, 5)}만큼 할인하여 판매한 금액의 2배이다. 수박 한 통과 파인애플 한 개의 정가의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "40:21",
      solution: P(`수박의 판매가는 정가의 84%, 파인애플의 판매가는 정가의 80%이다. 84%×수박 정가=2×80%×파인애플 정가이므로 정가의 비는 40:21이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e2-mission-4": {
      prompt: P(`직각삼각형 ㉮와 정사각형 ㉯의 넓이의 비는 8:3이다. 두 도형의 겹쳐진 부분의 넓이는 ㉮의 넓이의 ${F(6, 25)}일 때, 겹쳐진 부분의 넓이는 ㉯의 넓이의 몇 %인가?`) + overlap,
      answer: "64%",
      solution: P(`겹쳐진 부분의 넓이와 ㉯의 넓이의 비는 ${F(6, 25)}×${F(8, 3)}=64/100이므로 64%이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e2-mission-5": {
      prompt: P(`1분 동안 8.4L의 물이 나오는 수도로 구멍이 난 넓은 욕조에 물을 받으려고 한다. 1분 동안 수도에서 나오는 물의 양과 구멍으로 새는 물의 양의 비율은 8:1이다. 20분 후 이 욕조에 들어 있는 물은 몇 L인지 구하여라. (단, 수도에서 나오는 물의 양은 일정하다.)`),
      answer: "147L",
      solution: P(`1분 동안 빠져나가는 물은 8.4÷8=1.05L이다. 1분 동안 욕조에 더해지는 물은 8.4−1.05=7.35L이므로 20분 후에는 147L이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e2-mission-6": {
      prompt: P(`신영이는 가지고 있던 돈의 ${F(3, 5)}을 쓰고, 지현이는 가지고 있던 돈의 ${F(2, 5)}를 썼더니 신영이와 지현이에게 남은 돈의 비가 7:3이었다. 신영이와 지현이가 처음에 가지고 있던 돈의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u4-e3-exploration": {
      prompt: P(`철호와 병식이가 지난주에 가지고 있던 용돈의 비는 3:2였다. 이번 주에는 철호는 900원을 더 받았고, 병식이는 500원을 사용하여 철호와 병식이가 가지고 있는 용돈의 비가 5:3이 되었다. 현재 병식이가 가지고 있는 용돈은 얼마인가?`),
      answer: "9900원",
      solution: P(`처음 용돈을 각각 3x원, 2x원이라 하면 (3x+900):(2x−500)=5:3이다. 이를 풀면 x=5200이고, 현재 병식이의 용돈은 2×5200−500=9900원이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e3-example-1": {
      prompt: P(`갑, 을, 병 세 명이 500m 달리기를 한다. 갑이 결승점을 지날 때 을은 450m 지점을 지나고 병은 480m 지점을 지났다. 을과 병이 일정한 빠르기로 계속 달린다면 병이 결승점을 지날 때 을은 몇 m 지점을 지나겠는가?`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u4-e3-example-2": {
      prompt: P(`1시간에 3분씩 빨리 가는 시계가 있다. 이 시계는 오후 (　)시 (　)분에 1시 30분을 가리키고 있었고, 그날 오후 5시에는 정확한 시각을 가리키고 있었다. (　) 안을 알맞게 채우시오.`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH25?.items.find(candidate => candidate.sourceItemId === sourceItemId);
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...item,
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review?.independent === true,
      handwrittenAnswerMatches: review?.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 4단원 검수 묶음 2. 확인된 원문만 기록하고 미확정 답은 비워 둔다.
(function (root) {
  "use strict";
  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}와 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;
  const L = body => `<div style="text-align:center">${body}</div>`;
  const trapezoidDiagram = `<svg viewBox="0 0 330 190" role="img" aria-label="직사각형 ㄱㄴㄷㄹ을 위쪽의 ㅁ과 아래쪽의 ㅂ을 잇는 선분으로 나눈 그림. 왼쪽 사다리꼴은 가, 오른쪽 사다리꼴은 나" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:330px;height:auto;display:block;margin:8px auto;font-family:inherit"><path d="M28 24H302V164H28Z" fill="white" stroke="#222" stroke-width="1.5"/><line x1="135" y1="24" x2="211" y2="164" stroke="#222" stroke-width="1.5"/><text x="18" y="18" font-size="15">ㄱ</text><text x="306" y="18" font-size="15">ㄴ</text><text x="18" y="181" font-size="15">ㄹ</text><text x="306" y="181" font-size="15">ㄷ</text><text x="130" y="17" font-size="15">ㅁ</text><text x="207" y="181" font-size="15">ㅂ</text><text x="57" y="104" font-size="18">(가)</text><text x="232" y="104" font-size="18">(나)</text></svg>`;
  const originals = {
    "6-2s-u4-e3-example-3": {
      prompt: P(`지후이는 마당에 묘목 두 그루를 심었다. 처음에는 묘목의 길이의 비가 13:9였고, 한 달 후에는 똑같이 20cm씩 자라서 길이의 비가 9:7이 되었다. 두 묘목의 처음 길이는 각각 몇 cm인가?`),
      answer: "52cm, 36cm",
      solution: P(`처음 길이를 각각 13xcm, 9xcm라 하면 (13x+20):(9x+20)=9:7이다. 이를 풀면 x=4이므로 처음 길이는 각각 52cm, 36cm이다.`),
      resultContract: "ordered-pair"
    },
    "6-2s-u4-e3-example-4": {
      prompt: P(`예나, 준우, 민경이는 우표를 모으고 있다. 예나와 민경이가 모은 우표의 장수는 153장이고, 준우와 민경이가 모은 우표의 장수는 189장이다. 예나와 준우가 모은 우표 장수의 비가 4:7일 때, 예나, 준우, 민경이가 모은 우표의 장수를 각각 구하여라.`),
      answer: "48장, 84장, 105장",
      solution: P(`예나와 준우의 우표 수를 4x장, 7x장이라 하면 민경이는 153−4x장이다. 7x+(153−4x)=189에서 x=12이므로 세 사람의 우표 수는 각각 48장, 84장, 105장이다.`),
      resultContract: "ordered-list"
    },

    "6-2s-u4-e3-mission-2": {
      prompt: P(`규석이는 100원짜리 동전과 50원짜리 동전을 합하여 40개 가지고 있다. 규석이가 가진 100원짜리 동전과 50원짜리 동전의 금액의 비가 6:7일 때, 50원짜리 동전은 몇 개인가?`),
      answer: "28개",
      solution: P(`100원짜리와 50원짜리 동전 수를 각각 x개, y개라 하면 x+y=40이고 100x:50y=6:7이다. 이를 풀면 y=28이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e3-mission-3": {
      prompt: P(`어제까지 언니와 동생의 통장에 예금된 금액의 비는 5:3이었으나 오늘 언니가 75000원을 찾고 동생은 10000원을 저금하여 통장에 예금된 금액의 비가 3:4가 되었다. 현재 언니의 통장에는 얼마가 남아 있는가?`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u4-e3-mission-4": {
      prompt: P(`형규와 세민이가 가진 우표 수의 비는 7:3이다. 형규가 우표 6장을 세민이에게 주었더니 형규와 세민이가 가진 우표 수의 비는 3:2가 되었다. 처음에 형규가 가진 우표는 몇 장인가?`),
      answer: "42장",
      solution: P(`처음 우표 수를 각각 7x장, 3x장이라 하면 (7x−6):(3x+6)=3:2이다. 이를 풀면 x=6이므로 처음에 형규가 가진 우표는 42장이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e3-mission-5": {
      prompt: P(`1시간에 6분씩 늦게 가는 시계가 있다. 오늘 오후 10시에 시계를 정확히 맞추었다면 다음 날 이 시계가 오후 1시를 가리킬 때, 정확한 시계로는 오후 몇 시 몇 분이겠는가?`),
      answer: "오후 2시 40분",
      solution: P(`시계가 표시한 15시간 동안 실제로는 15×60/54=16시간 40분이 지난다. 오늘 오후 10시에서 16시간 40분 뒤는 다음 날 오후 2시 40분이다.`),
      resultContract: "date-time"
    },
    "6-2s-u4-e4-example-2": {
      prompt: P(`다음을 보고 가, 나, 다를 간단한 자연수의 연비로 나타내어라.`) + L(`가×2 = 나×3 = 다×5`),
      answer: "15:10:6",
      solution: P(`가×2=나×3=다×5의 공통값을 k라 하면 가:나:다는 1/2:1/3:1/5이다. 이를 자연수의 연비로 나타내면 15:10:6이다.`),
      resultContract: "ordered-list"
    },
    "6-2s-u4-e4-example-4": {
      prompt: P(`가, 나, 다 세 개의 원 모양의 바퀴가 맞닿아 돌고 있다. 가와 나의 둘레의 길이의 비는 15:16이고 나와 다의 둘레의 길이의 비는 25:18이다. 가, 나, 다 세 개의 바퀴의 회전수를 간단한 자연수의 연비로 나타내어라.`),
      answer: "",
      solution: "",
      resultContract: "ordered-list"
    },
    "6-2s-u4-e4-mission-1": {
      prompt: P(`다음을 보고 가:나:다를 간단한 자연수의 연비로 나타내어라.`) + L(`가 ÷ ${F(3, 4)} = 나 ÷ ${M(2, 1, 4)},　가 ÷ 6 = 다 ÷ 2.5`),
      answer: "",
      solution: "",
      resultContract: "ordered-list"
    },
    "6-2s-u4-e4-mission-2": {
      prompt: P(`다음 그림은 직사각형 ㄱㄴㄷㄹ을 (가), (나) 두 개의 사다리꼴로 나눈 것이다. 선분 ㄱㅁ과 선분 ㄴㅁ의 비는 2:5이고, 선분 ㄹㅂ과 선분 ㅂㄷ의 비는 2:1일 때, 사다리꼴 (가)와 (나)의 넓이의 비를 간단한 자연수의 비로 나타내어라.`) + trapezoidDiagram,
      answer: "",
      solution: "",
      resultContract: "ordered-list"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH26?.items.find(candidate => candidate.sourceItemId === sourceItemId);
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...item,
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review?.independent === true,
      handwrittenAnswerMatches: review?.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 3. 확인된 원문만 기록하고 미확정 답은 비워 둔다.
(function (root) {
  "use strict";
  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const P = body => `<p>${body}</p>`;
  const threeCircleDiagram = `<svg viewBox="0 0 340 260" role="img" aria-label="세 개의 원이 겹쳐 있고 가운데 세 원의 공통 부분이 진한 점무늬로 색칠된 그림. 위쪽 원은 ㉠, 왼쪽 원은 ㉡, 오른쪽 원은 ㉢" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:340px;height:auto;display:block;margin:8px auto;font-family:inherit"><defs><pattern id="source62-u4-e4m4-dots" width="2" height="2" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".95" fill="#222"/></pattern><clipPath id="source62-u4-e4m4-left"><circle cx="120" cy="157" r="82"/></clipPath><clipPath id="source62-u4-e4m4-right"><circle cx="220" cy="157" r="82"/></clipPath><clipPath id="source62-u4-e4m4-top"><circle cx="170" cy="105" r="76"/></clipPath></defs><g clip-path="url(#source62-u4-e4m4-left)"><g clip-path="url(#source62-u4-e4m4-right)"><g clip-path="url(#source62-u4-e4m4-top)"><rect x="30" y="20" width="280" height="220" fill="url(#source62-u4-e4m4-dots)"/></g></g></g><circle cx="120" cy="157" r="82" fill="none" stroke="#222" stroke-width="2"/><circle cx="220" cy="157" r="82" fill="none" stroke="#222" stroke-width="2"/><circle cx="170" cy="105" r="76" fill="none" stroke="#222" stroke-width="2"/><text x="170" y="20" text-anchor="middle" font-size="19">㉠</text><text x="35" y="165" text-anchor="middle" font-size="19">㉡</text><text x="305" y="165" text-anchor="middle" font-size="19">㉢</text></svg>`;
  const originals = {
    "6-2s-u4-e4-mission-3": {
      prompt: P(`재용이와 태원이 가진 사탕 수의 비는 3:5이고, 태원이와 지연이가 가진 사탕 수의 비는 2:1이다. 재용이가 지연이보다 사탕을 6개 더 많이 가지고 있을 때, 세 사람이 가지고 있는 사탕은 모두 몇 개인가?`),
      answer: "126개",
      solution: P(`재용이:태원:지연의 비는 6:10:5이다. 재용이와 지연이의 차이는 1이고, 이 차가 6개이므로 전체 사탕 수는 21×6=126개이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e4-mission-4": {
      prompt: P(`다음 그림과 같이 세 개의 원이 겹쳐진 곳에 색칠하였다. 색칠한 부분은 원 ㉠의 ${F(2, 3)}, 원 ㉡의 ${F(1, 5)}, 원 ㉢의 ${F(3, 20)}이다. 원 ㉠, ㉡, ㉢의 넓이를 간단한 자연수의 연비로 나타내어라.`) + threeCircleDiagram,
      answer: "9:30:40",
      solution: P(`색칠한 부분을 S라 하면 원 ㉠, ㉡, ㉢의 넓이의 비는 S÷${F(2, 3)}:S÷${F(1, 5)}:S÷${F(3, 20)}=${F(3, 2)}:5:${F(20, 3)}=9:30:40이다.`),
      resultContract: "ordered-list"
    },
    "6-2s-u4-e4-mission-5": {
      prompt: P(`정인이네 과수원에는 사과나무, 배나무, 감나무가 있다. 배나무는 사과나무의 50%이고, 감나무는 배나무의 4${F(1, 2)}배이다. 사과나무가 감나무보다 35그루 더 적을 때, 배나무의 수를 구하여라.`),
      answer: "14그루",
      solution: P(`사과나무, 배나무, 감나무 수의 비는 1:${F(1, 2)}:${F(9, 4)}=4:2:9이다. 감나무와 사과나무의 차이는 5부분이고, 35그루가 5부분이므로 배나무는 2×7=14그루이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e4-mission-6": {
      prompt: P(`50원짜리, 100원짜리, 500원짜리 동전이 있다. 50원짜리와 100원짜리 동전 수의 비는 2:3이고, 100원짜리와 500원짜리 동전 수의 비는 5:4이다. 50원짜리, 100원짜리, 500원짜리 동전의 금액의 합이 56000원일 때, 동전은 모두 몇 개인가?`),
      answer: "259개",
      solution: P(`세 종류 동전 수의 비는 10:15:12이다. 이 비율 한 묶음의 금액은 500+1500+6000=8000원이고, 56000원은 7묶음이다. 동전 수는 (10+15+12)×7=259개이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e5-exploration": {
      prompt: P(`(1) 갑과 을이 합하여 1200만 원을 투자하여 150만 원의 이익금을 얻었다. 이익금을 투자한 금액의 비로 비례배분할 때, 갑이 받은 이익금이 90만 원이라면, 을이 투자한 금액은 얼마인가?`) + P(`(2) 언니와 나, 동생이 ${F(3, 4)}:${F(1, 2)}:${F(3, 8)}의 연비로 돈을 내서 아버지 선물을 사기로 하였다. 언니가 낸 돈이 15000원일 때, 세 사람이 낸 돈의 합은 얼마인가?`),
      answer: "",
      solution: "",
      resultContract: "ordered-pair"
    },
    "6-2s-u4-e5-example-1": {
      prompt: P(`구슬 88개를 민우, 호준, 승주 세 명이 나누어 가졌다. 민우와 호준이가 가진 구슬의 비는 2:3이고, 승주가 가진 구슬은 호준이가 가진 구슬의 2배이다. 승주가 가진 구슬은 몇 개인가?`),
      answer: "48개",
      solution: P(`민우:호준:승주의 구슬 수의 비는 2:3:6이다. 전체 11부분이 88개이므로 승주가 가진 구슬은 88×6÷11=48개이다.`),
      resultContract: "single-value"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH27?.items.find(candidate => candidate.sourceItemId === sourceItemId);
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...item,
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review?.independent === true,
      handwrittenAnswerMatches: review?.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 4. 읽을 수 있는 원문만 등록하고 미확정 답은 비운다.
(function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const P = body => `<p>${body}</p>`;
  const originals = {
    "6-2s-u4-e5-example-3": {
      prompt: P(`은지는 사과와 배를 합하여 128개를 사고 12840원을 냈다. 산 사과와 배의 개수의 비는 7:9이고 사과와 배 한 개의 값의 비는 5:8이다. 사과 한 개의 값은 얼마인가?`),
      answer: "75원",
      solution: P(`사과와 배의 개수는 각각 128×7÷16=56개, 128×9÷16=72개이다. 사과 한 개와 배 한 개의 값의 비가 5:8이므로 사과 한 개의 값을 5, 배 한 개의 값을 8로 놓으면 전체 금액은 56×5+72×8=856이다. 12840÷856=15이므로 사과 한 개의 값은 5×15=75원이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e5-mission-2": {
      prompt: P(`세 수 가, 나, 다가 있다. 가:나=3:2이고, 나의 ${F(1, 4)}은 다의 ${F(3, 8)}과 같다. 세 수 가, 나, 다의 합이 262.5일 때, 나의 값을 구하여라.`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH28?.items.find(candidate => candidate.sourceItemId === sourceItemId);
    if (!review?.sourceReadable) throw new Error(`28차 원문 등록 전에 정확한 원문 판독을 확인해야 합니다: ${sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...item,
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review.independent === true,
      handwrittenAnswerMatches: review.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 4단원 검수 묶음 5의 원문 고정 문항.
(function (root) {
  "use strict";

  const P = body => `<p>${body}</p>`;
  const diagram = `<svg viewBox="0 0 270 190" role="img" aria-label="삼각형 ㄱㄴㄷ의 밑변 ㄴㄷ 위에 점 ㄹ과 점 ㅁ이 있고, 꼭짓점 ㄱ에서 두 점까지 선분을 그어 삼각형 ㄱㄹㅁ 내부를 점무늬로 채운 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:300px;height:auto;display:block;margin:8px auto;font-family:inherit"><defs><pattern id="source62-u4-e5m3-stipple" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="#333"/></pattern></defs><polygon points="27,143 128,20 231,143" fill="none" stroke="#222" stroke-width="2"/><polygon points="128,20 64.1,143 120.1,143" fill="url(#source62-u4-e5m3-stipple)" stroke="none"/><path d="M27 143 L64.1 143 L120.1 143 L231 143 M128 20 L64.1 143 M128 20 L120.1 143" fill="none" stroke="#222" stroke-width="2" stroke-linejoin="round"/><text x="128" y="15" text-anchor="middle" font-size="17">ㄱ</text><text x="20" y="158" text-anchor="middle" font-size="17">ㄴ</text><text x="64" y="161" text-anchor="middle" font-size="17">ㄹ</text><text x="121" y="161" text-anchor="middle" font-size="17">ㅁ</text><text x="239" y="158" text-anchor="middle" font-size="17">ㄷ</text></svg>`;
  const sourceItemId = "6-2s-u4-e5-mission-3";

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  const review = root.HSE_SILRYEOK_BATCH29?.items.find(item => item.sourceItemId === sourceItemId);
  if (!review?.sourceReadable || !review.verified || !review.independent || review.handwriting !== "match") {
    throw new Error(`29차 원문 등록 전에 원문·독립 계산·필기 답 일치를 확인해야 합니다: ${sourceItemId}`);
  }
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt: P(`다음 삼각형 ㄱㄴㄷ에서 선분 ㄴㄹ과 선분 ㄹㄷ의 길이의 비는 2:9이고, 선분 ㄴㅁ과 선분 ㅁㄷ의 길이의 비는 5:6이다. 삼각형 ㄱㄴㄷ의 넓이가 176cm²일 때, 삼각형 ㄱㄹㅁ의 넓이는 몇 cm²인가?`) + diagram,
    answer: "48cm²",
    solution: P(`선분 ㄴㄷ을 11부분으로 보면 ㄴㄹ은 2부분, ㄴㅁ은 5부분이므로 ㄹㅁ은 3부분이다. 삼각형 ㄱㄹㅁ의 넓이는 삼각형 ㄱㄴㄷ의 넓이의 3/11이다. 176×3÷11=48이므로 삼각형 ㄱㄹㅁ의 넓이는 48cm²이다.`),
    resultContract: "single-value",
    sourceItemId,
    sourceStructurePreserved: true,
    sourceExact: true,
    independentAnswerCalculated: true,
    handwrittenAnswerMatches: true,
    publisherAnswerVerified: false,
    officialAnswerVerified: false,
    automaticGrading: false
  };
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 4단원 검수 묶음 6의 원문 고정 문항.
(function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const P = body => `<p>${body}</p>`;
  const sourceItemId = "6-2s-u4-e2-mission-6";
  const review = root.HSE_SILRYEOK_BATCH30?.items.find(item => item.sourceItemId === sourceItemId);
  if (!review?.sourceReadable || !review.verified || !review.independent || review.handwriting !== "match") {
    throw new Error(`30차 원문 등록 전에 원문·독립 계산·필기 답 일치를 확인해야 합니다: ${sourceItemId}`);
  }

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt: P(`신영이는 가지고 있던 돈의 ${F(3, 4)}을 쓰고, 지현이는 가지고 있던 돈의 ${F(2, 5)}를 썼더니 신영이와 지현이에게 남은 돈의 비가 7:3이었다. 신영이와 지현이가 처음에 가지고 있던 돈의 비를 간단한 자연수의 비로 나타내어라.`),
    answer: "28:5",
    solution: P(`처음에 가진 돈을 각각 □원, △원이라 하면 쓰고 남은 돈의 비는 (□×${F(1, 4)}):(△×${F(3, 5)})=7:3이다. 이를 정리하면 처음에 가진 돈의 비 □:△는 28:5이다.`),
    resultContract: "single-value",
    sourceItemId,
    sourceStructurePreserved: true,
    sourceExact: true,
    independentAnswerCalculated: true,
    handwrittenAnswerMatches: true,
    publisherAnswerVerified: false,
    officialAnswerVerified: false,
    automaticGrading: false
  };
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 4단원 Mission 5의 인쇄 원문을 고정 등록한다.
(function (root) {
  "use strict";
  const sourceItemId = "6-2s-u4-e5-mission-5";
  const prompt = "<p>사탕과 초콜릿을 합하여 63개를 사고 13500원을 지불했다. 산 사탕 수와 초콜릿 수의 비는 5:2이고 사탕 5개의 가격과 초콜릿 4개의 가격이 같았다. 사탕 한 개의 가격은 얼마인지 구하여라.</p>";
  const solution = "<p>사탕과 초콜릿의 수의 비는 5:2이고 합이 63개이므로 사탕은 45개, 초콜릿은 18개이다. 사탕 한 개와 초콜릿 한 개의 가격의 비는 4:5이다. 두 종류의 값의 비는 45×4:18×5=2:1이다. 사탕 값은 13500×2÷3=9000원이고, 사탕 한 개의 가격은 9000÷45=200원이다.</p>";

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt,
    answer: "200원",
    solution,
    sourceItemId,
    sourceStructurePreserved: true,
    sourceExact: true,
    independentAnswerCalculated: true,
    handwrittenAnswerMatches: true,
    publisherAnswerVerified: false,
    officialAnswerVerified: false,
    automaticGrading: false,
    resultContract: "single-value"
  };
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 5단원에서 원문·그림·독립 계산·필기 답을 대조한 원문만 등록한다.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH34;
  if (!batch) throw new Error("6-2 실력 원문 34차 등록 전에 검수 묶음을 불러와야 합니다.");
  const byId = new Map(batch.items.map(item => [item.sourceItemId, item]));
  const P = body => `<p>${body}</p>`;
  const defs = `<defs><pattern id="source62u5dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#777"/></pattern></defs>`;
  const wheel = (cx, cy, r, spokes = 6) => `<g fill="#fff" stroke="#222" stroke-width="2"><circle cx="${cx}" cy="${cy}" r="${r}"/><circle cx="${cx}" cy="${cy}" r="${r * .72}" fill="none"/><circle cx="${cx}" cy="${cy}" r="${r * .18}" fill="#222"/>${Array.from({ length: spokes }, (_, i) => { const a = Math.PI * 2 * i / spokes; return `<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(a) * r * .72}" y2="${cy + Math.sin(a) * r * .72}"/>`; }).join("")}</g>`;
  function beltDiagram(bigRadius, smallRadius) {
    const centerDistance = 210;
    const tangentSin = (bigRadius - smallRadius) / centerDistance;
    const tangentCos = Math.sqrt(1 - tangentSin * tangentSin);
    const upperStart = [100 + bigRadius * tangentSin, 90 - bigRadius * tangentCos];
    const upperEnd = [310 + smallRadius * tangentSin, 90 - smallRadius * tangentCos];
    const lowerStart = [100 - bigRadius * tangentSin, 90 + bigRadius * tangentCos];
    const lowerEnd = [310 - smallRadius * tangentSin, 90 + smallRadius * tangentCos];
    return `<svg viewBox="0 0 420 180" role="img" aria-label="두 크기가 다른 바퀴를 벨트로 연결한 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:420px;height:auto;display:block;margin:8px auto"><path d="M${upperStart[0]} ${upperStart[1]}L${upperEnd[0]} ${upperEnd[1]}M${lowerStart[0]} ${lowerStart[1]}L${lowerEnd[0]} ${lowerEnd[1]}" fill="none" stroke="#222" stroke-width="2.4"/>${wheel(100, 90, bigRadius)}${wheel(310, 90, smallRadius)}</svg>`;
  }
  const beltWheels = beltDiagram(48, 32);
  const ratioBeltWheels = beltDiagram(60, 20);
  const explorationPi = `<svg viewBox="0 0 440 160" role="img" aria-label="원에 내접한 정육각형과 정사각형에 내접한 원" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:8px auto"><circle cx="82" cy="80" r="52" fill="none" stroke="#222" stroke-width="1.8"/><polygon points="82,28 127,54 127,106 82,132 37,106 37,54" fill="none" stroke="#222" stroke-width="1.8"/><g stroke="#222" stroke-width="1.2">${[-90,-30,30,90,150,210].map(a => { const rad = a * Math.PI / 180; return `<line x1="82" y1="80" x2="${82 + 52 * Math.cos(rad)}" y2="${80 + 52 * Math.sin(rad)}"/>`; }).join("")}</g><rect x="245" y="28" width="104" height="104" fill="none" stroke="#222" stroke-width="1.8"/><circle cx="297" cy="80" r="52" fill="none" stroke="#222" stroke-width="1.8"/><path d="M245 80H349M297 28V132" fill="none" stroke="#222" stroke-width="1.2"/></svg>`;
  const threeCanArrangements = `<svg viewBox="0 0 460 170" role="img" aria-label="원기둥 모양의 통 세 개를 한 줄과 삼각형으로 놓은 두 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:460px;height:auto;display:block;margin:8px auto">${defs}<g fill="url(#source62u5dots)" stroke="#222" stroke-width="1.8"><circle cx="72" cy="62" r="28"/><circle cx="128" cy="62" r="28"/><circle cx="184" cy="62" r="28"/><circle cx="310" cy="62" r="28"/><circle cx="282" cy="110" r="28"/><circle cx="338" cy="110" r="28"/></g><text x="122" y="155" text-anchor="middle" font-size="18">(가)</text><text x="310" y="155" text-anchor="middle" font-size="18">(나)</text></svg>`;
  const pondRoller = `<svg viewBox="0 0 300 170" role="img" aria-label="반지름이 표시된 원 모양의 연못과 굴렁쇠" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:300px;height:auto;display:block;margin:8px auto"><circle cx="165" cy="82" r="58" fill="none" stroke="#222" stroke-width="2"/><circle cx="165" cy="82" r="3" fill="#222"/><path d="M165 82H223" stroke="#222" stroke-width="1.4"/><text x="187" y="72" font-size="15">9 m</text><circle cx="48" cy="128" r="16" fill="none" stroke="#222" stroke-width="2"/><circle cx="48" cy="128" r="4" fill="none" stroke="#222" stroke-width="1.2"/></svg>`;
  const track = `<svg viewBox="0 0 560 220" role="img" aria-label="양 끝이 반원인 트랙과 표시된 길이" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:560px;height:auto;display:block;margin:8px auto"><defs><pattern id="source62u5trackdots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".8" fill="#555"/></pattern></defs><path d="M150 34H410A76 76 0 0 1 410 186H150A76 76 0 0 1 150 34Z" fill="url(#source62u5trackdots)" stroke="#222" stroke-width="2"/><path d="M150 34V186M410 34V186" fill="none" stroke="#333" stroke-width="1.4" stroke-dasharray="3 4"/><path d="M150 34h13v13M410 34h-13v13M150 186h13v-13M410 186h-13v-13" fill="none" stroke="#222" stroke-width="1.4"/><path d="M150 205 Q280 219 410 205" fill="none" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/><text x="280" y="217" text-anchor="middle" font-size="15">39.25m</text><text x="162" y="115" font-size="15">23m</text></svg>`;
  const fourCircleRadius = 36;
  const fourCircleOffset = fourCircleRadius * Math.SQRT2;
  const fourCircleCenters = [
    { position: "top", cx: 110, cy: 110 - fourCircleOffset, start: 135, end: 45 },
    { position: "right", cx: 110 + fourCircleOffset, cy: 110, start: 225, end: 135 },
    { position: "bottom", cx: 110, cy: 110 + fourCircleOffset, start: 315, end: 225 },
    { position: "left", cx: 110 - fourCircleOffset, cy: 110, start: 45, end: 315 }
  ];
  const fourCircleGeometry = fourCircleCenters.map(circle => {
    const point = angle => {
      const radian = angle * Math.PI / 180;
      return [circle.cx + fourCircleRadius * Math.cos(radian), circle.cy + fourCircleRadius * Math.sin(radian)];
    };
    const [startX, startY] = point(circle.start);
    const [endX, endY] = point(circle.end);
    return {
      circle: `<circle data-circle-position="${circle.position}" cx="${circle.cx}" cy="${circle.cy}" r="${fourCircleRadius}"/>`,
      arc: `<path data-outer-perimeter-arc="${circle.position}" data-arc-degrees="270" d="M${startX} ${startY}A${fourCircleRadius} ${fourCircleRadius} 0 1 1 ${endX} ${endY}"/>`
    };
  });
  const fourCircles = `<svg viewBox="0 0 220 220" role="img" aria-label="서로 붙어 있는 원 네 개의 안쪽 가는 원호와 바깥쪽 굵은 원호" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:220px;height:auto;display:block;margin:8px auto"><g fill="#fff" stroke="#777" stroke-width="1.2">${fourCircleGeometry.map(item => item.circle).join("")}</g><g fill="none" stroke="#111" stroke-width="3" stroke-linecap="round">${fourCircleGeometry.map(item => item.arc).join("")}</g></svg>`;
  const sevenCanCenters = [[85,58],[145,58],[55,110],[115,110],[175,110],[85,162],[145,162]];
  const sevenCanRope = "M85 28H145A30 30 0 0 1 171 43L201 95A30 30 0 0 1 201 125L171 177A30 30 0 0 1 145 192H85A30 30 0 0 1 59 177L29 125A30 30 0 0 1 29 95L59 43A30 30 0 0 1 85 28Z";
  const sevenCircles = `<svg viewBox="0 0 230 220" role="img" aria-label="반지름이 같은 원 일곱 개를 두 개, 세 개, 두 개로 쌓아 끈으로 묶은 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:240px;height:auto;display:block;margin:8px auto"><defs><pattern id="source62u5canfill" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#666"/></pattern></defs><path d="${sevenCanRope}" fill="none" stroke="#222" stroke-width="2.2"/><g fill="url(#source62u5canfill)" stroke="#222" stroke-width="1.7">${sevenCanCenters.map(([cx,cy],index)=>`<circle data-can-circle="${index+1}" cx="${cx}" cy="${cy}" r="30"/>`).join("")}</g></svg>`;
  const incircleSquare = `<svg viewBox="0 0 220 230" role="img" aria-label="한 변의 길이가 20cm인 정사각형 안에 그린 가장 큰 원" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:220px;height:auto;display:block;margin:8px auto"><rect x="38" y="22" width="144" height="144" fill="none" stroke="#222" stroke-width="1.8"/><circle cx="110" cy="94" r="72" fill="url(#source62u5dots)" stroke="#222" stroke-width="1.8"/><path d="M38 179 Q110 198 182 179" fill="none" stroke="#555" stroke-width="1.2" stroke-dasharray="3 4"/><text x="110" y="211" text-anchor="middle" font-size="15">20 cm</text></svg>`;
  const fiveDiameters = `<svg viewBox="0 0 240 240" role="img" aria-label="다섯 개의 지름으로 나누어진 원과 색칠된 다섯 부채꼴" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:240px;height:auto;display:block;margin:8px auto"><defs><pattern id="source62u5fanfill" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#555"/></pattern></defs><circle cx="120" cy="120" r="88" fill="#fff" stroke="#222" stroke-width="1.8"/><g fill="url(#source62u5fanfill)" stroke="none">${Array.from({ length: 10 }, (_, i) => { if (i % 2) return ""; const a1 = (-90 + i * 18) * Math.PI / 180; const a2 = (-90 + (i + 1) * 18) * Math.PI / 180; const x1 = 120 + 88 * Math.cos(a1), y1 = 120 + 88 * Math.sin(a1), x2 = 120 + 88 * Math.cos(a2), y2 = 120 + 88 * Math.sin(a2); return `<path data-shaded-sector="${i / 2 + 1}" d="M120 120L${x1} ${y1}A88 88 0 0 1 ${x2} ${y2}Z"/>`; }).join("")}</g><g stroke="#222" stroke-width="1.4">${[-90,-54,-18,18,54].map(a => { const r = a * Math.PI / 180; const x1 = 120 + 88 * Math.cos(r), y1 = 120 + 88 * Math.sin(r), x2 = 120 - 88 * Math.cos(r), y2 = 120 - 88 * Math.sin(r); return `<line data-diameter="true" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; }).join("")}</g></svg>`;
  const mirrorStickers = `<svg viewBox="0 0 260 260" role="img" aria-label="원 모양의 거울 둘레에 화살표 모양 스티커 스물네 개가 같은 간격으로 붙은 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:260px;height:auto;display:block;margin:8px auto"><circle cx="130" cy="130" r="76" fill="#eee" stroke="#222" stroke-width="2"/><path d="M86 162L164 84M98 176L176 98" stroke="#888" stroke-width="7"/><circle cx="130" cy="130" r="84" fill="none" stroke="#222" stroke-width="1.2"/>${Array.from({ length: 24 }, (_, i) => `<g data-sticker-index="${i + 1}" transform="rotate(${i * 15} 130 130)"><path d="M130 24L122 39L128 37L128 48L132 48L132 37L138 39Z" fill="#222" stroke="#222" stroke-width=".8"/></g>`).join("")}</svg>`;
  const nineCircles = `<svg viewBox="0 0 250 250" role="img" aria-label="정사각형 안에 같은 크기의 원 아홉 개를 세 줄씩 그린 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:250px;height:auto;display:block;margin:8px auto"><rect x="24" y="24" width="198" height="198" fill="none" stroke="#222" stroke-width="1.6"/><g fill="url(#source62u5dots)" stroke="#222" stroke-width="1.2">${[0,1,2].flatMap(row => [0,1,2].map(col => `<circle data-equal-circle="true" cx="${57 + col * 66}" cy="${57 + row * 66}" r="33"/>`)).join("")}</g></svg>`;
  const overlapQuarters = `<svg viewBox="0 0 250 235" role="img" aria-label="한 변이 5cm인 정사각형 안의 서로 마주 보는 두 사분원과 색칠한 공통 부분" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:250px;height:auto;display:block;margin:8px auto"><defs><clipPath id="source62u5quarterClip"><path d="M34 194A160 160 0 0 1 194 34A160 160 0 0 1 34 194Z"/></clipPath></defs><rect x="34" y="34" width="160" height="160" fill="none" stroke="#222" stroke-width="1.8"/><path d="M34 194A160 160 0 0 1 194 34" fill="none" stroke="#222" stroke-width="1.8"/><path d="M34 194A160 160 0 0 0 194 34" fill="none" stroke="#222" stroke-width="1.8"/><path d="M34 194A160 160 0 0 1 194 34A160 160 0 0 0 34 194Z" fill="#ddd" fill-opacity="1" stroke="none"/><path d="M34 207 Q114 225 194 207M207 34Q226 114 207 194" fill="none" stroke="#555" stroke-width="1.2" stroke-dasharray="3 4"/><text x="114" y="231" text-anchor="middle" font-size="15">5 cm</text><text x="216" y="118" font-size="15">5 cm</text></svg>`;

  const originals = {
    "6-2s-u5-e1-exploration": { prompt: P("다음 그림을 보고 원주율의 크기가 3보다 크고 4보다 작은 이유도 설명해 보아라.") + explorationPi, resultContract: "explanation" },
    "6-2s-u5-e1-example-1": { prompt: P("오른쪽과 같이 반지름의 길이가 20cm, 30cm인 두 바퀴가 있다. 두 바퀴는 길이가 4.32m인 벨트로 연결되어 있다. 두 바퀴의 회전수의 합이 60회일 때, 벨트의 회전수는 몇 번인가? (원주율: 3.1)") + beltWheels, resultContract: "single-value" },
    "6-2s-u5-e1-example-3": { prompt: P("반지름이 10cm인 원기둥 모양의 통 3개를 다음과 같이 2가지 방법으로 끈으로 묶으려고 한다. (가), (나) 중 어느 쪽이 몇 cm 더 필요한가? (단, 끈을 묶는 매듭은 생각하지 않는다.) (원주율:3.14)") + threeCanArrangements, resultContract: "ordered-pair" },
    "6-2s-u5-e1-example-4": { prompt: P("11.16m 떨어진 거리에서 효리와 유리가 서로 마주 보고 반지름이 각각 40cm, 30cm인 바퀴를 동시에 굴렸다. 효리가 3바퀴까지 굴린 지점에서 유리와 만났다면 유리는 바퀴를 몇 바퀴 굴렸는가? (원주율: 3.1)"), answer: "2바퀴", solution: P("두 바퀴의 둘레는 각각 40×2×3.1=248cm, 30×2×3.1=186cm이다. 효리가 굴린 거리는 248×3=744cm이다. 두 사람 사이의 거리는 1116cm이므로 유리가 굴린 거리는 1116−744=372cm이고, 372÷186=2바퀴이다."), resultContract: "single-value" },
    "6-2s-u5-e1-mission-1": { prompt: P("큰 바퀴의 원주는 45cm이고, 큰 바퀴의 지름은 작은 바퀴의 지름의 3배이다. 작은 바퀴의 원주를 구하여라. (원주율:3)") + ratioBeltWheels, answer: "15cm", solution: P("두 바퀴의 원주는 지름의 비와 같으므로 작은 바퀴의 원주는 45÷3=15cm이다."), resultContract: "single-value" },
    "6-2s-u5-e1-mission-2": { prompt: P("해림이는 반지름이 9m인 원 모양의 연못 둘레를 지름이 36cm인 굴렁쇠를 굴려가며 돌려고 한다. 굴렁쇠를 몇 바퀴 굴리면 처음의 자리로 돌아오게 되는가? (원주율: 3.14)") + pondRoller, resultContract: "single-value" },
    "6-2s-u5-e1-mission-3": { prompt: P("운동장에 다음과 같은 트랙이 있다. 이 트랙을 따라 자전거를 타고 한 바퀴 돌았을 때, 자전거 앞바퀴가 96번 돌았다면 자전거 앞바퀴의 지름은 몇 cm인가? (원주율:3.14)") + track, answer: "50cm", solution: P("트랙 한 바퀴의 길이는 39.25×2+23×3.14=150.72m이다. 앞바퀴의 둘레는 150.72÷96=1.57m=157cm이므로 지름은 157÷3.14=50cm이다."), resultContract: "single-value" },
    "6-2s-u5-e1-mission-4": { prompt: P("반지름이 15cm인 원 4개가 다음 그림과 같이 서로 붙어 있다. 이 도형에서 굵은 선으로 표시된 바깥 둘레는 몇 cm인가? (원주율:3)") + fourCircles, answer: "270cm", solution: P("각 원에서 안쪽을 향한 1/4 원호를 제외하면 굵은 바깥 원호는 3/4원씩이다. 네 원호의 합은 4×3/4×2×15×3=270cm이다."), resultContract: "single-value" },
    "6-2s-u5-e1-mission-5": { prompt: P("반지름이 2cm인 원 7개를 끈으로 1바퀴 둘러 묶으려고 한다. 매듭의 길이가 13cm라면 필요한 끈의 길이는 총 몇 cm인가? (원주율:3.1)") + sevenCircles, answer: "49.4cm", solution: P("원 일곱 개의 바깥을 두르는 끈의 곧은 부분 길이의 합은 4×6=24cm이고, 둥근 부분은 원 한 개의 둘레 4×3.1=12.4cm이다. 매듭 길이를 더하면 24+12.4+13=49.4cm이다."), resultContract: "single-value" },
    "6-2s-u5-e2-example-3": { prompt: P("오른쪽 정사각형의 넓이는 144cm²이다. 이 정사각형 안에 그림과 같이 크기가 같은 원 9개를 그렸다면 그린 원 9개의 넓이의 합은 모두 몇 cm²인가? (원주율:3)") + nineCircles, resultContract: "single-value" },
    "6-2s-u5-e2-mission-1": { prompt: P("다음 그림에서 한 변의 길이가 20cm인 정사각형 안에 들어갈 수 있는 가장 큰 원의 넓이를 구하여라. (원주율:3.14)") + incircleSquare, answer: "314cm²", solution: P("정사각형 안에 들어가는 가장 큰 원의 지름은 정사각형의 한 변과 같은 20cm이다. 반지름은 10cm이므로 넓이는 10×10×3.14=314cm²이다."), resultContract: "single-value" },
    "6-2s-u5-e2-mission-3": { prompt: P("넓이가 넓은 것부터 차례로 기호를 써라. (원주율:3.14)") + `<div><p>㉠ 반지름이 5cm인 원</p><p>㉡ 지름이 14cm인 원</p><p>㉢ 원주가 50.24cm인 원</p><p>㉣ 넓이가 113.04cm²인 원</p></div>`, answer: "㉢, ㉡, ㉣, ㉠", solution: P("각 원의 넓이를 비교하면 원주가 50.24cm인 원, 지름이 14cm인 원, 넓이가 113.04cm²인 원, 반지름이 5cm인 원의 순서이다."), resultContract: "ordered-list" },
    "6-2s-u5-e2-mission-4": { prompt: P("원에 5개의 지름을 그림과 같이 그었다. 색칠한 5개의 부채꼴의 둘레의 길이의 합이 78.84cm일 때, 다음 물음에 답하여라. (원주율:3.14)<br>(1) 원의 반지름은 몇 cm인가?<br>(2) 5개의 부채꼴의 넓이의 합을 구하여라.") + fiveDiameters, answer: "(1) 6cm, (2) 56.52cm²", solution: P("색칠한 부채꼴의 호 길이의 합은 원 둘레의 절반이고 반지름을 r이라 하면 둘레의 합은 5×2r+3.14r=78.84이다. 따라서 r=6cm이다. 다섯 부채꼴의 중심각 합은 180°이므로 넓이의 합은 원 넓이의 절반인 3.14×6×6÷2=56.52cm²이다."), resultContract: "multi-part" },
    "6-2s-u5-e2-mission-5": { prompt: P("신영이는 원 모양의 거울 둘레에 화살표 모양의 스티커를 9.42cm 간격으로 모두 24개를 붙였다. 이 거울의 넓이는 몇 cm²인가? 단, 거울과 스티커 사이의 간격은 생각하지 않는다. (원주율:3.14)") + mirrorStickers, answer: "4069.44cm²", solution: P("거울의 둘레는 9.42×24=226.08cm이다. 지름은 226.08÷3.14=72cm, 반지름은 36cm이므로 넓이는 36×36×3.14=4069.44cm²이다."), resultContract: "single-value" },
    "6-2s-u5-e3-example-1": { prompt: P("오른쪽 그림은 정사각형 안에 사분원 2개를 그린 것이다. 색칠한 부분의 넓이를 구하여라. (원주율:3.14)") + overlapQuarters, answer: "14.25cm²", solution: P("두 사분원의 넓이의 합에서 정사각형의 넓이를 빼면 겹친 부분의 넓이이다. 2×(3.14×5×5÷4)−5×5=14.25cm²이다."), resultContract: "single-value" }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, original] of Object.entries(originals)) {
    const review = byId.get(sourceItemId);
    if (!review || !review.sourceReadable) throw new Error(`34차 원문 등록에 대한 판독 상태가 없습니다: ${sourceItemId}`);
    if (review.verified && (!original.answer || !original.solution)) throw new Error(`34차 활성 원문의 정답·풀이가 없습니다: ${sourceItemId}`);
    if (!review.verified && (original.answer || original.solution)) throw new Error(`34차 잠금 원문에 답 또는 풀이가 노출됩니다: ${sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...original,
      answer: original.answer || "",
      solution: original.solution || "",
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review.independent,
      handwrittenAnswerMatches: review.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false,
      resultContract: review.contract
    };
  }
  const readableIds = batch.items.filter(item => item.sourceReadable).map(item => item.sourceItemId);
  if (readableIds.length !== Object.keys(originals).length || readableIds.some(id => !originals[id])) {
    throw new Error("34차 원문 등록과 readable 판정 목록이 일치하지 않습니다.");
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
