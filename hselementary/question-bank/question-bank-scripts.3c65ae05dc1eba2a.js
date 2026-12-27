
try {
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./source-6-2-stack-pattern-models.js"));
  else root.HSE_SOURCE_GRADE6_BORDER_MISSION3_CONTRACTS = factory(root.HSE_SOURCE_GRADE6_STACK_PATTERN_MODELS);
})(typeof window !== "undefined" ? window : globalThis, function (models) {
  "use strict";
  const sourceItemId = "6-2-u3-e2-mission-3", sourceItemIds = Object.freeze([sourceItemId]);
  const stages = [10, 8, 12], modes = ["easy", "source", "hard"];
  const learner_stage = "초등 6학년 2학기 · 황소 심화 · 공간과 입체";
  const learnerConditions = "첫째 도형은 가로와 세로가 각각 3칸입니다. 다음 도형은 각 변이 2칸씩 늘어난 정사각형입니다. 각 도형의 테두리에 쌓기나무를 한 개씩 놓고, 안쪽은 왼쪽 위 칸을 빈칸으로 하여 가로와 세로 방향으로 빈칸과 쌓기나무 한 개가 번갈아 놓이도록 다시 만듭니다. 쌓기나무의 한 모서리 길이는 1 cm이며 그 밖에는 놓지 않습니다.";
  const faceDefinition = "면의 넓이는 쌓기나무끼리 맞닿지 않은 모든 면의 넓이입니다. 구멍을 향한 안쪽 옆면과 그림에서 가려진 옆면도 포함하고, 바닥에 닿은 밑면은 모두 제외합니다.";
  const structuralChanges = [
    "쌓기나무 수와 안쪽 빈칸 수를 제공하고 면의 넓이와 수의 차이를 구합니다.",
    "쌓기나무 수와 안쪽 빈칸 수를 스스로 찾아 원래 수의 차이만 구합니다.",
    "원래 수의 차이와 안쪽 빈칸을 모두 한 개씩 채운 뒤의 수의 차이를 차례대로 구합니다."
  ];
  function freeze(value) {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze); Object.freeze(value);
    }
    return value;
  }
  const sourcepolicy = freeze({
    sourceExact: false, originalAnswerDeterminate: false, originalSourceReleaseStatus: "locked",
    publisherAnswerVerified: false, handwrittenAnswerVerified: false, officialAnswerVerified: false,
    sourceFirstThreeOnly: true, firstThreeForceUniqueFuture: false,
    sourceConditionsClarified: true, sourceConditionProvenance: "explicit-learner-given-conditions",
    requestedAnswerUniqueUnderExplicitConstruction: true,
    requestedAnswerUnique: true, uniqueRequestedNumericAnswerUnderConstruction: true,
    answerBasis: "conditional-independent-calculation", constructionConditionApproved: false,
    officialHumanApproval: false, registrationOnly: true, learnerReleaseVerified: false,
    productionLoaded: false, catalogUnlock: false, deployed: false,
    sourceEvidence: {
      reportFile: "independent-pattern-review.md", section: "6. Mission 3: 테두리와 내부 0·1 격자",
      reportSha256: "8140B3E7AC8200C9F7D15BE163A293AB7272F0C18AF088955A73ACCDAAD541E1",
      cropFile: "mission3-original.png",
      cropSha256: "606FFE5D17DFFEDED10AC6C9F59B69FD33F4974C2050506755515CC756AB5A12",
      pdfSha256: "69035C63AD62DED1308E490D7073C7CE01F7D9887CFE338F3D88AAC10B9A6FAE",
      pdfPage: 33, printedPage: 35,
      sourceFirstThreeHeights: [
        [[1,1,1],[1,0,1],[1,1,1]],
        [[1,1,1,1,1],[1,0,1,0,1],[1,1,0,1,1],[1,0,1,0,1],[1,1,1,1,1]],
        [[1,1,1,1,1,1,1],[1,0,1,0,1,0,1],[1,1,0,1,0,1,1],[1,0,1,0,1,0,1],
          [1,1,0,1,0,1,1],[1,0,1,0,1,0,1],[1,1,1,1,1,1,1]]
      ],
      sourceFirstThreeTotals: [8,20,36], sourceFirstThreeEmptyInteriorCounts: [1,5,13],
      originalRequestedStage: 10, originalQuestionOrder: ["original-numeric-difference"]
    },
    approvalBoundary: "Parent source interpretation is the boundary. Explicit added conditions determine these conditional answers; the original first three grids do not force a unique future. No publisher, handwritten, official, human, construction-adoption or learner-release approval."
  });
  const directions = [
    ["positiveX",1,0,0], ["negativeX",-1,0,0], ["positiveY",0,1,0],
    ["negativeY",0,-1,0], ["positiveZ",0,0,1], ["negativeZ",0,0,-1]
  ];
  // Keep each face tied to its voxel, including excluded ground and contact faces.
  function measure(H, cubes) {
    const side = H.length, occupied = new Set(cubes.map(cube => cube.join(",")));
    const components = Object.fromEntries(["top", "outerSides", "innerHoleSides", "groundBottoms", "contacts"]
      .map(name => [name, { count: 0, faces: [] }]));
    const emptyInteriorCells = [], rowHoleCounts = [];
    for (let z = 1; z < side - 1; z++) {
      let empty = 0;
      for (let x = 1; x < side - 1; x++) if (H[z][x] === 0) {
        emptyInteriorCells.push([x,z]); empty++;
      }
      rowHoleCounts.push(empty);
    }
    for (const cube of cubes) {
      const [x,y,z] = cube;
      for (const [direction,dx,dy,dz] of directions) {
        const neighbor = [x+dx,y+dy,z+dz];
        const category = occupied.has(neighbor.join(",")) ? "contacts" :
          dy === -1 ? "groundBottoms" : dy === 1 ? "top" :
          neighbor[0] < 0 || neighbor[0] >= side || neighbor[2] < 0 || neighbor[2] >= side ? "outerSides" : "innerHoleSides";
        components[category].faces.push({ cube: cube.slice(), direction, neighbor });
        components[category].count++;
      }
    }
    const count = cubes.length;
    const areaCm2 = components.top.count + components.outerSides.count + components.innerHoleSides.count;
    return {
      H, cubes, side, highest: 1, count, cubeCount: count, cubeEdgeLengthCm: 1,
      emptyInteriorCells, emptyInteriorCount: emptyInteriorCells.length, rowHoleCounts, components,
      areaCm2, surfaceAreaExcludingAllBottomCm2: areaCm2, exposedFacesExcludingAllBottom: areaCm2,
      groundBottomFaces: components.groundBottoms.count,
      allExposedFaces: areaCm2 + components.groundBottoms.count,
      sharedFacePairs: components.contacts.count / 2, numericDifference: areaCm2 - count
    };
  }
  function validateGeometry(model, stage) {
    let side = 3;
    for (let next = 1; next < stage; next++) side += 2;
    if (model.mode !== "border-checker-surface-minus-count" || model.n !== stage ||
        model.xOrigin !== 0 || model.zOrigin !== 0 || !Array.isArray(model.H) || model.H.length !== side ||
        !Array.isArray(model.cubes)) throw new Error("Unexpected border mission-3 model");
    const cells = [];
    for (let z = 0; z < side; z++) {
      if (!Array.isArray(model.H[z]) || model.H[z].length !== side) throw new Error("Invalid height grid");
      for (let x = 0; x < side; x++) {
        const expected = x === 0 || z === 0 || x === side - 1 || z === side - 1 || (x+z)%2 === 1 ? 1 : 0;
        if (model.H[z][x] !== expected) throw new Error("Height grid violates explicit construction");
        if (expected) cells.push([x,z]);
      }
    }
    const keys = new Set();
    for (const cube of model.cubes) {
      if (!Array.isArray(cube) || cube.length !== 3 || !cube.every(Number.isSafeInteger)) throw new Error("Invalid voxel");
      const [x,y,z] = cube, key = cube.join(",");
      if (x < 0 || x >= side || z < 0 || z >= side || y !== 0 || model.H[z][x] !== 1 || keys.has(key))
        throw new Error("Voxel does not match single-layer cells");
      keys.add(key);
    }
    if (cells.length !== keys.size || !Array.isArray(model.layers) || model.layers.length !== 1 ||
        model.layers[0].layer !== 1 || !Array.isArray(model.layers[0].cells) || model.layers[0].cells.length !== cells.length)
      throw new Error("Incomplete single-layer cells");
    const layerKeys = new Set(model.layers[0].cells.map(cell => {
      if (!Array.isArray(cell) || cell.length !== 2 || !cell.every(Number.isSafeInteger) ||
          !keys.has([cell[0],0,cell[1]].join(","))) throw new Error("Layer cell mismatch");
      return cell.join(",");
    }));
    if (layerKeys.size !== cells.length) throw new Error("Duplicate layer cell");
  }
  function generate(id, variant, level) {
    if (id !== sourceItemId || !Number.isSafeInteger(variant) || variant < 0 || variant > 2 ||
        !Number.isSafeInteger(level) || level < 0 || level > 2)
      throw new RangeError("Invalid border mission-3 source, variant or difficulty");
    if (!models || typeof models.solve !== "function") throw new Error("Stack pattern models are required");
    const stage = stages[variant], model = models.solve(id, variant);
    if (!model || typeof model !== "object") throw new Error("Missing border model");
    validateGeometry(model, stage);
    const surface = measure(model.H, model.cubes), side = surface.side;
    const countCue = level === 0 ? { cubeCount: surface.count, emptyInteriorCount: surface.emptyInteriorCount } : null;
    const question = `쌓기나무의 수를 ㄱ개, 밑면을 제외한 면의 넓이를 ㄴ cm²라고 할 때, 두 수의 차이 ㄴ-ㄱ의 값을 구하시오.`;
    let promptText = `${learnerConditions} ${faceDefinition} ${stage}번째 도형에 대하여 `;
    if (level === 0) promptText += `쌓기나무는 ${countCue.cubeCount}개이고 안쪽 빈칸은 ${countCue.emptyInteriorCount}칸입니다. ${question}`;
    else if (level === 1) promptText += question;
    else promptText += `다음 물음에 답하시오.\n(1) ${question}\n(2) 원래 도형의 안쪽 빈칸을 모두 쌓기나무 한 개씩으로 채웁니다. 다른 쌓기나무는 옮기지 않고 한 층으로 만듭니다. 채운 뒤에도 같은 방법으로 정한 두 수의 차이 ㄴ-ㄱ의 값을 구하시오.`;
    const solutionEquations = [];
    const math = equation => {
      solutionEquations.push(equation);
      return `<span class="math-inline-expression" style="color:#000">${equation}</span>`;
    };
    let solution = `<p>각 변은 2칸씩 ${stage - 1}번 늘어납니다. 늘어난 칸은 ${math(`2×${stage - 1}=${side - 3}`)}칸, 한 변은 ${math(`3+${side - 3}=${side}`)}칸입니다.</p>`;
    const fullCount = surface.count + surface.emptyInteriorCount;
    solution += `<p>정사각형 전체는 ${math(`${side}×${side}=${fullCount}`)}칸입니다.</p>`;
    const rowGroups = new Map();
    surface.rowHoleCounts.forEach(empty => rowGroups.set(empty, (rowGroups.get(empty) || 0) + 1));
    const groupTotals = [];
    for (const [empty, rows] of rowGroups) {
      groupTotals.push(empty * rows);
      solution += `<p>빈칸 ${empty}개인 줄은 ${rows}줄이므로 ${math(`${empty}×${rows}=${empty * rows}`)}칸입니다.</p>`;
    }
    solution += `<p>안쪽 빈칸은 ${math(`${groupTotals.join("+")}=${surface.emptyInteriorCount}`)}칸, 쌓기나무 수 ㄱ은 ${math(`${fullCount}-${surface.emptyInteriorCount}=${surface.count}`)}입니다.</p>`;
    solution += `<p>윗면은 쌓기나무마다 하나씩 ${surface.components.top.count}개입니다. 바깥 옆면은 ${math(`${side}×4=${surface.components.outerSides.count}`)}개입니다.</p>`;
    solution += `<p>빈칸마다 안쪽 옆면이 네 개씩 있으므로 ${math(`${surface.emptyInteriorCount}×4=${surface.components.innerHoleSides.count}`)}개입니다. 바닥에 닿은 밑면은 세지 않습니다.</p>`;
    solution += `<p>한 면의 넓이는 1 cm<sup>2</sup>이므로 면의 넓이는 ${math(`${surface.components.top.count}+${surface.components.outerSides.count}+${surface.components.innerHoleSides.count}=${surface.areaCm2}`)} cm<sup>2</sup>입니다.</p>`;
    solution += `<p>ㄴ과 ㄱ의 수치만 빼면 ${math(`${surface.areaCm2}-${surface.count}=${surface.numericDifference}`)}입니다.</p>`;
    const answer = level === 2 ? [surface.numericDifference] : surface.numericDifference;
    const answerOrder = ["original-numeric-difference"];
    let filledPattern = null;
    if (level === 2) {
      const H = model.H.map(row => row.slice());
      const addedCubes = surface.emptyInteriorCells.map(([x,z]) => { H[z][x] = 1; return [x,0,z]; });
      filledPattern = { ...measure(H, [...model.cubes, ...addedCubes]), n: stage, xOrigin: 0, zOrigin: 0, addedCubes, moves: [] };
      solution += `<p>빈칸을 모두 채우면 쌓기나무는 ${math(`${surface.count}+${addedCubes.length}=${filledPattern.count}`)}개입니다. 윗면도 ${filledPattern.components.top.count}개이고 구멍 안쪽 옆면은 없어집니다.</p>`;
      solution += `<p>바깥 옆면은 그대로 ${filledPattern.components.outerSides.count}개이므로 면의 넓이는 ${math(`${filledPattern.components.top.count}+${filledPattern.components.outerSides.count}=${filledPattern.areaCm2}`)} cm<sup>2</sup>입니다.</p>`;
      solution += `<p>채운 뒤 두 수의 차이는 ${math(`${filledPattern.areaCm2}-${filledPattern.count}=${filledPattern.numericDifference}`)}입니다.</p>`;
      answer.push(filledPattern.numericDifference); answerOrder.push("filled-numeric-difference");
    }
    return freeze({
      sourceItemId: id, variant, level, stage, model, promptText, learnerConditions, faceDefinition,
      answer, answerOrder, resultContract: level === 2 ? "ordered" : "single-value", solution, solutionEquations,
      surface, surfaceComponents: surface.components, count: surface.count, areaCm2: surface.areaCm2,
      numericDifference: surface.numericDifference, countCue, easyCue: countCue, filledPattern, filledModel: filledPattern,
      sourcepolicy, learner_stage,
      difficultyDesign: { mode: modes[level], structuralChange: structuralChanges[level], empiricallyCalibrated: false },
      learnerFit: {
        id: "learner-fit", learner_stage,
        criteria: ["language", "representations", "prerequisites", "reasoning-load", "response-mode"],
        language: "일상적인 한국어 구성 조건과 두 수의 차이. 면적 단위는 수치의 뺄셈과 구별합니다.",
        representations: "원본의 위에서 본 0과 1의 높이표와 짧은 자연수 계산식. 새 투시도는 사용하지 않습니다.",
        prerequisites: ["위에서 본 높이표 읽기", "정사각형의 칸 세기", "윗면·옆면·밑면 구별", "자연수의 덧셈·뺄셈·곱셈", "단위 정사각형의 넓이"],
        reasoningLoad: ["제공된 개수에서 윗면·바깥 옆면·안쪽 옆면을 구별하여 한 차이 구하기", "격자의 빈칸과 쌓기나무를 세고 세 종류의 면을 더하여 한 차이 구하기", "원래 모양과 빈칸을 채운 한 층 모양의 면을 구별하여 두 차이를 순서대로 구하기"][level],
        responseMode: level === 2 ? "ordered-integer-numeric-differences" : "integer-numeric-difference", responseCount: level === 2 ? 2 : 1,
        evidenceFile: "source-6-2-border-mission3-contracts-audit.js", humanReviewPending: true, empiricallyCalibrated: false
      },
      sourceRef: model.sourceRef, conditionPolicy: model.patternConditionPolicy,
      sourceExact: false, originalAnswerDeterminate: false, originalSourceReleaseStatus: "locked",
      publisherAnswerVerified: false, handwrittenAnswerVerified: false, officialAnswerVerified: false,
      requestedAnswerUniqueUnderExplicitConstruction: true,
      requestedAnswerUnique: true, uniqueRequestedNumericAnswerUnderConstruction: true,
      sourceConditionsClarified: true, sourceConditionProvenance: "explicit-learner-given-conditions",
      constructionConditionApproved: false, officialHumanApproval: false,
      registrationOnly: true, learnerReleaseVerified: false, productionLoaded: false, catalogUnlock: false, deployed: false
    });
  }
  return freeze({ generate, sourceItemIds, learner_stage, learnerConditions, faceDefinition,
    registrationOnly: true, learnerReleaseVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object" && module.exports)module.exports=factory(require("./source-6-2-stack-pattern-models.js"));
  else root.HSE_SOURCE_GRADE6_BORDER_MISSION3_FIGURES=factory(root.HSE_SOURCE_GRADE6_STACK_PATTERN_MODELS);
})(typeof window!=="undefined" ? window : globalThis,function(models){
  "use strict";
  const id="6-2-u3-e2-mission-3",cell=24,pad=8,gap=24;
  function drawGrid(model,offsetX,offsetY){
    return `<g data-stage="${model.n}">${model.H.flatMap((row,z)=>row.map((value,x)=>{
      const left=offsetX+x*cell,top=offsetY+z*cell;
      return `<g data-x="${x}" data-z="${z}" data-value="${value}"><rect x="${left}" y="${top}" width="${cell}" height="${cell}"/><text x="${left+cell/2}" y="${top+cell/2}" text-anchor="middle" dominant-baseline="central">${value}</text></g>`;
    })).join("")}</g>`;
  }
  function build(mode,fontSize=20){
    if(!["prefix","10","8","12"].includes(mode))throw new RangeError("Unreviewed border figure");
    if(![20,24].includes(fontSize))throw new RangeError("Unreviewed border glyph size");
    const list=mode==="prefix" ? models.firstStates(id) : [models.build(id,{n:Number(mode)})];
    const maxSide=Math.max(...list.map(model=>model.H.length));
    let x=pad;const groups=list.map(model=>{
      const side=model.H.length,y=pad+(maxSide-side)*cell,grid=drawGrid(model,x,y);
      const caption=mode==="prefix" ? `<text data-stage-label="${model.n}" x="${x+side*cell/2}" y="${pad+maxSide*cell+22}" text-anchor="middle">(${model.n})</text>` : "";
      x+=side*cell+gap;return grid+caption;
    }).join("");
    const width=mode==="prefix" ? x+pad : x-gap+pad,height=pad*2+maxSide*cell+(mode==="prefix" ? 30 : 0);
    const continuation=mode==="prefix" ? `<text data-continuation="true" x="${x-gap+12}" y="${pad+maxSide*cell/2}" text-anchor="middle">...</text>` : "";
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" class="source62-border-grid" data-mode="${mode}" data-glyph-size="${fontSize}" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${mode==="prefix" ? "원본 첫 세 모양의 위에서 본 숫자 격자" : `${mode}번째 모양의 조건부 숫자 격자`}"><style>.source62-border-grid[data-mode] rect{fill:#fff;stroke:#000;stroke-width:1}.source62-border-grid[data-mode] text{fill:#000;font:400 ${fontSize}px 'Malgun Gothic',Arial,sans-serif;letter-spacing:0}</style>${groups}${continuation}</svg>`;
    return Object.freeze({mode,svg,width,height,models:list,registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false,constructionAdoptionStatus:"pending-user-choice"});
  }
  function grid(H,role){
    if(!["answer-original","answer-filled"].includes(role)||!Array.isArray(H)||H.length<3||H.length>25||H.length%2!==1||H.some(row=>!Array.isArray(row)||row.length!==H.length||row.some(value=>value!==0&&value!==1)))throw new RangeError("Unsupported border answer grid");
    const side=H.length*cell+2*pad,stage=(H.length-1)/2,model={n:stage,H};
    return Object.freeze({width:side,height:side,svg:`<svg xmlns="http://www.w3.org/2000/svg" class="source62-border-grid" data-grid-role="${role}" data-glyph-size="25" viewBox="0 0 ${side} ${side}" width="${side}" height="${side}" role="img" aria-label="${role==="answer-filled"?"구멍을 모두 채운":"주어진 규칙으로 만든"} ${stage}번째 도형의 높이표"><style>.source62-border-grid[data-grid-role] rect{fill:#fff;stroke:#000;stroke-width:1}.source62-border-grid[data-grid-role] text{fill:#000;font:400 25px 'Malgun Gothic',Arial,sans-serif;letter-spacing:0}</style>${drawGrid(model,pad,pad)}</svg>`});
  }
  function align(host){
    const ctx=document.createElement("canvas").getContext("2d");
    const cache=new Map(),set=(el,key,value)=>{const text=String(value);if(el.getAttribute(key)!==text)el.setAttribute(key,text);};
    // All numeric cells within one grid share the declared font.
    for(const svg of host.querySelectorAll(".source62-border-grid")){
      const labels=[...svg.querySelectorAll("g[data-x] text")];if(!labels.length)continue;
      const style=getComputedStyle(labels[0]),precision=64,font=`${style.fontStyle} ${style.fontWeight} ${parseFloat(style.fontSize)*precision}px ${style.fontFamily}`;
      ctx.font=font;
      for(const text of labels){
        const key=`${font}|${text.textContent}`;let metrics=cache.get(key);
        if(!metrics){const raw=ctx.measureText(text.textContent);metrics=Object.fromEntries(["width","actualBoundingBoxLeft","actualBoundingBoxRight","actualBoundingBoxAscent","actualBoundingBoxDescent"].map(k=>[k,raw[k]/precision]));cache.set(key,metrics);}
        const rect=text.previousElementSibling,cx=rect.x.baseVal.value+cell/2,cy=rect.y.baseVal.value+cell/2;
        set(text,"dominant-baseline","alphabetic");set(text,"x",cx+metrics.width/2+(metrics.actualBoundingBoxLeft-metrics.actualBoundingBoxRight)/2);set(text,"y",cy+(metrics.actualBoundingBoxAscent-metrics.actualBoundingBoxDescent)/2);
      }
    }
  }
  async function show(){
    if(window.borderReview)window.borderReview.ready=false;
    await document.fonts.ready;
    const model=build(document.getElementById("mode").value),prefix=model.mode==="prefix",host=document.getElementById("figure"),summary=document.getElementById("summary");
    host.innerHTML=model.svg;host.classList.toggle("wide",!prefix);host.scrollLeft=0;
    // Center the actual digit ink, not the font's unused ascent/descent box.
    align(host);
    document.getElementById("heading").textContent=prefix ? "원본 숫자 격자 검수" : "교사용 숫자 격자 검수 · 규칙 확인 필요";
    summary.hidden=prefix;summary.replaceChildren();
    if(!prefix){const m=model.models[0];summary.innerHTML=`<table><caption>도형 (${m.n})</caption><tbody><tr><th scope="row">쌓기나무 수 ㄱ</th><td>${m.totalCubes}개</td></tr><tr><th scope="row">밑면을 제외한 면의 넓이 ㄴ</th><td>${m.surface.exposedFacesExcludingAllBottom} cm<sup>2</sup></td></tr><tr><th scope="row">ㄴ−ㄱ</th><td>${m.answer}</td></tr></tbody></table>`;}
    window.borderReview={model,ready:true};
  }
  if(typeof document!=="undefined"&&document.getElementById("mode")&&document.getElementById("figure")){
    const refresh=()=>show().catch(error=>window.borderReview={ready:false,error:error.message});
    document.getElementById("mode").addEventListener("change",refresh);refresh();
  }
  return Object.freeze({build,grid,align,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-border-mission3-contracts.js"),require("./source-6-2-border-mission3-figures.js"));
  else root.HSE_SOURCE_GRADE6_BORDER_MISSION3_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_BORDER_MISSION3_CONTRACTS,root.HSE_SOURCE_GRADE6_BORDER_MISSION3_FIGURES);
})(typeof window!=="undefined"?window:globalThis,function(contracts,figures){
  "use strict";
  const id="6-2-u3-e2-mission-3",escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  function figureSvg(variant,level,role){
    const q=contracts.generate(id,variant,level);
    if(role==="prefix")return figures.build("prefix",24);
    if(role==="answer-original")return figures.grid(q.model.H,role);
    if(role==="answer-filled"&&level===2)return figures.grid(q.filledModel.H,role);
    throw new RangeError("Unsupported border answer phase");
  }
  function figureButton(q,role,caption){
    const f=figureSvg(q.variant,q.level,role),family=role==="prefix"?"border-mission3-prefix":"border-mission3-answer";
    return `<figure class="source62-border-figure" data-figure-role="${role}"><figcaption>${escape(caption)}</figcaption><button type="button" class="source62-m3-image-button source62-border-figure-button" data-m3-figure="${q.variant}" data-source-figure-family="${family}" data-source-difficulty-level="${q.level}" data-source-grid-role="${role}" aria-label="높이표 그림 확대" title="높이표 그림 확대" style="--source62-border-grid-width:${f.width}px">${f.svg}</button></figure>`;
  }
  function render(sourceId,variant,level){
    const q=contracts.generate(sourceId,variant,level),text=q.promptText.split(/\n/).filter(Boolean).map(escape).join("<br>"),roles=level===2?["answer-original","answer-filled"]:["answer-original"],answers=Array.isArray(q.answer)?q.answer:[q.answer];
    return Object.freeze({...q,prompt:`<div class="source62-border-given" data-source="${id}">${text}${figureButton(q,"prefix","")}</div>`,
      answer:answers.map((value,index)=>`${answers.length>1?`(${index+1}) `:""}${value}`).join("; "),
      answerVisual:`<div class="source62-border-answer" data-source="${id}" data-level="${level}">${roles.map(role=>figureButton(q,role,role==="answer-filled"?"빈칸을 모두 채운 도형":"도형의 높이표")).join("")}</div>`,answerKeyVisual:true});
  }
  if(typeof document!=="undefined"){
    let pending=false;
    const align=()=>{if(pending)return;pending=true;document.fonts.ready.then(()=>{pending=false;figures.align(document);});};
    const start=()=>{new MutationObserver(align).observe(document.body,{childList:true,subtree:true});align();};
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
  }
  return Object.freeze({render,figureSvg,sourceItemIds:[id],registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api=window.HSE_GENERATORS,presentation=window.HSE_SOURCE_GRADE6_BORDER_MISSION3_PRESENTATION;
  if(!api||!presentation||typeof api.generatorKey!=="function"||typeof api.generate!=="function"||!Array.isArray(api.names))
    throw new Error("Border mission-3 presentation and generators must load first");
  const id="6-2-u3-e2-mission-3",key="sourceGrade6SecondSpaceE2BorderDifference";
  const previousKey=api.generatorKey,previousGenerate=api.generate;
  const owned=type=>type?.sourceItemId===id||type?.generatorKey===key;
  const matches=type=>type!==null&&typeof type==="object"&&!Array.isArray(type)&&Object.hasOwn(type,"sourceItemId")&&Object.hasOwn(type,"generatorKey")&&type.sourceItemId===id&&type.generatorKey===key;
  api.generatorKey=function(type){return matches(type)?type.reviewLocked?"":key:owned(type)?"":previousKey.apply(this,arguments);};
  api.generate=function(type,rank,offset,seed,variant){
    if(!matches(type))return owned(type)?null:previousGenerate.apply(this,arguments);
    if(type.reviewLocked)return null;
    if(offset===undefined)offset=0;
    if(variant===undefined)variant=0;
    if(![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw new RangeError("Invalid border mission-3 difficulty or variant");
    const pool=variant%3,level=offset+1,q=presentation.render(id,pool,level);
    if(q.sourceItemId!==id||q.variant!==pool||q.level!==level||q.requestedAnswerUnique!==true||q.sourceConditionsClarified!==true||
      q.sourceExact!==false||q.originalAnswerDeterminate!==false||q.originalSourceReleaseStatus!=="locked"||
      q.registrationOnly!==true||q.learnerReleaseVerified!==false||q.officialAnswerVerified!==false||
      q.officialHumanApproval!==false||q.publisherAnswerVerified!==false||q.handwrittenAnswerVerified!==false||q.constructionConditionApproved!==false)return null;
    return {...q,answerVisual:`<div data-print-weight="regular3">${q.answerVisual}</div>`,generator:key,levelRank:rank,
      generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${id}:v${pool}`,
      difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,answerPageLayout:level===2?"single-column":"two-column",
      variantProvenance:pool===0&&level===1?"source-conditions-clarified":"source-conditions-clarified-variant",
      sourceConditionProvenance:"explicit-learner-given-conditions",answerUniqueScope:"explicit-learner-given-conditions-only",registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false};
  };
  if(!api.names.includes(key))api.names.push(key);
  window.HSE_SOURCE_GRADE6_BORDER_MISSION3_QUESTIONS=Object.freeze({keys:Object.freeze({[id]:key}),registrationOnly:true,learnerReleaseVerified:false});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.HSE_SOURCE_GRADE6_NOTCHED_MISSION5_MODELS = factory();
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  function freeze(value) {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze); Object.freeze(value);
    }
    return value;
  }
  const sourceItemId = "6-2-u3-e2-mission-5";
  const pools = freeze([6, 5, 7]);
  const sourceRef = freeze({ sourceItemId, pdfPage: 33, printedPage: 35,
    sourceSha256: "69035C63AD62DED1308E490D7073C7CE01F7D9887CFE338F3D88AAC10B9A6FAE",
    cropSha256: "E96A0E7BDCFCCC149D886E440768E03E01F47393BBC4E3CEA861F3AAB9EE9D48" });
  const directions = freeze([["right", 1, 0, 0], ["left", -1, 0, 0],
    ["top", 0, 1, 0], ["bottom", 0, -1, 0], ["front", 0, 0, 1], ["back", 0, 0, -1]]);
  const verification = freeze({ registrationOnly: true, sourceExact: false,
    originalSourceReleaseStatus: "locked", originalAnswerDeterminate: false,
    officialAnswerVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
    humanApproved: false, constructionConditionApproved: false, teacherReleaseVerified: false,
    learnerReleaseVerified: false, sourceFidelityVerified: false, renderedFidelityVerified: false,
    difficultyVerified: false, empiricallyCalibrated: false, independentMathReviewVerified: false });
  const constructionText = "맨 위층에 쌓기나무 한 개를 놓습니다. 아래로 한 층 내려갈 때마다 가로와 세로가 한 칸씩 늘어난 정사각형을 만들되, 그림에서 가장 앞쪽 모서리 한 칸에는 쌓기나무를 놓지 않습니다. 각 층의 뒤쪽 모서리는 맞추고 바닥부터 빈틈없이 쌓으며 그 밖에는 놓지 않습니다.";
  const visibilityText = "어느 방향에서든 바깥으로 드러난 면이 하나라도 있으면 보이는 쌓기나무이며 뒤쪽의 면도 포함합니다. 바닥에 닿은 면도 보이는 면으로 셉니다.";
  // Book note of printed p.35 Mission 5, kept in "(단, …)" form for the source-level prompt.
  const sourceGroundNote = "(단, 바닥에 닿은 면은 보이는 것으로 합니다.)";
  const conditionPolicy = freeze({ constructionText, visibilityText,
    explicitConstructionRequired: true, sourceConditionsClarified: true,
    sourceOnlyFutureAndVisibilityClarified: true, sourceUpperFourLayersPreserved: true,
    omittedSourceBottomLayers: 2, backCornersAligned: true, gapFreeGroundSupportedColumns: true,
    noOtherCubes: true, missingFrontCornerEveryNonTopLayer: true, topCubeKept: true,
    allSixNeighborFaces: true, groundBottomCountedVisible: true, rearFacesCountedVisible: true,
    cameraOcclusionDefinesVisibility: false, sourceIsFullSquarePyramid: false,
    filledStateIsExplicitCounterfactual: true, answerBasis: "conditional-independent-calculation",
    sourceSixLayerTeacherState: "original-notched; full-square only after explicit corner filling",
    clarificationScope: "future construction and exterior-face visibility only; original question retained",
    handwrittenAnswersAreOfficial: false, parentAutomaticallyApprovesHandwrittenAnswers: false });
  const viewConvention = freeze({ heightMatrix: "H[z][x]", cubeCoordinates: "[x,y,z]",
    layerCells: "[x,z]", layerNumber: "y+1, ascending from ground",
    backPeak: [0, 0], frontmostCorner: "[side-1,side-1]",
    xOrigin: 0, zOrigin: 0, groundY: 0, fixedOrientation: true });
  function build(n, filled = false) {
    if (!Number.isSafeInteger(n) || n < 1 || n > 7 || typeof filled !== "boolean") {
      throw new RangeError("Expected integer layer count 1..7 and boolean filled state");
    }
    const H = Array.from({ length: n }, (_, z) => Array.from({ length: n }, (_, x) =>
      n - Math.max(x, z) - (!filled && x === z && x > 0 ? 1 : 0)));
    const cubes = [];
    for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) {
      for (let y = 0; y < H[z][x]; y++) cubes.push([x, y, z]);
    }
    const occupied = new Set(cubes.map(cube => cube.join(",")));
    const layers = Array.from({ length: n }, (_, y) => ({ layer: y + 1, y, side: n - y,
      cells: [], visibleCells: [], hiddenCells: [], occupied: 0, count: 0 }));
    const exposedByCube = cubes.map(cube => {
      const [x, y, z] = cube;
      const exposedFaces = directions.filter(([, dx, dy, dz]) =>
        !occupied.has([x + dx, y + dy, z + dz].join(",")))
        .map(([face]) => ({ face, reason: face === "bottom" && y === 0 ? "ground" : "exterior" }));
      const visible = exposedFaces.length > 0;
      const layer = layers[y];
      layer.cells.push([x, z]);
      layer[visible ? "visibleCells" : "hiddenCells"].push([x, z]);
      layer.occupied++; layer.count++;
      return { cube, exposedFaces, faces: exposedFaces.map(item => item.face),
        contacts: 6 - exposedFaces.length, visible, hidden: !visible };
    });
    const total = layers.reduce((sum, layer) => sum + layer.cells.length, 0);
    const hidden = layers.reduce((sum, layer) => sum + layer.hiddenCells.length, 0);
    const visible = total - hidden;
    const counts = { total, visible, hidden, difference: visible - hidden };
    return freeze({ sourceItemId, n, filled, state: filled ? "explicitly-filled-front-corners" : "original-notched",
      H, cubes, layers, exposedByCube, counts, ...counts, sourceTotal: total,
      sourceTotalBasis: "direct sum of occupied layer cells", sourceRef, conditionPolicy, viewConvention,
      answerStatus: "conditional-independent-calculation", requestedAnswerUnique: true,
      uniqueRequestedNumericAnswerUnderConstruction: true, ...verification });
  }
  function solve(variant = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= pools.length) {
      throw new RangeError("Unsupported notched Mission5 variant");
    }
    return freeze({ ...build(pools[variant]), variant, variantCount: pools.length });
  }
  return freeze({ build, solve, pools, sourceItemId, sourceRef, directions,
    constructionText, visibilityText, sourceGroundNote, conditionPolicy, viewConvention, verification, ...verification });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("./source-6-2-notched-mission5-models.js"));
  } else root.HSE_SOURCE_GRADE6_NOTCHED_MISSION5_CONTRACTS = factory(root.HSE_SOURCE_GRADE6_NOTCHED_MISSION5_MODELS);
})(typeof window !== "undefined" ? window : globalThis, function (models) {
  "use strict";
  if (!models) throw new Error("Notched Mission5 models must be loaded first");
  function freeze(value) {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze); Object.freeze(value);
    }
    return value;
  }
  const sourceItemId = models.sourceItemId;
  const learner_stage = "초등 6학년 2학기 · 황소 심화 · 공간과 입체";
  const learnerFitCriteria = freeze({
    language: "쌓기나무, 층, 앞쪽 모서리, 맞닿은 면, 개수의 차를 사용합니다.",
    representations: "뒤쪽 모서리가 맞는 입체 그림과 층별 배열 및 자연수 계산만 사용합니다.",
    prerequisites: "정사각형의 칸 수, 자연수의 덧셈과 뺄셈, 한 자리 수의 곱셈을 알고 있습니다.",
    "reasoning-load": "하: 보이지 않는 개수 한 가지만, 중: 보이는 개수와 보이지 않는 개수의 차, 상: 모서리를 채운 뒤에도 같은 차를 구합니다.",
    "response-mode": "보이는 개수에서 보이지 않는 개수를 뺀 정수 한 개 또는 정수 두 개를 순서대로 씁니다." });
  const math = value => `<span class="math-inline-expression" style="white-space:nowrap;color:#000">${value}</span>`;
  const sum = numbers => numbers.join("+") || "0";
  function rowsFor(model) {
    return model.layers.map(layer => {
      const hiddenRows = [];
      for (let z = 0; z < layer.side; z++) {
        const count = layer.hiddenCells.filter(cell => cell[1] === z).length;
        if (count) hiddenRows.push(count);
      }
      return { layer: layer.layer, side: layer.side, total: layer.cells.length,
        hidden: layer.hiddenCells.length, visible: layer.visibleCells.length,
        cubeEquation: layer.side === 1 ? "1=1" : `${layer.side}×${layer.side}${model.filled ? "" : "-1"}=${layer.cells.length}`,
        hiddenEquation: `${sum(hiddenRows)}=${layer.hiddenCells.length}` };
    });
  }
  function explain(model, label, hiddenOnly = false) {
    const rows = rowsFor(model);
    const hiddenLayers = rows.filter(row => row.hidden > 0);
    const equations = [...rows.map(row => row.cubeEquation), ...hiddenLayers.map(row => row.hiddenEquation)].map(math);
    const totalEquation = `${sum(rows.map(row => row.total))}=${model.total}`;
    const hiddenEquation = `${sum(hiddenLayers.map(row => row.hidden))}=${model.hidden}`;
    const visibleEquation = `${model.total}-${model.hidden}=${model.visible}`;
    const differenceEquation = `${model.visible}-${model.hidden}=${model.difference}`;
    if (hiddenOnly) return { rows,
      equations: [...hiddenLayers.map(row => row.hiddenEquation), hiddenEquation].map(math),
      text: "<p>여섯 면이 모두 다른 쌓기나무와 맞닿은 쌓기나무만 셉니다. 1층은 바닥에 닿은 면이 보이므로 보이지 않는 쌓기나무가 없습니다.</p>" +
        "<p>" + hiddenLayers.map(row => `${row.layer}층 ${math(row.hiddenEquation)}`).join(", ") +
        `입니다. 보이지 않는 개수는 ${math(hiddenEquation)}입니다.</p>` };
    equations.push(...[totalEquation, hiddenEquation, visibleEquation, differenceEquation].map(math));
    const text = `<p>${label} 층별 전체 개수는 ` + rows.map(row =>
      `${row.layer}층 ${math(row.cubeEquation)}`).join(", ") + "입니다.</p>" +
      "<p>1층은 바닥에 닿은 면이 보이므로 보이지 않는 쌓기나무가 없습니다. 여섯 면이 모두 다른 쌓기나무와 맞닿은 안쪽 쌓기나무만 줄별로 셉니다. " +
      (hiddenLayers.length ? "보이지 않는 개수는 " + hiddenLayers.map(row =>
        `${row.layer}층 ${math(row.hiddenEquation)}`).join(", ") + "입니다. 나머지 층에는 없습니다." : "보이지 않는 쌓기나무는 없습니다.") + "</p>" +
      `<p>전체 개수: ${math(totalEquation)}. 보이지 않는 개수: ${math(hiddenEquation)}.</p>` +
      `<p>보이는 개수: ${math(visibleEquation)}. 따라서 개수의 차는 ${math(differenceEquation)}입니다.</p>`;
    return { rows, equations, text };
  }
  function generate(id, variant, level) {
    if (id !== sourceItemId || !Number.isSafeInteger(variant) || variant < 0 || variant > 2 ||
      !Number.isSafeInteger(level) || level < 0 || level > 2) {
      throw new RangeError("Unsupported notched Mission5 source or difficulty");
    }
    const model = models.solve(variant);
    const givenOmittedBottomLayers = 2;
    const layerLabels = model.layers.slice(givenOmittedBottomLayers).map(layer => layer.layer);
    const givenLayers = model.layers.slice(givenOmittedBottomLayers).map(layer => ({
      layer: layer.layer, y: layer.y, side: layer.side, cells: layer.cells }));
    const givenModel = { cubes: model.cubes.filter(cube => cube[1] >= givenOmittedBottomLayers),
      layers: givenLayers, layerLabels, givenOmittedBottomLayers,
      complete: false, ellipsisBelow: true };
    const layerCue = null;
    const filled = level === 2 ? models.build(model.n, true) : null;
    const originalExplanation = explain(model, "처음 도형의", level === 0);
    const filledExplanation = filled ? explain(filled, "빈 모서리를 채운 도형의") : null;
    const answerOrder = level === 2 ? ["original", "filled"] : ["original"];
    const answer = filled ? [model.difference, filled.difference] : level === 0 ? model.hidden : model.difference;
    // Source level (level 1) keeps the book wording of printed p.35 Mission 5; the construction and
    // visibility conventions the calculation relies on are stated in the solution instead.
    const sourceLevel = level === 1;
    const solutionBasisText = sourceLevel ? `풀이 기준: ${models.constructionText} 그림에서 생략된 아래 두 층도 같은 방법으로 쌓은 것입니다. ${models.visibilityText}` : null;
    let promptText = sourceLevel ? `정육면체 모양의 쌓기나무를 다음과 같은 방법으로 ${model.n}층까지 쌓았습니다. 만들어진 입체도형에서 보이는 쌓기나무와 보이지 않는 쌓기나무의 개수의 차를 구하시오. ${models.sourceGroundNote}` :
      `쌓기나무를 ${model.n}층까지 쌓았습니다. ${models.constructionText} ${models.visibilityText} `;
    if (!sourceLevel && givenOmittedBottomLayers) promptText += "그림에서는 아래 두 층을 생략했습니다. ";
    if (!sourceLevel) promptText += filled ? "(1) 처음 도형에서 보이는 쌓기나무의 개수에서 보이지 않는 쌓기나무의 개수를 뺀 값을 구하시오. (2) 맨 위층을 제외한 각 층의 비어 있는 가장 앞쪽 모서리에 쌓기나무를 한 개씩 채웠습니다. 채운 뒤 보이는 쌓기나무의 개수에서 보이지 않는 쌓기나무의 개수를 뺀 값을 구하시오." :
      level === 0 ? "보이지 않는 쌓기나무는 모두 몇 개인지 구하시오." : "보이는 쌓기나무의 개수에서 보이지 않는 쌓기나무의 개수를 뺀 값을 구하시오.";
    const sourcepolicy = { ...models.conditionPolicy, ...models.verification,
      originalQuestionScope: "visible minus hidden only", hardQuestionScope: "same difference after filling each non-top front corner",
      sourceSixLayerReferenceVariant: 0, sourceConditionsClarified: true, sourceOnlyFutureAndVisibilityClarified: true };
    const solutionEquations = [...originalExplanation.equations, ...(filledExplanation ? filledExplanation.equations : [])];
    const solutionText = (solutionBasisText ? `<p>${solutionBasisText}</p>` : "") + originalExplanation.text + (filledExplanation ? " " + filledExplanation.text : "");
    return freeze({ sourceItemId, variant, level, model, sourceRef: model.sourceRef,
      learner_stage, learnerFitCriteria,
      learnerFitGate: { id: "learner-fit", learner_stage, criteria: learnerFitCriteria,
        status: "pending-human-review", technicalCriteriaRecorded: true, humanApproved: false },
      conditionPolicy: models.conditionPolicy, sourcepolicy,
      learnerConditions: sourceLevel ? [models.sourceGroundNote] : [models.constructionText, models.visibilityText],
      solutionBasisText,
      givenOmittedBottomLayers, layerLabels, givenModel, layerCue,
      studentGiven: { promptText, givenModel, layerCue },
      filledModel: filled ? { H: filled.H, cubes: filled.cubes, layers: filled.layers } : null,
      filledRows: filledExplanation ? filledExplanation.rows : null,
      rows: originalExplanation.rows, sourceTotal: model.layers.reduce((total, layer) => total + layer.cells.length, 0),
      answer, answerUnit: "개", answerOrder, resultContract: filled ? "ordered" : "single-value",
      answerContract: { kind: filled ? "ordered" : "single-value", valueType: "integer", order: answerOrder },
      requestedAnswerUnique: true, uniqueRequestedNumericAnswerUnderConstruction: true,
      promptText, solutionText, solutionEquations,
      answerExposurePolicy: "studentGiven only before solving; model, rows, answers and solutions are teacher/solution data",
      difficultyDesign: { mode: ["easy", "source", "hard"][level], sourceReferenceLevel: 1,
        sourceReferenceLayers: 6, full3DGiven: false,
        structuralChange: ["원그림의 생략을 유지하고 보이지 않는 개수만 구합니다. 풀이 단서는 제공하지 않습니다.",
          "원그림처럼 아래 두 층을 생략하여 생각합니다.",
          "빈 앞쪽 모서리를 채운 뒤에도 같은 개수의 차를 구합니다."][level],
        empiricallyCalibrated: false },
      ...models.verification });
  }
  return freeze({ generate, sourceItemId, sourceItemIds: [sourceItemId], learner_stage,
    learnerFitCriteria, definitions: [{ sourceItemId, variantCount: 3, levels: [0, 1, 2] }], ...models.verification });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-notched-mission5-contracts.js"));
  else root.HSE_SOURCE_GRADE6_NOTCHED_MISSION5_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_NOTCHED_MISSION5_CONTRACTS);
})(typeof window!=="undefined"?window:globalThis,function(contracts){
  "use strict";
  const id="6-2-u3-e2-mission-5",escape=text=>String(text).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  function layerSvg(q,layer,phase="original"){
    if(q?.sourceItemId!==id||!Number.isSafeInteger(layer)||layer<1||layer>q.model.n||!["original","filled"].includes(phase)||phase==="filled"&&q.level!==2)throw new RangeError("Unsupported notched answer layer");
    const row=(phase==="filled"?q.filledModel:q.model).layers[layer-1],size=20,pad=6,width=row.side*size+pad*2,hidden=new Set(row.hiddenCells.map(c=>c.join(",")));
    return `<svg xmlns="http://www.w3.org/2000/svg" class="source62-notched-grid" data-layer="${layer}" data-phase="${phase}" role="img" aria-label="${layer}층에서 보이지 않는 쌓기나무 위치" viewBox="0 0 ${width} ${width}" width="${width}" height="${width}">${row.cells.map(([x,z])=>`<rect data-x="${x}" data-z="${z}" data-hidden="${hidden.has([x,z].join(","))}" x="${pad+x*size}" y="${pad+z*size}" width="${size}" height="${size}" fill="${hidden.has([x,z].join(","))?"#555":"#fff"}" stroke="#000" stroke-width="1"/>`).join("")}</svg>`;
  }
  function image(variant,phase,level){
    return `<button type="button" class="source62-m3-image-button source62-notched-image" data-m3-figure="${variant}" data-source-figure-family="notched-mission5" data-source-figure-phase="${phase}" data-source-difficulty-level="${level}" title="입체 그림 확대" aria-label="입체 그림 확대"><img src="./assets/source-6-2-notched-mission5/v${variant}-${phase}.png" width="1600" height="${phase==="given"?1575:1445}" alt="앞쪽 모서리가 ${phase==="filled"?"채워진":"빈"} ${[6,5,7][variant]}층 쌓기나무${phase==="given"?", 아래 두 층 생략":""}"></button>`;
  }
  function layers(q,phase){
    const rows=(phase==="filled"?q.filledModel:q.model).layers;
    return `<section class="source62-notched-phase" data-phase="${phase}"><h4>${phase==="filled"?"빈 모서리를 채운 도형":"처음 도형"}</h4>${image(q.variant,phase==="filled"?"filled":"full",q.level)}<div class="source62-notched-layers">${rows.map(row=>`<figure data-hidden-count="${row.hiddenCells.length}"><figcaption>${row.layer}층 · ${row.cells.length}개</figcaption><button type="button" class="source62-m3-image-button source62-notched-grid-button" data-m3-figure="${q.variant}" data-source-figure-family="notched-mission5-layer" data-source-answer-layer="${row.layer}" data-source-figure-phase="${phase}" data-source-difficulty-level="${q.level}" title="${row.layer}층 그림 확대" aria-label="${row.layer}층 그림 확대" style="--source62-notched-grid-width:${row.side*20+12}px;--source62-notched-grid-mm:${(row.side*20+12)*.14}mm">${layerSvg(q,row.layer,phase)}</button><figcaption>안 보임 ${row.hiddenCells.length}개</figcaption></figure>`).join("")}</div></section>`;
  }
  function worked(q,phase){
    const rows=phase==="filled"?q.filledRows:q.rows,whole=rows.reduce((sum,r)=>sum+r.total,0),hidden=rows.reduce((sum,r)=>sum+r.hidden,0),visible=whole-hidden;
    const math=s=>`<span class="math-inline-expression" style="white-space:nowrap;color:#000">${s}</span>`;
    const totals=[`${rows.map(r=>r.total).join("+")}=${whole}`,`${rows.filter(r=>r.hidden).map(r=>r.hidden).join("+")||"0"}=${hidden}`,`${whole}-${hidden}=${visible}`,`${visible}-${hidden}=${visible-hidden}`];
    if(q.level===0)return {equations:[...rows.filter(r=>r.hidden).map(r=>r.hiddenEquation),totals[1]].map(math),
      html:`<section class="source62-notched-worked"><table><thead><tr><th scope="col">층</th><th scope="col">보이지 않는 개수</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.layer}층</td><td>${r.hidden?math(r.hiddenEquation):"0"}</td></tr>`).join("")}</tbody></table><p>보이지 않음: ${math(totals[1])}</p></section>`};
    return {equations:[...rows.flatMap(r=>[r.cubeEquation,...(r.hidden?[r.hiddenEquation]:[])]),...totals].map(math),
      html:`<section class="source62-notched-worked"><h4>${phase==="filled"?"빈 모서리를 채운 도형":"처음 도형"}</h4><table><thead><tr><th scope="col">층</th><th scope="col">전체 개수</th><th scope="col">보이지 않는 개수</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.layer}층</td><td>${math(r.cubeEquation)}</td><td>${r.hidden?math(r.hiddenEquation):"0"}</td></tr>`).join("")}</tbody></table><p>전체: ${math(totals[0])}<br>보이지 않음: ${math(totals[1])}<br>보임: ${math(totals[2])}<br>개수의 차: ${math(totals[3])}</p></section>`};
  }
  function render(sourceId,variant,level){
    const q=contracts.generate(sourceId,variant,level),text=q.promptText.split(/(?=\([12]\))/g).map(escape).join("<br>");
    const original=worked(q,"original"),filled=level===2?worked(q,"filled"):null;
    return Object.freeze({...q,prompt:`<div class="source62-notched-given" data-source="${id}">${text}${image(variant,"given",level)}</div>`,
      answer:Array.isArray(q.answer)?q.answer.map((n,index)=>`(${index+1}) ${n}개`).join("; "):`${q.answer}개`,solution:`<div class="source62-notched-calculation" data-level="${level}">${q.solutionBasisText?`<p>${escape(q.solutionBasisText)}</p>`:""}<p>바닥에 닿은 면이 보이므로 1층은 모두 보입니다. 여섯 면이 모두 다른 쌓기나무와 맞닿은 것만 보이지 않는 쌓기나무로 셉니다.</p>${original.html}${filled?.html||""}</div>`,
      sourceSolutionEquations:q.solutionEquations,solutionEquations:Object.freeze([...original.equations,...(filled?.equations||[])]),
      answerVisual:`<div class="source62-notched-answer" data-source="${id}" data-level="${level}"><p class="source62-notched-legend">어두운 칸은 여섯 면이 모두 다른 쌓기나무와 맞닿은 쌓기나무입니다.</p>${layers(q,"original")}${level===2?layers(q,"filled"):""}</div>`,answerKeyVisual:true});
  }
  return Object.freeze({render,layerSvg,sourceItemIds:contracts.sourceItemIds,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api=window.HSE_GENERATORS,presentation=window.HSE_SOURCE_GRADE6_NOTCHED_MISSION5_PRESENTATION;
  if(!api||!presentation||typeof api.generatorKey!=="function"||typeof api.generate!=="function"||!Array.isArray(api.names))throw new Error("Notched presentation and generators must load first");
  const id="6-2-u3-e2-mission-5",key="sourceGrade6SecondSpaceE2NotchedVisibility",keys=Object.freeze({[id]:key});
  const previousKey=api.generatorKey,previousGenerate=api.generate;
  const owned=t=>t?.sourceItemId===id||t?.generatorKey===key;
  const matches=t=>t!==null&&typeof t==="object"&&!Array.isArray(t)&&Object.hasOwn(t,"sourceItemId")&&Object.hasOwn(t,"generatorKey")&&t.sourceItemId===id&&t.generatorKey===key;
  api.generatorKey=function(t){return matches(t)?t.reviewLocked?"":key:owned(t)?"":previousKey.apply(this,arguments);};
  api.generate=function(t,rank,offset,seed,variant){
    if(!matches(t))return owned(t)?null:previousGenerate.apply(this,arguments);if(t.reviewLocked)return null;
    if(offset===undefined)offset=0;if(variant===undefined)variant=0;
    if(![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw new RangeError("Unsupported notched difficulty or variant");
    const pool=variant%3,level=offset+1,q=presentation.render(id,pool,level);
    const images=typeof q.prompt==="string"?[...q.prompt.matchAll(/<img\b[^>]*>/gi)]:[];
    if(q.layerCue!==null||images.length!==1||
      !images[0][0].includes(`src="./assets/source-6-2-notched-mission5/v${pool}-given.png"`)||
      /<(?:table|svg)\b|math-inline-expression|data-source-answer-layer|source62-notched-answer/i.test(q.prompt))return null;
    if(q.sourceItemId!==id||q.variant!==pool||q.level!==level||q.requestedAnswerUnique!==true||q.originalSourceReleaseStatus!=="locked"||q.sourceExact!==false||q.publisherAnswerVerified!==false||q.learnerReleaseVerified!==false)return null;
    return {...q,generator:key,levelRank:rank,generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,
      verifiedPoolIndex:pool,verifiedVariantId:`${id}:v${pool}`,difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,
      answerPageLayout:"two-column",variantProvenance:"source-conditions-clarified-variant",sourceConditionProvenance:"explicit-learner-given-conditions",officialAnswerVerified:false};
  };
  if(!api.names.includes(key))api.names.push(key);
  window.HSE_SOURCE_GRADE6_NOTCHED_MISSION5_QUESTIONS=Object.freeze({keys,registrationOnly:true,learnerReleaseVerified:false});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory();
  else root.HSE_SOURCE_GRADE6_PLANE_CUT_MODELS=factory();
})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const ids=["6-2-u3-e4-exploration","6-2-u3-e4-mission-3"];
  const pools={"6-2-u3-e4-exploration":[[3,2,2],[4,3,3],[5,4,4]],"6-2-u3-e4-mission-3":[[4,4,4],[3,3,3],[2,2,2]]};
  const freeze=value=>{if(value&&typeof value==="object"&&!Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
  const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  function planeFromPoints(points){
    if(!Array.isArray(points)||points.length!==3||!points.every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isSafeInteger)))throw new RangeError("Three exact doubled-coordinate points required");
    let normal=cross(sub(points[1],points[0]),sub(points[2],points[0]));
    const divisor=normal.reduce((g,v)=>gcd(g,v),0);
    if(!divisor)throw new RangeError("Collinear plane points");
    normal=normal.map(v=>v/divisor);
    if(normal.find(v=>v!==0)<0)normal=normal.map(v=>-v);
    return freeze({normal,constant:dot(normal,points[0]),coordinateScale:2});
  }
  function cubeClass(cell,plane){
    const values=[];
    for(const x of [cell[0]*2,cell[0]*2+2])for(const y of [cell[1]*2,cell[1]*2+2])for(const z of [cell[2]*2,cell[2]*2+2])values.push(dot(plane.normal,[x,y,z])-plane.constant);
    const min=Math.min(...values),max=Math.max(...values);
    return {cut:min<0&&max>0,touch:!(min<0&&max>0)&&min<=0&&max>=0,min,max};
  }
  function sectionPolygon(min,max,plane){
    const corners=[];
    for(const x of [min[0],max[0]])for(const y of [min[1],max[1]])for(const z of [min[2],max[2]])corners.push([x,y,z]);
    const points=new Map(),value=p=>dot(plane.normal,p)*2-plane.constant;
    function add(p){points.set(p.map(v=>v.toFixed(10)).join(","),p);}
    for(let i=0;i<corners.length;i++)for(let j=i+1;j<corners.length;j++){
      if(corners[i].filter((v,k)=>v!==corners[j][k]).length!==1)continue;
      const a=corners[i],b=corners[j],fa=value(a),fb=value(b);
      if(fa===0)add(a);if(fb===0)add(b);
      if(fa*fb<0){const t=fa/(fa-fb);add(a.map((v,k)=>v+t*(b[k]-v)));}
    }
    const list=[...points.values()];if(list.length<3)return list;
    const center=[0,1,2].map(k=>list.reduce((s,p)=>s+p[k],0)/list.length);
    const u=sub(list[0],center),v=cross(plane.normal,u);
    return list.sort((a,b)=>Math.atan2(dot(sub(a,center),v),dot(sub(a,center),u))-Math.atan2(dot(sub(b,center),v),dot(sub(b,center),u)));
  }
  function topTrace(width,depth,height,plane){
    const [a,b,c]=plane.normal,bound=plane.constant/2-b*height,points=[];
    for(const x of [0,width]){const z=(bound-a*x)/c;if(z>=0&&z<=depth)points.push([x,z]);}
    for(const z of [0,depth]){const x=(bound-c*z)/a;if(x>=0&&x<=width)points.push([x,z]);}
    return [...new Map(points.map(p=>[p.join(","),p])).values()];
  }
  function build(dimensions){
    if(Number.isSafeInteger(dimensions))dimensions=[dimensions,dimensions,dimensions];
    const allowed=[...pools[ids[0]],...pools[ids[1]]];
    if(!Array.isArray(dimensions)||dimensions.length!==3||!allowed.some(d=>d.every((n,i)=>n===dimensions[i])))throw new RangeError("Unverified solid dimensions");
    const [width,height,depth]=dimensions,n=height;
    const points={A:[width,height,depth],B:[0,height,0],C:[width,0,0]},plane=planeFromPoints(Object.values(points).map(p=>p.map(v=>v*2)));
    const cubes=[],cutCells=[],touchCells=[],layers=[];
    for(let y=0;y<height;y++){
      const cells=[],cuts=[],touches=[];
      for(let x=0;x<width;x++)for(let z=0;z<depth;z++){
        const cell=[x,y,z],kind=cubeClass(cell,plane);cubes.push(cell);cells.push([x,z]);
        if(kind.cut){cutCells.push(cell);cuts.push([x,z]);}
        if(kind.touch){touchCells.push(cell);touches.push([x,z]);}
      }
      layers.push({layer:y+1,cells,cutCells:cuts,touchCells:touches,cutCount:cuts.length,touchCount:touches.length,
        slabTraces:[topTrace(width,depth,y,plane),topTrace(width,depth,y+1,plane)]});
    }
    return freeze({n,width,height,depth,dimensions:dimensions.slice(),points,plane,cubes,layers,cutCells,touchCells,cutCount:cutCells.length,touchCount:touchCells.length,
      planeSection:sectionPolygon([0,0,0],dimensions,plane),
      directions:{x:"right",y:"up",z:"back"},boundaryContactIsCut:false,
      answerUniqueScope:"specified-plane-and-interior-cut-definition",originalSourceReleaseStatus:"locked",
      sourceExact:false,publisherAnswerVerified:false,humanApproved:false,learnerReleaseVerified:false});
  }
  function solve(id,variant){
    if(!ids.includes(id)||!Number.isSafeInteger(variant)||variant<0||variant>2)throw new RangeError("Unsupported cut source or variant");
    return freeze({...build(pools[id][variant]),sourceItemId:id,variant,sourceRef:{pdfPage:id===ids[0]?36:37,printedPage:id===ids[0]?38:39}});
  }
  return freeze({build,solve,planeFromPoints,cubeClass,sectionPolygon,sourceItemIds:ids,pools});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory();else root.HSE_SOURCE_GRADE6_PLANE_CUT_ASSETS=factory();})(typeof window!=="undefined"?window:globalThis,function(){"use strict";const assets=[{"file":"reference-solid.png","width":1600,"height":1600,"sha256":"f82a07d6c5b180ab38732ad5d06ac455d845fb701510feecd60cb310f2d0f9c6","dimensions":[2,2,2],"kind":"reference","role":"source-given-worked-example","layer":null},{"file":"reference-layer-2.png","width":1600,"height":1134,"sha256":"463ef3a8f1525347d4191293e656ed82bd27f1f91d358ecaa541d5bd85297dcb","dimensions":[2,1,2],"kind":"reference","role":"source-given-worked-example","layer":2},{"file":"reference-layer-1.png","width":1600,"height":1134,"sha256":"1907917c16297e0c0aa9eb97cb1115c0fbddd56884b97ebba520c649f3866128","dimensions":[2,1,2],"kind":"reference","role":"source-given-worked-example","layer":1},{"file":"3x2x2-given.png","width":1600,"height":1251,"sha256":"ffea0723052103d7b8e49295896d1bff2b495babaabb22a11efae4cf1a2cf504","dimensions":[3,2,2],"kind":"given"},{"file":"3x2x2-cut-top.png","width":1600,"height":1251,"sha256":"bb96d0f39ba2902fd95f0fb82d609437dbfddaafd0dc7923628b08e6079d61ed","dimensions":[3,2,2],"kind":"cut-top"},{"file":"3x2x2-cut-all.png","width":1600,"height":1251,"sha256":"e8e4c8418587f726cb092c30c94eb37a4c747573e2e429bcf04579a2d7c5560a","dimensions":[3,2,2],"kind":"cut-all"},{"file":"4x3x3-given.png","width":1600,"height":1346,"sha256":"54a386b2569f97da1e336bdb1870b64647b9c170ee42b9be6631e828072fcad1","dimensions":[4,3,3],"kind":"given"},{"file":"4x3x3-cut-top.png","width":1600,"height":1346,"sha256":"4e634fe1c87acfc3cf49f7193749b222c31054a9e2c54159a38776b14cb1924b","dimensions":[4,3,3],"kind":"cut-top"},{"file":"4x3x3-cut-all.png","width":1600,"height":1346,"sha256":"efcd3a8bedc85b5b9ed2a0520e18e202d283202a9647149ea433fb37d5a6195b","dimensions":[4,3,3],"kind":"cut-all"},{"file":"5x4x4-given.png","width":1600,"height":1401,"sha256":"56236e7bd32ee0c226d8871746bf37e53ae93abad61b196a0f10e60216ae3d45","dimensions":[5,4,4],"kind":"given"},{"file":"5x4x4-cut-top.png","width":1600,"height":1401,"sha256":"74e9f340cbcf369e7388e11370b0f798b6d5990a812e9b972b8032d89eab0634","dimensions":[5,4,4],"kind":"cut-top"},{"file":"5x4x4-cut-all.png","width":1600,"height":1401,"sha256":"d1b0604d1b6ba21e6a4ce088f8942b301cf102bcddfea3f08a9454b141273429","dimensions":[5,4,4],"kind":"cut-all"},{"file":"4x4x4-given.png","width":1600,"height":1600,"sha256":"ce4b300a445ed2b347429ed5afebcfbfeb217955b1f975ee63e48491489338b4","dimensions":[4,4,4],"kind":"given"},{"file":"4x4x4-cut-top.png","width":1600,"height":1600,"sha256":"bbec96f578b2046d565b442281c34918ca12486a1f3d950ce2854e60ae35fc48","dimensions":[4,4,4],"kind":"cut-top"},{"file":"4x4x4-cut-all.png","width":1600,"height":1600,"sha256":"7f352ac39a1aa5a405c5b4243c1bd3aa62f4804fae949d6fd382d56f1ec2c525","dimensions":[4,4,4],"kind":"cut-all"},{"file":"3x3x3-given.png","width":1600,"height":1600,"sha256":"78a04f1aa080f13931a42fd4ff9687fcb4a66ff85b53363aad539d88e63b495a","dimensions":[3,3,3],"kind":"given"},{"file":"3x3x3-cut-top.png","width":1600,"height":1600,"sha256":"daf898ff51b65e083962a42c8da2a178f6fcb58936a85fe49afca91c27a938cf","dimensions":[3,3,3],"kind":"cut-top"},{"file":"3x3x3-cut-all.png","width":1600,"height":1600,"sha256":"6cebba67f2f29819f8efd427d5c536b1297e63e037cf5835168807b27c911078","dimensions":[3,3,3],"kind":"cut-all"},{"file":"2x2x2-given.png","width":1600,"height":1600,"sha256":"4954dc4743157a55809e9f851624c1569645d69d7dc49e0ba52535e874a654d3","dimensions":[2,2,2],"kind":"given"},{"file":"2x2x2-cut-top.png","width":1600,"height":1600,"sha256":"7ff004d7950119a9aed5628dd336946482888de1ca75ffc2ff04a36cd10d1f02","dimensions":[2,2,2],"kind":"cut-top"},{"file":"2x2x2-cut-all.png","width":1600,"height":1600,"sha256":"af1465ba07f7fc954e81d22d0853cb7f2d1d84c1eef1f3f27cccf92616022907","dimensions":[2,2,2],"kind":"cut-all"}];const byFile=new Map(assets.map(a=>[a.file,Object.freeze(a)]));return Object.freeze({image(file){if(!byFile.has(file))throw new RangeError("Unverified plane-cut asset");return byFile.get(file);},files:Object.freeze(assets.map(a=>a.file))});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-plane-cut-models.js"));
 else root.HSE_SOURCE_GRADE6_PLANE_CUT_REFERENCE=factory(root.HSE_SOURCE_GRADE6_PLANE_CUT_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(models){
 "use strict";
 const freeze=value=>{if(value&&typeof value==="object"&&!Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
 const numberedCells=[[1,[0,1,0]],[2,[1,1,0]],[3,[1,1,1]],[4,[1,0,0]]];
 function build(){
  const model=models.build(2);
  const layers=[2,1].map(layer=>{
   const y=layer-1,facets=numberedCells.filter(([,c])=>c[1]===y).map(([number,cell])=>({number,cell,
    polygon:models.sectionPolygon(cell,cell.map(n=>n+1),model.plane)}));
   return {layer,polygon:models.sectionPolygon([0,y,0],[2,y+1,2],model.plane),facets,
    topTraces:model.layers[y].slabTraces,circledCells:facets.map(({number,cell,polygon})=>({number,cell,
     positionXZ:[0,2].map(k=>polygon.reduce((s,p)=>s+p[k],0)/polygon.length)}))};
  });
  return freeze({role:"source-given-worked-example",dimensions:[2,2,2],model,layers,
   sourceRef:{pdfPage:36,printedPage:38,component:"printed-example-panel"},
   printedCount:4,actualQuestionAnswerIncluded:false,handwritingIncluded:false});
 }
 function grid(row){
  const unit=72,pad=10,side=2*unit+2*pad;
  const rects=[];for(let x=0;x<2;x++)for(let z=0;z<2;z++)rects.push(`<rect data-x="${x}" data-z="${z}" x="${pad+x*unit}" y="${pad+(1-z)*unit}" width="${unit}" height="${unit}" fill="#fff" stroke="#000" stroke-width="1.2"/>`);
  const lines=row.topTraces.filter(t=>t.length===2).map(([a,b])=>`<line data-role="reference-trace" x1="${pad+a[0]*unit}" y1="${pad+(2-a[1])*unit}" x2="${pad+b[0]*unit}" y2="${pad+(2-b[1])*unit}" stroke="#000" stroke-width="1.5"/>`).join("");
  const circled=row.circledCells.map(({number,cell,positionXZ:[x,z]})=>`<g data-reference-number="${number}" data-cell="${cell.join(",")}" transform="translate(${pad+x*unit},${pad+(2-z)*unit})"><circle r="12" fill="#fff" stroke="#000" stroke-width="1.1"/><text x="0" y="0" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-size="21" font-weight="400" fill="#000">${number}</text></g>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" data-reference-layer="${row.layer}" role="img" aria-label="${row.layer}층 위에서 본 원문 예시" viewBox="0 0 ${side} ${side}" width="${side}" height="${side}">${rects.join("")}${lines}${circled}</svg>`;
 }
 function render(images){
  const reference=build();
  return `<section class="source62-cut-reference" data-reference-role="${reference.role}"><div class="source62-cut-reference-solid" data-cut-reference="solid">${images?.solid||""}</div>${reference.layers.map(row=>`<figure class="source62-cut-reference-layer" data-reference-layer="${row.layer}"><figcaption>${row.layer}층 단면 → 위에서 본 모습</figcaption><div class="source62-cut-reference-pair"><div data-cut-reference="section" data-layer="${row.layer}">${images?.sections?.[row.layer]||""}</div><span class="source62-cut-reference-arrow" aria-hidden="true">→</span>${grid(row)}</div></figure>`).join("")}</section>`;
 }
 function slab(row){
  if(![1,2].includes(row?.layer))throw new RangeError("Unsupported printed reference layer");
  const model=build().model,y=row.layer-1;
  return freeze({n:1,dimensions:[2,1,2],points:{},cubes:model.cubes.filter(c=>c[1]===y).map(([x,,z])=>[x,0,z]),cutCells:[],
   planeSection:row.polygon.map(([x,h,z])=>[x,h-y,z]),
   sectionFacets:row.facets.map(f=>f.polygon.map(([x,h,z])=>[x,h-y,z]))});
 }
 return freeze({build,render,grid,slab});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-plane-cut-models.js"));
 else root.HSE_SOURCE_GRADE6_PLANE_CUT_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_PLANE_CUT_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(models){
 "use strict";
 const freeze=v=>{if(v&&typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
 function generate(id,variant,level){
  if(!Number.isSafeInteger(level)||level<0||level>2)throw new RangeError("Unsupported cut difficulty");
  const model=models.solve(id,variant),drawing=id==="6-2-u3-e4-mission-3";
  const requestedLayers=level===0?[model.n]:model.layers.map(l=>l.layer).reverse();
  const cutLayers=model.layers.filter(l=>requestedLayers.includes(l.layer)),cutCount=cutLayers.reduce((s,l)=>s+l.cutCount,0);
  const answer=level===2?[cutCount,model.touchCount]:cutCount;
  const stem=drawing?`쌓기나무 ${model.cubes.length}개로 만든 정육면체를 세 꼭짓점 A, B, C를 지나는 평면으로 자릅니다.`:"그림과 같은 직육면체를 세 꼭짓점 A, B, C를 지나는 평면으로 자릅니다.";
  const bookSource=!drawing&&variant===0&&level===1,interiorRule="쌓기나무의 내부가 잘린 경우만 잘린 것으로 셉니다.";
  let promptText=bookSource?"":stem+" ";
  if(bookSource)promptText+="이와 같은 방법으로 그림에서 A, B, C 세 점을 통과하는 평면으로 잘랐을 때 잘린 쌓기나무는 몇 개입니까?";
  else if(level===0)promptText+=drawing?"맨 위층에서 잘린 쌓기나무의 자리를 위에서 본 모양에 표시하고, 잘린 쌓기나무는 몇 개인지 구하시오.":"맨 위층에서 잘린 쌓기나무는 몇 개인지 구하시오.";
  else promptText+=(drawing?"각 층에서 잘린 쌓기나무의 자리를 위에서 본 모양에 표시하고, 잘린 쌓기나무는 모두 몇 개인지 구하시오.":"잘린 쌓기나무는 모두 몇 개인지 구하시오.");
  if(level===2)promptText+=" 평면이 꼭짓점이나 모서리에 닿기만 하는 쌓기나무의 개수도 구하시오.";
  if(!bookSource)promptText+=` (${interiorRule})`;
  const counts=cutLayers.slice().reverse().map(l=>l.cutCount),sumEquation=`${counts.join("+")}=${cutCount}`;
  const touchCounts=model.layers.slice().reverse().map(l=>l.touchCount),touchEquation=`${touchCounts.join("+")}=${model.touchCount}`;
  const equation=s=>`<span class="math-inline-expression" style="white-space:nowrap;color:#000">${s}</span>`;
  const equations=[sumEquation,...(level===2?[touchEquation]:[])].map(equation);
  return freeze({sourceItemId:id,variant,level,model,learner_stage:"초등 6학년 2학기 · 황소 심화 · 공간과 입체",
   promptText,studentGiven:{promptText,dimensions:model.dimensions,points:model.points,responseLayers:drawing?requestedLayers:[]},
   requestedLayers,responseLayers:drawing?requestedLayers:[],requiresLayerDrawing:drawing,
   answer,answerOrder:level===2?["cut","boundary-touch"]:["cut"],answerUnit:"개",
   answerDrawing:cutLayers.map(l=>({layer:l.layer,cells:l.cutCells})),solutionEquations:equations,
   solutionText:(bookSource?`<p>풀이 기준: ${interiorRule}</p>`:"")+`<p>그림에서 표시한 잘린 쌓기나무를 층별로 세어 더하면 ${equations[0]}개입니다.</p>`+(level===2?`<p>닿기만 한 쌓기나무는 ${equations[1]}개입니다. 이 개수는 잘린 쌓기나무의 개수에 넣지 않습니다.</p>`:""),
   sourceConditionsClarified:true,conditionScope:"positive-volume-cut-only",
   originalSourceReleaseStatus:"locked",sourceExact:false,publisherAnswerVerified:false,humanApproved:false,learnerReleaseVerified:false,
   requestedAnswerUnique:true,requiresOriginalReview:true,
   sourceReferencePanelRequired:!drawing,sourceReferencePanelImplemented:!drawing,
   sourceReferencePromptText:drawing?null:"다음은 쌓기나무 8개로 만든 정육면체를 삼각형을 포함한 평면으로 자를 때, 잘린 쌓기나무의 개수를 나타낸 그림입니다."+(bookSource?"":" 같은 방법으로 아래 물음에 답하시오."),
   structuralFingerprint:`plane-cut:${model.dimensions.join("x")}:A-B-C:${level===0?"top":"all"}`,
   difficultyDesign:{mode:["easy","source","hard"][level],structuralChange:["보이는 맨 위층 한 가지만 셉니다.","각 층을 구분해 전체 개수를 셉니다.","잘린 것과 경계에 닿기만 한 것을 따로 구합니다."][level],empiricallyCalibrated:false}});
 }
 return freeze({generate,sourceItemIds:models.sourceItemIds});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-plane-cut-contracts.js"),require("./source-6-2-plane-cut-reference.js"),()=>require("./source-6-2-plane-cut-assets.js"));
 else root.HSE_SOURCE_GRADE6_PLANE_CUT_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_PLANE_CUT_CONTRACTS,root.HSE_SOURCE_GRADE6_PLANE_CUT_REFERENCE,()=>root.HSE_SOURCE_GRADE6_PLANE_CUT_ASSETS);
})(typeof window!=="undefined"?window:globalThis,function(contracts,reference,assets){
 "use strict";
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 function grid(q,layer,mode){
  if(!["blank","cut","touch"].includes(mode)||!q.requestedLayers.includes(layer))throw new RangeError("Unsupported cut layer diagram");
  const unit=26,pad=8,n=q.model.depth,width=q.model.width*unit+pad*2,height=q.model.depth*unit+pad*2,row=q.model.layers[layer-1];
  const cells=new Set((mode==="touch"?row.touchCells:mode==="cut"?row.cutCells:[]).map(c=>c.join(",")));
  const rects=row.cells.map(([x,z])=>`<rect data-x="${x}" data-z="${z}" data-selected="${cells.has([x,z].join(","))}" x="${pad+x*unit}" y="${pad+(n-1-z)*unit}" width="${unit}" height="${unit}" fill="${cells.has([x,z].join(","))?"#cedfcf":"#fff"}" stroke="#111" stroke-width="1"/>`).join("");
  const traces=mode==="cut"?row.slabTraces.filter(a=>a.length===2).map(a=>`<line data-role="plane-trace" x1="${pad+a[0][0]*unit}" y1="${pad+(n-a[0][1])*unit}" x2="${pad+a[1][0]*unit}" y2="${pad+(n-a[1][1])*unit}" stroke="#000" stroke-width="1.2"/>`).join(""):"";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" data-layer="${layer}" data-phase="${mode}" role="img" aria-label="${layer}층 위에서 본 ${mode==="blank"?"답 격자":"절단 결과"}">${rects}${traces}</svg>`;
 }
 function layerFigures(q,mode){return q.requestedLayers.map(layer=>`<figure><figcaption>${layer}층</figcaption>${grid(q,layer,mode)}${mode==="blank"?"":`<figcaption>${mode==="touch"?q.model.layers[layer-1].touchCount:q.model.layers[layer-1].cutCount}개</figcaption>`}</figure>`).join("");}
 function assetImage(file,label,glyphSize){
  const a=assets()?.image(file);if(!a||a.width!==1600)throw new Error("Verified plane-cut image not available");
  return `<button type="button" class="source62-cut-zoom" data-cut-file="${escape(a.file)}" title="그림 확대" aria-label="${escape(label)} 확대"><img src="./assets/source-6-2-plane-cut/${escape(a.file)}" width="${a.width}" height="${a.height}" alt="${escape(label)}" data-glyph-size="${glyphSize}"></button>`;
 }
 const figs=()=>typeof module==="object"&&module.exports?require("./source-6-2-solid-figures.js"):(typeof window!=="undefined"?window:globalThis).HSE62_SOLID_FIGURES;
 function givenSolid(dims){return figs().cutSolid(dims[0],dims[1],dims[2]);}
 function render(id,variant,level,bank=false){
  const q=contracts.generate(id,variant,level);
  const dimensions=q.model.dimensions.join("x"),refImages=bank?{solid:figs().cutSolid(2,2,2,{letters:false,points:false}),sections:{1:assetImage("reference-layer-1.png","1층을 자른 원문 예시",0),2:assetImage("reference-layer-2.png","2층을 자른 원문 예시",0)}}:null;
  return Object.freeze({...q,prompt:`<div class="source62-cut-given">${q.sourceReferencePanelRequired?`<p>${escape(q.sourceReferencePromptText)}</p>${reference.render(refImages)}`:""}<p>${escape(q.promptText)}</p><div data-cut-solid="given" data-cut-n="${q.model.n}">${bank?givenSolid(q.model.dimensions):""}</div>${q.responseLayers.length?`<div class="source62-cut-layers source62-cut-response">${layerFigures(q,"blank")}</div>`:""}</div>`,
   answer:Array.isArray(q.answer)?q.answer.map((n,i)=>`(${i+1}) ${n}개`).join("; "):`${q.answer}개`,
   answerVisual:`<div class="source62-cut-answer"><div data-cut-solid="answer" data-cut-n="${q.model.n}">${bank?assetImage(`${dimensions}-${level===0?"cut-top":"cut-all"}.png`,"잘린 쌓기나무",72):""}</div><div class="source62-cut-layers">${layerFigures(q,"cut")}</div>${level===2?`<p>닿기만 한 쌓기나무</p><div class="source62-cut-layers">${layerFigures(q,"touch")}</div>`:""}</div>`,
   solution:q.solutionText,answerKeyVisual:true});
 }
 return Object.freeze({render,renderBank:(id,variant,level)=>render(id,variant,level,true),grid,sourceItemIds:contracts.sourceItemIds});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api = window.HSE_GENERATORS;
  const presentation = window.HSE_SOURCE_GRADE6_PLANE_CUT_PRESENTATION;
  const assets = window.HSE_SOURCE_GRADE6_PLANE_CUT_ASSETS;
  if (!api || !presentation || typeof presentation.renderBank !== "function" || !assets || typeof assets.image !== "function" ||
    typeof api.generatorKey !== "function" || typeof api.generate !== "function" || !Array.isArray(api.names)) {
    throw new Error("Plane-cut bank presentation, static assets and generators must load first");
  }
  const id = "6-2-u3-e4-exploration", key = "sourceGrade6SecondSpaceE4PrismCut";
  const keys = Object.freeze({ [id]: key });
  const previousKey = api.generatorKey, previousGenerate = api.generate;
  const owned = type => type?.sourceItemId === id || type?.generatorKey === key;
  const matches = type => type !== null && typeof type === "object" && !Array.isArray(type) &&
    Object.hasOwn(type, "sourceItemId") && Object.hasOwn(type, "generatorKey") && type.sourceItemId === id && type.generatorKey === key;
  api.generatorKey = function(type) {
    return matches(type) ? type.reviewLocked ? "" : key : owned(type) ? "" : previousKey.apply(this, arguments);
  };
  api.generate = function(type, rank, offset, seed, variant) {
    if (!matches(type)) return owned(type) ? null : previousGenerate.apply(this, arguments);
    if (type.reviewLocked) return null;
    if (offset === undefined) offset = 0;
    if (variant === undefined) variant = 0;
    if (![-1, 0, 1].includes(offset) || !Number.isSafeInteger(variant) || variant < 0) {
      throw new RangeError("Unsupported plane-cut difficulty or variant");
    }
    const pool = variant % 3, level = offset + 1, q = presentation.renderBank(id, pool, level);
    if (!q || q.sourceItemId !== id || q.variant !== pool || q.level !== level || q.requestedAnswerUnique !== true ||
      q.sourceConditionsClarified !== true || q.sourceReferencePanelRequired !== true || q.sourceReferencePanelImplemented !== true ||
      q.originalSourceReleaseStatus !== "locked" || q.sourceExact !== false || q.publisherAnswerVerified !== false ||
      q.learnerReleaseVerified !== false || q.humanApproved !== false || typeof q.structuralFingerprint !== "string" || !q.structuralFingerprint.trim()) return null;
    return { ...q, generator: key, levelRank: rank, generationMode: "fixed-verified-pool",
      verifiedVariantCount: 3, verifiedVariantTarget: 3, verifiedPoolIndex: pool, verifiedVariantId: `${id}:v${pool}`,
      difficultyLevel: level, difficultyRank: level, difficultyOffset: offset, sourceDifficultyRank: 1,
      answerPageLayout: "two-column", variantProvenance: pool === 0 && level === 1 ? "source-conditions-clarified" : "source-conditions-clarified-variant",
      sourceConditionProvenance: "explicit-learner-given-conditions", registrationOnly: true, officialAnswerVerified: false };
  };
  if (!api.names.includes(key)) api.names.push(key);
  window.HSE_SOURCE_GRADE6_PLANE_CUT_QUESTIONS = Object.freeze({ keys, registrationOnly: true, learnerReleaseVerified: false });
  if (typeof document !== "undefined" && !window.HSE_SOURCE_GRADE6_PLANE_CUT_ZOOM_BOUND) {
    window.HSE_SOURCE_GRADE6_PLANE_CUT_ZOOM_BOUND = true;
    let dialog, viewport, opener, revision = 0;
    document.addEventListener("click", async event => {
      const button = event.target?.closest?.(".source62-cut-zoom");
      if (!button) return;
      event.preventDefault();
      const current = ++revision, file = button.dataset.cutFile;
      let asset;
      try { asset = assets.image(file); if (asset.file !== file) return; } catch { if (dialog) { dialog.setAttribute("aria-busy", "false"); if (dialog.open) dialog.close(); } return; }
      if (!dialog) {
        dialog = document.createElement("dialog"); dialog.className = "source62-m3-figure-dialog source62-cut-figure-dialog";
        dialog.setAttribute("aria-label", "\uADF8\uB9BC \uD655\uB300");
        const close = document.createElement("button"); close.type = "button"; close.className = "source62-m3-figure-close";
        close.textContent = "\u00d7"; close.title = "\uB2EB\uAE30"; close.setAttribute("aria-label", close.title);
        close.addEventListener("click", () => dialog.close());
        viewport = document.createElement("div"); viewport.className = "source62-m3-figure-viewport"; viewport.tabIndex = 0;
        dialog.append(close, viewport); document.body.append(dialog);
        dialog.addEventListener("cancel", () => { revision++; });
        dialog.addEventListener("close", () => { revision++; dialog.setAttribute("aria-busy", "false"); if (opener?.isConnected) opener.focus(); });
        dialog.addEventListener("keydown", e => e.stopPropagation());
      }
      const image = document.createElement("img"); image.width = asset.width; image.height = asset.height;
      image.alt = button.querySelector("img")?.alt || "\uD655\uB300\uD55C \uC313\uAE30\uB098\uBB34 \uADF8\uB9BC";
      image.src = `./assets/source-6-2-plane-cut/${asset.file}`; dialog.setAttribute("aria-busy", "true");
      try {
        await image.decode();
        if (current !== revision) return;
        if (!button.isConnected || !dialog.isConnected) { dialog.setAttribute("aria-busy", "false"); if (dialog.open) dialog.close(); return; }
        viewport.replaceChildren(image); opener = button; dialog.setAttribute("aria-busy", "false");
        if (!dialog.open) dialog.showModal(); dialog.querySelector("button").focus();
      } catch { if (current === revision) { dialog.setAttribute("aria-busy", "false"); if (dialog.open) dialog.close(); } }
    });
  }
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./source-6-2-plane-cut-models.js"));
  else root.HSE_SOURCE_GRADE6_MIDPOINT_CUT_MODELS = factory(root.HSE_SOURCE_GRADE6_PLANE_CUT_MODELS);
})(typeof window !== "undefined" ? window : globalThis, function(geometry) {
  "use strict";
  if (!geometry || !["planeFromPoints", "cubeClass", "sectionPolygon"].every(name => typeof geometry[name] === "function")) {
    throw new Error("Plane-cut geometry helpers must load first");
  }
  const sourceItemId = "6-2-u3-e4-example-1", sourceItemIds = [sourceItemId], pool = [3, 2, 4];
  const freeze = value => { if (value && typeof value === "object" && !Object.isFrozen(value)) { Object.values(value).forEach(freeze); Object.freeze(value); } return value; };
  function build(n) {
    if (!pool.includes(n)) throw new RangeError("Unverified midpoint cube size");
    const points = { A: [0, n, n / 2], B: [0, n / 2, 0], C: [n / 2, 0, 0],
      D: [n, 0, n / 2], E: [n, n / 2, n], F: [n / 2, n, n] };
    const plane = geometry.planeFromPoints([points.A, points.B, points.C].map(p => p.map(v => v * 2)));
    for (const p of Object.values(points)) {
      if (plane.normal.reduce((sum, coefficient, axis) => sum + coefficient * p[axis] * 2, 0) !== plane.constant) {
        throw new Error("Six midpoint vertices must be coplanar");
      }
    }
    const cubes = [], cutCells = [], touchCells = [], layers = [];
    const traceAt = height => geometry.sectionPolygon([0, height, 0], [n, height, n], plane).map(([x, , z]) => [x, z]);
    for (let y = 0; y < n; y++) {
      const cells = [], cuts = [], touches = [];
      for (let x = 0; x < n; x++) for (let z = 0; z < n; z++) {
        const cell = [x, y, z], kind = geometry.cubeClass(cell, plane);
        cubes.push(cell); cells.push([x, z]);
        if (kind.cut) { cutCells.push(cell); cuts.push([x, z]); }
        if (kind.touch) { touchCells.push(cell); touches.push([x, z]); }
      }
      layers.push({ layer: y + 1, cells, cutCells: cuts, touchCells: touches, cutCount: cuts.length,
        touchCount: touches.length, slabTraces: [traceAt(y), traceAt(y + 1)] });
    }
    // All six source edges are explicit, including the three hidden dashed edges.
    const cycle = ["A", "B", "C", "D", "E", "F"];
    const sectionEdges = cycle.map((from, index) => {
      const to = cycle[(index + 1) % cycle.length];
      return { from, to, a: points[from], b: points[to], style: index % 2 === 0 ? "dashed" : "solid" };
    });
    return freeze({ n, width: n, height: n, depth: n, dimensions: [n, n, n], points, plane, cubes, layers,
      cutCells, touchCells, cutCount: cutCells.length, touchCount: touchCells.length,
      planeSection: geometry.sectionPolygon([0, 0, 0], [n, n, n], plane), sectionEdges,
      directions: { x: "right", y: "up", z: "back" }, boundaryContactIsCut: false,
      answerUniqueScope: "six-source-edge-midpoints-and-interior-cut-definition",
      originalSourceReleaseStatus: "locked", sourceExact: false, publisherAnswerVerified: false,
      humanApproved: false, learnerReleaseVerified: false, empiricallyCalibrated: false });
  }
  function solve(id, variant) {
    if (id !== sourceItemId || !Number.isSafeInteger(variant) || variant < 0 || variant >= pool.length) {
      throw new RangeError("Unsupported midpoint source or variant");
    }
    return freeze({ ...build(pool[variant]), sourceItemId: id, variant,
      sourceRef: { pdfPage: 36, printedPage: 38, example: "4-1" } });
  }
  return freeze({ build, solve, sourceItemId, sourceItemIds, pool, pools: { [sourceItemId]: pool } });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory();else root.HSE_SOURCE_GRADE6_MIDPOINT_CUT_ASSETS=factory();})(typeof window!=="undefined"?window:globalThis,function(){"use strict";const assets=[{"file":"n3-given.png","width":1600,"height":1600,"sha256":"e5053da061da7a691a7c9d92a6cf4a1c90b4becd7e78c50b0cd53e082d3e35c6","dimensions":[3,3,3],"kind":"given","glyphSize":72},{"file":"n3-cut-top.png","width":1600,"height":1600,"sha256":"b1673f8a83b450f7ad912c494514392fbb85974572024eda2507eed350a6a405","dimensions":[3,3,3],"kind":"cut-top","glyphSize":72},{"file":"n3-cut-all.png","width":1600,"height":1600,"sha256":"da8b6b0e85ff40e1e79e9f071cffca32a7601ae69541abe08dae5a250751e50b","dimensions":[3,3,3],"kind":"cut-all","glyphSize":72},{"file":"n2-given.png","width":1600,"height":1600,"sha256":"eb63080b0f939281bf7002e1a50775f1a1d6428ff28935b80470d95f01ddc008","dimensions":[2,2,2],"kind":"given","glyphSize":72},{"file":"n2-cut-top.png","width":1600,"height":1600,"sha256":"070b4111374823315608b4c73bc5248b16e8538521576d21c217c9138faa98b6","dimensions":[2,2,2],"kind":"cut-top","glyphSize":72},{"file":"n2-cut-all.png","width":1600,"height":1600,"sha256":"d7e6e43f9d45ede52be609bef803f0dcd5f561ae96b6e1564b7eb0382ffd4c43","dimensions":[2,2,2],"kind":"cut-all","glyphSize":72},{"file":"n4-given.png","width":1600,"height":1600,"sha256":"e885dbc89d578517298f943e65f6047b049d75870c5a1401f7e685e441c5bd21","dimensions":[4,4,4],"kind":"given","glyphSize":72},{"file":"n4-cut-top.png","width":1600,"height":1600,"sha256":"38287abf41a51a623680e613f132d6e3c66fe6010761f7f5accb306c79de3ae1","dimensions":[4,4,4],"kind":"cut-top","glyphSize":72},{"file":"n4-cut-all.png","width":1600,"height":1600,"sha256":"9883e388b3a9738d88d3f4172ed4b29e4ade69773a4fa28559923b3b5e3aaad7","dimensions":[4,4,4],"kind":"cut-all","glyphSize":72}];const byFile=new Map(assets.map(a=>[a.file,Object.freeze({...a,dimensions:Object.freeze(a.dimensions)})]));return Object.freeze({image(file){if(!byFile.has(file))throw new RangeError("Unverified midpoint-cut asset");return byFile.get(file);},files:Object.freeze(assets.map(a=>a.file))});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./source-6-2-midpoint-cut-models.js"));
  else root.HSE_SOURCE_GRADE6_MIDPOINT_CUT_CONTRACTS = factory(root.HSE_SOURCE_GRADE6_MIDPOINT_CUT_MODELS);
})(typeof window !== "undefined" ? window : globalThis, function(models) {
  "use strict";
  if (!models || typeof models.solve !== "function") throw new Error("Midpoint-cut models must load first");
  const freeze = value => { if (value && typeof value === "object" && !Object.isFrozen(value)) { Object.values(value).forEach(freeze); Object.freeze(value); } return value; };
  const learner_stage = "\uCD08\uB4F1 6\uD559\uB144 2\uD559\uAE30 \u00B7 \uD669\uC18C \uC2EC\uD654 \u00B7 \uACF5\uAC04\uACFC \uC785\uCCB4";
  function generate(id, variant, level) {
    if (!Number.isSafeInteger(level) || level < 0 || level > 2) throw new RangeError("Unsupported midpoint difficulty");
    const model = models.solve(id, variant);
    const requestedLayers = level === 0 ? [model.n] : model.layers.map(layer => layer.layer).reverse();
    const selected = model.layers.filter(layer => requestedLayers.includes(layer.layer));
    const cutCount = selected.reduce((sum, layer) => sum + layer.cutCount, 0);
    const answer = level === 2 ? [cutCount, model.touchCount] : cutCount;
    const bookSource = variant === 0 && level === 1, interiorRule = "\uC313\uAE30\uB098\uBB34\uC758 \uB0B4\uBD80\uAC00 \uC798\uB9B0 \uACBD\uC6B0\uB9CC \uC798\uB9B0 \uAC83\uC73C\uB85C \uC149\uB2C8\uB2E4.";
    let promptText = bookSource ? "\uC313\uAE30\uB098\uBB34 27\uAC1C\uB97C \uBD99\uC5EC\uC11C 3\u00D73\u00D73\uC758 \uC815\uC721\uBA74\uCCB4\uB97C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC5EC\uC12F \uAC1C\uC758 \uBAA8\uC11C\uB9AC\uC758 \uC911\uC810 \uC989 \uADF8\uB9BC\uC758 A, B, C, D, E, F\uB97C \uC9C0\uB098\uB294 \uD3C9\uBA74\uC73C\uB85C \uC815\uC721\uBA74\uCCB4\uB97C \uC790\uB97C \uB54C, \uC798\uB824\uC9C4 \uC313\uAE30\uB098\uBB34\uB294 \uBAA8\uB450 \uBA87 \uAC1C\uC785\uB2C8\uAE4C?" : `\uC313\uAE30\uB098\uBB34 ${model.cubes.length}\uAC1C\uB85C \uB9CC\uB4E0 \uC815\uC721\uBA74\uCCB4\uB97C \uADF8\uB9BC\uC758 \uC5EC\uC12F \uBAA8\uC11C\uB9AC\uC758 \uC911\uC810 A, B, C, D, E, F\uB97C \uC9C0\uB098\uB294 \uD3C9\uBA74\uC73C\uB85C \uC790\uB985\uB2C8\uB2E4. `;
    if (!bookSource) promptText += level === 0 ? "\uB9E8 \uC704\uCE35\uC5D0\uC11C \uC798\uB9B0 \uC313\uAE30\uB098\uBB34\uB294 \uBA87 \uAC1C\uC778\uC9C0 \uAD6C\uD558\uC2DC\uC624." : "\uC798\uB9B0 \uC313\uAE30\uB098\uBB34\uB294 \uBAA8\uB450 \uBA87 \uAC1C\uC778\uC9C0 \uAD6C\uD558\uC2DC\uC624.";
    if (level === 2) promptText += " \uD3C9\uBA74\uC774 \uAF2D\uC9D3\uC810\uC774\uB098 \uBAA8\uC11C\uB9AC\uC5D0 \uB2FF\uAE30\uB9CC \uD558\uB294 \uC313\uAE30\uB098\uBB34\uC758 \uAC1C\uC218\uB3C4 \uAD6C\uD558\uC2DC\uC624.";
    if (!bookSource) promptText += ` (${interiorRule})`;
    const cutEquation = `${selected.slice().reverse().map(layer => layer.cutCount).join("+")}=${cutCount}`;
    const touchEquation = `${model.layers.slice().reverse().map(layer => layer.touchCount).join("+")}=${model.touchCount}`;
    const span = expression => `<span class="math-inline-expression" style="white-space:nowrap;color:#000">${expression}</span>`;
    const solutionEquations = [cutEquation, ...(level === 2 ? [touchEquation] : [])].map(span);
    const solutionText = (bookSource ? `<p>\uD480\uC774 \uAE30\uC900: ${interiorRule}</p>` : "") + `<p>\uAC01 \uCE35\uC5D0\uC11C \uB0B4\uBD80\uAC00 \uC798\uB9B0 \uC313\uAE30\uB098\uBB34\uB97C \uC138\uBA74 ${solutionEquations[0]}\uAC1C\uC785\uB2C8\uB2E4.</p>` +
      (level === 2 ? `<p>\uB2FF\uAE30\uB9CC \uD55C \uC313\uAE30\uB098\uBB34\uB294 ${solutionEquations[1]}\uAC1C\uC774\uBA70, \uC798\uB9B0 \uAC1C\uC218\uC5D0 \uD3EC\uD568\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.</p>` : "");
    return freeze({ sourceItemId: id, variant, level, model, learner_stage, promptText,
      studentGiven: { promptText, dimensions: model.dimensions, points: model.points, sectionEdges: model.sectionEdges, responseLayers: [] },
      requestedLayers, responseLayers: [], requiresLayerDrawing: false, answer,
      answerOrder: level === 2 ? ["cut", "boundary-touch"] : ["cut"], answerUnit: "\uAC1C",
      answerDrawing: selected.map(layer => ({ layer: layer.layer, cells: layer.cutCells })), solutionEquations, solutionText,
      sourceConditionsClarified: true, conditionScope: "positive-volume-cut-only", requestedAnswerUnique: true, requiresOriginalReview: true,
      originalSourceReleaseStatus: "locked", sourceExact: false, publisherAnswerVerified: false, officialAnswerVerified: false,
      handwrittenAnswerVerified: false, humanApproved: false, learnerReleaseVerified: false, empiricallyCalibrated: false,
      structuralFingerprint: `midpoint-cut:${model.dimensions.join("x")}:A-B-C-D-E-F:${level === 0 ? "top" : "all"}`,
      difficultyDesign: { mode: ["easy", "source", "hard"][level], sourceReferenceLevel: 1, sourceReferenceSize: 3,
        problemView: "full-cube-with-six-midpoints", empiricallyCalibrated: false,
        structuralChange: ["\uB9E8 \uC704\uCE35\uC758 \uC798\uB9B0 \uAC1C\uC218\uB9CC \uC149\uB2C8\uB2E4.",
          "\uAC01 \uCE35\uC744 \uAD6C\uBD84\uD558\uC5EC \uC798\uB9B0 \uAC1C\uC218\uB97C \uBAA8\uB450 \uC149\uB2C8\uB2E4.",
          "\uB0B4\uBD80\uAC00 \uC798\uB9B0 \uAC83\uACFC \uB2FF\uAE30\uB9CC \uD55C \uAC83\uC744 \uB530\uB85C \uAD6C\uD569\uB2C8\uB2E4."][level] } });
  }
  return freeze({ generate, sourceItemId: models.sourceItemId, sourceItemIds: models.sourceItemIds, pool: models.pool });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-midpoint-cut-contracts.js"),require("./source-6-2-plane-cut-presentation.js"),()=>require("./source-6-2-midpoint-cut-assets.js"));
 else root.HSE_SOURCE_GRADE6_MIDPOINT_CUT_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_MIDPOINT_CUT_CONTRACTS,root.HSE_SOURCE_GRADE6_PLANE_CUT_PRESENTATION,()=>root.HSE_SOURCE_GRADE6_MIDPOINT_CUT_ASSETS);
})(typeof window!=="undefined"?window:globalThis,function(contracts,plane,assets){
 "use strict";
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 function layers(q,mode){return q.requestedLayers.map(layer=>`<figure><figcaption>${layer}층</figcaption>${plane.grid(q,layer,mode)}<figcaption>${mode==="touch"?q.model.layers[layer-1].touchCount:q.model.layers[layer-1].cutCount}개</figcaption></figure>`).join("");}
 function image(file,label){
  const asset=assets()?.image(file);if(!asset||asset.width!==1600||asset.glyphSize!==72)throw new Error("Verified midpoint-cut image not available");
  return `<button type="button" class="source62-midpoint-cut-zoom" data-midpoint-cut-file="${escape(asset.file)}" title="그림 확대" aria-label="${escape(label)} 확대"><img src="./assets/source-6-2-midpoint-cut/${escape(asset.file)}" width="${asset.width}" height="${asset.height}" alt="${escape(label)}" data-glyph-size="72"></button>`;
 }
 function render(id,variant,level,bank=false){
  const q=contracts.generate(id,variant,level);
  return Object.freeze({...q,prompt:`<div class="source62-midpoint-given"><p>${escape(q.promptText)}</p><div data-midpoint-solid="given">${bank?image(`n${q.model.n}-given.png`,"여섯 모서리의 중점을 지나는 절단 평면"):""}</div></div>`,
   answer:Array.isArray(q.answer)?q.answer.map((n,i)=>`(${i+1}) ${n}개`).join("; "):`${q.answer}개`,
   answerVisual:`<div class="source62-midpoint-answer"><div data-midpoint-solid="answer">${bank?image(`n${q.model.n}-${level===0?"cut-top":"cut-all"}.png`,"잘린 쌓기나무"):""}</div><div class="source62-cut-layers">${layers(q,"cut")}</div>${level===2?`<p>닿기만 한 쌓기나무</p><div class="source62-cut-layers">${layers(q,"touch")}</div>`:""}</div>`,
   solution:q.solutionText,answerKeyVisual:true});
 }
 return Object.freeze({render,renderBank:(id,variant,level)=>render(id,variant,level,true),sourceItemIds:contracts.sourceItemIds});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api = window.HSE_GENERATORS;
  const models = window.HSE_SOURCE_GRADE6_MIDPOINT_CUT_MODELS;
  const presentation = window.HSE_SOURCE_GRADE6_MIDPOINT_CUT_PRESENTATION;
  const assets = window.HSE_SOURCE_GRADE6_MIDPOINT_CUT_ASSETS;
  if (!api || !models || !Array.isArray(models.pool) || models.pool.length !== 3 ||
    !presentation || typeof presentation.renderBank !== "function" || !assets || typeof assets.image !== "function" ||
    typeof api.generatorKey !== "function" || typeof api.generate !== "function" || !Array.isArray(api.names)) {
    throw new Error("Midpoint-cut models, bank presentation, static assets and generators must load first");
  }
  const id = "6-2-u3-e4-example-1", key = "sourceGrade6SecondSpaceE4MidpointCut";
  const keys = Object.freeze({ [id]: key }), pool = Object.freeze([...models.pool]);
  const previousKey = api.generatorKey, previousGenerate = api.generate;
  const owned = type => type?.sourceItemId === id || type?.generatorKey === key;
  const matches = type => type !== null && typeof type === "object" && !Array.isArray(type) &&
    Object.hasOwn(type, "sourceItemId") && Object.hasOwn(type, "generatorKey") && type.sourceItemId === id && type.generatorKey === key;
  api.generatorKey = function(type) {
    return matches(type) ? type.reviewLocked ? "" : key : owned(type) ? "" : previousKey.apply(this, arguments);
  };
  api.generate = function(type, rank, offset, seed, variant) {
    if (!matches(type)) return owned(type) ? null : previousGenerate.apply(this, arguments);
    if (type.reviewLocked) return null;
    if (offset === undefined) offset = 0;
    if (variant === undefined) variant = 0;
    if ((rank !== undefined && !Number.isFinite(rank)) || ![-1, 0, 1].includes(offset) ||
      !Number.isSafeInteger(variant) || variant < 0) throw new RangeError("Unsupported midpoint-cut rank, difficulty or variant");
    const index = variant % pool.length, level = offset + 1, q = presentation.renderBank(id, index, level);
    if (!q || q.sourceItemId !== id || q.variant !== index || q.level !== level || q.model?.n !== pool[index] ||
      q.requestedAnswerUnique !== true || q.sourceConditionsClarified !== true || q.requiresOriginalReview !== true ||
      q.originalSourceReleaseStatus !== "locked" || q.sourceExact !== false || q.publisherAnswerVerified !== false ||
      q.humanApproved !== false || q.learnerReleaseVerified !== false || q.empiricallyCalibrated !== false ||
      q.requiresLayerDrawing !== false || !Array.isArray(q.responseLayers) || q.responseLayers.length !== 0 ||
      typeof q.structuralFingerprint !== "string" || !q.structuralFingerprint.trim()) return null;
    const context = (html, role) => `<div data-midpoint-cut-context="${role}" data-source-item-id="${id}" data-variant="${index}" data-level="${level}">${html}</div>`;
    return { ...q, prompt: context(q.prompt, "problem"), answerVisual: context(q.answerVisual, "teacher"),
      generator: key, levelRank: rank, generationMode: "fixed-verified-pool",
      verifiedVariantCount: pool.length, verifiedVariantTarget: pool.length, verifiedPoolIndex: index,
      verifiedVariantId: `${id}:v${index}`, difficultyLevel: level, difficultyRank: level, difficultyOffset: offset,
      sourceDifficultyRank: 1, answerPageLayout: "two-column", registrationOnly: true, officialAnswerVerified: false,
      variantProvenance: index === 0 && level === 1 ? "source-conditions-clarified" : "source-conditions-clarified-variant",
      sourceConditionProvenance: "explicit-learner-given-conditions" };
  };
  if (!api.names.includes(key)) api.names.push(key);
  window.HSE_SOURCE_GRADE6_MIDPOINT_CUT_QUESTIONS = Object.freeze({ keys, pool, registrationOnly: true, learnerReleaseVerified: false });

  function zoomAsset(button) {
    const context = button.closest("[data-midpoint-cut-context]"), data = context?.dataset;
    if (!data) throw new RangeError("Missing midpoint zoom context");
    const source = data.sourceItemId;
    if (source !== id || !/^[0-2]$/.test(data.variant || "") || !/^[0-2]$/.test(data.level || "")) throw new RangeError("Invalid midpoint zoom source or difficulty");
    const variant = Number(data.variant), level = Number(data.level), role = data.midpointCutContext;
    const host = button.closest(".source62-midpoint-given,.source62-midpoint-answer");
    if (!host || host.matches(".source62-midpoint-given") === host.matches(".source62-midpoint-answer")) throw new RangeError("Invalid midpoint zoom host");
    if (role !== (host.matches(".source62-midpoint-given") ? "problem" : "teacher")) throw new RangeError("Invalid midpoint zoom phase context");
    const expectedPhase = role === "problem" ? "given" : level === 0 ? "cut-top" : "cut-all";
    const file = `n${pool[variant]}-${expectedPhase}.png`;
    if (button.dataset.midpointCutFile !== file || (button.dataset.phase !== undefined && button.dataset.phase !== expectedPhase) ||
      (button.dataset.sourceItemId !== undefined && button.dataset.sourceItemId !== source) ||
      (button.dataset.variant !== undefined && button.dataset.variant !== data.variant) ||
      (button.dataset.level !== undefined && button.dataset.level !== data.level)) throw new RangeError("Invalid midpoint zoom phase or variant");
    const asset = assets.image(file), dims = asset?.dims || asset?.dimensions;
    if (!asset || asset.file !== file || asset.kind !== expectedPhase || !Array.isArray(dims) || dims.length !== 3 ||
      !dims.every(n => n === pool[variant]) || !Number.isSafeInteger(asset.width) || asset.width <= 0 ||
      !Number.isSafeInteger(asset.height) || asset.height <= 0 || !Number.isFinite(asset.glyphSize) || asset.glyphSize <= 0) {
      throw new RangeError("Invalid midpoint zoom asset metadata");
    }
    return { asset, revisionKey: `${source}:${variant}:${level}:${expectedPhase}:${file}` };
  }
  if (typeof document !== "undefined" && !window.HSE_SOURCE_GRADE6_MIDPOINT_CUT_ZOOM_BOUND) {
    window.HSE_SOURCE_GRADE6_MIDPOINT_CUT_ZOOM_BOUND = true;
    let dialog, viewport, opener, revision = 0;
    const dismiss = () => { if (dialog) { dialog.setAttribute("aria-busy", "false"); if (dialog.open) dialog.close(); } };
    document.addEventListener("click", async event => {
      const button = event.target?.closest?.(".source62-midpoint-cut-zoom");
      if (!button) return;
      event.preventDefault();
      const current = ++revision;
      let request;
      try { request = zoomAsset(button); } catch { dismiss(); return; }
      if (!dialog) {
        dialog = document.createElement("dialog"); dialog.className = "source62-midpoint-cut-figure-dialog";
        dialog.setAttribute("aria-label", "\uADF8\uB9BC \uD655\uB300");
        const close = document.createElement("button"); close.type = "button"; close.className = "source62-midpoint-cut-figure-close";
        close.textContent = "\u00d7"; close.title = "\uB2EB\uAE30"; close.setAttribute("aria-label", close.title);
        close.addEventListener("click", () => dialog.close());
        viewport = document.createElement("div"); viewport.className = "source62-midpoint-cut-figure-viewport"; viewport.tabIndex = 0;
        dialog.append(close, viewport); document.body.append(dialog);
        dialog.addEventListener("cancel", () => { revision++; });
        dialog.addEventListener("close", () => { revision++; dialog.setAttribute("aria-busy", "false"); if (opener?.isConnected) opener.focus(); });
        dialog.addEventListener("keydown", e => e.stopPropagation());
      }
      const image = document.createElement("img"), asset = request.asset;
      image.width = asset.width; image.height = asset.height;
      image.alt = button.querySelector("img")?.alt || "\uD655\uB300\uD55C \uC313\uAE30\uB098\uBB34 \uADF8\uB9BC";
      image.src = `./assets/source-6-2-midpoint-cut/${asset.file}`; dialog.setAttribute("aria-busy", "true");
      try {
        await image.decode();
        if (current !== revision) return;
        if (!button.isConnected || !dialog.isConnected || zoomAsset(button).revisionKey !== request.revisionKey ||
          image.naturalWidth !== asset.width || image.naturalHeight !== asset.height) { dismiss(); return; }
        viewport.replaceChildren(image); opener = button; dialog.setAttribute("aria-busy", "false");
        if (!dialog.open) dialog.showModal(); dialog.querySelector("button").focus();
      } catch { if (current === revision) dismiss(); }
    });
  }
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./source-6-2-plane-cut-models.js"));
  else root.HSE_SOURCE_GRADE6_FOUR_VERTEX_CUT_MODELS = factory(root.HSE_SOURCE_GRADE6_PLANE_CUT_MODELS);
})(typeof window !== "undefined" ? window : globalThis, function(geometry) {
  "use strict";
  if (!geometry || !["planeFromPoints", "cubeClass", "sectionPolygon"].every(name => typeof geometry[name] === "function")) {
    throw new Error("Plane-cut geometry helpers must load first");
  }
  const sourceItemId = "6-2-u3-e4-example-2", sourceItemIds = [sourceItemId], pool = [4, 3, 5];
  const cycle = ["\uAC00", "\uB098", "\uB77C", "\uB2E4"];
  const freeze = value => { if (value && typeof value === "object" && !Object.isFrozen(value)) { Object.values(value).forEach(freeze); Object.freeze(value); } return value; };
  function build(n) {
    if (!pool.includes(n)) throw new RangeError("Unverified four-vertex cube size");
    const points = { "\uAC00": [0, n, n - 1], "\uB098": [n, n, n - 1], "\uB2E4": [0, 0, 0], "\uB77C": [n, 0, 0] };
    const plane = geometry.planeFromPoints([points[cycle[0]], points[cycle[1]], points[cycle[3]]].map(p => p.map(v => v * 2)));
    for (const point of Object.values(points)) {
      if (plane.normal.reduce((sum, coefficient, axis) => sum + coefficient * point[axis] * 2, 0) !== plane.constant) {
        throw new Error("Four source vertices must be coplanar");
      }
    }
    const cubes = [], cutCells = [], touchCells = [], layers = [];
    // Fixed-y sections also work when the x coefficient of the new plane is zero.
    const traceAt = height => geometry.sectionPolygon([0, height, 0], [n, height, n], plane).map(([x, , z]) => [x, z]);
    for (let y = 0; y < n; y++) {
      const cells = [], cuts = [], touches = [];
      for (let x = 0; x < n; x++) for (let z = 0; z < n; z++) {
        const cell = [x, y, z], kind = geometry.cubeClass(cell, plane);
        cubes.push(cell); cells.push([x, z]);
        if (kind.cut) { cutCells.push(cell); cuts.push([x, z]); }
        if (kind.touch) { touchCells.push(cell); touches.push([x, z]); }
      }
      layers.push({ layer: y + 1, cells, cells2D: cells, cutCells: cuts, touchCells: touches,
        cutCount: cuts.length, touchCount: touches.length, slabTraces: [traceAt(y), traceAt(y + 1)] });
    }
    const sectionEdges = cycle.map((from, index) => {
      const to = cycle[(index + 1) % cycle.length];
      return { from, to, a: points[from], b: points[to], style: "dashed" };
    });
    return freeze({ n, width: n, height: n, depth: n, dimensions: [n, n, n], points, plane, cubes, layers,
      cutCells, touchCells, cutCells3D: cutCells, touchCells3D: touchCells, cutCount: cutCells.length, touchCount: touchCells.length,
      planeSection: geometry.sectionPolygon([0, 0, 0], [n, n, n], plane), sectionEdges,
      directions: { x: "right", y: "up", z: "back" }, boundaryContactIsCut: false,
      answerUniqueScope: "four-specified-grid-vertices-and-interior-cut-definition",
      sourceReferenceSize: 4, sourceGeometryMatches: n === 4, variantDesignStatus: "authored-candidate-pending-adoption",
      originalSourceReleaseStatus: "locked", sourceExact: false, publisherAnswerVerified: false,
      humanApproved: false, learnerReleaseVerified: false, empiricallyCalibrated: false });
  }
  function solve(id, variant) {
    if (id !== sourceItemId || !Number.isSafeInteger(variant) || variant < 0 || variant >= pool.length) {
      throw new RangeError("Unsupported four-vertex source or variant");
    }
    return freeze({ ...build(pool[variant]), sourceItemId: id, variant, sourceRef: { pdfPage: 36, printedPage: 38, example: "4-2" } });
  }
  return freeze({ build, solve, sourceItemId, sourceItemIds, pool, pools: { [sourceItemId]: pool } });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory();else root.HSE_SOURCE_GRADE6_FOUR_VERTEX_CUT_ASSETS=factory();})(typeof window!=="undefined"?window:globalThis,function(){"use strict";const assets=[{"file":"n4-given.png","width":1600,"height":1600,"sha256":"cd00a1cea1919bfe7de979b699765d4f2520558673faf2cd478c1d7198a06da4","dimensions":[4,4,4],"kind":"given","glyphSize":72},{"file":"n4-cut-top.png","width":1600,"height":1600,"sha256":"d32465be2bfd0675a2d9bd125023eb45873653d36397cf1bf221e1126ec1d365","dimensions":[4,4,4],"kind":"cut-top","glyphSize":72},{"file":"n4-cut-all.png","width":1600,"height":1600,"sha256":"8d1085597b05b3fa6d4d762b7b8609bdc28c83beb940efd0a95ae4f464c9848c","dimensions":[4,4,4],"kind":"cut-all","glyphSize":72},{"file":"n3-given.png","width":1600,"height":1600,"sha256":"437466259442179bc637e7f75962ebd649dc95d4e538f07f733f55a54144edc2","dimensions":[3,3,3],"kind":"given","glyphSize":72},{"file":"n3-cut-top.png","width":1600,"height":1600,"sha256":"8d5fa4fccde98fcfe76d32bbdb5f48b046450ce483590398469ed4ae1f57ed6a","dimensions":[3,3,3],"kind":"cut-top","glyphSize":72},{"file":"n3-cut-all.png","width":1600,"height":1600,"sha256":"10226853521ed68b6ebfb3685ff4a6d59d85e9538fd8253cde5eb74fd6dee11e","dimensions":[3,3,3],"kind":"cut-all","glyphSize":72},{"file":"n5-given.png","width":1600,"height":1600,"sha256":"33f8ad81175538e994c1e46ecc9a2c8b43db80403d50cb9fc765085c3b617ec7","dimensions":[5,5,5],"kind":"given","glyphSize":72},{"file":"n5-cut-top.png","width":1600,"height":1600,"sha256":"5c790904ed0cb4272546a7035a7c21eb0f273426bf3fb13853f521479769d715","dimensions":[5,5,5],"kind":"cut-top","glyphSize":72},{"file":"n5-cut-all.png","width":1600,"height":1600,"sha256":"4b2a24996d3430e7c2b18df78c86e8d14c9caef6822512f9fb8b46162c04bd29","dimensions":[5,5,5],"kind":"cut-all","glyphSize":72}];const byFile=new Map(assets.map(a=>[a.file,Object.freeze({...a,dimensions:Object.freeze(a.dimensions)})]));return Object.freeze({image(file){if(!byFile.has(file))throw new RangeError("Unverified four-vertex asset");return byFile.get(file);},files:Object.freeze(assets.map(a=>a.file))});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./source-6-2-four-vertex-cut-models.js"));
  else root.HSE_SOURCE_GRADE6_FOUR_VERTEX_CUT_CONTRACTS = factory(root.HSE_SOURCE_GRADE6_FOUR_VERTEX_CUT_MODELS);
})(typeof window !== "undefined" ? window : globalThis, function(models) {
  "use strict";
  if (!models || typeof models.solve !== "function") throw new Error("Four-vertex-cut models must load first");
  const freeze = value => { if (value && typeof value === "object" && !Object.isFrozen(value)) { Object.values(value).forEach(freeze); Object.freeze(value); } return value; };
  const learner_stage = "\uCD08\uB4F1 6\uD559\uB144 2\uD559\uAE30 \u00B7 \uD669\uC18C \uC2EC\uD654 \u00B7 \uACF5\uAC04\uACFC \uC785\uCCB4";
  function generate(id, variant, level) {
    if (!Number.isSafeInteger(level) || level < 0 || level > 2) throw new RangeError("Unsupported four-vertex difficulty");
    const model = models.solve(id, variant);
    const requestedLayers = level === 0 ? [model.n] : model.layers.map(row => row.layer).reverse();
    const selected = model.layers.filter(row => requestedLayers.includes(row.layer));
    const cutCount = selected.reduce((sum, row) => sum + row.cutCount, 0);
    const answer = level === 2 ? [cutCount, model.touchCount] : cutCount;
    const bookSource = variant === 0 && level === 1, conventions = "\uC313\uAE30\uB098\uBB34\uB294 \uBE48\uD2C8\uC5C6\uC774 \uC313\uC5EC \uC788\uACE0, \uC313\uAE30\uB098\uBB34\uC758 \uB0B4\uBD80\uAC00 \uC798\uB9B0 \uACBD\uC6B0\uB9CC \uC798\uB9B0 \uAC83\uC73C\uB85C \uC149\uB2C8\uB2E4.";
    let promptText = bookSource ? "\uD06C\uAE30\uAC00 \uAC19\uC740 \uC815\uC721\uBA74\uCCB4 \uBAA8\uC591\uC758 \uC313\uAE30\uB098\uBB34\uB97C \uC313\uC544 \uC785\uCCB4\uB3C4\uD615\uC744 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC791\uC740 \uC815\uC721\uBA74\uCCB4\uC758 \uAF2D\uC9D3\uC810 \uAC00, \uB098, \uB2E4, \uB77C \uB124 \uACF3\uC744 \uC9C0\uB098\uB294 \uD3C9\uBA74\uC73C\uB85C \uC798\uB790\uC744 \uB54C, \uC798\uB9B0 \uC313\uAE30\uB098\uBB34\uB294 \uBAA8\uB450 \uBA87 \uAC1C\uC785\uB2C8\uAE4C?" : "\uAC19\uC740 \uD06C\uAE30\uC758 \uC815\uC721\uBA74\uCCB4 \uBAA8\uC591 \uC313\uAE30\uB098\uBB34\uB97C \uBE48\uD2C8\uC5C6\uC774 \uC313\uC544 \uADF8\uB9BC\uACFC \uAC19\uC740 \uD070 \uC815\uC721\uBA74\uCCB4\uB97C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC791\uC740 \uC815\uC721\uBA74\uCCB4\uC758 \uAF2D\uC9D3\uC810 \uAC00, \uB098, \uB2E4, \uB77C \uB124 \uACF3\uC744 \uC9C0\uB098\uB294 \uD3C9\uBA74\uC73C\uB85C \uC790\uB985\uB2C8\uB2E4. ";
    if (!bookSource) promptText += level === 0 ? "\uB9E8 \uC704\uCE35\uC5D0\uC11C \uC798\uB9B0 \uC313\uAE30\uB098\uBB34\uB294 \uBA87 \uAC1C\uC778\uC9C0 \uAD6C\uD558\uC2DC\uC624." : "\uC798\uB9B0 \uC313\uAE30\uB098\uBB34\uB294 \uBAA8\uB450 \uBA87 \uAC1C\uC778\uC9C0 \uAD6C\uD558\uC2DC\uC624.";
    if (level === 2) promptText += " \uD3C9\uBA74\uC774 \uAF2D\uC9D3\uC810\uC774\uB098 \uBAA8\uC11C\uB9AC\uC5D0 \uB2FF\uAE30\uB9CC \uD558\uB294 \uC313\uAE30\uB098\uBB34\uC758 \uAC1C\uC218\uB3C4 \uAD6C\uD558\uC2DC\uC624.";
    if (!bookSource) promptText += " (\uC313\uAE30\uB098\uBB34\uC758 \uB0B4\uBD80\uAC00 \uC798\uB9B0 \uACBD\uC6B0\uB9CC \uC798\uB9B0 \uAC83\uC73C\uB85C \uC149\uB2C8\uB2E4.)";
    const cutEquation = `${selected.slice().reverse().map(row => row.cutCount).join("+")}=${cutCount}`;
    const touchEquation = `${model.layers.slice().reverse().map(row => row.touchCount).join("+")}=${model.touchCount}`;
    const span = expression => `<span class="math-inline-expression" style="white-space:nowrap;color:#000">${expression}</span>`;
    const solutionEquations = [cutEquation, ...(level === 2 ? [touchEquation] : [])].map(span);
    const solutionText = (bookSource ? `<p>\uD480\uC774 \uAE30\uC900: ${conventions}</p>` : "") + `<p>\uAC01 \uCE35\uC5D0\uC11C \uB0B4\uBD80\uAC00 \uC798\uB9B0 \uC313\uAE30\uB098\uBB34\uB97C \uC138\uBA74 ${solutionEquations[0]}\uAC1C\uC785\uB2C8\uB2E4.</p>` +
      (level === 2 ? `<p>\uB2FF\uAE30\uB9CC \uD55C \uC313\uAE30\uB098\uBB34\uB294 ${solutionEquations[1]}\uAC1C\uC774\uBA70, \uC798\uB9B0 \uAC1C\uC218\uC5D0 \uD3EC\uD568\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.</p>` : "");
    return freeze({ sourceItemId: id, variant, level, model, learner_stage, promptText,
      studentGiven: { promptText, dimensions: model.dimensions, points: model.points, sectionEdges: model.sectionEdges, responseLayers: [], solidFilled: true },
      requestedLayers, responseLayers: [], requiresLayerDrawing: false, answer,
      answerOrder: level === 2 ? ["cut", "boundary-touch"] : ["cut"], answerUnit: "\uAC1C",
      answerDrawing: selected.map(row => ({ layer: row.layer, cells: row.cutCells })), solutionEquations, solutionText,
      sourceConditionsClarified: true, conditionScope: "solid-cube-and-positive-volume-cut-only", requestedAnswerUnique: true, requiresOriginalReview: true,
      originalSourceReleaseStatus: "locked", sourceExact: false, publisherAnswerVerified: false, officialAnswerVerified: false,
      handwrittenAnswerVerified: false, humanApproved: false, learnerReleaseVerified: false, empiricallyCalibrated: false,
      structuralFingerprint: `four-vertex-cut:${model.dimensions.join("x")}:top-depth-${model.n - 1}:ga-na-ra-da:${level === 0 ? "top" : "all"}`,
      difficultyDesign: { mode: ["easy", "source", "hard"][level], sourceReferenceLevel: 1, sourceReferenceSize: 4,
        sourceGeometryMatches: model.n === 4, authoredCandidate: true, adoptionStatus: "pending", empiricallyCalibrated: false,
        problemView: "full-cube-with-four-grid-vertices-and-source-dashed-outline",
        structuralChange: ["\uB9E8 \uC704\uCE35\uC758 \uC798\uB9B0 \uAC1C\uC218\uB9CC \uC149\uB2C8\uB2E4.",
          "\uAC01 \uCE35\uC744 \uAD6C\uBD84\uD558\uC5EC \uC798\uB9B0 \uAC1C\uC218\uB97C \uBAA8\uB450 \uC149\uB2C8\uB2E4.",
          "\uB0B4\uBD80\uAC00 \uC798\uB9B0 \uAC83\uACFC \uB2FF\uAE30\uB9CC \uD55C \uAC83\uC744 \uB530\uB85C \uAD6C\uD569\uB2C8\uB2E4."][level] } });
  }
  return freeze({ generate, sourceItemId: models.sourceItemId, sourceItemIds: models.sourceItemIds, pool: models.pool });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-four-vertex-cut-contracts.js"),require("./source-6-2-plane-cut-presentation.js"),()=>require("./source-6-2-four-vertex-cut-assets.js"));
 else root.HSE_SOURCE_GRADE6_FOUR_VERTEX_CUT_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_FOUR_VERTEX_CUT_CONTRACTS,root.HSE_SOURCE_GRADE6_PLANE_CUT_PRESENTATION,()=>root.HSE_SOURCE_GRADE6_FOUR_VERTEX_CUT_ASSETS);
})(typeof window!=="undefined"?window:globalThis,function(contracts,plane,assets){
 "use strict";
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 function layers(q,mode){return q.requestedLayers.map(layer=>`<figure><figcaption>${layer}\uCE35</figcaption>${plane.grid(q,layer,mode)}<figcaption>${mode==="touch"?q.model.layers[layer-1].touchCount:q.model.layers[layer-1].cutCount}\uAC1C</figcaption></figure>`).join("");}
 function image(file,label){
  const asset=assets()?.image(file);if(!asset||asset.width!==1600||asset.glyphSize!==72)throw new Error("Verified four-vertex image not available");
  return `<button type="button" class="source62-four-vertex-cut-zoom" data-four-vertex-cut-file="${escape(asset.file)}" title="\uADF8\uB9BC \uD655\uB300" aria-label="${escape(label)} \uD655\uB300"><img src="./assets/source-6-2-four-vertex-cut/${escape(asset.file)}" width="${asset.width}" height="${asset.height}" alt="${escape(label)}" data-glyph-size="72"></button>`;
 }
 function render(id,variant,level,bank=false){
  const q=contracts.generate(id,variant,level);
  return Object.freeze({...q,prompt:`<div class="source62-four-vertex-given"><p>${escape(q.promptText)}</p><div data-four-vertex-solid="given">${bank?image(`n${q.model.n}-given.png`,"\uB124 \uAF2D\uC9D3\uC810\uC744 \uC9C0\uB098\uB294 \uC808\uB2E8 \uD3C9\uBA74"):""}</div></div>`,
   answer:Array.isArray(q.answer)?q.answer.map((n,i)=>`(${i+1}) ${n}\uAC1C`).join("; "):`${q.answer}\uAC1C`,
   answerVisual:`<div class="source62-four-vertex-answer"><div data-four-vertex-solid="answer">${bank?image(`n${q.model.n}-${level===0?"cut-top":"cut-all"}.png`,"\uC798\uB9B0 \uC313\uAE30\uB098\uBB34"):""}</div><div class="source62-cut-layers">${layers(q,"cut")}</div>${level===2?`<p>\uB2FF\uAE30\uB9CC \uD55C \uC313\uAE30\uB098\uBB34</p><div class="source62-cut-layers">${layers(q,"touch")}</div>`:""}</div>`,
   solution:q.solutionText,answerKeyVisual:true});
 }
 return Object.freeze({render,renderBank:(id,variant,level)=>render(id,variant,level,true),sourceItemIds:contracts.sourceItemIds});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api = window.HSE_GENERATORS;
  const models = window.HSE_SOURCE_GRADE6_FOUR_VERTEX_CUT_MODELS;
  const contracts = window.HSE_SOURCE_GRADE6_FOUR_VERTEX_CUT_CONTRACTS;
  const presentation = window.HSE_SOURCE_GRADE6_FOUR_VERTEX_CUT_PRESENTATION;
  const assets = window.HSE_SOURCE_GRADE6_FOUR_VERTEX_CUT_ASSETS;
  if (!api || !models || !Array.isArray(models.pool) || models.pool.length !== 3 ||
    !models.pool.every((n, index) => n === [4, 3, 5][index]) || !contracts || typeof contracts.generate !== "function" ||
    !presentation || typeof presentation.renderBank !== "function" || !assets || typeof assets.image !== "function" ||
    typeof api.generatorKey !== "function" || typeof api.generate !== "function" || !Array.isArray(api.names)) {
    throw new Error("Four-vertex-cut models, contracts, bank presentation, static assets and generators must load first");
  }
  const id = "6-2-u3-e4-example-2", key = "sourceGrade6SecondSpaceE4FourVertexCut";
  const keys = Object.freeze({ [id]: key }), pool = Object.freeze([...models.pool]);
  const previousKey = api.generatorKey, previousGenerate = api.generate;
  const owned = type => type?.sourceItemId === id || type?.generatorKey === key;
  const matches = type => type !== null && typeof type === "object" && !Array.isArray(type) &&
    Object.hasOwn(type, "sourceItemId") && Object.hasOwn(type, "generatorKey") && type.sourceItemId === id && type.generatorKey === key;
  api.generatorKey = function(type) {
    return matches(type) ? type.reviewLocked ? "" : key : owned(type) ? "" : previousKey.apply(this, arguments);
  };
  api.generate = function(type, rank, offset, seed, variant) {
    if (!matches(type)) return owned(type) ? null : previousGenerate.apply(this, arguments);
    if (type.reviewLocked) return null;
    if (offset === undefined) offset = 0;
    if (variant === undefined) variant = 0;
    if ((rank !== undefined && !Number.isFinite(rank)) || ![-1, 0, 1].includes(offset) ||
      !Number.isSafeInteger(variant) || variant < 0) throw new RangeError("Unsupported four-vertex-cut rank, difficulty or variant");
    const index = variant % pool.length, level = offset + 1, q = presentation.renderBank(id, index, level);
    const dimensionsMatch = dims => Array.isArray(dims) && dims.length === 3 && dims.every(n => n === pool[index]);
    if (!q || q.sourceItemId !== id || q.variant !== index || q.level !== level || q.model?.n !== pool[index] ||
      !dimensionsMatch(q.model.dimensions) || !dimensionsMatch(q.studentGiven?.dimensions) || q.studentGiven.solidFilled !== true ||
      q.conditionScope !== "solid-cube-and-positive-volume-cut-only" ||
      q.requestedAnswerUnique !== true || q.sourceConditionsClarified !== true || q.requiresOriginalReview !== true ||
      q.originalSourceReleaseStatus !== "locked" || q.sourceExact !== false || q.publisherAnswerVerified !== false ||
      q.officialAnswerVerified !== false || q.humanApproved !== false || q.learnerReleaseVerified !== false || q.empiricallyCalibrated !== false ||
      q.requiresLayerDrawing !== false || !Array.isArray(q.responseLayers) || q.responseLayers.length !== 0 ||
      !Array.isArray(q.studentGiven.responseLayers) || q.studentGiven.responseLayers.length !== 0 ||
      typeof q.prompt !== "string" || !q.prompt.trim() || typeof q.answerVisual !== "string" || !q.answerVisual.trim() ||
      typeof q.structuralFingerprint !== "string" || !q.structuralFingerprint.trim()) return null;
    const context = (html, role) => `<div data-four-vertex-cut-context="${role}" data-source-item-id="${id}" data-variant="${index}" data-level="${level}">${html}</div>`;
    return { ...q, prompt: context(q.prompt, "problem"), answerVisual: context(q.answerVisual, "teacher"),
      generator: key, levelRank: rank, generationMode: "fixed-verified-pool",
      verifiedVariantCount: pool.length, verifiedVariantTarget: pool.length, verifiedPoolIndex: index,
      verifiedVariantId: `${id}:v${index}`, difficultyLevel: level, difficultyRank: level, difficultyOffset: offset,
      sourceDifficultyRank: 1, answerPageLayout: "two-column", registrationOnly: true, officialAnswerVerified: false,
      variantProvenance: index === 0 && level === 1 ? "source-conditions-clarified" : "source-conditions-clarified-variant",
      sourceConditionProvenance: "explicit-learner-given-conditions" };
  };
  if (!api.names.includes(key)) api.names.push(key);
  window.HSE_SOURCE_GRADE6_FOUR_VERTEX_CUT_QUESTIONS = Object.freeze({ keys, pool, registrationOnly: true, learnerReleaseVerified: false });

  function zoomAsset(button) {
    const context = button.closest("[data-four-vertex-cut-context]"), data = context?.dataset;
    if (!data || data.sourceItemId !== id || !/^[0-2]$/.test(data.variant || "") || !/^[0-2]$/.test(data.level || "")) {
      throw new RangeError("Invalid four-vertex zoom source or difficulty");
    }
    const variant = Number(data.variant), level = Number(data.level), role = data.fourVertexCutContext;
    const hostSelector = ".source62-four-vertex-given,.source62-four-vertex-answer";
    const host = button.closest(hostSelector), solid = button.closest("[data-four-vertex-solid]");
    if (!host || host.matches(".source62-four-vertex-given") === host.matches(".source62-four-vertex-answer") ||
      host.closest("[data-four-vertex-cut-context]") !== context || !solid || solid.closest(hostSelector) !== host ||
      role !== (host.matches(".source62-four-vertex-given") ? "problem" : "teacher") ||
      solid.dataset.fourVertexSolid !== (role === "problem" ? "given" : "answer")) throw new RangeError("Invalid four-vertex zoom owner or phase");
    const phase = role === "problem" ? "given" : level === 0 ? "cut-top" : "cut-all", file = `n${pool[variant]}-${phase}.png`;
    if (button.dataset.fourVertexCutFile !== file || (button.dataset.phase !== undefined && button.dataset.phase !== phase) ||
      (button.dataset.sourceItemId !== undefined && button.dataset.sourceItemId !== id) ||
      (button.dataset.variant !== undefined && button.dataset.variant !== data.variant) ||
      (button.dataset.level !== undefined && button.dataset.level !== data.level)) throw new RangeError("Invalid four-vertex zoom file or variant");
    const asset = assets.image(file), dims = asset?.dimensions;
    if (!asset || asset.file !== file || asset.kind !== phase || !Array.isArray(dims) || dims.length !== 3 ||
      !dims.every(n => n === pool[variant]) || !Number.isSafeInteger(asset.width) || asset.width <= 0 ||
      !Number.isSafeInteger(asset.height) || asset.height <= 0 || asset.glyphSize !== 72 ||
      typeof asset.sha256 !== "string" || !/^[a-f0-9]{64}$/i.test(asset.sha256)) throw new RangeError("Invalid four-vertex zoom metadata");
    const snapshot = { ...asset, dimensions: [...dims] };
    return { asset: snapshot, revisionKey: `${id}:${variant}:${level}:${phase}:${file}:${dims.join("x")}:${asset.width}:${asset.height}:${asset.sha256}:${asset.glyphSize}` };
  }
  if (typeof document !== "undefined" && !window.HSE_SOURCE_GRADE6_FOUR_VERTEX_CUT_ZOOM_BOUND) {
    window.HSE_SOURCE_GRADE6_FOUR_VERTEX_CUT_ZOOM_BOUND = true;
    let dialog, viewport, opener, revision = 0;
    const dismiss = () => { if (dialog) { dialog.setAttribute("aria-busy", "false"); if (dialog.open) dialog.close(); } };
    document.addEventListener("click", async event => {
      const button = event.target?.closest?.(".source62-four-vertex-cut-zoom");
      if (!button) return;
      event.preventDefault();
      const current = ++revision;
      let request;
      try { request = zoomAsset(button); } catch { dismiss(); return; }
      if (!dialog) {
        dialog = document.createElement("dialog"); dialog.className = "source62-four-vertex-cut-figure-dialog";
        dialog.setAttribute("aria-label", "\uADF8\uB9BC \uD655\uB300");
        const close = document.createElement("button"); close.type = "button"; close.className = "source62-four-vertex-cut-figure-close";
        close.textContent = "\u00d7"; close.title = "\uB2EB\uAE30"; close.setAttribute("aria-label", close.title);
        close.addEventListener("click", () => dialog.close());
        viewport = document.createElement("div"); viewport.className = "source62-four-vertex-cut-figure-viewport"; viewport.tabIndex = 0;
        dialog.append(close, viewport); document.body.append(dialog);
        dialog.addEventListener("cancel", () => { revision++; });
        dialog.addEventListener("close", () => { revision++; dialog.setAttribute("aria-busy", "false"); if (opener?.isConnected) opener.focus(); });
        dialog.addEventListener("keydown", event => event.stopPropagation());
      }
      const image = document.createElement("img"), asset = request.asset;
      image.width = asset.width; image.height = asset.height;
      image.alt = button.querySelector("img")?.alt || "\uD655\uB300\uD55C \uC313\uAE30\uB098\uBB34 \uADF8\uB9BC";
      image.src = `./assets/source-6-2-four-vertex-cut/${asset.file}`; dialog.setAttribute("aria-busy", "true");
      try {
        await image.decode();
        if (current !== revision) return;
        if (!button.isConnected || !dialog.isConnected || zoomAsset(button).revisionKey !== request.revisionKey ||
          image.naturalWidth !== asset.width || image.naturalHeight !== asset.height) { dismiss(); return; }
        viewport.replaceChildren(image); opener = button; dialog.setAttribute("aria-busy", "false");
        if (!dialog.open) dialog.showModal(); dialog.querySelector("button").focus();
      } catch { if (current === revision) dismiss(); }
    });
  }
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory();
 else root.HSE_SOURCE_GRADE6_OPPOSITE_REMOVAL_MODELS=factory();
})(typeof window!=="undefined"?window:globalThis,function(){
 "use strict";
 const id="6-2-u3-e4-example-3",n=5,key=cell=>cell.join(",");
 const freeze=value=>{if(value&&typeof value==="object"&&!Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
 const original={top:[[1,2],[2,2],[3,2],[2,1]],front:[[1,3],[2,2],[3,1]],right:[[2,3],[2,2],[1,1],[3,1]]};
 const definitions=freeze([
  {variant:0,n,faces:original,change:"source-reference-face-patterns"},
  {variant:1,n,faces:{...original,top:[[2,1],[2,2],[2,3],[3,2]]},change:"turn-only-the-top-face-pattern"},
  {variant:2,n,faces:{...original,front:[[1,3],[2,2],[3,2]],right:[[2,3],[3,2],[1,1],[3,1]]},change:"change-one-front-and-one-right-face-mark"}
 ]);
 function solve(sourceItemId,variant=0,level=1){
  if(sourceItemId!==id||!Number.isSafeInteger(variant)||variant<0||variant>=definitions.length||!Number.isSafeInteger(level)||level<0||level>2)throw new RangeError("Unsupported opposite-removal candidate");
  const definition=definitions[variant],faces=definition.faces,axes=level===0?["top","right"]:["top","front","right"];
  for(const [face,marks]of Object.entries(faces)){
   if(!["top","front","right"].includes(face)||new Set(marks.map(key)).size!==marks.length||!marks.every(c=>Array.isArray(c)&&c.length===2&&c.every(v=>Number.isSafeInteger(v)&&v>0&&v<n-1)))throw new Error("Painted marks must be distinct interior face cells");
  }
  const rays=[];
  for(const axis of axes)for(const [a,b]of faces[axis]){
   const cells=Array.from({length:n},(_,t)=>axis==="top"?[a,n-1-t,b]:axis==="front"?[a,b,t]:[n-1-t,b,a]);
   rays.push({axis,mark:[a,b],cells});
  }
  const owners=new Map();for(const ray of rays)for(const cell of ray.cells){const k=key(cell);if(!owners.has(k))owners.set(k,new Set());owners.get(k).add(ray.axis);}
  const cells=[],remaining=[],removed=[],overlapping=[],coverage=[],layers=[];
  for(let y=0;y<n;y++){
   const row={layer:y+1,cells:[],remaining:[],removed:[],overlapping:[]};
   for(let x=0;x<n;x++)for(let z=0;z<n;z++){
    const cell=[x,y,z],paths=[...(owners.get(key(cell))||[])],count=paths.length;
    cells.push(cell);row.cells.push([x,z]);coverage.push({cell,axes:paths,count});
    if(count){removed.push(cell);row.removed.push([x,z]);}else{remaining.push(cell);row.remaining.push([x,z]);}
    if(count>=2){overlapping.push(cell);row.overlapping.push([x,z]);}
   }
   layers.push(row);
  }
  const paintCells=[...faces.top.map(([x,z])=>[x,n-1,z]),...faces.front.map(([x,y])=>[x,y,0]),...faces.right.map(([z,y])=>[n-1,y,z])];
  return freeze({sourceItemId:id,variant,level,n,dimensions:[n,n,n],faces,axes,rays,cells,paintCells,coverage,remaining,removed,overlapping,layers,
   totalCount:cells.length,remainingCount:remaining.length,removedCount:removed.length,overlapCount:overlapping.length,
   answer:level===2?[remaining.length,overlapping.length]:remaining.length,conditionScope:"gap-free-cube-and-complete-opposite-face-rays-at-original-lattice-positions",
   directions:{x:"right",y:"up",z:"back"},change:definition.change,sourceGeometryMatches:variant===0,sourceRef:{pdfPage:36,printedPage:38,example:"4-3"},
   sourceExact:false,originalSourceReleaseStatus:"locked",publisherAnswerVerified:false,handwrittenAnswerVerified:false,humanApproved:false,empiricallyCalibrated:false,
   registrationOnly:true,learnerReleaseVerified:false,requiresOriginalReview:true,variantDesignStatus:"candidate-pending-visual-and-independent-review"});
 }
 return freeze({solve,sourceItemId:id,sourceItemIds:[id],definitions,pool:[0,1,2],registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
