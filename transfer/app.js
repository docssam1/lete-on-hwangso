'use strict'
const app=document.querySelector('#app')
const sheet=document.querySelector('#print')
const printFonts=Promise.allSettled([document.fonts.load('400 10.5pt ExamSerif','가'),document.fonts.load('600 11pt P','가')])
const names=['4-2 일품 선발','4-2 실력 이상','5-1 일품 선발','5-2 일품 선발','6-1 일품 선발','5-1 실력 이상','6-1 실력 이상']
const codes=['t42i','t42s','t51i','t52i','t61i','t51s','t61s']
const upper=()=>codes[course]==='t61s'
const advanced=()=>upper()||codes[course]==='t51s'
const startGrade=()=>upper()?'6-1':advanced()?'5-1':course<2?'4-2':ranges[course-1][0]
const newCourse=()=>course>=2
const rounds=['1회','2회','3회','4회','최종회']
const areas=['수와 연산','수와 연산','도형과 측정','도형과 측정','자료와 가능성','변화와 관계']
const ranges=[
 ['4-2','4-1','4-1'],
 ['5-1','4-2','4-1~4-2'],
 ['5-2','5-1','5-1'],
 ['6-1','5-2','5-1~5-2']
]
const scope=()=>upper()?'초5-1~5-2 · 두 학기':advanced()?'초4-1~4-2 · 두 학기':'초'+(newCourse()?ranges[course-1][1]:ranges[0][course+1])+' · 한 학기'
const cutSource='https://academy.prompie.com/academies/detail/mzgu8sz/생각하는황소학원/'
const units=()=>[...new Set(list().map(q=>q.unit))].sort((a,b)=>advanced()?list().find(q=>q.unit===a).grade.localeCompare(list().find(q=>q.unit===b).grade):0)
const areaFor=unit=>/삼각형|사각형|다각형|대칭|직육면체|각도|평면도형|합동/.test(unit)?'도형과 측정':/그래프|평균|가능성/.test(unit)?'자료와 가능성':/규칙|대응/.test(unit)?'변화와 관계':'수와 연산'
let key,student
let saved={},previousExams={}
let course=0,round=0,view='home',wrong=[],number=0,variant=0,step=0,onlyWrong=false,amount=3,finish=false
// 두 상품(일품 선발, 실력 이상)은 따로 승인받는다. 순서는 names 와 같다.
const allowed=c=>window.LO_GATE.has(codes[c])
const originalExams=courses.map((first,c)=>[first,...extraRounds[c]].map((set,r)=>set.concat(additions[c][r])))
const previousEdition=originalExams.map((sets,c)=>sets.map((set,r)=>set.map((q,i)=>{
 const additional=r===0&&extraPractice[c][i+1]
 return revisedItems[c][r][i+1]||(additional?{...q,variants:[...q.variants,additional]}:q)
})))

// The first answer of the previous 4-2 final 30 asks for the sum of the two half-angles.
previousEdition[1][4][29].variants.forEach(v=>{
 const answer=parseInt(v.a,10)
 v.steps[v.steps.length-1]='두 이등분선 사이의 각은 '+(180-answer)+'°이고, 구하는 두 각의 합은 180°−'+(180-answer)+'°='+answer+'°입니다.'
})
previousEdition[1][4][29].silent=true
const exams=previousEdition.map((sets,c)=>sets.map((set,r)=>set.map((q,i)=>edition3[c][r][i+1]||q)))
let prior=false
const list=()=>(prior==='old'?originalExams:prior?previousEdition:exams)[course][round]
const voiceEnabled=()=>!variant&&!list()[number].silent&&!newCourse()
const points=2.5
const score=misses=>(list().length-misses.length)*points
const title=()=>names[course]+' · '+rounds[round]+(prior?' · 이전 시험':'')
const originalRecord=()=>newCourse()?codes[course]+'-'+round:round===0?course:course+'-'+round
const recordKey=id=>prior==='old'?id:(prior?'rev2-':'rev3-')+id
const record=()=>recordKey(originalRecord())
const historyOf=()=>saved[record()]||[]
const last=()=>historyOf().at(-1)
const all=()=>list().map((_,i)=>i)
const button=(act,label,css='',id='')=>'<button data-act="'+act+'" class="'+css+'" data-id="'+id+'">'+label+'</button>'
const tidy=html=>{const box=document.createElement('template');box.innerHTML=html;return box.innerHTML}
const frac=s=>tidy(s.replace(/(\d+)\/(\d+)/g,'<span class="math-fraction"><span>$1</span><span>$2</span></span>'))
function avatar(end){
 const clip=end?'g4':'t7'
 const audio=end?'':'<audio preload="none" src="assets/welcome-'+(round+1)+'.m4a?v=2"></audio>'
 return '<button class="avatar" data-act="avatar" aria-label="음성 재생" aria-pressed="false"><img alt="" src="assets/'+clip+'.webp"><canvas width="256" height="256" hidden></canvas><video playsinline preload="none" src="assets/'+clip+'.mp4" hidden></video>'+audio+'<span class="speaker" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="sound-on" d="M16 9q3 3 0 6M19 5q6 7 0 14"/><path class="sound-off" d="m16 10 5 5m0-5-5 5"/></svg></span></button>'
}
function play(){
 const box=app.querySelector('.avatar'),v=box.querySelector('video'),img=box.querySelector('img'),canvas=box.querySelector('canvas')
 const voice=box.querySelector('audio')||v
 if(!voice.paused){voice.pause();return}
 if(voice.ended)voice.currentTime=0
 v.muted=voice!==v
 v.loop=voice!==v
 const label=text=>{
  box.setAttribute('aria-pressed',String(!voice.paused))
  box.setAttribute('aria-label',text)
 }
 const failed=error=>{
  if(!box.isConnected||error.name==='AbortError')return
  if(error.name==='NotAllowedError'){
   box.dataset.blocked='true'
   label('음성 재생')
  }else label('재생 불가')
 }
 delete box.dataset.blocked
 voice.onpause=()=>{
  if(!voice.paused)return
  if(voice!==v)v.pause()
  v.hidden=true;img.hidden=false;canvas.hidden=true
  label('음성 재생')
 }
 const file=location.protocol==='file:'
 const temp=document.createElement('canvas')
 temp.width=256;temp.height=512
 const g=temp.getContext('2d',{willReadFrequently:true}),out=canvas.getContext('2d')
 function draw(){
  if(!box.isConnected||voice.paused||v.paused)return
  if(v.readyState>=2&&v.videoHeight===v.videoWidth*2){
   g.drawImage(v,0,0,256,512)
   const pic=g.getImageData(0,0,256,256),alpha=g.getImageData(0,256,256,256).data
   for(let i=0;i<alpha.length;i+=4)pic.data[i+3]=alpha[i]
   out.putImageData(pic,0,0)
   img.hidden=true;canvas.hidden=false
  }
  requestAnimationFrame(draw)
 }
 const playback=voice.play()
 // 따로 녹음한 인사 음성에는 영상 입 모양이 맞지 않아, 이때는 영상을 틀지 않고 사진만 둔다.
 playback.then(()=>{
  if(!box.isConnected||voice.paused)return
  label('음성 일시정지')
  if(!file)draw()
 }).catch(error=>{v.pause();failed(error)})
}
function home(){
 return '<section class="hero"><div><h1>편입 모의고사</h1><p>응시할 과정을 골라 주세요.</p></div>'+avatar(false)+'</section><div id="courses">'+courseDetails()+'</div>'
}
function admissionGuide(){
 const table=(head,rows)=>'<table><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr><th>'+r[0]+'</th>'+r.slice(1).map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
 const list=items=>'<ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>'
 const head=['시작반','대상·레벨','편입 시험일','수업 시작']
 return '<details class="ranges admit"><summary>편입과정 일정 안내</summary>'+
 '<p>2026년 12월 14일에 나온 편입 안내를 정리했습니다. 내용은 거의 전국 공통이지만 날짜·시간·모집 과정은 지점마다 다를 수 있으니, 응시할 지점에 꼭 확인하세요.</p>'+
 '<h3>시험</h3>'+list(['40문제, 1시간 50분','응시료는 없습니다. 연필·지우개·물통을 챙기세요.','시험 시간: 수요일 17:30 또는 19:30, 토요일 11:00 또는 14:30','결과 발표: 응시한 다음 주 화요일 오후 8시 이후'])+
 '<h3>예약</h3>'+list(['문자로 미리 예약한 학생만 응시할 수 있습니다.','수강할 지점에 예약하세요.','알려 줄 내용: 응시 날짜, 교시, 모집 과정, 생년월일, 학년, 학교, 학생 이름'])+
 '<h3>응시 전에 확인하세요</h3>'+list(['대상 학년은 2026년 학년 기준입니다. 대상이 아니면 시험이 무효가 됩니다.','같은 종류의 편입 시험은 모든 지점을 통틀어 한 번만 볼 수 있습니다. (초등·중등 입학시험 제외)','재원생과 퇴원 후 6개월이 지나지 않은 학생은 응시할 수 없습니다.','6개월이 지났어도 이미 배운 과정으로는 입학·편입할 수 없습니다.','시험을 본 뒤에는 수강 지점을 바꿀 수 없습니다.','빈자리를 채우는 시험이라 모집 인원이 정해지지 않을 수 있습니다.','시험 날짜가 여럿이면 먼저 본 학생이 반 배정에서 앞섭니다. 같은 날은 순서를 따지지 않습니다.','수업 시작일은 수강 요일에 따라 다를 수 있습니다.'])+
 '<h3>초등 편입 일정 (2027년)</h3>'+table(head,[
  ['4-2','초2·3<br>실력·심화','1월 13·16·20·23일','1/26~'],
  ['4-2','초2·3<br>일품','2월 17·20·24·27일<br>3월 3·6·10일','2/27~'],
  ['5-1','초3·4<br>실력·심화','3월 10·13·17·20일','3/22~'],
  ['5-2','초4<br>일품','2월 17·20·24·27일','3/10~'],
  ['6-1','초3·4<br>일품','2월 3·10·13·16·20일','2/22~']])+
 '<p>대상 학년은 2026년 학년입니다. 시험 범위는 위의 「시작반별 편입 시험 범위」를 보세요.</p>'+
 '<details class="admit-more"><summary>중등·고등 시작반 일정</summary><h3>중등</h3>'+table(head,[
  ['중1','초3·4 모든 레벨<br>초5 프라임','2월 13·17·20·24·27일','3/2~'],
  ['중2','초4·5<br>프라임·어드밴스','2월 13·17·20·24·27일','3/2~'],
  ['중3','초4·5<br>프라임·어드밴스·에센스','1월 20·23·27·30일<br>2월 3일','2/10~']])+
 '<p>시험 범위: 중1 시작반은 초4~6, 중2·중3 시작반은 바로 앞 학년 과정입니다.</p><h3>고등</h3>'+table(['대상','레벨','편입 시험일','수업 시작'],[
  ['초5','Light·Plus','2월 17·20·24·27일','3/2~'],
  ['초5·6','Light·Plus<br>실력정석','5월 19·22·25·29일','6/1~'],
  ['초5·6','Light·Plus<br>실력정석','8월 18·21·25·28일','9/1~'],
  ['초5·6','Light·Plus','11월 17·20·24·27일','12/1~']])+
 '<p>시험 범위: 중1~3 과정입니다.</p></details></details>'
}
function rangeGuide(){
 return '<details class="ranges"><summary>시작반별 편입 시험 범위</summary><table><thead><tr><th>시작반</th><th>일품</th><th>실력·심화</th></tr></thead><tbody>'+
 ranges.map(([start,one,two])=>'<tr><th>'+start+'</th><td>'+one+' · 한 학기</td><td>'+two+' · '+(two===one?'한 학기':'두 학기')+'</td></tr>').join('')+
 '</tbody></table></details>'+admissionGuide()
}
function courseDetails(){
 const previous=newCourse()?null:previousExams[originalRecord()]?.at(-1)
 const versionLink=prior?button('version','새 시험으로','','current'):
  (saved['rev2-'+originalRecord()]?.length?button('version','이전 시험·기록 보기','','previous'):'')+
  (!newCourse()&&saved[originalRecord()]?.length?button('version','첫 시험 기록 보기','','old'):'')
 const oldResult=previous?'<p>이전 20문항 기록 · '+(20-previous.length)+'개 정답'+(previous.length?' · 오답 '+previous.map(i=>i+1+'번').join(', '):'')+'</p>':''
 return '<div class="tabs course-tabs">'+names.map((n,i)=>button('course',allowed(i)?n:n+' · 승인 필요',i===course?'active':allowed(i)?'':'locked',i)).join('')+'</div>'+
 '<nav class="tabs rounds" aria-label="회차 선택">'+rounds.map((r,i)=>button('round',r,i===round?'active':'',i)).join('')+'</nav>'+
 '<section class="paper"><div class="row"><div><small>'+names[course]+'</small><h2>'+rounds[round]+(prior?' 이전 시험':' 모의고사')+'</h2></div><strong>'+(last()?score(last())+'점':'100점 만점')+'</strong></div>'+
 '<p>'+scope()+' · 110분 · '+list().length+'문항 · 문항당 '+points+'점'+(last()?' · '+(list().length-last().length)+'개 정답':'')+'</p>'+oldResult+
 '<div class="actions six">'+button('print','시험지 인쇄','primary')+button('key','정답표 인쇄')+button('answers','정답·풀이 인쇄')+button('wrongPrint','문제 골라 인쇄')+button('grade','채점·진단')+button('study','학습 도우미')+'</div>'+
 (last()||versionLink?'<div class="links">'+(last()?button('result','최근 진단 보기'):'')+versionLink+'</div>':'')+'<p class="notice" role="status"></p></section>'+
 rangeGuide()
}
function nums(ids,act){
 return '<div class="nums">'+ids.map(i=>button(act,i+1,(act==='mark'?wrong.includes(i):i===number)?'active':'',i)).join('')+'</div>'
}
let answerMode=false,answers=[]
function normalizedAnswer(value){
 return String(value).normalize('NFKC').trim().replace(/\s/g,'').replace(/(\d),(?=\d{3}(?:\D|$))/g,'$1').replace(/도$/,'°').replace(/−/g,'-')
}
function matchAdvanced(input,answer){
 const parse=value=>String(value).replace(/<span class="math-fraction"[^>]*><span>([^<]+)<\/span><span>([^<]+)<\/span><\/span>/g,' $1/$2').replace(/<[^>]+>/g,'').replace(/(cm|m)(?:²|\^2|2)/gi,'$1').replace(/제곱센티미터|제곱미터|제곱cm|제곱m/gi,'').normalize('NFKC').replace(/<span class="math-fraction"><span>(\d+)<\/span><span>(\d+)<\/span><\/span>/g,' $1/$2')
  .replace(/(\d),(?=\d{3}(?:\D|$))/g,'$1').replace(/(\d+)\s*와\s*/g,'$1,').replace(/도/g,'°')
  .replace(/(몫|나머지|번째|개|장|권|원|칸|명|상자|cm|m|L|°|번|초|점|쪽|줄|자리)/gi,'').trim()
 const parts=v=>parse(v).split(/\s*[,，]\s*/).map(s=>s.trim())
 const numeric=s=>{
  const f=s.match(/^(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/)
  if(f&&Number(f[3]))return Number(f[1]||0)+Number(f[2])/Number(f[3])
  return /^\d+(?:\.\d+)?$/.test(s)?Number(s):NaN
 }
 const a=parts(input),b=parts(answer)
 if(normalizedAnswer(input)===normalizedAnswer(answer.replace(/<[^>]*>/g,''))&&input.trim())return true
 return a.length===b.length&&a.every((s,i)=>s!==''&&(s===b[i]||Math.abs(numeric(s)-numeric(b[i]))<1e-9))
}
function matchesAnswer(input,answer){
 if(!prior||advanced())return matchAdvanced(input,answer)
 const a=normalizedAnswer(input),b=normalizedAnswer(answer)
 if(!a)return false
 if(a===b)return true
 const fraction=v=>v.match(/^(\d+)\/(\d+)$/)
 const f=fraction(a),g=fraction(b)
 if(f&&g&&Number(f[2])&&Number(g[2]))return Number(f[1])*Number(g[2])===Number(g[1])*Number(f[2])
 const simple=b.match(/^(\d+)(?:개|명|장|원|칸|번|층|배|일|시간|분|마리|권|쪽|°|cm|kg|L|자루|묶음|번째|가지|그루|대|상자|봉지)?$/)
 return Boolean(simple&&a===simple[1])
}
function grade(){
 const fields=all().map(i=>'<label class="answer-input">'+(i+1)+'번<input aria-label="'+(i+1)+'번 답" autocomplete="off" maxlength="320" value=""></label>').join('')
 return '<section class="paper"><small>'+title()+'</small><h1>채점·진단</h1><div class="tabs">'+button('inputMode','답 입력',answerMode?'active':'')+button('markMode','오답 번호 선택',answerMode?'':'active')+'</div>'+
 (answerMode?'<p>답을 입력하세요. 빈칸은 오답으로 처리합니다. 채점 전에 틀린 번호를 확인하고 수정할 수 있어요.</p>'+(advanced()?'<p>분수는 3/5, 대분수는 1 3/5로 쓰세요. 답이 여러 개면 쉼표로 구분하세요.</p>':'')+'<div class="answer-fields">'+fields+'</div>':
 '<p>틀린 번호만 선택하세요. 한 문제에 '+points+'점이에요.</p>'+[all().slice(0,20),all().slice(20)].map(ids=>'<div class="group"><b>'+(ids[0]+1)+'~'+(ids.at(-1)+1)+'번</b>'+nums(ids,'mark')+'</div>').join(''))+
 '<div class="row footer">'+(answerMode?button('check','오답 확인')+button('autoGrade','채점·유사문제 보기','primary'):button('clear','선택 지우기')+button('save',wrong.length?'오답 '+wrong.length+'개로 채점':'모두 맞았어요','primary'))+'</div><p class="notice" role="status"></p></section>'
}
function progress(){
 const pointsByRound=rounds.map((_,r)=>{
  const id=newCourse()?codes[course]+'-'+r:r===0?course:course+'-'+r
  const result=saved[recordKey(id)]?.at(-1)
  return result?score(result):null
 })
 const pts=pointsByRound.map((v,i)=>[55+92*i,116-v])
 const guides=[0,50,100].map(v=>'<path d="M35 '+(116-v)+'H442" stroke="#c9d4cf"/><text x="27" y="'+(120-v)+'" text-anchor="end">'+v+'</text>').join('')
 const lines=pts.map(([x,y],i)=>i&&pointsByRound[i]!=null&&pointsByRound[i-1]!=null?'<path d="M'+pts[i-1].join(' ')+'L'+x+' '+y+'" stroke="#176455" stroke-width="2"/>':'').join('')
 const dots=pts.map(([x,y],i)=>{
  const v=pointsByRound[i]
  const point=v==null?'':'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#176455"/><text x="'+x+'" y="'+(y-7)+'" font-weight="700">'+v+'</text>'
  return '<g text-anchor="middle">'+point+'<text x="'+x+'" y="140">'+rounds[i]+'</text></g>'
 }).join('')
 return '<svg class="progress" viewBox="0 0 460 150" role="img" aria-label="'+rounds.map((n,i)=>n+' '+(pointsByRound[i]==null?'미응시':pointsByRound[i]+'점')).join(', ')+'">'+guides+lines+dots+'</svg>'
}
function diagnosis(misses,printing=false){
 const history=historyOf(),previous=history.at(-2)
 const repeat=misses.filter(i=>previous?.includes(i))
 const total=score(misses)
 const groups=units().map(unit=>{
  const ids=all().filter(n=>list()[n].unit===unit)
  const errors=ids.filter(n=>misses.includes(n))
  return {unit,grade:list()[ids[0]].grade,area:areaFor(unit),errors,count:ids.length,rate:Math.round((ids.length-errors.length)*100/ids.length)}
 })
 const priority=groups.filter(g=>g.errors.length).sort((a,b)=>a.rate-b.rate||b.errors.length-a.errors.length)
 const tips=['만·억·조를 네 자리씩 끊어 쓰고, 같은 단위끼리 비교해 보세요.','몫에 나누는 수를 곱하고 나머지를 더해 처음 수를 확인하세요.','그림에서 알고 있는 각을 먼저 표시하고 직각과 평각을 찾아보세요.','모눈의 한 칸을 골라 움직이기 전과 후의 자리를 짚어 보세요.','눈금 한 칸이 얼마인지 구한 뒤 막대마다 값을 적어 보세요.','처음 세 항을 적고 무엇이 반복되거나 얼마나 커지는지 살펴보세요.']
 const first=priority[0]
 const focus=repeat[0]??first?.errors[0]
 const task=first?list()[focus].name:''
 const strategy=advanced()&&first?list()[focus].tip:newCourse()?'문제의 조건을 표시한 뒤 풀이를 한 단계씩 따라가 보세요.':/겹치|이어 붙인 길이/.test(task)&&task.includes('길이')?'띠의 수와 겹치는 곳의 수를 따로 세어 보세요.':/휴식/.test(task)?'마지막 바퀴를 끝낸 뒤에도 쉬는지 확인하세요.':/나머지|몫|나누어/.test(task)?tips[1]:/가격|입장권|요금|거스름돈/.test(task)?'처음 낸 돈과 실제로 쓴 돈을 구분하고 물건별 금액을 적어 보세요.':/등분|각도기|평각|삼각형/.test(task)?'아는 각을 표시하고 구하려는 각과 합이 얼마인지 찾아보세요.':/막대|눈금/.test(task)?tips[4]:/회전|뒤집기|밀기/.test(task)?tips[3]:/규칙|배열/.test(task)?tips[5]:first?tips[['큰 수','곱셈과 나눗셈','각도','평면도형의 이동','막대그래프','규칙 찾기'].indexOf(list()[focus].unit)]:''
 const advice=first?'먼저 '+(focus+1)+'번 ‘'+list()[focus].name+'’을 다시 풀어 보세요. '+strategy:'모든 문항을 맞혔어요. 다음 회차에서는 풀이 시간을 기록해 보세요.'
 const old=previous?'지난 채점보다 '+(total===score(previous)?'같은 점수':Math.abs(total-score(previous))+'점 '+(total>score(previous)?'상승':'하락'))+' · 다시 틀린 문제 '+(repeat.length?repeat.map(i=>i+1+'번').join(', '):'없음'):''
 const guide=course===1?'<div class="cut"><b>4-2 편입 합격 기준</b> '+(printing?'':'<a href="'+cutSource+'" target="_blank" rel="noopener">공지 보기 ↗</a>')+
  [['실력',50],['심화',70]].map(([name,cut])=>'<div><b>'+name+' '+cut+'점</b><span>'+(total>=cut?'기준 도달':(cut-total)+'점 부족 · '+(cut-total)/points+'문제 더 맞히기')+'</span></div>').join('')+'</div>':''
 const report='<section class="diagnosis report"><h2>'+startGrade()+' 편입 학습 진단</h2><p>'+title()+' · '+scope()+' · '+list().length+'문항</p>'+
  '<div class="summary"><strong>'+total+'점</strong><span>정답 '+(list().length-misses.length)+'개</span><span>오답 '+misses.length+'개</span></div>'+
  guide+'<h3>회차별 점수</h3>'+progress()+(old?'<p>'+old+'</p>':'')+
  '<h3>단원별 정답률</h3>'+groups.map(g=>'<div class="rate"><b>'+(g.grade?g.grade+' ':'')+g.unit+'</b><meter min="0" max="100" value="'+g.rate+'"></meter><span>'+g.rate+'%</span><span>'+(g.count-g.errors.length)+' / '+g.count+'</span></div>').join('')+
  '<h3>복습 순서</h3><p>'+advice+'</p>'+(first?'<p>오답률이 높은 단원부터 '+priority.map(g=>g.unit).join(' → ')+'</p>':'')+'</section>'
 const rows=priority.flatMap(g=>g.errors.map(i=>'<div class="error-row"><span>'+(printing?(i+1)+'번':button('review',(i+1)+'번','',i))+'</span><span>'+(g.grade?'초'+g.grade+' · ':'')+g.area+' · '+g.unit+'</span><span>'+list()[i].name+(repeat.includes(i)?' · 재오답':'')+'</span></div>'))
 const section=items=>'<section class="diagnosis errors"><h3>오답 유형 · '+scope()+'</h3>'+items.join('')+'</section>'
 if(!printing)return report+(rows.length?section(rows):'')
 const pages=[report]
 for(let i=0;i<rows.length;i+=20)pages.push(section(rows.slice(i,i+20)))
 return pages.map((body,i)=>'<section class="page diagnostic-page"><header><b>황소 · '+title()+'</b><span>'+(i+1)+' / '+pages.length+'</span></header>'+body+'</section>').join('')
}

function similar(misses){
 if(!misses.length)return ''
 const items=misses.flatMap(i=>list()[i].variants.slice(1).map((v,j)=>({v,i,j})))
 return '<section class="paper similar"><h2>오답 복습</h2><p>오답 '+misses.length+'문항 · 유사문제 '+items.length+'문항</p><div class="print-box"><div class="row"><b>오답 인쇄</b><span class="count" role="status"></span></div>'+printChoices()+
 '<div class="tools">'+button('simPrint','문제지 인쇄','primary')+button('simKey','정답만 인쇄')+button('simAnswers','정답·풀이 인쇄')+'</div></div>'+
 items.map(({v,i,j})=>'<article class="sim">'+(j===0?'<label><input type="checkbox" data-sim-number="'+i+'" checked> 원문 '+(i+1)+'번 · '+list()[i].name+'</label>':'')+'<small>유사문제 '+(j+1)+'</small><div class="question">'+frac(v.p)+'<details><summary>정답·풀이 보기</summary>'+handwriting(v,v.steps.length)+'</details></div>'+button('simStudy','손글씨 풀이','',i+':'+(j+1))+'</article>').join('')+
 '</section>'
}
function result(){
 const misses=last()
 picked=new Set(misses)
 printMode='both'
 amount=newCourse()?1:3
 return '<section class="paper"><div class="row"><h1>채점 결과</h1>'+(finish?avatar(true):'')+'</div>'+
 '<div class="actions">'+(misses.length?button('bundle','진단지·오답·유사문제 인쇄','primary')+button('review','오답 풀이 보기','',misses[0])+button('wrongPrint','오답 골라 인쇄'):button('study','학습 도우미'))+button('diagnosis','진단지 인쇄')+'</div>'+
 diagnosis(misses)+
 '<div class="links">'+button('grade','다시 채점')+button('home','다른 과정 보기')+'</div><p class="notice" role="status"></p></section>'+similar(misses)
}
function handwriting(v,count){
 return '<div class="board" aria-live="polite">'+v.steps.slice(0,count).map((s,i)=>'<div class="ink-line"><span class="ink-index">'+(i+1)+'</span><div>'+frac(s)+'</div></div>').join('')+
 (count===v.steps.length?'<strong>답 <span>'+frac(v.a)+'</span></strong>':'')+'</div>'
}
function study(){
 const t=list()[number],v=t.variants[variant],ids=onlyWrong?last():all()
 const recent=last()?.includes(number)
 const heading=variant?'유사문제 '+variant:'시험 문제'
 return '<div class="row head"><div><small>'+title()+'</small><h2>학습 도우미</h2></div>'+button(last()?'result':'home',last()?'진단 보기':'시험지로')+'</div>'+
 '<div class="desk"><aside><div class="tabs">'+button('all','전체',onlyWrong?'':'active')+button('wrong','오답만',onlyWrong?'active':'')+'</div>'+
 '<details class="numbers" open><summary>문항 선택 · '+(number+1)+'번</summary>'+nums(ids,'number')+'</details><p class="notice" role="status"></p></aside>'+
 '<article class="paper"><small>'+(t.grade?'초'+t.grade+' · ':'')+t.unit+' · '+(number+1)+'번'+(recent?' · 오답':'')+'</small><h2>'+t.name+'</h2><div class="tabs">'+t.variants.map((v,i)=>button('variant',i?'유사 '+i:'시험 문제',i===variant?'active':'',i)).join('')+'</div>'+
 '<div class="question"><div class="problem-text">'+frac(v.p)+'</div>'+handwriting(v,step)+'</div>'+
 '<div class="controls"><div class="playback">'+button('playBoard',step===v.steps.length?'↻ 다시 재생':'▷ 손글씨 풀이','primary')+'<span aria-live="polite">'+heading+' · '+step+' / '+v.steps.length+' 단계</span></div>'+
 '<div class="tools">'+button('prevStep','이전 단계')+button('nextStep','다음 단계')+button('show','풀이 전체')+button('hide','풀이 가리기')+'</div></div>'+
 '<div class="row footer">'+button('prev','← 이전 문제')+button('next','다음 문제 →')+'</div></article></div>'
}

let writing=null
const voice=new Audio()
function say(part,done){
 voice.onended=voice.onerror=done||null
 const clip=course+'-'+round+'-'+String(number+1).padStart(2,'0')+'-'+part
 voice.src=prior!=='old'&&revisedItems[course][round][number+1]?'voice/rev-'+clip+'.m4a':'voice/'+clip+'.mp3?v=2'
 voice.play().catch(error=>{if(error.name!=='AbortError'&&done)done()})
}
function sayStep(){
 const v=list()[number].variants[variant]
 if(!voiceEnabled()||!step)return
 say(step,step===v.steps.length?()=>say('a'):null)
}
function stopBoard(){
 voice.onended=voice.onerror=null
 voice.pause()
 if(writing)writing.line.cancel()
 writing=null
}
function playBoard(){
 const control=app.querySelector('[data-act="playBoard"]')
 if(writing){
  writing.paused=!writing.paused
  if(!writing.drawn)writing.paused?writing.line.pause():writing.line.play()
  if(!writing.spoken)writing.paused?voice.pause():voice.play().catch(()=>{})
  control.textContent=writing.paused?'▷ 이어서 보기':'Ⅱ 일시정지'
  if(!writing.paused)writing.advance()
  return
 }
 const v=list()[number].variants[variant]
 if(step===v.steps.length||step===1)step=0
 function writeLine(){
  step++
  draw()
  const line=app.querySelector('.board .ink-line:last-of-type')
  const answer=app.querySelector('.board strong')
  if(answer)answer.hidden=true
  app.querySelector('[data-act="playBoard"]').textContent='Ⅱ 일시정지'
  line.scrollIntoView({block:'nearest'})
  const duration=matchMedia('(prefers-reduced-motion:reduce)').matches?1:Math.min(3200,Math.max(900,line.textContent.length*65))
  const now={line:line.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration, easing:'linear'}),drawn:false,spoken:!voiceEnabled(),paused:false}
  now.advance=()=>{
   if(writing!==now||now.paused||!now.drawn||!now.spoken)return
   writing=null
   if(step<v.steps.length)return writeLine()
   answer.hidden=false
   answer.scrollIntoView({block:'nearest'})
   app.querySelector('[data-act="playBoard"]').textContent='↻ 다시 재생'
   if(voiceEnabled())say('a')
  }
  writing=now
  now.line.onfinish=()=>{now.drawn=true;now.advance()}
  if(voiceEnabled())say(step,()=>{now.spoken=true;now.advance()})
 }
 writeLine()
}
function draw(){
 stopBoard()
 app.querySelectorAll('audio,video').forEach(media=>media.pause())
 app.innerHTML=({home,grade,result,study})[view]()
 app.classList.toggle('entry-paper',newCourse())
 sheet.classList.toggle('entry-paper',newCourse())
 document.querySelector('.back').hidden=view==='home'
 if(view==='result'&&last().length)countPicked(app.querySelector('.similar'))
 if(view==='study'){
  const v=list()[number].variants[variant],ids=onlyWrong?last():all()
  const disable=(act,flag)=>app.querySelector('[data-act="'+act+'"]').disabled=flag
  disable('prev',number===ids[0]);disable('next',number===ids.at(-1))
  disable('prevStep',!step);disable('nextStep',step===v.steps.length)
  if(step&&!newCourse()&&!list()[number].silent)annotate(v)
  if(step&&((newCourse()&&!prior)||list()[number].silent))highlightGiven(v)
  if(step&&advanced()&&prior)markSolution(v)
  if(matchMedia('(max-width:780px)').matches)app.querySelector('.numbers').open=false
  inkTools.mount(app.querySelector('.problem-text'),record()+':'+number+':'+variant,'svg,img')
 }
}
function markSolution(v){
 const svg=app.querySelector('.problem-text svg')
 if(!svg)return
 const labels=[...svg.querySelectorAll('text')]
 const [, ,width,height]=svg.getAttribute('viewBox').split(' ').map(Number)
 const ink=(x,y,value)=>{
  const t=document.createElementNS('http://www.w3.org/2000/svg','text')
  t.setAttribute('x',x)
  t.setAttribute('y',y)
  t.setAttribute('text-anchor','middle')
  t.setAttribute('style','font:18px Hand,sans-serif;fill:#145aaf;stroke:none')
  t.textContent=value
  svg.append(t)
 }
 if(upper()){
  const question=list()[number]
  const task=question.name
  const label=t=>labels.find(el=>el.textContent===t)
  const write=(t,value)=>{
   t.setAttribute('style','font:18px Hand,sans-serif;fill:#145aaf;stroke:none')
   t.textContent=value
  }
  const length=s=>s.match(/(\d+)cm/)?.[1]
  if(label('?')&&step===v.steps.length){
   const target=label('?')
   write(target,v.a)
   if(task==='사다리꼴의 높이'){target.setAttribute('x',4);target.style.fontSize='14px';svg.setAttribute('viewBox','-16 0 '+(width+16)+' '+height)}
  }
  if(task==='마름모의 대각선'){
   const short=v.steps[1].match(/=(\d+)cm/)[1],long=v.steps[0].match(/=(\d+)cm/)[1]
   const polygon=svg.querySelector('polygon').points
   const horizontal=polygon.getItem(1).x-polygon.getItem(3).x
   const vertical=polygon.getItem(2).y-polygon.getItem(0).y
   ink(width/2+9,height/2-9,(horizontal>=vertical?long:short)+'cm')
   if(step>1)ink(width/2+18,height/2+22,(horizontal>=vertical?short:long)+'cm')
  }
  if(task==='선대칭도형의 대응변'){
   const c=label('C'),b=label('B')
   ink(Number(c.getAttribute('x'))+4,(Number(b.getAttribute('y'))+Number(c.getAttribute('y')))/2,length(v.steps[0])+'cm')
   if(step>1)ink(width/2+20,Number(c.getAttribute('y'))+9,v.steps[1].match(/(\d+)cm입니다/)[1]+'cm')
  }
  if(task==='점대칭도형의 중심'){
   const [left,top]=v.steps[1].match(/=\d+cm/g).map(s=>s.slice(1))
   ink(65,68,left)
   ink(126,113,top)
  }
  if(task==='합동인 삼각형의 대응변'){
   const a=label('A'),b=label('B'),c=label('C')
   const x=Number(a.getAttribute('x')),y=Number(b.getAttribute('y'))-12
   const values=v.steps[0].match(/\d+cm/g)
   ink(Math.max(19,(x+32)/2-13),y/2,values[0])
   ink((x+Number(c.getAttribute('x')))/2+13,y/2,values[1])
   if(step>1)ink((32+Number(c.getAttribute('x')))/2,y-7,v.a)
  }
  if(task==='직사각형과 삼각형의 넓이'&&step===v.steps.length){
   const points=svg.querySelector('polygon').points
   const x=points.getItem(2).x,y=points.getItem(0).y
   const line=document.createElementNS('http://www.w3.org/2000/svg','path')
   line.setAttribute('d','M'+x+' 18 V'+y)
   line.setAttribute('style','fill:none;stroke:#145aaf;stroke-dasharray:3 2')
   svg.append(line)
   ink(x+16,(y+18)/2,v.a)
  }
  if(task==='직사각형에서 잘라 낸 넓이'){
   const short=v.p.match(/한 변이 (\d+)cm/)[1]
   ink(width/2,78,short+'cm × '+short+'cm');svg.setAttribute('viewBox','-18 0 '+(width+36)+' '+height)
  }
  if(task==='넓이와 둘레의 변화'){
   const captions=labels.filter(t=>['처음','나중'].includes(t.textContent))
   captions.slice(0,step).forEach((t,i)=>write(t,t.textContent+' '+v.steps[i].split('=').at(-1).replace('입니다.','')))
  }
  if(task==='정육면체로 나누기'&&step===v.steps.length)ink(82,80,v.a)
  if(task==='직육면체를 자른 뒤 모서리'&&step>1)ink(80,69,'가로·세로 8번씩')
  if(task==='정육면체를 쌓아 만든 직육면체'&&step===v.steps.length)ink(83,79,v.a)
  return
 }
 if(labels.some(t=>t.textContent==='㉠')&&step===v.steps.length){
  const t=labels.find(t=>t.textContent==='㉠')
  t.setAttribute('style','font:18px Hand,sans-serif;fill:#145aaf;stroke:none')
  t.textContent=v.a
 }else if(labels.some(t=>t.textContent==='A')){
  const c=labels.find(t=>t.textContent==='C')
  ink(Number(c.getAttribute('x'))-20,74,(180-Number(labels.at(-1).textContent.slice(0,-1)))+'°')
  if(step===v.steps.length)ink(104,53,v.a)
 }else if(svg.querySelector('circle')||labels.some(t=>t.textContent==='가')){
  const ticks=labels.filter(t=>/^[0-9]+$/.test(t.textContent))
  const unit=Number(ticks[1].textContent)/(Number(ticks[0].getAttribute('y'))-Number(ticks[1].getAttribute('y')))
  const nodes=svg.querySelectorAll('circle,rect')
  nodes.forEach((el,j)=>{
   const dot=el.tagName==='circle'
   const x=Number(el.getAttribute(dot?'cx':'x'))+(dot?0:12)
   const y=Number(el.getAttribute(dot?'cy':'y'))
   const value=Math.round((Number(ticks[0].getAttribute('y'))-y)*unit)
   if(step===v.steps.length||j<step+1)ink(x,Math.max(15,y-8),value)
  })
 }else if(svg.querySelector('polygon')){
  const points=svg.querySelector('polygon').getAttribute('points').split(' ')
  points.forEach((pt,i)=>{
   const [x,y]=pt.split(',').map(Number)
   ink(85+(x-85)*1.13,90+(y-85)*1.13,i+1)
  })
 }else if(svg.querySelectorAll('path').length>6&&!svg.querySelector('rect')){
  const lines=[...svg.querySelectorAll('path')].slice(1)
  lines.slice(1).forEach((el,i)=>ink(22+(i+.5)*180/(lines.length-1),124,i+1))
 }else if(svg.querySelector('rect')&&width===156){
  const cells=svg.querySelectorAll('rect')
  cells.forEach((el,i)=>ink(Number(el.getAttribute('x'))+11,Number(el.getAttribute('y'))+17,i+1))
 }
}
// 풀이에 등장한 모눈과 막대만 원래 그림 위에 표시한다.
function markDiagram(problem,v){
 const original=problem.querySelector('svg[aria-label="색칠한 모눈"]')
 if(original&&step>=3&&v.steps[1]?.includes('색칠한 모눈')){
  const holder=document.createElement('template')
  holder.innerHTML=v.steps[1]
  const moved=holder.content.querySelector('svg')
  const cells=new Set([...moved.querySelectorAll('rect')].map(r=>r.getAttribute('x')+','+r.getAttribute('y')))
  for(const cell of original.querySelectorAll('rect')){
   if(!cells.has(cell.getAttribute('x')+','+cell.getAttribute('y')))continue
   const mark=cell.cloneNode()
   mark.setAttribute('fill','none')
   mark.setAttribute('stroke','#be3424')
   mark.setAttribute('stroke-width','2')
   mark.setAttribute('rx','4')
   original.append(mark)
  }
 }
 if(list()[number].unit!=='막대그래프')return
 for(const svg of problem.querySelectorAll('svg')){
  const labels=[...svg.querySelectorAll('text')].filter(t=>/^[가나다라월화수목금]$/.test(t.textContent))
  const bars=[...svg.querySelectorAll('rect[width="28"]')]
  if(bars.length!==labels.length)continue
  for(const [i,label] of labels.entries()){
   const pos=v.steps.findIndex(s=>s.includes(label.textContent+' 반')||s.includes(label.textContent+' 모둠')||s.includes(label.textContent+'·')||s.includes('·'+label.textContent))
   if(pos<0||pos>=step)continue
   const mark=bars[i].cloneNode()
   mark.setAttribute('fill','none')
   mark.setAttribute('stroke',pos===step-1?'#be3424':'#1368ba')
   mark.setAttribute('stroke-width','2')
   svg.append(mark)
  }
 }
}


function highlightGiven(v){
 const lines=v.steps.slice(0,step).join(' ')
 for(const label of app.querySelectorAll('.problem-text svg text')){
  const value=label.textContent.trim()
  if(!/^\d+(?:\.\d+)?(?:°|cm|m|개)?$/.test(value))continue
  const needle=value.replace('.','\\.')
  if(new RegExp('(^|[^0-9.])'+needle+'(?![0-9.])').test(lines)){
   label.style.setProperty('fill','#1459ad','important')
   label.style.setProperty('font-weight','bold')
  }
 }
}
function annotate(v){
 const q=app.querySelector('.problem-text')
 markDiagram(q,v)
 const labels=[...q.querySelectorAll('svg text')].filter(t=>/°|㉠|㉡|㉢|㉮|㉯|\?|월|화|수|목|금/.test(t.textContent))
 for(let t of labels){
  const pos=v.steps.findIndex(s=>s.includes(t.textContent)||s.includes(t.textContent.replace('°','')))
  if(pos<0||pos>=step)continue
  const bounds=t.getBBox()
  if(!bounds.width)continue
  const ring=document.createElementNS('http://www.w3.org/2000/svg','ellipse')
  for(let [k,val] of Object.entries({cx:bounds.x+bounds.width/2,cy:bounds.y+bounds.height/2,rx:bounds.width/2+3,ry:bounds.height/2+1,fill:'none',stroke:pos===step-1?'#dd4825':'#1368ba','stroke-width':1.6}))ring.setAttribute(k,val)
  t.after(ring)
 }
 if(step===v.steps.length&&list()[number].unit==='각도'){
  const target=[...q.querySelectorAll('svg text')].find(t=>t.textContent==='?')
  if(target&&round&&/^\d+°$/.test(v.a)){
   target.textContent=v.a
   target.setAttribute('fill','#1368ba')
   target.setAttribute('font-weight','bold')
   target.setAttribute("font-size","11")
   target.setAttribute('paint-order','stroke')
   target.setAttribute('stroke','#fffcf2')
   target.setAttribute('stroke-width','4')
  }
  const box=q.querySelector('svg rect[width="40"][height="26"]')
  if(box&&/^\d+°$/.test(v.a)){
   const s=document.createElementNS('http://www.w3.org/2000/svg','text')
   s.setAttribute('x',Number(box.getAttribute('x'))+20);s.setAttribute('y',Number(box.getAttribute('y'))+18)
   s.setAttribute('text-anchor','middle');s.setAttribute('fill','#1368ba');s.textContent=v.a;box.after(s)
  }
 }
}
function notice(s){app.querySelector('.notice').textContent=s}
function openStudy(i,filter){
 view='study';onlyWrong=filter;number=i;variant=0;step=1
}
let picked=new Set()
const printModes={original:'원문만',twin:'유사문제만',both:'원문+유사문제'}
let printMode='both'
function printChoices(){
 return '<div class="print-choices" role="group" aria-label="인쇄 구성">'+
 Object.entries(printModes).map(([id,label])=>button('printMode',label,'',id)).join('')+'</div>'
}
const chosen=()=>[...picked].sort((a,b)=>a-b)
function practiceItems(ids,mode,limit){
 const items=[]
 for(const index of ids){
  const q=list()[index]
  if(mode!=='twin')items.push({v:q.variants[0],label:'원문 '+(index+1)+'번'})
  if(mode!=='original'){
   q.variants.slice(1,limit+1).forEach((v,j)=>items.push({v,label:'원문 '+(index+1)+'번 · 유사문제 '+(j+1)}))
  }
 }
 return items
}
function stamp(page){
 const mark=document.createElement('span')
 mark.className='student-mark'
 mark.textContent=student
 page.querySelector('header')?.append(mark)
 const layer=document.createElement('div')
 layer.className='wm'
 layer.setAttribute('aria-hidden','true')
 for(let i=0;i<15;i++){
  const s=document.createElement('span')
  s.textContent=(student?student+' · ':'')+'지필드 영재교육'
  layer.append(s)
 }
 page.append(layer)
}
function printKey(items,label){
 sheet.innerHTML=''
 for(let j=0;j<items.length;j+=newCourse()?20:40){
  const page=document.createElement('section')
  page.className='page'
  const group=items.slice(j,j+(newCourse()?20:40))
  const rows=group.map(({v,label},i)=>'<div><b>'+String(j+i+1).padStart(2,'0')+(label.startsWith('원문')?' · '+label:'번')+'</b><span>'+frac(v.a)+'</span></div>')
  page.innerHTML='<header><b>황소 · '+title()+'</b><span>'+label+' · 정답표 '+(j/(newCourse()?20:40)+1)+'</span></header><div class="key" style="--rows:'+Math.ceil(group.length/2)+'">'+rows.join('')+'</div>'
  stamp(page)
  sheet.append(page)
 }
 window.print()
}
function printDiagnosis(){
 sheet.innerHTML=diagnosis(last(),true)
 sheet.querySelectorAll('.page').forEach(stamp)
}
function examCover(){
 const cover=document.createElement('section')
 cover.className='page exam-cover'
 cover.innerHTML='<div class="cover-card"><strong>황소 '+startGrade()+' 편입 대비</strong>'+
  '<h1>'+names[course]+' 모의고사</h1><div class="round-badge">'+rounds[round]+'</div>'+
  '<table aria-label="응시 정보"><tr><th>초등학교</th><td></td><th>학년</th><td></td></tr>'+
  '<tr><th>이름</th><td></td><th>점수</th><td>/ 100</td></tr></table>'+
  '<p>제한 시간 110분 · '+list().length+'문항</p>'+
  '<table aria-label="배점"><tr><th>문항</th><td>1번 ~ '+list().length+'번</td></tr>'+
  '<tr><th>배점</th><td>문항당 '+points+'점</td></tr></table>'+
  '<p class="cover-guide">문제 아래 답란에 답을 쓰세요. 단위가 있으면 함께 쓰세요.</p>'+
  '<img src="../hselementary/advisor/assets/gfield-logo.png" alt="G.FIELD"></div>'
 cover.querySelector('tr:nth-child(2) td').textContent=student||''
 stamp(cover)
 sheet.append(cover)
}
function printQuestions(items,label,exam){
 if(exam)examCover()
 for(let start=0;start<items.length;){
  const page=document.createElement('section')
  page.className='page exercise-page'
  const long=prior&&newCourse()&&items.slice(start,start+4).some(x=>x.v.p.includes('source52-p55m2-cube-row')||x.v.p.includes('source52-p48e12-desktop')||x.v.p.includes('5-2s-u1-e2-mission-2'))
  const end=Math.min(start+(long?2:4),items.length)
  const range=(start+1)+(end===start+1?'':'~'+end)+'번'
  const cells=items.slice(start,end).map(({v,label},index)=>{
   const no=String(start+index+1).padStart(2,'0')
   return '<article class="cell"><b>'+no+'</b><div class="content">'+
    (exam?'':'<small>'+label+'</small>')+frac(v.p)+'</div><div class="answer-line">답</div></article>'
  })
  page.innerHTML='<header><b>황소 · '+title()+' · '+label+'</b><span>'+range+'</span></header>'+
   '<div class="grid'+(cells.length===2?' pair':'')+'">'+cells.join('')+'</div><footer><span>지필드 영재교육</span><b>'+(sheet.querySelectorAll('.exercise-page').length+1)+'</b></footer>'
  stamp(page)
  sheet.append(page)
  start=end
 }
}
function printSolutions(items,label,exam){
 // 풀이 길이에 맞춰 배치하고 모든 인쇄면에 학생 워터마크를 유지한다.
 sheet.classList.add('measure')
 try{
  let page,body
  const next=()=>{
   page=document.createElement('section')
   page.className='page solution-page'
   page.innerHTML='<header><b>황소 · '+title()+'</b><span>'+label+' · 정답과 풀이</span></header>'+
    '<div class="solution-list"></div><footer>'+(sheet.children.length+1)+'</footer>'
   stamp(page)
   sheet.append(page)
   body=page.querySelector('.solution-list')
  }
  next()
  for(const [index,item] of items.entries()){
   const row=document.createElement('article')
   row.className='cell'
   const no=String(index+1).padStart(2,'0')
   row.innerHTML='<b>'+no+(exam?'번':' · '+item.label)+'</b>'+
    '<div class="content">'+item.v.steps.map(s=>'<p>'+frac(s)+'</p>').join('')+
    '<strong>답 '+frac(item.v.a)+'</strong></div>'
   body.append(row)
   if(body.scrollHeight>body.clientHeight+1&&body.children.length>1){
    next()
    body.append(row)
   }
  }
 }finally{sheet.classList.remove('measure')}
}
async function printItems(mode){
 const review=mode.startsWith('practice')
 const answers=mode==='answers'||mode==='practiceAnswers'
 const mistakes=mode==='mistakes'||mode==='bundle'
 const items=review?practiceItems(chosen(),printMode,amount):
  mistakes?practiceItems(last(),'both',3):all().map(i=>({v:list()[i].variants[0],label:(i+1)+'번'}))
 if(!items.length)return
 const label=mistakes?'오답·유사문제':review?printModes[printMode]:mode==='print'?'모의고사':'시험'
 await printFonts
 if(mode==='key'||mode==='practiceKey')return printKey(items,label)
 if(mode==='bundle')printDiagnosis()
 else sheet.innerHTML=''
 if(answers)printSolutions(items,label,mode==='answers')
 else printQuestions(items,label,mode==='print')
 if(mode==='print')await sheet.querySelector('.exam-cover img').decode().catch(()=>{})
 window.print()
}

function countPicked(panel){
 const total=practiceItems(chosen(),printMode,amount).length
 panel.querySelector('.count').textContent=total?picked.size+'개 번호 · '+total+'문항':'번호를 눌러 골라 주세요.'
 panel.querySelectorAll('[data-act="printMode"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===printMode)))
 panel.querySelectorAll('[data-act="pick"]').forEach(b=>b.setAttribute('aria-pressed',String(picked.has(Number(b.dataset.id)))))
 const quantity=panel.querySelector('select')
 if(quantity){
  quantity.disabled=printMode==='original'
  if(newCourse())quantity.closest('label').hidden=true
 }
 panel.querySelectorAll('.tools button:not([data-act="close"])').forEach(b=>b.disabled=!total)
}
function practice(){
 const savedSelection={picked,printMode,amount}
 picked=new Set(last()||[])
 printMode=picked.size?'both':'twin'
 const panel=document.createElement('dialog')
 panel.className='picker'
 panel.innerHTML='<h2>문제 골라 인쇄</h2><p>'+title()+(last()?.length?' · 틀린 번호가 골라져 있어요.':' · 인쇄할 번호를 여러 개 고르세요.')+'</p>'+
  printChoices()+
  '<div class="quick">'+button('pickAll','전체 선택')+(last()?.length?button('pickWrong','오답만'):'')+button('pickNone','모두 해제')+'</div>'+
  '<div class="nums">'+all().map(i=>button('pick',i+1,'',i)).join('')+'</div>'+
  '<label>문제당 유사문제 <select><option value="1">1개</option><option value="2">2개</option><option value="3">최대 3개</option></select></label><p class="count" role="status"></p>'+
  '<div class="tools">'+button('practice','문제지 인쇄','primary')+button('practiceKey','정답만 인쇄')+button('practiceAnswers','정답·풀이 인쇄')+button('close','닫기')+'</div>'
 if(newCourse()){
  panel.querySelector('select').closest('label').hidden=true
  amount=1
 }
 panel.querySelector('select').value=amount
 panel.querySelector('select').onchange=e=>{amount=Number(e.target.value);countPicked(panel)}
 panel.onclose=()=>{
  panel.remove()
  const resultPanel=app.querySelector('.similar')
  if(resultPanel){
   picked=savedSelection.picked
   printMode=savedSelection.printMode
   amount=savedSelection.amount
   countPicked(resultPanel)
  }
 }
 app.append(panel);countPicked(panel);panel.showModal()
}
function saveResult(){
 saved[record()]=[...historyOf().slice(-1),wrong.slice()]
 try{localStorage.setItem(key,JSON.stringify(saved))}catch{notice('이 브라우저에서는 기록을 저장할 수 없어요.');return}
 view='result';finish=true
 draw()
 play()
 window.scrollTo(0,0)
}
app.addEventListener('change',e=>{
 if(!e.target.matches('[data-sim-number]'))return
 const index=Number(e.target.dataset.simNumber)
 if(e.target.checked)picked.add(index)
 else picked.delete(index)
 countPicked(e.target.closest('.similar'))
})
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]')
 if(!b)return
 const act=b.dataset.act,id=Number(b.dataset.id)
 if(act==='avatar')return play()
 if(['print','key','answers','practice','practiceKey','practiceAnswers','mistakes','bundle'].includes(act))return printItems(act)
 if(act==='diagnosis'){
  printDiagnosis()
  return window.print()
 }
 if(act==='wrongPrint')return practice()
 if(act==='printMode'){
  printMode=b.dataset.id
  return countPicked(b.closest('.picker,.similar'))
 }
 if(['simPrint','simKey','simAnswers'].includes(act)){
  if(!picked.size)return notice('인쇄할 번호를 골라 주세요.')
  return printItems({simPrint:'practice',simKey:'practiceKey',simAnswers:'practiceAnswers'}[act])
 }
 if(['pick','pickAll','pickWrong','pickNone'].includes(act)){
  if(act==='pick')picked.has(id)?picked.delete(id):picked.add(id)
  else picked=new Set(act==='pickAll'?all():act==='pickWrong'?last():[])
  return countPicked(b.closest('dialog'))
 }
 if(act==='close')return b.closest('dialog').close()
 if(act==='playBoard')return playBoard()
 if(act==='course'&&!allowed(id))return notice(names[id]+' 상품은 따로 승인이 필요합니다. 독쌤에게 요청하세요.')
 if(act==='version'){
  const edition=b.dataset.id
  if(edition==='previous'&&newCourse()&&!previousEdition[course])return loadCourse(course,true)
  prior=edition==='current'?false:edition
  app.querySelector('#courses').innerHTML=courseDetails()
  app.querySelector('[data-act="version"]').focus()
  return
 }
 if(act==='course'||act==='round'){
  if(act==='course')prior=false
  if(act==='course'){
   if(id>=2&&!exams[id])return loadCourse(id)
   course=id
   amount=newCourse()?1:3
  }
  else if(round!==id){
   round=id
   const voice=app.querySelector('audio')
   voice.pause()
   voice.src='assets/welcome-'+(round+1)+'.m4a?v=2'
   play()
  }
  app.querySelector('#courses').innerHTML=courseDetails()
  app.querySelector('[data-act="'+act+'"][data-id="'+id+'"]').focus({preventScroll:true})
  if(app.querySelector('.avatar[data-blocked]'))play()
  return
 }
 if(act==='home')view='home'
 if(act==='grade'){view='grade';wrong=last()?.slice()||[];answers=[];answerMode=false}
 if(act==='inputMode'||act==='markMode'){
  if(answerMode)answers=[...app.querySelectorAll('.answer-fields input')].map(input=>input.value)
  answerMode=act==='inputMode'
  draw()
  if(answerMode)app.querySelectorAll('.answer-fields input').forEach((input,i)=>input.value=answers[i]||'')
  return
 }
 if(act==='check'||act==='autoGrade'){
  answers=[...app.querySelectorAll('.answer-fields input')].map(input=>input.value)
  if(!answers.some(a=>a.trim()))return notice('답을 한 개 이상 입력하세요.')
  wrong=all().filter(i=>!matchesAnswer(answers[i],list()[i].variants[0].a))
  answerMode=false
  if(act==='autoGrade')return saveResult()
  draw()
  notice('오답 '+wrong.length+'개를 표시했어요. 다른 표현으로 쓴 답은 번호를 눌러 수정하세요.')
  return
 }
 if(act==='mark'||act==='clear'){
  if(act==='clear')wrong=[]
  else wrong=wrong.includes(id)?wrong.filter(i=>i!==id):[...wrong,id].sort((a,b)=>a-b)
  const focus=act==='mark'?id:null
  draw();app.querySelector(focus===null?'[data-act="clear"]':'[data-act="mark"][data-id="'+focus+'"]').focus({preventScroll:true})
  return
 }
 if(act==='save')return saveResult()
 if(act==='result'){view='result';finish=false}
 if(act==='study'||act==='all')openStudy(0,false)
 if(act==='review')openStudy(id,true)
 if(act==='wrong'){
  if(!last()?.length)return notice('채점 후 틀린 번호가 있으면 볼 수 있어요.')
  openStudy(last()[0],true)
 }
 if(act==='number')openStudy(id,onlyWrong)
 if(act==='variant'){variant=id;step=0}
 if(act==='simStudy'){
  const [index,kind]=b.dataset.id.split(':').map(Number)
  openStudy(index,true);variant=kind;step=0
 }
 if(act==='prev'||act==='next'){
  const ids=onlyWrong?last():all()
  openStudy(ids[ids.indexOf(number)+(act==='prev'?-1:1)],onlyWrong)
 }
 if(act==='prevStep')step--
 if(act==='nextStep')step++
 if(act==='hide')step=0
 if(act==='show')step=list()[number].variants[variant].steps.length
 draw()
 // 시험 문제는 음성과 함께, 유사문제는 손글씨로 재생한다.
 if(view==='study'&&['study','all','wrong','review','number','variant','prev','next','simStudy'].includes(act))playBoard()
 if(act==='nextStep')sayStep()
 if(['prevStep','nextStep','show','hide'].includes(act))app.querySelector('.board').lastElementChild?.scrollIntoView({block:'nearest'})
 else if(view==='study'&&['study','all','wrong','review','number','variant','prev','next','simStudy'].includes(act))app.querySelector('article').scrollIntoView({block:'start'})
 else if(act!=='course')window.scrollTo(0,0)
})
let loading=false
async function loadCourse(id,old=false){
 if(loading||!allowed(id))return
 loading=true
 const previous=course
 const first=!app.querySelector('#courses')
 if(first)app.innerHTML='<p role="status">시험지를 불러오고 있습니다.</p>'
 else notice('시험지를 불러오고 있습니다.')
 try{
  const key=await window.LO_GATE.courseKey(codes[id])
  const response=await fetch('data/'+codes[id]+(old?'':'-v3')+'.bin?v=20270102')
  if(!response.ok)throw Error('asset')
  const encrypted=new Uint8Array(await response.arrayBuffer())
  const raw=Uint8Array.from(atob(key),x=>x.charCodeAt(0))
  const secret=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt'])
  const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:encrypted.slice(0,12)},secret,encrypted.slice(12))
  const sets=JSON.parse(new TextDecoder().decode(data))
  if(sets.length!==5||!sets.every(set=>set.length===40&&set.every(q=>q.variants.length===2)))throw Error('format')
  if(old)previousEdition[id]=sets
  else exams[id]=sets
  course=id
  amount=1
  prior=old?'previous':false
  draw()
  if(first)play()
 }catch{
  course=previous
  if(first){
   app.innerHTML='<p>시험지를 열 수 없습니다. 승인 상태를 확인하고 다시 시도해 주세요.</p><button type="button">다시 시도</button>'
   app.querySelector('button').onclick=()=>loadCourse(id)
  }else notice('시험지를 열 수 없습니다. 승인 상태를 확인하고 다시 시도해 주세요.')
 }finally{loading=false}
}
window.LO_GATE.ready(()=>{
 student=window.LO_GATE.studentName()
 key='lo-t42-v1:'+student
 try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
 if(!allowed(course))course=codes.findIndex((_,i)=>allowed(i))
 if(newCourse())return loadCourse(course)
 draw()
 play()
})
