
try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U2_PAGE17_MISSION6_SPACING = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const id = "5-2-u2-e2-mission-6-spacing-synthetic";
  const key = "source52U2Page17Mission6Spacing";
  const diametersInHalves = Object.freeze([5, 7, 9]);
  const spacingQuartersByLevel = Object.freeze({"-1":4,"0":2,"1":1});
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  function mixed(n, d) {
    const g = gcd(n, d); n /= g; d /= g;
    const whole = Math.floor(n / d), rest = n % d;
    return rest ? `${whole ? `${whole} ` : ""}${rest}/${d}` : String(whole);
  }
  const math = text => `<span class="math-inline-expression">${text}</span>`;
  function diagram(halfDiameter, spacingQuarters = 2) {
    const diameter = 112, radius = diameter / 2, step = diameter * spacingQuarters / (2 * halfDiameter);
    const left = 26, top = 36, width = diameter + 9 * step, centerY = top + radius;
    const circles = Array.from({ length: 10 }, (_, i) => {
      const x = left + radius + i * step;
      return `<circle cx="${x.toFixed(3)}" cy="${centerY}" r="${radius}" fill="none" stroke="#222" stroke-width="1.4"/>`;
    }).join("");
    return `<svg class="source52-u2-overlap-circles" data-circle-count="10" data-diameter-halves="${halfDiameter}" data-spacing-halves="${spacingQuarters / 2}" data-spacing-quarters="${spacingQuarters}" viewBox="0 0 ${Math.ceil(width + 52)} 184" role="img" aria-label="같은 원 10개가 일정한 중심 간격으로 겹쳐진 직사각형" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;max-width:520px;height:auto;margin:12px auto"><rect x="${left}" y="${top}" width="${width.toFixed(3)}" height="${diameter}" fill="none" stroke="#222" stroke-width="2"/>${circles}</svg>`;
  }
  function build(halfDiameter, level = 0) {
    const spacingQuarters = spacingQuartersByLevel[level];
    if (!Number.isSafeInteger(halfDiameter) || !diametersInHalves.includes(halfDiameter) || !spacingQuarters) throw new Error("검증된 지름과 난도를 선택하세요.");
    const diameter = mixed(halfDiameter, 2), spacing = mixed(spacingQuarters, 4);
    const widthQuarters = 2 * halfDiameter + 9 * spacingQuarters;
    const width = mixed(widthQuarters, 4), answer = mixed(2 * halfDiameter * widthQuarters, 16);
    const prompt = `<div data-source-item-id="${id}"><p>같은 크기의 원 10개가 그림처럼 가로로 일정한 간격으로 겹쳐 있습니다. 각 원은 직사각형의 윗변과 아랫변에 닿고, 맨 왼쪽 원과 맨 오른쪽 원은 각각 직사각형의 왼쪽 변과 오른쪽 변에도 닿습니다. 원의 지름이 ${math(`${diameter}cm`)}이고 이웃한 두 원의 중심 사이 거리가 ${math(`${spacing}cm`)}일 때, 직사각형의 넓이를 구하세요.</p>${diagram(halfDiameter, spacingQuarters)}</div>`;
    const solution = `<div data-source-answer="${id}"><p>원 10개의 중심 사이에는 같은 간격이 9개 있습니다. 직사각형의 세로는 원의 지름인 ${math(`${diameter}cm`)}입니다.</p><p>가로는 원의 지름에 중심 간격 9개를 더한 길이이므로 ${math(`${diameter}+${spacing}×9=${width}cm`)}입니다.</p><p>따라서 직사각형의 넓이는 ${math(`${diameter}×${width}=${answer}cm²`)}입니다.</p></div>`;
    const areaNumerator = spacingQuarters % 2 === 0 ? halfDiameter * (halfDiameter + 9 * spacingQuarters / 2) : 2 * halfDiameter * widthQuarters;
    const areaDenominator = spacingQuarters % 2 === 0 ? 4 : 16;
    return { prompt, solution, answer: `${answer}cm²`, answerModel: { diameterHalves: halfDiameter, spacingHalves: spacingQuarters / 2, spacingQuarters, circleCount: 10, widthHalves: widthQuarters / 2, areaNumerator, areaDenominator }, questionModel: { circleCount: 10, diameterHalves: halfDiameter, spacingHalves: spacingQuarters / 2, spacingQuarters }, answerVisualRequired: false, answerVisualStatus: "not-required" };
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U2Mission6SpacingInstalled) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const belongs = t => t && (t.id === id || t.sourceItemId === id || t.generatorKey === key);
    const valid = t => t && t.id === id && t.sourceItemId === id && t.generatorKey === key && t.reviewLocked === false && t.sourceVerified === true;
    api.generatorKey = t => belongs(t) ? valid(t) ? key : "" : previousKey(t);
    api.generate = (t, unit, level, seed, variant = 0) => {
      if (!belongs(t)) return previousGenerate(t, unit, level, seed, variant);
      if (!valid(t) || !Number.isSafeInteger(variant) || variant < 0 || ![-1, 0, 1].includes(level ?? 0)) return null;
      const poolIndex = variant % diametersInHalves.length;
      return Object.freeze({ ...build(diametersInHalves[poolIndex], level ?? 0), sourceItemId: id, generator: key, variantProvenance: "synthetic-explicit-center-spacing", generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: 3, verifiedVariantTarget: 3, publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-explicit-spacing-geometry" });
    };
    if (Array.isArray(api.names) && !api.names.includes(key)) api.names.push(key);
    Object.defineProperty(api, "__source52U2Mission6SpacingInstalled", { value: true });
    return true;
  }
  return Object.freeze({ id, key, diametersInHalves, spacingQuartersByLevel, mixed, diagram, build, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_U2_P17_MISSION6_ORIGINAL=api;api.install(root)})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const id='5-2-u2-e2-mission-6-original',key='source52U2P17Mission6Original';
const frac=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
function figure(){const d=100,r=d/2,x0=20,y0=20,gap=d/4,w=d+9*gap;return `<svg viewBox="0 0 450 140" role="img" aria-label="세로가 5분의 14 센티미터인 직사각형 안에 크기가 같은 원 10개가 일정한 간격으로 겹쳐 있는 그림" style="display:block;width:100%;max-width:480px;height:auto;margin:8px auto" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#191511" stroke-width="1.3">${Array.from({length:10},(_,i)=>`<circle cx="${x0+r+i*gap}" cy="${y0+r}" r="${r}"/>`).join('')}</g><rect x="${x0}" y="${y0}" width="${w}" height="${d}" fill="none" stroke="#191511" stroke-width="2"/><path d="M${x0+w+4} ${y0} Q${x0+w+26} ${y0+r} ${x0+w+4} ${y0+d}" fill="none" stroke="#191511" stroke-width="1" stroke-dasharray="3 3"/><g font-family="&quot;Noto Serif KR&quot;, serif" fill="#191511"><text x="378" y="77" font-size="20">2</text><text x="398" y="63" font-size="16" text-anchor="middle">4</text><path d="M391 69 H405" stroke="#191511" stroke-width="1.2"/><text x="398" y="86" font-size="16" text-anchor="middle">5</text><text x="410" y="77" font-size="18" font-style="italic">cm</text></g></svg>`;}
/*VARIANTS-BEGIN*/const VARIANTS=Object.freeze([{prompt:`<p>그림과 같이 직사각형 안에 크기가 같은 원 8개를 일정한 간격으로 겹쳐 그렸다. 직사각형의 넓이를 구하여라.</p><svg viewBox="0 0 400 140" role="img" aria-label="세로가 3분의 10 센티미터인 직사각형 안에 크기가 같은 원 8개가 일정한 간격으로 겹쳐 있는 그림" style="display:block;width:100%;max-width:480px;height:auto;margin:8px auto" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#191511" stroke-width="1.3"><circle cx="70" cy="70" r="50"/><circle cx="95" cy="70" r="50"/><circle cx="120" cy="70" r="50"/><circle cx="145" cy="70" r="50"/><circle cx="170" cy="70" r="50"/><circle cx="195" cy="70" r="50"/><circle cx="220" cy="70" r="50"/><circle cx="245" cy="70" r="50"/></g><rect x="20" y="20" width="275" height="100" fill="none" stroke="#191511" stroke-width="2"/><path d="M299 20 Q321 70 299 120" fill="none" stroke="#191511" stroke-width="1" stroke-dasharray="3 3"/><g font-family="&quot;Noto Serif KR&quot;, serif" fill="#191511"><text x="328" y="77" font-size="20">3</text><text x="348" y="63" font-size="16" text-anchor="middle">1</text><path d="M341 69 H355" stroke="#191511" stroke-width="1.2"/><text x="348" y="86" font-size="16" text-anchor="middle">3</text><text x="360" y="77" font-size="18" font-style="italic">cm</text></g></svg><p>※ 조건 보충: 이웃한 두 원의 중심 사이의 간격은 원의 지름의 <span class="math-fraction" role="img" aria-label="4분의 1"><span>1</span><span>4</span></span>입니다.</p>`,solution:`<ol><li>원의 지름은 직사각형의 세로와 같으므로 3<span class="math-fraction" role="img" aria-label="3분의 1"><span>1</span><span>3</span></span> cm입니다.</li><li>이웃한 두 원의 중심 사이 간격은 3<span class="math-fraction" role="img" aria-label="3분의 1"><span>1</span><span>3</span></span>×<span class="math-fraction" role="img" aria-label="4분의 1"><span>1</span><span>4</span></span> = <span class="math-fraction" role="img" aria-label="3분의 10"><span>10</span><span>3</span></span>×<span class="math-fraction" role="img" aria-label="4분의 1"><span>1</span><span>4</span></span> = <span class="math-fraction" role="img" aria-label="6분의 5"><span>5</span><span>6</span></span> (cm)입니다. 그래서 첫째 원과 다섯째 원이 가운데에서 한 점으로 맞닿습니다.</li><li>직사각형의 가로는 원 한 개의 지름에 간격 7개를 더한 길이이므로 3<span class="math-fraction" role="img" aria-label="3분의 1"><span>1</span><span>3</span></span> + <span class="math-fraction" role="img" aria-label="6분의 5"><span>5</span><span>6</span></span>×7 = <span class="math-fraction" role="img" aria-label="3분의 10"><span>10</span><span>3</span></span> + <span class="math-fraction" role="img" aria-label="6분의 35"><span>35</span><span>6</span></span> = <span class="math-fraction" role="img" aria-label="6분의 55"><span>55</span><span>6</span></span> = 9<span class="math-fraction" role="img" aria-label="6분의 1"><span>1</span><span>6</span></span> (cm)입니다.</li><li>넓이는 9<span class="math-fraction" role="img" aria-label="6분의 1"><span>1</span><span>6</span></span>×3<span class="math-fraction" role="img" aria-label="3분의 1"><span>1</span><span>3</span></span> = <span class="math-fraction" role="img" aria-label="6분의 55"><span>55</span><span>6</span></span>×<span class="math-fraction" role="img" aria-label="3분의 10"><span>10</span><span>3</span></span> = <span class="math-fraction" role="img" aria-label="9분의 275"><span>275</span><span>9</span></span> = <b>30<span class="math-fraction" role="img" aria-label="9분의 5"><span>5</span><span>9</span></span> cm²</b>입니다.</li></ol>`,answer:"30과 5/9 cm²"},{prompt:`<p>그림과 같이 직사각형 안에 크기가 같은 원 12개를 일정한 간격으로 겹쳐 그렸다. 직사각형의 넓이를 구하여라.</p><svg viewBox="0 0 500 140" role="img" aria-label="세로가 3분의 7 센티미터인 직사각형 안에 크기가 같은 원 12개가 일정한 간격으로 겹쳐 있는 그림" style="display:block;width:100%;max-width:480px;height:auto;margin:8px auto" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#191511" stroke-width="1.3"><circle cx="70" cy="70" r="50"/><circle cx="95" cy="70" r="50"/><circle cx="120" cy="70" r="50"/><circle cx="145" cy="70" r="50"/><circle cx="170" cy="70" r="50"/><circle cx="195" cy="70" r="50"/><circle cx="220" cy="70" r="50"/><circle cx="245" cy="70" r="50"/><circle cx="270" cy="70" r="50"/><circle cx="295" cy="70" r="50"/><circle cx="320" cy="70" r="50"/><circle cx="345" cy="70" r="50"/></g><rect x="20" y="20" width="375" height="100" fill="none" stroke="#191511" stroke-width="2"/><path d="M399 20 Q421 70 399 120" fill="none" stroke="#191511" stroke-width="1" stroke-dasharray="3 3"/><g font-family="&quot;Noto Serif KR&quot;, serif" fill="#191511"><text x="428" y="77" font-size="20">2</text><text x="448" y="63" font-size="16" text-anchor="middle">1</text><path d="M441 69 H455" stroke="#191511" stroke-width="1.2"/><text x="448" y="86" font-size="16" text-anchor="middle">3</text><text x="460" y="77" font-size="18" font-style="italic">cm</text></g></svg><p>※ 조건 보충: 이웃한 두 원의 중심 사이의 간격은 원의 지름의 <span class="math-fraction" role="img" aria-label="4분의 1"><span>1</span><span>4</span></span>입니다.</p>`,solution:`<ol><li>원의 지름은 직사각형의 세로와 같으므로 2<span class="math-fraction" role="img" aria-label="3분의 1"><span>1</span><span>3</span></span> cm입니다.</li><li>이웃한 두 원의 중심 사이 간격은 2<span class="math-fraction" role="img" aria-label="3분의 1"><span>1</span><span>3</span></span>×<span class="math-fraction" role="img" aria-label="4분의 1"><span>1</span><span>4</span></span> = <span class="math-fraction" role="img" aria-label="3분의 7"><span>7</span><span>3</span></span>×<span class="math-fraction" role="img" aria-label="4분의 1"><span>1</span><span>4</span></span> = <span class="math-fraction" role="img" aria-label="12분의 7"><span>7</span><span>12</span></span> (cm)입니다. 그래서 첫째 원과 다섯째 원이 가운데에서 한 점으로 맞닿습니다.</li><li>직사각형의 가로는 원 한 개의 지름에 간격 11개를 더한 길이이므로 2<span class="math-fraction" role="img" aria-label="3분의 1"><span>1</span><span>3</span></span> + <span class="math-fraction" role="img" aria-label="12분의 7"><span>7</span><span>12</span></span>×11 = <span class="math-fraction" role="img" aria-label="3분의 7"><span>7</span><span>3</span></span> + <span class="math-fraction" role="img" aria-label="12분의 77"><span>77</span><span>12</span></span> = <span class="math-fraction" role="img" aria-label="4분의 35"><span>35</span><span>4</span></span> = 8<span class="math-fraction" role="img" aria-label="4분의 3"><span>3</span><span>4</span></span> (cm)입니다.</li><li>넓이는 8<span class="math-fraction" role="img" aria-label="4분의 3"><span>3</span><span>4</span></span>×2<span class="math-fraction" role="img" aria-label="3분의 1"><span>1</span><span>3</span></span> = <span class="math-fraction" role="img" aria-label="4분의 35"><span>35</span><span>4</span></span>×<span class="math-fraction" role="img" aria-label="3분의 7"><span>7</span><span>3</span></span> = <span class="math-fraction" role="img" aria-label="12분의 245"><span>245</span><span>12</span></span> = <b>20<span class="math-fraction" role="img" aria-label="12분의 5"><span>5</span><span>12</span></span> cm²</b>입니다.</li></ol>`,answer:"20과 5/12 cm²"}]);/*VARIANTS-END*/
function makeBase(){return {prompt:`<div style="font-family: &quot;Noto Serif KR&quot;, serif" data-source-item-id="${id}" data-pool-index="0"><p>그림과 같이 직사각형 안에 크기가 같은 원 10개를 일정한 간격으로 겹쳐 그렸다. 직사각형의 넓이를 구하여라.</p>${figure()}<p>※ 조건 보충: 이웃한 두 원의 중심 사이의 간격은 원의 지름의 ${frac(1,4)}입니다.</p></div>`,solution:`<div style="font-family: &quot;Noto Serif KR&quot;, serif" data-source-answer="${id}"><ol><li>원의 지름은 직사각형의 세로와 같으므로 2${frac(4,5)} cm입니다.</li><li>이웃한 두 원의 중심 사이 간격은 2${frac(4,5)}×${frac(1,4)} = ${frac(14,5)}×${frac(1,4)} = ${frac(7,10)} (cm)입니다. 그래서 첫째 원과 다섯째 원이 가운데에서 한 점으로 맞닿습니다.</li><li>직사각형의 가로는 원 한 개의 지름에 간격 9개를 더한 길이이므로 2${frac(4,5)} + ${frac(7,10)}×9 = ${frac(28,10)} + ${frac(63,10)} = ${frac(91,10)} = 9${frac(1,10)} (cm)입니다.</li><li>넓이는 9${frac(1,10)}×2${frac(4,5)} = ${frac(91,10)}×${frac(14,5)} = ${frac(637,25)} = <b>25${frac(12,25)} cm²</b>입니다.</li></ol></div>`,answer:'25와 12/25 cm²',answerVisual:'',answerVisualRequired:false,answerVisualStatus:'not-required',automaticGrading:false,resultContract:'single-value',answerAssumption:'이웃한 두 원의 중심 간격 = 지름의 1/4 (인쇄 그림 실측: 가로÷세로 ≈ 3.23 ≈ 13/4, 첫째 원과 다섯째 원이 맞닿음)',sourceItemId:id,generator:key,generationMode:'fixed-verified-pool',verifiedPoolIndex:0,verifiedVariantCount:3,verifiedVariantTarget:3,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:13,alternateSourcePdfPage:12,sourcePrintedPage:17,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'source-figure-pixel-measurement-spacing-hypothesis-test-and-exact-fraction-area'};}
function makeQuestion(v=0){if(![0,1,2].includes(v))return null;const b=makeBase(),alt=v?VARIANTS[v-1]:null;if(v&&!alt)return null;const meta={variant:v,variantIndex:v,poolIndex:v,verifiedPoolIndex:v,verifiedVariantId:v?`${id}:variant-${v}`:`${id}:original`};if(!v)return {...b,...meta};return {...b,...meta,prompt:`<div style="font-family: &quot;Noto Serif KR&quot;, serif" data-source-item-id="${id}" data-pool-index="${v}">${alt.prompt}</div>`,solution:`<div style="font-family: &quot;Noto Serif KR&quot;, serif" data-source-answer="${id}">${alt.solution}</div>`,answer:alt.answer,variantProvenance:'synthetic-source-structure'};}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__source52U2P17Mission6OriginalInstalled)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),matches=t=>t&&(t.id===id||t.sourceItemId===id||t.generatorKey===key);api.generatorKey=t=>matches(t)?t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.reviewLocked===false&&t.sourceVerified===true?key:'':pk(t);api.generate=(t,rank,difficulty,seed,variant=0)=>matches(t)?api.generatorKey(t)?([0,1,2].includes(Number(variant))?makeQuestion(Number(variant)):null):null:pg(t,rank,difficulty,seed,variant);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,'__source52U2P17Mission6OriginalInstalled',{value:true});return true;}
return Object.freeze({id,key,figure,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE18_EXPLORATION3=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e3-exploration-synthetic",key="source52U2Page18Exploration3",pools=Object.freeze([
    {difference:24,longWet:[1,2],shortWet:[2,3]},
    {difference:36,longWet:[2,3],shortWet:[3,4]},
    {difference:10,longWet:[3,5],shortWet:[4,5]}
  ]);
  // Keep the existing standard cases; the part difference controls calculation complexity.
  const tierPools=Object.freeze({
    '-1':Object.freeze([
      {difference:8,longWet:[1,2],shortWet:[3,4]},
      {difference:12,longWet:[1,3],shortWet:[2,3]},
      {difference:15,longWet:[2,5],shortWet:[4,5]}
    ]),
    '0':pools,
    '1':Object.freeze([
      {difference:32,longWet:[3,5],shortWet:[5,7]},
      {difference:18,longWet:[4,7],shortWet:[5,8]},
      {difference:24,longWet:[5,9],shortWet:[7,11]}
    ])
  });
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw new Error("분수 계산을 확인하세요.");const g=gcd(n,d);return{n:n/g,d:d/g}},multiply=(a,b)=>frac(a.n*b.n,a.d*b.d),text=x=>x.d===1?String(x.n):`${x.n}/${x.d}`,mixed=x=>{const w=Math.floor(x.n/x.d),r=x.n%x.d;return r?`${w?`${w} `:""}${r}/${x.d}`:String(w)};
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
  function derive(index,difficulty=0){const p=tierPools[difficulty]?.[index];if(!p)throw Error("검증된 난도와 변형을 선택하세요.");const longWet=frac(...p.longWet),shortWet=frac(...p.shortWet),denominator=shortWet.n*longWet.d-longWet.n*shortWet.d;if(denominator<=0)throw new Error("두 젖은 비율 조건을 확인하세요.");const longLength=frac(shortWet.n*longWet.d*p.difference,denominator),shortLength=frac(longLength.n-p.difference*longLength.d,longLength.d),depth=multiply(longLength,longWet),shortDepth=multiply(shortLength,shortWet);if(depth.n*shortDepth.d!==shortDepth.n*depth.d)throw new Error("두 막대의 젖은 깊이가 같지 않습니다.");return{p,longWet,shortWet,longLength,shortLength,depth,answer:`${mixed(depth)}cm`}}
  function build(index,difficulty){const v=derive(index,difficulty),p=v.p,ld=mixed(v.longLength),sd=mixed(v.shortLength),d=p.difference,lr=`${p.longWet[0]}/${p.longWet[1]}`,sr=`${p.shortWet[0]}/${p.shortWet[1]}`;
    const g=gcd(p.shortWet[0]*p.longWet[1],p.longWet[0]*p.shortWet[1]),a=p.shortWet[0]*p.longWet[1]/g,b=p.longWet[0]*p.shortWet[1]/g,part=frac(d,a-b);
    const prompt=`<div class="source52-p18e3-question"><p>길이가 ${d}cm 차이 나는 막대 두 개를 물이 담긴 깊은 통 바닥에 똑바로 세웠습니다. 긴 막대는 전체의 ${math(lr)}, 짧은 막대는 전체의 ${math(sr)}만큼 물에 잠겼습니다. 물의 깊이는 몇 cm인가요?</p></div>`;
    const lines=[
      `두 막대가 잠긴 길이는 같으므로 긴 막대와 짧은 막대의 길이 비는 ${math(`${sr}:${lr}=${a}:${b}`)}입니다.`,
      `길이의 차 ${d}cm는 ${a-b}부분이므로 한 부분은 ${math(`${d}÷${a-b}=${mixed(part)}cm`)}입니다. 긴 막대는 ${math(`${mixed(part)}×${a}=${ld}cm`)}, 짧은 막대는 ${math(`${sd}cm`)}입니다.`,
      `물의 깊이는 긴 막대의 ${math(`${lr}`)}만큼인 ${math(`${ld}×${lr}=${mixed(v.depth)}cm`)}입니다.`
    ];
    return{prompt,answer:v.answer,solution:`<span data-source-answer="${id}" class="source52-u2-solution">${lines.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{numerator:v.depth.n,denominator:v.depth.d,unit:"cm",answer:v.answer},questionModel:{kind:"equal-wet-depth-two-rod-equation",sourceSubitem:id},sourceValuesExcluded:true};
  }
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["simple-length-ratio","standard-linear-equation-solve","larger-length-ratio"][d+1],reasoningSteps:3,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.18 Exploration 3; PDF p.14; Apple Vision OCR + direct visual source cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-linear-equation-and-equal-depth"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page18Exploration3Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page18Exploration3Installed",{value:true});return true}
  return Object.freeze({id,key,pools,tierPools,derive,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE18_EXAMPLE31=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e3-example-1-synthetic",key="source52U2Page18Example31",pools=Object.freeze([
    {ratio:[1,2],bounce:3,height:20},
    {ratio:[2,5],bounce:2,height:40},
    {ratio:[3,5],bounce:3,height:27}
  ]);
  // Reverse two rises for easier practice and four for harder practice; keep standard cases.
  const tierPools=Object.freeze({
    '-1':Object.freeze([{ratio:[1,2],bounce:2,height:20},{ratio:[2,3],bounce:2,height:16},{ratio:[3,4],bounce:2,height:18}]),
    '0':pools,
    '1':Object.freeze([{ratio:[2,3],bounce:4,height:16},{ratio:[3,4],bounce:4,height:81},{ratio:[4,5],bounce:4,height:256}])
  });
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw new Error("분수 계산을 확인하세요.");const g=gcd(n,d);return{n:n/g,d:d/g}},pow=(x,n)=>{let v=1;for(let i=0;i<n;i++)v*=x;return v};
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
  function derive(index,difficulty=0){const p=tierPools[difficulty]?.[index];if(!p)throw Error("검증된 난도와 변형을 선택하세요.");const r=frac(...p.ratio),initial=frac(p.height*pow(r.d,p.bounce),pow(r.n,p.bounce));if(initial.d!==1)throw new Error("처음 높이가 자연수인지 확인하세요.");return{p,ratio:r,initial,answer:`${initial.n}cm`}}
  function build(index,difficulty){const v=derive(index,difficulty),p=v.p,r=v.ratio,ratio=`${r.n}/${r.d}`;let current=frac(p.height,1),lines=[];
    for(let i=p.bounce;i>0;i--){const before=frac(current.n*r.d,current.d*r.n);if(before.d!==1)throw Error("각 단계의 높이를 확인하세요.");lines.push(`${i}번째 높이 ${current.n}cm를 ${ratio}로 나누면 ${i===1?'처음 높이':`${i-1}번째 높이`}는 ${before.n}cm입니다.`);current=before;}
    lines[0]=`각 상승 높이는 바로 전 낙하 높이에 ${ratio}를 곱한 값이므로, 이전 높이는 상승 높이를 ${ratio}로 나누어 구합니다. ${lines[0]}`;
    const prompt=`<div class="source52-p18e31-question"><p>공을 떨어뜨리면 바닥에 닿을 때마다 바로 전 낙하 높이의 ${math(ratio)}만큼 올라갑니다. ${p.bounce}번째로 올라간 높이가 ${p.height}cm였다면 처음 떨어뜨린 높이는 몇 cm인가요?</p></div>`;
    return{prompt,answer:v.answer,solution:`<span data-source-answer="${id}" class="source52-u2-solution">${lines.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${esc(s)}</span>`).join("")}</span>`,answerVisual:"",answerModel:{numerator:v.initial.n,denominator:1,unit:"cm",answer:v.answer},questionModel:{kind:"repeated-rebound-height-inversion",sourceSubitem:id},sourceValuesExcluded:true};
  }
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["two-rise-inversion","standard-repeated-fraction-inversion","four-rise-inversion"][d+1],reasoningSteps:tierPools[d][poolIndex].bounce,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.18 Example 3-1; PDF p.14; Apple Vision OCR + direct visual source cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-repeated-ratio-inversion"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page18Example31Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page18Example31Installed",{value:true});return true}
  return Object.freeze({id,key,pools,tierPools,derive,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE18_EXAMPLE32=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e3-example-2-synthetic",key="source52U2Page18Example32",pools=Object.freeze([
    {grade5:[1,4],boys:[3,5],girls:120,awardBoys:36},
    {grade5:[2,9],boys:[5,8],girls:90,awardBoys:45},
    {grade5:[3,10],boys:[7,12],girls:100,awardBoys:32}
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw new Error("분수 계산을 확인하세요.");const g=gcd(n,d);return{n:n/g,d:d/g}},fmt=x=>x.d===1?String(x.n):`${x.n}/${x.d}`;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
  function derive(index){const p=pools[index],grade5=frac(p.girls*p.boys[1],p.boys[1]-p.boys[0]);if(grade5.d!==1)throw new Error("5학년 여학생 수로 전체 5학년 회원 수를 구할 수 없습니다.");const school=frac(grade5.n*p.grade5[1],p.grade5[0]);if(school.d!==1)throw new Error("전체 회원 수가 자연수가 아닙니다.");if(p.awardBoys>grade5.n-p.girls)throw new Error("참가자 수가 남학생 수보다 큽니다.");const answer=frac(p.awardBoys,school.n);return{p,grade5,school,answer,text:fmt(answer)}}
  function build(index,difficulty){const v=derive(index),p=v.p,girlsFraction=frac(p.boys[1]-p.boys[0],p.boys[1]),grade5Fraction=frac(...p.grade5),answer=v.answer;
    const prompt=`<div class="source52-p18e32-question"><p>어린이 문화센터 회원의 ${math(fmt(grade5Fraction))}이 5학년입니다. 5학년 회원 중 ${math(fmt(frac(...p.boys)))}는 남학생이고, 여학생은 ${p.girls}명입니다. 5학년 남학생 중 ${p.awardBoys}명이 발표회에 참가했다면, 전체 회원 중 이 참가자가 차지하는 비율을 분수로 나타내세요.</p></div>`;
    const girlEquation=`1−${fmt(frac(...p.boys))}=${fmt(girlsFraction)}`;
    const steps=difficulty<0?[
      `5학년 여학생 비율은 ${math(girlEquation)}입니다. 여학생 ${p.girls}명이 5학년의 ${math(fmt(girlsFraction))}이므로 5학년 회원 수는 ${math(`${p.girls}÷${fmt(girlsFraction)}=${v.grade5.n}명`)}입니다.`,
      `5학년은 전체의 ${math(fmt(grade5Fraction))}이므로 전체 회원 수는 ${math(`${v.grade5.n}÷${fmt(grade5Fraction)}=${v.school.n}명`)}입니다. 따라서 구하는 비율은 ${math(`${p.awardBoys}/${v.school.n}=${fmt(answer)}`)}입니다.`
    ]:difficulty===0?[
      `5학년 여학생 비율은 ${math(girlEquation)}입니다. 따라서 5학년 회원 수는 ${math(`${p.girls}÷${fmt(girlsFraction)}=${v.grade5.n}명`)}입니다.`,
      `전체 회원 수는 ${math(`${v.grade5.n}÷${fmt(grade5Fraction)}=${v.school.n}명`)}입니다. 구하는 비율은 ${math(`${p.awardBoys}/${v.school.n}=${fmt(answer)}`)}입니다.`
    ]:[
      `5학년 여학생 비율은 ${math(fmt(girlsFraction))}이므로 전체 회원 수는 ${math(`${p.girls}÷${fmt(girlsFraction)}÷${fmt(grade5Fraction)}=${v.school.n}명`)}입니다.`,
      `따라서 발표회에 참가한 5학년 남학생의 전체 회원 중 비율은 ${math(`${p.awardBoys}/${v.school.n}=${fmt(answer)}`)}입니다.`
    ];
    return{prompt,answer:fmt(answer),solution:`<span data-source-answer="${id}" class="source52-u2-solution">${steps.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{numerator:answer.n,denominator:answer.d,unit:"",answer:fmt(answer)},questionModel:{kind:"nested-population-fractions-and-subgroup-count",sourceSubitem:id},sourceValuesExcluded:true};
  }
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-nested-population-counts","standard-part-to-whole-fraction","efficient-nested-ratio-composition"][d+1],reasoningSteps:2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.18 Example 3-2; PDF p.14; Apple Vision OCR + direct visual source cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-nested-population-ratio"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page18Example32Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page18Example32Installed",{value:true});return true}
  return Object.freeze({id,key,pools,derive,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE18_EXAMPLE33=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e3-example-3-synthetic",key="source52U2Page18Example33",pools=Object.freeze([
    {first:[1,4],second:[1,3],third:[1,2],lastArea:240},
    {first:[2,7],second:[1,5],third:[1,2],lastArea:280},
    {first:[1,8],second:[2,7],third:[1,2],lastArea:250}
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw new Error("분수 계산을 확인하세요.");const g=gcd(n,d);return{n:n/g,d:d/g}},add=(a,b)=>frac(a.n*b.d+b.n*a.d,a.d*b.d),subtract=(a,b)=>frac(a.n*b.d-b.n*a.d,a.d*b.d),multiply=(a,b)=>frac(a.n*b.n,a.d*b.d),divide=(a,b)=>frac(a.n*b.d,a.d*b.n),fmt=x=>x.d===1?String(x.n):`${x.n}/${x.d}`;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
  function derive(index){const p=pools[index],first=frac(...p.first),second=frac(...p.second),third=frac(...p.third),remaining1=subtract(frac(1,1),first),remaining2=multiply(remaining1,subtract(frac(1,1),second)),lastShare=multiply(remaining2,third),total=divide(frac(p.lastArea,1),lastShare);if(total.d!==1)throw new Error("공원 전체 넓이가 자연수인지 확인하세요.");return{p,first,second,third,remaining1,remaining2,lastShare,total,answer:`${total.n}m²`}}
  function build(index,difficulty){const v=derive(index),p=v.p,first=fmt(v.first),second=fmt(v.second),third=fmt(v.third),left1=fmt(v.remaining1),left2=fmt(v.remaining2),share=fmt(v.lastShare),total=v.total.n;
    const prompt=`<div class="source52-p18e33-question"><p>공원 전체 넓이의 ${math(first)}에 놀이터를 만들었습니다. 남은 넓이의 ${math(second)}에 산책로를 만들고, 다시 남은 넓이의 ${math(third)}에 잔디를 심었습니다. 잔디를 심은 곳이 ${p.lastArea}m²라면 공원 전체 넓이는 몇 m²인가요?</p></div>`;
    const steps=difficulty<0?[
      `놀이터를 만들고 남은 비율은 ${math(`1−${first}=${left1}`)}입니다. 산책로를 만들고 남은 비율은 ${math(`${left1}×(1−${second})=${left2}`)}입니다.`,
      `잔디가 차지하는 비율은 전체의 ${math(`${left2}×${third}=${share}`)}입니다. 따라서 전체 넓이는 ${math(`${p.lastArea}÷${share}=${total}m²`)}입니다.`
    ]:difficulty===0?[
      `잔디를 심은 넓이는 전체의 ${math(`(1−${first})×(1−${second})×${third}=${share}`)}입니다.`,
      `공원 전체 넓이를 구하면 ${math(`${p.lastArea}÷${share}=${total}m²`)}입니다.`
    ]:[
      `잔디는 전체의 ${math(`${left1}×(1−${second})×${third}=${share}`)}을 차지합니다.`,
      `따라서 전체 넓이는 ${math(`${p.lastArea}×${v.lastShare.d}/${v.lastShare.n}=${total}m²`)}입니다.`
    ];
    return{prompt,answer:v.answer,solution:`<span data-source-answer="${id}" class="source52-u2-solution">${steps.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{numerator:total,denominator:1,unit:"m²",answer:v.answer},questionModel:{kind:"successive-fractions-of-remaining-area",sourceSubitem:id},sourceValuesExcluded:true};
  }
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-successive-remaining-area","standard-nested-fraction-product","efficient-reciprocal-area-calculation"][d+1],reasoningSteps:2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.18 Example 3-3; PDF p.14; Apple Vision OCR + direct visual source cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-successive-remaining-fractions"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page18Example33Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page18Example33Installed",{value:true});return true}
  return Object.freeze({id,key,pools,derive,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE18_EXAMPLE34=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e3-example-4-synthetic",key="source52U2Page18Example34",pools=Object.freeze([
    {firstDenominator:3,secondDenominator:2,total:7500},
    {firstDenominator:5,secondDenominator:4,total:8100},
    {firstDenominator:4,secondDenominator:3,total:7700}
  ]);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`,money=n=>`${n.toLocaleString("en-US")}원`;
  function derive(index){const p=pools[index],parts=p.firstDenominator+p.secondDenominator;if(p.total%parts!==0)throw new Error("두 사람의 몫이 자연수인지 확인하세요.");const unit=p.total/parts,first=p.firstDenominator*unit,second=p.secondDenominator*unit;return{p,parts,unit,first,second,answer:`지우 ${money(first)}, 민호 ${money(second)}`}}
  function build(index,difficulty){const v=derive(index),p=v.p,a=p.firstDenominator,b=p.secondDenominator,ratio=`${a}:${b}`,unit=money(v.unit),first=money(v.first),second=money(v.second),total=money(p.total);
    const prompt=`<div class="source52-p18e34-question"><p>지우와 민호의 저금액을 합하면 ${total}입니다. 지우의 저금액을 ${a}등분한 한 부분과 민호의 저금액을 ${b}등분한 한 부분이 같습니다. 지우와 민호는 각각 얼마를 저금했나요?</p></div>`;
    const steps=[
      `두 사람의 같은 부분을 한 단위로 생각하면 지우는 ${a}단위, 민호는 ${b}단위이므로 저금액의 비는 ${math(ratio)}입니다.`,
      `합은 ${v.parts}단위이고 ${total}이므로 한 단위는 ${math(`${p.total.toLocaleString("en-US")}÷${v.parts}=${unit}`)}입니다.`,
      `지우는 ${math(`${a}×${unit}=${first}`)}, 민호는 ${math(`${b}×${unit}=${second}`)}입니다.`
    ];
    if(difficulty<0)steps.unshift("두 사람이 나눈 한 부분의 금액이 같다는 조건을 이용합니다.");
    return{prompt,answer:v.answer,solution:`<span data-source-answer="${id}" class="source52-u2-solution">${steps.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{firstAmount:v.first,secondAmount:v.second,firstName:"지우",secondName:"민호",unit:"원",ratio:[a,b],answer:v.answer},questionModel:{kind:"equal-fraction-values-share-total",sourceSubitem:id},sourceValuesExcluded:true};
  }
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-ratio-parts","standard-equal-fraction-ratio","efficient-common-scale-equation"][d+1],reasoningSteps:d<0?4:3,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.18 Example 3-4; PDF p.14; Apple Vision OCR + direct visual source cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-equal-fraction-share-ratio"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page18Example34Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page18Example34Installed",{value:true});return true}
  return Object.freeze({id,key,pools,derive,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE19_MISSION1=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e3-mission-1-synthetic",key="source52U2Page19Mission1",pools=Object.freeze([
    {perimeter:480,widthRatio:3,heightRatio:2},
    {perimeter:560,widthRatio:4,heightRatio:3},
    {perimeter:640,widthRatio:5,heightRatio:3}
  ]);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`,num=n=>n.toLocaleString("en-US");
  function derive(index){const p=pools[index],half=p.perimeter/2,parts=p.widthRatio+p.heightRatio;if(!Number.isInteger(half/parts))throw new Error("가로와 세로 길이가 자연수인지 확인하세요.");const unit=half/parts,width=p.widthRatio*unit,height=p.heightRatio*unit,area=width*height;return{p,half,parts,unit,width,height,area,answer:`${num(area)}cm²`}}
  function build(index,difficulty){const v=derive(index),p=v.p,ratio=`${p.widthRatio}/${p.heightRatio}`,ratioText=math(ratio),halfText=`${num(v.half)}cm`,width=`${num(v.width)}cm`,height=`${num(v.height)}cm`,area=v.answer;
    const prompt=`<div class="source52-p19m1-question"><p>직사각형 모양 텃밭의 둘레는 ${num(p.perimeter)}cm입니다. 가로 길이가 세로 길이의 ${ratioText}배일 때, 텃밭의 넓이는 몇 cm²인가요?</p></div>`;
    const steps=[
      `가로와 세로의 합은 둘레의 절반인 ${math(halfText)}입니다. 가로와 세로의 길이 비는 ${math(`${p.widthRatio}:${p.heightRatio}`)}입니다.`,
      `전체 ${v.parts}부분은 ${math(halfText)}이므로 한 부분은 ${math(`${num(v.half)}÷${v.parts}=${num(v.unit)}cm`)}입니다.`,
      `가로는 ${math(`${p.widthRatio}×${num(v.unit)}=${width}`)}, 세로는 ${math(`${p.heightRatio}×${num(v.unit)}=${height}`)}이므로 넓이는 ${math(`${num(v.width)}×${num(v.height)}=${area}`)}입니다.`
    ];
    if(difficulty<0)steps.unshift("둘레는 가로와 세로의 합을 두 번 더한 길이입니다.");
    return{prompt,answer:area,solution:`<span data-source-answer="${id}" class="source52-u2-solution">${steps.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{width:v.width,height:v.height,area:v.area,unit:"cm²",answer:area},questionModel:{kind:"rectangle-perimeter-and-side-ratio-area",sourceSubitem:id},sourceValuesExcluded:true};
  }
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-perimeter-ratio-parts","standard-side-ratio-calculation","efficient-ratio-unit-and-product"][d+1],reasoningSteps:d<0?4:3,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.19 Mission 1; source image + Apple Vision OCR and direct visual fraction cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-rectangle-perimeter-side-ratio-area"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page19Mission1Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page19Mission1Installed",{value:true});return true}
  return Object.freeze({id,key,pools,derive,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE19_MISSION2=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e3-mission-2-synthetic",key="source52U2Page19Mission2",pools=Object.freeze([
    {train:[3,4],bus:[1,2],walk:[3,1]},
    {train:[5,6],bus:[2,5],walk:[21,5]},
    {train:[7,8],bus:[1,3],walk:[5,1]}
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw new Error("분수 계산을 확인하세요.");const g=gcd(n,d);return{n:n/g,d:d/g}},add=(a,b)=>frac(a.n*b.d+b.n*a.d,a.d*b.d),sub=(a,b)=>frac(a.n*b.d-b.n*a.d,a.d*b.d),mul=(a,b)=>frac(a.n*b.n,a.d*b.d),div=(a,b)=>frac(a.n*b.d,a.d*b.n),fmt=x=>x.d===1?x.n.toLocaleString("en-US"):x.n>x.d?`${Math.floor(x.n/x.d).toLocaleString("en-US")} ${x.n%x.d}/${x.d}`:`${x.n}/${x.d}`,esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
  function derive(index){const p=pools[index],train=frac(...p.train),bus=frac(...p.bus),walk=frac(...p.walk),walkShare=mul(sub(frac(1,1),train),sub(frac(1,1),bus)),total=div(walk,walkShare),ride=sub(total,walk);if(total.d!==1||ride.n<=0)throw new Error("전체 거리와 기차·버스 거리를 확인하세요.");return{p,train,bus,walk,walkShare,total,ride,answer:`${fmt(ride)}km`}}
  function build(index,difficulty){const v=derive(index),p=v.p,train=fmt(v.train),bus=fmt(v.bus),walk=fmt(v.walk),walkShare=fmt(v.walkShare),total=fmt(v.total),ride=fmt(v.ride);
    const prompt=`<div class="source52-p19m2-question"><p>하준이는 공원까지 가는 전체 거리의 ${math(train)}을 지하철로 갔습니다. 남은 거리의 ${math(bus)}는 버스로 가고, 그 밖의 ${math(`${walk}km`)}는 걸었습니다. 지하철과 버스로 이동한 거리는 합하여 몇 km인가요?</p></div>`;
    const steps=difficulty<0?[
      `지하철을 탄 뒤 남은 비율은 ${math(`1−${train}=${fmt(sub(frac(1,1),v.train))}`)}입니다. 그 남은 거리에서 버스를 타고 남은 비율은 전체의 ${math(`${fmt(sub(frac(1,1),v.train))}×(1−${bus})=${walkShare}`)}입니다.`,
      `걸은 ${math(`${walk}km`)}가 전체의 ${math(walkShare)}이므로 전체 거리는 ${math(`${walk}÷${walkShare}=${total}km`)}입니다. 지하철과 버스 거리는 ${math(`${total}−${walk}=${ride}km`)}입니다.`
    ]:difficulty===0?[
      `걸은 거리는 전체의 ${math(`(1−${train})×(1−${bus})=${walkShare}`)}입니다. 따라서 전체 거리는 ${math(`${walk}÷${walkShare}=${total}km`)}입니다.`,
      `지하철과 버스가 이동한 거리의 합은 전체에서 걸은 거리를 뺀 값이므로 ${math(`${total}−${walk}=${ride}km`)}입니다.`
    ]:[
      `걸은 비율은 전체의 ${math(`(1−${train})×(1−${bus})=${walkShare}`)}입니다.`,
      `전체 거리는 ${math(`${walk}÷${walkShare}=${total}km`)}, 지하철과 버스 거리의 합은 ${math(`${total}−${walk}=${ride}km`)}입니다.`

    ];
    return{prompt,answer:v.answer,solution:`<span data-source-answer="${id}" class="source52-u2-solution">${steps.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{numerator:v.ride.n,denominator:v.ride.d,totalNumerator:v.total.n,totalDenominator:v.total.d,unit:"km",answer:v.answer},questionModel:{kind:"successive-travel-fractions-and-remainder",sourceSubitem:id},sourceValuesExcluded:true};
  }
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-successive-remainder","standard-walked-remainder-inversion","efficient-total-minus-walked-distance"][d+1],reasoningSteps:2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.19 Mission 2; Apple Vision OCR + direct visual fraction cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-successive-travel-ratios"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page19Mission2Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page19Mission2Installed",{value:true});return true}
  return Object.freeze({id,key,pools,derive,generate,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE19_MISSION3=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e3-mission-3-synthetic",key="source52U2Page19Mission3",pools=Object.freeze([
    {first:[1,4],second:[1,3],third:[1,2],lastCount:20},
    {first:[2,7],second:[1,4],third:[1,2],lastCount:60},
    {first:[3,8],second:[2,5],third:[1,3],lastCount:50}
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw new Error("분수 계산을 확인하세요.");const g=gcd(n,d);return{n:n/g,d:d/g}},sub=(a,b)=>frac(a.n*b.d-b.n*a.d,a.d*b.d),mul=(a,b)=>frac(a.n*b.n,a.d*b.d),div=(a,b)=>frac(a.n*b.d,a.d*b.n),fmt=x=>x.d===1?x.n.toLocaleString("en-US"):x.n>x.d?`${Math.floor(x.n/x.d).toLocaleString("en-US")} ${x.n%x.d}/${x.d}`:`${x.n}/${x.d}`,esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
  function derive(index){const p=pools[index],first=frac(...p.first),second=frac(...p.second),third=frac(...p.third),left1=sub(frac(1,1),first),left2=mul(left1,sub(frac(1,1),second)),lastShare=mul(left2,sub(frac(1,1),third)),total=div(frac(p.lastCount,1),lastShare),firstCount=mul(total,first);if(total.d!==1||firstCount.d!==1||mul(total,left1).d!==1||mul(total,left2).d!==1||mul(total,lastShare).d!==1)throw new Error("스티커 수가 자연수인지 확인하세요.");return{p,first,second,third,left1,left2,lastShare,total,firstCount,answer:`${firstCount.n}개`}}
  function build(index,difficulty){const v=derive(index),p=v.p,first=fmt(v.first),second=fmt(v.second),third=fmt(v.third),left1=fmt(v.left1),left2=fmt(v.left2),lastShare=fmt(v.lastShare),total=fmt(v.total),answer=fmt(v.firstCount),lastCount=p.lastCount.toLocaleString("en-US");
    const prompt=`<div class="source52-p19m3-question"><p>상자에 파랑, 빨강, 초록, 노랑 스티커가 있습니다. 전체의 ${math(first)}은 파랑이고, 파랑을 제외한 나머지의 ${math(second)}은 빨강입니다. 다시 남은 것의 ${math(third)}은 초록이며, 끝으로 남은 노랑 스티커가 ${lastCount}개입니다. 파랑 스티커는 몇 개인가요?</p></div>`;
    const steps=difficulty<0?[
      `파랑 스티커을 나누고 남은 비율은 ${math(`1−${first}=${left1}`)}입니다. 빨강 스티커까지 나누고 남은 비율은 ${math(`${left1}×(1−${second})=${left2}`)}입니다.`,
      `초록 스티커까지 나누고 남은 노랑 스티커의 비율은 ${math(`${left2}×(1−${third})=${lastShare}`)}입니다. 전체는 ${math(`${lastCount}÷${lastShare}=${total}`)}개이므로 파랑 스티커은 ${math(`${total}×${first}=${answer}`)}개입니다.`
    ]:difficulty===0?[
      `노랑 스티커이 차지하는 비율은 전체의 ${math(`(1−${first})×(1−${second})×(1−${third})=${lastShare}`)}입니다. 따라서 전체 스티커 수는 ${math(`${lastCount}÷${lastShare}=${total}`)}개입니다.`,
      `파랑 스티커은 전체의 ${math(first)}이므로 ${math(`${total}×${first}=${answer}`)}개입니다.`
    ]:[
      `노랑 스티커는 전체의 ${math(lastShare)}이므로 전체는 ${math(`${lastCount}÷${lastShare}=${total}`)}개입니다.`,
      `파랑 스티커는 전체의 ${math(first)}이므로 ${math(`${total}×${first}=${answer}`)}개입니다.`

    ];
    return{prompt,answer:v.answer,solution:`<span data-source-answer="${id}" class="source52-u2-solution">${steps.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{numerator:v.firstCount.n,denominator:1,total:v.total.n,unit:"개",answer:v.answer},questionModel:{kind:"successive-candy-remainders-find-first-share",sourceSubitem:id},sourceValuesExcluded:true};
  }
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-cumulative-remainders","standard-last-share-inversion","efficient-total-variable-equation"][d+1],reasoningSteps:2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.19 Mission 3; Apple Vision OCR + direct visual fraction cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-successive-candy-remainders"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page19Mission3Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page19Mission3Installed",{value:true});return true}
  return Object.freeze({id,key,pools,derive,generate,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE19_MISSION4=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e3-mission-4-synthetic",key="source52U2Page19Mission4",pools=Object.freeze([
    {pencilCount:4,penRatio:[5,2],difference:90},
    {pencilCount:5,penRatio:[3,1],difference:140},
    {pencilCount:6,penRatio:[9,2],difference:135}
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw new Error("가격 비율 계산을 확인하세요.");const g=gcd(n,d);return{n:n/g,d:d/g}},sub=(a,b)=>frac(a.n*b.d-b.n*a.d,a.d*b.d),div=(a,b)=>frac(a.n*b.d,a.d*b.n),fmt=x=>x.d===1?x.n.toLocaleString("en-US"):x.n>x.d?`${Math.floor(x.n/x.d).toLocaleString("en-US")} ${x.n%x.d}/${x.d}`:`${x.n}/${x.d}`,esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`,won=n=>`${n.toLocaleString("en-US")}원`;
  function derive(index){const p=pools[index],ratio=frac(...p.penRatio),coefficient=sub(frac(p.pencilCount,1),ratio),price=div(frac(p.difference,1),coefficient);if(coefficient.n<=0||price.d!==1||price.n<=0)throw new Error("연필 한 자루 가격이 자연수인지 확인하세요.");return{p,ratio,coefficient,price,penPrice:p.pencilCount*price.n,answer:won(price.n)}}
  function build(index,difficulty){const v=derive(index),p=v.p,ratio=fmt(v.ratio),ratioText=math(ratio),delta=won(p.difference),price=won(v.price.n),count=p.pencilCount;
    const prompt=`<div class="source52-p19m4-question"><p>작은 공책 ${count}권의 가격과 큰 공책 한 권의 가격은 같습니다. 큰 공책 한 권은 작은 공책 한 권 가격의 ${ratioText}배보다 ${delta} 더 비쌉니다. 작은 공책 한 권은 얼마인가요?</p></div>`;
    const steps=[
      `큰 공책의 가격은 작은 공책 ${count}권의 가격과 같습니다.`,
      `작은 공책 한 권 가격의 ${math(`${count}−${ratio}=${fmt(v.coefficient)}`)}배가 ${delta}에 해당합니다.`,
      `따라서 작은 공책 한 권의 가격은 ${math(`${p.difference}÷${fmt(v.coefficient)}=${price}`)}입니다. 큰 공책은 ${math(`${count}×${v.price.n}=${won(v.penPrice)}`)}으로 두 조건을 만족합니다.`
    ];
    if(difficulty<0)steps.unshift("두 가지 방법으로 나타낸 큰 공책의 가격을 비교합니다.");
    return{prompt,answer:v.answer,solution:`<span data-source-answer="${id}" class="source52-u2-solution">${steps.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{price:v.price.n,penPrice:v.penPrice,unit:"원",answer:v.answer},questionModel:{kind:"equal-bulk-price-and-unit-price-ratio-plus-difference",sourceSubitem:id},sourceValuesExcluded:true};
  }
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-equal-price-equation","standard-linear-equation","efficient-coefficient-difference"][d+1],reasoningSteps:d<0?4:3,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.19 Mission 4; Apple Vision OCR + direct visual mixed-number cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-equal-price-linear-equation"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page19Mission4Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page19Mission4Installed",{value:true});return true}
  return Object.freeze({id,key,pools,derive,generate,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE19_MISSION5=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e3-mission-5-synthetic",key="source52U2Page19Mission5",pools=Object.freeze([
    {fractions:[[1,3],[1,5],[1,8]],extras:[20,30,32]},
    {fractions:[[3,8],[1,3],[1,6]],extras:[8,9,13]},
    {fractions:[[1,2],[1,5],[1,10]],extras:[20,14,16]}
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw new Error("전체량의 분수 계산을 확인하세요.");const g=gcd(n,d);return{n:n/g,d:d/g}},add=(a,b)=>frac(a.n*b.d+b.n*a.d,a.d*b.d),sub=(a,b)=>frac(a.n*b.d-b.n*a.d,a.d*b.d),div=(a,b)=>frac(a.n*b.d,a.d*b.n),fmt=x=>x.d===1?x.n.toLocaleString("en-US"):x.n>x.d?`${Math.floor(x.n/x.d).toLocaleString("en-US")} ${x.n%x.d}/${x.d}`:`${x.n}/${x.d}`,esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`,count=n=>`${n.toLocaleString("en-US")}개`;
  function derive(index){const p=pools[index],sum=p.fractions.map(([n,d])=>frac(n,d)).reduce(add,frac(0,1)),remainder=sub(frac(1,1),sum),extraTotal=p.extras.reduce((a,b)=>a+b,0),total=div(frac(extraTotal,1),remainder);if(remainder.n<=0||total.d!==1||total.n<=0||p.fractions.some(([,d])=>total.n%d!==0))throw new Error("사람별 책 수가 자연수인지 확인하세요.");const counts=p.fractions.map(([n,d],i)=>total.n*n/d+p.extras[i]);if(counts.reduce((a,b)=>a+b,0)!==total.n)throw new Error("세 사람이 정리한 수가 전체와 일치하지 않습니다.");return{p,sum,remainder,extraTotal,total,counts,answer:`${counts[2].toLocaleString("en-US")}권`}}
  function build(index,difficulty){const v=derive(index),p=v.p,names=["첫째","둘째","셋째"],parts=p.fractions.map(([n,d],i)=>`${names[i]}는 전체의 ${math(`${n}/${d}`)}보다 ${p.extras[i]}권 더`),prompt=`<div class="source52-p19m5-question"><p>세 친구가 도서관 책을 모두 정리했습니다. ${parts[0]}, ${parts[1]}, ${parts[2]} 정리했습니다. 세 친구가 정리한 책이 전체 책과 같다면 셋째가 정리한 책은 몇 권인가요?</p></div>`,sumText=p.fractions.map(([n,d])=>`${n}/${d}`).join("+");
    const steps=difficulty<0?[
      `세 사람이 전체에서 차지하는 분수의 합은 ${math(`${sumText}=${fmt(v.sum)}`)}입니다. 따라서 더한 책 수 ${v.extraTotal}권은 전체의 ${math(`1−${fmt(v.sum)}=${fmt(v.remainder)}`)}에 해당합니다.`,
      `전체는 ${math(`${v.extraTotal}÷${fmt(v.remainder)}=${v.total.n}`)}권입니다. 셋째가 정리한 책은 ${math(`${p.fractions[2][0]}/${p.fractions[2][1]}×${v.total.n}+${p.extras[2]}=${v.counts[2]}`)}권입니다.`
    ]:difficulty===0?[
      `세 사람이 정리한 책을 모두 더하면 전체가 됩니다. 세 분수의 합은 ${math(`${sumText}=${fmt(v.sum)}`)}이고, 더한 수는 ${v.extraTotal}권입니다.`,
      `전체에서 분수 부분을 빼면 ${math(`1−${fmt(v.sum)}=${fmt(v.remainder)}`)}입니다. 이 부분이 ${v.extraTotal}권이므로 전체는 ${math(`${v.extraTotal}÷${fmt(v.remainder)}=${v.total.n}`)}권, 셋째는 ${math(`${p.fractions[2][0]}/${p.fractions[2][1]}×${v.total.n}+${p.extras[2]}=${v.counts[2]}`)}권입니다.`
    ]:[
      `세 분수의 합은 ${math(`${sumText}=${fmt(v.sum)}`)}이므로 남는 분수는 ${math(`1−${fmt(v.sum)}=${fmt(v.remainder)}`)}입니다. 더해 준 수의 합 ${v.extraTotal}권이 이 남은 부분입니다.`,
      `전체는 ${math(`${v.extraTotal}÷${fmt(v.remainder)}=${v.total.n}`)}권입니다. 따라서 셋째가 정리한 수는 ${math(`${p.fractions[2][0]}/${p.fractions[2][1]}×${v.total.n}+${p.extras[2]}=${v.counts[2]}`)}권입니다.`
    ];
    return{prompt,answer:v.answer,solution:`<span data-source-answer="${id}" class="source52-u2-solution">${steps.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{total:v.total.n,personCounts:v.counts,unit:"권",answer:v.answer},questionModel:{kind:"total-fraction-plus-addend-three-person-counts",sourceSubitem:id},sourceValuesExcluded:true}
  }
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-whole-and-fraction-remainder","standard-three-person-whole-total","efficient-complement-fraction-total"][d+1],reasoningSteps:2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; PDF p.15 / printed p.19 Mission 5; Apple Vision OCR + direct visual fraction cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-three-person-fraction-plus-addend-total"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page19Mission5Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page19Mission5Installed",{value:true});return true}
  return Object.freeze({id,key,pools,derive,generate,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE19_MISSION6=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e3-mission-6-synthetic",key="source52U2Page19Mission6",pools=Object.freeze([
    {first:[1,4],second:[2,5],multiplier:[3,2],difference:15},
    {first:[1,5],second:[1,2],multiplier:[3,2],difference:20},
    {first:[1,2],second:[1,5],multiplier:[5,3],difference:30}
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw new Error("쌀의 분수 계산을 확인하세요.");const g=gcd(n,d);return{n:n/g,d:d/g}},add=(a,b)=>frac(a.n*b.d+b.n*a.d,a.d*b.d),sub=(a,b)=>frac(a.n*b.d-b.n*a.d,a.d*b.d),mul=(a,b)=>frac(a.n*b.n,a.d*b.d),div=(a,b)=>frac(a.n*b.d,a.d*b.n),fmt=x=>x.d===1?x.n.toLocaleString("en-US"):x.n>x.d?`${Math.floor(x.n/x.d).toLocaleString("en-US")} ${x.n%x.d}/${x.d}`:`${x.n}/${x.d}`,esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`,kg=n=>`${n.toLocaleString("en-US")}kg`;
  function derive(index){const p=pools[index],one=frac(1,1),first=frac(...p.first),second=frac(...p.second),multiplier=frac(...p.multiplier),afterFirst=sub(one,first),givenCoefficient=add(first,mul(second,afterFirst)),remainingCoefficient=mul(afterFirst,sub(one,second)),differenceCoefficient=sub(mul(multiplier,givenCoefficient),remainingCoefficient),total=div(frac(p.difference,1),differenceCoefficient);if(differenceCoefficient.n<=0||total.d!==1||total.n<=0)throw new Error("처음 쌀의 양이 자연수인지 확인하세요.");const firstAmount=mul(first,total),afterFirstAmount=mul(afterFirst,total),secondAmount=mul(second,afterFirstAmount),remaining=mul(remainingCoefficient,total),predictedRemaining=sub(mul(multiplier,add(firstAmount,secondAmount)),frac(p.difference,1));if([firstAmount,afterFirstAmount,secondAmount,remaining,predictedRemaining].some(v=>v.d!==1)||firstAmount.n+secondAmount.n+remaining.n!==total.n||predictedRemaining.n!==remaining.n)throw new Error("두 번 나눈 양과 남은 양의 합을 확인하세요.");return{p,first,second,multiplier,afterFirst,givenCoefficient,remainingCoefficient,differenceCoefficient,total,firstAmount,afterFirstAmount,secondAmount,remaining,answer:kg(remaining.n)}}
  function build(index,difficulty){const v=derive(index),p=v.p,firstText=fmt(v.first),secondText=fmt(v.second),multText=fmt(v.multiplier),given=fmt(v.givenCoefficient),remaining=fmt(v.remainingCoefficient),scaled=fmt(mul(v.multiplier,v.givenCoefficient)),difference=fmt(v.differenceCoefficient);
    const prompt=`<div class="source52-p19m6-question"><p>다은이는 콩의 ${math(firstText)}을 수빈이에게 주고, 남은 콩의 ${math(secondText)}을 지민이에게 주었습니다. 다은이에게 남은 콩은 두 친구에게 준 콩의 합의 ${math(multText)}배보다 ${kg(p.difference)} 적습니다. 남은 콩은 몇 kg인가요?</p></div>`;
    const steps=[
      `첫 번째로 주고 남은 양은 처음 양의 ${math(`1−${firstText}=${fmt(v.afterFirst)}`)}입니다. 두 번째로 준 양은 처음 양의 ${math(`${fmt(v.afterFirst)}×${secondText}=${fmt(mul(v.afterFirst,v.second))}`)}입니다.`,
      `두 친구에게 준 양의 합은 처음 양의 ${math(`${firstText}+${fmt(mul(v.afterFirst,v.second))}=${given}`)}, 남은 양은 처음 양의 ${math(remaining)}입니다.`,
      `준 양의 ${math(multText)}배와 남은 양의 차이는 처음 양의 ${math(`${multText}×${given}−${remaining}=${difference}`)}이며, 이 차이가 ${kg(p.difference)}입니다.`,
      `처음 양은 ${math(`${p.difference}÷${difference}=${v.total.n}kg`)}이고 남은 콩은 ${math(`${v.total.n}×${remaining}=${v.remaining.n}kg`)}입니다.`
    ];
    if(difficulty<0)steps.unshift("두 친구에게 준 양과 남은 양을 각각 처음 양의 분수로 나타냅니다.");
    return{prompt,answer:v.answer,solution:`<span data-source-answer="${id}" class="source52-u2-solution">${steps.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{total:v.total.n,firstGiven:v.firstAmount.n,secondGiven:v.secondAmount.n,remaining:v.remaining.n,unit:"kg",answer:v.answer},questionModel:{kind:"successive-gifts-and-comparison-with-given-sum",sourceSubitem:id},sourceValuesExcluded:true};
  }
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-successive-remainder-model","standard-rice-balance-equation","efficient-fraction-coefficient-difference"][d+1],reasoningSteps:d<0?5:4,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; PDF p.15 / printed p.19 Mission 6; Apple Vision OCR + direct visual fraction cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-successive-remainder-ratio-balance"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page19Mission6Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page19Mission6Installed",{value:true});return true}
  return Object.freeze({id,key,pools,derive,generate,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE20_EXPLORATION4=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e4-exploration-synthetic",key="source52U2Page20Exploration4",pools=Object.freeze([
    {fractions:[[2,3],[4,5],[6,7]]},
    {fractions:[[3,4],[6,7],[9,10]]},
    {fractions:[[5,6],[10,11],[15,16]]}
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>Math.abs(a/gcd(a,b)*b),frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<=0||d<=0)throw new Error("양의 분수 계산을 확인하세요.");const g=gcd(n,d);return{n:n/g,d:d/g}},fmt=x=>x.d===1?String(x.n):x.n>x.d?`${Math.floor(x.n/x.d)} ${x.n%x.d}/${x.d}`:`${x.n}/${x.d}`,esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
  function largestAllowedDenominator(g,L){let q=1;for(let d=1;d<=g;d++)if(g%d===0&&gcd(d,L)===1)q=d;return q}
  function deriveFractions(raw){const fractions=raw.map(([n,d])=>frac(n,d)),numeratorGcd=fractions.map(f=>f.n).reduce(gcd),denominatorLcm=fractions.map(f=>f.d).reduce(lcm),multiplierDenominator=largestAllowedDenominator(numeratorGcd,denominatorLcm),multiplier=frac(denominatorLcm,multiplierDenominator),products=fractions.map(f=>{const p=multiplier.n*f.n,q=multiplier.d*f.d;if(p%q!==0)throw new Error("곱한 결과가 자연수인지 확인하세요.");return p/q});if(products.some(n=>!Number.isSafeInteger(n)))throw new Error("곱의 자연수 결과를 확인하세요.");return{fractions,numeratorGcd,denominatorLcm,multiplierDenominator,multiplier,products}}
  function derive(index){const p=pools[index];return{p,...deriveFractions(p.fractions)}}
  function build(index,difficulty){const v=derive(index),items=v.fractions.map(f=>fmt(f)),values=`<div class="source52-p20e4-values" aria-label="곱할 세 분수">${items.map((f,i)=>`<span class="source52-p20e4-value" data-value-index="${i}">${math(f)}</span>`).join("")}</div>`,prompt=`<div class="source52-p20e4-question"><p>세 분수 각각에 같은 양의 분수를 곱했더니 모두 자연수가 되었습니다. 곱한 분수 중 가장 작은 값을 구하세요.</p>${values}</div>`,productChecks=v.products.map((n,i)=>`${math(`${items[i]}×${fmt(v.multiplier)}=${n}`)}`).join(", "),steps=[
      `세 분수를 기약분수로 나타내면 분모의 최소공배수는 ${v.denominatorLcm}, 분자의 최대공약수는 ${v.numeratorGcd}입니다.`,
      `곱할 분수를 기약분수로 나타내면 그 분자는 ${v.denominatorLcm}의 배수이고 분모는 ${v.numeratorGcd}의 약수여야 합니다. 가장 작은 분자와 가장 큰 분모는 서로소이므로 가장 작은 값은 ${math(`${v.multiplier.n}/${v.multiplier.d}`)}입니다. ${productChecks}로 모두 자연수인지 확인합니다.`
    ];
    return{prompt,answer:`${v.multiplier.n}/${v.multiplier.d}`,solution:`<span class="source52-u2-solution" data-source-answer="${id}">${steps.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{numerator:v.multiplier.n,denominator:v.multiplier.d,products:v.products,answer:`${v.multiplier.n}/${v.multiplier.d}`},questionModel:{kind:"least-positive-rational-making-all-products-natural",fractions:v.fractions.map(f=>[f.n,f.d]),sourceSubitem:id},sourceValuesExcluded:true}}
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-common-multiple-and-divisor","standard-minimum-rational-multiplier","efficient-numerator-denominator-bounds"][d+1],reasoningSteps:2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; PDF p.16 / printed p.20 Concept Exploration 4; Apple Vision OCR + direct visual fraction cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-minimum-rational-common-products"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page20Exploration4Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page20Exploration4Installed",{value:true});return true}
  return Object.freeze({id,key,pools,gcd,derive,deriveFractions,largestAllowedDenominator,generate,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE20_EXAMPLE41=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e4-example-1-synthetic",key="source52U2Page20Example41",pools=Object.freeze([
    {width:[9,2],portion:[2,3],patchArea:[15,4]},
    {width:[16,5],portion:[3,7],patchArea:[16,5]},
    {width:[11,2],portion:[2,7],patchArea:[33,28]}
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<=0||d<=0)throw new Error("직사각형의 분수 계산을 확인하세요.");const g=gcd(n,d);return{n:n/g,d:d/g}},mul=(a,b)=>frac(a.n*b.n,a.d*b.d),div=(a,b)=>frac(a.n*b.d,a.d*b.n),fmt=x=>x.d===1?String(x.n):x.n>x.d?`${Math.floor(x.n/x.d)} ${x.n%x.d}/${x.d}`:`${x.n}/${x.d}`,esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
  function solve(p){const width=frac(...p.width),portion=frac(...p.portion),patchArea=frac(...p.patchArea),wholeArea=div(patchArea,portion),height=div(wholeArea,width),answer=height.n*height.d;if(!Number.isSafeInteger(answer))throw new Error("기약분수 높이와 두 수의 곱을 확인하세요.");return{p,width,portion,patchArea,wholeArea,height,answer}}
  function derive(index){return solve(pools[index])}
  function build(index,difficulty){const v=derive(index),p=v.p,width=fmt(v.width),portion=fmt(v.portion),patch=fmt(v.patchArea),height=fmt(v.height),prompt=`<div class="source52-p20e41-question"><p>가로가 ${math(width)}m인 직사각형 운동 공간이 있습니다. 이 공간 전체 넓이의 ${math(portion)}은 ${math(patch)}m²입니다.</p><p>세로의 길이를 기약분수 ${math("㉠/㉡")}m로 나타낼 때, ㉠과 ㉡의 곱을 구하세요.</p></div>`,steps=[
      `전체 넓이는 ${math(`${patch}÷${portion}=${fmt(v.wholeArea)}`)}m²입니다.`,
      `세로는 전체 넓이를 가로로 나누어 ${math(`${fmt(v.wholeArea)}÷${width}=${v.height.n}/${v.height.d}`)}m입니다. 이 분수는 기약분수이므로 두 수의 곱은 ${math(`${v.height.n}×${v.height.d}=${v.answer}`)}입니다.`
    ];
    return{prompt,answer:String(v.answer),solution:`<span class="source52-u2-solution" data-source-answer="${id}">${steps.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{wholeArea:[v.wholeArea.n,v.wholeArea.d],height:[v.height.n,v.height.d],numerator:v.height.n,denominator:v.height.d,answer:v.answer},questionModel:{kind:"rectangle-area-fraction-and-reduced-height-product",sourceSubitem:id},sourceValuesExcluded:true}}
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-area-and-reduced-height","standard-fraction-of-area","efficient-area-reversal-and-height-product"][d+1],reasoningSteps:2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; PDF p.16 / printed p.20 Example 4-1; Apple Vision OCR + direct visual mixed-number/fraction cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-rectangle-area-and-reduced-height-product"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page20Example41Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page20Example41Installed",{value:true});return true}
  return Object.freeze({id,key,pools,gcd,derive,generate,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE20_EXAMPLE42=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e4-example-2-synthetic",key="source52U2Page20Example42",position=[5,8],pools=Object.freeze([
    {left:[4,3],right:[16,3]},
    {left:[9,4],right:[23,4]},
    {left:[7,5],right:[33,5]}
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<=0||d<=0)throw new Error("수직선의 분수 값을 확인하세요.");const g=gcd(n,d);return{n:n/g,d:d/g}},add=(a,b)=>frac(a.n*b.d+b.n*a.d,a.d*b.d),sub=(a,b)=>frac(a.n*b.d-b.n*a.d,a.d*b.d),mul=(a,b)=>frac(a.n*b.n,a.d*b.d),fmt=x=>x.d===1?String(x.n):x.n>x.d?`${Math.floor(x.n/x.d)} ${x.n%x.d}/${x.d}`:`${x.n}/${x.d}`,esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
  function solve(pool){const left=frac(...pool.left),right=frac(...pool.right),difference=sub(right,left),ratio=frac(...position),offset=mul(difference,ratio),answer=add(left,offset);return{left,right,difference,ratio,offset,answer,pool}}
  function derive(index){return solve(pools[index])}
  function endpointLabel(value, x) {
    const whole=Math.floor(value.n/value.d), numerator=value.n%value.d;
    if(!numerator)return `<text class="source52-p20e42-endpoint" x="${x}" y="258" text-anchor="middle">${whole}</text>`;
    // 2026-11-30 원본(p.20 예제 4-2)처럼 끝점 대분수를 수직선 글자 크기로 크게 쓴다.
    const size=Math.max(18,11*Math.max(String(numerator).length,String(value.d).length)), left=whole ? -(size+16)/2 : -size/2, f=left+(whole?16:0);
    const st=px=>`style="font-size:${px}px;font-weight:400;fill:#222;stroke:none"`;
    return `<g class="source52-p20e42-endpoint source52-p20e42-fraction" transform="translate(${x} 250)" aria-hidden="true">${whole?`<text x="${left}" y="9" ${st(24)}>${whole}</text>`:""}<text x="${f+size/2}" y="-4" text-anchor="middle" ${st(18)}>${numerator}</text><path d="M${f} 1 h${size}"/><text x="${f+size/2}" y="20" text-anchor="middle" ${st(18)}>${value.d}</text></g>`;
  }
  function diagram(pool,solution=false){const x0=76,x1=544,y0=24,y1=214,w=x1-x0,h=y1-y0,xmark=x0+w*position[0]/position[1],ymark=y1-h*position[0]/position[1],lines=Array.from({length:9},(_,i)=>`<line class="source52-p20e42-grid" x1="${x0}" y1="${y0+h*i/8}" x2="${x1}" y2="${y0+h*i/8}"/>`).join("");return`<svg class="source52-p20e42-diagram${solution?" is-solution":""}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 300" role="img" aria-label="${esc(`왼쪽 끝 ${fmt(solve(pool).left)}, 오른쪽 끝 ${fmt(solve(pool).right)}인 수직선 위의 직사각형을 가로로 여덟 칸으로 나누고 대각선의 다섯 번째 눈금 교점에서 ㉠까지 수직선을 내린 그림`)}" data-role="eight-part-grid-diagonal"><title>수직선 위에서 가로 평행선으로 여덟 칸을 나눈 직사각형과 대각선</title><desc>왼쪽 아래에서 오른쪽 위로 그은 대각선의 다섯 번째 가로 눈금 교점에서 수직선을 내려 표시점 ㉠에 이릅니다.</desc><line class="source52-p20e42-axis" x1="38" y1="${y1}" x2="582" y2="${y1}"/><path class="source52-p20e42-arrow" d="M38 ${y1}l10-6v12zM582 ${y1}l-10-6v12z"/><rect class="source52-p20e42-frame" x="${x0}" y="${y0}" width="${w}" height="${h}"/>${lines}<line class="source52-p20e42-diagonal" x1="${x0}" y1="${y1}" x2="${x1}" y2="${y0}"/><line class="source52-p20e42-drop" x1="${xmark}" y1="${ymark}" x2="${xmark}" y2="${y1}" style="stroke-dasharray:none;stroke-width:1.4"/>${endpointLabel(solve(pool).left,x0)}<text class="source52-p20e42-mark" x="${xmark}" y="258" text-anchor="middle" style="font-size:20px">㉠</text>${endpointLabel(solve(pool).right,x1)}</svg>`}
  function build(index,difficulty){const v=derive(index),diagramHtml=diagram(v.pool,false),prompt=`<div class="source52-p20e42-question"><p>수직선 위 직사각형을 평행한 가로선으로 같은 높이의 여덟 부분으로 나누었습니다.</p><p>대각선 위의 표시된 교점에서 내린 선이 수직선과 만나는 곳의 수 ㉠을 구하세요.</p>${diagramHtml}${difficulty<0?`<p class="source52-p20e42-hint">도움말: 양 끝 사이의 길이를 먼저 구하고, 8등분 중 대각선이 지나는 칸의 위치를 살펴보세요.</p>`:""}</div>`,steps=difficulty<0?[
    `대각선이 아래에서 다섯 번째 가로 눈금과 만납니다. 전체를 8등분했으므로 ㉠은 왼쪽 끝에서 전체 길이의 ${math("5/8")}만큼 간 곳입니다.`,
    `두 끝의 차는 ${math(`${fmt(v.right)}−${fmt(v.left)}=${fmt(v.difference)}`)}입니다. 그 ${math("5/8")}은 ${math(`${fmt(v.difference)}×5/8=${fmt(v.offset)}`)}입니다.`,
    `왼쪽 끝에 더하면 ${math(`${fmt(v.left)}+${fmt(v.offset)}=${fmt(v.answer)}`)}이므로 ㉠=${math(fmt(v.answer))}입니다.`
  ]:difficulty===0?[
    `가로선으로 직사각형의 높이가 8등분되어 있고, 대각선은 왼쪽 아래에서 오른쪽 위로 이어집니다. 그림의 수직선은 아래에서 다섯 번째 가로 눈금과 대각선이 만나는 곳을 나타내므로 ㉠은 왼쪽 끝에서 전체 길이의 ${math("5/8")} 지점입니다.`,
    `두 끝의 차는 ${math(`${fmt(v.right)}−${fmt(v.left)}=${fmt(v.difference)}`)}이고, 표시점까지의 길이는 ${math(`${fmt(v.difference)}×5/8=${fmt(v.offset)}`)}입니다.`,
    `따라서 ㉠=${math(`${fmt(v.left)}+${fmt(v.offset)}=${fmt(v.answer)}`)}입니다.`
  ]:[
    `대각선 위에서 가로 눈금 간격이 같으므로 표시점의 수평 위치도 전체 간격의 ${math("5/8")}입니다. 즉 ${math(`㉠=(${fmt(v.left)}×3+${fmt(v.right)}×5)÷8`)}로 바로 구할 수 있습니다.`,
    `왼쪽 끝부터의 길이는 ${math(`${fmt(v.right)}−${fmt(v.left)}=${fmt(v.difference)}`)}이며 그 ${math("5/8")}은 ${math(`${fmt(v.difference)}×5/8=${fmt(v.offset)}`)}입니다.`,
    `확인하면 ${math(`${fmt(v.left)}+${fmt(v.offset)}=${fmt(v.answer)}`)}이므로 ㉠=${math(fmt(v.answer))}입니다.`
  ];
    return{prompt,answer:fmt(v.answer),solution:`<span class="source52-u2-solution" data-source-answer="${id}">${steps.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{left:[v.left.n,v.left.d],right:[v.right.n,v.right.d],difference:[v.difference.n,v.difference.d],offset:[v.offset.n,v.offset.d],answer:[v.answer.n,v.answer.d]},questionModel:{kind:"eight-equal-horizontal-intervals-diagonal-interpolation",left:[v.left.n,v.left.d],right:[v.right.n,v.right.d],markedPosition:[...position]},sourceValuesExcluded:true}}
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-eight-part-figure-and-fraction-of-interval","derive-marked-diagonal-position","weighted-average-and-reverse-check"][d+1],reasoningSteps:3,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; PDF p.16 / printed p.20 Example 4-2 crop + Apple Vision OCR + direct grid/diagonal cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-eight-part-diagonal-interpolation"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page20Example42Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page20Example42Installed",{value:true});return true}
  return Object.freeze({id,key,position,pools,gcd,fmt,solve,derive,diagram,generate,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE20_EXAMPLE43=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e4-example-3-synthetic",key="source52U2Page20Example43",pools=Object.freeze([
    {denominator:6,numerator:10,multiplier:[12,5],limit:18},
    {denominator:11,numerator:30,multiplier:[33,5],limit:30},
    {denominator:5,numerator:12,multiplier:[5,4],limit:8}
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<=0||d<=0)throw new Error("분수의 자연수 조건을 확인하세요.");const g=gcd(n,d);return{n:n/g,d:d/g}},fmt=x=>x.d===1?String(x.n):x.n>x.d?`${Math.floor(x.n/x.d)} ${x.n%x.d}/${x.d}`:`${x.n}/${x.d}`,esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
  const symfrac=(n,d)=>`<span class="math-fraction" role="img" aria-label="${esc(d)} 분의 ${esc(n)}"><span>${esc(n)}</span><span>${esc(d)}</span></span>`;
  function solve(pool){const [P,Q]=pool.multiplier,D=pool.denominator,N=pool.numerator,T=pool.limit;if(gcd(P,Q)!==1||![P,Q,D,N,T].every(Number.isSafeInteger))throw new Error("문항의 정수 조건을 확인하세요.");const reduceGcd=gcd(P,D*Q),coefficient=frac(P/reduceGcd,D*Q/reduceGcd),maxA=Math.floor((T*coefficient.d-1)/coefficient.n),aAnswers=[];for(let a=coefficient.d;a<=maxA;a+=coefficient.d){if(gcd(a,D)!==1)continue;const product=a*coefficient.n/coefficient.d;if(Number.isInteger(product)&&product>0&&product<T)aAnswers.push({value:a,product})}if((N*P)%Q!==0)throw new Error("둘째 분수의 약분 구조를 확인하세요.");const K=N*P/Q,bAnswers=[];for(let b=1;b<=K;b++){if(K%b!==0||gcd(N,b)!==1)continue;const product=K/b;if(product>0&&product<T)bAnswers.push({value:b,product})}return{pool,denominator:D,numerator:N,multiplier:frac(P,Q),limit:T,coefficient,K,aAnswers,bAnswers}}
  function derive(index){return solve(pools[index])}
  function build(index,difficulty){const v=derive(index),a=v.aAnswers.map(x=>x.value),b=v.bAnswers.map(x=>x.value),multiplier=fmt(v.multiplier),D=v.denominator,N=v.numerator,T=v.limit,question=`<div class="source52-p20e43-question"><p>기약분수 ${symfrac("㉮",D)}와 ${symfrac(N,"㉯")}에 각각 ${math(multiplier)}을 곱하면 두 결과가 모두 ${T}보다 작은 자연수가 됩니다.</p><p>각 기호에 들어갈 수 있는 자연수를 모두 구하세요.</p></div>`,aLine=`${symfrac("㉮",D)}에 ${math(multiplier)}을 곱하면 ${symfrac(`${v.coefficient.n}㉮`,v.coefficient.d)}입니다. 자연수가 되려면 ㉮는 ${v.coefficient.d}의 배수여야 하고, 결과가 ${T}보다 작아야 합니다.`,aProof=`따라서 범위 안의 ${v.coefficient.d}의 배수 중 ${D}와 서로소인 값을 고르면 ${a.join(", ")}입니다.`,bLine=`${symfrac(N,"㉯")}에 ${math(multiplier)}을 곱하면 ${symfrac(v.K,"㉯")}입니다. 자연수가 되려면 ㉯는 ${v.K}의 약수여야 합니다.`,bDivisors=Array.from({length:v.K},(_,i)=>i+1).filter(b=>v.K%b===0),bCandidateText=`${T}보다 작으려면 ${math(`㉯>${v.K}/${T}`)}이고, ${N}과 서로소여야 합니다. 약수 ${bDivisors.join(", ")}를 이 조건으로 거르면 ${b.join(", ")}입니다.`,steps=difficulty<0?[
    `${aLine} ${aProof}`,
    `${bLine} ${bCandidateText}`,
    `따라서 모든 답은 ㉮=${math(a.join(", "))}, ㉯=${math(b.join(", "))}입니다. 각 값에서 곱한 결과는 각각 ${a.map(x=>v.aAnswers.find(y=>y.value===x).product).join(", ")}와 ${b.map(x=>v.bAnswers.find(y=>y.value===x).product).join(", ")}로 모두 자연수이며 ${T}보다 작습니다.`
  ]:difficulty===0?[
    `먼저 ${math(`${Pfmt(v.multiplier)}=${v.multiplier.n}/${v.multiplier.d}`)}로 바꾸어 계산합니다. ${aLine}`,
    `${aProof} 둘째 곱은 ${bLine}`,
    `${bCandidateText} 그러므로 ㉮=${math(a.join(", "))}, ㉯=${math(b.join(", "))}입니다.`
  ]:[
    `첫째 곱의 계수 ${math(`${v.coefficient.n}/${v.coefficient.d}`)}를 기약분수로 만들면 ㉮는 ${v.coefficient.d}의 배수이고 ${D}와 서로소여야 합니다. ${T}보다 작은 자연수 조건까지 적용하면 ㉮=${math(a.join(", "))}입니다.`,
    `둘째 곱은 ${symfrac(v.K,"㉯")}이므로 ㉯는 ${v.K}의 약수이며 ${N}과 서로소입니다. 결과가 ${T}보다 작도록 거르면 ㉯=${math(b.join(", "))}입니다.`,
    `모든 답을 원식에 대입해 확인하면 ㉮의 곱은 ${a.map(x=>v.aAnswers.find(y=>y.value===x).product).join(", ")}, ㉯의 곱은 ${b.map(x=>v.bAnswers.find(y=>y.value===x).product).join(", ")}입니다.`
  ];return{prompt:question,answer:`㉮: ${a.join(", ")}; ㉯: ${b.join(", ")}`,solution:`<span class="source52-u2-solution" data-source-answer="${id}">${steps.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",questionModel:{kind:"two-reduced-fractions-times-a-mixed-number-with-bounded-natural-products",denominator:D,numerator:N,multiplier:[v.multiplier.n,v.multiplier.d],limit:T},answerModel:{aAnswers:a.map(x=>[x,v.aAnswers.find(y=>y.value===x).product]),bAnswers:b.map(x=>[x,v.bAnswers.find(y=>y.value===x).product]),coefficient:[v.coefficient.n,v.coefficient.d],K:v.K},sourceValuesExcluded:true}}
  function Pfmt(x){return fmt(x)}
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-reduced-fraction-and-divisor-filter","enumerate-divisibility-and-coprimality","derive-bounds-and-filter-exhaustively"][d+1],reasoningSteps:3,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; PDF p.16 / printed p.20 Example 4-3 crop + Apple Vision OCR + exhaustive divisibility and reducedness check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exhaustive-divisibility-and-reducedness"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page20Example43Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page20Example43Installed",{value:true});return true}
  return Object.freeze({id,key,pools,gcd,fmt,solve,derive,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE20_EXAMPLE44=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e4-example-4-synthetic",key="source52U2Page20Example44",pools=Object.freeze([
    Object.freeze([2,3,4,5,6,7,8]),Object.freeze([4,5,6,7,8,9,10]),Object.freeze([2,5,6,9,10,11,13])
  ]);
  const math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),fraction=(n,d)=>{const g=gcd(n,d);return Object.freeze({n:n/g,d:d/g})},keyOf=x=>`${x.n}/${x.d}`,compare=(a,b)=>a.n*b.d-b.n*a.d,esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function derive(numbers){if(!Array.isArray(numbers)||numbers.length!==7||new Set(numbers).size!==7||numbers.some(n=>!Number.isSafeInteger(n)||n<2))throw new Error("서로 다른 자연수 7개를 확인하세요.");const fractions=[];for(let i=0;i<numbers.length;i++)for(let j=i+1;j<numbers.length;j++){const a=Math.min(numbers[i],numbers[j]),b=Math.max(numbers[i],numbers[j]);if(gcd(a,b)===1)fractions.push(fraction(a,b))}const unique=[...new Map(fractions.map(x=>[keyOf(x),x])).values()].sort(compare),set=new Set(unique.map(keyOf)),pairs=[];for(const x of unique){const y=fraction(x.d,2*x.n),ky=keyOf(y);if(compare(x,y)<0&&set.has(ky))pairs.push(Object.freeze([x,y]))}return Object.freeze({numbers:Object.freeze([...numbers]),fractions:Object.freeze(unique),pairs:Object.freeze(pairs)})}
  function format(x){return `${x.n}/${x.d}`}
  function build(index,difficulty){const result=derive(pools[index]),fractionList=result.fractions.map(format),pairList=result.pairs.map(([a,b])=>`(${format(a)}, ${format(b)})`),prompt=`<div class="source52-p20e44-question"><p>주어진 수에서 서로 다른 두 수를 골라 기약 진분수를 만듭니다. 이처럼 만들 수 있는 서로 다른 두 분수의 곱이 ${math("1/2")}이 되는 짝은 몇 쌍인가요?</p><p>두 분수에서 같은 수를 다시 사용할 수 있으며, 순서만 다른 짝은 한 쌍으로 셉니다.</p><p>사용할 수: ${esc(result.numbers.join(", "))}</p></div>`,steps=[
      `서로소인 분자와 분모로 만들 수 있는 기약 진분수는 ${fractionList.length}개입니다: ${fractionList.map(math).join(", ")}.`,
      `각 분수와 곱해 ${math("1/2")}이 되는 짝을 목록에서 찾으면 ${pairList.length?pairList.map(math).join(", "):"없습니다"}. 순서만 바뀐 것은 한 쌍으로 세므로 모두 ${result.pairs.length}쌍입니다.`
    ];
    return{prompt,answer:String(result.pairs.length),solution:`<span class="source52-u2-solution" data-source-answer="${id}">${steps.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{candidateFractions:result.fractions.map(x=>[x.n,x.d]),matchingPairs:result.pairs.map(pair=>pair.map(x=>[x.n,x.d])),count:result.pairs.length},questionModel:{kind:"count-unordered-pairs-of-coprime-proper-fractions-product-half",numbers:[...result.numbers],numberReuseAllowed:true,sourceSubitem:id},sourceValuesExcluded:true}}

  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-candidate-enumeration","standard-complementary-fraction-pairing","efficient-complement-rule-and-unordered-pair-count"][d+1],reasoningSteps:2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; PDF p.16 / printed p.20 Example 4-4; focused image + Apple Vision OCR + exhaustive exact fraction pairing",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exhaustive-coprime-fraction-pairing"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page20Example44Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page20Example44Installed",{value:true});return true}
  return Object.freeze({id,key,pools,gcd,derive,generate,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE21_MISSION1=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e4-mission-1-synthetic",key="source52U2Page21Mission1",pools=Object.freeze([
    Object.freeze([[1,7],[2,7],[3,7],[4,7]]),Object.freeze([[1,9],[2,9],[4,9],[5,9]]),Object.freeze([[1,3],[2,7],[4,9],[3,8]])
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw new Error("분수 입력을 확인하세요.");const g=gcd(n,d);return Object.freeze({n:n/g,d:d/g})},add=(a,b)=>frac(a.n*b.d+b.n*a.d,a.d*b.d),sub=(a,b)=>frac(a.n*b.d-b.n*a.d,a.d*b.d),mul=(a,b)=>frac(a.n*b.n,a.d*b.d),cmp=(a,b)=>a.n*b.d-b.n*a.d,fmt=x=>x.d===1?String(x.n):x.n>x.d?`${Math.floor(x.n/x.d)} ${x.n%x.d}/${x.d}`:`${x.n}/${x.d}`,esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function solve(raw){if(!Array.isArray(raw)||raw.length!==4)throw new Error("서로 다른 진분수 네 개가 필요합니다.");const values=raw.map(([n,d])=>{const x=frac(n,d);if(x.n<=0||x.n>=x.d)throw new Error("각 수는 진분수여야 합니다.");return x});if(new Set(values.map(x=>`${x.n}/${x.d}`)).size!==4)throw new Error("서로 다른 진분수 네 개가 필요합니다.");const permutations=[];function visit(rest,ordered){if(!rest.length){const value=add(sub(ordered[0],mul(ordered[1],ordered[2])),ordered[3]);permutations.push(Object.freeze({ordered:Object.freeze(ordered),value}));return}for(let i=0;i<rest.length;i++)visit([...rest.slice(0,i),...rest.slice(i+1)],[...ordered,rest[i]])}visit(values,[]);let maximum=permutations[0].value;for(const x of permutations)if(cmp(x.value,maximum)>0)maximum=x.value;const maximizers=permutations.filter(x=>cmp(x.value,maximum)===0);return Object.freeze({values:Object.freeze(values),permutations:Object.freeze(permutations),maximum,maximizers:Object.freeze(maximizers)})}
  function derive(index){return solve(pools[index])}
  const math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
  function build(index,difficulty){const r=derive(index),sorted=[...r.values].sort(cmp),largeSum=add(sorted[2],sorted[3]),smallProduct=mul(sorted[0],sorted[1]);
   const prompt=`<div><p>다음 네 양의 분수를 각각 한 번씩 네 칸에 넣습니다. 계산 결과의 최댓값을 구하세요.</p><p>${r.values.map(v=>math(fmt(v))).join(", ")}</p><p>□ − □ × □ + □</p></div>`;
   const lines=[`더하는 두 자리에 가장 큰 두 수를, 곱하여 빼는 두 자리에 가장 작은 두 수를 놓으면 합은 가장 크고 빼는 곱은 가장 작습니다.`,`큰 두 수의 합은 ${math(fmt(largeSum))}, 작은 두 수의 곱은 ${math(fmt(smallProduct))}이므로 최댓값은 ${math(`${fmt(largeSum)}−${fmt(smallProduct)}=${fmt(r.maximum)}`)}입니다. 네 수의 24가지 배열로도 확인할 수 있습니다.`];
   return{prompt,answer:fmt(r.maximum),solution:`<span class="source52-u2-solution" data-source-answer="${id}">${lines.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{maximum:[r.maximum.n,r.maximum.d],permutationCount:r.permutations.length,maximizerCount:r.maximizers.length},questionModel:{kind:"maximum-of-four-fractions-in-subtraction-product-addition",values:r.values.map(v=>[v.n,v.d])},sourceValuesExcluded:true}}

  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-role-assignment-and-exhaustive-check","standard-24-permutation-comparison","efficient-extrema-argument-and-exhaustive-verification"][d+1],reasoningSteps:2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; PDF p.17 / printed p.21 Mission 1; focused source crop + Apple Vision OCR + all 24 permutations exact-rational enumeration",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exhaustive-rational-permutation-maximum"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page21Mission1Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page21Mission1Installed",{value:true});return true}
  return Object.freeze({id,key,pools,frac,add,sub,mul,cmp,fmt,solve,derive,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE21_MISSION2=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e4-mission-2-synthetic",key="source52U2Page21Mission2",pools=Object.freeze([
    Object.freeze({denominators:[5,8,9],target:[1,3]}),Object.freeze({denominators:[5,6,8],target:[1,4]}),Object.freeze({denominators:[4,5,9],target:[1,3]})
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function solve(pool){const ds=pool?.denominators,target=pool?.target;if(!Array.isArray(ds)||ds.length!==3||!Array.isArray(target)||target.length!==2||ds.some(d=>!Number.isSafeInteger(d)||d<2)||new Set(ds).size!==3||!target.every(Number.isSafeInteger)||target[0]<1||target[1]<1||gcd(...target)!==1)throw new Error("세 분모와 기약인 곱을 확인하세요.");const denominatorProduct=ds.reduce((a,b)=>a*b,1),numeratorProduct=target[0]*denominatorProduct;if(numeratorProduct%target[1]!==0)throw new Error("분자 곱이 정수가 되는 변형이어야 합니다.");const requiredNumeratorProduct=numeratorProduct/target[1],allowedNumerators=ds.map(d=>Object.freeze(Array.from({length:Math.min(9,d-1)},(_,i)=>i+1).filter(n=>gcd(n,d)===1))),solutions=[];for(const a of allowedNumerators[0])for(const b of allowedNumerators[1])for(const c of allowedNumerators[2])if(a*b*c===requiredNumeratorProduct)solutions.push(Object.freeze([a,b,c]));return Object.freeze({denominators:Object.freeze([...ds]),target:Object.freeze([...target]),denominatorProduct,requiredNumeratorProduct,allowedNumerators:Object.freeze(allowedNumerators),solutions:Object.freeze(solutions),answers:Object.freeze(solutions.map(([a,b,c])=>100*a+10*b+c))})}
  function derive(index){return solve(pools[index])}
  const math=s=>`<span class="math-inline-expression">${esc(s)}</span>`,symfrac=(n,d)=>`<span class="math-fraction" role="img" aria-label="${esc(d)} 분의 ${esc(n)}"><span>${esc(n)}</span><span>${esc(d)}</span></span>`;
  function build(index,difficulty){const r=derive(index),ds=r.denominators,[p,q]=r.target,syms=["㉠","㉡","㉢"],candidates=r.allowedNumerators.map((v,i)=>`${syms[i]}: ${v.join(", ")}`).join("; "),triples=r.solutions.map(x=>`(${x.join(", ")})`).join(", ");
   const prompt=`<div><p>아래 곱을 이루는 세 분수는 모두 기약 진분수이고, 각 기호는 한 자리 자연수입니다.</p><p>${ds.map((d,i)=>symfrac(syms[i],d)).join(" × ")} = ${math(`${p}/${q}`)}</p><p>${math("100×㉠+10×㉡+㉢")}의 값을 구하세요.</p></div>`;
   const lines=[`분모의 곱은 ${r.denominatorProduct}이므로 세 분자의 곱은 ${math(`${p}/${q}×${r.denominatorProduct}=${r.requiredNumeratorProduct}`)}입니다.`,`각 분자는 분모보다 작고 서로소여야 합니다. 가능한 수는 ${candidates}이고 이 중 곱이 ${r.requiredNumeratorProduct}인 순서 있는 세 수는 ${triples}입니다. 따라서 자리값의 합은 ${r.answers.join(", ")}입니다.`];
   return{prompt,answer:r.answers.join(", "),solution:`<span class="source52-u2-solution" data-source-answer="${id}">${lines.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{solutions:r.solutions.map(x=>[...x]),answers:[...r.answers],unique:r.solutions.length===1},questionModel:{kind:"one-digit-numerators-of-reduced-proper-fraction-product",denominators:[...ds],target:[p,q]},sourceValuesExcluded:true}}

  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-one-digit-domain-and-reducedness","standard-integer-product-and-exhaustive-filter","efficient-product-equation-and-coprime-domain-check"][d+1],reasoningSteps:2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; PDF p.17 / printed p.21 Mission 2; source crop + Apple Vision OCR + exhaustive one-digit rational checks",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exhaustive-one-digit-coprime-triples"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page21Mission2Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page21Mission2Installed",{value:true});return true}
  return Object.freeze({id,key,pools,gcd,solve,derive,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE21_MISSION3=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e4-mission-3-synthetic",key="source52U2Page21Mission3",pools=Object.freeze([
    Object.freeze({firstDenominator:20,secondNumerator:5,target:[3,8]}),Object.freeze({firstDenominator:21,secondNumerator:7,target:[5,6]}),Object.freeze({firstDenominator:22,secondNumerator:11,target:[5,8]})
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function solve(pool){const d=pool?.firstDenominator,n=pool?.secondNumerator,target=pool?.target;if(!Number.isSafeInteger(d)||d<2||!Number.isSafeInteger(n)||n<1||!Array.isArray(target)||target.length!==2||!target.every(Number.isSafeInteger)||target[0]<1||target[1]<1||gcd(...target)!==1)throw new Error("분모·분자와 기약인 목표 곱을 확인하세요.");const[p,q]=target,candidates=[];for(let a=1;a<d;a++){const numerator=a*n*q,denominator=p*d;if(numerator%denominator!==0)continue;const b=numerator/denominator;if(b<=n||gcd(a,d)!==1||gcd(n,b)!==1)continue;if(a*n*q!==p*d*b)continue;candidates.push(Object.freeze({a,b,sum:a+b}))}return Object.freeze({firstDenominator:d,secondNumerator:n,target:Object.freeze([...target]),candidates:Object.freeze(candidates),sums:Object.freeze(candidates.map(x=>x.sum))})}
  function derive(index){return solve(pools[index])}
  const math=s=>`<span class="math-inline-expression">${esc(s)}</span>`,symfrac=(n,d)=>`<span class="math-fraction" role="img" aria-label="${esc(d)} 분의 ${esc(n)}"><span>${esc(n)}</span><span>${esc(d)}</span></span>`;
  function build(index,difficulty){const r=derive(index),d=r.firstDenominator,n=r.secondNumerator,[p,q]=r.target,records=r.candidates.map(x=>`(${x.a}, ${x.b})`).join(", ");
   const prompt=`<div><p>기약 진분수 ${symfrac("㉮",d)}와 ${symfrac(n,"㉯")}의 곱이 ${math(`${p}/${q}`)}입니다. 두 기호에 들어갈 자연수의 합을 구하세요.</p></div>`;
   const lines=[`곱 조건을 정리하면 ${math(`㉮×${n}×${q}=${p}×${d}×㉯`)}입니다. ㉮는 ${d}보다 작고 ㉯는 ${n}보다 커야 합니다.`,`이 범위에서 두 분수의 분자와 분모가 각각 서로소인 경우를 모두 확인하면 (㉮, ㉯) = ${records}입니다. 따라서 합은 ${r.sums.join(", ")}입니다.`];
   return{prompt,answer:r.sums.join(", "),solution:`<span class="source52-u2-solution" data-source-answer="${id}">${lines.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{candidatePairs:r.candidates.map(x=>[x.a,x.b]),sums:[...r.sums],unique:r.candidates.length===1},questionModel:{kind:"sum-of-reduced-proper-fraction-blank-numerator-and-denominator",firstDenominator:d,secondNumerator:n,target:[p,q]},sourceValuesExcluded:true}}

  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-product-equation-and-coprime-filter","standard-integer-denominator-search","efficient-bounded-numerator-enumeration"][d+1],reasoningSteps:2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; PDF p.17 / printed p.21 Mission 3; focused source crop + Apple Vision OCR + exhaustive proper/reduced integer-pair check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exhaustive-integer-pair-and-coprimality-search"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page21Mission3Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page21Mission3Installed",{value:true});return true}
  return Object.freeze({id,key,pools,gcd,solve,derive,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE21_MISSION4=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e4-mission-4-synthetic",key="source52U2Page21Mission4",pools=Object.freeze([
    Object.freeze({denominator:8,fraction:[3,4],mixed:[3,5,9],upperExclusive:20}),
    Object.freeze({denominator:9,fraction:[3,5],mixed:[3,3,4],upperExclusive:24}),
    Object.freeze({denominator:11,fraction:[2,3],mixed:[3,3,10],upperExclusive:30})
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function solve(pool){
    const a=pool?.denominator,[p,q]=pool?.fraction||[],[whole,mixedNumerator,mixedDenominator]=pool?.mixed||[],limit=pool?.upperExclusive;
    if(!Number.isSafeInteger(a)||a<2||!Number.isSafeInteger(p)||!Number.isSafeInteger(q)||p<1||p>=q||!Number.isSafeInteger(whole)||whole<1||!Number.isSafeInteger(mixedNumerator)||mixedNumerator<1||!Number.isSafeInteger(mixedDenominator)||mixedNumerator>=mixedDenominator||!Number.isSafeInteger(limit)||limit<2)throw new Error("분수와 자연수 범위를 확인하세요.");
    const numerator=p*(whole*mixedDenominator+mixedNumerator),denominator=a*q*mixedDenominator,g=gcd(numerator,denominator),coefficient=[numerator/g,denominator/g],values=[];
    for(let x=1;x<limit;x++)if(((x+a)*coefficient[0])%coefficient[1]===0)values.push(x);
    return Object.freeze({denominator:a,fraction:Object.freeze([p,q]),mixed:Object.freeze([whole,mixedNumerator,mixedDenominator]),upperExclusive:limit,coefficient:Object.freeze(coefficient),values:Object.freeze(values),sum:values.reduce((s,x)=>s+x,0)});
  }
  const derive=index=>solve(pools[index]);
  function mixedText([whole,n,d]){return `${whole} ${n}/${d}`}
  function expression(r){return `(1 + □/${r.denominator}) × ${r.fraction[0]}/${r.fraction[1]} × ${mixedText(r.mixed)}`}
  const math=s=>`<span class="math-inline-expression">${esc(s)}</span>`,symfrac=(n,d)=>`<span class="math-fraction" role="img" aria-label="${esc(d)} 분의 ${esc(n)}"><span>${esc(n)}</span><span>${esc(d)}</span></span>`;
  function build(index,difficulty){const r=derive(index),[a,b]=r.coefficient,values=r.values.join(", "),fracText=`${r.fraction[0]}/${r.fraction[1]}`,mixed=mixedText(r.mixed),prompt=`<div><p>계산 결과가 자연수가 되도록 빈칸에 ${r.upperExclusive}보다 작은 자연수를 넣습니다. 가능한 수를 모두 더하세요.</p><p>(1 + ${symfrac("□",r.denominator)}) × ${math(fracText)} × ${math(mixed)}</p></div>`;
   const lines=[`대분수를 가분수로 바꾸어 계산하면 식은 ${symfrac(`${a}×(□+${r.denominator})`,b)}입니다. 분자 ${a}, 분모 ${b}는 서로소이므로, 결과가 자연수가 되려면 □와 ${r.denominator}의 합은 ${b}의 배수여야 합니다.`, `1부터 ${r.upperExclusive-1}까지 이 조건을 확인하면 가능한 수는 ${values}이므로 합은 ${r.sum}입니다.`];
   return{prompt,answer:String(r.sum),solution:`<span class="source52-u2-solution" data-source-answer="${id}">${lines.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{values:[...r.values],sum:r.sum,unique:true},questionModel:{kind:"sum-of-natural-numbers-making-fraction-product-natural",denominator:r.denominator,fraction:[...r.fraction],mixed:[...r.mixed],upperExclusive:r.upperExclusive},sourceValuesExcluded:true}}

  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,r=derive(poolIndex),q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-mixed-number-and-bounded-substitution","standard-divisibility-condition","efficient-congruence-condition"][d+1],reasoningSteps:2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; PDF p.17 / printed p.21 Mission 4; focused source crop + Apple Vision OCR + exhaustive bounded integer check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exhaustive-bounded-integer-enumeration",verifiedValues:[...r.values]})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page21Mission4Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page21Mission4Installed",{value:true});return true}
  return Object.freeze({id,key,pools,gcd,solve,derive,expression,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE21_MISSION5=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e4-mission-5-synthetic",key="source52U2Page21Mission5",pools=Object.freeze([
    Object.freeze({start:[1,8],end:[21,8]}),Object.freeze({start:[2,9],end:[32,9]}),Object.freeze({start:[1,10],end:[51,10]})
  ]),intervalCount=5,targetIndex=3;
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function simplify(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw new Error("분수의 분자·분모를 확인하세요.");const g=gcd(Math.abs(n),d);return Object.freeze([n/g,d/g])}
  function solve(pool){const start=pool?.start,end=pool?.end;if(!Array.isArray(start)||!Array.isArray(end)||start.length!==2||end.length!==2||!start.every(Number.isSafeInteger)||!end.every(Number.isSafeInteger)||start[1]<1||end[1]<1||end[0]*start[1]<=start[0]*end[1])throw new Error("수직선 양 끝의 분수를 확인하세요.");const spanNumerator=end[0]*start[1]-start[0]*end[1],spanDenominator=end[1]*start[1],step=simplify(spanNumerator,spanDenominator*intervalCount),answer=simplify(start[0]*end[1]*intervalCount+spanNumerator*targetIndex,start[1]*end[1]*intervalCount);return Object.freeze({start:Object.freeze([...start]),end:Object.freeze([...end]),intervalCount,targetIndex,step,answer,sumLabel:`${answer[0]}/${answer[1]}`})}
  function fraction([n,d]){return `${n}/${d}`}
  function svgFractionLabel(value,x,y,className,prefix=""){
    const [n,d]=value, width=Math.max(18,14*Math.max(String(n).length,String(d).length)), left=-width/2;
    return `<g class="${className} source52-p21m5-fraction" transform="translate(${x} ${y})" aria-hidden="true">${prefix?`<text x="${left-5}" y="5" text-anchor="end">${esc(prefix)}</text>`:""}<text x="0" y="-9" text-anchor="middle">${n}</text><path d="M${left} -2 h${width}"/><text x="0" y="17" text-anchor="middle">${d}</text></g>`;
  }
  // 2026-11-30 원본 p.21 Mission 5처럼 실선 호 꼭대기에 ‖ 표시, 문제 그림의 ㉮ 자리에는 점을 찍지 않는다.
  function diagram(result,solved=false){const x0=48,x1=572,y=102,dx=(x1-x0)/intervalCount,arcs=Array.from({length:intervalCount},(_,i)=>{const left=x0+i*dx,right=left+dx,mid=(left+right)/2;return `<path class="source52-p21m5-arc" d="M ${left} ${y} Q ${mid} ${y-44} ${right} ${y}" style="stroke-dasharray:none"/><path class="source52-p21m5-division-mark" d="M ${mid-3} ${y-29}v14 M ${mid+3} ${y-29}v14"/>`}).join(""),ticks=Array.from({length:intervalCount+1},(_,i)=>{const x=x0+i*dx;return `<path class="source52-p21m5-tick${i===targetIndex?" is-target":""}" d="M ${x} ${y-6}v12"/>`}).join(""),targetX=x0+targetIndex*dx;
    return `<svg class="geometry-diagram source52-p21m5-numberline${solved?" is-solved":""}" viewBox="0 0 620 225" role="img" aria-label="${solved?`끝점 ${fraction(result.start)}과 ${fraction(result.end)} 사이를 다섯 등분한 수직선, 세 번째 안쪽 눈금 ㉮는 ${fraction(result.answer)}`:`끝점 ${fraction(result.start)}과 ${fraction(result.end)} 사이를 다섯 등분한 수직선, 세 번째 안쪽 눈금이 ㉮`}" data-source52-p21m5-intervals="5" data-source52-p21m5-target-index="3"><path class="source52-p21m5-baseline" d="M ${x0-14} ${y} H ${x1+10} M ${x1+10} ${y}l-13-7v14z M ${x0-14} ${y}l13-7v14z"/>${arcs}${ticks}${svgFractionLabel(result.start,x0,148,"source52-p21m5-endpoint")}${svgFractionLabel(result.end,x1,148,"source52-p21m5-endpoint")}${solved?`<circle class="source52-p21m5-target-dot is-solved" cx="${targetX}" cy="${y}" r="7"/>`:""}<text class="source52-p21m5-target-label" x="${targetX}" y="153" text-anchor="middle">㉮</text>${solved?svgFractionLabel(result.answer,310,202,"source52-p21m5-result","㉮ ="):""}</svg>`
  }
  const math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
  function build(index,difficulty){const r=derive(index),start=fraction(r.start),end=fraction(r.end),step=fraction(r.step),answer=fraction(r.answer),prompt=`<div class="source52-p21m5-question"><p>수직선에서 ㉮가 나타내는 수를 구하세요. 표시된 다섯 간격의 크기는 같습니다.</p>${diagram(r,false)}</div>`,lines=[`두 끝 사이를 다섯 등분하므로 한 간격은 ${math(`(${end}−${start})÷5=${step}`)}입니다.`,`㉮는 왼쪽 끝에서 오른쪽으로 세 간격이므로 ${math(`${start}+3×${step}=${answer}`)}입니다.`];
   return{prompt,answer,solution:`<span class="source52-u2-solution" data-source-answer="${id}">${lines.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{value:answer,step,intervalCount:r.intervalCount,targetIndex:r.targetIndex,unique:true},questionModel:{kind:"equal-interval-number-line-value",start:[...r.start],end:[...r.end],intervalCount:r.intervalCount,targetIndex:r.targetIndex},sourceValuesExcluded:true}}

  function derive(index){return solve(pools[index])}
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,r=derive(poolIndex),q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["equal-interval-step-and-three-tick-count","rational-distance-and-position","fraction-distance-equation"][d+1],reasoningSteps:2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; PDF p.17 / printed p.21 Mission 5; focused number-line crop + Apple Vision OCR + exact-rational interval calculation",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-rational-equal-interval-calculation"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page21Mission5Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page21Mission5Installed",{value:true});return true}
  return Object.freeze({id,key,pools,intervalCount,targetIndex,gcd,simplify,solve,derive,diagram,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE21_MISSION6=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e4-mission-6-synthetic",key="source52U2Page21Mission6",pools=Object.freeze([
    Object.freeze({factors:[[3,8],[3,4],[9,8]],target:[6,1]}),
    Object.freeze({factors:[[3,10],[3,5],[9,10]],target:[12,1]}),
    Object.freeze({factors:[[5,14],[5,7],[15,14]],target:[17,1]})
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>Math.abs(a/gcd(a,b)*b),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function simplify(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<0||d<=0)throw new Error("분수의 분자와 분모를 확인하세요.");const g=gcd(n,d);return Object.freeze([n/g,d/g])}
  function solve(pool){const factors=pool?.factors,target=pool?.target;if(!Array.isArray(factors)||factors.length!==3||!factors.every(f=>Array.isArray(f)&&f.length===2&&f.every(Number.isSafeInteger)&&f[0]>0&&f[1]>0&&gcd(f[0],f[1])===1)||!Array.isArray(target)||target.length!==2||!target.every(Number.isSafeInteger)||target[0]<1||target[1]<1||gcd(...target)!==1)throw new Error("세 분수와 목표 분수를 확인하세요.");const[a,b]=factors[0],base=[b,a],coefficients=factors.map(([n,d])=>simplify(n*base[0],d*base[1])),requiredMultiplier=coefficients.reduce((m,c)=>lcm(m,c[1]),1),step=simplify(base[0]*requiredMultiplier,base[1]),resultMultipliers=coefficients.map(c=>c[0]*(requiredMultiplier/c[1]));if(gcd(...step)!==1||!resultMultipliers.every(Number.isSafeInteger))throw new Error("공통 배수 단계를 정확히 줄일 수 없습니다.");const quotient=Math.floor(target[0]*step[1]/(target[1]*step[0])),ks=[...new Set([Math.max(1,quotient),Math.max(1,quotient+1)])],candidates=ks.map(k=>{const value=simplify(step[0]*k,step[1]),distance=simplify(Math.abs(target[0]*step[1]-target[1]*step[0]*k),target[1]*step[1]);return Object.freeze({k,value,distance})}),best=candidates.reduce((m,c)=>c.distance[0]*m.distance[1]<m.distance[0]*c.distance[1]?c:m),nearest=candidates.filter(c=>c.distance[0]*best.distance[1]===best.distance[0]*c.distance[1]);return Object.freeze({factors:Object.freeze(factors.map(f=>Object.freeze([...f]))),target:Object.freeze([...target]),base:Object.freeze(base),coefficients:Object.freeze(coefficients),requiredMultiplier,step:Object.freeze(step),resultMultipliers:Object.freeze(resultMultipliers),candidates:Object.freeze(candidates),nearest:Object.freeze(nearest),answer:Object.freeze([...best.value]),unique:nearest.length===1})}
  function format([n,d]){if(d===1)return String(n);if(n>d){const whole=Math.floor(n/d),rem=n%d;return rem?`${whole} ${rem}/${d}`:String(whole)}return `${n}/${d}`}
  const fraction=([n,d])=>`${n}/${d}`,derive=index=>solve(pools[index]);
  const math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
  function build(index,difficulty){const r=derive(index),factors=r.factors.map(format),target=format(r.target),step=format(r.step),answer=fraction(r.answer),near=r.candidates.map(c=>`${math(format(c.value))} (거리 ${math(format(c.distance))})`).join(", "),prompt=`<div><p>세 분수 ${factors.map(math).join(", ")} 각각에 같은 양의 분수를 곱하면 모두 자연수가 됩니다. 이 조건을 만족하는 분수 중 ${math(target)}에 가장 가까운 것을 구하세요.</p></div>`,lines=[`첫 분수에 곱한 값이 자연수가 되려면 곱하는 수는 ${math(format(r.base))}의 자연수 배입니다. 나머지 두 조건까지 적용하면 가능한 수는 ${math(step)}의 자연수 배입니다.`,`목표 ${math(target)}의 양쪽에서 가장 가까운 후보와 거리는 ${near}입니다. 두 거리를 비교하면 답은 ${math(answer)}입니다.`];
   return{prompt,answer,solution:`<span class="source52-u2-solution" data-source-answer="${id}">${lines.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{step:[...r.step],nearest:r.nearest.map(c=>({k:c.k,value:[...c.value],distance:[...c.distance]})),unique:r.unique},questionModel:{kind:"nearest-common-natural-product-fraction",factors:r.factors.map(f=>[...f]),target:[...r.target],step:[...r.step]},sourceValuesExcluded:true}}

  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,r=derive(poolIndex),q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["guided-rational-step-and-neighbor-check","standard-integrality-condition-and-distance","efficient-common-step-and-minimum-proof"][d+1],reasoningSteps:2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; PDF p.17 / printed p.21 Mission 6; focused source crop + Apple Vision OCR + exact rational lattice and nearest-neighbor comparison",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-rational-common-multiplier-and-distance-proof"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page21Mission6Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page21Mission6Installed",{value:true});return true}
  return Object.freeze({id,key,pools,gcd,lcm,simplify,solve,derive,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";

  const exported = factory(root || {});
  if (typeof module !== "undefined" && module.exports) module.exports = exported;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const GENERATOR_KEY = "sourceGrade4AdvancedPerpendicularParallel";
  const SOURCE_IDS = Object.freeze([
    "4-2-u4-e1-example-1-1",
    "4-2-u4-e1-example-1-2",
    "4-2-u4-e1-example-1-3",
    "4-2-u4-e1-example-1-4",
    "4-2-u4-e1-mission-1",
    "4-2-u4-e1-mission-2",
    "4-2-u4-e1-mission-3",
    "4-2-u4-e1-mission-4",
    "4-2-u4-e1-mission-5",
    "4-2-u4-e1-mission-6"
  ]);
  const SOURCE_ID_SET = new Set(SOURCE_IDS);
  const KINDS = Object.freeze({
    [SOURCE_IDS[0]]: "example-1-1",
    [SOURCE_IDS[1]]: "example-1-2",
    [SOURCE_IDS[2]]: "example-1-3",
    [SOURCE_IDS[3]]: "example-1-4",
    [SOURCE_IDS[4]]: "mission-1",
    [SOURCE_IDS[5]]: "mission-2",
    [SOURCE_IDS[6]]: "mission-3",
    [SOURCE_IDS[7]]: "mission-4",
    [SOURCE_IDS[8]]: "mission-5",
    [SOURCE_IDS[9]]: "mission-6"
  });

  const POOLS = Object.freeze({
    "example-1-1": Object.freeze([
      { topPart: 5, bottomPart: 7 },
      { topPart: 6, bottomPart: 8 },
      { topPart: 4, bottomPart: 9 }
    ]),
    "example-1-2": Object.freeze([
      { known: [3, 6, 9], missing: 1, total: 19, top: 15, bottom: 18, side: 23 },
      { known: [4, 7, 8], missing: 3, total: 22, top: 17, bottom: 20, side: 26 },
      { known: [2, 5, 9], missing: 4, total: 20, top: 16, bottom: 19, side: 25 }
    ]),
    "example-1-3": Object.freeze([
      { start: 1, step: 1, count: 11 },
      { start: 2, step: 1, count: 11 },
      { start: 1, step: 2, count: 11 }
    ]),
    "example-1-4": Object.freeze([
      { rotation: -90 },
      { rotation: -80 },
      { rotation: -100 }
    ]),
    "mission-1": Object.freeze([
      { distance: 20, distractors: [4, 5, 7, 8, 10, 12, 14] },
      { distance: 18, distractors: [3, 6, 7, 9, 11, 13, 15] },
      { distance: 24, distractors: [5, 8, 9, 12, 14, 16, 19] }
    ]),
    "mission-2": Object.freeze([
      { unit: 6 },
      { unit: 8 },
      { unit: 10 }
    ]),
    "mission-3": Object.freeze([
      { known: [5, 9, 11], missing: 4, total: 29, horizontal: [7, 19], outer: [24, 28, 30] },
      { known: [4, 8, 10], missing: 5, total: 27, horizontal: [8, 17], outer: [22, 26, 29] },
      { known: [6, 7, 12], missing: 6, total: 31, horizontal: [9, 21], outer: [25, 30, 33] }
    ]),
    "mission-4": Object.freeze([
      { leg: 3, moveSeconds: 20, turnUnit: 10, turnSeconds: 2 },
      { leg: 4, moveSeconds: 15, turnUnit: 15, turnSeconds: 3 },
      { leg: 5, moveSeconds: 12, turnUnit: 30, turnSeconds: 4 }
    ]),
    "mission-5": Object.freeze([
      { start: 1, step: 1, turns: 6 },
      { start: 2, step: 1, turns: 6 },
      { start: 1, step: 2, turns: 6 }
    ]),
    "mission-6": Object.freeze([
      { rotation: -90 },
      { rotation: -82 },
      { rotation: -98 }
    ])
  });

  const esc = value => String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;");
  const round = value => Math.round(Number(value) * 1000) / 1000;
  const point = (x, y) => ({ x: Number(x), y: Number(y) });
  const add = (a, b) => point(a.x + b.x, a.y + b.y);
  const scalePoint = (value, scale) => point(value.x * scale, value.y * scale);
  const pointAt = (origin, degrees, distance) => {
    const radians = Number(degrees) * Math.PI / 180;
    return point(origin.x + Math.cos(radians) * distance, origin.y + Math.sin(radians) * distance);
  };
  const angleOf = (from, to) => ((Math.atan2(to.y - from.y, to.x - from.x) * 180 / Math.PI) % 360 + 360) % 360;
  const normalizeLine = degrees => ((Number(degrees) % 180) + 180) % 180;
  const pathPoint = value => `${round(value.x)} ${round(value.y)}`;
  const encoded = value => encodeURIComponent(JSON.stringify(value));
  const chooseTwo = value => value * (value - 1) / 2;

  const style = `<style>
    .source42-pp{font-family:Pretendard,"Malgun Gothic",Arial,sans-serif;overflow:visible}
    .source42-pp .pp-line{fill:none;stroke:#222;stroke-width:1.25;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
    .source42-pp .pp-guide{fill:none;stroke:#666;stroke-width:1;stroke-dasharray:4 3;vector-effect:non-scaling-stroke}
    .source42-pp .pp-dimension{fill:none;stroke:#222;stroke-width:1;vector-effect:non-scaling-stroke}
    .source42-pp .pp-right{fill:none;stroke:#222;stroke-width:1;vector-effect:non-scaling-stroke}
    .source42-pp .pp-answer{fill:none;stroke:#111;stroke-width:2;vector-effect:non-scaling-stroke}
    .geometry-diagram.source42-pp text{font-family:Pretendard,"Malgun Gothic",Arial,sans-serif;font-size:21px;font-weight:400;letter-spacing:0;fill:#111;stroke:none;text-shadow:none}
    .geometry-diagram.source42-pp .pp-name{font-family:Pretendard,"Malgun Gothic",Arial,sans-serif;font-size:20px;dominant-baseline:middle}
    .geometry-diagram.source42-pp .pp-note{font-family:Pretendard,"Malgun Gothic",Arial,sans-serif;font-size:18px;dominant-baseline:middle}
    .geometry-diagram.source42-pp .pp-small{font-size:18px}
    .geometry-diagram.source42-pp[data-model-kind="여러 직선에서 평행선 찾기"] .pp-small,.geometry-diagram.source42-pp[data-model-kind="여러 직선에서 평행선 찾기"] .pp-name{font-size:22px}
    .geometry-diagram.source42-pp .pp-value{text-anchor:middle;dominant-baseline:middle}
  </style>`;

  const svgLine = (a, b, className = "pp-line", attributes = "") => `<line class="${className}" x1="${round(a.x)}" y1="${round(a.y)}" x2="${round(b.x)}" y2="${round(b.y)}"${attributes}/>`;
  const svgPolyline = (points, className = "pp-line", attributes = "") => `<polyline class="${className}" points="${points.map(pathPoint).join(" ")}"${attributes}/>`;
  const svgText = (position, value, className = "pp-value", anchor = "middle", attributes = "") => `<text class="${className}" data-layout-role="label" x="${round(position.x)}" y="${round(position.y)}" text-anchor="${anchor}"${attributes}>${esc(value)}</text>`;
  const svgPlateText = (position, value, className = "pp-value pp-small") => {
    const width = Math.max(36, String(value).length * 12 + 12);
    return `<rect x="${round(position.x - width / 2)}" y="${round(position.y - 15)}" width="${round(width)}" height="30" style="fill:#fff;stroke:none"/>${svgText(position, value, className, "middle", ` data-layout-overlap-ok="true"`)}`;
  };
  const rightMark = (vertex, firstAngle, secondAngle, size = 11) => {
    const a = pointAt(vertex, firstAngle, size);
    const b = add(a, scalePoint(pointAt(point(0, 0), secondAngle, 1), size));
    const c = pointAt(vertex, secondAngle, size);
    return `<path class="pp-right" d="M ${pathPoint(a)} L ${pathPoint(b)} L ${pathPoint(c)}"/>`;
  };
  const dimension = (a, b, label, offset = 0, solved = false) => {
    const angle = angleOf(a, b);
    const normal = pointAt(point(0, 0), angle - 90, offset);
    const start = add(a, normal);
    const end = add(b, normal);
    const tickA1 = pointAt(start, angle - 90, 5);
    const tickA2 = pointAt(start, angle + 90, 5);
    const tickB1 = pointAt(end, angle - 90, 5);
    const tickB2 = pointAt(end, angle + 90, 5);
    const labelAngle = offset < 0 ? angle + 90 : angle - 90;
    const labelDistance = Math.abs(Math.sin(angle * Math.PI / 180)) > 0.8 ? 28 : 13;
    const labelPoint = add(point((start.x + end.x) / 2, (start.y + end.y) / 2), pointAt(point(0, 0), labelAngle, labelDistance));
    const className = solved ? "pp-answer" : "pp-dimension";
    const ignored = ` data-layout-ignore="true"`;
    return `${svgLine(start, end, className, ignored)}${svgLine(tickA1, tickA2, className, ignored)}${svgLine(tickB1, tickB2, className, ignored)}${svgText(labelPoint, label)}`;
  };
  const wrapSvg = (kind, sourceItemId, poolIndex, solved, content, model, width = 560, height = 360) => `<svg class="geometry-diagram source42-pp" style="display:block;width:min(${width}px,100%);height:auto;margin:12px auto;overflow:visible" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(`${kind} ${solved ? "정답" : "문제"} 그림`)}" data-phase="${solved ? "answer" : "problem"}" data-source-item="${esc(sourceItemId)}" data-pool-index="${poolIndex}" data-model-kind="${esc(kind)}" data-geometry-model="${encoded(model)}">${style}${content}</svg>`;

  const clipLine = (center, angle, frame = { left: 45, right: 515, top: 35, bottom: 315 }) => {
    const direction = point(Math.cos(angle * Math.PI / 180), Math.sin(angle * Math.PI / 180));
    let low = -Infinity;
    let high = Infinity;
    for (const [origin, delta, min, max] of [[center.x, direction.x, frame.left, frame.right], [center.y, direction.y, frame.top, frame.bottom]]) {
      if (Math.abs(delta) < 1e-9) {
        if (origin < min || origin > max) throw new Error("직선이 그림 영역 밖에 있습니다.");
        continue;
      }
      const first = (min - origin) / delta;
      const second = (max - origin) / delta;
      low = Math.max(low, Math.min(first, second));
      high = Math.min(high, Math.max(first, second));
    }
    if (!(low < high)) throw new Error("직선의 표시 구간을 계산하지 못했습니다.");
    return [add(center, scalePoint(direction, low)), add(center, scalePoint(direction, high))];
  };

  const regularHexagonModel = rotation => {
    const center = point(280, 168);
    const radius = 108;
    const vertices = Array.from({ length: 6 }, (_, index) => pointAt(center, rotation + index * 60, radius));
    const lines = [];
    for (let index = 0; index < 6; index += 1) lines.push({ a: vertices[index], b: vertices[(index + 1) % 6], role: `side-${index + 1}` });
    for (let index = 0; index < 3; index += 1) lines.push({ a: vertices[index], b: vertices[index + 3], role: `diameter-${index + 1}` });
    const groups = new Map();
    lines.forEach(item => {
      const key = round(normalizeLine(angleOf(item.a, item.b))).toFixed(3);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item.role);
      item.family = key;
    });
    const answer = [...groups.values()].reduce((sum, family) => sum + chooseTwo(family.length), 0);
    return { center, vertices, lines, groups: Object.fromEntries(groups), answer };
  };

  const cubeProjectionModel = rotation => {
    const center = point(280, 170);
    const radius = 105;
    const vertices = Array.from({ length: 6 }, (_, index) => pointAt(center, rotation + index * 60, radius));
    const lines = [];
    for (let index = 0; index < 6; index += 1) lines.push({ a: vertices[index], b: vertices[(index + 1) % 6], role: `outer-${index + 1}` });
    [0, 2, 4].forEach((vertexIndex, index) => lines.push({ a: center, b: vertices[vertexIndex], role: `inside-${index + 1}` }));
    const groups = new Map();
    lines.forEach(item => {
      const key = round(normalizeLine(angleOf(item.a, item.b))).toFixed(3);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item.role);
      item.family = key;
    });
    const answer = [...groups.values()].reduce((sum, family) => sum + chooseTwo(family.length), 0);
    return { center, vertices, lines, groups: Object.fromEntries(groups), answer };
  };

  const deriveCase = (kind, rawData) => {
    const data = JSON.parse(JSON.stringify(rawData));
    if (kind === "example-1-1") return { ...data, answer: data.topPart + data.bottomPart };
    if (kind === "example-1-2") return { ...data, answer: data.total - data.known.reduce((sum, value) => sum + value, 0) };
    if (kind === "example-1-3") {
      const lengths = Array.from({ length: data.count }, (_, index) => data.start + index * data.step);
      const horizontalLengths = lengths.filter((_, index) => (index + 1) % 2 === 0);
      return { ...data, lengths, horizontalLengths, answer: horizontalLengths.reduce((sum, value) => sum + value, 0) };
    }
    if (kind === "example-1-4") {
      const geometry = regularHexagonModel(data.rotation);
      return { ...data, geometry, answer: geometry.answer };
    }
    if (kind === "mission-1") return { ...data, pair: ["가", "나"], answer: `가와 나, ${data.distance}cm` };
    if (kind === "mission-2") return { ...data, parts: [data.unit, data.unit * 2, data.unit * 4], total: data.unit * 7, answer: data.unit * 6 };
    if (kind === "mission-3") return { ...data, answer: data.total - data.known.reduce((sum, value) => sum + value, 0) };
    if (kind === "mission-4") {
      const moveTime = data.leg * 2 * data.moveSeconds;
      const turnTime = 90 / data.turnUnit * data.turnSeconds;
      return { ...data, moveTime, turnTime, answer: moveTime + turnTime };
    }
    if (kind === "mission-5") {
      const lengths = Array.from({ length: data.turns + 1 }, (_, index) => data.start + index * data.step);
      const perpendicularMoves = [lengths[1], -lengths[3], lengths[5]];
      return { ...data, lengths, perpendicularMoves, answer: Math.abs(perpendicularMoves.reduce((sum, value) => sum + value, 0)) };
    }
    if (kind === "mission-6") {
      const geometry = cubeProjectionModel(data.rotation);
      return { ...data, geometry, answer: geometry.answer };
    }
    throw new Error(`지원하지 않는 수선과 평행선 유형입니다: ${kind}`);
  };

  const example11Diagram = (facts, solved, sourceItemId, poolIndex) => {
    const unit = 11;
    const topY = 55;
    const bottomY = topY + facts.answer * unit;
    const topStart = point(145, topY);
    const footX = topStart.x + facts.topPart * unit;
    const topFoot = point(footX, topY);
    const bottomFoot = point(footX, bottomY);
    const diagonalEnd = point(footX + facts.bottomPart * unit, bottomY);
    const topLine = [point(65, topY), point(495, topY)];
    const bottomLine = [point(65, bottomY), point(495, bottomY)];
    const angleCenter = diagonalEnd;
    const radius = 27;
    const arcStart = pointAt(angleCenter, 225, radius);
    const arcEnd = pointAt(angleCenter, 360, radius);
    const angleArc = `<path class="pp-dimension" d="M ${pathPoint(arcStart)} A ${radius} ${radius} 0 0 1 ${pathPoint(arcEnd)}"/>${svgText(pointAt(angleCenter, 292.5, 48), "135°")}`;
    const answerDimension = solved ? dimension(topFoot, bottomFoot, `${facts.answer} cm`, -32, true) : "";
    const content = `${svgLine(...topLine)}${svgLine(...bottomLine)}${svgLine(topStart, diagonalEnd)}${svgLine(topFoot, bottomFoot)}${rightMark(bottomFoot, 180, 270)}${angleArc}${dimension(topStart, topFoot, `${facts.topPart} cm`, 18)}${dimension(bottomFoot, diagonalEnd, `${facts.bottomPart} cm`, -18)}${answerDimension}${svgText(point(48, topY), "가", "pp-name")}${svgText(point(48, bottomY), "나", "pp-name")}`;
    const model = { kind: "example-1-1", angle: 135, topPart: facts.topPart, bottomPart: facts.bottomPart, horizontalShift: facts.answer, perpendicularDistance: facts.answer, answer: facts.answer };
    return wrapSvg("빗선의 두 부분과 평행선 사이 거리", sourceItemId, poolIndex, solved, content, model, 560, Math.max(290, bottomY + 65));
  };

  const example12Diagram = (facts, solved, sourceItemId, poolIndex) => {
    const topY = 45;
    const bottomY = 305;
    const scale = (bottomY - topY) / facts.total;
    const rightX = 430;
    const points = [point(155, topY), point(rightX, topY)];
    let current = point(rightX, topY);
    const verticals = [...facts.known, facts.missing];
    verticals.forEach((length, index) => {
      current = point(current.x, current.y + length * scale);
      points.push(current);
      if (index < verticals.length - 1) {
        current = point(current.x - 48, current.y);
        points.push(current);
      }
    });
    points.push(point(145, bottomY), point(155, topY));
    const labels = [];
    let cursorY = topY;
    verticals.forEach((length, index) => {
      const midpoint = cursorY + length * scale / 2;
      const x = rightX - index * 48;
      const value = index === verticals.length - 1 && !solved ? "□ cm" : `${length} cm`;
      if (index === verticals.length - 1 && length * scale < 28) {
        const target = point(x, midpoint);
        const bend = point(x + 35, midpoint - 30);
        const textPosition = point(x + 82, midpoint - 30);
        labels.push(`${svgPolyline([target, bend, point(textPosition.x - 30, textPosition.y)], "pp-dimension", ` data-layout-ignore="true"`)}${svgText(textPosition, value)}`);
      } else {
        labels.push(svgText(point(x + (index === verticals.length - 1 ? 100 : 60), midpoint), value));
      }
      cursorY += length * scale;
    });
    const content = `${svgPolyline(points)}${labels.join("")}${dimension(point(155, topY), point(rightX, topY), `${facts.top} cm`, -13)}${dimension(point(145, bottomY), point(rightX - 144, bottomY), `${facts.bottom} cm`, 14)}${dimension(point(155, topY), point(145, bottomY), `${facts.side} cm`, -25)}${dimension(point(505, topY), point(505, bottomY), `${facts.total} cm`, 0, solved)}${solved ? svgText(point(280, 343), `□ = ${facts.answer} cm`, "pp-note") : ""}`;
    const model = { kind: "example-1-2", knownVerticals: facts.known, missing: facts.missing, totalPerpendicularDistance: facts.total, outerDistractors: [facts.top, facts.bottom, facts.side], answer: facts.answer };
    return wrapSvg("꺾인 선분과 평행선 사이 거리", sourceItemId, poolIndex, solved, content, model, 560, 370);
  };

  const meanderPoints = lengths => {
    const points = [point(0, 0)];
    let x = 0;
    let y = 0;
    lengths.forEach((length, index) => {
      const number = index + 1;
      if (number % 2 === 0) x += length;
      else y += number % 4 === 1 ? length : -length;
      points.push(point(x, y));
    });
    return points;
  };

  const fitPoints = (points, frame) => {
    const minX = Math.min(...points.map(value => value.x));
    const maxX = Math.max(...points.map(value => value.x));
    const minY = Math.min(...points.map(value => value.y));
    const maxY = Math.max(...points.map(value => value.y));
    const scale = Math.min((frame.right - frame.left) / Math.max(1, maxX - minX), (frame.bottom - frame.top) / Math.max(1, maxY - minY));
    return points.map(value => point(frame.left + (value.x - minX) * scale, frame.top + (value.y - minY) * scale));
  };

  const example13Diagram = (facts, solved, sourceItemId, poolIndex) => {
    const raw = meanderPoints(facts.lengths);
    const previewRaw = meanderPoints(facts.lengths.slice(0, solved ? 7 : 5));
    const previewMinY = Math.min(...previewRaw.map(value => value.y));
    const previewMaxY = Math.max(...previewRaw.map(value => value.y));
    const previewMaxX = Math.max(...previewRaw.map(value => value.x));
    const previewScale = Math.min(22, 290 / Math.max(1, previewMaxX), 175 / Math.max(1, previewMaxY - previewMinY));
    const preview = previewRaw.map(value => point(90 + value.x * previewScale, 70 + (value.y - previewMinY) * previewScale));
    const labelOffsets = [point(-42, 0), point(12, 30), point(42, 0), point(0, -30), point(44, 0)];
    const labels = facts.lengths.slice(0, 5).map((length, index) => {
      const a = preview[index];
      const b = preview[index + 1];
      const midpoint = point((a.x + b.x) / 2, (a.y + b.y) / 2);
      return svgText(add(midpoint, labelOffsets[index]), `${length} cm`, "pp-value pp-small");
    }).join("");
    const firstVerticalX = preview[0].x;
    const previewRight = Math.max(...preview.map(value => value.x));
    const lastVerticalX = 500;
    const lastVertical = solved ? svgLine(point(lastVerticalX, 65), point(lastVerticalX, 282)) : "";
    const cornerMarks = preview.slice(1, -1).map((vertex, index) => rightMark(vertex, angleOf(vertex, preview[index]), angleOf(vertex, preview[index + 2]), 9)).join("");
    const answerGuide = solved ? `${svgLine(point(firstVerticalX, 225), point(firstVerticalX, 315), "pp-guide")}${svgLine(point(lastVerticalX, 282), point(lastVerticalX, 315), "pp-guide")}${dimension(point(firstVerticalX, 315), point(lastVerticalX, 315), `${facts.answer} cm`, 0, true)}` : "";
    const content = `${svgPolyline(preview)}${lastVertical}${cornerMarks}${labels}${svgText(point(solved ? (previewRight + lastVerticalX) / 2 : previewRight + 40, 178), solved ? "⋯" : "……", "pp-value")}${answerGuide}`;
    const model = { kind: "example-1-3", lengths: facts.lengths, verticalSupportingLinePositions: raw.filter((_, index) => index % 2 === 0).map(value => value.x), horizontalTravel: facts.horizontalLengths, answer: facts.answer };
    return wrapSvg("이어 그린 수선의 가장 먼 거리", sourceItemId, poolIndex, solved, content, model, 560, 350);
  };

  const familyDiagram = (geometry, solved, sourceItemId, poolIndex, kind) => {
    const lines = geometry.lines.map(item => svgLine(item.a, item.b, solved ? "pp-line pp-answer" : "pp-line", ` data-line-role="${item.role}" data-line-family="${item.family}"`)).join("");
    const note = solved ? svgText(point(280, 326), `세 방향마다 3개씩: 3쌍 × 3 = ${geometry.answer}쌍`, "pp-note") : "";
    const centerDot = kind === "mission-6" ? `<circle cx="${geometry.center.x}" cy="${geometry.center.y}" r="2" fill="#222"/>` : "";
    const model = { kind, lineFamilies: geometry.groups, familySizes: Object.values(geometry.groups).map(values => values.length), answer: geometry.answer };
    return wrapSvg(kind === "mission-6" ? "정육면체 모양의 평행선" : "정육각형의 평행선", sourceItemId, poolIndex, solved, `${lines}${centerDot}${note}`, model, 560, 350);
  };

  const mission1Diagram = (facts, solved, sourceItemId, poolIndex) => {
    const targetAngle = 18;
    const targetA = point(255, 135);
    const normalAngle = targetAngle + 90;
    const pixelDistance = 88;
    const targetB = pointAt(targetA, normalAngle, pixelDistance);
    const definitions = [
      { name: "가", center: targetA, angle: targetAngle },
      { name: "나", center: targetB, angle: targetAngle },
      { name: "다", center: point(280, 195), angle: -14 },
      { name: "라", center: point(300, 245), angle: 0 },
      { name: "마", center: point(195, 165), angle: 72 },
      { name: "바", center: point(290, 175), angle: 90 },
      { name: "사", center: point(382, 178), angle: -64 }
    ];
    const lineMarkup = definitions.map((definition, index) => {
      const ends = clipLine(definition.center, definition.angle);
      const endpoint = ends[index % 2];
      const fromCenter = point(endpoint.x - 280, endpoint.y - 175);
      const magnitude = Math.max(1, Math.hypot(fromCenter.x, fromCenter.y));
      const labelPoint = add(endpoint, point(fromCenter.x * 24 / magnitude, fromCenter.y * 24 / magnitude));
      return `${svgLine(ends[0], ends[1], solved && (definition.name === "가" || definition.name === "나") ? "pp-line pp-answer" : "pp-line", ` data-line-name="${definition.name}" data-line-angle="${definition.angle}"`)}${svgText(labelPoint, definition.name, "pp-name")}`;
    }).join("");
    const connectorStart = targetA;
    const connectorEnd = targetB;
    const measuredLines = [
      { definition: definitions[4], travel: -76, side: -1, value: facts.distractors[0] },
      { definition: definitions[5], travel: -25, side: 1, value: facts.distractors[1] },
      { definition: definitions[6], travel: 84, side: 1, value: facts.distractors[2] },
      { definition: definitions[2], travel: -116, side: -1, value: facts.distractors[3] },
      { definition: definitions[3], travel: 96, side: 1, value: facts.distractors[4] }
    ];
    const distractorMarks = measuredLines.map(item => {
      const anchor = pointAt(item.definition.center, item.definition.angle, item.travel);
      const normal = item.definition.angle + item.side * 90;
      const end = pointAt(anchor, normal, 18);
      const labelPoint = pointAt(end, normal, 22);
      return `${svgLine(anchor, end, "pp-dimension", ` data-layout-ignore="true"`)}${rightMark(anchor, item.definition.angle, normal, 7)}${svgPlateText(labelPoint, `${item.value} cm`)}`;
    }).join("");
    const connectorMidpoint = point((connectorStart.x + connectorEnd.x) / 2, (connectorStart.y + connectorEnd.y) / 2);
    const distanceMark = `${svgLine(connectorStart, connectorEnd, solved ? "pp-answer" : "pp-dimension", ` data-distance-cm="${facts.distance}" data-layout-ignore="true"`)}${rightMark(connectorStart, targetAngle, normalAngle, 9)}${rightMark(connectorEnd, targetAngle, normalAngle, 9)}${svgPlateText(add(connectorMidpoint, pointAt(point(0, 0), targetAngle, 50)), `${facts.distance} cm`)}`;
    const answerNote = solved ? svgText(point(280, 370), `가 ∥ 나, 거리 ${facts.distance} cm`, "pp-note") : "";
    const model = { kind: "mission-1", lines: definitions.map(value => ({ name: value.name, angle: normalizeLine(value.angle) })), uniqueParallelPair: facts.pair, perpendicularDistance: facts.distance, answer: facts.answer };
    return wrapSvg("여러 직선에서 평행선 찾기", sourceItemId, poolIndex, solved, `${lineMarkup}${distanceMark}${distractorMarks}${answerNote}`, model, 560, 395);
  };

  const mission2Diagram = (facts, solved, sourceItemId, poolIndex) => {
    const left = 80;
    const right = 480;
    const yTop = 65;
    const yBottom = 255;
    const positions = [left];
    let running = 0;
    facts.parts.forEach(part => {
      running += part;
      positions.push(left + (right - left) * running / facts.total);
    });
    const names = ["가", "나", "다", "라"];
    const lines = positions.map((x, index) => `${svgLine(point(x, yTop), point(x, yBottom), solved ? "pp-line pp-answer" : "pp-line", ` data-line-name="${names[index]}" data-line-angle="90"`)}${svgText(point(x, 43), names[index], "pp-name")}`).join("");
    const upper = svgLine(point(left, 215), point(right, 89));
    const totalDimension = dimension(point(left, 295), point(right, 295), `${facts.total} cm`, 0);
    const partLabels = solved ? facts.parts.map((part, index) => svgText(point((positions[index] + positions[index + 1]) / 2, 244), String(part), "pp-value pp-small")).join("") : "";
    const answerNote = solved ? svgText(point(280, 326), `나와 라 사이: ${facts.parts[1]} + ${facts.parts[2]} = ${facts.answer} cm`, "pp-note") : "";
    const model = { kind: "mission-2", ratio: [1, 2, 4], parts: facts.parts, total: facts.total, targetParts: facts.parts.slice(1), answer: facts.answer };
    return wrapSvg("네 평행선 사이 거리", sourceItemId, poolIndex, solved, `${lines}${upper}${totalDimension}${partLabels}${answerNote}`, model, 560, 350);
  };

  const mission3Diagram = (facts, solved, sourceItemId, poolIndex) => {
    const topY = 48;
    const bottomY = 306;
    const scale = (bottomY - topY) / facts.total;
    const verticals = [facts.known[0], facts.known[1], facts.missing, facts.known[2]];
    const horizontalPixels = [72, 105, -92];
    const points = [point(155, topY)];
    let current = points[0];
    verticals.forEach((length, index) => {
      current = point(current.x, current.y + length * scale);
      points.push(current);
      if (index < horizontalPixels.length) {
        current = point(current.x + horizontalPixels[index], current.y);
        points.push(current);
      }
    });
    const outer = [point(155, topY), point(435, topY), point(475, bottomY), point(120, bottomY)];
    const verticalLabels = [];
    let y = topY;
    let x = 155;
    const verticalLabelOffsets = [-34, 34, 38, -36];
    verticals.forEach((length, index) => {
      const label = index === 2 && !solved ? "□ cm" : `${length} cm`;
      verticalLabels.push(svgText(point(x + verticalLabelOffsets[index], y + length * scale / 2), label));
      y += length * scale;
      if (index < horizontalPixels.length) x += horizontalPixels[index];
    });
    const firstHorizontalMidpoint = point((points[1].x + points[2].x) / 2, points[1].y - 18);
    const thirdHorizontalMidpoint = point((points[5].x + points[6].x) / 2, points[5].y + 20);
    const content = `${svgPolyline([...outer, outer[0]])}${svgPolyline(points)}${verticalLabels.join("")}${svgText(firstHorizontalMidpoint, `${facts.horizontal[0]} cm`)}${svgText(thirdHorizontalMidpoint, `${facts.horizontal[1]} cm`)}${dimension(outer[0], outer[1], `${facts.outer[0]} cm`, -12)}${dimension(outer[3], outer[2], `${facts.outer[1]} cm`, 13)}${dimension(outer[1], outer[2], `${facts.outer[2]} cm`, 26)}${solved ? svgText(point(280, 345), `□ = ${facts.answer} cm`, "pp-note") : ""}`;
    const model = { kind: "mission-3", verticalParts: verticals, known: facts.known, missing: facts.missing, farthestParallelDistance: facts.total, answer: facts.answer };
    return wrapSvg("꺾인 도형의 빈 길이", sourceItemId, poolIndex, solved, content, model, 560, 370);
  };

  const mission4Diagram = (facts, solved, sourceItemId, poolIndex) => {
    const start = point(400, 55);
    const turn = point(235, 200);
    const end = point(400, 345);
    const angleFirst = angleOf(turn, start);
    const angleSecond = angleOf(turn, end);
    const firstMidpoint = point((start.x + turn.x) / 2, (start.y + turn.y) / 2);
    const secondMidpoint = point((turn.x + end.x) / 2, (turn.y + end.y) / 2);
    const content = `${svgPolyline([start, turn, end], solved ? "pp-answer" : "pp-line")}${rightMark(turn, angleFirst, angleSecond, 14)}${svgText(point(446, 42), "출발점", "pp-name")}${svgText(point(448, 363), "도착점", "pp-name")}${svgText(add(firstMidpoint, pointAt(point(0, 0), angleFirst - 90, 40)), `${facts.leg} m`)}${svgText(add(secondMidpoint, pointAt(point(0, 0), angleSecond + 90, 40)), `${facts.leg} m`)}${solved ? svgText(point(122, 205), `이동 ${facts.moveTime}초 + 회전 ${facts.turnTime}초`, "pp-note") : ""}`;
    const model = { kind: "mission-4", legLengths: [facts.leg, facts.leg], turnAngle: 90, moveSecondsPerMeter: facts.moveSeconds, turnUnit: facts.turnUnit, turnSecondsPerUnit: facts.turnSeconds, moveTime: facts.moveTime, turnTime: facts.turnTime, answer: facts.answer };
    return wrapSvg("수직인 두 길을 따라가는 시간", sourceItemId, poolIndex, solved, content, model, 560, 390);
  };

  const spiralPoints = lengths => {
    const points = [point(0, 0)];
    let direction = 0;
    lengths.forEach((length, index) => {
      if (index > 0) direction -= 90;
      points.push(pointAt(points[points.length - 1], direction, length));
    });
    return points;
  };

  const mission5Diagram = (facts, solved, sourceItemId, poolIndex) => {
    const raw = solved ? spiralPoints(facts.lengths) : spiralPoints(facts.lengths.slice(0, 3)).map(value => point(-value.y, value.x));
    const fitted = fitPoints(raw, solved ? { left: 65, right: 495, top: 30, bottom: 310 } : { left: 200, right: 360, top: 60, bottom: 300 });
    const labelOffsets = solved ? [point(0, 30), point(36, 0), point(0, -32)] : [point(-40, 0), point(0, 28), point(42, 0)];
    const cornerMarks = solved ? "" : fitted.slice(1, -1).map((vertex, index) => rightMark(vertex, angleOf(vertex, fitted[index]), angleOf(vertex, fitted[index + 2]), 11)).join("");
    const labels = facts.lengths.slice(0, 3).map((length, index) => {
      const a = fitted[index];
      const b = fitted[index + 1];
      const midpoint = point((a.x + b.x) / 2, (a.y + b.y) / 2);
      return svgText(add(midpoint, labelOffsets[index]), `${length} cm`, "pp-value pp-small");
    }).join("");
    const initialA = fitted[0];
    const initialB = fitted[1];
    const finalA = fitted[fitted.length - 2];
    const finalB = fitted[fitted.length - 1];
    const firstY = (initialA.y + initialB.y) / 2;
    const lastY = (finalA.y + finalB.y) / 2;
    const answerGuide = solved ? `${svgLine(point(55, firstY), point(510, firstY), "pp-guide")}${svgLine(point(55, lastY), point(510, lastY), "pp-guide")}${dimension(point(520, firstY), point(520, lastY), `${facts.answer} cm`, 0, true)}` : "";
    const content = `${svgPolyline(fitted)}${cornerMarks}${labels}${answerGuide}`;
    const model = { kind: "mission-5", lengths: facts.lengths, turns: facts.turns, turnDirection: "counterclockwise", perpendicularMoves: facts.perpendicularMoves, answer: facts.answer };
    return wrapSvg("길이가 늘어나는 수선", sourceItemId, poolIndex, solved, content, model, 560, 370);
  };

  const diagrams = Object.freeze({
    "example-1-1": example11Diagram,
    "example-1-2": example12Diagram,
    "example-1-3": example13Diagram,
    "example-1-4": (facts, solved, sourceItemId, poolIndex) => familyDiagram(facts.geometry, solved, sourceItemId, poolIndex, "example-1-4"),
    "mission-1": mission1Diagram,
    "mission-2": mission2Diagram,
    "mission-3": mission3Diagram,
    "mission-4": mission4Diagram,
    "mission-5": mission5Diagram,
    "mission-6": (facts, solved, sourceItemId, poolIndex) => familyDiagram(facts.geometry, solved, sourceItemId, poolIndex, "mission-6")
  });

  const promptFor = (kind, facts) => {
    if (kind === "example-1-1") return `그림에서 직선 가와 나는 서로 평행합니다. 두 직선 사이의 거리를 구하세요.`;
    if (kind === "example-1-2") return `그림에서 가장 먼 평행선 사이의 거리는 ${facts.total}cm입니다. □로 표시한 선분의 길이를 구하세요.`;
    if (kind === "example-1-3") return `서로 수직인 선분을 이어 그었습니다. 선분의 길이는 ${facts.start}cm부터 ${facts.step}cm씩 늘어나고, 선분은 모두 ${facts.count}개입니다. 가장 먼 평행선 사이의 거리를 구하세요.`;
    if (kind === "example-1-4") return "정육각형의 모든 변과 세 대각선을 직선으로 늘였습니다. 평행한 두 직선은 모두 몇 쌍인지 구하세요.";
    if (kind === "mission-1") return "그림의 직선 중 평행한 두 직선을 찾고, 두 직선 사이의 거리를 구하세요.";
    if (kind === "mission-2") return `직선 가, 나, 다, 라는 서로 평행합니다. 가와 라 사이의 거리는 ${facts.total}cm이고, 나와 다 사이는 가와 나 사이의 2배, 다와 라 사이는 나와 다 사이의 2배입니다. 나와 라 사이의 거리를 구하세요.`;
    if (kind === "mission-3") return `그림에서 가장 먼 평행선 사이의 거리는 ${facts.total}cm입니다. □로 표시한 선분의 길이를 구하세요.`;
    if (kind === "mission-4") return `로봇이 1m를 가는 데 ${facts.moveSeconds}초, 왼쪽으로 ${facts.turnUnit}° 방향을 바꾸는 데 ${facts.turnSeconds}초가 걸립니다. 두 길이 서로 수직일 때, 출발점에서 도착점까지 가는 데 걸리는 시간을 구하세요.`;
    if (kind === "mission-5") return `길이가 ${facts.start}cm인 선분의 끝에서 길이를 ${facts.step}cm씩 늘리며 시계 반대 방향으로 수선을 그었습니다. 수선을 ${facts.turns}번 그었을 때 처음 선분과 마지막 선분 사이의 거리를 구하세요.`;
    if (kind === "mission-6") return "그림의 각 선분을 직선으로 늘였습니다. 평행한 두 직선은 모두 몇 쌍인지 구하세요.";
    throw new Error(`문장을 만들 수 없는 유형입니다: ${kind}`);
  };

  const solutionFor = (kind, facts) => {
    if (kind === "example-1-1") return `135°와 이웃한 작은 각은 45°입니다. 빗선이 가로와 세로로 움직인 길이는 같으므로 두 직선 사이의 거리는 <span class="math-inline-expression">${facts.topPart}+${facts.bottomPart}=${facts.answer}</span>cm입니다.`;
    if (kind === "example-1-2") return `평행선 사이의 거리는 꺾인 수선의 세로 길이를 모두 더한 값입니다. <span class="math-inline-expression">${facts.total}-(${facts.known.join("+")})=${facts.answer}</span>cm입니다.`;
    if (kind === "example-1-3") return `가장 왼쪽과 가장 오른쪽의 세로선 사이 거리는 가로 선분의 길이를 모두 더한 값입니다. <span class="math-inline-expression">${facts.horizontalLengths.join("+")}=${facts.answer}</span>cm입니다.`;
    if (kind === "example-1-4") return `직선은 세 방향으로 나뉘고, 각 방향에는 서로 평행한 직선이 3개씩 있습니다. 한 방향에서 3쌍이므로 <span class="math-inline-expression">3×3=${facts.answer}</span>쌍입니다.`;
    if (kind === "mission-1") return `같은 방향인 직선은 가와 나뿐입니다. 두 직선에 수직인 선분의 길이가 ${facts.distance}cm이므로 답은 ${facts.answer}입니다.`;
    if (kind === "mission-2") return `가와 나 사이를 한 부분으로 보면 세 구간은 1:2:4입니다. 한 부분은 <span class="math-inline-expression">${facts.total}÷7=${facts.unit}</span>cm이고, 나와 라 사이는 6부분이므로 <span class="math-inline-expression">${facts.unit}×6=${facts.answer}</span>cm입니다.`;
    if (kind === "mission-3") return `위쪽과 아래쪽 평행선 사이의 수선은 ${facts.known.join("cm, ")}cm와 □cm로 나뉩니다. <span class="math-inline-expression">${facts.total}-(${facts.known.join("+")})=${facts.answer}</span>cm입니다.`;
    if (kind === "mission-4") return `이동 시간은 <span class="math-inline-expression">${facts.leg}×2×${facts.moveSeconds}=${facts.moveTime}</span>초입니다. 90°를 도는 시간은 <span class="math-inline-expression">90÷${facts.turnUnit}×${facts.turnSeconds}=${facts.turnTime}</span>초이므로 모두 ${facts.answer}초입니다.`;
    if (kind === "mission-5") return `처음 선분과 마지막 선분에 수직인 방향으로 움직인 길이는 <span class="math-inline-expression">${facts.perpendicularMoves.map(value => value < 0 ? `(${value})` : value).join("+")}=${facts.answer}</span>cm입니다.`;
    if (kind === "mission-6") return `직선은 세 방향으로 나뉘고 각 방향에 3개씩 있습니다. 한 방향마다 3쌍이므로 <span class="math-inline-expression">3×3=${facts.answer}</span>쌍입니다.`;
    throw new Error(`풀이를 만들 수 없는 유형입니다: ${kind}`);
  };

  const buildGenerated = (sourceItemId, poolIndex) => {
    const kind = KINDS[sourceItemId];
    if (!kind) throw new Error(`등록되지 않은 수선과 평행선 원문 ID입니다: ${sourceItemId}`);
    const pool = POOLS[kind];
    if (!pool || pool.length !== 3) throw new Error(`${sourceItemId}의 검증 풀이 정확히 3개가 아닙니다.`);
    const facts = deriveCase(kind, pool[poolIndex]);
    if (facts.answer !== facts.missing && (kind === "example-1-2" || kind === "mission-3")) throw new Error(`${sourceItemId}의 빈 길이 계산이 원자료와 다릅니다.`);
    const problemDiagram = diagrams[kind](facts, false, sourceItemId, poolIndex);
    const answerDiagram = diagrams[kind](facts, true, sourceItemId, poolIndex);
    const evidenceModel = { sourceItemId, kind, poolIndex, facts, answer: facts.answer, uniqueAnswerCount: 1 };
    const evidence = `<span hidden data-source-item="${esc(sourceItemId)}" data-pool-index="${poolIndex}" data-answer-contract="single" data-unique-answer-count="1" data-geometry-model="${encoded(evidenceModel)}"></span>`;
    return {
      prompt: `${promptFor(kind, facts)}${problemDiagram}${evidence}`,
      answer: facts.answer,
      solution: solutionFor(kind, facts),
      answerVisual: `<div class="verified-answer-diagram source42-perpendicular-parallel-answer" data-answer-source="${esc(sourceItemId)}" data-verified-pool-index="${poolIndex}">${answerDiagram}</div>`,
      generationMode: "fixed-verified-pool",
      verifiedPoolIndex: poolIndex,
      verifiedVariantCount: 3,
      sourceItemId,
      generator: GENERATOR_KEY,
      variantProvenance: poolIndex === 0 ? "source-values" : "source-structure-variant",
      answerCandidateCount: 1,
      answerVisualRequired: true,
      answerVisualStatus: "verified",
      difficultyDesign: "source-structure",
      difficultyEvidence: {
        sourceTier: "심화",
        sourceStructurePreserved: true,
        numericChangeOnly: false,
        figureRequired: true,
        sourceTask: sourceItemId.includes("mission") ? "Mission" : "예제"
      }
    };
  };

  const allTypes = curriculum => (curriculum?.semesters || [])
    .flatMap(semester => semester.units || [])
    .flatMap(unit => unit.subunits || [])
    .flatMap(subunit => subunit.types || []);

  const markReady = targetRoot => {
    const matches = allTypes(targetRoot.HSE_CURRICULUM).filter(type => SOURCE_ID_SET.has(type.sourceItemId));
    matches.forEach(type => Object.assign(type, {
      generatorKey: GENERATOR_KEY,
      reviewLocked: false,
      reviewReason: "",
      generationMode: "fixed-verified-pool",
      verifiedVariantTarget: 3,
      verifiedVariantCount: 3,
      verifiedVariantProvenance: ["source-values", "source-structure-variant", "source-structure-variant"],
      answerVisualRequired: true,
      answerVisualStatus: "verified",
      status: "verified"
    }));
    return matches;
  };

  const install = targetRoot => {
    const api = targetRoot?.HSE_GENERATORS;
    if (!api || typeof api.generate !== "function" || typeof api.generatorKey !== "function") return false;
    if (api.__sourceGrade4AdvancedPerpendicularParallelInstalled) {
      markReady(targetRoot);
      return true;
    }
    const originalGeneratorKey = api.generatorKey.bind(api);
    const originalGenerate = api.generate.bind(api);
    api.generatorKey = type => SOURCE_ID_SET.has(type?.sourceItemId) || type?.generatorKey === GENERATOR_KEY
      ? GENERATOR_KEY
      : originalGeneratorKey(type);
    api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
      if (!SOURCE_ID_SET.has(type?.sourceItemId) && type?.generatorKey !== GENERATOR_KEY) return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
      if (!SOURCE_ID_SET.has(type?.sourceItemId)) throw new Error(`허용되지 않은 ${GENERATOR_KEY} 원문 ID입니다: ${type?.sourceItemId || "없음"}`);
      const requestedVariant = Number.isInteger(variant) ? variant : Number.isInteger(type?.variant) ? type.variant : 0;
      const poolIndex = ((requestedVariant % 3) + 3) % 3;
      return buildGenerated(type.sourceItemId, poolIndex);
    };
    Object.defineProperty(api, "__sourceGrade4AdvancedPerpendicularParallelInstalled", { value: true, configurable: false });
    markReady(targetRoot);
    return true;
  };

  const exported = Object.freeze({
    GENERATOR_KEY,
    SOURCE_IDS,
    KINDS,
    POOLS,
    point,
    pointAt,
    angleOf,
    normalizeLine,
    deriveCase,
    regularHexagonModel,
    cubeProjectionModel,
    buildGenerated,
    markReady,
    install
  });
  root.HSE_SOURCE_42_PERPENDICULAR_PARALLEL = exported;
  install(root);
  return exported;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
