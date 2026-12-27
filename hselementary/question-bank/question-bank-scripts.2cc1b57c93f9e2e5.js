
try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory();
 else root.HSE_SOURCE_GRADE6_ISO_CUBE_SVG=factory();
})(typeof window!=="undefined"?window:globalThis,function(){
 "use strict";
 // 6-2 3단원 개념탐구 4 Mission 4·5 변형(pool 1·2)의 입체 그림.
 // 원문 PNG와 같은 방향(위·오른쪽(+x)·앞(-z) 면이 보임)과 같은 면 색(source-6-2-stack-renderer.mjs의 FACE_COLORS·MARKED_FACE_COLORS)으로 그린다.
 // 좌표: x는 오른쪽 앞, y는 위, z는 오른쪽 뒤. 바라보는 쪽은 (1,1,-1).
 const VIEW=[1,1,-1],FACES=["x","y","z"],key=c=>c.join(",");
 const FILL={plain:{x:"#c5d9dc",y:"#fafcf8",z:"#e2eee8"},marked:{x:"#333333",y:"#555555",z:"#3d3d3d"}};
 const STROKE="#667272",UNIT=100,STROKE_WIDTH=1.5;
 const freeze=v=>{if(v&&typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
 const validCells=cells=>Array.isArray(cells)&&cells.length>0&&cells.length<=400&&cells.every(c=>Array.isArray(c)&&c.length===3&&c.every(Number.isSafeInteger))&&new Set(cells.map(key)).size===cells.length;
 const depth=c=>c[0]+c[1]-c[2];
 const project=(x,y,z)=>[(x+z)*Math.sqrt(3)/2*UNIT,((x-z)/2-y)*UNIT];
 // 면마다 꼭짓점(셀 [x,x+1]×[y,y+1]×[z,z+1]).
 function corners(c,face){
  const[x,y,z]=c;
  if(face==="y")return[[x,y+1,z],[x+1,y+1,z],[x+1,y+1,z+1],[x,y+1,z+1]];
  if(face==="x")return[[x+1,y,z],[x+1,y,z+1],[x+1,y+1,z+1],[x+1,y+1,z]];
  return[[x,y,z],[x+1,y,z],[x+1,y+1,z],[x,y+1,z]];
 }
 const neighbour=(c,face)=>face==="x"?[c[0]+1,c[1],c[2]]:face==="y"?[c[0],c[1]+1,c[2]]:[c[0],c[1],c[2]-1];
 function rayHitsBox(origin,box){
  let near=-Infinity,far=Infinity;
  for(let i=0;i<3;i++){
   const lo=box[i],hi=box[i]+1;
   if(VIEW[i]===0){if(origin[i]<lo||origin[i]>hi)return false;continue;}
   let a=(lo-origin[i])/VIEW[i],b=(hi-origin[i])/VIEW[i];if(a>b)[a,b]=[b,a];
   near=Math.max(near,a);far=Math.min(far,b);
  }
  return far>=Math.max(near,1e-9);
 }
 // 각 쌓기나무의 보이는 세 면마다 3×3 점에서 보는 쪽으로 빛을 쏘아 가려지지 않은 점을 센다(원문 PNG 렌더러의 visibleSamples와 같은 기준).
 function visibility(cells){
  if(!validCells(cells))throw RangeError("Invalid cube cells");
  const faces=cells.map((c,i)=>FACES.map(face=>{
   let count=0;const axis=face==="x"?0:face==="y"?1:2,others=[0,1,2].filter(a=>a!==axis);
   for(const a of[-.3,0,.3])for(const b of[-.3,0,.3]){
    const p=c.map(n=>n+.5);p[axis]+=face==="z"?-.5:.5;p[others[0]]+=a;p[others[1]]+=b;
    const origin=p.map((n,k)=>n+1e-6*VIEW[k]);
    if(!cells.some((o,j)=>j!==i&&rayHitsBox(origin,o)))count++;
   }
   return count;
  }));
  const counts=faces.map(f=>f[0]+f[1]+f[2]);
  return freeze({faces,counts,readable:faces.map(f=>f.some(n=>n===9)),readableCubeCount:faces.filter(f=>f.some(n=>n===9)).length,visibleCubeCount:counts.filter(n=>n>0).length});
 }
 const fmt=n=>{const r=Math.round(n*10)/10;return Object.is(r,-0)?"0":String(r);};
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 // cells: 쌓기나무 칸, marked(cellIndex,face): 검게 칠할 면인지.
 function svg(cells,{marked=()=>false,label="쌓기나무 입체 그림",figureKey="",role="figure"}={}){
  if(!validCells(cells)||typeof marked!=="function")throw RangeError("Invalid cube drawing");
  const occupied=new Set(cells.map(key)),order=cells.map((c,i)=>i).sort((a,b)=>depth(cells[a])-depth(cells[b])||a-b);
  const points=[];for(const c of cells)for(const dx of[0,1])for(const dy of[0,1])for(const dz of[0,1])points.push(project(c[0]+dx,c[1]+dy,c[2]+dz));
  const minX=Math.min(...points.map(p=>p[0])),maxX=Math.max(...points.map(p=>p[0])),minY=Math.min(...points.map(p=>p[1])),maxY=Math.max(...points.map(p=>p[1]));
  const side=Math.max(maxX-minX,maxY-minY)+UNIT*.7,left=(minX+maxX)/2-side/2,top=(minY+maxY)/2-side/2;
  let markedFaces=0;const body=[];
  for(const i of order){
   const c=cells[i],parts=[];
   for(const face of["z","x","y"]){
    if(occupied.has(key(neighbour(c,face))))continue;
    const dark=marked(i,face)===true;if(dark)markedFaces++;
    parts.push(`<polygon points="${corners(c,face).map(p=>project(...p).map(fmt).join(",")).join(" ")}" fill="${FILL[dark?"marked":"plain"][face]}" data-face="${face}"${dark?' data-marked="true"':""}/>`);
   }
   // 가려진 쌓기나무도 빈 묶음으로 남겨 그림에 들어 있는 쌓기나무 전체를 읽을 수 있게 한다.
   body.push(`<g data-cell="${key(c)}">${parts.join("")}</g>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" class="source62-iso-cubes" viewBox="${fmt(left)} ${fmt(top)} ${fmt(side)} ${fmt(side)}" width="1600" height="1600" role="img" aria-label="${escape(label)}" data-figure-role="${escape(role)}" data-figure-key="${escape(figureKey)}" data-cube-count="${cells.length}" data-marked-face-count="${markedFaces}"><g stroke="${STROKE}" stroke-width="${STROKE_WIDTH}" stroke-linejoin="round">${body.join("")}</g></svg>`;
 }
 const dataUrl=markup=>`data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
 return freeze({visibility,svg,dataUrl,view:VIEW,fill:FILL,stroke:STROKE});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./generators.js"));
 else root.HSE_SOURCE_GRADE6_PENTACUBE_MISSION4_MODELS=factory(root.HSE_GENERATORS?.polycubes);
})(typeof window!=="undefined"?window:globalThis,function(geometry){
 "use strict";
 if(!geometry||typeof geometry.canonicalPolycube!=="function"||geometry.rotationTransforms?.length!==24)throw Error("Verified polycube geometry must load first");
 // pool 0은 원문 모양(인쇄 39쪽). pool 1·2는 같은 물음을 다른 네 쌓기나무 모양(바닥에 놓인 S자 모양, 한 줄 모양)으로 묻는 변형이다.
 const id="6-2-u3-e4-mission-4",bases=[[[0,0,0],[0,1,0],[0,0,1],[1,0,1]],[[0,0,0],[0,0,1],[1,0,1],[1,0,2]],[[0,0,0],[1,0,0],[2,0,0],[3,0,0]]],key=c=>c.join(","),directions=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
 const freeze=v=>{if(v&&typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;},sorted=cells=>cells.map(c=>c.slice()).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);
 const rotations=geometry.rotationTransforms.map((transform,index)=>{const columns=[[1,0,0],[0,1,0],[0,0,1]].map(transform),m=[0,1,2].map(row=>columns.map(c=>c[row])),det=m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);if(det!==1)throw Error("Reflection is not a physical rotation");return{index,matrix:m,determinant:det};});
 const valid=cells=>Array.isArray(cells)&&[4,5].includes(cells.length)&&new Set(cells.map(key)).size===cells.length&&cells.every(c=>Array.isArray(c)&&c.length===3&&c.every(Number.isSafeInteger));
 function orient(cells,index){if(!valid(cells)||!Number.isSafeInteger(index)||index<0||index>=24)throw RangeError("Invalid pentacube rigid orientation");return cells.map(c=>rotations[index].matrix.map(row=>row.reduce((sum,n,i)=>sum+n*c[i],0)));}
 // 원문(인쇄 39쪽) "돌렸을 때 같은 모양은 한 가지": 바닥에 놓인 모양을 바닥 위에서 돌려 겹치면 같은 모양(채점 답 10가지).
 const floorRotations=rotations.filter(r=>r.matrix[1][0]===0&&r.matrix[1][1]===1&&r.matrix[1][2]===0);
 if(floorRotations.length!==4)throw Error("Expected four floor rotations");
 const floorCanonical=cells=>floorRotations.map(r=>geometry.normalizedCellsKey(cells.map(c=>r.matrix.map(row=>row.reduce((sum,n,i)=>sum+n*c[i],0))))).sort()[0];
 function solve(sourceItemId,variant=0,level=1){
  if(sourceItemId!==id||!Number.isSafeInteger(variant)||variant<0||variant>=bases.length||!Number.isSafeInteger(level)||level<0||level>2)throw RangeError("Unsupported finite pentacube question");
  const cells=sorted(bases[variant]),occupied=new Set(cells.map(key)),frontier=new Map();
  for(const c of cells)for(const d of directions){const p=c.map((n,i)=>n+d[i]);if(!occupied.has(key(p)))frontier.set(key(p),p);}
  const allPositions=sorted([...frontier.values()]),supported=p=>p[1]===0||p[1]>0&&occupied.has(key([p[0],p[1]-1,p[2]]));
  const positions=level===0?allPositions.filter(p=>p[1]===0):level===1?allPositions.filter(supported):allPositions,groups=new Map();
  for(const added of positions){const canonical=(level===1?floorCanonical:geometry.canonicalPolycube)([...cells,added]);if(!groups.has(canonical))groups.set(canonical,[]);groups.get(canonical).push(added);}
  const classes=[...groups].sort(([a],[b])=>a.localeCompare(b,"en")).map(([canonical,members],index)=>{const ordered=sorted(members);return{index,canonical,positions:ordered,placementCount:ordered.length,witnesses:ordered.map(added=>({added,cells:sorted([...cells,added]),faceContacts:directions.reduce((sum,d)=>sum+Number(occupied.has(key(added.map((n,i)=>n+d[i])))),0)}))};});
  if(classes.reduce((sum,g)=>sum+g.placementCount,0)!==positions.length)throw Error("Incomplete pentacube partition");
  if(level===2&&classes.length!==geometry.addedCubeShapeCount(cells))throw Error("Pentacube frontier and existing counter disagree");
  return freeze({sourceItemId:id,variant,level,cells,allPositions,positions,classes,baseCubeCount:4,resultCubeCount:5,shapeCount:classes.length,placementCount:positions.length,answer:level===2?[classes.length,positions.length]:classes.length,
   equivalenceMode:level===1?"translation-and-4-floor-rotations":"translation-and-24-proper-rotations",addedCubeDistinguishedInComparison:false,allowedAttachment:"aligned-whole-square-face",baseRigid:true,gluedRigid:level===2,groundRestriction:["added-cube-on-fixed-ground","supported-on-fixed-ground-or-original-cube","none"][level],scope:["ground-addition-only","natural-fixed-floor-stacking","rigid-whole-face-attachment"][level],finiteVariantCount:bases.length,
   originalSourceReleaseStatus:"locked",sourceExact:false,officialAnswerVerified:false,publisherAnswerVerified:false,humanApproved:false,empiricallyCalibrated:false,learnerReleaseVerified:false,registrationOnly:true});
 }
 return freeze({solve,orient,rotations,floorRotations,floorCanonical,sourceItemId:id,sourceItemIds:[id],canonical:geometry.canonicalPolycube,pool:[0,1,2],bases,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-pentacube-mission4-models.js"));
 else root.HSE_SOURCE_GRADE6_PENTACUBE_MISSION4_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_PENTACUBE_MISSION4_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(models){
 "use strict";
 const freeze=value=>{if(value&&typeof value==="object"&&!Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
 function generate(id,variant,level){
  const model=models.solve(id,variant,level);
  const condition=[
   "처음 모양을 그대로 바닥에 놓고, 더 붙이는 쌓기나무도 바닥에 닿게 합니다. ",
   "처음 모양은 그림과 같이 바닥에 둡니다. 더 붙이는 쌓기나무의 밑면 전체는 바닥이나 처음 쌓기나무의 윗면에 닿아야 합니다. ",
   "처음 모양을 손에 들고 어느 방향으로든 붙일 수 있습니다. "
  ][level];
  const sourcePrompt="다음 그림과 같이 쌓기나무 4개로 만든 모양에 쌓기나무 1개를 더 쌓아서 만들 수 있는 모양은 모두 몇 가지인지 구하세요. (단, 돌렸을 때 같은 모양은 한 가지로 생각합니다.)";
  const floorCount=model.positions.filter(p=>p[1]===0).length,stackCount=model.positions.length-floorCount;
  const promptText=level===1?sourcePrompt:"같은 크기의 쌓기나무 네 개를 붙여 그림과 같은 모양을 만들었습니다. 정사각형 면끼리 꼭 맞게 쌓기나무 한 개를 더 붙입니다. "+condition+
   (level===2?"(1) 서로 다른 완성 모양은 모두 몇 가지입니까? (2) 처음 모양을 움직이지 않을 때 더 붙일 수 있는 자리는 모두 몇 군데입니까? ":"서로 다른 완성 모양은 모두 몇 가지입니까? ")+
   "(완성된 모양을 통째로 돌려서 꼭 겹치면 같은 모양으로 셉니다.)";
  const solutionText=level===1?`더 쌓는 쌓기나무는 바닥이나 다른 쌓기나무 위에 받쳐 놓아야 합니다. 쌓을 수 있는 자리는 바닥 ${floorCount}군데, 쌓기나무 위 ${stackCount}군데로 모두 ${model.placementCount}군데입니다. ${model.shapeCount===model.placementCount?`만든 모양을 바닥 위에서 돌려 보아도 서로 같아지는 것이 없으므로 ${model.shapeCount}가지입니다.`:`만든 모양을 바닥 위에서 돌려 꼭 겹쳐지는 것끼리 묶으면 ${model.shapeCount}가지입니다. 바닥 위에서 돌리기만 하고 뒤집지는 않으므로, 돌려서 겹쳐지지 않으면 다른 모양으로 셉니다.`}`:level===2?`더 붙일 수 있는 자리는 ${model.placementCount}군데입니다. 완성된 모양을 통째로 돌려 꼭 겹쳐지는 것끼리 묶으면 ${model.shapeCount}가지가 됩니다. 그림 아래의 수는 각 모양을 만들 수 있는 자리의 수입니다.`:
   (level===1?"바닥에 놓거나 처음 쌓기나무 위에 받쳐 쌓은 모양만 찾습니다. ":"새 쌓기나무도 바닥에 닿는 모양만 찾습니다. ")+`완성된 모양을 통째로 돌려 꼭 겹쳐지는 것끼리 묶으면 ${model.shapeCount}가지가 됩니다.`;
  return freeze({...model,model,promptText,solutionText,
   studentGiven:{promptText,cells:model.cells,scope:model.scope,baseRigid:true,allowedAttachment:model.allowedAttachment,groundRestriction:model.groundRestriction,layerCue:null,responseLayers:[]},
   layerCue:null,responseLayers:[],requiresLayerDrawing:false,sourceConditionsClarified:level!==1,sourceWordingExact:level===1,requestedAnswerUnique:true,
   answerOrder:level===2?["different-shapes","fixed-base-attachment-positions"]:["different-shapes"],
   answerDrawing:model.classes.map(group=>({canonical:group.canonical,placements:group.positions,placementCount:group.placementCount})),
   answerVisualRequired:true,answerDrawingRequired:false,structuralFingerprint:`${id}:${models.canonical(model.cells)}:${model.scope}`,
   learner_stage:"초등 6학년 2학기 · 황소 심화 · 공간과 입체",
   handwrittenAnswerVerified:false,
   difficultyDesign:{mode:["easy","source","hard"][level],sourceReferenceLevel:1,sourceGeometryMatches:variant===0,sourceConditionsExact:level===1,authoredCandidate:true,adoptionStatus:"pending",empiricallyCalibrated:false,
    structuralChange:["더 붙이는 쌓기나무도 바닥에 닿아야 합니다.","원문 그대로 바닥이나 쌓기나무 위에 받쳐 쌓은 모양을 바닥 위에서 돌려 비교합니다.","어느 방향으로든 붙인 뒤 모양의 수와 처음 모양에서 붙일 자리의 수를 구분합니다."][level]}
  });
 }
 return freeze({generate,sourceItemId:models.sourceItemId,sourceItemIds:models.sourceItemIds,pool:models.pool,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory();else root.HSE_SOURCE_GRADE6_PENTACUBE_MISSION4_ASSETS=factory();})(typeof window!=="undefined"?window:globalThis,function(){"use strict";const freeze=v=>{if(v&&typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;},assets=[{"file":"given.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":null,"scope":"source-given","kind":"given","canonical":null,"addedPosition":null,"cubeCount":4,"readableCubeCount":3,"width":1600,"height":1600,"sha256":"63985d16948281dbde73290827899192a5c67850a4d3bf60164e9e263fd8419f","heightColumnCompressionUsed":false},{"file":"shape-1.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":0,"scope":"ground-addition-only","kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,0;1,0,1","addedPosition":[0,0,-1],"cubeCount":5,"readableCubeCount":5,"width":1600,"height":1600,"sha256":"28d8223ce32f85dff6863de6578d6fade30653c96660cd287b61683981bfa7b4","heightColumnCompressionUsed":false},{"file":"shape-2.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":0,"scope":"ground-addition-only","kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,1;1,1,1","addedPosition":[-1,0,1],"cubeCount":5,"readableCubeCount":5,"width":1600,"height":1600,"sha256":"29ff0c4673bb40dd3915a15ccab4b7bdfec1c2c5c1981b4f560dbb024196daed","heightColumnCompressionUsed":false},{"file":"shape-3.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":0,"scope":"ground-addition-only","kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,2;1,1,2","addedPosition":[2,0,1],"cubeCount":5,"readableCubeCount":5,"width":1600,"height":1600,"sha256":"303fb1d8af6fcad5f021a0b679c3b4c789d377c1db9639d038689f8b8bdf402c","heightColumnCompressionUsed":false},{"file":"shape-4.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":0,"scope":"ground-addition-only","kind":"class","canonical":"0,0,0;0,0,1;0,1,0;0,1,1;1,0,0","addedPosition":[1,0,0],"cubeCount":5,"readableCubeCount":5,"width":1600,"height":1600,"sha256":"890a9aafc0000220869f2f1a0244e069984a88c9ad8a47fa7be4bf0065d0635f","heightColumnCompressionUsed":false},{"file":"shape-5.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":0,"scope":"ground-addition-only","kind":"class","canonical":"0,0,0;0,0,1;0,1,0;1,0,1;1,0,2","addedPosition":[1,0,2],"cubeCount":5,"readableCubeCount":5,"width":1600,"height":1600,"sha256":"e84530ed61f7a58eb9915b83fd70f5461125652f095883ee482215f028552d7b","heightColumnCompressionUsed":false},{"file":"shape-6.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":0,"scope":"ground-addition-only","kind":"class","canonical":"0,0,0;0,0,1;0,1,1;0,1,2;1,0,1","addedPosition":[-1,0,0],"cubeCount":5,"readableCubeCount":5,"width":1600,"height":1600,"sha256":"9fcde653320a7c492b9ae7abea89a02347fd4f8765337e3f10f80d4c3c4d69eb","heightColumnCompressionUsed":false},{"file":"shape-1.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":2,"scope":"rigid-whole-face-attachment","kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,0;1,0,1","addedPosition":[0,0,-1],"cubeCount":5,"readableCubeCount":5,"width":1600,"height":1600,"sha256":"28d8223ce32f85dff6863de6578d6fade30653c96660cd287b61683981bfa7b4","heightColumnCompressionUsed":false},{"file":"shape-2.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":2,"scope":"rigid-whole-face-attachment","kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,1;1,1,1","addedPosition":[-1,0,1],"cubeCount":5,"readableCubeCount":5,"width":1600,"height":1600,"sha256":"29ff0c4673bb40dd3915a15ccab4b7bdfec1c2c5c1981b4f560dbb024196daed","heightColumnCompressionUsed":false},{"file":"shape-3.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":2,"scope":"rigid-whole-face-attachment","kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,2;1,1,2","addedPosition":[2,0,1],"cubeCount":5,"readableCubeCount":5,"width":1600,"height":1600,"sha256":"303fb1d8af6fcad5f021a0b679c3b4c789d377c1db9639d038689f8b8bdf402c","heightColumnCompressionUsed":false},{"file":"shape-4.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":2,"scope":"rigid-whole-face-attachment","kind":"class","canonical":"0,0,0;0,0,1;0,1,0;0,1,1;1,0,0","addedPosition":[1,0,0],"cubeCount":5,"readableCubeCount":5,"width":1600,"height":1600,"sha256":"890a9aafc0000220869f2f1a0244e069984a88c9ad8a47fa7be4bf0065d0635f","heightColumnCompressionUsed":false},{"file":"shape-5.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":2,"scope":"rigid-whole-face-attachment","kind":"class","canonical":"0,0,0;0,0,1;0,1,0;1,0,1;1,0,2","addedPosition":[1,0,2],"cubeCount":5,"readableCubeCount":5,"width":1600,"height":1600,"sha256":"e84530ed61f7a58eb9915b83fd70f5461125652f095883ee482215f028552d7b","heightColumnCompressionUsed":false},{"file":"shape-8.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":2,"scope":"rigid-whole-face-attachment","kind":"class","canonical":"0,0,0;0,0,1;0,1,0;1,0,1;1,1,0","addedPosition":[1,1,0],"cubeCount":5,"readableCubeCount":5,"width":1600,"height":1600,"sha256":"a581315be6edc49e9dac200d80e004b69dc7650b58b62bd7e77c8ae66657b115","heightColumnCompressionUsed":false},{"file":"shape-6.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":2,"scope":"rigid-whole-face-attachment","kind":"class","canonical":"0,0,0;0,0,1;0,1,1;0,1,2;1,0,1","addedPosition":[-1,0,0],"cubeCount":5,"readableCubeCount":5,"width":1600,"height":1600,"sha256":"9fcde653320a7c492b9ae7abea89a02347fd4f8765337e3f10f80d4c3c4d69eb","heightColumnCompressionUsed":false},{"file":"shape-9.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":2,"scope":"rigid-whole-face-attachment","kind":"class","canonical":"0,0,0;0,0,1;0,1,1;1,1,1;1,1,2","addedPosition":[-1,1,0],"cubeCount":5,"readableCubeCount":5,"width":1600,"height":1600,"sha256":"bfbefff49214e957bd9ee8b0686fccf0d084969e8ab58744d56c527f322b98c6","heightColumnCompressionUsed":false},{"file":"level1-shape-1.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":1,"scope":"natural-fixed-floor-stacking","kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,0;1,0,1","addedPosition":[0,0,2],"cubeCount":5,"readableCubeCount":4,"visibleCubeCount":5,"addedCubeVisibleSamples":12,"hiddenCubesAreSupports":true,"floorTurned":false,"equivalence":"floor-rotation","width":1600,"height":1600,"sha256":"78f577c40cb8029a41a41f5879b9ef31b90168a82a6f47221a0fda1f9941778a","heightColumnCompressionUsed":false},{"file":"level1-shape-2.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":1,"scope":"natural-fixed-floor-stacking","kind":"class","canonical":"0,0,0;0,0,1;0,0,2;0,1,1;1,0,2","addedPosition":[0,0,-1],"cubeCount":5,"readableCubeCount":4,"visibleCubeCount":5,"addedCubeVisibleSamples":27,"hiddenCubesAreSupports":true,"floorTurned":false,"equivalence":"floor-rotation","width":1600,"height":1600,"sha256":"f3a6234e12cd1ec685392717713a023546efac5f75355b40361f4a7fda5bb18b","heightColumnCompressionUsed":false},{"file":"level1-shape-3.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":1,"scope":"natural-fixed-floor-stacking","kind":"class","canonical":"0,0,0;0,0,1;0,0,2;1,0,0;1,1,0","addedPosition":[2,0,1],"cubeCount":5,"readableCubeCount":4,"visibleCubeCount":5,"addedCubeVisibleSamples":27,"hiddenCubesAreSupports":true,"floorTurned":false,"equivalence":"floor-rotation","width":1600,"height":1600,"sha256":"f773b5b66d55d413f2a9afad859d58a797aeb5151048c31fccbbf5ed3082cb82","heightColumnCompressionUsed":false},{"file":"level1-shape-4.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":1,"scope":"natural-fixed-floor-stacking","kind":"class","canonical":"0,0,0;0,0,1;0,0,2;1,0,1;1,1,1","addedPosition":[-1,0,1],"cubeCount":5,"readableCubeCount":4,"visibleCubeCount":5,"addedCubeVisibleSamples":27,"hiddenCubesAreSupports":true,"floorTurned":true,"equivalence":"floor-rotation","width":1600,"height":1600,"sha256":"c2a3f80619b3b1fb97f97a538ed0981ff2f7a7d8b1c21f66e18fd574f327a9ff","heightColumnCompressionUsed":false},{"file":"level1-shape-5.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":1,"scope":"natural-fixed-floor-stacking","kind":"class","canonical":"0,0,0;0,0,1;0,1,0;0,1,1;1,0,1","addedPosition":[0,1,1],"cubeCount":5,"readableCubeCount":4,"visibleCubeCount":4,"addedCubeVisibleSamples":18,"hiddenCubesAreSupports":true,"floorTurned":false,"equivalence":"floor-rotation","width":1600,"height":1600,"sha256":"4adb27da309fd55447ba4bc62e1fbd1c1cc26b3e2a42c820fbd345f8af28920c","heightColumnCompressionUsed":false},{"file":"level1-shape-6.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":1,"scope":"natural-fixed-floor-stacking","kind":"class","canonical":"0,0,0;0,0,1;0,1,0;0,2,0;1,0,1","addedPosition":[0,2,0],"cubeCount":5,"readableCubeCount":4,"visibleCubeCount":5,"addedCubeVisibleSamples":27,"hiddenCubesAreSupports":true,"floorTurned":false,"equivalence":"floor-rotation","width":1600,"height":1600,"sha256":"8f792ac9ba1c4dd81f2bd87aaf51f320fa34c4ba19c65c984dd9aa287017cf85","heightColumnCompressionUsed":false},{"file":"level1-shape-7.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":1,"scope":"natural-fixed-floor-stacking","kind":"class","canonical":"0,0,0;0,0,1;0,1,0;1,0,0;1,0,1","addedPosition":[1,0,0],"cubeCount":5,"readableCubeCount":4,"visibleCubeCount":5,"addedCubeVisibleSamples":27,"hiddenCubesAreSupports":true,"floorTurned":false,"equivalence":"floor-rotation","width":1600,"height":1600,"sha256":"f1a1ab005ca3804dd510a93b96fe1281aa040453588376e22323f084ed2526e8","heightColumnCompressionUsed":false},{"file":"level1-shape-8.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":1,"scope":"natural-fixed-floor-stacking","kind":"class","canonical":"0,0,0;0,0,1;0,1,0;1,0,1;1,0,2","addedPosition":[1,0,2],"cubeCount":5,"readableCubeCount":4,"visibleCubeCount":5,"addedCubeVisibleSamples":18,"hiddenCubesAreSupports":true,"floorTurned":false,"equivalence":"floor-rotation","width":1600,"height":1600,"sha256":"59a4e2f5a6772c3d3e8025e00f3e599596d25a971581eb1f7a05b556bbfe61de","heightColumnCompressionUsed":false},{"file":"level1-shape-9.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":1,"scope":"natural-fixed-floor-stacking","kind":"class","canonical":"0,0,0;0,0,1;0,1,0;1,0,1;1,1,1","addedPosition":[1,1,1],"cubeCount":5,"readableCubeCount":4,"visibleCubeCount":4,"addedCubeVisibleSamples":27,"hiddenCubesAreSupports":true,"floorTurned":false,"equivalence":"floor-rotation","width":1600,"height":1600,"sha256":"0e614f94b742b4abc8eca5d61bdf45bf51828ce6217e9d904fbaec78a3139c3f","heightColumnCompressionUsed":false},{"file":"level1-shape-10.png","sourceItemId":"6-2-u3-e4-mission-4","variant":0,"level":1,"scope":"natural-fixed-floor-stacking","kind":"class","canonical":"0,0,0;1,0,0;1,0,1;1,1,0;2,0,1","addedPosition":[-1,0,0],"cubeCount":5,"readableCubeCount":4,"visibleCubeCount":5,"addedCubeVisibleSamples":14,"hiddenCubesAreSupports":true,"floorTurned":false,"equivalence":"floor-rotation","width":1600,"height":1600,"sha256":"bf1a234d8871e522936e57903286d2be4f81f0a3c44cf78570bf58eabe653974","heightColumnCompressionUsed":false}];return freeze({assets,image:(level,canonical=null)=>assets.find(a=>a.canonical===canonical&&(canonical===null?a.kind==="given":a.level===level))||null,registrationOnly:true,learnerReleaseVerified:false});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-pentacube-mission4-contracts.js"),()=>require("./source-6-2-pentacube-mission4-assets.js"),require("./source-6-2-pentacube-mission4-models.js"),()=>require("./source-6-2-iso-cube-svg.js"));
 else root.HSE_SOURCE_GRADE6_PENTACUBE_MISSION4_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_PENTACUBE_MISSION4_CONTRACTS,()=>root.HSE_SOURCE_GRADE6_PENTACUBE_MISSION4_ASSETS,root.HSE_SOURCE_GRADE6_PENTACUBE_MISSION4_MODELS,()=>root.HSE_SOURCE_GRADE6_ISO_CUBE_SVG);
})(typeof window!=="undefined"?window:globalThis,function(contracts,getAssets,models,getIso){
 "use strict";
 const id=contracts.sourceItemId,escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 function assetFor(q,index){
  const given=index==="given",group=given?null:q.model.classes[index],asset=getAssets()?.image(q.level,given?null:group?.canonical);
  if(!asset||!given&&(!Number.isSafeInteger(index)||!group)||asset.sourceItemId!==id||asset.variant!==0||asset.kind!==(given?"given":"class")||asset.canonical!==(given?null:group.canonical)||asset.width!==1600||asset.height!==1600||asset.cubeCount!==(given?4:5)||(given?asset.readableCubeCount!==3:q.level===1?!(asset.hiddenCubesAreSupports===true&&asset.visibleCubeCount>=4&&asset.readableCubeCount>=4&&asset.addedCubeVisibleSamples>=9&&asset.equivalence==="floor-rotation"):asset.readableCubeCount!==5)||asset.heightColumnCompressionUsed!==false||!/^[a-f0-9]{64}$/.test(asset.sha256)||
   (given?asset.level!==null||asset.scope!=="source-given"||asset.addedPosition!==null:asset.level!==q.level||asset.scope!==q.scope||!group.positions.some(p=>JSON.stringify(p)===JSON.stringify(asset.addedPosition))))throw Error("Unverified pentacube scope or drawing");
  return asset;
 }
 // pool 1·2: PNG 대신 같은 방향·같은 색의 SVG로 그린다. 정답 그림은 각 모양을 만드는 자리 중 하나와 바닥 위 회전(어려움은 모든 회전)을 골라
 // 쌓기나무 다섯 개의 한 면 이상이 온전히 보이고(보통 난이도는 위 쌓기나무를 받치는 쌓기나무만 가려져도 됨) 검은 쌓기나무가 두 면 이상 보이게 한다.
 const identity=models.floorRotations.find(r=>r.matrix.every((row,i)=>row.every((n,j)=>n===(i===j?1:0)))),keyOf=c=>c.join(","),better=(a,b)=>{for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]>b[i];return false;};
 function svgPose(q,index){
  const group=q.model.classes[index],iso=getIso();if(!iso||!group)throw RangeError("Invalid pentacube SVG class");
  const floorIds=new Set(models.floorRotations.map(r=>r.index)),rotations=q.level===2?[...models.floorRotations,...models.rotations.filter(r=>!floorIds.has(r.index))]:models.floorRotations;let best=null;
  group.witnesses.forEach((witness,member)=>rotations.forEach(rotation=>{
   const cells=models.orient(witness.cells,rotation.index),added=models.orient([...q.model.cells,witness.added],rotation.index).at(-1),addedIndex=cells.findIndex(c=>keyOf(c)===keyOf(added)),vis=iso.visibility(cells),occupied=new Set(cells.map(keyOf));
   const hidden=cells.map((c,i)=>i).filter(i=>!vis.readable[i]),supportsOnly=hidden.every(i=>i!==addedIndex&&occupied.has(keyOf([cells[i][0],cells[i][1]+1,cells[i][2]])));
   const valid=q.level===1?supportsOnly:hidden.length===0,score=[valid,vis.counts[addedIndex]>=18,floorIds.has(rotation.index),hidden.length===0,rotation.index===identity.index,Math.min(...vis.counts),vis.counts.reduce((a,b)=>a+b,0)].map(Number);
   if(!best||better(score,best.score))best={score,cells,addedIndex,hiddenCount:hidden.length,turned:rotation.index!==identity.index,rotationIndex:rotation.index,witnessIndex:member,addedPosition:witness.added,visibility:vis};
  }));
  if(!best||best.score[0]!==1||best.score[1]!==1)throw Error("No readable pentacube SVG pose");
  return best;
 }
 function svgFigure(q,index){
  const iso=getIso(),given=index==="given";
  if(given){const vis=iso.visibility(q.model.cells);if(vis.readableCubeCount!==4)throw Error("Unreadable pentacube given SVG");return iso.svg(q.model.cells,{label:"같은 크기의 쌓기나무 네 개를 붙인 모양",figureKey:`${id}:v${q.variant}:given`,role:"problem"});}
  const pose=svgPose(q,index);return iso.svg(pose.cells,{marked:i=>i===pose.addedIndex,label:`서로 다른 완성 모양 ${index+1}`,figureKey:`${id}:v${q.variant}:${q.level}:${index}`,role:"teacher"});
 }
 function image(q,index){if(q.variant!==0)return `<button type="button" class="source62-m3-image-button" data-m3-figure="${q.variant}" data-source-figure-family="cube-addition" data-source-difficulty-level="${q.level}" data-source-class-index="${index}" title="입체 그림 확대" aria-label="입체 그림 확대">${svgFigure(q,index)}</button>`;
  const a=assetFor(q,index);return `<button type="button" class="source62-m3-image-button" data-m3-figure="${q.variant}" data-source-figure-family="cube-addition" data-source-difficulty-level="${q.level}" data-source-class-index="${index}" title="입체 그림 확대" aria-label="입체 그림 확대"><img src="./assets/source-6-2-pentacube-mission4/${escape(a.file)}" width="1600" height="1600" alt="${index==="given"?"같은 크기의 쌓기나무 네 개를 붙인 모양":`서로 다른 완성 모양 ${index+1}`}"></button>`;}
 const turned=q=>q.model.classes.map((g,i)=>(q.variant===0?assetFor(q,i).floorTurned:svgPose(q,i).turned)?i+1:0).filter(Boolean),hiddenSupports=q=>q.variant===0||q.model.classes.some((g,i)=>svgPose(q,i).hiddenCount>0);
 const context=(q,role,html)=>`<div data-cube-addition-context="${role}" data-source-item-id="${id}" data-variant="${q.variant}" data-level="${q.level}">${html}</div>`;
 function problemHtml(q){return context(q,"problem",`<div class="source62-cube-addition-given"><p>${escape(q.promptText)}</p><div class="source62-cube-addition-solid">${image(q,"given")}</div></div>`);}
 function answerHtml(q){return context(q,"teacher",`<div class="source62-cube-addition-answer"><p>${q.level===1?`검은색은 더 쌓은 쌓기나무입니다. ${turned(q).length?`처음 모양과 같은 방향에서 그렸고, ${turned(q).join("·")}번은 검은 쌓기나무가 보이도록 바닥 위에서 돌려 그렸습니다.`:"처음 모양과 같은 방향에서 그렸습니다."}${hiddenSupports(q)?" 보이지 않는 쌓기나무는 위의 쌓기나무를 받치고 있습니다.":""}`:`검은색은 새로 붙인 쌓기나무입니다. 모양을 비교할 때에는 색을 구분하지 않습니다.${q.variant!==0&&turned(q).length?` ${turned(q).join("·")}번은 검은 쌓기나무가 잘 보이도록 돌려 그렸습니다.`:""}`}</p><div class="source62-cube-addition-classes">${q.model.classes.map(g=>`<figure data-cube-class="${g.index}" data-canonical="${escape(g.canonical)}">${image(q,g.index)}<figcaption>${g.index+1}${q.level===2?` · 붙이는 자리 ${g.placementCount}곳`:""}</figcaption></figure>`).join("")}</div></div>`);}
 const answerText=q=>Array.isArray(q.answer)?`(1) ${q.answer[0]}가지; (2) ${q.answer[1]}군데`:`${q.answer}가지`;
 function render(source,variant,level){const q=contracts.generate(source,variant,level);return Object.freeze({...q,answer:answerText(q),prompt:problemHtml(q),answerVisual:answerHtml(q),solution:q.solutionText,answerKeyVisual:true});}
 function zoomFigure(variant,level,index,role){
  if(!Number.isSafeInteger(variant)||variant<0||variant>2||!Number.isSafeInteger(level)||level<0||level>2||!["problem","teacher"].includes(role)||(role==="problem"?index!=="given":!Number.isSafeInteger(index)))throw RangeError("Invalid pentacube zoom owner");
  const q=contracts.generate(id,variant,level);
  if(variant!==0){if(role==="teacher"&&(index<0||index>=q.model.classes.length))throw RangeError("Invalid pentacube class");const markup=svgFigure(q,index);return Object.freeze({source:getIso().dataUrl(markup),width:1600,height:1600,label:role==="problem"?"확대한 문제 그림":`완성 모양 ${index+1}`,revisionKey:`${id}:v${variant}:${level}:${index}:svg`,inlineSvg:true,figureKey:index==="given"?`${id}:v${variant}:given`:`${id}:v${variant}:${level}:${index}`});}
  const a=assetFor(q,index);return Object.freeze({source:`./assets/source-6-2-pentacube-mission4/${a.file}`,width:a.width,height:a.height,label:role==="problem"?"확대한 문제 그림":`완성 모양 ${index+1}`,revisionKey:`${id}:${level}:${index}:${a.sha256}`});
 }
 return Object.freeze({render,problemHtml,answerHtml,answerText,zoomFigure,svgPose,svgFigure,sourceItemId:id,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(()=>{
 "use strict";
 const api=window.HSE_GENERATORS,contracts=window.HSE_SOURCE_GRADE6_PENTACUBE_MISSION4_CONTRACTS,presentation=window.HSE_SOURCE_GRADE6_PENTACUBE_MISSION4_PRESENTATION;
 if(!api||!contracts||!presentation||typeof api.generatorKey!=="function"||typeof api.generate!=="function"||!Array.isArray(api.names))throw Error("Pentacube dependencies must load first");
 const id=contracts.sourceItemId,key="sourceGrade6SecondSpaceE4FourCubeAddition",previousKey=api.generatorKey,previousGenerate=api.generate;
 const owns=t=>t?.sourceItemId===id||t?.generatorKey===key,matches=t=>t&&typeof t==="object"&&!Array.isArray(t)&&Object.hasOwn(t,"sourceItemId")&&Object.hasOwn(t,"generatorKey")&&t.sourceItemId===id&&t.generatorKey===key;
 api.generatorKey=function(t){return matches(t)?t.reviewLocked?"":key:owns(t)?"":previousKey.apply(this,arguments);};
 api.generate=function(t,rank,offset,seed,variant){
  if(!matches(t))return owns(t)?null:previousGenerate.apply(this,arguments);if(t.reviewLocked)return null;if(offset===undefined)offset=0;if(variant===undefined)variant=0;
  if((rank!==undefined&&!Number.isFinite(rank))||![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw RangeError("Invalid finite pentacube request");
  const level=offset+1,pool=contracts.pool,chosen=pool[variant%pool.length],expected=contracts.generate(id,chosen,level);let q;
  try{q=presentation.render(id,chosen,level);if(q.prompt!==presentation.problemHtml(expected)||q.answerVisual!==presentation.answerHtml(expected)||q.answer!==presentation.answerText(expected))return null;}catch{return null;}
  if(!q||q.sourceItemId!==id||q.variant!==chosen||q.level!==level||q.requestedAnswerUnique!==true||q.sourceConditionsClarified!==(level!==1)||q.sourceWordingExact!==(level===1)||q.requiresLayerDrawing!==false||q.layerCue!==null||q.answerKeyVisual!==true||q.answerVisualRequired!==true||q.finiteVariantCount!==pool.length||q.originalSourceReleaseStatus!=="locked"||
   ["sourceExact","officialAnswerVerified","publisherAnswerVerified","handwrittenAnswerVerified","humanApproved","learnerReleaseVerified","empiricallyCalibrated"].some(flag=>q[flag]!==false)||
   Object.keys(expected).some(field=>field!=="answer"&&JSON.stringify(q[field])!==JSON.stringify(expected[field]))||
   q.promptText!==expected.promptText||q.solution!==expected.solutionText||q.scope!==expected.scope||q.groundRestriction!==expected.groundRestriction||q.structuralFingerprint!==expected.structuralFingerprint)return null;
  return {...q,generator:key,levelRank:rank,difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,
   generationMode:"fixed-verified-pool",verifiedVariantCount:pool.length,verifiedVariantTarget:pool.length,verifiedPoolIndex:chosen,verifiedVariantId:`${id}:v${chosen}`,
   answerPageLayout:"full-width",variantProvenance:chosen!==0?"source-structure-variant":level===1?"source-original-wording":"source-conditions-clarified",sourceConditionProvenance:level===1?"source-original-wording":"explicit-learner-given-conditions",registrationOnly:true};
 };
 if(!api.names.includes(key))api.names.push(key);
 window.HSE_SOURCE_GRADE6_PENTACUBE_MISSION4_QUESTIONS=Object.freeze({sourceItemId:id,key,finiteVariantCount:contracts.pool.length,registrationOnly:true,learnerReleaseVerified:false});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory();
 else root.HSE_SOURCE_GRADE6_COLORED_REMOVAL_MISSION5_MODELS=factory();
})(typeof window!=="undefined"?window:globalThis,function(){
 "use strict";
 const id="6-2-u3-e4-mission-5",key=p=>p.join(","),freeze=v=>{if(v&&typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
 // pool 0은 원문 직육면체(가로 5, 높이 4, 세로 6). pool 1·2는 같은 물음을 다른 크기·색칠 무늬로 묻는 변형이다.
 // 칸 좌표: 윗면 [x,z], 앞면(z=0) [x,y], 오른쪽 면(x=가로-1) [z,y]. 색칠한 칸은 모두 테두리 안쪽에 두고, 빼낸 뒤 남은 쌓기나무가 한 덩어리로 이어지게 했다.
 const variants=freeze([
  {dimensions:[5,4,6],faces:{top:[[1,1],[2,1],[3,1],[2,2],[2,3],[1,4],[2,4],[3,4]],front:[[1,1],[2,1],[3,1],[1,2],[2,2],[3,2]],right:[[1,1],[2,1],[3,1],[4,1],[2,2],[3,2]]}},
  {dimensions:[6,4,5],faces:{top:[[1,1],[2,1],[3,1],[4,1],[4,2],[1,3],[2,3],[3,3],[4,3]],front:[[1,1],[1,2],[2,1],[3,1],[4,1],[4,2]],right:[[1,1],[2,1],[3,1],[2,2]]}},
  {dimensions:[5,5,5],faces:{top:[[1,1],[2,1],[3,1],[2,2],[2,3]],front:[[2,1],[1,2],[2,2],[3,2],[2,3]],right:[[1,1],[3,1],[2,2],[1,3],[3,3]]}}
 ]);
 function solve(source,variant=0,level=1){
  if(source!==id||!Number.isSafeInteger(variant)||variant<0||variant>=variants.length||!Number.isSafeInteger(level)||level<0||level>2)throw RangeError("Unsupported colored rectangular removal candidate");
  const{dimensions,faces}=variants[variant],[w,h,d]=dimensions,axes=level===0?["top","right"]:["top","front","right"],rays=[];
  for(const axis of axes)for(const[a,b]of faces[axis]){const limit=axis==="top"?h:axis==="front"?d:w,cells=Array.from({length:limit},(_,t)=>axis==="top"?[a,h-1-t,b]:axis==="front"?[a,b,t]:[w-1-t,b,a]);rays.push({axis,mark:[a,b],cells});}
  const owners=new Map();for(const ray of rays)for(const p of ray.cells){const k=key(p);if(!owners.has(k))owners.set(k,new Set());owners.get(k).add(ray.axis);}
  const cells=[],remaining=[],removed=[],overlapping=[],coverage=[],layers=[];
  for(let y=0;y<h;y++){const row={layer:y+1,cells:[],remaining:[],removed:[],overlapping:[]};
   for(let x=0;x<w;x++)for(let z=0;z<d;z++){const p=[x,y,z],paths=[...(owners.get(key(p))||[])];cells.push(p);row.cells.push([x,z]);coverage.push({cell:p,axes:paths,count:paths.length});if(paths.length){removed.push(p);row.removed.push([x,z]);}else{remaining.push(p);row.remaining.push([x,z]);}if(paths.length>=2){overlapping.push(p);row.overlapping.push([x,z]);}}
   layers.push(row);
  }
  const paintCells=[...faces.top.map(([x,z])=>[x,h-1,z]),...faces.front.map(([x,y])=>[x,y,0]),...faces.right.map(([z,y])=>[w-1,y,z])];
  if(cells.length!==w*h*d||remaining.length+removed.length!==cells.length||new Set(paintCells.map(key)).size!==paintCells.length)throw Error("Invalid rectangular removal partition");
  return freeze({sourceItemId:id,variant,level,dimensions,faces,axes,rays,cells,paintCells,coverage,remaining,removed,overlapping,layers,totalCount:cells.length,remainingCount:remaining.length,removedCount:removed.length,overlapCount:overlapping.length,
   answer:level===2?[remaining.length,overlapping.length]:remaining.length,conditionScope:"filled-rectangular-solid-and-full-opposite-face-rows",finiteVariantCount:variants.length,sourceGeometryMatches:variant===0,positionsPreserved:true,
   sourceExact:false,sourceOriginalStillUnderReview:true,originalSourceReleaseStatus:"locked",officialAnswerVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,humanApproved:false,learnerReleaseVerified:false,empiricallyCalibrated:false,registrationOnly:true});
 }
 return freeze({solve,sourceItemId:id,sourceItemIds:[id],pool:[0,1,2],variants,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-colored-removal-mission5-models.js"));
 else root.HSE_SOURCE_GRADE6_COLORED_REMOVAL_MISSION5_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_COLORED_REMOVAL_MISSION5_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(models){
 "use strict";
 const freeze=v=>{if(v&&typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
 function generate(id,variant,level){const model=models.solve(id,variant,level),hard=level===2;
  const scope=level===0?"윗면과 오른쪽 면의 색칠된 칸에서만":"세 면의 색칠된 모든 칸에서";
  const bookSource=variant===0&&level===1;
  const promptText=bookSource?"쌓기나무를 여러 개 쌓아서 그림과 같이 직육면체 모양을 만들었습니다. 직육면체에서 색칠된 부분의 쌓기나무를 반대편까지 모두 빼 낸 후에 남은 입체도형의 쌓기나무의 개수를 구하시오.":`같은 크기의 쌓기나무를 빈틈없이 쌓아 그림과 같은 직육면체를 만들었습니다. ${scope} 각 면에 수직인 방향으로 반대쪽 끝까지 쌓기나무를 모두 빼냈습니다. `+
   (hard?"(1) 남은 쌓기나무는 모두 몇 개입니까? (2) 두 방향 이상에서 빼낸 줄이 겹치는 자리의 쌓기나무는 모두 몇 개입니까?":"남은 쌓기나무는 모두 몇 개인지 구하시오.")+" (남은 쌓기나무는 옮기지 않습니다.)";
  const solutionText=(bookSource?"풀이 기준: 쌓기나무는 빈틈없이 쌓여 있고, 색칠된 칸에서 그 면에 수직인 방향으로 반대편 끝까지 빼냅니다. 남은 쌓기나무는 옮기지 않습니다. ":"")+`아래층부터 남은 쌓기나무를 세면 ${model.layers.map(row=>row.remaining.length).join(", ")}개입니다. `+
   `처음 ${model.totalCount}개에서 빼낸 ${model.removedCount}개를 빼면 ${model.remainingCount}개가 남습니다. 서로 다른 방향의 줄이 만나는 자리는 한 번만 뺍니다.`+
   (hard?` 두 방향 이상이 겹치는 자리도 한 번씩 세면 ${model.overlapCount}개입니다.`:"");
  return freeze({...model,model,promptText,solutionText,studentGiven:{promptText,solidFilled:true,dimensions:model.dimensions,paintedFaces:model.faces,activeDirections:model.axes,layerCue:null,responseLayers:[]},
   layerCue:null,responseLayers:[],requiresLayerDrawing:false,answerOrder:hard?["remaining","removed-by-two-or-more-directions"]:["remaining"],answerVisualRequired:true,requestedAnswerUnique:true,
   learner_stage:"초등 6학년 2학기 · 황소 심화 · 공간과 입체",structuralFingerprint:`${id}:v${variant}:${model.axes.join("+")}:${hard?"remaining-and-overlap":"remaining"}`,
   difficultyDesign:{mode:["easy","source","hard"][level],sourceReferenceLevel:1,sourceGeometryMatches:variant===0,sourceTaskMatches:level===1,authoredCandidate:true,adoptionStatus:"pending",empiricallyCalibrated:false,
    structuralChange:["두 방향의 줄이 겹치는 자리를 구별합니다.","세 방향의 줄이 겹치는 자리를 한 번만 빼고 남은 수를 구합니다.","남은 수와 여러 방향의 줄이 겹친 자리 수를 따로 구합니다."][level]}});
 }
 return freeze({generate,sourceItemId:models.sourceItemId,sourceItemIds:models.sourceItemIds,pool:models.pool,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory();
 else root.HSE_SOURCE_GRADE6_TRANSPARENT_MISSION6_MODELS=factory();
})(typeof window!=="undefined"?window:globalThis,function(){
 "use strict";
 const id="6-2-u3-e4-mission-6",dimensions=[3,3,2],freeze=v=>{if(v&&typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
 const definitions=freeze([
  {variant:0,topRowsBackToFront:[[0,1,1],[1,0,0]],frontRowsTopToBottom:[[1,0,0],[0,1,1],[0,1,0]],change:"original-projection-patterns"},
  {variant:1,topRowsBackToFront:[[0,1,1],[1,0,0]],frontRowsTopToBottom:[[0,1,1],[1,0,0],[0,0,1]],change:"change-front-given-not-the-camera"},
  {variant:2,topRowsBackToFront:[[1,0,1],[1,1,0]],frontRowsTopToBottom:[[1,1,1],[1,1,1],[0,0,0]],change:"multiple-hidden-arrangements-with-one-requested-right-view"}
 ]);
 const bitMask=rows=>rows.flat().reduce((sum,n,i)=>sum+(n<<i),0),rowsFromMask=(mask,width,height)=>Array.from({length:height},(_,r)=>Array.from({length:width},(_,c)=>(mask>>(r*width+c))&1));
 function analyze(topRowsBackToFront,frontRowsTopToBottom){
  const[w,h,d]=dimensions;
  for(const[rows,width,height]of[[topRowsBackToFront,w,d],[frontRowsTopToBottom,w,h]])if(!Array.isArray(rows)||rows.length!==height||rows.some(r=>!Array.isArray(r)||r.length!==width||r.some(n=>n!==0&&n!==1)))throw RangeError("Invalid transparent source projection");
  const targetTop=bitMask(topRowsBackToFront),targetFront=bitMask(frontRowsTopToBottom),allowed=[];
  for(let y=0;y<h;y++)for(let z=0;z<d;z++)for(let x=0;x<w;x++)if(topRowsBackToFront[d-1-z][x]&&frontRowsTopToBottom[h-1-y][x])allowed.push({cell:[x,y,z],top:1<<((d-1-z)*w+x),front:1<<((h-1-y)*w+x),right:1<<((h-1-y)*d+z)});
  const candidates=[],rightMasks=new Set();
  for(let mask=0;mask<2**allowed.length;mask++){let top=0,front=0,right=0;const cells=[];
   for(let i=0;i<allowed.length;i++)if(mask&(1<<i)){const a=allowed[i];top|=a.top;front|=a.front;right|=a.right;cells.push(a.cell);}
   if(top!==targetTop||front!==targetFront)continue;
   candidates.push({cells,blackCount:cells.length,rightMask:right});rightMasks.add(right);
  }
  const views=[...rightMasks].sort((a,b)=>a-b).map(mask=>({mask,rows:rowsFromMask(mask,d,h)}));
  return freeze({allowedCells:allowed.map(a=>a.cell),testedAllowedSubsets:2**allowed.length,totalOriginalSubsets:2**(w*h*d),zeroProjectionExcludesEveryOtherCell:true,candidates,views,candidateCount:candidates.length,requestedProjectionCount:views.length,
   minBlackCount:candidates.length?Math.min(...candidates.map(c=>c.blackCount)):null,maxBlackCount:candidates.length?Math.max(...candidates.map(c=>c.blackCount)):null});
 }
 function solve(source,variant=0,level=1){
  if(source!==id||!Number.isSafeInteger(variant)||variant<0||variant>=definitions.length||!Number.isSafeInteger(level)||level<0||level>2)throw RangeError("Unsupported transparent-box candidate");
  const def=definitions[variant],result=analyze(def.topRowsBackToFront,def.frontRowsTopToBottom);
  if(result.candidateCount===0||result.requestedProjectionCount!==1)throw Error("The requested right view must be determined by all placements");
  const rightRowsTopToBottom=result.views[0].rows,requestedRows=level===0?[rightRowsTopToBottom[0]]:rightRowsTopToBottom,cubes=[];
  for(let x=0;x<3;x++)for(let y=0;y<3;y++)for(let z=0;z<2;z++)cubes.push([x,y,z]);
  return freeze({sourceItemId:id,variant,level,dimensions,cubes,points:{A:[0,3,2],B:[0,3,0],C:[3,3,0],D:[3,3,2],E:[0,0,0],F:[3,0,0],G:[3,0,2]},sectionEdges:[],planeSection:[],
   topRowsBackToFront:def.topRowsBackToFront,frontRowsTopToBottom:def.frontRowsTopToBottom,rightRowsTopToBottom,requestedRows,answer:level===2?{rightRows:requestedRows,minBlack:result.minBlackCount,maxBlack:result.maxBlackCount}:requestedRows,
   result,finiteVariantCount:3,totalBoxCount:18,sourceGeometryMatches:true,sourceProjectionMatches:variant===0,change:def.change,visibilityRule:"at-least-one-opaque-cube-on-ray",requestedDrawingUnique:true,positionsPreserved:true,
   sourceExact:false,originalSourceReleaseStatus:"locked",officialAnswerVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,humanApproved:false,learnerReleaseVerified:false,empiricallyCalibrated:false,registrationOnly:true});
 }
 return freeze({solve,analyze,definitions,sourceItemId:id,sourceItemIds:[id],pool:[0,1,2],registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-transparent-mission6-models.js"));
 else root.HSE_SOURCE_GRADE6_TRANSPARENT_MISSION6_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_TRANSPARENT_MISSION6_MODELS);
})(typeof window!=="undefined"?window:globalThis,function(models){
 "use strict";
 const freeze=v=>{if(v&&typeof v==="object"&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
 function generate(id,variant,level){const model=models.solve(id,variant,level);
  const promptText="크기가 같은 정육면체 모양의 투명한 유리상자 18개로 그림과 같이 직육면체를 만들었습니다. 이 중에서 적당히 몇 개의 유리상자를 빼내고 같은 크기의 검은색 상자로 바꾸어 넣었습니다. 이 직육면체를 위에서 직사각형 ABCD를 내려다 보았을 때의 모양을 (가), 이 직육면체를 정사각형 BEFC의 정면에서 보았을 때의 모양을 (나)라고 하면 (가)와 (나)는 아래와 같습니다. "+
   (level===0?"이 직육면체를 직사각형 CFGD의 정면에서 보았을 때의 맨 위층의 모양을 그리시오.":"이 직육면체를 직사각형 CFGD의 정면에서 보았을 때의 모양을 그리시오.")+
   (level===2?" 검은색 상자의 개수는 가장 적을 때와 가장 많을 때 각각 몇 개인지 구하시오.":"");
  const solutionText=level===0?"윗면과 앞면의 맨 위층에 보이는 검은 칸을 함께 살펴 오른쪽에서 보이는 칸을 칠합니다.":
   "위에서 본 모양의 흰 칸에는 그 아래 어느 높이에도 검은색 상자가 없습니다. 앞에서 본 흰 칸에도 그 뒤로 검은색 상자가 없습니다. 두 그림의 검은 칸을 모두 만족하는 배치에서 오른쪽으로 보이는 모양은 정답 그림과 같습니다."+
   (level===2?` 검은색 상자는 가장 적게 ${model.result.minBlackCount}개, 가장 많게 ${model.result.maxBlackCount}개를 넣을 수 있습니다.`:"");
  return freeze({...model,model,promptText,solutionText,studentGiven:{promptText,dimensions:model.dimensions,points:model.points,topRowsBackToFront:model.topRowsBackToFront,frontRowsTopToBottom:model.frontRowsTopToBottom,responseRows:level===0?1:3,layerCue:null},
   requiresDrawing:true,answerDrawingRequired:true,answerVisualRequired:true,numericAnswerDoesNotValidateDrawing:true,requestedAnswerUnique:true,
   drawingRubric:{shape:"right-face-binary-grid",rows:level===0?1:3,columns:2,orderedBySourceVertices:true,numericAnswerAloneSufficient:false,automaticDrawingGradingImplemented:false},
   learner_stage:"초등 6학년 2학기 · 황소 심화 · 공간과 입체",structuralFingerprint:`${id}:${JSON.stringify([model.topRowsBackToFront,model.frontRowsTopToBottom])}:${level}`,
   difficultyDesign:{mode:["easy","source","hard"][level],sourceReferenceLevel:1,sourceGeometryMatches:true,sourceGivensMatch:variant===0,sourceTaskMatches:level===1,authoredCandidate:true,adoptionStatus:"pending",empiricallyCalibrated:false,
    structuralChange:["맨 위층의 오른쪽 모습만 그립니다.","위와 앞에서 본 두 그림으로 오른쪽 모습을 그립니다.","같은 두 그림을 만드는 모든 배치에서 오른쪽 모습과 검은 상자의 가장 적은 수·가장 많은 수를 구합니다."][level]}});
 }
 return freeze({generate,sourceItemId:models.sourceItemId,sourceItemIds:models.sourceItemIds,pool:models.pool,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory();else root.HSE_SOURCE_GRADE6_TRANSPARENT_MISSION6_FIGURES=factory();})(typeof window!=="undefined"?window:globalThis,function(){
 "use strict";
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 function grid(rows,role,corners){
  if(!["given","response","answer"].includes(role)||!Array.isArray(rows)||!rows.length||!rows.every(r=>Array.isArray(r)&&r.length===rows[0].length&&r.every(n=>n===0||n===1)))throw RangeError("Invalid transparent projection grid");
  const width=rows[0].length,height=rows.length,unit=30,pad=22,w=width*unit+2*pad,h=height*unit+2*pad;
  const cells=rows.flatMap((r,y)=>r.map((v,x)=>`<rect data-row="${y}" data-column="${x}"${role==="response"?"":` data-cell-value="${v}"`} x="${pad+x*unit}" y="${pad+y*unit}" width="${unit}" height="${unit}" fill="${role!=="response"&&v?"#9a9a9a":"#fff"}"/>`)).join("");
  const lines=[];for(let x=0;x<=width;x++)lines.push(`M ${pad+x*unit} ${pad} V ${pad+height*unit}`);for(let y=0;y<=height;y++)lines.push(`M ${pad} ${pad+y*unit} H ${pad+width*unit}`);
  const positions={topLeft:[pad-8,pad-8,"end"],topRight:[pad+width*unit+8,pad-8,"start"],bottomLeft:[pad-8,pad+height*unit+18,"end"],bottomRight:[pad+width*unit+8,pad+height*unit+18,"start"]};
  const labels=Object.entries(corners).map(([name,label])=>{if(!positions[name]||!/^[A-G]$/.test(label))throw RangeError("Invalid original view corner");const[x,y,anchor]=positions[name];return`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="#000" font-size="16" font-weight="400" font-family="Malgun Gothic,Arial,sans-serif">${escape(label)}</text>`;}).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-projection-role="${role}" data-columns="${width}" data-rows="${height}" role="img" aria-label="${role==="response"?"오른쪽 모습 빈 답칸":role==="given"?"주어진 모양":"오른쪽 모습 정답"}">${cells}<path d="${lines.join(" ")}" stroke="#000" stroke-width="0.7" fill="none"/><rect x="${pad}" y="${pad}" width="${width*unit}" height="${height*unit}" stroke="#000" stroke-width="1.1" fill="none"/>${labels}</svg>`;
 }
 function givenViews(q){return `<div class="source62-transparent-given-views"><figure>${grid(q.model.topRowsBackToFront,"given",{topLeft:"A",topRight:"D",bottomLeft:"B",bottomRight:"C"})}<figcaption>(가)</figcaption></figure><figure>${grid(q.model.frontRowsTopToBottom,"given",{topLeft:"B",topRight:"C",bottomLeft:"E",bottomRight:"F"})}<figcaption>(나)</figcaption></figure></div>`;}
 function response(q,role){if(!["problem","teacher"].includes(role))throw RangeError("Invalid transparent response owner");const rows=role==="problem"?Array.from({length:q.level===0?1:3},()=>[0,0]):q.model.requestedRows,corners={topLeft:"C",topRight:"D",...(q.level===0?{}:{bottomLeft:"F",bottomRight:"G"})};return `<div class="source62-transparent-response" data-response-owner="${role}">${grid(rows,role==="problem"?"response":"answer",corners)}</div>`;}
 return Object.freeze({grid,givenViews,response,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory();else root.HSE_SOURCE_GRADE6_E4_FINAL_MISSIONS_ASSETS=factory();})(typeof window!=="undefined"?window:globalThis,function(){"use strict";const assets=[{"file":"m5-given.png","mission":5,"phase":"given","width":1600,"height":1597,"sha256":"3e0ebff68e167325ac51716201ce5e097b39e77d5a22d7c6c9bda47316a58951","sourceItemId":"6-2-u3-e4-mission-5","positionsPreserved":true,"heightColumnCompressionUsed":false,"cubeCount":120},{"file":"m5-remaining-two.png","mission":5,"phase":"remaining","width":1600,"height":1597,"sha256":"fb6021827282fe2419851651cb0bd2096890f65a2108e20c28f94242a7ac17bc","sourceItemId":"6-2-u3-e4-mission-5","positionsPreserved":true,"heightColumnCompressionUsed":false,"cubeCount":68},{"file":"m5-remaining-three.png","mission":5,"phase":"remaining","width":1600,"height":1597,"sha256":"3f59425a6d362569a8a83a6733d57e0338e5c13959a9b36594ba5d27b657f7cf","sourceItemId":"6-2-u3-e4-mission-5","positionsPreserved":true,"heightColumnCompressionUsed":false,"cubeCount":56},{"file":"m6-given.png","mission":6,"phase":"given","width":1600,"height":1947,"sha256":"b7f7909eba4cd92a3672d2cfb4bc5258a921d0062168bfc0142dfbce9490f91e","sourceItemId":"6-2-u3-e4-mission-6","positionsPreserved":true,"heightColumnCompressionUsed":false,"cubeCount":18}];assets.forEach(Object.freeze);Object.freeze(assets);return Object.freeze({assets,image:file=>assets.find(a=>a.file===file)||null,registrationOnly:true,learnerReleaseVerified:false});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){
 "use strict";
 if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-colored-removal-mission5-contracts.js"),require("./source-6-2-transparent-mission6-contracts.js"),require("./source-6-2-transparent-mission6-figures.js"),()=>require("./source-6-2-e4-final-missions-assets.js"),()=>require("./source-6-2-iso-cube-svg.js"));
 else root.HSE_SOURCE_GRADE6_E4_FINAL_MISSIONS_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_COLORED_REMOVAL_MISSION5_CONTRACTS,root.HSE_SOURCE_GRADE6_TRANSPARENT_MISSION6_CONTRACTS,root.HSE_SOURCE_GRADE6_TRANSPARENT_MISSION6_FIGURES,()=>root.HSE_SOURCE_GRADE6_E4_FINAL_MISSIONS_ASSETS,()=>root.HSE_SOURCE_GRADE6_ISO_CUBE_SVG);
})(typeof window!=="undefined"?window:globalThis,function(removal,transparent,figures,getAssets,getIso){
 "use strict";
 const profiles=Object.freeze({[removal.sourceItemId]:removal,[transparent.sourceItemId]:transparent});
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 const missionOf=q=>q.sourceItemId===removal.sourceItemId?5:6;
 function checkPhase(q,phase,role){const mission=missionOf(q);if(!["problem","teacher"].includes(role)||role==="problem"&&phase!=="given"||mission===6&&phase!=="given"||mission===5&&phase!==(role==="problem"?"given":q.level===0?"remaining-two":"remaining-three"))throw RangeError("Invalid final-mission image owner or phase");return mission;}
 // Mission 5 pool 1·2: 원문 PNG와 같은 방향·색의 SVG. 문제 그림은 직육면체와 색칠한 칸, 정답 그림은 남은 쌓기나무를 원래 자리에 그린다.
 const svgOwned=q=>missionOf(q)===5&&q.variant!==0;
 function svgFigure(q,phase,role){
  checkPhase(q,phase,role);const iso=getIso(),m=q.model,[w,h]=m.dimensions,has=(list,a,b)=>list.some(p=>p[0]===a&&p[1]===b);if(!iso||!svgOwned(q))throw RangeError("Invalid final-mission SVG owner");
  if(phase==="given"){const cells=m.cells,svg=iso.svg(cells,{marked:(i,face)=>{const[x,y,z]=cells[i];return face==="y"?y===h-1&&has(m.faces.top,x,z):face==="z"?z===0&&has(m.faces.front,x,y):x===w-1&&has(m.faces.right,z,y);},label:"색칠한 칸이 있는 직육면체 입체 그림",figureKey:`${q.sourceItemId}:v${q.variant}:given`,role:"problem"});
   if(!svg.includes(`data-marked-face-count="${m.paintCells.length}"`)||cells.length!==m.totalCount)throw Error("Unverified colored removal SVG");return svg;}
  if(m.remaining.length!==m.remainingCount)throw Error("Unverified colored removal remaining SVG");
  return iso.svg(m.remaining,{label:"남은 쌓기나무를 원래 자리에 나타낸 그림",figureKey:`${q.sourceItemId}:v${q.variant}:${q.level}:${phase}`,role:"teacher"});
 }
 function assetFor(q,phase,role){
  const mission=checkPhase(q,phase,role);if(svgOwned(q))throw RangeError("Pool variants use SVG figures");
  const file=`m${mission}-${phase}.png`,asset=getAssets()?.image(file),count=mission===6?18:role==="problem"?120:q.model.remainingCount;
  if(!asset||asset.sourceItemId!==q.sourceItemId||asset.file!==file||asset.mission!==mission||asset.phase!==(phase==="given"?"given":"remaining")||asset.cubeCount!==count||asset.width!==1600||asset.height!==(mission===5?1597:1947)||asset.positionsPreserved!==true||asset.heightColumnCompressionUsed!==false||!/^[a-f0-9]{64}$/.test(asset.sha256))throw Error("Unverified final-mission native asset");
  return asset;
 }
 const solidFigures=()=>typeof module==="object"&&module.exports?require("./source-6-2-solid-figures.js"):root_().HSE62_SOLID_FIGURES;
 function root_(){return typeof window!=="undefined"?window:globalThis;}
 function image(q,phase,role){if(missionOf(q)===6)return solidFigures().transparentBox(q.model.dimensions[0],q.model.dimensions[1],q.model.dimensions[2]);if(svgOwned(q))return `<button type="button" class="source62-m3-image-button" data-m3-figure="${q.variant}" data-source-figure-family="e4-final-missions" data-source-figure-phase="${phase}" data-source-difficulty-level="${q.level}" title="입체 그림 확대" aria-label="입체 그림 확대">${svgFigure(q,phase,role)}</button>`;const a=assetFor(q,phase,role);return `<button type="button" class="source62-m3-image-button" data-m3-figure="${q.variant}" data-source-figure-family="e4-final-missions" data-source-figure-phase="${phase}" data-source-difficulty-level="${q.level}" title="입체 그림 확대" aria-label="입체 그림 확대"><img src="./assets/source-6-2-e4-final-missions/${a.file}" width="${a.width}" height="${a.height}" alt="${phase==="given"?"주어진 입체 그림":"남은 쌓기나무를 원래 자리에 나타낸 그림"}"></button>`;}
 const context=(q,role,html)=>`<div class="source62-final-${role}" data-final-mission-owner="${role}" data-source-item-id="${q.sourceItemId}" data-variant="${q.variant}" data-level="${q.level}">${html}</div>`;
 function problemHtml(q){const solid=`<div class="source62-final-solid">${image(q,"given","problem")}</div>`,given=missionOf(q)===6?`<div class="source62-transparent-evidence">${solid}${figures.givenViews(q)}</div>${figures.response(q,"problem")}`:solid;return context(q,"problem",`<p>${escape(q.promptText)}</p>${given}`);}
 function answerHtml(q){return context(q,"teacher",missionOf(q)===5?`<div class="source62-final-solid">${image(q,q.level===0?"remaining-two":"remaining-three","teacher")}</div>`:figures.response(q,"teacher"));}
 const answerText=q=>missionOf(q)===5?(Array.isArray(q.answer)?q.answer.map((n,i)=>`(${i+1}) ${n}개`).join("; "):`${q.answer}개`):q.level===2?`그림 참조; 최소 ${q.model.result.minBlackCount}개, 최대 ${q.model.result.maxBlackCount}개`:"그림 참조";
 function render(id,variant,level){const contracts=profiles[id];if(!contracts)throw RangeError("Unknown final-mission source");const q=contracts.generate(id,variant,level);return Object.freeze({...q,prompt:problemHtml(q),answerVisual:answerHtml(q),answer:answerText(q),solution:q.solutionText,answerKeyVisual:true});}
 function zoomFigure(id,variant,level,phase,role){const c=profiles[id];if(!c)throw RangeError("Unknown final-mission source");const q=c.generate(id,variant,level);
  if(svgOwned(q)){const markup=svgFigure(q,phase,role);return Object.freeze({source:getIso().dataUrl(markup),width:1600,height:1600,label:"확대한 입체 그림",revisionKey:`${id}:${variant}:${level}:${phase}:${role}:svg`,inlineSvg:true,figureKey:phase==="given"?`${id}:v${variant}:given`:`${id}:v${variant}:${level}:${phase}`});}
  const a=assetFor(q,phase,role);return Object.freeze({source:`./assets/source-6-2-e4-final-missions/${a.file}`,width:a.width,height:a.height,label:"확대한 입체 그림",revisionKey:`${id}:${variant}:${level}:${phase}:${role}:${a.sha256}`});}
 return Object.freeze({render,problemHtml,answerHtml,answerText,zoomFigure,svgFigure,profiles,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(()=>{
 "use strict";
 const api=window.HSE_GENERATORS,presentation=window.HSE_SOURCE_GRADE6_E4_FINAL_MISSIONS_PRESENTATION;
 if(!api||!presentation||typeof api.generate!=="function"||typeof api.generatorKey!=="function"||!Array.isArray(api.names))throw Error("Final-mission dependencies must load first");
 const keys=Object.freeze({"6-2-u3-e4-mission-5":"sourceGrade6SecondSpaceE4RectangularColoredRemoval","6-2-u3-e4-mission-6":"sourceGrade6SecondSpaceE4TransparentRightView"}),previousKey=api.generatorKey,previousGenerate=api.generate;
 const owns=t=>Boolean(keys[t?.sourceItemId]||Object.values(keys).includes(t?.generatorKey));
 const matches=t=>t&&typeof t==="object"&&!Array.isArray(t)&&Object.hasOwn(t,"sourceItemId")&&Object.hasOwn(t,"generatorKey")&&Boolean(keys[t.sourceItemId])&&keys[t.sourceItemId]===t.generatorKey;
 api.generatorKey=function(t){return matches(t)?t.reviewLocked?"":keys[t.sourceItemId]:owns(t)?"":previousKey.apply(this,arguments);};
 api.generate=function(t,rank,offset,seed,variant){
  if(!matches(t))return owns(t)?null:previousGenerate.apply(this,arguments);if(t.reviewLocked)return null;if(offset===undefined)offset=0;if(variant===undefined)variant=0;
  if(rank!==undefined&&!Number.isFinite(rank)||![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw RangeError("Invalid final-mission finite request");
  const id=t.sourceItemId,contracts=presentation.profiles[id],pool=contracts.pool,chosen=pool[variant%pool.length],level=offset+1,expected=contracts.generate(id,chosen,level);let q;
  try{q=presentation.render(id,chosen,level);if(!q||q.prompt!==presentation.problemHtml(expected)||q.answerVisual!==presentation.answerHtml(expected)||q.answer!==presentation.answerText(expected))return null;}catch{return null;}
  if(q.sourceItemId!==id||q.variant!==chosen||q.level!==level||q.answerKeyVisual!==true||q.requestedAnswerUnique!==true||q.answerVisualRequired!==true||q.originalSourceReleaseStatus!=="locked"||
   ["sourceExact","officialAnswerVerified","publisherAnswerVerified","handwrittenAnswerVerified","humanApproved","learnerReleaseVerified","empiricallyCalibrated"].some(flag=>q[flag]!==false)||
   Object.keys(expected).some(field=>field!=="answer"&&JSON.stringify(q[field])!==JSON.stringify(expected[field]))||q.solution!==expected.solutionText||/<table\b|data-layer=|math-inline-expression/.test(q.prompt))return null;
  return {...q,generator:keys[id],levelRank:rank,difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,
   generationMode:"fixed-verified-pool",verifiedVariantCount:pool.length,verifiedVariantTarget:pool.length,verifiedPoolIndex:chosen,verifiedVariantId:`${id}:v${chosen}`,
   answerPageLayout:"two-column",variantProvenance:chosen===0&&level===1?"source-structure-matched":"source-structure-variant",registrationOnly:true};
 };
 Object.values(keys).forEach(key=>{if(!api.names.includes(key))api.names.push(key);});
 window.HSE_SOURCE_GRADE6_E4_FINAL_MISSIONS_QUESTIONS=Object.freeze({keys,registrationOnly:true,learnerReleaseVerified:false});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory();else root.HSE_SOURCE_GRADE6_RATIO_E1_MODELS=factory();})(typeof window!=="undefined"?window:globalThis,function(){
 "use strict";
 const prefix="6-2-u4-e1-",freeze=o=>{if(o&&typeof o==="object"&&!Object.isFrozen(o)){Object.values(o).forEach(freeze);Object.freeze(o);}return o;};
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
 function rat(n,d=1){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d)throw RangeError("Exact safe integer fraction required");if(d<0){n=-n;d=-d;}const g=gcd(n,d);return[n/g,d/g];}
 const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],value=a=>a[0]/a[1];
 const ratio=(a,b)=>{const r=div(a,b);if(r[0]<=0)throw RangeError("Positive ratio terms required");return r;};
 const fmt=a=>{if(!Array.isArray(a))return String(a);const[n,d]=rat(...a),whole=Math.trunc(n/d),rem=n%d;return d===1?String(n):whole?`${whole} ${Math.abs(rem)}/${d}`:`${n}/${d}`;};
 const roots=freeze({
  exploration:[
   {a:[3,7],b:[5,8],c:[9,1],ratios:[[[27,100],[81,100],["0.27","0.81"]],[[9,4],[27,5],["2 1/4","5 2/5"]],[[13,5],[9,5],["2 3/5","1.8"]],[[13,2],[17,2],["6.5","8 1/2"]]]},
   {a:[2,5],b:[7,12],c:[6,1],ratios:[[[42,100],[126,100],["0.42","1.26"]],[[5,3],[25,6],["1 2/3","4 1/6"]],[[9,4],[3,2],["2 1/4","1.5"]],[[9,2],[15,2],["4.5","7 1/2"]]]},
   {a:[5,9],b:[7,10],c:[10,1],ratios:[[[36,100],[84,100],["0.36","0.84"]],[[7,2],[35,6],["3 1/2","5 5/6"]],[[9,5],[9,10],["1 4/5","0.9"]],[[36,5],[48,5],["7.2","9 3/5"]]]}
  ],
  "example-1":[{first:[5,6],total:[19,12]},{first:[7,8],total:[13,8]},{first:[11,12],total:[7,4]}],
  "example-2":[{capacities:[96,114],minutes:[12,19]},{capacities:[84,126],minutes:[7,18]},{capacities:[105,150],minutes:[15,10]}],
  "example-3":[{ratioValue:[9,50],decimal:"0.18",differenceLimit:2020,sumLower:2000},{ratioValue:[7,25],decimal:"0.28",differenceLimit:1000,sumLower:800},{ratioValue:[3,20],decimal:"0.15",differenceLimit:850,sumLower:500}],
  "example-4":[{short:15,long:27},{short:12,long:20},{short:14,long:24}],
  "mission-1":[{given:[48,40],lower:10,upper:30,firstUpper:28},{given:[63,42],lower:8,upper:25,firstUpper:30},{given:[54,72],lower:12,upper:41,firstUpper:25}],
  "mission-2":[{olderToMother:[6,7],youngerToOlder:[11,12]},{olderToMother:[4,5],youngerToOlder:[7,8]},{olderToMother:[5,6],youngerToOlder:[9,10]}],
  "mission-3":[{total:116,multiple:2,extra:8,transfer:12},{total:154,multiple:3,extra:10,transfer:15},{total:158,multiple:2,extra:14,transfer:9}],
  "mission-4":[{sides:[30,25]},{sides:[24,18]},{sides:[35,28]}],
  "mission-5":[{squares:6,shaded:[1,4]},{squares:8,shaded:[2,6]},{squares:10,shaded:[3,7]}],
  "mission-6":[{fillHours:[5,4],bothHours:[1,1],aOnlyHours:[1,2]},{fillHours:[6,4],bothHours:[1,1],aOnlyHours:[1,3]},{fillHours:[8,5],bothHours:[1,1],aOnlyHours:[1,2]}]
 });
 function solveInput(kind,input,level){
  if(!Object.hasOwn(roots,kind)||!Number.isSafeInteger(level)||level<0||level>2)throw RangeError("Unsupported ratio source scope");
  const required=Object.keys(roots[kind][0]);if(!input||typeof input!=="object"||Array.isArray(input)||Object.keys(input).length!==required.length||required.some(key=>!Object.hasOwn(input,key)))throw RangeError("Unexpected or missing source parameters");
  const d=JSON.parse(JSON.stringify(input)),responses=[],facts={},figures=[];const respond=(id,type,v)=>responses.push({id,type,value:v});
  if(kind==="exploration"){
   if(level===0){const c=value(d.c);d.a=rat(3);d.b=rat(5);d.c=rat(c);d.ratios=d.ratios.slice(0,2);}
   facts.missing=div(mul(d.b,d.c),d.a);facts.simpleRatios=d.ratios.map(([a,b])=>ratio(a,b));respond("missing","fraction",facts.missing);facts.simpleRatios.forEach((r,i)=>respond(`ratio-${i+1}`,"ratio",r));
   if(level===2){const ordered=facts.simpleRatios.map((r,i)=>({r,i:i+1})).sort((a,b)=>cmp(a.r,b.r));if(ordered.some((o,i)=>i&&cmp(o.r,ordered[i-1].r)===0))throw Error("Extremum must be unique");facts.minimumIndex=ordered[0].i;facts.maximumIndex=ordered.at(-1).i;respond("greatest-index","number",facts.maximumIndex);respond("least-index","number",facts.minimumIndex);}
  }else if(kind==="example-1"){
   const second=sub(d.total,d.first);if(value(second)<=0||cmp(d.first,second)===0)throw Error("Two positive unequal tapes required");const sorted=[d.first,second].sort(cmp);facts.second=second;facts.short=sorted[0];facts.long=sorted[1];facts.difference=sub(facts.long,facts.short);respond("short-long","ratio",ratio(facts.short,facts.long));
   figures.push({kind:"tapes",segments:[{id:"first",from:[0,0],to:[value(d.first),0],length:d.first},{id:"second",from:[value(d.first),0],to:[value(d.total),0],length:second}],total:d.total,givenMode:level===0?"two-parts":level===1?"first-and-total":"total-and-difference"});
  }else if(kind==="example-2"){
   if(d.capacities.some(n=>!Number.isSafeInteger(n)||n<=0)||d.minutes.some(n=>!Number.isSafeInteger(n)||n<=0))throw RangeError("Positive capacity and duration required");facts.rates=d.capacities.map((n,i)=>rat(n,level===2?d.minutes[i]:1));respond("A-B-output","ratio",ratio(...facts.rates));
  }else if(kind==="example-3"){
   const[a,b]=rat(...d.ratioValue),gap=Math.abs(a-b);if(!gap)throw RangeError("Nonunit positive ratio required");const maxK=Math.ceil(d.differenceLimit/gap)-1,minK=level===2?Math.floor(d.sumLower/(a+b))+1:1;
   facts.base=[a,b];facts.kInterval=[minK,maxK];facts.legalMultipliers=Array.from({length:Math.max(0,maxK-minK+1)},(_,i)=>minK+i);respond("equivalent-ratio-count","count",facts.legalMultipliers.length);
  }else if(kind==="example-4"){
   const s=d.short,l=d.long;if(!Number.isSafeInteger(s)||!Number.isSafeInteger(l)||s<=0||l<=s)throw RangeError("Positive unequal rectangle sides required");facts.rectangleArea=s*l;facts.innerSide=l-s;facts.innerArea=(l-s)*(l-s);facts.outerSide=l+s;facts.outerArea=(l+s)*(l+s);respond("horizontal-vertical","ratio",ratio(rat(s),rat(l)));if(level===2)respond("ring-outer-perimeters","ratio",ratio(rat(4*(l+s)+4*(l-s)),rat(4*(l+s))));
   figures.push({kind:"pinwheel",outer:[0,0,l+s,l+s],inner:[s,s,l,l],rectangles:[{id:"top",box:[0,0,l,s]},{id:"right",box:[l,0,l+s,l]},{id:"bottom",box:[s,l,l+s,l+s]},{id:"left",box:[0,s,s,l+s]}],short:s,long:l});
  }else if(kind==="mission-1"){
   const[a,b]=ratio(rat(d.given[0]),rat(d.given[1]));facts.base=[a,b];facts.legalRatios=[];for(let second=d.lower+1;second<d.upper;second++)if(second%b===0){const first=second/b*a;if(level!==2||first<d.firstUpper)facts.legalRatios.push([first,second]);}respond("bounded-ratio-count","count",facts.legalRatios.length);
  }else if(kind==="mission-2"){
   facts.youngerToMother=mul(d.olderToMother,d.youngerToOlder);if(cmp(facts.youngerToMother,rat(1))>=0)throw Error("Source height ordering reversed");respond("mother-younger","ratio",ratio(rat(1),facts.youngerToMother));if(level===2)respond("height-difference-older","ratio",ratio(sub(rat(1),facts.youngerToMother),d.olderToMother));
  }else if(kind==="mission-3"){
   const a=(d.total-d.extra)/(d.multiple+1),b=d.total-a;if(!Number.isSafeInteger(a)||a<=0||!Number.isSafeInteger(b)||b<=d.transfer)throw Error("Sheet counts must be positive integers");facts.counts=[a,b];facts.afterTransfer=[a+d.transfer,b-d.transfer];respond("sojeong-minjeong","ratio",ratio(rat(level===2?facts.afterTransfer[0]:a),rat(level===2?facts.afterTransfer[1]:b)));
  }else if(kind==="mission-4"){
   const[a,b]=d.sides;if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<=0||b<=0)throw RangeError("Cube sides must be positive integers");facts.surfaceAreas=[6*a*a,6*b*b];facts.edgeSums=[12*a,12*b];facts.volumes=[a*a*a,b*b*b];respond("all-edges-A-B","ratio",ratio(...facts.edgeSums.map(n=>rat(n))));if(level===2)respond("volumes-A-B","ratio",ratio(...facts.volumes.map(n=>rat(n))));
  }else if(kind==="mission-5"){
   const n=d.squares,[a,b]=d.shaded;if(!Number.isSafeInteger(n)||n<2||!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<0||b<=a||b>=n)throw RangeError("Two distinct source shade columns required");
   const regions=d.shaded.map((i,index)=>({id:index?"B":"A",column:i,polygon:[[i,0],[i+1,0],[i+1,1-(i+1)/n],[i,1-i/n]],area:rat(2*n-2*i-1,2*n)}));facts.areas=regions.map(r=>r.area);facts.shadedArea=add(...facts.areas);facts.unshadedArea=sub(rat(n),facts.shadedArea);
   if(level===0)respond("A-unit-square","fraction",facts.areas[0]);else{respond("A-B-areas","ratio",ratio(...facts.areas));if(level===2)respond("shaded-unshaded","ratio",ratio(facts.shadedArea,facts.unshadedArea));}
   figures.push({kind:"diagonal-strip",squares:n,outline:[[0,0],[n,0],[n,1],[0,1]],diagonal:[[0,1],[n,0]],regions});
  }else if(kind==="mission-6"){
   const[a,b]=d.fillHours,t=d.bothHours;facts.bothVolumes=[div(t,rat(a)),div(t,rat(b))];if(value(add(...facts.bothVolumes))>=1)throw Error("Both-open stage must not fill the pool");
   facts.aOnlyVolume=level===2?div(d.aOnlyHours,rat(a)):rat(0);facts.finalAVolume=add(facts.bothVolumes[0],facts.aOnlyVolume);facts.finalBVolume=sub(rat(1),facts.finalAVolume);facts.bFinalVolume=sub(facts.finalBVolume,facts.bothVolumes[1]);if(value(facts.bFinalVolume)<=0)throw Error("A positive final B-only stage is required");respond("A-B-total-volume","ratio",level===0?ratio(...facts.bothVolumes):ratio(facts.finalAVolume,facts.finalBVolume));
  }
  if(!responses.length||responses.some(r=>r.type==="count"&&!Number.isSafeInteger(r.value)))throw Error("Invalid ratio answer contract");
  return freeze({kind,level,givens:d,facts,figures,responses,requestedAnswerUnique:true,sourceExact:false,originalSourceReleaseStatus:"locked",officialAnswerVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,humanApproved:false,learnerReleaseVerified:false,empiricallyCalibrated:false});
 }
 const ids=Object.keys(roots).map(k=>prefix+k);
 function solve(id,variant=0,level=1){if(!ids.includes(id)||!Number.isSafeInteger(variant)||variant<0||variant>2)throw RangeError("Unsupported ratio item or pool");return freeze({...solveInput(id.slice(prefix.length),roots[id.slice(prefix.length)][variant],level),sourceItemId:id,variant,finiteVariantCount:3,structuralFingerprint:`${id}:v${variant}:l${level}`});}
 return freeze({solve,solveInput,sourceItemIds:ids,pools:roots,rat,add,sub,mul,div,cmp,value,fmt,ratio,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-ratio-e1-models.js"));else root.HSE_SOURCE_GRADE6_RATIO_E1_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_RATIO_E1_MODELS);})(typeof window!=="undefined"?window:globalThis,function(models){
 "use strict";
 const f=models.fmt,n=v=>Number(v).toLocaleString("ko-KR"),r=v=>v.map(n).join(":"),freeze=o=>{if(o&&typeof o==="object"&&!Object.isFrozen(o)){Object.values(o).forEach(freeze);Object.freeze(o);}return o;};
 const designs={
  exploration:["정수 비례식과 두 가지 비만 계산합니다.","원문의 비례식 한 개와 비 네 개를 모두 계산합니다.","다섯 계산에 더해 네 비의 비율을 비교합니다."],
  "example-1":["두 길이를 모두 주어 비를 구합니다.","부분과 전체 길이에서 나머지 길이를 구한 뒤 순서를 정합니다.","두 길이의 합과 차에서 각각의 길이를 구합니다."],
  "example-2":["분당 물의 양을 바로 비교합니다.","같은 시간에 찬 두 물통의 양을 비교합니다.","서로 다른 시간으로 각각의 분당 양을 구해 비교합니다."],
  "example-3":["간단한 자연수의 비와 차의 한 조건을 사용합니다.","소수인 비율에서 간단한 비와 가능한 배수를 찾습니다.","차와 합의 두 조건을 동시에 만족하는 배수를 찾습니다."],
  "example-4":["바깥과 안쪽 정사각형의 변을 주어 두 변을 구합니다.","직사각형과 안쪽 정사각형의 넓이로 변을 구합니다.","두 변의 비와 안쪽 테두리를 포함한 둘레의 비를 함께 구합니다."],
  "mission-1":["간단한 비에서 뒤의 수 범위를 확인합니다.","비를 간단히 한 뒤 뒤의 수 범위를 확인합니다.","앞의 수와 뒤의 수 범위를 함께 확인합니다."],
  "mission-2":["어머니에 대한 동생 키의 비율을 바로 사용합니다.","연결된 두 비율로 어머니와 동생을 비교합니다.","연결된 비율로 키의 차와 형의 키까지 비교합니다."],
  "mission-3":["두 사람의 수를 바로 비교합니다.","전체와 몇 배보다 많은 조건으로 두 수를 찾습니다.","두 수를 찾은 다음 일부를 주고받은 뒤 비교합니다."],
  "mission-4":["모서리 길이에서 전체 모서리 길이의 합을 비교합니다.","겉넓이에서 모서리 길이를 구해 비교합니다.","겉넓이에서 모서리 길이의 합과 부피를 모두 비교합니다."],
  "mission-5":["한 색칠 영역의 넓이를 단위 정사각형과 비교합니다.","두 색칠 영역의 넓이를 비교합니다.","두 영역의 비와 전체 색칠·미색칠 넓이의 비를 함께 구합니다."],
  "mission-6":["같은 시간 동안 두 수도가 채운 양을 비교합니다.","같이 채운 뒤 나머지를 한 수도로 채웁니다.","같이 채운 뒤 첫 수도만 따로 쓰는 단계를 추가합니다."]
 };
 function generate(id,variant=0,level=1){
  const model=models.solve(id,variant,level),d=model.givens,x=model.facts,k=model.kind,parts=[],steps=[];
  if(k==="exploration"){
   parts.push(`(1) ${f(d.a)} : ${f(d.b)} = ${f(d.c)} : □일 때, □ 안에 알맞은 수를 구하시오.`,`(2) 다음 비를 간단한 자연수의 비로 나타내시오.`,...d.ratios.map((row,i)=>`${["①","②","③","④"][i]} ${row[2][0]} : ${row[2][1]}`));
   if(level===2)parts.push("(3) (2)의 비 중 비율이 가장 큰 것과 가장 작은 것의 번호를 차례로 쓰시오.");
   steps.push(`(1) □ = ${f(d.c)} × ${f(d.b)} ÷ ${f(d.a)} = ${f(x.missing)}`,...x.simpleRatios.map((a,i)=>`(2) ${["①","②","③","④"][i]} ${r(a)}`));if(level===2)steps.push(`(3) 가장 큰 비는 ${x.maximumIndex}번, 가장 작은 비는 ${x.minimumIndex}번입니다.`);
  }else if(k==="example-1"){
   parts.push("길이가 다른 두 테이프를 겹치지 않게 이어 붙였습니다.",level===0?"그림을 보고 짧은 테이프와 긴 테이프의 길이의 비를 간단한 자연수의 비로 나타내시오.":level===1?"짧은 테이프와 긴 테이프의 길이의 비를 간단한 자연수의 비로 나타내시오.":`두 테이프의 길이의 차는 ${f(x.difference)} m입니다. 짧은 테이프와 긴 테이프의 길이의 비를 간단한 자연수의 비로 나타내시오.`);
   if(level===1)steps.push(`다른 테이프의 길이는 ${f(d.total)} - ${f(d.first)} = ${f(x.second)} m입니다.`);if(level===2)steps.push(`짧은 테이프는 (${f(d.total)} - ${f(x.difference)}) ÷ 2 = ${f(x.short)} m, 긴 테이프는 (${f(d.total)} + ${f(x.difference)}) ÷ 2 = ${f(x.long)} m입니다.`);steps.push(`${f(x.short)} : ${f(x.long)} = ${r(model.responses[0].value)}`);
  }else if(k==="example-2"){
   parts.push(level===0?`가 수도에서 1분에 ${n(d.capacities[0])} L, 나 수도에서 1분에 ${n(d.capacities[1])} L의 물이 나옵니다.`:`들이가 ${n(d.capacities[0])} L인 물통은 가 수도에서, ${n(d.capacities[1])} L인 물통은 나 수도에서 각각 가득 채웠습니다. `+(level===1?"두 물통을 가득 채우는 데 걸린 시간은 같습니다.":`가 수도는 ${d.minutes[0]}분, 나 수도는 ${d.minutes[1]}분이 걸렸습니다.`),"1분에 가 수도와 나 수도에서 나온 물의 양의 비를 간단한 자연수의 비로 나타내시오.");
   if(level===2)steps.push(`가 수도: ${n(d.capacities[0])} ÷ ${d.minutes[0]} = ${f(x.rates[0])} L`, `나 수도: ${n(d.capacities[1])} ÷ ${d.minutes[1]} = ${f(x.rates[1])} L`);steps.push(`${f(x.rates[0])} : ${f(x.rates[1])} = ${r(model.responses[0].value)}`);
  }else if(k==="example-3"){
   parts.push(level===0?`㉮ : ㉯의 비는 ${r(x.base)}입니다.`:`㉮ : ㉯의 비율은 ${d.decimal}입니다.`, `㉮ : ㉯를 자연수의 비로 나타낼 때 전항과 후항의 차가 ${n(d.differenceLimit)} 미만인 비는 모두 몇 개인지 구하시오.`,...(level===2?[`두 수의 합은 ${n(d.sumLower)}보다 커야 합니다.`]:[]));
   steps.push(`간단한 비는 ${r(x.base)}이고 두 수의 차는 ${Math.abs(x.base[0]-x.base[1])}의 배수입니다.`, `가능한 배수는 ${x.kInterval[0]}배부터 ${x.kInterval[1]}배까지이므로 ${x.legalMultipliers.length}개입니다.`);
  }else if(k==="example-4"){
   parts.push(`합동인 직사각형 4개를 겹치지 않게 붙여 큰 정사각형을 만들었습니다. `+(level===0?`큰 정사각형의 한 변은 ${x.outerSide} cm, 가운데 색칠되지 않은 정사각형의 한 변은 ${x.innerSide} cm입니다.`:`직사각형 한 개의 넓이는 ${n(x.rectangleArea)} cm²이고, 가운데 색칠되지 않은 정사각형의 넓이는 ${n(x.innerArea)} cm²입니다.`),"직사각형의 세로가 가로보다 길 때, 가로와 세로의 길이의 비를 간단한 자연수의 비로 나타내시오.",...(level===2?["색칠된 부분 전체의 둘레(안쪽 테두리 포함)와 큰 정사각형 둘레의 비도 구하시오."]:[]));
   if(level!==0)steps.push(`큰 정사각형의 넓이는 ${n(x.rectangleArea)} × 4 + ${n(x.innerArea)} = ${n(x.outerArea)} cm²입니다.`,`${x.outerSide} × ${x.outerSide} = ${n(x.outerArea)}이고, ${x.innerSide} × ${x.innerSide} = ${n(x.innerArea)}입니다.`);
   steps.push(`가로는 (${x.outerSide} - ${x.innerSide}) ÷ 2 = ${d.short} cm, 세로는 (${x.outerSide} + ${x.innerSide}) ÷ 2 = ${d.long} cm입니다.`,`${d.short} : ${d.long} = ${r(model.responses[0].value)}`);if(level===2)steps.push(`색칠 부분의 둘레는 ${x.outerSide} × 4 + ${x.innerSide} × 4입니다. 큰 정사각형 둘레와의 비는 ${r(model.responses[1].value)}입니다.`);
  }else if(k==="mission-1"){
   parts.push(`${level===0?r(x.base):r(d.given)}과 같은 비 중 두 수가 모두 자연수이고, 뒤의 수가 ${d.lower}보다 크고 ${d.upper}보다 작은 비는 모두 몇 개인지 구하시오.`,...(level===2?[`앞의 수는 ${d.firstUpper}보다 작아야 합니다.`]:[]));
   steps.push(`간단한 비는 ${r(x.base)}입니다.`,`${x.legalRatios.map(r).join(", ")}의 ${x.legalRatios.length}개입니다.`);
  }else if(k==="mission-2"){
   parts.push(level===0?`동생의 키는 어머니 키의 ${f(x.youngerToMother)}입니다.`:`형의 키는 어머니 키의 ${f(d.olderToMother)}이고, 동생의 키는 형 키의 ${f(d.youngerToOlder)}입니다.`,"어머니와 동생의 키의 비를 간단한 자연수의 비로 나타내시오.",...(level===2?["어머니와 동생의 키의 차와 형의 키의 비도 구하시오."]:[]));
   steps.push(`어머니의 키를 1로 보면 동생은 ${f(x.youngerToMother)}입니다.`,`1 : ${f(x.youngerToMother)} = ${r(model.responses[0].value)}`);if(level===2)steps.push(`(1 - ${f(x.youngerToMother)}) : ${f(d.olderToMother)} = ${r(model.responses[1].value)}`);
  }else if(k==="mission-3"){
   parts.push(level===0?`소정이는 색종이를 ${x.counts[0]}장, 민정이는 ${x.counts[1]}장 가졌습니다.`:`소정이와 민정이가 색종이 ${d.total}장을 나누어 가졌습니다. 민정이는 소정이가 가진 수의 ${d.multiple}배보다 ${d.extra}장 더 많이 가졌습니다.`,...(level===2?[`민정이가 소정이에게 ${d.transfer}장을 주었습니다. 그 뒤 두 사람이 가진 색종이 수를 비교합니다.`]:[]),"소정이와 민정이가 가진 색종이 수의 비를 간단한 자연수의 비로 나타내시오.");
   if(level!==0)steps.push(`소정이는 (${d.total} - ${d.extra}) ÷ (${d.multiple} + 1) = ${x.counts[0]}장, 민정이는 ${d.total} - ${x.counts[0]} = ${x.counts[1]}장입니다.`);if(level===2)steps.push(`주고받은 뒤 소정이는 ${x.afterTransfer[0]}장, 민정이는 ${x.afterTransfer[1]}장입니다.`);steps.push(`두 수의 비는 ${r(model.responses[0].value)}입니다.`);
  }else if(k==="mission-4"){
   parts.push(level===0?`정육면체 ㉮와 ㉯의 한 모서리는 각각 ${d.sides[0]} cm, ${d.sides[1]} cm입니다.`:`정육면체 ㉮와 ㉯의 겉넓이는 각각 ${n(x.surfaceAreas[0])} cm², ${n(x.surfaceAreas[1])} cm²입니다.`,"두 정육면체의 모든 모서리 길이의 합의 비를 ㉮:㉯ 순서로 간단히 나타내시오.",...(level===2?["두 정육면체의 부피의 비도 ㉮:㉯ 순서로 구하시오."]:[]));
   if(level!==0)steps.push(`㉮의 한 면은 ${n(x.surfaceAreas[0])} ÷ 6 = ${n(d.sides[0]*d.sides[0])} cm²이므로 한 모서리는 ${d.sides[0]} cm입니다.`,`㉯도 같은 방법으로 한 모서리가 ${d.sides[1]} cm입니다.`);steps.push(`모든 모서리 길이의 합은 각각 모서리 길이의 12배이므로 비는 ${r(model.responses[0].value)}입니다.`);if(level===2)steps.push(`(${d.sides[0]} × ${d.sides[0]} × ${d.sides[0]}) : (${d.sides[1]} × ${d.sides[1]} × ${d.sides[1]}) = ${r(model.responses[1].value)}`);
  }else if(k==="mission-5"){
   parts.push(`한 변의 길이가 1인 정사각형 ${d.squares}개를 이어 붙였습니다.`,level===0?"㉮의 넓이는 정사각형 한 개의 넓이의 얼마인지 분수로 나타내시오.":"㉮와 ㉯의 넓이의 비를 간단한 자연수의 비로 나타내시오.",...(level===2?["색칠된 부분 전체와 색칠되지 않은 부분의 넓이의 비도 구하시오."]:[]));
   steps.push(`㉮의 넓이는 ${f(x.areas[0])}, ㉯의 넓이는 ${f(x.areas[1])}입니다.`);if(level!==0)steps.push(`${f(x.areas[0])} : ${f(x.areas[1])} = ${r(model.responses[0].value)}`);if(level===2)steps.push(`색칠된 넓이는 ${f(x.shadedArea)}, 색칠되지 않은 넓이는 ${f(x.unshadedArea)}이므로 비는 ${r(model.responses[1].value)}입니다.`);
  }else if(k==="mission-6"){
   parts.push(`빈 수영장을 가 수도로 가득 채우는 데 ${d.fillHours[0]}시간, 나 수도로는 ${d.fillHours[1]}시간이 걸립니다. 두 수도로 동시에 ${f(d.bothHours)}시간 동안 물을 채웠습니다.`,...(level===0?[]:level===2?[`이어서 가 수도만 ${f(d.aOnlyHours)}시간 동안 사용한 뒤, 나머지를 나 수도로 채웠습니다.`]:["나머지를 나 수도로 채웠습니다."]),`가 수도로 채운 물의 양과 나 수도로 채운 물의 양의 비를 간단한 자연수의 비로 나타내시오. 두 수도에서 나오는 물의 양은 각각 일정합니다.`);
   steps.push(`처음에 가 수도는 전체의 ${f(x.bothVolumes[0])}, 나 수도는 ${f(x.bothVolumes[1])}을 채웁니다.`);if(level===2)steps.push(`가 수도가 따로 채운 양은 ${f(x.aOnlyVolume)}이므로 가 수도가 채운 전체 양은 ${f(x.finalAVolume)}입니다.`);if(level!==0)steps.push(`나 수도가 채운 전체 양은 1 - ${f(x.finalAVolume)} = ${f(x.finalBVolume)}입니다.`);steps.push(`가:나 = ${r(model.responses[0].value)}`);
  }
  const answerText=k==="exploration"?`(1) ${f(x.missing)}; (2) ${x.simpleRatios.map((a,i)=>`${["①","②","③","④"][i]} ${r(a)}`).join(", ")}${level===2?`; (3) 큰 것 ${["①","②","③","④"][x.maximumIndex-1]}, 작은 것 ${["①","②","③","④"][x.minimumIndex-1]}`:""}`:model.responses.map((a,i)=>`${model.responses.length>1?`(${i+1}) `:""}${a.type==="ratio"?r(a.value):a.type==="fraction"?f(a.value):a.type==="count"?`${a.value}개`:`${a.value}번`}`).join("; ");
  const summary={exploration:"비의 두 항에 같은 수를 곱하거나 나누어 비교합니다.","example-2":level===2?"각 수도에서 1분에 나온 양을 먼저 구합니다.":"같은 시간에 나온 물의 양의 비를 비교합니다.","example-3":"간단한 비의 두 수에 같은 자연수를 곱해 조건에 맞는 것을 셉니다.","mission-1":"비의 앞의 수와 뒤의 수가 모든 범위를 만족해야 합니다.","mission-2":"어머니의 키를 1로 놓고 형과 동생의 키를 차례로 비교합니다.","mission-3":"전체 수와 두 사람이 가진 수의 관계를 함께 사용합니다.","mission-4":"겉넓이는 한 면의 넓이의 6배이고, 모서리는 모두 12개입니다.","mission-6":"전체 물의 양을 1로 놓고 각 수도가 채운 양을 구합니다."};
  return freeze({...model,model,promptParts:parts,solutionSteps:steps,solutionSummary:summary[k]||"",answerText,answerVisualRequired:true,learner_stage:"초등 6학년 2학기 · 황소 심화 · 비례식과 비례배분",sourceWholeResponseCount:level===1&&k==="exploration"?5:undefined,
   difficultyDesign:{mode:["easy","source","hard"][level],structuralChange:designs[k][level],sourceReferenceLevel:1,sourceGivensMatch:variant===0&&level===1,sourceTaskMatches:level===1,adoptionStatus:"pending",empiricallyCalibrated:false},studentGiven:{promptParts:parts,figureKinds:model.figures.map(g=>g.kind),sourceResponseIds:model.responses.map(a=>a.id)}});
 }
 return freeze({generate,sourceItemIds:models.sourceItemIds,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-ratio-e1-models.js"));else root.HSE_SOURCE_GRADE6_RATIO_E1_FIGURES=factory(root.HSE_SOURCE_GRADE6_RATIO_E1_MODELS);})(typeof window!=="undefined"?window:globalThis,function(models){
 "use strict";
 const num=n=>Number(n.toFixed(6)),escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 const line=(a,b,owner,extra="")=>`<line x1="${num(a[0])}" y1="${num(a[1])}" x2="${num(b[0])}" y2="${num(b[1])}" data-owner-id="${owner}" ${extra}/>`;
 const polygon=(points,owner,fill)=>`<polygon points="${points.map(p=>p.map(num).join(",")).join(" ")}" fill="${fill}" data-owner-id="${owner}"/>`;
 function measure(x,y,pair,unit,owner){
  const[n,d]=models.rat(...pair),whole=Math.trunc(n/d),rem=n%d,full=d===1?String(n):whole?String(whole):"",fw=d===1?0:Math.max(String(Math.abs(rem)).length,String(d).length)*14+12,ww=full.length*14,uw=unit.length*14,total=ww+fw+uw+(full&&fw?5:0)+(unit?5:0),start=x-total/2,cx=start+ww+(full&&fw?5:0)+fw/2;
  const text=(a,b,s,cls="")=>`<text class="${cls}" x="${num(a)}" y="${num(b)}" text-anchor="${cls==="ratio-e1-fraction"?"middle":"start"}">${escape(s)}</text>`;
  return `<g data-layout-role="measurement" data-label-for="${owner}" data-measurement="${models.fmt(pair)}" aria-label="${escape(models.fmt(pair)+unit)}">${full?text(start,y+9,full):""}${fw?text(cx,y-8,Math.abs(rem),"ratio-e1-fraction")+line([cx-fw/2+2,y],[cx+fw/2-2,y],owner,'class="ratio-e1-fraction-bar"')+text(cx,y+24,d,"ratio-e1-fraction"):""}${unit?text(start+ww+fw+(full&&fw?5:0)+5,y+9,unit):""}</g>`;
 }
 const dimension=(a,b,owner)=>line(a,b,owner)+line([a[0],a[1]-5],[a[0],a[1]+5],owner)+line([b[0],b[1]-5],[b[0],b[1]+5],owner);
 // 2026-11-30 원본 예제 1-1: 테이프 길이는 위·아래로 부푼 점선 호로 표시한다.
 const arcDim=(x1,x2,yy,bulge,owner)=>`<path d="M${x1.toFixed(2)},${yy} Q${((x1+x2)/2).toFixed(2)},${yy+2*bulge} ${x2.toFixed(2)},${yy}" data-owner-id="${owner}" style="fill:none;stroke:#222;stroke-width:1.2;stroke-dasharray:5 4"/>`;
 function tapes(q,role){const m=q.model.figures[0],x=p=>40+520*p/models.value(m.total),y=110,height=32,first=m.segments[0],second=m.segments[1],a=x(first.from[0]),join=x(first.to[0]),end=x(second.to[0]),parts=[polygon([[a,y],[join,y],[join,y+height],[a,y+height]],"first","#ddd"),polygon([[join,y],[end,y],[end,y+height],[join,y+height]],"second","#999")];
  const labels=role==="teacher"||q.level===0?[first,second]:q.level===1?[first]:[];
  for(const segment of labels){const left=x(segment.from[0]),right=x(segment.to[0]);parts.push(arcDim(left,right,y-2,-22,segment.id),measure((left+right)/2,52,segment.length,"m",segment.id));}
  if(role==="teacher"||q.level!==0)parts.push(arcDim(a,end,y+height+2,26,"total"),measure((a+end)/2,205,m.total,"m","total"));
  return svg(q,role,270,parts.join(""),"tapes");
 }
 function pinwheel(q,role){const m=q.model.figures[0],s=m.outer[2],scale=300/s,point=([x,y])=>[150+x*scale,40+y*scale],box=b=>[point([b[0],b[1]]),point([b[2],b[1]]),point([b[2],b[3]]),point([b[0],b[3]])],parts=m.rectangles.map(r=>polygon(box(r.box),r.id,"#ddd"));parts.push(polygon(box(m.inner),"central-square","#fff"));
  if(role==="teacher"){
   const right=point([m.short,0])[0];parts.push(dimension([150,365],[right,365],"rectangle-horizontal"),measure((150+right)/2,402,[m.short,1],"cm","rectangle-horizontal"));
   const end=point([0,m.long])[1];parts.push(line([480,40],[480,end],"rectangle-vertical"),line([475,40],[485,40],"rectangle-vertical"),line([475,end],[485,end],"rectangle-vertical"),measure(535,(40+end)/2,[m.long,1],"cm","rectangle-vertical"));
  }
  return svg(q,role,450,parts.join(""),"pinwheel");
 }
 function centroid(ps){let twice=0,x=0,y=0;for(let i=0;i<ps.length;i++){const a=ps[i],b=ps[(i+1)%ps.length],cross=a[0]*b[1]-b[0]*a[1];twice+=cross;x+=(a[0]+b[0])*cross;y+=(a[1]+b[1])*cross;}if(!twice)throw Error("Degenerate source polygon");return[x/(3*twice),y/(3*twice)];}
 function edgeDistance(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy);}
 function strip(q,role){const m=q.model.figures[0],unit=520/m.squares,point=([x,y])=>[40+x*unit,125-y*unit],parts=m.regions.map(r=>polygon(r.polygon.map(point),r.id,"#aaa"));parts.push(polygon(m.outline.map(point),"strip-outline","none"));for(let i=1;i<m.squares;i++)parts.push(line(point([i,0]),point([i,1]),`unit-${i}`));parts.push(line(...m.diagonal.map(point),"diagonal"));
  for(const region of m.regions){const polygonPoints=region.polygon.map(point),c=point(centroid(region.polygon)),outside=region.id==="B"||Math.min(...polygonPoints.map((a,i)=>edgeDistance(c,a,polygonPoints[(i+1)%polygonPoints.length])))<20,label=outside?[c[0],170]:c;if(outside)parts.push(line([c[0],c[1]],[label[0],label[1]-18],region.id,'class="ratio-e1-leader"'));parts.push(`<g data-layout-role="region-label" data-label-for="${region.id}" data-outside-label="${outside}"><circle cx="${num(label[0])}" cy="${num(label[1])}" r="15" fill="none"/><text x="${num(label[0])}" y="${num(label[1]+8)}" text-anchor="middle">${region.id==="A"?"가":"나"}</text></g>`);}
  return svg(q,role,210,parts.join(""),"diagonal-strip");
 }
 function svg(q,role,height,body,kind){return `<svg class="ratio-e1-figure" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 ${height}" data-ratio-figure="${kind}" data-figure-owner="${role}" data-source-item-id="${q.sourceItemId}" data-variant="${q.variant}" data-level="${q.level}" role="img" aria-label="${kind==="tapes"?"서로 겹치지 않게 이은 두 테이프와 길이 표시":kind==="pinwheel"?"네 직사각형이 둘러싼 정사각형":"같은 정사각형 띠와 대각선 아래 두 색칠 부분"}">${body}</svg>`;}
 function render(q,role){if(!["problem","teacher"].includes(role))throw RangeError("Invalid ratio figure role");if(!q.model.figures.length)return "";return({tapes,pinwheel,"diagonal-strip":strip})[q.model.figures[0].kind](q,role);}
 return Object.freeze({render,measure,centroid,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-ratio-e1-contracts.js"),require("./source-6-2-ratio-e1-figures.js"));else root.HSE_SOURCE_GRADE6_RATIO_E1_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_RATIO_E1_CONTRACTS,root.HSE_SOURCE_GRADE6_RATIO_E1_FIGURES);})(typeof window!=="undefined"?window:globalThis,function(contracts,figures){
 "use strict";
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 const context=(q,role,body)=>`<div class="ratio-e1-${role}" data-ratio-e1-owner="${role}" data-source-item-id="${q.sourceItemId}" data-variant="${q.variant}" data-level="${q.level}">${body}</div>`;
 function problemHtml(q){
  if(q.kind==="exploration"){const n=q.model.givens.ratios.length,ps=q.promptParts,tag=(p,c)=>`<p${c?` class="${c}"`:""}>${escape(p)}</p>`;
   return context(q,"problem",ps.slice(0,2).map(p=>tag(p)).join("")+`<div class="ratio-e1-expression-grid">${ps.slice(2,2+n).map(p=>tag(p,"ratio-e1-expression")).join("")}</div>`+ps.slice(2+n).map(p=>tag(p)).join("")+figures.render(q,"problem"));}
  return context(q,"problem",q.promptParts.map(p=>`<p>${escape(p)}</p>`).join("")+figures.render(q,"problem"));}
 function answerHtml(q){return context(q,"teacher",q.model.figures.length?figures.render(q,"teacher"):q.solutionSteps.map(s=>`<p>${escape(s)}</p>`).join(""));}
 function render(id,variant,level){const q=contracts.generate(id,variant,level);return Object.freeze({...q,prompt:problemHtml(q),answerVisual:answerHtml(q),answer:q.answerText,solution:q.model.figures.length?q.solutionSteps.join(" "):q.solutionSummary,answerKeyVisual:q.model.figures.length>0});}
 return Object.freeze({render,problemHtml,answerHtml,sourceItemIds:contracts.sourceItemIds,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(()=>{
 "use strict";
 const api=window.HSE_GENERATORS,contracts=window.HSE_SOURCE_GRADE6_RATIO_E1_CONTRACTS,presentation=window.HSE_SOURCE_GRADE6_RATIO_E1_PRESENTATION;
 if(!api||!contracts||!presentation||typeof api.generatorKey!=="function"||typeof api.generate!=="function"||!Array.isArray(api.names))throw Error("Ratio E1 dependencies must load first");
 const suffixes=["Compound","Tape","Taps","EquivalentDifference","Pinwheel","BoundedConsequent","ChainedHeight","ShiftedShares","CubeEdges","DiagonalAreas","PoolPhases"],keys=Object.freeze(Object.fromEntries(contracts.sourceItemIds.map((id,i)=>[id,`sourceGrade6SecondRatioE1${suffixes[i]}`]))),previousKey=api.generatorKey,previousGenerate=api.generate;
 const owns=t=>Boolean(keys[t?.sourceItemId]||Object.values(keys).includes(t?.generatorKey)),matches=t=>t&&typeof t==="object"&&!Array.isArray(t)&&Object.hasOwn(t,"sourceItemId")&&Object.hasOwn(t,"generatorKey")&&Boolean(keys[t.sourceItemId])&&keys[t.sourceItemId]===t.generatorKey;
 api.generatorKey=function(t){return matches(t)?t.reviewLocked?"":keys[t.sourceItemId]:owns(t)?"":previousKey.apply(this,arguments);};
 api.generate=function(t,rank,offset,seed,variant){
  if(!matches(t))return owns(t)?null:previousGenerate.apply(this,arguments);if(t.reviewLocked)return null;if(offset===undefined)offset=0;if(variant===undefined)variant=0;
  if(rank!==undefined&&!Number.isFinite(rank)||![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw RangeError("Invalid finite ratio request");
  const id=t.sourceItemId,pool=variant%3,level=offset+1,expected=contracts.generate(id,pool,level);let q;
  try{q=presentation.render(id,pool,level);if(!q||q.prompt!==presentation.problemHtml(expected)||q.answerVisual!==presentation.answerHtml(expected)||q.answer!==expected.answerText)return null;}catch{return null;}
  if(q.sourceItemId!==id||q.variant!==pool||q.level!==level||q.answerKeyVisual!==(expected.model.figures.length>0)||q.requestedAnswerUnique!==true||q.answerVisualRequired!==true||q.originalSourceReleaseStatus!=="locked"||
   ["sourceExact","officialAnswerVerified","publisherAnswerVerified","handwrittenAnswerVerified","humanApproved","learnerReleaseVerified","empiricallyCalibrated"].some(flag=>q[flag]!==false)||
   Object.keys(expected).some(field=>JSON.stringify(q[field])!==JSON.stringify(expected[field]))||typeof q.solution!=="string"||!q.solution.trim()||/<table\b|data-answer=|math-inline-expression|ratio-e1-teacher/.test(q.prompt))return null;
  return {...q,generator:keys[id],levelRank:rank,difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,
   generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${id}:v${pool}`,
   answerPageLayout:expected.kind==="example-4"?"full-width":"two-column",variantProvenance:pool===0&&level===1?"source-structure-matched":"source-structure-variant",registrationOnly:true};
 };
 Object.values(keys).forEach(key=>{if(!api.names.includes(key))api.names.push(key);});
 window.HSE_SOURCE_GRADE6_RATIO_E1_QUESTIONS=Object.freeze({keys,registrationOnly:true,learnerReleaseVerified:false});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-ratio-e1-models.js"));else root.HSE_SOURCE_GRADE6_RATIO_E2_MODELS=factory(root.HSE_SOURCE_GRADE6_RATIO_E1_MODELS);})(typeof window!=="undefined"?window:globalThis,function(math){
 "use strict";
 const {rat,add,sub,mul,div,cmp,value,fmt,ratio}=math,prefix="6-2-u4-e2-",freeze=o=>{if(o&&typeof o==="object"&&!Object.isFrozen(o)){Object.values(o).forEach(freeze);Object.freeze(o);}return o;};
 // Rows 2-4 use (a * blank + b) : (c * blank + d) = p : q.
 // 2026-11-25: 개념탐구 pool 1·2의 ③·④는 답이 자연수(5, 9 / 6, 8)가 되도록 바꿈. pool 0은 원본 수치(③ 5 5/9, ④ 17 1/3) 그대로.
 const pools=freeze({
  exploration:[
   {equations:[[[0,1],[7,24],[0,1],[1,4],[14,1],[2,1]],[[3,1],[800,1],[2,1],[300,1],[7,1],[3,1]],[[7,1],[-36,1],[4,1],[-15,1],[2,1],[5,1]],[[5,1],[-8,1],[3,1],[7,1],[4,1],[3,1]]],rodDifference:42,wet:[[5,8],[4,7]]},
   {equations:[[[0,1],[5,18],[0,1],[1,3],[10,1],[2,1]],[[2,1],[500,1],[3,1],[200,1],[3,1],[2,1]],[[6,1],[-20,1],[4,1],[-5,1],[2,1],[3,1]],[[5,1],[-9,1],[2,1],[6,1],[3,1],[2,1]]],rodDifference:24,wet:[[3,5],[1,2]]},
   {equations:[[[0,1],[7,20],[0,1],[1,5],[14,1],[3,1]],[[4,1],[900,1],[3,1],[300,1],[5,1],[3,1]],[[8,1],[-30,1],[3,1],[-6,1],[3,1],[2,1]],[[5,1],[-4,1],[2,1],[11,1],[4,1],[3,1]]],rodDifference:30,wet:[[2,3],[3,5]]}
  ],
  "example-1":[{first:[105,90,7],second:[[1,2],[3,1]]},{first:[84,60,7],second:[[2,5],[2,1]]},{first:[72,120,6],second:[[3,4],[5,1]]}],
  "example-2":[{stride:[2,3],steps:[7,6],minjiDistance:[9,5]},{stride:[3,4],steps:[5,4],minjiDistance:[5,2]},{stride:[4,5],steps:[9,8],minjiDistance:[27,10]}],
  "example-3":[{initial:[[2,3],[2,5]],remaining:[[1,6],[1,5]],totalCapacity:1400},{initial:[[3,4],[3,5]],remaining:[[1,4],[1,5]],totalCapacity:1800},{initial:[[4,5],[1,2]],remaining:[[1,5],[1,4]],totalCapacity:1700}],
  "example-4":[{means:[67,72],whole:[347,5],countDifference:3},{means:[64,70],whole:[133,2],countDifference:4},{means:[71,79],whole:[747,10],countDifference:6}],
  "mission-1":[{first:[[4,1],[6,1],[21,2]],second:[[2,1],[28,1]]},{first:[[5,1],[8,1],[12,1]],second:[[3,1],[30,1]]},{first:[[6,1],[9,1],[12,1]],second:[[3,1],[24,1]]}],
  "mission-2":[{discount:[[4,25],[1,5]],saleMultiple:2,totalPrice:6100},{discount:[[1,5],[1,4]],saleMultiple:3,totalPrice:6100},{discount:[[1,4],[1,5]],saleMultiple:2,totalPrice:4700}],
  "mission-3":[{areaRatio:[8,3],overlapOfTriangle:[6,25]},{areaRatio:[5,2],overlapOfTriangle:[3,10]},{areaRatio:[3,2],overlapOfTriangle:[2,5]}],
  "mission-4":[{spent:[[3,4],[2,5]],remainingRatio:[7,3],totalMoney:3300},{spent:[[2,3],[1,4]],remainingRatio:[5,2],totalMoney:5300},{spent:[[4,5],[1,3]],remainingRatio:[3,2],totalMoney:1200}],
  "mission-5":[{tap:[42,5],flowRatio:[8,1],minutes:20,drainOnlyMinutes:5},{tap:[36,5],flowRatio:[6,1],minutes:25,drainOnlyMinutes:4},{tap:[48,5],flowRatio:[8,1],minutes:15,drainOnlyMinutes:3}],
  "mission-6":[{past:[2000,4608],now:[2400,5760]},{past:[1600,1500],now:[2000,1800]},{past:[2500,2560],now:[3000,3200]}]
 });
 function solveInput(kind,input,level){
  if(!Object.hasOwn(pools,kind)||!Number.isSafeInteger(level)||level<0||level>2)throw RangeError("Unsupported ratio E2 scope");const keys=Object.keys(pools[kind][0]);if(!input||typeof input!=="object"||Array.isArray(input)||Object.keys(input).length!==keys.length||keys.some(k=>!Object.hasOwn(input,k)))throw RangeError("Unexpected source input");
  const d=JSON.parse(JSON.stringify(input)),facts={},responses=[],figures=[],respond=(id,type,v)=>responses.push({id,type,value:v});
  if(kind==="exploration"){
   const eqs=d.equations.map(e=>e.map(v=>rat(...v)));facts.blankValues=eqs.map((e,i)=>{
    if(i===0){const[,a,,b,c,offset]=e;return sub(div(mul(c,b),a),offset);}
    const[a,b,c,d,p,q]=e,coefficient=sub(mul(q,a),mul(p,c)),constant=sub(mul(p,d),mul(q,b));if(!value(coefficient))throw Error("Blank not unique");const x=div(constant,coefficient);if(value(add(mul(a,x),b))<=0||value(add(mul(c,x),d))<=0)throw Error("Positive ratio terms required");return x;
   });
   const wetDifference=sub(div(rat(1),d.wet[1]),div(rat(1),d.wet[0]));facts.depth=div(rat(d.rodDifference),wetDifference);if(value(facts.depth)<=0)throw Error("Positive pond depth required");
   const count=level===0?2:4;facts.blankValues.slice(0,count).forEach((v,i)=>respond(`blank-${i+1}`,"fraction",v));if(level!==0)respond("pond-depth","cm",facts.depth);
   if(level===2){const ordered=facts.blankValues.map((v,i)=>({v,i:i+1})).sort((a,b)=>cmp(a.v,b.v));if(ordered.some((r,i)=>i&&cmp(r.v,ordered[i-1].v)===0))throw Error("Unique greatest blank required");respond("greatest-blank-index","index",ordered.at(-1).i);}
  }else if(kind==="example-1"){
   const[a,b,c]=d.first;facts.triangle=rat(b*c,a);facts.square=mul(facts.triangle,div(...d.second));respond("symbol-sum","fraction",add(facts.triangle,facts.square));if(level===2)respond("triangle-square","ratio",ratio(facts.triangle,facts.square));
  }else if(kind==="example-2"){
   facts.seoinToMinji=level===0?rat(...d.stride):mul(rat(...d.stride),rat(d.steps[1],d.steps[0]));facts.seoinDistance=mul(d.minjiDistance,facts.seoinToMinji);facts.totalDistance=add(d.minjiDistance,facts.seoinDistance);respond("seoin-distance","km",facts.seoinDistance);
  }else if(kind==="example-3"){
   facts.drankFractions=d.initial.map((v,i)=>sub(v,d.remaining[i]));if(facts.drankFractions.some(v=>value(v)<=0))throw Error("Each bottle must lose positive juice");facts.capacityRatio=ratio(facts.drankFractions[1],facts.drankFractions[0]);respond("A-B-capacity","ratio",facts.capacityRatio);
   facts.capacities=facts.capacityRatio.map(v=>div(rat(d.totalCapacity*v),rat(facts.capacityRatio[0]+facts.capacityRatio[1])));if(level===2)facts.capacities.forEach((v,i)=>respond(`capacity-${i}`,"ml",v));
  }else if(kind==="example-4"){
   if(cmp(d.whole,rat(d.means[0]))<=0||cmp(d.whole,rat(d.means[1]))>=0)throw Error("Whole mean must lie between class means");facts.deviations=[sub(d.whole,rat(d.means[0])),sub(rat(d.means[1]),d.whole)];facts.countRatio=ratio(facts.deviations[1],facts.deviations[0]);respond("A-B-student-count","ratio",facts.countRatio);
   const gap=Math.abs(facts.countRatio[0]-facts.countRatio[1]);if(!gap)throw Error("Unequal class sizes required");facts.counts=facts.countRatio.map(v=>v*d.countDifference/gap);if(level===2){if(facts.counts.some(v=>!Number.isSafeInteger(v)||v<=0))throw Error("Positive whole pupil counts required");facts.counts.forEach((v,i)=>respond(`count-${i}`,"people",v));}
  }else if(kind==="mission-1"){
   const[a,b,c]=d.first;facts.blank=div(mul(a,c),b);facts.heart=div(mul(...d.second),facts.blank);respond("heart","fraction",facts.heart);if(level===2)respond("blank-heart-sum","fraction",add(facts.blank,facts.heart));
  }else if(kind==="mission-2"){
   facts.remaining=d.discount.map(v=>sub(rat(1),v));facts.originalRatio=ratio(mul(rat(d.saleMultiple),facts.remaining[1]),facts.remaining[0]);respond("watermelon-pineapple-price","ratio",facts.originalRatio);facts.prices=facts.originalRatio.map(v=>rat(d.totalPrice*v,facts.originalRatio[0]+facts.originalRatio[1]));if(level===2)facts.prices.forEach((v,i)=>respond(`price-${i}`,"won",v));
  }else if(kind==="mission-3"){
   facts.triangleArea=rat(...d.areaRatio);facts.overlap=mul(facts.triangleArea,d.overlapOfTriangle);if(value(facts.overlap)<=0.5||value(facts.overlap)>=1)throw Error("Source intersection must cross square top");facts.percent=mul(facts.overlap,rat(100));respond("overlap-square-percent","percent",facts.percent);if(level===2)respond("uncovered-triangle-square","ratio",ratio(sub(facts.triangleArea,facts.overlap),sub(rat(1),facts.overlap)));
   const slopeRatio=2*(1-value(facts.overlap)),b=Math.sqrt(2*value(facts.triangleArea)*slopeRatio),h=b/slopeRatio;if(b<=1||h<=1||b-slopeRatio<=b-1)throw Error("Source topology invalid");const cross=[b-slopeRatio,1];figures.push({kind:"triangle-square-overlap",triangle:[[0,0],[b,0],[0,h]],square:[[b-1,0],[b,0],[b,1],[b-1,1]],overlap:[[b-1,0],[b,0],cross,[b-1,1]],squareSide:1,base:b,height:h,crossing:cross,triangleToSquare:d.areaRatio,overlapOfTriangle:d.overlapOfTriangle});
  }else if(kind==="mission-4"){
   facts.remaining=d.spent.map(v=>sub(rat(1),v));facts.originalRatio=ratio(div(rat(d.remainingRatio[0]),facts.remaining[0]),div(rat(d.remainingRatio[1]),facts.remaining[1]));respond("original-A-B-money","ratio",facts.originalRatio);facts.amounts=facts.originalRatio.map(v=>rat(d.totalMoney*v,facts.originalRatio[0]+facts.originalRatio[1]));if(level===2)facts.amounts.forEach((v,i)=>respond(`money-${i}`,"won",v));
  }else if(kind==="mission-5"){
   facts.leak=mul(d.tap,rat(d.flowRatio[1],d.flowRatio[0]));facts.net=sub(d.tap,facts.leak);facts.water=mul(facts.net,rat(d.minutes));if(level===2)facts.water=sub(facts.water,mul(facts.leak,rat(d.drainOnlyMinutes)));if(value(facts.water)<=0)throw Error("No empty-tub stage allowed");respond("remaining-water","L",facts.water);
  }else if(kind==="mission-6"){
   if(d.past.some(n=>!Number.isSafeInteger(n)||n<=0)||d.now.some(n=>!Number.isSafeInteger(n)||n<=0))throw Error("Whole bacteria counts required");facts.multipliers=d.now.map((v,i)=>rat(v,d.past[i]));facts.future=d.now.map((n,i)=>mul(rat(n),facts.multipliers[i]));if(level===2)facts.future=facts.future.map((n,i)=>mul(n,facts.multipliers[i]));if(facts.future.some(v=>v[1]!==1))throw Error("Whole future bacteria required");respond("future-A-B-count","ratio",ratio(...facts.future));
  }
  if(!responses.length)throw Error("Missing answer");return freeze({kind,level,givens:d,facts,responses,figures,requestedAnswerUnique:true,sourceExact:false,originalSourceReleaseStatus:"locked",officialAnswerVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,humanApproved:false,learnerReleaseVerified:false,empiricallyCalibrated:false});
 }
 const ids=Object.keys(pools).map(k=>prefix+k);
 function solve(id,variant=0,level=1){if(!ids.includes(id)||!Number.isSafeInteger(variant)||variant<0||variant>2)throw RangeError("Unsupported finite E2 request");return freeze({...solveInput(id.slice(prefix.length),pools[id.slice(prefix.length)][variant],level),sourceItemId:id,variant,finiteVariantCount:3,structuralFingerprint:`${id}:v${variant}:l${level}`});}
 return freeze({solve,solveInput,pools,sourceItemIds:ids,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-ratio-e2-models.js"),require("./source-6-2-ratio-e1-models.js"));else root.HSE_SOURCE_GRADE6_RATIO_E2_CONTRACTS=factory(root.HSE_SOURCE_GRADE6_RATIO_E2_MODELS,root.HSE_SOURCE_GRADE6_RATIO_E1_MODELS);})(typeof window!=="undefined"?window:globalThis,function(models,math){
 "use strict";
 const f=math.fmt,r=a=>a.join(":"),decimal=a=>{const exact=math.rat(...a);let denominator=exact[1];while(denominator%2===0)denominator/=2;while(denominator%5===0)denominator/=5;return denominator===1?String(math.value(exact)):f(exact);},freeze=o=>{if(o&&typeof o==="object"&&!Object.isFrozen(o)){Object.values(o).forEach(freeze);Object.freeze(o);}return o;},icons=["①","②","③","④"];
 const changes={
  exploration:["비례식 두 개만 계산합니다.","비례식 네 개와 두 막대의 조건을 모두 사용합니다.","다섯 답을 구한 뒤 네 빈칸의 크기를 비교합니다."],
  "example-1":["▲의 값을 주어 ■를 구합니다.","두 비례식을 연결하여 두 수의 합을 구합니다.","두 수의 합과 두 수의 비를 모두 구합니다."],
  "example-2":["보폭의 비와 같은 걸음 수로 이동 거리를 구합니다.","보폭과 같은 시간에 걷는 걸음 수를 함께 사용합니다.","두 사람이 걸은 거리의 합에서 한 사람의 거리를 구합니다."],
  "example-3":["각 병에서 마신 양의 비율을 바로 줍니다.","처음 양과 남은 양에서 마신 비율을 각각 구합니다.","들이의 비와 두 병의 들이를 각각 구합니다."],
  "example-4":["전체 평균과의 차를 바로 비교합니다.","두 반 평균과 전체 평균에서 학생 수의 비를 구합니다.","두 반 학생 수의 차를 더해 각 반 학생 수까지 구합니다."],
  "mission-1":["공통 빈칸의 값을 주어 ♥를 구합니다.","첫 비례식에서 빈칸을 구해 둘째 비례식에 넣습니다.","♥를 구한 뒤 공통 빈칸과의 합도 구합니다."],
  "mission-2":["할인 뒤 남는 가격의 비율을 바로 줍니다.","할인 비율과 할인 가격의 관계에서 정가의 비를 구합니다.","정가의 합에서 각각의 가격까지 구합니다."],
  "mission-3":["두 도형의 넓이를 수로 줍니다.","넓이의 비와 겹친 부분의 비율을 연결합니다.","겹친 비율과 겹치지 않은 두 부분의 넓이의 비를 구합니다."],
  "mission-4":["쓰고 남은 돈의 비율을 바로 줍니다.","쓴 돈의 비율에서 남은 돈의 비율을 먼저 구합니다.","처음 돈의 비와 각각의 금액을 모두 구합니다."],
  "mission-5":["새는 물의 양을 바로 줍니다.","수도와 구멍의 물의 양의 비에서 남은 물을 구합니다.","수도를 잠근 뒤 구멍으로 물만 빠지는 단계를 더합니다."],
  "mission-6":["현재 마릿수와 각각의 늘어나는 비율을 줍니다.","1분 전과 현재 마릿수에서 각각의 늘어나는 비율을 구합니다.","각각의 늘어나는 비율을 구해 두 번 연달아 적용합니다."]
 };
 function linear(e){const[a,b,c,d,p,q]=e,term=(co,constant)=>`${f(co)} × □ ${constant[0]<0?"-":"+"} ${f([Math.abs(constant[0]),constant[1]])}`;return `${term(a,b)} : ${term(c,d)} = ${f(p)} : ${f(q)}`;}
 function generate(id,variant=0,level=1){
  const model=models.solve(id,variant,level),d=model.givens,x=model.facts,k=model.kind,parts=[],steps=[],visible={};
  if(k==="exploration"){
   const equationLines=d.equations.map((e,i)=>i===0?`${f(e[1])} : ${decimal(e[3])} = ${f(e[4])} : ${f(e[5])} + □`:linear(e));
   parts.push("(1) 다음 비례식에서 □ 안에 알맞은 수를 각각 구하시오.",...equationLines.slice(0,level===0?2:4).map((line,i)=>`${icons[i]} ${line}`));visible.equations=equationLines.slice(0,level===0?2:4);
   if(level!==0){parts.push(`(2) 길이의 차가 ${d.rodDifference} cm인 두 막대 ㉮와 ㉯를 깊이가 일정한 연못의 바닥에 수직으로 세웠습니다. 꺼냈더니 ㉮는 전체 길이의 ${f(d.wet[0])}, ㉯는 전체 길이의 ${f(d.wet[1])}만큼 물에 젖었습니다. 연못의 깊이는 몇 cm입니까?`);visible.rodDifference=d.rodDifference;visible.wetFractions=d.wet;}
   if(level===2)parts.push("(3) (1)의 네 빈칸 중 가장 큰 수가 들어가는 것의 번호를 쓰시오.");
   x.blankValues.slice(0,level===0?2:4).forEach((v,i)=>{
    if(i===0){const e=d.equations[0];steps.push(`(1) ① □ = ${f(e[4])} × ${decimal(e[3])} ÷ ${f(e[1])} - ${f(e[5])} = ${f(v)}`);return;}
    const[a,b,c,constant,p,q]=d.equations[i],coefficient=math.sub(math.mul(q,a),math.mul(p,c)),rhs=math.sub(math.mul(p,constant),math.mul(q,b)),positive=coefficient[0]>0,co=positive?coefficient:math.mul(coefficient,[-1,1]),amount=positive?rhs:math.mul(rhs,[-1,1]);
    steps.push(`(1) ${icons[i]} 같은 빈칸이 들어간 항끼리 모으면 ${f(co)} × □ = ${f(amount)}입니다.`, `□ = ${f(amount)} ÷ ${f(co)} = ${f(v)}`);
   });
   if(level!==0)steps.push(`(2) 두 막대 길이의 비는 ${f(math.div([1,1],d.wet[0]))} : ${f(math.div([1,1],d.wet[1]))}입니다.`, `연못의 깊이는 ${d.rodDifference} ÷ (${f(math.div([1,1],d.wet[1]))} - ${f(math.div([1,1],d.wet[0]))}) = ${f(x.depth)} cm입니다.`);
   if(level===2)steps.push(`(3) 가장 큰 수가 들어가는 빈칸은 ${icons[model.responses.at(-1).value-1]}입니다.`);
  }else if(k==="example-1"){
   const[a,b,c]=d.first;parts.push("다음을 만족하는 ▲와 ■에 대하여 ▲ + ■의 값을 구하시오.",level===0?`▲ = ${f(x.triangle)}`:`${a} : ${b} = ${c} : ▲`,`■ : ▲ = ${decimal(d.second[0])} : ${decimal(d.second[1])}`);if(level===2)parts.push("▲ : ■도 간단한 자연수의 비로 나타내시오.");Object.assign(visible,level===0?{triangle:x.triangle}:{first:d.first},{second:d.second});
   steps.push(`▲ = ${f(x.triangle)}, ■ = ${f(x.square)}이므로 ▲ + ■ = ${f(math.add(x.triangle,x.square))}입니다.`);if(level===2)steps.push(`▲ : ■ = ${r(model.responses[1].value)}`);
  }else if(k==="example-2"){
   // Source level keeps the book wording; the constant-stride premise moves to the solution.
   if(level===1)parts.push(`민지가 ${d.stride[0]}걸음으로 걷는 거리를 서인이는 ${d.stride[1]}걸음으로 걷고, 서인이가 ${d.steps[1]}걸음 걸을 때 민지는 ${d.steps[0]}걸음을 걷습니다. 민지가 ${decimal(d.minjiDistance)} km를 걷는 동안 서인이는 몇 km를 걷겠습니까?`);
   else parts.push(`민지가 ${d.stride[0]}걸음으로 걷는 거리를 서인이는 ${d.stride[1]}걸음으로 걷습니다.`,level===0?"두 사람이 같은 걸음 수를 걸었습니다.":`서인이가 ${d.steps[1]}걸음 걸을 동안 민지는 ${d.steps[0]}걸음을 걷습니다.`,level===2?`같은 시간 동안 두 사람이 걸은 거리의 합은 ${f(x.totalDistance)} km입니다. 서인이는 몇 km를 걸었습니까?`:`민지가 ${decimal(d.minjiDistance)} km를 걸을 때 서인이는 몇 km를 걸었습니까?`,"두 사람의 보폭과 걷는 빠르기는 각각 일정합니다.");
   const dist=level===0?math.mul(d.minjiDistance,math.rat(...d.stride)):x.seoinDistance;
   // Easy uses the same-step-count premise, not the source's time-step ratio.
   if(level===1)steps.push("풀이 기준: 두 사람의 보폭과 걷는 빠르기는 각각 일정하다고 봅니다.");
   if(level===0){steps.push(`서인이의 한 걸음은 민지의 ${f(math.rat(...d.stride))}입니다. ${decimal(d.minjiDistance)} × ${f(math.rat(...d.stride))} = ${f(dist)} km입니다.`);}else steps.push(`같은 시간 동안 걸은 거리의 비는 민지 : 서인 = ${r(math.ratio([1,1],x.seoinToMinji))}입니다.`, `서인이가 걸은 거리는 ${f(x.seoinDistance)} km입니다.`);
   Object.assign(visible,{stride:d.stride},level===0?{sameStepCount:true,minjiDistance:d.minjiDistance}:{steps:d.steps,...(level===2?{totalDistance:x.totalDistance}:{minjiDistance:d.minjiDistance})});
  }else if(k==="example-3"){
   parts.push(...(level===0?["크기가 다른 병 ㉮와 ㉯가 있습니다.",`㉮에서 전체 들이의 ${f(x.drankFractions[0])}, ㉯에서 전체 들이의 ${f(x.drankFractions[1])}만큼 주스를 마셨습니다. 마신 양은 같습니다.`]:[`크기가 다른 병 ㉮와 ㉯가 있습니다. 병 ㉮에는 주스가 전체의 ${f(d.initial[0])}만큼, 병 ㉯에는 주스가 전체의 ${decimal(math.mul(d.initial[1],[100,1]))}%만큼 들어 있습니다. 이 두 개의 병에서 같은 양의 주스를 마셨더니 병 ㉮에는 전체의 ${f(d.remaining[0])}, 병 ㉯에는 전체의 ${f(d.remaining[1])}만큼 남았습니다.`]),"병 ㉮와 병 ㉯의 들이의 비를 간단한 자연수의 비로 나타내시오.");
   if(level===2)parts.push(`두 병 들이의 합이 ${d.totalCapacity} mL일 때, 각각의 들이도 구하시오.`);Object.assign(visible,level===0?{drankFractions:x.drankFractions}:{initial:d.initial,remaining:d.remaining},level===2?{totalCapacity:d.totalCapacity}:{});
   steps.push(`마신 양은 각각 전체 들이의 ${f(x.drankFractions[0])}, ${f(x.drankFractions[1])}입니다. 마신 양이 같으므로 들이의 비는 ${r(x.capacityRatio)}입니다.`);if(level===2)steps.push(`㉮는 ${f(x.capacities[0])} mL, ㉯는 ${f(x.capacities[1])} mL입니다.`);
  }else if(k==="example-4"){
   parts.push(level===0?`두 반 전체 평균보다 A반 평균은 ${decimal(x.deviations[0])}점 낮고, B반 평균은 ${decimal(x.deviations[1])}점 높습니다.`:`A반과 B반의 영어 평균은 각각 ${d.means[0]}점, ${d.means[1]}점이고 두 반 전체 평균은 ${decimal(d.whole)}점입니다.`,"A반과 B반 학생 수의 비를 간단한 자연수의 비로 나타내시오.");if(level===2)parts.push(`A반은 B반보다 학생이 ${d.countDifference}명 더 많습니다. 각 반의 학생 수도 구하시오.`);Object.assign(visible,level===0?{deviations:x.deviations}:{means:d.means,whole:d.whole},level===2?{countDifference:d.countDifference}:{});
   steps.push(`전체 평균과의 차는 A반 ${decimal(x.deviations[0])}점, B반 ${decimal(x.deviations[1])}점입니다.`, `학생 수는 차와 반대의 비이므로 ${f(x.deviations[1])} : ${f(x.deviations[0])} = ${r(x.countRatio)}입니다.`);if(level===2)steps.push(`A반은 ${x.counts[0]}명, B반은 ${x.counts[1]}명입니다.`);
  }else if(k==="mission-1"){
   parts.push("두 비례식의 □에는 같은 수가 들어갑니다. ♥에 알맞은 수를 구하시오.",level===0?`□ = ${f(x.blank)}`:`${decimal(d.first[0])} : □ = ${decimal(d.first[1])} : ${decimal(d.first[2])}`,`□ : ${decimal(d.second[0])} = ${decimal(d.second[1])} : ♥`);if(level===2)parts.push("□ + ♥의 값도 구하시오.");Object.assign(visible,level===0?{blank:x.blank}:{first:d.first},{second:d.second});steps.push(`□ = ${f(x.blank)}, ♥ = ${f(x.heart)}입니다.`);if(level===2)steps.push(`□ + ♥ = ${f(model.responses[1].value)}`);
  }else if(k==="mission-2"){
   parts.push(...(level===0?[`할인한 수박 가격은 정가의 ${f(x.remaining[0])}, 할인한 파인애플 가격은 정가의 ${f(x.remaining[1])}입니다.`,`할인한 수박 가격은 할인한 파인애플 가격의 ${d.saleMultiple}배입니다. 수박과 파인애플의 정가의 비를 간단한 자연수의 비로 나타내시오.`]:[`과일 가게에서 수박 한 통을 정가에서 ${decimal(math.mul(d.discount[0],[100,1]))}% 할인하여 판매한 금액은 파인애플 한 개를 정가에서 ${f(d.discount[1])}만큼 할인하여 판매한 금액의 ${d.saleMultiple}배입니다. 수박 한 통과 파인애플 한 개의 정가의 비를 간단한 자연수의 비로 나타내시오.`]));if(level===2)parts.push(`두 정가의 합이 ${d.totalPrice}원일 때 각각의 정가도 구하시오.`);Object.assign(visible,level===0?{remaining:x.remaining}:{discount:d.discount},{saleMultiple:d.saleMultiple},level===2?{totalPrice:d.totalPrice}:{});steps.push(`할인 뒤 가격은 각각 정가의 ${f(x.remaining[0])}, ${f(x.remaining[1])}입니다.`, `정가의 비는 (${d.saleMultiple} × ${f(x.remaining[1])}) : ${f(x.remaining[0])} = ${r(x.originalRatio)}입니다.`);if(level===2)steps.push(`수박 ${f(x.prices[0])}원, 파인애플 ${f(x.prices[1])}원입니다.`);
  }else if(k==="mission-3"){
   parts.push(...(level===0?[`그림의 직각삼각형 ㉮와 정사각형 ㉯의 넓이는 각각 ${d.areaRatio[0]} cm², ${d.areaRatio[1]} cm²입니다.`,`겹친 부분의 넓이가 ㉮ 넓이의 ${f(d.overlapOfTriangle)}일 때, 겹친 부분의 넓이는 ㉯ 넓이의 몇 %입니까?`]:[`직각삼각형 ㉮와 정사각형 ㉯의 넓이의 비는 ${r(d.areaRatio)}입니다. 두 도형의 겹쳐진 부분의 넓이는 ㉮의 넓이의 ${f(d.overlapOfTriangle)}일 때, 겹쳐진 부분의 넓이는 ㉯의 넓이의 몇 %입니까?`]));if(level===2)parts.push("겹치지 않은 ㉮ 부분과 겹치지 않은 ㉯ 부분의 넓이의 비도 구하시오.");Object.assign(visible,{areaRatio:d.areaRatio,overlapOfTriangle:d.overlapOfTriangle});steps.push(`㉯의 넓이를 1로 보면 ㉮는 ${f(x.triangleArea)}이고, 겹친 부분은 ${f(x.triangleArea)} × ${f(d.overlapOfTriangle)} = ${f(x.overlap)}입니다.`, `${f(x.overlap)} × 100 = ${f(x.percent)}%`);if(level===2)steps.push(`겹치지 않은 두 부분의 비는 ${r(model.responses[1].value)}입니다.`);
  }else if(k==="mission-4"){
   parts.push(level===0?`신영이와 지현이는 처음 돈의 각각 ${f(x.remaining[0])}, ${f(x.remaining[1])}만큼을 남겼습니다.`:`신영이는 가진 돈의 ${f(d.spent[0])}, 지현이는 가진 돈의 ${f(d.spent[1])}만큼을 썼습니다.`,`남은 돈의 비가 신영 : 지현 = ${r(d.remainingRatio)}일 때, 처음 돈의 비를 간단한 자연수의 비로 나타내시오.`);if(level===2)parts.push(`두 사람의 처음 돈의 합이 ${d.totalMoney}원일 때, 각각의 처음 돈도 구하시오.`);Object.assign(visible,level===0?{remaining:x.remaining}:{spent:d.spent},{remainingRatio:d.remainingRatio},level===2?{totalMoney:d.totalMoney}:{});steps.push(`남은 비율은 각각 ${f(x.remaining[0])}, ${f(x.remaining[1])}입니다.`, `처음 돈의 비는 (${d.remainingRatio[0]} ÷ ${f(x.remaining[0])}) : (${d.remainingRatio[1]} ÷ ${f(x.remaining[1])}) = ${r(x.originalRatio)}입니다.`);if(level===2)steps.push(`신영이는 ${f(x.amounts[0])}원, 지현이는 ${f(x.amounts[1])}원입니다.`);
  }else if(k==="mission-5"){
   if(level===1)parts.push(`1분 동안 ${decimal(d.tap)} L의 물이 나오는 수도로 구멍이 난 빈 욕조에 물을 받으려고 합니다. 1분 동안 수도에서 나오는 물의 양과 구멍으로 새는 물의 양의 비는 ${r(d.flowRatio)}입니다. ${d.minutes}분 후 이 욕조에 들어 있는 물은 몇 L인지 구하세요. (단, 수도에서 나오는 물의 양은 일정합니다.)`);
   else parts.push(`빈 욕조에 1분에 ${decimal(d.tap)} L의 물이 나오는 수도로 물을 받습니다. 욕조의 구멍으로도 물이 샙니다.`,level===0?`구멍으로는 1분에 ${decimal(x.leak)} L가 샙니다.`:`1분 동안 수도에서 나온 물의 양과 구멍으로 샌 물의 양의 비는 ${r(d.flowRatio)}입니다.`,level===2?`${d.minutes}분 동안 물을 받은 뒤 수도를 잠그고 ${d.drainOnlyMinutes}분 더 지났습니다. 이때 욕조에 남은 물은 몇 L입니까?`:`${d.minutes}분 뒤 욕조에 남은 물은 몇 L입니까?`,"수도에서 나오는 물의 양과 구멍으로 새는 물의 양은 각각 일정하고, 물은 넘치지 않습니다.");Object.assign(visible,{tap:d.tap,minutes:d.minutes},level===0?{leak:x.leak}:{flowRatio:d.flowRatio},level===2?{drainOnlyMinutes:d.drainOnlyMinutes}:{});if(level===1)steps.push("풀이 기준: 구멍으로 새는 물의 양도 일정하고, 욕조의 물은 넘치지 않는다고 봅니다.");steps.push(`1분에 새는 양은 ${decimal(x.leak)} L, 남는 양은 ${decimal(x.net)} L입니다.`, `남은 물은 ${decimal(x.water)} L입니다.`);
  }else if(k==="mission-6"){
   parts.push(level===0?`현재 세균 ㉮는 ${d.now[0]}마리, ㉯는 ${d.now[1]}마리입니다. 매분 ㉮는 직전 마릿수의 ${f(x.multipliers[0])}배, ㉯는 ${f(x.multipliers[1])}배가 됩니다.`:`1분 전 ${d.past[0]}마리이던 세균 ㉮는 현재 ${d.now[0]}마리, 1분 전 ${d.past[1]}마리이던 세균 ㉯는 현재 ${d.now[1]}마리가 되었습니다. 두 세균은 각각 매분 일정한 비율로 늘어납니다.`,`${level===2?2:1}분 뒤 ㉮와 ㉯의 마릿수의 비를 간단한 자연수의 비로 나타내시오.`);Object.assign(visible,{now:d.now,futureMinutes:level===2?2:1},level===0?{multipliers:x.multipliers}:{past:d.past});steps.push(`㉮는 매분 ${f(x.multipliers[0])}배, ㉯는 매분 ${f(x.multipliers[1])}배가 됩니다.`, `${level===2?2:1}분 뒤 마릿수는 각각 ${f(x.future[0])}마리, ${f(x.future[1])}마리이므로 비는 ${r(model.responses[0].value)}입니다.`);
  }
  const formatResponse=a=>a.type==="ratio"?r(a.value):a.type==="index"?icons[a.value-1]:`${Array.isArray(a.value)?f(a.value):a.value}${({cm:" cm",km:" km",ml:" mL",people:"명",won:"원",percent:"%",L:" L"})[a.type]||""}`;
  const answerText=k==="exploration"?`(1) ${model.responses.filter(a=>a.id.startsWith("blank-")).map((a,i)=>`${icons[i]} ${f(a.value)}`).join(", ")}${level!==0?`; (2) ${f(x.depth)} cm`:""}${level===2?`; (3) ${icons[model.responses.at(-1).value-1]}`:""}`:model.responses.map((a,i)=>`${model.responses.length>1?`(${i+1}) `:""}${formatResponse(a)}`).join("; ");
  const summaries={exploration:"비례식의 안쪽 두 수의 곱과 바깥쪽 두 수의 곱이 같음을 이용합니다.","example-1":"앞 비례식에서 구한 수를 뒤 비례식에 넣습니다.","example-2":"한 걸음의 길이와 걸음 수를 함께 비교합니다.","example-3":"같은 양을 마셨으므로 각 병에서 줄어든 비율을 비교합니다.","example-4":"전체 평균보다 낮은 만큼과 높은 만큼의 총합은 같습니다.","mission-1":"두 비례식의 빈칸에는 같은 수를 넣습니다.","mission-2":"할인한 뒤의 가격에서 정가를 거꾸로 구합니다.","mission-4":"남은 돈을 처음 돈의 비율로 나누어 비교합니다.","mission-5":"들어오는 양에서 새는 양을 빼서 계산합니다.","mission-6":"두 세균이 각각 늘어나는 비율을 따로 적용합니다."};
  return freeze({...model,model,promptParts:parts,solutionSteps:steps,solutionSummary:summaries[k]||"",answerText,answerVisualRequired:true,learner_stage:"초등 6학년 2학기 · 황소 심화 · 비례식과 비례배분",sourceWholeResponseCount:level===1&&k==="exploration"?5:undefined,
   difficultyDesign:{mode:["easy","source","hard"][level],structuralChange:changes[k][level],sourceReferenceLevel:1,sourceGivensMatch:variant===0&&level===1,sourceTaskMatches:level===1,adoptionStatus:"pending",empiricallyCalibrated:false},studentGiven:{promptParts:parts,parameters:visible,figureKinds:model.figures.map(v=>v.kind),sourceResponseIds:model.responses.map(v=>v.id)}});
 }
 return freeze({generate,sourceItemIds:models.sourceItemIds,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";if(typeof module==="object"&&module.exports)module.exports=factory(require("./source-6-2-ratio-e2-contracts.js"),require("./source-6-2-ratio-e1-models.js"));else root.HSE_SOURCE_GRADE6_RATIO_E2_PRESENTATION=factory(root.HSE_SOURCE_GRADE6_RATIO_E2_CONTRACTS,root.HSE_SOURCE_GRADE6_RATIO_E1_MODELS);})(typeof window!=="undefined"?window:globalThis,function(contracts,math){
 "use strict";
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]),num=n=>Number(n.toFixed(8));
 function centroid(poly){let area=0,x=0,y=0;poly.forEach(([a,b],i)=>{const[c,d]=poly[(i+1)%poly.length],cross=a*d-c*b;area+=cross;x+=(a+c)*cross;y+=(b+d)*cross;});return[x/(3*area),y/(3*area)];}
 function figure(q,role){
  if(!q.model.figures.length)return "";const g=q.model.figures[0],scale=Math.min(360/g.height,420/g.base),left=(600-scale*g.base)/2,bottom=390,point=p=>[num(left+p[0]*scale),num(bottom-p[1]*scale)],points=poly=>poly.map(p=>point(p).join(",")).join(" "),a=point([(g.base-1)*.4,g.height*.32]),b=point([g.base-.15,.82]),label=(p,text,owner)=>`<text x="${p[0]}" y="${p[1]}" text-anchor="middle" dominant-baseline="central" data-label-for="${owner}">${text}</text>`;
  let body=`<polygon data-layout-role="source-triangle" data-model-points="${points(g.triangle)}" points="${points(g.triangle)}" fill="#f1f1f1"/><polygon data-layout-role="source-square" data-model-points="${points(g.square)}" points="${points(g.square)}" fill="#fff"/><polygon data-layout-role="source-overlap" data-model-points="${points(g.overlap)}" points="${points(g.overlap)}" fill="#c8c8c8"/>${label(a,"㉮","source-triangle")}${label(b,"㉯","source-square")}`;
  if(role==="teacher")body+=label(point(centroid(g.overlap)),escape(`${math.fmt(q.facts.percent)}%`),"source-overlap");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420" class="ratio-e2-figure" role="img" aria-label="${role==="teacher"?"겹친 넓이의 정답 그림":"직각삼각형과 정사각형이 겹친 그림"}" data-ratio-e2-figure="overlap" data-role="${role}">${body}</svg>`;
 }
 const context=(q,role,body)=>`<div class="ratio-e2-${role}" data-ratio-e2-owner="${role}" data-source-item-id="${q.sourceItemId}" data-variant="${q.variant}" data-level="${q.level}">${body}</div>`;
 const mark=s=>escape(s).replace(/■/g,'<span class="ratio-e2-blacksq">■</span>');
 function problemHtml(q){
  const parts=q.promptParts,line=p=>`<p${/^[①②③④] /.test(p)?' class="ratio-e2-equation"':""}>${mark(p)}</p>`;let body;
  if(q.kind==="exploration"){const first=parts.findIndex(p=>/^[①②③④] /.test(p)),last=parts.findLastIndex(p=>/^[①②③④] /.test(p));body=parts.slice(0,first).map(line).join("")+`<div class="ratio-e2-equation-grid">${parts.slice(first,last+1).map(line).join("")}</div>`+parts.slice(last+1).map(line).join("");}
  else if(q.kind==="example-1"){body=line(parts[0])+`<div class="ratio-e2-equation-box">${parts.slice(1,3).map(line).join("")}</div>`+parts.slice(3).map(line).join("");}
  else body=parts.map(line).join("");
  return context(q,"problem",body+figure(q,"problem"));}
 function answerHtml(q){return context(q,"teacher",q.figures.length?figure(q,"teacher"):q.solutionSteps.map(p=>`<p>${escape(p)}</p>`).join(""));}
 function render(id,variant,level){const q=contracts.generate(id,variant,level);return Object.freeze({...q,prompt:problemHtml(q),answerVisual:answerHtml(q),answer:q.answerText,solution:q.figures.length?q.solutionSteps.join(" "):q.solutionSummary,answerKeyVisual:q.figures.length>0});}
 return Object.freeze({render,problemHtml,answerHtml,figure,sourceItemIds:contracts.sourceItemIds,registrationOnly:true,learnerReleaseVerified:false});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(()=>{
 "use strict";
 const api=window.HSE_GENERATORS,contracts=window.HSE_SOURCE_GRADE6_RATIO_E2_CONTRACTS,presentation=window.HSE_SOURCE_GRADE6_RATIO_E2_PRESENTATION;
 if(!api||!contracts||!presentation||typeof api.generatorKey!=="function"||typeof api.generate!=="function"||!Array.isArray(api.names))throw Error("Ratio E2 dependencies must load first");
 const suffixes=["Compound","SharedSymbols","StrideSteps","EqualDrink","WeightedMean","SharedBlank","SalePrices","OverlappingAreas","SpentMoney","LeakingBath","GrowingCounts"],keys=Object.freeze(Object.fromEntries(contracts.sourceItemIds.map((id,i)=>[id,`sourceGrade6SecondRatioE2${suffixes[i]}`]))),previousKey=api.generatorKey,previousGenerate=api.generate;
 const owns=t=>Boolean(keys[t?.sourceItemId]||Object.values(keys).includes(t?.generatorKey)),matches=t=>t&&typeof t==="object"&&!Array.isArray(t)&&Object.hasOwn(t,"sourceItemId")&&Object.hasOwn(t,"generatorKey")&&Boolean(keys[t.sourceItemId])&&keys[t.sourceItemId]===t.generatorKey;
 api.generatorKey=function(t){return matches(t)?t.reviewLocked?"":keys[t.sourceItemId]:owns(t)?"":previousKey.apply(this,arguments);};
 api.generate=function(t,rank,offset,seed,variant){
  if(!matches(t))return owns(t)?null:previousGenerate.apply(this,arguments);if(t.reviewLocked)return null;if(offset===undefined)offset=0;if(variant===undefined)variant=0;
  if(rank!==undefined&&!Number.isFinite(rank)||![-1,0,1].includes(offset)||!Number.isSafeInteger(variant)||variant<0)throw RangeError("Invalid finite E2 request");
  const id=t.sourceItemId,pool=variant%3,level=offset+1,expected=contracts.generate(id,pool,level);let q;
  try{q=presentation.render(id,pool,level);if(!q||q.prompt!==presentation.problemHtml(expected)||q.answerVisual!==presentation.answerHtml(expected)||q.answer!==expected.answerText)return null;}catch{return null;}
  if(q.sourceItemId!==id||q.variant!==pool||q.level!==level||q.answerKeyVisual!==(expected.figures.length>0)||q.requestedAnswerUnique!==true||q.answerVisualRequired!==true||q.originalSourceReleaseStatus!=="locked"||["sourceExact","officialAnswerVerified","publisherAnswerVerified","handwrittenAnswerVerified","humanApproved","learnerReleaseVerified","empiricallyCalibrated"].some(flag=>q[flag]!==false)||Object.keys(expected).some(field=>JSON.stringify(q[field])!==JSON.stringify(expected[field]))||typeof q.solution!=="string"||!q.solution.trim()||/<table\b|data-answer=|math-inline-expression|ratio-e2-teacher/.test(q.prompt))return null;
  return {...q,generator:keys[id],levelRank:rank,difficultyLevel:level,difficultyRank:level,difficultyOffset:offset,sourceDifficultyRank:1,generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,verifiedPoolIndex:pool,verifiedVariantId:`${id}:v${pool}`,answerPageLayout:"two-column",variantProvenance:pool===0&&level===1?"source-structure-matched":"source-structure-variant",registrationOnly:true};
 };
 Object.values(keys).forEach(key=>{if(!api.names.includes(key))api.names.push(key);});window.HSE_SOURCE_GRADE6_RATIO_E2_QUESTIONS=Object.freeze({keys,registrationOnly:true,learnerReleaseVerified:false});
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root) {
  "use strict";
  const IDS = ["6-2-u2-e6-exploration-1", "6-2-u2-e6-example-3"];
  const KEYS = ["sourceGrade6DecimalE6Stairs", "sourceGrade6DecimalE6Pond"];
  const pools = [
    [{ initial: 180, rate: 80, steps: [20, 35, 20] }, { initial: 192, rate: 75, steps: [16, 24, 18] }, { initial: 250, rate: 60, steps: [15, 25, 15] }],
    [{ length: 300, a: 60, b: 75 }, { length: 240, a: 50, b: 80 }, { length: 360, a: 40, b: 65 }]
  ];
  const fmt = n => String(Math.round(n * 1000000) / 1000000);
  const coord = n => Number(n.toFixed(4));
  const line = (x1, y1, x2, y2, owner, dashed = false) => `<line x1="${coord(x1)}" y1="${coord(y1)}" x2="${coord(x2)}" y2="${coord(y2)}" data-owner-id="${owner}"${dashed ? ' class="e6-guide"' : ""}/>`;
  const text = (x, y, content, owner) => `<text x="${coord(x)}" y="${coord(y)}" data-label-for="${owner}">${content}</text>`;
  // 2026-11-30 원본처럼 길이는 막대·높이 옆으로 부푼 점선 호로 표시한다(양 끝 꺾쇠 괄호 아님).
  const dimension = (x, y1, y2, owner) => `<path d="M${coord(x)},${coord(y1)} Q${coord(x + Math.min(24, Math.abs(y2 - y1) * 0.35))},${coord((y1 + y2) / 2)} ${coord(x)},${coord(y2)}" data-owner-id="${owner}" style="fill:none;stroke:#222;stroke-width:1.2;stroke-dasharray:4 3"/>`;
  const board = rows => `<div class="source61-math-board e6-solution-board">${rows.map(([label, expression]) => `<div class="source61-math-row"><span>${label}</span><b>${expression}</b></div>`).join("")}</div>`;

  function stairFacts(d) {
    const rate = d.rate / 100;
    const bounce1 = d.initial * rate;
    const bounce2 = (bounce1 + d.steps[0]) * rate;
    const bounce3 = (bounce2 + d.steps[1]) * rate;
    return { bounce1, bounce2, bounce3, final: bounce3 + d.steps[2] };
  }
  function stairModel(d) {
    const f = stairFacts(d), [s1, s2, s3] = d.steps;
    const floors = [s1 + s2 + s3, s2 + s3, s3, 0];
    const scale = 258 / (floors[0] + d.initial), y = z => 331 - z * scale;
    const impacts = [160, 270, 390, 527].map((x, i) => ({ x, z: floors[i], y: y(floors[i]) }));
    const arcs = [f.bounce1, f.bounce2, f.bounce3].map((h, i) => {
      const start = impacts[i], end = impacts[i + 1], drop = start.z - end.z;
      const apexX = start.x + (end.x - start.x) * Math.sqrt(h) / (Math.sqrt(h) + Math.sqrt(h + drop));
      const controlZ = (start.z + end.z + (Math.sqrt(h) + Math.sqrt(h + drop)) ** 2) / 2;
      return { start, end, apex: { x: apexX, z: start.z + h, y: y(start.z + h) }, control: { x: (start.x + end.x) / 2, y: y(controlZ) } };
    });
    return { floors, impacts, arcs, scale, y, release: { x: 120, z: floors[0] + d.initial, y: y(floors[0] + d.initial) } };
  }
  function stairSvg(d, level, solved, pool) {
    const f = stairFacts(d), m = stairModel(d);
    const p = m.release, end = m.impacts[0];
    const path = `M${p.x},${coord(p.y)} Q${(p.x + end.x) / 2},${coord(p.y)} ${end.x},${coord(end.y)}`;
    const arcPaths = m.arcs.map((a, i) => `<path data-owner-id="bounce-${i + 1}" d="M${a.start.x},${coord(a.start.y)} Q${coord(a.control.x)},${coord(a.control.y)} ${a.end.x},${coord(a.end.y)}"/>`).join("");
    const stair = `M60,${coord(m.y(m.floors[0]))} H245 V${coord(m.y(m.floors[1]))} H365 V${coord(m.y(m.floors[2]))} H420 V331 H590`;
    const stepLabels = d.steps.map((s, i) => {
      const edgeX = [245, 365, 420][i], labelX = [230, 355, 460][i];
      const edgeY = m.y((m.floors[i] + m.floors[i + 1]) / 2);
      return `<path class="e6-guide" data-owner-id="step-${i + 1}" d="M${edgeX},${coord(edgeY)} L${labelX},351 V357"/>${text(labelX, 381, `${s}cm`, `step-${i + 1}`)}`;
    }).join("");
    const initial = solved || level === 0 ? fmt(d.initial) : "□";
    const third = solved || level !== 0 ? fmt(f.final) : "□";
    const peak = m.arcs[2].apex;
    return `<svg class="geometry-diagram e6-geometry" viewBox="0 0 640 405" role="img" aria-label="세 계단 위에서 세 번 튀는 공의 높이" data-source-item="${IDS[0]}" data-phase="${solved ? "answer" : "problem"}" data-model="stair-bounce" data-pool="${pool}" data-height-datum="lowest-floor">
      <path data-owner-id="stairs" d="${stair}"/><path data-owner-id="initial-drop" d="${path}"/>${arcPaths}
      <circle cx="${p.x}" cy="${coord(p.y)}" r="5" fill="#fff"/>
      ${line(p.x, p.y, p.x, end.y, "initial-height", true)}<path class="e6-right-angle" data-owner-id="initial-right-angle" d="M${p.x},${coord(end.y - 8)} H${p.x + 8} V${coord(end.y)}"/>${text(70, (p.y + end.y) / 2, `${initial}cm`, "initial-height")}
      ${line(peak.x, peak.y, peak.x, 331, "third-height", true)}${text(peak.x - 40, peak.y - 14, `${third}cm`, "third-height")}
      ${[245, 365, 420].map((edgeX, i) => { const yy = i === 2 ? 331 : m.y(m.floors[i + 1]); return `<path class="e6-right-angle" data-owner-id="step-right-angle-${i + 1}" d="M${edgeX},${coord(yy - 8)} H${edgeX + 8} V${coord(yy)}"/>`; }).join("")}${stepLabels}
    </svg>`;
  }
  function pondFacts(d) {
    return { depthA: d.length * d.a / 100, depthB: d.length * d.b / 100, gap: d.length * (d.b - d.a) / 100 };
  }
  function pondModel(d) {
    const f = pondFacts(d), scale = 235 / d.length;
    const waterY = 100 + (100 - d.a) / 100 * 235;
    const rods = [d.a, d.b].map((fraction, i) => ({ x: 205 + i * 195, top: waterY - d.length * (100 - fraction) / 100 * scale, bottom: waterY + d.length * fraction / 100 * scale }));
    return { scale, waterY, rods, slope: (rods[1].bottom - rods[0].bottom) / 195, f };
  }
  function pondSvg(d, level, solved, pool) {
    const m = pondModel(d), [a, b] = m.rods;
    const bottomAt = x => a.bottom + (x - a.x) * m.slope;
    const bed = `M135,${coord(bottomAt(135))} L490,${coord(bottomAt(490))}`;
    const rods = m.rods.map((r, i) => `<rect x="${r.x - 5}" y="${coord(r.top)}" width="10" height="235" data-owner-id="rod-${i ? "B" : "A"}"/>${text(r.x, r.top - 22, i ? "B" : "A", `rod-${i ? "B" : "A"}`)}`).join("");
    const ratios = m.rods.map((r, i) => dimension(r.x + 38, m.waterY, r.bottom, `submerged-${i ? "B" : "A"}`) + text(r.x + 76, (m.waterY + r.bottom) / 2, fmt((i ? d.b : d.a) / 100), `submerged-${i ? "B" : "A"}`)).join("");
    const known = level === 0 ? dimension(120, a.top, a.bottom, "whole-rod") + text(71, (a.top + a.bottom) / 2, `${d.length}cm`, "whole-rod")
      : line(a.x - 7, a.top, 163, a.top, "tip-gap", true) + line(b.x - 7, b.top, 163, b.top, "tip-gap", true) + dimension(163, a.top, b.top, "tip-gap") + text(115, (a.top + b.top) / 2, `${fmt(m.f.gap)}cm`, "tip-gap");
    const results = solved ? text(217, 480, `A 깊이 ${fmt(m.f.depthA)}cm`, "answer-A") + (level === 2 ? text(435, 480, `B 깊이 ${fmt(m.f.depthB)}cm`, "answer-B") : "") : "";
    return `<svg class="geometry-diagram e6-geometry" viewBox="0 0 600 510" role="img" aria-label="같은 길이의 두 막대로 잰 A와 B 지점의 연못 깊이" data-source-item="${IDS[1]}" data-phase="${solved ? "answer" : "problem"}" data-model="equal-pond-rods" data-pool="${pool}" data-height-datum="water-surface">
      ${line(135, m.waterY, 510, m.waterY, "water-surface")}<path data-owner-id="pond-bed" d="${bed}"/>
      ${rods}${ratios}${known}${results}
    </svg>`;
  }
  function generate(index, level, variant) {
    if (!Number.isInteger(variant) || ![0, 1, 2].includes(level)) throw new Error("고정 변형 번호와 난이도를 확인하세요.");
    const pool = ((variant % 3) + 3) % 3, d = pools[index][pool];
    const sourceItemId = IDS[index], generator = KEYS[index];
    let prompt, answer, solution, diagram, rows;
    if (index === 0) {
      const f = stairFacts(d), rate = fmt(d.rate / 100);
      prompt = `떨어진 높이의 ${rate}배만큼 튀어 오르는 공이 있습니다. `;
      if (level === 0) prompt += `그림과 같이 공을 ${d.initial}cm 높이에서 떨어뜨렸습니다. 세 번째로 튀어 오른 공의 바닥으로부터의 높이는 몇 cm인지 구하세요.`;
      else prompt += `그림과 같이 계단 위에서 공을 떨어뜨렸더니 세 번째로 튀어 오른 공의 높이가 바닥으로부터 ${fmt(f.final)}cm였습니다. ` + (level === 2 ? "□ 안에 알맞은 수와 맨 아래 바닥에서 처음 공까지의 높이를 각각 구하세요." : "□ 안에 알맞은 수를 구하세요.");
      const releaseHeight = d.initial + d.steps.reduce((sum, step) => sum + step, 0);
      answer = level === 0 ? `${fmt(f.final)}cm` : level === 2 ? `처음 ${d.initial}cm, 바닥에서 처음 공까지 ${releaseHeight}cm` : `${d.initial}cm`;
      rows = level === 0 ? [
        ["첫 번째", `${d.initial}×${rate}=${fmt(f.bounce1)}cm`],
        ["두 번째", `(${fmt(f.bounce1)}+${d.steps[0]})×${rate}=${fmt(f.bounce2)}cm`],
        ["세 번째", `(${fmt(f.bounce2)}+${d.steps[1]})×${rate}+${d.steps[2]}=${fmt(f.final)}cm`]
      ] : [
        ["세 번째", `${fmt(f.final)}-${d.steps[2]}=${fmt(f.bounce3)}cm`],
        ["두 번째", `${fmt(f.bounce3)}÷${rate}-${d.steps[1]}=${fmt(f.bounce2)}cm`],
        ["첫 번째", `${fmt(f.bounce2)}÷${rate}-${d.steps[0]}=${fmt(f.bounce1)}cm`],
        ["처음 높이", `${fmt(f.bounce1)}÷${rate}=${d.initial}cm`]
      ];
      if (level === 2) rows.push(["바닥에서 처음", `${d.initial}+${d.steps.join("+")}=${releaseHeight}cm`]);
      solution = level === 0 ? "튀어 오른 높이에 다음 계단까지의 높이 차를 더한 뒤 다시 튀는 비율을 곱합니다. 마지막에는 바닥까지의 높이 차를 더합니다." : "바닥까지의 높이 차를 빼고, 튀는 비율로 나누어 거꾸로 처음 높이를 구합니다. 각 높이는 그때 공이 닿았던 계단을 기준으로 합니다.";
      if (level === 2) solution += " 맨 아래 바닥에서 처음 공까지의 높이는 처음 떨어뜨린 높이에 세 계단의 높이 차를 모두 더합니다.";
      diagram = (solved) => stairSvg(d, level, solved, pool);
    } else {
      const f = pondFacts(d), a = fmt(d.a / 100), b = fmt(d.b / 100);
      prompt = level === 0 ? `길이가 ${d.length}cm로 같은 막대 2개로 연못의 깊이를 쟀습니다. ` : "길이가 같은 막대 2개로 A, B 두 지점의 연못 깊이를 쟀습니다. ";
      prompt += `A 지점에서는 막대의 ${a}만큼, B 지점에서는 ${b}만큼 물에 잠겼습니다. `;
      if (level !== 0) prompt += `수면 위로 나온 막대 길이의 차는 ${fmt(f.gap)}cm입니다. `;
      prompt += level === 2 ? "A, B 두 지점의 깊이의 평균을 구하세요." : "A 지점에서 연못의 깊이를 구하세요.";
      answer = `${fmt(level === 2 ? (f.depthA + f.depthB) / 2 : f.depthA)}cm`;
      rows = level === 0 ? [] : [["잠긴 비율의 차", `${b}-${a}=${fmt((d.b - d.a) / 100)}`], ["막대 길이", `${fmt(f.gap)}÷${fmt((d.b - d.a) / 100)}=${d.length}cm`]];
      rows.push(["A 깊이", `${d.length}×${a}=${fmt(f.depthA)}cm`]);
      if (level === 2) rows.push(["B 깊이", `${d.length}×${b}=${fmt(f.depthB)}cm`], ["평균", `(${fmt(f.depthA)}+${fmt(f.depthB)})÷2=${fmt((f.depthA + f.depthB) / 2)}cm`]);
      solution = level === 0 ? "막대 전체 길이에 물에 잠긴 비율을 곱하면 A 지점의 깊이가 됩니다." : "막대 길이가 같으므로 수면 위 길이의 차와 물에 잠긴 길이의 차가 같습니다. 비율의 차로 막대 길이를 구한 뒤 각 깊이를 구합니다.";
      diagram = (solved) => pondSvg(d, level, solved, pool);
    }
    return { prompt: prompt + diagram(false), answer, solution, answerVisual: `<div class="verified-answer-diagram" data-answer-source="${sourceItemId}">${diagram(true)}${board(rows)}</div>`, sourceItemId, generator, generationMode: "fixed-verified-pool", verifiedPoolIndex: pool, verifiedVariantCount: 3, variantProvenance: pool === 0 && level === 1 ? "source-values" : "source-structure-variant", difficultyDesign: ["forward-or-given-whole", "source", "extra-derived-target"][level] };
  }
  const api = root.HSE_GENERATORS;
  if (api) {
    const originalKey = api.generatorKey, originalGenerate = api.generate;
    api.generatorKey = type => {
      const i = IDS.indexOf(type?.sourceItemId);
      return i < 0 ? originalKey(type) : type.reviewLocked ? "" : KEYS[i];
    };
    api.generate = (type, rank, offset, seed, variant = 0) => {
      const i = IDS.indexOf(type?.sourceItemId);
      if (i < 0) return originalGenerate(type, rank, offset, seed, variant);
      if (type.reviewLocked) throw new Error(`${type.sourceItemId}: 검수 대기`);
      return generate(i, Math.max(0, Math.min(2, 1 + Number(offset || 0))), variant);
    };
    for (const key of KEYS) if (!api.names.includes(key)) api.names.push(key);
  }
  if (typeof module !== "undefined") module.exports = { IDS, KEYS, pools, stairFacts, stairModel, pondFacts, pondModel, generate };
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("6-1 부피 활용 생성기를 불러오지 못했습니다.");

  const ids = [
    "6-1-u6-e4-exploration-1", "6-1-u6-e4-exploration-2", "6-1-u6-e4-exploration-3",
    "6-1-u6-e4-example-1", "6-1-u6-e4-example-2", "6-1-u6-e4-example-3", "6-1-u6-e4-example-4",
    "6-1-u6-e4-mission-1", "6-1-u6-e4-mission-2", "6-1-u6-e4-mission-3",
    "6-1-u6-e4-mission-4", "6-1-u6-e4-mission-5", "6-1-u6-e4-mission-6"
  ];
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const fractionMarkup = (n, d) => {
    const divisor = gcd(n, d);
    const numerator = n / divisor;
    const denominator = d / divisor;
    if (denominator === 1) return String(numerator);
    return `<span class="math-fraction" role="img" aria-label="${denominator}분의 ${numerator}"><span>${numerator}</span><span>${denominator}</span></span>`;
  };
  const mixedFractionText = (n, d) => {
    const divisor = gcd(n, d);
    const numerator = n / divisor;
    const denominator = d / divisor;
    const whole = Math.floor(numerator / denominator);
    const remainder = numerator % denominator;
    if (!remainder) return String(whole);
    return whole ? `${whole} ${remainder}/${denominator}` : `${remainder}/${denominator}`;
  };
  const mixedFractionMarkup = (n, d) => {
    const divisor = gcd(n, d);
    const numerator = n / divisor;
    const denominator = d / divisor;
    const whole = Math.floor(numerator / denominator);
    const remainder = numerator % denominator;
    if (!remainder) return String(whole);
    if (!whole) return fractionMarkup(remainder, denominator);
    return `<span class="math-mixed-number" role="img" aria-label="${whole}와 ${denominator}분의 ${remainder}"><span>${whole}</span>${fractionMarkup(remainder, denominator)}</span>`;
  };
  const esc = value => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const num = value => Number(value).toLocaleString("ko-KR");
  const units = Object.freeze({ area: "cm²", volume: "cm³", cubicMeter: "m³" });
  const svgMeasurementAria = (value, unitName = "cm") => {
    const match = String(value).match(/^(?:(\d+)\s+)?(\d+)\/(\d+)$/);
    if (!match) return `${value}${unitName}`;
    const [, whole = "", numerator, denominator] = match;
    return whole ? `${whole}와 ${denominator}분의 ${numerator}${unitName}` : `${denominator}분의 ${numerator}${unitName}`;
  };
  const svgMeasurementLabel = ({ x, y, value, unitName = "cm", className = "" }) => {
    const match = String(value).match(/^(?:(\d+)\s+)?(\d+)\/(\d+)$/);
    if (!match) return label(x, y, `${value}${unitName}`, className || "source61-volume-e4-label");
    const [, whole = "", numerator, denominator] = match;
    const wholeWidth = whole ? whole.length * 8 + 5 : 0;
    const fractionWidth = Math.max(numerator.length, denominator.length) * 8 + 7;
    const unitWidth = unitName.length * 8;
    const start = x - (wholeWidth + fractionWidth + unitWidth) / 2;
    const fractionCenter = start + wholeWidth + fractionWidth / 2;
    const unitStart = start + wholeWidth + fractionWidth + 32;
    return `<g class="svg-measurement ${className}" aria-hidden="true" data-measurement-aria="${esc(svgMeasurementAria(value, unitName))}">${whole ? `<text class="svg-measure-text" x="${start.toFixed(1)}" y="${y}">${whole}</text>` : ""}<text class="svg-measure-fraction" x="${fractionCenter.toFixed(1)}" y="${y - 7}">${numerator}</text><line class="fraction-bar" x1="${(fractionCenter - fractionWidth / 2 + 1).toFixed(1)}" y1="${y}" x2="${(fractionCenter + fractionWidth / 2 - 1).toFixed(1)}" y2="${y}"/><text class="svg-measure-fraction" x="${fractionCenter.toFixed(1)}" y="${y + 8}">${denominator}</text><text class="svg-measure-text" x="${unitStart.toFixed(1)}" y="${y}">${unitName}</text></g>`;
  };
  const result = (prompt, answer, solution, options = {}) => ({
    prompt,
    answer: String(answer),
    solution,
    answerVisual: options.answerVisual,
    generationMode: "fixed-verified-pool",
    verifiedPoolIndex: options.poolIndex,
    verifiedVariantCount: 3,
    sourceItemId: options.sourceItemId
  });

  const pools = {
    tilt: [
      { depth: 8, width: 20, height: 26, segment: 6, restored: 16, sealedNumerator: 160, sealedDenominator: 13 },
      { depth: 10, width: 18, height: 30, segment: 12, restored: 21, sealedNumerator: 63, sealedDenominator: 5 },
      { depth: 12, width: 24, height: 34, segment: 10, restored: 22, sealedNumerator: 264, sealedDenominator: 17 }
    ],
    overflow: [
      { width: 20, depth: 40, height: 50, water: 45, overflow: 2500, answer: 6500 },
      { width: 24, depth: 30, height: 48, water: 44, overflow: 2400, answer: 5280 },
      { width: 25, depth: 32, height: 45, water: 40, overflow: 3200, answer: 7200 }
    ],
    equal: [
      { heights: [16, 6, 8], answerNumerator: 144, answerDenominator: 17 },
      { heights: [12, 8, 6], answer: 8 },
      { heights: [15, 10, 6], answer: 9 }
    ],
    rod: [
      { width: 40, depth: 20, height: 40, water: 15, rod: 8, numerator: 375, denominator: 23 },
      { width: 36, depth: 24, height: 30, water: 12, rod: 6, numerator: 288, denominator: 23 },
      { width: 30, depth: 25, height: 25, water: 10, rod: 5, numerator: 300, denominator: 29 }
    ],
    flow: [
      { a: 1600, aSides: [40, 40], b: 400, bSides: [20, 20], initial: 30, inflow: 3000, transfer: 1400, time: 12, final: 42 },
      { a: 2000, aSides: [50, 40], b: 400, bSides: [20, 20], initial: 28, inflow: 4000, transfer: 1600, time: 10, final: 40 },
      { a: 1200, aSides: [40, 30], b: 300, bSides: [20, 15], initial: 24, inflow: 2400, transfer: 1200, time: 8, final: 32 }
    ],
    units: [
      { expression: "2m³ - 56440cm³ + 7dL - 80L", converted: "2,000,000-56,440+700-80,000", answer: 1864260 },
      { expression: "3m³ - 145850cm³ + 3dL - 51L", converted: "3,000,000-145,850+300-51,000", answer: 2803450 },
      { expression: "1m³ - 95000cm³ + 9dL - 4L", converted: "1,000,000-95,000+900-4,000", answer: 901900 }
    ],
    thick: [
      { width: 38, depth: 18, height: 24, thickness: 4, answer: 6000 },
      { width: 34, depth: 23, height: 22, thickness: 2, answer: 11400 },
      { width: 44, depth: 28, height: 23, thickness: 3, answer: 16720 }
    ],
    spill: [
      { height: 45, width: 20, depth: 30, ratioNumerator: 4, ratioDenominator: 5, answer: 600 },
      { height: 30, width: 24, depth: 18, ratioNumerator: 4, ratioDenominator: 5, answer: 2592 },
      { height: 30, width: 20, depth: 16, ratioNumerator: 4, ratioDenominator: 5, answer: 1280 }
    ],
    stone: [
      { width: 16, depth: 16, height: 16, water: 10, stone: 1280, answer: 15 },
      { width: 18, depth: 18, height: 18, water: 8, stone: 1296, answer: 12 },
      { width: 20, depth: 20, height: 20, water: 9, stone: 1200, answer: 12 }
    ],
    displacement: [
      { width: 16, depth: 15, water: 12, rodWidth: 8, rodDepth: 6, answer: 15 },
      { width: 18, depth: 16, water: 11, rodWidth: 6, rodDepth: 4, answer: 12 },
      { width: 24, depth: 18, water: 9, rodWidth: 9, rodDepth: 12, answer: 12 }
    ],
    partition: [
      { volume: 6750, left: 15, right: 25, shownHeight: 9, answerNumerator: 45, answerDenominator: 4 },
      { volume: 7500, left: 15, right: 25, shownHeight: 12, answer: 15 },
      { volume: 7000, left: 12, right: 28, shownHeight: 10, answer: 14 }
    ]
  };

  const svgResult = answer => {
    const match = String(answer).match(/^(\d+\s+\d+\/\d+|\d+\/\d+)(.*)$/);
    if (!match) return `<text class="source61-volume-e4-result" x="320" y="304" text-anchor="middle">답: ${esc(answer)}</text>`;
    return `<text class="source61-volume-e4-result" x="278" y="304" text-anchor="end">답:</text>${svgMeasurementLabel({ x: 345, y: 302, value: match[1], unitName: match[2], className: "source61-volume-e4-result-measure" })}`;
  };
  const wrapper = (kind, content, values, solved, answer, label, required = []) => `<svg class="geometry-diagram source61-volume-e4-diagram" viewBox="0 0 640 320" role="img" aria-label="${esc(label)}" data-source61-volume-e4-kind="${kind}" data-source61-volume-e4-values="${esc(values.join(","))}" data-required-elements="${esc(required.join(","))}" data-phase="${solved ? "answer" : "problem"}" data-model-key="${kind}">${content}${solved ? svgResult(answer) : ""}</svg>`;
  const label = (x, y, text, className = "source61-volume-e4-label", anchor = "middle") => `<text class="${className}" x="${x}" y="${y}" text-anchor="${anchor}">${esc(text)}</text>`;
  const point = (x, y) => ({ x, y });
  const pointList = values => values.map(value => `${value.x},${value.y}`).join(" ");
  const polygon = (values, className, role) => `<polygon class="${className}" points="${pointList(values)}" data-visual-element="${role}"/>`;
  const segment = (from, to, className, role) => `<line class="${className}" x1="${from.x}" y1="${from.y}" x2="${to.x}" y2="${to.y}" data-visual-element="${role}"/>`;
  const box = (x, y, width, height, className = "source61-volume-e4-box", role = "front-face") => `<rect class="${className}" x="${x}" y="${y}" width="${width}" height="${height}" data-visual-element="${role}"/>`;
  const isoModel = ({ x, y, width, height, depthX, depthY }) => ({
    frontTopLeft: point(x, y + depthY), frontTopRight: point(x + width, y + depthY),
    frontBottomLeft: point(x, y + depthY + height), frontBottomRight: point(x + width, y + depthY + height),
    backTopLeft: point(x + depthX, y), backTopRight: point(x + width + depthX, y),
    backBottomLeft: point(x + depthX, y + height), backBottomRight: point(x + width + depthX, y + height)
  });
  const isoTank = (geometry, waterRatio, solved, roles = {}) => {
    const m = isoModel(geometry);
    const frontWaterY = m.frontBottomLeft.y - geometry.height * waterRatio;
    const backWaterY = m.backBottomLeft.y - geometry.height * waterRatio;
    const frontWaterLeft = point(m.frontBottomLeft.x, frontWaterY);
    const frontWaterRight = point(m.frontBottomRight.x, frontWaterY);
    const backWaterLeft = point(m.backBottomLeft.x, backWaterY);
    const backWaterRight = point(m.backBottomRight.x, backWaterY);
    const waterClass = `source61-volume-e4-water${solved ? " is-solved" : ""}`;
    const faces = [
      polygon([m.frontTopLeft, m.frontTopRight, m.frontBottomRight, m.frontBottomLeft], "source61-volume-e4-glass-face", roles.front || "front-face"),
      polygon([m.frontTopRight, m.backTopRight, m.backBottomRight, m.frontBottomRight], "source61-volume-e4-glass-face", roles.side || "side-face"),
      polygon([m.frontTopLeft, m.backTopLeft, m.backTopRight, m.frontTopRight], "source61-volume-e4-open-top", roles.top || "top-face"),
      segment(m.frontTopLeft, m.backTopLeft, "source61-volume-e4-depth-edge", roles.depth || "depth-edge"),
      segment(m.backTopLeft, m.backBottomLeft, "source61-volume-e4-hidden-edge", "hidden-depth-edge")
    ].join("");
    const water = waterRatio > 0 ? [
      polygon([frontWaterLeft, frontWaterRight, m.frontBottomRight, m.frontBottomLeft], waterClass, "water-front"),
      polygon([frontWaterRight, backWaterRight, m.backBottomRight, m.frontBottomRight], waterClass, "water-side"),
      polygon([frontWaterLeft, backWaterLeft, backWaterRight, frontWaterRight], waterClass, roles.water || "water-surface")
    ].join("") : "";
    const edges = [
      segment(m.frontTopLeft, m.frontTopRight, "source61-volume-e4-edge", "front-top-edge"),
      segment(m.frontTopRight, m.frontBottomRight, "source61-volume-e4-edge", "front-right-edge"),
      segment(m.frontBottomRight, m.frontBottomLeft, "source61-volume-e4-edge", "front-bottom-edge"),
      segment(m.frontBottomLeft, m.frontTopLeft, "source61-volume-e4-edge", "front-left-edge"),
      segment(m.backTopLeft, m.backTopRight, "source61-volume-e4-edge", "back-top-edge"),
      segment(m.backTopRight, m.backBottomRight, "source61-volume-e4-edge", "back-right-edge"),
      segment(m.backTopRight, m.frontTopRight, "source61-volume-e4-edge", "top-depth-edge"),
      segment(m.backBottomRight, m.frontBottomRight, "source61-volume-e4-hidden-edge", "bottom-depth-edge"),
      segment(m.backBottomLeft, m.frontBottomLeft, "source61-volume-e4-hidden-edge", "bottom-left-depth-edge"),
      segment(m.backBottomLeft, m.backBottomRight, "source61-volume-e4-hidden-edge", "bottom-back-edge")
    ].join("");
    return { model: m, markup: `<g data-visual-element="solid-tank">${faces}${water}${edges}</g>`, water: { frontWaterLeft, frontWaterRight, backWaterLeft, backWaterRight } };
  };
  const isoSolid = (geometry, solved, role = "solid-object") => {
    const m = isoModel(geometry);
    const className = `source61-volume-e4-solid${solved ? " is-solved" : ""}`;
    return `<g data-visual-element="${role}">${polygon([m.frontTopLeft, m.frontTopRight, m.frontBottomRight, m.frontBottomLeft], className, `${role}-front`)}${polygon([m.frontTopRight, m.backTopRight, m.backBottomRight, m.frontBottomRight], className, `${role}-side`)}${polygon([m.frontTopLeft, m.backTopLeft, m.backTopRight, m.frontTopRight], className, `${role}-top`)}</g>`;
  };
  const diamondTank = ({ centerX, centerY, radius, waterOffset = 0 }, solved, targetText) => {
    const top = point(centerX, centerY - radius), right = point(centerX + radius, centerY), bottom = point(centerX, centerY + radius), left = point(centerX - radius, centerY);
    const waterLeft = point(centerX - radius + Math.abs(waterOffset), centerY + waterOffset);
    const waterRight = point(centerX + radius - Math.abs(waterOffset), centerY + waterOffset);
    return `<g data-visual-element="tilted-cross-section">${polygon([top, right, bottom, left], "source61-volume-e4-diamond", "tilted-face")}${polygon([waterLeft, waterRight, bottom], `source61-volume-e4-water${solved ? " is-solved" : ""}`, "tilted-water")}${segment(waterLeft, waterRight, "source61-volume-e4-water-line", "water-segment")}${segment(point(bottom.x - 72, bottom.y), point(bottom.x + 72, bottom.y), "source61-volume-e4-floor", "bottom-contact")}${label(top.x, top.y - 8, "ㄱ")}${label(left.x - 10, left.y + 4, "ㄴ", "source61-volume-e4-label", "end")}${label(right.x + 10, right.y + 4, "ㅈ", "source61-volume-e4-label", "start")}${label(bottom.x, bottom.y - 8, "ㄹ")}${label(bottom.x - 62, bottom.y - 8, "45°", "source61-volume-e4-angle")}${label(centerX, centerY + waterOffset - 10, targetText, `source61-volume-e4-target${solved ? " is-solved" : ""}`)}</g>`;
  };

  // 원문(인쇄 60쪽 개념탐구 4) 그림: ㉮ 물을 가득 담은 수조(ㄱㄴ 8cm, ㄴㄷ 20cm, ㄷㅅ 26cm)와 ㉯ 모서리 ㄱㄴ을 바닥에 대고 45° 기울인 모양.
  // 이름표 순서는 문제 그림 힌트 정책(이름표 순번 10 제거)과 맞춥니다: 10번째는 원문에 없는 "ㅈㄷ = □ cm" 표시입니다.
  const bookTiltFigure = (d, stage, solved) => {
    const k = 150 / d.height;
    const tank = isoTank({ x: 70, y: 88, width: Math.max(34, d.depth * k), height: d.height * k, depthX: Math.round(d.width * k * 0.62), depthY: Math.round(d.width * k * 0.4) }, 1, false);
    const m = tank.model;
    const k2 = 222 / ((d.width + d.height) * Math.SQRT1_2);
    const n = point(484, 292);
    const unitWidth = { x: Math.SQRT1_2, y: -Math.SQRT1_2 };
    const unitHeight = { x: -Math.SQRT1_2, y: -Math.SQRT1_2 };
    const at = (base, dir, length) => point(Math.round((base.x + dir.x * length * k2) * 10) / 10, Math.round((base.y + dir.y * length * k2) * 10) / 10);
    const c = at(n, unitWidth, d.width);
    const b = at(n, unitHeight, d.height);
    const top = at(c, unitHeight, d.height);
    const j = at(c, unitHeight, d.segment);
    // 원본: ㉯의 물은 점무늬, ㉮의 수조 물은 회색으로 칠한다.
    // 같은 id 패턴은 숨은 정답 화면과 겹쳐 사라질 수 있어, 물 안쪽 점을 하나의 경로로 직접 그린다.
    const inside = (pt, poly) => { let hit = false; for (let a = 0, z = poly.length - 1; a < poly.length; z = a++) { const p1 = poly[a], p2 = poly[z]; if ((p1.y > pt[1]) !== (p2.y > pt[1]) && pt[0] < (p2.x - p1.x) * (pt[1] - p1.y) / (p2.y - p1.y) + p1.x) hit = !hit; } return hit; };
    const waterPoly = [n, c, j, b];
    const dotMinX = Math.min(...waterPoly.map(q => q.x)), dotMaxX = Math.max(...waterPoly.map(q => q.x)), dotMinY = Math.min(...waterPoly.map(q => q.y)), dotMaxY = Math.max(...waterPoly.map(q => q.y));
    let dotPath = "";
    for (let gy = Math.ceil(dotMinY / 6) * 6, row = 0; gy <= dotMaxY; gy += 6, row += 1) for (let gx = Math.ceil(dotMinX / 6) * 6 + (row % 2 ? 3 : 0); gx <= dotMaxX; gx += 6) if (inside([gx, gy], waterPoly)) dotPath += `M${gx} ${gy}h0`;
    const dots = `<path d="${dotPath}" style="fill:none;stroke:#444;stroke-width:1.9;stroke-linecap:round" data-visual-element="tilted-water-dots"/>`;
    const tiltedWater = polygon(waterPoly, `source61-volume-e4-water${solved ? " is-solved" : ""}`, "tilted-water");
    const tilted = `<g data-visual-element="tilted-cross-section">${polygon([n, c, top, b], "source61-volume-e4-diamond", "tilted-face")}${tiltedWater}${dots}${segment(b, j, "source61-volume-e4-water-line", "water-segment")}${segment(point(n.x - 150, n.y), point(n.x + 120, n.y), "source61-volume-e4-floor", "bottom-contact")}</g>`;
    const showTarget = stage === "segment";
    const targetText = solved ? `ㅈㄷ = ${d.segment}cm` : "ㅈㄷ = □ cm";
    const labels = [
      label(m.frontTopLeft.x - 18, m.backTopLeft.y - 10, "㉮", "source61-volume-e4-subtitle").replace("<text ", '<text style="font-size:21px" '),
      label((m.frontBottomLeft.x + m.frontBottomRight.x) / 2, m.frontBottomLeft.y + 22, `${d.depth}cm`),
      label((m.frontBottomRight.x + m.backBottomRight.x) / 2 + 22, (m.frontBottomRight.y + m.backBottomRight.y) / 2 + 18, `${d.width}cm`, "source61-volume-e4-label", "start"),
      label(m.backTopRight.x + 10, (m.backTopRight.y + m.backBottomRight.y) / 2, `${d.height}cm`, "source61-volume-e4-label", "start"),
      label(b.x - 26, top.y + 6, "㉯", "source61-volume-e4-subtitle").replace("<text ", '<text style="font-size:21px" '),
      label(top.x, top.y - 8, "ㅅ"),
      label(b.x - 10, b.y + 5, "ㅂ", "source61-volume-e4-label", "end"),
      label(j.x + 10, j.y + 4, "ㅈ", "source61-volume-e4-label", "start"),
      label(c.x + 10, c.y + 5, "ㄷ", "source61-volume-e4-label", "start"),
      label(n.x, n.y + 20, "ㄴ"),
      showTarget ? label((b.x + j.x) / 2 + 40, j.y + 46, targetText, `source61-volume-e4-target${solved ? " is-solved" : ""}`) : "",
      label(n.x - 40, n.y - 8, "45°", "source61-volume-e4-angle"),
      label(m.frontBottomLeft.x - 8, m.frontBottomLeft.y + 6, "ㄱ", "source61-volume-e4-label", "end"),
      label(m.frontBottomRight.x + 4, m.frontBottomRight.y + 16, "ㄴ", "source61-volume-e4-label", "start"),
      label(m.backBottomRight.x + 8, m.backBottomRight.y + 4, "ㄷ", "source61-volume-e4-label", "start"),
      label(m.backBottomLeft.x + 8, m.backBottomLeft.y - 4, "ㄹ", "source61-volume-e4-label", "start"),
      label(m.frontTopLeft.x - 8, m.frontTopLeft.y + 6, "ㅁ", "source61-volume-e4-label", "end"),
      label(m.frontTopRight.x + 4, m.frontTopRight.y + 16, "ㅂ", "source61-volume-e4-label", "start"),
      label(m.backTopRight.x + 6, m.backTopRight.y - 4, "ㅅ", "source61-volume-e4-label", "start"),
      label(m.backTopLeft.x - 4, m.backTopLeft.y - 6, "ㅇ", "source61-volume-e4-label", "end")
    ].join("");
    return { content: `${tank.markup.replace(/class="source61-volume-e4-water"/g, 'class="source61-volume-e4-water" style="fill:#d2d2d2"')}${tilted}${labels}`, required: ["solid-tank", "depth-edge", "tilted-cross-section", "tilted-face", "tilted-water", "water-segment", "bottom-contact"] };
  };

  const tiltedSvg = (d, stage, solved, answer) => {
    const target = stage === "segment" ? d.segment : stage === "restored" ? d.restored : d.sealedNumerator / d.sealedDenominator;
    const solvedText = stage === "segment" ? String(d.segment) : stage === "restored" ? String(d.restored) : mixedFractionText(d.sealedNumerator, d.sealedDenominator);
    const title = stage === "segment" ? "㉮ 물을 가득 담은 수조와 ㉯ 45° 기울인 모양" : stage === "restored" ? "수조를 원래 바닥면으로 바로 세운 모습" : "입구를 막고 새 바닥면으로 놓은 모습";
    let content;
    let required;
    if (!solved || stage === "segment") {
      const figure = bookTiltFigure(d, stage, solved);
      content = figure.content;
      required = figure.required;
    } else if (stage === "restored") {
      const tank = isoTank({ x: 145, y: 58, width: 300, height: 170, depthX: 70, depthY: 36 }, d.restored / d.height, solved, { water: "restored-water-surface" });
      const m = tank.model;
      const base = polygon([m.frontBottomLeft, m.frontBottomRight, m.backBottomRight, m.backBottomLeft], `source61-volume-e4-base-face${solved ? " is-solved" : ""}`, "original-base-face");
      content = `<text class="source61-volume-e4-title" x="320" y="28" text-anchor="middle">${title}</text>${tank.markup}${base}${label(295, 284, `바닥면 ${d.width}cm × ${d.depth}cm`)}${label(132, tank.water.frontWaterLeft.y + 4, solved ? `물높이 ${d.restored}cm` : "물높이 □ cm", `source61-volume-e4-target${solved ? " is-solved" : ""}`, "end")}`;
      required = ["solid-tank", "depth-edge", "original-base-face", "restored-water-surface"];
    } else {
      const tank = isoTank({ x: 135, y: 62, width: 315, height: 128, depthX: 72, depthY: 42 }, target / d.width, solved, { side: "new-base-face", top: "sealed-face", water: "sealed-water-surface" });
      const m = tank.model;
      const sealedFace = polygon([m.frontTopLeft, m.backTopLeft, m.backTopRight, m.frontTopRight], `source61-volume-e4-sealed-face${solved ? " is-solved" : ""}`, "sealed-face-highlight");
      const newBase = polygon([m.frontTopRight, m.backTopRight, m.backBottomRight, m.frontBottomRight], `source61-volume-e4-base-face${solved ? " is-solved" : ""}`, "new-base-face-highlight");
      const waterHeightLabel = solved ? `${label(74, tank.water.frontWaterLeft.y + 4, "물높이", "source61-volume-e4-target is-solved")}${svgMeasurementLabel({ x: 142, y: tank.water.frontWaterLeft.y + 2, value: solvedText, unitName: "cm", className: "source61-volume-e4-target is-solved" })}` : label(122, tank.water.frontWaterLeft.y + 4, "물높이 □ cm", "source61-volume-e4-target", "end");
      content = `<text class="source61-volume-e4-title" x="320" y="28" text-anchor="middle">${title}</text>${tank.markup}${sealedFace}${newBase}${label(335, 64, "막은 입구", "source61-volume-e4-note")}${label(535, 185, `새 바닥면 ${d.height}cm × ${d.depth}cm`, "source61-volume-e4-note", "end")}${waterHeightLabel}`;
      required = ["solid-tank", "depth-edge", "sealed-face", "new-base-face", "sealed-face-highlight", "new-base-face-highlight", "sealed-water-surface"];
    }
    return wrapper(`tilted-${stage}`, content, [d.depth, d.width, d.height, d.segment, d.restored, d.sealedNumerator, d.sealedDenominator, target], solved, answer, title, required);
  };

  const overflowSvg = (d, solved, answer) => {
    const tank = isoTank({ x: 128, y: 58, width: 300, height: 172, depthX: 72, depthY: 38 }, d.water / d.height, solved);
    const m = tank.model;
    const headspace = polygon([m.frontTopLeft, m.frontTopRight, tank.water.frontWaterRight, tank.water.frontWaterLeft], `source61-volume-e4-headspace${solved ? " is-solved" : ""}`, "headspace");
    const stone = isoSolid({ x: 278, y: tank.water.frontWaterLeft.y - 18, width: 52, height: 58, depthX: 18, depthY: 12 }, solved, "stone-solid");
    const overflowArrow = `<path class="source61-volume-e4-flow-arrow" d="M500 112 C548 120 548 160 518 176" data-visual-element="overflow"/><path class="source61-volume-e4-arrow-head" d="M510 166 L518 178 L526 166"/>`;
    const content = `<text class="source61-volume-e4-title" x="320" y="28" text-anchor="middle">물 위의 빈 공간을 채우고 넘친 모습</text>${tank.markup}${headspace}${stone}${overflowArrow}${label(266, 278, `바닥 ${d.width}cm × ${d.depth}cm`)}${label(510, 76, `높이 ${d.height}cm`, "source61-volume-e4-label", "start")}${label(116, tank.water.frontWaterLeft.y + 4, `물 ${d.water}cm`, "source61-volume-e4-label", "end")}${label(536, 196, `${d.overflow / 1000}L 넘침`, "source61-volume-e4-note")}${label(278, 94, solved ? `빈 공간도 돌의 부피에 포함` : "물 위의 빈 공간", `source61-volume-e4-target${solved ? " is-solved" : ""}`)}`;
    return wrapper("overflow-stone", content, [d.width, d.depth, d.height, d.water, d.overflow, d.answer], solved, answer, "돌이 완전히 잠긴 입체 어항", ["solid-tank", "depth-edge", "water-surface", "headspace", "stone-solid", "overflow"]);
  };

  const equalSvg = (d, solved, answer) => {
    const geometry = { x: 76, y: 66, width: 450, height: 158, depthX: 58, depthY: 34 };
    const tank = isoTank(geometry, 0, solved);
    const m = tank.model;
    const weights = d.heights.map(height => 1 / height);
    const weightTotal = weights.reduce((sum, value) => sum + value, 0);
    const sectionWidths = weights.map(value => geometry.width * value / weightTotal);
    let cursor = m.frontBottomLeft.x;
    const sectionMarkup = sectionWidths.map((width, index) => {
      const waterHeight = geometry.height * d.heights[index] / Math.max(...d.heights) * 0.78;
      const frontY = m.frontBottomLeft.y - waterHeight;
      const backY = frontY - geometry.depthY;
      const frontLeft = point(cursor, frontY), frontRight = point(cursor + width, frontY);
      const backLeft = point(cursor + geometry.depthX, backY), backRight = point(cursor + width + geometry.depthX, backY);
      const water = `${polygon([frontLeft, frontRight, point(frontRight.x, m.frontBottomRight.y), point(frontLeft.x, m.frontBottomLeft.y)], `source61-volume-e4-water${solved ? " is-solved" : ""}`, `water-front-${index + 1}`)}${polygon([frontLeft, backLeft, backRight, frontRight], `source61-volume-e4-water${solved ? " is-solved" : ""}`, `water-surface-${index + 1}`)}`;
      const divider = index < 2 ? polygon([point(cursor + width, m.frontTopRight.y), point(cursor + width + geometry.depthX, m.backTopRight.y), point(cursor + width + geometry.depthX, m.backBottomRight.y), point(cursor + width, m.frontBottomRight.y)], "source61-volume-e4-divider-plane", `divider-plane-${index + 1}`) : "";
      const heightLabel = label(cursor + width / 2, frontY - 8, `${d.heights[index]}cm`, "source61-volume-e4-label");
      cursor += width;
      return `${water}${divider}${heightLabel}`;
    }).join("");
    const answerValue = mixedFractionText(d.answerNumerator || d.answer, d.answerDenominator || 1);
    const mergedLabel = solved ? `${label(232, 286, "칸막이를 빼면", "source61-volume-e4-target is-solved")}${svgMeasurementLabel({ x: 374, y: 284, value: answerValue, unitName: "cm", className: "source61-volume-e4-target is-solved" })}` : label(302, 286, "칸막이를 뺀 뒤의 높이", "source61-volume-e4-target");
    const content = `<text class="source61-volume-e4-title" x="320" y="28" text-anchor="middle">같은 양의 물을 세 칸에 나눈 입체 수조</text>${tank.markup}<g data-visual-element="equal-volume-sections">${sectionMarkup}</g>${mergedLabel}`;
    return wrapper("equal-partitions", content, [...d.heights, d.answerNumerator || d.answer, d.answerDenominator || 1], solved, answer, "세 부분에 같은 양의 물을 담은 입체 수조", ["solid-tank", "depth-edge", "equal-volume-sections", "water-surface-1", "water-surface-2", "water-surface-3", "divider-plane-1", "divider-plane-2"]);
  };

  const rodSvg = (d, solved, answer) => {
    const left = isoTank({ x: 62, y: 88, width: 190, height: 128, depthX: 42, depthY: 25 }, d.water / d.height, false);
    const finalHeight = d.numerator / d.denominator;
    const right = isoTank({ x: 350, y: 82, width: 178, height: 134, depthX: 42, depthY: 25 }, finalHeight / d.height, solved, { water: "raised-water-surface" });
    const rod = isoSolid({ x: 418, y: 55, width: 48, height: 174, depthX: 20, depthY: 12 }, solved, "square-rod-solid");
    const heightLabel = solved ? svgMeasurementLabel({ x: 324, y: right.water.frontWaterLeft.y + 2, value: mixedFractionText(d.numerator, d.denominator), unitName: "cm", className: "source61-volume-e4-target is-solved" }) : label(336, right.water.frontWaterLeft.y + 4, "□ cm", "source61-volume-e4-target", "end");
    // 원문 그림: [그림 1] 가로 40cm·세로 20cm·높이 40cm 그릇에 물 15cm, [그림 2] 윗면에 8cm가 적힌 막대. 이름표 순번 6(□ cm)은 문제 그림 힌트 정책이 지웁니다.
    const content = `<text class="source61-volume-e4-title" x="320" y="28" text-anchor="middle">막대를 세우기 전과 후</text>${label(165, 306, "[그림 1]")}${left.markup}${label(157, 272, `${d.width}cm × ${d.depth}cm`)}${label(48, left.water.frontWaterLeft.y + 4, `${d.water}cm`, "source61-volume-e4-label", "end")}${label(455, 306, "[그림 2]")}${right.markup}${rod}${label(442, 50, `${d.rod}cm`, "source61-volume-e4-label", "end")}${heightLabel}${label(300, 150, `${d.height}cm`, "source61-volume-e4-label", "start")}`;
    return wrapper("square-rod", content, [d.width, d.depth, d.height, d.water, d.rod, d.numerator, d.denominator], solved, answer, "막대를 세운 입체 그릇", ["solid-tank", "depth-edge", "raised-water-surface", "square-rod-solid", "square-rod-solid-top"]);
  };

  const flowSvg = (d, solved, answer) => {
    const left = isoTank({ x: 70, y: 78, width: 210, height: 145, depthX: 48, depthY: 28 }, d.initial / (d.final + 12), solved, { water: "tank-a-water" });
    const right = isoTank({ x: 425, y: 115, width: 120, height: 108, depthX: 34, depthY: 20 }, solved ? 0.72 : 0.18, solved, { water: "tank-b-water" });
    const flow = `<path class="source61-volume-e4-flow-arrow" d="M288 148 C340 118 382 130 424 164" data-visual-element="transfer-flow"/><path class="source61-volume-e4-arrow-head" d="M413 154 L426 164 L410 169"/>`;
    const content = `<text class="source61-volume-e4-title" x="320" y="28" text-anchor="middle">가 그릇으로 들어오고 나 그릇으로 흐르는 물</text>${left.markup}${right.markup}${flow}${label(178, 70, `가: ${d.aSides[0]}cm × ${d.aSides[1]}cm`)}${label(492, 108, `나: ${d.bSides[0]}cm × ${d.bSides[1]}cm`)}${label(58, left.water.frontWaterLeft.y + 4, `${d.initial}cm`, "source61-volume-e4-label", "end")}${label(346, 108, `1분에 ${d.transfer / 1000}L`, "source61-volume-e4-arrow-text")}${label(320, 280, solved ? `${d.time}분 뒤 두 높이 ${d.final}cm` : "두 물높이가 같아지는 높이", `source61-volume-e4-target${solved ? " is-solved" : ""}`)}`;
    return wrapper("flow-equal-height", content, [...d.aSides, ...d.bSides, d.initial, d.inflow, d.transfer, d.time, d.final], solved, answer, "두 입체 그릇 사이의 물 이동", ["solid-tank", "depth-edge", "tank-a-water", "tank-b-water", "transfer-flow"]);
  };

  const unitSvg = (d, solved, answer) => {
    const rows = [[units.cubicMeter, "1,000,000mL"], [units.volume, "1mL"], ["dL", "100mL"], ["L", "1,000mL"]];
    const table = rows.map((row, index) => `<g><rect class="source61-volume-e4-table-row${index % 2 ? " alt" : ""}" x="154" y="${54 + index * 34}" width="332" height="34"/><text class="source61-volume-e4-table-text" x="200" y="${76 + index * 34}">${row[0]}</text><text class="source61-volume-e4-table-text" x="340" y="${76 + index * 34}">${row[1]}</text></g>`).join("");
    const expression = `<text class="${solved ? "source61-volume-e4-target is-solved" : "source61-volume-e4-title"}" x="320" y="${solved ? 230 : 60}" text-anchor="middle" data-visual-element="unit-expression">${esc(d.expression.replace(/ - /g, " − "))} = ${solved ? num(d.answer) : "□"}mL</text>`;
    // 원문은 식만 주므로 문제 그림에는 식만 두고, 단위 관계표는 답 그림에만 둡니다.
    const content = solved ? `<text class="source61-volume-e4-title" x="320" y="28" text-anchor="middle">단위표를 이용한 물의 양 계산</text><g data-visual-element="unit-table">${table}</g>${expression}` : expression;
    return wrapper("unit-conversion", content, [d.expression, d.answer], solved, `${num(d.answer)}mL`, "부피 단위 계산식", solved ? ["unit-expression", "unit-table"] : ["unit-expression"]);
  };

  const thickSvg = (d, solved, answer) => {
    const geometry = { x: 130, y: 62, width: 310, height: 160, depthX: 76, depthY: 42 };
    const tank = isoTank(geometry, 0, solved);
    const m = tank.model;
    const inset = Math.max(12, geometry.width * d.thickness / d.width);
    const innerFrontLeft = point(m.frontTopLeft.x + inset, m.frontTopLeft.y + 8);
    const innerFrontRight = point(m.frontTopRight.x - inset, m.frontTopRight.y + 8);
    const innerBackLeft = point(m.backTopLeft.x + inset, m.backTopLeft.y + 10);
    const innerBackRight = point(m.backTopRight.x - inset, m.backTopRight.y + 10);
    const rim = `<g data-visual-element="side-wall-thickness">${polygon([m.frontTopLeft, m.frontTopRight, innerFrontRight, innerFrontLeft], `source61-volume-e4-wall${solved ? " is-solved" : ""}`, "front-wall-thickness")}${polygon([m.frontTopLeft, m.backTopLeft, innerBackLeft, innerFrontLeft], `source61-volume-e4-wall${solved ? " is-solved" : ""}`, "left-wall-thickness")}${polygon([m.frontTopRight, m.backTopRight, innerBackRight, innerFrontRight], `source61-volume-e4-wall${solved ? " is-solved" : ""}`, "right-wall-thickness")}${polygon([innerFrontLeft, innerBackLeft, innerBackRight, innerFrontRight], "source61-volume-e4-inner", "inner-opening")}</g>`;
    const bottomY = m.frontBottomLeft.y - geometry.height * d.thickness / d.height;
    const bottom = `<g data-visual-element="bottom-thickness">${segment(point(m.frontBottomLeft.x, bottomY), point(m.frontBottomRight.x, bottomY), "source61-volume-e4-thickness-line", "bottom-inner-line")}${label(m.frontBottomLeft.x - 12, bottomY + 4, `${d.thickness}cm`, "source61-volume-e4-note", "end")}</g>`;
    const content = `<text class="source61-volume-e4-title" x="320" y="28" text-anchor="middle">옆면은 두 번, 바닥은 한 번 빼는 그릇</text>${tank.markup}${rim}${bottom}${label(286, 286, `바깥 ${d.width}cm × ${d.depth}cm × ${d.height}cm`)}${label(522, 100, `두께 ${d.thickness}cm`, "source61-volume-e4-note", "start")}${label(320, 174, solved ? `${num(d.answer)}${units.volume}` : "물을 담는 안쪽", `source61-volume-e4-target${solved ? " is-solved" : ""}`)}`;
    return wrapper("wall-thickness", content, [d.width, d.depth, d.height, d.thickness, d.answer], solved, `${decimalLiters(d.answer)}L`, "두께가 있는 입체 직육면체 그릇", ["solid-tank", "depth-edge", "side-wall-thickness", "front-wall-thickness", "left-wall-thickness", "right-wall-thickness", "inner-opening", "bottom-thickness"]);
  };
  const decimalLiters = value => (value / 1000).toLocaleString("ko-KR", { maximumFractionDigits: 2 });

  const spillSvg = (d, solved, answer) => {
    // 원문 그림처럼 높이·가로·안쪽 길이를 비례에 맞추어 세운 수조를 그리고, 선분 ㄱㄴ은 왼쪽 아래 안쪽 모서리입니다.
    const uprightScale = 150 / Math.max(d.height, d.width, d.depth);
    const upright = isoTank({ x: 92, y: 96, width: Math.round(d.width * uprightScale), height: Math.round(d.height * uprightScale), depthX: Math.round(d.depth * uprightScale * 0.55), depthY: Math.round(d.depth * uprightScale * 0.38) }, d.ratioNumerator / d.ratioDenominator, false);
    const cx = 460, cy = 160, radius = 72, offset = 30;
    const front = [point(cx, cy - radius), point(cx + radius, cy), point(cx, cy + radius), point(cx - radius, cy)];
    const back = front.map(value => point(value.x + offset, value.y - 18));
    const waterLeft = point(cx - radius + 16, cy + 16), waterRight = point(cx + radius - 16, cy + 16);
    const backWaterLeft = point(waterLeft.x + offset, waterLeft.y - 18), backWaterRight = point(waterRight.x + offset, waterRight.y - 18);
    const tilted = `<g data-visual-element="tilted-solid">${polygon(front, "source61-volume-e4-diamond", "tilted-front-face")}${polygon(back, "source61-volume-e4-hidden-face", "tilted-back-face")}${front.map((value, index) => segment(value, back[index], "source61-volume-e4-depth-edge", `tilted-depth-edge-${index + 1}`)).join("")}${polygon([waterLeft, waterRight, front[2]], `source61-volume-e4-water${solved ? " is-solved" : ""}`, "tilted-water-front")}${polygon([waterLeft, backWaterLeft, backWaterRight, waterRight], `source61-volume-e4-water${solved ? " is-solved" : ""}`, "tilted-water-surface")}${segment(point(front[2].x - 66, front[2].y), point(front[2].x + 66, front[2].y), "source61-volume-e4-floor", "bottom-contact")}${label(front[2].x - 56, front[2].y - 8, "45°", "source61-volume-e4-angle")}</g>`;
    const content = `<text class="source61-volume-e4-title" x="320" y="28" text-anchor="middle">물을 채운 수조를 선분 ㄱㄴ을 중심으로 45° 기울인 모습</text>${label(145, 76, "[기울이기 전]")}${upright.markup}${label(upright.model.frontTopLeft.x - 10, (upright.model.frontTopLeft.y + upright.model.frontBottomLeft.y) / 2, `${d.height}cm`, "source61-volume-e4-label", "end")}${label(458, 76, "[45° 기울인 뒤]")}${tilted}${label(322, 154, "→", "source61-volume-e4-arrow-text")}${label(460, 278, solved ? `${num(d.answer)}mL 쏟아짐` : "쏟아진 물의 양", `source61-volume-e4-target${solved ? " is-solved" : ""}`)}${label((upright.model.frontBottomLeft.x + upright.model.frontBottomRight.x) / 2, upright.model.frontBottomLeft.y + 20, `${d.width}cm`)}${label((upright.model.frontBottomRight.x + upright.model.backBottomRight.x) / 2 + 12, (upright.model.frontBottomRight.y + upright.model.backBottomRight.y) / 2 + 16, `${d.depth}cm`, "source61-volume-e4-label", "start")}${label(upright.model.frontBottomLeft.x - 6, upright.model.frontBottomLeft.y + 14, "ㄱ", "source61-volume-e4-label", "end")}${label(upright.model.backBottomLeft.x + 6, upright.model.backBottomLeft.y - 6, "ㄴ", "source61-volume-e4-label", "start")}`;
    return wrapper("tilted-spill", content, [d.height, d.width, d.depth, d.ratioNumerator, d.ratioDenominator, d.answer], solved, `${num(d.answer)}mL`, "45도 기울인 입체 수조", ["solid-tank", "depth-edge", "water-surface", "tilted-solid", "tilted-front-face", "tilted-back-face", "tilted-water-surface", "bottom-contact"]);
  };

  const stoneSvg = (d, solved, answer) => {
    const maximumHeight = d.height;
    const scale = Math.min(280 / d.width, 160 / d.height);
    const tank = isoTank({ x: 170, y: 70, width: Math.round(d.width * scale), height: Math.round(d.height * scale), depthX: Math.round(d.depth * scale * 0.5), depthY: Math.round(d.depth * scale * 0.3) }, (solved ? d.answer : d.water) / maximumHeight, solved, { water: solved ? "raised-water-surface" : "water-surface" });
    const stoneCenter = solved ? point((tank.model.frontBottomLeft.x + tank.model.frontBottomRight.x) / 2, tank.water.frontWaterLeft.y + 46) : point(320, 56);
    const stonePath = `<path class="source61-volume-e4-stone${solved ? " is-solved" : ""}" d="M${stoneCenter.x - 30} ${stoneCenter.y + 4} L${stoneCenter.x - 22} ${stoneCenter.y - 18} L${stoneCenter.x + 8} ${stoneCenter.y - 25} L${stoneCenter.x + 30} ${stoneCenter.y - 4} L${stoneCenter.x + 20} ${stoneCenter.y + 22} L${stoneCenter.x - 10} ${stoneCenter.y + 28} Z" data-visual-element="stone-object"/>`;
    const arrow = solved ? "" : `<path class="source61-volume-e4-flow-arrow" d="M355 55 C380 78 372 104 346 124" data-visual-element="submerge-arrow"/><path class="source61-volume-e4-arrow-head" d="M340 113 L345 127 L357 117"/>`;
    const content = `<text class="source61-volume-e4-title" x="320" y="28" text-anchor="middle">돌을 완전히 잠기게 넣는 입체 그릇</text>${tank.markup}${stonePath}${arrow}${label((tank.model.frontBottomLeft.x + tank.model.frontBottomRight.x) / 2, tank.model.frontBottomLeft.y + 20, `바닥 ${d.width}cm × ${d.depth}cm`)}${label(tank.model.frontBottomLeft.x - 12, tank.water.frontWaterLeft.y + 4, solved ? `물높이 ${d.answer}cm` : `처음 ${d.water}cm`, `source61-volume-e4-target${solved ? " is-solved" : ""}`, "end")}${label(510, 58, `돌 ${num(d.stone)}${units.volume}`, "source61-volume-e4-note")}${label(tank.model.backTopRight.x + 10, (tank.model.backTopRight.y + tank.model.backBottomRight.y) / 2, `높이 ${d.height}cm`, "source61-volume-e4-label", "start")}`;
    return wrapper("submerged-stone", content, [d.width, d.depth, d.height, d.water, d.stone, d.answer], solved, `${d.answer}cm`, "돌이 잠긴 입체 수조", ["solid-tank", "depth-edge", solved ? "raised-water-surface" : "water-surface", "stone-object", ...(solved ? [] : ["submerge-arrow"])]);
  };

  const displacementSvg = (d, solved, answer) => {
    const tank = isoTank({ x: 132, y: 70, width: 310, height: 165, depthX: 74, depthY: 40 }, d.answer / (d.answer + 5), solved, { water: "raised-water-surface" });
    const rodWidth = 42 + d.rodWidth * 2;
    const rodDepth = 18 + d.rodDepth;
    const rod = isoSolid({ x: 270, y: 48, width: rodWidth, height: 214, depthX: rodDepth, depthY: Math.round(rodDepth * 0.55) }, solved, "rectangular-rod-solid");
    const content = `<text class="source61-volume-e4-title" x="320" y="28" text-anchor="middle">직육면체 막대를 바닥에 세운 입체 그릇</text>${tank.markup}${rod}${label(292, 286, `그릇 바닥 ${d.width}cm × ${d.depth}cm`)}${label(355, 72, `막대 밑면 ${d.rodWidth}cm × ${d.rodDepth}cm`, "source61-volume-e4-note", "start")}${label(118, tank.water.frontWaterLeft.y + 4, solved ? `물높이 ${d.answer}cm` : "물높이 □ cm", `source61-volume-e4-target${solved ? " is-solved" : ""}`, "end")}`;
    return wrapper("rectangular-rod", content, [d.width, d.depth, d.water, d.rodWidth, d.rodDepth, d.answer], solved, `${d.answer}cm`, "물속에 세운 입체 직육면체 막대", ["solid-tank", "depth-edge", "raised-water-surface", "rectangular-rod-solid", "rectangular-rod-solid-top"]);
  };

  const partitionSvg = (d, solved, answer) => {
    const geometry = { x: 78, y: 70, width: 450, height: 156, depthX: 58, depthY: 34 };
    const tank = isoTank(geometry, 0, solved);
    const m = tank.model;
    const dividerX = m.frontTopLeft.x + geometry.width * d.left / (d.left + d.right);
    const depth = d.volume / (d.right * d.shownHeight);
    const leftHeight = d.volume / (d.left * depth);
    const displayMax = Math.max(leftHeight, d.shownHeight) + 4;
    const waterPart = (leftX, rightX, waterHeight, role) => {
      const frontY = m.frontBottomLeft.y - geometry.height * waterHeight / displayMax;
      const backY = frontY - geometry.depthY;
      const fl = point(leftX, frontY), fr = point(rightX, frontY), bl = point(leftX + geometry.depthX, backY), br = point(rightX + geometry.depthX, backY);
      return `${polygon([fl, fr, point(fr.x, m.frontBottomRight.y), point(fl.x, m.frontBottomLeft.y)], `source61-volume-e4-water${solved ? " is-solved" : ""}`, `${role}-front`)}${polygon([fl, bl, br, fr], `source61-volume-e4-water${solved ? " is-solved" : ""}`, `${role}-surface`)}`;
    };
    const water = solved
      ? waterPart(m.frontTopLeft.x, m.frontTopRight.x, (d.answerNumerator || d.answer) / (d.answerDenominator || 1), "merged-water")
      : `${waterPart(m.frontTopLeft.x, dividerX, leftHeight, "left-water")}${waterPart(dividerX, m.frontTopRight.x, d.shownHeight, "right-water")}`;
    const divider = solved ? "" : polygon([point(dividerX, m.frontTopLeft.y), point(dividerX + geometry.depthX, m.backTopLeft.y), point(dividerX + geometry.depthX, m.backBottomLeft.y), point(dividerX, m.frontBottomLeft.y)], "source61-volume-e4-divider-plane", "divider-plane");
    const answerValue = mixedFractionText(d.answerNumerator || d.answer, d.answerDenominator || 1);
    const finalHeightLabel = solved ? `${label(402, 178, "높이", "source61-volume-e4-target is-solved")}${svgMeasurementLabel({ x: 474, y: 176, value: answerValue, unitName: "cm", className: "source61-volume-e4-target is-solved" })}` : label(458, 178, `${d.shownHeight}cm`, "source61-volume-e4-label");
    const content = `<text class="source61-volume-e4-title" x="320" y="28" text-anchor="middle">같은 양의 물을 넣은 두 칸 입체 그릇</text>${tank.markup}${water}${divider}${label(m.frontTopLeft.x + (dividerX - m.frontTopLeft.x) / 2, 282, `${d.left}cm`)}${label(dividerX + (m.frontTopRight.x - dividerX) / 2, 282, `${d.right}cm`)}${solved ? label(580, 126, `깊이 ${depth}cm`, "source61-volume-e4-note", "end") : ""}${finalHeightLabel}`;
    return wrapper("partitioned-tank", content, [d.volume, d.left, d.right, d.shownHeight, d.answerNumerator || d.answer, d.answerDenominator || 1], solved, `${answerValue}cm`, "칸막이가 있는 입체 수조", solved ? ["solid-tank", "depth-edge", "merged-water-surface"] : ["solid-tank", "depth-edge", "divider-plane", "left-water-surface", "right-water-surface"]);
  };

  // ---- 2026-11-30 원본 대조: 문제 그림(교재 겨냥도) ----
  // 원본(인쇄 60·61쪽) 그림처럼 앞면을 정면으로 두고 깊이를 오른쪽 위로 비스듬히 그린다(사투영). 물은 회색으로 칠하고,
  // 보이지 않는 모서리는 점선, 길이는 점선 호 옆에 적는다. 원본에 없는 제목·설명 글귀·□ 표시는 넣지 않는다.
  // 답 그림은 계산 과정을 보여 주는 기존 그림을 그대로 쓴다(문제·답의 모델 키와 값 목록은 같다).
  const BK = {
    edge: "fill:none;stroke:#222;stroke-width:1.3;stroke-linejoin:round",
    hidden: "fill:none;stroke:#222;stroke-width:1;stroke-dasharray:4 3",
    water: "fill:#bdbdbd;stroke:none",
    waterTop: "fill:#d9d9d9;stroke:#555;stroke-width:.8",
    solid: "fill:#9a9a9a;stroke:#222;stroke-width:1.2;stroke-linejoin:round",
    solidTop: "fill:#c8c8c8;stroke:#222;stroke-width:1.2;stroke-linejoin:round",
    solidSide: "fill:#7a7a7a;stroke:#222;stroke-width:1.2;stroke-linejoin:round",
    light: "fill:#fff;stroke:#222;stroke-width:1.2;stroke-linejoin:round",
    dark: "fill:#333;stroke:#111;stroke-width:1.2;stroke-linejoin:round",
    plane: "fill:#8c8c8c;stroke:#222;stroke-width:1",
    arc: "fill:none;stroke:#444;stroke-width:1;stroke-dasharray:3 3",
    arrow: "fill:none;stroke:#222;stroke-width:1.4",
    text: "font-size:15px;font-weight:400;fill:#222"
  };
  const f1 = v => Math.round(v * 10) / 10;
  const bp = (ox, oy, s, dx = .5, dy = .36) => (x, y, z) => [f1(ox + (x + y * dx) * s), f1(oy - (z + y * dy) * s)];
  const bPts = list => list.map(v => v.join(",")).join(" ");
  const bPoly = (list, style, role = "") => `<polygon points="${bPts(list)}" style="${style}"${role ? ` data-visual-element="${role}"` : ""}/>`;
  const bLine = (a, b, style = BK.edge, role = "") => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="${style}"${role ? ` data-visual-element="${role}"` : ""}/>`;
  // 공용 .geometry-diagram text 규칙(가운데 정렬·가운데 기준선)을 이 그림에서는 글자마다 style로 덮는다.
  const bText = (x, y, value, anchor = "middle") => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}" style="${BK.text};text-anchor:${anchor};dominant-baseline:auto">${value}</text>`;
  // 점선 호: a→b로 갈 때 side=1이면 왼쪽, -1이면 오른쪽으로 부풀고, 길이 글자는 호 바깥에 둔다.
  const bArc = (a, b, value, side = 1, bulge = 8) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (b[1] - a[1]) / len * side, ny = -(b[0] - a[0]) / len * side;
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    const anchor = nx > .6 ? "start" : nx < -.6 ? "end" : "middle";
    const lift = ny < -.6 ? -1 : ny > .6 ? 12 : 5;
    return `<path d="M${a[0]} ${a[1]} Q${f1(mx + nx * bulge * 2)} ${f1(my + ny * bulge * 2)} ${b[0]} ${b[1]}" style="${BK.arc}" data-visual-element="dimension-arc"/>${bText(mx + nx * (bulge + 5), my + ny * (bulge + 5) + lift, value, anchor)}`;
  };
  // 투명한 수조: 보이는 모서리는 실선, 뒤쪽 아래 왼쪽 꼭짓점에 모이는 세 모서리는 점선.
  const bBox = (P, W, D, H, x0 = 0, role = "solid-tank") => {
    const v = (x, y, z) => P(x0 + x, y, z);
    const A = v(0, 0, 0), B = v(W, 0, 0), C = v(W, D, 0), Dd = v(0, D, 0), E = v(0, 0, H), F = v(W, 0, H), G = v(W, D, H), Hh = v(0, D, H);
    const solid = [[A, B], [B, F], [F, E], [E, A], [E, Hh], [Hh, G], [G, F], [B, C], [C, G]].map(([a, b]) => bLine(a, b)).join("");
    const hidden = [[Dd, A], [Dd, C], [Dd, Hh]].map(([a, b]) => bLine(a, b, BK.hidden)).join("");
    return { markup: `<g data-visual-element="${role}">${hidden}${solid}</g>`, A, B, C, D: Dd, E, F, G, H: Hh };
  };
  const bWater = (P, x0, x1, D, h, role = "water-surface") =>
    `${bPoly([P(x0, 0, 0), P(x1, 0, 0), P(x1, 0, h), P(x0, 0, h)], BK.water, "water-front")}${bPoly([P(x1, 0, 0), P(x1, D, 0), P(x1, D, h), P(x1, 0, h)], BK.water, "water-side")}${bPoly([P(x0, 0, h), P(x1, 0, h), P(x1, D, h), P(x0, D, h)], BK.waterTop, role)}`;
  const bSolid = (P, [x0, y0, z0], [W, D, H], role, styles = [BK.solid, BK.solidSide, BK.solidTop]) => {
    const v = (x, y, z) => P(x0 + x, y0 + y, z0 + z);
    return `<g data-visual-element="${role}">${bPoly([v(0, 0, 0), v(W, 0, 0), v(W, 0, H), v(0, 0, H)], styles[0], `${role}-front`)}${bPoly([v(W, 0, 0), v(W, D, 0), v(W, D, H), v(W, 0, H)], styles[1], `${role}-side`)}${bPoly([v(0, 0, H), v(W, 0, H), v(W, D, H), v(0, D, H)], styles[2], `${role}-top`)}</g>`;
  };
  const bStone = (cx, cy, r, style = BK.solid) => `<path d="M${f1(cx - r)} ${f1(cy + r * .2)} L${f1(cx - r * .7)} ${f1(cy - r * .55)} L${f1(cx - r * .05)} ${f1(cy - r * .8)} L${f1(cx + r * .75)} ${f1(cy - r * .45)} L${f1(cx + r)} ${f1(cy + r * .25)} L${f1(cx + r * .45)} ${f1(cy + r * .7)} L${f1(cx - r * .5)} ${f1(cy + r * .65)} Z" style="${style}" data-visual-element="stone-object"/>`;
  const bArrowHead = (tip, from) => {
    const len = Math.hypot(tip[0] - from[0], tip[1] - from[1]) || 1, ux = (tip[0] - from[0]) / len, uy = (tip[1] - from[1]) / len;
    return `<path d="M${f1(tip[0] - ux * 8 - uy * 4.5)} ${f1(tip[1] - uy * 8 + ux * 4.5)} L${tip[0]} ${tip[1]} L${f1(tip[0] - ux * 8 + uy * 4.5)} ${f1(tip[1] - uy * 8 - ux * 4.5)}" style="${BK.arrow}"/>`;
  };
  const bFit = (W, D, H, maxW, maxH, dx = .5, dy = .36) => Math.min(maxW / (W + D * dx), maxH / (H + D * dy));
  const bookWrap = (key, values, label, w, h, content, required) => `<svg class="geometry-diagram source61-volume-e4-diagram source61-volume-e4-book" viewBox="0 0 ${f1(w)} ${f1(h)}" style="width:min(${Math.round(w)}px,100%)" role="img" aria-label="${esc(label)}" data-source61-volume-e4-kind="${key}" data-source61-volume-e4-values="${esc(values.join(","))}" data-required-elements="${esc(required.join(","))}" data-phase="problem" data-model-key="${key}">${content}</svg>`;

  const bookFigures = {
    // 예제 4-1: 앞면이 좁고 깊이가 긴 어항, 물 높이까지 회색, 오른쪽 위에 돌과 넣는 화살표.
    "example-1": d => {
      const s = bFit(d.width, d.depth, d.height, 150, 200), ox = 62, oy = 22 + (d.height + d.depth * .36) * s;
      const P = bp(ox, oy, s), box = bBox(P, d.width, d.depth, d.height);
      const stone = [box.G[0] + 50, box.G[1] + 8];
      const arrowEnd = P(d.width * .8, d.depth * .55, d.height - 1);
      const content = `${bWater(P, 0, d.width, d.depth, d.water)}${box.markup}${bStone(stone[0], stone[1], 16)}<path d="M${f1(stone[0] - 18)} ${f1(stone[1] - 8)} Q${f1((stone[0] + arrowEnd[0]) / 2)} ${f1(stone[1] - 34)} ${arrowEnd[0]} ${arrowEnd[1]}" style="${BK.arrow}" data-visual-element="overflow"/>${bArrowHead(arrowEnd, [(stone[0] + arrowEnd[0]) / 2, stone[1] - 30])}`
        + `${bArc(box.A, P(0, 0, d.water), `${d.water}cm`, 1)}${bArc(box.C, box.G, `${d.height}cm`, -1)}${bArc(box.B, box.C, `${d.depth}cm`, -1)}${bArc(box.A, box.B, `${d.width}cm`, -1)}`;
      return bookWrap("overflow-stone", [d.width, d.depth, d.height, d.water, d.overflow, d.answer], "돌을 넣기 전 물을 부은 어항", stone[0] + 30, oy + 34, content, ["solid-tank", "water-surface", "stone-object", "overflow"]);
    },
    // 예제 4-2: 칸막이 두 장(진한 회색 면)으로 나뉜 수조, 세 칸의 물 높이.
    "example-2": d => {
      const inv = d.heights.map(h => 1 / h), total = inv.reduce((sum, v) => sum + v, 0);
      const W = 40, D = 16, H = Math.max(...d.heights) + 5;
      const widths = inv.map(v => W * v / total);
      const s = bFit(W, D, H, 250, 170), ox = 58, oy = 16 + (H + D * .36) * s, P = bp(ox, oy, s);
      const box = bBox(P, W, D, H);
      let x = 0;
      const parts = widths.map((w, i) => { const part = { x0: x, x1: x + w, h: d.heights[i] }; x += w; return part; });
      const water = parts.map(part => bWater(P, part.x0, part.x1, D, part.h)).join("");
      const planes = parts.slice(0, 2).map((part, i) => bPoly([P(part.x1, 0, 0), P(part.x1, D, 0), P(part.x1, D, H), P(part.x1, 0, H)], BK.plane, `divider-plane-${i + 1}`)).join("");
      const labels = parts.map((part, i) => i === 0 ? bArc(P(0, 0, 0), P(0, 0, part.h), `${part.h}cm`, 1) : bArc(P(part.x1, 0, 0), P(part.x1, 0, part.h), `${part.h}cm`, 1, 5)).join("");
      return bookWrap("equal-partitions", [...d.heights, d.answerNumerator || d.answer, d.answerDenominator || 1], "칸막이로 나눈 세 칸에 같은 양의 물을 넣은 수조", ox + (W + D * .5) * s + 14, oy + 14, `${water}${planes}${box.markup}${labels}`, ["solid-tank", "divider-plane-1", "divider-plane-2", "water-surface"]);
    },
    // 예제 4-3: [그림 1] 물이 든 그릇, [그림 2] 같은 그릇에 사각기둥 막대를 세운 모습(막대 위에 8cm).
    "example-3": d => {
      const s = bFit(d.width, d.depth, d.height + 10, 120, 150), oy = 40 + (d.height + 10 + d.depth * .36) * s - 10 * s;
      const left = bp(52, oy, s), right = bp(52 + (d.width + d.depth * .5) * s + 58, oy, s);
      const b1 = bBox(left, d.width, d.depth, d.height), b2 = bBox(right, d.width, d.depth, d.height);
      const rx = (d.width - d.rod) / 2, ry = (d.depth - d.rod) / 2, rh = d.height + 10;
      const rod = bSolid(right, [rx, ry, 0], [d.rod, d.rod, rh], "square-rod-solid", [BK.light, BK.light, BK.light]);
      const rodTop = right(rx + d.rod / 2, ry + d.rod / 2, rh), tag = [rodTop[0] - 46, rodTop[1] - 14];
      const fig1 = `${bWater(left, 0, d.width, d.depth, d.water)}${b1.markup}${bArc(b1.H, b1.G, `${d.width}cm`, 1)}${bArc(b1.E, b1.H, `${d.depth}cm`, 1)}${bArc(b1.A, b1.E, `${d.height}cm`, 1)}${bArc(b1.B, left(d.width, 0, d.water), `${d.water}cm`, -1)}${bText((b1.A[0] + b1.B[0]) / 2, b1.A[1] + 24, "[그림 1]")}`;
      const fig2 = `${bWater(right, 0, d.width, d.depth, d.water)}${rod}${b2.markup}${bText(tag[0], tag[1] + 5, `${d.rod}cm`, "end")}<path d="M${f1(tag[0] + 2)} ${f1(tag[1] - 4)} Q${f1((tag[0] + rodTop[0]) / 2)} ${f1(tag[1] - 22)} ${rodTop[0]} ${f1(rodTop[1] - 3)}" style="${BK.arrow}"/>${bArrowHead([rodTop[0], rodTop[1] - 3], [(tag[0] + rodTop[0]) / 2 + 6, tag[1] - 18])}${bText((b2.A[0] + b2.B[0]) / 2, b2.A[1] + 24, "[그림 2]")}`;
      return bookWrap("square-rod", [d.width, d.depth, d.height, d.water, d.rod, d.numerator, d.denominator], "물이 든 그릇과 막대를 세운 그릇", right(d.width, d.depth, 0)[0] + 14, oy + 32, `${fig1}${fig2}`, ["solid-tank", "water-surface", "square-rod-solid"]);
    },
    // 예제 4-4: 위의 가 그릇(수도꼭지로 물이 들어옴)과 오른쪽 아래의 나 그릇(가에서 흘러내림).
    "example-4": d => {
      const [aw, ad] = d.aSides, [bw, bd] = d.bSides, ah = Math.round(d.final * 1.25), bh = Math.round(d.final * 1.1);
      const s = Math.min(150 / (aw + ad * .5), 120 / (ah + ad * .36));
      const ax = 64, ay = 40 + (ah + ad * .36) * s, A = bp(ax, ay, s), boxA = bBox(A, aw, ad, ah);
      const bx = boxA.B[0] + 10, by = ay + 22 + (bh + bd * .36) * s - 10 * s, Bp = bp(bx, by, s), boxB = bBox(Bp, bw, bd, bh);
      const tapA = A(aw * .55, ad * .5, ah), tapBase = [tapA[0] - 26, boxA.H[1] - 26];
      const tap1 = `<path d="M${f1(tapBase[0] - 18)} ${tapBase[1]} H${tapA[0]} V${f1(tapBase[1] + 8)}" style="fill:none;stroke:#222;stroke-width:4;stroke-linejoin:round" data-visual-element="inflow-tap"/>${bLine([tapA[0] - 1.5, f1(tapBase[1] + 12)], [tapA[0] - 1.5, f1(tapA[1] - 2)], "stroke:#555;stroke-width:1")}${bLine([tapA[0] + 1.5, f1(tapBase[1] + 12)], [tapA[0] + 1.5, f1(tapA[1] - 2)], "stroke:#555;stroke-width:1")}`;
      const out = A(aw, ad * .2, 3), drop = Bp(bw * .5, bd * .5, bh);
      const tap2 = `<path d="M${out[0]} ${out[1]} H${f1(drop[0])} V${f1(out[1] + 8)}" style="fill:none;stroke:#222;stroke-width:4;stroke-linejoin:round" data-visual-element="transfer-flow"/>${bLine([drop[0] - 1.5, f1(out[1] + 12)], [drop[0] - 1.5, f1(drop[1] - 2)], "stroke:#555;stroke-width:1")}${bLine([drop[0] + 1.5, f1(out[1] + 12)], [drop[0] + 1.5, f1(drop[1] - 2)], "stroke:#555;stroke-width:1")}`;
      const labels = `${bText(A(aw * .5, ad * .5, ah)[0], A(aw * .5, ad * .5, ah)[1] + 22, "가")}${bText(boxB.E[0] + 6, boxB.E[1] + 20, "나", "start")}${bArc(boxA.A, A(0, 0, d.initial), `${d.initial}cm`, 1)}${bArc(boxA.A, boxA.B, `${aw}cm`, -1)}${bArc(A(0, 0, d.initial), A(0, ad, d.initial), `${ad}cm`, -1, 5)}${bArc(boxB.A, boxB.B, `${bw}cm`, -1)}${bArc(boxB.B, boxB.C, "", -1)}${bText(boxB.C[0] + 8, boxB.C[1] + 8, `${bd}cm`, "start")}`;
      return bookWrap("flow-equal-height", [...d.aSides, ...d.bSides, d.initial, d.inflow, d.transfer, d.time, d.final], "가 그릇과 나 그릇 사이의 물 이동", Math.max(boxB.C[0], boxA.G[0]) + 46, by + 34, `${bWater(A, 0, aw, ad, d.initial)}${boxA.markup}${boxB.markup}${tap1}${tap2}${labels}`, ["solid-tank", "water-surface", "transfer-flow"]);
    },
    // Mission 1: 원본은 식 한 줄이며 답 자리는 괄호이다.
    "mission-1": d => bookWrap("unit-conversion", [d.expression, d.answer], "부피 단위 계산식", 360, 40, `<text x="180" y="26" text-anchor="middle" style="${BK.text};font-size:17px;dominant-baseline:auto;white-space:pre" data-visual-element="unit-expression">${esc(d.expression.replace(/ - /g, " − "))} = (          )mL</text>`, ["unit-expression"]),
    // Mission 2: 두께가 있는 회색 그릇(윗면 테두리와 안쪽 벽), 4cm·24cm·18cm·38cm.
    "mission-2": d => {
      const t = d.thickness, s = bFit(d.width, d.depth, d.height, 230, 150), ox = 58, oy = 20 + (d.height + d.depth * .36) * s, P = bp(ox, oy, s);
      const front = bPoly([P(0, 0, 0), P(d.width, 0, 0), P(d.width, 0, d.height), P(0, 0, d.height)], BK.solid, "front-wall-thickness");
      const side = bPoly([P(d.width, 0, 0), P(d.width, d.depth, 0), P(d.width, d.depth, d.height), P(d.width, 0, d.height)], BK.solidSide, "right-wall-thickness");
      const top = bPoly([P(0, 0, d.height), P(d.width, 0, d.height), P(d.width, d.depth, d.height), P(0, d.depth, d.height)], BK.solidTop, "side-wall-thickness");
      const iA = P(t, t, d.height), iB = P(d.width - t, t, d.height), iC = P(d.width - t, d.depth - t, d.height), iD = P(t, d.depth - t, d.height);
      const opening = bPoly([iA, iB, iC, iD], "fill:#ececec;stroke:#222;stroke-width:1.1", "inner-opening");
      const innerLeft = bPoly([iA, iD, [iD[0], iA[1]]], "fill:#b3b3b3;stroke:#222;stroke-width:1", "left-wall-thickness");
      const tag = [P(0, 0, d.height)[0] - 4, P(0, d.depth * .7, d.height)[1] - 6];
      const content = `${front}${side}${top}${opening}${innerLeft}${bText(tag[0], tag[1], `${t}cm`, "end")}${bLine([tag[0] + 2, tag[1] - 5], [f1((P(0, 0, d.height)[0] + iA[0]) / 2 + 4), f1(P(0, t * .5, d.height)[1])], "stroke:#444;stroke-width:1")}${bArc(P(d.width, d.depth, 0), P(d.width, d.depth, d.height), `${d.height}cm`, -1)}${bArc(P(d.width, 0, 0), P(d.width, d.depth, 0), `${d.depth}cm`, -1)}${bArc(P(0, 0, 0), P(d.width, 0, 0), `${d.width}cm`, -1)}`;
      return bookWrap("wall-thickness", [d.width, d.depth, d.height, d.thickness, d.answer], "두께가 있는 직육면체 그릇", ox + (d.width + d.depth * .5) * s + 52, oy + 32, `<g data-visual-element="solid-tank">${content}</g>`, ["solid-tank", "side-wall-thickness", "inner-opening"]);
    },
    // Mission 3: 왼쪽은 물을 부은 수조(ㄱㄴ은 왼쪽 아래 깊이 모서리), ⇨, 오른쪽은 ㄱㄴ을 중심으로 45° 기울인 모습.
    "mission-3": d => {
      const level = d.height * d.ratioNumerator / d.ratioDenominator;
      const s = bFit(d.width, d.depth, d.height, 110, 160), ox = 50, oy = 22 + (d.height + d.depth * .36) * s, P = bp(ox, oy, s);
      const box = bBox(P, d.width, d.depth, d.height);
      const left = `${bWater(P, 0, d.width, d.depth, level)}${box.markup}${bText(box.A[0] - 8, box.A[1] + 14, "ㄱ", "end")}${bText(box.D[0] - 6, box.D[1] + 4, "ㄴ", "end")}${bArc(box.A, box.E, `${d.height}cm`, 1)}${bArc(box.A, box.B, `${d.width}cm`, -1)}${bArc(box.B, box.C, `${d.depth}cm`, -1)}`;
      // 기울인 모습: 앞면을 ㄱ을 중심으로 45° 돌리고, 물은 가장 낮은 입구 모서리 높이까지 수평으로 남는다.
      const c = Math.SQRT1_2, k = s, pivot = [box.C[0] + 92 + d.height * c * k, oy - 4];
      const rot = ([u, v]) => [u * c - v * c, u * c + v * c];
      const toScreen = ([x, y]) => [f1(pivot[0] + x * k), f1(pivot[1] - y * k)];
      const off = [d.depth * .5 * k, -d.depth * .36 * k];
      const shift = q => [f1(q[0] + off[0]), f1(q[1] + off[1])];
      const fm = [[0, 0], [d.width, 0], [d.width, d.height], [0, d.height]].map(rot);
      const yl = Math.min(fm[2][1], fm[3][1]);
      const clip = [];
      fm.forEach((a, i) => { const b = fm[(i + 1) % 4]; if (a[1] <= yl + 1e-9) clip.push(a); if ((a[1] - yl) * (b[1] - yl) < 0) { const tt = (yl - a[1]) / (b[1] - a[1]); clip.push([a[0] + (b[0] - a[0]) * tt, yl]); } });
      const front = fm.map(toScreen), back = front.map(shift), waterFront = clip.map(toScreen);
      const surface = waterFront.filter((q, i) => Math.abs(clip[i][1] - yl) < 1e-6);
      const score = q => -q[0] * .5 + q[1] * .36;
      const hiddenIndex = front.map(score).reduce((best, value, i, all) => value > all[best] ? i : best, 0);
      const edges = [0, 1, 2, 3].map(i => bLine(front[i], front[(i + 1) % 4])).join("")
        + [0, 1, 2, 3].map(i => bLine(back[i], back[(i + 1) % 4], i === hiddenIndex || (i + 1) % 4 === hiddenIndex ? BK.hidden : BK.edge)).join("")
        + [0, 1, 2, 3].map(i => bLine(front[i], back[i], i === hiddenIndex ? BK.hidden : BK.edge)).join("");
      const waterTop = surface.length === 2 ? bPoly([surface[0], surface[1], shift(surface[1]), shift(surface[0])], BK.waterTop, "tilted-water-surface") : "";
      const tilted = `<g data-visual-element="tilted-solid">${bPoly(waterFront, BK.water, "tilted-water")}${waterTop}${edges}</g>${bLine([pivot[0] - 70, pivot[1]], [pivot[0] + 70, pivot[1]], BK.edge, "bottom-contact")}<path d="M${f1(pivot[0] - 22)} ${pivot[1]} A22 22 0 0 1 ${f1(pivot[0] - 22 * c)} ${f1(pivot[1] - 22 * c)}" style="fill:none;stroke:#222;stroke-width:1"/>${bText(pivot[0] - 30, pivot[1] - 6, "45°", "end")}`;
      const arrowX = (box.C[0] + pivot[0] - d.height * c * k) / 2;
      return bookWrap("tilted-spill", [d.height, d.width, d.depth, d.ratioNumerator, d.ratioDenominator, d.answer], "물을 부은 수조와 45° 기울인 수조", Math.max(...back.map(q => q[0]), ...front.map(q => q[0])) + 16, oy + 34, `${left}${bText(arrowX, (box.A[1] + box.G[1]) / 2 + 6, "⇨")}${tilted}`, ["solid-tank", "water-surface", "tilted-solid", "bottom-contact"]);
    },
    // Mission 4: 정육면체 그릇에 물 10cm(회색), 위에서 돌을 넣는 굵은 화살표.
    "mission-4": d => {
      const s = bFit(d.width, d.depth, d.height, 150, 150), ox = 48, oy = 70 + (d.height + d.depth * .36) * s, P = bp(ox, oy, s);
      const box = bBox(P, d.width, d.depth, d.height);
      const target = P(d.width * .55, d.depth * .5, d.height + 1), stone = [target[0] + 46, target[1] - 44];
      const content = `${bWater(P, 0, d.width, d.depth, d.water)}${box.markup}${bStone(stone[0], stone[1], 14, BK.dark)}<path d="M${f1(stone[0] - 22)} ${f1(stone[1] - 4)} Q${f1(target[0] - 2)} ${f1(stone[1] - 6)} ${target[0]} ${f1(target[1] - 10)}" style="fill:none;stroke:#222;stroke-width:3" data-visual-element="submerge-arrow"/>${bArrowHead([target[0], target[1] - 4], [target[0], target[1] - 20])}`
        + `${bArc(box.C, box.G, `${d.height}cm`, -1)}${bArc(box.A, box.B, `${d.width}cm`, -1)}${bArc(box.B, box.C, `${d.depth}cm`, -1)}`;
      return bookWrap("submerged-stone", [d.width, d.depth, d.height, d.water, d.stone, d.answer], "물이 든 그릇과 넣을 돌", Math.max(box.G[0] + 52, stone[0] + 20), oy + 34, content, ["solid-tank", "water-surface", "stone-object", "submerge-arrow"]);
    },
    // Mission 5: 물 12cm가 든 물통에 진한 직육면체 막대를 세운 모습, 바닥 16cm·15cm.
    "mission-5": d => {
      const H = d.water * 2 + 4, s = bFit(d.width, d.depth, H + 6, 140, 190), ox = 40, oy = 16 + (H + 6 + d.depth * .36) * s, P = bp(ox, oy, s);
      const box = bBox(P, d.width, d.depth, H);
      const rod = bSolid(P, [(d.width - d.rodWidth) / 2, (d.depth - d.rodDepth) / 2, 0], [d.rodWidth, d.rodDepth, H + 6], "rectangular-rod-solid", [BK.dark, "fill:#222;stroke:#111;stroke-width:1.2", "fill:#555;stroke:#111;stroke-width:1.2"]);
      const content = `${bWater(P, 0, d.width, d.depth, d.water)}${rod}${box.markup}${bArc(box.A, box.B, `${d.width}cm`, -1)}${bArc(box.B, box.C, `${d.depth}cm`, -1)}`;
      return bookWrap("rectangular-rod", [d.width, d.depth, d.water, d.rodWidth, d.rodDepth, d.answer], "물통에 세운 직육면체 막대", box.C[0] + 52, oy + 34, content, ["solid-tank", "water-surface", "rectangular-rod-solid"]);
    },
    // Mission 6: 칸막이로 15cm·25cm 두 칸으로 나눈 그릇, 두 칸 모두 물(오른쪽 9cm).
    "mission-6": d => {
      const depth = d.volume / (d.right * d.shownHeight), leftH = d.volume / (d.left * depth), W = d.left + d.right, H = Math.ceil(Math.max(leftH, d.shownHeight) + 5);
      const s = bFit(W, depth, H, 270, 150), ox = 20, oy = 16 + (H + depth * .36) * s, P = bp(ox, oy, s);
      const box = bBox(P, W, depth, H);
      const plane = bPoly([P(d.left, 0, 0), P(d.left, depth, 0), P(d.left, depth, H), P(d.left, 0, H)], "fill:#e4e4e4;stroke:#222;stroke-width:1", "divider-plane");
      const content = `${bWater(P, 0, d.left, depth, leftH)}${bWater(P, d.left, W, depth, d.shownHeight)}${plane}${box.markup}${bArc(P(0, 0, 0), P(d.left, 0, 0), `${d.left}cm`, -1)}${bArc(P(d.left, 0, 0), P(W, 0, 0), `${d.right}cm`, -1)}${bArc(box.B, P(W, 0, d.shownHeight), `${d.shownHeight}cm`, -1)}`;
      return bookWrap("partitioned-tank", [d.volume, d.left, d.right, d.shownHeight, d.answerNumerator || d.answer, d.answerDenominator || 1], "칸막이가 있는 그릇", box.G[0] + 46, oy + 32, content, ["solid-tank", "divider-plane", "water-surface"]);
    }
  };

  const render = (kind, data, solved, answer) => {
    if (!solved && bookFigures[kind]) return bookFigures[kind](data);
    if (kind.startsWith("exploration-1")) return tiltedSvg(data, "segment", solved, answer);
    if (kind.startsWith("exploration-2")) return tiltedSvg(data, "restored", solved, answer);
    if (kind.startsWith("exploration-3")) return tiltedSvg(data, "sealed", solved, answer);
    if (kind === "example-1") return overflowSvg(data, solved, answer);
    if (kind === "example-2") return equalSvg(data, solved, answer);
    if (kind === "example-3") return rodSvg(data, solved, answer);
    if (kind === "example-4") return flowSvg(data, solved, answer);
    if (kind === "mission-1") return unitSvg(data, solved, answer);
    if (kind === "mission-2") return thickSvg(data, solved, answer);
    if (kind === "mission-3") return spillSvg(data, solved, answer);
    if (kind === "mission-4") return stoneSvg(data, solved, answer);
    if (kind === "mission-5") return displacementSvg(data, solved, answer);
    return partitionSvg(data, solved, answer);
  };

  const keyById = new Map(ids.map(id => [id, id.split("-e4-")[1]]));
  const generator = ({ rng, level, variant = 0 }) => {
    if (!Number.isInteger(variant) || variant < 0 || variant >= ids.length) throw new Error("6-1 부피 활용 원문 유형 번호가 잘못되었습니다.");
    const sourceItemId = ids[variant];
    const kind = keyById.get(sourceItemId);
    const poolIndex = Math.floor(rng() * 3);
    const difficulty = ["심화 쉬움", "심화 기준", "심화 어려움"][level] || "심화 기준";
    const hint = level === 0 ? `<p class="question-step" data-step-evidence="guided">먼저 그림의 물이 차 있는 부분과 빈 부분의 부피를 나누어 보세요.</p>` : "";
    const challenge = level === 2 ? `<p class="question-step source61-volume-e4-challenge" data-step-evidence="independent-reasoning">단위를 맞춘 뒤, 그림에서 같은 물을 다른 모양으로 세는 과정을 식으로 나타내 보세요.</p>` : "";
    const make = (prompt, answer, solution, data, values) => {
      const answerText = typeof answer === "string" ? answer : String(answer);
      const problemVisual = render(kind, data, false, answerText);
      const answerVisual = render(kind, data, true, answerText);
      const evidence = `<span hidden data-source61-volume-e4-kind="${esc(kind)}" data-source-item="${sourceItemId}" data-pool-index="${poolIndex}" data-values="${esc(values.join(","))}" data-difficulty="${esc(difficulty)}"></span>`;
      return result(`${prompt}${hint}${challenge}${problemVisual}${evidence}`, answerText, solution, { answerVisual: `<div class="verified-answer-diagram source61-volume-e4-answer" data-answer-source="${sourceItemId}" data-verified-pool-index="${poolIndex}">${answerVisual}</div>`, poolIndex, sourceItemId });
    };

    const tiltIntro = "직육면체 모양의 수조 ㉮에 물을 가득 담은 후 ㉮의 수조를 모서리 ㄱㄴ이 바닥에 닿게 한 다음 45°만큼 기울인 모양을 옆에서 보았더니 ㉯와 같은 모양이 되었습니다.";
    const tiltSegmentStep = d => `㉯에서 물의 겉면 ㅂㅈ은 바닥과 평행하고 변 ㅂㅅ과 변 ㅅㅈ은 바닥과 45°를 이루므로 삼각형 ㅂㅅㅈ은 직각이등변삼각형입니다. 따라서 ㅅㅈ=ㅂㅅ=ㄴㄷ=${d.width}cm이고, ㅈㄷ=${d.height}-${d.width}=${d.segment}cm입니다.`;
    const tiltVolumeStep = d => `남은 물은 밑면이 사다리꼴 ㄴㄷㅈㅂ이고 높이가 ㄱㄴ=${d.depth}cm인 각기둥 모양이므로 물의 부피는 (${d.height}+${d.segment})×${d.width}÷2×${d.depth}=${(d.segment + d.height) * d.width / 2 * d.depth}${units.volume}입니다.`;
    if (kind === "exploration-1") {
      const d = pools.tilt[poolIndex];
      return make(`${tiltIntro} ㉯에서 선분 ㅈㄷ의 길이를 구하세요.`, `${d.segment}cm`, tiltSegmentStep(d), d, [d.depth, d.width, d.height, d.segment]);
    }
    if (kind === "exploration-2") {
      const d = pools.tilt[poolIndex];
      const volume = (d.segment + d.height) * d.width / 2 * d.depth;
      return make(`${tiltIntro} ㉯ 모양에서 다시 처음 상태와 같이 밑면 ㄱㄴㄷㄹ을 바닥에 닿게 한다면 물의 높이는 몇 cm가 됩니까?`, `${d.restored}cm`, `${tiltSegmentStep(d)} ${tiltVolumeStep(d)} 밑면 ㄱㄴㄷㄹ의 넓이는 ${d.depth}×${d.width}=${d.depth * d.width}${units.area}이므로 물의 높이는 ${volume}÷${d.depth * d.width}=${d.restored}cm입니다.`, d, [d.segment, d.height, d.width, d.depth, volume, d.restored]);
    }
    if (kind === "exploration-3") {
      const d = pools.tilt[poolIndex];
      const volume = (d.segment + d.height) * d.width / 2 * d.depth;
      const answer = mixedFractionText(d.sealedNumerator, d.sealedDenominator);
      return make(`${tiltIntro} ㉯ 수조에서 입구인 면 ㅁㅂㅅㅇ을 빈틈없이 막은 다음 면 ㄱㄴㅂㅁ을 바닥에 놓으면 물의 높이는 몇 cm가 됩니까?`, `${answer}cm`, `${tiltSegmentStep(d)} ${tiltVolumeStep(d)} 면 ㄱㄴㅂㅁ의 넓이는 ${d.depth}×${d.height}=${d.depth * d.height}${units.area}이므로 물의 높이는 ${volume}÷${d.depth * d.height}=${mixedFractionMarkup(d.sealedNumerator, d.sealedDenominator)}cm입니다.`, d, [d.segment, d.height, d.width, d.depth, volume, d.sealedNumerator, d.sealedDenominator]);
    }
    if (kind === "example-1") {
      const d = pools.overflow[poolIndex];
      const headspace = d.width * d.depth * (d.height - d.water);
      return make(`안치수가 오른쪽 그림과 같은 직육면체 모양의 어항이 있습니다. 이 어항에 물을 ${d.water}cm 높이만큼 부은 후 돌을 완전히 잠기도록 넣었더니 ${d.overflow / 1000}L의 물이 흘러넘쳤습니다. 이 돌의 부피는 몇 ${units.volume}입니까?`, `${num(d.answer)}${units.volume}`, `물 위의 빈 공간은 ${d.width}×${d.depth}×(${d.height}-${d.water})=${headspace}${units.volume}입니다. 흘러넘친 물 ${d.overflow / 1000}L는 ${d.overflow}${units.volume}이므로 돌의 부피는 ${headspace}+${d.overflow}=${d.answer}${units.volume}입니다.`, d, [d.width, d.depth, d.height, d.water, d.overflow, headspace, d.answer]);
    }
    if (kind === "example-2") {
      const d = pools.equal[poolIndex];
      const denominator = d.answerDenominator || 1;
      const answerNumerator = d.answerNumerator || d.answer;
      const answer = mixedFractionText(answerNumerator, denominator);
      return make(`안치수가 오른쪽 그림과 같은 직육면체 모양의 수조에 칸막이를 두 군데에 세웠습니다. 칸막이에 의해 나뉜 세 부분에 같은 양의 물을 넣었더니 물의 높이가 각각 ${d.heights.map(h => `${h}cm`).join(", ")}가 되었습니다. 칸막이를 빼내면 물의 높이는 몇 cm가 되는지 구하세요. (단, 칸막이의 두께는 생각하지 않습니다.)`, `${answer}cm`, `각 칸의 물의 양을 1이라고 하면 세 칸의 밑면 넓이는 각각 ${fractionMarkup(1, d.heights[0])}, ${fractionMarkup(1, d.heights[1])}, ${fractionMarkup(1, d.heights[2])}입니다. 칸막이를 빼면 물의 양은 3이고 밑면 넓이는 세 칸의 합이므로 높이는 3÷(${fractionMarkup(1, d.heights[0])}+${fractionMarkup(1, d.heights[1])}+${fractionMarkup(1, d.heights[2])})=${mixedFractionMarkup(answerNumerator, denominator)}cm입니다.`, d, [...d.heights, answerNumerator, denominator]);
    }
    if (kind === "example-3") {
      const d = pools.rod[poolIndex];
      const volume = d.width * d.depth * d.water;
      const open = d.width * d.depth - d.rod * d.rod;
      const answer = mixedFractionText(d.numerator, d.denominator);
      return make(`안치수가 오른쪽과 같은 직육면체 모양의 그릇에 [그림 1]과 같이 물이 들어 있습니다. 이 그릇에 직육면체 모양의 막대를 밑면이 바닥에 닿도록 [그림 2]와 같이 세웠습니다. 막대를 세운 후의 물의 높이는 몇 cm인지 구하세요.`, `${answer}cm`, `풀이 기준: [그림 2]에 ${d.rod}cm만 적혀 있으므로 막대의 밑면은 한 변이 ${d.rod}cm인 정사각형으로 봅니다. 처음 물의 부피는 ${d.width}×${d.depth}×${d.water}=${volume}${units.volume}입니다. 막대를 세운 뒤 물이 차는 밑면은 ${d.width}×${d.depth}-${d.rod}×${d.rod}=${open}${units.area}이므로 물의 높이는 ${volume}÷${open}=${mixedFractionMarkup(d.numerator, d.denominator)}cm입니다.`, d, [d.width, d.depth, d.height, d.water, d.rod, volume, open, d.numerator, d.denominator]);
    }
    if (kind === "example-4") {
      const d = pools.flow[poolIndex];
      const aRise = (d.inflow - d.transfer) / d.a;
      const bRise = d.transfer / d.b;
      const gap = bRise - aRise;
      return make(`오른쪽 그림에서 가 그릇에는 ${d.initial}cm의 물이 차 있는 상태에서 1분에 ${d.inflow / 1000}L씩 물이 들어오고 있으며, 동시에 가 그릇에서 나 그릇으로 1분에 ${d.transfer / 1000}L씩 물이 흘러내립니다. 두 그릇의 물의 높이가 같아질 때, 높이는 몇 cm가 됩니까?`, `${d.final}cm`, `가 그릇의 밑면 넓이는 ${d.aSides[0]}×${d.aSides[1]}=${d.a}${units.area}이고, 1분에 ${d.inflow}-${d.transfer}=${d.inflow - d.transfer}${units.volume}씩 물이 늘어나므로 1분에 ${d.inflow - d.transfer}÷${d.a}=${aRise}cm씩 높아집니다. 나 그릇의 밑면 넓이는 ${d.bSides[0]}×${d.bSides[1]}=${d.b}${units.area}이므로 1분에 ${d.transfer}÷${d.b}=${bRise}cm씩 높아집니다. 처음 높이의 차 ${d.initial}cm가 1분에 ${bRise}-${aRise}=${gap}cm씩 줄어들므로 ${d.initial}÷${gap}=${d.time}분 뒤 높이가 같아지고, 그때 높이는 ${d.initial}+${aRise}×${d.time}=${d.final}cm입니다.`, d, [...d.aSides, ...d.bSides, d.initial, d.inflow, d.transfer, aRise, bRise, d.time, d.final]);
    }
    if (kind === "mission-1") {
      const d = pools.units[poolIndex];
      const answer = `${num(d.answer)}mL`;
      return make(`다음 □ 안에 알맞은 수를 써넣으세요.`, answer, `1m³=1,000,000mL, 1cm³=1mL, 1dL=100mL, 1L=1,000mL이므로 ${d.converted}=${num(d.answer)}입니다. 따라서 □ 안에 알맞은 수는 ${num(d.answer)}입니다.`, d, [d.expression, d.converted, d.answer]);
    }
    if (kind === "mission-2") {
      const d = pools.thick[poolIndex];
      const innerW = d.width - 2 * d.thickness;
      const innerD = d.depth - 2 * d.thickness;
      const innerH = d.height - d.thickness;
      const answer = `${decimalLiters(d.answer)}L`;
      return make(`다음 그림과 같이 두께가 ${d.thickness}cm인 그릇에 물을 가득 채우면 물은 몇 L입니까?`, answer, `옆면의 두께는 양쪽에서 빼고 바닥의 두께는 한 번 뺍니다. 그릇의 안쪽은 (${d.width}-2×${d.thickness})×(${d.depth}-2×${d.thickness})×(${d.height}-${d.thickness})=${innerW}×${innerD}×${innerH}=${num(d.answer)}${units.volume}입니다. 1L=1,000${units.volume}이므로 물은 ${decimalLiters(d.answer)}L입니다.`, d, [d.width, d.depth, d.height, d.thickness, innerW, innerD, innerH, d.answer]);
    }
    if (kind === "mission-3") {
      const d = pools.spill[poolIndex];
      const initial = d.height * d.width * d.depth * d.ratioNumerator / d.ratioDenominator;
      const remaining = (d.height * d.width - d.width * d.width / 2) * d.depth;
      const answer = `${num(d.answer)}mL`;
      return make(`안치수가 아래 왼쪽과 같은 직육면체 모양의 수조에 물을 전체의 ${fractionMarkup(d.ratioNumerator, d.ratioDenominator)}만큼 부었습니다. 이 수조를 선분 ㄱㄴ을 중심으로 45° 기울였더니 물이 쏟아졌습니다. 쏟아진 물의 양은 몇 mL입니까?`, answer, `처음 물은 ${d.width}×${d.depth}×${d.height}×${fractionMarkup(d.ratioNumerator, d.ratioDenominator)}=${initial}${units.volume}입니다. 선분 ㄱㄴ(${d.depth}cm)을 중심으로 45° 기울이면 ㄱㄴ에 수직인 단면(가로 ${d.width}cm, 높이 ${d.height}cm)에서 물이 없는 부분은 두 변이 ${d.width}cm인 직각이등변삼각형이므로 남은 물은 (${d.height}×${d.width}-${d.width}×${d.width}÷2)×${d.depth}=${remaining}${units.volume}입니다. 쏟아진 물은 ${initial}-${remaining}=${d.answer}${units.volume}이므로 ${num(d.answer)}mL입니다.`, d, [d.height, d.width, d.depth, initial, remaining, d.answer]);
    }
    if (kind === "mission-4") {
      const d = pools.stone[poolIndex];
      const initial = d.width * d.depth * d.water;
      const answer = `${d.answer}cm`;
      return make(`안치수가 다음 그림과 같은 그릇에 물이 ${d.water}cm 높이만큼 들어 있습니다. 이 그릇에 부피가 ${d.stone}${units.volume}인 돌을 완전히 잠기도록 넣으면 물의 높이는 몇 cm가 됩니까?`, answer, `처음 물의 양은 ${d.width}×${d.depth}×${d.water}=${initial}${units.volume}입니다. 돌을 넣은 뒤 물과 돌의 부피는 ${initial}+${d.stone}=${initial + d.stone}${units.volume}이므로 물의 높이는 ${initial + d.stone}÷(${d.width}×${d.depth})=${d.answer}cm입니다. 그릇의 높이 ${d.height}cm보다 낮으므로 물은 넘치지 않습니다.`, d, [d.width, d.depth, d.height, d.water, d.stone, initial, d.answer]);
    }
    if (kind === "mission-5") {
      const d = pools.displacement[poolIndex];
      const initial = d.width * d.depth * d.water;
      const open = d.width * d.depth - d.rodWidth * d.rodDepth;
      return make(`오른쪽과 같이 직육면체 모양의 물통에 물을 ${d.water}cm 높이만큼 넣은 후 가로가 ${d.rodWidth}cm, 세로가 ${d.rodDepth}cm인 직육면체 모양의 나무 막대를 세웠습니다. 물의 높이는 몇 cm가 되는지 구하세요.`, `${d.answer}cm`, `물의 부피는 ${d.width}×${d.depth}×${d.water}=${initial}${units.volume}입니다. 막대를 세운 뒤 물이 차는 밑면은 ${d.width}×${d.depth}-${d.rodWidth}×${d.rodDepth}=${open}${units.area}이므로 물의 높이는 ${initial}÷${open}=${d.answer}cm입니다.`, d, [d.width, d.depth, d.water, d.rodWidth, d.rodDepth, initial, open, d.answer]);
    }
    const d = pools.partition[poolIndex];
    const depth = d.volume / (d.right * d.shownHeight);
    const totalVolume = d.volume * 2;
    const totalBase = (d.left + d.right) * depth;
    const answerNumerator = d.answerNumerator || d.answer;
    const answerDenominator = d.answerDenominator || 1;
    return make(`안치수가 다음 그림과 같은 직육면체 모양의 그릇에 칸막이를 밑면에 수직이 되도록 넣고 두 부분에 ${d.volume / 1000}L씩의 물을 각각 부었습니다. 그릇에 넣은 칸막이를 빼내면, 물의 높이는 몇 cm가 됩니까? (단, 칸막이의 두께는 생각하지 않습니다.)`, `${mixedFractionText(answerNumerator, answerDenominator)}cm`, `${d.volume / 1000}L=${d.volume}${units.volume}입니다. 가로 ${d.right}cm인 부분의 물의 높이가 ${d.shownHeight}cm이므로 그릇의 세로는 ${d.volume}÷(${d.right}×${d.shownHeight})=${depth}cm입니다. 전체 물의 양은 ${d.volume}×2=${totalVolume}${units.volume}, 전체 밑면은 (${d.left}+${d.right})×${depth}=${totalBase}${units.area}이므로 높이는 ${totalVolume}÷${totalBase}=${mixedFractionMarkup(answerNumerator, answerDenominator)}cm입니다.`, d, [d.volume, d.left, d.right, d.shownHeight, depth, totalVolume, totalBase, answerNumerator, answerDenominator]);
  };

  const originalKey = api.generatorKey;
  const originalGenerate = api.generate;
  api.generatorKey = type => type?.generatorKey === "sourceGrade6VolumeE4" ? "sourceGrade6VolumeE4" : originalKey(type);
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    if (type?.generatorKey !== "sourceGrade6VolumeE4") return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
    const rng = (() => {
      let state = seed >>> 0;
      return () => {
        state = Math.imul(state ^ state >>> 15, 1 | state) + 0x6D2B79F5 | 0;
        let value = Math.imul(state ^ state >>> 7, 61 | state) ^ state;
        return ((value ^ value >>> 14) >>> 0) / 4294967296;
      };
    })();
    const level = Math.max(0, Math.min(2, 1 + difficultyOffset));
    const resolvedVariant = Number.isInteger(type?.variant) ? type.variant : variant;
    return { ...generator({ rng, level, variant: resolvedVariant }), generator: "sourceGrade6VolumeE4" };
  };
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
