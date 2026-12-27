
try {
// 황소 5-2 평균과 가능성의 고정 4문항 유형에 쉬움·어려움 변형을 추가한다.
(function (root) {
  "use strict";
  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const sum = values => values.reduce((total, value) => total + value, 0);
  const fmt = value => value.toLocaleString("ko-KR");
  const prompt = text => `<div data-four-up-balanced>${text}</div>`;
  const solution = steps => `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`;
  const item = (text, answer, steps) => ({ prompt: prompt(text), answer, solution: solution(steps) });
  const paragraph = text => `<p>${text}</p>`;

  function add(id, build, easy, hard) {
    pools[`5-2-u6-${id}`] = {
      easy: easy.map(args => build(...args)),
      hard: hard.map(args => build(...args))
    };
  }

  function spacedValues(mean, left, right = left) {
    const middle = mean + (left - right) / 3;
    const first = middle - left;
    const last = middle + right;
    const steps = left === right
      ? [`A에 ${left}를 더하고 C에서 ${right}를 빼면 세 수가 모두 B가 됩니다. 합은 그대로이므로 B는 평균 ${mean}입니다.`]
      : [`B를 기준으로 A는 ${left} 작고 C는 ${right} 큽니다. 따라서 세 수의 합은 B의 3배에서 ${left}를 빼고 ${right}를 더한 값입니다.`,
         `세 수의 합은 ${mean}×3=${mean * 3}입니다. B의 3배는 ${mean * 3}+${left}−${right}=${middle * 3}이므로 B는 ${middle}입니다.`];
    return item(paragraph(`작은 수부터 A, B, C인 세 수의 평균은 ${mean}입니다. B는 A보다 ${left} 크고, C는 B보다 ${right} 큽니다. A, B, C를 각각 구하세요.`),
      `A ${first}, B ${middle}, C ${last}`,
      [...steps, `A=${middle}−${left}=${first}, C=${middle}+${right}=${last}입니다.`]);
  }

  add("t1-6", spacedValues, [[36, 8], [51, 9], [72, 16], [94, 21]],
    [[52, 7, 19], [67, 22, 10], [83, 14, 26], [96, 32, 17]]);

  function newStaff(oldCount, oldAge, newCount, nowAge, departedAge) {
    const keep = oldCount - (departedAge === undefined ? 0 : 1);
    const total = (keep + newCount) * nowAge;
    const retained = oldCount * oldAge - (departedAge ?? 0) + keep;
    const added = total - retained;
    const depart = departedAge === undefined
      ? "기존 직원은 올해도 모두 근무합니다."
      : `지난해 ${departedAge}세였던 직원 한 명만 퇴사했습니다.`;
    return item(paragraph(`지난해 직원 ${oldCount}명의 평균 나이는 ${oldAge}세였습니다. ${depart} 계속 근무하는 직원은 모두 지난해보다 한 살 많아졌습니다. 새 직원 ${newCount}명이 들어온 뒤 올해 전체 평균은 ${nowAge}세입니다. 새 직원의 올해 평균 나이는 몇 세인가요?`),
      `${added / newCount}세`,
      [departedAge === undefined
        ? `올해 기존 ${keep}명의 나이 합은 (${oldAge}+1)×${keep}=${retained}입니다.`
        : `지난해 나이 합 ${oldAge}×${oldCount}=${oldAge * oldCount}에서 퇴사자의 지난해 나이 ${departedAge}를 빼고, 남은 직원 ${keep}명의 나이에 1세씩 더합니다. 올해 남은 기존 직원의 나이 합은 ${retained}입니다.`,
       `올해 전체 나이 합은 ${nowAge}×${keep + newCount}=${total}입니다.`,
       `새 직원만의 나이 합은 ${total}−${retained}=${added}이고, 평균은 ${added}÷${newCount}=${added / newCount}(세)입니다.`]);
  }

  add("practice-15-clarified-similar", newStaff, [[12, 33, 4, 32], [18, 36, 6, 36], [14, 34, 7, 34], [25, 40, 5, 39]],
    [[17, 34, 6, 33, 48], [19, 39, 9, 38, 39], [25, 37, 8, 36, 45], [22, 35, 7, 35, 42]]);

  function groupMean(pass, fail, difference, mean, ratio) {
    const increase = fail * difference;
    const result = mean + increase / (pass + fail);
    const head = ratio
      ? `시험에 응시한 사람은 ${pass + fail}명이며, ${ratio === "pass" ? "합격자 수는 불합격자 수의" : "불합격자 수는 합격자 수의"} ${ratio === "pass" ? pass / fail : fail / pass}배입니다.`
      : `어느 시험에서 합격자와 불합격자가 각각 ${pass}명입니다.`;
    return item(paragraph(`${head} 전체 평균은 ${mean}점이고, 합격자의 평균은 불합격자의 평균보다 ${difference}점 높습니다. 합격자의 평균을 구하세요.`),
      `${result}점`, [
        ...(ratio ? [`전체 인원을 인원수의 배수 관계에 맞게 나누면 합격자는 ${pass}명, 불합격자는 ${fail}명입니다.`] : []),
        `불합격자들의 점수 합에 ${difference}×${fail}=${increase}(점)을 더하면 이 집단의 평균도 합격자 평균과 같아집니다.`,
        `이때 전체 평균도 합격자 평균이므로, ${mean}+${increase}÷${pass + fail}=${result}(점)입니다.`
      ]);
  }

  add("t2", groupMean, [[12, 12, 10, 67], [18, 18, 14, 70], [16, 16, 18, 62], [21, 21, 12, 74]],
    [[48, 16, 16, 69, "pass"], [36, 72, 21, 68, "fail"], [60, 12, 18, 78, "pass"], [15, 45, 20, 65, "fail"]]);

  function missingHarvest(first, average, known, linked) {
    const total = average * 3;
    const last = linked ? (total - first + known) / 2 : total - first - known;
    const secondLine = linked
      ? `셋째 날에는 둘째 날보다 사과를 ${known}개 더 수확했습니다.`
      : `둘째 날에는 ${known}개를 수확했습니다.`;
    return item(paragraph(`첫째 날에 사과 ${first}개를 수확했습니다. ${secondLine} 사흘 동안 하루에 수확한 사과의 평균은 ${average}개입니다. 셋째 날에 수확한 사과는 몇 개인가요?`),
      `${last}개`, [
        `사흘의 수확량 합은 ${average}×3=${total}(개)입니다.`,
        linked ? `첫째 날을 빼면 둘째 날과 셋째 날의 합은 ${total}−${first}=${total - first}(개)입니다. 이 합에서 두 날의 차인 ${known}개를 빼고 2로 나누면 둘째 날은 ${last - known}개입니다.`
          : `셋째 날은 합에서 앞선 두 날을 뺀 ${total}−${first}−${known}=${last}(개)입니다.`,
        ...(linked ? [`셋째 날에는 ${last - known}+${known}=${last}(개)를 수확했습니다.`] : [])
      ]);
  }

  add("t2-4", missingHarvest, [[18, 24, 21], [26, 31, 30], [37, 43, 42], [45, 48, 43]],
    [[36, 52, 14, true], [45, 61, 12, true], [52, 68, 20, true], [63, 75, 24, true]]);

  function missingFrequency(counts, high, low) {
    const scores = [6, 5, 4, 3, 2, 1, 0];
    const totalCount = sum(counts);
    const totalPoints = sum(counts.map((n, i) => n * scores[i]));
    const unknownCount = counts[6 - high] + counts[6 - low];
    const unknownPoints = counts[6 - high] * high + counts[6 - low] * low;
    const header = scores.map(score => `<th scope="col">${score}</th>`).join("");
    const cells = counts.map((count, i) => `<td>${scores[i] === high || scores[i] === low ? "□" : count}</td>`).join("");
    const table = `<table class="source52-p60e2-table"><caption>점수별 참가자 수</caption><thead><tr><th scope="col">득점</th>${header}</tr></thead><tbody><tr><th scope="row">인원</th>${cells}</tr></tbody></table>`;
    const knownCount = totalCount - unknownCount;
    const knownPoints = totalPoints - unknownPoints;
    return item(paragraph(`공 넣기 놀이에 참가한 ${totalCount}명의 점수는 0점부터 6점까지이고, 평균은 ${totalPoints / totalCount}점입니다. 표의 빈칸에 알맞은 인원을 각각 구하세요.`) + table,
      `${high}점 ${counts[6 - high]}명, ${low}점 ${counts[6 - low]}명`, [
        `두 빈칸의 인원 합은 ${totalCount}−${knownCount}=${unknownCount}(명)입니다. 점수 합은 ${totalPoints / totalCount}×${totalCount}=${totalPoints}(점)에서 주어진 칸의 점수 합 ${knownPoints}점을 뺀 ${unknownPoints}점입니다.`,
        low === 0 ? `0점을 받은 사람은 점수 합을 늘리지 않으므로, ${high}점을 받은 사람은 ${unknownPoints}÷${high}=${counts[6 - high]}(명)입니다.`
          : `빈칸의 인원 모두가 ${low}점이라고 잠시 생각하면 점수 합은 ${low * unknownCount}점입니다. 이보다 많은 ${unknownPoints - low * unknownCount}점을 한 사람당 점수 차 ${high - low}점으로 나누면 ${high}점을 받은 인원은 ${counts[6 - high]}명입니다.`,
        `${low}점을 받은 인원은 ${unknownCount}−${counts[6 - high]}=${counts[6 - low]}(명)입니다.`
      ]);
  }

  add("t2-5", missingFrequency,
    [[[2, 1, 3, 4, 2, 3, 5], 6, 0], [[1, 2, 4, 3, 2, 4, 4], 5, 0],
      [[3, 1, 2, 3, 3, 2, 6], 3, 0], [[1, 4, 5, 2, 1, 2, 5], 2, 0]],
    [[[2, 2, 3, 3, 3, 4, 3], 4, 2], [[4, 2, 3, 2, 1, 3, 5], 5, 1],
      [[2, 3, 4, 1, 2, 2, 6], 6, 3], [[3, 2, 2, 3, 3, 3, 4], 5, 3]]);

  function dailyDistance(days, increment, mean, tail = days) {
    const firstIndex = days - tail + 1;
    const center = (firstIndex + days) / 2;
    const difference = (center - 1) * increment;
    const result = mean - difference;
    const range = tail === days ? `${days}일 동안 하루 평균` : `마지막 ${tail}일 동안 하루 평균`;
    return item(paragraph(`${days}일 동안 매일 달렸습니다. 둘째 날부터는 전날보다 ${increment}m씩 더 달렸고, ${range} ${fmt(mean)}m를 달렸습니다. 첫째 날 달린 거리를 구하세요.`),
      `${fmt(result)}m`, [
        center % 1 === 0
          ? `달린 거리가 날마다 같은 만큼 늘어나므로, ${firstIndex}일째부터 ${days}일째까지의 평균은 가운데인 ${center}일째의 거리 ${fmt(mean)}m입니다.`
          : `${firstIndex}일째부터 ${days}일째까지 처음과 끝을 한 쌍씩 짝지으면 두 날씩의 평균은 모두 같습니다. 따라서 가운데 두 날인 ${Math.floor(center)}일째와 ${Math.ceil(center)}일째의 평균이 ${fmt(mean)}m입니다.`,
        center % 1 === 0
          ? `${center}일째는 첫째 날보다 ${center - 1}번 늘어 ${fmt(difference)}m 더 깁니다.`
          : `가운데 두 날의 거리는 ${increment}m 차이입니다. 그중 앞날은 둘의 평균보다 ${increment / 2}m 짧고, 첫째 날보다 ${Math.floor(center) - 1}번 늘었습니다. 따라서 평균은 첫째 날 거리보다 ${fmt(difference)}m 깁니다.`,
        `첫째 날 거리는 ${fmt(mean)}−${fmt(difference)}=${fmt(result)}(m)입니다.`
      ]);
  }

  add("t2-6", dailyDistance, [[7, 25, 550], [9, 30, 710], [11, 35, 865], [13, 40, 960]],
    [[12, 24, 786, 8], [16, 36, 1086, 10], [18, 28, 1030, 8], [22, 42, 1433, 12]]);

  function passfail(pass, fail, passScore, failScore, omitted, omittedMean) {
    const counted = pass + fail;
    const countedSum = pass * passScore + fail * failScore;
    if (omitted === undefined) {
      const mean = countedSum / counted;
      return item(paragraph(`시험에 ${counted}명이 응시해 그중 ${pass}명이 합격했습니다. 전체 평균은 ${mean}점이고, 불합격자의 평균은 ${failScore}점입니다. 합격자의 평균 점수는 몇 점인가요?`),
        `${passScore}점`, [
          `불합격자는 ${counted}−${pass}=${fail}(명)입니다. 전체 점수 합은 ${counted}×${mean}=${countedSum}(점), 불합격자 점수 합은 ${fail}×${failScore}=${fail * failScore}(점)입니다.`,
          `합격자의 점수 합은 ${countedSum}−${fail * failScore}=${pass * passScore}(점)이므로 평균은 ${pass * passScore}÷${pass}=${passScore}(점)입니다.`
        ]);
    }
    const total = counted + omitted;
    const wholeSum = countedSum + omitted * omittedMean;
    const gap = passScore - failScore;
    return item(paragraph(`시험에 응시한 ${total}명의 평균은 ${wholeSum / total}점입니다. 실격된 ${omitted}명의 평균은 ${omittedMean}점입니다. 실격자를 빼고 ${pass}명이 합격했고 나머지는 불합격했습니다. 합격자의 평균은 불합격자의 평균보다 ${gap}점 높습니다. 합격자의 평균을 구하세요.`),
      `${passScore}점`, [
        `모든 응시자의 점수 합 ${wholeSum}점에서 실격자의 점수 합 ${omitted * omittedMean}점을 빼면 ${counted}명의 점수 합은 ${countedSum}점입니다.`,
        `불합격한 ${fail}명의 점수에 ${gap}점씩 더하면 두 집단의 평균이 같아집니다. 이때 점수 합은 ${countedSum}+${fail * gap}=${counted * passScore}(점)입니다.`,
        `따라서 합격자의 평균은 ${counted * passScore}÷${counted}=${passScore}(점)입니다.`
      ]);
  }

  add("e2-passfail-mean-synthetic", passfail, [[8, 12, 81, 61], [18, 12, 78, 58], [12, 28, 89, 69], [9, 21, 86, 66]],
    [[12, 18, 84, 69, 10, 66], [15, 20, 82, 61, 5, 46],
      [20, 25, 91, 73, 5, 71], [22, 18, 88, 73, 10, 56]]);

  const die = [1, 2, 3, 4, 5, 6];
  const factorial = n => n < 2 ? 1 : n * factorial(n - 1);
  const combination = (n, k) => n < k || k < 0 ? 0 : factorial(n) / factorial(k) / factorial(n - k);
  const twiceCount = n => n * (n - 1) / 2;
  const chooseThree = n => n * (n - 1) * (n - 2) / 6;
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const fraction = (n, d) => {
    const common = gcd(n, d);
    return common === d ? String(n / d) : `${n / common}/${d / common}`;
  };
  const cases = n => `${fmt(n)}가지`;

  function diceCount(kind, rule, a, b) {
    const subject = kind === "difference" ? "차가" : kind === "sum" ? "합이" : "곱이";
    const rolls = rule === "fixed" ? [b] : die;
    const results = rolls.map(x => die.filter(y => {
      const value = kind === "difference" ? Math.abs(x - y) : kind === "sum" ? x + y : x * y;
      if (rule === "fixed") return value >= a;
      if (rule === "equal") return value === a;
      if (rule === "bounded") return a <= value && value <= b;
      if (kind === "difference") return value % a === 0 && value !== 0 && x + y >= b;
      return value % a === 0 && x >= b;
    }));
    const text = rule === "fixed" ? `빨간 주사위의 눈이 ${b}입니다. 두 눈의 ${subject} ${a} 이상이 되는 경우는 몇 가지인가요?`
      : rule === "equal" ? `두 눈의 ${subject} ${a}인 경우는 몇 가지인가요?`
      : rule === "bounded" ? `두 눈의 ${subject} ${a} 이상 ${b} 이하인 경우는 몇 가지인가요?`
      : kind === "difference" ? `두 눈의 차가 0이 아닌 ${a}의 배수이고 두 눈의 합이 ${b} 이상인 경우는 몇 가지인가요? (차는 큰 눈에서 작은 눈을 뺀 값입니다.)`
      : `두 눈의 합이 ${a}의 배수이고 빨간 주사위의 눈이 ${b} 이상인 경우는 몇 가지인가요?`;
    const total = sum(results.map(row => row.length));
    return item(paragraph(`빨간 주사위와 흰 주사위를 한 개씩 던집니다. 두 주사위의 눈은 모두 1부터 6까지입니다. ${text}`),
      cases(total), [
        "빨간 주사위의 눈을 먼저 정하고, 문제의 조건을 모두 만족하는 흰 주사위의 눈을 찾습니다.",
        results.map((row, i) => `빨간 눈이 ${rolls[i]}일 때 흰 눈은 ${row.length ? row.join(", ") : "없음"}`).join(", ") + "입니다.",
        `조건을 만족하는 흰 눈의 개수를 모두 더하면 ${total}가지입니다.`
      ]);
  }

  add("e3-example-1-difference-similar", (...args) => diceCount("difference", ...args),
    [["equal", 1], ["equal", 2], ["equal", 3], ["equal", 4]],
    [["multiple", 2, 6], ["multiple", 3, 7], ["multiple", 2, 9], ["multiple", 3, 5]]);
  add("e3-example-1", (...args) => diceCount("sum", ...args),
    [["equal", 3], ["equal", 5], ["equal", 7], ["equal", 8]],
    [["multiple", 2, 4], ["multiple", 3, 2], ["multiple", 3, 4], ["multiple", 4, 5]]);
  add("e3-mission-2", (...args) => diceCount("product", ...args),
    [["fixed", 8, 2], ["fixed", 9, 3], ["fixed", 8, 4], ["fixed", 22, 5]],
    [["bounded", 9, 21], ["bounded", 14, 27], ["bounded", 17, 33], ["bounded", 8, 16]]);

  function groupSeats(boys, girls, both) {
    const result = factorial(boys) * (both ? 2 * factorial(girls) : factorial(girls + 1));
    const condition = both ? "남학생끼리 모두 이웃하고, 여학생끼리도 모두 이웃하는" : "남학생이 모두 이웃하는";
    return item(paragraph(`서로 다른 남학생 ${boys}명과 여학생 ${girls}명이 한 줄에 섭니다. ${condition} 방법은 몇 가지인가요?`),
      cases(result), [
        both ? "남학생 묶음과 여학생 묶음 중 어느 묶음이 왼쪽인지 정하는 방법은 2가지입니다."
          : `남학생을 한 묶음으로 보면 그 묶음과 여학생 ${girls}명을 합쳐 ${girls + 1}개를 배열합니다. 첫 자리부터 차례로 고르면 ${fmt(factorial(girls + 1))}가지입니다.`,
        both ? `남학생 묶음 안에서 줄을 서는 방법은 ${factorial(boys)}가지, 여학생 묶음 안에서는 ${factorial(girls)}가지입니다.`
          : `남학생 묶음 안에서 줄을 서는 방법은 ${factorial(boys)}가지입니다.`,
        `이 방법의 수를 곱하면 ${cases(result)}입니다.`
      ]);
  }

  add("e3-example-4", groupSeats, [[2, 1, false], [3, 1, false], [4, 1, false], [4, 2, false]],
    [[3, 3, true], [4, 3, true], [3, 5, true], [5, 4, true]]);

  function countCoins(target, limit, hundreds, harder) {
    const groups = [];
    for (let h = harder ? 0 : hundreds; h <= (harder ? Math.floor(target / 100) : hundreds); h++) {
      const choices = [];
      const remaining = target - 100 * h;
      for (let f = harder ? 1 : 0; 50 * f <= remaining; f++) {
        const t = (remaining - 50 * f) / 10;
        if (h + f + t <= limit) choices.push(f);
      }
      groups.push([h, choices]);
    }
    const total = sum(groups.map(([, choices]) => choices.length));
    return item(paragraph(`10원, 50원, 100원짜리 동전으로 ${target}원을 만듭니다. 동전은 모두 ${limit}개 이하로 사용합니다. ${harder ? "50원짜리는 적어도 한 개 사용합니다." : `100원짜리는 정확히 ${hundreds}개 사용합니다.`} 각 종류의 동전 개수를 정하는 방법은 몇 가지인가요?`),
      cases(total), [
        "100원짜리와 50원짜리의 개수를 먼저 정하면 나머지 금액은 10원짜리로 채웁니다. 그때 동전의 총개수 제한을 확인합니다.",
        groups.map(([h, choices]) => `100원 ${h}개일 때 가능한 50원짜리 개수는 ${choices.length ? choices.join(", ") + "(개)" : "없음"}`).join(", ") + "입니다.",
        `가능한 선택을 모두 세면 ${total}가지입니다.`
      ]);
  }

  add("e3-mission-3", countCoins, [[190, 8, 0, false], [230, 13, 1, false], [210, 12, 1, false], [250, 17, 0, false]],
    [[350, 11, 0, true], [420, 12, 0, true], [410, 15, 0, true], [450, 14, 0, true]]);

  function neighborSeats(n, harder) {
    const all = 2 * factorial(n - 1);
    const remove = 4 * factorial(n - 2);
    const result = harder ? all - remove : factorial(n - 1);
    return item(paragraph(`서로 다른 ${n}명이 한 줄에 섭니다. ${harder ? "가와 나는 이웃하고 다는 두 사람 중 어느 쪽과도 이웃하지 않는" : "가가 나의 바로 왼쪽에 서는"} 방법은 몇 가지인가요?`),
      cases(result), harder ? [
        `가와 나를 한 묶음으로 보면 모두 ${n - 1}개입니다. 묶음 안의 앞뒤 순서 2가지까지 곱하면 ${fmt(all)}가지입니다.`,
        `이 중 다가 두 사람의 묶음 옆에 서면 세 사람이 한 묶음입니다. 이는 묶음 안에서 다의 위치 2가지, 가와 나의 순서 2가지이므로 ${fmt(remove)}가지입니다.`,
        `이를 빼면 ${fmt(all)}−${fmt(remove)}=${cases(result)}입니다.`
      ] : [
        `가와 나를 순서가 정해진 한 묶음으로 생각하면, 배열할 것은 이 묶음과 다른 ${n - 2}명, 모두 ${n - 1}개입니다.`,
        `왼쪽부터 하나씩 골라 배열하면 ${cases(result)}입니다.`
      ]);
  }

  add("e3-mission-6", neighborSeats, [[3, false], [4, false], [5, false], [6, false]],
    [[5, true], [6, true], [7, true], [8, true]]);

  function ticketChance(total, winners, kind) {
    const condition = {
      two: "두 번 모두 당첨 제비를 뽑을",
      after: "첫 제비가 당첨이었다는 것을 알 때, 둘째 제비도 당첨일",
      exactly: "세 번 중 정확히 두 번 당첨 제비를 뽑을",
      three: "세 번 모두 연달아 당첨 제비를 뽑을"
    }[kind];
    const fail = total - winners;
    const favorable = {
      two: winners * (winners - 1),
      after: winners - 1,
      exactly: 3 * winners * (winners - 1) * fail,
      three: winners * (winners - 1) * (winners - 2)
    }[kind];
    const possible = {
      two: total * (total - 1),
      after: total - 1,
      exactly: total * (total - 1) * (total - 2),
      three: total * (total - 1) * (total - 2)
    }[kind];
    const draw = kind === "two" || kind === "after" ? "두 번" : "세 번";
    const result = fraction(favorable, possible);
    const guide = kind === "exactly"
      ? `당첨이 아닌 제비가 나오는 차례는 3가지입니다. 그 차례에는 ${fail}가지가 있고, 다른 두 차례에는 ${winners}가지와 ${winners - 1}가지가 순서대로 있으므로 원하는 경우는 ${favorable}가지입니다.`
      : kind === "after" ? `첫 당첨이 정해졌으므로 남은 제비는 ${possible}개, 그중 당첨은 ${favorable}개입니다.`
      : `당첨을 한 번 뽑을 때마다 남은 당첨 제비가 하나씩 줄어듭니다. ${draw} 모두 당첨인 순서를 세면 ${favorable}가지입니다.`;
    return item(paragraph(`제비 ${total}개 중 ${winners}개가 당첨 제비입니다. 하나씩 ${draw} 뽑되, 뽑은 제비는 도로 넣지 않습니다. 남은 제비는 각각 같은 가능성으로 뽑힙니다. ${condition} 가능성을 수로 나타내세요.`),
      result, [
        ...(kind === "after" ? [] : [`첫 번째는 ${total}가지, 두 번째는 ${total - 1}가지${draw === "세 번" ? `, 세 번째는 ${total - 2}가지` : ""}이므로 전체는 ${possible}가지입니다.`]),
        guide, `가능성은 ${favorable}/${possible}이므로 ${result}입니다.`
      ]);
  }

  add("t4-6", ticketChance, [[7, 4, "after"], [9, 3, "after"], [10, 6, "after"], [13, 5, "after"]],
    [[8, 5, "three"], [12, 6, "three"], [10, 7, "three"], [14, 8, "three"]]);
  add("e4-mission-5", ticketChance, [[4, 3, "two"], [5, 2, "two"], [6, 4, "two"], [7, 3, "two"]],
    [[7, 4, "exactly"], [9, 6, "exactly"], [12, 5, "exactly"], [10, 4, "exactly"]]);

  function colorChoices(people, colors, harder) {
    const total = colors ** (harder ? people : people - 1);
    const different = harder ? factorial(colors) / factorial(colors - people) : 0;
    const favorable = harder ? colors + different : 1;
    const condition = harder ? "모두 같은 색이거나 모두 서로 다른 색을 선택할"
      : "첫 번째 학생의 색이 정해졌을 때 나머지 학생도 모두 그 색을 선택할";
    return item(paragraph(`학생 ${people}명이 각자 서로 다른 ${colors}가지 색의 카드 중 한 장을 고릅니다. 모든 색은 같은 가능성으로 골라지며 다른 학생의 선택은 영향을 주지 않습니다. ${condition} 가능성을 수로 나타내세요.`),
      fraction(favorable, total), harder ? [
        `학생별로 각각 ${colors}가지 선택이 있으므로 전체는 ${total}가지입니다.`,
        `모두 같은 색은 ${colors}가지입니다. 모두 다른 색은 차례로 이전에 고른 색을 빼고 선택하므로 ${different}가지입니다. 학생이 두 명 이상이라 두 조건은 동시에 일어날 수 없습니다.`,
        `가능성은 (${colors}+${different})/${total}=${fraction(favorable, total)}입니다.`
      ] : [
        `첫 학생의 선택은 이미 정해졌으므로 나머지 ${people - 1}명의 선택만 셉니다. 각자 ${colors}가지 중 하나를 골라 ${total}가지입니다.`,
        `나머지 학생이 모두 첫 학생과 같은 색을 고르는 방법은 1가지이므로 가능성은 1/${total}입니다.`
      ]);
  }

  add("e4-mission-1-same-choice-similar", colorChoices, [[2, 2, false], [2, 3, false], [2, 4, false], [3, 4, false]],
    [[3, 3, true], [3, 4, true], [4, 4, true], [4, 5, true]]);

  function coinAndDie(coins, divisor, harder) {
    const valid = die.filter(face => divisor % face === 0);
    const casesWithCoin = harder ? combination(coins, 2) : 1;
    const result = fraction(casesWithCoin * valid.length, 6 * 2 ** coins);
    return item(paragraph(`서로 구별되는 공정한 동전 ${coins}개와, 1부터 6까지 눈이 있는 공정한 주사위 한 개를 함께 던집니다. 각 결과는 서로 영향을 주지 않습니다. ${harder ? "동전 앞면이 정확히 두 개이고" : "동전이 앞면이고"} 주사위 눈이 ${divisor}의 약수일 가능성을 수로 나타내세요.`),
      result, [
        `주사위 눈 중 ${divisor}의 약수는 ${valid.join(", ")}이므로 ${valid.length}가지입니다.`,
        harder ? `동전 ${coins}개 중 앞면 두 개의 위치를 고르는 방법은 ${casesWithCoin}가지입니다.` : "동전이 앞면인 경우는 1가지입니다.",
        `전체 경우는 동전 ${2 ** coins}가지와 주사위 6가지를 함께 세어 ${6 * 2 ** coins}가지입니다. 가능성은 ${casesWithCoin * valid.length}/${6 * 2 ** coins}=${result}입니다.`
      ]);
  }

  add("e4-exploration", coinAndDie, [[1, 7, false], [1, 5, false], [1, 8, false], [1, 12, false]],
    [[3, 6, true], [4, 9, true], [4, 15, true], [5, 4, true]]);

  function classReps(boys, girls, harder) {
    const n = boys + girls;
    const possible = harder ? chooseThree(n) : twiceCount(n);
    const favorable = harder ? twiceCount(girls) * boys + chooseThree(girls) : twiceCount(girls);
    const result = fraction(favorable, possible);
    return item(paragraph(`남학생 ${boys}명과 여학생 ${girls}명 중 순서 없이 대표 ${harder ? "3명" : "2명"}을 뽑습니다. 모든 ${harder ? "세 사람의 모둠" : "두 사람의 짝"}이 뽑힐 가능성은 같습니다. 대표 중 ${harder ? "여학생이 적어도 두 명일" : "두 명 모두 여학생일"} 가능성을 수로 나타내세요.`),
      result, [
        harder ? `서로 다른 세 사람을 차례로 고른 뒤 같은 세 사람의 순서 6가지를 한 가지로 보면 전체는 ${possible}가지입니다.`
          : `서로 다른 두 사람을 고르는 방법은 ${n}×${n - 1}÷2=${possible}가지입니다.`,
        harder ? `여학생 두 명과 남학생 한 명을 고르는 방법은 ${twiceCount(girls)}×${boys}가지입니다. 여학생 세 명을 고르는 ${chooseThree(girls)}가지를 더하면 ${favorable}가지입니다.`
          : `여학생만 두 사람을 고르는 방법은 ${girls}×${girls - 1}÷2=${favorable}가지입니다.`,
        `따라서 가능성은 ${favorable}/${possible}=${result}입니다.`
      ]);
  }

  add("e4-example-2", classReps, [[1, 3, false], [2, 3, false], [3, 3, false], [2, 5, false]],
    [[2, 5, true], [4, 5, true], [4, 6, true], [3, 6, true]]);

  function balls(a, b, harder) {
    const names = ["빨간", "파란", "노란", "흰"];
    const text = counts => counts.map((n, i) => `${names[i]} 공 ${n}개`).join(", ");
    const total = sum(a) * sum(b);
    const kept = harder ? 3 : 2;
    const eligibleA = a.slice(0, kept), eligibleB = b.slice(0, kept);
    const same = sum(eligibleA.map((n, i) => n * eligibleB[i]));
    const favorable = sum(eligibleA) * sum(eligibleB) - same;
    const result = fraction(favorable, total);
    return item(paragraph(`㉮ 주머니에는 ${text(a)}, ㉯ 주머니에는 ${text(b)}가 있습니다. 각 주머니에서 공 한 개씩을 무작위로 뽑습니다. ${harder ? "흰 공을 하나도 뽑지 않고 두 공의 색이 서로 다를" : "두 공의 색이 서로 다를"} 가능성을 수로 나타내세요.`),
      result, [
        `전체 경우는 ${sum(a)}×${sum(b)}=${total}가지입니다.`,
        harder ? `흰 공을 제외하면 빨강, 파랑, 노랑만 남아 가능한 짝이 ${sum(eligibleA)}×${sum(eligibleB)}가지입니다. 이 중 색이 같은 ${same}가지를 빼면 ${favorable}가지입니다.`
          : `㉮에서 빨강, ㉯에서 파랑을 뽑는 ${a[0] * b[1]}가지와 ㉮에서 파랑, ㉯에서 빨강을 뽑는 ${a[1] * b[0]}가지를 더하면 ${favorable}가지입니다.`,
        `가능성은 ${favorable}/${total}=${result}입니다.`
      ]);
  }

  add("e4-example-4", balls, [[[1, 2], [3, 1], false], [[2, 2], [3, 2], false], [[1, 3], [1, 4], false], [[3, 2], [2, 4], false]],
    [[[2, 3, 5, 1], [4, 2, 1, 3], true], [[1, 4, 6, 2], [2, 5, 1, 3], true],
      [[3, 1, 4, 2], [2, 4, 3, 1], true], [[4, 2, 5, 3], [3, 6, 1, 4], true]]);

  function coinFaces(n, harder) {
    const possible = 2 ** (harder ? n : n - 1);
    const favorable = harder ? n + 2 : 1;
    const condition = harder ? "모두 같은 면이 나오거나 뒷면이 정확히 하나일"
      : "첫 번째 동전이 앞면으로 나온 것을 알 때 나머지 동전도 모두 앞면이 나올";
    return item(paragraph(`서로 구별되는 공정한 동전 ${n}개를 던집니다. 각 동전의 결과는 서로 영향을 주지 않습니다. ${condition} 가능성을 수로 나타내세요.`),
      fraction(favorable, possible), harder ? [
        `각 동전에서 앞면과 뒷면 두 가지가 가능하므로 전체는 ${possible}가지입니다.`,
        `모두 같은 면인 경우는 모두 앞면 또는 모두 뒷면인 2가지입니다. 뒷면 하나인 경우는 뒷면인 동전을 정하는 ${n}가지입니다. 두 조건은 동시에 일어날 수 없습니다.`,
        `가능성은 ${favorable}/${possible}=${fraction(favorable, possible)}입니다.`
      ] : [
        `첫 동전은 앞면으로 정해졌으므로 나머지 ${n - 1}개의 결과만 셉니다. 각 동전의 결과가 2가지이므로 전체는 ${possible}가지입니다.`,
        `모든 동전이 앞면인 경우는 1가지이므로 가능성은 1/${possible}입니다.`
      ]);
  }

  add("e4-mission-1", coinFaces, [[2, false], [3, false], [4, false], [5, false]],
    [[3, true], [4, true], [5, true], [6, true]]);

  function cardMultiples(n, multiple, harder) {
    const matches = Math.floor(n / multiple);
    const unmatched = n - matches;
    const possible = harder ? chooseThree(n) : twiceCount(n);
    const favorable = harder ? possible - chooseThree(unmatched) : matches * unmatched;
    const result = fraction(favorable, possible);
    return item(paragraph(`1부터 ${n}까지의 자연수가 하나씩 적힌 카드 중에서 서로 다른 ${harder ? "세 장" : "두 장"}을 순서 없이 뽑습니다. 모든 ${harder ? "세 장" : "두 장"}의 모둠은 같은 가능성으로 뽑힙니다. ${harder ? "적어도 한 장이" : "한 장만"} ${multiple}의 배수일 가능성을 수로 나타내세요.`),
      result, [
        `${multiple}의 배수 카드는 ${matches}장이고 나머지는 ${unmatched}장입니다. 전체 모둠은 ${possible}가지입니다.`,
        harder ? `배수가 한 장도 없는 모둠은 ${unmatched}장 중에서 세 장을 고르는 ${chooseThree(unmatched)}가지입니다. 이를 빼면 ${favorable}가지입니다.`
          : `배수와 배수가 아닌 카드를 한 장씩 고르면 되므로 ${matches}×${unmatched}=${favorable}가지입니다.`,
        `가능성은 ${favorable}/${possible}=${result}입니다.`
      ]);
  }

  add("e4-mission-2", cardMultiples, [[6, 2, false], [8, 3, false], [9, 4, false], [10, 3, false]],
    [[11, 3, true], [13, 4, true], [17, 5, true], [20, 6, true]]);

  function cords(lengths, minimum) {
    const groups = [];
    for (let k = 2; k < lengths.length; k++) {
      const c = lengths[k];
      const choices = [];
      for (let j = 1; j < k; j++) {
        const b = lengths[j];
        for (let i = 0; i < j; i++) {
          const a = lengths[i];
          if (a + b > c && a + b + c >= minimum) choices.push(`(${a}cm, ${b}cm)`);
        }
      }
      if (choices.length) groups.push([c, choices]);
    }
    const possible = chooseThree(lengths.length);
    const favorable = sum(groups.map(([, choices]) => choices.length));
    const text = minimum ? `세 끈으로 둘레가 ${minimum}cm 이상인 삼각형을 만들 수 있을` : "세 끈으로 삼각형을 만들 수 있을";
    const result = fraction(favorable, possible);
    return item(paragraph(`길이가 각각 ${lengths.join("cm, ")}cm인 끈 중 세 개를 고릅니다. 세 개로 이루어진 모든 묶음은 같은 가능성으로 선택됩니다. ${text} 가능성을 수로 나타내세요.`),
      result, [
        `전체 선택은 ${possible}가지입니다. 삼각형을 만들려면 짧은 두 끈의 길이 합이 가장 긴 끈보다 커야 합니다.${minimum ? ` 또한 세 길이의 합이 ${minimum}cm 이상이어야 합니다.` : ""}`,
        `가장 긴 끈을 정하고 주어진 조건을 만족하는 나머지 두 길이를 찾습니다. ${groups.map(([long, choices]) => `${long}cm일 때 ${choices.join(", ")}`).join(", ")}입니다.`,
        `가능한 경우는 ${favorable}가지이므로 가능성은 ${favorable}/${possible}=${result}입니다.`
      ]);
  }

  add("e4-mission-3", cords, [[[2, 3, 5, 6], 0], [[3, 4, 6, 8], 0], [[1, 3, 5, 6], 0], [[4, 5, 6, 7], 0]],
    [[[2, 3, 4, 6, 7, 9], 16], [[3, 4, 6, 7, 8, 11], 20],
      [[2, 4, 5, 7, 8, 10], 19], [[3, 5, 6, 8, 9, 10], 21]]);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const prefix = "5-2-u5-";
  const edge = "#292929";

  function register(id, easy, hard, build) {
    pools[prefix + id] = {
      easy: easy.map(values => build(values, false)),
      hard: hard.map(values => build(values, true))
    };
  }

  function item(text, figure, answer, steps) {
    return {
      prompt: `<div data-four-up-balanced><p>${text}</p>${figure}</div>`,
      answer,
      solution: steps.map(step => `<p>${step}</p>`).join("")
    };
  }

  function cuboid({ sizes = [135, 58, 65], grid, omitDepth = false, bands = 0, labels = [] } = {}) {
    const [w, d, h] = sizes;
    const [x0, y0] = [((labels.length ? 229 : 270) - w - d) / 2, (155 - h - d * 0.48) / 2 + d * 0.48];
    const project = ([x, y, z]) => [x0 + x + y, y0 - y * 0.48 + z].map(n => n.toFixed(2)).join(",");
    const poly = (points, fill) =>
      `<polygon points="${points.map(project).join(" ")}" fill="${fill}" stroke="${edge}" stroke-width="1.4"/>`;
    const line = (start, end, style) => `<path d="M${project(start)} L${project(end)}" ${style}/>`;
    const top = [[0, 0, 0], [w, 0, 0], [w, d, 0], [0, d, 0]];
    const right = [[w, 0, 0], [w, d, 0], [w, d, h], [w, 0, h]];
    const front = [[0, 0, 0], [w, 0, 0], [w, 0, h], [0, 0, h]];
    const details = [poly(top, "#eeeeee"), poly(right, "#dedede"), poly(front, "#ffffff")];

    if (grid) {
      const [nx, ny, nz] = grid;
      const style = `fill="none" stroke="${edge}" stroke-width="0.85"`;
      for (let i = 1; i < nx; i++) {
        const x = w * i / nx;
        details.push(line([x, d, 0], [x, 0, 0], style), line([x, 0, 0], [x, 0, h], style));
      }
      for (let i = 1; !omitDepth && i < ny; i++) {
        const y = d * i / ny;
        details.push(line([0, y, 0], [w, y, 0], style), line([w, y, 0], [w, y, h], style));
      }
      for (let i = 1; i < nz; i++) {
        const z = h * i / nz;
        details.push(line([0, 0, z], [w, 0, z], style), line([w, 0, z], [w, d, z], style));
      }
    }

    if (bands) {
      const loops = [
        [[0, d / 2, 0], [w, d / 2, 0], [w, d / 2, h], [0, d / 2, h]],
        [[w / 2, 0, 0], [w / 2, d, 0], [w / 2, d, h], [w / 2, 0, h]]
      ];
      if (bands === 3) loops.push([[0, 0, h / 2], [w, 0, h / 2], [w, d, h / 2], [0, d, h / 2]]);
      for (const loop of loops) {
        for (const [i, start] of loop.entries()) {
          const end = loop[(i + 1) % loop.length];
          const visible = [w, 0, 0].some((face, axis) => start[axis] === face && end[axis] === face);
          if (visible) details.push(line(start, end, 'fill="none" stroke="#4a4a4a" stroke-width="3.4"'));
        }
      }
    }

    const annotation = (a, b, label, dx, dy, anchor = "middle") => {
      if (!label) return "";
      const [x, y] = project(a).split(",").map(Number);
      const [endX, endY] = project(b).split(",").map(Number);
      const startX = x + dx;
      const startY = y + dy;
      const finishX = endX + dx;
      const finishY = endY + dy;
      const at = t => `${startX + (finishX - startX) * t},${startY + (finishY - startY) * t}`;
      const space = anchor === "middle" ? 0.24 : 0.32;
      const tx = (startX + finishX) / 2 + (anchor === "start" ? 4 : 0);
      const ty = (startY + finishY) / 2 + (anchor === "start" ? 4 : 5);
      return `<path d="M${at(0)} L${at(0.5 - space)} M${at(0.5 + space)} L${at(1)}" fill="none" stroke="#777777" stroke-width="0.8" stroke-dasharray="2 2"/><text x="${tx}" y="${ty}" text-anchor="${anchor}">${label}</text>`;
    };
    details.push(
      annotation([0, 0, h], [w, 0, h], labels[0], 0, 13),
      annotation([w, 0, h], [w, d, h], labels[1], 13, 12),
      annotation([w, d, 0], [w, d, h], labels[2], 10, 0, "start")
    );

    const title = grid ? "격자가 그려진 직육면체" : bands ? "그림과 같이 둘러 묶은 직육면체" : "직육면체의 각 방향 길이";
    return `<svg role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 155" width="270" height="155" style="display:block;max-width:100%;height:auto;margin:0.25em auto;font-size:13px;fill:#252525">${details.join("")}</svg>`;
  }

  function gridFigure(grid, omitDepth = false) {
    const [w, d, h] = grid;
    const scale = Math.min(142 / w, 65 / d, 69 / h);
    return cuboid({ sizes: [w * scale, d * scale, h * scale], grid, omitDepth });
  }

  register("t1",
    [[3, 3, 3], [6, 3, 2], [3, 4, 3], [6, 4, 2], [4, 3, 5], [4, 4, 2], [7, 2, 3], [4, 5, 4], [7, 3, 3]],
    [[6, 3, 3], [6, 4, 3], [7, 3, 2], [8, 5, 2], [8, 4, 3], [6, 5, 3], [6, 2, 5], [7, 6, 2], [8, 6, 4]],
    ([w, d, h], hard) => {
      const answer = `${w * d * h}개`;
      const condition = hard ? ` 깊이 방향에서 안쪽 절단선은 생략했습니다. 깊이 방향 한 줄의 정육면체 수는 가로 방향보다 ${w - d}개 적습니다.` : " 먼저 한 층에 놓인 정육면체 수를 구해 보세요.";
      return item(`직육면체를 같은 크기의 정육면체로 나눕니다.${condition} 작은 정육면체는 모두 몇 개인가요?`,
        gridFigure([w, d, h], hard), answer,
        [hard ? `그림에서 가로로 ${w}개, 높이로 ${h}개입니다. 깊이 방향은 ${w}−${w - d}=${d}개입니다.` :
          `가로로 ${w}개, 깊이로 ${d}개, 높이로 ${h}개입니다.`,
        `따라서 모두 ${w}×${d}×${h}=<strong>${answer}</strong>입니다.`]);
    }
  );

  function gcd(a, b) {
    while (b !== 0) [a, b] = [b, a % b];
    return a;
  }

  register("t1-2",
    [[20, 30, 10], [36, 24, 12], [45, 30, 15], [32, 48, 16], [36, 54, 18], [28, 35, 7], [50, 30, 10], [18, 48, 6], [32, 24, 8]],
    [[24, 36, 60], [30, 45, 75], [42, 63, 105], [48, 80, 112], [28, 70, 98], [36, 60, 84], [54, 90, 126], [44, 66, 110], [26, 65, 91]],
    ([w, d, h], hard) => {
      const g = gcd(gcd(w, d), h);
      const answer = `${(w / g) * (d / g) * (h / g)}개, ${12 * g}cm`;
      const condition = hard ? ` 높이는 깊이보다 ${h - d}cm 깁니다.` : "";
      return item(`직육면체를 남는 부분 없이 잘라 모두 같은 크기의 정육면체를 만듭니다.${condition} 만들 수 있는 가장 큰 정육면체의 개수와 그 정육면체 하나의 모든 모서리 길이의 합을 구하세요.`,
        cuboid({ labels: [`${w}cm`, `${d}cm`, hard ? "?" : `${h}cm`] }),
        answer, [
          `${hard ? `높이는 ${d}+${h - d}=${h}cm입니다. ` : ""}한 정육면체의 모서리는 세 방향 길이를 모두 나누어떨어지게 해야 합니다. 세 길이의 최대공약수는 ${g}입니다.`,
          `정육면체는 (${w}÷${g})×(${d}÷${g})×(${h}÷${g})개이고 모서리는 ${g}cm씩 12개입니다. 따라서 <strong>${answer}</strong>입니다.`
        ]);
    }
  );

  function intervalCount(n, min = 1) {
    const choices = n - min + 1;
    return choices * (choices + 1) / 2;
  }

  register("e1-mission-1-grid-synthetic",
    [[4, 3, 2], [5, 2, 2], [3, 3, 3], [5, 3, 2], [4, 2, 4], [4, 4, 2], [5, 3, 3], [6, 2, 3], [6, 3, 2]],
    [[4, 3, 4, 2], [5, 3, 4, 3], [5, 2, 5, 2], [6, 3, 4, 3], [4, 4, 4, 3], [3, 4, 5, 4], [5, 4, 3, 2], [6, 2, 5, 3], [7, 3, 4, 2]],
    ([w, d, h, min = 1], hard) => {
      const counts = [intervalCount(w), intervalCount(d), intervalCount(h, min)];
      const answer = `${counts.reduce((a, b) => a * b)}개`;
      return item(`그림에서 격자선을 경계로 ${hard ? `높이가 작은 정육면체 ${min}개 이상인 ` : ""}직육면체는 모두 몇 개인가요? 놓인 위치가 다르면 따로 세며, 서로 겹치는 경우와 전체도 셉니다.`,
        gridFigure([w, d, h]), answer, [
          `그림은 가로 ${w}칸, 깊이 ${d}칸, 높이 ${h}칸입니다. 한 방향에서 연속한 칸을 고르는 방법은 가로로 ${counts[0]}가지, 깊이로 ${counts[1]}가지입니다.`,
          hard ? `높이 ${min}칸부터 ${h}칸까지는 ${Array.from({ length: h - min + 1 }, (_, i) => h - min + 1 - i).join("+")}=${counts[2]}가지입니다.` : `높이 방향에서도 칸 수가 늘어날 때마다 시작 위치가 하나씩 줄어 ${counts[2]}가지입니다.`,
          `세 방향 선택을 곱하면 ${counts.join("×")}=<strong>${answer}</strong>입니다.`
        ]);
    }
  );

  register("practice-5-grid-sizes-similar",
    [[4, 3, 2], [5, 2, 3], [6, 4, 2], [7, 3, 2]],
    [[4, 3, 3], [5, 3, 2], [6, 4, 3], [7, 4, 2]],
    ([w, d, h], hard) => {
      const counts = [];
      for (let z = 1; z <= h; z++) {
        let choices = 0;
        for (let y = 1; y <= d; y++) {
          if (y === z) continue;
          choices += w - Number(y <= w) - Number(z <= w);
        }
        counts.push(choices);
      }
      const answer = String(hard ? counts.reduce((a, b) => a + b) : w * d * h);
      return item(`격자선을 따라 직육면체를 찾으세요. ${hard ? "가로·깊이·높이가 서로 다른 것만 고릅니다. " : ""}세 방향 길이가 각각 같으면 한 가지로 셉니다. 크기는 모두 몇 가지인가요?`,
        gridFigure([w, d, h]), answer, [
          `가로는 1~${w}cm, 깊이는 1~${d}cm, 높이는 1~${h}cm 중에서 고릅니다.`,
          hard ? `높이가 정해지면 깊이는 높이와 다른 것을 고릅니다. 깊이까지 정해지면 가로는 두 길이와 다른 것을 고릅니다. 높이 1cm부터 ${h}cm까지 순서대로 ${counts.join("가지, ")}가지이므로 모두 <strong>${answer}가지</strong>입니다.` :
            `위치를 세지 않으므로 세 방향에서 길이를 한 번씩 고릅니다. ${w}×${d}×${h}=<strong>${answer}가지</strong>입니다.`
        ]);
    }
  );

  register("e1-example-1-4-synthetic",
    [[8, 5, 2], [10, 6, 3], [11, 7, 4], [14, 10, 5]],
    [[4, 2, 3, 6], [5, 3, 4, 10], [6, 2, 5, 12], [7, 4, 6, 14]],
    (values, hard) => {
      const [a, b, c, knot = 0] = values;
      const h = hard ? a : c;
      const w = hard ? h * b : a;
      const d = hard ? w - c : b;
      const total = 4 * (w + d + h) + knot;
      const text = hard ? `매듭으로 ${knot}cm를 사용했고, 가로는 높이의 ${b}배이며 깊이보다 ${c}cm 깁니다.` :
        `가로와 깊이는 높이보다 각각 ${w - h}cm, ${d - h}cm 깁니다. 매듭의 길이는 생각하지 않습니다.`;
      const alt = hard ? `세 길이의 합에 ${c}를 더하면 높이가 ${2 * b + 1}번 들어갑니다. 높이는 (${w + d + h}+${c})÷${2 * b + 1}=${h}cm입니다.` :
        `세 길이의 합에서 높이를 넘어서는 부분을 빼면 높이가 3번 남습니다. 높이는 (${w + d + h}−${w - h}−${d - h})÷3=${h}cm입니다.`;
      return item(`길이가 ${total}cm인 끈으로 상자를 그림처럼 세 방향으로 한 바퀴씩 묶었습니다. ${text} 가로는 몇 cm인가요?`,
        cuboid({ bands: 3 }), `${w}cm`, [
          `${hard ? `매듭을 빼면 ${total}−${knot}=${total - knot}cm입니다. ` : ""}끈에 세 모서리 방향의 길이가 각각 네 번 들어 있으므로 세 길이의 합은 ${(total - knot)}÷4=${w + d + h}cm입니다.`,
          alt,
          `따라서 가로는 <strong>${w}cm</strong>입니다.`
        ]);
    }
  );

  register("t4-2",
    [[11, 13, 8], [16, 12, 10], [17, 15, 11], [19, 17, 10], [23, 14, 12], [24, 16, 13], [25, 19, 14], [27, 21, 16], [31, 22, 14]],
    [[14, 11, 18, 3], [16, 13, 21, 4], [18, 14, 25, 5], [21, 17, 28, 6], [22, 19, 32, 5], [25, 20, 34, 7], [27, 21, 39, 8], [29, 23, 38, 9], [33, 25, 42, 10]],
    ([w, d, h, overlap = 0], hard) => {
      const total = 4 * (w + d + h) + 3 * overlap;
      const condition = hard ? ` 높이는 깊이보다 ${h - d}cm 깁니다. 테이프를 한 바퀴 두를 때마다 양 끝을 ${overlap}cm씩 겹쳐 붙였습니다.` : " 테이프가 끝에서 겹치는 길이는 생각하지 않습니다.";
      return item(`직육면체 상자에 그림처럼 세 방향으로 테이프를 한 바퀴씩 둘렀습니다.${condition} 사용한 테이프의 길이는 모두 몇 cm인가요?`,
        cuboid({ bands: 3, labels: [`${w}cm`, `${d}cm`, hard ? "?" : `${h}cm`] }), `${total}cm`, [
          hard ? `높이는 ${d}+${h - d}=${h}cm입니다. 가로·깊이·높이는 각각 네 번씩 쓰입니다.` : "한 길이는 두 방향의 둘레에 들어가므로 가로·깊이·높이는 각각 네 번씩 쓰입니다.",
          `둘레의 합은 4×(${w}+${d}+${h})=${total - 3 * overlap}cm입니다.`,
          hard ? `겹치는 부분을 세 바퀴에 한 번씩 더하여 ${total - 3 * overlap}+3×${overlap}=<strong>${total}cm</strong>입니다.` : `따라서 테이프는 모두 <strong>${total}cm</strong>입니다.`
        ]);
    }
  );

  register("t4-4",
    [[17, 9, 8, 10], [22, 13, 11, 12], [25, 14, 12, 14], [27, 15, 13, 16], [31, 17, 15, 18], [35, 19, 17, 20], [36, 21, 19, 22], [40, 23, 21, 24], [42, 25, 22, 26]],
    [[15, 10, 9, 12], [18, 12, 11, 15], [21, 14, 13, 16], [24, 16, 15, 18], [27, 18, 17, 21], [33, 22, 19, 24], [36, 24, 21, 25], [39, 26, 23, 27], [45, 30, 25, 30]],
    ([w, d, h, knot], hard) => {
      const total = 2 * (w + d) + 4 * h + knot;
      const condition = hard ? " 깊이는 가로의 3분의 2입니다." : "";
      return item(`직육면체 상자를 그림과 같이 높이를 지나는 두 방향으로 한 바퀴씩 묶었습니다. 사용한 끈은 모두 ${total}cm이고 이 중 매듭에 ${knot}cm를 썼습니다.${condition} ㉠의 길이는 몇 cm인가요?`,
        cuboid({ bands: 2, labels: [`${w}cm`, hard ? "" : `${d}cm`, "㉠"] }), `${h}cm`, [
          `${hard ? `깊이는 ${w}÷3×2=${d}cm입니다. ` : ""}매듭을 뺀 길이는 ${total}−${knot}=${total - knot}cm입니다.`,
          `두 바퀴에 가로와 깊이는 각각 두 번, 높이는 네 번 들어갑니다. 높이 네 번의 길이는 ${total - knot}−2×(${w}+${d})=${4 * h}cm입니다.`,
          `따라서 ㉠은 ${4 * h}÷4=<strong>${h}cm</strong>입니다.`
        ]);
    }
  );

  register("e1-example-4-three-rope-shortest",
    [[7, 11, 9], [12, 17, 8], [15, 10, 13], [15, 18, 11]],
    [[13, 19, 14], [22, 14, 16], [17, 25, 15], [19, 27, 16]],
    ([w, d, h], hard) => {
      const lengths = [2 * (w + d), 2 * (d + h), 2 * (w + h)];
      const total = lengths.reduce((a, b) => a + b);
      const longest = Math.max(...lengths);
      const shortest = total / 4 - longest / 2;
      const given = hard ? `두 끈의 길이는 각각 ${lengths[0]}cm와 ${lengths[1]}cm이고, 세 끈의 길이의 합은 ${total}cm입니다.` :
        `세 끈의 길이는 각각 ${lengths.join("cm, ")}cm입니다.`;
      return item(`그림처럼 직육면체를 서로 다른 세 방향으로 한 바퀴씩 묶었습니다. ${given} 매듭의 길이를 생각하지 않을 때 가장 짧은 모서리는 몇 cm인가요?`,
        cuboid({ bands: 3 }), String(shortest), [
          `${hard ? `나머지 끈은 ${total}−${lengths[0]}−${lengths[1]}=${lengths[2]}cm입니다. ` : ""}세 방향 길이가 각각 네 번씩 들어가므로 세 길이의 합은 ${total}÷4=${total / 4}cm입니다.`,
          `가장 긴 끈은 긴 두 모서리 방향을 지나는 것이므로 두 길이의 합은 ${longest}÷2=${longest / 2}cm입니다.`,
          `따라서 가장 짧은 모서리는 ${total / 4}−${longest / 2}=<strong>${shortest}cm</strong>입니다.`
        ]);
    }
  );
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 5-2 심화 분수의 곱셈·합동과 대칭·소수의 곱셈 그림 문항.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const repeat = (count, build) => Array.from({ length: count }, (_, index) => build(index));

  function fraction(n, d = 1) {
    let a = Math.abs(n), b = d;
    while (b) [a, b] = [b, a % b];
    return [n / a, d / a];
  }

  const minus = ([a, b], [c, d]) => fraction(a * d - b * c, b * d);
  const times = ([a, b], [c, d]) => fraction(a * c, b * d);
  const ratio = ([n, d]) => d === 1 ? String(n) : `${n}/${d}`;
  const mixed = ([n, d]) => d === 1 ? String(n) : n < d ? `${n}/${d}` : `${Math.floor(n / d)} ${n % d}/${d}`;
  const point = ([x, y]) => `${Number(x.toFixed(3))},${Number(y.toFixed(3))}`;
  const shape = (points, fill = "none", region = "") =>
    `<polygon data-region="${region}" points="${points.map(point).join(" ")}" fill="${fill}" stroke="#242424" stroke-width="1.55"/>`;
  const line = ([x1, y1], [x2, y2]) =>
    `<line x1="${Number(x1.toFixed(3))}" y1="${Number(y1.toFixed(3))}" x2="${Number(x2.toFixed(3))}" y2="${Number(y2.toFixed(3))}" stroke="#242424" stroke-width="1.45"/>`;
  const label = ([x, y], value, anchor = "middle") =>
    `<text x="${Number(x.toFixed(3))}" y="${Number(y.toFixed(3))}" text-anchor="${anchor}">${value}</text>`;

  function diagram(name, title, view, content) {
    return `<svg xmlns="http://www.w3.org/2000/svg" data-figure="${name}" width="${view[2]}" height="${view[3]}" viewBox="${view.join(" ")}" style="display:block;margin:4px auto 0;max-width:100%;height:auto;color:#242424" role="img" aria-label="${title}"><g fill="#242424" font-size="13" font-family="inherit">${content}</g></svg>`;
  }

  function item(prompt, picture, answer, steps, answerVisual) {
    return {
      prompt: `<div data-four-up-balanced><p>${prompt}</p>${picture}</div>`,
      answer,
      solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`,
      ...(answerVisual ? { answerVisual, answerVisualStatus: "verified-reconstruction" } : {})
    };
  }

  function register(id, build, easy, hard) {
    pools[id] = { easy: easy.map(build), hard: hard.map(build) };
  }

  function dimension(a, b, value, labelPoint) {
    const horizontal = a[1] === b[1];
    const tick = ([x, y]) => horizontal ? line([x, y - 3], [x, y + 3]) : line([x - 3, y], [x + 3, y]);
    return line(a, b) + tick(a) + tick(b) + label(labelPoint, value, horizontal ? "middle" : "end");
  }

  function shadedRectangle({ width, white, height }) {
    const shaded = minus(width, white);
    const area = times(shaded, height);
    const value = ([n, d]) => n / d;
    const scale = Math.min(164 / value(width), 68 / value(height));
    const x = 69, y = 55, right = x + scale * value(width), bottom = y + scale * value(height);
    const split = x + scale * value(white);
    const picture = diagram("shaded-rectangle", "왼쪽은 흰색이고 오른쪽은 회색인 직사각형", [0, 0, 246, 139],
      shape([[x, y], [right, y], [right, bottom], [x, bottom]], "none", "whole") +
      shape([[split, y], [right, y], [right, bottom], [split, bottom]], "#c6c6c6", "shaded") +
      dimension([x, 19], [right, 19], `${mixed(width)} cm`, [(x + right) / 2, 14]) +
      dimension([x, 42], [split, 42], `${mixed(white)} cm`, [(x + split) / 2, 35]) +
      dimension([x - 9, y], [x - 9, bottom], `${mixed(height)} cm`, [x - 13, (y + bottom) / 2 + 4]));
    return item(
      `직사각형의 전체 가로는 ${mixed(width)} cm, 세로는 ${mixed(height)} cm입니다. 왼쪽 흰 부분의 가로가 ${mixed(white)} cm일 때 색칠한 부분의 넓이를 구하세요.`,
      picture, `${mixed(area)}cm²`, [
        `색칠한 부분의 가로는 전체 가로에서 흰 부분의 가로를 뺀 ${mixed(width)}−${mixed(white)}=${mixed(shaded)} (cm)입니다.`,
        `색칠한 부분도 직사각형이므로 넓이는 ${mixed(shaded)}×${mixed(height)}=${mixed(area)} (cm²)입니다.`
      ]);
  }

  register("5-2-u2-practice-3-shaded-similar", shadedRectangle,
    repeat(9, i => ({ width: fraction(8 + i), white: fraction(7 + 2 * i, 2), height: fraction(3 + i % 3) })),
    repeat(9, i => ({ width: fraction(19 + 4 * i, 3), white: fraction(9 + 2 * i, 5), height: fraction(9 + 2 * i, 4) })));

  const midpoint = ([x, y], [u, v]) => [(x + u) / 2, (y + v) / 2];
  const midpoints = polygon => polygon.map((p, i) => midpoint(p, polygon[(i + 1) % polygon.length]));

  function shadedSquare({ side, givenPerimeter }) {
    const outside = [[37, 14], [141, 14], [141, 118], [37, 118]];
    const diamond = midpoints(outside), core = midpoints(diamond);
    const perimeter = times(side, fraction(4));
    const wholeArea = times(side, side), answer = times(wholeArea, fraction(1, 4));
    const labels = givenPerimeter
      ? label([150, 70], `둘레 ${mixed(perimeter)} cm`, "start")
      : line([149, 14], [156, 14]) + line([153, 14], [153, 118]) + line([149, 118], [156, 118]) +
        label([158, 70], `${mixed(side)} cm`, "start");
    return item(
      `그림과 같이 정사각형의 네 변의 가운데점을 이어 새 정사각형을 만들고, 한 번 더 같은 방법을 적용했습니다. 바깥 정사각형의 ${givenPerimeter ? "둘레" : "한 변의 길이"}가 ${mixed(givenPerimeter ? perimeter : side)} cm일 때 색칠한 부분의 넓이를 구하세요.`,
      diagram("midpoint-squares", "가운데점을 두 번 이어 만든 정사각형 세 개", [0, 0, 244, 131],
        shape(outside, "none", "whole") + shape(diamond, "none", "first") + shape(core, "#c6c6c6", "shaded") + labels),
      `${mixed(answer)}cm²`, [
        ...(givenPerimeter ? [`정사각형의 네 변의 길이가 같으므로 바깥 정사각형의 한 변은 ${mixed(perimeter)}÷4=${mixed(side)} (cm)입니다.`] : []),
        "변의 가운데점을 이으면 네 모서리에 생기는 직각삼각형의 넓이 합이 바로 바깥 정사각형 넓이의 절반입니다. 따라서 새 정사각형의 넓이는 바깥 넓이의 절반입니다.",
        `같은 방법을 두 번 적용했으므로 색칠한 정사각형은 맨 바깥 정사각형 넓이의 1/4입니다. 따라서 (${mixed(side)}×${mixed(side)})÷4=${mixed(wholeArea)}÷4=${mixed(answer)} (cm²)입니다.`
      ]);
  }

  register("5-2-u2-practice-35-midpoint-similar", shadedSquare,
    repeat(9, i => ({ side: fraction(8 + 2 * i), givenPerimeter: false })),
    repeat(9, i => ({ side: fraction(27 + 5 * i, 6), givenPerimeter: true })));

  const interpolate = ([x, y], [u, v], fraction) => [x + (u - x) * fraction, y + (v - y) * fraction];
  function fifthsTicks(a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1], length = Math.hypot(dx, dy);
    const tx = -2.8 * dy / length, ty = 2.8 * dx / length;
    return repeat(4, i => {
      const [x, y] = interpolate(a, b, (i + 1) / 5);
      return line([x - tx, y - ty], [x + tx, y + ty]);
    }).join("");
  }

  function fifthsTriangle({ left, bottom, right, scale, outsideGiven }) {
    const a = [128, 20], b = [29, 139], c = [227, 139];
    const d = interpolate(a, b, left / 5);
    const e = interpolate(b, c, bottom / 5);
    const f = interpolate(a, c, right / 5);
    const outside = [left * right, (5 - left) * bottom, (5 - right) * (5 - bottom)];
    const outsideSum = outside.reduce((sum, next) => sum + next, 0);
    const numerator = outsideGiven ? outsideSum : 25 - outsideSum;
    const given = times(fraction(numerator), scale);
    const answer = times(fraction(25), scale);
    const picture = diagram("triangle-fifths", "각 변을 5등분하고 세 점을 이어 만든 안쪽 삼각형", [0, 0, 256, 163],
      shape([a, b, c], "none", "whole") + shape([d, e, f], "#c6c6c6", "shaded") +
      fifthsTicks(a, b) + fifthsTicks(b, c) + fifthsTicks(a, c) +
      label([a[0], a[1] - 6], "ㄱ") + label([b[0] - 11, b[1] + 8], "ㄴ") + label([c[0] + 11, c[1] + 8], "ㄷ") +
      label([d[0] - 8, d[1] - 5], "ㄹ") + label([e[0], e[1] + 17], "ㅁ") + label([f[0] + 8, f[1] - 4], "ㅂ"));
    return item(
      `삼각형 ㄱㄴㄷ의 각 변을 5등분한 뒤 ㄹ, ㅁ, ㅂ을 이었습니다. ${outsideGiven ? "색칠하지 않은 세 삼각형의 넓이 합이" : "색칠한 삼각형의 넓이가"} ${mixed(given)} cm²일 때 삼각형 ㄱㄴㄷ의 넓이를 구하세요.`,
      picture, `${mixed(answer)}cm²`, [
        "같은 꼭짓점에서 만나는 두 변의 길이가 각각 전체의 몇 분의 몇인지 읽습니다. 두 분수를 곱하면 바깥 작은 삼각형의 넓이가 전체에서 차지하는 분수가 됩니다.",
        `세 모서리 삼각형은 각각 ${left}/5×${right}/5=${outside[0]}/25, ${5 - left}/5×${bottom}/5=${outside[1]}/25, ${5 - right}/5×${5 - bottom}/5=${outside[2]}/25입니다.`,
        outsideGiven ? `세 모서리의 합은 전체의 ${outsideSum}/25입니다.` : `색칠한 삼각형의 넓이는 전체의 1−${outsideSum}/25=${numerator}/25입니다.`,
        `따라서 삼각형 ㄱㄴㄷ의 넓이는 ${mixed(given)}÷(${numerator}/25)=${mixed(answer)} (cm²)입니다.`
      ]);
  }

  const fifthsCases = (rows, outsideGiven) => rows.map(([left, bottom, right, n, d]) =>
    ({ left, bottom, right, scale: fraction(n, d), outsideGiven }));
  register("5-2-u2-practice-52-fifths-similar", fifthsTriangle,
    fifthsCases([[2,2,2,2], [3,3,3,3], [1,1,1,4], [4,4,4,5], [4,1,1,6], [1,4,4,7], [1,1,2,8], [4,4,3,9], [2,3,4,10]], false),
    fifthsCases([[1,4,2,11,2], [4,1,3,13,2], [1,3,2,15,2], [4,2,3,17,3], [2,4,1,19,3], [3,1,4,20,3], [2,1,1,23,4], [3,4,4,25,4], [2,3,1,27,4]], true));

  function segment({ a, b, c, d, overlap }) {
    const first = fraction(a, b), second = fraction(b, c);
    const total = a + b + c + d;
    const ab = a + b, abc = a + b + c, cd = c + d, bcd = b + c + d;
    const dx = 219 / total;
    const points = [0, a, ab, abc, total].map(n => [24 + dx * n, 23]);
    const picture = diagram("segment-chain", "가, 나, 다, 라, 마가 왼쪽에서 오른쪽으로 차례대로 놓인 선분", [0, 0, 268, 55],
      line(points[0], points[4]) + points.map(([x, y], i) =>
        line([x, y - 5], [x, y + 5]) + label([x, y + 20], ["가", "나", "다", "라", "마"][i])).join(""));
    const common = `가와 나 사이의 거리는 나와 다 사이의 거리의 ${ratio(first)}이고, 나와 다 사이의 거리는 다와 라 사이의 거리의 ${ratio(second)}입니다.`;
    return item(
      `${common} ${overlap ? `가와 다 사이는 ${ab} cm, 나와 마 사이는 ${bcd} cm` : `가와 라 사이는 ${abc} cm, 다와 마 사이는 ${cd} cm`}입니다. 가와 마 사이의 거리를 구하세요.`,
      picture, `${total}cm`, [
        `가나, 나다, 다라의 길이를 다라 길이와 비교하면 각각 ${ratio(times(first, second))}, ${ratio(second)}, 1배입니다.`,
        overlap
          ? `가다의 길이는 다라 길이의 ${mixed(fraction(ab, c))}배이므로 다라의 길이는 ${ab}÷(${mixed(fraction(ab, c))})=${c} (cm)입니다. 나다의 길이는 ${c}×${ratio(second)}=${b} (cm)입니다.`
          : `가라의 길이는 다라 길이의 ${mixed(fraction(abc, c))}배이므로 다라의 길이는 ${abc}÷(${mixed(fraction(abc, c))})=${c} (cm)입니다.`,
        overlap
          ? `가다와 나마를 더하면 나다가 두 번 들어갑니다. 가마는 ${ab}+${bcd}−${b}=${total} (cm)입니다.`
          : `가라와 다마를 더하면 다라가 두 번 들어갑니다. 가마는 ${abc}+${cd}−${c}=${total} (cm)입니다.`
      ]);
  }

  register("5-2-u2-practice-59-segment-similar", segment,
    repeat(9, i => {
      const step = 4 + i;
      return { a: step, b: step * 2, c: step * 2, d: step + 6 + i % 2, overlap: false };
    }),
    repeat(9, i => ({
      a: (3 + i % 3) * (i + 3), b: (5 + i % 3) * (i + 3),
      c: (8 + i % 3) * (i + 3), d: (4 + i % 2) * (i + 3), overlap: true
    })));

  const radians = degrees => degrees * Math.PI / 180;
  const ray = (p, length, degrees) => [p[0] + length * Math.cos(radians(degrees)), p[1] + length * Math.sin(radians(degrees))];

  function sector(vertex, first, second, radius, fill) {
    const direction = p => Math.atan2(p[1] - vertex[1], p[0] - vertex[0]) * 180 / Math.PI;
    const start = direction(first), finish = direction(second);
    const sweep = (finish - start + 360) % 360 < 180 ? 1 : 0;
    return `<path d="M${point(vertex)} L${point(ray(vertex, radius, start))} A${radius} ${radius} 0 0 ${sweep} ${point(ray(vertex, radius, finish))} Z" fill="${fill}"/>`;
  }

  function equilateralAngles({ alpha, beta, exterior }) {
    const n = [39, 159], d = [199, 159], extension = [235, 159];
    const g = ray(n, 160, -60);
    const secondSide = 160 * Math.sin(radians(beta)) / Math.sin(radians(alpha + beta));
    const m = ray(n, secondSide, alpha - 60), r = ray(n, secondSide, alpha);
    const angleSector = sector(m, n, g, 13, "#c6c6c6");
    const geometry = shape([g, n, d], "none", "first") + shape([n, m, r], "none", "second") + line(g, m) + line(d, r);
    const extensionLine = exterior ? line(d, extension) + label([extension[0] + 2, extension[1] + 14], "ㅇ") : "";
    const vertexLabels = label([g[0], g[1] - 6], "ㄱ") + label([n[0] - 11, n[1] + 11], "ㄴ") + label([d[0] + 9, d[1] - 3], "ㄷ") +
      label([m[0] + 9, m[1] - 6], "ㅁ") + label([r[0] + 5, r[1] + 15], "ㄹ");
    const picture = diagram("equilateral-rotation", "공통 꼭짓점 ㄴ인 두 정삼각형과 각 ㄴㅁㄱ", [0, 0, 251, 242],
      angleSector + geometry + extensionLine + vertexLabels);
    const answer = 180 - alpha - beta;
    const answerVisual = diagram("equilateral-rotation-proof", `각 ㄹㄴㄷ은 ${alpha}도, 각 ㄴㄷㄹ은 ${beta}도, 각 ㄴㅁㄱ과 ㄴㄹㄷ은 모두 ${answer}도`, [0, 0, 251, 278],
      angleSector + sector(r, n, d, 13, "#c6c6c6") + sector(n, r, d, 19, "#ececec") + sector(d, n, r, 19, "#ececec") +
      geometry + vertexLabels + label([125.5, 253], `∠ㄹㄴㄷ = ${alpha}°　 ∠ㄴㄷㄹ = ${beta}°`) +
      label([125.5, 272], `∠ㄴㅁㄱ = ∠ㄴㄹㄷ = ${answer}°`));
    return item(
      `삼각형 ㄱㄴㄷ과 삼각형 ㄴㄹㅁ은 모두 정삼각형입니다. ${exterior
        ? `ㄴㄷ을 ㄷ 너머 ㅇ까지 연장했습니다. ∠ㅁㄴㄷ=${60 - alpha}°, ∠ㅇㄷㄹ=${180 - beta}°일 때`
        : `∠ㄹㄴㄷ=${alpha}°, ∠ㄴㄷㄹ=${beta}°일 때`} 색칠한 각 ㄴㅁㄱ의 크기를 구하세요.`,
      picture, `${answer}°`, [
        ...(exterior ? [
          `∠ㅁㄴㄹ은 정삼각형의 한 각이므로 60°입니다. 따라서 ∠ㄹㄴㄷ=60°−${60 - alpha}°=${alpha}°입니다.`,
          `ㄴ, ㄷ, ㅇ은 한 직선 위에 있으므로 ∠ㄴㄷㄹ=180°−${180 - beta}°=${beta}°입니다.`
        ] : []),
        `삼각형 ㄴㄷㄹ에서 세 각의 합은 180°이므로 ∠ㄴㄹㄷ=180°−${alpha}°−${beta}°=${answer}°입니다.`,
        `ㄴ을 중심으로 시계 방향으로 60° 돌리면 ㅁ은 ㄹ로, ㄱ은 ㄷ으로 옮겨집니다. 회전하면 각의 크기는 그대로이므로 ∠ㄴㅁㄱ=∠ㄴㄹㄷ=${answer}°입니다.`
      ], answerVisual);
  }

  const angles = (rows, exterior) => rows.map(([alpha, beta]) => ({ alpha, beta, exterior }));
  register("5-2-u3-e4-example-2", equilateralAngles,
    angles([[20, 18], [25, 25], [32, 23], [39, 17]], false),
    angles([[29, 25], [36, 25], [42, 28], [45, 30]], true));

  register("5-2-u3-e4-example-2-original", equilateralAngles,
    angles([[23, 16]], false),
    angles([[33, 24]], true));

  function trapezoid({ bottom, top, height, inference }) {
    const scale = Math.min(158 / top, 94 / height);
    const g = [51, 123], r = [g[0], g[1] - height * scale];
    const n = [g[0] + bottom * scale, g[1]], d = [g[0] + top * scale, r[1]];
    const m = midpoint(n, d);
    const rightAngle = ([x, y], side) =>
      line([x + 8, y], [x + 8, y + side * 8]) + line([x + 8, y + side * 8], [x, y + side * 8]);
    const lengthMark = (a, b, value) =>
      `<path d="M${point(a)} Q${point([(a[0] + b[0]) / 2, a[1] + (a[1] < 100 ? -13 : 13)])} ${point(b)}" fill="none" stroke="#505050" stroke-width="1" stroke-dasharray="3 2"/>` +
      label([(a[0] + b[0]) / 2, a[1] + (a[1] < 100 ? -10 : 19)], `${value} cm`);
    const outline = shape([g, n, d, r], "none", "whole") + line(g, m) + line(r, m) + rightAngle(g, -1) + rightAngle(r, 1);
    const dimensions = lengthMark(r, d, top) + lengthMark(g, n, bottom);
    const labels =
      label([g[0] - 7, (g[1] + r[1]) / 2 + 4], `${height} cm`, "end") +
      label([g[0] - 9, g[1] + 9], "ㄱ") + label([n[0] + 8, n[1] + 11], "ㄴ") + label([d[0] + 10, d[1] + 4], "ㄷ") +
      label([r[0] - 9, r[1] - 2], "ㄹ") + label([m[0] + 12, m[1] + 4], "ㅁ");
    const picture = diagram("trapezoid-midpoint", "직각 두 개가 있는 사다리꼴에서 변 ㄴㄷ의 가운데점 ㅁ을 ㄱ과 ㄹ에 이은 그림", [0, 0, 247, 177],
      outline + (inference ? "" : dimensions) + labels);
    const wholeArea = fraction((top + bottom) * height, 2);
    const answer = fraction((top + bottom) * height, 4);
    const multiplier = fraction(bottom, height);
    const halfHeightGuide = `<path d="M${point([g[0], m[1]])} H${Number(m[0].toFixed(3))}" fill="none" stroke="#505050" stroke-width="1.1" stroke-dasharray="4 3"/>`;
    const answerVisual = diagram("trapezoid-midpoint-proof", `점 ㅁ이 높이의 가운데에 있는 사다리꼴에서 삼각형 ㄱㄹㅁ의 넓이는 ${mixed(answer)} 제곱센티미터`, [0, 0, 247, 177],
      shape([g, r, m], "#c6c6c6", "target") + outline + halfHeightGuide + dimensions + labels +
      label([123.5, 160], `△ㄱㄹㅁ의 넓이 = ${mixed(answer)} cm²`));
    return item(
      `사다리꼴 ㄱㄴㄷㄹ에서 선분 ㄱㄹ은 윗변 ㄷㄹ과 아랫변 ㄱㄴ에 수직이고, 점 ㅁ은 변 ㄴㄷ의 가운데점입니다. ${inference
        ? `ㄱㄹ은 ${height} cm이고, ㄱㄴ은 ㄱㄹ의 ${mixed(multiplier)}배입니다. ㄷㄹ은 ㄱㄴ보다 ${top - bottom} cm 깁니다.`
        : `ㄱㄴ은 ${bottom} cm, ㄷㄹ은 ${top} cm, ㄱㄹ은 ${height} cm입니다.`} 삼각형 ㄱㄹㅁ의 넓이를 구하세요.`,
      picture, `${mixed(answer)}cm²`, [
        ...(inference ? [`아랫변 ㄱㄴ은 ${height}×${mixed(multiplier)}=${bottom} (cm), 윗변 ㄷㄹ은 ${bottom}+${top - bottom}=${top} (cm)입니다.`] : []),
        `점 ㅁ은 두 밑변 사이의 높이 가운데에 있습니다. 따라서 △ㄱㄴㅁ과 △ㄹㅁㄷ은 각각 ㄱㄴ, ㄷㄹ을 밑변으로 보면 둘 다 높이가 ${height}÷2=${mixed(fraction(height, 2))} (cm)입니다.`,
        `두 삼각형의 넓이 합은 밑변 길이의 합에 높이의 절반을 곱하고 2로 나눈 값이므로 사다리꼴 넓이의 절반입니다. 따라서 남은 △ㄱㄹㅁ의 넓이도 사다리꼴 넓이의 절반입니다.`,
        `사다리꼴의 넓이는 (${bottom}+${top})×${height}÷2=${mixed(wholeArea)} (cm²)이므로 △ㄱㄹㅁ의 넓이는 ${mixed(wholeArea)}÷2=${mixed(answer)} (cm²)입니다.`
      ], answerVisual);
  }

  const trapezoidRows = (rows, inference) => rows.map(([bottom, top, height]) => ({ bottom, top, height, inference }));
  register("5-2-u3-e4-mission-6", trapezoid,
    trapezoidRows([[6, 14, 6], [9, 15, 8], [10, 18, 6], [14, 18, 9]], false),
    trapezoidRows([[12, 17, 8], [14, 21, 10], [15, 24, 12], [18, 25, 15]], true));

  register("5-2-u3-e4-mission-6-original", trapezoid,
    trapezoidRows([[8, 16, 7]], false),
    trapezoidRows([[15, 21, 10]], true));

  function digitPuzzle([multiplierDigit, tail, showAnswer = false]) {
    const fill = String(tail).padStart(2, "0");
    const multiplier = 100 + multiplierDigit;
    const digitC = repeat(10, c => c).filter(c => (multiplierDigit * c) % 10 === tail % 10);
    const digitAWeight = 11000 - multiplier * 100;
    const digitBWeight = multiplier * 10 - 100;
    const bFor = (a, c) => (digitAWeight * a + tail - multiplier * c) / digitBWeight;
    const valid = (a, b, c) => Number.isInteger(b) && b >= 0 && b <= 9 && new Set([a, b, c]).size === 3;
    const candidates = digitC.map(c => repeat(9, i => {
      const a = i + 1;
      return [a, bFor(a, c), c];
    }).filter(values => valid(...values)));
    const [a, b, c] = candidates.flat()[0];
    const digits = (value, y) => [...value].map((digit, i) => label([38 + 19 * i, y], digit)).join("");
    const picture = diagram("decimal-digit-puzzle", `㉠.㉡㉢ 곱하기 10.${multiplierDigit}는 ㉠㉠.㉡${fill}`, [0, 0, 170, 79],
      digits("  ㉠.㉡㉢", 20) + digits(`  10.${multiplierDigit}`, 39) + label([34, 39], "×") +
      line([25, 46], [143, 46]) + digits(`㉠㉠.㉡${fill}`, 67));
    const written = `㉠=${a}, ㉡=${b}, ㉢=${c}`;
    const answerVisual = showAnswer ? diagram("decimal-digit-answer", written, [0, 0, 170, 79],
      digits(`  ${a}.${b}${c}`, 20) + digits(`  10.${multiplierDigit}`, 39) + label([34, 39], "×") +
      line([25, 46], [143, 46]) + digits(`${a}${a}.${b}${fill}`, 67)) : "";
    return item(
      "아래 소수의 곱셈이 성립하도록 ㉠, ㉡, ㉢을 구하세요. 세 기호는 서로 다른 숫자를 나타내며 ㉠은 0이 아닙니다.",
      picture, written, [
        `소수점을 빼고 보면 ㉠㉡㉢×${multiplier}=㉠㉠㉡${fill}입니다. 곱의 일의 자리인 ${tail % 10}은 ${multiplierDigit}×㉢의 일의 자리이므로 ㉢ 후보는 ${digitC.join(", ")}입니다.`,
        `자리값으로 풀어 쓰면 (100×㉠+10×㉡+㉢)×${multiplier}=11000×㉠+100×㉡+${tail}입니다. 양쪽의 같은 부분을 빼면 ${digitBWeight}×㉡=${digitAWeight}×㉠+${tail}−${multiplier}×㉢입니다.`,
        `㉢의 각 후보와 ㉠에 1부터 9까지를 넣고 오른쪽을 ${digitBWeight}로 나눕니다. ㉡이 한 자리 정수이면서 세 숫자가 서로 다른 경우를 ㉢별로 따지면 ${digitC.map((digit, i) =>
          `${digit}일 때 ${candidates[i].length ? candidates[i].map(([x, y]) => `(㉠, ㉡)=(${x}, ${y})`).join(", ") : "가능한 경우 없음"}`).join(", ")}입니다.`,
        `확인하면 ${a}.${b}${c}×10.${multiplierDigit}=${a}${a}.${b}${fill}이므로 ${written}입니다.`
      ], answerVisual);
  }

  register("5-2-u4-t2-4", digitPuzzle,
    [[1, 9], [1, 49], [7, 26], [7, 75]],
    [[5, 5], [5, 25], [5, 30], [5, 60]]);
  register("5-2-u4-practice-53-original", digitPuzzle,
    [[1, 69, true]], [[5, 80, true]]);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 5-2 이동 경로와 주사위 유형의 고정 문항 수를 난이도별로 유지한다.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const samePoint = (a, b) => a[0] === b[0] && a[1] === b[1];
  const sum = values => values.reduce((total, value) => total + value, 0);

  function item(text, diagram, answer, steps) {
    return {
      prompt: `<div data-four-up-balanced><p>${text}</p>${diagram}</div>`,
      answer,
      solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`
    };
  }

  function add(id, build, easy, hard) {
    pools[`5-2-${id}`] = { easy: easy.map(args => build(...args)), hard: hard.map(args => build(...args)) };
  }

  function svg(width, height, label, drawing, attrs = "") {
    return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}" ${attrs} style="display:block;width:min(100%, ${width}px);height:auto;margin:4px auto 0;color:#222">${drawing}</svg>`;
  }

  function line(p, q, extra = "") {
    return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" ${extra}/>`;
  }

  function label(x, y, content, anchor = "middle", size = 13) {
    return `<text x="${x}" y="${y}" fill="currentColor" stroke="none" text-anchor="${anchor}" font-size="${size}">${content}</text>`;
  }

  // Each entry is the sum of the route counts from the left and from below.
  function paths(a, b, closedRoad = null) {
    const [x0, y0] = a;
    const [x1, y1] = b;
    if (x1 < x0 || y1 < y0) return 0;
    const counts = new Map([[a.join(","), 1]]);
    const from = (p, q) => {
      if (closedRoad && samePoint(closedRoad[0], p) && samePoint(closedRoad[1], q)) return 0;
      return counts.get(p.join(",")) || 0;
    };
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const here = [x, y];
        if (!samePoint(a, here)) counts.set(here.join(","), from([x - 1, y], here) + from([x, y - 1], here));
      }
    }
    return counts.get(b.join(","));
  }

  function grid(w, h, points, closedRoad = null) {
    const scale = Math.min(31, Math.floor(108 / h));
    const width = w * scale + 52;
    const height = h * scale + 40;
    const at = ([x, y]) => [26 + x * scale, height - 20 - y * scale];
    const edges = [];
    const road = (a, b) => {
      if (!closedRoad || !samePoint(a, closedRoad[0]) || !samePoint(b, closedRoad[1])) edges.push(line(at(a), at(b)));
    };
    for (let x = 0; x <= w; x++) {
      for (let y = 0; y <= h; y++) {
        if (x < w) road([x, y], [x + 1, y]);
        if (y < h) road([x, y], [x, y + 1]);
      }
    }

    const dots = points.map(([name, point]) => {
      const [x, y] = at(point);
      const dx = point[0] === 0 ? -9 : point[0] === w ? 9 : 6;
      const dy = point[1] === 0 ? 14 : -6;
      const end = point[0] === 0 ? "end" : "start";
      return `<circle cx="${x}" cy="${y}" r="2.8" fill="#222"/>${label(x + dx, y + dy, name, end)}`;
    }).join("");
    const description = points.map(([name, [x, y]]) => `${name}는 왼쪽 아래에서 오른쪽으로 ${x}칸, 위로 ${y}칸`).join(", ");
    const closure = closedRoad ? `, ${closedRoad[0].join(",")}에서 ${closedRoad[1].join(",")}까지는 길이 끊김` : "";
    const attrs = `data-grid="${w},${h}" data-points="${points.map(([name, pos]) => `${name}:${pos.join(",")}`).join(";")}"` +
      (closedRoad ? ` data-closed="${closedRoad.map(p => p.join(",")).join(";")}"` : "");
    return svg(width, height, `가로 ${w}칸, 세로 ${h}칸 격자. ${description}${closure}`, `<g stroke="#555" stroke-width="1">${edges.join("")}</g>${dots}`, attrs);
  }

  function through(w, h, x, y, names, closedRoad) {
    const a = [0, 0];
    const b = [x, y];
    const c = [w, h];
    const [from, via, to] = names;
    const first = paths(a, b, closedRoad);
    const second = paths(b, c, closedRoad);
    const closure = closedRoad ? "그림에서 끊어진 곳으로는 갈 수 없습니다. " : "";
    const step = (p, q, fromName, toName, count) =>
      `${fromName}에서 ${toName}까지 오른쪽으로 ${q[0] - p[0]}칸, 위로 ${q[1] - p[1]}칸입니다. 각 점에 왼쪽과 아래쪽에서 오는 길의 수를 더하면 ${count}가지입니다.`;
    return item(
      `${from}에서 ${via}를 반드시 지나 ${to}까지 가장 짧게 가는 방법은 몇 가지입니까? ${closure}`.trim(),
      grid(w, h, [[from, a], [via, b], [to, c]], closedRoad),
      `${first * second}가지`,
      [step(a, b, from, via, first), step(b, c, via, to, second), `두 구간을 이어 ${first} × ${second} = ${first * second}가지입니다.`]
    );
  }

  add("u6-e3-example-2", (w, h, x, y, road) => through(w, h, x, y, ["ㄱ", "ㄷ", "ㄴ"], road),
    [[3, 2, 1, 1], [4, 2, 2, 1], [5, 2, 2, 1], [4, 2, 3, 1]],
    [[5, 4, 2, 2, [[1, 0], [1, 1]]], [5, 5, 2, 3, [[3, 3], [4, 3]]],
      [6, 4, 3, 1, [[1, 1], [2, 1]]], [6, 5, 4, 2, [[4, 3], [5, 3]]]]);

  add("u6-e3-mission-4", (w, h, x, y, road) => through(w, h, x, y, ["A", "B", "C"], road),
    [[3, 3, 2, 2], [4, 3, 2, 1], [5, 3, 1, 2], [5, 3, 3, 1]],
    [[5, 4, 3, 2, [[1, 1], [1, 2]]], [5, 5, 3, 2, [[4, 3], [4, 4]]],
      [6, 5, 2, 3, [[2, 4], [3, 4]]], [6, 5, 3, 3, [[1, 1], [2, 1]]]]);

  function either(w, h, bx, by, cx, cy) {
    const a = [0, 0];
    const b = [bx, by];
    const c = [cx, cy];
    const d = [w, h];
    const viaB = paths(a, b) * paths(b, d);
    const viaC = paths(a, c) * paths(c, d);
    const bToC = paths(b, c);
    const cToB = paths(c, b);
    const bothFactors = bToC ? [paths(a, b), bToC, paths(c, d)] : [paths(a, c), cToB, paths(b, d)];
    const viaBoth = bothFactors.reduce((product, factor) => product * factor, 1);
    const count = viaB + viaC - viaBoth;
    const correction = viaBoth ?
      `두 점을 모두 지나려면 ${bToC ? "B 다음에 C" : "C 다음에 B"}를 지납니다. ${bothFactors.join(" × ")} = ${viaBoth}가지를 양쪽에서 셌으므로 한 번 뺍니다.` :
      "오른쪽과 위쪽으로만 가므로 B와 C를 모두 지나는 길은 없습니다.";
    return item("A에서 D까지 가장 짧게 갈 때, B와 C 중 적어도 한 곳을 지나는 방법은 몇 가지입니까?",
      grid(w, h, [["A", a], ["B", b], ["C", c], ["D", d]]), `${count}가지`, [
        `B를 지나는 길은 ${paths(a, b)} × ${paths(b, d)} = ${viaB}가지, C를 지나는 길은 ${paths(a, c)} × ${paths(c, d)} = ${viaC}가지입니다.`,
        correction, `${viaB} + ${viaC}${viaBoth ? ` − ${viaBoth}` : ""} = ${count}가지입니다.`
      ]);
  }

  add("u6-t3", either,
    [[3, 2, 1, 2, 2, 1], [4, 3, 1, 3, 3, 1], [4, 3, 1, 2, 3, 1], [4, 4, 1, 3, 3, 2]],
    [[4, 4, 1, 1, 3, 3], [5, 4, 3, 2, 1, 1], [5, 4, 2, 1, 3, 3], [5, 5, 2, 3, 4, 4]]);

  function arrow(a, b, size = 4) {
    const x = b[0] - a[0];
    const y = b[1] - a[1];
    const length = Math.hypot(x, y);
    const ux = x / length;
    const uy = y / length;
    return `<path d="M${b[0] - ux * size - uy * size / 2},${b[1] - uy * size + ux * size / 2}L${b[0]},${b[1]}L${b[0] - ux * size + uy * size / 2},${b[1] - uy * size - ux * size / 2}" fill="none" stroke="#222" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  function roads(a, b, offsets, oneWayIndex = -1) {
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const distance = Math.hypot(dx, dy);
    return offsets.map((offset, index) => {
      const mid = [(a[0] + b[0]) / 2 - dy / distance * offset, (a[1] + b[1]) / 2 + dx / distance * offset];
      const shape = `<path d="M${a.join(",")}Q${mid.join(",")} ${b.join(",")}" fill="none" stroke="#444" stroke-width="1.1"/>`;
      if (index !== oneWayIndex) return shape;
      const tip = [0.25 * a[0] + 0.50 * mid[0] + 0.25 * b[0], 0.25 * a[1] + 0.50 * mid[1] + 0.25 * b[1]];
      return shape + arrow([tip[0] + dx / distance * 8, tip[1] + dy / distance * 8], tip, 7);
    }).join("");
  }

  function network(points, links, names, tag) {
    const body = links.map(([a, b, offsets, oneWay]) => roads(points[a], points[b], offsets, oneWay)).join("") +
      points.map(([x, y], index) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#222"/>${label(x, y + names[index][1], names[index][0], "middle", 13)}`).join("");
    const desc = links.map(([a, b, offsets, oneWay]) =>
      `${names[a][0]}에서 ${names[b][0]}까지 길 ${offsets.length}개${Number.isInteger(oneWay) ? ` 중 하나는 ${names[b][0]}에서 ${names[a][0]} 방향으로만 이동` : ""}`).join(", ");
    return svg(222, 130, desc, body, tag);
  }

  function offsets(count, spacing = 14) {
    return Array.from({ length: count }, (_, i) => (i - (count - 1) / 2) * spacing);
  }

  function branch(ab, bc, ad, bd, dc) {
    const counts = [ab * bc, ad * dc, ab * bd * dc, ad * bd * bc];
    const count = sum(counts);
    const diagram = network([[27, 66], [103, 24], [194, 66], [103, 106]], [
      [0, 1, offsets(ab)], [1, 2, offsets(bc)], [0, 3, offsets(ad)], [1, 3, offsets(bd)], [3, 2, offsets(dc)]
    ], [["ㄱ", 18], ["ㄴ", -8], ["ㄷ", 18], ["ㄹ", 18]], `data-branches="${[ab, bc, ad, bd, dc].join(",")}"`);
    return item("그림에서 ㄱ에서 ㄷ으로 가는 방법은 모두 몇 가지입니까? 한 번 지난 지점은 다시 지나지 않습니다.",
      diagram, `${count}가지`, [
        `ㄴ 또는 ㄹ만 지나는 길: ㄴ을 지날 때 ${ab} × ${bc} = ${counts[0]}가지, ㄹ을 지날 때 ${ad} × ${dc} = ${counts[1]}가지입니다.`,
        `두 지점을 모두 지나는 길: ㄴ부터 지날 때 ${ab} × ${bd} × ${dc} = ${counts[2]}가지, ㄹ부터 지날 때 ${ad} × ${bd} × ${bc} = ${counts[3]}가지입니다.`,
        `${counts.join(" + ")} = ${count}가지입니다.`
      ]);
  }

  add("u6-e3-example-3", branch,
    [[1, 1, 1, 1, 2], [1, 1, 1, 2, 2], [2, 1, 1, 1, 2], [2, 2, 1, 1, 1]],
    [[3, 2, 2, 2, 3], [4, 2, 2, 2, 3], [3, 3, 2, 2, 4], [3, 2, 3, 3, 4]]);

  function roundTrip(hs, sp, hp, oneWay) {
    const direct = offsets(hp, 22).map(offset => 102 + offset);
    const diagram = network([[26, 53], [110, 53], [197, 53]], [
      [0, 1, offsets(hs, 15)], [1, 2, offsets(sp, 15)], [0, 2, direct, oneWay ? direct.length - 1 : undefined]
    ], [["집", -19], ["가게", -20], ["공원", -19]], `data-round-trip="${[hs, sp, hp, Number(oneWay)].join(",")}"`);
    const via = hs * sp;
    const count = oneWay ? via * (hp + hp - 1) : via * hp;
    const rule = oneWay ?
      "가게는 왕복하는 동안 딱 한 번 지나며, 화살표가 있는 길은 그 방향으로만 갈 수 있습니다." :
      "갈 때는 가게를 지나고, 돌아올 때는 가게에 들르지 않습니다.";
    const steps = [`가게를 지나는 편도의 길은 ${hs} × ${sp} = ${via}가지입니다.`];
    if (oneWay) {
      steps.push(`갈 때 가게를 지나면 돌아오는 직행 길은 ${hp}가지입니다. 돌아올 때 가게를 지나면 가는 직행 길은 ${hp - 1}가지입니다.`,
        `${via} × ${hp} + ${hp - 1} × ${via} = ${count}가지입니다.`);
    } else {
      steps.push(`돌아오는 직행 길은 ${hp}가지이므로 ${via} × ${hp} = ${count}가지입니다.`);
    }
    return item(`집에서 출발하여 공원까지 갔다가 집으로 돌아오는 방법은 모두 몇 가지입니까? ${rule} 편도마다 같은 지점을 다시 지나지 않습니다.`,
      diagram, `${count}가지`, steps);
  }

  add("u6-e3-mission-5-simple-roundtrip-synthetic", roundTrip,
    [[1, 2, 2, false], [1, 2, 3, false], [1, 3, 3, false], [2, 2, 3, false], [1, 4, 4, false],
      [2, 3, 3, false], [2, 3, 4, false], [2, 4, 4, false], [3, 3, 4, false]],
    [[2, 2, 2, true], [2, 3, 2, true], [2, 3, 3, true], [2, 4, 3, true], [3, 3, 3, true],
      [3, 4, 3, true], [3, 3, 4, true], [3, 4, 4, true], [4, 4, 4, true]]);

  // Faces are stored as top, bottom, front, back, right, left.
  const rotations = {
    R: [5, 4, 2, 3, 0, 1], L: [4, 5, 2, 3, 1, 0],
    F: [3, 2, 0, 1, 4, 5], B: [2, 3, 1, 0, 4, 5]
  };
  const directions = { R: [1, 0], L: [-1, 0], F: [0, 1], B: [0, -1] };
  const directionNames = { R: "오른쪽", L: "왼쪽", F: "앞쪽", B: "뒤쪽" };
  const faceNames = ["윗면", "바닥면", "앞면", "뒷면", "오른쪽 면", "왼쪽 면"];
  const routeNames = ["A", "B", "C"];
  const marks = ["①", "②"];

  function roll(initial, route) {
    let orientation = initial;
    return [...route].map(move => {
      orientation = rotations[move].map(i => orientation[i]);
      return orientation;
    });
  }

  function tops(initial, route) {
    return roll(initial, route).map(faces => faces[0]);
  }

  function cube(u, f, r) {
    return `<g stroke="#333" stroke-width="1" stroke-linejoin="round">
      <path d="M6 41L20 29H51L37 41Z" fill="#fff"/>
      <path d="M37 41L51 29V57L37 69Z" fill="#e7e7e7"/>
      <path d="M6 41H37V69H6Z" fill="#f5f5f5"/>
      ${label(28, 38, u, "middle", 11)}${label(22, 59, f, "middle", 12)}${label(44, 53, r, "middle", 11)}
    </g>`;
  }

  function routePoints(route) {
    const points = [[0, 0]];
    for (const move of route) {
      const [x, y] = points.at(-1);
      const [dx, dy] = directions[move];
      points.push([x + dx, y + dy]);
    }
    return points;
  }

  function routePanel(route, left, name, cell, observations) {
    const points = routePoints(route);
    const leftmost = Math.min(...points.map(([x]) => x));
    const topmost = Math.min(...points.map(([, y]) => y));
    const at = ([x, y]) => [left + (x - leftmost) * cell + cell / 2, 22 + (y - topmost) * cell + cell / 2];
    const drawingPoints = points.map(at);
    const cells = drawingPoints.map(([x, y]) =>
      `<rect x="${x - cell / 2}" y="${y - cell / 2}" width="${cell}" height="${cell}" fill="#fafafa" stroke="#888" stroke-width=".7"/>`
    ).join("");
    const path = drawingPoints.slice(1).map((b, i) => {
      const a = drawingPoints[i];
      const tip = [0.38 * a[0] + 0.62 * b[0], 0.38 * a[1] + 0.62 * b[1]];
      return line(a, b, 'stroke="#222" stroke-width="1"') + arrow(a, tip);
    }).join("");
    const marked = observations.map((step, index) => {
      const [x, y] = drawingPoints[step];
      return `<circle cx="${x}" cy="${y}" r="6.5" fill="white"/>${label(x, y + 4, marks[index], "middle", 12)}`;
    }).join("");
    const [sx, sy] = drawingPoints[0];
    const panelWidth = (1 + Math.max(...points.map(([x]) => x)) - leftmost) * cell;
    const panelHeight = 24 + (1 + Math.max(...points.map(([, y]) => y)) - topmost) * cell;
    const group = `<g data-route="${route}" data-observations="${observations.join(",")}">${label(left + panelWidth / 2, 14, name)}
      ${cells}${path}<circle cx="${sx}" cy="${sy}" r="2.5" fill="#222"/>${marked}</g>`;
    return { group, panelWidth, panelHeight };
  }

  function dieFigure(initial, routes, observations = []) {
    const [u, , f, , r] = initial;
    const cell = routes.length === 1 ? 20 : 15;
    let left = 64;
    let height = 77;
    const panels = routes.map((route, index) => {
      const { group, panelWidth, panelHeight } = routePanel(route, left, routes.length > 1 ? routeNames[index] : "경로", cell, observations);
      left += panelWidth + 11;
      height = Math.max(height, panelHeight);
      return group;
    }).join("");
    const pathNames = routes.map((route, index) => {
      const moveNames = [...route].map(move => directionNames[move]).join(", ");
      return `${routes.length > 1 ? routeNames[index] : "경로"}는 ${moveNames}`;
    }).join("; ");
    return svg(left, height, `출발 주사위 윗면 ${u}, 앞면 ${f}, 오른쪽 면 ${r}. ${pathNames}`, cube(u, f, r) + panels,
      `data-visible-faces="${u},${f},${r}"`);
  }

  function missingFaces(initial) {
    return [1, 2, 3, 4, 5, 6].filter(n => ![initial[0], initial[2], initial[4]].includes(n));
  }

  function permutations(values) {
    return values.flatMap(d => values.filter(b => b !== d).map(b => [d, b, values.find(l => l !== d && l !== b)]));
  }

  function sumPuzzle(initial, a, b) {
    const routes = [a, b];
    const [u, d, f, back, r, l] = initial;
    const totals = routes.map(route => sum(tops(initial, route)));
    const remaining = missingFaces(initial);
    const firstFits = permutations(remaining).filter(([p, q, s]) => sum(tops([u, p, f, q, r, s], a)) === totals[0]);
    const expressions = routes.map(route => tops([u, "㉠", f, "㉡", r, "㉢"], route).join(" + "));
    const firstOptions = firstFits.map(numbers => `(${numbers.join(", ")})`).join(", ");
    return item(
      `각 면에 1부터 6까지의 수가 하나씩 적힌 같은 주사위를 검은 점에서 시작해 A, B 경로로 각각 굴립니다. 격자의 아래쪽이 앞쪽입니다. 출발 칸을 빼고 각 이동 직후 윗면의 수를 더하면 A는 ${totals[0]}, B는 ${totals[1]}입니다. 출발할 때 바닥면의 수는 얼마입니까?`,
      dieFigure(initial, routes), String(d), [
        `출발할 때 바닥면을 ㉠, 뒷면을 ㉡, 왼쪽 면을 ㉢이라 하면 이 세 면에는 ${remaining.join(", ")}이 하나씩 들어갑니다.`,
        `이동 뒤 윗면의 합은 A가 ${expressions[0]} = ${totals[0]}, B가 ${expressions[1]} = ${totals[1]}입니다.`,
        `(㉠, ㉡, ㉢)에 들어갈 수의 배열 중 A의 합을 만족하는 것은 ${firstOptions}입니다. B의 합도 만족하는 것은 (${d}, ${back}, ${l})이므로 바닥면은 ${d}입니다.`
      ]
    );
  }

  add("u5-practice-62-two-route-sums-similar", sumPuzzle,
    [[[2, 1, 6, 3, 4, 5], "RR", "FR"], [[4, 1, 6, 2, 3, 5], "RF", "FFF"],
      [[6, 3, 2, 1, 5, 4], "RFFF", "FF"], [[5, 4, 1, 2, 6, 3], "RFF", "RR"]],
    [[[3, 1, 4, 6, 5, 2], "BLLFFFF", "FLBLFLF"], [[5, 2, 4, 1, 6, 3], "BLLLBRB", "FFRBBRR"],
      [[4, 3, 5, 2, 1, 6], "BRFRRF", "FRBBRR"], [[1, 3, 5, 6, 2, 4], "BLBLLFR", "LLBBBR"]]);

  function opposite(initial, route, first, second) {
    const [u, , f, back, r] = initial;
    const values = tops(initial, route);
    const faces = tops(faceNames, route);
    return item(
      `각 면에 1부터 6까지의 수가 하나씩 적힌 주사위를 검은 점에서 시작해 화살표를 따라 굴립니다. 격자의 아래쪽이 앞쪽입니다. ①에서 윗면의 수는 ${values[first - 1]}, ②에서는 ${values[second - 1]}입니다. 출발할 때 앞면과 마주 보는 면의 수는 얼마입니까?`,
      dieFigure(initial, [route], [first, second]), String(back), [
        `주사위를 굴릴 때 이동하는 쪽의 면이 바닥면이 되고, 그 면의 맞은편에 있던 면이 윗면이 됩니다.`,
        `출발할 때의 면 이름으로 윗면을 따라가면 차례로 ${faces.join(" → ")}입니다.`,
        `①은 출발할 때 ${faces[first - 1]}이므로 ${values[first - 1]}, ②는 ${faces[second - 1]}이므로 ${values[second - 1]}입니다. 출발 그림의 ${[u, f, r].join(", ")}와 두 수를 빼면 뒷면의 수는 ${back}입니다.`
      ]
    );
  }

  add("u5-practice-62-opposite-similar", opposite,
    [[[1, 3, 2, 4, 5, 6], "RR", 1, 2], [[6, 1, 2, 4, 3, 5], "FFR", 2, 3],
      [[2, 6, 5, 1, 4, 3], "FRFR", 2, 3], [[3, 1, 6, 2, 4, 5], "RRFR", 1, 2]],
    [[[5, 2, 4, 1, 6, 3], "RFFLFF", 1, 6], [[4, 3, 5, 2, 1, 6], "RFLLFLFR", 1, 6],
      [[2, 1, 6, 3, 4, 5], "RRFFLBL", 5, 7], [[1, 3, 5, 6, 2, 4], "BRFRRF", 2, 5]]);

  function standardDie([u, f, r]) {
    return [u, 7 - u, f, 7 - f, r, 7 - r];
  }

  const standardRule = "각 면에 1부터 6까지가 하나씩 적혀 있고, 마주 보는 두 면의 수의 합은 7입니다.";
  const directionsRule = "격자의 아래쪽이 주사위의 앞쪽입니다.";

  function startInfo([u, d, f, back, r, l]) {
    return `출발할 때 윗면이 ${u}, 앞면이 ${f}, 오른쪽 면이 ${r}이므로 바닥면은 ${d}, 뒷면은 ${back}, 왼쪽 면은 ${l}입니다.`;
  }

  function pathBottoms(visible, a, b, c) {
    const initial = standardDie(visible);
    const routes = [a, b, c];
    const traces = routes.map(route => roll(initial, route).map(faces => faces[1]));
    const last = traces.map(values => values.at(-1));
    return item(
      `같은 주사위 세 개를 그림과 같이 놓고 검은 점에서 각각 A, B, C 경로로 굴립니다. ${standardRule} ${directionsRule} 세 경로의 마지막 칸에서 바닥면에 나온 수의 합은 얼마입니까?`,
      dieFigure(initial, routes), String(sum(last)), [
        startInfo(initial),
        `한 칸씩 굴릴 때 이동하는 쪽의 면이 바닥으로 갑니다. A의 바닥면 수는 ${traces[0].join(" → ")}, B는 ${traces[1].join(" → ")}, C는 ${traces[2].join(" → ")}입니다.`,
        `마지막 칸의 수를 더하면 ${last.join(" + ")} = ${sum(last)}입니다.`
      ]
    );
  }

  add("u5-practice-62-paths-similar", pathBottoms,
    [[[1, 2, 3], "RF", "FR", "RR"], [[6, 3, 2], "RR", "FF", "FRR"],
      [[3, 1, 5], "RF", "RFF", "RFR"], [[4, 6, 5], "FR", "RRF", "FFF"]],
    [[[5, 1, 4], "RFFLFF", "RRFLFR", "BRFRRF"], [[6, 5, 4], "BBRFRF", "RFFLLBR", "LLFRRFR"],
      [[4, 1, 2], "FLLFFR", "RFLLFLFR", "RFRRFFR"], [[2, 3, 1], "FRBBRR", "RRFFLBL", "BLLLBRB"]]);

  function firstTops(visible, route, count) {
    const initial = standardDie(visible);
    const values = tops(initial, route).slice(0, count);
    return item(
      `주사위를 검은 점에서 시작해 그림의 화살표를 따라 굴립니다. ${standardRule} ${directionsRule} 출발 칸은 빼고, 처음 ${count}칸에서 윗면에 나온 수를 모두 더하면 얼마입니까?`,
      dieFigure(initial, [route]), String(sum(values)), [
        startInfo(initial),
        `이동하는 쪽과 마주 보는 면이 윗면이 됩니다. 움직인 뒤 처음 ${count}칸의 윗면은 차례로 ${values.join(", ")}입니다.`,
        `${values.join(" + ")} = ${sum(values)}입니다.`
      ]
    );
  }

  add("u5-practice-62-top-similar", firstTops,
    [[[1, 2, 3], "RFF", 3], [[6, 3, 2], "FRRR", 3], [[4, 6, 5], "RRFR", 4], [[3, 1, 5], "FFRF", 4]],
    [[[5, 1, 4], "RFRRFFR", 6], [[6, 5, 4], "RFLLFLFR", 7],
      [[4, 1, 2], "LLFRRFR", 7], [[2, 3, 1], "RRFFLBL", 6]]);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 초등 심화 5-2 직육면체. 네 문항씩의 고정 난이도 변형.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS ||= {};
  const times = (length, build) => Array.from({ length }, (_, i) => build(i));
  const circled = ["①", "②", "③", "④"];

  function register(suffix, build) {
    pools[`5-2-u5-${suffix}`] = { easy: times(4, i => build(i, false)), hard: times(4, i => build(i, true)) };
  }

  function item(text, diagram, answer, steps, choices = "", answerDiagram = "") {
    return {
      prompt: `<div data-four-up-balanced><p>${text}</p>${diagram}${choices}</div>`,
      answer,
      solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>${answerDiagram}`
    };
  }

  const fmt = number => Number(number.toFixed(3));
  const point = p => p.map(fmt).join(",");
  const coord = p => p.join(",");
  const add = (a, b) => a.map((value, i) => value + b[i]);
  const mul = (a, scale) => a.map(value => value * scale);
  const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
  const cross = ([x, y, z], [a, b, c]) => [y * c - z * b, z * a - x * c, x * b - y * a];
  const vectors = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [-1, 0, 0], [0, -1, 0], [0, 0, -1]];
  const rotations = vectors.flatMap(x => vectors.filter(y => dot(x, y) === 0).map(y => [x, y, cross(x, y)]));
  const turn = (p, rotation) => p.map((_, i) => rotation.reduce((s, row, j) => s + row[i] * p[j], 0));

  function svg(width, height, label, body) {
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="display:block;width:min(100%,420px);height:auto;margin:0.4em auto"><g stroke="#222" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.1">${body}</g></svg>`;
  }

  const text = (x, y, value, size = 12) => `<text x="${fmt(x)}" y="${fmt(y)}" text-anchor="middle" dominant-baseline="central" font-size="${size}" fill="#222" stroke="none">${value}</text>`;
  const rect = (x, y, w, h, fill = "#fff") => `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" fill="${fill}"/>`;
  const poly = (points, fill) => `<polygon points="${points.map(point).join(" ")}" fill="${fill}"/>`;
  const line = (a, b, style = "") => `<path d="M${point(a)}L${point(b)}" fill="none" ${style}/>`;

  function dimensionX(x, y, width, label, low = false) {
    const offset = low ? 1 : -1;
    return line([x, y], [x + width, y], 'stroke-width=".7"')
      + line([x, y - 3], [x, y + 3], 'stroke-width=".7"')
      + line([x + width, y - 3], [x + width, y + 3], 'stroke-width=".7"')
      + text(x + width / 2, y + offset * 8, label, 10);
  }

  function dimensionY(x, y, height, label) {
    return line([x, y], [x, y + height], 'stroke-width=".7"')
      + line([x - 3, y], [x + 3, y], 'stroke-width=".7"')
      + line([x - 3, y + height], [x + 3, y + height], 'stroke-width=".7"')
      + text(x - 16, y + height / 2, label, 10);
  }

  function paperLengths(a, b, h, hard) {
    const depth = hard ? b : a;
    return { width: 2 * (a + b), height: h + 2 * depth, depth };
  }

  function paperDiagram(a, b, h, hard) {
    const { width, height, depth } = paperLengths(a, b, h, hard);
    const scale = Math.min(232 / width, 90 / height);
    const left = 53, base = 30 + depth * scale, stripHeight = h * scale;
    const sizes = [a, b, a, b], starts = [0, a, a + b, 2 * a + b];
    const cap = hard ? [2, 0] : [3, 1];
    let body = starts.map((x, index) => rect(left + x * scale, base, sizes[index] * scale, stripHeight)).join("");
    body += rect(left + starts[cap[0]] * scale, base - depth * scale, sizes[cap[0]] * scale, depth * scale, "#eee");
    body += rect(left + starts[cap[1]] * scale, base + stripHeight, sizes[cap[1]] * scale, depth * scale, "#eee");
    body += dimensionY(left - 7, base, stripHeight, hard ? `${10 * h} mm` : `${h} cm`);
    if (hard) {
      body += dimensionX(left, base - 11, (a + b) * scale, `${10 * (a + b)} mm`);
      body += dimensionX(left + starts[2] * scale, base + stripHeight + 11, a * scale, `${a} cm`, true);
    } else {
      body += dimensionX(left, base - 11, a * scale, `${a} cm`);
      body += dimensionX(left + starts[2] * scale, base + stripHeight + 11, a * scale, `${a} cm`, true);
      body += dimensionX(left + starts[3] * scale, base + stripHeight + 11, b * scale, `${b} cm`, true);
    }
    return svg(303, fmt(30 + height * scale + 20), hard
      ? `직육면체 전개도. 왼쪽 두 옆면 가로 길이 합 ${10 * (a + b)} mm, 셋째 옆면 가로 ${a} cm, 옆면 높이 ${10 * h} mm.`
      : `직육면체 전개도. 나란한 옆면의 가로 길이는 ${a} cm와 ${b} cm가 번갈아 나오고 높이는 ${h} cm입니다.`, body);
  }

  function dimensionSteps(a, b, h, hard) {
    return hard
      ? `붙어 있는 두 옆면의 가로 길이 합은 ${10 * (a + b)} mm, 즉 ${a + b} cm이고 그중 한 길이는 ${a} cm입니다. 나머지는 ${a + b}−${a}=${b}(cm)입니다. 높이 ${10 * h} mm는 ${h} cm입니다.`
      : `서로 마주 보는 직사각형은 크기가 같으므로, 직육면체의 가로·세로·높이는 각각 ${a} cm, ${b} cm, ${h} cm입니다.`;
  }

  function leftover(i, hard) {
    const a = 3 + i + (hard ? 4 : 0), b = 5 + i * 2, h = 4 + i + (hard ? 3 : 0);
    const net = paperLengths(a, b, h, hard);
    const width = net.width + 2 + i, height = net.height + 3 + i;
    const paperArea = width * height;
    const netArea = 2 * (a * b + b * h + a * h);
    const dimensions = hard ? `가로 ${width * 10} mm, 세로 ${height} cm` : `가로 ${width} cm, 세로 ${height} cm`;
    return item(`${dimensions}인 도화지에서 그림의 직육면체 전개도를 오려 냈습니다. 자르는 선의 두께를 무시할 때, 남은 도화지의 넓이는 몇 cm²인가요?`,
      paperDiagram(a, b, h, hard), String(paperArea - netArea), [
        dimensionSteps(a, b, h, hard),
        `전개도에는 ${a}×${b}, ${b}×${h}, ${a}×${h} 크기의 면이 두 장씩 있습니다. 넓이의 합은 2×(${a * b}+${b * h}+${a * h})=${netArea}(cm²)입니다.`,
        `도화지는 ${width} cm와 ${height} cm이므로 넓이는 ${paperArea} cm²이고, 오리고 남은 넓이는 ${paperArea}−${netArea}=${paperArea - netArea}(cm²)입니다.`
      ]);
  }
  register("e2-paper-leftover-practice", leftover);

  function smallestPaper(i, hard) {
    const a = 4 + 2 * i, b = (hard ? 8 : 6) + i, h = 3 + i + (hard ? 2 : 0);
    const { width, height, depth } = paperLengths(a, b, h, hard);
    const answer = 2 * (width + height);
    return item("그림의 직육면체 전개도를 직사각형 도화지에 그립니다. 전개도의 가로와 세로를 도화지의 가로와 세로에 각각 나란하게 놓을 때, 전개도가 들어가는 가장 작은 도화지의 둘레는 몇 cm인가요?",
      paperDiagram(a, b, h, hard), String(answer), [
        dimensionSteps(a, b, h, hard),
        `전개도의 가장 왼쪽부터 오른쪽까지는 ${a}+${b}+${a}+${b}=${width}(cm)입니다. 위아래에 붙은 면을 포함한 높이는 ${depth}+${h}+${depth}=${height}(cm)입니다.`,
        `이 길이보다 짧은 변이 있는 도화지에는 전개도가 들어가지 않습니다. 필요한 도화지의 둘레는 2×(${width}+${height})=${answer}(cm)입니다.`
      ]);
  }
  register("e2-smallest-paper-similar", smallestPaper);

  const shapes = [
    [[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]],
    [[0,0],[0,1],[1,1],[2,1],[3,1],[2,2]],
    [[1,0],[0,1],[1,1],[2,1],[3,1],[2,2]],
    [[2,0],[0,1],[1,1],[2,1],[3,1],[3,2]],
    [[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],
    [[0,0],[0,1],[1,1],[2,1],[2,2],[3,2]],
    [[2,0],[3,0],[0,1],[1,1],[2,1],[0,2]],
    [[0,1],[1,1],[2,1],[2,0],[3,0],[1,2]]
  ];
  const moves = [
    [1, 0, (u, v, n) => [mul(n, -1), v, u]],
    [-1, 0, (u, v, n) => [n, v, mul(u, -1)]],
    [0, 1, (u, v, n) => [u, mul(n, -1), v]],
    [0, -1, (u, v, n) => [u, n, mul(v, -1)]]
  ];

  function fold(cells) {
    const first = { cell: cells[0], basis: [[1, 0, 0], [0, -1, 0], [0, 0, 1]] };
    const faces = [first];
    for (const { cell, basis } of faces) {
      for (const [dx, dy, rotate] of moves) {
        const adjacent = add(cell, [dx, dy]);
        if (!cells.some(c => coord(c) === coord(adjacent)) || faces.some(f => coord(f.cell) === coord(adjacent))) continue;
        faces.push({ cell: adjacent, basis: rotate(...basis) });
      }
    }
    if (faces.length !== 6 || new Set(faces.map(f => coord(f.basis[2]))).size !== 6) throw Error("Invalid cube net");
    return cells.map(c => faces.find(f => coord(f.cell) === coord(c)).basis);
  }

  function oppositePairs(cells) {
    const basis = fold(cells), pairs = [];
    for (let i = 0; i < 6; i++) {
      const j = basis.findIndex(face => dot(face[2], basis[i][2]) === -1);
      if (i < j) pairs.push([i, j]);
    }
    return pairs;
  }

  function grid(cells, values, options = {}) {
    const { highlight = [], step = 29, origin = [12, 15], drawMarks } = options;
    const [ox, oy] = origin;
    return cells.map(([x, y], i) => {
      const [left, top] = [ox + x * step, oy + y * step];
      return rect(left, top, step, step, highlight.includes(i) ? "#ddd" : "#fff")
        + (values[i] === "" ? "" : text(left + step / 2, top + step / 2, values[i], 13))
        + (drawMarks ? drawMarks(left + step / 2, top + step / 2, i) : "");
    }).join("");
  }

  function netSvg(cells, labels, description, highlight = []) {
    const width = 24 + (1 + Math.max(...cells.map(c => c[0]))) * 29;
    const height = 30 + (1 + Math.max(...cells.map(c => c[1]))) * 29;
    return svg(width, height, description, grid(cells, labels, { highlight }));
  }

  const vertexValues = [
    [2, 4, 7, 8, 5, 9], [6, 4, 8, 3, 7, 2], [4, 9, 7, 2, 6, 5], [6, 2, 9, 7, 3, 5],
    [7, 4, 8, 3, 9, 5], [5, 6, 2, 8, 3, 7], [6, 8, 2, 4, 5, 9], [9, 2, 5, 7, 8, 3]
  ];
  function vertex(i, hard) {
    const row = i + (hard ? 4 : 0);
    const cells = shapes[row], values = vertexValues[row];
    const pairs = oppositePairs(cells);
    const possible = [];
    for (let f = 0; f < 6; f++) for (let j = f + 1; j < 6; j++) for (let k = j + 1; k < 6; k++) {
      const choice = [f, j, k];
      if (!pairs.some(pair => pair.every(side => choice.includes(side)))) possible.push(choice);
    }
    const opposed = pairs[(i + (hard ? 1 : 0)) % 3];
    const impossible = [...opposed, times(6, n => n).find(f => !opposed.includes(f) && f >= i)];
    const options = [possible[i], possible[(i + 2) % possible.length], possible[(i + 5) % possible.length]];
    const result = (i * 3 + (hard ? 1 : 0)) % 4;
    options.splice(result, 0, impossible);
    const choices = `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:.15em .6em">${options.map((option, index) => `<span style="white-space:nowrap">${circled[index]} ${option.map(f => values[f]).join(", ")}</span>`).join("")}</div>`;
    return item("전개도를 접었을 때 한 꼭짓점에서 함께 만날 수 없는 세 면에 적힌 수를 고르세요.",
      netSvg(cells, values, "수가 적힌 정육면체의 전개도"), circled[result], [
        `접었을 때 마주 보는 면의 수를 짝지으면 ${pairs.map(([a, b]) => `${values[a]}와 ${values[b]}`).join(", ")}입니다.`,
        `한 꼭짓점에서는 서로 마주 보는 두 면이 만나지 않습니다. ${circled[result]}에는 마주 보는 ${values[opposed[0]]}의 면과 ${values[opposed[1]]}의 면이 함께 있으므로 이 보기가 정답입니다.`
      ], choices, netSvg(cells, values, "고른 보기에서 마주 보게 되는 두 면", opposed));
  }
  register("e3-vertex-impossible-similar", vertex);

  function oppositeProduct(i, hard) {
    const row = (i + 1) % 4 + (hard ? 4 : 0);
    const cells = shapes[row];
    const values = vertexValues[row].map(value => hard ? value * 2 + 1 : value + 1);
    const pairs = oppositePairs(cells);
    const unknown = (i + 3) % 6;
    const sum = values.reduce((a, b) => a + b);
    const given = values.map((value, j) => hard && unknown === j ? "□" : value);
    const products = pairs.map(([a, b]) => values[a] * values[b]);
    const answer = Math.max(...products);
    return item(`전개도를 접어 정육면체를 만듭니다.${hard ? ` 여섯 면에 적힌 수의 합은 ${sum}입니다.` : ""} 마주 보는 두 면의 수를 짝마다 곱할 때, 가장 큰 곱은 얼마인가요?`,
      netSvg(cells, given, "수가 적힌 정육면체의 전개도"), String(answer), [
        ...(hard ? [`보이는 수 다섯 개를 더하면 ${sum - values[unknown]}입니다. 따라서 □에는 ${sum}−${sum - values[unknown]}=${values[unknown]}이 들어갑니다.`] : []),
        `이웃한 면을 직각으로 접어 나가면 마주 보는 면의 곱은 ${pairs.map(([a,b], index) => `${values[a]}×${values[b]}=${products[index]}`).join(", ")}입니다.`,
        `이를 비교하면 가장 큰 것은 ${answer}입니다.`
      ], "", netSvg(cells, values, "가장 큰 곱을 이루는 마주 보는 두 면", pairs[products.indexOf(answer)]));
  }
  register("e3-opposite-products-similar", oppositeProduct);

  function pairedNets(first, second, values, entries, target = -1) {
    return svg(278, 130, "같은 정육면체의 서로 다른 전개도 두 개", [
      grid(first, values, { origin: [13, 12], step: 28 }),
      grid(second, entries, { origin: [153, 12], step: 28, highlight: [target] }),
      text(69, 112, "그림 1", 12),
      text(209, 112, "그림 2", 12)
    ].join(""));
  }

  function twoNets(i, hard) {
    const first = shapes[i + (hard ? 4 : 0)], second = shapes[(i + (hard ? 1 : 2)) % 4];
    const firstFaces = fold(first), secondFaces = fold(second);
    const values = vertexValues[i + (hard ? 4 : 0)];
    const rotation = rotations[(i * 5 + 3) % 24];
    const entries = secondFaces.map(face => values[firstFaces.findIndex(firstFace => dot(turn(firstFace[2], rotation), face[2]) === 1)]);
    const anchor = i;
    const other = secondFaces.findIndex((face, index) => index >= i && dot(secondFaces[anchor][2], face[2]) === 0);
    const target = secondFaces.findIndex(face => hard
      ? dot(secondFaces[anchor][2], face[2]) === 0 && dot(secondFaces[other][2], face[2]) === 0
      : dot(secondFaces[anchor][2], face[2]) === -1);
    const shown = entries.map((value, index) => index === target ? "ㄴ" : index === anchor || index === other ? value : "");
    const answer = entries[target];
    return item("두 그림은 같은 정육면체의 전개도입니다. 그림 2의 ㄴ에 알맞은 수를 쓰세요.",
      pairedNets(first, second, values, shown), String(answer), hard ? [
        `그림 2의 ${entries[anchor]} 면과 ${entries[other]} 면은 접으면 한 모서리에서 만납니다. 그림 1에서도 두 수가 적힌 면을 찾아 같은 모서리 쪽으로 접습니다.`,
        `두 면을 각각 맞춘 상태에서 공통 모서리의 양 끝에 붙는 두 면을 구별합니다. 두 입체의 방향을 돌려 맞추면 ㄴ 자리와 겹치는 수는 ${answer}입니다.`
      ] : [
        `그림 2를 접으면 ㄴ은 ${entries[anchor]}이 적힌 면과 서로 마주 봅니다.`,
        `그림 1에서 ${entries[anchor]}과 마주 보는 면은 ${answer}이 적힌 면입니다. 따라서 ㄴ에 들어갈 수는 ${answer}입니다.`
      ], "", pairedNets(first, second, values, entries, target));
  }
  register("practice-41-blank-similar", twoNets);

  const topSide = [0, 0, 1], frontSide = [0, -1, 0], rightSide = [1, 0, 0];
  const cubeCorners = [
    [[0,0,1],[1,0,1],[1,1,1],[0,1,1]],
    [[0,0,1],[1,0,1],[1,0,0],[0,0,0]],
    [[1,0,1],[1,1,1],[1,1,0],[1,0,0]]
  ];
  const cubeCenters = [[.5,.5,1],[.5,0,.5],[1,.5,.5]];
  const cubeFills = ["#fff", "#eee", "#ddd"];

  function cube(x0, y0, scale, decorate, highlight = -1) {
    const project = ([x, y, z]) => [(45 * x + 23 * y) * scale, (-15 * y - 42 * z) * scale];
    const plot = position => add([x0, y0], project(position));
    return cubeCorners.map((corners, index) => poly(corners.map(plot), highlight === index ? "#bbb" : cubeFills[index])).join("")
      + decorate(plot, project);
  }

  const localArrows = [[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[1,0],[0,1],[-1,0]];
  const faceNames = ["가","나","다","라","마","바"];
  const vertexNames = ["ㄱ","ㄴ","ㄷ","ㄹ"];

  function drawArrow(center, delta, length) {
    const step = mul(delta, length / Math.hypot(...delta));
    const start = add(center, mul(step, -.5)), end = add(center, mul(step, .5));
    const hook = add(end, mul(step, -.28));
    const wing = mul([-step[1], step[0]], .18);
    return line(start, end, 'stroke-width="1.35"')
      + `<path d="M${point(add(hook, wing))}L${point(end)}L${point(add(hook, mul(wing, -1)))}" fill="none" stroke-width="1.35"/>`;
  }

  function visibleArrows(axes, arrows, rotation) {
    const faces = axes.map(([u, v, n], index) => {
      const [dx, dy] = arrows[index];
      return { normal: turn(n, rotation), vector: turn(add(mul(u, dx), mul(v, dy)), rotation), index };
    });
    return [topSide, frontSide, rightSide].map(axis => faces.find(face => dot(face.normal, axis) === 1));
  }

  function arrowSetup(cells, i, hard) {
    const axes = fold(cells);
    const [depth, height] = localArrows[hard ? [1, 3, 0, 2][i] : i];
    let state = (hard ? 180 : 45) + i * 31;
    for (let pass = 0; pass < 120; pass++) {
      const arrows = times(6, face => {
        state = (state * 1664525 + 1013904223) >>> 0;
        return localArrows[(state >>> 16) % 4 + (!hard && face === (pass + i) % 6 ? 4 : 0)];
      });
      const views = rotations.map(rotation => visibleArrows(axes, arrows, rotation));
      const signature = view => view.slice(0, 2).map(face => coord(face.vector)).join(";");
      const selected = views.find(view => view[2].vector[1] === depth && view[2].vector[2] === height
        && (hard || view[0].vector.filter(Boolean).length === 1)
        && views.filter(other => signature(other) === signature(view)).length === 1);
      if (selected) return { arrows, view: selected };
    }
    throw Error("No unique cube orientation for arrow case");
  }

  function renderArrowProblem(cells, arrows, view, solution) {
    const first = grid(cells, times(6, () => ""), {
      origin: [11, 15], step: 26, highlight: solution ? [view[2].index] : [],
      drawMarks: (x, y, index) => drawArrow([x + 1, y + 1], arrows[index], 13)
        + text(x - 8, y - 8, faceNames[index], 8)
    });
    const second = cube(155, 96, 1.15, (plot, project) => {
      const arrowsShown = solution ? view : view.slice(0, 2);
      const marks = arrowsShown.map((face, index) => drawArrow(plot(cubeCenters[index]), project(face.vector),
        face.vector[0] === 0 && face.vector[2] === 0 ? 12 : 25)).join("");
      const offsets = [[-4,-8],[8,-6],[8,6],[-2,9]];
      return marks + cubeCorners[2].map((vertex, j) => {
        const [x, y] = add(plot(vertex), offsets[j]);
        return text(x, y, vertexNames[j], 10);
      }).join("");
    }, solution ? 2 : -1);
    return svg(260, 111, solution ? "오른쪽 면의 화살표를 표시한 정육면체" : "왼쪽은 화살표를 그린 전개도, 오른쪽은 윗면과 앞면의 화살표만 그린 정육면체", first + second);
  }

  function foldingArrow(i, hard) {
    const cells = shapes[(i + 1) % 4 + (hard ? 4 : 0)];
    const { arrows, view } = arrowSetup(cells, i, hard);
    const [, y, z] = view[2].vector;
    const destination = cubeCorners[2].findIndex(([, depth, height]) => depth === (y + 1) / 2 && height === (z + 1) / 2);
    const answer = `${vertexNames[(destination + 2) % 4]}→${vertexNames[destination]}`;
    const problem = item("화살표가 바깥쪽에 오도록 왼쪽 전개도를 접었습니다. 오른쪽 그림의 윗면과 앞면의 화살표를 보고, 오른쪽 면의 화살표 방향을 ㄱ, ㄴ, ㄷ, ㄹ로 나타내세요.",
      renderArrowProblem(cells, arrows, view, false), answer, [
        `윗면과 앞면은 모서리 하나를 함께 씁니다. 접었을 때 두 화살표가 그림과 같은 방향이 되려면 윗면은 ${faceNames[view[0].index]}, 앞면은 ${faceNames[view[1].index]} 면입니다.`,
        `두 면을 그 위치에 놓고 나머지를 접으면 ${faceNames[view[2].index]} 면이 오른쪽에 옵니다. 이 면에 그려진 대각선 화살표를 옮기면 ${answer} 방향입니다.`
      ]);
    return { ...problem, answerVisual: renderArrowProblem(cells, arrows, view, true), answerVisualRequired: true,
      answerVisualStatus: "verified-reconstruction" };
  }
  register("check113-q43-arrow-synthetic", foldingArrow);


  const easyDice = [[2,4,1,5,6,3],[5,3,6,2,1,4],[4,2,3,1,5,6],[1,6,4,3,2,5]];
  const hardDice = [[6,2,5,4,1,3],[6,3,5,4,2,1],[5,4,3,1,6,2],[5,6,3,1,4,2]];
  const dieMoves = {
    "뒤쪽": ([u,d,f,b,r,l]) => [f,b,d,u,r,l],
    "오른쪽": ([u,d,f,b,r,l]) => [l,r,f,b,u,d]
  };
  const visibleSum = die => die[0] + die[2] + die[4];

  function rolledDice(diagrams, captions) {
    const scale = .72;
    const body = diagrams.map((die, i) => {
      const x = 11 + i * 72;
      return cube(x, 56, scale, plot => cubeCenters.map((center, j) => {
        const [px, py] = plot(center);
        const value = die[j * 2];
        return value ? text(px, py, value, 11) : "";
      }).join("")) + text(x + 23, 72, captions[i], 10);
    }).join("");
    return svg(diagrams.length * 72 + 5, 83, `정육면체를 굴린 순서. ${captions.join(", ")}`, body);
  }

  function viewsSum(i, hard) {
    const first = (hard ? hardDice : easyDice)[i];
    const [top, bottom, front, back, right, left] = first;
    const moves = hard ? ["오른쪽", "뒤쪽", "오른쪽"] : ["뒤쪽", "오른쪽"];
    const states = [first];
    for (const move of moves) states.push(dieMoves[move](states.at(-1)));
    const sums = states.map(visibleSum);
    const playerView = states.map((_, index) => index === 0
      ? ["", "", hard ? "" : front, "", right, ""]
      : ["", "", "", "", "", ""]);
    const picture = rolledDice(playerView, ["처음", ...moves]);
    const answerPicture = rolledDice(states, ["처음", ...moves]);
    if (!hard) return item(
      `면마다 1부터 6까지의 수가 하나씩 적힌 정육면체를 뒤쪽으로 한 번 굴리고, 그 자리에서 오른쪽으로 한 번 굴렸습니다. 윗면·앞면·오른쪽 면의 수의 합은 처음부터 차례로 ${sums.join(", ")}입니다. 처음 바닥면의 수를 구하세요.`,
      picture, String(bottom), [
        `처음 앞면은 ${front}, 오른쪽 면은 ${right}입니다. 한 번 뒤쪽으로 굴리면 처음 앞면은 윗면으로, 처음 바닥면은 앞면으로 가고 오른쪽 면은 그대로입니다.`,
        `이때 보이는 세 면의 합은 ${sums[1]}이므로, 처음 바닥면은 ${sums[1]}−${front}−${right}=${bottom}입니다.`
      ], "", answerPicture);
    const candidates = [1,2,3,4,5,6].filter(num => num !== right && num !== left);
    return item(
      `면마다 1부터 6까지의 수가 하나씩 적힌 정육면체를 오른쪽, 뒤쪽, 오른쪽으로 차례로 한 번씩 굴렸습니다. 윗면·앞면·오른쪽 면의 수의 합은 처음 ${sums[0]}, 첫 번째로 굴린 뒤 ${sums[1]}, 세 번째로 굴린 뒤 ${sums[3]}입니다. 처음 바닥면의 수를 구하세요.`,
      picture, String(bottom), [
        `처음과 첫 번째에 공통으로 보이는 것은 처음 윗면과 앞면입니다. 오른쪽 면 ${right} 대신 왼쪽 면이 보이므로 처음 왼쪽 면은 ${sums[1]}−${sums[0]}+${right}=${left}입니다.`,
        `세 번째로 굴린 뒤에는 처음 바닥면이 윗면으로, 오른쪽 면이 앞면으로, 앞면이 오른쪽 면으로 갑니다. 따라서 처음 앞면을 정하면 처음 윗면은 ${sums[0]}−${right}−(앞면), 바닥면은 ${sums[3]}−${right}−(앞면)입니다.`,
        `처음 앞면에 ${candidates.join(", ")}을 차례로 넣어 보면, 윗면과 바닥면이 1부터 6 사이의 수이고 각 면의 수가 겹치지 않는 경우는 앞면이 ${front}일 때입니다. 이때 윗면은 ${top}, 뒷면은 ${back}, 바닥면은 ${bottom}입니다.`
      ], "", answerPicture);
  }
  register("practice-54-view-sums-similar", viewsSum);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS ||= {};
  const symbols = ["㉠", "㉡", "㉢", "㉣", "㉤"];

  function add(id, build, easy, hard) {
    pools[id] = { easy: [build(easy, false)], hard: [build(hard, true)] };
  }

  function item(text, figure, answer, steps, answerVisual = "") {
    return {
      prompt: `<div data-four-up-balanced><p>${text}</p>${figure}</div>`,
      answer,
      solution: steps.map(step => `<p>${step}</p>`).join(""),
      ...(answerVisual ? {answerVisual, answerVisualStatus: "verified-reconstruction"} : {})
    };
  }

  const xy = values => values.map(v => Number(v.toFixed(2))).join(",");
  const path = points => points.map((p,i) => `${i ? "L" : "M"}${xy(p)}`).join(" ");
  const line = (a,b, extra = "") => `<path d="${path([a,b])}" fill="none" ${extra}/>`;
  const poly = (points, extra = "") => `<path d="${path(points)} Z" ${extra}/>`;
  const text = (x,y,value,anchor = "middle") =>
    `<text x="${Number(x.toFixed(2))}" y="${Number(y.toFixed(2))}" text-anchor="${anchor}" fill="#222" stroke="none">${value}</text>`;
  function diagram(w, h, label, svg) {
    return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;max-width:100%;height:auto;margin:4px auto"><g fill="none" stroke="#252525" stroke-width="1.3" font-size="13" font-family="inherit">${svg}</g></svg>`;
  }

  function partialProductFigure(rows, accessible) {
    const digitSpacing = 18;
    const xEnd = 156;
    const write = (string, y, offset = 0) => {
      const numbers = [...string.replace(".", "")];
      const firstX = xEnd - digitSpacing * (numbers.length - 1 + offset);
      let i = 0;
      return [...string].map(sign => sign === "." ? text(firstX + (i - 0.5) * digitSpacing, y, sign) :
        text(firstX + i++ * digitSpacing, y, sign)).join("");
    };
    return diagram(189,129,accessible,
      write(rows[0],20) + write(rows[1],39) + text(51,39,"×") + line([42,47],[175,47]) +
      write(rows[2],64) + write(rows[3],83,2) + line([42,91],[175,91]) + write(rows[4],111));
  }

  const decimal = (value, places) => {
    const digits = String(value).padStart(places + 1,"0");
    return `${digits.slice(0,-places)}.${digits.slice(-places)}`;
  };

  function missingDigits([number, tens, units, onesMask, shiftedMask, resultMask]) {
    const [a,b,c] = String(number).split("").map(Number);
    const d = tens;
    const digits = [a,b,c,d,0];
    const value = number * (100*d + units);
    const expression = ["㉠.㉡㉢", `㉣.㉤${units}`, onesMask, shiftedMask, resultMask];
    const match = (str, pattern, values) => str === [...pattern].map(ch => symbols.includes(ch) ? values[symbols.indexOf(ch)] : ch).join("");
    const possible = Array.from({length:900},(_,i)=>100+i).filter(n => {
      const ns = String(n).split("").map(Number);
      if (ns.includes(0) || new Set(ns).size !== ns.length) return false;
      return match(String(n*units),onesMask,ns);
    });
    const trailing = Number(onesMask.at(-1));
    const total = digits.reduce((sum,n)=>sum+n);
    const proof = partialProductFigure([decimal(number,2), decimal(100*d+units,2),
      String(number*units), String(number*d), decimal(value,4)], "기호를 모두 바꾼 세로셈");
    return item("세로셈이 성립할 때 ㉠, ㉡, ㉢, ㉣, ㉤을 구하고 다섯 수의 합을 구하세요. 같은 기호는 같은 숫자, 다른 기호는 서로 다른 숫자입니다.",
      partialProductFigure(expression,`${expression[0]} 곱하기 ${expression[1]}, 부분곱 ${onesMask}와 ${shiftedMask}, 전체 곱 ${resultMask}`),
      String(total), [
        "소수점을 빼고 세 자리 수의 곱셈으로 봅니다. 가운데 자리의 부분곱이 없으므로 ㉤=0입니다.",
        possible.length === 1 && /^\d+$/.test(onesMask)
          ? `첫 부분곱을 ${units}로 나누면 ${onesMask}÷${units}=${number}이므로 ㉠=${a}, ㉡=${b}, ㉢=${c}입니다.`
          : `${units}×㉢의 일의 자리는 ${trailing}입니다. 이 조건과 첫 부분곱의 나머지 자리, 서로 다른 숫자라는 조건을 함께 맞추면 ${possible.join(", ")}만 남습니다. 따라서 ㉠=${a}, ㉡=${b}, ㉢=${c}입니다.`,
        `둘째 부분곱은 ${number}×㉣입니다. ${number}×${d}=${number*d}로 둘째 부분곱과 전체 곱을 맞추면 ㉣=${d}입니다.`,
        `다섯 수의 합은 ${digits.join("+")}=<strong>${total}</strong>입니다.`
      ],proof);
  }

  add("5-2-u4-practice-54-original",missingDigits,
    [246,7,3,"738","17㉠㉠","17.㉠938"], [186,7,9,"㉠㉢74","㉠3㉤2","13.㉠㉡㉣4"]);
  add("5-2-u4-t2-10",missingDigits,
    [359,6,2,"718","21㉡4","21.6118"], [218,4,7,"15㉠6","㉢7㉠","㉢.㉢7㉠6"]);

  function flower([size], hard) {
    const firstPair = hard ? "다른" : "같은";
    const move = hard ? "한 잎을 뗐다면 두 잎을, 두 잎을 뗐다면 한 잎을" : "한 잎을 뗐다면 한 잎을, 두 잎을 뗐다면 두 잎을";
    const wording = `꽃잎 ${size}장이 원을 따라 달려 있습니다. 두 사람이 번갈아 한 장이나 두 장을 떼며, 두 장을 뗄 때는 처음부터 서로 이웃한 두 장을 뗍니다. 마지막 꽃잎을 떼는 사람이 이깁니다. 이기려면 첫 차례에 어떻게 해야 하는지 빈칸에 쓰세요.`;
    const fields = "<p>(&nbsp;&nbsp;&nbsp;) 하는 사람이 이기려면, (&nbsp;&nbsp;&nbsp;) 하는 사람이 뗀 자리의 (&nbsp;&nbsp;&nbsp;)쪽에서, (&nbsp;&nbsp;&nbsp;) 하는 사람과 (&nbsp;&nbsp;&nbsp;) 수만큼 뗍니다.</p><p>보기: 처음, 나중, 같은, 다른, 반대, 오른, 왼</p>";
    const detail = hard
      ? `처음과 둘째 차례에 합쳐서 3장을 떼므로 남은 ${(size-3)/2}장씩이 서로 떨어진 두 줄을 이룹니다.`
      : `서로 마주 보는 자리에서 같은 수만큼 떼면 남은 꽃잎이 서로 떨어진 두 줄로 나뉩니다. 한 장씩 뗐을 때는 ${(size-2)/2}장씩, 두 장씩 뗐을 때는 ${(size-4)/2}장씩 남습니다.`;
    return item(wording, fields, `나중, 처음, 반대, 처음, ${firstPair}`, [
      `나중 사람이 처음 사람이 한 첫 수의 반대쪽에서 응수합니다. 상대가 ${move} 뗍니다.`,
      detail,
      "그다음부터 상대가 어느 줄에서 꽃잎을 떼면 다른 줄의 같은 위치에서 같은 수를 뗍니다. 두 줄은 늘 똑같이 남고, 마지막 꽃잎은 나중 사람이 뗍니다."
    ]);
  }
  add("5-2-u3-e8-mission-6-original",flower,[10],[17]);

  function rotation([angle, interval], hard) {
    const tip = [186,151], foot = [71,151];
    const top = [foot[0], foot[1] - (tip[0] - foot[0])*Math.tan(angle*Math.PI/180)];
    const rotate = (p, degree) => {
      const a = degree*Math.PI/180, x = p[0]-tip[0], y = p[1]-tip[1];
      return [tip[0]+x*Math.cos(a)-y*Math.sin(a),tip[1]+x*Math.sin(a)+y*Math.cos(a)];
    };
    const stages = [angle, angle*2].map(value => [top,foot].map(p=>rotate(p,value)).concat([tip]));
    const plain = poly([top,foot,tip]) + stages.map(points=>poly(points,'stroke="#676767" stroke-dasharray="3 2"')).join("") +
      line([foot[0],foot[1]-8],[foot[0]+8,foot[1]-8]) + line([foot[0]+8,foot[1]-8],[foot[0]+8,foot[1]]) +
      text(top[0]-8,top[1]-3,"ㄱ") + text(foot[0]-7,foot[1]+12,"ㄴ") + text(tip[0]+10,tip[1]+10,"ㄷ") +
      text(top[0]+13,top[1]+18,`${90-angle}°`) + text((stages[0][1][0]+tip[0])/2-1, (stages[0][1][1]+tip[1])/2-18,"가") +
      text((stages[1][1][0]+tip[0])/2+7, (stages[1][1][1]+tip[1])/2-22,"나");
    const secs = 180*interval/angle;
    const amount = `${Math.floor(secs/60)}분 ${secs%60}초`;
    const time = hard ? `${interval}초` : "1분";
    const picture = diagram(213,174,"점 ㄷ을 중심으로 차례로 돌아간 직각삼각형",plain);
    const proof = diagram(213,174,"처음 밑변과 빗변의 사이각이 한 번에 회전한 각",plain +
      `<path d="M${xy([tip[0]-26,tip[1]])} A26 26 0 0 1 ${xy(rotate([tip[0]-26,tip[1]],angle))}" stroke="#555" fill="none"/>`+
      text(tip[0]-39,tip[1]-5,`${angle}°`));
    return item(`직각삼각형 ㄱㄴㄷ을 점 ㄷ을 중심으로 시계 방향으로 일정하게 돌립니다. ${time} 후 가, 다시 ${time} 후 나에 놓였습니다. 처음 삼각형과 점대칭 위치에 올 때까지 몇 분 몇 초가 걸리는지 구하세요.`,
      picture,amount,[
        `처음 삼각형의 빗변과 가의 밑변이 겹칩니다. 그 사이각은 180°−90°−${90-angle}°=${angle}°이므로 ${time}에 ${angle}°씩 돕니다.`,
        `점대칭 위치까지는 180°를 돌아야 합니다. 걸리는 시간은 180×${interval}÷${angle}=${secs}초, 즉 <strong>${amount}</strong>입니다.`
      ],proof);
  }
  add("5-2-u3-t8",rotation,[30,60],[24,50]);

  function symmetryArea([g,o,s], hard) {
    const transform = ([x,y])=>[26+16*x,20+16*y];
    const opposite = (point,center)=>point.map((v,i)=>2*center[i]-v);
    const n=opposite(g,o), d=opposite(g,s);
    const grid = Array.from({length:10},(_,i)=>i).map(i=>
      line(transform([i,0]),transform([i,9]),'stroke="#b0b0b0" stroke-width="0.6"')+
      line(transform([0,i]),transform([9,i]),'stroke="#b0b0b0" stroke-width="0.6"')).join("");
    const mark = (p,name,dx,dy) => {
      const [x,y] = transform(p);
      return `<circle cx="${x}" cy="${y}" r="2.5" fill="#252525"/>`+text(x+dx,y+dy,name);
    };
    const points = mark(g,"ㄱ",10,-5) + mark(o,"ㅇ",-10,-5) + mark(s,"ㅅ",10,-5);
    const picture=diagram(202,184,"모눈에 표시한 점 ㄱ, ㅇ, ㅅ",grid+points);
    const answerVisual=diagram(202,184,"모눈에 완성한 삼각형 ㄱㄴㄷ",grid+poly([g,n,d].map(transform),'fill="#dddddd"')+
        line(transform(n),transform(g),'stroke="#666" stroke-dasharray="3 2"')+
        line(transform(d),transform(g),'stroke="#666" stroke-dasharray="3 2"')+
        points+mark(n,"ㄴ",-10,-5)+mark(d,"ㄷ",10,12));
    const height = n[1]-g[1], width = d[0]-n[0];
    const outerWidth = g[0]-n[0], outerHeight = d[1]-g[1];
    const a = outerWidth*height/2, b = width*(d[1]-n[1])/2, c = (outerWidth-width)*outerHeight/2;
    const area = hard ? outerWidth*outerHeight-a-b-c : width*height/2;
    return item("점 ㄱ을 점 ㅇ에 대해 점대칭 이동한 점이 ㄴ이고, 점 ㄱ을 점 ㅅ에 대해 점대칭 이동한 점이 ㄷ입니다. 모눈 한 칸은 가로와 세로가 각각 1cm입니다. 삼각형 ㄱㄴㄷ의 넓이는 몇 cm²인가요?",
      picture,`${area}cm²`,[
        "ㅇ은 ㄱㄴ의 가운데점이고, ㅅ은 ㄱㄷ의 가운데점입니다. 모눈을 세어 두 대응점을 찍습니다.",
        hard ? `세 꼭짓점을 둘러싼 가로 ${outerWidth}cm, 세로 ${outerHeight}cm인 직사각형에서 삼각형 밖의 세 직각삼각형을 뺍니다. 넓이는 ${outerWidth*outerHeight}−${a}−${b}−${c}=<strong>${area}cm²</strong>입니다.`
          : `밑변 ㄴㄷ은 ${width}cm이고, ㄱ에서 밑변까지의 높이는 ${height}cm입니다. 넓이는 ${width}×${height}÷2=<strong>${area}cm²</strong>입니다.`
      ],answerVisual);
  }
  add("5-2-u3-e7-mission-6",symmetryArea,[[6,2],[3,4],[5,4]],[[7,2],[4,4],[6,5]]);

  function trapezoidIntersection([bottom,top,height], hard) {
    const scale = Math.min(144/bottom,86/height), h=height*scale, w=bottom*scale, t=top*scale;
    const a = [126-t/2,23], d=[126+t/2,23], b=[126-w/2,23+h], c=[126+w/2,23+h];
    const m=[126,23+h*top/(bottom+top)], foot=[126,23];
    const outlines=poly([a,b,c,d])+line(a,c)+line(b,d)+line(foot,m,'stroke="#555" stroke-dasharray="3 2"')+
      text(a[0]-10,a[1]-4,"ㄱ")+text(b[0]-11,b[1]+4,"ㄴ")+text(c[0]+11,c[1]+4,"ㄷ")+
      text(d[0]+10,d[1]-4,"ㄹ")+text(m[0]+9,m[1]+3,"ㅁ")+text(foot[0],foot[1]-6,"ㅂ")+
      line([b[0],b[1]+10],[c[0],c[1]+10],'stroke="#777" stroke-dasharray="2 2"')+text(126,b[1]+24,`${bottom}cm`);
    const big = bottom*height/2;
    const answer = height*top/(bottom+top);
    const small = big*answer/height;
    const given = hard ? `두 삼각형 ㄱㄴㄷ과 ㄹㄷㄴ의 넓이의 합은 ${2*big}cm²입니다.` : `삼각형 ㄱㄴㄷ의 넓이는 ${big}cm²입니다.`;
    return item(`사다리꼴 ㄱㄴㄷㄹ에서 삼각형 ㄱㄴㄷ과 ㄹㄷㄴ은 합동입니다. ${given} 삼각형 ㄹㅁㄷ의 넓이가 ${small}cm²일 때, 윗변에 수직인 ㅁㅂ의 길이를 구하세요.`,
      diagram(252,148,"대각선의 교점 ㅁ에서 윗변까지 수선을 그은 사다리꼴",outlines),`${answer}cm`,[
        `합동인 두 삼각형의 넓이는 각각 ${big}cm²입니다. 밑변 ㄴㄷ의 길이는 ${bottom}cm이므로 사다리꼴의 높이는 ${big}×2÷${bottom}=${height}cm입니다.`,
        `삼각형 ㄹㅁㄷ과 ㄹㄴㄷ에서 밑변을 각각 ㄹㅁ과 ㄹㄴ으로 보면 높이가 같습니다. 따라서 ㄹㅁ:ㄹㄴ의 비는 넓이의 비인 ${small}:${big}입니다.`,
        `윗변에서 잰 높이도 같은 비이므로 ㅁㅂ은 ${height}×${small}÷${big}=<strong>${answer}cm</strong>입니다.`
      ]);
  }
  add("5-2-u3-practice-56-original",trapezoidIntersection,[12,6,9],[18,6,16]);

  function congruentTrapezoid([bottom, leg], hard) {
    const sc = 150/(2*bottom-leg), base = [37,136];
    const at = ([x,y]) => [base[0]+x*sc,base[1]-y*sc];
    const height = leg*Math.sqrt(3)/2;
    const [n,d,g,r,m,apex]=[[0,0],[bottom,0],[leg/2,height],[bottom-leg/2,height],
      [2*bottom-leg,0],[bottom/2,bottom*Math.sqrt(3)/2]].map(at);
    const b = [(r[0]+d[0])/2,(r[1]+d[1])/2];
    const outline = poly([n,g,r,d])+line(g,m)+line(n,m)+
      text(n[0]-8,n[1]+9,"ㄴ")+text(d[0],d[1]+13,"ㄷ")+text(g[0]-5,g[1]-7,"ㄱ")+
      text(r[0]+7,r[1]-7,"ㄹ")+text(b[0]+10,b[1]+2,"ㅂ")+text(m[0]+10,m[1]+5,"ㅁ")+
      text(n[0]+18,n[1]-5,"60°")+text(d[0]-22,d[1]-5,"60°");
    const proof = line(g,apex,'stroke="#666" stroke-dasharray="3 3"')+line(r,apex,'stroke="#666" stroke-dasharray="3 3"')+
      text(apex[0],apex[1]-7,"ㅅ")+poly([g,r,b],'fill="#e0e0e0"')+poly([m,d,b],'fill="#e0e0e0"')+outline;
    const condition = hard ? `ㄱㄴ은 ㄴㄷ의 3분의 1이고 ㄴㄷ은 ${bottom}cm입니다.` :
      `ㄱㄴ은 ${leg}cm이고 ㄴㄷ은 ${bottom}cm입니다.`;
    const answer = bottom-leg;
    return item(`사다리꼴 ㄱㄴㄷㄹ에서 ㄹㅂ과 ㄷㅂ의 길이는 같습니다. ${condition} 선분 ㄷㅁ의 길이를 구하세요.`,
      diagram(211,160,"양 끝의 각이 60도인 사다리꼴과 ㄷㅁ",outline),`${answer}cm`,[
        ...(hard ? [`ㄱㄴ의 길이는 ${bottom}÷3=${leg}cm입니다.`] : []),
        `ㄴㄱ과 ㄷㄹ을 늘여 만나는 점 ㅅ을 잡습니다. △ㄴㄷㅅ은 세 각이 60°인 정삼각형이어서 ㄴㅅ은 ${bottom}cm입니다.`,
        `ㄱㄹ과 ㄴㄷ이 평행하므로 △ㄱㄹㅅ도 정삼각형입니다. ㄱㄹ은 ㄱㅅ과 같아 ${bottom}−${leg}=${answer}cm입니다.`,
        `ㄹㅂ=ㄷㅂ이고 평행선의 각과 맞꼭지각이 각각 같아 △ㄱㄹㅂ과 △ㅁㄷㅂ은 합동입니다. ㄷㅁ은 ㄱㄹ과 같은 <strong>${answer}cm</strong>입니다.`
      ],diagram(211,160,"연장해서 만든 두 정삼각형과 합동인 두 삼각형",proof));
  }
  add("5-2-u3-e4-example-3-original",congruentTrapezoid,[12,4],[18,6]);

  function oppositeTangents([s,e], hard) {
    const f = s*(s-e)/(s+e);
    const phi = 2*Math.atan(e/s);
    const at = ([x,y]) => [30+108*y/s,21+108*x/s];
    const [a,b,c,d,p,q,g]=[[0,0],[s,0],[s,s],[0,s],[s,e],[f,s],[s*Math.cos(phi),s*Math.sin(phi)]].map(at);
    const outline=poly([a,b,c,d])+line(a,p)+line(a,q)+line(a,g)+line(p,q)+
      text(a[0]-9,a[1]+1,"A")+text(b[0]-9,b[1]+13,"B")+text(c[0]+7,c[1]+13,"C")+
      text(d[0]+8,d[1]+1,"D")+text(p[0],p[1]+14,"E")+text(q[0]+10,q[1]+2,"F")+text(g[0]+5,g[1]-9,"G");
    const right = (()=> {
      const unit = (x,y)=>{const n=Math.hypot(x,y);return [6*x/n,6*y/n]};
      const one=unit(a[0]-g[0],a[1]-g[1]),two=unit(p[0]-g[0],p[1]-g[1]);
      const plus=(v,w)=>[v[0]+w[0],v[1]+w[1]];
      return line(plus(g,one),plus(plus(g,one),two))+line(plus(plus(g,one),two),plus(g,two));
    })();
    const given=hard ? `EG의 길이는 ${e}cm이고 GF는 EG보다 ${f-e}cm 깁니다.` : `EF의 길이는 ${e+f}cm입니다.`;
    return item(`정사각형 ABCD에서 AB=AG=AD이고 AG는 EF와 수직입니다. ${given} 선분 BE와 DF의 길이의 합을 구하세요.`,
      diagram(172,153,"정사각형 ABCD에서 모서리와 선분 EF에 닿는 세 같은 길이",outline+right),`${e+f}cm`,[
        "직각삼각형 ABE와 AGE는 빗변 AE가 공통이고 AB=AG이므로 합동입니다. 따라서 BE=GE입니다.",
        "직각삼각형 ADF와 AGF도 빗변 AF가 공통이고 AD=AG이므로 합동입니다. 따라서 DF=GF입니다.",
        hard ? `GF=${e}+${f-e}=${f}cm입니다. BE+DF=GE+GF=${e}+${f}=<strong>${e+f}cm</strong>입니다.` :
          `BE+DF=GE+GF=EF=<strong>${e+f}cm</strong>입니다.`
      ]);
  }
  add("5-2-u3-practice-52-original",oppositeTangents,[24,8],[28,7]);

  function pentagonArea([top, a, b], hard) {
    const height = (4*a + 3*b)/5, bottom = top+(3*a-4*b)/5;
    const scale = Math.min(100/height,150/(top+3*a/5));
    const at = ([x,y])=>[46+x*scale,27+y*scale];
    const points = [[0,0],[top,0],[top+3*a/5,4*a/5],[bottom,height],[0,height]].map(at);
    const [p,q,r,t,u] = points;
    const corner = (v,x,y) => line([v[0]+x,v[1]],[v[0]+x,v[1]+y]) + line([v[0]+x,v[1]+y],[v[0],v[1]+y]);
    const right = line([r[0]-4.2,r[1]-5.6],[r[0]-9.8,r[1]-1.4]) + line([r[0]-9.8,r[1]-1.4],[r[0]-5.6,r[1]+4.2]);
    const outline=poly(points,'fill="#eeeeee"')+corner(p,7,7)+corner(u,7,-7)+right+
      text((p[0]+q[0])/2,p[1]-8,`${top}cm`)+text((t[0]+u[0])/2,t[1]+15,`${bottom}cm`)+
      text((q[0]+r[0])/2+22,(q[1]+r[1])/2+3,`${a}cm`)+text((r[0]+t[0])/2+20,(r[1]+t[1])/2+16,`${b}cm`);
    const trapezoid=(top+bottom)*height/2, triangle=a*b/2, area=trapezoid+triangle;
    const heightLabel = text(42,(p[1]+u[1])/2+4,`${height}cm`,"end");
    const condition=hard ? `왼쪽 변은 위쪽 변보다 ${height-top}cm 깁니다. ` : "";
    return item(`${condition}그림의 오각형의 넓이를 구하세요.`,
      diagram(260,158,"왼쪽 두 각과 오른쪽 꼭짓점이 직각인 오각형",outline+(hard?"":heightLabel)),`${area}cm²`,[
        ...(hard ? [`왼쪽 변의 길이는 ${top}+${height-top}=${height}cm입니다.`] : []),
        `오른쪽 꼭짓점에 붙은 두 변의 다른 끝을 이으면 사다리꼴과 직각삼각형으로 나뉩니다. 사다리꼴의 넓이는 (${top}+${bottom})×${height}÷2=${trapezoid}cm²입니다.`,
        `직각삼각형의 넓이는 ${a}×${b}÷2=${triangle}cm²이므로 전체 넓이는 ${trapezoid}+${triangle}=<strong>${area}cm²</strong>입니다.`
      ],diagram(260,158,"보조선을 그어 사다리꼴과 직각삼각형으로 나눈 오각형",outline+heightLabel+line(q,t,'stroke="#555" stroke-dasharray="3 2"')));
  }
  add("5-2-u4-practice-29-part2-consistent-similar",pentagonArea,[7.5,5,5],[9,7.5,10]);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 5-2 심화 합동과 대칭. 원문이 하나인 유형의 쉬움·어려움 문항.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const letters = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ", "ㅂ", "ㅅ", "ㅇ"];
  const numbers = ["①", "②", "③", "④", "⑤", "⑥"];
  const pt = pair => pair.map(n => Number(n.toFixed(3))).join(",");
  const width = (a, b) => Math.hypot(a[0]-b[0], a[1]-b[1]);
  const mix = (a, b, t) => a.map((n,i) => n + (b[i] - n) * t);
  const ray = (p, distance, angle) => [p[0]+distance*Math.cos(angle*Math.PI/180), p[1]+distance*Math.sin(angle*Math.PI/180)];
  const path = (d, dash = false) => `<path d="${d}" fill="none" stroke="#242424" stroke-width="${dash ? 0.9 : 1.3}"${dash ? ' stroke-dasharray="3 2"' : ""}/>`;
  const line = (a, b) => path(`M${pt(a)} L${pt(b)}`);
  const fill = points => `<polygon points="${points.map(pt).join(" ")}" fill="#d4d4d4"/>`;
  const text = ([x,y], name, anchor = "middle") => `<text x="${x.toFixed(3)}" y="${y.toFixed(3)}" text-anchor="${anchor}">${name}</text>`;
  const circle = ([x,y]) => `<circle cx="${x.toFixed(3)}" cy="${y.toFixed(3)}" r="2"/>`;
  const edges = (points, pairs) => pairs.map(([a,b]) => line(points[a],points[b])).join("");
  const labels = (points, placements) => Object.keys(points).map((key) =>
    text([points[key][0] + placements[key][0], points[key][1] + placements[key][1]], key)).join("");
  const chain = points => points.map((p,i) => line(p, points[(i+1)%points.length])).join("");
  const svg = (name, alt, w, h, body, display = 220) =>
    `<svg xmlns="http://www.w3.org/2000/svg" data-figure="${name}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${alt}" style="display:block;margin:2px auto;max-width:min(100%,${display}px);height:auto"><g fill="#242424" font-size="13" font-family="inherit">${body}</g></svg>`;
  const rightMark = ([x,y], sx, sy) => path(`M${pt([x+9*sx,y])} L${pt([x+9*sx,y+9*sy])} L${pt([x,y+9*sy])}`);
  const list = (options, symbols = letters, columns = 1) =>
    `<div style="display:grid;grid-template-columns:${columns===1 ? "1fr" : "repeat(auto-fit,minmax(min(9em,100%),1fr))"};gap:2px 12px;line-height:1.35;font-size:.9em">${options.map((option, i) => `<div>${symbols[i]}. ${option}</div>`).join("")}</div>`;
  const item = (prompt, figure, answer, solution, proof = "") => ({
    prompt: `<div data-four-up-balanced><p>${prompt}</p>${figure}</div>`,
    answer,
    solution: `<ol>${solution.map(step => `<li>${step}</li>`).join("")}</ol>`,
    ...(proof ? {answerVisual: proof, answerVisualStatus: "verified-reconstruction"} : {})
  });
  const add = (id, easy, hard) => {
    pools[`5-2-u3-${id}`] = {easy: [easy], hard: [hard]};
  };

  function exploration(hard) {
    const options = hard ? [
      "각이 42°, 63°, 75°인 삼각형",
      "변 ㄱㄴ이 8 cm, 각 ㄴㄱㄷ이 30°, 변 ㄴㄷ이 6 cm인 삼각형",
      "한 변이 7 cm이고 그 양 끝 각이 40°, 65°인 삼각형",
      "세 변이 4 cm, 9 cm, 5 cm인 삼각형",
      "두 변이 6 cm, 8 cm이고 그 사이의 각이 115°인 삼각형",
      "길이가 5 cm인 변 하나와 40°, 60°인 각 두 개를 주되 변과 각의 위치는 정해 주지 않은 삼각형"
    ] : [
      "세 변이 3 cm, 5 cm, 7 cm인 삼각형",
      "세 각이 45°, 45°, 90°인 삼각형",
      "두 변이 4 cm, 6 cm이고 그 사이의 각이 70°인 삼각형",
      "세 변이 3 cm, 4 cm, 9 cm인 삼각형"
    ];
    const answer = hard ? "③, ⑤" : "①, ③";
    return item(
      "주어진 조건으로 크기와 모양이 정해지는 삼각형을 그리려고 합니다. 돌리거나 뒤집어서 포갤 수 있는 것은 같은 삼각형으로 보고, 한 가지로 정해지는 경우를 모두 고르세요.",
      list(options,numbers,2), answer,
      hard ? [
        "①에서는 세 각만 같으므로 크기를 바꿀 수 있습니다. ②의 30°는 주어진 두 변 사이의 각이 아닙니다. ㄱ에서 30°로 그은 반직선과 ㄴ을 중심으로 반지름이 6 cm인 원이 두 곳에서 만나 두 삼각형을 만들 수 있습니다.",
        "③은 한 변과 그 양 끝 각이 정해집니다. ④에서는 두 짧은 변의 길이 합이 가장 긴 변과 같아서 삼각형이 생기지 않습니다.",
        "⑤는 두 변과 그 사이의 각이 정해집니다. ⑥에서는 5 cm인 변을 어느 각의 맞은편에 놓는지에 따라 서로 다른 삼각형이 됩니다."
      ] : [
        "①은 가장 긴 변 7 cm보다 다른 두 변의 길이의 합 3+5=8 cm가 길고, 세 변의 길이가 모두 주어졌으므로 한 가지로 정해집니다.",
        "②는 같은 모양으로 크기를 바꿀 수 있습니다. ③은 두 변과 그 사이의 각이 주어져 한 가지로 정해집니다.",
        "④의 두 짧은 변을 이어도 3+4=7 cm이므로 9 cm인 변을 양 끝에서 만나도록 닫을 수 없습니다."
      ],
      svg("triangle-conditions-proof", `삼각형이 한 가지로 정해지는 조건은 ${answer}`, 245, 48,
        text([122.5,20],`한 가지로 정해지는 번호  ${answer}`) +
        text([122.5,38],hard ? "한 변과 양 끝 각 / 두 변과 끼인각" : "세 변 / 두 변과 끼인각")));
  }

  function construction({base, side, angle, order, panels}) {
    const place = [18,36], far = [106,36], top = ray(place, 88 * side / base, -angle);
    if (!panels) {
      const steps = [
        `길이가 ${base} cm인 선분 ㄴㄷ을 그립니다.`,
        `ㄴ을 꼭짓점으로 하고 ㄴㄷ을 한 변으로 하여 각도기로 ${angle}°인 각을 그립니다.`,
        `새로 그린 반직선 위에서 ㄴ과 ${side} cm 떨어진 점을 ㄱ으로 표시합니다.`,
        "점 ㄱ과 ㄷ을 이어 삼각형 ㄱㄴㄷ을 완성합니다."
      ];
      const answer = [1,2,3,4].map(i => letters[order.indexOf(i)]).join(", ");
      return item(`길이가 ${base} cm, ${side} cm인 두 변의 끼인각이 ${angle}°인 삼각형을 그리는 과정입니다. ㄴㄷ을 먼저 그릴 때, 순서에 맞게 기호를 쓰세요.`,
        list(order.map(stage=>steps[stage-1])), answer, steps.map((step,i)=>`${letters[order.indexOf(i+1)]}. ${step}`));
    }
    const tile = (stage,i,answered) => {
      const x = i % 2 * 124 + 3, y = Math.floor(i/2) * 84 + 5;
      const start = [place[0],62], end = [far[0],62];
      const vertex = [top[0],62+top[1]-place[1]];
      const direction = ray(start,Math.max(width(start,vertex)+6,42),-angle);
      const mark = `<rect x="94" y="7" width="17" height="17" fill="none" stroke="#454545"/>`;
      return `<g transform="translate(${x} ${y})"><rect width="119" height="80" fill="none" stroke="#a0a0a0"/>${mark}${answered ? text([102.5,20],String(stage)) : ""}${line(start,end)}${stage >= 2 ? line(start,stage === 4 ? vertex : direction) : ""}${stage >= 3 ? circle(vertex) : ""}${stage === 4 ? line(vertex,end) : ""}${text([62,76],`${base} cm`)}${stage >= 2 ? text([38,58],`${angle}°`) : ""}${stage >= 3 ? text([vertex[0]+9,Math.max(16,vertex[1]-5)],"ㄱ") : ""}</g>`;
    };
    const draw = answered => svg(answered ? "construction-proof" : "construction", answered ? "작도 그림 네 칸의 순서를 적은 풀이" : "삼각형을 그리는 과정 네 칸", 254,174,order.map((stage,i)=>tile(stage,i,answered)).join(""));
    const answer = ["왼쪽 위", "오른쪽 위", "왼쪽 아래", "오른쪽 아래"].map((position,i)=>`${position} ${order[i]}`).join(", ");
    return item(`자와 각도기를 사용하여 두 변이 ${base} cm와 ${side} cm이고 끼인각이 ${angle}°인 삼각형을 그립니다. ${base} cm인 변을 먼저 그릴 때, 각 그림의 □에 순서를 써 넣으세요.`,
      draw(false), answer, [
        `${base} cm인 선분을 그린 다음, 한 끝점에서 ${angle}°를 이루는 반직선을 긋습니다.`,
        `반직선 위에 끝점과 ${side} cm 떨어진 점 ㄱ을 찍고, 그 점과 처음 선분의 다른 끝점을 이으면 완성됩니다. 순서는 ${answer}입니다.`
      ],draw(true));
  }

  add("e1-exploration-original", exploration(false), exploration(true));
  add("e1-mission-1-original",
    construction({base:8,side:4,angle:55,order:[2,4,3,1],panels:true}),
    construction({base:9,side:4,angle:106,order:[3,1,4,2],panels:true}));
  add("practice-1-original",
    construction({base:5,side:8,angle:50,order:[4,2,1,3]}),
    construction({base:7,side:4,angle:125,order:[3,1,4,2]}));

  function sssConstruction({base,left,right,order,firstFromRight}) {
    const a=[29,110], b=[199,110];
    const x=(left*left-right*right+base*base)/(2*base);
    const scale=170/base;
    const c=[29+x*scale,110-Math.sqrt(left*left-x*x)*scale];
    const shown = (from,to) => text([ (from[0]+to[0])/2,(from[1]+to[1])/2 - 6], `${(width(from,to)/scale).toFixed(0)} cm`);
    const draw = svg("sss-triangle","세 변의 길이가 표시된 삼각형 ㄱㄴㄷ",232,135,
      chain([a,b,c])+shown(a,c)+shown(b,c)+text([114,130],`${base} cm`)+text([a[0]-8,121],"ㄴ")+text([b[0]+8,121],"ㄷ")+text([c[0],c[1]-7],"ㄱ"),164);
    const leftStep = `ㄴ을 중심으로 반지름이 ${left} cm인 원호를 긋습니다.`;
    const rightStep = `ㄷ을 중심으로 반지름이 ${right} cm인 원호를 긋습니다.`;
    const stages=[`선분 ㄴㄷ을 ${base} cm로 긋습니다.`,firstFromRight?rightStep:leftStep,firstFromRight?leftStep:rightStep,"두 원호가 만나는 점을 ㄱ으로 잡고 ㄴ, ㄷ과 이어 삼각형을 완성합니다."];
    const leftChoice = `ㄴ 중심, 반지름 ${left} cm인 원호`;
    const rightChoice = `ㄷ 중심, 반지름 ${right} cm인 원호`;
    const choices = [`ㄴㄷ을 ${base} cm로 긋기`,firstFromRight?rightChoice:leftChoice,firstFromRight?leftChoice:rightChoice,"교점 ㄱ을 ㄴ, ㄷ과 잇기"];
    const answer = [0,1,2,3].map(stage=>letters[order.indexOf(stage)]).join(", ");
    return item(`자와 컴퍼스로 삼각형을 그립니다. ㄴㄷ을 긋고 ${firstFromRight ? "ㄷ" : "ㄴ"}을 중심으로 원호를 먼저 그릴 때, 순서대로 기호를 쓰세요.`,
      draw+list(order.map(stage=>choices[stage]),letters,2), answer, stages.map((stage,i)=>`${letters[order.indexOf(i)]}. ${stage}`));
  }
  add("practice-6-original",
    sssConstruction({base:8,left:5,right:5,order:[3,2,0,1],firstFromRight:false}),
    sssConstruction({base:10,left:7,right:6,order:[1,3,2,0],firstFromRight:true}));

  function rightQuad({b,c,d}, names, kind, proof = false) {
    const scale = Math.min(111/(c+d),145/b);
    const points = [[48,147-(c+d)*scale],[48,147],[48+b*scale,147],[48+b*scale,147-c*scale]];
    const pts = Object.fromEntries(names.map((n,i)=>[n,points[i]]));
    const [g,n,q,r] = points;
    const offsets = [[-11,-5],[-9,8],[10,8],[11,-3]];
    const dimensions = (a,b,v,horizontal) => {
      const m=mix(a,b,.5);
      return text([m[0] + (horizontal ? 0 : a[0]===b[0]&&a[0]===48 ? -10 : 15),m[1] + (horizontal ? 18 : a[0]===b[0]&&a[0]!==48 ? 5 : -5)],
        `${v} cm`, horizontal ? "middle" : a[0]===b[0]&&a[0]===48 ? "end" : "start");
    };
    const upper=width([0,0],[b,d]);
    return svg(proof?"right-quadrilateral-proof":"right-quadrilateral","직각 하나와 주어진 변의 길이가 표시된 볼록 사각형",252,175,
      (proof ? fill([n,q,r])+line(n,r) : "") + chain(points) + rightMark(q,-1,-1) +
      dimensions(n,q,b,true) + dimensions(g,r,upper,false) +
      (kind==="mission" ? dimensions(g,n,c+d,false) : dimensions(q,r,c,false)) +
      labels(pts,Object.fromEntries(names.map((name,i)=>[name,offsets[i]]))),kind==="mission" ? 175 : 178);
  }

  function quadMission(args,hard) {
    const options = hard ? ["각 ㄹㄴㄷ의 크기","선분 ㄱㄴ의 길이","선분 ㄷㄹ의 길이","각 ㄴㄷㄹ의 크기","선분 ㄴㄷ의 길이"]
      : ["선분 ㄱㄹ의 길이","선분 ㄷㄹ의 길이","각 ㄴㄷㄹ의 크기","선분 ㄱㄴ의 길이"];
    const answer = hard ? "①, ③" : "②";
    return item(`볼록 사각형 ㄱㄴㄷㄹ에서 ㄱㄴ=${args.c+args.d} cm, ㄴㄷ=${args.b} cm, ㄱㄹ=${width([0,0],[args.b,args.d])} cm이고 각 ㄴㄷㄹ은 직각입니다. 보기 중 사각형을 하나로 정할 수 있는 추가 조건을 모두 고르세요.`,
      rightQuad(args,letters.slice(0,4),"mission")+list(options,numbers,2),answer,[
        "대각선 ㄴㄹ을 그어 두 삼각형으로 나눕니다. ㄷㄹ을 알면 두 변 ㄴㄷ과 ㄷㄹ 및 그 사이의 직각이 주어져 삼각형 ㄴㄷㄹ이 하나로 정해집니다.",
        ...(hard?["각 ㄹㄴㄷ을 알면 한 변 ㄴㄷ과 그 양 끝의 각 ㄹㄴㄷ, ㄴㄷㄹ이 정해져도 삼각형 ㄴㄷㄹ을 하나로 그릴 수 있습니다."]:[]),
        `그러면 대각선 ㄴㄹ도 정해져 삼각형 ㄱㄴㄹ은 세 변으로 하나가 됩니다. 이미 주어진 조건은 새로운 정보를 주지 않습니다. 답은 ${answer}입니다.`
      ]);
  }

  function firstTriangleQuad(args,hard,practice) {
    const names = practice ? ["ㄴ","ㄷ","ㄹ","ㄱ"] : letters.slice(0,4);
    const [g,n,d,r]=names;
    const length = width([0,0],[args.b,args.d]);
    const options=[`변 ${g}${n}`,`각 ${r}`,`대각선 ${g}${d}`,`대각선 ${n}${r}`,`변 ${d}${r}`];
    const order = hard ? [3,2,4,0,1] : [0,3,1,4,2];
    const marker = practice ? letters : numbers;
    const answer = practice ? order.flatMap((original,i)=>original<3?[marker[i]]:[]).join(", ") : options.slice(0,3).join(", ");
    const problem = `볼록 사각형에서 ${n}${d}=${args.b} cm, ${d}${r}=${args.c} cm, ${g}${r}=${length} cm, ∠${n}${d}${r}=90°입니다. 사각형을 하나로 정하는 추가 조건을 보기에서 모두 ${practice?"고르세요":"쓰세요"}.`;
    return item(problem, rightQuad(args,names,"first")+list(order.map(i=>options[i]),marker,2),answer,[
      `두 변과 그 사이의 직각으로 삼각형 ${n}${d}${r}이 먼저 정해집니다. 따라서 대각선 ${n}${r}은 새로운 조건이 아닙니다.`,
      `${options[0]}의 길이를 더 알면 삼각형 ${g}${n}${r}을 세 변으로 그립니다. ${options[1]}의 크기를 더 알면 그 각에서 ∠${n}${r}${d}를 빼서, 두 변 ${g}${r}, ${n}${r} 사이의 각을 얻습니다.`,
      `${options[2]}의 길이를 더 알면 세 변으로 삼각형 ${g}${d}${r}이 정해집니다. 직각에서 ∠${g}${d}${r}을 뺀 각과 두 변 ${g}${d}, ${n}${d}를 써서 삼각형 ${g}${n}${d}도 정해집니다. 답은 ${answer}입니다.`
    ],practice ? rightQuad(args,names,"first",true) : "");
  }

  add("e1-mission-6-original",quadMission({b:6,c:5,d:8},false),quadMission({b:12,c:7,d:5},true));
  add("e1-example-4-original",firstTriangleQuad({b:8,c:5,d:6},false,false),firstTriangleQuad({b:9,c:8,d:12},true,false));
  add("practice-16-clarified-similar",firstTriangleQuad({b:5,c:4,d:12},false,true),firstTriangleQuad({b:15,c:9,d:8},true,true));

  const criteria = [
    "대응하는 세 변",
    "대응하는 두 변과 끼인각",
    "대응하는 한 변과 양 끝 각"
  ];

  function equilateralPair({names, lengths, delta, target, select, descriptor}) {
    const [o,a,b,c,d] = names;
    const [first,second]=lengths;
    const center = delta===120 ? [126,119] : [127,137];
    const baseAngle = delta===120 ? -174 : -151;
    const scale = 94/Math.max(first,second);
    const orientation = [baseAngle,baseAngle+60,baseAngle+delta,baseAngle+delta+60];
    const points = Object.fromEntries([[o,center],...[a,b,c,d].map((n,i)=>[n,ray(center,scale*(i<2?first:second),orientation[i])])]);
    const pp = Object.fromEntries([[o,[0,16]],...[a,b,c,d].map((n,i)=> {
      const p = points[n], out = ray(p,13,orientation[i]);
      return [n,[out[0]-p[0],out[1]-p[1]+4]];
    })]);
    const firstName=`${a}${o}${b}`,secondName=`${c}${o}${d}`;
    const left=target===0?`${a}${o}${c}`:`${c}${o}${a}`;
    const right=target===0?`${b}${o}${d}`:`${d}${o}${b}`;
    const alt=`점 ${o}를 공유하는 두 정삼각형과 연결선 ${a}${c}, ${b}${d}`;
    const picture=svg("equilateral-pair",alt,258,163,
      chain([points[a],center,points[b]])+chain([points[c],center,points[d]])+edges(points,[[a,c],[b,d]])+labels(points,pp),select ? 178 : 220);
    const answer=select ? `삼각형 ${left}, 삼각형 ${right}; ②` : descriptor==="list" ? `삼각형 ${left}, 삼각형 ${right}` : `△${left}과 △${right}`;
    return item(`△${firstName}, △${secondName}은 한 변이 각각 ${first} cm, ${second} cm인 정삼각형입니다. ${delta===120 ? `${a}, ${o}, ${d}는 한 직선 위에 있습니다.` : ""} △${left}과 합동인 삼각형${select ? "과 이를 확인하는 조건을 쓰세요." : "을 찾으세요."}`,
      picture+(select?list(criteria,numbers,2):""),answer,[
        `정삼각형의 변이 각각 같으므로 ${a}${o}=${b}${o}=${first} cm, ${c}${o}=${d}${o}=${second} cm입니다.`,
        delta===120 ? `일직선을 이루는 두 반직선 사이의 각은 180°이므로 ∠${a}${o}${c}와 ∠${b}${o}${d}는 각각 180°−60°=120°입니다.`
          : delta<60 ? `∠${a}${o}${b}와 ∠${c}${o}${d}는 모두 60°입니다. 둘에서 겹치는 ∠${c}${o}${b}를 빼면 ∠${a}${o}${c}=∠${b}${o}${d}입니다.`
          : `∠${a}${o}${b}와 ∠${c}${o}${d}는 모두 60°입니다. 둘에 그 사이의 ∠${b}${o}${c}를 더하면 ∠${a}${o}${c}=∠${b}${o}${d}입니다.`,
        `따라서 두 변과 그 사이의 각이 각각 같아서 ${answer}${select ? "입니다" : "이 서로 합동입니다"}.`
      ]);
  }

  add("e2-example-3-original",
    equilateralPair({names:["ㄷ","ㄱ","ㄴ","ㄹ","ㅁ"], lengths:[5,8],delta:120,target:0}),
    equilateralPair({names:["ㄷ","ㄴ","ㄱ","ㅁ","ㄹ"], lengths:[7,4],delta:96,target:1}));
  add("e2-mission-5-original",
    equilateralPair({names:["ㄹ","ㄱ","ㅂ","ㄴ","ㄷ"], lengths:[8,5],delta:34,target:0}),
    equilateralPair({names:["ㄹ","ㄷ","ㄴ","ㅂ","ㄱ"], lengths:[6,9],delta:73,target:1}));
  add("practice-25-original",
    equilateralPair({names:["ㄷ","ㄴ","ㄱ","ㄹ","ㅁ"], lengths:[6,9],delta:120,target:1,descriptor:"list"}),
    equilateralPair({names:["ㄷ","ㄱ","ㄴ","ㅂ","ㄹ"], lengths:[7,11],delta:92,target:0,descriptor:"list"}));
  add("practice-30-original",
    equilateralPair({names:["ㄱ","ㄴ","ㄹ","ㅁ","ㄷ"], lengths:[9,5],delta:36,target:0,select:true}),
    equilateralPair({names:["ㄱ","ㄹ","ㄴ","ㄷ","ㅂ"], lengths:[6,10],delta:79,target:1,select:true}));

  const vector = (a,b) => [b[0]-a[0],b[1]-a[1]];
  const cross = (a,b) => a[0]*b[1]-a[1]*b[0];
  const dot = (a,b) => a[0]*b[0]+a[1]*b[1];
  const intersect = (a,b,c,d) => mix(a,b,cross(vector(a,c),vector(c,d))/cross(vector(a,b),vector(c,d)));

  function crossingRays(near,far,angle,hard) {
    const d=[128,24];
    const g=ray(d,140,90+angle/2),m=ray(d,140,90-angle/2);
    const n=mix(d,g,near/far),r=mix(d,m,near/far),b=intersect(n,m,r,g);
    const points={"ㄷ":d,"ㄱ":g,"ㅁ":m,"ㄴ":n,"ㄹ":r,"ㅂ":b};
    const picture=svg("congruence-crossed-rays","두 직선 ㄱㄴㄷ, ㄷㄹㅁ에서 연결선 ㄴㅁ과 ㄹㄱ의 교점은 ㅂ",252,184,
      edges(points,["ㄷㄱ","ㄷㅁ","ㄴㅁ","ㄹㄱ"])+labels(points,{"ㄷ":[0,-7],"ㄱ":[-10,10],"ㅁ":[10,10],"ㄴ":[-11,-2],"ㄹ":[11,-2],"ㅂ":[0,-6]}));
    const answer="삼각형 ㄷㄴㅁ, 삼각형 ㄷㄹㄱ; 삼각형 ㄱㄴㅂ, 삼각형 ㅁㄹㅂ";
    return item(`ㄷ, ㄴ, ㄱ은 차례로 한 직선 위에 있고 ㄷ, ㄹ, ㅁ도 차례로 한 직선 위에 있습니다. ㄷㄴ과 ㄷㄹ은 각각 ${near} cm입니다. ${hard ? "∠ㄷㄴㅁ과 ∠ㄷㄹㄱ의 크기는 같습니다." : `ㄷㄱ과 ㄷㅁ은 각각 ${far} cm입니다.`} 그려진 선으로 만들 수 있는 합동인 삼각형을 모두 짝지어 쓰세요.`,
      picture,answer,[
        hard ? "각 ㄴㄷㅁ과 각 ㄹㄷㄱ은 같은 각입니다. 따라서 삼각형 ㄷㄴㅁ과 삼각형 ㄷㄹㄱ은 한 변과 그 양 끝 각으로 합동입니다."
          : "각 ㄴㄷㅁ과 각 ㄹㄷㄱ은 같은 각입니다. 따라서 삼각형 ㄷㄴㅁ과 삼각형 ㄷㄹㄱ은 두 변과 끼인각으로 합동입니다.",
        "큰 삼각형에서 같은 길이 ㄷㄴ과 ㄷㄹ을 빼면 ㄴㄱ과 ㄹㅁ도 같습니다. 교점 ㅂ에서 두 각이 맞꼭지각이고, ㄴ과 ㄹ에서 큰 삼각형의 각에 이웃한 각도 같습니다. 이에 따라 삼각형 ㄱㄴㅂ과 삼각형 ㅁㄹㅂ도 합동입니다."
      ]);
  }
  add("practice-26-original",crossingRays(4,9,65,false),crossingRays(6,11,82,true));

  function reflected(p,a,b) {
    const v=vector(a,b);
    const foot=mix(a,b,dot(vector(a,p),v)/dot(v,v));
    return mix(p,foot,2);
  }

  function rectangles(longSide,shortSide,hard) {
    const g=[40,78], n=[40,78+shortSide], d=[40+longSide,78+shortSide], r=[40+longSide,78];
    const m=reflected(n,g,d), b=reflected(r,g,d);
    const s=intersect(g,r,m,d), o=intersect(n,d,g,b);
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":b,"ㅅ":s,"ㅇ":o};
    const picture=svg("overlapping-rectangles","공통 대각선 ㄱㄷ이 있는 두 합동 직사각형",253,251,
      chain([g,n,d,r])+chain([g,m,d,b])+line(g,d)+labels(pts,{"ㄱ":[-11,2],"ㄴ":[-10,10],"ㄷ":[10,11],"ㄹ":[10,-6],"ㅁ":[0,-7],"ㅂ":[0,16],"ㅅ":[5,-6],"ㅇ":[-1,17]}),hard ? 195 : 220);
    const valid=["삼각형 ㄱㄴㅇ","삼각형 ㅇㅂㄷ","삼각형 ㄹㄷㅅ"];
    const options=hard ? [valid[1],"삼각형 ㄱㄷㅁ",valid[0],"삼각형 ㄱㄴㄷ",valid[2]] : ["삼각형 ㄱㄴㄷ",valid[0],valid[2]];
    const answer = hard ? "①, ③, ⑤" : "②, ③";
    return item(`두 직사각형은 공통 대각선 ㄱㄷ에 대해 서로 대칭입니다. △ㄱㅁㅅ과 합동인 삼각형을 모두 고르세요.`,
      picture+list(options,numbers,2),answer,[
        "대각선 ㄱㄷ을 접는 선으로 생각하면 ㄱ은 그대로 있고 ㅁ은 ㄴ, ㅅ은 ㅇ과 포개집니다. 따라서 삼각형 ㄱㄴㅇ은 합동입니다.",
        "ㄱㄷ의 가운데점을 중심으로 반 바퀴 돌리면 ㅅ은 ㅇ, ㄱ은 ㄷ, ㅁ은 ㅂ에 포개집니다. 접기와 이 회전을 모두 하면 삼각형 ㄹㄷㅅ에도 포개집니다.",
        `공통 대각선 ㄱㄷ을 변으로 하는 보기의 큰 삼각형은 기준 삼각형보다 넓습니다. 답은 ${answer}입니다.`
      ]);
  }
  add("practice-27-original",rectangles(158,68,false),rectangles(172,99,true));

  function medianPairs(hard) {
    const a=[127,25], b=[43,25+84*Math.sqrt(3)], c=[211,b[1]];
    const d=mix(a,b,.5), e=mix(b,c,.5), f=mix(c,a,.5);
    const s=intersect(c,d,a,e), o=intersect(d,e,b,f);
    const pts = hard ? {"ㄱ":a,"ㄴ":b,"ㄷ":c,"ㄹ":d,"ㅁ":e,"ㅂ":f,"ㅅ":s,"ㅇ":o} : {"ㄱ":a,"ㄴ":b,"ㄷ":c,"ㄹ":d,"ㅁ":e,"ㅅ":s};
    const picture=svg("equilateral-median-pairs","정삼각형에 각 변의 한가운데 점을 이용해 선분을 그은 그림",254,198,
      chain([a,b,c])+edges(pts,hard?["ㄷㄹ","ㄱㅁ","ㄴㅂ","ㄹㅁ"]:["ㄷㄹ","ㄱㅁ"])+
      labels(pts,{"ㄱ":[0,-8],"ㄴ":[-11,10],"ㄷ":[10,10],"ㄹ":[-10,-4],"ㅁ":[0,17],"ㅂ":[10,-4],"ㅅ":[13,1],"ㅇ":[-10,-3]}));
    return item(
      `정삼각형 ㄱㄴㄷ에서 각 변의 한가운데 점을 이용하여 ${hard?"ㄱㅁ, ㄴㅂ, ㄷㄹ과 ㄹㅁ":"ㄱㅁ과 ㄷㄹ"}을 그었습니다. 그림의 선으로 만들 수 있는 합동인 삼각형은 모두 몇 쌍인가요? 겹치는 삼각형도 서로 다른 삼각형이면 셉니다.`,
      picture,hard?"36쌍":"7쌍",hard ? [
        "합동인 작은 삼각형끼리 묶으면 ㄹㅅㅇ·ㅁㅅㅇ, ㄴㄹㅇ·ㄴㅁㅇ, ㄱㄹㅁ·ㄷㄹㅁ의 세 묶음에 각각 두 개씩 있습니다.",
        "또 모양과 크기가 같은 것끼리 모으면 ㅅ과 원래 변을 포함하는 삼각형 3개, ㅅ과 한 변의 절반을 포함하는 작은 직각삼각형 6개, 정삼각형을 중선으로 반으로 나눈 큰 직각삼각형 6개가 각각 한 묶음입니다.",
        "같은 묶음에서 두 개를 고르므로 1+1+1+(3×2÷2)+(6×5÷2)+(6×5÷2)=36쌍입니다. 한 개뿐인 크기와 모양은 쌍이 없습니다."
      ] : [
        "작은 직각삼각형 ㄱㄹㅅ과 ㄷㅁㅅ은 한 쌍입니다.",
        "정삼각형을 중선으로 반으로 나눈 큰 직각삼각형은 ㄱㄴㅁ, ㄱㄷㅁ, ㄱㄷㄹ, ㄴㄷㄹ로 모두 합동입니다. 넷에서 서로 다른 두 개씩 고르면 4×3÷2=6쌍입니다.",
        "나머지 삼각형은 각각 같은 크기와 모양의 짝이 없으므로 1+6=7쌍입니다."
      ]);
  }
  add("practice-28-original",medianPairs(false),medianPairs(true));

  function pentagonPairs(hard) {
    const ps=letters.slice(0,5).map((_,i)=>ray([123,102],76,-90+72*i));
    const diagonals=hard?[[0,2],[2,4],[1,4]]:[[0,2],[0,3]];
    const pts=Object.fromEntries(ps.map((p,i)=>[letters[i],p]));
    if(hard) pts["ㅂ"]=intersect(ps[0],ps[2],ps[1],ps[4]);
    const picture=svg("regular-pentagon-diagonals","정오각형과 지정한 대각선",250,198,
      chain(ps)+diagonals.map(([a,b])=>line(ps[a],ps[b])).join("")+
      labels(pts,{"ㄱ":[0,-7],"ㄴ":[12,2],"ㄷ":[9,13],"ㄹ":[-9,13],"ㅁ":[-12,2],"ㅂ":[10,-4]}));
    return item(`정오각형 ㄱㄴㄷㄹㅁ에 대각선 ${hard?"ㄱㄷ, ㄷㅁ, ㄴㅁ":"ㄱㄷ과 ㄱㄹ"}을 그었습니다. 그림의 선으로 만들 수 있는 합동인 볼록 다각형은 모두 몇 쌍인가요? 서로 겹치는 다각형도 모양이 각각 완성되면 셉니다.`,
      picture,hard?"11쌍":"2쌍",hard?[
        "삼각형은 합동인 것끼리 묶으면 ㄱㅁㅂ·ㄴㄷㅂ, ㄱㄷㅁ·ㄴㄷㅁ, ㄱㄴㄷ·ㄱㄴㅁ·ㄷㄹㅁ·ㄷㅁㅂ의 세 묶음이 짝을 이룹니다. 두 개짜리 묶음이 둘이고 네 개짜리 묶음이 하나이므로 1+1+4×3÷2=8쌍입니다.",
        "사각형 ㄱㄴㄷㅁ, ㄱㄷㄹㅁ, ㄴㄷㄹㅁ은 한 묶음이므로 3×2÷2=3쌍입니다. 합동인 오각형 쌍은 없습니다. 따라서 8+3=11쌍입니다."
      ] : [
        "정오각형은 꼭짓점 ㄱ과 가운데를 잇는 선을 기준으로 접었을 때 ㄴ과 ㅁ, ㄷ과 ㄹ이 포개집니다.",
        "삼각형 ㄱㄴㄷ과 ㄱㄹㅁ이 한 쌍, 사각형 ㄱㄴㄷㄹ과 ㄱㄷㄹㅁ이 한 쌍입니다. 나머지 삼각형과 바깥 오각형은 각각 합동인 짝이 없으므로 모두 2쌍입니다."
      ]);
  }
  add("practice-29-original",pentagonPairs(false),pentagonPairs(true));

  function equilateralCorners(side,short,hard) {
    const a=[128,24], b=[48,24+80*Math.sqrt(3)], c=[208,b[1]];
    const d=mix(a,b,short/side), e=mix(b,c,short/side), f=mix(c,a,short/side);
    const pts={"ㄱ":a,"ㄴ":b,"ㄷ":c,"ㄹ":d,"ㅁ":e,"ㅂ":f};
    const picture=svg("three-equilateral-corners","정삼각형의 각 변 위에 있는 ㄹ, ㅁ, ㅂ을 이은 그림",256,190,
      chain([a,b,c])+chain([d,e,f])+labels(pts,{"ㄱ":[0,-7],"ㄴ":[-11,11],"ㄷ":[11,10],"ㄹ":[-10,-3],"ㅁ":[0,17],"ㅂ":[10,-3]}),153);
    return item(`정삼각형 ㄱㄴㄷ에서 ㄱㄴ=${side} cm, ${hard ? `ㄱㄹ=${short} cm, ㄷㅁ=ㄱㅂ=${side-short} cm` : `ㄱㄹ=ㄴㅁ=ㄷㅂ=${short} cm`}입니다. 꼭짓점 쪽의 합동인 세 삼각형과 이를 확인하는 조건을 쓰세요.`,
      picture+list(criteria,numbers,2),"삼각형 ㄱㄹㅂ, 삼각형 ㄴㅁㄹ, 삼각형 ㄷㅂㅁ; ②",[
        hard?`정삼각형의 세 변은 각각 ${side} cm이므로 ㄴㅁ과 ㄷㅂ은 각각 ${side}−${side-short}=${short} cm입니다.`:`ㄱㄹ, ㄴㅁ, ㄷㅂ은 모두 ${short} cm입니다.`,
        `정삼각형의 변에서 이 길이를 빼면 ㄱㅂ, ㄴㄹ, ㄷㅁ은 각각 ${side-short} cm입니다. 정삼각형의 세 꼭짓점에서 두 변이 이루는 각은 각각 60°입니다.`,
        "따라서 두 변과 그 사이의 각이 각각 같아서 삼각형 ㄱㄹㅂ, 삼각형 ㄴㅁㄹ, 삼각형 ㄷㅂㅁ은 합동이며, 쓰인 조건은 ②입니다."
      ]);
  }
  add("practice-31-original",equilateralCorners(12,4,false),equilateralCorners(18,5,true));

  function parallelogram(side,slope,height,hard) {
    const g=[30,29], r=[30+side,29], n=[30+slope,29+height], d=[30+side+slope,n[1]], m=[r[0]-slope,n[1]];
    const b=intersect(g,m,n,r), o=[r[0],n[1]];
    const pts=hard ? {"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":b,"ㅇ":o} : {"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":b};
    const picture=svg("parallelogram-matching-triangle","평행사변형 ㄱㄴㄷㄹ 안에서 선분 ㄱㅁ과 ㄴㄹ을 이은 그림",271,177,
      chain([g,n,d,r])+edges(pts,["ㄱㅁ","ㄴㄹ","ㄹㅁ"])+(hard ? path(`M${pt(r)} L${pt(o)}`,true)+rightMark(o,1,-1) : "")+
      labels(pts,{"ㄱ":[-10,-4],"ㄴ":[-12,11],"ㄷ":[10,9],"ㄹ":[9,-6],"ㅁ":[-1,15],"ㅂ":[-10,-2],"ㅇ":[0,15]}),hard ? 172 : 188);
    return item(`평행사변형 ㄱㄴㄷㄹ에서 ${hard ? "ㄹㅇ은 ㄴㄷ에 수직이며 ㅇㅁ=ㅇㄷ입니다." : "ㄹㄷ=ㄹㅁ입니다."} △ㄴㄹㄱ 외에 △ㄹㄴㄷ과 합동인 삼각형과 성립하는 조건을 모두 쓰세요.`,
      picture+list(criteria,numbers,2),"삼각형 ㅁㄱㄹ; ①, ②, ③",[
        ...(hard?["직각삼각형 ㄹㅇㅁ과 ㄹㅇㄷ은 ㄹㅇ이 공통이고 ㅇㅁ, ㅇㄷ 및 그 사이의 직각이 같으므로 합동입니다. 따라서 ㄹㅁ=ㄹㄷ입니다."]:[]),
        "이등변삼각형 ㄹㅁㄷ의 두 밑각이 같습니다. 또 ㄱㄹ과 ㄴㄷ이 평행이므로 ∠ㄹㄷㄴ=∠ㅁㄹㄱ입니다.",
        "ㄹㄷ=ㅁㄹ, ㄴㄷ=ㄱㄹ이고 그 사이의 각이 같으므로 삼각형 ㄹㄴㄷ과 삼각형 ㅁㄱㄹ은 합동입니다. 대응하는 변과 각이 모두 같으므로 ①, ②, ③이 모두 성립합니다."
      ]);
  }
  add("practice-32-original",parallelogram(150,43,99,false),parallelogram(146,55,105,true));
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {

(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS ||= {};
  const numbers = ["①","②","③","④","⑤"];
  const register = (id, build) => { pools[`5-2-u5-${id}`] = {easy:[build(false)],hard:[build(true)]}; };

  function item(prompt, sketch, answer, steps, answerVisual = "") {
    return {
      prompt:`<div data-four-up-balanced><p>${prompt}</p>${sketch}</div>`,
      answer,
      solution:`<ol>${steps.map(step=>`<li>${step}</li>`).join("")}</ol>`,
      ...(answerVisual ? {answerVisual,answerVisualStatus:"verified-reconstruction"} : {})
    };
  }

  const sum=(a,b)=>a.map((v,i)=>v+b[i]), scale=(a,n)=>a.map(v=>v*n);
  const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), same=(a,b)=>a.every((v,i)=>v===b[i]);
  const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
  const fmt=n=>Number(n.toFixed(3)), point=p=>p.map(fmt).join(",");
  const top=[0,0,1], front=[0,-1,0], right=[1,0,0];
  const directions=[top,front,right,scale(top,-1),scale(front,-1),scale(right,-1)];
  const viewBases=[[right,scale(front,-1),top],[right,scale(top,-1),front],[scale(front,-1),scale(top,-1),right]];
  const topPaperBasis=[right,front,top];
  const rotations=directions.flatMap(x=>directions.filter(y=>!dot(x,y)).map(y=>[x,y,cross(x,y)]));
  const rotate=(vector,matrix)=>sum(sum(scale(matrix[0],vector[0]),scale(matrix[1],vector[1])),scale(matrix[2],vector[2]));
  const plane=([u,v,n],x,y)=>sum(sum(scale(u,x),scale(v,y)),n);
  const corners=basis=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>plane(basis,x,y));

  const figure=(w,h,label,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="display:block;width:min(100%,410px);height:auto;margin:.25em auto"><g stroke="#222" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const rect=({x,y,w,h},fill="#fff")=>`<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" fill="${fill}"/>`;
  const polygon=(pts,fill="#fff")=>`<polygon points="${pts.map(point).join(" ")}" fill="${fill}"/>`;
  const text=(p,label,size=10)=>`<text x="${fmt(p[0])}" y="${fmt(p[1])}" text-anchor="middle" dominant-baseline="central" font-size="${size}" fill="#222" stroke="none">${label}</text>`;
  const line=(a,b,weight=1.45,dashed=false)=>`<path d="M${point(a)}L${point(b)}" stroke-width="${weight}"${dashed?' stroke-dasharray="3 2" stroke="#666"':""} fill="none"/>`;
  const circle=(p,r,fill="#fff")=>`<circle cx="${fmt(p[0])}" cy="${fmt(p[1])}" r="${r}" fill="${fill}"/>`;

  const shapes=[
    [[1,1],[1,0],[0,1],[2,1],[3,1],[1,2]],
    [[1,1],[1,0],[0,1],[2,1],[3,1],[2,2]],
    [[0,1],[0,0],[1,1],[2,1],[3,1],[2,2]],
    [[1,1],[0,0],[1,0],[2,1],[2,2],[3,2]],
    [[1,1],[0,0],[0,1],[2,1],[2,2],[3,2]],
    [[1,1],[2,0],[3,0],[2,1],[0,1],[0,2]]
  ];
  const folds=[
    [1,0,(u,v,n)=>[scale(n,-1),v,u]],[-1,0,(u,v,n)=>[n,v,scale(u,-1)]],
    [0,1,(u,v,n)=>[u,scale(n,-1),v]],[0,-1,(u,v,n)=>[u,n,scale(v,-1)]]
  ];

  function net(cells,anchor=viewBases[1],dims=[1,1,1]) {
    const length=axis=>dot(axis.map(Math.abs),dims);
    const faces=[{index:0,basis:anchor,x:0,y:0,w:length(anchor[0]),h:length(anchor[1])}];
    for(const face of faces) for(const [dx,dy,fold] of folds) {
      const index=cells.findIndex(cell=>same(cell,sum(cells[face.index],[dx,dy])));
      if(index===-1 || faces.some(one=>one.index===index)) continue;
      const basis=fold(...face.basis), w=length(basis[0]), h=length(basis[1]);
      faces.push({index,basis,w,h,x:face.x+(dx===1?face.w:dx===-1?-w:0),y:face.y+(dy===1?face.h:dy===-1?-h:0)});
    }
    if(faces.length!==6 || new Set(faces.map(f=>point(f.basis[2]))).size!==6) throw Error("Invalid solid net");
    return faces.sort((a,b)=>a.index-b.index);
  }

  function arrange(faces,x0,y0,width,height) {
    const xmin=Math.min(...faces.map(f=>f.x)), ymin=Math.min(...faces.map(f=>f.y));
    const spanX=Math.max(...faces.map(f=>f.x+f.w))-xmin, spanY=Math.max(...faces.map(f=>f.y+f.h))-ymin;
    const size=Math.min(width/spanX,height/spanY);
    return faces.map(f=>({...f,x:x0+(width-spanX*size)/2+(f.x-xmin)*size,y:y0+(height-spanY*size)/2+(f.y-ymin)*size,w:f.w*size,h:f.h*size}));
  }

  const flat=(f,p)=>[f.x+(dot(p,f.basis[0])+1)*f.w/2,f.y+(dot(p,f.basis[1])+1)*f.h/2];
  const project=([a,b,c],[x,y,z])=>[a*.72*x+b*.34*y,-b*.24*y-c*.69*z];
  function projectAt(x,y,w,h,dims) {
    const [u,v]=project([1,1,1],dims), s=Math.min(w/(2*u),h/(-2*v));
    return p=>sum([x+w/2,y+h/2],scale(project(p,dims),s));
  }

  function solid(plot, paint=()=>"", outside="") {
    return viewBases.map((basis,i)=>polygon(corners(basis).map(plot),["#fff","#fafafa","#eee"][i])).join("")
      +viewBases.map((basis,i)=>paint(plot,basis,i)).join("")+outside;
  }

  function hiddenEdges(plot) {
    const inside=[-1,1,-1], near=[[-1,1,1],[-1,-1,-1],[1,1,-1]];
    return near.map(p=>line(plot(inside),plot(p),.8,true)).join("");
  }

  function mark(plot,basis,label,segments) {
    if (!label) return "";
    const positions=[[-.55,-.61],[.55,-.61],[-.55,.61],[.55,.61]].map(([x,y])=>plot(plane(basis,x,y)));
    const distance=(p,a,b)=>{
      const axis=sum(b,scale(a,-1)), delta=sum(p,scale(a,-1));
      const t=Math.max(0,Math.min(1,dot(delta,axis)/dot(axis,axis)));
      return Math.hypot(...sum(delta,scale(axis,-t)));
    };
    const p=positions.find(p=>segments.every(([a,b])=>distance(p,plot(a),plot(b))>5)) || positions[0];
    return circle(p,4.3)+text(p,label,7);
  }

  const faceSegments=(lines,n)=>lines.filter(([axis])=>same(axis,n)).map(([,a,b])=>[a,b]);
  function faceContent(plot,basis,lines,anchors) {
    const segments=faceSegments(lines,basis[2]), label=anchors.find(([n])=>same(n,basis[2]))?.[1];
    return segments.map(([a,b])=>line(plot(a),plot(b))).join("")+mark(plot,basis,label,segments);
  }

  const visibleAnchors=[[front,"가"],[top,"나"]];
  function pair(faces,dims,netLines,solidLines,{hidden=false,wireframe=false,reverse=false,anchors=visibleAnchors}={}) {
    const layout=arrange(faces,reverse?7:108,9,reverse?190:201,96);
    const plot=projectAt(reverse?211:11,12,85,87,dims);
    const paper=layout.map(f=>rect(f)+faceContent(p=>flat(f,p),f.basis,netLines,anchors)).join("");
    const projected=solid(plot,(plot,basis)=>faceContent(plot,basis,solidLines,anchors),wireframe?hiddenEdges(plot):"");
    const back=hidden?solidLines.filter(([n])=>!viewBases.some(b=>same(n,b[2]))).map(([,a,b])=>line(plot(a),plot(b),1.1,true)).join(""):"";
    return figure(317,115,reverse?"전개도와 직육면체의 겨냥도":"직육면체의 겨냥도와 전개도",paper+projected+back);
  }

  function triangleAt(signs) {
    return signs.map((sign,axis)=>{
      const n=signs.map((v,i)=>i===axis?v:0);
      const [a,b]=[0,1,2].filter(i=>i!==axis).map(index=>signs.map((v,i)=>i===index?0:v));
      return [n,a,b];
    });
  }

  function boxTransfer(hard) {
    const dims=hard?[5,2,3]:[3,2,2.5], faces=net(hard?shapes[2]:shapes[0],viewBases[1],dims);
    const x=hard?-.42:0, y=hard?.38:0;
    const lines=[
      [top,[-1,y,1],[1,y,1]],[top,[x,-1,1],[x,1,1]],
      [scale(top,-1),[-1,y,-1],[1,y,-1]],[scale(top,-1),[x,-1,-1],[x,1,-1]],
      [front,[x,-1,-1],[x,-1,1]],[scale(front,-1),[x,1,-1],[x,1,1]],
      [right,[1,y,-1],[1,y,1]],[scale(right,-1),[-1,y,-1],[-1,y,1]]
    ];
    const given=lines.filter(([n])=>same(n,scale(top,-1)) || same(n,front));
    return item("왼쪽 직육면체의 선을 오른쪽 전개도에 옮기세요. 이미 있는 선을 포함하여 빠진 자리를 알맞게 그리세요.",
      pair(faces,dims,given,lines),"윗면과 밑면에 십자선, 네 옆면에 각각 세로선",[
        "가 면의 세로선을 윗면과 밑면의 모서리까지 이어 봅니다. 접었을 때 두 선의 끝이 같은 모서리의 같은 점에서 만나야 합니다.",
        hard?"십자선의 교점이 한가운데가 아니므로, 선 끝에서 꼭짓점까지의 거리가 같도록 윗면과 나머지 옆면의 위치를 맞춥니다.":"네 옆면에 세로선을 한 줄씩 그립니다. 윗면과 밑면에서는 두 방향의 선이 만나 십자 모양이 됩니다."
      ],pair(faces,dims,lines,lines));
  }
  register("practice-45-original",boxTransfer);

  function drawPattern(plot,basis,style) {
    const points=local=>local.map(([x,y])=>plot(plane(basis,x,y)));
    const loop=(coords,fill="none")=>polygon(points(coords),fill);
    const segment=coords=>line(...points(coords));
    const vertical=[[0,-.83],[0,.83]], horizontal=[[-.83,0],[.83,0]];
    if(style==="원") return loop(Array.from({length:24},(_,i)=>[.4*Math.cos(i*Math.PI/12),.4*Math.sin(i*Math.PI/12)]));
    if(style==="마름모") return loop([[0,-.51],[.55,0],[0,.51],[-.55,0]],"#bdbdbd");
    if(style==="삼각형") return loop([[0,-.55],[.54,.42],[-.54,.42]]);
    if(style==="별") return loop(Array.from({length:10},(_,i)=>{const r=i%2?.23:.54,t=i*Math.PI/5-Math.PI/2;return [r*Math.cos(t),r*Math.sin(t)];}));
    if(style==="정사각형") return loop([[-.38,-.38],[.38,-.38],[.38,.38],[-.38,.38]]);
    if(style==="십자") return segment(vertical)+segment(horizontal);
    if(style==="X") return segment([[-.75,-.75],[.75,.75]])+segment([[-.75,.75],[.75,-.75]]);
    if(style==="│") return segment(vertical);
    if(style==="─") return segment(horizontal);
    if(style==="세로띠") return loop([[-.16,-1],[.16,-1],[.16,1],[-.16,1]],"#777");
    if(style==="가로띠") return loop([[-1,-.16],[1,-.16],[1,.16],[-1,.16]],"#777");
    return "";
  }

  const patternNet=(faces,labels)=>faces.map((f,i)=>rect(f)+drawPattern(p=>flat(f,p),f.basis,labels[i])).join("");

  function patternFront(hard) {
    const faces=net(hard?shapes[4]:shapes[0]);
    const patterns=hard?["별","삼각형","마름모","정사각형","원","십자"]:["별","마름모","십자","원","정사각형","삼각형"];
    const rightPattern=hard?"십자":"원", topPattern="마름모";
    const matching=rotations.filter(r=>same(rotate(faces[patterns.indexOf(topPattern)].basis[2],r),top)
      && same(rotate(faces[patterns.indexOf(rightPattern)].basis[2],r),right));
    if(matching.length!==1) throw Error("Ambiguous face orientation");
    const rotation=matching[0], rotated=faces.map(({basis})=>basis.map(v=>rotate(v,rotation)));
    const description=rotated.findIndex(b=>same(b[2],front)), answer=patterns[description];
    const arranged=arrange(faces,15,9,170,95), projection=projectAt(208,14,80,83,[1,1,1]);
    const render=show=>figure(302,112,"무늬가 있는 정육면체의 전개도와 접은 정육면체",
      patternNet(arranged,patterns)+solid(projection,(plot,basis,i)=>{
        const index=rotated.findIndex(b=>same(b[2],basis[2]));
        return i===1&&!show?text(plot(front),"?",14):i===2&&hard&&!show?"":drawPattern(plot,rotated[index],patterns[index]);
      }));
    const condition=hard?"오른쪽 면은 별과 마주 보는 면입니다.":"오른쪽 면은 원입니다.";
    return item(`전개도를 접었을 때 윗면은 마름모입니다. ${condition} 앞면의 무늬는 무엇인가요?`,
      render(false),answer,[
        hard?`별과 마주 보는 무늬가 ${rightPattern}이므로 오른쪽 면에 ${rightPattern}이 오도록 합니다.`:"마름모가 위로 오도록 접고, 원이 오른쪽에 오게 돌립니다.",
        `윗면과 오른쪽 면의 위치를 모두 맞추면 앞면은 ${answer}입니다.`
      ],render(true));
  }
  register("practice-44-clarified-similar",patternFront);


  function diagonalAt(n,p) {
    return [n,p,p.map((value,i)=>n[i]?value:-value)];
  }

  function foldTriangle(hard) {
    const faces=net(hard?shapes[5]:shapes[2],hard?viewBases[2]:viewBases[1]);
    const positions=hard?[.44,-.6,.4]:[0,0,0];
    const lines=triangleAt([1,-1,1]).map(([n,a,b])=>[n,a.map((v,i)=>v===0?positions[i]:v),b.map((v,i)=>v===0?positions[i]:v)]);
    return item("왼쪽 정육면체에 그려진 세 선분을 오른쪽 전개도에 그리세요.",
      pair(faces,[1,1,1],[],lines),"전개도 세 면에 삼각형의 선을 잇는다",[
        "가와 나는 서로 다른 두 그림에서 각각 같은 면입니다. 세 선분이 있는 윗면, 앞면, 오른쪽 면을 전개도에서 찾습니다.",
        "각 선분의 두 끝을 같은 모서리에 옮겨 잇습니다. 전개도의 서로 떨어진 위치라도 접었을 때 모서리를 공유하면 선분의 끝이 연결됩니다."
      ],pair(faces,[1,1,1],lines,lines));
  }
  register("practice-35-original",foldTriangle);

  function cornerDiagonals(hard) {
    const anchor=hard?top:right;
    const faces=net(hard?shapes[4]:shapes[0],hard?topPaperBasis:viewBases[2]);
    const lines=[top,front,right].map(n=>diagonalAt(n,[1,-1,1]));
    const given=lines.filter(([n])=>same(n,anchor));
    const anchors=[[anchor,"가"],[hard?front:top,"나"]];
    return item("왼쪽 정육면체에서 세 면의 대각선이 한 꼭짓점에서 만납니다. 오른쪽 전개도의 나머지 두 면에 선분을 그리세요.",
      pair(faces,[1,1,1],given,lines,{anchors}),"전개도에 두 대각선을 추가",[
        "두 그림에서 가 면과 나 면을 각각 맞춥니다. 가 면에 이미 그린 대각선에서 세 선이 만나는 꼭짓점을 확인합니다.",
        "이 꼭짓점에서 만나는 나머지 두 면에 같은 꼭짓점을 끝으로 하는 대각선을 각각 그립니다."
      ],pair(faces,[1,1,1],lines,lines,{anchors}));
  }
  register("practice-37-original",cornerDiagonals);

  const parityLines=parity=>directions.map(n=>{
    const endpoint=[-1,-1,-1].map((v,i)=>n[i]||v);
    if(endpoint.reduce((a,b)=>a*b)!==parity) endpoint[n.findIndex(v=>!v)]*=-1;
    return diagonalAt(n,endpoint);
  });

  function unfoldedTape(hard) {
    const faces=net(hard?shapes[3]:shapes[1]);
    const lines=parityLines(hard?-1:1), given=lines.filter(([n])=>same(n,top)||(!hard&&same(n,front)));
    return item("전개도의 선은 정육면체에 붙인 테이프 자리입니다. 접었을 때 남은 테이프 자리를 겨냥도에 그리세요. 숨은 면의 선은 점선으로 그리세요.",
      pair(faces,[1,1,1],lines,given,{reverse:true,wireframe:true}),"보이는 세 면의 선과 숨은 세 면의 선을 잇는다",[
        "전개도를 접어 가 면과 나 면을 겨냥도의 가 면과 나 면에 각각 맞춥니다.",
        "한 면씩 대각선의 두 끝이 닿는 꼭짓점을 옮겨 연결합니다. 위·앞·오른쪽 면에서는 실선, 가려진 면에서는 점선으로 표시합니다."
      ],pair(faces,[1,1,1],lines,lines,{reverse:true,hidden:true,wireframe:true}));
  }
  register("practice-38-original",unfoldedTape);

  const cornerNames=["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅅ","ㅇ"];
  const namedCorners=[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]];
  const cornerName=p=>cornerNames[namedCorners.findIndex(c=>same(c,p))];

  function namedSolidVertices(plot,includeHidden=false) {
    const offsets=[[-9,-6],[includeHidden?7:-7,-4],[8,-8],[0,-9],[-8,6],[2,8],[9,5],[8,-8]];
    return namedCorners.slice(0,includeHidden?8:7).map((p,i)=>text(sum(plot(p),offsets[i]),cornerNames[i],10)).join("");
  }

  function fourFaceLine(hard) {
    const dims=hard?[4,2,3]:[4,2,2.4];
    const faces=net(hard?shapes[1]:shapes[2],viewBases[1],dims);
    const around=hard?[0,2,7,5]:[1,3,4,6];
    const lines=around.map((index,i)=>{
      const a=namedCorners[index], b=namedCorners[around[(i+1)%4]], n=a.map((v,j)=>v===b[j]?v:0);
      return [n,a,b];
    });
    const given=lines.slice(0,1);
    const remaining=lines.slice(1).map(([,a,b])=>cornerName(a)+cornerName(b));
    const render=(complete)=>{
      const netLines=complete?lines:given;
      const laid=arrange(faces,116,10,188,89), plot=projectAt(19,14,82,81,dims);
      const shown=solid(plot,(p,basis)=>faceContent(p,basis,lines,visibleAnchors),hiddenEdges(plot));
      const dashed=lines.filter(([n])=>!viewBases.some(b=>same(b[2],n))).map(([,a,b])=>line(plot(a),plot(b),1.4,true)).join("");
      const paper=laid.map(f=>rect(f)+faceContent(p=>flat(f,p),f.basis,netLines,visibleAnchors)).join("");
      return figure(317,110,"직육면체 겨냥도의 선을 옮길 전개도",paper+shown+dashed+namedSolidVertices(plot,true));
    };
    return item("직육면체에 그어진 선을 오른쪽 전개도로 옮기세요. 점선은 보이지 않는 면에 그어진 선입니다.",
      render(false),`${remaining.join(", ")} 추가`,[
        "전개도를 접었을 때 선분의 두 끝이 어느 면의 어느 꼭짓점에 놓이는지 겨냥도와 비교합니다.",
        "이미 그려진 한 선분에 이어, 접었을 때 그 끝이 같은 꼭짓점에서 만나도록 나머지 세 면에 대각선을 하나씩 그립니다."
      ],render(true));
  }
  register("practice-39-original",fourFaceLine);

  function midpointTransfer(hard) {
    const faces=net(hard?shapes[5]:shapes[2],hard?viewBases[2]:viewBases[1]);
    const visit=[front,top,right,scale(front,-1),scale(top,-1),scale(right,-1)];
    const lines=hard?visit.map((n,i)=>[n,sum(n,visit[(i+5)%6]),sum(n,visit[(i+1)%6])]):triangleAt([1,-1,1]);
    return item("전개도에서 선분의 끝은 모두 변의 한가운데에 있습니다. 접었을 때 보이는 세 면에 알맞은 선을 그려 보세요.",
      pair(faces,[1,1,1],lines,[],{reverse:true}),"풀이 그림 참고",[
        "가 면과 나 면을 맞추어 앞면과 윗면을 확인한 뒤 오른쪽 면을 찾습니다.",
        hard?"전개도를 접으며 세 면의 선분이 지나가는 모서리를 하나씩 확인합니다. 같은 모서리에 닿는 두 선분은 그 모서리의 한가운데에서 만납니다.":
          "전개도에서 접힌 모서리를 기준으로 선의 양 끝을 옮깁니다. 보이는 세 선분은 모서리의 한가운데를 지나 이어집니다."
      ],pair(faces,[1,1,1],lines,lines,{reverse:true}));
  }
  register("practice-40-midpoint-practice",midpointTransfer);


  function joinedNets(hard) {
    const cells=hard?[
      [[0,0],[-1,-1],[0,-1],[-2,-1],[-2,-2],[-3,-2]],
      [[1,0],[2,1],[1,1],[3,1],[3,2],[4,2]]
    ]:[
      [[0,0],[-1,0],[-2,0],[-1,1],[-1,-1],[-1,-2]],
      [[1,0],[2,-1],[3,-1],[2,-2],[2,0],[2,1]]
    ];
    const labels=hard?[["나","라","다","마","가","바"],["사","카","차","아","자","타"]]:
      [["가","나","바","다","라","마"],["자","사","아","차","카","타"]];
    const folded=cells.map(set=>net(set,topPaperBasis));
    const touching=[right,scale(right,-1)].map((n,i)=>folded[i].findIndex(f=>same(f.basis[2],n)));
    const answer=touching.map((index,i)=>labels[i][index]);
    const laid=arrange(cells.flatMap(set=>set.map(([x,y])=>({x,y,w:1,h:1}))),12,8,286,114);
    const drawing=(show)=>figure(310,130,"두 정육면체의 전개도를 바닥면 변 하나로 이어 붙인 그림",laid.map((r,i)=>{
      const set=Math.floor(i/6), index=i%6;
      return rect(r,show&&touching[set]===index?"#bbb":set?"#eee":"#fff")+text([r.x+r.w/2,r.y+r.h/2],labels[set][index],12);
    }).join(""));
    return item(`흰색과 회색은 각각 정육면체 전개도입니다. ${labels[0][0]}와 ${labels[1][0]}에 해당하는 면이 바닥에 놓이게 접을 때 서로 맞닿는 두 면의 이름을 쓰세요.`,
      drawing(false),answer.join("와 "),[
        "두 바닥면이 공유하는 변은 접고 난 뒤에도 같은 위치에 남습니다. 그 변에서 수직으로 올라가는 두 옆면끼리 맞닿습니다.",
        hard?"바닥면에 직접 붙은 면부터 하나씩 접어, 공유한 변 위에 놓이는 면까지 따라갑니다.":"공유한 변의 반대쪽에 서는 옆면과 마주 보는 면을 각각 찾습니다.",
        `두 정육면체에서 맞닿는 면은 ${answer.join("와 ")}입니다.`
      ],drawing(true));
  }
  register("e2-mission-4",joinedNets);

  function vertexMatch(hard) {
    const faces=net(hard?shapes[4]:shapes[0],hard?viewBases[2]:viewBases[1]);
    const laid=arrange(faces,117,18,181,80), projection=projectAt(19,18,61,78,[1,1,1]);
    const eligible=laid.flatMap(face=>corners(face.basis).map((vertex,i)=>{
      const p=flat(face,vertex), u=i===0||i===3?-1:1, v=i<2?-1:1;
      return {p,vertex,label:[p[0]+u*8,p[1]+v*8]};
    }));
    const exposed=eligible.filter(f=>eligible.filter(g=>Math.hypot(...sum(f.p,scale(g.p,-1)))<.003).length===1
      && !same(f.vertex,[-1,1,-1]) && !laid.some(r=>f.label[0]>r.x-3&&f.label[0]<r.x+r.w+3&&f.label[1]>r.y-3&&f.label[1]<r.y+r.h+3))
      .sort((a,b)=>a.p[0]-b.p[0]||a.p[1]-b.p[1]);
    const blanks=(hard?[0,1,3,6]:[0,2,3,4]).map(i=>exposed[i]);
    const answers=blanks.map(({vertex})=>cornerName(vertex));
    const draw=show=>figure(317,117,"꼭짓점 기호를 붙인 정육면체와 빈칸 네 개가 있는 전개도",
      solid(projection,(p,basis)=>faceContent(p,basis,[],visibleAnchors))+
      namedSolidVertices(projection)+
      laid.map(f=>rect(f)+faceContent(p=>flat(f,p),f.basis,[],visibleAnchors)).join("")+
      blanks.map(({p,label},i)=>line(p,label,.75)+circle(label,5.4)+text(label,show?answers[i]:numbers[i],9)).join(""));
    return item("겨냥도를 보고 전개도에 표시한 ①부터 ④까지의 꼭짓점 기호를 차례로 쓰세요.",
      draw(false),answers.map((v,i)=>`${numbers[i]} ${v}`).join(", "),[
        "두 그림에서 가 면끼리, 나 면끼리 맞춘 다음 이어진 모서리를 기준으로 전개도를 접습니다.",
        `${numbers.slice(0,4).map((label,i)=>`${label}은 ${answers[i]}`).join(", ")}입니다.`
      ],draw(true));
  }
  register("practice-33-original",vertexMatch);

  function looseEdges(faces) {
    const all=faces.flatMap(f=>corners(f.basis).map((a,i,vertices)=>{
      const b=vertices[(i+1)%4], p=flat(f,a), q=flat(f,b);
      return {a,b,p,q,f,i, key:[point(p),point(q)].sort().join("/")};
    }));
    return all.filter(edge=>all.filter(other=>other.key===edge.key).length===1);
  }

  function matchingEdge(hard) {
    const dims=hard?[5,2,4]:[4,2,3], faces=net(hard?shapes[1]:shapes[2],viewBases[1],dims);
    const laid=arrange(faces,25,18,264,85);
    const edges=looseEdges(laid);
    const target=edges.find(e=>same(e.f.basis[2],hard?scale(right,-1):top)&&e.i===(hard?3:0));
    const match=edges.find(e=>e!==target&&[e.a,e.b].some(v=>same(v,target.a))&&[e.a,e.b].some(v=>same(v,target.b)));
    const disjoint=(a,b)=>[a.p,a.q].every(p=>[b.p,b.q].every(q=>Math.hypot(...sum(p,scale(q,-1)))>.003));
    const outward=[[0,-1],[1,0],[0,1],[-1,0]];
    const positions=[];
    const used=[];
    function labelEdge(e) {
      if (used.some(other=>!disjoint(e,other))) return false;
      const normal=outward[e.i], axis=[-normal[1],normal[0]];
      const reserved=positions.flat();
      const labelAt=(p,q)=>{
        const sign=Math.sign(dot(sum(p,scale(q,-1)),axis));
        return [0,3,6,9,12].flatMap(side=>[8,12,16].map(away=>sum(sum(p,scale(normal,away)),scale(axis,sign*side))))
          .find(([x,y])=>x>7&&x<309&&y>7&&y<118
            && !laid.some(r=>x>r.x-4&&x<r.x+r.w+4&&y>r.y-4&&y<r.y+r.h+4)
            && reserved.every(r=>Math.hypot(...sum([x,y],scale(r,-1)))>=12));
      };
      const a=labelAt(e.p,e.q), b=labelAt(e.q,e.p);
      if(!a||!b||Math.hypot(...sum(a,scale(b,-1)))<11) return false;
      used.push(e);positions.push([a,b]);
      return true;
    }
    labelEdge(target);
    labelEdge(match);
    for (const edge of edges) {
      if(used.length<4) labelEdge(edge);
    }
    if (used.length!==4||used[0]!==target||used[1]!==match) throw Error("Unable to label edge choices");
    const labels=hard?["ㄴㅁ","ㄱㅂ","ㄷㅅ","ㄹㅇ"]:["ㄱㄹ","ㄷㅎ","ㄴㅂ","ㅁㅅ"];
    const answer=labels[1], order=hard?[2,3,1]:[3,1,2];
    function rendering(highlight) {
      return figure(316,125,"맞닿는 선분을 찾기 위한 직육면체 전개도",laid.map(f=>rect(f)).join("")
        +used.map((e,i)=>{
          const [t,u]=positions[i];
          const pointer=(corner,label)=>line(corner,sum(corner,scale(sum(label,scale(corner,-1)),.52)),.75);
          return line(e.p,e.q,highlight&&i<2?2.6:1.2)+pointer(e.p,t)+pointer(e.q,u)+text(t,labels[i][0],10)+text(u,labels[i][1],10);
        }).join(""));
    }
    const choices=`<div style="display:flex;flex-wrap:wrap;gap:.2em .9em">${order.map((i,j)=>`<span>${numbers[j]} 선분 ${labels[i]}</span>`).join("")}</div>`;
    return item(`전개도를 접어 직육면체를 만들 때 선분 ${labels[0]}과 맞닿는 선분을 고르세요.`,
      rendering(false)+choices,`선분 ${answer}`,[
        "직육면체의 옆면을 차례로 둘러 세운 다음 윗면을 덮습니다.",
        hard?`네 옆면이 상자를 한 바퀴 둘러싸면 옆면 띠의 양 끝이 만납니다. 왼쪽 끝의 선분 ${labels[0]}과 오른쪽 끝의 선분 ${answer}의 양 끝점이 각각 일치합니다.`:
          `윗면의 선분 ${labels[0]}을 모서리까지 접어 내리면 정답인 선분 ${answer}와 양 끝이 각각 맞닿습니다.`
      ],rendering(true));
  }
  register("practice-34-original",matchingEdge);


  function arrow(plot,basis,dir) {
    const p=plot(plane(basis,dir[0]*-.53,dir[1]*-.53)), q=plot(plane(basis,dir[0]*.53,dir[1]*.53));
    const delta=sum(q,scale(p,-1)), length=Math.hypot(...delta);
    const middle=sum(q,scale(delta,-4.5/length)), wing=scale([-delta[1],delta[0]],2.5/length);
    return line(p,q,1.55)+line(sum(middle,wing),q,1.35)+line(q,sum(middle,scale(wing,-1)),1.35);
  }

  function arrowOnSolid(hard) {
    const faces=net(hard?shapes[3]:shapes[1]);
    const options=[[-1,-1],[1,-1],[1,1],[-1,1],[1,0],[0,-1],[-1,0],[0,1]];
    const aligned=(rot,marks)=>viewBases.map(basis=>{
      const face=faces.find(f=>same(rotate(f.basis[2],rot),basis[2]));
      const [x,y]=marks[face.index];
      const dir=rotate(sum(scale(face.basis[0],x),scale(face.basis[1],y)),rot);
      return {index:face.index,local:[dot(dir,basis[0]),dot(dir,basis[1])]};
    });
    let selected, marks;
    let seed=hard?471:438;
    for (let attempt=0;attempt<200&&!selected;attempt++) {
      marks=faces.map((_,i)=>{
        seed=(seed*1664525+1013904223)>>>0;
        return options[(((seed>>>16)%4)+(!hard&&i===4?4:0))];
      });
      const views=rotations.map(r=>aligned(r,marks));
      selected=views.find(view=>view[2].local.every(Boolean)
        &&(hard?!same(view[2].local,[1,1]):view[0].index===4&&!same(view[2].local,[-1,-1]))
        &&views.filter(other=>same(view[0].local,other[0].local)&&same(view[1].local,other[1].local)).length===1);
    }
    if(!selected) throw Error("Ambiguous arrow placement");
    const [x,y]=selected[2].local;
    const to=point([x,y]), order=["-1,-1","1,-1","1,1","-1,1"], labels=["ㄱ","ㄴ","ㄷ","ㄹ"];
    const end=order.indexOf(to), start=(end+2)%4;
    const answer=`${labels[start]} 쪽에서 ${labels[end]} 쪽으로 향하는 화살표`;
    const laid=arrange(faces,9,7,171,90), projection=projectAt(202,12,83,79,[1,1,1]);
    const rendering=show=>figure(313,111,"화살표 여섯 개를 그린 전개도와 오른쪽 면을 채울 정육면체",
      laid.map((f,i)=>rect(f,show&&i===selected[2].index?"#ddd":"#fff")+arrow(p=>flat(f,p),f.basis,marks[i])).join("")
      +solid(projection,(plot,basis,i)=>i!==2||show?arrow(plot,basis,selected[i].local):"")
      +corners(viewBases[2]).map((vertex,i)=>text(sum(projection(vertex),[[-7,6],[7,-6],[8,4],[1,9]][i]),labels[i],9)).join(""));
    return item("왼쪽 전개도를 화살표가 바깥쪽에 오도록 접었습니다. 오른쪽 그림에서 ㄱㄴㄷㄹ 면의 화살표를 그리세요.",
      rendering(false),answer,[
        "접을 때 화살표가 오른쪽 그림의 윗면과 앞면에 보이는 방향을 비교합니다. 두 화살표가 동시에 같은 방향이 되는 위치에 전개도를 놓습니다.",
        `이 위치에서 오른쪽 면의 화살표는 ${labels[start]}에서 ${labels[end]}로 향합니다.`
      ],rendering(true));
  }
  register("practice-43-original",arrowOnSolid);

  function patternAt(face, globalAxis, verticalStyle, horizontalStyle) {
    return Math.abs(dot(face.basis[1],globalAxis))===1?verticalStyle:horizontalStyle;
  }

  function stripeChoices(hard) {
    const correct=hard?3:1;
    const variants=n=>n===correct?[0,0]:hard?[[1,0],[0,1],[1,1],[0,0],[1,0]][n]:n===4?[1,1]:[1,n%2];
    const patterns=Array.from({length:5},(_,i)=>{
      const faces=net(shapes[(i+(hard?2:0))%shapes.length]);
      const [a,b]=variants(i);
      const stripeNormals=hard?[front,i%2?right:scale(right,-1)]:
        i===0?[front,scale(front,-1)]:i===2?[front,scale(top,-1)]:[front,right];
      const labels=faces.map(f=>{
        const normal=f.basis[2], index=stripeNormals.findIndex(n=>same(n,normal));
        if(same(normal,top)) return "마름모";
        if(index===-1) return "";
        const stripeAxis=[a,b][index]?(Math.abs(normal[2])?right:cross(top,normal)):top;
        return patternAt(f,stripeAxis,"세로띠","가로띠");
      });
      const valid=rotations.some(rotation=>{
        const mapped=faces.map((f,index)=>({rotation:f.basis.map(v=>rotate(v,rotation)),label:labels[index]}));
        const views=viewBases.map(basis=>mapped.find(m=>same(m.rotation[2],basis[2])));
        return views[0].label==="마름모" && views.slice(1).every(({rotation,label})=>
          (label==="세로띠"&&Math.abs(rotation[1][2])===1)||(label==="가로띠"&&Math.abs(rotation[0][2])===1));
      });
      if(valid!==(i===correct)) throw Error("Stripe distractor is valid");
      return {faces,labels};
    });
    const folded=solid(projectAt(125,3,64,46,[1,1,1]),(plot,basis,i)=>drawPattern(plot,basis,i===0?"마름모":"세로띠"));
    const rendering=show=>figure(317,157,"마름모와 띠가 있는 정육면체 및 다섯 가지 전개도 보기",
      folded+patterns.map(({faces,labels},i)=>{
        const col=i%3, row=Math.floor(i/3), x=9+col*103, y=58+row*48;
        const laid=arrange(faces,x+13,y,83,39);
        const mark=text([x+6,y+19],numbers[i],13);
        return (show&&i===correct?rect({x,y:y-2,w:97,h:44},"#eee"):"")+patternNet(laid,labels)+mark;
      }).join(""));
    return item("윗면에 마름모가 있고, 보이는 두 옆면에 세로띠가 있는 상자의 전개도를 고르세요.",
      rendering(false),numbers[correct],[
        "마름모가 있는 면을 위로 놓고 접으면 세로띠는 윗면과 밑면을 잇는 방향으로 놓여야 합니다.",
        hard?"띠 두 개가 같은 방향으로 서는지, 그 두 면이 윗면의 모서리를 사이에 두고 서로 이웃하는지도 확인합니다.":"띠가 있는 두 면은 서로 마주 보는 면이 아니라 모서리를 함께 쓰는 면이어야 합니다.",
        `두 조건을 만족하는 전개도는 ${numbers[correct]}입니다.`
      ],rendering(true));
  }
  register("practice-47-original",stripeChoices);

  function cubeChoices(hard) {
    const faces=net(hard?shapes[5]:shapes[2]);
    const labels=hard?["│","원","─","X","십자",""]:["X","원","─","│","십자",""];
    const valid=rotations.map(rotation=>viewBases.map(view=>{
      const face=faces.find(f=>same(rotate(f.basis[2],rotation),view[2]));
      const kind=labels[face.index];
      if(kind!=="│"&&kind!=="─") return kind;
      const axis=rotate(face.basis[kind==="│"?1:0],rotation);
      return Math.abs(dot(axis,view[1]))===1?"│":"─";
    }));
    const answer=hard?3:1;
    const expected=valid.find(row=>hard?row[0]==="원"&&row.includes("십자")&&row.includes("│"):
      row[0]==="원"&&row.includes("X")&&(row.includes("│")||row.includes("─")));
    if(!expected) throw Error("Cannot build cube option");
    const flip=label=>label==="│"?"─":label==="─"?"│":label;
    const single=expected.findIndex(label=>label==="│"||label==="─");
    const other=expected.findIndex((label,i)=>i!==single&&(label==="│"||label==="─"));
    const candidates=[
      expected.map((v,i)=>i===single?flip(v):v),
      expected.map((v,i)=>i===0?"십자":v),
      expected.map((v,i)=>i===other?flip(v):i===0&&other===-1?"":v),
      [expected[0],expected[2],expected[1]]
    ];
    const incorrect=candidates.filter((v,i)=>!valid.some(row=>same(v,row))&&!candidates.slice(0,i).some(row=>same(v,row)));
    for (const v of [["원","십자","X"],["X","원","X"],["─","─","원"],["십자","X","원"]]) {
      if(incorrect.length<4&&!valid.some(row=>same(v,row))&&!incorrect.some(row=>same(v,row))) incorrect.push(v);
    }
    const options=[...incorrect.slice(0,4)];options.splice(answer,0,expected);
    if(options.length!==5 || options.filter(option=>valid.some(v=>same(option,v))).length!==1) throw Error("Invalid patterned cube options");
    const rendered=show=>figure(317,128,"여섯 가지 무늬가 있는 전개도와 접힌 정육면체 다섯 개",
      patternNet(arrange(faces,83,2,150,56),labels)+options.map((option,i)=>{
        const x=7+i*62;
        return (show&&i===answer?rect({x:x-2,y:64,w:59,h:61},"#eee"):"")
          +solid(projectAt(x+6,67,44,45,[1,1,1]),(plot,basis,j)=>drawPattern(plot,basis,option[j]))
          +text([x+28,119],numbers[i],12);
      }).join(""));
    return item("전개도를 접을 때 나올 수 있는 정육면체를 고르세요. 무늬의 방향도 비교하세요.",
      rendered(false),numbers[answer],[
        "서로 마주 보는 두 면의 무늬는 한 그림에서 이웃한 두 면에 동시에 나타날 수 없습니다.",
        `나머지 보기에서는 윗면과 앞면의 무늬를 기준으로 돌려 보고, 세로선과 가로선의 방향까지 비교하면 ${numbers[answer]}만 가능합니다.`
      ],rendered(true));
  }
  register("practice-48-original",cubeChoices);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 5-2 직육면체: 기준이 한 문항인 유형의 난이도별 새 문항.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const sum = values => values.reduce((total, value) => total + value, 0);
  const offsets = [[0, 0, 1], [0, 0, -1], [0, -1, 0], [0, 1, 0], [1, 0, 0], [-1, 0, 0]];
  const across = [1, 0, 3, 2, 5, 4];
  const faces = ["윗면", "바닥면", "앞면", "뒷면", "오른쪽 면", "왼쪽 면"];
  const turns = {
    R: [5, 4, 2, 3, 0, 1], L: [4, 5, 2, 3, 1, 0],
    F: [3, 2, 0, 1, 4, 5], B: [2, 3, 1, 0, 4, 5]
  };
  const turn = (die, move) => turns[move].map(index => die[index]);
  const at = (cell, vector) => cell.map((value, index) => value + vector[index]);
  const key = cell => cell.join(",");
  const standard = ([u, f, r], pairSum = 7) => [u, pairSum - u, f, pairSum - f, r, pairSum - r];
  const codeOf = ([x, y, z]) => x - y + z;
  const opposite = (die, n) => die[across[die.indexOf(n)]];
  const pairs = die => [0, 2, 4].map(i => `${die[i]}와 ${die[i + 1]}`).join(", ");

  function allOrientations(die) {
    const candidates = [die];
    const found = new Set([key(die)]);
    for (let i = 0; i < candidates.length; i++) {
      for (const move of ["R", "F"]) {
        const next = turn(candidates[i], move);
        if (!found.has(key(next))) {
          found.add(key(next));
          candidates.push(next);
        }
      }
    }
    return candidates;
  }

  function svg(width, height, description, body, attrs = "") {
    return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${description}" ${attrs} style="display:block;width:min(100%,${width}px);height:auto;margin:4px auto 0;color:#222">${body}</svg>`;
  }

  function label(x, y, text, size = 12) {
    return `<text x="${x}" y="${y}" dominant-baseline="middle" text-anchor="middle" font-size="${size}" fill="#222" stroke="none">${text}</text>`;
  }

  function item(prompt, figure, answer, steps, answerVisual = null, answerVisualStatus = "verified-reconstruction") {
    return {
      prompt: `<div data-four-up-balanced><p>${prompt}</p>${figure}</div>`,
      answer: String(answer),
      solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`,
      ...(answerVisual ? { answerVisual, answerVisualRequired: true, answerVisualStatus } : {})
    };
  }

  function add(id, build, easy, hard) {
    pools[`5-2-u5-${id}`] = {easy: [build(...easy)], hard: [build(...hard)]};
  }

  function block(cells, markings = [], heading = "", step = 25) {
    const marked = new Map(markings.map(([point, face, value]) => [`${key(point)}|${face}`, value]));
    const coords = new Set(cells.map(key));
    const corners = {
      0: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]],
      2: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]],
      4: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]
    };
    const project = ([x, y, z]) => [step * (x + y * .56), -step * (z + y * .42)];
    const polygons = cells.flatMap(cell => [0, 2, 4].filter(i => !coords.has(key(at(cell, offsets[i])))).map(i => ({
      cell, index: i, points: corners[i].map(vertex => project(at(cell, vertex))),
      value: marked.get(`${key(cell)}|${i}`)
    })));
    const allPoints = polygons.flatMap(p => p.points);
    const xmin = Math.min(...allPoints.map(([x]) => x));
    const ymin = Math.min(...allPoints.map(([, y]) => y));
    const width = Math.ceil(Math.max(...allPoints.map(([x]) => x)) - xmin) + 18;
    const height = Math.ceil(Math.max(...allPoints.map(([, y]) => y)) - ymin) + (heading ? 27 : 15);
    const translate = ([x, y]) => [+(x - xmin + 9).toFixed(2), +(y - ymin + (heading ? 20 : 7)).toFixed(2)];
    const figure = polygons.sort((a, b) => codeOf(a.cell) - codeOf(b.cell)).map(({cell, index, points, value}) => {
      const plot = points.map(translate);
      const x = sum(plot.map(p => p[0])) / 4;
      const y = sum(plot.map(p => p[1])) / 4;
      const fill = {0: "#fff", 2: "#f4f4f4", 4: "#e1e1e1"}[index];
      const shape = `<polygon points="${plot.map(p => p.join(",")).join(" ")}" fill="${fill}" stroke="#333" stroke-width="1" stroke-linejoin="round" data-cube="${key(cell)}" data-face="${index}"/>`;
      return shape + (value === undefined ? "" : label(x, y+.5, value, step >= 23 ? 12 : 10));
    }).join("");
    const text = `${heading ? heading + ". " : ""}정육면체 ${cells.length}개. ${markings.map(([p, face, value]) => `${key(p)} ${faces[face]} ${value}`).join(", ")}`;
    return svg(width, height, text, (heading ? label(width / 2, 8, heading, 10) : "") + figure);
  }

  const group = (...figures) => `<div style="display:flex;align-items:center;flex-wrap:wrap;justify-content:center;gap:4px 9px">${figures.join("")}</div>`;
  const displayDie = (die, heading) => block([[0, 0, 0]], [0, 2, 4].map(i => [[0, 0, 0], i, die[i]]), heading, 27);
  const stack = height => Array.from({length: height}, (_, z) => [0, 0, z]);
  const box = (width, depth, height) => Array.from({length: width}, (_, x) =>
    Array.from({length: depth}, (_, y) => Array.from({length: height}, (_, z) => [x, y, z]))).flat(2);

  function visible(cells, dies) {
    const occupied = new Set(cells.map(key));
    return cells.flatMap((p, i) => [0, 2, 4].filter(face => !occupied.has(key(at(p, offsets[face])))).map(face => [p, face, dies[i][face]]));
  }

  function q51(reference, anchorFront, anchorRight, count, anchorIndex) {
    const die = standard(reference);
    const anchor = allOrientations(die).find(d => d[2] === anchorFront && d[4] === anchorRight);
    const anchorTop = anchor[0];
    const rows = Array.from({length: count - anchorIndex}, (_, index) => index % 2 ? 7 - anchorTop : anchorTop);
    const result = rows.at(-1);
    const cells = stack(count);
    const remarks = [[cells[anchorIndex], 2, anchorFront], [cells[anchorIndex], 4, anchorRight], [cells.at(-1), 0, "㉠"]];
    return item(`왼쪽과 같은 주사위 ${count}개를 쌓았습니다. 닿는 두 면의 눈 수는 항상 같고, 한 주사위에서 마주 보는 두 면의 눈 수의 합은 7입니다. 맨 위 ㉠의 눈 수는 얼마입니까?`,
      group(displayDie(die, "같은 주사위"), block(cells, remarks, "쌓은 모습", 18)), result, [
        `왼쪽 주사위를 돌려 앞면을 ${anchorFront}, 오른쪽 면을 ${anchorRight}로 맞추면 그림에 수가 적힌 주사위의 윗면은 ${anchorTop}입니다.`,
        `그 위에 닿는 면이 ${anchorTop}이면 그 주사위의 윗면은 7 − ${anchorTop} = ${7 - anchorTop}입니다.`,
        `그림에 수가 적힌 주사위부터 한 층씩 올라가면 각 윗면의 눈 수는 ${rows.join(", ")}입니다.`
      ]);
  }

  add("practice-51-original", q51, [[2, 1, 4], 1, 4, 3, 0], [[3, 1, 2], 6, 2, 6, 1]);

  function contactBlock(w, d, h) {
    const contacts = [(w - 1) * d * h, w * (d - 1) * h, w * d * (h - 1)];
    const die = standard([1, 2, 3]);
    return item(`주사위 ${w * d * h}개를 모두 같은 방향으로 놓고 그림처럼 붙였습니다. 한 주사위에서 마주 보는 두 면의 눈 수의 합은 7입니다. 서로 맞닿은 면의 눈 수를 모두 더하면 얼마입니까?`,
      block(box(w, d, h), visible(box(w, d, h), box(w, d, h).map(() => die)), "같은 방향"), 7 * sum(contacts), [
        "같은 방향으로 붙였으므로 맞닿은 면의 눈 수의 합은 한 주사위에서 마주 보는 두 면의 합과 같은 7입니다.",
        `좌우로 붙은 곳은 ${w - 1} × ${d} × ${h} = ${contacts[0]}곳, 앞뒤로 붙은 곳은 ${w} × ${d - 1} × ${h} = ${contacts[1]}곳, 위아래로 붙은 곳은 ${w} × ${d} × ${h - 1} = ${contacts[2]}곳입니다.`,
        `(${contacts.join(" + ")}) × 7 = ${7 * sum(contacts)}입니다.`
      ]);
  }

  add("practice-52-original", contactBlock, [2, 2, 1], [3, 2, 2]);

  function concealedStack(die, rotations, pairTotal) {
    const orientations = allOrientations(die);
    const chosen = rotations.map(index => orientations[index]);
    const cells = stack(chosen.length);
    const markings = visible(cells, chosen);
    const contacts = chosen.slice(1).map((upper, i) => [chosen[i][0], upper[1]]);
    return item(`마주 보는 두 면의 수의 합이 ${pairTotal}인 같은 주사위 ${cells.length}개를 그림과 같이 쌓았습니다. 주사위끼리 맞닿은 면에 쓰인 수를 모두 더하면 얼마입니까?`,
      block(cells, markings, "쌓은 주사위", 27), sum(contacts.flat()), [
        `맨 위 주사위에서 보이는 면은 위 ${chosen.at(-1)[0]}, 앞 ${chosen.at(-1)[2]}, 오른쪽 ${chosen.at(-1)[4]}입니다. 각각 맞은편에는 ${pairTotal}에서 이 수를 뺀 값이 있습니다.`,
        `맨 위 주사위를 기준으로 각 주사위의 앞면과 오른쪽 면을 맞춰 돌려 보면 윗면은 아래부터 ${chosen.map(d => d[0]).join(", ")}, 바닥면은 ${chosen.map(d => d[1]).join(", ")}입니다.`,
        `맞닿은 두 면씩 아래부터 더하면 ${contacts.map(p => `(${p.join(" + ")})`).join(" + ")} = ${sum(contacts.flat())}입니다.`
      ]);
  }

  add("practice-57-original", concealedStack,
    [[11, 13, 10, 14, 9, 15], [8, 0], 24],
    [[13, 18, 16, 15, 17, 14], [7, 12, 0], 31]);

  function wall(cells, seeds) {
    const choices = allOrientations(standard([1, 2, 3]));
    const markings = visible(cells, seeds.map(i => choices[i]));
    const shown = sum(markings.map(mark => mark[2]));
    return item(`주사위 ${cells.length}개를 그림과 같이 쌓았습니다. 마주 보는 두 면의 눈 수의 합은 7입니다. 그림에서 보이지 않는 모든 면의 눈 수를 더하면 얼마입니까? 주사위끼리 닿아 보이지 않는 면도 포함합니다.`,
      block(cells, markings, "쌓은 모양"), 21 * cells.length - shown, [
        `한 주사위에서 마주 보는 면이 세 쌍이므로 여섯 면의 눈 수의 합은 7 × 3 = 21입니다. ${cells.length}개 전체는 ${21 * cells.length}입니다.`,
        `그림에서 보이는 면의 눈 수를 더하면 ${markings.map(mark => mark[2]).join(" + ")} = ${shown}입니다.`,
        `전체 눈 수에서 보이는 면의 눈 수를 빼면 ${21 * cells.length} − ${shown} = ${21 * cells.length - shown}입니다.`
      ]);
  }

  add("e4-mission-4", wall,
    [[[0, 0, 0], [1, 0, 0], [1, 0, 1]], [0, 1, 2]],
    [[[0, 0, 0], [1, 0, 0], [2, 0, 0], [1, 0, 1], [2, 0, 1]], [4, 8, 9, 15, 20]]);

  function net(die) {
    const positions = [[1, 1], [1, 3], [1, 2], [1, 0], [2, 1], [0, 1]];
    const cells = positions.map(([col, row], i) => {
      const x = 6 + col * 21;
      const y = 20 + row * 21;
      return `<rect x="${x}" y="${y}" width="21" height="21" fill="#fff" stroke="#444" stroke-width="1" data-net="${col},${row}"/>${label(x + 10.5, y + 10.5, die[i])}`;
    }).join("");
    return svg(76, 109, `정육면체 전개도. ${positions.map(([x, y], i) => `${x},${y}칸 ${die[i]}`).join("; ")}`, label(38, 9, "전개도", 11) + cells);
  }

  function opposingBlock(die, cells, direction, values, markIndex = null) {
    const hidden = values.map(n => opposite(die, n));
    const known = hidden.filter((_, i) => i !== markIndex);
    const total = sum(hidden);
    const front = direction === 2;
    const diagram = group(net(die), block(cells, cells.map((p, i) => [p, direction, i === markIndex ? "㉠" : values[i]]),
      front ? "앞면의 수" : "윗면의 수", 21));
    const ask = front ?
      `같은 전개도로 만든 정육면체 ${values.length}개를 그림처럼 쌓았습니다. 앞면에 수가 표시된 정육면체 각각에서 그 맞은편 수를 더하면 ${total}입니다. ㉠에 들어갈 수는 얼마입니까?` :
      `같은 전개도로 만든 정육면체 ${values.length}개를 그림처럼 한 층으로 놓았습니다. 각 정육면체에서 바닥에 닿는 면의 수를 모두 더하면 얼마입니까?`;
    const steps = [`전개도를 접으면 서로 마주 보는 면에 쓰인 수는 ${pairs(die)}입니다.`];
    if (front) {
      const missing = total - sum(known);
      steps.push(`㉠을 제외한 수들의 맞은편은 ${known.join(", ")}이므로 합이 ${sum(known)}입니다.`,
        `㉠에 해당하는 맞은편 수는 ${total} − ${sum(known)} = ${missing}입니다. 그 수와 마주 보는 ${values[markIndex]}가 ㉠입니다.`);
    } else {
      steps.push(`그림에 보이는 윗면의 수를 각각 맞은편 수로 바꾸면 ${hidden.join(", ")}입니다.`, `그 수를 모두 더하면 ${total}입니다.`);
    }
    return item(ask, diagram, front ? values[markIndex] : total, steps);
  }

  const pyramid = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 0, 1], [1, 0, 1], [0, 0, 2]];
  add("practice-58-original", (die, cells, values, i) => opposingBlock(die, cells, 2, values, i),
    [[1, 6, 2, 5, 3, 4], pyramid, [2, 1, 3, 1, 4, 5], 1],
    [[1, 4, 5, 2, 6, 3], pyramid, [6, 2, 4, 3, 1, 5], 3]);

  add("practice-59-original", (die, w, d, numbers) => opposingBlock(die, box(w, d, 1), 0, numbers),
    [[2, 7, 3, 6, 4, 5], 3, 2, [2, 2, 5, 3, 3, 5]],
    [[2, 6, 4, 9, 5, 7], 4, 3, [2, 5, 5, 6, 9, 2, 4, 7, 5, 7, 9, 4]]);

  add("practice-60-original", (die, values, i) => opposingBlock(die, box(3, 1, 2), 2, values, i),
    [[2, 7, 3, 6, 4, 5], [2, 4, 7, 6, 3, 3], 4],
    [[2, 8, 3, 5, 6, 9], [8, 2, 2, 6, 3, 9], 3]);

  function linkedTurns(reference, route, frontStart, topsAtCorners, jointTotal) {
    const die = standard(reference);
    const orientations = allOrientations(die);
    const cells = [[0, 0, 0]];
    const markings = [[cells[0], 2, frontStart]];
    const work = [];
    let nextIn = frontStart;
    let lastMove = "Y";
    let corner = 0;
    for (const move of route) {
      const pos = cells.at(-1);
      const entry = lastMove === "Y" ? 2 : 5;
      const exit = move === "Y" ? 3 : 4;
      let nextOut = 7 - nextIn;
      let note = `입구 쪽이 ${nextIn}이면 맞은편은 7 − ${nextIn} = ${nextOut}입니다.`;
      if (move !== lastMove) {
        const top = topsAtCorners[corner++];
        markings.push([pos, 0, top]);
        const state = orientations.find(d => d[0] === top && d[entry] === nextIn);
        nextOut = state[exit];
        note = `꺾이는 주사위는 윗면이 ${top}, ${faces[entry]}이 ${nextIn}입니다. 왼쪽 그림의 주사위를 이 두 면에 맞게 돌리면 ${faces[exit]}은 ${nextOut}입니다.`;
      }
      work.push(`${note} 그 다음 주사위의 맞닿은 면은 ${jointTotal} − ${nextOut} = ${jointTotal - nextOut}입니다.`);
      nextIn = jointTotal - nextOut;
      cells.push(at(pos, offsets[exit]));
      lastMove = move;
    }
    const result = 7 - nextIn;
    markings.push([cells.at(-1), 4, "㉠"]);
    const diagram = group(displayDie(die, "같은 주사위"), block(cells, markings, "이어 붙인 모습", 23));
    return item(`왼쪽과 같은 주사위 ${cells.length}개를 오른쪽 그림처럼 붙였습니다. 같은 주사위에서 마주 보는 두 면의 눈 수의 합은 7, 두 주사위가 맞닿은 면의 눈 수의 합은 ${jointTotal}입니다. ㉠에 알맞은 눈 수는 몇 개입니까?`,
      diagram, `${result}개`, [...work, `맨 끝 주사위의 왼쪽 면이 ${nextIn}이므로 오른쪽 면 ㉠은 7 − ${nextIn} = ${result}입니다.`]);
  }

  add("practice-50-original", linkedTurns,
    [[1, 2, 3], "YXX", 3, [1], 6],
    [[3, 1, 2], "YXXYXX", 2, [2, 3, 2], 6]);

  const moveNames = {R: "오른쪽", L: "왼쪽", F: "앞쪽", B: "뒤쪽"};
  const moveVectors = {R: [1, 0], L: [-1, 0], F: [0, 1], B: [0, -1]};

  function arrow(a, b) {
    const [dx, dy] = b.map((n, i) => n - a[i]);
    const k = Math.hypot(dx, dy);
    const x = dx * 6 / k;
    const y = dy * 6 / k;
    const tip = `${b[0]},${b[1]}`;
    return `<path d="M${a.join(",")}L${tip} M${b[0] - x - y/2},${b[1] - y + x/2}L${tip}L${b[0] - x + y/2},${b[1] - y - x/2}" fill="none" stroke="#222" stroke-width="1.2" stroke-linejoin="round"/>`;
  }

  function rollingPath(runs) {
    const points = [[0, 0]];
    for (const [move] of runs) {
      const [dx, dy] = moveVectors[move];
      const [x, y] = points.at(-1);
      points.push([x + dx * 58, y + dy * 38]);
    }
    const x0 = Math.min(...points.map(p => p[0]));
    const y0 = Math.min(...points.map(p => p[1]));
    const plot = points.map(([x, y]) => [x - x0 + 19, y - y0 + 23]);
    const width = Math.max(...plot.map(p => p[0])) + 23;
    const height = Math.max(...plot.map(p => p[1])) + 18;
    const desc = runs.map(([move, count]) => `${moveNames[move]}으로 ${count}번`).join(", ");
    const drawing = runs.map(([move, count], i) => {
      const [a, b] = plot.slice(i, i + 2);
      const horizontal = a[1] === b[1];
      const lx = (a[0] + b[0]) / 2 + (horizontal ? 0 : 16);
      const ly = (a[1] + b[1]) / 2 - (horizontal ? 9 : 0);
      return `<g data-run="${move},${count}">${arrow(a, b)}${label(lx, ly, `${count}번`, 10)}</g>`;
    }).join("");
    return svg(width, height, desc, `<circle cx="${plot[0][0]}" cy="${plot[0][1]}" r="3" fill="#222"/>${drawing}`);
  }

  function pipCube(die, heading) {
    const nodes = [
      [[7, 24], [34, 24], [49, 13], [22, 13]],
      [[7, 24], [34, 24], [34, 51], [7, 51]],
      [[34, 24], [49, 13], [49, 40], [34, 51]]
    ];
    const positions = [
      [], [[.5, .5]], [[.24, .24], [.76, .76]], [[.24, .24], [.5, .5], [.76, .76]],
      [[.24, .24], [.76, .24], [.24, .76], [.76, .76]],
      [[.24, .24], [.76, .24], [.5, .5], [.24, .76], [.76, .76]],
      [[.24, .24], [.76, .24], [.24, .5], [.76, .5], [.24, .76], [.76, .76]]
    ];
    const drawing = nodes.map((points, i) => {
      const dots = positions[die?.[[0, 2, 4][i]] || 0].map(([u, v]) => {
        const center = points[0].map((x, j) => x + u * (points[1][j] - x) + v * (points[3][j] - x));
        return `<circle cx="${center[0]}" cy="${center[1]}" r="${i === 1 ? 1.7 : 1.32}" fill="#222"/>`;
      }).join("");
      return `<g data-pip-face="${[0, 2, 4][i]}"><polygon points="${points.map(p => p.join(",")).join(" ")}" fill="${["#fff", "#f5f5f5", "#e7e7e7"][i]}" stroke="#222" stroke-width="1"/>${dots}</g>`;
    }).join("");
    const faceText = die ? `. 위 ${die[0]}, 앞 ${die[2]}, 오른쪽 ${die[4]}` : "";
    return svg(55, 64, heading + faceText, label(28, 59, heading, 10) + drawing);
  }

  function periodRoll(initial, runs) {
    const start = standard(initial);
    let state = start;
    const details = runs.map(([move, count]) => {
      const rem = count % 4;
      for (let i = 0; i < rem; i++) state = turn(state, move);
      return `${moveNames[move]}으로 ${count}번은 ${rem}번 굴린 것과 같으므로, 위 ${state[0]}, 앞 ${state[2]}, 오른쪽 ${state[4]}입니다.`;
    });
    return item(`마주 보는 두 면의 눈 수의 합이 7인 주사위를 화살표 방향으로 굴립니다. 각 화살표의 수만큼 같은 방향으로 굴리고, 그림의 아래쪽을 앞쪽으로 봅니다. 마지막 칸에서 보이는 세 면의 눈을 빈 주사위에 그리세요.`,
      group(pipCube(start, "출발"), rollingPath(runs), pipCube(null, "도착")), `위 ${state[0]}, 앞 ${state[2]}, 오른쪽 ${state[4]}`,
      ["같은 방향으로 4번 굴리면 처음 방향과 같아집니다. 각 방향에서 굴린 횟수를 4로 나눈 나머지만큼 면의 위치를 바꿉니다.", ...details],
      pipCube(state, "도착"), "verified-drawing");
  }

  add("e4-mission-5", periodRoll, [[1, 2, 3], [["R", 5], ["B", 7]]],
    [[2, 3, 1], [["R", 11], ["B", 18], ["R", 25]]]);

  function seams(cells) {
    const contacts = [];
    for (const [i, cell] of cells.entries()) {
      for (const face of [0, 3, 4]) {
        const neighbor = key(at(cell, offsets[face]));
        const j = cells.findIndex(p => key(p) === neighbor);
        if (j >= 0) contacts.push([i, face, j, across[face]]);
      }
    }
    return contacts;
  }

  function exteriorExtremes(cells, constraints) {
    const dice = allOrientations(standard([1, 2, 3]));
    const contacts = seams(cells);
    const values = [];
    let best = null;
    let least = null;
    const search = depth => {
      if (depth === cells.length) {
        const joints = contacts.map(([i, face]) => values[i][face]);
        const outer = 21 * cells.length - 2 * sum(joints);
        if (!best || best.score < outer) best = {score: outer, model: [...values], joints};
        if (!least || least.score > outer) least = {score: outer, model: [...values], joints};
        return;
      }
      for (const die of dice) {
        if (constraints.some(([i, face, n]) => i === depth && die[face] !== n)) continue;
        if (contacts.some(([i, face, j, oppositeFace]) =>
          (i === depth && j < depth && die[face] !== values[j][oppositeFace]) ||
          (j === depth && i < depth && die[oppositeFace] !== values[i][face]))) continue;
        values.push(die);
        search(depth + 1);
        values.pop();
      }
    };
    search(0);
    return {best, least};
  }

  function seamMap(cells, joints, heading) {
    const pitch = 33;
    const at2 = ([x, y]) => [20 + pitch * x, 27 + pitch * (Math.max(...cells.map(p => p[1])) - y)];
    const centers = cells.map(at2);
    const width = Math.max(...centers.map(([x]) => x)) + 20;
    const height = Math.max(...centers.map(([, y]) => y)) + 17;
    const tiles = centers.map(([x, y]) => `<rect x="${x - 10}" y="${y - 10}" width="20" height="20" fill="#f5f5f5" stroke="#444"/>`).join("");
    const numbers = seams(cells).map(([i, , j], index) => {
      const [[x1, y1], [x2, y2]] = [centers[i], centers[j]];
      return label((x1 + x2) / 2, (y1 + y2) / 2, joints[index], 11);
    }).join("");
    return svg(width, height, `${heading}. 맞닿은 면에 공통으로 쓰인 눈 수 ${joints.join(", ")}`, label(width / 2, 8, heading, 10) + tiles + numbers);
  }

  const square = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0]];
  const straight = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0]];
  const zigzag = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [2, 1, 0]];

  function m6(hard) {
    const other = hard ? zigzag : straight;
    const topMarks = hard ? [[[0, 0, 1]], [[1, 0, 2]]] : [[], []];
    const a = exteriorExtremes(square, topMarks[0]).best;
    const b = exteriorExtremes(other, topMarks[1]).best;
    const arrangements = [square, other];
    const diagram = group(...arrangements.map((cells, i) => block(cells, topMarks[i].map(([cell, face, n]) => [cells[cell], face, n]),
      i === 0 ? "(가) 정사각형" : hard ? "(나) 꺾인 모양" : "(나) 일렬", 22)));
    const visual = group(seamMap(square, a.joints, "(가) 맞닿은 곳"), seamMap(other, b.joints, "(나) 맞닿은 곳"));
    const squareProof = hard ?
      "정사각형에서 윗면이 1인 주사위의 옆면에는 1이 없습니다. 그 주사위에 닿는 두 곳은 서로 다른 수로 최소 2와 3입니다. 나머지 두 곳은 서로 이웃하므로 최소 1과 2입니다." :
      "정사각형에서는 각 주사위의 맞닿는 두 면이 이웃하므로 그 둘의 합은 적어도 1 + 2 = 3입니다. 접점마다 두 번 세었으므로 공통 눈 수의 합은 적어도 3 × 4 ÷ 2 = 6입니다.";
    const otherProof = hard ?
      "꺾인 모양에서 윗면이 2인 가운데 주사위는 양쪽에 서로 다른 눈으로 닿습니다. 옆면에서 제일 작은 두 수는 1과 3입니다. 나머지 맞닿은 곳의 눈 수는 적어도 1입니다." :
      "일렬에서는 가운데 한 주사위가 양쪽으로 닿는 면의 눈 수를 더하면 7입니다. 나머지 맞닿는 한 곳은 적어도 1이므로 공통 눈 수의 합은 적어도 8입니다.";
    return item(`주사위 4개로 그림과 같은 모양을 각각 만들었습니다. 마주 보는 두 면의 눈 수의 합은 7이고, 맞닿은 두 면의 눈 수는 같습니다. ${hard ? "그림에 적힌 윗면의 눈 수는 고정합니다. " : ""}겉면의 눈 수를 모두 더한 값이 가장 클 때 (가), (나)의 값을 차례로 구하세요.`,
      diagram, `${a.score}, ${b.score}`, [
        "네 주사위의 전체 눈 수는 21 × 4 = 84입니다. 겉면의 합을 가장 크게 하려면 맞닿은 곳의 공통 눈 수를 더한 값이 가장 작아야 합니다.",
        squareProof, otherProof,
        `정답 그림처럼 (가)의 맞닿은 곳을 ${a.joints.join(", ")}, (나)의 맞닿은 곳을 ${b.joints.join(", ")}로 놓을 수 있습니다. 겉면의 합은 (가) 84 − 2 × ${sum(a.joints)} = ${a.score}, (나) 84 − 2 × ${sum(b.joints)} = ${b.score}입니다.`
      ], visual, "verified-contact-witnesses");
  }

  add("e4-mission-6", m6, [false], [true]);

  const letter = "㉮";

  function cornerUnknown(depth, width, contact, right, top) {
    const cells = [
      ...Array.from({length: depth + 1}, (_, y) => [0, y, 0]),
      ...Array.from({length: width}, (_, i) => [i + 1, depth, 0])
    ];
    const elbow = cells[depth];
    const first = cells[0];
    const end = cells.at(-1);
    const cornerRight = right + width * (contact - 7);
    const choices = [1, 2, 3, 4, 5, 6].filter(n => ![top, 7 - top, cornerRight, 7 - cornerRight].includes(n));
    const fronts = choices.map(n => [n, n - depth * (contact - 7)]);
    const [, answer] = fronts.find(([, n]) => n >= 1 && n <= 6);
    const marks = [[elbow, 0, top], [end, 4, right]];
    const figure = block(cells, [...marks, [first, 2, letter]], "꺾이게 붙인 주사위", 23);
    const answerFigure = block(cells, [...marks, [first, 2, answer]], "㉮의 수를 채운 모습", 23);
    return item(`각 주사위의 면에 1부터 6까지의 수를 하나씩 적었습니다. 한 주사위에서 마주 보는 두 면의 합은 7이고, 서로 붙인 두 면의 합은 ${contact}입니다. 그림에서 면 ㉮의 수는 얼마입니까?`,
      figure, answer, [
        `오른쪽 끝에서 왼쪽으로 한 주사위 옮겨 갈 때마다 오른쪽 면의 수는 ${contact} − 7 = ${contact - 7}만큼 커집니다. 꺾이는 주사위의 오른쪽 면은 ${right} + ${width} × ${contact - 7} = ${cornerRight}입니다.`,
        `꺾이는 주사위의 윗면과 바닥면은 ${top}, ${7 - top}이고 오른쪽 면과 왼쪽 면은 ${cornerRight}, ${7 - cornerRight}입니다. 남은 앞면 후보는 ${choices.join(", ")}입니다.`,
        `앞쪽으로 한 주사위씩 오면 앞면의 수는 ${contact - 7}씩 작아집니다. ${fronts.map(([n, result]) => `앞면이 ${n}이면 맨 앞의 수는 ${result}`).join(", ")}입니다. 1부터 6까지의 수만 가능하므로 ㉮는 ${answer}입니다.`
      ], answerFigure);
  }

  add("e4-example-4-1", cornerUnknown, [1, 2, 8, 2, 2], [3, 3, 8, 3, 2]);

  function parityDie(die, [x, y, z]) {
    const flips = [y + z, y + z, x + y, x + y, x + z, x + z];
    return die.map((n, i) => flips[i] % 2 ? die[across[i]] : n);
  }

  function outerCuboid(w, d, h, given) {
    const cells = box(w, d, h);
    const die = standard(given);
    const marks = visible(cells, cells.map(cell => parityDie(die, cell)));
    const sums = [4, 2, 0].map((face, axis) => sum(marks.filter(mark => mark[1] === face).map(mark => {
      const n = mark[2];
      return [w, d, h][axis] % 2 ? 7 : 2 * n;
    })));
    const names = ["좌우", "앞뒤", "위아래"];
    const total = sum(sums);
    const chart = svg(188, 48, `바깥쪽 눈 수의 합. ${names.map((name, i) => `${name} ${sums[i]}`).join(", ")}`,
      names.map((name, i) => {
        const x = 6 + i * 59;
        return `<rect x="${x}" y="4" width="59" height="40" fill="#fff" stroke="#444" stroke-width=".8"/>` +
          label(x + 29.5, 14, name, 11) + label(x + 29.5, 33, sums[i], 12);
      }).join("") + `<path d="M6 23H183" fill="none" stroke="#777" stroke-width=".8"/>`);
    return item(`주사위 ${cells.length}개를 그림처럼 빈틈없이 붙였습니다. 맞닿은 두 면의 눈 수가 같고, 한 주사위에서 마주 보는 두 면의 눈 수의 합은 7입니다. 겉면의 눈 수를 모두 더하면 얼마입니까?`,
      block(cells, marks, "바깥에서 보이는 눈", 22), total, [
        "주사위를 한 줄로 보았을 때 한 주사위의 앞뒤 눈 수는 합이 7이지만, 다음 주사위와 붙는 두 면의 눈 수는 같습니다. 줄의 길이가 홀수면 양끝의 합이 7이고, 짝수면 양끝의 수가 같습니다.",
        ...names.map((name, i) => `${name} 방향으로는 한 줄에 ${[w, d, h][i]}개씩 있습니다. 같은 방법으로 각 줄의 양쪽 끝을 더한 값은 모두 ${sums[i]}입니다.`),
        `겉면 눈 수의 합은 ${sums.join(" + ")} = ${total}입니다.`
      ], chart);
  }

  add("e4-example-4-3", outerCuboid, [2, 2, 1, [2, 1, 4]], [4, 3, 2, [5, 1, 4]]);

  const angle = [[0, 0, 0], [0, 1, 0], [1, 1, 0], [2, 1, 0]];

  function twoExtremes(hard) {
    const first = hard ? straight : square;
    const arrangements = [first, angle];
    const clues = hard ? [[[0, 0, 1]], [[1, 0, 6]]] : [[], []];
    const compositions = arrangements.map((shape, index) => exteriorExtremes(shape, clues[index]));
    const [a, b] = compositions;
    const figures = arrangements.map((shape, i) => block(shape, clues[i].map(([index, face, value]) => [shape[index], face, value]), i ? "(나)" : "(가)", 22));
    const diagrams = ["best", "least"].map(extreme => group(...arrangements.map((shape, i) => {
      const name = i === 0 ? "(가)" : "(나)";
      const caption = extreme === "best" ? "최댓값" : "최솟값";
      return seamMap(shape, compositions[i][extreme].joints, `${name} ${caption}`);
    })));
    const steps = [
      "공통 눈 수란 맞닿은 두 면에 적힌 같은 수입니다. 겉면의 합은 전체 84에서 모든 공통 눈 수의 합을 두 배 하여 빼면 됩니다.",
      hard ?
        "(가)에서 연이어 맞닿은 두 곳의 공통 눈 수는 합이 7입니다. 왼쪽 끝 주사위의 윗면이 1이어서 그 주사위가 옆으로 닿을 때 1과 6은 사용할 수 없습니다. 따라서 세 곳의 공통 눈 수의 합은 7 + 2부터 7 + 5까지입니다." :
        "(가)에서 같은 주사위의 맞닿는 두 면은 서로 이웃하고 눈 수가 다릅니다. 두 눈 수의 합은 1 + 2 이상, 5 + 6 이하입니다. 네 주사위에서 이 합을 더하면 각 접점이 두 번씩 세어져, 공통 눈 수의 합은 6 이상 22 이하입니다.",
      hard ?
        "(나)에서 나란히 붙은 세 주사위의 접점 두 곳은 합이 7입니다. 꺾이는 주사위의 윗면이 6이므로 나머지 접점에 1이나 6을 쓸 수 없어, 공통 눈 수의 합도 7 + 2부터 7 + 5까지입니다." :
        "(나)에서 나란히 붙은 세 주사위의 접점 두 곳은 합이 7입니다. 나머지 접점의 공통 눈 수는 1부터 6까지이므로 공통 눈 수의 합은 8 이상 13 이하입니다.",
      `정답 그림처럼 위의 양끝값을 실제로 만들 수 있습니다. 겉면의 합은 가장 클 때 (가) ${a.best.score}, (나) ${b.best.score}이고 가장 작을 때 (가) ${a.least.score}, (나) ${b.least.score}입니다.`
    ];
    return item(`주사위 4개를 각각 그림처럼 붙였습니다. 한 주사위에서 마주 보는 두 면의 눈 수의 합은 7이고, 서로 맞닿은 두 면의 눈 수는 같습니다. ${hard ? "그림에 표시된 윗면의 눈 수는 고정합니다. " : ""}겉면 눈 수의 합의 최댓값과 최솟값을 각각 (가), (나) 순서로 구하세요.`,
      group(...figures), `최댓값: (가) ${a.best.score}, (나) ${b.best.score}; 최솟값: (가) ${a.least.score}, (나) ${b.least.score}`, steps, diagrams.join(""));
  }

  add("e4-example-4-4", twoExtremes, [false], [true]);

  function rollCells(route, bottoms = null) {
    const cells = [[0, 0]];
    for (const move of route) cells.push(at(cells.at(-1), moveVectors[move]));
    const x0 = Math.min(...cells.map(p => p[0]));
    const y0 = Math.min(...cells.map(p => p[1]));
    const centers = cells.map(([x, y]) => [16 + 22 * (x - x0), 16 + 22 * (y - y0)]);
    const height = Math.max(...centers.map(([, y]) => y)) + 16;
    const width = Math.max(...centers.map(([x]) => x)) + 16;
    const tiles = centers.map(([x, y], i) => `<rect x="${x - 11}" y="${y - 11}" width="22" height="22" fill="${i ? "#fff" : "#eeeeee"}" stroke="#555" stroke-width=".8" data-roll-cell="${cells[i].join(",")}"/>`).join("");
    const path = centers.slice(1).map((b, index) => {
      const a = centers[index];
      const p = a.map((n, i) => n + (b[i] - n) * .20);
      const q = a.map((n, i) => n + (b[i] - n) * .73);
      return arrow(p, q);
    }).join("");
    const shown = bottoms ? centers.slice(1).map(([x, y], i) =>
      `<circle cx="${x}" cy="${y}" r="7" fill="white"/>${label(x, y+.5, bottoms[i], 11)}`).join("") : "";
    const start = centers[0];
    const desc = `검은 점에서 출발. ${[...route].map(move => moveNames[move]).join(", ")}${bottoms ? `. 바닥의 수 ${bottoms.join(", ")}` : ""}`;
    return svg(width, height, desc, tiles + path + `<circle cx="${start[0]}" cy="${start[1]}" r="3" fill="#222"/>` + shown);
  }

  function rolledNet(die, route) {
    let state = die;
    const lands = [...route].map(move => {
      state = turn(state, move);
      return state[1];
    });
    return item(`그림의 전개도를 접어 만든 정육면체를 출발 그림처럼 놓았습니다. 검은 점에서 시작해 화살표마다 한 칸씩 굴립니다. 격자의 아래쪽은 앞쪽입니다. 출발 칸은 빼고, 지나간 ${lands.length}개 칸에 닿은 바닥면의 수를 모두 더하면 얼마입니까?`,
      group(net(die), displayDie(die, "출발 방향"), rollCells(route)), sum(lands), [
        `전개도를 접으면 ${pairs(die)}가 마주 봅니다. 출발할 때 윗면은 ${die[0]}, 앞면은 ${die[2]}, 오른쪽 면은 ${die[4]}입니다.`,
        `한 칸 굴릴 때마다 움직이는 방향의 옆면이 바닥에 닿습니다. 그림의 화살표를 따라가며 각 칸의 바닥면을 기록하면 ${lands.join(", ")}입니다.`,
        `${lands.join(" + ")} = ${sum(lands)}입니다.`
      ], rollCells(route, lands));
  }

  add("e4-exploration-1", rolledNet, [[5, 1, 3, 2, 6, 4], "RRFF"], [[2, 6, 5, 3, 1, 4], "RFFLLBR"]);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root) {
  "use strict";
  const pools = root.HSE_DIFFICULTY_POOLS ||= {};
  const pi = Math.PI / 180;
  const marks = [..."①②③④⑤"];
  const p = (x, y) => [x, y];
  const add = (a, b) => p(a[0] + b[0], a[1] + b[1]);
  const sub = (a, b) => p(a[0] - b[0], a[1] - b[1]);
  const mul = (a, k) => p(a[0] * k, a[1] * k);
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
  const ray = (c, r, deg) => add(c, [r * Math.cos(deg*pi), r * Math.sin(deg*pi)]);
  const reflect = (a, b, u) => {
    const v = sub(a, b);
    return add(b, sub(mul(u, 2 * dot(u, v) / dot(u, u)), v));
  };
  const n = x => Number(x.toFixed(3));
  const coord = q => q.map(n).join(",");
  const path = (points, close = false) => points.map((q, i) => `${i ? "L" : "M"}${coord(q)}`).join(" ") + (close ? " Z" : "");
  const line = (a,b,style = "") => `<path d="${path([a,b])}" stroke="#292929" fill="none" ${style}/>`;
  const axis = (a,b) => line(a,b,'stroke-dasharray="4 3" stroke-width="0.8"');
  const outline = (qs, shade="none", style="") => `<path d="${path(qs,true)}" fill="${shade}" stroke="#292929" ${style}/>`;
  const text = ([x,y], value, align = "middle", size = 12) => `<text x="${n(x)}" y="${n(y)}" font-size="${size}" text-anchor="${align}">${value}</text>`;
  const point = ([x,y]) => `<circle cx="${n(x)}" cy="${n(y)}" r="2" fill="#303030"/>`;
  const rect = ([x,y], w, h, fill="none", stroke="#292929") => `<rect x="${n(x)}" y="${n(y)}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}"/>`;
  function svg(w,h,description,content,maxHeight=h) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${description}" style="display:block;max-width:100%;max-height:${maxHeight}px;height:auto;margin:4px auto"><g fill="#292929" stroke-width="1.2" font-family="inherit">${content}</g></svg>`;
  }
  function item(prompt, figure, answer, solution, answerVisual = "") {
    return {prompt:`<div data-four-up-balanced><p>${prompt}</p>${figure}</div>`,answer,
      solution:solution.map(s=>`<p>${s}</p>`).join(""),
      ...(answerVisual ? {answerVisual,answerVisualStatus:"verified-reconstruction"} : {})};
  }
  function register(id, build, easy, hard) {
    pools[`5-2-u3-${id}`] = {easy:[build(easy,false)],hard:[build(hard,true)]};
  }
  const choices = labels => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(7em,100%),1fr));gap:1px 10px;font-size:.89em;line-height:1.32">${labels.map((label,i)=>`<span>${marks[i]} ${label}</span>`).join("")}</div>`;
  function scaleFit(qs, w, h, pad=21) {
    const min = [Math.min(...qs.map(q=>q[0])),Math.min(...qs.map(q=>q[1]))];
    const max = [Math.max(...qs.map(q=>q[0])),Math.max(...qs.map(q=>q[1]))];
    const uu = sub(max,min);
    const k = Math.min((w-2*pad)/(uu[0]||1),(h-2*pad)/(uu[1]||1));
    const start = [(w-uu[0]*k)/2,(h-uu[1]*k)/2];
    return q=>add(start,mul(sub(q,min),k));
  }
  const arc = (c,r,a,b) => {
    const finish = ((b-a)%360+360)%360;
    return `<path d="M${coord(ray(c,r,a))} A${r},${r} 0 ${finish>180?1:0},1 ${coord(ray(c,r,b))}" stroke="#555" fill="none" stroke-width="0.9"/>`;
  };

  function twoAxes([gap, offset, practice],hard) {
    const c=[116,75], angle1=91, angle2=angle1-gap;
    const angles=[angle1+gap-offset,angle2+offset,angle2-offset];
    const center=practice?"ㄹ":"ㅇ", axes=practice?["㉮","㉯"]:["가","나"];
    const axesSketch = axis(ray(c,52,angle1+180),ray(c,56,angle1)) + axis(ray(c,52,angle2+180),ray(c,56,angle2))
      + text(ray(c,63,angle1+180),axes[0]) + text(ray(c,66,angle2+180),axes[1]);
    const base = axesSketch + angles.map((a,i)=>line(c,ray(c,54,a))+text(ray(c,69,a),"ㄱㄴㄷ"[i])).join("")
      + point(c) + text([109,70],center,"end");
    const shown = hard ? [angle1,angle2+180] : [angle2+180,angle1+180];
    const mid=(shown[0]+shown[1])/2;
    const label=hard?180-gap:gap;
    const marks = arc(c,hard?33:26,...shown)+text(add(ray(c,hard?44:40,mid),[0,4]),`${label}°`);
    const answer=2*gap;
    const proof=base+arc(c,18,angles[2],angles[0])+text(add(ray(c,30,(angles[0]+angles[2])/2),[0,4]),`${answer}°`);
    return item(`점 ㄱ을 직선 ${axes[0]}에 대하여 대칭 이동한 점이 ㄴ이고, ㄴ을 직선 ${axes[1]}에 대하여 대칭 이동한 점이 ㄷ입니다. 두 축은 점 ${center}에서 만납니다. 각 ㄱ${center}ㄷ의 크기를 구하세요.`,
      svg(222,154,"서로 만나는 두 대칭축과 점 ㄱ, ㄴ, ㄷ",base+marks),`${answer}°`,[
        ...(hard?[`두 대칭축의 작은 각은 180°−${label}°=${gap}°입니다.`]:[]),
        `선대칭 한 번마다 대응하는 두 선분은 축과 같은 각을 이룹니다. 두 축에 차례로 대칭 이동하면 첫 방향에서 두 축 사이 각의 두 배인 ${gap}°×2=${answer}°만큼 돌아갑니다.`,
        `따라서 각 ㄱ${center}ㄷ은 <strong>${answer}°</strong>입니다.`
      ],svg(222,154,"대칭 이동 전후 두 선분 사이의 각",proof));
  }
  register("t5-2",twoAxes,[35,12,false],[44,16,false]);
  register("practice-65-original",twoAxes,[42,8,true],[54,18,true]);

  const cellTransforms = [
    ([x,y])=>[x,y],([x,y])=>[2-y,x],([x,y])=>[2-x,2-y],([x,y])=>[y,2-x],
    ([x,y])=>[2-x,y],([x,y])=>[x,2-y],([x,y])=>[y,x],([x,y])=>[2-y,2-x]
  ];
  const transformedMask = (mask, transform) => {
    let result = 0;
    for (let i=0;i<9;i++) if (mask & (1<<i)) {
      const [x,y] = transform([i%3,Math.floor(i/3)]);
      result |= 1<<(x+3*y);
    }
    return result;
  };
  const bitCount = mask => mask.toString(2).replaceAll("0","").length;
  function shadeGrid(mask,start,s) {
    return Array.from({length:9},(_,i)=>rect(add(start,[(i%3)*s,Math.floor(i/3)*s]),s,s,mask&(1<<i)?"#292929":"#ffffff")).join("");
  }
  function oneAxis([size,centerDark]) {
    const unique = new Set();
    let matches = 0;
    for (let mask=0;mask<512;mask++) {
      if (bitCount(mask)!==size || centerDark && !(mask&16)) continue;
      const images = cellTransforms.map(t=>transformedMask(mask,t));
      if (images.slice(4).filter(v=>v===mask).length!==1) continue;
      matches++;
      unique.add(Math.min(...images));
    }
    const arrangements=[...unique];
    const proof=arrangements.map((mask,i)=>shadeGrid(mask,[15+53*(i%4),11+48*Math.floor(i/4)],12)).join("");
    return item(`같은 크기의 정사각형 9개로 3×3 정사각형을 만듭니다. ${size}칸은 검게, 나머지는 희게 칠합니다.${centerDark?" 가운데 칸은 반드시 검게 칠합니다.":""} 대칭축이 하나뿐인 모양은 몇 가지인가요? 돌리거나 뒤집어 겹치면 한 가지로 셉니다.`,
      svg(154,94,"대칭축이 하나인 배열의 한 예",shadeGrid(arrangements[0],[50,17],20)),`${arrangements.length}가지`,[
        `검은 칸을 놓을 때${centerDark?" 가운데 칸을 먼저 고정하고":""} 가로·세로와 두 대각선을 각각 대칭축으로 살핍니다. 어느 축에서도 대칭이 아니거나 두 개 이상에서 대칭인 배열을 빼면 ${matches}개입니다.`,
        `대칭축이 하나뿐이면 90°씩 돌린 네 배열은 서로 다르고, 뒤집은 배열은 이 가운데 하나와 겹칩니다. 따라서 ${matches}÷4=<strong>${arrangements.length}가지</strong>입니다.`
      ],svg(222,20+48*Math.ceil(arrangements.length/4),"서로 겹치지 않는 각 배열의 대표 모양",proof));
  }
  register("e5-exploration",oneAxis,[2,false],[5,true]);

  function traceMirror([vertices,a,b,closed],hard) {
    const f = q=>[23+q[0]*15,18+q[1]*15];
    const u=sub(b,a), mirrored=vertices.map(q=>reflect(q,a,u));
    const grid=Array.from({length:11},(_,i)=>line(f([i,0]),f([i,10]),'style="stroke:#bdbdbd;stroke-width:0.55"')+
      line(f([0,i]),f([10,i]),'style="stroke:#bdbdbd;stroke-width:0.55"')).join("");
    const stroke=(qs,dash)=>`<path d="${path(qs.map(f),closed)}" fill="none" stroke="#292929" stroke-width="${dash?1.5:1.4}"${dash?' stroke-dasharray="4 2"':""}/>`;
    const drawing=grid+axis(f(a),f(b))+stroke(vertices,false);
    const alt=closed?"기울어진 축과 모눈 위 사각형":"대각선을 축으로 하는 모눈 위 꺾은 선";
    const answer=closed?"풀이 그림의 점선 사각형":"선대칭 완성 그림";
    return item(closed?"주어진 직선을 대칭축으로 하여 사각형의 선대칭 위치에 있는 도형을 그리세요.":
      "주어진 직선을 대칭축으로 하여 꺾은 선을 선대칭도형으로 완성하세요.",
      svg(196,182,alt,drawing),answer,[
        "각 꼭짓점에서 축에 수직인 방향으로 축까지의 거리를 잽니다. 축 반대쪽에 같은 거리만큼 떨어진 대응점을 찍습니다.",
        "축 위에 있는 점은 그대로 두고, 대응점을 원래 순서대로 이으면 풀이 그림과 같습니다."
      ],svg(196,182,"각 꼭짓점의 대응점을 이어 완성한 선대칭도형",drawing+stroke(mirrored,true)));
  }
  register("e5-example-1-original",traceMirror,
    [[[2,1],[6,1],[7,3],[4,4]],[0,0],[10,10],true],
    [[[1,5],[2,2],[6,0],[8,4]],[0,8],[10,3],true]);
  register("practice-57-original",traceMirror,
    [[[1,1],[4,1],[5,3],[7,3],[8,8]],[0,0],[10,10],false],
    [[[1,9],[3,4],[4,3],[5,4],[8,1],[9,1]],[0,10],[10,0],false]);

  function kiteAngle([alpha,beta],hard) {
    const delta=90-alpha, r=[0,0], m=[5,0], g=ray(r,5,-beta);
    const d=[g[0] + g[1]/Math.tan(delta*pi),0];
    const v=sub(g,d), ne=reflect(r,d,v);
    const q=scaleFit([g,ne,d,r,m],223,145,29);
    const [G,N,D,R,M]=[g,ne,d,r,m].map(q);
    const sketch=outline([G,N,D,R])+outline([G,R,M])+axis(G,D)+line(N,R)+
      text(add(G,[0,-8]),"ㄱ")+text(add(N,[-9,2]),"ㄴ")+text(add(D,[-9,13]),"ㄷ")+
      text(add(R,[0,14]),"ㄹ")+text(add(M,[10,8]),"ㅁ");
    const label1=text(add(N,[12,12]),`${alpha}°`, "start");
    const label2=hard?text(add(R,[-10,-8]),`${180-beta}°`,"end"):text(add(R,[12,-4]),`${beta}°`,"start");
    const answer=alpha+beta/2;
    return item(`사각형 ㄱㄴㄷㄹ은 ㄱㄷ을 대칭축으로 하는 선대칭도형입니다. ㄷ, ㄹ, ㅁ은 한 직선 위에 있고 ㄹㄱ=ㄹㅁ입니다. 각 ㄷㄱㅁ의 크기를 구하세요.`,
      svg(223,145,"선대칭 사각형과 이등변삼각형",sketch+label1+label2),`${answer}°`,[
        `ㄷㄴ=ㄷㄹ이므로 각 ㄴㄷㄹ은 180°−${alpha}°×2=${180-2*alpha}°입니다. 축 ㄱㄷ이 이 각을 반으로 나누어 각 ㄱㄷㄹ은 ${delta}°입니다.`,
        ...(hard?[`각 ㄱㄹㅁ은 180°−${180-beta}°=${beta}°입니다.`]:[]),
        `각 ㄷㄱㄹ은 ${beta}°−${delta}°=${beta-delta}°이고, 이등변삼각형 ㄱㄹㅁ의 밑각은 (180°−${beta}°)÷2=${(180-beta)/2}°입니다.`,
        `따라서 각 ㄷㄱㅁ은 ${beta-delta}°+${(180-beta)/2}°=<strong>${answer}°</strong>입니다.`
      ],svg(223,145,"두 각을 합해 구한 각 ㄷㄱㅁ",sketch+text(add(G,[17,17]),`${answer}°`,"start")));
  }
  register("e5-example-2-original",kiteAngle,[56,72],[42,76]);

  function reflectedFacts([tilt,wrong],hard) {
    const c=[108,70], turn=q=>ray(c,Math.hypot(...q),Math.atan2(q[1],q[0])/pi+tilt);
    const a=[[-59,-33],[-32,-19],[-28,29],[-66,38]], b=a.map(([x,y])=>[-x,y]);
    const aDots=a.map(turn), bDots=b.map(turn);
    const sketch=outline(aDots)+outline(bDots)+axis(turn([0,-49]),turn([0,59]))+
      aDots.map((v,i)=>text(add(v,[-9,i<2?-4:12]),"ㄱㄴㄷㄹ"[i])).join("")+
      bDots.map((v,i)=>text(add(v,[9,i<2?-4:12]),"ㅁㅂㅅㅇ"[i])).join("")+
      text(add(turn([0,-49]),[5,1]),"ㅈ")+text(add(turn([0,59]),[4,11]),"ㅊ");
    const options=["두 도형은 합동이다.","ㅈㅊ은 대칭축이다.",
      "ㅈㅊ은 ㄷㅅ을 수직이등분한다.","ㄴ의 대응점은 ㅂ이다.","ㄹ과 ㅇ은 축에서 같은 거리에 있다."];
    options[wrong]=hard?"ㅈㅊ은 ㄱㅂ을 수직이등분한다.":"ㄴ의 대응점은 ㅇ이다.";
    return item("그림의 두 도형을 선대칭에 관해 설명한 것 중 옳지 않은 것을 고르세요.",
      svg(216,149,"축 양쪽에 놓인 합동인 두 사각형",sketch,118)+choices(options),marks[wrong],[
        hard?"ㄱ에 대응하는 점은 ㅁ입니다. 대칭축이 수직이등분하는 선분은 ㄱㅁ입니다.":"ㄴ에 대응하는 점은 ㅂ입니다. 두 점을 이은 선분이 대칭축에 수직이고 두 점은 축에서 같은 거리에 있습니다.",
        `따라서 옳지 않은 것은 <strong>${marks[wrong]}</strong>입니다.`
      ]);
  }
  register("practice-58-original",reflectedFacts,[0,3],[17,2]);

  function hexagonAxes([shade,axes],hard) {
    const c=[109,72], nodes=Array.from({length:6},(_,i)=>ray(c,56,-120+i*60));
    const names=[..."ㄱㄴㄷㄹㅁㅂ"];
    const sector=i=>`삼각형 ${names[i]}${names[(i+1)%6]}ㅇ`;
    const options=[0,1,2,3,4,5].filter(i=>i!==shade);
    const shadows=axes.map(k=>(2*k-shade-1+12)%6);
    const answer=options.map((i,j)=>shadows.includes(i)?marks[j]:"").filter(Boolean).join(", ");
    const diagram=outline([nodes[shade],nodes[(shade+1)%6],c],"#c7c7c7")+outline(nodes)+
      nodes.map((q,i)=>line(c,q)+text(add(ray(c,68,-120+i*60),[0,4]),names[i])).join("")+text([115,79],"ㅇ","start");
    const namesOfAxes=axes.map(k=>names[k]+names[k+3]).join(", ");
    return item(hard?"정육각형에서 마주 보는 꼭짓점을 이은 세 대각선을 각각 대칭축으로 삼습니다. 색칠한 삼각형과 선대칭인 삼각형을 모두 고르세요.":
      `정육각형에서 ${namesOfAxes}을 각각 대칭축으로 삼습니다. 색칠한 삼각형과 선대칭인 삼각형을 모두 고르세요.`,
      svg(219,149,"중심과 여섯 꼭짓점을 연결한 정육각형의 한 색칠 영역",diagram,129)+choices(options.map(sector)),answer,[
        `대칭축을 사이에 두고 같은 각만큼 떨어진 영역을 찾으면, ${namesOfAxes}에 대해 차례대로 ${shadows.map(sector).join(", ")}입니다.`,
        `따라서 답은 <strong>${answer}</strong>입니다.`
      ]);
  }
  register("practice-59-original",hexagonAxes,[2,[0,1]],[4,[0,1,2]]);

  function completedArea([w,h,t,b,c],hard) {
    const q=scaleFit([[-w-b,0],[1,h+t]],221,148,29);
    const shape=[[-w,0],[0,0],[0,h+t],[-w,h],[-w-b,h-c],[-w,h-c],[-w,0]].map(q);
    const [a,d,e,f,g,j]=shape;
    const sketch=outline(shape,"#ececec")+axis(add(d,[0,-10]),add(e,[0,8]))+text(add(e,[8,7]),"ㄱ","start")+
      text(add(d,[8,4]),"ㄴ","start")+text(add(mul(add(a,d),0.5),[0,-6]),`${w}cm`)+
      text(add(mul(add(a,f),0.5),[6,4]),`${h}cm`,"start")+
      text(add(mul(add(g,j),0.5),[-2,14]),`${b}cm`)+axis(add(f,[7,0]),[f[0]+7,j[1]])+text([f[0]+10,(f[1]+j[1])/2+3],`${c}cm`,"start")+
      (hard?"":text(add(e,[-8,10]),`${t}cm`,"end"));
    const half=w*h+w*t/2+b*c/2;
    return item(`직선 ㄱㄴ을 대칭축으로 오른쪽 도형을 완성합니다. ${hard?`선분 ㄱㄴ의 길이는 ${h+t}cm입니다. `:""}완성된 도형의 넓이를 구하세요.`,
      svg(221,148,"축의 한쪽에 놓인 직사각형과 두 삼각형 모양의 도형",sketch),`${2*half}cm²`,[
        ...(hard?[`직사각형을 넘어선 축의 길이는 ${h+t}−${h}=${t}cm입니다.`]:[]),
        `한쪽 도형은 직사각형과 삼각형 두 개로 나뉩니다. 넓이는 ${w}×${h}+${w}×${t}÷2+${b}×${c}÷2=${half}cm²입니다.`,
        `양쪽의 넓이가 같으므로 ${half}×2=<strong>${2*half}cm²</strong>입니다.`
      ]);
  }
  register("practice-60-original",completedArea,[12,14,4,5,8],[16,15,5,8,6]);

  function glyphRoute([moves],hard) {
    let x=0,y=0;const route=[[0,0]];
    const directions={R:[1,0],D:[0,1],L:[-1,0],U:[0,-1]};
    const parity=[0,0];let solutionIndex=-1;
    const rows=[];
    for (const [i,key] of moves.entries()) {
      const [dx,dy]=directions[key];x+=dx;y+=dy;route.push([x,y]);
      parity[0]^=Number(dx!==0);parity[1]^=Number(dy!==0);
      if(!parity[0]&&!parity[1])solutionIndex=i;
      rows.push(`${marks[i]} ${parity[0]?"홀수":"짝수"}·${parity[1]?"홀수":"짝수"}`);
    }
    const width=185,height=158, fit=scaleFit(route,width,height,24);
    const nodes=route.map(fit);
    const links=nodes.slice(1).map((v,i)=>{
      const u=nodes[i],delta=sub(v,u);const length=Math.hypot(...delta);
      const dir=mul(delta,1/length);const start=add(u,mul(dir,13)),end=add(v,mul(dir,-13));
      const base=add(end,mul(dir,-5)),normal=[-dir[1],dir[0]];
      return line(start,end)+outline([end,add(base,mul(normal,2.5)),add(base,mul(normal,-2.5))],"#292929");
    }).join("");
    const cards=nodes.map((v,i)=>rect(sub(v,[11,11]),22,22,"#fff")+text(add(v,[0,4]),i?marks[i-1]:"9")).join("");
    return item("숫자 카드를 화살표 방향으로 옮길 때마다 두 칸 사이의 변을 대칭축으로 뒤집습니다. 처음 카드와 모양이 같은 것은 어느 것인가요?",
      svg(width,height,"처음 숫자 9와 이동 순서를 표시한 다섯 칸",links+cards),marks[solutionIndex],[
        "왼쪽이나 오른쪽으로 옮기면 좌우가, 위나 아래로 옮기면 위아래가 바뀝니다. 처음과 같으려면 두 방향의 뒤집기 횟수가 각각 짝수여야 합니다.",
        `좌우·위아래 차례로 보면 ${rows.join(", ")}입니다. 따라서 답은 <strong>${marks[solutionIndex]}</strong>입니다.`
      ]);
  }
  register("practice-61-original",glyphRoute,[["D","D","R","D","R"]],[["R","D","D","L","D"]]);

  function parallelSquares([w,a,b],hard) {
    const dist=3*w+2*a+2*b, q=scaleFit([[0,0],[dist,w]],236,118,23);
    const scale=q([1,0])[0]-q([0,0])[0];
    const x1=w+a, x2=w+2*a+w+b;
    const start=[0,w+2*a,2*w+2*a+2*b];
    const three=start.map((x,i)=>rect(q([x,0]),w*scale,w*scale,"#f7f7f7")+text(add(q([x+w/2,w/2]),[0,4]),["가","나","다"][i])).join("");
    const marksForAxis=(x,i)=>axis(add(q([x,0]),[0,-9]),add(q([x,w]),[0,10]))+
      text(add(q([x,0]),[0,-12]),["ㄱ","ㄷ"][i])+text(add(q([x,w]),[0,23]),["ㄴ","ㄹ"][i]);
    const sketch=three+marksForAxis(x1,0)+marksForAxis(x2,1)+text(add(q([w/2,w]),[0,16]),`${w}cm`)+
      text(add(q([x1+a/2,0]),[0,12]),`${a}cm`)+
      (hard?"":text(add(q([x2-b/2,w]),[0,3]),`${b}cm`));
    const answer=a+b+w/2;
    return item(`정사각형 가와 나, 나와 다는 그림의 두 직선에 대해 각각 선대칭입니다. ${hard?`나의 중심에서 직선 ㄷㄹ까지 ${b+w/2}cm입니다. `:""}가와 다의 대칭축에서 가의 가장 가까운 변까지 거리를 구하세요.`,
      svg(236,118,"세 정사각형과 서로 평행한 두 대칭축",sketch),`${answer}cm`,[
        ...(hard?[`나의 중심에서 가까운 변까지 ${w/2}cm이므로 그 변에서 직선 ㄷㄹ까지 ${b+w/2}−${w/2}=${b}cm입니다.`]:[]),
        `두 축 사이의 거리는 ${a}+${w}+${b}=${a+w+b}cm입니다. 가와 다의 대칭축은 두 축의 한가운데에 있으므로 가의 중심에서 새 축까지도 ${a+w+b}cm입니다.`,
        `가의 가까운 변까지는 반 변을 빼서 ${a+w+b}−${w/2}=<strong>${answer}cm</strong>입니다.`
      ]);
  }
  register("practice-63-original",parallelSquares,[8,7,9],[14,8,10]);

  function light([gap,kick],hard) {
    const o=[21,101], d=[211,101], r=ray(d,54,180+kick);
    const upper=ray(o,206,-gap);
    const label1=text(add(ray(o,53,-gap/2),[1,-3]),`${gap}°`);
    const label2=text(add(ray(d,42,180+kick/2),[-5,20]),`${kick}°`);
    const head=ray(r,7,kick+20),tail=ray(r,7,kick-20);
    const sketch=line(o,d)+line(o,upper)+line(d,r)+outline([r,head,tail],"#292929")+
      text(add(o,[-6,11]),"ㅇ")+text(add(d,[8,12]),"ㄷ")+text(add(upper,[-3,-7]),"ㄴ")+text(add(r,[0,-8]),"ㄹ")+label1+label2;
    const n=(90-kick)/gap;
    const angles=Array.from({length:n},(_,i)=>kick+(i+1)*gap);
    return item(`두 반직선 사이의 각은 ${gap}°입니다. 한쪽 반직선 위의 점 ㄷ에서 각 ㅇㄷㄹ이 ${kick}°가 되게 쏜 빛이 두 반직선에 번갈아 반사되어 ㄷ으로 돌아왔습니다. 출발점에 돌아오는 순간을 빼면 몇 번 반사했나요?`,
      svg(238,126,"두 반직선 사이로 처음 쏘아 보낸 빛",sketch),`${2*n-1}번`,[
        `반사 전후에 반직선과 이루는 각은 같고, 다음 반직선에 닿을 때마다 두 반직선 사이의 ${gap}°만큼 커집니다. 첫 반사부터 ${angles.map(a=>a+"°").join(", ")}입니다.`,
        `${n}번째에 수직으로 닿아 온 길을 되돌아갑니다. 앞의 ${n-1}곳에서 한 번씩 더 반사하므로 총 ${n}+${n-1}=<strong>${2*n-1}번</strong>입니다.`
      ]);
  }
  register("t6-3",light,[20,10],[8,18]);
  register("practice-88-original",light,[15,30],[12,18]);

  function isoscelesAxes([gap,offset],hard) {
    const o=[110,32], axis1=95, axis2=axis1-gap;
    const n=ray(o,63,axis1+offset), d=ray(o,63,axis1-offset), r=ray(o,63,2*axis2-axis1-offset);
    const shown=hard?[axis1+180,axis2+360]:[axis2,axis1];
    const given=hard?180-gap:gap, midpoint=(shown[0]+shown[1])/2;
    const labels=[n,d,r].map((v,i)=>text(add(v,[[0,13],[8,8],[12,-2]][i]),"ㄴㄷㄹ"[i])).join("");
    const sketch=outline([o,n,d])+outline([o,n,r])+axis(o,ray(o,83,axis1))+axis(o,ray(o,83,axis2))+
      (hard?axis(o,ray(o,19,axis1+180)):"")+arc(o,25,...shown)+text(add(ray(o,42,midpoint),[0,4]),`${given}°`)+
      text(add(o,[0,-7]),"ㄱ")+text(add(ray(o,83,axis1),[-8,3]),"가")+text(add(ray(o,83,axis2),[15,0]),"나")+labels;
    const answer=90-gap;
    return item("삼각형 ㄱㄴㄷ은 직선 가, 삼각형 ㄱㄴㄹ은 직선 나를 대칭축으로 하는 선대칭도형입니다. 각 ㄱㄹㄷ의 크기를 구하세요.",
      svg(218,132,"공통변 ㄱㄴ을 가진 두 선대칭 삼각형",sketch),`${answer}°`,[
        ...(hard?[`두 축의 작은 각은 180°−${given}°=${gap}°입니다.`]:[]),
        `두 축에 차례로 대칭 이동하면 ㄱㄷ이 ㄱㄹ에 대응하므로 각 ㄷㄱㄹ은 ${gap}°×2=${2*gap}°입니다.`,
        `ㄱㄷ=ㄱㄴ=ㄱㄹ이므로 삼각형 ㄱㄷㄹ의 밑각은 (180°−${2*gap}°)÷2=<strong>${answer}°</strong>입니다.`
      ]);
  }
  register("practice-66-original",isoscelesAxes,[25,19],[32,24]);

  function twoSideArea([length],hard) {
    const a=[0,0],d=[length,0],g=ray(a,length,-30),foot=[g[0],0];
    const gm=[g[0],-g[1]],dm=ray(a,length,-60);
    const fit=scaleFit([a,d,g,gm,dm],211,149,25);
    const [A,D,G,R,M,footDraw]=[a,d,g,gm,dm,foot].map(fit);
    const figure=outline([G,A,D])+axis(G,footDraw)+text(add(G,[0,-8]),"ㄱ")+text(add(A,[-8,7]),"ㄴ")+
      text(add(D,[9,7]),"ㄷ")+text(add(footDraw,[0,13]),"ㄹ")+text(add(A,[16,-9]),"30°")+
      text(add(mul(add(G,footDraw),0.5),[10,2]),`${length/2}cm`,"start");
    const areaValue=length*length/4;
    const solutionFigure=outline([G,M,R,D],"#dedede")+figure+axis(A,M)+axis(footDraw,R)+
      text(add(M,[-5,-6]),"ㄷ′")+text(add(R,[1,13]),"ㄱ′");
    return item(`ㄱㄴ=ㄴㄷ인 이등변삼각형입니다. ${hard?`두 변의 길이 합은 ${2*length}cm입니다.`:`두 변은 각각 ${length}cm입니다.`} ㄴㄷ을 축으로 옮긴 ㄱ의 대응점은 ㄱ′, ㄱㄴ을 축으로 옮긴 ㄷ의 대응점은 ㄷ′입니다. 사각형 ㄱㄷ′ㄱ′ㄷ의 넓이를 구하세요.`,
      svg(211,149,"두 변이 같은 삼각형과 한 수선",figure),`${areaValue}cm²`,[
        ...(hard?[`두 변은 각각 ${2*length}÷2=${length}cm입니다.`]:[]),
        `ㄱㄱ′은 ㄴㄷ에 수직이고 길이가 ${length/2}×2=${length}cm입니다. ㄷ′ㄴㄷ은 30°의 두 배인 60°입니다.`,
        `ㄷ′에서 ㄴㄷ에 수선을 내리면 ㄴ에서 수선의 발까지의 거리는 ${length}÷2=${length/2}cm입니다. 따라서 △ㄱㄷ′ㄱ′과 △ㄱㄱ′ㄷ의 높이 합은 ${length/2}cm입니다.`,
        `두 삼각형의 넓이 합은 ${length}×${length/2}÷2=<strong>${areaValue}cm²</strong>입니다.`
      ],svg(211,149,"두 대칭점으로 완성하고 색칠한 사각형",solutionFigure));
  }
  register("practice-70-original",twoSideArea,[8],[14]);

  function shadedPair([l,h],hard) {
    const g=[0,l],r=[h,0],d=[0,0], m=[0,l-(l*l+h*h)/(2*l)];
    const middle=mul(add(g,r),0.5), axisDir=[l,h], ne=reflect(d,middle,axisDir);
    const angle=-Math.atan2(r[1]-g[1],r[0]-g[0])/pi;
    const rotate=q=>ray([0,0],Math.hypot(...q),Math.atan2(q[1],q[0])/pi+angle);
    const cc=[g,ne,d,r,m,middle].map(rotate);
    const fit=scaleFit(cc,245,140,26);
    const [G,N,D,R,M,U]=cc.map(fit);
    const geometry=outline([G,M,R],"#d6d6d6")+outline([G,N,D])+outline([R,D,N])+line(G,R)+axis(add(U,[0,-13]),add(M,[0,25]))+
      text(add(G,[-8,-7]),"ㄱ")+text(add(N,[-13,7]),"ㄴ")+text(add(D,[13,7]),"ㄷ")+text(add(R,[9,-7]),"ㄹ")+
      text(add(M,[8,7]),"ㅁ")+text(add(U,[10,-6]),"가")+text(add(M,[9,25]),"나");
    const gm=l-m[1], md=m[1], value=gm*h/2;
    const given=hard?`ㄱㄷ은 ${l}cm, ㅁㄷ은 ${md}cm, ㄷㄹ은 ${h}cm입니다.`:`ㄱㅁ은 ${gm}cm이고 ㄷㄹ은 ${h}cm입니다.`;
    return item(`삼각형 ㄱㄴㄷ과 ㄹㄷㄴ은 직선 가나에 대해 선대칭입니다. ㅁ은 두 대각선의 교점이고, 각 ㄱㄷㄹ은 직각입니다. ${given} 색칠한 삼각형의 넓이를 구하세요.`,
      svg(245,140,"선대칭 삼각형 두 개 위에 표시한 색칠 영역",geometry),`${value}cm²`,[
        ...(hard?[`ㄱㅁ은 ㄱㄷ에서 ㅁㄷ을 빼서 ${l}−${md}=${gm}cm입니다.`]:[]),
        `색칠한 삼각형의 밑변을 ㄱㅁ으로 보면 ㄷㄹ은 그 직선에 수직이므로 높이가 됩니다. 넓이는 ${gm}×${h}÷2=<strong>${value}cm²</strong>입니다.`
      ]);
  }
  register("practice-71-original",shadedPair,[20,10],[18,12]);

  function outerAngle([offset],hard) {
    const base=(180+offset)/3, apex=base-offset, g=[0,-Math.tan(base*pi)*40], nP=[-40,0], d=[40,0];
    const u=sub(d,g), v=ray([0,0],1,-offset), t=cross(sub(nP,g),v)/cross(u,v), b=add(g,mul(u,t));
    const m=mul(add(g,nP),0.5), r=[0,0];
    const fit=scaleFit([g,nP,d],193,154,22);
    const [G,N,D,B,M,R]=[g,nP,d,b,m,r].map(fit);
    const sketch=outline([G,N,D])+axis(G,R)+line(N,B)+axis(B,M)+
      text(add(G,[0,-7]),"ㄱ")+text(add(N,[-10,10]),"ㄴ")+text(add(D,[10,10]),"ㄷ")+
      text(add(R,[0,15]),"ㄹ")+text(add(M,[-9,1]),"ㅁ")+text(add(B,[9,3]),"ㅂ");
    const label=hard?`∠ㄱㄴㄷ은 ∠ㄱㄴㅂ보다 ${offset}° 큽니다.`:`∠ㅂㄴㄷ은 ${offset}°입니다.`;
    return item(`큰 삼각형 ㄱㄴㄷ과 작은 삼각형 ㅂㄱㄴ은 각각 ㄱㄹ, ㅂㅁ을 대칭축으로 하는 선대칭도형입니다. ${label} 각 ㄴㅂㄷ의 크기를 구하세요.`,
      svg(193,154,"대칭축을 표시한 큰 삼각형과 내부의 작은 삼각형",sketch),`${2*apex}°`,[
        `큰 삼각형의 밑각은 서로 같습니다. 작은 삼각형의 두 밑각도 같으므로, 큰 꼭짓각은 큰 밑각보다 ${offset}° 작습니다.`,
        `180°+${offset}°는 큰 밑각의 세 배입니다. 큰 밑각은 ${base}°, 큰 꼭짓각은 ${base}°−${offset}°=${apex}°입니다.`,
        `각 ㄴㅂㄷ은 작은 삼각형의 외각이므로 마주 보는 두 내각의 합입니다. ${apex}°×2=<strong>${2*apex}°</strong>입니다.`
      ],svg(193,154,"두 내각의 합과 같은 작은 삼각형의 외각",sketch+text(add(B,[22,12]),`${2*apex}°`,"start")));
  }
  register("practice-72-original",outerAngle,[15],[27]);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root) {
  "use strict";
  const pools=root.HSE_DIFFICULTY_POOLS ||= {};
  const source=root.HSE_SOURCE52_U3_P87_PRACTICE;
  const mark=[..."①②③④"];
  const add=(a,b)=>a.map((v,i)=>v+b[i]);
  const sub=(a,b)=>a.map((v,i)=>v-b[i]);
  const mul=(v,k)=>v.map(x=>x*k);
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
  const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
  const length=v=>Math.hypot(...v);
  const area=poly=>Math.abs(poly.reduce((s,p,i)=>s+cross(p,poly[(i+1)%poly.length]),0))/2;
  const mix=(a,b,t)=>add(a,mul(sub(b,a),t));
  const round=n=>Number(n.toFixed(4));
  const key=p=>p.map(round).join(",");
  const path=(points,closed)=>points.map((v,i)=>`${i?"L":"M"}${key(v)}`).join(" ")+(closed?" Z":"");
  const poly=(ps,shade="#fff")=>`<path d="${path(ps,true)}" fill="${shade}" stroke="#252525"/>`;
  const line=(a,b,dash=false)=>`<path d="${path([a,b])}" fill="none" stroke="#505050"${dash?' stroke-dasharray="3 2"':""}/>`;
  const label=([x,y],value,size=11)=>`<text x="${round(x)}" y="${round(y)}" text-anchor="middle" font-size="${size}">${value}</text>`;
  const dotAt=([x,y],r=2)=>`<circle cx="${round(x)}" cy="${round(y)}" r="${r}" fill="#292929"/>`;
  const circle=([x,y],r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#252525"/>`;
  function svg(w,h,title,body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}" style="display:block;max-width:100%;height:auto;margin:4px auto"><g fill="#252525" stroke-width="1.15" font-family="inherit">${body}</g></svg>`;
  }
  const square=n=>[[0,0],[n,0],[n,n],[0,n]];
  const parts=(points,fit)=>points.map(fit);
  const translate=(start,sc)=>q=>add(start,mul(q,sc));
  const ray=(p,r,deg)=>add(p,[r*Math.cos(deg*Math.PI/180),r*Math.sin(deg*Math.PI/180)]);
  function item(text,figure,answer,steps,answerVisual="") {
    return {prompt:`<div data-four-up-balanced><p>${text}</p>${figure}</div>`,answer,
      solution:steps.map(s=>`<p>${s}</p>`).join(""),
      ...(answerVisual?{answerVisual,answerVisualStatus:"verified-reconstruction"}:{})};
  }
  const register=(name,builder,easy,hard)=>{
    pools[`5-2-u3-${name}`]={easy:[builder(easy,false)],hard:[builder(hard,true)]};
  };

  function fRect(q1,q2,center) {
    const a=q1[0],b=q2[0],w=q1[1],h=q2[1];
    const bounds=[[0,0],[w,0],[w,h],[0,h]];
    const fit=translate(center,1);
    return poly(parts(bounds,fit),"#f3f3f3")+(a?line(fit([a,0]),fit([a,h]),true):"")+(b?line(fit([0,b]),fit([w,b]),true):"");
  }
  function halfSequence(drawing, chosenX=72) {
    return fRect([23,46],[23,46],[12,18])+label([68,45],"→",15)+
      fRect([23,46],[0,23],[83,29.5])+label([138,45],"→",15)+
      fRect([0,46],[0,46],[chosenX+88,17])+drawing;
  }
  function grid(size, origin, display) {
    const fit=translate(origin,display/size);
    return Array.from({length:size+1},(_,i)=>line(fit([i,0]),fit([i,size]))+
      line(fit([0,i]),fit([size,i]))).join("");
  }
  const gcd=(a,b)=>b===0?a:gcd(b,a%b);
  function remainder([size,hs,ws],hard) {
    const [left,right]=ws, [top,bottom]=hs;
    const axis=left, mid=(top+bottom)/2;
    const cuts=[[0,mid],[axis,top],[axis+right,mid],[axis,bottom]];
    const cutArea=(left+right)*(bottom-top)/2;
    const q=translate([158,15],46/size);
    const first=fRect([23,46],[23,46],[12,15])+label([69,43],"→",16)+
      fRect([23,46],[0,23],[83,26.5])+label([139,43],"→",16);
    const sketch=first+grid(size,[158,15],46)+poly(parts(cuts,q),"#9b9b9b");
    const total=size*size, reduced=gcd(cutArea,total);
    const answer=`${(total-cutArea)/reduced}/${total/reduced}`;
    return item("정사각형 종이를 가로와 세로로 한 번씩 반으로 접고, 접힌 종이에서 색칠한 부분을 잘라 냈습니다. 펼쳤을 때 남은 넓이는 처음 넓이의 몇 분의 몇인가요?",
      svg(220,78,"정사각형을 두 번 접고 모눈에 나타낸 잘라 낼 부분",sketch),answer,[
        `접힌 종이는 ${size}×${size}=${total}칸입니다. 색칠한 도형을 위아래 꼭짓점을 잇는 선으로 나누면 밑변이 ${bottom-top}칸이고 높이가 각각 ${left}칸, ${right}칸인 두 삼각형이 생깁니다.`,
        `잘라 낸 넓이는 (${left}+${right})×${bottom-top}÷2=${cutArea}칸입니다. 네 겹이 같은 비율로 잘리므로 펼쳐도 남는 비율은 (${total}−${cutArea})/${total}=<strong>${answer}</strong>입니다.`
      ]);
  }
  register("t6-2",remainder,[4,[0,2],[2,2]],[6,[0,4],[2,3]]);
  register("practice-82-original",remainder,[3,[0,2],[1,2]],[5,[0,4],[3,2]]);

  function crossCut([horizontal,vertical]) {
    const fit=translate([160,17],46/4);
    const cuts=horizontal.map(v=>line(fit([0,v]),fit([4,v]),true)).join("")+vertical.map(v=>line(fit([v,0]),fit([v,4]),true)).join("");
    const sketch=halfSequence(cuts);
    const rows=2*horizontal.length+1, cols=2*vertical.length+1;
    return item(`정사각형 종이를 그림처럼 가로와 세로로 한 번씩 반으로 접었습니다. 점선을 따라 가로 ${horizontal.length}번, 세로 ${vertical.length}번 끝에서 끝까지 자른 뒤 펼치면 모두 몇 조각인가요?`,
      svg(223,83,"종이를 두 번 접은 뒤 점선대로 가로와 세로로 자르는 순서",sketch),`${rows*cols}조각`,[
        `펼치면 가로 자른 선은 ${2*horizontal.length}개, 세로 자른 선은 ${2*vertical.length}개입니다. 모두 서로 떨어진 선입니다.`,
        `가로로 ${rows}구간, 세로로 ${cols}구간이므로 ${rows}×${cols}=<strong>${rows*cols}조각</strong>입니다.`
      ]);
  }
  register("practice-85-original",crossCut,[[1],[2.5]],[[1,3],[2]]);

  function trimTriangles([extra],hard) {
    const fit=translate([160,17],46/4);
    const d=line(fit([0,0]),fit([4,4]),true);
    const second=extra?line(fit([0,2]),fit([4,2]),true):"";
    const count=extra?6:4;
    return item("그림처럼 정사각형 종이를 두 번 반으로 접고, 접힌 종이를 점선을 따라 자릅니다. 펼쳤을 때 삼각형 모양의 조각은 몇 장인가요?",
      svg(223,83,"두 번 접은 종이의 대각선과 추가 절단선",halfSequence(d+second)),`${count}장`,[
        "접힌 종이의 대각선은 펼치면 처음 정사각형의 두 대각선이 됩니다.",
        extra?"가로 절단선은 위와 아래에 하나씩 나타납니다. 위쪽 띠의 양 끝에서 두 장, 아래쪽 띠의 양 끝에서 두 장, 가운데 띠의 위아래에서 두 장의 삼각형이 생깁니다.":"두 대각선이 가운데서 만나 처음 정사각형이 네 개의 삼각형으로 나뉩니다.",
        `따라서 삼각형은 <strong>${count}장</strong>입니다.`
      ]);
  }
  register("practice-79-original",trimTriangles,[false],[true]);

  function distanceSign(q,[a,b]) { return cross(sub(b,a),sub(q,a)); }
  function reflect(q,[a,b]) {
    const u=sub(b,a), v=sub(q,a);
    return add(a,sub(mul(u,2*dot(u,v)/dot(u,u)),v));
  }
  function unique(points) { return [...new Map(points.map(q=>[key(q),q])).values()]; }
  function clip(points,axis,sign) {
    const out=[];
    for (const [i,a] of points.entries()) {
      const b=points[(i+1)%points.length];
      const da=sign*distanceSign(a,axis),db=sign*distanceSign(b,axis);
      if(da>=-1e-8)out.push(a);
      if(da*db < -1e-8)out.push(mix(a,b,da/(da-db)));
    }
    return unique(out);
  }
  function fold(layers,axis) {
    return layers.flatMap(layer=>{
      const fixed=clip(layer.poly,axis,-1), moving=clip(layer.poly,axis,1);
      const next=[];
      if(area(fixed)>1e-8)next.push({poly:fixed,undo:layer.undo});
      if(area(moving)>1e-8)next.push({poly:moving.map(q=>reflect(q,axis)),undo:q=>layer.undo(reflect(q,axis))});
      return next;
    });
  }
  function inside(q,region) {
    const signs=region.map((p,i)=>distanceSign(q,[p,region[(i+1)%region.length]]));
    return signs.every(v=>v>=-1e-8)||signs.every(v=>v<=1e-8);
  }
  function sequence(original,axes) {
    const snapshots=[[{poly:original,undo:q=>q}]];
    for(const axis of axes) snapshots.push(fold(snapshots.at(-1),axis));
    return snapshots;
  }
  function depict(layers,fit) {
    return layers.map((l,i)=>`<path d="${path(parts(l.poly,fit),true)}" fill="${i?"none":"#f2f2f2"}" stroke="#292929"/>`).join("");
  }
  function arrow(a,b) {
    const u=mul(sub(b,a),1/length(sub(b,a))), v=[-u[1],u[0]], c=sub(b,mul(u,5));
    return line(a,b)+poly([b,add(c,mul(v,2.2)),sub(c,mul(v,2.2))],"#292929");
  }
  function foldArt(snapshots, axes, punchPoints, rowY=15) {
    return snapshots.map((layers,i)=>{
      const fit=translate([13+i*73,rowY],5.3);
      const lines=depict(layers,fit);
      if(i>=axes.length) return lines+punchPoints.map(q=>dotAt(fit(q),2)).join("");
      const axis=axes[i], mid=mul(add(...axis),0.5), orient=sub(axis[1],axis[0]), side=[-orient[1],orient[0]];
      const off=mul(side,13/length(side)), c=fit(mid);
      return lines+line(...parts(axis,fit),true)+arrow(add(c,off),sub(c,off))+label([65+i*73,rowY+31],"→",15);
    }).join("");
  }
  const diagonal1=[[0,0],[8,8]], diagonal2=[[0,8],[8,0]];
  const perpendicular=[[4,8],[4,0]];
  const squareAxes=[diagonal1,diagonal2,perpendicular];
  const triangularFold=[[[5,8],[5,0]],[[8,2],[0,2]]];
  const triangle=[[0,0],[8,0],[8,8]];
  function punch([isSquare, pressed, position],hard) {
    const outer=isSquare?square(8):triangle, axes=isSquare?squareAxes:triangularFold;
    const states=sequence(outer,axes);
    const opened=unique(pressed.flatMap(q=>states.at(-1).filter(layer=>inside(q,layer.poly)).map(layer=>layer.undo(q))));
    const candidate=[...opened];
    const available=[];
    for(let x=1;x<8;x++)for(let y=1;y<8;y++)if(inside([x,y],outer)&&!opened.some(v=>length(sub(v,[x,y]))<0.7))available.push([x,y]);
    const alternatives=[
      candidate.slice(1).concat([available[2]]),
      candidate.slice(0,-1).concat([available[4]]),
      candidate.slice(1).concat([available[7]])
    ];
    alternatives.splice(position,0,candidate);
    const options=alternatives.map((points,i)=>{
      const fit=translate([34+i*63,79],5.4);
      return poly(parts(outer,fit),"#f7f7f7")+points.map(v=>dotAt(fit(v),1.6)).join("")+label([55+i*63,138],mark[i]);
    }).join("");
    const fit=translate([66,15],8);
    const proof=poly(parts(outer,fit),"#f7f7f7")+opened.map(v=>dotAt(fit(v),2)).join("");
    return item("종이를 화살표 방향으로 접고, 검은 점에 펀치로 구멍을 뚫습니다. 원래대로 펼친 그림을 고르세요.",
      svg(309,145,"접는 과정과 펼친 모양의 네 가지 보기",foldArt(states,axes,pressed)+options),mark[position],[
        "마지막에 접은 선부터 거꾸로 펼칩니다. 구멍이 접혀 있던 층에 있으면 그 위치를 접는 선의 반대편에 옮깁니다.",
        `겹쳐 있던 종이를 모두 펴면 구멍은 ${opened.length}개이고, 위치가 일치하는 그림은 <strong>${mark[position]}</strong>입니다.`
      ],svg(194,94,"종이를 펼쳐 나타난 모든 구멍",proof));
  }
  register("practice-76-original",punch,[true,[[2.6,1]],0],[true,[[2.9,1.9],[1.65,0.65]],3]);
  register("practice-84-original",punch,[false,[[3.7,3.1]],2],[false,[[4.35,3.4],[3.15,2.8]],1]);

  function inverseCut([numbers],hard) {
    const outer=square(8), axes=[diagonal1,diagonal2], states=sequence(outer,axes);
    const tagged=[[4,4],[2,2],[0,0],[4,0],[8,0],[6,2]];
    const chosen=numbers.map(i=>tagged[i-1]);
    const reflectLine=(segment,axis)=>segment.map(q=>reflect(q,axis));
    const cutLines=axes.slice().reverse().reduce((segments,axis)=>[...segments,...segments.map(l=>reflectLine(l,axis))],[chosen]);
    const stageArt=foldArt(states,axes,[]);
    const taggedFit=translate([159,15],5.3);
    const tags=tagged.map((q,i)=>dotAt(taggedFit(q),1.6)+
      label(add(taggedFit(q),[[0,12],[-7,8],[-5,-6],[0,-6],[4,-6],[7,8]][i]),i+1)).join("");
    const resultFit=translate([248,14],5.5);
    const drawn=poly(parts(outer,resultFit),"#f0f0f0")+cutLines.map(l=>line(...parts(l,resultFit),true)).join("")+
      label([272,76],"펼친 모습");
    const answer=`${numbers[0]}${numbers[0]===1?"과":"와"} ${numbers[1]}`;
    return item("정사각형 종이를 그림처럼 두 번 접고 번호가 붙은 두 점을 잇는 선을 따라 잘랐습니다. 펼친 결과를 보고 자른 두 점의 번호를 쓰세요.",
      svg(309,82,"두 번 접은 삼각형의 번호와 펼쳤을 때 나타난 자른 선",stageArt+tags+drawn),answer,[
        "펼친 모습에서 접힌 삼각형이 놓이는 자리 안의 절단선을 찾습니다. 그 선의 양 끝을 번호가 붙은 삼각형에 옮깁니다.",
        `번호가 ${answer}인 두 점을 이은 선을 접은 순서의 반대로 대칭 이동하면 펼친 모습의 절단선과 일치합니다. 답은 <strong>${answer}</strong>입니다.`
      ],svg(309,82,"번호가 붙은 삼각형 위에 절단선을 표시한 풀이",stageArt+tags+line(...parts(chosen,taggedFit),true)+drawn));
  }
  register("practice-74-original",inverseCut,[[2,4]],[[1,4]]);

  function foldedDisk([sides],hard) {
    const wedge=180/sides;
    const center=[145,68], radius=45;
    const sideA=ray(center,radius,0), sideB=ray(center,radius,-wedge);
    const foot=ray(center,radius*Math.cos(wedge*Math.PI/180),-wedge);
    const sector=`<path d="M${key(center)} L${key(sideA)} A45,45 0 0,0 ${key(sideB)} Z" fill="#f5f5f5" stroke="#292929"/>`;
    const c0=[45,59],c1=[239,59];
    const wedgeArt=sector+poly([center,sideA,foot],"#d3d3d3")+line(sideA,foot,true)+dotAt(foot,1.8)+
      label(add(sideA,[4,15]),"ㄱ")+label(add(foot,[-8,-5]),"ㄷ")+label(add(sideB,[4,-7]),"ㄴ")+
      label(add(center,[-9,9]),"ㅇ")+label(add(center,[14,-7]),`${wedge}°`);
    const first=circle(c0,34)+line(ray(c0,34,0),ray(c0,34,180),true);
    const vertices=Array.from({length:sides},(_,i)=>ray(c1,34,i*360/sides));
    const last=circle(c1,34);
    const answer=sides===3?"원에 내접하는 정삼각형":"원에 내접하는 정사각형";
    return item(`원 종이를 반으로 접은 뒤 ${wedge}°인 부채꼴이 되도록 접었습니다. ${hard?"ㄱ에서 반지름 ㅇㄴ에 내린 수선의 발이 ㄷ입니다.":"ㄷ은 반지름 ㅇㄴ의 가운데점입니다."} ㄷ과 ㄱ을 잇는 점선을 따라 잘랐을 때, 색칠한 부분이 펼쳐진 모양을 그리세요.`,
      svg(282,108,"처음 원, 절단선을 표시한 접힌 부채꼴, 펼쳐 그릴 빈 원",first+label([95,64],"→",15)+wedgeArt+label([205,64],"→",15)+last),answer,[
        `절단선을 접는 반지름에 대칭으로 옮기면 바깥 원 위 꼭짓점이 ${2*wedge}° 간격으로 생깁니다.`,
        `360°÷${2*wedge}°=${sides}이고, 이웃한 꼭짓점을 잇는 변의 길이가 모두 같습니다. 따라서 <strong>${answer}</strong>으로 펼쳐집니다.`
      ],svg(282,108,"접었던 부분을 펼쳐 원에 내접하게 완성한 도형",first+wedgeArt+last+poly(vertices,"#cecece")));
  }
  register("practice-78-original",foldedDisk,[3],[4]);

  function neutral(source) {
    return source.replace(/#[0-9a-f]{6}\b/gi,color=>{
      const rgb=color.slice(1).match(/../g).map(s=>parseInt(s,16));
      return "#"+Math.round(rgb.reduce((s,v)=>s+v)/3).toString(16).padStart(2,"0").repeat(3);
    });
  }
  function scaled86([factor],hard) {
    const base=source.build(86);
    const q=neutral(base.prompt.match(/<svg\b[\s\S]*?<\/svg>/)[0]).replace('<text x="97" y="-13">3cm','<text x="97" y="-33">3cm');
    const fix=svg=>svg.replace(/(3|5|8|11)cm/g,(_,v)=>`${Number(v)*factor}cm`);
    const prompt=hard?fix(q).replaceAll(`${3*factor}cm`,"?"):fix(q);
    const proof=fix(neutral(base.answerVisual).replace('>3</text>','>3cm</text>'));
    const answer=43.5*factor*factor, a=3*factor,b=5*factor,h=8*factor,w=11*factor;
    return item(`직사각형 종이를 그림과 같이 접은 뒤 ㄷ을 지나고 ㄱㅁ과 평행한 점선을 따라 자릅니다. ${hard?`오른쪽에 표시한 길이는 위쪽에 표시한 길이보다 ${b-a}cm 깁니다. `:""}펼쳤을 때 꼭짓점 ㄱ이 포함된 부분의 넓이를 구하세요.`,
      prompt.replace(/<svg class="[^"]+"/,'<svg xmlns="http://www.w3.org/2000/svg" style="display:block;width:min(100%,240px);height:auto;margin:4px auto"'),`${answer}cm²`,[
        ...(hard?[`위쪽에 표시한 길이는 ${b}−${b-a}=${a}cm입니다.`]:[]),
        `접힌 직각이등변삼각형의 두 직각변은 같습니다. 종이의 세로는 ${b}+${a}=${h}cm, 가로는 ${h}+${a}=${w}cm입니다.`,
        `펼친 그림에서 ㄱ을 포함한 부분은 직사각형에서 직각변이 각각 ${h}cm, ${b}cm인 두 직각이등변삼각형을 뺀 부분입니다.`,
        `넓이는 ${w}×${h}−${h}×${h}÷2−${b}×${b}÷2=<strong>${answer}cm²</strong>입니다.`
      ],proof.replace(/<svg class="[^"]+"/,'<svg xmlns="http://www.w3.org/2000/svg" style="display:block;width:min(100%,242px);height:auto;margin:4px auto"'));
  }
  register("practice-86-original",scaled86,[2],[3]);

  function creaseParallelograms([all],hard) {
    const q=source.build(87);
    const figure=neutral(q.prompt.match(/<svg\b[\s\S]*?<\/svg>/)[0])
      .replace(/<svg class="[^"]+"/,'<svg xmlns="http://www.w3.org/2000/svg" style="display:block;width:min(100%,235px);height:auto;margin:4px auto"');
    const solved=neutral(q.answerVisual).match(/<g transform="translate\([^>]+>[\s\S]*?<\/g>/g);
    const valid=all?solved:solved.slice(0,4);
    const proof=svg(440,all?220:112,"조건에 맞는 평행사변형",valid.join(""));
    return item(hard?"그림처럼 정사각형 종이를 네 번 접었다 폅니다. 종이의 테두리와 접은 선으로 만들 수 있는 직사각형이 아닌 평행사변형 중, 한 변이 테두리와 겹치는 것은 모두 몇 개인가요?":
      "그림처럼 정사각형 종이를 네 번 접었다 폅니다. 종이의 변과 접은 선으로 만들 수 있는 직사각형이 아닌 평행사변형 중, 가로 방향의 변이 있는 것은 모두 몇 개인가요?",
      figure,`${valid.length}개`,[
        "직사각형을 제외하면 가로 또는 세로 방향의 선과, 기울어진 방향의 선을 한 쌍씩 골라야 합니다. 각 기울기에 가로 방향과 만나는 경우가 두 개씩입니다.",
        hard?"세로 방향과 만나는 경우도 기울기별로 두 개씩입니다. 여덟 도형은 모두 바깥쪽 가로변이나 세로변 한 곳을 공유합니다.":"두 기울기가 있으므로 가로 방향의 변이 있는 것은 2×2=4개입니다.",
        `따라서 조건에 맞는 것은 <strong>${valid.length}개</strong>입니다.`
      ],proof);
  }
  register("practice-87-original",creaseParallelograms,[false],[true]);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {

(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS ||= {};
  const numbers = ["①","②","③","④","⑤"];
  const register = (id, build) => { pools[`5-2-u5-${id}`] = {easy:[build(false)],hard:[build(true)]}; };

  function item(prompt, sketch, answer, steps, answerVisual = "") {
    return {
      prompt:`<div data-four-up-balanced><p>${prompt}</p>${sketch}</div>`,
      answer,
      solution:`<ol>${steps.map(step=>`<li>${step}</li>`).join("")}</ol>`,
      ...(answerVisual ? {answerVisual,answerVisualStatus:"verified-reconstruction"} : {})
    };
  }

  const sum=(a,b)=>a.map((v,i)=>v+b[i]), scale=(a,n)=>a.map(v=>v*n);
  const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), same=(a,b)=>a.every((v,i)=>v===b[i]);
  const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
  const fmt=n=>Number(n.toFixed(3)), point=p=>p.map(fmt).join(",");
  const top=[0,0,1], front=[0,-1,0], right=[1,0,0];
  const directions=[top,front,right,scale(top,-1),scale(front,-1),scale(right,-1)];
  const viewBases=[[right,scale(front,-1),top],[right,scale(top,-1),front],[scale(front,-1),scale(top,-1),right]];
  const topPaperBasis=[right,front,top];
  const rotations=directions.flatMap(x=>directions.filter(y=>!dot(x,y)).map(y=>[x,y,cross(x,y)]));
  const rotate=(vector,matrix)=>sum(sum(scale(matrix[0],vector[0]),scale(matrix[1],vector[1])),scale(matrix[2],vector[2]));
  const plane=([u,v,n],x,y)=>sum(sum(scale(u,x),scale(v,y)),n);
  const corners=basis=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>plane(basis,x,y));

  const figure=(w,h,label,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="display:block;width:min(100%,410px);height:auto;margin:.25em auto"><g stroke="#222" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const rect=({x,y,w,h},fill="#fff")=>`<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" fill="${fill}"/>`;
  const polygon=(pts,fill="#fff")=>`<polygon points="${pts.map(point).join(" ")}" fill="${fill}"/>`;
  const text=(p,label,size=10)=>`<text x="${fmt(p[0])}" y="${fmt(p[1])}" text-anchor="middle" dominant-baseline="central" font-size="${size}" fill="#222" stroke="none">${label}</text>`;
  const line=(a,b,weight=1.45,dashed=false)=>`<path d="M${point(a)}L${point(b)}" stroke-width="${weight}"${dashed?' stroke-dasharray="3 2" stroke="#666"':""} fill="none"/>`;
  const circle=(p,r,fill="#fff")=>`<circle cx="${fmt(p[0])}" cy="${fmt(p[1])}" r="${r}" fill="${fill}"/>`;

  const shapes=[
    [[1,1],[1,0],[0,1],[2,1],[3,1],[1,2]],
    [[1,1],[1,0],[0,1],[2,1],[3,1],[2,2]],
    [[0,1],[0,0],[1,1],[2,1],[3,1],[2,2]],
    [[1,1],[0,0],[1,0],[2,1],[2,2],[3,2]],
    [[1,1],[0,0],[0,1],[2,1],[2,2],[3,2]],
    [[1,1],[2,0],[3,0],[2,1],[0,1],[0,2]]
  ];
  const folds=[
    [1,0,(u,v,n)=>[scale(n,-1),v,u]],[-1,0,(u,v,n)=>[n,v,scale(u,-1)]],
    [0,1,(u,v,n)=>[u,scale(n,-1),v]],[0,-1,(u,v,n)=>[u,n,scale(v,-1)]]
  ];

  function net(cells,anchor=viewBases[1],dims=[1,1,1]) {
    const length=axis=>dot(axis.map(Math.abs),dims);
    const faces=[{index:0,basis:anchor,x:0,y:0,w:length(anchor[0]),h:length(anchor[1])}];
    for(const face of faces) for(const [dx,dy,fold] of folds) {
      const index=cells.findIndex(cell=>same(cell,sum(cells[face.index],[dx,dy])));
      if(index===-1 || faces.some(one=>one.index===index)) continue;
      const basis=fold(...face.basis), w=length(basis[0]), h=length(basis[1]);
      faces.push({index,basis,w,h,x:face.x+(dx===1?face.w:dx===-1?-w:0),y:face.y+(dy===1?face.h:dy===-1?-h:0)});
    }
    if(faces.length!==6 || new Set(faces.map(f=>point(f.basis[2]))).size!==6) throw Error("Invalid solid net");
    return faces.sort((a,b)=>a.index-b.index);
  }

  function arrange(faces,x0,y0,width,height) {
    const xmin=Math.min(...faces.map(f=>f.x)), ymin=Math.min(...faces.map(f=>f.y));
    const spanX=Math.max(...faces.map(f=>f.x+f.w))-xmin, spanY=Math.max(...faces.map(f=>f.y+f.h))-ymin;
    const size=Math.min(width/spanX,height/spanY);
    return faces.map(f=>({...f,x:x0+(width-spanX*size)/2+(f.x-xmin)*size,y:y0+(height-spanY*size)/2+(f.y-ymin)*size,w:f.w*size,h:f.h*size}));
  }

  const flat=(f,p)=>[f.x+(dot(p,f.basis[0])+1)*f.w/2,f.y+(dot(p,f.basis[1])+1)*f.h/2];
  const project=([a,b,c],[x,y,z],depth)=>[a*.72*x+b*.34*y,-b*depth*y-c*.69*z];
  function projectAt(x,y,w,h,dims,depth=.24) {
    const [u,v]=project([1,1,1],dims,depth), s=Math.min(w/(2*u),h/(-2*v));
    return p=>sum([x+w/2,y+h/2],scale(project(p,dims,depth),s));
  }

  function solid(plot, paint=()=>"", outside="") {
    return viewBases.map((basis,i)=>polygon(corners(basis).map(plot),["#fff","#fafafa","#eee"][i])).join("")
      +viewBases.map((basis,i)=>paint(plot,basis,i)).join("")+outside;
  }

  function hiddenEdges(plot) {
    const inside=[-1,1,-1], near=[[-1,1,1],[-1,-1,-1],[1,1,-1]];
    return near.map(p=>line(plot(inside),plot(p),.8,true)).join("");
  }

  function mark(plot,basis,label,segments) {
    if (!label) return "";
    const positions=[[-.55,-.61],[.55,-.61],[-.55,.61],[.55,.61]].map(([x,y])=>plot(plane(basis,x,y)));
    const distance=(p,a,b)=>{
      const axis=sum(b,scale(a,-1)), delta=sum(p,scale(a,-1));
      const t=Math.max(0,Math.min(1,dot(delta,axis)/dot(axis,axis)));
      return Math.hypot(...sum(delta,scale(axis,-t)));
    };
    const p=positions.find(p=>segments.every(([a,b])=>distance(p,plot(a),plot(b))>5)) || positions[0];
    return circle(p,4.3)+text(p,label,7);
  }

  const faceSegments=(lines,n)=>lines.filter(([axis])=>same(axis,n)).map(([,a,b])=>[a,b]);
  function faceContent(plot,basis,lines,anchors) {
    const segments=faceSegments(lines,basis[2]), label=anchors.find(([n])=>same(n,basis[2]))?.[1];
    return segments.map(([a,b])=>line(plot(a),plot(b))).join("")+mark(plot,basis,label,segments);
  }

  const visibleAnchors=[[front,"가"],[top,"나"]];
  function pair(faces,dims,netLines,solidLines,{hidden=false,wireframe=false,reverse=false,anchors=visibleAnchors}={}) {
    const layout=arrange(faces,reverse?7:108,9,reverse?190:201,96);
    const plot=projectAt(reverse?211:11,12,85,87,dims);
    const paper=layout.map(f=>rect(f)+faceContent(p=>flat(f,p),f.basis,netLines,anchors)).join("");
    const projected=solid(plot,(plot,basis)=>faceContent(plot,basis,solidLines,anchors),wireframe?hiddenEdges(plot):"");
    const back=hidden?solidLines.filter(([n])=>!viewBases.some(b=>same(n,b[2]))).map(([,a,b])=>line(plot(a),plot(b),1.1,true)).join(""):"";
    return figure(317,115,reverse?"전개도와 직육면체의 겨냥도":"직육면체의 겨냥도와 전개도",paper+projected+back);
  }


  const back=scale(front,-1),left=scale(right,-1),bottom=scale(top,-1);
  const faceBasis=[...viewBases, [left,back,bottom], [left,bottom,back], [front,bottom,left]];
  const faceName=axis=>["윗면","앞면","오른쪽 면","밑면","뒤쪽 면","왼쪽 면"][directions.findIndex(n=>same(n,axis))];
  const cubeVertices=[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]];
  const cubeEdges=cubeVertices.flatMap((a,i)=>cubeVertices.slice(i+1).filter(b=>a.filter((x,j)=>x!==b[j]).length===1).map(b=>[a,b]));
  const diagonalPath=vertices=>vertices.map((a,i)=>{
    const b=vertices[(i+1)%vertices.length];
    return [a.map((x,j)=>x===b[j]?x:0),a,b];
  });

  function section(value) {
    return faceBasis.flatMap(basis=>{
      const ring=corners(basis);
      const found=[];
      for (const [i,a] of ring.entries()) {
        const b=ring[(i+1)%4], u=value(a),v=value(b);
        const endpoint=u===0?a:u*v<0?sum(a,scale(sum(b,scale(a,-1)),u/(u-v))):null;
        if(endpoint&&!found.some(p=>same(p,endpoint))) found.push(endpoint);
      }
      if(found.length===0) return [];
      if(found.length!==2) throw Error("Section must meet two points on each crossed face");
      return [[basis[2],...found]];
    });
  }

  function topology(hard) {
    const dims=hard?[3,2.8,1.6]:[4,2.4,3.5], marking=hard?["ㅁ","ㄷ","ㄱ","ㅂ","ㄴ","ㅅ","ㅇ","ㄹ"]:["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅅ","ㅇ"];
    const vertex=p=>marking[cubeVertices.findIndex(v=>same(v,p))];
    const sideLabel=n=>`면 ${corners(faceBasis.find(b=>same(b[2],n))).map(vertex).join("")}`;
    const selected=hard?front:top, selected2=hard?top:right;
    const hidden=[bottom,back,left].map(sideLabel).join(", ");
    const hiddenCorner=[-1,1,-1];
    const edgeAnswers=cubeEdges.filter(e=>e.some(p=>same(p,hiddenCorner))).map(e=>e.map(vertex).join("")).join(", ");
    const opposite=sideLabel(scale(selected,-1));
    const sideDirections=directions.filter(n=>dot(n,selected2)===0).map(sideLabel).join(", ");
    const projection=projectAt(101,15,108,64,dims);
    const offsets=[[-8,-3],[6,-4],[8,-4],[-1,-7],[-8,6],[3,7],[9,3],[7,-7]];
    const drawing=figure(310,94,"꼭짓점의 기호와 보이지 않는 모서리를 표시한 직육면체",
      solid(projection,()=>"",hiddenEdges(projection))+cubeVertices.map((p,i)=>text(sum(projection(p),offsets[i]),marking[i],10)).join("")).replace("height:auto;","height:auto;max-height:80px;");
    const q=[hard?"점선 셋이 만나는 점을 포함한 면은?":"보이지 않는 면은?","보이지 않는 모서리는?",
      `${sideLabel(selected)}의 맞은편 면은?`,`${sideLabel(selected2)}가 밑면일 때 옆면은?`,
      "꼭짓점·모서리·면은 각각 몇 개인가요?",hard?"전개도를 만들 때 2개를 잘랐다면 몇 개를 더 자를까요?":"전개도를 만들 때 자를 모서리는 몇 개인가요?"];
    return item("직육면체를 보고 물음에 답하세요.",drawing+
      `<ol style="margin:.2em 0;padding-left:1.4em;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.05em 1.2em;line-height:1.25;font-size:.93em">${q.map(v=>`<li>${v}</li>`).join("")}</ol>`,
      "각 물음의 답은 풀이 참고",[
        hard?`점선 세 개가 만나는 ${vertex(hiddenCorner)}을 포함한 면은 ${hidden}입니다.`:`보이지 않는 세 면은 ${hidden}입니다.`,
        `점선 모서리는 ${edgeAnswers}입니다.`,`${sideLabel(selected)}와 마주 보는 면은 ${opposite}입니다.`,
        `두 밑면에 나란하지 않은 네 면은 ${sideDirections}입니다.`,"꼭짓점 8개, 모서리 12개, 면 6개입니다.",
        hard?"여섯 면을 전개도로 잇는 모서리는 5개이므로 모두 12−5=7개를 자릅니다. 이미 2개를 잘랐으므로 7−2=5개를 더 자릅니다.":
          "여섯 면을 전개도로 잇는 모서리는 5개입니다. 따라서 나머지 12−5=7개를 자릅니다."
      ]);
  }
  register("e1-exploration",topology);

  function packing(hard) {
    const dims=hard?[5,5,5]:[5,3,3], result=hard?42:10;
    const sizes=[1,2,3];
    const sample=sizes.map((size,i)=>solid(projectAt(19+i*43,62-size*14,size*13,size*14,[1,1,1]))
      +text([19+i*43+size*6.5,70],`${size} cm`,10)).join("");
    const target=dims.join(" × ");
    const picture=figure(313,80,"한 모서리가 1, 2, 3 cm인 정육면체와 채울 상자",
      sample+solid(projectAt(184,5,113,58,dims))+text([240,70],`${target} cm`,10));
    const last=hard?"(5×5×5)−(3×3×3)−7×(2×2×2)=42(개)입니다.":"(5×3×3)−(3×3×3)−(2×2×2)=10(개)입니다.";
    return item(`모서리가 1 cm, 2 cm, 3 cm인 정육면체로 가로 ${dims[0]} cm, 세로 ${dims[1]} cm, 높이 ${dims[2]} cm인 상자를 채웁니다. 세 종류를 모두 사용하고 면은 상자 벽과 나란히 놓습니다. 1 cm 정육면체는 적어도 몇 개 필요한가요?`,
      picture,`${result}개`,[
        "한 방향으로 상자의 한쪽 벽부터 맞닿는 작은 정육면체를 차례로 따라갑니다. 각각의 모서리가 정수이므로 각 면은 1 cm 격자에 놓입니다.",
        "3 cm 정육면체 두 개가 겹치지 않으려면 어느 한 방향으로 적어도 6 cm가 필요하므로, 3 cm 정육면체는 한 개만 넣을 수 있습니다.",
        hard?"가로·세로·높이 모두 둘째와 넷째 칸에 해당하는 여덟 개의 1 cm 칸을 표시합니다. 2 cm 정육면체에는 표시된 칸이 정확히 하나씩 들어갑니다. 3 cm 정육면체가 표시를 적어도 하나 덮으므로 2 cm 정육면체는 최대 7개입니다.":
          "2 cm 정육면체는 3 cm 정육면체와 가로 방향으로만 떨어져 놓일 수 있습니다. 남은 2 cm 폭의 공간의 단면은 3 cm×3 cm이므로 2 cm 정육면체가 한 개만 들어갑니다.",
        hard?"상자를 2 cm 정육면체 8개가 들어가는 4 cm 정육면체 부분으로 나눕니다. 이 중 뒤쪽 위 모서리 칸 하나를 빼고 나머지 7개를 놓습니다. 빈 모서리에 3 cm 정육면체를 상자 벽 3개에 붙여 놓으면 어느 2 cm 정육면체와도 겹치지 않습니다.":
          "3 cm 정육면체와 2 cm 정육면체를 가로로 나란히 놓고 빈 곳을 1 cm 정육면체로 채우면 이 배치가 가능합니다.",
        last
      ]);
  }
  register("practice-13-aligned-practice",packing);

  function oneLoop(hard) {
    const faces=net(hard?shapes[4]:shapes[1]);
    const lines=section(hard?([x,y,z])=>z-.55*x-.25*y:([x,y,z])=>y);
    const given=lines.filter(([n])=>same(n,hard?front:top));
    return item("왼쪽 정육면체를 한 바퀴 도는 선을 오른쪽 전개도에 그리세요. 점선은 보이지 않는 면의 선입니다.",
      pair(faces,[1,1,1],given,lines,{hidden:true,wireframe:true}),"전개도에 그린 선은 풀이 그림 참고",[
        "가 면과 나 면을 기준으로, 겨냥도와 전개도에서 같은 면을 찾아 맞춥니다.",
        hard?"이어지는 두 면에서 같은 모서리의 같은 점을 찍어 선분을 연결합니다. 높이가 달라지는 두 선분을 가로 중간선으로 바꾸지 않습니다.":
          "겨냥도에서 한 줄이 네 면에 이어집니다. 접을 때 맞닿는 모서리의 가운데점끼리 이어 그립니다."
      ],pair(faces,[1,1,1],lines,lines,{hidden:true,wireframe:true}));
  }
  register("e3-mission-1",oneLoop);

  const visibleTriangle=[cubeVertices[0],cubeVertices[5],cubeVertices[2]];
  const rearTriangle=[cubeVertices[0],cubeVertices[2],cubeVertices[7]];

  function triangleTransfer(hard, unfold) {
    const faces=net(hard?shapes[5]:unfold?shapes[2]:shapes[1]);
    const lines=diagonalPath(hard?rearTriangle:visibleTriangle);
    const opts={reverse:!unfold,hidden:hard,wireframe:hard};
    const show=(finish)=>pair(faces,[1,1,1],finish||!unfold?lines:[],finish||unfold?lines:[],
      {...opts,hidden:hard&&(finish||unfold)});
    const request=unfold?"겨냥도의 세 선분을 오른쪽 전개도에 그리세요.":"왼쪽 전개도를 접었을 때 나오는 선을 오른쪽 겨냥도에 그리세요.";
    return item(request+(hard?(unfold?" 점선은 보이지 않는 면의 선입니다.":" 보이지 않는 면에 놓이는 선은 점선으로 그리세요."):""),
      show(false),unfold?"전개도에 그린 선은 풀이 그림 참고":"정육면체에 그린 선은 풀이 그림 참고",[
        "가 면과 나 면을 서로 각각 맞춘 뒤 다른 면의 위치를 확인합니다.",
        `세 선분은 ${lines.map(([n])=>faceName(n)).join(", ")}을 지납니다. 접었을 때 같은 꼭짓점에서 만나는 끝끼리 연결하면 한 바퀴 돌아 처음으로 이어집니다.`
      ],show(true));
  }
  register("e3-mission-4",hard=>triangleTransfer(hard,false));
  register("e3-example-3-1",hard=>triangleTransfer(hard,true));

  function midpointLoop(hard) {
    const faces=net(hard?shapes[4]:shapes[0]);
    const directionsAround=hard?[front,top,left,back,right,bottom]:[top,right,back,bottom,left,front];
    const lines=directionsAround.map((n,i)=>[n,sum(n,directionsAround[(i+5)%6]),sum(n,directionsAround[(i+1)%6])]);
    const opts={hidden:true,wireframe:true};
    return item("겨냥도의 선은 모서리 여섯 곳의 가운데점을 지나 이어집니다. 전개도에 같은 선을 그리세요. 점선은 보이지 않는 면의 선입니다.",
      pair(faces,[1,1,1],[],lines,opts),"전개도에 그린 선은 풀이 그림 참고",[
        "가와 나는 두 그림에서 각각 같은 면입니다. 겨냥도의 선이 지나는 면과 모서리를 전개도에서 찾습니다.",
        "각 면에서 표시된 두 모서리의 가운데점을 잇습니다. 잘려 있는 모서리는 접으면 포개지므로 두 곳에 같은 가운데점을 표시합니다."
      ],pair(faces,[1,1,1],lines,lines,opts));
  }
  register("e3-example-3-3",midpointLoop);

  function bands(hard) {
    const faces=net(hard?shapes[5]:shapes[2]);
    const frontBand=section(hard?([x,y,z])=>x+y+z:([x,y,z])=>x),
          otherBand=section(hard?([x,y,z])=>x+y-z:([x,y,z])=>z);
    const lines=[...frontBand,...otherBand], opts={hidden:true,wireframe:true};
    const given=lines.filter(([n])=>same(n,front));
    return item("정육면체에 건 고무줄 두 개는 모서리의 가운데점을 지납니다. 전개도에 두 고무줄이 지나간 자리를 그리세요.",
      pair(faces,[1,1,1],given,lines,opts),"전개도에 그린 선은 풀이 그림 참고",[
        "가 면에 그려진 두 선분에서 시작해 다음 면에서 이어지는 모서리의 가운데점을 찾습니다.",
        hard?"한 면에 선분이 두 개 놓인 곳과 두 고무줄이 같은 가운데점을 지나는 곳을 확인합니다. 각 고무줄을 따로 한 바퀴 따라가며 표시합니다.":
          "한 고무줄은 네 옆면을 둘러갑니다. 다른 고무줄은 윗면, 앞면, 밑면, 뒤쪽 면을 차례로 지납니다.",
        "접었을 때 둘 다 끊김 없이 한 바퀴 이어지면 됩니다."
      ],pair(faces,[1,1,1],lines,lines,opts));
  }
  register("e3-mission-6",bands);

  function crossing(a,b,u,v) {
    return sum(a,scale(sum(b,scale(a,-1)),u/(u-v)));
  }

  function wetPolygon(cornerPoints,value) {
    const result=[];
    for(const [i,a] of cornerPoints.entries()) {
      const b=cornerPoints[(i+1)%cornerPoints.length], u=value(a), v=value(b);
      if(u<=0) result.push(a);
      if(u*v<0) result.push(crossing(a,b,u,v));
    }
    return result.length>=3?result:[];
  }

  function cutSurface(value) {
    const corners=cubeVertices.filter(p=>Math.abs(value(p))<1e-9);
    const crosses=cubeEdges.flatMap(([a,b])=>value(a)*value(b)<0?[crossing(a,b,value(a),value(b))]:[]);
    const points=[...corners,...crosses];
    const mean=scale(points.reduce(sum),1/points.length);
    return points.sort((a,b)=>Math.atan2(a[1]-mean[1],a[0]-mean[0])-Math.atan2(b[1]-mean[1],b[0]-mean[0]));
  }

  function openWater(hard, practice) {
    const dims=practice?(hard?[5,3,2]:[5,4,2]):(hard?[4,3,2.3]:[4,2.5,1.9]);
    const settings=practice?(hard?[.75,-.5,-1.3]:[.5,-.5,-1]):(hard?[-.65,.85,-1.45]:[-.60,-.60,-1]);
    const value=([x,y,z])=>z-settings[0]*x-settings[1]*y-settings[2];
    const faces=net(shapes[0],[right,back,bottom],dims).filter(f=>!same(f.basis[2],top));
    const arranged=arrange(faces,145,7,162,100);
    const anchors=[[front,"가"],[right,"나"]];
    const p=projectAt(14,10,108,83,dims,.48);
    const surface=cutSurface(value);
    const wetFaces=faces.filter(({basis})=>wetPolygon(corners(basis),value).length>0);
    const draw=show=>figure(314,114,"뚜껑 없는 투명한 직육면체 속 물 표면과 펼친 그릇",
      polygon(surface.map(p),"#bbb")
      +cubeEdges.map(([a,b])=>line(p(a),p(b),1.1,[a,b].some(v=>same(v,[-1,1,-1])))).join("")
      +viewBases.slice(1).map(basis=>mark(p,basis,anchors.find(([n])=>same(n,basis[2]))?.[1],[])).join("")
      +arranged.map(f=>{
        const patch=show?wetPolygon(corners(f.basis),value):[];
        return rect(f)+ (patch.length?polygon(patch.map(point=>flat(f,point)),"#bbb"):"")
          +mark(point=>flat(f,point),f.basis,anchors.find(([n])=>same(n,f.basis[2]))?.[1],[]);
      }).join(""));
    const namedSides=wetFaces.filter(({basis})=>!same(basis[2],bottom)).map(({basis})=>faceName(basis[2]));
    return item("뚜껑이 없는 투명한 직육면체 그릇을 기울였습니다. 회색은 물의 표면입니다. 오른쪽 전개도에서 물이 닿은 곳을 색칠하세요.",
      draw(false),practice?`바닥과 ${namedSides.join("·")}의 삼각형`:"물이 닿는 세 삼각형은 풀이 그림 참고",[
        "물 표면이 그릇의 벽과 만나는 선부터 찾습니다. 각 면에서 그 선 아래쪽이 물에 닿습니다.",
        `바닥의 한 꼭짓점과 이웃한 두 모서리의 물 닿는 점을 이으면 바닥의 삼각형이 정해집니다. ${namedSides.join("과 ")}에도 물에 닿는 삼각형이 하나씩 있습니다.`,
        "각 모서리에서 물 표면이 만나는 위치를 전개도의 같은 모서리에 옮겨 색칠합니다."
      ],draw(true));
  }
  register("practice-36-original",hard=>openWater(hard,true));
  register("e3-example-3-2",hard=>openWater(hard,false));

  function shadedCube(hard) {
    const value=hard?([x,y,z])=>z-(x-y)/2:([x,y,z])=>z-(x+1)/2;
    const faces=net(hard?shapes[4]:shapes[0]);
    const arranged=arrange(faces,154,9,148,91);
    const anchors=[[front,"가"],[top,"나"],[left,"다"],[back,"라"]];
    const frame1=projectAt(7,21,63,55,[1,1,1]),frame2=projectAt(79,21,63,55,[1,1,1]);
    function shade(project,turn) {
      const orientation=axis=>turn?turn(axis):axis;
      return solid(project,(p,basis)=>{
        const physical=faceBasis.find(face=>same(orientation(face[2]),basis[2]));
        const patch=wetPolygon(corners(physical),value);
        const boundary=corners(physical).flatMap((a,i)=>{
          const b=corners(physical)[(i+1)%4];
          if(value(a)*value(b)>=0) return [];
          const hit=crossing(a,b,value(a),value(b));
          return Math.abs(hit[2])<1e-9?[hit]:[];
        });
        return (patch.length?polygon(patch.map(v=>p(orientation(v))),"#a7a7a7"):"")
          +mark(p,basis,anchors.find(([axis])=>same(orientation(axis),basis[2]))?.[1],[])
          +boundary.map(point=>circle(p(orientation(point)),1.6,"#222")).join("");
      });
    }
    const opposite=rotations.find(r=>directions.slice(3).every(n=>viewBases.some(b=>same(b[2],rotate(n,r)))));
    if(!opposite) throw Error("Opposite view unavailable");
    const render=show=>figure(314,111,"같은 정육면체를 서로 반대 방향에서 본 그림 두 개와 전개도",
      shade(frame1,null)+shade(frame2,v=>rotate(v,opposite))+text([38,86],"첫째 모습",9)+text([110,86],"반대쪽 모습",9)
      +arranged.map(f=>{
        const patch=show?wetPolygon(corners(f.basis),value):[];
        const project=p=>flat(f,p);
        return rect(f)+(patch.length?polygon(patch.map(project),"#a7a7a7"):"")
          +mark(project,f.basis,anchors.find(([axis])=>same(axis,f.basis[2]))?.[1],[]);
      }).join(""));
    return item("같은 정육면체의 색칠한 부분을 반대쪽에서도 보았습니다. 검은 점은 모서리의 가운데점입니다. 오른쪽 전개도에 색칠한 부분을 옮기세요.",
      render(false),"전개도의 색칠은 풀이 그림 참고",[
        "가 면과 나 면부터 맞추고, 두 번째 겨냥도에서 첫 번째 겨냥도에 보이지 않는 면의 색칠을 확인합니다.",
        hard?"윗면은 색칠하지 않고 밑면은 전부 색칠합니다. 옆면에서는 색의 경계가 같은 모서리의 같은 꼭짓점이나 가운데점을 지나게 연결합니다.":
          "윗면은 색칠하지 않고 밑면과 오른쪽 면은 전부 색칠합니다. 나머지 면에서는 같은 모서리의 가운데점과 꼭짓점을 연결한 경계 아래쪽을 색칠합니다."
      ],render(true));
  }
  register("e3-mission-2",shadedCube);

  function shortestPaths(hard) {
    const dims=hard?[9,4,3]:[6,3,2], [a,b,c]=dims;
    const start=cubeVertices[0], end=cubeVertices[6];
    const near=[-1+2*c/(b+c),-1,-1], far=[-1+2*b/(b+c),1,1];
    const lines=[[front,start,near],[bottom,near,end],[top,start,far],[back,far,end]];
    const panels=(hard?[shapes[1],shapes[2]]:[shapes[0],shapes[2]]).map(model=>net(model,viewBases[1],dims));
    const arranged=panels.map((faces,i)=>arrange(faces,9+i*154,77,135,64));
    const frame=projectAt(111,4,91,58,dims);
    const marks=[[front,"가"],[top,"나"]];
    const points=[[start,"ㄱ"],[end,"ㅅ"],[near,"ㅈ"],[far,"ㅊ"]];
    const labels=points.map(([world,letter],i)=>text(sum(frame(world),[[-8,-4],[8,4],[-7,8],[3,-8]][i]),letter,9)).join("");
    const mapLabels=(faces,show)=>{
      const taken=[];
      const routeLabels=points.slice(0,show?4:2).flatMap(([p,label])=>faces.filter(f=>dot(p,f.basis[2])===1)
        .map(f=>({p:flat(f,p),center:[f.x+f.w/2,f.y+f.h/2],label})));
      return routeLabels.map(({p,center,label})=>{
        if(taken.some(v=>Math.hypot(...sum(p,scale(v,-1)))<.01)) return "";
        taken.push(p);
        const vec=sum(p,scale(center,-1));
        const k=Math.hypot(...vec);
        return circle(p,1.3,"#222")+text(sum(p,scale(vec,6.1/k)),label,7.4);
      }).join("");
    };
    const render=show=>figure(315,163,"직육면체 위 두 최단 경로와 두 전개도",
      solid(frame,(p,basis)=>faceContent(p,basis,lines,marks),hiddenEdges(frame))
      +lines.filter(([n])=>!viewBases.some(view=>same(view[2],n))).map(([,u,v])=>line(frame(u),frame(v),1.55,true)).join("")+labels
      +arranged.map((faces,i)=>faces.map(f=>rect(f)+faceContent(p=>flat(f,p),f.basis,show?lines:[],marks)).join("")
        +mapLabels(faces,show)+text([78+i*154,155],i?"(나)":"(가)",10)).join(""));
    const answer=`ㄱ→ㅈ→ㅅ은 앞면과 밑면, ㄱ→ㅊ→ㅅ은 윗면과 뒤쪽 면을 지납니다. 그림은 풀이 참고.`;
    return item(`가로 ${a} cm, 세로 ${b} cm, 높이 ${c} cm인 직육면체에서 ㄱ과 ㅅ을 잇는 두 최단 경로입니다. 두 전개도에 선을 그리고 ㅈ과 ㅊ을 표시하세요.`,
      render(false),answer,[
        `앞면과 밑면을 이어 펼치면 가로가 ${a} cm, 다른 변이 ${c}+${b}=${b+c} cm가 됩니다. ㄱ과 ㅅ을 잇는 대각선이 공유 모서리와 만나는 점이 ㅈ입니다.`,
        `윗면과 뒤쪽 면을 이어 펼쳐도 두 변의 길이는 ${a} cm와 ${b+c} cm입니다. 대각선과 공유 모서리의 교점은 ㅊ입니다.`,
        `가로 방향으로 왼쪽부터 잰 길이는 ㅈ이 전체의 ${c}/${b+c}, ㅊ이 ${b}/${b+c}입니다. 공유 모서리가 잘려 떨어져 있으면 두 면에 같은 점을 표시합니다.`
      ],render(true));
  }
  register("e3-exploration-original",shortestPaths);

  function letterInk(plot,normal,up,value,weight) {
    const [x,y]=plot(normal);
    const vector=dir=>sum(plot(sum(normal,dir)),scale([x,y],-1));
    const h=vector(cross(up,normal)), d=vector(scale(up,-1));
    const size=Math.max(Math.hypot(...h),Math.hypot(...d));
    const transform=[...scale(h,1/size),...scale(d,1/size),x,y].map(fmt).join(" ");
    return `<text transform="matrix(${transform})" x="0" y="0" text-anchor="middle" dominant-baseline="central" font-size="${weight}" fill="#222" stroke="none">${value}</text>`;
  }

  function orientedLetters(hard) {
    const glyphNames=hard?["마","다","가","바","나","라"]:["가","다","나","마","라","바"];
    const glyphs=directions.map((n,i)=>{
      const dirs=directions.filter(v=>!dot(v,n));
      return {n,up:dirs[(i+(hard?2:0))%4],letter:glyphNames[i]};
    });
    function entry(n,matrix) {
      return glyphs.find(({n:physical})=>same(rotate(physical,matrix),n));
    }
    const frames=rotations.map(m=>{
      const seen=viewBases.map(b=>entry(b[2],m).letter);
      return {m,seen};
    });
    const first=frames[hard?11:0];
    const second=frames.find(f=>f.seen.filter(l=>first.seen.includes(l)).length===1);
    const collected=new Set([...first.seen,...second.seen]);
    const third=frames.find(f=>f.seen.some(l=>!collected.has(l)));
    const cameras=[first,second,third];
    const shown=cameras.map(({m},i)=>solid(projectAt(26+i*101,5,62,55,[1,1,1],.47),(p,basis)=>{
      const glyph=entry(basis[2],m);
      return letterInk(p,basis[2],rotate(glyph.up,m),glyph.letter,13);
    })).join("");
    const sheets=(hard?[shapes[4],shapes[5]]:[shapes[0],shapes[2]]).map(cells=>net(cells));
    const anchored=hard?[3,2]:[0,1], targets=hard?[[1,5],[3,4]]:[[3],[4]];
    function layout(show) {
      return figure(317,148,"여러 방향에서 본 같은 글자 정육면체와 두 개의 전개도",
        shown+sheets.map((faces,i)=>{
          const arranged=arrange(faces,9+i*155,64,144,67);
          return arranged.map((f,j)=>{
            const glyph=glyphs.find(({n})=>same(f.basis[2],n));
            const colored=targets[i].includes(j);
            return rect(f,colored?"#ddd":"#fff")+(j===anchored[i]||show&&colored?
              letterInk(p=>flat(f,p),glyph.n,glyph.up,glyph.letter,15):"");
          }).join("")+text([81+i*155,140],i?"(나)":"(가)",10);
        }).join(""));
    }
    const hint=sheets.map((faces,i)=>targets[i].map(j=>{
      const {basis}=faces[j], glyph=glyphs.find(({n})=>same(n,basis[2]));
      const dx=dot(glyph.up,basis[0]), dy=dot(glyph.up,basis[1]);
      const arrow=dx===1?"오른쪽":dx===-1?"왼쪽":dy===1?"아래":"위";
      return `${glyph.letter}(글자의 위쪽은 ${arrow})`;
    }).join(", "));
    return item("같은 정육면체를 서로 다른 방향에서 본 그림입니다. 두 전개도의 회색 칸에 글자를 보고 방향까지 맞추어 쓰세요.",
      layout(false),"문자와 방향은 풀이 그림 참고",[
        "두 번 이상 보이는 글자를 기준으로 첫째, 둘째, 셋째 그림의 면을 이어서 맞춥니다. 면을 돌리면 글자의 방향도 함께 돌아갑니다.",
        "각 전개도에서 먼저 쓰여 있는 글자의 면과 그 글자의 위쪽을 맞춘 뒤, 회색 칸에 올 면을 찾아 빈칸에 옮깁니다.",
        `그림 (가)는 ${hint[0]}, 그림 (나)는 ${hint[1]}입니다. 위치는 풀이 그림을 참고하세요.`
      ],layout(true));
  }
  register("e3-mission-5",orientedLetters);

  const creasePatterns={
    falling:[[-1,-1],[1,1]],rising:[[-1,1],[1,-1]],vertical:[[0,-1],[0,1]],horizontal:[[-1,0],[1,0]]
  };
  const isDiagonal=type=>type==="falling"||type==="rising";
  const crease=(plot,basis,type)=>line(...creasePatterns[type].map(([u,v])=>plot(plane(basis,u,v))));
  function diagonalEndpoints(view) {
    return view.flatMap((type,i)=>isDiagonal(type)?creasePatterns[type].map(([u,v])=>plane(viewBases[i],u,v)):[]);
  }
  const touching=view=>{
    const points=diagonalEndpoints(view);
    return points.some((p,i)=>points.slice(i+1).some(q=>same(p,q)));
  };
  function readCrease(basis,axis) {
    const x=dot(basis[0],axis),y=dot(basis[1],axis);
    return !x?"vertical":!y?"horizontal":x*y>0?"falling":"rising";
  }

  function impossibleFold(hard) {
    const faces=net(hard?shapes[5]:shapes[3]), catalog=Object.keys(creasePatterns);
    let valid, invalid, state=hard?260:155;
    let styles=[];
    for(let pass=0;pass<220&&!invalid;pass++) {
      styles=faces.map(()=>{
        state=(state*1664525+1013904223)>>>0;
        return catalog[(state>>>16)%4];
      });
      if(styles.filter(isDiagonal).length!==3) continue;
      const endpoints=faces.flatMap((f,i)=>isDiagonal(styles[i])?creasePatterns[styles[i]].map(([u,v])=>plane(f.basis,u,v)):[]);
      if(endpoints.some((p,i)=>endpoints.slice(i+1).some(q=>same(p,q)))) continue;
      const seen=rotations.map(m=>viewBases.map(basis=>{
        const index=faces.findIndex(f=>same(rotate(f.basis[2],m),basis[2]));
        const [u,v]=creasePatterns[styles[index]][1];
        const direction=sum(scale(faces[index].basis[0],u),scale(faces[index].basis[1],v));
        return readCrease(basis,rotate(direction,m));
      }));
      valid=seen.filter((a,i)=>!seen.slice(0,i).some(b=>same(a,b)));
      if(valid.length<4) continue;
      for(const datum of valid) {
        if(datum.filter(isDiagonal).length!==(hard?1:2)) continue;
        for(const [i,style] of datum.entries()) {
          const opposite={falling:"rising",rising:"falling",vertical:"horizontal",horizontal:"vertical"}[style];
          const altered=datum.map((t,j)=>i===j?opposite:t);
          if(touching(altered)!==!hard||valid.some(v=>same(v,altered))) continue;
          invalid=altered;
          break;
        }
        if(invalid) break;
      }
    }
    if(!invalid) throw Error("No impossible-fold distractor found");
    const answerIndex=hard?4:1;
    const candidates=[valid[0],valid[1],valid[2],valid[3]];
    candidates.splice(answerIndex,0,invalid);
    const laid=arrange(faces,103,4,113,55);
    const rendering=show=>figure(315,121,"선이 있는 전개도와 접은 정육면체의 선택지 다섯 개",
      laid.map((f,i)=>rect(f)+crease(p=>flat(f,p),f.basis,styles[i])).join("")
      +candidates.map((result,i)=>{
        const x=4+i*62;
        return (show&&i===answerIndex?rect({x,y:64,w:57,h:54},"#eee"):"")
          +solid(projectAt(x+5,66,45,39,[1,1,1]),(p,basis,j)=>crease(p,basis,result[j]))
          +text([x+28,113],numbers[i],11);
      }).join(""));
    return item("전개도를 접었을 때 나올 수 없는 정육면체를 고르세요.",
      rendering(false),numbers[answerIndex],[
        "각 면의 가운데를 지나는 선과 꼭짓점을 잇는 대각선을 구별합니다. 접었을 때 이웃하는 면에서는 선의 두 끝 위치가 함께 정해집니다.",
        hard?`${numbers[answerIndex]}의 대각선 방향을 맞춘 다음 두 중간선의 방향을 비교하면, 두 중간선을 모두 보기와 같은 방향에 둘 수 없습니다.`:
          `${numbers[answerIndex]}에서는 대각선 두 개가 같은 꼭짓점에서 만납니다. 전개도에서는 대각선 끝이 서로 다른 꼭짓점에 놓이므로 이 모양은 만들 수 없습니다.`,
        "나머지 보기는 전개도를 접은 정육면체를 돌려 얻을 수 있습니다."
      ],rendering(true));
  }
  register("e3-example-3-4",impossibleFold);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
