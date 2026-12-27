
try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory();else root.HSE_SOURCE_GRADE6_OPPOSITE_REMOVAL_ASSETS=factory();})(typeof window!=="undefined"?window:globalThis,function(){"use strict";const assets=[{"file":"v0-given.png","variant":0,"kind":"given","width":1600,"height":1600,"sha256":"c57767156c36ebde5bbbf04dbfa0b3a78787367db75011686118105d3f00add4","sourceItemId":"6-2-u3-e4-example-3","positionsPreserved":true,"heightColumnCompressionUsed":false},{"file":"v0-after-two-directions.png","variant":0,"kind":"after-two-directions","width":1600,"height":1600,"sha256":"4eea9a735d322b05f97cc47f5450a38d265903229fcad76396a272d82b31bbeb","sourceItemId":"6-2-u3-e4-example-3","positionsPreserved":true,"heightColumnCompressionUsed":false},{"file":"v0-after-three-directions.png","variant":0,"kind":"after-three-directions","width":1600,"height":1600,"sha256":"b432e7a7259f2e6695a997421856a4fda143a8c3b60fecf85f1740a45bc66e85","sourceItemId":"6-2-u3-e4-example-3","positionsPreserved":true,"heightColumnCompressionUsed":false},{"file":"v1-given.png","variant":1,"kind":"given","width":1600,"height":1600,"sha256":"a3f3ff2b2df7551b9b3cb1aa405f52827684a357154c13dda311a07a266aab9a","sourceItemId":"6-2-u3-e4-example-3","positionsPreserved":true,"heightColumnCompressionUsed":false},{"file":"v1-after-two-directions.png","variant":1,"kind":"after-two-directions","width":1600,"height":1600,"sha256":"30b6e17f8de262e127cb7e68bdc4faeb33a92854d7e041c9945d17551b735dc6","sourceItemId":"6-2-u3-e4-example-3","positionsPreserved":true,"heightColumnCompressionUsed":false},{"file":"v1-after-three-directions.png","variant":1,"kind":"after-three-directions","width":1600,"height":1600,"sha256":"90c028cf77f2713323411039191f57f9a22b19c8c83c9990095f1f7b28a55872","sourceItemId":"6-2-u3-e4-example-3","positionsPreserved":true,"heightColumnCompressionUsed":false},{"file":"v2-given.png","variant":2,"kind":"given","width":1600,"height":1600,"sha256":"2460f75a5ca4dceb652b84d5c58cd38fe986456d3aa7015f24418b3fdbbff825","sourceItemId":"6-2-u3-e4-example-3","positionsPreserved":true,"heightColumnCompressionUsed":false},{"file":"v2-after-two-directions.png","variant":2,"kind":"after-two-directions","width":1600,"height":1600,"sha256":"9ef177e6e7054795169dd3676635618fa91beff1c96a48595820b01b1f539a06","sourceItemId":"6-2-u3-e4-example-3","positionsPreserved":true,"heightColumnCompressionUsed":false},{"file":"v2-after-three-directions.png","variant":2,"kind":"after-three-directions","width":1600,"height":1600,"sha256":"72b47b449f0837ea311338bc67b626cc576b1b3e144bf6c9789f44e5ad16a7a1","sourceItemId":"6-2-u3-e4-example-3","positionsPreserved":true,"heightColumnCompressionUsed":false}];assets.forEach(Object.freeze);Object.freeze(assets);return Object.freeze({assets,image:file=>assets.find(a=>a.file===file)||null,registrationOnly:true,learnerReleaseVerified:false});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-opposite-removal-models.js"));
 else root.HSE_SOURCE_GRADE6_OPPOSITE_REMOVAL_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_OPPOSITE_REMOVAL_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(models){
 "use strict";
 const freeze=value=>{if(value&&typeof value==="object"&&!Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
 const math=expression=>`<span class="math-inline-expression" style="white-space:nowrap;color:#000">${expression}</span>`;
 function generate(id,variant,level){
  const model=models.solve(id,variant,level),easy=level===0,hard=level===2;
  const scope=easy?"윗면과 오른쪽 면에 보이는 검은색 칸에서만":"그림에 보이는 모든 검은색 칸에서";
  const bookSource=variant===0&&level===1,conventions="쌓기나무는 빈틈없이 쌓여 있고, 색칠한 칸에서 그 면에 수직인 방향으로 반대편 끝까지 빼냅니다. 남은 쌓기나무는 옮기지 않습니다.";
  let promptText=bookSource?"크기가 같은 정육면체 모양의 쌓기나무를 쌓아서 큰 정육면체를 만들었습니다. 색칠한 부분의 쌓기나무를 반대편 끝까지 모두 뺀다면 남아 있는 쌓기나무는 모두 몇 개입니까?":`같은 크기의 쌓기나무를 빈틈없이 쌓아 그림과 같은 정육면체를 만들었습니다. ${scope} 각 면에 수직인 방향으로 반대쪽 끝까지 쌓기나무를 모두 빼냅니다. `;
  if(!bookSource)promptText+=hard?"(1) 남은 쌓기나무는 모두 몇 개인지 구하시오. (2) 서로 다른 두 방향 이상에서 빼내는 줄이 겹치는 자리에 있던 쌓기나무는 모두 몇 개인지 구하시오.":"남은 쌓기나무는 모두 몇 개인지 구하시오.";
  if(!bookSource)promptText+=" (남은 쌓기나무는 옮기지 않습니다.)";
  const remainingEquation=`${model.layers.map(row=>row.remaining.length).join("+")}=${model.remainingCount}`;
  const removedEquation=`${model.totalCount}-${model.removedCount}=${model.remainingCount}`;
  const overlapEquation=`${model.layers.map(row=>row.overlapping.length).join("+")}=${model.overlapCount}`;
  const equations=[remainingEquation,removedEquation,...(hard?[overlapEquation]:[])];
  const solutionText=(bookSource?`<p>풀이 기준: ${conventions}</p>`:"")+`<p>각 층에서 남은 쌓기나무를 세어 더하면 ${math(remainingEquation)}개입니다.</p>`+
   `<p>빼낸 쌓기나무가 겹치는 자리는 한 번만 세어야 합니다. 처음 개수에서 빼낸 개수를 빼도 ${math(removedEquation)}개입니다.</p>`+
   (hard?`<p>두 방향 이상이 겹친 자리도 한 번씩만 세면 ${math(overlapEquation)}개입니다.</p>`:"");
  return freeze({sourceItemId:id,variant,level,model,promptText,answer:model.answer,answerUnit:"개",
   answerOrder:hard?["remaining","removed-by-at-least-two-directions"]:["remaining"],solutionText,solutionEquations:equations.map(math),
   studentGiven:{promptText,solidFilled:true,paintedFaces:model.faces,activeDirections:model.axes,responseLayers:[],layerCue:null},
   responseLayers:[],requiresLayerDrawing:false,layerCue:null,sourceConditionsClarified:true,requestedAnswerUnique:true,
   conditionScope:model.conditionScope,requiresOriginalReview:true,originalSourceReleaseStatus:"locked",sourceExact:false,
   publisherAnswerVerified:false,officialAnswerVerified:false,handwrittenAnswerVerified:false,humanApproved:false,
   learnerReleaseVerified:false,empiricallyCalibrated:false,registrationOnly:true,
   learner_stage:"초등 6학년 2학기 · 황소 심화 · 공간과 입체",
   structuralFingerprint:`opposite-removal:${JSON.stringify(model.axes.map(axis=>[axis,model.faces[axis]]))}:${hard?"remaining-and-overlap":"remaining"}`,
   difficultyDesign:{mode:["easy","source","hard"][level],sourceReferenceLevel:1,sourceGeometryMatches:variant===0,
    authoredCandidate:true,adoptionStatus:"pending",empiricallyCalibrated:false,
    problemView:"source-solid-with-painted-face-cells-only",
    structuralChange:["두 방향에서 빼내는 줄의 겹침을 구별합니다.","세 방향에서 빼낸 자리를 한 번씩 세어 남은 개수를 구합니다.","남은 개수와 두 방향 이상이 겹친 자리의 개수를 따로 구합니다."][level]}});
 }
 return freeze({generate,sourceItemId:models.sourceItemId,sourceItemIds:models.sourceItemIds,pool:models.pool});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-opposite-removal-contracts.js"),()=>require("./source-6-2-opposite-removal-assets.js"));
 else root.HSE_SOURCE_GRADE6_OPPOSITE_REMOVAL_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_OPPOSITE_REMOVAL_CONTRACTS,()=>root.HSE_SOURCE_GRADE6_OPPOSITE_REMOVAL_ASSETS);
})(typeof window!=="undefined"?window:globalThis,function(contracts,getAssets){
 "use strict";
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 function layerSvg(q,row,kind){
  if(!q||q.sourceItemId!==contracts.sourceItemId||!["remaining","overlapping"].includes(kind)||
   !Number.isSafeInteger(row?.layer)||q.model.layers[row.layer-1]!==row||kind==="overlapping"&&q.level!==2)throw new RangeError("Invalid opposite-removal answer layer");
  const selected=new Set(row[kind].map(c=>c.join(","))),unit=24,pad=8,size=q.model.n*unit+2*pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" data-layer="${row.layer}" data-kind="${kind}" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="${row.layer}층에서 ${kind==="remaining"?"남은 자리":"두 방향 이상이 겹친 자리"}">${row.cells.map(([x,z])=>`<rect data-x="${x}" data-z="${z}" data-selected="${selected.has([x,z].join(","))}" x="${pad+x*unit}" y="${pad+(q.model.n-1-z)*unit}" width="${unit}" height="${unit}" fill="${selected.has([x,z].join(","))?"#cedfcf":"#fff"}" stroke="#111" stroke-width="1"/>`).join("")}</svg>`;
 }
 function layers(q,kind){return q.model.layers.slice().reverse().map(row=>`<figure><figcaption>${row.layer}층</figcaption>${layerSvg(q,row,kind)}<figcaption>${row[kind].length}개</figcaption></figure>`).join("");}
 function render(id,variant,level){
  const q=contracts.generate(id,variant,level),answer=Array.isArray(q.answer)?q.answer.map((n,i)=>`(${i+1}) ${n}개`).join("; "):`${q.answer}개`;
  const image=(phase,label)=>`<button type="button" class="source62-m3-image-button" data-m3-figure="${variant}" data-source-figure-family="opposite-removal" data-source-figure-phase="${phase}" data-source-difficulty-level="${level}" title="입체 그림 확대" aria-label="입체 그림 확대"><img src="./assets/source-6-2-opposite-removal/v${variant}-${phase}.png" width="1600" height="1600" alt="${escape(label)}"></button>`;
  return Object.freeze({...q,answer,prompt:`<div class="source62-opposite-removal-given"><p>${escape(q.promptText)}</p><div class="source62-opposite-removal-solid">${image("given","윗면과 앞면, 오른쪽 면의 일부 칸을 검게 칠한 정육면체")}</div></div>`,
   answerVisual:`<div class="source62-opposite-removal-answer"><div class="source62-opposite-removal-solid">${image(level===0?"after-two-directions":"after-three-directions","남은 쌓기나무를 원래 자리에서 나타낸 모양")}</div><div class="source62-opposite-removal-layers">${layers(q,"remaining")}</div>${level===2?`<p>서로 다른 두 방향 이상에서 빼낸 줄이 겹친 자리</p><div class="source62-opposite-removal-layers">${layers(q,"overlapping")}</div>`:""}</div>`,
   solution:q.solutionText,answerKeyVisual:true});
 }
 function zoomFigure(variant,level,phase,role){
  if(!Number.isSafeInteger(variant)||variant<0||variant>2||!Number.isSafeInteger(level)||level<0||level>2||!["problem","teacher"].includes(role)||
   phase!==(role==="problem"?"given":level===0?"after-two-directions":"after-three-directions"))throw new RangeError("Invalid removal zoom owner or phase");
  const file=`v${variant}-${phase}.png`,asset=getAssets()?.image(file);
  if(!asset||asset.file!==file||asset.variant!==variant||asset.kind!==phase||asset.sourceItemId!==contracts.sourceItemId||asset.width!==1600||asset.height!==1600||
   !asset.positionsPreserved||asset.heightColumnCompressionUsed!==false||!/^[a-f0-9]{64}$/.test(asset.sha256))throw new Error("Invalid removal zoom asset");
  return Object.freeze({source:`./assets/source-6-2-opposite-removal/${file}`,width:asset.width,height:asset.height,label:role==="problem"?"확대한 문제 그림":"확대한 정답 그림",revisionKey:`${variant}:${level}:${phase}:${role}:${asset.sha256}`});
 }
 return Object.freeze({render,layerSvg,layers,zoomFigure,sourceItemIds:contracts.sourceItemIds,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
 "use strict";
 const api=window.HSE_GENERATORS,models=window.HSE_SOURCE_GRADE6_OPPOSITE_REMOVAL_MODELS,presentation=window.HSE_SOURCE_GRADE6_OPPOSITE_REMOVAL_PRESENTATION,assets=window.HSE_SOURCE_GRADE6_OPPOSITE_REMOVAL_ASSETS;
 if(!api||!models||!presentation||!assets||typeof api.generatorKey!=="function"||typeof api.generate!=="function"||!Array.isArray(api.names))throw new Error("Opposite-removal dependencies must load first");
 const id="6-2-u3-e4-example-3",key="sourceGrade6SecondSpaceE4OppositeFaceRemoval",previousKey=api.generatorKey,previousGenerate=api.generate;
 const owns=t=>t?.sourceItemId===id||t?.generatorKey===key;
 const matches=t=>t!==null&&typeof t==="object"&&!Array.isArray(t)&&Object.hasOwn(t,"sourceItemId")&&Object.hasOwn(t,"generatorKey")&&t.sourceItemId===id&&t.generatorKey===key;
 api.generatorKey=function(t){return matches(t)?t.reviewLocked?"":key:owns(t)?"":previousKey.apply(this,arguments);};
 api.generate=function(t,rank,offset,seed,variant){
  if(!matches(t))return owns(t)?null:previousGenerate.apply(this,arguments);if(t.reviewLocked)return null;
  if(offset===undefined)offset=0;if(variant===undefined)variant=0;
  if((rank!==undefined&&!Number.isFinite(rank))||![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw new RangeError("Unsupported opposite-removal variant or difficulty");
  const pool=variant%3,level=offset+1,q=presentation.render(id,pool,level),expected=models.solve(id,pool,level);
  if(!q||q.sourceItemId!==id||q.variant!==pool||q.level!==level||q.model?.n!==5||q.conditionScope!==expected.conditionScope||
   q.sourceConditionsClarified!==true||q.requestedAnswerUnique!==true||q.requiresOriginalReview!==true||
   q.originalSourceReleaseStatus!=="locked"||q.sourceExact!==false||q.officialAnswerVerified!==false||q.publisherAnswerVerified!==false||
   q.handwrittenAnswerVerified!==false||q.humanApproved!==false||q.learnerReleaseVerified!==false||q.empiricallyCalibrated!==false||
   q.studentGiven?.solidFilled!==true||q.studentGiven.layerCue!==null||q.layerCue!==null||q.requiresLayerDrawing!==false||
   !Array.isArray(q.responseLayers)||q.responseLayers.length||!Array.isArray(q.studentGiven.responseLayers)||q.studentGiven.responseLayers.length||
   typeof q.prompt!=="string"||typeof q.answerVisual!=="string"||!q.answerVisual.trim()||
   JSON.stringify(q.model.remaining)!==JSON.stringify(expected.remaining)||
   JSON.stringify(q.studentGiven.paintedFaces)!==JSON.stringify(expected.faces)||
   JSON.stringify(q.studentGiven.activeDirections)!==JSON.stringify(expected.axes))return null;
  const expectedAnswer=Array.isArray(expected.answer)?expected.answer.map((n,i)=>`(${i+1}) ${n}개`).join("; "):`${expected.answer}개`;
  if(q.answer!==expectedAnswer)return null;
  const images=[...q.prompt.matchAll(/<img\b[^>]*>/gi)],file=`v${pool}-given.png`,metadata=assets.image(file);
  if(!metadata||metadata.variant!==pool||metadata.kind!=="given"||metadata.width!==1600||metadata.height!==1600||metadata.sourceItemId!==id||
   metadata.positionsPreserved!==true||metadata.heightColumnCompressionUsed!==false||!/^[a-f0-9]{64}$/.test(metadata.sha256)||
   images.length!==1||!images[0][0].includes(`src="./assets/source-6-2-opposite-removal/${file}"`)||
   /<(?:table|svg)\b|math-inline-expression|data-layer=|source62-opposite-removal-answer/.test(q.prompt))return null;
  const context=(html,role)=>`<div data-opposite-removal-context="${role}" data-source-item-id="${id}" data-variant="${pool}" data-level="${level}">${html}</div>`;
  return {...q,prompt:context(q.prompt,"problem"),answerVisual:context(q.answerVisual,"teacher"),generator:key,levelRank:rank,difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,
   generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${id}:v${pool}`,
   answerPageLayout:"two-column",variantProvenance:pool===0&&level===1?"source-conditions-clarified":"source-conditions-clarified-variant",
   sourceConditionProvenance:"explicit-learner-given-conditions",registrationOnly:true};
 };
 if(!api.names.includes(key))api.names.push(key);
 window.HSE_SOURCE_GRADE6_OPPOSITE_REMOVAL_QUESTIONS=Object.freeze({keys:Object.freeze({[id]:key}),registrationOnly:true,learnerReleaseVerified:false});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./generators.js"));
 else root.HSE_SOURCE_GRADE6_CUBE_ADDITION_MODELS=factory(root.HSE_GENERATORS?.polycubes);
})(typeof window!=="undefined"?window:globalThis,function(geometry){
 "use strict";
 if(!geometry||typeof geometry.canonicalPolycube!=="function"||geometry.rotationTransforms?.length!==24)throw new Error("Existing polycube geometry must load first");
 const id="6-2-u3-e4-example-4",key=c=>c.join(","),directions=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
 const freeze=value=>{if(value&&typeof value==="object"&&!Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
 const sorted=cells=>cells.map(c=>[...c]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);
 const definitions=freeze([[1,2,2,1],[3,2,1],[2,1,1,2]].map((heights,variant)=>({variant,cells:heights.flatMap((h,x)=>Array.from({length:h},(_,y)=>[x,y,0])),change:["source-six-cube-shape","six-cube-staircase","six-cube-raised-ends"][variant]})));
 const rotations=freeze(geometry.rotationTransforms.map((transform,index)=>{
  const columns=[[1,0,0],[0,1,0],[0,0,1]].map(transform),matrix=[0,1,2].map(row=>columns.map(c=>c[row]));
  const m=matrix,det=m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
  if(det!==1)throw new Error("Reflections are not physical rotations");return{index,matrix,determinant:det};
 }));
 if(new Set(rotations.map(r=>JSON.stringify(r.matrix))).size!==24)throw new Error("Duplicate physical rotations");
 function valid(cells){return Array.isArray(cells)&&[6,7].includes(cells.length)&&new Set(cells.map(key)).size===cells.length&&cells.every(c=>Array.isArray(c)&&c.length===3&&c.every(Number.isSafeInteger));}
 function orient(cells,index){if(!valid(cells)||!Number.isSafeInteger(index)||index<0||index>=24)throw new RangeError("Invalid rigid orientation");return cells.map(c=>rotations[index].matrix.map(row=>row.reduce((sum,n,i)=>sum+n*c[i],0)));}
 function solve(sourceItemId,variant=0,level=1){
  if(sourceItemId!==id||!Number.isSafeInteger(variant)||variant<0||variant>=3||!Number.isSafeInteger(level)||level<0||level>2)throw new RangeError("Unsupported cube-addition candidate");
  const definition=definitions[variant],cells=definition.cells,occupied=new Set(cells.map(key)),frontier=new Map();
  if(!valid(cells))throw new Error("Invalid six-cube base");
  for(const c of cells)for(const d of directions){const p=c.map((n,i)=>n+d[i]);if(!occupied.has(key(p)))frontier.set(key(p),p);}
  const allPositions=sorted([...frontier.values()]),positions=level===0?allPositions.filter(c=>c[2]===0):allPositions,groups=new Map();
  for(const added of positions){const result=[...cells,added],canonical=geometry.canonicalPolycube(result);if(!groups.has(canonical))groups.set(canonical,[]);groups.get(canonical).push(added);}
  const classes=[...groups].sort(([a],[b])=>a.localeCompare(b,"en")).map(([canonical,members],index)=>{
   const ordered=sorted(members);return{index,canonical,positions:ordered,placementCount:ordered.length,
    witnesses:ordered.map(added=>({added,cells:sorted([...cells,added]),faceContacts:directions.reduce((sum,d)=>sum+Number(occupied.has(key(added.map((n,i)=>n+d[i])))),0)}))};
  });
  const independentCount=level===0?new Set(positions.map(p=>geometry.canonicalPolycube([...cells,p]))).size:geometry.addedCubeShapeCount(cells);
  if(classes.length!==independentCount||classes.reduce((sum,c)=>sum+c.placementCount,0)!==positions.length)throw new Error("Incomplete attachment partition");
  return freeze({sourceItemId:id,variant,level,cells,allPositions,positions,classes,baseCubeCount:6,resultCubeCount:7,shapeCount:classes.length,placementCount:positions.length,
   answer:level===2?[classes.length,positions.length]:classes.length,sourceGeometryMatches:variant===0,change:definition.change,
   equivalenceMode:"translation-and-24-proper-rotations",addedCubeDistinguishedInComparison:false,allowedAttachment:"aligned-whole-square-face",gluedRigid:true,groundRestriction:false,
   sourceRef:{pdfPage:36,printedPage:38,example:"4-4"},requiresOriginalReview:true,originalSourceReleaseStatus:"locked",sourceExact:false,
   publisherAnswerVerified:false,officialAnswerVerified:false,handwrittenAnswerVerified:false,humanApproved:false,empiricallyCalibrated:false,learnerReleaseVerified:false,registrationOnly:true});
 }
 return freeze({solve,orient,rotations,definitions,pool:[0,1,2],sourceItemId:id,sourceItemIds:[id],canonical:geometry.canonicalPolycube,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory();else root.HSE_SOURCE_GRADE6_CUBE_ADDITION_ASSETS=factory();})(typeof window!=="undefined"?window:globalThis,function(){"use strict";const assets=[{"file":"v0-given.png","variant":0,"kind":"given","canonical":null,"width":1600,"height":1600,"sha256":"3da7eeb0fc85e676b157a6467e25f253f282c1ac312083fe18ea530eaa339cab","sourceItemId":"6-2-u3-e4-example-4","cubeCount":6,"readableCubeCount":6,"heightColumnCompressionUsed":false},{"file":"v0-shape-1.png","variant":0,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,0,4;0,1,1;0,1,2","width":1600,"height":1600,"sha256":"c1c041f259ee1783056983879991a874ed7acd091557eb3617b75e913e7cc7c5","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v0-shape-2.png","variant":0,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,0;0,1,1;0,1,2","width":1600,"height":1600,"sha256":"dbfb02cedd2902830a63cf9f3c5e0b9ca81506b477660bebe477deb030a4b4c8","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v0-shape-3.png","variant":0,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,1;0,1,2;0,2,1","width":1600,"height":1600,"sha256":"8b1cf28af19a6f838ef6cab088f8d5c6ed8b1a23988aed3a9090d2281f1a8244","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v0-shape-4.png","variant":0,"kind":"class","canonical":"0,0,0;0,0,1;0,1,1;0,1,2;0,2,1;0,2,2;0,3,1","width":1600,"height":1600,"sha256":"6e8a2d12bc75b607064701300fa10a8266dbbe0581cbbbce7f3e4d572db2c60e","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v0-shape-5.png","variant":0,"kind":"class","canonical":"0,0,1;0,0,2;0,1,0;0,1,1;0,1,2;0,1,3;0,2,1","width":1600,"height":1600,"sha256":"15b1ed961349e77c4f6e2a7b12c933e1b76f4f1a5162fcfb1cf6d706c696dd73","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v0-shape-6.png","variant":0,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,0;1,0,1;1,0,2","width":1600,"height":1600,"sha256":"f035ae67e85bdc7e20a7db0c55ad39af653896b0797492cd81b6a1f3c909ce0f","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v0-shape-7.png","variant":0,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,1;0,1,2;1,0,0","width":1600,"height":1600,"sha256":"92615e152074503060133e532209c2a0fa9b9e086498d0870252d4472fddc06f","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v0-shape-8.png","variant":0,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,1;0,1,2;1,0,1","width":1600,"height":1600,"sha256":"8255e4cc6b2b0334aae512e8f0cec1ca8725e1fc64074a8d3ca57d35020a065b","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v0-shape-9.png","variant":0,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,1;0,1,2;1,0,2","width":1600,"height":1600,"sha256":"5c871de83c92169aa39c8a5fab58abadbcb46c6618aa5d9981e0677f86c962cb","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v0-shape-10.png","variant":0,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,1;0,1,2;1,1,1","width":1600,"height":1600,"sha256":"b5d6590e492be087cfecbc627870bd49f9500d68cc4ed7c0682317e0c2efee7f","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v0-shape-11.png","variant":0,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,1;0,1,2;1,1,2","width":1600,"height":1600,"sha256":"5f41ba230343e68f6dfb1d367225fb372e7587b1a3b53c1a09cbe8c0f7759800","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v1-given.png","variant":1,"kind":"given","canonical":null,"width":1600,"height":1600,"sha256":"1a00bd2291d87cffe559dadc8ada7a2b5bcebe7ed8c84167bfc4954260828820","sourceItemId":"6-2-u3-e4-example-4","cubeCount":6,"readableCubeCount":6,"heightColumnCompressionUsed":false},{"file":"v1-shape-1.png","variant":1,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,0;0,1,1;0,2,0","width":1600,"height":1600,"sha256":"7dce4744ee628e1320a45945c338c82c529244cc4d7505a4ff0e03018acd1bd3","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v1-shape-2.png","variant":1,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,1;0,1,2;0,2,1","width":1600,"height":1600,"sha256":"b29f5fdf8dcc9b9a62aa6ea48fa2ecb8d84d83b94337eb893bfd818daef761f7","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v1-shape-3.png","variant":1,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,0;0,1,1;0,1,2;0,2,0","width":1600,"height":1600,"sha256":"5853d41234ddd494b94cc5ad37fc79e15a6b00a20cae0918d0c6e479d2bcaeed","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v1-shape-4.png","variant":1,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,1;0,1,2;0,1,3;0,2,2","width":1600,"height":1600,"sha256":"bcfbc9203a24357484af18f9373db2e887373de0e0222c461e9d53b1d3fd17f1","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v1-shape-5.png","variant":1,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,1;0,1,2;0,2,2;0,2,3","width":1600,"height":1600,"sha256":"f14cc7d2a0901120cf8d414aa8fc0f3cf06a6835c8e338b08b42ecf867022df2","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v1-shape-6.png","variant":1,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,0;0,1,1;0,2,0;1,0,0","width":1600,"height":1600,"sha256":"78d112efb15adb73c9186c8e51e4c87372a715261e9064d8eba3440ebc2ef28b","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v1-shape-7.png","variant":1,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,0;0,1,1;0,2,0;1,0,1","width":1600,"height":1600,"sha256":"9e74e2852165d591df4bc99f0b648c208992a9cee2aece27561adbe31b52d025","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v1-shape-8.png","variant":1,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,0;0,1,1;0,2,0;1,0,2","width":1600,"height":1600,"sha256":"746c6c04e9662b6982d764c869a33990e594d64addfb47025332eaa0dcb33841","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v1-shape-9.png","variant":1,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,0;0,1,1;0,2,0;1,1,0","width":1600,"height":1600,"sha256":"d96f9240cc41fdaa5d9f9defa55c1a9e8abf029088d9af70a1e7437eb117b7c2","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v1-shape-10.png","variant":1,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,0;0,1,1;0,2,0;1,1,1","width":1600,"height":1600,"sha256":"479715eb16e88593cc8aa26e1655ad2b4b36724cae5185c04c40aaba852ec534","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v1-shape-11.png","variant":1,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,0;0,1,1;0,2,0;1,2,0","width":1600,"height":1600,"sha256":"47fff36beb93f851b77a1096a110e18462451783b89805f1972116e0a589c146","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v2-given.png","variant":2,"kind":"given","canonical":null,"width":1600,"height":1600,"sha256":"9e9ddf70ebaf74a925a1ce7049e6a012d909f756ab78bd8ffffbf14c55e1fefd","sourceItemId":"6-2-u3-e4-example-4","cubeCount":6,"readableCubeCount":6,"heightColumnCompressionUsed":false},{"file":"v2-shape-1.png","variant":2,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,0,4;0,1,0;0,1,3","width":1600,"height":1600,"sha256":"d89b13cf33499ea72096223110144ab18e8fe946da2312762321b65577fea5d9","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v2-shape-2.png","variant":2,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,0;0,1,1;0,1,3","width":1600,"height":1600,"sha256":"3074102a1095f062be1a44ba0e1edf89b2a0e0e1ff981af672df4b9769ef60db","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v2-shape-3.png","variant":2,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,0;0,1,3;0,1,4","width":1600,"height":1600,"sha256":"8ff3ada67430627cc91b7aeaa6dc7c4e79a577dc571bf93fd55ffc186a46b2d8","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v2-shape-4.png","variant":2,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,0;0,1,3;0,2,0","width":1600,"height":1600,"sha256":"fbd0056c8380ec0f6c898518b9daaaffeee969dc327ff0997af89f3555289b37","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v2-shape-5.png","variant":2,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,1;0,2,1;0,3,0;0,3,1","width":1600,"height":1600,"sha256":"14e32a87a17b01cf98eeb331e3f7758ef603d373883c395439b336211d5af049","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v2-shape-6.png","variant":2,"kind":"class","canonical":"0,0,0;0,0,1;0,1,1;0,1,2;0,2,1;0,3,0;0,3,1","width":1600,"height":1600,"sha256":"6a43ede236910b5c989961d2c98db570cf82b006922e7049af040bd75ad02a00","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v2-shape-7.png","variant":2,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,0;0,1,3;1,0,0","width":1600,"height":1600,"sha256":"ddba4f9443360063cdd464a5846a07e8afa59544ca8d7ce1fc27e02622356c50","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v2-shape-8.png","variant":2,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,0;0,1,3;1,0,1","width":1600,"height":1600,"sha256":"35cdb177fd15f0d302f50453e574188f3372b8f67fca48fefa1d75c00244b52f","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v2-shape-9.png","variant":2,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,0;0,1,3;1,0,2","width":1600,"height":1600,"sha256":"8eb94148f461d0f70c8ac7f2a9b120d74b68b77cb02fa91965d168729a85eb11","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v2-shape-10.png","variant":2,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,0;0,1,3;1,0,3","width":1600,"height":1600,"sha256":"f47ff10626f29f37ca1e282ff75ac6e44e8358cd509caeb61d61f46290c3bf11","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v2-shape-11.png","variant":2,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,0;0,1,3;1,1,0","width":1600,"height":1600,"sha256":"e767ce14089580a4d8706ccc0cfa672a50a01c83e0c7322d35e9accced3e6872","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false},{"file":"v2-shape-12.png","variant":2,"kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,0,3;0,1,0;0,1,3;1,1,3","width":1600,"height":1600,"sha256":"c55d2c4fdb7af80a79e719681cd84a05df1e8fdc402d0c181b1bfefbd7ecb93c","sourceItemId":"6-2-u3-e4-example-4","cubeCount":7,"readableCubeCount":7,"heightColumnCompressionUsed":false}];assets.forEach(Object.freeze);Object.freeze(assets);return Object.freeze({assets,image:(variant,canonical=null)=>assets.find(a=>a.variant===variant&&a.canonical===canonical)||null,registrationOnly:true,learnerReleaseVerified:false});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-cube-addition-models.js"));
 else root.HSE_SOURCE_GRADE6_CUBE_ADDITION_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_CUBE_ADDITION_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(models){
 "use strict";
 const freeze=value=>{if(value&&typeof value==="object"&&!Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
 function generate(id,variant,level){
  const model=models.solve(id,variant,level);
  const bookSource=variant===0&&level===1;
  let promptText=bookSource?"다음은 쌓기나무 6개를 접착제로 붙여서 만든 모양입니다. 이 모양에 쌓기나무를 1개 더 붙여서 새로운 모양을 만들려고 합니다. 만들 수 있는 모양은 모두 몇 가지입니까? (단, 뒤집거나 돌렸을 때 모양이 같으면 같은 모양으로 생각합니다.)":"같은 크기의 쌓기나무 6개를 접착제로 붙여 그림과 같은 모양을 만들었습니다. 여기에 쌓기나무 1개를 더 붙이되, 작은 정사각형 면끼리 꼭 맞게 붙입니다. ";
  const solutionNote=bookSource?"풀이 기준: 새로 붙이는 쌓기나무는 작은 정사각형 면끼리 꼭 맞게 붙입니다. 완성된 모양을 손으로 돌리거나 뒤집어 꼭 겹칠 수 있으면 같은 모양으로 셉니다. ":"";
  if(!bookSource){
  if(level===0)promptText+="앞뒤로 겹쳐 붙이지 않고, 처음 모양과 같은 한 개 두께의 납작한 모양만 만듭니다. ";
  promptText+=level===2?"(1) 만들 수 있는 서로 다른 모양은 모두 몇 가지입니까? (2) 처음의 여섯 개 모양을 움직이지 않을 때, 더 붙일 수 있는 서로 다른 자리는 모두 몇 군데입니까? ":"만들 수 있는 서로 다른 모양은 모두 몇 가지입니까? ";
  promptText+="(완성된 모양을 손으로 돌리거나 뒤집어 꼭 겹칠 수 있으면 같은 모양으로 셉니다.)";
  }
  return freeze({...model,model,promptText,solutionNote,studentGiven:{promptText,cells:model.cells,gluedRigid:true,layerCue:null,responseLayers:[]},
   layerCue:null,responseLayers:[],requiresLayerDrawing:false,sourceConditionsClarified:true,requestedAnswerUnique:true,
   conditionScope:"one-aligned-cube-added-to-six-glued-cubes-with-physical-rigid-rotation-equivalence",
   structuralFingerprint:`cube-addition:${models.canonical(model.cells)}:${level===0?"same-plane":"all-six-directions"}:${level===2?"classes-and-positions":"classes"}`,
   learner_stage:"초등 6학년 2학기 · 황소 심화 · 공간과 입체",answerOrder:level===2?["different-shapes","fixed-base-attachment-positions"]:["different-shapes"],
   difficultyDesign:{mode:["easy","source","hard"][level],sourceReferenceLevel:1,sourceGeometryMatches:variant===0,authoredCandidate:true,
    adoptionStatus:"pending",empiricallyCalibrated:false,structuralChange:["처음과 같은 두께의 납작한 모양만 비교합니다.","모든 방향으로 붙인 뒤 실제로 돌려 겹칠 수 있는 모양을 묶습니다.","완성된 모양의 수와 원래 모양에서 붙일 자리 수를 구분합니다."][level]}});
 }
 return freeze({generate,sourceItemId:models.sourceItemId,sourceItemIds:models.sourceItemIds,pool:models.pool});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-cube-addition-contracts.js"),()=>require("./source-6-2-cube-addition-assets.js"));
 else root.HSE_SOURCE_GRADE6_CUBE_ADDITION_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_CUBE_ADDITION_CONTRACTS,()=>root.HSE_SOURCE_GRADE6_CUBE_ADDITION_ASSETS);
})(typeof window!=="undefined"?window:globalThis,function(contracts,getAssets){
 "use strict";
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 function assetFor(q,index){
  const given=index===null,group=given?null:q.model.classes[index],asset=getAssets()?.image(q.variant,given?null:group?.canonical);
  if(!asset||asset.sourceItemId!==contracts.sourceItemId||asset.variant!==q.variant||asset.kind!==(given?"given":"class")||asset.canonical!==(given?null:group?.canonical)||
   asset.width!==1600||asset.height!==1600||asset.cubeCount!==(given?6:7)||asset.readableCubeCount!==asset.cubeCount||asset.heightColumnCompressionUsed!==false||
   !/^[a-f0-9]{64}$/.test(asset.sha256))throw new Error("Unverified cube-addition drawing");
  return asset;
 }
 function image(q,index){
  const asset=assetFor(q,index),label=index===null?"같은 크기의 쌓기나무 여섯 개를 붙인 모양":`서로 다른 완성 모양 ${index+1}`;
  return `<button type="button" class="source62-m3-image-button" data-m3-figure="${q.variant}" data-source-figure-family="cube-addition" data-source-difficulty-level="${q.level}" data-source-class-index="${index===null?"given":index}" title="입체 그림 확대" aria-label="${escape(label)} 확대"><img src="./assets/source-6-2-cube-addition/${escape(asset.file)}" width="1600" height="1600" alt="${escape(label)}"></button>`;
 }
 function render(id,variant,level){
  const q=contracts.generate(id,variant,level),answer=Array.isArray(q.answer)?`(1) ${q.answer[0]}가지; (2) ${q.answer[1]}군데`:`${q.answer}가지`;
  const figures=q.model.classes.map(group=>`<figure data-cube-class="${group.index}" data-canonical="${escape(group.canonical)}">${image(q,group.index)}<figcaption>${group.index+1}${level===2?` · 붙이는 자리 ${group.placementCount}곳`:""}</figcaption></figure>`).join("");
  const sum=q.model.classes.map(group=>group.placementCount).join("+");
  const solution=(q.solutionNote||"")+`완성된 모양을 돌리거나 뒤집어 꼭 겹쳐지는 것끼리 묶으면 ${q.model.shapeCount}가지입니다.`+(level===2?` 각 모양을 만들 수 있는 자리는 ${q.model.classes.every(g=>g.placementCount===2)?"두 군데씩입니다. ":"그림에 표시한 수와 같습니다. "}<span class="math-inline-expression">${sum}=${q.model.placementCount}</span>이므로 붙일 자리는 ${q.model.placementCount}군데입니다.`:"");
  return Object.freeze({...q,answer,prompt:`<div class="source62-cube-addition-given"><p>${escape(q.promptText)}</p><div class="source62-cube-addition-solid">${image(q,null)}</div></div>`,
   answerVisual:`<div class="source62-cube-addition-answer"><p>검은색은 새로 붙인 쌓기나무입니다. 모양을 비교할 때에는 색을 구분하지 않습니다.</p><div class="source62-cube-addition-classes">${figures}</div></div>`,solution,answerKeyVisual:true});
 }
 function zoomFigure(variant,level,index,role){
  if(!Number.isSafeInteger(variant)||variant<0||variant>2||!Number.isSafeInteger(level)||level<0||level>2||!["problem","teacher"].includes(role)||
   (role==="problem"?index!=="given":!Number.isSafeInteger(index)))throw new RangeError("Invalid cube-addition zoom owner");
  const q=contracts.generate(contracts.sourceItemId,variant,level);
  if(role==="teacher"&&(index<0||index>=q.model.classes.length))throw new RangeError("Invalid cube-addition class");
  const asset=assetFor(q,role==="problem"?null:index);
  return Object.freeze({source:`./assets/source-6-2-cube-addition/${asset.file}`,width:1600,height:1600,label:role==="problem"?"확대한 문제 그림":"확대한 정답 그림",revisionKey:`${variant}:${level}:${index}:${role}:${asset.sha256}`});
 }
 return Object.freeze({render,zoomFigure,sourceItemIds:contracts.sourceItemIds,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
 "use strict";
 const api=window.HSE_GENERATORS,models=window.HSE_SOURCE_GRADE6_CUBE_ADDITION_MODELS,presentation=window.HSE_SOURCE_GRADE6_CUBE_ADDITION_PRESENTATION,assets=window.HSE_SOURCE_GRADE6_CUBE_ADDITION_ASSETS;
 if(!api||!models||!presentation||!assets||typeof api.generatorKey!=="function"||typeof api.generate!=="function"||!Array.isArray(api.names))throw new Error("Cube-addition dependencies must load first");
 const id="6-2-u3-e4-example-4",key="sourceGrade6SecondSpaceE4SingleCubeAddition",previousKey=api.generatorKey,previousGenerate=api.generate;
 const owns=t=>t?.sourceItemId===id||t?.generatorKey===key,matches=t=>t!==null&&typeof t==="object"&&!Array.isArray(t)&&Object.hasOwn(t,"sourceItemId")&&Object.hasOwn(t,"generatorKey")&&t.sourceItemId===id&&t.generatorKey===key;
 api.generatorKey=function(t){return matches(t)?t.reviewLocked?"":key:owns(t)?"":previousKey.apply(this,arguments);};
 api.generate=function(t,rank,offset,seed,variant){
  if(!matches(t))return owns(t)?null:previousGenerate.apply(this,arguments);if(t.reviewLocked)return null;
  if(offset===undefined)offset=0;if(variant===undefined)variant=0;
  if((rank!==undefined&&!Number.isFinite(rank))||![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw new RangeError("Unsupported cube-addition variant or difficulty");
  const pool=variant%3,level=offset+1,q=presentation.render(id,pool,level),expected=models.solve(id,pool,level),meta=assets.image(pool);
  if(!q||q.sourceItemId!==id||q.variant!==pool||q.level!==level||q.requestedAnswerUnique!==true||q.sourceConditionsClarified!==true||q.requiresOriginalReview!==true||
   q.originalSourceReleaseStatus!=="locked"||q.sourceExact!==false||q.studentGiven?.gluedRigid!==true||q.layerCue!==null||q.studentGiven.layerCue!==null||
   q.requiresLayerDrawing!==false||!Array.isArray(q.responseLayers)||q.responseLayers.length||!Array.isArray(q.studentGiven.responseLayers)||q.studentGiven.responseLayers.length||
   ["officialAnswerVerified","publisherAnswerVerified","handwrittenAnswerVerified","humanApproved","learnerReleaseVerified","empiricallyCalibrated"].some(flag=>q[flag]!==false)||
   JSON.stringify(q.studentGiven.cells)!==JSON.stringify(expected.cells)||JSON.stringify(q.model)!==JSON.stringify(expected)||
   typeof q.prompt!=="string"||typeof q.answerVisual!=="string"||!q.answerVisual.trim())return null;
  const answer=level===2?`(1) ${expected.answer[0]}가지; (2) ${expected.answer[1]}군데`:`${expected.answer}가지`,images=[...q.prompt.matchAll(/<img\b[^>]*>/gi)];
  if(q.answer!==answer||!meta||meta.kind!=="given"||meta.variant!==pool||meta.sourceItemId!==id||meta.cubeCount!==6||meta.readableCubeCount!==6||
   meta.heightColumnCompressionUsed!==false||meta.width!==1600||meta.height!==1600||!/^[a-f0-9]{64}$/.test(meta.sha256)||images.length!==1||
   !images[0][0].includes(`src="./assets/source-6-2-cube-addition/v${pool}-given.png"`)||/<(?:table|svg)\b|math-inline-expression|data-layer=|source62-cube-addition-answer/.test(q.prompt))return null;
  const context=(html,role)=>`<div data-cube-addition-context="${role}" data-source-item-id="${id}" data-variant="${pool}" data-level="${level}">${html}</div>`;
  return {...q,prompt:context(q.prompt,"problem"),answerVisual:context(q.answerVisual,"teacher"),generator:key,levelRank:rank,difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,
   generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${id}:v${pool}`,
   answerPageLayout:"full-width",variantProvenance:pool===0&&level===1?"source-conditions-clarified":"source-conditions-clarified-variant",sourceConditionProvenance:"explicit-learner-given-conditions",registrationOnly:true};
 };
 if(!api.names.includes(key))api.names.push(key);
 window.HSE_SOURCE_GRADE6_CUBE_ADDITION_QUESTIONS=Object.freeze({keys:Object.freeze({[id]:key}),registrationOnly:true,learnerReleaseVerified:false});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-plane-cut-models.js"));
 else root.HSE_SOURCE_GRADE6_COLORED_CUT_MISSION1_MODELS=factory(root.HSE_SOURCE_GRADE6_PLANE_CUT_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(geometry){
 "use strict";
 if(!geometry||!["planeFromPoints","cubeClass","sectionPolygon"].every(name=>typeof geometry[name]==="function"))throw new Error("Existing plane geometry must load first");
 const id="6-2-u3-e4-mission-1",freeze=value=>{if(value&&typeof value==="object"&&!Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
 const key=c=>c.join(","),sourceRows=["00010","11010","01010","01110"],pool=[0,1,2],width=5,height=4,depth=5;
 const frontPools=freeze([sourceRows,sourceRows.map((row,index)=>index===2?"01110":row),sourceRows.map((row,index)=>index===1?"11110":index===3?"00110":row)]);
 function cellsFromMask(frontRows){return frontRows.flatMap((row,index)=>[...row].flatMap((value,x)=>value==="1"?Array.from({length:depth},(_,z)=>[x,height-1-index,z]):[]));}
 function solve(sourceItemId,variant=0){
  if(sourceItemId!==id||!Number.isSafeInteger(variant)||!pool.includes(variant))throw new RangeError("Unverified colored-cut source or variant");
  const frontRows=frontPools[variant],topRows=Array.from({length:depth},()=>frontRows[0]),points={"\uAC00":[0,height,depth],"\uB098":[0,height,0],"\uB2E4":[width,0,0],"\uB77C":[width,0,depth]};
  const plane=geometry.planeFromPoints([points["\uAC00"],points["\uB098"],points["\uB2E4"]].map(p=>p.map(n=>2*n)));
  if(Object.values(points).some(p=>p.reduce((n,v,i)=>n+2*v*plane.normal[i],0)!==plane.constant))throw new Error("Four source vertices are not coplanar");
  const darkCells=cellsFromMask(frontRows),dark=new Set(darkCells.map(key)),cubes=[],cutCells=[],touchCells=[],darkCutCells=[],darkUncutCells=[],layers=[],frontCells=[];
  for(let y=0;y<height;y++){
   const cells=[],cut=[],touch=[],darkRow=[],darkCut=[],darkUncut=[];
   for(let x=0;x<width;x++)for(let z=0;z<depth;z++){
    const cell=[x,y,z],kind=geometry.cubeClass(cell,plane),colored=dark.has(key(cell));cubes.push(cell);cells.push([x,z]);
    if(kind.cut){cutCells.push(cell);cut.push([x,z]);}if(kind.touch){touchCells.push(cell);touch.push([x,z]);}
    if(colored){darkRow.push([x,z]);if(kind.cut){darkCutCells.push(cell);darkCut.push([x,z]);}else{darkUncutCells.push(cell);darkUncut.push([x,z]);}}
    if(z===0)frontCells.push({x,y,dark:colored,cut:kind.cut,touch:kind.touch});
   }
   layers.push({layer:y+1,cells,cutCells:cut,touchCells:touch,darkCells:darkRow,darkCutCells:darkCut,darkUncutCells:darkUncut});
  }
  const cycle=["\uAC00","\uB098","\uB2E4","\uB77C"],answerSectionEdges=cycle.map((from,i)=>({from,to:cycle[(i+1)%4],a:points[from],b:points[cycle[(i+1)%4]],style:i===3?"dashed":"solid"}));
  return freeze({sourceItemId:id,variant,width,height,depth,n:height,dimensions:[width,height,depth],points,plane,cubes,frontRows,topRows,frontCells,darkCells,darkCutCells,darkUncutCells,cutCells,touchCells,layers,
   frontDarkCutCells:frontCells.filter(c=>c.dark&&c.cut).map(c=>[c.x,c.y,0]),frontDarkUncutCells:frontCells.filter(c=>c.dark&&!c.cut).map(c=>[c.x,c.y,0]),
   darkCount:darkCells.length,darkCutCount:darkCutCells.length,darkUncutCount:darkUncutCells.length,cutCount:cutCells.length,
   planeSection:geometry.sectionPolygon([0,0,0],[width,height,depth],plane),sectionEdges:[],answerSectionEdges,
   sourceProjection:{kind:"source-affine",horizontal:[Math.sqrt(3)/2,0,-Math.sqrt(3)/2],vertical:[-.5,1,-.5]},
   darkPatternScope:"exact-union-of-shown-face-dark-rods-no-hidden-extras",boundaryContactIsCut:false,
   sourceRef:{pdfPage:37,printedPage:39,mission:1},sourceGeometryMatches:variant===0,requiresOriginalReview:true,originalSourceReleaseStatus:"locked",sourceExact:false,
   publisherAnswerVerified:false,officialAnswerVerified:false,handwrittenAnswerVerified:false,humanApproved:false,empiricallyCalibrated:false,learnerReleaseVerified:false,registrationOnly:true});
 }
 function matchesExactDarkPattern(model,cells){
  if(!model||model.sourceItemId!==id||!Number.isSafeInteger(model.variant)||!pool.includes(model.variant)||!Array.isArray(cells)||cells.some(c=>!Array.isArray(c)||c.length!==3||c.some(n=>!Number.isSafeInteger(n))))return false;
  const expected=new Set(cellsFromMask(frontPools[model.variant]||[]).map(key)),actual=new Set(cells.map(key));
  return expected.size===cells.length&&actual.size===cells.length&&[...actual].every(c=>expected.has(c));
 }
 return freeze({solve,matchesExactDarkPattern,sourceItemId:id,sourceItemIds:[id],pool,frontPools,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory();else root.HSE_SOURCE_GRADE6_COLORED_CUT_MISSION1_ASSETS=factory();})(typeof window!=="undefined"?window:globalThis,function(){"use strict";const assets=[{"file":"v0-given.png","variant":0,"kind":"given","width":1600,"height":1649,"glyphSize":72,"sha256":"a4ac39fa776a000fab82917e81a6c96d8428b2e95b46c4c77423c64a78e7ee64","sourceItemId":"6-2-u3-e4-mission-1","dimensions":[5,4,5],"sourceDarkPatternPreserved":true},{"file":"v0-answer.png","variant":0,"kind":"answer","width":1600,"height":1649,"glyphSize":72,"sha256":"7cb99679bf8521c75969166c643c794e2a548b0f04f2b2358c31fdb025fba33e","sourceItemId":"6-2-u3-e4-mission-1","dimensions":[5,4,5],"sourceDarkPatternPreserved":true},{"file":"v1-given.png","variant":1,"kind":"given","width":1600,"height":1649,"glyphSize":72,"sha256":"29daae07fe944c0df3d2b80e1f2d78f7f36629cd692d2cac3a72770f5126d0f8","sourceItemId":"6-2-u3-e4-mission-1","dimensions":[5,4,5],"sourceDarkPatternPreserved":true},{"file":"v1-answer.png","variant":1,"kind":"answer","width":1600,"height":1649,"glyphSize":72,"sha256":"0506dc13bb6589fb2c6c9247404e60a942cb907963affe1496c8119de3049a55","sourceItemId":"6-2-u3-e4-mission-1","dimensions":[5,4,5],"sourceDarkPatternPreserved":true},{"file":"v2-given.png","variant":2,"kind":"given","width":1600,"height":1649,"glyphSize":72,"sha256":"6ad4c956a545c9a4e2ca0e23bc4c92109cf85a03e4fc6bd720cb7c308c1f7ce2","sourceItemId":"6-2-u3-e4-mission-1","dimensions":[5,4,5],"sourceDarkPatternPreserved":true},{"file":"v2-answer.png","variant":2,"kind":"answer","width":1600,"height":1649,"glyphSize":72,"sha256":"bbb04cdecda78769cca37aa3e4114467c5226a188f5fec3bf964dded32ac6316","sourceItemId":"6-2-u3-e4-mission-1","dimensions":[5,4,5],"sourceDarkPatternPreserved":true}];assets.forEach(a=>{Object.freeze(a.dimensions);Object.freeze(a);});Object.freeze(assets);return Object.freeze({assets,image:(variant,kind)=>assets.find(a=>a.variant===variant&&a.kind===kind)||null,registrationOnly:true,learnerReleaseVerified:false});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-colored-cut-mission1-models.js"));
 else root.HSE_SOURCE_GRADE6_COLORED_CUT_MISSION1_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_COLORED_CUT_MISSION1_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(models){
 "use strict";
 const freeze=value=>{if(value&&typeof value==="object"&&!Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
 function generate(id,variant,level){
  if(!Number.isSafeInteger(level)||level<0||level>2)throw new RangeError("Unverified colored-cut difficulty");const model=models.solve(id,variant);
  const bookSource=variant===0&&level===1;
  let promptText=bookSource?"크기가 같은 두 가지 색의 정육면체 모양의 쌓기나무가 있습니다. 다음과 같이 쌓아 놓고 점 가, 나, 다, 라를 지나는 평면으로 잘랐을 때, 어두운 색 쌓기나무 중에서 잘린 면이 있는 쌓기나무는 모두 몇 개입니까? (단, 한 면에 있는 어두운 색 쌓기나무는 반대편 끝까지 모두 어두운 색입니다.)":"같은 크기의 두 가지 색 쌓기나무를 빈틈없이 쌓아 그림과 같은 직육면체를 만들었습니다. 그림의 어두운 쌓기나무는 그 면에 수직으로 반대편 끝까지 이어지며, 다른 곳에는 어두운 쌓기나무가 없습니다. 점 가, 나, 다, 라를 지나는 평면으로 자릅니다. ";
  if(!bookSource){promptText+=level===0?"점 나와 다가 있는 면에 보이는 쌓기나무 중에서, 잘린 어두운 쌓기나무는 몇 개인지 구하시오.":level===1?"잘린 어두운 쌓기나무는 모두 몇 개인지 구하시오.":"(1) 잘린 어두운 쌓기나무는 모두 몇 개입니까? (2) 잘리지 않은 어두운 쌓기나무는 모두 몇 개입니까?";
  promptText+=" (쌓기나무의 내부가 잘린 경우만 잘린 것으로 셉니다.)";}
  const cut=level===0?model.frontDarkCutCells.length:model.darkCutCount,answer=level===2?[cut,model.darkUncutCount]:cut;
  const math=s=>`<span class="math-inline-expression" style="white-space:nowrap;color:#000">${s}</span>`;
  let solutionText=(bookSource?"<p>풀이 기준: 쌓기나무는 빈틈없이 쌓여 있고, 그림에 보이는 어두운 쌓기나무가 반대편 끝까지 이어진 것 말고 다른 곳에는 어두운 쌓기나무가 없습니다. 쌓기나무의 내부가 잘린 경우만 잘린 것으로 셉니다.</p>":"")+`<p>앞면에서 평면이 내부를 자르는 어두운 쌓기나무는 ${model.frontDarkCutCells.length}개입니다.</p>`;
  if(level!==0)solutionText+=`<p>같은 색이 앞뒤로 ${model.depth}개씩 이어져 있으므로 ${math(`${model.frontDarkCutCells.length}×${model.depth}=${model.darkCutCount}`)}개입니다.</p>`;
  if(level===2)solutionText+=`<p>앞면에서 잘리지 않은 어두운 쌓기나무는 ${model.frontDarkUncutCells.length}개이므로 ${math(`${model.frontDarkUncutCells.length}×${model.depth}=${model.darkUncutCount}`)}개입니다.</p>`;
  return freeze({...model,model,level,promptText,answer,answerOrder:level===2?["dark-cut","dark-uncut"]:["dark-cut"],answerUnit:"개",solutionText,
   studentGiven:{promptText,dimensions:model.dimensions,points:model.points,frontRows:model.frontRows,topRows:model.topRows,darkPatternScope:model.darkPatternScope,layerCue:null,responseLayers:[]},
   layerCue:null,responseLayers:[],requiresLayerDrawing:false,sourceConditionsClarified:true,requestedAnswerUnique:true,
   conditionScope:"exact-shown-dark-rods-and-strict-interior-cut",structuralFingerprint:`colored-cut:${model.dimensions.join("x")}:${model.frontRows.join("/")}:${level===0?"front-only":level===1?"whole-dark-cut":"dark-cut-and-uncut"}`,
   learner_stage:"초등 6학년 2학기 · 황소 심화 · 공간과 입체",
   difficultyDesign:{mode:["easy","source","hard"][level],sourceReferenceLevel:1,sourceGeometryMatches:variant===0,authoredCandidate:true,adoptionStatus:"pending",empiricallyCalibrated:false,
    structuralChange:["앞면 한 줄만 세어 깊이 방향의 묶음을 구하는 단계를 줄입니다.","평면이 자르는 앞면의 어두운 칸을 찾고 반대편 끝까지 이어진 개수를 셉니다.","잘린 어두운 칸과 잘리지 않은 어두운 칸을 나누어 두 개수를 구합니다."][level]}});
 }
 return freeze({generate,sourceItemId:models.sourceItemId,sourceItemIds:models.sourceItemIds,pool:models.pool});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-colored-cut-mission1-contracts.js"),()=>require("./source-6-2-colored-cut-mission1-assets.js"));
 else root.HSE_SOURCE_GRADE6_COLORED_CUT_MISSION1_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_COLORED_CUT_MISSION1_CONTRACTS,()=>root.HSE_SOURCE_GRADE6_COLORED_CUT_MISSION1_ASSETS);
})(typeof window!=="undefined"?window:globalThis,function(contracts,getAssets){
 "use strict";
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 function frontSvg(q){
  const m=q.model,unit=42,pad=32,w=m.width*unit+2*pad,h=m.height*unit+2*pad;
  const cells=m.frontCells.map(c=>`<rect data-x="${c.x}" data-y="${c.y}" data-dark="${c.dark}" data-cut="${c.cut}" x="${pad+c.x*unit}" y="${pad+(m.height-1-c.y)*unit}" width="${unit}" height="${unit}" fill="${c.dark?(c.cut?"#b9d4bc":"#555555"):"#ffffff"}" stroke="#111" stroke-width="1"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" class="source62-colored-cut-front" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="점 나와 다가 있는 면에서 평면이 자르는 어두운 쌓기나무"><g data-role="front-cells">${cells}</g><line data-role="front-plane-trace-halo" x1="${pad}" y1="${pad}" x2="${w-pad}" y2="${h-pad}" stroke="#fff" stroke-width="4"/><line data-role="front-plane-trace" x1="${pad}" y1="${pad}" x2="${w-pad}" y2="${h-pad}" stroke="#000" stroke-width="1.5"/><g fill="#000" font-family="Malgun Gothic,Arial,sans-serif" font-size="16" font-weight="400"><text x="${pad-20}" y="${pad-10}" text-anchor="middle">나</text><text x="${w-pad+18}" y="${h-pad+20}" text-anchor="middle">다</text></g></svg>`;
 }
 function assetFor(variant,kind){
  const a=getAssets()?.image(variant,kind);if(!a||a.sourceItemId!==contracts.sourceItemId||a.variant!==variant||a.kind!==kind||a.width!==1600||a.height!==1649||a.glyphSize!==72||JSON.stringify(a.dimensions)!=="[5,4,5]"||a.sourceDarkPatternPreserved!==true||!/^[a-f0-9]{64}$/.test(a.sha256))throw new Error("Unverified colored-cut asset");return a;
 }
 function button(q,phase){
  const front=phase==="front",a=front?null:assetFor(q.variant,phase),label=front?"앞면 그림 확대":"입체 그림 확대";
  return `<button type="button" class="source62-m3-image-button${front?" source62-colored-cut-front-button":""}" data-m3-figure="${q.variant}" data-source-figure-family="colored-cut-mission1" data-source-figure-phase="${phase}" data-source-difficulty-level="${q.level}" title="${label}" aria-label="${label}">${front?frontSvg(q):`<img src="./assets/source-6-2-colored-cut-mission1/${escape(a.file)}" width="${a.width}" height="${a.height}" alt="두 가지 색 쌓기나무로 만든 직육면체와 점 가, 나, 다, 라" data-glyph-size="72">`}</button>`;
 }
 function render(id,variant,level,bank=false){
  const q=contracts.generate(id,variant,level),answer=Array.isArray(q.answer)?q.answer.map((n,i)=>`(${i+1}) ${n}개`).join("; "):`${q.answer}개`;
  return Object.freeze({...q,answer,prompt:`<div class="source62-colored-cut-given"><p>${escape(q.promptText)}</p><div class="source62-colored-cut-solid" data-colored-cut-solid="given">${bank?button(q,"given"):""}</div></div>`,
   answerVisual:`<div class="source62-colored-cut-answer"><div class="source62-colored-cut-solid" data-colored-cut-solid="answer">${bank?button(q,"answer"):""}</div><figure>${bank?button(q,"front"):frontSvg(q)}<figcaption>점 나와 다가 있는 면</figcaption></figure><p>초록색 칸은 평면이 내부를 자르는 어두운 쌓기나무입니다.</p></div>`,solution:q.solutionText,answerKeyVisual:true});
 }
 function zoomFigure(variant,level,phase,role){
  if(!Number.isSafeInteger(variant)||variant<0||variant>2||!Number.isSafeInteger(level)||level<0||level>2||!["problem","teacher"].includes(role)||(role==="problem"?phase!=="given":!["answer","front"].includes(phase)))throw new RangeError("Invalid colored-cut zoom owner");
  const q=contracts.generate(contracts.sourceItemId,variant,level);
  if(phase==="front")return Object.freeze({source:`data:image/svg+xml;charset=utf-8,${encodeURIComponent(frontSvg(q))}`,width:274,height:232,label:"확대한 앞면 정답 그림",revisionKey:`${variant}:${level}:front:teacher:${q.structuralFingerprint}`});
  const a=assetFor(variant,phase);return Object.freeze({source:`./assets/source-6-2-colored-cut-mission1/${a.file}`,width:a.width,height:a.height,label:role==="problem"?"확대한 문제 그림":"확대한 정답 그림",revisionKey:`${variant}:${level}:${phase}:${role}:${a.sha256}`});
 }
 return Object.freeze({render,renderBank:(id,variant,level)=>render(id,variant,level,true),frontSvg,zoomFigure,sourceItemIds:contracts.sourceItemIds,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
 "use strict";
 const api=window.HSE_GENERATORS,models=window.HSE_SOURCE_GRADE6_COLORED_CUT_MISSION1_MODELS,presentation=window.HSE_SOURCE_GRADE6_COLORED_CUT_MISSION1_PRESENTATION,assets=window.HSE_SOURCE_GRADE6_COLORED_CUT_MISSION1_ASSETS;
 if(!api||!models||!presentation||!assets||typeof api.generatorKey!=="function"||typeof api.generate!=="function"||!Array.isArray(api.names))throw new Error("Colored-cut dependencies must load first");
 const id="6-2-u3-e4-mission-1",key="sourceGrade6SecondSpaceE4ColoredPlaneCut",previousKey=api.generatorKey,previousGenerate=api.generate;
 const owns=t=>t?.sourceItemId===id||t?.generatorKey===key,matches=t=>t!==null&&typeof t==="object"&&!Array.isArray(t)&&Object.hasOwn(t,"sourceItemId")&&Object.hasOwn(t,"generatorKey")&&t.sourceItemId===id&&t.generatorKey===key;
 api.generatorKey=function(t){return matches(t)?t.reviewLocked?"":key:owns(t)?"":previousKey.apply(this,arguments);};
 api.generate=function(t,rank,offset,seed,variant){
  if(!matches(t))return owns(t)?null:previousGenerate.apply(this,arguments);if(t.reviewLocked)return null;if(offset===undefined)offset=0;if(variant===undefined)variant=0;
  if((rank!==undefined&&!Number.isFinite(rank))||![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw new RangeError("Unsupported colored-cut difficulty or variant");
  const pool=variant%3,level=offset+1,q=presentation.renderBank(id,pool,level),expected=models.solve(id,pool),a=assets.image(pool,"given");
  if(!q||q.sourceItemId!==id||q.variant!==pool||q.level!==level||q.requestedAnswerUnique!==true||q.sourceConditionsClarified!==true||q.requiresOriginalReview!==true||q.originalSourceReleaseStatus!=="locked"||q.sourceExact!==false||
   ["officialAnswerVerified","publisherAnswerVerified","handwrittenAnswerVerified","humanApproved","learnerReleaseVerified","empiricallyCalibrated"].some(flag=>q[flag]!==false)||q.difficultyDesign?.empiricallyCalibrated!==false||
   q.layerCue!==null||q.studentGiven?.layerCue!==null||q.requiresLayerDrawing!==false||!Array.isArray(q.responseLayers)||q.responseLayers.length||!Array.isArray(q.studentGiven.responseLayers)||q.studentGiven.responseLayers.length||
   JSON.stringify(q.model)!==JSON.stringify(expected)||JSON.stringify(q.studentGiven.dimensions)!=="[5,4,5]"||JSON.stringify(q.studentGiven.points)!==JSON.stringify(expected.points)||
   JSON.stringify(q.studentGiven.frontRows)!==JSON.stringify(expected.frontRows)||JSON.stringify(q.studentGiven.topRows)!==JSON.stringify(expected.topRows)||q.studentGiven.darkPatternScope!==expected.darkPatternScope||
   typeof q.prompt!=="string"||typeof q.answerVisual!=="string"||!q.answerVisual.trim())return null;
  const count=level===0?expected.frontDarkCutCells.length:expected.darkCutCount,answer=level===2?`(1) ${count}개; (2) ${expected.darkUncutCount}개`:`${count}개`,images=[...q.prompt.matchAll(/<img\b[^>]*>/gi)];
  // This figure has one canonical tag; decoy or duplicate source attributes are invalid.
  const expectedImage=`<img src="./assets/source-6-2-colored-cut-mission1/v${pool}-given.png" width="1600" height="1649" alt="두 가지 색 쌓기나무로 만든 직육면체와 점 가, 나, 다, 라" data-glyph-size="72">`;
  if(q.answer!==answer||!a||a.sourceItemId!==id||a.variant!==pool||a.kind!=="given"||a.width!==1600||a.height!==1649||a.glyphSize!==72||a.sourceDarkPatternPreserved!==true||JSON.stringify(a.dimensions)!=="[5,4,5]"||!/^[a-f0-9]{64}$/.test(a.sha256)||
   images.length!==1||images[0][0]!==expectedImage||/<(?:table|svg)\b|math-inline-expression|data-layer=|source62-colored-cut-answer/.test(q.prompt))return null;
  const context=(html,role)=>`<div data-colored-cut-context="${role}" data-source-item-id="${id}" data-variant="${pool}" data-level="${level}">${html}</div>`;
  return {...q,prompt:context(q.prompt,"problem"),answerVisual:context(q.answerVisual,"teacher"),generator:key,levelRank:rank,difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,
   generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${id}:v${pool}`,answerPageLayout:"full-width",
   variantProvenance:pool===0&&level===1?"source-conditions-clarified":"source-conditions-clarified-variant",sourceConditionProvenance:"explicit-learner-given-conditions",registrationOnly:true};
 };
 if(!api.names.includes(key))api.names.push(key);window.HSE_SOURCE_GRADE6_COLORED_CUT_MISSION1_QUESTIONS=Object.freeze({keys:Object.freeze({[id]:key}),registrationOnly:true,learnerReleaseVerified:false});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-plane-cut-models.js"));
 else root.HSE_SOURCE_GRADE6_THREE_POINT_CUT_MISSION2_MODELS=factory(root.HSE_SOURCE_GRADE6_PLANE_CUT_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(shared){
 "use strict";
 const id="6-2-u3-e4-mission-2",pools=[[3,2,4],[4,2,5],[3,3,5]];
 const freeze=value=>{if(value&&typeof value==="object"&&!Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
 const minus=(a,b)=>a.map((n,i)=>n-b[i]),dot=(a,b)=>a.reduce((s,n,i)=>s+n*b[i],0),length=a=>Math.hypot(...a),unit=a=>a.map(n=>n/length(a));
 function solve(sourceItemId,variant){
  if(sourceItemId!==id||!Number.isSafeInteger(variant)||variant<0||variant>=pools.length)throw new RangeError("Unsupported three-point prism source or variant");
  const [width,height,depth]=pools[variant],dimensions=[width,height,depth],points={"ㄱ":[0,height,0],"ㄴ":[width,0,0],"ㄷ":[width,height,depth]};
  const plane=shared.planeFromPoints(Object.values(points).map(p=>p.map(n=>2*n))),cubes=[],cutCells=[],touchCells=[],sections=[],layers=[];
  for(let y=0;y<height;y++){
   const cells=[],cuts=[],touches=[];
   for(let x=0;x<width;x++)for(let z=0;z<depth;z++){
    const cell=[x,y,z],kind=shared.cubeClass(cell,plane);cubes.push(cell);cells.push([x,z]);
    if(kind.cut){cutCells.push(cell);cuts.push([x,z]);sections.push({cell,polygon:shared.sectionPolygon(cell,cell.map(n=>n+1),plane)});}
    if(kind.touch){touchCells.push(cell);touches.push([x,z]);}
   }
   layers.push({layer:y+1,cells,cutCells:cuts,touchCells:touches,cutCount:cuts.length,touchCount:touches.length});
  }
  const origin=points["ㄱ"],horizontal=unit(minus(points["ㄷ"],origin)),towardBottom=minus(points["ㄴ"],origin),vertical=unit(towardBottom.map((n,i)=>n-dot(towardBottom,horizontal)*horizontal[i]));
  const flatten=p=>[dot(minus(p,origin),horizontal),dot(minus(p,origin),vertical)],sectionEdges=[["ㄱ","ㄴ"],["ㄴ","ㄷ"],["ㄷ","ㄱ"]].map(([from,to])=>({from,to,a:points[from],b:points[to],style:"dashed"}));
  const section=shared.sectionPolygon([0,0,0],dimensions,plane);
  return freeze({sourceItemId:id,variant,width,height,depth,n:height,dimensions,points,plane,cubes,cutCells,touchCells,layers,sections:sections.map(s=>({...s,flatPolygon:s.polygon.map(flatten)})),
   planeSection:section,sectionEdges,flatSection:section.map(flatten),flatPoints:Object.fromEntries(Object.entries(points).map(([name,p])=>[name,flatten(p)])),
   cutCount:cutCells.length,touchCount:touchCells.length,totalCount:cubes.length,splitPieceCount:cubes.length+cutCells.length,directions:{x:"right",y:"up",z:"back"},
   solidFilled:true,boundaryContactIsCut:false,answerUniqueScope:"specified-three-point-plane-and-solid-interior-cut-definition",sourceExact:false,originalSourceReleaseStatus:"locked"});
 }
 return freeze({sourceItemId:id,sourceItemIds:[id],pools,solve});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory();else root.HSE_SOURCE_GRADE6_THREE_POINT_CUT_MISSION2_ASSETS=factory();})(typeof window!=="undefined"?window:globalThis,function(){"use strict";const assets=[{"file":"v0-given.png","variant":0,"kind":"given","width":1600,"height":1482,"glyphSize":72,"sha256":"b0b91f92e0c55af4265273dd2e8d7c22589e0ed6ca38dc14f0ca7e06762f2ccd","sourceItemId":"6-2-u3-e4-mission-2","dimensions":[3,2,4],"sourceSectionEdges":"three-dashed-traces"},{"file":"v0-answer-top.png","variant":0,"kind":"answer-top","width":1600,"height":1482,"glyphSize":72,"sha256":"c2b10ed76c4fb3983a8f431db889a8177dc6667d7b92ad9b627b2efd87bf1e0f","sourceItemId":"6-2-u3-e4-mission-2","dimensions":[3,2,4],"sourceSectionEdges":"three-dashed-traces"},{"file":"v1-given.png","variant":1,"kind":"given","width":1600,"height":1386,"glyphSize":72,"sha256":"0a77486a90500a09ec4562308a2edafb80875fcae3a35bccf9b3a5cd3240b336","sourceItemId":"6-2-u3-e4-mission-2","dimensions":[4,2,5],"sourceSectionEdges":"three-dashed-traces"},{"file":"v1-answer-top.png","variant":1,"kind":"answer-top","width":1600,"height":1386,"glyphSize":72,"sha256":"f61bf08d53077c4b9ba108f002b71ef0c24db69eec06fed1db99907e8c637d76","sourceItemId":"6-2-u3-e4-mission-2","dimensions":[4,2,5],"sourceSectionEdges":"three-dashed-traces"},{"file":"v2-given.png","variant":2,"kind":"given","width":1600,"height":1613,"glyphSize":72,"sha256":"1dc6a000be3e59b18c999e1d9032f829859c30fd1f35adb1511707ee2f584af4","sourceItemId":"6-2-u3-e4-mission-2","dimensions":[3,3,5],"sourceSectionEdges":"three-dashed-traces"},{"file":"v2-answer-top.png","variant":2,"kind":"answer-top","width":1600,"height":1613,"glyphSize":72,"sha256":"da45e5760acf9e8baeb97de7833ef64a19edc7e0e28b4dce1d06192a40e018a4","sourceItemId":"6-2-u3-e4-mission-2","dimensions":[3,3,5],"sourceSectionEdges":"three-dashed-traces"},{"file":"v0-answer-all.png","variant":0,"kind":"answer-all","width":1600,"height":1482,"glyphSize":72,"sha256":"515f8987ae83285f9a50cc561b9205770e0bdde31836ac9c0f2bd8d0ae982165","sourceItemId":"6-2-u3-e4-mission-2","dimensions":[3,2,4],"sourceSectionEdges":"three-dashed-traces"},{"file":"v1-answer-all.png","variant":1,"kind":"answer-all","width":1600,"height":1386,"glyphSize":72,"sha256":"e0316412e81bd8a559fa2f80bf3d2a0a8cfa3dd196c50519a6c22a4021ae6349","sourceItemId":"6-2-u3-e4-mission-2","dimensions":[4,2,5],"sourceSectionEdges":"three-dashed-traces"},{"file":"v2-answer-all.png","variant":2,"kind":"answer-all","width":1600,"height":1613,"glyphSize":72,"sha256":"cbc9818ff90160bfd1cba4459d8ff9881d8ce5665d662449db4a2102899af6d8","sourceItemId":"6-2-u3-e4-mission-2","dimensions":[3,3,5],"sourceSectionEdges":"three-dashed-traces"}];assets.forEach(a=>{Object.freeze(a.dimensions);Object.freeze(a);});Object.freeze(assets);return Object.freeze({assets,image:(variant,kind)=>assets.find(a=>a.variant===variant&&a.kind===kind)||null,registrationOnly:true,learnerReleaseVerified:false});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-three-point-cut-mission2-models.js"));
 else root.HSE_SOURCE_GRADE6_THREE_POINT_CUT_MISSION2_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_THREE_POINT_CUT_MISSION2_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(models){
 "use strict";
 const freeze=value=>{if(value&&typeof value==="object"&&!Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
 function generate(id,variant,level){
  if(!Number.isSafeInteger(level)||level<0||level>2)throw new RangeError("Unsupported three-point cut level");
  const model=models.solve(id,variant),top=model.layers.at(-1),math=s=>`<span class="math-inline-expression">${s}</span>`;
  const base="같은 크기의 정육면체 모양 쌓기나무를 빈틈없이 쌓아 그림과 같은 직육면체를 만들었습니다. 세 점 ㄱ, ㄴ, ㄷ을 지나는 평면으로 자릅니다. ";
  const bookSource=variant===0&&level===1;
  const promptText=bookSource?"크기가 같은 정육면체 모양의 쌓기나무를 다음과 같이 쌓아 놓고, 세 점 ㄱ, ㄴ, ㄷ을 지나는 평면으로 잘랐습니다. 잘려진 쌓기나무는 모두 몇 개입니까?":base+(level===0?"맨 위층에서 잘린 쌓기나무는 모두 몇 개인지 구하시오.":level===1?"잘린 쌓기나무는 모두 몇 개인지 구하시오.":"(1) 잘린 쌓기나무는 모두 몇 개인지 구하시오. (2) 자른 뒤 작은 조각을 하나도 버리지 않았을 때 조각은 모두 몇 개인지 구하시오.")+" (쌓기나무의 내부가 잘린 경우만 잘린 것으로 셉니다.)";
  const answer=level===0?top.cutCount:level===1?model.cutCount:[model.cutCount,model.splitPieceCount],sum=model.layers.map(r=>r.cutCount).join("+");
  const solutionText=(bookSource?"풀이 기준: 쌓기나무는 빈틈없이 쌓여 있고, 쌓기나무의 내부가 잘린 경우만 잘린 것으로 셉니다. ":"")+(level===0?`맨 위층의 절단면에서 쌓기나무 칸을 세면 ${top.cutCount}개입니다.`:`절단면에서 작은 부분 하나가 내부가 잘린 쌓기나무 한 개에 해당합니다. 아래층부터 ${model.layers.map(r=>`${r.cutCount}개`).join(", ")}이므로 ${math(`${sum}=${model.cutCount}`)}입니다.`+(level===2?` 원래 쌓기나무가 ${model.totalCount}개이고, 잘린 쌓기나무 한 개마다 조각이 한 개씩 늘어나므로 ${math(`${model.totalCount}+${model.cutCount}=${model.splitPieceCount}`)}개입니다.`:""));
  return freeze({...model,model,level,promptText,studentGiven:{promptText,dimensions:model.dimensions,points:model.points,sectionEdges:model.sectionEdges,solidFilled:true,layerCue:null,responseLayers:[]},
   requestedLayers:level===0?[model.height]:model.layers.map(r=>r.layer),layerCue:null,responseLayers:[],requiresLayerDrawing:false,sourceConditionsClarified:true,requiresOriginalReview:true,requestedAnswerUnique:true,
   answer,answerOrder:level===2?["cut-cubes","all-resulting-pieces"]:[level===0?"top-layer-cut-cubes":"cut-cubes"],answerUnit:"개",solutionText,
   difficultyDesign:{scope:level===0?"top-layer-only":level===1?"all-interior-cut-cubes":"all-cut-cubes-and-resulting-piece-count",empiricallyCalibrated:false},
   structuralFingerprint:`${id}:v${variant}:level${level}:solid-three-corner-plane`,sourceExact:false,originalSourceReleaseStatus:"locked",officialAnswerVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,humanApproved:false,learnerReleaseVerified:false,empiricallyCalibrated:false});
 }
 return freeze({generate,sourceItemId:models.sourceItemId,sourceItemIds:models.sourceItemIds,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-three-point-cut-mission2-contracts.js"));
 else root.HSE_SOURCE_GRADE6_THREE_POINT_CUT_MISSION2_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_THREE_POINT_CUT_MISSION2_CONTRACTS);
})(typeof window!=="undefined"?window:globalThis,function(contracts){
 "use strict";
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 function sectionSvg(q){
  const m=q.model,pad=42,w=420,xs=m.flatSection.map(p=>p[0]),ys=m.flatSection.map(p=>p[1]),left=Math.min(...xs),top=Math.min(...ys),scale=(w-2*pad)/(Math.max(...xs)-left),h=(Math.max(...ys)-top)*scale+2*pad;
  const xy=p=>[(p[0]-left)*scale+pad,(p[1]-top)*scale+pad],center=[xs.reduce((a,b)=>a+b,0)/xs.length,ys.reduce((a,b)=>a+b,0)/ys.length];
  const pieces=m.sections.map(s=>`<polygon data-cell="${s.cell.join(",")}" data-cut="true" data-requested="${q.requestedLayers.includes(s.cell[1]+1)}" points="${s.flatPolygon.map(p=>xy(p).map(n=>n.toFixed(5)).join(",")).join(" ")}" fill="${q.requestedLayers.includes(s.cell[1]+1)?"#cedfcf":"#fff"}" stroke="#000" stroke-width="1"/>`).join("");
  const labels=Object.entries(m.flatPoints).map(([name,p])=>{const [x,y]=xy(p),normal=[p[0]-center[0],p[1]-center[1]],length=Math.hypot(...normal);return`<text data-owner-id="${escape(name)}" x="${x+normal[0]/length*25}" y="${y+normal[1]/length*25}" text-anchor="middle" dominant-baseline="central">${escape(name)}</text>`;}).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" class="source62-three-point-section" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="평면으로 잘린 쌓기나무의 절단면"><g data-role="section-pieces">${pieces}</g><g fill="#000" font-family="Malgun Gothic,Arial,sans-serif" font-size="18" font-weight="400">${labels}</g></svg>`;
 }
 function render(id,variant,level){
  const q=contracts.generate(id,variant,level),answer=Array.isArray(q.answer)?q.answer.map((n,i)=>`(${i+1}) ${n}개`).join("; "):`${q.answer}개`;
  return Object.freeze({...q,answer,prompt:`<div class="source62-three-point-given"><p>${escape(q.promptText)}</p><div class="source62-three-point-solid" data-three-point-solid="given"></div></div>`,
   answerVisual:`<div class="source62-three-point-answer"><div class="source62-three-point-solid" data-three-point-solid="answer"></div><figure>${sectionSvg(q)}<figcaption>평면으로 자른 면</figcaption></figure><p>${level===0?"초록색 부분은 맨 위층에서 내부가 잘린 쌓기나무입니다.":"초록색 부분 하나가 내부가 잘린 쌓기나무 한 개에 해당합니다."}</p></div>`,solution:q.solutionText,answerKeyVisual:true});
 }
 return Object.freeze({render,sectionSvg,sourceItemId:contracts.sourceItemId,sourceItemIds:contracts.sourceItemIds,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-three-point-cut-mission2-contracts.js"),require("./source-6-2-three-point-cut-mission2-presentation.js"),()=>require("./source-6-2-three-point-cut-mission2-assets.js"));
 else root.HSE_SOURCE_GRADE6_THREE_POINT_CUT_MISSION2_BANK_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_THREE_POINT_CUT_MISSION2_CONTRACTS,root.HSE_SOURCE_GRADE6_THREE_POINT_CUT_MISSION2_PRESENTATION,()=>root.HSE_SOURCE_GRADE6_THREE_POINT_CUT_MISSION2_ASSETS);
})(typeof window!=="undefined"?window:globalThis,function(contracts,prototype,getAssets){
 "use strict";
 const id=contracts.sourceItemId;
 function assetFor(q,phase){
  const kind=phase==="given"?"given":q.level===0?"answer-top":"answer-all",a=getAssets()?.image(q.variant,kind);
  if(!a||a.sourceItemId!==id||a.variant!==q.variant||a.kind!==kind||a.width!==1600||!Number.isSafeInteger(a.height)||a.height<800||a.height>2000||a.glyphSize!==72||JSON.stringify(a.dimensions)!==JSON.stringify(q.model.dimensions)||a.sourceSectionEdges!=="three-dashed-traces"||!/^[a-f0-9]{64}$/.test(a.sha256))throw new Error("Unverified three-point cut asset");
  return a;
 }
 function button(q,phase){
  const section=phase==="section",a=section?null:assetFor(q,phase),label=section?"절단면 그림 확대":"입체 그림 확대";
  return `<button type="button" class="source62-m3-image-button${section?" source62-three-point-section-button":""}" data-m3-figure="${q.variant}" data-source-figure-family="three-point-cut-mission2" data-source-figure-phase="${phase}" data-source-difficulty-level="${q.level}" aria-label="${label}" title="${label}">${section?prototype.sectionSvg(q):`<img src="./assets/source-6-2-three-point-cut-mission2/${a.file}" width="${a.width}" height="${a.height}" alt="직육면체와 세 점 ㄱ, ㄴ, ㄷ을 잇는 점선" data-glyph-size="72">`}</button>`;
 }
 const context=(q,role,html)=>`<div data-three-point-context="${role}" data-source-item-id="${id}" data-variant="${q.variant}" data-level="${q.level}">${html}</div>`;
 function problemHtml(q){const p=prototype.render(id,q.variant,q.level);return context(q,"problem",p.prompt.replace('<div class="source62-three-point-solid" data-three-point-solid="given"></div>',`<div class="source62-three-point-solid" data-three-point-solid="given">${button(q,"given")}</div>`));}
 function answerHtml(q){const p=prototype.render(id,q.variant,q.level);return context(q,"teacher",p.answerVisual.replace('<div class="source62-three-point-solid" data-three-point-solid="answer"></div>',`<div class="source62-three-point-solid" data-three-point-solid="answer">${button(q,"answer")}</div>`).replace(prototype.sectionSvg(q),button(q,"section")));}
 function render(source,variant,level){const q=prototype.render(source,variant,level);return Object.freeze({...q,prompt:problemHtml(q),answerVisual:answerHtml(q)});}
 function zoomFigure(variant,level,phase,role){
  if(!Number.isSafeInteger(variant)||variant<0||variant>2||!Number.isSafeInteger(level)||level<0||level>2||!["problem","teacher"].includes(role)||(role==="problem"?phase!=="given":!["answer","section"].includes(phase)))throw new RangeError("Invalid three-point cut zoom owner");
  const q=contracts.generate(id,variant,level);
  if(phase==="section"){const svg=prototype.sectionSvg(q),size=/viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);return Object.freeze({source:`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,width:Number(size[1]),height:Number(size[2]),label:"확대한 절단면 정답 그림",revisionKey:`${variant}:${level}:section:teacher:${q.structuralFingerprint}`});}
  const a=assetFor(q,phase);return Object.freeze({source:`./assets/source-6-2-three-point-cut-mission2/${a.file}`,width:a.width,height:a.height,label:role==="problem"?"확대한 문제 그림":"확대한 정답 그림",revisionKey:`${variant}:${level}:${phase}:${role}:${a.sha256}`});
 }
 return Object.freeze({render,problemHtml,answerHtml,zoomFigure,sourceItemId:id,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
 "use strict";
 const api=window.HSE_GENERATORS,models=window.HSE_SOURCE_GRADE6_THREE_POINT_CUT_MISSION2_MODELS,contracts=window.HSE_SOURCE_GRADE6_THREE_POINT_CUT_MISSION2_CONTRACTS,presentation=window.HSE_SOURCE_GRADE6_THREE_POINT_CUT_MISSION2_BANK_PRESENTATION;
 if(!api||!models||!contracts||!presentation||typeof api.generatorKey!=="function"||typeof api.generate!=="function"||!Array.isArray(api.names))throw new Error("Three-point cut dependencies must load first");
 const id="6-2-u3-e4-mission-2",key="sourceGrade6SecondSpaceE4ThreePointPrismCut",previousKey=api.generatorKey,previousGenerate=api.generate;
 const owns=t=>t?.sourceItemId===id||t?.generatorKey===key,matches=t=>t!==null&&typeof t==="object"&&!Array.isArray(t)&&Object.hasOwn(t,"sourceItemId")&&Object.hasOwn(t,"generatorKey")&&t.sourceItemId===id&&t.generatorKey===key;
 api.generatorKey=function(t){return matches(t)?t.reviewLocked?"":key:owns(t)?"":previousKey.apply(this,arguments);};
 api.generate=function(t,rank,offset,seed,variant){
  if(!matches(t))return owns(t)?null:previousGenerate.apply(this,arguments);if(t.reviewLocked)return null;if(offset===undefined)offset=0;if(variant===undefined)variant=0;
  if((rank!==undefined&&!Number.isFinite(rank))||![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw new RangeError("Unsupported three-point cut difficulty or variant");
  const pool=variant%3,level=offset+1,expected=contracts.generate(id,pool,level);let q;
  try{q=presentation.render(id,pool,level);if(q.prompt!==presentation.problemHtml(expected)||q.answerVisual!==presentation.answerHtml(expected))return null;}catch{return null;}
  const answer=Array.isArray(expected.answer)?expected.answer.map((n,i)=>`(${i+1}) ${n}개`).join("; "):`${expected.answer}개`;
  if(!q||q.sourceItemId!==id||q.variant!==pool||q.level!==level||q.requestedAnswerUnique!==true||q.sourceConditionsClarified!==true||q.requiresOriginalReview!==true||q.originalSourceReleaseStatus!=="locked"||q.sourceExact!==false||
   ["officialAnswerVerified","publisherAnswerVerified","handwrittenAnswerVerified","humanApproved","learnerReleaseVerified","empiricallyCalibrated"].some(f=>q[f]!==false)||q.difficultyDesign?.empiricallyCalibrated!==false||
   q.layerCue!==null||q.studentGiven?.layerCue!==null||q.requiresLayerDrawing!==false||!Array.isArray(q.responseLayers)||q.responseLayers.length||!Array.isArray(q.studentGiven.responseLayers)||q.studentGiven.responseLayers.length||
   JSON.stringify(q.model)!==JSON.stringify(expected.model)||JSON.stringify(q.studentGiven)!==JSON.stringify(expected.studentGiven)||JSON.stringify(q.answerOrder)!==JSON.stringify(expected.answerOrder)||q.promptText!==expected.promptText||q.solution!==expected.solutionText||q.answer!==answer||
   /<(?:table|svg)\b|math-inline-expression|data-layer=|source62-three-point-answer/.test(q.prompt))return null;
  return {...q,generator:key,levelRank:rank,difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${id}:v${pool}`,answerPageLayout:"full-width",variantProvenance:pool===0&&level===1?"source-conditions-clarified":"source-conditions-clarified-variant",sourceConditionProvenance:"explicit-learner-given-conditions",registrationOnly:true};
 };
 if(!api.names.includes(key))api.names.push(key);window.HSE_SOURCE_GRADE6_THREE_POINT_CUT_MISSION2_QUESTIONS=Object.freeze({keys:Object.freeze({[id]:key}),registrationOnly:true,learnerReleaseVerified:false});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-plane-cut-models.js"));
 else root.HSE_SOURCE_GRADE6_LAYER_CUT_MISSION3_MODELS=factory(root.HSE_SOURCE_GRADE6_PLANE_CUT_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(shared){
 "use strict";
 const id="6-2-u3-e4-mission-3",freeze=value=>{if(value&&typeof value==="object"&&!Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
 const minus=(a,b)=>a.map((n,i)=>n-b[i]),dot=(a,b)=>a.reduce((s,n,i)=>s+n*b[i],0),unit=a=>a.map(n=>n/Math.hypot(...a));
 function solve(sourceItemId,variant){
  if(sourceItemId!==id||!Number.isSafeInteger(variant)||variant<0||variant>2)throw new RangeError("Unsupported layer-section source or variant");
  const base=shared.solve(id,variant),n=base.n,origin=base.points.B,horizontal=unit(minus(base.points.A,origin)),towardBottom=minus(base.points.C,origin),vertical=unit(towardBottom.map((v,i)=>v-dot(towardBottom,horizontal)*horizontal[i]));
  const flatten=p=>[dot(minus(p,origin),horizontal),dot(minus(p,origin),vertical)];
  const layers=base.layers.map(row=>{
   const lower=row.layer-1,upper=row.layer,section=shared.sectionPolygon([0,lower,0],[n,upper,n],base.plane),bandXZ=[...new Map(section.map(p=>[[p[0],p[2]].map(v=>v.toFixed(10)).join(","),[p[0],p[2]]])).values()];
   return {...row,bandXZ,givenResponsePointsXZ:row.slabTraces[1].map(p=>p.slice())};
  });
  const sectionEdges=[["A","B"],["B","C"],["C","A"]].map(([from,to])=>({from,to,a:base.points[from],b:base.points[to],style:"solid"}));
  const sections=base.cutCells.map(cell=>{const polygon=shared.sectionPolygon(cell,cell.map(n=>n+1),base.plane);return{cell,polygon,flatPolygon:polygon.map(flatten)};});
  return freeze({...base,layers,sectionEdges,sections,flatSection:base.planeSection.map(flatten),flatPoints:Object.fromEntries(Object.entries(base.points).map(([name,p])=>[name,flatten(p)])),
   totalCount:base.cubes.length,splitPieceCount:base.cubes.length+base.cutCount,sourceProjection:{kind:"cabinet",depthX:.5,depthY:.5},
   sourceResponseOrder:layers.map(r=>r.layer).reverse(),sourceResponseGiven:"upper-face-section-trace-endpoints",responseGeometry:"actual-slab-section-projection-not-cut-cell-union",sourceExact:false,originalSourceReleaseStatus:"locked"});
 }
 return freeze({solve,sourceItemId:id,sourceItemIds:[id],registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-layer-cut-mission3-models.js"));
 else root.HSE_SOURCE_GRADE6_LAYER_CUT_MISSION3_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_LAYER_CUT_MISSION3_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(models){
 "use strict";
 const freeze=v=>{if(v&&typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
 function generate(id,variant,level){
  if(!Number.isSafeInteger(level)||level<0||level>2)throw new RangeError("Unsupported layer-section level");
  const model=models.solve(id,variant),requestedLayers=level===0?[model.n]:model.sourceResponseOrder;
  const selected=model.layers.filter(row=>requestedLayers.includes(row.layer)),cutCount=selected.reduce((sum,row)=>sum+row.cutCount,0);
  const bookSource=variant===0&&level===1&&model.totalCount===64;
  const promptText=bookSource?"쌓기나무 64개로 만든 정육면체를 꼭짓점 A, B, C를 통과하는 평면으로 잘랐습니다. 단면의 위에서 본 모양을 각 층별로 나타내고, 잘린 쌓기나무의 개수를 구하시오.":`같은 크기의 쌓기나무 ${model.totalCount}개로 만든 정육면체를 세 꼭짓점 A, B, C를 지나는 평면으로 자릅니다. `+(level===0?"맨 위층의 단면을 위에서 본 모양으로 나타내고, 맨 위층에서 잘린 쌓기나무는 몇 개인지 구하시오.":"각 층의 단면을 위에서 본 모양으로 나타내고, 잘린 쌓기나무는 모두 몇 개인지 구하시오.")+(level===2?" 자른 뒤 작은 조각을 하나도 버리지 않았을 때 조각은 모두 몇 개인지 구하시오.":"")+" (쌓기나무의 내부가 잘린 경우만 잘린 것으로 셉니다.)";
  return freeze({sourceItemId:id,variant,level,model,promptText,requestedLayers,responseLayers:requestedLayers,requiresLayerDrawing:true,
   studentGiven:{promptText,dimensions:model.dimensions,points:model.points,sectionEdges:model.sectionEdges,solidFilled:true,responseLayers:requestedLayers},
   answer:level===2?[cutCount,model.splitPieceCount]:cutCount,answerUnit:"개",answerOrder:level===2?["cut-cubes","all-resulting-pieces"]:["cut-cubes"],
   answerDrawing:selected.map(row=>({layer:row.layer,polygonXZ:row.bandXZ})),answerDrawingRequired:true,answerVisualRequired:true,
   drawingRubric:{requiredLayers:requestedLayers,geometry:"actual-projected-section-band",numericAnswerAloneSufficient:false,automaticDrawingGradingImplemented:false},
   solutionText:(bookSource?"풀이 기준: 쌓기나무의 내부가 잘린 경우만 잘린 것으로 셉니다. ":"")+`층별 단면의 작은 부분 하나가 내부가 잘린 쌓기나무 한 개에 해당합니다. ${selected.slice().reverse().map(row=>`${row.layer}층 ${row.cutCount}개`).join(", ")}이므로 ${cutCount}개입니다.`+(level===2?` 잘린 쌓기나무 한 개마다 조각이 한 개씩 늘어나므로 ${model.totalCount}+${cutCount}=${model.splitPieceCount}개입니다.`:""),
   structuralFingerprint:`${id}:v${variant}:level${level}:actual-section-bands`,requestedAnswerUnique:true,numericAnswerDoesNotValidateDrawing:true,
   difficultyDesign:{scope:level===0?"highest-layer-drawing-and-count":level===1?"original-all-layer-drawing-and-count":"all-layer-drawing-cut-and-fragment-count",empiricallyCalibrated:false},
   sourceExact:false,originalSourceReleaseStatus:"locked",officialAnswerVerified:false,publisherAnswerVerified:false,humanApproved:false,learnerReleaseVerified:false,empiricallyCalibrated:false});
 }
 return freeze({generate,sourceItemId:models.sourceItemId,sourceItemIds:models.sourceItemIds,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-layer-cut-mission3-contracts.js"),()=>require("./source-6-2-plane-cut-assets.js"));
 else root.HSE_SOURCE_GRADE6_LAYER_CUT_MISSION3_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_LAYER_CUT_MISSION3_CONTRACTS,()=>root.HSE_SOURCE_GRADE6_PLANE_CUT_ASSETS);
})(typeof window!=="undefined"?window:globalThis,function(contracts,getAssets){
 "use strict";
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 function grid(q,layer,role){
  if(!["problem","teacher"].includes(role)||!q.requestedLayers.includes(layer))throw new RangeError("Invalid layer diagram owner");
  const row=q.model.layers.find(r=>r.layer===layer),n=q.model.n,unit=28,pad=8,size=n*unit+2*pad,xy=p=>[pad+p[0]*unit,pad+(n-p[1])*unit];
  const band=role==="teacher"?`<polygon data-role="section-band" points="${row.bandXZ.map(p=>xy(p).join(",")).join(" ")}" fill="#dce8df" stroke="#000" stroke-width="1.25"/>`:"";
  const lines=[];for(let i=0;i<=n;i++){const p=pad+i*unit;lines.push(`<path d="M ${p} ${pad} V ${size-pad} M ${pad} ${p} H ${size-pad}" fill="none" stroke="#000" stroke-width="${i===0||i===n?1.1:.7}"/>`);}
  const dots=row.givenResponsePointsXZ.map(p=>{const[x,y]=xy(p);return`<circle data-role="given-endpoint" data-x="${p[0]}" data-z="${p[1]}" cx="${x}" cy="${y}" r="2.4" fill="#000"/>`;}).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" data-layer="${layer}" data-response-role="${role}" role="img" aria-label="${layer}층 ${role==="problem"?"답칸":"단면 정답"}">${band}${lines.join("")}${dots}</svg>`;
 }
 function layers(q,role){return `<div class="source62-layer-cut-grids" data-role="${role==="problem"?"blank-response-grids":"answer-section-bands"}">${q.requestedLayers.map(layer=>`<figure><figcaption>${layer}층</figcaption>${grid(q,layer,role)}${role==="teacher"?`<figcaption>${q.model.layers.find(row=>row.layer===layer).cutCount}개</figcaption>`:""}</figure>`).join("")}</div>`;}
 function given(q){
  const file=`${q.model.dimensions.join("x")}-given.png`,a=getAssets()?.image(file);
  if(!a||a.kind!=="given"||a.width!==1600||a.height!==1600||a.dimensions.some((n,i)=>n!==q.model.dimensions[i]))throw new Error("Invalid layer-section given asset");
  return `<span class="source62-layer-cut-solid" data-phase="given">${(typeof module==="object"&&module.exports?require("./source-6-2-solid-figures.js"):(typeof window!=="undefined"?window:globalThis).HSE62_SOLID_FIGURES).cutSolid(...q.model.dimensions)}</span>`;
 }
 function render(id,variant,level){
  const q=contracts.generate(id,variant,level),answer="단면은 아래 그림 참조. "+(Array.isArray(q.answer)?`잘린 쌓기나무 ${q.answer[0]}개, 조각 ${q.answer[1]}개`:`잘린 쌓기나무 ${q.answer}개`);
  return Object.freeze({...q,answer,prompt:`<div class="source62-layer-cut-problem" data-layer-cut-context="problem"><div class="source62-layer-cut-given"><p>${escape(q.promptText)}</p>${given(q)}</div>${layers(q,"problem")}</div>`,
   answerVisual:`<div class="source62-layer-cut-answer" data-layer-cut-context="teacher">${layers(q,"teacher")}</div>`,solution:q.solutionText,answerKeyVisual:true});
 }
 return Object.freeze({render,grid,sourceItemId:contracts.sourceItemId,sourceItemIds:contracts.sourceItemIds,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-layer-cut-mission3-contracts.js"),require("./source-6-2-layer-cut-mission3-presentation.js"),()=>require("./source-6-2-plane-cut-assets.js"));
 else root.HSE_SOURCE_GRADE6_LAYER_CUT_MISSION3_BANK_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_LAYER_CUT_MISSION3_CONTRACTS,root.HSE_SOURCE_GRADE6_LAYER_CUT_MISSION3_PRESENTATION,()=>root.HSE_SOURCE_GRADE6_PLANE_CUT_ASSETS);
})(typeof window!=="undefined"?window:globalThis,function(contracts,prototype,getAssets){
 "use strict";
 const id=contracts.sourceItemId,escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 function assetFor(q){const a=getAssets()?.image(`${q.model.dimensions.join("x")}-given.png`);if(!a||a.kind!=="given"||a.width!==1600||a.height!==1600||JSON.stringify(a.dimensions)!==JSON.stringify(q.model.dimensions)||!/^[a-f0-9]{64}$/.test(a.sha256))throw Error("Invalid layer-cut given image");return a;}
 function button(q,phase,layer){const a=phase==="given"?assetFor(q):null;if(a)return `<div class="source62-layer-cut-figure-button" data-source-figure-family="layer-cut-mission3-svg" data-m3-figure="${q.variant}" data-source-difficulty-level="${q.level}" data-source-figure-phase="given"><span class="source62-layer-cut-solid" data-phase="given">${(typeof module==="object"&&module.exports?require("./source-6-2-solid-figures.js"):(typeof window!=="undefined"?window:globalThis).HSE62_SOLID_FIGURES).cutSolid(...q.model.dimensions)}</span></div>`;return `<button type="button" class="source62-m3-image-button source62-layer-cut-figure-button" data-source-figure-family="layer-cut-mission3" data-m3-figure="${q.variant}" data-source-difficulty-level="${q.level}" data-source-figure-phase="${phase}"${layer===undefined?"":` data-source-answer-layer="${layer}"`} aria-label="그림 확대" title="그림 확대">${a?`<span class="source62-layer-cut-solid" data-phase="given">${(typeof module==="object"&&module.exports?require("./source-6-2-solid-figures.js"):(typeof window!=="undefined"?window:globalThis).HSE62_SOLID_FIGURES).cutSolid(...q.model.dimensions)}</span>`:prototype.grid(q,layer,"teacher")}</button>`;}
 const context=(q,role,html)=>`<div data-layer-cut-owner="${role}" data-source-item-id="${id}" data-variant="${q.variant}" data-level="${q.level}">${html}</div>`;
 function problemHtml(q){return context(q,"problem",`<div class="source62-layer-cut-problem"><div class="source62-layer-cut-given"><p>${escape(q.promptText)}</p>${button(q,"given")}</div><div class="source62-layer-cut-grids" data-role="blank-response-grids">${q.requestedLayers.map(layer=>`<figure><figcaption>${layer}층</figcaption>${prototype.grid(q,layer,"problem")}</figure>`).join("")}</div></div>`);}
 function answerHtml(q){return context(q,"teacher",`<div class="source62-layer-cut-answer" data-print-weight="compact"><div class="source62-layer-cut-grids" data-role="answer-section-bands">${q.requestedLayers.map(layer=>`<figure><figcaption>${layer}층</figcaption>${button(q,"section",layer)}<figcaption>${q.model.layers.find(r=>r.layer===layer).cutCount}개</figcaption></figure>`).join("")}</div></div>`);}
 const answerText=q=>"단면은 아래 그림 참조. "+(Array.isArray(q.answer)?`잘린 쌓기나무 ${q.answer[0]}개, 조각 ${q.answer[1]}개`:`잘린 쌓기나무 ${q.answer}개`);
 function render(source,variant,level){const q=contracts.generate(source,variant,level);return Object.freeze({...q,answer:answerText(q),prompt:problemHtml(q),answerVisual:answerHtml(q),solution:q.solutionText,answerKeyVisual:true});}
 function zoomFigure(variant,level,phase,role,layer){
  if(!Number.isSafeInteger(variant)||variant<0||variant>2||!Number.isSafeInteger(level)||level<0||level>2||!["problem","teacher"].includes(role)||(role==="problem"?phase!=="given"||layer!==undefined:phase!=="section"))throw RangeError("Invalid layer-cut zoom role");
  const q=contracts.generate(id,variant,level);if(phase==="given"){const a=assetFor(q);return Object.freeze({source:`./assets/source-6-2-plane-cut/${a.file}`,width:a.width,height:a.height,label:"확대한 문제 그림",revisionKey:`${variant}:${level}:given:${a.sha256}`});}
  if(!Number.isSafeInteger(layer)||!q.requestedLayers.includes(layer))throw RangeError("Invalid layer-cut zoom layer");
  const svg=prototype.grid(q,layer,"teacher"),size=q.model.n*28+16;return Object.freeze({source:`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,width:size,height:size,label:`${layer}층 단면 정답 그림`,revisionKey:`${variant}:${level}:${layer}:teacher:${q.structuralFingerprint}`});
 }
 return Object.freeze({render,problemHtml,answerHtml,answerText,zoomFigure,sourceItemId:id,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(()=>{
 "use strict";
 const api=window.HSE_GENERATORS,contracts=window.HSE_SOURCE_GRADE6_LAYER_CUT_MISSION3_CONTRACTS,presentation=window.HSE_SOURCE_GRADE6_LAYER_CUT_MISSION3_BANK_PRESENTATION;
 if(!api||!contracts||!presentation||typeof api.generatorKey!=="function"||typeof api.generate!=="function"||!Array.isArray(api.names))throw Error("Layer-section dependencies must load first");
 const raw="6-2-u3-e4-mission-3",id=raw+"-1",alias=raw+"-2",key="sourceGrade6SecondSpaceE4LayerSectionAndCount",previousKey=api.generatorKey,previousGenerate=api.generate;
 const owned=t=>[raw,id,alias].includes(t?.sourceItemId)||t?.generatorKey===key,matches=t=>t&&typeof t==="object"&&!Array.isArray(t)&&Object.hasOwn(t,"sourceItemId")&&Object.hasOwn(t,"generatorKey")&&t.sourceItemId===id&&t.generatorKey===key;
 api.generatorKey=function(t){return matches(t)?t.reviewLocked?"":key:owned(t)?"":previousKey.apply(this,arguments);};
 api.generate=function(t,rank,offset,seed,variant){
  if(!matches(t))return owned(t)?null:previousGenerate.apply(this,arguments);if(t.reviewLocked)return null;if(offset===undefined)offset=0;if(variant===undefined)variant=0;
  if((rank!==undefined&&!Number.isFinite(rank))||![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw RangeError("Invalid layer-cut variant or level");
  const pool=variant%3,level=offset+1,expected=contracts.generate(raw,pool,level);let q;
  try{q=presentation.render(raw,pool,level);if(q.prompt!==presentation.problemHtml(expected)||q.answerVisual!==presentation.answerHtml(expected))return null;}catch{return null;}
  if(!q||q.sourceItemId!==raw||q.variant!==pool||q.level!==level||q.requiresLayerDrawing!==true||q.answerDrawingRequired!==true||q.answerVisualRequired!==true||q.numericAnswerDoesNotValidateDrawing!==true||q.requestedAnswerUnique!==true||q.drawingRubric?.numericAnswerAloneSufficient!==false||q.drawingRubric?.automaticDrawingGradingImplemented!==false||q.originalSourceReleaseStatus!=="locked"||
   ["sourceExact","officialAnswerVerified","publisherAnswerVerified","humanApproved","learnerReleaseVerified","empiricallyCalibrated"].some(field=>q[field]!==false)||
   JSON.stringify(q.model)!==JSON.stringify(expected.model)||JSON.stringify(q.studentGiven)!==JSON.stringify(expected.studentGiven)||JSON.stringify(q.requestedLayers)!==JSON.stringify(expected.requestedLayers)||JSON.stringify(q.answerDrawing)!==JSON.stringify(expected.answerDrawing)||JSON.stringify(q.drawingRubric)!==JSON.stringify(expected.drawingRubric)||JSON.stringify(q.difficultyDesign)!==JSON.stringify(expected.difficultyDesign)||q.promptText!==expected.promptText||q.solution!==expected.solutionText||q.structuralFingerprint!==expected.structuralFingerprint||q.answer!==presentation.answerText(expected)||q.answerKeyVisual!==true)return null;
  return {...q,sourceItemId:id,rawSourceItemId:raw,generator:key,levelRank:rank,difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${id}:v${pool}`,sourceRelationship:"same-source-compound-owner",answerPageLayout:"full-width",variantProvenance:pool===0&&level===1?"source-conditions-clarified":"source-conditions-clarified-variant",registrationOnly:true};
 };
 if(!api.names.includes(key))api.names.push(key);window.HSE_SOURCE_GRADE6_LAYER_CUT_MISSION3_QUESTIONS=Object.freeze({sourceItemId:id,rawSourceItemId:raw,aliasId:alias,key,registrationOnly:true,learnerReleaseVerified:false});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
