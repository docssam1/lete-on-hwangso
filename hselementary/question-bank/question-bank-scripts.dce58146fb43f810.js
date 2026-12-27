
try {
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.HSE_SOURCE_GRADE6_STACK_COUNT_MODELS = factory();
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const copy = value => JSON.parse(JSON.stringify(value));
  function freeze(value) {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze); Object.freeze(value);
    }
    return value;
  }
  const isInteger = (value, min, max) => Number.isSafeInteger(value) && value >= min && value <= max;
  const fail = message => { throw new RangeError(message); };
  const explorationTop = [[0,1,0,0],[0,1,0,0],[0,1,1,1],[1,1,1,1]];
  const explorationPools = [4,5,6].map(peak => ({ top: copy(explorationTop), front: [peak,peak,2,1], right: [peak,peak,2,1] }));
  const missionTop = [[1,1,1],[1,1,1],[0,0,1]];
  const projectionPools = [2,3,4].map(peak => ({ top: copy(missionTop), front: [1,peak,peak], right: [1,peak,peak] }));
  const make = (suffix, mode, pools, pdfPage, printedPage, rawSourceItemId, subquestion) => ({
    sourceItemId: `6-2-u3-e2-${suffix}`, mode, pools, source: { pdfPage, printedPage, rawSourceItemId, subquestion },
    officialAnswerVerified: false, learnerReleaseVerified: false, variantCount: pools.length
  });
  const definitions = freeze([
    make("exploration-1", "arrangement-count", explorationPools, 32, 34, "6-2-u3-e2-exploration", 1),
    make("exploration-2", "min-max-sum", explorationPools, 32, 34, "6-2-u3-e2-exploration", 2),
    make("example-1", "arrangement-count", [10,9,11].map(total => ({ top: [[1,0,0],[1,0,1],[1,1,1]], total, highest: 3 })), 32, 34, "6-2-u3-e2-example-1", null),
    make("mission-4", "arrangement-count", projectionPools, 33, 35, "6-2-u3-e2-mission-4", null),
    make("mission-6", "arrangement-count", [8,9,10].map(total => ({ top: [[1,0],[1,1],[1,1]], total, highest: 3 })), 33, 35, "6-2-u3-e2-mission-6", null),
    make("mission-2", "min-max-sum", [4,5,6].map(peak => ({ top: [[1,0,0],[1,1,1],[0,1,1],[1,1,1]], front: [peak,2,3], right: [peak,3,1,3] })), 33, 35, "6-2-u3-e2-mission-2", null)
  ]);
  const viewConvention = freeze({ topRows: "back-to-front", topColumns: "left-to-right", front: "left-to-right", right: "front-to-back",
    supportedColumns: true, preserveEmptyRowsAndColumns: true, fixedOrientation: true, quotientByRotationOrReflection: false });
  function validate(condition) {
    if (!condition || typeof condition !== "object" || Array.isArray(condition)) fail("Expected stack count conditions");
    if (Object.keys(condition).some(key => !["top","front","right","highest","total","fixedHeights"].includes(key))) fail("Unknown stack count condition");
    const { top } = condition;
    if (!Array.isArray(top) || !isInteger(top.length,1,6) || !Array.isArray(top[0]) || !isInteger(top[0].length,1,6)) fail("Invalid footprint dimensions");
    const rows = top.length, cols = top[0].length;
    if (top.some(row => !Array.isArray(row) || row.length !== cols || row.some(n => n !== 0 && n !== 1)) || !top.flat().some(Boolean)) fail("Footprint must contain binary cells");
    const hasFront = Object.hasOwn(condition,"front"), hasRight = Object.hasOwn(condition,"right");
    if (hasFront !== hasRight) fail("Both ordered side views are required");
    const hasHighest = Object.hasOwn(condition,"highest"), hasTotal = Object.hasOwn(condition,"total");
    if (hasHighest && !isInteger(condition.highest,1,6)) fail("Invalid highest layer");
    if (hasTotal && !isInteger(condition.total,1,216)) fail("Invalid total");
    if (!hasFront && (!hasHighest || !hasTotal)) fail("A footprint alone does not bound the intended count");
    if (hasFront) {
      for (const [profile, size] of [[condition.front,cols],[condition.right,rows]]) {
        if (!Array.isArray(profile) || profile.length !== size || profile.some(n => !isInteger(n,0,6))) fail("Invalid ordered side view");
      }
      for (let x=0;x<cols;x++) if (!!condition.front[x] !== top.some(row => !!row[x])) fail("Front occupancy conflicts with footprint");
      for (let z=0;z<rows;z++) if (!!condition.right[rows-1-z] !== top[z].some(Boolean)) fail("Right occupancy conflicts with footprint");
    }
    const fixed = condition.fixedHeights;
    if (fixed !== undefined && (!Array.isArray(fixed) || fixed.length !== rows || fixed.some((row,z) =>
      !Array.isArray(row) || row.length !== cols || row.some((n,x) => n !== null && (!isInteger(n,0,6) || !!n !== !!top[z][x]))))) fail("Invalid fixed-height clues");
    const cells = [], upper = top.map(row => row.map(() => 0));
    let searchSize = 1;
    for (let z=0;z<rows;z++) for (let x=0;x<cols;x++) if (top[z][x]) {
      let max = hasFront ? Math.min(condition.front[x], condition.right[rows-1-z]) : condition.highest;
      if (hasHighest) max = Math.min(max, condition.highest);
      const clue = fixed?.[z][x];
      if (clue !== undefined && clue !== null && clue > max) fail("A fixed height exceeds a visible bound");
      if (max < 1) fail("No positive height fits an occupied cell");
      upper[z][x] = max;
      const values = clue !== undefined && clue !== null ? [clue] : Array.from({length:max},(_,i) => i+1);
      cells.push({x,z,values}); searchSize *= values.length;
      if (searchSize > 500000) fail("Stack count exceeds the exhaustive search budget");
    }
    if (hasTotal && (condition.total < cells.length || condition.total > upper.flat().reduce((a,b)=>a+b,0))) fail("Total is outside the possible range");
    return {rows,cols,cells,upper,searchSize};
  }
  function enumerate(condition) {
    const {rows,cols,cells,upper,searchSize} = validate(condition);
    const heights = Array.from({length:rows},() => Array(cols).fill(0));
    const arrangements = [], histogram = {}, highestCountHistogram = {};
    let visited = 0;
    function visit(position) {
      if (position < cells.length) {
        const {x,z,values} = cells[position];
        for (const height of values) { heights[z][x] = height; visit(position+1); }
        return;
      }
      visited++;
      const total = heights.flat().reduce((a,b)=>a+b,0), highest = Math.max(...heights.flat());
      if (Object.hasOwn(condition,"total") && total !== condition.total || Object.hasOwn(condition,"highest") && highest !== condition.highest) return;
      if (condition.front && condition.front.some((n,x) => Math.max(...heights.map(row=>row[x])) !== n)) return;
      if (condition.right && condition.right.some((n,i) => Math.max(...heights[rows-1-i]) !== n)) return;
      arrangements.push(copy(heights));
      histogram[total] = (histogram[total] || 0)+1;
      const topCount = heights.flat().filter(n=>n===highest).length;
      highestCountHistogram[topCount] = (highestCountHistogram[topCount] || 0)+1;
    }
    visit(0);
    if (!arrangements.length) fail("The given conditions cannot produce any stack");
    const totals = Object.keys(histogram).map(Number), minimum = Math.min(...totals), maximum = Math.max(...totals);
    const totalOf = matrix => matrix.flat().reduce((a,b)=>a+b,0);
    return freeze({ condition: copy(condition), viewConvention, upperBounds: upper, searchSize, visited,
      arrangementCount: arrangements.length, arrangements, totalHistogram: histogram, highestCountHistogram,
      minimum, maximum, minMaxSum: minimum+maximum,
      minimumWitness: copy(arrangements.find(matrix=>totalOf(matrix)===minimum)),
      maximumWitness: copy(arrangements.find(matrix=>totalOf(matrix)===maximum)),
      uniqueRequestedNumericAnswer: true, uniqueArrangement: arrangements.length === 1,
      officialAnswerVerified: false, learnerReleaseVerified: false });
  }
  function solve(sourceItemId, variant = 0) {
    const definition = definitions.find(item=>item.sourceItemId === sourceItemId);
    if (!definition || !isInteger(variant,0,definition.variantCount-1)) fail("Invalid stack count source or variant");
    const result = enumerate(definition.pools[variant]);
    return freeze({ ...result, sourceItemId, variant, mode: definition.mode, sourceRef: definition.source,
      answer: definition.mode === "min-max-sum" ? result.minMaxSum : result.arrangementCount });
  }
  return freeze({definitions, enumerate, solve, viewConvention, registrationOnly:true,
    officialAnswerVerified:false, learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./source-6-2-stack-count-models.js"));
  else root.HSE_SOURCE_GRADE6_STACK_COUNT_CONTRACTS = factory(root.HSE_SOURCE_GRADE6_STACK_COUNT_MODELS);
})(typeof window !== "undefined" ? window : globalThis, function (models) {
  "use strict";
  if (!models?.solve || !models.enumerate) throw new Error("Stack count models must be loaded first");
  const copy = value => JSON.parse(JSON.stringify(value));
  function freeze(value) {
    if (value && typeof value === "object" && !Object.isFrozen(value)) { Object.values(value).forEach(freeze); Object.freeze(value); }
    return value;
  }
  const sum = matrix => matrix.flat().reduce((a,b)=>a+b,0);
  function choiceExpression(n,k) {
    if(k===0) return "1";
    const factors=Array.from({length:k},(_,i)=>n-i).join("×");
    const divisors=Array.from({length:Math.max(0,k-1)},(_,i)=>k-i).join("÷");
    return factors+(divisors ? `÷${divisors}` : "");
  }
  function generate(sourceItemId, variant, level) {
    if (!Number.isSafeInteger(level) || level<0 || level>2) throw new RangeError("Invalid stack count difficulty");
    const source=models.solve(sourceItemId,variant),condition=copy(source.condition);
    let clue=null;
    if(level===0) {
      if(condition.front) {
        for(let z=0;z<condition.top.length && !clue;z++) for(let x=0;x<condition.top[0].length && !clue;x++) {
          const choices=new Set(source.arrangements.map(h=>h[z][x]));
          if(choices.size>1) clue={x,z,height:source.minimumWitness[z][x]};
        }
      } else {
        const z=condition.top.findIndex(row=>row.some(Boolean)),x=condition.top[z].findIndex(Boolean);
        clue={x,z,height:condition.highest};
      }
      if(!clue) throw new Error("An easier count needs a meaningful additional given height");
      condition.fixedHeights=condition.top.map(row=>row.map(n=>n ? null : 0));
      condition.fixedHeights[clue.z][clue.x]=clue.height;
    }
    const result=level===0 ? models.enumerate(condition) : source;
    const projection=!!condition.front,minMax=source.mode === "min-max-sum";
    const givenViews=projection ? {top:condition.top,front:condition.front,right:condition.right} : {top:condition.top};
    const promptText=projection ?
      `쌓기나무로 만든 입체도형을 위, 앞, 오른쪽에서 본 모양입니다. ${minMax ? "이 모양이 되도록 쌓는 데 필요한 쌓기나무의 최소 개수와 최대 개수의 합을 구하시오." : "이 모양이 되도록 쌓기나무를 쌓는 방법은 모두 몇 가지인지 구하시오."}` :
      `쌓기나무 ${condition.total}개를 쌓아서 가장 높은 층이 ${condition.highest}층인 모양을 만들려고 합니다. 위에서 본 모양이 그림과 같도록 쌓는 방법은 모두 몇 가지인지 구하시오.`;
    const groups=minMax ? [
      {label:"최소",total:result.minimum,count:result.totalHistogram[result.minimum],heights:result.minimumWitness},
      {label:"최대",total:result.maximum,count:result.totalHistogram[result.maximum],heights:result.maximumWitness}
    ] : projection ? Object.entries(result.totalHistogram).map(([n,count])=>({label:`${n}개`,total:Number(n),count,
      heights:result.arrangements.find(h=>sum(h)===Number(n))})) : Object.entries(result.highestCountHistogram).map(([n,count])=>({
        label:`${condition.highest}층 기둥 ${n}개`,highestCount:Number(n),count,
        heights:result.arrangements.find(h=>h.flat().filter(v=>v===condition.highest).length===Number(n))}));
    let secondary=null;
    if(level===2) {
      if(minMax) {
        const accepted=result.arrangements.filter(h=>sum(h)===result.minimum);
        secondary={question:"또, 쌓기나무를 최소 개수로 쌓는 방법은 몇 가지인지 구하시오.",answer:accepted.length,kind:"minimum-arrangements",
          witnesses:accepted.map((heights,i)=>({label:`${i+1}번째 배치`,heights})),
          explanation:"높이가 2층까지 가능한 두 칸에 1층과 2층을 서로 바꾸어 쌓는 두 경우가 있습니다. 나머지 칸은 최소 모양대로 정해집니다.",
          countExpression:`${accepted.length}`};
      }
      else if(projection) {
        const max=Math.max(...condition.front,...condition.right),accepted=result.arrangements.filter(h=>h.flat().filter(n=>n===max).length===2);
        const exploration=sourceItemId.includes("exploration");
        secondary={question:`또, 가장 높은 ${max}층 기둥이 2개인 방법은 몇 가지인지 구하시오.`,answer:accepted.length,kind:"exactly-two-highest-columns",
          witnesses:[{label:"추가 조건의 배치 예",heights:accepted[0]}],
          explanation:exploration ?
            `가장 높은 기둥 두 곳은 정해져 있습니다. 앞줄 왼쪽 둘째 칸에는 1층부터 ${max-1}층까지 쌓을 수 있습니다. 높이가 2층까지 가능한 두 칸은 각각 1층과 2층, 2층과 1층, 2층과 2층의 세 경우입니다.` :
            `높이가 ${max}층인 두 기둥은 대각선의 두 경우로 놓습니다. 나머지 두 기둥은 각각 1층부터 ${max-1}층까지 쌓을 수 있습니다.`,
          countExpression:exploration ? `${max-1}×3` : `2×${max-1}×${max-1}`};
      } else {
        const z=condition.top.findIndex(row=>row.some(Boolean)),x=condition.top[z].findIndex(Boolean);
        const accepted=result.arrangements.filter(h=>h[z][x]===condition.highest),positions=condition.top.flat().filter(Boolean).length-1;
        const highCounts=[...new Set(accepted.map(h=>h.flat().filter(n=>n===condition.highest).length))].sort((a,b)=>a-b);
        const parts=highCounts.map(highCount=>{
          const tall=highCount-1,middle=condition.total-(positions+1)-2*highCount;
          const count=accepted.filter(h=>h.flat().filter(n=>n===condition.highest).length===highCount).length;
          return {tall,middle,count,expression:`${choiceExpression(positions,tall)}×${choiceExpression(positions-tall,middle)}`,
            heights:accepted.find(h=>h.flat().filter(n=>n===condition.highest).length===highCount)};
        });
        secondary={question:`또, 맨 뒤 줄의 왼쪽 첫 번째 칸이 ${condition.highest}층인 방법은 몇 가지인지 구하시오.`,
          answer:accepted.length,kind:"back-left-highest",x,z,
          witnesses:parts.map(part=>({label:`추가 3층 기둥 ${part.tall}개인 배치 예`,heights:part.heights})),
          explanation:`뒤쪽 왼쪽 칸에 ${condition.highest}개를 쌓고 나면, 남은 ${positions}칸에 ${condition.total-condition.highest}개를 쌓아야 합니다. `+
            parts.map(part=>`그 칸들을 3층 ${part.tall}개, 2층 ${part.middle}개, 1층 ${positions-part.tall-part.middle}개로 나누는 방법은 ${part.expression}=${part.count}가지입니다.`).join(" "),
          countExpression:parts.map(part=>part.count).join("+")};
      }
    }
    const answer=minMax ? result.minMaxSum : result.arrangementCount;
    let primaryExplanation;
    if(minMax && sourceItemId==="6-2-u3-e2-mission-2") {
      const peak=condition.front[0],rowTotals=result.maximumWitness.map(row=>row.reduce((a,b)=>a+b,0));
      const fixedHeightReason=clue ? ` 높이가 주어진 뒤에서 ${clue.z+1}번째 줄, 왼쪽에서 ${clue.x+1}번째 칸은 ${clue.height}층으로 그대로 둡니다.` : "";
      primaryExplanation=`위에서 본 아홉 칸에 한 개씩 쌓습니다. 맨 뒤 칸은 3층, 맨 앞 왼쪽 칸은 ${peak}층, 뒤에서 셋째 줄의 오른쪽 칸은 3층이어야 합니다. 앞에서 본 가운데 기둥을 2층으로 만드는 데 한 개가 더 필요하므로 최소는 9+2+${peak-1}+2+1=${result.minimum}개입니다.${fixedHeightReason} 각 칸을 앞과 오른쪽 그림의 높이보다 높게 쌓을 수 없으므로 답 그림의 최대 배치에서 ${rowTotals.join("+")}=${result.maximum}개입니다. 두 개수의 합은 ${result.minimum}+${result.maximum}=${answer}개입니다.`;
      if(secondary) {
        secondary.explanation="뒤에서 셋째 줄의 가운데 칸과 맨 앞줄의 가운데 칸 중 한 곳을 2층, 다른 곳을 1층으로 쌓는 두 경우입니다. 다른 칸의 높이는 최소 배치대로 정해집니다.";
        secondary.countExpression="1+1";
      }
    }
    else if(minMax) primaryExplanation=`최소 ${result.minimum}개, 최대 ${result.maximum}개이므로 합은 ${answer}개입니다.`;
    else if(projection && sourceItemId.includes("exploration")) {
      const peak=condition.front[0];
      primaryExplanation=level===0 ?
        `높이가 2층까지 가능한 두 칸의 높이는 1층과 2층으로 정해집니다. 앞줄 왼쪽 둘째 칸에는 1층부터 ${peak}층까지 쌓을 수 있으므로 ${peak}가지입니다.` :
        `앞줄 왼쪽 둘째 칸에는 1층부터 ${peak}층까지 쌓을 수 있습니다. 높이가 2층까지 가능한 두 칸은 1층과 2층, 2층과 1층, 2층과 2층의 세 경우이므로 ${peak}×3=${answer}가지입니다.`;
    } else if(projection) {
      const peak=condition.front[1],low=peak-1;
      primaryExplanation=level===0 ? `주어진 1층 칸 때문에 두 기둥의 높이는 ${peak}층으로 정해집니다. 남은 기둥에는 1층부터 ${peak}층까지 쌓을 수 있으므로 ${peak}가지입니다.` :
        `높이가 ${peak}층인 기둥을 2개, 3개, 4개 놓는 경우로 나눕니다. 2개는 대각선 두 경우이고 나머지 칸마다 ${low}가지입니다. 3개는 낮은 칸을 고르는 네 경우이고 그 칸의 높이는 ${low}가지입니다. 4개는 한 경우이므로 2×${low}×${low}+4×${low}+1=${answer}가지입니다.`;
    } else {
      const positions=condition.top.flat().filter(Boolean).length;
      primaryExplanation=groups.map(group=>{
        const fixedTall=level===0 ? 1 : 0,tall=group.highestCount-fixedTall,middle=condition.total-positions-2*group.highestCount;
        const remaining=positions-fixedTall,expression=`${choiceExpression(remaining,tall)}×${choiceExpression(remaining-tall,middle)}`;
        return `${level===0 ? "높이가 주어진 칸을 제외한 나머지 칸에서 " : ""}3층 ${tall}개, 2층 ${middle}개, 1층 ${remaining-tall-middle}개가 되는 칸을 고르는 방법은 ${expression}=${group.count}가지입니다.`;
      }).join(" ")+` 따라서 ${groups.length>1 ? groups.map(group=>group.count).join("+")+"=" : ""}${answer}가지입니다.`;
    }
    return freeze({sourceItemId,variant,level,condition,sourceRef:source.sourceRef,viewConvention:models.viewConvention,
      givenViews,clue,groups,answer,answerUnit:minMax ? "개" : "가지",secondary,
      promptText:promptText+(clue ? ` 뒤에서 ${clue.z+1}번째 줄, 왼쪽에서 ${clue.x+1}번째 칸은 ${clue.height}층입니다.` : "")+(secondary ? ` ${secondary.question}` : ""),
      solutionText:primaryExplanation+(secondary ? ` ${secondary.explanation} 따라서 ${secondary.countExpression}=${secondary.answer}가지입니다.` : ""),
      arrangements:result.arrangements,minimum:result.minimum,maximum:result.maximum,
      difficultyDesign:{mode:["easy","source","hard"][level],structuralChange:["한 칸의 높이를 추가로 주어 정해야 할 높이를 줄입니다.",
        "원본의 바닥과 높이 또는 세 방향 조건으로 전체 경우를 셉니다.","원본 질문에 답한 뒤 별도 추가 조건을 만족하는 경우도 셉니다."][level],empiricallyCalibrated:false},
      registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false});
  }
  return freeze({generate,definitions:models.definitions,registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports=factory(require("./source-6-2-stack-count-contracts.js"));
  else root.HSE_SOURCE_GRADE6_STACK_COUNT_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_STACK_COUNT_CONTRACTS);
})(typeof window !== "undefined" ? window : globalThis, function (contracts) {
  "use strict";
  if (!contracts?.generate) throw new Error("Stack count contracts must be loaded first");
  const names={top:"위",front:"앞",right:"오른쪽"},shownNames={top:"위",front:"앞",right:"옆"},cellSize=26,padding=6;
  function grid(values,view,numbers=null) {
    const top=view==="top",rows=top ? values.length : Math.max(...values),cols=top ? values[0].length : values.length;
    const width=cols*cellSize+2*padding,height=rows*cellSize+2*padding,shapes=[];
    for(let row=0;row<rows;row++) for(let col=0;col<cols;col++) {
      if(!(top ? values[row][col] : rows-row<=values[col])) continue;
      const x=padding+col*cellSize,y=padding+row*cellSize;
      shapes.push(`<rect data-row="${row}" data-col="${col}" x="${x}" y="${y}" width="${cellSize}" height="${cellSize}"/>`);
      if(top && numbers?.[row]?.[col]>0) shapes.push(`<text data-row="${row}" data-col="${col}" x="${x+cellSize/2}" y="${y+cellSize/2}" text-anchor="middle" dominant-baseline="central">${numbers[row][col]}</text>`);
    }
    return `<svg class="source62-count-grid" data-view="${view}" data-rows="${rows}" data-cols="${cols}" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${names[view]}에서 본 모양${numbers ? ', 칸 안의 수는 쌓인 개수' : ''}">${shapes.join("")}</svg>`;
  }
  function framedFigure(values,view,numbers=null) {
    return `<figure class="source62-count-framed"><div class="source62-count-frame">${grid(values,view,numbers)}</div><figcaption>${shownNames[view]}</figcaption></figure>`;
  }
  function figure(values,view,numbers=null,caption=names[view]) {
    return `<figure><figcaption>${caption}</figcaption>${grid(values,view,numbers)}${view==="top" ? '<figcaption class="source62-count-front">앞쪽</figcaption>' : ''}</figure>`;
  }
  function render(sourceItemId,variant,level) {
    const q=contracts.generate(sourceItemId,variant,level);
    const projection=Boolean(q.condition.front);
    const given=Object.entries(q.givenViews).map(([view,values])=>projection ? framedFigure(values,view,null) : figure(values,view,view==="top" ? q.condition.fixedHeights : null)).join("");
    const visualGroups=q.groups.length<=3 ? q.groups : [q.groups[0],q.groups[Math.floor(q.groups.length/2)],q.groups.at(-1)];
    const answerPictures=visualGroups.map(group=>figure(q.givenViews.top,"top",group.heights,group.label)).join("");
    const rows=q.groups.map(group=>`<tr><th scope="row">${group.label}</th><td>${group.count}가지</td></tr>`).join("");
    const answerText=q.secondary ? `(1) ${q.answer}${q.answerUnit}, (2) ${q.secondary.answer}가지` : `${q.answer}${q.answerUnit}`;
    const secondaryPictures=q.secondary ? `<section class="source62-count-secondary"><h3>추가 조건의 배치</h3><div class="source62-count-witnesses">${q.secondary.witnesses.map(witness=>figure(q.givenViews.top,"top",witness.heights,witness.label)).join("")}</div></section>` : "";
    const projectionPrompt=`<div class="source62-count-box"><p>쌓기나무를 쌓아 만든 입체도형을 위, 앞, 오른쪽 옆에서 본 모양이 다음 그림과 같습니다. 물음에 답하세요.</p><div class="source62-count-given" data-source="${q.sourceItemId}">${given}</div><p>${q.promptText.replace(/^[^.]*다\.\s*/,"")}</p></div>`;
    return Object.freeze({prompt:projection ? projectionPrompt : q.promptText+`<div class="source62-count-given" data-source="${q.sourceItemId}">${given}</div>`,answer:answerText,
      answerKeyVisual:true,answerVisual:`<div class="source62-count-answer" data-source="${q.sourceItemId}"><p class="source62-count-result">${answerText}</p><h3>배치 예</h3><div class="source62-count-witnesses" data-phase="primary">${answerPictures}</div><table><caption>${q.condition.front ? '쌓기나무 수에 따른 방법' : '가장 높은 기둥 수에 따른 방법'}</caption><thead><tr><th scope="col">경우</th><th scope="col">방법 수</th></tr></thead><tbody>${rows}</tbody></table>${secondaryPictures}</div>`,
      solution:q.solutionText,difficultyDesign:q.difficultyDesign,sourceItemId,variant,level,
      registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false});
  }
  return Object.freeze({render,grid,definitions:contracts.definitions,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api=window.HSE_GENERATORS,presentation=window.HSE_SOURCE_GRADE6_STACK_COUNT_PRESENTATION;
  if(!api || !presentation) throw new Error("쌓기 방법의 조건과 그림을 먼저 불러와야 합니다.");
  const definitions=Object.freeze([
    {sourceItemId:"6-2-u3-e2-exploration-1",key:"sourceGrade6SecondSpaceE2StackMethodCount"},
    {sourceItemId:"6-2-u3-e2-exploration-2",key:"sourceGrade6SecondSpaceE2StackMinMax"},
    {sourceItemId:"6-2-u3-e2-example-1",key:"sourceGrade6SecondSpaceE2StackSixCellCount"},
    {sourceItemId:"6-2-u3-e2-mission-4",key:"sourceGrade6SecondSpaceE2StackSevenCellViews"},
    {sourceItemId:"6-2-u3-e2-mission-6",key:"sourceGrade6SecondSpaceE2StackFiveCellCount"},
    {sourceItemId:"6-2-u3-e2-mission-2",key:"sourceGrade6SecondSpaceE2StackNineCellMinMax"}
  ].map(Object.freeze));
  const previousKey=api.generatorKey,previousGenerate=api.generate;
  const owned=type=>definitions.some(d=>d.sourceItemId===type?.sourceItemId || d.key===type?.generatorKey);
  const resolve=type=>definitions.find(d=>d.sourceItemId===type?.sourceItemId && (!type.generatorKey || type.generatorKey===d.key));
  api.generatorKey=type=>{const d=resolve(type);return d ? type.reviewLocked ? "" : d.key : owned(type) ? "" : previousKey(type);};
  api.generate=(type,rank,offset,seed,variant=0)=>{
    const d=resolve(type);
    if(!d) return owned(type) ? null : previousGenerate(type,rank,offset,seed,variant);
    if(type.reviewLocked) return null;
    offset ??= 0;
    if(![-1,0,1].includes(offset) || !Number.isSafeInteger(variant) || variant<0) throw new RangeError("쌓기 방법 문항의 난이도 또는 변형 번호가 올바르지 않습니다.");
    const pool=variant%3,level=offset+1,q=presentation.render(d.sourceItemId,pool,level);
    return {...q,answerVisual:`<div data-print-weight="compact">${q.answerVisual}</div>`,
      sourceItemId:d.sourceItemId,generator:d.key,levelRank:rank,
      generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,
      verifiedPoolIndex:pool,verifiedVariantId:`${d.sourceItemId}:v${pool}`,
      difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,
      variantProvenance:pool===0 && level===1 ? "source-values" : "source-structure-variant",
      answerPageLayout:"two-column",publisherAnswerVerified:false,handwrittenAnswerVerified:false};
  };
  for(const d of definitions) if(!api.names.includes(d.key)) api.names.push(d.key);
  window.HSE_SOURCE_GRADE6_STACK_COUNT_QUESTIONS=Object.freeze({definitions,registrationOnly:true});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.HSE_SOURCE_GRADE6_STACK_HIDDEN_EXAMPLE3_MODELS = factory();
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  function freeze(value) {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  }
  const fail = message => { throw new RangeError(message); };
  const sourceItemId = "6-2-u3-e2-example-3";
  const verification = freeze({ registrationOnly: true, learnerReleaseVerified: false,
    officialAnswerVerified: false, renderedFidelityVerified: false, cameraRenderVisibilityVerified: false });
  const sourceH = freeze([[6,5,4,3,2,1],[5,5,4,3,2,1],[4,4,3,2,1,0],
    [3,3,2,1,0,0],[2,2,1,0,0,0],[1,1,0,0,0,0]]);
  const source = freeze({ rawSourceItemId: sourceItemId, pdfPage: 32, printedPage: 34,
    independentReportFile: "remaining-four-independent-review.md", independentReportSection: "\uC608\uC81C 2-3",
    independentReportSha256: "DC272DED7B58546B03093F77C05E53FBEAACEFC224667CB9CE93CBCE2692D30C",
    cropFile: "example-3-original.png", cropXYWH: [205,1800,1450,310],
    cropSha256: "80C993835C2C83921B9C7E13A54A919F21E4650DAE79847B63A4AA85ED035781",
    shapeFile: "example-3-shape.png", shapeXYWH: [1300,1805,345,285],
    shapeSha256: "E67B4D25F58EA0B3294AFABA0E6A6D3A579E5D08E2A1DDA72CD6929C3BB4E507",
    enlargedShapeFile: "example-3-shape-3x.png",
    enlargedShapeSha256: "5A017F6094A80C43CA93332F4DA717232E7138B26CAAF961146E174E725E553E",
    pointerFile: "example-3-source-head-pointers.csv",
    pointerSha256: "323FACFFF174FCEB00988763A7C346E67A6DFBF227B235F73563A8A539E0D776",
    pageFile: "pdf-32-printed-34-source.png",
    pageSha256: "6B39C7FE96670285DED1F6980628F4F2DF3C7EDC9CC52C102BB24229A06EAF05",
    pdfOpenedInThisWork: false, publisherAnswerProvided: false,
    evidenceBasis: "Report, original crop, enlarged shape and 26 top-face pointers inspected; handwriting is not answer authority." });
  const viewConvention = freeze({ coordinates: "[x,y,z]", verticalAxis: "y", heightLookup: "H[z][x]",
    rows: "z: back to front", columns: "x: left to right", groundY: 0,
    reportToRepository: "report (x, horizontal-y, vertical-z) -> [x, vertical-z-1, horizontal-y]",
    sourcePointerProjection: { origin: [144,170.6], x: [20,11.8], z: [-20,11.8], height: [0,-23.5],
      meaning: "Approximate shape-crop pixel locator only; not a renderer or camera proof." } });
  const bottomRule = freeze({ groundBottomCountedVisible: true, bottomExcludedFromVisibility: false,
    groundCubesNeverHidden: true, worldGroundOcclusionIgnored: true });
  const conditionPolicy = freeze({ finitePoolOnly: true, nPool: [6,5,7], exactFootprint: true,
    gapFreeGroundSupportedColumns: true, extraCellsAllowed: false, holesAllowed: false,
    heightConstruction: "H_n[z][x] = max(0,min(n-x,n-z,n+1-x-z))",
    hiddenRule: "All six faces touch other cubes; this is not a one-camera-visible cube count.",
    requestedAnswer: "Number of fully enclosed cubes only.",
    variantPolicy: "N=6 preserves the source height table. N=5/7 are explicit source-structure constructions, not other printed source figures.",
    releaseBoundary: "Locked: teacher interpretation and 3D camera/render visibility still need proof; no UI, question or publication approval." });
  const definitions = freeze([{ sourceItemId, mode: "all-six-faces-hidden", variantCount: 3,
    pools: [{n:6},{n:5},{n:7}], source, sourceH, conditionPolicy, bottomRule, ...verification }]);
  const directions = freeze([
    { face:"left", delta:[-1,0,0] }, { face:"right", delta:[1,0,0] },
    { face:"bottom", delta:[0,-1,0] }, { face:"top", delta:[0,1,0] },
    { face:"back", delta:[0,0,-1] }, { face:"front", delta:[0,0,1] }
  ]);
  function validate(id, condition) {
    if (id !== sourceItemId) fail("Unsupported hidden-cube source item");
    if (!condition || typeof condition !== "object" || Array.isArray(condition) ||
      Reflect.ownKeys(condition).length !== 1 || !Object.hasOwn(condition,"n")) {
      fail("Only the exact finite {n:6}, {n:5}, {n:7} construction pool is supported");
    }
    const descriptor = Object.getOwnPropertyDescriptor(condition,"n");
    if (!Object.hasOwn(descriptor,"value") || !Number.isSafeInteger(descriptor.value) ||
      !conditionPolicy.nPool.includes(descriptor.value)) fail("Expected a finite numeric n data property");
    return descriptor.value;
  }
  function build(id, condition) {
    const n = validate(id,condition);
    const H = Array.from({length:n},(_,z) => Array.from({length:n},(_,x) =>
      Math.max(0,Math.min(n-x,n-z,n+1-x-z))));
    if (n === 6 && JSON.stringify(H) !== JSON.stringify(sourceH)) throw new Error("Source height table mismatch");
    const cubes = [], columns = [], requiredTopFaces = [];
    for (let z=0;z<n;z++) for (let x=0;x<n;x++) {
      const height = H[z][x];
      if (!height) continue;
      columns.push({x,z,height});
      requiredTopFaces.push({position:[x,height-1,z],face:"top",height});
      for (let y=0;y<height;y++) cubes.push([x,y,z]);
    }
    const occupied = new Set(cubes.map(position => position.join(",")));
    const layers = Array.from({length:n},(_,y) => ({y,count:0,positions:[]}));
    const hiddenPositions = [], exteriorPositions = [], faceRecords = [];
    const exposedByDirection = Object.fromEntries(directions.map(({face}) => [face,0]));
    let touchingFaces = 0, exposedFaces = 0, groundBottomFaces = 0;
    for (const position of cubes) {
      const [x,y,z] = position;
      layers[y].count++;
      layers[y].positions.push(position);
      const faces = directions.map(({face,delta}) => {
        const neighbor = position.map((coordinate,i) => coordinate+delta[i]);
        const touching = occupied.has(neighbor.join(","));
        const groundBottom = face === "bottom" && y === 0;
        if (touching) touchingFaces++;
        else { exposedFaces++; exposedByDirection[face]++; }
        if (groundBottom) groundBottomFaces++;
        return {face,neighbor,touching,exposed:!touching,groundBottom,countedVisible:!touching};
      });
      const touchingFaceCount = faces.filter(record => record.touching).length;
      const fullyHidden = touchingFaceCount === 6;
      (fullyHidden ? hiddenPositions : exteriorPositions).push(position);
      faceRecords.push({position,faces,touchingFaceCount,exposedFaceCount:6-touchingFaceCount,fullyHidden});
    }
    return freeze({ sourceItemId:id, n, mode:"all-six-faces-hidden", condition:{n}, sourceRef:source,
      H, heights:H, cubes, columns, totalCubes:cubes.length, columnCount:columns.length,
      layers, layerCounts:layers.map(layer => layer.count), requiredTopFaces,
      requiredTopFaceCount:requiredTopFaces.length, hiddenPositions, hiddenCount:hiddenPositions.length,
      exteriorPositions, exteriorCount:exteriorPositions.length, faceRecords,
      faceCounts:{total:6*cubes.length,touching:touchingFaces,exposed:exposedFaces,
        sharedFacePairs:touchingFaces/2,groundBottomFaces,exposedByDirection,qaInternalOnly:true},
      bottomRule, viewConvention, conditionPolicy, answer:hiddenPositions.length,
      answerStatus:"independent-calculation-under-all-six-faces-construction", ...verification });
  }
  function solve(id, variant = 0) {
    if (id !== sourceItemId || !Number.isSafeInteger(variant) || variant < 0 || variant > 2) fail("Unsupported hidden-cube source or variant");
    return freeze({...build(id,definitions[0].pools[variant]),variant});
  }
  return freeze({ definitions, build, solve, directions, viewConvention, conditionPolicy, bottomRule, ...verification });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object" && module.exports)module.exports=factory(require("./source-6-2-stack-hidden-example3-models.js"));
  else root.HSE_SOURCE_GRADE6_STACK_HIDDEN_EXAMPLE3_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_STACK_HIDDEN_EXAMPLE3_MODELS);
})(typeof window!=="undefined" ? window : globalThis,function(models){
  "use strict";
  const sourceItemId="6-2-u3-e2-example-3";
  function freeze(value){if(value && typeof value==="object" && !Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;}
  function generate(id,variant,level){
    if(id!==sourceItemId || !Number.isSafeInteger(level) || level<0 || level>2)throw new RangeError("Invalid hidden-cube question");
    const model=models.solve(id,variant);
    const rows=model.layers.map(layer=>({layer:layer.y+1,total:layer.count,hidden:model.hiddenPositions.filter(cell=>cell[1]===layer.y).length}));
    const clue=level===0 ? {layer:2,hidden:rows[1].hidden} : null;
    const secondary=level===2 ? {minimumLayer:3,answer:rows.slice(2).reduce((sum,row)=>sum+row.hidden,0),
      question:"어느 한 면도 보이지 않는 쌓기나무 중 원래 입체의 3층 이상에 놓인 것은 몇 개인지 구하시오."} : null;
    const intro="정육면체 모양의 쌓기나무를 그림과 같이 쌓았습니다.",ground="(단, 바닥에 닿은 면은 보이는 것으로 합니다.)";
    const question="어느 한 면도 보이지 않는 쌓기나무는 모두 몇 개인지 구하시오.";
    const promptText=secondary ? `${intro} ${ground} (1) ${question} (2) ${secondary.question}` : `${intro} ${question} ${ground}`+
      (clue ? ` 2층에서 어느 한 면도 보이지 않는 쌓기나무는 ${clue.hidden}개입니다.` : "");
    const hiddenRows=rows.filter(row=>row.hidden>0);
    const expression=hiddenRows.map(row=>row.hidden).join("+");
    const solutionText="풀이 기준: 그림의 각 자리에는 쌓기나무가 바닥부터 빈틈없이 쌓여 있습니다. 바닥에 닿은 1층 쌓기나무와 바깥쪽으로 드러난 쌓기나무는 세지 않습니다. "+
      hiddenRows.map(row=>`${row.layer}층 안쪽에는 ${row.hidden}개가 있습니다.`).join(" ")+` 따라서 ${expression}=${model.hiddenCount}개입니다.`+
      (secondary ? ` 어느 한 면도 보이지 않는 쌓기나무 중 원래 입체의 3층 이상에 놓인 것은 ${rows.slice(2).filter(row=>row.hidden>0).length>1 ? rows.slice(2).filter(row=>row.hidden>0).map(row=>row.hidden).join("+")+"=" : ""}${secondary.answer}개입니다.` : "");
    return freeze({sourceItemId:id,variant,level,condition:{heights:model.H,gapFreeGroundSupportedColumns:true,groundBottomCountedVisible:true},
      sourceRef:model.sourceRef,answer:model.hiddenCount,answerUnit:"개",clue,secondary,promptText,solutionText,rows,
      answerCells:model.hiddenPositions,variantCount:3,
      difficultyDesign:{mode:["easy","source","hard"][level],
        structuralChange:["2층 안쪽 개수를 제공하여 나머지 층만 판단합니다.","원본처럼 모든 면이 가려진 쌓기나무를 층별로 셉니다.","전체 개수를 구한 뒤 3층 이상에 놓인 개수도 구합니다."][level],empiricallyCalibrated:false},
      registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false});
  }
  return freeze({generate,definitions:[{sourceItemId,variantCount:3,levels:[0,1,2]}],registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object" && module.exports)module.exports=factory(require("./source-6-2-stack-hidden-example3-contracts.js"));
  else root.HSE_SOURCE_GRADE6_STACK_HIDDEN_EXAMPLE3_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_STACK_HIDDEN_EXAMPLE3_CONTRACTS);
})(typeof window!=="undefined" ? window : globalThis,function(contracts){
  "use strict";
  function picture(variant,part){return `<figure class="source62-hidden-figure"><img src="./assets/source-6-2-hidden-example3/v${variant}-${part}.png" width="1280" height="1040" alt="${part==="outer" ? "층의 위치가 표시된 쌓기나무 입체" : "어느 한 면도 보이지 않는 쌓기나무만 꺼낸 모양"}">${part==="inner" ? "<figcaption>안쪽 쌓기나무만 꺼낸 모양</figcaption>" : ""}</figure>`;}
  function render(sourceItemId,variant,level){
    const q=contracts.generate(sourceItemId,variant,level),answer=q.secondary ? `(1) ${q.answer}개, (2) ${q.secondary.answer}개` : `${q.answer}개`;
    const table=`<table><caption>원래 입체의 안쪽 개수</caption><thead><tr><th scope="col">층</th>${q.rows.map(row=>`<th scope="col">${row.layer}</th>`).join("")}</tr></thead><tbody><tr><th scope="row">개수</th>${q.rows.map(row=>`<td>${row.hidden}</td>`).join("")}</tr></tbody></table>`;
    return Object.freeze({prompt:q.promptText+`<div class="source62-hidden-given" data-source="${sourceItemId}">${picture(variant,"outer")}</div>`,answer,
      answerVisual:`<div class="source62-hidden-answer" data-source="${sourceItemId}"><p>${answer}</p>${picture(variant,"inner")}${table}</div>`,answerKeyVisual:true,
      solution:q.solutionText,sourceItemId,variant,level,difficultyDesign:q.difficultyDesign,
      registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false});
  }
  return Object.freeze({render,definitions:contracts.definitions,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api=window.HSE_GENERATORS,presentation=window.HSE_SOURCE_GRADE6_STACK_HIDDEN_EXAMPLE3_PRESENTATION;
  if(!api || !presentation)throw new Error("Hidden-cube contracts and figures must be loaded first");
  const sourceItemId="6-2-u3-e2-example-3",key="sourceGrade6SecondSpaceE2HiddenCubes";
  const previousKey=api.generatorKey,previousGenerate=api.generate;
  const owned=type=>type?.sourceItemId===sourceItemId || type?.generatorKey===key;
  const resolves=type=>type?.sourceItemId===sourceItemId && (!type.generatorKey || type.generatorKey===key);
  api.generatorKey=type=>resolves(type) ? type.reviewLocked ? "" : key : owned(type) ? "" : previousKey(type);
  api.generate=(type,rank,offset,seed,variant=0)=>{
    if(!resolves(type))return owned(type) ? null : previousGenerate(type,rank,offset,seed,variant);
    if(type.reviewLocked)return null;offset ??=0;
    if(![-1,0,1].includes(offset) || !Number.isSafeInteger(variant) || variant<0)throw new RangeError("Invalid hidden-cube difficulty or variant");
    const pool=variant%3,level=offset+1,q=presentation.render(sourceItemId,pool,level);
    return {...q,answerVisual:`<div data-print-weight="compact">${q.answerVisual}</div>`,sourceItemId,generator:key,levelRank:rank,
      generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,
      verifiedVariantId:`${sourceItemId}:v${pool}`,difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,
      variantProvenance:pool===0 && level===1 ? "source-values" : "source-structure-variant",answerPageLayout:"two-column",
      publisherAnswerVerified:false,handwrittenAnswerVerified:false};
  };
  if(!api.names.includes(key))api.names.push(key);
  window.HSE_SOURCE_GRADE6_STACK_HIDDEN_EXAMPLE3_QUESTIONS=Object.freeze({sourceItemId,key,registrationOnly:true});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object" && module.exports)module.exports=factory();
  else root.HSE_SOURCE_GRADE6_STACK_COLOR_EXAMPLE4_MODELS=factory();
})(typeof window!=="undefined" ? window : globalThis,function(){
  "use strict";
  function freeze(value){if(value && typeof value==="object" && !Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;}
  const sourceItemId="6-2-u3-e2-example-4",top=freeze([[1,1,1,1],[0,1,0,0],[1,1,1,1],[0,1,0,0]]),front=freeze([0,1,0,0]),right=freeze([1,0,1,0]);
  const sourceRef=freeze({sourceItemId,rawSourceItemId:sourceItemId,pdfPage:32,printedPage:34,sourceHeight:5,
    sourceTop:top,sourceFront:front,sourceRight:right,publisherAnswerProvided:false,
    cropFile:"example-4-original.png",cropSha256:"7CD8EDCBC6007517A68F8B471F400EF7963EDACC9E6C2993FFDD145D52906F96",
    pointerFile:"example-4-source-head-pointers.csv",pointerSha256:"5AED50CA6AD8960661F3AD57D18DC6D6EB76882D57B61E02770A22302CF14E86",
    evidenceBasis:"Original crop, sixteen top faces, five side rows and three-face color consistency; handwriting is not answer authority."});
  const definitions=freeze([{sourceItemId,heights:[5,4,6],variantCount:3,sourceRef,
    conditionPolicy:{oneColorPerCube:true,unshownColorsAreFree:true,alternatingHiddenColors:false,fullCuboid:true,finitePoolOnly:true},
    registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false}]);
  const key=cell=>cell.join(",");
  function solve(id,variant=0){
    if(id!==sourceItemId || !Number.isSafeInteger(variant) || variant<0 || variant>2)throw new RangeError("Invalid color-cuboid source or finite variant");
    const height=definitions[0].heights[variant],cells=[],shown=[],unshown=[],markedMinimum=[],markedMaximum=[],colorAt={};
    for(let z=0;z<4;z++)for(let x=0;x<4;x++)for(let y=0;y<height;y++){
      const cell=[x,y,z],observations=[];cells.push(cell);
      if(y===height-1)observations.push(top[z][x]);if(z===3)observations.push(front[x]);if(x===3)observations.push(right[z]);
      if(new Set(observations).size>1)throw new Error("The same cube has inconsistent shown colors");
      const color=observations.length ? observations[0] : null;colorAt[key(cell)]=color;
      (color===null ? unshown : shown).push(cell);
      if(color===1)markedMinimum.push(cell);if(color!==0)markedMaximum.push(cell);
    }
    const layers=(marked)=>{const dark=new Set(marked.map(key));return Array.from({length:height},(_,y)=>Array.from({length:4},(_,z)=>Array.from({length:4},(_,x)=>dark.has(key([x,y,z])) ? 1 : 0)));};
    const minimum=markedMinimum.length,maximum=markedMaximum.length;
    return freeze({sourceItemId:id,variant,height,sourceRef,heights:Array.from({length:4},()=>Array(4).fill(height)),cells,shown,unshown,colorAt,
      markedMinimum,markedMaximum,minimum,maximum,shownDark:minimum,shownLight:shown.length-minimum,
      minimumLayers:layers(markedMinimum),maximumLayers:layers(markedMaximum),top,front,right,
      conditionPolicy:definitions[0].conditionPolicy,registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false});
  }
  return freeze({solve,definitions,registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object" && module.exports)module.exports=factory(require("./source-6-2-stack-color-example4-models.js"));
  else root.HSE_SOURCE_GRADE6_STACK_COLOR_EXAMPLE4_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_STACK_COLOR_EXAMPLE4_MODELS);
})(typeof window!=="undefined" ? window : globalThis,function(models){
  "use strict";
  const id="6-2-u3-e2-example-4";
  function freeze(value){if(value && typeof value==="object" && !Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;}
  function generate(sourceItemId,variant,level){
    if(sourceItemId!==id || !Number.isSafeInteger(level) || level<0 || level>2)throw new RangeError("Invalid color-cuboid contract");
    const m=models.solve(id,variant),unshown=m.unshown.length,secondary=level===2 ? {targetDark:m.minimum+Math.floor(unshown/2),answer:Math.floor(unshown/2)} : null;
    let promptText="밝은 색과 어두운 색의 정육면체 모양 쌓기나무로 그림과 같은 직육면체를 만들었습니다."+
      (secondary ? " (1)" : "")+" 어두운 색 쌓기나무는 최대 몇 개, 최소 몇 개가 사용되었는지 각각 구하시오.";
    if(level===0)promptText+=` 그림에서 색을 확인할 수 없는 쌓기나무는 ${unshown}개입니다.`;
    if(secondary)promptText+=` (2) 어두운 색 쌓기나무를 모두 ${secondary.targetDark}개 사용했다면, 그림에서 색을 확인할 수 없는 쌓기나무 중 어두운 색은 몇 개인지 구하시오.`;
    const below=m.height-1,rows=Array.from({length:m.height},(_,y)=>({layer:y+1,minimum:m.minimumLayers[y].flat().reduce((a,b)=>a+b,0),maximum:m.maximumLayers[y].flat().reduce((a,b)=>a+b,0)}));
    let solutionText=`맨 위층에 보이는 어두운 쌓기나무는 10개입니다. 그 아래 ${below}개 층에서는 각 층에 어두운 쌓기나무 3개와 색을 확인할 수 없는 쌓기나무 9개가 있습니다. `+
      `색을 확인할 수 없는 것을 모두 밝은 색으로 놓으면 최소 10+3×${below}=${m.minimum}개입니다. 모두 어두운 색으로 놓으면 최대 10+12×${below}=${m.maximum}개입니다.`;
    let witnessLayers=null;
    if(secondary){
      const extra=new Set(m.unshown.slice().sort((a,b)=>a[1]-b[1] || a[2]-b[2] || a[0]-b[0]).slice(0,secondary.answer).map(cell=>cell.join(",")));
      witnessLayers=m.minimumLayers.map((layer,y)=>layer.map((row,z)=>row.map((color,x)=>color || extra.has([x,y,z].join(",")) ? 1 : 0)));
      solutionText+=` 그림에서 확인되는 어두운 쌓기나무는 ${m.minimum}개이므로, 색을 확인할 수 없는 자리의 어두운 쌓기나무는 ${secondary.targetDark}-${m.minimum}=${secondary.answer}개입니다.`;
    }
    return freeze({sourceItemId:id,variant,level,height:m.height,sourceRef:m.sourceRef,conditionPolicy:m.conditionPolicy,
      maximum:m.maximum,minimum:m.minimum,answer:{maximum:m.maximum,minimum:m.minimum},secondary,promptText,solutionText,
      clue:level===0 ? {unshownCount:unshown} : null,minimumLayers:m.minimumLayers,maximumLayers:m.maximumLayers,witnessLayers,rows,
      requestedAnswerIsUnique:true,uniqueOriginalColorArrangement:false,variantCount:3,
      difficultyDesign:{mode:["easy","source","hard"][level],structuralChange:["색을 확인할 수 없는 쌓기나무 수를 주어 그 수를 찾는 단계를 줄입니다.",
        "원본의 세 면 색과 격자만으로 최대·최소를 각각 구합니다.","최대·최소를 구한 뒤 전체 어두운 색 수에서 보이지 않은 자리의 어두운 색 수를 구합니다."][level],empiricallyCalibrated:false},
      registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false});
  }
  return freeze({generate,definitions:[{sourceItemId:id,variantCount:3,levels:[0,1,2]}],registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object" && module.exports)module.exports=factory(require("./source-6-2-stack-color-example4-contracts.js"));
  else root.HSE_SOURCE_GRADE6_STACK_COLOR_EXAMPLE4_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_STACK_COLOR_EXAMPLE4_CONTRACTS);
})(typeof window!=="undefined" ? window : globalThis,function(contracts){
  "use strict";
  function grid(matrix){
    const cells=matrix.flatMap((row,z)=>row.map((dark,x)=>`<rect data-x="${x}" data-z="${z}" data-dark="${dark}" x="${4+x*28}" y="${4+z*28}" width="28" height="28" class="${dark ? "is-dark" : "is-light"}"/>`)).join("");
    return `<svg class="source62-color-grid" data-view="layer" viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="이 층의 쌓기나무 색 배치">${cells}</svg>`;
  }
  function figure(matrix,label){return `<figure><figcaption>${label}</figcaption>${grid(matrix)}<figcaption class="source62-color-front">앞쪽</figcaption></figure>`;}
  function answerPair(q,mode){
    const layers=q[`${mode}Layers`],caption=mode==="maximum" ? `최대 ${q.maximum}개` : `최소 ${q.minimum}개`;
    return `<section class="source62-color-extreme" data-extreme="${mode}"><h3>${caption}</h3><div class="source62-color-pair">${figure(layers.at(-1),`맨 위 ${q.height}층`)}${figure(layers[0],`아래 ${q.height-1}개 층 각각`)}</div></section>`;
  }
  const load=(name,file)=>typeof module==="object" && module.exports ? require(file) : (typeof window!=="undefined" ? window : globalThis)[name];
  function cuboid(variant){
    const models=load("HSE_SOURCE_GRADE6_STACK_COLOR_EXAMPLE4_MODELS","./source-6-2-stack-color-example4-models.js"),figures=load("HSE62_SOLID_FIGURES","./source-6-2-solid-figures.js");
    const m=models.solve("6-2-u3-e2-example-4",variant);
    return figures.colorCuboid(m.height,m.top,m.front,m.right);
  }
  function render(sourceItemId,variant,level){
    const q=contracts.generate(sourceItemId,variant,level),primary=`최대 ${q.maximum}개, 최소 ${q.minimum}개`,answer=q.secondary ? `(1) ${primary}, (2) ${q.secondary.answer}개` : primary;
    const extra=q.secondary ? `<section class="source62-color-witness"><h3>어두운 색 ${q.secondary.targetDark}개인 배치 예</h3><div>${q.witnessLayers.map((matrix,index)=>figure(matrix,`${index+1}층`)).join("")}</div></section>` : "";
    return Object.freeze({prompt:q.promptText+`<figure class="source62-color-given" data-source="${sourceItemId}">${cuboid(variant)}</figure>`,answer,
      answerVisual:`<div class="source62-color-answer" data-source="${sourceItemId}">${answerPair(q,"maximum")}${answerPair(q,"minimum")}${extra}</div>`,answerKeyVisual:true,
      solution:q.solutionText,sourceItemId,variant,level,difficultyDesign:q.difficultyDesign,registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false});
  }
  return Object.freeze({render,grid,definitions:contracts.definitions,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api=window.HSE_GENERATORS,presentation=window.HSE_SOURCE_GRADE6_STACK_COLOR_EXAMPLE4_PRESENTATION;
  if(!api || !presentation)throw new Error("Color-cuboid models and figures must be loaded first");
  const sourceItemId="6-2-u3-e2-example-4",key="sourceGrade6SecondSpaceE2ColorExtrema",previousKey=api.generatorKey,previousGenerate=api.generate;
  const owned=type=>type?.sourceItemId===sourceItemId || type?.generatorKey===key,resolve=type=>type?.sourceItemId===sourceItemId && (!type.generatorKey || type.generatorKey===key);
  api.generatorKey=type=>resolve(type) ? type.reviewLocked ? "" : key : owned(type) ? "" : previousKey(type);
  api.generate=(type,rank,offset,seed,variant=0)=>{
    if(!resolve(type))return owned(type) ? null : previousGenerate(type,rank,offset,seed,variant);
    if(type.reviewLocked)return null;offset ??=0;
    if(![-1,0,1].includes(offset) || !Number.isSafeInteger(variant) || variant<0)throw new RangeError("Invalid color-cuboid difficulty or variant");
    const pool=variant%3,level=offset+1,q=presentation.render(sourceItemId,pool,level);
    return {...q,answerVisual:`<div data-print-weight="compact">${q.answerVisual}</div>`,sourceItemId,generator:key,levelRank:rank,
      generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${sourceItemId}:v${pool}`,
      difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,answerPageLayout:"two-column",
      variantProvenance:pool===0 && level===1 ? "source-values" : "source-structure-variant",publisherAnswerVerified:false,handwrittenAnswerVerified:false};
  };
  if(!api.names.includes(key))api.names.push(key);
  window.HSE_SOURCE_GRADE6_STACK_COLOR_EXAMPLE4_QUESTIONS=Object.freeze({sourceItemId,key,registrationOnly:true});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object" && module.exports)module.exports=factory();
  else root.HSE_SOURCE_GRADE6_PAINTED_STACKS_MODELS=factory();
})(typeof window!=="undefined" ? window : globalThis,function(){
  "use strict";
  function freeze(value){if(value && typeof value==="object" && !Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;}
  const original1=[[0,5,0,0],[0,3,0,0],[3,3,3,3],[0,2,2,2],[0,2,0,2]];
  const original2=[[0,2,3],[1,2,1],[2,0,2]],original4=[[3,2,0],[2,1,0],[3,2,1]];
  const copy=matrix=>matrix.map(row=>[...row]);
  const cube=side=>Array.from({length:side},()=>Array(side).fill(side));
  function withHeight(matrix,x,z,height){const result=copy(matrix);result[z][x]=height;return result;}
  const sourceSha256="69035C63AD62DED1308E490D7073C7CE01F7D9887CFE338F3D88AAC10B9A6FAE";
  const definitions=freeze([
    {sourceItemId:"6-2-u3-e3-example-1",kind:"painted-face-counts",pools:[{heights:original1,edge:1},{heights:withHeight(original1,1,0,4),edge:1},{heights:withHeight(original1,1,0,6),edge:1}],source:{pdfPage:34,printedPage:36,cropFile:"example1-source.png",cropSha256:"eca99089d59698d10b12ce0380407adf1137a9dc05e694474fb0e8d06b390dbd",sourceSha256}},
    {sourceItemId:"6-2-u3-e3-mission-2",kind:"painted-face-counts",pools:[{heights:original2,edge:1},{heights:withHeight(original2,1,1,3),edge:1},{heights:withHeight(original2,1,1,4),edge:1}],source:{pdfPage:35,printedPage:37,cropFile:"mission2-source.png",cropSha256:"cc9cb8348c627052a88433357d2c47f7832fc367d90e693f86b5fca5bea14c28",sourceSha256}},
    {sourceItemId:"6-2-u3-e3-mission-4",kind:"painted-surface-area",pools:[{heights:original4,edge:3},{heights:original4,edge:2},{heights:original4,edge:4}],source:{pdfPage:35,printedPage:37,cropFile:"mission4-source.png",cropSha256:"21208fdcb66679561a44e42cc655b44d400526f3b5f34066df53077275ba9a62",sourceSha256}},
    {sourceItemId:"6-2-u3-e3-mission-1",kind:"unpainted-inner-cubes",pools:[4,3,5].map(side=>({heights:cube(side),edge:1})),source:{pdfPage:35,printedPage:37,sourceSha256,learnerDiagramPresent:false}}
  ]);
  const directions=freeze([["right",1,0,0],["left",-1,0,0],["top",0,1,0],["bottom",0,-1,0],["front",0,0,1],["back",0,0,-1]]);
  function solve(sourceItemId,variant=0){
    const definition=definitions.find(d=>d.sourceItemId===sourceItemId);
    if(!definition || !Number.isSafeInteger(variant) || variant<0 || variant>=3)throw new RangeError("Unsupported painted stack source or variant");
    const {heights,edge}=definition.pools[variant],cells=[];
    for(let z=0;z<heights.length;z++)for(let x=0;x<heights[z].length;x++)for(let y=0;y<heights[z][x];y++)cells.push([x,y,z]);
    const keys=new Set(cells.map(cell=>cell.join(","))),histogram=Array(7).fill(0),faceCounts=Object.fromEntries(directions.map(([name])=>[name,0]));
    const colored=cells.map(cell=>{
      const faces=directions.filter(([,dx,dy,dz])=>!keys.has([cell[0]+dx,cell[1]+dy,cell[2]+dz].join(","))).map(([name])=>name);
      histogram[faces.length]++;faces.forEach(name=>faceCounts[name]++);return {cell,faces,painted:faces.length};
    });
    const maximum=Math.max(...heights.flat()),layerGrids=Array.from({length:maximum},(_,y)=>heights.map(row=>row.map(()=>null)));
    for(const {cell:[x,y,z],painted} of colored)layerGrids[y][z][x]=painted;
    const paintedFaces=Object.values(faceCounts).reduce((a,b)=>a+b,0),paintedArea=paintedFaces*edge*edge,withoutBottomArea=(paintedFaces-faceCounts.bottom)*edge*edge;
    return freeze({sourceItemId,variant,kind:definition.kind,heights:copy(heights),edge,cells,colored,histogram,faceCounts,paintedFaces,paintedArea,withoutBottomArea,layerGrids,sourceRef:definition.source,
      conditionPolicy:{groundedColumns:true,hiddenGaps:false,allExposedFacesPainted:true,bottomFacesPainted:true,occludedExternalFacesPainted:true,cutAfterPainting:false,...(definition.kind==="unpainted-inner-cubes" ? {separatedAfterPainting:true} : {}),viewConvention:"H[z][x], back-to-front rows, left-to-right columns",answerMeaning:"Painted physical faces, not only faces visible from one camera"},
      requestedAnswerUnique:true,variantCount:3,registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false,difficultyVerified:false});
  }
  return freeze({solve,definitions,directions,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object" && module.exports)module.exports=factory(require("./source-6-2-painted-stacks-models.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_STACKS_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_PAINTED_STACKS_MODELS);
})(typeof window!=="undefined" ? window : globalThis,function(models){
  "use strict";
  function freeze(v){if(v && typeof v==="object" && !Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;}
  function generate(id,variant,level){
    if(!Number.isSafeInteger(level)||level<0||level>2)throw new RangeError("Unsupported painted stack difficulty");
    const m=models.solve(id,variant),counts=m.kind==="painted-face-counts",hist=m.histogram.slice(0,6);
    const solutionEquations=[],inlineMath=value=>{solutionEquations.push(value);return `<span class="math-inline-expression">${value}</span>`;};
    const directions=["윗면","밑면","오른쪽을 향한 면","왼쪽을 향한 면","앞쪽을 향한 면","뒤쪽을 향한 면"];
    const faceRows=["top","bottom","right","left","front","back"].map((key,index)=>({name:directions[index],count:m.faceCounts[key]}));
    let promptText="그림은 쌓기나무를 위에서 본 모양이고, 칸 안의 수는 그곳에 쌓은 쌓기나무의 개수입니다. 바닥에 닿는 면을 포함한 모든 겉면에 페인트를 칠했습니다. ";
    let answer,secondary=null,clue=null,solution;
    if(m.kind==="unpainted-inner-cubes"){
      const side=m.heights.length,inner=side-2,total=m.cells.length;
      const math=value=>`<span class="math-inline-expression">${value}</span>`;
      promptText=`쌓기나무 ${total}개로 정육면체 모양을 만든 후 바닥면을 포함한 모든 겉면에 파란색 페인트를 칠했습니다. `;
      if(level===0)promptText+=`한 모서리에는 쌓기나무가 ${side}개씩 있습니다. `;
      promptText+="이것을 다시 모두 떼어 놓았습니다. "+(level===2 ? "(1) " : "")+"어느 면에도 파란색 페인트가 칠해지지 않은 쌓기나무는 모두 몇 개인지 구하시오.";
      answer=hist[0];
      if(level===2){secondary={kind:"exactly-one-painted-face",answer:hist[1]};promptText+=" (2) 한 면에만 파란색 페인트가 칠해진 쌓기나무는 모두 몇 개인지 구하시오.";}
      solution=`${math(`${side}×${side}×${side}=${total}`)}이므로 한 모서리에는 쌓기나무가 ${side}개씩 있습니다. 양쪽 겉면에 닿는 쌓기나무를 빼면 안쪽은 가로, 세로, 높이가 각각 ${math(`${side}-2=${inner}개`)}입니다. 따라서 어느 면에도 색칠되지 않은 쌓기나무는 ${math(`${inner}×${inner}×${inner}=${answer}개`)}입니다. 층별 그림의 수는 각 쌓기나무에서 색칠한 면의 수입니다.`;
      if(secondary)solution+=` 한 면만 색칠된 쌓기나무는 정육면체의 각 면에서 모서리에 닿지 않는 ${math(`${inner}×${inner}개`)}씩입니다. 면이 6개이므로 ${math(`${inner}×${inner}×6=${secondary.answer}개`)}입니다.`;
    }else if(counts){
      promptText+=level===0 ? "색칠한 면이 3개인 쌓기나무와 4개인 쌓기나무는 각각 몇 개인지 구하시오." : (level===2 ? "(1) " : "")+"색칠한 면의 수가 같은 쌓기나무는 각각 몇 개인지 표를 완성하시오.";
      answer=level===0 ? [hist[3],hist[4]] : hist;
      if(level===2){secondary={kind:"all-painted-area",edge:2,answer:m.paintedFaces*4};promptText+=" (2) 쌓기나무 한 모서리의 길이가 2 cm라면, 페인트를 칠한 면의 넓이는 모두 몇 cm²인지 구하시오.";}
      solution="각 쌓기나무의 위·아래·앞·뒤·왼쪽·오른쪽 면을 확인합니다. 다른 쌓기나무와 닿는 면은 색칠하지 않고, 바닥에 닿는 면은 색칠합니다. 층별 그림에 적힌 수는 그 쌓기나무에서 색칠한 면의 수입니다.";
      if(secondary)solution+=` 표에서 색칠한 면의 수와 쌓기나무 수를 곱해 더하면 작은 면은 모두 ${m.paintedFaces}개입니다. 한 면의 넓이는 ${inlineMath("2×2=4 cm²")}이므로 ${inlineMath(`${m.paintedFaces}×4=${secondary.answer} cm²`)}입니다.`;
    }else{
      promptText+=(level===2 ? "(1) " : "")+`쌓기나무 한 모서리의 길이가 ${m.edge} cm일 때 페인트를 칠한 면의 넓이는 모두 몇 cm²인지 구하시오.`;
      answer=m.paintedArea;if(level===0){clue={paintedFaces:m.paintedFaces};promptText+=` 색칠한 작은 면은 모두 ${m.paintedFaces}개입니다.`;}
      if(level===2){secondary={kind:"area-excluding-ground",answer:m.withoutBottomArea};promptText+=" (2) 바닥에 닿는 면을 제외하면 색칠한 면의 넓이는 모두 몇 cm²인지 구하시오.";}
      solution="다른 쌓기나무와 맞닿는 면은 제외하고, 바닥에 닿는 면도 셉니다. "+faceRows.map(row=>`${row.name} ${row.count}개`).join(", ")+`를 더하면 작은 면은 모두 ${m.paintedFaces}개입니다. 한 면의 넓이는 ${inlineMath(`${m.edge}×${m.edge}=${m.edge*m.edge} cm²`)}이므로 전체 넓이는 ${inlineMath(`${m.paintedFaces}×${m.edge*m.edge}=${m.paintedArea} cm²`)}입니다.`;
      if(secondary)solution+=` 바닥에 닿는 작은 면 ${m.faceCounts.bottom}개의 넓이를 빼면 ${inlineMath(`${m.paintedArea}-${m.faceCounts.bottom*m.edge*m.edge}=${secondary.answer} cm²`)}입니다.`;
    }
    return freeze({sourceItemId:id,variant,level,model:m,promptText,answer,secondary,clue,solution,solutionEquations,histogram:hist,faceRows,
      difficultyDesign:{mode:["easy","source","hard"][level],structuralChange:m.kind==="unpainted-inner-cubes" ? ["한 모서리에 있는 쌓기나무 수를 제공해 한 추론 단계를 줄입니다.","원본 전체 수에서 모서리의 쌓기나무 수와 안쪽 개수를 구합니다.","원래 질문에 한 면만 색칠된 쌓기나무 수를 추가합니다."][level] : counts ? ["두 종류의 색칠 면 수만 분류합니다.","원본과 같이 0면부터 5면까지 모두 분류합니다.","면 수별 개수를 구한 뒤 전체 색칠 넓이를 추가로 구합니다."][level] : ["작은 면 수를 주어 면을 세는 단계를 줄입니다.","원본 높이표에서 모든 겉면을 세고 넓이를 구합니다.","전체 넓이를 구한 뒤 바닥에 닿는 면의 넓이를 빼는 물음을 추가합니다."][level],empiricallyCalibrated:false},
      requestedAnswerUnique:true,registrationOnly:true,officialAnswerVerified:false,learnerReleaseVerified:false});
  }
  return freeze({generate,definitions:models.definitions.map(d=>({sourceItemId:d.sourceItemId,variantCount:3,levels:[0,1,2]})),registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object" && module.exports)module.exports=factory(require("./source-6-2-painted-stacks-contracts.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_STACKS_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_PAINTED_STACKS_CONTRACTS);
})(typeof window!=="undefined" ? window : globalThis,function(contracts){
  "use strict";
  function grid(matrix,role,layer=0,showDirections=false){
    const size=28,pad=8,plotWidth=matrix[0].length*size+2*pad,plotHeight=matrix.length*size+2*pad,width=plotWidth+(showDirections?56:0),height=plotHeight+(showDirections?56:0),children=[];
    matrix.forEach((row,z)=>row.forEach((value,x)=>{
      if(value===null)return;
      const left=pad+x*size,top=pad+z*size;
      children.push(`<g data-x="${x}" data-z="${z}" data-value="${value}"><rect x="${left}" y="${top}" width="${size}" height="${size}"/><text x="${left+size/2}" y="${top+size/2}" text-anchor="middle" dominant-baseline="central">${value}</text></g>`);
    }));
    if(showDirections){
      const cx=pad+size*1.5,cy=pad+size*1.5,right=plotWidth-pad,bottom=plotHeight-pad;
      children.push(`<g data-direction="front"><line x1="${cx}" y1="${bottom+28}" x2="${cx}" y2="${bottom+7}"/><polygon points="${cx},${bottom+7} ${cx-4},${bottom+13} ${cx+4},${bottom+13}"/><text x="${cx}" y="${bottom+42}" text-anchor="middle" dominant-baseline="central">앞</text></g>`);
      children.push(`<g data-direction="right"><line x1="${right+28}" y1="${cy}" x2="${right+7}" y2="${cy}"/><polygon points="${right+7},${cy} ${right+13},${cy-4} ${right+13},${cy+4}"/><text x="${right+42}" y="${cy}" text-anchor="middle" dominant-baseline="central">옆</text></g>`);
    }
    const label=role==="height"?'위에서 본 기둥의 높이':role==="red-painted-faces"?`${layer}층 쌓기나무의 빨간색 면 수`:role==="mixed-colors"?`${layer}층에서 빨간색과 파란색이 모두 있는 칸은 1, 나머지는 0`:`${layer}층 쌓기나무의 색칠한 면 수`;
    return `<svg class="source62-painted-grid" data-role="${role}" data-layer="${layer}" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${label}">${children.join("")}</svg>`;
  }
  function histogram(q,blank){return `<table class="source62-painted-histogram"><thead><tr>${q.histogram.map((_,i)=>`<th scope="col">${i}면</th>`).join("")}</tr></thead><tbody><tr>${q.histogram.map((value,i)=>`<td data-face-count="${i}">${blank ? "" : `${value}개`}</td>`).join("")}</tr></tbody></table>`;}
  function render(id,variant,level){
    const q=contracts.generate(id,variant,level),m=q.model,counts=m.kind==="painted-face-counts",inner=m.kind==="unpainted-inner-cubes",height=m.heights.map(row=>row.map(h=>h || null));
    const result=inner ? `${q.answer}개` : counts ? level===0 ? `3면 ${q.answer[0]}개, 4면 ${q.answer[1]}개` : q.histogram.map((n,i)=>`${i}면 ${n}개`).join(", ") : `${q.answer} cm²`;
    const answer=q.secondary ? `(1) ${result}; (2) ${q.secondary.answer}${inner ? '개' : ' cm²'}` : result;
    const directions=id.endsWith("mission-4");
    const problemTable=counts && level!==0 ? histogram(q,true) : "";
    const pictures=m.layerGrids.map((matrix,index)=>`<figure><figcaption>${index+1}층</figcaption>${grid(matrix,"painted-faces",index+1)}</figure>`).join("");
    const faceTable=`<table class="source62-painted-directions"><thead><tr><th scope="col">면의 방향</th><th scope="col">작은 면 수</th></tr></thead><tbody>${q.faceRows.map(row=>`<tr><th scope="row">${row.name}</th><td>${row.count}개</td></tr>`).join("")}</tbody><tfoot><tr><th scope="row">모두</th><td>${m.paintedFaces}개</td></tr></tfoot></table>`;
    return Object.freeze({prompt:inner ? `<div class="source62-painted-given" data-source="${id}" data-text-only="true">${q.promptText}</div>` : q.promptText+`<div class="source62-painted-given" data-source="${id}"><figure>${directions ? '<figcaption>위</figcaption>' : ''}${grid(height,"height",0,directions)}</figure>${problemTable}</div>`,answer,
      answerVisual:`<div class="source62-painted-answer" data-source="${id}">${counts ? histogram(q,false) : ""}<div class="source62-painted-layers">${pictures}</div>${counts || inner ? "" : faceTable}</div>`,answerKeyVisual:true,solution:q.solution,
      sourceItemId:id,variant,level,difficultyDesign:q.difficultyDesign,registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false});
  }
  function align(root){
    for(const page of root.querySelectorAll(".answer-key-page")){
      const owned=new Set([...page.querySelectorAll(".answer-key-visuals>figure")].filter(figure=>figure.querySelector(".source62-painted-answer")).map(figure=>figure.querySelector("figcaption").textContent.trim()));
      for(const entry of page.querySelectorAll(".answer-key-grid>div"))if(owned.has(entry.querySelector("b")?.textContent.trim()))entry.querySelector("span").classList.add("source62-painted-key-answer");
    }
    // Keep the existing math-unit component attached to its numeric value.
    for(const unit of root.querySelectorAll('.solution-item:has(.source62-painted-answer) .math-unit,.solution-viewer-content:has(.source62-painted-answer) .math-unit,.source62-painted-key-answer .math-unit')){
      if(unit.closest(".source62-painted-measure"))continue;
      const previous=unit.previousSibling;if(previous?.nodeType!==3)continue;
      const match=/(\(\d+\)\s*)?(\d+)\s*$/.exec(previous.nodeValue);if(!match)continue;
      previous.nodeValue=previous.nodeValue.slice(0,match.index);const group=document.createElement("span");group.className="source62-painted-measure";
      group.append((match[1]||"")+match[2]," ");unit.before(group);group.append(unit);
    }
    const ctx=document.createElement("canvas").getContext("2d"),cache=new Map();
    for(const text of root.querySelectorAll(".source62-painted-grid g[data-x] text")){
      const style=getComputedStyle(text),rect=text.previousElementSibling,key=`${style.font}|${text.textContent}`;
      if(!cache.has(key)){const precision=64;ctx.font=`${style.fontStyle} ${style.fontWeight} ${parseFloat(style.fontSize)*precision}px ${style.fontFamily}`;
        const metrics=ctx.measureText(text.textContent);cache.set(key,Object.fromEntries(["width","actualBoundingBoxLeft","actualBoundingBoxRight","actualBoundingBoxAscent","actualBoundingBoxDescent"].map(k=>[k,metrics[k]/precision])));}
      const m=cache.get(key),cx=rect.x.baseVal.value+rect.width.baseVal.value/2,cy=rect.y.baseVal.value+rect.height.baseVal.value/2;
      text.setAttribute("dominant-baseline","alphabetic");text.setAttribute("x",cx+m.width/2+(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2);text.setAttribute("y",cy+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
    }
  }
  if(typeof document!=="undefined")document.fonts.ready.then(()=>{
    const observer=new MutationObserver(()=>align(document));observer.observe(document.body,{childList:true,subtree:true});align(document);
    window.addEventListener("beforeprint",()=>align(document));window.addEventListener("pagehide",()=>observer.disconnect(),{once:true});
  });
  return Object.freeze({render,grid,align,definitions:contracts.definitions,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api=window.HSE_GENERATORS,presentation=window.HSE_SOURCE_GRADE6_PAINTED_STACKS_PRESENTATION;
  if(!api || !presentation)throw new Error("Painted stack contracts must be loaded first");
  const definitions=Object.freeze([
    {sourceItemId:"6-2-u3-e3-example-1",key:"sourceGrade6SecondSpaceE3PaintedFaceClasses"},
    {sourceItemId:"6-2-u3-e3-mission-2",key:"sourceGrade6SecondSpaceE3NotchedPaintedFaceClasses"},
    {sourceItemId:"6-2-u3-e3-mission-4",key:"sourceGrade6SecondSpaceE3AllPaintedArea"},
    {sourceItemId:"6-2-u3-e3-mission-1",key:"sourceGrade6SecondSpaceE3UnpaintedInnerCubes"}
  ].map(Object.freeze));
  const previousKey=api.generatorKey,previousGenerate=api.generate,owned=type=>definitions.some(d=>d.sourceItemId===type?.sourceItemId || d.key===type?.generatorKey),resolve=type=>definitions.find(d=>d.sourceItemId===type?.sourceItemId && (!type.generatorKey || type.generatorKey===d.key));
  api.generatorKey=type=>{const d=resolve(type);return d ? type.reviewLocked ? "" : d.key : owned(type) ? "" : previousKey(type);};
  api.generate=(type,rank,offset,seed,variant=0)=>{
    const d=resolve(type);if(!d)return owned(type) ? null : previousGenerate(type,rank,offset,seed,variant);if(type.reviewLocked)return null;offset??=0;
    if(![-1,0,1].includes(offset) || !Number.isSafeInteger(variant) || variant<0)throw new RangeError("Invalid painted stack difficulty or variant");
    const pool=variant%3,level=offset+1,q=presentation.render(d.sourceItemId,pool,level);
    return {...q,answerVisual:`<div data-print-weight="compact">${q.answerVisual}</div>`,sourceItemId:d.sourceItemId,generator:d.key,levelRank:rank,generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${d.sourceItemId}:v${pool}`,
      difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,answerPageLayout:"two-column",variantProvenance:pool===0 && level===1 ? "source-values" : "source-structure-variant",publisherAnswerVerified:false,handwrittenAnswerVerified:false};
  };
  for(const d of definitions)if(!api.names.includes(d.key))api.names.push(d.key);
  window.HSE_SOURCE_GRADE6_PAINTED_STACKS_QUESTIONS=Object.freeze({definitions,registrationOnly:true});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object" && module.exports)module.exports=factory();
  else root.HSE_SOURCE_GRADE6_PAINTED_MISSION3_MODELS=factory();
})(typeof window!=="undefined" ? window : globalThis,function(){
  "use strict";
  function freeze(value){if(value && typeof value==="object" && !Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;}
  const id="6-2-u3-e3-mission-3",base=[[0,0,1,0,0,0],[2,3,2,0,0,0],[2,1,1,1,1,2]];
  const directions=freeze([["right",1,0,0],["left",-1,0,0],["top",0,1,0],["bottom",0,-1,0],["front",0,0,1],["back",0,0,-1]]);
  const pools=freeze([1,2,3].map(height=>base.map((row,z)=>row.map((h,x)=>z===0 && x===2 ? height : h))));
  function solve(variant=0){
    if(!Number.isSafeInteger(variant) || variant<0 || variant>=3)throw new RangeError("Unreviewed Mission3 variant");
    const heights=pools[variant].map(row=>[...row]),cells=[];
    for(let z=0;z<heights.length;z++)for(let x=0;x<heights[z].length;x++)for(let y=0;y<heights[z][x];y++)cells.push([x,y,z]);
    const occupied=new Set(cells.map(cell=>cell.join(","))),histogram=Array(7).fill(0),layerGrids=Array.from({length:3},()=>heights.map(row=>row.map(()=>null)));
    const colored=cells.map(cell=>{
      const faces=directions.filter(([,dx,dy,dz])=>!(dy===-1 && cell[1]===0) && !occupied.has([cell[0]+dx,cell[1]+dy,cell[2]+dz].join(","))).map(([name])=>name);
      histogram[faces.length]++;layerGrids[cell[1]][cell[2]][cell[0]]=faces.length;
      return {cell,faces,painted:faces.length};
    });
    const layerCounts=layerGrids.map(grid=>grid.flat().filter(n=>n!==null).length),A=histogram[4],B=histogram[3];
    return freeze({sourceItemId:id,variant,heights,cells,colored,histogram,layerGrids,layerCounts,A,B,answer:10*A+B,paintedFaces:histogram.reduce((sum,n,k)=>sum+n*k,0),
      sourceRef:{pdfPage:35,printedPage:37,sourceSha256:"69035C63AD62DED1308E490D7073C7CE01F7D9887CFE338F3D88AAC10B9A6FAE",cropSha256:"44f3eb61b8dce46409456d2ab5ba11bd29099ed8efc5fa4178844de9fce9e4fa"},
      projection:{kind:"cabinet",depthX:.75,depthY:.48},conditionPolicy:{groundedColumns:true,hiddenGaps:false,bottomFacesPainted:false,allOtherExposedFacesPainted:true,occludedExteriorFacesPainted:true,repaintAfterSeparation:false,viewConvention:"H[z][x], back-to-front rows, left-to-right columns"},
      requestedAnswerUnique:true,variantCount:3,registrationOnly:true,officialAnswerVerified:false,sourceFidelityVerified:false,learnerReleaseVerified:false,difficultyVerified:false});
  }
  function rendererModel(variant=0){
    const model=solve(variant);
    return freeze({model,cubes(heights){if(JSON.stringify(heights)!==JSON.stringify(model.heights))throw new RangeError("Only the selected Mission3 height matrix is allowed");return model.cells;}});
  }
  return freeze({solve,rendererModel,sourceItemId:id,pools,directions,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object" && module.exports)module.exports=factory(require("./source-6-2-painted-mission3-models.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_MISSION3_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_PAINTED_MISSION3_MODELS);
})(typeof window!=="undefined" ? window : globalThis,function(models){
  "use strict";
  function freeze(value){if(value && typeof value==="object" && !Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;}
  const math=value=>`<span class="math-inline-expression">${value}</span>`;
  function generate(variant,level){
    if(!Number.isSafeInteger(level) || level<0 || level>2)throw new RangeError("Unreviewed Mission3 difficulty");
    const model=models.solve(variant),[bottom,middle,top]=model.layerCounts;
    let prompt=`다음 그림은 쌓기나무를 1층에 ${bottom}개, 2층에 ${middle}개, 3층에 ${top}개를 쌓아 만든 입체도형입니다. 이 도형의 겉면을 모두 색칠할 때, 면 4개가 색칠된 쌓기나무는 ㉮개, 면 3개가 색칠된 쌓기나무는 ㉯개입니다. `;
    if(level===0)prompt+=`㉮는 ${model.A}입니다. `;
    prompt+=(level===2 ? "(1) " : "")+`이때, ${math("10×㉮+㉯")}의 값을 구하시오.`;
    const secondary=level===2 ? {kind:"exactly-five-painted-faces",answer:model.histogram[5]} : null;
    if(secondary)prompt+=" (2) 면 5개가 색칠된 쌓기나무는 모두 몇 개인지 구하시오.";
    prompt+=" (단, 바닥 부분은 색칠하지 않습니다.)";
    let solution=`다른 쌓기나무와 맞닿는 면과 바닥에 닿는 면은 색칠하지 않습니다. 층별 그림의 수는 각 쌓기나무에서 색칠한 면의 수입니다. 4가 적힌 쌓기나무 ${model.A}개와 3이 적힌 쌓기나무 ${model.B}개를 세면 ${math(`㉮=${model.A}`)}, ${math(`㉯=${model.B}`)}입니다. 따라서 ${math(`10×${model.A}+${model.B}=${model.answer}`)}입니다.`;
    if(secondary)solution+=` 5가 적힌 쌓기나무를 세면 ${secondary.answer}개입니다.`;
    return freeze({sourceItemId:model.sourceItemId,variant,level,model,prompt,solution,answer:String(model.answer),secondary,
      requestedAnswerUnique:true,clue:level===0 ? {A:model.A} : null,
      difficultyDesign:{mode:["easy","source","hard"][level],structuralChange:["4면이 색칠된 개수를 주어 3면인 개수를 세는 단계에 집중합니다.","원본과 같이 4면과 3면인 개수를 세고 식의 값을 구합니다.","원질문을 보존하고 5면이 색칠된 개수를 추가로 구합니다."][level],empiricallyCalibrated:false},
      registrationOnly:true,officialAnswerVerified:false,learnerReleaseVerified:false});
  }
  return freeze({generate,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object" && module.exports)module.exports=factory(require("./source-6-2-painted-mission3-contracts.js"),require("./source-6-2-painted-stacks-presentation.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_MISSION3_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_PAINTED_MISSION3_CONTRACTS,root.HSE_SOURCE_GRADE6_PAINTED_STACKS_PRESENTATION);
})(typeof window!=="undefined" ? window : globalThis,function(contracts,shared){
  "use strict";
  function render(variant,level){
    const q=contracts.generate(variant,level),m=q.model,src=`./assets/source-6-2-painted-mission3/v${variant}-given.png`;
    const layers=m.layerGrids.map((matrix,y)=>`<figure><figcaption>${y+1}층</figcaption>${shared.grid(matrix,"painted-faces",y+1)}</figure>`).join("");
    return Object.freeze({prompt:q.prompt+`<div class="source62-painted-given source62-m3-given" data-source="${q.sourceItemId}"><button type="button" class="source62-m3-image-button" data-m3-figure="${variant}" title="입체 그림 확대" aria-label="입체 그림 확대"><img src="${src}" width="1280" height="860" alt="층별 쌓기나무 개수에 맞춘 입체 그림" data-variant="${variant}" data-glyphless="true"></button></div>`,
      answer:q.secondary ? `(1) ${q.answer}; (2) ${q.secondary.answer}개` : q.answer,
      answerVisual:`<div class="source62-painted-answer" data-source="${q.sourceItemId}"><div class="source62-painted-layers">${layers}</div></div>`,answerKeyVisual:true,solution:q.solution,
      sourceItemId:q.sourceItemId,variant,level,clue:q.clue,secondary:q.secondary,difficultyDesign:q.difficultyDesign,registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false});
  }
  if(typeof document!=="undefined"){
    let dialog,returnFocus,request=0;
    document.addEventListener("click",async event=>{
      const button=event.target.closest?.("[data-m3-figure]");if(!button)return;
      const variant=Number(button.dataset.m3Figure);if(!Number.isSafeInteger(variant)||variant<0||variant>2)return;
      const family=button.dataset.sourceFigureFamily||"mission3";
      const finalHost=button.closest(".source62-final-problem,.source62-final-teacher"),finalContext=button.closest("[data-final-mission-owner]");
      if((finalHost||finalContext)&&family!=="e4-final-missions"||family==="e4-final-missions"&&(!finalHost||!finalContext))return;
      const removalHost=button.closest(".source62-opposite-removal-given,.source62-opposite-removal-answer"),removalContext=button.closest("[data-opposite-removal-context]");
      if((removalHost||removalContext)&&family!=="opposite-removal"||family==="opposite-removal"&&(!removalHost||!removalContext))return;
      const additionHost=button.closest(".source62-cube-addition-given,.source62-cube-addition-answer"),additionContext=button.closest("[data-cube-addition-context]");
      if((additionHost||additionContext)&&family!=="cube-addition"||family==="cube-addition"&&(!additionHost||!additionContext))return;
      const coloredHost=button.closest(".source62-colored-cut-given,.source62-colored-cut-answer"),coloredContext=button.closest("[data-colored-cut-context]");
      if((coloredHost||coloredContext)&&family!=="colored-cut-mission1"||family==="colored-cut-mission1"&&(!coloredHost||!coloredContext))return;
      const threePointHost=button.closest(".source62-three-point-given,.source62-three-point-answer"),threePointContext=button.closest("[data-three-point-context]");
      if((threePointHost||threePointContext)&&family!=="three-point-cut-mission2"||family==="three-point-cut-mission2"&&(!threePointHost||!threePointContext))return;
      const layerCutHost=button.closest(".source62-layer-cut-problem,.source62-layer-cut-answer"),layerCutContext=button.closest("[data-layer-cut-owner]");
      if((layerCutHost||layerCutContext)&&family!=="layer-cut-mission3"||family==="layer-cut-mission3"&&(!layerCutHost||!layerCutContext))return;
      if(!["mission3","mission5","mission6","example2","example3","exploration","t-pattern-example2","t-pattern-layer","stair-mission1","stair-mission1-layer","border-mission3-prefix","border-mission3-answer","notched-mission5","notched-mission5-layer","opposite-removal","cube-addition","colored-cut-mission1","three-point-cut-mission2","layer-cut-mission3","e4-final-missions"].includes(family))return;
      const phase=button.dataset.sourceFigurePhase;
      if(family==="example2"&&!["before","after"].includes(phase))return;
      let layerFigure;
      if(family==="e4-final-missions"){
        const presentation=window.HSE_SOURCE_GRADE6_E4_FINAL_MISSIONS_PRESENTATION;
        const requestFigure=()=>{
          const owner=button.closest("[data-final-mission-owner]"),data=owner?.dataset,host=button.closest(".source62-final-problem,.source62-final-teacher"),role=host?.matches(".source62-final-problem")?"problem":"teacher";
          if(!button.isConnected||!presentation||!owner||!host||host.closest("[data-final-mission-owner]")!==owner||!Object.hasOwn(presentation.profiles,data.sourceItemId)||!/^[0-2]$/.test(data.variant||"")||!/^[0-2]$/.test(data.level||"")||button.dataset.m3Figure!==data.variant||button.dataset.sourceDifficultyLevel!==data.level||data.finalMissionOwner!==role||button.dataset.sourceFigureFamily!=="e4-final-missions")throw RangeError("Invalid final-mission zoom owner");
          const figure=presentation.zoomFigure(data.sourceItemId,Number(data.variant),Number(data.level),button.dataset.sourceFigurePhase,role);
          if(figure.inlineSvg?Boolean(button.querySelector("img"))||button.querySelector("svg.source62-iso-cubes")?.getAttribute("data-figure-key")!==figure.figureKey:button.querySelector("img")?.getAttribute("src")!==figure.source)throw RangeError("Mismatched final-mission image");return figure;
        };
        try{layerFigure=requestFigure();const key=layerFigure.revisionKey;layerFigure={...layerFigure,isCurrent:()=>{try{return requestFigure().revisionKey===key;}catch{return false;}}};}catch{return;}
      }
      if(family==="layer-cut-mission3"){
        const presentation=window.HSE_SOURCE_GRADE6_LAYER_CUT_MISSION3_BANK_PRESENTATION;
        const requestFigure=()=>{
          const owner=button.closest("[data-layer-cut-owner]"),data=owner?.dataset,host=button.closest(".source62-layer-cut-problem,.source62-layer-cut-answer"),role=host?.matches(".source62-layer-cut-problem")?"problem":"teacher",phase=button.dataset.sourceFigurePhase,rawLayer=button.dataset.sourceAnswerLayer;
          if(!button.isConnected||!presentation||!host||!owner||host.closest("[data-layer-cut-owner]")!==owner||data.sourceItemId!=="6-2-u3-e4-mission-3"||!/^[0-2]$/.test(data.variant||"")||!/^[0-2]$/.test(data.level||"")||button.dataset.m3Figure!==data.variant||button.dataset.sourceDifficultyLevel!==data.level||data.layerCutOwner!==role||button.dataset.sourceFigureFamily!=="layer-cut-mission3"||rawLayer!==undefined&&!/^[1-4]$/.test(rawLayer))throw RangeError("Invalid layer-cut zoom owner");
          const figure=presentation.zoomFigure(Number(data.variant),Number(data.level),phase,role,rawLayer===undefined?undefined:Number(rawLayer));
          if(phase==="given"?button.querySelector("img")?.getAttribute("src")!==figure.source:!button.querySelector('svg[data-response-role="teacher"]')||button.querySelector("img"))throw RangeError("Mismatched layer-cut image");return figure;
        };
        try{layerFigure=requestFigure();const key=layerFigure.revisionKey;layerFigure={...layerFigure,isCurrent:()=>{try{return requestFigure().revisionKey===key;}catch{return false;}}};}catch{return;}
      }
      if(family==="three-point-cut-mission2"){
        const presentation=window.HSE_SOURCE_GRADE6_THREE_POINT_CUT_MISSION2_BANK_PRESENTATION;
        const requestFigure=()=>{
          const owner=button.closest("[data-three-point-context]"),data=owner?.dataset,host=button.closest(".source62-three-point-given,.source62-three-point-answer"),role=host?.matches(".source62-three-point-given")?"problem":"teacher",phase=button.dataset.sourceFigurePhase;
          if(!button.isConnected||!presentation||!host||!owner||host.closest("[data-three-point-context]")!==owner||data.sourceItemId!=="6-2-u3-e4-mission-2"||
            !/^[0-2]$/.test(data.variant||"")||!/^[0-2]$/.test(data.level||"")||button.dataset.m3Figure!==data.variant||button.dataset.sourceDifficultyLevel!==data.level||data.threePointContext!==role||button.dataset.sourceFigureFamily!=="three-point-cut-mission2")throw new RangeError("Invalid three-point cut zoom context");
          const figure=presentation.zoomFigure(Number(data.variant),Number(data.level),phase,role);
          if(phase==="section"?!button.querySelector(".source62-three-point-section")||!!button.querySelector("img"):button.querySelector("img")?.getAttribute("src")!==figure.source)throw new RangeError("Mismatched three-point cut image");return figure;
        };
        try{layerFigure=requestFigure();const key=layerFigure.revisionKey;layerFigure={...layerFigure,isCurrent:()=>{try{return requestFigure().revisionKey===key;}catch{return false;}}};}catch{return;}
      }
      if(family==="colored-cut-mission1"){
        const presentation=window.HSE_SOURCE_GRADE6_COLORED_CUT_MISSION1_PRESENTATION;
        const requestFigure=()=>{
          const owner=button.closest("[data-colored-cut-context]"),data=owner?.dataset,host=button.closest(".source62-colored-cut-given,.source62-colored-cut-answer"),role=host?.matches(".source62-colored-cut-given")?"problem":"teacher",phase=button.dataset.sourceFigurePhase;
          if(!button.isConnected||!presentation||!host||!owner||host.closest("[data-colored-cut-context]")!==owner||data.sourceItemId!=="6-2-u3-e4-mission-1"||
            !/^[0-2]$/.test(data.variant||"")||!/^[0-2]$/.test(data.level||"")||button.dataset.m3Figure!==data.variant||button.dataset.sourceDifficultyLevel!==data.level||data.coloredCutContext!==role||button.dataset.sourceFigureFamily!=="colored-cut-mission1")throw new RangeError("Invalid colored-cut zoom context");
          const figure=presentation.zoomFigure(Number(data.variant),Number(data.level),phase,role);
          if(phase==="front"?!button.querySelector(".source62-colored-cut-front")||!!button.querySelector("img"):button.querySelector("img")?.getAttribute("src")!==figure.source)throw new RangeError("Mismatched colored-cut image");return figure;
        };
        try{layerFigure=requestFigure();const key=layerFigure.revisionKey;layerFigure={...layerFigure,isCurrent:()=>{try{return requestFigure().revisionKey===key;}catch{return false;}}};}catch{return;}
      }
      if(family==="cube-addition"){
        const sourceId=additionContext?.dataset.sourceItemId;
        const presentation=sourceId==="6-2-u3-e4-example-4"?window.HSE_SOURCE_GRADE6_CUBE_ADDITION_PRESENTATION:sourceId==="6-2-u3-e4-mission-4"?window.HSE_SOURCE_GRADE6_PENTACUBE_MISSION4_PRESENTATION:null;
        const requestFigure=()=>{
          const owner=button.closest("[data-cube-addition-context]"),data=owner?.dataset,host=button.closest(".source62-cube-addition-given,.source62-cube-addition-answer"),role=host?.matches(".source62-cube-addition-given")?"problem":"teacher",rawIndex=button.dataset.sourceClassIndex;
          if(!button.isConnected||!presentation||!host||!owner||host.closest("[data-cube-addition-context]")!==owner||data.sourceItemId!==sourceId||
            !/^[0-2]$/.test(data.variant||"")||!/^[0-2]$/.test(data.level||"")||button.dataset.m3Figure!==data.variant||button.dataset.sourceDifficultyLevel!==data.level||
            data.cubeAdditionContext!==role||button.dataset.sourceFigureFamily!=="cube-addition"||
            (role==="problem"?rawIndex!=="given":!/^\d+$/.test(rawIndex||"")||button.closest("figure[data-cube-class]")?.dataset.cubeClass!==rawIndex))throw new RangeError("Invalid cube-addition zoom context");
          const figure=presentation.zoomFigure(Number(data.variant),Number(data.level),role==="problem"?"given":Number(rawIndex),role);
          if(figure.inlineSvg?Boolean(button.querySelector("img"))||button.querySelector("svg.source62-iso-cubes")?.getAttribute("data-figure-key")!==figure.figureKey:button.querySelector("img")?.getAttribute("src")!==figure.source)throw new RangeError("Mismatched cube-addition image");return figure;
        };
        try{layerFigure=requestFigure();const key=layerFigure.revisionKey;layerFigure={...layerFigure,isCurrent:()=>{try{return requestFigure().revisionKey===key;}catch{return false;}}};}catch{return;}
      }
      if(family==="opposite-removal"){
        const presentation=window.HSE_SOURCE_GRADE6_OPPOSITE_REMOVAL_PRESENTATION;
        const requestFigure=()=>{
          const owner=button.closest("[data-opposite-removal-context]"),data=owner?.dataset,host=button.closest(".source62-opposite-removal-given,.source62-opposite-removal-answer");
          if(!button.isConnected||!presentation||!host||!owner||host.closest("[data-opposite-removal-context]")!==owner||data.sourceItemId!=="6-2-u3-e4-example-3"||
            !/^[0-2]$/.test(data.variant||"")||!/^[0-2]$/.test(data.level||"")||button.dataset.m3Figure!==data.variant||button.dataset.sourceDifficultyLevel!==data.level||
            data.oppositeRemovalContext!==(host.matches(".source62-opposite-removal-given")?"problem":"teacher")||button.dataset.sourceFigureFamily!=="opposite-removal")throw new RangeError("Invalid removal zoom context");
          return presentation.zoomFigure(Number(data.variant),Number(data.level),button.dataset.sourceFigurePhase,data.oppositeRemovalContext);
        };
        try{layerFigure=requestFigure();const key=layerFigure.revisionKey;layerFigure={...layerFigure,isCurrent:()=>{try{return requestFigure().revisionKey===key;}catch{return false;}}};}catch{return;}
      }
      if(family==="notched-mission5"||family==="notched-mission5-layer"){
        const level=Number(button.dataset.sourceDifficultyLevel),contracts=window.HSE_SOURCE_GRADE6_NOTCHED_MISSION5_CONTRACTS,presentation=window.HSE_SOURCE_GRADE6_NOTCHED_MISSION5_PRESENTATION;
        if(!contracts||!presentation||!Number.isSafeInteger(level)||level<0||level>2)return;
        const q=contracts.generate("6-2-u3-e2-mission-5",variant,level);
        if(family==="notched-mission5"){
          if(!["given","full","filled"].includes(phase)||phase==="filled"&&level!==2)return;
          layerFigure={source:`./assets/source-6-2-notched-mission5/v${variant}-${phase}.png`,width:1600,height:phase==="given"?1575:1445,label:"확대한 쌓기나무 입체 그림"};
        }else{
          const layer=Number(button.dataset.sourceAnswerLayer);
          if(!Number.isSafeInteger(layer)||layer<1||layer>q.model.n||!["original","filled"].includes(phase)||phase==="filled"&&level!==2)return;
          const svg=new DOMParser().parseFromString(presentation.layerSvg(q,layer,phase),"image/svg+xml").documentElement;
          if(svg.localName!=="svg"||svg.querySelector("parsererror"))return;
          layerFigure={source:`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.outerHTML)}`,width:Number(svg.getAttribute("width")),height:Number(svg.getAttribute("height")),label:`${layer}층 그림 확대`};
        }
      }
      if(family==="border-mission3-prefix"||family==="border-mission3-answer"){
        const level=Number(button.dataset.sourceDifficultyLevel),role=button.dataset.sourceGridRole;
        const presentation=window.HSE_SOURCE_GRADE6_BORDER_MISSION3_PRESENTATION,figures=window.HSE_SOURCE_GRADE6_BORDER_MISSION3_FIGURES;
        if(!presentation||!figures||!Number.isSafeInteger(level)||level<0||level>2||
          (family==="border-mission3-prefix"?role!=="prefix":!["answer-original","answer-filled"].includes(role))||role==="answer-filled"&&level!==2)return;
        const built=presentation.figureSvg(variant,level,role),svg=new DOMParser().parseFromString(built.svg,"image/svg+xml").documentElement;
        if(svg.localName!=="svg"||svg.querySelector("parsererror"))return;
        const host=document.createElement("div");host.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden";host.append(document.importNode(svg,true));document.body.append(host);
        try{figures.align(host);layerFigure={source:`data:image/svg+xml;charset=utf-8,${encodeURIComponent(host.firstElementChild.outerHTML)}`,width:built.width,height:built.height,label:"높이표 그림 확대"};}finally{host.remove();}
      }
      if(family==="stair-mission1-layer"){
        const layer=Number(button.dataset.sourceAnswerLayer),level=Number(button.dataset.sourceDifficultyLevel);
        const contracts=window.HSE_SOURCE_GRADE6_STAIR_MISSION1_CONTRACTS,presentation=window.HSE_SOURCE_GRADE6_STAIR_MISSION1_PRESENTATION;
        if(!contracts||!presentation||!Number.isSafeInteger(level)||level<0||level>2)return;
        const q=contracts.generate("6-2-u3-e2-mission-1",variant,level);
        if(!Number.isSafeInteger(layer)||layer<1||layer>q.model.n)return;
        const svg=new DOMParser().parseFromString(presentation.layerSvg(q,layer),"image/svg+xml").documentElement;
        if(svg.localName!=="svg"||svg.querySelector("parsererror"))return;
        layerFigure={source:`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.outerHTML)}`,width:Number(svg.getAttribute("width")),height:Number(svg.getAttribute("height")),label:`${layer}층 그림 확대`};
      }
      if(family==="t-pattern-layer"){
        const layer=Number(button.dataset.sourceAnswerLayer),level=Number(button.dataset.sourceDifficultyLevel);
        const contracts=window.HSE_SOURCE_GRADE6_T_PATTERN_EXAMPLE2_CONTRACTS,presentation=window.HSE_SOURCE_GRADE6_T_PATTERN_EXAMPLE2_PRESENTATION;
        if(!contracts||!presentation||!Number.isSafeInteger(level)||level<0||level>2)return;
        const q=contracts.generate("6-2-u3-e2-example-2",variant,level),allowed=level===2?[1,q.model.n-2,q.model.n-1,q.model.n]:[1,q.model.n];
        if(!Number.isSafeInteger(layer)||!allowed.includes(layer))return;
        const svg=new DOMParser().parseFromString(presentation.layerSvg(q,layer),"image/svg+xml").documentElement;
        if(svg.localName!=="svg"||svg.querySelector("parsererror"))return;
        layerFigure={source:`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.outerHTML)}`,width:Number(svg.getAttribute("width")),height:Number(svg.getAttribute("height")),label:`${layer}층 그림 확대`};
      }
      const src=layerFigure?layerFigure.source:family==="stair-mission1"?"./assets/source-6-2-stair-mission1/prefix-given.png":family==="t-pattern-example2"?"./assets/source-6-2-t-pattern-example2/prefix-given.png":family==="exploration"?`./assets/source-6-2-painted-exploration/v${variant}-given.png`:family==="example3"?`./assets/source-6-2-painted-example3/v${variant}-given.png`:family==="example2"?`./assets/source-6-2-painted-example2/v${variant}-${phase}.png`:family==="mission5"?"./assets/source-6-2-painted-mission5/source-given.png":family==="mission6"?`./assets/source-6-2-painted-mission6/v${variant}-given.png`:`./assets/source-6-2-painted-mission3/v${variant}-given.png`;
      if(!dialog){
        dialog=document.createElement("dialog");dialog.className="source62-m3-figure-dialog";dialog.setAttribute("aria-label","입체 그림 확대");
        const close=document.createElement("button");close.type="button";close.className="source62-m3-figure-close";close.textContent="×";close.title="닫기";close.setAttribute("aria-label","닫기");close.addEventListener("click",()=>dialog.close());
        const viewport=document.createElement("div");viewport.className="source62-m3-figure-viewport";viewport.tabIndex=0;
        const image=document.createElement("img");image.alt="확대한 쌓기나무 입체 그림";image.width=1280;image.height=860;viewport.append(image);dialog.append(close,viewport);document.body.append(dialog);
        dialog.addEventListener("close",()=>{if(dialog.open)return;request++;dialog.setAttribute("aria-busy","false");if(returnFocus?.isConnected)returnFocus.focus();});
        dialog.addEventListener("keydown",e=>e.stopPropagation());
        dialog.addEventListener("click",e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();});
      }
      const current=++request;returnFocus=button;const image=dialog.querySelector("img");image.width=layerFigure?layerFigure.width:["t-pattern-example2","stair-mission1"].includes(family)?1600:1280;image.height=layerFigure?layerFigure.height:family==="stair-mission1"?852:family==="t-pattern-example2"?523:family==="example2"?1040:["mission6","example3","exploration"].includes(family)?1120:860;image.alt=layerFigure?layerFigure.label:"확대한 쌓기나무 입체 그림";dialog.setAttribute("aria-busy","true");image.src=src;
      if(!dialog.open)dialog.showModal();dialog.querySelector("button").focus();
      try{await image.decode();if(current!==request || !dialog.open)return;if(layerFigure?.isCurrent&&!layerFigure.isCurrent()){dialog.setAttribute("aria-busy","false");dialog.close();return;}dialog.setAttribute("aria-busy","false");const viewport=dialog.querySelector(".source62-m3-figure-viewport");viewport.scrollLeft=Math.max(0,(image.clientWidth-viewport.clientWidth)/2);}catch{if(current===request && dialog.open){dialog.setAttribute("aria-busy","false");dialog.close();}}
    });
  }
  return Object.freeze({render,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api=window.HSE_GENERATORS,presentation=window.HSE_SOURCE_GRADE6_PAINTED_MISSION3_PRESENTATION;
  if(!api || !presentation)throw new Error("Mission3 presentation must be loaded first");
  const sourceItemId="6-2-u3-e3-mission-3",key="sourceGrade6SecondSpaceE3PaintedFourThree",oldKey=api.generatorKey,oldGenerate=api.generate;
  const owned=type=>type?.sourceItemId===sourceItemId || type?.generatorKey===key;
  const matches=type=>type?.sourceItemId===sourceItemId && (!type.generatorKey || type.generatorKey===key);
  api.generatorKey=type=>matches(type) ? type.reviewLocked ? "" : key : owned(type) ? "" : oldKey(type);
  api.generate=(type,rank,offset,seed,variant=0)=>{
    if(!matches(type))return owned(type) ? null : oldGenerate(type,rank,offset,seed,variant);if(type.reviewLocked)return null;offset??=0;
    if(![-1,0,1].includes(offset) || !Number.isSafeInteger(variant) || variant<0)throw new RangeError("Invalid Mission3 difficulty or variant");
    const pool=variant%3,level=offset+1,q=presentation.render(pool,level);
    return {...q,answerVisual:`<div data-print-weight="compact">${q.answerVisual}</div>`,generator:key,levelRank:rank,generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${sourceItemId}:v${pool}`,
      difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,answerPageLayout:"two-column",variantProvenance:pool===0&&level===1 ? "source-values" : "source-structure-variant",publisherAnswerVerified:false,handwrittenAnswerVerified:false};
  };
  if(!api.names.includes(key))api.names.push(key);
  window.HSE_SOURCE_GRADE6_PAINTED_MISSION3_QUESTIONS=Object.freeze({sourceItemId,key,registrationOnly:true});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object" && module.exports)module.exports=factory();
  else root.HSE_SOURCE_GRADE6_PAINTED_MISSION5_SCALE=factory();
})(typeof window!=="undefined" ? window : globalThis,function(){
  "use strict";
  function solve(facts){
    if(!facts || typeof facts!=="object")throw new TypeError("Missing Mission5 facts");
    const {cubeCount,exactlyTwoPaintedCubes,externalFaceCount,floorFaceCount,areaOfExactlyTwoPaintedFaces}=facts;
    const values=[cubeCount,exactlyTwoPaintedCubes,externalFaceCount,floorFaceCount,areaOfExactlyTwoPaintedFaces];
    if(!values.every(n=>Number.isSafeInteger(n)&&n>0) || exactlyTwoPaintedCubes>cubeCount || floorFaceCount>cubeCount || externalFaceCount>cubeCount*6 || externalFaceCount<=floorFaceCount)throw new RangeError("Invalid Mission5 measured facts");
    const faceArea=areaOfExactlyTwoPaintedFaces/(2*exactlyTwoPaintedCubes),edge=Math.sqrt(faceArea);
    if(!Number.isSafeInteger(faceArea)||!Number.isSafeInteger(edge))throw new RangeError("Only elementary integer-edge fixed variants are supported");
    const volume=cubeCount*edge*edge*edge,surfaceArea=externalFaceCount*faceArea,floorArea=floorFaceCount*faceArea,paintedArea=(externalFaceCount-floorFaceCount)*faceArea;
    if(![volume,surfaceArea,floorArea,paintedArea].every(Number.isSafeInteger))throw new RangeError("Mission5 result exceeds exact integer arithmetic");
    return Object.freeze({faceArea,edge,volume,surfaceArea,floorArea,paintedArea,sourceFidelityVerified:false,learnerReleaseVerified:false});
  }
  return Object.freeze({solve,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object" && module.exports)module.exports=factory(require("./source-6-2-painted-mission5-scale.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_MISSION5_MODELS=factory(root.HSE_SOURCE_GRADE6_PAINTED_MISSION5_SCALE);
})(typeof window!=="undefined" ? window : globalThis,function(scale){
  "use strict";
  function freeze(v){if(v && typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;}
  const heights=freeze([[1,2,2,2,2,3],[1,1,1,2,3,3],[0,1,1,2,2,2],[0,0,1,1,1,1]]),edges=freeze([6,3,9]);
  const directions=freeze([["right",1,0,0],["left",-1,0,0],["top",0,1,0],["bottom",0,-1,0],["front",0,0,1],["back",0,0,-1]]);
  function solve(variant=0){
    if(!Number.isSafeInteger(variant)||variant<0||variant>=3)throw new RangeError("Unreviewed Mission5 scale variant");
    const edge=edges[variant],cells=[];
    heights.forEach((row,z)=>row.forEach((h,x)=>{for(let y=0;y<h;y++)cells.push([x,y,z]);}));
    const occupied=new Set(cells.map(c=>c.join(","))),histogram=Array(7).fill(0),faceCounts=Object.fromEntries(directions.map(([name])=>[name,0]));
    const layerGrids=Array.from({length:3},()=>heights.map(row=>row.map(()=>null)));
    const colored=cells.map(cell=>{
      const boundary=directions.filter(([,dx,dy,dz])=>!occupied.has([cell[0]+dx,cell[1]+dy,cell[2]+dz].join(",")));
      boundary.forEach(([name])=>faceCounts[name]++);
      const faces=boundary.filter(([,dx,dy])=>!(dy===-1&&cell[1]===0)).map(([name])=>name);
      histogram[faces.length]++;layerGrids[cell[1]][cell[2]][cell[0]]=faces.length;
      return {cell,faces,painted:faces.length};
    });
    const externalFaceCount=Object.values(faceCounts).reduce((a,b)=>a+b,0),paintedFaces=histogram.reduce((sum,n,k)=>sum+n*k,0);
    const areaOfExactlyTwoPaintedFaces=histogram[2]*2*edge*edge;
    const arithmetic=scale.solve({cubeCount:cells.length,exactlyTwoPaintedCubes:histogram[2],externalFaceCount,floorFaceCount:faceCounts.bottom,areaOfExactlyTwoPaintedFaces});
    return freeze({sourceItemId:"6-2-u3-e3-mission-5",normalizedTypeIds:["6-2-u3-e3-mission-5-1","6-2-u3-e3-mission-5-2"],variant,edge,heights,cells,colored,histogram,layerGrids,faceCounts,externalFaceCount,paintedFaces,areaOfExactlyTwoPaintedFaces,...arithmetic,
      sourceRef:{pdfPage:35,printedPage:37,sourceSha256:"69035C63AD62DED1308E490D7073C7CE01F7D9887CFE338F3D88AAC10B9A6FAE",cropSha256:"d4d476e01f92513bf01fb81f62ba762775c8e8811b2eb9c06a9f6c3dc9890d36"},
      conditionPolicy:{groundedColumns:true,hiddenGaps:false,bottomFacesPainted:false,occludedExteriorFacesPainted:true,separatedAfterPainting:true,repaintAfterSeparation:false,surfaceAreaIncludesBottom:true,answerAreaOfOriginalSolid:true},
      requestedAnswerUnique:true,sourceFidelityVerified:true,registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false,empiricallyCalibrated:false});
  }
  function rendererModel(){
    const model=solve(),rotated=Array.from({length:6},()=>Array(4).fill(0));
    heights.forEach((row,z)=>row.forEach((height,x)=>rotated[5-x][z]=height));
    const cells=model.cells.map(([x,y,z])=>[z,y,5-x]);
    return freeze({heights:rotated,sourceToRenderer:"[x,y,z] -> [z,y,5-x]; rigid quarter-turn, not a reflection",cameraDirection:[1.3,1.1,1],
      cubes(given){if(JSON.stringify(given)!==JSON.stringify(rotated))throw new RangeError("Only the verified Mission5 renderer matrix is allowed");return cells;}});
  }
  return freeze({solve,rendererModel,heights,edges,directions,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object" && module.exports)module.exports=factory(require("./source-6-2-painted-mission5-models.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_MISSION5_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_PAINTED_MISSION5_MODELS);
})(typeof window!=="undefined" ? window : globalThis,function(models){
  "use strict";
  function freeze(v){if(v && typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;}
  const ids=["6-2-u3-e3-mission-5-1","6-2-u3-e3-mission-5-2"];
  function generate(id,variant,level){
    if(!ids.includes(id)||!Number.isSafeInteger(level)||level<0||level>2)throw new RangeError("Unreviewed Mission5 source or difficulty");
    const model=models.solve(variant),volume=id===ids[0],unit=volume?"cm³":"cm²",target=volume?"부피":"겉넓이",answer=volume?model.volume:model.surfaceArea;
    const equations=[],math=s=>{equations.push(s);return `<span class="math-inline-expression">${s}</span>`;};
    // 원문 Mission 5의 문장(변형 0·보통 난이도). 원문의 부피·겉넓이 물음은 두 유형으로 나눕니다.
    let prompt=`다음 그림은 정육면체 모양의 쌓기나무 35개를 쌓아서 만든 입체도형입니다. 밑면을 제외한 모든 겉면에 페인트칠을 하고 나서 이 입체를 허물었습니다. `;
    if(level===0)prompt+=`두 면에만 색칠된 쌓기나무는 ${model.histogram[2]}개입니다. `;
    prompt+=`두 면에서만 색칠된 쌓기나무의 색칠된 면의 넓이의 합이 ${math(`${model.areaOfExactlyTwoPaintedFaces} cm²`)}일 때, `+(level===2?"다음 물음에 답하시오. (1) ":"")+`이 입체도형의 ${target}를 구하시오.`;
    const secondary=level===2?{kind:"painted-surface-area",answer:model.paintedArea,unit:"cm²"}:null;
    if(secondary)prompt+=" (2) 페인트를 칠한 면의 넓이는 모두 몇 cm²인지 구하시오.";
    const promptEquations=[...equations];equations.length=0;
    let solution=`층별 그림의 수는 각 쌓기나무에서 색칠한 면의 수입니다. 2가 적힌 쌓기나무는 ${model.histogram[2]}개입니다. 두 면씩 색칠되었으므로 작은 면은 ${math(`${model.histogram[2]}×2=${model.histogram[2]*2}개`)}입니다. 한 면의 넓이는 ${math(`${model.areaOfExactlyTwoPaintedFaces}÷${model.histogram[2]*2}=${model.faceArea} cm²`)}이므로 ${math(`${model.edge}×${model.edge}=${model.faceArea}`)}에서 한 모서리의 길이는 ${math(`${model.edge} cm`)}입니다. `;
    if(volume)solution+=`작은 쌓기나무 한 개의 부피는 ${math(`${model.edge}×${model.edge}×${model.edge}=${model.edge**3} cm³`)}이므로 원래 입체의 부피는 ${math(`${model.edge**3}×35=${model.volume} cm³`)}입니다.`;
    else solution+=`원래 입체의 겉넓이에는 칠하지 않은 바닥도 포함합니다. 윗면 ${model.faceCounts.top}개, 밑면 ${model.faceCounts.bottom}개, 왼쪽·오른쪽을 향한 면 각각 ${model.faceCounts.left}개, 앞쪽·뒤쪽을 향한 면 각각 ${model.faceCounts.front}개를 더하면 작은 면 ${model.externalFaceCount}개입니다. 따라서 겉넓이는 ${math(`${model.externalFaceCount}×${model.faceArea}=${model.surfaceArea} cm²`)}입니다.`;
    if(secondary)solution+=` 바닥을 제외하고 색칠한 작은 면은 ${model.paintedFaces}개이므로 넓이는 ${math(`${model.paintedFaces}×${model.faceArea}=${model.paintedArea} cm²`)}입니다.`;
    return freeze({sourceItemId:id,rawSourceItemId:model.sourceItemId,variant,level,model,prompt,solution,promptEquations,solutionEquations:equations,answer:`${answer} ${unit}`,secondary,
      clue:level===0?{exactlyTwoPaintedCubes:model.histogram[2]}:null,
      difficultyDesign:Object.freeze({mode:["easy","source","hard"][level],structuralChange:["두 면만 색칠한 조각 수를 제공하여 분류 단계를 줄입니다.","원본 그림에서 조각을 분류하고 한 면의 넓이를 거쳐 물음에 답합니다.","원래 물음을 유지하며 바닥을 제외한 색칠 넓이를 추가로 구합니다."][level],empiricallyCalibrated:false}),
      requestedAnswerUnique:true,registrationOnly:true,learnerReleaseVerified:false,publisherAnswerVerified:false});
  }
  return Object.freeze({generate,sourceItemIds:Object.freeze(ids),registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-painted-mission5-contracts.js"),require("./source-6-2-painted-stacks-presentation.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_MISSION5_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_PAINTED_MISSION5_CONTRACTS,root.HSE_SOURCE_GRADE6_PAINTED_STACKS_PRESENTATION);
})(typeof window!=="undefined"?window:globalThis,function(contracts,shared){
  "use strict";
  function render(id,variant,level){
    const q=contracts.generate(id,variant,level),layers=q.model.layerGrids.map((matrix,y)=>`<figure><figcaption>${y+1}층</figcaption>${shared.grid(matrix,"painted-faces",y+1)}</figure>`).join("");
    const src="./assets/source-6-2-painted-mission5/source-given.png";
    return Object.freeze({prompt:q.prompt+`<div class="source62-painted-given source62-m3-given source62-m5-given" data-source="${id}"><button type="button" class="source62-m3-image-button" data-m3-figure="${variant}" data-source-figure-family="mission5" title="입체 그림 확대" aria-label="입체 그림 확대"><img src="${src}" width="1280" height="860" alt="원본 계단 배치의 쌓기나무 입체" data-variant="${variant}" data-glyphless="true"></button></div>`,
      answer:q.secondary?`(1) ${q.answer}; (2) ${q.secondary.answer} ${q.secondary.unit}`:q.answer,
      answerVisual:`<div class="source62-painted-answer" data-source="${id}"><div class="source62-painted-layers">${layers}</div></div>`,answerKeyVisual:true,solution:q.solution,
      sourceItemId:id,variant,level,clue:q.clue,secondary:q.secondary,difficultyDesign:q.difficultyDesign,registrationOnly:true,learnerReleaseVerified:false,publisherAnswerVerified:false});
  }
  return Object.freeze({render,sourceItemIds:contracts.sourceItemIds,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api=window.HSE_GENERATORS,presentation=window.HSE_SOURCE_GRADE6_PAINTED_MISSION5_PRESENTATION;
  if(!api||!presentation)throw new Error("Mission5 presentation must load first");
  const keys={"6-2-u3-e3-mission-5-1":"sourceGrade6SecondSpaceE3PaintedVolumeInverse","6-2-u3-e3-mission-5-2":"sourceGrade6SecondSpaceE3PaintedSurfaceInverse"};
  const oldKey=api.generatorKey,oldGenerate=api.generate;
  const owned=t=>Object.hasOwn(keys,t?.sourceItemId)||Object.values(keys).includes(t?.generatorKey);
  const matches=t=>Object.hasOwn(keys,t?.sourceItemId)&&(!t.generatorKey||t.generatorKey===keys[t.sourceItemId]);
  api.generatorKey=t=>matches(t)?t.reviewLocked?"":keys[t.sourceItemId]:owned(t)?"":oldKey(t);
  api.generate=(type,rank,offset,seed,variant=0)=>{
    if(!matches(type))return owned(type)?null:oldGenerate(type,rank,offset,seed,variant);if(type.reviewLocked)return null;offset??=0;
    if(![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw new RangeError("Invalid Mission5 difficulty or scale variant");
    const pool=variant%3,level=offset+1,q=presentation.render(type.sourceItemId,pool,level);
    return {...q,answerVisual:`<div data-print-weight="compact">${q.answerVisual}</div>`,generator:keys[type.sourceItemId],levelRank:rank,generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${type.sourceItemId}:v${pool}`,
      difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,answerPageLayout:"two-column",variantProvenance:pool===0&&level===1?"source-values":"source-structure-variant",publisherAnswerVerified:false,handwrittenAnswerVerified:false};
  };
  for(const key of Object.values(keys))if(!api.names.includes(key))api.names.push(key);
  window.HSE_SOURCE_GRADE6_PAINTED_MISSION5_QUESTIONS=Object.freeze({keys:Object.freeze(keys),registrationOnly:true});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
