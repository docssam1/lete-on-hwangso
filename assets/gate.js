/* 새 사이트 전용 승인 확인. 원래 아카이브의 승인과는 별개다.
   <script src="../assets/gate.js" data-course="t42i t42s"></script>   여러 과정을 적으면 하나라도 승인된 학생이 들어온다.
   정적 사이트라 파일 자체를 숨기지는 못하는 화면 잠금이다. */
(function (root) {
  'use strict'
  const SB = 'https://fgahqumaldheqettmvqg.supabase.co'
  const KEY = 'sb_publishable_OsjJG92BLMaZrc2jTClt0g_ecdTtf_I'   // 공개용 키. 승인 판단은 서버가 한다.
  const STORE = 'lo-session'
  const courses = document.currentScript.dataset.course.split(' ')
  let mine = []
  const HOME = new URL('../', document.currentScript.src).href
  const waiting = []
  let name = '', open = false

  document.documentElement.classList.add('lo-pending')
  const style = document.createElement('style')
  style.textContent = 'html.lo-pending body>:not(#loGate){display:none!important}' +
    '#loGate{position:fixed;inset:0;z-index:99999;overflow:auto;display:grid;place-items:center;padding:20px;background:#153a2f;font:500 15px/1.6 "Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;word-break:keep-all}' +
    '#loGate[hidden]{display:none}' +
    '#loGate .card{width:min(100%,380px);padding:26px;border-radius:14px;background:#fbfbf9;color:#17211d}' +
    '#loGate h1{font-size:20px;margin:0 0 6px}#loGate p{margin:0 0 12px;color:#56615c}' +
    '#loGate label{display:block;margin:10px 0;font-weight:700}' +
    '#loGate input{display:block;width:100%;box-sizing:border-box;min-height:46px;padding:9px 10px;border:1px solid #d6dbd8;border-radius:8px;font:inherit;font-size:16px}' +
    '#loGate button,#loGate a{box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:100%;min-height:46px;margin-top:10px;border-radius:8px;border:1px solid #d6dbd8;background:#fff;color:#17211d;font:inherit;font-weight:750;text-decoration:none;cursor:pointer}' +
    '#loGate button.main{background:#1d6a50;border-color:#1d6a50;color:#fff}#loGate button:disabled{opacity:.5}' +
    '#loGate .err{color:#a3261d;font-weight:700}#loGate :focus-visible{outline:3px solid #e0a100;outline-offset:2px}' +
    '#loGate .spin{width:40px;height:40px;margin:0 0 14px;border:5px solid #d6dbd8;border-top-color:#1d6a50;border-radius:50%;animation:lo-spin .9s linear infinite}' +
    '@keyframes lo-spin{to{transform:rotate(1turn)}}@media(prefers-reduced-motion:reduce){#loGate .spin{animation-duration:3s}}'
  document.head.appendChild(style)

  // 문제 자료(defer 스크립트)가 다 읽히기 전에는 '불러오는 중' 화면을 덮어 둔다.
  const SPIN = '<div class="spin" aria-hidden="true"></div>'
  let parsed = document.readyState === 'complete'
  if (!parsed) document.addEventListener('DOMContentLoaded', () => { parsed = true; if (open) box().hidden = true }, { once: true })

  const read = () => { try { return localStorage.getItem(STORE) || '' } catch (e) { return '' } }
  const write = token => { try { token ? localStorage.setItem(STORE, token) : localStorage.removeItem(STORE) } catch (e) {} }

  async function rpc(fn, body) {
    const r = await fetch(SB + '/rest/v1/rpc/' + fn, { method: 'POST', cache: 'no-store', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    if (!r.ok) throw new Error('server')
    return r.json()
  }

  function box() {
    let g = document.getElementById('loGate')
    if (!g) {
      g = document.createElement('section')
      g.id = 'loGate'
      g.setAttribute('aria-live', 'polite')
      ;(document.body || document.documentElement).appendChild(g)
    }
    g.hidden = false
    return g
  }
  function card(html) {
    const g = box()
    g.innerHTML = '<div class="card">' + html + '<a href="' + HOME + '">첫 화면으로</a></div>'
    return g
  }

  function allow(who) {
    name = who
    open = true
    if (parsed) box().hidden = true
    else card(SPIN + '<h1>불러오는 중입니다</h1><p>자료가 많으면 몇 분 걸릴 수 있습니다. 창을 닫지 말고 기다려 주세요.</p>')
    document.documentElement.classList.remove('lo-pending')
    waiting.splice(0).forEach(fn => fn())
  }

  function form(message) {
    const g = card('<h1>승인받은 학생만 열립니다</h1><p>승인번호가 없으면 독쌤에게 요청하세요.</p><form><label>학생 이름<input name="who" maxlength="80" autocomplete="name" required></label><label>승인번호<input name="code" type="password" maxlength="40" autocomplete="off" autocapitalize="characters" required></label><p class="err"></p><button class="main">들어가기</button></form>')
    const f = g.querySelector('form'), err = f.querySelector('.err')
    err.textContent = message || ''
    f.onsubmit = async e => {
      e.preventDefault()
      const button = f.querySelector('button')
      button.disabled = true
      err.textContent = ''
      try {
        const r = await rpc('lo_login', { p_name: f.who.value, p_code: f.code.value })
        if (!r.ok) {
          err.textContent = r.error === 'too_many' ? '여러 번 틀렸습니다. 15분 뒤에 다시 해 주세요.' : '이름 또는 승인번호가 맞지 않습니다.'
          return
        }
        write(r.token)
        mine = courses.filter(c => r.courses.indexOf(c) >= 0)
        if (mine.length) allow(r.name)
        else locked(r.name)
      } catch (x) {
        err.textContent = '서버에 연결하지 못했습니다. 잠시 뒤에 다시 해 주세요.'
      } finally {
        button.disabled = false
      }
    }
  }

  function locked(who) {
    const g = card('<h1>아직 열리지 않았습니다</h1><p class="who"></p><button type="button" class="main" data-again>다시 확인</button><button type="button" data-out>다른 이름으로 들어가기</button>')
    g.querySelector('.who').textContent = who + ' 학생은 이 과정 승인이 없습니다. 독쌤에게 요청하세요.'
    g.querySelector('[data-again]').onclick = check
    g.querySelector('[data-out]').onclick = () => { write(''); form() }
  }

  async function check() {
    const token = read()
    if (!token) return form()
    card(SPIN + '<h1>승인 확인 중</h1>')
    try {
      const all = await Promise.all(courses.map(c => rpc('lo_check', { p_token: token, p_course: c })))
      mine = courses.filter((c, i) => all[i].ok)
      if (mine.length) return allow(all.find(r => r.ok).name)
      const r = all.find(r => r.error === 'course')
      if (r) return locked(r.name)
      write('')
      form('다시 들어와 주세요.')
    } catch (x) {
      card('<h1>서버에 연결하지 못했습니다</h1><p>인터넷 연결을 확인해 주세요.</p><button type="button" class="main" data-again>다시 시도</button>').querySelector('[data-again]').onclick = check
    }
  }

  async function courseKey(course) {
    if (!open || !mine.includes(course)) throw Error('course')
    const result = await rpc('lo_course_key', { p_token: read(), p_course: course })
    if (!result.ok || !result.key) throw Error('course')
    return result.key
  }
  root.LO_GATE = { courseKey, studentName: () => name, has: c => mine.indexOf(c) >= 0, ready: fn => { open ? fn() : waiting.push(fn) } }
  // 자료가 큰 페이지도 입장 화면은 바로 띄운다(문서를 다 읽기를 기다리지 않는다).
  check()
})(window)
