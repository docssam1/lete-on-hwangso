
try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory();
  else root.HSE_SOURCE_GRADE6_PAINTED_MISSION6_MODELS=factory();
})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  function freeze(v){if(v&&typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;}
  const sourceFootprint=freeze([[1,1,1,0,1,1],[1,1,1,1,1,1],[0,0,1,1,1,0],[0,0,1,1,1,1],[1,1,1,0,1,1],[1,1,1,0,1,1]]),heightsPerVariant=freeze([5,4,6]);
  const directions=freeze([["right",1,0,0],["left",-1,0,0],["top",0,1,0],["bottom",0,-1,0],["front",0,0,1],["back",0,0,-1]]);
  const fittedCamera=freeze({u:[35.22962962962961,-.02666666666667794,20.93518518518517],v:[6.6888888888888545,-34.88000000000001,-20.777777777777775]});
  const scale=-fittedCamera.v[1],projection=freeze({kind:"source-affine",horizontal:[fittedCamera.u[0]/scale,fittedCamera.u[1]/scale,-fittedCamera.u[2]/scale],vertical:[-fittedCamera.v[0]/scale,-fittedCamera.v[1]/scale,fittedCamera.v[2]/scale]});
  function solve(variant=0){
    if(!Number.isSafeInteger(variant)||variant<0||variant>=3)throw new RangeError("Unreviewed Mission6 height variant");
    const height=heightsPerVariant[variant],sourceHeights=sourceFootprint.map(row=>row.map(on=>on*height)),heights=sourceHeights.slice().reverse().map(row=>[...row]),cells=[];
    heights.forEach((row,z)=>row.forEach((h,x)=>{for(let y=0;y<h;y++)cells.push([x,y,z]);}));
    const occupied=new Set(cells.map(c=>c.join(","))),histogram=Array(7).fill(0),faceCounts=Object.fromEntries(directions.map(([name])=>[name,0]));
    const layerGrids=Array.from({length:height},()=>heights.map(row=>row.map(()=>null)));
    const colored=cells.map(cell=>{const faces=directions.filter(([,dx,dy,dz])=>!occupied.has([cell[0]+dx,cell[1]+dy,cell[2]+dz].join(","))).map(([name])=>name);histogram[faces.length]++;faces.forEach(name=>faceCounts[name]++);layerGrids[cell[1]][cell[2]][cell[0]]=faces.length;return {cell,faces,painted:faces.length};});
    const paintedFaces=Object.values(faceCounts).reduce((sum,n)=>sum+n,0),horizontalExposureCounts=Array(5).fill(0);
    heights.forEach((row,z)=>row.forEach((h,x)=>{if(h)horizontalExposureCounts[[[1,0],[-1,0],[0,1],[0,-1]].filter(([dx,dz])=>!heights[z+dz]?.[x+dx]).length]++;}));
    const groupedLayers=[];layerGrids.forEach((matrix,y)=>{const key=JSON.stringify(matrix),group=groupedLayers.find(g=>g.key===key);if(group)group.layers.push(y+1);else groupedLayers.push({key,layers:[y+1],matrix});});
    return freeze({sourceItemId:"6-2-u3-e3-mission-6",variant,height,sourceHeights,heights,cells,colored,histogram,faceCounts,paintedFaces,horizontalExposureCounts,layerGrids,groupedLayers,projection,
      sourceRef:{pdfPage:35,printedPage:37,printedItemLabel:"Mission 6",sourceSha256:"69035C63AD62DED1308E490D7073C7CE01F7D9887CFE338F3D88AAC10B9A6FAE",cropSha256:"278207f245d2a4b1cbbb0cd94bd380fe49434abe34ec6ddcb643a26c9738aef3"},
      conditionPolicy:{groundedColumns:true,hiddenGaps:false,bottomFacesPainted:true,allExposedFacesPainted:true,separatedAfterPainting:true,repaintAfterSeparation:false,sourceToRenderer:"[x,y,z] -> [x,y,5-z]; source front-to-back axis is opposite the renderer row axis"},
      requestedAnswerUnique:true,registrationOnly:true,learnerReleaseVerified:false,publisherAnswerVerified:false,empiricallyCalibrated:false});
  }
  function rendererModel(variant=0){const model=solve(variant);return freeze({model,heights:model.heights,projection,
    cubes(given){if(JSON.stringify(given)!==JSON.stringify(model.heights))throw new RangeError("Only the verified Mission6 matrix is allowed");return model.cells;}});}
  return freeze({solve,rendererModel,sourceFootprint,heightsPerVariant,directions,projection,fittedCamera,registrationOnly:true});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-painted-mission6-models.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_MISSION6_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_PAINTED_MISSION6_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(models){
  "use strict";
  function freeze(v){if(v&&typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;}
  const ids=["6-2-u3-e3-mission-6-1","6-2-u3-e3-mission-6-2"];
  function generate(id,variant,level){
    if(!ids.includes(id)||!Number.isSafeInteger(level)||level<0||level>2)throw new RangeError("Unreviewed Mission6 source or difficulty");
    const model=models.solve(variant),faceClass=id===ids[0]?1:0,primary=model.histogram[faceClass],equations=[],math=s=>{equations.push(s);return `<span class="math-inline-expression">${s}</span>`;};
    // 원문 Mission 6의 문장(변형 0·보통 난이도). 원문의 두 개수 물음은 두 유형으로 나눕니다.
    let prompt=`다음 그림과 같이 쌓기나무 ${model.cells.length}개를 쌓았습니다. 밑면을 포함하여 겉면에 파란색 페인트를 칠한 후 다시 낱개의 쌓기나무로 만들었습니다. `;
    if(level===0)prompt+=`쌓기나무는 모두 ${model.height}층으로 쌓여 있습니다. `;
    prompt+=(level===2?"(1) ":"")+(faceClass===1?"한 면만 파란색 페인트가 칠해진 쌓기나무의 개수를 구하시오.":"한 면도 칠해지지 않는 쌓기나무의 개수를 구하시오.");
    const secondary=level===2?{faceClass:2,answer:model.histogram[2]}:null;
    if(secondary)prompt+=" (2) 두 면에만 파란색 페인트를 칠한 쌓기나무는 모두 몇 개인지 구하시오.";
    let solution=(level===0?`문제에서 높이는 ${model.height}층이라고 주어졌습니다. `:`윗면은 28칸이므로 ${math(`${model.cells.length}÷28=${model.height}`)}에서 모두 ${model.height}층입니다. `)+"다른 쌓기나무와 맞닿았던 면은 떼어 놓아도 색칠되지 않습니다. ";
    if(faceClass===0)solution+=`옆면이 모두 이웃한 기둥에 둘러싸인 기둥은 4개입니다. 맨 위와 맨 아래 쌓기나무는 각각 윗면과 밑면이 색칠되어 있습니다. 그 사이에는 기둥마다 ${math(`${model.height}-2=${model.height-2}개`)}씩 있으므로 ${math(`4×${model.height-2}=${primary}개`)}입니다.`;
    else solution+=`맨 위와 맨 아래층에서 옆면이 모두 가려진 쌓기나무는 각 4개씩입니다. 중간층에는 옆면 한 면만 바깥에 드러난 쌓기나무가 층마다 12개씩 있습니다. 중간층은 ${math(`${model.height}-2=${model.height-2}층`)}이므로 ${math(`4×2+12×${model.height-2}=${primary}개`)}입니다.`;
    if(secondary)solution+=` 두 면만 칠한 쌓기나무는 맨 위와 맨 아래층에 각 12개, 중간층마다 12개씩입니다. 따라서 ${math(`12×2+12×${model.height-2}=${secondary.answer}개`)}입니다.`;
    return freeze({sourceItemId:id,rawSourceItemId:model.sourceItemId,variant,level,model,prompt,solution,answer:`${primary}개`,primary,faceClass,secondary,solutionEquations:equations,resultContract:secondary?"ordered":"single-value",
      learner_stage:"초등 6학년 2학기 · 황소 심화 · 공간과 입체",difficultyDesign:{mode:["easy","source","hard"][level],structuralChange:["공통 높이를 제공해 높이를 알아내는 단계를 줄입니다.","원본 입체와 전체 수에서 높이와 색칠 면을 분류합니다.","원래 물음에 두 면만 색칠한 조각의 분류를 추가합니다."][level],empiricallyCalibrated:false},
      requestedAnswerUnique:true,registrationOnly:true,learnerReleaseVerified:false,publisherAnswerVerified:false});
  }
  return freeze({generate,sourceItemIds:ids,registrationOnly:true});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-painted-mission6-contracts.js"),require("./source-6-2-painted-stacks-presentation.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_MISSION6_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_PAINTED_MISSION6_CONTRACTS,root.HSE_SOURCE_GRADE6_PAINTED_STACKS_PRESENTATION);
})(typeof window!=="undefined"?window:globalThis,function(contracts,shared){
  "use strict";
  function render(id,variant,level){
    const q=contracts.generate(id,variant,level),layers=q.model.groupedLayers.map(group=>`<figure data-source-layers="${group.layers.join(",")}"><figcaption>${group.layers.join("층·")}층</figcaption>${shared.grid(group.matrix,"painted-faces",group.layers[0])}</figure>`).join(""),src=`./assets/source-6-2-painted-mission6/v${variant}-given.png`;
    return Object.freeze({prompt:q.prompt+`<div class="source62-painted-given source62-m3-given source62-m6-given" data-source="${id}"><button type="button" class="source62-m3-image-button" data-m3-figure="${variant}" data-source-figure-family="mission6" title="입체 그림 확대" aria-label="입체 그림 확대"><img src="${src}" width="1280" height="1120" alt="원본 홈의 배치와 층수에 맞춘 쌓기나무 입체" data-variant="${variant}" data-glyphless="true"></button></div>`,
      answer:q.secondary?`(1) ${q.answer}; (2) ${q.secondary.answer}개`:q.answer,
      answerVisual:`<div class="source62-painted-answer" data-source="${id}"><div class="source62-painted-layers">${layers}</div></div>`,answerKeyVisual:true,solution:q.solution,
      sourceItemId:id,variant,level,secondary:q.secondary,difficultyDesign:q.difficultyDesign,resultContract:q.resultContract,learner_stage:q.learner_stage,registrationOnly:true,learnerReleaseVerified:false,publisherAnswerVerified:false});
  }
  return Object.freeze({render,sourceItemIds:contracts.sourceItemIds,registrationOnly:true});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api=window.HSE_GENERATORS,presentation=window.HSE_SOURCE_GRADE6_PAINTED_MISSION6_PRESENTATION;if(!api||!presentation)throw new Error("Mission6 presentation must load first");
  const keys={"6-2-u3-e3-mission-6-1":"sourceGrade6SecondSpaceE3PaintedOneFace","6-2-u3-e3-mission-6-2":"sourceGrade6SecondSpaceE3PaintedNoFace"},oldKey=api.generatorKey,oldGenerate=api.generate;
  const owned=t=>Object.hasOwn(keys,t?.sourceItemId)||Object.values(keys).includes(t?.generatorKey),matches=t=>Object.hasOwn(keys,t?.sourceItemId)&&(!t.generatorKey||t.generatorKey===keys[t.sourceItemId]);
  api.generatorKey=t=>matches(t)?t.reviewLocked?"":keys[t.sourceItemId]:owned(t)?"":oldKey(t);
  api.generate=(type,rank,offset,seed,variant=0)=>{
    if(!matches(type))return owned(type)?null:oldGenerate(type,rank,offset,seed,variant);if(type.reviewLocked)return null;offset??=0;
    if(![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw new RangeError("Invalid Mission6 difficulty or height variant");
    const pool=variant%3,level=offset+1,q=presentation.render(type.sourceItemId,pool,level);
    return {...q,answerVisual:`<div data-print-weight="compact">${q.answerVisual}</div>`,generator:keys[type.sourceItemId],levelRank:rank,generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${type.sourceItemId}:v${pool}`,
      difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,answerPageLayout:"two-column",variantProvenance:pool===0&&level===1?"source-values":"source-structure-variant",publisherAnswerVerified:false,handwrittenAnswerVerified:false};
  };
  for(const key of Object.values(keys))if(!api.names.includes(key))api.names.push(key);
  window.HSE_SOURCE_GRADE6_PAINTED_MISSION6_QUESTIONS=Object.freeze({keys:Object.freeze(keys),registrationOnly:true});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory();
  else root.HSE_SOURCE_GRADE6_PAINTED_REMOVAL=factory();
})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  function freeze(value){if(value&&typeof value==="object"&&!Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;}
  const directions=freeze([["right",1,0,0],["left",-1,0,0],["top",0,1,0],["bottom",0,-1,0],["front",0,0,1],["back",0,0,-1]]);
  function solve(side,remaining){
    if(!Number.isSafeInteger(side)||side<2||side>16)throw new RangeError("Unsupported original cube side");
    if(!Array.isArray(remaining)||!remaining.length||remaining.length>side**3)throw new RangeError("Invalid remaining cube list");
    const occupied=new Set(),cells=remaining.map(cell=>{
      if(!Array.isArray(cell)||cell.length!==3||!cell.every(n=>Number.isSafeInteger(n)&&n>=0&&n<side))throw new RangeError("Remaining cube is outside the original solid");
      const copy=[...cell],key=copy.join(",");if(occupied.has(key))throw new RangeError("Duplicate remaining cube");occupied.add(key);return copy;
    }),histogram=Array(7).fill(0),faceCounts=Object.fromEntries(directions.map(([name])=>[name,0])),newlyExposedCounts=Object.fromEntries(directions.map(([name])=>[name,0]));
    // Paint belongs to the original cube. Removing a neighbour does not add paint.
    const colored=cells.map(cell=>{
      const faces=[],newlyExposed=[];
      for(const [name,dx,dy,dz] of directions){
        const neighbour=[cell[0]+dx,cell[1]+dy,cell[2]+dz];
        if(neighbour.some(n=>n<0||n>=side)){faces.push(name);faceCounts[name]++;}
        else if(!occupied.has(neighbour.join(","))){newlyExposed.push(name);newlyExposedCounts[name]++;}
      }
      histogram[faces.length]++;return {cell,faces,painted:faces.length,newlyExposed};
    }),removed=[];
    for(let z=0;z<side;z++)for(let x=0;x<side;x++)for(let y=0;y<side;y++)if(!occupied.has([x,y,z].join(",")))removed.push([x,y,z]);
    const layerGrids=Array.from({length:side},()=>Array.from({length:side},()=>Array(side).fill(null)));
    for(const {cell:[x,y,z],painted} of colored)layerGrids[y][z][x]=painted;
    return freeze({side,cells,colored,removed,histogram,faceCounts,newlyExposedCounts,layerGrids,originalCubeCount:side**3,
      conditionPolicy:{paintBeforeRemoval:true,bottomFacesPainted:true,repaintAfterRemoval:false,newlyExposedFacesPainted:false},registrationOnly:true});
  }
  return freeze({solve,directions,registrationOnly:true});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-painted-removal.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_EXAMPLE2_MODELS=factory(root.HSE_SOURCE_GRADE6_PAINTED_REMOVAL);
})(typeof window!=="undefined"?window:globalThis,function(removal){
  "use strict";
  function freeze(v){if(v&&typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;}
  const sides=freeze([3,4,5]),projection=freeze({kind:"source-affine",horizontal:[44/(130/3),0,-(68/3)/(130/3)],vertical:[0,1,-20/(130/3)]});
  function cells(heights){const result=[];heights.forEach((row,z)=>row.forEach((h,x)=>{for(let y=0;y<h;y++)result.push([x,y,z]);}));return result;}
  function solve(variant=0){
    if(!Number.isSafeInteger(variant)||variant<0||variant>=3)throw new RangeError("Unreviewed paint-before-removal variant");
    const side=sides[variant],sourceBefore=Array.from({length:side},()=>Array(side).fill(side)),sourceAfter=sourceBefore.map(row=>[...row]);
    sourceAfter[0][side-2]=side-2;sourceAfter[0][side-1]=0;sourceAfter[1][side-2]=side-1;sourceAfter[1][side-1]=side-1;
    const beforeHeights=sourceBefore.slice().reverse(),heights=sourceAfter.slice().reverse(),before=removal.solve(side,cells(beforeHeights)),after=removal.solve(side,cells(heights));
    return freeze({...after,variant,sourceItemId:"6-2-u3-e3-example-2",sourceBefore,sourceAfter,beforeHeights,heights,before,projection,
      sourceRef:{pdfPage:34,printedPage:36,printedItemLabel:"예제 3-2",sourceSha256:"69035C63AD62DED1308E490D7073C7CE01F7D9887CFE338F3D88AAC10B9A6FAE",pageImageSha256:"b757334291f959be19a69754ba7b8dc0337f70ff76142af2962a6256e4809175"},
      sourceOriginalAmbiguous:true,sourceConditionsClarified:true,clarifiedCondition:"남은 쌓기나무는 각 칸에 바닥부터 빈틈없이 쌓여 있습니다.",
      conditionPolicy:{...after.conditionPolicy,groundedColumns:true,hiddenGaps:false,sourceFrameConversion:"source [x,depth,up] -> renderer [x,up,side-1-depth]"},
      registrationOnly:true,requestedAnswerUnique:true,publisherAnswerVerified:false,learnerReleaseVerified:false});
  }
  function rendererModel(variant=0,phase="after"){
    if(!["before","after"].includes(phase))throw new RangeError("Invalid removal phase");
    const model=solve(variant),heights=phase==="before"?model.beforeHeights:model.heights,verifiedCells=phase==="before"?model.before.cells:model.cells;
    return freeze({model,phase,heights,projection,cubes(given){if(JSON.stringify(given)!==JSON.stringify(heights))throw new RangeError("Wrong paint-before-removal height grid");return verifiedCells;}});
  }
  return freeze({solve,rendererModel,sides,projection,registrationOnly:true});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-painted-example2-models.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_EXAMPLE2_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_PAINTED_EXAMPLE2_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(models){
  "use strict";
  const id="6-2-u3-e3-example-2";
  function generate(variant,level){
    if(!Number.isSafeInteger(level)||level<0||level>2)throw new RangeError("Invalid removal difficulty");
    const model=models.solve(variant),primary=model.histogram[2],removedTwo=model.before.histogram[2]-primary,equations=[],math=s=>{equations.push(s);return `<span class="math-inline-expression">${s}</span>`;};
    // 원문 예제 3-2와 같은 한 문장 구조(변형 0·보통 난이도). 풀이에 필요한 해석은 풀이 기준으로만 둡니다.
    let prompt="쌓기나무로 아래의 왼쪽과 같은 큰 정육면체를 만든 후 밑면을 포함한 모든 겉면에 파란색 페인트를 칠했습니다. ";
    if(level===0)prompt+=`빼내기 전 두 면에만 페인트가 칠해진 쌓기나무는 ${model.before.histogram[2]}개입니다. `;
    prompt+="그리고 아래 오른쪽 그림과 같이 몇 개의 쌓기나무를 빼내었을 때, "+(level===2?"다음 물음에 답하시오. (1) ":"")+"두 면에 페인트가 칠해진 쌓기나무는 모두 몇 개입니까?";
    const secondary=level===2?{faceClass:1,answer:model.histogram[1]}:null;
    if(secondary)prompt+=" (2) 한 면에만 페인트가 칠해진 쌓기나무는 모두 몇 개입니까?";
    let solution="풀이 기준: 남은 쌓기나무는 각 칸에 바닥부터 빈틈없이 쌓여 있고, 빼낸 뒤에 새로 드러난 면은 다시 색칠하지 않았으며, 두 면에 칠해진 쌓기나무는 정확히 두 면에만 칠해진 것으로 봅니다. 처음 큰 정육면체에서 모서리에 있고 꼭짓점에는 있지 않은 쌓기나무만 두 면에 색칠됩니다. ";
    if(level===0)solution+=`처음에는 ${model.before.histogram[2]}개라고 주어졌습니다. `;
    else solution+=`모서리는 12개이고 각 모서리에서 꼭짓점의 2개를 빼면 ${math(`${model.side}-2=${model.side-2}개`)}씩이므로 ${math(`12×${model.side-2}=${model.before.histogram[2]}개`)}입니다. `;
    solution+=`빼낸 쌓기나무 중 처음 두 면에 색칠된 것은 ${removedTwo}개입니다. 따라서 남은 것은 ${math(`${model.before.histogram[2]}-${removedTwo}=${primary}개`)}입니다. 새로 드러난 면에는 색칠되어 있지 않습니다.`;
    if(secondary){const originallyOne=model.before.histogram[1],removedOne=originallyOne-secondary.answer;solution+=` 처음 각 면에서 모서리를 빼면 ${model.side-2}줄에 ${model.side-2}개씩 있으므로 ${math(`6×${model.side-2}×${model.side-2}=${originallyOne}개`)}가 한 면만 색칠되어 있습니다. 그중 ${removedOne}개를 빼냈으므로 ${math(`${originallyOne}-${removedOne}=${secondary.answer}개`)}입니다.`;}
    return Object.freeze({sourceItemId:id,variant,level,model,prompt,solution,primary,answer:`${primary}개`,secondary,solutionEquations:Object.freeze(equations),resultContract:secondary?"ordered":"single-value",
      learner_stage:"초등 6학년 2학기 · 황소 심화 · 공간과 입체",difficultyDesign:Object.freeze({mode:["easy","source-clarified","hard"][level],structuralChange:["처음 두 면만 칠해진 수를 제공해 처음 수를 구하는 단계를 줄입니다.","색칠 전후가 아니라 제거 전후를 비교하고 처음 칠한 면을 분류합니다.","두 면만 칠한 수와 한 면만 칠한 수를 함께 구합니다."][level],empiricallyCalibrated:false}),
      sourceOriginalAmbiguous:true,sourceConditionsClarified:true,requestedAnswerUnique:true,publisherAnswerVerified:false,registrationOnly:true,learnerReleaseVerified:false});
  }
  return Object.freeze({generate,sourceItemId:id,registrationOnly:true});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-painted-example2-contracts.js"),require("./source-6-2-painted-stacks-presentation.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_EXAMPLE2_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_PAINTED_EXAMPLE2_CONTRACTS,root.HSE_SOURCE_GRADE6_PAINTED_STACKS_PRESENTATION);
})(typeof window!=="undefined"?window:globalThis,function(contracts,shared){
  "use strict";
  function render(variant,level){
    const q=contracts.generate(variant,level),phase=(name,label)=>`<figure><button type="button" class="source62-m3-image-button" data-m3-figure="${variant}" data-source-figure-family="example2" data-source-figure-phase="${name}" title="입체 그림 확대" aria-label="${label} 입체 그림 확대"><img src="./assets/source-6-2-painted-example2/v${variant}-${name}.png" width="1280" height="1040" alt="${label} 쌓기나무" data-variant="${variant}" data-phase="${name}" data-glyphless="true"></button></figure>`;
    const layers=q.model.layerGrids.map((matrix,y)=>`<figure><figcaption>${y+1}층</figcaption>${shared.grid(matrix,"painted-faces",y+1)}</figure>`).join("");
    return Object.freeze({prompt:q.prompt+`<div class="source62-painted-given source62-m3-given source62-example2-given" data-source="${q.sourceItemId}">${phase("before","빼내기 전")}<span class="source62-example2-arrow" aria-label="제거">→</span>${phase("after","빼낸 후")}</div>`,
      answer:q.secondary?`(1) ${q.answer}; (2) ${q.secondary.answer}개`:q.answer,
      answerVisual:`<div class="source62-painted-answer" data-source="${q.sourceItemId}"><div class="source62-painted-layers">${layers}</div></div>`,answerKeyVisual:true,solution:q.solution,sourceItemId:q.sourceItemId,variant,level,secondary:q.secondary,resultContract:q.resultContract,difficultyDesign:q.difficultyDesign,learner_stage:q.learner_stage,
      sourceOriginalAmbiguous:true,sourceConditionsClarified:true,registrationOnly:true,learnerReleaseVerified:false,publisherAnswerVerified:false});
  }
  return Object.freeze({render,registrationOnly:true});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api=window.HSE_GENERATORS,presentation=window.HSE_SOURCE_GRADE6_PAINTED_EXAMPLE2_PRESENTATION;
  if(!api||!presentation)throw new Error("Paint-before-removal presentation must load first");
  const id="6-2-u3-e3-example-2",key="sourceGrade6SecondSpaceE3PaintBeforeRemoval",oldKey=api.generatorKey,oldGenerate=api.generate;
  const owned=t=>t?.sourceItemId===id||t?.generatorKey===key,matches=t=>t?.sourceItemId===id&&(!t.generatorKey||t.generatorKey===key);
  api.generatorKey=t=>matches(t)?t.reviewLocked?"":key:owned(t)?"":oldKey(t);
  api.generate=(type,rank,offset,seed,variant=0)=>{
    if(!matches(type))return owned(type)?null:oldGenerate(type,rank,offset,seed,variant);
    if(type.reviewLocked)return null;offset??=0;
    if(![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw new RangeError("Invalid paint-before-removal difficulty or variant");
    const pool=variant%3,level=offset+1,q=presentation.render(pool,level);
    return {...q,answerVisual:`<div data-print-weight="compact">${q.answerVisual}</div>`,generator:key,levelRank:rank,generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${id}:v${pool}`,
      difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,answerPageLayout:"two-column",variantProvenance:"source-structure-clarified-variant",publisherAnswerVerified:false,handwrittenAnswerVerified:false};
  };
  if(!api.names.includes(key))api.names.push(key);
  window.HSE_SOURCE_GRADE6_PAINTED_EXAMPLE2_QUESTIONS=Object.freeze({sourceItemId:id,generatorKey:key,registrationOnly:true});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory();
  else root.HSE_SOURCE_GRADE6_PAINTED_COLOR_CLASSIFIER=factory();
})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  function freeze(v){if(v&&typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;}
  const directions=freeze([["right",1,0,0],["left",-1,0,0],["top",0,1,0],["bottom",0,-1,0],["front",0,0,1],["back",0,0,-1]]);
  function classify(heights,palette){
    if(!Array.isArray(heights)||heights.length<1||heights.length>64||!Array.isArray(heights[0])||heights[0].length<1||heights[0].length>64)throw new RangeError("Invalid painted colour height grid");
    const columns=heights[0].length,cells=[];
    for(let z=0;z<heights.length;z++){
      if(!Object.hasOwn(heights,z)||!Array.isArray(heights[z])||heights[z].length!==columns)throw new RangeError("Nonrectangular painted colour height grid");
      for(let x=0;x<columns;x++){
        const h=heights[z][x];if(!Object.hasOwn(heights[z],x)||!Number.isSafeInteger(h)||h<0||h>64)throw new RangeError("Invalid painted colour height");
        for(let y=0;y<h;y++)cells.push([x,y,z]);
      }
    }
    if(!cells.length||cells.length>10000)throw new RangeError("Unsupported painted colour cube count");
    if(!palette||typeof palette!=="object"||directions.some(([name])=>!Object.hasOwn(palette,name)||!["red","blue",null].includes(palette[name])))throw new RangeError("Incomplete painted direction palette");
    const occupied=new Set(cells.map(c=>c.join(","))),histograms={red:Array(7).fill(0),blue:Array(7).fill(0),painted:Array(7).fill(0)},maxHeight=Math.max(...heights.flat()),layerGrids={red:[],blue:[],painted:[]};
    for(const name of Object.keys(layerGrids))layerGrids[name]=Array.from({length:maxHeight},()=>heights.map(row=>row.map(()=>null)));
    const colored=cells.map(cell=>{
      const exposed=directions.filter(([,dx,dy,dz])=>!occupied.has([cell[0]+dx,cell[1]+dy,cell[2]+dz].join(","))).map(([direction])=>({direction,color:palette[direction]})),red=exposed.filter(f=>f.color==="red").length,blue=exposed.filter(f=>f.color==="blue").length,painted=red+blue;
      for(const [name,count]of Object.entries({red,blue,painted})){histograms[name][count]++;layerGrids[name][cell[1]][cell[2]][cell[0]]=count;}
      return {cell,exposed,red,blue,painted};
    });
    return freeze({heights:heights.map(row=>[...row]),cells,colored,palette:Object.fromEntries(directions.map(([name])=>[name,palette[name]])),histograms,layerGrids,redExactlyTwo:histograms.red[2],atLeastOnePainted:cells.length-histograms.painted[0],mixedColorCount:colored.filter(c=>c.red>0&&c.blue>0).length,registrationOnly:true});
  }
  return freeze({classify,directions,registrationOnly:true});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-painted-color-classifier.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_EXAMPLE3_MODELS=factory(root.HSE_SOURCE_GRADE6_PAINTED_COLOR_CLASSIFIER);
})(typeof window!=="undefined"?window:globalThis,function(classifier){
  "use strict";
  function freeze(v){if(v&&typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;}
  const heightsPerVariant=freeze([7,6,8]),sourceFootprint=freeze(Array.from({length:7},(_,depth)=>Array.from({length:8},(_,x)=>Number(depth>=3||x<6)))),palette=freeze({right:"red",left:"blue",top:"red",bottom:null,front:"red",back:"blue"});
  const fittedCamera=freeze({u:[28+2/3,137/7,-3/7],v:[-1/6,-141/7,-200/7]}),scale=-fittedCamera.v[2],projection=freeze({kind:"source-affine",horizontal:[fittedCamera.u[0]/scale,fittedCamera.u[2]/scale,-fittedCamera.u[1]/scale],vertical:[-fittedCamera.v[0]/scale,-fittedCamera.v[2]/scale,fittedCamera.v[1]/scale]}),faceColors=freeze([0xd2e8ef,0xd2e8ef,0xe9f3f5,0xd2e8ef,0xdceef2,0xd2e8ef]);
  function solve(variant=0){
    if(!Number.isSafeInteger(variant)||variant<0||variant>=3)throw new RangeError("Unreviewed painted L prism variant");
    const height=heightsPerVariant[variant],sourceHeights=sourceFootprint.map(row=>row.map(on=>on*height)),heights=sourceHeights.slice().reverse().map(row=>[...row]),m=classifier.classify(heights,palette),groupedLayers={};
    for(const role of ["red","painted"]){groupedLayers[role]=[];for(const [y,matrix]of m.layerGrids[role].entries()){const key=JSON.stringify(matrix),group=groupedLayers[role].find(g=>g.key===key);if(group)group.layers.push(y+1);else groupedLayers[role].push({key,layers:[y+1],matrix});}}
    return freeze({...m,variant,height,sourceHeights,groupedLayers,projection,faceColors,sourceItemId:"6-2-u3-e3-example-3",normalizedTypeIds:["6-2-u3-e3-example-3-1","6-2-u3-e3-example-3-2"],
      sourceRef:{pdfPage:34,printedPage:36,printedItemLabel:"예제 3-3",sourceSha256:"69035C63AD62DED1308E490D7073C7CE01F7D9887CFE338F3D88AAC10B9A6FAE",pageImageSha256:"b757334291f959be19a69754ba7b8dc0337f70ff76142af2962a6256e4809175"},
      conditionPolicy:{groundedColumns:true,hiddenGaps:false,originalTotalUsesAllShownColumns:true,bottomFacesPainted:false,paintAfterStacking:true,cutAfterPainting:false,hiddenExteriorPaintedBlue:true,notchWallsPaintedRed:true,contactsPainted:false,sourceToRenderer:"[x,depth,up] -> [x,up,6-depth]"},
      requestedAnswerUnique:true,sourceGeometryVerificationPending:false,publisherAnswerVerified:false,learnerReleaseVerified:false,registrationOnly:true});
  }
  function rendererModel(variant=0){const model=solve(variant);return freeze({model,heights:model.heights,projection,faceColors,cubes(given){if(JSON.stringify(given)!==JSON.stringify(model.heights))throw new RangeError("Wrong painted L prism height grid");return model.cells;}});}
  return freeze({solve,rendererModel,sourceFootprint,heightsPerVariant,palette,projection,faceColors,fittedCamera,registrationOnly:true});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-painted-example3-models.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_EXAMPLE3_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_PAINTED_EXAMPLE3_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(models){
  "use strict";
  const ids=Object.freeze(["6-2-u3-e3-example-3-1","6-2-u3-e3-example-3-2"]);
  function generate(id,variant,level){
    if(!ids.includes(id)||!Number.isSafeInteger(level)||level<0||level>2)throw new RangeError("Invalid painted L prism source or difficulty");
    const model=models.solve(variant),red=id===ids[0],primary=red?model.redExactlyTwo:model.atLeastOnePainted,equations=[],math=s=>{equations.push(s);return `<span class="math-inline-expression">${s}</span>`;};
    const lowerRedTwo=model.colored.filter(c=>c.cell[1]===0&&c.red===2).length,topRedTwo=model.colored.filter(c=>c.cell[1]===model.height-1&&c.red===2).length,innerPerLayer=model.layerGrids.painted[0].flat().filter(n=>n===0).length;
    // 원문 예제 3-3의 한 문장 구조(변형 0·보통 난이도). 원문의 두 물음은 두 유형으로 나눕니다.
    let prompt=`다음 그림과 같이 ${model.cells.length}개의 쌓기나무를 쌓았습니다. 이 그림에서 보이지 않는 두 개의 면(뒤쪽과 왼쪽)에는 파란색을 칠하며, 보이는 5개의 면에는 빨간색을 칠하고, 바닥면은 색을 칠하지 않았`;
    if(level===0)prompt+=`습니다. 쌓기나무는 모두 ${model.height}층입니다. `+(red?`맨 위층을 제외한 각 층에서 빨간색이 두 면에 칠해진 쌓기나무는 ${lowerRedTwo}개씩입니다. `:`맨 위층을 제외한 각 층에서 어느 면에도 색칠되지 않은 쌓기나무는 ${innerPerLayer}개씩입니다. `);
    else prompt+="을 때, ";
    prompt+=(level===2?"다음 물음에 답하시오. (1) ":"")+(red?"두 면에 빨간색이 칠해진 쌓기나무는 몇 개입니까?":"한 면이라도 색이 칠해진 쌓기나무는 모두 몇 개입니까?");
    const secondary=level===2?{kind:"red-and-blue",answer:model.mixedColorCount}:null;
    if(secondary)prompt+=" (2) 빨간색과 파란색이 모두 칠해진 쌓기나무는 모두 몇 개입니까?";
    let solution=(level===0?`모두 ${model.height}층이라고 주어졌습니다. `:`윗면은 50칸이므로 ${math(`${model.cells.length}÷50=${model.height}`)}에서 모두 ${model.height}층입니다. `);
    if(red)solution+=`맨 위층에서는 ${topRedTwo}개가 빨간색 두 면을 갖습니다. 그 아래층에는 각 ${lowerRedTwo}개씩 있으므로 ${math(`${model.height}-1=${model.height-1}층`)}과 ${math(`${lowerRedTwo}×${model.height-1}+${topRedTwo}=${primary}개`)}에서 답을 구합니다. 파란색 면이 더 있어도 빨간색 면이 두 개이면 포함합니다.`;
    else solution+=`맨 위층은 윗면이 모두 칠해져 있습니다. 그 아래층에는 색칠되지 않은 쌓기나무가 각 ${innerPerLayer}개씩 있으므로 ${math(`${model.height}-1=${model.height-1}층`)}, ${math(`${innerPerLayer}×${model.height-1}=${model.histograms.painted[0]}개`)}입니다. 전체에서 이를 빼면 ${math(`${model.cells.length}-${model.histograms.painted[0]}=${primary}개`)}입니다. 빨간색과 파란색이 함께 있어도 한 번만 셉니다.`;
    if(secondary){const lowerMixed=model.colored.filter(c=>c.cell[1]===0&&c.red>0&&c.blue>0).length,topMixed=model.colored.filter(c=>c.cell[1]===model.height-1&&c.red>0&&c.blue>0).length;solution+=` 두 색이 모두 있는 쌓기나무는 맨 위층에 ${topMixed}개, 그 아래층마다 ${lowerMixed}개씩이므로 ${math(`${lowerMixed}×${model.height-1}+${topMixed}=${secondary.answer}개`)}입니다.`;}
    return Object.freeze({sourceItemId:id,variant,level,model,red,primary,answer:`${primary}개`,prompt,solution,secondary,solutionEquations:Object.freeze(equations),resultContract:secondary?"ordered":"single-value",
      learner_stage:"초등 6학년 2학기 · 황소 심화 · 공간과 입체",difficultyDesign:Object.freeze({mode:["easy","source","hard"][level],structuralChange:["높이와 아래층 한 층의 분류 수를 제공해 읽기와 분류 단계를 줄입니다.","원본의 홈과 방향별 색을 읽고 층별로 분류합니다.","두 색이 함께 있는 조각의 분류를 추가합니다."][level],empiricallyCalibrated:false}),sourceGeometryVerificationPending:model.sourceGeometryVerificationPending,registrationOnly:true,learnerReleaseVerified:false,publisherAnswerVerified:false});
  }
  return Object.freeze({generate,sourceItemIds:ids,registrationOnly:true});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-painted-example3-contracts.js"),require("./source-6-2-painted-stacks-presentation.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_EXAMPLE3_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_PAINTED_EXAMPLE3_CONTRACTS,root.HSE_SOURCE_GRADE6_PAINTED_STACKS_PRESENTATION);
})(typeof window!=="undefined"?window:globalThis,function(contracts,shared){
  "use strict";
  function render(id,variant,level){
    const q=contracts.generate(id,variant,level),role=q.red?"red":"painted",groups=q.model.groupedLayers[role],caption=layers=>layers.length===1?`${layers[0]}층`:`${layers[0]}~${layers.at(-1)}층`,layers=groups.map(group=>`<figure data-source-layers="${group.layers.join(",")}"><figcaption>${caption(group.layers)}</figcaption>${shared.grid(group.matrix,q.red?"red-painted-faces":"painted-faces",group.layers[0])}</figure>`).join("");
    const mixedLayers=q.secondary?q.model.groupedLayers.red.map(group=>{const matrix=group.matrix.map((row,z)=>row.map((n,x)=>n===null?null:Number(n>0&&q.model.layerGrids.blue[group.layers[0]-1][z][x]>0)));return `<figure data-source-layers="${group.layers.join(",")}"><figcaption>${caption(group.layers)}</figcaption>${shared.grid(matrix,"mixed-colors",group.layers[0])}</figure>`;}).join(""):"";
    return Object.freeze({prompt:q.prompt+`<div class="source62-painted-given source62-m3-given source62-example3-given" data-source="${id}"><button type="button" class="source62-m3-image-button" data-m3-figure="${variant}" data-source-figure-family="example3" title="입체 그림 확대" aria-label="입체 그림 확대"><img src="./assets/source-6-2-painted-example3/v${variant}-given.png" width="1280" height="1120" alt="원본 홈과 층수를 보존한 쌓기나무 입체 그림" data-variant="${variant}" data-glyphless="true"></button></div>`,
      answer:q.secondary?`(1) ${q.answer}; (2) ${q.secondary.answer}개`:q.answer,answerVisual:`<div class="source62-painted-answer source62-example3-answer" data-source="${id}" data-color-role="${role}"><p class="source62-example3-legend">${q.red?"빨간색 면 수":"빨간색·파란색을 합친 면 수"}</p><div class="source62-painted-layers">${layers}</div>${q.secondary?`<p class="source62-example3-legend">두 색이 모두 있는 칸: 1</p><div class="source62-painted-layers source62-example3-mixed">${mixedLayers}</div>`:""}</div>`,answerKeyVisual:true,solution:q.solution,
      sourceItemId:id,variant,level,secondary:q.secondary,resultContract:q.resultContract,difficultyDesign:q.difficultyDesign,learner_stage:q.learner_stage,sourceGeometryVerificationPending:q.sourceGeometryVerificationPending,registrationOnly:true,learnerReleaseVerified:false,publisherAnswerVerified:false});
  }
  return Object.freeze({render,sourceItemIds:contracts.sourceItemIds,registrationOnly:true});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api=window.HSE_GENERATORS,presentation=window.HSE_SOURCE_GRADE6_PAINTED_EXAMPLE3_PRESENTATION;if(!api||!presentation)throw new Error("Painted L prism presentation must load first");
  const keys={"6-2-u3-e3-example-3-1":"sourceGrade6SecondSpaceE3ExactlyTwoRed","6-2-u3-e3-example-3-2":"sourceGrade6SecondSpaceE3AtLeastOneColor"},oldKey=api.generatorKey,oldGenerate=api.generate;
  const owned=t=>Object.hasOwn(keys,t?.sourceItemId)||Object.values(keys).includes(t?.generatorKey),matches=t=>Object.hasOwn(keys,t?.sourceItemId)&&(!t.generatorKey||t.generatorKey===keys[t.sourceItemId]);
  api.generatorKey=t=>matches(t)?t.reviewLocked?"":keys[t.sourceItemId]:owned(t)?"":oldKey(t);
  api.generate=(type,rank,offset,seed,variant=0)=>{
    if(!matches(type))return owned(type)?null:oldGenerate(type,rank,offset,seed,variant);if(type.reviewLocked)return null;offset??=0;
    if(![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw new RangeError("Invalid painted L prism difficulty or variant");
    const pool=variant%3,level=offset+1,q=presentation.render(type.sourceItemId,pool,level);if(q.sourceGeometryVerificationPending)return null;
    return {...q,answerVisual:`<div data-print-weight="compact">${q.answerVisual}</div>`,generator:keys[type.sourceItemId],levelRank:rank,generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${type.sourceItemId}:v${pool}`,
      difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,answerPageLayout:"two-column",variantProvenance:pool===0&&level===1?"source-values":"source-structure-variant",publisherAnswerVerified:false,handwrittenAnswerVerified:false};
  };
  for(const key of Object.values(keys))if(!api.names.includes(key))api.names.push(key);
  window.HSE_SOURCE_GRADE6_PAINTED_EXAMPLE3_QUESTIONS=Object.freeze({keys:Object.freeze(keys),registrationOnly:true});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-painted-color-classifier.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_EXPLORATION_MODELS=factory(root.HSE_SOURCE_GRADE6_PAINTED_COLOR_CLASSIFIER);
})(typeof window!=="undefined"?window:globalThis,function(classifier){
  "use strict";
  function freeze(v){if(v&&typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;}
  const sourceItemId="6-2-u3-e3-exploration",original=freeze([[4,3,0,0],[4,3,2,1],[4,3,2,2],[4,4,4,4]]);
  const change=(x,depth)=>original.map((row,d)=>row.map((h,c)=>h+Number(c===x&&d===depth)));
  const pools=freeze([original,change(0,3),change(3,3)]),palette=freeze({right:"blue",left:"blue",top:"blue",bottom:"blue",front:"blue",back:"blue"});
  const fittedCamera=freeze({u:[48.97383177231343,24.52726921794348,0.003591131183671033],v:[-0.03531324305519945,-22.094278294090326,-48.217754124862296]});
  const scale=-fittedCamera.v[2],projection=freeze({kind:"source-affine",horizontal:[fittedCamera.u[0]/scale,fittedCamera.u[2]/scale,-fittedCamera.u[1]/scale],vertical:[-fittedCamera.v[0]/scale,-fittedCamera.v[2]/scale,fittedCamera.v[1]/scale]});
  const faceColors=freeze([0xd2e8ef,0xd2e8ef,0xe9f3f5,0xd2e8ef,0xdceef2,0xd2e8ef]);
  function solve(variant=0){
    if(!Number.isSafeInteger(variant)||variant<0||variant>=3)throw new RangeError("Unverified painted exploration variant");
    const sourceHeights=pools[variant].map(row=>[...row]),heights=sourceHeights.slice().reverse().map(row=>[...row]),m=classifier.classify(heights,palette);
    if(m.histograms.painted[6]!==0)throw new Error("A six-face cube cannot fit the source answer table");
    return freeze({...m,sourceItemId,variant,sourceHeights,histogram:m.histograms.painted,layerGrids:m.layerGrids.painted,paintedFaces:m.colored.reduce((n,c)=>n+c.painted,0),projection,faceColors,
      sourceRef:{pdfPage:34,printedPage:36,printedItemLabel:"개념탐구 3",sourceSha256:"69035C63AD62DED1308E490D7073C7CE01F7D9887CFE338F3D88AAC10B9A6FAE",pageImageSha256:"b757334291f959be19a69754ba7b8dc0337f70ff76142af2962a6256e4809175"},
      conditionPolicy:{allColumnTopsShown:true,groundedColumns:true,hiddenGaps:false,hiddenExtraColumns:false,bottomFacesPainted:true,paintAfterStacking:true,contactsPainted:false,sealedCavities:false,sourceToRenderer:"[x,depth,up] -> [x,up,3-depth]"},
      sourceConditionsClarified:true,clarifiedConditionClauses:2,originalAnswerDeterminate:false,originalSourceReleaseStatus:"locked",requestedAnswerUnique:true,sourceGeometryVerificationPending:false,registrationOnly:true,publisherAnswerVerified:false,learnerReleaseVerified:false});
  }
  function rendererModel(variant=0){const model=solve(variant);return freeze({model,heights:model.heights,projection,faceColors,cubes(given){if(JSON.stringify(given)!==JSON.stringify(model.heights))throw new RangeError("Wrong exploration height grid");return model.cells;}});}
  return freeze({solve,rendererModel,pools,palette,fittedCamera,projection,faceColors,sourceItemId,registrationOnly:true});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-painted-exploration-models.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_EXPLORATION_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_PAINTED_EXPLORATION_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(models){
  "use strict";
  const sourceItemId="6-2-u3-e3-exploration",ids=Object.freeze([sourceItemId]);
  const learner_stage="초등 6학년 2학기 · 황소 심화 · 공간과 입체";
  const learnerConditions="모든 기둥의 윗면이 그림에 보입니다. 각 기둥은 같은 바닥에서부터 빈틈없이 쌓여 있습니다.";
  function freeze(value){
    if(value&&typeof value==="object"&&!Object.isFrozen(value)){
      Object.values(value).forEach(freeze);Object.freeze(value);
    }
    return value;
  }
  function generate(id,variant,level){
    if(id!==sourceItemId||!Number.isSafeInteger(variant)||variant<0||variant>2||!Number.isSafeInteger(level)||level<0||level>2)
      throw new RangeError("Invalid painted exploration source, variant or difficulty");
    const model=models.solve(variant),histogram=model.histogram.slice(0,6),solutionEquations=[];
    if(model.histogram.length!==7||model.histogram[6]!==0)throw new RangeError("Painted exploration requires the ordered 0-to-5 face bins");
    const math=value=>{solutionEquations.push(value);return `<span class="math-inline-expression">${value}</span>`;};
    let promptText=`다음 그림과 같이 쌓기나무를 쌓은 후, 바닥면을 포함한 모든 겉면에 페인트를 칠했습니다. 쌓기나무끼리 맞닿은 면에는 칠하지 않았습니다. ${learnerConditions} `;
    promptText+=level===0?"색칠한 면이 3개인 쌓기나무와 4개인 쌓기나무는 각각 몇 개인지 구하시오.":(level===2?"(1) ":"")+"색칠한 면의 수가 같은 쌓기나무는 각각 몇 개인지 표를 완성하시오.";
    const answer=level===0?[histogram[3],histogram[4]]:histogram.slice();
    const secondary=level===2?{kind:"all-painted-area",edge:2,answer:model.paintedFaces*4}:null;
    if(secondary)promptText+=" (2) 쌓기나무 한 모서리의 길이가 2 cm라면, 페인트를 칠한 면의 넓이는 모두 몇 cm²인지 구하시오.";
    let solution="층별 그림의 수는 색칠한 면 수입니다. 맞닿은 면은 빼고 바닥면은 셉니다. 같은 수를 층마다 세어 더합니다. ";
    const faceCounts=level===0?[3,4]:[0,1,2,3,4,5];
    solution+=faceCounts.map(face=>{
      const perLayer=model.layerGrids.map(matrix=>matrix.flat().filter(value=>value===face).length);
      return `${face}면: ${math(`${perLayer.join("+")}=${histogram[face]}개`)}.`;
    }).join(" ");
    if(secondary){
      const weighted=histogram.map((count,face)=>face*count).filter(Boolean).join("+");
      solution+=` 표의 면 수와 쌓기나무 수를 곱해 더하면 색칠한 작은 면은 ${math(`${weighted}=${model.paintedFaces}개`)}입니다. 한 면의 넓이는 ${math("2×2=4 cm²")}이므로 전체 넓이는 ${math(`${model.paintedFaces}×4=${secondary.answer} cm²`)}입니다.`;
    }
    return freeze({sourceItemId:id,variant,level,promptText,solution,answer,secondary,solutionEquations,histogram,model,
      resultContract:"ordered",learner_stage,learnerConditions,
      difficultyDesign:{mode:["easy","source","hard"][level],structuralChange:["3면과 4면의 두 종류만 분류합니다.","0면부터 5면까지 모두 분류하여 표를 완성합니다.","전체 분류표에서 색칠한 작은 면 수를 구한 뒤 한 면의 넓이를 곱합니다."][level],empiricallyCalibrated:false},
      conditionPolicy:model.conditionPolicy,sourceRef:model.sourceRef,requestedAnswerUnique:model.requestedAnswerUnique,
      sourceGeometryVerificationPending:model.sourceGeometryVerificationPending,sourceConditionsClarified:true,originalAnswerDeterminate:false,originalSourceReleaseStatus:"locked",
      sourceConditionProvenance:"explicit-learner-given-conditions",sourceExact:false,
      registrationOnly:true,learnerReleaseVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false});
  }
  return Object.freeze({generate,sourceItemIds:ids,learner_stage,learnerConditions,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-painted-exploration-contracts.js"),require("./source-6-2-painted-stacks-presentation.js"));
  else root.HSE_SOURCE_GRADE6_PAINTED_EXPLORATION_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_PAINTED_EXPLORATION_CONTRACTS,root.HSE_SOURCE_GRADE6_PAINTED_STACKS_PRESENTATION);
})(typeof window!=="undefined"?window:globalThis,function(contracts,shared){
  "use strict";
  function histogram(q,blank){
    return `<table class="source62-painted-histogram"><thead><tr>${q.histogram.map((_,face)=>`<th scope="col">${face}면</th>`).join("")}</tr></thead><tbody><tr>${q.histogram.map((count,face)=>`<td data-face-count="${face}">${blank?"":`${count}개`}</td>`).join("")}</tr></tbody></table>`;
  }
  function render(id,variant,level){
    const q=contracts.generate(id,variant,level);
    const layers=q.model.layerGrids.map((matrix,index)=>`<figure><figcaption>${index+1}층</figcaption>${shared.grid(matrix,"painted-faces",index+1)}</figure>`).join("");
    const primary=level===0?`3면 ${q.answer[0]}개, 4면 ${q.answer[1]}개`:q.histogram.map((count,face)=>`${face}면 ${count}개`).join(", ");
    const given=`<div class="source62-painted-given source62-m3-given source62-exploration-given" data-source="${id}"><button type="button" class="source62-m3-image-button" data-m3-figure="${variant}" data-source-figure-family="exploration" title="입체 그림 확대" aria-label="입체 그림 확대"><img src="./assets/source-6-2-painted-exploration/v${variant}-given.png" width="1280" height="1120" alt="각 기둥의 윗면과 쌓기나무의 층수가 보이는 입체" data-variant="${variant}" data-glyphless="true"></button>${level===0?"":histogram(q,true)}</div>`;
    return Object.freeze({...q,prompt:q.promptText+given,answer:q.secondary?`(1) ${primary}; (2) ${q.secondary.answer} cm²`:primary,
      answerVisual:`<div class="source62-painted-answer source62-exploration-answer" data-source="${id}">${histogram(q,false)}<div class="source62-painted-layers">${layers}</div></div>`,answerKeyVisual:true});
  }
  return Object.freeze({render,grid:shared.grid,align:shared.align,sourceItemIds:contracts.sourceItemIds,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api=window.HSE_GENERATORS,presentation=window.HSE_SOURCE_GRADE6_PAINTED_EXPLORATION_PRESENTATION;
  if(!api||!presentation)throw new Error("Painted exploration presentation must load first");
  const id="6-2-u3-e3-exploration",key="sourceGrade6SecondSpaceE3PaintedExploration";
  const keys=Object.freeze({[id]:key}),oldKey=api.generatorKey,oldGenerate=api.generate;
  const objectType=type=>type!==null&&typeof type==="object"&&!Array.isArray(type);
  const owned=type=>type?.sourceItemId===id||type?.generatorKey===key;
  const matches=type=>objectType(type)&&type.sourceItemId===id&&(type.generatorKey===undefined||type.generatorKey===key);
  api.generatorKey=type=>matches(type)?type.reviewLocked?"":key:owned(type)?"":oldKey.call(api,type);
  api.generate=function(type,rank,offset,seed,variant){
    if(!matches(type))return owned(type)?null:oldGenerate.apply(api,arguments);
    if(type.reviewLocked)return null;
    offset??=0;if(variant===undefined)variant=0;
    if(![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw new RangeError("Invalid painted exploration difficulty or variant");
    const pool=variant%3,level=offset+1,q=presentation.render(id,pool,level);
    if(q.sourceGeometryVerificationPending!==false||q.requestedAnswerUnique!==true||q.sourceConditionsClarified!==true||q.originalAnswerDeterminate!==false)return null;
    return {...q,answerVisual:`<div data-print-weight="${level===2?"regular":"compact"}">${q.answerVisual}</div>`,generator:key,levelRank:rank,
      generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${id}:v${pool}`,
      difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,answerPageLayout:"two-column",
      variantProvenance:pool===0&&level===1?"source-conditions-clarified":"source-conditions-clarified-variant",
      sourceConditionProvenance:"explicit-learner-given-conditions",sourceExact:false,
      registrationOnly:true,learnerReleaseVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false};
  };
  if(!api.names.includes(key))api.names.push(key);
  window.HSE_SOURCE_GRADE6_PAINTED_EXPLORATION_QUESTIONS=Object.freeze({keys,registrationOnly:true,learnerReleaseVerified:false});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.HSE_SOURCE_GRADE6_STACK_PATTERN_MODELS = factory();
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const copy = value => JSON.parse(JSON.stringify(value));
  function freeze(value) {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze); Object.freeze(value);
    }
    return value;
  }
  const fail = message => { throw new RangeError(message); };
  const isInteger = (value, min, max) => Number.isSafeInteger(value) && value >= min && value <= max;
  const verification = freeze({ registrationOnly: true, officialAnswerVerified: false, learnerReleaseVerified: false,
    renderedFidelityVerified: false, difficultyVerified: false, constructionConditionApproved: false });
  const patternConditionPolicy = freeze({
    sourceFirstThreeOnly: true, firstThreeForceUniqueFuture: false, plainConstructionWordingRequired: true,
    statement: "The source first three states suggest, but do not force, a unique future. Ambiguous future growth needs plain construction wording before any learner use.",
    hiddenBlocks: "Trace only the explicit source construction: fill each specified column from the ground, with no extra hidden columns, protrusions or cavities. Perspective drawings alone do not prove these assumptions.",
    answerBasis: "Conditional independent calculation; handwritten numbers are not official keys.",
    surfaceMeaning: "All exposed faces, including hole walls and occluded sides, not a fixed camera's visible faces. Exclude every ground-contact bottom face.",
    approvalBoundary: "No rendered fidelity, difficulty, official answer, construction adoption or learner release approval."
  });
  const viewConvention = freeze({ topRows: "back-to-front", topColumns: "left-to-right",
    heightMatrix: "H[z][column], with x = column + xOrigin", cubeCoordinates: "[x,y,z]; y is zero-based vertical height",
    layerNumber: "y + 1, counted from the ground", depthAxis: "z increases toward the front",
    supportedColumns: true, preserveEmptyRowsAndColumns: true, fixedOrientation: true,
    quotientByRotationOrReflection: false });
  function make(suffix, mode, stages, pdfPage, crop, cropSha256, cropXYWH, firstHeights, learnerRecipe) {
    const sourceItemId = `6-2-u3-e2-${suffix}`;
    return { sourceItemId, mode, pools: stages.map(n => ({ n })), variantCount: stages.length,
      supportedStageRange: { minimum: 1, maximum: Math.max(...stages) },
      sourceFirstThreeHeights: firstHeights, learnerRecipe, patternConditionPolicy, ...verification,
      source: { rawSourceItemId: sourceItemId, pdfPage, printedPage: pdfPage + 2,
        pdfSha256: "69035C63AD62DED1308E490D7073C7CE01F7D9887CFE338F3D88AAC10B9A6FAE",
        pdfHashBasis: "Independent source report; this pure model does not open the PDF.",
        pageImage: `pdf-${pdfPage}-printed-${pdfPage + 2}-source.png`,
        pageImageSha256: pdfPage === 32 ? "6B39C7FE96670285DED1F6980628F4F2DF3C7EDC9CC52C102BB24229A06EAF05" : "D5DC7DE2921D99B0253A0568160093DBD17078C02FDE89C1CE8979DB869D553D",
        cropFile: crop, cropSha256, cropXYWH,
        independentReportFile: "independent-pattern-review.md",
        independentReportSha256: "8140B3E7AC8200C9F7D15BE163A293AB7272F0C18AF088955A73ACCDAAD541E1",
        parentDirectSourceRecheck: "Separate parent crop inspection; not publisher answer verification.",
        firstStatesBasis: "Explicit source height transcriptions in the independent report, normalized to the stated axes." }
    };
  }
  const definitions = freeze([
    make("example-2", "t-layer-total-and-difference", [25,20,30], 32, "example2-2-original.png",
      "FFDD0604850EE125343A37D7879B7BEFD94128BE455A94BE84619E003D2D2ED0", [200,1370,1450,430],
      [[[1,1,1],[0,1,0]], [[1,2,2,2,1],[0,0,2,0,0],[0,0,1,0,0]],
        [[1,2,3,3,3,2,1],[0,0,0,3,0,0,0],[0,0,0,2,0,0,0],[0,0,0,1,0,0,0]]],
      ["Use as many layers as the stage number. On the top layer place three cubes in a line and one cube in front of the middle cube.",
        "For each layer below, fill the same positions as the layer above and extend each of the three arms by one cube. Continue down to the ground and place no other cubes."]),
    make("mission-1", "two-direction-stair-total", [5,4,6], 33, "mission1-original.png",
      "27910D959229ED790459CA4616EFA08A983AB9E3174BA2C30918EB8375DD437B", [166,270,780,670],
      [[[1]], [[2,2],[2,1]], [[3,3,3],[3,2,2],[3,2,1]]],
      ["Make a square base with as many cells along each side as the stage number. From the lowest front corner number both base edges, starting at one.",
        "For each position, use the larger of its two edge numbers as the column height. Fill every column from the ground without gaps and place no cubes elsewhere."]),
    make("mission-3", "border-checker-surface-minus-count", [10,8,12], 33, "mission3-original.png",
      "606FFE5D17DFFEDED10AC6C9F59B69FD33F4974C2050506755515CC756AB5A12", [115,1650,826,745],
      [[[1,1,1],[1,0,1],[1,1,1]],
        [[1,1,1,1,1],[1,0,1,0,1],[1,1,0,1,1],[1,0,1,0,1],[1,1,1,1,1]],
        [[1,1,1,1,1,1,1],[1,0,1,0,1,0,1],[1,1,0,1,0,1,1],[1,0,1,0,1,0,1],
          [1,1,0,1,0,1,1],[1,0,1,0,1,0,1],[1,1,1,1,1,1,1]]],
      ["Make a square height grid whose side length is twice the stage number plus one. Put one cube in each border cell.",
        "Inside the border alternate empty cells and single cubes in both directions, starting with an empty cell at the upper left of the interior. Rebuild this pattern at every stage; do not merely append a border to the old state.",
        "Count all faces not touching another cube, including sides facing holes, but none of the faces touching the ground. Subtract the cube-count number from the surface-area number; this is a numeric difference, not subtraction of physical units."])
  ]);
  const directions = freeze([["positiveX",1,0,0],["negativeX",-1,0,0],
    ["positiveY",0,1,0],["negativeY",0,-1,0],["positiveZ",0,0,1],["negativeZ",0,0,-1]]);
  function definitionFor(sourceItemId) {
    const definition = definitions.find(item => item.sourceItemId === sourceItemId);
    if (!definition) fail("Unsupported stack pattern source");
    return definition;
  }
  function validate(definition, condition) {
    if (!condition || typeof condition !== "object" || Array.isArray(condition) ||
      Reflect.ownKeys(condition).length !== 1 || !Object.hasOwn(condition,"n") ||
      !isInteger(condition.n,1,definition.supportedStageRange.maximum)) fail("Unsupported stack pattern stage or condition");
  }
  function heightGrid(definition, n) {
    if (definition.mode === "t-layer-total-and-difference") {
      const H = Array.from({length:n+1},() => Array(2*n+1).fill(0));
      for (let x=-n;x<=n;x++) H[0][x+n] = x === 0 ? n : n-Math.abs(x)+1;
      for (let z=1;z<=n;z++) H[z][n] = n-z+1;
      return { H, xOrigin: -n };
    }
    if (definition.mode === "two-direction-stair-total") {
      // Report coordinates i,j start at the lowest front corner: i=n-x, j=n-z.
      return { H: Array.from({length:n},(_,z) => Array.from({length:n},(_,x) => n-Math.min(x,z))), xOrigin: 0 };
    }
    const side = 2*n+1;
    return { H: Array.from({length:side},(_,z) => Array.from({length:side},(_,x) =>
      x === 0 || z === 0 || x === side-1 || z === side-1 || (x+z)%2 === 1 ? 1 : 0)), xOrigin: 0 };
  }
  function summarize(cubes, highest) {
    const occupied = new Set(cubes.map(cube => cube.join(",")));
    const layers = Array.from({length:highest},(_,i) => ({layer:i+1,cells:[],count:0}));
    const exposedByDirection = Object.fromEntries(directions.map(([name]) => [name,0]));
    let directedContacts=0, groundBottomFaces=0;
    for (const [x,y,z] of cubes) {
      layers[y].cells.push([x,z]); layers[y].count++;
      for (const [name,dx,dy,dz] of directions) {
        if (occupied.has([x+dx,y+dy,z+dz].join(","))) directedContacts++;
        else { exposedByDirection[name]++; if (dy === -1 && y === 0) groundBottomFaces++; }
      }
    }
    const allExposedFaces = Object.values(exposedByDirection).reduce((a,b) => a+b,0);
    return { layers, layerCounts: layers.map(layer => layer.count), surface: { exposedByDirection,
      sharedFacePairs: directedContacts/2, allExposedFaces, groundBottomFaces,
      exposedFacesExcludingAllBottom: allExposedFaces-groundBottomFaces } };
  }
  function formulas(definition, n) {
    if (definition.mode === "t-layer-total-and-difference") return {
      totalCubes: n*(3*n+5)/2, layerCounts: Array.from({length:n},(_,y) => 3*(n-y)+1),
      layerDifference: 3*(n-1), columnTotal: n+3*n*(n+1)/2,
      allExposedFaces: 3*n*n+13*n+2, exposedFacesExcludingAllBottom: 3*n*n+10*n+1 };
    if (definition.mode === "two-direction-stair-total") return {
      totalCubes: n*(n+1)*(4*n-1)/6, layerCounts: Array.from({length:n},(_,y) => n*n-y*y),
      columnTotal: Array.from({length:n},(_,i) => (i+1)*(2*i+1)).reduce((a,b) => a+b,0),
      allExposedFaces: 6*n*n, exposedFacesExcludingAllBottom: 5*n*n };
    const zeroCells = n*n+(n-1)*(n-1), totalCubes = 2*n*(n+3), sharedFacePairs = 12*n-4;
    return { totalCubes, layerCounts:[totalCubes], zeroCells, sharedFacePairs,
      rowTotal: 2*(2*n+1)+n*(n+1)+(n-1)*(n+2),
      allExposedFaces: 6*totalCubes-2*sharedFacePairs,
      exposedFacesExcludingAllBottom: totalCubes+4*(2*n+1)+4*zeroCells,
      sharedFaceSurfaceExcludingAllBottom: 5*totalCubes-2*sharedFacePairs,
      numericDifference: 4*(2*n+1)+4*zeroCells };
  }
  function build(sourceItemId, condition) {
    const definition = definitionFor(sourceItemId);
    validate(definition,condition);
    const { n } = condition, { H, xOrigin } = heightGrid(definition,n), cubes=[], columns=[];
    for (let z=0;z<H.length;z++) for (let column=0;column<H[z].length;column++) if (H[z][column]) {
      const x=column+xOrigin, height=H[z][column]; columns.push({x,z,height});
      for (let y=0;y<height;y++) cubes.push([x,y,z]);
    }
    const highest = Math.max(...columns.map(column => column.height)), summary=summarize(cubes,highest);
    if (definition.mode === "border-checker-surface-minus-count") {
      summary.surface.cubeEdgeLengthCm = 1;
      summary.surface.surfaceAreaExcludingAllBottomCm2 = summary.surface.exposedFacesExcludingAllBottom;
    }
    const totalCubes=cubes.length, firstLayerCount=summary.layerCounts[0], lastLayerCount=summary.layerCounts.at(-1);
    const layerDifference=firstLayerCount-lastLayerCount;
    const numericDifference=summary.surface.exposedFacesExcludingAllBottom-totalCubes;
    const expected=formulas(definition,n);
    const matches = totalCubes === expected.totalCubes &&
      summary.layerCounts.every((count,i) => count === expected.layerCounts[i]) &&
      summary.surface.allExposedFaces === expected.allExposedFaces &&
      summary.surface.exposedFacesExcludingAllBottom === expected.exposedFacesExcludingAllBottom;
    if (!matches) throw new Error("Stack pattern construction/formula mismatch");
    const answer = definition.mode === "t-layer-total-and-difference" ? { totalCubes,layerDifference } :
      definition.mode === "two-direction-stair-total" ? totalCubes : numericDifference;
    return freeze({ sourceItemId, mode:definition.mode, n, condition:copy(condition), sourceRef:definition.source,
      H, heights:H, xOrigin, zOrigin:0, columns, cubes, highest, totalCubes, ...summary,
      firstLayerCount, lastLayerCount, layerDifference, numericDifference, answer,
      formulaAudit:{expected,matches}, viewConvention, learnerRecipe:definition.learnerRecipe, patternConditionPolicy,
      answerStatus:"conditional-independent-calculation", uniqueRequestedNumericAnswerUnderConstruction:true,
      ...verification });
  }
  function solve(sourceItemId, variant = 0) {
    const definition = definitionFor(sourceItemId);
    if (!isInteger(variant,0,definition.variantCount-1)) fail("Unsupported stack pattern variant");
    return freeze({...build(sourceItemId,definition.pools[variant]),variant});
  }
  function firstStates(sourceItemId) {
    definitionFor(sourceItemId);
    return freeze([1,2,3].map(n => build(sourceItemId,{n})));
  }
  return freeze({ definitions, build, solve, firstStates, viewConvention, patternConditionPolicy, ...verification });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./source-6-2-stack-pattern-models.js"));
  else root.HSE_SOURCE_GRADE6_T_PATTERN_EXAMPLE2_CONTRACTS = factory(root.HSE_SOURCE_GRADE6_STACK_PATTERN_MODELS);
})(typeof window !== "undefined" ? window : globalThis, function (models) {
  "use strict";
  const sourceItemId = "6-2-u3-e2-example-2", sourceItemIds = Object.freeze([sourceItemId]);
  const learner_stage = "초등 6학년 2학기 · 황소 심화 · 공간과 입체";
  // Book p.34 gives only "규칙에 따라" plus the figure; the rule below is solution-only (풀이 기준), never learner prompt text.
  const learnerConditions = "규칙에 따라 쌓기나무를 쌓을 때, 물음에 답하시오.";
  const constructionRule = "모양의 차례와 같은 수의 층을 쌓습니다. 맨 위층은 세 개를 한 줄로 놓고 가운데 앞에 한 개를 붙입니다. 바로 아래층은 윗층의 자리를 모두 채우고 왼쪽·오른쪽·앞쪽 세 갈래 끝에 각각 한 개를 더 붙입니다. 1층까지 같은 방법으로 쌓고 그 밖에는 놓지 않습니다.";
  const easyStages = [3, 2, 1], modes = ["easy", "source", "hard"];
  const easyConditions = "그림에 보이는 첫 번째, 두 번째, 세 번째 T자 쌓기나무 모양 중에서 구하시오.";
  const structuralChanges = [
    "원문 첫 세 그림에 이미 보이는 모양 하나의 총개수만 구합니다.",
    "층별 개수를 스스로 구해 총개수와 1층에서 맨 위층의 개수를 뺀 차이를 구합니다.",
    "총개수와 층 차이를 구한 뒤, 맨 위 세 층을 모두 제거했을 때 남은 개수를 구합니다."
  ];
  function freeze(value) {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze); Object.freeze(value);
    }
    return value;
  }
  const sourcepolicy = freeze({
    originalSourceReleaseStatus: "locked", originalAnswerDeterminate: false,
    publisherAnswerVerified: false, handwrittenAnswerVerified: false, sourceExact: false,
    sourceFirstThreeOnly: true, firstThreeForceUniqueFuture: false,
    sourceConditionsClarified: true, sourceConditionProvenance: "explicit-learner-given-conditions",
    requestedAnswerUnique: true, uniqueRequestedNumericAnswerUnderConstruction: true,
    answerBasis: "conditional-independent-calculation", constructionConditionApproved: false,
    officialHumanApproval: false, registrationOnly: true, learnerReleaseVerified: false,
    productionLoaded: false, catalogUnlock: false, deployed: false,
    sourceEvidence: {
      reportFile: "independent-pattern-review.md", section: "4. 예제 2-2: T자 세 갈래 계단",
      reportSha256: "8140B3E7AC8200C9F7D15BE163A293AB7272F0C18AF088955A73ACCDAAD541E1",
      cropFile: "example2-2-original.png",
      cropSha256: "FFDD0604850EE125343A37D7879B7BEFD94128BE455A94BE84619E003D2D2ED0",
      pdfPage: 32, printedPage: 34, sourceFirstThreeTotals: [4, 11, 21],
      originalRequestedStage: 25,
      originalQuestionOrder: ["total-cubes", "ground-layer-minus-25th-layer"]
    },
    approvalBoundary: "Bounded local contracts only. The added construction determines the answers, not the original first three pictures. No publisher, handwriting, teacher, construction-adoption or release approval."
  });
  function generate(id, variant, level) {
    if (id !== sourceItemId || !Number.isSafeInteger(variant) || variant < 0 || variant > 2 ||
        !Number.isSafeInteger(level) || level < 0 || level > 2)
      throw new RangeError("Invalid T-pattern example-2 source, variant or difficulty");
    if (!models || typeof models.solve !== "function" || (level === 0 && typeof models.build !== "function"))
      throw new Error("Stack pattern models are required");
    const model = level === 0 ? freeze({ ...models.build(id, { n: easyStages[variant] }), variant }) : models.solve(id, variant);
    const stage = model.n, givenConditions = level === 0 ? easyConditions : learnerConditions;
    // Counts come from the reused voxel model, never its closed-form formula audit.
    const topDown = model.layers.slice().reverse().map(layer => ({ layer: layer.layer, count: layer.cells.length }));
    const counts = topDown.map(layer => layer.count), total = counts.reduce((sum, count) => sum + count, 0);
    const ground = counts.at(-1), top = counts[0], difference = ground - top;
    const solutionEquations = [];
    const math = equation => {
      solutionEquations.push(equation);
      return `<span class="math-inline-expression">${equation}</span>`;
    };
    let promptText = `${learnerConditions} `;
    const layerCue = null;
    if (level === 0) {
      promptText = `${givenConditions} ${stage}번째 모양의 쌓기나무는 모두 몇 개인지 구하시오.`;
    } else {
      promptText = level === 1 ? `규칙에 따라 쌓기나무를 쌓을 때, ${stage}번째 모양을 만드는 데 필요한 쌓기나무의 개수를 구하시오. 또, ${stage}번째 모양에서 1층에 놓여 있는 쌓기나무는 ${stage}층에 놓여 있는 쌓기나무보다 몇 개 더 많은지 구하시오.` : `${learnerConditions} \n(1) ${stage}번째 모양을 만드는 데 필요한 쌓기나무의 개수를 구하시오.\n(2) ${stage}번째 모양에서 1층에 놓여 있는 쌓기나무는 ${stage}층에 놓여 있는 쌓기나무보다 몇 개 더 많은지 구하시오.`;
      if (level === 2) promptText += `\n(3) ${stage}층부터 바로 아래의 두 층까지, 맨 위 세 층의 쌓기나무를 모두 제거하면 몇 개가 남는지 구하시오. 나머지 층의 쌓기나무는 그대로 둡니다.`;
    }
    let solution = `풀이 기준(그림에서 찾은 규칙): ${constructionRule} `;
    solution += "맨 위층은 한 줄의 세 개와 가운데 앞의 한 개로 이루어진 T자입니다. ";
    solution += `맨 위층의 개수는 ${math("3+1=4개")}입니다. 한 층 내려갈 때마다 세 갈래에 한 개씩 붙이므로 ${math("1+1+1=3개")}씩 늘어납니다. `;
    if (level === 0) {
      solutionEquations.length = 0;
      solution = `<p>그림에 보이는 ${stage}번째 T자 모양을 층별로 세어 더하면 ${math(`${counts.join("+")}=${total}개`)}입니다.</p>`;
    } else {
      // Pair actual layer counts from opposite ends, with an unpaired middle for odd stages.
      const pairCount = Math.floor(counts.length / 2), pairSum = counts[0] + counts.at(-1);
      solution += "맨 위층과 바닥층, 그 다음 윗층과 그 다음 아랫층을 차례로 짝지어 더합니다. ";
      for (let pair = 0; pair < pairCount; pair++) {
        const first = counts[pair], last = counts[counts.length - 1 - pair];
        if (first + last !== pairSum) throw new Error("T-pattern layer pairs must have equal sums");
        if (pair < 2) solution += `<p>${math(`${first}+${last}=${pairSum}개`)}.</p>`;
      }
      solution += `<p>모든 짝의 합이 ${pairSum}개로 같습니다. ${pairCount}쌍의 합은 ${math(`${pairSum}×${pairCount}=${pairSum * pairCount}개`)}입니다.</p>`;
      if (counts.length % 2) {
        const middle = counts[pairCount];
        solution += `<p>가운데 ${topDown[pairCount].layer}층의 ${middle}개를 더하면 ${math(`${pairSum * pairCount}+${middle}=${total}개`)}입니다.</p>`;
      } else solution += `<p>모든 층이 짝을 이루므로 총 ${total}개입니다.</p>`;
      solution += `<p>1층은 ${ground}개, ${stage}층은 ${top}개이므로 차이는 ${math(`${ground}-${top}=${difference}개`)}입니다.</p>`;
    }
    const answer = level === 0 ? [total] : [total, difference];
    const answerOrder = level === 0 ? ["total-cubes"] : ["total-cubes", "ground-layer-minus-top-layer"];
    let removedTopLayers = null;
    if (level === 2) {
      const rows = topDown.slice(0, 3), removed = rows.reduce((sum, row) => sum + row.count, 0), remaining = total - removed;
      removedTopLayers = { count: 3, rows, removed, remaining };
      solution += `<p>맨 위 세 층은 각각 ${rows.map(row => `${row.layer}층 ${row.count}개`).join(", ")}입니다. 제거하는 개수는 ${math(`${rows.map(row => row.count).join("+")}=${removed}개`)}입니다.</p>`;
      solution += `<p>남은 개수는 ${math(`${total}-${removed}=${remaining}개`)}입니다.</p>`;
      answer.push(remaining); answerOrder.push("remaining-after-removing-top-three-layers");
    }
    return freeze({
      sourceItemId: id, variant, level, model, promptText, answer, answerOrder, solution, solutionEquations,
      resultContract: "ordered", sourcepolicy, learner_stage, learnerConditions: givenConditions, layerCue, removedTopLayers,
      difficultyDesign: { mode: modes[level], structuralChange: structuralChanges[level], empiricallyCalibrated: false },
      learnerFit: {
        id: "learner-fit", learner_stage,
        criteria: ["language", "representations", "prerequisites", "reasoning-load", "response-mode"],
        prerequisites: ["층과 바닥의 구별", "쌓기나무 개수 세기", "자연수의 덧셈·뺄셈·곱셈"],
        reasoningLoad: ["이미 보이는 모양 하나를 세는 한 물음", "층별 개수 찾기와 짝짓기 합, 두 층의 차이", "짝짓기 합과 층 차이, 제거할 세 층 구별과 남은 개수"][level],
        responseMode: "ordered-integer-counts", responseCount: answer.length,
        evidenceFile: "source-6-2-t-pattern-example2-contracts-audit.js", humanReviewPending: true,
        empiricallyCalibrated: false
      },
      sourceRef: model.sourceRef, conditionPolicy: model.patternConditionPolicy,
      requestedAnswerUnique: true, uniqueRequestedNumericAnswerUnderConstruction: true,
      sourceConditionsClarified: true, sourceConditionProvenance: "explicit-learner-given-conditions",
      originalSourceReleaseStatus: "locked", originalAnswerDeterminate: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false, sourceExact: false,
      constructionConditionApproved: false, officialHumanApproval: false,
      registrationOnly: true, learnerReleaseVerified: false
    });
  }
  return freeze({ generate, sourceItemIds, learner_stage, learnerConditions, constructionRule, registrationOnly: true, learnerReleaseVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./source-6-2-t-pattern-example2-contracts.js"));
  else root.HSE_SOURCE_GRADE6_T_PATTERN_EXAMPLE2_PRESENTATION = factory(root.HSE_SOURCE_GRADE6_T_PATTERN_EXAMPLE2_CONTRACTS);
})(typeof window !== "undefined" ? window : globalThis, function (contracts) {
  "use strict";
  const escape = text => String(text).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

  function layerGeometry(model, layer) {
    const cells = model.layers[layer - 1].cells, size = 16, pad = 10;
    const minX = Math.min(...cells.map(([x]) => x)), maxX = Math.max(...cells.map(([x]) => x));
    const minZ = Math.min(...cells.map(([, z]) => z)), maxZ = Math.max(...cells.map(([, z]) => z));
    return { cells, size, pad, minX, minZ, width: (maxX - minX + 1) * size + 2 * pad, height: (maxZ - minZ + 1) * size + 2 * pad };
  }

  function layerSvg(q, layer) {
    if (!q || q.sourceItemId !== "6-2-u3-e2-example-2" || !Number.isSafeInteger(q.level) || q.level < 0 || q.level > 2 ||
        !q.model || q.model.sourceItemId !== q.sourceItemId || !Number.isSafeInteger(layer) ||
        !(q.level === 2 ? [1, q.model.n, q.model.n - 1, q.model.n - 2] : [1, q.model.n]).includes(layer))
      throw new RangeError("Unsupported T-pattern answer layer");
    const { cells, size, pad, minX, minZ, width, height } = layerGeometry(q.model, layer);
    // Model H rows run back-to-front; only exterior empty margins are cropped.
    return `<svg xmlns="http://www.w3.org/2000/svg" class="source62-t-pattern-grid" data-layer="${layer}" data-min-x="${minX}" data-min-z="${minZ}" data-orientation="back-to-front" role="img" aria-label="${layer}층의 T자 배열" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" style="background:#fff;--source62-t-pattern-grid-width:${width}px">${cells.map(([x, z]) => `<rect data-x="${x}" data-z="${z}" data-layer="${layer}" x="${pad + (x - minX) * size}" y="${pad + (z - minZ) * size}" width="${size}" height="${size}" fill="#fff" stroke="#000" stroke-width="1"/>`).join("")}</svg>`;
  }

  function layerFigure(q, layer) {
    const cells = q.model.layers[layer - 1].cells, removed = q.removedTopLayers?.rows.some(row => row.layer === layer) || false;
    const svg = layerSvg(q, layer), { width } = layerGeometry(q.model, layer);
    return `<figure class="source62-t-pattern-grid-figure${layer === 1 ? " source62-t-pattern-grid-ground" : ""}" data-removed="${removed}"><figcaption>${layer}층 · ${cells.length}개${removed ? " · 제거하는 층" : ""}</figcaption><button type="button" class="source62-m3-image-button source62-t-pattern-grid-button" data-m3-figure="${q.variant}" data-source-figure-family="t-pattern-layer" data-source-answer-layer="${layer}" data-source-difficulty-level="${q.level}" aria-label="${layer}층 그림 확대" title="${layer}층 그림 확대" style="--source62-t-pattern-grid-width:${width}px">${svg}</button></figure>`;
  }

  function render(id, variant, level) {
    const q = contracts.generate(id, variant, level);
    const text = q.promptText.split(/(?=\([123]\))/).map(escape).join("<br>");
    const given = `<div class="source62-t-pattern-given" data-source="${id}"><div class="source62-t-pattern-given-text">${text}</div><button type="button" class="source62-m3-image-button" data-m3-figure="${variant}" data-source-figure-family="t-pattern-example2" title="입체 그림 확대" aria-label="입체 그림 확대"><img src="./assets/source-6-2-t-pattern-example2/prefix-given.png" width="1600" height="523" alt="첫 번째, 두 번째, 세 번째 T자 쌓기나무 모양" data-glyphless="true"></button></div>`;
    const layers = [...new Set(level === 2 ? [1, q.model.n, q.model.n - 1, q.model.n - 2] : [1, q.model.n])];
    return Object.freeze({ ...q, prompt: given, answer: q.answer.map((count, index) => `(${index + 1})${count}개`).join(";"),
      answerVisual: `<div class="source62-t-pattern-answer" data-source="${id}">${layers.map(layer => layerFigure(q, layer)).join("")}</div>`, answerKeyVisual: true });
  }

  return Object.freeze({ render, layerSvg, sourceItemIds: contracts.sourceItemIds, registrationOnly: true, learnerReleaseVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api = window.HSE_GENERATORS, presentation = window.HSE_SOURCE_GRADE6_T_PATTERN_EXAMPLE2_PRESENTATION;
  if (!api || !presentation || typeof api.generatorKey !== "function" || typeof api.generate !== "function" || !Array.isArray(api.names))
    throw new Error("T-pattern example-2 presentation and generators must load first");
  const id = "6-2-u3-e2-example-2", key = "sourceGrade6SecondSpaceE2TPatternCount";
  const keys = Object.freeze({ [id]: key }), previousKey = api.generatorKey, previousGenerate = api.generate;
  const owned = type => type?.sourceItemId === id || type?.generatorKey === key;
  const matches = type => type !== null && typeof type === "object" && !Array.isArray(type) &&
    Object.hasOwn(type, "sourceItemId") && Object.hasOwn(type, "generatorKey") && type.sourceItemId === id && type.generatorKey === key;
  api.generatorKey = function (type) {
    return matches(type) ? type.reviewLocked ? "" : key : owned(type) ? "" : previousKey.apply(this, arguments);
  };
  api.generate = function (type, rank, offset, seed, variant) {
    if (!matches(type)) return owned(type) ? null : previousGenerate.apply(this, arguments);
    if (type.reviewLocked) return null;
    if (offset === undefined) offset = 0;
    if (variant === undefined) variant = 0;
    if (![-1, 0, 1].includes(offset) || !Number.isSafeInteger(variant) || variant < 0)
      throw new RangeError("Invalid T-pattern example-2 difficulty or variant");
    const pool = variant % 3, level = offset + 1, q = presentation.render(id, pool, level);
    const images = typeof q.prompt === "string" ? [...q.prompt.matchAll(/<img\b[^>]*>/gi)] : [];
    if (q.layerCue !== null || images.length !== 1 ||
        !images[0][0].includes('src="./assets/source-6-2-t-pattern-example2/prefix-given.png"') ||
        /<(?:table|svg)\b|math-inline-expression|data-source-answer-layer|source62-t-pattern-answer/i.test(q.prompt)) return null;
    if (q.sourceItemId !== id || q.variant !== pool || q.level !== level || q.sourceConditionsClarified !== true ||
        q.requestedAnswerUnique !== true || q.originalAnswerDeterminate !== false || q.originalSourceReleaseStatus !== "locked" ||
        q.sourceExact !== false || q.registrationOnly !== true || q.learnerReleaseVerified !== false ||
        q.publisherAnswerVerified !== false || q.handwrittenAnswerVerified !== false || q.officialHumanApproval !== false ||
        q.constructionConditionApproved !== false) return null;
    return { ...q, answerVisual: `<div data-print-weight="regular3">${q.answerVisual}</div>`, generator: key, levelRank: rank,
      generationMode: "fixed-verified-pool", verifiedVariantCount: 3, verifiedVariantTarget: 3,
      verifiedPoolIndex: pool, verifiedVariantId: `${id}:v${pool}`,
      difficultyLevel: level, difficultyRank: level, difficultyOffset: offset, sourceDifficultyRank: 1,
      answerPageLayout: "two-column", variantProvenance: pool === 0 && level === 1 ? "source-conditions-clarified" : "source-conditions-clarified-variant",
      sourceConditionProvenance: "explicit-learner-given-conditions", sourceExact: false,
      officialAnswerVerified: false, registrationOnly: true, learnerReleaseVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false };
  };
  if (!api.names.includes(key)) api.names.push(key);
  window.HSE_SOURCE_GRADE6_T_PATTERN_EXAMPLE2_QUESTIONS = Object.freeze({ keys, registrationOnly: true, learnerReleaseVerified: false });
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory(require("./source-6-2-stack-pattern-models.js"));
  else root.HSE_SOURCE_GRADE6_STAIR_MISSION1_CONTRACTS = factory(root.HSE_SOURCE_GRADE6_STACK_PATTERN_MODELS);
})(typeof window !== "undefined" ? window : globalThis, function (models) {
  "use strict";
  const sourceItemId = "6-2-u3-e2-mission-1", sourceItemIds = Object.freeze([sourceItemId]);
  const learner_stage = "초등 6학년 2학기 · 황소 심화 · 공간과 입체";
  const learnerConditions = "첫째 모양은 쌓기나무 한 개입니다. 다음 모양은 앞쪽의 낮은 계단을 그대로 두고 뒤쪽 두 변에 각각 한 줄씩 기둥을 붙여 바닥을 정사각형으로 만듭니다. 새 기둥의 높이는 그 모양의 차례와 같습니다. 각 기둥은 바닥부터 빈틈없이 쌓고 그 밖에는 놓지 않습니다.";
  const sourceConditions = "다음과 같은 규칙으로 쌓기나무를 쌓으려고 합니다.";
  const stages = [5, 4, 6], modes = ["easy", "source", "hard"];
  const easyStages = [3, 2, 1];
  const easyConditions = "그림에 보이는 첫째, 둘째, 셋째 계단 모양 중에서 구하시오.";
  const structuralChanges = [
    "원문 첫 세 그림에 이미 보이는 모양 하나의 총개수만 구합니다.",
    "층별 개수를 스스로 찾아 총개수만 구합니다.",
    "총개수와 맨 위 두 층을 모두 제거한 뒤 남은 개수를 구합니다. 남은 쌓기나무는 옮기지 않습니다."
  ];
  function freeze(value) {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze); Object.freeze(value);
    }
    return value;
  }
  const sum = values => values.reduce((total, value) => total + value, 0);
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
      reportFile: "independent-pattern-review.md", section: "5. Mission 1: 두 방향으로 올라가는 안쪽 계단",
      reportSha256: "8140B3E7AC8200C9F7D15BE163A293AB7272F0C18AF088955A73ACCDAAD541E1",
      cropFile: "mission1-original.png",
      cropSha256: "27910D959229ED790459CA4616EFA08A983AB9E3174BA2C30918EB8375DD437B",
      pdfPage: 33, printedPage: 35,
      sourceFirstThreeHeights: [[[1]], [[2, 2], [2, 1]], [[3, 3, 3], [3, 2, 2], [3, 2, 1]]],
      sourceFirstThreeTotals: [1, 7, 22], originalRequestedStage: 5,
      originalQuestionOrder: ["total-cubes"]
    },
    approvalBoundary: "Bounded local contracts only. Explicit added conditions determine the answers; the original first three pictures do not force a unique future. No publisher, handwritten, official, teacher, construction-adoption or release approval."
  });
  function generate(id, variant, level) {
    if (id !== sourceItemId || !Number.isSafeInteger(variant) || variant < 0 || variant > 2 ||
        !Number.isSafeInteger(level) || level < 0 || level > 2)
      throw new RangeError("Invalid stair mission-1 source, variant or difficulty");
    if (!models || typeof models.solve !== "function" || (level === 0 && typeof models.build !== "function"))
      throw new Error("Stack pattern models are required");
    const stage = level === 0 ? easyStages[variant] : stages[variant];
    const model = level === 0 ? freeze({ ...models.build(id, { n: stage }), variant }) : models.solve(id, variant);
    const givenConditions = level === 0 ? easyConditions : level === 1 ? sourceConditions : learnerConditions;
    if (model.mode !== "two-direction-stair-total" || model.n !== stage)
      throw new Error("Unexpected stair mission-1 model");
    // Derive all counts from actual cells/voxels, not the model's answer or formula fields.
    const rows = model.layers.map(layer => ({ layer: layer.layer, count: layer.cells.length }));
    const counts = rows.map(row => row.count), total = sum(counts);
    const occupied = new Set(model.cubes.map(cube => cube.join(",")));
    const missingLayers = rows.map(row => {
      const cells = [];
      for (let x = 0; x < stage; x++) for (let z = 0; z < stage; z++) {
        if (!occupied.has([x, row.layer - 1, z].join(","))) cells.push([x, z]);
      }
      return { layer: row.layer, side: row.layer - 1, count: cells.length };
    });
    const missing = sum(missingLayers.map(row => row.count));
    const volumeSubtraction = { fullCubeCount: total + missing, missingLayers, missing, total };
    const layerCue = null;
    let promptText = level === 1 ? `${givenConditions} 규칙을 찾아보고 ${stage}번째 모양을 쌓는 데 필요한 쌓기나무는 모두 몇 개인지 구하시오.` : `${givenConditions} ${stage}번째 모양에 대하여 `;
    if (level === 0) promptText += "쌓기나무는 모두 몇 개인지 구하시오.";
    else if (level === 2) promptText += `다음 물음에 답하시오.\n(1) 쌓기나무는 모두 몇 개인지 구하시오.\n(2) ${stage}층과 ${stage - 1}층, 맨 위 두 층의 쌓기나무를 모두 제거하면 몇 개가 남는지 구하시오. 남은 쌓기나무는 옮기지 않습니다.`;
    const solutionEquations = [], alternateSolutionEquations = [];
    const inlineMath = stream => equation => {
      stream.push(equation);
      return `<span class="math-inline-expression">${equation}</span>`;
    };
    const math = inlineMath(solutionEquations), alternateMath = inlineMath(alternateSolutionEquations);
    // Source level keeps the book wording; the rule the learner discovers is stated in the solution.
    let solution = level === 1 ? `<p>규칙: ${learnerConditions}</p>` : "";
    solution += "<p>각 층은 정사각형 바닥의 칸에서 앞 모서리 쪽 빈 칸을 빼어 셉니다.</p>";
    rows.forEach(row => {
      const empty = missingLayers[row.layer - 1];
      const expression = empty.count === 0 ? `${stage}×${stage}` : `${stage}×${stage}-${empty.side}×${empty.side}`;
      solution += `<p>${row.layer}층: ${math(`${expression}=${row.count}개`)}.</p>`;
    });
    solution += `<p>모든 층을 더하면 ${math(`${counts.join("+")}=${total}개`)}입니다.</p>`;
    let alternateSolution = `<p>다르게 세면, 빈 곳까지 채운 정육면체는 ${alternateMath(`${stage}×${stage}×${stage}=${volumeSubtraction.fullCubeCount}개`)}입니다.</p>`;
    const holes = missingLayers.filter(row => row.count > 0);
    alternateSolution += holes.length ? `<p>층별 빈 곳은 ${holes.map(row => alternateMath(`${row.side}×${row.side}×1=${row.count}개`)).join(", ")}입니다.</p>` : "<p>빈 곳은 없습니다.</p>";
    alternateSolution += `<p>빈 곳의 합은 ${alternateMath(`${holes.map(row => row.count).join("+") || "0"}=${missing}개`)}이므로 ${alternateMath(`${volumeSubtraction.fullCubeCount}-${missing}=${total}개`)}입니다.</p>`;
    const answer = [total], answerOrder = ["total-cubes"];
    let removedTopLayers = null;
    if (level === 2) {
      const topRows = rows.slice(-2).reverse(), removed = sum(topRows.map(row => row.count));
      const remainingCubes = model.cubes.filter(([, y]) => y < stage - 2);
      const removedCubes = model.cubes.filter(([, y]) => y >= stage - 2);
      const remaining = sum(counts.slice(0, -2));
      removedTopLayers = { count: 2, rows: topRows, removed, remaining, removedCubes, remainingCubes, moves: [] };
      solution += `<p>맨 위 두 층에서 ${math(`${topRows.map(row => row.count).join("+")}=${removed}개`)}를 제거합니다.</p>`;
      solution += `<p>남은 개수는 ${math(`${total}-${removed}=${remaining}개`)}입니다.</p>`;
      answer.push(remaining); answerOrder.push("remaining-after-removing-top-two-layers");
    }
    return freeze({
      sourceItemId: id, variant, level, model, promptText, answer, answerOrder,
      resultContract: "ordered", solution, solutionEquations, alternateSolution, alternateSolutionEquations,
      alternateSolutionAudience: "private-reviewer", volumeSubtraction,
      sourcepolicy, learner_stage, learnerConditions: givenConditions, layerCue, removedTopLayers,
      difficultyDesign: { mode: modes[level], structuralChange: structuralChanges[level], empiricallyCalibrated: false },
      learnerFit: {
        id: "learner-fit", learner_stage,
        criteria: ["language", "representations", "prerequisites", "reasoning-load", "response-mode"],
        prerequisites: ["층과 바닥의 구별", "두 수의 크기 비교", "쌓기나무 개수 세기", "자연수의 덧셈·뺄셈·곱셈"],
        reasoningLoad: ["이미 보이는 모양 하나를 세는 한 물음", "층별 빈 칸을 찾아 전체 개수를 더하는 한 물음", "전체 개수와 제거할 두 층을 구별하여 남은 개수 구하기"][level],
        responseMode: "ordered-integer-counts", responseCount: answer.length,
        evidenceFile: "source-6-2-stair-mission1-contracts-audit.js", humanReviewPending: true,
        empiricallyCalibrated: false
      },
      sourceRef: model.sourceRef, conditionPolicy: model.patternConditionPolicy,
      sourceExact: false, originalAnswerDeterminate: false, originalSourceReleaseStatus: "locked",
      publisherAnswerVerified: false, handwrittenAnswerVerified: false, officialAnswerVerified: false,
      requestedAnswerUniqueUnderExplicitConstruction: true,
      requestedAnswerUnique: true, uniqueRequestedNumericAnswerUnderConstruction: true,
      sourceConditionsClarified: true, sourceConditionProvenance: "explicit-learner-given-conditions",
      constructionConditionApproved: false, officialHumanApproval: false,
      registrationOnly: true, learnerReleaseVerified: false,
      productionLoaded: false, catalogUnlock: false, deployed: false
    });
  }
  return freeze({ generate, sourceItemIds, learner_stage, learnerConditions, sourceConditions, registrationOnly: true, learnerReleaseVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
  "use strict";
  if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-stair-mission1-contracts.js"));
  else root.HSE_SOURCE_GRADE6_STAIR_MISSION1_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_STAIR_MISSION1_CONTRACTS);
})(typeof window!=="undefined"?window:globalThis,function(contracts){
  "use strict";
  const id="6-2-u3-e2-mission-1";
  const escape=text=>String(text).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  function layerSvg(q,layer){
    if(q.sourceItemId!==id||!Number.isSafeInteger(layer)||layer<1||layer>q.model.n)throw new RangeError("Unsupported stair layer");
    const size=24,pad=8,side=q.model.n*size+2*pad,cells=q.model.layers[layer-1].cells;
    return `<svg xmlns="http://www.w3.org/2000/svg" class="source62-stair1-grid" data-layer="${layer}" data-orientation="back-to-front" viewBox="0 0 ${side} ${side}" width="${side}" height="${side}" role="img" aria-label="${layer}층의 쌓기나무 배열">${cells.map(([x,z])=>`<rect data-x="${x}" data-z="${z}" x="${pad+x*size}" y="${pad+z*size}" width="${size}" height="${size}" fill="#fff" stroke="#000" stroke-width="1"/>`).join("")}</svg>`;
  }
  function render(sourceId,variant,level){
    const q=contracts.generate(sourceId,variant,level),text=q.promptText.split(/\n|(?=\([12]\))/g).filter(Boolean).map(escape).join("<br>");
    const layers=q.model.layers.map(row=>`<figure data-layer="${row.layer}" data-removed="${Boolean(q.removedTopLayers?.rows.some(r=>r.layer===row.layer))}"><figcaption>${row.layer}층 · ${row.count}개${q.removedTopLayers?.rows.some(r=>r.layer===row.layer)?" · 제거":""}</figcaption><button type="button" class="source62-m3-image-button source62-stair1-grid-button" data-m3-figure="${variant}" data-source-figure-family="stair-mission1-layer" data-source-answer-layer="${row.layer}" data-source-difficulty-level="${level}" title="${row.layer}층 그림 확대" aria-label="${row.layer}층 그림 확대">${layerSvg(q,row.layer)}</button></figure>`).join("");
    return Object.freeze({...q,prompt:`<div class="source62-stair1-given" data-source="${id}">${text}<button type="button" class="source62-m3-image-button" data-m3-figure="${variant}" data-source-figure-family="stair-mission1" title="입체 그림 확대" aria-label="입체 그림 확대"><img class="source62-stair1-prefix" src="./assets/source-6-2-stair-mission1/prefix-given.png" width="1600" height="852" alt="낮은 앞 모서리를 보존한 첫째, 둘째, 셋째 계단 모양" data-glyphless="true"></button></div>`,
      answer:q.answer.map((n,index)=>`${q.answer.length>1?`(${index+1}) `:""}${n}개`).join("; "),
      answerVisual:`<div class="source62-stair1-answer" data-source="${id}">${layers}</div>`,answerKeyVisual:true});
  }
  return Object.freeze({render,layerSvg,sourceItemIds:contracts.sourceItemIds,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";
  const api=window.HSE_GENERATORS,presentation=window.HSE_SOURCE_GRADE6_STAIR_MISSION1_PRESENTATION;
  if(!api||!presentation||typeof api.generatorKey!=="function"||typeof api.generate!=="function"||!Array.isArray(api.names))
    throw new Error("Stair mission-1 presentation and generators must load first");
  const id="6-2-u3-e2-mission-1",key="sourceGrade6SecondSpaceE2StairCount";
  const previousKey=api.generatorKey,previousGenerate=api.generate;
  const owned=type=>type?.sourceItemId===id||type?.generatorKey===key;
  const matches=type=>type!==null&&typeof type==="object"&&!Array.isArray(type)&&Object.hasOwn(type,"sourceItemId")&&Object.hasOwn(type,"generatorKey")&&type.sourceItemId===id&&type.generatorKey===key;
  api.generatorKey=function(type){return matches(type)?type.reviewLocked?"":key:owned(type)?"":previousKey.apply(this,arguments);};
  api.generate=function(type,rank,offset,seed,variant){
    if(!matches(type))return owned(type)?null:previousGenerate.apply(this,arguments);
    if(type.reviewLocked)return null;
    if(offset===undefined)offset=0;
    if(variant===undefined)variant=0;
    if(![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw new RangeError("Invalid stair mission-1 difficulty or variant");
    const pool=variant%3,level=offset+1,q=presentation.render(id,pool,level);
    const images=typeof q.prompt==="string"?[...q.prompt.matchAll(/<img\b[^>]*>/gi)]:[];
    if(q.layerCue!==null||images.length!==1||
      !images[0][0].includes('src="./assets/source-6-2-stair-mission1/prefix-given.png"')||
      /<(?:table|svg)\b|math-inline-expression|data-source-answer-layer|source62-stair1-answer/i.test(q.prompt))return null;
    if(q.sourceItemId!==id||q.variant!==pool||q.level!==level||q.requestedAnswerUnique!==true||q.sourceConditionsClarified!==true||
      q.sourceExact!==false||q.originalAnswerDeterminate!==false||q.originalSourceReleaseStatus!=="locked"||
      q.registrationOnly!==true||q.learnerReleaseVerified!==false||q.officialAnswerVerified!==false||
      q.officialHumanApproval!==false||q.publisherAnswerVerified!==false||q.handwrittenAnswerVerified!==false||q.constructionConditionApproved!==false)return null;
    return {...q,answerVisual:`<div data-print-weight="regular3">${q.answerVisual}</div>`,generator:key,levelRank:rank,
      generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${id}:v${pool}`,
      difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,answerPageLayout:"two-column",
      variantProvenance:pool===0&&level===1?"source-conditions-clarified":"source-conditions-clarified-variant",
      sourceConditionProvenance:"explicit-learner-given-conditions",registrationOnly:true,learnerReleaseVerified:false,officialAnswerVerified:false};
  };
  if(!api.names.includes(key))api.names.push(key);
  window.HSE_SOURCE_GRADE6_STAIR_MISSION1_QUESTIONS=Object.freeze({keys:Object.freeze({[id]:key}),registrationOnly:true,learnerReleaseVerified:false});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
