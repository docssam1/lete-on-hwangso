'use strict';
// 황소 고등 선발. 시험지·해설·분석지 쪽과 채점 자료는 암호화되어 있고, 승인 뒤에 받은 열쇠로 이 브라우저에서만 푼다.
// 학생 기록은 이 기기의 localStorage에만 둔다.
(() => {
  const main = document.getElementById('main'), paper = document.getElementById('print'), busy = document.getElementById('busy');
  const SB = 'https://fgahqumaldheqettmvqg.supabase.co';
  const PUB = 'sb_publishable_OsjJG92BLMaZrc2jTClt0g_ecdTtf_I';   // assets/gate.js와 같은 공개용 키
  const ROUNDS = [['r01', '1회', '1회'], ['r02', '2회', '2회'], ['r03', '3회', '3회'], ['r04', '4회', '4회'], ['r05', '최종', '최종(마무리)']]
    .map(([id, tab, name]) => ({ id, tab, name: name + ' 모의고사' }));
  const KIND = { paper: '시험지', solution: '정답·해설', analysis: '학습분석지' };
  const STUDY = ['r01'];   // 학습 도우미(힌트·판서·유사문제)를 붙인 회차
  const studyLink = (r, wrong) => `study/#${wrong ? 'attempt=' + r.id : 'exam=sh-selection-' + r.id}`;
  const HINT = '<p class="hint">화면에 있는 인쇄 단추를 눌러 주세요.</p>';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const two = n => String(n).padStart(2, '0');
  const byId = id => ROUNDS.find(r => r.id === id);
  let student = '', storeKey = '', saved = {};

  // ── 기록 ────────────────────────────────────────────
  const rec = id => saved[id] || (saved[id] = { marks: {}, history: [] });
  const store = () => { try { localStorage.setItem(storeKey, JSON.stringify(saved)); return true; } catch { return false; } };
  const last = id => saved[id]?.history?.at(-1);
  const points = wrong => (40 - wrong.length) * 2.5;

  // ── 열쇠와 복호화 ───────────────────────────────────
  let keyJob = null;
  const fail = (code, message) => Object.assign(new Error(message), { code });
  const why = (e, other) => typeof e?.code === 'string' ? e.message : other;   // 우리가 만든 안내문만 그대로 보인다.
  async function fetchKey() {
    let r, body;
    try {
      r = await fetch(SB + '/rest/v1/rpc/lo_course_key', { method: 'POST', cache: 'no-store', headers: { apikey: PUB, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_token: localStorage.getItem('lo-session') || '', p_course: 'high' }) });
      body = await r.json();
    } catch { throw fail('key', '자료 열쇠를 받지 못했습니다. 인터넷 연결을 확인하고 다시 눌러 주세요.'); }
    if (!r.ok || !body || !body.ok || !body.key) throw fail('key', '자료 열쇠를 받지 못했습니다. 잠시 뒤에 다시 눌러 주세요. 계속 안 되면 독쌤에게 알려 주세요.');
    try {
      const raw = Uint8Array.from(atob(body.key), c => c.charCodeAt(0));
      return await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
    } catch { throw fail('key', '자료 열쇠가 올바르지 않습니다. 독쌤에게 알려 주세요.'); }
  }
  const key = () => keyJob || (keyJob = fetchKey().catch(e => { keyJob = null; throw e; }));
  async function open(path) {
    const k = await key();
    let buffer;
    try {
      const r = await fetch('data/' + path + '.bin', { cache: 'no-cache' });
      if (!r.ok) throw 0;
      buffer = await r.arrayBuffer();
    } catch { throw fail('net', '자료를 내려받지 못했습니다. 인터넷 연결을 확인하고 다시 눌러 주세요.'); }
    try {
      return await crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(buffer, 0, 12) }, k, new Uint8Array(buffer, 12));
    } catch { keyJob = null; throw fail('lock', '자료를 열지 못했습니다. 새로고침한 뒤 다시 해 주세요.'); }
  }
  // 한 번 푼 것은 이 화면이 열려 있는 동안 다시 받지 않는다.
  const cache = new Map();
  const once = (path, make) => {
    if (!cache.has(path)) cache.set(path, open(path).then(make).catch(e => { cache.delete(path); throw e; }));
    return cache.get(path);
  };
  const info = id => once(id + '/data', b => JSON.parse(new TextDecoder().decode(b)));
  const pageURL = (id, kind, n) => once(`${id}/${kind}-${two(n)}`, b => URL.createObjectURL(new Blob([b], { type: 'image/webp' })));

  // ── 워터마크와 인쇄 ─────────────────────────────────
  const wm = () => `<div class="wm" aria-hidden="true">${`<span>${esc((student ? student + ' · ' : '') + '지필드 영재교육')}</span>`.repeat(12)}</div>`;
  let printing = false;
  const busyText = text => { busy.querySelector('span').textContent = text; busy.hidden = !text; };
  const say = text => { const n = document.getElementById('notice'); if (n) n.textContent = text; };
  async function print(id, kind, button) {
    if (printing) return;
    printing = true;
    const r = byId(id), label = button.textContent, job = `${r.name} ${KIND[kind]}`;
    button.disabled = true; button.textContent = '불러오는 중'; say(''); busyText(`${job} 불러오는 중`);
    try {
      const total = (await info(id)).pages[kind], urls = [];
      let next = 0, done = 0;
      const work = async () => {
        while (next < total) {
          const i = next++;
          urls[i] = await pageURL(id, kind, i + 1);
          busyText(`${job} 불러오는 중 · ${++done} / ${total}쪽`);
        }
      };
      await Promise.all([work(), work(), work(), work()]);
      paper.innerHTML = urls.map((u, i) => `<div class="leaf"><img src="${u}" width="1240" height="1754" alt="${esc(job)} ${i + 1}쪽">${wm()}</div>`).join('');
      await Promise.all([...paper.querySelectorAll('img')].map(i => i.decode()));
      busyText('');
      const old = document.title; document.title = job; window.print(); document.title = old;
    } catch (e) {
      busyText('');
      say(why(e, '인쇄할 쪽을 불러오지 못했습니다. 다시 눌러 주세요.'));
    } finally {
      printing = false;
      button.disabled = false; button.textContent = label;
    }
  }

  // ── 쪽 보기: 화면 가까이 온 쪽만 불러온다 ────────────
  let watcher = null;
  async function fill(leaf) {
    const { id, kind, n } = leaf.dataset;
    leaf.innerHTML = '<p class="wait"><i class="spin" aria-hidden="true"></i>불러오는 중</p>';
    try {
      const url = await pageURL(id, kind, +n), img = new Image(1240, 1754);
      img.alt = `${byId(id).name} ${KIND[kind]} ${n}쪽`; img.src = url;
      await img.decode();
      leaf.innerHTML = wm(); leaf.prepend(img);
    } catch (e) {
      leaf.innerHTML = `<div class="wait"><p>${esc(why(e, '이 쪽을 불러오지 못했습니다.'))}</p><button class="btn">다시 시도</button></div>`;
      leaf.querySelector('button').onclick = () => fill(leaf);
    }
  }
  function watchPages() {
    watcher = new IntersectionObserver(list => list.forEach(x => {
      if (!x.isIntersecting) return;
      watcher.unobserve(x.target); fill(x.target);
    }), { rootMargin: '500px 0px' });
    main.querySelectorAll('.leaf[data-n]').forEach(x => watcher.observe(x));
  }

  // ── 공통 조각 ───────────────────────────────────────
  const heading = (h, p, side = '') => `<div class="title"><div><a class="back" href="#/">‹ 목록으로</a><h1>${esc(h)}</h1><p>${p}</p></div><div class="row">${side}</div></div><p class="notice" id="notice" role="status"></p>`;
  const switcher = (r, view) => `<nav class="steps" aria-label="회차 선택">${ROUNDS.map(x => `<a href="#/${view}/${x.id}"${x === r ? ' aria-current="page"' : ''}>${x.tab}</a>`).join('')}</nav>`;
  const printButton = (id, kind, text, css = '') => `<button class="btn ${css}" data-print="${kind}" data-id="${id}">${text}</button>`;
  // 자료를 읽는 동안 '불러오는 중'을 보이고, 실패하면 다시 시도 단추를 둔다.
  let turn = 0;
  async function withData(box, id, draw) {
    const mine = ++turn;
    box.innerHTML = '<p class="wait"><i class="spin" aria-hidden="true"></i>불러오는 중</p>';
    try {
      const data = await info(id);
      if (mine === turn && box.isConnected) draw(data);
    } catch (e) {
      if (mine !== turn || !box.isConnected) return;
      box.innerHTML = `<div class="wait" role="alert"><p>${esc(why(e, '자료를 읽지 못했습니다.'))}</p><button class="btn">다시 시도</button></div>`;
      box.querySelector('button').onclick = () => withData(box, id, draw);
    }
  }

  // ── 첫 화면 ─────────────────────────────────────────
  let current = 'r01';
  /* 2026-12-14에 나온 편입 안내를 우리 말로 정리한 고등과정 일정 안내. 지점 이름·연락처는 싣지 않는다. */
  function admitGuide() {
    const list = items => '<ul>' + items.map(x => '<li>' + x + '</li>').join('') + '</ul>';
    const rows = [['초5', 'Light·Plus', '2월 17·20·24·27일', '3/2~'], ['초5·6', 'Light·Plus<br>실력정석', '5월 19·22·25·29일', '6/1~'],
      ['초5·6', 'Light·Plus<br>실력정석', '8월 18·21·25·28일', '9/1~'], ['초5·6', 'Light·Plus', '11월 17·20·24·27일', '12/1~']];
    return '<section class="block"><details class="admit"><summary>고등과정 일정 안내</summary>'
      + '<p>2026년 12월 14일에 나온 안내를 정리했습니다. 내용은 거의 전국 공통이지만 날짜·시간·모집 과정은 지점마다 다를 수 있으니, 응시할 지점에 꼭 확인하세요.</p>'
      + '<h3>시험</h3>' + list(['40문제, 1시간 50분 · 범위는 중1~3 과정 전체', '응시료는 없습니다. 연필·지우개·물통을 챙기세요.', '시험 시간: 수요일 17:30 또는 19:30, 토요일 11:00 또는 14:30', '결과 발표: 응시한 다음 주 화요일 오후 8시 이후'])
      + '<h3>예약</h3>' + list(['문자로 미리 예약한 학생만 응시할 수 있습니다.', '수강할 지점에 예약하세요.', '알려 줄 내용: 응시 날짜, 교시, 모집 과정, 생년월일, 학년, 학교, 학생 이름'])
      + '<h3>응시 전에 확인하세요</h3>' + list(['대상 학년은 2026년 학년 기준입니다. 대상이 아니면 시험이 무효가 됩니다.', '같은 종류의 편입 시험은 모든 지점을 통틀어 한 번만 볼 수 있습니다.', '재원생과 퇴원 후 6개월이 지나지 않은 학생은 응시할 수 없습니다.', '6개월이 지났어도 이미 배운 과정으로는 입학·편입할 수 없습니다.', '시험을 본 뒤에는 수강 지점을 바꿀 수 없습니다.', '빈자리를 채우는 시험이라 모집 인원이 정해지지 않을 수 있습니다.', '시험 날짜가 여럿이면 먼저 본 학생이 반 배정에서 앞섭니다. 같은 날은 순서를 따지지 않습니다.', '수업 시작일은 수강 요일에 따라 다를 수 있습니다.'])
      + '<h3>고등과정 시작반 일정 (2027년)</h3><table><thead><tr><th>대상</th><th>과정</th><th>시험일</th><th>수업 시작</th></tr></thead><tbody>'
      + rows.map(r => '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>').join('')
      + '</tbody></table><p>대상 학년은 2026년 학년입니다. 지점에 따라 3월 실력정석처럼 일정이 더 있을 수 있습니다.</p></details></section>';
  }
  function home() {
    main.innerHTML = `<section class="hero"><div class="wrap"><div class="txt"><p class="kick">생각하는 황소 고등 선발 대비</p><h1>중등 누적 범위를 <br>실전으로 점검합니다</h1><p class="say">모의고사 다섯 회입니다. 시험지를 인쇄해 110분 동안 풀고, 해설을 보며 O·X로 채점해 주세요.</p><button class="btn main" id="pick">회차 고르기</button></div><div class="stage"><img src="../assets/hello.webp?v=2" width="512" height="512" alt="지필드 영재교육 선생님"></div></div></section>
<section class="block" id="rounds"><h2>모의고사</h2><div class="tabs" role="group" aria-label="회차 선택">${ROUNDS.map(x => `<button class="btn" data-tab="${x.id}" aria-pressed="${x.id === current}">${x.tab}</button>`).join('')}</div><div id="card"></div></section>
<section class="block"><h2>이렇게 공부합니다</h2><ol class="manage"><li><b>시험</b><span>시험지를 인쇄해 40문항을 110분에 맞춰 풉니다.</span></li><li><b>채점</b><span>정답·해설을 보며 문항마다 O 또는 X를 표시합니다.</span></li><li><b>복습</b><span>보완할 단원을 확인하고 틀린 번호의 해설 쪽을 다시 봅니다. 1회는 힌트·판서·유사문제로 다시 풉니다.</span></li></ol></section>
${admitGuide()}`;
    main.querySelectorAll('[data-tab]').forEach(b => { b.onclick = () => choose(b.dataset.tab); });
    document.getElementById('pick').onclick = () => document.getElementById('rounds').scrollIntoView({ block: 'start' });
    choose(current);
  }
  function choose(id) {
    current = id;
    try { localStorage.setItem('lo-high-tab', id); } catch {}
    main.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tab === id)));
    const r = byId(id), done = last(id), card = document.getElementById('card');
    card.innerHTML = `<div class="cardhead"><h3>${esc(r.name)}</h3><strong>${done ? points(done.wrong) + '점' : '채점 전'}</strong></div>
<p class="meta">40문항 · 110분 · 중등 누적${done ? ` · <b class="red">틀린 문항 ${done.wrong.length}개</b>` : ''}</p>
<p class="notice" id="notice" role="status"></p>
<dl class="acts">
<div><dt>시험지<small id="n-paper"></small></dt><dd><a class="btn main" href="#/paper/${id}">시험지 보기</a>${printButton(id, 'paper', '시험지 인쇄')}</dd></div>
<div><dt>정답·해설<small id="n-solution"></small></dt><dd><a class="btn" href="#/solution/${id}">정답·해설 보기</a>${printButton(id, 'solution', '정답·해설 인쇄')}</dd></div>
<div><dt>학습분석지<small id="n-analysis"></small></dt><dd>${printButton(id, 'analysis', '학습분석지 인쇄')}</dd></div>
<div><dt>채점·진단<small>O·X 표시</small></dt><dd><a class="btn" href="#/check/${id}">채점·진단 하기</a></dd></div>
${STUDY.includes(id) ? `<div><dt>학습 도우미<small>힌트 · 판서 · 유사문제</small></dt><dd><a class="btn" href="${studyLink(r)}">문제별로 공부하기</a>${done?.wrong.length ? `<a class="btn main" href="${studyLink(r, true)}">틀린 문제 다시 풀기</a>` : ''}</dd></div>` : ''}
</dl>`;
    // 쪽수는 자료를 읽은 뒤에 적는다. 읽지 못하면 단추를 눌렀을 때 이유를 알려 준다.
    info(id).then(d => {
      if (current !== id || !card.isConnected) return;
      Object.keys(KIND).forEach(k => { const e = document.getElementById('n-' + k); if (e) e.textContent = d.pages[k] + '쪽'; });
    }).catch(e => { if (current === id && card.isConnected) say(why(e, '자료를 읽지 못했습니다.')); });
  }

  // ── 시험지, 정답·해설 ────────────────────────────────
  function viewer(r, kind, q) {
    const other = kind === 'paper' ? 'solution' : 'paper';
    main.innerHTML = heading(`${r.name} ${KIND[kind]}`, kind === 'paper' ? '40문항 · 110분 · 중등 누적' : '번호를 누르면 그 문제의 해설 쪽으로 갑니다.', `${printButton(r.id, kind, KIND[kind] + ' 인쇄', 'main')}<a class="btn" href="#/${other}/${r.id}">${KIND[other]} 보기</a><a class="btn" href="#/check/${r.id}">채점·진단</a>`) + switcher(r, kind) + '<div id="body"></div>';
    const body = document.getElementById('body');
    withData(body, r.id, d => {
      const total = d.pages[kind];
      body.innerHTML = (kind === 'solution' ? `<div class="jump" role="group" aria-label="문항 바로 가기">${d.questions.map(x => `<a href="#/solution/${r.id}/q${x.n}"${x.n === q ? ' aria-current="true"' : ''}>${x.n}</a>`).join('')}</div>` : '') +
        `<div class="pages">${Array.from({ length: total }, (_, i) => `<figure><figcaption>${i + 1} / ${total}쪽</figcaption><div class="leaf" data-id="${r.id}" data-kind="${kind}" data-n="${i + 1}"></div></figure>`).join('')}</div>`;
      const item = d.questions[q - 1];
      if (item) {
        const [a, b] = item.page, fig = body.querySelectorAll('figure')[a - 1];
        fig.classList.add('here');
        fig.querySelector('figcaption').textContent = `${q}번 해설 · ${a === b ? a : a + '~' + b}쪽 (전체 ${total}쪽)`;
        fig.scrollIntoView({ block: 'start' });
      }
      watchPages();
    });
  }

  // ── 채점·진단 ────────────────────────────────────────
  function report(r, d) {
    const now = last(r.id), wrong = now.wrong, history = saved[r.id].history, before = history.at(-2)?.wrong;
    const miss = d.questions.filter(x => wrong.includes(x.n));
    const group = field => {
      const m = new Map();
      d.questions.forEach(x => {
        const g = m.get(x[field]) || { name: x[field], total: 0, bad: [] };
        g.total++; if (wrong.includes(x.n)) g.bad.push(x);
        m.set(x[field], g);
      });
      return [...m.values()];
    };
    const weak = group('unit').filter(g => g.bad.length).sort((a, b) => b.bad.length / b.total - a.bad.length / a.total || b.bad.length - a.bad.length);
    const done = ROUNDS.filter(x => last(x.id));
    return `<h2>진단 결과</h2><dl class="score"><div><dt>맞은 문항</dt><dd>${40 - wrong.length}<small> / 40</small></dd></div><div><dt>100점 환산</dt><dd>${points(wrong)}<small> 점</small></dd></div><div><dt>틀린 문항</dt><dd>${wrong.length}<small> 개</small></dd></div></dl>
${before ? `<p class="dim">지난번 ${40 - before.length}문항 정답. 지난번에도 틀린 문제 · ${wrong.filter(n => before.includes(n)).map(n => n + '번').join(', ') || '없음'}</p>` : ''}
${STUDY.includes(r.id) && wrong.length ? `<a class="btn main big" href="${studyLink(r, true)}">틀린 ${wrong.length}문제 다시 풀기 · 힌트, 판서, 유사문제</a>` : ''}
<h2>영역별 결과</h2><ul class="areas">${group('area').map(g => { const ok = g.total - g.bad.length; return `<li><b>${esc(g.name)}</b><i style="--w:${Math.round(ok / g.total * 100)}%"></i><span>${ok} / ${g.total}</span></li>`; }).join('')}</ul>
${miss.length ? `<h2>보완할 단원과 유형</h2><p class="dim">단원에서 틀린 비율이 높은 순서입니다. 번호를 누르면 그 문제의 해설 쪽이 열립니다.</p><ul class="weak">${weak.map(g => `<li><h3>${esc(g.name)} <span>${g.total}문항 중 ${g.bad.length}개 틀림</span></h3><ol>${g.bad.map(x => `<li><a class="btn" href="#/solution/${r.id}/q${x.n}" aria-label="${x.n}번 해설 보기">${x.n}번 해설</a><span>${esc(x.type)}</span></li>`).join('')}</ol></li>`).join('')}</ul>` : '<h2>모든 문항을 맞혔습니다</h2>'}
${done.length > 1 ? `<h2>회차별 기록</h2><table class="tb"><thead><tr><th>회차</th><th>맞은 문항</th><th>100점 환산</th></tr></thead><tbody>${done.map(x => `<tr${x === r ? ' class="on"' : ''}><th>${x.tab}</th><td>${40 - last(x.id).wrong.length} / 40</td><td>${points(last(x.id).wrong)}점</td></tr>`).join('')}</tbody></table>` : ''}
<p class="dim small">영역별 합계는 이 시험지의 문항 분류 기준입니다. 공식 입학시험의 영역별 배점이나 합격선으로 쓰지 않습니다.</p>`;
  }
  let answersOn = false;
  function check(r) {
    main.innerHTML = heading(`${r.name} 채점·진단`, '정답·해설과 비교해 문항마다 O 또는 X를 표시해 주세요. 기록은 이 기기에만 남습니다.', `<a class="btn" href="#/paper/${r.id}">시험지 보기</a><a class="btn" href="#/solution/${r.id}">정답·해설 보기</a>`) + switcher(r, 'check') + '<div id="body"></div>';
    const body = document.getElementById('body');
    withData(body, r.id, d => {
      const state = rec(r.id), marks = state.marks;
      body.innerHTML = `<div class="panel"><div class="row"><button class="btn" id="show" aria-pressed="${answersOn}">정답 함께 보기</button><button class="btn" id="rest">남은 문항 모두 O</button><button class="btn" id="reset">모두 지우기</button></div>
<div class="sheet" id="sheet">${d.questions.map(x => `<div class="ox" data-n="${x.n}"><b>${x.n}</b><button data-mark="O" aria-label="${x.n}번 맞음">O</button><button data-mark="X" aria-label="${x.n}번 틀림">X</button><p>${esc(x.answer)}</p></div>`).join('')}</div>
<p class="count" id="count" role="status"></p><p class="notice" id="warn" role="alert"></p><button class="btn main big" id="go">채점하기</button></div><section class="panel" id="report" hidden></section>`;
      const $ = i => document.getElementById(i), sheet = $('sheet'), out = $('report');
      const paint = () => {
        sheet.classList.toggle('answers', answersOn);
        sheet.querySelectorAll('.ox').forEach(row => row.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(marks[row.dataset.n] === b.dataset.mark))));
        const v = Object.values(marks);
        $('count').textContent = `표시 ${v.length} / 40 · O ${v.filter(x => x === 'O').length}개 · X ${v.filter(x => x === 'X').length}개`;
      };
      const changed = () => {
        out.hidden = true;
        $('warn').textContent = store() ? '' : '이 브라우저에서는 기록을 저장할 수 없습니다.';
        paint();
      };
      const showReport = () => { out.innerHTML = report(r, d); out.hidden = false; };
      sheet.onclick = ev => {
        const b = ev.target.closest('button'); if (!b) return;
        const n = b.parentElement.dataset.n;
        marks[n] === b.dataset.mark ? delete marks[n] : marks[n] = b.dataset.mark;
        changed();
      };
      $('show').onclick = () => { answersOn = !answersOn; $('show').setAttribute('aria-pressed', String(answersOn)); paint(); };
      $('rest').onclick = () => { d.questions.forEach(x => { marks[x.n] ||= 'O'; }); changed(); };
      $('reset').onclick = () => {
        if (Object.keys(marks).length && !confirm('이 회차의 O·X 표시를 모두 지울까요?')) return;
        Object.keys(marks).forEach(n => delete marks[n]); changed();
      };
      $('go').onclick = () => {
        const left = d.questions.filter(x => !marks[x.n]).map(x => x.n);
        if (left.length) {
          $('warn').textContent = `아직 표시하지 않은 문항이 ${left.length}개 있습니다. (${left.slice(0, 8).join(', ')}${left.length > 8 ? ' …' : ''}번)`;
          return;
        }
        const wrong = d.questions.filter(x => marks[x.n] === 'X').map(x => x.n);
        if (String(last(r.id)?.wrong) !== String(wrong) || !last(r.id)) state.history = [...state.history.slice(-1), { wrong }];
        $('warn').textContent = store() ? '' : '이 브라우저에서는 기록을 저장할 수 없습니다.';
        showReport();
        out.scrollIntoView({ block: 'start' });
      };
      paint();
      // 채점한 뒤에 표시를 바꾸지 않았으면 결과를 그대로 보여 준다.
      const done = last(r.id);
      if (done && Object.keys(marks).length === 40 && String(d.questions.filter(x => marks[x.n] === 'X').map(x => x.n)) === String(done.wrong)) showReport();
    });
  }

  // ── 주소 ────────────────────────────────────────────
  function route() {
    turn++;
    if (watcher) { watcher.disconnect(); watcher = null; }
    paper.innerHTML = HINT;
    const [, view = '', id = '', extra = ''] = location.hash.split('/');
    const known = ['paper', 'solution', 'check'].includes(view) ? view : '';
    const r = byId(id) || byId(current);
    document.querySelectorAll('[data-nav]').forEach(a => a.dataset.nav === (known === 'paper' || !known ? 'home' : known) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    window.scrollTo(0, 0);
    if (!known) return home();
    current = r.id;
    try { localStorage.setItem('lo-high-tab', current); } catch {}
    if (known === 'check') return check(r);
    viewer(r, known, known === 'solution' ? +extra.slice(1) || 0 : 0);
  }
  main.addEventListener('click', ev => {
    const b = ev.target.closest('[data-print]');
    if (b) return print(b.dataset.id, b.dataset.print, b);
    // 같은 번호를 다시 눌러도 그 쪽으로 간다.
    if (ev.target.closest('a')?.getAttribute('href') === location.hash) route();
  });

  window.LO_GATE.ready(() => {
    student = window.LO_GATE.studentName();
    storeKey = 'lo-high-v1:' + student;
    try { saved = JSON.parse(localStorage.getItem(storeKey)) || {}; } catch { saved = {}; }
    try { const t = localStorage.getItem('lo-high-tab'); if (byId(t)) current = t; } catch {}
    addEventListener('hashchange', route);
    route();
  });
})();
