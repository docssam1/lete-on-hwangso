
try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U4_PAGE45_MISSION4=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u4-e2-mission-4",key="source52SameDirectionSpeedDistanceGapPage45Mission4";
  const pools=Object.freeze([
    Object.freeze({carSpeedCents:7260,busPer15Cents:1920,durationMinutes:150}),
    Object.freeze({carSpeedCents:8130,busPer15Cents:2160,durationMinutes:180}),
    Object.freeze({carSpeedCents:10470,busPer15Cents:2730,durationMinutes:120}),
    Object.freeze({carSpeedCents:7620,busPer15Cents:2010,durationMinutes:132}),
    Object.freeze({carSpeedCents:8150,busPer15Cents:2170,durationMinutes:156}),
    Object.freeze({carSpeedCents:9240,busPer15Cents:2410,durationMinutes:168}),
    Object.freeze({carSpeedCents:6870,busPer15Cents:1820,durationMinutes:192}),
    Object.freeze({carSpeedCents:9780,busPer15Cents:2550,durationMinutes:204}),
    Object.freeze({carSpeedCents:10560,busPer15Cents:2710,durationMinutes:222})
  ]);
  const fmtCents=value=>{const whole=Math.floor(value/100),rem=value%100;if(!rem)return String(whole);return `${whole}.${String(rem).padStart(2,"0").replace(/0+$/g,"")}`;};
  const fmtDuration=m=>`${Math.floor(m/60)}시간${m%60?` ${m%60}분`:""}`;
  const esc=value=>String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  function calculate(pool){
    if(!pool||![pool.carSpeedCents,pool.busPer15Cents,pool.durationMinutes].every(Number.isSafeInteger)||pool.carSpeedCents<=0||pool.busPer15Cents<=0||pool.durationMinutes<=0||pool.durationMinutes%6!==0)throw new TypeError("확인된 속력과 시간 조건만 사용할 수 있습니다.");
    const busHourlyCents=pool.busPer15Cents*4;
    if(busHourlyCents<=pool.carSpeedCents)throw new RangeError("같은 방향 거리 차 계산에서는 버스가 더 빠른 풀만 사용할 수 있습니다.");
    const carNumerator=pool.carSpeedCents*pool.durationMinutes,busNumerator=busHourlyCents*pool.durationMinutes;
    if(carNumerator%60||busNumerator%60)throw new RangeError("이동 거리는 정확히 0.01km 단위로 나타나야 합니다.");
    const carDistanceCents=carNumerator/60,busDistanceCents=busNumerator/60,gapCents=busDistanceCents-carDistanceCents;
    return Object.freeze({busHourlyCents,carDistanceCents,busDistanceCents,gapCents,hoursTenths:pool.durationMinutes/6,answer:fmtCents(gapCents)});
  }
  function build(poolIndex=0,difficultyOffset=0){
    if(!Number.isSafeInteger(poolIndex)||poolIndex<0||poolIndex>=pools.length)throw new RangeError("확인된 수치 묶음만 사용할 수 있습니다.");
    if(![-1,0,1].includes(difficultyOffset))throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
    const p=pools[poolIndex],r=calculate(p),car=fmtCents(p.carSpeedCents),bus15=fmtCents(p.busPer15Cents),busHour=fmtCents(r.busHourlyCents),duration=fmtDuration(p.durationMinutes),hours=fmtCents(r.hoursTenths*10);
    const prompt=`<div class="source52-u4-p45-m4-question" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>승용차는 1시간에 ${car}km를 달리고, 버스는 15분에 ${bus15}km를 달립니다. 두 탈것이 동시에 같은 곳에서 같은 방향으로 출발하여 각각 일정한 속력으로 달립니다. ${duration} 후 승용차와 버스 사이의 거리는 몇 km인가요?</p></div>`;
    const solution=`<div class="source52-u4-p45-m4-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol><li>버스는 1시간에 ${bus15}×4=${busHour}km를 갑니다.</li><li>${duration}=${p.durationMinutes}÷60=${hours}시간입니다.</li><li>승용차는 ${car}×${hours}=${fmtCents(r.carDistanceCents)}km, 버스는 ${busHour}×${hours}=${fmtCents(r.busDistanceCents)}km를 갑니다.</li><li>두 이동 거리의 차는 ${fmtCents(r.busDistanceCents)}−${fmtCents(r.carDistanceCents)}=${r.answer}km입니다.</li></ol><p class="source52-u4-p45-m4-answer">답: ${r.answer}km</p></div>`;
    return Object.freeze({prompt,answer:`${r.answer}km`,solution,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",difficultyOffset,difficultyLevel:difficultyOffset+1,difficultyRank:difficultyOffset+1,sourceDifficultyRank:1,difficultyDesign:"difficulty-difference-unverified",reasoningSteps:4,sourceStepCount:4,difficultyStepDelta:difficultyOffset,sourceStructurePreserved:true,sourcePdfPage:41,sourcePrintedPage:45,questionModel:{carSpeed:car,busDistancePer15Minutes:bus15,busHourlySpeed:busHour,durationMinutes:p.durationMinutes,duration:fmtDuration(p.durationMinutes),sameDirection:true},answerModel:{carDistance:fmtCents(r.carDistanceCents),busDistance:fmtCents(r.busDistanceCents),distanceGap:r.answer},answerVisualRequired:false,answerVisualStatus:"not-required",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"exact-cent-speed-time-and-relative-distance"});
  }
  function belongs(type){return Boolean(type&&(type.id===id||type.sourceItemId===id||type.generatorKey===key));}
  function resolves(type){return Boolean(type&&type.id===id&&type.sourceItemId===id&&type.generatorKey===key&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type))return null;if(!Number.isSafeInteger(variant)||variant<0)throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");return build(variant%pools.length,[-1,0,1].includes(difficulty)?difficulty:0);}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52U4Page45Mission4Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?key:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(key))bank.names.push(key);Object.defineProperty(bank,"__source52U4Page45Mission4Installed",{value:true});return true;}
  return Object.freeze({id,key,pools,calculate,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U4_PAGE45_MISSION3=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u4-e2-mission-3",key="source52WrongDecimalDivisionRestoreProductPage45Mission3";
  const pools=Object.freeze([
    Object.freeze({divisorHundredths:1640,particle:"를",quotientTenths:32,remainderHundredths:48}),
    Object.freeze({divisorHundredths:2360,particle:"을",quotientTenths:45,remainderHundredths:72}),
    Object.freeze({divisorHundredths:3420,particle:"를",quotientTenths:28,remainderHundredths:84}),
    Object.freeze({divisorHundredths:1860,particle:"을",quotientTenths:37,remainderHundredths:54}),
    Object.freeze({divisorHundredths:2740,particle:"를",quotientTenths:26,remainderHundredths:112}),
    Object.freeze({divisorHundredths:3180,particle:"을",quotientTenths:42,remainderHundredths:78}),
    Object.freeze({divisorHundredths:2260,particle:"을",quotientTenths:53,remainderHundredths:135}),
    Object.freeze({divisorHundredths:3940,particle:"를",quotientTenths:38,remainderHundredths:63}),
    Object.freeze({divisorHundredths:4520,particle:"를",quotientTenths:27,remainderHundredths:148})
  ]);
  const fmt=(value,scale)=>{const whole=Math.floor(value/scale),rem=value%scale;if(!rem)return String(whole);return `${whole}.${String(rem).padStart(String(scale).length-1,"0").replace(/0+$/g,"")}`;};
  const decimal=value=>fmt(value,100),quotient=value=>fmt(value,10);
  const esc=value=>String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  function calculate(pool){
    if(!pool||![pool.divisorHundredths,pool.quotientTenths,pool.remainderHundredths].every(Number.isSafeInteger)||pool.divisorHundredths<=0||pool.quotientTenths<0||pool.remainderHundredths<0)throw new TypeError("확인된 나누기 조건만 사용할 수 있습니다.");
    if(pool.remainderHundredths>=pool.divisorHundredths)throw new RangeError("나머지는 나누는 수보다 작아야 합니다.");
    const dividendHundredths=pool.divisorHundredths*pool.quotientTenths/10+pool.remainderHundredths;
    if(!Number.isSafeInteger(dividendHundredths))throw new RangeError("나누기 전 수가 백분의 일 단위로 정확히 나타나야 합니다.");
    const productNumerator=dividendHundredths*pool.divisorHundredths;
    if(!Number.isSafeInteger(productNumerator))throw new RangeError("곱셈 결과 범위를 벗어났습니다.");
    return Object.freeze({dividendHundredths,productNumerator,answer:fmt(productNumerator,10000)});
  }
  function build(poolIndex=0,difficultyOffset=0){
    if(!Number.isSafeInteger(poolIndex)||poolIndex<0||poolIndex>=pools.length)throw new RangeError("확인된 수치 묶음만 사용할 수 있습니다.");
    if(![-1,0,1].includes(difficultyOffset))throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
    const pool=pools[poolIndex],result=calculate(pool),divisor=decimal(pool.divisorHundredths),q=quotient(pool.quotientTenths),remainder=decimal(pool.remainderHundredths),dividend=decimal(result.dividendHundredths);
    const partialHundredths=pool.divisorHundredths*pool.quotientTenths/10,partial=decimal(partialHundredths);
    const prompt=`<div class="source52-u4-p45-m3-question" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>어떤 수에 ${divisor}${pool.particle} 곱해야 하는데 잘못하여 ${divisor}로 나누었더니 몫이 ${q}, 나머지가 ${remainder}가 되었습니다. 바르게 계산한 값은 얼마인가요?</p></div>`;
    const solution=`<div class="source52-u4-p45-m3-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol><li>나누기 전의 수는 나누는 수×몫+나머지입니다.</li><li>${divisor}×${q}=${partial}이고, ${partial}+${remainder}=${dividend}입니다.</li><li>원래 해야 했던 곱셈은 ${dividend}×${divisor}=${result.answer}입니다.</li></ol><p class="source52-u4-p45-m3-answer">답: ${result.answer}</p></div>`;
    return Object.freeze({prompt,answer:result.answer,solution,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",difficultyOffset,difficultyLevel:difficultyOffset+1,difficultyRank:difficultyOffset+1,sourceDifficultyRank:1,difficultyDesign:"difficulty-difference-unverified",reasoningSteps:3,sourceStepCount:3,difficultyStepDelta:difficultyOffset,sourceStructurePreserved:true,sourcePdfPage:41,sourcePrintedPage:45,questionModel:{divisor,quotient:q,remainder,strictRemainderCheck:pool.remainderHundredths<pool.divisorHundredths},answerModel:{restoredNumber:dividend,product:result.answer},answerVisualRequired:false,answerVisualStatus:"not-required",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"exact-hundredths-division-remainder-and-product"});
  }
  function belongs(type){return Boolean(type&&(type.id===id||type.sourceItemId===id||type.generatorKey===key));}
  function resolves(type){return Boolean(type&&type.id===id&&type.sourceItemId===id&&type.generatorKey===key&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type))return null;if(!Number.isSafeInteger(variant)||variant<0)throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");return build(variant%pools.length,[-1,0,1].includes(difficulty)?difficulty:0);}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52U4Page45Mission3Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?key:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(key))bank.names.push(key);Object.defineProperty(bank,"__source52U4Page45Mission3Installed",{value:true});return true;}
  return Object.freeze({id,key,pools,calculate,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE45_MISSION2 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const id = "5-2-u4-e2-mission-2";
  const key = "source52HundredthsDigitBetweenProductsPage45Mission2";
  const pools = Object.freeze([
    Object.freeze({ lowerHundredths:124, lowerFactor:12, upperHundredths:132, upperFactor:14 }),
    Object.freeze({ lowerHundredths:117, lowerFactor:16, upperHundredths:131, upperFactor:19 }),
    Object.freeze({ lowerHundredths:136, lowerFactor:14, upperHundredths:127, upperFactor:18 }),
    Object.freeze({ lowerHundredths:139, lowerFactor:12, upperHundredths:141, upperFactor:16 }),
    Object.freeze({ lowerHundredths:123, lowerFactor:15, upperHundredths:139, upperFactor:18 }),
    Object.freeze({ lowerHundredths:127, lowerFactor:13, upperHundredths:142, upperFactor:16 }),
    Object.freeze({ lowerHundredths:138, lowerFactor:14, upperHundredths:146, upperFactor:19 }),
    Object.freeze({ lowerHundredths:115, lowerFactor:16, upperHundredths:134, upperFactor:18 }),
    Object.freeze({ lowerHundredths:143, lowerFactor:13, upperHundredths:148, upperFactor:19 })
  ]);
  const fmtHundredths = value => `${Math.floor(value/100)}.${String(value%100).padStart(2,"0")}`;
  const andParticle = value => [0,1,3,6,7,8].includes(value%10) ? "과" : "와";
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));
  function calculate(pool) {
    if (!pool || ![pool.lowerHundredths,pool.lowerFactor,pool.upperHundredths,pool.upperFactor].every(Number.isSafeInteger) || pool.lowerHundredths<=0 || pool.upperHundredths<=0 || pool.lowerFactor<=0 || pool.upperFactor<=0) throw new TypeError("확인된 양 끝 곱셈 조건만 사용할 수 있습니다.");
    const lower=pool.lowerHundredths*pool.lowerFactor, upper=pool.upperHundredths*pool.upperFactor;
    if (lower>=upper) throw new RangeError("아래 경계는 위 경계보다 작아야 합니다.");
    const candidates=[];
    for(let hundredths=lower+1;hundredths<upper;hundredths+=1) if(hundredths%10===8)candidates.push(hundredths);
    if(!candidates.length) throw new RangeError("범위 안에 조건에 맞는 두 자리 소수가 있어야 합니다.");
    return Object.freeze({lower,upper,first:candidates[0],last:candidates[candidates.length-1],count:candidates.length,candidates:Object.freeze(candidates)});
  }
  function build(poolIndex=0,difficultyOffset=0){
    if(!Number.isSafeInteger(poolIndex)||poolIndex<0||poolIndex>=pools.length)throw new RangeError("확인된 수치 묶음만 사용할 수 있습니다.");
    if(![-1,0,1].includes(difficultyOffset))throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
    const pool=pools[poolIndex], result=calculate(pool);
    const lowerExpression=`${fmtHundredths(pool.lowerHundredths)}×${pool.lowerFactor}=${fmtHundredths(result.lower)}`;
    const upperExpression=`${fmtHundredths(pool.upperHundredths)}×${pool.upperFactor}=${fmtHundredths(result.upper)}`;
    const prompt=`<div class="source52-u4-p45-m2-question" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>${esc(`${fmtHundredths(pool.lowerHundredths)}×${pool.lowerFactor}`)}${andParticle(pool.lowerFactor)} ${esc(`${fmtHundredths(pool.upperHundredths)}×${pool.upperFactor}`)} 사이에 있는 소수 둘째 자리까지 나타낸 수 중에서 소수 둘째 자리의 숫자가 8인 수는 모두 몇 개인가요?</p></div>`;
    const solution=`<div class="source52-u4-p45-m2-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol><li>${esc(lowerExpression)}이고 ${esc(upperExpression)}입니다.</li><li>범위 안에서 조건에 맞는 첫 수는 ${fmtHundredths(result.first)}이고, 마지막 수는 ${fmtHundredths(result.last)}입니다. 그 사이에서 0.10씩 커집니다.</li><li>수의 개수는 (${fmtHundredths(result.last)}−${fmtHundredths(result.first)})÷0.10+1=${result.count}입니다.</li></ol><p class="source52-u4-p45-m2-answer">답: ${result.count}개</p></div>`;
    return Object.freeze({prompt,answer:`${result.count}개`,solution,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",difficultyOffset,difficultyLevel:difficultyOffset+1,difficultyRank:difficultyOffset+1,sourceDifficultyRank:1,difficultyDesign:"difficulty-difference-unverified",reasoningSteps:3,sourceStepCount:3,difficultyStepDelta:difficultyOffset,sourceStructurePreserved:true,sourcePdfPage:41,sourcePrintedPage:45,questionModel:{lowerExpression,upperExpression,lowerHundredths:result.lower,upperHundredths:result.upper,firstCandidate:result.first,lastCandidate:result.last,candidateCount:result.count,strictBounds:true,hundredthsDigit:8},answerModel:{count:result.count,first:fmtHundredths(result.first),last:fmtHundredths(result.last),stepHundredths:10},answerVisualRequired:false,answerVisualStatus:"not-required",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"exact-integer-hundredths-strict-interval-count"});
  }
  function belongs(type){return Boolean(type&&(type.id===id||type.sourceItemId===id||type.generatorKey===key));}
  function resolves(type){return Boolean(type&&type.id===id&&type.sourceItemId===id&&type.generatorKey===key&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type))return null;if(!Number.isSafeInteger(variant)||variant<0)throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");return build(variant%pools.length,[-1,0,1].includes(difficulty)?difficulty:0);}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52U4Page45Mission2Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?key:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(key))bank.names.push(key);Object.defineProperty(bank,"__source52U4Page45Mission2Installed",{value:true});return true;}
  return Object.freeze({id,key,pools,calculate,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE45_MISSION1 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const id = "5-2-u4-e2-mission-1";
  const key = "source52DecimalMixedOperationsPage45Mission1";
  const pools = Object.freeze([
    Object.freeze({ a:[420,150,320], b:[176,235,56,235], c:[34,19,950,210,950], d:[426,530,426,410,60] }),
    Object.freeze({ a:[540,120,250], b:[345,126,125,126], c:[38,23,620,180,620], d:[428,550,428,250,40] }),
    Object.freeze({ a:[360,250,180], b:[284,175,104,175], c:[47,29,730,170,730], d:[352,650,352,410,70] }),
    Object.freeze({ a:[480,125,240], b:[253,185,73,185], c:[42,18,780,160,780], d:[372,640,372,220,50] }),
    Object.freeze({ a:[625,160,140], b:[387,135,157,135], c:[45,27,840,230,840], d:[468,720,468,340,30] }),
    Object.freeze({ a:[750,120,160], b:[294,225,114,225], c:[39,16,650,140,650], d:[385,610,385,290,80] }),
    Object.freeze({ a:[560,175,150], b:[328,145,128,145], c:[52,31,920,190,920], d:[412,730,412,310,50] }),
    Object.freeze({ a:[640,125,220], b:[415,165,145,165], c:[46,24,870,130,870], d:[536,840,536,360,25] }),
    Object.freeze({ a:[840,150,125], b:[372,215,152,215], c:[51,28,560,220,560], d:[645,680,645,230,40] })
  ]);
  const num = n => Number(n);
  const fmtScaled = (value, scale) => {
    let whole = Math.floor(value / scale), rem = value % scale;
    if (!rem) return String(whole);
    let digits = String(rem).padStart(String(scale).length - 1, "0").replace(/0+$/, "");
    return `${whole}.${digits}`;
  };
  const decimal = (hundredths) => fmtScaled(hundredths, 100);
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));
  function compute(pool) {
    if (!pool || !Array.isArray(pool.a) || !Array.isArray(pool.b) || !Array.isArray(pool.c) || !Array.isArray(pool.d)) throw new TypeError("확인된 네 계산식만 사용할 수 있습니다.");
    const [a1,a2,a3]=pool.a, [b1,b2,b3,b4]=pool.b, [c1,c2,c3,c4,c5]=pool.c, [d1,d2,d3,d4,d5]=pool.d;
    const scaled = [a1*a2*a3, b1*b2-b3*b4, (c1-c2)*c3*100+c4*c5, d1*(d2-d4)*d5];
    const scales = [1000000,10000,10000,1000000];
    if (scaled.some(x => !Number.isSafeInteger(x))) throw new RangeError("계산 범위를 벗어났습니다.");
    const answers = scaled.map((v,i) => fmtScaled(v,scales[i]));
    const expressions = [
      `${decimal(a1)}×${decimal(a2)}×${decimal(a3)}`,
      `${decimal(b1)}×${decimal(b2)}−${decimal(b3)}×${decimal(b4)}`,
      `(${c1}−${c2})×${decimal(c3)}+${decimal(c4)}×${decimal(c5)}`,
      `(${decimal(d1)}×${decimal(d2)}−${decimal(d3)}×${decimal(d4)})×${decimal(d5)}`
    ];
    const steps = [
      `${expressions[0]} = ${fmtScaled(a1*a2,10000)}×${decimal(a3)} = ${answers[0]}`,
      `${expressions[1]} = (${decimal(b1)}−${decimal(b3)})×${decimal(b2)} = ${decimal(b1-b3)}×${decimal(b2)} = ${answers[1]}`,
      `${expressions[2]} = (${c1}−${c2}+${decimal(c4)})×${decimal(c3)} = ${decimal((c1-c2)*100+c4)}×${decimal(c3)} = ${answers[2]}`,
      `${expressions[3]} = ${decimal(d1)}×(${decimal(d2)}−${decimal(d4)})×${decimal(d5)} = ${fmtScaled(d1*(d2-d4),10000)}×${decimal(d5)} = ${answers[3]}`
    ];
    return { answers, expressions, steps };
  }
  function build(poolIndex=0, difficultyOffset=0) {
    if (!Number.isSafeInteger(poolIndex)||poolIndex<0||poolIndex>=pools.length) throw new RangeError("확인된 수치 묶음만 사용할 수 있습니다.");
    if (![-1,0,1].includes(difficultyOffset)) throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
    const data=compute(pools[poolIndex]);
    const prompt=`<div class="source52-u4-p45-m1-question" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>다음 식을 계산하여라.</p><ol>${data.expressions.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div>`;
    const solution=`<div class="source52-u4-p45-m1-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol>${data.steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol><p class="source52-u4-p45-m1-answer">답: ${data.answers.join(", ")}</p></div>`;
    return Object.freeze({ prompt, answer:`(${data.answers.join(", ")})`, solution, sourceItemId:id, generator:key, generationMode:"fixed-verified-pool", verifiedPoolIndex:poolIndex, verifiedVariantCount:pools.length, verifiedVariantTarget:pools.length, verifiedVariantId:`${id}:v${poolIndex}`, variantProvenance:"synthetic-source-structure", difficultyOffset, difficultyLevel:difficultyOffset+1, difficultyRank:difficultyOffset+1, sourceDifficultyRank:1, difficultyDesign:"difficulty-difference-unverified", reasoningSteps:4, sourceStepCount:4, difficultyStepDelta:difficultyOffset, sourceStructurePreserved:true, sourcePdfPage:41, sourcePrintedPage:45, questionModel:{expressions:data.expressions}, answerModel:{orderedAnswers:data.answers}, answerVisualRequired:false, answerVisualStatus:"not-required", publisherKeyVerified:false, publisherAnswerVerified:false, handwrittenAnswerVerified:false, answerVerification:"exact-scaled-integer-decimal-operations" });
  }
  function belongs(type){return Boolean(type&&(type.id===id||type.sourceItemId===id||type.generatorKey===key));}
  function resolves(type){return Boolean(type&&type.id===id&&type.sourceItemId===id&&type.generatorKey===key&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type))return null;if(!Number.isSafeInteger(variant)||variant<0)throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");return build(variant%pools.length,[-1,0,1].includes(difficulty)?difficulty:0);}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52U4Page45Mission1Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?key:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(key))bank.names.push(key);Object.defineProperty(bank,"__source52U4Page45Mission1Installed",{value:true});return true;}
  return Object.freeze({id,key,pools,compute,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE44_EXAMPLE24 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u4-e2-example-4";
  const generatorKey = "source52SquareAreaIncreasePage44Example24";
  const pools = Object.freeze([
    Object.freeze({ sideTenths: 54, widthIncreaseTenths: 26, heightIncreaseTenths: 12 }),
    Object.freeze({ sideTenths: 68, widthIncreaseTenths: 18, heightIncreaseTenths: 24 }),
    Object.freeze({ sideTenths: 43, widthIncreaseTenths: 34, heightIncreaseTenths: 16 })
  ]);
  const decimal = (tenths) => {
    const whole = Math.floor(tenths / 10);
    const fraction = tenths % 10;
    return fraction ? `${whole}.${fraction}` : String(whole);
  };
  const areaDecimal = (hundredths) => {
    const whole = Math.floor(hundredths / 100);
    const fraction = String(hundredths % 100).padStart(2, "0").replace(/0+$/, "");
    return fraction ? `${whole}.${fraction}` : String(whole);
  };
  const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

  function calculate(sideTenths, widthIncreaseTenths, heightIncreaseTenths) {
    for (const value of [sideTenths, widthIncreaseTenths, heightIncreaseTenths]) {
      if (!Number.isSafeInteger(value) || value <= 0) throw new TypeError("양의 길이를 0.1m 단위로 확인해 주세요.");
    }
    const areaIncreaseHundredths = sideTenths * (widthIncreaseTenths + heightIncreaseTenths)
      + widthIncreaseTenths * heightIncreaseTenths;
    if (!Number.isSafeInteger(areaIncreaseHundredths) || areaIncreaseHundredths <= 0) throw new RangeError("넓이 증가량을 정확히 계산할 수 없습니다.");
    const side = decimal(sideTenths);
    const widthIncrease = decimal(widthIncreaseTenths);
    const heightIncrease = decimal(heightIncreaseTenths);
    const areaIncrease = areaDecimal(areaIncreaseHundredths);
    const cornerArea = areaDecimal(widthIncreaseTenths * heightIncreaseTenths);
    const sideSum = decimal(widthIncreaseTenths + heightIncreaseTenths);
    const numerator = areaDecimal(areaIncreaseHundredths - widthIncreaseTenths * heightIncreaseTenths);
    return Object.freeze({ sideTenths, widthIncreaseTenths, heightIncreaseTenths, areaIncreaseHundredths,
      side, widthIncrease, heightIncrease, areaIncrease, cornerArea, sideSum, numerator,
      answer: `${side}m` });
  }

  function diagram(result, suffix = "problem") {
    const label = `정사각형을 직사각형으로 늘린 넓이 모형. 처음 정사각형의 한 변은 x이고, 오른쪽으로 ${result.widthIncrease}미터, 아래로 ${result.heightIncrease}미터 늘렸습니다. 색이 다른 부분이 늘어난 넓이입니다. 실제 길이의 비율과는 다릅니다.`;
    return `<figure class="source52-u4-p44-e24-figure"><svg viewBox="0 0 300 204" role="img" aria-label="${escapeHtml(label)}" data-figure-role="${escapeHtml(suffix)}">
      <rect x="58" y="30" width="158" height="118" class="e24-added" fill="#f5f0e5"/><rect x="58" y="30" width="94" height="94" class="e24-original" fill="#fff"/>
      <path d="M152 30V124M58 124H216" class="e24-line" fill="none"/>
      <text x="104" y="78" text-anchor="middle" class="e24-main-label">처음 x²</text><text x="184" y="76" text-anchor="middle" class="e24-area-label">x×${result.widthIncrease}</text>
      <text x="105" y="142" text-anchor="middle" class="e24-area-label">x×${result.heightIncrease}</text><text x="184" y="137" text-anchor="middle" class="e24-area-label">${result.widthIncrease}×${result.heightIncrease}</text>
      <path d="M58 17H216M58 13V21M216 13V21" class="e24-dim" fill="none"/><text x="137" y="12" text-anchor="middle" class="e24-dim-label">x+${result.widthIncrease}</text>
      <path d="M43 30V148M39 30H47M39 148H47" class="e24-dim" fill="none"/><text x="27" y="93" text-anchor="middle" transform="rotate(-90 27 93)" class="e24-dim-label">x+${result.heightIncrease}</text>
      <text x="105" y="182" text-anchor="middle" class="e24-caption">늘어난 부분의 넓이 = ${result.areaIncrease}m²</text>
    </svg><figcaption>늘어난 넓이는 오른쪽 띠 + 아래 띠 + 모서리 부분입니다. (비율은 실제와 다름)</figcaption></figure>`;
  }

  function getQuestion(poolIndex = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(poolIndex) || poolIndex < 0 || poolIndex >= pools.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    const pool = pools[poolIndex];
    const result = calculate(pool.sideTenths + difficultyOffset, pool.widthIncreaseTenths, pool.heightIncreaseTenths);
    const prompt = `정사각형의 가로를 ${result.widthIncrease}m, 세로를 ${result.heightIncrease}m 늘려 직사각형으로 만들었더니 넓이가 ${result.areaIncrease}m² 늘었습니다. 처음 정사각형의 한 변의 길이를 구하세요.`;
    const solution = `<div class="source52-u4-p44-e24-solution" data-source-answer="${sourceItemId}" data-pool-index="${poolIndex}"><ol>
        <li>처음 정사각형 한 변을 x m라고 둡니다. 새 직사각형의 변은 각각 x+${result.widthIncrease}m, x+${result.heightIncrease}m입니다.</li>
        <li>넓이 증가량은 새 직사각형에서 처음 정사각형의 넓이를 뺀 값입니다: (x+${result.widthIncrease})(x+${result.heightIncrease})−x²=${result.areaIncrease}.</li>
        <li>곱셈을 전개하면 x²+${result.sideSum}x+${result.cornerArea}−x²=${result.areaIncrease}이므로 ${result.sideSum}x=${result.numerator}입니다.</li>
        <li>x=${result.numerator}÷${result.sideSum}=${result.side}이므로 처음 정사각형의 한 변은 <strong>${result.answer}</strong>입니다.</li>
      </ol></div>`;
    return Object.freeze({
      prompt: `<div class="source52-u4-p44-e24-question" data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>${escapeHtml(prompt)}</p></div>`,
      answer: result.answer,
      solution,
      sourceItemId,
      generator: generatorKey,
      generationMode: "fixed-verified-pool",
      verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length,
      verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`,
      variantProvenance: "synthetic-source-structure",
      difficultyOffset,
      difficultyLevel: difficultyOffset + 1,
      difficultyRank: difficultyOffset + 1,
      sourceDifficultyRank: 1,
      difficultyDesign: ["area-strips-guided-model", "expand-and-cancel-square-areas", "derive-linear-difference-independently"][difficultyOffset + 1],
      reasoningSteps: 4,
      sourceStepCount: 1,
      difficultyStepDelta: difficultyOffset,
      solutionPageWeight: 2,
      sourceStructurePreserved: true,
      sourcePdfPage: 40,
      sourcePrintedPage: 44,
      questionModel: result,
      answerModel: result,
      answerVisualRequired: true,
      answerVisualStatus: "verified-reconstruction",
      answerVisual: diagram(result, "answer"),
      publisherKeyVerified: false,
      publisherAnswerVerified: false,
      handwrittenAnswerVerified: false,
      answerVerification: "exact-integer-tenths-area-difference"
    });
  }
  function belongs(type) { return Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey)); }
  function resolves(type) { return Boolean(type && type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.sourceVerified === true && type.reviewLocked === false); }
  function generate(type, user, difficultyOffset, seed, variant = 0) {
    if (!belongs(type) || !resolves(type)) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");
    return getQuestion(variant % pools.length, [-1, 0, 1].includes(difficultyOffset) ? difficultyOffset : 0);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U4Page44Example24Installed) return true;
    const oldKey = api.generatorKey.bind(api), oldGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (resolves(type) ? generatorKey : "") : oldKey(type);
    api.generate = (type, user, difficulty, seed, variant = 0) => belongs(type) ? generate(type, user, difficulty, seed, variant) : oldGenerate(type, user, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52U4Page44Example24Installed", { value: true });
    return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, pools, calculate, getQuestion, generate, belongs, resolves, install, diagram });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE44_EXAMPLE23 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u4-e2-example-3";
  const generatorKey = "source52RepeatedDecimalProductDigitAndPlacesPage44Example23";
  const pools = Object.freeze([
    Object.freeze({ repeatCount: 11, repeatedDigit: 3, lastHundredth: 4 }),
    Object.freeze({ repeatCount: 17, repeatedDigit: 5, lastHundredth: 5 }),
    Object.freeze({ repeatCount: 23, repeatedDigit: 7, lastHundredth: 6 })
  ]);

  function calculate(repeatCount, repeatedDigit, lastHundredth) {
    if (!Number.isSafeInteger(repeatCount) || repeatCount < 2 || repeatCount > 10000
      || !Number.isSafeInteger(repeatedDigit) || repeatedDigit < 1 || repeatedDigit > 9
      || !Number.isSafeInteger(lastHundredth) || lastHundredth < 2 || lastHundredth > 9) {
      throw new TypeError("반복 횟수와 한 자리 수를 확인해 주세요.");
    }
    const numerator = BigInt(repeatCount) * (BigInt(repeatedDigit) ** BigInt(repeatCount));
    const denominator = 10n ** BigInt(repeatCount);
    if (numerator >= denominator) throw new RangeError("소수점 아래 자리 수를 확인할 수 없는 값입니다.");
    const powerLastDigit = (BigInt(repeatedDigit) ** BigInt(repeatCount)) % 10n;
    const firstAnswer = Number(numerator % 10n);
    const factorial = Array.from({ length: lastHundredth }, (_, index) => BigInt(index + 1)).reduce((product, value) => product * value, 1n);
    const rawDecimalPlaces = 2 * lastHundredth + 1;
    let reducedNumerator = factorial;
    let trailingZeros = 0;
    while (reducedNumerator % 10n === 0n) {
      reducedNumerator /= 10n;
      trailingZeros += 1;
    }
    const decimalPlaces = rawDecimalPlaces - trailingZeros;
    const numeratorText = String(reducedNumerator).padStart(decimalPlaces + 1, "0");
    const productDecimal = `${numeratorText.slice(0, -decimalPlaces)}.${numeratorText.slice(-decimalPlaces)}`;
    return Object.freeze({
      repeatCount, repeatedDigit, lastHundredth, numerator: numerator.toString(),
      numeratorDigits: numerator.toString().length, powerLastDigit: Number(powerLastDigit),
      firstAnswer, factorial: factorial.toString(), reducedNumerator: reducedNumerator.toString(),
      rawDecimalPlaces, trailingZeros, decimalPlaces, productDecimal,
      answer: `(${firstAnswer}, ${decimalPlaces})`
    });
  }

  function getQuestion(poolIndex = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(poolIndex) || poolIndex < 0 || poolIndex >= pools.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    const pool = pools[poolIndex];
    const adjustment = difficultyOffset;
    const result = calculate(pool.repeatCount, pool.repeatedDigit + adjustment, pool.lastHundredth + adjustment);
    const cycle = [];
    let digit = result.repeatedDigit;
    while (!cycle.includes(digit)) { cycle.push(digit); digit = digit * result.repeatedDigit % 10; }
    const cyclePosition = ((result.repeatCount - 1) % cycle.length) + 1;
    const cycleExplanation = `${result.repeatedDigit}의 거듭제곱의 일의 자리는 ${cycle.join(" → ")} 순서로 ${cycle.length}개씩 반복하며, ${result.repeatCount}번째는 이 순서의 ${cyclePosition}번째인 ${result.powerLastDigit}입니다.`;
    const decimalFactor = `0.0${result.lastHundredth}`;
    const prefix = "0.01×0.02×…";
    const prompt = `(1) ${result.repeatCount}에 0.${result.repeatedDigit}을 ${result.repeatCount}번 곱했을 때, 소수 ${result.repeatCount}번째 자리의 수는 무엇인가요? (2) ${prefix}×${decimalFactor}×0.1을 계산한 값은 소수 몇 자리 수인가요?`;
    const solution = `<div class="source52-u4-p44-e23-solution" data-source-answer="${sourceItemId}" data-pool-index="${poolIndex}"><ol><li>${result.repeatCount}에 0.${result.repeatedDigit}을 ${result.repeatCount}번 곱한 값은 (${result.repeatCount}×${result.repeatedDigit}<sup>${result.repeatCount}</sup>)÷10<sup>${result.repeatCount}</sup>입니다. 소수점 아래 ${result.repeatCount}번째 자리는 정수 ${result.repeatCount}×${result.repeatedDigit}<sup>${result.repeatCount}</sup>의 일의 자리와 같습니다.</li><li>${cycleExplanation} ${result.repeatCount}의 일의 자리는 ${result.repeatCount % 10}이므로, 곱의 일의 자리는 ${result.repeatCount % 10}×${result.powerLastDigit}의 일의 자리인 ${result.firstAnswer}입니다.</li><li>둘째 곱에서 0.01부터 0.0${result.lastHundredth}까지의 분자는 1×2×…×${result.lastHundredth}=${result.factorial}이고, 분모는 10<sup>${result.rawDecimalPlaces}</sup>입니다. 분자 끝의 0 ${result.trailingZeros}개를 약분하면 ${result.productDecimal}이므로 소수점 아래 자릿수는 ${result.decimalPlaces}자리입니다. 답은 ${result.answer}입니다.</li></ol></div>`;
    return Object.freeze({
      prompt: `<div class="source52-u4-p44-e23-question" data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>${prompt}</p></div>`,
      answer: result.answer,
      solution,
      sourceItemId,
      generator: generatorKey,
      generationMode: "fixed-verified-pool",
      verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length,
      verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`,
      variantProvenance: "synthetic-source-structure",
      difficultyOffset,
      difficultyLevel: difficultyOffset + 1,
      difficultyRank: difficultyOffset + 1,
      sourceDifficultyRank: 1,
      difficultyDesign: ["guided-units-digit-and-factorial-scaling", "independent-decimal-factor-count", "combined-last-digit-and-trailing-zero-check"][difficultyOffset + 1],
      reasoningSteps: 3,
      sourceStepCount: 2,
      difficultyStepDelta: difficultyOffset,
      sourceStructurePreserved: true,
      sourcePdfPage: 40,
      sourcePrintedPage: 44,
      questionModel: result,
      answerModel: result,
      answerVisualRequired: false,
      answerVisualStatus: "not-required",
      publisherKeyVerified: false,
      publisherAnswerVerified: false,
      handwrittenAnswerVerified: false,
      answerVerification: "exact-bigint-last-digit-and-decimal-place-count"
    });
  }

  function belongs(type) { return Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey)); }
  function resolves(type) { return Boolean(type && type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.sourceVerified === true && type.reviewLocked === false); }
  function generate(type, user, difficultyOffset, seed, variant = 0) {
    if (!belongs(type) || !resolves(type)) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");
    return getQuestion(variant % pools.length, [-1, 0, 1].includes(difficultyOffset) ? difficultyOffset : 0);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U4Page44Example23Installed) return true;
    const oldKey = api.generatorKey.bind(api), oldGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (resolves(type) ? generatorKey : "") : oldKey(type);
    api.generate = (type, user, difficulty, seed, variant = 0) => belongs(type) ? generate(type, user, difficulty, seed, variant) : oldGenerate(type, user, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52U4Page44Example23Installed", { value: true });
    return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, pools, calculate, getQuestion, generate, belongs, resolves, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE44_EXAMPLE22 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u4-e2-example-2";
  const generatorKey = "source52RoundedQuotientRangePage44Example22";
  const pools = Object.freeze([
    Object.freeze({ divisorTenths: 152, targetTenths: 37 }),
    Object.freeze({ divisorTenths: 124, targetTenths: 42 }),
    Object.freeze({ divisorTenths: 216, targetTenths: 28 })
  ]);
  const decimal = (value, places = 1) => {
    const digits = String(value).padStart(places + 1, "0");
    const whole = digits.slice(0, -places);
    const fraction = digits.slice(-places).replace(/0+$/, "");
    return fraction ? `${whole}.${fraction}` : whole;
  };

  function calculate(divisorTenths, targetTenths) {
    if (!Number.isSafeInteger(divisorTenths) || divisorTenths <= 0 || divisorTenths % 2 !== 0
      || !Number.isSafeInteger(targetTenths) || targetTenths <= 0) {
      throw new TypeError("양의 나누는 수와 목표 몫을 확인해 주세요.");
    }
    const lowerCents = divisorTenths * (2 * targetTenths - 1) / 2;
    const upperCents = divisorTenths * (2 * targetTenths + 1) / 2;
    if (!Number.isSafeInteger(lowerCents) || !Number.isSafeInteger(upperCents) || lowerCents <= 0 || upperCents <= lowerCents) {
      throw new RangeError("반올림 범위의 경계를 정확히 계산할 수 없습니다.");
    }
    const divisor = decimal(divisorTenths, 1);
    const target = decimal(targetTenths, 1);
    const lower = decimal(lowerCents, 2);
    const upper = decimal(upperCents, 2);
    const lowerQuotientHundredths = decimal(targetTenths * 10 - 5, 2);
    const upperQuotientHundredths = decimal(targetTenths * 10 + 5, 2);
    return Object.freeze({ divisorTenths, targetTenths, divisor, target, lowerCents, upperCents,
      lower, upper, lowerQuotientHundredths, upperQuotientHundredths, answer: `${lower}≤x<${upper}` });
  }

  function getQuestion(poolIndex = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(poolIndex) || poolIndex < 0 || poolIndex >= pools.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    const pool = pools[poolIndex];
    const result = calculate(pool.divisorTenths, pool.targetTenths + difficultyOffset);
    const prompt = `어떤 수 x를 ${result.divisor}로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 ${result.target}입니다. x의 범위를 구하세요.`;
    const solution = `<div class="source52-u4-p44-e22-solution" data-source-answer="${sourceItemId}" data-pool-index="${poolIndex}"><ol><li>소수 첫째 자리까지 반올림해 ${result.target}이 되는 몫의 범위는 ${result.lowerQuotientHundredths}≤x÷${result.divisor}&lt;${result.upperQuotientHundredths}입니다. 아래쪽 경계는 포함하고 위쪽 경계는 포함하지 않습니다.</li><li>양변에 양수 ${result.divisor}를 곱해 부등호 방향을 그대로 유지합니다: ${result.divisor}×${result.lowerQuotientHundredths}≤x&lt;${result.divisor}×${result.upperQuotientHundredths}.</li><li>곱을 계산하면 ${result.lower}≤x&lt;${result.upper}입니다. 따라서 답은 ${result.answer}입니다.</li></ol></div>`;
    return Object.freeze({
      prompt: `<div class="source52-u4-p44-e22-question" data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>${prompt}</p></div>`,
      answer: result.answer,
      solution,
      sourceItemId,
      generator: generatorKey,
      generationMode: "fixed-verified-pool",
      verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length,
      verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`,
      variantProvenance: "synthetic-source-structure",
      difficultyOffset,
      difficultyLevel: difficultyOffset + 1,
      difficultyRank: difficultyOffset + 1,
      sourceDifficultyRank: 1,
      difficultyDesign: ["guided-rounding-interval", "positive-divisor-boundary-scaling", "independent-half-open-range-check"][difficultyOffset + 1],
      reasoningSteps: 3,
      sourceStepCount: 1,
      difficultyStepDelta: difficultyOffset,
      sourceStructurePreserved: true,
      sourcePdfPage: 40,
      sourcePrintedPage: 44,
      questionModel: result,
      answerModel: result,
      answerVisualRequired: false,
      answerVisualStatus: "not-required",
      publisherKeyVerified: false,
      publisherAnswerVerified: false,
      handwrittenAnswerVerified: false,
      answerVerification: "exact-rational-rounding-and-half-open-interval"
    });
  }

  function belongs(type) { return Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey)); }
  function resolves(type) { return Boolean(type && type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.sourceVerified === true && type.reviewLocked === false); }
  function generate(type, user, difficultyOffset, seed, variant = 0) {
    if (!belongs(type) || !resolves(type)) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");
    return getQuestion(variant % pools.length, [-1, 0, 1].includes(difficultyOffset) ? difficultyOffset : 0);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U4Page44Example22Installed) return true;
    const oldKey = api.generatorKey.bind(api), oldGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (resolves(type) ? generatorKey : "") : oldKey(type);
    api.generate = (type, user, difficulty, seed, variant = 0) => belongs(type) ? generate(type, user, difficulty, seed, variant) : oldGenerate(type, user, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52U4Page44Example22Installed", { value: true });
    return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, pools, calculate, getQuestion, generate, belongs, resolves, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE44_EXAMPLE21 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u4-e2-example-1";
  const generatorKey = "source52DecimalPlaceScalingEquationsPage44Example21";
  const pools = Object.freeze([
    Object.freeze({ multiplicand: 364, multiplier: 28 }),
    Object.freeze({ multiplicand: 635, multiplier: 42 }),
    Object.freeze({ multiplicand: 728, multiplier: 35 })
  ]);
  const formatInteger = value => BigInt(value).toLocaleString("ko-KR");
  function formatScaled(value, decimalPlaces) {
    const digits = String(value).padStart(decimalPlaces + 1, "0");
    const integer = digits.slice(0, -decimalPlaces);
    const fraction = digits.slice(-decimalPlaces).replace(/0+$/, "");
    return fraction ? `${integer}.${fraction}` : integer;
  }

  function calculate(multiplicand, multiplier) {
    if (!Number.isSafeInteger(multiplicand) || multiplicand < 100 || multiplicand > 999
      || !Number.isSafeInteger(multiplier) || multiplier < 10 || multiplier > 99) {
      throw new TypeError("기준 곱셈식의 두 자연수를 확인해 주세요.");
    }
    const product = BigInt(multiplicand) * BigInt(multiplier);
    const values = Object.freeze([
      formatScaled(Number(product), 2),
      formatInteger(BigInt(multiplier) * 10n),
      formatScaled(multiplier, 1),
      formatInteger(multiplicand)
    ]);
    return Object.freeze({
      multiplicand,
      multiplier,
      product: product.toString(),
      referenceEquation: `${formatInteger(multiplicand)}×${formatInteger(multiplier)}=${formatInteger(product)}`,
      multiplicandHundredths: formatScaled(multiplicand, 2),
      multiplicandThousandths: formatScaled(multiplicand, 3),
      multiplierHundredThousandths: formatScaled(multiplier, 5),
      productHundredths: formatScaled(Number(product), 2),
      productTenths: formatScaled(Number(product), 1),
      productTenThousandths: formatScaled(Number(product), 4),
      productHundredThousandths: formatScaled(Number(product), 5),
      answerValues: values,
      answer: `(${values.join(", ")})`
    });
  }

  function getQuestion(poolIndex = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(poolIndex) || poolIndex < 0 || poolIndex >= pools.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    const pool = pools[poolIndex];
    const result = calculate(pool.multiplicand + difficultyOffset * 3, pool.multiplier);
    const prompt = `${result.referenceEquation}을 이용하여 다음 식을 만족하는 ㉠, ㉡, ㉢, ㉣의 값을 각각 구하세요.`;
    const equations = [
      `${result.multiplicandHundredths}×${formatInteger(result.multiplier)}=㉠`,
      `${result.multiplicandHundredths}×㉡=${result.productTenths}`,
      `${result.multiplicandThousandths}×㉢=${result.productTenThousandths}`,
      `㉣×${result.multiplierHundredThousandths}=${result.productHundredThousandths}`
    ];
    const solution = `<div class="source52-u4-p44-e21-solution" data-source-answer="${sourceItemId}" data-pool-index="${poolIndex}"><p>기준식 ${result.referenceEquation}을 사용합니다.</p><ol><li>㉠: ${result.multiplicandHundredths}×${formatInteger(result.multiplier)}=(${formatInteger(result.multiplicand)}×${formatInteger(result.multiplier)})÷100=${result.productHundredths}입니다.</li><li>㉡: ${result.productTenths}÷${result.multiplicandHundredths}=(${formatInteger(result.product)}÷10)÷(${formatInteger(result.multiplicand)}÷100)=${formatInteger(result.multiplier)}×10=${result.answerValues[1]}입니다.</li><li>㉢: ${result.productTenThousandths}÷${result.multiplicandThousandths}=(${formatInteger(result.product)}÷10000)÷(${formatInteger(result.multiplicand)}÷1000)=${formatInteger(result.multiplier)}÷10=${result.answerValues[2]}입니다.</li><li>㉣: ${result.productHundredThousandths}÷${result.multiplierHundredThousandths}=(${formatInteger(result.product)}÷100000)÷(${formatInteger(result.multiplier)}÷100000)=${result.answerValues[3]}입니다.</li></ol></div>`;
    return Object.freeze({
      prompt: `<div class="source52-u4-p44-e21-question" data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>${prompt}</p><div class="source52-u4-p44-e21-equations">${equations.map((equation, index) => `<p><span>(${index + 1})</span>${equation}</p>`).join("")}</div></div>`,
      answer: result.answer,
      solution,
      sourceItemId,
      generator: generatorKey,
      generationMode: "fixed-verified-pool",
      verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length,
      verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`,
      variantProvenance: "synthetic-source-structure",
      difficultyOffset,
      difficultyLevel: difficultyOffset + 1,
      difficultyRank: difficultyOffset + 1,
      sourceDifficultyRank: 1,
      difficultyDesign: ["decimal-place-guided-scaling", "equivalent-quotient-relations", "independent-scale-factor-check"][difficultyOffset + 1],
      reasoningSteps: 4,
      sourceStepCount: 1,
      difficultyStepDelta: difficultyOffset,
      sourceStructurePreserved: true,
      sourcePdfPage: 40,
      sourcePrintedPage: 44,
      questionModel: result,
      answerModel: result,
      answerVisualRequired: false,
      answerVisualStatus: "not-required",
      publisherKeyVerified: false,
      publisherAnswerVerified: false,
      handwrittenAnswerVerified: false,
      answerVerification: "exact-integer-product-and-decimal-scale-ratios"
    });
  }

  function belongs(type) { return Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey)); }
  function resolves(type) { return Boolean(type && type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.sourceVerified === true && type.reviewLocked === false); }
  function generate(type, user, difficultyOffset, seed, variant = 0) {
    if (!belongs(type) || !resolves(type)) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");
    return getQuestion(variant % pools.length, [-1, 0, 1].includes(difficultyOffset) ? difficultyOffset : 0);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U4Page44Example21Installed) return true;
    const oldKey = api.generatorKey.bind(api), oldGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (resolves(type) ? generatorKey : "") : oldKey(type);
    api.generate = (type, user, difficulty, seed, variant = 0) => belongs(type) ? generate(type, user, difficulty, seed, variant) : oldGenerate(type, user, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52U4Page44Example21Installed", { value: true });
    return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, pools, calculate, getQuestion, generate, belongs, resolves, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE44_EXPLORATION2 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u4-e2-exploration";
  const generatorKey = "source52DecimalProductMissingDigitsPage44Exploration2";
  const pools = Object.freeze([
    Object.freeze({ multiplicandTenThousand: 5412, multiplierHundredThousand: 63847 }),
    Object.freeze({ multiplicandTenThousand: 4251, multiplierHundredThousand: 81627 }),
    Object.freeze({ multiplicandTenThousand: 3461, multiplierHundredThousand: 31681 })
  ]);
  const formatInteger = value => BigInt(value).toLocaleString("ko-KR");
  const formatOperand = (value, decimalPlaces) => {
    const digits = String(value).padStart(decimalPlaces, "0");
    return `0.${digits}`;
  };

  function calculate(multiplicandTenThousand, multiplierHundredThousand) {
    if (!Number.isSafeInteger(multiplicandTenThousand) || multiplicandTenThousand <= 0
      || !Number.isSafeInteger(multiplierHundredThousand) || multiplierHundredThousand <= 0) {
      throw new TypeError("두 양의 정수 곱을 입력해 주세요.");
    }
    const product = BigInt(multiplicandTenThousand) * BigInt(multiplierHundredThousand);
    if (product >= 1000000000n) throw new RangeError("곱은 1보다 작은 소수여야 합니다.");
    const digits = product.toString().padStart(9, "0");
    const missingDigits = Object.freeze([Number(digits[3]), Number(digits[8])]);
    if (missingDigits.some(digit => !Number.isInteger(digit) || digit < 1 || digit > 9)) {
      throw new RangeError("빈칸에는 1부터 9까지 한 자리 자연수가 들어가야 합니다.");
    }
    return Object.freeze({
      multiplicandTenThousand,
      multiplierHundredThousand,
      multiplicand: formatOperand(multiplicandTenThousand, 4),
      multiplier: formatOperand(multiplierHundredThousand, 5),
      productInteger: product.toString(),
      productDigits: digits,
      product: `0.${digits}`,
      maskedProduct: `0.${digits.slice(0, 3)}□${digits.slice(4, 8)}□`,
      missingDigits,
      answer: `(${missingDigits[0]}, ${missingDigits[1]})`
    });
  }

  function getQuestion(poolIndex = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(poolIndex) || poolIndex < 0 || poolIndex >= pools.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    const pool = pools[poolIndex];
    const result = calculate(pool.multiplicandTenThousand + difficultyOffset * 3, pool.multiplierHundredThousand);
    const labeledProduct = `0.${result.productDigits.slice(0, 3)}㉠${result.productDigits.slice(4, 8)}㉡`;
    const prompt = `다음을 만족하는 한 자리 자연수 ㉠과 ㉡을 각각 구하세요. <span class="source52-u4-p44-equation">${result.multiplicand}×${result.multiplier}=${labeledProduct}</span>`;
    const solution = `<div class="source52-u4-p44-e2-solution" data-source-answer="${sourceItemId}" data-pool-index="${poolIndex}"><ol><li>먼저 소수점을 빼고 곱하면 ${formatInteger(result.multiplicandTenThousand)}×${formatInteger(result.multiplierHundredThousand)}=${formatInteger(result.productInteger)}입니다.</li><li>두 수의 소수 자릿수는 4+5=9이므로 곱은 ${result.product}입니다.</li><li>곱의 소수점 아래 네 번째와 아홉 번째 자리 숫자를 읽으면 ㉠=${result.missingDigits[0]}, ㉡=${result.missingDigits[1]}입니다.</li></ol></div>`;
    return Object.freeze({
      prompt: `<div class="source52-u4-p44-e2-question" data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>${prompt}</p></div>`,
      answer: result.answer,
      solution,
      sourceItemId,
      generator: generatorKey,
      generationMode: "fixed-verified-pool",
      verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length,
      verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`,
      variantProvenance: "synthetic-source-structure",
      difficultyOffset,
      difficultyLevel: difficultyOffset + 1,
      difficultyRank: difficultyOffset + 1,
      sourceDifficultyRank: 1,
      difficultyDesign: ["guided-decimal-place-count", "exact-integer-product", "independent-digit-position-check"][difficultyOffset + 1],
      reasoningSteps: 3,
      sourceStepCount: 1,
      difficultyStepDelta: difficultyOffset,
      sourceStructurePreserved: true,
      sourcePdfPage: 40,
      sourcePrintedPage: 44,
      questionModel: result,
      answerModel: result,
      answerVisualRequired: false,
      answerVisualStatus: "not-required",
      publisherKeyVerified: false,
      publisherAnswerVerified: false,
      handwrittenAnswerVerified: false,
      answerVerification: "exact-integer-decimal-product-and-digit-extraction"
    });
  }

  function belongs(type) { return Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey)); }
  function resolves(type) { return Boolean(type && type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.sourceVerified === true && type.reviewLocked === false); }
  function generate(type, user, difficultyOffset, seed, variant = 0) {
    if (!belongs(type) || !resolves(type)) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");
    return getQuestion(variant % pools.length, [-1, 0, 1].includes(difficultyOffset) ? difficultyOffset : 0);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U4Page44Exploration2Installed) return true;
    const oldKey = api.generatorKey.bind(api), oldGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (resolves(type) ? generatorKey : "") : oldKey(type);
    api.generate = (type, user, difficulty, seed, variant = 0) => belongs(type) ? generate(type, user, difficulty, seed, variant) : oldGenerate(type, user, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52U4Page44Exploration2Installed", { value: true });
    return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, pools, calculate, getQuestion, generate, belongs, resolves, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE43_MISSION6 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u4-e1-mission-6";
  const generatorKey = "source52RoundedQuotientNaturalSumPage43Mission6";
  const pools = Object.freeze([
    Object.freeze({ divisor: 41, targetTenths: 32 }),
    Object.freeze({ divisor: 67, targetTenths: 18 }),
    Object.freeze({ divisor: 37, targetTenths: 41 }),
    ...Array.from({ length: 40 }, (_, i) => 31 + i)
      .filter(divisor => ![37, 41, 67].includes(divisor))
      .map((divisor, i) => Object.freeze({ divisor, targetTenths: 16 + (i * 7) % 32 }))
  ]);
  const ceilDiv = (a, b) => Math.floor((a + b - 1) / b);
  const format = value => Number(value).toLocaleString("ko-KR");
  const decimalTenths = value => `${Math.floor(value / 10)}.${value % 10}`;
  const decimalHundredths = value => `${Math.floor(value / 100)}.${String(value % 100).padStart(2, "0")}`;

  function calculate(divisor, targetTenths) {
    if (!Number.isSafeInteger(divisor) || divisor <= 0 || !Number.isSafeInteger(targetTenths) || targetTenths <= 0) {
      throw new TypeError("나눗수와 양의 소수 첫째 자리 목표값을 확인해 주세요.");
    }
    const lowerNumerator = divisor * (2 * targetTenths - 1);
    const upperNumerator = divisor * (2 * targetTenths + 1);
    const first = ceilDiv(lowerNumerator, 20);
    const last = ceilDiv(upperNumerator, 20) - 1;
    if (![lowerNumerator, upperNumerator, first, last].every(Number.isSafeInteger) || first < 1 || last < first) {
      throw new RangeError("조건을 만족하는 자연수 범위가 없습니다.");
    }
    const count = last - first + 1;
    const sum = ((first + last) * count) / 2;
    if (!Number.isSafeInteger(count) || !Number.isSafeInteger(sum)) throw new RangeError("합을 정확히 계산할 수 없습니다.");
    const lowerHundredths = 10 * targetTenths - 5;
    const upperHundredths = 10 * targetTenths + 5;
    return Object.freeze({ divisor, targetTenths, target: decimalTenths(targetTenths), lowerHundredths,
      upperHundredths, lowerProductHundredths: divisor * lowerHundredths, upperProductHundredths: divisor * upperHundredths,
      first, last, count, sum });
  }

  function getQuestion(poolIndex = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(poolIndex) || poolIndex < 0 || poolIndex >= pools.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    const pool = pools[poolIndex];
    const result = calculate(pool.divisor, pool.targetTenths + difficultyOffset);
    const particle = [0, 3, 6].includes(result.divisor % 10) ? "으로" : "로";
    const prompt = `어떤 자연수를 ${format(result.divisor)}${particle} 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 ${result.target}입니다. 이러한 자연수를 모두 더하세요.`;
    const solution = `<div class="source52-u4-p43-m6-solution" data-source-answer="${sourceItemId}" data-pool-index="${poolIndex}"><ol><li>어떤 자연수를 n이라 하면 몫을 반올림해 ${result.target}이 되는 범위는 ${decimalHundredths(result.lowerHundredths)}≤n÷${format(result.divisor)}&lt;${decimalHundredths(result.upperHundredths)}입니다.</li><li>양변에 ${format(result.divisor)}를 곱하면 ${format(result.divisor)}×${decimalHundredths(result.lowerHundredths)}≤n&lt;${format(result.divisor)}×${decimalHundredths(result.upperHundredths)}입니다. 즉 ${decimalHundredths(result.lowerProductHundredths)}≤n&lt;${decimalHundredths(result.upperProductHundredths)}이므로 자연수는 ${format(result.first)}부터 ${format(result.last)}까지입니다.</li><li>자연수는 모두 ${format(result.count)}개입니다.</li><li>합은 (${format(result.first)}+${format(result.last)})×${format(result.count)}÷2=${format(result.sum)}입니다.</li></ol></div>`;
    return Object.freeze({
      prompt: `<div class="source52-u4-p43-m6-question" data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>${prompt}</p></div>`,
      answer: format(result.sum), solution, sourceItemId, generator: generatorKey,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: pools.length,
      verifiedVariantTarget: pools.length, verifiedVariantId: `${sourceItemId}:v${poolIndex}`,
      variantProvenance: "synthetic-source-structure",
      difficultyOffset, difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceDifficultyRank: 1, difficultyDesign: "difficulty-difference-unverified",
      reasoningSteps: 4, sourceStepCount: 1, difficultyStepDelta: difficultyOffset,
      sourceStructurePreserved: true, sourcePdfPage: 39, sourcePrintedPage: 43,
      questionModel: result, answerModel: result, answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "exact-rational-rounding-interval-and-integer-sum"
    });
  }

  function belongs(type) { return Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey)); }
  function resolves(type) { return Boolean(type && type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.sourceVerified === true && type.reviewLocked === false); }
  function generate(type, user, difficultyOffset, seed, variant = 0) {
    if (!belongs(type) || !resolves(type)) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");
    return getQuestion(variant % pools.length, [-1, 0, 1].includes(difficultyOffset) ? difficultyOffset : 0);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U4Page43Mission6Installed) return true;
    const oldKey = api.generatorKey.bind(api), oldGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (resolves(type) ? generatorKey : "") : oldKey(type);
    api.generate = (type, user, difficulty, seed, variant = 0) => belongs(type) ? generate(type, user, difficulty, seed, variant) : oldGenerate(type, user, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52U4Page43Mission6Installed", { value: true });
    return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, pools, calculate, getQuestion, generate, belongs, resolves, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE43_MISSION5 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const id = "5-2-u4-e1-mission-5";
  const key = "source52ClosedTapeRingLengthPage43Mission5";
  const pools = Object.freeze([
    { pieceCount: 12, pieceLengthTenths: 53, overlapTenths: 7 },
    { pieceCount: 14, pieceLengthTenths: 48, overlapTenths: 5 },
    { pieceCount: 18, pieceLengthTenths: 37, overlapTenths: 4 }
  ].map(Object.freeze));
  const fmtTenths = value => {
    if (!Number.isSafeInteger(value) || value < 0) throw new TypeError("0 이상의 정확한 소수 첫째 자리까지만 사용할 수 있습니다.");
    return value % 10 === 0 ? String(value / 10) : `${Math.floor(value / 10)}.${value % 10}`;
  };
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

  function calculate(pool) {
    if (!pool || !Number.isSafeInteger(pool.pieceCount) || pool.pieceCount < 3
      || !Number.isSafeInteger(pool.pieceLengthTenths) || pool.pieceLengthTenths <= 0
      || !Number.isSafeInteger(pool.overlapTenths) || pool.overlapTenths <= 0
      || pool.overlapTenths >= pool.pieceLengthTenths) {
      throw new TypeError("테이프 수·길이·겹친 길이를 확인해 주세요.");
    }
    const joinedCount = pool.pieceCount;
    const separateLengthTenths = joinedCount * pool.pieceLengthTenths;
    const overlapTotalTenths = joinedCount * pool.overlapTenths;
    const answerTenths = separateLengthTenths - overlapTotalTenths;
    if (![separateLengthTenths, overlapTotalTenths, answerTenths].every(Number.isSafeInteger) || answerTenths <= 0) {
      throw new RangeError("정확히 계산할 수 있는 양수 길이만 사용할 수 있습니다.");
    }
    return Object.freeze({
      pieceCount: pool.pieceCount,
      pieceLength: fmtTenths(pool.pieceLengthTenths),
      overlap: fmtTenths(pool.overlapTenths),
      joinedCount,
      separateLength: fmtTenths(separateLengthTenths),
      overlapTotal: fmtTenths(overlapTotalTenths),
      answerTenths,
      answer: fmtTenths(answerTenths)
    });
  }

  // 원본 43쪽 Mission 5 그림: 가는 띠 세 장이 겹친 곳(색칠)과 길이 점선 호, ···, 화살표, 원통 모양 고리.
  function diagram(result, showJoinCount = false) {
    const arc = (x1, y1, x2, y2, bulge) => `<path class="dimension-arc" d="M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + bulge} ${x2} ${y2}" fill="none" stroke="#55524d" stroke-width="1" stroke-dasharray="4 3"/>`;
    const pieceW = 124, over = 18, y0 = 60, h = 13;
    const xs = [16, 16 + pieceW - over, 16 + 2 * (pieceW - over)];
    const pieces = xs.map((x, i) => `<path d="M${x} ${y0}H${x + pieceW}V${y0 + h}H${x}Z" class="source52-u4-p43-m5-piece" style="fill:#fff;stroke:#191511;stroke-width:1.2"/>`).join("");
    const blocks = xs.slice(1).map(x => `<path d="M${x} ${y0}H${x + over}V${y0 + h}H${x}Z" class="source52-u4-p43-m5-overlap-block" style="fill:#c8c8c8;stroke:#191511;stroke-width:1"/>`).join("");
    const overArcs = xs.slice(1).map(x => arc(x, y0 + h + 2, x + over, y0 + h + 2, 14)).join("");
    const overLabels = xs.slice(1).map(x => `<text x="${x + over / 2}" y="${y0 + h + 30}" text-anchor="middle" class="source52-u4-p43-m5-overlap-label">${result.overlap}cm</text>`).join("");
    const cx = 455, cy = 58, rx = 52, ry = 19, bh = 22;
    const count = showJoinCount ? result.joinedCount : 3;
    const seams = Array.from({ length: count }, (_, index) => {
      const angle = showJoinCount ? (Math.PI * 2 * index) / count + 0.35 : [0.75, 1.75, 2.75][index];
      const x = cx + Math.cos(angle) * rx, y = cy + Math.sin(angle) * ry;
      const front = Math.sin(angle) > 0;
      const yb = front ? y + bh : y + 7;
      return `<line class="source52-u4-p43-m5-seam" x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="${yb.toFixed(1)}" style="stroke:#191511;stroke-width:1"/><rect class="source52-u4-p43-m5-overlap" x="${(x - 3).toFixed(1)}" y="${y.toFixed(1)}" width="6" height="${(yb - y).toFixed(1)}" style="fill:#c8c8c8;stroke:#191511;stroke-width:.8"/>`;
    }).join("");
    return `<svg class="source52-u4-p43-m5-diagram" viewBox="0 0 520 ${showJoinCount ? 150 : 118}" role="img" aria-label="길이 ${result.pieceLength}센티미터인 종이테이프를 ${result.overlap}센티미터씩 겹쳐 이은 띠와, 그 띠로 만든 고리${showJoinCount ? `, 겹친 곳 ${result.joinedCount}곳` : ", 이음 일부만 표시"}"><g class="source52-u4-p43-m5-strip">${pieces}${blocks}${arc(16, y0 - 2, 16 + pieceW, y0 - 2, -26)}<text x="${16 + pieceW / 2}" y="${y0 - 18}" text-anchor="middle" class="source52-u4-p43-m5-label">${result.pieceLength}cm</text>${overArcs}${overLabels}<text x="${xs[2] + pieceW + 16}" y="${y0 + h - 2}" text-anchor="middle" class="source52-u4-p43-m5-dots" style="fill:#191511">···</text><path d="M372 62H384V57L394 66.5L384 76V71H372Z" style="fill:#9a9a9a"/></g><g class="source52-u4-p43-m5-ring"><path d="M${cx - rx} ${cy + bh}A${rx} ${ry} 0 0 1 ${cx + rx} ${cy + bh}" style="fill:none;stroke:#191511;stroke-width:1"/><path d="M${cx - rx} ${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${cy + bh}A${rx} ${ry} 0 0 1 ${cx - rx} ${cy + bh}Z" style="fill:#fff;stroke:#191511;stroke-width:1.2"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:none;stroke:#191511;stroke-width:1.2"/>${seams}${showJoinCount ? `<text x="${cx}" y="138" text-anchor="middle" class="source52-u4-p43-m5-label">겹친 곳 ${result.joinedCount}곳</text>` : ""}</g></svg>`;
  }

  function build(poolIndex = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(poolIndex) || poolIndex < 0 || poolIndex >= pools.length) throw new RangeError("확인된 수치 묶음 0~2만 사용할 수 있습니다.");
    if (![-1, 0, 1].includes(difficultyOffset)) throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
    const pool = pools[poolIndex], result = calculate(pool);
    const visual = diagram(result);
    const prompt = `<div class="source52-u4-p43-m5-question" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>길이가 ${result.pieceLength}cm인 종이테이프 ${result.pieceCount}장을 ${result.overlap}cm씩 겹치게 이어 고리 모양의 띠 하나를 만들었습니다. 띠의 길이는 얼마인가요?</p>${visual}</div>`;
    const solution = `<div class="source52-u4-p43-m5-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol><li>고리에서는 마지막 테이프와 첫 번째 테이프도 이어지므로 겹치는 곳은 ${result.pieceCount}곳입니다.</li><li>테이프를 겹치지 않고 놓은 전체 길이는 ${result.pieceCount}×${result.pieceLength}=${result.separateLength}cm입니다.</li><li>겹친 부분의 길이는 ${result.pieceCount}×${result.overlap}=${result.overlapTotal}cm입니다.</li><li>띠의 길이는 ${result.separateLength}−${result.overlapTotal}=${result.answer}cm입니다.</li></ol><p class="source52-u4-p43-m5-answer"><strong>답: ${result.answer}cm</strong></p></div>`;
    return Object.freeze({
      prompt, answer: `${result.answer}cm`, solution, sourceItemId: id, generator: key,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${id}:v${poolIndex}`, variantProvenance: "synthetic-source-structure",
      difficultyOffset, difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceDifficultyRank: 1,
      difficultyDesign: "difficulty-difference-unverified",
      reasoningSteps: 4, sourceStepCount: 1, difficultyStepDelta: difficultyOffset, solutionPageWeight: 2,
      sourceStructurePreserved: true, sourcePdfPage: 39, sourcePrintedPage: 43,
      questionModel: { ...pool, answerModel: result }, answerModel: result,
      answerVisualRequired: true, answerVisualStatus: "verified-reconstruction", answerVisual: diagram(result, true),
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "exact-tenths-closed-loop-overlap-count"
    });
  }
  function belongs(type) { return Boolean(type && (type.id === id || type.sourceItemId === id || type.generatorKey === key)); }
  function resolves(type) { return Boolean(type && type.id === id && type.sourceItemId === id && type.generatorKey === key && type.sourceVerified === true && type.reviewLocked === false); }
  function generate(type, user, difficultyOffset, seed, variant = 0) {
    if (!belongs(type) || !resolves(type)) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");
    return build(variant % pools.length, [-1, 0, 1].includes(difficultyOffset) ? difficultyOffset : 0);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U4Page43Mission5Installed) return true;
    const oldKey = api.generatorKey.bind(api), oldGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (resolves(type) ? key : "") : oldKey(type);
    api.generate = (type, user, difficulty, seed, variant = 0) => belongs(type) ? generate(type, user, difficulty, seed, variant) : oldGenerate(type, user, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(key)) api.names.push(key);
    Object.defineProperty(api, "__source52U4Page43Mission5Installed", { value: true });
    return true;
  }
  return Object.freeze({ id, key, pools, fmtTenths, calculate, diagram, build, generate, belongs, resolves, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE43_MISSION4 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const id = "5-2-u4-e1-mission-4";
  const key = "source52DecimalArithmeticSequenceTermPage43Mission4";
  const pools = Object.freeze([
    { firstHundredths: 1735, differenceHundredths: 264, termNumber: 300 },
    { firstHundredths: 1326, differenceHundredths: 318, termNumber: 300 },
    { firstHundredths: 2641, differenceHundredths: 273, termNumber: 300 }
  ].map(Object.freeze));
  const formatHundredths = value => {
    if (!Number.isSafeInteger(value) || value < 0) throw new TypeError("0 이상의 정확한 소수 둘째 자리까지만 사용할 수 있습니다.");
    return `${Math.floor(value / 100)}.${String(value % 100).padStart(2, "0")}`;
  };
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

  function calculate(pool) {
    if (!pool || !Number.isSafeInteger(pool.firstHundredths) || pool.firstHundredths <= 0
      || !Number.isSafeInteger(pool.differenceHundredths) || pool.differenceHundredths <= 0
      || !Number.isSafeInteger(pool.termNumber) || pool.termNumber < 2) {
      throw new TypeError("확인된 첫째 항·증가량·항 번호만 사용할 수 있습니다.");
    }
    const jumps = pool.termNumber - 1;
    const increaseHundredths = pool.differenceHundredths * jumps;
    const answerHundredths = pool.firstHundredths + increaseHundredths;
    if (![jumps, increaseHundredths, answerHundredths].every(Number.isSafeInteger)) throw new Error("정확하게 계산되는 수열만 사용할 수 있습니다.");
    return Object.freeze({
      first: formatHundredths(pool.firstHundredths),
      difference: formatHundredths(pool.differenceHundredths),
      termNumber: pool.termNumber, jumps, increase: formatHundredths(increaseHundredths),
      answerHundredths, answer: formatHundredths(answerHundredths),
      firstTerms: Object.freeze(Array.from({ length: 5 }, (_, index) => formatHundredths(pool.firstHundredths + pool.differenceHundredths * index)))
    });
  }

  function build(poolIndex = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(poolIndex) || poolIndex < 0 || poolIndex >= pools.length) throw new RangeError("확인된 수치 묶음 0~2만 사용할 수 있습니다.");
    if (![-1, 0, 1].includes(difficultyOffset)) throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
    const pool = pools[poolIndex];
    const result = calculate(pool);
    const displayedTerms = result.firstTerms;
    const prompt = `<div class="source52-u4-p43-m4-question" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>다음과 같은 규칙으로 수를 나열할 때 ${pool.termNumber}번째 수는 얼마인가요?</p><p class="source52-u4-p43-m4-sequence">${displayedTerms.join(", ")}, …</p></div>`;
    const steps = [
      `이웃한 두 항의 차를 구하면 ${result.firstTerms[1]}−${result.first}=${result.difference}입니다.`,
      `첫째 항에서 ${pool.termNumber}번째 항까지는 ${pool.termNumber}−1=${result.jumps}번 커집니다.`,
      `첫째 항부터 늘어난 수는 ${result.difference}×${result.jumps}=${result.increase}입니다.`,
      `${pool.termNumber}번째 항은 ${result.first}+${result.increase}=${result.answer}입니다.`
    ];
    const solution = `<div class="source52-u4-p43-m4-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol>${steps.map(step => `<li>${esc(step)}</li>`).join("")}</ol><p class="source52-u4-p43-m4-answer"><strong>답: ${result.answer}</strong></p></div>`;
    return Object.freeze({
      prompt, answer: result.answer, solution, sourceItemId: id, generator: key,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${id}:v${poolIndex}`, variantProvenance: "synthetic-source-structure",
      difficultyOffset, difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceDifficultyRank: 1,
      difficultyDesign: "difficulty-difference-unverified",
      reasoningSteps: 4, sourceStepCount: 1, difficultyStepDelta: difficultyOffset,
      sourceStructurePreserved: true, sourcePdfPage: 39, sourcePrintedPage: 43,
      questionModel: { ...pool, answerModel: result }, answerModel: result,
      answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "exact-decimal-arithmetic-sequence-term"
    });
  }
  function belongs(type) { return Boolean(type && (type.id === id || type.sourceItemId === id || type.generatorKey === key)); }
  function resolves(type) { return Boolean(type && type.id === id && type.sourceItemId === id && type.generatorKey === key && type.sourceVerified === true && type.reviewLocked === false); }
  function generate(type, user, difficultyOffset, seed, variant = 0) {
    if (!belongs(type) || !resolves(type)) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");
    return build(variant % pools.length, [-1, 0, 1].includes(difficultyOffset) ? difficultyOffset : 0);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U4Page43Mission4Installed) return true;
    const oldKey = api.generatorKey.bind(api); const oldGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (resolves(type) ? key : "") : oldKey(type);
    api.generate = (type, user, difficulty, seed, variant = 0) => belongs(type) ? generate(type, user, difficulty, seed, variant) : oldGenerate(type, user, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(key)) api.names.push(key);
    Object.defineProperty(api, "__source52U4Page43Mission4Installed", { value: true });
    return true;
  }
  return Object.freeze({ id, key, pools, calculate, build, generate, belongs, resolves, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE43_MISSION3 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const id = "5-2-u4-e1-mission-3";
  const key = "source52DecimalDayToTimePage43Mission3";
  const pools = Object.freeze([6, 9, 13, ...Array.from({ length: 41 }, (_, i) => i + 1).filter(n => ![6, 7, 9, 13].includes(n))].map(dayHundredths => Object.freeze({ dayHundredths })));
  const formatDay = hundredths => `0.${String(hundredths).padStart(2, "0")}`;
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

  function calculate(pool) {
    if (!pool || !Number.isSafeInteger(pool.dayHundredths) || pool.dayHundredths <= 0 || pool.dayHundredths >= 100) {
      throw new TypeError("확인된 1일 미만의 소수만 사용할 수 있습니다.");
    }
    const totalSeconds = pool.dayHundredths * 864;
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return Object.freeze({
      day: formatDay(pool.dayHundredths), totalSeconds, hours, minutes, seconds,
      answer: `${hours}시간 ${minutes}분 ${seconds}초`
    });
  }

  function build(poolIndex = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(poolIndex) || poolIndex < 0 || poolIndex >= pools.length) throw new RangeError("확인된 수치 묶음 범위를 벗어났습니다.");
    if (![-1, 0, 1].includes(difficultyOffset)) throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
    const pool = pools[poolIndex];
    const result = calculate(pool);
    const decimalHours = (result.totalSeconds / 3600).toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
    const fractionalHours = ((result.totalSeconds % 3600) / 3600).toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
    const decimalMinutes = ((result.totalSeconds % 3600) / 60).toFixed(1).replace(/\.0$/, "");
    const fractionalMinutes = ((result.totalSeconds % 60) / 60).toFixed(1).replace(/\.0$/, "");
    const prompt = `<div class="source52-u4-p43-m3-question" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>${result.day}일은 몇 시간 몇 분 몇 초인가?</p></div>`;
    const steps = [
      `1일은 24시간이므로 ${result.day}일은 ${result.day}×24=${decimalHours}시간입니다.`,
      `${decimalHours}시간은 ${result.hours}시간과 ${fractionalHours}시간입니다.`,
      `남은 시간 ${fractionalHours}시간은 ${fractionalHours}×60=${decimalMinutes}분입니다.`,
      `${decimalMinutes}분은 ${result.minutes}분과 ${fractionalMinutes}분이므로 ${fractionalMinutes}×60=${result.seconds}초입니다.`,
      `따라서 ${result.hours}시간 ${result.minutes}분 ${result.seconds}초입니다.`
    ];
    const solution = `<div class="source52-u4-p43-m3-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol>${steps.map(step => `<li>${esc(step)}</li>`).join("")}</ol><p class="source52-u4-p43-m3-answer"><strong>답: ${esc(result.answer)}</strong></p></div>`;
    return Object.freeze({
      prompt, answer: result.answer, solution, sourceItemId: id, generator: key,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${id}:v${poolIndex}`, variantProvenance: "synthetic-source-structure",
      difficultyOffset, difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceDifficultyRank: 1,
      difficultyDesign: "difficulty-difference-unverified",
      reasoningSteps: 5, sourceStepCount: 1, difficultyStepDelta: difficultyOffset,
      sourceStructurePreserved: true, sourcePdfPage: 39, sourcePrintedPage: 43,
      questionModel: { ...pool, answerModel: result }, answerModel: result,
      answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "exact-day-to-hour-minute-second-conversion"
    });
  }
  function belongs(type) { return Boolean(type && (type.id === id || type.sourceItemId === id || type.generatorKey === key)); }
  function resolves(type) { return Boolean(type && type.id === id && type.sourceItemId === id && type.generatorKey === key && type.sourceVerified === true && type.reviewLocked === false); }
  function generate(type, user, difficultyOffset, seed, variant = 0) {
    if (!belongs(type) || !resolves(type)) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");
    return build(variant % pools.length, [-1, 0, 1].includes(difficultyOffset) ? difficultyOffset : 0);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U4Page43Mission3Installed) return true;
    const oldKey = api.generatorKey.bind(api); const oldGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (resolves(type) ? key : "") : oldKey(type);
    api.generate = (type, user, difficulty, seed, variant = 0) => belongs(type) ? generate(type, user, difficulty, seed, variant) : oldGenerate(type, user, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(key)) api.names.push(key);
    Object.defineProperty(api, "__source52U4Page43Mission3Installed", { value: true });
    return true;
  }
  return Object.freeze({ id, key, pools, calculate, build, generate, belongs, resolves, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE43_MISSION2 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const id = "5-2-u4-e1-mission-2";
  const key = "source52FieldCropRemainderAreaDifferencePage43Mission2";
  // Rates are stored as hundredths (24 means 0.24). Areas use ten-thousandths of m².
  const pools = Object.freeze([
    { length: 36, width: 40, cabbageHundredths: 24, sweetPotatoHundredths: 30 },
    { length: 32, width: 45, cabbageHundredths: 20, sweetPotatoHundredths: 30 },
    { length: 28, width: 50, cabbageHundredths: 30, sweetPotatoHundredths: 40 },
    ...Array.from({ length: 40 }, (_, i) => 22 + i)
      .filter(length => ![28, 32, 36].includes(length))
      .map((length, i) => {
        const rates = [[15, 25], [20, 35], [25, 40], [30, 30]][i % 4];
        return { length, width: 26 + (i * 7) % 19, cabbageHundredths: rates[0], sweetPotatoHundredths: rates[1] };
      })
  ].map(Object.freeze));
  const formatArea = tenThousandths => {
    const whole = Math.trunc(tenThousandths / 10000);
    const fraction = String(tenThousandths % 10000).padStart(4, "0").replace(/0+$/, "");
    return fraction ? `${whole}.${fraction}` : String(whole);
  };
  const formatRate = hundredths => `0.${String(hundredths).padStart(2, "0")}`.replace(/0+$/, "").replace(/\.$/, "");
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

  function calculate(pool) {
    if (!pool || !Number.isSafeInteger(pool.length) || pool.length <= 0 || !Number.isSafeInteger(pool.width) || pool.width <= 0
      || !Number.isSafeInteger(pool.cabbageHundredths) || pool.cabbageHundredths <= 0 || pool.cabbageHundredths >= 100
      || !Number.isSafeInteger(pool.sweetPotatoHundredths) || pool.sweetPotatoHundredths <= 0 || pool.sweetPotatoHundredths >= 100) {
      throw new TypeError("확인된 밭의 넓이와 비율 조건만 사용할 수 있습니다.");
    }
    const fieldArea = pool.length * pool.width;
    const fieldAreaTenThousandths = fieldArea * 10000;
    const cabbageTenThousandths = fieldAreaTenThousandths * pool.cabbageHundredths / 100;
    const remainingTenThousandths = fieldAreaTenThousandths - cabbageTenThousandths;
    const sweetPotatoTenThousandths = remainingTenThousandths * pool.sweetPotatoHundredths / 100;
    const differenceTenThousandths = Math.abs(sweetPotatoTenThousandths - cabbageTenThousandths);
    if (![cabbageTenThousandths, remainingTenThousandths, sweetPotatoTenThousandths, differenceTenThousandths].every(Number.isSafeInteger)) {
      throw new Error("정확하게 계산되는 넓이만 사용할 수 있습니다.");
    }
    return Object.freeze({
      fieldArea, fieldAreaTenThousandths, cabbageTenThousandths, remainingTenThousandths,
      sweetPotatoTenThousandths, differenceTenThousandths,
      cabbageArea: formatArea(cabbageTenThousandths), remainingArea: formatArea(remainingTenThousandths),
      sweetPotatoArea: formatArea(sweetPotatoTenThousandths), difference: formatArea(differenceTenThousandths),
      cabbageRate: formatRate(pool.cabbageHundredths), sweetPotatoRate: formatRate(pool.sweetPotatoHundredths)
    });
  }

  function build(poolIndex = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(poolIndex) || poolIndex < 0 || poolIndex >= pools.length) throw new RangeError("확인된 수치 묶음 범위를 벗어났습니다.");
    if (![-1, 0, 1].includes(difficultyOffset)) throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
    const pool = pools[poolIndex];
    const result = calculate(pool);
    const itemPrompt = `가로와 세로가 각각 ${pool.length}m, ${pool.width}m인 밭의 전체 넓이 중 ${result.cabbageRate}에는 배추를 심고, 남은 넓이의 ${result.sweetPotatoRate}에는 고구마를 심었습니다. 배추밭과 고구마밭의 넓이 차를 구하여라.`;
    const steps = [
      `전체 넓이: ${pool.length}×${pool.width}=${result.fieldArea}m²`,
      `배추밭: ${result.fieldArea}×${result.cabbageRate}=${result.cabbageArea}m²`,
      `남은 땅: ${result.fieldArea}−${result.cabbageArea}=${result.remainingArea}m²`,
      `고구마밭(남은 땅 기준): ${result.remainingArea}×${result.sweetPotatoRate}=${result.sweetPotatoArea}m²`,
      `넓이 차: ${result.sweetPotatoTenThousandths >= result.cabbageTenThousandths ? result.sweetPotatoArea : result.cabbageArea}−${result.sweetPotatoTenThousandths >= result.cabbageTenThousandths ? result.cabbageArea : result.sweetPotatoArea}=${result.difference}m²`
    ];
    const prompt = `<div class="source52-u4-p43-m2-question" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>${esc(itemPrompt)}</p></div>`;
    const solution = `<div class="source52-u4-p43-m2-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol>${steps.map(step => `<li>${esc(step)}</li>`).join("")}</ol><table class="source52-u4-p43-m2-work-table"><tbody><tr><th>밭 전체</th><td>${result.fieldArea}m²</td></tr><tr><th>배추밭</th><td>${result.cabbageArea}m²</td></tr><tr><th>남은 넓이</th><td>${result.remainingArea}m²</td></tr><tr><th>고구마밭</th><td>${result.sweetPotatoArea}m²</td></tr></tbody></table><p class="source52-u4-p43-m2-answer"><strong>답: ${result.difference}m²</strong></p></div>`;
    return Object.freeze({
      prompt, answer: `${result.difference}m²`, solution, sourceItemId: id, generator: key,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${id}:v${poolIndex}`, variantProvenance: "synthetic-source-structure",
      difficultyOffset, difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceDifficultyRank: 1,
      difficultyDesign: "difficulty-difference-unverified",
      reasoningSteps: 5, sourceStepCount: 1, difficultyStepDelta: difficultyOffset,
      sourceStructurePreserved: true, sourcePdfPage: 39, sourcePrintedPage: 43,
      questionModel: { ...pool, answerModel: result }, answerModel: { ...result, answer: `${result.difference}m²` },
      answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "exact-total-cabbage-remainder-and-sweet-potato-area-difference"
    });
  }
  function belongs(type) { return Boolean(type && (type.id === id || type.sourceItemId === id || type.generatorKey === key)); }
  function resolves(type) { return Boolean(type && type.id === id && type.sourceItemId === id && type.generatorKey === key && type.sourceVerified === true && type.reviewLocked === false); }
  function generate(type, user, difficultyOffset, seed, variant = 0) {
    if (!belongs(type) || !resolves(type)) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");
    return build(variant % pools.length, [-1, 0, 1].includes(difficultyOffset) ? difficultyOffset : 0);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U4Page43Mission2Installed) return true;
    const oldKey = api.generatorKey.bind(api); const oldGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (resolves(type) ? key : "") : oldKey(type);
    api.generate = (type, user, difficulty, seed, variant = 0) => belongs(type) ? generate(type, user, difficulty, seed, variant) : oldGenerate(type, user, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(key)) api.names.push(key);
    Object.defineProperty(api, "__source52U4Page43Mission2Installed", { value: true });
    return true;
  }
  return Object.freeze({ id, key, pools, calculate, build, generate, belongs, resolves, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE43_MISSION1 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const id = "5-2-u4-e1-mission-1";
  const key = "source52DecimalNaturalProductsPage43Mission1";
  const pools = Object.freeze([
    [[36, 125], [80, 375], [24, 125], [15, 84, true]],
    [[72, 125], [40, 620], [16, 325], [28, 84, true]],
    [[28, 150], [70, 360], [24, 175], [16, 85, true]]
  ].map(entries => Object.freeze(entries.map(([hundredths, natural, naturalFirst = false]) => Object.freeze({ hundredths, natural, naturalFirst })))));
  const fmt = value => {
    const integer = Math.trunc(value / 100);
    const decimal = String(value % 100).padStart(2, "0").replace(/0+$/, "");
    return decimal ? `${integer}.${decimal}` : String(integer);
  };
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  function calculate(pool) {
    if (!Array.isArray(pool) || pool.length !== 4 || pool.some(item => !Number.isSafeInteger(item.hundredths) || item.hundredths <= 0 || !Number.isSafeInteger(item.natural) || item.natural <= 0)) throw new TypeError("확인된 네 곱셈식만 사용할 수 있습니다.");
    return pool.map(item => {
      const productHundredths = item.hundredths * item.natural;
      return Object.freeze({ ...item, productHundredths, answer: fmt(productHundredths) });
    });
  }
  function build(poolIndex = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(poolIndex) || poolIndex < 0 || poolIndex >= pools.length) throw new RangeError("확인된 수치 묶음 0~2만 사용할 수 있습니다.");
    if (![-1, 0, 1].includes(difficultyOffset)) throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
    const items = calculate(pools[poolIndex]);
    const rows = items.map((item, index) => {
      const expression = item.naturalFirst ? `${item.natural} × ${fmt(item.hundredths)}` : `${fmt(item.hundredths)} × ${item.natural}`;
      return { prompt: `<span class="source52-u4-p43-m1-index">(${index + 1})</span> ${expression}`,
        solution: `${expression} = ${item.hundredths} × ${item.natural} ÷ 100 = ${item.hundredths * item.natural} ÷ 100 = ${item.answer}` };
    });
    const prompt = `<div class="source52-u4-p43-m1-question" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>다음 곱셈을 하여라.</p><ol>${rows.map(row => `<li>${row.prompt}</li>`).join("")}</ol></div>`;
    const solution = `<div class="source52-u4-p43-m1-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol>${rows.map(row => `<li>${esc(row.solution)}</li>`).join("")}</ol><p class="source52-u4-p43-m1-answer">답: ${items.map(item => item.answer).join(", ")}</p></div>`;
    return Object.freeze({
      prompt, answer: `(${items.map(item => item.answer).join(", ")})`, solution,
      sourceItemId: id, generator: key, generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length, verifiedVariantId: `${id}:v${poolIndex}`,
      variantProvenance: "synthetic-source-structure", difficultyOffset, difficultyLevel: difficultyOffset + 1,
      difficultyRank: difficultyOffset + 1, sourceDifficultyRank: 1,
      difficultyDesign: "difficulty-difference-unverified",
      reasoningSteps: 4, sourceStepCount: 4, difficultyStepDelta: difficultyOffset, sourceStructurePreserved: true,
      sourcePdfPage: 39, sourcePrintedPage: 43,
      questionModel: { expressions: pools[poolIndex].map(item => ({ decimal: fmt(item.hundredths), natural: item.natural, naturalFirst: item.naturalFirst })) },
      answerModel: { orderedAnswers: items.map(item => item.answer), productHundredths: items.map(item => item.productHundredths) },
      answerVisualRequired: false, answerVisualStatus: "not-required", publisherKeyVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "exact-hundredths-times-natural-number"
    });
  }
  function belongs(type) { return Boolean(type && (type.id === id || type.sourceItemId === id || type.generatorKey === key)); }
  function resolves(type) { return Boolean(type && type.id === id && type.sourceItemId === id && type.generatorKey === key && type.sourceVerified === true && type.reviewLocked === false); }
  function generate(type, user, difficultyOffset, seed, variant = 0) {
    if (!belongs(type) || !resolves(type)) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");
    return build(variant % pools.length, [-1, 0, 1].includes(difficultyOffset) ? difficultyOffset : 0);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U4Page43Mission1Installed) return true;
    const oldKey = api.generatorKey.bind(api); const oldGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (resolves(type) ? key : "") : oldKey(type);
    api.generate = (type, user, difficulty, seed, variant = 0) => belongs(type) ? generate(type, user, difficulty, seed, variant) : oldGenerate(type, user, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(key)) api.names.push(key);
    Object.defineProperty(api, "__source52U4Page43Mission1Installed", { value: true });
    return true;
  }
  return Object.freeze({ id, key, pools, calculate, build, generate, belongs, resolves, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE42_EXAMPLE14 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const id = "5-2-u4-e1-example-4";
  const key = "source52SpoiledFruitProfitPricePage42Example14";
  const pools = Object.freeze([
    { fruitCount: 200, purchaseCost: 72000, spoiledPercent: 10, profitPercent: 25 },
    { fruitCount: 240, purchaseCost: 84000, spoiledPercent: 12.5, profitPercent: 15 },
    { fruitCount: 250, purchaseCost: 90000, spoiledPercent: 20, profitPercent: 10 }
  ].map(Object.freeze));
  const comma = value => Number(value).toLocaleString("en-US");
  const percent = value => `${Number.isInteger(value) ? value : String(value)}%`;
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

  function calculate(pool) {
    if (!Number.isSafeInteger(pool.fruitCount) || pool.fruitCount <= 0
      || !Number.isSafeInteger(pool.purchaseCost) || pool.purchaseCost <= 0
      || !Number.isFinite(pool.spoiledPercent) || pool.spoiledPercent < 0 || pool.spoiledPercent >= 100
      || !Number.isFinite(pool.profitPercent) || pool.profitPercent < 0) {
      throw new TypeError("확인된 수량과 비율 조건만 사용할 수 있습니다.");
    }
    const spoiledNumerator = pool.fruitCount * pool.spoiledPercent;
    const spoiled = spoiledNumerator / 100;
    const saleable = pool.fruitCount - spoiled;
    const profitNumerator = pool.purchaseCost * pool.profitPercent;
    const desiredProfit = profitNumerator / 100;
    const targetRevenue = pool.purchaseCost + desiredProfit;
    if (!Number.isInteger(spoiled) || !Number.isInteger(saleable) || saleable <= 0
      || !Number.isInteger(desiredProfit) || !Number.isInteger(targetRevenue)
      || targetRevenue % saleable !== 0) {
      throw new Error("상한 수량·목표 매출·한 개 판매값이 모두 정확한 자연수가 되는 묶음만 사용할 수 있습니다.");
    }
    const price = targetRevenue / saleable;
    return Object.freeze({
      spoiled, saleable, desiredProfit, targetRevenue, price,
      spoiledPercent: percent(pool.spoiledPercent),
      profitPercent: percent(pool.profitPercent)
    });
  }

  function build(poolIndex = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(poolIndex) || poolIndex < 0 || poolIndex >= pools.length) throw new RangeError("확인된 수치 묶음 0~2만 사용할 수 있습니다.");
    if (![-1, 0, 1].includes(difficultyOffset)) throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
    const pool = pools[poolIndex];
    const result = calculate(pool);
    const spoiledRatio = String(pool.spoiledPercent / 100);
    const profitRatio = String(pool.profitPercent / 100);
    const itemPrompt = `귤 ${comma(pool.fruitCount)}개를 ${comma(pool.purchaseCost)}원에 사 왔습니다. 이 중 전체의 ${spoiledRatio}가 상해 버렸습니다. 남은 귤을 모두 같은 가격에 팔아 귤을 산 가격의 ${profitRatio}만큼 이익을 얻으려면 귤 한 개에 얼마씩 팔아야 하는지 구하여라.`;
    const steps = [
      `상한 귤은 ${comma(pool.fruitCount)}×${spoiledRatio}=${comma(result.spoiled)}개이므로, 팔 수 있는 귤은 ${comma(pool.fruitCount)}−${comma(result.spoiled)}=${comma(result.saleable)}개입니다.`,
      `얻으려는 이익은 전체 구입 가격의 ${profitRatio}이므로 ${comma(pool.purchaseCost)}×${profitRatio}=${comma(result.desiredProfit)}원입니다.`,
      `필요한 전체 판매 금액은 구입 가격과 이익의 합인 ${comma(pool.purchaseCost)}+${comma(result.desiredProfit)}=${comma(result.targetRevenue)}원입니다.`,
      `한 개 판매값은 ${comma(result.targetRevenue)}÷${comma(result.saleable)}=${comma(result.price)}원이므로 귤 한 개에 ${comma(result.price)}원씩 팔면 됩니다.`
    ];
    const prompt = `<div class="source52-u4-p42-e14-question" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>${esc(itemPrompt)}</p></div>`;
    const solution = `<div class="source52-u4-p42-e14-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol>${steps.map(step => `<li>${esc(step)}</li>`).join("")}</ol><table class="source52-u4-p42-e14-work-table"><tbody><tr><th>팔 수 있는 귤</th><td>${comma(result.saleable)}개</td></tr><tr><th>목표 판매 금액</th><td>${comma(result.targetRevenue)}원</td></tr><tr><th>귤 한 개 값</th><td>${comma(result.price)}원</td></tr></tbody></table><p class="source52-u4-p42-e14-answer"><strong>답: ${comma(result.price)}원</strong></p></div>`;
    return Object.freeze({
      prompt, answer: `${result.price}원`, solution, sourceItemId: id, generator: key,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${id}:v${poolIndex}`, variantProvenance: "synthetic-source-structure",
      difficultyOffset, difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceDifficultyRank: 1,
      difficultyDesign: "difficulty-difference-unverified",
      reasoningSteps: 4, sourceStepCount: 1, difficultyStepDelta: difficultyOffset,
      sourceStructurePreserved: true, sourcePdfPage: 38, sourcePrintedPage: 42,
      questionModel: { fruitCount: pool.fruitCount, purchaseCost: pool.purchaseCost, spoiledPercent: pool.spoiledPercent, profitPercent: pool.profitPercent },
      answerModel: { ...result, answer: `${result.price}원` },
      answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false,
      handwrittenAnswerVerified: false, answerVerification: "exact-saleable-count-and-profit-revenue-division"
    });
  }

  function belongs(type) { return Boolean(type && (type.id === id || type.sourceItemId === id || type.generatorKey === key)); }
  function resolves(type) { return Boolean(type && type.id === id && type.sourceItemId === id && type.generatorKey === key && type.sourceVerified === true && type.reviewLocked === false); }
  function generate(type, user, difficultyOffset, seed, variant = 0) {
    if (!belongs(type) || !resolves(type)) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");
    return build(variant % pools.length, [-1, 0, 1].includes(difficultyOffset) ? difficultyOffset : 0);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U4Page42Example14Installed) return true;
    const oldKey = api.generatorKey.bind(api);
    const oldGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (resolves(type) ? key : "") : oldKey(type);
    api.generate = (type, user, difficulty, seed, variant = 0) => belongs(type) ? generate(type, user, difficulty, seed, variant) : oldGenerate(type, user, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(key)) api.names.push(key);
    Object.defineProperty(api, "__source52U4Page42Example14Installed", { value: true });
    return true;
  }
  return Object.freeze({ id, key, pools, calculate, build, generate, belongs, resolves, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE42_EXAMPLE13 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const id = "5-2-u4-e1-example-3";
  const key = "source52RoundingTruncationDecimalHundredthsPage42Example13";
  const pools = Object.freeze([
    { truncatedTens: 320, roundedTens: 330, multiplierTenths: 134, targetHundredthsDigit: 8 },
    { truncatedTens: 670, roundedTens: 680, multiplierTenths: 127, targetHundredthsDigit: 9 },
    { truncatedTens: 120, roundedTens: 130, multiplierTenths: 247, targetHundredthsDigit: 6 }
  ].map(Object.freeze));
  const comma = value => Number(value).toLocaleString("en-US");
  const fmtTenths = value => `${Math.floor(value / 10)}.${value % 10}`;
  const fmtHundredths = value => `${Math.floor(value / 100)}.${String(value % 100).padStart(2, "0")}`;
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

  function calculate(pool) {
    if (!Number.isSafeInteger(pool.truncatedTens) || !Number.isSafeInteger(pool.roundedTens)
      || pool.truncatedTens % 10 !== 0 || pool.roundedTens % 10 !== 0
      || !Number.isSafeInteger(pool.multiplierTenths) || pool.multiplierTenths <= 0
      || !Number.isSafeInteger(pool.targetHundredthsDigit) || pool.targetHundredthsDigit < 0 || pool.targetHundredthsDigit > 9) {
      throw new TypeError("확인된 자리 수와 소수 조건만 사용할 수 있습니다.");
    }
    const lowerTenTimesX = Math.max(pool.truncatedTens, pool.roundedTens - 5);
    const upperTenTimesX = Math.min(pool.truncatedTens + 10, pool.roundedTens + 5);
    const candidates = [];
    for (let tenTimesX = lowerTenTimesX; tenTimesX < upperTenTimesX; tenTimesX += 1) {
      const productHundredths = tenTimesX * pool.multiplierTenths;
      const hundredthsDigit = productHundredths % 10;
      candidates.push(Object.freeze({
        tenTimesX,
        x: fmtTenths(tenTimesX),
        productHundredths,
        product: fmtHundredths(productHundredths),
        hundredthsDigit
      }));
    }
    const matches = candidates.filter(candidate => candidate.hundredthsDigit === pool.targetHundredthsDigit);
    if (matches.length !== 1) throw new Error(`소수 둘째 자리 조건의 답이 하나여야 합니다. 현재 ${matches.length}개입니다.`);
    return Object.freeze({
      lowerTenTimesX,
      upperTenTimesX,
      candidates: Object.freeze(candidates),
      matches: Object.freeze(matches),
      answer: matches[0].x,
      answerTenths: matches[0].tenTimesX,
      multiplier: fmtTenths(pool.multiplierTenths)
    });
  }

  function build(poolIndex = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(poolIndex) || poolIndex < 0 || poolIndex >= pools.length) throw new RangeError("확인된 수치 묶음 0~2만 사용할 수 있습니다.");
    if (![-1, 0, 1].includes(difficultyOffset)) throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
    const pool = pools[poolIndex];
    const result = calculate(pool);
    const tenTimesXRange = `${result.lowerTenTimesX} ≤ 10x < ${result.upperTenTimesX}`;
    const candidateList = result.candidates.map(candidate => candidate.x).join(", ");
    const tableRows = result.candidates.map(candidate => `<tr${candidate.tenTimesX === result.answerTenths ? ' class="is-answer"' : ""}><td>${candidate.x}</td><td>${candidate.product}</td><td>${candidate.hundredthsDigit}</td></tr>`).join("");
    const steps = difficultyOffset < 0
      ? [
          `버림 조건에서 ${pool.truncatedTens} ≤ 10x < ${pool.truncatedTens + 10}이고, 반올림 조건에서 ${pool.roundedTens - 5} ≤ 10x < ${pool.roundedTens + 5}입니다.`,
          `두 범위의 공통 부분은 ${tenTimesXRange}이므로 x는 ${candidateList}입니다.`,
          `각 후보에 ${result.multiplier}를 곱해 소수 둘째 자리 숫자를 비교하면 ${result.answer}만 ${pool.targetHundredthsDigit}입니다.`
        ]
      : difficultyOffset === 0
        ? [
            `버림 조건은 ${pool.truncatedTens} ≤ 10x < ${pool.truncatedTens + 10}, 반올림 조건은 ${pool.roundedTens - 5} ≤ 10x < ${pool.roundedTens + 5}입니다.`,
            `공통 범위는 ${tenTimesXRange}이므로 한 자리 소수 후보는 ${candidateList}입니다.`,
            `표에서 ${result.multiplier}를 곱한 값의 소수 둘째 자리 숫자가 ${pool.targetHundredthsDigit}인 후보를 고르면 x=${result.answer}입니다.`
          ]
        : [
            `두 어림 조건의 교집합은 ${tenTimesXRange}, 즉 x∈{${candidateList}}입니다.`,
            `x∈{${candidateList}}에 각각 ${result.multiplier}를 곱하면 표의 값과 소수 둘째 자리 숫자를 얻습니다.`,
            `조건 ${pool.targetHundredthsDigit}을 만족하는 값은 x=${result.answer} 하나뿐입니다.`
          ];
    const prompt = `<div class="source52-u4-p42-e13-question" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>한 자리 소수 x에 10을 곱한 값을 버림하여 십의 자리까지 나타내면 ${pool.truncatedTens}, 반올림하여 십의 자리까지 나타내면 ${pool.roundedTens}입니다. 이 소수 한 자리 수에 ${result.multiplier}를 곱한 값의 소수 둘째 자리 숫자가 ${pool.targetHundredthsDigit}일 때, x를 구하여라.</p></div>`;
    const solution = `<div class="source52-u4-p42-e13-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol>${steps.map(step => `<li>${esc(step)}</li>`).join("")}</ol><table class="source52-u4-p42-e13-candidate-table"><thead><tr><th>x</th><th>${result.multiplier}x</th><th>소수 둘째 자리 숫자</th></tr></thead><tbody>${tableRows}</tbody></table><p class="source52-u4-p42-e13-answer"><strong>답: ${result.answer}</strong></p></div>`;
    return Object.freeze({
      prompt, answer: result.answer, solution, sourceItemId: id, generator: key,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${id}:v${poolIndex}`, variantProvenance: "synthetic-source-structure",
      difficultyOffset, difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceDifficultyRank: 1,
      difficultyDesign: "difficulty-difference-unverified",
      reasoningSteps: 3, sourceStepCount: 1, difficultyStepDelta: difficultyOffset,
      sourceStructurePreserved: true, sourcePdfPage: 38, sourcePrintedPage: 42,
      questionModel: { truncatedTens: pool.truncatedTens, roundedTens: pool.roundedTens, multiplier: result.multiplier, targetHundredthsDigit: pool.targetHundredthsDigit },
      answerModel: { answer: result.answer, candidates: result.candidates, matches: result.matches, multiplier: result.multiplier },
      answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false,
      handwrittenAnswerVerified: false, answerVerification: "exact-tenths-and-hundredths-digit-filter"
    });
  }

  function belongs(type) { return Boolean(type && (type.id === id || type.sourceItemId === id || type.generatorKey === key)); }
  function resolves(type) { return Boolean(type && type.id === id && type.sourceItemId === id && type.generatorKey === key && type.sourceVerified === true && type.reviewLocked === false); }
  function generate(type, user, difficultyOffset, seed, variant = 0) {
    if (!belongs(type) || !resolves(type)) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");
    return build(variant % pools.length, [-1, 0, 1].includes(difficultyOffset) ? difficultyOffset : 0);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U4Page42Example13Installed) return true;
    const oldKey = api.generatorKey.bind(api);
    const oldGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (resolves(type) ? key : "") : oldKey(type);
    api.generate = (type, user, difficulty, seed, variant = 0) => belongs(type) ? generate(type, user, difficulty, seed, variant) : oldGenerate(type, user, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(key)) api.names.push(key);
    Object.defineProperty(api, "__source52U4Page42Example13Installed", { value: true });
    return true;
  }
  return Object.freeze({ id, key, pools, calculate, build, generate, belongs, resolves, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE42_EXAMPLE12 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const id = "5-2-u4-e1-example-2";
  const key = "source52DecimalPointOmissionNaturalNumberPage42Example12";
  const pools = Object.freeze([
    { decimal: "1.25", hundredths: 125, difference: 2970, naturalNumber: 24 },
    { decimal: "2.35", hundredths: 235, difference: 4653, naturalNumber: 20 },
    { decimal: "0.86", hundredths: 86, difference: 2979.9, naturalNumber: 35 }
  ].map(Object.freeze));
  const fmtHundredths = value => {
    const whole = Math.floor(value / 100);
    const cents = String(value % 100).padStart(2, "0");
    return cents === "00" ? String(whole) : cents.endsWith("0") ? `${whole}.${cents[0]}` : `${whole}.${cents}`;
  };
  const comma = value => Number(value).toLocaleString("en-US");
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

  function calculate(pool) {
    const coefficientHundredths = pool.hundredths * 99;
    const differenceHundredths = Math.round(pool.difference * 100);
    if (coefficientHundredths * pool.naturalNumber !== differenceHundredths) throw new Error("소수점 생략 차이와 자연수의 관계가 일치하지 않습니다.");
    const trueProductHundredths = pool.hundredths * pool.naturalNumber;
    const omittedProduct = pool.hundredths * pool.naturalNumber;
    return Object.freeze({
      coefficient: fmtHundredths(coefficientHundredths),
      difference: pool.difference,
      naturalNumber: pool.naturalNumber,
      trueProduct: fmtHundredths(trueProductHundredths),
      trueProductFixed: `${Math.floor(trueProductHundredths / 100)}.${String(trueProductHundredths % 100).padStart(2, "0")}`,
      omittedProduct,
      differenceHundredths
    });
  }

  function build(poolIndex = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(poolIndex) || poolIndex < 0 || poolIndex >= pools.length) throw new RangeError("확인된 수치 묶음 0~2만 사용할 수 있습니다.");
    if (![-1, 0, 1].includes(difficultyOffset)) throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
    const pool = pools[poolIndex];
    const result = calculate(pool);
    const explanation = difficultyOffset < 0
      ? [`${pool.decimal}에 자연수 n을 곱한 원래 답은 ${pool.decimal}n입니다. 소수점을 없앤 값은 100배인 ${pool.hundredths}n입니다.`, `두 값의 차는 ${pool.hundredths}n − ${pool.decimal}n = ${result.coefficient}n입니다.`, `${result.coefficient}n = ${comma(pool.difference)}이므로 n = ${comma(pool.difference)} ÷ ${result.coefficient} = ${pool.naturalNumber}입니다.`]
      : difficultyOffset === 0
        ? [`곱한 자연수를 n이라 하면 원래 곱은 ${pool.decimal}n이고, 소수점을 없앤 값은 100배인 ${pool.hundredths}n입니다.`, `차가 ${comma(pool.difference)}이므로 ${pool.hundredths}n − ${pool.decimal}n = ${result.coefficient}n = ${comma(pool.difference)}입니다.`, `n = ${comma(pool.difference)} ÷ ${result.coefficient} = ${pool.naturalNumber}입니다. 검산하면 ${pool.decimal}×${pool.naturalNumber}=${result.trueProductFixed}, 소수점을 없앤 값은 ${comma(result.omittedProduct)}이며 차는 ${comma(pool.difference)}입니다.`]
        : [`소수점을 없앤 값은 원래 곱의 100배이므로 차는 (100−1)×${pool.decimal}×n = 99×${pool.decimal}×n입니다.`, `99×${pool.decimal} = ${result.coefficient}이므로 ${result.coefficient}n = ${comma(pool.difference)}입니다.`, `n = ${comma(pool.difference)} ÷ ${result.coefficient} = ${pool.naturalNumber}. 검산: 원래 곱 ${result.trueProductFixed}, 소수점을 없앤 값 ${comma(result.omittedProduct)}, 차 ${comma(pool.difference)}입니다.`];
    const prompt = `<div class="source52-u4-p42-e12-question" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>${esc(pool.decimal)}에 어떤 자연수를 곱한 후 그 답에 소수점을 안 찍어 정답보다 ${comma(pool.difference)}만큼 크게 되었다. 곱한 자연수는 얼마인가?</p><p>곱은 소수 둘째 자리까지 쓰려고 했습니다.</p></div>`;
    const solution = `<div class="source52-u4-p42-e12-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol>${explanation.map(step => `<li>${esc(step)}</li>`).join("")}</ol><p class="source52-u4-p42-e12-answer"><strong>답: ${pool.naturalNumber}</strong></p></div>`;
    return Object.freeze({
      prompt, answer: String(pool.naturalNumber), solution, sourceItemId: id, generator: key,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${id}:v${poolIndex}`, variantProvenance: "synthetic-source-structure",
      difficultyOffset, difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceDifficultyRank: 1,
      difficultyDesign: "difficulty-difference-unverified",
      reasoningSteps: 3, sourceStepCount: 1, difficultyStepDelta: difficultyOffset,
      sourceStructurePreserved: true, sourcePdfPage: 38, sourcePrintedPage: 42,
      questionModel: { decimal: pool.decimal, difference: pool.difference, unknown: "natural-number", operation: "decimal-point-omission" },
      answerModel: { naturalNumber: pool.naturalNumber, decimal: pool.decimal, trueProduct: result.trueProduct, omittedProduct: result.omittedProduct, difference: pool.difference, coefficient: result.coefficient },
      answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false,
      handwrittenAnswerVerified: false, answerVerification: "exact-hundredths-difference"
    });
  }

  function belongs(type) { return Boolean(type && (type.id === id || type.sourceItemId === id || type.generatorKey === key)); }
  function resolves(type) { return Boolean(type && type.id === id && type.sourceItemId === id && type.generatorKey === key && type.sourceVerified === true && type.reviewLocked === false); }
  function generate(type, user, difficultyOffset, seed, variant = 0) {
    if (!belongs(type) || !resolves(type)) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");
    return build(variant % pools.length, [-1, 0, 1].includes(difficultyOffset) ? difficultyOffset : 0);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U4Page42Example12Installed) return true;
    const oldKey = api.generatorKey.bind(api);
    const oldGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (resolves(type) ? key : "") : oldKey(type);
    api.generate = (type, user, difficulty, seed, variant = 0) => belongs(type) ? generate(type, user, difficulty, seed, variant) : oldGenerate(type, user, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(key)) api.names.push(key);
    Object.defineProperty(api, "__source52U4Page42Example12Installed", { value: true });
    return true;
  }
  return Object.freeze({ id, key, pools, build, calculate, generate, belongs, resolves, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U4_PAGE42_EXAMPLE11 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const id = "5-2-u4-e1-example-1";
  const key = "source52DecimalNaturalProductsPage42Example11";
  const pools = Object.freeze([
    { base: 80, number: 2021, decimals: ["0.1", "0.25", "0.5"], common: "0.16", coefficients: [3, 4, 1, 2], values: [14, 8, 22, 12] },
    { base: 100, number: 2022, decimals: ["0.1", "0.2", "0.5"], common: "0.25", coefficients: [2, 3, 1, 2], values: [17, 6, 26, 12] },
    { base: 50, number: 2023, decimals: ["0.2", "0.25", "0.4"], common: "0.12", coefficients: [4, 3, 2, 1], values: [14, 8, 13, 7] }
  ].map(pool => Object.freeze({ ...pool, decimals: Object.freeze(pool.decimals), coefficients: Object.freeze(pool.coefficients), values: Object.freeze(pool.values) })));

  const decimalFraction = value => {
    const [whole, fraction = ""] = String(value).split(".");
    return { numerator: BigInt(`${whole}${fraction}`), denominator: 10n ** BigInt(fraction.length) };
  };
  const gcd = (a, b) => b === 0n ? (a < 0n ? -a : a) : gcd(b, a % b);
  const productFraction = pool => {
    let numerator = BigInt(pool.base * pool.number), denominator = 1n;
    for (const decimal of pool.decimals) {
      const part = decimalFraction(decimal);
      numerator *= part.numerator;
      denominator *= part.denominator;
    }
    const divisor = gcd(numerator, denominator);
    return { numerator: numerator / divisor, denominator: denominator / divisor };
  };
  const fmtHundredths = value => {
    const whole = Math.floor(value / 100);
    const cents = String(value % 100).padStart(2, "0");
    return cents === "00" ? String(whole) : cents.endsWith("0") ? `${whole}.${cents[0]}` : `${whole}.${cents}`;
  };
  const decimalTimesInteger = (decimal, integer) => {
    const part = decimalFraction(decimal);
    const numerator = part.numerator * BigInt(integer) * 100n;
    if (numerator % part.denominator !== 0n) throw new Error("곱의 소수 둘째 자리 표현을 확인할 수 없습니다.");
    return Number(numerator / part.denominator);
  };
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

  function calculate(pool) {
    const first = productFraction(pool);
    if (first.denominator !== 1n) throw new Error("첫째 식의 고정 풀 답이 정수가 아닙니다.");
    const bracket = pool.coefficients[0] * pool.values[0]
      - pool.coefficients[1] * pool.values[1]
      + pool.coefficients[2] * pool.values[2]
      - pool.coefficients[3] * pool.values[3];
    const commonHundredths = Number(decimalFraction(pool.common).numerator);
    const secondHundredths = commonHundredths * bracket;
    return { first: Number(first.numerator), bracket, secondHundredths, second: fmtHundredths(secondHundredths), tuple: `(${first.numerator}, ${fmtHundredths(secondHundredths)})` };
  }

  function build(poolIndex = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(poolIndex) || poolIndex < 0 || poolIndex >= pools.length) throw new RangeError("확인된 수치 묶음 0~2만 사용할 수 있습니다.");
    if (![-1, 0, 1].includes(difficultyOffset)) throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
    const pool = pools[poolIndex];
    const result = calculate(pool);
    const decimalTerms = pool.coefficients.map(coefficient => fmtHundredths(decimalTimesInteger(pool.common, coefficient)));
    const firstProduct = pool.decimals.map(decimalFraction).reduce((acc, part) => ({ numerator: acc.numerator * part.numerator, denominator: acc.denominator * part.denominator }), { numerator: 1n, denominator: 1n });
    const firstProductReduced = (() => { const divisor = gcd(firstProduct.numerator, firstProduct.denominator); return { numerator: firstProduct.numerator / divisor, denominator: firstProduct.denominator / divisor }; })();
    if (BigInt(pool.base) * firstProductReduced.numerator !== firstProductReduced.denominator) throw new Error("첫째 식의 상쇄 조건이 정확히 1인지 확인할 수 없습니다.");

    const expression1 = `${pool.base} × ${pool.number} × ${pool.decimals.join(" × ")}`;
    const expression2 = `${decimalTerms[0]} × ${pool.values[0]} − ${decimalTerms[1]} × ${pool.values[1]} + ${decimalTerms[2]} × ${pool.values[2]} − ${decimalTerms[3]} × ${pool.values[3]}`;
    const firstExplanation = difficultyOffset < 0
      ? `${pool.decimals[0]} × ${pool.decimals[1]} × ${pool.decimals[2]} = 1/${pool.base}이고 ${pool.base} × ${pool.number} × 1/${pool.base} = ${result.first}입니다.`
      : difficultyOffset === 0
        ? `소수 세 수의 곱은 1/${pool.base}입니다. ${pool.base} × ${pool.number} × 1/${pool.base} = ${result.first}입니다.`
        : `${pool.decimals.map(decimal => { const part = decimalFraction(decimal); return `${decimal}=${part.numerator}/${part.denominator}`; }).join(", ")}이고, 소수 세 수의 곱은 1/${pool.base}입니다. ${pool.base} × ${pool.number} × 1/${pool.base} = ${result.first}입니다.`;
    const signedTerms = `${pool.coefficients[0]}×${pool.values[0]} − ${pool.coefficients[1]}×${pool.values[1]} + ${pool.coefficients[2]}×${pool.values[2]} − ${pool.coefficients[3]}×${pool.values[3]}`;
    const factorRelations = decimalTerms.map((term, index) => `${term}=${pool.common}×${pool.coefficients[index]}`).join(", ");
    const secondExplanation = difficultyOffset < 0
      ? `각 소수를 ${pool.common}의 배수로 바꾸면 ${factorRelations}입니다. ${pool.common} × (${signedTerms}) = ${pool.common} × ${result.bracket} = ${result.second}입니다.`
      : difficultyOffset === 0
        ? `${expression2} = ${pool.common} × (${signedTerms})입니다. 괄호 안은 ${result.bracket}이므로 ${pool.common} × ${result.bracket} = ${result.second}입니다.`
        : `${factorRelations}이므로 공통인 ${pool.common}을 묶습니다. ${pool.common} × (${signedTerms}) = ${pool.common} × ${result.bracket} = ${result.second}입니다.`;
    const prompt = `<div class="source52-u4-p42-e11-question" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>다음을 계산하여라.</p><ol><li>${esc(expression1)}</li><li>${esc(expression2)}</li></ol></div>`;
    const solution = `<div class="source52-u4-p42-e11-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol><li><span class="source52-u4-p42-e11-expression">${esc(expression1)}</span><p>${esc(firstExplanation)}</p></li><li><span class="source52-u4-p42-e11-expression">${esc(expression2)}</span><p>${esc(secondExplanation)}</p></li></ol><p class="source52-u4-p42-e11-answer"><strong>답: ${esc(result.tuple)}</strong></p></div>`;
    return Object.freeze({
      prompt, answer: result.tuple, solution, sourceItemId: id, generator: key,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex,
      verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${id}:v${poolIndex}`, variantProvenance: "synthetic-source-structure",
      difficultyOffset, difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceDifficultyRank: 1,
      difficultyDesign: "difficulty-difference-unverified",
      reasoningSteps: 4, sourceStepCount: 1, difficultyStepDelta: difficultyOffset,
      sourceStructurePreserved: true, sourcePdfPage: 38, sourcePrintedPage: 42,
      questionModel: { expression1, expression2, operation: "decimal-product-and-common-factor" },
      answerModel: { orderedTuple: [result.first, result.second], first: result.first, second: result.second },
      answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false,
      handwrittenAnswerVerified: false, answerVerification: "exact-rational-decimal-arithmetic"
    });
  }

  function belongs(type) { return Boolean(type && (type.id === id || type.sourceItemId === id || type.generatorKey === key)); }
  function resolves(type) { return Boolean(type && type.id === id && type.sourceItemId === id && type.generatorKey === key && type.sourceVerified === true && type.reviewLocked === false); }
  function generate(type, user, difficultyOffset, seed, variant = 0) {
    if (!belongs(type) || !resolves(type)) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");
    return build(variant % pools.length, [-1, 0, 1].includes(difficultyOffset) ? difficultyOffset : 0);
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U4Page42Example11Installed) return true;
    const oldKey = api.generatorKey.bind(api);
    const oldGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (resolves(type) ? key : "") : oldKey(type);
    api.generate = (type, user, difficulty, seed, variant = 0) => belongs(type) ? generate(type, user, difficulty, seed, variant) : oldGenerate(type, user, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(key)) api.names.push(key);
    Object.defineProperty(api, "__source52U4Page42Example11Installed", { value: true });
    return true;
  }
  return Object.freeze({ id, key, pools, build, calculate, generate, belongs, resolves, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U4_PAGE42_EXPLORATION1=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
"use strict";
const id="5-2-u4-e1-exploration",key="source52DecimalNaturalRepeatedAdditionPage42Exploration1";
const pools=Object.freeze([{decimal:"1.75",hundredths:175,count:16},{decimal:"2.35",hundredths:235,count:12},{decimal:"1.25",hundredths:125,count:28}].map(Object.freeze));
const fmtCents=n=>{const whole=Math.floor(n/100),cents=String(n%100).padStart(2,"0");return cents==="00"?String(whole):cents.endsWith("0")?`${whole}.${cents[0]}`:`${whole}.${cents}`};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function build(poolIndex=0,difficultyOffset=0){
if(!Number.isSafeInteger(poolIndex)||poolIndex<0||poolIndex>=pools.length)throw new RangeError("확인된 수치 묶음 0~2만 사용할 수 있습니다.");
if(![-1,0,1].includes(difficultyOffset))throw new RangeError("난이도 오프셋은 -1, 0, 1이어야 합니다.");
const p=pools[poolIndex],productCents=p.hundredths*p.count,answer=fmtCents(productCents),tens=Math.floor(p.count/10)*10,ones=p.count-tens;
const tensProduct=fmtCents(p.hundredths*tens),onesProduct=fmtCents(p.hundredths*ones),integerProduct=p.hundredths*p.count;
const steps=difficultyOffset<0?[`${p.decimal}를 ${p.count}번 더하는 것은 ${p.decimal}×${p.count}와 같습니다.`,`${p.decimal}×${p.count}=(${p.decimal}×${tens})+(${p.decimal}×${ones})=${tensProduct}+${onesProduct}입니다.`,`${tensProduct}+${onesProduct}=${answer}이므로 답은 ${answer}입니다.`]:difficultyOffset===0?[`같은 수를 ${p.count}번 더하면 그 수에 ${p.count}를 곱하면 됩니다: ${p.decimal}×${p.count}.`,`소수점을 잠시 없애 ${p.hundredths}×${p.count}=${integerProduct}를 계산합니다.`,`${p.decimal}는 ${p.hundredths}의 1/100이므로 ${integerProduct}를 100으로 나눕니다. 소수점을 오른쪽 끝에서 왼쪽으로 두 자리 옮기면 ${answer}입니다.`]:[`${p.decimal}는 ${p.hundredths}/100이므로 ${p.decimal}×${p.count}=(${p.hundredths}×${p.count})/100입니다.`,`${p.hundredths}×${p.count}=${p.hundredths}×(${tens}+${ones})=${p.hundredths*tens}+${p.hundredths*ones}=${integerProduct}입니다.`,`${integerProduct}/100=${answer}이므로 ${p.decimal}를 ${p.count}번 더한 값은 ${answer}입니다.`];
const prompt=`<div class="source52-u4-p42-e1-question" data-source-item="${id}" data-source-item-id="${id}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}"><p>${esc(p.decimal)}를 ${p.count}번 더하면 얼마가 되겠는가?</p></div>`;
const solution=`<div class="source52-u4-p42-e1-solution" data-source-answer="${id}" data-pool-index="${poolIndex}"><ol>${steps.map(step=>`<li>${esc(step)}</li>`).join("")}</ol><p><strong>답: ${answer}</strong></p></div>`;
return Object.freeze({prompt,answer,solution,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",difficultyOffset,difficultyLevel:difficultyOffset+1,difficultyRank:difficultyOffset+1,sourceDifficultyRank:1,difficultyDesign:"difficulty-difference-unverified",reasoningSteps:3,sourceStepCount:1,difficultyStepDelta:difficultyOffset,sourceStructurePreserved:true,sourcePdfPage:38,sourcePrintedPage:42,questionModel:{decimal:p.decimal,count:p.count,operation:"repeated-addition"},answerModel:{hundredths:p.hundredths,count:p.count,productCents,answer},answerVisualRequired:false,answerVisualStatus:"not-required",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"exact-integer-hundredths-multiplication"})}
function generate(type,user,difficultyOffset,seed,variant=0){if(!belongs(type))return null;if(!resolves(type))return null;if(!Number.isSafeInteger(variant)||variant<0)throw new RangeError("고정 변형 번호는 0 이상의 정수여야 합니다.");return build(variant%pools.length,[-1,0,1].includes(difficultyOffset)?difficultyOffset:0)}
function belongs(type){return Boolean(type&&(type.id===id||type.sourceItemId===id||type.generatorKey===key))}
function resolves(type){return Boolean(type&&type.id===id&&type.sourceItemId===id&&type.generatorKey===key&&type.sourceVerified===true&&type.reviewLocked===false)}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U4Page42Exploration1Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>belongs(t)?(resolves(t)?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>belongs(t)?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U4Page42Exploration1Installed",{value:true});return true}
return Object.freeze({id,key,pools,build,generate,belongs,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_U4_P42_ORIGINALS=api;api.install(root)})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const defs=Object.freeze([
 {id:'5-2-u4-e1-exploration-original',key:'source52U4P42ExplorationOriginal',name:'3.14를 14번 더하기 · 원문',answer:'43.96',prompt:'<p>3.14를 14번 더하면 얼마가 되겠는가?</p>',solution:'<p>같은 수를 14번 더하므로 3.14×14=3.14×10+3.14×4=31.4+12.56=<b>43.96</b>입니다.</p>'},
 {id:'5-2-u4-e1-example-1-original',key:'source52U4P42Example11Original',name:'두 곱셈식 계산 · 원문',answer:'(1) 2019 (2) 0.36',prompt:'<p>다음을 계산하여라.</p><p>(1) 64×2019×0.125×0.25×0.5</p><p>(2) 0.54×19−0.72×9+0.18×39−0.36×29</p>',solution:'<p>(1) 0.125×0.25×0.5=1/64이므로 답은 <b>2019</b>입니다.</p><p>(2) 각각 계산하면 10.26−6.48+7.02−10.44=<b>0.36</b>입니다.</p>'},
 {id:'5-2-u4-e1-example-2-original',key:'source52U4P42Example12Original',name:'소수점을 빼먹은 곱 · 원문',answer:'25',prompt:'<p>1.27에 어떤 자연수를 곱한 후 그 답에 소수점을 안 찍어 정답보다 3143.25만큼 크게 되었다. 곱한 자연수는 얼마인가?</p>',solution:'<p>1.27에 자연수를 곱한 값을 소수 둘째 자리까지 쓰면 소수점을 빼먹은 수는 올바른 값의 100배입니다. 두 수의 차는 올바른 값의 99배이므로 올바른 곱은 3143.25÷99=31.75입니다.</p><p>31.75÷1.27=<b>25</b>입니다. 확인하면 잘못 쓴 수 3175와 31.75의 차는 3143.25입니다.</p>'},
 {id:'5-2-u4-e1-example-3-original',key:'source52U4P42Example13Original',name:'어림과 소수 둘째 자리 · 원문',answer:'45.7',prompt:'<p>어떤 소수 한 자리 수에 10을 곱한 값을 버림하여 십의 자리까지 나타내면 450, 반올림하여 십의 자리까지 나타내면 460이 된다. 이 소수 한 자리 수에 16.8을 곱한 값의 소수 둘째 자리 숫자가 6일 때, 이 소수 한 자리 수를 구하여라.</p>',solution:'<p>두 어림 조건을 함께 만족하는 소수 한 자리 수는 45.5, 45.6, 45.7, 45.8, 45.9입니다.</p><p>각각 16.8을 곱하면 764.40, 766.08, 767.76, 769.44, 771.12입니다. 소수 둘째 자리 숫자가 6인 값은 767.76이므로 답은 <b>45.7</b>입니다.</p>'},
 {id:'5-2-u4-e1-example-4-original',key:'source52U4P42Example14Original',name:'상한 감귤과 판매 가격 · 원문',answer:'360원',prompt:'<p>180개의 감귤을 45900원에 사 왔다. 이 중 전체의 0.15가 썩어 버렸다. 남은 귤을 팔아서 귤을 산 가격의 0.2만큼 이익을 얻으려면 귤 한 개에 얼마씩 팔아야 하는가?</p>',solution:'<p>썩은 귤은 180×0.15=27개이므로 남은 귤은 153개입니다.</p><p>목표 판매 금액은 45900×(1+0.2)=55080원입니다. 따라서 한 개의 가격은 55080÷153=<b>360원</b>입니다.</p>'}
]);
const variants=Object.freeze({"5-2-u4-e1-exploration-original": [{"prompt": "<p>2.35를 18번 더하면 얼마가 되겠는가?</p>", "solution": "<p>같은 수를 18번 더하므로 2.35×18=2.35×10+2.35×8=23.5+18.8=<b>42.3</b>입니다.</p>", "answer": "42.3"}, {"prompt": "<p>5.27을 13번 더하면 얼마가 되겠는가?</p>", "solution": "<p>같은 수를 13번 더하므로 5.27×13=5.27×10+5.27×3=52.7+15.81=<b>68.51</b>입니다.</p>", "answer": "68.51"}], "5-2-u4-e1-example-1-original": [{"prompt": "<p>다음을 계산하여라.</p><p>(1) 40×1917×0.5×0.2×0.25</p><p>(2) 0.42×17−0.56×7+0.14×37−0.28×27</p>", "solution": "<p>(1) 0.5×0.2×0.25=1/40이므로 답은 <b>1917</b>입니다.</p><p>(2) 각각 계산하면 7.14−3.92+5.18−7.56=<b>0.84</b>입니다.</p>", "answer": "(1) 1917 (2) 0.84"}, {"prompt": "<p>다음을 계산하여라.</p><p>(1) 50×2118×0.4×0.25×0.2</p><p>(2) 0.48×15−0.64×5+0.16×35−0.32×25</p>", "solution": "<p>(1) 0.4×0.25×0.2=1/50이므로 답은 <b>2118</b>입니다.</p><p>(2) 각각 계산하면 7.2−3.2+5.6−8=<b>1.6</b>입니다.</p>", "answer": "(1) 2118 (2) 1.6"}], "5-2-u4-e1-example-2-original": [{"prompt": "<p>2.43에 어떤 자연수를 곱한 후 그 답에 소수점을 안 찍어 정답보다 3367.98만큼 크게 되었다. 곱한 자연수는 얼마인가?</p>", "solution": "<p>2.43에 자연수를 곱한 값을 소수 둘째 자리까지 쓰면 소수점을 빼먹은 수는 올바른 값의 100배입니다. 두 수의 차는 올바른 값의 99배이므로 올바른 곱은 3367.98÷99=34.02입니다.</p><p>34.02÷2.43=<b>14</b>입니다. 확인하면 잘못 쓴 수 3402와 34.02의 차는 3367.98입니다.</p>", "answer": "14"}, {"prompt": "<p>5.16에 어떤 자연수를 곱한 후 그 답에 소수점을 안 찍어 정답보다 6640.92만큼 크게 되었다. 곱한 자연수는 얼마인가?</p>", "solution": "<p>5.16에 자연수를 곱한 값을 소수 둘째 자리까지 쓰면 소수점을 빼먹은 수는 올바른 값의 100배입니다. 두 수의 차는 올바른 값의 99배이므로 올바른 곱은 6640.92÷99=67.08입니다.</p><p>67.08÷5.16=<b>13</b>입니다. 확인하면 잘못 쓴 수 6708과 67.08의 차는 6640.92입니다.</p>", "answer": "13"}], "5-2-u4-e1-example-3-original": [{"prompt": "<p>어떤 소수 한 자리 수에 10을 곱한 값을 버림하여 십의 자리까지 나타내면 380, 반올림하여 십의 자리까지 나타내면 390이 된다. 이 소수 한 자리 수에 12.6을 곱한 값의 소수 둘째 자리 숫자가 8일 때, 이 소수 한 자리 수를 구하여라.</p>", "solution": "<p>두 어림 조건을 함께 만족하는 소수 한 자리 수는 38.5, 38.6, 38.7, 38.8, 38.9입니다.</p><p>각각 12.6을 곱하면 485.10, 486.36, 487.62, 488.88, 490.14입니다. 소수 둘째 자리 숫자가 8인 값은 488.88이므로 답은 <b>38.8</b>입니다.</p>", "answer": "38.8"}, {"prompt": "<p>어떤 소수 한 자리 수에 10을 곱한 값을 버림하여 십의 자리까지 나타내면 270, 반올림하여 십의 자리까지 나타내면 280이 된다. 이 소수 한 자리 수에 14.4를 곱한 값의 소수 둘째 자리 숫자가 4일 때, 이 소수 한 자리 수를 구하여라.</p>", "solution": "<p>두 어림 조건을 함께 만족하는 소수 한 자리 수는 27.5, 27.6, 27.7, 27.8, 27.9입니다.</p><p>각각 14.4를 곱하면 396.00, 397.44, 398.88, 400.32, 401.76입니다. 소수 둘째 자리 숫자가 4인 값은 397.44이므로 답은 <b>27.6</b>입니다.</p>", "answer": "27.6"}], "5-2-u4-e1-example-4-original": [{"prompt": "<p>200개의 사과를 35200원에 사 왔다. 이 중 전체의 0.12가 썩어 버렸다. 남은 사과를 팔아서 사과를 산 가격의 0.25만큼 이익을 얻으려면 사과 한 개에 얼마씩 팔아야 하는가?</p>", "solution": "<p>썩은 사과가 200×0.12=24개이므로 남은 사과가 176개입니다.</p><p>목표 판매 금액은 35200×(1+0.25)=44000원입니다. 따라서 한 개의 가격은 44000÷176=<b>250원</b>입니다.</p>", "answer": "250원"}, {"prompt": "<p>150개의 배를 36000원에 사 왔다. 이 중 전체의 0.2가 썩어 버렸다. 남은 배를 팔아서 배를 산 가격의 0.3만큼 이익을 얻으려면 배 한 개에 얼마씩 팔아야 하는가?</p>", "solution": "<p>썩은 배가 150×0.2=30개이므로 남은 배가 120개입니다.</p><p>목표 판매 금액은 36000×(1+0.3)=46800원입니다. 따라서 한 개의 가격은 46800÷120=<b>390원</b>입니다.</p>", "answer": "390원"}]});
function makeQuestion(index,pool=0){const d=defs[index];if(!d)return null;const v=pool?variants[d.id][pool-1]:d;return {prompt:`<div data-source-item-id="${d.id}" data-pool-index="${pool}">${v.prompt}</div>`,solution:`<div data-source-answer="${d.id}">${v.solution}</div>`,answer:v.answer,sourceItemId:d.id,generator:d.key,generationMode:'fixed-verified-pool',verifiedPoolIndex:pool,verifiedVariantCount:3,verifiedVariantTarget:3,...(pool?{verifiedVariantId:`${d.id}:v${pool}`,variantProvenance:'synthetic-source-structure'}:{}),difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePrintedPage:42,sourcePdfPage:38,alternateSourcePdfPage:37,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'source-comparison-and-exact-decimal-calculation',automaticGrading:false,answerVisualRequired:false};}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__u4p42OriginalsInstalled)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api),find=t=>defs.find(d=>t&&(t.id===d.id||t.sourceItemId===d.id||t.generatorKey===d.key));api.generatorKey=t=>{const d=find(t);return d?t.id===d.id&&t.sourceItemId===d.id&&t.generatorKey===d.key&&t.reviewLocked===false&&t.sourceVerified===true?d.key:'':oldKey(t)};api.generate=(t,rank,difficulty,seed,variant=0)=>{const d=find(t);return d?api.generatorKey(t)&&[0,1,2].includes(Number(variant))?makeQuestion(defs.indexOf(d),Number(variant)):null:oldGenerate(t,rank,difficulty,seed,variant)};for(const d of defs)if(Array.isArray(api.names)&&!api.names.includes(d.key))api.names.push(d.key);Object.defineProperty(api,'__u4p42OriginalsInstalled',{value:true});return true;}
return Object.freeze({defs,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory(root);if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_U4_P43_ORIGINALS=api;api.install(root)})(typeof window!=='undefined'?window:globalThis,function(root){'use strict';
const defs=Object.freeze([
 {n:1,name:'소수와 자연수의 곱셈 · 원문',answer:'(1) 34.5 (2) 294 (3) 32.88 (4) 21.16',prompt:'<p>다음 곱셈을 하여라.</p><p>(1) 0.46×75　　(2) 0.6×490</p><p>(3) 0.12×274　　(4) 23×0.92</p>',solution:'<p>(1) 46×75÷100=<b>34.5</b></p><p>(2) 6×490÷10=<b>294</b></p><p>(3) 12×274÷100=<b>32.88</b></p><p>(4) 23×92÷100=<b>21.16</b></p>'},
 {n:2,name:'배추밭과 고구마밭의 넓이 차 · 원문',answer:'140.7m²',prompt:'<p>가로와 세로가 각각 42m, 25m인 밭의 0.16에는 배추를 심고 나머지의 0.35에는 고구마를 심었다. 배추밭과 고구마밭의 넓이의 차를 구하여라.</p>',solution:'<p>밭 전체는 42×25=1050m²이고 배추밭은 1050×0.16=168m²입니다.</p><p>남은 882m²의 0.35는 882×0.35=308.7m²입니다. 넓이의 차는 308.7−168=<b>140.7m²</b>입니다.</p>'},
 {n:3,name:'0.07일을 시·분·초로 바꾸기 · 원문',answer:'1시간 40분 48초',prompt:'<p>0.07일은 몇 시간 몇 분 몇 초인가?</p>',solution:'<p>0.07×24=1.68시간이므로 1시간과 0.68시간입니다. 0.68×60=40.8분이므로 40분과 0.8분이고, 0.8×60=48초입니다. 따라서 <b>1시간 40분 48초</b>입니다.</p>'},
 {n:4,name:'소수 수열의 300번째 수 · 원문',answer:'1085.85',prompt:'<p>다음과 같은 규칙으로 수를 나열할 때 300번째 수는 얼마인가?</p><p>18.42, 21.99, 25.56, 29.13, 32.7, …</p>',solution:'<p>이웃한 수의 차는 3.57입니다. 첫째 수에서 299번 더하므로 18.42+3.57×299=18.42+1067.43=<b>1085.85</b>입니다.</p>'},
 {n:5,name:'종이테이프로 만든 고리의 길이 · 원문',answer:'59.2cm',prompt:'<p>길이가 4.3cm인 종이테이프 16장을 0.6cm씩 겹치게 일렬로 길게 이어서 고리 모양의 띠를 하나 만들었다. 띠의 길이는 얼마인가?</p>',solution:'<p>고리에서는 마지막 장과 첫 장도 겹치므로 겹친 곳은 16곳입니다. 따라서 4.3×16−0.6×16=68.8−9.6=<b>59.2cm</b>입니다.</p>'},
 {n:6,name:'반올림한 몫으로 자연수 찾기 · 원문',answer:'795',prompt:'<p>53으로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 2.5가 되는 자연수들이 있다. 이 자연수들을 모두 더하면 얼마인가?</p>',solution:'<p>자연수를 n이라 하면 2.45≤n÷53&lt;2.55입니다. 따라서 129.85≤n&lt;135.15이므로 n은 130, 131, 132, 133, 134, 135입니다.</p><p>합은 130+131+132+133+134+135=<b>795</b>입니다.</p>'}
].map(d=>Object.freeze({...d,id:`5-2-u4-e1-mission-${d.n}-original`,key:`source52U4P43Mission${d.n}Original`})));
const variants=Object.freeze({"5-2-u4-e1-mission-1-original": [{"prompt": "<p>다음 곱셈을 하여라.</p><p>(1) 0.38×65　　(2) 0.8×350</p><p>(3) 0.15×248　　(4) 27×0.64</p>", "solution": "<p>(1) 38×65÷100=<b>24.7</b></p><p>(2) 8×350÷10=<b>280</b></p><p>(3) 15×248÷100=<b>37.2</b></p><p>(4) 27×64÷100=<b>17.28</b></p>", "answer": "(1) 24.7 (2) 280 (3) 37.2 (4) 17.28"}, {"prompt": "<p>다음 곱셈을 하여라.</p><p>(1) 0.54×85　　(2) 0.7×620</p><p>(3) 0.24×175　　(4) 36×0.85</p>", "solution": "<p>(1) 54×85÷100=<b>45.9</b></p><p>(2) 7×620÷10=<b>434</b></p><p>(3) 24×175÷100=<b>42</b></p><p>(4) 36×85÷100=<b>30.6</b></p>", "answer": "(1) 45.9 (2) 434 (3) 42 (4) 30.6"}], "5-2-u4-e1-mission-2-original": [{"prompt": "<p>가로와 세로가 각각 36m, 25m인 밭의 0.14에는 무를 심고 나머지의 0.25에는 감자를 심었다. 무밭과 감자밭의 넓이의 차를 구하여라.</p>", "solution": "<p>밭 전체는 36×25=900m²이고 무밭은 900×0.14=126m²입니다.</p><p>남은 774m²의 0.25는 774×0.25=193.5m²입니다. 넓이의 차는 193.5−126=<b>67.5m²</b>입니다.</p>", "answer": "67.5m²"}, {"prompt": "<p>가로와 세로가 각각 48m, 30m인 밭의 0.15에는 상추를 심고 나머지의 0.35에는 옥수수를 심었다. 상추밭과 옥수수밭의 넓이의 차를 구하여라.</p>", "solution": "<p>밭 전체는 48×30=1440m²이고 상추밭은 1440×0.15=216m²입니다.</p><p>남은 1224m²의 0.35는 1224×0.35=428.4m²입니다. 넓이의 차는 428.4−216=<b>212.4m²</b>입니다.</p>", "answer": "212.4m²"}], "5-2-u4-e1-mission-3-original": [{"prompt": "<p>0.13일은 몇 시간 몇 분 몇 초인가?</p>", "solution": "<p>0.13×24=3.12시간이므로 3시간과 0.12시간입니다. 0.12×60=7.2분이므로 7분과 0.2분이고, 0.2×60=12초입니다. 따라서 <b>3시간 7분 12초</b>입니다.</p>", "answer": "3시간 7분 12초"}, {"prompt": "<p>0.19일은 몇 시간 몇 분 몇 초인가?</p>", "solution": "<p>0.19×24=4.56시간이므로 4시간과 0.56시간입니다. 0.56×60=33.6분이므로 33분과 0.6분이고, 0.6×60=36초입니다. 따라서 <b>4시간 33분 36초</b>입니다.</p>", "answer": "4시간 33분 36초"}], "5-2-u4-e1-mission-4-original": [{"prompt": "<p>다음과 같은 규칙으로 수를 나열할 때 200번째 수는 얼마인가?</p><p>7.35, 10.2, 13.05, 15.9, 18.75, …</p>", "solution": "<p>이웃한 수의 차는 2.85입니다. 첫째 수에서 199번 더하므로 7.35+2.85×199=7.35+567.15=<b>574.5</b>입니다.</p>", "answer": "574.5"}, {"prompt": "<p>다음과 같은 규칙으로 수를 나열할 때 150번째 수는 얼마인가?</p><p>5.64, 9.79, 13.94, 18.09, 22.24, …</p>", "solution": "<p>이웃한 수의 차는 4.15입니다. 첫째 수에서 149번 더하므로 5.64+4.15×149=5.64+618.35=<b>623.99</b>입니다.</p>", "answer": "623.99"}], "5-2-u4-e1-mission-5-original": [{"prompt": "<p>길이가 5.2cm인 종이테이프 15장을 0.8cm씩 겹치게 일렬로 길게 이어서 고리 모양의 띠를 하나 만들었다. 띠의 길이는 얼마인가?</p>", "solution": "<p>고리에서는 마지막 장과 첫 장도 겹치므로 겹친 곳은 15곳입니다. 따라서 5.2×15−0.8×15=78−12=<b>66cm</b>입니다.</p>", "answer": "66cm", "diagram": {"pieceCount": 15, "pieceLengthTenths": 52, "overlapTenths": 8}}, {"prompt": "<p>길이가 3.5cm인 종이테이프 20장을 0.7cm씩 겹치게 일렬로 길게 이어서 고리 모양의 띠를 하나 만들었다. 띠의 길이는 얼마인가?</p>", "solution": "<p>고리에서는 마지막 장과 첫 장도 겹치므로 겹친 곳은 20곳입니다. 따라서 3.5×20−0.7×20=70−14=<b>56cm</b>입니다.</p>", "answer": "56cm", "diagram": {"pieceCount": 20, "pieceLengthTenths": 35, "overlapTenths": 7}}], "5-2-u4-e1-mission-6-original": [{"prompt": "<p>61로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 1.8이 되는 자연수들이 있다. 이 자연수들을 모두 더하면 얼마인가?</p>", "solution": "<p>자연수를 n이라 하면 1.75≤n÷61&lt;1.85입니다. 따라서 106.75≤n&lt;112.85이므로 n은 107, 108, 109, 110, 111, 112입니다.</p><p>합은 107+108+109+110+111+112=<b>657</b>입니다.</p>", "answer": "657"}, {"prompt": "<p>72로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 3.4가 되는 자연수들이 있다. 이 자연수들을 모두 더하면 얼마인가?</p>", "solution": "<p>자연수를 n이라 하면 3.35≤n÷72&lt;3.45입니다. 따라서 241.2≤n&lt;248.4이므로 n은 242, 243, 244, 245, 246, 247, 248입니다.</p><p>합은 242+243+244+245+246+247+248=<b>1715</b>입니다.</p>", "answer": "1715"}]});
function makeQuestion(i,pool=0){const d=defs[i];if(!d)return null;const v=pool?variants[d.id][pool-1]:d;let visual='';if(d.n===5){const mod=root.HSE_SOURCE_52_U4_PAGE43_MISSION5;if(!mod)throw Error('고리 그림 모듈 없음');visual=mod.diagram(mod.calculate(pool?v.diagram:{pieceCount:16,pieceLengthTenths:43,overlapTenths:6})).replaceAll('class="source52-u4-p43-m5-label"','class="source52-u4-p43-m5-label" style="font-size:18px"').replaceAll('class="source52-u4-p43-m5-overlap-label"','class="source52-u4-p43-m5-overlap-label" style="font-size:18px"');}return {prompt:`<div data-source-item-id="${d.id}" data-pool-index="${pool}">${v.prompt}${visual}</div>`,solution:`<div data-source-answer="${d.id}">${v.solution}</div>`,answer:v.answer,sourceItemId:d.id,generator:d.key,generationMode:'fixed-verified-pool',verifiedPoolIndex:pool,verifiedVariantCount:3,verifiedVariantTarget:3,...(pool?{verifiedVariantId:`${d.id}:v${pool}`,variantProvenance:'synthetic-source-structure'}:{}),difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePrintedPage:43,sourcePdfPage:39,alternateSourcePdfPage:38,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'source-comparison-and-exact-arithmetic',automaticGrading:false,answerVisualRequired:false};}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__u4p43OriginalsInstalled)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api),find=t=>defs.find(d=>t&&(t.id===d.id||t.sourceItemId===d.id||t.generatorKey===d.key));api.generatorKey=t=>{const d=find(t);return d?t.id===d.id&&t.sourceItemId===d.id&&t.generatorKey===d.key&&t.reviewLocked===false&&t.sourceVerified===true?d.key:'':oldKey(t)};api.generate=(t,rank,difficulty,seed,variant=0)=>{const d=find(t);return d?api.generatorKey(t)&&[0,1,2].includes(Number(variant))?makeQuestion(defs.indexOf(d),Number(variant)):null:oldGenerate(t,rank,difficulty,seed,variant)};for(const d of defs)if(Array.isArray(api.names)&&!api.names.includes(d.key))api.names.push(d.key);Object.defineProperty(api,'__u4p43OriginalsInstalled',{value:true});return true;}
return Object.freeze({defs,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_U4_P44_ORIGINALS=api;api.install(root)})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const defs=Object.freeze([
 {suffix:'exploration',name:'소수 곱의 빠진 숫자 · 원문',answer:'㉠=2, ㉡=6',prompt:'<p>다음을 만족하는 한 자리 자연수 ㉠과 ㉡을 각각 구하여라.</p><p>0.3747×0.78528=0.294㉠4441㉡</p>',solution:'<p>3747×78528=294244416입니다. 두 소수의 자리 수는 합하여 9자리이므로 곱은 0.294244416입니다. 따라서 <b>㉠=2, ㉡=6</b>입니다.</p>'},
 {suffix:'example-1',name:'주어진 곱을 이용한 소수 계산 · 원문',answer:'㉠=243.93, ㉡=470, ㉢=4.7, ㉣=519',prompt:'<p>519×47=24393을 이용하여 다음 식을 만족하는 ㉠, ㉡, ㉢, ㉣의 값을 각각 구하여라.</p><p>5.19×47=㉠,　5.19×㉡=2439.3</p><p>0.519×㉢=2.4393,　㉣×0.00047=0.24393</p>',solution:'<p>519×47=24393에서 소수점의 위치를 고려하면 5.19×47=243.93입니다. 나머지 식은 각각 5.19×470=2439.3, 0.519×4.7=2.4393, 519×0.00047=0.24393입니다.</p><p>따라서 <b>㉠=243.93, ㉡=470, ㉢=4.7, ㉣=519</b>입니다.</p>'},
 {suffix:'example-2',name:'반올림한 몫에 따른 수의 범위 · 원문',answer:'57.96 이상 59.64 미만',prompt:'<p>16.8로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 3.5가 되는 수의 범위를 구하여라.</p>',solution:'<p>구하는 수를 x라 하면 3.45≤x÷16.8&lt;3.55입니다. 16.8이 양수이므로 각 부분에 곱하면 57.96≤x&lt;59.64입니다.</p><p>따라서 <b>57.96 이상 59.64 미만</b>입니다.</p>'},
 {suffix:'example-3',name:'소수 곱의 자리와 끝자리 · 원문',answer:'(1) 7 (2) 소수 18자리',prompt:'<p>다음 물음에 답하여라.</p><p>(1) 2019에 0.7을 2019번 곱하였을 때, 소수 2019번째 자리의 수는 무엇인가?</p><p>(2) 0.01×0.02×0.03×⋯×0.09×0.1을 계산한 값은 소수 몇 자리 수인가?</p>',solution:'<p>(1) 곱은 2019×7²⁰¹⁹÷10²⁰¹⁹이므로 소수 2019번째 자리 숫자는 정수 2019×7²⁰¹⁹의 일의 자리와 같습니다. 7의 거듭제곱의 일의 자리는 7, 9, 3, 1이 반복되고 2019를 4로 나눈 나머지는 3이므로 9×3의 일의 자리인 <b>7</b>입니다.</p><p>(2) 곱은 9!÷10¹⁹=362880÷10¹⁹입니다. 끝의 0 한 개를 약분하면 36288÷10¹⁸이므로 <b>소수 18자리</b>입니다.</p>'},
 {suffix:'example-4',name:'늘어난 직사각형의 넓이 · 원문',answer:'7m',prompt:'<p>어떤 정사각형에서 가로를 3.5m, 세로를 1.5m 늘여 직사각형을 만들면, 넓이가 처음보다 40.25m² 더 늘어난다고 한다. 정사각형의 한 변의 길이는 몇 m인가?</p>',solution:'<p>한 변을 x m라 하면 늘어난 넓이는 3.5x+1.5x+3.5×1.5=5x+5.25입니다. 5x+5.25=40.25이므로 5x=35, x=<b>7m</b>입니다.</p>'}
].map(d=>Object.freeze({...d,id:`5-2-u4-e2-${d.suffix}-original`,key:`source52U4P44${d.suffix==='exploration'?'Exploration':`Example${d.suffix.split('-')[1]}`}Original`})));
const variants=Object.freeze({"5-2-u4-e2-exploration-original": [{"prompt": "<p>다음을 만족하는 한 자리 자연수 ㉠과 ㉡을 각각 구하여라.</p><p>0.2854×0.58731=0.167㉠1827㉡</p>", "solution": "<p>2854×58731=167618274입니다. 두 소수의 자리 수는 합하여 9자리이므로 곱은 0.167618274입니다. 따라서 <b>㉠=6, ㉡=4</b>입니다.</p>", "answer": "㉠=6, ㉡=4"}, {"prompt": "<p>다음을 만족하는 한 자리 자연수 ㉠과 ㉡을 각각 구하여라.</p><p>0.7238×0.81271=0.588㉠3949㉡</p>", "solution": "<p>7238×81271=588239498입니다. 두 소수의 자리 수는 합하여 9자리이므로 곱은 0.588239498입니다. 따라서 <b>㉠=2, ㉡=8</b>입니다.</p>", "answer": "㉠=2, ㉡=8"}], "5-2-u4-e2-example-1-original": [{"prompt": "<p>387×56=21672를 이용하여 다음 식을 만족하는 ㉠, ㉡, ㉢, ㉣의 값을 각각 구하여라.</p><p>3.87×56=㉠,　3.87×㉡=2167.2</p><p>0.387×㉢=2.1672,　㉣×0.00056=0.21672</p>", "solution": "<p>387×56=21672에서 소수점의 위치를 고려하면 3.87×56=216.72입니다. 나머지 식은 각각 3.87×560=2167.2, 0.387×5.6=2.1672, 387×0.00056=0.21672입니다.</p><p>따라서 <b>㉠=216.72, ㉡=560, ㉢=5.6, ㉣=387</b>입니다.</p>", "answer": "㉠=216.72, ㉡=560, ㉢=5.6, ㉣=387"}, {"prompt": "<p>263×74=19462를 이용하여 다음 식을 만족하는 ㉠, ㉡, ㉢, ㉣의 값을 각각 구하여라.</p><p>2.63×74=㉠,　2.63×㉡=1946.2</p><p>0.263×㉢=1.9462,　㉣×0.00074=0.19462</p>", "solution": "<p>263×74=19462에서 소수점의 위치를 고려하면 2.63×74=194.62입니다. 나머지 식은 각각 2.63×740=1946.2, 0.263×7.4=1.9462, 263×0.00074=0.19462입니다.</p><p>따라서 <b>㉠=194.62, ㉡=740, ㉢=7.4, ㉣=263</b>입니다.</p>", "answer": "㉠=194.62, ㉡=740, ㉢=7.4, ㉣=263"}], "5-2-u4-e2-example-2-original": [{"prompt": "<p>23.5로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 2.8이 되는 수의 범위를 구하여라.</p>", "solution": "<p>구하는 수를 x라 하면 2.75≤x÷23.5&lt;2.85입니다. 23.5가 양수이므로 각 부분에 곱하면 64.625≤x&lt;66.975입니다.</p><p>따라서 <b>64.625 이상 66.975 미만</b>입니다.</p>", "answer": "64.625 이상 66.975 미만"}, {"prompt": "<p>12.4로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 4.2가 되는 수의 범위를 구하여라.</p>", "solution": "<p>구하는 수를 x라 하면 4.15≤x÷12.4&lt;4.25입니다. 12.4가 양수이므로 각 부분에 곱하면 51.46≤x&lt;52.7입니다.</p><p>따라서 <b>51.46 이상 52.7 미만</b>입니다.</p>", "answer": "51.46 이상 52.7 미만"}], "5-2-u4-e2-example-3-original": [{"prompt": "<p>다음 물음에 답하여라.</p><p>(1) 2022에 0.3을 2022번 곱하였을 때, 소수 2022번째 자리의 수는 무엇인가?</p><p>(2) 0.01×0.02×0.03×⋯×0.07×0.1을 계산한 값은 소수 몇 자리 수인가?</p>", "solution": "<p>(1) 곱은 2022×3²⁰²²÷10²⁰²²이므로 소수 2022번째 자리 숫자는 정수 2022×3²⁰²²의 일의 자리와 같습니다. 3의 거듭제곱의 일의 자리는 3, 9, 7, 1이 반복되고 2022를 4로 나눈 나머지는 2이므로 2×9의 일의 자리인 <b>8</b>입니다.</p><p>(2) 곱은 5040÷10¹⁵입니다. 끝의 0 1개를 약분하면 504÷10¹⁴이므로 <b>소수 14자리</b>입니다.</p>", "answer": "(1) 8 (2) 소수 14자리"}, {"prompt": "<p>다음 물음에 답하여라.</p><p>(1) 2025에 0.9를 2025번 곱하였을 때, 소수 2025번째 자리의 수는 무엇인가?</p><p>(2) 0.02×0.03×0.04×⋯×0.09×0.1을 계산한 값은 소수 몇 자리 수인가?</p>", "solution": "<p>(1) 곱은 2025×9²⁰²⁵÷10²⁰²⁵이므로 소수 2025번째 자리 숫자는 정수 2025×9²⁰²⁵의 일의 자리와 같습니다. 9의 거듭제곱의 일의 자리는 9, 1이 반복되고 2025를 2로 나눈 나머지는 1이므로 5×9의 일의 자리인 <b>5</b>입니다.</p><p>(2) 곱은 362880÷10¹⁷입니다. 끝의 0 1개를 약분하면 36288÷10¹⁶이므로 <b>소수 16자리</b>입니다.</p>", "answer": "(1) 5 (2) 소수 16자리"}], "5-2-u4-e2-example-4-original": [{"prompt": "<p>어떤 정사각형에서 가로를 2.5cm, 세로를 1.5cm 늘여 직사각형을 만들면, 넓이가 처음보다 39.75cm² 더 늘어난다고 한다. 정사각형의 한 변의 길이는 몇 cm인가?</p>", "solution": "<p>한 변을 x cm라 하면 늘어난 넓이는 2.5x+1.5x+2.5×1.5=4x+3.75입니다. 4x+3.75=39.75이므로 4x=36, x=<b>9cm</b>입니다.</p>", "answer": "9cm"}, {"prompt": "<p>어떤 정사각형에서 가로를 4.5cm, 세로를 2.5cm 늘여 직사각형을 만들면, 넓이가 처음보다 53.25cm² 더 늘어난다고 한다. 정사각형의 한 변의 길이는 몇 cm인가?</p>", "solution": "<p>한 변을 x cm라 하면 늘어난 넓이는 4.5x+2.5x+4.5×2.5=7x+11.25입니다. 7x+11.25=53.25이므로 7x=42, x=<b>6cm</b>입니다.</p>", "answer": "6cm"}]});
function makeQuestion(i,pool=0){const d=defs[i];if(!d)return null;const v=pool?variants[d.id][pool-1]:d;return {prompt:`<div data-source-item-id="${d.id}" data-pool-index="${pool}">${v.prompt}</div>`,solution:`<div data-source-answer="${d.id}">${v.solution}</div>`,answer:v.answer,sourceItemId:d.id,generator:d.key,generationMode:'fixed-verified-pool',verifiedPoolIndex:pool,verifiedVariantCount:3,verifiedVariantTarget:3,...(pool?{verifiedVariantId:`${d.id}:v${pool}`,variantProvenance:'synthetic-source-structure'}:{}),difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePrintedPage:44,sourcePdfPage:40,alternateSourcePdfPage:39,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'source-comparison-and-exact-decimal-arithmetic',automaticGrading:false,answerVisualRequired:false};}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__u4p44OriginalsInstalled)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api),find=t=>defs.find(d=>t&&(t.id===d.id||t.sourceItemId===d.id||t.generatorKey===d.key));api.generatorKey=t=>{const d=find(t);return d?t.id===d.id&&t.sourceItemId===d.id&&t.generatorKey===d.key&&t.reviewLocked===false&&t.sourceVerified===true?d.key:'':oldKey(t)};api.generate=(t,rank,difficulty,seed,variant=0)=>{const d=find(t);return d?api.generatorKey(t)&&[0,1,2].includes(Number(variant))?makeQuestion(defs.indexOf(d),Number(variant)):null:oldGenerate(t,rank,difficulty,seed,variant)};for(const d of defs)if(Array.isArray(api.names)&&!api.names.includes(d.key))api.names.push(d.key);Object.defineProperty(api,'__u4p44OriginalsInstalled',{value:true});return true;}
return Object.freeze({defs,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_U4_P45_ORIGINALS=api;api.install(root)})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const defs=Object.freeze([
 {n:1,name:'네 가지 소수 곱셈식 · 원문',answer:'(1) 32.64 (2) 3.454 (3) 181.45 (4) 2.7216',prompt:'<p>다음을 계산하여라.</p><p>(1) 6.8×1.5×3.2</p><p>(2) 2.38×3.14−1.28×3.14</p><p>(3) (45−28)×9.5+2.1×9.5</p><p>(4) (3.78×6.1−3.78×3.7)×0.3</p>',solution:'<p>(1) 6.8×1.5×3.2=<b>32.64</b></p><p>(2) (2.38−1.28)×3.14=<b>3.454</b></p><p>(3) (17+2.1)×9.5=<b>181.45</b></p><p>(4) 3.78×(6.1−3.7)×0.3=<b>2.7216</b></p>'},
 {n:2,name:'두 곱 사이의 소수 개수 · 원문',answer:'37개',prompt:'<p>2.12×13과 2.08×15 사이에 있는 소수 두 자리 수 중에서 소수 둘째 자리 숫자가 8인 수는 모두 몇 개인가?</p>',solution:'<p>두 곱은 각각 27.56과 31.2입니다. 조건에 맞는 수는 27.58부터 31.18까지 0.1씩 늘어납니다.</p><p>(31.18−27.58)÷0.1+1=<b>37개</b>입니다.</p>'},
 {n:3,name:'나눗셈 실수를 바르게 고치기 · 원문',answer:'4973.25',prompt:'<p>어떤 수에 28.5를 곱해야 할 것을 잘못하여 28.5로 나누었더니 몫이 6.1, 나머지가 0.65가 되었다. 바르게 계산한 값은 얼마인가?</p>',solution:'<p>어떤 수는 28.5×6.1+0.65=173.85+0.65=174.5입니다. 바르게 계산하면 174.5×28.5=<b>4973.25</b>입니다.</p>'},
 {n:4,name:'같은 방향의 두 차량 거리 · 원문',answer:'8.84km',prompt:'<p>1시간 동안 95.4km를 달리는 승용차와 15분 동안 24.5km를 달리는 버스가 있다. 승용차와 버스가 동시에 같은 곳에서 같은 방향으로 출발하였다면 <span style="white-space:nowrap">3시간 24분</span> 후에 승용차와 버스 사이의 거리는 몇 km이겠는가?</p>',solution:'<p>버스는 1시간에 24.5×4=98km를 달립니다. 두 차량의 속력 차는 98−95.4=2.6km/h입니다.</p><p>3시간 24분은 3.4시간이므로 거리는 2.6×3.4=<b>8.84km</b>입니다.</p>'},
 {n:5,name:'소수점이 빠진 뺄셈과 곱 · 원문',answer:'41.5337',prompt:'<p>소수 두 자리 수 ㉮와 ㉯가 있다. ㉮와 ㉯의 합은 13.02이고, ㉮에서 ㉯를 뺄 때 ㉮의 소수점을 빠뜨리고 계산하여 737.41이 되었다. ㉮와 ㉯의 곱을 구하여라.</p>',solution:'<p>㉮+㉯=13.02이고 잘못 계산한 식은 100×㉮−㉯=737.41입니다. 두 식을 더하면 101×㉮=750.43이므로 ㉮=7.43입니다.</p><p>㉯=13.02−7.43=5.59이므로 ㉮×㉯=7.43×5.59=<b>41.5337</b>입니다.</p>'}
].map(d=>Object.freeze({...d,id:`5-2-u4-e2-mission-${d.n}-original`,key:`source52U4P45Mission${d.n}Original`})));
const variants=Object.freeze({"5-2-u4-e2-mission-1-original": [{"prompt": "<p>다음을 계산하여라.</p><p>(1) 2.5×4.8×1.6</p><p>(2) 5.62×2.17−3.12×2.17</p><p>(3) (38−17)×4.5+3.8×4.5</p><p>(4) (2.46×7.3−2.46×4.1)×0.5</p>", "solution": "<p>(1) 2.5×4.8×1.6=<b>19.2</b></p><p>(2) (5.62−3.12)×2.17=<b>5.425</b></p><p>(3) (21+3.8)×4.5=<b>111.6</b></p><p>(4) 2.46×(7.3−4.1)×0.5=<b>3.936</b></p>", "answer": "(1) 19.2 (2) 5.425 (3) 111.6 (4) 3.936"}, {"prompt": "<p>다음을 계산하여라.</p><p>(1) 3.6×2.5×4.2</p><p>(2) 4.75×6.8−2.15×6.8</p><p>(3) (52−29)×7.5+1.9×7.5</p><p>(4) (4.15×5.4−4.15×2.8)×0.2</p>", "solution": "<p>(1) 3.6×2.5×4.2=<b>37.8</b></p><p>(2) (4.75−2.15)×6.8=<b>17.68</b></p><p>(3) (23+1.9)×7.5=<b>186.75</b></p><p>(4) 4.15×(5.4−2.8)×0.2=<b>2.158</b></p>", "answer": "(1) 37.8 (2) 17.68 (3) 186.75 (4) 2.158"}], "5-2-u4-e2-mission-2-original": [{"prompt": "<p>2.13×14와 2.08×17 사이에 있는 소수 두 자리 수 중에서 소수 둘째 자리 숫자가 8인 수는 모두 몇 개인가?</p>", "solution": "<p>두 곱은 각각 29.82와 35.36입니다. 조건에 맞는 수는 29.88부터 35.28까지 0.1씩 늘어납니다.</p><p>(35.28−29.88)÷0.1+1=<b>55개</b>입니다.</p>", "answer": "55개"}, {"prompt": "<p>1.45×22와 3.07×12 사이에 있는 소수 두 자리 수 중에서 소수 둘째 자리 숫자가 8인 수는 모두 몇 개인가?</p>", "solution": "<p>두 곱은 각각 31.9와 36.84입니다. 조건에 맞는 수는 31.98부터 36.78까지 0.1씩 늘어납니다.</p><p>(36.78−31.98)÷0.1+1=<b>49개</b>입니다.</p>", "answer": "49개"}], "5-2-u4-e2-mission-3-original": [{"prompt": "<p>어떤 수에 3.4를 곱해야 할 것을 잘못하여 3.4로 나누었더니 몫이 8.7, 나머지가 0.32가 되었다. 바르게 계산한 값은 얼마인가?</p>", "solution": "<p>어떤 수는 3.4×8.7+0.32=29.58+0.32=29.9입니다. 바르게 계산하면 29.9×3.4=<b>101.66</b>입니다.</p>", "answer": "101.66"}, {"prompt": "<p>어떤 수에 6.5를 곱해야 할 것을 잘못하여 6.5로 나누었더니 몫이 4.9, 나머지가 0.55가 되었다. 바르게 계산한 값은 얼마인가?</p>", "solution": "<p>어떤 수는 6.5×4.9+0.55=31.85+0.55=32.4입니다. 바르게 계산하면 32.4×6.5=<b>210.6</b>입니다.</p>", "answer": "210.6"}], "5-2-u4-e2-mission-4-original": [{"prompt": "<p>1시간 동안 78.6km를 달리는 승용차와 20분 동안 27.3km를 달리는 버스가 있다. 승용차와 버스가 동시에 같은 곳에서 같은 방향으로 출발하였다면 <span style=\"white-space:nowrap\">2시간 42분</span> 후에 승용차와 버스 사이의 거리는 몇 km이겠는가?</p>", "solution": "<p>버스는 1시간에 27.3×3=81.9km를 달립니다. 두 차량의 속력 차는 81.9−78.6=3.3km/h입니다.</p><p>2시간 42분은 2.7시간이므로 거리는 3.3×2.7=<b>8.91km</b>입니다.</p>", "answer": "8.91km"}, {"prompt": "<p>1시간 동안 64.5km를 달리는 승용차와 12분 동안 13.4km를 달리는 버스가 있다. 승용차와 버스가 동시에 같은 곳에서 같은 방향으로 출발하였다면 <span style=\"white-space:nowrap\">4시간 12분</span> 후에 승용차와 버스 사이의 거리는 몇 km이겠는가?</p>", "solution": "<p>버스는 1시간에 13.4×5=67km를 달립니다. 두 차량의 속력 차는 67−64.5=2.5km/h입니다.</p><p>4시간 12분은 4.2시간이므로 거리는 2.5×4.2=<b>10.5km</b>입니다.</p>", "answer": "10.5km"}], "5-2-u4-e2-mission-5-original": [{"prompt": "<p>소수 두 자리 수 ㉮와 ㉯가 있다. ㉮와 ㉯의 합은 10.63이고, ㉮에서 ㉯를 뺄 때 ㉮의 소수점을 빠뜨리고 계산하여 623.65가 되었다. ㉮와 ㉯의 곱을 구하여라.</p>", "solution": "<p>㉮+㉯=10.63이고 잘못 계산한 식은 100×㉮−㉯=623.65입니다. 두 식을 더하면 101×㉮=634.28이므로 ㉮=6.28입니다.</p><p>㉯=10.63−6.28=4.35이므로 ㉮×㉯=6.28×4.35=<b>27.318</b>입니다.</p>", "answer": "27.318"}, {"prompt": "<p>소수 두 자리 수 ㉮와 ㉯가 있다. ㉮와 ㉯의 합은 12.81이고, ㉮에서 ㉯를 뺄 때 ㉮의 소수점을 빠뜨리고 계산하여 910.33이 되었다. ㉮와 ㉯의 곱을 구하여라.</p>", "solution": "<p>㉮+㉯=12.81이고 잘못 계산한 식은 100×㉮−㉯=910.33입니다. 두 식을 더하면 101×㉮=923.14이므로 ㉮=9.14입니다.</p><p>㉯=12.81−9.14=3.67이므로 ㉮×㉯=9.14×3.67=<b>33.5438</b>입니다.</p>", "answer": "33.5438"}]});
function makeQuestion(i,pool=0){const d=defs[i];if(!d)return null;const v=pool?variants[d.id][pool-1]:d;return {prompt:`<div data-source-item-id="${d.id}" data-pool-index="${pool}">${v.prompt}</div>`,solution:`<div data-source-answer="${d.id}">${v.solution}</div>`,answer:v.answer,sourceItemId:d.id,generator:d.key,generationMode:'fixed-verified-pool',verifiedPoolIndex:pool,verifiedVariantCount:3,verifiedVariantTarget:3,...(pool?{verifiedVariantId:`${d.id}:v${pool}`,variantProvenance:'synthetic-source-structure'}:{}),difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePrintedPage:45,sourcePdfPage:41,alternateSourcePdfPage:40,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'source-comparison-and-exact-decimal-arithmetic',automaticGrading:false,answerVisualRequired:false};}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__u4p45OriginalsInstalled)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api),find=t=>defs.find(d=>t&&(t.id===d.id||t.sourceItemId===d.id||t.generatorKey===d.key));api.generatorKey=t=>{const d=find(t);return d?t.id===d.id&&t.sourceItemId===d.id&&t.generatorKey===d.key&&t.reviewLocked===false&&t.sourceVerified===true?d.key:'':oldKey(t)};api.generate=(t,rank,difficulty,seed,variant=0)=>{const d=find(t);return d?api.generatorKey(t)&&[0,1,2].includes(Number(variant))?makeQuestion(defs.indexOf(d),Number(variant)):null:oldGenerate(t,rank,difficulty,seed,variant)};for(const d of defs)if(Array.isArray(api.names)&&!api.names.includes(d.key))api.names.push(d.key);Object.defineProperty(api,'__u4p45OriginalsInstalled',{value:true});return true;}
return Object.freeze({defs,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const exported = factory();
  if (typeof module === "object" && module.exports) module.exports = exported;
  root.HSE_SOURCE_52_RANGE_E1 = exported;
  exported.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  // These are new numerical conditions, not a transcription of the source answers.
  const freeze = value => {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };
  const check = (condition, message) => { if (!condition) throw new Error(message); };
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const math = value => `<span class="math-inline-expression">${esc(value)}</span>`;
  const given = (value, role) => `<span class="source52-number" data-given="${role}">${esc(value)}</span>`;
  const steps = lines => `<span class="source52-range-solution">${lines.map((line, index) => `<span class="source52-range-step">${index + 1}. ${line}</span>`).join("")}</span>`;
  const hint = text => `<span class="source52-range-hint">도움말: ${text}</span>`;
  const definitions = freeze([
    {
      sourceItemId: "5-2-u1-e1-exploration", generatorKey: "source52RangeExploration", kind: "continuous-range", resultContract: "rubric", mathematicalContract: "range",
      pools: [{ lower: 14, upper: 21 }, { lower: 37, upper: 45 }, { lower: 58, upper: 64 }],
      difficultyDesigns: ["endpoint-inclusion-hint", "source-range-to-words-and-line", "derive-lower-endpoint-first"], reasoningSteps: [2, 3, 4]
    },
    {
      sourceItemId: "5-2-u1-e1-example-1-1", generatorKey: "source52RangeMaxStart", kind: "maximum-lower-endpoint", resultContract: "single-value",
      pools: [{ count: 428, countBase: 400, countExtra: 28 }, { count: 653, countBase: 600, countExtra: 53 }, { count: 786, countBase: 700, countExtra: 86 }],
      difficultyDesigns: ["endpoint-distance-given", "source-inclusive-count-maximum", "derive-inclusive-count-first"], reasoningSteps: [2, 3, 4]
    },
    {
      sourceItemId: "5-2-u1-e1-example-1-2", generatorKey: "source52RangeSeats", kind: "minimum-seat-intersection", resultContract: "range",
      pools: [{ capacityA: 6, seatsA: 42, capacityB: 8, seatsB: 31 }, { capacityA: 5, seatsA: 48, capacityB: 7, seatsB: 34 }, { capacityA: 7, seatsA: 44, capacityB: 9, seatsB: 34 }],
      difficultyDesigns: ["first-seat-boundaries-given", "source-two-minimum-seat-conditions", "derive-first-seat-count-first"], reasoningSteps: [2, 3, 4]
    },
    {
      sourceItemId: "5-2-u1-e1-example-1-3", generatorKey: "source52RangeOverlap", kind: "two-group-overlap", resultContract: "range",
      pools: [{ total: 45, hats: 31, sunglasses: 26 }, { total: 52, hats: 37, sunglasses: 28 }, { total: 60, hats: 46, sunglasses: 34 }],
      difficultyDesigns: ["complement-count-given", "source-two-group-overlap-range", "derive-hat-count-from-complement"], reasoningSteps: [2, 3, 4]
    },
    {
      sourceItemId: "5-2-u1-e1-example-1-4", generatorKey: "source52RangeBoxes", kind: "bounded-box-allocation", resultContract: "range",
      pools: [{ total: 263, minimum: 25, upperExclusive: 35, totalBase: 260, totalExtra: 3 }, { total: 418, minimum: 29, upperExclusive: 40, totalBase: 400, totalExtra: 18 }, { total: 563, minimum: 38, upperExclusive: 50, totalBase: 500, totalExtra: 63 }],
      difficultyDesigns: ["maximum-per-box-given", "source-bounded-box-count", "derive-total-before-allocation"], reasoningSteps: [3, 4, 5]
    }
  ]);
  const byId = new Map(definitions.map(definition => [definition.sourceItemId, definition]));
  const ownedKeys = new Set(definitions.map(definition => definition.generatorKey));
  const sourceIds = freeze(definitions.map(definition => definition.sourceItemId));

  function numberLine(model, solved) {
    const first = model.lower - 1, last = model.upper + 1;
    const x = value => 30 + (value - first) * 300 / (last - first);
    const round = value => Math.round(value * 1000) / 1000;
    const ticks = Array.from({ length: last - first + 1 }, (_, index) => first + index);
    const marks = ticks.map(value => `<g class="source52-range-tick"><line x1="${round(x(value))}" y1="40" x2="${round(x(value))}" y2="52"/><text x="${round(x(value))}" y="72" style="font-size:13px">${value}</text></g>`).join("");
    const answer = solved ? `<line class="source52-range-interval" data-role="answer-interval" x1="${round(x(model.lower))}" y1="46" x2="${round(x(model.upper))}" y2="46"/><circle class="source52-range-endpoint is-open" data-role="lower-endpoint" cx="${round(x(model.lower))}" cy="46" r="5.5"/><circle class="source52-range-endpoint is-closed" data-role="upper-endpoint" cx="${round(x(model.upper))}" cy="46" r="5.5"/>` : "";
    const title = solved ? `${model.lower} 초과 ${model.upper} 이하를 나타낸 수직선` : "답을 표시할 빈 수직선";
    return `<svg class="source52-range-line" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 86" role="img" aria-label="${esc(title)}" data-phase="${solved ? "answer" : "question"}" data-print-weight="compact"><title>${esc(title)}</title><path class="source52-range-axis" data-role="number-line-axis" d="M18 46 H342 M18 46 L25 42 M18 46 L25 50 M342 46 L335 42 M342 46 L335 50"/>${marks}${answer}</svg>`;
  }

  function buildExploration(pool, level) {
    const { lower, upper } = pool;
    const lowerBase = lower - 3;
    const condition = level === 2
      ? `㉠은 ${given(lowerBase, "lower-base")}보다 ${given(3, "lower-addition")} 큰 수입니다. <span class="math-inline-expression">㉠ &lt; □ ≤ ${given(upper, "upper")}</span>인 수 □에 대하여 답하세요.`
      : `<span class="math-inline-expression">${given(lower, "lower")} &lt; □ ≤ ${given(upper, "upper")}</span>인 수 □에 대하여 답하세요.`;
    const prompt = `${condition}${level === 0 ? hint("왼쪽 끝수는 포함하지 않고, 오른쪽 끝수는 포함합니다.") : ""}<span class="source52-range-parts"><span>(1) □의 범위를 ‘초과’, ‘이하’를 써서 나타내고, 같은 뜻을 다른 말로도 써 보세요.</span><span>(2) 아래 수직선에 □의 범위를 나타내세요.</span></span>${numberLine(pool, false)}`;
    const solution = steps([
      ...(level === 2 ? [`${math(`${lowerBase} + 3 = ${lower}`)}이므로 ㉠은 ${lower}입니다.`] : []),
      `□는 ${lower}보다 크므로 ${lower}는 포함하지 않습니다. ${upper}보다 작거나 같으므로 ${upper}는 포함합니다.`,
      `‘${lower} 초과 ${upper} 이하’ 또는 ‘${lower}보다 크고 ${upper}보다 작거나 같은 수’라고 나타냅니다.`,
      `수직선에서 ${lower}에는 빈 원, ${upper}에는 채운 원을 그리고 사이를 이어 줍니다. 자연수만 고르는 것이 아니므로 두 끝 사이의 소수도 포함합니다.`
    ]);
    return { prompt, answer: `${lower} 초과 ${upper} 이하 · 수직선은 풀이 그림 참조`, solution, answerVisual: numberLine(pool, true), answerKeyVisual: true,
      questionModel: { kind: "continuous-range", lower, upper, lowerIncluded: false, upperIncluded: true, naturalNumbersOnly: false, subquestionCount: 2, ...(level === 2 ? { lowerBase, lowerAddition: 3 } : {}) },
      answerModel: { contract: "rubric", lower, upper, lowerIncluded: false, upperIncluded: true, continuous: true } };
  }

  function buildMaxStart(pool, level) {
    const { count, countBase, countExtra } = pool;
    const distance = count - 1, answer = 999 - distance;
    check(answer >= 100 && answer <= 999, "작은 끝수는 세 자리 자연수여야 합니다.");
    const countText = level === 2
      ? `${given(countBase, "count-base")}개보다 ${given(countExtra, "count-extra")}개 더 많습니다`
      : `${given(count, "inclusive-count")}개입니다`;
    return { prompt: `ㄱ과 ㄴ은 세 자리 자연수이고 ㄱ은 ㄴ보다 작습니다. ㄱ 이상 ㄴ 이하인 자연수는 모두 ${countText}. ㄱ이 될 수 있는 수 중에서 가장 큰 수를 구하세요.${level === 0 ? hint(`ㄱ과 ㄴ의 차는 ${distance}입니다. 세 자리 자연수 중 가장 큰 수를 생각해 보세요.`) : ""}`,
      answer: String(answer), solution: steps([
        ...(level === 2 ? [`포함된 자연수는 ${math(`${countBase} + ${countExtra} = ${count}`)}개입니다.`] : []),
        `양 끝을 모두 세므로 자연수의 개수는 ${math("ㄴ - ㄱ + 1")}입니다. 따라서 두 끝의 차는 ${math(`${count} - 1 = ${distance}`)}입니다.`,
        `차가 같을 때 ㄴ이 클수록 ㄱ도 큽니다. 세 자리 자연수 ㄴ은 가장 크게 ${math(999)}로 정합니다.`,
        `따라서 ㄱ의 최댓값은 ${math(`999 - ${distance} = ${answer}`)}입니다. ${math(`999 - ${answer} + 1 = ${count}`)}로 개수도 맞습니다.`
      ]), questionModel: { kind: "maximum-lower-endpoint", digits: 3, count, lowerIncluded: true, upperIncluded: true, ...(level === 2 ? { countBase, countExtra } : {}) }, answerModel: { value: answer, upperEndpoint: 999, inclusiveCount: count } };
  }

  function buildSeats(pool, level) {
    const { capacityA, seatsA, capacityB, seatsB } = pool;
    const aLow = capacityA * (seatsA - 1) + 1, aHigh = capacityA * seatsA;
    const bLow = capacityB * (seatsB - 1) + 1, bHigh = capacityB * seatsB;
    const lower = Math.max(aLow, bLow), upper = Math.min(aHigh, bHigh);
    check(lower <= upper, "두 최소 의자 수의 공통 범위가 비었습니다.");
    const givenSeats = level === 2
      ? `${given(capacityB, "capacity-b")}명씩 앉히면 긴 의자는 최소 ${given(seatsB, "minimum-seats-b")}개 필요합니다. ${given(capacityA, "capacity-a")}명씩 앉히면 필요한 최소 의자 수는 그보다 ${given(seatsA - seatsB, "seat-difference")}개 더 많습니다.`
      : `${given(capacityA, "capacity-a")}명씩 앉히면 긴 의자는 최소 ${given(seatsA, "minimum-seats-a")}개, ${given(capacityB, "capacity-b")}명씩 앉히면 최소 ${given(seatsB, "minimum-seats-b")}개 필요합니다.`;
    return { prompt: `학생 전원을 긴 의자에 앉히려고 합니다. 한 의자에 앉을 수 있는 인원은 정해져 있습니다. ${givenSeats} 학생 수의 범위를 ‘이상’과 ‘미만’을 써서 나타내세요.${level === 0 ? hint(`${capacityA}명씩 앉힐 때 학생 수는 ${aLow}명 이상 ${aHigh + 1}명 미만입니다.`) : ""}`,
      answer: `${lower}명 이상 ${upper + 1}명 미만`, solution: steps([
        ...(level === 2 ? [`${capacityA}명씩 앉힐 때 필요한 최소 의자 수는 ${math(`${seatsB} + ${seatsA - seatsB} = ${seatsA}`)}개입니다.`] : []),
        `${capacityA}명씩 앉힐 때 ${seatsA - 1}개로는 모자라고 ${seatsA}개면 충분합니다. ${math(`${capacityA} × ${seatsA - 1} = ${aLow - 1}`)}, ${math(`${capacityA} × ${seatsA} = ${aHigh}`)}이므로 ${aLow}명부터 ${aHigh}명까지입니다.`,
        `${capacityB}명씩 앉힐 때도 ${math(`${capacityB} × ${seatsB - 1} = ${bLow - 1}`)}, ${math(`${capacityB} × ${seatsB} = ${bHigh}`)}이므로 ${bLow}명부터 ${bHigh}명까지입니다.`,
        `두 조건에 모두 맞는 학생 수는 ${lower}명부터 ${upper}명까지입니다. 따라서 ${lower}명 이상 ${upper + 1}명 미만입니다.`
      ]), questionModel: { kind: "minimum-seat-intersection", ...pool, integerDomain: true, ...(level === 2 ? { seatDifference: seatsA - seatsB } : {}) },
      answerModel: { lower, upper, displayLower: lower, displayUpper: upper + 1, lowerIncluded: true, upperIncluded: false } };
  }

  function buildOverlap(pool, level) {
    const { total, hats, sunglasses } = pool;
    const noHat = total - hats, lower = Math.max(0, sunglasses - noHat), upper = Math.min(hats, sunglasses);
    const hatText = level === 2
      ? `모자를 쓰지 않은 사람은 ${given(noHat, "no-hat-count")}명`
      : `모자를 쓴 사람은 ${given(hats, "hat-count")}명`;
    return { prompt: `등산을 간 ${given(total, "total-people")}명 중 ${hatText}이고, 선글라스를 낀 사람은 ${given(sunglasses, "sunglasses-count")}명입니다. 모자를 쓰고 선글라스도 낀 사람 수의 범위를 ‘초과’와 ‘이하’를 써서 나타내세요.${level === 0 ? hint(`모자를 쓰지 않은 사람은 ${noHat}명입니다. 이 사람들부터 선글라스를 낀다고 생각해 보세요.`) : ""}`,
      answer: `${lower - 1}명 초과 ${upper}명 이하`, solution: steps([
        ...(level === 2 ? [`모자를 쓴 사람은 ${math(`${total} - ${noHat} = ${hats}`)}명입니다.`] : []),
        `모자를 쓰지 않은 사람은 ${math(`${total} - ${hats} = ${noHat}`)}명입니다. 이 사람들이 모두 선글라스를 끼어도 ${math(`${sunglasses} - ${noHat} = ${lower}`)}명은 모자를 쓴 사람과 겹칩니다.`,
        `선글라스를 낀 ${sunglasses}명 모두가 모자를 쓴 사람에 포함될 수도 있습니다. 따라서 겹치는 사람은 가장 많아야 ${upper}명입니다.`,
        `두 물건을 모두 착용한 사람은 ${lower}명부터 ${upper}명까지 가능합니다. 사람 수는 정수이므로 ${lower - 1}명 초과 ${upper}명 이하라고 나타냅니다.`
      ]), questionModel: { kind: "two-group-overlap", ...pool, integerDomain: true, ...(level === 2 ? { noHat } : {}) },
      answerModel: { lower, upper, displayLower: lower - 1, displayUpper: upper, lowerIncluded: false, upperIncluded: true } };
  }

  function balancedAllocation(total, count) {
    const small = Math.floor(total / count), largeCount = total % count;
    return { count, small, smallCount: count - largeCount, large: small + 1, largeCount };
  }
  function allocationText(allocation) {
    const { small, smallCount, large, largeCount } = allocation;
    return largeCount ? `${small}개씩 ${smallCount}상자와 ${large}개씩 ${largeCount}상자` : `${small}개씩 ${smallCount}상자`;
  }
  function buildBoxes(pool, level) {
    const { total, minimum, upperExclusive, totalBase, totalExtra } = pool;
    const maximum = upperExclusive - 1, lower = Math.ceil(total / maximum), upper = Math.floor(total / minimum);
    check(lower <= upper, "가능한 상자 수 범위가 비었습니다.");
    const witnesses = Array.from({ length: upper - lower + 1 }, (_, index) => balancedAllocation(total, lower + index));
    check(witnesses.every(item => item.small >= minimum && (item.largeCount ? item.large : item.small) <= maximum), "상자별 배분이 개수 조건을 벗어났습니다.");
    const totalText = level === 2
      ? `귤 ${given(totalBase, "total-base")}개에 ${given(totalExtra, "total-extra")}개를 더했습니다.`
      : `귤 ${given(total, "total-items")}개가 있습니다.`;
    return { prompt: `${totalText} 이 귤을 한 상자에 ${given(minimum, "minimum-per-box")}개 이상 ${given(upperExclusive, "upper-exclusive-per-box")}개 미만씩 남김없이 나누어 담으려고 합니다. 사용할 수 있는 상자 수의 범위를 ‘초과’와 ‘미만’을 써서 나타내세요.${level === 0 ? hint(`한 상자에 가장 많이 담을 수 있는 귤은 ${maximum}개입니다.`) : ""}`,
      answer: `${lower - 1}상자 초과 ${upper + 1}상자 미만`, solution: steps([
        ...(level === 2 ? [`귤은 모두 ${math(`${totalBase} + ${totalExtra} = ${total}`)}개입니다.`] : []),
        `${upperExclusive}개 미만이므로 한 상자에는 가장 많아야 ${maximum}개를 담습니다. ${lower - 1}상자에는 최대 ${math(`${maximum} × ${lower - 1} = ${maximum * (lower - 1)}`)}개밖에 담지 못하므로 적어도 ${lower}상자가 필요합니다.`,
        `한 상자에는 적어도 ${minimum}개를 담아야 합니다. ${upper + 1}상자를 쓰려면 적어도 ${math(`${minimum} × ${upper + 1} = ${minimum * (upper + 1)}`)}개가 필요하므로 ${upper}상자까지만 가능합니다.`,
        `${lower}상자는 ${allocationText(witnesses[0])}, ${upper}상자는 ${allocationText(witnesses[witnesses.length - 1])}로 나누면 됩니다. 그 사이의 상자 수도 고르게 나누어 조건에 맞출 수 있습니다.`,
        `따라서 ${lower}상자부터 ${upper}상자까지 가능하므로 ${lower - 1}상자 초과 ${upper + 1}상자 미만입니다.`
      ]), questionModel: { kind: "bounded-box-allocation", ...pool, integerDomain: true },
      answerModel: { lower, upper, displayLower: lower - 1, displayUpper: upper + 1, lowerIncluded: false, upperIncluded: false, witnesses } };
  }

  const builders = { "continuous-range": buildExploration, "maximum-lower-endpoint": buildMaxStart, "minimum-seat-intersection": buildSeats, "two-group-overlap": buildOverlap, "bounded-box-allocation": buildBoxes };

  function getQuestion(sourceItemId, variant = 0, difficultyOffset = 0) {
    const definition = byId.get(sourceItemId);
    check(Boolean(definition), "등록되지 않은 5-2 원문 항목입니다.");
    check(Number.isSafeInteger(variant) && variant >= 0, "고정 변형 번호는 영 이상의 안전한 정수여야 합니다.");
    check([-1, 0, 1].includes(difficultyOffset), "난이도는 -1, 0, 1이어야 합니다.");
    const poolIndex = variant % 3, level = difficultyOffset + 1;
    const item = builders[definition.kind](definition.pools[poolIndex], level);
    const question = `<div class="source52-range-question" data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${difficultyOffset}" data-level="${level}">${item.prompt}</div>`;
    return freeze({ ...item, prompt: question, sourceItemId, generator: definition.generatorKey,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: 3, verifiedVariantTarget: 3,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`, variantProvenance: "source-structure-variant",
      resultContract: definition.resultContract, mathematicalContract: definition.mathematicalContract || definition.resultContract,
      answerVisualRequired: definition.kind === "continuous-range", answerVisualStatus: definition.kind === "continuous-range" ? "verified" : "not-required",
      difficultyDesign: definition.difficultyDesigns[level], difficultyOffset, difficultyLevel: level, difficultyRank: level,
      sourceDifficultyRank: 1, reasoningSteps: definition.reasoningSteps[level], sourceStepCount: definition.reasoningSteps[1], difficultyStepDelta: definition.reasoningSteps[level] - definition.reasoningSteps[1],
      sourceStructurePreserved: true, sourceEvidenceRef: "source-memory:hs-elementary.unit.5-2-1.e1-self-solved-20261018",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-enumeration-user-authorized" });
  }

  function resolve(type) {
    if (!type || typeof type !== "object") return null;
    const definition = byId.get(type.sourceItemId);
    return definition && type.id === definition.sourceItemId && type.generatorKey === definition.generatorKey ? definition : null;
  }
  function belongsToModule(type) {
    return Boolean(type && (byId.has(type.id) || byId.has(type.sourceItemId) || ownedKeys.has(type.generatorKey)));
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52RangeE1Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    api.generatorKey = type => {
      if (!belongsToModule(type)) return previousKey(type);
      const definition = resolve(type);
      return definition && type.reviewLocked === false && type.sourceVerified === true ? definition.generatorKey : "";
    };
    api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
      if (!belongsToModule(type)) return previousGenerate(type, levelRank, difficultyOffset, seed, variant);
      const definition = resolve(type);
      if (!definition || type.reviewLocked !== false || type.sourceVerified !== true) return null;
      return getQuestion(definition.sourceItemId, variant, difficultyOffset ?? 0);
    };
    if (Array.isArray(api.names)) for (const definition of definitions) if (!api.names.includes(definition.generatorKey)) api.names.push(definition.generatorKey);
    Object.defineProperty(api, "__source52RangeE1Installed", { value: true });
    return true;
  }

  return freeze({ definitions, sourceItemIds: sourceIds, getQuestion, numberLine, install, registrationOnly: true,
    publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
    answerVerification: "independent-enumeration-user-authorized" });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
