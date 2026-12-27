
try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_PROB_PAGE65=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){"use strict";
const nums=[1,2,3,4,5,6],ids=nums.map(n=>`5-2-u6-e4-mission-${n}`),keys=nums.map(n=>`source52ProbabilityPage65Mission${n}`);
const content=[
null,
null,
null,
null,
null,
null];
function makeQuestion(i,variant=0){if(!Number.isInteger(i)||i<0||i>=ids.length||!Number.isSafeInteger(variant)||variant<0)return null;const id=ids[i];if(i===0){const index=variant%4,n=[4,5,6,2][index],total=2**n,denominator=total/2;return Object.freeze({prompt:`<div data-source-item-id="${id}" data-pool-index="${index}"><p>서로 구별되는 공정한 동전 ${n}개를 동시에 던집니다. 각 동전의 결과는 서로 영향을 주지 않습니다. 모든 동전이 같은 면으로 나올 가능성을 수로 나타내세요.</p></div>`,solution:`<div data-source-answer="${id}"><p>동전마다 앞면과 뒷면의 두 가지 결과가 있으므로 전체 결과는 ${Array(n).fill(2).join(' × ')} = ${total}가지입니다. 각 결과는 같은 가능성으로 나옵니다.</p><p>모두 같은 면인 경우는 모두 앞면 또는 모두 뒷면인 2가지입니다. 따라서 가능성은 2/${total} = <strong>1/${denominator}</strong>입니다.</p></div>`,answer:`1/${denominator}`,sourceItemId:id,generator:keys[i],variant:index,variantIndex:index,poolIndex:index,verifiedPoolIndex:index,verifiedVariantId:`${id}:synthetic:${index}`,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:'synthetic-source-structure',generationMode:'fixed-verified-pool',verifiedVariantCount:4,verifiedVariantTarget:4,answerVisualRequired:false,answerVisualStatus:'not-required',publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:'independent-coin-outcome-enumeration',questionModel:Object.freeze({n}),answerModel:Object.freeze({total,good:2,numerator:1,denominator})});}if(i===1){const index=variant%4,p=[{n:15,d:3},{n:18,d:4},{n:16,d:3},{n:20,d:4}][index],multiples=Array.from({length:p.n},(_,j)=>j+1).filter(x=>x%p.d===0),other=p.n-multiples.length,total=p.n*(p.n-1)/2,neither=other*(other-1)/2,good=total-neither;let a=good,b=total;while(b){const t=a%b;a=b;b=t;}const numerator=good/a,denominator=total/a;return Object.freeze({prompt:`<div data-source-item-id="${id}" data-pool-index="${index}"><p>1부터 ${p.n}까지의 자연수가 하나씩 적힌 카드 ${p.n}장 중 서로 다른 두 장을 뽑습니다. 모든 두 장의 짝은 같은 가능성으로 뽑힙니다. 적어도 한 장이 ${p.d}의 배수일 가능성을 수로 나타내세요.</p></div>`,solution:`<div data-source-answer="${id}"><p>두 장을 뽑는 전체 짝은 ${p.n} × ${p.n-1} ÷ 2 = ${total}가지입니다. ${p.d}의 배수는 ${multiples.join(', ')}로 ${multiples.length}장이므로 배수가 아닌 카드는 ${other}장입니다.</p><p>두 장 모두 배수가 아닌 짝은 ${other} × ${other-1} ÷ 2 = ${neither}가지입니다. 적어도 한 장이 배수인 짝은 ${total} − ${neither} = ${good}가지이므로 가능성은 ${good}/${total} = <strong>${numerator}/${denominator}</strong>입니다.</p></div>`,answer:`${numerator}/${denominator}`,sourceItemId:id,generator:keys[i],variant:index,variantIndex:index,poolIndex:index,verifiedPoolIndex:index,verifiedVariantId:`${id}:synthetic:${index}`,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:'synthetic-source-structure',generationMode:'fixed-verified-pool',verifiedVariantCount:4,verifiedVariantTarget:4,answerVisualRequired:false,answerVisualStatus:'not-required',publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:'independent-card-pair-enumeration',questionModel:Object.freeze({...p}),answerModel:Object.freeze({multiples,other,total,neither,good,numerator,denominator})});}if(i===2){const index=variant%4,lengths=[[2,3,4,5,6],[2,3,5,6,7],[3,4,5,6,8],[1,3,4,5,6]][index],triples=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++)triples.push([lengths[a],lengths[b],lengths[c]]);const good=triples.filter(([a,b,c])=>a+b>c),total=triples.length;let a=good.length,b=total;while(b){const t=a%b;a=b;b=t;}const numerator=good.length/a,denominator=total/a;return Object.freeze({prompt:`<div data-source-item-id="${id}" data-pool-index="${index}"><p>길이가 각각 ${lengths.map(x=>x+'cm').join(', ')}인 끈 다섯 개 중 세 개를 선택합니다. 모든 세 개의 조합은 같은 가능성으로 선택됩니다. 세 끈을 변으로 하는 삼각형을 만들 수 있을 가능성을 수로 나타내세요.</p></div>`,solution:`<div data-source-answer="${id}"><p>다섯 개 중 세 개를 고르는 조합은 5 × 4 × 3 ÷ (3 × 2 × 1) = ${total}가지입니다.</p><p>삼각형을 만들려면 짧은 두 변의 길이의 합이 가장 긴 변보다 커야 합니다. 합이 같은 경우는 삼각형이 되지 않습니다. 조건에 맞는 조합은 ${good.map(t=>'('+t.join(', ')+')').join(', ')}로 ${good.length}가지입니다.</p><p>따라서 가능성은 <strong>${numerator}/${denominator}</strong>입니다.</p></div>`,answer:`${numerator}/${denominator}`,sourceItemId:id,generator:keys[i],variant:index,variantIndex:index,poolIndex:index,verifiedPoolIndex:index,verifiedVariantId:`${id}:synthetic:${index}`,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:'synthetic-source-structure',generationMode:'fixed-verified-pool',verifiedVariantCount:4,verifiedVariantTarget:4,answerVisualRequired:false,answerVisualStatus:'not-required',publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:'independent-triple-and-triangle-enumeration',questionModel:Object.freeze({lengths}),answerModel:Object.freeze({total,good,numerator,denominator})});}if(i===3){const index=variant%3,n=[3,5,6][index],total=[6,120,720][index],good=[2,44,265][index],answer=['1/3','11/30','53/144'][index],explain=['세 사람이 한 고리로 자리를 옮기는 방법은 2가지입니다.','다섯 사람이 한 고리로 자리를 옮기는 방법은 4 × 3 × 2 × 1 = 24가지입니다. 두 사람이 서로 바꾸고 나머지 세 사람이 한 고리로 옮기는 방법은 두 사람을 고르는 10가지와 세 사람의 방향 2가지를 곱해 20가지입니다. 모두 24 + 20 = 44가지입니다.','여섯 사람이 한 고리로 옮기는 방법은 5 × 4 × 3 × 2 × 1 = 120가지입니다. 두 사람을 고르는 방법 15가지와 나머지 네 사람이 한 고리로 옮기는 방법 6가지를 곱하면 90가지입니다. 세 사람씩 두 고리로 나누는 방법은 세 사람을 고르는 20가지를 두 고리의 순서 중복으로 2로 나눠 10가지이고, 각 고리의 방향이 2가지씩이므로 10 × 2 × 2 = 40가지입니다. 두 사람씩 세 쌍을 만드는 방법은 한 사람의 짝 5가지, 남은 한 사람의 짝 3가지, 마지막 쌍 1가지를 곱해 15가지입니다. 모두 120 + 90 + 40 + 15 = 265가지입니다.'][index];return Object.freeze({prompt:`<div data-source-item-id="${id}" data-pool-index="${index}"><p>수험생 ${n}명에게 이름이 적힌 책상이 하나씩 지정되어 있습니다. 모두 책상에 한 명씩 앉으며 모든 자리 배치는 같은 가능성으로 선택됩니다. 모든 사람이 자기 이름이 적힌 책상이 아닌 다른 사람의 책상에 앉을 가능성을 수로 나타내세요.</p></div>`,solution:`<div data-source-answer="${id}"><p>전체 자리 배치는 ${Array.from({length:n},(_,j)=>n-j).join(' × ')} = ${total}가지입니다.</p><p>자기 자리에 앉은 사람이 없으면 자리를 서로 바꾸거나 여러 사람이 한 고리로 옮깁니다. ${explain}</p><p>따라서 가능성은 ${good}/${total} = <strong>${answer}</strong>입니다.</p></div>`,answer,sourceItemId:id,generator:keys[i],variant:index,variantIndex:index,poolIndex:index,verifiedPoolIndex:index,verifiedVariantId:`${id}:synthetic:${index}`,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:'synthetic-source-structure',generationMode:'fixed-verified-pool',verifiedVariantCount:3,verifiedVariantTarget:3,answerVisualRequired:false,answerVisualStatus:'not-required',publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:'independent-derangement-enumeration',questionModel:Object.freeze({n}),answerModel:Object.freeze({total,good})});}if(i===4){const index=variant%4,p=[{n:8,w:4},{n:12,w:4},{n:9,w:5},{n:10,w:4}][index],total=p.n*(p.n-1),good=p.w*(p.w-1);let a=good,b=total;while(b){const t=a%b;a=b;b=t;}const numerator=good/a,denominator=total/a;return Object.freeze({prompt:`<div data-source-item-id="${id}" data-pool-index="${index}"><p>제비 ${p.n}개 중 ${p.w}개가 당첨 제비입니다. 남아 있는 제비는 매번 같은 가능성으로 뽑힙니다. 제비를 하나씩 두 번 뽑되 꺼낸 제비는 다시 넣지 않습니다. 두 번 모두 당첨 제비를 뽑을 가능성을 수로 나타내세요.</p></div>`,solution:`<div data-source-answer="${id}"><p>첫 번째에 당첨 제비를 뽑을 가능성은 ${p.w}/${p.n}입니다. 당첨 제비를 하나 꺼내고 나면 남은 제비는 ${p.n-1}개, 그중 당첨 제비는 ${p.w-1}개이므로 두 번째도 당첨일 가능성은 ${p.w-1}/${p.n-1}입니다.</p><p>따라서 ${p.w}/${p.n} × ${p.w-1}/${p.n-1} = ${good}/${total} = <strong>${numerator}/${denominator}</strong>입니다.</p></div>`,answer:`${numerator}/${denominator}`,sourceItemId:id,generator:keys[i],variant:index,variantIndex:index,poolIndex:index,verifiedPoolIndex:index,verifiedVariantId:`${id}:synthetic:${index}`,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:'synthetic-source-structure',generationMode:'fixed-verified-pool',verifiedVariantCount:4,verifiedVariantTarget:4,answerVisualRequired:false,answerVisualStatus:'not-required',publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:'independent-ordered-ticket-enumeration',questionModel:Object.freeze({...p}),answerModel:Object.freeze({total,good,numerator,denominator})});}if(i===5){const index=variant%3,n=[4,5,6][index],total=6**n,factors=Array.from({length:n},(_,j)=>6-j),different=factors.reduce((a,b)=>a*b,1),good=total-different;let a=good,b=total;while(b){const t=a%b;a=b;b=t;}const numerator=good/a,denominator=total/a;return Object.freeze({prompt:`<div data-source-item-id="${id}" data-pool-index="${index}"><p>서로 구별되는 공정한 주사위 ${n}개를 동시에 던집니다. 각 주사위에는 1부터 6까지의 눈이 있고, 서로의 결과에 영향을 주지 않습니다. 적어도 두 주사위의 눈이 같을 가능성을 수로 나타내세요.</p></div>`,solution:`<div data-source-answer="${id}"><p>전체 결과는 ${Array(n).fill(6).join(' × ')} = ${total}가지입니다. 모든 결과는 같은 가능성으로 나옵니다.</p><p>눈이 모두 다른 결과는 ${factors.join(' × ')} = ${different}가지입니다. 적어도 두 눈이 같은 결과는 ${total} − ${different} = ${good}가지이며, 세 개 이상이 같은 결과도 포함합니다.</p><p>따라서 가능성은 ${good}/${total} = <strong>${numerator}/${denominator}</strong>입니다.</p></div>`,answer:`${numerator}/${denominator}`,sourceItemId:id,generator:keys[i],variant:index,variantIndex:index,poolIndex:index,verifiedPoolIndex:index,verifiedVariantId:`${id}:synthetic:${index}`,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:'synthetic-source-structure',generationMode:'fixed-verified-pool',verifiedVariantCount:3,verifiedVariantTarget:3,answerVisualRequired:false,answerVisualStatus:'not-required',publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:'independent-dice-outcome-enumeration',questionModel:Object.freeze({n}),answerModel:Object.freeze({total,different,good,numerator,denominator})});}if(variant!==0)return null;const q=content[i];return Object.freeze({prompt:`<div data-source-item-id="${id}" data-pool-index="0"><p>${q.prompt}</p></div>`,solution:`<div data-source-answer="${id}"><p>${q.solution}</p></div>`,answer:q.answer,sourceItemId:id,generator:keys[i],variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${id}:original`,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:"source-original-fixed",generationMode:"fixed-verified-pool",verifiedVariantCount:1,verifiedVariantTarget:1,answerVisualRequired:false,answerVisualStatus:"not-required",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exhaustive-enumeration"});}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52P65Installed)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api);const which=t=>t?ids.findIndex((id,i)=>t.id===id||t.sourceItemId===id||t.generatorKey===keys[i]):-1;api.generatorKey=t=>{const i=which(t);return i<0?pk(t):(t.id===ids[i]||(i===4&&t.id==='5-2-u6-t4-6'))&&t.sourceItemId===ids[i]&&t.generatorKey===keys[i]&&t.reviewLocked===false&&t.sourceVerified===true?keys[i]:"";};api.generate=(t,rank,difficulty,seed,variant=0)=>{const i=which(t);return i<0?pg(t,rank,difficulty,seed,variant):api.generatorKey(t)?makeQuestion(i,variant):null;};if(Array.isArray(api.names))for(const k of keys)if(!api.names.includes(k))api.names.push(k);Object.defineProperty(api,"__source52P65Installed",{value:true});return true;}
return Object.freeze({nums,ids,keys,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_U6_SAME_CHOICE=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const id='5-2-u6-e4-mission-1-same-choice-similar',key='source52U6SameChoiceSimilar',cases=Object.freeze([{people:3,colors:2},{people:4,colors:2},{people:3,colors:3},{people:4,colors:3}]);
function build(index){if(!Number.isInteger(index)||index<0||index>=cases.length)return null;const {people:n,colors:k}=cases[index],total=k**n,denominator=total/k,colorNames=k===2?'\uc801\uc0c9\uacfc \ud30c\ub780\uc0c9':'\uc801\uc0c9, \ud30c\ub780\uc0c9, \ub178\ub780\uc0c9';return {prompt:`<div data-source-item-id="${id}" data-pool-index="${index}"><p>학생 ${n}명이 각자 ${colorNames} 카드 중 하나를 선택합니다. 각 학생은 ${k}가지 색을 같은 가능성으로 선택하며, 서로의 선택은 영향을 주지 않습니다. ${n}명 모두 같은 색을 선택할 가능성을 수로 나타내세요.</p></div>`,solution:`<div data-source-answer="${id}"><p>학생마다 선택은 ${k}가지이므로 전체 경우는 ${k}를 ${n}번 곱한 ${total}가지입니다.</p><p>모두 같은 색인 경우는 색마다 한 가지씩 ${k}가지입니다. 따라서 가능성은 ${k}/${total}=<strong>1/${denominator}</strong>입니다.</p></div>`,answer:`1/${denominator}`,automaticGrading:false,resultContract:'fraction',sourceItemId:id,sourceParentItemId:'5-2-u6-e4-mission-1',generator:key,variant:index,variantIndex:index,poolIndex:index,verifiedPoolIndex:index,verifiedVariantCount:4,verifiedVariantTarget:4,generationMode:'fixed-verified-pool',variantProvenance:'synthetic-equally-likely-independent-choices',publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'independent-choice-enumeration'};}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__u6SameChoiceInstalled)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api),match=t=>t&&(t.id===id||t.sourceItemId===id||t.generatorKey===key),valid=t=>t?.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false;api.generatorKey=t=>match(t)?(valid(t)?key:''):oldKey(t);api.generate=(t,u,d,s,v=0)=>match(t)?(valid(t)?build(v):null):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,'__u6SameChoiceInstalled',{value:true});return true;}
return Object.freeze({id,key,cases,build,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_ROUNDING_PAGE8=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){"use strict";
const ids=["5-2-u1-e3-example-1","5-2-u1-e3-example-2"],keys=["source52RoundingPage8Example1","source52RoundingPage8Example2"];
const pools=[Object.freeze([{value:67074,target:67000},{value:83064,target:83000},{value:92083,target:92000}].map(Object.freeze)),Object.freeze([{red:867,yellow:591,redUnit:50,yellowUnit:40,redPrice:550,yellowPrice:470},{red:742,yellow:523,redUnit:40,yellowUnit:30,redPrice:520,yellowPrice:360},{red:1135,yellow:788,redUnit:60,yellowUnit:50,redPrice:640,yellowPrice:430}].map(Object.freeze))];
const fmt=n=>n.toLocaleString('en-US');
function makeQuestion(i,variant=0,difficultyOffset=0){if(!ids[i]||!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(difficultyOffset))return null;const index=variant%3,p=pools[i][index],id=ids[i];let prompt,solution,answer,questionModel;
if(i===0){const {value,target}=p;prompt=`${fmt(value)}를 어림하여 ${fmt(target)}이 되었습니다. 올림, 버림, 반올림 중에서 어떻게 어림한 것인지 가능한 방법을 모두 쓰세요.`;answer='버림하여 백의 자리, 버림하여 천의 자리, 반올림하여 천의 자리';const down=unit=>Math.floor(value/unit)*unit,nearest=unit=>Math.round(value/unit)*unit;solution=`올림한 수는 원래 수 ${fmt(value)}보다 작아지지 않으므로 ${fmt(target)}이 될 수 없습니다. 버림하여 십의 자리까지 나타내면 ${fmt(down(10))}, 백의 자리까지는 ${fmt(down(100))}, 천의 자리까지는 ${fmt(down(1000))}, 만의 자리까지는 ${fmt(down(10000))}입니다. 만의 자리보다 큰 자리까지 버리면 결과가 더 작아집니다. 반올림하여 십·백·천·만·십만의 자리까지 나타낸 결과는 차례로 ${[10,100,1000,10000,100000].map(unit=>fmt(nearest(unit))).join(', ')}입니다. 십만의 자리보다 큰 자리까지 반올림하면 0입니다. 따라서 버림하여 백의 자리, 버림하여 천의 자리, 반올림하여 천의 자리까지 나타내는 세 방법이 가능합니다.`;questionModel={value,target};}
else{const {red,yellow,redUnit,yellowUnit,redPrice,yellowPrice}=p,redCount=Math.ceil(red/redUnit),yellowCount=Math.ceil(yellow/yellowUnit),redCost=redCount*redPrice,yellowCost=yellowCount*yellowPrice,total=redCost+yellowCost;prompt=`상자를 포장하는 데 빨간 리본 ${(red/100).toFixed(2)}m와 노란 리본 ${(yellow/100).toFixed(2)}m가 필요합니다. 빨간 리본은 ${redUnit}cm 단위로 ${fmt(redPrice)}원씩, 노란 리본은 ${yellowUnit}cm 단위로 ${fmt(yellowPrice)}원씩만 판매합니다. 필요한 리본을 사는 데 드는 돈은 얼마인가요?`;answer=`${fmt(total)}원`;solution=`빨간 리본은 ${red}cm입니다. ${redUnit}cm씩 ${redCount-1}단위는 ${(redCount-1)*redUnit}cm로 부족하므로 ${redCount}단위가 필요합니다. ${redCount} × ${fmt(redPrice)} = ${fmt(redCost)}원입니다. 노란 리본은 ${yellow}cm입니다. ${yellowUnit}cm씩 ${yellowCount-1}단위는 ${(yellowCount-1)*yellowUnit}cm로 부족하므로 ${yellowCount}단위가 필요합니다. ${yellowCount} × ${fmt(yellowPrice)} = ${fmt(yellowCost)}원입니다. 합계는 ${fmt(redCost)} + ${fmt(yellowCost)} = <strong>${fmt(total)}원</strong>입니다.`;questionModel={...p,redCount,yellowCount,total};}
return Object.freeze({prompt:`<div data-source-item-id="${id}" data-pool-index="${index}"><p>${prompt}</p></div>`,solution:`<div data-source-answer="${id}"><p>${solution}</p></div>`,answer,questionModel,sourceItemId:id,generator:keys[i],variant:index,variantIndex:index,poolIndex:index,verifiedPoolIndex:index,verifiedVariantId:`${id}:synthetic:${index}`,difficultyOffset,difficultyLevel:difficultyOffset+2,difficultyRank:difficultyOffset+2,sourceStructurePreserved:true,variantProvenance:"synthetic-source-structure",generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,answerVisualRequired:false,answerVisualStatus:"not-required",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-enumeration"});}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52P8E12Installed)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api);const which=t=>t?ids.findIndex((id,i)=>t.id===id||t.sourceItemId===id||t.generatorKey===keys[i]):-1;api.generatorKey=t=>{const i=which(t);return i<0?pk(t):t.id===ids[i]&&t.sourceItemId===ids[i]&&t.generatorKey===keys[i]&&t.reviewLocked===false&&t.sourceVerified===true?keys[i]:"";};api.generate=(t,rank,difficulty,seed,variant=0)=>{const i=which(t);return i<0?pg(t,rank,difficulty,seed,variant):api.generatorKey(t)?makeQuestion(i,variant,difficulty??0):null;};if(Array.isArray(api.names))for(const k of keys)if(!api.names.includes(k))api.names.push(k);Object.defineProperty(api,"__source52P8E12Installed",{value:true});return true;}
return Object.freeze({ids,keys,pools,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE_52_ROUNDING_LIFE=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const id='5-2-u1-e3-exploration-life-synthetic',key='source52RoundingLifeSynthetic';
const pools=Object.freeze([{people:23510,roundedPeople:24000,money:684,roundedMoney:680,lengthHundredths:1426,roundedLengthTenths:143},{people:46350,roundedPeople:47000,money:737,roundedMoney:730,lengthHundredths:934,roundedLengthTenths:93},{people:51820,roundedPeople:52000,money:462,roundedMoney:460,lengthHundredths:678,roundedLengthTenths:68}].map(Object.freeze));
const fmt=n=>n.toLocaleString('ko-KR');
function makeQuestion(variant=0,difficultyOffset=0){if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(difficultyOffset))return null;const index=variant%3,p=pools[index],length=(p.lengthHundredths/100).toFixed(2),rounded=(p.roundedLengthTenths/10).toFixed(1);
const prompt=`<div data-source-item-id="${id}" data-pool-index="${index}"><p>다음 어림이 쓰일 수 있는 생활 상황을 각각 한 가지씩 만들고, 왜 그 방법을 쓰는지 설명하세요. 올바른 상황은 여러 가지일 수 있습니다.</p><p>(1) ${fmt(p.people)}을 올림하여 천의 자리까지 나타내면 ${fmt(p.roundedPeople)}입니다.</p><div aria-hidden="true" style="height:2.4em;border-bottom:1px solid #999;margin-bottom:1em"></div><p>(2) ${fmt(p.money)}를 버림하여 십의 자리까지 나타내면 ${fmt(p.roundedMoney)}입니다.</p><div aria-hidden="true" style="height:2.4em;border-bottom:1px solid #999;margin-bottom:1em"></div><p>(3) ${length}를 반올림하여 소수 첫째 자리까지 나타내면 ${rounded}입니다.</p><div aria-hidden="true" style="height:2.4em;border-bottom:1px solid #999;margin-bottom:1em"></div></div>`;
const solution=`<div data-source-answer="${id}"><p>아래는 가능한 답의 예입니다. 어림의 목적과 방법이 맞으면 다른 상황도 가능합니다.</p><p>(1) 행사 참가자 ${fmt(p.people)}명에게 생수를 한 개씩 주려고 합니다. 생수를 1,000개 묶음으로만 살 수 있다면 부족하지 않게 ${fmt(p.roundedPeople)}개를 준비합니다. 필요한 수보다 적게 준비하지 않도록 올림합니다.</p><p>(2) ${fmt(p.money)}원 중에서 10원 단위로만 저금하고 나머지는 따로 두면 ${fmt(p.roundedMoney)}원을 저금합니다. 10원보다 작은 금액을 제외하므로 버림합니다.</p><p>(3) 길이가 ${length}cm인 끈의 길이를 소수 첫째 자리까지 나타내면 ${rounded}cm입니다. 소수 둘째 자리 숫자를 보고 반올림합니다.</p></div>`;
return Object.freeze({prompt,solution,answer:`예시: 생수 ${fmt(p.roundedPeople)}개 준비 등 (풀이 참조)`,sourceItemId:id,generator:key,variant:index,variantIndex:index,poolIndex:index,verifiedPoolIndex:index,verifiedVariantId:`${id}:${index}`,difficultyOffset,difficultyLevel:difficultyOffset+2,difficultyRank:difficultyOffset+2,sourceStructurePreserved:true,variantProvenance:'synthetic-open-response',resultContract:'open-response-example',multipleAnswers:true,automaticGrading:false,generationMode:'fixed-verified-pool',verifiedVariantCount:3,verifiedVariantTarget:3,answerVisualRequired:false,answerVisualStatus:'not-required',publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:'independent-rounding-and-example-review',questionModel:Object.freeze({...p})});}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__source52RoundingLifeInstalled)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api),matches=t=>t&&(t.id===id||t.sourceItemId===id||t.generatorKey===key);api.generatorKey=t=>matches(t)?t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.reviewLocked===false&&t.sourceVerified===true?key:'':oldKey(t);api.generate=(t,rank,difficulty,seed,variant=0)=>matches(t)?api.generatorKey(t)?makeQuestion(variant,difficulty??0):null:oldGenerate(t,rank,difficulty,seed,variant);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,'__source52RoundingLifeInstalled',{value:true});return true;}
return Object.freeze({id,key,pools,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE_52_DECIMAL_ROUNDING_PRACTICE=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const id='5-2-u1-e2-example-2-4-synthetic',key='source52DecimalRoundingDigitsSynthetic';
const pools=Object.freeze([{whole:3,target:6,sum:10},{whole:4,target:5,sum:11},{whole:1,target:7,sum:11},{whole:6,target:3,sum:6},{whole:7,target:4,sum:9},{whole:8,target:5,sum:12},{whole:2,target:7,sum:15},{whole:9,target:8,sum:18},{whole:5,target:9,sum:20}].map(Object.freeze));
function candidates(p){const out=[];for(let a=1;a<=9;a++)for(let b=1;b<=9;b++)for(let c=1;c<=9;c++)if(a>b&&b>c&&a+b+c===p.sum&&Math.floor((100*a+10*b+c+50)/100)===p.target)out.push([a,b,c]);return out;}
function makeQuestion(variant=0,difficultyOffset=0){if(!Number.isSafeInteger(variant)||variant<0||variant>=pools.length||![-1,0,1].includes(difficultyOffset))return null;const p=pools[variant],valid=candidates(p);if(valid.length!==1)return null;const [a,b,c]=valid[0];
const prompt=`<div data-source-item-id="${id}" data-pool-index="${variant}"><p>소수 세 자리 수 ${p.whole}.㉠㉡㉢을 반올림하여 소수 첫째 자리까지 나타내면 ${p.whole}.${p.target}입니다. ㉠, ㉡, ㉢은 각각 1부터 9까지의 숫자이고, ㉠＞㉡＞㉢이며 세 숫자의 합은 ${p.sum}입니다. ㉡에 들어갈 숫자를 구하세요.</p></div>`;
const solution=`<div data-source-answer="${id}"><ol><li>반올림 결과가 ${p.whole}.${p.target}이므로 소수 첫째 자리 ㉠은 ${p.target-1} 또는 ${p.target}입니다. 각각 소수 둘째 자리의 반올림 조건도 확인합니다.</li><li>1부터 9까지의 숫자 중 ㉠＞㉡＞㉢이고 합이 ${p.sum}인 배열을 대조하면 반올림 조건까지 만족하는 배열은 (㉠, ㉡, ㉢)=(${a}, ${b}, ${c}) 하나입니다.</li><li>따라서 ㉡은 <strong>${b}</strong>입니다.</li></ol></div>`;
return Object.freeze({prompt,solution,answer:String(b),sourceItemId:id,sourceParentItemId:'5-2-u1-e2-example-4',generator:key,variant,verifiedPoolIndex:variant,verifiedVariantId:`${id}:${variant}`,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,difficultyOffset,difficultyLevel:difficultyOffset+2,generationMode:'fixed-verified-pool',variantProvenance:'synthetic-source-structure',answerVisualRequired:false,answerVisualStatus:'not-required',publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:'independent-enumeration',questionModel:Object.freeze({...p}),answerModel:Object.freeze({a,b,c})});}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__source52DecimalRoundingDigitsInstalled)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api),matches=t=>t&&(t.id===id||t.sourceItemId===id||t.generatorKey===key);api.generatorKey=t=>matches(t)?t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.reviewLocked===false&&t.sourceVerified===true?key:'':oldKey(t);api.generate=(t,rank,difficulty,seed,variant=0)=>matches(t)?api.generatorKey(t)?makeQuestion(variant,difficulty??0):null:oldGenerate(t,rank,difficulty,seed,variant);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,'__source52DecimalRoundingDigitsInstalled',{value:true});return true;}
return Object.freeze({id,key,pools,candidates,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_U1_ROUNDING_ALL_DIGITS=api;api.install(root)})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const id='5-2-u1-e2-example-4-all-digits-practice',key='source52U1RoundingAllDigitsPractice';
function build(){return {prompt:`<div data-source-item-id="${id}" data-pool-index="0"><p>소수 2.㉠㉡㉢을 반올림하여 소수 첫째 자리까지 나타내면 2.5입니다. ㉠, ㉡, ㉢은 각각 0부터 9까지의 숫자이며, ㉠＞㉡＞㉢이고 ㉠＋㉡＋㉢＝8입니다. 소수점 아래 세 자리에 0을 쓸 수도 있을 때, ㉡에 들어갈 수 있는 숫자를 모두 구하세요.</p></div>`,solution:`<div data-source-answer="${id}"><p>2.5로 반올림하려면 ㉠은 4 또는 5입니다. ㉠이 4이면 ㉡은 5 이상이어야 하지만 ㉠＞㉡에 어긋나므로 불가능합니다.</p><p>㉠이 5이면 ㉡은 4 이하이고, 세 숫자의 합이 8이므로 ㉡＋㉢＝3입니다. ㉡＞㉢이고 0도 쓸 수 있으므로 (㉡, ㉢)은 (2, 1), (3, 0)입니다.</p><p>두 표기 2.521과 2.530은 모두 조건을 만족합니다. 따라서 ㉡에 들어갈 수 있는 숫자는 <strong>2, 3</strong>입니다.</p></div>`,answer:'2, 3',automaticGrading:false,resultContract:'ordered-list',sourceItemId:id,sourceParentItemId:'5-2-u1-e2-example-4',generator:key,generationMode:'fixed-verified-pool',verifiedPoolIndex:0,verifiedVariantId:`${id}:v0`,verifiedVariantCount:3,verifiedVariantTarget:3,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:false,variantProvenance:'synthetic-explicit-zero-all-values',sourcePdfPage:4,sourcePrintedPage:6,publisherKeyVerified:false,publisherAnswerVerified:false,answerVisualRequired:false,answerVisualStatus:'not-required'};}
// 2026-12-02: pool 0(build)은 그대로 두고, 같은 조건 구조의 변형 문항 pool 1·2를 더한다. 답은 작업 폴더의 독립 Python 완전 탐색으로 확인했다.
const VARIANTS=Object.freeze([null,Object.freeze({whole:3,target:'3.6',a:6,low:5,sum:10,pairs:[[3,1],[4,0]]}),Object.freeze({whole:8,target:'8.4',a:4,low:3,sum:7,pairs:[[2,1],[3,0]]})]);
function buildVariant(pool){const v=VARIANTS[pool];const base=build();const bs=v.pairs.map(p=>p[0]).join(', ');return {...base,prompt:`<div data-source-item-id="${id}" data-pool-index="${pool}"><p>소수 ${v.whole}.㉠㉡㉢을 반올림하여 소수 첫째 자리까지 나타내면 ${v.target}입니다. ㉠, ㉡, ㉢은 각각 0부터 9까지의 숫자이며, ㉠＞㉡＞㉢이고 ㉠＋㉡＋㉢＝${v.sum}입니다. 소수점 아래 세 자리에 0을 쓸 수도 있을 때, ㉡에 들어갈 수 있는 숫자를 모두 구하세요.</p></div>`,solution:`<div data-source-answer="${id}"><p>${v.target}로 반올림하려면 ㉠은 ${v.low} 또는 ${v.a}입니다. ㉠이 ${v.low}이면 ㉡은 5 이상이어야 하지만 ㉠＞㉡에 어긋나므로 불가능합니다.</p><p>㉠이 ${v.a}이면 ㉡은 4 이하이고, 세 숫자의 합이 ${v.sum}이므로 ㉡＋㉢＝${v.sum-v.a}입니다. ㉡＞㉢이고 0도 쓸 수 있으므로 (㉡, ㉢)은 ${v.pairs.map(p=>`(${p[0]}, ${p[1]})`).join(', ')}입니다.</p><p>두 표기 ${v.pairs.map(p=>`${v.whole}.${v.a}${p[0]}${p[1]}`).join('과 ')}은 모두 조건을 만족합니다. 따라서 ㉡에 들어갈 수 있는 숫자는 <strong>${bs}</strong>입니다.</p></div>`,answer:bs,verifiedPoolIndex:pool,verifiedVariantId:`${id}:v${pool}`};}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__u1RoundingAllDigitsInstalled)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api),matches=t=>t&&(t.id===id||t.sourceItemId===id||t.generatorKey===key);api.generatorKey=t=>matches(t)?t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.reviewLocked===false&&t.sourceVerified===true?key:'':oldKey(t);api.generate=(t,rank,difficulty,seed,variant=0)=>matches(t)?api.generatorKey(t)?(Number(variant)===0?build():Number(variant)===1||Number(variant)===2?buildVariant(Number(variant)):null):null:oldGenerate(t,rank,difficulty,seed,variant);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,'__u1RoundingAllDigitsInstalled',{value:true});return true;}
return Object.freeze({id,key,build,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE_52_POSITIVE_ORDER=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const id='5-2-u2-e1-mission-4-synthetic',key='source52PositiveFractionOrderSynthetic';
const pools=Object.freeze([[[7,2,8],[9,2,5],[8,3,6]],[[13,4,4],[11,3,6],[15,4,8]],[[10,3,6],[13,4,8],[9,2,4]]].map(p=>Object.freeze(p.map(Object.freeze))));
const names=['㉠','㉡','㉢'];const gcd=(a,b)=>b?gcd(b,a%b):a;const fmt=(n,d)=>{let g=gcd(n,d);return d/g===1?String(n/g):`${n/g}/${d/g}`};
function makeQuestion(variant=0,difficultyOffset=0){if(!Number.isSafeInteger(variant)||variant<0||variant>=pools.length||![-1,0,1].includes(difficultyOffset))return null;const pool=pools[variant],coeff=pool.map(([n,d,m])=>[n*m,d]);const order=[0,1,2].sort((a,b)=>coeff[b][0]*coeff[a][1]-coeff[a][0]*coeff[b][1]);if(order.some((x,i)=>i&&coeff[x][0]*coeff[order[i-1]][1]===coeff[order[i-1]][0]*coeff[x][1]))return null;
const expressions=pool.map(([n,d,m],i)=>`<span style="white-space:nowrap">${names[i]} × (${Math.floor(n/d)} ${n%d}/${d}) × ${m}</span>`);const answer=order.map(i=>names[i]).join(', ');const coefficients=coeff.map(([n,d],i)=>`${names[i]}의 계수는 ${fmt(n,d)}`).join(', ');
const prompt=`<div data-source-item-id="${id}" data-pool-index="${variant}"><p>㉠, ㉡, ㉢은 모두 양수입니다. 다음 식이 성립할 때 ㉠, ㉡, ㉢을 작은 수부터 차례로 나열하세요.</p><p>${expressions.join(' = ')}</p></div>`;
const solution=`<div data-source-answer="${id}"><ol><li>곱셈을 계산하면 ${coefficients}입니다.</li><li>세 양수에 각각 다른 양의 계수를 곱한 결과가 같으므로 계수가 클수록 원래 수는 작습니다.</li><li>계수를 큰 순서로 비교하면 원래 수의 순서는 <strong>${answer}</strong>입니다.</li></ol></div>`;
return Object.freeze({prompt,solution,answer,sourceItemId:id,generator:key,variant,verifiedPoolIndex:variant,verifiedVariantId:`${id}:${variant}`,verifiedVariantCount:3,verifiedVariantTarget:3,difficultyOffset,difficultyLevel:difficultyOffset+2,generationMode:'fixed-verified-pool',variantProvenance:'synthetic-explicit-positive',answerVisualRequired:false,answerVisualStatus:'not-required',publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'independent-rational-comparison',questionModel:Object.freeze({coeff}),answerModel:Object.freeze({order})});}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__source52PositiveOrderInstalled)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api),matches=t=>t&&(t.id===id||t.sourceItemId===id||t.generatorKey===key);api.generatorKey=t=>matches(t)?t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.reviewLocked===false&&t.sourceVerified===true?key:'':oldKey(t);api.generate=(t,rank,difficulty,seed,variant=0)=>matches(t)?api.generatorKey(t)?makeQuestion(variant,difficulty??0):null:oldGenerate(t,rank,difficulty,seed,variant);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,'__source52PositiveOrderInstalled',{value:true});return true;}
return Object.freeze({id,key,pools,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_U2_P15_MISSION4_ORIGINAL=api;api.install(root)})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const id='5-2-u2-e1-mission-4-original',key='source52U2P15Mission4Original';
const frac=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
/*VARIANTS-BEGIN*/const VARIANTS=Object.freeze([{prompt:`<p>다음 식이 성립할 때 ㉠, ㉡, ㉢을 작은 수부터 차례로 나열하여라.</p><p style="text-align:center">㉠×2<span class="math-fraction" role="img" aria-label="8분의 3"><span>3</span><span>8</span></span>×16 = ㉡×5<span class="math-fraction" role="img" aria-label="5분의 2"><span>2</span><span>5</span></span>×10 = ㉢×4<span class="math-fraction" role="img" aria-label="10분의 4"><span>4</span><span>10</span></span>×8</p><p>※ 조건 보충: ㉠, ㉡, ㉢은 0보다 큰 수입니다.</p>`,solution:`<ol><li>각 수에 곱한 값을 먼저 계산합니다. 2<span class="math-fraction" role="img" aria-label="8분의 3"><span>3</span><span>8</span></span>×16 = <span class="math-fraction" role="img" aria-label="8분의 19"><span>19</span><span>8</span></span>×16 = 38, 5<span class="math-fraction" role="img" aria-label="5분의 2"><span>2</span><span>5</span></span>×10 = <span class="math-fraction" role="img" aria-label="5분의 27"><span>27</span><span>5</span></span>×10 = 54, 4<span class="math-fraction" role="img" aria-label="10분의 4"><span>4</span><span>10</span></span>×8 = <span class="math-fraction" role="img" aria-label="10분의 44"><span>44</span><span>10</span></span>×8 = <span class="math-fraction" role="img" aria-label="5분의 176"><span>176</span><span>5</span></span> = 35<span class="math-fraction" role="img" aria-label="5분의 1"><span>1</span><span>5</span></span>입니다.</li><li>세 곱의 결과가 모두 같으므로 0보다 큰 수에서는 더 큰 수를 곱한 쪽의 수가 더 작습니다.</li><li>곱한 수의 크기는 54 &gt; 38 &gt; 35<span class="math-fraction" role="img" aria-label="5분의 1"><span>1</span><span>5</span></span>이므로 ㉡ &lt; ㉠ &lt; ㉢입니다. 따라서 작은 수부터 <b>㉡, ㉠, ㉢</b>입니다.</li></ol>`,answer:"㉡, ㉠, ㉢"},{prompt:`<p>다음 식이 성립할 때 ㉠, ㉡, ㉢을 작은 수부터 차례로 나열하여라.</p><p style="text-align:center">㉠×1<span class="math-fraction" role="img" aria-label="8분의 5"><span>5</span><span>8</span></span>×8 = ㉡×2<span class="math-fraction" role="img" aria-label="5분의 3"><span>3</span><span>5</span></span>×15 = ㉢×3<span class="math-fraction" role="img" aria-label="10분의 7"><span>7</span><span>10</span></span>×10</p><p>※ 조건 보충: ㉠, ㉡, ㉢은 0보다 큰 수입니다.</p>`,solution:`<ol><li>각 수에 곱한 값을 먼저 계산합니다. 1<span class="math-fraction" role="img" aria-label="8분의 5"><span>5</span><span>8</span></span>×8 = <span class="math-fraction" role="img" aria-label="8분의 13"><span>13</span><span>8</span></span>×8 = 13, 2<span class="math-fraction" role="img" aria-label="5분의 3"><span>3</span><span>5</span></span>×15 = <span class="math-fraction" role="img" aria-label="5분의 13"><span>13</span><span>5</span></span>×15 = 39, 3<span class="math-fraction" role="img" aria-label="10분의 7"><span>7</span><span>10</span></span>×10 = <span class="math-fraction" role="img" aria-label="10분의 37"><span>37</span><span>10</span></span>×10 = 37입니다.</li><li>세 곱의 결과가 모두 같으므로 0보다 큰 수에서는 더 큰 수를 곱한 쪽의 수가 더 작습니다.</li><li>곱한 수의 크기는 39 &gt; 37 &gt; 13이므로 ㉡ &lt; ㉢ &lt; ㉠입니다. 따라서 작은 수부터 <b>㉡, ㉢, ㉠</b>입니다.</li></ol>`,answer:"㉡, ㉢, ㉠"}]);/*VARIANTS-END*/
function makeBase(){return {prompt:`<div style="font-family: &quot;Noto Serif KR&quot;, serif" data-source-item-id="${id}" data-pool-index="0"><p>다음 식이 성립할 때 ㉠, ㉡, ㉢을 작은 수부터 차례로 나열하여라.</p><p style="text-align:center">㉠×3${frac(5,8)}×12 = ㉡×6${frac(4,5)}×6 = ㉢×3${frac(4,10)}×9</p><p>※ 조건 보충: ㉠, ㉡, ㉢은 0보다 큰 수입니다.</p></div>`,solution:`<div style="font-family: &quot;Noto Serif KR&quot;, serif" data-source-answer="${id}"><ol><li>각 수에 곱한 값을 먼저 계산합니다. 3${frac(5,8)}×12 = ${frac(29,8)}×12 = ${frac(87,2)} = 43${frac(1,2)}, 6${frac(4,5)}×6 = ${frac(34,5)}×6 = 40${frac(4,5)}, 3${frac(4,10)}×9 = ${frac(34,10)}×9 = 30${frac(3,5)}입니다.</li><li>세 곱의 결과가 모두 같으므로 0보다 큰 수에서는 더 큰 수를 곱한 쪽의 수가 더 작습니다.</li><li>곱한 수의 크기는 43${frac(1,2)} &gt; 40${frac(4,5)} &gt; 30${frac(3,5)}이므로 ㉠ &lt; ㉡ &lt; ㉢입니다. 따라서 작은 수부터 <b>㉠, ㉡, ㉢</b>입니다.</li></ol></div>`,answer:'㉠, ㉡, ㉢',answerVisual:'',answerVisualRequired:false,answerVisualStatus:'not-required',automaticGrading:false,resultContract:'ordered-tuple',answerAssumption:'㉠, ㉡, ㉢은 0보다 큰 수(같은 곱이 0이 아님)',sourceItemId:id,generator:key,generationMode:'fixed-verified-pool',verifiedPoolIndex:0,verifiedVariantCount:3,verifiedVariantTarget:3,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:11,alternateSourcePdfPage:10,sourcePrintedPage:15,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'source-comparison-exact-fraction-coefficients-and-positive-product-brute-force'};}
function makeQuestion(v=0){if(![0,1,2].includes(v))return null;const b=makeBase(),alt=v?VARIANTS[v-1]:null;if(v&&!alt)return null;const meta={variant:v,variantIndex:v,poolIndex:v,verifiedPoolIndex:v,verifiedVariantId:v?`${id}:variant-${v}`:`${id}:original`};if(!v)return {...b,...meta};return {...b,...meta,prompt:`<div style="font-family: &quot;Noto Serif KR&quot;, serif" data-source-item-id="${id}" data-pool-index="${v}">${alt.prompt}</div>`,solution:`<div style="font-family: &quot;Noto Serif KR&quot;, serif" data-source-answer="${id}">${alt.solution}</div>`,answer:alt.answer,variantProvenance:'synthetic-source-structure'};}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__source52U2P15Mission4OriginalInstalled)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),matches=t=>t&&(t.id===id||t.sourceItemId===id||t.generatorKey===key);api.generatorKey=t=>matches(t)?t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.reviewLocked===false&&t.sourceVerified===true?key:'':pk(t);api.generate=(t,rank,difficulty,seed,variant=0)=>matches(t)?api.generatorKey(t)?([0,1,2].includes(Number(variant))?makeQuestion(Number(variant)):null):null:pg(t,rank,difficulty,seed,variant);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,'__source52U2P15Mission4OriginalInstalled',{value:true});return true;}
return Object.freeze({id,key,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_PAGE8_EXAMPLES34_SYNTHETIC=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){"use strict";
const ids=["5-2-u1-e3-example-3-synthetic","5-2-u1-e3-example-4-synthetic"],keys=["source52Page8Example3Synthetic","source52Page8Example4Synthetic"];
const pools=[Object.freeze([{total:4275,boxSize:20,bundleSize:5,boxPrice:28000,bundlePrice:7500},{total:3685,boxSize:20,bundleSize:5,boxPrice:26000,bundlePrice:7200},{total:5125,boxSize:20,bundleSize:5,boxPrice:31000,bundlePrice:7800},{total:4350,boxSize:20,bundleSize:5,boxPrice:30000,bundlePrice:8000}].map(Object.freeze)),Object.freeze([{distance:6375,baseDistance:1000,step:100,basePrice:3200,stepPrice:180},{distance:7300,baseDistance:1000,step:100,basePrice:3500,stepPrice:160},{distance:5421,baseDistance:1000,step:100,basePrice:3100,stepPrice:190},{distance:6450,baseDistance:1000,step:100,basePrice:3300,stepPrice:200}].map(Object.freeze))];
const fmt=n=>n.toLocaleString("en-US");
function makeQuestion(i,variant=0,difficultyOffset=0){if(!ids[i]||!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(difficultyOffset))return null;const index=variant%pools[i].length,p=pools[i][index],id=ids[i];let prompt,solution,answer,questionModel;
if(i===0){const {total,boxSize,bundleSize,boxPrice,bundlePrice}=p,boxes=Math.floor(total/boxSize),remaining=total-boxes*boxSize,bundles=remaining/bundleSize,boxRevenue=boxes*boxPrice,bundleRevenue=bundles*bundlePrice,revenue=boxRevenue+bundleRevenue;prompt=`과수원에서 사과 ${fmt(total)}개를 수확했습니다. ${boxSize}개들이 상자를 가능한 한 많이 만들고, 남은 사과는 ${bundleSize}개씩 묶어 모두 팔았습니다. 상자는 한 상자에 ${fmt(boxPrice)}원, 묶음은 한 묶음에 ${fmt(bundlePrice)}원입니다. 사과를 판 돈은 모두 얼마인가요?`;answer=`${fmt(revenue)}원`;solution=`${fmt(total)} ÷ ${boxSize} = ${boxes} 나머지 ${remaining}이므로 상자는 ${boxes}개입니다. 남은 ${remaining}개로 ${bundleSize}개들이 묶음 ${bundles}개를 만듭니다. 상자 판매액은 ${boxes} × ${fmt(boxPrice)} = ${fmt(boxRevenue)}원이고, 묶음 판매액은 ${bundles} × ${fmt(bundlePrice)} = ${fmt(bundleRevenue)}원입니다. 모두 <strong>${fmt(revenue)}원</strong>입니다.`;questionModel={...p,boxes,remaining,bundles,revenue};}
else{const {distance,baseDistance,step,basePrice,stepPrice}=p,extraDistance=distance-baseDistance,steps=Math.ceil(extraDistance/step),extra=steps*stepPrice,total=basePrice+extra;prompt=`택시의 기본거리는 ${fmt(baseDistance)}m이고 기본요금은 ${fmt(basePrice)}원입니다. 기본거리를 넘은 뒤에는 ${step}m마다 ${fmt(stepPrice)}원이 추가됩니다. 남은 거리가 ${step}m보다 짧아도 한 구간으로 계산합니다. ${fmt(distance)}m를 탔을 때 요금은 얼마인가요?`;answer=`${fmt(total)}원`;solution=`기본거리를 넘은 거리는 ${fmt(distance)} − ${fmt(baseDistance)} = ${fmt(extraDistance)}m입니다. ${step}m보다 짧은 부분도 한 구간으로 세면 추가 구간은 ${steps}개입니다. 추가 요금은 ${steps} × ${fmt(stepPrice)} = ${fmt(extra)}원이고, 전체 요금은 ${fmt(basePrice)} + ${fmt(extra)} = <strong>${fmt(total)}원</strong>입니다.`;questionModel={...p,extraDistance,steps,total};}
return Object.freeze({prompt:`<div data-source-item-id="${id}" data-pool-index="${index}"><p>${prompt}</p></div>`,solution:`<div data-source-answer="${id}"><p>${solution}</p></div>`,answer,questionModel,sourceItemId:id,generator:keys[i],variant:index,variantIndex:index,poolIndex:index,verifiedPoolIndex:index,verifiedVariantId:`${id}:${index}`,difficultyOffset,difficultyLevel:difficultyOffset+2,difficultyRank:difficultyOffset+2,sourceStructurePreserved:true,variantProvenance:"synthetic-explicit-conditions",generationMode:"fixed-verified-pool",verifiedVariantCount:pools[i].length,verifiedVariantTarget:pools[i].length,answerVisualRequired:false,answerVisualStatus:"not-required",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-enumeration"});}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52Page8Examples34SyntheticInstalled)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api);const which=t=>t?ids.findIndex((id,i)=>t.id===id||t.sourceItemId===id||t.generatorKey===keys[i]):-1;api.generatorKey=t=>{const i=which(t);return i<0?pk(t):t.id===ids[i]&&t.sourceItemId===ids[i]&&t.generatorKey===keys[i]&&t.reviewLocked===false&&t.sourceVerified===true?keys[i]:"";};api.generate=(t,rank,difficulty,seed,variant=0)=>{const i=which(t);return i<0?pg(t,rank,difficulty,seed,variant):api.generatorKey(t)?makeQuestion(i,variant,difficulty??0):null;};if(Array.isArray(api.names))for(const k of keys)if(!api.names.includes(k))api.names.push(k);Object.defineProperty(api,"__source52Page8Examples34SyntheticInstalled",{value:true});return true;}
return Object.freeze({ids,keys,pools,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE14=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){"use strict";
const ids=["5-2-u2-e1-example-1-synthetic","5-2-u2-e1-example-2-synthetic"],keys=["source52U2Page14Example1Synthetic","source52U2Page14Example2Synthetic"];
const content=[
{prompt:`어느 학교 5학년 학생은 모두 420명이고, 그중 3/7은 여학생입니다. 여학생의 2/3과 남학생의 3/5이 피아노를 칠 수 있습니다. 피아노를 칠 수 있는 학생은 모두 몇 명인가요?`,solution:`여학생은 420 × 3/7 = 180명이고, 남학생은 420 − 180 = 240명입니다. 피아노를 칠 수 있는 여학생은 180 × 2/3 = 120명, 남학생은 240 × 3/5 = 144명입니다. 따라서 120 + 144 = <strong>264명</strong>입니다.`,answer:"264명"},
{prompt:`두 자동차가 같은 장소에서 동시에 출발하여 같은 방향으로 달립니다. 한 자동차는 한 시간에 70km, 다른 자동차는 한 시간에 93km를 일정하게 갑니다. 2시간 36분 뒤 두 자동차 사이의 거리는 몇 km 몇 m인가요?`,solution:`한 시간 동안 두 자동차 사이의 거리는 93 − 70 = 23km씩 벌어집니다. 36분은 36/60시간이므로 23 × 36/60 = 13.8km입니다. 두 시간 동안 벌어진 23 × 2 = 46km를 더하면 46 + 13.8 = 59.8km입니다. 0.8km는 800m이므로 <strong>59km 800m</strong>입니다.`,answer:"59km 800m"}];
// pool 1·2: 원문 합성 문항(pool 0)과 같은 문장 틀에서 수만 바꾼 문항. ids 순서와 같다.
const variants=[[{prompt:"어느 학교 5학년 학생은 모두 360명이고, 그중 5/9는 여학생입니다. 여학생의 3/4과 남학생의 5/8가 피아노를 칠 수 있습니다. 피아노를 칠 수 있는 학생은 모두 몇 명인가요?",solution:"여학생은 360 × 5/9 = 200명이고, 남학생은 360 − 200 = 160명입니다. 피아노를 칠 수 있는 여학생은 200 × 3/4 = 150명, 남학생은 160 × 5/8 = 100명입니다. 따라서 150 + 100 = <strong>250명</strong>입니다.",answer:"250명"},{prompt:"어느 학교 5학년 학생은 모두 480명이고, 그중 5/8는 여학생입니다. 여학생의 2/5와 남학생의 5/6가 피아노를 칠 수 있습니다. 피아노를 칠 수 있는 학생은 모두 몇 명인가요?",solution:"여학생은 480 × 5/8 = 300명이고, 남학생은 480 − 300 = 180명입니다. 피아노를 칠 수 있는 여학생은 300 × 2/5 = 120명, 남학생은 180 × 5/6 = 150명입니다. 따라서 120 + 150 = <strong>270명</strong>입니다.",answer:"270명"}],[{prompt:"두 자동차가 같은 장소에서 동시에 출발하여 같은 방향으로 달립니다. 한 자동차는 한 시간에 64km, 다른 자동차는 한 시간에 85km를 일정하게 갑니다. 3시간 45분 뒤 두 자동차 사이의 거리는 몇 km 몇 m인가요?",solution:"한 시간 동안 두 자동차 사이의 거리는 85 − 64 = 21km씩 벌어집니다. 45분은 45/60시간이므로 21 × 45/60 = 15.75km입니다. 세 시간 동안 벌어진 21 × 3 = 63km를 더하면 63 + 15.75 = 78.75km입니다. 0.75km는 750m이므로 <strong>78km 750m</strong>입니다.",answer:"78km 750m"},{prompt:"두 자동차가 같은 장소에서 동시에 출발하여 같은 방향으로 달립니다. 한 자동차는 한 시간에 58km, 다른 자동차는 한 시간에 91km를 일정하게 갑니다. 1시간 24분 뒤 두 자동차 사이의 거리는 몇 km 몇 m인가요?",solution:"한 시간 동안 두 자동차 사이의 거리는 91 − 58 = 33km씩 벌어집니다. 24분은 24/60시간이므로 33 × 24/60 = 13.2km입니다. 한 시간 동안 벌어진 33 × 1 = 33km를 더하면 33 + 13.2 = 46.2km입니다. 0.2km는 200m이므로 <strong>46km 200m</strong>입니다.",answer:"46km 200m"}]];
function makeQuestion(i,v=0){const id=ids[i],q=v===0?content[i]:variants[i][v-1];return Object.freeze({prompt:`<div data-source-item-id="${id}" data-pool-index="${v}"><p>${q.prompt}</p></div>`,solution:`<div data-source-answer="${id}"><p>${q.solution}</p></div>`,answer:q.answer,sourceItemId:id,generator:keys[i],variant:v,variantIndex:v,poolIndex:v,verifiedPoolIndex:v,verifiedVariantId:v===0?`${id}:synthetic`:`${id}:variant-${v}`,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:"synthetic-source-structure",generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,answerVisualRequired:false,answerVisualStatus:"not-required",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-arithmetic"});}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2P14Installed)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api);const which=t=>t?ids.findIndex((id,i)=>t.id===id||t.sourceItemId===id||t.generatorKey===keys[i]):-1;api.generatorKey=t=>{const i=which(t);return i<0?pk(t):t.id===ids[i]&&t.sourceItemId===ids[i]&&t.generatorKey===keys[i]&&t.reviewLocked===false&&t.sourceVerified===true?keys[i]:"";};api.generate=(t,rank,difficulty,seed,variant=0)=>{const i=which(t);return i<0?pg(t,rank,difficulty,seed,variant):api.generatorKey(t)&&[0,1,2].includes(Number(variant))?makeQuestion(i,Number(variant)):null;};if(Array.isArray(api.names))for(const k of keys)if(!api.names.includes(k))api.names.push(k);Object.defineProperty(api,"__source52U2P14Installed",{value:true});return true;}
return Object.freeze({ids,keys,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE14_E34=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){"use strict";
const ids=["5-2-u2-e1-example-3-synthetic","5-2-u2-e1-example-4-synthetic"],keys=["source52U2Page14Example3Synthetic","source52U2Page14Example4Synthetic"];
const frac=(a,b)=>`<span class="math-fraction" role="img" aria-label="${b}분의 ${a}"><span>${a}</span><span>${b}</span></span>`;
const content=[
{prompt:`한 시계는 실제 시간 한 시간마다 1 1/3분씩 빨라지고, 다른 시계는 실제 시간 한 시간마다 2 1/4분씩 느려집니다. 오늘 오후 6시에 두 시계를 정확히 맞추었습니다. 다음 날 오전 8시에 두 시계가 가리키는 시간의 차이는 몇 분 몇 초인가요?`,solution:`오후 6시부터 다음 날 오전 8시까지는 14시간입니다. 한 시간마다 두 시계의 차이는 1 1/3 + 2 1/4 = 43/12분씩 커집니다. 14시간 동안의 차이는 43/12 × 14 = 50 1/6분입니다. 1/6분은 60 ÷ 6 = 10초이므로 <strong>50분 10초</strong>입니다.`,answer:"50분 10초"},
{prompt:`다음 식에서 ${frac("㉠",15)}과 ${frac("㉢",45)}은 기약분수인 진분수이고, ㉡은 13보다 작은 자연수입니다. 식을 만족하는 ㉡을 모두 찾아 더한 값은 얼마인가요?<p class="math-inline-expression">${frac("㉠",15)} ÷ ㉡ = ${frac("㉢",45)}</p>`,solution:`식을 정리하면 3 × ㉠ = ㉡ × ㉢입니다. ${frac("㉢",45)}은 기약분수이므로 ㉢은 3의 배수가 아닙니다. 따라서 ㉡은 3의 배수이고, ㉡ = 3 × □로 놓으면 ㉠ = □ × ㉢입니다.</p><p>${frac("㉠",15)}도 기약분수이므로 ㉠은 3이나 5의 배수가 아니고, 따라서 □도 3이나 5의 배수가 될 수 없습니다. ㉡이 13보다 작으므로 □는 1, 2, 3, 4 중 하나이고, 조건에 맞는 것은 1, 2, 4입니다. 각각 ㉢ = 1과 ㉠ = □를 대입하면 두 분수가 모두 조건을 만족합니다. 따라서 가능한 ㉡은 3, 6, 12이고 그 합은 <strong>21</strong>입니다.`,answer:"21"}];
// pool 1·2: 원문 합성 문항(pool 0)과 같은 문장 틀에서 수만 바꾼 문항. ids 순서와 같다.
const variants=[[{prompt:"한 시계는 실제 시간 한 시간마다 1 1/2분씩 빨라지고, 다른 시계는 실제 시간 한 시간마다 3 1/3분씩 느려집니다. 오늘 오후 7시에 두 시계를 정확히 맞추었습니다. 다음 날 오전 5시에 두 시계가 가리키는 시간의 차이는 몇 분 몇 초인가요?",solution:"오후 7시부터 다음 날 오전 5시까지는 10시간입니다. 한 시간마다 두 시계의 차이는 1 1/2 + 3 1/3 = 29/6분씩 커집니다. 10시간 동안의 차이는 29/6 × 10 = 48 1/3분입니다. 1/3분은 60 ÷ 3 = 20초이므로 <strong>48분 20초</strong>입니다.",answer:"48분 20초"},{prompt:"한 시계는 실제 시간 한 시간마다 2 1/5분씩 빨라지고, 다른 시계는 실제 시간 한 시간마다 1 3/4분씩 느려집니다. 오늘 오후 5시에 두 시계를 정확히 맞추었습니다. 다음 날 오전 9시에 두 시계가 가리키는 시간의 차이는 몇 분 몇 초인가요?",solution:"오후 5시부터 다음 날 오전 9시까지는 16시간입니다. 한 시간마다 두 시계의 차이는 2 1/5 + 1 3/4 = 79/20분씩 커집니다. 16시간 동안의 차이는 79/20 × 16 = 63 1/5분입니다. 1/5분은 60 ÷ 5 = 12초이므로 <strong>63분 12초</strong>입니다.",answer:"63분 12초"}],[{prompt:"다음 식에서 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 ㉠\"><span>㉠</span><span>10</span></span>과 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 ㉢\"><span>㉢</span><span>20</span></span>은 기약분수인 진분수이고, ㉡은 15보다 작은 자연수입니다. 식을 만족하는 ㉡을 모두 찾아 더한 값은 얼마인가요?<p class=\"math-inline-expression\"><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 ㉠\"><span>㉠</span><span>10</span></span> ÷ ㉡ = <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 ㉢\"><span>㉢</span><span>20</span></span></p>",solution:"식을 정리하면 2 × ㉠ = ㉡ × ㉢입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 ㉢\"><span>㉢</span><span>20</span></span>은 기약분수이므로 ㉢은 2의 배수가 아닙니다. 따라서 ㉡은 2의 배수이고, ㉡ = 2 × □로 놓으면 ㉠ = □ × ㉢입니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 ㉠\"><span>㉠</span><span>10</span></span>도 기약분수이므로 ㉠은 2나 5의 배수가 아니고, 따라서 □도 2나 5의 배수가 될 수 없습니다. ㉡이 15보다 작으므로 □는 1, 2, 3, 4, 5, 6, 7 중 하나이고, 조건에 맞는 것은 1, 3, 7입니다. 각각 ㉢ = 1과 ㉠ = □를 대입하면 두 분수가 모두 조건을 만족합니다. 따라서 가능한 ㉡은 2, 6, 14이고 그 합은 <strong>22</strong>입니다.",answer:"22"},{prompt:"다음 식에서 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 ㉠\"><span>㉠</span><span>12</span></span>과 <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 ㉢\"><span>㉢</span><span>36</span></span>은 기약분수인 진분수이고, ㉡은 25보다 작은 자연수입니다. 식을 만족하는 ㉡을 모두 찾아 더한 값은 얼마인가요?<p class=\"math-inline-expression\"><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 ㉠\"><span>㉠</span><span>12</span></span> ÷ ㉡ = <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 ㉢\"><span>㉢</span><span>36</span></span></p>",solution:"식을 정리하면 3 × ㉠ = ㉡ × ㉢입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 ㉢\"><span>㉢</span><span>36</span></span>은 기약분수이므로 ㉢은 3의 배수가 아닙니다. 따라서 ㉡은 3의 배수이고, ㉡ = 3 × □로 놓으면 ㉠ = □ × ㉢입니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 ㉠\"><span>㉠</span><span>12</span></span>도 기약분수이므로 ㉠은 2나 3의 배수가 아니고, 따라서 □도 2나 3의 배수가 될 수 없습니다. ㉡이 25보다 작으므로 □는 1, 2, 3, 4, 5, 6, 7, 8 중 하나이고, 조건에 맞는 것은 1, 5, 7입니다. 각각 ㉢ = 1과 ㉠ = □를 대입하면 두 분수가 모두 조건을 만족합니다. 따라서 가능한 ㉡은 3, 15, 21이고 그 합은 <strong>39</strong>입니다.",answer:"39"}]];
function makeQuestion(i,v=0){const id=ids[i],q=v===0?content[i]:variants[i][v-1];return Object.freeze({prompt:`<div data-source-item-id="${id}" data-pool-index="${v}"><p>${q.prompt}</p></div>`,solution:`<div data-source-answer="${id}"><p>${q.solution}</p></div>`,answer:q.answer,sourceItemId:id,generator:keys[i],variant:v,variantIndex:v,poolIndex:v,verifiedPoolIndex:v,verifiedVariantId:v===0?`${id}:synthetic`:`${id}:variant-${v}`,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:"synthetic-source-structure",generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,answerVisualRequired:false,answerVisualStatus:"not-required",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-arithmetic-and-exhaustive-enumeration"});}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2P14E34Installed)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api);const which=t=>t?ids.findIndex((id,i)=>t.id===id||t.sourceItemId===id||t.generatorKey===keys[i]):-1;api.generatorKey=t=>{const i=which(t);return i<0?pk(t):t.id===ids[i]&&t.sourceItemId===ids[i]&&t.generatorKey===keys[i]&&t.reviewLocked===false&&t.sourceVerified===true?keys[i]:"";};api.generate=(t,rank,difficulty,seed,variant=0)=>{const i=which(t);return i<0?pg(t,rank,difficulty,seed,variant):api.generatorKey(t)&&[0,1,2].includes(Number(variant))?makeQuestion(i,Number(variant)):null;};if(Array.isArray(api.names))for(const k of keys)if(!api.names.includes(k))api.names.push(k);Object.defineProperty(api,"__source52U2P14E34Installed",{value:true});return true;}
return Object.freeze({ids,keys,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_CONCEPT_M12=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){"use strict";
const ids=["5-2-u2-e1-exploration-2-synthetic","5-2-u2-e1-mission-1-synthetic","5-2-u2-e1-mission-2-synthetic"],keys=["source52U2Concept12Synthetic","source52U2Mission1Synthetic","source52U2Mission2Synthetic"];
const content=[
{prompt:`㉠의 1/5이 2/3이고 ㉡의 1/4이 1 1/8입니다. ㉠ + ㉡의 값을 구하세요.`,solution:`㉠의 1/5이 2/3이므로 ㉠은 2/3 × 5 = 10/3입니다. ㉡의 1/4이 1 1/8 = 9/8이므로 ㉡은 9/8 × 4 = 9/2입니다. 두 수의 합은 10/3 + 9/2 = 20/6 + 27/6 = 47/6 = <strong>7 5/6</strong>입니다.`,answer:"7 5/6"},
{prompt:`다음 여섯 식을 계산하여 각각 간단히 나타내세요.<p>(1) 3/4 × 2　　(2) 48 × 5/6</p><p>(3) 1 1/2 × 6　　(4) 28 × 1 3/7</p><p>(5) 7/8 × 12　　(6) 12 × 1 5/6</p>`,solution:`(1) 3/4 × 2 = 6/4 = 1 1/2<br>(2) 48 × 5/6 = 8 × 5 = 40<br>(3) 1 1/2 × 6 = 3/2 × 6 = 9<br>(4) 28 × 1 3/7 = 28 × 10/7 = 40<br>(5) 7/8 × 12 = 84/8 = 10 1/2<br>(6) 12 × 1 5/6 = 12 × 11/6 = 22`,answer:"(1) 1 1/2 (2) 40 (3) 9 (4) 40 (5) 10 1/2 (6) 22"},
{prompt:`어느 학교 학생 360명이 소풍을 갔습니다. 그중 2/5은 남학생이고 나머지는 여학생입니다. 여학생의 3/4이 놀이기구를 탔다면 놀이기구를 타지 않은 여학생은 몇 명인가요?`,solution:`남학생은 360 × 2/5 = 144명이고 여학생은 360 − 144 = 216명입니다. 놀이기구를 타지 않은 여학생은 여학생의 1 − 3/4 = 1/4이므로 216 × 1/4 = <strong>54명</strong>입니다.`,answer:"54명"}];
// pool 1·2: 원문 합성 문항(pool 0)과 같은 문장 틀에서 수만 바꾼 문항. ids 순서와 같다.
const variants=[[{prompt:"㉠의 1/4이 3/5이고 ㉡의 1/3이 1 1/6입니다. ㉠ + ㉡의 값을 구하세요.",solution:"㉠의 1/4이 3/5이므로 ㉠은 3/5 × 4 = 12/5입니다. ㉡의 1/3이 1 1/6 = 7/6이므로 ㉡은 7/6 × 3 = 7/2입니다. 두 수의 합은 12/5 + 7/2 = 59/10 = <strong>5 9/10</strong>입니다.",answer:"5 9/10"},{prompt:"㉠의 1/3이 4/5이고 ㉡의 1/6이 1 1/4입니다. ㉠ + ㉡의 값을 구하세요.",solution:"㉠의 1/3이 4/5이므로 ㉠은 4/5 × 3 = 12/5입니다. ㉡의 1/6이 1 1/4 = 5/4이므로 ㉡은 5/4 × 6 = 15/2입니다. 두 수의 합은 12/5 + 15/2 = 99/10 = <strong>9 9/10</strong>입니다.",answer:"9 9/10"}],[{prompt:"다음 여섯 식을 계산하여 각각 간단히 나타내세요.<p>(1) 5/6 × 4　　(2) 56 × 3/8</p><p>(3) 2 1/4 × 8　　(4) 35 × 1 2/5</p><p>(5) 5/12 × 18　　(6) 18 × 1 5/9</p>",solution:"(1) 5/6 × 4 = 20/6 = 3 1/3<br>(2) 56 × 3/8 = 7 × 3 = 21<br>(3) 2 1/4 × 8 = 9/4 × 8 = 18<br>(4) 35 × 1 2/5 = 35 × 7/5 = 49<br>(5) 5/12 × 18 = 90/12 = 7 1/2<br>(6) 18 × 1 5/9 = 18 × 14/9 = 28",answer:"(1) 3 1/3 (2) 21 (3) 18 (4) 49 (5) 7 1/2 (6) 28"},{prompt:"다음 여섯 식을 계산하여 각각 간단히 나타내세요.<p>(1) 4/5 × 3　　(2) 63 × 4/7</p><p>(3) 1 2/3 × 9　　(4) 32 × 1 3/8</p><p>(5) 9/10 × 15　　(6) 15 × 1 4/5</p>",solution:"(1) 4/5 × 3 = 12/5 = 2 2/5<br>(2) 63 × 4/7 = 9 × 4 = 36<br>(3) 1 2/3 × 9 = 5/3 × 9 = 15<br>(4) 32 × 1 3/8 = 32 × 11/8 = 44<br>(5) 9/10 × 15 = 135/10 = 13 1/2<br>(6) 15 × 1 4/5 = 15 × 9/5 = 27",answer:"(1) 2 2/5 (2) 36 (3) 15 (4) 44 (5) 13 1/2 (6) 27"}],[{prompt:"어느 학교 학생 420명이 소풍을 갔습니다. 그중 3/7은 남학생이고 나머지는 여학생입니다. 여학생의 5/6가 놀이기구를 탔다면 놀이기구를 타지 않은 여학생은 몇 명인가요?",solution:"남학생은 420 × 3/7 = 180명이고 여학생은 420 − 180 = 240명입니다. 놀이기구를 타지 않은 여학생은 여학생의 1 − 5/6 = 1/6이므로 240 × 1/6 = <strong>40명</strong>입니다.",answer:"40명"},{prompt:"어느 학교 학생 480명이 소풍을 갔습니다. 그중 3/8은 남학생이고 나머지는 여학생입니다. 여학생의 7/10이 놀이기구를 탔다면 놀이기구를 타지 않은 여학생은 몇 명인가요?",solution:"남학생은 480 × 3/8 = 180명이고 여학생은 480 − 180 = 300명입니다. 놀이기구를 타지 않은 여학생은 여학생의 1 − 7/10 = 3/10이므로 300 × 3/10 = <strong>90명</strong>입니다.",answer:"90명"}]];
function makeQuestion(i,v=0){const id=ids[i],q=v===0?content[i]:variants[i][v-1];return Object.freeze({prompt:`<div data-source-item-id="${id}" data-pool-index="${v}"><p>${q.prompt}</p></div>`,solution:`<div data-source-answer="${id}"><p>${q.solution}</p></div>`,answer:q.answer,sourceItemId:id,generator:keys[i],variant:v,variantIndex:v,poolIndex:v,verifiedPoolIndex:v,verifiedVariantId:v===0?`${id}:synthetic`:`${id}:variant-${v}`,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:"synthetic-source-structure",generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,answerVisualRequired:false,answerVisualStatus:"not-required",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-arithmetic"});}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2ConceptM12Installed)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api);const which=t=>t?ids.findIndex((id,i)=>t.id===id||t.sourceItemId===id||t.generatorKey===keys[i]):-1;api.generatorKey=t=>{const i=which(t);return i<0?pk(t):t.id===ids[i]&&t.sourceItemId===ids[i]&&t.generatorKey===keys[i]&&t.reviewLocked===false&&t.sourceVerified===true?keys[i]:"";};api.generate=(t,rank,difficulty,seed,variant=0)=>{const i=which(t);return i<0?pg(t,rank,difficulty,seed,variant):api.generatorKey(t)&&[0,1,2].includes(Number(variant))?makeQuestion(i,Number(variant)):null;};if(Array.isArray(api.names))for(const k of keys)if(!api.names.includes(k))api.names.push(k);Object.defineProperty(api,"__source52U2ConceptM12Installed",{value:true});return true;}
return Object.freeze({ids,keys,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_U2_EXPLORATION1_EXPLANATION = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const id = "5-2-u2-e1-exploration-1-explanation-synthetic";
  const key = "source52U2Exploration1Explanation";
  const pools = Object.freeze([
    Object.freeze({ count: 45, numerator: 3, denominator: 5 }),
    Object.freeze({ count: 56, numerator: 3, denominator: 7 }),
    Object.freeze({ count: 72, numerator: 5, denominator: 8 })
  ]);
  const math = text => `<span class="math-inline-expression">${text}</span>`;
  function build(pool, level) {
    const { count, numerator, denominator } = pool;
    const fraction = `${numerator}/${denominator}`, result = count / denominator * numerator;
    const prompt = `<div data-source-item-id="${id}"><p>${math(fraction)}을 ${count}번 더한 값과 ${count}의 ${math(fraction)}은 어떤 관계인가요? 두 값을 구하고 그 관계를 이유와 함께 설명하세요.</p>${level === -1 ? `<p>도움말: 같은 수를 여러 번 더하는 식을 곱셈으로 나타내 보세요.</p>` : ""}</div>`;
    const solution = `<div data-source-answer="${id}"><p>같은 수 ${math(fraction)}을 ${count}번 더한 값은 ${math(`${fraction}×${count}=${result}`)}입니다.</p><p>${count}의 ${math(fraction)}도 ${math(`${count}×${fraction}=${result}`)}입니다.</p><p>곱하는 두 수의 순서를 바꾸어도 곱은 같으므로 두 값은 같습니다. 두 값이 모두 ${result}라는 점과 곱셈의 관계를 설명하면 됩니다.</p></div>`;
    return { prompt, solution, answer: `두 값은 같고 각각 ${result}`, answerModel: { value: result, explanation: "곱하는 순서를 바꾸어도 값이 같다" }, questionModel: { ...pool, response: "calculation-and-explanation" }, answerVisualRequired: false, answerVisualStatus: "not-required" };
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U2ExplanationPracticeInstalled) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const belongs = t => t && (t.id === id || t.sourceItemId === id || t.generatorKey === key);
    const valid = t => t && t.id === id && t.sourceItemId === id && t.generatorKey === key && t.reviewLocked === false && t.sourceVerified === true;
    api.generatorKey = t => belongs(t) ? valid(t) ? key : "" : previousKey(t);
    api.generate = (t, unit, level, seed, variant = 0) => {
      if (!belongs(t)) return previousGenerate(t, unit, level, seed, variant);
      if (!valid(t) || !Number.isSafeInteger(variant) || variant < 0 || ![-1, 0, 1].includes(level ?? 0)) return null;
      const poolIndex = variant % pools.length;
      return Object.freeze({ ...build(pools[poolIndex], level ?? 0), sourceItemId: id, generator: key, variantProvenance: "synthetic-explanation-practice", generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: 3, verifiedVariantTarget: 3, publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-multiplication-and-explanation" });
    };
    if (Array.isArray(api.names) && !api.names.includes(key)) api.names.push(key);
    Object.defineProperty(api, "__source52U2ExplanationPracticeInstalled", { value: true });
    return true;
  }
  return Object.freeze({ id, key, pools, build, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_M356=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){"use strict";
const nums=[3,5,6],ids=nums.map(n=>`5-2-u2-e1-mission-${n}-synthetic`),keys=nums.map(n=>`source52U2Mission${n}Synthetic`);
const frac=(a,b)=>`<span class="math-fraction" role="img" aria-label="${b}분의 ${a}"><span>${a}</span><span>${b}</span></span>`;
const content=[
{prompt:`한 시계는 실제 하루마다 3 1/8분씩 늦어집니다. 오늘 낮 12시에 이 시계를 정확히 맞추었다면, 10일 후 정확한 시계가 낮 12시를 가리킬 때 이 시계는 몇 시 몇 분 몇 초를 가리키나요?`,solution:`하루에 늦어지는 시간은 3 1/8분 = 3분 7.5초입니다. 10일 동안 3 1/8 × 10 = 31 1/4분, 즉 31분 15초 늦어집니다. 낮 12시에서 31분 15초를 빼면 <strong>오전 11시 28분 45초</strong>입니다.`,answer:"오전 11시 28분 45초"},
{prompt:`두 진분수 ${frac("㉠",12)}과 ${frac(5,"㉠")}에 각각 48을 곱했더니 모두 자연수가 되었습니다. ㉠에 알맞은 자연수를 모두 구하세요.`,solution:`두 분수가 진분수이므로 5 &lt; ㉠ &lt; 12입니다. 따라서 후보는 6, 7, 8, 9, 10, 11입니다.</p><p>첫째 분수에 48을 곱한 값은 48 × ㉠ ÷ 12 = 4 × ㉠이므로 후보가 모두 자연수를 만듭니다. 둘째는 48 × 5 ÷ ㉠ = 240 ÷ ㉠이 자연수여야 합니다. 후보 중 240의 약수는 <strong>6, 8, 10</strong>입니다.`,answer:"6, 8, 10"},
{prompt:`다음 식의 □에 들어갈 수 있는 자연수를 모두 더하면 얼마인가요?<p class="math-inline-expression">1 2/3 × 6 &nbsp;&lt;&nbsp; 3/4 × □ &nbsp;&lt;&nbsp; 2 1/2 × 8</p>`,solution:`양쪽을 계산하면 10 &lt; 3/4 × □ &lt; 20입니다. 양수 3/4로 나누면 13 1/3 &lt; □ &lt; 26 2/3입니다. 따라서 가능한 자연수는 14부터 26까지 13개입니다. 합은 (14 + 26) × 13 ÷ 2 = <strong>260</strong>입니다.`,answer:"260"}];
// pool 1·2: 원문 합성 문항(pool 0)과 같은 문장 틀에서 수만 바꾼 문항. ids 순서와 같다.
const variants=[[{prompt:"한 시계는 실제 하루마다 4 3/8분씩 늦어집니다. 오늘 낮 12시에 이 시계를 정확히 맞추었다면, 6일 후 정확한 시계가 낮 12시를 가리킬 때 이 시계는 몇 시 몇 분 몇 초를 가리키나요?",solution:"하루에 늦어지는 시간은 4 3/8분 = 4분 22.5초입니다. 6일 동안 4 3/8 × 6 = 26 1/4분, 즉 26분 15초 늦어집니다. 낮 12시에서 26분 15초를 빼면 <strong>오전 11시 33분 45초</strong>입니다.",answer:"오전 11시 33분 45초"},{prompt:"한 시계는 실제 하루마다 5 1/6분씩 늦어집니다. 오늘 낮 12시에 이 시계를 정확히 맞추었다면, 9일 후 정확한 시계가 낮 12시를 가리킬 때 이 시계는 몇 시 몇 분 몇 초를 가리키나요?",solution:"하루에 늦어지는 시간은 5 1/6분 = 5분 10초입니다. 9일 동안 5 1/6 × 9 = 46 1/2분, 즉 46분 30초 늦어집니다. 낮 12시에서 46분 30초를 빼면 <strong>오전 11시 13분 30초</strong>입니다.",answer:"오전 11시 13분 30초"}],[{prompt:"두 진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 ㉠\"><span>㉠</span><span>14</span></span>과 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 5\"><span>5</span><span>㉠</span></span>에 각각 42를 곱했더니 모두 자연수가 되었습니다. ㉠에 알맞은 자연수를 모두 구하세요.",solution:"두 분수가 진분수이므로 5 &lt; ㉠ &lt; 14입니다. 따라서 후보는 6, 7, 8, 9, 10, 11, 12, 13입니다.</p><p>첫째 분수에 42를 곱한 값은 42 × ㉠ ÷ 14 = 3 × ㉠이므로 후보가 모두 자연수를 만듭니다. 둘째는 42 × 5 ÷ ㉠ = 210 ÷ ㉠이 자연수여야 합니다. 후보 중 210의 약수는 <strong>6, 7, 10</strong>입니다.",answer:"6, 7, 10"},{prompt:"두 진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"18분의 ㉠\"><span>㉠</span><span>18</span></span>과 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 7\"><span>7</span><span>㉠</span></span>에 각각 36을 곱했더니 모두 자연수가 되었습니다. ㉠에 알맞은 자연수를 모두 구하세요.",solution:"두 분수가 진분수이므로 7 &lt; ㉠ &lt; 18입니다. 따라서 후보는 8, 9, 10, 11, 12, 13, 14, 15, 16, 17입니다.</p><p>첫째 분수에 36을 곱한 값은 36 × ㉠ ÷ 18 = 2 × ㉠이므로 후보가 모두 자연수를 만듭니다. 둘째는 36 × 7 ÷ ㉠ = 252 ÷ ㉠이 자연수여야 합니다. 후보 중 252의 약수는 <strong>9, 12, 14</strong>입니다.",answer:"9, 12, 14"}],[{prompt:"다음 식의 □에 들어갈 수 있는 자연수를 모두 더하면 얼마인가요?<p class=\"math-inline-expression\">2 1/4 × 8 &nbsp;&lt;&nbsp; 5/6 × □ &nbsp;&lt;&nbsp; 3 1/2 × 8</p>",solution:"양쪽을 계산하면 18 &lt; 5/6 × □ &lt; 28입니다. 양수 5/6로 나누면 21 3/5 &lt; □ &lt; 33 3/5입니다. 따라서 가능한 자연수는 22부터 33까지 12개입니다. 합은 (22 + 33) × 12 ÷ 2 = <strong>330</strong>입니다.",answer:"330"},{prompt:"다음 식의 □에 들어갈 수 있는 자연수를 모두 더하면 얼마인가요?<p class=\"math-inline-expression\">1 3/4 × 6 &nbsp;&lt;&nbsp; 2/3 × □ &nbsp;&lt;&nbsp; 3 1/4 × 6</p>",solution:"양쪽을 계산하면 10 1/2 &lt; 2/3 × □ &lt; 19 1/2입니다. 양수 2/3로 나누면 15 3/4 &lt; □ &lt; 29 1/4입니다. 따라서 가능한 자연수는 16부터 29까지 14개입니다. 합은 (16 + 29) × 14 ÷ 2 = <strong>315</strong>입니다.",answer:"315"}]];
function makeQuestion(i,v=0){const id=ids[i],q=v===0?content[i]:variants[i][v-1];return Object.freeze({prompt:`<div data-source-item-id="${id}" data-pool-index="${v}"><p>${q.prompt}</p></div>`,solution:`<div data-source-answer="${id}"><p>${q.solution}</p></div>`,answer:q.answer,sourceItemId:id,generator:keys[i],variant:v,variantIndex:v,poolIndex:v,verifiedPoolIndex:v,verifiedVariantId:v===0?`${id}:synthetic`:`${id}:variant-${v}`,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,variantProvenance:"synthetic-source-structure",generationMode:"fixed-verified-pool",verifiedVariantCount:3,verifiedVariantTarget:3,answerVisualRequired:false,answerVisualStatus:"not-required",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-arithmetic-and-exhaustive-enumeration"});}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2M356Installed)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api);const which=t=>t?ids.findIndex((id,i)=>t.id===id||t.sourceItemId===id||t.generatorKey===keys[i]):-1;api.generatorKey=t=>{const i=which(t);return i<0?pk(t):t.id===ids[i]&&t.sourceItemId===ids[i]&&t.generatorKey===keys[i]&&t.reviewLocked===false&&t.sourceVerified===true?keys[i]:"";};api.generate=(t,rank,difficulty,seed,variant=0)=>{const i=which(t);return i<0?pg(t,rank,difficulty,seed,variant):api.generatorKey(t)&&[0,1,2].includes(Number(variant))?makeQuestion(i,Number(variant)):null;};if(Array.isArray(api.names))for(const k of keys)if(!api.names.includes(k))api.names.push(k);Object.defineProperty(api,"__source52U2M356Installed",{value:true});return true;}
return Object.freeze({nums,ids,keys,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const exported = factory();
  if (typeof module === "object" && module.exports) module.exports = exported;
  root.HSE_SOURCE_52_U2_PAGE16_EXPLORATION21 = exported;
  exported.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u2-e2-exploration-1-synthetic";
  const generatorKey = "source52U2Page16Exploration21";
  const pools = Object.freeze([
    Object.freeze({ capacityNumerator: 3, capacityDenominator: 5, filledNumerator: 2, filledDenominator: 3 }),
    Object.freeze({ capacityNumerator: 7, capacityDenominator: 8, filledNumerator: 4, filledDenominator: 7 }),
    Object.freeze({ capacityNumerator: 7, capacityDenominator: 9, filledNumerator: 3, filledDenominator: 7 })
  ]);
  const tierPools = Object.freeze({
    '-1': Object.freeze([
      {capacityNumerator:1,capacityDenominator:2,filledNumerator:1,filledDenominator:2},
      {capacityNumerator:2,capacityDenominator:3,filledNumerator:1,filledDenominator:2},
      {capacityNumerator:3,capacityDenominator:4,filledNumerator:2,filledDenominator:3}
    ]),
    '0': pools,
    '1': Object.freeze([
      {capacityNumerator:7,capacityDenominator:12,filledNumerator:10,filledDenominator:21},
      {capacityNumerator:11,capacityDenominator:15,filledNumerator:14,filledDenominator:33},
      {capacityNumerator:13,capacityDenominator:18,filledNumerator:21,filledDenominator:26}
    ])
  });
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const math = text => `<span class="math-inline-expression">${esc(text)}</span>`;
  const step = lines => `<span class="source52-u2-solution">${lines.map((line, index) => `<span class="source52-u2-step">${index + 1}. ${line}</span>`).join("")}</span>`;
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  function derive(pool) {
    const { capacityNumerator: a, capacityDenominator: b, filledNumerator: c, filledDenominator: d } = pool;
    if (![a, b, c, d].every(Number.isSafeInteger) || a <= 0 || a >= b || c <= 0 || c >= d) throw new Error("용량과 채워진 비율은 양의 진분수여야 합니다.");
    const numerator = a * c, denominator = b * d, divisor = gcd(numerator, denominator);
    return { ...pool, numerator, denominator, divisor, simplifiedNumerator: numerator / divisor, simplifiedDenominator: denominator / divisor };
  }
  function build(pool, difficultyOffset) {
    const v = derive(pool);
    const capacity = `${v.capacityNumerator}/${v.capacityDenominator} L`, portion = `${v.filledNumerator}/${v.filledDenominator}`;
    const prompt = `들이가 ${math(capacity)}인 물통에 전체 용량의 ${math(portion)}만큼 물이 들어 있습니다. 물통에 들어 있는 물은 몇 L인가요?`;
    const product = `${v.capacityNumerator}/${v.capacityDenominator}×${v.filledNumerator}/${v.filledDenominator}`;
    const lines = [
      `물의 양은 물통 전체 용량의 ${math(portion)}이므로, 전체 용량에 이 분수를 곱합니다.`,
      `${math(`${product} = ${v.numerator}/${v.denominator}`)}입니다.`,
      v.divisor === 1 ? `${math(`${v.numerator}/${v.denominator}`)}은 이미 기약분수입니다.` : `${math(`${v.numerator}/${v.denominator} = ${v.simplifiedNumerator}/${v.simplifiedDenominator}`)}로 약분합니다.`,
      `따라서 물통에 들어 있는 물은 ${math(`${v.simplifiedNumerator}/${v.simplifiedDenominator} L`)}입니다.`
    ];
    if (difficultyOffset === -1) lines.splice(1, 0, "분자끼리 곱하고 분모끼리 곱합니다.");
    if (difficultyOffset === 1) lines.splice(2, 0, `곱을 계산한 뒤 분자와 분모를 ${gcd(v.numerator, v.denominator)}로 나누어 기약분수로 나타냅니다.`);
    return {
      prompt, answer: `${v.simplifiedNumerator}/${v.simplifiedDenominator} L`, solution: `<div data-source-answer="${sourceItemId}">${step(lines)}</div>`,
      questionModel: { kind: "fraction-of-container-capacity", ...pool },
      answerModel: { productNumerator: v.numerator, productDenominator: v.denominator, simplifiedNumerator: v.simplifiedNumerator, simplifiedDenominator: v.simplifiedDenominator }
    };
  }
  function generate(type, variant = 0, difficultyOffset = 0) {
    if (!type || type.sourceItemId !== sourceItemId || type.id !== sourceItemId || type.generatorKey !== generatorKey) return null;
    if (type.reviewLocked !== false || type.sourceVerified !== true) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new Error("고정 변형 번호가 올바르지 않습니다.");
    if (![-1, 0, 1].includes(difficultyOffset)) throw new Error("난이도는 -1, 0, 1이어야 합니다.");
    const poolIndex = variant % pools.length, item = build(tierPools[difficultyOffset][poolIndex], difficultyOffset);
    return Object.freeze({ ...item,
      prompt: `<div class="source52-u2-page16-exploration21" data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}">${item.prompt}</div>`,
      sourceItemId, generator: generatorKey, generationMode: "fixed-verified-pool",
      verifiedPoolIndex: poolIndex, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`, variantProvenance: "synthetic-source-structure",
      resultContract: "single-value-with-units", mathematicalContract: "fraction-of-capacity-multiplication-and-simplification",
      answerVisualRequired: false, answerVisualStatus: "not-required",
      difficultyDesign: ["small-fraction-product", "fraction-product-and-reduction", "larger-fraction-product-and-reduction"][difficultyOffset + 1],
      reasoningSteps: difficultyOffset === -1 ? 5 : 4, sourceStructurePreserved: true,
      sourceEvidenceRef: "canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.16 Concept Exploration 2 (1); physical PDF p.12; original/clean scan + Apple Vision OCR",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-exact-fraction-product"
    });
  }
  function belongs(type) { return Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey)); }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U2Page16Exploration21Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : "") : previousKey(type);
    api.generate = (type, unitIndex, difficultyOffset, seed, variant = 0) => belongs(type) ? generate(type, variant, difficultyOffset ?? 0) : previousGenerate(type, unitIndex, difficultyOffset, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52U2Page16Exploration21Installed", { value: true });
    return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, pools, tierPools, derive, build, generate, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const exported = factory();
  if (typeof module === "object" && module.exports) module.exports = exported;
  root.HSE_SOURCE_52_U2_PAGE16_EXPLORATION22 = exported;
  exported.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u2-e2-exploration-2-synthetic", generatorKey = "source52U2Page16Exploration22";
  const pools = Object.freeze([
    Object.freeze({ first: [[1, 2], [3, 5], [5, 6]], second: [[1, 1, 2], [2, 3], [3, 4]] }),
    Object.freeze({ first: [[3, 4], [2, 5], [5, 9]], second: [[1, 1, 3], [3, 8], [4, 5]] }),
    Object.freeze({ first: [[5, 6], [3, 7], [14, 15]], second: [[1, 1, 4], [8, 15], [9, 10]] })
  ]);
  const tierPools = Object.freeze({
    '-1': Object.freeze([
      {first:[[1,2],[2,3],[3,4]],second:[[1,1,2],[2,3],[1,2]]},
      {first:[[2,3],[3,4],[1,2]],second:[[1,1,2],[2,3],[1,3]]},
      {first:[[3,4],[2,3],[2,3]],second:[[1,1,3],[3,4],[1,2]]}
    ]),
    '0': pools,
    '1': Object.freeze([
      {first:[[7,12],[11,15],[13,14]],second:[[2,3,7],[7,11],[5,8]]},
      {first:[[11,18],[13,20],[15,22]],second:[[1,5,9],[9,14],[7,12]]},
      {first:[[13,20],[7,18],[15,26]],second:[[2,4,9],[9,13],[11,16]]}
    ])
  });
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const math = text => `<span class="math-inline-expression">${esc(text)}</span>`;
  const steps = lines => `<span class="source52-u2-solution">${lines.map((line, index) => `<span class="source52-u2-step">${index + 1}. ${line}</span>`).join("")}</span>`;
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  const fraction = (n, d = 1) => { const g = gcd(Math.abs(n), Math.abs(d)); return { n: n / g, d: d / g }; };
  const times = factors => factors.reduce((result, value) => fraction(result.n * value[0], result.d * value[1]), fraction(1));
  const plus = (a, b) => fraction(a.n * b.d + b.n * a.d, a.d * b.d);
  const renderFactor = factor => factor.length === 3 ? `${factor[0]} ${factor[1]}/${factor[2]}` : `${factor[0]}/${factor[1]}`;
  const renderProduct = factors => factors.map(renderFactor).join("×");
  const mixed = value => { const whole = Math.floor(value.n / value.d), rem = value.n % value.d; return rem ? `${whole ? `${whole} ` : ""}${rem}/${value.d}` : String(whole); };
  function derive(pool) {
    const lists = [pool.first, pool.second];
    for (const factors of lists) for (const f of factors) {
      if (!Array.isArray(f) || !f.every(Number.isSafeInteger) || f.length < 2 || f.length > 3 || f.at(-1) <= 0 || f[0] <= 0 || (f.length === 2 && f[0] >= f[1]) || (f.length === 3 && (f[1] <= 0 || f[1] >= f[2]))) throw new Error("분수와 대분수의 곱을 확인하세요.");
    }
    const first = times(pool.first.map(f => f.length === 3 ? [f[0] * f[2] + f[1], f[2]] : f));
    const second = times(pool.second.map(f => f.length === 3 ? [f[0] * f[2] + f[1], f[2]] : f));
    const sum = plus(first, second);
    return { first, second, sum, firstText: renderProduct(pool.first), secondText: renderProduct(pool.second), answer: mixed(sum) };
  }
  function build(pool, difficultyOffset) {
    const v = derive(pool);
    const prompt = `다음을 계산하세요. ${math(`${v.firstText} + ${v.secondText}`)}`;
    const lines = [
      `첫째 곱을 약분하여 계산하면 ${math(`${v.firstText} = ${v.first.n}/${v.first.d}`)}입니다.`,
      `둘째 곱을 약분하여 계산하면 ${math(`${v.secondText} = ${v.second.n}/${v.second.d}`)}입니다.`,
      `두 결과를 더하면 ${math(`${v.first.n}/${v.first.d} + ${v.second.n}/${v.second.d} = ${v.answer}`)}입니다.`,
      `따라서 답은 ${math(v.answer)}입니다.`
    ];
    if (difficultyOffset === -1) lines.splice(0, 0, "곱셈식마다 분자와 분모에서 약분할 수 있는 수를 찾아 계산합니다.");
    if (difficultyOffset === 1) lines.splice(2, 0, "두 곱의 분모가 다르면 공통분모로 바꾸어 더하고, 마지막에 기약분수로 나타냅니다.");
    return { prompt, answer: v.answer, solution: `<div data-source-answer="${sourceItemId}">${steps(lines)}</div>`, questionModel: { kind: "sum-of-two-fraction-products", ...pool }, answerModel: { first: v.first, second: v.second, sum: v.sum }};
  }
  function generate(type, variant = 0, difficultyOffset = 0) {
    if (!type || type.id !== sourceItemId || type.sourceItemId !== sourceItemId || type.generatorKey !== generatorKey) return null;
    if (type.reviewLocked !== false || type.sourceVerified !== true) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new Error("고정 변형 번호가 올바르지 않습니다.");
    if (![-1, 0, 1].includes(difficultyOffset)) throw new Error("난이도는 -1, 0, 1이어야 합니다.");
    const poolIndex = variant % pools.length, item = build(tierPools[difficultyOffset][poolIndex], difficultyOffset);
    return Object.freeze({ ...item, prompt: `<div class="source52-u2-page16-exploration22" data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}">${item.prompt}</div>`,
      sourceItemId, generator: generatorKey, generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`, variantProvenance: "synthetic-source-structure", resultContract: "single-value", mathematicalContract: "sum-of-two-exact-fraction-products",
      answerVisualRequired: false, answerVisualStatus: "not-required", difficultyDesign: ["small-fraction-products-and-sum", "exact-products-common-denominator-and-addition", "larger-fraction-products-and-sum"][difficultyOffset + 1], reasoningSteps: difficultyOffset === -1 ? 5 : 4,
      sourceStructurePreserved: true, sourceEvidenceRef: "canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.16 Concept Exploration 2 (2); physical PDF p.12; original/clean scan + Apple Vision OCR",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-exact-fraction-products-and-sum" });
  }
  const belongs = type => Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey));
  function install(target) {
    const api = target?.HSE_GENERATORS; if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U2Page16Exploration22Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : "") : previousKey(type);
    api.generate = (type, unitIndex, difficultyOffset, seed, variant = 0) => belongs(type) ? generate(type, variant, difficultyOffset ?? 0) : previousGenerate(type, unitIndex, difficultyOffset, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52U2Page16Exploration22Installed", { value: true }); return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, pools, tierPools, derive, build, generate, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const exported = factory();
  if (typeof module === "object" && module.exports) module.exports = exported;
  root.HSE_SOURCE_52_U2_PAGE16_EXAMPLE21 = exported;
  exported.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u2-e2-example-1-synthetic", generatorKey = "source52U2Page16Example21";
  const pools = Object.freeze([9, 15, 21]);
  const tierPools = Object.freeze({'-1':Object.freeze([6,7,8]),'0':pools,'1':Object.freeze([27,33,39])});
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const math = text => `<span class="math-inline-expression">${esc(text)}</span>`;
  const steps = lines => `<span class="source52-u2-solution">${lines.map((line, index) => `<span class="source52-u2-step">${index + 1}. ${line}</span>`).join("")}</span>`;
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  function derive(end) {
    if (!Number.isSafeInteger(end) || end < 6) throw new Error("연속 곱의 마지막 분모를 확인하세요.");
    let n = 1, d = 1;
    for (let k = 3; k <= end; k++) { n *= k + 2; d *= k; const g = gcd(n, d); n /= g; d /= g; }
    const numerator = (end + 1) * (end + 2), denominator = 3 * 4, divisor = gcd(numerator, denominator);
    if (n !== numerator / divisor || d !== denominator / divisor) throw new Error("연속 곱의 약분 결과가 일치하지 않습니다.");
    const answer = d === 1 ? String(n) : `${n}/${d}`;
    const terms = Array.from({ length: 4 }, (_, index) => `(1+2/${3 + index})`).join("×");
    return { end, numerator, denominator, divisor, reducedNumerator: n, reducedDenominator: d, answer, expression: end === 6 ? terms : `${terms}×…×(1+2/${end})` };
  }
  function build(end, difficultyOffset) {
    const v = derive(end), product = end === 6 ? "5/3×6/4×7/5×8/6" : `5/3×6/4×7/5×8/6×…×${end + 2}/${end}`;
    const prompt = `다음을 계산하세요. ${math(v.expression)}`;
    const lines = [
      `각 항을 ${math(`1+2/n=(n+2)/n`)}으로 바꾸면 연속된 분수의 곱이 됩니다.`,
      `따라서 ${math(product)}입니다.`,
      `분자와 분모에서 ${math(`5부터 ${end}까지`)}의 수가 약분되어 ${math(`(${end + 1}×${end + 2})/(3×4)`)}만 남습니다.`,
      `계산하면 ${math(`${v.numerator}/${v.denominator}=${v.answer}`)}이므로 답은 ${math(v.answer)}입니다.`
    ];
    if (difficultyOffset === -1) lines.splice(1, 0, "분자에 있는 수와 분모에 있는 같은 수를 차례로 약분합니다.");
    if (difficultyOffset === 1) lines.splice(2, 0, `약분되지 않고 남는 분자는 ${math(`${end + 1}, ${end + 2}`)}, 분모는 ${math(`3, 4`)}입니다.`);
    return { prompt, answer: v.answer, solution: `<div data-source-answer="${sourceItemId}">${steps(lines)}</div>`, questionModel: { kind: "telescoping-consecutive-fraction-product", firstDenominator: 3, lastDenominator: end, numeratorOffset: 2 }, answerModel: { numerator: v.numerator, denominator: v.denominator, reducedNumerator: v.reducedNumerator, reducedDenominator: v.reducedDenominator }};
  }
  function generate(type, variant = 0, difficultyOffset = 0) {
    if (!type || type.id !== sourceItemId || type.sourceItemId !== sourceItemId || type.generatorKey !== generatorKey) return null;
    if (type.reviewLocked !== false || type.sourceVerified !== true) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new Error("고정 변형 번호가 올바르지 않습니다.");
    if (![-1, 0, 1].includes(difficultyOffset)) throw new Error("난이도는 -1, 0, 1이어야 합니다.");
    const poolIndex = variant % pools.length, item = build(tierPools[difficultyOffset][poolIndex], difficultyOffset);
    return Object.freeze({ ...item, prompt: `<div class="source52-u2-page16-example21" data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}">${item.prompt}</div>`,
      sourceItemId, generator: generatorKey, generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`, variantProvenance: "synthetic-source-structure", resultContract: "single-value", mathematicalContract: "consecutive-numerator-denominator-cancellation",
      answerVisualRequired: false, answerVisualStatus: "not-required", difficultyDesign: ["shorter-consecutive-product", "telescoping-range-and-exact-product", "longer-consecutive-product"][difficultyOffset + 1], reasoningSteps: difficultyOffset === -1 ? 5 : 4,
      sourceStructurePreserved: true, sourceEvidenceRef: "canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.16 Example 2-1; physical PDF p.12; original/clean scan + Apple Vision OCR",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-telescoping-consecutive-product" });
  }
  const belongs = type => Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey));
  function install(target) {
    const api = target?.HSE_GENERATORS; if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U2Page16Example21Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : "") : previousKey(type);
    api.generate = (type, unitIndex, difficultyOffset, seed, variant = 0) => belongs(type) ? generate(type, variant, difficultyOffset ?? 0) : previousGenerate(type, unitIndex, difficultyOffset, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52U2Page16Example21Installed", { value: true }); return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, pools, tierPools, derive, build, generate, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const exported = factory();
  if (typeof module === "object" && module.exports) module.exports = exported;
  root.HSE_SOURCE_52_U2_PAGE16_EXAMPLE22 = exported;
  exported.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u2-e2-example-2-synthetic", generatorKey = "source52U2Page16Example22";
  const pools = Object.freeze([
    Object.freeze({ width: [3, 3, 4], height: [2, 2, 5], aParts: 2, bParts: 3 }),
    Object.freeze({ width: [4, 1, 2], height: [3, 1, 3], aParts: 3, bParts: 4 }),
    Object.freeze({ width: [5, 1, 4], height: [2, 2, 7], aParts: 5, bParts: 6 })
  ]);
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const math = text => `<span class="math-inline-expression">${esc(text)}</span>`;
  const steps = lines => `<span class="source52-u2-solution">${lines.map((line, index) => `<span class="source52-u2-step">${index + 1}. ${line}</span>`).join("")}</span>`;
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  const fraction = (n, d) => { if (!d) throw new Error("넓이 계산의 분모가 0입니다."); const g = gcd(Math.abs(n), Math.abs(d)); return { n: n / g, d: d / g }; };
  const mixedValue = ([whole, numerator, denominator]) => fraction(whole * denominator + numerator, denominator);
  const mixedText = ([whole, numerator, denominator]) => `${whole}${numerator ? ` ${numerator}/${denominator}` : ""}`;
  const mixed = value => { const whole = Math.floor(value.n / value.d), rem = value.n % value.d; return rem ? `${whole ? `${whole} ` : ""}${rem}/${value.d}` : String(whole); };
  const formatFraction = value => value.d === 1 ? String(value.n) : `${value.n}/${value.d}`;
  function svgMixedLabel(value, unit, x, y, className, rotation = 0) {
    const match = /^(?:(\d+)\s+)?(\d+)\/(\d+)$/.exec(value);
    const transform = `translate(${x} ${y})${rotation ? ` rotate(${rotation})` : ""}`;
    if (!match) return `<text class="${className}" x="${x}" y="${y}" text-anchor="middle">${esc(value)} ${esc(unit)}</text>`;
    const whole = match[1], numerator = match[2], denominator = match[3];
    const fractionWidth = Math.max(21, 14 * Math.max(numerator.length, denominator.length));
    const wholeWidth = whole ? 16 * whole.length + 6 : 0;
    const unitWidth = unit.length * 14 + 6, left = -(wholeWidth + fractionWidth + unitWidth) / 2;
    const middle = left + wholeWidth + fractionWidth / 2;
    return `<g class="${className} source52-p16e22-stacked" transform="${transform}" aria-hidden="true">${whole ? `<text x="${left}" y="8">${esc(whole)}</text>` : ""}<text x="${middle}" y="-9" text-anchor="middle">${esc(numerator)}</text><path d="M${left + wholeWidth} -3 h${fractionWidth}"/><text x="${middle}" y="19" text-anchor="middle">${esc(denominator)}</text><text x="${left + wholeWidth + fractionWidth + 4}" y="8">${esc(unit)}</text></g>`;
  }

  function derive(pool) {
    const { width, height, aParts, bParts } = pool;
    if (![...width, ...height, aParts, bParts].every(Number.isSafeInteger) || width.length !== 3 || height.length !== 3 || width[0] <= 0 || height[0] <= 0 || width[2] <= 0 || height[2] <= 0 || width[1] < 0 || width[1] >= width[2] || height[1] < 0 || height[1] >= height[2] || aParts <= 0 || bParts <= 0) throw new Error("직사각형 치수와 넓이 비를 확인하세요.");
    const w = mixedValue(width), h = mixedValue(height), totalArea = fraction(w.n * h.n, w.d * h.d);
    const aArea = fraction(totalArea.n * aParts, totalArea.d * (aParts + bParts));
    const aspect = h.n / h.d / (w.n / w.d), ratio = aParts / (aParts + bParts), delta = 0.045;
    return { ...pool, w, h, totalArea, aArea, answer: mixed(aArea), widthText: mixedText(width), heightText: mixedText(height), ratio, aspect, partitionBottom: ratio - delta, partitionTop: ratio + delta };
  }
  function diagram(v, { solution = false } = {}) {
    const x = 46, y = 96, width = 420, height = width * v.aspect;
    const bottomX = x + width * v.partitionBottom, topX = x + width * v.partitionTop;
    const answerLabel = solution ? svgMixedLabel(v.answer, "cm²", x + width * v.ratio / 2, y + height * 0.75, "source52-p16e22-answer") : "";
    const aria = `가로 ${v.widthText}cm, 세로 ${v.heightText}cm인 직사각형을 ㉮와 ㉯로 나눈 그림${solution ? `, ㉮의 넓이는 ${v.answer}제곱센티미터` : ""}`;
    return `<svg class="source52-p16e22-diagram" viewBox="0 -14 610 444" role="img" aria-label="${esc(aria)}" xmlns="http://www.w3.org/2000/svg">
      <path class="source52-p16e22-dimension" d="M${x} 76 Q${x + width / 2} 42 ${x + width} 76"/>${svgMixedLabel(v.widthText, "cm", x + width / 2, 32, "source52-p16e22-dimension-label")}
      <path class="source52-p16e22-dimension" d="M${x + width + 14} ${y} Q${x + width + 38} ${y + height / 2} ${x + width + 14} ${y + height}"/>${svgMixedLabel(v.heightText, "cm", x + width + 76, y + height / 2, "source52-p16e22-dimension-label")}
      <rect class="source52-p16e22-rect" x="${x}" y="${y}" width="${width}" height="${height}" rx="0"/>
      <path class="source52-p16e22-divider" d="M${topX} ${y} L${bottomX} ${y + height}"/>
      <text class="source52-p16e22-label" x="${x + width * v.ratio / 2}" y="${y + height / 2 + 10}" text-anchor="middle">㉮</text>
      <text class="source52-p16e22-label" x="${x + width * (1 + v.ratio) / 2}" y="${y + height / 2 + 10}" text-anchor="middle">㉯</text>${answerLabel}</svg>`;
  }
  function build(pool, difficultyOffset) {
    const v = derive(pool), totalAreaText = formatFraction(v.totalArea), productNumerator = v.totalArea.n * v.aParts, productDenominator = v.totalArea.d * (v.aParts + v.bParts), rawArea = formatFraction({ n: productNumerator, d: productDenominator });
    const prompt = `<div class="source52-p16e22-question"><p>그림과 같이 직사각형을 ㉮, ㉯ 두 부분으로 나누었습니다. ㉮의 넓이가 ㉯의 넓이의 ${math(`${v.aParts}/${v.bParts}`)}일 때, ㉮의 넓이를 구하세요.</p><figure>${diagram(v)}</figure></div>`;
    const lines = [
      `직사각형의 전체 넓이는 ${math(`${v.widthText}×${v.heightText}=${totalAreaText} cm²`)}입니다.`,
      `㉮:㉯=${math(`${v.aParts}:${v.bParts}`)}이므로 전체는 ${v.aParts + v.bParts}등분이고, ㉮는 전체의 ${math(`${v.aParts}/${v.aParts + v.bParts}`)}입니다.`,
      `따라서 ㉮의 넓이는 ${math(`${totalAreaText}×${v.aParts}/${v.aParts + v.bParts}=${rawArea}=${v.answer} cm²`)}입니다.`,
      `그러므로 ㉮의 넓이는 ${math(`${v.answer} cm²`)}입니다.`
    ];
    if (difficultyOffset === 1) lines.splice(1, 0, `같은 크기의 조각으로 생각하면 ㉮가 ${v.aParts}조각, ㉯가 ${v.bParts}조각입니다.`);
    const svg = diagram(v, { solution: true });
    return { prompt, answer: `${v.answer} cm²`, solution: `<div data-source-answer="${sourceItemId}">${steps(lines)}</div>`, answerVisual: svg, questionModel: { kind: "rectangle-part-area-from-ratio", ...pool }, answerModel: { width: v.w, height: v.h, totalArea: v.totalArea, aArea: v.aArea, ratio: [v.aParts, v.bParts], wholeParts: v.aParts + v.bParts }};
  }
  function generate(type, variant = 0, difficultyOffset = 0) {
    if (!type || type.id !== sourceItemId || type.sourceItemId !== sourceItemId || type.generatorKey !== generatorKey) return null;
    if (type.reviewLocked !== false || type.sourceVerified !== true) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new Error("고정 변형 번호가 올바르지 않습니다.");
    if (![-1, 0, 1].includes(difficultyOffset)) throw new Error("난이도는 -1, 0, 1이어야 합니다.");
    const poolIndex = variant % pools.length, item = build(pools[poolIndex], difficultyOffset);
    return Object.freeze({ ...item, prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}">${item.prompt}</div>`,
      sourceItemId, generator: generatorKey, generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`, variantProvenance: "synthetic-source-structure", resultContract: "single-value-with-square-centimeter-unit", mathematicalContract: "rectangle-area-times-ratio-part-of-whole",
      answerVisualRequired: true, answerVisualStatus: "verified-reconstruction", difficultyDesign: ["whole-area-and-part-ratio", "whole-area-times-a-over-a-plus-b", "equivalent-parts-model-and-exact-area"][difficultyOffset + 1], reasoningSteps: difficultyOffset === -1 ? 5 : 4,
      sourceStructurePreserved: true, sourceEvidenceRef: "canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.16 Example 2-2; physical PDF p.12; original/clean scan + Apple Vision OCR + visual diagram reconstruction",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-rectangle-area-ratio-and-partition-model" });
  }
  const belongs = type => Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey));
  function install(target) {
    const api = target?.HSE_GENERATORS; if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U2Page16Example22Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : "") : previousKey(type);
    api.generate = (type, unitIndex, difficultyOffset, seed, variant = 0) => belongs(type) ? generate(type, variant, difficultyOffset ?? 0) : previousGenerate(type, unitIndex, difficultyOffset, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52U2Page16Example22Installed", { value: true }); return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, pools, derive, diagram, build, generate, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const exported = factory();
  if (typeof module === "object" && module.exports) module.exports = exported;
  root.HSE_SOURCE_52_U2_PAGE16_EXAMPLE23 = exported;
  exported.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u2-e2-example-3-synthetic", generatorKey = "source52U2Page16Example23";
  const pools = Object.freeze([
    Object.freeze({ height: [5, 1, 2], rebound: [1, 2] }),
    Object.freeze({ height: [4, 4, 5], rebound: [3, 5] }),
    Object.freeze({ height: [6, 1, 3], rebound: [1, 4] })
  ]);
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const math = text => `<span class="math-inline-expression">${esc(text)}</span>`;
  const steps = lines => `<span class="source52-u2-solution">${lines.map((line, index) => `<span class="source52-u2-step">${index + 1}. ${line}</span>`).join("")}</span>`;
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  const fraction = (n, d) => { if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || d <= 0 || n < 0) throw new Error("이동 거리의 분수를 확인하세요."); const g = gcd(n, d); return { n: n / g, d: d / g }; };
  const add = (a, b) => fraction(a.n * b.d + b.n * a.d, a.d * b.d);
  const multiply = (a, b) => fraction(a.n * b.n, a.d * b.d);
  const mixedValue = ([whole, numerator, denominator]) => fraction(whole * denominator + numerator, denominator);
  const mixedText = ([whole, numerator, denominator]) => `${whole}${numerator ? ` ${numerator}/${denominator}` : ""}`;
  const fractionText = value => { const whole = Math.floor(value.n / value.d), remainder = value.n % value.d; return remainder ? `${whole ? `${whole} ` : ""}${remainder}/${value.d}` : String(whole); };

  function derive(pool) {
    const { height, rebound } = pool;
    if (![...height, ...rebound].every(Number.isSafeInteger) || height.length !== 3 || rebound.length !== 2 || height[0] <= 0 || height[1] < 0 || height[1] >= height[2] || height[2] <= 0 || rebound[0] <= 0 || rebound[0] >= rebound[1] || rebound[1] <= 0) throw new Error("시작 높이와 반동 비율을 확인하세요.");
    const initial = mixedValue(height), ratio = fraction(rebound[0], rebound[1]), firstRebound = multiply(initial, ratio), secondRebound = multiply(firstRebound, ratio);
    const total = add(add(add(initial, firstRebound), firstRebound), secondRebound);
    const formulaNumerator = (ratio.d + ratio.n) * (ratio.d + ratio.n), formulaDenominator = ratio.d * ratio.d;
    const formulaTotal = multiply(initial, fraction(formulaNumerator, formulaDenominator));
    if (total.n !== formulaTotal.n || total.d !== formulaTotal.d) throw new Error("이동 거리 항의 합과 계산식 결과가 일치하지 않습니다.");
    return { height, rebound, initial, ratio, firstRebound, secondRebound, total, answer: fractionText(total), heightText: mixedText(height), ratioText: `${rebound[0]}/${rebound[1]}` };
  }

  function build(pool, difficultyOffset) {
    const v = derive(pool), twiceFirst = multiply(v.firstRebound, fraction(2, 1));
    const prompt = `<div class="source52-u2-page16-example23" data-source-item="${sourceItemId}"><p>${math(v.heightText)}m의 높이에서 공을 떨어뜨립니다. 이 공은 떨어진 높이의 ${math(v.ratioText)}만큼 튀어 오릅니다. 두 번째로 튀어 올랐을 때까지 공이 움직인 거리는 모두 몇 m인가요?</p></div>`;
    const lines = [
      `처음 떨어진 거리는 ${math(`${v.heightText}m`)}입니다.`,
      `처음 튀어 오른 높이는 ${math(`${v.heightText}×${v.ratioText}=${fractionText(v.firstRebound)}m`)}이고, 다시 떨어진 거리도 같습니다.`,
      `두 번째 튀어 오른 높이는 ${math(`${fractionText(v.firstRebound)}×${v.ratioText}=${fractionText(v.secondRebound)}m`)}입니다.`,
      `모두 더하면 ${math(`${v.heightText}+${fractionText(v.firstRebound)}+${fractionText(v.firstRebound)}+${fractionText(v.secondRebound)}=${v.answer}m`)}입니다.`
    ];
    if (difficultyOffset === 1) lines.splice(3, 0, `첫 상승과 그 뒤 낙하를 합하면 ${math(`${fractionText(v.firstRebound)}×2=${fractionText(twiceFirst)}m`)}입니다.`);
    if (difficultyOffset === -1) lines.unshift(`두 번째 상승까지의 거리는 처음 낙하, 첫 상승, 첫 반동 뒤 낙하, 두 번째 상승을 더합니다.`);
    return { prompt, answer: `${v.answer}m`, solution: `<div data-source-answer="${sourceItemId}">${steps(lines)}</div>`, questionModel: { kind: "two-rebounds-total-distance", ...pool }, answerModel: { initial: v.initial, reboundRatio: [v.rebound[0], v.rebound[1]], firstRebound: v.firstRebound, secondRebound: v.secondRebound, total: v.total }};
  }

  function generate(type, variant = 0, difficultyOffset = 0) {
    if (!type || type.id !== sourceItemId || type.sourceItemId !== sourceItemId || type.generatorKey !== generatorKey) return null;
    if (type.reviewLocked !== false || type.sourceVerified !== true) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new Error("고정 변형 번호가 올바르지 않습니다.");
    if (![-1, 0, 1].includes(difficultyOffset)) throw new Error("난이도는 -1, 0, 1이어야 합니다.");
    const poolIndex = variant % pools.length, item = build(pools[poolIndex], difficultyOffset);
    return Object.freeze({ ...item, prompt: `<div data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}">${item.prompt}</div>`, sourceItemId, generator: generatorKey,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`, variantProvenance: "synthetic-source-structure", resultContract: "single-value-with-meters", mathematicalContract: "total-distance-through-second-rebound",
      answerVisualRequired: false, answerVisualStatus: "not-required", difficultyDesign: ["four-travel-segments", "exact-rebound-height-and-segment-sum", "explicit-paired-first-rebound-segments"][difficultyOffset + 1], reasoningSteps: difficultyOffset === -1 ? 5 : 4,
      sourceStructurePreserved: true, sourceEvidenceRef: "canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.16 Example 2-3; physical PDF p.12; original/clean scan + Apple Vision OCR; fractions visually cross-checked",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-two-rebound-distance-sum" });
  }
  const belongs = type => Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey));
  function install(target) {
    const api = target?.HSE_GENERATORS; if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U2Page16Example23Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : "") : previousKey(type);
    api.generate = (type, unitIndex, difficultyOffset, seed, variant = 0) => belongs(type) ? generate(type, variant, difficultyOffset ?? 0) : previousGenerate(type, unitIndex, difficultyOffset, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52U2Page16Example23Installed", { value: true }); return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, pools, derive, build, generate, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const exported = factory();
  if (typeof module === "object" && module.exports) module.exports = exported;
  root.HSE_SOURCE_52_U2_PAGE16_EXAMPLE24 = exported;
  exported.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u2-e2-example-4-synthetic", generatorKey = "source52U2Page16Example24", squareCount = 6;
  const pools = Object.freeze([4, 8, 16]);
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const math = text => `<span class="math-inline-expression">${esc(text)}</span>`;
  const steps = lines => `<span class="source52-u2-solution">${lines.map((line, index) => `<span class="source52-u2-step">${index + 1}. ${line}</span>`).join("")}</span>`;
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  const fraction = (n, d) => { if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || n < 0 || d <= 0) throw new Error("정사각형 넓이의 분수를 확인하세요."); const g = gcd(n, d); return { n: n / g, d: d / g }; };
  const add = (a, b) => fraction(a.n * b.d + b.n * a.d, a.d * b.d);
  const multiply = (a, b) => fraction(a.n * b.n, a.d * b.d);
  const divide = (a, divisor) => fraction(a.n, a.d * divisor);
  const fractionText = value => { const whole = Math.floor(value.n / value.d), remainder = value.n % value.d; return remainder ? `${whole ? `${whole} ` : ""}${remainder}/${value.d}` : String(whole); };

  function derive(legCm) {
    if (!Number.isSafeInteger(legCm) || legCm <= 0) throw new Error("직각변의 길이는 양의 자연수여야 합니다.");
    let side = fraction(legCm, 2); const sides = [], areas = [];
    for (let index = 0; index < squareCount; index++) { sides.push(side); areas.push(multiply(side, side)); side = divide(side, 2); }
    const total = areas.reduce(add, fraction(0, 1));
    return { legCm, sides, areas, total, answer: fractionText(total), sideTexts: sides.map(fractionText), areaTexts: areas.map(fractionText) };
  }

  function diagram(v) {
    const left = 42, top = 38, right = 462, bottom = 458, outerSide = right - left;
    const rects = []; let currentTop = bottom, square = outerSide / 2;
    for (let index = 0; index < squareCount; index++) { const x = right - square, y = currentTop - square; rects.push(`<rect class="source52-p16e24-square" x="${x}" y="${y}" width="${square}" height="${square}"/>`); currentTop = y; square /= 2; }
    return `<svg class="source52-p16e24-diagram" viewBox="0 0 540 540" role="img" aria-label="직각변이 각각 ${v.legCm}cm인 직각이등변삼각형 안에 오른쪽 직각 꼭짓점부터 한 변이 절반씩 줄어드는 정사각형 여섯 개를 그린 그림" xmlns="http://www.w3.org/2000/svg">
      <path class="source52-p16e24-triangle" d="M${left} ${bottom} H${right} V${top} Z"/>${rects.join("")}
      <path class="source52-p16e24-dimension" d="M${left} ${bottom + 18} Q${left + outerSide / 2} ${bottom + 50} ${right} ${bottom + 18}"/><text class="source52-p16e24-dimension-label" x="${left + outerSide / 2}" y="${bottom + 58}" text-anchor="middle">${v.legCm} cm</text>
    </svg>`;
  }

  function build(legCm, difficultyOffset) {
    const v = derive(legCm), sideSequence = v.sideTexts.join(", "), areaSequence = v.areaTexts.join(" + "), sum = v.areaTexts.join("+");
    const prompt = `<div class="source52-p16e24-question"><p>그림과 같이 직각을 이루는 한 변이 ${math(`${legCm}cm`)}인 직각이등변삼각형 안에 정사각형을 차례로 그렸습니다. 처음 6개의 정사각형 넓이의 합을 구하세요.</p><figure>${diagram(v)}</figure></div>`;
    const commonDenominator = v.total.d;
    const totalNumerator = v.areas.reduce((sum, area) => sum + area.n * (commonDenominator / area.d), 0);
    const lines = difficultyOffset === -1 ? [
      `첫 번째 정사각형의 한 변은 삼각형 직각변의 절반인 ${math(`${legCm}÷2=${v.sideTexts[0]}cm`)}입니다.`,
      `남은 직각이등변삼각형도 같은 모양이므로 정사각형의 한 변은 차례로 절반이 됩니다: ${math(`${sideSequence}cm`)}.`,
      `각 한 변을 제곱하면 넓이는 ${math(`${areaSequence}cm²`)}입니다.`,
      `모두 더하면 ${math(`${sum}=${v.answer}cm²`)}입니다.`
    ] : difficultyOffset === 0 ? [
      `첫 정사각형의 한 변은 ${math(`${legCm}÷2=${v.sideTexts[0]}cm`)}이고, 다음 정사각형의 한 변은 앞 정사각형 한 변의 절반씩입니다.`,
      `처음 여섯 정사각형의 한 변은 ${math(`${sideSequence}cm`)}입니다.`,
      `따라서 넓이의 합은 ${math(`${areaSequence}=${totalNumerator}/${commonDenominator}cm²`)}입니다.`,
      `대분수로 나타내면 ${math(`${v.total.n}/${v.total.d}=${v.answer}cm²`)}입니다.`
    ] : [
      `첫 정사각형의 넓이는 ${math(`(${legCm}÷2)²=${v.areaTexts[0]}cm²`)}입니다.`,
      `정사각형 한 변이 절반씩 줄면 넓이는 앞 넓이의 1/4씩 줄어듭니다.`,
      `여섯 넓이를 공통분모 ${commonDenominator}로 바꾸어 더하면 ${math(`${areaSequence}=${totalNumerator}/${commonDenominator}cm²`)}입니다.`,
      `따라서 처음 여섯 정사각형의 넓이의 합은 ${math(`${v.answer}cm²`)}입니다.`
    ];
    const svg = diagram(v);
    return { prompt, answer: `${v.answer}cm²`, solution: `<div data-source-answer="${sourceItemId}">${steps(lines)}</div>`, answerVisual: svg, questionModel: { kind: "right-isosceles-inscribed-six-squares", legCm, squareCount }, answerModel: { legCm, sides: v.sides, areas: v.areas, total: v.total }};
  }

  function generate(type, variant = 0, difficultyOffset = 0) {
    if (!type || type.id !== sourceItemId || type.sourceItemId !== sourceItemId || type.generatorKey !== generatorKey) return null;
    if (type.reviewLocked !== false || type.sourceVerified !== true) return null;
    if (!Number.isSafeInteger(variant) || variant < 0) throw new Error("고정 변형 번호가 올바르지 않습니다.");
    if (![-1, 0, 1].includes(difficultyOffset)) throw new Error("난이도는 -1, 0, 1이어야 합니다.");
    const poolIndex = variant % pools.length, item = build(pools[poolIndex], difficultyOffset);
    return Object.freeze({ ...item, prompt: `<div data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}">${item.prompt}</div>`, sourceItemId, generator: generatorKey,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${poolIndex}`, variantProvenance: "synthetic-source-structure", resultContract: "single-value-with-square-centimeters", mathematicalContract: "first-six-similar-inscribed-square-areas",
      answerVisualRequired: true, answerVisualStatus: "verified-reconstruction", difficultyDesign: ["side-sequence-and-area-sum", "exact-six-square-side-and-area-sum", "common-denominator-pattern-sum"][difficultyOffset + 1], reasoningSteps: 4,
      sourceStructurePreserved: true, sourceEvidenceRef: "canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.16 Example 2-4; physical PDF p.12; original/clean scan + Apple Vision OCR; diagram geometry visually reconstructed",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-six-term-square-area-sum" });
  }
  const belongs = type => Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey));
  function install(target) {
    const api = target?.HSE_GENERATORS; if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U2Page16Example24Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    api.generatorKey = type => belongs(type) ? (type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : "") : previousKey(type);
    api.generate = (type, unitIndex, difficultyOffset, seed, variant = 0) => belongs(type) ? generate(type, variant, difficultyOffset ?? 0) : previousGenerate(type, unitIndex, difficultyOffset, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52U2Page16Example24Installed", { value: true }); return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, pools, squareCount, derive, diagram, build, generate, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE17_MISSION1=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){"use strict";
const id='5-2-u2-e2-mission-1-synthetic',key='source52U2Page17Mission1Synthetic';
const pools=Object.freeze([
 {a:[[3,8],[4,9],[3,5]],b:[[3,1,5],[1,1,4],[5,12]],c:[[1,3,4],[2,7],[3,14]],d:[[3,5,8],[1,1,4],[4,7]],e:[[3,14],[7,9],[2,2,3]]},
 {a:[[7,12],[9,14],[7,15]],b:[[2,3,8],[1,1,3],[3,19]],c:[[2,1,6],[3,8],[1,4]],d:[[5,1,3],[2,1,6],[3,5]],e:[[5,18],[6,11],[3,3,5]]},
 {a:[[8,15],[5,16],[6,7]],b:[[4,1,5],[1,2,7],[5,36]],c:[[1,2,5],[5,12],[1,6]],d:[[6,2,5],[3,1,10],[5,11]],e:[[7,20],[4,9],[2,1,2]]}
]);
// The previously approved pool stays at the standard level.
const tierPools=Object.freeze({
 '-1':Object.freeze([
  {a:[[1,2],[2,3],[3,4]],b:[[1,1,2],[1,1,3],[1,2]],c:[[1,1,2],[1,3],[1,6]],d:[[2,1,2],[1,1,2],[2,3]],e:[[1,2],[2,3],[1,1,2]]},
  {a:[[2,3],[3,4],[4,5]],b:[[2,1,2],[1,1,5],[1,3]],c:[[1,1,2],[1,2],[1,4]],d:[[3,1,2],[1,1,2],[1,2]],e:[[2,3],[3,4],[1,1,3]]},
  {a:[[3,4],[4,5],[5,6]],b:[[1,1,2],[1,1,3],[2,3]],c:[[2,1,2],[1,3],[1,6]],d:[[3,1,2],[2,1,2],[3,4]],e:[[3,4],[4,5],[1,1,4]]}
 ]),
 '0':pools,
 '1':Object.freeze([
  {a:[[7,12],[11,15],[13,14]],b:[[3,5,8],[2,3,7],[7,11]],c:[[2,5,6],[5,14],[7,12]],d:[[5,7,12],[2,3,8],[9,11]],e:[[11,18],[7,15],[2,4,7]]},
  {a:[[11,18],[13,20],[15,22]],b:[[4,3,7],[2,5,9],[7,13]],c:[[3,1,8],[7,18],[5,12]],d:[[6,5,6],[3,7,12],[7,10]],e:[[13,21],[9,16],[3,2,5]]},
  {a:[[13,20],[7,18],[15,26]],b:[[3,7,10],[2,4,9],[5,12]],c:[[2,7,9],[5,16],[7,18]],d:[[7,5,12],[3,7,8],[11,15]],e:[[7,18],[13,20],[2,3,7]]}
 ])
});
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)||1,frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw Error('분수 확인');let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>frac(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>frac(a[0]*b[0],a[1]*b[1]);
const value=x=>x.length===3?frac(x[0]*x[2]+x[1],x[2]):frac(...x),f=x=>x.length===3?`${x[0]} ${x[1]}/${x[2]}`:`${x[0]}/${x[1]}`,q=x=>`${x[0]}/${x[1]}`,display=x=>{const w=Math.floor(x[0]/x[1]),r=x[0]%x[1];return r?`${w?`${w} `:''}${r}/${x[1]}`:String(w)};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
function derive(p){const a=p.a.map(value).reduce(mul),b=p.b.map(value).reduce(mul),c=mul(value(p.c[0]),add(value(p.c[1]),value(p.c[2]))),d=mul(sub(value(p.d[0]),value(p.d[1])),value(p.d[2])),e=p.e.map(value).reduce(mul);return [a,b,c,d,e];}
function build(p,level){const results=derive(p),expressions=[p.a.map(f).join(' × '),p.b.map(f).join(' × '),`${f(p.c[0])} × (${f(p.c[1])} + ${f(p.c[2])})`,`(${f(p.d[0])} − ${f(p.d[1])}) × ${f(p.d[2])}`,p.e.map(f).join(' × ')],answers=results.map(display),sum=add(value(p.c[1]),value(p.c[2])),difference=sub(value(p.d[0]),value(p.d[1]));
 const lines=[`분자끼리와 분모끼리 곱하면 ${p.a.reduce((x,y)=>x*y[0],1)}/${p.a.reduce((x,y)=>x*y[1],1)}이고 약분하면 ${answers[0]}입니다.`,`대분수를 가분수로 바꿔 곱하면 ${p.b.map(x=>q(value(x))).join(' × ')} = ${q(results[1])} = ${answers[1]}입니다.`,`괄호 안은 ${f(p.c[1])} + ${f(p.c[2])} = ${q(sum)}이고, 곱은 ${q(value(p.c[0]))} × ${q(sum)} = ${q(results[2])} = ${answers[2]}입니다.`,`괄호 안은 ${q(value(p.d[0]))} − ${q(value(p.d[1]))} = ${q(difference)}이고, 곱은 ${q(difference)} × ${q(value(p.d[2]))} = ${q(results[3])} = ${answers[3]}입니다.`,`대분수를 가분수로 바꾸어 곱하면 ${p.e.map(x=>q(value(x))).join(' × ')} = ${q(results[4])} = ${answers[4]}입니다.`];
 const prompt=`<div data-source-item-id="${id}"><p>다음을 계산하세요.</p>${expressions.map((x,i)=>`<p>(${i+1}) ${math(x)}</p>`).join('')}</div>`;
 const solution=`<div data-source-answer="${id}" class="source52-u2-solution">${lines.map((x,i)=>`<span class="source52-u2-step">(${i+1}) ${math(x)}</span>`).join('')}</div>`;
 return {prompt,solution,answer:answers.map((x,i)=>`(${i+1}) ${x}`).join(', '),answerModel:results.map(([n,d])=>({numerator:n,denominator:d})),questionModel:{kind:'five-fraction-calculations',expressions},answerVisualRequired:false,answerVisualStatus:'not-required'};}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__source52U2Page17Mission1SyntheticInstalled)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),belongs=t=>t&&(t.id===id||t.sourceItemId===id||t.generatorKey===key),valid=t=>t&&t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.reviewLocked===false&&t.sourceVerified===true;api.generatorKey=t=>belongs(t)?valid(t)?key:'':pk(t);api.generate=(t,unit,level,seed,variant=0)=>{if(!belongs(t))return pg(t,unit,level,seed,variant);if(!valid(t)||!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(level??0))return null;const i=variant%pools.length;return Object.freeze({...build(tierPools[level??0][i],level??0),sourceItemId:id,generator:key,variantProvenance:'synthetic-source-structure',generationMode:'fixed-verified-pool',verifiedPoolIndex:i,verifiedVariantCount:3,verifiedVariantTarget:3,publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:'independent-exact-fraction-arithmetic'});};if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,'__source52U2Page17Mission1SyntheticInstalled',{value:true});return true;}
return Object.freeze({id,key,pools,tierPools,derive,build,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const exported = factory();
  if (typeof module === "object" && module.exports) module.exports = exported;
  root.HSE_SOURCE_52_U2_PAGE17_MISSION2 = exported;
  exported.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const id = "5-2-u2-e2-mission-2-synthetic", key = "source52U2Page17Mission2";
  const pools = Object.freeze([
    { homeSchool: [7, 2], schoolCity: [7, 3], cityFire: [7, 4] },
    { homeSchool: [25, 4], schoolCity: [8, 5], cityFire: [5, 2] },
    { homeSchool: [16, 7], schoolCity: [7, 2], cityFire: [4, 3] }
  ]);
  // Standard values remain unchanged; easy products reduce at the first step,
  // while the harder pool uses mixed numbers with larger denominators.
  const tierPools = Object.freeze({
    '-1': Object.freeze([
      {homeSchool:[3,2],schoolCity:[4,3],cityFire:[3,2]},
      {homeSchool:[5,2],schoolCity:[6,5],cityFire:[3,2]},
      {homeSchool:[7,2],schoolCity:[8,7],cityFire:[3,2]}
    ]),
    '0': pools,
    '1': Object.freeze([
      {homeSchool:[11,3],schoolCity:[13,4],cityFire:[17,5]},
      {homeSchool:[13,4],schoolCity:[17,5],cityFire:[19,6]},
      {homeSchool:[15,7],schoolCity:[17,8],cityFire:[19,9]}
    ])
  });
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const frac = (n, d) => { if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || d <= 0) throw new Error("분수 계산을 확인하세요."); const g = gcd(n, d); return { n: n / g, d: d / g }; };
  const mul = (a, b) => frac(a.n * b.n, a.d * b.d);
  const text = x => { const w = Math.floor(x.n / x.d), r = x.n % x.d; return r ? `${w ? `${w} ` : ""}${r}/${x.d}` : String(w); };
  const mixed = ([n, d]) => `${Math.floor(n / d)} ${n % d}/${d}`;
  const escape = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const math = s => `<span class="math-inline-expression">${escape(s)}</span>`;
  function derive(index, difficulty = 0) {
    const p = tierPools[difficulty]?.[index];
    if (!p) throw new Error("검증된 난도와 변형을 선택하세요.");
    const factors = [frac(...p.homeSchool), frac(...p.schoolCity), frac(...p.cityFire)];
    const distances = [factors[0], mul(factors[0], factors[1]), mul(mul(factors[0], factors[1]), factors[2])];
    return { p, factors, distances, answer: text(distances[2]) };
  }
  function build(index, difficulty) {
    const value = derive(index, difficulty), [home, city, fire] = value.distances;
    const prompt = `<div class="source52-p17m2-question"><p>민서의 집에서 도서관까지의 거리는 ${math(`${mixed(value.p.homeSchool)} km`)}입니다. 집에서 미술관까지의 거리는 집에서 도서관까지 거리의 ${math(mixed(value.p.schoolCity))}배이고, 집에서 수영장까지 거리는 집에서 미술관까지 거리의 ${math(mixed(value.p.cityFire))}배입니다. 민서의 집에서 수영장까지의 거리를 구하여라.</p></div>`;
    const lines = difficulty < 0 ? [
      `대분수를 가분수로 바꾸어 집에서 도서관까지 거리를 나타냅니다: ${math(`${value.p.homeSchool[0]}/${value.p.homeSchool[1]} km`)}.`,
      `먼저 미술관까지는 ${math(`${text(home)}×${text(value.factors[1])}=${text(city)} km`)}입니다. 이를 한 번 더 곱하면 ${math(`${text(city)}×${text(value.factors[2])}=${text(fire)} km`)}입니다.`
    ] : difficulty === 0 ? [
      `세 거리를 연속된 배율로 나타냅니다: ${math(`${text(home)}×${text(value.factors[1])}×${text(value.factors[2])} km`)}.`,
      `차례로 계산하면 집에서 미술관까지 ${math(`${text(city)} km`)}, 집에서 수영장까지 ${math(`${text(fire)} km`)}입니다.`
    ] : [
      `대분수를 가분수로 바꿔 미술관까지의 거리를 구하면 ${math(`${value.p.homeSchool[0]}/${value.p.homeSchool[1]}×${value.p.schoolCity[0]}/${value.p.schoolCity[1]}=${city.n}/${city.d} km`)}입니다.`,
      `여기에 다음 배율을 곱하면 ${math(`${city.n}/${city.d}×${value.p.cityFire[0]}/${value.p.cityFire[1]}=${fire.n}/${fire.d}=${text(fire)} km`)}입니다.`
    ];
    return { prompt, answer: `${value.answer}km`, solution: `<span data-source-answer="${id}" class="source52-u2-solution">${lines.map((s, i) => `<span class="source52-u2-step">${i + 1}. ${s}</span>`).join("")}</span>`, answerVisual: "", answerModel: { numerator: fire.n, denominator: fire.d, unit: "km", answer: `${value.answer}km` }, questionModel: { kind: "chained-distance-multipliers", sourceSubitem: id }, sourceValuesExcluded: true };
  }
  function generate(type, unitIndex, difficulty, seed, variant = 0) {
    if (type?.sourceItemId !== id || type?.id !== id || type?.sourceVerified !== true || type?.reviewLocked !== false || type?.generatorKey !== key) return null;
    if (!Number.isSafeInteger(variant) || variant < 0 || ![-1, 0, 1].includes(difficulty)) throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");
    const poolIndex = variant % pools.length, question = build(poolIndex, difficulty);
    return Object.freeze({ ...question, prompt: `<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${difficulty}" data-level="${difficulty + 1}">${question.prompt}</div>`, sourceItemId: id, generator: key, generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length, verifiedVariantId: `${id}:v${poolIndex}`, variantProvenance: "synthetic-source-structure", answerVisualRequired: false, answerVisualStatus: "not-required", difficultyDesign: ["integer-intermediate-distance", "standard-exact-mixed-number-product", "larger-denominator-fraction-product"][difficulty + 1], reasoningSteps: 2, sourceStructurePreserved: true, sourceEvidenceRef: "canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.17 Mission 2; PDF p.13; Apple Vision OCR + direct visual source cross-check", publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-exact-chained-fraction-product" });
  }
  function install(target) {
    const api = target?.HSE_GENERATORS; if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52U2Page17Mission2Installed) return true;
    const prevKey = api.generatorKey.bind(api), prevGenerate = api.generate.bind(api);
    api.generatorKey = type => type?.sourceItemId === id || type?.id === id || type?.generatorKey === key ? (type.id === id && type.sourceItemId === id && type.generatorKey === key && type.sourceVerified === true && type.reviewLocked === false ? key : "") : prevKey(type);
    api.generate = (type, u, d, s, v = 0) => type?.sourceItemId === id || type?.id === id || type?.generatorKey === key ? generate(type, u, d, s, v) : prevGenerate(type, u, d, s, v);
    if (Array.isArray(api.names) && !api.names.includes(key)) api.names.push(key);
    Object.defineProperty(api, "__source52U2Page17Mission2Installed", { value: true }); return true;
  }
  return Object.freeze({ id, key, pools, tierPools, derive, build, generate, install });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE17_MISSION3=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e2-mission-3-synthetic",key="source52U2Page17Mission3",pools=Object.freeze([
    {term:18,multiplier:[7,2],multiplierText:"3 1/2"},
    {term:24,multiplier:[17,3],multiplierText:"5 2/3"},
    {term:32,multiplier:[15,2],multiplierText:"7 1/2"}
  ]);
  // Each tier retains the same sequence and operation; positions require progressively more groups.
  // The existing standard pool remains unchanged for backwards compatibility.
  const tierPools=Object.freeze({
    '-1': Object.freeze([
      {term:8,multiplier:[3,2],multiplierText:"1 1/2"},
      {term:10,multiplier:[5,2],multiplierText:"2 1/2"},
      {term:13,multiplier:[7,2],multiplierText:"3 1/2"}
    ]),
    '0': pools,
    '1': Object.freeze([
      {term:39,multiplier:[11,3],multiplierText:"3 2/3"},
      {term:47,multiplier:[13,2],multiplierText:"6 1/2"},
      {term:55,multiplier:[17,3],multiplierText:"5 2/3"}
    ])
  });
  const gcd=(a,b)=>b?gcd(b,a%b):a,frac=(n,d)=>{const g=gcd(n,d);return{n:n/g,d:d/g}},mul=(a,b)=>frac(a.n*b.n,a.d*b.d),text=x=>{const w=Math.floor(x.n/x.d),r=x.n%x.d;return r?`${w?`${w} `:""}${r}/${x.d}`:String(w)};
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
  function termAt(position){if(!Number.isSafeInteger(position)||position<1)throw new Error("항 번호는 자연수여야 합니다.");let preceding=0,denominator=3;while(preceding+denominator-1<position){preceding+=denominator-1;denominator++}return{preceding,denominator,numerator:position-preceding,count:denominator-1}}
  function derive(index,difficulty=0){const p=tierPools[difficulty]?.[index];if(!p)throw new Error("검증된 난도와 변형을 선택하세요.");const term=termAt(p.term),fraction=frac(term.numerator,term.denominator),factor=frac(...p.multiplier),answer=mul(fraction,factor);return{p,term,fraction,factor,answer:text(answer),answerFraction:answer}}
  function build(index,difficulty){const v=derive(index,difficulty),termText=`${v.term.numerator}/${v.term.denominator}`,prompt=`<div class="source52-p17m3-question"><p>분수를 다음 규칙에 따라 차례로 나열했습니다.</p><p class="math-inline-expression">1/3, 2/3, 1/4, 2/4, 3/4, 1/5, 2/5, …</p><p>${v.p.term}번째 분수에 ${math(v.p.multiplierText)}를 곱하면 얼마인가요?</p></div>`;
    const lines=difficulty<0?[
      `분모가 3부터 ${v.term.denominator-1}까지인 묶음에는 차례로 2, 3, …, ${v.term.denominator-2}개가 있어 모두 ${v.term.preceding}개입니다.`,
      `따라서 ${v.p.term}번째는 분모가 ${v.term.denominator}인 묶음의 ${v.term.numerator}번째, 즉 ${math(termText)}입니다. 곱하면 ${math(`${termText}×${v.p.multiplierText}=${v.answer}`)}입니다.`
    ]:difficulty===0?[
      `분모가 3부터 ${v.term.denominator-1}까지인 항의 수를 더하면 ${math(`${Array.from({length:v.term.denominator-3},(_,i)=>i+2).join("+")}=${v.term.preceding}`)}입니다.`,
      `남은 ${v.p.term-v.term.preceding}번째 항은 분모가 ${v.term.denominator}인 묶음의 ${v.term.numerator}번째이므로 ${math(`${termText}×${v.p.multiplierText}=${v.answer}`)}입니다.`
    ]:[
      `분모가 3부터 ${v.term.denominator-1}까지인 묶음의 항 수 합은 ${v.term.preceding}개이므로 ${v.p.term}번째 항은 ${math(termText)}입니다.`,
      `대분수를 가분수로 바꾸어 곱하면 ${math(`${termText}×${v.p.multiplier[0]}/${v.p.multiplier[1]}=${v.answer}`)}입니다.`
    ];
    return{prompt,answer:v.answer,solution:`<span data-source-answer="${id}" class="source52-u2-solution">${lines.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{numerator:v.answerFraction.n,denominator:v.answerFraction.d,answer:v.answer},questionModel:{kind:"triangular-group-fraction-sequence",term:v.p.term,sourceSubitem:id},sourceValuesExcluded:true};
  }
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["fewer-sequence-groups","standard-sequence-groups","more-sequence-groups"][d+1],reasoningSteps:2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.17 Mission 3; PDF p.13; Apple Vision OCR + direct visual source cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-triangular-sequence-position-and-fraction-product"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page17Mission3Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page17Mission3Installed",{value:true});return true}
  return Object.freeze({id,key,pools,tierPools,termAt,derive,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE17_MISSION4=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e2-mission-4-synthetic",key="source52U2Page17Mission4",pools=Object.freeze([{first:4,count:30},{first:7,count:25},{first:2,count:40}]);
  // Keep the approved standard pool intact. Offset controls how many factors survive cancellation.
  const tierPools=Object.freeze({
    '-1':Object.freeze([{first:4,count:6,offset:1},{first:7,count:7,offset:1},{first:2,count:8,offset:1}]),
    '0':Object.freeze(pools.map(p=>Object.freeze({...p,offset:2}))),
    '1':Object.freeze([{first:4,count:60,offset:3},{first:7,count:65,offset:3},{first:2,count:70,offset:3}])
  });
  const gcd=(a,b)=>b?gcd(b,a%b):a,frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw new Error("분수 계산을 확인하세요.");const g=gcd(n,d);return{n:n/g,d:d/g}},text=x=>`${x.n}/${x.d}`;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${esc(s)}</span>`;
  function derive(index,difficulty=0){
    const p=tierPools[difficulty]?.[index];if(!p)throw new Error("검증된 난도와 변형을 선택하세요.");
    const numeratorFactors=Array.from({length:p.offset},(_,i)=>p.first+3*i);
    const denominatorFactors=Array.from({length:p.offset},(_,i)=>p.first+3*(p.count+i));
    const rawNumerator=numeratorFactors.reduce((x,y)=>x*y,1),rawDenominator=denominatorFactors.reduce((x,y)=>x*y,1);
    const answer=frac(rawNumerator,rawDenominator);
    return{p,numeratorFactors,denominatorFactors,rawNumerator,rawDenominator,answer:text(answer),answerFraction:answer};
  }
  function build(index,difficulty){
    const v=derive(index,difficulty),a=v.p.first,n=v.p.count,k=v.p.offset,terms=[a,a+3,a+6,a+9];
    const prompt=`<div class="source52-p17m4-question"><p>다음 규칙에 따라 분수를 계속 나열합니다.</p><p class="math-inline-expression">${terms.map(x=>`${x}/${x+3*k}`).join(", ")}, …</p><p>첫 번째부터 ${n}번째까지의 분수를 모두 곱하면 얼마인가요?</p></div>`;
    const last=a+3*(n-1),product=`${a}/${a+3*k} × ${a+3}/${a+3+3*k} × … × ${last}/${last+3*k}`;
    const remaining=`(${v.numeratorFactors.join("×")})/(${v.denominatorFactors.join("×")})`;
    const lines=[
      `분자와 분모는 각각 3씩 커지고, 분모는 분자보다 ${3*k} 크므로 분모의 첫 항은 분자의 ${k+1}번째 항과 같습니다.`,
      `${math(product)}에서 같은 인수를 약분하면 처음 분자 ${k}개와 마지막 분모 ${k}개만 남습니다.`,
      `따라서 ${math(`${remaining}=${v.rawNumerator}/${v.rawDenominator}=${v.answer}`)}입니다.`
    ];
    return{prompt,answer:v.answer,solution:`<span data-source-answer="${id}" class="source52-u2-solution">${lines.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{numerator:v.answerFraction.n,denominator:v.answerFraction.d,answer:v.answer},questionModel:{kind:"offset-arithmetic-fraction-product",termCount:n,offset:k,sourceSubitem:id},sourceValuesExcluded:true};
  }
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["one-factor-cancellation","two-factor-cancellation","three-factor-cancellation"][d+1],reasoningSteps:2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.17 Mission 4; PDF p.13; Apple Vision OCR + direct visual source cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-telescoping-fraction-product"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page17Mission4Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page17Mission4Installed",{value:true});return true}
  return Object.freeze({id,key,pools,tierPools,derive,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE_52_U2_PAGE17_MISSION5=api;api.install(root)})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const id="5-2-u2-e2-mission-5-synthetic",key="source52U2Page17Mission5",pools=Object.freeze([
    {height:[16,3],heightText:"5 1/3",ratio:[1,2],ratioText:"1/2"},
    {height:[15,2],heightText:"7 1/2",ratio:[2,3],ratioText:"2/3"},
    {height:[15,4],heightText:"3 3/4",ratio:[1,3],ratioText:"1/3"}
  ]);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),frac=(n,d)=>{if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw new Error("분수 계산을 확인하세요.");const g=gcd(n,d);return{n:n/g,d:d/g}},add=(a,b)=>frac(a.n*b.d+b.n*a.d,a.d*b.d),mul=(a,b)=>frac(a.n*b.n,a.d*b.d),twice=a=>frac(2*a.n,a.d),text=x=>{const w=Math.floor(x.n/x.d),r=x.n%x.d;return r?`${w?`${w} `:""}${r}/${x.d}`:String(w)};
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),math=s=>`<span class="math-inline-expression">${escape(s)}</span>`;
  const riseCounts=Object.freeze({'-1':2,'0':3,'1':4}), ordinals=['첫','두','세','네'];
  function derive(index,difficulty=0){
    const p=pools[index],count=riseCounts[difficulty];if(!p||!count)throw new Error("검증된 난도와 변형을 선택하세요.");
    const height=frac(...p.height),ratio=frac(...p.ratio),rises=[];let current=height;
    for(let i=0;i<count;i++){current=mul(current,ratio);rises.push(current)}
    const answer=rises.reduce((total,rise,i)=>add(total,i===count-1?rise:twice(rise)),height);
    return{p,count,height,ratio,rises,answer:text(answer),answerFraction:answer};
  }
  function build(index,difficulty){
    const v=derive(index,difficulty),H=v.p.heightText,r=v.p.ratioText,last=ordinals[v.count-1];
    const prompt=`<div class="source52-p17m5-question"><p>높이 ${math(`${H}m`)}에서 떨어뜨린 공은 바닥에 닿을 때마다 바로 전 낙하 높이의 ${math(r)}만큼 올라갑니다. 이 공이 ${last} 번째로 올라간 순간까지 이동한 전체 거리는 몇 m인가요?</p></div>`;
    const lines=[`처음 낙하한 거리는 ${math(`${H}m`)}입니다.`];
    v.rises.forEach((rise,i)=>{const previous=i?text(v.rises[i-1]):H;lines.push(`${ordinals[i]} 번째 상승 높이는 ${math(`${previous}×${r}=${text(rise)}m`)}입니다.`)});
    const sum=[H,...v.rises.map((rise,i)=>`${i===v.count-1?'':'2×'}${text(rise)}`)].join('+');
    lines.push(`처음 낙하, 마지막 전까지의 각 상승과 낙하, 마지막 상승을 더하면 ${math(`${sum}=${v.answer}m`)}입니다.`);
    return{prompt,answer:`${v.answer}m`,solution:`<span data-source-answer="${id}" class="source52-u2-solution">${lines.map((s,i)=>`<span class="source52-u2-step">${i+1}. ${s}</span>`).join("")}</span>`,answerVisual:"",answerModel:{numerator:v.answerFraction.n,denominator:v.answerFraction.d,unit:"m",answer:`${v.answer}m`},questionModel:{kind:"rebounding-ball-total-distance-through-rise",riseCount:v.count,sourceSubitem:id},sourceValuesExcluded:true};
  }
  function generate(type,u,d,s,variant=0){if(type?.sourceItemId!==id||type?.id!==id||type?.sourceVerified!==true||type?.reviewLocked!==false||type?.generatorKey!==key)return null;if(!Number.isSafeInteger(variant)||variant<0||![-1,0,1].includes(d))throw new Error("고정 변형 또는 난이도 값이 올바르지 않습니다.");const poolIndex=variant%pools.length,q=build(poolIndex,d);return Object.freeze({...q,prompt:`<div data-source-item-id="${id}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${d}" data-level="${d+1}">${q.prompt}</div>`,sourceItemId:id,generator:key,generationMode:"fixed-verified-pool",verifiedPoolIndex:poolIndex,verifiedVariantCount:3,verifiedVariantTarget:3,verifiedVariantId:`${id}:v${poolIndex}`,variantProvenance:"synthetic-source-structure",answerVisualRequired:false,answerVisualStatus:"not-required",difficultyDesign:["second-rise-distance-accounting","standard-third-rise-distance-model","fourth-rise-distance-accounting"][d+1],reasoningSteps:riseCounts[d]+2,sourceStructurePreserved:true,sourceEvidenceRef:"canonical-source:d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463; printed p.17 Mission 5; PDF p.13; Apple Vision OCR + direct visual source cross-check",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-exact-rebound-distance-sum"})}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52U2Page17Mission5Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api);api.generatorKey=t=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?(t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.sourceVerified===true&&t.reviewLocked===false?key:""):oldKey(t);api.generate=(t,u,d,s,v=0)=>t?.sourceItemId===id||t?.id===id||t?.generatorKey===key?generate(t,u,d,s,v):oldGenerate(t,u,d,s,v);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,"__source52U2Page17Mission5Installed",{value:true});return true}
  return Object.freeze({id,key,pools,riseCounts,derive,build,generate,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
