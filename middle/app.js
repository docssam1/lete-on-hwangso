'use strict';
// 중등 선발. 자료는 ../hsmiddle/ 것을 그대로 읽고, 학생 기록은 이 기기의 localStorage에만 둔다.
(() => {
  const main = document.getElementById('main'), paper = document.getElementById('print');
  const BASE = '../hsmiddle/';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem('lo-mid-' + k)); } catch { return null; } },
    set(k, v) { try { localStorage.setItem('lo-mid-' + k, JSON.stringify(v)); return true; } catch { return false; } }
  };
  const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const pad = n => String(n).padStart(2, '0');
  const DIFF = ['하', '중', '상', '최상'];
  // 시험지에 적힌 제한시간
  const MINUTES = { diagnostic: 100, 'mock-1': 120, 'mock-2': 120, 'mock-3': 120, final: 110 };
  const TAB = { diagnostic: '진단', 'mock-1': '실전 1회', 'mock-2': '실전 2회', 'mock-3': '실전 3회', final: '최종' };
  // exam-data.js의 "4 26/3"은 표기 오류다. 검수표 hsmiddle/audit/mock-2.md의 답을 쓴다.
  const FIX = { 'mock-2': { 36: '4시 26과 2/3분' } };
  // hsmiddle/diagnostic.html의 풀이 핵심 가운데 시험지 문제와 맞지 않는 번호는 보여 주지 않는다.
  // 1번(2527보다 작게), 9번(2시간 뒤가 빠짐), 13번(4의 배수인데 5의 배수), 24번(다른 문제 풀이), 27번(2주일인데 일주일).
  const BAD_NOTES = [1, 9, 13, 24, 27];
  let ROUNDS = [], byId = {}, current = 'diagnostic';

  function build() {
    const D = window.HSMIDDLE_DATA, X = window.HSMIDDLE_EXAMS, M = window.HSMIDDLE_EXAM_META, N = window.MID_NOTES;
    const videoId = url => ((url || '').match(/[?&]v=([\w-]{6,})/) || (url || '').match(/youtu\.be\/([\w-]{6,})/) || [])[1];
    const pages = (folder, n) => Array.from({ length: n }, (_, i) => `${BASE}assets/print/${folder}/page-${pad(i + 1)}.png`);
    // 단원 이름은 확인을 거친 유형 목록을 쓴다(diagnostic.html은 28번 단원이 다르게 적혀 있다).
    const unitOf = no => window.HSMIDDLE_QUESTION_TYPE_REGISTRY.types.find(x => x.diagnosticNumber === no).unit;
    const diagnostic = {
      id: 'diagnostic', name: D.exams.diagnostic, pages: pages('diagnostic', 10), video: videoId(D.video), tipName: '풀이 핵심',
      items: D.questions.map(q => ({ no: q[0], answer: q[1], diff: q[2], sem: q[3], area: q[4], type: q[5], unit: unitOf(q[0]), tip: BAD_NOTES.includes(q[0]) ? '' : N.notes[q[0] - 1], t: N.starts[q[0] - 1] }))
    };
    const mocks = ['mock-1', 'mock-2', 'mock-3', 'final'].map(id => {
      const e = X[id];
      return {
        id, name: D.exams[id], pages: pages(e.folder, e.pages), video: videoId(D.videos[id]), tipName: '풀이 길잡이',
        items: e.answers.map((a, i) => {
          const no = i + 1, m = M[id][no], img = (e.answerImages || {})[no];
          return { no, answer: (FIX[id] || {})[no] || a, manual: /수동/.test(a), note: (e.answerNotes || {})[no], img: img && img.replace(/^\.\//, BASE), diff: m.diff, sem: m.sem, area: m.area, unit: m.unit, tip: m.tip, t: m.t };
        })
      };
    });
    ROUNDS = [diagnostic, ...mocks];
    ROUNDS.forEach(r => { r.tab = TAB[r.id]; r.minutes = MINUTES[r.id]; byId[r.id] = r; });
    diagnostic.similar = bundles();
  }
  // 유사문제는 원본 연결이 확인된 문항만 연다(hsmiddle/viewer.html과 같은 조건).
  function bundles() {
    const T = window.HSMIDDLE_QUESTION_TYPE_REGISTRY?.types || [], P = window.HSMIDDLE_SOURCE_PAGE_INDEX?.pages || [], I = window.HSMIDDLE_QUESTION_ITEM_INDEX?.items || [];
    const out = {};
    for (let no = 1; no <= 40; no++) {
      const type = T.find(x => x.diagnosticNumber === no), items = I.filter(x => x.diagnosticNumber === no);
      const list = P.filter(x => x.diagnosticNumber === no).sort((a, b) => a.pageNumber - b.pageNumber);
      if (!type || type.sourceReviewStatus !== 'verified' || type.releaseStatus === 'locked' || !items.length || !list.length || !list.every(x => x.evidenceStatus === 'verified' && x.role !== 'unreviewed')) continue;
      const of = roles => list.filter(x => roles.includes(x.role)).map(x => BASE + x.assetPath.replace(/^hsmiddle\//, ''));
      out[no] = { no, title: type.title, count: items.length, correction: type.sourceCorrectionNote || '', problem: of(['problem']), answer: of(['quick-answer', 'answer-solution']), solution: of(['quick-answer', 'solution', 'answer-solution']) };
    }
    return out;
  }

  // ── 기록 ────────────────────────────────────────────
  const history = r => { const h = store.get('wrong-' + r.id); return Array.isArray(h) ? h : []; };
  const last = r => history(r).at(-1);
  const score = wrong => (40 - wrong.length) * 2.5;
  // hsmiddle 분석지(report.html)와 같은 점수 구간
  function level(s) {
    if (s >= 82.5) return ['챌린지', '고난도 문제에서 풀이 과정을 정리하며 완성도를 높여 주세요.'];
    if (s >= 72.5) return ['에센스', '에센스 이상 과정이 가능합니다. 약한 단원의 풀이를 다시 확인해 주세요.'];
    if (s >= 62.5) return ['어드밴스', `에센스까지 ${72.5 - s}점 더 득점이 필요합니다.`];
    if (s >= 50) return ['프라임', `어드밴스까지 ${62.5 - s}점 더 득점이 필요합니다.`];
    if (s >= 37.5) return ['프라임 컷', `프라임까지 ${50 - s}점 더 득점이 필요합니다.`];
    return ['노력 요함', `프라임 컷까지 ${37.5 - s}점 더 득점이 필요합니다.`];
  }

  // ── 시험지 낱장, 워터마크, 인쇄 ──────────────────────
  const mark = () => (window.LO_GATE.studentName() ? window.LO_GATE.studentName() + ' · ' : '') + '지필드 영재교육';
  const wm = () => `<div class="wm" aria-hidden="true">${`<span>${esc(mark())}</span>`.repeat(15)}</div>`;
  // 진단 시험지 5쪽(20번)은 원본에 ㄱㄴㄷ 표시가 빠져 있어 겹쳐 적는다(hsmiddle/viewer.html과 같은 위치).
  const LABELS = '<svg class="fill" viewBox="0 0 1241 1755" role="img" aria-label="20번: 왼쪽 분수부터 ㄱ, ㄴ, ㄷ"><g fill="#111" stroke="#fff" stroke-width="4" paint-order="stroke" font-size="19" font-weight="800" text-anchor="middle"><text x="836" y="990">ㄱ</text><text x="902" y="990">ㄴ</text><text x="967" y="990">ㄷ</text></g></svg>';
  const leaf = (src, alt, lazy) => `<div class="leaf"><img src="${src}" width="1240" height="1754" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ''}>${src.includes('print/diagnostic/page-05') ? LABELS : ''}${wm()}</div>`;
  const examLeaves = (r, lazy) => r.pages.map((p, i) => leaf(p, `${r.name} ${i + 1}쪽`, lazy && i > 1)).join('');
  const sheetHead = name => `<div class="ph"><h1>${esc(name)}</h1><div class="logos"><b class="lo">LETE-ON</b><img class="gf" src="../elementary/assets/gfield.png" alt="지필드 영재교육"></div></div>`;
  const textSheet = (name, body) => `<div class="text">${sheetHead(name)}${body}<div class="fixed">${wm()}</div></div>`;
  let printing = false;
  async function print(body, name, button) {
    if (printing) return;
    printing = true;
    const label = button && button.textContent, note = document.getElementById('notice');
    if (button) { button.disabled = true; button.textContent = '불러오는 중'; }
    if (note) note.textContent = '';
    try {
      paper.innerHTML = body;
      await Promise.all([...paper.querySelectorAll('img')].map(i => { i.loading = 'eager'; return i.decode(); }));
      const old = document.title; document.title = name; window.print(); document.title = old;
    } catch {
      if (note) note.textContent = '인쇄할 그림을 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 눌러 주세요.';
    } finally {
      printing = false;
      if (button) { button.disabled = false; button.textContent = label; }
    }
  }
  const printExam = (r, b) => print(examLeaves(r), r.name + ' 시험지', b);

  // ── 공통 조각 ───────────────────────────────────────
  const title = (h, p, side = '') => `<div class="title"><div><a class="back" href="#/">‹ 목록으로</a><h1>${esc(h)}</h1>${p ? `<p>${p}</p>` : ''}</div><div class="row">${side}</div></div><p class="notice" id="notice" role="status"></p>`;
  const switcher = (r, view, list = ROUNDS) => `<nav class="steps" style="--n:${list.length}" aria-label="회차 선택">${list.map(x => `<a href="#/${view}/${x.id}"${x === r ? ' aria-current="page"' : ''}><b>${x.tab}</b></a>`).join('')}</nav>`;
  const label = i => i.type || i.unit;
  const answerText = i => i.manual ? '직접 확인' : i.answer;
  const watch = (r, i, extra = '') => i.t != null && r.video ? `<a class="btn" href="#/lecture/${r.id}/${i.no}${extra}" aria-label="${i.no}번 풀이 영상">영상 ${clock(i.t)}</a>` : '';

  // ── 첫 화면 ─────────────────────────────────────────
  const ICON = {
    mark: '<circle cx="12" cy="12" r="9"/><path d="m8.2 12.4 2.7 2.7 5-5.6"/>',
    paper: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    papers: '<path d="M15 3H9a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7z"/><path d="M15 3v4h4M4 8v11a2 2 0 0 0 2 2h9"/>'
  };
  const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
  function next() {
    const open = ROUNDS.find(r => store.get('open-' + r.id) && !last(r));
    if (open) return { id: open.id, say: `풀던 ${open.tab} 시험이 있네요. 다 풀었으면 채점해 볼까요?`, go: [`${open.tab} 채점하기`, `#/check/${open.id}`] };
    const graded = byId[store.get('last')], miss = graded && last(graded)?.wrong || [];
    if (graded && miss.length && !store.get('seen-' + graded.id)) return { id: graded.id, say: '채점을 마쳤네요. 틀린 문제는 풀이 강의로 다시 살펴볼까요?', go: [`${graded.tab} 오답 강의 보기`, `#/lecture/${graded.id}/${miss[0]}/${miss.join(',')}`] };
    const todo = ROUNDS.find(r => !last(r));
    if (!todo) return { id: 'final', say: '다섯 회를 모두 채점했네요. 회차별 기록을 확인해 보세요.', go: ['진단 결과 보기', '#/check/final'] };
    return todo.id === 'diagnostic'
      ? { id: todo.id, say: '40문항 성취도 진단으로 지금 위치를 먼저 확인해 보세요.', go: ['진단 시작하기', '#/exam/diagnostic'] }
      : { id: todo.id, say: '다음 시험에 도전해 볼까요?', go: [`${todo.tab} 시작하기`, `#/exam/${todo.id}`] };
  }
  function card(r) {
    const h = last(r);
    const actions = [['print', '시험지 인쇄'], ['key', '정답표'], ['solve', '풀이'], ...(r.video ? [['lecture', '풀이 강의']] : []), ...(r.similar ? [['similar', '유사문제 골라 인쇄']] : []), ['check', '채점·진단']];
    return `<div class="cardhead"><h3>${esc(r.name)}</h3><strong>${h ? score(h.wrong) + '점' : '100점 만점'}</strong></div>
<div class="round"><a class="cover" href="#/exam/${r.id}" aria-label="${esc(r.name)} 시험지 보기"><img src="${r.pages[0]}" width="1240" height="1754" alt="">${wm()}</a>
<div><p class="meta">40문항 · 문항당 2.5점 · ${r.minutes}분${h ? ` · <b class="red">틀린 문항 ${h.wrong.length}개</b>` : ''}</p>
<a class="btn main big" href="#/exam/${r.id}">타이머 켜고 풀기</a>
<div class="actions">${actions.map(([a, t]) => a === 'print' ? `<button class="btn" data-print="${r.id}">${t}</button>` : `<a class="btn" href="#/${a}/${r.id}">${t}</a>`).join('')}</div>
<p class="notice" id="notice" role="status"></p></div></div>`;
  }
  function home() {
    const h = next();
    if (!store.get('tab')) current = h.id;
    const r = byId[current];
    main.innerHTML = `<section class="hero"><div class="wrap"><div class="txt"><p class="kick">생각하는 황소 중등 선발 대비</p><h1>진단하고, <br>틀린 곳을 채웁니다</h1><div class="say"><p>${esc(h.say)}</p></div><div class="row"><a class="btn main" href="${h.go[1]}">${h.go[0]}</a><button class="btn line" id="pick">회차 고르기</button></div></div>
<div class="stage"><img src="../assets/hello.webp" width="512" height="512" alt="지필드 영재교육 선생님"></div>
<div class="desk" aria-hidden="true"><div class="leaf"><img src="${byId.diagnostic.pages[0]}" width="1240" height="1754" alt=""><svg class="fill" viewBox="0 0 1240 1754"><ellipse cx="92" cy="345" rx="52" ry="36" transform="rotate(-8 92 345)"/><ellipse cx="92" cy="983" rx="52" ry="36" transform="rotate(6 92 983)"/></svg>${wm()}</div></div></div></section>
<nav class="path wrap" aria-label="학습 순서">${ROUNDS.map((x, i) => `<button data-tab="${x.id}"${last(x) ? ' class="ok"' : ''}${x.id === h.id ? ' data-next' : ''}><i>${icon(last(x) ? 'mark' : i ? 'papers' : 'paper')}</i><b>${x.tab}</b><span>${last(x) ? score(last(x).wrong) + '점' : '채점 전'}</span></button>`).join('')}</nav>
<div class="wrap"><section class="block" id="rounds"><h2>모의고사</h2><div class="tabs" role="group" aria-label="회차 선택">${ROUNDS.map(x => `<button class="btn" data-tab="${x.id}" aria-pressed="${x === r}">${x.tab}</button>`).join('')}</div><div class="panel" id="card">${card(r)}</div></section>
<section class="block"><h2>이렇게 공부합니다</h2><ol class="manage"><li><b>시험</b><span>시험지를 인쇄해 적힌 제한시간에 맞춰 풉니다.</span></li><li><b>진단</b><span>맞은 번호를 표시하면 점수와 학기·영역·단원별 결과가 나옵니다.</span></li><li><b>복습</b><span>틀린 문제는 풀이 강의로 보고, 진단 문항은 유사문제를 골라 인쇄합니다.</span></li></ol></section></div>`;
    const choose = (id, scroll) => {
      current = id; store.set('tab', id);
      document.getElementById('card').innerHTML = card(byId[id]);
      main.querySelectorAll('.tabs [data-tab]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === id));
      if (scroll) toRounds();
    };
    const toRounds = () => document.getElementById('rounds').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    main.querySelectorAll('.tabs [data-tab]').forEach(b => { b.onclick = () => choose(b.dataset.tab); });
    main.querySelectorAll('.path [data-tab]').forEach(b => { b.onclick = () => choose(b.dataset.tab, true); });
    document.getElementById('pick').onclick = toRounds;
  }

  // ── 시험 화면과 타이머 ───────────────────────────────
  let endTimer = () => {};
  function exam(r) {
    store.set('open-' + r.id, 1);
    main.innerHTML = title(r.name, `40문항 · 100점 · ${r.minutes}분`, `<button class="btn" data-print="${r.id}">시험지 인쇄</button><a class="btn main" href="#/check/${r.id}">채점·진단 하기</a>`) +
      `<section class="timer" aria-label="시험 타이머"><b id="tclock" role="timer"></b><span id="tstate"></span><div class="row"><button class="btn lit" id="tgo"></button><button class="btn line" id="treset">처음으로</button></div></section><div class="papers">${examLeaves(r, true)}</div>`;
    const $ = id => document.getElementById(id), key = 'timer-' + r.id, end = r.minutes * 60;
    let s = store.get(key) || { base: 0, at: 0 };
    const now = () => Math.min(end, s.base + (s.at ? (Date.now() - s.at) / 1000 : 0));
    const paint = () => {
      const t = now(), left = Math.ceil(end - t);
      if (t >= end && s.at) { s = { base: end, at: 0 }; store.set(key, s); }
      $('tclock').textContent = `${pad(Math.floor(left / 60))}:${pad(left % 60)}`;
      $('tstate').textContent = t >= end ? '시험 끝. 채점하고 진단을 확인하세요.' : s.at ? '시험 중' : t ? '잠시 멈춤' : `${r.minutes}분 타이머`;
      $('tgo').textContent = s.at ? '잠시 멈춤' : t >= end ? '다시 시작' : t ? '이어서' : '시작';
    };
    $('tgo').onclick = () => { s = s.at ? { base: now(), at: 0 } : { base: now() >= end ? 0 : s.base, at: Date.now() }; store.set(key, s); paint(); };
    $('treset').onclick = () => { if (now() > 0 && !confirm('타이머를 처음으로 되돌릴까요?')) return; s = { base: 0, at: 0 }; store.set(key, s); paint(); };
    const id = setInterval(paint, 250); paint();
    endTimer = () => { clearInterval(id); endTimer = () => {}; };
  }

  // ── 정답표와 풀이 ────────────────────────────────────
  const figure = i => `<div class="fig"><img src="${i.img}" alt="${i.no}번 답안 그림" loading="lazy">${wm()}</div>`;
  const keyTable = r => `<ol class="keys">${r.items.map(i => `<li><b>${i.no}</b><span>${esc(answerText(i))}</span></li>`).join('')}</ol>`;
  const keyExtra = r => {
    const list = r.items.filter(i => i.img || i.note);
    return list.length ? `<h2>그림과 식이 있는 답</h2><div class="extras">${list.map(i => `<section><h3>${i.no}번</h3>${i.note ? `<p class="pre">${esc(i.note)}</p>` : ''}${i.img ? figure(i) : ''}</section>`).join('')}</div>` : '';
  };
  const keyNote = r => r.items.some(i => i.manual) ? `<p class="dim">${r.items.filter(i => i.manual).map(i => i.no + '번').join(', ')}은 답이 한 가지 글자로 정해지지 않아 직접 확인하는 문항입니다.</p>` : '';
  function keyView(r) {
    main.innerHTML = title(`${r.name} 정답표`, '40문항', `<button class="btn main" id="pk">정답표 인쇄</button><a class="btn" href="#/check/${r.id}">채점·진단</a>`) + switcher(r, 'key') + `<div class="panel">${keyTable(r)}${keyNote(r)}${keyExtra(r)}</div>`;
    document.getElementById('pk').onclick = ev => print(textSheet(`${r.name} 정답표`, keyTable(r) + keyNote(r) + keyExtra(r)), `${r.name} 정답표`, ev.currentTarget);
  }
  const solveList = (r, screen) => `<ol class="panel ans">${r.items.map(i => `<li><b class="no">${i.no}</b><div><strong>${esc(answerText(i))}</strong><p class="meta">${esc(label(i))} · ${i.sem} · ${i.area} · 난이도 ${i.diff}</p>${i.tip ? `<p class="x">${esc(i.tip)}</p>` : ''}${i.note ? `<p class="pre">${esc(i.note)}</p>` : ''}${i.img ? figure(i) : ''}</div>${screen ? watch(r, i) : ''}</li>`).join('')}</ol>`;
  function solve(r) {
    main.innerHTML = title(`${r.name} 풀이`, `문항별 정답과 ${r.tipName}${r.items.some(i => !i.tip) ? '. 설명이 없는 문항은 풀이 강의로 확인해 주세요.' : ''}`, `<button class="btn main" id="ps">풀이 인쇄</button>${r.video ? `<a class="btn" href="#/lecture/${r.id}">풀이 강의</a>` : ''}`) + switcher(r, 'solve') + solveList(r, true);
    document.getElementById('ps').onclick = ev => print(textSheet(`${r.name} 풀이`, solveList(r)), `${r.name} 풀이`, ev.currentTarget);
  }

  // ── 풀이 강의 ────────────────────────────────────────
  function lecture(r, no, list) {
    main.innerHTML = title(`${r.name} 풀이 강의`, list.length ? `틀린 ${list.length}문항을 이어서 봅니다.` : '번호를 누르면 그 문제 풀이부터 재생합니다.', `<a class="btn" href="#/exam/${r.id}">시험지 보기</a><a class="btn" href="#/check/${r.id}">채점·진단</a>`) + switcher(r, 'lecture', ROUNDS.filter(x => x.video)) +
      `<div class="watch"><div><div class="player" id="player"></div><div class="now" id="now"></div></div><div class="toc" id="toc">${r.items.map(i => `<button data-no="${i.no}"${list.includes(i.no) ? ' class="mine"' : ''}><b>${i.no}</b><span>${esc(label(i))}</span><span>${clock(i.t)}</span></button>`).join('')}</div></div>`;
    const toc = document.getElementById('toc');
    const show = (n, auto) => {
      const i = r.items[n - 1], order = list.includes(n) ? list : r.items.map(x => x.no), after = order[order.indexOf(n) + 1];
      document.getElementById('player').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${r.video}?rel=0&start=${i.t}${auto ? '&autoplay=1' : ''}" title="${esc(r.name)} ${n}번 풀이 강의" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
      document.getElementById('now').innerHTML = `<h2>${n}번 ${esc(label(i))}</h2><details class="key"><summary>${n}번 정답${i.tip ? '과 ' + r.tipName : ''}</summary><b>${esc(answerText(i))}</b>${i.tip ? `<p>${esc(i.tip)}</p>` : ''}${i.note ? `<p class="pre">${esc(i.note)}</p>` : ''}${i.img ? figure(i) : ''}</details><div class="row">${after ? `<button class="btn main" id="after">${list.includes(n) ? '다음 오답' : '다음 문제'} ${after}번</button>` : `<a class="btn main" href="#/check/${r.id}">채점·진단</a>`}${r.similar?.[n] ? `<a class="btn" href="#/similar/${n}">${n}번 유사문제</a>` : ''}<a class="btn" href="https://youtu.be/${r.video}?t=${i.t}" target="_blank" rel="noopener">유튜브에서 열기</a></div>`;
      if (after) document.getElementById('after').onclick = () => show(after, true);
      toc.querySelectorAll('button').forEach(b => +b.dataset.no === n ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    };
    toc.onclick = ev => { const b = ev.target.closest('button'); if (b) show(+b.dataset.no, true); };
    if (list.length) store.set('seen-' + r.id, 1);
    show(no || 1, false);
  }

  // ── 유사문제 ─────────────────────────────────────────
  const picked = new Set();
  function similar(preset) {
    const r = byId.diagnostic, B = r.similar, miss = (last(r)?.wrong || []).filter(n => B[n]);
    picked.clear(); (preset.length ? preset : miss).filter(n => B[n]).forEach(n => picked.add(n));
    main.innerHTML = title('유사문제 골라 인쇄', '성취도 진단 40문항의 유사문제입니다. 실전·최종 회차에는 유사문제가 없습니다.', `<a class="btn" href="#/check/diagnostic">진단 채점하기</a>`) +
      `<div class="panel"><div class="row">${'<button class="btn" id="sall">전체 선택</button>'}${miss.length ? '<button class="btn" id="swrong">오답만</button>' : ''}<button class="btn" id="snone">모두 해제</button></div>
<div class="nums" id="nums">${r.items.map(i => `<button data-no="${i.no}" ${B[i.no] ? '' : 'disabled'} title="${esc(i.type)}">${i.no}</button>`).join('')}</div>
<p class="count" id="count" role="status"></p>
<div class="row"><button class="btn main" data-out="problem">문제 인쇄</button><button class="btn" data-out="answer">정답 인쇄</button><button class="btn" data-out="solution">정답·풀이 인쇄</button></div></div>
<div class="row modes" role="group" aria-label="화면에서 보기"><button class="btn" data-see="problem" aria-pressed="true">문제 보기</button><button class="btn" data-see="solution" aria-pressed="false">정답·풀이 보기</button></div><div id="preview"></div>`;
    const $ = id => document.getElementById(id), chosen = () => [...picked].sort((a, b) => a - b).map(n => B[n]);
    let see = 'problem';
    const group = (b, kind, lazy) => `<section class="bundle"><h2>${b.no}번 유사문제 · ${esc(b.title)}</h2>${kind !== 'problem' && b.correction ? `<p class="fix"><b>원본 풀이 정정</b> ${esc(b.correction)}</p>` : ''}<div class="papers">${b[kind].map((p, i) => leaf(p, `${b.no}번 유사문제 ${kind === 'problem' ? '문제' : '정답·풀이'} ${i + 1}쪽`, lazy)).join('')}</div></section>`;
    const draw = () => {
      const list = chosen();
      $('nums').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', picked.has(+b.dataset.no)));
      $('count').textContent = list.length ? `${list.length}문항 선택 · 유사문제 ${list.reduce((t, b) => t + b.count, 0)}개 · 문제지 ${list.reduce((t, b) => t + b.problem.length, 0)}쪽` : '번호를 눌러 골라 주세요.';
      main.querySelectorAll('[data-out]').forEach(b => { b.disabled = !list.length; });
      $('preview').innerHTML = list.map(b => group(b, see, true)).join('');
    };
    $('nums').onclick = ev => { const b = ev.target.closest('button'); if (!b) return; const n = +b.dataset.no; picked.has(n) ? picked.delete(n) : picked.add(n); draw(); };
    $('sall').onclick = () => { Object.keys(B).forEach(n => picked.add(+n)); draw(); };
    $('snone').onclick = () => { picked.clear(); draw(); };
    if (miss.length) $('swrong').onclick = () => { picked.clear(); miss.forEach(n => picked.add(n)); draw(); };
    main.querySelectorAll('[data-see]').forEach(b => { b.onclick = () => { see = b.dataset.see; main.querySelectorAll('[data-see]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
    // 인쇄는 A4 한 장에 원본 한 쪽. 정정 안내가 있으면 첫 쪽 위에 적는다.
    main.querySelectorAll('[data-out]').forEach(button => {
      button.onclick = () => {
        const kind = button.dataset.out, name = `진단 유사문제 ${{ problem: '문제', answer: '정답', solution: '정답·풀이' }[kind]}`;
        const body = chosen().map(b => b[kind].map((p, i) => `<div class="leaf"><img src="${p}" alt="${b.no}번 ${name} ${i + 1}쪽">${kind !== 'problem' && b.correction && !i ? `<p class="fix on"><b>${b.no}번 원본 풀이 정정</b> ${esc(b.correction)}</p>` : ''}${wm()}</div>`).join('')).join('');
        print(body, name, button);
      };
    });
    draw();
  }

  // ── 채점·진단 ────────────────────────────────────────
  function groups(r, wrong, key, order) {
    const m = new Map();
    r.items.forEach(i => { const k = key(i), g = m.get(k) || { k, total: 0, bad: [] }; g.total++; if (wrong.includes(i.no)) g.bad.push(i.no); m.set(k, g); });
    return [...m.values()].sort(order || ((a, b) => String(a.k).localeCompare(String(b.k), 'ko', { numeric: true })));
  }
  const bars = (name, rows) => `<section><h2>${name}</h2><ul class="areas">${rows.map(g => { const ok = g.total - g.bad.length; return `<li><b>${esc(g.k)}</b><i style="--w:${Math.round(ok / g.total * 100)}%"></i><span>${ok} / ${g.total}</span></li>`; }).join('')}</ul></section>`;
  function report(r, screen) {
    const h = history(r), now = h.at(-1), wrong = now.wrong, s = score(wrong), [name, text] = level(s), before = h.at(-2)?.wrong;
    const miss = r.items.filter(i => wrong.includes(i.no));
    const first = [...miss].sort((a, b) => DIFF.indexOf(a.diff) - DIFF.indexOf(b.diff) || a.no - b.no).slice(0, 5);
    const all = wrong.join(',');
    const row = i => `<li><span class="no">${i.no}</span><div><h3>${esc(label(i))}</h3><p>${i.sem} · ${i.area} · 난이도 ${i.diff} · 정답 ${esc(answerText(i))}</p></div>${screen ? `<div class="row">${watch(r, i, '/' + all)}${r.similar?.[i.no] ? `<a class="btn" href="#/similar/${i.no}">유사문제</a>` : ''}</div>` : ''}</li>`;
    const done = ROUNDS.filter(last);
    return `<dl class="score"><div><dt>점수</dt><dd>${s}<small> / 100점</small></dd></div><div><dt>맞은 문항</dt><dd>${40 - wrong.length}<small> / 40</small></dd></div><div><dt>예상 과정</dt><dd>${name}</dd></div></dl><p class="lead">${text}</p>
${before ? `<p class="dim">지난번 ${score(before)}점. 지난번에도 틀린 문제 · ${wrong.filter(n => before.includes(n)).map(n => n + '번').join(', ') || '없음'}</p>` : ''}
${done.length > 1 ? `<h2>회차별 기록</h2><table class="tb"><thead><tr><th>회차</th><th>점수</th><th>틀린 문항</th></tr></thead><tbody>${done.map(x => `<tr${x === r ? ' class="on"' : ''}><th>${x.tab}</th><td>${score(last(x).wrong)}점</td><td>${last(x).wrong.length}개</td></tr>`).join('')}</tbody></table>` : ''}
${miss.length ? `<h2>먼저 복습할 문제</h2><p class="dim">틀린 문제 중 쉬운 난이도부터 골랐습니다.</p><ol class="wrong">${first.map(row).join('')}</ol>` : '<h2>모든 문항을 맞혔습니다</h2>'}
<div class="cols2">${bars('학기별 결과', groups(r, wrong, i => i.sem))}${bars('영역별 결과', groups(r, wrong, i => i.area))}${bars('난이도별 결과', groups(r, wrong, i => i.diff, (a, b) => DIFF.indexOf(a.k) - DIFF.indexOf(b.k)))}</div>
<h2>단원별 결과</h2><table class="tb"><thead><tr><th>단원</th><th>맞음</th><th>틀린 번호</th></tr></thead><tbody>${groups(r, wrong, i => `${i.sem} ${i.unit}`).map(g => `<tr><th>${esc(g.k)}</th><td>${g.total - g.bad.length} / ${g.total}</td><td>${g.bad.join(', ') || '-'}</td></tr>`).join('')}</tbody></table>
${miss.length ? `<h2>틀린 문제 전체</h2><ol class="wrong">${miss.map(row).join('')}</ol>` : ''}`;
  }
  let mode = 'mark';
  function check(r) {
    const saved = last(r), wrong = new Set(saved ? saved.wrong : r.items.map(i => i.no));
    const typed = r.id === 'diagnostic' && mode === 'type', answers = typed ? store.get('answers-' + r.id) || {} : {};
    main.innerHTML = title(`${r.name} 채점·진단`, typed ? '답을 적고 채점하세요. 비어 있거나 다른 답은 오답으로 처리합니다.' : '정답과 비교해 맞은 문제만 체크하세요. 체크하지 않은 문제는 오답으로 처리합니다.', `<a class="btn" href="#/exam/${r.id}">시험지 보기</a><a class="btn" href="#/key/${r.id}">정답표</a>`) + switcher(r, 'check') +
      `<div class="panel">${r.id === 'diagnostic' ? `<div class="row modes" role="group" aria-label="채점 방법"><button class="btn" data-mode="mark" aria-pressed="${!typed}">맞은 번호 체크</button><button class="btn" data-mode="type" aria-pressed="${typed}">답 입력</button></div>` : ''}
${typed ? `<p class="dim">분수는 9/20, 답이 여러 개면 쉼표로, 시각은 오전 9시 30분 10초처럼 적어 주세요.</p><div class="inputs" id="inputs">${r.items.map(i => `<label><span>${i.no}</span><input data-no="${i.no}" autocomplete="off" autocapitalize="off" value="${esc(answers[i.no] || '')}"></label>`).join('')}</div>` : `<div class="check" id="grid">${r.items.map(i => `<button data-no="${i.no}"></button>`).join('')}</div>`}
<p class="count" id="count" role="status"></p><div class="row"><button class="btn" id="reset">모두 지우기</button><button class="btn main" id="go">채점하기</button></div></div><section class="panel" id="report" hidden></section>`;
    const $ = id => document.getElementById(id);
    const count = () => {
      if (typed) { const n = [...main.querySelectorAll('#inputs input')].filter(x => x.value.trim()).length; $('count').textContent = `답을 적은 문항 ${n} / 40`; return; }
      $('grid').querySelectorAll('button').forEach(b => {
        const n = +b.dataset.no, ok = !wrong.has(n);
        b.innerHTML = `<b>${n}</b><i aria-hidden="true">${ok ? '✓' : saved ? '×' : ''}</i>`;
        b.setAttribute('aria-pressed', ok); b.setAttribute('aria-label', `${n}번 ${ok ? '맞음' : '오답'}`);
      });
      $('count').textContent = `맞은 문제 ${40 - wrong.size}개 · 오답 ${wrong.size}개 · 예상 점수 ${score([...wrong])}점`;
    };
    const draw = () => {
      const list = last(r).wrong;
      $('report').hidden = false;
      $('report').innerHTML = report(r, true) + `<div class="row end"><button class="btn main" id="pr">진단지 인쇄</button>${list.length ? `<a class="btn" href="#/lecture/${r.id}/${list[0]}/${list.join(',')}">오답 풀이 강의</a>` : ''}${list.length && r.similar ? `<a class="btn" href="#/similar/${list.join(',')}">오답 유사문제 인쇄</a>` : ''}</div>`;
      $('pr').onclick = ev => print(textSheet(`${r.name} 진단지`, report(r)), `${r.name} 진단지`, ev.currentTarget);
    };
    const grade = list => {
      const h = [...history(r).slice(-2), { wrong: list, at: Date.now() }];
      if (!store.set('wrong-' + r.id, h)) { $('notice').textContent = '이 브라우저에서는 기록을 저장할 수 없습니다.'; return; }
      store.set('last', r.id); store.set('seen-' + r.id, 0); check(r); document.getElementById('report').scrollIntoView({ block: 'start' });
    };
    main.querySelectorAll('[data-mode]').forEach(b => { b.onclick = () => { mode = b.dataset.mode; check(r); }; });
    if (typed) {
      $('inputs').oninput = () => { store.set('answers-' + r.id, Object.fromEntries([...main.querySelectorAll('#inputs input')].map(x => [x.dataset.no, x.value]))); count(); $('report').hidden = true; };
      $('reset').onclick = () => { if (!confirm('적은 답을 모두 지울까요?')) return; store.set('answers-' + r.id, {}); check(r); };
      $('go').onclick = () => {
        const values = [...main.querySelectorAll('#inputs input')].map(x => x.value);
        if (!values.some(v => v.trim())) { $('notice').textContent = '답을 하나 이상 적어 주세요.'; $('notice').scrollIntoView({ block: 'center' }); return; }
        grade(window.HSMIDDLE_DATA.questions.filter((q, i) => !window.HSMIDDLE_GRADING.isCorrect(q, values[i])).map(q => q[0]));
      };
    } else {
      $('grid').onclick = ev => { const b = ev.target.closest('button'); if (!b) return; const n = +b.dataset.no; wrong.has(n) ? wrong.delete(n) : wrong.add(n); count(); $('report').hidden = true; };
      $('reset').onclick = () => { r.items.forEach(i => wrong.add(i.no)); count(); $('report').hidden = true; };
      $('go').onclick = () => { if (wrong.size === 40 && !confirm('맞은 문제를 체크하지 않았습니다. 0점으로 채점할까요?')) return; grade([...wrong].sort((a, b) => a - b)); };
    }
    count(); if (saved) draw();
  }

  // ── 길 찾기 ─────────────────────────────────────────
  main.addEventListener('click', ev => { const b = ev.target.closest('[data-print]'); if (b) printExam(byId[b.dataset.print], b); });
  function route() {
    const [, view = '', a, b, c] = location.hash.split('/');
    const nums = s => [...new Set((s || '').split(',').map(Number).filter(n => Number.isInteger(n) && n >= 1 && n <= 40))];
    const r = byId[a];
    if (r) current = r.id;
    endTimer(); paper.innerHTML = '';
    let shown = 'home';
    if (view === 'similar') { current = 'diagnostic'; shown = view; similar(nums(a)); }
    else if (view === 'lecture') { shown = view; const x = r || (byId[current].video ? byId[current] : byId.diagnostic); lecture(x, nums(b)[0], nums(c)); }
    else if (r && view === 'exam') { shown = view; exam(r); }
    else if (r && view === 'key') { shown = view; keyView(r); }
    else if (r && view === 'solve') { shown = view; solve(r); }
    else if (r && view === 'check') { shown = view; check(r); }
    else home();
    main.className = shown === 'home' ? 'home' : 'wrap';
    document.querySelectorAll('#nav a').forEach(x => x.dataset.nav === (shown === 'lecture' || shown === 'similar' ? shown : 'home') ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
    scrollTo(0, 0);
  }
  // 승인받은 학생에게만 화면을 그린다(../assets/gate.js).
  window.LO_GATE.ready(() => {
    build();
    current = byId[store.get('tab')] ? store.get('tab') : 'diagnostic';
    addEventListener('hashchange', () => { route(); main.focus({ preventScroll: true }); });
    route();
  });
})();
