
try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_U2_P14_ORIGINALS=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const frac=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
const data=Object.freeze([
 {n:1,name:'피아노를 칠 수 있는 학생 수 · 원문',answer:'308명',manual:false,contract:'single-value',prompt:`<p>명진이네 학교 5학년 학생 중 ${frac(7,15)}은 여학생이고, 여학생의 ${frac(4,7)}와 남학생의 ${frac(3,5)}은 피아노를 칠 수 있다고 한다. 5학년 전체 학생 수가 525명이라면 피아노를 칠 수 있는 5학년 학생은 모두 몇 명인가?</p>`,solution:'<p>여학생은 525×7/15=245명이고 남학생은 525−245=280명입니다.</p><p>피아노를 칠 수 있는 여학생은 245×4/7=140명, 남학생은 280×3/5=168명입니다. 모두 <strong>308명</strong>입니다.</p>'},
 {n:2,name:'같은 방향 두 자동차 사이의 거리 · 원문',answer:'82km 800m',manual:true,contract:'single-value',prompt:'<p>한 시간에 각각 86km, 109km의 속력으로 일정하게 달리는 두 자동차가 있다. 두 자동차가 같은 장소에서 동시에 출발하여 일직선의 도로를 같은 방향으로 3시간 36분 동안 달렸을 때, 두 자동차 사이의 거리는 몇 km 몇 m인가?</p>',solution:'<p>한 시간 동안 두 자동차 사이의 거리는 109−86=23km씩 벌어집니다. 3시간 36분은 3과 3/5시간입니다.</p><p>23×3.6=82.8km이므로 거리는 <strong>82km 800m</strong>입니다.</p>'},
 {n:3,name:'빠른 시계와 느린 시계의 시각 차 · 원문',answer:'55분 12초',manual:true,contract:'single-value',prompt:`<p>한 시간에 1${frac(1,4)}분씩 빨리 가는 시계와 한 시간에 2${frac(1,5)}분씩 늦게 가는 시계가 있다. 두 시계를 오늘 오후 3시에 정확히 맞추어 놓았다면, 내일 오전 7시에 두 시계가 가리키는 시각은 몇 분 몇 초 차이가 나겠는가?</p>`,solution:'<p>오늘 오후 3시부터 내일 오전 7시까지는 16시간입니다. 두 시계의 시각 차는 한 시간에 1과 1/4분+2와 1/5분=3과 9/20분씩 늘어납니다.</p><p>16시간 동안 차이는 16×3과 9/20분=55와 1/5분이므로 <strong>55분 12초</strong>입니다.</p>'},
 {n:4,name:'기약분수 조건을 만족하는 자연수의 합 · 원문',answer:'36',manual:false,contract:'single-value',prompt:`<p>다음 식에서 ${frac('㉠',21)}과 ${frac('㉢',63)}은 기약분수인 진분수이고, ㉡은 20보다 작은 자연수이다. 이 식을 만족하는 ㉡을 모두 찾아 더한 값은 얼마인가?</p><p>${frac('㉠',21)} ÷ ㉡ = ${frac('㉢',63)}</p>`,solution:'<p>㉠/21을 ㉡으로 나눈 뒤 기약분수의 분모가 63이 되므로, ㉡은 3의 배수입니다. ㉡=3k라 하면 ㉠=k×㉢입니다.</p><p>㉠/21이 기약분수이므로 k는 21과 서로소여야 합니다. ㉡&lt;20이므로 k는 1부터 6까지 중 1, 2, 4, 5입니다. 각각 ㉠=k, ㉢=1로 조건을 만족합니다.</p><p>따라서 ㉡은 3, 6, 12, 15이고 그 합은 <strong>36</strong>입니다.</p>'}
].map(Object.freeze));
/*VARIANTS-BEGIN*/const VARIANTS=Object.freeze({1:[{prompt:`<p>서진이네 학교 5학년 학생 중 <span class="math-fraction" role="img" aria-label="12분의 5"><span>5</span><span>12</span></span>는 여학생이고, 여학생의 <span class="math-fraction" role="img" aria-label="7분의 3"><span>3</span><span>7</span></span>과 남학생의 <span class="math-fraction" role="img" aria-label="5분의 4"><span>4</span><span>5</span></span>는 피아노를 칠 수 있다고 한다. 5학년 전체 학생 수가 420명이라면 피아노를 칠 수 있는 5학년 학생은 모두 몇 명인가?</p>`,solution:`<p>여학생은 420×5/12=175명이고 남학생은 420−175=245명입니다.</p><p>피아노를 칠 수 있는 여학생은 175×3/7=75명, 남학생은 245×4/5=196명입니다. 모두 <strong>271명</strong>입니다.</p>`,answer:"271명"},{prompt:`<p>하윤이네 학교 5학년 학생 중 <span class="math-fraction" role="img" aria-label="9분의 4"><span>4</span><span>9</span></span>는 여학생이고, 여학생의 <span class="math-fraction" role="img" aria-label="8분의 5"><span>5</span><span>8</span></span>와 남학생의 <span class="math-fraction" role="img" aria-label="10분의 3"><span>3</span><span>10</span></span>은 피아노를 칠 수 있다고 한다. 5학년 전체 학생 수가 630명이라면 피아노를 칠 수 있는 5학년 학생은 모두 몇 명인가?</p>`,solution:`<p>여학생은 630×4/9=280명이고 남학생은 630−280=350명입니다.</p><p>피아노를 칠 수 있는 여학생은 280×5/8=175명, 남학생은 350×3/10=105명입니다. 모두 <strong>280명</strong>입니다.</p>`,answer:"280명"}],2:[{prompt:`<p>한 시간에 각각 92km, 111km의 속력으로 일정하게 달리는 두 자동차가 있다. 두 자동차가 같은 장소에서 동시에 출발하여 일직선의 도로를 같은 방향으로 2시간 12분 동안 달렸을 때, 두 자동차 사이의 거리는 몇 km 몇 m인가?</p>`,solution:`<p>한 시간 동안 두 자동차 사이의 거리는 111−92=19km씩 벌어집니다. 2시간 12분은 2과 1/5시간입니다.</p><p>19×2.2=41.8km이므로 거리는 <strong>41km 800m</strong>입니다.</p>`,answer:"41km 800m"},{prompt:`<p>한 시간에 각각 71km, 98km의 속력으로 일정하게 달리는 두 자동차가 있다. 두 자동차가 같은 장소에서 동시에 출발하여 일직선의 도로를 같은 방향으로 2시간 45분 동안 달렸을 때, 두 자동차 사이의 거리는 몇 km 몇 m인가?</p>`,solution:`<p>한 시간 동안 두 자동차 사이의 거리는 98−71=27km씩 벌어집니다. 2시간 45분은 2과 3/4시간입니다.</p><p>27×2.75=74.25km이므로 거리는 <strong>74km 250m</strong>입니다.</p>`,answer:"74km 250m"}],3:[{prompt:`<p>한 시간에 1<span class="math-fraction" role="img" aria-label="2분의 1"><span>1</span><span>2</span></span>분씩 빨리 가는 시계와 한 시간에 2<span class="math-fraction" role="img" aria-label="4분의 1"><span>1</span><span>4</span></span>분씩 늦게 가는 시계가 있다. 두 시계를 오늘 오후 8시에 정확히 맞추어 놓았다면, 내일 오전 9시에 두 시계가 가리키는 시각은 몇 분 몇 초 차이가 나겠는가?</p>`,solution:`<p>오늘 오후 8시부터 내일 오전 9시까지는 13시간입니다. 두 시계의 시각 차는 한 시간에 1과 1/2분+2과 1/4분=3과 3/4분씩 늘어납니다.</p><p>13시간 동안 차이는 13×3과 3/4분=48과 3/4분이므로 <strong>48분 45초</strong>입니다.</p>`,answer:"48분 45초"},{prompt:`<p>한 시간에 1<span class="math-fraction" role="img" aria-label="5분의 2"><span>2</span><span>5</span></span>분씩 빨리 가는 시계와 한 시간에 1<span class="math-fraction" role="img" aria-label="4분의 3"><span>3</span><span>4</span></span>분씩 늦게 가는 시계가 있다. 두 시계를 오늘 오후 5시에 정확히 맞추어 놓았다면, 내일 오전 7시에 두 시계가 가리키는 시각은 몇 분 몇 초 차이가 나겠는가?</p>`,solution:`<p>오늘 오후 5시부터 내일 오전 7시까지는 14시간입니다. 두 시계의 시각 차는 한 시간에 1과 2/5분+1과 3/4분=3과 3/20분씩 늘어납니다.</p><p>14시간 동안 차이는 14×3과 3/20분=44과 1/10분이므로 <strong>44분 6초</strong>입니다.</p>`,answer:"44분 6초"}],4:[{prompt:`<p>다음 식에서 <span class="math-fraction" role="img" aria-label="35분의 ㉠"><span>㉠</span><span>35</span></span>과 <span class="math-fraction" role="img" aria-label="105분의 ㉢"><span>㉢</span><span>105</span></span>은 기약분수인 진분수이고, ㉡은 20보다 작은 자연수이다. 이 식을 만족하는 ㉡을 모두 찾아 더한 값은 얼마인가?</p><p><span class="math-fraction" role="img" aria-label="35분의 ㉠"><span>㉠</span><span>35</span></span> ÷ ㉡ = <span class="math-fraction" role="img" aria-label="105분의 ㉢"><span>㉢</span><span>105</span></span></p>`,solution:`<p>㉠/35를 ㉡으로 나눈 뒤 기약분수의 분모가 105가 되므로, ㉡은 3의 배수입니다. ㉡=3k라 하면 ㉠=k×㉢입니다.</p><p>㉠/35가 기약분수이므로 k는 35와 서로소여야 합니다. ㉡&lt;20이므로 k는 1부터 6까지 중 1, 2, 3, 4, 6입니다. 각각 ㉠=k, ㉢=1로 조건을 만족합니다.</p><p>따라서 ㉡은 3, 6, 9, 12, 18이고 그 합은 <strong>48</strong>입니다.</p>`,answer:"48"},{prompt:`<p>다음 식에서 <span class="math-fraction" role="img" aria-label="15분의 ㉠"><span>㉠</span><span>15</span></span>과 <span class="math-fraction" role="img" aria-label="60분의 ㉢"><span>㉢</span><span>60</span></span>은 기약분수인 진분수이고, ㉡은 30보다 작은 자연수이다. 이 식을 만족하는 ㉡을 모두 찾아 더한 값은 얼마인가?</p><p><span class="math-fraction" role="img" aria-label="15분의 ㉠"><span>㉠</span><span>15</span></span> ÷ ㉡ = <span class="math-fraction" role="img" aria-label="60분의 ㉢"><span>㉢</span><span>60</span></span></p>`,solution:`<p>㉠/15를 ㉡으로 나눈 뒤 기약분수의 분모가 60이 되므로, ㉡은 4의 배수입니다. ㉡=4k라 하면 ㉠=k×㉢입니다.</p><p>㉠/15가 기약분수이므로 k는 15와 서로소여야 합니다. ㉡&lt;30이므로 k는 1부터 7까지 중 1, 2, 4, 7입니다. 각각 ㉠=k, ㉢=1로 조건을 만족합니다.</p><p>따라서 ㉡은 4, 8, 16, 28이고 그 합은 <strong>56</strong>입니다.</p>`,answer:"56"}]});/*VARIANTS-END*/
const id=n=>`5-2-u2-e1-example-${n}-original`,key=n=>`source52U2Page14OriginalExample${n}`;
function build(n,v=0){const base=data.find(row=>row.n===n);if(!base)return null;const alt=v?(VARIANTS[n]||[])[v-1]:null;if(v&&!alt)return null;const q=alt?{...base,...alt}:base;const sourceItemId=id(n);return Object.freeze({prompt:`<div class="p14original-question" data-source-item-id="${sourceItemId}" data-pool-index="${v}">${q.prompt}</div>`,solution:`<div class="p14original-solution" data-source-answer="${sourceItemId}">${q.solution}</div>`,answer:q.answer,automaticGrading:!q.manual,resultContract:q.contract,answerVisual:'',answerVisualRequired:false,answerVisualStatus:'not-required',sourceItemId,generator:key(n),variant:v,variantIndex:v,poolIndex:v,verifiedPoolIndex:v,verifiedVariantId:v?`${sourceItemId}:variant-${v}`:`${sourceItemId}:original`,generationMode:'fixed-verified-pool',verifiedVariantCount:3,verifiedVariantTarget:3,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:10,alternateSourcePdfPage:9,sourcePrintedPage:14,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'source-comparison-and-independent-calculation',...(v?{variantProvenance:'synthetic-source-structure'}:{})});}
function match(type){return data.find(q=>type&&(type.id===id(q.n)||type.sourceItemId===id(q.n)||type.generatorKey===key(q.n)));}
function resolves(type,q){return Boolean(type&&q&&type.id===id(q.n)&&type.sourceItemId===id(q.n)&&type.generatorKey===key(q.n)&&type.sourceVerified===true&&type.reviewLocked===false);}
function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=='function'||typeof bank.generate!=='function')return false;if(bank.__source52U2P14OriginalsInstalled)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>{const q=match(type);return q?(resolves(type,q)?key(q.n):''):oldKey(type);};bank.generate=(type,user,difficulty,seed,variant=0)=>{const q=match(type);return q?(resolves(type,q)&&[0,1,2].includes(Number(variant))?build(q.n,Number(variant)):null):oldGenerate(type,user,difficulty,seed,variant);};if(Array.isArray(bank.names))for(const q of data)if(!bank.names.includes(key(q.n)))bank.names.push(key(q.n));Object.defineProperty(bank,'__source52U2P14OriginalsInstalled',{value:true});return true;}
return Object.freeze({data,id,key,build,match,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_U2_P15_ORIGINALS=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const frac=(n,d)=>`<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
const data=Object.freeze([
 {n:1,name:'분수와 자연수의 곱 여섯 식 · 원문',answer:'5/3, 42, 20/3, 460/9, 35/2, 65/3',manual:true,contract:'multiple-values',prompt:`<p>다음을 계산하여라.</p><div class="p15-mission-one-grid"><span>(1) ${frac(5,6)}×2</span><span>(2) 56×${frac(3,4)}</span><span>(3) 1${frac(2,3)}×4</span><span>(4) 40×1${frac(5,18)}</span><span>(5) ${frac(5,6)}×21</span><span>(6) 15×1${frac(4,9)}</span></div>`,solution:'<p>대분수는 가분수로 바꾼 뒤 분자와 자연수를 곱하고 약분합니다.</p><p>(1) 5/6×2=5/3　(2) 56×3/4=42</p><p>(3) 5/3×4=20/3　(4) 40×23/18=460/9</p><p>(5) 5/6×21=35/2　(6) 15×13/9=65/3</p><p>차례대로 <strong>5/3, 42, 20/3, 460/9, 35/2, 65/3</strong>입니다. 가분수나 같은 값의 대분수로 쓸 수 있습니다.</p>'},
 {n:2,name:'놀이 기구를 타지 않은 여학생 수 · 원문',answer:'23명',manual:false,contract:'single-value',prompt:`<p>연주네 학교 5학년 학생 345명이 놀이동산으로 소풍을 갔다. 소풍을 간 5학년 학생 중에서 ${frac(8,15)}은 남학생이고, 나머지는 여학생이다. 5학년 여학생 중에서 ${frac(6,7)}이 놀이 기구를 탔다면, 놀이 기구를 타지 않은 여학생은 몇 명인가?</p>`,solution:'<p>여학생은 전체의 1−8/15=7/15이므로 345×7/15=161명입니다.</p><p>놀이 기구를 타지 않은 여학생은 여학생의 1−6/7=1/7이므로 161÷7=<strong>23명</strong>입니다.</p>'},
 {n:3,name:'느린 시계가 가리키는 시각 · 원문',answer:'10시 41분 50초',manual:true,contract:'single-value',prompt:`<p>인석이의 시계는 하루에 5${frac(7,12)}분씩 늦게 간다. 인석이가 시계를 오늘 낮 12시에 정확히 맞추어 놓았다면 2주일 후 정확한 시계가 낮 12시를 가리킬 때 인석이의 시계는 몇 시 몇 분 몇 초를 가리키겠는가?</p>`,solution:'<p>2주일은 14일이고 하루에 5와 7/12분, 즉 5분 35초씩 늦어집니다. 14일 동안 78분 10초 늦습니다.</p><p>낮 12시에서 1시간 18분 10초를 빼면 <strong>10시 41분 50초</strong>입니다.</p>'},
 {n:5,name:'두 진분수의 곱이 자연수가 되는 수 · 원문',answer:'10, 12, 14',manual:true,contract:'set',prompt:`<p>두 진분수 ${frac('㉠',15)}, ${frac(7,'㉠')}에 60을 곱하였더니 모두 자연수가 되었다. ㉠에 알맞은 자연수를 모두 구하여라.</p>`,solution:'<p>두 분수가 진분수이므로 7&lt;㉠&lt;15입니다. 첫째 분수에 60을 곱하면 4×㉠으로 항상 자연수입니다.</p><p>둘째 분수에 60을 곱한 420÷㉠도 자연수여야 합니다. 8부터 14까지 중 420의 약수는 <strong>10, 12, 14</strong>입니다.</p>'},
 {n:6,name:'분수 부등식에 알맞은 자연수의 합 · 원문',answer:'819',manual:false,contract:'single-value',prompt:`<p>다음 식의 □ 안에 알맞은 자연수를 모두 더하면 얼마가 되겠는가?</p><p>5${frac(2,7)}×3 &lt; ${frac(5,9)}×□ &lt; 2${frac(3,4)}×10</p>`,solution:'<p>왼쪽은 111/7이고 오른쪽은 55/2입니다. 가운데의 □를 n이라 하고 양쪽에 9/5를 곱하면 999/35&lt;n&lt;99/2입니다.</p><p>따라서 자연수 n은 29부터 49까지 21개이고, 그 합은 (29+49)×21÷2=<strong>819</strong>입니다.</p>'}
].map(Object.freeze));
/*VARIANTS-BEGIN*/const VARIANTS=Object.freeze({1:[{prompt:`<p>다음을 계산하여라.</p><div class="p15-mission-one-grid"><span>(1) <span class="math-fraction" role="img" aria-label="10분의 7"><span>7</span><span>10</span></span>×4</span><span>(2) 72×<span class="math-fraction" role="img" aria-label="8분의 5"><span>5</span><span>8</span></span></span><span>(3) 2<span class="math-fraction" role="img" aria-label="6분의 1"><span>1</span><span>6</span></span>×9</span><span>(4) 21×1<span class="math-fraction" role="img" aria-label="12분의 5"><span>5</span><span>12</span></span></span><span>(5) <span class="math-fraction" role="img" aria-label="14분의 9"><span>9</span><span>14</span></span>×21</span><span>(6) 18×1<span class="math-fraction" role="img" aria-label="7분의 5"><span>5</span><span>7</span></span></span></div>`,solution:`<p>대분수는 가분수로 바꾼 뒤 분자와 자연수를 곱하고 약분합니다.</p><p>(1) 7/10×4=14/5　(2) 72×5/8=45</p><p>(3) 13/6×9=39/2　(4) 21×17/12=119/4</p><p>(5) 9/14×21=27/2　(6) 18×12/7=216/7</p><p>차례대로 <strong>14/5, 45, 39/2, 119/4, 27/2, 216/7</strong>입니다. 가분수나 같은 값의 대분수로 쓸 수 있습니다.</p>`,answer:"14/5, 45, 39/2, 119/4, 27/2, 216/7"},{prompt:`<p>다음을 계산하여라.</p><div class="p15-mission-one-grid"><span>(1) <span class="math-fraction" role="img" aria-label="9분의 4"><span>4</span><span>9</span></span>×6</span><span>(2) 54×<span class="math-fraction" role="img" aria-label="9분의 5"><span>5</span><span>9</span></span></span><span>(3) 3<span class="math-fraction" role="img" aria-label="5분의 1"><span>1</span><span>5</span></span>×3</span><span>(4) 28×1<span class="math-fraction" role="img" aria-label="8분의 3"><span>3</span><span>8</span></span></span><span>(5) <span class="math-fraction" role="img" aria-label="15분의 8"><span>8</span><span>15</span></span>×25</span><span>(6) 14×1<span class="math-fraction" role="img" aria-label="9분의 4"><span>4</span><span>9</span></span></span></div>`,solution:`<p>대분수는 가분수로 바꾼 뒤 분자와 자연수를 곱하고 약분합니다.</p><p>(1) 4/9×6=8/3　(2) 54×5/9=30</p><p>(3) 16/5×3=48/5　(4) 28×11/8=77/2</p><p>(5) 8/15×25=40/3　(6) 14×13/9=182/9</p><p>차례대로 <strong>8/3, 30, 48/5, 77/2, 40/3, 182/9</strong>입니다. 가분수나 같은 값의 대분수로 쓸 수 있습니다.</p>`,answer:"8/3, 30, 48/5, 77/2, 40/3, 182/9"}],2:[{prompt:`<p>서진이네 학교 5학년 학생 288명이 놀이동산으로 소풍을 갔다. 소풍을 간 5학년 학생 중에서 <span class="math-fraction" role="img" aria-label="9분의 5"><span>5</span><span>9</span></span>는 남학생이고, 나머지는 여학생이다. 5학년 여학생 중에서 <span class="math-fraction" role="img" aria-label="8분의 5"><span>5</span><span>8</span></span>가 놀이 기구를 탔다면, 놀이 기구를 타지 않은 여학생은 몇 명인가?</p>`,solution:`<p>여학생은 전체의 1−5/9=4/9이므로 288×4/9=128명입니다.</p><p>놀이 기구를 타지 않은 여학생은 여학생의 1−5/8=3/8이므로 128×3/8=<strong>48명</strong>입니다.</p>`,answer:"48명"},{prompt:`<p>하윤이네 학교 5학년 학생 480명이 놀이동산으로 소풍을 갔다. 소풍을 간 5학년 학생 중에서 <span class="math-fraction" role="img" aria-label="16분의 5"><span>5</span><span>16</span></span>는 남학생이고, 나머지는 여학생이다. 5학년 여학생 중에서 <span class="math-fraction" role="img" aria-label="6분의 5"><span>5</span><span>6</span></span>가 놀이 기구를 탔다면, 놀이 기구를 타지 않은 여학생은 몇 명인가?</p>`,solution:`<p>여학생은 전체의 1−5/16=11/16이므로 480×11/16=330명입니다.</p><p>놀이 기구를 타지 않은 여학생은 여학생의 1−5/6=1/6이므로 330÷6=<strong>55명</strong>입니다.</p>`,answer:"55명"}],3:[{prompt:`<p>인석이의 시계는 하루에 4<span class="math-fraction" role="img" aria-label="12분의 5"><span>5</span><span>12</span></span>분씩 늦게 간다. 인석이가 시계를 오늘 낮 12시에 정확히 맞추어 놓았다면 2주일 후 정확한 시계가 낮 12시를 가리킬 때 인석이의 시계는 몇 시 몇 분 몇 초를 가리키겠는가?</p>`,solution:`<p>2주일은 14일이고 하루에 4와 5/12분, 즉 4분 25초씩 늦어집니다. 14일 동안 61분 50초 늦습니다.</p><p>낮 12시에서 1시간 1분 50초를 빼면 <strong>10시 58분 10초</strong>입니다.</p>`,answer:"10시 58분 10초"},{prompt:`<p>인석이의 시계는 하루에 6<span class="math-fraction" role="img" aria-label="6분의 1"><span>1</span><span>6</span></span>분씩 늦게 간다. 인석이가 시계를 오늘 낮 12시에 정확히 맞추어 놓았다면 2주일 후 정확한 시계가 낮 12시를 가리킬 때 인석이의 시계는 몇 시 몇 분 몇 초를 가리키겠는가?</p>`,solution:`<p>2주일은 14일이고 하루에 6과 1/6분, 즉 6분 10초씩 늦어집니다. 14일 동안 86분 20초 늦습니다.</p><p>낮 12시에서 1시간 26분 20초를 빼면 <strong>10시 33분 40초</strong>입니다.</p>`,answer:"10시 33분 40초"}],5:[{prompt:`<p>두 진분수 <span class="math-fraction" role="img" aria-label="14분의 ㉠"><span>㉠</span><span>14</span></span>, <span class="math-fraction" role="img" aria-label="㉠분의 6"><span>6</span><span>㉠</span></span>에 56을 곱하였더니 모두 자연수가 되었다. ㉠에 알맞은 자연수를 모두 구하여라.</p>`,solution:`<p>두 분수가 진분수이므로 6&lt;㉠&lt;14입니다. 첫째 분수에 56을 곱하면 4×㉠으로 항상 자연수입니다.</p><p>둘째 분수에 56을 곱한 336÷㉠도 자연수여야 합니다. 7부터 13까지 중 336의 약수는 <strong>7, 8, 12</strong>입니다.</p>`,answer:"7, 8, 12"},{prompt:`<p>두 진분수 <span class="math-fraction" role="img" aria-label="18분의 ㉠"><span>㉠</span><span>18</span></span>, <span class="math-fraction" role="img" aria-label="㉠분의 8"><span>8</span><span>㉠</span></span>에 72를 곱하였더니 모두 자연수가 되었다. ㉠에 알맞은 자연수를 모두 구하여라.</p>`,solution:`<p>두 분수가 진분수이므로 8&lt;㉠&lt;18입니다. 첫째 분수에 72를 곱하면 4×㉠으로 항상 자연수입니다.</p><p>둘째 분수에 72를 곱한 576÷㉠도 자연수여야 합니다. 9부터 17까지 중 576의 약수는 <strong>9, 12, 16</strong>입니다.</p>`,answer:"9, 12, 16"}],6:[{prompt:`<p>다음 식의 □ 안에 알맞은 자연수를 모두 더하면 얼마가 되겠는가?</p><p>3<span class="math-fraction" role="img" aria-label="6분의 1"><span>1</span><span>6</span></span>×3 &lt; <span class="math-fraction" role="img" aria-label="8분의 5"><span>5</span><span>8</span></span>×□ &lt; 2<span class="math-fraction" role="img" aria-label="3분의 1"><span>1</span><span>3</span></span>×9</p>`,solution:`<p>왼쪽은 19/2이고 오른쪽은 21입니다. 가운데의 □를 n이라 하고 양쪽에 8/5을 곱하면 76/5&lt;n&lt;168/5입니다.</p><p>따라서 자연수 n은 16부터 33까지 18개이고, 그 합은 (16+33)×18÷2=<strong>441</strong>입니다.</p>`,answer:"441"},{prompt:`<p>다음 식의 □ 안에 알맞은 자연수를 모두 더하면 얼마가 되겠는가?</p><p>6<span class="math-fraction" role="img" aria-label="4분의 1"><span>1</span><span>4</span></span>×2 &lt; <span class="math-fraction" role="img" aria-label="7분의 3"><span>3</span><span>7</span></span>×□ &lt; 3<span class="math-fraction" role="img" aria-label="3분의 1"><span>1</span><span>3</span></span>×6</p>`,solution:`<p>왼쪽은 25/2이고 오른쪽은 20입니다. 가운데의 □를 n이라 하고 양쪽에 7/3을 곱하면 175/6&lt;n&lt;140/3입니다.</p><p>따라서 자연수 n은 30부터 46까지 17개이고, 그 합은 (30+46)×17÷2=<strong>646</strong>입니다.</p>`,answer:"646"}]});/*VARIANTS-END*/
const id=n=>`5-2-u2-e1-mission-${n}-original`,key=n=>`source52U2Page15OriginalMission${n}`;
function build(n,v=0){const base=data.find(row=>row.n===n);if(!base)return null;const alt=v?(VARIANTS[n]||[])[v-1]:null;if(v&&!alt)return null;const q=alt?{...base,...alt}:base;const sourceItemId=id(n);return Object.freeze({prompt:`<div class="p15original-question" data-source-item-id="${sourceItemId}" data-pool-index="${v}">${q.prompt}</div>`,solution:`<div class="p15original-solution" data-source-answer="${sourceItemId}">${q.solution}</div>`,answer:q.answer,automaticGrading:!q.manual,resultContract:q.contract,answerVisual:'',answerVisualRequired:false,answerVisualStatus:'not-required',sourceItemId,generator:key(n),variant:v,variantIndex:v,poolIndex:v,verifiedPoolIndex:v,verifiedVariantId:v?`${sourceItemId}:variant-${v}`:`${sourceItemId}:original`,generationMode:'fixed-verified-pool',verifiedVariantCount:3,verifiedVariantTarget:3,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:11,alternateSourcePdfPage:10,sourcePrintedPage:15,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'source-comparison-and-independent-calculation',...(v?{variantProvenance:'synthetic-source-structure'}:{})});}
function match(type){return data.find(q=>type&&(type.id===id(q.n)||type.sourceItemId===id(q.n)||type.generatorKey===key(q.n)));}
function resolves(type,q){return Boolean(type&&q&&type.id===id(q.n)&&type.sourceItemId===id(q.n)&&type.generatorKey===key(q.n)&&type.sourceVerified===true&&type.reviewLocked===false);}
function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=='function'||typeof bank.generate!=='function')return false;if(bank.__source52U2P15OriginalsInstalled)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>{const q=match(type);return q?(resolves(type,q)?key(q.n):''):oldKey(type);};bank.generate=(type,user,difficulty,seed,variant=0)=>{const q=match(type);return q?(resolves(type,q)&&[0,1,2].includes(Number(variant))?build(q.n,Number(variant)):null):oldGenerate(type,user,difficulty,seed,variant);};if(Array.isArray(bank.names))for(const q of data)if(!bank.names.includes(key(q.n)))bank.names.push(key(q.n));Object.defineProperty(bank,'__source52U2P15OriginalsInstalled',{value:true});return true;}
return Object.freeze({data,id,key,build,match,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_SOURCE52_P11_ORIGINALS=api;api.install(root);})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const data=Object.freeze([
 {n:2,name:'반올림과 버림 조건을 만족하는 자연수의 개수 · 원문',answer:'50개',manual:false,contract:'single-value',prompt:'<p>반올림하여 백의 자리까지 나타내면 4000이고, 버림하여 천의 자리까지 나타내면 3000이 되는 자연수는 모두 몇 개인가?</p>',solution:'<p>백의 자리까지 반올림하여 4000이 되는 자연수는 3950부터 4049까지입니다. 천의 자리까지 버림하여 3000이 되는 자연수는 3000부터 3999까지입니다.</p><p>두 조건을 함께 만족하는 수는 3950부터 3999까지이므로 3999−3950+1=<strong>50개</strong>입니다.</p>'},
 {n:3,name:'올림한 학생 수로 남은 공책 범위 찾기 · 원문',answer:'10 이상 37 이하',manual:true,contract:'inclusive-range',prompt:'<p>정혜네 반 학생 수를 올림하여 십의 자리까지 나타내면 50명이다. 반 학생들에게 공책을 3권씩 나누어 주려고 160권을 준비했다. 나누어 주고 남은 공책 수의 범위를 이상과 이하를 사용하여 나타내어라.</p>',solution:'<p>십의 자리까지 올려서 50이 되는 학생 수는 41명부터 50명까지입니다. 학생이 50명일 때 남은 공책은 160−3×50=10권이고, 41명일 때는 160−3×41=37권입니다.</p><p>따라서 남은 공책 수의 범위는 <strong>10 이상 37 이하</strong>입니다. 실제 가능한 개수는 10, 13, 16, …, 37처럼 3씩 늘어납니다.</p>'},
 {n:4,name:'세 어림 조건을 만족하는 수의 범위 · 원문',answer:'7900000 초과 7950000 미만',manual:true,contract:'strict-range',prompt:'<p>어떤 수를 반올림하여 십만의 자리까지 나타내면 7900000이고 버림하여 십만의 자리까지 나타내면 7900000, 올림하여 십만의 자리까지 나타내면 8000000이다. 어떤 수의 범위를 구하여라.</p>',solution:'<p>반올림 조건은 7850000 이상 7950000 미만입니다. 버림 조건은 7900000 이상 8000000 미만이고, 올림 조건은 7900000 초과 8000000 이하입니다.</p><p>세 조건의 공통 범위는 <strong>7900000 초과 7950000 미만</strong>입니다. 7900000은 올림해도 그대로 7900000이므로 제외합니다.</p>'},
 {n:5,name:'나눈 몫의 어림 조건을 만족하는 자연수의 합 · 원문',answer:'16170',manual:false,contract:'single-value',prompt:'<p>어떤 자연수를 9로 나눈 몫을 반올림하여 십의 자리까지 나타내면 30이 되고 6으로 나눈 몫을 버림하여 십의 자리까지 나타내면 40이 된다. 이런 자연수들의 합을 구하여라.</p>',solution:'<p>자연수를 n이라 하면 첫 조건은 25≤n÷9&lt;35이므로 225≤n&lt;315입니다. 둘째 조건은 40≤n÷6&lt;50이므로 240≤n&lt;300입니다.</p><p>공통인 자연수는 240부터 299까지 60개입니다. 양 끝의 합이 539이므로 전체 합은 (240+299)×60÷2=<strong>16170</strong>입니다.</p>'}
].map(Object.freeze));
// 2026-12-02: 원문(pool 0) 외에 같은 물음·같은 풀이 과정의 고정 변형 문항(pool 1·2)을 더한다. 답은 작업 폴더의 독립 Python 검산으로 확인했다.
const V=(answer,prompt,solution)=>Object.freeze({answer,prompt,solution});
const variants=Object.freeze({
 2:[V('5개','<p>반올림하여 십의 자리까지 나타내면 6000이고, 버림하여 백의 자리까지 나타내면 5900이 되는 자연수는 모두 몇 개인가요?</p>','<p>십의 자리까지 반올림하여 6000이 되는 자연수는 5995부터 6004까지입니다. 백의 자리까지 버림하여 5900이 되는 자연수는 5900부터 5999까지입니다.</p><p>두 조건을 함께 만족하는 수는 5995부터 5999까지이므로 5999−5995+1=<strong>5개</strong>입니다.</p>'),
    V('500개','<p>반올림하여 천의 자리까지 나타내면 20000이고, 버림하여 천의 자리까지 나타내면 19000이 되는 자연수는 모두 몇 개인가요?</p>','<p>천의 자리까지 반올림하여 20000이 되는 자연수는 19500부터 20499까지입니다. 천의 자리까지 버림하여 19000이 되는 자연수는 19000부터 19999까지입니다.</p><p>두 조건을 함께 만족하는 수는 19500부터 19999까지이므로 19999−19500+1=<strong>500개</strong>입니다.</p>')],
 3:[V('10 이상 46 이하','<p>정혜네 반 학생 수를 올림하여 십의 자리까지 나타내면 30명입니다. 반 학생들에게 공책을 4권씩 나누어 주려고 130권을 준비했습니다. 나누어 주고 남은 공책 수의 범위를 이상과 이하를 사용하여 나타내세요.</p>','<p>십의 자리까지 올려서 30이 되는 학생 수는 21명부터 30명까지입니다. 학생이 30명일 때 남은 공책은 130−4×30=10권이고, 21명일 때는 130−4×21=46권입니다.</p><p>따라서 남은 공책 수의 범위는 <strong>10 이상 46 이하</strong>입니다. 실제 가능한 개수는 10, 14, 18, …, 46처럼 4씩 늘어납니다.</p>'),
    V('20 이상 65 이하','<p>정혜네 반 학생 수를 올림하여 십의 자리까지 나타내면 40명입니다. 반 학생들에게 공책을 5권씩 나누어 주려고 220권을 준비했습니다. 나누어 주고 남은 공책 수의 범위를 이상과 이하를 사용하여 나타내세요.</p>','<p>십의 자리까지 올려서 40이 되는 학생 수는 31명부터 40명까지입니다. 학생이 40명일 때 남은 공책은 220−5×40=20권이고, 31명일 때는 220−5×31=65권입니다.</p><p>따라서 남은 공책 수의 범위는 <strong>20 이상 65 이하</strong>입니다. 실제 가능한 개수는 20, 25, 30, …, 65처럼 5씩 늘어납니다.</p>')],
 4:[V('430000 초과 435000 미만','<p>어떤 수를 반올림하여 만의 자리까지 나타내면 430000이고 버림하여 만의 자리까지 나타내면 430000, 올림하여 만의 자리까지 나타내면 440000입니다. 어떤 수의 범위를 구하세요.</p>','<p>반올림 조건은 425000 이상 435000 미만입니다. 버림 조건은 430000 이상 440000 미만이고, 올림 조건은 430000 초과 440000 이하입니다.</p><p>세 조건의 공통 범위는 <strong>430000 초과 435000 미만</strong>입니다. 430000은 올림해도 그대로 430000이므로 제외합니다.</p>'),
    V('62000 초과 62500 미만','<p>어떤 수를 반올림하여 천의 자리까지 나타내면 62000이고 버림하여 천의 자리까지 나타내면 62000, 올림하여 천의 자리까지 나타내면 63000입니다. 어떤 수의 범위를 구하세요.</p>','<p>반올림 조건은 61500 이상 62500 미만입니다. 버림 조건은 62000 이상 63000 미만이고, 올림 조건은 62000 초과 63000 이하입니다.</p><p>세 조건의 공통 범위는 <strong>62000 초과 62500 미만</strong>입니다. 62000은 올림해도 그대로 62000이므로 제외합니다.</p>')],
 5:[V('4050','<p>어떤 자연수를 7로 나눈 몫을 반올림하여 십의 자리까지 나타내면 20이 되고 5로 나눈 몫을 버림하여 십의 자리까지 나타내면 30이 됩니다. 이런 자연수들의 합을 구하세요.</p>','<p>자연수를 n이라 하면 첫 조건은 15≤n÷7&lt;25이므로 105≤n&lt;175입니다. 둘째 조건은 30≤n÷5&lt;40이므로 150≤n&lt;200입니다.</p><p>공통인 자연수는 150부터 174까지 25개입니다. 양 끝의 합이 324이므로 전체 합은 (150+174)×25÷2=<strong>4050</strong>입니다.</p>'),
    V('13580','<p>어떤 자연수를 8로 나눈 몫을 반올림하여 십의 자리까지 나타내면 40이 되고 4로 나눈 몫을 버림하여 십의 자리까지 나타내면 80이 됩니다. 이런 자연수들의 합을 구하세요.</p>','<p>자연수를 n이라 하면 첫 조건은 35≤n÷8&lt;45이므로 280≤n&lt;360입니다. 둘째 조건은 80≤n÷4&lt;90이므로 320≤n&lt;360입니다.</p><p>공통인 자연수는 320부터 359까지 40개입니다. 양 끝의 합이 679이므로 전체 합은 (320+359)×40÷2=<strong>13580</strong>입니다.</p>')]
});
const id=n=>`5-2-u1-e4-mission-${n}-original`,key=n=>`source52RoundedPage11OriginalMission${n}`;
function poolCount(n){return 1+(variants[n]?.length||0);}
function build(n,pool=0){const base=data.find(row=>row.n===n);if(!base)return null;const v=pool?variants[n]?.[pool-1]:null;if(pool&&!v)return null;const q=v?{...base,...v}:base;const count=poolCount(n);const sourceItemId=id(n);return Object.freeze({prompt:`<div class="p11original-question" data-source-item-id="${sourceItemId}" data-pool-index="${pool}">${q.prompt}</div>`,solution:`<div class="p11original-solution" data-source-answer="${sourceItemId}">${q.solution}</div>`,answer:q.answer,automaticGrading:!q.manual,resultContract:q.contract,answerVisual:'',answerVisualRequired:false,answerVisualStatus:'not-required',sourceItemId,generator:key(n),variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:pool?`${sourceItemId}:v${pool}`:`${sourceItemId}:original`,generationMode:'fixed-verified-pool',verifiedVariantCount:count,verifiedVariantTarget:count,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:9,sourcePrintedPage:11,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'source-comparison-and-independent-boundary-enumeration'});}
function match(type){return data.find(q=>type&&(type.id===id(q.n)||type.sourceItemId===id(q.n)||type.generatorKey===key(q.n)));}
function resolves(type,q){return Boolean(type&&q&&type.id===id(q.n)&&type.sourceItemId===id(q.n)&&type.generatorKey===key(q.n)&&type.sourceVerified===true&&type.reviewLocked===false);}
function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=='function'||typeof bank.generate!=='function')return false;if(bank.__source52P11OriginalsInstalled)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>{const q=match(type);return q?(resolves(type,q)?key(q.n):''):oldKey(type);};bank.generate=(type,user,difficulty,seed,variant=0)=>{const q=match(type);return q?(resolves(type,q)&&Number.isInteger(Number(variant))&&Number(variant)>=0&&Number(variant)<poolCount(q.n)?build(q.n,Number(variant)):null):oldGenerate(type,user,difficulty,seed,variant);};if(Array.isArray(bank.names))for(const q of data)if(!bank.names.includes(key(q.n)))bank.names.push(key(q.n));Object.defineProperty(bank,'__source52P11OriginalsInstalled',{value:true});return true;}
return Object.freeze({data,variants,poolCount,id,key,build,match,resolves,install});
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_52U1_P11_M6_ORIGINAL=api;api.install(root)})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const id='5-2-u1-e4-mission-6-original',key='source52U1P11Mission6Original',model=Object.freeze({target:7200,tens:Object.freeze([7195,7204,10]),hundreds:Object.freeze([7150,7249,100]),least:10,most:100});
const assumption='반올림은 일의 자리 또는 그보다 높은 자리에서 합니다. 즉, 십의 자리까지·백의 자리까지처럼 나타낸 경우만 생각하고, 자연수를 일의 자리까지 반올림하여 그대로 쓰는 경우는 생각하지 않습니다.';
function makeQuestion(){return {prompt:`<div style="font-family: &quot;Noto Serif KR&quot;, serif" data-source-item-id="${id}" data-pool-index="0"><p>어떤 자연수를 반올림하여 나타내었더니 7200이 되었다. 어떤 자연수가 될 수 있는 자연수는 적어도 (　㉠　)개이고 가장 많으면 (　㉡　)개가 된다. ㉠과 ㉡에 알맞은 수를 각각 구하여라.</p><p>※ 조건 보충: ${assumption}</p></div>`,solution:`<div style="font-family: &quot;Noto Serif KR&quot;, serif" data-source-answer="${id}"><ol><li>십의 자리까지 반올림하여(일의 자리에서 반올림하여) 7200이 되는 자연수는 7195부터 7204까지이므로 10개입니다.</li><li>백의 자리까지 반올림하여(십의 자리에서 반올림하여) 7200이 되는 자연수는 7150부터 7249까지이므로 100개입니다.</li><li>천의 자리까지 반올림하면 7000이나 8000처럼 천의 배수가 되므로 7200이 될 수 없습니다. 더 높은 자리도 마찬가지입니다.</li><li>따라서 ㉠=<strong>10</strong>, ㉡=<strong>100</strong>입니다.</li></ol></div>`,answer:'㉠ 10, ㉡ 100',answerAssumption:assumption,answerVisualRequired:false,answerVisualStatus:'not-required',automaticGrading:false,resultContract:'ordered-tuple',sourceItemId:id,generator:key,generationMode:'fixed-verified-pool',verifiedPoolIndex:0,verifiedVariantCount:3,verifiedVariantTarget:3,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:9,sourcePrintedPage:11,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:'independent-enumeration-by-rounding-place-ones-excluded',answerModel:model};}
// 2026-12-02: pool 0(원문 makeQuestion)은 그대로 두고, 같은 물음의 변형 문항 pool 1·2를 더한다. 답은 작업 폴더의 독립 Python 완전 탐색으로 확인했다.
const VARIANTS=Object.freeze([null,Object.freeze({target:6000,places:Object.freeze([['십','일',5995,6004,10],['백','십',5950,6049,100],['천','백',5500,6499,1000]]),next:'만',nextEx:'10000이나 0'}),Object.freeze({target:30000,places:Object.freeze([['십','일',29995,30004,10],['백','십',29950,30049,100],['천','백',29500,30499,1000],['만','천',25000,34999,10000]]),next:'십만',nextEx:'100000이나 0'})]);
function makeVariant(pool){const m=VARIANTS[pool];const base=makeQuestion();const least=m.places[0][4],most=m.places[m.places.length-1][4];return {...base,prompt:`<div style="font-family: &quot;Noto Serif KR&quot;, serif" data-source-item-id="${id}" data-pool-index="${pool}"><p>어떤 자연수를 반올림하여 나타내었더니 ${m.target}이 되었습니다. 어떤 자연수가 될 수 있는 자연수는 적어도 (　㉠　)개이고 가장 많으면 (　㉡　)개가 됩니다. ㉠과 ㉡에 알맞은 수를 각각 구하세요.</p><p>※ 조건 보충: ${assumption}</p></div>`,solution:`<div style="font-family: &quot;Noto Serif KR&quot;, serif" data-source-answer="${id}"><ol>${m.places.map(([p,from,a,b,n])=>`<li>${p}의 자리까지 반올림하여(${from}의 자리에서 반올림하여) ${m.target}이 되는 자연수는 ${a}부터 ${b}까지이므로 ${n}개입니다.</li>`).join('')}<li>${m.next}의 자리까지 반올림하면 ${m.nextEx}처럼 ${m.next}의 배수가 되므로 ${m.target}이 될 수 없습니다. 더 높은 자리도 마찬가지입니다.</li><li>어림하는 자리가 높을수록 범위가 넓어지므로 ㉠=<strong>${least}</strong>, ㉡=<strong>${most}</strong>입니다.</li></ol></div>`,answer:`㉠ ${least}, ㉡ ${most}`,verifiedPoolIndex:pool,answerModel:Object.freeze({target:m.target,least,most})};}
function pickPool(variant){const n=Number(variant);return n===0?makeQuestion():n===1||n===2?makeVariant(n):null;}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__52u1P11M6OriginalInstalled)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),matches=t=>t&&(t.id===id||t.sourceItemId===id||t.generatorKey===key);api.generatorKey=t=>matches(t)?t.id===id&&t.sourceItemId===id&&t.generatorKey===key&&t.reviewLocked===false&&t.sourceVerified===true?key:'':pk(t);api.generate=(t,rank,difficulty,seed,variant=0)=>matches(t)?api.generatorKey(t)?pickPool(variant):null:pg(t,rank,difficulty,seed,variant);if(Array.isArray(api.names)&&!api.names.includes(key))api.names.push(key);Object.defineProperty(api,'__52u1P11M6OriginalInstalled',{value:true});return true;}
return Object.freeze({id,key,model,assumption,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const exported = factory();
  if (typeof module === "object" && module.exports) module.exports = exported;
  root.HSE_SOURCE_52_RANGE_MISSIONS = exported;
  exported.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  // The printed page and its handwritten work are private. Only new values live here.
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
  const given = (value, role) => `<span class="source52-mission-number" data-given="${role}">${esc(value)}</span>`;
  const steps = lines => `<span class="source52-mission-solution">${lines.map((line, index) => `<span class="source52-mission-step">${index + 1}. ${line}</span>`).join("")}</span>`;
  const hint = value => `<span class="source52-mission-hint">도움말: ${value}</span>`;
  const definitions = freeze([
    { sourceItemId: "5-2-u1-e1-mission-1", generatorKey: "source52RangeMissionOne", kind: "two-overlapping-ranges", resultContract: "rubric", pools: [
      { aLower: 12, aUpperExclusive: 22, bLowerExclusive: 18, bUpper: 31 },
      { aLower: 24, aUpperExclusive: 36, bLowerExclusive: 31, bUpper: 44 },
      { aLower: 46, aUpperExclusive: 59, bLowerExclusive: 53, bUpper: 67 }
    ] },
    { sourceItemId: "5-2-u1-e1-mission-2", generatorKey: "source52RangeMissionTwo", kind: "missing-upper-multiple-count", resultContract: "set", pools: [
      { lower: 34, divisor: 4, count: 10 }, { lower: 47, divisor: 5, count: 8 }, { lower: 61, divisor: 6, count: 9 }
    ] },
    { sourceItemId: "5-2-u1-e1-mission-3", generatorKey: "source52RangeMissionThree", kind: "two-digit-endpoint-pairs", resultContract: "single-value", pools: [
      { targetLower: 120, targetUpper: 189 }, { targetLower: 110, targetUpper: 185 }, { targetLower: 101, targetUpper: 179 }
    ] },
    { sourceItemId: "5-2-u1-e1-mission-4", generatorKey: "source52RangeMissionFour", kind: "distinct-digit-decimals", resultContract: "single-value", pools: [
      { digits: [0, 1, 3, 4, 6, 8], lowerHundredths: 310, upperHundredths: 640 },
      { digits: [0, 1, 2, 4, 6, 9], lowerHundredths: 240, upperHundredths: 620 },
      { digits: [0, 2, 3, 4, 7, 8], lowerHundredths: 320, upperHundredths: 740 }
    ] },
    { sourceItemId: "5-2-u1-e1-mission-5", generatorKey: "source52RangeMissionFive", kind: "two-minimum-bus-counts", resultContract: "range", pools: [
      { capacityA: 32, busesA: 9, capacityB: 45, busesB: 7 },
      { capacityA: 38, busesA: 8, capacityB: 50, busesB: 6 },
      { capacityA: 36, busesA: 11, capacityB: 48, busesB: 9 }
    ] },
    { sourceItemId: "5-2-u1-e1-mission-6", generatorKey: "source52RangeMissionSix", kind: "bounded-box-count", resultContract: "range", pools: [
      { total: 850, minimum: 19, maximum: 28 },
      { total: 724, minimum: 21, maximum: 30 },
      { total: 967, minimum: 26, maximum: 38 }
    ] }
  ]);
  const byId = new Map(definitions.map(item => [item.sourceItemId, item]));
  const ownedKeys = new Set(definitions.map(item => item.generatorKey));

  function buildOne(pool, level) {
    const { aLower, aUpperExclusive, bLowerExclusive, bUpper } = pool;
    const aLast = aUpperExclusive - 1, bFirst = bLowerExclusive + 1;
    check(aLower < bFirst && bFirst <= aLast && aLast < bUpper, "두 범위는 원문처럼 겹쳐야 합니다.");
    const unionCount = bUpper - aLower + 1;
    const overlapCount = aLast - bFirst + 1;
    const overlapSum = (bFirst + aLast) * overlapCount / 2;
    const sumLower = aLower + bFirst, sumUpper = aLast + bUpper;
    const derived = level === 2 ? aUpperExclusive - 3 : null;
    const first = level === 2 ? `${given(aLower, "a-lower")} 이상 ㉠ 미만, ㉠은 ${given(derived, "upper-base")}보다 ${given(3, "upper-extra")} 큰 수` : `${given(aLower, "a-lower")} 이상 ${given(aUpperExclusive, "a-upper-exclusive")} 미만`;
    const prompt = `두 자연수의 조건을 살펴보세요.<span class="source52-mission-parts"><span>(가) ${first}</span><span>(나) ${given(bLowerExclusive, "b-lower-exclusive")} 초과 ${given(bUpper, "b-upper")} 이하</span></span><span class="source52-mission-parts"><span>(1) (가) 또는 (나)를 만족하는 자연수는 몇 개인가요?</span><span>(2) (가)와 (나)를 모두 만족하는 자연수의 합을 구하세요.</span><span>(3) (가)를 만족하는 수 ㄱ과 (나)를 만족하는 수 ㄴ에 대하여 ㄱ+ㄴ의 범위를 ‘이상’과 ‘이하’로 나타내세요.</span></span>${level === 0 ? hint("양 끝을 포함하는지 먼저 확인하고 두 범위의 공통 부분을 찾으세요.") : ""}`;
    const solution = steps([
      ...(level === 2 ? [`㉠은 ${math(`${derived} + 3 = ${aUpperExclusive}`)}입니다.`] : []),
      `(가)는 ${aLower}부터 ${aLast}, (나)는 ${bFirst}부터 ${bUpper}까지입니다. ‘미만’과 ‘초과’의 끝수는 포함하지 않습니다.`,
      `두 범위가 겹치므로 (가) 또는 (나)는 ${aLower}부터 ${bUpper}까지입니다. ${math(`${bUpper} - ${aLower} + 1 = ${unionCount}`)}개입니다.`,
      `두 조건을 모두 만족하는 수는 ${bFirst}부터 ${aLast}까지 ${overlapCount}개입니다. 양 끝의 합을 이용하면 ${math(`(${bFirst} + ${aLast}) × ${overlapCount} ÷ 2 = ${overlapSum}`)}입니다.`,
      `ㄱ+ㄴ의 최솟값은 ${math(`${aLower} + ${bFirst} = ${sumLower}`)}, 최댓값은 ${math(`${aLast} + ${bUpper} = ${sumUpper}`)}입니다. 두 자연수의 범위는 이어져 있어 사이의 모든 합도 가능합니다.`
    ]);
    return { prompt, answer: `(1) ${unionCount}개, (2) ${overlapSum}, (3) ${sumLower} 이상 ${sumUpper} 이하`, solution,
      questionModel: { kind: "two-overlapping-ranges", ...pool, ...(level === 2 ? { derivedUpperBase: derived } : {}) },
      answerModel: { unionCount, overlapFirst: bFirst, overlapLast: aLast, overlapSum, sumLower, sumUpper, allSumsConsecutive: true } };
  }

  function buildTwo(pool, level) {
    const { lower, divisor, count } = pool;
    const first = Math.ceil(lower / divisor) * divisor, last = first + (count - 1) * divisor, next = last + divisor;
    const answers = Array.from({ length: divisor }, (_, index) => last + 1 + index);
    const countText = level === 2 ? `${given(count - 2, "count-base")}개보다 ${given(2, "count-extra")}개 많습니다` : `${given(count, "count") }개입니다`;
    const prompt = `${given(lower, "lower")} 이상 □ 미만인 자연수 가운데 ${given(divisor, "divisor")}로 나누어떨어지는 수는 ${countText}. □에 들어갈 수 있는 자연수를 모두 구하세요.${level === 0 ? hint(`처음으로 조건에 맞는 배수는 ${first}입니다.`) : ""}`;
    const solution = steps([
      ...(level === 2 ? [`배수는 ${math(`${count - 2} + 2 = ${count}`)}개입니다.`] : []),
      `${lower} 이상인 첫 ${divisor}의 배수는 ${first}입니다. 배수를 ${count}개 세면 마지막 배수는 ${math(`${first} + ${divisor} × (${count} - 1) = ${last}`)}입니다.`,
      `그다음 배수는 ${math(`${last} + ${divisor} = ${next}`)}입니다. □는 ${last}보다 커야 마지막 배수를 포함하고, ${next} 이하여야 다음 배수를 포함하지 않습니다.`,
      `따라서 □는 ${answers.join(", ")}입니다. □가 ${last}이면 마지막 배수가 빠지고 ${next + 1}이면 다음 배수가 추가됩니다.`
    ]);
    return { prompt, answer: answers.join(", "), solution,
      questionModel: { kind: "missing-upper-multiple-count", ...pool, firstMultiple: first },
      answerModel: { contract: "set", values: answers, lastMultiple: last, nextMultiple: next } };
  }

  function buildThree(pool, level) {
    const { targetLower, targetUpper } = pool;
    const targetCount = targetUpper - targetLower + 1;
    const maxLower = 99 - targetCount - 1, count = maxLower - 10 + 1;
    check(count > 0, "두 자리 끝수의 쌍이 없습니다.");
    const upperText = level === 2 ? `㉠ 이하이고, ㉠은 ${given(targetLower, "target-lower")}보다 ${given(targetUpper - targetLower, "target-span")} 큰 수` : `${given(targetUpper, "target-upper")} 이하`;
    const prompt = `ㄱ 초과 ㄴ 미만인 자연수의 개수와 ${given(targetLower, "target-lower")} 이상 ${upperText}인 자연수의 개수가 같습니다. ㄱ과 ㄴ이 모두 두 자리 수일 때 가능한 순서쌍 (ㄱ, ㄴ)은 몇 개인가요?${level === 0 ? hint("ㄱ과 ㄴ 사이의 자연수는 ㄴ-ㄱ-1개입니다.") : ""}`;
    const solution = steps([
      ...(level === 2 ? [`㉠은 ${math(`${targetLower} + ${targetUpper - targetLower} = ${targetUpper}`)}입니다.`] : []),
      `${targetLower} 이상 ${targetUpper} 이하인 자연수는 양 끝을 포함해 ${math(`${targetUpper} - ${targetLower} + 1 = ${targetCount}`)}개입니다.`,
      `ㄱ 초과 ㄴ 미만의 개수는 ㄴ-ㄱ-1이므로 ${math(`ㄴ - ㄱ - 1 = ${targetCount}`)}, 곧 ${math(`ㄴ = ㄱ + ${targetCount + 1}`)}입니다.`,
      `ㄱ과 ㄴ은 모두 두 자리여야 하므로 ㄱ은 ${math(`10 ≤ ㄱ ≤ 99 - ${targetCount + 1} = ${maxLower}`)}입니다.`,
      `ㄱ을 ${maxLower - 10 + 1}가지로 고르면 ㄴ은 하나씩 정해집니다. 따라서 ${count}쌍입니다.`
    ]);
    return { prompt, answer: `${count}쌍`, solution,
      questionModel: { kind: "two-digit-endpoint-pairs", ...pool, ...(level === 2 ? { derivedTargetSpan: targetUpper - targetLower } : {}) },
      answerModel: { value: count, targetCount, endpointGap: targetCount + 1, lowerFirst: 10, lowerLast: maxLower } };
  }

  function buildFour(pool, level) {
    const { digits, lowerHundredths, upperHundredths } = pool;
    check(new Set(digits).size === 6 && digits.every(d => Number.isInteger(d) && d >= 0 && d <= 9), "서로 다른 여섯 카드가 필요합니다.");
    const candidates = [];
    for (const integer of digits) for (const tenths of digits) for (const hundredths of digits) {
      if (new Set([integer, tenths, hundredths]).size !== 3) continue;
      // 소수 두 자리 수는 소수 둘째 자리 숫자가 0이 아니다(예: 3.20은 3.2와 같은 소수 한 자리 수).
      if (hundredths === 0) continue;
      const value = 100 * integer + 10 * tenths + hundredths;
      if (value > lowerHundredths && value <= upperHundredths) candidates.push({ integer, tenths, hundredths, value });
    }
    const groups = [...new Set(candidates.map(item => item.integer))].sort((a, b) => a - b).map(integer => ({ integer, count: candidates.filter(item => item.integer === integer).length }));
    const upperText = level === 2 ? `㉠ 이하이고 ㉠은 ${given((upperHundredths - 10) / 100, "upper-base")}보다 ${given("0.1", "upper-extra")} 큰 수` : `${given(upperHundredths / 100, "upper") } 이하`;
    const prompt = `아래 서로 다른 숫자 카드 여섯 장에서 한 번에 카드 세 장을 골라 한 자리에 한 장씩 놓습니다. 같은 카드는 다시 쓸 수 없습니다.<span class="source52-mission-cards" aria-label="숫자 카드 ${digits.join(', ')}">${digits.map(d => `<span class="source52-mission-card">${d}</span>`).join("")}</span>만들 수 있는 소수 두 자리 수 중 ${given(lowerHundredths / 100, "lower")} 초과 ${upperText}인 수는 모두 몇 개인가요?${level === 0 ? hint("정수 부분에 놓을 숫자별로 나누어 세고, 소수 부분의 두 자리는 순서가 있음을 기억하세요.") : ""}`;
    const groupText = groups.map(group => `정수 부분이 ${group.integer}일 때 ${group.count}개`).join(", ");
    const solution = steps([
      ...(level === 2 ? [`㉠은 ${math(`${(upperHundredths - 10) / 100} + 0.1 = ${upperHundredths / 100}`)}입니다.`] : []),
      `숫자 카드는 각각 한 장이므로 정수 부분, 소수 첫째 자리, 소수 둘째 자리에 서로 다른 카드를 놓습니다. 카드의 순서를 바꾸면 다른 소수가 됩니다.`,
      `소수 두 자리 수는 소수 둘째 자리 숫자가 0이 아니어야 하므로 소수 둘째 자리에는 0 카드를 놓지 않습니다.`,
      `${lowerHundredths / 100}보다 크고 ${upperHundredths / 100}보다 작거나 같은지 세 자리 배치마다 확인합니다. 경계의 왼쪽은 제외하고 오른쪽은 포함합니다.`,
      `${groupText}입니다. 정수 부분에 따라 나누어 세면 빠뜨리거나 중복하여 세지 않습니다.`,
      `따라서 ${math(groups.map(g => g.count).join(" + ") + " = " + candidates.length)}개입니다.`
    ]);
    return { prompt, answer: `${candidates.length}개`, solution,
      questionModel: { kind: "distinct-digit-decimals", digits, lowerHundredths, upperHundredths, cardUse: "once", placesAfterDecimal: 2 },
      answerModel: { value: candidates.length, byIntegerPart: groups, strictLower: true, inclusiveUpper: true } };
  }

  function buildFive(pool, level) {
    const { capacityA, busesA, capacityB, busesB } = pool;
    const aLow = capacityA * (busesA - 1) + 1, aHigh = capacityA * busesA;
    const bLow = capacityB * (busesB - 1) + 1, bHigh = capacityB * busesB;
    const lower = Math.max(aLow, bLow), upper = Math.min(aHigh, bHigh);
    check(lower <= upper, "두 버스 조건의 공통 부분이 없습니다.");
    const derived = level === 2 ? busesB - 2 : null;
    const second = level === 2 ? `㉠대이며 ㉠은 ${given(derived, "bus-base")}보다 ${given(2, "bus-extra")}대 많습니다` : `${given(busesB, "buses-b")}대입니다`;
    const prompt = `학생들을 모두 버스에 태우려고 합니다. ${given(capacityA, "capacity-a")}인승 버스가 필요한 최소 수는 ${given(busesA, "buses-a")}대이고, ${given(capacityB, "capacity-b")}인승 버스가 필요한 최소 수는 ${second}. 학생 수의 범위를 ‘초과’와 ‘미만’을 사용해 나타내세요. 운전기사와 선생님의 수는 생각하지 않습니다.${level === 0 ? hint("한 대 적게 썼을 때의 최대 인원보다 학생이 많아야 합니다.") : ""}`;
    const solution = steps([
      ...(level === 2 ? [`㉠은 ${math(`${derived} + 2 = ${busesB}`)}대입니다.`] : []),
      `${capacityA}인승 버스를 최소 ${busesA}대 써야 하므로 ${math(`${capacityA} × ${busesA - 1} = ${aLow - 1}`)}명보다 많고 ${math(`${capacityA} × ${busesA} = ${aHigh}`)}명 이하입니다.`,
      `${capacityB}인승 버스를 최소 ${busesB}대 써야 하므로 ${math(`${capacityB} × ${busesB - 1} = ${bLow - 1}`)}명보다 많고 ${math(`${capacityB} × ${busesB} = ${bHigh}`)}명 이하입니다.`,
      `두 조건의 공통 범위는 ${lower}명부터 ${upper}명까지입니다. ${lower - 1}명은 조건 하나에 필요한 버스가 줄고, ${upper + 1}명은 조건 하나에 더 많은 버스가 필요합니다.`,
      `따라서 학생 수는 ${lower - 1}명 초과 ${upper + 1}명 미만입니다.`
    ]);
    return { prompt, answer: `${lower - 1}명 초과 ${upper + 1}명 미만`, solution,
      questionModel: { kind: "two-minimum-bus-counts", ...pool, ...(level === 2 ? { derivedBusBase: derived } : {}) },
      answerModel: { lower, upper, displayLower: lower - 1, displayUpper: upper + 1, lowerIncluded: false, upperIncluded: false } };
  }

  function buildSix(pool, level) {
    const { total, minimum, maximum } = pool;
    const lower = Math.ceil(total / maximum), upper = Math.floor(total / minimum);
    check(lower <= upper, "사용할 수 있는 상자 수가 없습니다.");
    const totalBase = total - 17;
    const totalText = level === 2 ? `${given(totalBase, "total-base")}개에 ${given(17, "total-extra")}개를 더했습니다` : `${given(total, "total")}개입니다`;
    const prompt = `과일은 모두 ${totalText}. 남김없이 여러 상자에 나누어 담되, 한 상자에 ${given(minimum, "minimum")}개 이상 ${given(maximum, "maximum")}개 이하로 담습니다. 사용할 수 있는 상자 수의 범위를 ‘초과’와 ‘미만’을 사용해 나타내세요.${level === 0 ? hint("상자 수를 가장 적게 하려면 한 상자에 가장 많이 담는 수를 생각하세요.") : ""}`;
    const solution = steps([
      ...(level === 2 ? [`과일은 모두 ${math(`${totalBase} + 17 = ${total}`)}개입니다.`] : []),
      `${lower - 1}상자에는 최대 ${math(`${maximum} × ${lower - 1} = ${maximum * (lower - 1)}`)}개밖에 담지 못합니다. 따라서 최소 ${lower}상자가 필요합니다.`,
      `${upper + 1}상자를 쓰려면 최소 ${math(`${minimum} × ${upper + 1} = ${minimum * (upper + 1)}`)}개가 필요합니다. 따라서 최대 ${upper}상자입니다.`,
      `그 사이의 상자 수에도 고르게 나누어 담으면 한 상자에 ${minimum}개 이상 ${maximum}개 이하가 되므로 모두 가능합니다.`,
      `상자 수는 ${lower}부터 ${upper}까지이므로 ${lower - 1}상자 초과 ${upper + 1}상자 미만입니다.`
    ]);
    return { prompt, answer: `${lower - 1}상자 초과 ${upper + 1}상자 미만`, solution,
      questionModel: { kind: "bounded-box-count", ...pool },
      answerModel: { lower, upper, displayLower: lower - 1, displayUpper: upper + 1, lowerIncluded: false, upperIncluded: false } };
  }

  const builders = { "two-overlapping-ranges": buildOne, "missing-upper-multiple-count": buildTwo, "two-digit-endpoint-pairs": buildThree,
    "distinct-digit-decimals": buildFour, "two-minimum-bus-counts": buildFive, "bounded-box-count": buildSix };
  function getQuestion(sourceItemId, variant = 0, difficultyOffset = 0) {
    const definition = byId.get(sourceItemId);
    check(Boolean(definition), "등록되지 않은 5-2 Mission 원문 항목입니다.");
    check(Number.isSafeInteger(variant) && variant >= 0, "고정 변형 번호가 올바르지 않습니다.");
    check([-1, 0, 1].includes(difficultyOffset), "난이도는 -1, 0, 1이어야 합니다.");
    const poolIndex = variant % 3, level = difficultyOffset + 1;
    const item = builders[definition.kind](definition.pools[poolIndex], level);
    const prompt = `<div class="source52-mission-question" data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-difficulty-offset="${difficultyOffset}" data-level="${level}">${item.prompt}</div>`;
    return freeze({ ...item, prompt, sourceItemId, generator: definition.generatorKey, generationMode: "fixed-verified-pool",
      verifiedPoolIndex: poolIndex, verifiedVariantCount: 3, verifiedVariantTarget: 3, verifiedVariantId: `${sourceItemId}:v${poolIndex}`,
      variantProvenance: "source-structure-variant", resultContract: definition.resultContract, mathematicalContract: definition.resultContract,
      answerVisualRequired: false, answerVisualStatus: "not-required", difficultyDesign: ["intermediate-hint", "source-structure", "derive-one-given-first"][level],
      difficultyOffset, difficultyLevel: level, difficultyRank: level, sourceDifficultyRank: 1, reasoningSteps: [3, 4, 5][level], sourceStepCount: 4,
      difficultyStepDelta: [-1, 0, 1][level], sourceStructurePreserved: true,
      sourceEvidenceRef: "source-memory:hs-elementary.unit.5-2-1.e1-missions-direct-solutions-20261018",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-enumeration-user-authorized" });
  }
  function resolve(type) {
    if (!type || typeof type !== "object") return null;
    const definition = byId.get(type.sourceItemId);
    return definition && type.id === definition.sourceItemId && type.generatorKey === definition.generatorKey ? definition : null;
  }
  function belongsToModule(type) { return Boolean(type && (byId.has(type.id) || byId.has(type.sourceItemId) || ownedKeys.has(type.generatorKey))); }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52RangeMissionsInstalled) return true;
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
    Object.defineProperty(api, "__source52RangeMissionsInstalled", { value: true });
    return true;
  }
  return freeze({ definitions, sourceItemIds: freeze(definitions.map(item => item.sourceItemId)), getQuestion, install,
    registrationOnly: true, publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
    answerVerification: "independent-enumeration-user-authorized" });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_ROUNDING_E2 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const number = value => Number(value).toLocaleString("en-US");
  const round = (value, unit) => Math.floor(value / unit + 0.5) * unit;
  const ceil = (value, unit) => Math.ceil(value / unit) * unit;
  const floor = (value, unit) => Math.floor(value / unit) * unit;
  const equation = value => `<span class="math-inline-expression">${esc(value)}</span>`;
  const item = (kind, prompt, answer, solution, model) => ({
    prompt: `<div class="source52-range-question source52-rounding-question" data-source-kind="${kind}">${prompt}</div>`,
    answer: String(answer), solution: `<div class="source52-range-solution source52-rounding-solution">${solution}</div>`,
    questionModel: model, answerModel: { value: String(answer) },
    answerVisualRequired: false, answerVisualStatus: "not-required"
  });

  const ids = [
    "5-2-u1-e2-exploration",
    "5-2-u1-e2-example-2-1",
    "5-2-u1-e2-example-2-2",
    "5-2-u1-e2-example-2-3"
  ];
  const keys = ["source52RoundingExploration2", "source52RoundingExample21", "source52RoundingExample22", "source52RoundingExample23"];
  const difficultyDesigns = [
    ["place-value-hint", "direct-rounding", "explain-each-place-value"],
    ["place-value-hint", "compare-each-result", "show-each-rounding-result"],
    ["rounding-steps-given", "compare-two-sums", "compare-rounded-parts-and-whole"],
    ["place-value-hint", "two-condition-filter", "intersect-two-condition-filters"]
  ];
  const pools = [
    [194638, 527491, 863752],
    [[18209, 29064, 41325, 67472], [23521, 36483, 51768, 82344], [14209, 37654, 51829, 78462]],
    [[4262234, 5303782], [3164235, 4723012], [5281437, 3644278]],
    [[1742, 3144, 4664, 5878, 6939], [2132, 3455, 5813, 7264, 9188], [1954, 2534, 3744, 6248, 8841]]
  ];

  function build(index, poolIndex, level) {
    if (index === 0) {
      const value = pools[index][poolIndex] + level * 17;
      const raised = ceil(value, 100), dropped = floor(value, 1000), nearest = round(value, 10000);
      const answer = `${number(raised)}, ${number(dropped)}, ${number(nearest)}`;
      const difficultyText = level === 0 ? "올림은 지정한 자리보다 작은 수가 남으면 다음 단위로 올리고, 반올림은 바로 오른쪽 숫자를 살펴보세요." : level === 2 ? "각 방법으로 나타낸 수를 먼저 적고, 지정한 자리보다 작은 숫자가 어떻게 처리되는지 설명하세요." : "";
      const prompt = `${number(value)}를 (1) 올림하여 백의 자리까지, (2) 버림하여 천의 자리까지, (3) 반올림하여 만의 자리까지 각각 나타내세요.${difficultyText ? ` <p class=\"source52-rounding-hint\">도움말: ${difficultyText}</p>` : ""}`;
      const solution = `올림은 지정한 자리보다 작은 숫자가 남으면 다음 단위로 올립니다. 따라서 (1)은 ${equation(`${number(value)} → ${number(raised)}`)}입니다. 버림은 작은 자리를 없애므로 (2)는 ${equation(`${number(value)} → ${number(dropped)}`)}입니다. 만의 자리에서 반올림할 때 천의 자리 숫자는 ${Math.floor(value / 1000) % 10}이므로 (3)은 ${equation(`${number(value)} → ${number(nearest)}`)}입니다. 답은 차례로 ${answer}입니다.`;
      return item("rounding-operations", prompt, answer, solution, { value, raised, dropped, nearest });
    }
    if (index === 1) {
      const candidates = pools[index][poolIndex];
      const valid = candidates.filter(value => ceil(value, 100) === round(value, 100));
      if (valid.length !== 2) throw new Error("5-2 rounding Example 2-1 pool must have exactly two answers");
      const labels = ["㉠", "㉡", "㉢", "㉣"];
      const answer = valid.map(value => labels[candidates.indexOf(value)]).join(", ");
      const difficultyText = level === 0 ? "백의 자리까지 어림할 때는 십의 자리 숫자를 먼저 살펴보세요." : level === 2 ? "각 수의 두 결과를 계산해 표처럼 비교한 다음, 같은 기호를 모두 쓰세요." : "";
      const prompt = `다음 수 중에서 올림하여 백의 자리까지 나타낸 수와 반올림하여 백의 자리까지 나타낸 수가 같은 것을 모두 찾아 기호로 쓰세요.${candidates.map((value, position) => `${["㉠", "㉡", "㉢", "㉣"][position]} ${number(value)}`).join("　")}${difficultyText ? `<p class=\"source52-rounding-hint\">도움말: ${difficultyText}</p>` : ""}`;
      const solution = candidates.map((value, position) => `${labels[position]} ${number(value)}: 올림하면 ${number(ceil(value, 100))}, 반올림하면 ${number(round(value, 100))}${valid.includes(value) ? "으로 같습니다" : "으로 다릅니다"}`).join(". ");
      return item("rounding-equal-results", prompt, answer, `${solution}. 따라서 답은 ${answer}입니다.`, { candidates, roundedUp: candidates.map(value => ceil(value, 100)), rounded: candidates.map(value => round(value, 100)), valid });
    }
    if (index === 2) {
      const [male, female] = pools[index][poolIndex].map(value => value + level * 113);
      const floors = [floor(male, 10000), floor(female, 10000)];
      const ceils = [ceil(male, 10000), ceil(female, 10000)];
      const roundedEach = [round(male, 10000), round(female, 10000)];
      const actualTotal = male + female;
      const roundedTotal = round(actualTotal, 10000);
      const first = Math.abs(ceils[0] + ceils[1] - floors[0] - floors[1]);
      const second = Math.abs(roundedEach[0] + roundedEach[1] - roundedTotal);
      const answer = `${number(first)}명, ${number(second)}명`;
      const prompt = `어느 도시의 가상 인구 자료입니다. 남자 인구는 ${number(male)}명, 여자 인구는 ${number(female)}명입니다. (1) 두 수를 각각 버림하여 만의 자리까지 나타내어 더한 값과, 각각 올림하여 만의 자리까지 나타내어 더한 값의 차를 구하세요. (2) 두 수를 각각 반올림하여 만의 자리까지 나타낸 뒤 더한 값과, 두 수의 합을 반올림하여 만의 자리까지 나타낸 값의 차를 구하세요.`;
      const solution = `(1) 버림한 합은 ${equation(`${number(floors[0])} + ${number(floors[1])} = ${number(floors[0] + floors[1])}`)}이고, 올림한 합은 ${equation(`${number(ceils[0])} + ${number(ceils[1])} = ${number(ceils[0] + ceils[1])}`)}입니다. 차는 ${number(first)}명입니다. (2) 각각 반올림한 합은 ${equation(`${number(roundedEach[0])} + ${number(roundedEach[1])} = ${number(roundedEach[0] + roundedEach[1])}`)}입니다. 실제 합 ${number(actualTotal)}명을 반올림하면 ${number(roundedTotal)}명이므로 두 값의 차는 ${number(second)}명입니다.`;
      return item("rounding-sum-comparison", prompt, answer, solution, { male, female, floors, ceils, roundedEach, actualTotal, roundedTotal, first, second });
    }
    if (index === 3) {
      const candidates = pools[index][poolIndex];
      const valid = candidates.filter(value => ceil(value, 10) !== round(value, 10) && floor(value, 100) !== round(value, 100));
      if (valid.length !== 1) throw new Error("5-2 rounding Example 2-2 pool must have exactly one answer");
      const answer = number(valid[0]);
      const difficultyText = level === 0 ? "십의 자리 조건은 일의 자리 숫자를, 백의 자리 조건은 십의 자리 숫자를 먼저 살펴보세요." : level === 2 ? "첫째 조건을 만족하는 후보와 둘째 조건을 만족하는 후보를 각각 찾은 뒤 공통인 수를 확인하세요." : "";
      const prompt = `다음 수 중에서 두 조건을 모두 만족하는 수를 구하세요. ${candidates.map(number).join(", ")}<ol><li>올림하여 십의 자리까지 나타낸 수와 반올림하여 십의 자리까지 나타낸 수가 다릅니다.</li><li>버림하여 백의 자리까지 나타낸 수와 반올림하여 백의 자리까지 나타낸 수가 다릅니다.</li></ol>${difficultyText ? `<p class=\"source52-rounding-hint\">도움말: ${difficultyText}</p>` : ""}`;
      const tests = candidates.map(value => ({ value, tens: ceil(value, 10) !== round(value, 10), hundreds: floor(value, 100) !== round(value, 100) }));
      const firstMatches = tests.filter(test => test.tens).map(test => number(test.value)).join(", ");
      const secondMatches = tests.filter(test => test.hundreds).map(test => number(test.value)).join(", ");
      const solution = `십의 자리 조건을 만족하는 수는 ${firstMatches}이고, 백의 자리 조건을 만족하는 수는 ${secondMatches}입니다. 두 목록에 모두 있는 수는 ${answer}입니다. ${answer}의 십의 자리 올림은 ${number(ceil(valid[0], 10))}, 반올림은 ${number(round(valid[0], 10))}이고, 백의 자리 버림은 ${number(floor(valid[0], 100))}, 반올림은 ${number(round(valid[0], 100))}입니다.`;
      return item("rounding-condition-value", prompt, answer, solution, { candidates, tests, valid });
    }
    throw new Error("Unknown Grade 5-2 rounding source item");
  }

  function getQuestion(sourceItemId, variant = 0, difficultyOffset = 0) {
    const index = ids.indexOf(sourceItemId);
    if (index < 0 || !Number.isSafeInteger(variant) || variant < 0 || ![-1, 0, 1].includes(difficultyOffset)) return null;
    const poolIndex = variant % 3, level = difficultyOffset + 1;
    const result = build(index, poolIndex, level);
    return Object.freeze({ ...result,
      prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${difficultyOffset}" data-level="${level}">${result.prompt}</div>`,
      sourceItemId, generator: keys[index], generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex,
      verifiedVariantCount: 3, verifiedVariantTarget: 3, verifiedVariantId: `${sourceItemId}:v${poolIndex}`,
      variantProvenance: "source-structure-variant", difficultyOffset, difficultyLevel: level, difficultyRank: level,
      sourceDifficultyRank: 1, difficultyDesign: difficultyDesigns[index][level], reasoningSteps: level + 2,
      sourceStepCount: 3, difficultyStepDelta: level - 1,
      sourceStructurePreserved: true, sourceEvidenceRef: "source-memory:hs-elementary.unit.5-2-1.e2-direct-review-20261019",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized" });
  }

  const definitions = ids.map((sourceItemId, index) => Object.freeze({ sourceItemId, generatorKey: keys[index], poolCount: 3, kind: ["rounding-operations", "rounding-equal-results", "rounding-sum-comparison", "rounding-condition-value"][index] }));
  const byId = new Map(definitions.map(definition => [definition.sourceItemId, definition]));
  const ownedKeys = new Set(keys);
  function resolve(type) {
    if (!type || typeof type !== "object") return null;
    const definition = byId.get(type.sourceItemId);
    return definition && type.id === definition.sourceItemId && type.generatorKey === definition.generatorKey ? definition : null;
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52RoundingE2Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const belongs = type => Boolean(type && (byId.has(type.id) || byId.has(type.sourceItemId) || ownedKeys.has(type.generatorKey)));
    api.generatorKey = type => {
      if (!belongs(type)) return previousKey(type);
      const definition = resolve(type);
      return definition && type.reviewLocked === false && type.sourceVerified === true ? definition.generatorKey : "";
    };
    api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
      if (!belongs(type)) return previousGenerate(type, levelRank, difficultyOffset, seed, variant);
      const definition = resolve(type);
      return definition && type.reviewLocked === false && type.sourceVerified === true
        ? getQuestion(definition.sourceItemId, variant, difficultyOffset ?? 0) : null;
    };
    if (Array.isArray(api.names)) for (const key of keys) if (!api.names.includes(key)) api.names.push(key);
    Object.defineProperty(api, "__source52RoundingE2Installed", { value: true });
    return true;
  }

  return Object.freeze({ ids, keys, pools, definitions, getQuestion, resolve, install, publisherKeyVerified: false, answerVerification: "independent-calculation-user-authorized" });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_ROUNDING_MISSIONS = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const esc = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = value => Number(value).toLocaleString("en-US");
  const hasKoreanNumberBatchim = value => [0, 1, 3, 6, 7, 8].includes(Number(String(Math.abs(value)).replace(/\D/g, "").slice(-1)));
  const particle = (value, withoutBatchim, withBatchim) => hasKoreanNumberBatchim(value) ? withBatchim : withoutBatchim;
  const ceil = (n, unit) => Math.ceil(n / unit) * unit;
  const floor = (n, unit) => Math.floor(n / unit) * unit;
  const round = (n, unit) => Math.floor(n / unit + 0.5) * unit;
  const eq = value => `<span class="math-inline-expression">${esc(value)}</span>`;
  const ids = [1, 2, 3, 4, 5, 6].map(n => `5-2-u1-e2-mission-${n}`);
  const keys = ["source52RoundingMissionOne", "source52RoundingMissionTwo", "source52RoundingMissionThree", "source52RoundingMissionFour", "source52RoundingMissionFive", "source52RoundingMissionSix"];
  const pools = Object.freeze([
    Object.freeze([[5832, 8417], [6300, 9076], [2699, 4501]].map(Object.freeze)),
    Object.freeze([[83642, 246718], [59239, 184500], [67300, 328091]].map(Object.freeze)),
    Object.freeze([
      Object.freeze({ target: 400000, digits: Object.freeze([0, 9, 3, 8, 2, 4]) }),
      Object.freeze({ target: 400000, digits: Object.freeze([0, 6, 3, 8, 2, 4]) }),
      Object.freeze({ target: 600000, digits: Object.freeze([0, 7, 5, 9, 1, 6]) })
    ]),
    Object.freeze([728164, 391257, 604238]),
    Object.freeze([[3, 10], [4, 100], [5, 1000]].map(Object.freeze)),
    Object.freeze([[3, 10, 100], [4, 100, 1000], [5, 1000, 10000]].map(Object.freeze))
  ]);
  const hints = [
    ["수를 10, 100, 1000씩 묶어 표의 빈칸을 채워 보세요.", "각 자리의 작은 숫자가 남는지 확인하고, 표를 차례대로 완성하세요.", "올림한 수를 쓰고, 각 결과에서 원래 수보다 얼마나 커졌는지도 살펴보세요."],
    ["두 어림값을 각각 구한 다음, 큰 값에서 작은 값을 빼세요.", "각 소문항에서 올림 결과와 반올림 결과를 나란히 적어 비교하세요.", "두 결과의 순서가 바뀌어도 차는 음수가 되지 않도록 계산하세요."],
    ["목표보다 작은 수와 큰 수에서 각각 가장 가까운 수를 찾아 비교하세요.", "첫 자리에 0을 놓을 수 없고, 카드 한 장은 한 번만 쓸 수 있습니다.", "가장 가까운 수를 먼저 정한 뒤, 그 수를 천의 자리까지 반올림하세요."],
    ["천의 자리까지 버림한 수와 반올림한 수를 각각 써서 비교하세요.", "빈칸에 0부터 9까지 넣고 두 결과가 같은지 확인하세요.", "버림과 반올림이 같아지려면 뒤의 세 자리에서 반올림해 올릴 수 없어야 합니다."],
    ["올림과 버림의 결과가 같아지는 수를 먼저 찾아보세요.", "반올림도 같은 수가 되려면 어느 자리에서 올림이 일어나지 않아야 할까요?", "세 방법의 결과가 같으려면 해당 자리의 배수인 수만 남습니다. 범위의 양 끝을 확인하세요."],
    ["십의 자리(또는 그보다 큰 자리)까지 올림한 결과와 반올림한 결과를 비교하세요.", "두 번째 조건에서는 더 큰 자리의 올림과 반올림 결과가 달라져야 합니다.", "두 조건을 각각 만족하는 끝자리 범위를 정한 뒤, 전체 자연수에서 전수 확인하세요."]
  ];

  function nearestUsingCards(digits, target) {
    const candidates = [];
    function visit(prefix, rest) {
      if (!rest.length) { if (prefix[0] !== 0) candidates.push(Number(prefix.join(""))); return; }
      for (let i = 0; i < rest.length; i++) visit([...prefix, rest[i]], [...rest.slice(0, i), ...rest.slice(i + 1)]);
    }
    visit([], [...digits]);
    const distances = candidates.map(value => [value, Math.abs(value - target)]);
    const min = Math.min(...distances.map(([, distance]) => distance));
    const winners = distances.filter(([, distance]) => distance === min).map(([value]) => value);
    if (winners.length !== 1) throw new Error("Mission 3 pool must have one uniquely nearest number");
    return { candidates, winners, minDistance: min };
  }

  function build(index, poolIndex, level) {
    const help = level === 0 ? `<p class="source52-rounding-hint">도움말: ${hints[index][0]}</p>` : level === 2 ? `<p class="source52-rounding-hint">풀이 순서: ${hints[index][2]}</p>` : "";
    if (index === 0) {
      const values = pools[0][poolIndex];
      const units = [10, 100, 1000];
      const answers = values.map(value => units.map(unit => ceil(value, unit)));
      const table = `<table class="source52-rounding-table"><thead><tr><th>수</th><th>십의 자리</th><th>백의 자리</th><th>천의 자리</th></tr></thead><tbody>${values.map((value, row) => `<tr><th>${fmt(value)}</th>${answers[row].map((_, col) => `<td><span class="source52-rounding-blank" aria-label="빈칸"></span></td>`).join("")}</tr>`).join("")}</tbody></table>`;
      const answerVisual = `<table class="source52-rounding-table" aria-label="완성한 올림 표"><thead><tr><th>수</th><th>십의 자리</th><th>백의 자리</th><th>천의 자리</th></tr></thead><tbody>${values.map((value, row) => `<tr><th>${fmt(value)}</th>${answers[row].map(result => `<td>${fmt(result)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      const solution = values.map((value, row) => `${fmt(value)}${particle(value, "는", "은")} ${eq(`${fmt(ceil(value, 10))}`)}(십의 자리), ${eq(`${fmt(ceil(value, 100))}`)}(백의 자리), ${eq(`${fmt(ceil(value, 1000))}`)}(천의 자리)까지 올림합니다.`).join("<br>");
      const answer = answers.flat().map(fmt).join(", ");
      return { prompt: `다음 수를 올림하여 표에 주어진 자리까지 나타내세요.${table}${help}`, answer, solution: `${solution}<p>표에 쓰는 답은 차례로 ${answer}입니다.</p>`, questionModel: { values, units }, answerModel: { values: answers }, answerVisual };
    }
    if (index === 1) {
      const values = pools[1][poolIndex];
      const details = values.map(value => ({ value, up: ceil(value, 100), nearest: round(value, 1000) }));
      const differences = details.map(x => Math.abs(x.up - x.nearest));
      const answer = differences.map(n => `${fmt(n)}`).join(", ");
      const solution = details.map((x, i) => `(${i + 1}) ${fmt(x.value)}${particle(x.value, "를", "을")} 백의 자리까지 올림하면 ${fmt(x.up)}, 천의 자리까지 반올림하면 ${fmt(x.nearest)}입니다. 두 수의 차는 ${eq(`${fmt(Math.max(x.up, x.nearest))} − ${fmt(Math.min(x.up, x.nearest))} = ${fmt(differences[i])}`)}입니다.`).join("<br>");
      const prompt = `다음 수를 올림하여 백의 자리까지 나타낸 수와 반올림하여 천의 자리까지 나타낸 수의 차를 구하세요.<ol>${values.map((v, i) => `<li>${fmt(v)}</li>`).join("")}</ol>${help}`;
      return { prompt, answer, solution: `${solution}<p>답은 차례로 ${answer}입니다.</p>`, questionModel: { values, roundedUp: details.map(x => x.up), roundedToThousand: details.map(x => x.nearest) }, answerModel: { differences } };
    }
    if (index === 2) {
      const { target, digits } = pools[2][poolIndex];
      const { winners, minDistance } = nearestUsingCards(digits, target);
      const selected = winners[0];
      const below = Math.max(...nearestUsingCards(digits, target).candidates.filter(n => n < target));
      const above = Math.min(...nearestUsingCards(digits, target).candidates.filter(n => n > target));
      const belowDistance = target - below, aboveDistance = above - target;
      const rounded = round(selected, 1000);
      const cards = `<div class="source52-rounding-cards" role="img" aria-label="수 카드 ${digits.join(", ")}">${digits.map(n => `<span class="digit-card">${n}</span>`).join("")}</div>`;
      const prompt = `다음 수 카드를 한 번씩 모두 사용하여 만들 수 있는 여섯 자리 수 중에서 ${fmt(target)}에 가장 가까운 수를 반올림하여 천의 자리까지 나타내세요.${cards}${help}`;
      const solution = `${fmt(target)}보다 작은 수 중 가장 큰 수는 ${fmt(below)}이고 차는 ${fmt(belowDistance)}입니다. ${fmt(target)}보다 큰 수 중 가장 작은 수는 ${fmt(above)}이고 차는 ${fmt(aboveDistance)}입니다. ${minDistance === belowDistance ? `작은 쪽이 더 가까우므로 ${fmt(selected)}${particle(selected, "를", "을")} 고릅니다.` : `큰 쪽이 더 가까우므로 ${fmt(selected)}${particle(selected, "를", "을")} 고릅니다.`} ${fmt(selected)}${particle(selected, "를", "을")} 천의 자리까지 반올림하면 ${eq(`${fmt(selected)} → ${fmt(rounded)}`)}입니다.`;
      return { prompt, answer: fmt(rounded), solution, questionModel: { target, digits, selected, rounded }, answerModel: { selected, rounded } };
    }
    if (index === 3) {
      const value = pools[3][poolIndex];
      const prefix = Math.floor(value / 1000);
      const suffix = value % 100;
      const answers = [];
      for (let digit = 0; digit <= 9; digit++) {
        const candidate = prefix * 1000 + digit * 100 + suffix;
        if (floor(candidate, 1000) === round(candidate, 1000)) answers.push(digit);
      }
      const displayed = `${prefix}□${String(suffix).padStart(2, "0")}`;
      const answer = answers.join(", ");
      const rows = Array.from({ length: 10 }, (_, digit) => {
        const candidate = prefix * 1000 + digit * 100 + suffix;
        return { digit, candidate, down: floor(candidate, 1000), nearest: round(candidate, 1000), matches: floor(candidate, 1000) === round(candidate, 1000) };
      });
      const prompt = `다음 여섯 자리 수를 버림, 반올림하여 각각 천의 자리까지 나타낸 수는 같습니다. ${displayed}의 □ 안에 들어갈 수 있는 숫자를 모두 쓰세요.${help}`;
      const solution = `천의 자리까지 버림한 수와 반올림한 수가 같으려면 천의 자리보다 작은 세 자리 부분이 ${fmt(500)}보다 작아야 합니다. ${fmt(suffix)}를 고정하고 백의 자리 숫자를 0부터 9까지 확인하면 가능한 숫자는 ${answer}입니다. ${rows.filter(row => row.matches).map(row => `${row.digit}${particle(row.digit, "를", "을")} 넣으면 ${fmt(row.candidate)} → 버림 ${fmt(row.down)}, 반올림 ${fmt(row.nearest)}입니다.`).join(" ")} 5부터 9까지 넣으면 천의 자리보다 작은 세 자리 부분이 ${fmt(500)} 이상이 되어 반올림 결과가 버림 결과보다 커집니다. 따라서 답은 ${answer}입니다.`;
      return { prompt, answer, solution, questionModel: { prefix, suffix, displayed }, answerModel: { digits: answers } };
    }
    if (index === 4) {
      const [digitLength, unit] = pools[4][poolIndex];
      const lower = 10 ** (digitLength - 1), upper = 10 ** digitLength - 1;
      const matching = [];
      for (let n = lower; n <= upper; n++) if (ceil(n, unit) === floor(n, unit) && floor(n, unit) === round(n, unit)) matching.push(n);
      const first = Math.ceil(lower / unit) * unit, last = Math.floor(upper / unit) * unit;
      const answer = fmt(matching.length);
      const place = unit === 10 ? "십" : unit === 100 ? "백" : "천";
      const prompt = `${digitLength}자리 자연수 중에서 올림, 버림, 반올림의 어떠한 방법으로 어림하여 ${place}의 자리까지 나타내어도 같은 수가 되는 것은 모두 몇 개인가요?${help}`;
      const solution = `올림과 버림의 결과가 같으려면 원래 수가 ${fmt(unit)}의 배수여야 합니다. 이 수는 ${fmt(first)}부터 ${fmt(last)}까지 ${fmt(unit)}씩 증가합니다. 개수는 (${fmt(last)} − ${fmt(first)}) ÷ ${fmt(unit)} + 1 = ${answer}입니다. 이 수들은 이미 ${place}의 자리까지 정확한 수이므로 반올림 결과도 같습니다.`;
      return { prompt, answer, solution, questionModel: { digitLength, unit, lower, upper }, answerModel: { count: matching.length, first, last }, auditModel: { matchingCount: matching.length } };
    }
    if (index === 5) {
      const [digitLength, smallUnit, largeUnit] = pools[5][poolIndex];
      const lower = 10 ** (digitLength - 1), upper = 10 ** digitLength - 1;
      let count = 0;
      for (let n = lower; n <= upper; n++) if (ceil(n, smallUnit) === round(n, smallUnit) && ceil(n, largeUnit) !== round(n, largeUnit)) count++;
      const smallPlace = smallUnit === 10 ? "십" : smallUnit === 100 ? "백" : "천";
      const largePlace = largeUnit === 100 ? "백" : largeUnit === 1000 ? "천" : "만";
      const prompt = `다음 조건을 모두 만족하는 ${digitLength}자리 자연수는 몇 개인가요?<ol><li>올림하여 ${smallPlace}의 자리까지 나타낸 수와 반올림하여 ${smallPlace}의 자리까지 나타낸 수는 같습니다.</li><li>올림하여 ${largePlace}의 자리까지 나타낸 수와 반올림하여 ${largePlace}의 자리까지 나타낸 수는 다릅니다.</li></ol>${help}`;
      const half = Math.floor(smallUnit / 2);
      const countPerBlock = 5 * half + 4;
      const blockCount = 9;
      const answer = fmt(count);
      const solution = `먼저 ${fmt(smallUnit)}씩 묶어 봅니다. 첫째 조건을 만족하려면 각 묶음에서 나머지가 0 또는 ${fmt(Math.ceil(smallUnit / 2))} 이상이어야 합니다. 큰 자리(${fmt(largeUnit)})에서 올림과 반올림이 달라지는 부분은 큰 자리 묶음의 나머지가 1부터 ${fmt(5 * smallUnit - 1)}까지인 구간입니다. 이 구간은 첫 부분 구간 하나와 뒤이은 네 구간, 모두 다섯 개의 작은 자리 단위 구간으로 나뉩니다. 첫 부분 구간에서는 ${fmt(half)}개, 나머지 네 구간에서는 각각 ${fmt(half + 1)}개가 첫째 조건도 만족하므로 큰 자리 묶음 하나마다 ${fmt(half)} + ${fmt(half + 1)} × 4 = ${fmt(countPerBlock)}개입니다. ${digitLength}자리 범위에는 이런 큰 자리 묶음이 ${fmt(blockCount)}개 있으므로 ${fmt(countPerBlock)} × ${fmt(blockCount)} = ${answer}개입니다.`;
      return { prompt, answer, solution, questionModel: { digitLength, smallUnit, largeUnit, lower, upper }, answerModel: { count } };
    }
    throw new Error("Unknown Grade 5-2 rounding mission");
  }

  function getQuestion(sourceItemId, variant = 0, difficultyOffset = 0) {
    const index = ids.indexOf(sourceItemId);
    if (index < 0 || !Number.isSafeInteger(variant) || variant < 0 || ![-1, 0, 1].includes(difficultyOffset)) return null;
    const poolIndex = variant % 3;
    const result = build(index, poolIndex, difficultyOffset + 1);
    return Object.freeze({ ...result,
      prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${difficultyOffset}">${result.prompt}</div>`,
      sourceItemId, generator: keys[index], generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex,
      verifiedVariantCount: 3, verifiedVariantTarget: 3, verifiedVariantId: `${sourceItemId}:v${poolIndex}`,
      variantProvenance: "source-structure-variant", difficultyOffset, difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceDifficultyRank: 1, difficultyDesign: ["worked-place-value-hint", "direct-solve", "compare-and-justify"][difficultyOffset + 1],
      reasoningSteps: difficultyOffset + 3, sourceStepCount: 3, difficultyStepDelta: difficultyOffset,
      sourceStructurePreserved: true, sourceEvidenceRef: "source-memory:hs-elementary.unit.5-2-1.e2-direct-review-20261019",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-enumeration-user-authorized",
      answerVisualRequired: index === 0, answerVisualStatus: index === 0 ? "verified" : "not-required" });
  }

  const definitions = ids.map((sourceItemId, index) => Object.freeze({ sourceItemId, generatorKey: keys[index], poolCount: 3, kind: ["rounding-ceil-table", "rounding-difference", "rounding-nearest-card-number", "rounding-digit-set", "rounding-common-estimate-count", "rounding-adjacent-place-count"][index] }));
  const byId = new Map(definitions.map(x => [x.sourceItemId, x]));
  const ownedKeys = new Set(keys);
  function resolve(type) { const d = type && byId.get(type.sourceItemId); return d && type.id === d.sourceItemId && type.generatorKey === d.generatorKey ? d : null; }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52RoundingMissionsInstalled) return true;
    const prevKey = api.generatorKey.bind(api), prevGenerate = api.generate.bind(api);
    const belongs = t => Boolean(t && (byId.has(t.id) || byId.has(t.sourceItemId) || ownedKeys.has(t.generatorKey)));
    api.generatorKey = t => { if (!belongs(t)) return prevKey(t); const d = resolve(t); return d && t.reviewLocked === false && t.sourceVerified === true ? d.generatorKey : ""; };
    api.generate = (t, rank, offset, seed, variant = 0) => { if (!belongs(t)) return prevGenerate(t, rank, offset, seed, variant); const d = resolve(t); return d && t.reviewLocked === false && t.sourceVerified === true ? getQuestion(d.sourceItemId, variant, offset ?? 0) : null; };
    if (Array.isArray(api.names)) for (const key of keys) if (!api.names.includes(key)) api.names.push(key);
    Object.defineProperty(api, "__source52RoundingMissionsInstalled", { value: true });
    return true;
  }
  return Object.freeze({ ids, keys, pools, definitions, getQuestion, resolve, install, nearestUsingCards,
    publisherKeyVerified: false, answerVerification: "independent-enumeration-user-authorized" });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_ROUNDING_APPLICATION_E3 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const ids = [
    "5-2-u1-e3-exploration-round-up",
    "5-2-u1-e3-exploration-round-down",
    "5-2-u1-e3-exploration-round-nearest"
  ];
  const keys = [
    "source52ApplicationExplorationRoundUp",
    "source52ApplicationExplorationRoundDown",
    "source52ApplicationExplorationRoundNearest"
  ];
  const kinds = ["round-up-to-thousands", "round-down-to-tens", "round-to-nearest-tenth"];
  const difficultyDesigns = [
    ["find-next-thousand", "apply-ceiling", "explain-place-value-ceiling"],
    ["remove-ones", "apply-floor", "explain-place-value-floor"],
    ["inspect-hundredths", "apply-nearest-tenth", "explain-decimal-rounding"]
  ];
  // Values are synthetic source-structure variants; the printed source numbers stay in private QA evidence.
  const pools = [
    [23481, 75813, 99908],
    [578, 2461, 8095],
    [3758, 6424, 8995]
  ];
  const levelDeltas = [13, 7, 3];
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const fmt = value => Number(value).toLocaleString("en-US");
  const formatHundredths = value => `${Math.floor(value / 100)}.${String(value % 100).padStart(2, "0")}`;
  const formatTenths = value => `${Math.floor(value / 100)}.${Math.floor(value / 10) % 10}`;
  const hint = (index, value) => [
    `천의 자리보다 작은 자리의 수가 남아 있으면, 그다음 천 단위로 올립니다. ${fmt(value)}에서 천의 자리 아래를 살펴보세요.`,
    `십의 자리 아래를 없애고, 십의 자리보다 작은 수는 남기지 않습니다.`,
    `소수 첫째 자리까지 반올림할 때는 소수 둘째 자리 숫자를 확인하세요.`
  ][index];
  const equation = value => `<span class="math-inline-expression">${esc(value)}</span>`;
  const item = (kind, prompt, answer, solution, questionModel, answerModel) => ({
    prompt: `<div class="source52-range-question source52-rounding-question" data-source-kind="${kind}">${prompt}</div>`,
    answer,
    solution: `<div class="source52-range-solution source52-rounding-solution">${solution}</div>`,
    questionModel,
    answerModel,
    answerVisualRequired: false,
    answerVisualStatus: "not-required"
  });

  function build(index, poolIndex, level) {
    const sourceValue = pools[index][poolIndex] + level * levelDeltas[index];
    const support = level === 0 ? `<p class="source52-rounding-hint">도움말: ${hint(index, sourceValue)}</p>` : "";
    const explanationRequest = level === 2 ? " 풀이에 어떤 자리를 확인했는지도 적으세요." : "";
    if (index === 0) {
      const answerValue = Math.ceil(sourceValue / 1000) * 1000;
      const remainder = sourceValue % 1000;
      const prompt = `${fmt(sourceValue)}를 올림하여 천의 자리까지 나타내세요.${explanationRequest}${support}`;
      const solution = remainder === 0
        ? `${equation(`${fmt(sourceValue)} ÷ 1,000 = ${sourceValue / 1000}`)}이므로 이미 천의 자리까지 나타낸 수입니다. 올림해도 ${equation(fmt(answerValue))}입니다.`
        : `천의 자리보다 작은 자리에는 ${equation(fmt(remainder))}이 남습니다. 올림하면 다음 천 단위로 가므로 ${equation(`${fmt(sourceValue)} → ${fmt(answerValue)}`)}입니다. 답은 ${equation(fmt(answerValue))}입니다.`;
      return item(kinds[index], prompt, fmt(answerValue), solution,
        { kind: kinds[index], value: sourceValue, unit: 1000, remainder },
        { value: fmt(answerValue), unit: 1000, operation: "ceiling" });
    }
    if (index === 1) {
      const answerValue = Math.floor(sourceValue / 10) * 10;
      const remainder = sourceValue % 10;
      const prompt = `${fmt(sourceValue)}를 버림하여 십의 자리까지 나타내세요.${explanationRequest}${support}`;
      const solution = `일의 자리 숫자 ${remainder}를 버리고 십의 자리 아래를 없앱니다. ${equation(`${fmt(sourceValue)} → ${fmt(answerValue)}`)}이므로 답은 ${equation(fmt(answerValue))}입니다.`;
      return item(kinds[index], prompt, fmt(answerValue), solution,
        { kind: kinds[index], value: sourceValue, unit: 10, remainder },
        { value: fmt(answerValue), unit: 10, operation: "floor" });
    }
    const answerHundredths = Math.floor((sourceValue + 5) / 10) * 10;
    const answerValue = formatTenths(answerHundredths);
    const hundredthsDigit = sourceValue % 10;
    const prompt = `${formatHundredths(sourceValue)}를 반올림하여 소수 첫째 자리까지 나타내세요.${explanationRequest}${support}`;
    const solution = `소수 둘째 자리 숫자는 ${hundredthsDigit}입니다. ${hundredthsDigit >= 5 ? "5 이상이므로 소수 첫째 자리에서 1을 올립니다" : "5보다 작으므로 소수 첫째 자리 숫자를 그대로 둡니다"}. ${equation(`${formatHundredths(sourceValue)} → ${answerValue}`)}이므로 답은 ${equation(answerValue)}입니다.`;
    return item(kinds[index], prompt, answerValue, solution,
      { kind: kinds[index], hundredths: sourceValue, hundredthsDigit },
      { value: answerValue, hundredths: answerHundredths, unit: 0.1, operation: "nearest-half-up" });
  }

  function getQuestion(sourceItemId, variant = 0, difficultyOffset = 0) {
    const index = ids.indexOf(sourceItemId);
    if (index < 0 || !Number.isSafeInteger(variant) || variant < 0 || ![-1, 0, 1].includes(difficultyOffset)) return null;
    const poolIndex = variant % 3, level = difficultyOffset + 1;
    const result = build(index, poolIndex, level);
    return Object.freeze({ ...result,
      prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${poolIndex}" data-variant="${poolIndex}" data-difficulty-offset="${difficultyOffset}" data-level="${level}">${result.prompt}</div>`,
      sourceItemId, generator: keys[index], generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex,
      verifiedVariantCount: 3, verifiedVariantTarget: 3, verifiedVariantId: `${sourceItemId}:v${poolIndex}`,
      variantProvenance: "source-structure-variant", difficultyOffset, difficultyLevel: level, difficultyRank: level,
      sourceDifficultyRank: 1, difficultyDesign: difficultyDesigns[index][level], reasoningSteps: level + 2,
      sourceStepCount: 1, difficultyStepDelta: level - 1,
      sourceStructurePreserved: true, sourceEvidenceRef: "source-memory:hs-elementary.unit.5-2-1.e3-exploration-vision-20261023",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized" });
  }

  const definitions = ids.map((sourceItemId, index) => Object.freeze({ sourceItemId, generatorKey: keys[index], poolCount: 3, kind: kinds[index] }));
  const byId = new Map(definitions.map(definition => [definition.sourceItemId, definition]));
  const ownedKeys = new Set(keys);
  function resolve(type) {
    if (!type || typeof type !== "object") return null;
    const definition = byId.get(type.sourceItemId);
    return definition && type.id === definition.sourceItemId && type.generatorKey === definition.generatorKey ? definition : null;
  }
  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52ApplicationE3Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const belongs = type => Boolean(type && (byId.has(type.id) || byId.has(type.sourceItemId) || ownedKeys.has(type.generatorKey)));
    api.generatorKey = type => {
      if (!belongs(type)) return previousKey(type);
      const definition = resolve(type);
      return definition && type.reviewLocked === false && type.sourceVerified === true ? definition.generatorKey : "";
    };
    api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
      if (!belongs(type)) return previousGenerate(type, levelRank, difficultyOffset, seed, variant);
      const definition = resolve(type);
      return definition && type.reviewLocked === false && type.sourceVerified === true
        ? getQuestion(definition.sourceItemId, variant, difficultyOffset ?? 0) : null;
    };
    if (Array.isArray(api.names)) for (const key of keys) if (!api.names.includes(key)) api.names.push(key);
    Object.defineProperty(api, "__source52ApplicationE3Installed", { value: true });
    return true;
  }

  return Object.freeze({ ids, keys, kinds, pools, definitions, getQuestion, resolve, install, publisherKeyVerified: false, answerVerification: "independent-calculation-user-authorized" });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_PACKING_MISSION1 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u1-e3-mission-1-box-count";
  const generatorKey = "source52ApplicationMissionOneBooks";
  // Synthetic values preserve the source's quarter/half relationships and 50-book box capacity.
  const storybookPools = [420, 512, 648];
  const difficultyDeltas = [-8, 0, 12];
  const kinds = ["guided-box-count", "source-box-count", "justify-box-count"];
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const fmt = value => Number(value).toLocaleString("en-US");

  function build(variant, difficultyOffset) {
    const level = difficultyOffset + 1;
    const storybooks = storybookPools[variant] + difficultyDeltas[level];
    const scienceBooks = storybooks / 4;
    const biographyBooks = storybooks / 2;
    const totalBooks = storybooks + scienceBooks + biographyBooks;
    const capacity = 50;
    const fullBoxes = Math.floor(totalBooks / capacity);
    const remainder = totalBooks % capacity;
    const answer = Math.ceil(totalBooks / capacity);
    const support = level === 0
      ? `<p class="source52-packing-hint">도움말: 동화책 수를 4로 나누어 과학책 수를, 2로 나누어 위인전 수를 구해 보세요.</p>`
      : "";
    const extra = level === 2
      ? `<p>필요한 상자 수를 구하고, 책이 남는 경우 왜 상자가 하나 더 필요한지도 설명하세요.</p>`
      : "";
    const prompt = `<div class="source52-packing-question" data-source-kind="fractional-book-packing"><p>동화책은 ${fmt(storybooks)}권입니다. 과학책은 동화책의 1/4만큼, 위인전은 동화책의 1/2만큼 가지고 있습니다.</p><p>이 책들을 한 상자에 50권씩 나누어 담으려고 할 때, 적어도 몇 개의 상자가 필요한가요?</p>${extra}${support}</div>`;
    const solution = `<div class="source52-packing-solution"><ol><li>과학책: ${fmt(storybooks)} ÷ 4 = ${fmt(scienceBooks)}권</li><li>위인전: ${fmt(storybooks)} ÷ 2 = ${fmt(biographyBooks)}권</li><li>전체: ${fmt(storybooks)} + ${fmt(scienceBooks)} + ${fmt(biographyBooks)} = ${fmt(totalBooks)}권</li><li>${fmt(totalBooks)}권을 50권씩 담으면 ${fullBoxes}상자에 ${remainder}권${remainder ? "이 남으므로 상자 하나가 더 필요합니다" : "이 남지 않습니다"}.</li></ol><p>따라서 필요한 상자는 ${answer}개입니다.</p></div>`;
    return {
      prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${level}">${prompt}</div>`,
      answer: `${answer}개`,
      solution,
      sourceItemId,
      generator: generatorKey,
      generationMode: "fixed-verified-pool",
      verifiedPoolIndex: variant,
      verifiedVariantCount: storybookPools.length,
      verifiedVariantTarget: storybookPools.length,
      verifiedVariantId: `${sourceItemId}:v${variant}`,
      difficultyOffset,
      difficultyLevel: level,
      difficultyRank: level,
      difficultyDesign: kinds[level],
      reasoningSteps: 4 + level,
      sourceStructurePreserved: true,
      answerVisualRequired: false,
      answerVisualStatus: "not-required",
      publisherKeyVerified: false,
      publisherAnswerVerified: false,
      handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      questionModel: { storybooks, scienceBooks, biographyBooks, capacity },
      answerModel: { totalBooks, fullBoxes, remainder, boxes: answer }
    };
  }

  function getQuestion(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= storybookPools.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    return Object.freeze(build(variant, difficultyOffset));
  }

  const definition = Object.freeze({ sourceItemId, generatorKey, poolCount: storybookPools.length });
  function resolves(type) {
    return Boolean(type && type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey);
  }
  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52ApplicationMissionOneInstalled) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const belongs = type => Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey));
    generators.generatorKey = type => {
      if (!belongs(type)) return previousKey(type);
      return resolves(type) && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : "";
    };
    generators.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
      if (!belongs(type)) return previousGenerate(type, levelRank, difficultyOffset, seed, variant);
      return resolves(type) && type.reviewLocked === false && type.sourceVerified === true
        ? getQuestion(variant, difficultyOffset ?? 0) : null;
    };
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    Object.defineProperty(generators, "__source52ApplicationMissionOneInstalled", { value: true });
    return true;
  }

  return Object.freeze({ definition, storybookPools, difficultyDeltas, getQuestion, resolves, install, publisherKeyVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_PERIMETER_MISSION2 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u1-e3-mission-2-perimeter";
  const generatorKey = "source52ApplicationMissionTwoPerimeter";
  const originalId = "5-2-u1-e3-mission-2-perimeter-original";
  const originalKey = "source52ApplicationMissionTwoPerimeterOriginal";
  // Synthetic dimensions preserve the source's overall-height/overall-width perimeter structure.
  const pools = [{ height: 22, width: 40 }, { height: 26, width: 54 }, { height: 30, width: 60 }];
  const offsets = [-2, 0, 2];
  // 2026-12-02: 원문 유형도 pool 0(원문 24mm·48mm)에 같은 ㄱ자 구조의 변형 pool 1·2를 더한다(독립 Python 검산).
  const originalPools = [{ height: 24, width: 48 }, { height: 36, width: 57 }, { height: 27, width: 65 }];
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const cmMm = mm => `${Math.floor(mm / 10)}cm${mm % 10 ? ` ${mm % 10}mm` : ""}`;

  function diagram(height, width) {
    return `<svg class="geometry-diagram source52-l-perimeter" data-source52-l-perimeter="true" data-total-height-mm="${height}" data-total-width-mm="${width}" role="img" aria-label="ㄱ자 모양 도형. 전체 세로 ${esc(cmMm(height))}, 전체 가로 ${width}밀리미터" viewBox="30 30 460 260" xmlns="http://www.w3.org/2000/svg"><path d="M170 60V230H460V140H250V60Z" fill="#fff" stroke="#111" stroke-width="2" stroke-linejoin="miter"/><path class="svg-dimension-arc" d="M170 60Q118 145 170 230M170 230Q315 282 460 230" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4 3"/><rect x="50" y="125" width="102" height="28" style="fill:#fff;stroke:none"/><text x="150" y="146" style="font-size:20px;font-weight:400;text-anchor:end;fill:#111;stroke:none">${esc(cmMm(height))}</text><rect x="272" y="243" width="86" height="28" style="fill:#fff;stroke:none"/><text x="315" y="264" style="font-size:20px;font-weight:400;text-anchor:middle;fill:#111;stroke:none">${width}mm</text></svg>`;
  }

  function build(variant, difficultyOffset, original = false) {
    const delta = offsets[difficultyOffset + 1];
    const height = original ? originalPools[variant].height : pools[variant].height + delta;
    const width = original ? originalPools[variant].width : pools[variant].width + 2 * delta;
    const itemId = original ? originalId : sourceItemId;
    const perimeterMm = 2 * (height + width);
    const answerCm = Math.round(perimeterMm / 10);
    const support = difficultyOffset === -1 ? `<p class="source52-perimeter-hint">도움말: 안쪽 선분과 바깥쪽 선분의 길이를 각각 더해 전체 가로·세로와 비교해 보세요.</p>` : "";
    const extra = difficultyOffset === 1 ? `<p>둘레를 mm로 먼저 구한 다음, 자연수 cm로 어림한 방법을 설명하세요.</p>` : "";
    const prompt = `<div class="source52-perimeter-question"><p>아래 그림과 같은 도형의 둘레는 약 몇 cm인지 자연수로 ${original && variant ? "나타내세요." : "나타내어라."}</p>${diagram(height, width)}${extra}${support}</div>`;
    const solution = `<div class="source52-perimeter-solution"><ol><li>ㄱ자 도형의 위쪽과 안쪽 가로 선분을 더하면 아래쪽의 전체 가로 ${width}mm와 같습니다. 오른쪽과 안쪽 세로 선분을 더하면 왼쪽의 전체 세로 ${height}mm와 같습니다.</li><li>둘레는 (${width}+${height})×2 = ${perimeterMm}mm입니다.</li><li>${perimeterMm}mm = ${perimeterMm / 10}cm이므로 가장 가까운 자연수 cm로 나타내면 ${answerCm}cm입니다.</li></ol></div>`;
    return {
      prompt: `<div data-source-item="${itemId}" data-source-item-id="${itemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}">${prompt}</div>`,
      answer: `${answerCm}cm`, solution, sourceItemId: itemId, generator: original ? originalKey : generatorKey,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: variant,
      verifiedVariantCount: original ? originalPools.length : pools.length, verifiedVariantTarget: original ? originalPools.length : pools.length,
      verifiedVariantId: `${itemId}:v${variant}`, difficultyOffset,
      difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      difficultyDesign: ["guided-perimeter", "source-perimeter", "explain-rounding"][difficultyOffset + 1],
      reasoningSteps: 2 + difficultyOffset + 1, sourceStructurePreserved: true,
      answerVisualRequired: false, answerVisualStatus: "not-required", publisherKeyVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      questionModel: { totalHeightMm: height, totalWidthMm: width },
      answerModel: { perimeterMm, exactCm: perimeterMm / 10, roundedCm: answerCm }
    };
  }

  function getQuestion(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= pools.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    return Object.freeze(build(variant, difficultyOffset));
  }
  function getOriginal(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= originalPools.length || ![-1,0,1].includes(difficultyOffset)) return null;
    return Object.freeze(build(variant,0,true));
  }
  const definition = Object.freeze({ sourceItemId, generatorKey, poolCount: pools.length });
  function resolves(type) { return Boolean(type && ((type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey) || (type.id === originalId && type.sourceItemId === originalId && type.generatorKey === originalKey))); }
  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52ApplicationMissionTwoInstalled) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const belongs = type => Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey || type.id === originalId || type.sourceItemId === originalId || type.generatorKey === originalKey));
    generators.generatorKey = type => !belongs(type) ? previousKey(type) : resolves(type) && type.reviewLocked === false && type.sourceVerified === true ? type.generatorKey : "";
    generators.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => !belongs(type) ? previousGenerate(type, levelRank, difficultyOffset, seed, variant) : resolves(type) && type.reviewLocked === false && type.sourceVerified === true ? (type.id === originalId ? getOriginal(variant, difficultyOffset ?? 0) : getQuestion(variant, difficultyOffset ?? 0)) : null;
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    if (Array.isArray(generators.names) && !generators.names.includes(originalKey)) generators.names.push(originalKey);
    Object.defineProperty(generators, "__source52ApplicationMissionTwoInstalled", { value: true });
    return true;
  }
  return Object.freeze({ definition, pools, originalPools, offsets, getQuestion, getOriginal, resolves, install, publisherKeyVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBE_BOX_MISSION3 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u1-e3-mission-3-cube-box-count";
  const generatorKey = "source52ApplicationMissionThreeCubeBoxes";
  // Synthetic centimetre dimensions; the printed 300×1000×400 cm / 15 cm values stay source-only.
  const pools = [
    { room: [330, 960, 420], side: 16 },
    { room: [360, 840, 450], side: 18 },
    { room: [390, 1080, 480], side: 20 }
  ];
  const dimensionDeltas = [0, 10, -10];
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const fmt = value => Number(value).toLocaleString("en-US");

  function diagram(room, side) {
    const labels = room.map(value => `${value / 100}m`);
    return `<svg class="geometry-diagram source52-cube-box-diagram" data-source52-cube-box="true" data-room-cm="${room.join("x")}" data-cube-side-cm="${side}" role="img" aria-label="직육면체 창고: 가로 ${labels[0]}, 세로 ${labels[1]}, 높이 ${labels[2]}; 정육면체 상자 한 변 ${side}센티미터" viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg"><path d="M125 170V78L260 38L395 78V170L260 222Z" fill="#edf3f9" stroke="#162b46" stroke-width="4"/><path d="M125 78L260 125L395 78M260 125V222M125 170L260 222L395 170" fill="none" stroke="#162b46" stroke-width="3"/><path d="M95 78V170M95 78h18M95 170h18M125 252h270M125 244v16M395 244v16" fill="none" stroke="#51657f" stroke-width="2" stroke-dasharray="6 5"/><text x="56" y="130" font-size="17" text-anchor="middle" transform="rotate(-90 56 130)">높이 ${esc(labels[2])}</text><text x="260" y="280" font-size="17" text-anchor="middle">가로 ${esc(labels[0])}</text><text x="277" y="25" font-size="16" text-anchor="middle" transform="rotate(-16 277 25)">세로 ${esc(labels[1])}</text><rect x="211" y="83" width="46" height="38" rx="4" fill="#fff" stroke="#526780" stroke-width="2"/><text x="234" y="108" font-size="13" text-anchor="middle">${esc(`${side}cm`)}</text></svg>`;
  }

  function build(variant, difficultyOffset) {
    const delta = dimensionDeltas[difficultyOffset + 1];
    const source = pools[variant];
    const room = source.room.map((value, index) => value + delta * (index + 1));
    const side = source.side;
    const counts = room.map(value => Math.floor(value / side));
    const remainders = room.map(value => value % side);
    const answer = counts.reduce((product, value) => product * value, 1);
    const extra = difficultyOffset === 1
      ? `<p>각 방향에 남는 공간을 확인하고, 상자를 더 넣을 수 없는 까닭을 설명하세요.</p>` : "";
    const prompt = `<div class="source52-cube-box-question"><p>가로 ${room[0] / 100}m, 세로 ${room[1] / 100}m, 높이 ${room[2] / 100}m인 창고 안에 가로, 세로, 높이가 모두 ${side}cm인 상자를 넣으려고 한다. 상자의 각 모서리를 창고의 가로·세로·높이 방향과 평행하게 놓을 때, 창고에 최대 몇 개까지 넣을 수 있겠는가?</p>${diagram(room, side)}${extra}</div>`;
    const divisionSteps = room.map((length, index) => `${fmt(length)}÷${side}의 몫은 ${fmt(counts[index])}, 나머지는 ${remainders[index]}입니다`).join(". ");
    const solution = `<div class="source52-cube-box-solution"><ol><li>창고의 세 길이를 cm로 나타내면 ${fmt(room[0])}cm, ${fmt(room[1])}cm, ${fmt(room[2])}cm입니다.</li><li>${divisionSteps}. 따라서 각 방향에 상자가 ${counts.map(count => `${fmt(count)}개`).join(", ")}씩 들어갑니다.</li><li>남는 길이는 각 방향 ${remainders.map(value => `${value}cm`).join(", ")}이므로 같은 방향으로 상자를 더 넣을 수 없습니다.</li><li>${fmt(counts[0])}×${fmt(counts[1])}×${fmt(counts[2])}=${fmt(answer)}개입니다.</li></ol></div>`;
    return {
      prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}">${prompt}</div>`,
      answer: `${fmt(answer)}개`, solution, sourceItemId, generator: generatorKey,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: variant,
      verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${variant}`, difficultyOffset,
      difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      difficultyDesign: ["source-box-count-easier", "source-box-count", "explain-unused-space"][difficultyOffset + 1],
      reasoningSteps: 3 + difficultyOffset + 1, sourceStructurePreserved: true,
      answerVisualRequired: false, answerVisualStatus: "not-required", publisherKeyVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      questionModel: { roomCm: room, cubeSideCm: side, axisCounts: counts },
      answerModel: { roomCm: room, cubeSideCm: side, axisCounts: counts, remaindersCm: remainders, boxes: answer }
    };
  }

  function getQuestion(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= pools.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    return Object.freeze(build(variant, difficultyOffset));
  }
  const definition = Object.freeze({ sourceItemId, generatorKey, poolCount: pools.length });
  function resolves(type) { return Boolean(type && type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey); }
  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52ApplicationMissionThreeInstalled) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const belongs = type => Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey));
    generators.generatorKey = type => !belongs(type) ? previousKey(type) : resolves(type) && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : "";
    generators.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => !belongs(type) ? previousGenerate(type, levelRank, difficultyOffset, seed, variant) : resolves(type) && type.reviewLocked === false && type.sourceVerified === true ? getQuestion(variant, difficultyOffset ?? 0) : null;
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    Object.defineProperty(generators, "__source52ApplicationMissionThreeInstalled", { value: true });
    return true;
  }
  return Object.freeze({ definition, pools, getQuestion, resolves, install, publisherKeyVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_SUPPLY_COST_MISSION4 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u1-e3-mission-4-mat-cost";
  const generatorKey = "source52ApplicationMissionFourSupplyCost";
  const originalId = "5-2-u1-e3-mission-4-mat-cost-original";
  const originalKey = "source52ApplicationMissionFourSupplyCostOriginal";
  // 기존 묶음은 유사문항이며 원문은 별도 고정 문항으로 제공한다.
  const pools = [
    { students: 496, marts: [{ label: "가", pack: 20, price: 10000 }, { label: "나", pack: 30, price: 16500 }] },
    { students: 524, marts: [{ label: "가", pack: 16, price: 9600 }, { label: "나", pack: 25, price: 13800 }] },
    { students: 646, marts: [{ label: "가", pack: 18, price: 8500 }, { label: "나", pack: 21, price: 10500 }] }
  ];
  const studentDeltas = [-4, 0, 4];
  // 2026-12-02: 원문 유형도 pool 0(원문 652명)에 같은 표 구조의 변형 pool 1·2를 더한다(독립 Python 검산).
  const originalPools = [
    { students: 652, marts: [{ label: "가", pack: 15, price: 9000 }, { label: "나", pack: 24, price: 13000 }] },
    { students: 538, marts: [{ label: "가", pack: 12, price: 7000 }, { label: "나", pack: 20, price: 11000 }] },
    { students: 731, marts: [{ label: "가", pack: 25, price: 14000 }, { label: "나", pack: 18, price: 10500 }] }
  ];
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const fmt = value => Number(value).toLocaleString("en-US");

  function build(variant, difficultyOffset, original = false) {
    const itemId = original ? originalId : sourceItemId;
    const source = original ? originalPools[variant] : pools[variant];
    const students = source.students + studentDeltas[difficultyOffset + 1];
    const marts = source.marts.map(mart => {
      const bundles = Math.ceil(students / mart.pack);
      const purchased = bundles * mart.pack;
      return { ...mart, bundles, purchased, left: purchased - students, cost: bundles * mart.price };
    });
    const cheapest = Math.min(...marts.map(mart => mart.cost));
    const winners = marts.filter(mart => mart.cost === cheapest);
    const winner = winners.length === 1 ? winners[0] : null;
    const savings = winner ? Math.max(...marts.map(mart => mart.cost)) - winner.cost : 0;
    const tableRows = marts.map(mart => `<tr><th scope="row">(${esc(mart.label)})마트</th><td>${mart.pack}권</td><td>${fmt(mart.price)}원</td></tr>`).join("");
    const hint = difficultyOffset === -1
      ? `<p class="source52-supply-cost-hint">도움말: 필요한 묶음 수를 구할 때 모자라지 않도록 올림하고, 묶음 수에 한 묶음의 가격을 곱하세요.</p>` : "";
    const extra = difficultyOffset === 1
      ? `<p>각 마트에서 나누어 준 뒤 남는 스케치북 수를 비교 과정에 적으세요.</p>` : "";
    const statement = original && variant ? `유미네 학교의 전교생은 ${fmt(students)}명입니다. 개교기념일을 맞이하여 전교생에게 스케치북을 한 권씩 선물로 나누어 주려고 합니다. (가) 마트와 (나) 마트에서 각각 다음과 같이 스케치북을 판매한다고 할 때, 부족하지 않게 최소의 가격으로 사려면 어느 마트에서 사야 하고 얼마의 비용이 절약되나요?` : original ? `유미네 학교의 전교생은 ${fmt(students)}명이다. 개교기념일을 맞이하여 전교생에게 스케치북을 한 권씩 선물로 나누어 주려고 한다. (가) 마트와 (나) 마트에서 각각 다음과 같이 스케치북을 판매한다고 할 때, 부족하지 않게 최소의 가격으로 사려면 어느 마트에서 사야 하고 얼마의 비용이 절약되겠는가?` : `유미네 학교 전교생 ${fmt(students)}명에게 스케치북을 한 권씩 나누어 주려고 한다. (가)마트와 (나)마트에서 각각 다음과 같이 스케치북을 판매한다. 한 마트에서만 묶음으로 사서 부족하지 않게 나누어 줄 때, 어느 마트에서 사야 하고 얼마의 비용이 절약되는가?`;
    const prompt = `<div class="source52-supply-cost-question"><p>${statement}</p><table class="source52-supply-cost-table"><caption>마트별 스케치북 묶음 판매</caption><thead><tr><th scope="col">마트</th><th scope="col">한 묶음의 수</th><th scope="col">한 묶음의 가격</th></tr></thead><tbody>${tableRows}</tbody></table>${extra}${hint}</div>`;
    const solution = `<div class="source52-supply-cost-solution"><ol><li>전교생 ${fmt(students)}명에게 한 권씩 나누어 주려면 ${fmt(students)}권이 필요합니다.</li>${marts.map(mart => `<li>(${esc(mart.label)})마트는 ${fmt(students)}÷${mart.pack}를 올림하여 ${fmt(mart.bundles)}묶음을 삽니다. ${fmt(mart.bundles)}×${fmt(mart.pack)}=${fmt(mart.purchased)}권을 사서 ${fmt(mart.left)}권이 남고, 비용은 ${fmt(mart.bundles)}×${fmt(mart.price)}=${fmt(mart.cost)}원입니다.</li>`).join("")}<li>더 싼 곳은 (${esc(winner?.label ?? "?")})마트입니다. ${fmt(Math.max(...marts.map(mart => mart.cost)))}원−${fmt(cheapest)}원=${fmt(savings)}원이므로 ${fmt(savings)}원이 절약됩니다.</li></ol></div>`;
    const answer = winner ? `(${winner.label})마트, ${fmt(savings)}원 절약` : "검수 필요";
    return {
      prompt: `<div data-source-item="${itemId}" data-source-item-id="${itemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}">${prompt}</div>`,
      answer, solution, sourceItemId: itemId, generator: original ? originalKey : generatorKey,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: variant,
      verifiedVariantCount: original ? originalPools.length : pools.length, verifiedVariantTarget: original ? originalPools.length : pools.length,
      verifiedVariantId: `${itemId}:v${variant}`, difficultyOffset,
      difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      difficultyDesign: ["guided-bundle-rounding", "compare-total-cost", "compare-leftovers-and-cost"][difficultyOffset + 1],
      reasoningSteps: 3 + difficultyOffset + 1, sourceStructurePreserved: true,
      answerVisualRequired: false, answerVisualStatus: "not-required", publisherKeyVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      questionModel: { students, marts: marts.map(({ label, pack, price }) => ({ label, pack, price })) },
      answerModel: { students, marts, cheapestMart: winner?.label ?? null, savings }
    };
  }

  function getQuestion(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= pools.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    return Object.freeze(build(variant, difficultyOffset));
  }
  function getOriginal(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= originalPools.length || ![-1,0,1].includes(difficultyOffset)) return null;
    return Object.freeze(build(variant,0,true));
  }
  const definition = Object.freeze({ sourceItemId, generatorKey, poolCount: pools.length });
  function resolves(type) { return Boolean(type && ((type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey) || (type.id === originalId && type.sourceItemId === originalId && type.generatorKey === originalKey))); }
  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52ApplicationMissionFourInstalled) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const belongs = type => Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey || type.id === originalId || type.sourceItemId === originalId || type.generatorKey === originalKey));
    generators.generatorKey = type => !belongs(type) ? previousKey(type) : resolves(type) && type.reviewLocked === false && type.sourceVerified === true ? type.generatorKey : "";
    generators.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => !belongs(type) ? previousGenerate(type, levelRank, difficultyOffset, seed, variant) : resolves(type) && type.reviewLocked === false && type.sourceVerified === true ? (type.id === originalId ? getOriginal(variant, difficultyOffset ?? 0) : getQuestion(variant, difficultyOffset ?? 0)) : null;
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    if (Array.isArray(generators.names) && !generators.names.includes(originalKey)) generators.names.push(originalKey);
    Object.defineProperty(generators, "__source52ApplicationMissionFourInstalled", { value: true });
    return true;
  }
  return Object.freeze({ definition, pools, getQuestion, getOriginal, resolves, install, publisherKeyVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_POPULATION_BAR_LENGTH = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u1-e3-mission-5-bar-graph-length";
  const generatorKey = "source52ApplicationMissionFivePopulationBarLength";
  const originalId = "5-2-u1-e3-mission-5-bar-graph-length-original";
  const originalKey = "source52ApplicationMissionFivePopulationBarLengthOriginal";
  const cityNames = ["가 도시", "나 도시", "다 도시"];
  // Synthetic values preserve the source's three-city rounding-and-scale task without copying its populations.
  const pools = Object.freeze([
    Object.freeze([2341000, 1958000, 4041000]),
    Object.freeze([3448000, 2951000, 1649000]),
    Object.freeze([4450000, 3550000, 2950000])
  ]);
  const difficultyDeltas = Object.freeze([-1000, 0, 1000]);
  // 2026-12-02: 원문 유형도 pool 0(원문 세 도시)에 같은 문장 구조의 변형 pool 1·2를 더한다(독립 Python 검산). 변형의 도시 이름과 인구는 가상이다.
  const originalPools = Object.freeze([
    Object.freeze({ names: ["부산광역시", "인천광역시", "대전광역시"], populations: [3434091, 2956513, 1486647] }),
    Object.freeze({ names: ["㉮ 시", "㉯ 시", "㉰ 시"], populations: [2648315, 1752940, 3951288] }),
    Object.freeze({ names: ["㉮ 시", "㉯ 시", "㉰ 시"], populations: [1349876, 4250731, 2061420] })
  ]);
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const fmt = value => Number(value).toLocaleString("en-US");
  const fmtLength = value => `${Number.isInteger(value) ? value : value.toFixed(1)}cm`;
  const roundHundredThousand = value => Math.floor(value / 100000 + 0.5) * 100000;

  function build(variant, difficultyOffset, original = false) {
    const itemId = original ? originalId : sourceItemId;
    const names = original ? originalPools[variant].names : cityNames;
    const populations = original ? originalPools[variant].populations : pools[variant].map(value => value + difficultyDeltas[difficultyOffset + 1]);
    const cityResults = names.map((city, index) => {
      const population = populations[index];
      const roundedPopulation = roundHundredThousand(population);
      const hundredThousandUnits = roundedPopulation / 100000;
      const lengthMm = hundredThousandUnits * 5;
      return { city, population, roundedPopulation, hundredThousandUnits, lengthMm, lengthCm: lengthMm / 10 };
    });
    const answer = cityResults.map(item => `${item.city} ${fmtLength(item.lengthCm)}`).join(", ");
    const rows = cityResults.map(item => `<tr><th scope="row">${esc(item.city)}</th><td>${fmt(item.population)}명</td></tr>`).join("");
    const hint = difficultyOffset === -1
      ? `<p class="source52-population-bar-hint">도움말: 먼저 인구를 십만 단위로 반올림한 뒤, 십만 명의 개수에 5mm를 곱하세요.</p>` : "";
    const challenge = difficultyOffset === 1
      ? `<p class="source52-population-bar-challenge">계산할 때 반올림한 인구와 mm를 cm로 바꾸는 과정도 적으세요.</p>` : "";
    const originalPrompt = `<div class="source52-population-bar-question"><p>교재에 제시된 작년 1월의 부산광역시 인구는 3434091명, 인천광역시는 2956513명, 대전광역시는 1486647명이었다. 각 도시의 인구를 반올림하여 십만의 자리까지 나타낸 후 10만 명을 5mm로 하여 막대그래프로 나타낸다면 각 도시의 인구는 각각 몇 cm씩 표시되겠는가?</p></div>`;
    const syntheticPrompt = `<div class="source52-population-bar-question"><p>다음 표는 세 도시의 가상 인구 자료입니다. 각 도시의 인구를 십만의 자리까지 반올림한 뒤, 10만 명을 5mm로 하여 막대그래프로 나타낼 때 각 막대의 길이는 각각 몇 cm인가요?</p><table class="source52-population-bar-table"><caption>도시별 가상 인구</caption><thead><tr><th scope="col">도시</th><th scope="col">인구</th></tr></thead><tbody>${rows}</tbody></table><p class="source52-population-bar-scale">축척: 10만 명 → 5mm</p>${challenge}${hint}</div>`;
    const variantPrompt = `<div class="source52-population-bar-question"><p>어느 해 1월의 ${names[0]} 인구는 ${populations[0]}명, ${names[1]}는 ${populations[1]}명, ${names[2]}는 ${populations[2]}명이었습니다. 각 도시의 인구를 반올림하여 십만의 자리까지 나타낸 후 10만 명을 5mm로 하여 막대그래프로 나타낸다면 각 도시의 인구는 각각 몇 cm씩 표시되나요?</p></div>`;
    const prompt = original ? (variant ? variantPrompt : originalPrompt) : syntheticPrompt;
    const solution = `<div class="source52-population-bar-solution"><ol>${cityResults.map(item => `<li>${item.city}의 인구 ${fmt(item.population)}명을 십만의 자리까지 반올림하면 ${fmt(item.roundedPopulation)}명입니다. ${fmt(item.roundedPopulation)}÷100,000=${fmt(item.hundredThousandUnits)}이므로 막대 길이는 ${fmt(item.hundredThousandUnits)}×5mm=${fmt(item.lengthMm)}mm=${fmtLength(item.lengthCm)}입니다.</li>`).join("")}</ol><p>따라서 답은 차례로 ${answer}입니다.</p></div>`;
    return Object.freeze({
      prompt: `<div data-source-item="${itemId}" data-source-item-id="${itemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}">${prompt}</div>`,
      answer,
      solution,
      sourceItemId: itemId,
      generator: original ? originalKey : generatorKey,
      generationMode: "fixed-verified-pool",
      verifiedPoolIndex: variant,
      verifiedVariantCount: original ? originalPools.length : pools.length,
      verifiedVariantTarget: original ? originalPools.length : pools.length,
      verifiedVariantId: `${itemId}:v${variant}`,
      difficultyOffset,
      difficultyLevel: difficultyOffset + 1,
      difficultyRank: difficultyOffset + 1,
      difficultyDesign: ["rounding-and-scale-hint", "direct-round-then-scale", "show-unit-conversion"][difficultyOffset + 1],
      reasoningSteps: 3 + difficultyOffset + 1,
      sourceStructurePreserved: true,
      answerVisualRequired: false,
      answerVisualStatus: "not-required",
      publisherKeyVerified: false,
      publisherAnswerVerified: false,
      handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      questionModel: { cities: cityResults.map(({ city, population }) => ({ city, population })), roundingUnit: 100000, scaleMmPerUnit: 5 },
      answerModel: { cities: cityResults, answer }
    });
  }

  function getQuestion(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= pools.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    return build(variant, difficultyOffset);
  }
  function getOriginal(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= originalPools.length || ![-1,0,1].includes(difficultyOffset)) return null;
    return build(variant,0,true);
  }
  const definition = Object.freeze({ sourceItemId, generatorKey, poolCount: pools.length });
  function resolves(type) { return Boolean(type && ((type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey) || (type.id === originalId && type.sourceItemId === originalId && type.generatorKey === originalKey))); }
  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52PopulationBarLengthInstalled) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const belongs = type => Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey || type.id === originalId || type.sourceItemId === originalId || type.generatorKey === originalKey));
    generators.generatorKey = type => !belongs(type) ? previousKey(type) : resolves(type) && type.reviewLocked === false && type.sourceVerified === true ? type.generatorKey : "";
    generators.generate = (type, rank, difficultyOffset, seed, variant = 0) => !belongs(type) ? previousGenerate(type, rank, difficultyOffset, seed, variant) : resolves(type) && type.reviewLocked === false && type.sourceVerified === true ? (type.id === originalId ? getOriginal(variant, difficultyOffset ?? 0) : getQuestion(variant, difficultyOffset ?? 0)) : null;
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    if (Array.isArray(generators.names) && !generators.names.includes(originalKey)) generators.names.push(originalKey);
    Object.defineProperty(generators, "__source52PopulationBarLengthInstalled", { value: true });
    return true;
  }
  return Object.freeze({ definition, pools, difficultyDeltas, cityNames, getQuestion, getOriginal, resolves, install, roundHundredThousand, publisherKeyVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CITRUS_SALES_MISSION6 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u1-e3-mission-6-citrus-sales";
  const generatorKey = "source52ApplicationMissionSixCitrusSales";
  const originalId = "5-2-u1-e3-mission-6-citrus-sales-original";
  const originalKey = "source52ApplicationMissionSixCitrusSalesOriginal";
  // Synthetic values preserve the source's three-day total → full-box count → sales model.
  const pools = [
    { harvest: [3267, 4118, 2579], boxSize: 400, boxPrice: 120000 },
    { harvest: [5273, 3021, 4082], boxSize: 600, boxPrice: 125000 },
    { harvest: [6811, 2734, 4465], boxSize: 700, boxPrice: 110000 }
  ];
  const thirdDayDeltas = [-1, 0, 1];
  // 2026-12-02: 원문 유형도 pool 0(원문)에 같은 문장 구조의 변형 pool 1·2를 더한다(독립 Python 검산).
  const originalPools = [
    { harvest: [4283, 3976, 4015], boxSize: 500, boxPrice: 150000 },
    { harvest: [3528, 4167, 2894], boxSize: 400, boxPrice: 130000 },
    { harvest: [5172, 4836, 3905], boxSize: 600, boxPrice: 140000 }
  ];
  const fmt = value => Number(value).toLocaleString("en-US");

  function build(variant, difficultyOffset, original = false) {
    const itemId = original ? originalId : sourceItemId;
    const source = original ? originalPools[variant] : pools[variant];
    const harvest = [...source.harvest];
    harvest[2] += thirdDayDeltas[difficultyOffset + 1];
    const total = harvest.reduce((sum, count) => sum + count, 0);
    const fullBoxes = Math.floor(total / source.boxSize);
    const unpacked = total % source.boxSize;
    const revenue = fullBoxes * source.boxPrice;
    const hint = difficultyOffset === -1
      ? `<p class="source52-citrus-sales-hint">도움말: 전체 수를 한 상자에 담는 수로 나누고, 몫과 나머지를 구분하세요.</p>` : "";
    const extension = difficultyOffset === 1
      ? `<p>계산 과정에 포장하지 못하고 남은 감귤 수도 함께 적으세요.</p>` : "";
    const statement = original && variant ? `감귤 농장에서 3일 동안 수확한 감귤의 개수는 첫째 날 ${fmt(harvest[0])}개, 둘째 날 ${fmt(harvest[1])}개, 셋째 날 ${fmt(harvest[2])}개입니다. 수확한 감귤은 ${fmt(source.boxSize)}개씩 상자에 넣고 포장하여 한 상자에 ${fmt(source.boxPrice)}원씩 판매한다고 합니다. 포장된 감귤을 모두 판매한다면 판매금액의 합은 얼마인가요?` : original ? `감귤 농장에서 3일 동안 수확한 감귤의 개수는 첫째 날 ${fmt(harvest[0])}개, 둘째 날 ${fmt(harvest[1])}개, 셋째 날 ${fmt(harvest[2])}개이다. 수확한 감귤은 ${fmt(source.boxSize)}개씩 상자에 넣고 포장하여 한 상자에 ${fmt(source.boxPrice)}원씩 판매한다고 한다. 포장된 감귤을 모두 판매한다면 판매금액의 합은 얼마인가?` : `감귤 농장에서 3일 동안 수확한 감귤은 첫째 날 ${fmt(harvest[0])}개, 둘째 날 ${fmt(harvest[1])}개, 셋째 날 ${fmt(harvest[2])}개이다. 감귤을 ${fmt(source.boxSize)}개씩 상자에 담아 한 상자에 ${fmt(source.boxPrice)}원에 판매한다. 감귤을 모두 포장할 수는 없으며, 완성된 상자만 모두 판매한다면 판매 금액은 얼마인가?`;
    const prompt = `<div class="source52-citrus-sales-question"><p>${statement}</p>${extension}${hint}</div>`;
    const solution = `<div class="source52-citrus-sales-solution"><ol><li>3일 동안 수확한 감귤은 ${fmt(harvest[0])}+${fmt(harvest[1])}+${fmt(harvest[2])}=${fmt(total)}개입니다.</li><li>${fmt(total)}÷${fmt(source.boxSize)}=${fmt(fullBoxes)}…${fmt(unpacked)}이므로 완성 상자는 ${fmt(fullBoxes)}개이고 ${fmt(unpacked)}개가 남습니다.</li><li>완성된 상자만 판매하므로 ${fmt(fullBoxes)}×${fmt(source.boxPrice)}=${fmt(revenue)}원입니다.</li></ol></div>`;
    return {
      prompt: `<div data-source-item="${itemId}" data-source-item-id="${itemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}">${prompt}</div>`,
      answer: `${fmt(revenue)}원`, solution, sourceItemId: itemId, generator: original ? originalKey : generatorKey,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: variant,
      verifiedVariantCount: original ? originalPools.length : pools.length, verifiedVariantTarget: original ? originalPools.length : pools.length,
      verifiedVariantId: `${itemId}:v${variant}`, difficultyOffset,
      difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      difficultyDesign: ["guided-quotient-and-remainder", "independent-box-and-revenue-calculation", "include-unpacked-remainder"][difficultyOffset + 1],
      reasoningSteps: 2 + difficultyOffset + 1, sourceStructurePreserved: true,
      answerVisualRequired: false, answerVisualStatus: "not-required", publisherKeyVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      questionModel: { harvest, boxSize: source.boxSize, boxPrice: source.boxPrice },
      answerModel: { harvest, total, boxSize: source.boxSize, boxPrice: source.boxPrice, fullBoxes, unpacked, revenue }
    };
  }

  function getQuestion(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= pools.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    return Object.freeze(build(variant, difficultyOffset));
  }
  function getOriginal(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= originalPools.length || ![-1,0,1].includes(difficultyOffset)) return null;
    return Object.freeze(build(variant,0,true));
  }
  const definition = Object.freeze({ sourceItemId, generatorKey, poolCount: pools.length });
  function resolves(type) { return Boolean(type && ((type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey) || (type.id === originalId && type.sourceItemId === originalId && type.generatorKey === originalKey))); }
  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52ApplicationMissionSixInstalled) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const belongs = type => Boolean(type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey || type.id === originalId || type.sourceItemId === originalId || type.generatorKey === originalKey));
    generators.generatorKey = type => !belongs(type) ? previousKey(type) : resolves(type) && type.reviewLocked === false && type.sourceVerified === true ? type.generatorKey : "";
    generators.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => !belongs(type) ? previousGenerate(type, levelRank, difficultyOffset, seed, variant) : resolves(type) && type.reviewLocked === false && type.sourceVerified === true ? (type.id === originalId ? getOriginal(variant, difficultyOffset ?? 0) : getQuestion(variant, difficultyOffset ?? 0)) : null;
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    if (Array.isArray(generators.names) && !generators.names.includes(originalKey)) generators.names.push(originalKey);
    Object.defineProperty(generators, "__source52ApplicationMissionSixInstalled", { value: true });
    return true;
  }
  return Object.freeze({ definition, pools, getQuestion, getOriginal, resolves, install, publisherKeyVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function(root,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.HSE_U1_P9_MISSIONS_ORIGINAL=api;api.install(root)})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const font='font-family: &quot;Noto Serif KR&quot;, serif',ink='#191511';
function lFigure(){return `<svg viewBox="0 0 480 236" role="img" aria-label="ㄱ자 모양 도형: 왼쪽 전체 세로 2 cm 4 mm, 아래쪽 전체 가로 48 mm, 오른쪽 위가 직사각형 모양으로 들어간 도형" style="display:block;width:100%;max-width:440px;height:auto;margin:8px auto" xmlns="http://www.w3.org/2000/svg"><path d="M150 40H231V107H450V190H150Z" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linejoin="miter"/><g fill="none" stroke="${ink}" stroke-width="1.2" stroke-dasharray="4 4"><path d="M150 40Q104 115 150 190"/><path d="M150 190Q300 238 450 190"/></g><text x="112" y="121" text-anchor="end" font-family="serif" font-size="19" fill="${ink}">2 cm 4 mm</text><rect x="260" y="200" width="80" height="26" fill="#fff"/><text x="300" y="220" text-anchor="middle" font-family="serif" font-size="19" fill="${ink}">48 mm</text></svg>`;}
const cell='border-bottom:1px solid #191511;padding:5px 14px';
const head=`border-top:2px solid #191511;border-bottom:1px solid #191511;padding:5px 14px;background:#e9e9e9;font-weight:normal`;
const martTable=`<table style="border-collapse:collapse;margin:8px auto;text-align:center" aria-label="마트별 스케치북 판매"><thead><tr><th scope="col" style="${head}"></th><th scope="col" style="${head}">한 묶음의 수</th><th scope="col" style="${head}">한 묶음의 가격</th></tr></thead><tbody><tr><th scope="row" style="${cell};font-weight:normal">㈎ 마트</th><td style="${cell}">15권</td><td style="${cell}">9000원</td></tr><tr><th scope="row" style="${cell};font-weight:normal">㈏ 마트</th><td style="${cell}">24권</td><td style="${cell}">13000원</td></tr></tbody></table>`;
const items=Object.freeze({
'5-2-u1-e3-mission-2-original':Object.freeze({key:'source52U1P9Mission2Original',answer:'약 14cm',contract:'single-value',
 assumption:'원문의 "약 몇 cm인지 자연수로"를 둘레(14.4cm)를 소수 첫째 자리에서 반올림한 값으로 해석함. 버림도 14cm이며 올림만 15cm가 됨.',
 prompt:`<p>아래 그림과 같은 도형의 둘레는 약 몇 cm인지 자연수로 나타내어라.</p>${lFigure()}<p>※ 조건 보충: 둘레를 소수 첫째 자리에서 반올림하여 자연수 cm로 나타냅니다.</p>`,
 solution:`<ol><li>위쪽 가로와 안쪽 가로를 더하면 아래쪽 전체 가로 48mm와 같고, 오른쪽 세로와 안쪽 세로를 더하면 왼쪽 전체 세로 2cm 4mm=24mm와 같습니다.</li><li>둘레는 (48+24)×2=144mm=14.4cm입니다.</li><li>14.4cm를 반올림하여 자연수로 나타내면 약 <b>14cm</b>입니다.</li></ol>`,
 verification:'source-figure-comparison-notch-independent-perimeter-and-rounding'}),
'5-2-u1-e3-mission-3-original':Object.freeze({key:'source52U1P9Mission3Original',answer:'34320개',contract:'single-value',
 assumption:'상자를 모서리가 창고의 가로·세로·높이 방향과 나란하도록 놓는다고 해석함(기울여 넣는 배치 제외).',
 prompt:`<p>가로 3m, 세로 10m, 높이 4m인 창고 안에 가로, 세로, 높이가 모두 15cm인 상자를 넣으려고 한다. 창고에는 최대 몇 개까지 상자를 넣을 수 있겠는가?</p><p>※ 조건 보충: 상자는 모서리가 창고의 가로·세로·높이 방향과 나란하도록 놓습니다.</p>`,
 solution:`<ol><li>3m=300cm, 10m=1000cm, 4m=400cm입니다.</li><li>가로로 300÷15=20개, 세로로 1000÷15=66…10이므로 66개, 높이로 400÷15=26…10이므로 26개까지 놓을 수 있습니다. 남는 10cm에는 상자를 놓을 수 없으므로 버림합니다.</li><li>따라서 최대 20×66×26=<b>34320개</b>입니다.</li></ol>`,
 verification:'source-text-comparison-floor-per-axis-and-axis-parallel-bound'}),
'5-2-u1-e3-mission-4-original':Object.freeze({key:'source52U1P9Mission4Original',answer:'㈏ 마트, 32000원 절약',contract:'choice-and-value',
 assumption:'원문의 "어느 마트에서 사야 하고"에 따라 두 마트 중 한 곳에서만 묶음으로 산다고 해석함. 두 마트를 섞어 사면 ㈎ 2묶음과 ㈏ 26묶음으로 356000원이 되어 질문의 전제와 맞지 않음.',
 prompt:`<p>유미네 학교의 전교생은 652명이다. 개교기념일을 맞이하여 전교생에게 스케치북을 한 권씩 선물로 나누어 주려고 한다. ㈎ 마트와 ㈏ 마트에서 각각 다음과 같이 스케치북을 판매한다고 할 때, 부족하지 않게 최소의 가격으로 사려면 어느 마트에서 사야 하고 얼마의 비용이 절약되겠는가?</p>${martTable}<p>※ 조건 보충: 스케치북은 두 마트 중 한 곳에서만 묶음으로 삽니다.</p>`,
 solution:`<ol><li>스케치북은 652권이 필요합니다.</li><li>㈎ 마트: 652÷15=43…7이므로 44묶음을 사야 합니다. 비용은 44×9000=396000원입니다.</li><li>㈏ 마트: 652÷24=27…4이므로 28묶음을 사야 합니다. 비용은 28×13000=364000원입니다.</li><li>㈏ 마트에서 사는 것이 396000−364000=32000원 더 싸므로 <b>㈏ 마트, 32000원 절약</b>입니다.</li></ol>`,
 verification:'source-table-comparison-ceiling-bundles-and-mixed-purchase-check'}),
'5-2-u1-e3-mission-5-original':Object.freeze({key:'source52U1P9Mission5Original',answer:'부산광역시 17cm, 인천광역시 15cm, 대전광역시 7.5cm',contract:'multi-value',assumption:'',
 prompt:`<p>작년 1월의 부산광역시 인구는 3434091명, 인천광역시는 2956513명, 대전광역시는 1486647명이었다. 각 도시의 인구를 반올림하여 십만의 자리까지 나타낸 후 10만 명을 5mm로 하여 막대그래프로 나타낸다면 각 도시의 인구는 각각 몇 cm씩 표시되겠는가?</p>`,
 solution:`<ol><li>부산광역시: 3434091 → 3400000명(10만 명의 34배) → 34×5=170mm=17cm</li><li>인천광역시: 2956513 → 3000000명(10만 명의 30배) → 30×5=150mm=15cm</li><li>대전광역시: 1486647 → 1500000명(10만 명의 15배) → 15×5=75mm=7.5cm</li><li>따라서 <b>부산광역시 17cm, 인천광역시 15cm, 대전광역시 7.5cm</b>입니다.</li></ol>`,
 verification:'source-text-comparison-round-hundred-thousand-and-scale'}),
'5-2-u1-e3-mission-6-original':Object.freeze({key:'source52U1P9Mission6Original',answer:'3600000원',contract:'single-value',assumption:'',
 prompt:`<p>감귤 농장에서 3일 동안 수확한 감귤의 개수는 첫째 날 4283개, 둘째 날 3976개, 셋째 날 4015개이다. 수확한 감귤은 500개씩 상자에 넣고 포장하여 한 상자에 150000원씩 판매한다고 한다. 포장된 감귤을 모두 판매한다면 판매금액의 합은 얼마인가?</p>`,
 solution:`<ol><li>수확한 감귤은 모두 4283+3976+4015=12274개입니다.</li><li>12274÷500=24…274이므로 500개씩 포장된 상자는 24상자이고, 274개는 포장되지 않습니다.</li><li>판매금액의 합은 24×150000=<b>3600000원</b>입니다.</li></ol>`,
 verification:'source-text-comparison-sum-and-floor-boxes'})
});
// 2026-12-02: Mission 3만 1문항이던 원문(pool 0)에 같은 물음·같은 풀이 과정의 변형 문항(pool 1·2)을 더한다. 답은 작업 폴더의 독립 Python 계산으로 확인했다.
const P9_VARIANTS=Object.freeze({'5-2-u1-e3-mission-3-original':Object.freeze([
 Object.freeze({answer:'67650개',prompt:`<p>가로 5m, 세로 8m, 높이 3m인 창고 안에 가로, 세로, 높이가 모두 12cm인 상자를 넣으려고 합니다. 창고에는 최대 몇 개까지 상자를 넣을 수 있나요?</p><p>※ 조건 보충: 상자는 모서리가 창고의 가로·세로·높이 방향과 나란하도록 놓습니다.</p>`,solution:`<ol><li>5m=500cm, 8m=800cm, 3m=300cm입니다.</li><li>가로로 500÷12=41…8이므로 41개, 세로로 800÷12=66…8이므로 66개, 높이로 300÷12=25개까지 놓을 수 있습니다. 남는 8cm에는 상자를 놓을 수 없으므로 버림합니다.</li><li>따라서 최대 41×66×25=<b>67650개</b>입니다.</li></ol>`}),
 Object.freeze({answer:'7986개',prompt:`<p>가로 4m, 세로 6m, 높이 2m인 창고 안에 가로, 세로, 높이가 모두 18cm인 상자를 넣으려고 합니다. 창고에는 최대 몇 개까지 상자를 넣을 수 있나요?</p><p>※ 조건 보충: 상자는 모서리가 창고의 가로·세로·높이 방향과 나란하도록 놓습니다.</p>`,solution:`<ol><li>4m=400cm, 6m=600cm, 2m=200cm입니다.</li><li>가로로 400÷18=22…4이므로 22개, 세로로 600÷18=33…6이므로 33개, 높이로 200÷18=11…2이므로 11개까지 놓을 수 있습니다. 남는 길이에는 상자를 놓을 수 없으므로 버림합니다.</li><li>따라서 최대 22×33×11=<b>7986개</b>입니다.</li></ol>`})
])});
const ids=Object.keys(items);
function makeQuestion(id,pool=0){const base=items[id];if(!base)return null;const v=pool?P9_VARIANTS[id]?.[pool-1]:null;if(pool&&!v)return null;const q=v?{...base,...v}:base;const count=1+(P9_VARIANTS[id]?.length||0);return {prompt:`<div style="${font}" data-source-item-id="${id}" data-pool-index="${pool}">${q.prompt}</div>`,solution:`<div style="${font}" data-source-answer="${id}">${q.solution}</div>`,answer:q.answer,answerAssumption:q.assumption,answerVisualRequired:false,answerVisualStatus:'not-required',automaticGrading:false,resultContract:q.contract,sourceItemId:id,generator:q.key,generationMode:'fixed-verified-pool',verifiedPoolIndex:pool,verifiedVariantCount:count,verifiedVariantTarget:count,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,sourcePdfPage:7,sourcePrintedPage:9,publisherKeyVerified:false,publisherAnswerVerified:false,answerVerification:q.verification};}
function find(t){return t?ids.find(id=>t.id===id||t.sourceItemId===id||t.generatorKey===items[id].key):undefined;}
function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=='function'||typeof api.generate!=='function')return false;if(api.__u1P9MissionsOriginalInstalled)return true;const pk=api.generatorKey.bind(api),pg=api.generate.bind(api),ok=(t,id)=>t.id===id&&t.sourceItemId===id&&t.generatorKey===items[id].key&&t.reviewLocked===false&&t.sourceVerified===true;api.generatorKey=t=>{const id=find(t);return id?(ok(t,id)?items[id].key:''):pk(t);};api.generate=(t,rank,difficulty,seed,variant=0)=>{const id=find(t);return id?(ok(t,id)?(P9_VARIANTS[id]?(Number.isInteger(Number(variant))&&Number(variant)>=0&&Number(variant)<=P9_VARIANTS[id].length?makeQuestion(id,Number(variant)):null):makeQuestion(id)):null):pg(t,rank,difficulty,seed,variant);};if(Array.isArray(api.names))for(const id of ids)if(!api.names.includes(items[id].key))api.names.push(items[id].key);Object.defineProperty(api,'__u1P9MissionsOriginalInstalled',{value:true});return true;}
return Object.freeze({items,ids,lFigure,makeQuestion,install});});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_ROUNDED_RANGE_E4 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const explorationId = "5-2-u1-e4-exploration-rounded-range";
  const exampleId = "5-2-u1-e4-example-1";
  const explorationKey = "source52RoundedRangeExploration4";
  const exampleKey = "source52RoundedRangeExample41";
  const explorationOriginalId = "5-2-u1-e4-exploration-rounded-range-original";
  const exampleOriginalId = "5-2-u1-e4-example-1-original";
  const explorationOriginalKey = "source52RoundedRangeExploration4Original";
  const exampleOriginalKey = "source52RoundedRangeExample41Original";
  // Synthetic targets deliberately exclude the source values 4400, 4500, and 7000.
  const explorationTargets = [3200, 6800, 9200];
  const thousandTargets = [9000, 13000, 17000];
  // 2026-12-02: 원문 두 유형도 pool 0(원문 4500·7000)에 같은 조건 구조의 변형 pool 1·2를 더한다(유사문항 값과 겹치지 않게 고름, 독립 Python 검산).
  const originalExplorationTargets = [4500, 5300, 2700];
  const originalThousandTargets = [7000, 4000, 25000];
  const fmt = value => Number(value).toLocaleString("en-US");

  function getQuestion(sourceItemId, variant = 0, difficultyOffset = 0) {
    const original = sourceItemId === explorationOriginalId || sourceItemId === exampleOriginalId;
    if (!Number.isSafeInteger(variant) || variant < 0 || variant > 2 || ![-1, 0, 1].includes(difficultyOffset)) return null;
    const exploration = sourceItemId === explorationId || sourceItemId === explorationOriginalId;
    if (!exploration && sourceItemId !== exampleId && sourceItemId !== exampleOriginalId) return null;
    const key = original ? (exploration ? explorationOriginalKey : exampleOriginalKey) : (exploration ? explorationKey : exampleKey);
    const data = original ? (exploration ? originalExplorationTargets[variant] : originalThousandTargets[variant]) : (exploration ? explorationTargets[variant] : thousandTargets[variant]);
    if (original) difficultyOffset = 0;
    const value = data + (difficultyOffset * (exploration ? 100 : 1000));
    let prompt;
    let answer;
    let solution;
    let answerModel;
    if (exploration) {
      const ceil = value;
      const floor = value - 100;
      const round = value;
      const low = value - 50;
      const high = value - 1;
      answer = "50개";
      prompt = `어떤 자연수를 올림하여 백의 자리까지 나타내면 ${fmt(ceil)}, 버림하여 백의 자리까지 나타내면 ${fmt(floor)}, 반올림하여 백의 자리까지 나타내면 ${fmt(round)}이다. 어떤 수가 될 수 있는 수는 모두 몇 개인가?`;
      solution = `<ol><li>올림 결과가 ${fmt(ceil)}이면 수는 ${fmt(ceil - 99)}부터 ${fmt(ceil)}까지입니다.</li><li>버림 결과가 ${fmt(floor)}이면 수는 ${fmt(floor)}부터 ${fmt(floor + 99)}까지입니다.</li><li>반올림 결과가 ${fmt(round)}이면 수는 ${fmt(round - 50)}부터 ${fmt(round + 49)}까지입니다.</li><li>세 범위의 공통 부분은 ${fmt(low)}부터 ${fmt(high)}까지이므로 ${fmt(high)}−${fmt(low)}+1=50개입니다.</li></ol>`;
      answerModel = { ceil, floor, round, intersectionStart: low, intersectionEnd: high, count: 50 };
    } else {
      const target = value;
      const minimum = target - 500;
      const max = target + 499;
      answer = fmt(minimum);
      prompt = `다음 조건을 모두 만족하는 가장 작은 자연수를 구하여라. 반올림하여 천의 자리까지 나타내면 ${fmt(target)}이 된다. 버림하거나 반올림하여 백의 자리까지 나타낸 어림수는 같다. 올림하거나 반올림하여 십의 자리까지 나타낸 어림수는 같다.`;
      solution = `<ol><li>천의 자리까지 반올림해 ${fmt(target)}이 되는 자연수의 범위는 ${fmt(minimum)}부터 ${fmt(max)}까지입니다.</li><li>가장 작은 후보인 ${fmt(minimum)}에서 백의 자리 버림과 반올림은 모두 ${fmt(minimum)}입니다.</li><li>십의 자리 올림과 반올림도 모두 ${fmt(minimum)}이므로 세 조건을 만족하는 최솟값은 ${fmt(minimum)}입니다.</li></ol>`;
      answerModel = { target, minimum, maximum: max, hundredFloor: minimum, hundredRound: minimum, tenCeil: minimum, tenRound: minimum };
    }
    const promptContent = original && !exploration
      ? `<p>다음 조건을 모두 만족하는 가장 작은 자연수를 구하여라.</p><ul><li>반올림하여 천의 자리까지 나타내면 ${fmt(value)}이 된다.</li><li>버림하거나 반올림하여 백의 자리까지 나타낸 어림수는 같다.</li><li>올림하거나 반올림하여 십의 자리까지 나타낸 어림수는 같다.</li></ul>`
      : `<p>${prompt}</p>`;
    const tonedContent = original && variant ? promptContent.replace("구하여라.", "구하세요.").replace("이 된다.", "이 됩니다.").replace("어림수는 같다.</li><li>", "어림수는 같습니다.</li><li>").replace("어림수는 같다.</li></ul>", "어림수는 같습니다.</li></ul>").replace("이다. 어떤 수가 될 수 있는 수는 모두 몇 개인가?", "입니다. 어떤 수가 될 수 있는 수는 모두 몇 개인가요?") : promptContent;
    return Object.freeze({
      prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}">${tonedContent}</div>`,
      answer, solution: `<div data-source-answer="${sourceItemId}">${solution}</div>`, sourceItemId, generator: key,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: variant, verifiedVariantCount: 3, verifiedVariantTarget: 3,
      verifiedVariantId: `${sourceItemId}:v${variant}`, difficultyOffset, difficultyLevel: difficultyOffset + 1,
      difficultyRank: difficultyOffset + 1, sourceStructurePreserved: true, answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized", answerModel
    });
  }
  const definitions = Object.freeze([
    Object.freeze({ sourceItemId: explorationId, generatorKey: explorationKey }),
    Object.freeze({ sourceItemId: exampleId, generatorKey: exampleKey }),
    Object.freeze({ sourceItemId: explorationOriginalId, generatorKey: explorationOriginalKey }),
    Object.freeze({ sourceItemId: exampleOriginalId, generatorKey: exampleOriginalKey })
  ]);
  const keyFor = id => definitions.find(def => def.sourceItemId === id)?.generatorKey || "";
  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52RoundedRangeE4Installed) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const related = type => definitions.find(def => type && (type.id === def.sourceItemId || type.sourceItemId === def.sourceItemId || type.generatorKey === def.generatorKey));
    generators.generatorKey = type => {
      const def = related(type);
      return !def ? previousKey(type) : type.id === def.sourceItemId && type.sourceItemId === def.sourceItemId && type.generatorKey === def.generatorKey && type.reviewLocked === false && type.sourceVerified === true ? def.generatorKey : "";
    };
    generators.generate = (type, rank, difficulty, seed, variant = 0) => {
      const def = related(type);
      return !def ? previousGenerate(type, rank, difficulty, seed, variant) : generators.generatorKey(type) ? getQuestion(def.sourceItemId, variant, difficulty ?? 0) : null;
    };
    for (const def of definitions) if (Array.isArray(generators.names) && !generators.names.includes(def.generatorKey)) generators.names.push(def.generatorKey);
    Object.defineProperty(generators, "__source52RoundedRangeE4Installed", { value: true });
    return true;
  }
  return Object.freeze({ definitions, getQuestion, keyFor, install, publisherKeyVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_ROUNDED_RANGE_E42 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u1-e4-example-2";
  const generatorKey = "source52RoundedRangeExample42";
  const originalId = "5-2-u1-e4-example-2-original";
  const originalKey = "source52RoundedRangeExample42Original";
  // Synthetic target quotients intentionally differ from the source targets 50 and 70.
  const pools = Object.freeze([[40, 60], [80, 120], [100, 150]]);
  // 2026-12-02: 원문 유형도 pool 0(원문 50·70)에 같은 조건 구조의 변형 pool 1·2를 더한다(유사문항 값과 겹치지 않게 고름, 독립 Python 검산).
  const originalPools = Object.freeze([[50, 70], [30, 40], [70, 100]]);
  const format = value => Number(value).toLocaleString("en-US");

  function getQuestion(variant = 0, difficultyOffset = 0, original = false) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= (original ? originalPools.length : pools.length) || ![-1, 0, 1].includes(difficultyOffset)) return null;
    if (original) difficultyOffset=0;
    const itemId=original ? originalId : sourceItemId;
    const [firstTargetBase, secondTargetBase] = original ? originalPools[variant] : pools[variant];
    const firstTarget = firstTargetBase + difficultyOffset * 20;
    const secondTarget = secondTargetBase + difficultyOffset * 20;
    const firstRange = [6 * (firstTarget - 5), 6 * (firstTarget + 5)];
    const secondRange = [4 * (secondTarget - 5), 4 * (secondTarget + 5)];
    const minimum = Math.max(firstRange[0], secondRange[0]);
    const upperExclusive = Math.min(firstRange[1], secondRange[1]);
    if (minimum >= upperExclusive) return null;
    const prompt = `어떤 자연수를 6으로 나눈 몫을 반올림하여 십의 자리까지 나타내었더니 ${format(firstTarget)}이 되었다. 또 이 자연수를 4로 나눈 몫을 반올림하여 십의 자리까지 나타내었더니 ${format(secondTarget)}이 되었다. 이 자연수의 범위를 이상과 미만을 사용하여 나타내어라.`;
    const solution = `<ol><li>6으로 나눈 몫이 ${format(firstTarget)}으로 반올림되려면 몫은 ${format(firstTarget - 5)} 이상 ${format(firstTarget + 5)} 미만입니다. 자연수 n은 ${format(firstRange[0])} 이상 ${format(firstRange[1])} 미만입니다.</li><li>4로 나눈 몫이 ${format(secondTarget)}으로 반올림되려면 몫은 ${format(secondTarget - 5)} 이상 ${format(secondTarget + 5)} 미만입니다. 자연수 n은 ${format(secondRange[0])} 이상 ${format(secondRange[1])} 미만입니다.</li><li>두 범위의 공통 부분은 ${format(minimum)} 이상 ${format(upperExclusive)} 미만입니다.</li></ol>`;
    return Object.freeze({
      prompt: `<div data-source-item="${itemId}" data-source-item-id="${itemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}"><p>${original && variant ? prompt.replace("이 되었다. 또", "이 되었습니다. 또").replace("나타내어라.", "나타내세요.") : prompt}</p></div>`,
      answer: `${format(minimum)} 이상 ${format(upperExclusive)} 미만`,
      solution: `<div data-source-answer="${itemId}">${solution}</div>`,
      sourceItemId: itemId, generator: original ? originalKey : generatorKey, generationMode: "fixed-verified-pool",
      verifiedPoolIndex: variant, verifiedVariantCount: 3, verifiedVariantTarget: 3,
      verifiedVariantId: `${itemId}:v${variant}`, difficultyOffset,
      difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceStructurePreserved: true, answerVisualRequired: false,
      answerVisualStatus: "not-required", publisherKeyVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      answerModel: { firstTarget, secondTarget, firstRange, secondRange, minimum, upperExclusive }
    });
  }

  function getOriginal(variant = 0, difficultyOffset = 0) { return getQuestion(variant, difficultyOffset, true); }

  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52RoundedRangeE42Installed) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const isType = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey || type.id === originalId || type.sourceItemId === originalId || type.generatorKey === originalKey);
    generators.generatorKey = type => !isType(type) ? previousKey(type)
      : ((type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey) || (type.id === originalId && type.sourceItemId === originalId && type.generatorKey === originalKey)) && type.reviewLocked === false && type.sourceVerified === true ? type.generatorKey : "";
    generators.generate = (type, rank, difficulty, seed, variant = 0) => !isType(type)
      ? previousGenerate(type, rank, difficulty, seed, variant)
      : generators.generatorKey(type) ? (type.id === originalId ? getOriginal(variant, difficulty ?? 0) : getQuestion(variant, difficulty ?? 0)) : null;
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    if (Array.isArray(generators.names) && !generators.names.includes(originalKey)) generators.names.push(originalKey);
    Object.defineProperty(generators, "__source52RoundedRangeE42Installed", { value: true });
    return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, pools, getQuestion, getOriginal, install, publisherKeyVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_ROUNDED_RANGE_E43 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u1-e4-example-3";
  const generatorKey = "source52RoundedRangeExample43";
  const originalId = "5-2-u1-e4-example-3-original";
  const originalKey = "source52RoundedRangeExample43Original";
  // Original targets 900 and 400 are intentionally absent from all synthetic pools.
  const pools = Object.freeze([[600, 200], [1200, 600], [1500, 700]]);
  // 2026-12-02: 원문 유형도 pool 0(원문 900·400)에 같은 조건 구조의 변형 pool 1·2를 더한다(유사문항 값과 겹치지 않게 고름, 독립 Python 검산).
  const originalPools = Object.freeze([[900, 400], [800, 300], [1000, 200]]);
  const fmt = value => Number(value).toLocaleString("en-US");

  function getQuestion(variant = 0, difficultyOffset = 0, original = false) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= (original ? originalPools.length : pools.length) || ![-1, 0, 1].includes(difficultyOffset)) return null;
    if (original) difficultyOffset=0;
    const itemId=original ? originalId : sourceItemId;
    const [sumBase, differenceBase] = original ? originalPools[variant] : pools[variant];
    const sumTarget = sumBase + difficultyOffset * 100;
    const differenceTarget = differenceBase + difficultyOffset * 100;
    const sumRange = [sumTarget - 50, sumTarget + 50];
    const differenceRange = [differenceTarget - 50, differenceTarget + 50];
    const minimum = (sumRange[0] + differenceRange[0]) / 2;
    const upperExclusive = (sumRange[1] + differenceRange[1]) / 2;
    const smallerWitness = (sumTarget - differenceTarget) / 2;
    if (!Number.isInteger(minimum) || !Number.isInteger(upperExclusive) || sumRange[0] <= differenceRange[1]) return null;
    const prompt = `두 수의 합을 반올림하여 백의 자리까지 나타내면 ${fmt(sumTarget)}이고, 두 수의 차를 반올림하여 백의 자리까지 나타내면 ${fmt(differenceTarget)}이다. 두 수 중 더 큰 수가 될 수 있는 수의 범위를 구하여라.`;
    const solution = `<ol><li>합을 백의 자리까지 반올림해 ${fmt(sumTarget)}이 되는 합은 ${fmt(sumRange[0])} 이상 ${fmt(sumRange[1])} 미만입니다.</li><li>차를 백의 자리까지 반올림해 ${fmt(differenceTarget)}이 되는 차는 ${fmt(differenceRange[0])} 이상 ${fmt(differenceRange[1])} 미만입니다.</li><li>큰 수는 (합+차)÷2이므로 가장 작을 때는 (${fmt(sumRange[0])}+${fmt(differenceRange[0])})÷2=${fmt(minimum)}입니다.</li><li>큰 수는 (${fmt(sumRange[1])}+${fmt(differenceRange[1])})÷2보다 작으므로 ${fmt(upperExclusive)} 미만입니다. 따라서 범위는 ${fmt(minimum)} 이상 ${fmt(upperExclusive)} 미만입니다.</li><li>작은 수를 ${fmt(smallerWitness)}로 정하면 큰 수가 ${fmt(minimum)}보다 커지는 만큼 합과 차도 각각 ${fmt(sumRange[0])}, ${fmt(differenceRange[0])}보다 커집니다. 그 차이는 0 이상 ${fmt(upperExclusive-minimum)} 미만이므로 합과 차는 각각 위 범위에 들어갑니다. 따라서 범위 안의 수는 모두 가능합니다.</li></ol>`;
    return Object.freeze({
      prompt: `<div data-source-item="${itemId}" data-source-item-id="${itemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}"><p>${original && variant ? prompt.replace("이다. 두 수 중", "입니다. 두 수 중").replace("구하여라.", "구하세요.") : prompt}</p></div>`,
      answer: `${fmt(minimum)} 이상 ${fmt(upperExclusive)} 미만`,
      solution: `<div data-source-answer="${itemId}">${solution}</div>`,
      sourceItemId: itemId, generator: original ? originalKey : generatorKey, generationMode: "fixed-verified-pool",
      verifiedPoolIndex: variant, verifiedVariantCount: 3, verifiedVariantTarget: 3,
      verifiedVariantId: `${itemId}:v${variant}`, difficultyOffset,
      difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceStructurePreserved: true, answerVisualRequired: false,
      answerVisualStatus: "not-required", publisherKeyVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      answerModel: { sumTarget, differenceTarget, sumRange, differenceRange, minimum, upperExclusive }
    });
  }

  function getOriginal(variant = 0, difficultyOffset = 0) { return getQuestion(variant, difficultyOffset, true); }

  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52RoundedRangeE43Installed) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const isType = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey || type.id === originalId || type.sourceItemId === originalId || type.generatorKey === originalKey);
    generators.generatorKey = type => !isType(type) ? previousKey(type)
      : ((type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey) || (type.id === originalId && type.sourceItemId === originalId && type.generatorKey === originalKey)) && type.reviewLocked === false && type.sourceVerified === true ? type.generatorKey : "";
    generators.generate = (type, rank, difficulty, seed, variant = 0) => !isType(type)
      ? previousGenerate(type, rank, difficulty, seed, variant)
      : generators.generatorKey(type) ? (type.id === originalId ? getOriginal(variant, difficulty ?? 0) : getQuestion(variant, difficulty ?? 0)) : null;
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    if (Array.isArray(generators.names) && !generators.names.includes(originalKey)) generators.names.push(originalKey);
    Object.defineProperty(generators, "__source52RoundedRangeE43Installed", { value: true });
    return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, pools, getQuestion, getOriginal, install, publisherKeyVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_ROUNDED_RANGE_E44 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u1-e4-example-4";
  const generatorKey = "source52RoundedRangeExample44";
  const originalId = "5-2-u1-e4-example-4-original";
  const originalKey = "source52RoundedRangeExample44Original";
  const years = Object.freeze([2005, 2006, 2007, 2008, 2009, 2010]);
  // The chart form follows the printed source; the plotted values are new synthetic data.
  const pools = Object.freeze([
    Object.freeze({ female: Object.freeze([55, 59, 62, 60, 65, 69]), male: Object.freeze([52, 54, 61, 69, 61, 71]) }),
    Object.freeze({ female: Object.freeze([57, 60, 64, 62, 67, 70]), male: Object.freeze([53, 56, 63, 70, 64, 73]) }),
    Object.freeze({ female: Object.freeze([54, 58, 61, 59, 64, 68]), male: Object.freeze([51, 55, 60, 69, 60, 70]) })
  ]);
  const maleDifficultyDelta = Object.freeze([-1, 0, 1]);
  // 2026-12-02: 원문 유형도 pool 0(원문 그래프)에 같은 그래프 구조의 변형 pool 1·2를 더한다(가상 자료, 독립 Python 검산).
  // 변형은 그래프 차가 가장 큰 해(남자>여자)의 실제 차 범위가 다른 모든 해의 범위보다 위에 있도록 골랐다.
  const originalPools = Object.freeze([
    Object.freeze({ female: Object.freeze([56, 58, 63, 61, 66, 70]), male: Object.freeze([51, 55, 62, 68, 62, 72]) }),
    Object.freeze({ female: Object.freeze([55, 58, 62, 60, 66, 69]), male: Object.freeze([59, 56, 68, 57, 67, 72]) }),
    Object.freeze({ female: Object.freeze([52, 56, 59, 64, 63, 68]), male: Object.freeze([57, 55, 61, 72, 66, 70]) })
  ]);
  // 한 해의 실제 차(절댓값)가 될 수 있는 가장 큰 수: 남자는 반올림(-50~+49), 여자는 버림(0~+99)한 값입니다.
  const actualGapMax = (m, f) => Math.max(Math.abs(m * 100 - 50 - (f * 100 + 99)), Math.abs(m * 100 + 49 - f * 100));
  const fmt = value => Number(value).toLocaleString("en-US");
  const esc = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // 2026-11-30 원본(p.10 예제 4-4)처럼 표 틀 안의 그래프: 왼쪽 눈금 칸, 물결선, 0 줄, 아래 "인구수/연도" 대각선 칸과 두 줄 연도(화살표).
  const svgY = value => 300 - (value - 50) * 10;
  const svgX = index => 70 + 56 * (index + 1);

  function graphSvg(female, male, highlightYear = null, sourceBased = false) {
    const T = (size, anchor = "start") => `style="font-size:${size}px;font-weight:400;text-anchor:${anchor};fill:#222;stroke:none"`;
    const horizontalGrid = Array.from({ length: 26 }, (_, i) => {
      const value = 50 + i;
      const y = svgY(value);
      const major = value % 5 === 0;
      return `<line x1="70" y1="${y}" x2="440" y2="${y}" style="stroke:#444;stroke-width:${major ? 0.9 : 0.45}"/>${major && value <= 70 ? `<text x="64" y="${y + 5}" class="tick" ${T(15, "end")}>${value}</text>` : ""}`;
    }).join("");
    const verticalGrid = years.map((_, index) => `<line x1="${svgX(index)}" y1="42" x2="${svgX(index)}" y2="350" style="stroke:#444;stroke-width:0.6"/>`).join("");
    const line = values => values.map((value, index) => `${index ? "L" : "M"}${svgX(index)},${svgY(value)}`).join(" ");
    const points = (values, cls) => values.map((value, index) => `<circle class="${cls}-point" cx="${svgX(index)}" cy="${svgY(value)}" r="4.5"/>`).join("");
    const yearLabels = years.map((year, index) => index % 2
      ? `<text x="${svgX(index)}" y="394" class="year" ${T(15, "middle")}>${year}</text><path d="M${svgX(index)} 378V354M${svgX(index) - 3} 360L${svgX(index)} 353L${svgX(index) + 3} 360" style="fill:none;stroke:#222;stroke-width:1"/>`
      : `<text x="${svgX(index)}" y="371" class="year" ${T(15, "middle")}>${year}</text>`).join("");
    const highlightIndex = years.indexOf(highlightYear);
    const highlight = highlightIndex < 0 ? "" : `<rect x="${svgX(highlightIndex) - 14}" y="44" width="28" height="262" class="highlight-band"/><circle cx="${svgX(highlightIndex)}" cy="${svgY(female[highlightIndex])}" r="8" class="highlight-point"/><circle cx="${svgX(highlightIndex)}" cy="${svgY(male[highlightIndex])}" r="8" class="highlight-point"/>`;
    const wave = y => `M10 ${y}q15 -6 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0`;
    return `<svg class="source52-e44-graph" viewBox="0 0 450 404" style="width:min(100%,400px)" role="img" aria-label="${esc(`${sourceBased ? "교재 속" : "가상"} 마을의 남녀 인구 그래프. 백 명 단위, 여자는 실선, 남자는 점선. ${years.map((year, index) => `${year}년 여자 ${female[index]}, 남자 ${male[index]}`).join("; ")}.${highlightYear ? ` 풀이에서는 ${highlightYear}년을 강조합니다.` : ""}`)}"><title>${sourceBased ? "어느" : "가상"} 마을의 남녀 인구수</title><desc>세로축은 백 명 단위이며 50부터 75까지 한 칸에 백 명입니다. 여자 인구는 실선, 남자 인구는 점선입니다. 가로축은 2005년부터 2010년까지입니다.${highlightYear ? ` 정답 풀이에서 ${highlightYear}년을 강조했습니다.` : ""}</desc><text x="225" y="26" class="chart-title" ${T(16, "middle")}>${sourceBased ? "어느" : "가상"} 마을의 남녀 인구수</text>${horizontalGrid}${verticalGrid}${highlight}<rect x="10" y="309" width="430" height="14" style="fill:#fff;stroke:none"/><path d="${wave(310)} ${wave(321)}" style="fill:none;stroke:#222;stroke-width:1"/><line x1="70" y1="338" x2="440" y2="338" style="stroke:#444;stroke-width:0.9"/><text x="64" y="343" class="tick" ${T(15, "end")}>0</text><path d="M10 42H440V400H10Z M70 42V400 M10 350H440 M70 350L10 400" style="fill:none;stroke:#222;stroke-width:1.2"/><text x="14" y="60" class="axis-unit" ${T(12)}>(백 명)</text><text x="13" y="367" class="axis-unit" ${T(12)}>인구수</text><text x="67" y="395" class="axis-unit" ${T(12, "end")}>연도</text><path d="${line(female)}" class="female-line"/>${points(female, "female")}<path d="${line(male)}" class="male-line"/>${points(male, "male")}<text x="${svgX(0) - 30}" y="${svgY(female[0]) - 8}" class="series-label" ${T(14)}>여자</text><text x="${svgX(0) - 28}" y="${svgY(male[0]) + 15}" class="series-label" ${T(14)}>남자</text>${yearLabels}<text x="437" y="371" class="axis-unit" ${T(13, "end")}>(년)</text></svg>`;
  }

  function getQuestion(variant = 0, difficultyOffset = 0, original = false) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= (original ? originalPools.length : pools.length) || ![-1, 0, 1].includes(difficultyOffset)) return null;
    if (original) difficultyOffset = 0;
    const itemId = original ? originalId : sourceItemId;
    const female = original ? [...originalPools[variant].female] : [...pools[variant].female];
    const male = original ? [...originalPools[variant].male] : pools[variant].male.map(value => value + maleDifficultyDelta[difficultyOffset + 1]);
    const gaps = male.map((value, index) => Math.abs(value - female[index]));
    const maxGap = Math.max(...gaps);
    const maxYears = years.filter((_, index) => gaps[index] === maxGap);
    if (maxYears.length !== 1) return null;
    const yearIndex = years.indexOf(maxYears[0]);
    const maleShown = male[yearIndex] * 100;
    const femaleShown = female[yearIndex] * 100;
    const minimum = maleShown - 50 - (femaleShown + 99);
    const maximum = maleShown + 49 - femaleShown;
    const lowerExclusive = Math.floor((minimum - 1) / 50) * 50;
    const upperExclusive = Math.ceil((maximum + 1) / 50) * 50;
    const answer = `${fmt(lowerExclusive)}명 초과 ${fmt(upperExclusive)}명 미만`;
    const variantPrompt = `가상 마을의 남자 인구수는 반올림하여 백의 자리까지, 여자 인구수는 버림하여 백의 자리까지 꺾은선그래프로 나타낸 것입니다. 남녀 인구수의 차가 가장 큰 때의 실제 남녀 인구수의 차는 몇 명 초과 몇 명 미만인가요?`;
    const variantSolution = `<ol><li>${maxYears[0]}년 남자는 ${fmt(maleShown)}명으로 반올림되므로 실제 인구는 ${fmt(maleShown - 50)}~${fmt(maleShown + 49)}명이고, 여자는 ${fmt(femaleShown)}명으로 버림되므로 ${fmt(femaleShown)}~${fmt(femaleShown + 99)}명입니다. 그해 실제 차이는 ${fmt(minimum)}~${fmt(maximum)}명입니다.</li><li>다른 해의 가능한 실제 차이의 최댓값은 ${years.map((year, i) => i === yearIndex ? "" : `${year}년 ${fmt(actualGapMax(male[i], female[i]))}명`).filter(Boolean).join(", ")}입니다. 모두 ${fmt(minimum)}명보다 작으므로 모든 해 중 가장 큰 실제 차이는 ${maxYears[0]}년의 차이이고, ${fmt(minimum)}명 이상 ${fmt(maximum)}명 이하입니다.</li><li>따라서 가장 큰 실제 차이의 범위는 <b>${answer}</b>입니다.</li></ol>`;
    const prompt = original && variant ? variantPrompt : original ? `어느 마을의 남자 인구수는 반올림하여 백의 자리까지, 여자 인구수는 버림하여 백의 자리까지 꺾은선그래프로 나타낸 것이다. 남녀 인구수의 차가 가장 큰 때의 실제 남녀 인구수의 차는 몇 명 초과 몇 명 미만인가?` : `가상 마을의 남자 인구수는 반올림하여 백의 자리까지, 여자 인구수는 버림하여 백의 자리까지 꺾은선그래프로 나타낸 것입니다. 그래프에 표시된 남녀 인구수의 차가 가장 큰 해의 실제 남녀 인구수 차는 몇 명 초과 몇 명 미만인가요?`;
    const solution = original && variant ? variantSolution : original ? `<ol><li>2008년 남자는 6,800명으로 반올림되므로 실제 인구는 6,750~6,849명이고, 여자는 6,100명으로 버림되므로 6,100~6,199명입니다. 그해 실제 차이는 551~749명입니다.</li><li>다른 해의 가능한 실제 차이의 최댓값은 2005년부터 차례로 649명, 449명, 249명, 2009년 549명, 2010년 249명입니다. 따라서 모든 해 중 가장 큰 실제 차이는 적어도 551명이고 749명을 넘지 않습니다.</li><li>다른 해의 차이를 각 범위의 작은 쪽으로 정하면, 2008년의 차이를 551명부터 749명까지 하나씩 바꿀 수 있습니다. 그때 전체에서 가장 큰 차이도 각각 가능합니다.</li><li>따라서 가장 큰 실제 차이의 범위는 <b>550명 초과 750명 미만</b>입니다. 2005년의 실제 차이가 2008년보다 커질 수도 있으므로 표시값만 보고 실제 인구 차이가 가장 큰 해를 단정하지 않습니다.</li></ol>` : `<ol><li>세로 눈금은 백 명 단위이므로 각 작은 칸은 100명입니다. 실선은 여자, 점선은 남자 인구를 나타냅니다.</li><li>연도별 그래프 값의 차는 ${gaps.map((gap, i) => `${years[i]}년 ${gap}백 명`).join(", ")}입니다. 가장 큰 차는 ${maxYears[0]}년에 나타납니다.</li><li>${maxYears[0]}년 남자 인구는 그래프에서 ${fmt(maleShown)}명으로 반올림한 값이므로 실제 인구는 ${fmt(maleShown - 50)}명 이상 ${fmt(maleShown + 50)}명 미만입니다. 여자 인구는 ${fmt(femaleShown)}명으로 버림한 값이므로 ${fmt(femaleShown)}명 이상 ${fmt(femaleShown + 100)}명 미만입니다.</li><li>실제 남녀 인구 차의 가장 작은 정수는 ${fmt(maleShown - 50)}-${fmt(femaleShown + 99)}=${fmt(minimum)}명이고, 가장 큰 정수는 ${fmt(maleShown + 49)}-${fmt(femaleShown)}=${fmt(maximum)}명입니다. 따라서 ${fmt(lowerExclusive)}명 초과 ${fmt(upperExclusive)}명 미만입니다.</li></ol>`;
    return Object.freeze({
      prompt: `<div data-source-item="${itemId}" data-source-item-id="${itemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}"><p>${prompt}</p>${graphSvg(female, male, null, original && !variant)}</div>`,
      answer, solution: `<div data-source-answer="${itemId}">${solution}</div>`, answerVisual: graphSvg(female, male, original && !variant ? null : maxYears[0], original && !variant), sourceItemId: itemId,
      generator: original ? originalKey : generatorKey, generationMode: "fixed-verified-pool", verifiedPoolIndex: variant,
      verifiedVariantCount: original ? originalPools.length : pools.length, verifiedVariantTarget: original ? originalPools.length : pools.length,
      verifiedVariantId: `${itemId}:v${variant}`, difficultyOffset,
      difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceStructurePreserved: true, answerVisualRequired: true, answerVisualStatus: "verified-reconstruction",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      questionModel: { years, female, male, gaps },
      answerModel: original
        ? { displayedMaxYear: maxYears[0], actualMaxYearUndetermined: true, minimum, maximum, lowerExclusive, upperExclusive }
        : { year: maxYears[0], maleShown, femaleShown, minimum, maximum, lowerExclusive, upperExclusive }
    });
  }
  function getOriginal(variant = 0, difficultyOffset = 0) { return getQuestion(variant, difficultyOffset, true); }
  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52RoundedRangeE44Installed) return true;
    const previousKey = generators.generatorKey.bind(generators), previousGenerate = generators.generate.bind(generators);
    const isType = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey || type.id === originalId || type.sourceItemId === originalId || type.generatorKey === originalKey);
    const resolves = type => type && ((type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey) || (type.id === originalId && type.sourceItemId === originalId && type.generatorKey === originalKey)) && type.reviewLocked === false && type.sourceVerified === true;
    generators.generatorKey = type => !isType(type) ? previousKey(type) : resolves(type) ? type.generatorKey : "";
    generators.generate = (type, rank, difficulty, seed, variant = 0) => !isType(type) ? previousGenerate(type, rank, difficulty, seed, variant) : resolves(type) ? (type.id === originalId ? getOriginal(variant, difficulty ?? 0) : getQuestion(variant, difficulty ?? 0)) : null;
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    if (Array.isArray(generators.names) && !generators.names.includes(originalKey)) generators.names.push(originalKey);
    Object.defineProperty(generators, "__source52RoundedRangeE44Installed", { value: true });
    return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, years, pools, maleDifficultyDelta, getQuestion, getOriginal, graphSvg, install, publisherKeyVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_ROUNDED_COUNT_MISSION6 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u1-e4-mission-6-rounded-place-synthetic";
  const generatorKey = "source52RoundedCountMission6";
  const pools = Object.freeze([4300, 6700, 9200, 2400]);
  const offsets = Object.freeze([-100, 0, 100]);
  const fmt = value => Number(value).toLocaleString("ko-KR");

  function getQuestion(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= pools.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    const target = pools[variant] + offsets[difficultyOffset + 1];
    const tensRange = [target - 5, target + 4];
    const hundredsRange = [target - 50, target + 49];
    const tensCount = tensRange[1] - tensRange[0] + 1;
    const hundredsCount = hundredsRange[1] - hundredsRange[0] + 1;
    if (target % 100 !== 0 || target % 1000 === 0 || tensCount !== 10 || hundredsCount !== 100) return null;

    const prompt = `어떤 자연수를 반올림하여 십의 자리 이상의 한 자리까지 나타내었더니 ${fmt(target)}이 되었습니다. 이런 자연수는 적어도 (ㄱ)개이고 가장 많으면 (ㄴ)개입니다. ㄱ과 ㄴ에 알맞은 수를 각각 구하세요.`;
    const solution = `<ol><li>십의 자리까지 반올림하면 ${fmt(tensRange[0])}부터 ${fmt(tensRange[1])}까지 ${tensCount}개의 자연수가 ${fmt(target)}이 됩니다.</li><li>백의 자리까지 반올림하면 ${fmt(hundredsRange[0])}부터 ${fmt(hundredsRange[1])}까지 ${hundredsCount}개의 자연수가 ${fmt(target)}이 됩니다.</li><li>천의 자리 이상으로 반올림하면 결과는 1,000의 배수가 되므로 ${fmt(target)}이 될 수 없습니다. 따라서 가능한 반올림 자리에서 가장 적은 수는 ${tensCount}개, 가장 많은 수는 ${hundredsCount}개입니다.</li></ol>`;
    return Object.freeze({
      prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}"><p>${prompt}</p></div>`,
      answer: `ㄱ=${tensCount}개, ㄴ=${hundredsCount}개`,
      solution: `<div data-source-answer="${sourceItemId}">${solution}</div>`,
      sourceItemId,
      generator: generatorKey,
      generationMode: "fixed-verified-pool",
      verifiedPoolIndex: variant,
      verifiedVariantCount: pools.length,
      verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${variant}`,
      difficultyOffset,
      difficultyLevel: difficultyOffset + 1,
      difficultyRank: difficultyOffset + 1,
      sourceStructurePreserved: true,
      answerVisualRequired: false,
      answerVisualStatus: "not-required",
      publisherKeyVerified: false,
      publisherAnswerVerified: false,
      handwrittenAnswerVerified: false,
      answerVerification: "independent-place-value-enumeration-user-authorized",
      questionModel: { target, tensRange, hundredsRange, tensCount, hundredsCount },
      answerModel: { minimumCount: tensCount, maximumCount: hundredsCount }
    });
  }

  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52RoundedCountMission6Installed) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const isType = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    const resolves = type => type && type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true;
    generators.generatorKey = type => !isType(type) ? previousKey(type) : resolves(type) ? generatorKey : "";
    generators.generate = (type, rank, difficulty, seed, variant = 0) => !isType(type) ? previousGenerate(type, rank, difficulty, seed, variant) : resolves(type) ? getQuestion(variant, difficulty ?? 0) : null;
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    Object.defineProperty(generators, "__source52RoundedCountMission6Installed", { value: true });
    return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, pools, offsets, getQuestion, install, publisherKeyVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_ROUNDED_RANGE_MISSION4 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u1-e4-mission-4-rounded-seven-million-range";
  const generatorKey = "source52RoundedRangeMissionFour";
  const targets = Object.freeze([5600000, 7000000, 9200000]);
  const hundredThousand = 100000;
  const format = value => Number(value).toLocaleString("ko-KR");

  function getQuestion(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= targets.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    const roundedTarget = targets[variant] + difficultyOffset * hundredThousand;
    if (roundedTarget <= 0 || roundedTarget === 7900000) return null;
    const truncatedTarget = roundedTarget;
    const ceilingTarget = roundedTarget + hundredThousand;
    const lowerExclusive = roundedTarget;
    const upperExclusive = roundedTarget + hundredThousand / 2;
    const prompt = `어떤 수를 십만의 자리까지 반올림하여 나타내면 ${format(roundedTarget)}이고, 버림하여 나타내면 ${format(truncatedTarget)}, 올림하여 나타내면 ${format(ceilingTarget)}입니다. 이 수의 범위를 구하세요.`;
    const solution = `<ol><li>십만의 자리까지 반올림해 ${format(roundedTarget)}이 되는 수는 ${format(roundedTarget - hundredThousand / 2)} 이상 ${format(roundedTarget + hundredThousand / 2)} 미만입니다.</li><li>십만의 자리까지 버림해 ${format(truncatedTarget)}이 되는 수는 ${format(truncatedTarget)} 이상 ${format(truncatedTarget + hundredThousand)} 미만입니다.</li><li>십만의 자리까지 올림해 ${format(ceilingTarget)}이 되는 수는 ${format(roundedTarget)} 초과 ${format(ceilingTarget)} 이하입니다. ${format(roundedTarget)} 자체는 올림해도 ${format(roundedTarget)}이므로 제외됩니다.</li><li>세 범위의 공통 부분은 ${format(lowerExclusive)} 초과 ${format(upperExclusive)} 미만입니다. ${format(upperExclusive)}에서는 반올림 결과가 ${format(roundedTarget + hundredThousand)}이 되므로 끝점도 제외합니다.</li></ol>`;
    return Object.freeze({
      prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}"><p>${prompt}</p></div>`,
      answer: `${format(lowerExclusive)} 초과 ${format(upperExclusive)} 미만`,
      solution: `<div data-source-answer="${sourceItemId}">${solution}</div>`,
      sourceItemId, generator: generatorKey, generationMode: "fixed-verified-pool",
      verifiedPoolIndex: variant, verifiedVariantCount: targets.length, verifiedVariantTarget: targets.length,
      verifiedVariantId: `${sourceItemId}:v${variant}`, difficultyOffset,
      difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceStructurePreserved: true, answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      questionModel: { roundedTarget, truncatedTarget, ceilingTarget, lowerExclusive, upperExclusive, roundingInterval: [roundedTarget - hundredThousand / 2, roundedTarget + hundredThousand / 2], truncationInterval: [truncatedTarget, truncatedTarget + hundredThousand], ceilingInterval: [roundedTarget, ceilingTarget] },
      answerModel: { lowerExclusive, upperExclusive, domain: "positive real numbers; no natural-number restriction in source" }
    });
  }

  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52RoundedRangeMission4Installed) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const isType = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    const resolves = type => type && type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true;
    generators.generatorKey = type => !isType(type) ? previousKey(type) : resolves(type) ? generatorKey : "";
    generators.generate = (type, rank, difficulty, seed, variant = 0) => !isType(type) ? previousGenerate(type, rank, difficulty, seed, variant) : resolves(type) ? getQuestion(variant, difficulty ?? 0) : null;
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    Object.defineProperty(generators, "__source52RoundedRangeMission4Installed", { value: true });
    return true;
  }

  return Object.freeze({ sourceItemId, generatorKey, targets, getQuestion, install, publisherKeyVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_QUOTIENT_RANGE_SUM_MISSION5 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u1-e4-mission-5-quotient-range-sum";
  const generatorKey = "source52QuotientRangeSumMissionFive";
  const pools = Object.freeze([
    Object.freeze({ roundedQuotientTarget: 60, truncatedQuotientTarget: 90 }),
    Object.freeze({ roundedQuotientTarget: 80, truncatedQuotientTarget: 120 }),
    Object.freeze({ roundedQuotientTarget: 100, truncatedQuotientTarget: 150 })
  ]);
  const format = value => Number(value).toLocaleString("ko-KR");

  function getQuestion(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= pools.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    const pool = pools[variant];
    const roundedQuotientTarget = pool.roundedQuotientTarget + difficultyOffset * 10;
    const truncatedQuotientTarget = pool.truncatedQuotientTarget + difficultyOffset * 10;
    const roundedRange = [9 * (roundedQuotientTarget - 5), 9 * (roundedQuotientTarget + 5) - 1];
    const truncatedRange = [6 * truncatedQuotientTarget, 6 * (truncatedQuotientTarget + 10) - 1];
    const intersection = [Math.max(roundedRange[0], truncatedRange[0]), Math.min(roundedRange[1], truncatedRange[1])];
    if (roundedQuotientTarget <= 5 || truncatedQuotientTarget <= 0 || intersection[0] > intersection[1]) return null;
    const candidateCount = intersection[1] - intersection[0] + 1;
    const candidateSum = (intersection[0] + intersection[1]) * candidateCount / 2;
    const prompt = `어떤 자연수를 9로 나눈 몫을 반올림하여 십의 자리까지 나타내면 ${format(roundedQuotientTarget)}이 되고, 6으로 나눈 몫을 버림하여 십의 자리까지 나타내면 ${format(truncatedQuotientTarget)}이 됩니다. 이러한 자연수들의 합을 구하세요.`;
    const solution = `<ol><li>자연수를 n이라 하면 9로 나눈 몫을 십의 자리까지 반올림해 ${format(roundedQuotientTarget)}이 되는 조건은 ${format(roundedQuotientTarget - 5)}≤n÷9&lt;${format(roundedQuotientTarget + 5)}입니다. 따라서 ${format(roundedRange[0])}≤n≤${format(roundedRange[1])}입니다.</li><li>6으로 나눈 몫을 십의 자리까지 버림해 ${format(truncatedQuotientTarget)}이 되는 조건은 ${format(truncatedQuotientTarget)}≤n÷6&lt;${format(truncatedQuotientTarget + 10)}입니다. 따라서 ${format(truncatedRange[0])}≤n≤${format(truncatedRange[1])}입니다.</li><li>두 범위에 모두 들어가는 자연수는 ${format(intersection[0])}부터 ${format(intersection[1])}까지입니다. 모두 ${format(candidateCount)}개입니다.</li><li>따라서 합은 (${format(intersection[0])}+${format(intersection[1])})×${format(candidateCount)}÷2=${format(candidateSum)}입니다.</li></ol>`;
    return Object.freeze({
      prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}"><p>${prompt}</p></div>`,
      answer: format(candidateSum),
      solution: `<div data-source-answer="${sourceItemId}">${solution}</div>`,
      sourceItemId, generator: generatorKey, generationMode: "fixed-verified-pool",
      verifiedPoolIndex: variant, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${variant}`, difficultyOffset,
      difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceStructurePreserved: true, answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      questionModel: { roundedQuotientTarget, truncatedQuotientTarget, roundedRange, truncatedRange, intersection, candidateCount },
      answerModel: { candidateSum, intersection, candidateCount }
    });
  }

  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52QuotientRangeSumMission5Installed) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const isType = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    const resolves = type => type && type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true;
    generators.generatorKey = type => !isType(type) ? previousKey(type) : resolves(type) ? generatorKey : "";
    generators.generate = (type, rank, difficulty, seed, variant = 0) => !isType(type) ? previousGenerate(type, rank, difficulty, seed, variant) : resolves(type) ? getQuestion(variant, difficulty ?? 0) : null;
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    Object.defineProperty(generators, "__source52QuotientRangeSumMission5Installed", { value: true });
    return true;
  }

  return Object.freeze({ sourceItemId, generatorKey, pools, getQuestion, install, publisherKeyVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_ROUNDED_RANGE_MISSION2 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u1-e4-mission-2-rounded-floor-range";
  const generatorKey = "source52RoundedRangeMissionTwo";
  // Avoid the source targets 4,000 / 3,000 in every generated configuration.
  const targets = Object.freeze([8000, 11000, 14000]);
  const difficultyOffsets = Object.freeze([-1, 0, 1]);
  const format = value => Number(value).toLocaleString("ko-KR");

  function getQuestion(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= targets.length || !difficultyOffsets.includes(difficultyOffset)) return null;
    const hundredRoundTarget = targets[variant] + difficultyOffset * 1000;
    const thousandFloorTarget = hundredRoundTarget - 1000;
    const hundredRoundRange = [hundredRoundTarget - 50, hundredRoundTarget + 49];
    const thousandFloorRange = [thousandFloorTarget, thousandFloorTarget + 999];
    const intersection = [Math.max(hundredRoundRange[0], thousandFloorRange[0]), Math.min(hundredRoundRange[1], thousandFloorRange[1])];
    if (intersection[0] > intersection[1]) return null;
    const upperExclusive = intersection[1] + 1;
    const prompt = `어떤 자연수를 반올림하여 백의 자리까지 나타내면 ${format(hundredRoundTarget)}이고, 버림하여 천의 자리까지 나타내면 ${format(thousandFloorTarget)}입니다. 이 조건을 모두 만족하는 자연수는 모두 몇 개인가요?`;
    const solution = `<ol><li>백의 자리까지 반올림하여 ${format(hundredRoundTarget)}이 되는 자연수는 ${format(hundredRoundRange[0])} 이상 ${format(hundredRoundRange[1] + 1)} 미만입니다.</li><li>천의 자리까지 버림하여 ${format(thousandFloorTarget)}이 되는 자연수는 ${format(thousandFloorRange[0])} 이상 ${format(thousandFloorRange[1] + 1)} 미만입니다.</li><li>두 범위의 공통 부분은 ${format(intersection[0])} 이상 ${format(upperExclusive)} 미만입니다.</li><li>${format(intersection[1])}−${format(intersection[0])}+1=${intersection[1]-intersection[0]+1}이므로 모두 ${intersection[1]-intersection[0]+1}개입니다.</li></ol>`;
    return Object.freeze({
      prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}"><p>${prompt}</p></div>`,
      answer: `${intersection[1]-intersection[0]+1}개`,
      solution: `<div data-source-answer="${sourceItemId}">${solution}</div>`,
      sourceItemId, generator: generatorKey, generationMode: "fixed-verified-pool",
      verifiedPoolIndex: variant, verifiedVariantCount: targets.length, verifiedVariantTarget: targets.length,
      verifiedVariantId: `${sourceItemId}:v${variant}`, difficultyOffset,
      difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceStructurePreserved: true, answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      questionModel: { hundredRoundTarget, thousandFloorTarget, hundredRoundRange, thousandFloorRange, intersection, upperExclusive },
      answerModel: { lowerInclusive: intersection[0], upperExclusive, count: intersection[1]-intersection[0]+1 }
    });
  }

  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52RoundedRangeMission2Installed) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const isType = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    const resolves = type => type && type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true;
    generators.generatorKey = type => !isType(type) ? previousKey(type) : resolves(type) ? generatorKey : "";
    generators.generate = (type, rank, difficulty, seed, variant = 0) => !isType(type) ? previousGenerate(type, rank, difficulty, seed, variant) : resolves(type) ? getQuestion(variant, difficulty ?? 0) : null;
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    Object.defineProperty(generators, "__source52RoundedRangeMission2Installed", { value: true });
    return true;
  }

  return Object.freeze({ sourceItemId, generatorKey, targets, difficultyOffsets, getQuestion, install, publisherKeyVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_NOTEBOOK_RANGE_MISSION3 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u1-e4-mission-3-notebook-range";
  const generatorKey = "source52NotebookRangeMissionThree";
  const pools = Object.freeze([
    Object.freeze({ studentCeilingTarget: 70, notebooksPrepared: 250 }),
    Object.freeze({ studentCeilingTarget: 90, notebooksPrepared: 340 }),
    Object.freeze({ studentCeilingTarget: 110, notebooksPrepared: 430 })
  ]);
  const format = value => Number(value).toLocaleString("ko-KR");

  function getQuestion(variant = 0, difficultyOffset = 0) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= pools.length || ![-1, 0, 1].includes(difficultyOffset)) return null;
    const pool = pools[variant];
    const studentCeilingTarget = pool.studentCeilingTarget + difficultyOffset * 10;
    const notebooksPrepared = pool.notebooksPrepared;
    const notebooksPerStudent = 3;
    const studentRange = [studentCeilingTarget - 9, studentCeilingTarget];
    if (studentRange[0] < 1) return null;
    const leftoverRange = [notebooksPrepared - notebooksPerStudent * studentRange[1], notebooksPrepared - notebooksPerStudent * studentRange[0]];
    if (leftoverRange[0] < 0) return null;
    const attainableLeftovers = [];
    for (let n = studentRange[0]; n <= studentRange[1]; n += 1) attainableLeftovers.push(notebooksPrepared - notebooksPerStudent * n);
    const sortedAttainable = attainableLeftovers.slice().sort((a, b) => a - b);
    const prompt = `한 반 학생 수를 올림하여 십의 자리까지 나타내면 ${format(studentCeilingTarget)}명입니다. 학생들에게 공책을 한 명당 3권씩 나누어 주려고 ${format(notebooksPrepared)}권을 준비했습니다. 나누어 주고 남은 공책 수의 범위를 이상과 이하를 사용하여 나타내세요.`;
    const solution = `<ol><li>십의 자리까지 올림하여 ${format(studentCeilingTarget)}명이 되는 학생 수는 ${format(studentRange[0])}명부터 ${format(studentRange[1])}명까지입니다.</li><li>학생 수를 n명이라 하면 남는 공책은 ${format(notebooksPrepared)}−3×n권입니다.</li><li>학생이 ${format(studentRange[1])}명일 때 가장 적게 남아 ${format(leftoverRange[0])}권이고, ${format(studentRange[0])}명일 때 가장 많이 남아 ${format(leftoverRange[1])}권입니다.</li><li>따라서 남는 공책 수의 범위는 ${format(leftoverRange[0])}권 이상 ${format(leftoverRange[1])}권 이하입니다. 실제 가능한 수는 ${sortedAttainable.map(format).join(", ")}권으로, 3권씩 차이 납니다.</li></ol>`;
    return Object.freeze({
      prompt: `<div data-source-item="${sourceItemId}" data-source-item-id="${sourceItemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}"><p>${prompt}</p></div>`,
      answer: `${format(leftoverRange[0])}권 이상 ${format(leftoverRange[1])}권 이하`,
      solution: `<div data-source-answer="${sourceItemId}">${solution}</div>`,
      sourceItemId, generator: generatorKey, generationMode: "fixed-verified-pool",
      verifiedPoolIndex: variant, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
      verifiedVariantId: `${sourceItemId}:v${variant}`, difficultyOffset,
      difficultyLevel: difficultyOffset + 1, difficultyRank: difficultyOffset + 1,
      sourceStructurePreserved: true, answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      questionModel: { studentCeilingTarget, studentRange, notebooksPrepared, notebooksPerStudent },
      answerModel: { leftoverRange, attainableLeftovers: sortedAttainable }
    });
  }

  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52NotebookRangeMission3Installed) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const isType = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    const resolves = type => type && type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true;
    generators.generatorKey = type => !isType(type) ? previousKey(type) : resolves(type) ? generatorKey : "";
    generators.generate = (type, rank, difficulty, seed, variant = 0) => !isType(type) ? previousGenerate(type, rank, difficulty, seed, variant) : resolves(type) ? getQuestion(variant, difficulty ?? 0) : null;
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    Object.defineProperty(generators, "__source52NotebookRangeMission3Installed", { value: true });
    return true;
  }

  return Object.freeze({ sourceItemId, generatorKey, pools, getQuestion, install, publisherKeyVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_ROUNDED_COUNT_MISSION1 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u1-e4-mission-1-rounded-count";
  const generatorKey = "source52RoundedCountMission1";
  const originalId = "5-2-u1-e4-mission-1-rounded-count-original";
  const originalKey = "source52RoundedCountMission1Original";
  const pools = Object.freeze([
    Object.freeze({ hundredTarget: 2300, tenCeilingTarget: 2350 }),
    Object.freeze({ hundredTarget: 3700, tenCeilingTarget: 3650 }),
    Object.freeze({ hundredTarget: 4800, tenCeilingTarget: 4850 })
  ]);
  const offsets = Object.freeze([-100, 0, 100]);
  // 2026-12-02: 원문 유형도 pool 0(원문 1200·1200)에 같은 조건 구조의 변형 pool 1·2를 더한다(유사문항 값과 겹치지 않게 고름, 독립 Python 검산).
  const originalPools = Object.freeze([
    Object.freeze({ hundredTarget: 1200, tenCeilingTarget: 1200 }),
    Object.freeze({ hundredTarget: 6500, tenCeilingTarget: 6500 }),
    Object.freeze({ hundredTarget: 7400, tenCeilingTarget: 7450 })
  ]);
  const format = value => Number(value).toLocaleString("ko-KR");

  function getQuestion(variant = 0, difficultyOffset = 0, original = false) {
    if (!Number.isSafeInteger(variant) || variant < 0 || variant >= (original ? originalPools.length : pools.length) || ![-1, 0, 1].includes(difficultyOffset)) return null;
    if (original) difficultyOffset=0;
    const itemId=original ? originalId : sourceItemId;
    const pool = original ? originalPools[variant] : pools[variant];
    const delta = offsets[difficultyOffset + 1];
    const hundredTarget = pool.hundredTarget + delta;
    const tenCeilingTarget = pool.tenCeilingTarget + delta;
    const hundredRange = [hundredTarget - 50, hundredTarget + 49];
    const ceilingRange = [tenCeilingTarget - 9, tenCeilingTarget];
    const commonRange = [Math.max(hundredRange[0], ceilingRange[0]), Math.min(hundredRange[1], ceilingRange[1])];
    if (commonRange[0] > commonRange[1]) return null;
    const count = commonRange[1] - commonRange[0] + 1;
    const prompt = `어떤 자연수를 반올림하여 백의 자리까지 나타내면 ${format(hundredTarget)}이고, 올림하여 십의 자리까지 나타내면 ${format(tenCeilingTarget)}입니다. 두 조건을 모두 만족하는 자연수는 모두 몇 개인가요?`;
    const solution = `<ol><li>백의 자리까지 반올림하여 ${format(hundredTarget)}이 되는 자연수는 ${format(hundredRange[0])}부터 ${format(hundredRange[1])}까지입니다.</li><li>십의 자리까지 올림하여 ${format(tenCeilingTarget)}이 되는 자연수는 ${format(ceilingRange[0])}부터 ${format(ceilingRange[1])}까지입니다.</li><li>두 범위의 공통 부분은 ${format(commonRange[0])}부터 ${format(commonRange[1])}까지입니다.</li><li>${format(commonRange[1])}−${format(commonRange[0])}+1=${count}이므로 모두 ${count}개입니다.</li></ol>`;
    return Object.freeze({
      prompt: `<div data-source-item="${itemId}" data-source-item-id="${itemId}" data-pool-index="${variant}" data-variant="${variant}" data-difficulty-offset="${difficultyOffset}" data-level="${difficultyOffset + 1}"><p>${prompt}</p></div>`,
      answer: `${count}개`,
      solution: `<div data-source-answer="${itemId}">${solution}</div>`,
      sourceItemId: itemId,
      generator: original ? originalKey : generatorKey,
      generationMode: "fixed-verified-pool",
      verifiedPoolIndex: variant,
      verifiedVariantCount: original ? originalPools.length : pools.length,
      verifiedVariantTarget: original ? originalPools.length : pools.length,
      verifiedVariantId: `${itemId}:v${variant}`,
      difficultyOffset,
      difficultyLevel: difficultyOffset + 1,
      difficultyRank: difficultyOffset + 1,
      sourceStructurePreserved: true,
      answerVisualRequired: false,
      answerVisualStatus: "not-required",
      publisherKeyVerified: false,
      publisherAnswerVerified: false,
      handwrittenAnswerVerified: false,
      answerVerification: "independent-calculation-user-authorized",
      questionModel: { hundredTarget, tenCeilingTarget, hundredRange, ceilingRange, commonRange },
      answerModel: { count }
    });
  }

  function getOriginal(variant=0,difficultyOffset=0) { return getQuestion(variant,difficultyOffset,true); }
  function install(target) {
    const generators = target?.HSE_GENERATORS;
    if (!generators || typeof generators.generatorKey !== "function" || typeof generators.generate !== "function") return false;
    if (generators.__source52RoundedCountMission1Installed) return true;
    const previousKey = generators.generatorKey.bind(generators);
    const previousGenerate = generators.generate.bind(generators);
    const isType = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey || type.id === originalId || type.sourceItemId === originalId || type.generatorKey === originalKey);
    const resolves = type => type && ((type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey) || (type.id === originalId && type.sourceItemId === originalId && type.generatorKey === originalKey)) && type.reviewLocked === false && type.sourceVerified === true;
    generators.generatorKey = type => !isType(type) ? previousKey(type) : resolves(type) ? type.generatorKey : "";
    generators.generate = (type, rank, difficulty, seed, variant = 0) => !isType(type) ? previousGenerate(type, rank, difficulty, seed, variant) : resolves(type) ? (type.id === originalId ? getOriginal(variant, difficulty ?? 0) : getQuestion(variant, difficulty ?? 0)) : null;
    if (Array.isArray(generators.names) && !generators.names.includes(generatorKey)) generators.names.push(generatorKey);
    if (Array.isArray(generators.names) && !generators.names.includes(originalKey)) generators.names.push(originalKey);
    Object.defineProperty(generators, "__source52RoundedCountMission1Installed", { value: true });
    return true;
  }
  return Object.freeze({ sourceItemId, generatorKey, pools, offsets, getQuestion, getOriginal, install, publisherKeyVerified: false });
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
