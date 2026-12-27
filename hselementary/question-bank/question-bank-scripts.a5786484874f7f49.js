
try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U3_P27_M6=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
 "use strict";
 const id="5-2-u3-e2-mission-6",key="source52IsoscelesSmallTrianglePairsSyntheticPage27Mission6",pools=Object.freeze([4,8,10]);
 function derive(i){const n=pools[i];if(!n)throw Error("검수된 변형이 아닙니다");const pairs=Array.from({length:n/2},(_,j)=>[j+1,n-j]);return {n,pairs,count:pairs.length};}
 function figure(p){const left=35,right=325,top=25,bottom=200,mid=(left+right)/2,step=(right-left)/p.n,lines=Array.from({length:p.n+1},(_,i)=>`<line x1="${mid}" y1="${top}" x2="${left+i*step}" y2="${bottom}"/>`).join(''),labels=Array.from({length:p.n},(_,i)=>`<text x="${left+(i+.5)*step}" y="${bottom-6}" text-anchor="middle">${i+1}</text>`).join('');return `<svg class="u3e2m6-figure" viewBox="0 0 360 225" role="img" aria-label="밑변을 ${p.n}등분하고 각 점과 꼭짓점을 이은 이등변삼각형. 작은 삼각형에 1부터 ${p.n}까지 번호가 있습니다." xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="1.5">${lines}<line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}"/></g><g fill="currentColor">${labels}</g></svg>`;}
 function build(i,d=0){if(![-1,0,1].includes(d))throw Error("난이도 오류");const p=derive(i),pairs=p.pairs.map(([a,b])=>`${a}번과 ${b}번`).join(", ");return {prompt:`<div class="u3e2m6" data-source-item-id="${id}" data-pool-index="${i}"><p>이등변삼각형의 밑변을 ${p.n}등분하고 각 점과 꼭짓점을 이었습니다. 번호가 적힌 작은 삼각형 ${p.n}개 중에서 합동인 삼각형은 모두 몇 쌍인가요?</p>${figure(p)}</div>`,answer:`${p.count}쌍`,solution:`<span class="source52-u2-solution" data-source-answer="${id}"><span class="source52-u2-step">밑변을 똑같이 나누었으므로 작은 삼각형의 밑변 길이는 모두 같습니다. 가운데를 기준으로 접으면 양쪽 번호가 거꾸로 겹칩니다.</span><span class="source52-u2-step">합동인 짝은 ${pairs}입니다. 가운데에서 같은 거리에 있지 않은 점까지의 두 변은 길이가 달라 다른 짝은 없습니다.</span><span class="source52-u2-step">따라서 모두 ${p.count}쌍입니다.</span></span>`,answerVisual:"",answerVisualRequired:false,answerVisualStatus:"not-required",sourceValuesExcluded:true,answerModel:{pairs:p.pairs}};}
 function generate(t,u,d,s,v=0){if(!t||t.generatorKey!==key||t.sourceVerified!==true||t.reviewLocked!==false)return null;if(!Number.isSafeInteger(v)||v<0)throw Error("변형 오류");const i=v%pools.length;return {...build(i,d),sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:i,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${i}`,variantProvenance:"synthetic-source-structure",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-squared-side-signatures"};}
 function install(target){const g=target?.HSE_GENERATORS;if(!g||typeof g.generatorKey!=="function"||typeof g.generate!=="function")return false;if(g.__source52U3P27M6Installed)return true;const oldKey=g.generatorKey.bind(g),oldGenerate=g.generate.bind(g),matches=t=>t?.id===id||t?.sourceItemId===id||t?.generatorKey===key;g.generatorKey=t=>matches(t)?(t.sourceVerified===true&&t.reviewLocked===false&&t.generatorKey===key?key:""):oldKey(t);g.generate=(t,u,d,s,v=0)=>matches(t)?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(g.names)&&!g.names.includes(key))g.names.push(key);Object.defineProperty(g,"__source52U3P27M6Installed",{value:true});return true;}
 return Object.freeze({id,key,pools,derive,figure,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U3_P27_M1=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
 "use strict";
 const id="5-2-u3-e2-mission-1",key="source52TriangleNonUniqueConditionsSyntheticPage27Mission1",marks=["①","②","③","④","⑤"];
 const pools=Object.freeze([{sides:[4,6,8],aaa:[35,60,85],side:6,asa:[40,70],equal:50,sas:[5,8,60],order:[0,1,2,3,4]},{sides:[5,7,9],aaa:[40,55,85],side:8,asa:[45,65],equal:55,sas:[6,9,70],order:[3,2,4,1,0]},{sides:[6,8,11],aaa:[45,65,70],side:9,asa:[35,75],equal:65,sas:[7,10,80],order:[2,0,1,4,3]}].map(p=>Object.freeze({...p,sides:Object.freeze(p.sides),aaa:Object.freeze(p.aaa),asa:Object.freeze(p.asa),sas:Object.freeze(p.sas),order:Object.freeze(p.order)})));
 function derive(i){const p=pools[i];if(!p)throw Error("검수된 변형이 아닙니다");if(p.sides[0]+p.sides[1]<=p.sides[2]||new Set(p.sides).size!==3||p.aaa.reduce((a,b)=>a+b,0)!==180||p.asa[0]+p.asa[1]>=180||p.equal*2>=180)throw Error("조건 오류");return {...p,answer:p.order.map((x,n)=>x===1||x===3?marks[n]:null).filter(Boolean).join(', ')};}
 function build(i,d=0){if(![-1,0,1].includes(d))throw Error("난이도 오류");const p=derive(i),m=x=>marks[p.order.indexOf(x)],opts=[`세 변의 길이가 각각 ${p.sides.join('cm, ')}cm인 삼각형`,`세 각의 크기가 각각 ${p.aaa.map(x=>`${x}°`).join(', ')}인 삼각형`,`한 변의 길이가 ${p.side}cm이고 그 양 끝각이 ${p.asa[0]}°, ${p.asa[1]}°인 삼각형`,`세 변의 길이가 각각 ${p.sides.join('cm, ')}cm이고 두 각이 모두 ${p.equal}°인 삼각형`,`두 변이 각각 ${p.sas[0]}cm, ${p.sas[1]}cm이고 그 사이 각이 ${p.sas[2]}°인 삼각형`];return {prompt:`<div class="u3e2m1" data-source-item-id="${id}" data-pool-index="${i}"><p>다음 중 조건을 만족하는 삼각형을 그릴 수 없거나 삼각형이 한 가지로 정해지지 않는 것을 모두 고르세요. 돌리거나 뒤집어 같은 모양은 한 가지로 봅니다.</p><ol>${p.order.map(x=>`<li>${opts[x]}</li>`).join('')}</ol></div>`,answer:p.answer,solution:`<span class="source52-u2-solution" data-source-answer="${id}"><span class="source52-u2-step">${m(0)}은 작은 두 변의 합이 가장 긴 변보다 크므로 삼각형이 존재하고 세 변이 정해져 한 가지입니다.</span><span class="source52-u2-step">${m(1)}은 세 각만 정해져 같은 모양을 서로 다른 크기로 그릴 수 있습니다.</span><span class="source52-u2-step">${m(2)}는 한 변과 양 끝각, ${m(4)}는 두 변과 그 사이 각이 정해져 각각 한 가지입니다.</span><span class="source52-u2-step">${m(3)}은 같은 크기의 두 각에 마주 보는 두 변이 같아야 하지만 주어진 세 변은 모두 달라 조건을 만족하는 삼각형이 없습니다. 따라서 답은 ${p.answer}입니다.</span></span>`,answerVisual:"",answerVisualRequired:false,answerVisualStatus:"not-required",sourceValuesExcluded:true};}
 function generate(t,u,d,s,v=0){if(!t||t.generatorKey!==key||t.sourceVerified!==true||t.reviewLocked!==false)return null;if(!Number.isSafeInteger(v)||v<0)throw Error("변형 오류");const i=v%pools.length;return {...build(i,d),sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:i,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${i}`,variantProvenance:"synthetic-source-structure",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-existence-and-congruence-conditions"};}
 function install(target){const g=target?.HSE_GENERATORS;if(!g||typeof g.generatorKey!=="function"||typeof g.generate!=="function")return false;if(g.__source52U3P27M1Installed)return true;const oldKey=g.generatorKey.bind(g),oldGenerate=g.generate.bind(g),matches=t=>t?.id===id||t?.sourceItemId===id||t?.generatorKey===key;g.generatorKey=t=>matches(t)?(t.sourceVerified===true&&t.reviewLocked===false&&t.generatorKey===key?key:""):oldKey(t);g.generate=(t,u,d,s,v=0)=>matches(t)?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(g.names)&&!g.names.includes(key))g.names.push(key);Object.defineProperty(g,"__source52U3P27M1Installed",{value:true});return true;}
 return Object.freeze({id,key,pools,derive,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_P28_EXPLORATION_SYNTHETIC=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
"use strict";
const sourceItemId="5-2-u3-e3-exploration-synthetic",generatorKey="source52CongruentIsoscelesPage28ExplorationSynthetic",variants=[{a:60,t:16},{a:64,t:20},{a:68,t:24}];
function sub(a,b){return{x:a.x-b.x,y:a.y-b.y}}function cross(a,b){return a.x*b.y-a.y*b.x}function rotate(p,deg){const r=deg*Math.PI/180,c=Math.cos(r),s=Math.sin(r);return{x:p.x*c-p.y*s,y:p.x*s+p.y*c}}function intersect(a,b,c,d){const u=sub(b,a),v=sub(d,c),t=cross(sub(c,a),v)/cross(u,v);return{x:a.x+t*u.x,y:a.y+t*u.y}}
function points(v){const z=v.a*Math.PI/180,n=1/(2*Math.cos(z)),D={x:0,y:0},N={x:-1,y:0},G={x:-1+n*Math.cos(z),y:n*Math.sin(z)},R=rotate(G,-v.t),M=rotate(N,-v.t),B=intersect(G,D,R,M);return{G,N,D,R,M,B}}
// 2026-11-30 원본 p.28 개념탐구 3처럼 문제 그림의 목표각에는 호만 두고 "?"는 쓰지 않는다.
function diagram(v,show=false){const p=points(v),s=q=>({x:340+230*q.x,y:370-230*q.y}),line=(a,b)=>`<line data-segment="${a}${b}" x1="${s(p[a]).x}" y1="${s(p[a]).y}" x2="${s(p[b]).x}" y2="${s(p[b]).y}"/>`,label=(k,n,dx,dy)=>`<text x="${s(p[k]).x+dx}" y="${s(p[k]).y+dy}">${n}</text>`,B=s(p.B),G=s(p.G),N=s(p.N),D=s(p.D),R=s(p.R),start=Math.atan2(R.y-G.y,R.x-G.x),end=Math.atan2(D.y-G.y,D.x-G.x);return `<svg class="p28exp-diagram" viewBox="30 20 350 380" role="img" aria-label="합동인 이등변삼각형 ㄱㄴㄷ과 ㄹㅁㄷ이 겹치고 ㄱㄷ과 ㄹㅁ의 교점이 ㅂ인 그림${show?', 목표각 '+(90-v.t/2)+'도':''}." xmlns="http://www.w3.org/2000/svg">${line('G','N')}${line('N','D')}${line('D','G')}${line('R','M')}${line('M','D')}${line('D','R')}${line('G','R')}<path class="arc" d="M${G.x+13*Math.cos(start)} ${G.y+13*Math.sin(start)} A13 13 0 0 1 ${G.x+13*Math.cos(end)} ${G.y+13*Math.sin(end)}"/><text class="given" x="${N.x+25}" y="${N.y-9}">${v.a}°</text><text class="given" x="${B.x-20}" y="${B.y+33}">${180-2*v.a+v.t}°</text>${show?`<text class="target" x="${G.x+25}" y="${G.y+13}">${90-v.t/2}°</text>`:''}${label('G','ㄱ',-20,-9)}${label('N','ㄴ',-18,18)}${label('D','ㄷ',8,18)}${label('R','ㄹ',7,-8)}${label('M','ㅁ',-20,2)}${label('B','ㅂ',-18,3)}</svg>`}
function makeQuestion(variant=0,difficultyOffset=0,locked=false){const i=((variant%3)+3)%3,v=variants[i],beta=180-2*v.a+v.t,theta=180-v.a-beta,answer=90-v.t/2,prompt=`<div class="p28exp-question"><p>두 삼각형 ㄱㄴㄷ과 ㄹㅁㄷ은 서로 합동이고, 대응점은 ㄱ과 ㄹ, ㄴ과 ㅁ, ㄷ과 ㄷ입니다. ㄱㄴ=ㄱㄷ이고 ㄹㅁ=ㄹㄷ입니다. 선분 ㄱㄷ과 ㄹㅁ이 점 ㅂ에서 만날 때, ∠ㄱㄴㄷ=${v.a}°, ∠ㅁㅂㄷ=${beta}°이면 ∠ㄷㄱㄹ의 크기를 구하세요.</p>${diagram(v)}<div class="p28exp-workspace">풀이</div></div>`,solution=`<div class="p28exp-solution" data-source-answer="${sourceItemId}"><ol><li>ㄱㄴ=ㄱㄷ이므로 밑각 ∠ㄴㄷㄱ도 ${v.a}°입니다. 점 ㅂ을 지나 ㄴㄷ에 평행한 선을 오른쪽으로 그으면, 그 선과 ㅂㄷ이 이루는 각은 ${v.a}°입니다.</li><li>직선 ㄹㅁ 위에서 ∠ㅁㅂㄷ=${beta}°이므로, 그 평행선과 ㅂㄹ이 이루는 각은 180°−${v.a}°−${beta}°=${theta}°입니다. 따라서 ㄴㄱ의 방향과 ㅁㄹ의 방향이 이루는 각은 ${v.a}°−${theta}°=${v.t}°입니다.</li><li>합동인 두 삼각형의 대응점 ㄱ→ㄹ, ㄴ→ㅁ, ㄷ→ㄷ은 ㄷ을 중심으로 ${v.t}° 돌아간 관계입니다. 따라서 ∠ㄱㄷㄹ=${v.t}°이고 ㄷㄱ=ㄷㄹ이므로 △ㄱㄷㄹ의 밑각 ∠ㄷㄱㄹ=(180°−${v.t}°)÷2=<b>${answer}°</b>입니다.</li></ol></div>`;return{prompt:`<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${i}">${prompt}</div>`,answer:`${answer}°`,solution,sourceItemId,generator:generatorKey,generationMode:"fixed-verified-pool",verifiedPoolIndex:i,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${sourceItemId}:v${i}`,difficultyOffset,difficultyLevel:difficultyOffset+2,difficultyRank:difficultyOffset+2,variantProvenance:"synthetic-explicit-congruence",sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:locked?"locked":"verified-reconstruction",answerVisual:diagram(v,true),publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:"independent-coordinates-and-angle-chase",reviewLocked:locked}}
function install(root){const api=root?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__p28expSyntheticInstalled)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),match=t=>t&&(t.id===sourceItemId||t.sourceItemId===sourceItemId||t.generatorKey===generatorKey);api.generatorKey=t=>match(t)?(t.id===sourceItemId||t.id==="5-2-u3-t3-2")&&t.sourceItemId===sourceItemId&&t.generatorKey===generatorKey&&t.sourceVerified===true&&t.reviewLocked===false?generatorKey:"":pk(t);api.generate=(t,r,d,s,v=0)=>match(t)?api.generatorKey(t)?makeQuestion(v,d??0,t.reviewLocked):null:pg(t,r,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(generatorKey))api.names.push(generatorKey);Object.defineProperty(api,"__p28expSyntheticInstalled",{value:true});return true}
return Object.freeze({sourceItemId,generatorKey,variants,points,diagram,makeQuestion,install})});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_P28_E34_SYNTHETIC=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
"use strict";
const sourceItemId="5-2-u3-e3-example-4-synthetic",generatorKey="source52RectangleDoubleFoldPage28Example34Synthetic",angles=[18,22,26];
function reflect(p,a,b){const vx=b.x-a.x,vy=b.y-a.y,t=((p.x-a.x)*vx+(p.y-a.y)*vy)/(vx*vx+vy*vy);return{x:2*(a.x+t*vx)-p.x,y:2*(a.y+t*vy)-p.y}}
function cross(a,b){return a.x*b.y-a.y*b.x}function sub(a,b){return{x:a.x-b.x,y:a.y-b.y}}
function intersect(a,b,c,d){const u=sub(b,a),v=sub(d,c),t=cross(sub(c,a),v)/cross(u,v);return{x:a.x+t*u.x,y:a.y+t*u.y}}
function points(deg){const w=280,h=w*Math.tan(deg*Math.PI/180),G={x:0,y:h},N={x:0,y:0},D={x:w,y:0},R={x:w,y:h},M=reflect(R,G,D),B=reflect(M,N,D),S=intersect(G,M,N,D),O=intersect(G,D,S,B);return{G,N,D,R,M,B,S,O}}
// 2026-11-30 원본 p.28 예제 3-4처럼 두 번째 접기 뒤 옛 자리(ㅅㅁ·ㅁㄷ·ㅇㄷ)는 점선, 목표각은 "?" 대신 회색 음영 부채꼴.
function diagram(deg,answer=false){const p=points(deg), screen=q=>({x:45+q.x,y:260-q.y}),pnt=k=>{const q=screen(p[k]);return `${q.x.toFixed(2)},${q.y.toFixed(2)}`},line=(a,b,cls='edge')=>`<line class="${cls}" data-segment="${a}${b}" x1="${screen(p[a]).x.toFixed(2)}" y1="${screen(p[a]).y.toFixed(2)}" x2="${screen(p[b]).x.toFixed(2)}" y2="${screen(p[b]).y.toFixed(2)}"/>`,label=(a,n,dx,dy)=>`<text x="${(screen(p[a]).x+dx).toFixed(2)}" y="${(screen(p[a]).y+dy).toFixed(2)}">${n}</text>`,v=screen(p.O),r=22,a=-deg*Math.PI/180,b=2*deg*Math.PI/180, start={x:v.x+r*Math.cos(-b),y:v.y+r*Math.sin(-b)},end={x:v.x+r*Math.cos(-a),y:v.y+r*Math.sin(-a)};return `<svg class="p28e34-diagram" viewBox="0 60 380 330" role="img" aria-label="직사각형의 ㄹ을 대각선 ㄱㄷ으로 접어 ㅁ으로, 이어 아래 변을 따라 접어 ㅂ으로 옮긴 그림${answer?', 목표각 '+(3*deg)+'도':''}." xmlns="http://www.w3.org/2000/svg">${line('G','N')}${line('N','D')}${line('G','R','old')}${line('R','D','old')}${line('G','O','fold')}${line('O','D','old')}${line('G','S','fold')}${line('S','M','old')}${line('M','D','old')}${line('S','B','fold')}${line('B','D','fold')}${answer?'':`<path d="M${v.x} ${v.y} L${start.x} ${start.y} A${r} ${r} 0 0 1 ${end.x} ${end.y} Z" style="fill:#c8c8c8;stroke:none"/>`}<path class="angle" d="M${start.x} ${start.y} A${r} ${r} 0 0 1 ${end.x} ${end.y}"/>${answer?`<text class="target" x="${v.x+27}" y="${v.y-7}">${3*deg}°</text>`:''}<path class="angle" d="M${screen(p.G).x+32} ${screen(p.G).y} A32 32 0 0 1 ${screen(p.G).x+32*Math.cos(deg*Math.PI/180)} ${screen(p.G).y+32*Math.sin(deg*Math.PI/180)}"/><text class="given" x="${screen(p.G).x+39}" y="${screen(p.G).y+11}">${deg}°</text>${label('G','ㄱ',-18,-7)}${label('N','ㄴ',-18,18)}${label('D','ㄷ',7,17)}${label('R','ㄹ',7,-7)}${label('M','ㅁ',-5,20)}${label('B','ㅂ',7,1)}${label('S','ㅅ',-18,18)}${label('O','ㅇ',-22,-5)}</svg>`}
function makeQuestion(variant=0,difficultyOffset=0,locked=false){const i=((variant%3)+3)%3,deg=angles[i],answer=3*deg,prompt=`<div class="p28e34-question"><p>직사각형 ㄱㄴㄷㄹ에서 ∠ㄹㄱㄷ=${deg}°입니다. 선분 ㄱㄷ을 접는 선으로 하여 ㄹ을 ㅁ으로 옮긴 다음, 선분 ㄴㄷ을 접는 선으로 하여 ㅁ을 ㅂ으로 옮겼습니다. ㄱㅁ과 ㄴㄷ이 만나는 점을 ㅅ, ㄱㄷ과 ㅅㅂ이 만나는 점을 ㅇ이라 할 때 ∠ㅂㅇㄷ의 크기를 구하세요.</p>${diagram(deg)}<div class="p28e34-workspace">풀이</div></div>`,solution=`<div class="p28e34-solution" data-source-answer="${sourceItemId}"><ol><li>첫 번째 접기에서 ㄱㄹ은 ㄱㅁ으로 옮겨지고 ㄱㄷ은 접는 선입니다. 따라서 ∠ㄹㄱㄷ=∠ㄷㄱㅁ=${deg}°이고, ㄱㄹ과 ㄱㅁ이 이루는 각은 ${2*deg}°입니다.</li><li>ㄱㄹ∥ㄴㄷ이므로 ㄱㅁ과 ㄴㄷ이 이루는 각은 ${2*deg}°입니다. 두 번째 접기에서 ㄴㄷ은 접는 선이고 ㅁ은 ㅂ으로 옮겨지므로 ㅅㅂ과 ㄴㄷ이 이루는 각도 ${2*deg}°입니다.</li><li>ㄱㄷ은 가로선과 ${deg}°, ㅅㅂ은 반대쪽으로 가로선과 ${2*deg}°를 이룹니다. 따라서 ∠ㅂㅇㄷ=${deg}°+${2*deg}°=<b>${answer}°</b>입니다.</li></ol></div>`;return{prompt:`<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${i}">${prompt}</div>`,answer:`${answer}°`,solution,sourceItemId,generator:generatorKey,generationMode:"fixed-verified-pool",verifiedPoolIndex:i,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${sourceItemId}:v${i}`,difficultyOffset,difficultyLevel:difficultyOffset+2,difficultyRank:difficultyOffset+2,variantProvenance:"synthetic-explicit-fold-creases",sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:locked?"locked":"verified-reconstruction",answerVisual:diagram(deg,true),publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:"independent-reflection-and-angle-sum",reviewLocked:locked}}
function install(root){const api=root?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__p28e34SyntheticInstalled)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),match=t=>t&&(t.id===sourceItemId||t.sourceItemId===sourceItemId||t.generatorKey===generatorKey);api.generatorKey=t=>match(t)?t.id===sourceItemId&&t.sourceItemId===sourceItemId&&t.generatorKey===generatorKey&&t.sourceVerified===true&&t.reviewLocked===false?generatorKey:"":pk(t);api.generate=(t,r,d,s,v=0)=>match(t)?api.generatorKey(t)?makeQuestion(v,d??0,t.reviewLocked):null:pg(t,r,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(generatorKey))api.names.push(generatorKey);Object.defineProperty(api,"__p28e34SyntheticInstalled",{value:true});return true}
return Object.freeze({sourceItemId,generatorKey,angles,points,diagram,makeQuestion,install})});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_P28_E33_SYNTHETIC=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
"use strict";
const sourceItemId="5-2-u3-e3-example-3-synthetic",generatorKey="source52RightTriangleRotationPage28Example33Synthetic";
const points=Object.freeze({G:{x:200,y:127.512887},N:{x:60,y:370},D:{x:200,y:370},R:{x:130,y:248.7564435},M:{x:410,y:248.7564435}});
const targets=[{name:"ㄷㅁㄹ",answer:30},{name:"ㄱㄷㅁ",answer:60},{name:"ㄴㄷㄹ",answer:60}];
// 2026-11-30 원본 p.28 예제 3-3처럼 돌린 삼각형도 실선, 문제 그림에는 목표각 호·"?"를 두지 않는다(풀이 그림에만 표시).
function diagram(index,solution=false){const p=points,line=(a,b,cls)=>`<line class="${cls}" data-segment="${a}${b}" x1="${p[a].x}" y1="${p[a].y}" x2="${p[b].x}" y2="${p[b].y}"/>`,label=(key,name,dx,dy)=>`<text x="${p[key].x+dx}" y="${p[key].y+dy}">${name}</text>`,angleNames=[["M","D","R"],["D","G","M"],["D","N","R"]], [v,a,b]=angleNames[index],first=Math.atan2(p[a].y-p[v].y,p[a].x-p[v].x),last=Math.atan2(p[b].y-p[v].y,p[b].x-p[v].x),delta=((last-first+3*Math.PI)%(2*Math.PI))-Math.PI,start={x:p[v].x+24*Math.cos(first),y:p[v].y+24*Math.sin(first)},end={x:p[v].x+24*Math.cos(first+delta),y:p[v].y+24*Math.sin(first+delta)},middle=first+delta/2,tx=p[v].x+43*Math.cos(middle),ty=p[v].y+43*Math.sin(middle);return `<svg class="p28e33-diagram" viewBox="0 65 470 355" role="img" aria-label="직각삼각형 ㄱㄴㄷ을 ㄷ을 중심으로 돌려 ㄱ은 ㅁ으로, ㄴ은 빗변 ㄱㄴ 위의 ㄹ로 옮긴 그림. ㄴㄷ과 ㄹㅁ은 평행합니다${solution?`, 목표각 ${targets[index].answer}도`:""}." xmlns="http://www.w3.org/2000/svg"><g class="p28e33-original">${line("G","N","p28e33-line")}${line("N","D","p28e33-line")}${line("D","G","p28e33-line")}</g><g class="p28e33-rotated">${[["R","M"],["M","D"],["D","R"]].map(([a,b])=>line(a,b,"p28e33-line").replace("/>",' style="stroke-dasharray:none"/>')).join("")}</g><path class="p28e33-mark" d="M184 370 L184 354 L200 354"/>${solution?`<path class="p28e33-angle" d="M${start.x} ${start.y} A24 24 0 0 ${delta>=0?1:0} ${end.x} ${end.y}"/><text class="p28e33-answer" x="${tx-8}" y="${ty+5}">${targets[index].answer}°</text>`:""}${label("G","ㄱ",-12,-10)}${label("N","ㄴ",-20,20)}${label("D","ㄷ",8,20)}${label("R","ㄹ",-22,-5)}${label("M","ㅁ",8,5)}</svg>`}
function makeQuestion(variant=0,difficultyOffset=0,locked=false){const i=((variant%3)+3)%3,t=targets[i],prompt=`<div class="p28e33-question"><p>∠ㄱㄷㄴ=90°인 직각삼각형 ㄱㄴㄷ을 꼭짓점 ㄷ을 중심으로 돌려 ㄴ은 빗변 ㄱㄴ 위의 점 ㄹ로, ㄱ은 점 ㅁ으로 옮겼습니다. ㄴㄷ과 ㄹㅁ이 평행할 때 ∠${t.name}의 크기를 구하세요.</p>${diagram(i)}<div class="p28e33-workspace">풀이</div></div>`,solution=`<div class="p28e33-solution" data-source-answer="${sourceItemId}"><ol><li>점 ㄴ이 ㄷ을 중심으로 돌아 ㄹ이 되었으므로 ㄷㄴ=ㄷㄹ입니다. 따라서 △ㄴㄷㄹ에서 ∠ㄷㄴㄹ과 ∠ㄴㄹㄷ은 같습니다. 이 각을 x°라 합시다.</li><li>회전으로 ∠ㄷㄴㄱ은 ∠ㄷㄹㅁ으로 옮겨지므로 ∠ㄷㄹㅁ도 x°입니다. 그림에서 ∠ㄴㄹㅁ은 두 각의 합인 2x°입니다.</li><li>ㄴㄷ∥ㄹㅁ이고 ㄴ, ㄹ, ㄱ이 한 직선 위에 있으므로 ∠ㄴㄹㅁ과 ∠ㄷㄴㄹ의 합은 180°입니다. 따라서 2x+x=180, x=60입니다.</li><li>△ㄱㄴㄷ의 직각을 이용하면 ∠ㄴㄱㄷ=30°입니다. 회전으로 ∠ㄷㅁㄹ=30°이고, ∠ㄴㄷㄹ=60°, 회전각 ∠ㄱㄷㅁ=60°입니다. 따라서 ∠${t.name}=<b>${t.answer}°</b>입니다.</li></ol></div>`;return {prompt:`<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${i}">${prompt}</div>`,answer:`${t.answer}°`,solution,sourceItemId,generator:generatorKey,generationMode:"fixed-verified-pool",verifiedPoolIndex:i,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${sourceItemId}:v${i}`,difficultyOffset,difficultyLevel:difficultyOffset+2,difficultyRank:difficultyOffset+2,variantProvenance:"synthetic-explicit-collinearity",sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:locked?"locked":"verified-reconstruction",answerVisual:diagram(i,true),publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:"independent-collinearity-and-congruence",reviewLocked:locked};}
function install(root){const api=root?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__p28e33SyntheticInstalled)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),match=t=>t&&(t.id===sourceItemId||t.sourceItemId===sourceItemId||t.generatorKey===generatorKey);api.generatorKey=t=>match(t)?t.id===sourceItemId&&t.sourceItemId===sourceItemId&&t.generatorKey===generatorKey&&t.sourceVerified===true&&t.reviewLocked===false?generatorKey:"":pk(t);api.generate=(t,r,d,s,v=0)=>match(t)?api.generatorKey(t)?makeQuestion(v,d??0,t.reviewLocked):null:pg(t,r,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(generatorKey))api.names.push(generatorKey);Object.defineProperty(api,"__p28e33SyntheticInstalled",{value:true});return true}
return Object.freeze({sourceItemId,generatorKey,points,targets,diagram,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CONGRUENCE_PAGE28_EXAMPLE32 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u3-e3-example-2";
  const generatorKey = "source52SquareOverlapSegmentSyntheticPage28Example32";
  const pools = Object.freeze([8, 10, 14]);
  const round = value => Number(value.toFixed(6));

  function model(side) {
    const A = { x: 0, y: 0 }, B = { x: side, y: 0 }, C = { x: side, y: side }, D = { x: 0, y: side };
    const T = { x: side / 2, y: side - side * Math.sin(Math.PI / 3) };
    const E = { x: T.x + side * Math.cos(Math.PI / 6), y: T.y + side * Math.sin(Math.PI / 6) };
    const F = { x: D.x + E.x - T.x, y: D.y + E.y - T.y };
    const distance = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
    const vector = (p, q) => ({ x: q.x - p.x, y: q.y - p.y });
    const angle = (u, v) => Math.acos(Math.max(-1, Math.min(1, (u.x * v.x + u.y * v.y) / (Math.hypot(u.x, u.y) * Math.hypot(v.x, v.y))))) * 180 / Math.PI;
    const innerAngle = angle(vector(D, T), vector(D, C));
    const markedSideAngle = angle(vector(T, E), { x: 0, y: 1 });
    return Object.freeze({
      side,
      points: Object.freeze(Object.fromEntries(Object.entries({ A, B, C, D, T, E, F }).map(([key, p]) => [key, Object.freeze({ x: round(p.x), y: round(p.y) })]))),
      uprightSide: round(distance(D, C)), tiltedSide: round(distance(D, T)),
      targetLength: round(distance(T, C)), includedAngle: round(innerAngle), markedAngle: round(markedSideAngle),
      answer: `${side}cm`
    });
  }

  function diagram(shape, solution = false) {
    const width = 560, height = 440, scale = 216 / shape.side;
    const left = 110, top = 50;
    const project = p => ({ x: round(left + p.x * scale), y: round(top + p.y * scale) });
    const p = Object.fromEntries(Object.entries(shape.points).map(([key, point]) => [key, project(point)]));
    const line = (a, b, cls = "") => "<line" + (cls ? " class=\"" + cls + "\"" : "") + " x1=\"" + p[a].x + "\" y1=\"" + p[a].y + "\" x2=\"" + p[b].x + "\" y2=\"" + p[b].y + "\"/>";
    const text = (x, y, value, cls = "") => "<text" + (cls ? " class=\"" + cls + "\"" : "") + " x=\"" + round(x) + "\" y=\"" + round(y) + "\">" + value + "</text>";
    const squareA = [p.A, p.B, p.C, p.D].map(point => point.x + "," + point.y).join(" ");
    const squareB = [p.D, p.T, p.E, p.F].map(point => point.x + "," + point.y).join(" ");
    const crossX = p.B.x;
    const crossY = p.T.y + (crossX - p.T.x) * (p.E.y - p.T.y) / (p.E.x - p.T.x);
    // 2026-11-30 원본 p.28 예제 3-2처럼 위·왼쪽 변 길이는 바깥으로 부푼 점선 호로, 위 글자는 호를 끊고 얹고 왼쪽 글자는 호 바로 바깥에 둔다.
    const bulge = 26, arcStyle = " style=\"fill:none;stroke:#222;stroke-width:1.2;stroke-dasharray:5 4\"";
    const dimensionTop = "<path class=\"source52-p28e32-dimension\" d=\"M" + p.A.x + " " + p.A.y + " Q" + round((p.A.x + p.B.x) / 2) + " " + (p.A.y - 2 * bulge) + " " + p.B.x + " " + p.B.y + "\"" + arcStyle + "/><rect x=\"" + round((p.A.x + p.B.x) / 2 - 32) + "\" y=\"" + (p.A.y - bulge - 13) + "\" width=\"64\" height=\"26\" style=\"fill:#fff;stroke:none\"/>";
    const dimensionLeft = "<path class=\"source52-p28e32-dimension\" d=\"M" + p.A.x + " " + p.A.y + " Q" + (p.A.x - 2 * bulge) + " " + round((p.A.y + p.D.y) / 2) + " " + p.D.x + " " + p.D.y + "\"" + arcStyle + "/>";
    const angleMark = "<path class=\"source52-p28e32-angle\" d=\"M" + round(crossX + 9 * Math.sqrt(3)) + " " + round(crossY + 9) + " A18 18 0 0 1 " + round(crossX) + " " + round(crossY + 18) + "\"/>";
    const answer = solution
      ? "<polygon class=\"source52-p28e32-answer-area\" points=\"" + p.D.x + "," + p.D.y + " " + p.T.x + "," + p.T.y + " " + p.C.x + "," + p.C.y + "\"/>"
        + text((p.D.x + p.T.x + p.C.x) / 3, (p.D.y + p.T.y + p.C.y) / 3 + 5, shape.answer, "source52-p28e32-answer-label")
        + text((p.D.x + p.T.x) / 2 - 18, (p.D.y + p.T.y) / 2, shape.answer, "source52-p28e32-known-label")
        + text((p.D.x + p.C.x) / 2, p.D.y + 24, shape.answer, "source52-p28e32-known-label")
      : "";
    return "<svg class=\"source52-p28e32-diagram\" viewBox=\"0 0 " + width + " " + height + "\" role=\"img\" aria-label=\"변 " + shape.side + "cm인 두 정사각형이 겹친 그림, 변 사이의 각 60도, 선분 ㄱㄴ" + (solution ? ", 답 " + shape.answer + " 표시" : "") + "\" xmlns=\"http://www.w3.org/2000/svg\">"
      + answer + "<polygon class=\"source52-p28e32-tilted\" points=\"" + squareB + "\"/><polygon class=\"source52-p28e32-upright\" points=\"" + squareA + "\"/>"
      + line("D", "T") + line("T", "C", solution ? "source52-p28e32-target" : "")
      + dimensionTop + dimensionLeft + angleMark
      + text((p.A.x + p.B.x) / 2, p.A.y - bulge + 7, shape.answer, "source52-p28e32-measure").replace("<text ", "<text style=\"text-anchor:middle;font-weight:400\" ")
      + text(p.A.x - bulge - 4, (p.A.y + p.D.y) / 2 + 7, shape.answer, "source52-p28e32-measure").replace("<text ", "<text style=\"text-anchor:end;font-weight:400\" ")
      + text(crossX + 21, crossY + 36, "60°", "source52-p28e32-angle-label")
      + text(p.D.x - 20, p.D.y + 20, "ㄷ", "source52-p28e32-point-label") + text(p.T.x - 17, p.T.y - 8, "ㄱ", "source52-p28e32-point-label") + text(p.C.x + 8, p.C.y + 17, "ㄴ", "source52-p28e32-point-label") + "</svg>";
  }

  function makeQuestion(_variant = 0, difficultyOffset = 0, reviewLocked = false) {
    if (!Number.isSafeInteger(_variant) || _variant < 0) throw Error("변형 오류");
    const index = _variant % pools.length, shape = model(pools[index]), side = shape.side;
    const prompt = "<div class=\"source52-p28e32-question\"><p>한 변의 길이가 " + side + "cm인 두 정사각형을 그림과 같이 겹쳤을 때, 선분 ㄱㄴ의 길이는 몇 cm인가?</p>"
      + diagram(shape) + "<p class=\"source52-p28e32-workspace\">풀이:</p></div>";
    const solution = "<div class=\"source52-p28e32-solution\" data-source-answer=\"" + sourceItemId + "\"><p><b>정답: " + side + "cm</b></p><ol>"
      + "<li>겹친 그림에서 밑변 ㄷㄴ은 정사각형의 한 변이므로 " + side + "cm입니다. 왼쪽 변 ㄷㄱ도 기울어진 정사각형의 한 변이므로 " + side + "cm입니다.</li>"
      + "<li>기울어진 정사각형에서 ㄷㄱ과 60°가 표시된 변은 서로 수직입니다. 바깥 정사각형의 밑변 ㄷㄴ과 세로변도 수직이므로, 두 수직 관계로 만든 예각이 같아 ∠ㄱㄷㄴ은 60°입니다.</li>"
      + "<li>두 변의 길이가 " + side + "cm이고 그 끼인각이 60°인 삼각형은 정삼각형입니다. 따라서 선분 ㄱㄴ의 길이도 <b>" + side + "cm</b>입니다.</li></ol></div>";
    return Object.freeze({
      prompt: "<div data-source-item=\"" + sourceItemId + "\" data-source-item-id=\"" + sourceItemId + "\" data-pool-index=\"" + index + "\">" + prompt + "</div>",
      answer: shape.answer, solution, sourceItemId, generator: generatorKey,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: index,
      verifiedVariantCount: 3, verifiedVariantTarget: 3,
      verifiedVariantId: sourceItemId + ":v" + index, difficultyOffset: 0,
      difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      variantProvenance: "synthetic-source-structure", sourceValuesExcluded: true, sourceStructurePreserved: true, answerVisualRequired: true,
      answerVisualStatus: reviewLocked ? "locked" : "verified-reconstruction",
      answerVisual: diagram(shape, true), publisherKeyVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-equilateral-triangle-proof",
      answerModel: shape, reviewLocked
    });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P28E32Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) ? makeQuestion(variant, difficulty ?? 0, type.reviewLocked !== false) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P28E32Installed", { value: true });
    return true;
  }

  return Object.freeze({ sourceItemId, generatorKey, pools, model, diagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CONGRUENCE_PAGE28_EXAMPLE31 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u3-e3-example-1";
  const generatorKey = "source52SquareOverlapSyntheticPage28Example31";
  const pools = Object.freeze([8, 10, 14]);
  const illustratedRotationDegrees = 12;
  const round = value => Number(value.toFixed(5));
  const fmt = value => Number.isInteger(value) ? String(value) : String(Number(value.toFixed(2)));

  function model(rotationDegrees = illustratedRotationDegrees, side = 8) {
    const O = { x: side / 2, y: side / 2 };
    // Screen coordinates: the two vectors are perpendicular. This angle only
    // positions the illustration; it is not a condition in the source item.
    const illustrativeRotation = rotationDegrees * Math.PI / 180;
    const u = { x: -Math.cos(illustrativeRotation), y: Math.sin(illustrativeRotation) };
    const v = { x: Math.sin(illustrativeRotation), y: Math.cos(illustrativeRotation) };
    const add = (a, b, scale = 1) => ({ x: a.x + b.x * scale, y: a.y + b.y * scale });
    const cross = (a, b) => a.x * b.y - a.y * b.x;
    const dot = (a, b) => a.x * b.x + a.y * b.y;
    const square = [
      { x: 0, y: 0 }, { x: side, y: 0 },
      { x: side, y: side }, { x: 0, y: side }
    ];
    const insideWedge = point => {
      const relative = { x: point.x - O.x, y: point.y - O.y };
      return cross(u, relative) <= 1e-9 && cross(relative, v) <= 1e-9;
    };
    const clip = (polygon, signedDistance) => {
      const output = [];
      for (let i = 0; i < polygon.length; i += 1) {
        const current = polygon[i], previous = polygon[(i + polygon.length - 1) % polygon.length];
        const dCurrent = signedDistance(current), dPrevious = signedDistance(previous);
        const currentInside = dCurrent <= 1e-9, previousInside = dPrevious <= 1e-9;
        if (currentInside !== previousInside) {
          const t = dPrevious / (dPrevious - dCurrent);
          output.push({ x: round(previous.x + (current.x - previous.x) * t), y: round(previous.y + (current.y - previous.y) * t) });
        }
        if (currentInside) output.push(current);
      }
      return output;
    };
    const overlap = clip(clip(square, point => cross(u, { x: point.x - O.x, y: point.y - O.y })), point => cross({ x: point.x - O.x, y: point.y - O.y }, v));
    const tilted = [O, add(O, u, side), add(add(O, u, side), v, side), add(O, v, side)];
    const area = polygon => Math.abs(polygon.reduce((sum, point, index) => {
      const next = polygon[(index + 1) % polygon.length];
      return sum + point.x * next.y - next.x * point.y;
    }, 0)) / 2;
    return Object.freeze({
      side, area: round(area(overlap)), center: Object.freeze(O),
      square: Object.freeze(square.map(Object.freeze)), tilted: Object.freeze(tilted.map(point => Object.freeze({ x: round(point.x), y: round(point.y) }))),
      overlap: Object.freeze(overlap.map(point => Object.freeze({ x: round(point.x), y: round(point.y) }))),
      sideDot: round(dot(u, v)), radialBound: side / 2 * Math.SQRT2,
      answer: `${side * side / 4}cm²`
    });
  }

  function diagram(shape, solution = false) {
    const bounds = [...shape.square, ...shape.tilted, { x: shape.side * 1.15, y: 0 }, { x: shape.side * 1.15, y: shape.side }];
    const minX = Math.min(...bounds.map(point => point.x)), maxX = Math.max(...bounds.map(point => point.x));
    const minY = Math.min(...bounds.map(point => point.y)), maxY = Math.max(...bounds.map(point => point.y));
    const margin = 36;
    const scale = Math.min((500 - margin * 2) / (maxX - minX), (430 - margin * 2) / (maxY - minY));
    const left = margin - minX * scale, top = margin - minY * scale;
    const project = point => ({ x: round(left + point.x * scale), y: round(top + point.y * scale) });
    const points = poly => poly.map(point => {
      const p = project(point);
      return `${p.x},${p.y}`;
    }).join(" ");
    const line = (a, b, cls = "") => {
      const p = project(a), q = project(b);
      return `<line${cls ? ` class="${cls}"` : ""} x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}"/>`;
    };
    const [q0, q1, q2, q3] = shape.square, O = shape.center;
    const [t0, t1, t2, t3] = shape.tilted;
    const dimX = project({ x: shape.side * 1.12, y: 0 }).x;
    const topY = project(q0).y, bottomY = project(q3).y;
    const center = project(O);
    // 2026-11-30 원본 p.28 예제 3-1처럼 오른쪽 변 길이는 바깥으로 부푼 점선 호와 그 옆 글자로 나타낸다.
    const arcX = project(q1).x, arcBulge = round((bottomY - topY) * 0.13);
    const answerFill = solution ? `<polygon class="source52-p28e31-overlap" points="${points(shape.overlap)}"/>` : "";
    const overlapCenter = shape.overlap.reduce((sum, point) => ({ x: sum.x + point.x / shape.overlap.length, y: sum.y + point.y / shape.overlap.length }), { x: 0, y: 0 });
    const overlapLabel = project(overlapCenter);
    const areaLabel = solution ? `<text class="source52-p28e31-area-label" x="${overlapLabel.x}" y="${round(overlapLabel.y + 5)}">겹친 부분</text>` : "";
    return `<svg class="source52-p28e31-diagram" viewBox="0 0 500 430" role="img" aria-label="변이 ${shape.side}cm인 정사각형과 중심에 꼭짓점이 놓인 합동 정사각형${solution ? ", 겹친 부분을 표시" : ""}" xmlns="http://www.w3.org/2000/svg">
      ${answerFill}
      <polygon class="source52-p28e31-tilted" points="${points([t0, t1, t2, t3])}"/>
      <rect class="source52-p28e31-upright" x="${project(q0).x}" y="${project(q0).y}" width="${shape.side * scale}" height="${shape.side * scale}"/>
      ${line(q0, q2, "source52-p28e31-diagonal")}${line(q1, q3, "source52-p28e31-diagonal")}
      <path class="source52-p28e31-dimension" d="M${arcX} ${topY} Q${round(arcX + 2 * arcBulge)} ${round((topY + bottomY) / 2)} ${arcX} ${bottomY}" style="fill:none;stroke:#222;stroke-width:1.2;stroke-dasharray:5 4"/>
      <text class="source52-p28e31-measure" x="${round(arcX + arcBulge + 6)}" y="${round((topY + bottomY) / 2 + 8)}">${shape.side}cm</text>
      ${areaLabel}
    </svg>`;
  }

  function makeQuestion(_variant = 0, _difficulty = 0, reviewLocked = false) {
    if (!Number.isSafeInteger(_variant) || _variant < 0) throw Error("변형 오류");
    const index = _variant % pools.length, side = pools[index], shape = model(illustratedRotationDegrees, side), answer = side * side / 4;
    const prompt = `<div class="source52-p28e31-question"><p>그림과 같이 합동인 두 정사각형이 겹쳐져 있다. 한 정사각형의 꼭짓점은 다른 정사각형의 중심에 있다. 두 도형이 겹쳐진 부분의 넓이는 몇 cm²인가?</p>${diagram(shape)}<p class="source52-p28e31-workspace">풀이:</p></div>`;
    const solution = `<div class="source52-p28e31-solution" data-source-answer="${sourceItemId}"><p><b>정답: ${answer}cm²</b></p><ol><li>변이 ${side}cm인 정사각형의 넓이는 ${side}×${side}=${side * side}cm²입니다.</li><li>다른 정사각형의 한 꼭짓점이 이 정사각형의 중심에 있습니다. 그 꼭짓점에서 나온 두 변은 서로 직각이므로, 중심에서 정사각형을 90°씩 네 부분으로 나눕니다.</li><li>네 부분은 정사각형을 90° 돌리면 서로 겹치므로 넓이가 같습니다.</li><li>중심에서 정사각형 안의 어느 점까지도 거리는 ${side}cm보다 짧습니다. 가로와 세로로 꺾어 가면 각각 최대 ${side / 2}cm여서 합이 최대 ${side}cm이고, 둘 다 움직일 때 곧장 가는 길은 꺾어 가는 길보다 짧기 때문입니다. 한 방향으로만 움직일 때는 최대 ${side / 2}cm입니다.</li><li>따라서 이 네 부분 중 기울어진 정사각형의 두 변 사이에 있는 부분은 전부 겹칩니다. 그 부분의 한 점에서 두 변에 평행한 선을 그으면, 각 변을 따라 잰 길이는 중심에서 그 점까지의 거리보다 길지 않아 모두 ${side}cm보다 짧기 때문입니다.</li><li>겹친 넓이는 ${side * side}÷4=<b>${answer}cm²</b>입니다.</li></ol></div>`;
    return Object.freeze({
      prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${index}">${prompt}</div>`,
      answer: shape.answer, solution, sourceItemId, generator: generatorKey,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: index,
      verifiedVariantCount: 3, verifiedVariantTarget: 3,
      verifiedVariantId: `${sourceItemId}:v${index}`, difficultyOffset: 0,
      difficultyLevel: _difficulty + 1, difficultyRank: _difficulty + 1, variantProvenance: "synthetic-source-structure", sourceValuesExcluded: true, sourceStructurePreserved: true,
      answerVisualRequired: true,
      answerVisualStatus: reviewLocked ? "locked" : "verified-reconstruction",
      answerVisual: diagram(shape, true), publisherKeyVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-square-quarter-area-proof",
      answerModel: shape, reviewLocked
    });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P28E31Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? (type.id === sourceItemId || type.id === "5-2-u3-t3-3") && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) ? makeQuestion(variant, difficulty ?? 0, type.reviewLocked !== false) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P28E31Installed", { value: true });
    return true;
  }

  return Object.freeze({ sourceItemId, generatorKey, pools, model, diagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CONGRUENCE_PAGE29_M2_CORRECTED = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u3-e3-mission-2";
  const generatorKey = "source52UnequalSquareOverlapSyntheticPage29Mission2";
  const pools = Object.freeze([{side:8, largeSide:12, offset:5}, {side:12, largeSide:18, offset:7}, {side:16, largeSide:22, offset:9}].map(Object.freeze));

  const round = value => Number(value.toFixed(5));
  const fmt = value => Number.isInteger(value) ? String(value) : String(Number(value.toFixed(2)));

  function model(pool) {
    const {side, largeSide, offset} = pool;
    if (!(side > 0 && largeSide > side && offset > side/2 && offset < side)) throw Error("도형 조건 오류");
    const rotationDegrees = Math.atan((offset - side/2)/(side/2))*180/Math.PI;
    const O = { x: side / 2, y: side / 2 };
    // Screen coordinates: the two vectors are perpendicular. This angle only
    // positions the illustration; it is not a condition in the source item.
    const illustrativeRotation = rotationDegrees * Math.PI / 180;
    const u = { x: -Math.cos(illustrativeRotation), y: Math.sin(illustrativeRotation) };
    const v = { x: Math.sin(illustrativeRotation), y: Math.cos(illustrativeRotation) };
    const add = (a, b, scale = 1) => ({ x: a.x + b.x * scale, y: a.y + b.y * scale });
    const cross = (a, b) => a.x * b.y - a.y * b.x;
    const dot = (a, b) => a.x * b.x + a.y * b.y;
    const square = [
      { x: 0, y: 0 }, { x: side, y: 0 },
      { x: side, y: side }, { x: 0, y: side }
    ];
    const insideWedge = point => {
      const relative = { x: point.x - O.x, y: point.y - O.y };
      return cross(u, relative) <= 1e-9 && cross(relative, v) <= 1e-9;
    };
    const clip = (polygon, signedDistance) => {
      const output = [];
      for (let i = 0; i < polygon.length; i += 1) {
        const current = polygon[i], previous = polygon[(i + polygon.length - 1) % polygon.length];
        const dCurrent = signedDistance(current), dPrevious = signedDistance(previous);
        const currentInside = dCurrent <= 1e-9, previousInside = dPrevious <= 1e-9;
        if (currentInside !== previousInside) {
          const t = dPrevious / (dPrevious - dCurrent);
          output.push({ x: round(previous.x + (current.x - previous.x) * t), y: round(previous.y + (current.y - previous.y) * t) });
        }
        if (currentInside) output.push(current);
      }
      return output;
    };
    const overlap = clip(clip(square, point => cross(u, { x: point.x - O.x, y: point.y - O.y })), point => cross({ x: point.x - O.x, y: point.y - O.y }, v));
    const tilted = [O, add(O, u, largeSide), add(add(O, u, largeSide), v, largeSide), add(O, v, largeSide)];
    const area = polygon => Math.abs(polygon.reduce((sum, point, index) => {
      const next = polygon[(index + 1) % polygon.length];
      return sum + point.x * next.y - next.x * point.y;
    }, 0)) / 2;
    return Object.freeze({
      side, largeSide, offset, area: round(area(overlap)), center: Object.freeze(O),
      square: Object.freeze(square.map(Object.freeze)), tilted: Object.freeze(tilted.map(point => Object.freeze({ x: round(point.x), y: round(point.y) }))),
      overlap: Object.freeze(overlap.map(point => Object.freeze({ x: round(point.x), y: round(point.y) }))),
      sideDot: round(dot(u, v)), radialBound: side / 2 * Math.SQRT2,
      answer: `${side * side / 4}cm²`
    });
  }

  function diagram(shape, solution = false) {
    const bounds = [...shape.square, ...shape.tilted, { x: shape.side * 1.15, y: 0 }, { x: shape.side * 1.15, y: shape.side }];
    const minX = Math.min(...bounds.map(point => point.x)), maxX = Math.max(...bounds.map(point => point.x));
    const minY = Math.min(...bounds.map(point => point.y)), maxY = Math.max(...bounds.map(point => point.y));
    const margin = 36;
    const scale = Math.min((500 - margin * 2) / (maxX - minX), (430 - margin * 2) / (maxY - minY));
    const left = margin - minX * scale, top = margin - minY * scale;
    const project = point => ({ x: round(left + point.x * scale), y: round(top + point.y * scale) });
    const points = poly => poly.map(point => {
      const p = project(point);
      return `${p.x},${p.y}`;
    }).join(" ");
    const line = (a, b, cls = "") => {
      const p = project(a), q = project(b);
      return `<line${cls ? ` class="${cls}"` : ""} x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}"/>`;
    };
    const [q0, q1, q2, q3] = shape.square, O = shape.center;
    const [t0, t1, t2, t3] = shape.tilted;
    const dimX = project({ x: shape.side * 1.12, y: 0 }).x;
    const topY = project(q0).y, bottomY = project(q3).y;
    const center = project(O);
    // 2026-11-30 원본 p.29 Mission 2처럼 왼쪽 위 짧은 길이는 바깥으로 부푼 작은 점선 호와 그 왼쪽 글자로 나타낸다(정사각형 한 변 길이 표시는 원본에 없음).
    const edgeX = project({x:0,y:0}).x, offsetY = project({x:0,y:shape.offset}).y, bulge = Math.max(12, round((offsetY - topY) * 0.22));
    const offsetMeasure = `<path class="source52-p29m2c-dimension" d="M${edgeX} ${topY} Q${round(edgeX - 2 * bulge)} ${round((topY + offsetY) / 2)} ${edgeX} ${offsetY}" style="fill:none;stroke:#222;stroke-width:1.2;stroke-dasharray:5 4"/><text class="source52-p29m2c-measure" x="${round(edgeX - bulge - 5)}" y="${round((topY + offsetY) / 2 + 7)}" text-anchor="end" style="text-anchor:end">${shape.offset}cm</text>`;
    const answerFill = solution ? `<polygon class="source52-p29m2c-overlap" points="${points(shape.overlap)}"/>` : "";
    const overlapCenter = shape.overlap.reduce((sum, point) => ({ x: sum.x + point.x / shape.overlap.length, y: sum.y + point.y / shape.overlap.length }), { x: 0, y: 0 });
    const overlapLabel = project(overlapCenter);
    const areaLabel = solution ? `<text class="source52-p29m2c-area-label" x="${overlapLabel.x}" y="${round(overlapLabel.y + 5)}">겹친 부분</text>` : "";
    return `<svg class="source52-p29m2c-diagram" viewBox="0 0 500 430" role="img" aria-label="변이 ${shape.side}cm인 정사각형과 중심에 꼭짓점이 놓인 ${shape.largeSide}cm 정사각형${solution ? ", 겹친 부분을 표시" : ""}" xmlns="http://www.w3.org/2000/svg">
      ${answerFill}
      <polygon class="source52-p29m2c-tilted" points="${points([t0, t1, t2, t3])}"/>
      <rect class="source52-p29m2c-upright" x="${project(q0).x}" y="${project(q0).y}" width="${shape.side * scale}" height="${shape.side * scale}"/>
      ${line(q0, q2, "source52-p29m2c-diagonal")}${line(q1, q3, "source52-p29m2c-diagonal")}
      ${offsetMeasure}
      ${areaLabel}
    </svg>`;
  }

  function makeQuestion(_variant = 0, _difficulty = 0, reviewLocked = false) {
    if (!Number.isSafeInteger(_variant) || _variant < 0) throw Error("변형 오류");
    const index = _variant % pools.length, shape = model(pools[index]), {side, largeSide, offset} = shape, answer = side * side / 4;
    const prompt = `<div class="source52-p29m2c-question"><p>한 변이 ${side}cm인 정사각형과 한 변이 ${largeSide}cm인 정사각형이 그림처럼 겹쳐져 있다. 큰 정사각형의 한 꼭짓점은 작은 정사각형의 중심에 있고, 작은 정사각형의 왼쪽 위 꼭짓점에서 왼쪽 변과 큰 정사각형의 변이 만나는 점까지는 ${offset}cm이다. 두 도형이 겹쳐진 부분의 넓이는 몇 cm²인가?</p>${diagram(shape)}<p class="source52-p29m2c-workspace">풀이:</p></div>`;
    const solution = `<div class="source52-p29m2c-solution" data-source-answer="${sourceItemId}"><p><b>정답: ${answer}cm²</b></p><ol><li>변이 ${side}cm인 정사각형의 넓이는 ${side}×${side}=${side * side}cm²입니다.</li><li>다른 정사각형의 한 꼭짓점이 이 정사각형의 중심에 있습니다. 그 꼭짓점에서 나온 두 변은 서로 직각이므로, 중심에서 정사각형을 90°씩 네 부분으로 나눕니다.</li><li>네 부분은 정사각형을 90° 돌리면 서로 겹치므로 넓이가 같습니다.</li><li>중심에서 정사각형 안의 어느 점까지도 거리는 ${side}cm보다 짧습니다. 가로와 세로로 꺾어 가면 각각 최대 ${side / 2}cm여서 합이 최대 ${side}cm이고, 둘 다 움직일 때 곧장 가는 길은 꺾어 가는 길보다 짧기 때문입니다. 한 방향으로만 움직일 때는 최대 ${side / 2}cm입니다.</li><li>따라서 이 네 부분 중 기울어진 정사각형의 두 변 사이에 있는 부분은 전부 겹칩니다. 그 부분의 한 점에서 두 변에 평행한 선을 그으면, 각 변을 따라 잰 길이는 중심에서 그 점까지의 거리보다 길지 않고 큰 정사각형의 한 변 ${largeSide}cm보다 짧기 때문입니다.</li><li>겹친 넓이는 ${side * side}÷4=<b>${answer}cm²</b>입니다.</li></ol></div>`;
    return Object.freeze({
      prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${index}">${prompt}</div>`,
      answer: shape.answer, solution, sourceItemId, generator: generatorKey,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: index,
      verifiedVariantCount: 3, verifiedVariantTarget: 3,
      verifiedVariantId: `${sourceItemId}:v${index}`, difficultyOffset: 0,
      difficultyLevel: _difficulty + 1, difficultyRank: _difficulty + 1, variantProvenance: "synthetic-source-structure", sourceValuesExcluded: true, sourceStructurePreserved: true,
      answerVisualRequired: true,
      answerVisualStatus: reviewLocked ? "locked" : "verified-reconstruction",
      answerVisual: diagram(shape, true), publisherKeyVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-square-quarter-area-proof",
      answerModel: shape, reviewLocked
    });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P29M2CorrectedInstalled) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) ? makeQuestion(variant, difficulty ?? 0, type.reviewLocked !== false) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P29M2CorrectedInstalled", { value: true });
    return true;
  }

  return Object.freeze({ sourceItemId, generatorKey, pools, model, diagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CONGRUENCE_PAGE29_M1_SYNTHETIC = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u3-e3-mission-1";
  const generatorKey = "source52CongruentIsoscelesOverlapSyntheticPage29Mission1";
  const definition = Object.freeze({ sourceItemId, generatorKey, publicReady: true });
  const pools = Object.freeze([
    Object.freeze({ base: 76, crossing: 90 }),
    Object.freeze({ base: 76, crossing: 94 }),
    Object.freeze({ base: 76, crossing: 98 })
  ]);
  const difficulties = Object.freeze([-1, 0, 1]);
  const round = value => Number(value.toFixed(5));
  const radians = degrees => degrees * Math.PI / 180;
  const vector = degrees => ({ x: Math.cos(radians(degrees)), y: Math.sin(radians(degrees)) });
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const angle = (a, vertex, b) => {
    const ax = a.x - vertex.x, ay = a.y - vertex.y;
    const bx = b.x - vertex.x, by = b.y - vertex.y;
    const cosine = (ax * bx + ay * by) / (Math.hypot(ax, ay) * Math.hypot(bx, by));
    return Math.acos(Math.max(-1, Math.min(1, cosine))) * 180 / Math.PI;
  };
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));
  const fmt = value => Number.isInteger(value) ? String(value) : String(Number(value.toFixed(2)));

  function lineIntersection(a, b, c, d) {
    const abx = b.x - a.x, aby = b.y - a.y;
    const cdx = d.x - c.x, cdy = d.y - c.y;
    const denominator = abx * cdy - aby * cdx;
    if (Math.abs(denominator) < 1e-10) throw new Error("평행한 선분은 교점을 만들지 않습니다.");
    const t = ((c.x - a.x) * cdy - (c.y - a.y) * cdx) / denominator;
    const u = ((c.x - a.x) * aby - (c.y - a.y) * abx) / denominator;
    return { x: a.x + t * abx, y: a.y + t * aby, t, u };
  }

  function model(poolIndex = 0, difficultyOffset = 0) {
    const pool = pools[((poolIndex % pools.length) + pools.length) % pools.length];
    const offset = difficulties.includes(difficultyOffset) ? difficultyOffset : 0;
    const base = pool.base + 2 * offset;
    const crossing = pool.crossing + 2 * offset;
    const apex = 180 - 2 * base;
    if (!(apex > 0 && apex < crossing && crossing < 180)) throw new Error("각도 조건이 삼각형을 만들지 않습니다.");
    const G = { x: 0, y: 0 };
    const N = { x: 1, y: 0 };
    const D = vector(apex);
    const legToN = vector(apex - crossing);
    const R = { x: N.x - legToN.x, y: N.y - legToN.y };
    const rayRM = vector(-crossing);
    const M = { x: R.x + rayRM.x, y: R.y + rayRM.y };
    const S = lineIntersection(G, N, R, M);
    const B = lineIntersection(G, D, R, M);
    const answer = base - crossing / 2;
    const m = Object.freeze({
      base, crossing, apex, answer,
      points: Object.freeze(Object.fromEntries(Object.entries({ G, N, D, R, M, S, B }).map(([key, point]) => [key, Object.freeze({ x: round(point.x), y: round(point.y) })]))),
      intersections: Object.freeze({ sOnGN: S.t, sOnRM: S.u, bOnGD: B.t, bOnRM: B.u }),
      sideLengths: Object.freeze({ GN: distance(G, N), GD: distance(G, D), RN: distance(R, N), RM: distance(R, M), ND: distance(N, D), NM: distance(N, M) }),
      angles: Object.freeze({ baseAtD: angle(N, D, G), crossingAtS: angle(N, S, M), apexAtR: angle(N, R, M), targetAtR: angle(G, R, S) })
    });
    return m;
  }

  function diagram(shape, { solution = false } = {}) {
    const width = 520, height = 350, pad = 40;
    const raw = Object.values(shape.points).map(({ x, y }) => ({ x, y }));
    const minX = Math.min(...raw.map(p => p.x)), maxX = Math.max(...raw.map(p => p.x));
    const minY = Math.min(...raw.map(p => p.y)), maxY = Math.max(...raw.map(p => p.y));
    const scale = Math.min((width - 2 * pad) / (maxX - minX), (height - 2 * pad) / (maxY - minY));
    const project = ({ x, y }) => ({ x: round(pad + (x - minX) * scale + (width - 2 * pad - (maxX - minX) * scale) / 2), y: round(height - pad - (y - minY) * scale - (height - 2 * pad - (maxY - minY) * scale) / 2) });
    const p = Object.fromEntries(Object.entries(shape.points).map(([key, point]) => [key, project(point)]));
    const line = (a, b, cls = "") => `<line${cls ? ` class="${cls}"` : ""} x1="${p[a].x}" y1="${p[a].y}" x2="${p[b].x}" y2="${p[b].y}"/>`;
    const label = (key, text, dx, dy, cls = "") => `<text class="source52-p29m1-label${cls ? ` ${cls}` : ""}" x="${round(p[key].x + dx)}" y="${round(p[key].y + dy)}">${text}</text>`;
    const angleArc = (vertexKey, fromKey, toKey, radius, cls) => {
      const v = p[vertexKey], a = p[fromKey], b = p[toKey];
      let a1 = Math.atan2(a.y - v.y, a.x - v.x), a2 = Math.atan2(b.y - v.y, b.x - v.x);
      let delta = ((a2 - a1 + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      const start = { x: v.x + radius * Math.cos(a1), y: v.y + radius * Math.sin(a1) };
      const end = { x: v.x + radius * Math.cos(a1 + delta), y: v.y + radius * Math.sin(a1 + delta) };
      return `<path class="${cls}" d="M${start.x} ${start.y} A${radius} ${radius} 0 0 ${delta >= 0 ? 1 : 0} ${end.x} ${end.y}"/>`;
    };
    const givenMarks = `${angleArc("D", "N", "G", 19, "source52-p29m1-angle")}${angleArc("S", "N", "M", 17, "source52-p29m1-angle")}`;
    const answerMark = solution ? `${angleArc("R", "G", "S", 25, "source52-p29m1-answer-angle")}${label("R", `${fmt(shape.answer)}°`, -49, 38, "source52-p29m1-answer-label")}` : "";
    const textMarks = `${label("G", "ㄱ", -10, -10)}${label("N", "ㄴ", -19, 22)}${label("D", "ㄷ", 12, 5)}${label("R", "ㄹ", -21, -11)}${label("M", "ㅁ", -28, 20)}${label("S", "ㅅ", -17, -9)}${label("B", "ㅂ", 8, 19)}<text class="source52-p29m1-angle-label" x="${round(p.D.x + 18)}" y="${round(p.D.y - 16)}">${fmt(shape.base)}°</text><text class="source52-p29m1-angle-label" x="${round(p.S.x + 32)}" y="${round(p.S.y + 48)}">${fmt(shape.crossing)}°</text>`;
    const aria = `합동인 이등변삼각형 두 개, ${fmt(shape.base)}도와 ${fmt(shape.crossing)}도 조건, 교점 ㅅ과 교점 ㅂ${solution ? `, 정답 ${fmt(shape.answer)}도 표시` : ""}`;
    return `<svg class="source52-p29m1-diagram" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(aria)}" xmlns="http://www.w3.org/2000/svg"><g class="source52-p29m1-lines">${line("G", "N")}${line("G", "D")}${line("N", "D")}${line("R", "N")}${line("N", "M")}${line("R", "M")}${line("G", "R", "source52-p29m1-construction")}</g>${givenMarks}${answerMark}${textMarks}</svg>`;
  }

  function makeQuestion(variant = 0, difficultyOffset = 0, reviewLocked = false) {
    const poolIndex = ((variant % pools.length) + pools.length) % pools.length;
    const shape = model(poolIndex, difficultyOffset);
    const prompt = `<div class="source52-p29m1-question"><p>두 삼각형 ㄱㄴㄷ과 ㄹㄴㅁ은 합동인 이등변삼각형입니다. ㄱㄴ=ㄱㄷ이고 ㄹㄴ=ㄹㅁ입니다. 그림에서 주어진 각의 크기를 이용하여 ∠ㄱㄹㅅ의 크기를 구하세요.</p>${diagram(shape)}<div class="source52-p29m1-workspace" role="group" aria-label="각도 풀이 공간"><span>풀이</span><div></div></div></div>`;
    const solution = `<div class="source52-p29m1-solution" data-source-answer="${sourceItemId}"><p>먼저 두 합동 이등변삼각형의 꼭짓각을 구합니다.</p><ol><li>△ㄱㄴㄷ에서 밑각은 각각 ${fmt(shape.base)}°이므로 꼭짓각 ∠ㄴㄱㄷ은 180°−2×${fmt(shape.base)}°=${fmt(shape.apex)}°입니다.</li><li>합동인 △ㄹㄴㅁ의 꼭짓각 ∠ㄴㄹㅁ도 ${fmt(shape.apex)}°입니다. 또 ㄹ, ㅅ, ㅁ은 한 직선 위에 있으므로 ∠ㄹㅅㄴ은 ${fmt(shape.crossing)}°와 일직선 위의 이웃한 각이므로 180°−${fmt(shape.crossing)}°=${fmt(180 - shape.crossing)}°입니다.</li><li>△ㄹㄴㅅ에서 ∠ㄹㄴㅅ=180°−${fmt(shape.apex)}°−${fmt(180 - shape.crossing)}°=${fmt(shape.crossing - shape.apex)}°입니다. ㄴ, ㅅ, ㄱ이 한 직선 위이므로 ∠ㄱㄴㄹ도 ${fmt(shape.crossing - shape.apex)}°입니다.</li><li>합동인 이등변삼각형의 같은 변 ㄱㄴ=ㄹㄴ이므로 △ㄱㄴㄹ의 두 밑각은 각각 ${fmt((180 - (shape.crossing - shape.apex)) / 2)}°입니다. 따라서 ∠ㄱㄹㅅ=${fmt((180 - (shape.crossing - shape.apex)) / 2)}°−${fmt(shape.apex)}°=<b>${fmt(shape.answer)}°</b>입니다.</li></ol></div>`;
    return Object.freeze({
      prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${difficultyOffset}">${prompt}</div>`,
      answer: `${fmt(shape.answer)}°`, solution, sourceItemId, generator: generatorKey,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`, difficultyOffset,
      difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      variantProvenance: "synthetic-source-structure", sourceValuesExcluded: true, sourceStructurePreserved: true, answerVisualRequired: true,
      answerVisualStatus: reviewLocked ? "locked" : "verified-reconstruction",
      answerVisual: diagram(shape, { solution: true }), publisherKeyVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-isosceles-angle-chase",
      answerModel: shape, reviewLocked
    });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P29M1SyntheticInstalled) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) ? makeQuestion(variant, difficulty ?? 0, type.reviewLocked !== false) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P29M1SyntheticInstalled", { value: true });
    return true;
  }

  return Object.freeze({ definition, pools, difficulties, model, diagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CONGRUENCE_PAGE29_M3_SYNTHETIC = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u3-e3-mission-3";
  const generatorKey = "source52RotatedIsoscelesSyntheticPage29Mission3";
  const definition = Object.freeze({ sourceItemId, generatorKey, publicReady: true });
  const pools = Object.freeze([62, 69, 72]);
  const difficulties = Object.freeze([-1, 0, 1]);
  const rotation = 45;
  const round = value => Number(value.toFixed(7));
  const radians = degrees => degrees * Math.PI / 180;
  const fmt = value => Number.isInteger(value) ? String(value) : String(Number(value.toFixed(2)));
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));

  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const angle = (a, vertex, b) => {
    const ux = a.x - vertex.x, uy = a.y - vertex.y;
    const vx = b.x - vertex.x, vy = b.y - vertex.y;
    const cosine = (ux * vx + uy * vy) / (Math.hypot(ux, uy) * Math.hypot(vx, vy));
    return Math.acos(Math.max(-1, Math.min(1, cosine))) * 180 / Math.PI;
  };
  function intersection(a, b, c, d) {
    const ux = b.x - a.x, uy = b.y - a.y, vx = d.x - c.x, vy = d.y - c.y;
    const denominator = ux * vy - uy * vx;
    if (Math.abs(denominator) < 1e-10) throw new Error("두 선분이 평행하여 교점을 만들지 않습니다.");
    const t = ((c.x - a.x) * vy - (c.y - a.y) * vx) / denominator;
    const u = ((c.x - a.x) * uy - (c.y - a.y) * ux) / denominator;
    return { x: a.x + t * ux, y: a.y + t * uy, t, u };
  }
  function rotate(point, degrees) {
    const theta = radians(degrees), c = Math.cos(theta), s = Math.sin(theta);
    return { x: point.x * c - point.y * s, y: point.x * s + point.y * c };
  }

  function model(poolIndex = 0, difficultyOffset = 0) {
    const base = pools[((poolIndex % pools.length) + pools.length) % pools.length] + (difficulties.includes(difficultyOffset) ? difficultyOffset : 0);
    const apex = 180 - 2 * base;
    if (!(base > 45 && apex > 0)) throw new Error("이등변삼각형의 각 조건이 올바르지 않습니다.");
    const D = { x: 0, y: 0 };
    const G = { x: Math.cos(radians(180 - base)), y: Math.sin(radians(180 - base)) };
    const N = { x: -2 * Math.cos(radians(base)), y: 0 };
    const R = rotate(G, -rotation);
    const B = rotate(N, -rotation);
    const M = intersection(D, G, R, B);
    const answer = angle(D, M, B);
    return Object.freeze({
      base, apex, rotation, answer: round(answer), expectedAnswer: apex + rotation,
      points: Object.freeze(Object.fromEntries(Object.entries({ G, N, D, R, B, M }).map(([key, point]) => [key, Object.freeze({ x: round(point.x), y: round(point.y) })]))),
      intersections: Object.freeze({ mOnGD: round(M.t), mOnRB: round(M.u) }),
      sides: Object.freeze({ GN: distance(G, N), GD: distance(G, D), RB: distance(R, B), RD: distance(R, D) }),
      angles: Object.freeze({ atN: angle(G, N, D), atD: angle(N, D, G), apexAtG: angle(N, G, D), targetAtM: answer })
    });
  }

  function diagram(shape, { solution = false } = {}) {
    const width = 500, height = 355, pad = 46;
    const projectedPoints = Object.values(shape.points).map(point => ({ x: point.x, y: point.y }));
    const minX = Math.min(...projectedPoints.map(point => point.x)), maxX = Math.max(...projectedPoints.map(point => point.x));
    const minY = Math.min(...projectedPoints.map(point => point.y)), maxY = Math.max(...projectedPoints.map(point => point.y));
    const scale = Math.min((width - 2 * pad) / (maxX - minX), (height - 2 * pad) / (maxY - minY));
    const project = ({ x, y }) => ({
      x: round(pad + (x - minX) * scale + (width - 2 * pad - (maxX - minX) * scale) / 2),
      y: round(height - pad - (y - minY) * scale - (height - 2 * pad - (maxY - minY) * scale) / 2)
    });
    const p = Object.fromEntries(Object.entries(shape.points).map(([key, point]) => [key, project(point)]));
    const line = (a, b, cls = "") => `<line${cls ? ` class="${cls}"` : ""} x1="${p[a].x}" y1="${p[a].y}" x2="${p[b].x}" y2="${p[b].y}"/>`;
    const label = (key, value, dx, dy, cls = "") => `<text${cls ? ` class="${cls}"` : ""} x="${round(p[key].x + dx)}" y="${round(p[key].y + dy)}">${esc(value)}</text>`;
    const arc = (vertexKey, aKey, bKey, radius, cls) => {
      const v = p[vertexKey], a = p[aKey], b = p[bKey];
      const first = Math.atan2(a.y - v.y, a.x - v.x), second = Math.atan2(b.y - v.y, b.x - v.x);
      const delta = ((second - first + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      const start = { x: v.x + radius * Math.cos(first), y: v.y + radius * Math.sin(first) };
      const end = { x: v.x + radius * Math.cos(first + delta), y: v.y + radius * Math.sin(first + delta) };
      return `<path class="${cls}" d="M${round(start.x)} ${round(start.y)} A${radius} ${radius} 0 0 ${delta >= 0 ? 1 : 0} ${round(end.x)} ${round(end.y)}"/>`;
    };
    const givenMark = `${arc("N", "G", "D", 23, "source52-p29m3-given-angle")}<text class="source52-p29m3-angle-label" x="${round(p.N.x + 27)}" y="${round(p.N.y - 11)}">${fmt(shape.base)}°</text>`;
    // 2026-11-30 원본 p.29 Mission 3처럼 문제 그림에도 목표각 ∠ㄷㅁㅂ 자리에 호를 둔다(값은 풀이에만).
    const answerMark = solution ? `${arc("M", "D", "B", 27, "source52-p29m3-answer-angle")}<text class="source52-p29m3-answer-label" x="${round(p.M.x + 13)}" y="${round(p.M.y + 39)}">${fmt(shape.answer)}°</text>` : arc("M", "D", "B", 21, "source52-p29m3-given-angle");
    const labels = `${label("G", "ㄱ", -8, -12)}${label("N", "ㄴ", -19, 17)}${label("D", "ㄷ", 9, 18)}${label("R", "ㄹ", 9, -10)}${label("B", "ㅂ", -20, 19)}${label("M", "ㅁ", 8, -7)}`;
    const aria = `이등변삼각형 ㄱㄴㄷ과 점 ㄷ을 중심으로 시계 방향 ${rotation}도 회전한 삼각형 ㄹㅂㄷ, 밑각 ${fmt(shape.base)}도${solution ? `, 목표각 ${fmt(shape.answer)}도` : ""}`;
    return `<svg class="source52-p29m3-diagram" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(aria)}" xmlns="http://www.w3.org/2000/svg"><g class="source52-p29m3-original">${line("G", "N")}${line("N", "D")}${line("D", "G")}</g><g class="source52-p29m3-rotated">${line("R", "B", "source52-p29m3-rotated-side")}${line("B", "D", "source52-p29m3-rotated-side")}${line("D", "R", "source52-p29m3-rotated-side")}</g>${givenMark}${answerMark}${labels}</svg>`;
  }

  function makeQuestion(variant = 0, difficultyOffset = 0, reviewLocked = false) {
    const poolIndex = ((variant % pools.length) + pools.length) % pools.length;
    const shape = model(poolIndex, difficultyOffset);
    const prompt = `<div class="source52-p29m3-question"><p>다음 그림에서 이등변삼각형 ㄹㅂㄷ은 이등변삼각형 ㄱㄴㄷ을 점 ㄷ을 중심으로 45°만큼 회전시킨 것입니다. 변 ㄱㄷ과 변 ㄹㅂ이 만나는 점을 점 ㅁ이라고 할 때, ∠ㄷㅁㅂ의 크기는 몇 도인가요? (단, 변 ㄱㄴ과 변 ㄱㄷ의 길이가 같습니다.)</p>${diagram(shape)}<div class="source52-p29m3-workspace" role="group" aria-label="각도 풀이 공간"><span>풀이</span><div></div></div></div>`;
    const solution = `<div class="source52-p29m3-solution" data-source-answer="${sourceItemId}"><p>회전 전의 이등변삼각형에서 꼭짓각을 구한 뒤, 문제에서 주어진 45° 회전을 이용합니다.</p><ol><li>ㄱㄴ=ㄱㄷ이므로 △ㄱㄴㄷ의 밑각 ∠ㄴ=∠ㄷ=${fmt(shape.base)}°입니다. 따라서 꼭짓각 ∠ㄴㄱㄷ=180°−2×${fmt(shape.base)}°=${fmt(shape.apex)}°입니다.</li><li>△ㄱㄴㄷ을 ㄷ을 중심으로 시계 방향 45° 돌리면 변 ㄱㄴ은 변 ㄹㅂ이 됩니다. 점 ㄱ을 지나 ㅁㅂ과 평행한 반직선을 ㅁ에서 ㅂ으로 향하는 쪽과 같은 방향으로 그어 보세요. 이 반직선은 회전 전 변 ㄱㄴ과 45°를 이루고, ㄱㄷ과는 꼭짓각에 45°를 더한 각을 이룹니다. ㄱㄷ과 같은 방향인 ㅁㄷ, 그 반직선과 평행한 ㅁㅂ이 이루는 각도 같습니다.</li><li>∠ㄷㅁㅂ=${fmt(shape.apex)}°+45°=<b>${fmt(shape.answer)}°</b>입니다.</li></ol></div>`;
    return Object.freeze({
      prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${difficultyOffset}">${prompt}</div>`,
      answer: `${fmt(shape.answer)}°`, solution, sourceItemId, generator: generatorKey,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`, difficultyOffset,
      difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      variantProvenance: "synthetic-source-structure", sourceValuesExcluded: true, sourceStructurePreserved: true, answerVisualRequired: true,
      answerVisualStatus: reviewLocked ? "locked" : "verified-reconstruction",
      answerVisual: diagram(shape, { solution: true }), publisherKeyVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-rotation-coordinate-angle-check",
      answerModel: shape, reviewLocked
    });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P29M3SyntheticInstalled) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) ? makeQuestion(variant, difficulty ?? 0, type.reviewLocked !== false) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P29M3SyntheticInstalled", { value: true });
    return true;
  }

  return Object.freeze({ definition, pools, difficulties, rotation, model, diagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CONGRUENCE_PAGE29_M4_SYNTHETIC = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u3-e3-mission-4";
  const generatorKey = "source52FoldedRectangleSyntheticPage29Mission4";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 25, sourcePrintedPage: 29 });
  const pools = Object.freeze([[20, 26], [18, 30], [24, 34]]);
  const round = value => Number(value.toFixed(8));
  const radians = value => value * Math.PI / 180;
  const degrees = value => value * 180 / Math.PI;
  const add = (a, b) => ({ x: a.x + b.x, y: a.y + b.y });
  const subtract = (a, b) => ({ x: a.x - b.x, y: a.y - b.y });
  const scale = (point, amount) => ({ x: point.x * amount, y: point.y * amount });
  const dot = (a, b) => a.x * b.x + a.y * b.y;
  const cross = (a, b) => a.x * b.y - a.y * b.x;
  const length = point => Math.hypot(point.x, point.y);
  const distance = (a, b) => length(subtract(a, b));
  const angle = (a, vertex, b) => {
    const u = subtract(a, vertex), v = subtract(b, vertex);
    return degrees(Math.acos(Math.max(-1, Math.min(1, dot(u, v) / (length(u) * length(v))))));
  };
  const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[character]));

  function intersectLines(a, directionA, b, directionB) {
    const denominator = cross(directionA, directionB);
    if (Math.abs(denominator) < 1e-10) throw new Error("접힘선과 변이 평행하여 교점을 만들지 않습니다.");
    const t = cross(subtract(b, a), directionB) / denominator;
    return add(a, scale(directionA, t));
  }

  function model(creaseTilt = 22, beta = 32) {
    // The first reflection sends the rectangle corner ㄹ to ㅁ over crease ㅂㄷ.
    // The tilt is a parameter chosen for this synthetic exercise.
    const width = 1;

    const leftHeight = Math.tan(radians(creaseTilt));
    const height = 2 * leftHeight / (1 + leftHeight ** 2);
    const G = { x: 0, y: height }, N = { x: width, y: height };
    const D = { x: width, y: 0 }, R = { x: 0, y: 0 }, B = { x: 0, y: leftHeight };
    const M = { x: 2 * leftHeight ** 2 / (1 + leftHeight ** 2), y: height };
    const BM = distance(B, M);

    // Construct the second fold with two equal reflected sides,
    // then use the sine rule to place the points on their segments.
    const BS = BM / (1 + Math.sin(radians(90 - creaseTilt)) / Math.sin(radians(beta)));
    const S = add(B, scale(subtract(M, B), BS / BM));
    const BJ = BS * Math.sin(radians(90 + creaseTilt - beta)) / Math.sin(radians(beta));
    const J = add(B, scale(subtract(D, B), BJ / distance(B, D)));

    // SO is the perpendicular bisector of MJ, intersected with the first-fold edge MD.
    const midpoint = scale(add(M, J), 0.5);
    const mj = subtract(J, M), normal = { x: -mj.y, y: mj.x };
    const O = intersectLines(M, subtract(D, M), midpoint, normal);
    const points = Object.freeze({ G, N, D, R, B, M, S, O, J });
    const angles = Object.freeze({
      atM: angle(B, M, D), atD: angle(B, D, M), atB: angle(D, B, M),
      bjs: angle(B, J, S), sjo: angle(S, J, O), smo: angle(S, M, O),
      som: angle(S, O, M), target: angle(S, O, J), odn: angle(O, D, N)
    });
    const lengths = Object.freeze({ bm: distance(B, M), sm: distance(S, M), sj: distance(S, J), om: distance(O, M), oj: distance(O, J) });
    const parameters = Object.freeze({ sOnBM: BS / BM, jOnBD: BJ / distance(B, D), oOnMD: distance(M, O) / distance(M, D) });
    return Object.freeze({ width, height, creaseTilt, points, angles, lengths, parameters, answer: round(angles.target) });
  }

  // 2026-11-30 원본 p.29 Mission 4처럼 목표각 ∠ㅅㅇㅈ은 회색 음영 부채꼴로 두고, 원본에 없는 ㅅ의 직각 표시는 문제 그림에서 뺀다(풀이 그림에만).
  function diagram(shape, { solution = false, shadeTarget = !solution } = {}) {
    const canvas = { width: 600, height: 390, left: 52, top: 46, scale: 360 };
    const project = point => ({ x: round(canvas.left + point.x * canvas.scale), y: round(canvas.height - canvas.top - point.y * canvas.scale) });
    const p = Object.fromEntries(Object.entries(shape.points).map(([key, point]) => [key, project(point)]));
    const line = (a, b, className = "") => `<line${className ? ` class="${className}"` : ""} data-segment="${a}${b}" x1="${p[a].x}" y1="${p[a].y}" x2="${p[b].x}" y2="${p[b].y}"/>`;
    const text = (key, value, dx, dy, className = "") => `<text${className ? ` class="${className}"` : ""} x="${round(p[key].x + dx)}" y="${round(p[key].y + dy)}">${escapeHtml(value)}</text>`;
    const arcPath = (vertex, a, b, radius) => {
      const v = p[vertex], first = Math.atan2(p[a].y - v.y, p[a].x - v.x), second = Math.atan2(p[b].y - v.y, p[b].x - v.x);
      let delta = second - first;
      while (delta > Math.PI) delta -= 2 * Math.PI;
      while (delta < -Math.PI) delta += 2 * Math.PI;
      const start = { x: v.x + radius * Math.cos(first), y: v.y + radius * Math.sin(first) };
      const end = { x: v.x + radius * Math.cos(first + delta), y: v.y + radius * Math.sin(first + delta) };
      return `M${round(start.x)} ${round(start.y)} A${radius} ${radius} 0 0 ${delta >= 0 ? 1 : 0} ${round(end.x)} ${round(end.y)}`;
    };
    const rectangle = [line("G", "N", "outline"), line("N", "D", "outline"), line("D", "R", "hidden"), line("R", "B", "hidden"), line("B", "G", "outline")].join("");
    const foldedEdges = [line("B", "S", "folded"), line("S", "M", "hidden-fold"), line("M", "O", "hidden-fold"), line("O", "D", "folded"), line("B", "J", "crease"), line("J", "D", "crease"), line("S", "O", "crease"), line("S", "J", "folded"), line("J", "O", "folded")].join("");
    const offsets = { G:[-19,-8], N:[12,-8], D:[12,14], R:[-19,17], B:[-18,8], M:[-3,-15], S:[-23,-6], O:[7,-8], J:[-5,24] };
    const labels = Object.entries(offsets).map(([key,[dx,dy]]) => text(key, key === "G" ? "ㄱ" : key === "N" ? "ㄹ" : key === "D" ? "ㄷ" : key === "R" ? "ㄴ" : key === "B" ? "ㅂ" : key === "M" ? "ㅁ" : key === "S" ? "ㅈ" : key === "O" ? "ㅇ" : "ㅅ", dx, dy)).join("");
    const beta = round(shape.angles.bjs), given = round(shape.angles.odn), result = round(shape.answer);
    const unit = (from, to) => { const d = { x: p[to].x-p[from].x, y:p[to].y-p[from].y }; const n=Math.hypot(d.x,d.y); return {x:d.x/n,y:d.y/n}; };
    const u=unit("J","S"), v=unit("J","O"), j=p.J, size=11;
    const right=`M${round(j.x+u.x*size)} ${round(j.y+u.y*size)} L${round(j.x+(u.x+v.x)*size)} ${round(j.y+(u.y+v.y)*size)} L${round(j.x+v.x*size)} ${round(j.y+v.y*size)}`;
    const marks = `<path class="source52-p29m4-angle" d="${arcPath("J", "B", "S", 24)}"/><text class="source52-p29m4-angle-label" x="${round(p.J.x - 42)}" y="${round(p.J.y + 32)}">${beta}°</text><path class="source52-p29m4-angle" d="${arcPath("D", "O", "N", 32)}"/><text class="source52-p29m4-angle-label" x="${round(p.D.x - 48)}" y="${round(p.D.y - 42)}">${given}°</text>${solution ? `<path class="source52-p29m4-right" d="${right}"/>` : ""}${shadeTarget ? `<path class="source52-p29m4-target-shade" d="M${p.O.x} ${p.O.y} L${arcPath("O", "S", "J", 30).slice(1)} Z" style="fill:#c8c8c8;stroke:none"/><path class="source52-p29m4-angle" d="${arcPath("O", "S", "J", 30)}"/>` : ""}`;
    const answer = solution ? `<path class="source52-p29m4-answer-angle" data-answer-angle="${result}" d="${arcPath("O", "S", "J", 35)}"/><text class="source52-p29m4-answer-label" x="${round(p.O.x - 20)}" y="${round(p.O.y + 35)}">${result}°</text>` : "";
    const accessible = `직사각형에서 ㄴ을 ㅁ으로 접고 다시 ㅁ을 ㅅ으로 접은 그림. ∠ㅂㅅㅈ은 ${beta}도, ∠ㅇㄷㄹ은 ${given}도${solution ? `, 목표각은 ${result}도` : ""}.`;
    return `<svg class="source52-p29m4-diagram" viewBox="0 0 ${canvas.width} ${canvas.height}" role="img" aria-label="${escapeHtml(accessible)}" xmlns="http://www.w3.org/2000/svg"><g class="source52-p29m4-outline">${rectangle}</g><g class="source52-p29m4-fold-lines">${foldedEdges}</g>${marks}${answer}<g class="source52-p29m4-points">${labels}</g></svg>`;
  }

  function makeQuestion(variant = 0, difficultyOffset = 0, reviewLocked = false) {
    const poolIndex=((variant % pools.length)+pools.length)%pools.length;
    const [alpha,beta]=pools[poolIndex];
    const shape=model(alpha,beta), given=90-2*alpha, atB=90-alpha, atJ=90+alpha-beta, atMJS=90-alpha+beta, half=atMJS/2, answer=round(shape.answer);
    const prompt=`<div class="source52-p29m4-question"><p>직사각형 ㄱㄹㄷㄴ을 ㅂㄷ을 따라 접어 점 ㄴ을 점 ㅁ으로 옮겼습니다. 다시 ㅈㅇ을 따라 접어 점 ㅁ을 점 ㅅ으로 옮겼습니다. 그림에서 ∠ㅅㅇㅈ의 크기를 구하세요.</p>${diagram(shape)}<div class="source52-p29m4-workspace" role="group" aria-label="풀이 공간"><span>풀이</span><div></div></div></div>`;
    const solution=`<div class="source52-p29m4-solution" data-source-answer="${sourceItemId}"><ol><li>첫 접기에서 ㄷㄴ은 ㄷㅁ으로 옮겨지고 ㄷㅂ은 두 선 사이의 각을 이등분합니다. ∠ㅁㄷㄴ=90°−${given}°=${2*alpha}°이므로 ∠ㅂㄷㅁ=${alpha}°입니다. 접힌 직각삼각형 ㅂㅁㄷ에서 ∠ㄷㅂㅁ=${atB}°입니다.</li><li>△ㅂㅅㅈ에서 ∠ㅅㅂㅈ=${atB}°, ∠ㅂㅅㅈ=${beta}°이므로 ∠ㅂㅈㅅ=${atJ}°입니다. ㅂ, ㅈ, ㅁ은 일직선이므로 ∠ㅁㅈㅅ=${atMJS}°입니다.</li><li>두 번째 접기에서 ㅈㅇ은 ∠ㅁㅈㅅ을 이등분하므로 ∠ㅁㅈㅇ=${half}°입니다. ㅁ에서 직각인 △ㅈㅁㅇ에서 ∠ㅈㅇㅁ=90°−${half}°=${answer}°입니다.</li><li>접기 전 ㅇㅁ은 접은 뒤 ㅇㅅ과 겹치므로 ∠ㅅㅇㅈ=∠ㅈㅇㅁ=<strong>${answer}°</strong>입니다.</li></ol></div>`;
    const offset=[-1,0,1].includes(difficultyOffset)?difficultyOffset:0;
    return Object.freeze({prompt:`<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}">${prompt}</div>`,answer:`${answer}°`,solution,sourceItemId,generator:generatorKey,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,verifiedVariantId:`${sourceItemId}:v${poolIndex}`,difficultyOffset:offset,difficultyLevel:offset+2,difficultyRank:offset+2,variantProvenance:"synthetic-source-structure",sourceValuesExcluded:true,sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:reviewLocked?"locked":"verified-reconstruction",answerVisual:diagram(shape,{solution:true}),publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-two-fold-reflection-and-angle-chase",answerModel:shape,reviewLocked});
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P29M4SyntheticInstalled) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? !api.generatorKey(type) ? null : makeQuestion(variant, difficulty ?? 0, type.reviewLocked)
      : previousGenerate(type, rank, difficulty, seed, variant);
    api.names = Array.isArray(api.names) ? api.names : [];
    if (!api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P29M4SyntheticInstalled", { value: true });
    return true;
  }

  return Object.freeze({ definition, pools, model, diagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CONGRUENCE_PAGE29_M5_SYNTHETIC = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u3-e3-mission-5";
  const generatorKey = "source52EqualOffsetEquilateralSyntheticPage29Mission5";
  const definition = Object.freeze({ sourceItemId, generatorKey, publicReady: true });
  const sidePools = Object.freeze([10, 12, 14]);
  const offsetPools = Object.freeze([0.25, 0.35, 0.45]);
  const difficulties = Object.freeze([-1, 0, 1]);
  const round = value => Number(value.toFixed(7));
  const fmt = value => Number.isInteger(value) ? String(value) : String(Number(value.toFixed(2)));
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  function model(poolIndex = 0, difficultyOffset = 0) {
    const index = ((poolIndex % sidePools.length) + sidePools.length) % sidePools.length;
    const difficulty = difficulties.includes(difficultyOffset) ? difficultyOffset : 0;
    const side = sidePools[index];
    const ratio = offsetPools[index] + difficulty * 0.025;
    const offset = side * ratio;
    if (!(ratio > 0 && ratio < 1)) throw new Error("같은 거리 점은 각 변의 내부에 있어야 합니다.");
    const height = Math.sqrt(3) * side / 2;
    const G = { x: 0, y: height };
    const N = { x: -side / 2, y: 0 };
    const D = { x: side / 2, y: 0 };
    const fraction = offset / side;
    const M = { x: G.x + fraction * (N.x - G.x), y: G.y + fraction * (N.y - G.y) };
    const P = { x: N.x + fraction * (D.x - N.x), y: N.y + fraction * (D.y - N.y) };
    const R = { x: D.x + fraction * (G.x - D.x), y: D.y + fraction * (G.y - D.y) };
    const innerSides = { MP: distance(M, P), PR: distance(P, R), RM: distance(R, M) };
    const angles = Object.fromEntries([
      ["atM", [P, M, R]], ["atP", [M, P, R]], ["atR", [M, R, P]]
    ].map(([name, [a, v, b]]) => {
      const ux = a.x - v.x, uy = a.y - v.y, vx = b.x - v.x, vy = b.y - v.y;
      const cosine = (ux * vx + uy * vy) / (Math.hypot(ux, uy) * Math.hypot(vx, vy));
      return [name, Math.acos(Math.max(-1, Math.min(1, cosine))) * 180 / Math.PI];
    }));
    return Object.freeze({
      side, offset: round(offset), offsetRatio: ratio, answer: 60,
      points: Object.freeze(Object.fromEntries(Object.entries({ G, N, D, M, P, R }).map(([key, point]) => [key, Object.freeze({ x: round(point.x), y: round(point.y) })]))),
      innerSides: Object.freeze(Object.fromEntries(Object.entries(innerSides).map(([key, value]) => [key, round(value)]))),
      angles: Object.freeze(Object.fromEntries(Object.entries(angles).map(([key, value]) => [key, round(value)])))
    });
  }

  function diagram(shape, { solution = false, target = "R", targetLabel = "" } = {}) {
    const width = 500, height = 390, pad = 52;
    const minX = -shape.side / 2, maxX = shape.side / 2, minY = 0, maxY = Math.sqrt(3) * shape.side / 2;
    const scale = Math.min((width - 2 * pad) / (maxX - minX), (height - 2 * pad) / (maxY - minY));
    const project = ({ x, y }) => ({ x: round(pad + (x - minX) * scale + (width - 2 * pad - (maxX - minX) * scale) / 2), y: round(height - pad - y * scale - (height - 2 * pad - (maxY - minY) * scale) / 2) });
    const p = Object.fromEntries(Object.entries(shape.points).map(([key, point]) => [key, project(point)]));
    const line = (a, b, cls = "") => `<line${cls ? ` class="${cls}"` : ""} x1="${p[a].x}" y1="${p[a].y}" x2="${p[b].x}" y2="${p[b].y}"/>`;
    const label = (key, value, dx, dy) => `<text x="${round(p[key].x + dx)}" y="${round(p[key].y + dy)}">${esc(value)}</text>`;
    // 2026-11-30 원본 p.29 Mission 5처럼 같은 길이는 변 바깥으로 부푼 점선 호 위의 ‖ 표시로 나타낸다.
    const centroid = { x: (p.G.x + p.N.x + p.D.x) / 3, y: (p.G.y + p.N.y + p.D.y) / 3 };
    const tick = (a, b) => {
      const first = p[a], second = p[b], dx = second.x - first.x, dy = second.y - first.y;
      const length = Math.hypot(dx, dy), ux = dx / length, uy = dy / length;
      const mx = (first.x + second.x) / 2, my = (first.y + second.y) / 2;
      let nx = -uy, ny = ux;
      if ((mx - centroid.x) * nx + (my - centroid.y) * ny < 0) { nx = -nx; ny = -ny; }
      const bulge = Math.max(10, length * 0.2), px = mx + nx * bulge, py = my + ny * bulge;
      const arc = `<path class="source52-p29m5-equal-arc" d="M${first.x} ${first.y} Q${round(mx + nx * 2 * bulge)} ${round(my + ny * 2 * bulge)} ${second.x} ${second.y}" style="fill:none;stroke:#222;stroke-width:1.1;stroke-dasharray:4 3"/>`;
      return arc + [-3, 3].map(offset => `<line class="source52-p29m5-equal-mark" x1="${round(px + ux * offset - nx * 6)}" y1="${round(py + uy * offset - ny * 6)}" x2="${round(px + ux * offset + nx * 6)}" y2="${round(py + uy * offset + ny * 6)}"/>`).join("");
    };
    const angleArc = (vertex, first, second, radius, className) => {
      const v = p[vertex], a = p[first], b = p[second];
      const one = Math.atan2(a.y - v.y, a.x - v.x), two = Math.atan2(b.y - v.y, b.x - v.x);
      const delta = ((two - one + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      const start = { x: v.x + radius * Math.cos(one), y: v.y + radius * Math.sin(one) };
      const end = { x: v.x + radius * Math.cos(one + delta), y: v.y + radius * Math.sin(one + delta) };
      return `<path class="${className}" d="M${round(start.x)} ${round(start.y)} A${radius} ${radius} 0 0 ${delta >= 0 ? 1 : 0} ${round(end.x)} ${round(end.y)}"/>`;
    };
    const rays = {M:["P","R"], P:["R","M"], R:["M","P"]}[target];
    const center = {x:(p.M.x+p.P.x+p.R.x)/3,y:(p.M.y+p.P.y+p.R.y)/3};
    const dx=center.x-p[target].x, dy=center.y-p[target].y, len=Math.hypot(dx,dy);
    const tx=round(p[target].x+dx/len*45-8), ty=round(p[target].y+dy/len*45+6);
    const answerMark = `${angleArc(target, rays[0], rays[1], 24, solution ? "source52-p29m5-answer-angle" : "source52-p29m5-target-angle")}<text class="${solution ? "source52-p29m5-answer-label" : "source52-p29m5-target-label"}" x="${tx}" y="${ty}">${solution ? "60°" : targetLabel}</text>`;
    const targetName = {M:"ㅁ",P:"ㅂ",R:"ㄹ"}[target];
    const aria = `정삼각형 ㄱㄴㄷ의 세 변에 ㄱㅁ, ㄴㅂ, ㄷㄹ의 길이가 같도록 점을 표시하고 ㅁ, ㅂ, ㄹ을 이은 그림. 표시한 각은 점 ${targetName}의 안쪽 각${solution ? ", 60도" : ""}.`;
    return `<svg class="source52-p29m5-diagram" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(aria)}" xmlns="http://www.w3.org/2000/svg"><g class="source52-p29m5-outline">${line("G", "N")}${line("N", "D")}${line("D", "G")}</g><g class="source52-p29m5-inner">${line("M", "P")}${line("P", "R")}${line("R", "M")}</g><g class="source52-p29m5-marks">${tick("G", "M")}${tick("N", "P")}${tick("D", "R")}</g>${answerMark}${label("G", "ㄱ", -9, -12)}${label("N", "ㄴ", -22, 20)}${label("D", "ㄷ", 8, 20)}${label("M", "ㅁ", -20, -10)}${label("P", "ㅂ", -8, 22)}${label("R", "ㄹ", 9, 8)}</svg>`;
  }

  function makeQuestion(variant = 0, difficultyOffset = 0, reviewLocked = false) {
    const index = ((variant % sidePools.length) + sidePools.length) % sidePools.length;
    const shape = model(index, difficultyOffset);
    const targets=[{key:"P",angle:"ㅁㅂㄹ"},{key:"M",angle:"ㅂㅁㄹ"},{key:"R",angle:"ㅁㄹㅂ"}], selected=targets[index];
    const prompt = `<div class="source52-p29m5-question"><p>정삼각형 ㄱㄴㄷ의 세 변 위에 ㄱㅁ, ㄴㅂ, ㄷㄹ의 길이가 같도록 점 ㅁ, ㅂ, ㄹ을 찍고 세 점을 이었습니다. 그림에서 ∠${selected.angle}의 크기를 구하세요.</p>${diagram(shape,{target:selected.key})}<div class="source52-p29m5-workspace" role="group" aria-label="각도 풀이 공간"><span>풀이</span><div></div></div></div>`;
    const solution = `<div class="source52-p29m5-solution" data-source-answer="${sourceItemId}"><ol><li>정삼각형 ㄱㄴㄷ의 세 변은 길이가 같고 ㄱㅁ=ㄴㅂ=ㄷㄹ이므로, 나머지 부분인 ㅁㄴ=ㅂㄷ=ㄹㄱ도 같습니다.</li><li>△ㄱㅁㄹ, △ㄴㅂㅁ, △ㄷㄹㅂ에서 꼭짓각은 각각 60°이고 양쪽 두 변의 길이도 각각 같으므로 세 삼각형은 서로 합동입니다.</li><li>대응하는 변 ㅁㄹ, ㅂㅁ, ㄹㅂ의 길이가 같습니다. 따라서 △ㅁㅂㄹ은 정삼각형이므로 ∠${selected.angle}=<b>60°</b>입니다.</li></ol></div>`;
    const offset=difficulties.includes(difficultyOffset)?difficultyOffset:0;
    return Object.freeze({prompt:`<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${index}" data-difficulty-offset="${offset}">${prompt}</div>`,answer:"60°",solution,sourceItemId,generator:generatorKey,generationMode:"fixed-verified-pool",verifiedPoolIndex:index,verifiedVariantCount:sidePools.length,verifiedVariantTarget:sidePools.length,verifiedVariantId:`${sourceItemId}:v${index}`,difficultyOffset:offset,difficultyLevel:offset+2,difficultyRank:offset+2,variantProvenance:"synthetic-source-structure",sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:reviewLocked?"locked":"verified-reconstruction",answerVisual:diagram(shape,{solution:true,target:selected.key}),publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-congruence-and-coordinate-check",answerModel:shape,reviewLocked});
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P29M5SyntheticInstalled) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) ? makeQuestion(variant, difficulty ?? 0, type.reviewLocked !== false) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P29M5SyntheticInstalled", { value: true });
    return true;
  }

  return Object.freeze({ definition, sidePools, offsetPools, difficulties, model, diagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CONGRUENCE_PAGE29_M6_SYNTHETIC = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u3-e3-mission-6";
  const generatorKey = "source52EquilateralCrossingAnglesSyntheticPage29Mission6";
  const definition = Object.freeze({ sourceItemId, generatorKey, publicReady: true });
  const sidePools = Object.freeze([8, 11, 14]);
  const difficulties = Object.freeze([-1, 0, 1]);
  const round = value => Number(value.toFixed(7));
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  function model(poolIndex = 0, difficultyOffset = 0) {
    const index = ((poolIndex % sidePools.length) + sidePools.length) % sidePools.length;
    const difficulty = difficulties.includes(difficultyOffset) ? difficultyOffset : 0;
    const side = sidePools[index] + difficulty, offset = [4, 6, 7][index], height = Math.sqrt(3) * side / 2;
    if (!(side > offset)) throw new Error("점은 변의 내부에 있어야 합니다.");
    const points = {
      N: { x: 0, y: 0 }, D: { x: side, y: 0 }, G: { x: side / 2, y: height },
      R: { x: offset, y: 0 }, M: { x: side - offset / 2, y: offset * Math.sqrt(3) / 2 }
    };
    const cross = (a, b) => a.x * b.y - a.y * b.x;
    const gr = { x: points.R.x - points.G.x, y: points.R.y - points.G.y };
    const nm = { x: points.M.x - points.N.x, y: points.M.y - points.N.y };
    const gn = { x: points.N.x - points.G.x, y: points.N.y - points.G.y };
    const denominator = cross(gr, nm);
    const t = cross(gn, nm) / denominator;
    const u = cross(gn, gr) / denominator;
    points.B = { x: points.G.x + t * gr.x, y: points.G.y + t * gr.y };
    const angle = (v, a, b) => {
      const x = { x: a.x - v.x, y: a.y - v.y }, y = { x: b.x - v.x, y: b.y - v.y };
      return Math.acos(Math.max(-1, Math.min(1, (x.x * y.x + x.y * y.y) / (distance(v, a) * distance(v, b))))) * 180 / Math.PI;
    };
    return Object.freeze({ side, offset, difficulty, intersectionParameters: Object.freeze({ onGR: round(t), onNM: round(u) }), answer: round(angle(points.B, points.G, points.M)), points: Object.freeze(Object.fromEntries(Object.entries(points).map(([key, point]) => [key, Object.freeze({ x: round(point.x), y: round(point.y) })]))) });
  }

  function diagram(shape, { solution = false, target = 0 } = {}) {
    const width = 500, height = 390, pad = 52;
    const scale = Math.min((width - 2 * pad) / shape.side, (height - 2 * pad) / (Math.sqrt(3) * shape.side / 2));
    const p = Object.fromEntries(Object.entries(shape.points).map(([key, point]) => [key, { x: round(pad + point.x * scale), y: round(height - pad - point.y * scale) }]));
    const line = (a, b, cls = "") => `<line${cls ? ` class="${cls}"` : ""} x1="${p[a].x}" y1="${p[a].y}" x2="${p[b].x}" y2="${p[b].y}"/>`;
    const label = (key, text, dx, dy) => `<text x="${round(p[key].x + dx)}" y="${round(p[key].y + dy)}">${esc(text)}</text>`;
    const angleArc = (vertex, a, b, radius, cls) => {
      const one = Math.atan2(p[a].y - p[vertex].y, p[a].x - p[vertex].x), two = Math.atan2(p[b].y - p[vertex].y, p[b].x - p[vertex].x);
      const delta = ((two - one + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      return `<path class="${cls}" d="M${round(p[vertex].x + radius * Math.cos(one))} ${round(p[vertex].y + radius * Math.sin(one))} A${radius} ${radius} 0 0 ${delta >= 0 ? 1 : 0} ${round(p[vertex].x + radius * Math.cos(one + delta))} ${round(p[vertex].y + radius * Math.sin(one + delta))}"/>`;
    };
    const rayPairs = [["G","M"],["G","N"],["R","M"]], [first,second] = rayPairs[target];
    const deltaA = Math.atan2(p[first].y-p.B.y,p[first].x-p.B.x), deltaB = Math.atan2(p[second].y-p.B.y,p[second].x-p.B.x);
    const delta = ((deltaB-deltaA+Math.PI*3)%(Math.PI*2))-Math.PI, bisector=deltaA+delta/2;
    const textX=round(p.B.x+Math.cos(bisector)*40-5), textY=round(p.B.y+Math.sin(bisector)*40+5);
    const result=target===0?60:120;
    const angle = !solution ? "" : `${angleArc("B", first, second, 22, solution ? "source52-p29m6-answer-angle" : "source52-p29m6-target-angle")}<text class="${solution ? "source52-p29m6-answer-label" : "source52-p29m6-target-label"}" x="${textX}" y="${textY}">${solution ? `${result}°` : "?"}</text>`;
    // 2026-11-30 원본 p.29 Mission 6처럼 ㄴㄹ·ㄷㅁ 길이는 변 바깥으로 부푼 점선 호와 호 옆 글자로, 문제 그림에는 목표각 호·"?"를 두지 않는다(풀이 그림에만).
    const cx = (p.G.x + p.N.x + p.D.x) / 3, cy = (p.G.y + p.N.y + p.D.y) / 3;
    const dimArc = (a, b, place) => {
      const A = p[a], B = p[b], dx = B.x - A.x, dy = B.y - A.y, len = Math.hypot(dx, dy), mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
      let nx = -dy / len, ny = dx / len; if ((mx - cx) * nx + (my - cy) * ny < 0) { nx = -nx; ny = -ny; }
      const bulge = Math.max(12, len * 0.22), px = mx + nx * bulge, py = my + ny * bulge;
      const text = place === "below" ? `<rect x="${round(px - 26)}" y="${round(py - 10)}" width="52" height="22" style="fill:#fff;stroke:none"/><text x="${round(px)}" y="${round(py + 7)}" style="text-anchor:middle">${shape.offset}cm</text>` : `<text x="${round(px + 6)}" y="${round(py + 6)}" style="text-anchor:start">${shape.offset}cm</text>`;
      return `<path d="M${A.x} ${A.y} Q${round(mx + nx * 2 * bulge)} ${round(my + ny * 2 * bulge)} ${B.x} ${B.y}" style="fill:none;stroke:#222;stroke-width:1.1;stroke-dasharray:4 3"/>${text}`;
    };
    const dims = dimArc("N", "R", "below") + dimArc("D", "M", "side");
    const aria = `정삼각형 ㄱㄴㄷ에서 ㄴㄹ과 ㄷㅁ의 길이는 각각 ${shape.offset}센티미터이고 선분 ㄱㄹ과 ㄴㅁ은 ㅂ에서 만납니다.${solution ? ` 표시한 각은 ${result}도입니다.` : ""}`;
    return `<svg class="source52-p29m6-diagram" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(aria)}" xmlns="http://www.w3.org/2000/svg"><g class="source52-p29m6-outline">${line("G", "N")}${line("N", "D")}${line("D", "G")}</g><g class="source52-p29m6-inner">${line("G", "R")}${line("N", "M")}</g>${angle}<g class="source52-p29m6-dimensions">${dims}</g>${label("G", "ㄱ", -8, -12)}${label("N", "ㄴ", -21, 19)}${label("D", "ㄷ", 8, 19)}${label("R", "ㄹ", 8, 18)}${label("M", "ㅁ", 8, -4)}${label("B", "ㅂ", -21, 4)}</svg>`;
  }

  function makeQuestion(variant = 0, difficultyOffset = 0, reviewLocked = false) {
    const index=((variant%sidePools.length)+sidePools.length)%sidePools.length,shape=model(index,difficultyOffset);
    const targetAngles=["ㄱㅂㅁ","ㄱㅂㄴ","ㄹㅂㅁ"], answer=index===0?60:120;
    const prompt=`<div class="source52-p29m6-question"><p>정삼각형 ㄱㄴㄷ의 변 ㄴㄷ과 ㄷㄱ에 점 ㄹ, ㅁ이 있습니다. ㄴㄹ=ㄷㅁ이고 선분 ㄱㄹ과 ㄴㅁ이 점 ㅂ에서 만날 때, 그림의 ∠${targetAngles[index]}의 크기를 구하세요.</p>${diagram(shape,{target:index})}<div class="source52-p29m6-workspace" role="group" aria-label="각도 풀이 공간"><span>풀이</span><div></div></div></div>`;
    const solution=`<div class="source52-p29m6-solution" data-source-answer="${sourceItemId}"><ol><li>ㄱㄴ=ㄴㄷ, ㄴㄹ=ㄷㅁ이고 끼인 각 ∠ㄱㄴㄹ과 ∠ㄴㄷㅁ이 모두 60°이므로 △ㄱㄴㄹ과 △ㄴㄷㅁ은 합동입니다. 따라서 ∠ㄴㄱㄹ=∠ㄷㄴㅁ입니다.</li><li>두 각의 크기를 각각 x라 하면 ∠ㄱㄴㅂ=60°−x입니다. △ㄱㄴㅂ에서 ∠ㄱㅂㄴ=180°−x−(60°−x)=120°입니다.</li><li>ㄴ, ㅂ, ㅁ과 ㄱ, ㅂ, ㄹ은 각각 한 직선 위에 있으므로 ∠ㄱㅂㅁ=60°, ∠ㄹㅂㅁ=120°입니다. 따라서 ∠${targetAngles[index]}=<b>${answer}°</b>입니다.</li></ol></div>`;
    const d=difficulties.includes(difficultyOffset)?difficultyOffset:0;
    return Object.freeze({prompt:`<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${index}" data-difficulty-offset="${d}">${prompt}</div>`,answer:`${answer}°`,solution,sourceItemId,generator:generatorKey,generationMode:"fixed-verified-pool",verifiedPoolIndex:index,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${sourceItemId}:v${index}`,difficultyOffset:d,difficultyLevel:d+2,difficultyRank:d+2,variantProvenance:"synthetic-source-structure",sourceValuesExcluded:true,sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:reviewLocked?"locked":"verified-reconstruction",answerVisual:diagram(shape,{solution:true,target:index}),publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-sas-and-coordinate-intersection",answerModel:shape,reviewLocked});
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P29M6SyntheticInstalled) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type) ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : "" : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type) ? api.generatorKey(type) ? makeQuestion(variant, difficulty ?? 0, type.reviewLocked !== false) : null : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P29M6SyntheticInstalled", { value: true });
    return true;
  }
  return Object.freeze({ definition, sidePools, difficulties, model, diagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_P30_E41_SYNTHETIC=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
 "use strict";
 const sourceItemId="5-2-u3-e4-example-1",generatorKey="source52EqualChordsCenterAnglesSyntheticPage30Example41",pools=Object.freeze([40,50,70]),labels=Object.freeze(["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ"]),radians=n=>n*Math.PI/180,round=n=>Number(n.toFixed(6)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 function model(variant=0,difficulty=0){const i=((variant%3)+3)%3,d=[-1,0,1].includes(difficulty)?difficulty:0,a=pools[i]+d*2,b=120-a,center={x:250,y:200},radius=145,arcs=[a,a,a,b,b,b];let theta=-90;const points={};for(let j=0;j<labels.length;j++){points[labels[j]]={x:round(center.x+radius*Math.cos(radians(theta))),y:round(center.y+radius*Math.sin(radians(theta)))};theta+=arcs[j]}return {a,b,center,radius,arcs,points,variant:i,answer:i===0?240:i===2?180-a:120}}
 function arc(v,a,b,r,cls){let x=Math.atan2(a.y-v.y,a.x-v.x),y=Math.atan2(b.y-v.y,b.x-v.x),d=((y-x+3*Math.PI)%(2*Math.PI))-Math.PI;return `<path class="${cls}" d="M${round(v.x+r*Math.cos(x))} ${round(v.y+r*Math.sin(x))} A${r} ${r} 0 0 ${d>=0?1:0} ${round(v.x+r*Math.cos(x+d))} ${round(v.y+r*Math.sin(x+d))}"/>`}
 // 2026-11-30 원본 p.30 예제 4-1처럼 문제 그림은 원과 여섯 현만: 꼭짓점 점·보조 반지름·목표각 호와 "?"는 풀이 그림에만(pool[2]는 주어진 중심각 반지름만 둔다).
 function diagram(m,{solution=false}={}){const p=m.points,o=m.center,groups=[["ㄱ","ㅂ","ㄴ"],["ㄹ","ㄷ","ㅁ"],["ㄴ","ㄱ","ㄷ"]], [target,first,last]=groups[m.variant],line=(a,b,cls)=>`<line class="${cls}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`,edges=labels.map((name,i)=>line(p[name],p[labels[(i+1)%6]],"p30e41-edge")).join(""),radii=(solution?[target,first,last]:m.variant===2?["ㄱ","ㄴ"]:[]).map(name=>line(o,p[name],"p30e41-radius")).join(""),points=labels.map(name=>{const q=p[name],dx=q.x-o.x,dy=q.y-o.y,n=Math.hypot(dx,dy);return `<text class="p30e41-point" text-anchor="middle" x="${round(q.x+dx/n*22)}" y="${round(q.y+dy/n*22+5)}">${name}</text>`}).join("");const ca=radians(-90+m.a/2),given=m.variant===2?`${arc(o,p.ㄱ,p.ㄴ,28,"p30e41-given")}<text class="p30e41-value" x="${round(o.x+Math.cos(ca)*46-13)}" y="${round(o.y+Math.sin(ca)*46+5)}">${m.a}°</text>`:"";const v=p[target],dx=o.x-v.x,dy=o.y-v.y,n=Math.hypot(dx,dy),answer=!solution?"":`${arc(v,p[first],p[last],23,solution?"p30e41-answer":"p30e41-target")}<text class="${solution?"p30e41-answer-label":"p30e41-target-label"}" x="${round(v.x+dx/n*43-8)}" y="${round(v.y+dy/n*43+5)}">${solution?`${m.variant===0?120:m.answer}°`:"?"}</text>`;const second=solution&&m.variant===0?`${arc(p.ㄹ,p.ㄷ,p.ㅁ,23,solution?"p30e41-answer":"p30e41-target")}<text class="${solution?"p30e41-answer-label":"p30e41-target-label"}" x="${round(p.ㄹ.x+(o.x-p.ㄹ.x)/m.radius*43-8)}" y="${round(p.ㄹ.y+(o.y-p.ㄹ.y)/m.radius*43+5)}">${solution?"120°":"?"}</text>`:"";const aria=`원 중심 O에서 점 ${target}, ${first}, ${last}로 반지름을 그린 그림. ${m.variant===2?`중심각 ㄱOㄴ은 ${m.a}도. `:""}${solution?(m.variant===0?"표시한 두 각은 각각 120도입니다.":`표시한 각은 ${m.answer}도입니다.`):"표시한 각을 구합니다."}`;return `<svg class="p30e41-diagram" viewBox="0 0 500 400" role="img" aria-label="${aria}" xmlns="http://www.w3.org/2000/svg"><circle class="p30e41-circle" cx="250" cy="200" r="145"/>${edges}${radii}<circle class="p30e41-dot" cx="250" cy="200" r="3"/><text class="p30e41-point" x="258" y="215">O</text>${given}${answer}${second}${points}</svg>`}
 function makeQuestion(variant=0,difficulty=0,reviewLocked=false){const i=((variant%3)+3)%3,m=model(i,difficulty),d=[-1,0,1].includes(difficulty)?difficulty:0,target=["ㅂㄱㄴ과 ∠ㄷㄹㅁ의 합","ㄷㄹㅁ","ㄱㄴㄷ"][i];const extra=i===2?`중심각 ㄱOㄴ이 ${m.a}°일 때 `:"";const prompt=`<div class="p30e41-question"><p>원 O 위에 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ이 차례대로 있습니다. ㄱㄴ=ㄴㄷ=ㄷㄹ이고 ㄹㅁ=ㅁㅂ=ㅂㄱ입니다. ${extra}그림에서 ∠${target}의 크기를 구하세요.</p>${diagram(m)}<div class="p30e41-workspace" aria-label="풀이 공간"><span>풀이</span><div></div></div></div>`;const proof=i===2?`<li>반지름 Oㄱ, Oㄴ, Oㄷ은 같고 ㄱㄴ=ㄴㄷ이므로 △Oㄱㄴ과 △Oㄴㄷ은 합동입니다.</li><li>∠ㄴOㄷ=${m.a}°이고 각 삼각형은 이등변삼각형입니다. 따라서 ∠ㄱㄴO=∠Oㄴㄷ=(180°−${m.a}°)÷2=${(180-m.a)/2}°입니다.</li><li>두 각을 더하면 ∠${target}=<b>${m.answer}°</b>입니다.</li>`:`<li>원의 중심과 여섯 점을 이으면 모두 반지름입니다. 같은 길이의 선분과 두 반지름으로 만든 삼각형은 서로 합동입니다.</li><li>첫 번째 묶음의 중심각을 a°, 두 번째 묶음의 중심각을 b°라 하면 3a+3b=360°이므로 a+b=120°입니다.</li><li>물어보는 각은 두 이등변삼각형의 밑각의 합입니다. 따라서 표시한 한 각은 (180°−a°)÷2+(180°−b°)÷2=(360°−120°)÷2=<b>120°</b>입니다.</li>`;const finalProof=i===0?`${proof}<li>같은 방법으로 ∠ㄷㄹㅁ도 120°이므로 두 각의 합은 120°+120°=<b>240°</b>입니다.</li>`:proof;const solution=`<div class="p30e41-solution" data-source-answer="${sourceItemId}"><ol>${finalProof}</ol></div>`;return {prompt:`<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${i}">${prompt}</div>`,answer:`${m.answer}°`,solution,sourceItemId,generator:generatorKey,generationMode:"fixed-verified-pool",verifiedPoolIndex:i,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${sourceItemId}:v${i}`,difficultyOffset:d,difficultyLevel:d+2,difficultyRank:d+2,variantProvenance:"synthetic-source-structure",sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:reviewLocked?"locked":"verified-reconstruction",answerVisual:diagram(m,{solution:true}),publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"congruent-radii-and-independent-coordinate-angle",answerModel:m,reviewLocked}}
 function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52P30E41SyntheticInstalled)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),matches=t=>t&&(t.id===sourceItemId||t.sourceItemId===sourceItemId||t.generatorKey===generatorKey);api.generatorKey=t=>matches(t)?t.id===sourceItemId&&t.sourceItemId===sourceItemId&&t.generatorKey===generatorKey&&t.reviewLocked===false&&t.sourceVerified===true?generatorKey:"":pk(t);api.generate=(t,rank,difficulty,seed,variant=0)=>matches(t)?api.generatorKey(t)?makeQuestion(variant,difficulty??0,t.reviewLocked):null:pg(t,rank,difficulty,seed,variant);if(Array.isArray(api.names)&&!api.names.includes(generatorKey))api.names.push(generatorKey);Object.defineProperty(api,"__source52P30E41SyntheticInstalled",{value:true});return true}
 return Object.freeze({definition:{sourceItemId,generatorKey},pools,model,diagram,makeQuestion,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CONGRUENCE_PAGE30_E43_SYNTHETIC = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u3-e4-example-3";
  const generatorKey = "source52TrapezoidMidpointSyntheticPage30Example43";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 26, sourcePrintedPage: 30 });
  const pools = Object.freeze([
    Object.freeze([{ base: 10, leg: 3 }, { base: 12, leg: 4 }, { base: 14, leg: 5 }]),
    Object.freeze([{ base: 12, leg: 3 }, { base: 15, leg: 5 }, { base: 18, leg: 7 }]),
    Object.freeze([{ base: 14, leg: 4 }, { base: 17, leg: 6 }, { base: 20, leg: 8 }])
  ]);
  const difficulties = Object.freeze([-1, 0, 1]);
  const round = value => Number(value.toFixed(7));
  const fmt = value => Number.isInteger(value) ? String(value) : String(Number(value.toFixed(2)));
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));

  function model(poolIndex = 0, difficultyOffset = 0) {
    const index = ((poolIndex % pools.length) + pools.length) % pools.length;
    const level = difficulties.includes(difficultyOffset) ? difficultyOffset : 0;
    const dimensions = pools[level + 1][index];
    const base = dimensions.base;
    const leg = dimensions.leg;
    if (!(base > leg && leg > 0)) throw new Error("사다리꼴의 위 밑변이 양수여야 합니다.");

    const halfLeg = leg / 2;
    const height = Math.sqrt(3) * halfLeg;
    const L = { x: 0, y: 0 };
    const D = { x: base, y: 0 };
    const G = { x: halfLeg, y: height };
    const N = { x: base - halfLeg, y: height };
    const B = { x: (N.x + D.x) / 2, y: (N.y + D.y) / 2 };
    const Mx = G.x + (B.x - G.x) * (G.y / (G.y - B.y));
    const M = { x: Mx, y: 0 };
    const V = { x: base / 2, y: Math.sqrt(3) * base / 2 };
    return Object.freeze({
      poolIndex: index, difficultyOffset: level, base: round(base), leg: round(leg), topBase: round(base - leg),
      height: round(height), answer: round(base - leg),
      points: Object.freeze(Object.fromEntries(Object.entries({ L, G, N, D, B, M, V }).map(([key, p]) => [key, Object.freeze({ x: round(p.x), y: round(p.y) })])))
    });
  }

  // 2026-11-30 원본 p.30 예제 4-3처럼 사다리꼴 안을 회색으로 칠하고, 구할 길이 자리에 "?"는 쓰지 않는다.
  function diagram(shape, { solution = false, target = 0 } = {}) {
    const width = 600, height = 360, pad = 58;
    const { L, G, N, D, B, M, V } = shape.points;
    const minX = -0.5, maxX = Math.max(M.x, D.x) + 0.7;
    const minY = -0.5, maxY = solution ? V.y + 1.2 : shape.height + 0.8;
    const unit = Math.min((width - 2 * pad) / (maxX - minX), (height - 2 * pad) / (maxY - minY));
    const project = p => ({ x: round(pad + (p.x - minX) * unit), y: round(height - pad - (p.y - minY) * unit) });
    const p = Object.fromEntries(Object.entries({ L, G, N, D, B, M, V }).map(([key, point]) => [key, project(point)]));
    const line = (a, b, cls = "") => `<line${cls ? ` class="${cls}"` : ""} x1="${p[a].x}" y1="${p[a].y}" x2="${p[b].x}" y2="${p[b].y}"/>`;
    const label = (key, text, dx, dy) => `<text x="${round(p[key].x + dx)}" y="${round(p[key].y + dy)}">${esc(text)}</text>`;
    const angleArc = (vertex, first, second, radius, cls) => {
      const v = p[vertex], a = p[first], b = p[second];
      const one = Math.atan2(a.y - v.y, a.x - v.x), two = Math.atan2(b.y - v.y, b.x - v.x);
      const delta = ((two - one + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      const start = { x: v.x + radius * Math.cos(one), y: v.y + radius * Math.sin(one) };
      const end = { x: v.x + radius * Math.cos(one + delta), y: v.y + radius * Math.sin(one + delta) };
      return `<path class="${cls}" d="M${round(start.x)} ${round(start.y)} A${radius} ${radius} 0 0 ${delta >= 0 ? 1 : 0} ${round(end.x)} ${round(end.y)}"/>`;
    };
    const tick = (a, b, className) => {
      const first = p[a], second = p[b], dx = second.x - first.x, dy = second.y - first.y, len = Math.hypot(dx, dy);
      const cx = (first.x + second.x) / 2, cy = (first.y + second.y) / 2, nx = -dy / len, ny = dx / len;
      return `<line class="${className}" x1="${round(cx - nx * 7)}" y1="${round(cy - ny * 7)}" x2="${round(cx + nx * 7)}" y2="${round(cy + ny * 7)}"/>`;
    };
    const equalTicks = tick("N", "B", "source52-p30e43-equal-mark") + tick("B", "D", "source52-p30e43-equal-mark");
    const angleLabels = `<text class="source52-p30e43-given-angle" data-given-angle="left" x="${round(p.L.x + 32)}" y="${round(p.L.y - 12)}">60°</text><text class="source52-p30e43-given-angle" data-given-angle="right" x="${round(p.D.x - 58)}" y="${round(p.D.y - 12)}">60°</text>`;
    const construction = solution ? `<g class="source52-p30e43-construction">${line("G", "V")}${line("N", "V")}${angleArc("G", "V", "N", 13, "source52-p30e43-small-equilateral-arc")}${angleArc("N", "G", "V", 13, "source52-p30e43-small-equilateral-arc")}</g>${label("V", "ㅅ", 0, -9)}` : "";
    const mid=(a,b)=>({x:(p[a].x+p[b].x)/2,y:(p[a].y+p[b].y)/2});
    const answerValue=target===0?2*shape.topBase:target===1?shape.topBase:shape.base;
    const top=mid("G","N"),bot=mid("L","D"),ext=mid("D","M");
    const marker=(x,y,value)=>value==="?"?"":`<text class="${solution?"source52-p30e43-answer-label":"source52-p30e43-target-label"}" x="${round(x)}" y="${round(y)}">${value}</text>`;
    const result=target===0?marker(top.x,top.y-13,solution?`${fmt(shape.topBase)} cm`:"?")+marker(ext.x,ext.y+27,solution?`${fmt(shape.topBase)} cm`:"?"):target===1?marker(top.x,top.y-13,solution?`${fmt(shape.topBase)} cm`:"?"):marker(bot.x,bot.y+57,solution?`${fmt(shape.base)} cm`:"?");
    const baseLabel=target===2?marker(top.x,top.y-13,`${fmt(shape.topBase)} cm`):marker(bot.x,bot.y+57,`${fmt(shape.base)} cm`);
    const aria = `사다리꼴 ㄱㄴㄷㄹ의 두 밑각은 60도, ㄱㄴ은 ${fmt(shape.leg)}센티미터, ${target===2?`ㄱㄹ은 ${fmt(shape.topBase)}`:`ㄴㄷ은 ${fmt(shape.base)}`}센티미터이고 ㄹㅂ=ㅂㄷ입니다.${solution?` 구한 값은 ${fmt(answerValue)}센티미터입니다.`:""}`;
    return `<svg class="source52-p30e43-diagram" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(aria)}" xmlns="http://www.w3.org/2000/svg"><polygon class="source52-p30e43-shade" points="${["L","G","N","D"].map(k=>`${p[k].x},${p[k].y}`).join(" ")}" style="fill:#dcdcdc;stroke:none"/><g class="source52-p30e43-figure">${line("L", "G")}${line("G", "N")}${line("N", "D")}${line("D", "L")}${line("D", "M")}${line("G", "B")}${line("B", "M")}</g>${construction}<g class="source52-p30e43-marks">${equalTicks}${angleArc("L", "G", "D", 25, "source52-p30e43-sixty-arc")}${angleArc("D", "N", "L", 25, "source52-p30e43-sixty-arc")}</g>${angleLabels}${result}${target===2?baseLabel:""}${label("L", "ㄴ", -24, 14)}${label("G", "ㄱ", -18, -12)}${label("N", "ㄹ", 10, -10)}${label("D", "ㄷ", 10, 18)}${label("B", "ㅂ", 9, 1)}${label("M", "ㅁ", 10, 12)}<text class="source52-p30e43-dimension" x="${round((p.L.x + p.D.x) / 2 - 20)}" y="${round(p.D.y + 57)}">${target===2?"":fmt(shape.base)+" cm"}</text><text class="source52-p30e43-dimension" x="${round((p.L.x + p.G.x) / 2 - 40)}" y="${round((p.L.y + p.G.y) / 2)}">${fmt(shape.leg)} cm</text></svg>`;
  }

  function makeQuestion(variant=0,difficultyOffset=0,reviewLocked=false){
    const i=((variant%3)+3)%3,shape=model(i,difficultyOffset),top=shape.topBase,answer=i===0?2*top:i===1?top:shape.base;
    const given=i===2?`ㄱㄹ=${fmt(top)} cm, ㄱㄴ=${fmt(shape.leg)} cm`:`ㄴㄷ=${fmt(shape.base)} cm, ㄱㄴ=${fmt(shape.leg)} cm`;
    const target=["ㄱㄹ과 ㄷㅁ의 길이의 합","ㄱㄹ의 길이","ㄴㄷ의 길이"][i];
    const prompt=`<div class="source52-p30e43-question"><p>사다리꼴 ㄱㄴㄷㄹ에서 ㄱㄹ∥ㄴㄷ이고 두 밑각은 각각 60°입니다. ㄱㅂ을 늘인 선과 ㄴㄷ을 ㄷ 너머로 늘인 선이 ㅁ에서 만납니다. ${given}, ㄹㅂ=ㅂㄷ일 때 ${target}를 구하세요.</p>${diagram(shape,{target:i})}<div class="source52-p30e43-workspace" role="group" aria-label="풀이 공간"><span>풀이</span><div></div></div></div>`;
    const final=i===0?`따라서 ㄱㄹ+ㄷㅁ=${fmt(top)}+${fmt(top)}=<b>${fmt(answer)} cm</b>입니다.`:i===1?`따라서 ㄱㄹ=<b>${fmt(answer)} cm</b>입니다.`:`따라서 ㄴㄷ=ㄱㄴ+ㄱㅅ=${fmt(shape.leg)}+${fmt(top)}=<b>${fmt(answer)} cm</b>입니다.`;
    const solution=`<div class="source52-p30e43-solution" data-source-answer="${sourceItemId}"><ol><li>ㄴㄱ과 ㄷㄹ을 위로 늘여 만나는 점을 ㅅ이라 하면 △ㄴㄷㅅ은 세 각이 60°인 정삼각형입니다. ㄱㄹ∥ㄴㄷ이므로 △ㄱㄹㅅ도 정삼각형입니다.</li><li>따라서 ㄴㄷ=ㄴㅅ이고 ㄱㅅ=ㄱㄹ입니다. ${i===2?`ㄱㅅ=ㄱㄹ=${fmt(top)} cm`:`ㄱㄹ=ㄱㅅ=ㄴㄷ−ㄱㄴ=${fmt(shape.base)}−${fmt(shape.leg)}=${fmt(top)} cm`}입니다.</li><li>ㄹㅂ=ㅂㄷ, ㄱㄹ∥ㄷㅁ이므로 △ㄱㄹㅂ과 △ㅁㄷㅂ은 두 각과 끼인 변이 같아 합동입니다. 그래서 ㄷㅁ=ㄱㄹ=${fmt(top)} cm입니다. ${final}</li></ol></div>`;
    return {prompt:`<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${i}">${prompt}</div>`,answer:`${fmt(answer)} cm`,solution,sourceItemId,generator:generatorKey,generationMode:"fixed-verified-pool",verifiedPoolIndex:i,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${sourceItemId}:v${i}`,difficultyOffset:shape.difficultyOffset,difficultyLevel:shape.difficultyOffset+2,difficultyRank:shape.difficultyOffset+2,variantProvenance:"synthetic-source-structure",sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:reviewLocked?"locked":"verified-reconstruction",answerVisual:diagram(shape,{solution:true,target:i}),publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-triangle-congruence-and-coordinate-check",answerModel:shape,reviewLocked};
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P30E43SyntheticInstalled) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) ? makeQuestion(variant, difficulty ?? 0, type.reviewLocked !== false) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P30E43SyntheticInstalled", { value: true });
    return true;
  }

  return Object.freeze({ definition, pools, difficulties, model, diagram, makeQuestion, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CONGRUENCE_PAGE30_E44_SYNTHETIC = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u3-e4-example-4";
  const generatorKey = "source52EquilateralCompositeAnglesSyntheticPage30Example44";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 26, sourcePrintedPage: 30 });
  const pools = Object.freeze([65,72,75]);
  const radians = degrees => degrees * Math.PI / 180;
  const round = value => Number(value.toFixed(6));
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));

  function rotate(point, degrees) {
    const a = radians(degrees), c = Math.cos(a), s = Math.sin(a);
    return { x: point.x * c - point.y * s, y: point.x * s + point.y * c };
  }
  function distance(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  function angle(a, vertex, b) {
    const u = { x:a.x-vertex.x, y:a.y-vertex.y }, v = { x:b.x-vertex.x, y:b.y-vertex.y };
    const cosine = (u.x*v.x+u.y*v.y)/(Math.hypot(u.x,u.y)*Math.hypot(v.x,v.y));
    return Math.acos(Math.max(-1,Math.min(1,cosine))) * 180 / Math.PI;
  }

  function model(variant=0,difficulty=0) {
    const index=((variant%3)+3)%3, offset=[-1,0,1].includes(difficulty)?difficulty:0, given=pools[index]+offset;
    // △GND is isosceles with GN=ND and base angles given.
    const G = { x:0, y:0 }, N = { x:1, y:0 };
    const base = 2 * Math.cos(radians(given));
    const D = { x:base*Math.cos(radians(given)), y:base*Math.sin(radians(given)) };
    // Equilateral △GNM is placed opposite D across GN.
    const M = { x:0.5, y:-Math.sqrt(3)/2 };
    // Equilateral △GDR: choose the orientation that places R outside △GND.
    const gd = { x:D.x-G.x, y:D.y-G.y };
    const turn = rotate(gd, 60);
    const R = { x:G.x+turn.x, y:G.y+turn.y };
    const points = Object.fromEntries(Object.entries({G,N,D,M,R}).map(([k,p])=>[k,Object.freeze({x:round(p.x),y:round(p.y)})]));
    const a1 = angle(M,D,N), a2 = angle(G,R,N), angleG = angle(N,G,D), angleD = angle(G,D,N);
    const rTriangle = angle(G,R,D);
    return Object.freeze({ given, index, points:Object.freeze(points), sideGN:distance(G,N), sideND:distance(N,D), sideGD:distance(G,D), sideDR:distance(D,R), sideGR:distance(G,R), sideGM:distance(G,M), sideMN:distance(M,N), angleAtG:angleG, angleAtD:angleD, angleMND:angle(M,N,D), angleNDR:angle(N,D,R), angleGRD:rTriangle, answer1:round(a1), answer2:round(a2) });
  }

  function arc(points, vertex, first, second, radius, className) {
    const v=points[vertex], a=points[first], b=points[second];
    const t1=Math.atan2(a.y-v.y,a.x-v.x), t2=Math.atan2(b.y-v.y,b.x-v.x);
    let delta=((t2-t1+Math.PI*3)%(Math.PI*2))-Math.PI;
    const s={x:v.x+radius*Math.cos(t1),y:v.y+radius*Math.sin(t1)};
    const e={x:v.x+radius*Math.cos(t1+delta),y:v.y+radius*Math.sin(t1+delta)};
    return `<path class="${className}" d="M${round(s.x)} ${round(s.y)} A${radius} ${radius} 0 0 ${delta >= 0 ? 1 : 0} ${round(e.x)} ${round(e.y)}"/>`;
  }

  // 2026-11-30 원본 p.30 예제 4-4처럼 밑변 ㄴㄷ을 가로(ㄴ 왼쪽)로 두고, 원본에 없는 같은 길이 표시와 "?"는 그리지 않는다.
  function baseTurn(shape) { const N = shape.points.N, D = shape.points.D; return -Math.atan2(D.y - N.y, D.x - N.x) * 180 / Math.PI; }
  function diagram(shape, solution = false, targetLabel = "") {
    const turn = baseTurn(shape);
    const basePoints = Object.values(shape.points).map(p=>rotate(p,turn));
    const minX=Math.min(...basePoints.map(p=>p.x)), maxX=Math.max(...basePoints.map(p=>p.x));
    const minY=Math.min(...basePoints.map(p=>p.y)), maxY=Math.max(...basePoints.map(p=>p.y));
    const width=500,height=330,pad=60;
    const scale=Math.min((width-2*pad)/(maxX-minX),(height-2*pad)/(maxY-minY));
    const project=p=>({x:round(pad+(p.x-minX)*scale+(width-2*pad-(maxX-minX)*scale)/2), y:round(height-pad-(p.y-minY)*scale-(height-2*pad-(maxY-minY)*scale)/2)});
    const p=Object.fromEntries(Object.entries(shape.points).map(([k,v])=>[k,project(rotate(v,turn))]));
    const line=(a,b,cls="")=>`<line${cls?` class="${cls}"`:""} x1="${p[a].x}" y1="${p[a].y}" x2="${p[b].x}" y2="${p[b].y}"/>`;
    const label=(key,text,dx,dy,cls="")=>`<text class="source52-p30e44-label${cls?` ${cls}`:""}" x="${round(p[key].x+dx)}" y="${round(p[key].y+dy)}">${text}</text>`;
    const centerLabel=(v,a,b,dist,text,cls)=>{const u={x:p[a].x-p[v].x,y:p[a].y-p[v].y},w={x:p[b].x-p[v].x,y:p[b].y-p[v].y},un=Math.hypot(u.x,u.y),wn=Math.hypot(w.x,w.y),dx=u.x/un+w.x/wn,dy=u.y/un+w.y/wn,n=Math.hypot(dx,dy);return `<text class="${cls}" x="${round(p[v].x+dx/n*dist-8)}" y="${round(p[v].y+dy/n*dist+5)}">${text}</text>`};
    const given=`${arc(p,"G","N","D",19,"source52-p30e44-angle")}${centerLabel("G","N","D",42,`${shape.given}°`,"source52-p30e44-given")}`;
    const [v,a,b]=[["D","M","N"],["N","G","D"],["R","N","D"]][shape.index];
    const result=[shape.answer1,180-2*shape.given,30][shape.index];
    const targets=`${arc(p,v,a,b,20,solution?"source52-p30e44-answer-arc":"source52-p30e44-target-arc")}${centerLabel(v,a,b,43,solution?`${result}°`:targetLabel,solution?"source52-p30e44-answer":"source52-p30e44-target")}`;
    const tick=(a,b)=>{const dx=p[b].x-p[a].x,dy=p[b].y-p[a].y,len=Math.hypot(dx,dy),mx=(p[a].x+p[b].x)/2,my=(p[a].y+p[b].y)/2,nx=-dy/len*6,ny=dx/len*6;return `<line class="source52-p30e44-equal" x1="${round(mx-nx)}" y1="${round(my-ny)}" x2="${round(mx+nx)}" y2="${round(my+ny)}"/>`};
    const equalSideMark=`${tick("G","N")}${tick("N","D")}`;
    const labelSet=`${label("G","ㄱ",-18,-12)}${label("N","ㄴ",-18,19)}${label("D","ㄷ",-8,20)}${label("M","ㅁ",-17,-10)}${label("R","ㄹ",12,5)}`;
    const aria=`이등변삼각형과 두 정삼각형, ㄱㄴ과 ㄴㄷ이 같고 ∠ㄴㄱㄷ은 ${shape.given}도${solution?`, 표시한 각은 ${result}도`:`, 표시한 각을 구함`}`;
    return `<svg class="source52-p30e44-diagram" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(aria)}" xmlns="http://www.w3.org/2000/svg"><g class="source52-p30e44-lines">${line("G","N")}${line("N","D")}${line("G","D")}${line("G","M")}${line("M","N")}${line("G","R")}${line("D","R")}${line("N","R")}${line("M","D")}</g>${given}${targets}${labelSet}</svg>`;
  }

  function makeQuestion(variant=0,difficultyOffset=0,reviewLocked=false) {
    const index=((variant%3)+3)%3,shape=model(index,difficultyOffset),theta=shape.given,center=180-2*theta,answers=[shape.answer1,center,30],names=["ㅁㄷㄴ","ㄱㄴㄷ","ㄴㄹㄷ"],answer=answers[index],d=[-1,0,1].includes(difficultyOffset)?difficultyOffset:0;
    const prompt=`<div class="source52-p30e44-question"><p>ㄱㄴ=ㄴㄷ인 삼각형 ㄱㄴㄷ의 바깥쪽에 각각 정삼각형 ㄱㄴㅁ과 ㄱㄷㄹ을 만들었습니다. ∠ㄴㄱㄷ=${theta}°일 때 그림의 ∠${names[index]}의 크기를 구하세요.</p>${diagram(shape)}<div class="source52-p30e44-workspace" role="group" aria-label="풀이 공간"><span>풀이</span><div></div></div></div>`;
    const steps=index===0?`<li>ㄱㄴ=ㄴㄷ이므로 ∠ㄱㄷㄴ=${theta}°, ∠ㄱㄴㄷ=180°−2×${theta}°=${center}°입니다.</li><li>△ㄱㄴㅁ이 정삼각형이므로 ㄴㅁ=ㄴㄷ이고 ∠ㅁㄴㄷ=60°+${center}°=${60+center}°입니다.</li><li>△ㅁㄴㄷ은 이등변삼각형이므로 ∠ㅁㄷㄴ=(180°−${60+center}°)÷2=<b>${answer}°</b>입니다.</li>`:index===1?`<li>ㄱㄴ=ㄴㄷ이므로 △ㄱㄴㄷ에서 두 밑각 ∠ㄴㄱㄷ과 ∠ㄱㄷㄴ은 각각 ${theta}°입니다.</li><li>세 각의 합이 180°이므로 ∠ㄱㄴㄷ=180°−2×${theta}°=<b>${answer}°</b>입니다.</li>`:`<li>ㄱㄴ=ㄴㄷ이고 정삼각형 ㄱㄷㄹ에서 ㄱㄹ=ㄷㄹ이며 ㄴㄹ은 공통입니다. 따라서 △ㄴㄱㄹ과 △ㄴㄷㄹ은 세 변이 각각 같아 합동입니다.</li><li>∠ㄱㄹㄴ=∠ㄴㄹㄷ이고, ∠ㄱㄹㄷ=60°이므로 ∠ㄴㄹㄷ=60°÷2=<b>30°</b>입니다.</li>`;
    const solution=`<div class="source52-p30e44-solution" data-source-answer="${sourceItemId}"><ol>${steps}</ol></div>`;
    return {prompt:`<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${index}">${prompt}</div>`,answer:`${answer}°`,solution,sourceItemId,generator:generatorKey,generationMode:"fixed-verified-pool",verifiedPoolIndex:index,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${sourceItemId}:v${index}`,difficultyOffset:d,difficultyLevel:d+2,difficultyRank:d+2,variantProvenance:"synthetic-source-structure",sourceValuesExcluded:true,sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:reviewLocked?"locked":"verified-reconstruction",answerVisual:diagram(shape,true),publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-sss-congruence-and-coordinate-angle",answerModel:shape,reviewLocked};
  }

  function install(target) {
    const api=target?.HSE_GENERATORS;
    if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;
    if(api.__source52P30E44SyntheticInstalled)return true;
    const previousKey=api.generatorKey.bind(api),previousGenerate=api.generate.bind(api);
    const matches=type=>type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey);
    api.generatorKey=type=>matches(type)?type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.reviewLocked===false&&type.sourceVerified===true?generatorKey:"":previousKey(type);
    api.generate=(type,rank,difficulty,seed,variant=0)=>matches(type)?api.generatorKey(type)?makeQuestion(variant,difficulty??0,type.reviewLocked!==false):null:previousGenerate(type,rank,difficulty,seed,variant);
    if(Array.isArray(api.names)&&!api.names.includes(generatorKey))api.names.push(generatorKey);
    Object.defineProperty(api,"__source52P30E44SyntheticInstalled",{value:true});
    return true;
  }

  return Object.freeze({definition,pools,model,diagram,makeQuestion,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE_52_P30_EXPLORATION4_SYNTHETIC=api;api.install(root)})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const sourceItemId='5-2-u3-e4-exploration',generatorKey='source52SquareAuxiliaryAngleSyntheticPage30Exploration4',pools=Object.freeze([55,65,70]),rad=n=>n*Math.PI/180,round=n=>Number(n.toFixed(6));
function model(variant=0,difficulty=0){const index=((variant%3)+3)%3,d=[-1,0,1].includes(difficulty)?difficulty:0,beta=pools[index]+d,base=320;const points={'ㄱ':{x:88,y:50},'ㄴ':{x:408,y:50},'ㄷ':{x:408,y:370},'ㄹ':{x:88,y:370},'ㅁ':{x:408,y:50+base/Math.tan(rad(beta))},'ㅂ':{x:88+base*Math.tan(rad(beta-45)),y:370}};points['ㅅ']={x:408,y:50-(points['ㅂ'].x-88)};const answer=[135-beta,2*beta-90,135-beta][index];return {index,beta,answer,points};}
function angle(v,a,b){const u={x:a.x-v.x,y:a.y-v.y},w={x:b.x-v.x,y:b.y-v.y};return Math.acos(Math.max(-1,Math.min(1,(u.x*w.x+u.y*w.y)/(Math.hypot(u.x,u.y)*Math.hypot(w.x,w.y)))))*180/Math.PI;}
// 2026-11-30 원본 p.30 개념탐구 4처럼 꼭짓점 점과 목표각 "?"는 그리지 않는다(목표각 호만, 값은 풀이 그림에만).
function diagram(m,{solution=false}={}){const p=m.points,line=(a,b,cls)=>`<line class="${cls}" data-segment="${a}${b}" x1="${round(p[a].x)}" y1="${round(p[a].y)}" x2="${round(p[b].x)}" y2="${round(p[b].y)}"/>`,arc=(v,a,b,r,cls)=>{let t=Math.atan2(p[a].y-p[v].y,p[a].x-p[v].x),z=Math.atan2(p[b].y-p[v].y,p[b].x-p[v].x),delta=((z-t+3*Math.PI)%(2*Math.PI))-Math.PI;return `<path class="${cls}" d="M${round(p[v].x+r*Math.cos(t))} ${round(p[v].y+r*Math.sin(t))} A${r} ${r} 0 0 ${delta>=0?1:0} ${round(p[v].x+r*Math.cos(t+delta))} ${round(p[v].y+r*Math.sin(t+delta))}"/>`},at=(v,a,b,d,text,cls)=>{const u={x:p[a].x-p[v].x,y:p[a].y-p[v].y},w={x:p[b].x-p[v].x,y:p[b].y-p[v].y},un=Math.hypot(u.x,u.y),wn=Math.hypot(w.x,w.y),dx=u.x/un+w.x/wn,dy=u.y/un+w.y/wn,n=Math.hypot(dx,dy);return `<text class="${cls}" x="${round(p[v].x+dx/n*d-9)}" y="${round(p[v].y+dy/n*d+5)}">${text}</text>`};
const lines=[['ㄱ','ㄴ'],['ㄴ','ㄷ'],['ㄷ','ㄹ'],['ㄹ','ㄱ'],['ㄱ','ㅁ'],['ㄱ','ㅂ'],['ㅁ','ㅂ']].map(([a,b])=>line(a,b,'p30e4-line')).join('');const labels={'ㄱ':[-18,-10],'ㄴ':[11,-10],'ㄷ':[11,18],'ㄹ':[-18,18],'ㅁ':[12,4],'ㅂ':[-6,24]};const dots=Object.entries(labels).map(([name,[dx,dy]])=>`<text class="p30e4-label" x="${round(p[name].x+dx)}" y="${round(p[name].y+dy)}">${name}</text>`).join('');const right='<path class="p30e4-mark" d="M396 50 L396 62 L408 62 M88 358 L100 358 L100 370"/>';const given=arc('ㄱ','ㅁ','ㅂ',24,'p30e4-angle')+at('ㄱ','ㅁ','ㅂ',45,'45°','p30e4-label')+arc('ㅁ','ㄱ','ㅂ',23,'p30e4-angle')+at('ㅁ','ㄱ','ㅂ',43,`${m.beta}°`,'p30e4-label');const [a,b]=[['ㄱ','ㄹ'],['ㅁ','ㄷ'],['ㄱ','ㅁ']][m.index],target=arc('ㅂ',a,b,25,solution?'p30e4-answer':'p30e4-target')+(solution?at('ㅂ',a,b,47,`${m.answer}°`,'p30e4-answer-label'):'');const aux=solution?`${line('ㄴ','ㅅ','p30e4-aux')}${line('ㄱ','ㅅ','p30e4-aux')}<text class="p30e4-label" x="${p.ㅅ.x+9}" y="${round(p.ㅅ.y+4)}">ㅅ</text>`:'';const aria=`정사각형 ㄱㄴㄷㄹ의 변 ㄴㄷ 위에 ㅁ, 변 ㄷㄹ 위에 ㅂ이 있습니다. ∠ㅁㄱㅂ=45도, ∠ㄱㅁㅂ=${m.beta}도.${solution?` 구하는 각은 ${m.answer}도입니다.`:''}`;return `<svg class="p30e4-diagram" viewBox="${solution?'0 -130 500 560':'0 0 500 425'}" role="img" aria-label="${aria}" xmlns="http://www.w3.org/2000/svg">${lines}${aux}${right}${given}${target}${dots}</svg>`;}
function makeQuestion(variant=0,difficulty=0,reviewLocked=false){const m=model(variant,difficulty),i=m.index,d=[-1,0,1].includes(difficulty)?difficulty:0,names=['ㄱㅂㄹ','ㅁㅂㄷ','ㄱㅂㅁ'],near=135-m.beta,other=2*m.beta-90,final=i===0?`∠ㄱㅂㄹ=180°−${near}°−${other}°=${m.answer}°`:i===1?`∠ㅁㅂㄷ=${other}°`:`∠ㄱㅂㅁ=${near}°`;const prompt=`<div class="p30e4-question"><p>정사각형 ㄱㄴㄷㄹ의 변 ㄴㄷ 위에 점 ㅁ, 변 ㄷㄹ 위에 점 ㅂ이 있습니다. ∠ㅁㄱㅂ=45°, ∠ㄱㅁㅂ=${m.beta}°일 때, 그림에서 ∠${names[i]}의 크기를 구하세요.</p>${diagram(m)}<div class="p30e4-workspace" aria-label="풀이 공간"><span>풀이</span><div></div></div></div>`;const solution=`<div class="p30e4-solution" data-source-answer="${sourceItemId}"><ol><li>ㄴㄷ을 ㄴ 너머로 늘려 ㄴㅅ=ㄹㅂ이 되도록 잡고 ㄱㅅ을 잇습니다. △ㄱㄴㅅ과 △ㄱㄹㅂ은 두 변과 끼인 직각이 같아 합동이므로 ㄱㅅ=ㄱㅂ이고 ∠ㅂㄱㅅ=90°입니다.</li><li>∠ㅁㄱㅂ=45°이므로 ∠ㅁㄱㅅ=45°입니다. △ㄱㅁㅂ과 △ㄱㅁㅅ은 두 변과 끼인각이 같아 합동이므로 ∠ㄱㅁㅅ=∠ㄱㅁㅂ=${m.beta}°입니다.</li><li>∠ㅅㅁㅂ=${m.beta}°+${m.beta}°=${2*m.beta}°입니다. ㅅ, ㅁ, ㄷ이 일직선이므로 ∠ㅂㅁㄷ=180°−${2*m.beta}°=${180-2*m.beta}°이고, 직각삼각형 ㅁㅂㄷ에서 ∠ㅁㅂㄷ=${other}°입니다.</li><li>△ㄱㅁㅂ에서 ∠ㄱㅂㅁ=180°−45°−${m.beta}°=${near}°입니다. ㅂ에서 ㄹ과 ㄷ이 일직선임을 이용하면 ${final}이므로 답은 <b>${m.answer}°</b>입니다.</li></ol></div>`;return {prompt:`<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${i}">${prompt}</div>`,answer:`${m.answer}°`,solution,sourceItemId,generator:generatorKey,generationMode:'fixed-verified-pool',verifiedPoolIndex:i,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${sourceItemId}:v${i}`,difficultyOffset:d,difficultyLevel:d+2,difficultyRank:d+2,variantProvenance:'synthetic-source-structure',sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:reviewLocked?'locked':'verified-reconstruction',answerVisual:diagram(m,{solution:true}),publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:'independent-square-congruence-and-coordinate-check',answerModel:m,reviewLocked}}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__source52P30Exploration4SyntheticInstalled)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),matches=t=>t&&(t.id===sourceItemId||t.sourceItemId===sourceItemId||t.generatorKey===generatorKey);api.generatorKey=t=>matches(t)?t.id===sourceItemId&&t.sourceItemId===sourceItemId&&t.generatorKey===generatorKey&&t.reviewLocked===false&&t.sourceVerified===true?generatorKey:'':pk(t);api.generate=(t,rank,difficulty,seed,variant=0)=>matches(t)?api.generatorKey(t)?makeQuestion(variant,difficulty??0,t.reviewLocked):null:pg(t,rank,difficulty,seed,variant);if(Array.isArray(api.names)&&!api.names.includes(generatorKey))api.names.push(generatorKey);Object.defineProperty(api,'__source52P30Exploration4SyntheticInstalled',{value:true});return true}
return Object.freeze({definition:{sourceItemId,generatorKey},pools,model,angle,diagram,makeQuestion,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U3_P27_M2=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
 "use strict";
 const id="5-2-u3-e2-mission-2",key="source52TriangleMissingSideChoicesSyntheticPage27Mission2";
 const pools=Object.freeze([{a:9,b:5,choices:[3,4,6,9,14,15]},{a:10,b:6,choices:[4,5,10,15,16,17]},{a:11,b:7,choices:[3,4,8,11,18,19]}].map(p=>Object.freeze({...p,choices:Object.freeze(p.choices)})));
 function derive(i){const p=pools[i];if(!p)throw Error("검수된 변형이 아닙니다");const lower=Math.abs(p.a-p.b),upper=p.a+p.b,yes=p.choices.filter(x=>lower<x&&x<upper),no=p.choices.filter(x=>!(lower<x&&x<upper));if(!yes.length||!no.length)throw Error("보기 검증 오류");return {...p,lower,upper,yes,no};}
 function build(i,d=0){if(![-1,0,1].includes(d))throw Error("난이도 오류");const x=derive(i);return {prompt:`<div class="u3e2m2" data-source-item-id="${id}" data-pool-index="${i}"><p>두 변의 길이가 각각 ${x.a}cm, ${x.b}cm인 삼각형에서 나머지 한 변의 길이가 될 수 있는 것을 다음에서 모두 고르세요.</p><p class="u3e2m2-values">${x.choices.map(n=>`${n}cm`).join("　 ")}</p></div>`,answer:x.yes.map(n=>`${n}cm`).join(", "),solution:`<span class="source52-u2-solution" data-source-answer="${id}"><span class="source52-u2-step">삼각형의 한 변은 나머지 두 변의 차보다 크고 합보다 작아야 합니다.</span><span class="source52-u2-step">${x.a}−${x.b}=${x.lower}, ${x.a}+${x.b}=${x.upper}이므로 나머지 변은 ${x.lower}cm보다 크고 ${x.upper}cm보다 작아야 합니다.</span><span class="source52-u2-step">${x.lower}cm와 ${x.upper}cm는 경계와 같으므로 제외합니다. 보기에서 조건에 맞는 길이는 ${x.yes.map(n=>`${n}cm`).join(", ")}입니다.</span></span>`,answerVisual:"",answerVisualRequired:false,answerVisualStatus:"not-required",sourceValuesExcluded:true,answerModel:{valid:x.yes,invalid:x.no}};}
 function generate(t,u,d,s,v=0){if(!t||t.generatorKey!==key||t.sourceVerified!==true||t.reviewLocked!==false)return null;if(!Number.isSafeInteger(v)||v<0)throw Error("변형 오류");const i=v%pools.length;return {...build(i,d),sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:i,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${i}`,variantProvenance:"synthetic-source-structure",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-three-side-inequalities"};}
 function install(target){const g=target?.HSE_GENERATORS;if(!g||typeof g.generatorKey!=="function"||typeof g.generate!=="function")return false;if(g.__source52U3P27M2Installed)return true;const oldKey=g.generatorKey.bind(g),oldGenerate=g.generate.bind(g),matches=t=>t?.id===id||t?.sourceItemId===id||t?.generatorKey===key;g.generatorKey=t=>matches(t)?(t.sourceVerified===true&&t.reviewLocked===false&&t.generatorKey===key?key:""):oldKey(t);g.generate=(t,u,d,s,v=0)=>matches(t)?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(g.names)&&!g.names.includes(key))g.names.push(key);Object.defineProperty(g,"__source52U3P27M2Installed",{value:true});return true;}
 return Object.freeze({id,key,pools,derive,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U3_P27_M4=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
 "use strict";
 const id="5-2-u3-e2-mission-4",key="source52TriangleDistinctNaturalSideSyntheticPage27Mission4";
 const pools=Object.freeze([{a:9,b:5},{a:11,b:7},{a:13,b:8}].map(Object.freeze));
 function derive(i){const p=pools[i];if(!p)throw Error("검수된 변형이 아닙니다");const lower=p.a-p.b,upper=p.a+p.b,all=[];for(let n=lower+1;n<upper;n++)all.push(n);const excluded=all.filter(n=>n===p.a||n===p.b),yes=all.filter(n=>n!==p.a&&n!==p.b);return {...p,lower,upper,all,excluded,yes,count:yes.length};}
 function build(i,d=0){if(![-1,0,1].includes(d))throw Error("난이도 오류");const p=derive(i);return {prompt:`<div class="u3e2m4" data-source-item-id="${id}" data-pool-index="${i}"><p>세 변의 길이가 ${p.a}cm, ${p.b}cm, □cm인 삼각형이 있습니다. □에 들어갈 수 있는 자연수는 모두 몇 개인가요? 단, 세 변의 길이는 모두 다릅니다.</p></div>`,answer:`${p.count}개`,solution:`<span class="source52-u2-solution" data-source-answer="${id}"><span class="source52-u2-step">나머지 한 변은 두 변의 차보다 크고 합보다 작아야 하므로 ${p.lower}cm보다 크고 ${p.upper}cm보다 작습니다. 경계값과 같은 경우에는 삼각형이 되지 않습니다.</span><span class="source52-u2-step">이 범위의 자연수는 ${p.all.join(", ")}입니다. 세 변의 길이가 모두 달라야 하므로 이미 주어진 수 ${p.excluded.join(", ")}는 제외합니다.</span><span class="source52-u2-step">남은 수는 ${p.yes.join(", ")}이므로 모두 ${p.count}개입니다.</span></span>`,answerVisual:"",answerVisualRequired:false,answerVisualStatus:"not-required",sourceValuesExcluded:true,answerModel:{valid:p.yes}};}
 function generate(t,u,d,s,v=0){if(!t||t.generatorKey!==key||t.sourceVerified!==true||t.reviewLocked!==false)return null;if(!Number.isSafeInteger(v)||v<0)throw Error("변형 오류");const i=v%pools.length;return {...build(i,d),sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:i,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${i}`,variantProvenance:"synthetic-source-structure",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-distinct-natural-side-enumeration"};}
 function install(target){const g=target?.HSE_GENERATORS;if(!g||typeof g.generatorKey!=="function"||typeof g.generate!=="function")return false;if(g.__source52U3P27M4Installed)return true;const oldKey=g.generatorKey.bind(g),oldGenerate=g.generate.bind(g),matches=t=>t?.id===id||t?.sourceItemId===id||t?.generatorKey===key;g.generatorKey=t=>matches(t)?(t.sourceVerified===true&&t.reviewLocked===false&&t.generatorKey===key?key:""):oldKey(t);g.generate=(t,u,d,s,v=0)=>matches(t)?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(g.names)&&!g.names.includes(key))g.names.push(key);Object.defineProperty(g,"__source52U3P27M4Installed",{value:true});return true;}
 return Object.freeze({id,key,pools,derive,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U3_MISSION1=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u3-e1-mission-1",key="source52TriangleOrderSyntheticPage25Mission1";
  const pools=Object.freeze([{base:6,side:4,angle:50,order:[4,2,1,3]},{base:8,side:5,angle:45,order:[1,3,4,2]},{base:9,side:6,angle:55,order:[3,4,2,1]}].map(Object.freeze));
  function derive(i){const p=pools[i];if(!p)throw Error("변형 오류");const a={x:22,y:94},b={x:162,y:94},length=140*p.side/p.base,r=p.angle*Math.PI/180,c={x:a.x+length*Math.cos(r),y:a.y-length*Math.sin(r)};if(c.y<10||new Set(p.order).size!==4)throw Error("그림 범위 오류");return {...p,a,b,c,length,answer:p.order.join(', ')};}
  const round=n=>Number(n.toFixed(2));
  function panel(p,stage,index,answer){const {a,b,c}=p,offsetX=(index%2)*196,offsetY=Math.floor(index/2)*132,r=p.angle*Math.PI/180,arcX=a.x+20*Math.cos(r),arcY=a.y-20*Math.sin(r),line=(x1,y1,x2,y2)=>`<line x1="${round(x1)}" y1="${round(y1)}" x2="${round(x2)}" y2="${round(y2)}"/>`;let drawing=line(a.x,a.y,b.x,b.y)+`<text x="82" y="115" text-anchor="middle">${p.base}cm</text>`;if(stage>=2)drawing+=line(a.x,a.y,a.x+(stage===4?1:1.1)*(c.x-a.x),a.y+(stage===4?1:1.1)*(c.y-a.y))+`<path d="M${a.x+20} ${a.y} A20 20 0 0 0 ${round(arcX)} ${round(arcY)}" fill="none"/><text x="${a.x+25}" y="${a.y-9}">${p.angle}°</text>`;if(stage>=3){const mx=(a.x+c.x)/2,my=(a.y+c.y)/2,nx=-Math.sin(r),ny=-Math.cos(r);drawing+=`<circle cx="${round(c.x)}" cy="${round(c.y)}" r="2.5" fill="currentColor"/><path class="dimension-arc" d="M${round(a.x)} ${round(a.y)} Q${round(mx+nx*20)} ${round(my+ny*20)} ${round(c.x)} ${round(c.y)}" style="fill:none;stroke-width:1px;stroke-dasharray:4 3"/><text x="${round(mx+nx*13)}" y="${round(my+ny*13)}" text-anchor="end">${p.side}cm</text>`;}if(stage===4)drawing+=line(c.x,c.y,b.x,b.y);return `<g transform="translate(${offsetX} ${offsetY})"><rect x="0" y="0" width="188" height="124" fill="none"/><rect x="5" y="5" width="24" height="22" fill="none"/>${answer?`<text x="17" y="22" text-anchor="middle">${stage}</text>`:''}<g class="u3m1-drawing">${drawing}</g></g>`;}
  function figure(p,answer=false){return `<svg class="u3m1-figure" viewBox="0 0 392 256" role="img" aria-label="삼각형을 그리는 네 그림이 배열된 표${answer?', 각 그림의 작도 순서 표시':''}" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="1.6">${p.order.map((stage,i)=>panel(p,stage,i,answer)).join('')}</g></svg>`;}
  function build(i,d=0){if(![-1,0,1].includes(d))throw Error("난이도 오류");const p=derive(i);return {prompt:`<div class="u3m1" data-source-item-id="${id}" data-pool-index="${i}"><p>두 변이 각각 ${p.base}cm, ${p.side}cm이고 그 사이 각이 ${p.angle}°인 삼각형을 그리려고 합니다. 네 그림의 빈칸에 그리는 순서대로 번호를 쓰세요.</p>${figure(p)}</div>`,answer:p.answer,solution:`<span class="source52-u2-solution" data-source-answer="${id}"><span class="source52-u2-step">먼저 ${p.base}cm 선분을 긋습니다.</span><span class="source52-u2-step">한 끝점에서 선분과 ${p.angle}°를 이루는 반직선을 긋습니다.</span><span class="source52-u2-step">반직선 위에 ${p.side}cm인 점을 표시하고, 선분의 다른 끝점과 연결합니다.</span><span class="source52-u2-step">그림에 쓰는 번호는 차례대로 ${p.answer}입니다.</span></span>`,answerVisual:figure(p,true),answerVisualRequired:true,answerVisualStatus:"verified-reconstruction",answerModel:{order:p.order,points:{a:p.a,b:p.b,c:p.c}},sourceValuesExcluded:true};}
  function generate(t,u,d,s,v=0){if(!t||t.generatorKey!==key||t.sourceVerified!==true||t.reviewLocked!==false)return null;if(!Number.isSafeInteger(v)||v<0)throw Error("변형 오류");const i=v%pools.length;return {...build(i,d),sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:i,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${i}`,variantProvenance:"synthetic-source-structure",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-coordinate-construction-order"};}
  function install(target){const g=target?.HSE_GENERATORS;if(!g||typeof g.generatorKey!=="function"||typeof g.generate!=="function")return false;if(g.__source52U3Mission1Installed)return true;const oldKey=g.generatorKey.bind(g),oldGenerate=g.generate.bind(g),matches=t=>t?.id===id||t?.sourceItemId===id||t?.generatorKey===key;g.generatorKey=t=>matches(t)?(t.sourceVerified===true&&t.reviewLocked===false&&t.generatorKey===key?key:""):oldKey(t);g.generate=(t,u,d,s,v=0)=>matches(t)?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(g.names)&&!g.names.includes(key))g.names.push(key);Object.defineProperty(g,"__source52U3Mission1Installed",{value:true});return true;}
  return Object.freeze({id,key,pools,derive,panel,figure,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U3_EXAMPLE14=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u3-e1-example-4",key="source52QuadrilateralExtraConditionSyntheticPage24Example4";
  const pools=Object.freeze([{a:9.5,b:3,c:10,order:[0,1,2,3,4]},{a:11.5,b:5,c:12,order:[4,2,0,3,1]},{a:14.5,b:5,c:15,order:[3,4,1,2,0]}].map(Object.freeze));
  const marks=["①","②","③","④","⑤"],choices=["변 ㄱㄴ의 길이","대각선 ㄱㄷ의 길이","각 ㄴㄱㄹ의 크기","각 ㄱㄹㄷ의 크기","각 ㄱㄴㄷ의 크기"];
  const cross=(a,b,c)=>(b.x-a.x)*(c.y-b.y)-(b.y-a.y)*(c.x-b.x);
  function derive(i){const p=pools[i];if(!p)throw Error("변형 오류");const D={x:0,y:0},R={x:p.b,y:0},N={x:0,y:p.c},diag=Math.hypot(p.b,p.c),disc=4*p.a*p.a-3*diag*diag;if(!(p.a<p.c&&disc>0))throw Error("유일성 또는 반례 조건 오류");const roots=[(diag-Math.sqrt(disc))/2,(diag+Math.sqrt(disc))/2],ray=Math.atan2(-p.c,p.b)+Math.PI/3,examples=roots.map(t=>({x:t*Math.cos(ray),y:p.c+t*Math.sin(ray)}));for(const G of examples){if(!(roots[0]>0&&[cross(G,R,D),cross(R,D,N),cross(D,N,G),cross(N,G,R)].every(t=>t<0)))throw Error("반례가 볼록 사각형이 아닙니다");if(Math.abs(Math.hypot(G.x-R.x,G.y-R.y)-p.a)>1e-8)throw Error("반례 변 길이 오류")}
    const G={x:p.b+p.a/2,y:p.a*Math.sqrt(3)/2},answer=p.order.map((x,n)=>x===0||x===1||x===3?marks[n]:null).filter(Boolean).join(", ");return {...p,D,R,N,G,diag,roots,examples,answer};}
  function figure(p){const pts=[p.G,p.R,p.D,p.N],minX=Math.min(...pts.map(q=>q.x)),maxX=Math.max(...pts.map(q=>q.x)),minY=Math.min(...pts.map(q=>q.y)),maxY=Math.max(...pts.map(q=>q.y)),scale=Math.min(250/(maxX-minX),190/(maxY-minY)),project=q=>({x:35+(q.x-minX)*scale,y:220-(q.y-minY)*scale}),[g,r,d,n]=pts.map(project),f=q=>`${q.x.toFixed(1)},${q.y.toFixed(1)}`;return `<svg class="u3ex14-figure" viewBox="0 0 340 270" role="img" aria-label="사각형 ㄱㄹㄷㄴ, 각 ㄴㄷㄹ은 직각" xmlns="http://www.w3.org/2000/svg"><polygon points="${[g,r,d,n].map(f).join(' ')}" fill="none" stroke="currentColor" stroke-width="2"/><path d="M${d.x} ${d.y-14} h14 v14" fill="none" stroke="currentColor"/><text x="${g.x+4}" y="${g.y-5}">ㄱ</text><text x="${r.x+5}" y="${r.y+18}">ㄹ</text><text x="${d.x-20}" y="${d.y+18}">ㄷ</text><text x="${n.x-20}" y="${n.y-5}">ㄴ</text><text x="${(g.x+r.x)/2+8}" y="${(g.y+r.y)/2}">${p.a}cm</text><text x="${(d.x+r.x)/2}" y="${d.y+22}">${p.b}cm</text><text x="${d.x+5}" y="${(d.y+n.y)/2}">${p.c}cm</text></svg>`;}
  function build(i,difficulty=0){if(![-1,0,1].includes(difficulty))throw Error("난이도 오류");const p=derive(i),mark=n=>marks[p.order.indexOf(n)],angle=(Math.PI/3+Math.atan2(p.b,p.c))*180/Math.PI,round=n=>Number(n.toFixed(2));const prompt=`<div class="u3ex14" data-source-item-id="${id}" data-pool-index="${i}"><p>그림의 주어진 세 변과 직각에 어떤 조건 하나를 더 알면 삼각형의 합동 조건으로 볼록한 사각형이 하나로 정해지는 것을 모두 고르세요. 그림은 모양만 나타낸 것입니다.</p>${figure(p)}<ol>${p.order.map(n=>`<li>${choices[n]}</li>`).join('')}</ol></div>`;const solution=`<span class="source52-u2-solution" data-source-answer="${id}"><span class="source52-u2-step">먼저 직각을 낀 두 변으로 삼각형 ㄴㄷㄹ이 정해지므로 대각선 ㄴㄹ도 정해집니다.</span><span class="source52-u2-step">${mark(0)}은 삼각형 ㄱㄴㄹ의 세 변이 정해집니다. ${mark(1)}은 삼각형 ㄱㄷㄹ의 세 변이 정해지고, 두 변 ㄱㄷ, ㄴㄷ과 그 사이의 각 ㄱㄷㄴ(90°에서 각 ㄱㄷㄹ을 뺀 각)으로 삼각형 ㄱㄴㄷ도 정해집니다.</span><span class="source52-u2-step">${mark(3)}에서는 삼각형 ㄱㄹㄷ의 두 변 ㄱㄹ, ㄹㄷ과 그 사이 각 ㄱㄹㄷ이 정해집니다. 그러면 ㄱㄷ과 각 ㄱㄷㄴ도 정해져 삼각형 ㄱㄴㄷ을 두 변과 그 끼인각으로 그릴 수 있습니다.</span><span class="source52-u2-step">${mark(2)}의 각 ㄴㄱㄹ은 삼각형 ㄱㄴㄹ에서 아는 두 변 ㄱㄹ, ㄴㄹ 사이의 각이 아니고, ${mark(4)}의 각 ㄱㄴㄷ도 아는 두 변 사이의 각이 아니므로 합동 조건(세 변, 두 변과 그 끼인각, 한 변과 양 끝 각)에 맞지 않습니다. 예를 들어 각 ㄱㄴㄷ을 약 ${round(angle)}°로 잡으면 ㄱㄴ이 약 ${round(p.roots[0])}cm 또는 ${round(p.roots[1])}cm인 서로 다른 볼록 사각형이 생깁니다. 따라서 답은 ${p.answer}입니다.</span></span>`;return {prompt,answer:p.answer,solution,answerVisual:"",answerVisualRequired:false,answerVisualStatus:"not-required",answerModel:{order:p.order,roots:p.roots},sourceValuesExcluded:true};}
  function generate(t,u,d,s,v=0){if(!t||t.generatorKey!==key||t.sourceVerified!==true||t.reviewLocked!==false)return null;if(!Number.isSafeInteger(v)||v<0)throw Error("변형 오류");let i=v%pools.length;return {...build(i,d),sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:i,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${i}`,variantProvenance:"synthetic-source-structure",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-convex-coordinate-counterexamples"};}
  function install(target){const g=target?.HSE_GENERATORS;if(!g||typeof g.generatorKey!=="function"||typeof g.generate!=="function")return false;if(g.__source52U3Example14Installed)return true;const oldKey=g.generatorKey.bind(g),oldGenerate=g.generate.bind(g),matches=t=>t?.id===id||t?.sourceItemId===id||t?.generatorKey===key;g.generatorKey=t=>matches(t)?(t.sourceVerified===true&&t.reviewLocked===false&&t.generatorKey===key?key:""):oldKey(t);g.generate=(t,u,d,s,v=0)=>matches(t)?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(g.names)&&!g.names.includes(key))g.names.push(key);Object.defineProperty(g,"__source52U3Example14Installed",{value:true});return true;}
  return Object.freeze({id,key,pools,derive,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U3_EXAMPLE13=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u3-e1-example-3",key="source52TriangleExtraConditionSyntheticPage24Example3";
  const pools=Object.freeze([
    Object.freeze({base:6,angle:30,opposite:4.5,order:[0,1,2,3]}),
    Object.freeze({base:7,angle:40,opposite:5.5,order:[1,3,0,2]}),
    Object.freeze({base:8,angle:50,opposite:7,order:[3,2,1,0]})
  ]);
  const marks=["①","②","③","④"],choices=["변 ㄱㄷ의 길이","변 ㄴㄷ의 길이","각 ㄱㄴㄷ의 크기","각 ㄱㄷㄴ의 크기"];
  function derive(index){const p=pools[index];if(!p)throw Error("검수된 변형이 아닙니다.");const radians=p.angle*Math.PI/180,projection=p.base*Math.cos(radians),height=p.base*Math.sin(radians),delta=p.opposite*p.opposite-height*height;if(!(delta>0))throw Error("반례의 두 교점이 없습니다.");const roots=[projection-Math.sqrt(delta),projection+Math.sqrt(delta)];if(!(roots[0]>0&&roots[1]>roots[0]))throw Error("반례 교점이 반직선 위의 서로 다른 점이 아닙니다.");return {...p,roots,answer:p.order.map((x,i)=>x!==1?marks[i]:null).filter(Boolean).join(", ")};}
  function figure(p){const a=[38,215],b=[278,215],length=180,c=[a[0]+length*Math.cos(p.angle*Math.PI/180),a[1]-length*Math.sin(p.angle*Math.PI/180)];return `<svg class="u3ex13-figure" viewBox="0 0 325 260" role="img" aria-label="삼각형 ㄱㄴㄷ. 변 ㄱㄴ ${p.base}센티미터, 각 ㄴㄱㄷ ${p.angle}도" xmlns="http://www.w3.org/2000/svg"><path d="M${a} L${b} L${c} Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M68 215 A30 30 0 0 0 ${a[0]+30*Math.cos(p.angle*Math.PI/180)} ${a[1]-30*Math.sin(p.angle*Math.PI/180)}" fill="none" stroke="currentColor"/><text x="15" y="233">ㄱ</text><text x="283" y="233">ㄴ</text><text x="${c[0]+5}" y="${c[1]-8}">ㄷ</text><text x="130" y="244">${p.base}cm</text><text x="73" y="205">${p.angle}°</text></svg>`}
  function build(index,difficulty=0){if(![-1,0,1].includes(difficulty))throw Error("난이도 오류");const p=derive(index),mark=choice=>marks[p.order.indexOf(choice)],opts=p.order.map(i=>`<li>${choices[i]}</li>`).join("");const prompt=`<div class="u3ex13" data-source-item-id="${id}" data-pool-index="${index}"><p>주어진 한 변과 한 각에 어떤 조건을 더 알면 삼각형이 항상 하나로 정해지는지 모두 고르세요. 그림은 모양만 나타낸 것입니다.</p>${figure(p)}<ol>${opts}</ol></div>`;const solution=`<span class="source52-u2-solution" data-source-answer="${id}"><span class="source52-u2-step">${mark(0)}은 두 변과 그 사이 각이 주어져 한 가지입니다.</span><span class="source52-u2-step">${mark(2)}와 ${mark(3)}은 한 변과 두 각이 주어져 한 가지입니다.</span><span class="source52-u2-step">${mark(1)}만으로는 항상 한 가지로 정해지지 않습니다. 예를 들어 ㄴ을 중심으로 반지름 ${p.opposite}cm인 원을 그리면 ㄱ에서 ${p.angle}°로 그은 반직선과 두 점에서 만나 서로 다른 삼각형이 생깁니다.</span></span>`;return {prompt,answer:p.answer,solution,answerVisual:"",answerVisualRequired:false,answerVisualStatus:"not-required",answerModel:{order:p.order,roots:p.roots},sourceValuesExcluded:true};}
  function generate(t,u,d,s,v=0){if(!t||t.generatorKey!==key||t.sourceVerified!==true||t.reviewLocked!==false)return null;if(!Number.isSafeInteger(v)||v<0)throw Error("변형 오류");const i=v%pools.length;return {...build(i,d),sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:i,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${i}`,variantProvenance:"synthetic-source-structure",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-line-circle-intersections"};}
  function install(target){const g=target?.HSE_GENERATORS;if(!g||typeof g.generatorKey!=="function"||typeof g.generate!=="function")return false;if(g.__source52U3Example13Installed)return true;const oldKey=g.generatorKey.bind(g),oldGenerate=g.generate.bind(g),matches=t=>t?.id===id||t?.sourceItemId===id||t?.generatorKey===key;g.generatorKey=t=>matches(t)?(t.sourceVerified===true&&t.reviewLocked===false&&t.generatorKey===key?key:""):oldKey(t);g.generate=(t,u,d,s,v=0)=>matches(t)?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(g.names)&&!g.names.includes(key))g.names.push(key);Object.defineProperty(g,"__source52U3Example13Installed",{value:true});return true;}
  return Object.freeze({id,key,pools,derive,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U3_PAGE24_EXPLORATION1=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u3-e1-exploration",key="source52U3Page24Exploration1",uniqueCases=Object.freeze([3,5,6]);
  const pools=Object.freeze([
    Object.freeze([
      Object.freeze({kind:"one-side-two-angles",side:6,angles:[35,55]}),Object.freeze({kind:"aaa",angles:[45,60,75]}),Object.freeze({kind:"sss",sides:[5,7,8]}),Object.freeze({kind:"ssa",angle:45,opposite:5,adjacent:6}),Object.freeze({kind:"sas",sides:[6,8],angle:60}),Object.freeze({kind:"asa",side:7,angles:[50,65]})
    ]),
    Object.freeze([
      Object.freeze({kind:"one-side-two-angles",side:8,angles:[40,50]}),Object.freeze({kind:"aaa",angles:[40,60,80]}),Object.freeze({kind:"sss",sides:[6,8,10]}),Object.freeze({kind:"ssa",angle:55,opposite:5,adjacent:6}),Object.freeze({kind:"sas",sides:[6,9],angle:70}),Object.freeze({kind:"asa",side:8,angles:[40,55]})
    ]),
    Object.freeze([
      Object.freeze({kind:"one-side-two-angles",side:7,angles:[35,65]}),Object.freeze({kind:"aaa",angles:[30,70,80]}),Object.freeze({kind:"sss",sides:[7,9,10]}),Object.freeze({kind:"ssa",angle:40,opposite:5,adjacent:6}),Object.freeze({kind:"sas",sides:[5,9],angle:80}),Object.freeze({kind:"asa",side:9,angles:[50,60]})
    ])
  ]);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const near=(n,d=1)=>Number((n/d).toFixed(1)),sssInequality=sides=>{const [a,b,c]=[...sides].sort((x,y)=>x-y);return`${a}+${b}>${c}`};
  function validatePool(items){if(!Array.isArray(items)||items.length!==6)throw new Error("여섯 조건이 모두 있어야 합니다.");const [one,aaa,sss,ssa,sas,asa]=items;if(one.kind!=="one-side-two-angles"||!(one.side>0)||one.angles.length!==2||one.angles[0]<=0||one.angles[1]<=0||one.angles[0]+one.angles[1]>=180)throw new Error("첫 번째 한 변·두 각 조건을 확인하세요.");if(aaa.kind!=="aaa"||aaa.angles.length!==3||aaa.angles.some(x=>x<=0)||aaa.angles.reduce((a,b)=>a+b,0)!==180)throw new Error("두 번째 세 각 조건을 확인하세요.");if(sss.kind!=="sss"||sss.sides.length!==3||sss.sides.some(x=>x<=0)||Math.max(...sss.sides)>=sss.sides.reduce((a,b)=>a+b,0)-Math.max(...sss.sides))throw new Error("세 번째 변 길이는 비퇴화 삼각형이어야 합니다.");if(ssa.kind!=="ssa"||!(ssa.angle>0&&ssa.angle<90&&ssa.opposite>0&&ssa.adjacent>0))throw new Error("네 번째 SSA 조건을 확인하세요.");const ratio=ssa.adjacent*Math.sin(ssa.angle*Math.PI/180)/ssa.opposite;if(!(ratio>0&&ratio<1))throw new Error("SSA 조건의 사인값이 두 해 범위가 아닙니다.");const alt=180-Math.asin(ratio)*180/Math.PI;if(!(alt<180-ssa.angle))throw new Error("SSA 두 번째 해의 나머지 각이 양수가 아닙니다.");if(sas.kind!=="sas"||sas.sides.length!==2||sas.sides.some(x=>x<=0)||!(sas.angle>0&&sas.angle<180))throw new Error("다섯 번째 SAS 조건을 확인하세요.");if(asa.kind!=="asa"||!(asa.side>0)||asa.angles.length!==2||asa.angles.some(x=>x<=0)||asa.angles.reduce((a,b)=>a+b,0)>=180)throw new Error("여섯 번째 ASA 조건을 확인하세요.");return Object.freeze({items,ssaRatio:ratio,ssaAngles:Object.freeze([Math.asin(ratio)*180/Math.PI,180-Math.asin(ratio)*180/Math.PI]),answer:uniqueCases})}
  const derive=index=>validatePool(pools[index]);
  function listText(item,index){switch(item.kind){case"one-side-two-angles":return`한 변의 길이는 ${item.side}cm, 두 내각의 크기는 각각 ${item.angles[0]}°, ${item.angles[1]}°인 삼각형`;case"aaa":return`세 내각의 크기가 각각 ${item.angles[0]}°, ${item.angles[1]}°, ${item.angles[2]}°인 삼각형`;case"sss":return`(변 ㄱㄴ)=${item.sides[0]}cm, (변 ㄴㄷ)=${item.sides[1]}cm, (변 ㄷㄱ)=${item.sides[2]}cm인 삼각형 ㄱㄴㄷ`;case"ssa":return`(변 ㄴㄷ)=${item.adjacent}cm, (변 ㄷㄱ)=${item.opposite}cm, (각 ㄱㄴㄷ)=${item.angle}°인 삼각형 ㄱㄴㄷ`;case"sas":return`(변 ㄱㄴ)=${item.sides[0]}cm, (변 ㄴㄷ)=${item.sides[1]}cm, (각 ㄱㄴㄷ)=${item.angle}°인 삼각형 ㄱㄴㄷ`;case"asa":return`(변 ㄴㄷ)=${item.side}cm, (각 ㄱㄴㄷ)=${item.angles[0]}°, (각 ㄱㄷㄴ)=${item.angles[1]}°인 삼각형 ㄱㄴㄷ`;default:throw new Error(`unknown case ${index}`)}}
  function solutionLines(model,difficulty){
    const [one,aaa,sss,ssa,sas,asa]=model.items,[a,b]=one.angles,third=180-a-b,remaining=180-asa.angles[0]-asa.angles[1];
    const compass=`④는 먼저 ㄴㄷ을 ${ssa.adjacent}cm로 그리고, ㄴ에서 ㄴㄷ과 ${ssa.angle}°를 이루는 반직선을 그립니다. ㄷ을 중심으로 반지름 ${ssa.opposite}cm인 원을 그리면 반직선과 두 점에서 만납니다. 두 점을 각각 ㄱ으로 잡으면 주어진 조건을 만족하는 서로 다른 삼각형 두 개가 됩니다.`;
    if(difficulty<0)return[`①은 세 각이 ${a}°·${b}°·${third}°로 정해져도 ${one.side}cm인 변이 어느 각의 맞은편인지에 따라 크기가 달라집니다. ②는 세 각만 있어 삼각형 크기가 정해지지 않습니다.`,`③은 ${sssInequality(sss.sides)}이고 세 변의 길이가 정해져 한 가지입니다. ${compass}`,`⑤는 두 변과 그 사이의 각, ⑥은 한 변과 양 끝의 두 각이 정해져 각각 한 가지입니다. 따라서 답은 ③·⑤·⑥입니다.`];
    if(difficulty===0)return[`①: ${one.side}cm인 변이 ${a}°·${b}°·${third}° 중 어느 각의 맞은편인지 정하지 않아 서로 합동이 아닌 세 삼각형이 가능합니다. ②: ${aaa.angles.join("°·")}°는 모양은 정하지만 크기는 정하지 못합니다.`,`③: ${sssInequality(sss.sides)}이고 세 변이 정해져 한 가지입니다. ${compass}`,`⑤: 두 변과 그 사이의 각이 정해져 한 가지입니다. ⑥: 한 변과 양 끝의 두 각이 정해져 한 가지이며 남은 각은 ${remaining}°입니다. 답은 ③·⑤·⑥입니다.`];
    return [`①은 ${one.side}cm인 변의 위치가 빠져 있고, ②는 각만 주어져 크기가 정해지지 않습니다.`,`③은 ${sssInequality(sss.sides)}이고 세 변의 길이로 한 가지가 정해집니다. ${compass}`,`⑤는 두 변과 그 사이의 각, ⑥은 한 변과 양 끝의 두 각으로 각각 한 가지가 정해집니다. 답은 ③·⑤·⑥입니다.`];
  }
  const orders=Object.freeze([[0,1,2,3,4,5],[2,4,0,5,1,3],[5,3,1,2,0,4]].map(Object.freeze));
  const marks=["①","②","③","④","⑤","⑥"];
  function build(index,difficulty){
    if(!Number.isSafeInteger(index)||index<0||index>=pools.length||![-1,0,1].includes(difficulty))throw new Error("검증된 변형과 난이도를 확인하세요.");
    const model=derive(index),order=orders[index],conditions=order.map(i=>listText(model.items[i],i));
    const selected=order.map((i,pos)=>uniqueCases.includes(i+1)?pos+1:null).filter(x=>x!==null);
    const answer=selected.map(i=>marks[i-1]).join(", ");
    const mapping=marks.map((_,old)=>marks[order.indexOf(old)]);
    const lines=solutionLines(model,difficulty).map(line=>line.replace(/[①②③④⑤⑥]/g,c=>mapping[marks.indexOf(c)]));
    return Object.freeze({prompt:`<div class="source52-p24e1-question"><p>자와 각도기, 컴퍼스를 사용하여 다음 각 조건에 맞는 삼각형을 그려 보세요. 이때, 한 가지 모양만 그려지는 경우를 모두 고르세요. (단, 돌리거나 뒤집었을 때 같은 모양은 한 가지로 생각합니다.)</p><ol>${conditions.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div>`,answer,solution:`<span class="source52-u2-solution" data-source-answer="${id}">${lines.map((line,i)=>`<span class="source52-u2-step">${i+1}. ${esc(line)}</span>`).join("")}</span>`,answerVisual:"",answerVisualRequired:false,answerVisualStatus:"not-required",questionModel:Object.freeze({kind:"unique-congruent-triangle-condition-set",uniqueCases:[...selected],cases:order.map(i=>model.items[i])}),answerModel:Object.freeze({uniqueCases:[...selected],ssaAngles:[...model.ssaAngles]}),sourceValuesExcluded:true});
  }
  function generate(type,u,d,s,variant=0){if(!(type?.sourceItemId===id||type?.id===id||type?.generatorKey===key)||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",difficultyDesign:["guided-six-case-classification","standard-congruence-criteria-and-ssa-check","efficient-invariance-proof-for-all-six-cases"][d+1],reasoningSteps:3,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; PDF p.20 / printed p.24 Exploration 1; focused source crop + Apple Vision OCR + independent SSS/SAS/ASA and SSA classification",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-six-case-triangle-congruence-classification"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U3Page24Exploration1Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.sourceVerified===true&&t.reviewLocked===false?t.generatorKey:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U3Page24Exploration1Installed",{value:true});return true}
  return Object.freeze({id,key,uniqueCases,pools,validatePool,derive,listText,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U4_PAGE45_MISSION6=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u4-e2-mission-6",key="source52OneDecimalFactorAndProductRangeCountPage45Mission6";
  const pools=Object.freeze([
    Object.freeze({factorTenths:35,lowerProduct:4,upperProduct:8}),
    Object.freeze({factorTenths:15,lowerProduct:2,upperProduct:7}),
    Object.freeze({factorTenths:45,lowerProduct:7,upperProduct:15}),
    Object.freeze({factorTenths:25,lowerProduct:4,upperProduct:9}),
    Object.freeze({factorTenths:55,lowerProduct:5,upperProduct:14}),
    Object.freeze({factorTenths:65,lowerProduct:6,upperProduct:16}),
    Object.freeze({factorTenths:75,lowerProduct:7,upperProduct:18}),
    Object.freeze({factorTenths:85,lowerProduct:10,upperProduct:20}),
    Object.freeze({factorTenths:95,lowerProduct:8,upperProduct:21})
  ]);
  const fmtScaled=(value,scale)=>{const whole=Math.floor(value/scale),rem=value%scale;if(!rem)return String(whole);return `${whole}.${String(rem).padStart(String(scale).length-1,"0").replace(/0+$/g,"")}`;};
  const fmtTenths=value=>fmtScaled(value,10),fmtHundredths=value=>fmtScaled(value,100);
  function enumerate(pool){
    if(!pool||![pool.factorTenths,pool.lowerProduct,pool.upperProduct].every(Number.isSafeInteger)||pool.factorTenths<=0||pool.lowerProduct<0||pool.lowerProduct>=pool.upperProduct)throw new TypeError("확인된 한 자리 소수와 범위만 사용할 수 있습니다.");
    const candidates=[];
    for(let n=1;n<=99;n++){
      const productHundredths=pool.factorTenths*n;
      if(n%10===0)continue;
      if(productHundredths<=pool.lowerProduct*100||productHundredths>=pool.upperProduct*100)continue;
      if(productHundredths%10!==0||productHundredths%100===0)continue;
      candidates.push(Object.freeze({n,xTenths:n,productHundredths,x:fmtTenths(n),product:fmtHundredths(productHundredths)}));
    }
    return Object.freeze(candidates);
  }
  function build(poolIndex=0,difficultyOffset=0){
    if(!Number.isSafeInteger(poolIndex)||poolIndex<0||poolIndex>=pools.length)throw new RangeError("확인된 수치 묶음만 사용할 수 있습니다.");
    if(![-1,0,1].includes(difficultyOffset))throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
    const pool=pools[poolIndex],factor=fmtTenths(pool.factorTenths),low=String(pool.lowerProduct),high=String(pool.upperProduct),candidates=enumerate(pool),xs=candidates.map(item=>item.x),products=candidates.map(item=>item.product),m=pool.factorTenths,nMin=Math.floor(pool.lowerProduct*100/m)+1,nMax=Math.ceil(pool.upperProduct*100/m)-1,ns=candidates.map(item=>item.xTenths);
    const symbol="□", object="□를", subject="□가", topic="□는";
    const prompt=`<div class="source52-u4-p45-m6-question" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>소수 ${factor}에 정수가 아닌 소수 한 자리 수 ${object} 곱하면 ${low}보다 크고 ${high}보다 작은 정수가 아닌 소수 한 자리 수가 됩니다. ${symbol}에 들어갈 수 있는 수는 모두 몇 개인가요?</p></div>`;
    const solution=`<div class="source52-u4-p45-m6-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol><li>□의 10배를 자연수 n이라 하면 곱은 ${m}×n을 100으로 나눈 값입니다. 곱이 ${low}보다 크고 ${high}보다 작으므로 n은 ${nMin}부터 ${nMax}까지 살펴봅니다.</li><li>${subject} 정수가 아니려면 n이 10의 배수가 아니어야 합니다. 곱한 수도 소수 한 자리이고 정수가 아니려면 ${m}n은 10의 배수이되 100의 배수는 아니어야 합니다. 조건을 만족하는 n은 {${ns.join(", ")}}입니다.</li><li>따라서 가능한 ${topic} {${xs.join(", ")}}이고, 곱은 {${products.join(", ")}}입니다. 모두 ${candidates.length}개입니다.</li></ol><p class="source52-u4-p45-m6-answer">답: ${candidates.length}개</p></div>`;
    return Object.freeze({prompt,answer:`${candidates.length}개`,solution,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",difficultyOffset,difficultyLevel:difficultyOffset+1,difficultyRank:difficultyOffset+1,sourceDifficultyRank:1,difficultyDesign:"difficulty-difference-unverified",reasoningSteps:3,sourceStepCount:3,difficultyStepDelta:difficultyOffset,sourceStructurePreserved:true,sourcePdfPage:41,sourcePrintedPage:45,questionModel:{factor,lowerProduct:low,upperProduct:high,inputAndProductMustBeNonIntegerTenths:true},answerModel:{values:xs,products,count:candidates.length},answerVisualRequired:false,answerVisualStatus:"not-required",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"exact-integer-tenths-product-range-enumeration"});
  }
  function belongs(type){return Boolean(type&&(type.id===id||type.sourceItemId===id||type.generatorKey===key));}
  function resolves(type){return Boolean(type&&type.id===id&&type.sourceItemId===id&&type.generatorKey===key&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type))return null;if(!Number.isSafeInteger(variant)||variant<0)throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");return build(variant%pools.length,[-1,0,1].includes(difficulty)?difficulty:0);}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52U4Page45Mission6Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?key:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(key))bank.names.push(key);Object.defineProperty(bank,"__source52U4Page45Mission6Installed",{value:true});return true;}
  return Object.freeze({id,key,pools,enumerate,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U4_PAGE45_MISSION5=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u4-e2-mission-5",key="source52TwoDecimalsPointOmissionPairProductPage45Mission5";
  const pools=Object.freeze([
    Object.freeze({aHundredths:432,bHundredths:215}),
    Object.freeze({aHundredths:826,bHundredths:347}),
    Object.freeze({aHundredths:684,bHundredths:129}),
    Object.freeze({aHundredths:537,bHundredths:246}),
    Object.freeze({aHundredths:328,bHundredths:417}),
    Object.freeze({aHundredths:739,bHundredths:126}),
    Object.freeze({aHundredths:624,bHundredths:385}),
    Object.freeze({aHundredths:817,bHundredths:293}),
    Object.freeze({aHundredths:456,bHundredths:638})
  ]);
  const fmtScaled=(value,scale)=>{const whole=Math.floor(value/scale),rem=value%scale;if(!rem)return String(whole);return `${whole}.${String(rem).padStart(String(scale).length-1,"0").replace(/0+$/g,"")}`;};
  const fmtCents=value=>fmtScaled(value,100),esc=value=>String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  function calculate(pool){
    if(!pool||![pool.aHundredths,pool.bHundredths].every(Number.isSafeInteger)||pool.aHundredths<=0||pool.bHundredths<=0)throw new TypeError("확인된 두 소수 조건만 사용할 수 있습니다.");
    if(pool.aHundredths===pool.bHundredths)throw new RangeError("서로 다른 두 수를 사용해야 합니다.");
    const sumHundredths=pool.aHundredths+pool.bHundredths;
    const omittedDifferenceHundredths=100*pool.aHundredths-pool.bHundredths;
    const productNumerator=pool.aHundredths*pool.bHundredths;
    if(![sumHundredths,omittedDifferenceHundredths,productNumerator].every(Number.isSafeInteger))throw new RangeError("계산 범위를 벗어났습니다.");
    const recoveredA=(sumHundredths+omittedDifferenceHundredths)/101;
    if(!Number.isInteger(recoveredA)||recoveredA!==pool.aHundredths)throw new RangeError("두 조건에서 가가 정확한 소수 둘째 자리 수로 정해져야 합니다.");
    const recoveredB=sumHundredths-recoveredA;
    if(recoveredB!==pool.bHundredths)throw new RangeError("두 조건에서 나가 정확한 소수 둘째 자리 수로 정해져야 합니다.");
    return Object.freeze({sumHundredths,omittedDifferenceHundredths,recoveredA,recoveredB,productNumerator,answer:fmtScaled(productNumerator,10000)});
  }
  function build(poolIndex=0,difficultyOffset=0){
    if(!Number.isSafeInteger(poolIndex)||poolIndex<0||poolIndex>=pools.length)throw new RangeError("확인된 수치 묶음만 사용할 수 있습니다.");
    if(![-1,0,1].includes(difficultyOffset))throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
    const pool=pools[poolIndex],r=calculate(pool),a=fmtCents(pool.aHundredths),b=fmtCents(pool.bHundredths),sum=fmtCents(r.sumHundredths),difference=fmtCents(r.omittedDifferenceHundredths),aTimes=fmtScaled(r.recoveredA,100),bTimes=fmtScaled(r.recoveredB,100);
    const prompt=`<div class="source52-u4-p45-m5-question" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>소수 둘째 자리까지 나타낸 두 수 가와 나가 있습니다. 가와 나의 합은 ${sum}입니다. 가에서 나를 뺄 때 가의 소수점을 빠뜨리고 계산했더니 ${difference}가 되었습니다. 가와 나의 곱을 구하세요.</p></div>`;
    const solution=`<div class="source52-u4-p45-m5-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol><li>가의 소수점을 빠뜨린 값은 100가이므로<br>가+나=${sum}, 100가−나=${difference}입니다.</li><li>두 식을 더하면 101가=${sum}+${difference}=${fmtCents(r.sumHundredths+r.omittedDifferenceHundredths)}입니다.<br>따라서 가=${fmtCents(r.sumHundredths+r.omittedDifferenceHundredths)}÷101=${aTimes}, 나=${sum}−${aTimes}=${bTimes}입니다.</li><li>가×나=${aTimes}×${bTimes}=${r.answer}입니다.</li></ol><p class="source52-u4-p45-m5-answer">답: ${r.answer}</p></div>`;
    return Object.freeze({prompt,answer:r.answer,solution,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",difficultyOffset,difficultyLevel:difficultyOffset+1,difficultyRank:difficultyOffset+1,sourceDifficultyRank:1,difficultyDesign:"difficulty-difference-unverified",reasoningSteps:3,sourceStepCount:3,difficultyStepDelta:difficultyOffset,sourceStructurePreserved:true,sourcePdfPage:41,sourcePrintedPage:45,questionModel:{sum,omittedPointDifference:difference,bothHaveHundredths:true},answerModel:{a:aTimes,b:bTimes,product:r.answer},answerVisualRequired:false,answerVisualStatus:"not-required",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"exact-hundredths-linear-equation-and-product"});
  }
  function belongs(type){return Boolean(type&&(type.id===id||type.sourceItemId===id||type.generatorKey===key));}
  function resolves(type){return Boolean(type&&type.id===id&&type.sourceItemId===id&&type.generatorKey===key&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type))return null;if(!Number.isSafeInteger(variant)||variant<0)throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");return build(variant%pools.length,[-1,0,1].includes(difficulty)?difficulty:0);}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52U4Page45Mission5Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?key:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(key))bank.names.push(key);Object.defineProperty(bank,"__source52U4Page45Mission5Installed",{value:true});return true;}
  return Object.freeze({id,key,pools,calculate,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
