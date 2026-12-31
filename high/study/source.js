'use strict';
// 학습 도우미 자료 공급. 암호화한 회차 파일을 승인 뒤에 받은 열쇠로 이 브라우저에서만 풀어 app.js에 넘긴다.
// 오답 번호는 채점·진단 화면이 이 기기에 남긴 기록(lo-high-v1:<학생>)에서 읽는다.
(() => {
  const SB = 'https://fgahqumaldheqettmvqg.supabase.co';
  const PUB = 'sb_publishable_OsjJG92BLMaZrc2jTClt0g_ecdTtf_I';   // assets/gate.js와 같은 공개용 키
  const ROUNDS = ['r01'];
  let job = null;

  async function read() {
    await new Promise(done => window.LO_GATE.ready(done));
    const reply = await fetch(SB + '/rest/v1/rpc/lo_course_key', { method: 'POST', cache: 'no-store', headers: { apikey: PUB, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_token: localStorage.getItem('lo-session') || '', p_course: 'high' }) });
    const body = await reply.json();
    if (!reply.ok || !body?.ok || !body.key) throw new Error('key');
    const key = await crypto.subtle.importKey('raw', Uint8Array.from(atob(body.key), c => c.charCodeAt(0)), 'AES-GCM', false, ['decrypt']);
    const rounds = [];
    for (const id of ROUNDS) {
      const r = await fetch('data/' + id + '.bin', { cache: 'no-cache' });
      if (!r.ok) throw new Error('net');
      const bytes = await r.arrayBuffer();
      const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(bytes, 0, 12) }, key, new Uint8Array(bytes, 12));
      rounds.push({ id, ...JSON.parse(new TextDecoder().decode(plain)) });
    }
    const name = window.LO_GATE.studentName();
    document.getElementById('study-wm').innerHTML = Array.from({ length: 10 }, () => '<span></span>').join('');
    document.querySelectorAll('#study-wm span').forEach(s => { s.textContent = (name ? name + ' · ' : '') + '지필드 영재교육'; });
    return { name, rounds };
  }

  const entry = (round, item) => ({ id: round.examId + ':' + item.number, examId: round.examId, version: round.version, title: round.title, scope: round.scope, original: { number: item.number, unit: item.unit } });

  function wrongNumbers(name, id) {
    try {
      const list = JSON.parse(localStorage.getItem('lo-high-v1:' + name))?.[id]?.history?.at(-1)?.wrong;
      return Array.isArray(list) ? list : [];
    } catch { return []; }
  }

  globalThis.LETE_STUDY_SOURCE = async (attempt, wanted) => {
    job ||= read().catch(e => { job = null; throw e; });
    const { name, rounds } = await job;
    if (wanted) {
      const round = rounds.find(r => r.examId === wanted.examId), item = round?.items.find(x => x.number === wanted.original.number);
      if (!item) throw new Error('missing');
      return { family: { id: round.examId + ':' + item.number, examId: round.examId, version: round.version, title: round.title, original: item.original, twin: item.twin, transfer: item.transfer } };
    }
    if (attempt) {
      const round = rounds.find(r => r.id === attempt);
      const wrong = round ? wrongNumbers(name, attempt) : [];
      const exams = round ? round.items.filter(x => wrong.includes(x.number)).map(x => entry(round, x)) : [];
      return { sessionKey: name, exams, review: { title: (round ? round.title + ' · ' : '') + '틀린 문제', count: wrong.length, unavailable: [] } };
    }
    return { sessionKey: name, exams: rounds.flatMap(r => r.items.map(x => entry(r, x))) };
  };
})();
