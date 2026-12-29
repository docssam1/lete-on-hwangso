/* 화면 파일은 app.bin 에 암호화되어 있다. 승인받은 학생만 서버에서 열쇠를 받아 이 브라우저에서 푼다. */
(function () {
  'use strict'
  const SB = 'https://fgahqumaldheqettmvqg.supabase.co', PUB = 'sb_publishable_OsjJG92BLMaZrc2jTClt0g_ecdTtf_I'
  const REF = /(<(?:script|link)\b[^>]*?\s(?:src|href)=")(?:\.\/)?([A-Za-z0-9_-][A-Za-z0-9._-]*\.(?:js|css))(?:\?[^"]*)?(")/g

  function fail(text) {
    document.getElementById('msg').textContent = text
    const again = document.createElement('button'); again.type = 'button'; again.textContent = '다시 시도'; again.onclick = () => location.reload()
    const home = document.createElement('a'); home.href = '../../'; home.textContent = '첫 화면으로'
    document.getElementById('box').append(again, home)
  }

  async function start() {
    const r = await fetch(SB + '/rest/v1/rpc/lo_course_key', { method: 'POST', cache: 'no-store', headers: { apikey: PUB, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_token: localStorage.getItem('lo-session') || '', p_course: 'adv' }) })
    const got = await r.json()
    if (!r.ok || !got.ok || !got.key) throw new Error('key')
    const bin = new Uint8Array(await (await fetch('app.bin', { cache: 'no-cache' })).arrayBuffer())
    const key = await crypto.subtle.importKey('raw', Uint8Array.from(atob(got.key), c => c.charCodeAt(0)), 'AES-GCM', false, ['decrypt'])
    const zipped = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bin.slice(0, 12) }, key, bin.slice(12))
    const files = JSON.parse(await new Response(new Blob([zipped]).stream().pipeThrough(new DecompressionStream('gzip'))).text())
    const assets = new URL('assets/', location.href).href
    const urls = {}
    const url = name => {
      if (!(name in files)) throw new Error('missing ' + name)
      return urls[name] || (urls[name] = URL.createObjectURL(new Blob([files[name].split('__ASSETS__').join(assets)], { type: name.endsWith('.css') ? 'text/css;charset=utf-8' : 'text/javascript;charset=utf-8' })))
    }
    const html = files['index.html'].replace(REF, (all, head, name, tail) => head + url(name) + tail)
    document.open(); document.write(html); document.close()
  }

  window.LO_GATE.ready(() => start().catch(() => fail('자료를 열지 못했습니다. 잠시 뒤에 다시 해 주세요. 계속 안 되면 독쌤에게 알려 주세요.')))
})()
