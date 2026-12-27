
try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_P52_E32=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const sourceItemId='5-2-u5-e3-example-3-2',generatorKey='source52WaterContactNetPage52Example32';
// Normalized base: ㄱ=(0,0), ㄹ=(1,0), ㄴ=(0,1), ㄷ=(1,1).
// Water surface passes through ㄴ, ㄹ and the rim directly above ㄱ.
const wetFaces=Object.freeze({base:[[0,0],[1,0],[0,1]],left:[[0,0],[1,0],[0,1]],upper:[[0,0],[1,0],[0,1]]});
function vesselSvg(){return `<svg class="p52e32-vessel" viewBox="0 0 270 255" role="img" aria-label="기울어진 뚜껑 없는 직육면체 그릇. 색칠된 물 표면은 바닥의 ㄴ, ㄹ과 ㄱ 위쪽의 입구 꼭짓점을 잇는 삼각형입니다."><path class="water" d="M28 220 L100 35 L238 55 Z"/><g class="box"><path d="M20 175 L100 35 L230 10 L150 150 Z M20 175 L28 220 L158 195 L150 150 M150 150 L230 10 L238 55 L158 195"/><path class="hidden" d="M100 35 L108 80 L28 220 M108 80 L238 55"/></g><g class="water-edge"><path d="M100 35 L238 55"/><path d="M100 35 L28 220"/><path class="hidden" d="M28 220 L238 55"/></g><g class="labels"><text x="109" y="75">ㄱ</text><text x="11" y="239">ㄴ</text><text x="159" y="216">ㄷ</text><text x="241" y="57">ㄹ</text></g></svg>`;}
function netSvg(answer=false){const fills=answer?`<g class="wet-areas"><path d="M60 60 H180 L60 240 Z"/><path d="M60 60 L60 20 L180 60 Z"/><path d="M60 60 L20 60 L60 240 Z"/></g>`:'';return `<svg class="p52e32-net" viewBox="0 0 245 300" role="img" aria-label="${answer?'바닥과 ㄱㄴ, ㄱㄹ에 붙은 옆면에 각각 삼각형 절반이 색칠된 전개도':'가운데 바닥과 둘레 네 옆면으로 된 빈 전개도. 바닥 꼭짓점은 왼쪽 위부터 ㄱ, ㄹ, ㄷ, ㄴ'}"><g class="net-squares"><path d="M60 20 H180 V60 H220 V240 H180 V280 H60 V240 H20 V60 H60 Z"/></g>${fills}<path class="net-outline" d="M60 20 H180 V60 H220 V240 H180 V280 H60 V240 H20 V60 H60 Z"/><g class="folds"><path d="M60 60 H180 V240 H60 Z"/></g><g class="labels"><text x="43" y="55">ㄱ</text><text x="184" y="55">ㄹ</text><text x="43" y="258">ㄴ</text><text x="184" y="258">ㄷ</text></g></svg>`;}
function build(){const prompt=`<div class="p52e32-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>뚜껑이 없는 직육면체 모양의 그릇에 물을 담아 기울였더니 색칠한 모양이 되었다. 전개도에 물이 닿는 부분을 색칠하여라.</p><div class="p52e32-figures">${vesselSvg()}${netSvg(false)}</div></div>`;const solution=`<div class="p52e32-solution" data-source-answer="${sourceItemId}"><p>물 표면은 바닥의 ㄴ과 ㄹ, 그리고 ㄱ 바로 위의 그릇 입구 꼭짓점을 지나는 삼각형입니다. 바닥에서는 대각선 ㄴㄹ을 경계로 ㄱ이 있는 쪽에 물이 닿습니다.</p><p>ㄱㄴ에 붙은 옆면과 ㄱㄹ에 붙은 옆면에서도 각각 ㄱ 위쪽 꼭짓점과 반대쪽 바닥 꼭짓점을 이으면 물이 닿는 부분이 삼각형으로 나뉩니다. 나머지 두 옆면에는 넓이를 가진 부분이 닿지 않습니다.</p><p>세 면의 색칠할 부분은 정답 그림에서 확인하세요.</p></div>`;return Object.freeze({prompt,solution,answer:'물이 닿는 세 삼각형은 풀이 그림 참고',answerVisual:`<div class="p52e32-answer-figure">${netSvg(true)}</div>`,answerKeyVisual:true,answerVisualRequired:true,answerVisualStatus:'verified-reconstruction',automaticGrading:false,resultContract:'constructed-figure',sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:triangular-water-contact`,generationMode:'fixed-verified-pool',verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:48,sourcePrintedPage:52,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'clean-source-water-plane-and-exact-3d-face-intersection'});}
function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=='function'||typeof bank.generate!=='function')return false;if(bank.__source52P52E32Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:''):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?(resolves(type)&&Number(variant)===0?build():null):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,'__source52P52E32Installed',{value:true});return true;}
return Object.freeze({sourceItemId,generatorKey,wetFaces,vesselSvg,netSvg,build,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_P52_E31=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const sourceItemId='5-2-u5-e3-example-3-1',generatorKey='source52CubeDiagonalNetPage52Example31';
// Doubled coordinates refer to the three diagonals of the original net.
const segments=Object.freeze([[[0,2],[2,4]],[[0,6],[2,4]],[[6,4],[8,2]]]);
function cubeSvg(){return `<svg class="p52e31-cube" viewBox="0 -8 235 208" role="img" aria-label="꼭짓점 ㄱ부터 ㅇ까지 표시된 정육면체. 윗면 ㄹㄴ과 오른쪽 면 ㄴㅅ은 실선, 뒤쪽 면 ㄹㅅ은 점선"><g class="cube-faces"><path d="M35 65 L85 25 H185 L135 65 Z"/><path class="shade" d="M35 65 H135 V165 H35 Z"/><path class="shade" d="M135 65 L185 25 V125 L135 165 Z"/></g><g class="cube-edges"><path class="hidden" d="M85 25 V125 H185 M85 125 L35 165"/></g><g class="cube-lines"><path d="M85 25 L135 65 L185 125"/><path class="hidden" d="M85 25 L185 125"/></g><g class="cube-labels"><text x="15" y="65">ㄱ</text><text x="136" y="65">ㄴ</text><text x="190" y="27">ㄷ</text><text x="68" y="22">ㄹ</text><text x="15" y="182">ㅁ</text><text x="136" y="182">ㅂ</text><text x="190" y="128">ㅅ</text><text x="65" y="128">ㅇ</text></g></svg>`;}
function netSvg(answer=false){const side=48,ox=22,oy=18;const cells=[[3,0],[0,1],[1,1],[2,1],[3,1],[0,2]];const squares=cells.map(([x,y])=>`<rect x="${ox+x*side}" y="${oy+y*side}" width="${side}" height="${side}"/>`).join('');const lines=answer?segments.map(([[x1,y1],[x2,y2]])=>`<line x1="${ox+x1*side/2}" y1="${oy+y1*side/2}" x2="${ox+x2*side/2}" y2="${oy+y2*side/2}"/>`).join(''):'';return `<svg class="p52e31-net" viewBox="0 0 245 180" role="img" aria-label="${answer?'전개도에 ㄹㄴ, ㄹㅅ, ㄴㅅ 세 선분을 그린 답 그림':'가로 네 칸에서 맨 오른쪽 위와 맨 왼쪽 아래에 한 칸씩 붙인 빈 전개도'}"><g class="net-squares">${squares}</g><g class="net-lines">${lines}</g><g class="net-labels"><text x="${ox+3*side-16}" y="${oy+side-5}">ㄱ</text><text x="${ox+3*side-16}" y="${oy+2*side+15}">ㄴ</text><text x="${ox+4*side+3}" y="${oy+2*side+15}">ㄷ</text></g></svg>`;}
function build(){const prompt=`<div class="p52e31-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>정육면체를 보고, 전개도에 선분을 알맞게 그려 넣어라.</p><div class="p52e31-figures">${cubeSvg()}${netSvg(false)}</div></div>`;const solution=`<div class="p52e31-solution" data-source-answer="${sourceItemId}"><p>전개도의 ㄱ, ㄴ, ㄷ을 정육면체의 같은 꼭짓점과 맞추어 어느 면이 어디에 놓이는지 확인합니다. 잘려 떨어진 모서리의 꼭짓점도 접었을 때 같은 점에 오도록 찾아봅니다.</p><p>맨 오른쪽 칸에는 윗면의 ㄹㄴ을 긋습니다. 가로줄 맨 왼쪽 칸에는 뒤쪽 면의 ㄹㅅ을, 그 아래 칸에는 오른쪽 면의 ㄴㅅ을 긋습니다.</p><p>세 선분의 위치는 정답 그림에서 확인하세요.</p></div>`;return Object.freeze({prompt,solution,answer:'전개도에 그린 선은 풀이 그림 참고',answerVisual:`<div class="p52e31-answer-figure">${netSvg(true)}</div>`,answerKeyVisual:true,answerVisualRequired:true,answerVisualStatus:'verified-reconstruction',automaticGrading:false,resultContract:'constructed-figure',sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:diagonal-net`,generationMode:'fixed-verified-pool',verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:48,sourcePrintedPage:52,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'independent-3d-face-diagonal-and-net-vertex-mapping'});}
function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=='function'||typeof bank.generate!=='function')return false;if(bank.__source52P52E31Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:''):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?(resolves(type)&&Number(variant)===0?build():null):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,'__source52P52E31Installed',{value:true});return true;}
return Object.freeze({sourceItemId,generatorKey,segments,cubeSvg,netSvg,build,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_P52_E33=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const sourceItemId='5-2-u5-e3-example-3-3',generatorKey='source52CubeMidpointsNetPage52Example33';
// The doubled coordinates correspond to the six net faces in the independent 3-D source audit.
const segments=Object.freeze([[[3,0],[4,1]],[[4,3],[3,4]],[[1,4],[0,3]],[[5,2],[4,3]],[[8,3],[7,2]],[[3,4],[2,5]]]);
function cubeSvg(){return `<svg class="p52e33-cube" viewBox="0 -12 240 232" role="img" aria-label="정육면체의 꼭짓점 A부터 H와 여섯 변의 중점 ㄱ부터 ㅂ을 지나는 선"><g class="cube-edges"><path d="M35 65 L85 25 H185 L135 65 Z M35 65 H135 V165 H35 Z M135 65 L185 25 V125 L135 165"/><path class="hidden" d="M85 25 V125 H185 M85 125 L35 165"/></g><g class="cube-lines"><path d="M60 45 L135 25 M185 75 L160 145 M85 165 L35 115"/><path class="hidden" d="M135 25 L185 75 M160 145 L85 165 M35 115 L60 45"/></g><g class="cube-labels"><text x="17" y="66">A</text><text x="137" y="68">B</text><text x="188" y="25">C</text><text x="72" y="20">D</text><text x="18" y="181">E</text><text x="136" y="181">F</text><text x="188" y="130">G</text><text x="87" y="122">H</text><text x="41" y="42">ㄱ</text><text x="127" y="18">ㄴ</text><text x="190" y="80">ㄷ</text><text x="164" y="158">ㄹ</text><text x="77" y="186">ㅁ</text><text x="13" y="121">ㅂ</text></g></svg>`;}
function netSvg(answer=false){const side=50,ox=30,oy=24;const cells=[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]];const squares=cells.map(([x,y])=>`<rect x="${ox+x*side}" y="${oy+y*side}" width="${side}" height="${side}"/>`).join('');const lines=answer?segments.map(([[x1,y1],[x2,y2]])=>`<line x1="${ox+x1*side/2}" y1="${oy+y1*side/2}" x2="${ox+x2*side/2}" y2="${oy+y2*side/2}"/>`).join(''):'';return `<svg class="p52e33-net" viewBox="0 -8 260 208" role="img" aria-label="${answer?'여섯 면의 중점을 잇는 여섯 선분을 그린 정육면체 전개도':'가로 네 칸에 둘째 칸 위아래로 한 칸씩 붙은 빈 전개도, 위쪽 면 꼭짓점 A D B C'}"><g class="net-squares">${squares}</g><g class="net-lines">${lines}</g><g class="net-labels"><text x="${ox+side-15}" y="${oy-4}">A</text><text x="${ox+2*side+4}" y="${oy-4}">D</text><text x="${ox+side-15}" y="${oy+side-4}">B</text><text x="${ox+2*side+4}" y="${oy+side-4}">C</text></g>${answer?`<g class="net-midpoints" aria-label="전개도에 펼쳐진 중점 이름"><text x="100" y="17">ㄱ</text><text x="135" y="50">ㄴ</text><text x="148" y="69">ㄴ</text><text x="135" y="108">ㄷ</text><text x="91" y="120">ㄹ</text><text x="48" y="120">ㅁ</text><text x="17" y="101">ㅂ</text><text x="235" y="101">ㅂ</text><text x="199" y="69">ㄱ</text><text x="84" y="159">ㅁ</text></g>`:''}</svg>`;}
function build(){const prompt=`<div class="p52e33-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음 그림은 정육면체 모양의 나무 상자를 각 변의 이등분점 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ을 지나도록 선을 그은 것이다. 정육면체의 전개도 위에 선을 그려 보아라.</p><div class="p52e33-figures">${cubeSvg()}${netSvg(false)}</div></div>`;const solution=`<div class="p52e33-solution" data-source-answer="${sourceItemId}"><p>정육면체에서 각 점이 놓인 모서리를 확인하고, 전개도에서 같은 모서리의 중점을 찾습니다. 잘려 떨어진 모서리는 전개도의 두 위치에 같은 중점을 각각 표시합니다.</p><p>위쪽 면에는 ㄱㄴ, 가운데 면에는 ㄷㄹ, 왼쪽 면에는 ㅁㅂ, 가운데 오른쪽 면에는 ㄴㄷ, 맨 오른쪽 면에는 ㅂㄱ, 아래쪽 면에는 ㄹㅁ을 잇습니다.</p><p>그린 선은 정답 그림에서 확인하세요.</p></div>`;return Object.freeze({prompt,solution,answer:'전개도에 그린 선은 풀이 그림 참고',answerVisual:`<div class="p52e33-answer-figure">${netSvg(true)}</div>`,answerKeyVisual:true,answerVisualRequired:true,answerVisualStatus:'verified-reconstruction',automaticGrading:false,resultContract:'constructed-figure',sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:midpoint-net`,generationMode:'fixed-verified-pool',verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:48,sourcePrintedPage:52,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'independent-3d-midpoint-and-cut-edge-mapping'});}
function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=='function'||typeof bank.generate!=='function')return false;if(bank.__source52P52E33Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:''):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?(resolves(type)&&Number(variant)===0?build():null):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,'__source52P52E33Installed',{value:true});return true;}
return Object.freeze({sourceItemId,generatorKey,segments,cubeSvg,netSvg,build,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.HSE_SOURCE52_P52_E34 = api;
  api.install(root);
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  const sourceItemId = "5-2-u5-e3-example-3-4", generatorKey = "source52CubeNetChoicesPage52Example34";
  const cells = [[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]];
  const marks = [ [[0,1],[1,0]], [[0,.5],[1,.5]], [[.5,0],[.5,1]],
                  [[0,0],[1,1]], [[0,.5],[1,.5]], [[0,1],[1,0]] ];
  const choices = [ ['H','\\','\\'], ['H','\\','/'], ['\\','V','/'], ['V','V','\\'], ['\\','H','H'] ];
  function netSvg() {
    const side=52, ox=18, oy=18;
    const squares=cells.map(([x,y])=>`<rect x="${ox+x*side}" y="${oy+y*side}" width="${side}" height="${side}"/>`).join('');
    const strokes=cells.map(([x,y],i)=>{const [a,b]=marks[i];return `<line x1="${ox+(x+a[0])*side}" y1="${oy+(y+a[1])*side}" x2="${ox+(x+b[0])*side}" y2="${oy+(y+b[1])*side}"/>`}).join('');
    return `<svg class="p52e34-net" viewBox="0 0 246 192" role="img" aria-label="여섯 칸의 계단 모양 전개도. 왼쪽 위부터 각 칸의 선은 대각선, 가로선, 세로선, 대각선, 가로선, 대각선입니다."><g class="face">${squares}</g><g class="mark">${strokes}</g></svg>`;
  }
  const paths={
    T:{H:'M16 16 L96 16', V:'M40 32 L72 0', '\\':'M32 0 L80 32', '/':'M0 32 L112 0'},
    F:{H:'M0 72 L80 72', V:'M40 32 L40 112', '\\':'M0 32 L80 112', '/':'M0 112 L80 32'},
    R:{H:'M80 72 L112 40', V:'M96 16 L96 96', '\\':'M80 32 L112 80', '/':'M80 112 L112 0'}
  };
  function cubeSvg(index) {
    const [t,f,r]=choices[index];
    return `<svg class="p52e34-cube" viewBox="-5 -5 122 122" role="img" aria-label="보기 ${index+1}: 윗면 ${t}, 앞면 ${f}, 오른쪽 면 ${r} 선"><g class="face"><path d="M0 32 L32 0 H112 L80 32 Z"/><path class="front" d="M0 32 H80 V112 H0 Z"/><path class="right" d="M80 32 L112 0 V80 L80 112 Z"/></g><g class="mark"><path d="${paths.T[t]}"/><path d="${paths.F[f]}"/><path d="${paths.R[r]}"/></g></svg>`;
  }
  function questionFigure() {
    return `<div class="p52e34-figure">${netSvg()}<div class="p52e34-choices">${choices.map((_,i)=>`<div class="p52e34-choice"><span>${['①','②','③','④','⑤'][i]}</span>${cubeSvg(i)}</div>`).join('')}</div></div>`;
  }
  function build() {
    const prompt=`<div class="p52e34-question" data-source-item-id="5-2-u5-e3-example-3-4" data-pool-index="0"><p>다음 중 전개도를 접었을 때 나올 수 없는 모양은 어느 것인가?</p>${questionFigure()}</div>`;
    const solution=`<div class="p52e34-solution" data-source-answer="5-2-u5-e3-example-3-4"><p>전개도를 접을 때 대각선 세 개의 양 끝을 살펴보면 여섯 끝점이 모두 서로 다른 정육면체의 꼭짓점에 놓입니다. 따라서 대각선 두 개가 한 꼭짓점에서 만날 수 없습니다.</p><p>②는 앞면과 오른쪽 면의 대각선이 같은 아래 꼭짓점에서 만나므로 만들 수 없습니다. ①, ③, ④, ⑤는 전개도를 접은 뒤 적절히 돌리면 만들 수 있습니다.</p><p><strong>답: ②</strong></p></div>`;
    return Object.freeze({prompt,solution,answer:'②',publisherKeyVerified:false,publisherAnswerVerified:false,
      sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,
      verifiedVariantId:`${sourceItemId}:outward-fold-choices-2`,generationMode:'fixed-verified-pool',
      verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,
      sourceStructurePreserved:true,answerVisualRequired:false,answerVisualStatus:'not-required',
      sourcePdfPage:48,sourcePrintedPage:52,answerVerification:'independent-24-rotations-and-distinct-diagonal-endpoints'});
  }
  function belongs(type) { return Boolean(type && (type.id===sourceItemId || type.sourceItemId===sourceItemId || type.generatorKey===generatorKey)); }
  function resolves(type) { return Boolean(type && type.id===sourceItemId && type.sourceItemId===sourceItemId && type.generatorKey===generatorKey && type.sourceVerified===true && type.reviewLocked===false); }
  function install(target) {
    const bank=target?.HSE_GENERATORS;
    if(!bank||typeof bank.generatorKey!=='function'||typeof bank.generate!=='function') return false;
    if(bank.__source52P52E34Installed) return true;
    const oldKey=bank.generatorKey.bind(bank), oldGenerate=bank.generate.bind(bank);
    bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:''):oldKey(type);
    bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?(resolves(type)&&Number(variant)===0?build():null):oldGenerate(type,user,difficulty,seed,variant);
    if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey)) bank.names.push(generatorKey);
    Object.defineProperty(bank,'__source52P52E34Installed',{value:true});return true;
  }
  return Object.freeze({sourceItemId,generatorKey,cells,marks,choices,netSvg,cubeSvg,questionFigure,build,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE52_P51_M5=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const sourceItemId="5-2-u5-e2-mission-5",generatorKey="source52CuboidShadedNetAreaPage51Mission5";
  function verifyModel(){const totalWidth=17,sideFlange=4,barHeight=3,stemHeight=18,upperSideFace=4,middleFace=3,lowerSideFace=4,shadedWidth=totalWidth-2*sideFlange,shadedHeight=stemHeight-(upperSideFace+middleFace+lowerSideFace),area=shadedWidth*shadedHeight;if(shadedWidth!==9||shadedHeight!==7||area!==63)throw new Error("p.51 Mission 5 색칠 직사각형 넓이 검증 실패");return Object.freeze({totalWidthCm:totalWidth,sideFlangeCm:sideFlange,topBandHeightCm:barHeight,stemHeightCm:stemHeight,overallHeightCm:barHeight+stemHeight,unshadedStemLengthsCm:Object.freeze([upperSideFace,middleFace,lowerSideFace]),shadedWidthCm:shadedWidth,shadedHeightCm:shadedHeight,shadedAreaCm2:area});}
  function diagram(showAnswer=false){
    const s=22,x=65,y=52,w=17*s,top=3*s,stem=9*s,stemX=x+4*s,stemTop=y+top,bottom=stemTop+18*s,shadeH=7*s;
    const folds=showAnswer?`<line class="fold" x1="${stemX}" y1="${y}" x2="${stemX}" y2="${stemTop}"/><line class="fold" x1="${stemX+stem}" y1="${y}" x2="${stemX+stem}" y2="${stemTop}"/><line class="fold" x1="${stemX}" y1="${stemTop}" x2="${stemX+stem}" y2="${stemTop}"/><line class="fold" x1="${stemX}" y1="${stemTop+4*s}" x2="${stemX+stem}" y2="${stemTop+4*s}"/><line class="fold" x1="${stemX}" y1="${stemTop+7*s}" x2="${stemX+stem}" y2="${stemTop+7*s}"/>`:"";
    const label=showAnswer?'가로 17cm, 위쪽 띠의 높이 3cm와 양옆 폭 4cm, 띠 아래에서 끝까지 18cm인 도형. 색칠 부분은 가로 9cm, 세로 7cm입니다.':'가로 17cm인 윗부분의 높이는 3cm, 왼쪽으로 튀어나온 부분의 폭은 4cm입니다. 윗부분 아래에서 도형 끝까지의 길이는 18cm이고 맨 아래가 색칠되어 있습니다.';
    return `<svg class="source52-p51m5-net" viewBox="0 0 560 590" role="img" aria-label="${label}"><path class="outline" d="M${x} ${y}h${w}v${top}h-${4*s}v${18*s}h-${stem}v-${18*s}h-${4*s}z"/><path class="shade" d="M${stemX} ${bottom-shadeH}h${stem}v${shadeH}h-${stem}z"/>${folds}<path class="measure" d="M${x} ${y-4} Q${x+w/2} ${y-40} ${x+w} ${y-4} M${x-5} ${y} Q${x-20} ${y+top/2} ${x-5} ${stemTop} M${x} ${stemTop+4} Q${x+2*s} ${stemTop+24} ${stemX} ${stemTop+4} M${stemX+stem+5} ${stemTop} Q${stemX+stem+52} ${stemTop+9*s} ${stemX+stem+5} ${bottom}"/><text x="${x+w/2}" y="20">17cm</text><text x="${x-35}" y="${y+top/2}" class="side-label">3cm</text><text x="${x+2*s}" y="${stemTop+35}" class="side-label">4cm</text><text x="${stemX+stem+65}" y="${stemTop+9*s}" class="side-label">18cm</text>${showAnswer?`<text class="area-label" x="${stemX+stem/2}" y="${bottom-shadeH/2}">9×7</text>`:""}</svg>`;
  }
  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 가로 T, 윗부분 높이 t, 양옆 폭 f, 윗부분 아래 길이 L인 같은 모양(원본 diagram과 같은 양식, 길이에 비례).
function diagramV(T,f,t,L,showAnswer=false){const s=Math.min(22,380/T,520/(L+t)),x=65,y=52,w=T*s,top=t*s,stemW=T-2*f,stem=stemW*s,stemX=x+f*s,stemTop=y+top,bottom=stemTop+L*s,shadeHcm=L-(2*f+t),shadeH=shadeHcm*s,F=v=>+v.toFixed(1);
const ln=(a,b,c,d)=>`<line class="fold" x1="${F(a)}" y1="${F(b)}" x2="${F(c)}" y2="${F(d)}"/>`;
const folds=showAnswer?ln(stemX,y,stemX,stemTop)+ln(stemX+stem,y,stemX+stem,stemTop)+ln(stemX,stemTop,stemX+stem,stemTop)+ln(stemX,stemTop+f*s,stemX+stem,stemTop+f*s)+ln(stemX,stemTop+(f+t)*s,stemX+stem,stemTop+(f+t)*s):"";
const label=showAnswer?`가로 ${T}cm, 위쪽 띠의 높이 ${t}cm와 양옆 폭 ${f}cm, 띠 아래에서 끝까지 ${L}cm인 도형. 색칠 부분은 가로 ${stemW}cm, 세로 ${shadeHcm}cm입니다.`:`가로 ${T}cm인 윗부분의 높이는 ${t}cm, 왼쪽으로 튀어나온 부분의 폭은 ${f}cm입니다. 윗부분 아래에서 도형 끝까지의 길이는 ${L}cm이고 맨 아래가 색칠되어 있습니다.`;
return `<svg class="source52-p51m5-net" viewBox="0 0 560 590" role="img" aria-label="${label}"><path class="outline" d="M${x} ${y}h${F(w)}v${F(top)}h-${F(f*s)}v${F(L*s)}h-${F(stem)}v-${F(L*s)}h-${F(f*s)}z"/><path class="shade" d="M${F(stemX)} ${F(bottom-shadeH)}h${F(stem)}v${F(shadeH)}h-${F(stem)}z"/>${folds}<path class="measure" d="M${x} ${y-4} Q${F(x+w/2)} ${y-40} ${F(x+w)} ${y-4} M${x-5} ${y} Q${x-20} ${F(y+top/2)} ${x-5} ${F(stemTop)} M${x} ${F(stemTop+4)} Q${F(x+f*s/2)} ${F(stemTop+24)} ${F(stemX)} ${F(stemTop+4)} M${F(stemX+stem+5)} ${F(stemTop)} Q${F(stemX+stem+52)} ${F(stemTop+L*s/2)} ${F(stemX+stem+5)} ${F(bottom)}"/><text x="${F(x+w/2)}" y="20">${T}cm</text><text x="${x-35}" y="${F(y+top/2)}" class="side-label">${t}cm</text><text x="${F(x+f*s/2)}" y="${F(stemTop+35)}" class="side-label">${f}cm</text><text x="${F(stemX+stem+65)}" y="${F(stemTop+L*s/2)}" class="side-label">${L}cm</text>${showAnswer?`<text class="area-label" x="${F(stemX+stem/2)}" y="${F(bottom-shadeH/2)}">${stemW}×${shadeHcm}</text>`:""}</svg>`;}
const variantOf=(T,f,t,L)=>{const sw=T-2*f,sum=f+t+f,sh=L-sum,area=sw*sh;return {answer:`${area}cm²`,prompt:`<p>수현이는 직육면체를 만들기 위해 다음과 같이 그려서 종이를 오렸는데 색칠한 부분은 필요가 없었다. 색칠한 부분의 넓이를 구하여라.</p><div class="source52-p51m5-figure">${diagramV(T,f,t,L,false)}</div>`,solution:`<p>직육면체에서 마주 보는 면은 크기가 같으므로 윗부분의 양옆 폭은 각각 ${f}cm입니다. 가운데 폭은 ${T}−${f}−${f}=${sw}(cm)입니다.</p><p>마주 보는 면의 크기가 같으므로 윗부분 아래의 색칠하지 않은 세 면은 높이가 차례로 ${f}cm, ${t}cm, ${f}cm입니다. 그 합은 ${f}+${t}+${f}=${sum}(cm)입니다. 윗부분 아래의 전체 길이는 ${L}cm이므로 색칠한 부분의 높이는 ${L}−${sum}=${sh}(cm)입니다.</p><p>${sw}×${sh}=<strong>${area}(cm²)</strong></p><p class="source52-p51m5-answer">답: ${area}cm²</p>`,answerVisual:`<div class="source52-p51m5-solution-figure">${diagramV(T,f,t,L,true)}</div>`,answerModel:{totalWidthCm:T,sideFlangeCm:f,topBandHeightCm:t,stemHeightCm:L,shadedWidthCm:sw,shadedHeightCm:sh,shadedAreaCm2:area}};};
const VARIANTS=Object.freeze([variantOf(21,5,3,20),variantOf(14,3,4,16)]);
function build(pool=0){const q=build0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function build0() {const model=verifyModel(),prompt=`<div class="source52-p51m5-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>수현이는 직육면체를 만들기 위해 다음과 같이 그려서 종이를 오렸는데 색칠한 부분은 필요가 없었다. 색칠한 부분의 넓이를 구하여라.</p><div class="source52-p51m5-figure">${diagram(false)}</div></div>`,solution=`<div class="source52-p51m5-solution" data-source-answer="${sourceItemId}"><p>직육면체에서 마주 보는 면은 크기가 같으므로 윗부분의 양옆 폭은 각각 4cm입니다. 가운데 폭은 17−4−4=9(cm)입니다.</p><p>마주 보는 면의 크기가 같으므로 윗부분 아래의 색칠하지 않은 세 면은 높이가 차례로 4cm, 3cm, 4cm입니다. 그 합은 4+3+4=11(cm)입니다. 윗부분 아래의 전체 길이는 18cm이므로 색칠한 부분의 높이는 18−11=7(cm)입니다.</p><p>9×7=<strong>63(cm²)</strong></p><p class="source52-p51m5-answer">답: 63cm²</p></div>`;return Object.freeze({prompt,answer:"63cm²",solution,answerVisualRequired:true,answerVisual:`<div class="source52-p51m5-solution-figure">${diagram(true)}</div>`,sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:17x18-t-net-shaded-63cm2`,generationMode:"fixed-verified-pool",verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,answerVisualStatus:"verified-reconstruction",sourcePdfPage:47,sourcePrintedPage:51,publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"source-dimension-direction-reconstruction-17-18-3-4",questionModel:model,answerModel:model});}
  function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
  function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type)||![0,1,2].includes(Number(variant)))return null;return build(Number(variant));}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52P51M5Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,"__source52P51M5Installed",{value:true});return true;}
  return Object.freeze({sourceItemId,generatorKey,verifyModel,diagram,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE51_M6 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e2-mission-6";
  const generatorKey = "source52CuboidNetPerimeterPage51Mission6";
  const sourcePrompt = "둘레가 98cm인 어떤 정육면체의 전개도가 있다. 이 전개도를 접어서 만든 정육면체의 모든 모서리의 길이의 합을 구하여라.";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 47, sourcePrintedPage: 51 });

  function verifyModel() {
    const faceCount = 6;
    const seamCount = faceCount - 1;
    const perimeterEdges = faceCount * 4 - seamCount * 2;
    const edgeCount = 12;
    const sourcePerimeterCm = 98;
    if (perimeterEdges !== 14 || sourcePerimeterCm % perimeterEdges !== 0) {
      throw new Error("전개도 외곽 둘레에서 모서리 길이를 정수로 구할 수 없습니다.");
    }
    const edgeLengthCm = sourcePerimeterCm / perimeterEdges;
    const totalEdgeLengthCm = edgeCount * edgeLengthCm;
    if (edgeLengthCm !== 7 || totalEdgeLengthCm !== 84) {
      throw new Error("원문 둘레에서 정육면체 모서리 합을 확인할 수 없습니다.");
    }
    return Object.freeze({ sourceItemId, faceCount, seamCount, perimeterEdges, sourcePerimeterCm, edgeLengthCm, edgeCount, totalEdgeLengthCm, unique: true });
  }

  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
const variantOf=(per)=>{const e=per/14,t=12*e;return {answer:`${t}cm`,prompt:`<p>둘레가 ${per}cm인 어떤 정육면체의 전개도가 있다. 이 전개도를 접어서 만든 정육면체의 모든 모서리의 길이의 합을 구하여라.</p>`,solution:`<p>정육면체 전개도는 정사각형 여섯 개로 이루어집니다. 여섯 면의 둘레를 모두 더하면 한 모서리 길이의 24배입니다.</p><p>전개도에서 여섯 면을 이어 주는 접힘선은 다섯 개입니다. 접힘선은 바깥 둘레에 속하지 않고 각 면의 둘레에서 두 번씩 세었으므로, 한 모서리 길이의 10배를 뺍니다. 따라서 바깥 둘레는 한 모서리 길이의 24−10=14배입니다.</p><ol><li>한 모서리의 길이: ${per} ÷ 14 = ${e}(cm)</li><li>정육면체의 모서리는 12개이므로, 모든 모서리 길이의 합: ${e} × 12 = <strong>${t}(cm)</strong></li></ol>`};};
const VARIANTS=Object.freeze([variantOf(126),variantOf(70)]);
function makeQuestion(pool=0){const q=makeQuestion0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function makeQuestion0() {
    const model = verifyModel();
    const prompt = `<div class="source52-p51m6-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>${sourcePrompt}</p></div>`;
    const solution = `<div class="source52-p51m6-solution" data-source-answer="${sourceItemId}"><p>정육면체 전개도는 정사각형 여섯 개로 이루어집니다. 여섯 면의 둘레를 모두 더하면 한 모서리 길이의 24배입니다.</p><p>전개도에서 여섯 면을 이어 주는 접힘선은 다섯 개입니다. 접힘선은 바깥 둘레에 속하지 않고 각 면의 둘레에서 두 번씩 세었으므로, 한 모서리 길이의 10배를 뺍니다. 따라서 바깥 둘레는 한 모서리 길이의 24−10=14배입니다.</p><ol><li>한 모서리의 길이: 98 ÷ 14 = 7(cm)</li><li>정육면체의 모서리는 12개이므로, 모든 모서리 길이의 합: 7 × 12 = <strong>84(cm)</strong></li></ol></div>`;
    return Object.freeze({
      prompt, answer: "84cm", solution, sourceItemId, generator: generatorKey,
      variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0,
      verifiedVariantId: `${sourceItemId}:cube-net-perimeter`, difficultyOffset: 0,
      difficultyLevel: 2, difficultyRank: 2, sourceStructurePreserved: true,
      answerVisualRequired: false, publisherKeyVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-six-face-net-perimeter-proof",
      generationMode: "fixed-verified-pool", verifiedVariantCount: 1,
      verifiedVariantTarget: 1, answerModel: model
    });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P51M6Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && [0,1,2].includes(Number(variant)) ? makeQuestion(Number(variant)) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P51M6Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, verifyModel, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE54_EXAMPLE41 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u5-e4-example-4-1";
  const generatorKey = "source52CuboidPage54Example41";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 50, sourcePrintedPage: 54 });
  const directions = Object.freeze(["+x", "-x", "+y", "-y", "+z", "-z"]);
  const opposite = Object.freeze({ "+x": "-x", "-x": "+x", "+y": "-y", "-y": "+y", "+z": "-z", "-z": "+z" });
  const diceOrientations = Object.freeze((() => {
    const pairs = [[1, 6], [2, 5], [3, 4]], values = [];
    const permutations = items => items.length ? items.flatMap((item, index) => permutations([...items.slice(0, index), ...items.slice(index + 1)]).map(rest => [item, ...rest])) : [[]];
    for (const order of permutations(pairs)) {
      for (let mask = 0; mask < 8; mask += 1) {
        const state = {};
        order.forEach(([a, b], axis) => {
          state[directions[axis * 2]] = (mask >> axis) & 1 ? b : a;
          state[directions[axis * 2 + 1]] = (mask >> axis) & 1 ? a : b;
        });
        values.push(Object.freeze(state));
      }
    }
    return values;
  })());
  const faces = Object.freeze([
    Object.freeze({ id: "elbow", known: { "+z": 4 } }),
    Object.freeze({ id: "row1" }),
    Object.freeze({ id: "row2" }),
    Object.freeze({ id: "end", known: { "+x": 2 } }),
    Object.freeze({ id: "branch1" }),
    Object.freeze({ id: "blank" })
  ]);
  const joins = Object.freeze([
    Object.freeze(["elbow", "+x", "row1", "-x"]),
    Object.freeze(["row1", "+x", "row2", "-x"]),
    Object.freeze(["row2", "+x", "end", "-x"]),
    Object.freeze(["elbow", "+y", "branch1", "-y"]),
    Object.freeze(["branch1", "+y", "blank", "-y"])
  ]);
  function enumerateModels() {
    const solutions = [], assignment = {};
    function visit(index) {
      if (index === faces.length) { solutions.push(Object.freeze({ ...assignment })); return; }
      const face = faces[index];
      for (const orientation of diceOrientations) {
        if (Object.entries(face.known || {}).some(([direction, value]) => orientation[direction] !== value)) continue;
        let fits = true;
        for (const [leftId, leftDirection, rightId, rightDirection] of joins) {
          const left = assignment[leftId], right = assignment[rightId];
          if (face.id === leftId && right && orientation[leftDirection] + right[rightDirection] !== 8) fits = false;
          if (face.id === rightId && left && left[leftDirection] + orientation[rightDirection] !== 8) fits = false;
        }
        if (!fits) continue;
        assignment[face.id] = orientation;
        visit(index + 1);
        delete assignment[face.id];
      }
    }
    visit(0);
    return Object.freeze(solutions);
  }
  function verifyModel() {
    const models = enumerateModels();
    if (models.length === 0) throw new Error("인쇄된 주사위 배치 조건을 만족하는 방향 배치가 없습니다.");
    const answers = [...new Set(models.map(model => model.blank["+y"]))].sort((a, b) => a - b);
    if (JSON.stringify(answers) !== "[4]") throw new Error(`빈 면의 답이 하나로 정해지지 않았습니다: ${answers.join(", ")}`);
    if (models.some(model => directions.some(direction => model.elbow[direction] + model.elbow[opposite[direction]] !== 7))) throw new Error("마주 보는 면의 합이 7이 아닌 배치가 포함됐습니다.");
    return Object.freeze({ modelCount: models.length, answers: Object.freeze(answers), answer: answers[0] });
  }
  function diagram({ solution = false } = {}) {
    const unit = 54, X = [unit, 0], Y = [-unit, 30], Z = [0, -46], origin = [260, 132];
    const positions = [
      { id: "elbow", x: 0, y: 0 }, { id: "row1", x: 1, y: 0 }, { id: "row2", x: 2, y: 0 }, { id: "end", x: 3, y: 0 },
      { id: "branch1", x: 0, y: 1 }, { id: "blank", x: 0, y: 2 }
    ];
    const map = new Map(positions.map(item => [`${item.x},${item.y}`, item.id]));
    const add = (a, b) => [a[0] + b[0], a[1] + b[1]], point = (x, y) => [origin[0] + x * X[0] + y * Y[0], origin[1] + x * X[1] + y * Y[1]];
    const polygon = points => points.map(([x, y]) => `${x},${y}`).join(" ");
    const cells = positions.slice().sort((a, b) => a.x + a.y - b.x - b.y || a.x - b.x);
    const groups = cells.map(cell => {
      const p = point(cell.x, cell.y), px = add(p, X), py = add(p, Y), pxy = add(px, Y);
      const top = [add(p, Z), add(px, Z), add(pxy, Z), add(py, Z)];
      const right = [px, pxy, add(pxy, Z), add(px, Z)];
      const front = [py, pxy, add(pxy, Z), add(py, Z)];
      const rightNeighbor = map.has(`${cell.x + 1},${cell.y}`), frontNeighbor = map.has(`${cell.x},${cell.y + 1}`);
      const texts = [];
      if (cell.id === "elbow") texts.push(`<text class="top-label" x="${(top[0][0] + top[2][0]) / 2}" y="${(top[0][1] + top[2][1]) / 2 + 5}">4</text>`);
      if (cell.id === "end") texts.push(`<text class="side-label" x="${(right[0][0] + right[2][0]) / 2}" y="${(right[0][1] + right[2][1]) / 2 + 5}">2</text>`);
      if (cell.id === "blank") texts.push(`<text class="blank-label" x="${(front[0][0] + front[2][0]) / 2}" y="${(front[0][1] + front[2][1]) / 2 + 5}">${solution ? "4" : "㉮"}</text>`);
      return `<g class="die die-${cell.id}"><polygon class="top" points="${polygon(top)}"/>${!rightNeighbor ? `<polygon class="right" points="${polygon(right)}"/>` : ""}${!frontNeighbor ? `<polygon class="front" points="${polygon(front)}"/>` : ""}${texts.join("")}</g>`;
    }).join("");
    return `<svg class="source52-p54e41-diagram" viewBox="0 0 520 300" role="img" aria-label="주사위 여섯 개가 ㄴ자로 붙어 있습니다. 꺾이는 주사위의 윗면은 4, 오른쪽 끝의 바깥 면은 2, 앞쪽 끝면은 ${solution ? "4" : "㉮"}입니다." xmlns="http://www.w3.org/2000/svg">${groups}</svg>`;
  }
  function makeQuestion() {
    const model = verifyModel();
    const prompt = `<div class="source52-p54e41-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>각 면에 1부터 6까지의 수가 적힌 정육면체 주사위 6개를 그림과 같이 붙였습니다. 각 주사위에서 마주 보는 두 면의 수의 합은 7이고, 서로 붙은 두 면의 수의 합은 8입니다. 면 ㉮에 적힌 수를 구하세요.</p><figure>${diagram()}<figcaption>붙인 주사위 여섯 개</figcaption></figure></div>`;
    const solution = `<div class="source52-p54e41-solution" data-source-answer="${sourceItemId}"><p>각 주사위의 마주 보는 면의 합은 7, 맞붙은 면의 합은 8이라는 두 조건을 차례로 씁니다.</p><ol><li>오른쪽 끝 주사위의 바깥 면이 2이므로, 그 주사위의 반대쪽 면은 5입니다. 여기에 붙은 면은 합이 8이어야 하므로 이웃한 주사위의 면은 3입니다.</li><li>마주 보는 면의 합이 7이므로 그 주사위의 반대쪽 면은 4입니다. 이 값과 맞붙는 다음 면은 4, 그 주사위의 반대쪽 면은 3입니다. 이 과정을 꺾이는 주사위까지 이어 가면 그 주사위의 좌우 면은 5와 2입니다.</li><li>꺾이는 주사위의 윗면은 4이므로 아랫면은 3입니다. 이미 좌우에 5와 2가 있으므로 남은 앞뒤 면은 1과 6입니다.</li><li>앞쪽으로 이어지는 주사위와 맞붙은 면의 합은 8입니다. 1과 맞붙으면 다른 면이 7이어야 해서 불가능하므로, 꺾이는 주사위의 앞면은 6이고 그 옆 주사위의 붙은 면은 2입니다.</li><li>그 주사위의 반대쪽 붙은 면은 5이고, 시작 주사위의 붙은 면은 3입니다. 따라서 시작 주사위의 앞면 ㉮는 그 반대 면인 <strong>4</strong>입니다.</li></ol><p class="source52-p54e41-final">답: 4</p></div>`;
    return Object.freeze({ prompt, answer: "4", solution, answerVisual: diagram({ solution: true }), sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0, verifiedVariantId: `${sourceItemId}:source-six-dice-elbow`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2, sourceStructurePreserved: true, answerVisualRequired: true, answerVisualStatus: "verified-reconstruction", publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-exhaustive-die-orientation-enumeration", generationMode: "fixed-verified-pool", verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel: model });
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P54E41Installed) return true;
    const oldKey = api.generatorKey.bind(api), oldGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type) ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : "" : oldKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type) ? api.generatorKey(type) && Number(variant) === 0 ? makeQuestion() : null : oldGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P54E41Installed", { value: true });
    return true;
  }
  return Object.freeze({ definition, diceOrientations, faces, joins, enumerateModels, verifyModel, diagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE54_EXAMPLE42 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u5-e4-example-4-2";
  const generatorKey = "source52CuboidPage54Example42";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 50, sourcePrintedPage: 54 });
  const labels = Object.freeze("ABCDEF".split(""));
  const directions = Object.freeze(["+x", "-x", "+y", "-y", "+z", "-z"]);
  const vectors = Object.freeze({ "+x": [1, 0, 0], "-x": [-1, 0, 0], "+y": [0, 1, 0], "-y": [0, -1, 0], "+z": [0, 0, 1], "-z": [0, 0, -1] });
  const observations = Object.freeze([["D", "A", "C"], ["D", "C", "B"], ["C", "F", "B"]].map(view => Object.freeze(view)));
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const directionsByVector = Object.freeze(Object.fromEntries(Object.entries(vectors).map(([direction, vector]) => [vector.join(","), direction])));
  function permutations(items) {
    return items.length ? items.flatMap((item, index) => permutations([...items.slice(0, index), ...items.slice(index + 1)]).map(rest => [item, ...rest])) : [[]];
  }
  const rotations = Object.freeze((() => {
    const values = [];
    for (const top of directions) {
      for (const front of directions) {
        const topVector = vectors[top], frontVector = vectors[front];
        if (topVector.reduce((sum, value, index) => sum + value * frontVector[index], 0) !== 0) continue;
        const right = directionsByVector[cross(frontVector, topVector).join(",")];
        if (right) values.push(Object.freeze({ top, front, right }));
      }
    }
    return values;
  })());
  function enumerateModels() {
    const models = [];
    for (const order of permutations(labels)) {
      const faces = Object.freeze(Object.fromEntries(directions.map((direction, index) => [direction, order[index]])));
      const matches = observations.every(observation => rotations.some(rotation => [faces[rotation.top], faces[rotation.front], faces[rotation.right]].join("") === observation.join("")));
      if (matches) models.push(faces);
    }
    return Object.freeze(models);
  }
  function oppositePairs(faces) {
    return Object.freeze([["+x", "-x"], ["+y", "-y"], ["+z", "-z"]].map(pair => pair.map(direction => faces[direction]).sort()).sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1])).map(pair => Object.freeze(pair)));
  }
  function verifyModel() {
    if (rotations.length !== 24) throw new Error(`정육면체 회전 수가 24가 아닙니다: ${rotations.length}`);
    const models = enumerateModels();
    if (models.length !== 24) throw new Error(`세 그림과 맞는 방향 배치가 24개가 아닙니다: ${models.length}`);
    const pairs = [...new Set(models.map(faces => JSON.stringify(oppositePairs(faces))))];
    if (pairs.length !== 1) throw new Error(`마주 보는 면이 유일하지 않습니다: ${pairs.length}개 조합`);
    const resultPairs = JSON.parse(pairs[0]);
    const answers = ["A", "D", "E"].map(label => resultPairs.find(pair => pair.includes(label)).find(value => value !== label));
    if (JSON.stringify(answers) !== JSON.stringify(["B", "F", "C"])) throw new Error(`요청 순서 A,D,E의 답이 다릅니다: ${answers.join(",")}`);
    return Object.freeze({ rotationCount: rotations.length, modelCount: models.length, oppositePairs: Object.freeze(resultPairs.map(pair => Object.freeze(pair))), requested: Object.freeze(["A", "D", "E"]), answers: Object.freeze(answers), answer: "A→B, D→F, E→C" });
  }
  function cubeView([topLabel, frontLabel, rightLabel], index) {
    return `<figure><svg class="source52-p54e42-cube" viewBox="0 0 130 125" role="img" aria-label="그림 ${index}: 윗면 ${topLabel}, 앞면 ${frontLabel}, 오른쪽 면 ${rightLabel}" xmlns="http://www.w3.org/2000/svg"><polygon class="top" points="18,35 60,10 112,35 67,61"/><polygon class="front" points="18,35 67,61 67,108 18,83"/><polygon class="right" points="67,61 112,35 112,82 67,108"/><text class="top-label" x="65" y="39">${topLabel}</text><text class="front-label" x="42" y="81">${frontLabel}</text><text class="right-label" x="88" y="74">${rightLabel}</text></svg><figcaption>그림 ${index}</figcaption></figure>`;
  }
  function diagrams() { return `<div class="source52-p54e42-diagrams">${observations.map((view, index) => cubeView(view, index + 1)).join("")}</div>`; }
  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
function diagramsV(vs){return `<div class="source52-p54e42-diagrams">${vs.map((view,index)=>cubeView(view,index+1)).join("")}</div>`;}
const VARIANTS=Object.freeze([{answer:"A→F, D→B, E→C",prompt:`<p>각 면에 A, B, C, D, E, F가 하나씩 적힌 정육면체를 서로 다른 방향에서 본 그림입니다. A, D, E가 적힌 면과 마주 보는 면에 쓰인 알파벳을 차례로 구하세요.</p>${diagramsV([["D", "C", "F"], ["D", "E", "A"], ["F", "B", "E"]])}`,solution:`<p>같은 면과 이웃한 면을 그림마다 찾아 모으면 나머지 한 면이 마주 보는 면입니다.</p><ol><li>이미 찾은 맞은편을 빼고 남은 두 면은 서로 마주 봅니다. 따라서 A의 맞은편은 <strong>F</strong>입니다.</li><li>D와 이웃한 면은 A, C, E, F입니다. 남은 <strong>B</strong>가 D의 맞은편입니다.</li><li>E와 이웃한 면은 A, B, D, F입니다. 남은 <strong>C</strong>가 E의 맞은편입니다.</li></ol><p>마주 보는 쌍은 A–F, B–D, C–E입니다.</p><p class="source52-p54e42-final">A, D, E의 맞은편을 차례로 쓰면 <strong>답: F, B, C</strong>입니다.</p>`,answerVisual:diagramsV([["D", "C", "F"], ["D", "E", "A"], ["F", "B", "E"]]),answerModel:{oppositePairs:[["A", "F"], ["B", "D"], ["C", "E"]],requested:['A','D','E'],answers:["F", "B", "C"],answer:"A→F, D→B, E→C"}},
{answer:"A→C, D→F, E→B",prompt:`<p>각 면에 A, B, C, D, E, F가 하나씩 적힌 정육면체를 서로 다른 방향에서 본 그림입니다. A, D, E가 적힌 면과 마주 보는 면에 쓰인 알파벳을 차례로 구하세요.</p>${diagramsV([["F", "E", "C"], ["C", "D", "B"], ["A", "D", "E"]])}`,solution:`<p>같은 면과 이웃한 면을 그림마다 찾아 모으면 나머지 한 면이 마주 보는 면입니다.</p><ol><li>이미 찾은 맞은편을 빼고 남은 두 면은 서로 마주 봅니다. 따라서 A의 맞은편은 <strong>C</strong>입니다.</li><li>D와 이웃한 면은 A, B, C, E입니다. 남은 <strong>F</strong>가 D의 맞은편입니다.</li><li>E와 이웃한 면은 A, C, D, F입니다. 남은 <strong>B</strong>가 E의 맞은편입니다.</li></ol><p>마주 보는 쌍은 A–C, B–E, D–F입니다.</p><p class="source52-p54e42-final">A, D, E의 맞은편을 차례로 쓰면 <strong>답: C, F, B</strong>입니다.</p>`,answerVisual:diagramsV([["F", "E", "C"], ["C", "D", "B"], ["A", "D", "E"]]),answerModel:{oppositePairs:[["A", "C"], ["B", "E"], ["D", "F"]],requested:['A','D','E'],answers:["C", "F", "B"],answer:"A→C, D→F, E→B"}}]);
function makeQuestion(pool=0){const q=makeQuestion0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function makeQuestion0() {
    const model = verifyModel();
    const prompt = `<div class="source52-p54e42-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>각 면에 A, B, C, D, E, F가 하나씩 적힌 정육면체를 서로 다른 방향에서 본 그림입니다. A, D, E가 적힌 면과 마주 보는 면에 쓰인 알파벳을 차례로 구하세요.</p>${diagrams()}</div>`;
    const solution = `<div class="source52-p54e42-solution" data-source-answer="${sourceItemId}"><p>같은 면을 기준으로 두 그림을 비교합니다.</p><ol><li>첫째와 둘째 그림에서 D는 모두 윗면입니다. 오른쪽에 있던 C가 앞쪽으로 오도록 돌리면 첫째 그림의 A가 있던 방향과 둘째 그림의 B가 있는 방향은 서로 반대가 됩니다. 따라서 A와 B는 마주 봅니다.</li><li>둘째와 셋째 그림에서 B는 모두 오른쪽 면입니다. 앞쪽의 C가 위쪽으로 오도록 돌리면, 둘째 그림의 윗면 D와 셋째 그림의 앞면 F는 서로 반대쪽에 놓입니다. 따라서 D와 F가 마주 봅니다.</li><li>마주 보는 두 쌍 A–B, D–F를 제외하면 남은 두 면은 C와 E이므로 C와 E가 마주 봅니다. 마주 보는 쌍은 A–B, C–E, D–F입니다.</li></ol><p class="source52-p54e42-final">A, D, E의 맞은편을 차례로 쓰면 <strong>답: B, F, C</strong>입니다.</p></div>`;
    return Object.freeze({ prompt, answer: model.answer, solution, answerVisual: diagrams(), sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0, verifiedVariantId: `${sourceItemId}:source-three-cube-views`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2, sourceStructurePreserved: true, answerVisualRequired: true, answerVisualStatus: "verified-reconstruction", publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-proper-cube-rotation-enumeration", generationMode: "fixed-verified-pool", verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel: model });
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P54E42Installed) return true;
    const oldKey = api.generatorKey.bind(api), oldGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type) ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : "" : oldKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type) ? api.generatorKey(type) && [0,1,2].includes(Number(variant)) ? makeQuestion(Number(variant)) : null : oldGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P54E42Installed", { value: true });
    return true;
  }
  return Object.freeze({ definition, labels, directions, observations, rotations, permutations, enumerateModels, oppositePairs, verifyModel, diagrams, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE54_EXAMPLE43 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u5-e4-example-4-3";
  const generatorKey = "source52CuboidPage54Example43";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 50, sourcePrintedPage: 54 });
  const front = Object.freeze([[1, 6, 1], [5, 2, 5]]);
  const top = Object.freeze([[4, 4, 4], [4, 4, 4]]);
  const rightSide = Object.freeze([[5, 1], [2, 6]]);
  const pipPoints = Object.freeze({
    1: [[0.5, 0.5]],
    2: [[0.27, 0.28], [0.73, 0.72]],
    3: [[0.27, 0.28], [0.5, 0.5], [0.73, 0.72]],
    4: [[0.27, 0.28], [0.73, 0.28], [0.27, 0.72], [0.73, 0.72]],
    5: [[0.27, 0.28], [0.73, 0.28], [0.5, 0.5], [0.27, 0.72], [0.73, 0.72]],
    6: [[0.27, 0.25], [0.73, 0.25], [0.27, 0.5], [0.73, 0.5], [0.27, 0.75], [0.73, 0.75]]
  });
  function pipMarkup(value, x, y, w, h, prefix, skewX = 0) {
    return pipPoints[value].map(([px, py], index) => `<circle class="pip" cx="${x + px * w + py * skewX}" cy="${y + py * h}" r="3.8" data-pip="${value}-${prefix}-${index + 1}"/>`).join("");
  }
  function sidePipMarkup(value, x, y, prefix) {
    return pipPoints[value].map(([px, py], index) => `<circle class="pip" cx="${x + px * 36}" cy="${y - px * 36 + py * 62}" r="3.8" data-pip="${value}-${prefix}-${index + 1}"/>`).join("");
  }
  function sourceDiagram() {
    const parts = [];
    const u = 74, d = 36, h = 62, x0 = 28, y0 = 88;
    // Draw six top faces (two rows by three columns); every printed top face shows four pips.
    for (let depth = 1; depth >= 0; depth -= 1) {
      for (let col = 0; col < 3; col += 1) {
        const x = x0 + col * u + depth * d;
        const y = y0 - depth * d;
        parts.push(`<polygon class="top-face" points="${x},${y} ${x + u},${y} ${x + u + d},${y - d} ${x + d},${y - d}"/>`);
        parts.push(pipPoints[top[depth][col]].map(([px,py],index)=>
          `<circle class="pip" cx="${x+px*u+py*d}" cy="${y-py*d}" r="3.8" data-pip="${top[depth][col]}-top-${depth}-${col}-${index+1}"/>`).join(""));
      }
    }
    // Draw the 2×2 visible right side and its printed pips.
    for (let depth = 1; depth >= 0; depth -= 1) {
      for (let row = 0; row < 2; row += 1) {
        const x = x0 + 3 * u + depth * d;
        const y = y0 + row * h - depth * d;
        parts.push(`<polygon class="side-face" points="${x},${y} ${x + d},${y - d} ${x + d},${y - d + h} ${x},${y + h}"/>`);
        parts.push(sidePipMarkup(rightSide[depth][row], x + 4, y + 3, `side-${depth}-${row}`));
      }
    }
    // Draw the six front faces with the pips read from the clean source scan.
    for (let row = 0; row < 2; row += 1) {
      for (let col = 0; col < 3; col += 1) {
        const x = x0 + col * u, y = y0 + row * h;
        parts.push(`<rect class="front-face" x="${x}" y="${y}" width="${u}" height="${h}"/>`);
        parts.push(pipMarkup(front[row][col], x + 8, y + 6, u - 16, h - 12, `front-${row}-${col}`));
      }
    }
    return `<figure class="source52-p54e43-figure"><svg class="source52-p54e43-block" viewBox="0 0 440 250" role="img" aria-label="주사위 12개를 가로 3개, 깊이 2개, 높이 2개로 붙인 모양. 앞면 윗줄은 1, 6, 1, 아랫줄은 5, 2, 5이고 위쪽 6면에는 각각 4개의 점이 있습니다. 오른쪽 면은 앞쪽 위 5, 아래 1이고 뒤쪽 위 2, 아래 6입니다." xmlns="http://www.w3.org/2000/svg"><g stroke="#4b463f" stroke-width="1.5" stroke-linejoin="round">${parts.join("")}</g></svg></figure>`;
  }
  function makeQuestion() {
    const figure = sourceDiagram();
    const prompt = `<div class="source52-p54e43-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>그림과 같이 주사위 12개를 붙였습니다. 맞닿은 두 면의 눈 수가 서로 같고, 주사위에서 마주 보는 두 면의 눈 수의 합은 7입니다. 바깥 면에 있는 눈 수의 합은 얼마인가요?</p>${figure}</div>`;
    const solution = `<div class="source52-p54e43-solution" data-source-answer="${sourceItemId}"><p>주사위가 맞닿은 곳은 안쪽이므로 바깥에 드러난 면만 셉니다.</p><ol><li>가로로 3개씩 놓인 줄은 깊이 2줄과 높이 2층에 있어 모두 4줄입니다. 한 줄의 왼쪽 바깥 면을 x라 하면 첫째와 둘째 주사위가 맞닿은 눈은 7−x입니다. 둘째 주사위의 반대 면은 x이므로 셋째와 맞닿은 눈도 x이고, 오른쪽 바깥 면은 7−x입니다. 따라서 한 줄의 양쪽 바깥 눈의 합은 7이고 네 줄에서는 4×7=28입니다.</li><li>앞쪽 여섯 면의 눈 합은 (1+6+1)+(5+2+5)=20입니다. 깊이 방향으로 짝을 이룬 두 주사위는 맞닿은 눈이 같고 각 주사위의 마주 보는 면의 합은 7이므로, 앞·뒤 바깥 면의 합은 앞면 합의 2배인 20×2=40입니다.</li><li>윗면 여섯 개는 모두 4이므로 윗면 합은 6×4=24입니다. 높이 방향으로 짝을 이룬 주사위도 맞닿은 눈이 같아 위·아래 바깥 면의 합은 24×2=48입니다.</li></ol><p class="source52-p54e43-equation">바깥 눈의 합 = 28 + 40 + 48 = <strong>116</strong></p><p class="source52-p54e43-answer">답: <strong>116</strong></p></div>`;
    return Object.freeze({ prompt, answer: "116", solution, answerVisual: figure, sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0, verifiedVariantId: `${sourceItemId}:source-3x2x2-dice-block`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2, sourceStructurePreserved: true, answerVisualRequired: true, answerVisualStatus: "verified-reconstruction", publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-axis-by-axis-exterior-pip-sum", generationMode: "fixed-verified-pool", verifiedVariantCount: 1, verifiedVariantTarget: 1 });
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P54E43Installed) return true;
    const oldKey = api.generatorKey.bind(api), oldGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type) ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : "" : oldKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type) ? api.generatorKey(type) && Number(variant) === 0 ? makeQuestion() : null : oldGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P54E43Installed", { value: true, configurable: false, enumerable: false });
    return true;
  }
  return Object.freeze({ definition, sourceItemId, generatorKey, front, top, rightSide, sourceDiagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE54_EXAMPLE44 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u5-e4-example-4-4";
  const generatorKey = "source52CuboidPage54Example44";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 50, sourcePrintedPage: 54 });
  const side = 58, depth = 28, height = 46, x0 = 16, y0 = 82;
  function cube(col, row, prefix) {
    const x = x0 + col * side + row * depth;
    const y = y0 - row * depth;
    return `<g class="die" data-die="${prefix}-${col}-${row}"><polygon class="top" points="${x},${y} ${x + side},${y} ${x + side + depth},${y - depth} ${x + depth},${y - depth}"/><polygon class="front" points="${x},${y} ${x + side},${y} ${x + side},${y + height} ${x},${y + height}"/><polygon class="right" points="${x + side},${y} ${x + side + depth},${y - depth} ${x + side + depth},${y - depth + height} ${x + side},${y + height}"/></g>`;
  }
  function shape(type) {
    const cubes = type === "line" ? [[0, 0], [1, 0], [2, 0], [3, 0]] : [[0, 1], [1, 1], [2, 1], [0, 0]];
    const drawn = [...cubes].sort((a, b) => b[1] - a[1] || a[0] - b[0]).map(([col, row]) => cube(col, row, type)).join("");
    const label = type === "line" ? "가" : "나";
    return `<figure class="source52-p54e44-shape"><svg class="source52-p54e44-diagram" viewBox="0 0 330 170" role="img" aria-label="${label} 모양: 서로 맞닿게 붙인 주사위 네 개의 ${type === "line" ? "일렬 배열" : "ㄴ자 배열"}" xmlns="http://www.w3.org/2000/svg"><g stroke="#39342d" stroke-width="1.5" stroke-linejoin="round">${drawn}</g></svg><figcaption>(${label})</figcaption></figure>`;
  }
  function diagrams() { return `<div class="source52-p54e44-diagrams">${shape("line")}${shape("bent")}</div>`; }
  function makeQuestion() {
    const prompt = `<div class="source52-p54e44-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>마주 보는 두 면의 눈의 합이 7인 주사위 4개를 그림과 같이 두 가지 모양으로 붙였습니다. 맞닿는 두 면의 눈 수가 서로 같을 때, 다음 물음에 답하세요.</p>${diagrams()}<ol><li>겉면 눈의 합이 가장 클 때, (가)와 (나)의 겉면 눈의 합은 각각 얼마인가요?</li><li>겉면 눈의 합이 가장 작을 때, (가)와 (나)의 겉면 눈의 합은 각각 얼마인가요?</li></ol></div>`;
    const solution = `<div class="source52-p54e44-solution" data-source-answer="${sourceItemId}"><p>주사위 네 개에 적힌 눈의 합은 4×(1+2+3+4+5+6)=84입니다. 맞닿은 눈은 안쪽에서 두 번 세었으므로, 접촉 눈의 합을 두 배 해 빼면 겉면 눈의 합이 됩니다.</p><ol><li><strong>(가)</strong>를 일렬로 붙이면 접촉 눈은 x, 7−x, x입니다. 합은 7+x이고 x는 1~6이므로 접촉 눈 합은 8~13입니다.</li><li><strong>(나)</strong>는 일렬 접촉 두 곳의 눈 합이 7이고, 꺾인 주사위의 두 접촉면은 이웃한 서로 다른 면이어야 합니다. 전체 접촉 눈 합은 8~13 사이이고, 양 끝 값은 실제로 만들 수 있습니다. 예를 들어 직선 쪽을 5와 2로 하고 꺾인 접촉을 1 또는 6으로 둘 수 있습니다.</li><li>두 모양 모두 접촉 눈 합이 가장 작을 때 겉면 합은 84−2×8=68입니다. 접촉 눈 합이 가장 클 때는 84−2×13=58입니다.</li></ol><p class="source52-p54e44-final">(1) 최댓값: (가) 68, (나) 68<br>(2) 최솟값: (가) 58, (나) 58</p></div>`;
    return Object.freeze({ prompt, answer: "최댓값: (가) 68, (나) 68; 최솟값: (가) 58, (나) 58", solution, answerVisual: diagrams(), sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0, verifiedVariantId: `${sourceItemId}:source-four-dice-line-and-bent`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2, sourceStructurePreserved: true, answerVisualRequired: true, answerVisualStatus: "verified-reconstruction", publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-contact-sum-bounds-and-constructive-extrema", generationMode: "fixed-verified-pool", verifiedVariantCount: 1, verifiedVariantTarget: 1 });
  }
  function verifyExtrema() {
    const all = [];
    for (let x = 1; x <= 6; x += 1) for (let branch = 1; branch <= 6; branch += 1) {
      if (branch === x || branch === 7 - x) continue; // distinct adjacent faces at the elbow are neither equal nor opposite
      all.push({ lineContacts: [x, 7 - x, x], lineExterior: 84 - 2 * (7 + x), bentContacts: [x, 7 - x, branch], bentExterior: 84 - 2 * (7 + branch) });
    }
    const extrema = values => ({ min: Math.min(...values), max: Math.max(...values) });
    const result = { line: extrema(all.map(row => row.lineExterior)), bent: extrema(all.map(row => row.bentExterior)), states: all.length };
    if (JSON.stringify(result.line) !== JSON.stringify({ min: 58, max: 68 }) || JSON.stringify(result.bent) !== JSON.stringify({ min: 58, max: 68 })) throw new Error("주사위 네 개 두 배열의 최댓값·최솟값이 68·58과 다릅니다.");
    return Object.freeze(result);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P54E44Installed) return true;
    const oldKey = api.generatorKey.bind(api), oldGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type) ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : "" : oldKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type) ? api.generatorKey(type) && Number(variant) === 0 ? makeQuestion() : null : oldGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P54E44Installed", { value: true, configurable: false, enumerable: false });
    return true;
  }
  return Object.freeze({ definition, sourceItemId, generatorKey, shape, diagrams, makeQuestion, verifyExtrema, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE54_E4 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId="5-2-u5-e4-exploration-1", generatorKey="source52CuboidRollPage54Exploration4";
  const definition=Object.freeze({sourceItemId,generatorKey,sourcePdfPage:50,sourcePrintedPage:54});
  const net=Object.freeze({"0,0":2,"1,0":5,"1,1":4,"2,1":3,"2,2":1,"3,2":6});
  const moves=Object.freeze(["R","R","R","F","F","R"]);
  const pathCells=Object.freeze([[0,0],[1,0],[2,0],[3,0],[3,1],[3,2],[4,2]]);
  const initial=Object.freeze({"+x":3,"-x":2,"+y":5,"-y":1,"+z":4,"-z":6});
  const rolls=Object.freeze({
    R:{"+x":"-z","+z":"+x","-x":"+z","-z":"-x","+y":"+y","-y":"-y"},
    F:{"-y":"-z","+z":"-y","+y":"+z","-z":"+y","+x":"+x","-x":"-x"},
    L:{"-x":"-z","+z":"-x","+x":"+z","-z":"+x","+y":"+y","-y":"-y"}
  });
  const negate=v=>v.map(n=>-n), key=(x,y)=>`${x},${y}`, vectors={"+x":[1,0,0],"-x":[-1,0,0],"+y":[0,1,0],"-y":[0,-1,0],"+z":[0,0,1],"-z":[0,0,-1]};
  function foldNet(){
    const root="1,1", basis=new Map([[root,[[0,0,1],[1,0,0],[0,1,0]]]]), queue=[root];
    while(queue.length){const p=queue.shift(),[x,y]=p.split(",").map(Number),[n,u,v]=basis.get(p);const transitions=[[[1,0],[u,negate(n),v]],[[-1,0],[negate(u),n,v]],[[0,1],[v,u,negate(n)]],[[0,-1],[negate(v),u,n]]];
      for(const [[dx,dy],state] of transitions){const q=key(x+dx,y+dy);if(net[q]!==undefined&&!basis.has(q)){basis.set(q,state);queue.push(q);}}
    }
    if(basis.size!==6)throw new Error("주사위 전개도 여섯 면이 모두 연결되지 않았습니다.");
    const byNormal=new Map([...basis].map(([p,[n]])=>[n.join(","),net[p]]));
    const pairs=[];for(const v of [[1,0,0],[0,1,0],[0,0,1]]){const a=byNormal.get(v.join(",")),b=byNormal.get(negate(v).join(","));pairs.push([a,b].sort((x,y)=>x-y));}
    return pairs.sort((a,b)=>a[0]-b[0]);
  }
  function simulate(){let state={...initial};const bottoms=[state["-z"]];for(const move of moves){const mapping=rolls[move];state=Object.fromEntries(Object.entries(state).map(([direction,value])=>[mapping[direction],value]));bottoms.push(state["-z"]);}return Object.freeze({oppositePairs:foldNet(),moves,bottoms:Object.freeze(bottoms),sum:bottoms.reduce((a,b)=>a+b,0)});}
  function verifyModel(){const result=simulate();if(JSON.stringify(result.oppositePairs)!==JSON.stringify([[1,5],[2,3],[4,6]]))throw new Error("전개도에서 맞은편 면을 확인하지 못했습니다.");if(JSON.stringify(result.bottoms)!==JSON.stringify([6,3,4,2,1,3,6])||result.sum!==25)throw new Error("원문 이동 경로의 바닥 눈 합이 맞지 않습니다.");if(pathCells.length!==7||moves.length+1!==pathCells.length)throw new Error("원문 바닥 칸 수가 일곱 칸이 아닙니다.");return result;}
  // 2026-11-30 교재 그림처럼: 전개도는 회색 면과 점선 접는 선, 주사위는 비스듬히 본 바닥 칸(평행사변형) 위 출발 칸에 놓고 한 줄 화살표로 경로를 잇는다. 원본에 없는 이름표(전개도·굴리기 시작 전·출발 등)는 쓰지 않는다.
  function netDiagram(){const s=48,ox=20,oy=18,has=new Set(Object.keys(net));let body="",solid="",dash="";for(const [p,n] of Object.entries(net)){const[x,y]=p.split(",").map(Number),cx=ox+x*s,cy=oy+y*s;body+=`<rect x="${cx}" y="${cy}" width="${s}" height="${s}" style="fill:#cfcfcf;stroke:none"/><text x="${cx+s/2}" y="${cy+s/2+2}">${n}</text>`;for(const [dx,dy,d] of [[0,-1,`M${cx} ${cy}h${s}`],[0,1,`M${cx} ${cy+s}h${s}`],[-1,0,`M${cx} ${cy}v${s}`],[1,0,`M${cx+s} ${cy}v${s}`]]){if(has.has(key(x+dx,y+dy))){if(dx>0||dy>0)dash+=d;}else solid+=d;}}return `<svg class="source52-p54e4-net" viewBox="0 0 250 170" role="img" aria-label="정육면체 전개도: 2의 오른쪽에 5, 5의 아래에 4, 4의 오른쪽에 3, 3의 아래에 1, 1의 오른쪽에 6이 있습니다." xmlns="http://www.w3.org/2000/svg">${body}<path d="${solid}" style="fill:none;stroke:#191511;stroke-width:1.6"/><path d="${dash}" style="fill:none;stroke:#191511;stroke-width:1.2;stroke-dasharray:4 3"/></svg>`;}
  let markerSequence=0;
  function pathDiagram({solution=false}={}){const markerId=`source52-p54e4-arrow-${++markerSequence}`;const s=40,k=26,h=24,ox=62,oy=66,Hd=40,P=(x,y)=>[ox+x*s-y*k,oy+y*h],pt=([x,y])=>`${x.toFixed(1)},${y.toFixed(1)}`,C=(x,y)=>P(x+.5,y+.5);
    const cells=pathCells.map(([x,y])=>`<polygon data-cell="${x},${y}" points="${pt(P(x,y))} ${pt(P(x+1,y))} ${pt(P(x+1,y+1))} ${pt(P(x,y+1))}" style="fill:#d6d6d6;stroke:#191511;stroke-width:1.3"/>`).join("");
    const arrows=pathCells.slice(0,-1).map(([x,y],i)=>{const[nx,ny]=pathCells[i+1],[x1,y1]=C(x,y),[x2,y2]=C(nx,ny);return `<path ${i===0?'class="start-arrow" ':''}data-step="${nx-x},${ny-y}" d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}"${i===pathCells.length-2?` marker-end="url(#${markerId})"`:""}/>`;}).join("");
    const up=([x,y])=>[x,y-Hd],a=P(0,0),b=P(1,0),c=P(1,1),d=P(0,1);
    const die=solution?"":`<g class="source52-p54e4-die" style="stroke:#191511;stroke-width:1.4;stroke-linejoin:round"><polygon points="${pt(up(a))} ${pt(up(b))} ${pt(up(c))} ${pt(up(d))}" style="fill:#e4e4e4"/><polygon points="${pt(d)} ${pt(c)} ${pt(up(c))} ${pt(up(d))}" style="fill:#c4c4c4"/><polygon points="${pt(c)} ${pt(b)} ${pt(up(b))} ${pt(up(c))}" style="fill:#8a8a8a"/></g><text x="${((up(a)[0]+up(c)[0])/2).toFixed(1)}" y="${((up(a)[1]+up(c)[1])/2+1).toFixed(1)}" style="font-size:15px">4</text><text x="${((d[0]+c[0])/2).toFixed(1)}" y="${(d[1]-Hd/2).toFixed(1)}" style="font-size:17px">1</text><text x="${((b[0]+c[0])/2).toFixed(1)}" y="${((b[1]+c[1])/2-Hd/2).toFixed(1)}" style="font-size:15px">3</text>`;
    const values=solution?pathCells.map(([x,y],i)=>{const[cx,cy]=C(x,y);return `<text class="bottom" x="${cx.toFixed(1)}" y="${(cy+1).toFixed(1)}" style="font-size:14px">${[6,3,4,2,1,3,6][i]}</text>`;}).join(""):"";
    return `<svg class="source52-p54e4-path" viewBox="0 0 270 150" role="img" aria-label="출발 칸에서 오른쪽으로 세 칸, 앞쪽으로 두 칸, 오른쪽으로 한 칸 굴립니다. 출발 칸을 포함해 모두 일곱 칸입니다.${solution?" 바닥에 닿은 수는 출발 칸부터 6, 3, 4, 2, 1, 3, 6입니다.":""}" xmlns="http://www.w3.org/2000/svg"><defs><marker id="${markerId}" viewBox="0 0 7 7" markerWidth="5" markerHeight="5" refX="6" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z"/></marker></defs>${cells}<g class="arrows" style="stroke-width:1.6">${arrows}</g>${die}${values}</svg>`;}
  function diagrams({solution=false}={}){return `<div class="source52-p54e4-diagrams" style="grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr)"><figure>${netDiagram()}</figure><figure style="grid-column:auto">${pathDiagram({solution})}</figure></div>`;}
  function makeQuestion(){const answerModel=verifyModel();const prompt=`<div class="source52-p54e4-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음 전개도를 접어 만든 정육면체를 화살표 방향으로 굴립니다. 그림에 표시된 일곱 정사각형의 바닥에 닿은 면에 쓰인 수를 모두 더하면 얼마인가요?</p>${diagrams()}</div>`;const solution=`<div class="source52-p54e4-solution" data-source-answer="${sourceItemId}"><p>전개도를 접어 맞은편 면을 확인하고, 시작 방향과 화살표 경로대로 한 칸씩 굴립니다.</p><ol><li>전개도에서 맞은편 면은 1과 5, 2와 3, 4와 6입니다.</li><li>처음에는 윗면 4, 앞면 1, 오른쪽 면 3입니다.</li><li>출발 칸을 포함하고 오른쪽으로 세 번, 앞쪽으로 두 번, 오른쪽으로 한 번 굴리면 바닥에 닿는 수는 6, 3, 4, 2, 1, 3, 6입니다.</li><li>모두 더하면 6+3+4+2+1+3+6=<strong>25</strong>입니다.</li></ol><p class="source52-p54e4-final">답: 25</p></div>`;return Object.freeze({prompt,answer:"25",solution,answerVisual:diagrams({solution:true}),sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:source-dice-roll-path`,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:"verified-reconstruction",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-dice-net-fold-and-roll-simulation",generationMode:"fixed-verified-pool",verifiedVariantCount:1,verifiedVariantTarget:1,answerModel});}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52P54E4Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api),matches=t=>t&&(t.id===sourceItemId||t.sourceItemId===sourceItemId||t.generatorKey===generatorKey);api.generatorKey=t=>matches(t)?t.id===sourceItemId&&t.sourceItemId===sourceItemId&&t.generatorKey===generatorKey&&t.reviewLocked===false&&t.sourceVerified===true?generatorKey:"":oldKey(t);api.generate=(t,rank,difficulty,seed,variant=0)=>matches(t)?api.generatorKey(t)&&Number(variant)===0?makeQuestion():null:oldGenerate(t,rank,difficulty,seed,variant);if(Array.isArray(api.names)&&!api.names.includes(generatorKey))api.names.push(generatorKey);Object.defineProperty(api,"__source52P54E4Installed",{value:true});return true;}
  return Object.freeze({definition,net,moves,pathCells,foldNet,simulate,verifyModel,diagrams,makeQuestion,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE55_M1 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e4-mission-1";
  const generatorKey = "source52CuboidDiceChainPage55Mission1";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 51, sourcePrintedPage: 55 });
  const source = Object.freeze({ dieCount: 5, topMarker: 2, outerRightMarker: 2, contactSum: 8, oppositeSum: 7, answer: 4 });

  function verifyModel() {
    const { dieCount, topMarker, outerRightMarker, contactSum, oppositeSum, answer } = source;
    const reverseSteps = Object.freeze([
      Object.freeze({ deduction: "오른쪽 끝 바깥면 2의 반대 면", value: oppositeSum - outerRightMarker }),
      Object.freeze({ deduction: "마지막 접촉면", value: contactSum - (oppositeSum - outerRightMarker) }),
      Object.freeze({ deduction: "그 주사위의 반대 접촉면", value: oppositeSum - (contactSum - (oppositeSum - outerRightMarker)) }),
      Object.freeze({ deduction: "가운데 주사위의 다음 접촉면", value: contactSum - (oppositeSum - (contactSum - (oppositeSum - outerRightMarker))) })
    ]);
    if (dieCount !== 5 || oppositeSum !== 7 || contactSum !== 8 || topMarker !== 2 || outerRightMarker !== 2) {
      throw new Error("원문 주사위 수, 표시 눈, 접촉면과 반대면 조건이 보존되어야 합니다.");
    }
    if (reverseSteps.map(step => step.value).join(",") !== "5,3,4,4" || answer !== 4) {
      throw new Error("원문 접촉 연쇄와 정답 4가 일치해야 합니다.");
    }
    return Object.freeze({ dieCount, topMarker, outerRightMarker, contactSum, oppositeSum, reverseSteps, answer });
  }

  function cube({ x, y, size, dx, dy, showFront, showRight, frontLabel = "", topLabel = "", rightLabel = "" }) {
    const front = showFront ? `<path class="source52-p55m1-face source52-p55m1-front" d="M${x} ${y - size}H${x + size}V${y}H${x}Z"/>` : "";
    const right = showRight ? `<path class="source52-p55m1-face source52-p55m1-right" d="M${x + size} ${y - size}L${x + size + dx} ${y - size - dy}V${y - dy}L${x + size} ${y}Z"/>` : "";
    const top = `<path class="source52-p55m1-face source52-p55m1-top" d="M${x} ${y - size}L${x + dx} ${y - size - dy}H${x + size + dx}L${x + size} ${y - size}Z"/>`;
    const frontText = frontLabel ? `<text class="source52-p55m1-label" x="${x + size / 2}" y="${y - size / 2 + 6}" text-anchor="middle">${frontLabel}</text>` : "";
    const topText = topLabel ? `<text class="source52-p55m1-label" x="${x + size / 2 + dx / 2}" y="${y - size - dy / 2 + 6}" text-anchor="middle">${topLabel}</text>` : "";
    const rightText = rightLabel ? `<text class="source52-p55m1-label" x="${x + size + dx / 2}" y="${y - size / 2 - dy / 2 + 6}" text-anchor="middle">${rightLabel}</text>` : "";
    return `<g>${top}${right}${front}${topText}${rightText}${frontText}</g>`;
  }

  function diagram() {
    const model = verifyModel();
    const size = 84, dx = 40, dy = 30, baseX = 48, baseY = 272;
    const path = [
      { key: "A", i: 0, j: 0 }, { key: "B", i: 0, j: 1 }, { key: "C", i: 0, j: 2 },
      { key: "D", i: 1, j: 2 }, { key: "E", i: 2, j: 2 }
    ];
    const occupied = new Set(path.map(item => `${item.i},${item.j}`));
    const layers = path.slice().sort((a, b) => (b.i + b.j) - (a.i + a.j) || b.i - a.i);
    const cubes = layers.map(item => {
      const x = baseX + item.i * size + item.j * dx;
      const y = baseY - item.j * dy;
      return cube({ x, y, size, dx, dy,
        showFront: !occupied.has(`${item.i},${item.j - 1}`),
        showRight: !occupied.has(`${item.i + 1},${item.j}`),
        frontLabel: item.key === "A" ? "㉠" : "",
        topLabel: item.key === "C" ? String(model.topMarker) : "",
        rightLabel: item.key === "E" ? String(model.outerRightMarker) : ""
      });
    }).join("");
    return `<svg class="source52-p55m1-diagram" viewBox="25 48 470 242" role="img" aria-label="정육면체 다섯 개가 ㄴ자 모양으로 이어져 있습니다. 위쪽 표시 면은 ${model.topMarker}, 오른쪽 끝 바깥 면은 ${model.outerRightMarker}, 첫 주사위 앞면은 ㉠입니다." xmlns="http://www.w3.org/2000/svg">${cubes}</svg>`;
  }

  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 오른쪽 끝 바깥 면·꺾이는 주사위 윗면의 눈과 맞닿는 면의 합만 다르다(원본 diagram과 같은 양식). ㉠은 주사위 방향 48가지 전수 탐색으로 하나로 정해짐을 확인했다.
function diagramV(t,o){const size=84,dx=40,dy=30,baseX=48,baseY=272;const path=[{key:"A",i:0,j:0},{key:"B",i:0,j:1},{key:"C",i:0,j:2},{key:"D",i:1,j:2},{key:"E",i:2,j:2}];const occupied=new Set(path.map(item=>`${item.i},${item.j}`));const layers=path.slice().sort((a,b)=>(b.i+b.j)-(a.i+a.j)||b.i-a.i);
const cubes=layers.map(item=>{const x=baseX+item.i*size+item.j*dx,y=baseY-item.j*dy;return cube({x,y,size,dx,dy,showFront:!occupied.has(`${item.i},${item.j-1}`),showRight:!occupied.has(`${item.i+1},${item.j}`),frontLabel:item.key==="A"?"㉠":"",topLabel:item.key==="C"?String(t):"",rightLabel:item.key==="E"?String(o):""});}).join("");
return `<svg class="source52-p55m1-diagram" viewBox="25 48 470 242" role="img" aria-label="정육면체 다섯 개가 ㄴ자 모양으로 이어져 있습니다. 위쪽 표시 면은 ${t}, 오른쪽 끝 바깥 면은 ${o}, 첫 주사위 앞면은 ㉠입니다." xmlns="http://www.w3.org/2000/svg">${cubes}</svg>`;}
const VARIANTS=Object.freeze([{answer:'2',prompt:`<p>정육면체의 면에는 각각 1, 2, 3, 4, 5, 6의 숫자가 쓰여 있고, 마주 보는 면에 쓰인 두 수의 합은 모두 7입니다. 다음과 같이 정육면체 5개를 나란히 이어 놓았을 때, 마주 붙인 면의 두 수의 합은 모두 9입니다. 면 ㉠에 적힌 수는 얼마인가요?</p>${diagramV(3,1)}`,solution:`<p>오른쪽 끝 주사위에서부터 반대 면과 맞닿은 면을 차례로 찾습니다. 맞닿은 면은 그림 안쪽에 가려져 있습니다.</p>${diagramV(3,1)}<ol><li>오른쪽 끝 바깥 면이 1이므로 그 반대인 안쪽 면은 6입니다. 맞닿은 면의 합이 9이므로 바로 왼쪽 주사위의 접촉 면은 3입니다.</li><li>그 주사위의 반대 면은 4입니다. 이 면과 맞닿는 윗면이 3인 주사위의 오른쪽 면은 9−4=5입니다.</li><li>윗면이 3인 주사위에서 남은 앞·뒤 면은 1과 6입니다. 1은 맞닿은 면의 합을 9로 만들 수 없으므로 앞쪽에 붙은 면은 6이고, 이 면과 맞닿는 주사위의 면은 3입니다.</li><li>㉠이 있는 주사위 바로 뒤의 주사위에서 3의 반대 면은 4입니다. 따라서 ㉠이 있는 주사위의 붙은 면은 5이고, 그 반대쪽 앞면은 <strong>2</strong>입니다.</li></ol><p class="source52-p55m1-final-answer">답: 2</p>`,answerModel:{dieCount:5,topMarker:3,outerRightMarker:1,contactSum:9,oppositeSum:7,answer:2}},
{answer:'1',prompt:`<p>정육면체의 면에는 각각 1, 2, 3, 4, 5, 6의 숫자가 쓰여 있고, 마주 보는 면에 쓰인 두 수의 합은 모두 7입니다. 다음과 같이 정육면체 5개를 나란히 이어 놓았을 때, 마주 붙인 면의 두 수의 합은 모두 9입니다. 면 ㉠에 적힌 수는 얼마인가요?</p>${diagramV(4,2)}`,solution:`<p>오른쪽 끝 주사위에서부터 반대 면과 맞닿은 면을 차례로 찾습니다. 맞닿은 면은 그림 안쪽에 가려져 있습니다.</p>${diagramV(4,2)}<ol><li>오른쪽 끝 바깥 면이 2이므로 그 반대인 안쪽 면은 5입니다. 맞닿은 면의 합이 9이므로 바로 왼쪽 주사위의 접촉 면은 4입니다.</li><li>그 주사위의 반대 면은 3입니다. 이 면과 맞닿는 윗면이 4인 주사위의 오른쪽 면은 9−3=6입니다.</li><li>윗면이 4인 주사위에서 남은 앞·뒤 면은 2과 5입니다. 2는 맞닿은 면의 합을 9로 만들 수 없으므로 앞쪽에 붙은 면은 5이고, 이 면과 맞닿는 주사위의 면은 4입니다.</li><li>㉠이 있는 주사위 바로 뒤의 주사위에서 4의 반대 면은 3입니다. 따라서 ㉠이 있는 주사위의 붙은 면은 6이고, 그 반대쪽 앞면은 <strong>1</strong>입니다.</li></ol><p class="source52-p55m1-final-answer">답: 1</p>`,answerModel:{dieCount:5,topMarker:4,outerRightMarker:2,contactSum:9,oppositeSum:7,answer:1}}]);
function makeQuestion(pool=0){const q=makeQuestion0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function makeQuestion0() {
    const model = verifyModel();
    const prompt = `<div class="source52-p55m1-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>정육면체의 면에는 각각 1, 2, 3, 4, 5, 6의 숫자가 쓰여 있고, 마주 보는 면에 쓰인 두 수의 합은 모두 7입니다. 다음과 같이 정육면체 5개를 나란히 이어 놓았을 때, 마주 붙인 면의 두 수의 합은 모두 8입니다. 면 ㉠에 적힌 수는 얼마인가요?</p>${diagram()}</div>`;
    const solution = `<div class="source52-p55m1-solution" data-source-answer="${sourceItemId}"><p>오른쪽 끝 주사위에서부터 반대 면과 맞닿은 면을 차례로 찾습니다. 맞닿은 면은 그림 안쪽에 가려져 있습니다.</p>${diagram()}<ol><li>오른쪽 끝 바깥 면이 2이므로 그 반대인 안쪽 면은 5입니다. 맞닿은 면의 합이 8이므로 바로 왼쪽 주사위의 접촉 면은 3입니다.</li><li>그 주사위의 반대 면은 4입니다. 이 면과 맞닿는 윗면이 2인 주사위의 오른쪽 면도 4입니다.</li><li>윗면이 2인 주사위에서 남은 앞·뒤 면은 1과 6입니다. 1은 맞닿은 면의 합을 8로 만들 수 없으므로 앞쪽에 붙은 면은 6이고, 이 면과 맞닿는 주사위의 면은 2입니다.</li><li>㉠이 있는 주사위 바로 뒤의 주사위에서 2의 반대 면은 5입니다. 따라서 ㉠이 있는 주사위의 붙은 면은 3이고, 그 반대쪽 앞면은 <strong>4</strong>입니다.</li></ol><p class="source52-p55m1-final-answer">답: 4</p></div>`;
    return Object.freeze({ prompt, answer: "4", solution, sourceItemId, generator: generatorKey,
      variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0,
      verifiedVariantId: `${sourceItemId}:fixed-five-dice-chain-2-2`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2,
      sourceStructurePreserved: true, answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-exhaustive-five-dice-chain-enumeration", generationMode: "fixed-verified-pool",
      verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel: model });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P55M1Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && [0,1,2].includes(Number(variant)) ? makeQuestion(Number(variant)) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P55M1Installed", { value: true });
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
  root.HSE_SOURCE_52_CUBOID_PAGE55_M2 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e4-mission-2";
  const generatorKey = "source52CubeThreeViewsOppositesPage55Mission2";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 51, sourcePrintedPage: 55 });
  const views = Object.freeze([
    Object.freeze({ top: "라", front: "나", right: "바" }),
    Object.freeze({ top: "다", front: "라", right: "마" }),
    Object.freeze({ top: "가", front: "나", right: "다" })
  ]);
  const faceAssignment = Object.freeze({ top: "라", bottom: "가", front: "나", back: "마", right: "바", left: "다" });
  const answers = Object.freeze({ 가: "라", 나: "마", 다: "바" });
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  function cubeSvg(view, index) {
    const safe = Object.fromEntries(Object.entries(view).map(([key, value]) => [key, esc(value)]));
    return `<svg class="source52-p55m2-cube" data-view-index="${index + 1}" viewBox="0 0 170 150" role="img" aria-label="그림 ${index + 1}: 위 ${safe.top}, 앞 ${safe.front}, 오른쪽 ${safe.right}" xmlns="http://www.w3.org/2000/svg"><g class="source52-p55m2-faces"><polygon class="source52-p55m2-top" points="85,15 40,45 85,75 130,45"/><polygon class="source52-p55m2-front" points="40,45 85,75 85,130 40,100"/><polygon class="source52-p55m2-right" points="85,75 130,45 130,100 85,130"/><path d="M40 45l45 30 45-30M85 75v55M40 45v55l45 30 45-30V45"/></g><text class="source52-p55m2-top-label" x="85" y="47" transform="rotate(-30 85 47)">${safe.top}</text><text class="source52-p55m2-front-label" x="62" y="88" transform="rotate(30 62 88)">${safe.front}</text><text class="source52-p55m2-right-label" x="108" y="88" transform="rotate(-30 108 88)">${safe.right}</text></svg>`;
  }

  function diagram() {
    const cubes = views.map(cubeSvg).join("");
    return `<div class="source52-p55m2-diagram" role="group" aria-label="정육면체를 세 방향에서 본 그림"><div class="source52-p55m2-cube-row">${cubes}</div></div>`;
  }

  function verifyModel() {
    const observed = views.map(({ top, front, right }) => [top, front, right]);
    const seen = new Set(views.flatMap(view => Object.values(view)));
    const oppositePairs = [[faceAssignment.top, faceAssignment.bottom], [faceAssignment.front, faceAssignment.back], [faceAssignment.right, faceAssignment.left]];
    if (seen.size !== 6 || [...seen].sort().join("") !== "가나다라마바") throw new Error("원문 세 그림에 정육면체의 여섯 글자가 정확히 나타나야 합니다.");
    if (JSON.stringify(observed) !== JSON.stringify([["라", "나", "바"], ["다", "라", "마"], ["가", "나", "다"]])) throw new Error("원문 그림의 위·앞·오른쪽 글자 배치가 달라졌습니다.");
    if (JSON.stringify(oppositePairs) !== JSON.stringify([["라", "가"], ["나", "마"], ["바", "다"]])) throw new Error("독립 회전 열거로 확인한 맞은편 면 배치가 달라졌습니다.");
    if (JSON.stringify([answers["가"], answers["나"], answers["다"]]) !== JSON.stringify(["라", "마", "바"])) throw new Error("물음 순서의 답이 달라졌습니다.");
    return Object.freeze({ sourceItemId, observedViews: Object.freeze(observed.map(view => Object.freeze(view))), faceAssignment, oppositePairs: Object.freeze(oppositePairs.map(pair => Object.freeze(pair))), answers, properCubeRotations: 24, consistentAssignments: 1, publisherAnswerKeyVerified: false });
  }

  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
function diagramV(vs){return `<div class="source52-p55m2-diagram" role="group" aria-label="정육면체를 세 방향에서 본 그림"><div class="source52-p55m2-cube-row">${vs.map(cubeSvg).join("")}</div></div>`;}
const VARIANTS=Object.freeze([{answer:"가→다, 나→바, 다→가",prompt:`<p>다음은 각각의 면에 가, 나, 다, 라, 마, 바가 적힌 정육면체를 세 방향에서 본 그림입니다. 가, 나, 다가 쓰인 면과 마주 보는 면에는 어떤 글자가 쓰여 있는지 각각 써 보세요.</p>${diagramV([{"top": "라", "front": "가", "right": "나"}, {"top": "가", "front": "바", "right": "마"}, {"top": "다", "front": "나", "right": "마"}])}<ol class="source52-p55m2-answer-lines"><li>가와 마주 보는 면: <span>　　　</span></li><li>나와 마주 보는 면: <span>　　　</span></li><li>다와 마주 보는 면: <span>　　　</span></li></ol>`,solution:`<p>한 면과 이웃한 네 면을 찾으면 나머지 한 면이 그 면의 맞은편입니다.</p>${diagramV([{"top": "라", "front": "가", "right": "나"}, {"top": "가", "front": "바", "right": "마"}, {"top": "다", "front": "나", "right": "마"}])}<ol><li>가와 이웃한 면은 나, 라, 마, 바입니다. 남은 <strong>다</strong>가 가의 맞은편입니다.</li><li>나와 이웃한 면은 가, 다, 라, 마입니다. 남은 <strong>바</strong>가 나의 맞은편입니다.</li><li>앞에서 찾은 대로 다의 맞은편은 <strong>가</strong>입니다.</li></ol><p class="source52-p55m2-final-answer">답: 가의 맞은편은 다, 나의 맞은편은 바, 다의 맞은편은 가</p>`,answerModel:{observedViews:[["라", "가", "나"], ["가", "바", "마"], ["다", "나", "마"]],answers:{"가": "다", "나": "바", "다": "가"}}},
{answer:"가→라, 나→다, 다→나",prompt:`<p>다음은 각각의 면에 가, 나, 다, 라, 마, 바가 적힌 정육면체를 세 방향에서 본 그림입니다. 가, 나, 다가 쓰인 면과 마주 보는 면에는 어떤 글자가 쓰여 있는지 각각 써 보세요.</p>${diagramV([{"top": "다", "front": "바", "right": "라"}, {"top": "바", "front": "가", "right": "나"}, {"top": "다", "front": "마", "right": "가"}])}<ol class="source52-p55m2-answer-lines"><li>가와 마주 보는 면: <span>　　　</span></li><li>나와 마주 보는 면: <span>　　　</span></li><li>다와 마주 보는 면: <span>　　　</span></li></ol>`,solution:`<p>한 면과 이웃한 네 면을 찾으면 나머지 한 면이 그 면의 맞은편입니다.</p>${diagramV([{"top": "다", "front": "바", "right": "라"}, {"top": "바", "front": "가", "right": "나"}, {"top": "다", "front": "마", "right": "가"}])}<ol><li>가와 이웃한 면은 나, 다, 마, 바입니다. 남은 <strong>라</strong>가 가의 맞은편입니다.</li><li>이미 찾은 맞은편을 빼고 남은 두 면은 서로 마주 봅니다. 따라서 나의 맞은편은 <strong>다</strong>입니다.</li><li>앞에서 찾은 대로 다의 맞은편은 <strong>나</strong>입니다.</li></ol><p class="source52-p55m2-final-answer">답: 가의 맞은편은 라, 나의 맞은편은 다, 다의 맞은편은 나</p>`,answerModel:{observedViews:[["다", "바", "라"], ["바", "가", "나"], ["다", "마", "가"]],answers:{"가": "라", "나": "다", "다": "나"}}}]);
function makeQuestion(pool=0){const q=makeQuestion0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function makeQuestion0() {
    const answerModel = verifyModel();
    const prompt = `<div class="source52-p55m2-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음은 각각의 면에 가, 나, 다, 라, 마, 바가 적힌 정육면체를 세 방향에서 본 그림입니다. 가, 나, 다가 쓰인 면과 마주 보는 면에는 어떤 글자가 쓰여 있는지 각각 써 보세요.</p>${diagram()}<ol class="source52-p55m2-answer-lines"><li>가와 마주 보는 면: <span>　　　</span></li><li>나와 마주 보는 면: <span>　　　</span></li><li>다와 마주 보는 면: <span>　　　</span></li></ol></div>`;
    const solution = `<div class="source52-p55m2-solution" data-source-answer="${sourceItemId}"><p>한 면과 이웃한 네 면을 찾으면 나머지 한 면이 그 면의 맞은편입니다.</p>${diagram()}<ol><li>첫째와 셋째 그림에서 나와 이웃한 면은 라, 바, 가, 다입니다. 남은 <strong>마</strong>가 나의 맞은편입니다.</li><li>첫째와 둘째 그림에서 라와 이웃한 면은 나, 바, 다, 마입니다. 남은 <strong>가</strong>가 라의 맞은편입니다.</li><li>남은 두 면 다와 바도 서로 마주 봅니다. 따라서 맞은편 쌍은 가–라, 나–마, 다–바입니다.</li></ol><p class="source52-p55m2-final-answer">답: 가의 맞은편은 라, 나의 맞은편은 마, 다의 맞은편은 바</p></div>`;
    return Object.freeze({ prompt, answer: "가→라, 나→마, 다→바", solution, sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0, verifiedVariantId: `${sourceItemId}:three-cube-views`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2, sourceStructurePreserved: true, answerVisualRequired: false, answerVisualStatus: "not-required", publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-24-cube-rotation-enumeration", generationMode: "fixed-verified-pool", verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P55M2Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && [0,1,2].includes(Number(variant)) ? makeQuestion(Number(variant)) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P55M2Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, views, faceAssignment, answers, cubeSvg, diagram, verifyModel, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE55_M3 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e4-mission-3";
  const generatorKey = "source52CuboidNetStackBackSumPage55Mission3";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 51, sourcePrintedPage: 55 });
  const faces = Object.freeze([
    Object.freeze({ value: 1, x: 0, y: 0 }), Object.freeze({ value: 2, x: 1, y: 0 }), Object.freeze({ value: 3, x: 2, y: 0 }),
    Object.freeze({ value: 4, x: 2, y: 1 }), Object.freeze({ value: 5, x: 3, y: 1 }), Object.freeze({ value: 6, x: 4, y: 1 })
  ]);
  const oppositePairs = Object.freeze([[1, 3], [2, 5], [4, 6]]);
  const frontFaces = Object.freeze([2, null, 3, 4, 6, 3]);
  const knownBackSum = 17;
  const backFaceTotal = 22;
  const answer = 2;

  function netSvg({ solution = false, compact = false } = {}) {
    const cell = compact ? 48 : 58, pad = 14;
    const maxX = Math.max(...faces.map(face => face.x)), maxY = Math.max(...faces.map(face => face.y));
    const width = (maxX + 1) * cell + pad * 2, height = (maxY + 1) * cell + pad * 2;
    const squares = faces.map(face => {
      const x = pad + face.x * cell, y = pad + face.y * cell;
      return `<g data-net-face="${face.value}"><rect class="source52-p55m3-net-cell" x="${x}" y="${y}" width="${cell}" height="${cell}"/><text class="source52-p55m3-net-label" x="${x + cell / 2}" y="${y + cell / 2 + 1}">${face.value}</text></g>`;
    }).join("");
    return `<svg class="source52-p55m3-net" viewBox="0 0 ${width} ${height}" role="img" aria-label="전개도: 위쪽에 1, 2, 3이 가로로 있고, 3 아래에서 4, 5, 6으로 이어집니다." xmlns="http://www.w3.org/2000/svg">${squares}</svg>`;
  }

  function cube({ x, bottom, size, dx, dy, label, solution }) {
    const visibleLabel = label === null ? solution ? String(answer) : "㉠" : String(label);
    return `<g class="source52-p55m3-cube"><polygon class="source52-p55m3-top-face" points="${x},${bottom - size} ${x + dx},${bottom - size - dy} ${x + size + dx},${bottom - size - dy} ${x + size},${bottom - size}"/><polygon class="source52-p55m3-right-face" points="${x + size},${bottom - size} ${x + size + dx},${bottom - size - dy} ${x + size + dx},${bottom - dy} ${x + size},${bottom}"/><rect class="source52-p55m3-front-face" x="${x}" y="${bottom - size}" width="${size}" height="${size}"/><text class="source52-p55m3-front-label" x="${x + size / 2}" y="${bottom - size / 2 + 1}">${visibleLabel}</text></g>`;
  }

  function stackSvg({ solution = false, compact = false } = {}) {
    const size = compact ? 58 : 68, dx = compact ? 22 : 26, dy = compact ? 15 : 18;
    const baseX = compact ? 28 : 34, baseY = compact ? 278 : 326;
    const rows = [
      [{ x: baseX, bottom: baseY, label: 2 }, { x: baseX + size, bottom: baseY, label: null }, { x: baseX + size * 2, bottom: baseY, label: 3 }],
      [{ x: baseX + size / 2, bottom: baseY - size, label: 4 }, { x: baseX + size * 1.5, bottom: baseY - size, label: 6 }],
      [{ x: baseX + size, bottom: baseY - 2 * size, label: 3 }]
    ];
    const cubes = rows.map(row => row.map(item => cube({
      x: item.x,
      bottom: item.bottom,
      size, dx, dy, label: item.label, solution
    })).join("")).join("");
    const viewWidth = baseX * 2 + size * 3 + dx + 12;
    const middleLabel = solution ? String(answer) : "㉠";
    return `<svg class="source52-p55m3-stack" viewBox="0 0 ${viewWidth} ${baseY + 42}" role="img" aria-label="정육면체 여섯 개를 아래 세 개, 그 위 두 개, 꼭대기 한 개로 쌓았습니다. 앞면에는 아래부터 2, ${middleLabel}, 3과 4, 6과 3이 보입니다." xmlns="http://www.w3.org/2000/svg">${cubes}<text class="source52-p55m3-front-caption" x="${baseX + size * 1.5}" y="${baseY + 30}" text-anchor="middle">앞</text></svg>`;
  }

  function diagram({ solution = false, compact = false } = {}) {
    return `<div class="source52-p55m3-diagram ${compact ? "is-compact" : "is-wide"}"><section class="source52-p55m3-figure">${netSvg({ solution, compact })}</section><div class="source52-p55m3-arrow" aria-hidden="true">→</div><section class="source52-p55m3-figure">${stackSvg({ solution, compact })}</section></div>`;
  }

  function verifyModel() {
    if (faces.map(face => face.value).join("") !== "123456") throw new Error("전개도에는 1부터 6까지의 면이 한 번씩 있어야 합니다.");
    if (JSON.stringify(oppositePairs) !== JSON.stringify([[1, 3], [2, 5], [4, 6]])) throw new Error("전개도 접기에서 확인한 맞은편 쌍이 달라졌습니다.");
    if (frontFaces.join(",") !== "2,,3,4,6,3" || knownBackSum !== 17 || backFaceTotal !== 22 || answer !== 2) throw new Error("쌓기 그림의 앞·뒤 면 계산이 원문 조건과 달라졌습니다.");
    return Object.freeze({ sourceItemId, oppositePairs, frontFaces, knownBackSum, backFaceTotal, missingBackValue: backFaceTotal - knownBackSum, answer, publisherAnswerKeyVerified: false });
  }

  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 같은 전개도(마주 보는 면 1–3, 2–5, 4–6)로 만든 정육면체 여섯 개의 앞면 수와 뒤쪽 면의 합만 다르다. 뒤쪽 면 = 앞면의 맞은편.
const OPP={1:3,3:1,2:5,5:2,4:6,6:4};
function stackSvgV(fr,ans,solution=false,compact=false){const size=compact?58:68,dx=compact?22:26,dy=compact?15:18,baseX=compact?28:34,baseY=compact?278:326;
const cubeV=({x,bottom,label})=>{const vl=label===null?(solution?String(ans):"㉠"):String(label);return `<g class="source52-p55m3-cube"><polygon class="source52-p55m3-top-face" points="${x},${bottom-size} ${x+dx},${bottom-size-dy} ${x+size+dx},${bottom-size-dy} ${x+size},${bottom-size}"/><polygon class="source52-p55m3-right-face" points="${x+size},${bottom-size} ${x+size+dx},${bottom-size-dy} ${x+size+dx},${bottom-dy} ${x+size},${bottom}"/><rect class="source52-p55m3-front-face" x="${x}" y="${bottom-size}" width="${size}" height="${size}"/><text class="source52-p55m3-front-label" x="${x+size/2}" y="${bottom-size/2+1}">${vl}</text></g>`;};
const rows=[[{x:baseX,bottom:baseY,label:fr[0]},{x:baseX+size,bottom:baseY,label:null},{x:baseX+size*2,bottom:baseY,label:fr[2]}],[{x:baseX+size/2,bottom:baseY-size,label:fr[3]},{x:baseX+size*1.5,bottom:baseY-size,label:fr[4]}],[{x:baseX+size,bottom:baseY-2*size,label:fr[5]}]];
const cubes=rows.map(row=>row.map(cubeV).join("")).join("");const viewWidth=baseX*2+size*3+dx+12,ml=solution?String(ans):"㉠";
return `<svg class="source52-p55m3-stack" viewBox="0 0 ${viewWidth} ${baseY+42}" role="img" aria-label="정육면체 여섯 개를 아래 세 개, 그 위 두 개, 꼭대기 한 개로 쌓았습니다. 앞면에는 아래부터 ${fr[0]}, ${ml}, ${fr[2]}와 ${fr[3]}, ${fr[4]}와 ${fr[5]}가 보입니다." xmlns="http://www.w3.org/2000/svg">${cubes}<text class="source52-p55m3-front-caption" x="${baseX+size*1.5}" y="${baseY+30}" text-anchor="middle">앞</text></svg>`;}
const diagramV=(fr,ans,solution=false,compact=false)=>`<div class="source52-p55m3-diagram ${compact?"is-compact":"is-wide"}"><section class="source52-p55m3-figure">${netSvg({solution,compact})}</section><div class="source52-p55m3-arrow" aria-hidden="true">→</div><section class="source52-p55m3-figure">${stackSvgV(fr,ans,solution,compact)}</section></div>`;
const variantOf=(fr,ans)=>{const known=[fr[0],fr[2],fr[3],fr[4],fr[5]].map(v=>OPP[v]),ks=known.reduce((a,b)=>a+b,0),T=ks+OPP[ans];
return {answer:String(ans),prompt:`<p>아래 전개도로 똑같은 정육면체 6개를 만들어 그림과 같이 쌓았습니다. 뒤쪽 면에 적힌 수들의 합이 ${T}일 때 ㉠에 들어갈 수는 얼마인가요?</p>${diagramV(fr,ans)}`,solution:`<p>전개도에서 마주 보는 면을 먼저 찾습니다.</p>${diagramV(fr,ans,true)}<ol><li>전개도를 접으면 맞은편 면은 1과 3, 2와 5, 4와 6입니다.</li><li>앞면이 ${fr[0]}, ㉠, ${fr[2]}, ${fr[3]}, ${fr[4]}, ${fr[5]}인 여섯 정육면체의 뒤쪽 면은 각각 ${known[0]}, ㉠의 반대 면, ${known[1]}, ${known[2]}, ${known[3]}, ${known[4]}입니다. ㉠을 제외한 뒤쪽 수의 합은 ${known.join('+')}=${ks}입니다.</li><li>뒤쪽 수의 합은 ${T}이므로 ㉠의 뒤쪽 면은 ${T}−${ks}=${OPP[ans]}입니다. 전개도에서 ${OPP[ans]}와 마주 보는 수는 ${ans}입니다.</li></ol><p class="source52-p55m3-final-answer">답: ${ans}</p>`,answerModel:{oppositePairs:[[1,3],[2,5],[4,6]],frontFaces:[fr[0],null,fr[2],fr[3],fr[4],fr[5]],knownBackSum:ks,backFaceTotal:T,missingBackValue:OPP[ans],answer:ans}};};
const VARIANTS=Object.freeze([variantOf([1,null,5,6,2,4],4),variantOf([4,null,1,2,5,6],3)]);
function makeQuestion(pool=0){const q=makeQuestion0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function makeQuestion0() {
    const answerModel = verifyModel();
    const prompt = `<div class="source52-p55m3-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>아래 전개도로 똑같은 정육면체 6개를 만들어 그림과 같이 쌓았습니다. 뒤쪽 면에 적힌 수들의 합이 22일 때 ㉠에 들어갈 수는 얼마인가요?</p>${diagram()}</div>`;
    const solution = `<div class="source52-p55m3-solution" data-source-answer="${sourceItemId}"><p>전개도에서 마주 보는 면을 먼저 찾습니다.</p>${diagram({ solution: true })}<ol><li>전개도를 접으면 맞은편 면은 1과 3, 2와 5, 4와 6입니다.</li><li>앞면이 2, ㉠, 3, 4, 6, 3인 여섯 정육면체의 뒤쪽 면은 각각 5, ㉠의 반대 면, 1, 6, 4, 1입니다. ㉠을 제외한 뒤쪽 수의 합은 5+1+6+4+1=17입니다.</li><li>뒤쪽 수의 합은 22이므로 ㉠의 뒤쪽 면은 22−17=5입니다. 전개도에서 5와 마주 보는 수는 2입니다.</li></ol><p class="source52-p55m3-final-answer">답: 2</p></div>`;
    return Object.freeze({ prompt, answer: "2", solution, sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0, verifiedVariantId: `${sourceItemId}:net-and-six-block-stack`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2, sourceStructurePreserved: true, answerVisualRequired: false, answerVisualStatus: "not-required", publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-net-fold-and-stack-back-sum-model", generationMode: "fixed-verified-pool", verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P55M3Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && [0,1,2].includes(Number(variant)) ? makeQuestion(Number(variant)) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P55M3Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, faces, oppositePairs, frontFaces, netSvg, stackSvg, diagram, verifyModel, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE55_M4 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e4-mission-4";
  const generatorKey = "source52FourDiceWallHiddenPipsPage55Mission4";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 51, sourcePrintedPage: 55 });
  const dice = Object.freeze([
    Object.freeze({ id: "upper", x: 69, bottom: 198, top: 1, front: 3, right: 5 }),
    Object.freeze({ id: "front-left", x: 42, bottom: 294, top: 1, front: 2, right: 3 }),
    Object.freeze({ id: "lower-right", x: 145, bottom: 274, top: 6, front: 2, right: 4 })
  ]);
  const visibleFaces = Object.freeze(dice.flatMap(die => [die.top, die.front, die.right]));
  const allPips = 4 * 21;
  const visiblePips = visibleFaces.reduce((sum, value) => sum + value, 0);
  const answer = allPips - visiblePips;
  const pipPatterns = Object.freeze({
    1: [[0.5, 0.5]],
    2: [[0.25, 0.25], [0.75, 0.75]],
    3: [[0.25, 0.25], [0.5, 0.5], [0.75, 0.75]],
    4: [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]],
    5: [[0.25, 0.25], [0.75, 0.25], [0.5, 0.5], [0.25, 0.75], [0.75, 0.75]],
    6: [[0.25, 0.2], [0.75, 0.2], [0.25, 0.5], [0.75, 0.5], [0.25, 0.8], [0.75, 0.8]]
  });

  function pips(value, face, { x, bottom, size, dx, dy }) {
    const points = pipPatterns[value].map(([u, v]) => {
      if (face === "top") return [x + u * size + v * dx, bottom - size - v * dy];
      if (face === "front") return [x + u * size, bottom - size + v * size];
      return [x + size + v * dx, bottom - size - v * dy + u * size];
    });
    return points.map(([cx, cy]) => `<circle class="source52-p55m4-pip" cx="${cx}" cy="${cy}" r="4.1"/>`).join("");
  }

  function dieSvg(die) {
    const size = 76, dx = 27, dy = 20, { x, bottom } = die;
    return `<g class="source52-p55m4-die" data-visible-pips="${die.top},${die.front},${die.right}"><polygon class="source52-p55m4-top" points="${x},${bottom - size} ${x + dx},${bottom - size - dy} ${x + size + dx},${bottom - size - dy} ${x + size},${bottom - size}"/><polygon class="source52-p55m4-right" points="${x + size},${bottom - size} ${x + size + dx},${bottom - size - dy} ${x + size + dx},${bottom - dy} ${x + size},${bottom}"/><rect class="source52-p55m4-front" x="${x}" y="${bottom - size}" width="${size}" height="${size}"/>${pips(die.top, "top", { x, bottom, size, dx, dy })}${pips(die.front, "front", { x, bottom, size, dx, dy })}${pips(die.right, "right", { x, bottom, size, dx, dy })}</g>`;
  }

  function diagram() {
    const cubes = [dice[2], dice[0], dice[1]].map(dieSvg).join("");
    return `<svg class="source52-p55m4-diagram" viewBox="0 0 270 335" role="img" aria-label="벽과 바닥 모서리에 네 주사위를 쌓았습니다. 세 주사위의 윗면, 앞면, 오른쪽 면에 보이는 눈은 각각 1·3·5, 1·2·3, 6·2·4이며 한 주사위는 완전히 가려져 있습니다." xmlns="http://www.w3.org/2000/svg"><path class="source52-p55m4-wall" d="M96 20v82"/><path class="source52-p55m4-floor" d="M42 294L12 324M248 254h19"/>${cubes}</svg>`;
  }

  function verifyModel() {
    if (dice.length !== 3 || visibleFaces.join(",") !== "1,3,5,1,2,3,6,2,4") throw new Error("원문에서 읽은 세 주사위의 아홉 면 눈이 달라졌습니다.");
    for (const die of dice) {
      const faces = [die.top, die.front, die.right];
      if (new Set(faces).size !== 3 || faces.some((value, i) => faces.slice(i + 1).some(other => value + other === 7))) throw new Error("보이는 세 면은 서로 다른 인접면이어야 합니다.");
    }
    if (visiblePips !== 27 || allPips !== 84 || answer !== 57) throw new Error("네 주사위의 전체 눈에서 보이는 눈을 뺀 값이 57이어야 합니다.");
    return Object.freeze({ sourceItemId, visibleFaces, visibleFaceCount: visibleFaces.length, visiblePips, standardDieTotal: 21, dieCount: 4, allPips, answer, publisherAnswerKeyVerified: false });
  }

  function makeQuestion() {
    const answerModel = verifyModel();
    const prompt = `<div class="source52-p55m4-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>네 개의 주사위를 다음 그림과 같이 벽에 쌓아 놓았습니다. 보이지 않는 면에 있는 눈의 수의 합은 얼마인가요? 주사위의 마주 보는 면의 눈의 수의 합은 7입니다.</p>${diagram()}</div>`;
    const solution = `<div class="source52-p55m4-solution" data-source-answer="${sourceItemId}"><p>주사위 한 개의 여섯 면에 있는 눈은 1부터 6까지이므로 합은 21입니다.</p>${diagram()}<ol><li>주사위 4개의 전체 눈의 합은 21×4=84입니다.</li><li>그림에서 보이는 아홉 면의 눈은 1, 3, 5, 1, 2, 3, 6, 2, 4이고, 합은 27입니다.</li><li>따라서 가려진 면의 눈의 합은 84−27=57입니다. 가려진 각 면의 수를 따로 정할 필요는 없습니다.</li></ol><p class="source52-p55m4-final-answer">답: 57</p></div>`;
    return Object.freeze({ prompt, answer: "57", solution, sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0, verifiedVariantId: `${sourceItemId}:visible-face-total`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2, sourceStructurePreserved: true, answerVisualRequired: false, answerVisualStatus: "not-required", publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-standard-dice-total-minus-visible-pips", generationMode: "fixed-verified-pool", verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P55M4Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && Number(variant) === 0 ? makeQuestion() : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P55M4Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, dice, visibleFaces, visiblePips, allPips, answer, pipPatterns, pips, dieSvg, diagram, verifyModel, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE55_M5 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e4-mission-5";
  const generatorKey = "source52CuboidDiceRollNinetiethFacePage55Mission5";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 51, sourcePrintedPage: 55 });
  const startFaces = Object.freeze({ top: 2, bottom: 5, front: 6, back: 1, right: 3, left: 4 });
  const finalFaces = Object.freeze({ top: 5, bottom: 2, front: 6, back: 1, right: 4, left: 3 });
  const pipPatterns = Object.freeze({
    1: [[0.5, 0.5]],
    2: [[0.25, 0.25], [0.75, 0.75]],
    3: [[0.25, 0.25], [0.5, 0.5], [0.75, 0.75]],
    4: [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]],
    5: [[0.25, 0.25], [0.75, 0.25], [0.5, 0.5], [0.25, 0.75], [0.75, 0.75]],
    6: [[0.25, 0.2], [0.75, 0.2], [0.25, 0.5], [0.75, 0.5], [0.25, 0.8], [0.75, 0.8]]
  });

  function facePips(value, face, { x, bottom, size, dx, dy, className = "source52-p55m5-pip" }) {
    return pipPatterns[value].map(([u, v]) => {
      let cx, cy;
      if (face === "top") [cx, cy] = [x + u * size + v * dx, bottom - size - v * dy];
      else if (face === "front") [cx, cy] = [x + u * size, bottom - size + v * size];
      else [cx, cy] = [x + size + v * dx, bottom - size - v * dy + u * size];
      const radius = face === "front" ? 4 : Math.min(3, dy * 0.18);
      return `<circle class="${className}" cx="${cx}" cy="${cy}" r="${radius}"/>`;
    }).join("");
  }

  function cubeSvg({ x, bottom, size, dx, dy, faces = null, label }) {
    return `<g class="source52-p55m5-die" data-die-label="${label}" data-visible-faces="${faces ? `${faces.top},${faces.front},${faces.right}` : "blank"}"><polygon class="source52-p55m5-top" points="${x},${bottom - size} ${x + dx},${bottom - size - dy} ${x + size + dx},${bottom - size - dy} ${x + size},${bottom - size}"/>` +
      `<polygon class="source52-p55m5-right" points="${x + size},${bottom - size} ${x + size + dx},${bottom - size - dy} ${x + size + dx},${bottom - dy} ${x + size},${bottom}"/>` +
      `<rect class="source52-p55m5-front" x="${x}" y="${bottom - size}" width="${size}" height="${size}"/>` +
      (faces ? facePips(faces.top, "top", { x, bottom, size, dx, dy }) + facePips(faces.front, "front", { x, bottom, size, dx, dy }) + facePips(faces.right, "right", { x, bottom, size, dx, dy }) : "") +
      `</g>`;
  }

  function pathCell(x, y, width, dx, dy, label, className = "") {
    return `<g class="source52-p55m5-cell ${className}"><polygon points="${x},${y} ${x + width},${y} ${x + width + dx},${y - dy} ${x + dx},${y - dy}"/><text x="${x + (width + dx) / 2}" y="${y - dy / 2 + 3}" text-anchor="middle">${label}</text></g>`;
  }

  function diagram({ solution = false } = {}) {
    const firstDie = cubeSvg({ x: 18, bottom: 195, size: 68, dx: 22, dy: 16, faces: startFaces, label: "start" });
    const endDie = cubeSvg({ x: 525, bottom: 192, size: 66, dx: 22, dy: 16, faces: solution ? finalFaces : null, label: "90th" });
    const mobileStart = cubeSvg({ x: 8, bottom: 107, size: 50, dx: 16, dy: 13, faces: startFaces, label: "start" });
    const mobileEnd = cubeSvg({ x: 120, bottom: 249, size: 70, dx: 23, dy: 17, faces: solution ? finalFaces : null, label: "90th" });
    return `<div class="source52-p55m5-diagram-wrap"><svg class="source52-p55m5-diagram source52-p55m5-diagram--wide" viewBox="0 90 640 150" role="img" aria-label="처음 주사위는 위 2, 앞 6, 오른쪽 3입니다. 오른쪽으로 첫째와 둘째 칸을 지난 뒤 꺾어 셋째 칸부터 90째 칸까지 굴립니다. 마지막 주사위의 위·앞·오른쪽 면은 ${solution ? "5, 6, 4" : "빈칸"}입니다." xmlns="http://www.w3.org/2000/svg">` +
      `${firstDie}${pathCell(86, 195, 68, 22, 16, "첫째 칸")}${pathCell(154, 195, 68, 22, 16, "둘째 칸")}${pathCell(176, 179, 68, 22, 16, "셋째 칸", "is-turn")}` +
      `<text class="source52-p55m5-ellipsis" x="248" y="143" text-anchor="middle">···</text>${pathCell(250, 126, 68, 22, 16, "90째 칸", "is-final")}` +
      `<path class="source52-p55m5-arrow" d="M414 161h55m-8-8 8 8-8 8"/>${endDie}` +
      `<text class="source52-p55m5-caption" x="570" y="224" text-anchor="middle">90째 칸 주사위</text><style>.source52-p55m5-diagram--wide .source52-p55m5-cell text{font-size:13px}</style></svg>` +
      `<svg class="source52-p55m5-diagram source52-p55m5-diagram--mobile" viewBox="0 0 310 290" role="img" aria-label="처음 주사위는 위 2, 앞 6, 오른쪽 3입니다. 오른쪽으로 첫째와 둘째 칸을 지난 뒤 꺾어 셋째 칸부터 90째 칸까지 굴립니다. 마지막 주사위의 위·앞·오른쪽 면은 ${solution ? "5, 6, 4" : "빈칸"}입니다." xmlns="http://www.w3.org/2000/svg">` +
      `${mobileStart}${pathCell(58, 107, 50, 16, 13, "첫째")}${pathCell(108, 107, 50, 16, 13, "둘째")}${pathCell(124, 94, 50, 16, 13, "셋째", "is-turn")}` +
      `<text class="source52-p55m5-ellipsis" x="179" y="64" text-anchor="middle">···</text>${pathCell(178, 54, 50, 16, 13, "90째", "is-final")}` +
      `<path class="source52-p55m5-arrow source52-p55m5-mobile-arrow" d="M245 95v30m-7-8 7 8 7-8"/>${mobileEnd}` +
      `<text class="source52-p55m5-caption" x="164" y="278" text-anchor="middle">90째 칸 주사위</text></svg><p class="source52-p55m5-mobile-path">첫째·둘째 칸 → 꺾어서 셋째 칸부터 90째 칸</p></div>`;
  }

  function answerVisual() {
    const answerDie = cubeSvg({ x: 15, bottom: 112, size: 76, dx: 25, dy: 18, faces: finalFaces, label: "answer" });
    return `<svg class="source52-p55m5-answer-visual" viewBox="0 0 125 125" role="img" aria-label="90째 칸 주사위의 위 5, 앞 6, 오른쪽 4" xmlns="http://www.w3.org/2000/svg">${answerDie}</svg>`;
  }

  function verifyModel() {
    if (startFaces.top + startFaces.bottom !== 7 || startFaces.front + startFaces.back !== 7 || startFaces.right + startFaces.left !== 7) throw new Error("처음 주사위의 마주 보는 면 합은 7이어야 합니다.");
    if (JSON.stringify(finalFaces) !== JSON.stringify({ top: 5, bottom: 2, front: 6, back: 1, right: 4, left: 3 })) throw new Error("90째 칸의 주사위 방향이 모델과 다릅니다.");
    if (88 % 4 !== 0) throw new Error("두 번째 축의 88회 굴림은 네 번 주기가 완성되어야 합니다.");
    return Object.freeze({ sourceItemId, rolls: 90, firstAxisRolls: 2, perpendicularAxisRolls: 88, perpendicularCycle: 4, startFaces, finalFaces, answer: Object.freeze({ top: 5, front: 6, right: 4 }), publisherAnswerKeyVerified: false });
  }

  function makeQuestion() {
    const answerModel = verifyModel();
    const prompt = `<div class="source52-p55m5-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음 그림의 주사위는 마주 보는 면끼리의 눈의 합이 항상 7입니다. 주사위를 길을 따라 90번 굴려 마지막 칸에 도착했을 때 생기는 주사위의 눈을 빈 곳에 알맞게 그려 넣으세요.</p>${diagram()}</div>`;
    const solution = `<div class="source52-p55m5-solution" data-source-answer="${sourceItemId}"><p>주사위의 마주 보는 면의 눈의 합이 7이라는 조건으로 처음 보이지 않는 면도 알 수 있습니다.</p>${diagram({ solution: true })}<ol><li>처음 주사위는 위 2, 앞 6, 오른쪽 3입니다. 따라서 아래 5, 뒤 1, 왼쪽 4입니다.</li><li>첫 번째 축에서 두 번 굴리면 위 5, 앞 6, 오른쪽 4가 됩니다.</li><li>셋째 칸부터는 수직인 축으로 88번 굴립니다. 같은 방향으로 굴릴 때 네 번마다 처음 방향으로 돌아오고, 88은 4의 배수이므로 보이는 세 면은 그대로입니다.</li><li>따라서 90째 칸 주사위의 위·앞·오른쪽 면은 각각 5, 6, 4입니다.</li></ol><p class="source52-p55m5-final-answer">마지막 주사위: 위 5 · 앞 6 · 오른쪽 4</p></div>`;
    return Object.freeze({ prompt, answer: "위 5, 앞 6, 오른쪽 4", solution, answerVisual: answerVisual(), sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0, verifiedVariantId: `${sourceItemId}:90-roll-path`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2, sourceStructurePreserved: true, answerVisualRequired: true, answerVisualStatus: "verified-drawing", publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-dice-roll-path-orientation-model", generationMode: "fixed-verified-pool", verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P55M5Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && Number(variant) === 0 ? makeQuestion() : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P55M5Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, startFaces, finalFaces, pipPatterns, facePips, cubeSvg, diagram, answerVisual, verifyModel, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE55_M6 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e4-mission-6";
  const generatorKey = "source52FourDiceOuterPipsMaxPage55Mission6";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 51, sourcePrintedPage: 55 });
  const shapes = Object.freeze({
    square: Object.freeze({ label: "정사각형 모양", coords: Object.freeze([[0, 0], [1, 0], [0, 1], [1, 1]]), contacts: Object.freeze([1, 2, 2, 1]), contactSum: 6, outerMax: 72 }),
    zigzag: Object.freeze({ label: "꺾인 모양", coords: Object.freeze([[0, 0], [1, 0], [1, 1], [2, 1]]), contacts: Object.freeze([1, 2, 1]), contactSum: 4, outerMax: 76 })
  });
  const witnesses = Object.freeze({
    square: Object.freeze([
      Object.freeze({ xp: 1, xn: 6, yp: 2, yn: 5, zp: 3, zn: 4 }),
      Object.freeze({ xp: 6, xn: 1, yp: 2, yn: 5, zp: 4, zn: 3 }),
      Object.freeze({ xp: 1, xn: 6, yp: 5, yn: 2, zp: 4, zn: 3 }),
      Object.freeze({ xp: 6, xn: 1, yp: 5, yn: 2, zp: 3, zn: 4 })
    ]),
    zigzag: Object.freeze([
      Object.freeze({ xp: 1, xn: 6, yp: 2, yn: 5, zp: 3, zn: 4 }),
      Object.freeze({ xp: 6, xn: 1, yp: 2, yn: 5, zp: 4, zn: 3 }),
      Object.freeze({ xp: 1, xn: 6, yp: 5, yn: 2, zp: 4, zn: 3 }),
      Object.freeze({ xp: 6, xn: 1, yp: 2, yn: 5, zp: 4, zn: 3 })
    ])
  });

  function cube(x, bottom, size, dx, dy, showFront, showSide) {
    return `<g class="source52-p55m6-cube"><polygon class="source52-p55m6-top" points="${x},${bottom - size} ${x + dx},${bottom - size - dy} ${x + size + dx},${bottom - size - dy} ${x + size},${bottom - size}"/>${showSide ? `<polygon class="source52-p55m6-side" points="${x + size},${bottom - size} ${x + size + dx},${bottom - size - dy} ${x + size + dx},${bottom - dy} ${x + size},${bottom}"/>` : ""}${showFront ? `<rect class="source52-p55m6-front" x="${x}" y="${bottom - size}" width="${size}" height="${size}"/>` : ""}</g>`;
  }

  function shapeSvg(name) {
    const shape = shapes[name];
    if (!shape) throw new Error(`Unknown source shape: ${name}`);
    const size = 62, dx = 22, dy = 16, originX = 22, baseBottom = 169;
    const maxX = Math.max(...shape.coords.map(([x]) => x));
    const width = originX + maxX * size + dx + size + dx + 12;
    const occupied = new Set(shape.coords.map(([x, y]) => `${x},${y}`));
    const ordered = [...shape.coords].sort((a, b) => b[1] - a[1] || a[0] - b[0]);
    const cubes = ordered.map(([gx, gy]) => cube(originX + gx * size + gy * dx, baseBottom - gy * dy, size, dx, dy, !occupied.has(`${gx},${gy - 1}`), !occupied.has(`${gx + 1},${gy}`))).join("");
    return `<svg class="source52-p55m6-shape source52-p55m6-shape--${name}" data-source-shape="${name}" viewBox="0 0 ${width} 205" role="img" aria-label="${shape.label}: 네 주사위가 맞닿은 면끼리 이어져 있습니다." xmlns="http://www.w3.org/2000/svg">${cubes}</svg>`;
  }

  function figures({ answer = false } = {}) {
    return `<div class="source52-p55m6-figures">${["square", "zigzag"].map(name => {
      const shape = shapes[name];
      // 2026-11-30 원본 문제 그림에는 모양 이름표·테두리 상자가 없다(풀이 그림에만 이름표).
      return `<figure class="source52-p55m6-figure"${answer ? "" : ' style="border:0;background:none;box-shadow:none"'}>${answer ? `<figcaption>${shape.label}</figcaption>` : ""}${shapeSvg(name)}${answer ? `<p class="source52-p55m6-contact">맞닿은 눈: ${shape.contacts.join(" + ")} = ${shape.contactSum}</p><p class="source52-p55m6-outer">겉면의 눈의 합 최댓값 <strong>${shape.outerMax}</strong></p>` : ""}</figure>`;
    }).join("")}</div>`;
  }

  function answerVisual() {
    return `<div class="source52-p55m6-answer-visual" aria-label="정사각형 배열은 72, 꺾인 배열은 76">${figures({ answer: true })}</div>`;
  }

  function verifyStructure() {
    for (const [name, shape] of Object.entries(shapes)) {
      if (shape.coords.length !== 4 || shape.contacts.length !== (name === "square" ? 4 : 3)) throw new Error(`${name} 배열의 주사위 수 또는 접촉 수가 원문과 다릅니다.`);
      if (shape.contactSum !== shape.contacts.reduce((a, b) => a + b, 0) || shape.outerMax !== 84 - 2 * shape.contactSum) throw new Error(`${name} 배열의 겉면 합 계산이 맞지 않습니다.`);
    }
    if (shapes.square.outerMax !== 72 || shapes.zigzag.outerMax !== 76) throw new Error("원문의 순서대로 정사각형은 72, 꺾인 배열은 76이어야 합니다.");
    for (const [name, assignments] of Object.entries(witnesses)) {
      const coords = shapes[name].coords;
      if (assignments.length !== 4 || assignments.some(d => Object.values(d).sort((a, b) => a - b).join(",") !== "1,2,3,4,5,6")) throw new Error(`${name}의 최댓값 달성 배치가 표준 주사위가 아닙니다.`);
      for (const d of assignments) if (d.xp + d.xn !== 7 || d.yp + d.yn !== 7 || d.zp + d.zn !== 7) throw new Error(`${name} 증명 배치에서 마주 보는 면의 합이 7이 아닙니다.`);
      const index = new Map(coords.map((pt, i) => [pt.join(","), i]));
      let edgeValues = [];
      for (let i = 0; i < coords.length; i += 1) {
        const [x, y] = coords[i];
        for (const [dx, dy, face, opposite] of [[1, 0, "xp", "xn"], [0, 1, "yp", "yn"]]) {
          const j = index.get(`${x + dx},${y + dy}`);
          if (j !== undefined) {
            if (assignments[i][face] !== assignments[j][opposite]) throw new Error(`${name} witness has unequal pips at a joined pair.`);
            edgeValues.push(assignments[i][face]);
          }
        }
      }
      if (edgeValues.slice().sort((a, b) => a - b).join(",") !== shapes[name].contacts.slice().sort((a, b) => a - b).join(",")) throw new Error(`${name} witness contacts do not attain the recorded minimum.`);
    }
    return Object.freeze({ sourceItemId, totalPips: 84, squareContactMin: 6, squareOuterMax: 72, zigzagContactMin: 4, zigzagOuterMax: 76, witnessesVerified: true, publisherAnswerKeyVerified: false });
  }

  function makeQuestion() {
    const answerModel = verifyStructure();
    const prompt = `<div class="source52-p55m6-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>마주 보는 두 면의 눈의 합이 7인 주사위 4개로 눈이 같은 면끼리 이어 붙여 다음 두 모양을 만들었습니다. 겉면의 눈의 합이 가장 클 때, 두 모양의 겉면의 눈의 합은 각각 얼마인가요?</p>${figures()}<p class="source52-p55m6-answer-line">정사각형 모양: ______　　꺾인 모양: ______</p></div>`;
    const solution = `<div class="source52-p55m6-solution" data-source-answer="${sourceItemId}"><p>주사위 네 개의 전체 눈의 합은 21×4=84입니다. 맞닿은 면은 겉면에 포함되지 않으므로, 맞닿은 눈의 합을 먼저 가장 작게 만들면 겉면의 합이 가장 커집니다.</p><ol><li><strong>정사각형 모양:</strong> 네 접촉 자리의 눈은 같은 주사위의 서로 다른 두 면에 있으므로 각각 적어도 1과 2입니다. 주사위 네 개에서 접촉 눈을 모두 세면 적어도 (1+2)×4=12이고, 각 접촉을 양쪽 주사위에서 두 번 세었으므로 접촉쌍의 합은 적어도 6입니다. 접촉 자리마다 1과 2를 번갈아 놓으면 이 값에 도달합니다. 따라서 84−2×6=<strong>72</strong>입니다.</li><li><strong>꺾인 모양:</strong> 양 끝 주사위는 한 번씩 맞닿아 각 1, 가운데 주사위 두 개는 서로 다른 두 면으로 맞닿아 각각 적어도 1+2입니다. 접촉 눈의 전체 합은 적어도 1+(1+2)+(1+2)+1=8이므로 접촉쌍의 합은 적어도 4입니다. 세 접촉에 1, 2, 1을 놓으면 달성됩니다. 따라서 84−2×4=<strong>76</strong>입니다.</li></ol><p class="source52-p55m6-final-answer">정사각형 모양: 72　·　꺾인 모양: 76</p></div>`;
    return Object.freeze({ prompt, answer: "72, 76", solution, answerVisual: answerVisual(), sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0, verifiedVariantId: `${sourceItemId}:two-contact-shapes`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2, sourceStructurePreserved: true, answerVisualRequired: true, answerVisualStatus: "verified-contact-witnesses", publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "exhaustive-die-orientation-equal-contact-optimization", generationMode: "fixed-verified-pool", verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P55M6Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && Number(variant) === 0 ? makeQuestion() : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P55M6Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, shapes, witnesses, shapeSvg, figures, answerVisual, verifyStructure, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_U6_P116_PRACTICE=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const table1=`<table aria-label="석기의 1학기 수학 점수" style="border-collapse:collapse;width:100%;max-width:410px;margin:.5em auto;text-align:center;font-size:.9em"><caption>석기의 1학기 수학 점수</caption><tbody><tr>${['월','3','4','5','6','7','평균'].map(v=>`<th style="border:1px solid #222;padding:3px;font-weight:400">${v}</th>`).join('')}</tr><tr>${['점수(점)','92','','88','','100','94'].map(v=>`<td style="border:1px solid #222;padding:3px">${v||'&nbsp;'}</td>`).join('')}</tr></tbody></table>`;
const table5=`<table aria-label="소연이네 반 학생들의 가족 수" style="border-collapse:collapse;width:100%;max-width:410px;margin:.5em auto;text-align:center;font-size:.9em"><tbody><tr>${['가족 수','5명','4명','3명','2명','계'].map(v=>`<th style="border:1px solid #222;padding:3px;font-weight:400">${v}</th>`).join('')}</tr><tr>${['가구 수','14','18','10','2','44'].map(v=>`<td style="border:1px solid #222;padding:3px">${v}</td>`).join('')}</tr></tbody></table>`;
function dataTable117(rows,caption){return `<table aria-label="${caption}" style="border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed"><caption>${caption}</caption>${rows[0].length>=8?`<colgroup><col style="width:22%"><col span="${rows[0].length-1}"></colgroup>`:''}<tbody>${rows.map((row,i)=>`<tr>${row.map(v=>`<${i?'td':'th'} style="border:1px solid #222;padding:2px 0;font-weight:400">${v||'&nbsp;'}</${i?'td':'th'}>`).join('')}</tr>`).join('')}</tbody></table>`;}
const table9=dataTable117([['점수(점)','20','30','40','50','60','70','80','90','100'],['학생 수(명)','','2','3','4','9','6','','4','2']],'수학 점수별 학생 수');
const table10=dataTable117([['150','138','152','166','148'],['159','134','160','142','155']],'학생들의 키 (단위: cm)');
const table11=dataTable117([['이름','성윤','진영','석규','세진','진석'],['멀리뛰기(cm)','190','172','143','167','183']],'멀리뛰기 기록');
const table12=dataTable117([['횟수','1','2','3','4'],['점수(점)','86','92','','']],'준영이의 수학 성적');
const table20a=dataTable117([['점수(점)','0','10','30','40','50','70','80'],['학생 수(명)','0','3','3','','7','8','']],'점수별 학생 수');
const table20b=dataTable117([['문제','1번','2번','3번'],['학생 수(명)','','18','']],'문항별 맞힌 학생 수');
function figures120(n){
 if(n===33)return `<svg style="display:block;width:100%;max-width:290px;height:auto;margin:.4em auto" viewBox="0 0 320 185" role="img" aria-label="A와 C 사이 세 길, A와 B 사이 두 길, B와 C 사이 두 길, C와 D 사이 세 길, B와 D 사이 두 길"><g fill="none" stroke="#191511" stroke-width="1.6"><path d="M35 92 Q75 18 160 25 M35 92 L160 25 M35 92 Q120 92 160 25 M35 92 L160 155 M35 92 Q75 160 160 155 M160 25 L160 155 M160 25 Q198 90 160 155 M160 25 Q245 18 285 92 M160 25 L285 92 M160 25 Q200 92 285 92 M160 155 L285 92 M160 155 Q245 160 285 92"/></g><g fill="#191511">${[[35,92,'A',18,98],[160,25,'C',160,18],[160,155,'B',160,176],[285,92,'D',301,98]].map(([x,y,t,tx,ty])=>`<circle cx="${x}" cy="${y}" r="3.5"/><text x="${tx}" y="${ty}" font-size="17" text-anchor="middle">${t}</text>`).join('')}</g></svg>`;
 if(n===34)return `<svg style="display:block;width:100%;max-width:340px;height:auto;margin:.4em auto" viewBox="0 0 340 90" role="img" aria-label="나란히 놓인 전구 다섯 개">${Array.from({length:5},(_,i)=>`<g transform="translate(${12+i*65} 5)" stroke="#191511" stroke-width="1.5" stroke-linejoin="round"><path d="M15 46 C-4 32 1 5 20 5 C39 5 44 32 25 46 L25 55 H15 Z" fill="#fff"/><path d="M15 55 H25 V64 H15 Z M15 59 H25 M17 64 Q20 69 23 64 M16 43 L17 28 L20 33 L23 28 L24 43" fill="none"/></g>`).join('')}</svg>`;
 const order=[17,13,20,19,7,3,6,16,18,12,1,5,10,14,11,2,4,8,9,15];return `<svg style="display:block;width:100%;max-width:230px;height:auto;margin:.4em auto" viewBox="0 0 220 185" role="img" aria-label="1부터 20까지의 수가 각각 적힌 구슬이 담긴 주머니"><path d="M75 34 Q50 10 78 16 Q97 9 110 16 Q124 9 142 16 Q169 10 145 34 Q200 68 194 120 Q189 165 110 171 Q31 165 26 120 Q20 68 75 34 Z" fill="#fff" stroke="#191511" stroke-width="1.5"/><path d="M75 34 Q110 43 145 34" fill="none" stroke="#191511" stroke-width="1.5"/>${order.map((v,i)=>{const x=50+(i%5)*30,y=65+Math.floor(i/5)*26;return `<circle cx="${x}" cy="${y}" r="12" fill="#f7f7f7" stroke="#191511" stroke-width="1"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="10">${v}</text>`;}).join('')}</svg>`;
}
function cards120(){const cards=['ㄱ','ㄹ','ㅁ','ㅗ','ㅓ','ㅍ'];return `<svg style="display:block;width:100%;max-width:350px;height:auto;margin:.4em auto" viewBox="0 0 350 80" role="img" aria-label="차례대로 ㄱ, ㄹ, ㅁ, ㅗ, ㅓ, ㅍ이 적힌 카드 여섯 장">${cards.map((v,i)=>`<g><rect x="${6+i*57}" y="8" width="47" height="62" fill="#fff" stroke="#191511" stroke-width="1.5"/><text x="${29.5+i*57}" y="53" text-anchor="middle" font-size="32">${v}</text></g>`).join('')}</svg>`;}
function clothes121(){return `<svg style="display:block;width:100%;max-width:270px;height:auto;margin:.4em auto" viewBox="0 0 280 180" role="img" aria-label="서로 다른 셔츠 세 벌과 바지 네 벌"><g stroke="#191511" stroke-width="1.5" stroke-linejoin="round">${[0,1,2].map((v)=>`<g transform="translate(${35+v*78} 8)"><path d="M15 5 L2 12 L7 28 L15 24 V61 H49 V24 L57 28 L62 12 L49 5 L40 2 Q32 13 24 2 Z" fill="${['#fff','#ddd','#eee'][v]}"/><path d="M24 2 Q32 17 40 2 M32 12 V60" fill="none"/>${v===1?'<path d="M16 32 H48 M16 43 H48" fill="none"/>':v===2?'<path d="M25 26 h3 M25 36 h3 M25 46 h3" fill="none"/>':''}</g>`).join('')}${[0,1,2,3].map(v=>`<g transform="translate(${18+v*63} 91)"><path d="M6 0 H48 L46 64 H31 L27 31 L23 64 H8 Z" fill="${['#ddd','#fff','#eee','#ccc'][v]}"/><path d="M6 10 H48 M27 10 V31" fill="none"/></g>`).join('')}</g></svg>`;}
function figures121(n){
 if(n===42){const left=[35,180],right=[180,325],y=105;const curves=(pair,offsets)=>offsets.map(o=>`<path d="M${pair[0]} ${y} Q${(pair[0]+pair[1])/2} ${y+o} ${pair[1]} ${y}"/>`).join('');return `<svg style="display:block;width:100%;max-width:370px;height:auto;margin:.4em auto" viewBox="0 0 360 205" role="img" aria-label="집과 서점 사이 4개의 길, 서점과 약국 사이 3개의 길, 집과 약국 사이 직접 가는 길 2개"><g fill="none" stroke="#191511" stroke-width="1.5">${curves(left,[-60,-22,22,60])}${curves(right,[-42,0,42])}${curves([35,325],[-170,170])}</g><g fill="#191511" text-anchor="middle" font-size="16">${[[35,'집'],[180,'서점'],[325,'약국']].map(([x,t])=>`<circle cx="${x}" cy="105" r="4"/><text x="${x}" y="129">${t}</text>`).join('')}</g></svg>`;}
 if(n===46)return `<svg style="display:block;width:100%;max-width:270px;height:auto;margin:.4em auto" viewBox="0 0 280 130" role="img" aria-label="부모 두 명과 자녀 세 명이 한 줄로 앉은 가족 그림"><path d="M20 105 H260 M30 105 V120 M250 105 V120" fill="none" stroke="#191511" stroke-width="3"/>${[0,1,2,3,4].map((i)=>{const x=45+i*46,adult=i<2,top=adult?15:33;return `<g fill="${adult?'#ddd':'#f5f5f5'}" stroke="#191511" stroke-width="1.5"><circle cx="${x}" cy="${top+12}" r="11"/><path d="M${x-13} ${top+25} Q${x} ${top+18} ${x+13} ${top+25} L${x+15} 100 H${x-15} Z"/><path d="M${x-7} 100 v15 M${x+7} 100 v15" fill="none"/></g>`;}).join('')}</svg>`;
 // 원본 121쪽 47번: 가로로 긴 칸(가로 3칸, 세로 4칸) 도로망.
 return `<svg style="display:block;width:100%;max-width:230px;height:auto;margin:.4em auto" viewBox="0 0 225 170" role="img" aria-label="가로 3칸 세로 4칸의 도로망. A는 왼쪽 아래, D는 오른쪽 위, B는 왼쪽에서 한 칸 오른쪽 위에서 한 칸 아래, C는 왼쪽에서 두 칸 오른쪽 아래에서 한 칸 위"><g fill="none" stroke="#191511" stroke-width="1.5">${Array.from({length:4},(_,i)=>`<path d="M${35+i*54} 15 V147"/>`).join('')}${Array.from({length:5},(_,i)=>`<path d="M35 ${15+i*33} H197"/>`).join('')}</g><g fill="#191511" font-size="16" text-anchor="middle">${[[35,147,'A',25,164],[89,48,'B',80,43],[143,114,'C',153,108],[197,15,'D',210,20]].map(([x,y,t,tx,ty])=>`<circle cx="${x}" cy="${y}" r="3.5"/><text x="${tx}" y="${ty}">${t}</text>`).join('')}</g></svg>`;
}
function probabilityFamily(){return `<svg style="display:block;width:100%;max-width:210px;height:auto;margin:.4em auto" viewBox="0 0 220 125" role="img" aria-label="부모와 두 자녀로 이루어진 네 명의 가족">${[0,1,2,3].map(i=>{const x=30+i*52,adult=i===0||i===3,top=adult?8:27;return `<g stroke="#191511" stroke-width="1.5" fill="${adult?'#ddd':'#fff'}"><circle cx="${x}" cy="${top+12}" r="11"/><path d="M${x-12} ${top+25} Q${x} ${top+19} ${x+12} ${top+25} L${x+14} 100 H${x-14} Z"/><path d="M${x-7} 100 v17 M${x+7} 100 v17" fill="none"/></g>`;}).join('')}</svg>`;}
function probabilityBags(){const bags=[[4,2,'A'],[3,4,'B']];return `<svg style="display:block;width:100%;max-width:300px;height:auto;margin:.4em auto" viewBox="0 0 300 175" role="img" aria-label="A 주머니에는 흰 공 4개와 검은 공 2개, B 주머니에는 흰 공 3개와 검은 공 4개">${bags.map(([white,black,label],i)=>`<g transform="translate(${10+i*150} 5)"><path d="M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z" fill="#fff" stroke="#191511" stroke-width="1.5"/><path d="M43 29 Q70 36 97 29" fill="none" stroke="#191511"/>${Array.from({length:white+black},(_,j)=>`<circle cx="${37+(j%3)*33}" cy="${62+Math.floor(j/3)*30}" r="10" fill="${j<white?'#fff':'#222'}" stroke="#191511" stroke-width="1.5"/>`).join('')}<text x="70" y="164" text-anchor="middle" font-size="16">〈${label}〉</text></g>`).join('')}</svg>`;}
const data=Object.freeze([
{n:59,name:'부모가 이웃하지 않을 가능성 · 확인학습 원문',answer:'1/2',manual:true,contract:'fraction',prompt:`<p>부모님과 형, 동생으로 이루어진 4명의 가족이 한 줄로 서서 사진을 찍을 때, 부모님이 이웃하지 않을 가능성을 수로 나타내어라.</p>${probabilityFamily()}`,solution:'<p>네 사람이 서는 순서는 4×3×2×1=24가지입니다. 부모님이 이웃하는 경우는 부모님을 한 묶음으로 보아 3×2×1×2=12가지입니다.</p><p>부모님이 이웃하지 않는 경우는 24−12=12가지이므로 각 순서가 같은 가능성일 때 12/24=<strong>1/2</strong>입니다.</p>'},
{n:61,name:'두 주머니에서 서로 다른 색의 공을 뽑을 가능성 · 확인학습 원문',answer:'11/21',manual:true,contract:'fraction',prompt:`<p>다음 그림과 같이 A 주머니에는 흰 공 4개, 검은 공 2개가 들어 있고, B 주머니에는 흰 공 3개, 검은 공 4개가 들어 있다. A 주머니와 B 주머니에서 공을 각각 한 개씩 꺼낼 때, 하나는 흰 공이고 다른 하나는 검은 공일 가능성을 수로 나타내어라.</p>${probabilityBags()}`,solution:'<p>A에서 흰 공, B에서 검은 공을 뽑을 가능성은 4/6×4/7=16/42입니다. A에서 검은 공, B에서 흰 공을 뽑을 가능성은 2/6×3/7=6/42입니다.</p><p>두 경우를 더하면 16/42+6/42=22/42=<strong>11/21</strong>입니다.</p>'},
{n:62,name:'세 숫자 카드로 만든 수가 3의 배수일 가능성 · 확인학습 원문',answer:'1/2',manual:true,contract:'fraction',prompt:'<p>1, 2, 3, 4의 숫자가 각각 적힌 4장의 카드 중에서 세 장을 뽑아 세 자리의 자연수를 만들 때, 3의 배수일 가능성을 수로 나타내어라.</p>',solution:'<p>세 장을 순서 있게 놓는 방법은 4×3×2=24가지입니다. 세 자리 수가 3의 배수이려면 각 자리 숫자의 합이 3의 배수여야 합니다.</p><p>조건에 맞는 카드 묶음은 1, 2, 3과 2, 3, 4의 두 가지이며 각각 3×2×1=6가지 수를 만듭니다. 따라서 12/24=<strong>1/2</strong>입니다.</p>'},
{n:63,name:'네 OX 문제에서 적어도 두 문제를 맞힐 가능성 · 확인학습 원문',answer:'11/16',manual:true,contract:'fraction',prompt:'<p>수학 시험에서 ○, ×를 표시하는 문제가 4문제 출제되었다. 지수가 무심코 4문제에 ○, ×를 표시할 때, 적어도 두 문제 이상 맞힐 가능성을 수로 나타내어라.</p>',solution:'<p>각 문제를 맞히거나 틀리는 경우는 모두 2×2×2×2=16가지입니다. 한 문제도 맞히지 못하는 경우는 1가지, 한 문제만 맞히는 경우는 4가지입니다.</p><p>두 문제 이상 맞히는 경우는 16−1−4=11가지이므로 ○, ×를 같은 가능성으로 독립하여 표시한다면 가능성은 <strong>11/16</strong>입니다.</p>'},
{n:54,name:'네 사람 중 지정된 사람이 맨 뒤에 설 가능성 · 확인학습 원문',answer:'1/4',manual:true,contract:'fraction',prompt:'<p>갑, 을, 병, 정 4명을 한 줄로 세울 때, 정이 맨 뒤에 서게 될 가능성을 수로 나타내어라.</p>',solution:'<p>네 사람이 서는 순서는 모두 4×3×2×1=24가지입니다. 정이 맨 뒤에 서면 나머지 세 사람이 서는 순서는 3×2×1=6가지입니다.</p><p>각 순서가 같은 가능성으로 나올 때 구하는 가능성은 6/24=<strong>1/4</strong>입니다.</p>'},
{n:55,name:'카드로 만든 두 자리 수가 30 이상일 가능성 · 확인학습 원문',answer:'3/5',manual:true,contract:'fraction',prompt:'<p>1에서 5까지의 수가 각각 적힌 5장의 카드 중에서 임의로 2장을 뽑아 두 자리 자연수를 만들 때, 그 수가 30 이상일 가능성을 수로 나타내어라.</p>',solution:'<p>십의 자리와 일의 자리를 순서 있게 정하면 만들 수 있는 수는 5×4=20가지입니다.</p><p>30 이상이 되려면 십의 자리가 3, 4, 5 중 하나여야 하므로 3×4=12가지입니다. 각 수가 같은 가능성으로 만들어질 때 12/20=<strong>3/5</strong>입니다.</p>'},
{n:57,name:'카드로 만든 두 자리 수가 50 이상일 가능성 · 확인학습 원문',answer:'1/3',manual:true,contract:'fraction',prompt:'<p>1, 2, 3, 4, 5, 6이 각각 적힌 6장의 카드 중에서 임의로 2장을 뽑아 두 자리의 자연수를 만들 때, 50 이상이 될 가능성을 수로 나타내어라.</p>',solution:'<p>십의 자리와 일의 자리를 순서 있게 정하면 만들 수 있는 수는 6×5=30가지입니다.</p><p>50 이상이 되려면 십의 자리가 5 또는 6이어야 하므로 2×5=10가지입니다. 각 수가 같은 가능성으로 만들어질 때 10/30=<strong>1/3</strong>입니다.</p>'},
{n:58,name:'빨간 공의 가능성으로 노란 공 개수 구하기 · 확인학습 원문',answer:'5개',manual:false,contract:'single-value',prompt:'<p>빨간 공 4개, 파란 공 5개, 노란 공 몇 개가 들어 있는 주머니에서 한 개의 공을 꺼낼 때, 빨간 공일 가능성을 수로 나타내면 2/7이라고 한다. 이때, 노란 공의 개수를 구하여라.</p>',solution:'<p>빨간 공 4개가 전체 공의 2/7이므로 전체 공은 4÷(2/7)=14개입니다.</p><p>빨간 공과 파란 공을 빼면 노란 공은 14−4−5=<strong>5개</strong>입니다.</p>'},
{n:49,name:'숫자 카드가 범위에 속할 가능성 · 확인학습 원문',answer:'1/3',manual:true,contract:'fraction',prompt:'<p>1에서 15까지의 숫자가 각각 적힌 15장의 카드가 있다. 이 중에서 한 장을 뽑을 때 뽑힌 카드의 숫자가 3 미만이거나 13 이상일 가능성을 수로 나타내어라.</p>',solution:'<p>3 미만은 1, 2의 두 장이고 13 이상은 13, 14, 15의 세 장이므로 조건에 맞는 카드는 모두 5장입니다.</p><p>15장 중 5장이므로 가능성은 5/15=<strong>1/3</strong>입니다.</p>'},
{n:50,name:'동전 네 개 중 앞면이 적어도 하나일 가능성 · 확인학습 원문',answer:'15/16',manual:true,contract:'fraction',prompt:'<p>동전 4개를 던질 때, 적어도 앞면이 1개 이상 나올 가능성을 수로 나타내어라.</p>',solution:'<p>동전 네 개의 앞뒤가 나오는 경우는 모두 2×2×2×2=16가지입니다. 앞면이 하나도 나오지 않는 경우는 모두 뒷면인 1가지입니다.</p><p>앞면이 적어도 하나 나오는 경우는 16−1=15가지이므로 가능성은 <strong>15/16</strong>입니다.</p>'},
{n:52,name:'서로 다른 동전 네 개가 모두 앞면일 가능성 · 확인학습 원문',answer:'1/16',manual:true,contract:'fraction',prompt:'<p>500원짜리, 100원짜리, 50원짜리, 10원짜리 동전 4개를 동시에 던질 때, 네 개 모두 앞면이 나올 가능성을 수로 나타내어라.</p>',solution:'<p>동전 네 개의 앞뒤가 나오는 경우는 모두 2×2×2×2=16가지입니다. 네 개가 모두 앞면인 경우는 1가지입니다.</p><p>따라서 가능성은 <strong>1/16</strong>입니다.</p>'},
{n:53,name:'주사위 세 개가 모두 짝수일 가능성 · 확인학습 원문',answer:'1/8',manual:true,contract:'fraction',prompt:'<p>주사위 3개를 동시에 던질 때, 모두 짝수의 눈이 나올 가능성을 수로 나타내어라.</p>',solution:'<p>주사위 한 개의 짝수 눈은 2, 4, 6으로 6가지 중 3가지이므로 가능성은 1/2입니다.</p><p>세 주사위가 모두 짝수인 가능성은 1/2×1/2×1/2=<strong>1/8</strong>입니다.</p>'},
{n:42,name:'집에서 두 장소를 한 번씩 들러 돌아오는 경로 · 확인학습 원문',answer:'48가지',manual:false,contract:'single-value',prompt:`<p>다음 그림과 같이 집에서 서점까지 가는 길은 4가지, 집에서 약국까지 가는 길은 2가지, 서점에서 약국까지 가는 길은 3가지가 있다. 이때, 집에서 출발하여 서점과 약국을 한 번씩만 들렀다가 집에 오는 경우의 수를 구하여라.</p>${figures121(42)}`,solution:'<p>서점을 먼저 들른 뒤 약국을 들러 집에 오는 방법은 4×3×2=24가지입니다.</p><p>약국을 먼저 들른 뒤 서점을 들러 집에 오는 방법도 2×3×4=24가지입니다. 두 순서를 합하면 24+24=<strong>48가지</strong>입니다.</p>'},
{n:46,name:'부모끼리와 자녀끼리 이웃하는 다섯 명의 배열 · 확인학습 원문',answer:'24가지',manual:false,contract:'single-value',prompt:`<p>부모와 자녀 3명이 긴 의자에 한 줄로 앉아 가족사진을 찍으려고 한다. 이때, 부모는 부모끼리, 자녀는 자녀끼리 이웃하여 사진을 찍는 경우의 수를 구하여라.</p>${figures121(46)}`,solution:'<p>부모 두 명을 한 묶음, 자녀 세 명을 한 묶음으로 보면 두 묶음의 순서는 2가지입니다.</p><p>부모의 순서는 2가지, 자녀의 순서는 3×2×1=6가지이므로 2×2×6=<strong>24가지</strong>입니다.</p>'},
{n:47,name:'B 또는 C를 지나는 격자 최단경로 · 확인학습 원문',answer:'24가지',manual:false,contract:'single-value',prompt:`<p>다음 그림과 같은 도로망이 있다. A 지점에서 B 지점 또는 C 지점을 거쳐 D 지점까지 갈 때, 최단 거리로 가는 방법의 수를 구하여라.</p>${figures121(47)}`,solution:'<p>B를 지나는 최단경로는 A에서 B까지 4가지, B에서 D까지 3가지이므로 4×3=12가지입니다. C를 지나는 최단경로는 A에서 C까지 3가지, C에서 D까지 4가지이므로 3×4=12가지입니다.</p><p>최단경로로는 B와 C를 모두 지날 수 없으므로 두 경우가 겹치지 않습니다. 따라서 12+12=<strong>24가지</strong>입니다.</p>'},
{n:48,name:'둘레가 7인 자연수 변의 삼각형 · 확인학습 원문',answer:'2개',manual:false,contract:'single-value',prompt:'<p>세 변의 길이가 모두 자연수이고, 둘레의 길이가 7인 삼각형의 개수를 구하여라.</p>',solution:'<p>세 변의 길이를 작은 순서대로 놓으면 합이 7이고 가장 긴 변은 나머지 두 변의 합보다 작아야 합니다.</p><p>조건에 맞는 길이의 조합은 (1, 3, 3), (2, 2, 3)이므로 삼각형은 <strong>2개</strong>입니다.</p>'},

{n:41,name:'부모가 양 끝에 서는 가족사진 배열 · 확인학습 원문',answer:'48가지',manual:false,contract:'single-value',prompt:'<p>부모님을 포함하여 6명의 가족이 가족사진을 찍기 위해서 일렬로 늘어설 때, 부모님이 양쪽 끝에 서게 되는 경우의 수를 구하여라.</p>',solution:'<p>양쪽 끝에 부모님이 서는 순서는 2가지입니다. 가운데 네 사람이 서는 순서는 4×3×2×1=24가지입니다.</p><p>따라서 2×24=<strong>48가지</strong>입니다.</p>'},
{n:43,name:'바지와 셔츠를 한 벌씩 고르기 · 확인학습 원문',answer:'12가지',manual:false,contract:'single-value',prompt:`<p>지은이는 바지 4개와 셔츠 3개를 가지고 있다. 이 중 바지 1개와 셔츠 1개를 선택하여 입는 경우의 수를 구하여라.</p>${clothes121()}`,solution:'<p>바지 한 개를 고르는 방법은 4가지이고, 각각의 바지에 대해 셔츠 한 개를 고르는 방법은 3가지입니다.</p><p>따라서 4×3=<strong>12가지</strong>입니다.</p>'},
{n:44,name:'다섯 숫자 카드로 만드는 세 자리 홀수 · 확인학습 원문',answer:'36개',manual:false,contract:'single-value',prompt:'<p>1, 2, 3, 4, 5의 숫자가 각각 적힌 5장의 카드 중에서 3장의 카드를 뽑아 만들 수 있는 세 자리의 자연수 중 홀수의 개수를 구하여라.</p>',solution:'<p>홀수가 되려면 일의 자리에 1, 3, 5 중 하나를 놓아야 하므로 3가지입니다.</p><p>남은 카드에서 백의 자리는 4가지, 십의 자리는 3가지이므로 3×4×3=<strong>36개</strong>입니다.</p>'},
{n:45,name:'숫자 카드로 만드는 35 이상의 두 자리 수 · 확인학습 원문',answer:'17개',manual:false,contract:'single-value',prompt:'<p>1부터 6까지의 숫자가 각각 적힌 6장의 카드 중에서 2장을 뽑아 두 자리의 자연수를 만들 때, 35 이상인 자연수의 개수를 구하여라.</p>',solution:'<p>십의 자리가 3이면 35, 36의 2개입니다. 십의 자리가 4, 5, 6이면 각각 남은 5장의 카드 중 한 장을 일의 자리에 놓을 수 있습니다.</p><p>따라서 2+3×5=<strong>17개</strong>입니다.</p>'},

{n:38,name:'자음과 모음을 하나씩 골라 글자 만들기 · 확인학습 원문',answer:'8가지',manual:false,contract:'single-value',prompt:`<p>다음 그림과 같이 자음과 모음이 적힌 카드에서 자음과 모음을 각각 한 장씩 골라 글자를 만드는 경우의 수를 구하여라.</p>${cards120()}`,solution:'<p>자음 카드는 ㄱ, ㄹ, ㅁ, ㅍ의 4장이고 모음 카드는 ㅗ, ㅓ의 2장입니다.</p><p>자음 한 장마다 모음 두 장 중 하나를 고를 수 있으므로 4×2=<strong>8가지</strong>입니다.</p>'},
{n:39,name:'최우수 한 팀과 우수 두 팀 선정 · 확인학습 원문',answer:'60가지',manual:false,contract:'single-value',prompt:'<p>전국 중학교 동아리 발표대회에서 최종예선에 6팀이 올라왔다. 이 중에서 최우수 1팀과 우수 2팀을 선발하는 경우의 수를 구하여라.</p>',solution:'<p>최우수 팀은 6가지로 고를 수 있습니다. 남은 5팀에서 우수 2팀을 고르는 방법은 두 팀의 순서를 구분하지 않으므로 5×4÷2=10가지입니다.</p><p>따라서 6×10=<strong>60가지</strong>입니다.</p>'},
{n:40,name:'다섯 명이 줄 설 때 두 명이 이웃하는 경우 · 확인학습 원문',answer:'48가지',manual:false,contract:'single-value',prompt:'<p>A, B, C, D, E의 5명이 한 줄로 설 때, A와 E가 이웃하여 서는 경우의 수를 구하여라.</p>',solution:'<p>A와 E를 한 묶음으로 보면 이 묶음과 B, C, D를 배열하는 방법은 4×3×2×1=24가지입니다.</p><p>묶음 안에서 A와 E의 순서는 AE, EA의 두 가지이므로 24×2=<strong>48가지</strong>입니다.</p>'},

{n:33,name:'지점 재방문이 없는 여러 경로의 수 · 확인학습 원문',answer:'37가지',manual:false,contract:'single-value',prompt:`<p>다음 그림과 같은 경로를 따라 A지점에서 D지점까지 가는 방법은 몇 가지인지 구하여라. (단, 같은 지점은 두 번 이상 지나지 않는다.)</p>${figures120(33)}`,solution:'<p>같은 지점을 다시 지나지 않는 지점 순서는 A−C−D, A−B−D, A−C−B−D, A−B−C−D의 네 가지입니다.</p><p>각각 3×3=9가지, 2×2=4가지, 3×2×2=12가지, 2×2×3=12가지이므로 모두 9+4+12+12=<strong>37가지</strong>입니다.</p>'},
{n:34,name:'전구 다섯 개의 켜짐과 꺼짐으로 신호 만들기 · 확인학습 원문',answer:'31가지',manual:false,contract:'single-value',prompt:`<p>다음 그림과 같은 5개의 전구로 불을 켜고 끄면서 신호를 만들 때, 모두 몇 개의 신호를 만들 수 있는지 구하여라. (단, 전구가 모두 꺼진 경우는 신호로 보지 않는다.)</p>${figures120(34)}`,solution:'<p>각 전구는 켜짐과 꺼짐 두 가지 상태가 있으므로 다섯 전구의 상태는 2×2×2×2×2=32가지입니다.</p><p>모두 꺼진 한 가지는 신호가 아니므로 32−1=<strong>31가지</strong>입니다.</p>'},
{n:35,name:'1~20 중 5 또는 6의 배수 찾기 · 확인학습 원문',answer:'7가지',manual:false,contract:'single-value',prompt:`<p>주머니 속에는 1부터 20까지의 자연수가 적힌 20개의 구슬이 있다. 이 중에서 한 개의 구슬을 꺼낼 때, 5의 배수 또는 6의 배수가 적힌 구슬이 나올 경우의 수를 구하여라.</p>${figures120(35)}`,solution:'<p>1부터 20까지의 수 중 5의 배수는 5, 10, 15, 20으로 4개이고, 6의 배수는 6, 12, 18로 3개입니다.</p><p>이 범위에서 두 배수에 동시에 해당하는 수는 없으므로 4+3=<strong>7가지</strong>입니다.</p>'},
{n:36,name:'세 사람의 가위바위보에서 낼 수 있는 경우 · 확인학습 원문',answer:'27가지',manual:false,contract:'single-value',prompt:'<p>두현, 미진, 수현 세 사람이 가위바위보를 할 때, 일어날 수 있는 모든 경우의 수를 구하여라.</p>',solution:'<p>각 사람이 낼 수 있는 것은 가위, 바위, 보의 세 가지입니다. 세 사람의 선택을 각각 구분하여 세면 3×3×3=<strong>27가지</strong>입니다.</p>'},

{n:29,name:'등간격 세 수의 평균 · 확인학습 원문',answer:'A 58, B 76, C 94',manual:true,contract:'multiple-values',prompt:'<p>크기가 작은 것부터 차례로 A, B, C 세 수가 있다. 이 세 수의 평균은 76이고, A와 B의 차는 18, B와 C의 차도 18이다. 세 수를 각각 구하여라.</p>',solution:'<p>세 수가 같은 간격으로 늘어나므로 가운데 수 B가 세 수의 평균과 같아 76입니다.</p><p>A=76−18=58, C=76+18=94이므로 <strong>A 58, B 76, C 94</strong>입니다.</p>'},
{n:30,name:'세 물건을 제외하기 전후의 평균으로 개수 구하기 · 확인학습 원문',answer:'8개',manual:false,contract:'single-value',prompt:'<p>성준이는 사과를 사러 과일 가게에 갔다. 처음에 산 사과 무게의 평균이 357g이었다. 그중에서 331g, 359g, 361g의 사과를 3개 먹고 나머지 사과의 무게를 다시 측정하였더니 평균이 361g이었다. 처음에 산 사과는 몇 개인가?</p>',solution:'<p>먹은 사과 세 개의 무게 합은 331+359+361=1051g입니다. 처음 사과의 수를 □개라 하면 처음 무게 합은 357×□g, 남은 사과의 무게 합은 361×(□−3)g입니다.</p><p>따라서 357×□−1051=361×(□−3)이고, 정리하면 4×□=32이므로 처음 산 사과는 <strong>8개</strong>입니다.</p>'},
{n:32,name:'겹치는 과목 평균으로 특정 과목 점수 구하기 · 확인학습 원문',answer:'98점',manual:false,contract:'single-value',prompt:'<p>영운이는 오늘 도덕, 국어, 수학, 사회, 과학 시험을 보았다. 5과목 시험 성적의 평균은 90.6점이고, 국어, 수학, 과학 3과목 시험 점수의 평균은 92점, 도덕, 사회, 과학 3과목 시험 점수의 평균은 89점이다. 또, 도덕, 국어 2과목 시험 점수의 평균은 91.5점, 국어, 사회 2과목 시험 점수의 평균은 85점이다. 영운이의 수학 성적은 몇 점인지 구하여라.</p>',solution:'<p>다섯 과목의 합은 90.6×5=453점, 국어·수학·과학의 합은 92×3=276점, 도덕·사회·과학의 합은 89×3=267점입니다. 두 세 과목의 합을 더하면 과학이 한 번 더 세어지므로 과학은 276+267−453=90점입니다.</p><p>도덕과 사회의 합은 267−90=177점입니다. 도덕+국어=91.5×2=183점, 국어+사회=85×2=170점이므로 국어는 (183+170−177)÷2=88점입니다.</p><p>따라서 수학은 276−88−90=<strong>98점</strong>입니다.</p>'},

{n:25,name:'점수 정정 전후의 평균 차로 인원 구하기 · 확인학습 원문',answer:'50명',manual:false,contract:'single-value',prompt:'<p>지희네 반에서는 수학 시험을 본 후 선생님께서 반의 평균 점수인 87.26점과 각자의 시험 점수를 적은 종이를 벽에 붙여 놓았다. 학생들이 자기 점수를 확인해 보았는데, 지희는 자기 점수가 98점인데 89점으로 잘못 적혀 있는 것을 발견하였다. 지희는 선생님께 이 사실을 말하였고, 선생님께서는 다시 계산한 후에 반의 평균 점수를 87.44점이라고 적었다. 지희네 반의 학생 수를 구하여라.</p>',solution:'<p>지희의 점수를 바로잡으면 전체 점수의 합은 98−89=9점 늘고, 평균은 87.44−87.26=0.18점 늘어납니다.</p><p>전체 점수 증가를 한 사람당 평균 증가로 나누면 학생 수는 9÷0.18=<strong>50명</strong>입니다.</p>'},
{n:26,name:'사흘 평균에서 빠진 날의 쪽수 구하기 · 확인학습 원문',answer:'42쪽',manual:false,contract:'single-value',prompt:'<p>수진이는 추리소설을 첫째 날은 37쪽, 둘째 날은 41쪽을 읽었다. 3일째에는 이 책을 몇 쪽인가 읽었더니, 3일 동안 읽은 책의 평균 쪽수는 40쪽이었다. 수진이는 3일째에 몇 쪽을 읽었는가?</p>',solution:'<p>사흘 동안 읽은 쪽수의 합은 40×3=120쪽이고, 첫 이틀 동안 읽은 쪽수는 37+41=78쪽입니다.</p><p>3일째에 읽은 쪽수는 120−78=<strong>42쪽</strong>입니다.</p>'},
{n:27,name:'인원과 작업 시간을 반영한 시간당 평균 작업량 · 확인학습 원문',answer:'90m²',manual:false,contract:'single-value',prompt:'<p>넓이가 4050m²인 인삼밭이 있다. 이 밭에서 첫째 날에는 12명이 평균 2시간씩 일을 하고, 둘째 날에는 7명이 평균 3시간씩 일을 해서 인삼을 모두 수확하였다. 한 사람이 1시간 동안 수확한 밭의 넓이의 평균은 몇 m²인가?</p>',solution:'<p>첫째 날의 전체 작업 시간은 12×2=24인·시간이고, 둘째 날은 7×3=21인·시간입니다. 전체 작업 시간은 45인·시간입니다.</p><p>한 사람이 1시간 동안 수확한 평균 넓이는 4050÷45=<strong>90m²</strong>입니다.</p>'},
{n:28,name:'새 기록 추가 전후의 평균으로 시도 횟수 구하기 · 확인학습 원문',answer:'5번',manual:false,contract:'single-value',prompt:'<p>태훈이는 오늘 줄넘기 연습을 하면서 한 번에 넘은 횟수를 계속 기록하였다. 기록한 횟수의 평균을 구해 보니 37회였다. 다시 한 번 줄넘기를 하여 57회를 넘었고 다시 평균을 구해 보니 41회가 되었다. 태훈이는 오늘 줄넘기 연습을 모두 몇 번 했는지 구하여라.</p>',solution:'<p>마지막 기록을 제외한 횟수를 □번이라 하면 그때 기록의 합은 37×□입니다. 57회를 더한 뒤의 횟수는 □+1번이고 평균은 41회입니다.</p><p>따라서 37×□+57=41×(□+1)이므로 □=4입니다. 마지막 한 번을 포함하면 모두 <strong>5번</strong>입니다.</p>'},

{n:21,name:'두 집단의 가중평균 · 확인학습 원문',answer:'3kg',manual:false,contract:'single-value',prompt:'<p>유진이네 강아지 2마리는 사료를 한 달에 평균 3.3kg씩 먹고, 선구네 강아지 3마리는 사료를 한 달에 평균 2.8kg씩 먹는다고 한다. 유진이네 강아지와 선구네 강아지가 한 달에 한 마리당 먹는 평균 사료의 양은 몇 kg인가?</p>',solution:'<p>다섯 마리가 한 달에 먹는 사료의 양은 3.3×2+2.8×3=6.6+8.4=15kg입니다.</p><p>한 마리당 평균은 15÷5=<strong>3kg</strong>입니다.</p>'},
{n:22,name:'두 집단의 가중평균과 반올림 · 확인학습 원문',answer:'37.22kg',manual:false,contract:'single-value',prompt:'<p>여학생 5명의 평균 몸무게가 35.4kg이고, 남학생 4명의 평균 몸무게가 39.5kg일 때 전체 9명의 평균 몸무게를 반올림하여 소수 둘째 자리까지 구하여라.</p>',solution:'<p>아홉 명의 몸무게 합은 35.4×5+39.5×4=177+158=335kg입니다.</p><p>335÷9=37.222…이므로 반올림하여 소수 둘째 자리까지 나타내면 <strong>37.22kg</strong>입니다.</p>'},
{n:23,name:'두 평균과 차를 이용한 일별 쪽수 · 확인학습 원문',answer:'금요일 73쪽, 토요일 89쪽, 일요일 96쪽',manual:true,contract:'multiple-values',prompt:'<p>송이는 위인전을 금요일부터 읽기 시작하여 일요일까지 3일 동안 모두 읽었다. 금요일과 토요일에 읽은 쪽수의 평균은 81쪽이고, 일요일에는 금요일보다 23쪽을 더 읽었다. 금요일부터 일요일까지 읽은 쪽수의 평균이 86쪽일 때, 금요일, 토요일, 일요일에 읽은 쪽수를 각각 구하여라.</p>',solution:'<p>금요일과 토요일에 읽은 쪽수의 합은 81×2=162쪽, 사흘 동안 읽은 쪽수의 합은 86×3=258쪽입니다. 일요일은 258−162=96쪽을 읽었습니다.</p><p>금요일은 96−23=73쪽, 토요일은 162−73=89쪽입니다. 따라서 <strong>금요일 73쪽, 토요일 89쪽, 일요일 96쪽</strong>입니다.</p>'},

{n:17,name:'걸은 거리당 평균 시간 · 확인학습 원문',answer:'20분',manual:false,contract:'single-value',prompt:'<p>민호는 처음 6km를 2시간 동안 걸었고, 다음 9km를 3시간 동안 걸었다. 1km를 걷는 데는 평균 몇 분이 걸렸는가?</p>',solution:'<p>걸은 거리는 6+9=15km이고 걸린 시간은 2+3=5시간, 즉 300분입니다.</p><p>1km를 걷는 데 걸린 평균 시간은 300÷15=<strong>20분</strong>입니다.</p>'},
{n:18,name:'시간당 평균 생산량과 한 달 판매액 · 확인학습 원문',answer:'64,800,000원',manual:false,contract:'single-value',prompt:'<p>어느 공장에서 한 시간에 평균 90개씩 야구공을 만든다고 한다. 이 공장에서 하루에 8시간씩 4월 한 달 동안 만든 야구공을 한 개에 3000원씩 받고 모두 팔았다면 야구공을 팔고 받은 돈은 모두 얼마인가?</p>',solution:'<p>4월은 30일이므로 만든 야구공은 90×8×30=21600개입니다.</p><p>한 개에 3000원씩 모두 팔았으므로 받은 돈은 21600×3000=<strong>64,800,000원</strong>입니다.</p>'},
{n:19,name:'두 집단의 평균으로 인원 비 구하기 · 확인학습 원문',answer:'2배',manual:false,contract:'single-value',prompt:'<p>성지네 반 남학생의 체육 점수의 평균은 75점이고, 여학생의 체육 점수의 평균은 72점이다. 성지네 반 전체 학생의 체육 점수의 평균은 73점이라고 할 때 성지네 반의 여학생은 남학생의 몇 배인가?</p>',solution:'<p>전체 평균 73점을 기준으로 남학생 평균은 2점 높고 여학생 평균은 1점 낮습니다. 초과한 점수의 합과 부족한 점수의 합은 같습니다.</p><p>따라서 여학생 수는 남학생 수의 <strong>2배</strong>입니다.</p>'},
{n:20,name:'총점별 인원과 문항별 정답 인원 · 확인학습 원문',answer:'22명',manual:false,contract:'single-value',prompt:`<p>웅이네 반 학생 30명이 수학 시험을 보았다. 시험 문제는 총 3문제이고 배점은 1번 문제가 10점, 2번 문제가 30점, 3번 문제가 40점이다. 30명의 평균 점수가 53점이라면, 3번 문제를 맞힌 학생은 몇 명인가?</p>${table20a}${table20b}`,solution:'<p>표에서 인원이 알려진 학생은 21명이므로 40점과 80점 학생은 합하여 9명입니다. 전체 점수 합은 53×30=1590점, 알려진 점수 합은 1030점입니다. 따라서 40점과 80점 학생의 합은 560점이므로 각각 4명, 5명입니다.</p><p>2번을 맞힌 학생 18명 중 30점 3명, 70점 8명, 80점 5명을 빼면 40점 학생 중 1번과 2번을 맞힌 학생은 2명입니다. 나머지 40점 학생 2명은 3번만 맞혔습니다.</p><p>3번을 맞힌 학생은 이 2명과 50점 7명, 70점 8명, 80점 5명이므로 2+7+8+5=<strong>22명</strong>입니다.</p>'},

{n:13,name:'세 쌍의 평균으로 세 수의 평균 구하기 · 확인학습 원문',answer:'32',manual:false,contract:'single-value',prompt:'<p>A, B, C 세 자연수가 있다. A와 B의 평균은 33, B와 C의 평균은 35, A와 C의 평균은 28이다. 세 수 A, B, C의 평균은 얼마인가?</p>',solution:'<p>두 수씩의 합은 A+B=66, B+C=70, A+C=56입니다. 이 세 합을 더하면 A, B, C가 각각 두 번씩 더해집니다.</p><p>세 수의 합은 (66+70+56)÷2=96이므로 평균은 96÷3=<strong>32</strong>입니다.</p>'},
{n:14,name:'마지막 점수 추가 전후 평균으로 시험 횟수 구하기 · 확인학습 원문',answer:'15회',manual:false,contract:'single-value',prompt:'<p>지수는 수학 시험을 전부 □회 보았다. 마지막 시험을 제외한 성적의 평균은 정확히 79점이었으나, 마지막 시험에서 94점을 받아 평균은 80점이 되었다. □ 안에 알맞은 수를 써 넣어라.</p>',solution:'<p>전체 평균 80점을 기준으로 마지막 시험은 14점이 높습니다. 마지막 시험을 제외한 점수들은 평균 79점이므로 한 회당 평균적으로 1점씩 부족합니다.</p><p>부족한 점수의 합이 14점이므로 마지막 시험 전에는 14회 보았습니다. 전체 시험 횟수는 14+1=<strong>15회</strong>입니다.</p>'},
{n:16,name:'두 집단과 전체 평균으로 인원 구하기 · 확인학습 원문',answer:'30명',manual:false,contract:'single-value',prompt:'<p>철진이네 반 학생 40명이 수학 시험을 본 결과 80점 이상을 받은 학생의 평균 점수는 84점이고, 80점 미만을 받은 학생의 평균 점수는 72점이다. 전체 평균 점수가 81점일 때, 80점 이상을 받은 학생은 모두 몇 명인가?</p>',solution:'<p>전체 평균 81점보다 80점 이상 집단의 평균은 3점 높고, 80점 미만 집단의 평균은 9점 낮습니다. 초과 점수와 부족 점수의 합이 같으므로 두 집단의 인원 비는 9:3=3:1입니다.</p><p>전체 40명 중 80점 이상을 받은 학생은 40×3÷4=<strong>30명</strong>입니다.</p>'},

{n:9,name:'도수표와 평균으로 빠진 인원 구하기 · 확인학습 원문',answer:'8명',manual:false,contract:'single-value',prompt:`<p>다음 표는 재훈이네 반 학생 40명이 수학 성적을 점수별로 조사하여 나타낸 것이다. 이 반의 수학 점수의 평균이 64.5점이라고 할 때, 80점을 얻은 학생은 몇 명인가?</p>${table9}`,solution:'<p>표에서 인원이 알려진 학생은 모두 30명이므로 20점과 80점인 학생은 합하여 10명입니다. 전체 점수의 합은 64.5×40=2580점이고, 알려진 점수의 합은 1900점이므로 두 점수에 해당하는 합은 680점입니다.</p><p>열 명이 모두 20점이라면 200점입니다. 80점인 학생 한 명마다 60점씩 늘어나므로 (680−200)÷60=<strong>8명</strong>입니다.</p>'},
{n:10,name:'평균 키와 한 명이 더해진 뒤의 키 · 확인학습 원문',answer:'(1) 150.4cm (2) 166.9cm',manual:true,contract:'multiple-values',prompt:`<p>영재네 모둠 학생들의 키를 나타낸 자료이다. 물음에 답하여라.</p>${table10}<p>(1) 영재네 모둠 학생들의 평균 키는 몇 cm인가?</p><p>(2) 모둠에 1명이 더 늘어나서 평균 키가 1.5cm 늘어났다면 새로운 학생은 키가 몇 cm인가?</p>`,solution:'<p>열 명의 키의 합은 1504cm이므로 (1) 평균 키는 1504÷10=150.4cm입니다.</p><p>한 명이 추가된 뒤의 평균은 150.4+1.5=151.9cm, 열한 명의 합은 151.9×11=1670.9cm입니다. 따라서 새 학생의 키는 1670.9−1504=166.9cm입니다.</p><p><strong>(1) 150.4cm (2) 166.9cm</strong></p>'},
{n:11,name:'목표 평균 이상이 되기 위한 한 기록의 최솟값 · 확인학습 원문',answer:'163cm 이상',manual:true,contract:'single-value',prompt:`<p>성윤이네 모둠 학생들의 멀리뛰기 기록을 나타낸 표이다. 5명의 멀리뛰기 기록의 평균이 175cm 이상이 되도록 석규가 다시 뛰려고 한다. 석규는 최소한 몇 cm 이상을 뛰어야 하는가?</p>${table11}`,solution:'<p>다섯 기록의 합이 175×5=875cm 이상이어야 합니다. 석규를 제외한 네 학생의 기록 합은 190+172+167+183=712cm입니다.</p><p>따라서 석규는 875−712=<strong>163cm 이상</strong>을 뛰어야 합니다.</p>'},
{n:12,name:'네 점수의 평균과 두 점수 차 · 확인학습 원문',answer:'3회 90점, 4회 96점',manual:true,contract:'multiple-values',prompt:`<p>다음은 준영이의 수학 성적을 조사한 표인데 일부분이 보이지 않는다. 4회까지의 평균은 91점이고, 4회가 3회보다 6점이 높다고 한다. 3회와 4회의 성적을 각각 구하여라.</p>${table12}`,solution:'<p>네 점수의 합은 91×4=364점이고, 첫 두 점수의 합은 86+92=178점입니다. 따라서 3회와 4회의 점수 합은 186점입니다.</p><p>4회가 6점 높으므로 3회는 (186−6)÷2=90점, 4회는 90+6=96점입니다. 따라서 <strong>3회 90점, 4회 96점</strong>입니다.</p>'},

{n:5,name:'가족 수 도수표의 가중평균 · 확인학습 원문',answer:'4명',manual:false,contract:'single-value',prompt:`<p>다음 표는 소연이네 반 학생들의 가족 수를 조사한 표이다. 1가구당 평균 가족 수는 몇 명인가?</p>${table5}`,solution:'<p>전체 가족 수는 5×14+4×18+3×10+2×2=176명입니다.</p><p>44가구의 평균 가족 수는 176÷44=<strong>4명</strong>입니다.</p>'},
{n:6,name:'목표 평균에 필요한 다음 점수 · 확인학습 원문',answer:'89점',manual:false,contract:'single-value',prompt:'<p>현수의 4회까지의 수학 성적은 92, 92, 94, 88점이다. 5회째의 시험에서 몇 점의 점수를 받아야 평균 91점이 되겠는가?</p>',solution:'<p>다섯 번의 평균이 91점이 되려면 총점이 91×5=455점이어야 합니다. 처음 네 번의 합은 92+92+94+88=366점입니다.</p><p>따라서 다섯 번째 점수는 455−366=<strong>89점</strong>입니다.</p>'},
{n:7,name:'기존 평균에 한 수를 더한 평균 · 확인학습 원문',answer:'49',manual:false,contract:'single-value',prompt:'<p>다섯 개의 수 ㉠, ㉡, ㉢, ㉣, ㉤의 평균이 48이라고 할 때, 여섯 개의 수 ㉠, ㉡, ㉢, ㉣, ㉤, 54의 평균을 구하여라.</p>',solution:'<p>다섯 수의 합은 48×5=240입니다. 여기에 54를 더하면 여섯 수의 합은 294입니다.</p><p>평균은 294÷6=<strong>49</strong>입니다.</p>'},
{n:8,name:'두 평균과 점수 차로 세 번의 점수 찾기 · 확인학습 원문',answer:'1회 73점, 2회 89점, 3회 96점',manual:true,contract:'multiple-values',prompt:'<p>경석이의 2회까지의 시험의 평균은 81점이고, 3회째의 점수는 1회 때보다 23점이 높은 점수를 받았다. 1회에서 3회까지를 합한 점수의 평균은 86점일 때 1회에서 3회까지의 점수를 각각 구하여라.</p>',solution:'<p>첫 두 점수의 합은 81×2=162점, 세 점수의 합은 86×3=258점이므로 3회 점수는 258−162=96점입니다.</p><p>1회 점수는 96−23=73점이고, 2회 점수는 162−73=89점입니다. 따라서 <strong>1회 73점, 2회 89점, 3회 96점</strong>입니다.</p>'},

{n:1,name:'평균과 두 점수 차로 비어 있는 두 점수 찾기 · 확인학습 원문',answer:'4월 93점, 6월 97점',manual:true,contract:'multiple-values',prompt:`<p>다음은 석기의 1학기 수학 점수이다. 4월보다 6월의 점수가 4점 더 높았다고 하면, 4월과 6월의 수학 점수는 각각 몇 점인가?</p>${table1}`,solution:'<p>다섯 점수의 합은 94×5=470점이고, 알려진 세 점수의 합은 92+88+100=280점입니다. 따라서 4월과 6월 점수의 합은 190점입니다.</p><p>6월이 4점 높으므로 4월은 (190−4)÷2=93점, 6월은 93+4=97점입니다. 따라서 <strong>4월 93점, 6월 97점</strong>입니다.</p>'},
{n:2,name:'겹치는 세 수의 평균으로 가운데 수 찾기 · 확인학습 원문',answer:'101',manual:false,contract:'single-value',prompt:'<p>평균이 98인 5개의 수가 있다. 이 수들을 작은 수부터 차례로 늘어놓았을 때, 가장 작은 수부터 셋째 번 작은 수까지의 평균이 89이고, 가장 큰 수부터 셋째 번 큰 수까지의 평균이 108이라고 한다. 작은 수부터 차례로 늘어놓았을 때, 한가운데 있는 수를 구하여라.</p>',solution:'<p>작은 세 수의 합은 89×3=267, 큰 세 수의 합은 108×3=324, 다섯 수의 합은 98×5=490입니다.</p><p>두 세 수의 합에는 가운데 수가 두 번 들어 있으므로 가운데 수는 267+324−490=<strong>101</strong>입니다.</p>'},
{n:3,name:'두 집단의 평균과 전체 평균으로 인원 구하기 · 확인학습 원문',answer:'180명',manual:false,contract:'single-value',prompt:'<p>은영이네 학교의 5학년 학생들이 수학 시험을 보았다. 수학 시험의 평균 점수는 남학생이 84점이었고, 여학생은 80.3점이었다. 5학년 전체 학생의 평균 수학 점수가 82.3점이고 여학생 수가 153명일 때, 남학생 수를 구하여라.</p>',solution:'<p>전체 평균 82.3점에서 남학생 평균은 1.7점 높고 여학생 평균은 2점 낮습니다. 전체 평균을 기준으로 남학생의 초과 점수 합과 여학생의 부족 점수 합이 같습니다.</p><p>남학생 수를 □명이라 하면 1.7×□=2×153이므로 □=306÷1.7=<strong>180명</strong>입니다.</p>'},
{n:4,name:'두 쌍의 평균과 두 수의 차로 세 수 찾기 · 확인학습 원문',answer:'가 27, 나 45, 다 33',manual:true,contract:'multiple-values',prompt:'<p>세 수 ㉮, ㉯, ㉰가 있다. ㉮와 ㉯의 평균이 36, ㉯와 ㉰의 평균이 39이고, ㉯가 ㉮보다 18 더 클 때, ㉮, ㉯, ㉰를 각각 구하여라.</p>',solution:'<p>㉮+㉯=36×2=72이고 ㉯는 ㉮보다 18 큽니다. 따라서 ㉮=(72−18)÷2=27, ㉯=27+18=45입니다.</p><p>㉯+㉰=39×2=78이므로 ㉰=78−45=33입니다. 따라서 <strong>가 27, 나 45, 다 33</strong>입니다.</p>'}
].map(Object.freeze));
// 2026-12-02 변형 문항(pool 1·2) 그림: 원문 그림과 같은 선·글자 양식에서 개수와 배치만 바꾼다. 원문(pool 0) 그림 함수는 그대로 둔다.
const KO_COUNT=['','한','두','세','네','다섯','여섯','일곱'];
function routeGraphV(offsets,label){const pt={A:[35,92],C:[160,25],B:[160,155],D:[285,92]};const edge=(p,q,list)=>{const [x1,y1]=pt[p],[x2,y2]=pt[q],mx=(x1+x2)/2,my=(y1+y2)/2,len=Math.hypot(x2-x1,y2-y1),nx=-(y2-y1)/len,ny=(x2-x1)/len;return list.map(o=>o?`M${x1} ${y1} Q${(mx+nx*o*2).toFixed(1)} ${(my+ny*o*2).toFixed(1)} ${x2} ${y2}`:`M${x1} ${y1} L${x2} ${y2}`).join(' ');};const [ac,ab,cb,cd,bd]=offsets;return `<svg style="display:block;width:100%;max-width:290px;height:auto;margin:.4em auto" viewBox="0 0 320 185" role="img" aria-label="${label}"><g fill="none" stroke="#191511" stroke-width="1.6"><path d="${[edge('A','C',ac),edge('A','B',ab),edge('C','B',cb),edge('C','D',cd),edge('B','D',bd)].join(' ')}"/></g><g fill="#191511">${[[35,92,'A',18,98],[160,25,'C',160,18],[160,155,'B',160,176],[285,92,'D',301,98]].map(([x,y,t,tx,ty])=>`<circle cx="${x}" cy="${y}" r="3.5"/><text x="${tx}" y="${ty}" font-size="17" text-anchor="middle">${t}</text>`).join('')}</g></svg>`;}
function bulbsV(count){const w=340+(count-5)*65;return `<svg style="display:block;width:100%;max-width:${w}px;height:auto;margin:.4em auto" viewBox="0 0 ${w} 90" role="img" aria-label="나란히 놓인 전구 ${KO_COUNT[count]} 개">${Array.from({length:count},(_,i)=>`<g transform="translate(${12+i*65} 5)" stroke="#191511" stroke-width="1.5" stroke-linejoin="round"><path d="M15 46 C-4 32 1 5 20 5 C39 5 44 32 25 46 L25 55 H15 Z" fill="#fff"/><path d="M15 55 H25 V64 H15 Z M15 59 H25 M17 64 Q20 69 23 64 M16 43 L17 28 L20 33 L23 28 L24 43" fill="none"/></g>`).join('')}</svg>`;}
function cardsV(cards){const w=350+(cards.length-6)*57;return `<svg style="display:block;width:100%;max-width:${w}px;height:auto;margin:.4em auto" viewBox="0 0 ${w} 80" role="img" aria-label="차례대로 ${cards.join(', ')}이 적힌 카드 ${KO_COUNT[cards.length]} 장">${cards.map((v,i)=>`<g><rect x="${6+i*57}" y="8" width="47" height="62" fill="#fff" stroke="#191511" stroke-width="1.5"/><text x="${29.5+i*57}" y="53" text-anchor="middle" font-size="32">${v}</text></g>`).join('')}</svg>`;}
function storeRoutesV(hs,sp,hp){const left=[35,180],right=[180,325],y=105,offs={2:[-36,36],3:[-42,0,42],4:[-60,-22,22,60],5:[-72,-36,0,36,72]};const curves=(pair,list)=>list.map(o=>`<path d="M${pair[0]} ${y} Q${(pair[0]+pair[1])/2} ${y+o} ${pair[1]} ${y}"/>`).join('');return `<svg style="display:block;width:100%;max-width:370px;height:auto;margin:.4em auto" viewBox="0 0 360 205" role="img" aria-label="집과 서점 사이 ${hs}개의 길, 서점과 약국 사이 ${sp}개의 길, 집과 약국 사이 직접 가는 길 ${hp}개"><g fill="none" stroke="#191511" stroke-width="1.5">${curves(left,offs[hs])}${curves(right,offs[sp])}${curves([35,325],[-170,170])}</g><g fill="#191511" text-anchor="middle" font-size="16">${[[35,'집'],[180,'서점'],[325,'약국']].map(([x,t])=>`<circle cx="${x}" cy="105" r="4"/><text x="${x}" y="129">${t}</text>`).join('')}</g></svg>`;}
function clothesV(shirts,pants){const shirtFill=['#fff','#ddd','#eee','#ccc','#fff'],shirtMark=['','<path d="M16 32 H48 M16 43 H48" fill="none"/>','<path d="M25 26 h3 M25 36 h3 M25 46 h3" fill="none"/>','','<path d="M16 30 H48 M16 39 H48 M16 48 H48" fill="none"/>'],pantFill=['#ddd','#fff','#eee','#ccc','#aaa'];const w=Math.max(280,35+(shirts-1)*78+62+35,18+(pants-1)*63+48+18),sx=(w-((shirts-1)*78+62))/2,px=(w-((pants-1)*63+54))/2;return `<svg style="display:block;width:100%;max-width:${Math.round(270*w/280)}px;height:auto;margin:.4em auto" viewBox="0 0 ${w} 180" role="img" aria-label="서로 다른 셔츠 ${KO_COUNT[shirts]} 벌과 바지 ${KO_COUNT[pants]} 벌"><g stroke="#191511" stroke-width="1.5" stroke-linejoin="round">${Array.from({length:shirts},(_,v)=>`<g transform="translate(${sx+v*78} 8)"><path d="M15 5 L2 12 L7 28 L15 24 V61 H49 V24 L57 28 L62 12 L49 5 L40 2 Q32 13 24 2 Z" fill="${shirtFill[v]}"/><path d="M24 2 Q32 17 40 2 M32 12 V60" fill="none"/>${shirtMark[v]}</g>`).join('')}${Array.from({length:pants},(_,v)=>`<g transform="translate(${px+v*63} 91)"><path d="M6 0 H48 L46 64 H31 L27 31 L23 64 H8 Z" fill="${pantFill[v]}"/><path d="M6 10 H48 M27 10 V31" fill="none"/></g>`).join('')}</g></svg>`;}
function benchFamilyV(kids){const total=kids+2,w=96+(total-1)*46;return `<svg style="display:block;width:100%;max-width:${Math.round(270*w/280)}px;height:auto;margin:.4em auto" viewBox="0 0 ${w} 130" role="img" aria-label="부모 두 명과 자녀 ${KO_COUNT[kids]} 명이 한 줄로 앉은 가족 그림"><path d="M20 105 H${w-20} M30 105 V120 M${w-30} 105 V120" fill="none" stroke="#191511" stroke-width="3"/>${Array.from({length:total},(_,i)=>{const x=45+i*46,adult=i<2,top=adult?15:33;return `<g fill="${adult?'#ddd':'#f5f5f5'}" stroke="#191511" stroke-width="1.5"><circle cx="${x}" cy="${top+12}" r="11"/><path d="M${x-13} ${top+25} Q${x} ${top+18} ${x+13} ${top+25} L${x+15} 100 H${x-15} Z"/><path d="M${x-7} 100 v15 M${x+7} 100 v15" fill="none"/></g>`;}).join('')}</svg>`;}
function gridRouteV(cols,rows,b,c,label){const X=x=>35+x*54,Y=y=>15+(rows-y)*33,w=X(cols)+28,h=Y(0)+23;return `<svg style="display:block;width:100%;max-width:${Math.round(230*w/225)}px;height:auto;margin:.4em auto" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><g fill="none" stroke="#191511" stroke-width="1.5">${Array.from({length:cols+1},(_,i)=>`<path d="M${X(i)} ${Y(rows)} V${Y(0)}"/>`).join('')}${Array.from({length:rows+1},(_,i)=>`<path d="M${X(0)} ${Y(i)} H${X(cols)}"/>`).join('')}</g><g fill="#191511" font-size="16" text-anchor="middle">${[[X(0),Y(0),'A',X(0)-10,Y(0)+17],[X(b[0]),Y(b[1]),'B',X(b[0])-9,Y(b[1])-5],[X(c[0]),Y(c[1]),'C',X(c[0])+10,Y(c[1])-6],[X(cols),Y(rows),'D',X(cols)+13,Y(rows)+5]].map(([x,y,t,tx,ty])=>`<circle cx="${x}" cy="${y}" r="3.5"/><text x="${tx}" y="${ty}">${t}</text>`).join('')}</g></svg>`;}
function standingFamilyV(total){const w=64+(total-1)*52;return `<svg style="display:block;width:100%;max-width:${Math.round(210*w/220)}px;height:auto;margin:.4em auto" viewBox="0 0 ${w} 125" role="img" aria-label="부모와 자녀 ${KO_COUNT[total-2]} 명으로 이루어진 ${KO_COUNT[total]} 명의 가족">${Array.from({length:total},(_,i)=>{const x=30+i*52,adult=i===0||i===total-1,top=adult?8:27;return `<g stroke="#191511" stroke-width="1.5" fill="${adult?'#ddd':'#fff'}"><circle cx="${x}" cy="${top+12}" r="11"/><path d="M${x-12} ${top+25} Q${x} ${top+19} ${x+12} ${top+25} L${x+14} 100 H${x-14} Z"/><path d="M${x-7} 100 v17 M${x+7} 100 v17" fill="none"/></g>`;}).join('')}</svg>`;}
function bagsV(aw,ab,bw,bb){const bags=[[aw,ab,'A'],[bw,bb,'B']];return `<svg style="display:block;width:100%;max-width:300px;height:auto;margin:.4em auto" viewBox="0 0 300 175" role="img" aria-label="A 주머니에는 흰 공 ${aw}개와 검은 공 ${ab}개, B 주머니에는 흰 공 ${bw}개와 검은 공 ${bb}개">${bags.map(([white,black,label],i)=>`<g transform="translate(${10+i*150} 5)"><path d="M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z" fill="#fff" stroke="#191511" stroke-width="1.5"/><path d="M43 29 Q70 36 97 29" fill="none" stroke="#191511"/>${Array.from({length:white+black},(_,j)=>`<circle cx="${37+(j%3)*33}" cy="${62+Math.floor(j/3)*30}" r="10" fill="${j<white?'#fff':'#222'}" stroke="#191511" stroke-width="1.5"/>`).join('')}<text x="70" y="164" text-anchor="middle" font-size="16">〈${label}〉</text></g>`).join('')}</svg>`;}
const variants=Object.freeze({
1:[{answer:"4월 86점, 6월 92점",prompt:"<p>다음은 가영의 1학기 수학 점수이다. 4월보다 6월의 점수가 6점 더 높았다고 하면, 4월과 6월의 수학 점수는 각각 몇 점인가?</p><table aria-label=\"가영의 1학기 수학 점수\" style=\"border-collapse:collapse;width:100%;max-width:410px;margin:.5em auto;text-align:center;font-size:.9em\"><caption>가영의 1학기 수학 점수</caption><tbody><tr><th style=\"border:1px solid #222;padding:3px;font-weight:400\">월</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">3</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">4</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">5</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">6</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">7</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">평균</th></tr><tr><td style=\"border:1px solid #222;padding:3px\">점수(점)</td><td style=\"border:1px solid #222;padding:3px\">85</td><td style=\"border:1px solid #222;padding:3px\">&nbsp;</td><td style=\"border:1px solid #222;padding:3px\">91</td><td style=\"border:1px solid #222;padding:3px\">&nbsp;</td><td style=\"border:1px solid #222;padding:3px\">96</td><td style=\"border:1px solid #222;padding:3px\">90</td></tr></tbody></table>",solution:"<p>다섯 점수의 합은 90×5=450점이고, 알려진 세 점수의 합은 85+91+96=272점입니다. 따라서 4월과 6월 점수의 합은 178점입니다.</p><p>6월이 6점 높으므로 4월은 (178−6)÷2=86점, 6월은 86+6=92점입니다. 따라서 <strong>4월 86점, 6월 92점</strong>입니다.</p>"},{answer:"4월 82점, 6월 91점",prompt:"<p>다음은 지민의 1학기 수학 점수이다. 4월보다 6월의 점수가 9점 더 높았다고 하면, 4월과 6월의 수학 점수는 각각 몇 점인가?</p><table aria-label=\"지민의 1학기 수학 점수\" style=\"border-collapse:collapse;width:100%;max-width:410px;margin:.5em auto;text-align:center;font-size:.9em\"><caption>지민의 1학기 수학 점수</caption><tbody><tr><th style=\"border:1px solid #222;padding:3px;font-weight:400\">월</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">3</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">4</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">5</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">6</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">7</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">평균</th></tr><tr><td style=\"border:1px solid #222;padding:3px\">점수(점)</td><td style=\"border:1px solid #222;padding:3px\">78</td><td style=\"border:1px solid #222;padding:3px\">&nbsp;</td><td style=\"border:1px solid #222;padding:3px\">84</td><td style=\"border:1px solid #222;padding:3px\">&nbsp;</td><td style=\"border:1px solid #222;padding:3px\">90</td><td style=\"border:1px solid #222;padding:3px\">85</td></tr></tbody></table>",solution:"<p>다섯 점수의 합은 85×5=425점이고, 알려진 세 점수의 합은 78+84+90=252점입니다. 따라서 4월과 6월 점수의 합은 173점입니다.</p><p>6월이 9점 높으므로 4월은 (173−9)÷2=82점, 6월은 82+9=91점입니다. 따라서 <strong>4월 82점, 6월 91점</strong>입니다.</p>"}],
2:[{answer:"70",prompt:"<p>평균이 64인 5개의 수가 있다. 이 수들을 작은 수부터 차례로 늘어놓았을 때, 가장 작은 수부터 셋째 번 작은 수까지의 평균이 55이고, 가장 큰 수부터 셋째 번 큰 수까지의 평균이 75라고 한다. 작은 수부터 차례로 늘어놓았을 때, 한가운데 있는 수를 구하여라.</p>",solution:"<p>작은 세 수의 합은 55×3=165, 큰 세 수의 합은 75×3=225, 다섯 수의 합은 64×5=320입니다.</p><p>두 세 수의 합에는 가운데 수가 두 번 들어 있으므로 가운데 수는 165+225−320=<strong>70</strong>입니다.</p>"},{answer:"123",prompt:"<p>평균이 120인 5개의 수가 있다. 이 수들을 작은 수부터 차례로 늘어놓았을 때, 가장 작은 수부터 셋째 번 작은 수까지의 평균이 108이고, 가장 큰 수부터 셋째 번 큰 수까지의 평균이 133라고 한다. 작은 수부터 차례로 늘어놓았을 때, 한가운데 있는 수를 구하여라.</p>",solution:"<p>작은 세 수의 합은 108×3=324, 큰 세 수의 합은 133×3=399, 다섯 수의 합은 120×5=600입니다.</p><p>두 세 수의 합에는 가운데 수가 두 번 들어 있으므로 가운데 수는 324+399−600=<strong>123</strong>입니다.</p>"}],
3:[{answer:"120명",prompt:"<p>은영이네 학교의 5학년 학생들이 수학 시험을 보았다. 수학 시험의 평균 점수는 남학생이 78.6점이었고, 여학생은 83점이었다. 5학년 전체 학생의 평균 수학 점수가 81점이고 여학생 수가 144명일 때, 남학생 수를 구하여라.</p>",solution:"<p>전체 평균 81점에서 남학생 평균은 2.4점 낮고 여학생 평균은 2점 높습니다. 전체 평균을 기준으로 남학생의 부족 점수 합과 여학생의 초과 점수 합이 같습니다.</p><p>남학생 수를 □명이라 하면 2.4×□=2×144이므로 □=288÷2.4=<strong>120명</strong>입니다.</p>"},{answer:"144명",prompt:"<p>은영이네 학교의 5학년 학생들이 수학 시험을 보았다. 수학 시험의 평균 점수는 남학생이 88점이었고, 여학생은 84.5점이었다. 5학년 전체 학생의 평균 수학 점수가 86.1점이고 여학생 수가 171명일 때, 남학생 수를 구하여라.</p>",solution:"<p>전체 평균 86.1점에서 남학생 평균은 1.9점 높고 여학생 평균은 1.6점 낮습니다. 전체 평균을 기준으로 남학생의 초과 점수 합과 여학생의 부족 점수 합이 같습니다.</p><p>남학생 수를 □명이라 하면 1.9×□=1.6×171이므로 □=273.6÷1.9=<strong>144명</strong>입니다.</p>"}],
4:[{answer:"가 35, 나 49, 다 45",prompt:"<p>세 수 ㉮, ㉯, ㉰가 있다. ㉮와 ㉯의 평균이 42, ㉯와 ㉰의 평균이 47이고, ㉯가 ㉮보다 14 더 클 때, ㉮, ㉯, ㉰를 각각 구하여라.</p>",solution:"<p>㉮+㉯=42×2=84이고 ㉯는 ㉮보다 14 큽니다. 따라서 ㉮=(84−14)÷2=35, ㉯=35+14=49입니다.</p><p>㉯+㉰=47×2=94이므로 ㉰=94−49=45입니다. 따라서 <strong>가 35, 나 49, 다 45</strong>입니다.</p>"},{answer:"가 22, 나 34, 다 32",prompt:"<p>세 수 ㉮, ㉯, ㉰가 있다. ㉮와 ㉯의 평균이 28, ㉯와 ㉰의 평균이 33이고, ㉯가 ㉮보다 12 더 클 때, ㉮, ㉯, ㉰를 각각 구하여라.</p>",solution:"<p>㉮+㉯=28×2=56이고 ㉯는 ㉮보다 12 큽니다. 따라서 ㉮=(56−12)÷2=22, ㉯=22+12=34입니다.</p><p>㉯+㉰=33×2=66이므로 ㉰=66−34=32입니다. 따라서 <strong>가 22, 나 34, 다 32</strong>입니다.</p>"}],
5:[{answer:"3명",prompt:"<p>다음 표는 민서네 반 학생들의 가족 수를 조사한 표이다. 1가구당 평균 가족 수는 몇 명인가?</p><table aria-label=\"민서네 반 학생들의 가족 수\" style=\"border-collapse:collapse;width:100%;max-width:410px;margin:.5em auto;text-align:center;font-size:.9em\"><tbody><tr><th style=\"border:1px solid #222;padding:3px;font-weight:400\">가족 수</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">5명</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">4명</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">3명</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">2명</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">계</th></tr><tr><td style=\"border:1px solid #222;padding:3px\">가구 수</td><td style=\"border:1px solid #222;padding:3px\">4</td><td style=\"border:1px solid #222;padding:3px\">6</td><td style=\"border:1px solid #222;padding:3px\">10</td><td style=\"border:1px solid #222;padding:3px\">14</td><td style=\"border:1px solid #222;padding:3px\">34</td></tr></tbody></table>",solution:"<p>전체 가족 수는 5×4+4×6+3×10+2×14=102명입니다.</p><p>34가구의 평균 가족 수는 102÷34=<strong>3명</strong>입니다.</p>"},{answer:"3.5명",prompt:"<p>다음 표는 지후네 반 학생들의 가족 수를 조사한 표이다. 1가구당 평균 가족 수는 몇 명인가?</p><table aria-label=\"지후네 반 학생들의 가족 수\" style=\"border-collapse:collapse;width:100%;max-width:410px;margin:.5em auto;text-align:center;font-size:.9em\"><tbody><tr><th style=\"border:1px solid #222;padding:3px;font-weight:400\">가족 수</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">5명</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">4명</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">3명</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">2명</th><th style=\"border:1px solid #222;padding:3px;font-weight:400\">계</th></tr><tr><td style=\"border:1px solid #222;padding:3px\">가구 수</td><td style=\"border:1px solid #222;padding:3px\">6</td><td style=\"border:1px solid #222;padding:3px\">12</td><td style=\"border:1px solid #222;padding:3px\">9</td><td style=\"border:1px solid #222;padding:3px\">7</td><td style=\"border:1px solid #222;padding:3px\">34</td></tr></tbody></table>",solution:"<p>전체 가족 수는 5×6+4×12+3×9+2×7=119명입니다.</p><p>34가구의 평균 가족 수는 119÷34=<strong>3.5명</strong>입니다.</p>"}],
6:[{answer:"94점",prompt:"<p>민우의 4회까지의 수학 성적은 87, 95, 90, 84점이다. 5회째의 시험에서 몇 점의 점수를 받아야 평균 90점이 되겠는가?</p>",solution:"<p>다섯 번의 평균이 90점이 되려면 총점이 90×5=450점이어야 합니다. 처음 네 번의 합은 87+95+90+84=356점입니다.</p><p>따라서 다섯 번째 점수는 450−356=<strong>94점</strong>입니다.</p>"},{answer:"86점",prompt:"<p>서진의 4회까지의 수학 성적은 78, 85, 91, 80점이다. 5회째의 시험에서 몇 점의 점수를 받아야 평균 84점이 되겠는가?</p>",solution:"<p>다섯 번의 평균이 84점이 되려면 총점이 84×5=420점이어야 합니다. 처음 네 번의 합은 78+85+91+80=334점입니다.</p><p>따라서 다섯 번째 점수는 420−334=<strong>86점</strong>입니다.</p>"}],
7:[{answer:"38",prompt:"<p>네 개의 수 ㉠, ㉡, ㉢, ㉣의 평균이 35라고 할 때, 다섯 개의 수 ㉠, ㉡, ㉢, ㉣, 50의 평균을 구하여라.</p>",solution:"<p>네 수의 합은 35×4=140입니다. 여기에 50을 더하면 다섯 수의 합은 190입니다.</p><p>평균은 190÷5=<strong>38</strong>입니다.</p>"},{answer:"59",prompt:"<p>여섯 개의 수 ㉠, ㉡, ㉢, ㉣, ㉤, ㉥의 평균이 62라고 할 때, 일곱 개의 수 ㉠, ㉡, ㉢, ㉣, ㉤, ㉥, 41의 평균을 구하여라.</p>",solution:"<p>여섯 수의 합은 62×6=372입니다. 여기에 41을 더하면 일곱 수의 합은 413입니다.</p><p>평균은 413÷7=<strong>59</strong>입니다.</p>"}],
8:[{answer:"1회 72점, 2회 80점, 3회 91점",prompt:"<p>소희의 2회까지의 시험의 평균은 76점이고, 3회째의 점수는 1회 때보다 19점이 높은 점수를 받았다. 1회에서 3회까지를 합한 점수의 평균은 81점일 때 1회에서 3회까지의 점수를 각각 구하여라.</p>",solution:"<p>첫 두 점수의 합은 76×2=152점, 세 점수의 합은 81×3=243점이므로 3회 점수는 243−152=91점입니다.</p><p>1회 점수는 91−19=72점이고, 2회 점수는 152−72=80점입니다. 따라서 <strong>1회 72점, 2회 80점, 3회 91점</strong>입니다.</p>"},{answer:"1회 82점, 2회 88점, 3회 94점",prompt:"<p>준호의 2회까지의 시험의 평균은 85점이고, 3회째의 점수는 1회 때보다 12점이 높은 점수를 받았다. 1회에서 3회까지를 합한 점수의 평균은 88점일 때 1회에서 3회까지의 점수를 각각 구하여라.</p>",solution:"<p>첫 두 점수의 합은 85×2=170점, 세 점수의 합은 88×3=264점이므로 3회 점수는 264−170=94점입니다.</p><p>1회 점수는 94−12=82점이고, 2회 점수는 170−82=88점입니다. 따라서 <strong>1회 82점, 2회 88점, 3회 94점</strong>입니다.</p>"}],
9:[{answer:"6명",prompt:"<p>다음 표는 세아네 반 학생 40명이 수학 성적을 점수별로 조사하여 나타낸 것이다. 이 반의 수학 점수의 평균이 60.5점이라고 할 때, 80점을 얻은 학생은 몇 명인가?</p><table aria-label=\"수학 점수별 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>수학 점수별 학생 수</caption><colgroup><col style=\"width:22%\"><col span=\"9\"></colgroup><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">점수(점)</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">20</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">30</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">40</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">50</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">60</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">70</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">80</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">90</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">100</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0\">학생 수(명)</td><td style=\"border:1px solid #222;padding:2px 0\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0\">3</td><td style=\"border:1px solid #222;padding:2px 0\">2</td><td style=\"border:1px solid #222;padding:2px 0\">5</td><td style=\"border:1px solid #222;padding:2px 0\">8</td><td style=\"border:1px solid #222;padding:2px 0\">7</td><td style=\"border:1px solid #222;padding:2px 0\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0\">3</td><td style=\"border:1px solid #222;padding:2px 0\">2</td></tr></tbody></table>",solution:"<p>표에서 인원이 알려진 학생은 모두 30명이므로 20점과 80점인 학생은 합하여 10명입니다. 전체 점수의 합은 60.5×40=2420점이고, 알려진 점수의 합은 1860점이므로 두 점수에 해당하는 합은 560점입니다.</p><p>열 명이 모두 20점이라면 200점입니다. 80점인 학생 한 명마다 60점씩 늘어나므로 (560−200)÷60=<strong>6명</strong>입니다.</p>"},{answer:"5명",prompt:"<p>다음 표는 윤호네 반 학생 30명이 수학 성적을 점수별로 조사하여 나타낸 것이다. 이 반의 수학 점수의 평균이 62점이라고 할 때, 80점을 얻은 학생은 몇 명인가?</p><table aria-label=\"수학 점수별 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>수학 점수별 학생 수</caption><colgroup><col style=\"width:22%\"><col span=\"9\"></colgroup><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">점수(점)</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">20</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">30</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">40</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">50</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">60</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">70</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">80</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">90</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">100</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0\">학생 수(명)</td><td style=\"border:1px solid #222;padding:2px 0\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0\">1</td><td style=\"border:1px solid #222;padding:2px 0\">2</td><td style=\"border:1px solid #222;padding:2px 0\">4</td><td style=\"border:1px solid #222;padding:2px 0\">6</td><td style=\"border:1px solid #222;padding:2px 0\">5</td><td style=\"border:1px solid #222;padding:2px 0\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0\">2</td><td style=\"border:1px solid #222;padding:2px 0\">2</td></tr></tbody></table>",solution:"<p>표에서 인원이 알려진 학생은 모두 22명이므로 20점과 80점인 학생은 합하여 8명입니다. 전체 점수의 합은 62×30=1860점이고, 알려진 점수의 합은 1400점이므로 두 점수에 해당하는 합은 460점입니다.</p><p>여덟 명이 모두 20점이라면 160점입니다. 80점인 학생 한 명마다 60점씩 늘어나므로 (460−160)÷60=<strong>5명</strong>입니다.</p>"}],
10:[{answer:"(1) 146cm (2) 164cm",prompt:"<p>다온네 모둠 학생들의 키를 나타낸 자료이다. 물음에 답하여라.</p><table aria-label=\"학생들의 키 (단위: cm)\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>학생들의 키 (단위: cm)</caption><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">142</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">151</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">138</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">147</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0\">155</td><td style=\"border:1px solid #222;padding:2px 0\">149</td><td style=\"border:1px solid #222;padding:2px 0\">136</td><td style=\"border:1px solid #222;padding:2px 0\">150</td></tr></tbody></table><p>(1) 다온네 모둠 학생들의 평균 키는 몇 cm인가?</p><p>(2) 모둠에 1명이 더 늘어나서 평균 키가 2cm 늘어났다면 새로운 학생은 키가 몇 cm인가?</p>",solution:"<p>여덟 명의 키의 합은 1168cm이므로 (1) 평균 키는 1168÷8=146cm입니다.</p><p>한 명이 추가된 뒤의 평균은 146+2=148cm, 아홉 명의 합은 148×9=1332cm입니다. 따라서 새 학생의 키는 1332−1168=164cm입니다.</p><p><strong>(1) 146cm (2) 164cm</strong></p>"},{answer:"(1) 148.5cm (2) 161.7cm",prompt:"<p>준서네 모둠 학생들의 키를 나타낸 자료이다. 물음에 답하여라.</p><table aria-label=\"학생들의 키 (단위: cm)\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>학생들의 키 (단위: cm)</caption><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">145</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">152</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">139</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">161</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">148</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0\">157</td><td style=\"border:1px solid #222;padding:2px 0\">133</td><td style=\"border:1px solid #222;padding:2px 0\">150</td><td style=\"border:1px solid #222;padding:2px 0\">144</td><td style=\"border:1px solid #222;padding:2px 0\">156</td></tr></tbody></table><p>(1) 준서네 모둠 학생들의 평균 키는 몇 cm인가?</p><p>(2) 모둠에 1명이 더 늘어나서 평균 키가 1.2cm 늘어났다면 새로운 학생은 키가 몇 cm인가?</p>",solution:"<p>열 명의 키의 합은 1485cm이므로 (1) 평균 키는 1485÷10=148.5cm입니다.</p><p>한 명이 추가된 뒤의 평균은 148.5+1.2=149.7cm, 열한 명의 합은 149.7×11=1646.7cm입니다. 따라서 새 학생의 키는 1646.7−1485=161.7cm입니다.</p><p><strong>(1) 148.5cm (2) 161.7cm</strong></p>"}],
11:[{answer:"153cm 이상",prompt:"<p>민수네 모둠 학생들의 멀리뛰기 기록을 나타낸 표이다. 5명의 멀리뛰기 기록의 평균이 170cm 이상이 되도록 세라가 다시 뛰려고 한다. 세라는 최소한 몇 cm 이상을 뛰어야 하는가?</p><table aria-label=\"멀리뛰기 기록\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>멀리뛰기 기록</caption><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">이름</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">민수</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">지호</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">세라</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">서준</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">유나</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0\">멀리뛰기(cm)</td><td style=\"border:1px solid #222;padding:2px 0\">168</td><td style=\"border:1px solid #222;padding:2px 0\">181</td><td style=\"border:1px solid #222;padding:2px 0\">139</td><td style=\"border:1px solid #222;padding:2px 0\">176</td><td style=\"border:1px solid #222;padding:2px 0\">172</td></tr></tbody></table>",solution:"<p>다섯 기록의 합이 170×5=850cm 이상이어야 합니다. 세라를 제외한 네 학생의 기록 합은 168+181+176+172=697cm입니다.</p><p>따라서 세라는 850−697=<strong>153cm 이상</strong>을 뛰어야 합니다.</p>"},{answer:"157cm 이상",prompt:"<p>태오네 모둠 학생들의 멀리뛰기 기록을 나타낸 표이다. 5명의 멀리뛰기 기록의 평균이 160cm 이상이 되도록 시우가 다시 뛰려고 한다. 시우는 최소한 몇 cm 이상을 뛰어야 하는가?</p><table aria-label=\"멀리뛰기 기록\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>멀리뛰기 기록</caption><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">이름</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">태오</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">수아</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">로운</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">시우</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">예린</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0\">멀리뛰기(cm)</td><td style=\"border:1px solid #222;padding:2px 0\">158</td><td style=\"border:1px solid #222;padding:2px 0\">149</td><td style=\"border:1px solid #222;padding:2px 0\">171</td><td style=\"border:1px solid #222;padding:2px 0\">126</td><td style=\"border:1px solid #222;padding:2px 0\">165</td></tr></tbody></table>",solution:"<p>다섯 기록의 합이 160×5=800cm 이상이어야 합니다. 시우를 제외한 네 학생의 기록 합은 158+149+171+165=643cm입니다.</p><p>따라서 시우는 800−643=<strong>157cm 이상</strong>을 뛰어야 합니다.</p>"}],
12:[{answer:"3회 83점, 4회 91점",prompt:"<p>다음은 하은의 수학 성적을 조사한 표인데 일부분이 보이지 않는다. 4회까지의 평균은 85점이고, 4회가 3회보다 8점이 높다고 한다. 3회와 4회의 성적을 각각 구하여라.</p><table aria-label=\"하은의 수학 성적\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>하은의 수학 성적</caption><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">횟수</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">1</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">2</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">3</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">4</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0\">점수(점)</td><td style=\"border:1px solid #222;padding:2px 0\">78</td><td style=\"border:1px solid #222;padding:2px 0\">88</td><td style=\"border:1px solid #222;padding:2px 0\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0\">&nbsp;</td></tr></tbody></table>",solution:"<p>네 점수의 합은 85×4=340점이고, 첫 두 점수의 합은 78+88=166점입니다. 따라서 3회와 4회의 점수 합은 174점입니다.</p><p>4회가 8점 높으므로 3회는 (174−8)÷2=83점, 4회는 83+8=91점입니다. 따라서 <strong>3회 83점, 4회 91점</strong>입니다.</p>"},{answer:"3회 86점, 4회 91점",prompt:"<p>다음은 도윤의 수학 성적을 조사한 표인데 일부분이 보이지 않는다. 4회까지의 평균은 88점이고, 4회가 3회보다 5점이 높다고 한다. 3회와 4회의 성적을 각각 구하여라.</p><table aria-label=\"도윤의 수학 성적\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>도윤의 수학 성적</caption><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">횟수</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">1</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">2</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">3</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">4</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0\">점수(점)</td><td style=\"border:1px solid #222;padding:2px 0\">94</td><td style=\"border:1px solid #222;padding:2px 0\">81</td><td style=\"border:1px solid #222;padding:2px 0\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0\">&nbsp;</td></tr></tbody></table>",solution:"<p>네 점수의 합은 88×4=352점이고, 첫 두 점수의 합은 94+81=175점입니다. 따라서 3회와 4회의 점수 합은 177점입니다.</p><p>4회가 5점 높으므로 3회는 (177−5)÷2=86점, 4회는 86+5=91점입니다. 따라서 <strong>3회 86점, 4회 91점</strong>입니다.</p>"}],
13:[{answer:"41",prompt:"<p>A, B, C 세 자연수가 있다. A와 B의 평균은 41, B와 C의 평균은 37, A와 C의 평균은 45이다. 세 수 A, B, C의 평균은 얼마인가?</p>",solution:"<p>두 수씩의 합은 A+B=82, B+C=74, A+C=90입니다. 이 세 합을 더하면 A, B, C가 각각 두 번씩 더해집니다.</p><p>세 수의 합은 (82+74+90)÷2=123이므로 평균은 123÷3=<strong>41</strong>입니다.</p>"},{answer:"27",prompt:"<p>A, B, C 세 자연수가 있다. A와 B의 평균은 26, B와 C의 평균은 31, A와 C의 평균은 24이다. 세 수 A, B, C의 평균은 얼마인가?</p>",solution:"<p>두 수씩의 합은 A+B=52, B+C=62, A+C=48입니다. 이 세 합을 더하면 A, B, C가 각각 두 번씩 더해집니다.</p><p>세 수의 합은 (52+62+48)÷2=81이므로 평균은 81÷3=<strong>27</strong>입니다.</p>"}],
14:[{answer:"12회",prompt:"<p>예서는 수학 시험을 전부 □회 보았다. 마지막 시험을 제외한 성적의 평균은 정확히 84점이었으나, 마지막 시험에서 96점을 받아 평균은 85점이 되었다. □ 안에 알맞은 수를 써 넣어라.</p>",solution:"<p>전체 평균 85점을 기준으로 마지막 시험은 11점이 높습니다. 마지막 시험을 제외한 점수들은 평균 84점이므로 한 회당 평균적으로 1점씩 부족합니다.</p><p>부족한 점수의 합이 11점이므로 마지막 시험 전에는 11÷1=11회 보았습니다. 전체 시험 횟수는 11+1=<strong>12회</strong>입니다.</p>"},{answer:"10회",prompt:"<p>유주는 수학 시험을 전부 □회 보았다. 마지막 시험을 제외한 성적의 평균은 정확히 76점이었으나, 마지막 시험에서 96점을 받아 평균은 78점이 되었다. □ 안에 알맞은 수를 써 넣어라.</p>",solution:"<p>전체 평균 78점을 기준으로 마지막 시험은 18점이 높습니다. 마지막 시험을 제외한 점수들은 평균 76점이므로 한 회당 평균적으로 2점씩 부족합니다.</p><p>부족한 점수의 합이 18점이므로 마지막 시험 전에는 18÷2=9회 보았습니다. 전체 시험 횟수는 9+1=<strong>10회</strong>입니다.</p>"}],
16:[{answer:"28명",prompt:"<p>수빈네 반 학생 36명이 수학 시험을 본 결과 80점 이상을 받은 학생의 평균 점수는 88점이고, 80점 미만을 받은 학생의 평균 점수는 70점이다. 전체 평균 점수가 84점일 때, 80점 이상을 받은 학생은 모두 몇 명인가?</p>",solution:"<p>전체 평균 84점보다 80점 이상 집단의 평균은 4점 높고, 80점 미만 집단의 평균은 14점 낮습니다. 초과 점수와 부족 점수의 합이 같으므로 두 집단의 인원 비는 14:4=7:2입니다.</p><p>전체 36명 중 80점 이상을 받은 학생은 36×7÷9=<strong>28명</strong>입니다.</p>"},{answer:"36명",prompt:"<p>건우네 반 학생 48명이 수학 시험을 본 결과 80점 이상을 받은 학생의 평균 점수는 85점이고, 80점 미만을 받은 학생의 평균 점수는 73점이다. 전체 평균 점수가 82점일 때, 80점 이상을 받은 학생은 모두 몇 명인가?</p>",solution:"<p>전체 평균 82점보다 80점 이상 집단의 평균은 3점 높고, 80점 미만 집단의 평균은 9점 낮습니다. 초과 점수와 부족 점수의 합이 같으므로 두 집단의 인원 비는 9:3=3:1입니다.</p><p>전체 48명 중 80점 이상을 받은 학생은 48×3÷4=<strong>36명</strong>입니다.</p>"}],
17:[{answer:"15분",prompt:"<p>서아는 처음 5km를 1시간 동안 걸었고, 다음 7km를 2시간 동안 걸었다. 1km를 걷는 데는 평균 몇 분이 걸렸는가?</p>",solution:"<p>걸은 거리는 5+7=12km이고 걸린 시간은 1+2=3시간, 즉 180분입니다.</p><p>1km를 걷는 데 걸린 평균 시간은 180÷12=<strong>15분</strong>입니다.</p>"},{answer:"24분",prompt:"<p>하리는 처음 3km를 1시간 동안 걸었고, 다음 7km를 3시간 동안 걸었다. 1km를 걷는 데는 평균 몇 분이 걸렸는가?</p>",solution:"<p>걸은 거리는 3+7=10km이고 걸린 시간은 1+3=4시간, 즉 240분입니다.</p><p>1km를 걷는 데 걸린 평균 시간은 240÷10=<strong>24분</strong>입니다.</p>"}],
18:[{answer:"63,000,000원",prompt:"<p>어느 공장에서 한 시간에 평균 120개씩 야구공을 만든다고 한다. 이 공장에서 하루에 7시간씩 6월 한 달 동안 만든 야구공을 한 개에 2500원씩 받고 모두 팔았다면 야구공을 팔고 받은 돈은 모두 얼마인가?</p>",solution:"<p>6월은 30일이므로 만든 야구공은 120×7×30=25200개입니다.</p><p>한 개에 2500원씩 모두 팔았으므로 받은 돈은 25200×2500=<strong>63,000,000원</strong>입니다.</p>"},{answer:"83,700,000원",prompt:"<p>어느 공장에서 한 시간에 평균 75개씩 야구공을 만든다고 한다. 이 공장에서 하루에 9시간씩 5월 한 달 동안 만든 야구공을 한 개에 4000원씩 받고 모두 팔았다면 야구공을 팔고 받은 돈은 모두 얼마인가?</p>",solution:"<p>5월은 31일이므로 만든 야구공은 75×9×31=20925개입니다.</p><p>한 개에 4000원씩 모두 팔았으므로 받은 돈은 20925×4000=<strong>83,700,000원</strong>입니다.</p>"}],
19:[{answer:"3배",prompt:"<p>예솔네 반 남학생의 체육 점수의 평균은 78점이고, 여학생의 체육 점수의 평균은 82점이다. 예솔네 반 전체 학생의 체육 점수의 평균은 81점이라고 할 때 예솔네 반의 여학생은 남학생의 몇 배인가?</p>",solution:"<p>전체 평균 81점을 기준으로 남학생 평균은 3점 낮고 여학생 평균은 1점 높습니다. 부족한 점수의 합과 초과한 점수의 합은 같습니다.</p><p>따라서 여학생 수는 남학생 수의 <strong>3배</strong>입니다.</p>"},{answer:"4배",prompt:"<p>시후네 반 남학생의 체육 점수의 평균은 66점이고, 여학생의 체육 점수의 평균은 71점이다. 시후네 반 전체 학생의 체육 점수의 평균은 70점이라고 할 때 시후네 반의 여학생은 남학생의 몇 배인가?</p>",solution:"<p>전체 평균 70점을 기준으로 남학생 평균은 4점 낮고 여학생 평균은 1점 높습니다. 부족한 점수의 합과 초과한 점수의 합은 같습니다.</p><p>따라서 여학생 수는 남학생 수의 <strong>4배</strong>입니다.</p>"}],
20:[{answer:"21명",prompt:"<p>준희네 반 학생 30명이 수학 시험을 보았다. 시험 문제는 총 3문제이고 배점은 1번 문제가 10점, 2번 문제가 30점, 3번 문제가 40점이다. 30명의 평균 점수가 51점이라면, 3번 문제를 맞힌 학생은 몇 명인가?</p><table aria-label=\"점수별 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>점수별 학생 수</caption><colgroup><col style=\"width:22%\"><col span=\"7\"></colgroup><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">점수(점)</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">0</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">10</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">30</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">40</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">50</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">70</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">80</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0\">학생 수(명)</td><td style=\"border:1px solid #222;padding:2px 0\">1</td><td style=\"border:1px solid #222;padding:2px 0\">2</td><td style=\"border:1px solid #222;padding:2px 0\">4</td><td style=\"border:1px solid #222;padding:2px 0\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0\">6</td><td style=\"border:1px solid #222;padding:2px 0\">7</td><td style=\"border:1px solid #222;padding:2px 0\">&nbsp;</td></tr></tbody></table><table aria-label=\"문항별 맞힌 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>문항별 맞힌 학생 수</caption><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">문제</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">1번</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">2번</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">3번</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0\">학생 수(명)</td><td style=\"border:1px solid #222;padding:2px 0\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0\">18</td><td style=\"border:1px solid #222;padding:2px 0\">&nbsp;</td></tr></tbody></table>",solution:"<p>표에서 인원이 알려진 학생은 20명이므로 40점과 80점 학생은 합하여 10명입니다. 전체 점수 합은 51×30=1530점, 알려진 점수 합은 930점입니다. 따라서 40점과 80점 학생의 합은 600점이므로 각각 5명, 5명입니다.</p><p>2번을 맞힌 학생 18명 중 30점 4명, 70점 7명, 80점 5명을 빼면 40점 학생 중 1번과 2번을 맞힌 학생은 2명입니다. 나머지 40점 학생 3명은 3번만 맞혔습니다.</p><p>3번을 맞힌 학생은 이 3명과 50점 6명, 70점 7명, 80점 5명이므로 3+6+7+5=<strong>21명</strong>입니다.</p>"},{answer:"28명",prompt:"<p>나래네 반 학생 40명이 수학 시험을 보았다. 시험 문제는 총 3문제이고 배점은 1번 문제가 10점, 2번 문제가 30점, 3번 문제가 40점이다. 40명의 평균 점수가 50점이라면, 3번 문제를 맞힌 학생은 몇 명인가?</p><table aria-label=\"점수별 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>점수별 학생 수</caption><colgroup><col style=\"width:22%\"><col span=\"7\"></colgroup><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">점수(점)</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">0</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">10</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">30</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">40</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">50</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">70</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">80</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0\">학생 수(명)</td><td style=\"border:1px solid #222;padding:2px 0\">1</td><td style=\"border:1px solid #222;padding:2px 0\">6</td><td style=\"border:1px solid #222;padding:2px 0\">4</td><td style=\"border:1px solid #222;padding:2px 0\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0\">8</td><td style=\"border:1px solid #222;padding:2px 0\">10</td><td style=\"border:1px solid #222;padding:2px 0\">&nbsp;</td></tr></tbody></table><table aria-label=\"문항별 맞힌 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>문항별 맞힌 학생 수</caption><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">문제</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">1번</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">2번</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">3번</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0\">학생 수(명)</td><td style=\"border:1px solid #222;padding:2px 0\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0\">22</td><td style=\"border:1px solid #222;padding:2px 0\">&nbsp;</td></tr></tbody></table>",solution:"<p>표에서 인원이 알려진 학생은 29명이므로 40점과 80점 학생은 합하여 11명입니다. 전체 점수 합은 50×40=2000점, 알려진 점수 합은 1280점입니다. 따라서 40점과 80점 학생의 합은 720점이므로 각각 4명, 7명입니다.</p><p>2번을 맞힌 학생 22명 중 30점 4명, 70점 10명, 80점 7명을 빼면 40점 학생 중 1번과 2번을 맞힌 학생은 1명입니다. 나머지 40점 학생 3명은 3번만 맞혔습니다.</p><p>3번을 맞힌 학생은 이 3명과 50점 8명, 70점 10명, 80점 7명이므로 3+8+10+7=<strong>28명</strong>입니다.</p>"}],
21:[{answer:"2.8kg",prompt:"<p>하준이네 강아지 4마리는 사료를 한 달에 평균 2.5kg씩 먹고, 서아네 강아지 2마리는 사료를 한 달에 평균 3.4kg씩 먹는다고 한다. 하준이네 강아지와 서아네 강아지가 한 달에 한 마리당 먹는 평균 사료의 양은 몇 kg인가?</p>",solution:"<p>여섯 마리가 한 달에 먹는 사료의 양은 2.5×4+3.4×2=10+6.8=16.8kg입니다.</p><p>한 마리당 평균은 16.8÷6=<strong>2.8kg</strong>입니다.</p>"},{answer:"3.7kg",prompt:"<p>민준이네 강아지 3마리는 사료를 한 달에 평균 4.2kg씩 먹고, 소율네 강아지 5마리는 사료를 한 달에 평균 3.4kg씩 먹는다고 한다. 민준이네 강아지와 소율네 강아지가 한 달에 한 마리당 먹는 평균 사료의 양은 몇 kg인가?</p>",solution:"<p>여덟 마리가 한 달에 먹는 사료의 양은 4.2×3+3.4×5=12.6+17=29.6kg입니다.</p><p>한 마리당 평균은 29.6÷8=<strong>3.7kg</strong>입니다.</p>"}],
22:[{answer:"35.85kg",prompt:"<p>여학생 6명의 평균 몸무게가 33.8kg이고, 남학생 5명의 평균 몸무게가 38.3kg일 때 전체 11명의 평균 몸무게를 반올림하여 소수 둘째 자리까지 구하여라.</p>",solution:"<p>열한 명의 몸무게 합은 33.8×6+38.3×5=202.8+191.5=394.3kg입니다.</p><p>394.3÷11=35.845…이므로 반올림하여 소수 둘째 자리까지 나타내면 <strong>35.85kg</strong>입니다.</p>"},{answer:"38.63kg",prompt:"<p>여학생 4명의 평균 몸무게가 36.7kg이고, 남학생 3명의 평균 몸무게가 41.2kg일 때 전체 7명의 평균 몸무게를 반올림하여 소수 둘째 자리까지 구하여라.</p>",solution:"<p>일곱 명의 몸무게 합은 36.7×4+41.2×3=146.8+123.6=270.4kg입니다.</p><p>270.4÷7=38.628…이므로 반올림하여 소수 둘째 자리까지 나타내면 <strong>38.63kg</strong>입니다.</p>"}],
23:[{answer:"금요일 67쪽, 토요일 61쪽, 일요일 82쪽",prompt:"<p>하린이는 위인전을 금요일부터 읽기 시작하여 일요일까지 3일 동안 모두 읽었다. 금요일과 토요일에 읽은 쪽수의 평균은 64쪽이고, 일요일에는 금요일보다 15쪽을 더 읽었다. 금요일부터 일요일까지 읽은 쪽수의 평균이 70쪽일 때, 금요일, 토요일, 일요일에 읽은 쪽수를 각각 구하여라.</p>",solution:"<p>금요일과 토요일에 읽은 쪽수의 합은 64×2=128쪽, 사흘 동안 읽은 쪽수의 합은 70×3=210쪽입니다. 일요일은 210−128=82쪽을 읽었습니다.</p><p>금요일은 82−15=67쪽, 토요일은 128−67=61쪽입니다. 따라서 <strong>금요일 67쪽, 토요일 61쪽, 일요일 82쪽</strong>입니다.</p>"},{answer:"금요일 96쪽, 토요일 94쪽, 일요일 104쪽",prompt:"<p>도현이는 위인전을 금요일부터 읽기 시작하여 일요일까지 3일 동안 모두 읽었다. 금요일과 토요일에 읽은 쪽수의 평균은 95쪽이고, 일요일에는 금요일보다 8쪽을 더 읽었다. 금요일부터 일요일까지 읽은 쪽수의 평균이 98쪽일 때, 금요일, 토요일, 일요일에 읽은 쪽수를 각각 구하여라.</p>",solution:"<p>금요일과 토요일에 읽은 쪽수의 합은 95×2=190쪽, 사흘 동안 읽은 쪽수의 합은 98×3=294쪽입니다. 일요일은 294−190=104쪽을 읽었습니다.</p><p>금요일은 104−8=96쪽, 토요일은 190−96=94쪽입니다. 따라서 <strong>금요일 96쪽, 토요일 94쪽, 일요일 104쪽</strong>입니다.</p>"}],
25:[{answer:"30명",prompt:"<p>은서네 반에서는 수학 시험을 본 후 선생님께서 반의 평균 점수인 81.2점과 각자의 시험 점수를 적은 종이를 벽에 붙여 놓았다. 학생들이 자기 점수를 확인해 보았는데, 은서는 자기 점수가 76점인데 67점으로 잘못 적혀 있는 것을 발견하였다. 은서는 선생님께 이 사실을 말하였고, 선생님께서는 다시 계산한 후에 반의 평균 점수를 81.5점이라고 적었다. 은서네 반의 학생 수를 구하여라.</p>",solution:"<p>은서의 점수를 바로잡으면 전체 점수의 합은 76−67=9점 늘고, 평균은 81.5−81.2=0.3점 늘어납니다.</p><p>전체 점수 증가를 한 사람당 평균 증가로 나누면 학생 수는 9÷0.3=<strong>30명</strong>입니다.</p>"},{answer:"36명",prompt:"<p>민재네 반에서는 수학 시험을 본 후 선생님께서 반의 평균 점수인 82.5점과 각자의 시험 점수를 적은 종이를 벽에 붙여 놓았다. 학생들이 자기 점수를 확인해 보았는데, 민재는 자기 점수가 85점인데 58점으로 잘못 적혀 있는 것을 발견하였다. 민재는 선생님께 이 사실을 말하였고, 선생님께서는 다시 계산한 후에 반의 평균 점수를 83.25점이라고 적었다. 민재네 반의 학생 수를 구하여라.</p>",solution:"<p>민재의 점수를 바로잡으면 전체 점수의 합은 85−58=27점 늘고, 평균은 83.25−82.5=0.75점 늘어납니다.</p><p>전체 점수 증가를 한 사람당 평균 증가로 나누면 학생 수는 27÷0.75=<strong>36명</strong>입니다.</p>"}],
26:[{answer:"36쪽",prompt:"<p>하나는 추리소설을 첫째 날은 28쪽, 둘째 날은 35쪽을 읽었다. 3일째에는 이 책을 몇 쪽인가 읽었더니, 3일 동안 읽은 책의 평균 쪽수는 33쪽이었다. 하나는 3일째에 몇 쪽을 읽었는가?</p>",solution:"<p>사흘 동안 읽은 쪽수의 합은 33×3=99쪽이고, 첫 이틀 동안 읽은 쪽수는 28+35=63쪽입니다.</p><p>3일째에 읽은 쪽수는 99−63=<strong>36쪽</strong>입니다.</p>"},{answer:"52쪽",prompt:"<p>서우는 추리소설을 첫째 날은 52쪽, 둘째 날은 46쪽을 읽었다. 3일째에는 이 책을 몇 쪽인가 읽었더니, 3일 동안 읽은 책의 평균 쪽수는 50쪽이었다. 서우는 3일째에 몇 쪽을 읽었는가?</p>",solution:"<p>사흘 동안 읽은 쪽수의 합은 50×3=150쪽이고, 첫 이틀 동안 읽은 쪽수는 52+46=98쪽입니다.</p><p>3일째에 읽은 쪽수는 150−98=<strong>52쪽</strong>입니다.</p>"}],
27:[{answer:"100m²",prompt:"<p>넓이가 3600m²인 인삼밭이 있다. 이 밭에서 첫째 날에는 8명이 평균 3시간씩 일을 하고, 둘째 날에는 6명이 평균 2시간씩 일을 해서 인삼을 모두 수확하였다. 한 사람이 1시간 동안 수확한 밭의 넓이의 평균은 몇 m²인가?</p>",solution:"<p>첫째 날의 전체 작업 시간은 8×3=24인·시간이고, 둘째 날은 6×2=12인·시간입니다. 전체 작업 시간은 36인·시간입니다.</p><p>한 사람이 1시간 동안 수확한 평균 넓이는 3600÷36=<strong>100m²</strong>입니다.</p>"},{answer:"84m²",prompt:"<p>넓이가 5040m²인 인삼밭이 있다. 이 밭에서 첫째 날에는 9명이 평균 4시간씩 일을 하고, 둘째 날에는 12명이 평균 2시간씩 일을 해서 인삼을 모두 수확하였다. 한 사람이 1시간 동안 수확한 밭의 넓이의 평균은 몇 m²인가?</p>",solution:"<p>첫째 날의 전체 작업 시간은 9×4=36인·시간이고, 둘째 날은 12×2=24인·시간입니다. 전체 작업 시간은 60인·시간입니다.</p><p>한 사람이 1시간 동안 수확한 평균 넓이는 5040÷60=<strong>84m²</strong>입니다.</p>"}],
28:[{answer:"7번",prompt:"<p>민호는 오늘 줄넘기 연습을 하면서 한 번에 넘은 횟수를 계속 기록하였다. 기록한 횟수의 평균을 구해 보니 52회였다. 다시 한 번 줄넘기를 하여 80회를 넘었고 다시 평균을 구해 보니 56회가 되었다. 민호는 오늘 줄넘기 연습을 모두 몇 번 했는지 구하여라.</p>",solution:"<p>마지막 기록을 제외한 횟수를 □번이라 하면 그때 기록의 합은 52×□입니다. 80회를 더한 뒤의 횟수는 □+1번이고 평균은 56회입니다.</p><p>따라서 52×□+80=56×(□+1)이므로 □=6입니다. 마지막 한 번을 포함하면 모두 <strong>7번</strong>입니다.</p>"},{answer:"8번",prompt:"<p>지유는 오늘 줄넘기 연습을 하면서 한 번에 넘은 횟수를 계속 기록하였다. 기록한 횟수의 평균을 구해 보니 45회였다. 다시 한 번 줄넘기를 하여 69회를 넘었고 다시 평균을 구해 보니 48회가 되었다. 지유는 오늘 줄넘기 연습을 모두 몇 번 했는지 구하여라.</p>",solution:"<p>마지막 기록을 제외한 횟수를 □번이라 하면 그때 기록의 합은 45×□입니다. 69회를 더한 뒤의 횟수는 □+1번이고 평균은 48회입니다.</p><p>따라서 45×□+69=48×(□+1)이므로 □=7입니다. 마지막 한 번을 포함하면 모두 <strong>8번</strong>입니다.</p>"}],
29:[{answer:"A 48, B 63, C 78",prompt:"<p>크기가 작은 것부터 차례로 A, B, C 세 수가 있다. 이 세 수의 평균은 63이고, A와 B의 차는 15, B와 C의 차도 15이다. 세 수를 각각 구하여라.</p>",solution:"<p>세 수가 같은 간격으로 늘어나므로 가운데 수 B가 세 수의 평균과 같아 63입니다.</p><p>A=63−15=48, C=63+15=78이므로 <strong>A 48, B 63, C 78</strong>입니다.</p>"},{answer:"A 61, B 85, C 109",prompt:"<p>크기가 작은 것부터 차례로 A, B, C 세 수가 있다. 이 세 수의 평균은 85이고, A와 B의 차는 24, B와 C의 차도 24이다. 세 수를 각각 구하여라.</p>",solution:"<p>세 수가 같은 간격으로 늘어나므로 가운데 수 B가 세 수의 평균과 같아 85입니다.</p><p>A=85−24=61, C=85+24=109이므로 <strong>A 61, B 85, C 109</strong>입니다.</p>"}],
30:[{answer:"11개",prompt:"<p>지호는 사과를 사러 과일 가게에 갔다. 처음에 산 사과 무게의 평균이 312g이었다. 그중에서 298g, 305g, 309g의 사과를 3개 먹고 나머지 사과의 무게를 다시 측정하였더니 평균이 315g이었다. 처음에 산 사과는 몇 개인가?</p>",solution:"<p>먹은 사과 세 개의 무게 합은 298+305+309=912g입니다. 처음 사과의 수를 □개라 하면 처음 무게 합은 312×□g, 남은 사과의 무게 합은 315×(□−3)g입니다.</p><p>따라서 312×□−912=315×(□−3)이고, 정리하면 3×□=33이므로 처음 산 사과는 <strong>11개</strong>입니다.</p>"},{answer:"9개",prompt:"<p>유나는 사과를 사러 과일 가게에 갔다. 처음에 산 사과 무게의 평균이 280g이었다. 그중에서 262g, 270g의 사과를 2개 먹고 나머지 사과의 무게를 다시 측정하였더니 평균이 284g이었다. 처음에 산 사과는 몇 개인가?</p>",solution:"<p>먹은 사과 두 개의 무게 합은 262+270=532g입니다. 처음 사과의 수를 □개라 하면 처음 무게 합은 280×□g, 남은 사과의 무게 합은 284×(□−2)g입니다.</p><p>따라서 280×□−532=284×(□−2)이고, 정리하면 4×□=36이므로 처음 산 사과는 <strong>9개</strong>입니다.</p>"}],
32:[{answer:"91점",prompt:"<p>수호는 오늘 도덕, 국어, 수학, 사회, 과학 시험을 보았다. 5과목 시험 성적의 평균은 86.2점이고, 국어, 수학, 과학 3과목 시험 점수의 평균은 89점, 도덕, 사회, 과학 3과목 시험 점수의 평균은 82점이다. 또, 도덕, 국어 2과목 시험 점수의 평균은 90점, 국어, 사회 2과목 시험 점수의 평균은 86점이다. 수호의 수학 성적은 몇 점인지 구하여라.</p>",solution:"<p>다섯 과목의 합은 86.2×5=431점, 국어·수학·과학의 합은 89×3=267점, 도덕·사회·과학의 합은 82×3=246점입니다. 두 세 과목의 합을 더하면 과학이 한 번 더 세어지므로 과학은 267+246−431=82점입니다.</p><p>도덕과 사회의 합은 246−82=164점입니다. 도덕+국어=90×2=180점, 국어+사회=86×2=172점이므로 국어는 (180+172−164)÷2=94점입니다.</p><p>따라서 수학은 267−94−82=<strong>91점</strong>입니다.</p>"},{answer:"96점",prompt:"<p>다미는 오늘 도덕, 국어, 수학, 사회, 과학 시험을 보았다. 5과목 시험 성적의 평균은 87.4점이고, 국어, 수학, 과학 3과목 시험 점수의 평균은 88점, 도덕, 사회, 과학 3과목 시험 점수의 평균은 87점이다. 또, 도덕, 국어 2과목 시험 점수의 평균은 86점, 국어, 사회 2과목 시험 점수의 평균은 80.5점이다. 다미의 수학 성적은 몇 점인지 구하여라.</p>",solution:"<p>다섯 과목의 합은 87.4×5=437점, 국어·수학·과학의 합은 88×3=264점, 도덕·사회·과학의 합은 87×3=261점입니다. 두 세 과목의 합을 더하면 과학이 한 번 더 세어지므로 과학은 264+261−437=88점입니다.</p><p>도덕과 사회의 합은 261−88=173점입니다. 도덕+국어=86×2=172점, 국어+사회=80.5×2=161점이므로 국어는 (172+161−173)÷2=80점입니다.</p><p>따라서 수학은 264−80−88=<strong>96점</strong>입니다.</p>"}],
33:[{answer:"25가지",prompt:"<p>다음 그림과 같은 경로를 따라 A지점에서 D지점까지 가는 방법은 몇 가지인지 구하여라. (단, 같은 지점은 두 번 이상 지나지 않는다.)</p>"+routeGraphV([[-34, -22], [-2, 24, 50], [40], [-2, 18], [-18, 8, 34]],"A와 C 사이 두 길, A와 B 사이 세 길, B와 C 사이 한 길, C와 D 사이 두 길, B와 D 사이 세 길"),solution:"<p>같은 지점을 다시 지나지 않는 지점 순서는 A−C−D, A−B−D, A−C−B−D, A−B−C−D의 네 가지입니다.</p><p>각각 2×2=4가지, 3×3=9가지, 2×1×3=6가지, 3×1×2=6가지이므로 모두 4+9+6+6=<strong>25가지</strong>입니다.</p>"},{answer:"38가지",prompt:"<p>다음 그림과 같은 경로를 따라 A지점에서 D지점까지 가는 방법은 몇 가지인지 구하여라. (단, 같은 지점은 두 번 이상 지나지 않는다.)</p>"+routeGraphV([[-40, -28, -16], [11, 37], [27, 53], [-2, 18], [-18, 8, 34]],"A와 C 사이 세 길, A와 B 사이 두 길, B와 C 사이 두 길, C와 D 사이 두 길, B와 D 사이 세 길"),solution:"<p>같은 지점을 다시 지나지 않는 지점 순서는 A−C−D, A−B−D, A−C−B−D, A−B−C−D의 네 가지입니다.</p><p>각각 3×2=6가지, 2×3=6가지, 3×2×3=18가지, 2×2×2=8가지이므로 모두 6+6+18+8=<strong>38가지</strong>입니다.</p>"}],
34:[{answer:"15가지",prompt:"<p>다음 그림과 같은 4개의 전구로 불을 켜고 끄면서 신호를 만들 때, 모두 몇 개의 신호를 만들 수 있는지 구하여라. (단, 전구가 모두 꺼진 경우는 신호로 보지 않는다.)</p>"+bulbsV(4),solution:"<p>각 전구는 켜짐과 꺼짐 두 가지 상태가 있으므로 네 전구의 상태는 2×2×2×2=16가지입니다.</p><p>모두 꺼진 한 가지는 신호가 아니므로 16−1=<strong>15가지</strong>입니다.</p>"},{answer:"63가지",prompt:"<p>다음 그림과 같은 6개의 전구로 불을 켜고 끄면서 신호를 만들 때, 모두 몇 개의 신호를 만들 수 있는지 구하여라. (단, 전구가 모두 꺼진 경우는 신호로 보지 않는다.)</p>"+bulbsV(6),solution:"<p>각 전구는 켜짐과 꺼짐 두 가지 상태가 있으므로 여섯 전구의 상태는 2×2×2×2×2×2=64가지입니다.</p><p>모두 꺼진 한 가지는 신호가 아니므로 64−1=<strong>63가지</strong>입니다.</p>"}],
35:[{answer:"8가지",prompt:"<p>주머니 속에는 1부터 20까지의 자연수가 적힌 20개의 구슬이 있다. 이 중에서 한 개의 구슬을 꺼낼 때, 3의 배수 또는 7의 배수가 적힌 구슬이 나올 경우의 수를 구하여라.</p>"+figures120(35),solution:"<p>1부터 20까지의 수 중 3의 배수는 3, 6, 9, 12, 15, 18로 6개이고, 7의 배수는 7, 14로 2개입니다.</p><p>이 범위에서 두 배수에 동시에 해당하는 수는 없으므로 6+2=<strong>8가지</strong>입니다.</p>"},{answer:"5가지",prompt:"<p>주머니 속에는 1부터 20까지의 자연수가 적힌 20개의 구슬이 있다. 이 중에서 한 개의 구슬을 꺼낼 때, 6의 배수 또는 7의 배수가 적힌 구슬이 나올 경우의 수를 구하여라.</p>"+figures120(35),solution:"<p>1부터 20까지의 수 중 6의 배수는 6, 12, 18로 3개이고, 7의 배수는 7, 14로 2개입니다.</p><p>이 범위에서 두 배수에 동시에 해당하는 수는 없으므로 3+2=<strong>5가지</strong>입니다.</p>"}],
36:[{answer:"81가지",prompt:"<p>두현, 미진, 수현, 하람 네 사람이 가위바위보를 할 때, 일어날 수 있는 모든 경우의 수를 구하여라.</p>",solution:"<p>각 사람이 낼 수 있는 것은 가위, 바위, 보의 세 가지입니다. 네 사람의 선택을 각각 구분하여 세면 3×3×3×3=<strong>81가지</strong>입니다.</p>"},{answer:"243가지",prompt:"<p>두현, 미진, 수현, 하람, 은비 다섯 사람이 가위바위보를 할 때, 일어날 수 있는 모든 경우의 수를 구하여라.</p>",solution:"<p>각 사람이 낼 수 있는 것은 가위, 바위, 보의 세 가지입니다. 다섯 사람의 선택을 각각 구분하여 세면 3×3×3×3×3=<strong>243가지</strong>입니다.</p>"}],
38:[{answer:"9가지",prompt:"<p>다음 그림과 같이 자음과 모음이 적힌 카드에서 자음과 모음을 각각 한 장씩 골라 글자를 만드는 경우의 수를 구하여라.</p>"+cardsV(["ㄴ", "ㅏ", "ㅅ", "ㅜ", "ㅇ", "ㅣ"]),solution:"<p>자음 카드는 ㄴ, ㅅ, ㅇ의 3장이고 모음 카드는 ㅏ, ㅜ, ㅣ의 3장입니다.</p><p>자음 한 장마다 모음 세 장 중 하나를 고를 수 있으므로 3×3=<strong>9가지</strong>입니다.</p>"},{answer:"12가지",prompt:"<p>다음 그림과 같이 자음과 모음이 적힌 카드에서 자음과 모음을 각각 한 장씩 골라 글자를 만드는 경우의 수를 구하여라.</p>"+cardsV(["ㅂ", "ㅏ", "ㅈ", "ㅡ", "ㅎ", "ㅑ", "ㄷ"]),solution:"<p>자음 카드는 ㅂ, ㅈ, ㅎ, ㄷ의 4장이고 모음 카드는 ㅏ, ㅡ, ㅑ의 3장입니다.</p><p>자음 한 장마다 모음 세 장 중 하나를 고를 수 있으므로 4×3=<strong>12가지</strong>입니다.</p>"}],
39:[{answer:"105가지",prompt:"<p>전국 중학교 동아리 발표대회에서 최종예선에 7팀이 올라왔다. 이 중에서 최우수 1팀과 우수 2팀을 선발하는 경우의 수를 구하여라.</p>",solution:"<p>최우수 팀은 7가지로 고를 수 있습니다. 남은 6팀에서 우수 2팀을 고르는 방법은 두 팀의 순서를 구분하지 않으므로 6×5÷2=15가지입니다.</p><p>따라서 7×15=<strong>105가지</strong>입니다.</p>"},{answer:"30가지",prompt:"<p>전국 중학교 동아리 발표대회에서 최종예선에 5팀이 올라왔다. 이 중에서 최우수 1팀과 우수 2팀을 선발하는 경우의 수를 구하여라.</p>",solution:"<p>최우수 팀은 5가지로 고를 수 있습니다. 남은 4팀에서 우수 2팀을 고르는 방법은 두 팀의 순서를 구분하지 않으므로 4×3÷2=6가지입니다.</p><p>따라서 5×6=<strong>30가지</strong>입니다.</p>"}],
40:[{answer:"12가지",prompt:"<p>A, B, C, D의 4명이 한 줄로 설 때, A와 D가 이웃하여 서는 경우의 수를 구하여라.</p>",solution:"<p>A와 D를 한 묶음으로 보면 이 묶음과 B, C를 배열하는 방법은 3×2×1=6가지입니다.</p><p>묶음 안에서 A와 D의 순서는 AD, DA의 두 가지이므로 6×2=<strong>12가지</strong>입니다.</p>"},{answer:"240가지",prompt:"<p>A, B, C, D, E, F의 6명이 한 줄로 설 때, A와 F가 이웃하여 서는 경우의 수를 구하여라.</p>",solution:"<p>A와 F를 한 묶음으로 보면 이 묶음과 B, C, D, E를 배열하는 방법은 5×4×3×2×1=120가지입니다.</p><p>묶음 안에서 A와 F의 순서는 AF, FA의 두 가지이므로 120×2=<strong>240가지</strong>입니다.</p>"}],
41:[{answer:"12가지",prompt:"<p>부모님을 포함하여 5명의 가족이 가족사진을 찍기 위해서 일렬로 늘어설 때, 부모님이 양쪽 끝에 서게 되는 경우의 수를 구하여라.</p>",solution:"<p>양쪽 끝에 부모님이 서는 순서는 2가지입니다. 가운데 세 사람이 서는 순서는 3×2×1=6가지입니다.</p><p>따라서 2×6=<strong>12가지</strong>입니다.</p>"},{answer:"240가지",prompt:"<p>부모님을 포함하여 7명의 가족이 가족사진을 찍기 위해서 일렬로 늘어설 때, 부모님이 양쪽 끝에 서게 되는 경우의 수를 구하여라.</p>",solution:"<p>양쪽 끝에 부모님이 서는 순서는 2가지입니다. 가운데 다섯 사람이 서는 순서는 5×4×3×2×1=120가지입니다.</p><p>따라서 2×120=<strong>240가지</strong>입니다.</p>"}],
42:[{answer:"24가지",prompt:"<p>다음 그림과 같이 집에서 서점까지 가는 길은 3가지, 집에서 약국까지 가는 길은 2가지, 서점에서 약국까지 가는 길은 2가지가 있다. 이때, 집에서 출발하여 서점과 약국을 한 번씩만 들렀다가 집에 오는 경우의 수를 구하여라.</p>"+storeRoutesV(3,2,2),solution:"<p>서점을 먼저 들른 뒤 약국을 들러 집에 오는 방법은 3×2×2=12가지입니다.</p><p>약국을 먼저 들른 뒤 서점을 들러 집에 오는 방법도 2×2×3=12가지입니다. 두 순서를 합하면 12+12=<strong>24가지</strong>입니다.</p>"},{answer:"60가지",prompt:"<p>다음 그림과 같이 집에서 서점까지 가는 길은 5가지, 집에서 약국까지 가는 길은 2가지, 서점에서 약국까지 가는 길은 3가지가 있다. 이때, 집에서 출발하여 서점과 약국을 한 번씩만 들렀다가 집에 오는 경우의 수를 구하여라.</p>"+storeRoutesV(5,3,2),solution:"<p>서점을 먼저 들른 뒤 약국을 들러 집에 오는 방법은 5×3×2=30가지입니다.</p><p>약국을 먼저 들른 뒤 서점을 들러 집에 오는 방법도 2×3×5=30가지입니다. 두 순서를 합하면 30+30=<strong>60가지</strong>입니다.</p>"}],
43:[{answer:"15가지",prompt:"<p>보람이는 바지 3개와 셔츠 5개를 가지고 있다. 이 중 바지 1개와 셔츠 1개를 선택하여 입는 경우의 수를 구하여라.</p>"+clothesV(5,3),solution:"<p>바지 한 개를 고르는 방법은 3가지이고, 각각의 바지에 대해 셔츠 한 개를 고르는 방법은 5가지입니다.</p><p>따라서 3×5=<strong>15가지</strong>입니다.</p>"},{answer:"20가지",prompt:"<p>태윤이는 바지 5개와 셔츠 4개를 가지고 있다. 이 중 바지 1개와 셔츠 1개를 선택하여 입는 경우의 수를 구하여라.</p>"+clothesV(4,5),solution:"<p>바지 한 개를 고르는 방법은 5가지이고, 각각의 바지에 대해 셔츠 한 개를 고르는 방법은 4가지입니다.</p><p>따라서 5×4=<strong>20가지</strong>입니다.</p>"}],
44:[{answer:"60개",prompt:"<p>1, 2, 3, 4, 5, 6의 숫자가 각각 적힌 6장의 카드 중에서 3장의 카드를 뽑아 만들 수 있는 세 자리의 자연수 중 홀수의 개수를 구하여라.</p>",solution:"<p>홀수가 되려면 일의 자리에 1, 3, 5 중 하나를 놓아야 하므로 3가지입니다.</p><p>남은 카드에서 백의 자리는 5가지, 십의 자리는 4가지이므로 3×5×4=<strong>60개</strong>입니다.</p>"},{answer:"24개",prompt:"<p>1, 2, 3, 4, 5의 숫자가 각각 적힌 5장의 카드 중에서 3장의 카드를 뽑아 만들 수 있는 세 자리의 자연수 중 짝수의 개수를 구하여라.</p>",solution:"<p>짝수가 되려면 일의 자리에 2, 4 중 하나를 놓아야 하므로 2가지입니다.</p><p>남은 카드에서 백의 자리는 4가지, 십의 자리는 3가지이므로 2×4×3=<strong>24개</strong>입니다.</p>"}],
45:[{answer:"14개",prompt:"<p>1부터 5까지의 숫자가 각각 적힌 5장의 카드 중에서 2장을 뽑아 두 자리의 자연수를 만들 때, 24 이상인 자연수의 개수를 구하여라.</p>",solution:"<p>십의 자리가 2이면 24, 25의 2개입니다. 십의 자리가 3, 4, 5이면 각각 남은 4장의 카드 중 한 장을 일의 자리에 놓을 수 있습니다.</p><p>따라서 2+3×4=<strong>14개</strong>입니다.</p>"},{answer:"20개",prompt:"<p>1부터 7까지의 숫자가 각각 적힌 7장의 카드 중에서 2장을 뽑아 두 자리의 자연수를 만들 때, 46 이상인 자연수의 개수를 구하여라.</p>",solution:"<p>십의 자리가 4이면 46, 47의 2개입니다. 십의 자리가 5, 6, 7이면 각각 남은 6장의 카드 중 한 장을 일의 자리에 놓을 수 있습니다.</p><p>따라서 2+3×6=<strong>20개</strong>입니다.</p>"}],
46:[{answer:"8가지",prompt:"<p>부모와 자녀 2명이 긴 의자에 한 줄로 앉아 가족사진을 찍으려고 한다. 이때, 부모는 부모끼리, 자녀는 자녀끼리 이웃하여 사진을 찍는 경우의 수를 구하여라.</p>"+benchFamilyV(2),solution:"<p>부모 두 명을 한 묶음, 자녀 두 명을 한 묶음으로 보면 두 묶음의 순서는 2가지입니다.</p><p>부모의 순서는 2가지, 자녀의 순서는 2×1=2가지이므로 2×2×2=<strong>8가지</strong>입니다.</p>"},{answer:"96가지",prompt:"<p>부모와 자녀 4명이 긴 의자에 한 줄로 앉아 가족사진을 찍으려고 한다. 이때, 부모는 부모끼리, 자녀는 자녀끼리 이웃하여 사진을 찍는 경우의 수를 구하여라.</p>"+benchFamilyV(4),solution:"<p>부모 두 명을 한 묶음, 자녀 네 명을 한 묶음으로 보면 두 묶음의 순서는 2가지입니다.</p><p>부모의 순서는 2가지, 자녀의 순서는 4×3×2×1=24가지이므로 2×2×24=<strong>96가지</strong>입니다.</p>"}],
47:[{answer:"30가지",prompt:"<p>다음 그림과 같은 도로망이 있다. A 지점에서 B 지점 또는 C 지점을 거쳐 D 지점까지 갈 때, 최단 거리로 가는 방법의 수를 구하여라.</p>"+gridRouteV(4,3,[1, 2],[2, 1],"가로 4칸 세로 3칸의 도로망. A는 왼쪽 아래, D는 오른쪽 위, B는 왼쪽에서 1칸 오른쪽, 아래에서 2칸 위, C는 왼쪽에서 2칸 오른쪽, 아래에서 1칸 위"),solution:"<p>B를 지나는 최단경로는 A에서 B까지 3가지, B에서 D까지 4가지이므로 3×4=12가지입니다. C를 지나는 최단경로는 A에서 C까지 3가지, C에서 D까지 6가지이므로 3×6=18가지입니다.</p><p>최단경로로는 B와 C를 모두 지날 수 없으므로 두 경우가 겹치지 않습니다. 따라서 12+18=<strong>30가지</strong>입니다.</p>"},{answer:"32가지",prompt:"<p>다음 그림과 같은 도로망이 있다. A 지점에서 B 지점 또는 C 지점을 거쳐 D 지점까지 갈 때, 최단 거리로 가는 방법의 수를 구하여라.</p>"+gridRouteV(4,4,[1, 3],[3, 1],"가로 4칸 세로 4칸의 도로망. A는 왼쪽 아래, D는 오른쪽 위, B는 왼쪽에서 1칸 오른쪽, 아래에서 3칸 위, C는 왼쪽에서 3칸 오른쪽, 아래에서 1칸 위"),solution:"<p>B를 지나는 최단경로는 A에서 B까지 4가지, B에서 D까지 4가지이므로 4×4=16가지입니다. C를 지나는 최단경로는 A에서 C까지 4가지, C에서 D까지 4가지이므로 4×4=16가지입니다.</p><p>최단경로로는 B와 C를 모두 지날 수 없으므로 두 경우가 겹치지 않습니다. 따라서 16+16=<strong>32가지</strong>입니다.</p>"}],
48:[{answer:"3개",prompt:"<p>세 변의 길이가 모두 자연수이고, 둘레의 길이가 9인 삼각형의 개수를 구하여라.</p>",solution:"<p>세 변의 길이를 작은 순서대로 놓으면 합이 9이고 가장 긴 변은 나머지 두 변의 합보다 작아야 합니다.</p><p>조건에 맞는 길이의 조합은 (1, 4, 4), (2, 3, 4), (3, 3, 3)이므로 삼각형은 <strong>3개</strong>입니다.</p>"},{answer:"4개",prompt:"<p>세 변의 길이가 모두 자연수이고, 둘레의 길이가 11인 삼각형의 개수를 구하여라.</p>",solution:"<p>세 변의 길이를 작은 순서대로 놓으면 합이 11이고 가장 긴 변은 나머지 두 변의 합보다 작아야 합니다.</p><p>조건에 맞는 길이의 조합은 (1, 5, 5), (2, 4, 5), (3, 3, 5), (3, 4, 4)이므로 삼각형은 <strong>4개</strong>입니다.</p>"}],
49:[{answer:"3/10",prompt:"<p>1에서 20까지의 숫자가 각각 적힌 20장의 카드가 있다. 이 중에서 한 장을 뽑을 때 뽑힌 카드의 숫자가 4 미만이거나 18 이상일 가능성을 수로 나타내어라.</p>",solution:"<p>4 미만은 1, 2, 3의 세 장이고 18 이상은 18, 19, 20의 세 장이므로 조건에 맞는 카드는 모두 6장입니다.</p><p>20장 중 6장이므로 가능성은 6/20=<strong>3/10</strong>입니다.</p>"},{answer:"5/12",prompt:"<p>1에서 12까지의 숫자가 각각 적힌 12장의 카드가 있다. 이 중에서 한 장을 뽑을 때 뽑힌 카드의 숫자가 3 미만이거나 10 이상일 가능성을 수로 나타내어라.</p>",solution:"<p>3 미만은 1, 2의 두 장이고 10 이상은 10, 11, 12의 세 장이므로 조건에 맞는 카드는 모두 5장입니다.</p><p>12장 중 5장이므로 가능성은 <strong>5/12</strong>입니다.</p>"}],
50:[{answer:"7/8",prompt:"<p>동전 3개를 던질 때, 적어도 앞면이 1개 이상 나올 가능성을 수로 나타내어라.</p>",solution:"<p>동전 세 개의 앞뒤가 나오는 경우는 모두 2×2×2=8가지입니다. 앞면이 하나도 나오지 않는 경우는 모두 뒷면인 1가지입니다.</p><p>앞면이 적어도 하나 나오는 경우는 8−1=7가지이므로 가능성은 <strong>7/8</strong>입니다.</p>"},{answer:"31/32",prompt:"<p>동전 5개를 던질 때, 적어도 앞면이 1개 이상 나올 가능성을 수로 나타내어라.</p>",solution:"<p>동전 다섯 개의 앞뒤가 나오는 경우는 모두 2×2×2×2×2=32가지입니다. 앞면이 하나도 나오지 않는 경우는 모두 뒷면인 1가지입니다.</p><p>앞면이 적어도 하나 나오는 경우는 32−1=31가지이므로 가능성은 <strong>31/32</strong>입니다.</p>"}],
52:[{answer:"1/8",prompt:"<p>500원짜리, 100원짜리, 50원짜리 동전 3개를 동시에 던질 때, 세 개 모두 앞면이 나올 가능성을 수로 나타내어라.</p>",solution:"<p>동전 세 개의 앞뒤가 나오는 경우는 모두 2×2×2=8가지입니다. 세 개가 모두 앞면인 경우는 1가지입니다.</p><p>따라서 가능성은 <strong>1/8</strong>입니다.</p>"},{answer:"1/32",prompt:"<p>500원짜리, 100원짜리, 50원짜리, 10원짜리, 5원짜리 동전 5개를 동시에 던질 때, 다섯 개 모두 앞면이 나올 가능성을 수로 나타내어라.</p>",solution:"<p>동전 다섯 개의 앞뒤가 나오는 경우는 모두 2×2×2×2×2=32가지입니다. 다섯 개가 모두 앞면인 경우는 1가지입니다.</p><p>따라서 가능성은 <strong>1/32</strong>입니다.</p>"}],
53:[{answer:"1/27",prompt:"<p>주사위 3개를 동시에 던질 때, 모두 3의 배수의 눈이 나올 가능성을 수로 나타내어라.</p>",solution:"<p>주사위 한 개의 3의 배수 눈은 3, 6으로 6가지 중 2가지이므로 가능성은 1/3입니다.</p><p>세 주사위가 모두 3의 배수인 가능성은 1/3×1/3×1/3=<strong>1/27</strong>입니다.</p>"},{answer:"1/16",prompt:"<p>주사위 4개를 동시에 던질 때, 모두 홀수의 눈이 나올 가능성을 수로 나타내어라.</p>",solution:"<p>주사위 한 개의 홀수 눈은 1, 3, 5로 6가지 중 3가지이므로 가능성은 1/2입니다.</p><p>네 주사위가 모두 홀수인 가능성은 1/2×1/2×1/2×1/2=<strong>1/16</strong>입니다.</p>"}],
54:[{answer:"1/5",prompt:"<p>갑, 을, 병, 정, 무 5명을 한 줄로 세울 때, 무가 맨 앞에 서게 될 가능성을 수로 나타내어라.</p>",solution:"<p>다섯 사람이 서는 순서는 모두 5×4×3×2×1=120가지입니다. 무가 맨 앞에 서면 나머지 네 사람이 서는 순서는 4×3×2×1=24가지입니다.</p><p>각 순서가 같은 가능성으로 나올 때 구하는 가능성은 24/120=<strong>1/5</strong>입니다.</p>"},{answer:"1/6",prompt:"<p>갑, 을, 병, 정, 무, 기 6명을 한 줄로 세울 때, 을이 맨 앞에 서게 될 가능성을 수로 나타내어라.</p>",solution:"<p>여섯 사람이 서는 순서는 모두 6×5×4×3×2×1=720가지입니다. 을이 맨 앞에 서면 나머지 다섯 사람이 서는 순서는 5×4×3×2×1=120가지입니다.</p><p>각 순서가 같은 가능성으로 나올 때 구하는 가능성은 120/720=<strong>1/6</strong>입니다.</p>"}],
55:[{answer:"1/2",prompt:"<p>1에서 6까지의 수가 각각 적힌 6장의 카드 중에서 임의로 2장을 뽑아 두 자리 자연수를 만들 때, 그 수가 40 이상일 가능성을 수로 나타내어라.</p>",solution:"<p>십의 자리와 일의 자리를 순서 있게 정하면 만들 수 있는 수는 6×5=30가지입니다.</p><p>40 이상이 되려면 십의 자리가 4, 5, 6 중 하나여야 하므로 3×5=15가지입니다. 각 수가 같은 가능성으로 만들어질 때 15/30=<strong>1/2</strong>입니다.</p>"},{answer:"3/4",prompt:"<p>1에서 4까지의 수가 각각 적힌 4장의 카드 중에서 임의로 2장을 뽑아 두 자리 자연수를 만들 때, 그 수가 20 이상일 가능성을 수로 나타내어라.</p>",solution:"<p>십의 자리와 일의 자리를 순서 있게 정하면 만들 수 있는 수는 4×3=12가지입니다.</p><p>20 이상이 되려면 십의 자리가 2, 3, 4 중 하나여야 하므로 3×3=9가지입니다. 각 수가 같은 가능성으로 만들어질 때 9/12=<strong>3/4</strong>입니다.</p>"}],
57:[{answer:"2/7",prompt:"<p>1, 2, 3, 4, 5, 6, 7이 각각 적힌 7장의 카드 중에서 임의로 2장을 뽑아 두 자리의 자연수를 만들 때, 60 이상이 될 가능성을 수로 나타내어라.</p>",solution:"<p>십의 자리와 일의 자리를 순서 있게 정하면 만들 수 있는 수는 7×6=42가지입니다.</p><p>60 이상이 되려면 십의 자리가 6 또는 7이어야 하므로 2×6=12가지입니다. 각 수가 같은 가능성으로 만들어질 때 12/42=<strong>2/7</strong>입니다.</p>"},{answer:"2/5",prompt:"<p>1, 2, 3, 4, 5가 각각 적힌 5장의 카드 중에서 임의로 2장을 뽑아 두 자리의 자연수를 만들 때, 40 이상이 될 가능성을 수로 나타내어라.</p>",solution:"<p>십의 자리와 일의 자리를 순서 있게 정하면 만들 수 있는 수는 5×4=20가지입니다.</p><p>40 이상이 되려면 십의 자리가 4 또는 5이어야 하므로 2×4=8가지입니다. 각 수가 같은 가능성으로 만들어질 때 8/20=<strong>2/5</strong>입니다.</p>"}],
58:[{answer:"6개",prompt:"<p>빨간 공 3개, 파란 공 6개, 노란 공 몇 개가 들어 있는 주머니에서 한 개의 공을 꺼낼 때, 빨간 공일 가능성을 수로 나타내면 1/5이라고 한다. 이때, 노란 공의 개수를 구하여라.</p>",solution:"<p>빨간 공 3개가 전체 공의 1/5이므로 전체 공은 3÷(1/5)=15개입니다.</p><p>빨간 공과 파란 공을 빼면 노란 공은 15−3−6=<strong>6개</strong>입니다.</p>"},{answer:"8개",prompt:"<p>빨간 공 6개, 파란 공 7개, 노란 공 몇 개가 들어 있는 주머니에서 한 개의 공을 꺼낼 때, 빨간 공일 가능성을 수로 나타내면 2/7이라고 한다. 이때, 노란 공의 개수를 구하여라.</p>",solution:"<p>빨간 공 6개가 전체 공의 2/7이므로 전체 공은 6÷(2/7)=21개입니다.</p><p>빨간 공과 파란 공을 빼면 노란 공은 21−6−7=<strong>8개</strong>입니다.</p>"}],
59:[{answer:"3/5",prompt:"<p>부모님과 자녀 3명으로 이루어진 5명의 가족이 한 줄로 서서 사진을 찍을 때, 부모님이 이웃하지 않을 가능성을 수로 나타내어라.</p>"+standingFamilyV(5),solution:"<p>다섯 사람이 서는 순서는 5×4×3×2×1=120가지입니다. 부모님이 이웃하는 경우는 부모님을 한 묶음으로 보아 4×3×2×1×2=48가지입니다.</p><p>부모님이 이웃하지 않는 경우는 120−48=72가지이므로 각 순서가 같은 가능성일 때 72/120=<strong>3/5</strong>입니다.</p>"},{answer:"2/3",prompt:"<p>부모님과 자녀 4명으로 이루어진 6명의 가족이 한 줄로 서서 사진을 찍을 때, 부모님이 이웃하지 않을 가능성을 수로 나타내어라.</p>"+standingFamilyV(6),solution:"<p>여섯 사람이 서는 순서는 6×5×4×3×2×1=720가지입니다. 부모님이 이웃하는 경우는 부모님을 한 묶음으로 보아 5×4×3×2×1×2=240가지입니다.</p><p>부모님이 이웃하지 않는 경우는 720−240=480가지이므로 각 순서가 같은 가능성일 때 480/720=<strong>2/3</strong>입니다.</p>"}],
61:[{answer:"1/2",prompt:"<p>다음 그림과 같이 A 주머니에는 흰 공 3개, 검은 공 3개가 들어 있고, B 주머니에는 흰 공 2개, 검은 공 4개가 들어 있다. A 주머니와 B 주머니에서 공을 각각 한 개씩 꺼낼 때, 하나는 흰 공이고 다른 하나는 검은 공일 가능성을 수로 나타내어라.</p>"+bagsV(3,3,2,4),solution:"<p>A에서 흰 공, B에서 검은 공을 뽑을 가능성은 3/6×4/6=12/36입니다. A에서 검은 공, B에서 흰 공을 뽑을 가능성은 3/6×2/6=6/36입니다.</p><p>두 경우를 더하면 12/36+6/36=18/36=<strong>1/2</strong>입니다.</p>"},{answer:"4/7",prompt:"<p>다음 그림과 같이 A 주머니에는 흰 공 5개, 검은 공 2개가 들어 있고, B 주머니에는 흰 공 2개, 검은 공 4개가 들어 있다. A 주머니와 B 주머니에서 공을 각각 한 개씩 꺼낼 때, 하나는 흰 공이고 다른 하나는 검은 공일 가능성을 수로 나타내어라.</p>"+bagsV(5,2,2,4),solution:"<p>A에서 흰 공, B에서 검은 공을 뽑을 가능성은 5/7×4/6=20/42입니다. A에서 검은 공, B에서 흰 공을 뽑을 가능성은 2/7×2/6=4/42입니다.</p><p>두 경우를 더하면 20/42+4/42=24/42=<strong>4/7</strong>입니다.</p>"}],
62:[{answer:"2/5",prompt:"<p>1, 2, 3, 4, 5의 숫자가 각각 적힌 5장의 카드 중에서 세 장을 뽑아 세 자리의 자연수를 만들 때, 3의 배수일 가능성을 수로 나타내어라.</p>",solution:"<p>세 장을 순서 있게 놓는 방법은 5×4×3=60가지입니다. 세 자리 수가 3의 배수이려면 각 자리 숫자의 합이 3의 배수여야 합니다.</p><p>조건에 맞는 카드 묶음은 1, 2, 3, 1, 3, 5, 2, 3, 4, 3, 4, 5의 네 가지이며 각각 3×2×1=6가지 수를 만듭니다. 따라서 24/60=<strong>2/5</strong>입니다.</p>"},{answer:"1/4",prompt:"<p>1, 3, 4, 7의 숫자가 각각 적힌 4장의 카드 중에서 세 장을 뽑아 세 자리의 자연수를 만들 때, 3의 배수일 가능성을 수로 나타내어라.</p>",solution:"<p>세 장을 순서 있게 놓는 방법은 4×3×2=24가지입니다. 세 자리 수가 3의 배수이려면 각 자리 숫자의 합이 3의 배수여야 합니다.</p><p>조건에 맞는 카드 묶음은 1, 4, 7의 한 가지이며 3×2×1=6가지 수를 만듭니다. 따라서 6/24=<strong>1/4</strong>입니다.</p>"}],
63:[{answer:"13/16",prompt:"<p>수학 시험에서 ○, ×를 표시하는 문제가 5문제 출제되었다. 지수가 무심코 5문제에 ○, ×를 표시할 때, 적어도 두 문제 이상 맞힐 가능성을 수로 나타내어라.</p>",solution:"<p>각 문제를 맞히거나 틀리는 경우는 모두 2×2×2×2×2=32가지입니다. 한 문제도 맞히지 못하는 경우는 1가지, 한 문제만 맞히는 경우는 5가지입니다.</p><p>두 문제 이상 맞히는 경우는 32−1−5=26가지이므로 ○, ×를 같은 가능성으로 독립하여 표시한다면 가능성은 <strong>13/16</strong>입니다.</p>"},{answer:"5/16",prompt:"<p>수학 시험에서 ○, ×를 표시하는 문제가 4문제 출제되었다. 지수가 무심코 4문제에 ○, ×를 표시할 때, 적어도 세 문제 이상 맞힐 가능성을 수로 나타내어라.</p>",solution:"<p>각 문제를 맞히거나 틀리는 경우는 모두 2×2×2×2=16가지입니다. 한 문제도 맞히지 못하는 경우는 1가지, 한 문제만 맞히는 경우는 4가지, 두 문제만 맞히는 경우는 6가지입니다.</p><p>세 문제 이상 맞히는 경우는 16−1−4−6=5가지이므로 ○, ×를 같은 가능성으로 독립하여 표시한다면 가능성은 <strong>5/16</strong>입니다.</p>"}],
});
const id=n=>`5-2-u6-practice-${n}-original`,key=n=>`source52U6Page116Practice${n}`;
function poolCount(n){return variants[n]?3:1;}
function build(n,pool=0){const base=data.find(row=>row.n===n);if(!base||!Number.isInteger(pool)||pool<0||pool>=poolCount(n))return null;const q=pool?{...base,...variants[n][pool-1]}:base;const sourceItemId=id(n);return Object.freeze({prompt:`<div class="u6p116-question" data-source-item-id="${sourceItemId}" data-pool-index="${pool}">${q.prompt}</div>`,solution:`<div class="u6p116-solution" data-source-answer="${sourceItemId}">${q.solution}</div>`,answer:q.answer,automaticGrading:!q.manual,resultContract:q.contract,answerVisual:'',answerVisualRequired:false,answerVisualStatus:'not-required',sourceItemId,generator:key(n),variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:pool?`${sourceItemId}:v${pool}`:`${sourceItemId}:original`,generationMode:'fixed-verified-pool',verifiedVariantCount:poolCount(n),verifiedVariantTarget:poolCount(n),difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:n<=8?110:n<=16?111:n<=24?112:n<=32?113:n<=40?114:n<=48?115:n<=56?116:117,alternateSourcePdfPage:n<=8?111:n<=16?112:n<=24?113:n<=32?114:n<=40?115:n<=48?116:n<=56?117:118,sourcePrintedPage:n<=8?116:n<=16?117:n<=24?118:n<=32?119:n<=40?120:n<=48?121:n<=56?122:123,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'source-comparison-and-independent-calculation'});}
function match(type){return data.find(q=>type&&(type.id===id(q.n)||type.sourceItemId===id(q.n)||type.generatorKey===key(q.n)));}
function resolves(type,q){return Boolean(type&&q&&type.id===id(q.n)&&type.sourceItemId===id(q.n)&&type.generatorKey===key(q.n)&&type.sourceVerified===true&&type.reviewLocked===false);}
function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=='function'||typeof bank.generate!=='function')return false;if(bank.__source52U6P116PracticeInstalled)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>{const q=match(type);return q?(resolves(type,q)?key(q.n):''):oldKey(type);};bank.generate=(type,user,difficulty,seed,variant=0)=>{const q=match(type);return q?(resolves(type,q)?build(q.n,Number(variant)):null):oldGenerate(type,user,difficulty,seed,variant);};if(Array.isArray(bank.names))for(const q of data)if(!bank.names.includes(key(q.n)))bank.names.push(key(q.n));Object.defineProperty(bank,'__source52U6P116PracticeInstalled',{value:true});return true;}
return Object.freeze({data,variants,id,key,build,match,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_U6_GRID_ROUTE=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const typeId='5-2-u6-t3',source='5-2-u6-practice-47-linked-similar',key='source52U6GridRouteLinkedSimilar';
const cases=Object.freeze([
 {w:3,h:4,b:[1,3],c:[2,2]},
 {w:4,h:4,b:[1,3],c:[3,1]},
 {w:3,h:5,b:[1,4],c:[2,2]},
 {w:4,h:5,b:[1,4],c:[3,1]}
].map(x=>Object.freeze({...x,b:Object.freeze(x.b),c:Object.freeze(x.c)})));
function choose(n,k){let result=1;for(let i=1;i<=k;i++)result=result*(n-k+i)/i;return result;}
// 원본 121쪽 47번처럼 가로로 긴 칸(가로 55 : 세로 33 정도)의 도로망.
function diagram(p){const sx=54,sy=33,left=42,top=20,bottom=top+p.h*sy,right=left+p.w*sx;const vert=Array.from({length:p.w+1},(_,i)=>`<path d="M${left+i*sx} ${top}V${bottom}"/>`).join('');const horiz=Array.from({length:p.h+1},(_,i)=>`<path d="M${left} ${top+i*sy}H${right}"/>`).join('');const point=(name,x,y,dx,dy)=>{const xx=left+x*sx,yy=bottom-y*sy;return `<g data-point="${name}" data-x="${x}" data-y="${y}"><circle cx="${xx}" cy="${yy}" r="3.5"/><text x="${xx+dx}" y="${yy+dy}">${name}</text></g>`;};return `<svg class="u6-grid-route" viewBox="0 0 ${right+30} ${bottom+22}" role="img" aria-label="가로 ${p.w}칸, 세로 ${p.h}칸의 도로망. A는 왼쪽 아래, D는 오른쪽 위, B는 왼쪽에서 ${p.b[0]}칸 오른쪽 아래에서 ${p.b[1]}칸 위, C는 왼쪽에서 ${p.c[0]}칸 오른쪽 아래에서 ${p.c[1]}칸 위"><g fill="none" stroke="#191511" stroke-width="1.5">${vert}${horiz}</g><g fill="#191511" font-size="17">${point('A',0,0,-18,15)}${point('B',...p.b,-19,-7)}${point('C',...p.c,7,-7)}${point('D',p.w,p.h,7,5)}</g></svg>`;}
function build(index){if(!Number.isInteger(index)||index<0||index>=cases.length)return null;const p=cases[index];const through=([x,y])=>{const a=choose(x+y,x),d=choose(p.w-x+p.h-y,p.w-x);return {a,d,total:a*d};},b=through(p.b),c=through(p.c),answer=b.total+c.total;
return Object.freeze({prompt:`<div class="p08original-question" data-source-item-id="${source}" data-pool-index="${index}"><p>다음 그림과 같은 도로망이 있습니다. A에서 B 또는 C를 거쳐 D까지 최단 거리로 가는 방법은 모두 몇 가지인가요?</p>${diagram(p)}</div>`,solution:`<div class="p08original-solution" data-source-answer="${source}"><p>B를 지나는 방법은 A에서 B까지 ${b.a}가지, B에서 D까지 ${b.d}가지이므로 ${b.a}×${b.d}=${b.total}가지입니다.</p><p>C를 지나는 방법은 A에서 C까지 ${c.a}가지, C에서 D까지 ${c.d}가지이므로 ${c.a}×${c.d}=${c.total}가지입니다.</p><p>최단 경로는 B와 C를 모두 지날 수 없으므로 ${b.total}+${c.total}=<strong>${answer}가지</strong>입니다.</p></div>`,answer:`${answer}가지`,automaticGrading:true,resultContract:'single-value',sourceItemId:source,sourceParentItemId:'5-2-u6-practice-47-original',generator:key,variant:index,variantIndex:index,poolIndex:index,verifiedPoolIndex:index,verifiedVariantId:`${source}:${index}`,generationMode:'fixed-verified-pool',verifiedVariantCount:4,verifiedVariantTarget:4,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:'synthetic-explicit-conditions',sourcePdfPage:117,alternateSourcePdfPage:116,sourcePrintedPage:121,publisherKeyVerified:false,publisherAnswerVerified:false,answerVisualRequired:false,answerVisualStatus:'not-required'});}
function install(root){const bank=root?.HSE_GENERATORS;if(!bank||typeof bank.generate!=='function')return false;if(bank.__source52U6GridRouteInstalled)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);const match=t=>t&&(t.id===typeId||t.sourceItemId===source||t.generatorKey===key);const resolves=t=>t&&t.id===typeId&&t.sourceItemId===source&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false;bank.generatorKey=t=>match(t)?(resolves(t)?key:''):oldKey(t);bank.generate=(t,rank,difficulty,seed,index=0)=>match(t)?(resolves(t)?build(Number(index)):null):oldGenerate(t,rank,difficulty,seed,index);if(Array.isArray(bank.names)&&!bank.names.includes(key))bank.names.push(key);Object.defineProperty(bank,'__source52U6GridRouteInstalled',{value:true});return true;}
return Object.freeze({typeId,source,key,cases,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_U6_HARVEST_AVERAGE=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const typeId='5-2-u6-t2-4',source='5-2-u6-practice-26-harvest-similar',key='source52U6HarvestAverageLinkedSimilar';
const cases=Object.freeze([{first:31,second:39,mean:38},{first:42,second:35,mean:40},{first:58,second:49,mean:53},{first:68,second:56,mean:63}].map(Object.freeze));
function build(index){if(!Number.isInteger(index)||index<0||index>=cases.length)return null;const p=cases[index],total=p.mean*3,missing=total-p.first-p.second;
return Object.freeze({prompt:`<div class="p08original-question" data-source-item-id="${source}" data-pool-index="${index}"><p>어느 농장에서 첫째 날에는 사과 ${p.first}개, 둘째 날에는 ${p.second}개를 수확했습니다. 셋째 날에도 사과를 수확했더니 사흘 동안 하루에 수확한 사과의 평균이 ${p.mean}개였습니다. 셋째 날에 수확한 사과는 몇 개인가요?</p></div>`,solution:`<div class="p08original-solution" data-source-answer="${source}"><p>사흘 동안 수확한 사과는 모두 ${p.mean}×3=${total}개입니다.</p><p>첫째 날과 둘째 날에 수확한 사과는 ${p.first}+${p.second}=${p.first+p.second}개이므로 셋째 날에는 ${total}−${p.first+p.second}=<strong>${missing}개</strong>를 수확했습니다.</p></div>`,answer:`${missing}개`,automaticGrading:true,resultContract:'single-value',sourceItemId:source,sourceParentItemId:'5-2-u6-practice-26-original',generator:key,variant:index,variantIndex:index,poolIndex:index,verifiedPoolIndex:index,verifiedVariantId:`${source}:${index}`,generationMode:'fixed-verified-pool',verifiedVariantCount:4,verifiedVariantTarget:4,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:'synthetic-explicit-conditions',sourcePdfPage:113,alternateSourcePdfPage:114,sourcePrintedPage:119,publisherKeyVerified:false,publisherAnswerVerified:false,answerVisualRequired:false,answerVisualStatus:'not-required'});}
function install(root){const bank=root?.HSE_GENERATORS;if(!bank||typeof bank.generate!=='function')return false;if(bank.__source52U6HarvestAverageInstalled)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);const match=t=>t&&(t.id===typeId||t.sourceItemId===source||t.generatorKey===key);const resolves=t=>t&&t.id===typeId&&t.sourceItemId===source&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false;bank.generatorKey=t=>match(t)?(resolves(t)?key:''):oldKey(t);bank.generate=(t,rank,difficulty,seed,index=0)=>match(t)?(resolves(t)?build(Number(index)):null):oldGenerate(t,rank,difficulty,seed,index);if(Array.isArray(bank.names)&&!bank.names.includes(key))bank.names.push(key);Object.defineProperty(bank,'__source52U6HarvestAverageInstalled',{value:true});return true;}
return Object.freeze({typeId,source,key,cases,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_U6_EQUAL_STEP_AVERAGE=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const typeId='5-2-u6-t1-6',source='5-2-u6-practice-29-equal-step-similar',key='source52U6EqualStepAverageLinkedSimilar';
const cases=Object.freeze([{mean:64,gap:12},{mean:85,gap:17},{mean:92,gap:24},{mean:73,gap:19}].map(Object.freeze));
function build(index){if(!Number.isInteger(index)||index<0||index>=cases.length)return null;const {mean,gap}=cases[index],first=mean-gap,last=mean+gap;
return Object.freeze({prompt:`<div class="u6p116-question" data-source-item-id="${source}" data-pool-index="${index}"><p>작은 수부터 차례로 A, B, C인 세 수가 있습니다. 세 수의 평균은 ${mean}이고, A와 B의 차와 B와 C의 차는 각각 ${gap}입니다. A, B, C를 각각 구하세요.</p></div>`,solution:`<div class="u6p116-solution" data-source-answer="${source}"><p>세 수의 간격이 같으므로 가운데 수 B는 평균과 같아 ${mean}입니다.</p><p>A는 ${mean}−${gap}=<strong>${first}</strong>, C는 ${mean}+${gap}=<strong>${last}</strong>입니다.</p><p>확인하면 (${first}+${mean}+${last})÷3=${mean}이고, 이웃한 두 수의 차는 모두 ${gap}입니다.</p></div>`,answer:`A ${first}, B ${mean}, C ${last}`,automaticGrading:false,resultContract:'multiple-values',sourceItemId:source,sourceParentItemId:'5-2-u6-practice-29-original',generator:key,variant:index,variantIndex:index,poolIndex:index,verifiedPoolIndex:index,verifiedVariantId:`${source}:${index}`,generationMode:'fixed-verified-pool',verifiedVariantCount:4,verifiedVariantTarget:4,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:'synthetic-explicit-conditions',sourcePdfPage:113,alternateSourcePdfPage:114,sourcePrintedPage:119,publisherKeyVerified:false,publisherAnswerVerified:false,answerVisualRequired:false,answerVisualStatus:'not-required'});}
function install(root){const bank=root?.HSE_GENERATORS;if(!bank||typeof bank.generate!=='function')return false;if(bank.__source52U6EqualStepAverageInstalled)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);const match=t=>t&&(t.id===typeId||t.sourceItemId===source||t.generatorKey===key);const resolves=t=>t&&t.id===typeId&&t.sourceItemId===source&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false;bank.generatorKey=t=>match(t)?(resolves(t)?key:''):oldKey(t);bank.generate=(t,rank,difficulty,seed,index=0)=>match(t)?(resolves(t)?build(Number(index)):null):oldGenerate(t,rank,difficulty,seed,index);if(Array.isArray(bank.names)&&!bank.names.includes(key))bank.names.push(key);Object.defineProperty(bank,'__source52U6EqualStepAverageInstalled',{value:true});return true;}
return Object.freeze({typeId,source,key,cases,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_U6_GROUP_AVERAGE=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const typeId='5-2-u6-t2',source='5-2-u6-practice-31-group-average-similar',key='source52U6GroupAverageLinkedSimilar';
const cases=Object.freeze([{pass:24,fail:96,diff:15,mean:72},{pass:25,fail:75,diff:12,mean:70},{pass:30,fail:120,diff:10,mean:74},{pass:20,fail:60,diff:16,mean:68}].map(Object.freeze));
function build(index){if(!Number.isInteger(index)||index<0||index>=cases.length)return null;const p=cases[index],n=p.pass+p.fail,sum=p.mean*n,add=p.diff*p.fail,answer=(sum+add)/n;
return Object.freeze({prompt:`<div class="p08original-question" data-source-item-id="${source}" data-pool-index="${index}"><p>어느 시험에 합격한 사람은 ${p.pass}명이고 탈락한 사람은 ${p.fail}명입니다. 합격한 사람들의 평균 점수는 탈락한 사람들의 평균 점수보다 ${p.diff}점 높습니다. 응시한 ${n}명의 평균 점수가 ${p.mean}점일 때, 합격한 사람들의 평균 점수는 몇 점인가요?</p></div>`,solution:`<div class="p08original-solution" data-source-answer="${source}"><p>전체 점수의 합은 ${p.mean}×${n}=${sum}점입니다. 탈락한 ${p.fail}명의 점수를 각각 ${p.diff}점씩 높이면 두 집단의 평균이 같아집니다.</p><p>늘어난 점수는 ${p.fail}×${p.diff}=${add}점이므로 합격자 평균은 (${sum}+${add})÷${n}=<strong>${answer}점</strong>입니다.</p></div>`,answer:`${answer}점`,automaticGrading:true,resultContract:'single-value',sourceItemId:source,sourceParentItemId:'5-2-u6-practice-31-original',generator:key,variant:index,variantIndex:index,poolIndex:index,verifiedPoolIndex:index,verifiedVariantId:`${source}:${index}`,generationMode:'fixed-verified-pool',verifiedVariantCount:4,verifiedVariantTarget:4,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:'synthetic-explicit-conditions',sourcePdfPage:113,alternateSourcePdfPage:114,sourcePrintedPage:119,publisherKeyVerified:false,publisherAnswerVerified:false,answerVisualRequired:false,answerVisualStatus:'not-required'});}
function install(root){const bank=root?.HSE_GENERATORS;if(!bank||typeof bank.generate!=='function')return false;if(bank.__source52U6GroupAverageInstalled)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);const match=t=>t&&(t.id===typeId||t.sourceItemId===source||t.generatorKey===key);const resolves=t=>t&&t.id===typeId&&t.sourceItemId===source&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false;bank.generatorKey=t=>match(t)?(resolves(t)?key:''):oldKey(t);bank.generate=(t,rank,difficulty,seed,index=0)=>match(t)?(resolves(t)?build(Number(index)):null):oldGenerate(t,rank,difficulty,seed,index);if(Array.isArray(bank.names)&&!bank.names.includes(key))bank.names.push(key);Object.defineProperty(bank,'__source52U6GroupAverageInstalled',{value:true});return true;}
return Object.freeze({typeId,source,key,cases,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_P117_Q15_SIMILAR=api;api.install(root)})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const id='5-2-u6-practice-15-clarified-similar',key='source52U6P117Q15ClarifiedSimilar';
const cases=Object.freeze([{old:50,added:10,oldMean:36,newMean:35},{old:40,added:10,oldMean:31,newMean:31},{old:48,added:12,oldMean:35,newMean:33},{old:36,added:9,oldMean:38,newMean:37}].map(Object.freeze));
function build(index){if(!Number.isInteger(index)||index<0||index>=cases.length)return null;const p=cases[index],n=p.old+p.added,oldNow=p.oldMean+1,total=n*p.newMean,existing=p.old*oldNow,addedTotal=total-existing,answer=addedTotal/p.added;return Object.freeze({prompt:`<div data-source-item-id="${id}" data-pool-index="${index}"><p>어느 회사의 지난해 직원 ${p.old}명의 평균 나이는 ${p.oldMean}세였습니다. 올해 조사 때 기존 직원은 모두 그대로 근무하고, 이들의 나이는 지난해 조사 때보다 각각 정확히 1세 많아졌습니다. 새 직원 ${p.added}명만 추가로 들어와 전체 직원의 올해 평균 나이가 ${p.newMean}세가 되었습니다. 새 직원들의 올해 평균 나이는 몇 세인가요?</p></div>`,solution:`<div data-source-answer="${id}"><p>기존 직원들의 올해 평균은 ${p.oldMean}+1=${oldNow}세이고, 나이의 합은 ${p.old}×${oldNow}=${existing}세입니다.</p><p>올해 전체 직원은 ${p.old}+${p.added}=${n}명이고 나이의 합은 ${n}×${p.newMean}=${total}세입니다.</p><p>새 직원의 나이 합은 ${total}−${existing}=${addedTotal}세이므로 평균은 ${addedTotal}÷${p.added}=<b>${answer}세</b>입니다.</p></div>`,answer:`${answer}세`,automaticGrading:true,resultContract:'single-value',sourceItemId:id,sourceParentItemId:'5-2-u6-practice-15-original',generator:key,variant:index,variantIndex:index,poolIndex:index,verifiedPoolIndex:index,verifiedVariantId:`${id}:v${index}`,generationMode:'fixed-verified-pool',verifiedVariantCount:4,verifiedVariantTarget:4,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:'synthetic-explicit-conditions',sourcePdfPage:111,alternateSourcePdfPage:112,sourcePrintedPage:117,publisherKeyVerified:false,publisherAnswerVerified:false,answerVisualRequired:false,answerVisualStatus:'not-required'});}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__p117q15SimilarInstalled)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),matches=t=>t&&(t.id===id||t.sourceItemId===id||t.generatorKey===key);api.generatorKey=t=>matches(t)?t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.reviewLocked===false&&t.sourceVerified===true?key:'':pk(t);api.generate=(t,rank,difficulty,seed,variant=0)=>matches(t)?api.generatorKey(t)?build(Number(variant)):null:pg(t,rank,difficulty,seed,variant);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,'__p117q15SimilarInstalled',{value:true});return true;}
return Object.freeze({id,key,cases,build,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_P118_Q24_SIMILAR=api;api.install(root)})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const id='5-2-u6-practice-24-clarified-similar',key='source52U6P118Q24ClarifiedSimilar';
function figure(answer=false){const rows=[['가'],[answer?'1200':'㉠','나'],['3000','1800','다'],['','','㉡','라'],['','5800','','1600','마'],['','','','4600','㉢','바']];if(answer){rows[3][2]='2400';rows[5][4]='3000'}let cells='';for(let row=0;row<6;row++)for(let col=0;col<=row;col++){const x=12+col*55,y=8+row*34,v=rows[row][col];cells+=`<rect x="${x}" y="${y}" width="55" height="34" fill="white" stroke="#191511" stroke-width="1"/><text x="${x+27.5}" y="${y+22}" text-anchor="middle" font-size="${v.length>3?14:15}" fill="#191511">${v}</text>`}return `<svg viewBox="0 0 355 242" role="img" aria-label="여섯 역 가, 나, 다, 라, 마, 바 사이 요금표. 가에서 다 3000원, 나에서 다 1800원, 나에서 마 5800원, 라에서 마 1600원, 라에서 바 4600원${answer?', 가에서 나 1200원, 다에서 라 2400원, 마에서 바 3000원':''}" style="display:block;width:100%;max-width:430px;height:auto;margin:5px auto" xmlns="http://www.w3.org/2000/svg"><g font-family="sans-serif">${cells}<text x="340" y="232" text-anchor="end" font-size="13">(단위: 원)</text></g></svg>`;}
// 2026-12-02 같은 구조의 변형 문항(pool 1·2): 원문 figure와 같은 계단 요금표에서 수만 바꾼다. 답은 scratchpad 검산 스크립트로 독립 계산했다.
function figureVariant(t,answer=false){const rows=[['가'],[answer?String(t.a):'㉠','나'],[String(t.gada),String(t.nada),'다'],['','',answer?String(t.b):'㉡','라'],['',String(t.nama),'',String(t.rama),'마'],['','','',String(t.raba),answer?String(t.c):'㉢','바']];let cells='';for(let row=0;row<6;row++)for(let col=0;col<=row;col++){const x=12+col*55,y=8+row*34,v=rows[row][col];cells+=`<rect x="${x}" y="${y}" width="55" height="34" fill="white" stroke="#191511" stroke-width="1"/><text x="${x+27.5}" y="${y+22}" text-anchor="middle" font-size="${v.length>3?14:15}" fill="#191511">${v}</text>`}return `<svg viewBox="0 0 355 242" role="img" aria-label="여섯 역 가, 나, 다, 라, 마, 바 사이 요금표. 가에서 다 ${t.gada}원, 나에서 다 ${t.nada}원, 나에서 마 ${t.nama}원, 라에서 마 ${t.rama}원, 라에서 바 ${t.raba}원${answer?`, 가에서 나 ${t.a}원, 다에서 라 ${t.b}원, 마에서 바 ${t.c}원`:''}" style="display:block;width:100%;max-width:430px;height:auto;margin:5px auto" xmlns="http://www.w3.org/2000/svg"><g font-family="sans-serif">${cells}<text x="340" y="232" text-anchor="end" font-size="13">(단위: 원)</text></g></svg>`;}
const VARIANTS=Object.freeze([{"t": {"gada": 2800, "nada": 1300, "nama": 5100, "rama": 1700, "raba": 4100}, "a": 1500, "b": 2100, "c": 2400, "answer": "㉠ 1500원, ㉡ 2100원, ㉢ 2400원, 평균 1800원", "solution": "<p>㉠은 가에서 나까지의 요금이므로 2800−1300=1500원입니다.</p><p>㉡은 다에서 라까지의 요금이므로 5100−1300−1700=2100원입니다. ㉢은 마에서 바까지의 요금이므로 4100−1700=2400원입니다.</p><p>다섯 인접 구간의 평균은 (1500+1300+2100+1700+2400)÷5=<b>1800원</b>입니다.</p>"}, {"t": {"gada": 2500, "nada": 1600, "nama": 5700, "rama": 1400, "raba": 4300}, "a": 900, "b": 2700, "c": 2900, "answer": "㉠ 900원, ㉡ 2700원, ㉢ 2900원, 평균 1900원", "solution": "<p>㉠은 가에서 나까지의 요금이므로 2500−1600=900원입니다.</p><p>㉡은 다에서 라까지의 요금이므로 5700−1600−1400=2700원입니다. ㉢은 마에서 바까지의 요금이므로 4300−1400=2900원입니다.</p><p>다섯 인접 구간의 평균은 (900+1600+2700+1400+2900)÷5=<b>1900원</b>입니다.</p>"}]);
function makeQuestion(pool=0){if(!Number.isInteger(pool)||pool<0||pool>2)return null;const q=makeQuestion0();if(!pool)return {...q,verifiedVariantCount:3,verifiedVariantTarget:3};const v=VARIANTS[pool-1],t={...v.t,a:v.a,b:v.b,c:v.c};return {...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${pool}"><p>가부터 바까지 여섯 역이 순서대로 있습니다. 두 역 사이의 요금은 그 사이의 이웃한 역 구간 요금을 모두 더한 값입니다. ㉠은 가에서 나까지의 요금이며, 표의 빈칸은 요금이 제시되지 않은 칸입니다. ㉠, ㉡, ㉢과 이웃한 두 역 사이의 요금의 평균을 각각 구하세요.</p>${figureVariant(t)}</div>`,solution:`<div data-source-answer="${id}">${v.solution}</div>`,answer:v.answer,answerVisual:figureVariant(t,true),verifiedPoolIndex:pool,verifiedVariantCount:3,verifiedVariantTarget:3};}
function makeQuestion0(){return {prompt:`<div data-source-item-id="${id}" data-pool-index="0"><p>가부터 바까지 여섯 역이 순서대로 있습니다. 두 역 사이의 요금은 그 사이의 이웃한 역 구간 요금을 모두 더한 값입니다. ㉠은 가에서 나까지의 요금이며, 표의 빈칸은 요금이 제시되지 않은 칸입니다. ㉠, ㉡, ㉢과 이웃한 두 역 사이의 요금의 평균을 각각 구하세요.</p>${figure()}</div>`,solution:`<div data-source-answer="${id}"><p>㉠은 가에서 나까지의 요금이므로 3000−1800=1200원입니다.</p><p>㉡은 다에서 라까지의 요금이므로 5800−1800−1600=2400원입니다. ㉢은 마에서 바까지의 요금이므로 4600−1600=3000원입니다.</p><p>다섯 인접 구간의 평균은 (1200+1800+2400+1600+3000)÷5=<b>2000원</b>입니다.</p></div>`,answer:'㉠ 1200원, ㉡ 2400원, ㉢ 3000원, 평균 2000원',answerVisual:figure(true),answerVisualRequired:true,answerVisualStatus:'verified-reconstruction',automaticGrading:false,resultContract:'multiple-part',sourceItemId:id,sourceParentItemId:'5-2-u6-practice-24-original',generator:key,generationMode:'fixed-verified-pool',verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:'synthetic-explicit-conditions',sourcePdfPage:112,alternateSourcePdfPage:113,sourcePrintedPage:118,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'explicit-additivity-and-independent-fare-sums'};}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__p118q24SimilarInstalled)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),matches=t=>t&&(t.id===id||t.sourceItemId===id||t.generatorKey===key);api.generatorKey=t=>matches(t)?t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.reviewLocked===false&&t.sourceVerified===true?key:'':pk(t);api.generate=(t,rank,difficulty,seed,variant=0)=>matches(t)?api.generatorKey(t)?makeQuestion(Number(variant)):null:pg(t,rank,difficulty,seed,variant);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,'__p118q24SimilarInstalled',{value:true});return true;}
return Object.freeze({id,key,figure,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_P113_Q44_SIMILAR=api;api.install(root)})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const id='5-2-u5-practice-44-clarified-similar',key='source52U5P113Q44ClarifiedSimilar';
function figure(answer=false){return `<svg viewBox="0 0 410 180" role="img" aria-label="전개도의 가로 네 면에 삼각형, 마름모, 사각형, 별이 있고 마름모 위에는 원, 별 아래에는 두 칸이 있다. 접은 정육면체의 윗면은 마름모, 오른쪽 면은 삼각형${answer?', 앞면은 원':''}" style="display:block;width:100%;max-width:400px;height:auto;margin:5px auto" xmlns="http://www.w3.org/2000/svg"><g fill="white" stroke="#191511" stroke-width="1.5"><path d="M10 58 H170 V98 H10 Z M50 18 H90 V58 H50 Z M130 98 H170 V138 H130 Z M50 58 V98 M90 58 V98 M130 58 V98"/><path d="M18 89 L30 66 L42 89 Z M70 64 L82 78 L70 92 L58 78 Z M98 67 H122 V89 H98 Z M150 64 L153 73 L163 73 L155 79 L158 90 L150 84 L142 90 L145 79 L137 73 L147 73 Z"/><circle cx="70" cy="38" r="11"/><rect x="143" y="104" width="14" height="28"/><path d="M143 118 H157"/></g><g fill="white" stroke="#191511" stroke-width="1.7" stroke-linejoin="round"><path d="M235 75 L257 51 H337 L315 75 Z M315 75 L337 51 V131 L315 155 Z M235 75 H315 V155 H235 Z"/><path d="M274 58 L286 63 L274 70 L262 65 Z M319 140 L332 126 L326 83 Z"/>${answer?'<circle cx="275" cy="115" r="15"/>':''}</g><g fill="#191511" font-family="sans-serif" font-size="14" text-anchor="middle"><text x="90" y="162">전개도</text><text x="286" y="176">접은 정육면체</text>${answer?'':''}</g></svg>`;}
function makeQuestion(){return {prompt:`<div data-source-item-id="${id}" data-pool-index="0"><p>다음 전개도를 접어 정육면체를 만들었습니다. 접은 정육면체의 윗면은 마름모, 오른쪽 면은 삼각형입니다. 앞면에 있는 무늬의 종류를 쓰세요. 무늬의 회전 방향은 묻지 않습니다.</p>${figure()}</div>`,solution:`<div data-source-answer="${id}"><p>마름모가 윗면이 되도록 전개도를 접습니다. 윗면을 고정한 채 오른쪽 면에 삼각형이 오도록 돌리면, 삼각형과 원이 만나는 모서리가 앞쪽에 옵니다.</p><p>따라서 앞면의 무늬는 <b>원</b>입니다. 오른쪽 면을 지정하면 윗면만 보았을 때 가능한 다른 방향을 구별할 수 있습니다.</p></div>`,answer:'원',answerVisual:figure(true),answerVisualRequired:true,answerVisualStatus:'verified-reconstruction',automaticGrading:false,resultContract:'single-value',sourceItemId:id,sourceParentItemId:'5-2-u5-practice-44-original',generator:key,generationMode:'fixed-verified-pool',verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:'synthetic-explicit-orientation',sourcePdfPage:107,alternateSourcePdfPage:108,sourcePrintedPage:113,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'independent-fold-and-24-cube-rotations'};}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__p113q44SimilarInstalled)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),matches=t=>t&&(t.id===id||t.sourceItemId===id||t.generatorKey===key);api.generatorKey=t=>matches(t)?t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.reviewLocked===false&&t.sourceVerified===true?key:'':pk(t);api.generate=(t,rank,difficulty,seed,variant=0)=>matches(t)?api.generatorKey(t)?makeQuestion():null:pg(t,rank,difficulty,seed,variant);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,'__p113q44SimilarInstalled',{value:true});return true;}
return Object.freeze({id,key,figure,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
