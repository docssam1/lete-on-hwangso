
try {
// 4-1 실력 2단원 확인학습 63번: 본책 94쪽 원문(이등변삼각형이 붙은 사각형).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-63-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  const D2R=Math.PI/180;
  /* 계산은 수학 좌표(위쪽이 +), 그릴 때만 화면 좌표로 바꾼다 */
  const go=(p,deg,len)=>[p[0]+len*Math.cos(deg*D2R),p[1]+len*Math.sin(deg*D2R)];
  const meet=(p,a,q,b)=>{const u=[Math.cos(a*D2R),Math.sin(a*D2R)],v=[Math.cos(b*D2R),Math.sin(b*D2R)],t=((q[0]-p[0])*v[1]-(q[1]-p[1])*v[0])/(u[0]*v[1]-u[1]*v[0]);return [p[0]+t*u[0],p[1]+t*u[1]];};
  const frame=(named,width,pad)=>{const list=Object.values(named),xs=list.map(p=>p[0]),ys=list.map(p=>p[1]),[l,t,r,b]=pad,k=(width-l-r)/(Math.max(...xs)-Math.min(...xs)),out={};for(const [key,p] of Object.entries(named))out[key]=[Math.round((l+(p[0]-Math.min(...xs))*k)*10)/10,Math.round((t+(Math.max(...ys)-p[1])*k)*10)/10];out.height=Math.ceil(t+(Math.max(...ys)-Math.min(...ys))*k+b);return out;};
  const dirOf=(p,q)=>(Math.atan2(p[1]-q[1],q[0]-p[0])/D2R+360)%360;
  const ln=(...pts)=>`<path d="${pts.map((p,i)=>`${i?"L":"M"}${p[0]} ${p[1]}`).join("")}" fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`;
  const mark=(v,from,to,label,o={})=>window.HSE_FIGURE_KIT.angleMark({v,from,to,label,font:13,...o});
  /* 원본의 화살표 이음선: 각 밖의 숫자에서 호까지 굽은 선을 긋고 끝에 화살촉을 단다 */
  const pointer=(from,bend,to)=>{
    const a=Math.atan2(to[1]-bend[1],to[0]-bend[0]),wing=d=>`${(to[0]-4.6*Math.cos(a+d)).toFixed(1)} ${(to[1]-4.6*Math.sin(a+d)).toFixed(1)}`;
    return `<path d="M${from[0].toFixed(1)} ${from[1].toFixed(1)}Q${bend[0].toFixed(1)} ${bend[1].toFixed(1)} ${to[0].toFixed(1)} ${to[1].toFixed(1)}M${wing(.45)}L${to[0].toFixed(1)} ${to[1].toFixed(1)}L${wing(-.45)}" fill="none" stroke="#222" stroke-width=".7" stroke-linecap="round"/>`;
  };
  /* 본책 94쪽 63번: 회색 사각형 ㄱㄴㄷㄹ, 변 ㄱㄹ 위의 점 ㅁ. 106°는 각 밖에 쓰고 화살표로 가리킨다. */
  const figure=()=>{
    const K=window.HSE_FIGURE_KIT,n0=[0,0],c0=[100,0],g0=go(n0,95,137.3);
    const f=frame({g:g0,n:n0,c:c0,r:meet(g0,327,c0,73),m:meet(g0,327,c0,110)},250,[24,22,32,22]),{g,n,c,r,m}=f;
    const label=[r[0]+6,r[1]-46],end=K.point(r,15,200);
    return `<svg viewBox="0 0 250 ${f.height}" role="img" aria-label="사각형 ㄱㄴㄷㄹ의 변 ㄱㄹ 위의 점 ㅁ과 꼭짓점 ㄷ을 이은 그림. 각 ㄴ 95도, 각 ㄴㄷㅁ 70도, 각 ㄹ 106도, 각 ㄱ은 ㉠" style="display:block;width:min(100%,250px);height:auto;margin:8px auto">`
      +`<path d="M${g[0]} ${g[1]}L${n[0]} ${n[1]}L${c[0]} ${c[1]}L${r[0]} ${r[1]}Z" fill="#e3e3e3" stroke="none"/>`
      +ln(g,n,c,r,g)+ln(m,c)
      +mark(g,dirOf(g,n),dirOf(g,r),"㉠",{r:16})+mark(n,0,dirOf(n,g),"95°",{r:15})+mark(c,dirOf(c,m),180,"70°",{r:15})
      +mark(r,dirOf(r,g),dirOf(r,c),"106°",{r:15,labelAt:label})+pointer([label[0]-14,label[1]+4],[label[0]-24,label[1]+26],end)
      +K.pointLabel(g,110,"ㄱ")+K.pointLabel(n,250,"ㄴ")+K.pointLabel(c,290,"ㄷ")+K.pointLabel(r,355,"ㄹ")+K.pointLabel(m,60,"ㅁ")
      +`</svg>`;
  };

  const result={prompt:`각 ㄹㅁㄷ과 각 ㄹㄷㅁ의 크기가 같을 때 ㉠의 각도를 구하여라.<br>${figure()}`,answer:"52°",solution:"삼각형 ㅁㄷㄹ에서 각 ㄹㅁㄷ과 각 ㄹㄷㅁ의 크기가 같으므로 한 각은 (180°−106°)÷2=37°입니다. 각 ㄴㄷㄹ은 70°+37°=107°입니다. 따라서 사각형 ㄱㄴㄷㄹ에서 ㉠은 360°−95°−107°−106°=52°입니다."};
  const type={
    id,number:63,typeNumber:63,book:"silryeok",sourceTier:"silryeok",
    name:"이등변삼각형이 붙은 사각형의 한 각",label:"이등변삼각형이 붙은 사각형의 한 각",
    sourceItemId:id,sourceItemLabel:"확인학습 63번",sourceSection:"practice",
    sourcePdfPage:94,sourcePrintedPage:94,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:29,questionNumber:63,matchBasis:"실력 본책 PDF p.94와 답지 PDF p.29의 같은 문제·그림, 답 52° 직접 대조"},
    generatorKey:"silryeok41U2Practice63",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"37°, 107°를 차례로 구해 360°−95°−107°−106°=52°로 독립 계산했습니다.",
    difficultyBand:0,verifiedVariantCount:1,verifiedVariantTarget:1,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  group.types.push(type);
  group.types.sort((a,b)=>a.number-b.number);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>candidate?.id===id?{...result,typeId:id,sourceItemId:id,sourceExact:true,
    publisherAnswerVerified:true,officialAnswerVerified:true,independentAnswerVerified:true,
    generationMode:"fixed-verified-pool",verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1}:oldGenerate(candidate,...args);
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 실력 2단원 확인학습 64번: 본책 94쪽 원문(네 각 사이의 관계).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-64-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  /* 본책 그림: 일품 26쪽 예제 5-3과 같은 사각형. 네 각에 호와 ㉠~㉣ */
  const figure=()=>`<svg viewBox="0 0 228.3 190.2" role="img" aria-label="네 각이 ㉠, ㉡, ㉢, ㉣인 사각형" style="display:block;width:min(100%,228px);height:auto;margin:8px auto;font-family:inherit" fill="none" stroke="#222" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M23.9 5L5 185.2L168.2 185.2L223.3 106.6Z"/><path d="M22.2 21.9A17 17 0 0 0 39.1 12.7" fill="none" stroke="#222" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" data-angle='{"id":"23.9_5_264_333","vx":23.9,"vy":5,"from":264,"to":333}'/><text x="37.4" y="34.8" text-anchor="middle" font-size="14" font-weight="400" fill="#222" stroke="none" data-angle-label="23.9_5_264_333">㉠</text><path d="M22 185.2A17 17 0 0 0 6.8 168.3" fill="none" stroke="#222" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" data-angle='{"id":"5_185.2_0_84","vx":5,"vy":185.2,"from":0,"to":84}'/><text x="26.4" y="171" text-anchor="middle" font-size="14" font-weight="400" fill="#222" stroke="none" data-angle-label="5_185.2_0_84">㉡</text><path d="M176.8 172.9A15 15 0 0 0 153.2 185.2" fill="none" stroke="#222" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" data-angle='{"id":"168.2_185.2_55_180","vx":168.2,"vy":185.2,"from":55,"to":180}'/><text x="156.2" y="167.1" text-anchor="middle" font-size="14" font-weight="400" fill="#222" stroke="none" data-angle-label="168.2_185.2_55_180">㉢</text><path d="M208.1 98.8A17 17 0 0 0 213.5 120.5" fill="none" stroke="#222" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" data-angle='{"id":"223.3_106.6_153_235","vx":223.3,"vy":106.6,"from":153,"to":235}'/><text x="196.3" y="118.3" text-anchor="middle" font-size="14" font-weight="400" fill="#222" stroke="none" data-angle-label="223.3_106.6_153_235">㉣</text></svg>`;

  const result={prompt:`다음 사각형에서 ㉠은 ㉡보다 15° 더 작고, ㉡은 ㉢보다 41° 더 작다. ㉢은 ㉣보다 43° 더 클 때, ㉢의 각도를 구하여라.<br>${figure()}`,answer:"125°",solution:"㉢과 비교하면 ㉡은 41° 작고, ㉠은 41°+15°=56° 작고, ㉣은 43° 작습니다. 네 각의 합 360°에 모자란 만큼을 더하면 ㉢ 네 개의 합이므로 360°+41°+56°+43°=500°입니다. 따라서 ㉢=500°÷4=125°입니다."};
  const type={
    id,number:64,typeNumber:64,book:"silryeok",sourceTier:"silryeok",
    name:"각 사이의 관계가 주어진 사각형",label:"각 사이의 관계가 주어진 사각형",
    sourceItemId:id,sourceItemLabel:"확인학습 64번",sourceSection:"practice",
    sourcePdfPage:94,sourcePrintedPage:94,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:29,questionNumber:64,matchBasis:"실력 본책 PDF p.94와 답지 PDF p.29(「문제 교체」 표시가 있으나 지문·그림이 본책과 같음), 답 125° 직접 대조"},
    generatorKey:"silryeok41U2Practice64",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"㉠=69°, ㉡=84°, ㉢=125°, ㉣=82°이고 합이 360°임을 확인했습니다.",
    difficultyBand:0,verifiedVariantCount:1,verifiedVariantTarget:1,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  group.types.push(type);
  group.types.sort((a,b)=>a.number-b.number);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>candidate?.id===id?{...result,typeId:id,sourceItemId:id,sourceExact:true,
    publisherAnswerVerified:true,officialAnswerVerified:true,independentAnswerVerified:true,
    generationMode:"fixed-verified-pool",verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1}:oldGenerate(candidate,...args);
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 실력 2단원 확인학습 68번: 본책 95쪽 원문(겹쳐 놓은 두 삼각형).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-68-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  const D2R=Math.PI/180;
  /* 계산은 수학 좌표(위쪽이 +), 그릴 때만 화면 좌표로 바꾼다 */
  const go=(p,deg,len)=>[p[0]+len*Math.cos(deg*D2R),p[1]+len*Math.sin(deg*D2R)];
  const meet=(p,a,q,b)=>{const u=[Math.cos(a*D2R),Math.sin(a*D2R)],v=[Math.cos(b*D2R),Math.sin(b*D2R)],t=((q[0]-p[0])*v[1]-(q[1]-p[1])*v[0])/(u[0]*v[1]-u[1]*v[0]);return [p[0]+t*u[0],p[1]+t*u[1]];};
  const frame=(named,width,pad)=>{const list=Object.values(named),xs=list.map(p=>p[0]),ys=list.map(p=>p[1]),[l,t,r,b]=pad,k=(width-l-r)/(Math.max(...xs)-Math.min(...xs)),out={};for(const [key,p] of Object.entries(named))out[key]=[Math.round((l+(p[0]-Math.min(...xs))*k)*10)/10,Math.round((t+(Math.max(...ys)-p[1])*k)*10)/10];out.height=Math.ceil(t+(Math.max(...ys)-Math.min(...ys))*k+b);return out;};
  const dirOf=(p,q)=>(Math.atan2(p[1]-q[1],q[0]-p[0])/D2R+360)%360;
  const ln=(...pts)=>`<path d="${pts.map((p,i)=>`${i?"L":"M"}${p[0]} ${p[1]}`).join("")}" fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`;
  const mark=(v,from,to,label,o={})=>window.HSE_FIGURE_KIT.angleMark({v,from,to,label,font:13,...o});
  /* 본책 95쪽 68번(답지 30쪽 그림으로 호 위치 확인): 호는 각 ㄴ(35°)·ㄱ(50°)·각 ㄹㅂㅁ(글자 없음)·ㄷ(25°, 굽은 이음선) */
  const figure=()=>{
    const K=window.HSE_FIGURE_KIT,n0=[0,0],c0=[100,0],e0=[65,0],r0=meet(n0,35,c0,155);
    const f=frame({n:n0,c:c0,e:e0,r:r0,g:meet(n0,35,e0,85),b:meet(e0,85,c0,155)},300,[22,24,22,22]),{n,c,e,r,g,b}=f;
    const label=[c[0]-18,c[1]-44],end=K.point(c,34,167.5);
    return `<svg viewBox="0 0 300 ${f.height}" role="img" aria-label="삼각형 ㄱㄴㅁ과 삼각형 ㄹㄴㄷ을 겹쳐 놓은 그림. 두 선분은 점 ㅂ에서 만난다. 각 ㄴ 35도, 각 ㄱ 50도, 각 ㄷ 25도" style="display:block;width:min(100%,300px);height:auto;margin:8px auto">`
      +ln(n,c)+ln(n,g,e)+ln(r,c)
      +mark(n,0,35,"35°",{r:26})+mark(g,dirOf(g,n),dirOf(g,e),"50°",{r:18})+mark(b,dirOf(b,r),dirOf(b,e),"",{r:15})
      +mark(c,155,180,"25°",{r:34,labelAt:label})
      +`<path d="M${label[0]-14} ${label[1]+1}C${label[0]-30} ${label[1]+3} ${end[0]-18} ${end[1]-16} ${end[0].toFixed(1)} ${end[1].toFixed(1)}" fill="none" stroke="#222" stroke-width=".7" stroke-linecap="round"/>`
      +K.pointLabel(g,70,"ㄱ")+K.pointLabel(n,200,"ㄴ")+K.pointLabel(c,340,"ㄷ")+K.pointLabel(r,135,"ㄹ")+K.pointLabel(e,270,"ㅁ")+K.pointLabel(b,22,"ㅂ")
      +`</svg>`;
  };

  const result={prompt:`다음 그림과 같이 삼각형 ㄱㄴㅁ과 삼각형 ㄹㄴㄷ을 겹쳐 놓았다. 각 ㄹㅂㅁ의 크기를 구하여라.<br>${figure()}`,answer:"110°",solution:"삼각형 ㄱㄴㅁ에서 각 ㄱㅁㄴ은 180°−50°−35°=95°입니다. 삼각형 ㄹㄴㄷ에서 각 ㄴㄹㄷ은 180°−35°−25°=120°입니다. 따라서 사각형 ㄹㄴㅁㅂ에서 각 ㄹㅂㅁ은 360°−120°−35°−95°=110°입니다."};
  const type={
    id,number:68,typeNumber:68,book:"silryeok",sourceTier:"silryeok",
    name:"겹쳐 놓은 두 삼각형의 각",label:"겹쳐 놓은 두 삼각형의 각",
    sourceItemId:id,sourceItemLabel:"확인학습 68번",sourceSection:"practice",
    sourcePdfPage:95,sourcePrintedPage:95,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:30,questionNumber:68,matchBasis:"실력 본책 PDF p.95와 답지 PDF p.30의 같은 문제·그림, 답 110° 직접 대조(50°의 호는 답지 그림에서 꼭짓점 ㄱ에 있음을 확인)"},
    generatorKey:"silryeok41U2Practice68",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"2026-12-06 보류(각 추적 미완료)를 해제합니다. 50°는 각 ㄴㄱㅁ이며 95°, 120°, 360°−250°=110°로 독립 계산해 답지와 일치합니다.",
    difficultyBand:0,verifiedVariantCount:1,verifiedVariantTarget:1,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  group.types.push(type);
  group.types.sort((a,b)=>a.number-b.number);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>candidate?.id===id?{...result,typeId:id,sourceItemId:id,sourceExact:true,
    publisherAnswerVerified:true,officialAnswerVerified:true,independentAnswerVerified:true,
    generationMode:"fixed-verified-pool",verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1}:oldGenerate(candidate,...args);
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 실력 2단원 확인학습 72번: 본책 95쪽 원문(네 직선 둘레의 표시각 ㉠~㉩).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-72-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  const D2R=Math.PI/180;
  /* 계산은 수학 좌표(위쪽이 +), 그릴 때만 화면 좌표로 바꾼다 */
  const go=(p,deg,len)=>[p[0]+len*Math.cos(deg*D2R),p[1]+len*Math.sin(deg*D2R)];
  const meet=(p,a,q,b)=>{const u=[Math.cos(a*D2R),Math.sin(a*D2R)],v=[Math.cos(b*D2R),Math.sin(b*D2R)],t=((q[0]-p[0])*v[1]-(q[1]-p[1])*v[0])/(u[0]*v[1]-u[1]*v[0]);return [p[0]+t*u[0],p[1]+t*u[1]];};
  const frame=(named,width,pad)=>{const list=Object.values(named),xs=list.map(p=>p[0]),ys=list.map(p=>p[1]),[l,t,r,b]=pad,k=(width-l-r)/(Math.max(...xs)-Math.min(...xs)),out={};for(const [key,p] of Object.entries(named))out[key]=[Math.round((l+(p[0]-Math.min(...xs))*k)*10)/10,Math.round((t+(Math.max(...ys)-p[1])*k)*10)/10];out.height=Math.ceil(t+(Math.max(...ys)-Math.min(...ys))*k+b);return out;};
  const dirOf=(p,q)=>(Math.atan2(p[1]-q[1],q[0]-p[0])/D2R+360)%360;
  const ln=(...pts)=>`<path d="${pts.map((p,i)=>`${i?"L":"M"}${p[0]} ${p[1]}`).join("")}" fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`;
  const mark=(v,from,to,label,o={})=>window.HSE_FIGURE_KIT.angleMark({v,from,to,label,font:13,...o});
  /* 본책 95쪽 72번: 네 직선이 만든 가운데 사각형 둘레에 삼각형 2개, 사각형 2개. 좌표는 본책 그림을 옮긴 값 */
  const figure=()=>{
    const s=p=>[Math.round(((p[0]-130)*.38+10)*10)/10,Math.round(((p[1]-42)*.38+10)*10)/10];
    const [p1,p2,q1,q2,a,a2,t,t2,tr,bl]=[[205,257],[803,255],[140,500],[845,440],[450,48],[350,728],[545,42],[650,730],[852,90],[130,683]].map(s);
    const cut=(u,v,w,z)=>{const d=(v[0]-u[0])*(z[1]-w[1])-(v[1]-u[1])*(z[0]-w[0]),k=((w[0]-u[0])*(z[1]-w[1])-(w[1]-u[1])*(z[0]-w[0]))/d;return [Math.round((u[0]+k*(v[0]-u[0]))*10)/10,Math.round((u[1]+k*(v[1]-u[1]))*10)/10];};
    const j1=cut(p1,p2,a,a2),j2=cut(p1,p2,t,t2),j3=cut(q1,q2,t,t2),j4=cut(q1,q2,a,a2);
    const inner=(v,u,w,label)=>{let from=dirOf(v,u),to=dirOf(v,w);if((to-from+360)%360>180)[from,to]=[to,from];return mark(v,from,to,label,{r:13,font:12});};
    return `<svg viewBox="0 0 294 282" role="img" aria-label="네 직선이 가운데 사각형을 만들고 둘레에 삼각형 두 개와 사각형 두 개가 있는 그림. 열 개의 각 ㉠부터 ㉩까지 표시" style="display:block;width:min(100%,294px);height:auto;margin:8px auto">`
      +ln(p1,p2)+ln(q1,q2)+ln(a,a2)+ln(t,t2)+ln(p1,a)+ln(t,tr,p2)+ln(q1,bl,a2)+ln(q2,t2)
      +inner(a,p1,j1,"㉠")+inner(p1,a,j1,"㉡")
      +inner(q1,bl,j4,"㉢")+inner(bl,q1,a2,"㉣")+inner(a2,bl,j4,"㉤")
      +inner(t2,q2,j3,"㉥")+inner(q2,t2,j3,"㉦")
      +inner(p2,tr,j2,"㉧")+inner(tr,t,p2,"㉨")+inner(t,tr,j2,"㉩")
      +`</svg>`;
  };

  const result={prompt:`다음 그림에서 각 ㉠ ~ 각 ㉩의 합을 구하여라.<br>${figure()}`,answer:"720°",solution:"표시한 각은 삼각형 2개와 사각형 2개에 있습니다. 네 도형의 각을 모두 더하면 180°×2+360°×2=1080°입니다. 표시하지 않은 네 각은 가운데 사각형의 네 각과 각각 마주 보는 각이므로 합이 360°입니다. 따라서 ㉠부터 ㉩까지의 합은 1080°−360°=720°입니다."};
  const type={
    id,number:72,typeNumber:72,book:"silryeok",sourceTier:"silryeok",
    name:"네 직선 둘레의 표시각 합",label:"네 직선 둘레의 표시각 합",
    sourceItemId:id,sourceItemLabel:"확인학습 72번",sourceSection:"practice",
    sourcePdfPage:95,sourcePrintedPage:95,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:30,questionNumber:72,matchBasis:"실력 본책 PDF p.95와 답지 PDF p.30의 같은 문제·그림, 답 720° 직접 대조"},
    generatorKey:"silryeok41U2Practice72",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"네 도형의 각의 합 1080°에서 가운데 사각형과 마주 보는 네 각 360°를 뺀 720°로 독립 계산했습니다.",
    difficultyBand:0,verifiedVariantCount:1,verifiedVariantTarget:1,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  group.types.push(type);
  group.types.sort((a,b)=>a.number-b.number);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>candidate?.id===id?{...result,typeId:id,sourceItemId:id,sourceExact:true,
    publisherAnswerVerified:true,officialAnswerVerified:true,independentAnswerVerified:true,
    generationMode:"fixed-verified-pool",verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1}:oldGenerate(candidate,...args);
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 실력 2단원 확인학습 73번: 본책 96쪽 원문(직선 위의 두 점에서 그은 선분).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-73-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  /* 본책 그림: 일품 119쪽 108번과 같은 도형. 본책대로 125° 호를 바깥, 140° 호를 안에 그린다 */
  const figure=()=>`<svg viewBox="22 6.9 269.8 185.8" role="img" aria-label="직선 위의 두 점 ㄴ, ㄹ에서 그은 선분들이 교차하는 그림" style="display:block;width:min(100%,291px);height:auto;margin:8px auto;font-family:inherit" fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M30 158.6L280 158.6"/><path d="M69.6 64.6L88.1 158.6"/><path d="M69.6 64.6L181.7 158.6"/><path d="M88.1 158.6L271.8 30"/><path d="M271.8 30L181.7 158.6"/><path d="M158.7 158.6A23 23 0 0 1 194.9 139.8" stroke-width="1.0"/><path d="M196.7 158.6A15 15 0 0 0 170.2 149" stroke-width="1.0"/><text x="141.7" y="153.9" text-anchor="middle" font-size="12" fill="#222" stroke="none">125°</text><text x="223.7" y="153.9" text-anchor="middle" font-size="12" fill="#222" stroke="none">140°</text><text x="66.6" y="57.3" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄱ</text><text x="88.1" y="180.3" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄴ</text><text x="181.7" y="180.3" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄹ</text><text x="279.8" y="28.7" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㅁ</text><text x="141.1" y="114.6" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄷ</text></svg>`;

  const result={prompt:`다음 그림에서 각 ㄱㄷㅁ이 직각보다 15° 큰 각일 때, 각 ㄷㅁㄹ의 크기를 구하여라.<br>${figure()}`,answer:"20°",solution:"각 ㄱㄷㅁ은 90°+15°=105°이므로 각 ㅁㄷㄹ은 180°−105°=75°입니다. 각 ㄱㄹㄴ은 180°−140°=40°이므로 각 ㄷㄹㅁ은 125°−40°=85°입니다. 따라서 삼각형 ㄷㄹㅁ에서 각 ㄷㅁㄹ은 180°−75°−85°=20°입니다."};
  const type={
    id,number:73,typeNumber:73,book:"silryeok",sourceTier:"silryeok",
    name:"직선 위의 각과 삼각형의 각",label:"직선 위의 각과 삼각형의 각",
    sourceItemId:id,sourceItemLabel:"확인학습 73번",sourceSection:"practice",
    sourcePdfPage:96,sourcePrintedPage:96,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:31,questionNumber:73,matchBasis:"실력 본책 PDF p.96과 답지 PDF p.31의 같은 문제·그림, 답 20° 직접 대조"},
    generatorKey:"silryeok41U2Practice73",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"75°, 40°, 85°를 차례로 구해 180°−160°=20°로 독립 계산했습니다.",
    difficultyBand:0,verifiedVariantCount:1,verifiedVariantTarget:1,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  group.types.push(type);
  group.types.sort((a,b)=>a.number-b.number);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>candidate?.id===id?{...result,typeId:id,sourceItemId:id,sourceExact:true,
    publisherAnswerVerified:true,officialAnswerVerified:true,independentAnswerVerified:true,
    generationMode:"fixed-verified-pool",verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1}:oldGenerate(candidate,...args);
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 실력 2단원 확인학습 74번: 본책 96쪽 원문(삼각형 안의 선분과 다섯 각).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-74-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  /* 본책 그림: 일품 117쪽 95번과 같은 도형. 25°와 40°의 이음선은 본책처럼 굽은 화살표 */
  const figure=()=>`<svg viewBox="0 0 300 215" role="img" aria-label="삼각형 ㄱㄴㄷ 안에 선분 ㄴㄹ, ㄱㅂ, ㅂㄹ을 그어 각도 5개를 표시한 그림" style="display:block;width:min(100%,300px);height:auto;margin:8px auto;font-family:inherit" fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M93.8 12L20 193.8L276.2 193.8Z"/><path d="M20 193.8L186.8 106.2M93.8 12L152 193.8M152 193.8L186.8 106.2"/><path d="M101.7 36.8A26 26 0 0 0 112.2 30.4" stroke-width="1"/><text x="167" y="44.8" text-anchor="middle" font-size="12" fill="#222" stroke="none">25°</text><path d="M159 50.5Q138 62 108.5 37.5M109.9 43.1L108.5 37.5L114.1 38.8" stroke-width="0.9"/><path d="M39.5 183.6A22 22 0 0 0 28.3 173.4" stroke-width="1"/><text x="52.9" y="168.2" text-anchor="middle" font-size="12" fill="#222" stroke="none">40°</text><path d="M173.5 113.2A15 15 0 0 0 181.3 120.1" stroke-width="1"/><text x="141.2" y="104.8" text-anchor="middle" font-size="12" fill="#222" stroke="none">40°</text><path d="M137 109.5Q137 128 175 118M170.1 116.4L175 118L171.6 121.9" stroke-width="0.9"/><path d="M172 193.8A20 20 0 0 0 159.4 175.2" stroke-width="1"/><text x="188.6" y="176.2" text-anchor="middle" font-size="12" fill="#222" stroke="none">68°</text><path d="M260.6 178.3A22 22 0 0 0 254.2 193.8" stroke-width="1"/><text x="228.2" y="185.2" text-anchor="middle" font-size="12" fill="#222" stroke="none">45°</text><text x="93.8" y="10" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄱ</text><text x="10" y="204.8" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄴ</text><text x="287.2" y="204.8" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄷ</text><text x="152" y="213.8" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㅂ</text><text x="198.8" y="106.2" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄹ</text><text x="120" y="136.5" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㅁ</text></svg>`;

  const result={prompt:`다음 삼각형에서 각 ㄴㄱㅂ의 크기를 구하여라.<br>${figure()}`,answer:"42°",solution:"각 ㄹㅂㄴ은 180°−68°=112°이므로 삼각형 ㄹㄴㅂ에서 각 ㄹㄴㅂ은 180°−112°−40°=28°입니다. 따라서 각 ㄱㄴㄷ은 40°+28°=68°입니다. 삼각형 ㄱㄴㄷ에서 각 ㄴㄱㄷ은 180°−68°−45°=67°입니다. 각 ㄴㄱㅂ은 67°−25°=42°입니다."};
  const type={
    id,number:74,typeNumber:74,book:"silryeok",sourceTier:"silryeok",
    name:"삼각형 안의 각을 차례로 구하기",label:"삼각형 안의 각을 차례로 구하기",
    sourceItemId:id,sourceItemLabel:"확인학습 74번",sourceSection:"practice",
    sourcePdfPage:96,sourcePrintedPage:96,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:31,questionNumber:74,matchBasis:"실력 본책 PDF p.96과 답지 PDF p.31의 같은 문제·그림, 답 42° 직접 대조"},
    generatorKey:"silryeok41U2Practice74",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"각의 합 관계로 28°, 68°, 67°를 차례로 구해 42°이며 답지와 같습니다. 다만 주어진 다섯 각을 모두 만족하는 도형은 정확히 작도되지는 않습니다(삼각법 확인에서 약 2.5° 어긋남). 원문 수치를 그대로 두었습니다.",
    difficultyBand:0,verifiedVariantCount:1,verifiedVariantTarget:1,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  group.types.push(type);
  group.types.sort((a,b)=>a.number-b.number);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>candidate?.id===id?{...result,typeId:id,sourceItemId:id,sourceExact:true,
    publisherAnswerVerified:true,officialAnswerVerified:true,independentAnswerVerified:true,
    generationMode:"fixed-verified-pool",verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1}:oldGenerate(candidate,...args);
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 실력 2단원 확인학습 76번: 본책 96쪽 원문(삼각형과 비스듬한 선분의 각 ㉮·㉯·㉰).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-76-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  /* 본책 그림: 일품 119쪽 109번과 같은 도형 */
  const figure=()=>`<svg viewBox="22 22 266 169" role="img" aria-label="삼각형 안에 두 선분을 그은 그림과 각 ㉮, ㉯, ㉰" style="display:block;width:min(100%,287px);height:auto;margin:8px auto;font-family:inherit" fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M101.4 30L30 183"/><path d="M101.4 30L142.4 183"/><path d="M30 183L280 183"/><path d="M74.7 87.3L280 183"/><path d="M94.6 44.5A16 16 0 0 0 105.5 45.5" stroke-width="1.0"/><path d="M36.3 169.4A15 15 0 0 1 45 183" stroke-width="1.0"/><path d="M128.4 183A14 14 0 0 1 138.7 169.5" stroke-width="1.0"/><path d="M111.8 104.6A12 12 0 0 0 125.8 121.3" stroke-width="1.0"/><path d="M69.2 99.1A13 13 0 0 0 86.4 92.8" stroke-width="1.0"/><path d="M260.1 173.7A22 22 0 0 0 258 183" stroke-width="1.0"/><text x="97.9" y="74.5" text-anchor="middle" font-size="13" fill="#222" stroke="none">㉮</text><text x="61.3" y="169.2" text-anchor="middle" font-size="12" fill="#222" stroke="none">65°</text><text x="116.1" y="170.3" text-anchor="middle" font-size="12" fill="#222" stroke="none">75°</text><text x="92.2" y="134.6" text-anchor="middle" font-size="12" fill="#222" stroke="none">130°</text><text x="83.5" y="116.4" text-anchor="middle" font-size="13" fill="#222" stroke="none">㉯</text><text x="237" y="178.2" text-anchor="middle" font-size="13" fill="#222" stroke="none">㉰</text></svg>`;

  const result={prompt:`다음 그림에서 각 ㉮, ㉯, ㉰의 크기의 합을 구하여라.<br>${figure()}`,answer:"155°",solution:"큰 각 ㉮가 있는 삼각형에서 ㉮=180°−65°−75°=40°입니다. 65°, 75°, 130°가 있는 사각형에서 ㉯=360°−65°−75°−130°=90°입니다. 65°와 ㉯가 있는 큰 삼각형에서 ㉰=180°−65°−90°=25°입니다. 따라서 ㉮+㉯+㉰=40°+90°+25°=155°입니다."};
  const type={
    id,number:76,typeNumber:76,book:"silryeok",sourceTier:"silryeok",
    name:"세 각 ㉮·㉯·㉰의 합",label:"세 각 ㉮·㉯·㉰의 합",
    sourceItemId:id,sourceItemLabel:"확인학습 76번",sourceSection:"practice",
    sourcePdfPage:96,sourcePrintedPage:96,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:31,questionNumber:76,matchBasis:"실력 본책 PDF p.96과 답지 PDF p.31의 같은 문제·그림, 답 155° 직접 대조"},
    generatorKey:"silryeok41U2Practice76",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"㉮=40°, ㉯=90°, ㉰=25°로 독립 계산했습니다.",
    difficultyBand:0,verifiedVariantCount:1,verifiedVariantTarget:1,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  group.types.push(type);
  group.types.sort((a,b)=>a.number-b.number);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>candidate?.id===id?{...result,typeId:id,sourceItemId:id,sourceExact:true,
    publisherAnswerVerified:true,officialAnswerVerified:true,independentAnswerVerified:true,
    generationMode:"fixed-verified-pool",verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1}:oldGenerate(candidate,...args);
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 실력 3단원 곱셈과 나눗셈 확인학습 1~49번: 원문·답지 대조와 독립 계산(전수 탐색)이 끝난 문항만 등록한다.
// 11번·16번은 답지가 「문제 교체」로 본책과 다른 문제라서 등록하지 않았다.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1"),engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===3);
  if(!unit||!engine)return;
  /* 조사: 수를 읽을 때 받침 유무(0·1·3·6·7·8은 받침 있음) */
  const fin=n=>"013678".includes(String(Math.abs(n)%10)),I=n=>fin(n)?"이":"가",E=n=>fin(n)?"을":"를",N=n=>fin(n)?"은":"는",G=n=>fin(n)?"과":"와",RO=n=>"036".includes(String(Math.abs(n)%10))?"으로":"로";
  const S=(...a)=>a.join(" ");
  const mins=t=>`${Math.floor(t/60)}분 ${t%60}초`;
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  /* 그림 안 글자는 stroke 없이 직접 적고, 폭이 필요한 글자는 textLength로 고정해 겹치지 않게 한다 */
  const T=(x,y,s,o={})=>`<text x='${x}' y='${y}' font-size='${o.fs||14}' text-anchor='${o.a||"start"}' font-weight='400' fill='#222' stroke='none'${o.len?` textLength='${o.len}' lengthAdjust='spacingAndGlyphs'`:""}>${s}</text>`;
  const SVG=(w,h,label,body,max)=>`<svg viewBox='0 0 ${w} ${h}' role='img' aria-label='${label}' style='display:block;width:min(100%,${max||w}px);height:auto;margin:8px auto'>${body}</svg>`;
  const tw=(s,fs)=>{let w=0;for(const ch of s)w+=/[0-9]/.test(ch)?.56:ch==="×"?.62:ch==="·"?.34:/[()]/.test(ch)?.36:.5;return Math.round(w*fs);};
  const brace=(x1,x2,y)=>{const m=(x1+x2)/2;return `<path d='M${x1} ${y+5}Q${x1} ${y} ${x1+8} ${y}H${m-6}Q${m} ${y} ${m} ${y-4}Q${m} ${y} ${m+6} ${y}H${x2-8}Q${x2} ${y} ${x2} ${y+5}' fill='none' stroke='#222' stroke-width='1'/>`;};
  const card=n=>`<span style='display:inline-block;border:1px solid #333;padding:0 7px;margin:0 3px;line-height:1.5'>${n}</span>`;
  const cardsRow=a=>`<div style='text-align:center;margin-top:6px'>${a.map(card).join("")}</div>`;
  const cardsInline=a=>a.map(card).join(", ");
  const tdh="border:1px solid #444;padding:4px 12px;background:#e6e6e6;font-weight:600",td="border:1px solid #444;padding:4px 12px";
  const table=(rows,headRow=true)=>`<table style='border-collapse:collapse;text-align:center;font-size:14px;margin:6px auto'>${rows.map((r,i)=>`<tr>${r.map((c,j)=>`<${(headRow&&i===0)||j===0?"th":"td"} style='${(headRow&&i===0)||j===0?tdh:td}'>${c}</${(headRow&&i===0)||j===0?"th":"td"}>`).join("")}</tr>`).join("")}</table>`;
  /* 반복 곱 그림(몇 번 곱했는지 괄호로 표시) */
  const unitCycle=d=>{const out=[];let u=d%10;do{out.push(u);u=(u*d)%10;}while(u!==d%10);return out;};
  const nth=(cycle,n)=>cycle[(n-1)%cycle.length];
  const cycleText=(d,n)=>{const c=unitCycle(d),L=c.length;if(L===1)return {c,text:`${d}${E(d)} 여러 번 곱하면 일의 자리의 수는 늘 ${c[0]}입니다.`,pos:0,unit:c[0]};const q=Math.floor(n/L),r=n%L;return {c,pos:r||L,unit:nth(c,n),text:`${d}${E(d)} 거듭 곱하면 일의 자리의 수는 ${c.join(", ")}${c.length===2?"이":"이"} 되풀이됩니다. ${n}번 곱하면 ${n}÷${L}=${q}…${r}이므로 ${r?`${r}번째`:`${L}번째`}인 ${nth(c,n)}입니다.`};};
  const data=[];
  const add=o=>data.push(o);
  const K1=42,K2=43,K3=44,K4=45,K5=48,K6=49,K7=50;
  /* 1번 */
  add({n:1,name:"몇백×몇백을 100씩 묶어 계산하기",page:103,keyPage:K1,variants:[{a:3,b:6},{a:4,b:5},{a:7,b:8},{a:9,b:6}],make:({a,b})=>{
    const A=a*100,B=b*100,row=(l,r)=>`<span>${l}</span><span>${r}</span>`;
    const grid=rows=>`<div style='display:grid;grid-template-columns:max-content 1fr;column-gap:.5em;margin:4px 0 4px 1em'>${rows.map(([l,r])=>row(l,r)).join("")}</div>`;
    return {prompt:`□ 안에 알맞은 수를 써넣어라.${grid([[`(1) ${A}×${B}`,`= ${A}×${b}×□`],["",`= ${A*b}×□`],["","= □"]])}${grid([[`(2) ${A}×${B}`,`= ${a}×□×${b}×□`],["",`= ${a}×${b}×□×□`],["",`= ${a*b}×□`],["","= □"]])}`,
      answer:`(1) 100, 100, ${A*B}, (2) 100, 100, 100, 100, 10000, ${A*B}`,
      solution:S(`구하는 것은 □ 안에 알맞은 수입니다.`,`${B}은 ${b}×100이므로 ${A}×${B}=${A}×${b}×100입니다.`,`${A}×${b}=${A*b}이므로 ${A*b}×100입니다.`,`${A*b}×100=${A*B}이므로 (1)의 □는 차례로 100, 100, ${A*B}입니다.`,`${A}은 ${a}×100이고 ${B}은 ${b}×100이므로 ${A}×${B}=${a}×100×${b}×100입니다.`,`곱셈은 순서를 바꾸어도 결과가 같으므로 ${a}×${b}×100×100입니다.`,`${a}×${b}=${a*b}이고 100×100=10000이므로 ${a*b}×10000=${A*B}입니다.`,`따라서 (2)의 □는 차례로 100, 100, 100, 100, 10000, ${A*B}입니다.`)};}});
  /* 2번: 세로셈 */
  const vcalc=(a,b,mode,y0)=>{
    const ones=b%10,tens=Math.floor(b/10),p1=a*ones,p2=a*tens,tot=a*b,cx=c=>64+c*17;
    const digits=(str,rightCol,y)=>[...str].map((d,i)=>T(cx(rightCol-str.length+1+i),y,d,{fs:16,a:"middle"})).join("");
    const labelAt=(y,blank,text)=>blank?`${T(168,y,"…(",{fs:15})}${T(250,y,")",{fs:15})}`:T(168,y,`…(${text})`,{fs:15});
    return `${digits(String(a),5,y0+14)}${T(cx(3),y0+37,"×",{fs:16,a:"middle"})}${digits(String(b),5,y0+37)}<line x1='${cx(1)-8}' y1='${y0+45}' x2='${cx(5)+10}' y2='${y0+45}' stroke='#222' stroke-width='1'/>${digits(String(p1),5,y0+65)}${digits(String(p2),4,y0+87)}<line x1='${cx(1)-8}' y1='${y0+95}' x2='${cx(5)+10}' y2='${y0+95}' stroke='#222' stroke-width='1'/>${digits(String(tot),5,y0+117)}${labelAt(y0+65,mode[0],`${a}×${ones}`)}${labelAt(y0+87,mode[1],`${a}×${tens*10}`)}${labelAt(y0+117,mode[2],`${a}×${b}`)}`;
  };
  add({n:2,name:"세로셈의 부분곱을 곱셈식으로 나타내기",page:103,keyPage:K1,variants:[{a1:863,b1:47,a2:736,b2:65},{a1:927,b1:58,a2:648,b2:73},{a1:758,b1:69,a2:592,b2:84},{a1:845,b1:36,a2:674,b2:92}],make:({a1,b1,a2,b2})=>{
    const body=`${T(8,28,"(1)",{fs:15})}${vcalc(a1,b1,[true,true,false],0)}${T(8,178,"(2)",{fs:15})}${vcalc(a2,b2,[true,false,true],150)}`;
    const o1=b1%10,t1=Math.floor(b1/10)*10,o2=b2%10,t2=Math.floor(b2/10)*10;
    return {prompt:`다음 ( ) 안에 알맞은 곱셈식을 써넣어라.${SVG(290,285,`(1) ${a1}×${b1}의 세로셈에서 부분곱 두 개의 곱셈식을 쓰는 빈칸과, (2) ${a2}×${b2}의 세로셈에서 첫째 부분곱과 곱의 곱셈식을 쓰는 빈칸`,body,300)}`,
      answer:`(1) ${a1}×${o1}, ${a1}×${t1}, (2) ${a2}×${o2}, ${a2}×${b2}`,
      solution:S(`구하는 것은 ( ) 안에 알맞은 곱셈식입니다.`,`(1) 곱하는 수 ${b1}의 일의 자리 ${o1}${E(o1)} 곱한 값 ${a1*o1}${N(a1*o1)} ${a1}×${o1}입니다.`,`십의 자리 ${t1/10}${E(t1/10)} 곱한 값은 실제로는 ${t1}${E(t1)} 곱한 것이므로 ${a1}×${t1}=${a1*t1}이고, 세로셈에는 일의 자리의 0을 쓰지 않고 ${a1*t1/10}${RO(a1*t1/10)} 적습니다.`,`(2) 곱하는 수 ${b2}의 일의 자리 ${o2}${E(o2)} 곱한 값 ${a2*o2}${N(a2*o2)} ${a2}×${o2}입니다.`,`맨 아래 ${a2*b2}${N(a2*b2)} ${a2}×${b2}의 값입니다.`,`따라서 (1)은 ${a1}×${o1}, ${a1}×${t1}이고 (2)는 ${a2}×${o2}, ${a2}×${b2}입니다.`)};}});
  /* 3번 */
  add({n:3,name:"곱의 크기를 비교하여 기호 쓰기",page:103,keyPage:K1,variants:[{p:[[6824,15],[772,96],[1790,43],[975,81]]},{p:[[5413,24],[836,87],[2160,58],[1275,72]]},{p:[[7358,12],[695,94],[1840,47],[824,78]]},{p:[[4960,18],[918,99],[1385,51],[2090,36]]}],make:({p})=>{
    const sym="㉠㉡㉢㉣",prods=p.map(([a,b])=>a*b),order=[0,1,2,3].sort((i,j)=>prods[j]-prods[i]),ans=order.map(i=>sym[i]);
    return {prompt:`계산 결과가 큰 것부터 차례로 기호를 써라.<div style='text-align:center;margin-top:4px'>${sym[0]} ${p[0][0]}×${p[0][1]}　${sym[1]} ${p[1][0]}×${p[1][1]}</div><div style='text-align:center'>${sym[2]} ${p[2][0]}×${p[2][1]}　${sym[3]} ${p[3][0]}×${p[3][1]}</div>`,
      answer:ans.join(", "),
      solution:S(`구하는 것은 계산 결과가 큰 것부터 차례로 쓴 기호입니다.`,...p.map(([a,b],i)=>`${sym[i]} ${a}×${b}=${prods[i]}입니다.`),`${order.map(i=>prods[i]).join(" > ")}이므로 큰 것부터 차례로 쓰면 ${ans.join(", ")}입니다.`)};}});
  /* 4번 */
  add({n:4,name:"곱 사이에 들어갈 자연수의 개수",page:103,keyPage:K1,variants:[{a:235,b:45,c:14,d:23,e:38},{a:168,b:36,c:12,d:25,e:27},{a:245,b:52,c:16,d:21,e:39},{a:312,b:28,c:18,d:19,e:27}],make:({a,b,c,d,e})=>{
    const lo=a*b,hi=c*d*e;
    return {prompt:`다음 식의 □에 알맞은 자연수는 모두 몇 개인가?<div style='text-align:center;margin-top:6px'>${a}×${b} &lt; □ &lt; ${c}×${d}×${e}</div>`,answer:`${hi-lo-1}개`,
      solution:S(`구하는 것은 □에 알맞은 자연수의 개수입니다.`,`${a}×${b}=${lo}입니다.`,`${c}×${d}×${e}=${hi}입니다.`,`□는 ${lo}보다 크고 ${hi}보다 작은 자연수입니다.`,`${lo+1}부터 ${hi-1}까지의 자연수이므로 ${hi-1}−${lo+1}+1=${hi-lo-1}(개)입니다.`,`따라서 □에 알맞은 자연수는 모두 ${hi-lo-1}개입니다.`)};}});
  /* 5~8번 */
  add({n:5,name:"하루 24시간을 이용한 생산량",page:103,keyPage:K1,variants:[{per:865,days:3},{per:728,days:4},{per:546,days:5},{per:917,days:2}],make:({per,days})=>{
    return {prompt:`한 시간에 유리병을 ${per}개씩 생산하는 공장이 있다. 이 공장에서 ${days}일 동안 쉬지 않고 유리병을 생산했다. 생산한 유리병은 모두 몇 개인가?`,answer:`${per*24*days}개`,
      solution:S(`구하는 것은 ${days}일 동안 생산한 유리병의 수입니다.`,`하루는 24시간이므로 ${days}일은 24×${days}=${24*days}(시간)입니다.`,`따라서 생산한 유리병은 ${per}×${24*days}=${per*24*days}(개)입니다.`)};}});
  add({n:6,name:"학생 수·날수를 곱해 마신 우유의 양",page:103,keyPage:K1,variants:[{s:28,m:250,d:5},{s:32,m:180,d:6},{s:25,m:240,d:7},{s:36,m:225,d:4}],make:({s,m,d})=>{
    return {prompt:`예진이네 반 학생 ${s}명은 매일 우유를 각각 ${m}mL씩 마신다. 예진이네 반 학생들이 ${d}일 동안 마시는 우유는 모두 몇 mL인가?`,answer:`${s*m*d}mL`,
      solution:S(`구하는 것은 ${d}일 동안 학생들이 마시는 우유의 양입니다.`,`하루에 마시는 우유는 ${m}×${s}=${m*s}(mL)입니다.`,`따라서 ${d}일 동안 마시는 우유는 ${m*s}×${d}=${m*s*d}(mL)입니다.`)};}});
  add({n:7,name:"더 넣은 양까지 합한 요구르트의 양",page:103,keyPage:K1,variants:[{t:5000,a:100,u:2000,e:30},{t:4000,a:150,u:1500,e:20},{t:6000,a:200,u:2500,e:40},{t:3000,a:120,u:800,e:25}],make:({t,a,u,e})=>{
    return {prompt:`어느 요구르트 공장에서 요구르트를 한 병에 ${a}mL씩 넣어 팔고 있다. 오늘 팔 요구르트 ${t}병 중에서 ${u}병에는 요구르트를 ${e}mL씩 더 넣었다. ${t}병에 들어 있는 요구르트는 모두 몇 mL인가?`,answer:`${t*a+u*e}mL`,
      solution:S(`구하는 것은 ${t}병에 들어 있는 요구르트의 양입니다.`,`모든 병에 ${a}mL씩 들어 있으면 ${a}×${t}=${a*t}(mL)입니다.`,`${u}병에 ${e}mL씩 더 넣었으므로 더 넣은 양은 ${e}×${u}=${e*u}(mL)입니다.`,`따라서 ${a*t}+${e*u}=${a*t+e*u}(mL)입니다.`)};}});
  add({n:8,name:"한 달 동안 뛴 거리와 목표의 차",page:103,keyPage:K1,variants:[{mo:10,len:750,goal:30},{mo:8,len:640,goal:25},{mo:5,len:820,goal:28},{mo:12,len:690,goal:24}],make:({mo,len,goal})=>{
    const run=len*31;
    return {prompt:`예림이는 ${mo}월 한 달 동안 매일 아침 길이가 ${len}m인 트랙을 한 바퀴씩 뛰었다. 예림이의 목표가 ${goal}km를 뛰는 것이라면 앞으로 몇 m를 더 뛰어야 하는가?`,answer:`${goal*1000-run}m`,
      solution:S(`구하는 것은 목표까지 더 뛰어야 하는 거리입니다.`,`${mo}월은 31일까지 있으므로 한 달 동안 뛴 거리는 ${len}×31=${run}(m)입니다.`,`${goal}km는 ${goal*1000}m입니다.`,`따라서 더 뛰어야 하는 거리는 ${goal*1000}−${run}=${goal*1000-run}(m)입니다.`)};}});
  /* 9~10번 */
  add({n:9,name:"평일과 주말에 읽은 쪽수의 합",page:104,keyPage:K2,variants:[{w:13,d:87,e:136},{w:12,d:64,e:95},{w:15,d:52,e:118},{w:11,d:78,e:152}],make:({w,d,e})=>{
    const wk=d*5+e;
    return {prompt:`지애는 ${w}주일 동안 책을 읽었다. 월요일부터 금요일까지는 매일 ${d}쪽씩 읽고 토요일과 일요일에는 이틀 동안 ${e}쪽을 읽었다. 지애는 책을 모두 몇 쪽 읽었는가?`,answer:`${wk*w}쪽`,
      solution:S(`구하는 것은 ${w}주일 동안 읽은 쪽수입니다.`,`월요일부터 금요일까지 읽은 쪽수는 ${d}×5=${d*5}(쪽)입니다.`,`한 주일 동안 읽은 쪽수는 ${d*5}+${e}=${wk}(쪽)입니다.`,`따라서 ${w}주일 동안 읽은 쪽수는 ${wk}×${w}=${wk*w}(쪽)입니다.`)};}});
  add({n:10,name:"두 번 나누어 주고 남은 색종이",page:104,keyPage:K2,variants:[{t:10000,n:268,s:27,u:9},{t:10000,n:235,s:36,u:4},{t:9000,n:184,s:40,u:6},{t:12000,n:312,s:35,u:3}],make:({t,n,s,u})=>{
    const first=n*s,left=t-first,second=n*u;
    return {prompt:`${t}장의 색종이를 주현이네 학교 4학년 학생 ${n}명에게 ${s}장씩 나누어 주었더니 몇 장의 색종이가 남았다. 남은 색종이를 다시 학생들에게 ${u}장씩 더 나누어 주었다. 더 나누어 주고 남은 색종이는 모두 몇 장인가?`,answer:`${left-second}장`,
      solution:S(`구하는 것은 더 나누어 주고 남은 색종이의 수입니다.`,`처음에 나누어 준 색종이는 ${s}×${n}=${first}(장)입니다.`,`남은 색종이는 ${t}−${first}=${left}(장)입니다.`,`다시 나누어 준 색종이는 ${u}×${n}=${second}(장)입니다.`,`따라서 더 나누어 주고 남은 색종이는 ${left}−${second}=${left-second}(장)입니다.`)};}});
  /* 12~15번 (11번은 답지 「문제 교체」로 본책과 다른 문제라 제외) */
  add({n:12,name:"사 온 값과 판 값의 차로 구한 이익금",page:104,keyPage:K2,variants:[{a:1140,b:1350,c:760,d:900,x:29,y:12},{a:1260,b:1480,c:540,d:690,x:24,y:15},{a:950,b:1200,c:420,d:560,x:31,y:18},{a:1380,b:1640,c:830,d:1010,x:27,y:22}],make:({a,b,c,d,x,y})=>{
    const p1=(b-a)*x,p2=(d-c)*y;
    return {prompt:`우주 문구점에서는 가위를 한 개에 ${a}원에 사 와서 ${b}원에 팔고, 풀은 한 개에 ${c}원에 사 와서 ${d}원에 판다. 오늘 가위는 ${x}개, 풀은 ${y}개 팔았다면 가위와 풀을 팔았을 때의 이익금은 모두 얼마인가?`,answer:`${p1+p2}원`,
      solution:S(`구하는 것은 가위와 풀을 팔았을 때의 이익금입니다.`,`가위 한 개의 이익은 ${b}−${a}=${b-a}(원)이므로 ${x}개의 이익은 ${b-a}×${x}=${p1}(원)입니다.`,`풀 한 개의 이익은 ${d}−${c}=${d-c}(원)이므로 ${y}개의 이익은 ${d-c}×${y}=${p2}(원)입니다.`,`따라서 이익금은 ${p1}+${p2}=${p1+p2}(원)입니다.`)};}});
  add({n:13,name:"터널을 통과한 트럭의 길이",page:104,keyPage:K2,variants:[{L:158,s:415,t:40},{L:135,s:380,t:40},{L:96,s:325,t:36},{L:240,s:460,t:60}],make:({L,s,t})=>{
    const run=s*t/100;
    return {prompt:`길이가 ${L}m인 터널이 있다. 이 터널을 1초에 ${s}cm씩 달리는 트럭이 완전히 통과하는 데 ${t}초가 걸렸다면 트럭의 길이는 몇 m인가?`,answer:`${run-L}m`,
      solution:S(`구하는 것은 트럭의 길이입니다.`,`트럭이 ${t}초 동안 달린 거리는 ${s}×${t}=${s*t}(cm)입니다.`,`${s*t}cm는 ${run}m입니다.`,`트럭이 터널을 완전히 통과하는 동안 달린 거리는 (터널의 길이)+(트럭의 길이)입니다.`,`따라서 트럭의 길이는 ${run}−${L}=${run-L}(m)입니다.`)};}});
  add({n:14,name:"종이 울리는 횟수를 합으로 구하기",page:104,keyPage:K2,variants:[{unit:"1년",days:365},{unit:"한 달",days:30},{unit:"1년",days:366},{unit:"6개월",days:183}],make:({unit:u,days})=>{
    return {prompt:`어느 마을에 있는 시계탑의 종은 매시간 정각에 종을 울려 시각을 알린다. ${u}을 ${days}일로 계산한다면 이 시계탑의 종은 ${u} 동안 몇 번 울리는지 구하여라.(자정과 정오에 각각 12번씩 울린다.)`,answer:`${156*days}번`,
      solution:S(`구하는 것은 ${u} 동안 종이 울리는 횟수입니다.`,`종은 1시에 1번, 2시에 2번, …, 12시에 12번 울립니다.`,`1+2+3+…+12=78(번)입니다.`,`하루는 오전 12시간과 오후 12시간이므로 하루에 울리는 횟수는 78×2=156(번)입니다.`,`따라서 ${u} 동안 울리는 횟수는 156×${days}=${156*days}(번)입니다.`)};}});
  add({n:15,name:"같은 간격으로 선 학생 사이의 거리",page:104,keyPage:K2,variants:[{N:97,k:5,d:37},{N:41,k:6,d:35},{N:73,k:7,d:48},{N:101,k:5,d:26}],make:({N:n,k,d})=>{
    const ratio=(n-1)/(k-1);
    return {prompt:`1번부터 ${n}번까지 학생 ${n}명이 같은 간격으로 한 줄로 서 있다. 1번 학생부터 ${k}번 학생까지 거리가 ${d}m일 때, 1번 학생부터 ${n}번 학생까지 거리는 얼마인가?`,answer:`${d*ratio}m`,
      solution:S(`구하는 것은 1번 학생부터 ${n}번 학생까지의 거리입니다.`,`1번 학생부터 ${k}번 학생까지는 학생 사이의 간격이 ${k-1}군데이고, 그 거리가 ${d}m입니다.`,`1번 학생부터 ${n}번 학생까지는 학생 사이의 간격이 ${n-1}군데입니다.`,`${n-1}${N(n-1)} ${k-1}의 ${ratio}배입니다.`,`따라서 1번 학생부터 ${n}번 학생까지의 거리는 ${d}×${ratio}=${d*ratio}(m)입니다.`)};}});
  /* 17번 */
  add({n:17,name:"분배법칙과 (몇십몇)×(9가 이어진 수) 계산",page:105,keyPage:K3,variants:[
    {a:37,b:63,c:583,d:1237,e:38,f:18,g:68,h:79,i:68,j:47,k:52,l:57,m:29999,o:22222,q:333,r:44444,s:55555},
    {a:46,b:54,c:724,d:2548,e:47,f:17,g:75,h:64,i:58,j:22,k:73,l:64,m:39999,o:33333,q:222,r:66666,s:33333},
    {a:29,b:71,c:815,d:3164,e:55,f:25,g:56,h:87,i:45,j:32,k:84,l:38,m:49999,o:44444,q:444,r:33333,s:66666},
    {a:58,b:42,c:376,d:1895,e:62,f:42,g:84,h:61,i:78,j:39,k:36,l:82,m:19999,o:55555,q:555,r:22222,s:77777}],make:v=>{
    const {a,b,c,d,e,f,g,h,i,j,k,l,m,o,q,r,s}=v;
    const r1=a*c+b*c,r2=d*e-d*f,r3=g*h+g*i-g*j,r4=k*9999,r5=l*499,r6=m*o,r7=q*r+s*q+q;
    const six=`${m}×${o}=(${m+1}−1)×${o}=${(m+1)*o}−${o}=${r6}`;
    return {prompt:`다음 계산을 하여라.<div>(1) ${a}×${c}+${b}×${c}</div><div>(2) ${d}×${e}−${d}×${f}</div><div>(3) ${g}×${h}+${g}×${i}−${g}×${j}</div><div>(4) ${k}×9999</div><div>(5) ${l}×499</div><div>(6) ${m}×${o}</div><div>(7) ${q}×${r}+${s}×${q}+${q}</div>`,
      answer:`(1) ${r1}, (2) ${r2}, (3) ${r3}, (4) ${r4}, (5) ${r5}, (6) ${r6}, (7) ${r7}`,
      solution:S(`구하는 것은 각 식의 계산 결과입니다.`,`(1) ${c}${I(c)} 같으므로 (${a}+${b})×${c}=${a+b}×${c}=${r1}입니다.`,`(2) ${d}${I(d)} 같으므로 ${d}×(${e}−${f})=${d}×${e-f}=${r2}입니다.`,`(3) ${g}${I(g)} 같으므로 ${g}×(${h}+${i}−${j})=${g}×${h+i-j}=${r3}입니다.`,`(4) ${k}×9999=${k}×(10000−1)=${k*10000}−${k}=${r4}입니다.`,`(5) ${l}×499=${l}×(500−1)=${l*500}−${l}=${r5}입니다.`,`(6) ${six}입니다.`,`(7) 끝의 ${q}${N(q)} ${q}×1이므로 ${q}×(${r}+${s}+1)=${q}×${r+s+1}=${r7}입니다.`)};}});
  /* 18번 */
  add({n:18,name:"0이 붙은 수의 곱과 곱셈의 순서 바꾸기",page:105,keyPage:K3,variants:[
    {h:125,zx:2,k:8,zy:4,nums:[2,7,2,9,5,5],groups:[[2,5],[2,5]],rest:[7,9],u:[7,25,13,4],w:484848},
    {h:375,zx:2,k:4,zy:4,nums:[4,9,5,2,5,3],groups:[[4,5,5]],rest:[9,2,3],u:[9,25,11,4],w:363636},
    {h:625,zx:2,k:48,zy:3,nums:[5,8,3,5,2,7],groups:[[5,8,5,2]],rest:[3,7],u:[6,25,15,4],w:242424},
    {h:875,zx:2,k:24,zy:3,nums:[7,4,5,5,3,9],groups:[[4,5,5]],rest:[7,3,9],u:[11,25,17,4],w:727272}],make:({h,zx,k,zy,nums,groups,rest,u,w})=>{
    const x=h*10**zx,y=k*10**zy,p1=x*y,pr=a=>a.reduce((s,v)=>s*v,1),p2=pr(nums),p3=pr(u),p4=w*25;
    const zeros="0".repeat(zx+zy);
    return {prompt:`다음 계산을 하여라.<div>(1) ${x}×${y}</div><div>(2) ${nums.join("×")}</div><div>(3) ${u.join("×")}</div><div>(4) ${w}×25</div>`,
      answer:`(1) ${p1}, (2) ${p2}, (3) ${p3}, (4) ${p4}`,
      solution:S(`구하는 것은 각 식의 계산 결과입니다.`,`(1) ${x}=${h}×${10**zx}, ${y}=${k}×${10**zy}이므로 ${h}×${k}=${h*k}에 0을 ${zx+zy}개 붙입니다.`,`그러므로 ${x}×${y}=${p1}입니다.`,`(2) 곱셈은 순서를 바꾸어도 결과가 같으므로 곱이 10의 배수가 되는 수끼리 먼저 곱합니다.`,`${groups.map(g=>`(${g.join("×")})`).join("×")}×${rest.join("×")}=${groups.map(g=>pr(g)).join("×")}×${pr(rest)}=${p2}입니다.`,`(3) ${u[1]}×${u[3]}=100이므로 ${u[0]}×${u[2]}×100=${u[0]*u[2]}×100=${p3}입니다.`,`(4) 25×4=100이므로 ${w}×25=${w}÷4×100입니다.`,`${w}÷4=${w/4}이므로 ${w/4}×100=${p4}입니다.`)};}});
  /* 19번 */
  add({n:19,name:"곱의 차로 어떤 수를 구해 다른 곱의 차 구하기",page:105,keyPage:K3,variants:[{a:27,b:24,d:564,p:98,q:94},{a:35,b:31,d:372,p:86,q:81},{a:46,b:43,d:369,p:93,q:87},{a:52,b:48,d:632,p:77,q:69}],make:({a,b,d,p,q})=>{
    const x=d/(a-b);
    return {prompt:`어떤 수 ㉠에 ${a}${E(a)} 곱한 값은 ㉠에 ${b}${E(b)} 곱한 값보다 ${d}만큼 더 크다. ㉠에 ${p}${E(p)} 곱한 값은 ㉠에 ${q}${E(q)} 곱한 값보다 얼마나 더 큰가?`,answer:`${x*(p-q)}`,
      solution:S(`구하는 것은 ㉠×${p}${G(p)} ㉠×${q}의 차입니다.`,`㉠×${a}−㉠×${b}=㉠×(${a}−${b})=㉠×${a-b}이고 이 값이 ${d}입니다.`,`㉠×${a-b}=${d}이므로 ㉠=${d}÷${a-b}=${x}입니다.`,`㉠×${p}−㉠×${q}=㉠×(${p}−${q})=㉠×${p-q}입니다.`,`따라서 ${x}×${p-q}=${x*(p-q)}입니다.`)};}});
  /* 20~21번: 같은 수를 거듭 곱한 수의 일의 자리 */
  const repSvg=(parts,sep,labels,aria)=>{
    /* parts: 식 문자열들, labels: 괄호 위 글자들(같은 수 만큼) */
    const fs=14,ws=parts.map(p=>tw(p,fs)),gap=24;let x=10;const xs=[];
    parts.forEach((p,i)=>{xs.push(x);x+=ws[i]+(i<parts.length-1?gap:0);});
    const W=x+10;
    let body="";
    parts.forEach((p,i)=>{body+=T(xs[i],52,p,{fs,len:ws[i]})+brace(xs[i],xs[i]+ws[i],32)+T(xs[i]+ws[i]/2,22,labels[i],{fs:11,a:"middle"});if(i<parts.length-1)body+=T(xs[i]+ws[i]+gap/2,52,"×",{fs,a:"middle"});});
    return SVG(W,64,aria,body,Math.max(W,300));
  };
  const rep=(b)=>`${b}×${b}×···×${b}`;
  add({n:20,name:"거듭 곱한 두 수의 곱에서 일의 자리의 수",page:105,keyPage:K3,variants:[{a:123,n:123,b:402,m:402},{a:89,n:50,b:347,m:91},{a:329,n:47,b:654,m:38},{a:59,n:38,b:112,m:25}],make:({a,n,b,m})=>{
    const da=a%10,db=b%10,A=cycleText(da,n),B=cycleText(db,m),ans=(A.unit*B.unit)%10;
    return {prompt:`다음 곱의 일의 자리의 수를 구하여라.${repSvg([rep(a),rep(b)],"×",[`${n}개`,`${m}개`],`${a}를 ${n}개 곱한 수와 ${b}를 ${m}개 곱한 수의 곱`)}`,answer:`${ans}`,
      solution:S(`구하는 것은 곱의 일의 자리의 수입니다.`,`곱의 일의 자리의 수는 곱하는 수들의 일의 자리의 수만으로 정해집니다.`,`${a}의 일의 자리의 수는 ${da}입니다. ${A.text}`,`${b}의 일의 자리의 수는 ${db}입니다. ${B.text}`,`따라서 ${A.unit}×${B.unit}=${A.unit*B.unit}이므로 곱의 일의 자리의 수는 ${ans}입니다.`)};}});
  add({n:21,name:"같은 곱을 거듭 곱한 수의 일의 자리의 수",page:105,keyPage:K3,variants:[{f:[11,13,17,23],n:200},{f:[12,13,17,19],n:90},{f:[19,23,27,31],n:77},{f:[14,17,23,29],n:101}],make:({f,n})=>{
    const grp=`(${f.join("×")})`,unitProd=f.reduce((s,v)=>s*(v%10),1),d=unitProd%10,C=cycleText(d,n);
    const pieces=[grp,"",grp];const w1=tw(grp,14),wd=tw("×···×",14),W=10+w1+wd+w1+10;
    const body=T(10,52,grp,{fs:14,len:w1})+T(10+w1,52,"×···×",{fs:14,len:wd})+T(10+w1+wd,52,grp,{fs:14,len:w1})+brace(10,W-10,32)+T(W/2,22,`( )${"가"} ${n}번`,{fs:11,a:"middle"});
    return {prompt:`다음 식의 계산 결과에서 일의 자리 수는 얼마인가?${SVG(W,64,`${f.join("×")}을 ${n}번 곱한 식`,body,Math.max(W,300))}`,answer:`${C.unit}`,
      solution:S(`구하는 것은 계산 결과의 일의 자리 수입니다.`,`${grp} 안의 수의 일의 자리 수만 곱하면 ${f.map(v=>v%10).join("×")}=${unitProd}이므로 ${grp}의 일의 자리 수는 ${d}입니다.`,`그러므로 일의 자리 수가 ${d}인 수를 ${n}번 곱한 수의 일의 자리 수를 구하면 됩니다.`,C.text,`따라서 일의 자리 수는 ${C.unit}입니다.`)};}});
  /* 22번 */
  add({n:22,name:"같은 수를 곱한 횟수를 늘린 값",page:105,keyPage:K3,variants:[{b:3,m:5,p:243,n:11,parts:[243,243,3]},{b:2,m:6,p:64,n:15,parts:[64,64,8]},{b:4,m:5,p:1024,n:8,parts:[1024,64]},{b:5,m:4,p:625,n:9,parts:[625,625,5]}],make:({b,m,p,n,parts})=>{
    const total=b**n,chain=[];let cur=parts[0];for(let i=1;i<parts.length;i++){chain.push(`${cur}×${parts[i]}=${cur*parts[i]}`);cur*=parts[i];}
    const k=parts.filter(v=>v===p).length,rest=n-m*k;
    return {prompt:`${b}${E(b)} ${m}번 곱하면 ${p}${I(p)} 된다. ${b}${E(b)} ${n}번 곱하면 얼마가 되겠는가?`,answer:`${total}`,
      solution:S(`구하는 것은 ${b}${E(b)} ${n}번 곱한 값입니다.`,`${b}${E(b)} ${m}번 곱한 값이 ${p}입니다.`,`${n}번은 ${m}번씩 ${k}묶음에 ${rest}번을 더한 횟수입니다.`,`${b}${E(b)} ${rest}번 곱한 값은 ${b**rest}이므로 ${b}${E(b)} ${n}번 곱한 값은 ${parts.join("×")}${G(parts[parts.length-1])} 같습니다.`,`${chain.join(", ")}입니다.`,`따라서 ${b}${E(b)} ${n}번 곱한 값은 ${total}입니다.`)};}});
  /* 23번 */
  add({n:23,name:"나누어 주고 남은 수를 더해 처음 수 구하기",page:106,keyPage:K4,variants:[{n:856,a:53,b:47,r:8560},{n:644,a:38,b:62,r:6440},{n:725,a:45,b:50,r:7250},{n:468,a:64,b:46,r:3744}],make:({n,a,b,r})=>{
    const per=a+b;
    return {prompt:`기범이네 학교의 남학생 ${n}명에게는 색종이를 ${a}장씩 나누어 주고, 여학생 ${n}명에게는 ${b}장씩 나누어 주었더니 ${r}장이 남았다. 처음에 있었던 색종이 수를 구하여라.`,answer:`${n*per+r}장`,
      solution:S(`구하는 것은 처음에 있었던 색종이의 수입니다.`,`남학생에게 나누어 준 색종이는 ${a}×${n}=${a*n}(장)입니다.`,`여학생에게 나누어 준 색종이는 ${b}×${n}=${b*n}(장)입니다.`,`나누어 준 색종이는 모두 ${a*n}+${b*n}=${n*per}(장)입니다.`,`따라서 처음에 있었던 색종이는 ${n*per}+${r}=${n*per+r}(장)입니다.`)};}});
  /* 24번 */
  add({n:24,name:"1이 이어진 수에 199를 곱한 수의 자리의 수의 합",page:106,keyPage:K4,variants:[{n:99},{n:87},{n:75},{n:63}],make:({n})=>{
    return {prompt:`모든 자리의 숫자가 1로 이루어진 ${n}자리 수에 199를 곱하여 어떤 수를 얻었다. 이 수에 있는 모든 자리의 수의 합은 얼마인가?`,answer:`${n+18}`,
      solution:S(`구하는 것은 곱한 수의 모든 자리의 수의 합입니다.`,`${n}자리 수 11…1에 199를 곱하는 것은 11…1에 200을 곱한 수에서 11…1을 뺀 것과 같습니다.`,`11…1×200은 2가 ${n}개 이어진 뒤에 0이 2개 붙은 수입니다.`,`여기서 11…1을 빼면 앞의 두 자리는 2, 2이고 그다음에 1이 ${n-3}개 이어진 뒤 0, 8, 9로 끝나는 ${n+2}자리 수가 됩니다.`,`따라서 모든 자리의 수의 합은 2+2+1×${n-3}+0+8+9=${n+18}입니다.`)};}});
  /* 25번 */
  add({n:25,name:"수 카드로 곱이 가장 큰 (두 자리 수)×(두 자리 수)",page:106,keyPage:K4,variants:[{c:[2,4,6,7]},{c:[3,5,6,8]},{c:[2,5,7,9]},{c:[3,4,7,8]}],make:({c})=>{
    const s=[...c].sort((x,y)=>y-x),[d1,d2,d3,d4]=s,best=(d1*10+d4)*(d2*10+d3),other=(d1*10+d3)*(d2*10+d4);
    return {prompt:`다음 4장의 수 카드를 한 번씩만 사용하여 곱이 가장 큰 (두 자리 수)×(두 자리 수)를 만들려고 한다. 이때의 곱을 구하여라.${cardsRow(c)}`,answer:`${best}`,
      solution:S(`구하는 것은 곱이 가장 큰 두 자리 수끼리의 곱입니다.`,`곱이 가장 크려면 가장 큰 수 ${d1}${G(d1)} 둘째로 큰 수 ${d2}${E(d2)} 십의 자리에 놓아야 합니다.`,`일의 자리에는 ${d3}${G(d3)} ${d4}${E(d4)} 놓는데, 큰 수 ${d1} 옆에 작은 수 ${d4}${E(d4)} 놓는 것이 곱이 더 큽니다.`,`${d1*10+d4}×${d2*10+d3}=${best}이고 ${d1*10+d3}×${d2*10+d4}=${other}입니다.`,`따라서 가장 큰 곱은 ${best}입니다.`)};}});
  /* 26번 */
  const pairsText=(S0,fx,fy,sym1,sym2,u,v,label)=>{const out=[];for(let a=1;a<=9;a++){const b=S0-a;if(b<1||b>9)continue;out.push({a,b,A:fx(a),B:fy(b),p:fx(a)*fy(b)});}return out;};
  add({n:26,name:"합이 정해진 두 수로 만든 곱의 가장 작은 값",page:106,keyPage:K4,variants:[{S:13,u:5,v:6},{S:12,u:4,v:7},{S:14,u:8,v:3},{S:15,u:3,v:8}],make:({S:sum,u,v})=>{
    const rows=pairsText(sum,a=>10*a+u,b=>10*b+v),min=Math.min(...rows.map(r=>r.p));
    return {prompt:`㉠과 ㉡은 한 자리 수이고, ㉠+㉡=${sum}이다. ㉠${u}×㉡${v}${I(v)} 가장 작을 때 그 곱을 구하여라.`,answer:`${min}`,
      solution:S(`구하는 것은 ㉠${u}×㉡${v}의 가장 작은 값입니다.`,`㉠과 ㉡은 십의 자리의 수이므로 0이 될 수 없고, ㉠+㉡=${sum}입니다.`,...rows.map(r=>`㉠=${r.a}, ㉡=${r.b}이면 ${r.A}×${r.B}=${r.p}입니다.`),`이 중 가장 작은 곱은 ${min}입니다.`)};}});
  add({n:27,name:"수 카드 여섯 장으로 만든 곱의 가장 큰 값과 가장 작은 값의 차",page:106,keyPage:K4,variants:[{c:[2,3,4,5,6,8]},{c:[1,3,4,7,8,9]},{c:[2,4,5,6,7,9]},{c:[3,4,5,6,8,9]}],make:({c})=>{
    const s=[...c].sort((x,y)=>x-y);
    /* 큰 곱: 큰 수부터 놓되 지금까지 만든 두 수 중 작은 쪽에 큰 수를 먼저 놓는다 / 작은 곱: 작은 수부터 놓되 작은 쪽에 작은 수를 먼저 놓는다 */
    const build=(order)=>{let A="",B="";for(let i=0;i<6;i+=2){const hi=order[i],lo=order[i+1];if(i===0){A+=hi;B+=lo;}else if(Number(A)<Number(B)||(A===B)){A+=hi;B+=lo;}else{B+=hi;A+=lo;}}return [Number(A),Number(B)];};
    const mx=build([...s].reverse()),mn=build(s),pmx=mx[0]*mx[1],pmn=mn[0]*mn[1];
    return {prompt:`수 카드 ${cardsInline(c)}${E(c[5])} 모두 사용하여 세 자리 자연수와 세 자리 자연수의 곱셈식을 만들었을 때, 곱이 가장 큰 값과 가장 작은 값의 차를 구하여라.`,answer:`${pmx-pmn}`,
      solution:S(`구하는 것은 곱이 가장 큰 값과 가장 작은 값의 차입니다.`,`곱이 가장 크려면 큰 수부터 높은 자리에 놓되, 두 수 중 작은 쪽에 더 큰 수를 놓아야 합니다.`,`이렇게 만들면 ${Math.max(...mx)}×${Math.min(...mx)}=${pmx}입니다.`,`곱이 가장 작으려면 작은 수부터 높은 자리에 놓되, 두 수 중 작은 쪽에 더 작은 수를 놓아야 합니다.`,`이렇게 만들면 ${Math.max(...mn)}×${Math.min(...mn)}=${pmn}입니다.`,`따라서 곱이 가장 큰 값과 가장 작은 값의 차는 ${pmx}−${pmn}=${pmx-pmn}입니다.`)};}});
  add({n:28,name:"합이 정해진 두 수로 만든 곱의 가장 큰 값",page:106,keyPage:K4,variants:[{S:15,u:5,v:3,w:6},{S:13,u:4,v:7,w:3},{S:14,u:2,v:6,w:4},{S:12,u:6,v:5,w:5}],make:({S:sum,u,v,w})=>{
    const rows=pairsText(sum,a=>100*a+10*u+v,b=>10*b+w),max=Math.max(...rows.map(r=>r.p));
    return {prompt:`㉠과 ㉡은 한 자리 수이고, ㉠+㉡=${sum}이다. ㉠${u}${v}×㉡${w}${I(w)} 가장 클 때 그 곱을 구하여라.`,answer:`${max}`,
      solution:S(`구하는 것은 ㉠${u}${v}×㉡${w}의 가장 큰 값입니다.`,`㉠과 ㉡은 가장 높은 자리의 수이므로 0이 될 수 없고, ㉠+㉡=${sum}입니다.`,...rows.map(r=>`㉠=${r.a}, ㉡=${r.b}이면 ${r.A}×${r.B}=${r.p}입니다.`),`이 중 가장 큰 곱은 ${max}입니다.`)};}});
  add({n:29,name:"수 카드 다섯 장으로 만든 (세 자리 수)×(두 자리 수)의 가장 작은 값",page:106,keyPage:K4,variants:[{c:[1,3,3,5,7]},{c:[1,2,4,4,9]},{c:[2,3,5,5,8]},{c:[1,2,6,7,9]}],make:({c})=>{
    const s=[...c].sort((x,y)=>x-y),two=s[0]*10+s[2],three=s[1]*100+s[3]*10+s[4],p=two*three;
    return {prompt:`5장의 수 카드 ${cardsInline(c)}${E(c[4])} 한 번씩 모두 사용하여 곱이 가장 작은 (세 자리 수)×(두 자리 수)를 만들려고 한다. 이때의 곱을 구하여라.`,answer:`${p}`,
      solution:S(`구하는 것은 곱이 가장 작은 (세 자리 수)×(두 자리 수)의 곱입니다.`,`곱이 가장 작으려면 높은 자리에 작은 수를 놓아야 합니다.`,`가장 작은 수 ${s[0]}${E(s[0])} 두 자리 수의 십의 자리에, 그다음 작은 수 ${s[1]}${E(s[1])} 세 자리 수의 백의 자리에 놓습니다.`,`남은 수 ${s[2]}, ${s[3]}, ${s[4]} 중 가장 작은 ${s[2]}${E(s[2])} 두 자리 수의 일의 자리에, ${s[3]}${G(s[3])} ${s[4]}${E(s[4])} 세 자리 수의 십의 자리와 일의 자리에 차례로 놓습니다.`,`이렇게 만든 곱셈식은 ${three}×${two}입니다.`,`따라서 가장 작은 곱은 ${three}×${two}=${p}입니다.`)};}});
  add({n:30,name:"거듭 곱한 수의 크기 비교",page:106,keyPage:K4,variants:[{r:[[3,400],[5,300],[7,200]]},{r:[[2,600],[3,300],[5,200]]},{r:[[2,500],[3,200],[5,300]]},{r:[[4,300],[2,700],[3,400]]}],make:({r})=>{
    const sym="㉠㉡㉢",vals=r.map(([b,n])=>b**(n/100)),order=[0,1,2].sort((i,j)=>vals[i]-vals[j]),ans=order.map(i=>sym[i]).join(", ");
    const W=290,body=`<rect x='4' y='4' width='${W-8}' height='162' rx='9' fill='none' stroke='#555' stroke-width='1.2'/>`+r.map(([b,n],i)=>{const t=rep(b),w=tw(t,14),y0=12+i*52;return T(22,y0+40,sym[i],{fs:14,a:"middle"})+T(40,y0+40,t,{fs:14,len:w})+brace(40,40+w,y0+20)+T(40+w/2,y0+11,`${n}번`,{fs:11,a:"middle"});}).join("");
    return {prompt:`다음의 수들을 작은 것부터 차례로 나열하여라.${SVG(W,170,`${r.map(([b,n],i)=>`${sym[i]} ${b}를 ${n}번 곱한 수`).join(", ")}`,body,300)}`,answer:ans,
      solution:S(`구하는 것은 세 수를 작은 것부터 차례로 나열한 것입니다.`,`곱한 횟수가 모두 100의 배수이므로 ${r.map(([b,n],i)=>`${sym[i]}은 ${b}${E(b)} ${n/100}번 곱한 ${b**(n/100)}${E(b**(n/100))} 100번 곱한 수`).join(", ")}입니다.`,`곱한 횟수가 같으므로 곱하는 수가 클수록 큰 수입니다.`,`${order.map(i=>`${sym[i]} ${vals[i]}`).join(" < ")}입니다.`,`따라서 작은 것부터 차례로 쓰면 ${ans}입니다.`)};}});
  add({n:31,name:"철사를 자른 뒤 남은 길이",page:107,keyPage:K5,variants:[{a:45,k:19,r:25,b:35},{a:38,k:23,r:19,b:27},{a:52,k:16,r:31,b:45},{a:64,k:14,r:27,b:55}],make:({a,k,r,b})=>{
    const total=a*k+r;
    return {prompt:`어떤 철사를 ${a}cm씩 자르면 ${k}도막이 되고 ${r}cm가 남는다. 이 철사를 ${b}cm씩 자르면 몇 cm가 남겠는가?`,answer:`${total%b}cm`,
      solution:S(`구하는 것은 ${b}cm씩 자르고 남는 철사의 길이입니다.`,`철사의 길이는 ${a}×${k}+${r}=${total}(cm)입니다.`,`${total}÷${b}=${Math.floor(total/b)}…${total%b}입니다.`,`따라서 ${b}cm씩 자르면 ${total%b}cm가 남습니다.`)};}});
  add({n:32,name:"카드를 상자에 나누어 담을 때 필요한 상자 수",page:107,keyPage:K5,variants:[{t:867,b:45},{t:1254,b:36},{t:976,b:52},{t:2003,b:64}],make:({t,b})=>{
    const q=Math.floor(t/b),r=t%b;
    return {prompt:`윤건이는 ${t}장의 포켓몬 카드를 가지고 있다. 작은 상자에 ${b}장씩 담아두려고 할 때 필요한 상자의 개수는 몇 개인가?`,answer:`${q+1}개`,
      solution:S(`구하는 것은 필요한 상자의 개수입니다.`,`${t}÷${b}=${q}…${r}입니다.`,`${q}개의 상자에 ${b}장씩 담으면 ${r}장이 남습니다.`,`남은 ${r}장도 상자에 담아야 하므로 상자가 1개 더 필요합니다.`,`따라서 필요한 상자는 ${q}+1=${q+1}(개)입니다.`)};}});
  add({n:33,name:"남김없이 나누어 주려면 더 필요한 빵의 수",page:107,keyPage:K5,variants:[{t:392,m:26},{t:475,m:38},{t:623,m:45},{t:810,m:63}],make:({t,m})=>{
    const q=Math.floor(t/m),r=t%m;
    return {prompt:`빵 ${t}개를 ${m}명에게 똑같이 나누어 주려고 한다. 빵을 남김없이 모두 나누어 주려면 빵은 적어도 몇 개가 더 있어야 하는가?`,answer:`${m-r}개`,
      solution:S(`구하는 것은 더 있어야 하는 빵의 수입니다.`,`${t}÷${m}=${q}…${r}이므로 ${q}개씩 나누어 주면 ${r}개가 남습니다.`,`한 명에게 1개씩 더 나누어 주려면 ${m}개가 필요합니다.`,`따라서 더 있어야 하는 빵은 ${m}−${r}=${m-r}(개)입니다.`)};}});
  add({n:34,name:"같은 학년끼리 탈 때 필요한 버스 수",page:107,keyPage:K5,variants:[{a:350,d:26,c:45},{a:420,d:38,c:48},{a:275,d:31,c:40},{a:512,d:45,c:55}],make:({a,d,c})=>{
    const b=a+d,ca=Math.ceil(a/c),cb=Math.ceil(b/c);
    return {prompt:`연주네 학교 4학년 학생은 ${a}명이고, 5학년 학생은 4학년보다 ${d}명이 많다. ${c}명이 탈 수 있는 버스를 이용하여 현장 체험 학습을 가려고 하는데, 버스에는 같은 학년끼리만 태우려 한다면 적어도 몇 대의 버스가 필요한가?`,answer:`${ca+cb}대`,
      solution:S(`구하는 것은 필요한 버스의 수입니다.`,`5학년 학생은 ${a}+${d}=${b}(명)입니다.`,`4학년은 ${a}÷${c}=${Math.floor(a/c)}…${a%c}이므로 남은 ${a%c}명도 타야 해서 ${ca}대가 필요합니다.`,`5학년은 ${b}÷${c}=${Math.floor(b/c)}…${b%c}이므로 남은 ${b%c}명도 타야 해서 ${cb}대가 필요합니다.`,`같은 학년끼리만 타므로 필요한 버스는 ${ca}+${cb}=${ca+cb}(대)입니다.`)};}});
  add({n:35,name:"직사각형 도화지에서 만들 수 있는 정사각형 수",page:107,keyPage:K5,variants:[{w:262,h:185,s:18},{w:230,h:157,s:24},{w:315,h:208,s:35},{w:428,h:275,s:32}],make:({w,h,s})=>{
    const x=Math.floor(w/s),y=Math.floor(h/s);
    return {prompt:`가로가 ${w}cm이고 세로가 ${h}cm인 직사각형 모양의 큰 도화지를 오려서 한 변이 ${s}cm인 정사각형 모양의 작은 종이를 될 수 있는 대로 많이 만들려고 한다. 정사각형 모양의 종이는 모두 몇 장까지 만들 수 있겠는가?`,answer:`${x*y}장`,
      solution:S(`구하는 것은 만들 수 있는 정사각형 모양의 종이의 수입니다.`,`가로는 ${w}÷${s}=${x}…${w%s}이므로 ${x}장까지 만들 수 있습니다.`,`세로는 ${h}÷${s}=${y}…${h%s}이므로 ${y}장까지 만들 수 있습니다.`,`따라서 만들 수 있는 종이는 ${x}×${y}=${x*y}(장)입니다.`)};}});
  add({n:36,name:"나누어 준 뒤 남은 장수로 어린이 수 구하기",page:107,keyPage:K5,variants:[{t:850,c:24,r:10},{t:733,c:18,r:13},{t:867,c:26,r:9},{t:917,c:32,r:21}],make:({t,c,r})=>{
    const q=Math.floor(t/c);
    return {prompt:`색종이 ${t}장을 한 줄로 서 있는 어린이들에게 앞에서부터 ${c}장씩 차례로 나누어 주었더니 마지막 어린이는 한 장도 받지 못했고, 그 바로 앞에 선 어린이는 ${r}장을 받았다. 줄을 서 있는 어린이는 모두 몇 명인가?`,answer:`${q+2}명`,
      solution:S(`구하는 것은 줄을 서 있는 어린이의 수입니다.`,`${t}÷${c}=${q}…${t%c}입니다.`,`${c}장씩 받은 어린이가 ${q}명이고 ${t%c}장을 받은 어린이가 1명입니다.`,`마지막 어린이는 한 장도 받지 못했으므로 1명이 더 있습니다.`,`따라서 줄을 서 있는 어린이는 ${q}+1+1=${q+2}(명)입니다.`)};}});
  add({n:37,name:"하루 생산량을 한 시간으로 바꿔 나누어 담기",page:107,keyPage:K5,variants:[{a:950,b:912},{a:1080,b:1296},{a:1170,b:936},{a:884,b:624}],make:({a,b})=>{
    const per=b/24;
    return {prompt:`어느 공장에서 ㉮ 기계는 종이컵을 한 시간 동안에 ${a}개 만들고 ㉯ 기계는 상자를 하루 동안에 ${b}개 만든다. ㉯ 기계가 한 시간 동안에 만든 상자에 ㉮ 기계가 한 시간 동안에 만든 종이컵을 똑같이 나누어 담으려면 한 상자에 몇 개씩 담아야 하는가? 단, 기계는 하루 24시간 동안 작동한다.`,answer:`${a/per}개`,
      solution:S(`구하는 것은 한 상자에 담아야 하는 종이컵의 수입니다.`,`하루는 24시간이므로 ㉯ 기계가 한 시간 동안 만드는 상자는 ${b}÷24=${per}(개)입니다.`,`㉮ 기계가 한 시간 동안 만든 종이컵 ${a}개를 상자 ${per}개에 똑같이 나누어 담습니다.`,`따라서 한 상자에 ${a}÷${per}=${a/per}(개)씩 담아야 합니다.`)};}});
  add({n:38,name:"구슬 한 개의 무게를 추의 개수로 비교하기",page:107,keyPage:K5,variants:[{n1:39,w1:819,n2:27,w2:945},{n1:28,w1:1204,n2:36,w2:1224},{n1:45,w1:1125,n2:32,w2:1056},{n1:24,w1:936,n2:35,w2:1155}],make:({n1,w1,n2,w2})=>{
    const u1=w1/n1,u2=w2/n2,heavy=u2>u1?"빨간":"파란";
    return {prompt:`파란 구슬 ${n1}개의 무게는 추 ${w1}개의 무게와 같고, 빨간 구슬 ${n2}개의 무게는 추 ${w2}개의 무게와 같다. 추의 무게가 모두 같을 때 구슬 한 개의 무게는 어떤 구슬이 추 몇 개 만큼 더 무거운지 구하여라.`,answer:`${heavy} 구슬, ${Math.abs(u2-u1)}개`,
      solution:S(`구하는 것은 구슬 한 개의 무게를 추의 개수로 비교한 값입니다.`,`파란 구슬 한 개의 무게는 추 ${w1}÷${n1}=${u1}(개)의 무게와 같습니다.`,`빨간 구슬 한 개의 무게는 추 ${w2}÷${n2}=${u2}(개)의 무게와 같습니다.`,`따라서 ${heavy} 구슬이 추 ${Math.abs(u2-u1)}개 만큼 더 무겁습니다.`)};}});
  add({n:39,name:"기차가 터널을 완전히 통과하는 시간",page:108,keyPage:K6,variants:[{c:120,s:29,L:634},{c:150,s:24,L:570},{c:200,s:35,L:640},{c:180,s:22,L:524}],make:({c,s,L})=>{
    const d=c+L;
    return {prompt:`길이가 ${c}m인 기차가 1초에 ${s}m를 달린다고 한다. 이 기차가 ${L}m의 터널을 완전히 통과하는 데는 몇 초가 걸리겠는가?`,answer:`${d/s}초`,
      solution:S(`구하는 것은 기차가 터널을 완전히 통과하는 데 걸리는 시간입니다.`,`기차가 터널을 완전히 통과하려면 기차의 길이와 터널의 길이를 더한 거리를 달려야 합니다.`,`달려야 하는 거리는 ${c}+${L}=${d}(m)입니다.`,`따라서 걸리는 시간은 ${d}÷${s}=${d/s}(초)입니다.`)};}});
  add({n:40,name:"1g당 가격이 더 싼 초콜릿 23개의 금액",page:108,keyPage:K6,variants:[{a:[45,720],b:[60,900],k:23},{a:[40,680],b:[25,450],k:26},{a:[35,560],b:[50,750],k:18},{a:[55,770],b:[40,600],k:21}],make:({a,b,k})=>{
    const ua=a[1]/a[0],ub=b[1]/b[0],cheap=ua<ub?a:b,name=ua<ub?"가":"나";
    const tb=table([["초콜릿","가","나"],["무게",`${a[0]}g`,`${b[0]}g`],["가격",`${a[1]}원`,`${b[1]}원`]]);
    return {prompt:`<div style='display:flex;align-items:center;gap:14px;flex-wrap:wrap'><span style='flex:1 1 220px'>오른쪽은 두 초콜릿 가와 나의 한 개당 무게와 가격을 나타낸 표이다. 두 초콜릿 중 1g당 가격이 더 싼 초콜릿을 ${k}개 사고 내야 하는 금액은 얼마인가?</span>${tb}</div>`,answer:`${cheap[1]*k}원`,
      solution:S(`구하는 것은 1g당 가격이 더 싼 초콜릿 ${k}개의 금액입니다.`,`가의 1g당 가격은 ${a[1]}÷${a[0]}=${ua}(원)입니다.`,`나의 1g당 가격은 ${b[1]}÷${b[0]}=${ub}(원)입니다.`,`${ua}원과 ${ub}원을 비교하면 ${name} 초콜릿이 1g당 가격이 더 쌉니다.`,`따라서 ${name} 초콜릿 ${k}개의 금액은 ${cheap[1]}×${k}=${cheap[1]*k}(원)입니다.`)};}});
  add({n:41,name:"입장료 합에서 선생님의 수 구하기",page:108,keyPage:K6,variants:[{s:90,a:900,c:500,pay:60000,chg:600},{s:84,a:1200,c:700,pay:75000,chg:1800},{s:75,a:1000,c:600,pay:55000,chg:1000},{s:120,a:800,c:450,pay:70000,chg:4800}],make:({s,a,c,pay,chg})=>{
    const kids=s*c,fee=pay-chg,tf=fee-kids;
    return {prompt:`지안이네 학교 4학년 학생 ${s}명은 선생님들 몇 명과 함께 박물관에 갔다. 입장료가 어른은 ${a}원, 어린이는 ${c}원일 때, 선생님들과 학생들의 입장료로 ${pay}원을 내고 ${chg}원을 거스름돈으로 받았다. 선생님은 몇 명인가?`,answer:`${tf/a}명`,
      solution:S(`구하는 것은 선생님의 수입니다.`,`학생 ${s}명의 입장료는 ${c}×${s}=${kids}(원)입니다.`,`낸 돈에서 거스름돈을 뺀 입장료의 합은 ${pay}−${chg}=${fee}(원)입니다.`,`선생님들의 입장료는 ${fee}−${kids}=${tf}(원)입니다.`,`따라서 선생님은 ${tf}÷${a}=${tf/a}(명)입니다.`)};}});
  add({n:42,name:"두 번 짝을 지은 뒤 짝을 짓지 못한 학생 수",page:108,keyPage:K6,variants:[{b:268,g:284,k:25,l:32},{b:315,g:372,k:30,l:36},{b:246,g:198,k:20,l:28},{b:352,g:415,k:40,l:35}],make:({b,g,k,l})=>{
    const rb=b%k,rg=g%k,paired=b-rb+g-rg,r2=paired%l,left=rb+rg+r2;
    return {prompt:`남학생 ${b}명과 여학생 ${g}명이 1회에는 남학생은 남학생끼리 여학생은 여학생끼리 ${k}명씩 짝을 지었다. 2회에는 1회에서 짝을 지은 남학생과 여학생이 함께 ${l}명씩 짝을 지었다면 1회와 2회에서 짝을 짓지 못한 학생은 모두 몇 명인가?`,answer:`${left}명`,
      solution:S(`구하는 것은 1회와 2회에서 짝을 짓지 못한 학생의 수입니다.`,`1회에서 남학생은 ${b}÷${k}=${Math.floor(b/k)}…${rb}이므로 ${rb}명이 짝을 짓지 못했습니다.`,`1회에서 여학생은 ${g}÷${k}=${Math.floor(g/k)}…${rg}이므로 ${rg}명이 짝을 짓지 못했습니다.`,`1회에서 짝을 지은 학생은 ${b}−${rb}+${g}−${rg}=${paired}(명)입니다.`,`2회에서 ${paired}÷${l}=${Math.floor(paired/l)}…${r2}이므로 ${r2}명이 짝을 짓지 못했습니다.`,`따라서 짝을 짓지 못한 학생은 ${rb}+${rg}+${r2}=${left}(명)입니다.`)};}});
  /* 43번: 겹친 색 테이프 */
  add({n:43,name:"색 테이프를 겹쳐 이어 붙인 길이",page:108,keyPage:K6,variants:[{L:110,k:21,tot:1510},{L:95,k:16,tot:1295},{L:120,k:25,tot:2160},{L:130,k:13,tot:1426}],make:({L,k,tot})=>{
    const sum=L*k,over=(sum-tot)/(k-1);
    const bar=`<rect x='10' y='38' width='145' height='30' fill='#eeeeee' stroke='#222' stroke-width='1.2'/><rect x='105' y='38' width='50' height='30' fill='#c4c4c4' stroke='#222' stroke-width='1.2'/><rect x='155' y='38' width='91' height='30' fill='#eeeeee' stroke='#222' stroke-width='1.2'/><path d='M246 38L252 45L246 52L252 59L246 68' fill='#eeeeee' stroke='#222' stroke-width='1.2'/><path d='M246 38L246 68' stroke='#eeeeee' stroke-width='1.6'/><line x1='105' y1='38' x2='105' y2='68' stroke='#222' stroke-width='1'/><line x1='155' y1='38' x2='155' y2='68' stroke='#222' stroke-width='1'/>`;
    const arc=(a,b,c)=>`<g fill='none' stroke='#222' stroke-width='1' stroke-dasharray='3 2'><path d='M${a} 38Q${a+6} 20 ${c-24} 20'/><path d='M${c+24} 20Q${b-6} 20 ${b} 38'/></g>${T(c,24,`${L}cm`,{fs:12,a:"middle"})}`;
    const fig=SVG(300,80,`길이가 ${L}cm인 색 테이프를 조금씩 겹쳐 이어 붙인 그림. 첫째와 둘째 테이프의 길이가 각각 ${L}cm로 표시되어 있다.`,bar+arc(10,155,82)+arc(105,246,175)+T(262,62,"······",{fs:14}),300);
    return {prompt:`그림과 같이 길이가 ${L}cm인 색 테이프 ${k}장을 일정한 길이씩 겹쳐서 이어 붙였다. 이어 붙인 색 테이프 전체의 길이가 ${tot}cm일 때 색 테이프를 몇 cm씩 겹쳐서 이어 붙였는지 구하여라.${fig}`,answer:`${over}cm`,
      solution:S(`구하는 것은 색 테이프를 겹쳐서 붙인 길이입니다.`,`색 테이프 ${k}장의 길이를 모두 더하면 ${L}×${k}=${sum}(cm)입니다.`,`색 테이프를 겹쳐서 이어 붙인 곳은 ${k}−1=${k-1}(군데)입니다.`,`겹쳐서 줄어든 길이는 ${sum}−${tot}=${sum-tot}(cm)입니다.`,`따라서 한 군데에서 겹친 길이는 ${sum-tot}÷${k-1}=${over}(cm)입니다.`)};}});
  add({n:44,name:"리본을 도막으로 자르는 데 걸리는 시간",page:108,keyPage:K6,variants:[{L:98,c:14,t1:6,t2:25},{L:96,c:12,t1:5,t2:20},{L:132,c:12,t1:4,t2:35},{L:84,c:12,t1:7,t2:18}],make:({L,c,t1,t2})=>{
    const pieces=L/c,cuts=pieces-1,tot=cuts*t1+(cuts-1)*t2;
    return {prompt:`길이가 ${L}cm인 리본을 한 도막이 ${c}cm씩 되게 자르려고 한다. 한 번 자르는데 ${t1}초가 걸리고, 다음 도막을 자르기 위해 준비하는데 ${t2}초가 걸린다고 한다. 이와 같은 방법으로 리본을 자르기 시작해서 완전히 자르는 데는 몇 분 몇 초가 걸리는가?`,answer:mins(tot),
      solution:S(`구하는 것은 리본을 완전히 자르는 데 걸리는 시간입니다.`,`${L}÷${c}=${pieces}이므로 리본은 ${pieces}도막이 됩니다.`,`${pieces}도막으로 자르려면 ${pieces}−1=${cuts}(번) 잘라야 합니다.`,`자르는 데 걸리는 시간은 ${t1}×${cuts}=${t1*cuts}(초)입니다.`,`준비하는 횟수는 자르는 횟수보다 1번 적은 ${cuts-1}번이므로 ${t2}×${cuts-1}=${t2*(cuts-1)}(초)입니다.`,`따라서 걸리는 시간은 ${t1*cuts}+${t2*(cuts-1)}=${tot}(초)이므로 ${mins(tot)}입니다.`)};}});
  add({n:45,name:"우윳값이 오른 날짜 구하기",page:108,keyPage:K6,variants:[{mo:3,days:31,p:550,q:630,d:18},{mo:5,days:31,p:480,q:560,d:12},{mo:4,days:30,p:620,q:700,d:21},{mo:10,days:31,p:710,q:790,d:8}],make:({mo,days,p,q,d})=>{
    const tot=p*d+q*(days-d),all=q*days,gap=all-tot;
    return {prompt:`혜경이는 ${mo}월 한 달 동안 매일 우유를 배달시켜 먹었다. 우윳값이 처음에는 한 팩에 ${p}원씩이었는데 도중에 올라 ${q}원씩이 되었다. ${mo}월 한 달 동안 배달시켜 먹은 우윳값이 ${tot}원이라면 우윳값은 며칠부터 올랐는가?`,answer:`${mo}월 ${d+1}일`,
      solution:S(`구하는 것은 우윳값이 오른 날짜입니다.`,`${mo}월은 ${days}일까지 있으므로 ${days}일 내내 ${q}원씩이라면 ${q}×${days}=${all}(원)입니다.`,`실제 우윳값 ${tot}원과의 차이는 ${all}−${tot}=${gap}(원)입니다.`,`오르기 전에는 하루에 ${q}−${p}=${q-p}(원)씩 적으므로 오르기 전의 날수는 ${gap}÷${q-p}=${d}(일)입니다.`,`${mo}월 ${d}일까지 ${p}원씩이었으므로 우윳값은 ${mo}월 ${d+1}일부터 올랐습니다.`)};}});
  add({n:46,name:"썩어서 버린 옥수수의 수 구하기",page:108,keyPage:K6,variants:[{c:650,k:120,s:900,pr:7500},{c:480,k:150,s:750,pr:12000},{c:580,k:140,s:800,pr:13200},{c:720,k:110,s:1000,pr:15800}],make:({c,k,s,pr})=>{
    const cost=c*k,rev=cost+pr,sold=rev/s;
    return {prompt:`어느 채소 가게에서 한 자루에 ${c}원 하는 옥수수를 ${k}자루 사 왔다. 그중 몇 자루는 썩어서 버리고 나머지를 한 자루에 ${s}원씩 받고 모두 팔아 ${pr}원의 이익을 얻었다. 썩어서 버린 옥수수는 몇 자루인가?`,answer:`${k-sold}자루`,
      solution:S(`구하는 것은 썩어서 버린 옥수수의 수입니다.`,`옥수수 ${k}자루를 산 값은 ${c}×${k}=${cost}(원)입니다.`,`이익이 ${pr}원이므로 판 값은 ${cost}+${pr}=${rev}(원)입니다.`,`판 옥수수는 ${rev}÷${s}=${sold}(자루)입니다.`,`따라서 썩어서 버린 옥수수는 ${k}−${sold}=${k-sold}(자루)입니다.`)};}});
  add({n:47,name:"모자라는 돈과 남는 돈으로 가진 돈 구하기",page:109,keyPage:K7,variants:[{n1:10,m:300,n2:8,r:160},{n1:12,m:450,n2:9,r:120},{n1:9,m:280,n2:6,r:140},{n1:15,m:360,n2:11,r:120}],make:({n1,m,n2,r})=>{
    const price=(m+r)/(n1-n2);
    return {prompt:`진주가 문구점에서 지우개를 사려고 한다. 지우개를 ${n1}개 사면 ${m}원이 모자라고 ${n2}개를 사면 ${r}원이 남는다고 한다. 진주가 가지고 있는 돈은 모두 얼마인가?`,answer:`${price*n1-m}원`,
      solution:S(`구하는 것은 진주가 가지고 있는 돈입니다.`,`${n1}개를 사면 ${m}원이 모자라고 ${n2}개를 사면 ${r}원이 남으므로, ${n1-n2}개의 값은 ${m}+${r}=${m+r}(원)입니다.`,`지우개 한 개의 값은 ${m+r}÷${n1-n2}=${price}(원)입니다.`,`${n1}개의 값은 ${price}×${n1}=${price*n1}(원)입니다.`,`${m}원이 모자라므로 가지고 있는 돈은 ${price*n1}−${m}=${price*n1-m}(원)입니다.`)};}});
  add({n:48,name:"환율을 이용해 바꿀 수 있는 최대 유로",page:109,keyPage:K7,variants:[{us:1109,jp:895,eu:1238,yen:24400},{us:1180,jp:920,eu:1310,yen:18600},{us:1215,jp:885,eu:1295,yen:31200},{us:1090,jp:905,eu:1180,yen:15700}],make:({us,jp,eu,yen})=>{
    const units=yen/100,won=units*jp,euro=Math.floor(won/eu);
    const tb=table([["다른 나라의 돈","우리나라의 돈"],["미국 1달러",`${us}원`],["일본 100엔",`${jp}원`],["유럽연합 1유로",`${eu}원`]]);
    return {prompt:`어느 날의 환율이 다음과 같다. 인성이는 이날 일본 여행에서 사용하려고 가지고 있던 우리나라 돈 모두를 ${yen}엔으로 바꾸었다. 인성이가 가지고 있던 돈을 유로화로 바꾼다면 최대 몇 유로로 바꿀 수 있겠는가? (단, 환전 수수료는 고려하지 않고 자연수 단위로만 교환 가능하다.)${tb}`,answer:`${euro}유로`,
      solution:S(`구하는 것은 최대 바꿀 수 있는 유로의 수입니다.`,`${yen}엔은 100엔이 ${yen}÷100=${units}(번)이므로 우리나라 돈으로 ${jp}×${units}=${won}(원)입니다.`,`${won}÷${eu}=${euro}…${won%eu}입니다.`,`자연수 단위로만 바꿀 수 있으므로 남는 ${won%eu}원은 바꿀 수 없습니다.`,`따라서 최대 ${euro}유로로 바꿀 수 있습니다.`)};}});
  add({n:49,name:"저금액이 처음으로 많아지는 날",page:109,keyPage:K7,variants:[{a:32600,r:600,b:41600,s:400},{a:28400,r:700,b:37100,s:450},{a:45200,r:500,b:52300,s:350},{a:19800,r:900,b:30400,s:600}],make:({a,r,b,s})=>{
    const gap=b-a,step=r-s,q=Math.floor(gap/step),rem=gap-q*step;
    return {prompt:`어느 날부터 윤아는 ${a}원이 들어 있는 저금통에 하루에 ${r}원씩 저금하고, 도현이는 ${b}원이 들어 있는 저금통에 하루에 ${s}원씩 저금을 시작하였다. 윤아의 저금액이 도현이의 저금액보다 처음으로 많아지는 날은 저금을 시작한 날로부터 며칠째 되는 날인가?`,answer:`${q+1}일`,
      solution:S(`구하는 것은 윤아의 저금액이 처음으로 많아지는 날입니다.`,`처음에는 도현이의 저금액이 ${b}−${a}=${gap}(원) 더 많습니다.`,`하루에 윤아는 ${r}원, 도현이는 ${s}원씩 저금하므로 하루에 ${r}−${s}=${step}(원)씩 차이가 줄어듭니다.`,`${gap}÷${step}=${q}…${rem}입니다.`,rem?`${q}일째에는 도현이의 저금액이 아직 ${rem}원 더 많습니다.`:`${q}일째에는 두 사람의 저금액이 같습니다.`,`${q+1}일째에는 윤아의 저금액이 도현이의 저금액보다 ${(q+1)*step-gap}원 더 많아집니다.`,`따라서 처음으로 많아지는 날은 ${q+1}일째입니다.`)};}});
  /* 11번·16번은 답지가 「문제 교체」로 본책과 다른 문제라 등록하지 않는다. */
  data.sort((x,y)=>x.n-y.n);
  const custom=new Map(),types=[];
  for(const item of data){const id=`4-1s-u3-practice-${item.n}-original`;if(unit.subunits.flatMap(g=>g.types).some(t=>t.id===id))continue;const pools=item.variants.map(v=>item.make(v));const type={id,number:item.n,typeNumber:item.n,book:"silryeok",sourceTier:"silryeok",name:item.name,label:item.name,sourceItemId:id,sourceItemLabel:`확인학습 ${item.n}번`,sourceSection:"practice",sourcePdfPage:item.page,sourcePrintedPage:item.page,sourceVerified:true,publisherKeyVerified:true,sourceMeta:{answerPdfPage:item.keyPage,questionNumber:item.n,matchBasis:`본책 ${item.page}쪽과 답지 PDF ${item.keyPage}쪽 직접 대조`},generatorKey:"silryeok41MulPracticeA",generationMode:"fixed-verified-pool",implementationStatus:"fixed-verified-pool",reviewLocked:false,reviewReason:`실력 본책 ${item.page}쪽 원문과 답지 PDF ${item.keyPage}쪽을 대조하고 풀이를 독립 확인했습니다.`,difficultyBand:0,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,answerVisualStatus:"not-required",independentAnswerVerified:true};types.push(type);custom.set(id,{type,pools});}
  if(types.length){const group=unit.subunits.find(x=>x.name==="확인학습");if(group)group.types.push(...types);else unit.subunits.push({id:`${unit.id}-practice`,number:unit.subunits.length+1,name:"확인학습",types});}
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=type=>{const row=custom.get(type?.id);if(!row)return oldKey(type);return type.sourceItemId===row.type.sourceItemId&&type.generatorKey===row.type.generatorKey&&type.sourceVerified===true&&!type.reviewLocked?row.type.generatorKey:"";};
  engine.generate=(type,levelRank,difficultyOffset,seed,variant=0)=>{const row=custom.get(type?.id);if(!row)return oldGenerate(type,levelRank,difficultyOffset,seed,variant);if(!engine.generatorKey(type))return null;const index=((Number(variant)||0)%row.pools.length+row.pools.length)%row.pools.length;return {...row.pools[index],typeId:row.type.id,sourceItemId:row.type.sourceItemId,sourceExact:index===0,publisherAnswerVerified:row.type.publisherKeyVerified&&index===0,officialAnswerVerified:row.type.publisherKeyVerified&&index===0,independentAnswerVerified:true,generationMode:"fixed-verified-pool",verifiedPoolIndex:index,verifiedVariantCount:row.pools.length,verifiedVariantTarget:row.pools.length};};
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 실력 3단원 곱셈과 나눗셈 확인학습 50~98번(90번 보류): 본책 109~115쪽·답지 PDF 50~58쪽 대조와 독립 계산이 끝난 문항만 등록한다.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1"),engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===3);
  if(!unit||!engine)return;
  const PUZ={"87":[{"p1":{"A":394,"B":27,"a":"39?","b":"?7","rows":["2758","?88"],"tot":"1?6?8"},"p2":{"A":614,"B":26,"a":"?14","b":"2?","rows":["3684","12?8"],"tot":"1?9?4"}},{"p1":{"A":484,"B":26,"a":"48?","b":"?6","rows":["2904","?68"],"tot":"1?5?4"},"p2":{"A":516,"B":32,"a":"?16","b":"3?","rows":["1032","15?8"],"tot":"1?5?2"}},{"p1":{"A":316,"B":34,"a":"31?","b":"?4","rows":["1264","?48"],"tot":"1?7?4"},"p2":{"A":384,"B":67,"a":"?84","b":"6?","rows":["2688","23?4"],"tot":"2?7?8"}},{"p1":{"A":373,"B":27,"a":"37?","b":"?7","rows":["2611","?46"],"tot":"1?0?1"},"p2":{"A":314,"B":54,"a":"?14","b":"5?","rows":["1256","15?0"],"tot":"1?9?6"}}],"88":[{"A":413,"B":36,"a":"a13","b":"3b","rows":["2c78","1d39"],"tot":"14868"},{"A":535,"B":75,"a":"a35","b":"7b","rows":["2c75","3d45"],"tot":"40125"},{"A":719,"B":26,"a":"a19","b":"2b","rows":["4c14","1d38"],"tot":"18694"},{"A":868,"B":83,"a":"a68","b":"8b","rows":["2c04","6d44"],"tot":"72044"}],"91":[{"A":3785,"B":48,"a":"3?85","b":"??","rows":["3?280","?5?4?"],"tot":"18??80"},{"A":3689,"B":59,"a":"3?89","b":"??","rows":["3?201","?8?4?"],"tot":"21??51"},{"A":7829,"B":29,"a":"7?29","b":"??","rows":["7?461","?5?5?"],"tot":"22??41"},{"A":8737,"B":48,"a":"8?37","b":"??","rows":["6?896","?4?4?"],"tot":"41??76"}],"96":[{"A":5283,"B":49,"a":"????","b":"?9","rows":["?7547","?????"],"tot":"258867"},{"A":4231,"B":65,"a":"????","b":"?5","rows":["?1155","?????"],"tot":"275015"},{"A":7757,"B":58,"a":"????","b":"?8","rows":["?2056","?????"],"tot":"449906"},{"A":8857,"B":32,"a":"????","b":"?2","rows":["?7714","?????"],"tot":"283424"}],"92":[{"a":8,"b":3,"A":"a?ba","B":"ab","rows":["?????","????4"],"tot":"?????4","x":"4"},{"a":4,"b":9,"A":"a?ba","B":"ab","rows":["?????","????6"],"tot":"?????6","x":"6"},{"a":7,"b":8,"A":"a?ba","B":"ab","rows":["?????","????9"],"tot":"?????6","x":"9"},{"a":9,"b":5,"A":"a?ba","B":"ab","rows":["?????","????1"],"tot":"?????5","x":"1"}],"93":[{"N":43,"a":"ab","b":"ab","rows":["??9","??2"],"tot":"1??9"},{"N":37,"a":"ab","b":"ab","rows":["??9","??1"],"tot":"1??9"},{"N":36,"a":"ab","b":"ab","rows":["??6","??8"],"tot":"1??6"},{"N":39,"a":"ab","b":"ab","rows":["??1","??7"],"tot":"1??1"}],"94":[{"N":47,"A":407,"a":"a0b","b":"ab","rows":["???9","???8"],"tot":"1???9"},{"N":43,"A":403,"a":"a0b","b":"ab","rows":["???9","???2"],"tot":"1???9"},{"N":46,"A":406,"a":"a0b","b":"ab","rows":["???6","???4"],"tot":"1???6"},{"N":48,"A":408,"a":"a0b","b":"ab","rows":["???4","???2"],"tot":"1???4"}],"95":[{"N":48,"A":48,"B":84,"a":"ab","b":"ba","rows":["1?2","??4"],"tot":"???2"},{"N":36,"A":36,"B":63,"a":"ab","b":"ba","rows":["1?8","??6"],"tot":"???8"},{"N":46,"A":46,"B":64,"a":"ab","b":"ba","rows":["1?4","??6"],"tot":"???4"},{"N":49,"A":49,"B":94,"a":"ab","b":"ba","rows":["1?6","??1"],"tot":"???6"}],"97":[{"d":27,"n":715,"q":"26","rem":"13","rows":["54","175","162"],"pd":"27","pn":"?15","pq":"??","pr":["?4","1?5","??2"],"pm":"13"},{"d":38,"n":517,"q":"13","rem":"23","rows":["38","137","114"],"pd":"38","pn":"?17","pq":"??","pr":["?8","1?7","??4"],"pm":"23"},{"d":29,"n":564,"q":"19","rem":"13","rows":["29","274","261"],"pd":"29","pn":"?64","pq":"??","pr":["?9","2?4","??1"],"pm":"13"},{"d":45,"n":627,"q":"13","rem":"42","rows":["45","177","135"],"pd":"45","pn":"?27","pq":"??","pr":["?5","1?7","??5"],"pm":"42"}],"98":[{"d":41,"n":802,"q":"19","rem":"23","rows":["41","392","369"],"pd":"4?","pn":"?0?","pq":"?9","pr":["4?","?92","3??"],"pm":"23"},{"d":46,"n":759,"q":"16","rem":"23","rows":["46","299","276"],"pd":"4?","pn":"?5?","pq":"?6","pr":["4?","?99","2??"],"pm":"23"},{"d":36,"n":956,"q":"26","rem":"20","rows":["72","236","216"],"pd":"3?","pn":"?5?","pq":"?6","pr":["7?","?36","2??"],"pm":"20"},{"d":34,"n":594,"q":"17","rem":"16","rows":["34","254","238"],"pd":"3?","pn":"?9?","pq":"?7","pr":["3?","?54","2??"],"pm":"16"}],"83":[{"d":35,"n":755,"q":"21","rem":"20","pd":"35","pn":"7?5","pq":"?1","pr":[],"pm":"20"},{"d":47,"n":676,"q":"14","rem":"18","pd":"47","pn":"6?6","pq":"?4","pr":[],"pm":"18"},{"d":38,"n":945,"q":"24","rem":"33","pd":"38","pn":"9?5","pq":"?4","pr":[],"pm":"33"},{"d":27,"n":455,"q":"16","rem":"23","pd":"27","pn":"4?5","pq":"?6","pr":[],"pm":"23"}]};
  // ── 조사·문장 도우미 ──
  const hasB=n=>[0,1,3,6,7,8].includes(Math.abs(n)%10);
  const eul=n=>n+(hasB(n)?"을":"를"),gwa=n=>n+(hasB(n)?"과":"와"),iga=n=>n+(hasB(n)?"이":"가"),eun=n=>n+(hasB(n)?"은":"는");
  const ro=n=>n+([0,3,6].includes(n%10)?"으로":"로"),ieo=n=>n+(hasB(n)?"이었":"였");
  const S=(...a)=>a.join(" "),lst=a=>a.join(", ");
  const bx=h=>`<div style='border:1px solid #222;display:table;margin:8px auto;padding:6px 18px;text-align:center'>${h}</div>`;
  const chip=n=>`<span style='display:inline-block;border:1px solid #222;padding:0 5px;margin:0 2px;line-height:1.3'>${n}</span>`;
  const digs=n=>String(n).split("").map(Number),dsum=n=>digs(n).reduce((a,b)=>a+b,0);
  const range=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i);
  // ── 세로셈 그리기(칸 계산식, 글자·선이 겹치지 않게 격자 위에 놓는다) ──
  const CW=26,RH=34,PX=10,PY=8,INK="#222",LG1={a:"㉠",b:"㉡",c:"㉢",d:"㉣"},LG2={a:"㉮",b:"㉯"};
  const cellsOf=(pat,full,lg)=>[...pat].map((ch,i)=>/[0-9]/.test(ch)?{k:"d",t:ch}:ch==="?"?{k:"b",f:full[i]}:{k:"l",t:lg[ch],f:full[i]});
  const itemSvg=(it,X,Y,ans)=>{
    const cx=X(it.c),cy=Y(it.r),txt=(s,bold)=>`<text x='${cx}' y='${cy+7}' text-anchor='middle' font-size='20' fill='${INK}'${bold?" font-weight='700'":""}>${s}</text>`;
    if(it.k==="d"||it.k==="o")return txt(it.t,false);
    if(it.k==="b")return `<rect x='${cx-11}' y='${cy-13}' width='22' height='26' fill='none' stroke='${INK}' stroke-width='1.3'/>`+(ans?txt(it.f,true):"");
    return ans?txt(it.f,true):txt(it.t,false);
  };
  const sheet=({cols,rows,items,lines,gapAt,gap=0,label,paths=[]},ans)=>{
    const W=PX*2+cols*CW+gap,H=PY*2+rows*RH,X=c=>PX+(c+.5)*CW+(gapAt!==undefined&&c>=gapAt?gap:0),Y=r=>PY+(r+.5)*RH;
    let o="";for(const it of items)o+=itemSvg(it,X,Y,ans);
    for(const l of lines)o+=`<line x1='${l.x1??X(l.c1)-CW/2+2}' y1='${PY+(l.r+1)*RH}' x2='${l.x2??X(l.c2)+CW/2-2}' y2='${PY+(l.r+1)*RH}' stroke='${INK}' stroke-width='1.4'/>`;
    for(const p of paths)o+=p(X,Y);
    return `<svg viewBox='0 0 ${W} ${H}' role='img' aria-label='${label}' style='display:block;width:min(100%,${W}px);height:auto;margin:8px auto;font-family:inherit'>${o}</svg>`;
  };
  // 곱셈 세로셈: p={a,b,rows,tot}(패턴 문자열), A·B 실제 수
  const mulLayout=(p,A,B,lg,off=0,r0=0)=>{
    const F={a:String(A),b:String(B),rows:digs(B).reverse().map(d=>String(A*d)),tot:String(A*B)};
    const lines=[[p.a,F.a,0],[p.b,F.b,0],...p.rows.map((r,i)=>[r,F.rows[i],i]),[p.tot,F.tot,0]];
    const m=Math.max(...lines.map(([s,,sh])=>s.length+sh)),cols=m+1,R=cols-1,items=[];
    lines.forEach(([pat,full,sh],ri)=>{const cs=cellsOf(pat,full,lg);cs.forEach((c,i)=>items.push({...c,c:off+R-sh-(pat.length-1-i),r:r0+ri}));});
    items.push({k:"o",t:"×",c:off,r:r0+1});
    const last=1+p.rows.length,rules=[{r:r0+1,c1:off,c2:off+R}];
    if(p.rows.length>1)rules.push({r:r0+last,c1:off,c2:off+R});
    return {cols,items,lines:rules};
  };
  const mulSvg=(p,A,B,lg,label,ans)=>{const L=mulLayout(p,A,B,lg);return sheet({...L,rows:p.rows.length+3,label},ans);};
  // 나눗셈 세로셈
  const divSvg=(p,lg,label,ans)=>{
    const ld=p.pd.length,ln=p.pn.length,d=p.d,nn=String(p.n),first=Number(nn.slice(0,ld))>=d?ld:ld+1,e0=ld+first-1,items=[],lines=[],last=ld+ln-1,gap=14;
    const put=(pat,full,endCol,r)=>{const cs=cellsOf(pat,full,lg);cs.forEach((c,i)=>items.push({...c,c:endCol-(pat.length-1-i),r}));};
    put(p.pd,String(d),ld-1,1);put(p.pn,nn,last,1);put(p.pq,p.q,last,0);
    const spans=[];
    p.pr.forEach((pat,i)=>{const end=i%2===0?e0+i/2:e0+(i+1)/2,r=2+i;put(pat,p.rows[i],end,r);spans.push({r,s:end-pat.length+1,e:end});});
    spans.forEach((sp,i)=>{if(i%2===0){const nx=spans[i+1];const s=nx?Math.min(sp.s,nx.s):sp.s,e=nx?Math.max(sp.e,nx.e):sp.e;lines.push({r:sp.r,c1:s,c2:e});}});
    const remR=2+p.pr.length;
    if(p.pr.length){put(p.pm,p.rem,last,remR);}
    const rows=p.pr.length?3+p.pr.length:2;
    return sheet({cols:ld+ln,rows,items,lines,gapAt:ld,gap,label,paths:[(X,Y)=>{const xb=X(ld)-CW/2-9,yt=PY+RH,yb=PY+2*RH;return `<path d='M${xb} ${yt}Q${xb+11} ${(yt+yb)/2} ${xb} ${yb}' fill='none' stroke='${INK}' stroke-width='1.4'/><line x1='${xb}' y1='${yt}' x2='${X(last)+CW/2}' y2='${yt}' stroke='${INK}' stroke-width='1.4'/>`;}]},ans);
  };
  // 두 소문항 나란히(87)
  const twoSvg=(p1,p2,label,ans)=>{
    const L1=mulLayout(p1.p,p1.A,p1.B,LG1,0,1),L2=mulLayout(p2.p,p2.A,p2.B,LG1,L1.cols+1,1),items=[...L1.items,...L2.items,{k:"o",t:"(1)",c:0,r:0},{k:"o",t:"(2)",c:L1.cols+1,r:0}];
    const rows=Math.max(p1.p.rows.length,p2.p.rows.length)+4;
    return sheet({cols:L1.cols+L2.cols+1,rows,items,lines:[...L1.lines,...L2.lines],label},ans);
  };
  const fits=(pat,s)=>pat.length===s.length&&[...pat].every((c,i)=>!/[0-9]/.test(c)||c===s[i]);
  const lastFits=(pat,s)=>{const c=pat[pat.length-1];return !/[0-9]/.test(c)||c===s[s.length-1];};
  const pairInfo=(form,p)=>{const st1=[],st2=[];for(let a=1;a<=9;a++)for(let b=1;b<=9;b++){if(a===b)continue;const {A,B}=form(a,b),rows=digs(B).reverse().map(d=>String(A*d)),tot=String(A*B);if(!p.rows.every((r,i)=>lastFits(r,rows[i]))||!lastFits(p.tot,tot))continue;st1.push([a,b]);if(p.rows.every((r,i)=>fits(r,rows[i]))&&fits(p.tot,tot))st2.push([a,b]);}return {st1,st2};};
  const divSteps=(d,n)=>{const s=String(n),ld=String(d).length;let i=ld,cur=Number(s.slice(0,i));if(cur<d){i++;cur=Number(s.slice(0,i));}let q="";const rows=[];for(;;){const qd=Math.floor(cur/d);q+=qd;rows.push(String(qd*d));const rem=cur-qd*d;if(i===s.length)return {q,rows,rem:String(rem)};cur=rem*10+Number(s[i]);rows.push(String(cur));i++;}};
  const divAll=p=>{const out=[],ld=p.pd.length,ln=p.pn.length;for(let d=10**(ld-1);d<10**ld;d++){if(!fits(p.pd,String(d)))continue;for(let n=10**(ln-1);n<10**ln;n++){if(!fits(p.pn,String(n)))continue;const s=divSteps(d,n);if(!fits(p.pq,s.q)||s.rows.length!==p.pr.length||!p.pr.every((r,i)=>fits(r,s.rows[i]))||!fits(p.pm,s.rem))continue;out.push([d,n]);}}return out;};
  // ── 그림(수 카드·공) ──
  const cardsSvg=nums=>{const w=nums.length*40+10;return `<svg viewBox='0 0 ${w} 50' role='img' aria-label='수 카드 ${nums.join(", ")}' style='display:block;width:min(100%,${w}px);height:auto;margin:8px auto;font-family:inherit'>${nums.map((n,i)=>`<rect x='${10+i*40}' y='8' width='30' height='34' fill='none' stroke='${INK}' stroke-width='1.3'/><text x='${25+i*40}' y='32' text-anchor='middle' font-size='20' fill='${INK}'>${n}</text>`).join("")}</svg>`;};
  const ballsSvg=nums=>{const pos=[[70,95],[110,62],[165,60],[120,108],[168,106]];return `<svg viewBox='0 0 230 150' role='img' aria-label='상자 안의 공 5개에 쓰인 수 ${nums.join(", ")}' style='display:block;width:min(100%,230px);height:auto;margin:8px auto;font-family:inherit'><polygon points='30,34 205,26 215,128 22,138' fill='#f2f2f2' stroke='${INK}' stroke-width='1.5'/>${pos.map(([x,y],i)=>`<circle cx='${x}' cy='${y}' r='22' fill='#d0d0d0' stroke='${INK}' stroke-width='1.3'/><text x='${x}' y='${y+7}' text-anchor='middle' font-size='20' font-weight='700' fill='${INK}'>${nums[i]}</text>`).join("")}</svg>`;};
  const data=[
    {n:50,name:"두 문구점의 연필 값 비교하기",page:109,keyPage:50,
      variants:[{p:370,k:12,m:6,d:70,N:78},{p:450,k:9,m:5,d:60,N:60},{p:300,k:15,m:4,d:90,N:64},{p:410,k:11,m:8,d:100,N:72}],
      make:({p,k,m,d,N})=>{
        let q=0;while(q+Math.floor(q/k)<N)q++;
        const a=q*p,h=Math.floor(N/m),b=N*p-h*d,diff=Math.abs(a-b),shop=a<b?"㉮":"㉯",g=N/(k+1);
        return {prompt:`한 자루에 ${p}원 하는 연필이 있다. ㉮ 문구점에서는 연필 ${k}자루를 살 때마다 한 자루씩 더 주고, ㉯ 문구점에서는 ${m}자루를 살 때마다 ${d}원씩 할인하여 준다고 한다. 연필 ${N}자루를 살 때 어느 문구점에서 사는 것이 얼마나 더 싸게 사는 셈인가?`,
          answer:`${shop}문구점, ${diff}원`,
          solution:S(`어느 문구점에서 사는 것이 얼마나 더 싼지 구하는 문제입니다.`,`㉮ 문구점은 ${k}자루를 사면 한 자루를 더 주므로 ${k+1}자루를 ${k}자루 값에 살 수 있습니다.`,`${N}자루는 ${k+1}자루씩 ${g}번이므로 ${k}×${g}=${k*g}(자루) 값만 내면 되고, ${k*g}×${p}=${a}(원)입니다.`,`㉯ 문구점은 ${N}자루 값이 ${N}×${p}=${N*p}(원)입니다.`,`${m}자루마다 ${d}원씩 깎아 주므로 ${N}÷${m}=${h}(번) 할인되어 ${h}×${d}=${h*d}(원)이 깎이고, ${N*p}−${h*d}=${b}(원)입니다.`,`${a}원과 ${b}원을 비교하면 ${shop} 문구점이 ${diff}원 더 쌉니다.`,`따라서 ${shop} 문구점에서 사는 것이 ${diff}원 더 싸게 사는 셈입니다.`)};
      }},
    {n:51,name:"여러 항을 한꺼번에 나눈 몫 구하기",page:109,keyPage:50,
      variants:[{a:2,b:6,n:73,c:10},{a:3,b:5,n:64,c:5},{a:4,b:7,n:58,c:10},{a:5,b:4,n:86,c:5}],
      make:({a,b,n,c})=>{
        const v=a*b+1+c;
        return {prompt:`다음을 ${ro(n)} 나눈 몫을 구하여라.<div style='text-align:center;margin:6px 0'>${a}×${b}×${n}+${n}+${c*n}</div>`,answer:`${v}`,
          solution:S(`식을 ${ro(n)} 나눈 몫을 구하는 문제입니다.`,`${a}×${b}×${n}÷${n}=${a}×${b}=${a*b}입니다.`,`${n}÷${n}=1입니다.`,`${c*n}÷${n}=${c}입니다.`,`세 항이 모두 ${ro(n)} 나누어떨어지므로 몫은 ${a*b}+1+${c}=${v}입니다.`)};
      }},
    {n:52,name:"수 카드로 몫이 가장 작은 나눗셈식 만들기",page:109,keyPage:50,
      variants:[{c:[5,2,7,3,9]},{c:[3,6,1,4,2]},{c:[4,2,6,3,5]},{c:[6,3,7,4,5]}],
      make:({c})=>{
        const sd=[...c].sort((x,y)=>y-x),dv=sd[0]*10+sd[1],rest=sd.slice(2).sort((x,y)=>x-y),nn=rest[0]*100+rest[1]*10+rest[2];
        let best=Infinity;const pm=(arr,pre=[])=>arr.length?arr.flatMap((x,i)=>pm([...arr.slice(0,i),...arr.slice(i+1)],[...pre,x])):[pre];
        for(const p of pm(c)){const q=Math.floor((p[0]*100+p[1]*10+p[2])/(p[3]*10+p[4]));if(q<best)best=q;}
        return {prompt:`다음 5장의 수 카드를 한 번씩 모두 사용하여 (세 자리 수)÷(두 자리 수)의 나눗셈식을 만들려고 한다. 몫이 가장 작은 나눗셈식을 만들었을 때 몫을 구하여라.<br>${cardsSvg(c)}`,answer:`${best}`,
          solution:S(`몫이 가장 작은 나눗셈식을 만들었을 때의 몫을 구하는 문제입니다.`,`몫이 가장 작으려면 나누어지는 수는 작게, 나누는 수는 크게 만들어야 합니다.`,`나누는 두 자리 수는 가장 큰 수 ${sd[0]}, ${sd[1]}로 ${dv}를 만듭니다.`,`나누어지는 세 자리 수는 남은 수 ${lst(rest)}로 만들 수 있는 가장 작은 수 ${nn}입니다.`,`${nn}÷${dv}=${Math.floor(nn/dv)}…${nn%dv}입니다.`,`따라서 몫은 ${best}입니다.`)};
      }},
    {n:53,name:"곱이 어떤 수보다 크게 되는 가장 작은 수",page:109,keyPage:50,
      variants:[{a:278,L:10000},{a:346,L:10000},{a:415,L:20000},{a:523,L:30000}],
      make:({a,L})=>{
        const q=Math.floor(L/a);
        return {prompt:`${gwa(a)} 자연수 ㉠의 곱이 ${L}보다 클 때, ㉠이 될 수 있는 수 중에서 가장 작은 수는 얼마인가?`,answer:`${q+1}`,
          solution:S(`㉠이 될 수 있는 가장 작은 수를 구하는 문제입니다.`,`${L}÷${a}=${q}…${L%a}입니다.`,`${a}×${q}=${a*q}는 ${L}보다 크지 않고, ${a}×${q+1}=${a*(q+1)}은 ${L}보다 큽니다.`,`따라서 ㉠이 될 수 있는 가장 작은 수는 ${q+1}입니다.`)};
      }},
    {n:54,name:"잘못 계산한 값으로 바른 값 구하기",page:109,keyPage:50,
      variants:[{a:254,m:17,r:374},{a:186,m:23,r:713},{a:325,m:14,r:364},{a:412,m:19,r:342}],
      make:({a,m,r})=>{
        const t=r/m,x=t+a,ans=(x+a)*m;
        return {prompt:`어떤 수에 ${eul(a)} 더한 다음 ${eul(m)} 곱해야 할 것을 잘못하여 어떤 수에 ${eul(a)} 뺀 다음 ${eul(m)} 곱하였더니 ${iga(r)} 되었다. 바르게 계산하면 얼마인가?`,answer:`${ans}`,
          solution:S(`바르게 계산한 값을 구하는 문제입니다.`,`잘못 계산한 식은 (어떤 수−${a})×${m}=${r}입니다.`,`어떤 수−${a}=${r}÷${m}=${t}이므로 어떤 수는 ${t}+${a}=${x}입니다.`,`바르게 계산하면 (${x}+${a})×${m}=${x+a}×${m}=${ans}입니다.`,`따라서 바르게 계산한 값은 ${ans}입니다.`)};
      }},
    {n:55,name:"나누어떨어지는 세 자리 수와 네 자리 수의 차",page:110,keyPage:51,
      variants:[{d:67},{d:58},{d:83},{d:91}],
      make:({d})=>{
        const r=999%d,big=999-r,hi=big+d;
        return {prompt:`${ro(d)} 나누어떨어지는 가장 큰 세 자리 자연수와 가장 작은 네 자리 자연수의 차를 구하여라.`,answer:`${hi-big}`,
          solution:S(`두 수의 차를 구하는 문제입니다.`,`999÷${d}=${Math.floor(999/d)}…${r}이므로 ${ro(d)} 나누어떨어지는 가장 큰 세 자리 수는 999−${r}=${big}입니다.`,`${big}보다 ${d} 큰 수 ${big}+${d}=${hi}는 네 자리 수이므로 가장 작은 네 자리 수는 ${hi}입니다.`,`따라서 두 수의 차는 ${hi}−${big}=${hi-big}입니다.`)};
      }},
    {n:56,name:"나눗셈의 몫으로 □ 안에 들어갈 수의 합",page:110,keyPage:51,
      variants:[{h:7,t:9,d:48,q:15},{h:6,t:8,d:37,q:17},{h:5,t:6,d:29,q:18},{h:4,t:7,d:26,q:16}],
      make:({h,t,d,q})=>{
        const xs=range(1,9).filter(x=>Math.floor((h*100+x*10+t)/d)===q),lo=d*q,hi=d*(q+1)-1;
        return {prompt:`다음 나눗셈의 몫은 ${q}이다. 1부터 9까지 숫자 중에서 □ 안에 들어갈 수 있는 수의 합을 구하여라.${bx(`${h}□${t}÷${d}`)}`,answer:`${xs.reduce((a,b)=>a+b,0)}`,
          solution:S(`□ 안에 들어갈 수 있는 수의 합을 구하는 문제입니다.`,`${d}×${q}=${lo}, ${d}×${q+1}=${d*(q+1)}이므로 몫이 ${q}이려면 나누어지는 수는 ${lo} 이상 ${hi} 이하여야 합니다.`,`${h}□${t}가 이 범위에 들어가는 □는 ${lst(xs)}입니다.`,`따라서 합은 ${xs.join("+")}=${xs.reduce((a,b)=>a+b,0)}입니다.`)};
      }},
    {n:57,name:"곱 사이에 들어갈 수 있는 자연수의 개수",page:110,keyPage:51,
      variants:[{a:234,b:21,c:27,d:405,e:18},{a:312,b:15,c:24,d:215,e:36},{a:185,b:34,c:18,d:262,e:27},{a:143,b:52,c:31,d:208,e:47}],
      make:({a,b,c,d,e})=>{
        const X=a*b,Y=d*e,lo=Math.floor(X/c)+1,hi=Math.ceil(Y/c)-1;
        return {prompt:`□ 안에 들어갈 수 있는 자연수는 모두 몇 개인가?${bx(`${a}×${b} &lt; □×${c} &lt; ${d}×${e}`)}`,answer:`${hi-lo+1}개`,
          solution:S(`□ 안에 들어갈 수 있는 자연수의 개수를 구하는 문제입니다.`,`${a}×${b}=${X}, ${d}×${e}=${Y}이므로 ${X} < □×${c} < ${Y}입니다.`,`${X}÷${c}=${Math.floor(X/c)}…${X%c}이므로 □는 ${lo} 이상이어야 합니다.`,`${Y}÷${c}=${Math.floor(Y/c)}…${Y%c}이므로 □는 ${hi} 이하여야 합니다.`,`따라서 □ 안에 들어갈 수 있는 수는 ${lo}부터 ${hi}까지이므로 ${hi}−${lo}+1=${hi-lo+1}(개)입니다.`)};
      }},
    {n:58,name:"나머지가 같은 세 자리 수의 개수",page:110,keyPage:51,
      variants:[{d:27,r:12},{d:34,r:15},{d:45,r:20},{d:19,r:7}],
      make:({d,r})=>{
        const q1=Math.ceil((100-r)/d),q2=Math.floor((999-r)/d);
        return {prompt:`${ro(d)} 나눈 나머지가 ${r}인 세 자리 자연수는 모두 몇 개인가?`,answer:`${q2-q1+1}개`,
          solution:S(`조건에 맞는 세 자리 수의 개수를 구하는 문제입니다.`,`${ro(d)} 나눈 나머지가 ${r}인 수는 ${d}×(몫)+${r}입니다.`,`가장 작은 세 자리 수는 ${d}×${q1}+${r}=${d*q1+r}이고, 가장 큰 세 자리 수는 ${d}×${q2}+${r}=${d*q2+r}입니다.`,`몫이 ${q1}부터 ${q2}까지이므로 ${q2}−${q1}+1=${q2-q1+1}(개)입니다.`,`따라서 모두 ${q2-q1+1}개입니다.`)};
      }},
    {n:59,name:"나머지가 일정한 수 중 가장 가까운 수",page:110,keyPage:51,
      variants:[{d:21,r:5,t:200},{d:17,r:4,t:300},{d:26,r:9,t:500},{d:13,r:8,t:400}],
      make:({d,r,t})=>{
        const b=t-(((t-r)%d)+d)%d,a=b+d,ans=(t-b)<(a-t)?b:a;
        return {prompt:`${ro(d)} 나눈 나머지가 ${r}인 수 중에서 ${t}에 가장 가까운 자연수는 무엇인가?`,answer:`${ans}`,
          solution:S(`${t}에 가장 가까운 수를 구하는 문제입니다.`,`${ro(d)} 나눈 나머지가 ${r}인 수는 ${d}씩 커집니다.`,`${t}보다 작거나 같은 것 중 가장 큰 수는 ${b}이고, ${t}보다 큰 것 중 가장 작은 수는 ${a}입니다.`,`${t}−${b}=${t-b}, ${a}−${t}=${a-t}이므로 ${ans}가 더 가깝습니다.`,`따라서 ${t}에 가장 가까운 수는 ${ans}입니다.`)};
      }},
    {n:60,name:"곱이 어떤 수에 가장 가까운 두 자리 수",page:110,keyPage:51,
      variants:[{a:658,L:10000},{a:527,L:10000},{a:736,L:20000},{a:384,L:15000}],
      make:({a,L})=>{
        const lo=Math.floor(L/a),d1=L-a*lo,d2=a*(lo+1)-L,ans=d1<d2?lo:lo+1;
        return {prompt:`아래 식의 계산 결과가 ${L}에 가장 가까운 수가 되도록 □ 안에 알맞은 두 자리 자연수를 구하여라.${bx(`${a}×□`)}`,answer:`${ans}`,
          solution:S(`□ 안에 알맞은 두 자리 수를 구하는 문제입니다.`,`${L}÷${a}=${lo}…${L%a}이므로 ${a}×${lo}=${a*lo}, ${a}×${lo+1}=${a*(lo+1)}입니다.`,`${L}과의 차는 ${L}−${a*lo}=${d1}, ${a*(lo+1)}−${L}=${d2}입니다.`,`${d1<d2?d1:d2}가 더 작으므로 □ 안에 알맞은 수는 ${ans}입니다.`)};
      }},
    {n:61,name:"몇 배 했을 때 자리 수로 수의 개수 구하기",page:110,keyPage:51,
      variants:[{m:3,k:4},{m:4,k:5},{m:6,k:7},{m:2,k:3}],
      make:({m,k})=>{
        const hi=Math.floor(999/m),lo=Math.ceil(1000/k);
        return {prompt:`어떤 자연수를 ${m}배 하면 세 자리 자연수가 되고, ${k}배 하면 네 자리 자연수가 된다. 어떤 수가 될 수 있는 수는 모두 몇 개인가?`,answer:`${hi-lo+1}개`,
          solution:S(`어떤 수가 될 수 있는 수의 개수를 구하는 문제입니다.`,`${m}배 한 수가 세 자리 수이려면 ${m}배 한 수가 999 이하여야 하므로 어떤 수는 999÷${m}=${Math.floor(999/m)}…${999%m}에서 ${hi} 이하입니다.`,`${k}배 한 수가 네 자리 수이려면 ${k}배 한 수가 1000 이상이어야 하므로 어떤 수는 1000÷${k}=${Math.floor(1000/k)}…${1000%k}에서 ${lo} 이상입니다.`,`따라서 어떤 수는 ${lo}부터 ${hi}까지이므로 ${hi}−${lo}+1=${hi-lo+1}(개)입니다.`)};
      }},
    {n:62,name:"곱과 몫의 자리 수로 수의 개수 구하기",page:110,keyPage:51,
      variants:[{a:6,b:4},{a:7,b:5},{a:8,b:3},{a:9,b:6}],
      make:({a,b})=>{
        const lo=Math.ceil(100000/a),hi=b*10000-1;
        return {prompt:`${a}배 하면 여섯 자리 자연수가 되고 ${ro(b)} 나누면 몫이 네 자리 자연수가 되는 자연수는 모두 몇 개인가?`,answer:`${hi-lo+1}개`,
          solution:S(`조건에 맞는 자연수의 개수를 구하는 문제입니다.`,`${a}배 한 수가 여섯 자리 수이려면 100000 이상이어야 하므로 100000÷${a}=${Math.floor(100000/a)}…${100000%a}에서 어떤 수는 ${lo} 이상입니다.`,`${ro(b)} 나눈 몫이 네 자리 수이려면 몫이 가장 클 때 9999이고 이때 나머지는 가장 큰 ${b-1}이므로 어떤 수는 ${b}×9999+${b-1}=${hi} 이하입니다.`,`따라서 어떤 수는 ${lo}부터 ${hi}까지이므로 ${hi}−${lo}+1=${hi-lo+1}(개)입니다.`)};
      }},
    {n:63,name:"백의 자리가 정해진 수 중 나머지 조건",page:111,keyPage:52,
      variants:[{h:3,d:17,r:13},{h:4,d:19,r:11},{h:2,d:23,r:9},{h:6,d:13,r:5}],
      make:({h,d,r})=>{
        const L=range(h*100,h*100+99).filter(x=>x%d===r);
        return {prompt:`백의 자리 수가 ${h}인 세 자리의 자연수를 ${ro(d)} 나누었더니 나머지가 ${iga(r)} 되었다. 이러한 세 자리의 자연수는 모두 몇 개인가?`,answer:`${L.length}개`,
          solution:S(`조건에 맞는 세 자리 수의 개수를 구하는 문제입니다.`,`${h}00부터 ${h}99까지의 수 중에서 ${ro(d)} 나눈 나머지가 ${r}인 수를 찾습니다.`,`${lst(L)}입니다.`,`따라서 모두 ${L.length}개입니다.`)};
      }},
    {n:64,name:"나눗셈 조건으로 비밀번호 찾기",page:111,keyPage:52,
      variants:[{A:78,S:17},{A:65,S:17},{A:94,S:20},{A:83,S:16}],
      make:({A,S:ds})=>{
        const L=range(10*A,10*A+9).filter(x=>dsum(x)===ds);
        return {prompt:`정희의 보물 상자 비밀번호는 다음 조건을 모두 만족한다. 비밀번호는 무엇일까?${bx(`<div style='text-align:left'>㉠ 세 자리 자연수이다.<br>㉡ 이 수를 ${ro(A)} 나누면 몫은 두 자리 수이고, 이 수를 ${ro(A+1)} 나누면 몫은 한 자리 수이다.<br>㉢ 각 자리 수의 합은 ${ds}이다.</div>`)}`,answer:`${L[0]}`,
          solution:S(`비밀번호를 구하는 문제입니다.`,`${ro(A)} 나눈 몫이 두 자리 수이면 이 수는 ${A}×10=${10*A} 이상입니다.`,`${ro(A+1)} 나눈 몫이 한 자리 수이면 이 수는 ${A+1}×10=${10*A+10}보다 작습니다.`,`따라서 이 수는 ${10*A}부터 ${10*A+9}까지의 수입니다.`,`이 중 각 자리 수의 합이 ${ds}인 수는 ${L[0]}입니다.`,`따라서 비밀번호는 ${L[0]}입니다.`)};
      }},
    {n:65,name:"몫과 나머지가 같은 수 찾기(조건 셋)",page:111,keyPage:52,
      variants:[{lo:450,hi:600,d:59},{lo:500,hi:900,d:53},{lo:500,hi:900,d:61},{lo:400,hi:800,d:73}],
      make:({lo,hi,d})=>{
        const mult=range(lo+1,hi-1).filter(x=>x%(d+1)===0),L=mult.filter(x=>Math.floor(x/100)<Math.floor(x/10)%10);
        return {prompt:`조건을 모두 만족하는 자연수를 구하여라.<br>- ${lo}보다 크고 ${hi}보다 작은 세 자리 수이다.<br>- ${ro(d)} 나누었을 때 몫과 나머지가 같다.<br>- 백의 자리 수가 십의 자리 수보다 작다.`,answer:`${L[0]}`,
          solution:S(`조건에 맞는 자연수를 구하는 문제입니다.`,`${ro(d)} 나누었을 때 몫과 나머지가 같으면 (몫)×${d}+(몫)=(몫)×${d+1}이므로 ${d+1}의 배수입니다.`,`${lo}보다 크고 ${hi}보다 작은 ${d+1}의 배수는 ${lst(mult)}입니다.`,`이 중 백의 자리 수가 십의 자리 수보다 작은 수는 ${L[0]}입니다.`,`따라서 구하는 자연수는 ${L[0]}입니다.`)};
      }},
    {n:66,name:"몫과 나머지가 같은 수들의 합",page:111,keyPage:52,
      variants:[{d:78},{d:69},{d:57},{d:89}],
      make:({d})=>{
        const qmax=Math.floor(999/(d+1)),L=range(10,qmax).map(q=>(d+1)*q),sum=L.reduce((a,b)=>a+b,0);
        return {prompt:`다음 조건을 모두 만족하는 자연수들의 합을 구하여라.<br>- 세 자리의 수이다.<br>- ${ro(d)} 나눈 몫과 나머지가 같다<br>- 나머지가 두 자리의 수이다.`,answer:`${sum}`,
          solution:S(`조건에 맞는 자연수들의 합을 구하는 문제입니다.`,`몫과 나머지가 같으면 (몫)×${d}+(몫)=(몫)×${d+1}이므로 이 수는 ${d+1}의 배수입니다.`,`나머지(=몫)가 두 자리 수이므로 몫은 10 이상이고, 세 자리 수이므로 ${d+1}×(몫)이 999 이하이어야 하여 몫은 ${qmax} 이하입니다.`,`조건에 맞는 수는 ${L.map((x,i)=>`${d+1}×${10+i}=${x}`).join(", ")}입니다.`,`따라서 합은 ${L.join("+")}=${sum}입니다.`)};
      }},
    {n:67,name:"세 곱셈식으로 세 수의 합 구하기",page:111,keyPage:52,
      variants:[{a:8,b:12,c:15},{a:9,b:10,c:12},{a:7,b:15,c:6},{a:10,b:6,c:21}],
      make:({a,b,c})=>{
        const ab=a*b,bc=b*c,abc=a*b*c;
        return {prompt:`다음 세 식을 모두 만족하는 자연수 ㉠, ㉡, ㉢의 합을 구하여라.${bx(`<div style='text-align:left'>• ㉠×㉡=${ab}　　• ㉡×㉢=${bc}<br>• ㉠×㉡×㉢=${abc}</div>`)}`,answer:`${a+b+c}`,
          solution:S(`㉠, ㉡, ㉢의 합을 구하는 문제입니다.`,`㉠×㉡=${ab}이므로 ㉠×㉡×㉢=${abc}에서 ㉢=${abc}÷${ab}=${c}입니다.`,`㉡×㉢=${bc}이므로 ㉡=${bc}÷${c}=${b}입니다.`,`㉠×㉡=${ab}이므로 ㉠=${ab}÷${b}=${a}입니다.`,`따라서 ㉠+㉡+㉢=${a}+${b}+${c}=${a+b+c}입니다.`)};
      }},
    {n:68,name:"공의 수로 나눗셈식을 만들어 몫 구하기",page:111,keyPage:52,
      variants:[{ball:[1,2,8,4,5]},{ball:[5,3,9,6,7]},{ball:[3,2,9,4,6]},{ball:[3,1,9,7,6]}],
      make:({ball})=>{
        const top=[...ball].sort((x,y)=>y-x),big=top[0]*100+top[1]*10+top[2],rest=top.slice(3).sort((x,y)=>x-y),d1=rest[0]*10+rest[1],d2=rest[1]*10+rest[0],e=[d1,d2].map(d=>({d,q:Math.floor(big/d),r:big%d})).sort((x,y)=>x.r-y.r);
        return {prompt:`오른쪽 공에 쓰인 5개의 수 중에서 3개를 골라 한 번씩만 사용하여 만들 수 있는 가장 큰 세 자리 자연수를 남은 2개의 수를 한 번씩만 사용하여 만들 수 있는 두 자리 자연수로 나누려고 한다. 만든 나눗셈식 중에서 나머지가 더 작은 나눗셈식의 몫을 구하여라.<br>${ballsSvg(ball)}`,answer:`${e[0].q}`,
          solution:S(`나머지가 더 작은 나눗셈식의 몫을 구하는 문제입니다.`,`5개의 수 중 큰 수 ${top[0]}, ${top[1]}, ${top[2]}로 만들 수 있는 가장 큰 세 자리 수는 ${big}입니다.`,`남은 수 ${rest[0]}, ${rest[1]}로 만들 수 있는 두 자리 수는 ${Math.min(d1,d2)}와 ${Math.max(d1,d2)}입니다.`,`${big}÷${Math.min(d1,d2)}=${Math.floor(big/Math.min(d1,d2))}…${big%Math.min(d1,d2)}, ${big}÷${Math.max(d1,d2)}=${Math.floor(big/Math.max(d1,d2))}…${big%Math.max(d1,d2)}입니다.`,`나머지가 더 작은 식은 ${big}÷${e[0].d}이므로 몫은 ${e[0].q}입니다.`)};
      }},
    {n:69,name:"수 카드로 만든 수의 개수(몫과 나머지 조건)",page:111,keyPage:52,
      variants:[{c:[5,6,7,8,9],d:36,q:24},{c:[4,5,6,7,8],d:28,q:26},{c:[4,6,7,8,9],d:35,q:25},{c:[5,6,7,8,9],d:33,q:26}],
      make:({c,d,q})=>{
        const L=range(d*q+1,d*q+d-1).filter(x=>{const s=digs(x);return s.length===3&&new Set(s).size===3&&s.every(v=>c.includes(v));});
        return {prompt:`수 카드 ${c.map(chip).join(", ")} 중에서 3장을 한 번씩만 사용하여 세 자리 자연수를 만들려고 한다. 만들 수 있는 수 중에서 ${ro(d)} 나누었을 때 몫이 ${q}이고 나머지가 있는 세 자리 수는 모두 몇 개인가?`,answer:`${L.length}개`,
          solution:S(`조건에 맞는 세 자리 수의 개수를 구하는 문제입니다.`,`${d}×${q}=${d*q}이므로 몫이 ${q}이고 나머지가 있는 수는 ${d*q+1}부터 ${d*q+d-1}까지입니다.`,`이 중 수 카드 ${lst(c)}를 한 번씩만 사용하여 만들 수 있는 수는 ${lst(L)}입니다.`,`따라서 모두 ${L.length}개입니다.`)};
      }},
    {n:70,name:"주사위 눈으로 만든 수의 개수",page:111,keyPage:52,
      variants:[{d:36,q:14},{d:24,q:22},{d:28,q:19},{d:32,q:16}],
      make:({d,q})=>{
        const L=range(d*q,d*q+d-1).filter(x=>x>=100&&x<=999&&digs(x).every(v=>v>=1&&v<=6));
        return {prompt:`주사위 3개를 던져서 나오는 눈의 수를 이용하여 만들 수 있는 세 자리 자연수 중에서 ${ro(d)} 나누었을 때 몫이 ${q}인 수는 모두 몇 개인가? (단, 주사위의 눈의 수는 1부터 6까지이다.)`,answer:`${L.length}개`,
          solution:S(`조건에 맞는 세 자리 수의 개수를 구하는 문제입니다.`,`${ro(d)} 나누었을 때 몫이 ${q}인 수는 ${d}×${q}=${d*q}부터 ${d*q+d-1}까지입니다.`,`이 중 각 자리의 수가 모두 1부터 6까지인 수는 ${lst(L)}입니다.`,`따라서 모두 ${L.length}개입니다.`)};
      }},
    {n:71,name:"계산 결과를 나눈 나머지 구하기",page:112,keyPage:55,
      variants:[{m:13,a:25,b:34,c:179,e:12,f:7},{m:17,a:34,b:25,c:83,e:13,f:9},{m:19,a:21,b:34,c:77,e:14,f:8},{m:11,a:32,b:45,c:58,e:15,f:6}],
      make:({m,a,b,c,e,f})=>{
        const ef=e*f,r=ef%m;
        return {prompt:`다음을 ${ro(m)} 나눈 나머지를 구하여라.<div style='text-align:center;margin:6px 0'>${a}×${b}×${m}+${m*10}×${c}+${e}×${f}</div>`,answer:`${r}`,
          solution:S(`식을 ${ro(m)} 나눈 나머지를 구하는 문제입니다.`,`${a}×${b}×${m}은 ${m}의 배수이므로 ${ro(m)} 나누어떨어집니다.`,`${m*10}×${c}=${m}×${10*c}이므로 이것도 ${ro(m)} 나누어떨어집니다.`,`따라서 나머지는 ${e}×${f}=${ef}를 ${ro(m)} 나눈 나머지와 같습니다.`,`${ef}÷${m}=${Math.floor(ef/m)}…${r}이므로 구하는 나머지는 ${r}입니다.`)};
      }},
    {n:72,name:"몫이 정해진 나눗셈에서 나누어지는 수의 개수",page:112,keyPage:55,
      variants:[{d:25,q:6387},{d:32,q:7149},{d:17,q:5823},{d:45,q:3198}],
      make:({d,q})=>{
        const lo=d*q,hi=d*q+d-1;
        return {prompt:`다음 나눗셈의 몫이 ${q}일 때 □가 될 수 있는 자연수는 모두 몇 개인가?${bx(`□÷${d}`)}`,answer:`${d}개`,
          solution:S(`□가 될 수 있는 자연수의 개수를 구하는 문제입니다.`,`몫이 ${q}이고 나누는 수가 ${d}이므로 나머지는 0부터 ${d-1}까지가 될 수 있습니다.`,`가장 작은 □는 ${d}×${q}=${lo}이고, 가장 큰 □는 ${lo}+${d-1}=${hi}입니다.`,`따라서 □가 될 수 있는 수는 ${lo}부터 ${hi}까지이므로 ${hi}−${lo}+1=${d}(개)입니다.`)};
      }},
    {n:73,name:"나머지가 가장 큰 세 자리 수 찾기",page:112,keyPage:55,
      variants:[{h:9,d:64},{h:7,d:58},{h:8,d:66},{h:6,d:73}],
      make:({h,d})=>{
        const L=range(h*100,h*100+99).filter(x=>x%d===d-1);
        return {prompt:`백의 자리 수가 ${h}인 세 자리 자연수 중에서 ${ro(d)} 나눈 나머지가 가장 큰 수는 무엇인가?`,answer:`${L[0]}`,
          solution:S(`나머지가 가장 큰 수를 구하는 문제입니다.`,`${ro(d)} 나눈 나머지는 가장 클 때 ${d-1}입니다.`,`나머지가 ${d-1}인 수는 ${d}의 배수보다 1 작은 수입니다.`,`${h}00부터 ${h}99까지의 수 중 이런 수는 ${d}×${(L[0]+1)/d}−1=${L[0]}입니다.`,`따라서 구하는 수는 ${L[0]}입니다.`)};
      }},
    {n:74,name:"몫이 두 자리 수인 수의 순서",page:112,keyPage:55,
      variants:[{d:42,big:false},{d:35,big:false},{d:28,big:true},{d:53,big:false}],
      make:({d,big})=>{
        const mx=d*99+d-1,mn=d*10,ans=big?mx-2:mn+2;
        return {prompt:`어떤 자연수를 ${ro(d)} 나누었더니 몫이 두 자리 수가 되었다. 어떤 수 중에서 세 번째로 ${big?"큰":"작은"} 수를 구하여라.`,answer:`${ans}`,
          solution:big?S(`세 번째로 큰 수를 구하는 문제입니다.`,`몫이 가장 큰 두 자리 수 99이고 나머지가 가장 큰 ${d-1}일 때 가장 큰 수가 되므로 ${d}×99+${d-1}=${mx}입니다.`,`큰 수부터 차례로 쓰면 ${mx}, ${mx-1}, ${mx-2}입니다.`,`따라서 세 번째로 큰 수는 ${ans}입니다.`):S(`세 번째로 작은 수를 구하는 문제입니다.`,`몫이 가장 작은 두 자리 수 10일 때 가장 작은 수가 되므로 ${d}×10=${mn}입니다.`,`작은 수부터 차례로 쓰면 ${mn}, ${mn+1}, ${mn+2}입니다.`,`따라서 세 번째로 작은 수는 ${ans}입니다.`)};
      }},
    {n:75,name:"몫이 정해진 수의 가장 큰 수와 가장 작은 수의 합",page:112,keyPage:55,
      variants:[{d:48,q:9},{d:36,q:14},{d:52,q:7},{d:29,q:13}],
      make:({d,q})=>{
        const dq=d*q,lo=dq+1,hi=dq+d-1;
        return {prompt:`어떤 자연수를 ${ro(d)} 나누었더니 몫이 ${q}이고 나머지가 있었다. 어떤 수가 될 수 있는 가장 큰 수와 가장 작은 수의 합을 구하여라.`,answer:`${lo+hi}`,
          solution:S(`가장 큰 수와 가장 작은 수의 합을 구하는 문제입니다.`,`나머지가 있으므로 어떤 수는 ${d}×${q}=${dq}에 1부터 ${d-1}까지의 수를 더한 수입니다.`,`가장 작은 수는 ${dq}+1=${lo}이고, 가장 큰 수는 ${dq}+${d-1}=${hi}입니다.`,`따라서 두 수의 합은 ${lo}+${hi}=${lo+hi}입니다.`)};
      }},
    {n:76,name:"몫이 두 자리 수인 가장 큰 수",page:112,keyPage:55,
      variants:[{d:2019},{d:2023},{d:1845},{d:3014}],
      make:({d})=>{
        const ans=d*99+d-1;
        return {prompt:`어떤 자연수를 ${d}로 나누었더니 몫이 두 자리 수이고 나머지가 있었다. 나누어진 자연수 중에서 가장 큰 수를 구하여라.`,answer:`${ans}`,
          solution:S(`나누어진 자연수 중에서 가장 큰 수를 구하는 문제입니다.`,`몫이 가장 큰 두 자리 수 99이고 나머지가 가장 큰 ${d-1}일 때 가장 큰 수가 됩니다.`,`${d}×99=${d*99}입니다.`,`${d*99}+${d-1}=${ans}입니다.`,`따라서 가장 큰 수는 ${ans}입니다.`)};
      }},
    {n:77,name:"몫과 나머지가 같은 세 자리 수의 개수",page:112,keyPage:55,
      variants:[{d:14},{d:17},{d:23},{d:12}],
      make:({d})=>{
        const q1=Math.ceil(100/(d+1)),q2=Math.min(d-1,Math.floor(999/(d+1)));
        return {prompt:`${ro(d)} 나누었을 때의 몫과 나머지가 같은 세 자리의 자연수는 모두 몇 개인가?`,answer:`${q2-q1+1}개`,
          solution:S(`조건에 맞는 세 자리 수의 개수를 구하는 문제입니다.`,`몫과 나머지가 같으면 (몫)×${d}+(몫)=(몫)×${d+1}이므로 ${d+1}의 배수입니다.`,`나머지는 ${d}보다 작아야 하므로 몫은 ${d-1} 이하입니다.`,`${d+1}×(몫)이 세 자리 수이려면 ${d+1}×${q1}=${(d+1)*q1}부터이고, 몫은 ${q2} 이하이므로 ${d+1}×${q2}=${(d+1)*q2}까지입니다.`,`따라서 몫이 ${q1}부터 ${q2}까지이므로 ${q2}−${q1}+1=${q2-q1+1}(개)입니다.`)};
      }},
    {n:78,name:"범위 안에서 몫과 나머지가 같은 수의 개수",page:112,keyPage:55,
      variants:[{lo:360,hi:600,d:24},{lo:200,hi:800,d:35},{lo:150,hi:350,d:16},{lo:400,hi:900,d:28}],
      make:({lo,hi,d})=>{
        const q1=Math.floor(lo/(d+1))+1,q2=Math.min(d-1,Math.ceil(hi/(d+1))-1);
        return {prompt:`${lo}보다 크고 ${hi}보다 작은 자연수 중에서 ${ro(d)} 나누었을 때 몫과 나머지가 같은 수는 모두 몇 개인가?`,answer:`${q2-q1+1}개`,
          solution:S(`조건에 맞는 수의 개수를 구하는 문제입니다.`,`몫과 나머지가 같으면 (몫)×${d}+(몫)=(몫)×${d+1}이므로 ${d+1}의 배수이고, 나머지가 ${d}보다 작으므로 몫은 ${d-1} 이하입니다.`,`${lo}보다 큰 ${d+1}의 배수 중 가장 작은 수는 ${d+1}×${q1}=${(d+1)*q1}입니다.`,`${hi}보다 작은 ${d+1}의 배수 중 가장 큰 수는 ${d+1}×${q2}=${(d+1)*q2}입니다.`,`따라서 몫이 ${q1}부터 ${q2}까지이므로 ${q2}−${q1}+1=${q2-q1+1}(개)입니다.`)};
      }},
    {n:79,name:"나머지와 각 자리 수의 합으로 수 찾기",page:113,keyPage:56,
      variants:[{S:18,d:80,r:11},{S:18,d:70,r:13},{S:14,d:60,r:17},{S:17,d:75,r:14}],
      make:({S:ds,d,r})=>{
        const qmax=Math.floor((999-r)/d),L=range(10,qmax).map(q=>d*q+r),ans=L.filter(x=>dsum(x)===ds)[0];
        return {prompt:`각 자리 수의 합이 ${ds}인 어떤 세 자리 자연수가 있다. 이 수를 ${ro(d)} 나누었더니 나머지가 ${ieo(r)}고 몫은 두 자리 수였다. 이러한 세 자리 수를 구하여라.`,answer:`${ans}`,
          solution:S(`조건에 맞는 세 자리 수를 구하는 문제입니다.`,`${ro(d)} 나눈 몫이 두 자리 수이고 나머지가 ${r}인 세 자리 수는 ${d}×(몫)+${r}입니다.`,`몫이 10부터 ${qmax}까지이므로 이러한 수는 ${lst(L)}입니다.`,`각 자리 수의 합은 ${L.map(x=>`${digs(x).join("+")}=${dsum(x)}`).join(", ")}입니다.`,`따라서 각 자리 수의 합이 ${ds}인 수는 ${ans}입니다.`)};
      }},
    {n:80,name:"나머지가 주어진 나눗셈에서 가장 작은 수",page:113,keyPage:56,
      variants:[{q:34,r:25},{q:27,r:18},{q:41,r:33},{q:52,r:15}],
      make:({q,r})=>{
        const ans=(r+1)*q+r;
        return {prompt:`다음 식에서 ㉮가 될 수 있는 자연수 중에 가장 작은 수를 구하여라.${bx(`㉮÷㉯=${q}…${r}`)}`,answer:`${ans}`,
          solution:S(`㉮가 될 수 있는 가장 작은 수를 구하는 문제입니다.`,`나머지는 나누는 수보다 작아야 하므로 ㉯는 ${r}보다 큰 수입니다.`,`㉮가 가장 작으려면 ㉯가 가장 작은 ${r+1}이어야 합니다.`,`㉮=${r+1}×${q}+${r}=${(r+1)*q}+${r}=${ans}입니다.`,`따라서 ㉮가 될 수 있는 가장 작은 수는 ${ans}입니다.`)};
      }},
    {n:81,name:"나누어떨어지는 수와 몫 조건으로 수 찾기",page:113,keyPage:56,
      variants:[{d1:76,d2:47,q:12},{d1:58,d2:35,q:14},{d1:68,d2:43,q:17},{d1:95,d2:52,q:10}],
      make:({d1,d2,q})=>{
        const lo=d2*q+1,hi=d2*q+d2-1,L=range(lo,hi).filter(x=>x%d1===0);
        return {prompt:`어떤 자연수를 ${ro(d1)} 나누면 나누어떨어진다. 또 이 수를 ${ro(d2)} 나누면 몫이 ${q}이고 나머지가 있다. 어떤 자연수를 구하여라.`,answer:`${L[0]}`,
          solution:S(`어떤 자연수를 구하는 문제입니다.`,`${ro(d2)} 나누면 몫이 ${q}이고 나머지가 있으므로 어떤 수는 ${d2}×${q}=${d2*q}보다 크고 ${d2*(q+1)}보다 작습니다.`,`이 중 ${ro(d1)} 나누어떨어지는 수, 곧 ${d1}의 배수는 ${L[0]}입니다.`,`따라서 어떤 자연수는 ${L[0]}입니다.`)};
      }},
    {n:82,name:"문자가 든 나눗셈에서 세 자리 수 찾기",page:113,keyPage:56,reviewReason:"답지 PDF p.56의 82번에 ‘수정 ㉠㉡㉢→㉢㉡㉠’ 표시가 있으며 본책 p.113에는 이미 ㉢㉡㉠으로 인쇄되어 있어 그대로 대조했습니다. 800÷23=34…18로 독립 계산해 430을 확인했습니다.",
      variants:[{h:8,t:0,d:23,r:18},{h:9,t:0,d:23,r:6},{h:7,t:0,d:29,r:6},{h:6,t:0,d:26,r:8}],
      make:({h,t,d,r})=>{
        const x=range(0,9).filter(y=>{const v=h*100+t*10+y,q=Math.floor(v/d);return v%d===r&&q>=10&&q<=99;})[0],v=h*100+t*10+x,q=Math.floor(v/d),b=Math.floor(q/10),c=q%10,ans=c*100+b*10+x;
        return {prompt:`세 자리 수 ${h}${t}㉠를 ${ro(d)} 나누었더니 몫은 두 자리 수 ㉡㉢이고 나머지는 ${iga(r)} 되었다. 세 자리 수 ㉢㉡㉠을 구하여라.`,answer:`${ans}`,
          solution:S(`세 자리 수 ㉢㉡㉠을 구하는 문제입니다.`,`${h}${t}㉠에서 나머지 ${eul(r)} 뺀 수는 ${d}로 나누어떨어집니다.`,`${h}${t}0부터 ${h}${t}9까지의 수에서 ${eul(r)} 뺀 수 중 ${d}의 배수는 ${v}−${r}=${v-r}=${d}×${q}입니다.`,`따라서 ㉠=${x}이고, 몫 ㉡㉢=${q}이므로 ㉡=${b}, ㉢=${c}입니다.`,`㉢㉡㉠은 ${ans}입니다.`)};
      }},
    {n:83,name:"나머지를 이용해 나눗셈식 □ 채우기",page:113,keyPage:56,visual:true,
      variants:PUZ["83"],
      make:p=>{
        const u=Number(p.q[1]),cands=range(1,9).filter(a=>{const v=p.d*(10*a+u)+Number(p.rem);return String(v).length===3&&String(v)[0]===String(p.n)[0]&&String(v)[2]===String(p.n)[2];}),ok=cands.length===1;
        const sv=ans=>divSvg(p,LG1,`나눗셈식: ${p.d}로 나누는 세로셈에서 몫과 나누어지는 수에 빈칸이 있는 그림`,ans);
        return {prompt:`다음 나눗셈의 나머지는 ${p.rem}이다. □ 안에 알맞은 숫자를 써라.<br>${sv(false)}`,answer:`위의 □ ${p.q[0]}, 아래의 □ ${String(p.n)[1]}`,answerVisual:sv(true),
          solution:S(`□ 안에 알맞은 숫자를 구하는 문제입니다.`,`나머지가 ${p.rem}이므로 나누어지는 수는 ${p.d}×(몫)+${p.rem}입니다.`,`몫은 □${u} 꼴이므로 □에 1부터 9까지를 넣어 계산합니다.`,ok?`${p.d}×${p.q}+${p.rem}=${p.n}이고, 이 수만 ${String(p.n)[0]}□${String(p.n)[2]} 꼴이 됩니다.`:`${p.d}×${p.q}+${p.rem}=${p.n}이 ${String(p.n)[0]}□${String(p.n)[2]} 꼴입니다.`,`따라서 위의 □에 알맞은 숫자는 ${p.q[0]}, 아래의 □에 알맞은 숫자는 ${String(p.n)[1]}입니다.`)};
      }},
    {n:84,name:"나머지가 몫보다 1 큰 수의 개수",page:113,keyPage:56,
      variants:[{d:27,lo:600},{d:34,lo:700},{d:19,lo:300},{d:45,lo:500}],
      make:({d,lo})=>{
        const qmin=Math.floor((lo-1)/(d+1))+1,qmax=Math.min(d-2,Math.floor(998/(d+1)));
        return {prompt:`${ro(d)} 나눌 때, 나머지가 몫보다 1이 큰 세 자리 수 중에 ${lo}보다 큰 수는 모두 몇 개인가?`,answer:`${qmax-qmin+1}개`,
          solution:S(`조건에 맞는 세 자리 수의 개수를 구하는 문제입니다.`,`몫을 □라 하면 나머지는 □+1이므로 이 수는 ${d}×□+□+1=${d+1}×□+1입니다.`,`나머지는 ${d}보다 작아야 하므로 □+1<${d}에서 □는 ${d-2} 이하입니다.`,`${d+1}×□+1이 ${lo}보다 크려면 □는 ${qmin} 이상이어야 하고, 세 자리 수이려면 □는 ${Math.floor(998/(d+1))} 이하이어야 합니다.`,`따라서 □는 ${qmin}부터 ${qmax}까지이므로 ${qmax}−${qmin}+1=${qmax-qmin+1}(개)입니다.`)};
      }},
    {n:85,name:"더하고 나눈 나머지로 처음 수의 나머지 구하기",page:113,keyPage:56,
      variants:[{add:95,d:50,r:44},{add:68,d:35,r:17},{add:112,d:60,r:23},{add:83,d:40,r:29}],
      make:({add,d,r})=>{
        const rr=add%d,aq=Math.floor(add/d),ans=r>=rr?r-rr:r+d-rr;
        return {prompt:`어떤 세 자리 자연수에 ${eul(add)} 더하고 ${ro(d)} 나누면 몫은 두 자리 수가 되고 나머지는 ${iga(r)} 된다. 처음 세 자리 수를 ${ro(d)} 나눈 나머지는 얼마인가?`,answer:`${ans}`,
          solution:S(`처음 세 자리 수를 ${ro(d)} 나눈 나머지를 구하는 문제입니다.`,`${add}=${d}×${aq}+${rr}이므로 ${eul(add)} 더하는 것은 나머지에 ${eul(rr)} 더하는 것과 같습니다.`,`처음 수를 ${ro(d)} 나눈 나머지를 □라 하면 □+${eul(rr)} ${ro(d)} 나눈 나머지가 ${r}입니다.`,r>=rr?`□+${rr}는 ${d}보다 작으므로 □+${rr}=${r}이고, □=${r}−${rr}=${ans}입니다.`:`${r}은 ${rr}보다 작으므로 □+${rr}는 ${d}보다 크고 □+${rr}=${d}+${r}=${d+r}이며, □=${d+r}−${rr}=${ans}입니다.`,`따라서 구하는 나머지는 ${ans}입니다.`)};
      }},
    {n:86,name:"몫과 나머지의 합이 정해진 가장 작은 수",page:113,keyPage:56,
      variants:[{d:23,lo:200,T:32},{d:19,lo:150,T:27},{d:31,lo:300,T:41},{d:17,lo:250,T:26}],
      make:({d,lo,T})=>{
        const q0=T-d+1,qn=Math.max(q0,Math.floor((lo-T)/(d-1))+1),r=T-qn,ans=d*qn+r,n0=d*q0+(T-q0);
        return {prompt:`${lo}보다 큰 자연수 중에서 ${ro(d)} 나누었을 때 몫과 나머지의 합이 ${iga(T)} 되는 가장 작은 수를 구하여라.`,answer:`${ans}`,
          solution:S(`조건에 맞는 가장 작은 수를 구하는 문제입니다.`,`나머지는 ${d}보다 작아야 하므로 몫은 ${T}−${d-1}=${q0} 이상이어야 합니다.`,qn===q0?`몫이 ${q0}, 나머지가 ${T-q0}인 수는 ${d}×${q0}+${T-q0}=${n0}이고 ${lo}보다 큽니다.`:S(`몫이 ${q0}, 나머지가 ${T-q0}인 수는 ${d}×${q0}+${T-q0}=${n0}으로 ${lo}보다 크지 않습니다.`,`몫이 1 커지고 나머지가 1 작아지면 수는 ${d-1}씩 커지므로 몫이 ${qn}일 때 처음으로 ${lo}보다 커집니다.`,`몫이 ${qn}, 나머지가 ${r}인 수는 ${d}×${qn}+${r}=${ans}입니다.`),`몫이 더 커지면 수도 더 커지므로 가장 작은 수는 ${ans}입니다.`)};
      }},
    {n:87,name:"곱셈식의 □ 안에 알맞은 숫자 (1)·(2)",page:114,keyPage:57,visual:true,
      variants:PUZ["87"],
      make:v=>{
        const P1=v.p1,P2=v.p2,box=s=>s.replace(/\?/g,"□"),sv=ans=>twoSvg({p:P1,A:P1.A,B:P1.B},{p:P2,A:P2.A,B:P2.B},"곱셈식 두 개의 빈칸 채우기 그림",ans);
        const b1=P1.B%10,t1=Math.floor(P1.B/10),r01=P1.A*b1,r11=P1.A*t1,c1=range(1,9).filter(x=>P1.rows[1].length===String(P1.A*x).length&&[...P1.rows[1]].every((ch,i)=>ch==="?"||ch===String(P1.A*x)[i]));
        const tail=P2.A%100,r02=P2.A*(P2.B%10),c2=range(1,9).filter(x=>{const a=x*100+tail,q=r02/a;return Number.isInteger(q)&&q>=1&&q<=9;}),u2=P2.B%10,t2=Math.floor(P2.B/10),r12=P2.A*t2;
        return {prompt:`다음 곱셈식의 □ 안에 알맞은 숫자를 써넣어라.<br>${sv(false)}`,answer:`(1) ${P1.A}×${P1.B}=${P1.A*P1.B}, (2) ${P2.A}×${P2.B}=${P2.A*P2.B}`,answerVisual:sv(true),
          solution:S(`곱셈식의 □ 안에 알맞은 숫자를 구하는 문제입니다.`,
            `(1) 첫째 부분곱 ${r01}은 ${box(P1.a)}×${b1}이므로 ${r01}÷${b1}=${P1.A}에서 □=${P1.A%10}입니다.`,
            c1.length===1?`곱하는 수의 십의 자리 □를 넣어 ${P1.A}×□가 ${box(P1.rows[1])} 꼴이 되는 것은 □=${t1}뿐이므로 ${P1.A}×${t1}=${r11}입니다.`:`${P1.A}×${t1}=${r11}이 둘째 부분곱 ${box(P1.rows[1])}과 맞습니다.`,
            `따라서 (1)의 곱은 ${P1.A}×${P1.B}=${P1.A*P1.B}입니다.`,
            c2.length===1?`(2) 첫째 부분곱 ${r02}를 ${box(P2.a)}로 나누어 몫이 한 자리 수가 되는 경우는 ${P2.A}뿐이므로 □=${Math.floor(P2.A/100)}이고, 곱하는 수의 일의 자리는 ${r02}÷${P2.A}=${u2}입니다.`:`(2) □ 안에 1부터 9까지의 수를 넣어 보면 ${box(P2.a)}=${P2.A}이고 ${P2.A}×${u2}=${r02}입니다.`,
            `둘째 부분곱은 ${P2.A}×${t2}=${r12}이고 곱은 ${P2.A}×${P2.B}=${P2.A*P2.B}입니다.`)};
      }},
    {n:88,name:"곱셈식에서 네 문자의 합",page:114,keyPage:57,visual:true,
      variants:PUZ["88"],
      make:p=>{
        const A=String(p.A),B=String(p.B),r=digs(p.B).reverse().map(d=>String(p.A*d)),a=Number(A[0]),b=Number(B[1]),c=Number(r[0][1]),d=Number(r[1][1]),sv=ans=>mulSvg(p,p.A,p.B,LG1,"문자가 든 곱셈 세로셈 그림",ans);
        return {prompt:`다음 곱셈식에서 ㉠+㉡+㉢+㉣의 값을 구하여라.<br>${sv(false)}`,answer:`${a+b+c+d}`,answerVisual:sv(true),
          solution:S(`㉠+㉡+㉢+㉣의 값을 구하는 문제입니다.`,`곱 ${p.A*p.B}을 만드는 (세 자리 수)×(두 자리 수)에서 세 자리 수의 십의 자리가 ${A[1]}, 일의 자리가 ${A[2]}이고 두 자리 수의 십의 자리가 ${B[0]}인 것은 ${p.A}×${p.B}뿐입니다.`,`따라서 ㉠=${a}, ㉡=${b}입니다.`,`첫째 부분곱 ${p.A}×${b}=${r[0]}에서 ㉢=${c}이고, 둘째 부분곱 ${p.A}×${B[0]}=${r[1]}에서 ㉣=${d}입니다.`,`따라서 ㉠+㉡+㉢+㉣=${a}+${b}+${c}+${d}=${a+b+c+d}입니다.`)};
      }},
    {n:89,name:"곱셈에서 순서가 바뀐 수 찾기",page:114,keyPage:57,visual:true,
      variants:[
        {A:1089,B:9,p:{a:"abcd",b:"9",rows:[],tot:"dcba"},who:"네 자리 수 ㉠㉡㉢㉣",set:"㉠, ㉡, ㉢, ㉣은",
          sol:["㉠㉡㉢㉣×9가 네 자리 수이므로 ㉠은 1입니다.","곱의 일의 자리 ㉠=1이므로 9×㉣의 일의 자리가 1이어야 하고 ㉣=9입니다.","㉡, ㉢에 서로 다른 숫자를 넣어 보면 1089×9=9801이 되어 ㉡=0, ㉢=8일 때 성립합니다."]},
        {A:2178,B:4,p:{a:"abcd",b:"4",rows:[],tot:"dcba"},who:"네 자리 수 ㉠㉡㉢㉣",set:"㉠, ㉡, ㉢, ㉣은",
          sol:["4×㉠㉡㉢㉣이 네 자리 수이므로 ㉠은 1 또는 2입니다.","곱의 일의 자리 ㉠은 4×㉣의 일의 자리이므로 짝수이고 ㉠=2입니다.","곱의 맨 앞자리 ㉣은 4×2=8 이상이고 4×㉣의 일의 자리가 2이므로 ㉣=8입니다.","㉡, ㉢에 서로 다른 숫자를 넣어 보면 2178×4=8712가 되어 ㉡=1, ㉢=7일 때 성립합니다."]},
        {A:21978,B:4,p:{a:"abcde",b:"4",rows:[],tot:"edcba"},who:"다섯 자리 수 ㉠㉡㉢㉣㉤",set:"㉠, ㉡, ㉢, ㉣, ㉤은",
          sol:["4×㉠㉡㉢㉣㉤이 다섯 자리 수이므로 ㉠은 1 또는 2이고, 곱의 일의 자리 ㉠은 짝수이므로 ㉠=2입니다.","곱의 맨 앞자리 ㉤은 8 이상이고 4×㉤의 일의 자리가 2이므로 ㉤=8입니다.","나머지 ㉡, ㉢, ㉣에 서로 다른 숫자를 넣어 보면 21978×4=87912가 되어 ㉡=1, ㉢=9, ㉣=7일 때 성립합니다."]},
        {A:1359,B:7,p:{a:"abcd",b:"7",rows:[],tot:"dcab"},who:"네 자리 수 ㉠㉡㉢㉣",set:"㉠, ㉡, ㉢, ㉣은",
          sol:["7×㉠㉡㉢㉣이 네 자리 수이므로 ㉠은 1입니다.","곱의 일의 자리 ㉡은 7×㉣의 일의 자리입니다.","㉡, ㉢, ㉣에 서로 다른 숫자를 넣어 보면 1359×7=9513이 되어 ㉡=3, ㉢=5, ㉣=9일 때 성립합니다."]}],
      make:v=>{
        const lg={a:"㉠",b:"㉡",c:"㉢",d:"㉣",e:"㉤"},sv=ans=>mulSvg(v.p,v.A,v.B,lg,"문자로 나타낸 수에 한 자리 수를 곱하는 세로셈 그림",ans);
        return {prompt:`다음 곱셈식에서 ${v.set} 서로 다른 숫자를 나타낸다. ${v.who}을 구하여라.<br>${sv(false)}`,answer:`${v.A}`,answerVisual:sv(true),
          solution:S(`${v.who}을 구하는 문제입니다.`,...v.sol,`따라서 ${v.who}은 ${v.A}입니다.`)};
      }},
    {n:91,name:"곱셈식 □ 안에 알맞은 숫자 (네 자리 × 두 자리)",page:114,keyPage:57,visual:true,
      variants:PUZ["91"],
      make:p=>{
        const r=digs(p.B).reverse().map(d=>String(p.A*d)),sv=ans=>mulSvg(p,p.A,p.B,LG1,"네 자리 수와 두 자리 수의 곱셈 세로셈 빈칸 그림",ans),box=s=>s.replace(/\?/g,"□");
        return {prompt:`□안에 알맞은 숫자를 써넣어라.<br>${sv(false)}`,answer:`${p.A}×${p.B}=${p.A*p.B}`,answerVisual:sv(true),
          solution:S(`곱셈식의 □ 안에 알맞은 숫자를 구하는 문제입니다.`,`곱셈식 ${box(p.a)}×${box(p.b)}에서 첫째 부분곱은 ${box(p.rows[0])}, 둘째 부분곱은 ${box(p.rows[1])}, 곱은 ${box(p.tot)}입니다.`,`보이는 숫자와 모두 맞는 (곱해지는 수)×(곱하는 수)를 찾으면 ${p.A}×${p.B}뿐입니다.`,`${p.A}×${p.B%10}=${r[0]}, ${p.A}×${Math.floor(p.B/10)}=${r[1]}이고 ${p.A}×${p.B}=${p.A*p.B}입니다.`,`따라서 □ 안에 알맞은 숫자는 정답 그림에 쓴 수입니다.`)};
      }},
    {n:92,name:"문자로 된 곱셈식에서 두 수의 합",page:114,keyPage:57,
      variants:PUZ["92"],
      make:p=>{
        const form=(a,b)=>({A:a*1000+b*10+a,B:a*10+b}),pr={rows:p.rows,tot:p.tot},info=pairInfo(form,pr),x=p.x,candA=range(1,9).filter(a=>(a*a)%10===Number(x)),pairTxt=l=>l.map(([a,b])=>`(${a}, ${b})`).join(", "),ok=info.st2.length===1;
        return {prompt:`㉮와 ㉯는 서로 다른 숫자이다. 곱셈식에 알맞은 ㉮와 ㉯의 합을 구하여라.<br>${mulSvg({a:"a?ba",b:"ab",rows:p.rows,tot:p.tot},0,10,LG2,"문자와 빈칸이 든 네 자리 수와 두 자리 수의 곱셈 세로셈 그림",false)}`,answer:`${p.a+p.b}`,
          solution:S(`㉮와 ㉯의 합을 구하는 문제입니다.`,`곱셈식은 ㉮□㉯㉮×㉮㉯이고, 첫째 부분곱은 ㉮□㉯㉮×㉯, 둘째 부분곱은 ㉮□㉯㉮×㉮입니다.`,`둘째 부분곱의 일의 자리는 ㉮×㉮의 일의 자리이므로 ㉮×㉮의 일의 자리가 ${x}인 ㉮는 ${lst(candA)}입니다.`,`곱의 일의 자리는 첫째 부분곱의 일의 자리와 같으므로 ㉮×㉯의 일의 자리도 ${x}이고, 이를 만족하는 (㉮, ㉯)는 ${pairTxt(info.st1)}입니다.`,ok?`이 중 첫째·둘째 부분곱이 ${p.rows[0].length}자리, ${p.rows[1].length}자리 수이고 곱이 ${p.tot.length}자리 수가 되는 것은 (㉮, ㉯)=(${p.a}, ${p.b})뿐입니다.`:`이 중 부분곱과 곱의 자릿수가 맞는 것은 (㉮, ㉯)=(${p.a}, ${p.b})입니다.`,`따라서 ㉮+㉯=${p.a}+${p.b}=${p.a+p.b}입니다.`)};
      }},
    {n:93,name:"같은 두 자리 수끼리 곱한 복면산",page:115,keyPage:58,visual:true,
      variants:PUZ["93"],
      make:p=>{
        const form=(a,b)=>({A:a*10+b,B:a*10+b}),info=pairInfo(form,p),a=Math.floor(p.N/10),b=p.N%10,ok=info.st2.length===1,sv=ans=>mulSvg(p,p.N,p.N,LG2,"두 자리 수를 제곱하는 곱셈 세로셈 빈칸 그림",ans);
        return {prompt:`다음 곱셈식에서 ㉮, ㉯는 서로 다른 숫자를 나타낸다. 두 자리 수 ㉮㉯를 구하여라.<br>${sv(false)}`,answer:`${p.N}`,answerVisual:sv(true),
          solution:S(`두 자리 수 ㉮㉯를 구하는 문제입니다.`,`㉮㉯×㉮㉯에서 첫째 부분곱은 ㉮㉯×㉯, 둘째 부분곱은 ㉮㉯×㉮입니다.`,`첫째 부분곱과 곱의 일의 자리는 ㉯×㉯의 일의 자리이고, 둘째 부분곱의 일의 자리는 ㉮×㉯의 일의 자리입니다.`,`일의 자리를 보면 (㉮, ㉯)는 ${info.st1.map(([x,y])=>`(${x}, ${y})`).join(", ")}입니다.`,ok?`이 중 부분곱과 곱의 자릿수, 곱의 맨 앞 숫자 ${p.tot[0]}까지 맞는 것은 (㉮, ㉯)=(${a}, ${b})뿐입니다.`:`이 중 자릿수와 맨 앞 숫자까지 맞는 것은 (㉮, ㉯)=(${a}, ${b})입니다.`,`따라서 ㉮㉯=${p.N}입니다.`)};
      }},
    {n:94,name:"0이 들어 있는 곱셈 복면산",page:115,keyPage:58,visual:true,
      variants:PUZ["94"],
      make:p=>{
        const form=(a,b)=>({A:a*100+b,B:a*10+b}),info=pairInfo(form,p),a=Math.floor(p.N/10),b=p.N%10,ok=info.st2.length===1,sv=ans=>mulSvg(p,p.A,p.N,LG1,"가운데가 0인 세 자리 수와 두 자리 수의 곱셈 세로셈 빈칸 그림",ans);
        return {prompt:`다음 곱셈식에서 ㉠과 ㉡은 서로 다른 숫자이다. 두 자리 수 ㉠㉡을 구하여라.<br>${sv(false)}`,answer:`${p.N}`,answerVisual:sv(true),
          solution:S(`두 자리 수 ㉠㉡을 구하는 문제입니다.`,`㉠0㉡×㉠㉡에서 첫째 부분곱은 ㉠0㉡×㉡, 둘째 부분곱은 ㉠0㉡×㉠입니다.`,`첫째 부분곱과 곱의 일의 자리는 ㉡×㉡의 일의 자리이고, 둘째 부분곱의 일의 자리는 ㉠×㉡의 일의 자리입니다.`,`일의 자리를 보면 (㉠, ㉡)는 ${info.st1.map(([x,y])=>`(${x}, ${y})`).join(", ")}입니다.`,ok?`이 중 부분곱과 곱의 자릿수, 곱의 맨 앞 숫자 ${p.tot[0]}까지 맞는 것은 (㉠, ㉡)=(${a}, ${b})뿐입니다.`:`이 중 자릿수와 맨 앞 숫자까지 맞는 것은 (㉠, ㉡)=(${a}, ${b})입니다.`,`따라서 ㉠㉡=${p.N}입니다.`)};
      }},
    {n:95,name:"자리를 바꾼 두 수의 곱셈 복면산",page:115,keyPage:58,visual:true,
      variants:PUZ["95"],
      make:p=>{
        const form=(a,b)=>({A:a*10+b,B:b*10+a}),info=pairInfo(form,p),a=Math.floor(p.N/10),b=p.N%10,ok=info.st2.length===1,sv=ans=>mulSvg(p,p.A,p.B,LG1,"두 자리 수와 자리를 바꾼 두 자리 수의 곱셈 세로셈 빈칸 그림",ans),ans=(a*11)*(b*11);
        return {prompt:`다음 곱셈에서 ㉠과 ㉡은 서로 다른 숫자를 나타낸다. ㉠㉠×㉡㉡의 값을 구하여라.<br>${sv(false)}`,answer:`${ans}`,answerVisual:sv(true),
          solution:S(`㉠㉠×㉡㉡의 값을 구하는 문제입니다.`,`㉠㉡×㉡㉠에서 첫째 부분곱은 ㉠㉡×㉠, 둘째 부분곱은 ㉠㉡×㉡입니다.`,`첫째 부분곱과 곱의 일의 자리는 ㉠×㉡의 일의 자리이고, 둘째 부분곱의 일의 자리는 ㉡×㉡의 일의 자리입니다.`,`일의 자리를 보면 (㉠, ㉡)는 ${info.st1.map(([x,y])=>`(${x}, ${y})`).join(", ")}입니다.`,ok?`이 중 부분곱과 곱의 자릿수와 첫째 부분곱의 맨 앞 숫자까지 맞는 것은 (㉠, ㉡)=(${a}, ${b})뿐입니다.`:`이 중 자릿수와 맨 앞 숫자까지 맞는 것은 (㉠, ㉡)=(${a}, ${b})입니다.`,`따라서 ㉠㉠×㉡㉡=${a*11}×${b*11}=${ans}입니다.`)};
      }},
    {n:96,name:"곱셈식 □ 안에 알맞은 숫자 (네 자리 × 두 자리)",page:115,keyPage:58,visual:true,
      reviewReason:"답지 PDF p.58의 96번에 ‘중복문제 교체’ 표시가 있으나 본책 p.115의 문제와 답지 그림이 같아 그대로 대조했습니다. 5283×49=258867을 독립 계산했습니다.",
      variants:PUZ["96"],
      make:p=>{
        const r=digs(p.B).reverse().map(d=>String(p.A*d)),sv=ans=>mulSvg(p,p.A,p.B,LG1,"네 자리 수와 두 자리 수의 곱셈 세로셈 빈칸 그림",ans),box=s=>s.replace(/\?/g,"□");
        return {prompt:`다음 곱셈식의 □ 안에 알맞은 숫자를 써넣어라.<br>${sv(false)}`,answer:`${p.A}×${p.B}=${p.A*p.B}`,answerVisual:sv(true),
          solution:S(`곱셈식의 □ 안에 알맞은 숫자를 구하는 문제입니다.`,`곱 ${p.A*p.B}에서 곱하는 수의 일의 자리는 ${p.B%10}이고 첫째 부분곱은 ${box(p.rows[0])}입니다.`,`보이는 숫자와 모두 맞는 (곱해지는 수)×(곱하는 수)를 찾으면 ${p.A}×${p.B}뿐입니다.`,`${p.A}×${p.B%10}=${r[0]}, ${p.A}×${Math.floor(p.B/10)}=${r[1]}이고 ${r[0]}+${r[1]}0=${p.A*p.B}입니다.`,`따라서 □ 안에 알맞은 숫자는 정답 그림에 쓴 수입니다.`)};
      }},
    {n:97,name:"나눗셈식 □ 안에 알맞은 숫자 (1)",page:115,keyPage:58,visual:true,
      variants:PUZ["97"],
      make:p=>{
        const d=p.d,q0=p.q[0],q1=p.q[1],c0=range(1,9).filter(x=>fits(p.pr[0],String(d*x))),c1=range(1,9).filter(x=>fits(p.pr[2],String(d*x))),box=s=>s.replace(/\?/g,"□"),all=divAll(p),ok=all.length===1&&c0.length===1&&c1.length===1;
        const lastD=String(p.n).slice(-1),rem1=(Number(p.rows[1])-Number(lastD))/10,first2=Number(p.rows[0])+rem1,sv=ans=>divSvg(p,LG1,`${d}로 나누는 세로셈 빈칸 그림`,ans);
        return {prompt:`다음 나눗셈식에서 □ 안에 알맞은 숫자를 써넣어라.<br>${sv(false)}`,answer:`${p.n}÷${d}=${p.q}…${p.rem}`,answerVisual:sv(true),
          solution:S(`나눗셈식의 □ 안에 알맞은 숫자를 구하는 문제입니다.`,
            ok?`${d}에 한 자리 수를 곱해 ${box(p.pr[0])} 꼴의 두 자리 수가 되는 경우는 ${d}×${q0}=${p.rows[0]}뿐이므로 몫의 십의 자리는 ${q0}입니다.`:`${d}×${q0}=${p.rows[0]}이므로 몫의 십의 자리는 ${q0}입니다.`,
            ok?`${d}에 한 자리 수를 곱해 ${box(p.pr[2])} 꼴의 세 자리 수가 되는 경우는 ${d}×${q1}=${p.rows[2]}뿐이므로 몫의 일의 자리는 ${q1}입니다.`:`${d}×${q1}=${p.rows[2]}이므로 몫의 일의 자리는 ${q1}입니다.`,
            `나머지가 ${p.rem}이므로 둘째 줄은 ${p.rows[2]}+${p.rem}=${p.rows[1]}입니다.`,
            `${p.rows[1]}의 일의 자리 ${lastD}은 나누어지는 수에서 내려 쓴 수이고, 앞의 ${rem1}은 앞 두 자리에서 첫째 곱 ${p.rows[0]}을 뺀 나머지입니다.`,
            `따라서 나누어지는 수의 앞 두 자리는 ${p.rows[0]}+${rem1}=${first2}이고 나누어지는 수는 ${p.n}입니다.`,
            `나눗셈식은 ${p.n}÷${d}=${p.q}…${p.rem}입니다.`)};
      }},
    {n:98,name:"나눗셈식 □ 안에 알맞은 숫자 (2)",page:115,keyPage:58,visual:true,
      variants:PUZ["98"],
      make:p=>{
        const q1=p.q[1],box=s=>s.replace(/\?/g,"□"),L1=range(10,99).filter(x=>fits(p.pd,String(x))&&fits(p.pr[2],String(x*Number(q1)))),all=divAll(p),ok=all.length===1,sv=ans=>divSvg(p,LG1,`${p.pd.replace(/\?/g,"□")}로 나누는 세로셈 빈칸 그림`,ans);
        return {prompt:`다음 나눗셈식의 □ 안에 알맞은 숫자를 써넣어라.<br>${sv(false)}`,answer:`${p.n}÷${p.d}=${p.q}…${p.rem}`,answerVisual:sv(true),
          solution:S(`나눗셈식의 □ 안에 알맞은 숫자를 구하는 문제입니다.`,
            `몫의 일의 자리가 ${q1}이고 둘째 곱이 ${box(p.pr[2])} 꼴이므로 나누는 수 ${box(p.pd)}는 ${lst(L1)} 중 하나입니다.`,
            ok?`이 중 나머지 ${p.rem}과 나누어지는 수의 모양 ${box(p.pn)}까지 모두 맞는 것은 ${p.d}뿐입니다.`:`이 중 나머지와 나누어지는 수의 모양까지 맞는 것은 ${p.d}입니다.`,
            `${p.d}로 나누면 첫째 곱은 ${p.d}×${p.q[0]}=${p.rows[0]}이고, 이를 뺀 뒤 내려 쓴 수는 ${p.rows[1]}입니다.`,
            `둘째 곱은 ${p.d}×${q1}=${p.rows[2]}이고 ${p.rows[1]}−${p.rows[2]}=${p.rem}입니다.`,
            `따라서 나누어지는 수는 ${p.n}이고 ${p.n}÷${p.d}=${p.q}…${p.rem}입니다.`)};
      }}
  ];
  const custom=new Map(),types=[];
  for(const item of data){
    const id=`4-1s-u3-practice-${item.n}-original`;
    if(unit.subunits.flatMap(g=>g.types).some(t=>t.id===id))continue;
    const pools=item.variants.map(v=>item.make(v)),hasVisual=pools.every(x=>x.answerVisual);
    const type={id,number:item.n,typeNumber:item.n,book:"silryeok",sourceTier:"silryeok",name:item.name,label:item.name,sourceItemId:id,sourceItemLabel:`확인학습 ${item.n}번`,sourceSection:"practice",sourcePdfPage:item.page,sourcePrintedPage:item.page,sourceVerified:true,publisherKeyVerified:true,
      sourceMeta:{answerPdfPage:item.keyPage,questionNumber:item.n,matchBasis:`본책 ${item.page}쪽·답지 PDF ${item.keyPage}쪽 직접 대조`},generatorKey:"silryeok41MulPracticeB",generationMode:"fixed-verified-pool",implementationStatus:"fixed-verified-pool",reviewLocked:false,
      reviewReason:item.reviewReason||`실력 본책 ${item.page}쪽 원문과 답지 PDF ${item.keyPage}쪽을 대조하고 풀이를 독립 확인했습니다.`,difficultyBand:0,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,sameForAllDifficulties:true,automaticGrading:true,
      answerVisualRequired:hasVisual,answerVisualStatus:hasVisual?"verified":"not-required",independentAnswerVerified:true};
    types.push(type);custom.set(id,{type,pools});
  }
  if(types.length){const group=unit.subunits.find(x=>x.name==="확인학습");if(group)group.types.push(...types);else unit.subunits.push({id:`${unit.id}-practice`,number:unit.subunits.length+1,name:"확인학습",types});}
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=type=>{const row=custom.get(type?.id);if(!row)return oldKey(type);return type.sourceItemId===row.type.sourceItemId&&type.generatorKey===row.type.generatorKey&&type.sourceVerified===true&&!type.reviewLocked?row.type.generatorKey:"";};
  engine.generate=(type,levelRank,difficultyOffset,seed,variant=0)=>{const row=custom.get(type?.id);if(!row)return oldGenerate(type,levelRank,difficultyOffset,seed,variant);if(!engine.generatorKey(type))return null;const index=((Number(variant)||0)%row.pools.length+row.pools.length)%row.pools.length;return {...row.pools[index],typeId:row.type.id,sourceItemId:row.type.sourceItemId,sourceExact:index===0,publisherAnswerVerified:row.type.publisherKeyVerified&&index===0,officialAnswerVerified:row.type.publisherKeyVerified&&index===0,independentAnswerVerified:true,generationMode:"fixed-verified-pool",verifiedPoolIndex:index,verifiedVariantCount:row.pools.length,verifiedVariantTarget:row.pools.length};};
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 실력 4단원(평면도형의 이동) 확인학습 1~40번 중 원문·답지 대조와 독립 계산이 끝난 문항만 등록한다.
// 보류: 3(밀기 칸 수가 정해지지 않은 오각형), 6·8(답지가 화살표 표시 그림이라 판독 불가·8은 대칭이라 방법이 둘), 22(글자 뒤집기 판독 불확실), 40(그림 판독 불확실).
(() => {
  "use strict";
  const semester = window.HSE_CURRICULUM?.semesters.find(x => x.id === "4-1"), engine = window.HSE_GENERATORS;
  const unit = semester?.units.find(x => x.book === "silryeok" && x.number === 4);
  if (!unit || !engine) return;

  /* ---------- 좌표 도구: 격자 칸 단위, 오른쪽 +x, 아래쪽 +y ---------- */
  const INK = "#222", GRID = "#8f8f8f", SHADE = "#d0d0d0";
  const r1 = n => Math.round(n * 10) / 10;
  const rows = a => { const o = []; a.forEach((s, r) => [...s].forEach((ch, c) => { if (ch === "#") o.push([r, c]); })); return o; };
  const rep = (op, k) => Array(k).fill(op);
  // H 오른쪽(왼쪽)으로 뒤집기, V 위쪽(아래쪽)으로 뒤집기, R90 시계 방향 90°, L90 시계 반대 방향 90°, R180 180°
  const mapPt = (op, N, p) => op === "H" ? [N - p[0], p[1]] : op === "V" ? [p[0], N - p[1]] : op === "R90" ? [N - p[1], p[0]] : op === "L90" ? [p[1], N - p[0]] : op === "R180" ? [N - p[0], N - p[1]] : p;
  const movePts = (pts, ops, N) => pts.map(p => ops.reduce((q, op) => mapPt(op, N, q), p));
  const moveCells = (cells, ops, N) => cells.map(([r, c]) => { const q = ops.reduce((a, op) => mapPt(op, N, a), [c + .5, r + .5]); return [Math.floor(q[1]), Math.floor(q[0])]; });
  const NETS = ["", "H", "V", "R90", "L90", "R180"];
  const netOf = ops => { const probe = [[1, 0], [0, 2], [3, 1]], got = movePts(probe, ops, 4).join(";"); return NETS.find(n => movePts(probe, n ? [n] : [], 4).join(";") === got); };
  const NET_ANS = { H: "오른쪽(왼쪽)으로 뒤집기", V: "위쪽(아래쪽)으로 뒤집기", R90: "시계 방향으로 90°(시계 반대 방향으로 270°)만큼 돌리기", L90: "시계 반대 방향으로 90°(시계 방향으로 270°)만큼 돌리기", R180: "시계 방향으로 180°(시계 반대 방향으로 180°)만큼 돌리기" };
  const NET_SHORT = { H: "오른쪽으로 뒤집기", V: "위쪽으로 뒤집기", R90: "시계 방향으로 90°만큼 돌리기", L90: "시계 반대 방향으로 90°만큼 돌리기", R180: "시계 방향으로 180°만큼 돌리기" };

  /* ---------- 그리기 도구 ---------- */
  const mk = (w, h, aria, body) => `<svg viewBox='0 0 ${r1(w)} ${r1(h)}' role='img' aria-label='${aria}' style='display:block;width:min(100%,${Math.round(w)}px);height:auto;margin:8px auto'>${body}</svg>`;
  const txt = (x, y, t, o = {}) => `<text x='${r1(x)}' y='${r1(y)}' text-anchor='${o.a || "middle"}' font-size='${o.s || 12}' font-weight='${o.w || 400}' fill='${INK}' stroke='none'>${t}</text>`;
  const grid = (x, y, N, M, u) => { let d = ""; for (let i = 0; i <= N; i++) d += `M${x + i * u} ${y}v${M * u}`; for (let j = 0; j <= M; j++) d += `M${x} ${y + j * u}h${N * u}`; return `<path d='${d}' fill='none' stroke='${GRID}' stroke-width='.8' stroke-dasharray='2 2.4'/>`; };
  const drawFig = (fig, x, y, u, st = {}) => {
    const sw = st.sw || 2, fill = st.fill || "none";
    if (fig.pts) return `<polygon points='${fig.pts.map(p => `${r1(x + p[0] * u)},${r1(y + p[1] * u)}`).join(" ")}' fill='${fill}' stroke='${INK}' stroke-width='${sw}' stroke-linejoin='round'/>`;
    const s = new Set(fig.cells.map(c => c.join(","))); let d = "";
    for (const [r, c] of fig.cells) {
      const X = x + c * u, Y = y + r * u;
      if (!s.has(`${r - 1},${c}`)) d += `M${X} ${Y}h${u}`;
      if (!s.has(`${r + 1},${c}`)) d += `M${X} ${Y + u}h${u}`;
      if (!s.has(`${r},${c - 1}`)) d += `M${X} ${Y}v${u}`;
      if (!s.has(`${r},${c + 1}`)) d += `M${X + u} ${Y}v${u}`;
    }
    const fl = fill === "none" ? "" : fig.cells.map(([r, c]) => `<rect x='${x + c * u}' y='${y + r * u}' width='${u}' height='${u}' fill='${fill}' stroke='${fill}' stroke-width='.6'/>`).join("");
    return `${fl}<path d='${d}' fill='none' stroke='${INK}' stroke-width='${sw}' stroke-linecap='square'/>`;
  };
  const P = (pts, st) => ({ fig: { pts }, st }), C = (cells, st) => ({ fig: { cells }, st });
  const GIVEN = { sw: 2 }, GRAY = { fill: SHADE, sw: 1.8 }, ANS = { fill: SHADE, sw: 2.6 };
  const conn = (x1, x2, y, dots) => `<path d='M${x1} ${y}H${x2 - 4}' fill='none' stroke='${INK}' stroke-width='2.2' stroke-linecap='round'${dots ? " stroke-dasharray='.1 5.5'" : ""}/><path d='M${x2 - 9} ${y - 5.5}L${x2 - 1} ${y}L${x2 - 9} ${y + 5.5}' fill='none' stroke='${INK}' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/>`;
  const panel = (x, y, N, M, u, figs = []) => grid(x, y, N, M, u) + figs.map(f => drawFig(f.fig, x, y, u, f.st)).join("");
  const pair = ({ N = 5, u = 30, l = [], r = [], capL, capR, dots = false, aria, pad = 6 }) => {
    const gap = dots ? 64 : 46, w = N * u, x2 = pad + w + gap, H = pad * 2 + w + (capL || capR ? 20 : 0);
    let b = panel(pad, pad, N, N, u, l) + panel(x2, pad, N, N, u, r) + conn(pad + w + 7, x2 - 7, pad + w / 2, dots);
    if (capL) b += txt(pad + w / 2, pad + w + 17, capL, { s: 13, w: 500 });
    if (capR) b += txt(x2 + w / 2, pad + w + 17, capR, { s: 13, w: 500 });
    return mk(pad * 2 + w * 2 + gap, H, aria, b);
  };
  const one = ({ N = 5, M = N, u = 30, figs = [], cap, aria, pad = 6 }) => mk(pad * 2 + N * u, pad * 2 + M * u + (cap ? 20 : 0), aria, panel(pad, pad, N, M, u, figs) + (cap ? txt(pad + N * u / 2, pad + M * u + 17, cap, { s: 13, w: 500 }) : ""));
  const boxOpt = lines => `<div style='display:inline-block;text-align:left;border:1px solid #222;border-radius:6px;padding:8px 14px;margin:6px 0;line-height:1.7'>${lines.join("<br>")}</div>`;
  const blankBox = `<span style='display:inline-block;min-width:130px;height:24px;border:1.5px solid #222;vertical-align:middle;margin:0 4px'></span>`;
  const CIRCLED = ["①", "②", "③", "④", "⑤"], KI = ["㉠", "㉡", "㉢", "㉣"];
  const DONE = "그림 예시 참고";

  const data = [];

  /* ===== 1 ===== */
  data.push({ n: 1, name: "도형을 오른쪽·아래쪽으로 밀기", page: 116, keyPage: 61, draw: true, variants: [{}],
    make: () => {
      const pts = [[1, 1], [4, 1], [4, 3], [1, 4]], ans = pts.map(p => [p[0] + 4, p[1] + 2]), u = 26, ox = 42, oy = 20, W = ox + 10 * u + 8, H = oy + 7 * u + 8;
      const lab = txt(ox + u / 2, oy - 6, "1 cm", { s: 11 }) + txt(ox - 5, oy + u / 2 + 4, "1 cm", { s: 11, a: "end" });
      return {
        prompt: `주어진 도형을 오른쪽으로 4cm 민 뒤 아래쪽으로 2cm 밀었을 때의 도형을 그려 보아라.<br>${mk(W, H, "가로 10칸 세로 7칸 모눈에 사각형이 그려진 그림", lab + panel(ox, oy, 10, 7, u, [P(pts, GIVEN)]))}`,
        answer: DONE,
        answerVisual: mk(W, H, "처음 도형과 오른쪽으로 4칸, 아래쪽으로 2칸 민 도형", lab + panel(ox, oy, 10, 7, u, [P(pts, { sw: 1.3 }), P(ans, ANS)])),
        solution: "모눈 한 칸은 1cm입니다. 도형의 각 꼭짓점을 오른쪽으로 4칸 옮깁니다. 이어서 아래쪽으로 2칸 옮깁니다. 옮긴 꼭짓점을 차례로 이으면 모양은 같고 위치만 달라진 도형이 됩니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 2 ===== */
  data.push({ n: 2, name: "도형을 오른쪽·위쪽으로 밀기", page: 116, keyPage: 61, draw: true, variants: [{}],
    make: () => {
      const cells = [[6, 1], [7, 1], [8, 1], [9, 1], [7, 2]], ans = cells.map(([r, c]) => [r - 5, c + 9]), u = 22, ox = 42, oy = 20, W = ox + 14 * u + 8, H = oy + 10 * u + 8;
      const lab = txt(ox + u / 2, oy - 6, "1 cm", { s: 11 }) + txt(ox - 5, oy + u / 2 + 4, "1 cm", { s: 11, a: "end" });
      return {
        prompt: `도형을 오른쪽으로 9cm 민 뒤 위쪽으로 5cm 밀었을 때의 도형을 그려 보아라.<br>${mk(W, H, "가로 14칸 세로 10칸 모눈의 왼쪽 아래에 도형이 그려진 그림", lab + panel(ox, oy, 14, 10, u, [C(cells, GIVEN)]))}`,
        answer: DONE,
        answerVisual: mk(W, H, "처음 도형과 오른쪽으로 9칸, 위쪽으로 5칸 민 도형", lab + panel(ox, oy, 14, 10, u, [C(cells, { sw: 1.3 }), C(ans, ANS)])),
        solution: "모눈 한 칸은 1cm입니다. 도형의 모든 칸을 오른쪽으로 9칸 옮깁니다. 이어서 위쪽으로 5칸 옮깁니다. 모양은 그대로이고 위치만 달라집니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 4 ===== */
  data.push({ n: 4, name: "잘못 돌린 도형에서 바르게 돌린 모양 구하기", page: 116, keyPage: 61, draw: true, variants: [{}],
    make: () => {
      const wrong = rows([".....", "####.", "..###", "..##.", "..#.."]), ans = moveCells(wrong, ["R180"], 5);
      return {
        prompt: `어떤 도형을 시계 방향으로 90°만큼 돌려야 할 것을 잘못하여 시계 반대 방향으로 90°만큼 돌렸더니 왼쪽 모양이 되었다. 처음 도형을 바르게 돌렸다면 어떤 모양이 되는지 그려 보아라.<br>${pair({ l: [C(wrong, GIVEN)], capL: "잘못 돌린 모양", capR: "바르게 돌린 모양", aria: "왼쪽에 잘못 돌린 모양이 그려지고 오른쪽은 빈 모눈인 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [C(ans, ANS)], cap: "바르게 돌린 모양", aria: "바르게 돌린 모양" }),
        solution: "바르게 돌린 모양을 구합니다. 처음 도형을 시계 반대 방향으로 90°만큼 돌린 것이 왼쪽 모양입니다. 바르게 돌린 것은 시계 방향으로 90°만큼 돌린 것이므로 왼쪽 모양보다 시계 방향으로 180°만큼 더 돌린 모양입니다. 왼쪽 모양을 시계 방향으로 180°만큼 돌려 그립니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 5 ===== */
  const A5 = [rows([".##..", "####.", ".#...", ".####", "....#"]), rows(["##...", "#....", "###..", "..#..", "..###"]), rows(["..#..", "..###", ".##..", "..#..", "###.."]), rows(["###..", "#.#..", "#.##.", "#....", "###.."])];
  data.push({ n: 5, name: "같은 방법으로 여러 번 돌린 방법 찾기", page: 116, keyPage: 61,
    variants: [{ A: A5[0], k: 3, mv: "R90" }, { A: A5[1], k: 3, mv: "R180" }, { A: A5[2], k: 5, mv: "R270" }, { A: A5[3], k: 3, mv: "V" }],
    make: ({ A, k, mv }) => {
      const step = mv === "R270" ? "L90" : mv, B = moveCells(A, rep(step, k), 5), flip = mv === "V";
      const theta = mv === "R90" ? 90 : mv === "R180" ? 180 : 270, total = theta * k, net = total % 360;
      const svgP = pair({ N: 5, u: 28, l: [C(A, GIVEN)], r: [C(B, GIVEN)], dots: true, aria: `왼쪽 도형과 오른쪽 도형이 ${k}번 움직임을 나타내는 화살표로 이어진 그림` });
      const answerMap = { R90: "시계 방향으로 90°(시계 반대 방향으로 270°)", R180: "시계 방향으로 180°(시계 반대 방향으로 180°)", R270: "시계 방향으로 270°(시계 반대 방향으로 90°)", V: "위쪽(아래쪽)으로" };
      const sol = flip
        ? `구하는 것은 도형을 뒤집은 방향입니다. 같은 방향으로 ${k}번 뒤집으면 홀수 번이므로 한 번 뒤집은 것과 같습니다. 왼쪽 도형을 위쪽(아래쪽)으로 한 번 뒤집으면 오른쪽 도형과 같아집니다. 따라서 도형을 위쪽(아래쪽)으로 ${k}번 뒤집은 것입니다.`
        : `구하는 것은 한 번 돌린 각도와 방향입니다. 왼쪽 도형을 시계 방향으로 ${net}°만큼 돌리면 오른쪽 도형과 같아집니다. 시계 방향으로 ${theta}°씩 ${k}번 돌리면 ${theta}°×${k}=${total}°입니다. ${total > 360 ? `${total}°는 한 바퀴(360°)를 ${Math.floor(total / 360)}번 돌고 ${net}°를 더 돌린 것과 같습니다. ` : ""}따라서 도형을 시계 방향으로 ${theta}°만큼 ${k}번 돌린 것입니다.`;
      return {
        prompt: flip
          ? `왼쪽 도형을 같은 방법으로 3번 뒤집었더니 오른쪽과 같은 모양이 되었다. 어떻게 뒤집은 것인지 □ 안에 알맞게 써넣어라.<br>${svgP}도형을 ${blankBox} 3번 뒤집은 것이다.`
          : `왼쪽 도형을 같은 방법으로 ${k}번 돌렸더니 오른쪽과 같은 모양이 되었다. 어떻게 돌린 것인지 □ 안에 알맞게 써넣어라.<br>${svgP}도형을 ${blankBox}만큼 ${k}번 돌린 것이다.`,
        answer: answerMap[mv], solution: sol
      };
    } });

  /* ===== 7 ===== */
  data.push({ n: 7, name: "위쪽으로 뒤집은 도형을 270° 돌리기", page: 116, keyPage: 61, draw: true, variants: [{}],
    make: () => {
      const left = rows(["#....", "#....", "###..", "..##.", "...#."]), ans = moveCells(left, ["V", "R90", "R90", "R90"], 5);
      return {
        prompt: `어떤 도형을 위쪽으로 뒤집었을 때의 도형이 왼쪽과 같았다. 어떤 도형을 시계 방향으로 270°만큼 돌렸을 때의 도형을 오른쪽에 그려 보아라.<br>${pair({ l: [C(left, GIVEN)], aria: "왼쪽에 도형이 그려지고 오른쪽은 빈 모눈인 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [C(ans, ANS)], aria: "어떤 도형을 시계 방향으로 270° 돌린 도형" }),
        solution: "어떤 도형을 시계 방향으로 270°만큼 돌린 도형을 구합니다. 어떤 도형을 위쪽으로 뒤집으면 왼쪽 도형이 되므로, 왼쪽 도형을 위쪽으로 뒤집으면 어떤 도형이 됩니다. 이 도형을 시계 방향으로 270°만큼 돌립니다. 시계 방향으로 270°는 시계 반대 방향으로 90°와 같습니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* 본책처럼 「오른쪽 모양」은 지문 오른쪽에 둔다 */
  const beside = (text, fig, w) => `<div style='display:flex;align-items:flex-start;justify-content:space-between;gap:14px'><span>${text}</span><span style='flex:0 0 ${w}px'>${fig}</span></div>`;

  /* ===== 9 ===== */
  const opWord = (dir, deg, cnt) => `${dir === "cw" ? "시계" : "시계 반대"} 방향으로 ${deg}°만큼 ${cnt}번 돌리기`;
  data.push({ n: 9, name: "돌려서 처음 모양과 같아지는 방법 찾기", page: 117, keyPage: 62,
    variants: [
      { letter: "B", opts: [["ccw", 90, 3], ["cw", 90, 2], ["cw", 180, 2]], ans: 2 },
      { letter: "R", opts: [["cw", 90, 4], ["cw", 180, 3], ["ccw", 90, 3]], ans: 0 },
      { letter: "F", opts: [["cw", 90, 2], ["ccw", 180, 2], ["cw", 270, 1]], ans: 1 },
      { letter: "P", opts: [["ccw", 90, 5], ["cw", 90, 3], ["cw", 180, 3], ["ccw", 270, 4]], ans: 3 }],
    make: ({ letter, opts, ans }) => {
      const net = o => (o[0] === "cw" ? 1 : -1) * o[1] * o[2], same = opts.map(o => ((net(o) % 360) + 360) % 360 === 0);
      const svgL = mk(86, 86, `회색 정사각형 안에 글자 ${letter}가 쓰인 모양`, `<rect x='6' y='6' width='74' height='74' fill='${SHADE}' stroke='${INK}' stroke-width='1.6'/><text x='43' y='62' text-anchor='middle' font-size='56' font-weight='700' fill='${INK}' stroke='none'>${letter}</text>`);
      const lines = opts.map((o, i) => `${KI[i]} ${opWord(...o)}`);
      const detail = opts.map((o, i) => `${KI[i]}은 ${o[0] === "cw" ? "시계" : "시계 반대"} 방향으로 ${o[1]}°×${o[2]}=${o[1] * o[2]}°${o[1] * o[2] % 360 === 0 ? "로 한 바퀴의 배수입니다" : "만큼 돌린 것입니다"}.`);
      return {
        prompt: `${beside("오른쪽 모양을 움직여서 처음 모양과 같게 만들 수 있는 방법을 찾아 기호를 써라.", svgL, 86)}${boxOpt(lines)}`,
        answer: KI[ans],
        solution: `처음 모양과 같게 되는 방법을 찾습니다. 돌린 각도가 360°의 배수이면 처음 모양과 같아집니다. ${detail.join(" ")} 한 바퀴(360°)의 배수만큼 돌린 것은 ${KI[same.indexOf(true)]}뿐입니다. 따라서 답은 ${KI[ans]}입니다.`
      };
    } });

  /* ===== 10 ===== */
  const T10 = [[[0, 1], [2, 1], [0, 2]], [[0, 1], [1, 1], [0, 3]], [[1, 0], [3, 0], [1, 1]], [[0, 2], [1, 3], [0, 3]]];
  const OPNAME = { "": "처음 그대로인 모양", R90: "시계 방향으로 90°만큼 돌린 모양", L90: "시계 반대 방향으로 90°만큼 돌린 모양", R180: "180°만큼 돌린 모양", H: "오른쪽으로 뒤집은 모양", V: "위쪽으로 뒤집은 모양" };
  data.push({ n: 10, name: "돌리기로 만들 수 없는 모양 찾기", page: 117, keyPage: 62,
    variants: [{ t: 0, ops: ["R180", "L90", "R90", "V", ""] }, { t: 1, ops: ["L90", "H", "", "R180", "R90"] }, { t: 2, ops: ["R90", "", "L90", "R180", "V"] }, { t: 3, ops: ["", "R90", "H", "L90", "R180"] }],
    make: ({ t, ops }) => {
      const shape = (op, x, y, s) => {
        const u = s / 4, f = pts => movePts(pts, op ? [op] : [], 4).map(p => `${r1(x + p[0] * u)},${r1(y + p[1] * u)}`).join(" ");
        const Lp = [[0, 0], [4, 0], [4, 2], [2, 2], [2, 4], [0, 4]], notch = [[2, 2], [4, 2], [4, 4], [2, 4]];
        return `<polygon points='${f(Lp)}' fill='${SHADE}' stroke='${INK}' stroke-width='1.6' stroke-linejoin='round'/><polygon points='${f(notch)}' fill='#fff' stroke='${INK}' stroke-width='1.6' stroke-linejoin='round'/><polygon points='${f(T10[t])}' fill='#fff' stroke='${INK}' stroke-width='1.4' stroke-linejoin='round'/>`;
      };
      const base = mk(110, 110, "기준 모양", shape("", 3, 3, 104));
      let b = "";
      ops.forEach((op, i) => { const col = i % 3, row = Math.floor(i / 3), x = 36 + col * 96, y = 8 + row * 84; b += txt(x - 22, y + 36, CIRCLED[i], { s: 16 }) + shape(op, x, y, 64); });
      const mirror = ops.findIndex(o => o === "H" || o === "V");
      const parts = ops.map((o, i) => `${CIRCLED[i]}은 ${OPNAME[o]}입니다.`);
      return {
        prompt: `${beside("다음 중 오른쪽 모양을 돌리기 하여 나올 수 있는 모양이 아닌 것은 어느 것인가?", base, 110)}${mk(300, 178, "번호가 붙은 다섯 개의 모양", b).replace("<svg ", "<svg data-board-target ")}`,
        answer: CIRCLED[mirror],
        solution: `돌리기 하여 나올 수 없는 모양을 찾습니다. 돌리기를 하면 모양의 크기와 안쪽 배치는 그대로이고 방향만 달라집니다. ${parts.join(" ")} 뒤집은 모양은 돌리기로 만들 수 없습니다. 따라서 답은 ${CIRCLED[mirror]}입니다.`
      };
    } });

  /* ===== 11 ===== */
  data.push({ n: 11, name: "잘못 움직인 도형에서 바르게 움직인 모양 구하기", page: 117, keyPage: 62, draw: true, variants: [{}],
    make: () => {
      const wrong = rows(["...#.", "####.", "..###", "...#.", "....."]), ans = moveCells(wrong, ["R180", "V"], 5);
      return {
        prompt: `어떤 도형을 위쪽으로 뒤집어야 할 것을 잘못하여 시계 방향으로 180°만큼 돌렸더니 왼쪽과 같은 모양이 되었다. 바르게 움직였을 때의 모양은 어떤 모양인지 그려라.<br>${pair({ l: [C(wrong, GIVEN)], capL: "잘못 움직인 모양", capR: "바르게 움직인 모양", aria: "왼쪽에 잘못 움직인 모양이 그려지고 오른쪽은 빈 모눈인 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [C(ans, ANS)], cap: "바르게 움직인 모양", aria: "바르게 움직인 모양" }),
        solution: "바르게 움직인 모양을 구합니다. 왼쪽 모양은 처음 도형을 180°만큼 돌린 모양이므로, 왼쪽 모양을 180°만큼 돌리면 처음 도형이 됩니다. 처음 도형을 위쪽으로 뒤집은 것이 바르게 움직인 모양입니다. 180°만큼 돌린 뒤 위쪽으로 뒤집으면 오른쪽으로 뒤집은 것과 같습니다. 따라서 왼쪽 모양을 오른쪽으로 뒤집은 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 12 ===== */
  const SH = {
    rt: { p: [[0, 0], [0, 44], [48, 44]], sym: false, d: "직각삼각형" }, rect: { p: [[0, 0], [66, 0], [66, 42], [0, 42]], sym: true, d: "직사각형" },
    L: { p: [[0, 0], [18, 0], [18, 40], [56, 40], [56, 54], [0, 54]], sym: false, d: "ㄴ 모양" }, circle: { c: 25, sym: true, d: "원" },
    iso: { p: [[0, 44], [27, 0], [54, 44]], sym: true, d: "이등변삼각형" }, para: { p: [[12, 0], [64, 0], [52, 42], [0, 42]], sym: false, d: "평행사변형" },
    rtrap: { p: [[0, 0], [30, 0], [54, 42], [0, 42]], sym: false, d: "직각사다리꼴" }, itrap: { p: [[14, 0], [46, 0], [60, 42], [0, 42]], sym: true, d: "등변사다리꼴" },
    dia: { p: [[30, 0], [58, 26], [30, 52], [2, 26]], sym: true, d: "마름모" }, T: { p: [[0, 0], [60, 0], [60, 14], [38, 14], [38, 46], [22, 46], [22, 14], [0, 14]], sym: true, d: "T 모양" },
    sc: { p: [[0, 44], [14, 0], [62, 44]], sym: false, d: "한쪽으로 기울어진 삼각형" }
  };
  data.push({ n: 12, name: "왼쪽으로 뒤집어도 처음과 같은 도형 찾기", page: 117, keyPage: 62,
    variants: [{ s: ["rt", "rect", "L", "circle"] }, { s: ["iso", "para", "rtrap", "rect"] }, { s: ["para", "L", "itrap", "rt"] }, { s: ["dia", "T", "circle", "sc"] }],
    make: ({ s }) => {
      const KO = ["가", "나", "다", "라"]; let b = "";
      s.forEach((k, i) => {
        const x = 12 + i * 112, y = 20, sh = SH[k];
        b += txt(x + 2, y + 8, KO[i], { s: 14, a: "start" });
        b += sh.c ? `<circle cx='${x + 40 + sh.c}' cy='${y + 28}' r='${sh.c}' fill='none' stroke='${INK}' stroke-width='1.6'/>` : `<polygon points='${sh.p.map(p => `${x + 24 + p[0]},${y + 6 + p[1]}`).join(" ")}' fill='none' stroke='${INK}' stroke-width='1.6' stroke-linejoin='round'/>`;
      });
      const sym = s.map((k, i) => SH[k].sym ? KO[i] : null).filter(Boolean);
      const lines = s.map((k, i) => `${KO[i]}(${SH[k].d})은 왼쪽과 오른쪽 모양이 ${SH[k].sym ? "같으므로 뒤집어도 처음과 같습니다" : "달라서 뒤집으면 처음과 다릅니다"}.`);
      return {
        prompt: `왼쪽으로 뒤집은 도형이 처음 도형과 같은 것을 모두 찾아 기호를 써 보아라.<br>${mk(460, 92, "가, 나, 다, 라 기호가 붙은 네 개의 도형", b)}`,
        answer: sym.join(", "),
        solution: `왼쪽으로 뒤집어도 처음과 같은 도형을 모두 찾습니다. 왼쪽과 오른쪽이 서로 같은 모양이면 왼쪽으로 뒤집어도 처음과 같습니다. ${lines.join(" ")} 따라서 답은 ${sym.join(", ")}입니다.`
      };
    } });

  /* ===== 13 ===== */
  data.push({ n: 13, name: "잘못 뒤집은 도형에서 바르게 뒤집은 모양 구하기", page: 117, keyPage: 62, draw: true, variants: [{}],
    make: () => {
      const wrong = [[0, 5], [0, 4], [2, 0], [5, 1], [5, 5]], ans = movePts(wrong, ["H", "V"], 5);
      return {
        prompt: `다음 도형은 어떤 도형을 위쪽으로 뒤집어야 할 것을 잘못하여 왼쪽으로 뒤집은 것이다. 처음 도형을 바르게 뒤집은 모양을 그려 보아라.<br>${pair({ l: [P(wrong, GIVEN)], capL: "잘못 뒤집은 모양", capR: "바르게 뒤집은 모양", aria: "왼쪽에 잘못 뒤집은 도형이 그려지고 오른쪽은 빈 모눈인 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], cap: "바르게 뒤집은 모양", aria: "바르게 뒤집은 모양" }),
        solution: "바르게 뒤집은 모양을 구합니다. 처음 도형을 왼쪽으로 뒤집은 것이 왼쪽 모양이므로, 왼쪽 모양을 다시 왼쪽으로 뒤집으면 처음 도형이 됩니다. 처음 도형을 위쪽으로 뒤집은 것이 바르게 뒤집은 모양입니다. 왼쪽으로 한 번, 위쪽으로 한 번 뒤집으면 180°만큼 돌린 것과 같습니다. 따라서 왼쪽 모양을 180°만큼 돌린 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 14 ===== */
  data.push({ n: 14, name: "규칙에 따라 돌린 도형의 빈칸 채우기", page: 117, keyPage: 62, draw: true, variants: [{}],
    make: () => {
      const f1 = rows(["####", "#..#", "#..#", "...#"]), f2 = moveCells(f1, ["R90"], 4), f3 = moveCells(f2, ["R90"], 4), f4 = moveCells(f3, ["R90"], 4), f5 = moveCells(f4, ["R90"], 4);
      const u = 22, gap = 24, pad = 6, w = 4 * u, H = pad * 2 + w;
      const strip = (list, aria, hi) => { let b = ""; list.forEach((f, i) => { const x = pad + i * (w + gap); b += panel(x, pad, 4, 4, u, f ? [C(f, f === hi ? ANS : GRAY)] : []); if (i < list.length - 1) b += conn(x + w + 4, x + w + gap - 2, pad + w / 2, false); }); return mk(pad * 2 + list.length * w + (list.length - 1) * gap, H, aria, b); };
      return {
        prompt: `일정한 규칙으로 도형을 돌린 것이다. 빈곳에 알맞은 도형을 그려 넣어라.<br>${strip([f1, f2, f3, null, f5], "다섯 개의 칸에 회색 도형이 차례로 돌아가고 네 번째 칸이 비어 있는 그림")}`,
        answer: DONE,
        answerVisual: strip([f1, f2, f3, f4, f5], "네 번째 칸에 알맞은 도형을 그려 넣은 그림", f4),
        solution: "빈 곳에 알맞은 도형을 구합니다. 둘째 도형은 첫째 도형을 시계 방향으로 90°만큼 돌린 모양입니다. 셋째 도형도 둘째 도형을 시계 방향으로 90°만큼 돌린 모양입니다. 그러므로 넷째 도형은 셋째 도형을 시계 방향으로 90°만큼 돌린 모양입니다. 다섯째 도형은 넷째 도형을 시계 방향으로 90°만큼 돌리면 첫째 도형과 같아집니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 15 ===== */
  data.push({ n: 15, name: "규칙을 설명하고 첫째 모양 그리기", page: 117, keyPage: 62, draw: true, variants: [{}],
    make: () => {
      const g2 = rows([".#..", ".###", ".#..", "##.."]), g3 = moveCells(g2, ["R180"], 4), g4 = moveCells(g3, ["R180"], 4), g5 = moveCells(g4, ["R180"], 4), first = moveCells(g2, ["R180"], 4);
      const u = 26, gap = 34, pad = 6, w = 4 * u, W = pad * 2 + 3 * w + 2 * gap, H = pad * 2 + 2 * w + 14;
      const draw = (firstFig, hi) => {
        let b = panel(pad, pad, 4, 4, u, firstFig ? [C(firstFig, hi ? ANS : GRAY)] : []) + conn(pad + w + 4, pad + w + gap - 2, pad + w / 2, false) + panel(pad + w + gap, pad, 4, 4, u, [C(g2, GRAY)]) + conn(pad + 2 * w + gap + 4, pad + 2 * w + 2 * gap - 2, pad + w / 2, false) + panel(pad + 2 * (w + gap), pad, 4, 4, u, [C(g3, GRAY)]);
        const y2 = pad + w + 14;
        b += conn(pad - 2, pad + gap - 6, y2 + w / 2, false) + panel(pad + gap, y2, 4, 4, u, [C(g4, GRAY)]) + conn(pad + gap + w + 4, pad + gap + w + gap - 2, y2 + w / 2, false) + panel(pad + gap + w + gap, y2, 4, 4, u, [C(g5, GRAY)]);
        return mk(W, H, "다섯 칸 중 첫째 칸이 비어 있고 둘째부터 다섯째 칸까지 회색 도형이 차례로 놓인 그림", b);
      };
      return {
        prompt: `일정한 규칙에 따라 모양이 변하고 있다. 규칙을 설명하고 첫째 칸에 들어갈 모양을 그려 보아라.<br>${draw(null, false)}`,
        answer: `시계 방향으로 180°만큼 돌리기 (첫째 칸은 ${DONE})`,
        answerVisual: draw(first, true),
        solution: "규칙을 찾아 첫째 칸의 모양을 구합니다. 둘째 도형을 시계 방향으로 180°만큼 돌리면 셋째 도형이 됩니다. 셋째 도형을 시계 방향으로 180°만큼 돌리면 넷째 도형이 되고, 넷째 도형을 돌리면 다섯째 도형이 됩니다. 따라서 규칙은 시계 방향으로 180°만큼 돌리기입니다. 첫째 도형을 180°만큼 돌리면 둘째 도형이 되므로, 첫째 도형은 둘째 도형을 180°만큼 돌린 모양입니다. 따라서 첫째 칸에는 정답 그림과 같은 모양을 그립니다."
      };
    } });

  /* ===== 16 ===== */
  const OPT16 = o => `${o[0] === "cw" ? "시계" : "시계 반대"} 방향으로 ${o[1]}°만큼 돌리기`, EQ16 = o => (((o[0] === "cw" ? 1 : -1) * o[1]) % 360 + 360) % 360;
  data.push({ n: 16, name: "처음 도형을 움직인 방법 모두 찾기", page: 117, keyPage: 62,
    variants: [
      { pts: [[3, 0], [5, 1], [5, 4], [2, 5], [0, 3], [3, 3]], op: "R90", opts: [["cw", 90], ["cw", 180], ["ccw", 180], ["ccw", 270]] },
      { pts: [[0, 4], [2, 0], [5, 1], [5, 5], [0, 5]], op: "R180", opts: [["cw", 90], ["cw", 180], ["ccw", 180], ["ccw", 270]] },
      { pts: [[0, 4], [1, 1], [2, 2], [3, 0], [4, 4]], op: "L90", opts: [["ccw", 90], ["cw", 270], ["cw", 90], ["ccw", 180]] },
      { pts: [[1, 1], [4, 2], [3, 4], [2, 4], [2, 2]], op: "R90", opts: [["cw", 90], ["cw", 180], ["ccw", 270], ["ccw", 90]] }],
    make: ({ pts, op, opts }) => {
      const target = op === "R90" ? 90 : op === "R180" ? 180 : 270, ok = opts.map(o => EQ16(o) === target), pick = KI.filter((_, i) => ok[i]);
      const tdesc = op === "R90" ? "시계 방향으로 90°" : op === "R180" ? "시계 방향으로 180°" : "시계 방향으로 270°";
      const sols = opts.map((o, i) => `${KI[i]}은 ${EQ16(o)}°만큼 돌린 것과 같아서 ${ok[i] ? "맞습니다" : "아닙니다"}.`);
      return {
        prompt: `처음 도형을 움직인 방법을 모두 찾아 기호를 써라.<br>${pair({ l: [P(pts, GIVEN)], r: [P(movePts(pts, [op], 5), GIVEN)], capL: "처음 도형", capR: "움직인 도형", aria: "왼쪽 처음 도형이 오른쪽 움직인 도형으로 바뀌는 그림" })}${boxOpt(opts.map((o, i) => `${KI[i]} ${OPT16(o)}`))}`,
        answer: pick.join(", "),
        solution: `처음 도형을 움직인 방법을 모두 찾습니다. 처음 도형을 ${tdesc}만큼 돌리면 움직인 도형과 같아집니다. 시계 반대 방향으로 ${360 - target}°는 시계 방향으로 ${target}°와 같습니다. ${sols.join(" ")} 따라서 답은 ${pick.join(", ")}입니다.`
      };
    } });

  /* ===== 17 ===== */
  data.push({ n: 17, name: "시계 반대 방향으로 90° 돌린 도형의 처음 모양", page: 118, keyPage: 63, draw: true, variants: [{}],
    make: () => {
      const moved = [[2, 0], [3, 0], [3, 4], [5, 4], [5, 5], [2, 5], [2, 4], [0, 4]], ans = movePts(moved, ["R90"], 5);
      return {
        prompt: `어떤 도형을 시계 반대 방향으로 90°만큼 돌렸을 때의 도형이 오른쪽과 같다. 처음 도형을 그려라.<br>${pair({ r: [P(moved, GIVEN)], capL: "처음 도형", capR: "움직인 도형", aria: "왼쪽은 빈 모눈이고 오른쪽에 움직인 도형이 그려진 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], cap: "처음 도형", aria: "처음 도형" }),
        solution: "처음 도형을 구합니다. 처음 도형을 시계 반대 방향으로 90°만큼 돌린 것이 오른쪽 도형입니다. 그러므로 오른쪽 도형을 시계 방향으로 90°만큼 돌리면 처음 도형이 됩니다. 오른쪽 도형을 시계 방향으로 90°만큼 돌려 그립니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 18 ===== */
  data.push({ n: 18, name: "시계 방향 270° 돌린 도형의 처음 모양", page: 118, keyPage: 63, draw: true, variants: [{}],
    make: () => {
      const moved = [[1, 1], [3, 1], [4, 2], [4, 4], [1, 4], [2, 3]], ans = movePts(moved, ["R90"], 5);
      return {
        prompt: `어떤 도형을 시계 방향으로 270°만큼 돌린 모양이다. 처음 모양을 그려라.<br>${pair({ r: [P(moved, GIVEN)], aria: "왼쪽은 빈 모눈이고 오른쪽에 돌린 모양이 그려진 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], cap: "처음 모양", aria: "처음 모양" }),
        solution: "처음 모양을 구합니다. 처음 모양을 시계 방향으로 270°만큼 돌린 것이 오른쪽 모양입니다. 그러므로 오른쪽 모양을 시계 반대 방향으로 270°만큼 돌리면 처음 모양이 됩니다. 시계 반대 방향으로 270°는 시계 방향으로 90°와 같습니다. 오른쪽 모양을 시계 방향으로 90°만큼 돌려 그립니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 19 ===== */
  data.push({ n: 19, name: "보기와 같은 방법으로 한 번 움직이기", page: 118, keyPage: 63, draw: true, variants: [{}],
    make: () => {
      const house = [[0, 2], [2, 1], [4, 2], [4, 5], [3, 5], [3, 3], [2, 3], [2, 4], [1, 4], [1, 2]], moved = movePts(house, ["L90"], 5);
      const given = [[0, 1], [1, 1], [1, 0], [3, 0], [3, 2], [5, 2], [3, 4], [2, 4]], ans = movePts(given, ["L90"], 5);
      const u = 24, pad = 8, w = 5 * u, gap = 40, W = pad * 2 + 2 * w + gap + 20, Hbox = 18 + w + 14;
      const sample = `<rect x='${pad}' y='${pad}' width='${W - pad * 2}' height='${Hbox}' rx='8' fill='none' stroke='${INK}' stroke-width='1.2'/>${txt(pad + 8, pad + 14, "보기", { s: 12, w: 700, a: "start" })}`;
      const x1 = pad + 10, x2 = x1 + w + gap, yb = pad + 22;
      const top = sample + panel(x1, yb, 5, 5, u, [P(house, GIVEN)]) + panel(x2, yb, 5, 5, u, [P(moved, GIVEN)]) + conn(x1 + w + 6, x2 - 6, yb + w / 2, false);
      const y2 = pad + Hbox + 22, bottom = (figs) => panel(x1, y2, 5, 5, u, [P(given, GIVEN)]) + panel(x2, y2, 5, 5, u, figs) + conn(x1 + w + 6, x2 - 6, y2 + w / 2, false);
      const H = y2 + w + pad;
      return {
        prompt: `보기와 같은 방법으로 도형을 한 번 움직였을 때의 모양을 그려라.<br>${mk(W, H, "보기에서 집 모양이 움직인 모양으로 바뀌고 아래에서 다른 도형을 같은 방법으로 움직여 그리는 그림", top + bottom([]))}`,
        answer: DONE,
        answerVisual: mk(W, H, "보기와 같은 방법으로 움직인 도형", top + bottom([P(ans, ANS)])),
        solution: "보기와 같은 방법으로 움직인 모양을 구합니다. 보기에서 집 모양은 지붕이 위쪽에서 왼쪽으로 옮겨 갔습니다. 이것은 시계 반대 방향으로 90°만큼 돌린 것입니다. 같은 방법으로 주어진 도형을 시계 반대 방향으로 90°만큼 돌립니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 20 ===== */
  data.push({ n: 20, name: "여러 번 움직인 뒤 모양에서 처음 도형 구하기", page: 118, keyPage: 63, draw: true, variants: [{}],
    make: () => {
      const result = rows(["#####", "....#", ".#..#", ".####", ".#..."]);
      // 처음 도형 → (위쪽으로 밀기) → 왼쪽으로 3번 뒤집기 → 시계 방향 90° 5번 돌리기 = 오른쪽 모양, 거꾸로 되돌린다
      const ans = moveCells(result, rep("L90", 5).concat(rep("H", 3)), 5);
      return {
        prompt: `어떤 도형을 위쪽으로 밀고, 왼쪽으로 3번 뒤집은 뒤 시계 방향으로 90°만큼 5번 돌린 모양이 오른쪽과 같았다. 도형의 처음 모양을 그려 보아라.<br>${pair({ r: [C(result, GRAY)], dots: true, aria: "왼쪽은 빈 모눈이고 오른쪽에 움직인 뒤의 회색 도형이 그려진 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [C(ans, ANS)], cap: "처음 모양", aria: "처음 모양" }),
        solution: "처음 모양을 구합니다. 움직인 순서의 반대로 하나씩 되돌립니다. 시계 방향으로 90°만큼 5번 돌린 것은 시계 방향으로 90°만큼 1번 돌린 것과 같으므로, 오른쪽 모양을 시계 반대 방향으로 90°만큼 돌립니다. 왼쪽으로 3번 뒤집은 것은 한 번 뒤집은 것과 같으므로 한 번 더 뒤집습니다. 위쪽으로 민 것은 모양을 바꾸지 않습니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 21 ===== */
  data.push({ n: 21, name: "시계 반대 방향으로 돌려 붙인 무늬의 20번째 칸", page: 118, keyPage: 63, draw: true, variants: [{}],
    make: () => {
      const sq = (x, y, s, k, st) => {
        const q = pts => movePts(pts, rep("L90", k), 1).map(p => `${r1(x + p[0] * s)},${r1(y + p[1] * s)}`).join(" "), m = (a, b) => movePts([a, b], rep("L90", k), 1).map(p => `${r1(x + p[0] * s)} ${r1(y + p[1] * s)}`);
        const d1 = m([0, 1], [1, 0]), d2 = m([0, 0], [.5, .5]);
        return `<rect x='${x}' y='${y}' width='${s}' height='${s}' fill='#fff' stroke='${INK}' stroke-width='1.6'/><polygon points='${q([[0, 1], [1, 1], [1, 0]])}' fill='${SHADE}' stroke='none'/><path d='M${d1[0]}L${d1[1]}M${d2[0]}L${d2[1]}' fill='none' stroke='${INK}' stroke-width='${st}'/><rect x='${x}' y='${y}' width='${s}' height='${s}' fill='none' stroke='${INK}' stroke-width='1.6'/>`;
      };
      const s = 50, pad = 8, y = 12, gap = 70, W = pad * 2 + 8 * s + gap, H = y + s + 36, x0 = pad + 4 * s + gap;
      const blank = x => `<rect x='${x}' y='${y}' width='${s}' height='${s}' fill='#fff' stroke='${INK}' stroke-width='1.6'/>`;
      const row = k20 => {
        let b = sq(pad, y, s, 0, 1.4);
        for (let i = 1; i < 4; i++) b += blank(pad + i * s);
        b += txt(pad + 4 * s + gap / 2, y + s / 2 + 6, "···", { s: 20 });
        for (let i = 0; i < 4; i++) b += i === 3 && k20 ? sq(x0 + i * s, y, s, 19, 1.4) : blank(x0 + i * s);
        return b + txt(x0 + 3.5 * s, y + s + 18, "20째 번", { s: 12 });
      };
      return {
        prompt: `모양을 시계 반대 방향으로 90°씩 돌려가며 이어 붙여서 무늬를 만들려고 한다. 20번째 칸에 알맞은 모양을 그려라.<br>${mk(W, H, "첫째 칸에 모양이 있고 20번째 칸이 비어 있는 칸 이어 붙이기 그림", row(false))}`,
        answer: DONE,
        answerVisual: mk(W, H, "20번째 칸에 알맞은 모양을 그려 넣은 그림", row(true)),
        solution: "20번째 칸에 알맞은 모양을 구합니다. 한 칸마다 시계 반대 방향으로 90°씩 돌리므로 4칸마다 처음 모양이 되풀이됩니다. 20번째 모양은 첫째 모양을 19번 돌린 모양입니다. 19를 4로 나누면 몫이 4이고 나머지가 3이므로 3번 돌린 모양과 같습니다. 시계 반대 방향으로 90°를 3번 돌리면 시계 방향으로 90°만큼 돌린 것과 같습니다. 따라서 첫째 모양을 시계 방향으로 90°만큼 돌려 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 23 ===== */
  data.push({ n: 23, name: "규칙에 따라 움직인 30째 도형", page: 118, keyPage: 63, draw: true, variants: [{}],
    make: () => {
      const f1 = [[2, 0], [4, 1], [3, 2], [3, 3], [0, 2]], fig = k => movePts(f1, rep("L90", k), 4), u = 26, pad = 6, w = 4 * u, gap = 40, capH = 18;
      const W = pad * 2 + 3 * w + 2 * gap, rowH = capH + w, H = pad * 2 + 2 * rowH + 8;
      const cell = (x, y, cap, f, st) => txt(x + w / 2, y + 12, cap, { s: 12 }) + panel(x, y + capH, 4, 4, u, f ? [P(f, st)] : []);
      const draw = hi => {
        let b = ""; const xs = i => pad + i * (w + gap), y1 = pad, y2 = pad + rowH + 8;
        ["〈첫째〉", "〈둘째〉", "〈셋째〉"].forEach((c, i) => { b += cell(xs(i), y1, c, fig(i), GIVEN); if (i < 2) b += conn(xs(i) + w + 6, xs(i + 1) - 6, y1 + capH + w / 2, false); });
        b += conn(pad - 4, pad + gap - 10, y2 + capH + w / 2, false);
        b += cell(pad + gap, y2, "〈넷째〉", fig(3), GIVEN) + conn(pad + gap + w + 6, pad + 2 * gap + w - 6, y2 + capH + w / 2, false);
        b += cell(pad + 2 * gap + w, y2, "〈다섯째〉", fig(4), GIVEN) + conn(pad + 2 * gap + 2 * w + 6, pad + 3 * gap + 2 * w - 6, y2 + capH + w / 2, true);
        b += cell(pad + 3 * gap + 2 * w, y2, "〈30째〉", hi ? fig(29) : null, ANS);
        return mk(Math.max(W, pad * 2 + 3 * gap + 3 * w), H, "첫째부터 다섯째까지 도형이 돌아가고 30째 칸이 비어 있는 그림", b);
      };
      return {
        prompt: `일정한 규칙으로 도형을 움직인 것이다. 30째에 올 알맞은 도형을 그려 보아라.<br>${draw(false)}`,
        answer: DONE, answerVisual: draw(true),
        solution: "30째에 올 도형을 구합니다. 한 번 움직일 때마다 도형을 시계 반대 방향으로 90°만큼 돌립니다. 4번 돌리면 처음 모양이 되므로 4개마다 같은 모양이 되풀이됩니다. 30째 도형은 첫째 도형을 29번 돌린 모양입니다. 29를 4로 나누면 몫이 7이고 나머지가 1이므로 1번 돌린 모양과 같습니다. 따라서 30째 도형은 둘째 도형과 같으므로 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 24 ===== */
  data.push({ n: 24, name: "뒤집고 돌린 뒤의 모양 그리기", page: 118, keyPage: 63, draw: true, variants: [{}],
    make: () => {
      const cells = rows([".....", "...#.", ".#.##", ".###.", "....."]), ans = moveCells(cells, rep("H", 5).concat(rep("R180", 9)), 5);
      return {
        prompt: `도형을 왼쪽으로 5번 뒤집고 시계 방향으로 180°만큼 9번 돌린 모양을 그려 보아라.<br>${pair({ l: [C(cells, GIVEN)], dots: true, aria: "왼쪽에 도형이 그려지고 오른쪽은 빈 모눈인 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [C(ans, ANS)], aria: "왼쪽으로 5번 뒤집고 180°씩 9번 돌린 모양" }),
        solution: "움직인 모양을 구합니다. 왼쪽으로 5번 뒤집은 것은 홀수 번이므로 한 번 뒤집은 것과 같습니다. 시계 방향으로 180°만큼 9번 돌린 것도 홀수 번이므로 한 번 돌린 것과 같습니다. 왼쪽으로 한 번 뒤집은 뒤 180°만큼 돌리면 위쪽으로 한 번 뒤집은 것과 같습니다. 따라서 도형을 위쪽으로 뒤집은 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 25 ===== */
  data.push({ n: 25, name: "규칙에 따라 움직인 숫자 4의 빈 곳 채우기", page: 119, keyPage: 64, draw: true, variants: [{}],
    make: () => {
      const s = 54, pad = 6, gap = 24;
      const four = (x, y, op) => {
        const g = `<path d='M33 7L10 33H42M33 7V46' fill='none' stroke='${INK}' stroke-width='6' stroke-linejoin='miter'/>`, c = s / 2;
        const t = op === "R180" ? `rotate(180 ${c} ${c})` : op === "V" ? `translate(0 ${s}) scale(1 -1)` : op === "H" ? `translate(${s} 0) scale(-1 1)` : "";
        return `<g transform='translate(${x} ${y})'><rect x='0' y='0' width='${s}' height='${s}' fill='#fff' stroke='${INK}' stroke-width='1.4'/><g transform='${t}' ${""}>${g}</g></g>`;
      };
      const states = ["", "R180", "V", "H", "", "R180"];
      const draw = fill => { let b = ""; states.forEach((op, i) => { const x = pad + i * (s + gap); b += i === 5 && !fill ? `<rect x='${x}' y='${pad}' width='${s}' height='${s}' fill='#fff' stroke='${INK}' stroke-width='1.4'/>` : four(x, pad, op); if (i < 5) b += conn(x + s + 3, x + s + gap - 2, pad + s / 2, false); }); return mk(pad * 2 + 6 * s + 5 * gap, pad * 2 + s, "숫자 4가 규칙에 따라 움직이는 여섯 칸 중 마지막 칸이 비어 있는 그림", b); };
      return {
        prompt: `일정한 규칙으로 움직인 모양을 그린 것이다. 빈 곳에 알맞은 모양을 그려 보아라.<br>${draw(false)}`,
        answer: DONE, answerVisual: draw(true),
        solution: "빈 곳에 알맞은 모양을 구합니다. 첫째 4를 180°만큼 돌리면 둘째 모양이 됩니다. 둘째 모양을 오른쪽으로 뒤집으면 셋째 모양이 되고, 셋째 모양을 180°만큼 돌리면 넷째 모양이 됩니다. 넷째 모양을 오른쪽으로 뒤집으면 다섯째 모양이 되어 첫째와 같아집니다. 그러므로 180°만큼 돌리기와 오른쪽으로 뒤집기를 번갈아 합니다. 다섯째 모양을 180°만큼 돌리면 여섯째 모양이므로 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 26 ===== */
  const FIRST26 = { H: "오른쪽으로 뒤집고", V: "위쪽으로 뒤집고", R90: "시계 방향으로 90°만큼 돌리고", L90: "시계 반대 방향으로 90°만큼 돌리고", R180: "시계 방향으로 180°만큼 돌리고" };
  const LAST26 = { H: "오른쪽으로 뒤집은", V: "위쪽으로 뒤집은", R90: "시계 방향으로 90°만큼 돌린", L90: "시계 반대 방향으로 90°만큼 돌린", R180: "시계 방향으로 180°만큼 돌린" };
  data.push({ n: 26, name: "움직인 도형의 색칠되는 칸의 수의 합", page: 119, keyPage: 64,
    variants: [{ r: ["##.", ".#.", ".##"], ops: ["H", "R90"] }, { r: ["##.", "#..", "#.#"], ops: ["V", "R180"] }, { r: ["###", "#..", "..#"], ops: ["R180", "H"] }, { r: [".#.", "###", "#.."], ops: ["R90", "V"] }],
    make: ({ r, ops }) => {
      const cells = rows(r), mid = moveCells(cells, [ops[0]], 3), res = moveCells(cells, ops, 3), nums = res.map(([a, b]) => a * 3 + b + 1).sort((p, q) => p - q), sum = nums.reduce((p, q) => p + q, 0), u = 46;
      const numbered = (x, y) => { let b = grid(x, y, 3, 3, u); for (let i = 0; i < 9; i++) b += txt(x + (i % 3) * u + u / 2, y + Math.floor(i / 3) * u + u / 2 + 8, String(i + 1), { s: 24 }); return b; };
      const b = panel(8, 8, 3, 3, u, [C(cells, GRAY)]) + numbered(8 + 3 * u + 50, 8);
      return {
        prompt: `왼쪽 도형을 ${FIRST26[ops[0]]} ${LAST26[ops[1]]} 도형을 오른쪽에 그리려고 한다. 이때 색칠되는 칸에 적힌 수들의 합을 구하여라.<br>${mk(8 * 2 + 6 * u + 50, 8 * 2 + 3 * u, "왼쪽은 3×3 칸에 회색 칸이 있는 도형이고 오른쪽은 1부터 9까지 수가 적힌 3×3 칸인 그림", b)}`,
        answer: String(sum),
        solution: `색칠되는 칸에 적힌 수의 합을 구합니다. 왼쪽 도형을 문제의 순서대로 움직인 모양을 오른쪽 칸에 그립니다. 색칠되는 칸에 적힌 수는 ${nums.join(", ")}입니다. 이 수들을 모두 더하면 ${nums.join("+")}=${sum}입니다. 따라서 색칠되는 칸에 적힌 수들의 합은 ${sum}입니다.`
      };
    } });

  /* ===== 27 ===== */
  data.push({ n: 27, name: "9번 뒤집고 7번 돌린 모양 그리기", page: 119, keyPage: 64, draw: true, variants: [{}],
    make: () => {
      const pts = [[0, 1], [4, 1], [4, 3], [2, 4], [2, 5], [1, 5], [1, 3], [3, 2], [0, 2]], ans = movePts(pts, rep("H", 9).concat(rep("R180", 7)), 5);
      return {
        prompt: `왼쪽 도형을 오른쪽으로 9번 뒤집은 뒤 시계 방향으로 180°만큼 7번 돌린 모양을 오른쪽에 그려 보아라.<br>${pair({ l: [P(pts, GIVEN)], dots: true, aria: "왼쪽에 도형이 그려지고 오른쪽은 빈 모눈인 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], aria: "오른쪽으로 9번 뒤집고 180°씩 7번 돌린 모양" }),
        solution: "움직인 모양을 구합니다. 오른쪽으로 9번 뒤집은 것은 홀수 번이므로 한 번 뒤집은 것과 같습니다. 시계 방향으로 180°만큼 7번 돌린 것도 홀수 번이므로 한 번 돌린 것과 같습니다. 오른쪽으로 한 번 뒤집은 뒤 180°만큼 돌리면 위쪽으로 한 번 뒤집은 것과 같습니다. 따라서 도형을 위쪽으로 뒤집은 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 28 ===== */
  data.push({ n: 28, name: "돌린 뒤 뒤집은 모양에서 처음 모양 구하기", page: 119, keyPage: 64, draw: true, variants: [{}],
    make: () => {
      const moved = [[1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [2, 2], [2, 3], [4, 3], [4, 4], [1, 4]], ans = movePts(moved, ["V", "R90"], 5);
      return {
        prompt: `어떤 도형을 시계 반대 방향으로 90°만큼 돌린 뒤 아래쪽으로 뒤집었더니 오른쪽 모양이 되었다. 처음 모양을 그려 보아라.<br>${pair({ r: [P(moved, GIVEN)], capL: "처음 모양", capR: "움직인 모양", dots: true, aria: "왼쪽은 빈 모눈이고 오른쪽에 움직인 모양이 그려진 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], cap: "처음 모양", aria: "처음 모양" }),
        solution: "처음 모양을 구합니다. 움직인 순서의 반대로 되돌립니다. 마지막에 아래쪽으로 뒤집었으므로 오른쪽 모양을 위쪽으로 뒤집습니다. 그 앞에 시계 반대 방향으로 90°만큼 돌렸으므로 시계 방향으로 90°만큼 돌립니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 29 ===== */
  data.push({ n: 29, name: "뒤집고 돌린 뒤 모양에서 처음 모양 구하기", page: 119, keyPage: 64, draw: true, variants: [{}],
    make: () => {
      const moved = [[4, 0], [0, 1], [0, 3], [4, 5]], ans = movePts(moved, ["L90", "V"], 5);
      return {
        prompt: `어떤 도형을 아래쪽으로 3번 뒤집고 시계 방향으로 90°만큼 5번 돌린 모양이 오른쪽과 같았다. 도형의 처음 모양을 그려 보아라.<br>${pair({ r: [P(moved, GIVEN)], capL: "〈처음 모양〉", capR: "〈움직인 모양〉", dots: true, aria: "왼쪽은 빈 모눈이고 오른쪽에 움직인 모양이 그려진 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], cap: "〈처음 모양〉", aria: "처음 모양" }),
        solution: "처음 모양을 구합니다. 아래쪽으로 3번 뒤집은 것은 한 번 뒤집은 것과 같고, 시계 방향으로 90°만큼 5번 돌린 것은 한 번 돌린 것과 같습니다. 움직인 순서의 반대로 되돌립니다. 먼저 오른쪽 모양을 시계 반대 방향으로 90°만큼 돌립니다. 그다음 위쪽으로 뒤집습니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 30 ===== */
  data.push({ n: 30, name: "270° 3번 돌리고 3번 뒤집은 모양에서 처음 모양 구하기", page: 119, keyPage: 64, draw: true, variants: [{}],
    make: () => {
      const moved = [[3, 0], [3, 2], [5, 3], [5, 4], [3, 4], [3, 3], [0, 3], [0, 2], [1, 2]], ans = movePts(moved, ["V", "L90"], 5);
      return {
        prompt: `어떤 도형을 시계 방향으로 270°만큼 3번 돌린 뒤 아래쪽으로 3번 뒤집었더니 오른쪽 모양이 되었다. 처음 모양을 그려 보아라.<br>${pair({ r: [P(moved, GIVEN)], capL: "처음 모양", capR: "움직인 모양", dots: true, aria: "왼쪽은 빈 모눈이고 오른쪽에 움직인 모양이 그려진 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], cap: "처음 모양", aria: "처음 모양" }),
        solution: "처음 모양을 구합니다. 시계 방향으로 270°만큼 3번 돌리면 모두 810°이고, 이것은 시계 방향으로 90°만큼 돌린 것과 같습니다. 아래쪽으로 3번 뒤집은 것은 한 번 뒤집은 것과 같습니다. 움직인 순서의 반대로 되돌립니다. 먼저 오른쪽 모양을 위쪽으로 뒤집고, 그다음 시계 반대 방향으로 90°만큼 돌립니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 31 ===== */
  const GL0 = "Ro Lm Bo Rm To Bo Lm To Lo Rm Bm Bo Bo Rm Ro To Lm To To Ro Lm Bo Rm Ro".split(" ");
  const TH = { R: 0, T: 90, L: 180, B: 270 }, TH2 = { 0: "R", 90: "T", 180: "L", 270: "B" };
  const flipG = g => TH2[(180 - TH[g[0]] + 360) % 360] + (g[1] === "o" ? "m" : "o"), turnG = (g, k) => TH2[(TH[g[0]] + 90 * k + 360 * 4) % 360] + g[1];
  const mirrorSome = (list, idx, want) => list.map((g, i) => idx.includes(i) && g[1] === want ? flipG(g) : g);
  const GL = [
    GL0,
    mirrorSome(GL0.map(g => turnG(g, 1)), [0, 7, 14], "o"),
    mirrorSome(GL0.map(g => turnG(g, 2)), [1, 16], "m"),
    mirrorSome(GL0.map(g => turnG(g, -1)), [2, 4, 8, 11, 15, 21], "o")
  ];
  data.push({ n: 31, name: "G 모양을 돌려서 만든 모양의 개수", page: 119, keyPage: 64,
    variants: GL.map(g => ({ g })),
    make: ({ g }) => {
      const R = 12, pitch = 38, gapA = 24, glyph = (cx, cy, code) => {
        const th = TH[code[0]], dir = code[1] === "o" ? -1 : 1, end = th + dir * (360 - gapA), pt = a => [cx + R * Math.cos(a * Math.PI / 180), cy - R * Math.sin(a * Math.PI / 180)];
        const a = pt(th), steps = 30, arcPts = []; for (let k = 0; k <= steps; k++) arcPts.push(pt(th + dir * (360 - gapA) * k / steps));
        return `<path d='M${arcPts.map(q => `${r1(q[0])} ${r1(q[1])}`).join("L")}M${r1(a[0])} ${r1(a[1])}L${cx} ${cy}' fill='none' stroke='${INK}' stroke-width='3.2' stroke-linejoin='round' stroke-linecap='round'/>`;
      };
      let b = ""; g.forEach((code, i) => { b += glyph(24 + (i % 6) * pitch, 24 + Math.floor(i / 6) * pitch, code); });
      const cnt = g.filter(c => c[1] === "o").length;
      const sample = glyph(14, 14, "Ro"), head = mk(30, 30, "기준이 되는 G 모양", sample);
      return {
        prompt: `${head.replace("margin:8px auto", "margin:0 4px;display:inline-block;vertical-align:middle")}모양을 이용하여 다음 무늬를 만들었다. ${head.replace("margin:8px auto", "margin:0 4px;display:inline-block;vertical-align:middle")}모양을 돌려서 만든 모양은 모두 몇 개인지 구하여라.<br>${mk(24 * 2 + 5 * pitch, 24 * 2 + 3 * pitch, "여섯 칸 네 줄로 G 모양이 여러 방향으로 놓인 무늬", b)}`,
        answer: `${cnt}개`,
        solution: `돌려서 만든 모양의 개수를 구합니다. 돌리기를 하면 G 모양의 틈과 막대의 위치 관계는 그대로이고 방향만 달라집니다. 뒤집은 모양은 틈과 막대의 위치 관계가 거꾸로입니다. 무늬 24개 중 뒤집은 모양은 ${24 - cnt}개입니다. 따라서 돌려서 만든 모양은 24−${24 - cnt}=${cnt}(개)입니다.`
      };
    } });

  /* ===== 32 ===== */
  data.push({ n: 32, name: "270° 돌린 뒤 아래쪽으로 뒤집은 모양 그리기", page: 119, keyPage: 64, draw: true, variants: [{}],
    make: () => {
      const pts = [[1, 2], [2, 2], [2, 1], [5, 1], [2, 4], [2, 3], [1, 3]], rot = movePts(pts, rep("R90", 3), 5), flip = movePts(rot, ["V"], 5);
      const u = 26, pad = 6, w = 5 * u, x2 = pad + w + 56, W = x2 + w + pad, y2 = pad + w + 30, H = y2 + w + pad;
      const axis = `<path d='M${x2 - 6} ${pad + w + 15}H${x2 + w + 6}' fill='none' stroke='${INK}' stroke-width='1.2' stroke-dasharray='5 3'/>`;
      const draw = (r, f) => mk(W, H, "왼쪽에 도형이 그려지고 오른쪽에 위아래로 빈 모눈이 두 개 있는 그림", panel(pad, pad, 5, 5, u, [P(pts, f ? { sw: 1.3 } : GIVEN)]) + panel(x2, pad, 5, 5, u, r ? [P(rot, ANS)] : []) + axis + panel(x2, y2, 5, 5, u, f ? [P(flip, ANS)] : []) + conn(pad + w + 6, x2 - 8, pad + w / 2, false));
      return {
        prompt: `도형을 시계 방향으로 270°만큼 돌리고 아래쪽으로 뒤집었을 때의 모양을 그려 보아라.<br>${draw(false, false)}`,
        answer: DONE, answerVisual: draw(true, true),
        solution: "움직인 모양을 구합니다. 먼저 도형을 시계 방향으로 270°만큼 돌립니다. 시계 방향으로 270°는 시계 반대 방향으로 90°와 같습니다. 돌린 모양을 아래쪽으로 뒤집으면 위와 아래가 서로 바뀝니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 33·34·35 공통: 여러 번 움직인 모양과 같은 한 번의 움직임 ===== */
  const W2 = { H: "오른쪽으로 뒤집은", V: "위쪽으로 뒤집은", R90: "시계 방향으로 90°만큼 돌린", L90: "시계 반대 방향으로 90°만큼 돌린", R180: "시계 방향으로 180°만큼 돌린" };
  // step: {t:"H"|"V"|"R90"|"L90"|"R180"|"S", k, label, ccw}
  const stepOps = steps => steps.flatMap(s => s.t === "S" ? [] : rep(s.t, s.k));
  const stepSolution = steps => {
    const eff = [], out = [];
    for (const s of steps) {
      if (s.t === "S") { out.push("밀기는 모양을 바꾸지 않습니다."); continue; }
      if (s.t === "H" || s.t === "V") { const odd = s.k % 2 === 1, w = s.t === "H" ? "오른쪽(왼쪽)" : "위쪽(아래쪽)"; out.push(odd ? `${w}으로 ${s.k}번 뒤집은 것은 홀수 번이므로 한 번 뒤집은 것과 같습니다.` : `${w}으로 ${s.k}번 뒤집은 것은 짝수 번이므로 처음 모양과 같습니다.`); if (odd) eff.push(s.t); }
      else {
        const deg = s.t === "R180" ? 180 : 90, cw = !(s.ccw || s.t === "L90"), tot = deg * s.k, rem = tot % 360, kind = cw ? "시계" : "시계 반대";
        out.push(`${kind} 방향으로 ${deg}°만큼 ${s.k}번 돌리면 ${deg}°×${s.k}=${tot}°이므로 ${rem === 0 ? "처음 모양과 같습니다" : `${kind} 방향으로 ${rem}°만큼 돌린 것과 같습니다`}.`);
        if (rem) eff.push(rem === 180 ? "R180" : (cw === (rem === 90) ? "R90" : "L90"));
      }
    }
    return { out, eff };
  };
  const solve3 = steps => {
    const net = netOf(stepOps(steps)), { out, eff } = stepSolution(steps);
    return { net, solution: `한 번 움직인 방법을 구합니다. ${out.join(" ")} ${eff.length >= 2 ? `${eff.map(e => W2[e]).join(" 뒤 ")} 모양은 ${W2[net]} 모양과 같습니다. ` : ""}따라서 한 번 움직인 방법은 ${NET_SHORT[net]}입니다.` };
  };
  const side = (text, svg) => `<div style='display:flex;flex-wrap:wrap;gap:14px;align-items:center'><div style='flex:1 1 230px'>${text}</div><div style='flex:0 0 auto'>${svg.replace(/width:min\(100%,(\d+)px\)/, "width:$1px;max-width:100%").replace("margin:8px auto", "margin:0")}</div></div>`;

  /* ===== 33 ===== */
  const PEN = [[[2, 0], [5, 2], [4, 4], [2, 4], [1, 2]], [[0, 4], [2, 0], [5, 1], [5, 5], [0, 5]], [[1, 1], [4, 2], [3, 4], [2, 4], [2, 2]], [[0, 4], [1, 1], [2, 2], [3, 0], [4, 4]]];
  const V33 = [
    { pts: PEN[0], steps: [{ t: "H", k: 5, label: "왼쪽으로 5번 뒤집고" }, { t: "V", k: 3, label: "아래쪽으로 3번 뒤집은" }] },
    { pts: PEN[1], steps: [{ t: "H", k: 7, label: "오른쪽으로 7번 뒤집고" }, { t: "V", k: 4, label: "위쪽으로 4번 뒤집은" }] },
    { pts: PEN[2], steps: [{ t: "V", k: 5, label: "아래쪽으로 5번 뒤집고" }, { t: "H", k: 4, label: "왼쪽으로 4번 뒤집은" }] },
    { pts: PEN[3], steps: [{ t: "R90", k: 3, label: "시계 방향으로 90°만큼 3번 돌리고" }, { t: "R180", k: 2, label: "시계 방향으로 180°만큼 2번 돌린" }] }
  ];
  data.push({ n: 33, name: "여러 번 뒤집거나 돌린 모양과 같은 한 번의 움직임(1)", page: 120, keyPage: 65, variants: V33,
    make: ({ pts, steps }) => {
      const sv = one({ N: 5, u: 28, figs: [P(pts, GIVEN)], aria: "오각형 모양의 도형이 그려진 모눈" }), { net, solution } = solve3(steps);
      return { prompt: side(`오른쪽 도형을 ${steps.map(s => s.label).join(" ")} 도형은 오른쪽 도형을 한 번 움직였을 때의 도형과 모양이 같다. 한 번 움직인 방법을 써라.`, sv), answer: NET_ANS[net], solution };
    } });

  /* ===== 34 ===== */
  const R34 = [rows(["...##", "####.", "...#.", ".###.", "...#."]), rows([".#...", ".#..#", ".####", "....#", "#####"]), rows([".####", ".#..#", ".#..#", "###.#", "....#"]), rows(["...#.", "...#.", ".####", ".#.#.", ".#.#."])];
  const V34 = [
    { cells: R34[0], steps: [{ t: "H", k: 5, label: "오른쪽으로 5번 뒤집은 뒤" }, { t: "V", k: 1, label: "위쪽으로 뒤집은" }] },
    { cells: R34[1], steps: [{ t: "V", k: 3, label: "위쪽으로 3번 뒤집은 뒤" }, { t: "S", k: 0, label: "오른쪽으로 8번 민" }] },
    { cells: R34[2], steps: [{ t: "R180", k: 4, label: "시계 방향으로 180°만큼 4번 돌린 뒤" }, { t: "H", k: 3, label: "오른쪽으로 3번 뒤집은" }] },
    { cells: R34[3], steps: [{ t: "L90", k: 5, label: "시계 반대 방향으로 90°만큼 5번 돌린 뒤" }, { t: "L90", k: 2, label: "시계 반대 방향으로 90°만큼 2번 더 돌린" }] }
  ];
  data.push({ n: 34, name: "여러 번 뒤집거나 돌린 모양과 같은 한 번의 움직임(2)", page: 120, keyPage: 65, variants: V34,
    make: ({ cells, steps }) => {
      const sv = one({ N: 5, u: 28, figs: [C(cells, GIVEN)], aria: "칸으로 이루어진 도형이 그려진 모눈" }), { net, solution } = solve3(steps);
      return { prompt: side(`오른쪽 도형을 ${steps.map(s => s.label).join(" ")} 모양은 오른쪽 도형을 어떤 방법으로 한 번 움직인 모양과 같은지 써라.`, sv), answer: NET_ANS[net], solution };
    } });

  /* ===== 35 ===== */
  const R35 = [rows([".#...", ".#..#", ".####", "....#", "#####"]), rows(["...##", "####.", "...#.", ".###.", "...#."]), rows([".....", "...#.", ".#.##", ".###.", "....."]), rows([".##..", "####.", ".#...", ".####", "....#"])];
  const V35 = [
    { cells: R35[0], steps: [{ t: "R180", k: 3, ccw: true, label: "시계 반대 방향으로 180°만큼 3번 돌린 뒤" }, { t: "V", k: 7, label: "아래쪽으로 7번 뒤집고" }, { t: "S", k: 0, label: "오른쪽으로 10번 밀었을 때의" }] },
    { cells: R35[1], steps: [{ t: "L90", k: 5, label: "시계 반대 방향으로 90°만큼 5번 돌린 뒤" }, { t: "V", k: 4, label: "아래쪽으로 4번 뒤집고" }, { t: "S", k: 0, label: "왼쪽으로 3번 밀었을 때의" }] },
    { cells: R35[2], steps: [{ t: "H", k: 4, label: "오른쪽으로 4번 뒤집은 뒤" }, { t: "R180", k: 3, label: "시계 방향으로 180°만큼 3번 돌리고" }, { t: "S", k: 0, label: "위쪽으로 6번 밀었을 때의" }] },
    { cells: R35[3], steps: [{ t: "V", k: 3, label: "위쪽으로 3번 뒤집은 뒤" }, { t: "R90", k: 4, label: "시계 방향으로 90°만큼 4번 돌리고" }, { t: "S", k: 0, label: "오른쪽으로 7번 밀었을 때의" }] }
  ];
  data.push({ n: 35, name: "여러 번 돌리고 뒤집고 민 모양과 같은 한 번의 움직임", page: 120, keyPage: 65, variants: V35,
    make: ({ cells, steps }) => {
      const sv = one({ N: 5, u: 28, figs: [C(cells, GIVEN)], aria: "칸으로 이루어진 도형이 그려진 모눈" }), { net, solution } = solve3(steps);
      return { prompt: side(`오른쪽 도형을 ${steps.map(s => s.label).join(" ")} 모양은 오른쪽 도형을 어떤 방법으로 한 번 움직인 모양과 같은지 써라.`, sv), answer: NET_ANS[net], solution };
    } });

  /* ===== 36 ===== */
  data.push({ n: 36, name: "16번 뒤집고 10번 돌린 모양에서 처음 모양 구하기", page: 120, keyPage: 65, draw: true, variants: [{}],
    make: () => {
      const moved = [[2, 1], [3, 1], [3, 3], [4, 4], [1, 3]], ans = movePts(moved, ["R180"], 5);
      return {
        prompt: `어떤 도형을 16번 뒤집은 뒤 시계 반대 방향으로 90°만큼 10번 돌렸더니 오른쪽과 같은 모양이 되었다. 처음 모양을 그려 보아라.<br>${pair({ r: [P(moved, GIVEN)], capL: "처음 모양", capR: "움직인 모양", aria: "왼쪽은 빈 모눈이고 오른쪽에 움직인 모양이 그려진 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], cap: "처음 모양", aria: "처음 모양" }),
        solution: "처음 모양을 구합니다. 16번 뒤집은 것은 짝수 번이므로 처음 모양과 같습니다. 시계 반대 방향으로 90°만큼 10번 돌리면 90°×10=900°이고, 900°는 360°를 2번 돌고 180°를 더 돌린 것과 같습니다. 그러므로 처음 모양을 180°만큼 돌린 것이 오른쪽 모양입니다. 오른쪽 모양을 180°만큼 돌리면 처음 모양이 되므로 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 37 ===== */
  data.push({ n: 37, name: "규칙에 따라 움직인 열째 도형", page: 120, keyPage: 65, draw: true, variants: [{}],
    make: () => {
      const f = [rows([".#..", ".###", ".#.#", ".#.#"])]; f.push(moveCells(f[0], ["V"], 4)); f.push(moveCells(f[1], ["H"], 4)); f.push(moveCells(f[2], ["V"], 4)); f.push(moveCells(f[3], ["H"], 4)); f.push(moveCells(f[4], ["V"], 4));
      const tenth = f[1];
      const u = 22, w = 4 * u, gap = 26, pad = 6, capH = 14, W = pad * 2 + 4 * w + 3 * gap, rowH = w, H = pad * 2 + 2 * rowH + 20 + capH;
      const draw = hi => {
        let b = ""; const y1 = pad, y2 = pad + rowH + 20;
        for (let i = 0; i < 4; i++) { const x = pad + i * (w + gap); b += panel(x, y1, 4, 4, u, [C(f[i], GRAY)]); if (i < 3) b += conn(x + w + 3, x + w + gap - 2, y1 + w / 2, false); }
        b += conn(pad - 2, pad + gap - 6, y2 + w / 2, false);
        const x5 = pad + gap, x6 = x5 + w + gap, x10 = x6 + w + 2 * gap + 18;
        b += panel(x5, y2, 4, 4, u, [C(f[4], GRAY)]) + conn(x5 + w + 3, x6 - 3, y2 + w / 2, false) + panel(x6, y2, 4, 4, u, [C(f[5], GRAY)]) + conn(x6 + w + 3, x10 - 3, y2 + w / 2, true);
        b += txt(x10 + w / 2, y2 - 4, "열째", { s: 11 }) + panel(x10, y2, 4, 4, u, hi ? [C(tenth, ANS)] : []);
        return mk(W, H, "규칙에 따라 도형이 움직이는 여섯 칸과 열째 빈 칸이 있는 그림", b);
      };
      return {
        prompt: `규칙에 따라 도형을 움직인 것이다. 열째에 알맞은 도형을 그려 보아라.<br>${draw(false)}`,
        answer: DONE, answerVisual: draw(true),
        solution: "열째에 알맞은 도형을 구합니다. 첫째 도형을 위쪽으로 뒤집으면 둘째 도형이 되고, 둘째 도형을 오른쪽으로 뒤집으면 셋째 도형이 됩니다. 이렇게 위쪽으로 뒤집기와 오른쪽으로 뒤집기를 번갈아 하면 다섯째 도형은 첫째 도형과 같아집니다. 그러므로 4개마다 같은 모양이 되풀이됩니다. 열째 도형은 10을 4로 나눈 나머지가 2이므로 둘째 도형과 같습니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 38 ===== */
  data.push({ n: 38, name: "잘못 뒤집고 돌린 도형에서 바르게 움직인 모양 구하기", page: 120, keyPage: 65, draw: true, variants: [{}],
    make: () => {
      const wrong = rows(["...#.", "...#.", ".####", ".#.#.", ".#.#."]), ans = moveCells(wrong, ["L90", "H", "H", "L90"], 5);
      return {
        prompt: `어떤 도형을 오른쪽으로 뒤집은 뒤 시계 반대 방향으로 90°만큼 돌려야 할 것을 잘못하여 오른쪽으로 뒤집은 뒤 시계 방향으로 90°만큼 돌렸더니 왼쪽 도형이 되었다. 바르게 움직였을 때의 도형을 오른쪽에 그려 보아라.<br>${pair({ l: [C(wrong, GIVEN)], capL: "잘못 움직인 도형", capR: "바르게 움직였을 때의 도형", aria: "왼쪽에 잘못 움직인 도형이 그려지고 오른쪽은 빈 모눈인 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [C(ans, ANS)], cap: "바르게 움직였을 때의 도형", aria: "바르게 움직였을 때의 도형" }),
        solution: "바르게 움직였을 때의 도형을 구합니다. 왼쪽 도형은 처음 도형을 오른쪽으로 뒤집은 뒤 시계 방향으로 90°만큼 돌린 것입니다. 왼쪽 도형을 시계 반대 방향으로 90°만큼 돌린 뒤 오른쪽으로 뒤집으면 처음 도형이 됩니다. 바르게 움직인 것은 처음 도형을 오른쪽으로 뒤집은 뒤 시계 반대 방향으로 90°만큼 돌린 것입니다. 이것은 왼쪽 도형을 시계 반대 방향으로 90°씩 두 번, 즉 180°만큼 돌린 것과 같습니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 39 ===== */
  data.push({ n: 39, name: "3번 뒤집고 3번 돌린 모양 그리기", page: 120, keyPage: 65, draw: true, variants: [{}],
    make: () => {
      const pts = [[0, 4], [1, 1], [2, 2], [3, 0], [4, 4]], ans = movePts(pts, rep("V", 3).concat(rep("R90", 3)), 5);
      return {
        prompt: `도형을 위쪽으로 3번 뒤집은 뒤 시계 방향으로 90°만큼 3번 돌렸을 때의 도형을 그려 보아라.<br>${pair({ l: [P(pts, GIVEN)], dots: true, aria: "왼쪽에 산 모양 도형이 그려지고 오른쪽은 빈 모눈인 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], aria: "위쪽으로 3번 뒤집고 90°씩 3번 돌린 도형" }),
        solution: "움직인 도형을 구합니다. 위쪽으로 3번 뒤집은 것은 홀수 번이므로 한 번 뒤집은 것과 같습니다. 시계 방향으로 90°만큼 3번 돌리면 270°이므로 시계 반대 방향으로 90°만큼 돌린 것과 같습니다. 먼저 도형을 위쪽으로 뒤집고 그 모양을 시계 방향으로 270°만큼 돌립니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ---------- 등록: 기존 파일들과 같은 방식 ---------- */
  const custom = new Map(), types = [];
  for (const item of data) {
    const id = `4-1s-u4-practice-${item.n}-original`;
    if (unit.subunits.flatMap(g => g.types).some(t => t.id === id)) continue;
    const pools = item.variants.map(v => item.make(v));
    const type = { id, number: item.n, typeNumber: item.n, book: "silryeok", sourceTier: "silryeok", name: item.name, label: item.name, sourceItemId: id, sourceItemLabel: `확인학습 ${item.n}번`, sourceSection: "practice", sourcePdfPage: item.page, sourcePrintedPage: item.page, sourceVerified: true, publisherKeyVerified: item.publisherKeyVerified !== false, sourceMeta: { answerPdfPage: item.keyPage, questionNumber: item.n, matchBasis: `본책 ${item.page}쪽·답지 PDF ${item.keyPage}쪽 직접 대조` }, generatorKey: "silryeok41MovePracticeA", generationMode: "fixed-verified-pool", implementationStatus: "fixed-verified-pool", reviewLocked: false, reviewReason: item.reviewReason || `실력 본책 ${item.page}쪽 원문과 답지 PDF ${item.keyPage}쪽을 대조하고 이동 결과를 좌표로 독립 계산해 답지 그림과 맞췄습니다.`, difficultyBand: 0, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length, sameForAllDifficulties: true, automaticGrading: !item.draw, answerVisualRequired: !!item.draw, answerVisualStatus: item.draw ? "verified" : "not-required", independentAnswerVerified: true };
    types.push(type); custom.set(id, { type, pools });
  }
  if (types.length) { const group = unit.subunits.find(x => x.name === "확인학습"); if (group) group.types.push(...types); else unit.subunits.push({ id: `${unit.id}-practice`, number: unit.subunits.length + 1, name: "확인학습", types }); }
  const oldKey = engine.generatorKey.bind(engine), oldGenerate = engine.generate.bind(engine);
  engine.generatorKey = type => { const row = custom.get(type?.id); if (!row) return oldKey(type); return type.sourceItemId === row.type.sourceItemId && type.generatorKey === row.type.generatorKey && type.sourceVerified === true && !type.reviewLocked ? row.type.generatorKey : ""; };
  engine.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => { const row = custom.get(type?.id); if (!row) return oldGenerate(type, levelRank, difficultyOffset, seed, variant); if (!engine.generatorKey(type)) return null; const index = ((Number(variant) || 0) % row.pools.length + row.pools.length) % row.pools.length; return { ...row.pools[index], typeId: row.type.id, sourceItemId: row.type.sourceItemId, sourceExact: index === 0, publisherAnswerVerified: row.type.publisherKeyVerified && index === 0, officialAnswerVerified: row.type.publisherKeyVerified && index === 0, independentAnswerVerified: true, generationMode: "fixed-verified-pool", verifiedPoolIndex: index, verifiedVariantCount: row.pools.length, verifiedVariantTarget: row.pools.length }; };
  window.HSE_SILRYEOK41_MOVE_A = data.map(d => ({ n: d.n, name: d.name, variants: d.variants.length }));
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 실력 4단원(평면도형의 이동) 확인학습 41~80번: 원문·답지 대조와 독립 계산이 끝난 문항만 등록한다.
(() => {
  "use strict";
  const semester = window.HSE_CURRICULUM?.semesters.find(x => x.id === "4-1"), engine = window.HSE_GENERATORS;
  const unit = semester?.units.find(x => x.book === "silryeok" && x.number === 4);
  if (!unit || !engine) return;

  /* ---------- 공용 도구 ---------- */
  const INK = "#222", GRAY = "#d0d0d0", MID = "#8a8a8a";
  const svg = (w, h, label, body, max = w) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="display:block;width:min(100%,${max}px);height:auto;margin:8px auto;font-family:inherit">${body}</svg>`;
  const txt = (x, y, s, size = 12, weight = 400, anchor = "middle", extra = "") => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${INK}" stroke="none" text-anchor="${anchor}" dominant-baseline="central" ${extra}>${s}</text>`;
  /* 일곱 획 숫자: 1은 가운데 막대 */
  const SEG = { 0: "abcdef", 2: "abged", 4: "fgbc", 5: "afgcd", 6: "afgedc", 8: "abcdefg", 9: "abcdfg" };
  const digitPath = (d, x, y, w, h) => {
    if (d === 1) return `M${x + w / 2} ${y}V${y + h}`;
    const m = y + h / 2, L = { a: [x, y, x + w, y], b: [x + w, y, x + w, m], c: [x + w, m, x + w, y + h], d: [x, y + h, x + w, y + h], e: [x, m, x, y + h], f: [x, y, x, m], g: [x, m, x + w, m] };
    return [...SEG[d]].map(k => `M${L[k][0]} ${L[k][1]}L${L[k][2]} ${L[k][3]}`).join("");
  };
  const digitsAt = (ds, x, y, w, h, pitch, sw) => `<path d="${ds.map((d, i) => digitPath(d, x + i * pitch, y, w, h)).join("")}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="square"/>`;
  const card = (d, x, y, { cw = 32, ch = 46, dash = false, fill = "#fff", sw = 2.6 } = {}) => `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="4" fill="${fill}" stroke="#444" stroke-width="1.2"${dash ? ' stroke-dasharray="3 2"' : ""}/>${digitsAt([d], x + (cw - 14) / 2, y + (ch - 26) / 2, 14, 26, 0, sw)}`;
  const cardRow = (ds, x, y, opt = {}) => ds.map((d, i) => card(d, x + i * 42, y, { ...opt, dash: opt.dashIf ? opt.dashIf(d) : false })).join("");
  const num = ds => Number(ds.join("")), digs = n => String(n).split("").map(Number);
  const HM = { 0: 0, 1: 1, 2: 5, 5: 2, 8: 8 };           /* 좌우·상하로 뒤집어도 숫자가 되는 경우 */
  const RT = { 0: 0, 1: 1, 2: 2, 5: 5, 6: 9, 8: 8, 9: 6 }; /* 180° 돌려도 숫자가 되는 경우 */
  const lr = ds => [...ds].reverse().map(d => HM[d]);
  const ud = ds => ds.map(d => HM[d]);
  const rot = ds => [...ds].reverse().map(d => RT[d]);
  const joinNum = ds => ds.join("");
  const jong = n => [0, 1, 3, 6, 7, 8].includes(Math.abs(Number(n)) % 10), eul = n => jong(n) ? "을" : "를", ga = n => jong(n) ? "이" : "가", wa = n => jong(n) ? "과" : "와";

  /* ---------- 거울 시계 ---------- */
  const clock = (h, m, mirror) => {
    const cx = 90, cy = 90, r = 80;
    const a = deg => [Math.sin(deg * Math.PI / 180), -Math.cos(deg * Math.PI / 180)];
    let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#333" stroke-width="5"/>`;
    for (let i = 0; i < 60; i++) { const [sx, sy] = a(i * 6), len = i % 5 === 0 ? 7 : 3.5; b += `<path d="M${cx + sx * (r - 3)} ${cy + sy * (r - 3)}L${cx + sx * (r - 3 - len)} ${cy + sy * (r - 3 - len)}" stroke="#333" stroke-width="${i % 5 === 0 ? 1.6 : 0.8}"/>`; }
    for (let n = 1; n <= 12; n++) { const [sx, sy] = a(n * 30); b += txt(cx + sx * 59, cy + sy * 59, n, 14, 400); }
    const hd = ((h % 12) * 30 + m / 2), md = m * 6, [hx, hy] = a(hd), [mx, my] = a(md);
    b += `<path d="M${cx} ${cy}L${cx + mx * 50} ${cy + my * 50}" stroke="#222" stroke-width="2.4" stroke-linecap="round"/>`;
    const hx1 = cx + hx * 30, hy1 = cy + hy * 30, nx = -hy, ny = hx;
    b += `<path d="M${cx} ${cy}L${hx1} ${hy1}" stroke="#222" stroke-width="4" stroke-linecap="round"/><path d="M${hx1 + hx * 10} ${hy1 + hy * 10}L${hx1 + nx * 5} ${hy1 + ny * 5}L${hx1 - nx * 5} ${hy1 - ny * 5}Z" fill="#222" stroke="#222" stroke-width="1" stroke-linejoin="round"/>`;
    b += `<circle cx="${cx}" cy="${cy}" r="3.5" fill="#fff" stroke="#222" stroke-width="1.6"/>`;
    return mirror ? `<g transform="translate(${2 * cx} 0) scale(-1 1)">${b}</g>` : b;
  };

  /* ---------- 칸 속 글자·무늬(2×2) ---------- */
  const GL = { Z: [[.15, .15], [.85, .15], [.85, .5], [.15, .5], [.15, .85], [.85, .85]], U: [[.15, .15], [.85, .15], [.85, .85], [.15, .85]], L: [[.15, .15], [.15, .85], [.85, .85]], R: [[.15, .15], [.85, .15], [.85, .85]] };
  const glyph = (g, x, y, s) => { const pts = GL[g.k].map(([u, v]) => [g.h ? 1 - u : u, g.v ? 1 - v : v]); return `<path d="M${pts.map(p => `${x + p[0] * s} ${y + p[1] * s}`).join("L")}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linejoin="miter"/>`; };
  const gl = (k, h = 0, v = 0) => ({ k, h, v });
  const flipH = g => ({ ...g, h: g.h ? 0 : 1 }), flipV = g => ({ ...g, v: g.v ? 0 : 1 });
  const udGrid = c => [flipV(c[2]), flipV(c[3]), flipV(c[0]), flipV(c[1])];
  const grid2 = (c, x, y, s, kind) => {
    let b = `<rect x="${x}" y="${y}" width="${2 * s}" height="${2 * s}" fill="#fff" stroke="#333" stroke-width="1.4"/><path d="M${x + s} ${y}V${y + 2 * s}M${x} ${y + s}H${x + 2 * s}" stroke="#333" stroke-width="1"/>`;
    if (!c) return b;
    c.forEach((g, i) => { const cx = x + (i % 2) * s, cy = y + Math.floor(i / 2) * s; b += kind === "glyph" ? glyph(g, cx, cy, s) : cellText(g, cx, cy, s); });
    return b;
  };
  const cellText = (g, x, y, s) => `<g transform="translate(${x + s / 2} ${y + s / 2}) scale(${g.h ? -1 : 1} ${g.v ? -1 : 1})">${txt(0, 1, g.t, s * 0.62, 400)}</g>`;
  const arrowR = (x, y) => `<path d="M${x} ${y}H${x + 12}M${x + 7} ${y - 4}L${x + 12} ${y}L${x + 7} ${y + 4}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;

  /* ---------- 문항 ---------- */
  const data = [];

  /* 41 */
  const HALF = { UR: [[0, 0], [1, 0], [1, 1]], LL: [[0, 0], [0, 1], [1, 1]], UL: [[0, 0], [1, 0], [0, 1]], LR: [[1, 0], [1, 1], [0, 1]] };
  const ROT = { UR: "LR", LR: "LL", LL: "UL", UL: "UR" };
  const rotTile = t => { const o = [[null, null], [null, null]]; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) o[j][1 - i] = t[i][j] ? ROT[t[i][j]] : null; return o; };
  const patternCells = T => { const out = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { let t = T; for (let k = 0; k < (r + c) % 4; k++) t = rotTile(t); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) out.push({ row: r * 2 + i, col: c * 2 + j, h: t[i][j], tile: [r, c] }); } return out; };
  const cellSvg = (h, x, y, z, fill) => `<rect x="${x}" y="${y}" width="${z}" height="${z}" fill="#fff" stroke="#555" stroke-width="0.9"/>${h ? `<polygon points="${HALF[h].map(p => `${x + p[0] * z},${y + p[1] * z}`).join(" ")}" fill="${fill}" stroke="#222" stroke-width="1"/>` : ""}`;
  data.push({
    n: 41, name: "돌려 가며 이어 붙인 무늬 완성하기", page: 121, keyPage: 68, draw: true,
    variants: [{ T: [[null, "LL"], ["UR", null]] }, { T: [["UL", null], ["LR", null]] }, { T: [[null, "LR"], ["UR", null]] }, { T: [["LL", "UR"], [null, null]] }],
    make: ({ T }) => {
      const z = 25, gx = 96, gy = 8, cells = patternCells(T), shown = cells.filter(c => c.tile[0] === 0 && c.tile[1] < 2);
      let tile = ""; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) tile += cellSvg(T[i][j], 6 + j * z, 32 + i * z, z, GRAY);
      let blank = ""; for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) blank += cellSvg(null, gx + c * z, gy + r * z, z, GRAY);
      let given = ""; for (const c of shown) given += cellSvg(c.h, gx + c.col * z, gy + c.row * z, z, GRAY);
      const frame = `<rect x="${gx}" y="${gy}" width="${8 * z}" height="${4 * z}" fill="none" stroke="#222" stroke-width="1.6"/><rect x="6" y="32" width="${2 * z}" height="${2 * z}" fill="none" stroke="#222" stroke-width="1.6"/>`;
      const arrow = `<path d="M62 57H80M74 52L81 57L74 62" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
      let full = ""; for (const c of cells) full += cellSvg(c.h, 6 + c.col * z, 6 + c.row * z, z, shown.some(q => q.row === c.row && q.col === c.col && q.h === c.h) ? GRAY : MID);
      return {
        prompt: `오른쪽 무늬는 왼쪽 모양을 돌려 가며 이어 붙여서 만든 것이다. 빈 곳을 완성하여라.<br>${svg(310, 116, "2×2칸 모양과, 이 모양을 돌려 가며 이어 붙이는 가로 8칸 세로 4칸의 무늬. 앞의 두 모양만 그려져 있다", tile + blank + given + frame + arrow, 330)}`,
        answer: "그림 예시 참고",
        answerVisual: svg(220, 112, "빈 곳을 완성한 무늬", full + `<rect x="6" y="6" width="${8 * z}" height="${4 * z}" fill="none" stroke="#222" stroke-width="1.6"/>`, 260),
        solution: `오른쪽 무늬는 왼쪽 모양을 시계 방향으로 90°씩 돌려 가며 이어 붙인 것입니다. 첫째 모양에서 오른쪽으로 한 칸 옮길 때마다, 또 아래쪽으로 한 칸 옮길 때마다 모양을 시계 방향으로 90°만큼 더 돌립니다. 같은 규칙으로 나머지 모양을 차례로 돌려 가며 그리면 무늬가 완성됩니다.`
      };
    }
  });

  /* 48·50 조각 무늬 */
  const MOVE = { id: ([x, y]) => [x, y], lr: ([x, y]) => [1 - x, y], ud: ([x, y]) => [x, 1 - y], r90: ([x, y]) => [1 - y, x], r180: ([x, y]) => [1 - x, 1 - y], r270: ([x, y]) => [y, 1 - x] };
  const polyAt = (polys, move, x, y, z, fill) => polys.map(poly => `<polygon points="${poly.map(p => MOVE[move](p)).map(p => `${(x + p[0] * z).toFixed(1)},${(y + p[1] * z).toFixed(1)}`).join(" ")}" fill="${fill}" stroke="#222" stroke-width="1.2" stroke-linejoin="round"/>`).join("");
  const tileGrid = (layout, polys, ox, oy, z, fill, draw) => { let b = ""; for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) b += `<rect x="${ox + c * z}" y="${oy + r * z}" width="${z}" height="${z}" fill="#fff" stroke="#555" stroke-width="0.9"/>`; if (draw) for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) b += polyAt(polys, layout[r][c], ox + c * z, oy + r * z, z, fill); return b + `<rect x="${ox}" y="${oy}" width="${4 * z}" height="${2 * z}" fill="none" stroke="#222" stroke-width="1.6"/>`; };
  const tileBox = (polys, x, y, z) => `<rect x="${x}" y="${y}" width="${z}" height="${z}" fill="#fff" stroke="#222" stroke-width="1.6"/>` + polyAt(polys, "id", x, y, z, "#b8b8b8");
  const LAY50 = [["id", "lr", "id", "lr"], ["ud", "r180", "ud", "r180"]], LAY48 = [["id", "r90", "id", "r90"], ["r270", "r180", "r270", "r180"]];
  const polyFig = (polys, layout, label) => svg(270, 100, label, tileBox(polys, 8, 30, 44) + `<path d="M62 52H80M74 47L81 52L74 57" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>` + tileGrid(layout, polys, 96, 8, 40, "#c8c8c8", false), 300);
  const polyAns = (polys, layout, label) => svg(180, 96, label, tileGrid(layout, polys, 8, 8, 40, "#c8c8c8", true), 220);
  data.push({
    n: 50, name: "모양을 뒤집어 가며 이어 붙인 무늬", page: 122, keyPage: 69, draw: true,
    variants: [
      { P: [[[0.34, 0], [1, 0], [1, 1], [0.34, 1], [0.34, 0.64], [0.65, 0.64], [0.65, 0.3]]] },
      { P: [[[0.38, 0], [1, 0], [1, 1], [0.38, 1], [0.38, 0.7], [0.7, 0.7], [0.7, 0.35]]] },
      { P: [[[0.25, 0], [1, 0], [1, 1], [0.45, 1], [0.45, 0.6], [0.25, 0.6]]] },
      { P: [[[0, 0.3], [0.6, 0.3], [0.6, 0], [1, 0], [1, 1], [0, 1]]] }
    ],
    make: ({ P }) => ({
      prompt: `모양을 뒤집어 가며 이어 붙여서 무늬를 만들어 보아라.<br>${polyFig(P, LAY50, "왼쪽 정사각형 안의 모양과, 이 모양을 뒤집어 가며 이어 붙일 가로 4칸 세로 2칸의 빈 칸")}`,
      answer: "그림 예시 참고",
      answerVisual: polyAns(P, LAY50, "모양을 뒤집어 가며 이어 붙인 무늬"),
      solution: `첫째 칸에 처음 모양을 그립니다. 둘째 칸에는 첫째 칸의 모양을 오른쪽으로 뒤집은 모양을 그립니다. 셋째 칸과 넷째 칸에도 바로 앞 칸의 모양을 오른쪽으로 한 번씩 뒤집어 그립니다. 아랫줄에는 윗줄의 모양을 각각 아래쪽으로 뒤집어 그리면 무늬가 완성됩니다.`
    })
  });
  data.push({
    n: 48, name: "모양을 돌려 가며 이어 붙인 무늬", page: 121, keyPage: 68, draw: true,
    variants: [
      { P: [[[0.28, 0], [1, 0], [0.28, 0.3]], [[0.28, 0.55], [1, 0.28], [1, 1], [0.28, 1]]] },
      { P: [[[0, 0], [0.6, 0], [0, 0.45]], [[0.35, 1], [1, 0.55], [1, 1]]] },
      { P: [[[0.3, 0], [1, 0], [1, 0.35], [0.3, 0.35]], [[0, 0.55], [0.7, 0.55], [0.7, 1], [0, 1]]] },
      { P: [[[0, 0], [0.5, 0], [0.5, 0.5]], [[1, 0.4], [1, 1], [0.4, 1]]] }
    ],
    make: ({ P }) => ({
      prompt: `모양을 돌려가며 이어 붙여서 무늬를 만들어 보아라.<br>${polyFig(P, LAY48, "왼쪽 정사각형 안의 모양과, 이 모양을 돌려 가며 이어 붙일 가로 4칸 세로 2칸의 빈 칸")}`,
      answer: "그림 예시 참고",
      answerVisual: polyAns(P, LAY48, "모양을 돌려 가며 이어 붙인 무늬"),
      solution: `왼쪽 위 칸에 처음 모양을 그립니다. 오른쪽 칸에는 처음 모양을 시계 방향으로 90°만큼 돌린 모양을 그립니다. 오른쪽 아래 칸에는 180°만큼, 왼쪽 아래 칸에는 270°만큼 돌린 모양을 그립니다. 이렇게 완성한 네 칸 무늬를 오른쪽으로 한 번 더 이어 붙이면 무늬가 완성됩니다.`
    })
  });

  /* 51·52 무늬 그림 */
  const sq = (x, y, z) => `<rect x="${x}" y="${y}" width="${z}" height="${z}" fill="#fff" stroke="#333" stroke-width="1.3"/>`;
  const ICON = {
    circle: (x, y, z) => { const c = z / 2, r = z * 0.25, d = c * Math.SQRT2, a = Math.asin(r / d), len = Math.sqrt(d * d - r * r); let l = ""; [[0, 0, 315], [z, 0, 225], [z, z, 135], [0, z, 45]].forEach(([px, py, ang]) => [-a, a].forEach(da => { const t = (ang * Math.PI / 180) + da; l += `<line x1="${x + px}" y1="${y + py}" x2="${x + px + len * Math.cos(t)}" y2="${y + py - len * Math.sin(t)}" stroke="#333" stroke-width="1"/>`; })); return sq(x, y, z) + l + `<circle cx="${x + c}" cy="${y + c}" r="${r}" fill="${GRAY}" stroke="#222" stroke-width="1.2"/>`; },
    star: (x, y, z) => { const c = z / 2, d = z * 0.13, pts = [[0, 0], [c, c - d], [z, 0], [c + d, c], [z, z], [c, c + d], [0, z], [c - d, c]].map(p => `${x + p[0]},${y + p[1]}`).join(" "); return sq(x, y, z) + `<line x1="${x}" y1="${y}" x2="${x + z}" y2="${y + z}" stroke="#333" stroke-width="1"/><line x1="${x + z}" y1="${y}" x2="${x}" y2="${y + z}" stroke="#333" stroke-width="1"/><polygon points="${pts}" fill="${GRAY}" stroke="#222" stroke-width="1.2"/>`; },
    cross: (x, y, z) => { const c = z / 2, w = z * 0.17; let q = ""; for (const [qx, qy] of [[0, 0], [c + w / 2, 0], [0, c + w / 2], [c + w / 2, c + w / 2]]) q += `<rect x="${x + qx + 3}" y="${y + qy + 3}" width="${c - w / 2 - 6}" height="${c - w / 2 - 6}" fill="none" stroke="#888" stroke-width="0.9"/>`; return sq(x, y, z) + q + `<rect x="${x + c - w / 2}" y="${y}" width="${w}" height="${z}" fill="#333"/><rect x="${x}" y="${y + c - w / 2}" width="${z}" height="${w}" fill="#333"/>`; },
    astro: (x, y, z) => { const c = z / 2; return sq(x, y, z) + [[0, 0, 1, 1], [z, 0, -1, 1], [z, z, -1, -1], [0, z, 1, -1]].map(([px, py, sx, sy]) => `<path d="M${x + px} ${y + py}L${x + px + sx * c} ${y + py}A${c} ${c} 0 0 ${sx * sy > 0 ? 1 : 0} ${x + px} ${y + py + sy * c}Z" fill="${GRAY}" stroke="#222" stroke-width="1"/>`).join(""); },
    triLeft: (x, y, z) => sq(x, y, z) + `<polygon points="${x},${y} ${x},${y + z} ${x + z / 2},${y + z / 2}" fill="${GRAY}" stroke="none"/><line x1="${x}" y1="${y}" x2="${x + z}" y2="${y + z}" stroke="#333" stroke-width="1"/><line x1="${x + z}" y1="${y}" x2="${x}" y2="${y + z}" stroke="#333" stroke-width="1"/>`,
    triTop: (x, y, z) => sq(x, y, z) + `<polygon points="${x},${y} ${x + z},${y} ${x + z / 2},${y + z / 2}" fill="${GRAY}" stroke="none"/><line x1="${x}" y1="${y}" x2="${x + z}" y2="${y + z}" stroke="#333" stroke-width="1"/><line x1="${x + z}" y1="${y}" x2="${x}" y2="${y + z}" stroke="#333" stroke-width="1"/>`,
    half: (x, y, z) => `<rect x="${x}" y="${y}" width="${z}" height="${z / 2}" fill="${GRAY}" stroke="none"/>` + sq(x, y, z).replace('fill="#fff"', 'fill="none"') + `<line x1="${x}" y1="${y + z / 2}" x2="${x + z}" y2="${y + z / 2}" stroke="#333" stroke-width="1"/>`,
    diamondSq: (x, y, z) => sq(x, y, z) + `<polygon points="${x + z / 2},${y} ${x + z},${y + z / 2} ${x + z / 2},${y + z} ${x},${y + z / 2}" fill="${GRAY}" stroke="#222" stroke-width="1"/><rect x="${x + z * 0.28}" y="${y + z * 0.26}" width="${z * 0.47}" height="${z * 0.48}" fill="#fff" stroke="#222" stroke-width="1.2"/>`,
    diamondRect: (x, y, z) => sq(x, y, z) + `<polygon points="${x + z / 2},${y} ${x + z},${y + z / 2} ${x + z / 2},${y + z} ${x},${y + z / 2}" fill="${GRAY}" stroke="#222" stroke-width="1"/><rect x="${x + z * 0.26}" y="${y + z * 0.27}" width="${z * 0.49}" height="${z * 0.25}" fill="#fff" stroke="#222" stroke-width="1.2"/>`,
    blob: (x, y, z) => sq(x, y, z) + `<polygon points="${[[0.49, 0], [1, 0], [1, 1], [0.52, 1], [0.76, 0.8]].map(p => `${x + p[0] * z},${y + p[1] * z}`).join(" ")}" fill="${GRAY}" stroke="#222" stroke-width="1"/>`,
    corners: (x, y, z) => sq(x, y, z) + `<polygon points="${x},${y} ${x + z * 0.52},${y} ${x},${y + z * 0.48}" fill="${GRAY}" stroke="#222" stroke-width="1"/><polygon points="${x + z},${y + z * 0.49} ${x + z},${y + z} ${x + z * 0.49},${y + z}" fill="${GRAY}" stroke="#222" stroke-width="1"/>`,
    twoTri: (x, y, z) => sq(x, y, z) + `<polygon points="${[[0.03, 0], [0.97, 0], [0.5, 0.25]].map(p => `${x + p[0] * z},${y + p[1] * z}`).join(" ")}" fill="${GRAY}" stroke="#222" stroke-width="1"/><polygon points="${[[0.99, 0.02], [0.99, 1], [0.75, 0.5]].map(p => `${x + p[0] * z},${y + p[1] * z}`).join(" ")}" fill="${GRAY}" stroke="#222" stroke-width="1"/>`
  };
  const optionsSvg = (kinds, z = 62) => {
    const circ = "①②③④⑤"; let b = "";
    const pos = [[28, 10], [138, 10], [248, 10], [28, 92], [138, 92]];
    kinds.forEach((k, i) => { const [px, py] = pos[i]; b += txt(px - 15, py + z / 2, circ[i], 15, 400) + ICON[k](px, py, z); });
    return svg(330, 164, "다섯 가지 무늬 ①부터 ⑤", b, 340);
  };
  data.push({
    n: 52, name: "뒤집거나 돌리면 달라지는 무늬 찾기", page: 122, keyPage: 69,
    variants: [{ k: ["circle", "star", "triLeft", "cross", "astro"], a: 2 }, { k: ["astro", "triTop", "circle", "diamondSq", "cross"], a: 1 }, { k: ["cross", "diamondSq", "star", "circle", "half"], a: 4 }, { k: ["corners", "astro", "diamondSq", "star", "circle"], a: 0 }],
    make: ({ k, a }) => ({
      prompt: `다음 중 뒤집거나 돌리기한 무늬가 다르게 될 수 있는 것은 어느 것인가?<br>${optionsSvg(k)}`,
      answer: "①②③④⑤"[a],
      solution: `뒤집거나 돌려도 무늬가 처음과 같은 것은 위·아래·왼쪽·오른쪽이 모두 똑같은 모양입니다. ${k.map((x, i) => i === a ? null : "①②③④⑤"[i]).filter(Boolean).join(", ")}는 어느 방향으로 뒤집거나 돌려도 처음과 같은 무늬입니다. ${"①②③④⑤"[a]}는 색칠한 부분이 한쪽에만 치우쳐 있어 뒤집거나 돌리면 무늬가 달라집니다. 따라서 답은 ${"①②③④⑤"[a]}입니다.`
    })
  });
  data.push({
    n: 51, name: "뒤집거나 돌려도 처음과 같은 모양 찾기", page: 122, keyPage: 69,
    variants: [{ k: ["blob", "corners", "diamondRect", "diamondSq", "twoTri"], a: 3 }, { k: ["triTop", "astro", "corners", "diamondRect", "blob"], a: 1 }, { k: ["twoTri", "half", "diamondRect", "corners", "cross"], a: 4 }, { k: ["star", "blob", "triLeft", "twoTri", "half"], a: 0 }],
    make: ({ k, a }) => ({
      prompt: `다음 중 뒤집거나 돌리기 한 모양이 처음과 같은 것은 어느 것인가?<br>${optionsSvg(k)}`,
      answer: "①②③④⑤"[a],
      solution: `어느 방향으로 뒤집거나 몇 도를 돌려도 처음과 똑같아야 하므로 위·아래·왼쪽·오른쪽이 모두 같은 모양을 찾습니다. ${"①②③④⑤"[a]}는 가운데를 중심으로 네 방향이 모두 똑같아서 뒤집거나 돌려도 처음과 같습니다. 나머지 모양은 색칠한 부분이 한쪽에 치우쳐 있어 뒤집거나 돌리면 달라집니다. 따라서 답은 ${"①②③④⑤"[a]}입니다.`
    })
  });

  /* 57 */
  const mirrorText = (s, cx, cy, size, weight = 400) => `<g transform="translate(${cx} ${cy}) scale(-1 1)">${txt(0, 0, s, size, weight)}</g>`;
  data.push({
    n: 57, name: "도장에 새길 글자 모양", page: 123, keyPage: 70, draw: true,
    variants: [{ w: "우정" }, { w: "사랑" }, { w: "행복" }, { w: "친구" }],
    make: ({ w }) => ({
      prompt: `민주는 미술 시간에 지우개 도장을 만들었다. 만든 도장을 찍었더니 오른쪽과 같은 글자가 나왔다면 지우개에 글자를 어떻게 새긴 것인지 왼쪽에 그려 보아라.<br>${svg(300, 110, `왼쪽은 도장에 새긴 모양을 그릴 빈 상자, 오른쪽은 찍은 모양 ${w}`, `<rect x="10" y="10" width="120" height="58" fill="#fff" stroke="${INK}" stroke-width="1.4"/><rect x="165" y="10" width="120" height="58" fill="#fff" stroke="${INK}" stroke-width="1.4"/>${txt(225, 40, w, 34, 400)}${txt(70, 92, "도장에 새긴 모양", 12)}${txt(225, 92, "찍은 모양", 12)}`, 300)}`,
      answer: "그림 예시 참고",
      answerVisual: svg(150, 80, `${w}의 좌우를 바꾼 도장 모양`, `<rect x="15" y="8" width="120" height="58" fill="#fff" stroke="${INK}" stroke-width="1.4"/>${mirrorText(w, 75, 38, 34)}`, 200),
      solution: `도장을 찍으면 도장의 글자가 좌우가 바뀐 모양으로 찍힙니다. 찍힌 모양이 ${w}이므로 도장에는 ${w}의 좌우를 바꾼 모양을 새겨야 합니다. 글자의 차례와 각 글자의 모양이 모두 좌우로 바뀌어 새겨져 있는 그림이 답입니다.`
    })
  });

  /* 58 */
  data.push({
    n: 58, name: "도장에 새길 알파벳 모양", page: 123, keyPage: 70, draw: true,
    variants: [{ c: "R" }, { c: "F" }, { c: "P" }, { c: "J" }],
    make: ({ c }) => ({
      prompt: `오른쪽 글자가 찍은 모양이 되게 도장을 새기려고 한다. 도장에 새겨야 할 글자의 모양을 그려 보아라.<br>${svg(300, 130, `왼쪽은 새겨진 모양을 그릴 빈 원, 오른쪽은 찍은 모양 ${c}`, `<circle cx="75" cy="50" r="38" fill="#fff" stroke="${INK}" stroke-width="1.6"/><circle cx="225" cy="50" r="38" fill="#fff" stroke="${INK}" stroke-width="1.6"/>${txt(225, 51, c, 46, 700)}${txt(75, 112, "새겨진 모양", 12)}${txt(225, 112, "찍은 모양", 12)}`, 300)}`,
      answer: "그림 예시 참고",
      answerVisual: svg(110, 90, `${c}의 좌우를 바꾼 도장 모양`, `<circle cx="55" cy="45" r="38" fill="#fff" stroke="${INK}" stroke-width="1.6"/>${mirrorText(c, 55, 46, 46, 700)}`, 150),
      solution: `도장에 새긴 글자는 찍으면 좌우가 바뀌어 나옵니다. 찍힌 글자가 ${c}이므로 도장에는 ${c}의 좌우를 바꾼 모양을 새겨야 합니다. 원 안에 ${c}${c === "R" ? "을" : "를"} 거울에 비친 것처럼 좌우로 바꾸어 그린 그림이 답입니다.`
    })
  });

  /* 60 */
  data.push({
    n: 60, name: "도장에 새길 한글 모양", page: 123, keyPage: 70, draw: true,
    variants: [{ c: "사" }, { c: "가" }, { c: "라" }, { c: "자" }],
    make: ({ c }) => ({
      prompt: `도장을 찍어 글자 '${c}'가 나오도록 도장에 모양을 새기려고 한다. 도장을 어떻게 새겨야 하는지 그려 보아라.<br>${svg(300, 130, `왼쪽은 도장에 새긴 모양을 그릴 빈 원, 오른쪽은 찍은 모양 ${c}`, `<circle cx="75" cy="52" r="42" fill="#fff" stroke="${INK}" stroke-width="1.6"/><circle cx="225" cy="52" r="42" fill="#fff" stroke="${INK}" stroke-width="1.6"/>${txt(225, 54, c, 46, 400)}${txt(75, 116, "도장에 새긴 모양", 12)}${txt(225, 116, "찍은 모양", 12)}`, 300)}`,
      answer: "그림 예시 참고",
      answerVisual: svg(110, 100, `${c}의 좌우를 바꾼 도장 모양`, `<circle cx="55" cy="50" r="42" fill="#fff" stroke="${INK}" stroke-width="1.6"/>${mirrorText(c, 55, 52, 46)}`, 150),
      solution: `도장을 찍으면 새긴 모양의 좌우가 바뀌어 찍힙니다. 찍힌 글자가 '${c}'이므로 도장에는 '${c}'의 좌우를 바꾼 모양을 새겨야 합니다. 원 안에 '${c}'를 좌우로 바꾸어 그린 그림이 답입니다.`
    })
  });

  /* 61 */
  data.push({
    n: 61, name: "세 자리 수 카드를 180° 돌린 수와의 차", page: 123, keyPage: 70,
    variants: [{ n: 809 }, { n: 806 }, { n: 218 }, { n: 519 }],
    make: ({ n }) => {
      const r = num(rot(digs(n)));
      return {
        prompt: `세 자리 수가 적힌 카드를 시계 방향으로 180°만큼 돌렸을 때 만들어지는 수와 처음 수의 차를 구하여라.<br>${svg(240, 90, `세 자리 수 ${n}이 적힌 카드`, `<rect x="60" y="8" width="120" height="68" rx="3" fill="#fff" stroke="#444" stroke-width="1.6"/>${digitsAt(digs(n), 78, 22, 20, 40, 32, 5)}`, 240)}`,
        answer: `${Math.abs(n - r)}`,
        solution: `카드를 180°만큼 돌리면 수의 차례가 거꾸로 되고 각 숫자도 거꾸로 됩니다. ${n}${eul(n)} 돌리면 ${r}${ga(r)} 됩니다. 처음 수와 돌린 수의 차는 ${Math.max(n, r)}−${Math.min(n, r)}=${Math.abs(n - r)}입니다.`
      };
    }
  });

  /* 62 */
  const largest3 = cards => { let best = null; const [a, b, c, d] = cards; for (const i of [0, 1, 2, 3]) for (const j of [0, 1, 2, 3]) for (const k of [0, 1, 2, 3]) { if (new Set([i, j, k]).size < 3 || cards[i] === 0) continue; const v = [cards[i], cards[j], cards[k]]; if (!best || num(v) > num(best)) best = v; } return best; };
  const smallest3 = (cards, order = 1) => { const s = new Set(); for (const i of [0, 1, 2, 3]) for (const j of [0, 1, 2, 3]) for (const k of [0, 1, 2, 3]) { if (new Set([i, j, k]).size < 3 || cards[i] === 0) continue; s.add(num([cards[i], cards[j], cards[k]])); } return digs([...s].sort((x, y) => x - y)[order - 1]); };
  data.push({
    n: 62, name: "가장 큰 세 자리 수와 좌우로 뒤집은 수의 차", page: 123, keyPage: 70,
    variants: [{ c: [0, 2, 1, 8] }, { c: [0, 5, 1, 8] }, { c: [2, 0, 5, 1] }, { c: [0, 8, 2, 5] }],
    make: ({ c }) => {
      const big = largest3(c), f = lr(big);
      return {
        prompt: `4장의 수 카드 중에서 3장을 골라 한 번씩만 사용하여 가장 큰 세 자리 수를 만들었다. 만든 수와 만든 수를 왼쪽으로 뒤집은 수의 차를 구하여라.<br>${svg(190, 60, `수 카드 ${c.join(", ")}`, cardRow(c, 12, 6, { dashIf: d => d === 2 || d === 5 }), 190)}`,
        answer: `${num(big) - num(f)}`,
        solution: `카드 ${c.join(", ")} 중에서 가장 큰 세 자리 수는 ${joinNum(big)}입니다. 왼쪽으로 뒤집으면 수의 차례가 바뀌고 2와 5는 서로 바뀌어 ${num(f)}${ga(num(f))} 됩니다. 두 수의 차는 ${num(big)}−${num(f)}=${num(big) - num(f)}입니다.`
      };
    }
  });

  /* 63 */
  const symLR = new Set(["ㅁ", "ㅂ", "ㅅ", "ㅇ", "ㅈ", "ㅊ", "ㅍ", "ㅎ"]);
  data.push({
    n: 63, name: "좌우로 뒤집어도 같은 자음의 개수", page: 123, keyPage: 70,
    variants: [{ r1: "ㄱㄴㄷㄹㅁㅂㅅ", r2: "ㅇㅈㅊㅋㅌㅍㅎ" }, { r1: "ㄱㄴㄷㅁㅅ", r2: "ㅇㅊㅌㅎ" }, { r1: "ㄱㄹㅂㅅㅇ", r2: "ㅈㅋㅌㅍㅎ" }, { r1: "ㄱㄴㄷㄹㅁㅂ", r2: "ㅅㅇㅈㅊㅍ" }],
    make: ({ r1, r2 }) => {
      const all = [...r1, ...r2], same = all.filter(c => symLR.has(c)), cols = Math.max(r1.length, r2.length), cw = 30, W = cols * cw + 24;
      const row = (s, y) => [...s].map((c, i) => txt(12 + cw / 2 + i * cw, y, c, 22, 400)).join("");
      return {
        prompt: `한글은 1446년 세종대왕과 집현전 학자들이 만들어 '훈민정음'이란 이름으로 세상에 널리 퍼뜨린 우리나라의 글자이다. 한글은 자음과 모음으로 이루어져 있으며 이 자음과 모음을 이용하여 여러 글자를 쓸 수 있다. 다음 자음 중에서 오른쪽으로 뒤집었을 때 처음 모양과 같은 것은 모두 몇 개인지 구하여라.<br>${svg(W, 74, `자음 ${all.join(" ")}이 두 줄로 적힌 띠`, `<rect x="2" y="2" width="${W - 4}" height="70" rx="5" fill="#fff" stroke="#555" stroke-width="1.4"/>${row(r1, 22)}${row(r2, 52)}`, Math.max(W, 200))}`,
        answer: `${same.length}개`,
        solution: `오른쪽으로 뒤집으면 왼쪽과 오른쪽이 서로 바뀝니다. 왼쪽과 오른쪽 모양이 같은 자음은 ${same.join(", ")}입니다. 따라서 처음 모양과 같은 것은 모두 ${same.length}개입니다.`
      };
    }
  });

  /* 65 */
  data.push({
    n: 65, name: "거울에 비친 시계의 시각 구하기", page: 124, keyPage: 71,
    variants: [{ h: 10, m: 0, ah: 1, am: 50 }, { h: 3, m: 30, ah: 2, am: 20 }, { h: 8, m: 15, ah: 1, am: 40 }, { h: 5, m: 45, ah: 1, am: 50 }],
    make: ({ h, m, ah, am }) => {
      let tm = m + am, th = h + ah + Math.floor(tm / 60); tm %= 60; th = ((th - 1) % 12) + 1;
      const read = m === 0 ? `짧은바늘이 ${h}, 긴바늘이 12를 가리키므로 시계가 나타내는 시각은 ${h}시입니다.` : `짧은바늘이 ${h}${wa(h)} ${h % 12 + 1} 사이, 긴바늘이 ${m / 5}${eul(m / 5)} 가리키므로 시계가 나타내는 시각은 ${h}시 ${m}분입니다.`;
      return {
        prompt: `다음은 거울에 비친 시계의 모습이다. 시계가 나타내는 시각에서 ${ah}시간 ${am}분 후의 시각은 몇 시 몇 분인가?<br>${svg(180, 180, "숫자가 좌우로 뒤집혀 보이는 거울에 비친 시계", clock(h, m, true), 200)}`,
        answer: `${th}시 ${tm}분`,
        solution: `거울에 비친 시계는 숫자가 반대로 놓여 있지만 바늘은 가리키는 숫자를 그대로 읽으면 됩니다. ${read} ${h}시 ${m}분에서 ${ah}시간 ${am}분 후는 ${th}시 ${tm}분입니다.`
      };
    }
  });

  /* 66 */
  data.push({
    n: 66, name: "돌린 글자를 거울에 비춘 방향", page: 124, keyPage: 71,
    variants: [{ c: "랑", turn: 270, mir: "lr" }, { c: "한", turn: 90, mir: "ud" }, { c: "달", turn: 180, mir: "lr" }, { c: "물", turn: 270, mir: "ud" }],
    make: ({ c, turn, mir }) => {
      const sx = mir === "lr" ? -1 : 1, sy = mir === "ud" ? -1 : 1;
      const body = `<rect x="25" y="8" width="64" height="64" rx="8" fill="#fff" stroke="#555" stroke-width="1.4"/>${txt(57, 41, c, 38, 700)}${arrowR(106, 40)}<path d="M122 40H152" stroke="${INK}" stroke-width="1.4" stroke-dasharray="1.5 3"/>${arrowR(156, 40)}<rect x="185" y="8" width="64" height="64" rx="8" fill="#fff" stroke="#555" stroke-width="1.4"/><g transform="translate(217 41) scale(${sx} ${sy}) rotate(${turn})">${txt(0, 0, c, 38, 700)}</g>`;
      const side = mir === "lr" ? "오른쪽(왼쪽)" : "위쪽(아래쪽)", name = mir === "lr" ? "오른쪽 또는 왼쪽" : "위쪽 또는 아래쪽";
      return {
        prompt: `왼쪽 글자를 시계 방향으로 ${turn}°만큼 돌리고 거울에 비추었더니 아래 오른쪽과 같은 모양이 되었다. 돌린 글자의 어느 쪽에 거울을 세워 놓았는지 써 보아라.<br>${svg(274, 82, `글자 ${c}를 돌리고 거울에 비춘 모양`, body, 300)}`,
        answer: name,
        solution: `먼저 글자를 시계 방향으로 ${turn}°만큼 돌립니다. 돌린 글자와 비친 글자를 비교하면 ${mir === "lr" ? "왼쪽과 오른쪽이 서로 바뀐" : "위쪽과 아래쪽이 서로 바뀐"} 모양입니다. 거울을 ${mir === "lr" ? "글자의 왼쪽이나 오른쪽에 세우면 왼쪽과 오른쪽이" : "글자의 위쪽이나 아래쪽에 세우면 위쪽과 아래쪽이"} 서로 바뀌어 비칩니다. 따라서 거울은 ${side.replace("(", "이나 ").replace(")", "")}에 세워 놓았습니다.`
      };
    }
  });

  /* 67 */
  const seq67 = P0 => {
    const M1 = udGrid(P0), M2 = [flipH(M1[3]), M1[2], M1[0], M1[1]], P6 = udGrid(M2);
    return { M1, M2, P6 };
  };
  data.push({
    n: 67, name: "거울에 비친 모양의 규칙으로 처음 모양 찾기", page: 124, keyPage: 71, draw: true,
    variants: [
      { P0: [gl("Z"), gl("U"), gl("L"), gl("R")] },
      { P0: [gl("R"), gl("Z"), gl("U"), gl("L")] },
      { P0: [gl("L"), gl("U"), gl("Z"), gl("R")] },
      { P0: [gl("U"), gl("L"), gl("R"), gl("Z")] }
    ],
    make: ({ P0 }) => {
      const { M1, M2, P6 } = seq67(P0), names = ["첫째", "둘째", "셋째", "넷째", "다섯째", "여섯째"], s = 22;
      const shown = [M1, M2, M1, M2, M1, null];
      let b = grid2(P0, 262, 4, s, "glyph");
      b += txt(70, 58, "〈거울에 비친 모양〉", 10.5, 400);
      shown.forEach((c, i) => { const x = 6 + i * 54; b += txt(x + s, 74, names[i], 9.5, 400) + grid2(c, x, 82, s, "glyph"); });
      b += txt(212, 154, "거울에 비추기 전 모양:", 10.5, 400) + grid2(null, 270, 132, s, "glyph");
      return {
        prompt: `오른쪽 모양을 어떤 규칙으로 움직여서 늘어놓은 후 아래쪽에 거울을 세워 비추었을 때 거울 속에 비친 모양이다. 여섯째 모양의 거울에 비추기 전 모양을 그려 보아라.<br>${svg(330, 182, "오른쪽 모양, 거울에 비친 첫째부터 다섯째까지의 모양과 빈 여섯째 모양, 거울에 비추기 전 모양을 그릴 빈 칸", b, 340)}`,
        answer: "그림 예시 참고",
        answerVisual: svg(130, 70, "여섯째 모양의 거울에 비추기 전 모양", grid2(P6, 40, 10, s, "glyph"), 160),
        solution: `거울에 비친 모양을 보면 첫째, 셋째, 다섯째 모양이 같고 둘째, 넷째 모양이 같습니다. 따라서 여섯째 모양은 둘째, 넷째 모양과 같게 비칩니다. 아래쪽에 거울을 세우면 위쪽과 아래쪽이 서로 바뀌어 비치므로, 둘째 모양의 위아래를 뒤집은 모양이 거울에 비추기 전 모양입니다. 이 모양을 그린 그림이 답입니다.`
      };
    }
  });

  /* 68 */
  const udT = c => [{ ...c[2], v: c[2].v ? 0 : 1 }, { ...c[3], v: c[3].v ? 0 : 1 }, { ...c[0], v: c[0].v ? 0 : 1 }, { ...c[1], v: c[1].v ? 0 : 1 }];
  const shiftCcw = c => [c[1], c[3], c[0], c[2]];
  const tc = t => ({ t, h: 0, v: 0 });
  data.push({
    n: 68, name: "거울에 비친 모양의 규칙으로 가의 처음 모양 찾기", page: 124, keyPage: 71, draw: true,
    variants: [
      { P0: ["⇨", "上", "⇦", "下"] }, { P0: ["R", "F", "J", "G"] }, { P0: ["P", "L", "⇧", "⇩"] }, { P0: ["左", "右", "⇦", "⇨"] }
    ],
    make: ({ P0 }) => {
      const s = 22, P = P0.map(tc), M1 = udT(P), M2 = shiftCcw(M1), M3 = shiftCcw(M2), M4 = shiftCcw(M3), P4 = udT(M4);
      const shown = [M1, M2, M3, null, M1];
      let b = grid2(P, 262, 4, s, "text");
      shown.forEach((c, i) => { const x = 8 + i * 62; b += grid2(c, x, 66, s, "text") + (i < 4 ? arrowR(x + 2 * s + 4, 88) : "") + (i === 3 ? txt(x + s, 124, "가", 11, 400) : ""); });
      return {
        prompt: `오른쪽 모양을 일정한 규칙으로 움직여 늘어놓은 후 위쪽에 거울을 세워 비추었을 때 거울 속에 비친 모양을 나타낸 것이다. 거울에 비추기 전 가의 모양을 빈 곳에 그려 보아라.<br>${svg(330, 136, "오른쪽 모양과 거울에 비친 모양 다섯 개, 넷째 칸은 가", b, 340)}`,
        answer: "그림 예시 참고",
        answerVisual: svg(130, 70, "거울에 비추기 전 가의 모양", grid2(P4, 40, 10, s, "text"), 160),
        solution: `거울에 비친 모양에서 각 칸의 글자는 한 칸씩 같은 방향으로 옮겨 가고 있습니다. 이 규칙대로 셋째 모양을 한 칸씩 옮기면 가의 거울 속 모양을 알 수 있습니다. 위쪽에 거울을 세웠으므로 가의 거울 속 모양의 위아래를 뒤집은 모양이 거울에 비추기 전 모양입니다. 이 모양을 빈 곳에 그린 그림이 답입니다.`
      };
    }
  });

  /* 69 */
  data.push({
    n: 69, name: "가장 큰 세 자리 수를 180° 돌린 수", page: 124, keyPage: 71,
    variants: [{ c: [2, 6, 1, 8] }, { c: [9, 5, 0, 2] }, { c: [6, 1, 8, 5] }, { c: [2, 9, 1, 6] }],
    make: ({ c }) => {
      const big = largest3(c), r = rot(big);
      return {
        prompt: `4장의 수 카드 중에서 3장을 골라 한 번씩만 사용하여 가장 큰 세 자리 수를 만들었다. 만든 세 자리 수를 시계 방향으로 180°만큼 돌렸을 때 생기는 수를 구하여라.<br>${svg(190, 60, `수 카드 ${c.join(", ")}`, cardRow(c, 12, 6), 190)}`,
        answer: `${num(r)}`,
        solution: `카드 ${c.join(", ")} 중에서 가장 큰 세 자리 수는 ${joinNum(big)}입니다. 180°만큼 돌리면 수의 차례가 거꾸로 되고 각 숫자도 거꾸로 됩니다. ${joinNum(big)}${eul(num(big))} 돌리면 ${joinNum(r)}${ga(num(r))} 됩니다. 따라서 구하는 수는 ${num(r)}입니다.`
      };
    }
  });

  /* 70 */
  data.push({
    n: 70, name: "가장 작은 세 자리 수와 뒤집은 수의 차", page: 124, keyPage: 71,
    variants: [{ c: [5, 0, 2, 1], f: "lr" }, { c: [8, 0, 1, 5], f: "lr" }, { c: [1, 2, 5, 8], f: "lr" }, { c: [0, 2, 5, 8], f: "ud" }],
    make: ({ c, f }) => {
      const small = smallest3(c), fl = f === "lr" ? lr(small) : ud(small);
      const way = f === "lr" ? "오른쪽" : "위쪽", how = f === "lr" ? "수의 차례가 바뀌고 2와 5는 서로 바뀌어" : "2와 5는 서로 바뀌고 차례는 그대로이어서";
      return {
        prompt: `4장의 수 카드 중에서 3장을 골라 한 번씩만 사용하여 가장 작은 세 자리 수를 만들었다. 만든 수와 이 수를 ${way}으로 뒤집었을 때 생기는 세 자리 수의 차를 구하여라.<br>${svg(190, 60, `수 카드 ${c.join(", ")}`, cardRow(c, 12, 6), 190)}`,
        answer: `${Math.abs(num(fl) - num(small))}`,
        solution: `0은 맨 앞에 올 수 없으므로 카드 ${c.join(", ")} 중에서 가장 작은 세 자리 수는 ${joinNum(small)}입니다. ${way}으로 뒤집으면 ${how} ${joinNum(fl)}${ga(num(fl))} 됩니다. 두 수의 차는 ${Math.max(num(small), num(fl))}−${Math.min(num(small), num(fl))}=${Math.abs(num(fl) - num(small))}입니다.`
      };
    }
  });

  /* 72 */
  data.push({
    n: 72, name: "뒤집어 만든 수 중 가장 큰 수와 두 번째로 작은 수의 차", page: 124, keyPage: 71,
    variants: [{ a: 128, b: 582 }, { a: 125, b: 508 }, { a: 215, b: 882 }, { a: 288, b: 501 }],
    make: ({ a, b }) => {
      const flips = n => [num(lr(digs(n))), num(ud(digs(n)))], all = [...flips(a), ...flips(b)], sorted = [...all].sort((x, y) => x - y);
      const bar = (n, x) => `<rect x="${x}" y="6" width="104" height="48" fill="#fff" stroke="#555" stroke-width="1.2"/>${digitsAt(digs(n), x + 17, 16, 17, 28, 29, 5.5)}`;
      const wide = n => digs(n).map((d, i) => d === 1 ? `<path d="M${17 + i * 29 + 4} 16V44" stroke="${INK}" stroke-width="5.5"/>` : "").join("");
      return {
        prompt: `2개의 세 자리 수를 투명종이에 쓴 것이다. 여러 방향으로 한 번씩 뒤집었을 때 만들어지는 수 중에서 가장 큰 수와 두 번째로 작은 수의 차를 구하여라.<br>${svg(262, 60, `투명종이에 쓴 두 수 ${a}와 ${b}`, bar(a, 8) + bar(b, 150), 280)}`,
        answer: `${sorted[3] - sorted[1]}`,
        solution: `${a}${eul(a)} 좌우로 뒤집으면 ${flips(a)[0]}, 위아래로 뒤집으면 ${flips(a)[1]}${ga(flips(a)[1])} 됩니다. ${b}${eul(b)} 좌우로 뒤집으면 ${flips(b)[0]}, 위아래로 뒤집으면 ${flips(b)[1]}${ga(flips(b)[1])} 됩니다. 만들어진 수를 작은 것부터 쓰면 ${sorted.join(", ")}입니다. 가장 큰 수는 ${sorted[3]}, 두 번째로 작은 수는 ${sorted[1]}이므로 차는 ${sorted[3]}−${sorted[1]}=${sorted[3] - sorted[1]}입니다.`
      };
    }
  });

  /* 73 */
  data.push({
    n: 73, name: "두 번째로 작은 세 자리 수를 180° 돌린 수", page: 125, keyPage: 72,
    variants: [{ c: [8, 5, 9, 1] }, { c: [2, 6, 1, 8] }, { c: [5, 9, 0, 2] }, { c: [6, 1, 8, 5] }],
    make: ({ c }) => {
      const s1 = smallest3(c, 1), s2 = smallest3(c, 2), r = rot(s2);
      return {
        prompt: `4장의 수 카드 중에서 3장을 골라 한 번씩만 사용하여 두 번째로 작은 세 자리 수를 만들었다. 이 세 자리 수를 시계 방향으로 180°만큼 돌렸을 때 만들어지는 수를 구하여라. (단, 수 카드는 한 장씩 돌리지 않는다.)<br>${svg(190, 60, `수 카드 ${c.join(", ")}`, cardRow(c, 12, 6, { fill: "#e4e4e4" }), 190)}`,
        answer: `${num(r)}`,
        solution: `카드 ${c.join(", ")}로 만들 수 있는 가장 작은 세 자리 수는 ${joinNum(s1)}${ga(num(s1))}고, 두 번째로 작은 수는 ${joinNum(s2)}입니다. ${joinNum(s2)}${eul(num(s2))} 180°만큼 돌리면 수의 차례가 거꾸로 되고 각 숫자도 거꾸로 됩니다. 따라서 만들어지는 수는 ${num(r)}입니다.`
      };
    }
  });

  /* 74 */
  data.push({
    n: 74, name: "위아래로 뒤집어도 같은 성씨 찾기", page: 125, keyPage: 72,
    variants: [{ w: ["김", "이", "박", "우", "허", "마"], ans: ["이", "마"] }, { w: ["미", "강", "야", "전", "한", "어"], ans: ["미", "야", "어"] }, { w: ["아", "임", "정", "여", "박", "소"], ans: ["아", "여"] }, { w: ["미", "이", "야", "문", "장", "황"], ans: ["미", "이", "야"] }],
    make: ({ w, ans }) => ({
      prompt: `경민이가 반 친구들의 성씨를 조사하였더니 다음과 같았다. 오른쪽으로 뒤집고 시계 방향으로 180°만큼 돌렸을 때의 모양이 처음과 같은 성씨를 모두 찾아 써라.<br>${svg(300, 60, `성씨 ${w.join(" ")}가 적힌 띠`, `<rect x="6" y="6" width="288" height="48" fill="#fff" stroke="#333" stroke-width="2"/>${w.map((c, i) => txt(30 + i * 48, 31, c, 26, 700)).join("")}`, 300)}`,
      answer: ans.join(", "),
      solution: `오른쪽으로 뒤집고 시계 방향으로 180°만큼 돌리면 결국 위쪽과 아래쪽이 서로 바뀐 모양이 됩니다. 위쪽과 아래쪽을 바꾸어도 처음과 같은 글자를 찾으면 됩니다. 이런 성씨는 ${ans.join(", ")}입니다.`
    })
  });

  /* 75 */
  const solve75 = terms => { const out = []; for (const a of [1, 2, 5, 6, 8, 9]) for (const b of [1, 2, 5, 6, 8, 9]) { let t1 = 0, t2 = 0; for (const t of terms) { const ds = t.map(x => x === "a" ? a : x === "b" ? b : x); t1 += num(ds); t2 += num(rot(ds)); } if (t1 === t2) out.push({ a, b, sum: t1 }); } return out; };
  data.push({
    n: 75, name: "위치에 따라 달라 보이는 식의 답", page: 125, keyPage: 72,
    variants: [
      { t: [[6, 8], [1, 6], [9, "a"], [8, 8], [6, 9], [1, 1], ["b", 1], [8, 8]] },
      { t: [[6, 1], [1, "a"], [1, 2], [2, 1], [6, 6], [9, 6], [6, 1], ["b", 9]] },
      { t: [[1, 9], [1, 5], [6, 9], [5, "a"], [9, 9], [8, 6], [6, 6], ["b", 1]] },
      { t: [[1, 6], [9, 6], [2, "a"], [6, 2], [9, 1], [6, 8], ["b", 9], [8, 5]] }
    ],
    make: ({ t }) => {
      const sol = solve75(t)[0], pitch = 14, dw = 9, dh = 17;
      let x = 22, body = "", w = 0;
      t.forEach((term, ti) => {
        if (ti > 0) { body += `<path d="M${x + 1} 61H${x + 10}M${x + 5.5} 56.5V65.5" stroke="${INK}" stroke-width="1.5"/>`; x += 15; }
        term.forEach((d, i) => {
          if (d === "a" || d === "b") { const k = d === "a" ? "①" : "②"; body += `<rect x="${x}" y="49" width="19" height="24" fill="#fff" stroke="${INK}" stroke-width="1.1"/>${txt(x + 9.5, 61.5, k, 14, 400)}`; x += 22; }
          else { body += digitsAt([d], x + 1, 52.5, dw, dh, 0, 2); x += pitch; }
        });
      });
      w = x + 10;
      const W = Math.max(w, 340);
      const left = `${txt(W / 2, 10, "㉮", 12, 400)}<path d="M${W / 2} 22V35M${W / 2 - 3} 31L${W / 2} 36L${W / 2 + 3} 31" fill="none" stroke="${INK}" stroke-width="1.2"/>`;
      const low = `<path d="M${W / 2} 106V93M${W / 2 - 3} 97L${W / 2} 92L${W / 2 + 3} 97" fill="none" stroke="${INK}" stroke-width="1.2"/>${txt(W / 2, 116, "㉯", 12, 400)}`;
      const expr = t.map(term => term.map(d => d === "a" ? "①" : d === "b" ? "②" : d).join("")).join("+");
      const a = sol.a, b = sol.b, rotText = t.map(term => joinNum(rot(term.map(d => d === "a" ? a : d === "b" ? b : d)))).join("+");
      return {
        prompt: `탁자 위에 다음과 같이 보는 위치에 따라 식이 달라지는 문제가 있다. 수하는 ㉮의 위치에서, 유미는 ㉯의 위치에서 문제를 보고 계산하였더니 두 사람의 답이 같았다. 수하와 유미가 계산한 문제의 답을 구하여라. (단, ①과 ②는 0이 아닌 숫자이다.)<br>${svg(W, 124, `탁자 위의 식 ${expr}, 위쪽은 ㉮, 아래쪽은 ㉯`, `${left}<rect x="4" y="38" width="${W - 8}" height="46" rx="8" fill="#fff" stroke="#444" stroke-width="1.4"/>${body}${low}`, W)}`,
        answer: `${sol.sum}`,
        solution: `㉯에서 보면 식 전체가 180°만큼 돌아 보이므로 각 수의 차례와 숫자가 모두 거꾸로 됩니다. ①=${a}, ②=${b}일 때 ㉮에서 본 식은 ${t.map(term => joinNum(term.map(d => d === "a" ? a : d === "b" ? b : d))).join("+")}입니다. ㉯에서 본 식은 ${rotText}입니다. 두 식의 계산 결과가 같은 경우는 ①=${a}, ②=${b}뿐이고 그때의 답은 ${sol.sum}입니다.`
      };
    }
  });

  /* 76 */
  const count76 = (cards, n) => { let cnt = 0; const rec = ds => { if (ds.length === n) { if (ds[0] !== 0 && ds.every(d => HM[d] !== undefined) && joinNum(lr(ds)) === joinNum(ds)) cnt++; return; } for (const c of cards) rec([...ds, c]); }; rec([]); return cnt; };
  data.push({
    n: 76, name: "오른쪽으로 뒤집어도 같은 수의 개수", page: 125, keyPage: 72,
    variants: [{ cards: [0, 1, 2, 4, 5, 6, 8, 9], len: 3 }, { cards: [0, 1, 2, 4, 5, 6, 9], len: 3 }, { cards: [1, 2, 4, 5, 6, 8, 9], len: 3 }, { cards: [0, 1, 2, 4, 5, 6, 8, 9], len: 4 }],
    make: ({ cards, len }) => {
      const cnt = count76(cards, len), lenWord = len === 3 ? "세" : "네", ok = cards.filter(d => HM[d] !== undefined), mids = ok.filter(d => HM[d] === d);
      const cw = 36, cardsSvg = cards.map((d, i) => card(d, 8 + i * cw, 6, { cw: 30, ch: 44, sw: 2.4 })).join("");
      const caseText = len === 3
        ? `맨 앞과 맨 뒤 숫자는 서로 뒤집은 모양이어야 합니다. 맨 앞에 올 수 있는 숫자와 맨 뒤 숫자의 짝은 ${ok.filter(d => d !== 0 && ok.includes(HM[d])).map(d => `${d}${wa(d)} ${HM[d]}`).join(", ")}으로 ${ok.filter(d => d !== 0 && ok.includes(HM[d])).length}가지입니다. 가운데에는 뒤집어도 같은 숫자 ${mids.join(", ")} 중 하나가 오므로 ${mids.length}가지입니다. 따라서 ${ok.filter(d => d !== 0 && ok.includes(HM[d])).length}×${mids.length}=${cnt}(개)입니다.`
        : `첫째 자리와 넷째 자리 숫자는 서로 뒤집은 모양이어야 하고, 둘째 자리와 셋째 자리 숫자도 서로 뒤집은 모양이어야 합니다. 첫째 자리에는 0이 올 수 없으므로 첫째와 넷째 자리의 짝은 ${ok.filter(d => d !== 0 && ok.includes(HM[d])).length}가지, 둘째와 셋째 자리의 짝은 ${ok.filter(d => ok.includes(HM[d])).length}가지입니다. 따라서 ${ok.filter(d => d !== 0 && ok.includes(HM[d])).length}×${ok.filter(d => ok.includes(HM[d])).length}=${cnt}(개)입니다.`;
      return {
        prompt: `11과 810018은 오른쪽으로 뒤집어도 같은 수가 된다. 다음 수 카드를 사용하여 이와 같은 수를 만들려고 한다. 만들 수 있는 ${lenWord} 자리 수는 모두 몇 개인지 구하여라. (단, 수 카드는 한 장씩 뒤집지 않고, 여러 번 사용 가능하다.)<br>${svg(8 + cards.length * cw + 4, 58, `수 카드 ${cards.join(", ")}`, cardsSvg, 8 + cards.length * cw + 4)}`,
        answer: `${cnt}개`,
        solution: `오른쪽으로 뒤집으면 수의 차례가 바뀌고 2와 5는 서로 바뀌며 0, 1, 8은 그대로입니다. 4, 6, 9는 뒤집으면 숫자가 되지 않습니다. ${caseText}`
      };
    }
  });

  /* 77 */
  data.push({
    n: 77, name: "뒤집은 수와 돌린 수의 차", page: 125, keyPage: 72,
    variants: [{ g: [1, 2, 8], j: [0, 5, 6] }, { g: [1, 5, 8], j: [0, 2, 6] }, { g: [1, 2, 5], j: [0, 6, 8] }, { g: [0, 1, 5], j: [0, 2, 9] }],
    make: ({ g, j }) => {
      const big = (() => { let best = 0; for (const p of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]) { const v = p.map(i => g[i]); if (v[0] !== 0 && num(v) > best) best = num(v); } return best; })();
      const small = (() => { let best = 1e9; for (const p of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]) { const v = p.map(i => j[i]); if (v[0] !== 0 && num(v) < best) best = num(v); } return best; })();
      const gf = num(ud(digs(big))), jr = num(rot(digs(small)));
      const cs = (ds, y) => ds.map((d, i) => card(d, 56 + i * 38, y + 11, { cw: 30, ch: 44, sw: 2.4 })).join("");
      const b2 = (name, ds, y, l1, l2) => `<rect x="4" y="${y}" width="332" height="66" rx="10" fill="#fff" stroke="#555" stroke-width="1.2"/>${txt(30, y + 33, name, 12, 700)}${cs(ds, y)}${txt(246, y + 24, l1, 9.5, 400)}${txt(246, y + 42, l2, 9.5, 400)}`;
      return {
        prompt: `기하와 지원이가 수 카드를 한 번씩만 사용하여 세 자리 수를 만들었다. 두 사람이 만든 수의 차를 구하여라.<br>${svg(340, 150, `기하의 카드 ${g.join(", ")}와 지원이의 카드 ${j.join(", ")}`, b2("기하", g, 4, "가장 큰 세 자리 수를 만들어 그 수를", "위쪽으로 뒤집었다.") + b2("지원", j, 78, "가장 작은 세 자리 수를 만들어 그 수를", "시계 방향으로 180°만큼 돌렸다."), 340)}`,
        answer: `${Math.abs(gf - jr)}`,
        solution: `기하가 카드 ${g.join(", ")}로 만든 가장 큰 세 자리 수는 ${big}${ga(big)}고, 위쪽으로 뒤집으면 ${gf}${ga(gf)} 됩니다. 지원이가 카드 ${j.join(", ")}로 만든 가장 작은 세 자리 수는 ${small}${ga(small)}고, 180°만큼 돌리면 ${jr}${ga(jr)} 됩니다. 두 사람이 만든 수의 차는 ${Math.max(gf, jr)}−${Math.min(gf, jr)}=${Math.abs(gf - jr)}입니다.`
      };
    }
  });

  /* 78 */
  const rotCard = (ds, cx, cy, tr = "") => `<g transform="translate(${cx} ${cy}) ${tr}"><rect x="-32" y="-28" width="64" height="56" fill="#fff" stroke="#222" stroke-width="2"/>${digitsAt(ds, -(ds.length * 22 - 6) / 2, -14, 16, 28, 22, 3.4)}</g>`;
  data.push({
    n: 78, name: "보기의 규칙대로 돌린 수 카드 모양", page: 125, keyPage: 72, draw: true,
    variants: [{ b: [2, 6], t: [5, 9] }, { b: [2, 6], t: [8, 1] }, { b: [2, 6], t: [6, 5] }, { b: [2, 6], t: [9, 2] }],
    make: ({ b, t }) => {
      const body = `<rect x="4" y="20" width="236" height="100" rx="8" fill="#fff" stroke="#888" stroke-width="1.2"/>${txt(36, 9, "〈보기〉", 11, 400)}${rotCard(b, 46, 70)}${arrowR(86, 70)}<path d="M102 70H132" stroke="${INK}" stroke-width="1.4" stroke-dasharray="1.5 3"/>${arrowR(134, 70)}${rotCard(b, 192, 70, "scale(-1 1) rotate(90)")}${rotCard(t, 292, 70)}${arrowR(326, 70)}<path d="M342 70H366" stroke="${INK}" stroke-width="1.4" stroke-dasharray="1.5 3"/>${arrowR(368, 70)}<rect x="384" y="38" width="56" height="64" fill="#fff" stroke="#222" stroke-width="2"/>`;
      return {
        prompt: `보기와 같은 규칙으로 수 카드를 움직였을 때 생기는 모양을 빈 곳에 그려 보아라.<br>${svg(450, 128, `보기에서는 수 카드 ${b.join("")}를 규칙대로 움직인 모양이 있고, ${t.join("")} 카드를 같은 규칙으로 움직인 모양을 그릴 빈 상자`, body, 400)}`,
        answer: "그림 예시 참고",
        answerVisual: svg(110, 100, `수 카드 ${t.join("")}를 규칙대로 움직인 모양`, rotCard(t, 55, 50, "scale(-1 1) rotate(90)"), 150),
        solution: `보기에서 카드 ${b.join("")}${jong(num(b)) ? "은" : "는"} 시계 방향으로 90°만큼 돌린 다음 오른쪽으로 뒤집은 모양입니다. 같은 규칙으로 카드 ${t.join("")}${eul(num(t))} 시계 방향으로 90°만큼 돌린 다음 오른쪽으로 뒤집습니다. 카드 전체와 각 숫자가 함께 돌고 뒤집히므로 ${t[0]}${ga(t[0])} 위쪽에, ${t[1]}${ga(t[1])} 아래쪽에 오고 모양도 바뀝니다. 이 모양을 그린 그림이 답입니다.`
      };
    }
  });

  /* 79 */
  const sol79 = (cards, lead, diff) => { const out = []; const rec = (ds, used) => { if (ds.length === 5) { if (ds[0] !== lead) return; if (!ds.every(d => RT[d] !== undefined)) return; if (num(rot(ds)) - num(ds) === diff) out.push(num(ds)); return; } cards.forEach((c, i) => { if (!used.has(i)) rec([...ds, c], new Set([...used, i])); }); }; rec([], new Set()); return out.sort((x, y) => x - y); };
  data.push({
    n: 79, name: "180° 돌렸을 때 커지는 다섯 자리 수", page: 125, keyPage: 72,
    variants: [{ lead: 6, diff: 7920 }, { lead: 6, diff: 5940 }, { lead: 6, diff: 6930 }, { lead: 8, diff: 7032 }],
    make: ({ lead, diff }) => {
      const cards = [0, 1, 2, 4, 5, 6, 8, 9], sols = sol79(cards, lead, diff);
      const cw = 36, cs = cards.map((d, i) => card(d, 6 + i * cw, 6, { cw: 30, ch: 44, sw: 2.4 })).join("");
      return {
        prompt: `다음 수 카드로 만든 각 자리 수가 서로 다른 다섯 자리 수가 있다. 이 수를 180° 회전시키면 처음 수보다 ${diff}${ga(diff)} 더 커진다. 처음 수를 모두 구하여라. (단, 처음 수의 만의 자리 수는 ${lead}이다.)<br>${svg(6 + cards.length * cw + 4, 58, `수 카드 ${cards.join(", ")}`, cs, 6 + cards.length * cw + 4)}`,
        answer: sols.join(", "),
        solution: `4는 180° 돌리면 숫자가 되지 않으므로 사용하지 않습니다. 180° 돌리면 수의 차례가 거꾸로 되고 6과 9는 서로 바뀝니다. 만의 자리가 ${lead}이므로 돌린 수의 일의 자리는 ${RT[lead]}입니다. 카드 0, 1, 2, 5, 6, 8, 9를 한 번씩만 써서 ${diff}${ga(diff)} 더 커지는 수를 차례로 찾으면 ${sols.map(s => `${s}→${num(rot(digs(s)))}`).join(", ")}입니다. 따라서 처음 수는 ${sols.join(", ")}입니다.`
      };
    }
  });

  /* ---------- 등록 ---------- */
  data.sort((a, b) => a.n - b.n);
  const custom = new Map(), types = [];
  for (const item of data) {
    const id = `4-1s-u4-practice-${item.n}-original`;
    if (unit.subunits.flatMap(g => g.types).some(t => t.id === id)) continue;
    const pools = item.variants.map(v => item.make(v));
    const type = {
      id, number: item.n, typeNumber: item.n, book: "silryeok", sourceTier: "silryeok", name: item.name, label: item.name,
      sourceItemId: id, sourceItemLabel: `확인학습 ${item.n}번`, sourceSection: "practice",
      sourcePdfPage: item.page, sourcePrintedPage: item.page, sourceVerified: true, publisherKeyVerified: true,
      sourceMeta: { answerPdfPage: item.keyPage, questionNumber: item.n, matchBasis: `본책 ${item.page}쪽·답지 PDF ${item.keyPage}쪽 직접 대조` },
      generatorKey: "silryeok41MovePracticeB", generationMode: "fixed-verified-pool", implementationStatus: "fixed-verified-pool",
      reviewLocked: false, reviewReason: `실력 본책 ${item.page}쪽 원문과 답지 PDF ${item.keyPage}쪽을 대조하고 풀이를 독립 확인했습니다.`,
      difficultyBand: 0, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length, sameForAllDifficulties: true,
      automaticGrading: true, answerVisualRequired: item.draw === true, answerVisualStatus: item.draw === true ? "verified" : "not-required", independentAnswerVerified: true
    };
    types.push(type); custom.set(id, { type, pools });
  }
  if (types.length) { const group = unit.subunits.find(x => x.name === "확인학습"); if (group) group.types.push(...types); else unit.subunits.push({ id: `${unit.id}-practice`, number: unit.subunits.length + 1, name: "확인학습", types }); }
  const oldKey = engine.generatorKey.bind(engine), oldGenerate = engine.generate.bind(engine);
  engine.generatorKey = type => { const row = custom.get(type?.id); if (!row) return oldKey(type); return type.sourceItemId === row.type.sourceItemId && type.generatorKey === row.type.generatorKey && type.sourceVerified === true && !type.reviewLocked ? row.type.generatorKey : ""; };
  engine.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => { const row = custom.get(type?.id); if (!row) return oldGenerate(type, levelRank, difficultyOffset, seed, variant); if (!engine.generatorKey(type)) return null; const index = ((Number(variant) || 0) % row.pools.length + row.pools.length) % row.pools.length; return { ...row.pools[index], typeId: row.type.id, sourceItemId: row.type.sourceItemId, sourceExact: index === 0, publisherAnswerVerified: row.type.publisherKeyVerified && index === 0, officialAnswerVerified: row.type.publisherKeyVerified && index === 0, independentAnswerVerified: true, generationMode: "fixed-verified-pool", verifiedPoolIndex: index, verifiedVariantCount: row.pools.length, verifiedVariantTarget: row.pools.length }; };
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 실력 확인학습 보류분 6문항(곱셈 11·16·90·99, 이동 71·80): 답지의 문제가 본책과 달라 보류했던 것을 사용자 결정(2026-12-07)에 따라 본책 문제 기준으로 등록한다. 정답은 독립 계산(전수 탐색)으로 확인했다.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1"),engine=window.HSE_GENERATORS;
  if(!semester||!engine)return;
  // ── 조사·문장 도우미 ──
  const hasB=n=>[0,1,3,6,7,8].includes(Math.abs(n)%10);
  const eul=n=>n+(hasB(n)?"을":"를"),gwa=n=>n+(hasB(n)?"과":"와"),iga=n=>n+(hasB(n)?"이":"가"),eun=n=>n+(hasB(n)?"은":"는");
  const ro=n=>n+([0,3,6].includes(n%10)?"으로":"로"),ieo=n=>n+(hasB(n)?"이었":"였");
  const S=(...a)=>a.join(" "),lst=a=>a.join(", ");
  const bx=h=>`<div style='border:1px solid #222;display:table;margin:8px auto;padding:6px 18px;text-align:center'>${h}</div>`;
  const chip=n=>`<span style='display:inline-block;border:1px solid #222;padding:0 5px;margin:0 2px;line-height:1.3'>${n}</span>`;
  const digs=n=>String(n).split("").map(Number),dsum=n=>digs(n).reduce((a,b)=>a+b,0);
  const range=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i);
  // ── 세로셈 그리기(칸 계산식, 글자·선이 겹치지 않게 격자 위에 놓는다) ──
  const CW=26,RH=34,PX=10,PY=8,INK="#222",LG1={a:"㉠",b:"㉡",c:"㉢",d:"㉣"},LG2={a:"㉮",b:"㉯"};
  const cellsOf=(pat,full,lg)=>[...pat].map((ch,i)=>/[0-9]/.test(ch)?{k:"d",t:ch}:ch==="?"?{k:"b",f:full[i]}:{k:"l",t:lg[ch],f:full[i]});
  const itemSvg=(it,X,Y,ans)=>{
    const cx=X(it.c),cy=Y(it.r),txt=(s,bold)=>`<text x='${cx}' y='${cy+7}' text-anchor='middle' font-size='20' fill='${INK}'${bold?" font-weight='700'":""}>${s}</text>`;
    if(it.k==="d"||it.k==="o")return txt(it.t,false);
    if(it.k==="b")return `<rect x='${cx-11}' y='${cy-13}' width='22' height='26' fill='none' stroke='${INK}' stroke-width='1.3'/>`+(ans?txt(it.f,true):"");
    return ans?txt(it.f,true):txt(it.t,false);
  };
  const sheet=({cols,rows,items,lines,gapAt,gap=0,label,paths=[]},ans)=>{
    const W=PX*2+cols*CW+gap,H=PY*2+rows*RH,X=c=>PX+(c+.5)*CW+(gapAt!==undefined&&c>=gapAt?gap:0),Y=r=>PY+(r+.5)*RH;
    let o="";for(const it of items)o+=itemSvg(it,X,Y,ans);
    for(const l of lines)o+=`<line x1='${l.x1??X(l.c1)-CW/2+2}' y1='${PY+(l.r+1)*RH}' x2='${l.x2??X(l.c2)+CW/2-2}' y2='${PY+(l.r+1)*RH}' stroke='${INK}' stroke-width='1.4'/>`;
    for(const p of paths)o+=p(X,Y);
    return `<svg viewBox='0 0 ${W} ${H}' role='img' aria-label='${label}' style='display:block;width:min(100%,${W}px);height:auto;margin:8px auto;font-family:inherit'>${o}</svg>`;
  };
  // 곱셈 세로셈: p={a,b,rows,tot}(패턴 문자열), A·B 실제 수
  const mulLayout=(p,A,B,lg,off=0,r0=0)=>{
    const F={a:String(A),b:String(B),rows:digs(B).reverse().map(d=>String(A*d)),tot:String(A*B)};
    const lines=[[p.a,F.a,0],[p.b,F.b,0],...p.rows.map((r,i)=>[r,F.rows[i],i]),[p.tot,F.tot,0]];
    const m=Math.max(...lines.map(([s,,sh])=>s.length+sh)),cols=m+1,R=cols-1,items=[];
    lines.forEach(([pat,full,sh],ri)=>{const cs=cellsOf(pat,full,lg);cs.forEach((c,i)=>items.push({...c,c:off+R-sh-(pat.length-1-i),r:r0+ri}));});
    items.push({k:"o",t:"×",c:off,r:r0+1});
    const last=1+p.rows.length,rules=[{r:r0+1,c1:off,c2:off+R}];
    if(p.rows.length>1)rules.push({r:r0+last,c1:off,c2:off+R});
    return {cols,items,lines:rules};
  };
  const mulSvg=(p,A,B,lg,label,ans)=>{const L=mulLayout(p,A,B,lg);return sheet({...L,rows:p.rows.length+3,label},ans);};
  // 나눗셈 세로셈
  const divSvg=(p,lg,label,ans)=>{
    const ld=p.pd.length,ln=p.pn.length,d=p.d,nn=String(p.n),first=Number(nn.slice(0,ld))>=d?ld:ld+1,e0=ld+first-1,items=[],lines=[],last=ld+ln-1,gap=14;
    const put=(pat,full,endCol,r)=>{const cs=cellsOf(pat,full,lg);cs.forEach((c,i)=>items.push({...c,c:endCol-(pat.length-1-i),r}));};
    put(p.pd,String(d),ld-1,1);put(p.pn,nn,last,1);put(p.pq,p.q,last,0);
    const spans=[];
    p.pr.forEach((pat,i)=>{const end=i%2===0?e0+i/2:e0+(i+1)/2,r=2+i;put(pat,p.rows[i],end,r);spans.push({r,s:end-pat.length+1,e:end});});
    spans.forEach((sp,i)=>{if(i%2===0){const nx=spans[i+1];const s=nx?Math.min(sp.s,nx.s):sp.s,e=nx?Math.max(sp.e,nx.e):sp.e;lines.push({r:sp.r,c1:s,c2:e});}});
    const remR=2+p.pr.length;
    if(p.pr.length){put(p.pm,p.rem,last,remR);}
    const rows=p.pr.length?3+p.pr.length:2;
    return sheet({cols:ld+ln,rows,items,lines,gapAt:ld,gap,label,paths:[(X,Y)=>{const xb=X(ld)-CW/2-9,yt=PY+RH,yb=PY+2*RH;return `<path d='M${xb} ${yt}Q${xb+11} ${(yt+yb)/2} ${xb} ${yb}' fill='none' stroke='${INK}' stroke-width='1.4'/><line x1='${xb}' y1='${yt}' x2='${X(last)+CW/2}' y2='${yt}' stroke='${INK}' stroke-width='1.4'/>`;}]},ans);
  };
  // 두 소문항 나란히(87)
  const twoSvg=(p1,p2,label,ans)=>{
    const L1=mulLayout(p1.p,p1.A,p1.B,LG1,0,1),L2=mulLayout(p2.p,p2.A,p2.B,LG1,L1.cols+1,1),items=[...L1.items,...L2.items,{k:"o",t:"(1)",c:0,r:0},{k:"o",t:"(2)",c:L1.cols+1,r:0}];
    const rows=Math.max(p1.p.rows.length,p2.p.rows.length)+4;
    return sheet({cols:L1.cols+L2.cols+1,rows,items,lines:[...L1.lines,...L2.lines],label},ans);
  };
  const fits=(pat,s)=>pat.length===s.length&&[...pat].every((c,i)=>!/[0-9]/.test(c)||c===s[i]);
  const lastFits=(pat,s)=>{const c=pat[pat.length-1];return !/[0-9]/.test(c)||c===s[s.length-1];};
  const pairInfo=(form,p)=>{const st1=[],st2=[];for(let a=1;a<=9;a++)for(let b=1;b<=9;b++){if(a===b)continue;const {A,B}=form(a,b),rows=digs(B).reverse().map(d=>String(A*d)),tot=String(A*B);if(!p.rows.every((r,i)=>lastFits(r,rows[i]))||!lastFits(p.tot,tot))continue;st1.push([a,b]);if(p.rows.every((r,i)=>fits(r,rows[i]))&&fits(p.tot,tot))st2.push([a,b]);}return {st1,st2};};
  const divSteps=(d,n)=>{const s=String(n),ld=String(d).length;let i=ld,cur=Number(s.slice(0,i));if(cur<d){i++;cur=Number(s.slice(0,i));}let q="";const rows=[];for(;;){const qd=Math.floor(cur/d);q+=qd;rows.push(String(qd*d));const rem=cur-qd*d;if(i===s.length)return {q,rows,rem:String(rem)};cur=rem*10+Number(s[i]);rows.push(String(cur));i++;}};
  const divAll=p=>{const out=[],ld=p.pd.length,ln=p.pn.length;for(let d=10**(ld-1);d<10**ld;d++){if(!fits(p.pd,String(d)))continue;for(let n=10**(ln-1);n<10**ln;n++){if(!fits(p.pn,String(n)))continue;const s=divSteps(d,n);if(!fits(p.pq,s.q)||s.rows.length!==p.pr.length||!p.pr.every((r,i)=>fits(r,s.rows[i]))||!fits(p.pm,s.rem))continue;out.push([d,n]);}}return out;};
  // ── 일곱 획 숫자(디지털시계) ──
  const SEG={0:"abcdef",2:"abged",5:"afgcd",6:"afgedc",8:"abcdefg"};
  const digitPath=(d,x,y,w,h)=>{
    if(d===1)return `M${x+w/2} ${y}V${y+h}`;
    const m=y+h/2,L={a:[x,y,x+w,y],b:[x+w,y,x+w,m],c:[x+w,m,x+w,y+h],d:[x,y+h,x+w,y+h],e:[x,m,x,y+h],f:[x,y,x,m],g:[x,m,x+w,m]};
    return [...SEG[d]].map(k=>`M${L[k][0]} ${L[k][1]}L${L[k][2]} ${L[k][3]}`).join("");
  };
  // 디지털시계를 아래쪽 거울에 비춘 모습(위아래가 뒤집혀 보인다). 숫자 0~9 중 0·1·2·5·6·8만 쓴다.
  const mirrorClock=(h,m)=>{
    const ds=[Math.floor(h/10),h%10,Math.floor(m/10),m%10],xs=[26,58,114,146],y0=22,H=44,W=22;
    const dig=ds.map((d,i)=>digitPath(d,xs[i],y0,W,H)).join("");
    const dots=[[96,y0+H*0.3],[96,y0+H*0.7]].map(([cx,cy])=>`<rect x='${cx-3}' y='${cy-3}' width='6' height='6' fill='${INK}'/>`).join("");
    const cy=y0+H/2;
    return `<svg viewBox='0 0 192 88' role='img' aria-label='아래쪽 거울에 비친 디지털시계' style='display:block;width:min(100%,260px);height:auto;margin:8px auto;font-family:inherit'><rect x='3' y='3' width='186' height='82' rx='8' fill='#d0d0d0' stroke='${INK}' stroke-width='2.4'/><rect x='12' y='11' width='168' height='66' rx='4' fill='#fff' stroke='#666' stroke-width='1.2'/><g transform='translate(0 ${2*cy}) scale(1 -1)'><path d='${dig}' fill='none' stroke='${INK}' stroke-width='3.6' stroke-linecap='square'/>${dots}</g></svg>`;
  };
  // ── 자석판(5×5) 바둑돌 ──
  const board=(grid,marks)=>{
    const s=28,ox=[8,214],oy=8,svgW=ox[1]+5*s+8,svgH=oy*2+5*s;
    let o="";
    // 왼쪽: 바둑돌이 다 붙은 자석판
    o+=`<rect x='${ox[0]}' y='${oy}' width='${5*s}' height='${5*s}' fill='#fff' stroke='${INK}' stroke-width='1.6'/>`;
    for(let k=1;k<5;k++)o+=`<path d='M${ox[0]+k*s} ${oy}V${oy+5*s}M${ox[0]} ${oy+k*s}H${ox[0]+5*s}' stroke='#555' stroke-width='1'/>`;
    grid.forEach((row,i)=>[...row].forEach((c,j)=>{const cx=ox[0]+(j+.5)*s,cy=oy+(i+.5)*s;o+=`<circle cx='${cx}' cy='${cy}' r='10.5' fill='${c==="B"?INK:"#fff"}' stroke='${INK}' stroke-width='1.3'/>`;}));
    // 화살표
    const ax=ox[0]+5*s+14,ay=oy+2.5*s;
    o+=`<path d='M${ax} ${ay-5}H${ax+18}V${ay-11}L${ax+32} ${ay}L${ax+18} ${ay+11}V${ay+5}H${ax}Z' fill='#fff' stroke='${INK}' stroke-width='1.4' stroke-linejoin='round'/>`;
    // 오른쪽: ○표 한 곳만 바둑돌이 남은 자석판
    o+=`<rect x='${ox[1]}' y='${oy}' width='${5*s}' height='${5*s}' fill='#fff' stroke='${INK}' stroke-width='1.6'/>`;
    for(let k=1;k<5;k++)o+=`<path d='M${ox[1]+k*s} ${oy}V${oy+5*s}M${ox[1]} ${oy+k*s}H${ox[1]+5*s}' stroke='#555' stroke-width='1'/>`;
    for(const [i,j] of marks)o+=`<circle cx='${ox[1]+(j-.5)*s}' cy='${oy+(i-.5)*s}' r='10.5' fill='#fff' stroke='${INK}' stroke-width='1.3'/>`;
    return `<svg viewBox='0 0 ${svgW} ${svgH}' role='img' aria-label='바둑돌이 붙은 자석판과 돌리고 뒤집은 뒤 바둑돌이 남은 자리' style='display:block;width:min(100%,${svgW}px);height:auto;margin:8px auto;font-family:inherit'>${o}</svg>`;
  };
  // 자석판을 시계 방향으로 k번(90°씩) 돌린 뒤 뒤집은 결과: 결과의 (i,j)칸에 오는 처음 칸 [행,열](0부터)
  const turnMap=(k,flip,n=5)=>{
    let g=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>[i,j]));
    for(let t=0;t<k;t++)g=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>g[n-1-j][i]));
    if(flip==="right")g=g.map(r=>[...r].reverse());else g=[...g].reverse();
    return g;
  };
  // ── 등록 자료 ──
  const data3=[],data4=[];
  // 곱셈 11번
  data3.push({n:11,name:"거스름돈으로 받은 동전 중 십 원짜리의 개수",page:104,keyPage:43,
    variants:[{p:850,k:15,paid:13000,c:7},{p:720,k:12,paid:9000,c:7},{p:920,k:16,paid:15000,c:7},{p:920,k:14,paid:13000,c:8}],
    make:({p,k,paid,c})=>{
      const cost=p*k,ch=paid-cost,ext=ch-10*c,sols=[];
      for(let a=0;a<=c;a++)for(let b=0;a+b<=c;b++)for(let d=0;a+b+d<=c;d++){const e=c-a-b-d;if(10*a+50*b+100*d+500*e===ch)sols.push([a,b,d,e]);}
      const [a,x,y]=sols[0],parts=[];
      if(x)parts.push(`40원씩 ${x}번`);if(y)parts.push(`90원씩 ${y}번`);
      return {prompt:`정아는 1봉지에 ${p}원인 과자를 ${k}봉지 사고 ${paid}원을 냈다. 거스름돈으로 받은 동전을 세어 보니 모두 ${c}개였다. 이 중 십 원짜리 동전은 몇 개인가?`,answer:`${a}개`,
        solution:S(`거스름돈으로 받은 십 원짜리 동전의 개수를 구하는 문제입니다.`,`과자 값은 ${p}×${k}=${cost}(원)이므로 거스름돈은 ${paid}−${cost}=${ch}(원)입니다.`,
          `거스름돈이 ${ch}원으로 500원보다 적으므로 500원짜리 동전은 없고 10원, 50원, 100원짜리 동전만 있습니다.`,
          `동전 ${c}개가 모두 10원짜리라면 ${c}×10=${10*c}(원)이므로 실제 거스름돈보다 ${ch}−${10*c}=${ext}(원) 적습니다.`,
          `10원짜리 한 개를 50원짜리로 바꾸면 40원, 100원짜리로 바꾸면 90원이 늘어납니다.`,
          `늘어난 금액 ${ext}원을 40원과 90원으로 만드는 방법은 ${parts.join(", ")}뿐입니다.`,
          `따라서 50원짜리는 ${x}개, 100원짜리는 ${y}개이고 10원짜리는 ${c}−${x}−${y}=${a}(개)입니다.`)};
    }});
  // 곱셈 16번
  data3.push({n:16,name:"깨진 유리병을 뺀 수고비 구하기",page:104,keyPage:43,
    variants:[{N:936,a:30,b:50,m:37},{N:748,a:40,b:60,m:29},{N:925,a:30,b:80,m:45},{N:864,a:50,b:70,m:36}],
    make:({N,a,b,m})=>{
      const ok=N-m,pay=ok*a,fine=m*b,ans=pay-fine;
      return {prompt:`유리병 한 개를 운반하면 ${a}원씩 수고비를 받고, 한 개를 깨면 수고비도 못 받고 오히려 병값으로 ${b}원씩 물어내야 한다. 운반할 유리병은 모두 ${N}개였지만 운반 도중 ${m}개를 깼다고 하면 얼마의 수고비를 받아야 하겠는가?`,answer:`${ans}원`,
        solution:S(`받아야 할 수고비를 구하는 문제입니다.`,`깨뜨리지 않고 운반한 유리병은 ${N}−${m}=${ok}(개)입니다.`,`운반한 ${ok}개의 수고비는 ${ok}×${a}=${pay}(원)입니다.`,`깨뜨린 ${m}개는 ${b}원씩 물어내야 하므로 ${m}×${b}=${fine}(원)입니다.`,`받아야 할 수고비는 ${pay}−${fine}=${ans}(원)입니다.`)};
    }});
  // 곱셈 90번(세 자리 수 × 세 자리 수 복면산)
  const rowsOf=(A,B)=>digs(B).reverse().map(d=>String(A*d));
  const maskOf=(A,B)=>{const a=String(A),b=String(B),r=rowsOf(A,B),t=String(A*B);return {a:`?${a[1]}?`,b:`${b[0]}?${b[2]}`,rows:[`?${r[0][1]}?`,`${r[1][0]}?${r[1][2]}?`,`?${r[2][1]}?${r[2][3]}`],tot:`${t[0]}?${t[2]}?${t[4]}${t[5]}`};};
  const solve90=p=>{const out=[];for(let A=100;A<1000;A++){if(!fits(p.a,String(A)))continue;for(let B=100;B<1000;B++){if(!fits(p.b,String(B)))continue;const r=rowsOf(A,B),t=String(A*B);if(p.rows.every((x,i)=>fits(x,r[i]))&&fits(p.tot,t))out.push([A,B]);}}return out;};
  data3.push({n:90,name:"곱셈식 □ 안에 알맞은 숫자 (세 자리 × 세 자리)",page:114,keyPage:57,visual:true,
    variants:[{A:415,B:382},{A:449,B:552},{A:337,B:352},{A:289,B:682}],
    make:({A,B})=>{
      const p=maskOf(A,B),sols=solve90(p),rows=rowsOf(A,B),b0=B%10,b2=Math.floor(B/100),c=Math.floor(B/10)%10,box=s=>s.replace(/\?/g,"□"),t=String(A*B);
      const us=range(0,9).filter(u=>(u*b0)%10===Number(t[t.length-1]));
      const base=range(100,999).filter(x=>fits(p.a,String(x))&&us.includes(x%10));
      const s2=base.filter(x=>fits(p.rows[0],String(x*b0))),s3=s2.filter(x=>fits(p.rows[2],String(x*b2)));
      const sv=ans=>mulSvg(p,A,B,LG1,"세 자리 수와 세 자리 수의 곱셈 세로셈 빈칸 그림",ans);
      return {prompt:`□ 안에 알맞은 숫자를 써넣어라.<br>${sv(false)}`,answer:`${A}×${B}=${A*B}`,answerVisual:sv(true),
        solution:S(`곱셈식의 □ 안에 알맞은 숫자를 구하는 문제입니다.`,
          `곱의 일의 자리가 ${t[t.length-1]}이고 곱하는 수의 일의 자리가 ${b0}이므로 곱해지는 수의 일의 자리는 ${us.join(" 또는 ")}입니다.`,
          `첫째 줄 ${box(p.rows[0])}은 (곱해지는 수)×${b0}이고 세 자리 수이므로 곱해지는 수는 ${s2.join(", ")} 중 하나입니다.`,
          s3.length===1?`셋째 줄 ${box(p.rows[2])}은 (곱해지는 수)×${b2}이고 네 자리 수이므로 곱해지는 수는 ${A}입니다.`:`셋째 줄 ${box(p.rows[2])}은 (곱해지는 수)×${b2}이므로 곱해지는 수는 ${s3.join(", ")} 중 하나입니다.`,
          s3.length===1?`둘째 줄 ${box(p.rows[1])}은 ${A}×(곱하는 수의 십의 자리)이므로 ${A}×${c}=${A*c}에서 곱하는 수의 십의 자리는 ${c}입니다.`:`둘째 줄 ${box(p.rows[1])}과 곱 ${box(p.tot)}까지 맞는 것은 ${A}×${B}뿐입니다.`,
          `${A}×${B}=${A*B}이고 곱도 ${box(p.tot)}과 같은 모양입니다.`,
          `따라서 □ 안에 알맞은 숫자는 정답 그림에 쓴 수입니다.`)};
    }});
  // 곱셈 99번(나눗셈 ㄱㄴ)
  const LGD={a:"ㄱ",b:"ㄴ"};
  const div99=(d,n)=>{const s=divSteps(d,n);return {d,n,q:s.q,rem:s.rem,rows:[s.rows[0],s.rows[1],s.rows[2]],pd:`${String(d)[0]}?`,pn:"????",pq:"ab",pr:[`?${s.rows[0][1]}?`,"???",s.rows[2]],pm:s.rem};};
  const solve99=p=>{const out=[];for(let d=10;d<100;d++){if(!fits(p.pd,String(d)))continue;for(let n=Math.ceil(1000/d)*d;n<10000;n+=d){const s=divSteps(d,n);if(s.q.length!==2||s.q[0]===s.q[1]||s.rows.length!==3)continue;if(p.pr.every((x,i)=>fits(x,s.rows[i]))&&fits(p.pm,s.rem))out.push([d,n,s.q]);}}return out;};
  data3.push({n:99,name:"나눗셈식에서 서로 다른 숫자 ㄱ과 ㄴ의 합",page:115,keyPage:58,visual:true,
    variants:[{d:46,n:1610},{d:45,n:2070},{d:37,n:2109},{d:53,n:1696}],
    make:({d,n})=>{
      const p=div99(d,n),sols=solve99(p),q0=Number(p.q[0]),q1=Number(p.q[1]),box=s=>s.replace(/\?/g,"□"),sum=q0+q1;
      const dl=range(10,99).filter(x=>fits(p.pd,String(x))&&p.rows[2]%x===0&&p.rows[2]/x<=9);
      const cands=range(1,9).filter(c=>fits(p.pr[0],String(d*c)));
      const sv=ans=>divSvg(p,LGD,`${p.pd.replace(/\?/g,"□")}로 나누는 세로셈의 빈칸과 ㄱ, ㄴ 그림`,ans);
      return {prompt:`ㄱ과 ㄴ이 서로 다른 숫자를 나타낼 때 ㄱ과 ㄴ의 합을 구하여라.<br>${sv(false)}`,answer:`${sum}`,answerVisual:sv(true),
        solution:S(`ㄱ과 ㄴ의 합을 구하는 문제입니다.`,
          `나누어떨어지므로 마지막 곱 ${p.rows[2]}은 (나누는 수)×(몫의 일의 자리 ㄴ)입니다.`,
          `나누는 수는 ${box(p.pd)} 꼴의 두 자리 수이므로 ${p.rows[2]}=${d}×${q1}에서 나누는 수는 ${d}, ㄴ=${q1}입니다.`,
          `나누는 수 ${d}에 한 자리 수를 곱해 ${box(p.pr[0])} 꼴의 세 자리 수가 되는 경우는 ${cands.map(c=>`${d}×${c}=${d*c}`).join(", ")}입니다.`,
          cands.length>1?`ㄱ과 ㄴ은 서로 다른 숫자이고 ㄴ=${q1}이므로 ㄱ=${q0}입니다.`:`이 경우뿐이므로 ㄱ=${q0}입니다.`,
          `나눗셈은 ${n}÷${d}=${p.q}이므로 ㄱ+ㄴ=${q0}+${q1}=${sum}입니다.`)};
    }});
  // 이동 71번(거울에 비친 디지털시계)
  const SH={0:"0",1:"1",2:"5",5:"2",8:"8",6:"e"},FL={0:0,1:1,2:5,5:2,8:8,6:null};
  data4.push({n:71,name:"아래쪽 거울에 비친 디지털시계의 시각",page:124,keyPage:71,
    variants:[{h:5,m:26},{h:10,m:52},{h:12,m:58},{h:6,m:15}],
    make:({h,m})=>{
      const ds=[Math.floor(h/10),h%10,Math.floor(m/10),m%10],shown=ds.map(d=>SH[d]);
      return {prompt:`수정이는 디지털시계의 아래쪽에 거울을 비춰 보았더니 다음과 같았다. 지금 시각은 몇 시 몇 분인가?<br>${mirrorClock(h,m)}`,answer:`${h}시 ${m}분`,
        solution:S(`거울 속 디지털시계를 보고 지금 시각을 구하는 문제입니다.`,`거울을 아래쪽에 놓으면 위아래가 뒤집혀 보이므로 거울 속 모양을 다시 위아래로 뒤집으면 지금 시각의 숫자가 됩니다.`,
          `위아래로 뒤집으면 0, 1, 8은 그대로이고 2와 5는 서로 바뀌며 6은 e 모양이 됩니다.`,
          `거울 속 숫자 모양은 왼쪽부터 차례로 ${shown.join(", ")}이므로 처음 숫자는 ${ds.join(", ")}입니다.`,
          `따라서 지금 시각은 ${h}시 ${m}분입니다.`)};
    }});
  // 이동 80번(자석판의 바둑돌)
  const ORD=["첫째","둘째","셋째","넷째","다섯째"],FLIPW={right:"오른쪽으로",down:"아래쪽으로",up:"위쪽으로"};
  const opText=o=>`시계 ${o.rot==="cw"?"":"반대 "}방향으로 ${o.deg}°만큼 돌리고 ${FLIPW[o.flip]} 뒤집었더니`;
  const GO=[
    {rot:"ccw",deg:270,flip:"right",grid:["WBWBW","BBBWB","WBWBB","WBBBW","BWWBW"],marks:[[1,3],[1,5],[2,2],[2,5],[3,2],[3,3],[3,4],[3,5],[4,1],[4,4],[5,1],[5,3],[5,5]]},
    {rot:"cw",deg:90,flip:"down",grid:["BBBWW","BWWBB","WWWBB","WWWWW","WWWBB"],marks:[[1,1],[1,3],[1,5],[2,2],[2,3],[2,5],[3,1],[3,5],[4,1],[4,2],[4,4],[5,3],[5,5]]},
    {rot:"ccw",deg:90,flip:"up",grid:["WBBWB","WWWBW","BBWWW","WWWBB","BBWWB"],marks:[[1,1],[1,3],[1,4],[1,5],[2,3],[2,5],[3,1],[3,4],[3,5],[4,2],[4,4],[5,1],[5,5]]},
    {rot:"cw",deg:270,flip:"right",grid:["BWWBW","WBBWB","BWWBB","WWWBW","WWWBB"],marks:[[1,1],[1,3],[2,1],[2,2],[2,3],[2,5],[3,1],[3,3],[4,4],[4,5],[5,2],[5,4],[5,5]]}
  ];
  data4.push({n:80,name:"돌리고 뒤집은 자석판에 남은 검은 바둑돌",page:125,keyPage:72,draw:true,variants:GO,
    make:o=>{
      const quarter=(o.rot==="cw"?o.deg/90:4-o.deg/90)%4,mp=turnMap(quarter,o.flip);
      const byRow=[];let black=0;
      for(let r=1;r<=5;r++){
        const cells=o.marks.filter(([i])=>i===r).map(([i,j])=>{const [a,b]=mp[i-1][j-1],col=o.grid[a][b];if(col==="B")black++;return {a:a+1,b:b+1,col};});
        if(cells.length)byRow.push(`오른쪽 그림의 ${ORD[r-1]} 줄의 ○표는 처음 그림의 ${cells.map(x=>`(${x.a}, ${x.b})`).join(", ")}에 있던 바둑돌이고 ${cells.map(x=>x.col==="B"?"검은색":"흰색").join(", ")}입니다.`);
      }
      const transpose=mp[0][1][0]===1&&mp[0][1][1]===0;
      return {prompt:`바둑돌이 자석판에 왼쪽 그림과 같이 붙어 있다. 이 자석판을 ${opText(o)} 바둑돌이 몇 개 떨어져서 오른쪽 그림의 ○표 한 곳에만 남았다. 남은 바둑돌 중에서 검은색 바둑돌은 몇 개인가?<br>${board(o.grid,o.marks)}`,answer:`${black}개`,
        solution:S(`남은 바둑돌 중 검은색 바둑돌의 개수를 구하는 문제입니다.`,
          transpose?`자석판을 돌리고 뒤집으면 처음 그림의 위에서 □째 줄은 오른쪽 그림의 왼쪽에서 □째 세로줄이 되고, 처음 그림의 왼쪽에서 △째 줄은 오른쪽 그림의 위에서 △째 가로줄이 됩니다.`:`자석판을 돌리고 뒤집으면 처음 그림의 위에서 □째 줄은 오른쪽 그림의 오른쪽에서 □째 세로줄이 되고, 처음 그림의 왼쪽에서 △째 줄은 오른쪽 그림의 아래에서 △째 가로줄이 됩니다.`,
          `처음 그림의 칸은 (위에서 몇째 줄, 왼쪽에서 몇째 칸)으로 나타냅니다.`,...byRow,`따라서 남은 검은색 바둑돌은 모두 ${black}개입니다.`)};
    }});
  // ── 등록 ──
  const register=(unitNo,prefix,gkey,data)=>{
    const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===unitNo);
    if(!unit)return;
    const custom=new Map(),types=[];
    for(const item of data){
      const id=`4-1s-u${unitNo}-practice-${item.n}-original`;
      if(unit.subunits.flatMap(g=>g.types).some(t=>t.id===id))continue;
      const pools=item.variants.map(v=>item.make(v)),hasVisual=pools.every(x=>x.answerVisual);
      const type={id,number:item.n,typeNumber:item.n,book:"silryeok",sourceTier:"silryeok",name:item.name,label:item.name,sourceItemId:id,sourceItemLabel:`확인학습 ${item.n}번`,sourceSection:"practice",sourcePdfPage:item.page,sourcePrintedPage:item.page,sourceVerified:true,publisherKeyVerified:false,
        sourceMeta:{answerPdfPage:item.keyPage,questionNumber:item.n,matchBasis:`본책 ${item.page}쪽 기준(답지 PDF ${item.keyPage}쪽과 문제가 달라 본책 문제로 등록)`},generatorKey:gkey,generationMode:"fixed-verified-pool",implementationStatus:"fixed-verified-pool",reviewLocked:false,
        reviewReason:`답지의 문제와 본책 ${item.page}쪽 문제가 달라, 사용자 결정에 따라 본책 문제 기준으로 등록했습니다. 정답은 독립 계산으로 확인했습니다.`,difficultyBand:0,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,sameForAllDifficulties:true,automaticGrading:true,
        answerVisualRequired:hasVisual,answerVisualStatus:hasVisual?"verified":"not-required",independentAnswerVerified:true};
      types.push(type);custom.set(id,{type,pools});
    }
    if(types.length){const group=unit.subunits.find(x=>x.name==="확인학습");if(group)group.types.push(...types);else unit.subunits.push({id:`${unit.id}-practice`,number:unit.subunits.length+1,name:"확인학습",types});}
    const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
    engine.generatorKey=type=>{const row=custom.get(type?.id);if(!row)return oldKey(type);return type.sourceItemId===row.type.sourceItemId&&type.generatorKey===row.type.generatorKey&&type.sourceVerified===true&&!type.reviewLocked?row.type.generatorKey:"";};
    engine.generate=(type,levelRank,difficultyOffset,seed,variant=0)=>{const row=custom.get(type?.id);if(!row)return oldGenerate(type,levelRank,difficultyOffset,seed,variant);if(!engine.generatorKey(type))return null;const index=((Number(variant)||0)%row.pools.length+row.pools.length)%row.pools.length;return {...row.pools[index],typeId:row.type.id,sourceItemId:row.type.sourceItemId,sourceExact:index===0,publisherAnswerVerified:false,officialAnswerVerified:false,independentAnswerVerified:true,generationMode:"fixed-verified-pool",verifiedPoolIndex:index,verifiedVariantCount:row.pools.length,verifiedVariantTarget:row.pools.length};};
  };
  register(3,"mul","silryeok41HoldPracticeMul",data3);
  register(4,"move","silryeok41HoldPracticeMove",data4);
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 6단원 첫 배치(인쇄 62~63쪽, PDF 66~67쪽) 원문.
// 이전 u6 파일은 수정하지 않는다. 이 파일을 그 뒤에 불러 이번 배치의 원문·계산 답으로 덮어쓴다.
(function (root) {
  "use strict";

  const P = text => `<p style="margin:0 0 8px;line-height:1.7;word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const frac = (numerator, denominator) => `<span class="math-fraction" role="img" aria-label="${denominator}분의 ${numerator}"><span>${numerator}</span><span>${denominator}</span></span>`;
  const mission = (number, text) => P(`<span data-u6a-badge="${number}" aria-label="${number}번" style="display:inline-flex;width:1.2em;height:1.2em;align-items:center;justify-content:center;margin-right:.3em;border-radius:50%;background:#666;color:#fff;font-size:.9em;font-weight:700;line-height:1;vertical-align:-.12em">${number}</span>${text}`);
  const sequence = items => `<div style="text-align:center;line-height:2.8">${items.map((item, index) => `${index ? ", " : ""}<span style="white-space:nowrap">${item}</span>`).join("")}</div>`;
  const svgText = (x, y, value, size = 16, anchor = "start") => `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" style="font-size:${size}px;font-family:inherit;fill:#222">${value}</text>`;

  function blankSequence(rowNumber, values) {
    let x = 38;
    let body = svgText(4, 17, `(${rowNumber})`);
    values.forEach((value, index) => {
      if (index) {
        body += svgText(x, 17, ",");
        x += 14;
      }
      if (value === null) {
        body += `<rect x="${x}" y="4" width="25" height="25" style="fill:#fff;stroke:#222;stroke-width:1px" data-u6a-slot="0"/>`;
        x += 34;
      } else {
        body += svgText(x, 17, value);
        x += [...String(value)].length * 10 + 5;
      }
    });
    const width = Math.ceil(x + 6);
    const alt = `(${rowNumber}) ${values.map(value => value === null ? "빈칸" : value).join(", ")}`;
    return `<svg viewBox="0 0 ${width} 34" style="width:100%;max-width:${width}px;height:auto;display:block;margin:2px auto" role="img" aria-label="${alt}" data-u6a-row="${rowNumber}" data-board-target="">${body}</svg>`;
  }

  function mission4Sequence() {
    const values = [null, "7", null, null, "16", "…"];
    let x = 4;
    let body = "";
    const slots = [];
    values.forEach((value, index) => {
      if (index) {
        body += svgText(x, 17, ",");
        x += 14;
      }
      if (value === null) {
        body += `<rect x="${x}" y="4" width="25" height="25" style="fill:#fff;stroke:#222;stroke-width:1px" data-u6a-slot="${slots.length}"/>`;
        slots.push([x + 12.5, 16.5]);
        x += 34;
      } else {
        body += svgText(x, 17, value);
        x += [...value].length * 10 + 5;
      }
    });
    body += svgText(x, 17, ",");
    x += 16;
    body += `<circle cx="${x + 14}" cy="17" r="14" style="fill:#fff;stroke:#222;stroke-width:1px" data-u6a-mark-circle=""/>`;
    body += svgText(x + 14, 17, "㉠", 16, "middle");
    const width = Math.ceil(x + 34);
    return `<svg viewBox="0 0 ${width} 34" style="width:100%;max-width:${width}px;height:auto;display:block;margin:4px auto" role="img" aria-label="빈칸, 7, 빈칸, 빈칸, 16, 줄임표, 동그라미 안의 ㉠" data-u6a-mission4="" data-board-target="">${body}</svg>`;
  }

  const out = {};
  const put = (suffix, item) => {
    item.prompt = `<div class="simhwa-u6a-original">${item.prompt}</div>`;
    out[`4-1-u6-${suffix}`] = item;
  };

  // 개념탐구 1: 표제와 수열을 원문처럼 얇은 흑백 테두리 안에 둔다.
  put("t1", {
    prompt: `<div style="max-width:780px;margin:4px auto;border:1px solid #555"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777"><b style="padding:4px 7px;background:#e6e6e6">개념탐구 1</b><b style="padding:4px 7px">일렬로 나열한 수들의 규칙</b></div><div style="padding:8px 10px">${P("다음과 같이 분수를 늘어놓았다. 35번째 분수를 구하여라.")}${sequence([frac(2, 5), frac(5, 9), frac(8, 13), frac(11, 17), "…"])}</div></div>`,
    answer: "104/141",
    solution: steps(
      `분자는 2, 5, 8, 11, …로 3씩 커지고, 분모는 5, 9, 13, 17, …로 4씩 커집니다.`,
      "35번째 분자의 수는 2+3×34=104입니다.",
      "35번째 분모의 수는 5+4×34=141입니다.",
      `따라서 35번째 분수는 ${frac(104, 141)}입니다.`
    )
  });

  // 예제 1-1: 두 수열이 번갈아 나오는 배열에서 180의 모든 위치를 찾는다.
  put("t1-2", {
    prompt: P("다음은 일정한 규칙에 따라 자연수를 나열한 것이다. 180은 몇 번째 수인가?") +
      sequence(["12", "28", "19", "36", "26", "44", "33", "…"]),
    answer: "40번째와 49번째",
    solution: steps(
      "홀수 번째 수는 12, 19, 26, 33, …로 7씩 커집니다.",
      "180은 홀수 번째 수열의 25번째 수이므로 전체 배열에서는 2×25−1=49번째입니다.",
      "짝수 번째 수는 28, 36, 44, …로 8씩 커집니다.",
      "180은 짝수 번째 수열의 20번째 수이므로 전체 배열에서는 2×20=40번째입니다.",
      "따라서 180은 40번째와 49번째에 모두 나옵니다."
    )
  });

  // 예제 1-2: 합이 같은 순서쌍을 대각선으로 묶는다.
  put("t1-3", {
    prompt: P("다음과 같은 규칙으로 순서쌍이 배열되어 있다. 100번째 순서쌍을 구하여라. 또 (8, 3)은 몇 번째 순서쌍인가?") +
      sequence(["(1, 1)", "(1, 2)", "(2, 1)", "(1, 3)", "(2, 2)", "(3, 1)", "(1, 4)", "(2, 3)", "(3, 2)", "…"]),
    answer: "100번째: (9, 6), (8, 3)은 53번째",
    solution: steps(
      "합이 2인 순서쌍 1개, 합이 3인 순서쌍 2개, 합이 4인 순서쌍 3개, …로 묶입니다.",
      "합이 14인 묶음까지는 1+2+…+13=91개입니다. 100−91=9이므로 100번째는 합이 15인 묶음의 9번째 순서쌍입니다.",
      "합이 15인 묶음은 (1, 14), (2, 13), …, (9, 6), …이므로 100번째 순서쌍은 (9, 6)입니다.",
      "(8, 3)은 합이 11인 묶음의 8번째입니다. 앞의 9개 묶음에는 1+2+…+9=45개가 있으므로 45+8=53번째입니다."
    )
  });

  // 예제 1-3: 분모가 같은 분수끼리 한 묶음으로 센다.
  put("t1-4", {
    prompt: P(`다음 분수들이 규칙적으로 나열되어 있을 때, ${frac(17, 21)}은 몇 번째 분수인가?`) +
      sequence([frac(1, 1), frac(1, 2), frac(2, 2), frac(1, 3), frac(2, 3), frac(3, 3), frac(1, 4), frac(2, 4), frac(3, 4), frac(4, 4), "…"]),
    answer: "227번째",
    solution: steps(
      "분모가 1인 분수는 1개, 분모가 2인 분수는 2개, 분모가 3인 분수는 3개, …씩 묶입니다.",
      "분모가 20인 분수까지는 1+2+…+20=210개입니다.",
      `${frac(17, 21)}은 분모가 21인 묶음의 17번째이므로 210+17=227번째입니다.`
    )
  });

  // 예제 1-4: 분자와 분모의 증가량 차이로 처음 1이 되는 항을 찾는다.
  put("t1-5", {
    prompt: P("다음 분수들은 어떤 규칙에 따라 늘어놓은 것이다. 처음으로 1과 같게 되는 분수는 몇 번째 분수인가?") +
      sequence([frac(3, 50), frac(7, 53), frac(11, 56), frac(15, 59), frac(19, 62), "…"]),
    answer: "48번째",
    solution: steps(
      "분자는 3, 7, 11, 15, …로 4씩 커지고, 분모는 50, 53, 56, 59, …로 3씩 커집니다.",
      "처음 분수에서는 분모가 분자보다 47만큼 큽니다. 한 항씩 갈 때마다 그 차가 1씩 줄어듭니다.",
      "47번 더 나열하면 분모와 분자가 같아지므로 처음 1과 같은 분수는 48번째입니다."
    )
  });

  // Mission 1: 다섯 수열의 빈칸을 원문처럼 한 줄씩 제시한다.
  put("t1-6", {
    prompt: mission(1, "다음은 어떤 규칙에 따라 늘어놓은 수들이다. □ 안에 알맞은 수를 써넣어라.") +
      [
        blankSequence(1, ["3", "7", "11", "15", null, "23", "…"]),
        blankSequence(2, ["1", "3", "9", "27", null, "243", "…"]),
        blankSequence(3, ["1", "1", "2", "3", "5", "8", null, "21", "…"]),
        blankSequence(4, ["1", "3", "6", "9", "1", "3", "6", null, "1", "…"]),
        blankSequence(5, ["3", "5", "9", "15", "23", null, "45", "59", "…"])
      ].join(""),
    answer: "(1) 19, (2) 81, (3) 13, (4) 9, (5) 33",
    solution: steps(
      "(1)은 4씩 커지므로 빈칸은 15+4=19입니다.",
      "(2)는 3배씩 커지므로 빈칸은 27×3=81입니다.",
      "(3)은 앞의 두 수를 더하므로 빈칸은 5+8=13입니다.",
      "(4)는 1, 3, 6, 9가 되풀이되므로 빈칸은 9입니다.",
      "(5)는 더하는 수가 2, 4, 6, 8, 10, …으로 커지므로 빈칸은 23+10=33입니다."
    )
  });

  // Mission 2: 5씩 커지는 수열의 50번째 항.
  put("t1-7", {
    prompt: mission(2, "다음과 같이 규칙적으로 나열한 자연수가 있다. 이때, 50번째 수를 구하여라.") +
      sequence(["3", "8", "13", "18", "23", "…"]),
    answer: "248",
    solution: steps("수는 3부터 5씩 커집니다.", "50번째 수는 3+5×49=248입니다.")
  });

  // Mission 3: 괄호에 넣는 수의 개수가 1, 2, 4, 8, …로 두 배씩 커진다.
  put("t1-8", {
    prompt: mission(3, "나열한 자연수를 다음과 같은 규칙으로 괄호를 묶는다. 이때, 311은 몇 번째 괄호 안에 몇 번째 수인가?") +
      `<div style="text-align:center;line-height:2.2">(1), (2, 3), (4, 5, 6, 7), (8, 9, 10, 11, 12, 13, 14, 15), …</div>`,
    answer: "9번째 괄호 안에 56번째 수",
    solution: steps(
      "첫째 괄호부터 들어 있는 수의 개수는 1개, 2개, 4개, 8개, …로 두 배씩 커집니다.",
      "첫째부터 여덟째 괄호까지는 1+2+4+8+16+32+64+128=255개입니다.",
      "311−255=56이므로 311은 아홉째 괄호 안의 56번째 수입니다."
    )
  });

  // Mission 4: 앞의 수에 같은 수를 더하는 수열과 원문의 동그라미 ㉠.
  put("t1-9", {
    prompt: mission(4, "다음과 같이 앞의 수에 똑같은 수를 더하여 수를 나열하였다. 25번째 수 ㉠에 알맞은 수를 구하여라.") +
      mission4Sequence(),
    answer: "76",
    solution: steps(
      "둘째 수 7에서 다섯째 수 16까지는 세 번 더해 16−7=9가 됩니다.",
      "한 번 더할 때마다 9÷3=3씩 커집니다. 첫째 수는 7−3=4입니다.",
      "수열은 4, 7, 10, 13, 16, …입니다.",
      "25번째 수는 4+3×24=76이므로 ㉠=76입니다."
    )
  });

  // Mission 5: 분자는 4씩 커지고 분모는 3씩 작아진다.
  put("t1-10", {
    prompt: mission(5, "다음과 같이 일정한 규칙에 따라 분수가 나열되어 있을 때, 100번째 분수를 구하여라.") +
      sequence([frac(1, 1000), frac(5, 997), frac(9, 994), frac(13, 991), frac(17, 988), frac(21, 985), "…"]),
    answer: "397/703",
    solution: steps(
      "분자는 1부터 4씩 커지고 분모는 1000부터 3씩 작아집니다.",
      "100번째 분자는 1+4×99=397입니다.",
      "100번째 분모는 1000−3×99=703입니다.",
      `따라서 100번째 분수는 ${frac(397, 703)}입니다.`
    )
  });

  // Mission 6: 분자와 분모의 합이 같은 분수를 묶고 원문 테두리를 보존한다.
  put("t1-11", {
    prompt: mission(6, "다음은 일정한 규칙으로 분수를 나열한 것이다. 101번째 분수를 구하여라.") +
      `<div style="max-width:620px;margin:8px auto;padding:8px 10px;border:1px solid #333;border-radius:7px">${sequence([
        frac(1, 1), frac(2, 1), frac(1, 2), frac(3, 1), frac(2, 2), frac(1, 3),
        frac(4, 1), frac(3, 2), frac(2, 3), frac(1, 4), frac(5, 1), frac(4, 2), "…"
      ])}</div>`,
    answer: "5/10",
    solution: steps(
      "분자와 분모의 합이 2인 묶음은 1개, 합이 3인 묶음은 2개, 합이 4인 묶음은 3개, …입니다.",
      "13번째 묶음까지는 1+2+…+13=91개입니다. 101−91=10이므로 101번째는 14번째 묶음의 10번째 분수입니다.",
      "14번째 묶음은 14/1, 13/2, 12/3, 11/4, 10/5, 9/6, 8/7, 7/8, 6/9, 5/10, …이므로 101번째 분수는 5/10입니다."
    )
  });

  const target = root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {};
  // The earlier u6 file contains the same 11 keys. Keep this batch authoritative even if a cached loader reverses script order.
  for (const [key, value] of Object.entries(out)) {
    Object.defineProperty(target, key, {
      configurable: true,
      enumerable: true,
      get: () => value,
      set: () => {}
    });
  }
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 6단원 두 번째 배치(인쇄 64~65쪽, PDF 68~69쪽) 원문.
// 숫자·기호·순서는 300dpi 원본 렌더와 대조했다. 계산 답은 별도 감사 코드로 검산한다.
(function (root) {
  "use strict";

  const P = text => `<p style="margin:0 0 8px;line-height:1.65;word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const mission = (number, text) => P(`<span data-u6b-mission="${number}" aria-label="Mission ${number}" style="display:inline-flex;width:1.25em;height:1.25em;align-items:center;justify-content:center;margin-right:.35em;border-radius:50%;background:#555;color:#fff;font-size:.9em;font-weight:700;line-height:1;vertical-align:-.12em">${number}</span>${text}`);
  const svgText = (x, y, value, size = 16, anchor = "middle", attrs = "") => `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" style="font-size:${size}px;font-family:inherit;fill:#222" ${attrs}>${value}</text>`;
  const figure = (viewBox, aria, body, maxWidth = 520, kind = "") => `<svg class="u6b-figure" viewBox="${viewBox}" style="display:block;width:100%;max-width:${maxWidth}px;height:auto;margin:8px auto" role="img" aria-label="${aria}" data-board-target="" data-u6b-kind="${kind}">${body}</svg>`;
  const frac = (a, b) => `<span class="math-fraction" role="img" aria-label="${b}분의 ${a}"><span>${a}</span><span>${b}</span></span>`;

  function conceptTable() {
    const data = [
      [1, 2, 5, 10, 17, 26],
      [4, 3, 6, 11, 18, 27],
      [9, 8, 7, 12, 19, 28],
      [16, 15, 14, 13, 20, 29],
      [25, 24, 23, 22, 21, 30],
      [36, 35, 34, 33, 32, 31]
    ];
    const x0 = 78, y0 = 42, cw = 41, ch = 31;
    let body = "";
    for (let col = 0; col < 6; col += 1) {
      body += svgText(x0 + cw * (col + .5), 17, `${col + 1}열`, 13, "middle", `data-u6b-col="${col + 1}"`);
    }
    for (let row = 0; row < 6; row += 1) {
      body += svgText(36, y0 + ch * (row + .5), `${row + 1}행`, 13, "middle", `data-u6b-row-label="${row + 1}"`);
      for (let col = 0; col < 6; col += 1) {
        const x = x0 + cw * col, y = y0 + ch * row;
        body += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#fff" stroke="#444" stroke-width=".75"/>`;
        body += svgText(x + cw / 2, y + ch / 2, data[row][col], 15, "middle", `data-u6b-cell="${row + 1},${col + 1}"`);
      }
      body += svgText(x0 + cw * 6 + 12, y0 + ch * (row + .5), "…", 17, "middle", `data-u6b-row-dots="${row + 1}"`);
    }
    for (let col = 0; col < 6; col += 1) body += svgText(x0 + cw * (col + .5), y0 + ch * 6 + 13, "⋮", 17, "middle", `data-u6b-col-dots="${col + 1}"`);
    return figure("0 0 390 265", "1행부터 6행과 1열부터 6열까지의 표. 행별 수는 1 2 5 10 17 26; 4 3 6 11 18 27; 9 8 7 12 19 28; 16 15 14 13 20 29; 25 24 23 22 21 30; 36 35 34 33 32 31", body, 390, "concept-table");
  }

  function diagonalArray() {
    const rows = [
      ["1", "2", "4", "7", "11", "…"],
      ["3", "5", "8", "12", "…"],
      ["6", "9", "13", "…"],
      ["10", "14", "…"],
      ["15", "…"]
    ];
    const x0 = 142, dx = 46, y0 = 28, dy = 39;
    let body = `<defs><marker id="u6b-arrow" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="#333"/></marker></defs>`;
    for (let row = 0; row < rows.length; row += 1) {
      const y = y0 + row * dy;
      body += svgText(8, y, ["첫째 줄", "둘째 줄", "셋째 줄", "넷째 줄", "다섯째 줄"][row], 14, "start", `data-u6b-row-label="${row + 1}"`);
      body += `<line x1="92" y1="${y}" x2="126" y2="${y}" stroke="#333" stroke-width=".8" marker-end="url(#u6b-arrow)"/>`;
      rows[row].forEach((value, col) => {
        const x = x0 + col * dx;
        body += svgText(x, y, value, 16, "middle", `data-u6b-array="${row + 1},${col + 1}"`);
      });
    }
    // 원문에서 같은 대각선의 다음 수를 가리키는 가는 화살표.
    for (let diagonal = 2; diagonal <= 5; diagonal += 1) {
      const count = diagonal - 1;
      for (let step = 0; step < count; step += 1) {
        const fromRow = step, fromCol = diagonal - step - 1;
        const toRow = step + 1, toCol = diagonal - step - 2;
        if (fromRow >= rows.length || toRow >= rows.length || !rows[fromRow][fromCol] || !rows[toRow][toCol]) continue;
        const x1 = x0 + fromCol * dx - 5, y1 = y0 + fromRow * dy + 10;
        const x2 = x0 + toCol * dx + 5, y2 = y0 + toRow * dy - 10;
        body += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#555" stroke-width=".75" marker-end="url(#u6b-arrow)"/>`;
      }
    }
    body += svgText(142, y0 + dy * 5, "⋮", 17, "middle", `data-u6b-continuation=""`);
    return figure("0 0 405 240", "자연수 배열: 첫째 줄 1 2 4 7 11, 둘째 줄 3 5 8 12, 셋째 줄 6 9 13, 넷째 줄 10 14, 다섯째 줄 15. 대각선 화살표와 이어짐 표시", body, 405, "diagonal-array");
  }

  function pascalTriangle() {
    const rows = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]];
    const xCenter = 250, y0 = 20, dy = 35, dx = 38;
    let body = "";
    rows.forEach((row, rowIndex) => {
      const y = y0 + rowIndex * dy;
      body += svgText(5, y, ["첫 번째 행", "두 번째 행", "세 번째 행", "네 번째 행", ""][rowIndex], 13, "start", `data-u6b-row-label="${rowIndex + 1}"`);
      const start = xCenter - ((row.length - 1) * dx) / 2;
      row.forEach((value, col) => {
        const x = start + col * dx;
        body += svgText(x, y, value, 17, "middle", `data-u6b-pascal="${rowIndex + 1},${col + 1}"`);
      });
    });
    body += svgText(14, y0 + dy * 4, "⋮", 18, "middle");
    body += svgText(xCenter, y0 + dy * 5, "⋮", 20, "middle", `data-u6b-pascal-continuation=""`);
    return figure("0 0 315 205", "수 배열: 첫 번째 행 1, 두 번째 행 1 1, 세 번째 행 1 2 1, 네 번째 행 1 3 3 1, 다음 행 1 4 6 4 1, 아래로 이어짐", body, 315, "pascal-triangle");
  }

  function spiralThirty() {
    const rows = [
      ["1", "4", "9", "16", "", ""],
      ["2", "3", "8", "15", "", ""],
      ["5", "6", "7", "14", "", ""],
      ["10", "11", "12", "13", "", ""],
      ["17", "18", "19", "…", "", ""],
      ["", "", "", "", "", ""]
    ];
    const x0 = 22, y0 = 18, cw = 34, ch = 31;
    let body = `<defs><marker id="u6b-arrow-small" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="#333"/></marker></defs>`;
    for (let r = 0; r < 6; r += 1) {
      for (let c = 0; c < 6; c += 1) {
        const x = x0 + cw * c, y = y0 + ch * r;
        body += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#fff" stroke="#555" stroke-width=".8"/>`;
        if (rows[r][c]) body += svgText(x + cw / 2, y + ch / 2, rows[r][c], 13, "middle", `data-u6b-grid="${r + 1},${c + 1}"`);
      }
    }
    body += svgText(x0 + cw * 6 + 17, y0 + ch * 2.5, "…", 17, "middle");
    for (let c = 0; c < 6; c += 1) body += svgText(x0 + cw * (c + .5), y0 + ch * 6 + 12, "⋮", 15, "middle");
    body += svgText(x0 + cw * 6 + 17, y0 + ch * 5.6, "⋮", 15, "middle");
    // 오른쪽 30칸과 아래 30칸은 원문처럼 끝부분만 그려 생략을 표시한다.
    const sideX = x0 + cw * 6 + 24, sideY = y0 + 4, stripW = 29, stripH = 22;
    for (let i = 0; i < 3; i += 1) body += `<rect x="${sideX}" y="${sideY + i * stripH}" width="${stripW}" height="${stripH}" fill="#fff" stroke="#555" stroke-width=".8"/>`;
    body += svgText(sideX + stripW / 2, sideY + stripH * 3 + 6, "⋮", 16, "middle");
    const sideBottom = sideY + stripH * 3 + 35;
    for (let i = 0; i < 3; i += 1) body += `<rect x="${sideX}" y="${sideBottom + i * stripH}" width="${stripW}" height="${stripH}" fill="#fff" stroke="#555" stroke-width=".8"/>`;
    body += `<path d="M${sideX + 36} ${sideY}h6v${sideBottom + stripH * 3 - sideY}h-6" fill="none" stroke="#555" stroke-width=".9"/>`;
    body += svgText(sideX + 65, sideY + 75, "30칸", 13, "start");
    const bottomY = y0 + ch * 6 + 22, bottomX = x0;
    for (let i = 0; i < 3; i += 1) body += `<rect x="${bottomX + i * cw}" y="${bottomY}" width="${cw}" height="27" fill="#fff" stroke="#555" stroke-width=".8"/>`;
    body += svgText(bottomX + cw * 3 + 17, bottomY + 14, "…", 17, "middle");
    const lastStart = bottomX + cw * 4 + 18;
    for (let i = 0; i < 3; i += 1) body += `<rect x="${lastStart + i * cw}" y="${bottomY}" width="${cw}" height="27" fill="#fff" stroke="#555" stroke-width=".8"/>`;
    body += svgText(bottomX + cw * 2.8, bottomY + 48, "30칸", 13, "middle");
    body += `<circle cx="${lastStart + cw * 2 + cw / 2}" cy="${bottomY + 13.5}" r="9" fill="#fff" stroke="#333" stroke-width=".8" data-u6b-end-circle=""/>`;
    body += svgText(lastStart + cw * 2 + cw / 2, bottomY + 13.5, "㉠", 12, "middle", `data-u6b-end=""`);
    return figure("0 0 405 325", "30칸씩인 정사각 표의 시작 부분과 마지막 행·열의 일부. 1 4 9 16, 2 3 8 15, 5 6 7 14, 10 11 12 13, 17 18 19, 오른쪽 끝과 아래 끝은 30칸이며 맨 끝 칸은 ㉠", body, 405, "spiral-thirty");
  }

  // 교재 인쇄면(70dpi 아님, 300dpi 스캔)에서 오려 낸 원본 그림. 숫자 위치마다 보이지 않는 글자를 두어 판서가 그대로 쓴다.
  const HANDS_SCAN = "data:image/png;base64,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";
  function hands() {
    const fingers = ["엄지", "검지", "가운데", "약지", "새끼"];
    // [손, 손가락 번호(0=엄지), 수, x, y] — 원본 그림 위의 숫자 위치
    const spots = [
      ["left", 3, 33, 88, 75], ["left", 2, 34, 146, 62], ["left", 1, 35, 201, 67], ["left", 0, 36, 250, 85],
      ["left", 3, 31, 88, 112], ["left", 2, 30, 146, 100], ["left", 1, 29, 200, 107], ["left", 0, 28, 250, 130],
      ["left", 4, 32, 40, 127], ["left", 3, 15, 88, 150], ["left", 2, 16, 146, 135], ["left", 1, 17, 200, 146],
      ["left", 3, 13, 88, 185], ["left", 2, 12, 146, 173], ["left", 1, 11, 200, 183], ["left", 4, 14, 44, 226],
      ["left", 0, 18, 250, 229], ["left", 0, 10, 251, 269],
      ["right", 2, 25, 531, 20], ["right", 3, 26, 473, 40], ["right", 3, 24, 577, 40], ["right", 2, 21, 531, 66],
      ["right", 4, 27, 421, 77], ["right", 3, 20, 473, 85], ["right", 3, 22, 577, 86], ["right", 4, 19, 421, 129],
      ["right", 4, 23, 630, 125], ["right", 2, 7, 531, 145], ["right", 1, 8, 473, 164], ["right", 3, 6, 580, 158],
      ["right", 2, 3, 531, 183], ["right", 1, 2, 473, 201], ["right", 3, 4, 580, 196], ["right", 0, 9, 423, 219],
      ["right", 4, 5, 629, 233], ["right", 0, 1, 425, 266]
    ];
    let body = `<image style="mix-blend-mode:multiply" href="${HANDS_SCAN}" x="0" y="0" width="675" height="498"/>`;
    for (const [hand, f, n, x, y] of spots) body += svgText(x, y, n, 20, "middle", `data-u6b-finger="${hand}-${fingers[f]}-${n}" fill-opacity="0"`);
    body += svgText(145, 442, "왼손", 20, "middle", `data-u6b-hand="left" fill-opacity="0"`);
    body += svgText(535, 442, "오른손", 20, "middle", `data-u6b-hand="right" fill-opacity="0"`);
    return figure("0 0 675 498", "교재 그림: 왼손과 오른손의 손가락에 1부터 36까지 차례로 표시한 그림. 오른손 1~9, 왼손 10~18, 오른손 19~27, 왼손 28~36", body, 520, "hands");
  }

  function mission1Triangle() {
    const rows = [
      ["1", "1"],
      ["1", "2", "1"],
      ["1", "4", "4", "1"],
      ["1", null, null, "6", "1"],
      ["1", "8", null, "20", "8", "1"],
      ["1", null, null, "50", "㉠", "10", "1"]
    ];
    const cx = 270, y0 = 25, dy = 43, dx = 44;
    let body = "";
    rows.forEach((row, rowIndex) => {
      const y = y0 + rowIndex * dy, start = cx - (row.length - 1) * dx / 2;
      row.forEach((value, col) => {
        const x = start + col * dx;
        if (value === null || value === "㉠") {
          body += `<rect x="${x - 19}" y="${y - 17}" width="38" height="34" fill="#fff" stroke="#222" stroke-width="1" data-u6b-triangle-slot="${rowIndex + 1},${col + 1}"/>`;
          if (value) body += svgText(x, y, value, 16, "middle", `data-u6b-target-symbol="㉠"`);
        } else body += svgText(x, y, value, 17, "middle", `data-u6b-triangle="${rowIndex + 1},${col + 1}"`);
      });
    });
    return figure("0 0 540 300", "삼각형 수 배열: 1 1; 1 2 1; 1 4 4 1; 1 빈칸 빈칸 6 1; 1 8 빈칸 20 8 1; 1 빈칸 빈칸 50 ㉠ 10 1", body, 540, "mission1-triangle");
  }

  function weekdays() {
    const days = ["일", "월", "화", "수", "목", "금", "토"];
    const rows = [
      [[1, 0], [2, 2], [3, 4], [4, 6]],
      [[7, 1], [6, 3], [5, 5]],
      [[8, 0], [9, 2], [10, 4], [11, 6]],
      [[14, 1], [13, 3], [12, 5]],
      [[15, 0], [16, 2], ["…", 4]]
    ];
    const x0 = 44, dx = 47, y0 = 34, dy = 39;
    let body = "";
    days.forEach((day, col) => {
      const x = x0 + dx * col;
      body += svgText(x, 15, day, 15, "middle", `data-u6b-weekday="${day}"`);
      body += `<line x1="${x - 12}" y1="24" x2="${x + 12}" y2="24" stroke="#333" stroke-width=".8"/>`;
    });
    rows.forEach((row, rowIndex) => row.forEach(([value, col]) => {
      body += svgText(x0 + dx * col, y0 + dy * rowIndex, value, 16, "middle", `data-u6b-day-entry="${rowIndex + 1},${col + 1}"`);
    }));
    return figure("0 0 395 235", "요일 머리글 일 월 화 수 목 금 토. 1은 일요일, 2 화요일, 3 목요일, 4 토요일, 7 월요일, 이어서 15 일요일, 16 화요일", body, 395, "weekdays");
  }

  function squareSpiral() {
    const grid = [
      [1, 2, 5, 10, 17, 26],
      [4, 3, 6, 11, 18, 27],
      [9, 8, 7, 12, 19, 28],
      [16, 15, 14, 13, 20, 29],
      [25, 24, 23, 22, 21, 30],
      [36, 35, 34, 33, 32, 31]
    ];
    const x0 = 55, y0 = 24, dx = 58, dy = 38;
    let body = "";
    // 원문처럼 세로 진행선과 각 아랫변의 왼쪽 진행선을 짧게 잇는다.
    for (let col = 2; col <= 6; col += 1) {
      for (let row = 1; row < col; row += 1) {
        const x = x0 + dx * (col - 1);
        body += `<line x1="${x}" y1="${y0 + dy * (row - 1) + 11}" x2="${x}" y2="${y0 + dy * row - 11}" stroke="#333" stroke-width=".65"/>`;
      }
    }
    for (let row = 2; row <= 6; row += 1) {
      for (let col = 1; col < row; col += 1) {
        const y = y0 + dy * (row - 1) + 11;
        body += `<line x1="${x0 + dx * (col - 1) + 10}" y1="${y}" x2="${x0 + dx * col - 10}" y2="${y}" stroke="#333" stroke-width=".65"/>`;
      }
    }
    for (let r = 0; r < 6; r += 1) {
      for (let c = 0; c < 6; c += 1) body += svgText(x0 + dx * c, y0 + dy * r, grid[r][c], 15, "middle", `data-u6b-square-cell="${r + 1},${c + 1}"`);
    }
    return figure("0 0 430 280", "6행 6열 정사각 나선 수 배열: 1 2 5 10 17 26; 4 3 6 11 18 27; 9 8 7 12 19 28; 16 15 14 13 20 29; 25 24 23 22 21 30; 36 35 34 33 32 31", body, 430, "square-spiral");
  }

  function triangularRows() {
    const rows = [[1], [2, 3], [4, 5, 6], [7, 8, 9, 10], [11, 12, 13, 14, 15]];
    const cx = 235, dx = 39, y0 = 28, dy = 38;
    let body = `<defs><marker id="u6b-row-arrow" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="#333"/></marker></defs>`;
    rows.forEach((row, rowIndex) => {
      const y = y0 + rowIndex * dy, start = cx - (row.length - 1) * dx / 2;
      row.forEach((value, col) => body += svgText(start + dx * col, y, value, 17, "middle", `data-u6b-triangular-row="${rowIndex + 1},${col + 1}"`));
      body += `<line x1="${cx + 107}" y1="${y}" x2="${cx + 87}" y2="${y}" stroke="#333" stroke-width=".75" marker-end="url(#u6b-row-arrow)"/>`;
      body += svgText(352, y, ["첫번째 줄", "두 번째 줄", "세 번째 줄", "네 번째 줄", "다섯 번째 줄"][rowIndex], 13, "start", `data-u6b-row-label="${rowIndex + 1}" font-weight="700"`);
    });
    body += svgText(cx, y0 + dy * 5 + 3, "⋮", 18, "middle");
    return figure("0 0 445 235", "삼각형 배열: 첫째 줄 1, 둘째 줄 2 3, 셋째 줄 4 5 6, 넷째 줄 7 8 9 10, 다섯째 줄 11 12 13 14 15", body, 445, "triangular-rows");
  }

  function diagonalNaturalArray() {
    const rows = [
      [1, 2, 4, 7, 11, 16, "…"],
      [3, 5, 8, 12, 17, "…"],
      [6, 9, 13, 18, "…"],
      [10, 14, 19, "…"],
      [15, 20, "…"],
      [21, "…"]
    ];
    const cx = 270, dx = 45, y0 = 24, dy = 36;
    let body = "";
    rows.forEach((row, rowIndex) => {
      const start = 175;
      row.forEach((value, col) => body += svgText(start + dx * col, y0 + dy * rowIndex, value, 17, "middle", `data-u6b-diagonal="${rowIndex + 1},${col + 1}" font-weight="700"`));
    });
    body += svgText(175, y0 + dy * 6, "⋮", 18, "middle");
    return figure("0 0 540 255", "삼각 배열: 1 2 4 7 11 16; 3 5 8 12 17; 6 9 13 18; 10 14 19; 15 20; 21; 이어짐", body, 540, "diagonal-natural-array");
  }

  // 교재 인쇄면에서 오려 낸 원본 그림(실로폰과 치는 순서). 판서가 쓰는 건반·계명 표지는 보이지 않게 둔다.
  const XYLO_SCAN = "data:image/png;base64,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";
  function xylophone() {
    let body = `<image style="mix-blend-mode:multiply" href="${XYLO_SCAN}" x="0" y="0" width="870" height="550"/><g visibility="hidden">`;
    for (let i = 1; i <= 8; i += 1) body += `<rect x="${(i - 1) * 100}" y="0" width="10" height="10" data-u6b-key="${i}"/><text x="${(i - 1) * 100}" y="20" data-u6b-note="${i}">${["낮은 도", "레", "미", "파", "솔", "라", "시", "높은 도"][i - 1]}</text>`;
    body += "</g>";
    return figure("0 0 870 550", "교재 그림: 낮은 도, 레, 미, 파, 솔, 라, 시, 높은 도의 8개 건반 실로폰. 아래에는 도에서 높은 도까지 오른쪽으로, 되돌아 왼쪽으로, 다시 오른쪽으로 이어지는 치는 순서가 있다", body, 520, "xylophone");
  }

  const out = {};
  const put = (suffix, item) => {
    item.prompt = `<div class="simhwa-u6b-original">${item.prompt}</div>`;
    out[`4-1-u6-${suffix}`] = item;
  };

  // 개념탐구 2: [행, 열]로 나타낸 사각 나선 표.
  put("t2", {
    prompt: `<div style="max-width:780px;margin:4px auto;border:1px solid #555"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777"><b style="padding:4px 7px;background:#e6e6e6">개념탐구 2</b><b style="padding:4px 7px">여러 가지 배열에서 수들의 규칙</b></div><div style="padding:8px 10px"><div class="u6b-concept-layout"><div>${P("다음 표는 어떤 규칙에 따라 수를 나열한 것이다. 이 표에서 3행 4열의 수는 12이고, [3, 4]=12와 같이 나타내기로 할 때, 다음 물음에 답하여라.")}${P("(1) [10, 10]을 구하여라.")}${P("(2) [4, 9]와 [9, 4]의 차를 구하여라.")}${P("(3) 150의 위치를 기호로 나타내어라.")}</div>${conceptTable()}</div></div></div>`,
    answer: "91, 10, [6, 13]",
    solution: steps(
      "행과 열 가운데 큰 수를 n이라고 하면, n번째 사각 테두리는 (n−1)²+1부터 n²까지예요.",
      "행이 열보다 크지 않으면 [r, c]=(c−1)²+r이고, 행이 열보다 크면 [r, c]=r²−c+1이에요.",
      "[10, 10]=9²+10=91이에요.",
      "[4, 9]=8²+4=68, [9, 4]=9²−4+1=78이므로 차는 78−68=10이에요.",
      "12²=144<150≤169=13²이고 150−144=6이므로 150의 위치는 [6, 13]이에요."
    )
  });

  // 예제 2-1: 오른쪽 삼각 배열의 8번째 줄, 5번째 수.
  put("t2-2", {
    prompt: P("일정한 규칙에 따라 오른쪽과 같이 수들을 나열할 때, 위에서부터 8번째 줄 5번째 수를 구하여라.") + diagonalArray(),
    answer: "74",
    solution: steps(
      "대각선으로 내려가는 수는 1, 2, 3, 4, …씩 차례로 놓여요.",
      "8번째 줄 5번째 수는 8+5−1=12번째 대각선에 있어요.",
      "앞의 11개 대각선에는 1+2+…+11=66개가 있어요.",
      "12번째 대각선에서 8번째에 놓인 수는 66+8=74예요."
    )
  });

  // 예제 2-2: 파스칼 삼각형의 2000번째 줄 왼쪽 세 번째 수.
  put("t2-3", {
    prompt: P("오른쪽 그림에서 일정한 규칙을 따라 수를 배열하였다. 위에서 2000번째 행의 왼쪽에서부터 세 번째 수는 무엇인가?") + pascalTriangle(),
    answer: "1997001",
    solution: steps(
      "각 줄의 수는 바로 위 두 수를 더해 만들어요.",
      "왼쪽에서 세 번째 수는 셋째 줄에서 1, 넷째 줄에서 3, 다섯째 줄에서 6으로 늘어요.",
      "2000번째 줄의 세 번째 수는 1+2+…+1998이에요.",
      "1998×1999÷2=1,997,001이므로 답은 1,997,001이에요."
    )
  });

  // 예제 2-3: 30×30 사각 나선 표의 마지막 줄 오른쪽 끝.
  put("t2-4", {
    prompt: P("가로 30칸, 세로 30칸으로 그려진 표에 오른쪽과 같이 이 수를 차례로 써넣으려고 한다. 오른쪽 끝 맨 마지막 줄인 ㉠에 알맞은 수를 구하여라.") + spiralThirty(),
    answer: "871",
    solution: steps(
      "한 바깥 테두리가 끝날 때마다 테두리 한 변의 길이만큼인 수가 늘어나요.",
      "30×30 표의 마지막 테두리는 29²+1부터 30²까지예요.",
      "마지막 줄의 오른쪽 끝은 오른쪽 아래 모서리이므로 30²−30+1=871이에요.",
      "따라서 ㉠에 알맞은 수는 871이에요."
    )
  });

  // 예제 2-4: 양손 손가락에 수를 차례로 놓는다.
  put("t2-5", {
    prompt: P("오른쪽 그림과 같이 손가락으로 수를 세고 있다. 103은 어느 손 몇 번 손가락으로 세어지는가?") + hands(),
    answer: "왼손 4번째 손가락(약지)",
    solution: steps(
      "오른손 손가락을 왕복하며 1부터 9까지 세고, 이어서 왼손 손가락을 왕복하며 10부터 18까지 세어요.",
      "두 손을 한 번씩 세면 18개 수가 한 묶음이에요.",
      "103=18×5+13이므로 왼손 순서에서 13번째예요.",
      "왼손은 엄지부터 세어 10, 11, 12, 13이므로 네 번째 손가락인 약지예요."
    )
  });

  // Mission 1: 삼각형 배열의 빈칸과 ㉠.
  put("t2-6", {
    prompt: mission(1, "다음 그림은 어떤 규칙에 따라 수를 삼각형 모양으로 나열한 것이다. ㉠에 알맞은 수를 구하여라.") + mission1Triangle(),
    answer: "34",
    solution: steps(
      "각 수는 바로 위 왼쪽 수와 바로 위 오른쪽 수, 두 줄 위의 왼쪽 수를 더해 만들어요.",
      "넷째 줄은 1, 6, 10, 6, 1이고 다섯째 줄은 1, 8, 20, 20, 8, 1이에요.",
      "㉠은 다섯째 줄의 20과 8, 두 줄 위 넷째 줄의 6을 더한 수예요.",
      "20+8+6=34이므로 ㉠=34예요."
    )
  });

  // Mission 2: 일요일부터 시작하는 7요일 배열.
  put("t2-7", {
    prompt: mission(2, "다음과 같이 규칙적으로 수를 써나갈 때, 300은 어느 요일 아래에 쓰이는가?") + weekdays(),
    answer: "수요일",
    solution: steps(
      "수는 1부터 7개씩 한 묶음으로 요일 아래에 놓이고, 다음 묶음은 다시 일요일부터 시작해요.",
      "300을 7로 나누면 42묶음 뒤에 6개가 남아요.",
      "일요일부터 세어 여섯째 요일은 수요일이에요."
    )
  });

  // Mission 3: 사각 나선 표에서 10번째 줄 왼쪽 13번째 수.
  put("t2-8", {
    prompt: mission(3, "자연수를 다음 표와 같이 일정한 규칙으로 배열하였다. 위에서 시작하여 10번째, 왼쪽에서부터 13번째 수는 얼마인가?") + squareSpiral(),
    answer: "154",
    solution: steps(
      "13번째 열이 10번째 행보다 크므로 그 칸은 13번째 사각 테두리의 위쪽 변에 있어요.",
      "앞의 12개 테두리에는 12²=144개가 있어요.",
      "그 테두리의 위에서 10번째 칸은 144+10=154예요."
    )
  });

  // Mission 4: 삼각형으로 수를 늘어놓은 12번째 줄의 오른쪽 끝.
  put("t2-9", {
    prompt: mission(4, "아래와 같이 수를 늘어놓았을 때, 12번째 줄의 가장 오른쪽에 있는 수는 얼마인가?") + triangularRows(),
    answer: "78",
    solution: steps(
      "첫째 줄에 1개, 둘째 줄에 2개처럼 줄마다 하나씩 더 놓아요.",
      "12번째 줄의 가장 오른쪽 수까지는 1+2+…+12개의 수가 놓여요.",
      "1+2+…+12=12×13÷2=78이므로 답은 78이에요."
    )
  });

  // Mission 5: 삼각 대각 배열에서 200의 줄과 위치.
  put("t2-10", {
    prompt: mission(5, "자연수를 다음과 같이 배열하였다. 9는 3번째 줄에 2번째 위치에 배열되었다. 200은 몇 번째 줄 몇 번째 위치에 배열되는가?") + diagonalNaturalArray(),
    answer: "10번째 줄 11번째 위치",
    solution: steps(
      "대각선마다 들어 있는 수의 개수는 1개, 2개, 3개, …로 늘어요.",
      "처음 19개 대각선에는 1+2+…+19=190개가 있어요.",
      "200−190=10이므로 200은 20번째 대각선의 10번째 수예요.",
      "20번째 대각선에서 10번째 수는 10번째 줄 11번째 위치예요."
    )
  });

  // Mission 6: 8개 건반을 왕복하며 500번째 계명을 찾는다.
  put("t2-11", {
    prompt: mission(6, "8개의 건반으로 된 실로폰을 다음과 같은 방법으로 치려고 한다. 이와 같은 방법으로 실로폰을 계속 친다면 500번째로 치게 되는 건반의 계명을 써라.") + xylophone(),
    answer: "라",
    solution: steps(
      "낮은 도에서 높은 도까지 8개 건반을 친 뒤, 끝 건반은 다시 치지 않고 되돌아가요.",
      "도에서 높은 도까지 8번, 높은 도에서 낮은 도 직전까지 6번 치면 14번마다 같은 흐름이 반복돼요.",
      "500=14×35+10이므로 500번째는 한 묶음의 열 번째 건반이에요.",
      "열 번째는 라이므로 답은 라예요."
    )
  });

  const target = root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {};
  for (const [key, value] of Object.entries(out)) {
    Object.defineProperty(target, key, {
      configurable: true,
      enumerable: true,
      value
    });
  }
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 6단원 세 번째 배치(인쇄 66~67쪽, PDF 70~71쪽) 원문.
// 원문 글·수·기호·그림은 300dpi 렌더와 대조했고 답은 별도 감사 코드로 다시 계산한다.
(function (root) {
  "use strict";

  const P = text => `<p style="margin:0 0 8px;line-height:1.65;word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const center = text => `<div style="text-align:center;line-height:2.6">${text}</div>`;
  const mission = (number, text) => P(`<span data-u6c-mission="${number}" aria-label="Mission ${number}" style="display:inline-flex;width:1.25em;height:1.25em;align-items:center;justify-content:center;margin-right:.35em;border-radius:50%;background:#555;color:#fff;font-size:.9em;font-weight:700;line-height:1;vertical-align:-.12em">${number}</span>${text}`);
  const svgText = (x, y, value, size = 14, anchor = "middle", attrs = "") => `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" style="font-size:${size}px;font-family:inherit;fill:#222" ${attrs}>${value}</text>`;
  const figure = (viewBox, aria, body, maxWidth, kind) => `<svg class="u6c-figure" viewBox="${viewBox}" style="display:block;width:100%;max-width:${maxWidth}px;height:auto;margin:8px auto;overflow:visible" role="img" aria-label="${aria}" data-board-target="" data-u6c-kind="${kind}">${body}</svg>`;

  function numberTable() {
    const x0 = 4, y0 = 4, cw = 38, ch = 26;
    let body = "";
    for (let row = 0; row < 8; row += 1) {
      for (let col = 0; col < 8; col += 1) {
        const x = x0 + cw * col, y = y0 + ch * row;
        body += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#fff" stroke="#555" stroke-width=".85" data-u6c-e34-cell="${row + 1},${col + 1}"/>`;
        if (row === 6) {
          for (let dot = 0; dot < 4; dot += 1) body += `<circle cx="${x + cw / 2}" cy="${y + 5 + dot * 5.3}" r="1.05" fill="#222" data-u6c-e34-ellipsis="${row + 1},${col + 1}"/>`;
        } else {
          const value = row < 6 ? row * 8 + col + 1 : 393 + col;
          body += svgText(x + cw / 2, y + ch / 2, value, 12.5, "middle", `data-u6c-e34-value="${row + 1},${col + 1}"`);
        }
      }
    }
    // 원문은 2~4행, 2~4열의 3×3 칸을 굵은 실선으로 둘렀다.
    body += `<rect x="${x0 + cw}" y="${y0 + ch}" width="${cw * 3}" height="${ch * 3}" fill="none" stroke="#222" stroke-width="2.5" data-u6c-e34-box=""/>`;
    return figure("0 0 314 216", "8열 수 배열표. 1부터 48까지 여섯 행, 일곱째 행은 세로 줄임표, 마지막 행은 393부터 400. 10 11 12, 18 19 20, 26 27 28의 3×3 영역에 굵은 테두리", body, 314, "example-table");
  }

  function mission3Table() {
    const x0 = 34, y0 = 25, dx = 56, dy = 27;
    const rows = [
      [1, 2, 3, 4, 5, 6, 7],
      [8, 9, 10, 11, 12, 13, 14],
      [15, 16, 17, 18, 19, 20, 21],
      [22, 23, 24, 25, 26, 27, 28],
      [29, 30, 31, "", "", "…", ""],
      ["", "", "", "⋮", "", "", ""],
      ["", "…", "", 95, 96, 97, 98]
    ];
    let body = `<rect x="5" y="5" width="418" height="199" fill="none" stroke="#555" stroke-width="1.2" data-u6c-m3-frame=""/>`;
    rows.forEach((row, r) => row.forEach((value, c) => {
      if (value === "") return;
      body += svgText(x0 + dx * c, y0 + dy * r, value, 15, "middle", `data-u6c-m3-value="${r + 1},${c + 1}"`);
    }));
    // 원문 예시의 직사각형은 9,10,11 / 16,17,18의 6칸이며 점선 테두리다.
    body += `<rect x="${x0 + dx - 27}" y="${y0 + dy - 16}" width="${dx * 3}" height="${dy * 2}" fill="none" stroke="#777" stroke-width="1.2" stroke-dasharray="2.2 2.2" data-u6c-m3-example-box=""/>`;
    return figure("0 0 430 210", "1부터 100까지 7개씩 배열한 표. 1~28은 네 행으로 보이고, 다섯째 행은 29 30 31과 줄임표, 중간은 줄임표, 마지막 행은 줄임표와 95 96 97 98. 9 10 11과 16 17 18을 점선 직사각형으로 묶음", body, 430, "mission3-table");
  }

  function mission6Cross() {
    const cell = 26, x0 = 6, y0 = 6, crossX = 214, crossY = 188;
    let body = "";
    for (let col = 0; col < 12; col += 1) {
      const x = x0 + cell * col;
      const isTarget = col === 7;
      const isCross = col === 8;
      const attrs = `data-u6c-hcell="${col + 1}"${isCross ? ' data-u6c-vcell="8" data-u6c-cross=""' : ""}`;
      body += `<rect x="${x}" y="${crossY}" width="${cell}" height="${cell}" fill="${isTarget ? "#c8c8c8" : "#fff"}" stroke="#222" stroke-width="1.2" ${attrs}/>`;
      if (col === 0) body += svgText(x + cell / 2, crossY + cell / 2, "5", 15, "middle", `data-u6c-given="h1"`);
    }
    for (let row = 0; row < 12; row += 1) {
      if (row === 7) continue; // 가로 9번째 칸과 겹치는 한 칸은 이미 그렸다.
      const y = y0 + cell * row;
      body += `<rect x="${crossX}" y="${y}" width="${cell}" height="${cell}" fill="#fff" stroke="#222" stroke-width="1.2" data-u6c-vcell="${row + 1}"/>`;
      if (row === 0) body += svgText(crossX + cell / 2, y + cell / 2, "3", 15, "middle", `data-u6c-given="v1"`);
      if (row === 11) body += svgText(crossX + cell / 2, y + cell / 2, "8", 15, "middle", `data-u6c-given="v12"`);
    }
    return figure("0 0 324 324", "가로 12칸, 세로 12칸이 9번째 가로 칸과 8번째 세로 칸에서 겹친 십자. 가로 첫 칸 5, 세로 첫 칸 3, 세로 마지막 칸 8, 가로 8번째 칸은 회색으로 칠함", body, 364, "mission6-cross");
  }

  const out = {};
  const put = (suffix, item) => {
    item.prompt = `<div class="simhwa-u6c-original">${item.prompt}</div>`;
    out[`4-1-u6-${suffix}`] = item;
  };

  // 개념탐구 3: 원문의 제목 상자와 32번째까지의 등차수열 합.
  put("t3", {
    prompt: `<div style="max-width:780px;margin:4px auto;border:1px solid #555"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777"><b style="padding:4px 7px;background:#e6e6e6">개념탐구 3</b><b style="padding:4px 7px">배열된 수들의 합</b></div><div style="padding:8px 10px">${P("다음과 같이 규칙적으로 나열한 자연수가 있다. 처음 수부터 32번째 수까지 합을 구하여라.")}${center("8, 15, 22, 29, …")}</div></div>`,
    answer: "3728",
    solution: steps(
      "수는 7씩 커집니다.",
      "32번째 수는 8+7×31=225입니다.",
      "처음과 끝부터 짝지으면 한 쌍의 합은 8+225=233이고, 16쌍입니다.",
      "233×16=3728이므로 합은 3728입니다."
    )
  });

  // 예제 3-1: 처음부터 연속한 홀수의 합.
  put("t3-2", {
    prompt: P("1부터 시작하여 연속되는 홀수 1, 3, 5, 7, …이 있다. 이들의 합이 529일 때 가장 큰 홀수는 무엇인가?") ,
    answer: "45",
    solution: steps(
      "처음부터 홀수 n개를 더한 합은 n×n입니다.",
      "529=23×23이므로 23개의 홀수를 더했습니다.",
      "23번째 홀수는 2×23−1=45입니다."
    )
  });

  // 예제 3-2: 두 물음의 순서와 수열을 원문대로 둔다.
  put("t3-3", {
    prompt: P("일정한 규칙에 따라 다음과 같이 수를 나열하고 있다. 이때, 100번째 수는 무엇인가? 또, 486은 몇 번째 수인지 구하여라.") + center("3, 6, 11, 18, 27, 38, …"),
    answer: "(1) 10002, (2) 22번째",
    solution: steps(
      "이웃한 수의 차는 3, 5, 7, 9, 11, …처럼 홀수씩 커집니다.",
      "n번째 수는 n×n+2입니다.",
      "(1) 100번째 수는 100×100+2=10002입니다.",
      "(2) 486−2=484=22×22이므로 486은 22번째 수입니다."
    )
  });

  // 예제 3-3: 56을 두 개 이상 연속한 자연수의 합으로 나타낸다.
  put("t3-4", {
    prompt: P("56을 2개 이상의 연속된 자연수의 합으로 나타내는 방법은 모두 몇 가지인가?") ,
    answer: "1가지",
    solution: steps(
      "연속한 자연수 7개의 합은 5+6+7+8+9+10+11=56입니다.",
      "2개부터 10개까지를 확인하면 7개일 때만 첫 수가 자연수이고, 11개 이상은 1+2+…+11=66>56입니다.",
      "따라서 나타내는 방법은 1가지입니다."
    )
  });

  // 예제 3-4: 원문의 8열 배열표와 3×3 테두리.
  put("t3-5", {
    prompt: P("1부터 400까지 수를 오른쪽 그림과 같이 배열한 후 □ 안에 있는 9개의 수를 더했더니 171이 되었다. 같은 방법으로 9개의 수를 더했더니 합이 1782일 때 더한 9개의 수 중 가장 작은 수는 얼마인가?") + numberTable(),
    answer: "189",
    solution: steps(
      "처음 표의 3×3 칸은 10, 11, 12 / 18, 19, 20 / 26, 27, 28이고 합은 171입니다.",
      "각 3×3 칸의 합은 가운데 수의 9배이므로 1782÷9=198이 가운데 수입니다.",
      "가장 작은 수는 가운데 수보다 8만큼 위, 1만큼 왼쪽이므로 198−8−1=189입니다."
    )
  });

  // Mission 1: 23부터 153까지 5씩 커지는 수를 모두 더한다.
  put("t3-6", {
    prompt: mission(1, "다음과 같이 23부터 153까지 규칙적으로 나열한 수들이 있다. 이 수들을 모두 더하면 그 합은 얼마인가?") + center("23, 28, 33, …, 153"),
    answer: "2376",
    solution: steps(
      "23부터 153까지는 5씩 커지고 수는 (153−23)÷5+1=27개입니다.",
      "처음과 끝을 짝지으면 한 쌍의 합은 23+153=176입니다.",
      "176×27÷2=2376이므로 합은 2376입니다."
    )
  });

  // Mission 2: 108을 연속된 두 개 이상의 자연수의 합으로 나타낸다.
  put("t3-7", {
    prompt: mission(2, "108을 2개 이상의 연속된 자연수의 합으로 나타내는 방법은 모두 몇 가지인가?"),
    answer: "3가지",
    solution: steps(
      "연속한 자연수 3개: 35+36+37=108입니다.",
      "연속한 자연수 8개: 10+11+12+13+14+15+16+17=108입니다.",
      "연속한 자연수 9개: 8+9+10+11+12+13+14+15+16=108입니다.",
      "이 밖의 개수에서는 첫 수가 자연수가 되지 않으므로 모두 3가지입니다."
    )
  });

  // Mission 3: 일곱 열로 배열한 표의 2×3 직사각형.
  put("t3-8", {
    prompt: mission(3, "1부터 100까지 자연수를 다음 표와 같이 배열한 후 그림과 같이 직사각형 모양 안에 들어있는 6개의 수를 더하면 그 합은 81이다. 이와 같은 방법으로 또 다른 직사각형 모양 안에 들어있는 6개의 수를 더했을 때 그 합이 429라면 6개의 수 중에서 가장 큰 수는 무엇인가?") + mission3Table(),
    answer: "76",
    solution: steps(
      "한 행 아래의 수는 7만큼 크므로 직사각형의 여섯 수는 □, □+1, □+2, □+7, □+8, □+9입니다.",
      "여섯 수의 합은 6×□+27입니다.",
      "6×□+27=429에서 □=67입니다.",
      "가장 큰 수는 67+9=76입니다."
    )
  });

  // Mission 4: 주간 날짜의 합으로 월요일부터 3주 후 날짜를 구한다.
  put("t3-9", {
    prompt: mission(4, "달력에서 어떤 주의 화요일부터 토요일까지 5일 동안의 날짜의 합이 45였다. 이 주의 월요일부터 3주 후의 날짜는 며칠인가?"),
    answer: "27일",
    solution: steps(
      "화요일 날짜를 □라 하면 화요일부터 토요일까지의 합은 □+(□+1)+(□+2)+(□+3)+(□+4)=45입니다.",
      "5×□+10=45이므로 화요일은 7일입니다.",
      "같은 주의 월요일은 화요일 바로 전날이므로 6일이고, 3주 뒤는 21일 뒤입니다.",
      "6+21=27이므로 27일입니다."
    )
  });

  // Mission 5: 홀수를 묶어 나열한 열째 묶음.
  put("t3-10", {
    prompt: mission(5, "홀수를 다음과 같이 묶어 나열하였다. 10번째 묶음 속에 들어있는 수를 모두 더하면 그 합은 얼마인가?") + center("(1), (3, 5), (7, 9, 11), (13, 15, 17, 19), …"),
    answer: "1000",
    solution: steps(
      "첫째부터 아홉째 묶음까지는 1+2+…+9=45개의 홀수가 있습니다.",
      "열째 묶음은 46번째부터 55번째 홀수인 91, 93, 95, 97, 99, 101, 103, 105, 107, 109입니다.",
      "처음과 끝을 짝지으면 한 쌍의 합은 91+109=200이고 5쌍입니다.",
      "200×5=1000이므로 합은 1000입니다."
    )
  });

  // Mission 6: 서로 이웃한 세 칸의 합이 일정한 십자 배열.
  put("t3-11", {
    prompt: mission(6, "다음 그림과 같이 가로, 세로 각각 12개의 네모 칸이 있고, 매 칸마다 모두 숫자가 하나씩 들어 있다. 가로선 상에서 서로 인접한 임의의 세 수의 합이 20이고, 세로선 상에서 서로 인접한 세 수의 합은 21이다. 이때, 색칠된 칸에 들어갈 수를 구하여라.") + mission6Cross(),
    answer: "5",
    solution: steps(
      "이웃한 세 수의 합이 계속 같으면 첫째 수와 넷째 수가 같아 세 칸마다 같은 수가 되풀이됩니다.",
      "세로는 3, □, 8이 되풀이되고 합이 21이므로 가운데 수는 21−3−8=10입니다.",
      "교차하는 세로 8번째 칸은 10이므로 가로 9번째 칸도 10입니다.",
      "가로는 5, □, 10이 되풀이되고 합이 20이므로 □=20−5−10=5입니다."
    )
  });

  const target = root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {};
  for (const [key, value] of Object.entries(out)) {
    Object.defineProperty(target, key, {
      configurable: true,
      enumerable: true,
      value
    });
  }
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 6단원 네 번째 배치(인쇄 68~69쪽, PDF 72~73쪽) 원문.
// 문제의 숫자·기호·그림은 300dpi 원본과 대조했다. 동일 문항은 실력 원문 데이터를 재사용한다.
(function (root) {
  "use strict";

  const P = text => `<p style="margin:0 0 8px;line-height:1.65;word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const figure = (viewBox, aria, body, maxWidth, kind) => `<svg class="u6d-figure" viewBox="${viewBox}" style="display:block;width:100%;max-width:${maxWidth}px;height:auto;margin:8px auto;overflow:visible" role="img" aria-label="${aria}" data-board-target="" data-u6d-kind="${kind}">${body}</svg>`;
  const text = (x, y, value, size = 15, anchor = "middle", attrs = "") => `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" style="font-size:${size}px;font-family:inherit;fill:#222" ${attrs}>${value}</text>`;
  const mission = (number, copy) => P(`<span data-u6d-mission="${number}" aria-label="Mission ${number}" style="display:inline-flex;width:1.25em;height:1.25em;align-items:center;justify-content:center;margin-right:.35em;border-radius:50%;background:#555;color:#fff;font-size:.9em;font-weight:700;line-height:1;vertical-align:-.12em">${number}</span>${copy}`);
  const frame = (copy, className = "") => `<div class="u6d-frame ${className}">${copy}</div>`;

  function operationLShapes() {
    const cell = 28;
    const shapes = [
      { x: 18, top: "6", left: "9", right: "2" },
      { x: 122, top: "24", left: "8", right: "9" },
      { x: 226, top: "15", left: "5", right: "9" },
      { x: 390, top: "", left: "30", right: "10", target: true }
    ];
    let body = text(178, 10, "보기", 12, "middle", 'data-u6d-view-label=""');
    for (const shape of shapes) {
      const y = shape.target ? 26 : 28;
      body += `<rect x="${shape.x}" y="${y}" width="${cell}" height="${cell}" fill="#fff" stroke="#666" stroke-width=".8" data-u6d-cell="${shape.target ? "target-top" : `top-${shape.top}`}"/>`;
      body += `<rect x="${shape.x}" y="${y + cell}" width="${cell}" height="${cell}" fill="#fff" stroke="#666" stroke-width=".8" data-u6d-cell="${shape.target ? "target-left" : `left-${shape.left}`}"/>`;
      body += `<rect x="${shape.x + cell}" y="${y + cell}" width="${cell}" height="${cell}" fill="#fff" stroke="#666" stroke-width=".8" data-u6d-cell="${shape.target ? "target-right" : `right-${shape.right}`}"/>`;
      if (shape.top) body += text(shape.x + cell / 2, y + cell / 2, shape.top, 14);
      body += text(shape.x + cell / 2, y + cell + cell / 2, shape.left, 14);
      body += text(shape.x + cell + cell / 2, y + cell + cell / 2, shape.right, 14);
    }
    return figure("0 0 446 90", "보기의 ㄴ자 배열 세 개: 위 6, 24, 15; 아래 왼쪽 9, 8, 5; 아래 오른쪽 2, 9, 9. 오른쪽 목표 ㄴ자는 아래 왼쪽 30, 아래 오른쪽 10이고 위 칸은 비어 있음", body, 520, "concept-l-shapes");
  }

  function cornerBoards() {
    const sets = [
      { x: 52, values: ["1", "2", "3", "4"], center: "21", key: "first" },
      { x: 218, values: ["5", "6", "7", "8"], center: "165", key: "second" },
      { x: 384, values: ["9", "10", "11", "12"], center: "(가)", key: "target" }
    ];
    let body = "";
    for (const set of sets) {
      const cx = set.x + 29, cy = 50, r = 15, half = 25;
      const sx = cx - 17, sy = cy - 17, sw = 34;
      body += `<line x1="${cx - r * .72}" y1="${cy - r * .72}" x2="${sx}" y2="${sy}" stroke="#444" stroke-width="1"/>`;
      body += `<line x1="${cx + r * .72}" y1="${cy - r * .72}" x2="${sx + sw}" y2="${sy}" stroke="#444" stroke-width="1"/>`;
      body += `<line x1="${cx - r * .72}" y1="${cy + r * .72}" x2="${sx}" y2="${sy + sw}" stroke="#444" stroke-width="1"/>`;
      body += `<line x1="${cx + r * .72}" y1="${cy + r * .72}" x2="${sx + sw}" y2="${sy + sw}" stroke="#444" stroke-width="1"/>`;
      body += `<rect x="${sx}" y="${sy}" width="${sw}" height="${sw}" fill="#fff" stroke="#555" stroke-width="1" data-u6d-center="${set.key}"/>`;
      const nodes = [
        [cx - half, cy - half, set.values[0], "tl"],
        [cx + half, cy - half, set.values[1], "tr"],
        [cx - half, cy + half, set.values[2], "bl"],
        [cx + half, cy + half, set.values[3], "br"]
      ];
      for (const [x, y, value, corner] of nodes) {
        body += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#555" stroke-width="1" data-u6d-corner="${set.key}-${corner}"/>`;
        body += text(x, y, value, 13);
      }
      body += text(cx, cy, set.center, set.target ? 12 : 13, "middle", `data-u6d-center-value="${set.key}"`);
    }
    return figure("0 0 470 100", "네 원을 네모 주위에 놓은 그림 세 개. 첫째 꼭짓점 1,2,3,4 가운데 21. 둘째 5,6,7,8 가운데 165. 셋째 9,10,11,12 가운데 (가)", body, 520, "example-corner-boards");
  }

  function digitSumTree() {
    const nodes = [
      [66, 16, "17", "top-left"], [274, 16, "23", "top-right"], [170, 56, "13", "middle-top"],
      [18, 91, "47", "middle-left"], [322, 91, "69", "middle-right"],
      [92, 137, "15", "lower-left"], [248, 137, "19", "lower-right"]
    ];
    const lines = [
      [66, 24, 164, 51], [274, 24, 176, 51],
      [18, 99, 87, 132], [170, 64, 99, 132],
      [170, 64, 241, 132], [322, 99, 253, 132],
      [98, 143, 163, 181], [242, 143, 177, 181]
    ];
    let body = lines.map(([x1, y1, x2, y2], index) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#aaa" stroke-width="1" data-u6d-branch="${index + 1}"/>`).join("");
    for (const [x, y, value, key] of nodes) body += text(x, y, value, 13, "middle", `data-u6d-node="${key}"`);
    body += `<rect x="158" y="174" width="24" height="24" fill="#fff" stroke="#555" stroke-width="1" data-u6d-node="answer-box"/>`;
    body += text(170, 186, "?", 13, "middle", 'data-u6d-node="question-mark"');
    return figure("0 0 340 205", "17과 23이 13으로 이어지고, 47과 13이 15로, 13과 69가 19로 이어진다. 15와 19는 맨 아래 물음표 네모로 이어진다", body, 380, "digit-sum-tree");
  }

  function shape(kind, cx, cy, value, key) {
    let outline;
    if (kind === "circle") outline = `<circle cx="${cx}" cy="${cy}" r="19" fill="#d8d8d8" stroke="#555" stroke-width="1" data-u6d-shape="${key}"/>`;
    else if (kind === "square") outline = `<rect x="${cx - 18}" y="${cy - 18}" width="36" height="36" fill="#d8d8d8" stroke="#555" stroke-width="1" data-u6d-shape="${key}"/>`;
    else outline = `<path d="M${cx} ${cy - 21}L${cx - 22} ${cy + 18}H${cx + 22}Z" fill="#d8d8d8" stroke="#555" stroke-width="1" data-u6d-shape="${key}"/>`;
    return outline + (value === "" ? "" : text(cx, cy, value, 13, "middle", `data-u6d-shape-value="${key}"`));
  }

  function shapeFlow() {
    const values = [1, 2, 5, 7, 8, 11];
    const results = [3, 7, 19, 27, 31, ""];
    const kinds = ["circle", "square", "triangle", "circle", "square", "triangle"];
    const xs = [38, 116, 194, 272, 350, 428];
    let body = "";
    for (let i = 0; i < xs.length; i += 1) {
      const x = xs[i];
      body += shape(kinds[i], x, 26, String(values[i]), `top-${i + 1}`);
      body += `<line x1="${x}" y1="47" x2="${x}" y2="82" stroke="#333" stroke-width="1" data-u6d-arrow-line="${i + 1}"/>`;
      body += `<path d="M${x - 4} 77L${x + 4} 77L${x} 84Z" fill="#333" stroke="#333" stroke-width=".7" data-u6d-arrow-head="${i + 1}"/>`;
      body += shape(kinds[i], x, 108, String(results[i]), `bottom-${i + 1}`);
    }
    return figure("0 0 466 136", "같은 모양끼리 아래쪽으로 화살표가 이어진 여섯 쌍: 원 1에서 3, 네모 2에서 7, 세모 5에서 19, 원 7에서 27, 네모 8에서 31, 세모 11에서 빈칸", body, 520, "mission4-shape-flow");
  }

  function triangleRules() {
    const groups = [
      { x: 86, top: "2", left: "3", right: "4", center: "18", key: "first" },
      { x: 252, top: "3", left: "4", right: "6", center: "36", key: "second" },
      { x: 418, top: "2", left: "6", right: "10", center: "(가)", key: "target" }
    ];
    let body = "";
    for (const group of groups) {
      const topY = 24, bottomY = 106, dx = 43, r = 17;
      body += `<line x1="${group.x}" y1="${topY + r}" x2="${group.x - dx}" y2="${bottomY - r * .4}" stroke="#555" stroke-width="1" data-u6d-triangle-line="${group.key}-left"/>`;
      body += `<line x1="${group.x}" y1="${topY + r}" x2="${group.x + dx}" y2="${bottomY - r * .4}" stroke="#555" stroke-width="1" data-u6d-triangle-line="${group.key}-right"/>`;
      body += `<line x1="${group.x - dx + r * .3}" y1="${bottomY}" x2="${group.x + dx - r * .3}" y2="${bottomY}" stroke="#555" stroke-width="1" data-u6d-triangle-line="${group.key}-base"/>`;
      for (const [x, y, value, corner] of [[group.x, topY, group.top, "top"], [group.x - dx, bottomY, group.left, "left"], [group.x + dx, bottomY, group.right, "right"]]) {
        body += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#555" stroke-width="1" data-u6d-triangle-node="${group.key}-${corner}"/>`;
        body += text(x, y, value, 13);
      }
      body += text(group.x, 72, group.center, group.key === "target" ? 12 : 13, "middle", `data-u6d-triangle-center="${group.key}"`);
    }
    return figure("0 0 504 132", "세 꼭짓점에 수를 둔 삼각형 세 개. 첫째 위 2, 왼쪽 아래 3, 오른쪽 아래 4, 안 18. 둘째 위 3, 왼쪽 아래 4, 오른쪽 아래 6, 안 36. 셋째 위 2, 왼쪽 아래 6, 오른쪽 아래 10, 안 (가)", body, 520, "mission6-triangles");
  }

  const borrowed = sourceId => {
    const item = root.HSE_TEXTBOOK_ORIGINALS?.[sourceId];
    if (!item || typeof item.prompt !== "string" || !item.answer || !item.solution) {
      throw new Error(`동일 문항 원문 데이터 누락: ${sourceId}`);
    }
    return { prompt: item.prompt, answer: item.answer, solution: item.solution };
  };
  const out = {};
  // 어드바이저는 문제은행 CSS 파일을 읽지 않으므로 화면 배치 규칙을 문항 안에 함께 둔다.
  const LAYOUT_CSS = `.simhwa-u6d-original { color: #222; font-family: inherit; } .simhwa-u6d-original p { margin: 0 0 8px; line-height: 1.65; } .simhwa-u6d-original .u6d-concept-box { max-width: 780px; margin: 4px auto; border: 1px solid #555; } .simhwa-u6d-original .u6d-concept-head { display: grid; grid-template-columns: 130px minmax(0, 1fr); border-bottom: 1px solid #777; } .simhwa-u6d-original .u6d-concept-head > b { padding: 4px 7px; font-weight: 600; } .simhwa-u6d-original .u6d-concept-head > b:first-child { background: #e6e6e6; } .simhwa-u6d-original .u6d-concept-body { padding: 8px 10px; } .simhwa-u6d-original .u6d-figure { max-width: 100%; overflow: visible; } .simhwa-u6d-original svg text { font-family: inherit; } .simhwa-u6d-original .u6d-frame { width: max-content; max-width: 100%; box-sizing: border-box; margin: 8px auto; padding: 8px 12px; border: 1px solid #777; } .simhwa-u6d-original .u6d-example42-table { border-radius: 8px; padding: 8px 18px; } .simhwa-u6d-original .u6d-op-grid { display: grid; grid-template-columns: repeat(2, minmax(100px, 1fr)); gap: 3px 22px; text-align: center; white-space: nowrap; line-height: 1.7; } .simhwa-u6d-original .u6d-example42-list { display: grid; gap: 3px; justify-content: center; text-align: left; white-space: nowrap; line-height: 1.55; } .simhwa-u6d-original .u6d-mission1-grid { display: grid; grid-template-columns: repeat(4, max-content); justify-content: space-between; gap: 5px 14px; max-width: 700px; margin: 16px auto 0; text-align: center; white-space: nowrap; line-height: 1.6; } @media (max-width: 560px) { .simhwa-u6d-original .u6d-mission1-grid { grid-template-columns: repeat(2, max-content); justify-content: space-around; } }`;
  const put = (suffix, item) => {
    item.prompt = `<div class="simhwa-u6d-original"><style>${LAYOUT_CSS}</style>${item.prompt}</div>`;
    out[`4-1-u6-${suffix}`] = item;
  };

  // 개념탐구 4: 원문의 네 ㄴ자 배열과 보기 레이블만 그린다.
  put("t4", {
    prompt: `<div class="u6d-concept-box"><div class="u6d-concept-head"><b>개념탐구 4</b><b>연산의 규칙</b></div><div class="u6d-concept-body">${P("다음 보기를 보고 규칙을 찾아, 빈칸에 알맞은 수를 구하여라.")}${operationLShapes()}</div></div>`,
    answer: "100",
    solution: steps(
      "보기에서 위의 수는 아래 두 수의 곱을 3으로 나눈 수입니다.",
      "6=9×2÷3, 24=8×9÷3, 15=5×9÷3입니다.",
      "같은 규칙을 쓰면 30×10÷3=100입니다."
    )
  });

  // 예제 4-1: 원문 문장만 심화 교재대로 두고, 동일 실력 문항의 표·답·풀이를 재사용한다.
  const borrowedEx41 = borrowed("4-1s-u6-e4-mission-5");
  const ex41Intro = '<p style="margin:0 0 8px">오른쪽은 두 기호 ◎, ◇의 규칙을 사용하여 계산한 것이다. 각 기호가 나타내는 규칙을 찾아 다음을 계산하여라.</p>';
  const ex41Pattern = /<p style="margin:0 0 8px">다음은 두 기호 ◎, ◇의 규칙을 사용하여 계산한 것이다\. 각 기호가 나타내는 규칙을 찾아 다음 식을 계산하여라\.<\/p>/u;
  if (!ex41Pattern.test(borrowedEx41.prompt)) throw new Error("예제 4-1 동일 문항의 원문 문장 대조가 실패했습니다.");
  put("t4-2", { ...borrowedEx41, prompt: borrowedEx41.prompt.replace(ex41Pattern, ex41Intro) });

  // 예제 4-2: 두 연산 기호와 표의 식은 원문 순서를 유지한다.
  put("t4-3", {
    prompt: P("새로운 연산 규칙 ▣, ◎에 따라 계산하였더니 오른쪽과 같았다. 이때, (3◎3)▣(8◎4)의 값을 구하여라.") +
      frame(`<div class="u6d-op-grid" role="img" aria-label="3▣4=20, 2▣7=24, 5▣5=36, 6▣2=21; 3◎4=6, 2◎7=6, 5◎5=16, 6◎2=5">${[
        "3▣4=20", "3◎4=6", "2▣7=24", "2◎7=6", "5▣5=36", "5◎5=16", "6▣2=21", "6◎2=5"
      ].map(value => `<span>${value}</span>`).join("")}</div>`, "u6d-example42-table"),
    answer: "110",
    solution: steps(
      "▣는 두 수에 각각 1을 더해 곱하고, ◎는 각각 1을 빼어 곱하는 규칙입니다.",
      "3◎3=(3−1)×(3−1)=4입니다.",
      "8◎4=(8−1)×(4−1)=21입니다.",
      "4▣21=(4+1)×(21+1)=110입니다."
    )
  });

  // 예제 4-3: 네 원과 가운데 네모의 배치·수를 원문대로 그린다.
  put("t4-4", {
    prompt: P("다음 그림에서 수 사이의 규칙을 찾아 (가)에 알맞은 수를 구하여라.") + cornerBoards(),
    answer: "437",
    solution: steps(
      "가운데 수는 위쪽 두 수의 합과 아래쪽 두 수의 합을 곱한 수입니다.",
      "첫째 그림은 (1+2)×(3+4)=21, 둘째 그림은 (5+6)×(7+8)=165입니다.",
      "셋째 그림은 (9+10)×(11+12)=19×23=437이므로 (가)=437입니다."
    )
  });

  // 예제 4-4: 갈래 선의 연결 순서와 인쇄된 수를 그대로 둔다.
  put("t4-5", {
    prompt: P("다음 □ 안에 물음표 대신 들어갈 알맞은 수를 구하여라.") + digitSumTree(),
    answer: "16",
    solution: steps(
      "이어진 두 수의 각 자리 숫자를 모두 더해 다음 수를 만들어요.",
      "17과 23에서 1+7+2+3=13입니다.",
      "47과 13에서는 4+7+1+3=15, 13과 69에서는 1+3+6+9=19입니다.",
      "마지막은 15와 19이므로 1+5+1+9=16입니다."
    )
  });

  // Mission 1: 두 기호의 예시를 원문의 2행·4열 차례로 둔다.
  put("t4-6", {
    prompt: mission(1, "다음에서 ◆과 ◇의 약속을 찾아 (6◆3)◇6의 값을 구하여라.") +
      `<div class="u6d-mission1-grid" aria-label="기호 계산 보기">${[
        "2◆2=0", "3◆2=1", "5◆4=1", "4◆4=0",
        "1◇1=3", "3◇2=7", "4◇2=8", "3◇5=13"
      ].map(value => `<span>${value}</span>`).join("")}</div>`,
    answer: "12",
    solution: steps(
      "◆는 앞 수를 뒤 수로 나눈 나머지이고, ◇는 앞 수에 뒤 수의 2배를 더합니다.",
      "6◆3=0입니다.",
      "0◇6=0+2×6=12입니다."
    )
  });

  // Mission 2: 원문의 별 기호 ☆와 여섯 예시를 보존한다.
  put("t4-7", {
    prompt: mission(2, "기호 ☆은 어떤 규칙을 가지고 있다. (□☆2)☆2=731에서 □ 안에 알맞은 수를 구하여라.") +
      frame(`<div class="u6d-example42-list" role="img" aria-label="별 기호의 보기 계산 여섯 개">${[
        "2☆1=3", "2☆3=11", "4☆3=67", "7☆2=51", "12☆1=13", "20☆4=160004"
      ].map(value => `<span>${value}</span>`).join("")}</div>`, "u6d-mission2-table"),
    answer: "5",
    solution: steps(
      "보기에서 앞 수를 뒤 수만큼 곱한 뒤 뒤 수를 더합니다. 즉, a☆b=aᵇ+b입니다.",
      "□☆2를 먼저 계산하면 (□☆2)☆2=(□²+2)²+2=731입니다.",
      "□²+2=27이고 □²=25이므로 □=5입니다."
    )
  });

  // Mission 3: 동일 실력 원문의 예시표·식·답·풀이를 재사용한다.
  put("t4-8", borrowed("4-1s-u6-e4-mission-4"));

  // Mission 4: 원의 1, 사각형의 2, 삼각형의 5가 같은 모양 아래로 이어진다.
  put("t4-9", {
    prompt: mission(4, "두 수를 보고 규칙을 찾아, 빈 곳에 알맞은 수를 써넣어라.") + shapeFlow(),
    answer: "43",
    solution: steps(
      "위의 수에 4를 곱한 뒤 1을 빼면 아래의 수가 됩니다.",
      "1×4−1=3, 2×4−1=7, 5×4−1=19입니다.",
      "11×4−1=43이므로 빈 삼각형에는 43이 들어갑니다."
    )
  });

  // Mission 5: 원문의 이름과 입력·출력 수를 그대로 두며 계산 그림을 보태지 않는다.
  put("t4-10", {
    prompt: mission(5, "소연이와 준호가 규칙 알아맞히기 놀이를 하고 있다. 소연이가 12라고 하면 준호가 10이라고 답하고, 소연이가 34이라고 하면 준호는 22라고 답한다. 또 소연이가 58이라고 하면 준호가 18이라고 답한다. 소연이가 77이라고 하면 준호가 얼마를 답하겠는가?"),
    answer: "28",
    solution: steps(
      "준호가 말한 수는 소연이가 말한 수에서 두 자리 숫자의 곱을 뺀 수입니다.",
      "12−1×2=10, 34−3×4=22, 58−5×8=18입니다.",
      "77−7×7=28이므로 28이라고 답합니다."
    )
  });

  // Mission 6: 가운데 수는 왼쪽 아래 수와 위·오른쪽 아래 수의 합을 곱한 값이다.
  put("t4-11", {
    prompt: mission(6, "다음 그림에서 수 사이의 규칙을 찾아 (가)에 알맞은 수를 구하여라.") + triangleRules(),
    answer: "72",
    solution: steps(
      "가운데 수는 왼쪽 아래 수에 위쪽 수와 오른쪽 아래 수의 합을 곱한 수입니다.",
      "3×(2+4)=18, 4×(3+6)=36으로 보기의 규칙을 확인합니다.",
      "6×(2+10)=72이므로 (가)=72입니다."
    )
  });

  const target = root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {};
  for (const [key, value] of Object.entries(out)) {
    Object.defineProperty(target, key, {
      configurable: true,
      enumerable: true,
      get: () => value,
      set: () => {}
    });
  }
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 6단원 다섯 번째 배치(인쇄 70~71쪽, PDF 74~75쪽) 원문.
// 원문 문장·수·기호와 그림을 300dpi로 대조했다. 답안 PDF는 학생 풀이 스캔으로만 확인했다.
(function (root) {
  "use strict";

  const P = text => `<p class="u6e-p">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const LAYOUT_CSS = `.simhwa-u6e-original{color:#222;font-family:inherit}.simhwa-u6e-original .u6e-p{margin:0 0 8px;line-height:1.65;word-break:keep-all}.simhwa-u6e-original .u6e-figure{display:block;width:100%;max-width:100%;height:auto;margin:8px auto;overflow:visible}.simhwa-u6e-original .u6e-concept-box{max-width:780px;margin:4px auto;border:1px solid #555}.simhwa-u6e-original .u6e-concept-head{display:grid;grid-template-columns:130px minmax(0,1fr);border-bottom:1px solid #777}.simhwa-u6e-original .u6e-concept-head>b{padding:4px 7px;font-weight:600}.simhwa-u6e-original .u6e-concept-head>b:first-child{background:#e6e6e6}.simhwa-u6e-original .u6e-concept-body{padding:8px 10px}.simhwa-u6e-original svg text{font-family:inherit}.simhwa-u6e-original .u6e-stage-label{font-size:12px;fill:#222}.simhwa-u6e-original .u6e-fraction{display:inline-grid;grid-template-rows:auto auto;vertical-align:middle;text-align:center;line-height:1.15;margin:0 .12em}.simhwa-u6e-original .u6e-fraction>span:first-child{border-bottom:1px solid currentColor;padding:0 .12em}.simhwa-u6e-original .u6e-dot-black{fill:#555;stroke:#333;stroke-width:.7}.simhwa-u6e-original .u6e-dot-open{fill:#fff;stroke:#444;stroke-width:1.25}.simhwa-u6e-original .u6e-grid-cell{stroke:#555;stroke-width:.8}.simhwa-u6e-original .u6e-wire{fill:none;stroke:#444;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}`;
  const text = (x, y, value, size = 12, anchor = "middle", extra = "") => `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" fill="#222" style="font-size:${size}px;font-family:inherit" ${extra}>${value}</text>`;
  const line = (x1, y1, x2, y2, width = 1, extra = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#444" stroke-width="${width}" stroke-linecap="round" ${extra}/>`;
  const rect = (x, y, w, h, fill = "none", width = 1, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#555" stroke-width="${width}" ${extra}/>`;
  const circle = (x, y, r, kind = "black", extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" class="u6e-dot-${kind}" ${extra}/>`;
  const figure = (kind, viewBox, aria, body, maxWidth) => `<svg class="u6e-figure" viewBox="${viewBox}" role="img" aria-label="${aria}" data-u6e-kind="${kind}" style="max-width:${maxWidth}px">${body}</svg>`;
  const mission = (number, copy) => P(`<span data-u6e-mission="${number}" aria-label="Mission ${number}" style="display:inline-flex;width:1.25em;height:1.25em;align-items:center;justify-content:center;margin-right:.35em;border-radius:50%;background:#555;color:#fff;font-size:.9em;font-weight:700;line-height:1;vertical-align:-.12em">${number}</span>${copy}`);

  const project = (x, y, z, origin, vectors) => [origin[0] + x * vectors[0][0] + y * vectors[1][0] + z * vectors[2][0], origin[1] + x * vectors[0][1] + y * vectors[1][1] + z * vectors[2][1]];
  function wireframe(cells, kind, aria, origin, vectors, viewBox, maxWidth, labels = [], extra = "") {
    const edges = new Map();
    const add = (axis, a, b) => {
      const key = `${axis}:${a.join(",")}`;
      if (!edges.has(key)) edges.set(key, { axis, a, b });
    };
    for (const [x, y, z] of cells) {
      for (const dy of [0, 1]) for (const dz of [0, 1]) add("x", [x, y + dy, z + dz], [x + 1, y + dy, z + dz]);
      for (const dx of [0, 1]) for (const dz of [0, 1]) add("y", [x + dx, y, z + dz], [x + dx, y + 1, z + dz]);
      for (const dx of [0, 1]) for (const dy of [0, 1]) add("z", [x + dx, y + dy, z], [x + dx, y + dy, z + 1]);
    }
    let body = "";
    for (const edge of edges.values()) {
      const a = project(...edge.a, origin, vectors), b = project(...edge.b, origin, vectors);
      body += line(a[0], a[1], b[0], b[1], 1.15, `data-u6e-edge="${edge.axis}"`);
    }
    for (const label of labels) {
      body += line(label.x, label.y - 7, label.toX, label.toY, .65, 'data-u6e-leader=""');
      body += text(label.x, label.y + 5, label.value, 11, "middle", `data-u6e-label="${label.value}"`);
    }
    body += extra;
    return figure(kind, viewBox, aria, body, maxWidth);
  }

  // 교재 인쇄면에서 오려 낸 원본 그림. 판서가 세는 선분(49개)·열 이름 표지는 보이지 않게 두고, 답 글자는 오른쪽 빈자리에 쓴다.
  // 성냥개비 상자: 상자를 속이 찬 정육면체로 보고, 보는 방향에 가려지는 부분은 점선, 보이는 부분은 실선으로 그린다.
  function stickBoxes(cells, origin, axes, view) {
    const names = ["x", "y", "z"], seen = new Map();
    for (const cell of cells) {
      for (let axis = 0; axis < 3; axis += 1) {
        const [p, q] = [0, 1, 2].filter(k => k !== axis);
        for (const i of [0, 1]) for (const j of [0, 1]) {
          const from = cell.slice(); from[p] += i; from[q] += j;
          const key = `${axis}:${from.join(",")}`;
          if (!seen.has(key)) seen.set(key, { axis, from });
        }
      }
    }
    const covered = point => cells.some(cell => {
      let near = 1e-4, far = 100;
      for (let k = 0; k < 3; k += 1) {
        const a = (cell[k] + 1e-4 - point[k]) / view[k], b = (cell[k] + 1 - 1e-4 - point[k]) / view[k];
        near = Math.max(near, Math.min(a, b)); far = Math.min(far, Math.max(a, b));
      }
      return near < far;
    });
    const screen = point => [0, 1].map(k => Math.round((origin[k] + point[0] * axes[0][k] + point[1] * axes[1][k] + point[2] * axes[2][k]) * 10) / 10);
    let back = "", front = "";
    for (const { axis, from } of seen.values()) {
      const at = t => from.map((v, k) => (k === axis ? v + t : v)), steps = 100, runs = [];
      for (let i = 0; i < steps; i += 1) {
        const hidden = covered(at((i + .5) / steps)), last = runs[runs.length - 1];
        if (last && last.hidden === hidden) last.end = (i + 1) / steps; else runs.push({ hidden, start: i / steps, end: (i + 1) / steps });
      }
      runs.forEach((run, index) => {
        const a = screen(at(run.start)), b = screen(at(run.end));
        const mark = index === 0 ? ` data-u6e-edge="${names[axis]}"` : "";
        const style = run.hidden ? 'stroke="#555" stroke-width="1.7" stroke-dasharray="7 5"' : 'stroke="#222" stroke-width="2.4" stroke-linecap="round"';
        const markup = `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" ${style}${mark}/>`;
        if (run.hidden) back += markup; else front += markup;
      });
    }
    return back + front;
  }
  const stickText = (x, y, value, extra = "") => `<text x="${x}" y="${y}" font-size="30" text-anchor="middle" fill="#222" ${extra}>${value}</text>`;

  function conceptBoxes() {
    const cells = [];
    for (let row = 0; row < 3; row += 1) for (let col = row; col < 3; col += 1) cells.push([col, row, 0]);
    const labels = [[107, 178, 88, 385], [228, 248, 218, 385], [349, 318, 358, 385]].map(([x1, y1, x2, y2], i) =>
      `<line x1="${x1}" y1="${y1 + 8}" x2="${x2}" y2="${y2}" stroke="#555" stroke-width="1.2"/>` + stickText(x2, y2 + 38, `${i + 1}열`, `data-u6e-label="${i + 1}열"`)).join("");
    const body = stickBoxes(cells, [30, 106], [[87, 0], [34, 70], [0, -84]], [-34 / 87, 1, 70 / 84]);
    return figure("concept-box-array", "0 0 700 460", "교재 그림: 성냥개비로 만든 상자 모양이 1열, 2열, 3열로 계단처럼 늘어나는 그림", body + labels + stickText(470, 175, "…", 'data-u6e-ellipsis=""'), 520);
  }

  function mission3Boxes() {
    const cells = [];
    for (let step = 0; step < 3; step += 1) for (let level = 0; level <= step; level += 1) cells.push([0, step, level]);
    const body = stickBoxes(cells, [45, 420], [[90, 3], [85, -38], [0, -98]], [85 / 90, -1, (38 + 3 * 85 / 90) / 98]);
    const dots = [0, 1, 2].map(i => `<circle cx="265" cy="${455 + i * 42}" r="6" fill="#444" data-u6e-ellipsis="vertical"/>`).join("");
    return figure("mission3-box-stairs", "0 0 700 570", "교재 그림: 성냥개비 상자가 아래 3개, 가운데 2개, 위 1개로 쌓인 계단 모양과 아래쪽 줄임표", body + dots, 340);
  }

  function arrow(x1, y, x2) {
    return line(x1, y, x2 - 6, y, 1.6, 'data-u6e-arrow-line=""') + `<path d="M${x2 - 11} ${y - 5}L${x2} ${y}L${x2 - 11} ${y + 5}Z" fill="#444" data-u6e-arrow-head=""/>`;
  }

  function fibSquares() {
    const u = 15, gap = 22;
    const tiles = [
      { squares: [[0, 0, 1]] },
      { squares: [[0, 0, 1], [0, 1, 1]] },
      { squares: [[0, 0, 1], [0, 1, 1], [1, 0, 2]] },
      { squares: [[0, 0, 1], [0, 1, 1], [1, 0, 2], [0, 2, 3]] },
      { squares: [[0, 0, 1], [0, 1, 1], [1, 0, 2], [0, 2, 3], [3, 0, 5]] }
    ];
    const widths = [1, 1, 3, 3, 8], heights = [1, 2, 2, 5, 5];
    let x = 4, body = "", positions = [];
    for (let stage = 0; stage < tiles.length; stage += 1) {
      const top = 42 + (5 - heights[stage]) * u / 2;
      const start = x;
      for (let k = 0; k < tiles[stage].squares.length; k += 1) {
        const [sx, sy, size] = tiles[stage].squares[k];
        body += rect(start + sx * u, top + sy * u, size * u, size * u, "#fff", .85, `data-u6e-square="${k + 1}" data-u6e-stage="${stage + 1}"`);
      }
      body += rect(start, top, widths[stage] * u, heights[stage] * u, "none", 1.1, `data-u6e-outline="${stage + 1}"`);
      positions.push({ x: start, y: top, w: widths[stage] * u, h: heights[stage] * u });
      x += widths[stage] * u + gap;
      if (stage < tiles.length - 1) body += arrow(x - gap + 3, 80, x - 4);
    }
    body += text(x + 4, 80, "…", 15, "start", 'data-u6e-ellipsis=""');
    const width = x + 32;
    return figure("example51-fibonacci-squares", `0 0 ${width} 124`, "한 변이 1인 정사각형부터 1, 2, 3, 5의 크기로 이어 붙인 다섯 그림과 오른쪽 줄임표", body, 560);
  }

  function pentagonVertices(cx, cy, r) {
    return Array.from({ length: 5 }, (_, i) => {
      const a = (-90 + i * 72) * Math.PI / 180;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    });
  }
  function pentagonLayer(anchorX, anchorY, r, count, key, skipAnchor, chords) {
    const cx = anchorX + r * .9510565163, cy = anchorY + r * .3090169944;
    const v = pentagonVertices(cx, cy, r), extras = count - 5;
    const onSide = Array.from({ length: 5 }, (_, i) => Math.floor(extras / 5) + (i < extras % 5 ? 1 : 0));
    const points = [];
    for (let i = 0; i < 5; i += 1) {
      points.push(v[i]);
      for (let k = 1; k <= onSide[i]; k += 1) {
        const t = k / (onSide[i] + 1), next = v[(i + 1) % 5];
        points.push([v[i][0] + (next[0] - v[i][0]) * t, v[i][1] + (next[1] - v[i][1]) * t]);
      }
    }
    const coords = points.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
    let body = `<polygon points="${coords}" fill="none" stroke="#555" stroke-width=".9" data-u6e-pentagon="${key}"/>`;
    if (chords) body += line(v[4][0], v[4][1], v[1][0], v[1][1], .8, `data-u6e-chord="${key}"`) + line(v[4][0], v[4][1], v[2][0], v[2][1], .8, `data-u6e-chord="${key}"`);
    points.forEach(([x, y], i) => {
      if (skipAnchor && Math.hypot(x - anchorX, y - anchorY) < .15) return;
      body += circle(x, y, 2.2, "black", `data-u6e-dot="${key}" data-u6e-dot-index="${i + 1}"`);
    });
    return body;
  }

  function pentagonProgress(kind, labelPrefix, maxWidth, chords = false) {
    const anchors = [[24, 88], [126, 96], [229, 104]], radii = [13, 27, 41], boundaryDots = [5, 8, 11];
    let body = "";
    for (let stage = 1; stage <= 3; stage += 1) {
      for (let ring = 0; ring < stage; ring += 1) {
        body += pentagonLayer(anchors[stage - 1][0], anchors[stage - 1][1], radii[ring], boundaryDots[ring], `${stage}-${ring + 1}`, ring > 0, chords);
      }
      body += text([42, 147, 270][stage - 1], 166, labelPrefix[stage - 1], 10.5, "middle", `data-u6e-stage-label="${stage}"`);
    }
    body += text(367, 88, "…", 15, "middle", 'data-u6e-ellipsis=""');
    return figure(kind, "0 0 390 180", "점이 오각형 모양으로 늘어나는 첫째, 둘째, 셋째 그림과 줄임표", body, maxWidth);
  }

  function pentagonDotFigures() {
    return pentagonProgress("example52-pentagon-dots", ["첫 번째", "두 번째", "세 번째"], 420);
  }
  function mission1Pentagons() {
    return pentagonProgress("mission1-pentagonal-dots", ["1단계", "2단계", "3단계"], 470, true);
  }

  function centeredHexDots() {
    const rowsByStage = [
      [[1]],
      [[2, 2], [3, 3], [2, 2]],
      [[3, 3], [4, 4], [5, 5], [4, 4], [3, 3]],
      [[4, 4], [5, 5], [6, 6], [7, 7], [6, 6], [5, 5], [4, 4]]
    ];
    const centers = [28, 106, 218, 376], cy = 72, dx = 12, dy = 11;
    let body = "";
    for (let s = 0; s < rowsByStage.length; s += 1) {
      const rows = rowsByStage[s];
      for (let r = 0; r < rows.length; r += 1) {
        const count = rows[r][0], y = cy + (r - (rows.length - 1) / 2) * dy;
        for (let c = 0; c < count; c += 1) {
          const x = centers[s] + (c - (count - 1) / 2) * dx;
          body += circle(x, y, 3.1, "black", `data-u6e-dot="${s + 1}"`);
        }
      }
      body += text(centers[s], 121, ["첫째", "둘째", "셋째", "넷째"][s], 10.5, "middle", `data-u6e-stage-label="${s + 1}"`);
    }
    body += text(442, 70, "…", 15, "middle", 'data-u6e-ellipsis=""');
    return figure("example53-centered-hex-dots", "0 0 470 145", "첫째 1개, 둘째 7개, 셋째 19개, 넷째 37개의 가운데 육각형 모양 바둑돌과 줄임표", body, 500);
  }

  function tileStages() {
    let body = "";
    const starts = [16, 91, 184, 294], yBase = 24, cell = 12;
    body += rect(starts[0], yBase + 18, 24, 24, "#999", .8, 'data-u6e-single-tile=""');
    const sizes = [4, 6, 8];
    for (let ix = 0; ix < sizes.length; ix += 1) {
      const n = sizes[ix], x0 = starts[ix + 1], y0 = yBase + (8 - n) * cell / 2;
      for (let r = 0; r < n; r += 1) for (let c = 0; c < n; c += 1) {
        const depth = Math.min(r, c, n - 1 - r, n - 1 - c);
        const fromCenter = n / 2 - 1 - depth;
        const fill = fromCenter % 2 === 0 ? "#888" : "#fff";
        body += rect(x0 + c * cell, y0 + r * cell, cell, cell, fill, .65, `data-u6e-tile="${ix + 2}" data-u6e-tone="${fill === "#888" ? "black" : "white"}"`);
      }
    }
    ["첫째", "둘째", "셋째", "넷째"].forEach((label, i) => { body += text(starts[i] + (i ? sizes[i - 1] * cell / 2 : 12), 133, label, 10.5, "middle", `data-u6e-stage-label="${i + 1}"`); });
    body += text(413, 70, "…", 15, "middle", 'data-u6e-ellipsis=""');
    return figure("example54-alternating-tiles", "0 0 430 155", "첫째 검은 타일 하나, 둘째 4×4, 셋째 6×6, 넷째 8×8 격자. 바깥 사각형 띠의 색이 검은색과 흰색으로 번갈아 나타나며 줄임표가 있다", body, 450);
  }

  function dotArray(rows, stage, left, top, size = 8.2, gap = 15) {
    let body = "";
    rows.forEach((row, r) => {
      const x0 = left; // 교재는 줄 왼쪽 끝을 맞춘 계단 모양
      row.forEach((tone, c) => { body += circle(x0 + c * gap, top + r * gap, size / 2, tone === "B" ? "black" : "open", `data-u6e-stone="${stage}" data-u6e-tone="${tone === "B" ? "black" : "white"}"`); });
    });
    return body;
  }
  function mission2Stones() {
    const stages = [
      [["W", "B"], ["B", "B"]],
      [["W", "B"], ["B", "B", "W"], ["W", "W", "W"]],
      [["W", "B"], ["B", "B", "W"], ["W", "W", "W", "B"], ["B", "B", "B", "B"]],
      [["W", "B"], ["B", "B", "W"], ["W", "W", "W", "B"], ["B", "B", "B", "B", "W"], ["W", "W", "W", "W", "W"]]
    ];
    const lefts = [29, 115, 219, 344], tops = [28, 24, 20, 17];
    let body = "";
    for (let i = 0; i < stages.length; i += 1) {
      body += dotArray(stages[i], i + 1, lefts[i], tops[i], 8.6, 15);
      body += text(lefts[i] + (i + 1) * 7.5, 112, `${i + 1}째 번`, 10.5, "middle", `data-u6e-stage-label="${i + 1}"`);
    }
    body += text(424, 51, "…", 14, "middle", 'data-u6e-ellipsis="horizontal"');
    return figure("mission2-staggered-stones", "0 0 455 130", "1째 번부터 4째 번까지 흰 바둑돌과 검은 바둑돌이 어긋나게 늘어나는 그림과 오른쪽 줄임표", body, 460);
  }

  function triangularMatchsticks(order, x0, y0, unit) {
    const nodes = new Set(), edges = new Set();
    const point = (x, y) => `${x0 + x * unit},${y0 + y * unit}`;
    const add = (a, b) => { const key = [a, b].sort().join("|"); edges.add(key); };
    for (let row = 0; row < order; row += 1) {
      const y = row;
      const apices = Array.from({ length: row + 1 }, (_, col) => -row + 2 * col);
      for (const x of apices) {
        const top = point(x, y), left = point(x - 1, y + 1), right = point(x + 1, y + 1);
        add(top, left); add(top, right);
        nodes.add(top); nodes.add(left); nodes.add(right);
      }
      for (let k = 0; k < apices.length - 1; k += 1) add(point(apices[k], y), point(apices[k + 1], y));
    }
    return [...edges].map((edge, i) => {
      const [a, b] = edge.split("|").map(p => p.split(",").map(Number));
      return line(a[0], a[1], b[0], b[1], 2.3, `data-u6e-matchstick="${order}" data-u6e-match-index="${i + 1}"`);
    }).join("");
  }
  function mission4Matches() {
    const unit = 18, positions = [[34, 34, 1], [151, 48, 2], [329, 65, 3]], widths = [60, 110, 165];
    let body = "";
    for (let i = 0; i < positions.length; i += 1) {
      const [x, y, order] = positions[i];
      body += triangularMatchsticks(order, x + (order - 1) * unit, y, unit);
      body += text(x + (order - 1) * unit, 145, ["첫 번째", "두 번째", "세 번째"][i], 10.5, "middle", `data-u6e-stage-label="${i + 1}"`);
    }
    body += text(493, 67, "…", 15, "middle", 'data-u6e-ellipsis=""');
    return figure("mission4-triangular-matchsticks", "0 0 520 160", "첫 번째는 V 모양 성냥개비 2개, 두 번째는 7개, 세 번째는 15개인 삼각형 배열과 줄임표", body, 520);
  }

  function mission5Stones() {
    const rows = [
      ["B", "W", "B", "W", "B"],
      ["W", "W", "B", "W", "B"],
      ["B", "B", "B", "W", "B"],
      ["W", "W", "W", "W", "B"],
      ["B", "B", "B", "B", "B"]
    ];
    let body = dotArray(rows, 1, 26, 24, 9, 22);
    body += text(153, 67, "…", 14, "middle", 'data-u6e-ellipsis="horizontal"');
    [0, 1, 2].forEach(i => { body += circle(92, 139 + i * 7, 1.5, "black", 'data-u6e-ellipsis="vertical"'); });
    return figure("mission5-black-white-stones", "0 0 175 165", "5행 5열 바둑돌 배열. 검은 돌과 흰 돌의 위치가 규칙적으로 바뀌며, 오른쪽과 아래에 줄임표가 있다", body, 300);
  }

  function hexCell(cx, cy, r, key) {
    const points = Array.from({ length: 6 }, (_, i) => {
      const a = (-30 + i * 60) * Math.PI / 180;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    }).join(" ");
    return `<polygon points="${points}" fill="#fff" stroke="#555" stroke-width=".9" data-u6e-hex="${key}"/>`;
  }
  function hexCluster(stage, cx, cy) {
    const rowCounts = stage === 1 ? [1] : stage === 2 ? [2, 3, 2] : [3, 4, 5, 4, 3];
    const r = 13, dx = Math.sqrt(3) * r, dy = 1.5 * r;
    let body = "";
    rowCounts.forEach((count, row) => {
      const y = cy + (row - (rowCounts.length - 1) / 2) * dy;
      for (let col = 0; col < count; col += 1) {
        const x = cx + (col - (count - 1) / 2) * dx;
        body += hexCell(x, y, r, `${stage}`);
      }
    });
    return body;
  }
  function mission6Hexagons() {
    let body = "";
    body += hexCluster(1, 26, 72) + text(26, 111, "첫째", 10.5, "middle", 'data-u6e-stage-label="1"');
    body += arrow(48, 72, 65);
    body += hexCluster(2, 111, 72) + text(111, 116, "둘째", 10.5, "middle", 'data-u6e-stage-label="2"');
    body += arrow(152, 72, 171);
    body += hexCluster(3, 246, 72) + text(246, 141, "셋째", 10.5, "middle", 'data-u6e-stage-label="3"');
    body += arrow(307, 72, 326) + text(348, 72, "…", 15, "middle", 'data-u6e-ellipsis=""');
    return figure("mission6-hexagons", "0 0 370 160", "첫째 정육각형 1개, 둘째 7개, 셋째 19개로 늘어나는 그림과 오른쪽 줄임표", body, 390);
  }

  const out = {};
  const put = (suffix, item) => {
    item.prompt = `<div class="simhwa-u6e-original"><style>${LAYOUT_CSS}</style>${item.prompt}</div>`;
    out[`4-1-u6-${suffix}`] = item;
  };

  // 개념탐구 5: 원문 헤더·문장을 그대로 두고 1열, 2열, 3열의 상자 뼈대만 그린다.
  put("t5", {
    prompt: `<div class="u6e-concept-box"><div class="u6e-concept-head"><b>개념탐구 5</b><b>나열한 도형에서의 규칙</b></div><div class="u6e-concept-body">${P("다음과 같이 성냥개비로 상자 모양을 만들었을 때, 8열까지 만들려면 필요한 성냥개비는 모두 몇 개인가?")}${conceptBoxes()}</div></div>`,
    answer: "229개",
    solution: steps(
      "각 가로 방향에서 한쪽 줄의 성냥개비 수는 2+3+4+5+6+7+8+9=44개입니다.",
      "반대쪽 줄까지 합치면 가로 방향마다 2×44=88개이고, 두 가로 방향은 각각 88개입니다.",
      "세로 방향은 2+3+4+5+6+7+8+9+9=53개입니다.",
      "88+88+53=229(개)입니다."
    )
  });

  // 예제 5-1: 그림은 차례로 이어 붙인 정사각형의 실제 모양이다.
  put("t5-2", {
    prompt: P("정사각형 하나를 그린 뒤, 다음과 같이 정사각형을 계속 하나씩 더 그린다고 한다. 처음 그리는 정사각형의 한 변의 길이가 1cm라면, 10번째 그리는 정사각형의 한 변의 길이는 몇 cm인가?") + fibSquares(),
    answer: "55cm",
    solution: steps(
      "새 정사각형의 한 변의 길이는 바로 앞 두 정사각형의 한 변의 길이를 더한 값입니다.",
      "한 변의 길이는 1, 1, 2, 3, 5, 8, 13, 21, 34, 55cm입니다.",
      "따라서 10번째 정사각형의 한 변의 길이는 55cm입니다."
    )
  });

  // 예제 5-2: 오각형 경계에 놓인 점은 그림 단계별로 5, 12, 22개다.
  put("t5-3", {
    prompt: P("오른쪽 그림과 같이 바둑돌을 오각형 모양이 되도록 놓았을 때 7번째 모양에서 사용된 바둑돌의 개수를 구하여라.") + pentagonDotFigures(),
    answer: "92개",
    solution: steps(
      "첫째, 둘째, 셋째 모양은 각각 5개, 12개, 22개입니다.",
      "늘어나는 수는 7개, 10개, 13개, …로 3개씩 커집니다.",
      "7번째는 5+7+10+13+16+19+22=92(개)입니다."
    )
  });

  // 예제 5-3: 가운데에서 바깥으로 육각형 모양을 넓힌다.
  put("t5-4", {
    prompt: P("오른쪽 그림과 같은 규칙으로 바둑돌을 늘어놓았을 때, 6번째에는 바둑돌을 몇 개 놓아야 하는가?") + centeredHexDots(),
    answer: "91개",
    solution: steps(
      "첫째부터 넷째까지는 1개, 7개, 19개, 37개입니다.",
      "늘어나는 수는 6개, 12개, 18개, 24개, 30개로 6개씩 커집니다.",
      "6번째는 1+6+12+18+24+30=91(개)입니다."
    )
  });

  // 예제 5-4: 검은색·흰색 타일의 동심 사각 띠를 원문 배열로 나타낸다.
  put("t5-5", {
    prompt: P("오른쪽 그림과 같이 검은색 타일과 흰색 타일을 일정한 규칙에 따라 붙여 놓았다. 16번째에 놓이는 모양에서 검은색 타일과 흰색 타일은 각각 몇 개인가?") + tileStages(),
    answer: "검은색 480개, 흰색 544개",
    solution: steps(
      "16번째 모양은 한 변이 32칸이므로 타일은 모두 32×32=1024개입니다.",
      "가운데 검은색 2×2 타일 4개와 검은색 띠 20+36+52+68+84+100+116개를 더하면 480개입니다.",
      "흰색 띠는 12+28+44+60+76+92+108+124=544개입니다.",
      "480+544=1024이므로 검은색 480개, 흰색 544개입니다."
    )
  });

  // Mission 1: 원문 오각형 점 배열과 단계 이름을 보존한다.
  put("t5-6", {
    prompt: mission(1, "다음 그림은 점을 오각형 모양으로 늘어놓은 것이다. 10단계에서 늘어놓은 점의 개수는 모두 몇 개인가?") + mission1Pentagons(),
    answer: "176개",
    solution: steps(
      "첫째부터 셋째까지 점은 5개, 12개, 22개입니다.",
      "각 단계에서 더하는 점은 7개, 10개, 13개, …로 3개씩 늘어납니다.",
      "10단계는 5+7+10+13+16+19+22+25+28+31=176(개)입니다."
    )
  });

  // Mission 2: 흰 바둑돌과 검은 바둑돌의 배열·1째 번 표기를 그대로 그린다.
  put("t5-7", {
    prompt: mission(2, "그림과 같이 일정한 규칙으로 바둑돌을 10번째까지 나열한다. 10번째에 사용한 바둑돌은 모두 몇 개인가?") + mission2Stones(),
    answer: "76개",
    solution: steps(
      "1째 번부터 4째 번까지는 4개, 8개, 13개, 19개입니다.",
      "늘어나는 바둑돌은 4개, 5개, 6개, …로 매번 1개씩 많아집니다.",
      "10번째는 4+4+5+6+7+8+9+10+11+12=76(개)입니다."
    )
  });

  // Mission 3: 1층부터 높이가 하나씩 늘어나는 상자 계단.
  put("t5-8", {
    prompt: mission(3, "다음 그림과 같이 성냥개비로 상자 모양을 만들 때, 10층까지 만들려면 필요한 성냥개비는 모두 몇 개인가?") + mission3Boxes(),
    answer: "336개",
    solution: steps(
      "가로 방향과 세로 방향의 성냥개비는 각각 2×(2+3+4+5+6+7+8+9+10+11)=130개입니다.",
      "깊이 방향의 성냥개비는 2+3+4+5+6+7+8+9+10+11+11=76개입니다.",
      "130+130+76=336(개)입니다."
    )
  });

  // Mission 4: V 모양 성냥개비가 삼각형으로 늘어나는 원문 그림.
  put("t5-9", {
    prompt: mission(4, "다음 그림에서처럼 일정한 규칙에 따라 성냥개비로 모양을 만들었다. 첫 번째는 성냥개비 두 개로, 두 번째는 성냥개비 7개로, 세 번째는 성냥개비 15개로, … 이렇게 하면 20번째 모양은 몇 개의 성냥개비로 만들어지는가?") + mission4Matches(),
    answer: "610개",
    solution: steps(
      "성냥개비 수는 2개, 7개, 15개이고, 늘어나는 수는 5개, 8개로 3개씩 커집니다.",
      "20번째까지 늘어나는 수는 5, 8, 11, …, 59입니다.",
      "2+(5+8+11+…+59)=610(개)입니다."
    )
  });

  // Mission 5: 5×5 배열에서 보이는 검은색·흰색 바둑돌을 그대로 보인다.
  put("t5-10", {
    prompt: mission(5, "흰 바둑돌과 검은 바둑돌이 다음과 같이 규칙적으로 놓여 있다. 이런 규칙으로 놓인 바둑돌이 모두 121개일 때, 검은 바둑돌은 몇 개인가?") + mission5Stones(),
    answer: "66개",
    solution: steps(
      "121개는 11×11개로 놓인 것입니다.",
      "각 가로줄에는 검은 바둑돌이 1개부터 11개까지 한 번씩 놓입니다.",
      "1+2+3+4+5+6+7+8+9+10+11=66(개)입니다."
    )
  });

  // Mission 6: 육각형은 첫째 1개에서 바깥쪽 띠를 한 겹씩 더한다.
  put("t5-11", {
    prompt: mission(6, "성냥개비로 다음과 같은 모양을 규칙적으로 만들 때, 7번째에 모양에 들어있는 정육각형은 모두 몇 개인가?") + mission6Hexagons(),
    answer: "127개",
    solution: steps(
      "첫째부터 셋째까지 정육각형은 1개, 7개, 19개입니다.",
      "바깥쪽에 더해지는 정육각형은 6개, 12개, 18개, …입니다.",
      "7번째는 1+6+12+18+24+30+36=127(개)입니다."
    )
  });

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, out);
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 6단원 여섯 번째 배치(인쇄 72~73쪽, PDF 76~77쪽) 원문.
// 지문·카드·숫자 순서는 300dpi 원본과 대조했다. 답안 PDF는 학생 풀이 스캔으로만 확인했다.
(function (root) {
  "use strict";

  const P = value => `<p class="u6f-p">${value}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const INLINE_CSS = `.simhwa-u6f-original{color:#222;font-family:inherit}.simhwa-u6f-original .u6f-p{margin:0 0 8px;line-height:1.65;word-break:keep-all}.simhwa-u6f-original .u6f-concept-box{max-width:780px;margin:4px auto;border:1px solid #555}.simhwa-u6f-original .u6f-concept-head{display:grid;grid-template-columns:130px minmax(0,1fr);border-bottom:1px solid #777}.simhwa-u6f-original .u6f-concept-head>b{padding:4px 7px;font-weight:600}.simhwa-u6f-original .u6f-concept-head>b:first-child{background:#e6e6e6}.simhwa-u6f-original .u6f-concept-body{padding:8px 10px}.simhwa-u6f-original .u6f-figure{display:block;width:100%;max-width:100%;height:auto;margin:8px auto;overflow:visible}.simhwa-u6f-original svg text{font-family:inherit}.simhwa-u6f-original .u6f-card{fill:#fff;stroke:#555;stroke-width:1.25}.simhwa-u6f-original .u6f-card-inner{fill:none;stroke:#777;stroke-width:.8;stroke-dasharray:2 2}.simhwa-u6f-original .u6f-card-label{fill:#222;font-size:18px}.simhwa-u6f-original .u6f-card-dot{fill:#222;font-size:23px}.simhwa-u6f-original .u6f-inline-cards{white-space:nowrap}.simhwa-u6f-original .u6f-inline-card{display:inline-block;width:1.08em;height:1.28em;margin:0 .035em;vertical-align:-.28em}.simhwa-u6f-original .u6f-inline-outer{fill:#fff;stroke:#555;stroke-width:1.2}.simhwa-u6f-original .u6f-inline-inner{fill:none;stroke:#777;stroke-width:.8;stroke-dasharray:2 2}.simhwa-u6f-original .u6f-inline-label{fill:#222;font-size:25px}.simhwa-u6f-original .u6f-seq-box{fill:#fff;stroke:#444;stroke-width:.9}.simhwa-u6f-original .u6f-seq-digit{fill:#222;font-size:16px}.simhwa-u6f-original .u6f-seq-mark{fill:#222;font-size:16px}`;
  const svgText = (x, y, value, size = 18, anchor = "middle", attrs = "") => `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" style="font-size:${size}px;font-family:inherit;fill:#222" ${attrs}>${value}</text>`;
  const figure = (kind, viewBox, aria, body, maxWidth) => `<svg class="u6f-figure" viewBox="${viewBox}" role="img" aria-label="${aria}" data-u6f-kind="${kind}" style="max-width:${maxWidth}px">${body}</svg>`;
  const cardFigure = (kind, cards, aria, maxWidth = 520) => {
    const cardW = 42, cardH = 56, gap = 15, left = 10, top = 8;
    const width = left * 2 + cards.length * cardW + (cards.length - 1) * gap;
    let body = "";
    cards.forEach((value, index) => {
      const x = left + index * (cardW + gap);
      body += `<rect x="${x}" y="${top}" width="${cardW}" height="${cardH}" class="u6f-card" data-u6f-card-box="${index + 1}" data-u6f-card-value="${value}"/>`;
      body += `<rect x="${x + 3}" y="${top + 3}" width="${cardW - 6}" height="${cardH - 6}" class="u6f-card-inner"/>`;
      if (value === ".") {
        body += `<text x="${x + cardW / 2}" y="${top + cardH * .68}" text-anchor="middle" dominant-baseline="central" class="u6f-card-dot" data-u6f-card-label="${index + 1}">.</text>`;
      } else {
        body += `<text x="${x + cardW / 2}" y="${top + cardH / 2}" text-anchor="middle" dominant-baseline="central" class="u6f-card-label" data-u6f-card-label="${index + 1}">${value}</text>`;
      }
    });
    return figure(kind, `0 0 ${width} 72`, aria, body, maxWidth);
  };
  const inlineCards = (kind, cards, aria) => `<span class="u6f-inline-cards" role="img" aria-label="${aria}" data-u6f-kind="${kind}">${cards.map((value, index) => `<svg class="u6f-inline-card" viewBox="0 0 36 44" role="presentation" aria-hidden="true" data-board-target data-u6f-card-box="${index + 1}" data-u6f-card-value="${value}"><rect x="1" y="1" width="34" height="42" class="u6f-inline-outer"/><rect x="4" y="4" width="28" height="36" class="u6f-inline-inner"/><text x="18" y="22" text-anchor="middle" dominant-baseline="central" class="u6f-inline-label">${value}</text></svg>`).join(", ")}</span>`;
  const mission = (number, copy) => P(`<span data-u6f-mission="${number}" aria-label="Mission ${number}" style="display:inline-flex;width:1.25em;height:1.25em;align-items:center;justify-content:center;margin-right:.35em;border-radius:50%;background:#555;color:#fff;font-size:.9em;font-weight:700;line-height:1;vertical-align:-.12em">${number}</span>${copy}`);

  function boxedSequence() {
    const terms = ["5", "10", "15", "20", "…", "550", "555"];
    const boxW = 23, boxH = 26, gap = 4, termGap = 10, y = 18;
    let x = 5, body = "";
    terms.forEach((term, termIndex) => {
      if (termIndex) {
        body += svgText(x, y + boxH / 2, ",", 16, "middle", `data-u6f-seq-mark=","`);
        x += 13;
      }
      if (term === "…") {
        body += svgText(x + 5, y + boxH / 2, "…", 16, "middle", 'data-u6f-seq-mark="…"');
        x += 25 + termGap;
        return;
      }
      [...term].forEach((digit, index) => {
        body += `<rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" class="u6f-seq-box" data-u6f-seq-digit="${termIndex + 1}-${index + 1}"/>`;
        body += `<text x="${x + boxW / 2}" y="${y + boxH / 2}" text-anchor="middle" dominant-baseline="central" class="u6f-seq-digit">${digit}</text>`;
        x += boxW + gap;
      });
      x += termGap;
    });
    return figure("mission1-boxed-multiples", `0 0 ${x + 2} 64`, "수 카드의 배열: 5, 10, 15, 20, …, 550, 555. 각 숫자는 작은 네모 칸에 표시", body, 620);
  }

  const out = {};
  const put = (suffix, item) => {
    item.prompt = `<div class="simhwa-u6f-original"><style>${INLINE_CSS}</style>${item.prompt}</div>`;
    out[`4-1-u6-${suffix}`] = item;
  };

  // 개념탐구 6: 다섯 카드와 제목 상자는 원문 순서대로 둔다.
  put("t6", {
    prompt: `<div class="u6f-concept-box"><div class="u6f-concept-head"><b>개념탐구 6</b><b>조건을 만족하는 수의 개수</b></div><div class="u6f-concept-body">${P("5장의 수 카드를 한 번씩 모두 사용하여 만들 수 있는 소수 세 자리 수 중에서 3보다 작은 모든 수들의 합을 구하여라.")}${cardFigure("concept-decimal-cards", ["0", "1", "3", "4", "."], "수 카드 0, 1, 3, 4와 소수점 카드")}</div></div>`,
    answer: "9.330",
    solution: steps(
      "소수점 앞의 숫자가 0 또는 1이면 3보다 작습니다.",
      "0으로 시작하는 수는 0.134, 0.143, 0.314, 0.341, 0.413, 0.431이고 합은 1.776입니다.",
      "1로 시작하는 수는 1.034, 1.043, 1.304, 1.340, 1.403, 1.430이고 합은 7.554입니다.",
      "1.776+7.554=9.330입니다."
    )
  });

  // 예제 6-1: 카드 1이 두 장인 점과 세 자리 자연수 조건을 유지한다.
  put("t6-2", {
    prompt: P(`여섯 장의 수 카드 ${inlineCards("example61-cards", ["0", "1", "1", "2", "3", "4"], "수 카드 0, 1, 1, 2, 3, 4")}를 한 장씩 이용하여 세 자리 자연수를 만들려고 한다. 만들 수 있는 서로 다른 세 자리의 자연수는 모두 몇 개인가?`),
    answer: "59개",
    solution: steps(
      "백의 자리에는 0이 올 수 없습니다.",
      "백의 자리에 1을 놓으면 남은 0, 1, 2, 3, 4 중에서 두 장을 순서대로 놓아 5×4=20개를 만듭니다.",
      "백의 자리에 2, 3, 4 중 하나를 놓으면 남은 카드에는 1이 두 장 있습니다. 서로 다른 두 자리 배열은 각각 13개입니다.",
      "20+13×3=59이므로 서로 다른 세 자리 자연수는 59개입니다."
    )
  });

  // 예제 6-2: 소수점 카드와 별표 카드의 자리를 원문대로 보인다.
  put("t6-3", {
    prompt: P("서로 다른 5장의 카드를 한 번씩만 사용하여 만들 수 있는 가장 작은 소수 세 자리 수와 두 번째로 작은 소수 세 자리 수의 차를 구했더니 0.009이었다. 0부터 9까지 수 중 ★에 알맞은 수를 모두 구하여라.") +
      cardFigure("example62-cards", ["3", "6", "8", "★", "."], "숫자 카드 3, 6, 8, 별표 카드, 소수점 카드"),
    answer: "7, 9",
    solution: steps(
      "네 숫자 카드의 배열을 작은 수부터 보면, ★=7일 때 가장 작은 수와 두 번째로 작은 수는 3.678과 3.687입니다.",
      "3.687−3.678=0.009입니다.",
      "★=9일 때는 3.689와 3.698이고, 3.698−3.689=0.009입니다.",
      "0부터 9까지 대입해 확인하면 조건을 만족하는 수는 7과 9입니다."
    )
  });

  // 예제 6-3: 지정된 세 자리 구간의 숫자 사용 횟수.
  put("t6-4", {
    prompt: P("465부터 776까지 수를 쓸 때 가장 많이 쓰는 숫자는 몇 번 쓰겠는가?"),
    answer: "167번",
    solution: steps(
      "465부터 776까지는 모두 312개의 세 자리 수입니다.",
      "숫자 6은 백의 자리에서 100번, 십의 자리에서 35번, 일의 자리에서 32번 쓰입니다.",
      "100+35+32=167번입니다. 숫자 5는 162번, 숫자 7은 145번이므로 가장 많이 쓰이는 숫자는 6이고, 167번 쓰입니다."
    )
  });

  // 예제 6-4: 1부터 9999까지 이어 쓴 수에서 숫자 7을 센다.
  put("t6-5", {
    prompt: P("자연수 1, 2, 3, 4, …, 9998, 9999를 차례로 썼다. 이때, 숫자 7은 몇 번이나 쓰이는지 구하여라."),
    answer: "4000번",
    solution: steps(
      "0000부터 9999까지 네 자리로 생각하면 각 자리에서 숫자 7은 1000번씩 나타납니다.",
      "1부터 9999까지에서는 앞자리에 붙인 0만 세지 않으므로 숫자 7의 횟수는 변하지 않습니다.",
      "1000×4=4000번입니다."
    )
  });

  // Mission 1: 원문처럼 수열 숫자마다 칸을 두고, 쉼표·줄임표 순서를 지킨다.
  put("t6-6", {
    prompt: mission(1, "수 카드를 다음과 같이 일정한 규칙에 따라 작은 수에서 큰 수로 늘어놓았다. 이때 5가 쓰인 카드는 모두 몇 장 사용되었는가?") + boxedSequence(),
    answer: "80장",
    solution: steps(
      "5씩 늘어나는 수는 111개입니다.",
      "일의 자리에 5가 쓰인 수는 5, 15, …, 555로 56개입니다.",
      "십의 자리에 5가 쓰인 수는 50, 55, 150, 155, …, 550, 555로 12개입니다.",
      "백의 자리에 5가 쓰인 수는 500, 505, …, 550, 555로 12개입니다.",
      "56+12+12=80장이므로 숫자 5는 모두 80번 쓰였습니다."
    )
  });

  // Mission 2: 마지막 자리에 올 짝수 카드 0, 4, 8을 기준으로 센다.
  put("t6-7", {
    prompt: mission(2, "다음 수 카드를 각각 한 번씩 모두 사용하여 만들 수 있는 짝수의 개수는 모두 몇 개인가?") +
      cardFigure("mission2-even-cards", ["0", "3", "4", "5", "8"], "수 카드 0, 3, 4, 5, 8"),
    answer: "60개",
    solution: steps(
      "짝수는 일의 자리에 0, 4, 8 중 하나가 와야 합니다.",
      "일의 자리에 0을 놓으면 나머지 네 장을 배열하는 방법은 4×3×2×1=24가지입니다.",
      "일의 자리에 4 또는 8을 놓으면 백의 자리에 0은 올 수 없습니다. 각각 3×3×2×1=18가지입니다.",
      "24+18+18=60개입니다."
    )
  });

  // Mission 3: 카드 순서와 물음표 카드를 그대로 보존한다.
  put("t6-8", {
    prompt: mission(3, "서로 다른 5장의 수 카드를 한 번씩만 이용하여 가장 큰 다섯 자리 수와 가장 작은 다섯 자리 수를 만들어 차를 구했더니 41976이었다. 비어 있는 수 카드에 알맞은 수를 구하여라.") +
      cardFigure("mission3-missing-card", ["3", "6", "4", "?", "7"], "수 카드 3, 6, 4, 물음표, 7"),
    answer: "5",
    solution: steps(
      "다섯 카드의 숫자는 서로 달라야 합니다. ?는 이미 있는 3, 4, 6, 7과 다른 숫자입니다.",
      "?에 5를 넣으면 가장 큰 수는 76543, 가장 작은 수는 34567입니다.",
      "76543−34567=41976이므로 비어 있는 카드의 숫자는 5입니다."
    )
  });

  // Mission 4: 원문의 카드값과 엄격한 부등호 범위를 둔다.
  put("t6-9", {
    prompt: mission(4, `수 카드를 ${inlineCards("mission4-range-cards", ["0", "1", "3", "4"], "수 카드 0, 1, 3, 4")}를 한 번씩만 사용하여 만들 수 있는 수 중에서 40보다 크고 400보다 작은 자연수는 모두 몇 개인가?`),
    answer: "14개",
    solution: steps(
      "두 자리 수는 십의 자리가 4일 때 41, 43의 2개입니다. 40은 조건보다 크지 않습니다.",
      "세 자리 수는 백의 자리에 1 또는 3을 놓습니다. 각 경우 남은 세 카드 중 두 장을 순서대로 놓는 방법은 3×2=6가지입니다.",
      "2+6+6=14개입니다."
    )
  });

  // Mission 5: 원문 수열의 끝점과 질문을 그대로 두고, 풀이에만 세기 결과를 적는다.
  put("t6-10", {
    prompt: mission(5, "자연수 1, 2, 3, 4, …, 998, 999를 차례로 이어 썼다. 이 수에서 가장 적게 사용된 숫자는 무엇이며 몇 번 사용되었는지 구하여라."),
    answer: "0, 189번",
    solution: steps(
      "1부터 99까지는 일의 자리에 0이 9번 나타납니다.",
      "100부터 999까지는 십의 자리에 90번, 일의 자리에 90번 나타나며 백의 자리에는 0이 쓰이지 않습니다.",
      "따라서 0은 9+90+90=189번 쓰입니다.",
      "숫자 1부터 9까지는 각각 300번씩 쓰이므로 가장 적게 쓰인 숫자는 0입니다."
    )
  });

  // Mission 6: 동률로 가장 많이 쓰이는 숫자는 6과 7이고, 질문한 횟수는 176번이다.
  put("t6-11", {
    prompt: mission(6, "521부터 879까지 수를 쓸 때 가장 많이 쓰는 숫자는 몇 번 쓰겠는가?"),
    answer: "176번",
    solution: steps(
      "521부터 879까지의 수에서 숫자 6은 모두 176번, 숫자 7도 모두 176번 나타납니다.",
      "다른 숫자의 횟수는 176번보다 적으므로 가장 많이 쓰이는 횟수는 176번입니다."
    )
  });

  const target = root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {};
  for (const [key, value] of Object.entries(out)) {
    Object.defineProperty(target, key, {
      configurable: true,
      enumerable: true,
      value
    });
  }
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// u6f audit finding: a generated 5-multiple sequence must end on a multiple of 5.
// Keep the existing generator and its counts; normalize only its displayed inclusive last term for this type.
(function (root) {
  "use strict";
  const api = root.HSE_GENERATORS;
  const id = "4-1-u6-t6-6";
  const flag = "__simhwaU6fFiveMultipleEndpointInstalled";
  if (!api || typeof api.generate !== "function" || api[flag]) return;
  const previous = api.generate;
  const normalize = value => String(value || "")
    .replace(/(5\s*의\s*배수를\s*5,\s*10,\s*15,\s*…\s*,\s*)(\d+)(\s*까지)/gu, (_, before, raw, after) => {
      const end = Math.floor(Number(raw) / 5) * 5;
      return end >= 5 && end !== Number(raw) ? `${before}${end}${after}` : `${before}${raw}${after}`;
    })
    .replace(/(5부터\s*)(\d+)(까지\s*5씩\s*커지는\s*수)/gu, (_, before, raw, after) => {
      const end = Math.floor(Number(raw) / 5) * 5;
      return end >= 5 && end !== Number(raw) ? `${before}${end}${after}` : `${before}${raw}${after}`;
    });
  api.generate = function (...args) {
    const type = args[0];
    const generated = previous.apply(this, args);
    if (type?.id !== id || !generated || typeof generated !== "object") return generated;
    const prompt = normalize(generated.prompt);
    const solution = normalize(generated.solution);
    if (prompt === generated.prompt && solution === generated.solution) return generated;
    return { ...generated, prompt, solution };
  };
  Object.defineProperty(api, flag, { value: true, configurable: false });
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력에서 원문·그림·독립 계산을 대조한 본문 원본만 등록한다.
// 본문 1단원 예제 1-1은 6-2 심화의 검증된 같은 수직선 생성기 pool[0]과 원본 인쇄본을 대조했다.
(function (root) {
  "use strict";

  const sourceItemId = "6-2s-u1-e1-example-1";
  const originalTypeId = "6-2-u1-e1-example-1";
  const expectedGeometry = "40:48:1:3:7:10";
  const curriculum = root.HSE_CURRICULUM;
  const generators = root.HSE_GENERATORS;
  if (!curriculum || !generators) throw new Error("6-2 실력 원문 등록 전 교육과정·생성기를 불러와야 합니다.");

  const originalType = curriculum.semesters.flatMap(semester => semester.units)
    .flatMap(unit => unit.subunits || []).flatMap(subunit => subunit.types || [])
    .find(type => type.id === originalTypeId);
  if (!originalType || originalType.reviewLocked) throw new Error("6-2 실력 예제 1-1의 검증된 원본 유형을 찾지 못했습니다.");

  let sourceQuestion = null;
  for (let seed = 1; seed <= 512; seed += 1) {
    const generated = generators.generate(originalType, 1, 0, seed, originalType.variant ?? 0);
    const question = Array.isArray(generated) ? generated[0] : generated;
    const geometry = String(question?.prompt || "").match(/data-source62-e1-geometry="([^"]+)"/)?.[1];
    if (geometry === expectedGeometry && question?.answer && question?.solution) {
      sourceQuestion = question;
      break;
    }
  }
  if (!sourceQuestion) throw new Error("6-2 실력 예제 1-1 원본과 같은 고정 생성 문항을 찾지 못했습니다.");

  const diagramMatch = sourceQuestion.prompt.match(/(<div class="source62-number-line[\s\S]*<\/div>)(?=<span hidden data-source62-fraction-e1-kind)/);
  if (!diagramMatch) throw new Error("6-2 실력 예제 1-1 검증 수직선 그림을 추출하지 못했습니다.");

  function relabel(markup, tickIndex, label) {
    const pattern = new RegExp(`(<div class="[^\"]*source62-number-line__label[^\"]*"[^>]*data-label-index="${tickIndex}"[^>]*>)([\\s\\S]*?)(</div>)`);
    let changed = 0;
    const output = markup.replace(pattern, (_match, open, _inside, close) => {
      changed += 1;
      return `${open}${_inside.replace(/^(\s*)(?:가|나)/, `$1${label}`)}${close}`;
    });
    if (changed !== 1) throw new Error(`6-2 실력 예제 1-1의 수직선 표시 ${tickIndex}를 하나로 바꾸지 못했습니다.`);
    return output;
  }

  function relabelNumberLine(markup) {
    let output = relabel(markup, 3, "㉮");
    output = relabel(output, 10, "㉯");
    return output;
  }

  const diagram = relabelNumberLine(diagramMatch[1]);
  const answerVisual = relabelNumberLine(sourceQuestion.answerVisual || "")
    .replace(/가÷나/g, "㉮÷㉯");
  const solution = String(sourceQuestion.solution)
    .replace(/가는/g, "㉮는")
    .replace(/나는/g, "㉯는")
    .replace(/가÷나/g, "㉮÷㉯");

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt: `다음 수직선에서 ㉮÷㉯의 값을 구하여라.${diagram}`,
    answer: sourceQuestion.answer,
    solution,
    answerVisual,
    sourceItemId,
    sourceStructurePreserved: true,
    sourceExact: true,
    publisherAnswerVerified: false,
    automaticGrading: false,
    resultContract: "single-value"
  };
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 1. 미확인 항목은 정답/풀이를 싣지 않는다.
(function (root) {
  "use strict";
  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;
  const L = body => `<div style="text-align:center">${body}</div>`;
  const C = (numerator, denominator, label) => `<span class="math-fraction" role="img" aria-label="${label || "복합분수"}"><span>${numerator}</span><span>${denominator}</span></span>`;
  const circle = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="white" stroke="#222" stroke-width="1.4"/>`;
  const tick = (x, y1, y2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#222" stroke-width="1.4"/>`;
  const numberLine = `<svg viewBox="0 0 440 70" role="img" aria-label="같은 간격의 눈금이 있는 수직선" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:8px auto;font-family:inherit"><line x1="24" y1="32" x2="416" y2="32" stroke="#222" stroke-width="1.4"/>${Array.from({ length: 8 }, (_, i) => tick(24 + i * 56, 24, 40)).join("")}${Array.from({ length: 7 }, (_, i) => `<path d="M${24 + i * 56} 29 Q${52 + i * 56} 2 ${80 + i * 56} 29" fill="none" stroke="#555" stroke-width="1.1" stroke-dasharray="2 3"/>`).join("")}</svg><div style="position:relative;width:calc(100% - 48px);max-width:392px;height:28px;margin:-2px auto 0;font-size:15px"><span style="position:absolute;left:0">${F(9, 20)}</span><span style="position:absolute;left:42.857%;transform:translateX(-50%)">①</span><span style="position:absolute;right:0">${F(4, 5)}</span></div>`;
  const areaDiagram = `<svg viewBox="0 0 180 145" role="img" aria-label="직사각형과 삼각형이 겹치고 겹친 부분을 색칠한 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:180px;height:auto;display:block;margin:8px auto;font-family:inherit"><path d="M18 94L72 32L142 83L88 132Z" fill="none" stroke="#222" stroke-width="1.4"/><path d="M38 113L147 16L113 128Z" fill="none" stroke="#222" stroke-width="1.4"/><path d="M89 59L117 51L106 93Z" fill="#bbb" stroke="#222" stroke-width="1.1"/></svg>`;
  const rectangleDiagram = `<div style="position:relative;width:360px;max-width:100%;margin:8px auto;text-align:center"><div>${M(8, 4, 5)} cm</div><svg viewBox="0 0 360 205" role="img" aria-label="가로가 8과 5분의 4 센티미터인 직사각형, 밑변을 네 등분하고 오른쪽 끝에 색칠한 삼각형이 있는 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;margin:0 auto"><path d="M35 32 Q179 1 323 32" fill="none" stroke="#555" stroke-width="1" stroke-dasharray="3 3"/><rect x="35" y="38" width="288" height="128" fill="white" stroke="#222" stroke-width="1.4"/><polygon points="251,166 323,166 323,38" fill="#ddd" stroke="#222" stroke-width="1.2"/><line x1="323" y1="38" x2="251" y2="166" stroke="#222" stroke-width="1.2"/><path d="M263 164L320 107 M278 164L320 122 M294 164L320 138 M309 164L320 153" fill="none" stroke="#444" stroke-width="0.8"/><line x1="107" y1="160" x2="103" y2="171" stroke="#222"/><line x1="179" y1="160" x2="175" y2="171" stroke="#222"/><line x1="251" y1="160" x2="247" y2="171" stroke="#222"/></svg><span style="position:absolute;left:17px;top:24px">ㄱ</span><span style="position:absolute;right:15px;top:24px">ㄹ</span><span style="position:absolute;left:17px;top:150px">ㄴ</span><span style="position:absolute;left:68%;top:150px">ㅁ</span><span style="position:absolute;right:14px;top:150px">ㄷ</span></div>`;
  const cards = values => `<span style="white-space:nowrap">${values.map(value => `<span style="display:inline-block;min-width:1.3em;border:1px solid #222;text-align:center;margin:0 .08em">${value}</span>`).join(" ")}</span>`;
  const originals = {
    "6-2s-u1-e1-exploration": {
      prompt: `<ol><li>${F(5, 8)} ÷ 4는 얼마인가?</li><li>㉮=${F("㉡", "㉠")} ÷ 3, ㉯=${F("㉡", "㉠")} ÷ ${F(3, 2)}, ㉰=${F("㉡", "㉠")} ÷ ${F(3, 4)}일 때, ㉯는 ㉮의 몇 배인가? 또, ㉰는 ㉮의 몇 배인가?</li><li>위의 (1), (2)를 이용하여 ${F(5, 8)} ÷ ${F(4, 7)}은 어떻게 계산하면 될지 생각해 보자.</li><li>${F(5, 8)} ÷ ${F(4, 7)} = ${F(35, 32)}를 이용하여 짧은 글짓기를 해 보아라.</li></ol>`,
      answer: "", solution: "", sourceExact: true, resultContract: "multi-part-open-response"
    },
    "6-2s-u1-e1-example-2": {
      prompt: P(`다음 두 식의 계산 결과가 같을 때, □ 안에 알맞은 수를 구하여라.`) + L(`(가) ${M(2, 2, 5)} ÷ □ × ${F(1, 4)}　　(나) ${F(5, 6)} ÷ ${M(1, 2, 3)} × ${F(4, 5)}`),
      answer: "", solution: "", sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e1-example-3": {
      prompt: P(`${M(3, 3, 8)}을 어떤 분수로 나누어야 할 것을 잘못하여 ${F(3, 8)}을 어떤 분수로 나누었더니 ${F(5, 6)}가 되었다. 바르게 계산하면 얼마인지 기약분수로 나타내어라.`),
      answer: "7 1/2", solution: P(`잘못 계산한 식에서 나누는 분수는 ${F(3, 8)} ÷ ${F(5, 6)} = ${F(9, 20)}이다. 따라서 바른 계산은 ${M(3, 3, 8)} ÷ ${F(9, 20)} = ${M(7, 1, 2)}이다.`), sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e1-example-4": {
      prompt: P(`다음과 같은 규칙으로 식이 나열되어 있다. 6번째 식을 계산한 값을 8번째 식을 계산한 값으로 나눈 몫을 구하여라.`) + L(`1 ÷ ${F(1, 2)},　${F(1, 2)} ÷ ${F(2, 3)},　${F(1, 3)} ÷ ${F(3, 4)},　${F(1, 4)} ÷ ${F(4, 5)},　……,　${F(1, 5)} ÷ ${F(5, 6)},　${F(1, 6)} ÷ ${F(6, 7)},　${F(1, 7)} ÷ ${F(7, 8)},　${F(1, 8)} ÷ ${F(8, 9)}`),
      answer: "112/81", solution: P(`${F(1, 6)} ÷ ${F(6, 7)} = ${F(7, 36)}, ${F(1, 8)} ÷ ${F(8, 9)} = ${F(9, 64)}이므로 ${F(7, 36)} ÷ ${F(9, 64)} = ${F(112, 81)}이다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e1-mission-1": {
      prompt: P(`다음 수직선에서 ① ÷ ${F(7, 8)}의 값을 구하여라.`) + numberLine,
      answer: "24/35", solution: P(`수직선에서 ①은 ${F(3, 5)}이므로 ${F(3, 5)} ÷ ${F(7, 8)} = ${F(3, 5)} × ${F(8, 7)} = ${F(24, 35)}이다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e1-mission-2": {
      prompt: P(`${F(15, 26)}을 어떤 수로 나누어야 할 것을 잘못하여 ${F(15, 26)}에 어떤 수를 곱하였더니 ${F(3, 8)}이 되었다. 바르게 계산한 값을 구하여라.`),
      answer: "150/169", solution: P(`잘못 계산한 식에서 어떤 수는 ${F(3, 8)} ÷ ${F(15, 26)} = ${F(13, 20)}이다. 바르게 계산하면 ${F(15, 26)} ÷ ${F(13, 20)} = ${F(150, 169)}이다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e1-mission-3": {
      prompt: P(`다음 식의 □에 알맞은 수를 구하여라.`) + L(`52 × (1 + ${F(2, 7)} − ${F(47, 91)}) ÷ □ ÷ (1 − ${F(2, 9)} − ${F(1, 7)}) = 21`),
      answer: "3", solution: P(`첫 괄호는 ${F(10, 13)}, 뒤 괄호는 ${F(40, 63)}이므로 ${F(52, 1)} × ${F(10, 13)} ÷ □ ÷ ${F(40, 63)} = 21이다. 이를 계산하면 63 ÷ □ = 21이므로 □=3이다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e1-mission-4": {
      prompt: P(`다음을 계산한 결과는 모두 같다. A, B, C, D를 작은 것부터 차례로 나열하여라.`) + L(`A × ${F(5, 6)}　　B × ${M(1, 1, 4)}　　C ÷ ${M(1, 1, 4)}　　D ÷ ${F(2, 3)}`),
      answer: "D, B, A, C", solution: P(`같은 값을 k라 하면 A=${F(6, 5)}k, B=${F(4, 5)}k, C=${F(5, 4)}k, D=${F(2, 3)}k이므로 D, B, A, C 순이다.`),
      sourceExact: true, resultContract: "ordered-list"
    },
    "6-2s-u1-e1-mission-5": {
      prompt: P(`${F(11, 19)}의 분모와 분자에 각각 같은 수를 더한 후 ${M(1, 5, 8)}를 곱하였더니 ${M(1, 1, 8)}이 되었다. ${F(11, 19)}의 분모와 분자에 더한 수는 얼마인가?`),
      answer: "", solution: "", sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e1-mission-6": {
      prompt: P(`다음과 같은 규칙으로 식이 놓여 있다. 5번째 식의 계산 결과를 7번째 식의 계산 결과로 나눈 몫을 구하여라.`) + L(`${F(3, 2)} ÷ ${F(3, 4)},　${F(4, 3)} ÷ ${F(4, 5)},　${F(5, 4)} ÷ ${F(5, 6)},　……`),
      answer: "1 1/15", solution: P(`5번째 식은 ${F(7, 6)} ÷ ${F(7, 8)} = ${F(4, 3)}이고, 7번째 식은 ${F(9, 8)} ÷ ${F(9, 10)} = ${F(5, 4)}이다. 따라서 ${F(4, 3)} ÷ ${F(5, 4)} = ${M(1, 1, 15)}이다.`), sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-exploration": {
      prompt: P(`빈 물병에 전체 들이의 ${F(3, 8)}만큼 물을 넣고 그 무게를 재어 보니 424g이었고, 넣은 물의 ${F(5, 6)}만큼을 마신 후 다시 무게를 재어 보니 304g이었다. 빈 물병의 무게는 몇 g인지 구하여라.`),
      answer: "", solution: "", sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-example-1": {
      prompt: P(`${M(33, 9, 10)} L들이 물통에 12L의 물이 들어 있다. 들이가 각각 ${M(1, 2, 5)} L, ${M(2, 1, 4)} L인 두 그릇을 사용하여 이 물통에 물을 가득 채우려고 한다. 두 그릇을 같은 횟수만큼 사용한다면 물을 적어도 몇 번씩 부어야 하는가?`),
      answer: "6번씩", solution: P(`더 넣을 물은 ${M(33, 9, 10)}−12=${M(21, 9, 10)}L이다. 두 그릇을 한 번씩 사용하면 ${M(1, 2, 5)}+${M(2, 1, 4)}=${F(73, 20)}L이므로 두 그릇을 각각 6번씩 사용한다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-example-2": {
      prompt: P(`한 자루에 15kg씩 들어 있는 설탕 두 자루를 한 봉지에 ${M(2, 1, 5)}kg씩 나누어 담아 한 봉지에 12,500원씩 받고 판매한다면 설탕의 최대 판매 금액은 얼마인가? 또, 팔고 남은 설탕은 몇 kg인가?`),
      answer: "", solution: "", sourceExact: true, resultContract: "ordered-pair"
    },
    "6-2s-u1-e2-example-3": {
      prompt: P(`오른쪽 그림에서 색칠한 부분의 넓이는 직사각형 넓이의 ${F(1, 4)}, 삼각형 넓이의 ${F(4, 9)}이다. 색칠한 부분의 넓이가 ${M(3, 1, 5)}cm²라면 직사각형과 삼각형의 넓이의 합은 몇 cm²인가?`) + areaDiagram,
      answer: "20cm²", solution: P(`직사각형의 넓이는 ${M(3, 1, 5)} ÷ ${F(1, 4)}이고, 삼각형의 넓이는 ${M(3, 1, 5)} ÷ ${F(4, 9)}이다. 두 넓이를 더한다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-example-4": {
      prompt: P(`일정하게 물이 나오는 수도로 물을 가득 채우는 데 6시간 걸리는 물탱크가 있다. 이 물탱크에 가득 찬 물을 배수구로 모두 내보내는 데는 15시간이 걸린다. ${F(1, 4)}만큼 물이 들어 있는 이 물탱크에 수도를 틀고 동시에 배수구도 열어 놓는다면 몇 시간 만에 물탱크에 물이 가득 차겠는가?`),
      answer: "", solution: "", sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-mission-1": {
      prompt: P(`정희는 사과 5kg짜리 4상자를 사서 한 바구니에 ${F(6, 7)}kg씩 담아 한 바구니에 4,000원에 팔려고 한다. 바구니에 담은 사과를 모두 팔았을 때 받을 수 있는 금액은 얼마인지 구하여라.`),
      answer: "92,000원", solution: P(`사과는 모두 20kg이다. ${F(20, 1)} ÷ ${F(6, 7)}에서 온전한 바구니는 23개이므로 23 × 4,000원이다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-mission-2": {
      prompt: P(`형규와 세민이네 집은 4km 떨어져 있다. 형규와 세민이가 서로 상대방의 집으로 가다가 형규네 집에서 ${M(1, 3, 5)}km 떨어진 지점에서 만났다. 세민이가 1분에 ${F(18, 175)}km를 가는 빠르기로 갔다면 세민이가 가는 데 걸린 시간은 몇 분 몇 초인가?`),
      answer: "23분 20초", solution: P(`세민이가 간 거리는 4−${M(1, 3, 5)}km이다. 걸린 시간은 이 거리를 1분에 ${F(18, 175)}km씩 가는 빠르기로 나누어 구한다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-mission-3": {
      prompt: P(`직사각형에서 선분 ㄴㄷ의 길이는 선분 ㅁㄷ의 길이의 4배이고, 삼각형 ㄹㅁㄷ의 넓이는 ${M(5, 1, 2)}cm²이다. 직사각형 ㄱㄴㄷㄹ의 세로는 몇 cm인가?`) + rectangleDiagram,
      answer: "5cm", solution: P(`선분 ㅁㄷ의 길이는 직사각형 가로의 1/4이다. 삼각형 ㄹㅁㄷ의 넓이에서 세로를 구한다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-mission-4": {
      prompt: P(`정현이의 시계는 하루에 ${F(1, 6)}분씩 빨라지고, 장훈이의 시계는 하루에 ${F(1, 10)}분씩 늦어진다. 두 사람의 시계가 5월 2일 낮 12시 정각에 정확한 시각을 가리키고 있었다면 두 사람의 시계가 처음으로 ${F(4, 15)}시간만큼 차이가 나는 때는 몇 월 며칠 몇 시인가?`),
      answer: "", solution: "", sourceExact: true, resultContract: "date-time"
    },
    "6-2s-u1-e2-mission-5": {
      prompt: P(`${M(61, 1, 5)}kg의 설탕을 한 사람에게 ${M(1, 4, 5)}kg씩 나누어 주고 있다. 15명에게 주고 나니 설탕이 모자랄 것 같아 나머지를 한 사람에게 ${M(1, 7, 20)}kg씩 나누어 주었더니 ${F(9, 20)}kg이 남았다. 설탕을 ${M(1, 7, 20)}kg 받은 사람은 몇 명인가?`),
      answer: "25명", solution: P(`먼저 나누어 준 설탕과 남은 설탕을 빼고, 남은 양에서 ${F(9, 20)}kg을 뺀 값을 한 사람에게 나누어 준 양으로 나눈다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-mission-6": {
      prompt: P(`60km 떨어진 가 마을과 나 마을 사이를 두 사람이 자전거를 타고 일정한 빠르기로 서로 마주 보며 동시에 출발했다. 가 마을에서 출발하여 나 마을까지 가는 데 ${M(7, 1, 5)}시간, 나 마을에서 출발하여 가 마을까지 가는 데 ${M(6, 2, 3)}시간이 걸렸다면 두 사람이 서로 만나는 곳은 나 마을로부터 몇 km 떨어진 지점인가?`),
      answer: "31 2/13km", solution: P(`두 사람의 빠르기와 함께 이동한 시간의 비에 따라 전체 거리 60km를 나누어 만나는 지점을 구한다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e3-exploration": {
      prompt: `<ol><li>${C(`2 − ${C(`6`, `3 + ${F(4, 5)}`)}`, `2 + ${C(`6`, `3 − ${F(4, 5)}`)}`)}을 계산하여 기약분수로 나타내어라.</li><li>수 카드 ${cards([2, 3, 4, 5, 7])}를 한 번씩 모두 사용하여 (대분수)÷(진분수)를 만들려고 한다. 나눗셈의 몫이 가장 작을 때의 몫을 구하여라.</li></ol>`,
      answer: `(1) 22/247　(2) 3 1/28`, solution: P(`(1) 복합분수의 분자와 분모를 각각 계산한다. (2) 몫이 가장 작으려면 대분수는 작게, 진분수는 크게 만든다. ${M(2, 3, 7)} ÷ ${F(4, 5)} = ${F(17, 7)} × ${F(5, 4)} = ${F(85, 28)} = ${M(3, 1, 28)}이다.`),
      sourceExact: true, resultContract: "multi-part"
    },
    "6-2s-u1-e3-example-1": {
      prompt: P(`■와 ▲가 서로 다른 자연수일 때, 6 ÷ ${F("■", 16)} = ▲이 성립하도록 하는 (■, ▲)는 모두 몇 쌍인가? (단, ${F("■", 16)}은 진분수이다.)`),
      answer: "7쌍", solution: P(`■은 1부터 15까지의 자연수이며, 96/■이 자연수이고 ▲와 ■이 서로 다르도록 하는 경우를 센다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e3-example-2": {
      prompt: P(`세 분수 ${M(1, 1, 8)}, ${F(27, 32)}, ${F(9, 20)}를 똑같은 분수로 나누려고 한다. 될 수 있는 대로 큰 분수로 나누어 몫이 모두 자연수가 되게 하려면 어떤 분수로 나누면 되겠는가?`),
      answer: "9/160", solution: P(`세 분수의 분자와 분모를 통분해 공통으로 나누어 몫이 자연수가 되게 하는 가장 큰 분수를 찾는다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e3-example-3": {
      prompt: P(`준우와 민경이는 각자 가진 4장의 수 카드 중 3장을 골라 대분수를 만들었다. 두 사람이 만들 수 있는 대분수로 몫이 가장 큰 나눗셈식을 만들고, 그때의 몫을 구하여라.`) + L(`준우: ${cards([3, 4, 5, 8])}　　민경: ${cards([4, 5, 6, 7])}`),
      answer: "", solution: "", sourceExact: true, resultContract: "single-value"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...item,
      sourceItemId,
      sourceStructurePreserved: true,
      independentAnswerCalculated: root.HSE_SILRYEOK_BATCH1?.items.find(review => review.sourceItemId === sourceItemId)?.independent ?? Boolean(item.answer),
      handwrittenAnswerMatches: root.HSE_SILRYEOK_BATCH1?.items.find(review => review.sourceItemId === sourceItemId)?.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
