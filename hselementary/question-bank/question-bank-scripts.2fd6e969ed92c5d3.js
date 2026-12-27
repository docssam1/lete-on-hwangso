
try {
(() => {
  "use strict";

  const STORAGE_KEY = "hselementary-bank-access-v1";
  const PAIRS = [4, 5, 6].flatMap(grade => [1, 2].map(term => ({ grade, term })));
  const permissionKey = ({ grade, term }) => `hselementary:grade:${grade}:term:${term}`;
  const normalize = value => String(value || "").trim().toUpperCase();
  const bytesToHex = bytes => Array.from(new Uint8Array(bytes), value => value.toString(16).padStart(2, "0")).join("");

  function permissionsFromSession() {
    const session = window.HSELEMENTARY_SESSION || window.GFIELD_SESSION || (() => {
      try { return JSON.parse(localStorage.getItem("gfield-session") || localStorage.getItem("hse-session") || "null"); }
      catch { return null; }
    })();
    const values = session?.permissions ?? session?.permission ?? session?.claims?.permissions;
    if (Array.isArray(values)) return values.map(String);
    if (values && typeof values === "object") return Object.entries(values).filter(([, enabled]) => enabled === true).map(([key]) => key);
    return [];
  }

  function storedPermissions() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null");
      const permissions = window.GFIELD_CONFIG?.access?.[saved?.hash];
      return Array.isArray(permissions) ? permissions.map(String) : [];
    } catch { return []; }
  }

  function pairsForPermissions(permissions = []) {
    const granted = new Set(permissions);
    return PAIRS.filter(pair => granted.has(permissionKey(pair)));
  }

  function approvalEnforced() {
    return window.GFIELD_CONFIG?.meta?.elementaryApprovalEnforced === true;
  }

  function allowedPairs() {
    return approvalEnforced()
      ? pairsForPermissions([...permissionsFromSession(), ...storedPermissions()])
      : PAIRS;
  }

  function announce(message, isError = true) {
    const target = document.getElementById("bankAccessMessage");
    if (!target) return;
    target.textContent = message;
    target.dataset.state = isError ? "error" : "success";
  }

  function showGate() {
    const gate = document.getElementById("bankAccessGate");
    if (!gate) return;
    gate.hidden = false;
    const app = document.querySelector(".app-shell");
    if (app) {
      app.inert = true;
      app.setAttribute("aria-hidden", "true");
    }
    document.getElementById("bankAccessCode")?.focus();
  }

  function hideGate() {
    const gate = document.getElementById("bankAccessGate");
    if (gate) gate.hidden = true;
    const app = document.querySelector(".app-shell");
    if (app) {
      app.inert = false;
      app.removeAttribute("aria-hidden");
    }
  }

  async function lookupCode(code) {
    const config = window.GFIELD_CONFIG;
    if (!config?.meta?.salt || !config?.access || typeof crypto?.subtle?.digest !== "function") return null;
    const input = new TextEncoder().encode(`${config.meta.salt}:${normalize(code)}`);
    const digest = await crypto.subtle.digest("SHA-256", input);
    const hash = bytesToHex(digest);
    const permissions = config.access[hash];
    return Array.isArray(permissions) ? { hash, permissions } : null;
  }

  const api = {
    permissionKey,
    allowedPairs,
    canAccess(grade, term) {
      return allowedPairs().some(pair => pair.grade === Number(grade) && pair.term === Number(term));
    },
    firstAllowedPair() { return allowedPairs()[0] || null; },
    refresh() {
      if (!approvalEnforced() || allowedPairs().length) hideGate();
      else showGate();
    }
  };
  window.HSE_BANK_ACCESS = api;

  document.getElementById("bankAccessForm")?.addEventListener("submit", async event => {
    event.preventDefault();
    const button = event.currentTarget.querySelector("button[type=submit]");
    const code = document.getElementById("bankAccessCode").value;
    if (button) button.disabled = true;
    try {
      const matched = await lookupCode(code);
      const approved = pairsForPermissions(matched?.permissions || []);
      if (!approved.length) {
        announce(matched ? "이 승인번호에는 초등 문제은행 학년·학기 권한이 없습니다." : "승인번호를 확인해 주세요.");
        return;
      }
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ hash: matched.hash }));
      announce(`${approved.length}개 학년·학기 승인 확인`, false);
      hideGate();
      document.dispatchEvent(new CustomEvent("hse-bank-access-ready"));
    } catch (error) {
      announce("승인을 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      if (button) button.disabled = false;
    }
  });

  document.getElementById("bankAccessForm")?.addEventListener("keydown", event => {
    if (event.key !== "Tab") return;
    const controls = [...event.currentTarget.querySelectorAll("input:not([disabled]), button:not([disabled])")];
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  });

  api.refresh();
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  const compactUnits = {
    "㎢": "km²",
    "㎡": "m²",
    "㎠": "cm²",
    "㎟": "mm²",
    "㎦": "km³",
    "㎥": "m³",
    "㎤": "cm³",
    "㎣": "mm³"
  };
  const fractionToken = "(?:\\([^()\\n]{1,80}\\)|\\{[^{}\\n]{1,80}\\}|\\d+|□|[A-Za-z가-힣])";
  const notationPattern = new RegExp(`(${fractionToken})\\s*\\/\\s*(${fractionToken})|((?:km|cm|mm|m)(?:\\^?([23])|([²³])))`, "g");
  const normalizeMathText = value => String(value).replace(/[㎢㎡㎠㎟㎦㎥㎤㎣]/g, character => compactUnits[character]);
  const unwrapFractionTerm = value => (/^[({].*[)}]$/.test(value) ? value.slice(1, -1) : value);

  // 2026-11-29: "(1) 5300 / (2) 6800"처럼 앞뒤를 띄운 " / " 다음에 (1)·(2) 같은 번호가 오면 여러 칸 답의 구분 표시다(분수가 아니다).
  function isListSeparator(match) {
    return /\s\/\s/.test(match[0]) && /^\(\d{1,2}\)$/.test(match[2] || "");
  }

  function isJoinedIdentifier(text, match) {
    const previous = text[match.index - 1] || "";
    const suffix = text.slice(match.index + match[0].length);
    if (/^(?:km|cm|mm|m)\s*\/\s*(?:s|h|min)$/.test(match[0])) return true;
    if (previous === "/" || suffix.startsWith("/")) return true;
    if (/[A-Za-z0-9_]/.test(previous)) return true;
    if (!/^[A-Za-z0-9_]/.test(suffix)) return false;
    return !/^(?:km|cm|mm|m|kg|g|L)(?![A-Za-z0-9_])/.test(suffix);
  }

  function tokenize(source, depth = 0) {
    const text = normalizeMathText(source);
    const matches = [...text.matchAll(notationPattern)].filter(match => {
      if (!match[1]) return true;
      if (depth >= 3 || Number(match[2]) === 0) return false;
      if (isListSeparator(match)) return false;
      return !isJoinedIdentifier(text, match);
    });
    if (!matches.length) return [{ type: "text", value: text }];

    const tokens = [];
    let cursor = 0;
    matches.forEach(match => {
      if (match.index > cursor) tokens.push({ type: "text", value: text.slice(cursor, match.index) });
      if (match[1]) {
        tokens.push({
          type: "fraction",
          numerator: tokenize(unwrapFractionTerm(match[1]), depth + 1),
          denominator: tokenize(unwrapFractionTerm(match[2]), depth + 1)
        });
      } else {
        tokens.push({
          type: "power",
          base: match[3].replace(/(?:\^?[23]|[²³])$/, ""),
          power: match[4] || (match[5] === "²" ? "2" : "3")
        });
      }
      cursor = match.index + match[0].length;
    });
    if (cursor < text.length) tokens.push({ type: "text", value: text.slice(cursor) });
    if (depth) return tokens;
    const combined = [];
    tokens.forEach(token => {
      const previous = combined[combined.length - 1];
      if (token.type === "fraction" && previous?.type === "text") {
        const whole = previous.value.match(/(\d+)\s+$/);
        if (whole) {
          previous.value = previous.value.slice(0, whole.index);
          if (!previous.value) combined.pop();
          combined.push({ type: "mixed", whole: whole[1], fraction: token });
          return;
        }
      }
      combined.push(token);
    });
    return combined;
  }

  function spokenText(tokens) {
    return tokens.map(token => {
      if (token.type === "text") return token.value;
      if (token.type === "power") return `${token.base} ${token.power === "2" ? "제곱" : "세제곱"}`;
      if (token.type === "mixed") return mixedAria(token);
      return fractionAria(token);
    }).join("").replace(/\s+/g, " ").trim();
  }

  function fractionAria(token) {
    const numerator = spokenText(token.numerator);
    const denominator = spokenText(token.denominator);
    const nested = [...token.numerator, ...token.denominator].some(part => part.type === "fraction");
    return nested ? `분자는 ${numerator}, 분모는 ${denominator}인 분수` : `${denominator}분의 ${numerator}`;
  }

  function mixedAria(token) {
    return `${token.whole}와 ${fractionAria(token.fraction)}`;
  }

  window.HSE_MATH_NOTATION = { fractionAria, mixedAria, normalizeMathText, spokenText, tokenize };
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
/* 문제 글의 분수·대분수·단위(제곱) 표기를 화면용 마크업으로 바꾼다.
   문제은행(app.js)과 HS Advisor(advisor/app.js)가 같은 함수를 써서 같은 모양이 나오게 한다.
   math-notation.js 다음에 불러온다. */
(() => {
  const mathNotation = window.HSE_MATH_NOTATION;
  if (!mathNotation) throw new Error("math-notation.js를 먼저 불러와야 합니다.");

  function render(markup) {
    const template = document.createElement("template");
    template.innerHTML = String(markup ?? "");
    function appendMathTokens(target, tokens) {
      tokens.forEach(token => {
        if (token.type === "text") {
          target.append(token.value);
        } else if (token.type === "fraction") {
          const fraction = document.createElement("span");
          fraction.className = "math-fraction";
          fraction.setAttribute("role", "img");
          fraction.setAttribute("aria-label", mathNotation.fractionAria(token));
          const numerator = document.createElement("span");
          const denominator = document.createElement("span");
          appendMathTokens(numerator, token.numerator);
          appendMathTokens(denominator, token.denominator);
          fraction.append(numerator, denominator);
          target.append(fraction);
        } else if (token.type === "mixed") {
          const mixed = document.createElement("span");
          mixed.className = "math-mixed-number";
          mixed.setAttribute("role", "img");
          mixed.setAttribute("aria-label", mathNotation.mixedAria(token));
          const whole = document.createElement("span");
          whole.textContent = token.whole;
          mixed.append(whole);
          appendMathTokens(mixed, [token.fraction]);
          target.append(mixed);
        } else {
          const unit = document.createElement("span");
          unit.className = "math-unit";
          unit.setAttribute("aria-label", `${token.base} ${token.power === "2" ? "제곱" : "세제곱"}`);
          unit.append(token.base);
          const power = document.createElement("sup");
          power.textContent = token.power;
          unit.append(power);
          target.append(unit);
        }
      });
    }

    const walker = document.createTreeWalker(template.content, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach(node => {
      const parent = node.parentElement;
      if (parent?.closest("svg, script, style, code, .math-fraction, .math-unit, [data-math-raw]")) return;
      const tokens = mathNotation.tokenize(node.nodeValue);
      if (tokens.length === 1 && tokens[0].type === "text" && tokens[0].value === node.nodeValue) return;
      const fragment = document.createDocumentFragment();
      appendMathTokens(fragment, tokens);
      node.replaceWith(fragment);
    });

    template.content.querySelectorAll("svg text").forEach(text => {
      if (text.children.length) return;
      const normalized = mathNotation.normalizeMathText(text.textContent).replace(/(km|cm|mm|m)\^([23])/g, "$1$2");
      const matches = [...normalized.matchAll(/(km|cm|mm|m)([²³]|[23])(?!\d)/g)];
      if (!matches.length) return;
      const fragment = document.createDocumentFragment();
      let cursor = 0;
      matches.forEach(match => {
        fragment.append(normalized.slice(cursor, match.index), match[1]);
        const power = document.createElementNS("http://www.w3.org/2000/svg", "tspan");
        power.setAttribute("baseline-shift", "super");
        power.setAttribute("font-size", "70%");
        power.textContent = match[2] === "²" || match[2] === "2" ? "2" : "3";
        fragment.append(power);
        cursor = match.index + match[0].length;
      });
      fragment.append(normalized.slice(cursor));
      text.replaceChildren(fragment);
    });
    return template.innerHTML;
  }

  window.HSE_MATH_RENDER = { render };
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
/* 문항 그림 공용 도구 — 각 표시(각호 + 숫자)를 규칙대로 그린다.
   기준: GEOMETRY_VALIDATION.md 「각도 표시」, 스킬 gfield-textbook-design 2·4-3절.
   - 각호는 언제나 꼭짓점을 중심으로 두 변 사이에 그린다(뒤집힌 호가 나올 수 없게 방향을 한 가지로 고정).
   - 숫자·㉠은 그 각의 안쪽(이등분 방향)에서 두 변과 닿지 않는 가장 가까운 자리에 둔다.
     각이 좁으면 숫자가 변 사이에 들어갈 때까지 바깥으로 밀고, 호도 숫자 바로 밑으로 따라간다.
   - 글자는 stroke="none"·굵기 400으로 직접 적어, 그림 맨 위에 stroke가 걸려 있어도 번지지 않는다.
   - 표시마다 꼭짓점·시작 방향·끝 방향을 data-angle에 남긴다(figure-rules-audit.js의 A 검사).
   좌표: v = 화면 좌표 [x, y]. 방향 = 도(°), 오른쪽이 0, 반시계 방향이 +(수학 좌표). from → to 는 반시계 방향. */
(() => {
  "use strict";
  const INK = "#222";
  const rad = degrees => degrees * Math.PI / 180;
  const norm = degrees => ((degrees % 360) + 360) % 360;
  const fmt = value => String(Math.round(value * 10) / 10);
  const point = (v, radius, degrees) => [v[0] + radius * Math.cos(rad(degrees)), v[1] - radius * Math.sin(rad(degrees))];

  /* 글자 상자 크기 어림(숫자 0.56em, ° 0.42em, 한글·원문자 1em) */
  function textSize(label, font) {
    let width = 0;
    for (const ch of String(label)) {
      width += /[0-9]/.test(ch) ? 0.56 : ch === "°" ? 0.42 : /[A-Za-z]/.test(ch) ? 0.58 : /[.,·×+\-−=]/.test(ch) ? 0.5 : 1;
    }
    return { w: width * font, h: font * 0.86 };
  }

  /* (x, y)가 글자 상자의 한가운데가 되게 쓴다 */
  function text(x, y, label, { font = 11, anchor = "middle", id = "" } = {}) {
    return `<text x="${fmt(x)}" y="${fmt(y + font * 0.36)}" text-anchor="${anchor}" font-size="${font}" font-weight="400" fill="${INK}" stroke="none"${id ? ` data-angle-label="${id}"` : ""}>${label}</text>`;
  }

  function arcD(v, radius, from, to) {
    const span = norm(to - from) || 360, a = point(v, radius, from), b = point(v, radius, from + span);
    return `M${fmt(a[0])} ${fmt(a[1])}A${fmt(radius)} ${fmt(radius)} 0 ${span > 180 ? 1 : 0} 0 ${fmt(b[0])} ${fmt(b[1])}`;
  }

  /* 변(반직선) 두 개 사이에 글자 상자가 닿지 않고 들어가는 가장 가까운 거리 */
  function fitDistance(size, from, to, pad) {
    const span = norm(to - from) || 360, half = span / 2;
    if (half >= 90) return 0;
    const need = [from, from + span].map(degrees =>
      (size.w / 2) * Math.abs(Math.sin(rad(degrees))) + (size.h / 2) * Math.abs(Math.cos(rad(degrees))) + pad);
    return Math.max(...need) / Math.sin(rad(half));
  }

  function arrowHead(v, radius, degrees, forward, size) {
    const tip = point(v, radius, degrees);
    /* 호를 따라가는 방향(화면 좌표). forward=true 는 반시계 방향 끝 */
    const t = forward ? [-Math.sin(rad(degrees)), -Math.cos(rad(degrees))] : [Math.sin(rad(degrees)), Math.cos(rad(degrees))];
    const wing = turn => {
      const c = Math.cos(rad(turn)), s = Math.sin(rad(turn));
      return [tip[0] - size * (t[0] * c - t[1] * s), tip[1] - size * (t[0] * s + t[1] * c)];
    };
    const a = wing(26), b = wing(-26);
    return `M${fmt(a[0])} ${fmt(a[1])}L${fmt(tip[0])} ${fmt(tip[1])}L${fmt(b[0])} ${fmt(b[1])}`;
  }

  /* 각 표시 하나.
     v 꼭짓점, from·to 두 변의 방향(반시계), label 숫자나 ㉠,
     r 호 반지름(안 주면 자동), mode "beyond"(호 바깥쪽에 숫자) | "inside"(꼭짓점과 호 사이에 숫자),
     within [from, to] 숫자를 넣을 좁은 구간(각 안에 다른 선이 지나갈 때),
     labelAt [x, y] 숫자 자리를 직접 줄 때(각 밖에 쓸 때는 leader: true 로 이음선),
     minD 숫자를 꼭짓점에서 이만큼은 떨어뜨린다(다른 호 바깥에 쓸 때),
     arrows 호 양 끝 화살표(원본이 그럴 때만), arc false 면 호 없이 숫자만. */
  function angleMark({ v, from, to, label = "", font = 11, r = null, mode = "beyond", within = null, labelAt = null,
    leader = false, arrows = false, arc = true, gap = 2.5, pad = 2, minR = 13, minD = 0, width = 0.9 } = {}) {
    const span = norm(to - from) || 360;
    const size = textSize(label, font);
    const sector = within || [from, from + span];
    const sectorSpan = norm(sector[1] - sector[0]) || 360, mid = sector[0] + sectorSpan / 2;
    const dir = [Math.cos(rad(mid)), -Math.sin(rad(mid))];
    const ext = (size.w / 2) * Math.abs(dir[0]) + (size.h / 2) * Math.abs(dir[1]);
    const fit = label ? fitDistance(size, sector[0], sector[1], pad) : 0;
    let radius = r, distance = 0;
    if (!label || labelAt) radius = radius ?? 16;
    else if (mode === "inside") {
      distance = Math.max(fit, ext + 5);
      radius = Math.max(radius ?? 0, distance + ext + gap);
    } else {
      const base = radius ?? Math.max(minR, 16);
      distance = Math.max(base + gap + ext, fit, minD);
      radius = radius ?? Math.max(base, distance - ext - gap);
    }
    const id = [v[0], v[1], norm(from), norm(from + span)].map(fmt).join("_");
    const spec = `{"id":"${id}","vx":${fmt(v[0])},"vy":${fmt(v[1])},"from":${fmt(norm(from))},"to":${fmt(norm(from) + span)}${labelAt ? ',"out":true' : ""}}`;
    const stroke = `fill="none" stroke="${INK}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;
    let out = "";
    if (arc) {
      out += `<path d="${arcD(v, radius, from, from + span)}" ${stroke} data-angle='${spec}'/>`;
      if (arrows) out += `<path d="${arrowHead(v, radius, from, false, 4.2)}${arrowHead(v, radius, from + span, true, 4.2)}" ${stroke}/>`;
    }
    if (label) {
      const at = labelAt || [v[0] + distance * dir[0], v[1] + distance * dir[1]];
      if (labelAt && leader) {
        const start = point(v, radius + 1.5, from + span / 2), dx = start[0] - at[0], dy = start[1] - at[1], length = Math.hypot(dx, dy) || 1;
        const reach = Math.min(size.w / 2 / (Math.abs(dx) / length || 1e-9), size.h / 2 / (Math.abs(dy) / length || 1e-9)) + 1.5;
        if (length > reach + 3) out += `<path d="M${fmt(at[0] + dx / length * reach)} ${fmt(at[1] + dy / length * reach)}L${fmt(start[0])} ${fmt(start[1])}" fill="none" stroke="${INK}" stroke-width=".7" stroke-linecap="round"/>`;
      }
      out += text(at[0], at[1], label, { font, id });
    }
    return out;
  }

  /* 직각 표시: 두 변 방향 a, b 사이의 작은 네모 */
  function rightMark({ v, a, b, size = 9, width = 0.9 }) {
    const p1 = point(v, size, a), p3 = point(v, size, b), p2 = [p1[0] + p3[0] - v[0], p1[1] + p3[1] - v[1]];
    return `<path d="M${fmt(p1[0])} ${fmt(p1[1])}L${fmt(p2[0])} ${fmt(p2[1])}L${fmt(p3[0])} ${fmt(p3[1])}" fill="none" stroke="${INK}" stroke-width="${width}" stroke-linejoin="miter"/>`;
  }

  /* 반직선 끝(또는 점) 이름: 방향 degrees 쪽으로 off 만큼 떨어진 곳에 쓴다 */
  function pointLabel(p, degrees, label, { off = 11, font = 12 } = {}) {
    const at = point(p, off, degrees);
    return text(at[0], at[1], label, { font });
  }

  window.HSE_FIGURE_KIT = { angleMark, rightMark, pointLabel, text, textSize, point, arcD, fitDistance, norm, fmt };
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
(() => {
  const NAME_EDIT_PERMISSION = "hselementary:student-name:edit";

  const trimName = value => String(value ?? "").trim().slice(0, 20);

  function readStorage(storage, key) {
    try {
      return storage?.getItem(key) || "";
    } catch (error) {
      return "";
    }
  }

  function readJsonStorage(storage, key) {
    const value = readStorage(storage, key);
    if (!value) return null;
    try {
      const parsed = JSON.parse(value);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (error) {
      return null;
    }
  }

  function sessionName(session) {
    return trimName(session?.name || session?.studentName || session?.displayName || session?.user?.name);
  }

  function permissionSet(session) {
    const values = session?.permissions ?? session?.permission ?? session?.claims?.permissions;
    if (Array.isArray(values)) return new Set(values.map(String));
    if (values && typeof values === "object") {
      return new Set(Object.entries(values).filter(([, granted]) => granted === true).map(([key]) => key));
    }
    return new Set();
  }

  function policyAllowsNameEdit(access, name) {
    if (!name || !access || typeof access !== "object") return false;
    const editors = access.studentNameEditors ?? access.nameEditors ?? access.nameOverride;
    if (Array.isArray(editors)) return editors.includes(name);
    return Boolean(editors && typeof editors === "object" && editors[name] === true);
  }

  function resolve(options = {}) {
    const windowSession = options.session && typeof options.session === "object" ? options.session : null;
    const storedSession = readJsonStorage(options.localStorage, "hse-session") ||
      readJsonStorage(options.sessionStorage, "hse-session") ||
      readJsonStorage(options.localStorage, "gfield-session") ||
      readJsonStorage(options.sessionStorage, "gfield-session");
    const session = windowSession || storedSession;
    const directSessionName = sessionName(session);
    const fieldsName = trimName(readStorage(options.sessionStorage, "gf_n"));
    const middleName = readStorage(options.localStorage, "hs-code")
      ? trimName(readStorage(options.localStorage, "hs-student"))
      : "";
    const queryName = trimName(new URLSearchParams(options.search || "").get("student"));
    const legacyName = trimName(readStorage(options.localStorage, "hseStudent"));

    let name = directSessionName;
    let source = name ? "elementary-session" : "";
    if (!name && fieldsName) { name = fieldsName; source = "fields-session"; }
    if (!name && middleName) { name = middleName; source = "middle-session"; }
    if (!name && queryName) { name = queryName; source = "launch-link"; }
    if (!name && legacyName) { name = legacyName; source = "legacy"; }

    const permissions = permissionSet(session);
    const canEditName = Boolean(
      name && (
        session?.canEditStudentName === true ||
        permissions.has(NAME_EDIT_PERMISSION) ||
        policyAllowsNameEdit(options.access, name)
      )
    );

    return {
      name,
      source,
      canEditName,
      isLoggedIn: ["elementary-session", "fields-session", "middle-session"].includes(source)
    };
  }

  const api = { NAME_EDIT_PERMISSION, resolve, trimName };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.HSE_IDENTITY = api;
})();

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-11-29: 4-1 실력 교재 검증 3문항(u1). 키는 실력 원문 id(4-1s-…). pool[0]은 원문(2026 답지에서 바뀐 문항은 바뀐 문제), pool[1]·[2]는 같은 구조·다른 수.
// 형식: { key, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-silryeok.js가 고정 3문항으로 낸다.
// u1(큰 수) 30항목. 답은 scratchpad poolwork-u1/verify.py로 완전 탐색·직접 계산해 대조했다. Mission 3(큰 수의 크기 비교)은 2026 답지 '문제 교체' 판(■로 가려진 수).
(function (root) {
  "use strict";
  const POOLS = {
 "4-1s-u1-e1-example-1-2": {
  "key": "silryeok41U1E1Example12",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>68239706에서 천만의 자리 수가 나타내는 값과 백의 자리 수의 차를 구하세요.</p>",
    "answer": "59999993",
    "solution": "<ol><li>68239706에서 천만의 자리 수가 나타내는 값은 60000000입니다.</li><li>백의 자리 수는 7입니다.</li><li>차는 60000000-7=59999993입니다.</li></ol>"
   },
   {
    "prompt": "<p>53718462에서 백만의 자리 수가 나타내는 값과 천의 자리 수의 차를 구하세요.</p>",
    "answer": "2999992",
    "solution": "<ol><li>53718462에서 백만의 자리 수가 나타내는 값은 3000000입니다.</li><li>천의 자리 수는 8입니다.</li><li>차는 3000000-8=2999992입니다.</li></ol>"
   },
   {
    "prompt": "<p>73560928에서 천만의 자리 수가 나타내는 값과 백의 자리 수의 차를 구하세요.</p>",
    "answer": "69999991",
    "solution": "<ol><li>73560928에서 천만의 자리 수가 나타내는 값은 70000000입니다.</li><li>백의 자리 수는 9입니다.</li><li>차는 70000000-9=69999991입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e1-example-1-3": {
  "key": "silryeok41U1E1Example13",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 표를 완성하세요.</p><table class=\"problem-table\"><thead><tr><th>처음 수</th><th>100배</th><th>1000배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배</th></tr></thead><tbody><tr><th>3만 7500</th><td></td><td></td><td></td><td></td></tr><tr><th>25억 350만</th><td></td><td></td><td></td><td></td></tr></tbody></table>",
    "answer": "(3만 7500) 375만, 3750만, 3750, 375 · (25억 350만) 2503억 5000만, 2조 5035억, 2억 5035만, 2503만 5000",
    "solution": "<ol><li>100배 하면 끝에 0이 2개, 1000배 하면 0이 3개 늘어납니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 하면 0이 1개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 0이 2개 줄어듭니다.</li><li>3만 7500의 100배는 375만, 1000배는 3750만입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 3750, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 375입니다.</li><li>25억 350만의 100배는 2503억 5000만, 1000배는 2조 5035억입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 2억 5035만, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 2503만 5000입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 표를 완성하세요.</p><table class=\"problem-table\"><thead><tr><th>처음 수</th><th>100배</th><th>1000배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배</th></tr></thead><tbody><tr><th>4만 2600</th><td></td><td></td><td></td><td></td></tr><tr><th>31억 70만</th><td></td><td></td><td></td><td></td></tr></tbody></table>",
    "answer": "(4만 2600) 426만, 4260만, 4260, 426 · (31억 70만) 3100억 7000만, 3조 1007억, 3억 1007만, 3100만 7000",
    "solution": "<ol><li>100배 하면 끝에 0이 2개, 1000배 하면 0이 3개 늘어납니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 하면 0이 1개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 0이 2개 줄어듭니다.</li><li>4만 2600의 100배는 426만, 1000배는 4260만입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 4260, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 426입니다.</li><li>31억 70만의 100배는 3100억 7000만, 1000배는 3조 1007억입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 3억 1007만, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 3100만 7000입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 표를 완성하세요.</p><table class=\"problem-table\"><thead><tr><th>처음 수</th><th>100배</th><th>1000배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배</th><th><span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배</th></tr></thead><tbody><tr><th>5만 8300</th><td></td><td></td><td></td><td></td></tr><tr><th>17억 920만</th><td></td><td></td><td></td><td></td></tr></tbody></table>",
    "answer": "(5만 8300) 583만, 5830만, 5830, 583 · (17억 920만) 1709억 2000만, 1조 7092억, 1억 7092만, 1709만 2000",
    "solution": "<ol><li>100배 하면 끝에 0이 2개, 1000배 하면 0이 3개 늘어납니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배 하면 0이 1개, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 0이 2개 줄어듭니다.</li><li>5만 8300의 100배는 583만, 1000배는 5830만입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 5830, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 583입니다.</li><li>17억 920만의 100배는 1709억 2000만, 1000배는 1조 7092억입니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>배는 1억 7092만, <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배는 1709만 2000입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e1-mission-1": {
  "key": "silryeok41U1E1Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 수를 읽어 보세요.</p><div class=\"source41-masked-number\">3500675801300</div>",
    "answer": "삼조 오천육억 칠천오백팔십만 천삼백",
    "solution": "<ol><li>일의 자리부터 네 자리씩 끊으면 3 | 5006 | 7580 | 1300이고, 왼쪽부터 조, 억, 만, 일의 묶음입니다.</li><li>즉 3조 5006억 7580만 1300입니다. 묶음마다 네 자리 수를 읽고 단위를 붙이며, 숫자가 없는 자리는 읽지 않습니다.</li><li>앞 묶음부터 읽으면 3조 → 삼조, 5006억 → 오천육억</li><li>이어서 7580만 → 칠천오백팔십만, 1300 → 천삼백</li><li>따라서 삼조 오천육억 칠천오백팔십만 천삼백이라고 읽습니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 수를 읽어 보세요.</p><div class=\"source41-masked-number\">4070926300508</div>",
    "answer": "사조 칠백구억 이천육백삼십만 오백팔",
    "solution": "<ol><li>일의 자리부터 네 자리씩 끊으면 4 | 0709 | 2630 | 0508이고, 왼쪽부터 조, 억, 만, 일의 묶음입니다.</li><li>즉 4조 709억 2630만 508입니다. 묶음마다 네 자리 수를 읽고 단위를 붙이며, 숫자가 없는 자리는 읽지 않습니다.</li><li>앞 묶음부터 읽으면 4조 → 사조, 709억 → 칠백구억</li><li>이어서 2630만 → 이천육백삼십만, 508 → 오백팔</li><li>따라서 사조 칠백구억 이천육백삼십만 오백팔이라고 읽습니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 수를 읽어 보세요.</p><div class=\"source41-masked-number\">6203018450070</div>",
    "answer": "육조 이천삼십억 천팔백사십오만 칠십",
    "solution": "<ol><li>일의 자리부터 네 자리씩 끊으면 6 | 2030 | 1845 | 0070이고, 왼쪽부터 조, 억, 만, 일의 묶음입니다.</li><li>즉 6조 2030억 1845만 70입니다. 묶음마다 네 자리 수를 읽고 단위를 붙이며, 숫자가 없는 자리는 읽지 않습니다.</li><li>앞 묶음부터 읽으면 6조 → 육조, 2030억 → 이천삼십억</li><li>이어서 1845만 → 천팔백사십오만, 70 → 칠십</li><li>따라서 육조 이천삼십억 천팔백사십오만 칠십이라고 읽습니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e1-mission-2": {
  "key": "silryeok41U1E1Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음을 수로 나타낼 때 숫자 0은 모두 몇 개인가요?</p><div class=\"source41-masked-number\">사천오백칠조 삼십이억 육백구십만 이</div>",
    "answer": "8개",
    "solution": "<ol><li>조·억·만·일의 묶음마다 네 자리로 씁니다(맨 앞 묶음은 필요한 자리만). 말하지 않은 자리에는 0을 씁니다.</li><li>사천오백칠조 → 4507, 삼십이억 → 0032</li><li>육백구십만 → 0690, 이 → 0002</li><li>묶음을 차례로 붙여 쓰면 4507003206900002입니다.</li><li>묶음마다 0의 개수를 세어 더하면 1 + 2 + 2 + 3 = 8(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 수로 나타낼 때 숫자 0은 모두 몇 개인가요?</p><div class=\"source41-masked-number\">삼천이십조 칠백억 오만 사십</div>",
    "answer": "11개",
    "solution": "<ol><li>조·억·만·일의 묶음마다 네 자리로 씁니다(맨 앞 묶음은 필요한 자리만). 말하지 않은 자리에는 0을 씁니다.</li><li>삼천이십조 → 3020, 칠백억 → 0700</li><li>오만 → 0005, 사십 → 0040</li><li>묶음을 차례로 붙여 쓰면 3020070000050040입니다.</li><li>묶음마다 0의 개수를 세어 더하면 2 + 3 + 3 + 3 = 11(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 수로 나타낼 때 숫자 0은 모두 몇 개인가요?</p><div class=\"source41-masked-number\">구천십이조 오십억 칠백만 삼백육</div>",
    "answer": "9개",
    "solution": "<ol><li>조·억·만·일의 묶음마다 네 자리로 씁니다(맨 앞 묶음은 필요한 자리만). 말하지 않은 자리에는 0을 씁니다.</li><li>구천십이조 → 9012, 오십억 → 0050</li><li>칠백만 → 0700, 삼백육 → 0306</li><li>묶음을 차례로 붙여 쓰면 9012005007000306입니다.</li><li>묶음마다 0의 개수를 세어 더하면 1 + 3 + 3 + 2 = 9(개)입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e1-mission-4": {
  "key": "silryeok41U1E1Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음에서 ㉠을 1000배 한 수에서 숫자 8이 나타내는 값은 ㉡을 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 한 수에서 숫자 2가 나타내는 값의 몇 배인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 구십팔만 칠천육백오십사</li><li>㉡ 사백삼십이만 오천</li></ul>",
    "answer": "400000배",
    "solution": "<ol><li>㉠은 987654이고 1000배 하면 987654000입니다. 숫자 8은 80000000을 나타냅니다.</li><li>㉡은 4325000이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 43250입니다. 숫자 2는 200을 나타냅니다.</li><li>80000000÷200=400000이므로 400000배입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음에서 ㉠을 1000배 한 수에서 숫자 7이 나타내는 값은 ㉡을 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 한 수에서 숫자 1이 나타내는 값의 몇 배인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 이십칠만 오천삼백팔십구</li><li>㉡ 육백사십일만 이천</li></ul>",
    "answer": "700000배",
    "solution": "<ol><li>㉠은 275389이고 1000배 하면 275389000입니다. 숫자 7은 70000000을 나타냅니다.</li><li>㉡은 6412000이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 64120입니다. 숫자 1은 100을 나타냅니다.</li><li>70000000÷100=700000이므로 700000배입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음에서 ㉠을 1000배 한 수에서 숫자 6이 나타내는 값은 ㉡을 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 한 수에서 숫자 3이 나타내는 값의 몇 배인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 사십육만 팔천이백칠십오</li><li>㉡ 구백칠십삼만 오천</li></ul>",
    "answer": "200000배",
    "solution": "<ol><li>㉠은 468275이고 1000배 하면 468275000입니다. 숫자 6은 60000000을 나타냅니다.</li><li>㉡은 9735000이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"100분의 1\"><span>1</span><span>100</span></span>배 하면 97350입니다. 숫자 3은 300을 나타냅니다.</li><li>60000000÷300=200000이므로 200000배입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e2-example-2-3": {
  "key": "silryeok41U1E2Example23",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>□ 안에 0에서 9까지 어느 숫자를 넣어도 된다. 큰 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 35□1□867768</li><li>㉡ 3561□5531481</li><li>㉢ 3560□6253462</li></ul>",
    "answer": "㉡, ㉢, ㉠",
    "solution": "<ol><li>㉠은 11자리 수이고 ㉡, ㉢은 12자리 수이므로 ㉠이 가장 작습니다.</li><li>㉡과 ㉢은 높은 자리부터 3561과 3560이므로 ㉡이 더 큽니다.</li><li>큰 수부터 쓰면 ㉡, ㉢, ㉠입니다.</li></ol>"
   },
   {
    "prompt": "<p>□ 안에 0에서 9까지 어느 숫자를 넣어도 된다. 큰 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 5207□8□61349</li><li>㉡ 5□9□3172048</li><li>㉢ 5210□4□87562</li></ul>",
    "answer": "㉢, ㉠, ㉡",
    "solution": "<ol><li>㉡은 11자리 수이고 ㉠, ㉢은 12자리 수이므로 ㉡이 가장 작습니다.</li><li>㉠과 ㉢은 높은 자리부터 5207과 5210이므로 ㉢이 더 큽니다.</li><li>큰 수부터 쓰면 ㉢, ㉠, ㉡입니다.</li></ol>"
   },
   {
    "prompt": "<p>□ 안에 0에서 9까지 어느 숫자를 넣어도 된다. 큰 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 8□4□0675213</li><li>㉡ 9□05□318726</li><li>㉢ 7□6□28413590</li></ul>",
    "answer": "㉢, ㉡, ㉠",
    "solution": "<ol><li>㉢은 12자리 수이고 ㉠, ㉡은 11자리 수이므로 ㉢이 가장 큽니다.</li><li>㉠과 ㉡은 가장 높은 자리 숫자가 8과 9이므로 ㉡이 더 큽니다.</li><li>큰 수부터 쓰면 ㉢, ㉡, ㉠입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e2-mission-3": {
  "key": "silryeok41U1E2Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 보기의 큰 수들에서 어떤 숫자들은 <span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>로 가려져 있다. 네 수의 크기를 비교하여 작은 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 79<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>46<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>2006<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span></li><li>㉡ 798<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>53<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>0<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span></li><li>㉢ 7<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>010<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>0000</li><li>㉣ 7901<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>993<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>4</li></ul>",
    "answer": "㉡, ㉢, ㉣, ㉠",
    "solution": "<ol><li>㉡은 10자리 수이고 나머지는 11자리 수이므로 ㉡이 가장 작습니다.</li><li>㉢이 가장 클 때는 79010990000이고, ㉣이 가장 작을 때는 79010993004이므로 ㉢&lt;㉣입니다.</li><li>㉣이 가장 클 때는 79019993994이고, ㉠이 가장 작을 때는 79046020060이므로 ㉣&lt;㉠입니다.</li><li>작은 수부터 쓰면 ㉡, ㉢, ㉣, ㉠입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 보기의 큰 수들에서 어떤 숫자들은 <span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>로 가려져 있다. 네 수의 크기를 비교하여 작은 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 4<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>720<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>1500</li><li>㉡ 498<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>25<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>4<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>17</li><li>㉢ 4972<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>995<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>6</li><li>㉣ 486<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>17<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>9<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>3</li></ul>",
    "answer": "㉣, ㉠, ㉢, ㉡",
    "solution": "<ol><li>㉣은 10자리 수이고 나머지는 11자리 수이므로 ㉣이 가장 작습니다.</li><li>㉠이 가장 클 때는 49720991500이고, ㉢이 가장 작을 때는 49720995006이므로 ㉠&lt;㉢입니다.</li><li>㉢이 가장 클 때는 49729995996이고, ㉡이 가장 작을 때는 49802504017이므로 ㉢&lt;㉡입니다.</li><li>작은 수부터 쓰면 ㉣, ㉠, ㉢, ㉡입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 보기의 큰 수들에서 어떤 숫자들은 <span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>로 가려져 있다. 네 수의 크기를 비교하여 작은 수부터 차례대로 기호를 쓰세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 693<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>0<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>152</li><li>㉡ 6<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>2150<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>00</li><li>㉢ 692151<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span><span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>4</li><li>㉣ 9<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>8<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>4<span role=\"img\" aria-label=\"가려진 숫자\" style=\"display:inline-block;width:0.6em;height:0.78em;margin:0 0.04em;background:#222;vertical-align:-0.06em\"></span>217</li></ul>",
    "answer": "㉣, ㉡, ㉢, ㉠",
    "solution": "<ol><li>㉣은 9자리 수이고 나머지는 10자리 수이므로 ㉣이 가장 작습니다.</li><li>㉡이 가장 클 때는 6921509900이고, ㉢이 가장 작을 때는 6921510004이므로 ㉡&lt;㉢입니다.</li><li>㉢이 가장 클 때는 6921519994이고, ㉠이 가장 작을 때는 6930000152이므로 ㉢&lt;㉠입니다.</li><li>작은 수부터 쓰면 ㉣, ㉡, ㉢, ㉠입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e3-example-3-3": {
  "key": "silryeok41U1E3Example33",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 수에서 아래의 뛰어 세기와 같은 방법으로 4번 뛰어 세어 6조 100억이 되었다. 어떤 수는 얼마인가요?</p><div class=\"source41-skip-sequence\"><b>10조 2400억</b><span aria-hidden=\"true\">—</span><b>10조 1200억</b><span aria-hidden=\"true\">—</span><b>10조</b><span aria-hidden=\"true\">—</span><b>9조 8800억</b><span aria-hidden=\"true\">—</span><b>9조 7600억</b></div>",
    "answer": "6조 4900억",
    "solution": "<ol><li>10조 2400억, 10조 1200억, 10조, …이므로 1200억씩 작아지는 뛰어 세기입니다.</li><li>6조 100억에서 거꾸로 1200억씩 4번 커지게 뛰어 세면 어떤 수가 됩니다.</li><li>6조 100억+1200억×4=6조 4900억입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 수에서 아래의 뛰어 세기와 같은 방법으로 5번 뛰어 세어 3조 2000억이 되었다. 어떤 수는 얼마인가요?</p><div class=\"source41-skip-sequence\"><b>8조 3500억</b><span aria-hidden=\"true\">—</span><b>8조 2000억</b><span aria-hidden=\"true\">—</span><b>8조 500억</b><span aria-hidden=\"true\">—</span><b>7조 9000억</b><span aria-hidden=\"true\">—</span><b>7조 7500억</b></div>",
    "answer": "3조 9500억",
    "solution": "<ol><li>8조 3500억, 8조 2000억, 8조 500억, …이므로 1500억씩 작아지는 뛰어 세기입니다.</li><li>3조 2000억에서 거꾸로 1500억씩 5번 커지게 뛰어 세면 어떤 수가 됩니다.</li><li>3조 2000억+1500억×5=3조 9500억입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 수에서 아래의 뛰어 세기와 같은 방법으로 3번 뛰어 세어 2조 4300억이 되었다. 어떤 수는 얼마인가요?</p><div class=\"source41-skip-sequence\"><b>5조 900억</b><span aria-hidden=\"true\">—</span><b>4조 9800억</b><span aria-hidden=\"true\">—</span><b>4조 8700억</b><span aria-hidden=\"true\">—</span><b>4조 7600억</b><span aria-hidden=\"true\">—</span><b>4조 6500억</b></div>",
    "answer": "2조 7600억",
    "solution": "<ol><li>5조 900억, 4조 9800억, 4조 8700억, …이므로 1100억씩 작아지는 뛰어 세기입니다.</li><li>2조 4300억에서 거꾸로 1100억씩 3번 커지게 뛰어 세면 어떤 수가 됩니다.</li><li>2조 4300억+1100억×3=2조 7600억입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e3-example-3-4": {
  "key": "silryeok41U1E3Example34",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음과 같이 뛰어 세었을 때 1000만에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>8000000</b><span aria-hidden=\"true\">—</span><b>8300000</b><span aria-hidden=\"true\">—</span><b>8600000</b><span aria-hidden=\"true\">—</span><b>…</b></div>",
    "answer": "10100000",
    "solution": "<ol><li>300000씩 뛰어 센 것입니다.</li><li>10000000 바로 앞의 수는 9800000, 바로 뒤의 수는 10100000입니다.</li><li>10000000과의 차는 각각 200000, 100000이므로 가장 가까운 수는 10100000입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같이 뛰어 세었을 때 500만에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>3000000</b><span aria-hidden=\"true\">—</span><b>3700000</b><span aria-hidden=\"true\">—</span><b>4400000</b><span aria-hidden=\"true\">—</span><b>…</b></div>",
    "answer": "5100000",
    "solution": "<ol><li>700000씩 뛰어 센 것입니다.</li><li>5000000 바로 앞의 수는 4400000, 바로 뒤의 수는 5100000입니다.</li><li>5000000과의 차는 각각 600000, 100000이므로 가장 가까운 수는 5100000입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같이 뛰어 세었을 때 1500만에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>12000000</b><span aria-hidden=\"true\">—</span><b>12450000</b><span aria-hidden=\"true\">—</span><b>12900000</b><span aria-hidden=\"true\">—</span><b>…</b></div>",
    "answer": "15150000",
    "solution": "<ol><li>450000씩 뛰어 센 것입니다.</li><li>15000000 바로 앞의 수는 14700000, 바로 뒤의 수는 15150000입니다.</li><li>15000000과의 차는 각각 300000, 150000이므로 가장 가까운 수는 15150000입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e3-mission-5": {
  "key": "silryeok41U1E3Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음과 같이 뛰어 세었을 때 70000에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>47000</b><span aria-hidden=\"true\">—</span><b>50500</b><span aria-hidden=\"true\">—</span><b>54000</b><span aria-hidden=\"true\">—</span><b>…</b></div>",
    "answer": "71500",
    "solution": "<ol><li>3500씩 뛰어 센 것입니다.</li><li>70000 바로 앞의 수는 68000, 바로 뒤의 수는 71500입니다.</li><li>70000과의 차는 각각 2000, 1500이므로 가장 가까운 수는 71500입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같이 뛰어 세었을 때 60000에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>23000</b><span aria-hidden=\"true\">—</span><b>27500</b><span aria-hidden=\"true\">—</span><b>32000</b><span aria-hidden=\"true\">—</span><b>…</b></div>",
    "answer": "59000",
    "solution": "<ol><li>4500씩 뛰어 센 것입니다.</li><li>60000 바로 앞의 수는 59000, 바로 뒤의 수는 63500입니다.</li><li>60000과의 차는 각각 1000, 3500이므로 가장 가까운 수는 59000입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같이 뛰어 세었을 때 100000에 가장 가까운 수를 구하세요.</p><div class=\"source41-skip-sequence\"><b>81000</b><span aria-hidden=\"true\">—</span><b>83800</b><span aria-hidden=\"true\">—</span><b>86600</b><span aria-hidden=\"true\">—</span><b>…</b></div>",
    "answer": "100600",
    "solution": "<ol><li>2800씩 뛰어 센 것입니다.</li><li>100000 바로 앞의 수는 97800, 바로 뒤의 수는 100600입니다.</li><li>100000과의 차는 각각 2200, 600이므로 가장 가까운 수는 100600입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e3-mission-2": {
  "key": "silryeok41U1E3Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 수에서 100만씩 5번 뛰어서 센 다음 다시 만씩 3번 뛰어서 센 수는 8250000이다. 어떤 수를 구하세요.</p>",
    "answer": "3220000",
    "solution": "<ol><li>100만씩 5번 뛰어 세면 5000000만큼, 만씩 3번 뛰어 세면 30000만큼 커집니다.</li><li>어떤 수는 8250000-30000-5000000=3220000입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 수에서 10만씩 4번 뛰어서 센 다음 다시 천씩 6번 뛰어서 센 수는 7342000이다. 어떤 수를 구하세요.</p>",
    "answer": "6936000",
    "solution": "<ol><li>10만씩 4번 뛰어 세면 400000만큼, 천씩 6번 뛰어 세면 6000만큼 커집니다.</li><li>어떤 수는 7342000-6000-400000=6936000입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 수에서 1000만씩 3번 뛰어서 센 다음 다시 10만씩 7번 뛰어서 센 수는 52800000이다. 어떤 수를 구하세요.</p>",
    "answer": "22100000",
    "solution": "<ol><li>1000만씩 3번 뛰어 세면 30000000만큼, 10만씩 7번 뛰어 세면 700000만큼 커집니다.</li><li>어떤 수는 52800000-700000-30000000=22100000입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e3-mission-3": {
  "key": "silryeok41U1E3Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 수에서 500만씩 3번 커진 수와 300만씩 3번 작아진 수의 차는 얼마인가요?</p>",
    "answer": "2400만",
    "solution": "<ol><li>커진 수는 어떤 수보다 1500만 크고, 작아진 수는 어떤 수보다 900만 작습니다.</li><li>두 수의 차는 1500만+900만=2400만입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 수에서 400만씩 5번 커진 수와 200만씩 4번 작아진 수의 차는 얼마인가요?</p>",
    "answer": "2800만",
    "solution": "<ol><li>커진 수는 어떤 수보다 2000만 크고, 작아진 수는 어떤 수보다 800만 작습니다.</li><li>두 수의 차는 2000만+800만=2800만입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 수에서 3억씩 2번 커진 수와 7000만씩 3번 작아진 수의 차는 얼마인가요?</p>",
    "answer": "8억 1000만",
    "solution": "<ol><li>커진 수는 어떤 수보다 6억 크고, 작아진 수는 어떤 수보다 2억 1000만 작습니다.</li><li>두 수의 차는 6억+2억 1000만=8억 1000만입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e3-mission-6": {
  "key": "silryeok41U1E3Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음과 같은 규칙으로 뛰어 세기를 하였을 때 100번째에 오는 수를 구하세요.</p><div class=\"source41-masked-number\">542750, 543750, 553750, 554750, 564750, …</div>",
    "answer": "1082750",
    "solution": "<ol><li>1000, 10000씩 번갈아 커지는 규칙입니다.</li><li>100번째 수까지는 99번 뛰어 세므로 1000씩 50번, 10000씩 49번 커집니다.</li><li>542750+1000×50+10000×49=1082750입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같은 규칙으로 뛰어 세기를 하였을 때 50번째에 오는 수를 구하세요.</p><div class=\"source41-masked-number\">315400, 315600, 317600, 317800, 319800, …</div>",
    "answer": "368400",
    "solution": "<ol><li>200, 2000씩 번갈아 커지는 규칙입니다.</li><li>50번째 수까지는 49번 뛰어 세므로 200씩 25번, 2000씩 24번 커집니다.</li><li>315400+200×25+2000×24=368400입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같은 규칙으로 뛰어 세기를 하였을 때 80번째에 오는 수를 구하세요.</p><div class=\"source41-masked-number\">270380, 270880, 275880, 276380, 281380, …</div>",
    "answer": "485380",
    "solution": "<ol><li>500, 5000씩 번갈아 커지는 규칙입니다.</li><li>80번째 수까지는 79번 뛰어 세므로 500씩 40번, 5000씩 39번 커집니다.</li><li>270380+500×40+5000×39=485380입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e4-example-4-2": {
  "key": "silryeok41U1E4Example42",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어느 공원의 입장료가 어른은 7800원, 어린이는 3900원이다. 한 달 동안 입장객 수는 어른이 10000명이고 어린이가 100000명이다. 이 공원의 한 달 동안의 입장료가 모두 468390000원이 되려면 어린이가 몇 명 더 입장해야 하나요?</p>",
    "answer": "100명",
    "solution": "<ol><li>지금 입장료는 7800×10000+3900×100000=468000000(원)입니다.</li><li>모자라는 돈은 468390000-468000000=390000(원)입니다.</li><li>390000÷3900=100이므로 어린이가 100명 더 입장해야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>어느 공원의 입장료가 어른은 6500원, 어린이는 3200원이다. 한 달 동안 입장객 수는 어른이 20000명이고 어린이가 50000명이다. 이 공원의 한 달 동안의 입장료가 모두 290480000원이 되려면 어린이가 몇 명 더 입장해야 하나요?</p>",
    "answer": "150명",
    "solution": "<ol><li>지금 입장료는 6500×20000+3200×50000=290000000(원)입니다.</li><li>모자라는 돈은 290480000-290000000=480000(원)입니다.</li><li>480000÷3200=150이므로 어린이가 150명 더 입장해야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>어느 공원의 입장료가 어른은 9200원, 어린이는 4600원이다. 한 달 동안 입장객 수는 어른이 30000명이고 어린이가 80000명이다. 이 공원의 한 달 동안의 입장료가 모두 644920000원이 되려면 어린이가 몇 명 더 입장해야 하나요?</p>",
    "answer": "200명",
    "solution": "<ol><li>지금 입장료는 9200×30000+4600×80000=644000000(원)입니다.</li><li>모자라는 돈은 644920000-644000000=920000(원)입니다.</li><li>920000÷4600=200이므로 어린이가 200명 더 입장해야 합니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e4-example-4-3": {
  "key": "silryeok41U1E4Example43",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어머니께서는 은행에서 1760000원을 10만 원짜리 수표와 만 원짜리 지폐로 찾으려고 한다. 수표와 지폐의 수를 같게 찾으려면 10만 원짜리 수표와 만 원짜리 지폐를 각각 몇 장씩 찾아야 하나요?</p>",
    "answer": "각각 16장",
    "solution": "<ol><li>10만 원짜리 1장과 만 원짜리 1장을 한 묶음으로 하면 한 묶음은 100000+10000=110000(원)입니다.</li><li>1760000÷110000=16이므로 각각 16장씩 찾아야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>어머니께서는 은행에서 2970000원을 10만 원짜리 수표와 만 원짜리 지폐로 찾으려고 한다. 수표와 지폐의 수를 같게 찾으려면 10만 원짜리 수표와 만 원짜리 지폐를 각각 몇 장씩 찾아야 하나요?</p>",
    "answer": "각각 27장",
    "solution": "<ol><li>10만 원짜리 1장과 만 원짜리 1장을 한 묶음으로 하면 한 묶음은 100000+10000=110000(원)입니다.</li><li>2970000÷110000=27이므로 각각 27장씩 찾아야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>어머니께서는 은행에서 528000원을 만 원짜리 지폐와 천 원짜리 지폐로 찾으려고 한다. 두 지폐의 수를 같게 찾으려면 만 원짜리 지폐와 천 원짜리 지폐를 각각 몇 장씩 찾아야 하나요?</p>",
    "answer": "각각 48장",
    "solution": "<ol><li>만 원짜리 1장과 천 원짜리 1장을 한 묶음으로 하면 한 묶음은 10000+1000=11000(원)입니다.</li><li>528000÷11000=48이므로 각각 48장씩 찾아야 합니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e4-mission-1": {
  "key": "silryeok41U1E4Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>은행에 예금한 5280만 원을 백만 원짜리와 십만 원짜리 수표만으로 찾으려고 한다. 수표의 수를 가장 적게 받으려면 백만 원짜리와 십만 원짜리 수표를 각각 몇 장씩 받아야 하나요?</p>",
    "answer": "백만 원짜리 52장, 십만 원짜리 8장",
    "solution": "<ol><li>수표의 수를 가장 적게 하려면 백만 원짜리 수표를 될 수 있는 대로 많이 받아야 합니다.</li><li>5280만 원은 백만 원이 52개, 십만 원이 8개인 수입니다.</li><li>따라서 백만 원짜리 52장, 십만 원짜리 8장을 받습니다.</li></ol>"
   },
   {
    "prompt": "<p>은행에 예금한 3470만 원을 백만 원짜리와 십만 원짜리 수표만으로 찾으려고 한다. 수표의 수를 가장 적게 받으려면 백만 원짜리와 십만 원짜리 수표를 각각 몇 장씩 받아야 하나요?</p>",
    "answer": "백만 원짜리 34장, 십만 원짜리 7장",
    "solution": "<ol><li>수표의 수를 가장 적게 하려면 백만 원짜리 수표를 될 수 있는 대로 많이 받아야 합니다.</li><li>3470만 원은 백만 원이 34개, 십만 원이 7개인 수입니다.</li><li>따라서 백만 원짜리 34장, 십만 원짜리 7장을 받습니다.</li></ol>"
   },
   {
    "prompt": "<p>은행에 예금한 6억 2300만 원을 천만 원짜리와 백만 원짜리 수표만으로 찾으려고 한다. 수표의 수를 가장 적게 받으려면 천만 원짜리와 백만 원짜리 수표를 각각 몇 장씩 받아야 하나요?</p>",
    "answer": "천만 원짜리 62장, 백만 원짜리 3장",
    "solution": "<ol><li>수표의 수를 가장 적게 하려면 천만 원짜리 수표를 될 수 있는 대로 많이 받아야 합니다.</li><li>6억 2300만 원은 천만 원이 62개, 백만 원이 3개인 수입니다.</li><li>따라서 천만 원짜리 62장, 백만 원짜리 3장을 받습니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e4-mission-4": {
  "key": "silryeok41U1E4Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>구세군 단체의 자선냄비 모금액이 3787000원이다. 이 금액을 오만 원, 만 원, 오천 원, 천 원짜리 지폐로 모두 바꿀 때, 지폐는 최소 몇 장인가요?</p>",
    "answer": "81장",
    "solution": "<ol><li>지폐 수를 가장 적게 하려면 큰 지폐부터 될 수 있는 대로 많이 바꿉니다.</li><li>3787000원은 오만 원짜리 75장, 만 원짜리 3장, 오천 원짜리 1장, 천 원짜리 2장으로 바꿀 수 있습니다.</li><li>지폐는 최소 75+3+1+2=81(장)입니다.</li></ol>"
   },
   {
    "prompt": "<p>구세군 단체의 자선냄비 모금액이 2946000원이다. 이 금액을 오만 원, 만 원, 오천 원, 천 원짜리 지폐로 모두 바꿀 때, 지폐는 최소 몇 장인가요?</p>",
    "answer": "64장",
    "solution": "<ol><li>지폐 수를 가장 적게 하려면 큰 지폐부터 될 수 있는 대로 많이 바꿉니다.</li><li>2946000원은 오만 원짜리 58장, 만 원짜리 4장, 오천 원짜리 1장, 천 원짜리 1장으로 바꿀 수 있습니다.</li><li>지폐는 최소 58+4+1+1=64(장)입니다.</li></ol>"
   },
   {
    "prompt": "<p>구세군 단체의 자선냄비 모금액이 4173000원이다. 이 금액을 오만 원, 만 원, 오천 원, 천 원짜리 지폐로 모두 바꿀 때, 지폐는 최소 몇 장인가요?</p>",
    "answer": "88장",
    "solution": "<ol><li>지폐 수를 가장 적게 하려면 큰 지폐부터 될 수 있는 대로 많이 바꿉니다.</li><li>4173000원은 오만 원짜리 83장, 만 원짜리 2장, 오천 원짜리 0장, 천 원짜리 3장으로 바꿀 수 있습니다.</li><li>지폐는 최소 83+2+0+3=88(장)입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e4-mission-6": {
  "key": "silryeok41U1E4Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>황소초등학교에서는 불우이웃 돕기 성금을 모금하였다. 모아진 성금이 다음과 같다면 모두 얼마인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px;text-align:center\"><li>만 원짜리 59장</li><li>오천 원짜리 80장</li><li>천 원짜리 5483장</li><li>오백 원짜리 200개</li><li>백 원짜리 54860개</li></ul>",
    "answer": "12059000원",
    "solution": "<ol><li>만 원짜리는 590000원, 오천 원짜리는 400000원, 천 원짜리는 5483000원입니다.</li><li>오백 원짜리는 100000원, 백 원짜리는 5486000원입니다.</li><li>모두 590000+400000+5483000+100000+5486000=12059000(원)입니다.</li></ol>"
   },
   {
    "prompt": "<p>황소초등학교에서는 불우이웃 돕기 성금을 모금하였다. 모아진 성금이 다음과 같다면 모두 얼마인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px;text-align:center\"><li>만 원짜리 73장</li><li>오천 원짜리 64장</li><li>천 원짜리 4927장</li><li>오백 원짜리 380개</li><li>백 원짜리 36150개</li></ul>",
    "answer": "9782000원",
    "solution": "<ol><li>만 원짜리는 730000원, 오천 원짜리는 320000원, 천 원짜리는 4927000원입니다.</li><li>오백 원짜리는 190000원, 백 원짜리는 3615000원입니다.</li><li>모두 730000+320000+4927000+190000+3615000=9782000(원)입니다.</li></ol>"
   },
   {
    "prompt": "<p>황소초등학교에서는 불우이웃 돕기 성금을 모금하였다. 모아진 성금이 다음과 같다면 모두 얼마인가요?</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px;text-align:center\"><li>만 원짜리 46장</li><li>오천 원짜리 125장</li><li>천 원짜리 6318장</li><li>오백 원짜리 540개</li><li>백 원짜리 48270개</li></ul>",
    "answer": "12500000원",
    "solution": "<ol><li>만 원짜리는 460000원, 오천 원짜리는 625000원, 천 원짜리는 6318000원입니다.</li><li>오백 원짜리는 270000원, 백 원짜리는 4827000원입니다.</li><li>모두 460000+625000+6318000+270000+4827000=12500000(원)입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e5-example-5-1": {
  "key": "silryeok41U1E5Example51",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 조건을 만족하는 수 중에서 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리의 수가 서로 다른 10자리 자연수이다.</li><li>㉡ 천만의 자리 수는 4, 만의 자리 수는 7이다.</li><li>㉢ 천만의 자리 수와 십의 자리 수의 합은 9이다.</li><li>㉣ 억의 자리 수는 백의 자리 수의 4배이다.</li></ul>",
    "answer": "1840376259",
    "solution": "<ol><li>㉡, ㉢에서 천만의 자리 수는 4, 만의 자리 수는 7, 십의 자리 수는 9-4=5입니다.</li><li>㉣에서 (억, 백)은 (4, 1) 또는 (8, 2)인데 4는 이미 썼으므로 억의 자리 수는 8, 백의 자리 수는 2입니다.</li><li>남은 숫자 0, 1, 3, 6, 9를 십억, 백만, 십만, 천, 일의 자리에 작은 수부터 넣되 십억의 자리에는 0이 올 수 없으므로 1을 넣습니다.</li><li>가장 작은 수는 1840376259입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 만족하는 수 중에서 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리의 수가 서로 다른 10자리 자연수이다.</li><li>㉡ 천만의 자리 수는 3, 만의 자리 수는 6이다.</li><li>㉢ 천만의 자리 수와 십의 자리 수의 합은 8이다.</li><li>㉣ 억의 자리 수는 백의 자리 수의 2배이다.</li></ul>",
    "answer": "1430768259",
    "solution": "<ol><li>㉡, ㉢에서 천만의 자리 수는 3, 만의 자리 수는 6, 십의 자리 수는 8-3=5입니다.</li><li>㉣에서 (억, 백)은 (2, 1), (4, 2), (8, 4) 중 하나입니다(6은 이미 썼으므로 (6, 3)은 안 됩니다).</li><li>가장 작게 하려면 십억의 자리에 1을 넣어야 하므로 (억, 백)은 (4, 2) 또는 (8, 4)이고, 억의 자리가 작은 (4, 2)를 고릅니다.</li><li>남은 숫자 0, 7, 8, 9를 백만, 십만, 천, 일의 자리에 작은 수부터 넣으면 1430768259입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 만족하는 수 중에서 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리의 수가 서로 다른 10자리 자연수이다.</li><li>㉡ 천만의 자리 수는 2, 만의 자리 수는 9이다.</li><li>㉢ 천만의 자리 수와 십의 자리 수의 합은 7이다.</li><li>㉣ 억의 자리 수는 백의 자리 수의 3배이다.</li></ul>",
    "answer": "4320697158",
    "solution": "<ol><li>㉡, ㉢에서 천만의 자리 수는 2, 만의 자리 수는 9, 십의 자리 수는 7-2=5입니다.</li><li>㉣에서 (억, 백)은 (3, 1), (6, 2), (9, 3) 중 하나인데 2와 9는 이미 썼으므로 억의 자리 수는 3, 백의 자리 수는 1입니다.</li><li>남은 숫자 0, 4, 6, 7, 8 중에서 십억의 자리에는 0이 올 수 없으므로 4를 넣습니다.</li><li>남은 0, 6, 7, 8을 백만, 십만, 천, 일의 자리에 작은 수부터 넣으면 4320697158입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e5-mission-1": {
  "key": "silryeok41U1E5Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 조건을 만족하는 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 6, 0, 3, 5, 2, 8, 1을 한 번씩 사용하여 만든 일곱 자리 자연수이다.</li><li>㉡ 6850000보다 크고 6860000보다 작다.</li><li>㉢ 백의 자리 수는 1이다.</li><li>㉣ 일의 자리 수는 십의 자리 수보다 3 큰 수이다.</li></ul>",
    "answer": "6852103",
    "solution": "<ol><li>㉡에서 높은 세 자리는 6, 8, 5입니다.</li><li>㉢에서 백의 자리 수는 1이고, 남은 숫자는 0, 2, 3입니다.</li><li>㉣에서 십의 자리 수와 일의 자리 수는 0과 3이고, 천의 자리 수는 2입니다.</li><li>구하는 수는 6852103입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 만족하는 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 7, 1, 4, 9, 0, 5, 3을 한 번씩 사용하여 만든 일곱 자리 자연수이다.</li><li>㉡ 7490000보다 크고 7500000보다 작다.</li><li>㉢ 백의 자리 수는 5이다.</li><li>㉣ 일의 자리 수는 십의 자리 수보다 3 큰 수이다.</li></ul>",
    "answer": "7491503",
    "solution": "<ol><li>㉡에서 높은 세 자리는 7, 4, 9입니다.</li><li>㉢에서 백의 자리 수는 5이고, 남은 숫자는 0, 1, 3입니다.</li><li>㉣에서 십의 자리 수와 일의 자리 수는 0과 3이고, 천의 자리 수는 1입니다.</li><li>구하는 수는 7491503입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 만족하는 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 4, 8, 2, 6, 0, 9, 7을 한 번씩 사용하여 만든 일곱 자리 자연수이다.</li><li>㉡ 2860000보다 크고 2870000보다 작다.</li><li>㉢ 백의 자리 수는 0이다.</li><li>㉣ 일의 자리 수는 십의 자리 수보다 5 큰 수이다.</li></ul>",
    "answer": "2867049",
    "solution": "<ol><li>㉡에서 높은 세 자리는 2, 8, 6입니다.</li><li>㉢에서 백의 자리 수는 0이고, 남은 숫자는 4, 7, 9입니다.</li><li>㉣에서 십의 자리 수와 일의 자리 수는 4와 9이고, 천의 자리 수는 7입니다.</li><li>구하는 수는 2867049입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e5-mission-2": {
  "key": "silryeok41U1E5Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>조건을 만족하는 가장 큰 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리 수가 각각 다른 8자리 자연수이다.</li><li>㉡ 천만의 자리 수는 만의 자리 수의 4배이다.</li><li>㉢ 백만의 자리 수와 천의 자리 수의 합은 10이다.</li></ul>",
    "answer": "89721654",
    "solution": "<ol><li>㉡에서 (천만, 만)은 (4, 1) 또는 (8, 2)이고, 가장 크게 하려면 천만의 자리 수는 8, 만의 자리 수는 2입니다.</li><li>㉢에서 백만의 자리에 가장 큰 9를 넣으면 천의 자리 수는 1입니다.</li><li>남은 숫자 3, 4, 5, 6, 7을 십만, 백, 십, 일의 자리에 큰 수부터 넣습니다.</li><li>가장 큰 수는 89721654입니다.</li></ol>"
   },
   {
    "prompt": "<p>조건을 만족하는 가장 큰 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리 수가 각각 다른 8자리 자연수이다.</li><li>㉡ 천만의 자리 수는 만의 자리 수의 3배이다.</li><li>㉢ 십만의 자리 수와 백의 자리 수의 합은 9이다.</li></ul>",
    "answer": "98736254",
    "solution": "<ol><li>㉡에서 (천만, 만)은 (3, 1), (6, 2), (9, 3)이고, 가장 크게 하려면 천만의 자리 수는 9, 만의 자리 수는 3입니다.</li><li>백만의 자리에는 남은 수 중 가장 큰 8을 넣습니다.</li><li>㉢에서 십만과 백의 자리 수의 합이 9이므로 십만의 자리를 가장 크게 하면 7과 2입니다.</li><li>남은 숫자 0, 1, 4, 5, 6을 천, 십, 일의 자리에 큰 수부터 넣으면 98736254입니다.</li></ol>"
   },
   {
    "prompt": "<p>조건을 만족하는 가장 큰 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>㉠ 각 자리 수가 각각 다른 8자리 자연수이다.</li><li>㉡ 천만의 자리 수는 천의 자리 수의 2배이다.</li><li>㉢ 백만의 자리 수와 십의 자리 수의 합은 11이다.</li></ul>",
    "answer": "89764523",
    "solution": "<ol><li>㉡에서 천만의 자리 수는 천의 자리 수의 2배이므로 천만의 자리 수는 가장 큰 8, 천의 자리 수는 4입니다.</li><li>㉢에서 백만의 자리에 가장 큰 9를 넣으면 십의 자리 수는 2입니다.</li><li>남은 숫자 0, 1, 3, 5, 6, 7을 십만, 만, 백, 일의 자리에 큰 수부터 넣습니다.</li><li>가장 큰 수는 89764523입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e5-mission-3": {
  "key": "silryeok41U1E5Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음을 만족시키는 다섯 자리 자연수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>(1) 이 수에서 자리의 숫자 2개를 맞바꾼 수는 48573이다.</li><li>(2) 이 수에서 (1)에서 바꾸지 않은 숫자 3개의 위치를 바꾼 수는 73845이다.</li></ul>",
    "answer": "78543",
    "solution": "<ol><li>(2)에서 바꾸지 않은 두 자리는 (1)에서 맞바꾼 자리이므로 처음 수와 73845에서 그 두 자리 숫자는 같습니다.</li><li>48573과 73845를 비교하면 만의 자리 4와 7, 십의 자리 7과 4가 서로 맞바뀌어 있습니다. 그러므로 처음 수의 만의 자리는 7, 십의 자리는 4입니다.</li><li>나머지 천, 백, 일의 자리는 (1)에서 바꾸지 않았으므로 48573과 같은 8, 5, 3입니다.</li><li>처음 수는 78543입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 만족시키는 다섯 자리 자연수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>(1) 이 수에서 자리의 숫자 2개를 맞바꾼 수는 13867이다.</li><li>(2) 이 수에서 (1)에서 바꾸지 않은 숫자 3개의 위치를 바꾼 수는 68713이다.</li></ul>",
    "answer": "63817",
    "solution": "<ol><li>(2)에서 바꾸지 않은 두 자리는 (1)에서 맞바꾼 자리이므로 처음 수와 68713에서 (1)에서 맞바꾼 두 자리 숫자는 같습니다.</li><li>13867과 68713을 비교하면 만의 자리 1과 6, 십의 자리 6과 1이 서로 맞바뀌어 있습니다. 그러므로 처음 수의 만의 자리는 6, 십의 자리는 1입니다.</li><li>나머지 천, 백, 일의 자리는 13867과 같은 3, 8, 7입니다.</li><li>처음 수는 63817입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 만족시키는 다섯 자리 자연수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>(1) 이 수에서 자리의 숫자 2개를 맞바꾼 수는 92514이다.</li><li>(2) 이 수에서 (1)에서 바꾸지 않은 숫자 3개의 위치를 바꾼 수는 54921이다.</li></ul>",
    "answer": "52914",
    "solution": "<ol><li>처음 수와 54921에서 (1)에서 맞바꾼 두 자리 숫자는 같습니다.</li><li>92514와 54921을 비교하면 만의 자리 9와 5, 백의 자리 5와 9가 서로 맞바뀌어 있습니다. 그러므로 처음 수의 만의 자리는 5, 백의 자리는 9입니다.</li><li>나머지 천, 십, 일의 자리는 92514와 같은 2, 1, 4입니다.</li><li>처음 수는 52914입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e5-mission-4": {
  "key": "silryeok41U1E5Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>아래의 조건을 모두 만족하는 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>· 숫자 0이 2개 있는 6자리 수이다.</li><li>· 십만의 자리 수와 백의 자리 수의 합은 나머지 자리 수의 합과 같다.</li></ul>",
    "answer": "100111",
    "solution": "<ol><li>가장 작은 수를 만들려면 십만의 자리에 1, 그다음 높은 자리부터 0을 2개 넣습니다(만, 천의 자리).</li><li>남은 백, 십, 일의 자리는 0이 아닙니다. 십만과 백의 자리 수의 합(1+백)이 십과 일의 자리 수의 합과 같아야 합니다.</li><li>백의 자리를 가장 작은 1로 하면 합은 2이고, 십과 일의 자리는 1, 1입니다.</li><li>가장 작은 수는 100111입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래의 조건을 모두 만족하는 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>· 숫자 0이 3개 있는 7자리 수이다.</li><li>· 백만의 자리 수와 십의 자리 수의 합은 나머지 자리 수의 합과 같다.</li></ul>",
    "answer": "1000111",
    "solution": "<ol><li>가장 작은 수를 만들려면 백만의 자리에 1, 그다음 높은 자리부터 0을 3개 넣습니다(십만, 만, 천의 자리).</li><li>남은 백, 십, 일의 자리는 0이 아닙니다. 1+(십의 자리 수)가 (백의 자리 수)+(일의 자리 수)와 같아야 합니다.</li><li>백의 자리를 가장 작은 1로 하면 십의 자리와 일의 자리 수가 같아야 하므로 가장 작게 1, 1입니다.</li><li>가장 작은 수는 1000111입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래의 조건을 모두 만족하는 가장 작은 수를 구하세요.</p><ul class=\"source41-condition-list\" style=\"list-style:none;padding-left:14px\"><li>· 숫자 0이 1개 있는 6자리 수이다.</li><li>· 십만의 자리 수와 십의 자리 수의 합은 나머지 자리 수의 합과 같다.</li></ul>",
    "answer": "101121",
    "solution": "<ol><li>가장 작은 수를 만들려면 십만의 자리에 1, 만의 자리에 0을 넣습니다.</li><li>남은 천, 백, 십, 일의 자리는 0이 아닙니다. 1+(십의 자리 수)가 (천)+(백)+(일)의 자리 수의 합과 같아야 합니다.</li><li>천, 백의 자리를 가장 작은 1, 1로 하면 1+(십)=2+(일)이므로 십의 자리는 일의 자리보다 1 큽니다. 일의 자리를 가장 작은 1로 하면 십의 자리는 2입니다.</li><li>가장 작은 수는 101121입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e6-example-6-1": {
  "key": "silryeok41U1E6Example61",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>0에서 9까지 숫자를 한 번씩만 사용하여 만들 수 있는 10자리 자연수 중에서 50억에 가장 가까운 수를 구하세요.</p>",
    "answer": "5012346789",
    "solution": "<ol><li>50억보다 큰 수 중 가장 가까운 수는 5로 시작하고 나머지를 작은 수부터 쓴 5012346789입니다. 50억과의 차는 12346789입니다.</li><li>50억보다 작은 수 중 가장 가까운 수는 4로 시작하고 나머지를 큰 수부터 쓴 4987653210입니다. 50억과의 차는 12346790입니다.</li><li>차가 더 작은 5012346789가 50억에 가장 가까운 수입니다.</li></ol>"
   },
   {
    "prompt": "<p>0에서 9까지 숫자를 한 번씩만 사용하여 만들 수 있는 10자리 자연수 중에서 30억에 가장 가까운 수를 구하세요.</p>",
    "answer": "2987654310",
    "solution": "<ol><li>30억보다 큰 수 중 가장 가까운 수는 3012456789입니다. 30억과의 차는 12456789입니다.</li><li>30억보다 작은 수 중 가장 가까운 수는 2로 시작하고 나머지를 큰 수부터 쓴 2987654310입니다. 30억과의 차는 12345690입니다.</li><li>차가 더 작은 2987654310이 30억에 가장 가까운 수입니다.</li></ol>"
   },
   {
    "prompt": "<p>0에서 9까지 숫자를 한 번씩만 사용하여 만들 수 있는 10자리 자연수 중에서 70억에 가장 가까운 수를 구하세요.</p>",
    "answer": "7012345689",
    "solution": "<ol><li>70억보다 큰 수 중 가장 가까운 수는 7012345689입니다. 70억과의 차는 12345689입니다.</li><li>70억보다 작은 수 중 가장 가까운 수는 6987543210입니다. 70억과의 차는 12456790입니다.</li><li>차가 더 작은 7012345689가 70억에 가장 가까운 수입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e6-example-6-3": {
  "key": "silryeok41U1E6Example63",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"number-card\">25</span>, <span class=\"number-card\">67</span>, <span class=\"number-card\">71</span>, <span class=\"number-card\">34</span>의 수 카드를 이어 붙여서 만든 8자리의 자연수 중에서 2천만 보다 크고 5천만 보다 작은 수는 모두 몇 개인가요?</p>",
    "answer": "12개",
    "solution": "<ol><li>2천만보다 크고 5천만보다 작으려면 맨 앞 카드가 25, 34 중 하나여야 합니다.</li><li>맨 앞 카드를 정하면 나머지 카드 3장을 늘어놓는 방법은 3×2×1=6(가지)입니다.</li><li>모두 2×6=12(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"number-card\">48</span>, <span class=\"number-card\">13</span>, <span class=\"number-card\">92</span>, <span class=\"number-card\">56</span>의 수 카드를 이어 붙여서 만든 8자리의 자연수 중에서 4천만 보다 크고 9천만 보다 작은 수는 모두 몇 개인가요?</p>",
    "answer": "12개",
    "solution": "<ol><li>4천만보다 크고 9천만보다 작으려면 맨 앞 카드가 48, 56 중 하나여야 합니다.</li><li>맨 앞 카드를 정하면 나머지 카드 3장을 늘어놓는 방법은 3×2×1=6(가지)입니다.</li><li>모두 2×6=12(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"number-card\">52</span>, <span class=\"number-card\">19</span>, <span class=\"number-card\">74</span>, <span class=\"number-card\">38</span>의 수 카드를 이어 붙여서 만든 8자리의 자연수 중에서 3천만 보다 크고 8천만 보다 작은 수는 모두 몇 개인가요?</p>",
    "answer": "18개",
    "solution": "<ol><li>3천만보다 크고 8천만보다 작으려면 맨 앞 카드가 38, 52, 74 중 하나여야 합니다.</li><li>맨 앞 카드를 정하면 나머지 카드 3장을 늘어놓는 방법은 3×2×1=6(가지)입니다.</li><li>모두 3×6=18(개)입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e6-example-6-4": {
  "key": "silryeok41U1E6Example64",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>서로 다른 3장의 수 카드 중에서 한 장이 뒤집혀 있어 그 숫자를 알 수 없다. 이 수 카드를 최대 3번까지 사용하여 여덟 자리 자연수를 만들었을 때, 가장 큰 수와 가장 작은 수의 차가 38849912이다. 가장 큰 수는 얼마인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 5, 뒤집힌 카드, 0\"><span class=\"source41-number-card\">5</span><span class=\"source41-number-card\" style=\"background:#a4a4a4;border-color:#787878\" aria-label=\"뒤집힌 카드\"></span><span class=\"source41-number-card\">0</span></div>",
    "answer": "88855500",
    "solution": "<ol><li>뒤집힌 카드의 숫자를 □라 하고 □에 1부터 9까지(5 제외) 넣어 가장 큰 수와 가장 작은 수를 만들어 차를 구해 봅니다.</li><li>□=8일 때 가장 큰 수는 88855500, 가장 작은 수는 50005588이고 차는 88855500-50005588=38849912입니다.</li><li>다른 숫자는 차가 38849912가 되지 않으므로 가장 큰 수는 88855500입니다.</li></ol>"
   },
   {
    "prompt": "<p>서로 다른 3장의 수 카드 중에서 한 장이 뒤집혀 있어 그 숫자를 알 수 없다. 이 수 카드를 최대 3번까지 사용하여 여덟 자리 자연수를 만들었을 때, 가장 큰 수와 가장 작은 수의 차가 47729923이다. 가장 큰 수는 얼마인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 3, 뒤집힌 카드, 0\"><span class=\"source41-number-card\">3</span><span class=\"source41-number-card\" style=\"background:#a4a4a4;border-color:#787878\" aria-label=\"뒤집힌 카드\"></span><span class=\"source41-number-card\">0</span></div>",
    "answer": "77733300",
    "solution": "<ol><li>뒤집힌 카드의 숫자를 □라 하고 □에 1부터 9까지(3 제외) 넣어 가장 큰 수와 가장 작은 수를 만들어 차를 구해 봅니다.</li><li>□=7일 때 가장 큰 수는 77733300, 가장 작은 수는 30003377이고 차는 77733300-30003377=47729923입니다.</li><li>다른 숫자는 차가 47729923이 되지 않으므로 가장 큰 수는 77733300입니다.</li></ol>"
   },
   {
    "prompt": "<p>서로 다른 3장의 수 카드 중에서 한 장이 뒤집혀 있어 그 숫자를 알 수 없다. 이 수 카드를 최대 3번까지 사용하여 여덟 자리 자연수를 만들었을 때, 가장 큰 수와 가장 작은 수의 차가 59939901이다. 가장 큰 수는 얼마인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 9, 뒤집힌 카드, 0\"><span class=\"source41-number-card\">9</span><span class=\"source41-number-card\" style=\"background:#a4a4a4;border-color:#787878\" aria-label=\"뒤집힌 카드\"></span><span class=\"source41-number-card\">0</span></div>",
    "answer": "99944400",
    "solution": "<ol><li>뒤집힌 카드의 숫자를 □라 하고 □에 1부터 9까지(9 제외) 넣어 가장 큰 수와 가장 작은 수를 만들어 차를 구해 봅니다.</li><li>□=4일 때 가장 큰 수는 99944400, 가장 작은 수는 40004499이고 차는 99944400-40004499=59939901입니다.</li><li>다른 숫자는 차가 59939901이 되지 않으므로 가장 큰 수는 99944400입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e6-mission-1": {
  "key": "silryeok41U1E6Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"number-card\">0</span>, <span class=\"number-card\">3</span>, <span class=\"number-card\">4</span>, <span class=\"number-card\">7</span>, <span class=\"number-card\">9</span>의 수 카드가 2장씩 있다. 이 카드를 이용하여 만들 수 있는 수 중 십만 자리의 수가 4, 백의 자리 수가 9인 가장 큰 일곱 자리의 자연수를 구하세요.</p>",
    "answer": "9477943",
    "solution": "<ol><li>십만의 자리에 4, 백의 자리에 9를 놓습니다.</li><li>남은 카드는 0, 0, 3, 3, 4, 7, 7, 9입니다.</li><li>나머지 자리에 높은 자리부터 큰 수를 놓으면 백만 9, 만 7, 천 7, 십 4, 일 3입니다.</li><li>가장 큰 수는 9477943입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"number-card\">1</span>, <span class=\"number-card\">2</span>, <span class=\"number-card\">5</span>, <span class=\"number-card\">6</span>, <span class=\"number-card\">8</span>의 수 카드가 2장씩 있다. 이 카드를 이용하여 만들 수 있는 수 중 십만 자리의 수가 6, 백의 자리 수가 8인 가장 큰 일곱 자리의 자연수를 구하세요.</p>",
    "answer": "8665852",
    "solution": "<ol><li>십만의 자리에 6, 백의 자리에 8을 놓습니다.</li><li>남은 카드는 1, 1, 2, 2, 5, 5, 6, 8입니다.</li><li>나머지 자리에 높은 자리부터 큰 수를 놓으면 백만 8, 만 6, 천 5, 십 5, 일 2입니다.</li><li>가장 큰 수는 8665852입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"number-card\">0</span>, <span class=\"number-card\">2</span>, <span class=\"number-card\">3</span>, <span class=\"number-card\">5</span>, <span class=\"number-card\">8</span>의 수 카드가 2장씩 있다. 이 카드를 이용하여 만들 수 있는 수 중 만 자리의 수가 5, 십의 자리 수가 8인 가장 큰 일곱 자리의 자연수를 구하세요.</p>",
    "answer": "8553382",
    "solution": "<ol><li>만의 자리에 5, 십의 자리에 8을 놓습니다.</li><li>남은 카드는 0, 0, 2, 2, 3, 3, 5, 8입니다.</li><li>나머지 자리에 높은 자리부터 큰 수를 놓으면 백만 8, 십만 5, 천 3, 백 3, 일 2입니다.</li><li>가장 큰 수는 8553382입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e6-mission-2": {
  "key": "silryeok41U1E6Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음의 수 카드를 한 번씩만 사용하여 만든 여섯 자리 자연수 중에서 삼십만 사천구백칠십육보다 작은 수는 모두 몇 개인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 4, 7, 0, 3, 9, 6\"><span class=\"source41-number-card\">4</span><span class=\"source41-number-card\">7</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card\">3</span><span class=\"source41-number-card\">9</span><span class=\"source41-number-card\">6</span></div>",
    "answer": "5개",
    "solution": "<ol><li>삼십만 사천구백칠십육을 수로 나타내면 304976입니다.</li><li>304976보다 작은 수를 작은 수부터 찾으면 304679, 304697, 304769, 304796, 304967입니다.</li><li>모두 5개입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음의 수 카드를 한 번씩만 사용하여 만든 여섯 자리 자연수 중에서 십만 이천팔백오십칠보다 작은 수는 모두 몇 개인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 5, 8, 1, 0, 2, 7\"><span class=\"source41-number-card\">5</span><span class=\"source41-number-card\">8</span><span class=\"source41-number-card\">1</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card\">2</span><span class=\"source41-number-card\">7</span></div>",
    "answer": "4개",
    "solution": "<ol><li>십만 이천팔백오십칠을 수로 나타내면 102857입니다.</li><li>102857보다 작은 수를 작은 수부터 찾으면 102578, 102587, 102758, 102785입니다.</li><li>모두 4개입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음의 수 카드를 한 번씩만 사용하여 만든 여섯 자리 자연수 중에서 이십만 육천구백사십팔보다 작은 수는 모두 몇 개인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 6, 2, 9, 0, 4, 8\"><span class=\"source41-number-card\">6</span><span class=\"source41-number-card\">2</span><span class=\"source41-number-card\">9</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card\">4</span><span class=\"source41-number-card\">8</span></div>",
    "answer": "10개",
    "solution": "<ol><li>이십만 육천구백사십팔을 수로 나타내면 206948입니다.</li><li>206948보다 작은 수를 작은 수부터 찾으면 204689, 204698, 204869, 204896, 204968, 204986, 206489, 206498, 206849, 206894입니다.</li><li>모두 10개입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e6-mission-3": {
  "key": "silryeok41U1E6Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"number-card\">5</span>, <span class=\"number-card\">2</span>, <span class=\"number-card\">8</span>, <span class=\"number-card\">0</span>, <span class=\"number-card\">6</span>, <span class=\"number-card\">1</span>의 수 카드를 2번까지 사용하여 만들 수 있는 여덟 자리 자연수 중에서 세 번째 큰 수와 네 번째 작은 수의 합을 구하세요.</p>",
    "answer": "98677785",
    "solution": "<ol><li>큰 수부터 쓰면 88665522, 88665521, 88665520, …이므로 세 번째 큰 수는 88665520입니다.</li><li>작은 수부터 쓰면 10012255, 10012256, 10012258, 10012265, …이므로 네 번째 작은 수는 10012265입니다.</li><li>두 수의 합은 88665520+10012265=98677785입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"number-card\">3</span>, <span class=\"number-card\">7</span>, <span class=\"number-card\">0</span>, <span class=\"number-card\">9</span>, <span class=\"number-card\">4</span>의 수 카드를 2번까지 사용하여 만들 수 있는 여덟 자리 자연수 중에서 세 번째 큰 수와 네 번째 작은 수의 합을 구하세요.</p>",
    "answer": "129808902",
    "solution": "<ol><li>큰 수부터 쓰면 99774433, 99774430, 99774403, …이므로 세 번째 큰 수는 99774403입니다.</li><li>작은 수부터 쓰면 30034477, 30034479, 30034497, 30034499, …이므로 네 번째 작은 수는 30034499입니다.</li><li>두 수의 합은 99774403+30034499=129808902입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"number-card\">1</span>, <span class=\"number-card\">6</span>, <span class=\"number-card\">0</span>, <span class=\"number-card\">8</span>, <span class=\"number-card\">2</span>, <span class=\"number-card\">4</span>의 수 카드를 2번까지 사용하여 만들 수 있는 여덟 자리 자연수 중에서 두 번째 큰 수와 세 번째 작은 수의 합을 구하세요.</p>",
    "answer": "98676669",
    "solution": "<ol><li>큰 수부터 쓰면 88664422, 88664421, …이므로 두 번째 큰 수는 88664421입니다.</li><li>작은 수부터 쓰면 10012244, 10012246, 10012248, …이므로 세 번째 작은 수는 10012248입니다.</li><li>두 수의 합은 88664421+10012248=98676669입니다.</li></ol>"
   }
  ]
 },
 "4-1s-u1-e6-mission-5": {
  "key": "silryeok41U1E6Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 4장의 수 카드를 2번씩 사용하여 만들 수 있는 여덟 자리 자연수 중에서 가장 큰 수와 가장 작은 수의 차는 67535523이다. ?에 쓰여 있는 숫자는 무엇인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 5, 1, 0, ?\"><span class=\"source41-number-card\">5</span><span class=\"source41-number-card\">1</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card is-blank\">?</span></div>",
    "answer": "7",
    "solution": "<ol><li>?에 들어갈 숫자를 하나씩 넣어 가장 큰 수와 가장 작은 수를 만들어 봅니다.</li><li>?=7일 때 가장 큰 수는 77551100, 가장 작은 수는 10015577이고 차는 77551100-10015577=67535523입니다.</li><li>다른 숫자로는 차가 맞지 않으므로 ?에 쓰여 있는 숫자는 7입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 4장의 수 카드를 2번씩 사용하여 만들 수 있는 여덟 자리 자연수 중에서 가장 큰 수와 가장 작은 수의 차는 79417701이다. ?에 쓰여 있는 숫자는 무엇인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 4, 2, 0, ?\"><span class=\"source41-number-card\">4</span><span class=\"source41-number-card\">2</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card is-blank\">?</span></div>",
    "answer": "9",
    "solution": "<ol><li>?에 들어갈 숫자를 하나씩 넣어 가장 큰 수와 가장 작은 수를 만들어 봅니다.</li><li>?=9일 때 가장 큰 수는 99442200, 가장 작은 수는 20024499이고 차는 99442200-20024499=79417701입니다.</li><li>다른 숫자로는 차가 맞지 않으므로 ?에 쓰여 있는 숫자는 9입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 4장의 수 카드를 2번씩 사용하여 만들 수 있는 여덟 자리 자연수 중에서 가장 큰 수와 가장 작은 수의 차는 56317734이다. ?에 쓰여 있는 숫자는 무엇인가요?</p><div class=\"source41-card-row\" role=\"img\" aria-label=\"수 카드 6, 3, 0, ?\"><span class=\"source41-number-card\">6</span><span class=\"source41-number-card\">3</span><span class=\"source41-number-card\">0</span><span class=\"source41-number-card is-blank\">?</span></div>",
    "answer": "1",
    "solution": "<ol><li>?에 들어갈 숫자를 하나씩 넣어 가장 큰 수와 가장 작은 수를 만들어 봅니다.</li><li>?=1일 때 가장 큰 수는 66331100, 가장 작은 수는 10013366이고 차는 66331100-10013366=56317734입니다.</li><li>다른 숫자로는 차가 맞지 않으므로 ?에 쓰여 있는 숫자는 1입니다.</li></ol>"
   }
  ]
 }
};
  root.HSE_SILRYEOK_41_POOLS = Object.assign(root.HSE_SILRYEOK_41_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-11-29: 4-1 실력 교재 검증 3문항(u2a). 키는 실력 원문 id(4-1s-…). pool[0]은 원문(2026 답지에서 바뀐 문항은 바뀐 문제), pool[1]·[2]는 같은 구조·다른 수.
// 형식: { key, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-silryeok.js가 고정 3문항으로 낸다.
// 생성: scratchpad poolwork-u2a/build.py(그림은 실제 각도로 계산해 그린 SVG), 답 검증: verify.py.
// 만들지 않은 항목: 4-1s-u2-e1-example-1-2(꼭짓점 근처 표시 판독 불가, 잠금 유지).
(function (root) {
  "use strict";
  const POOLS = {
   "4-1s-u2-e1-exploration": {
    "key": "silryeok41U2E1Exploration",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 각 도형은 길이가 같은 네 개의 선분으로 만든 것이다. 보기의 도형 중에서 모양이 같은 도형을 찾아보세요.</p><svg viewBox=\"0 0 561.6 124.9\" style=\"width:100%;max-width:560px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"길이가 같은 네 선분으로 만든 사각형 네 개(납작한 마름모, 세로로 긴 마름모, 정사각형, 반대로 기운 마름모)\"><title>길이가 같은 네 선분으로 만든 사각형 네 개(납작한 마름모, 세로로 긴 마름모, 정사각형, 반대로 기운 마름모)</title><polygon points=\"9.8,107.7 71.8,107.7 122.6,72.1 60.6,72.1\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"9.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">①</text><polygon points=\"164.7,116.7 226.7,116.7 257.7,63.1 195.7,63.1\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"154.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">②</text><polygon points=\"325.2,120.9 387.2,120.9 387.2,58.9 325.2,58.9\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"299.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">③</text><polygon points=\"557.6,107.7 495.6,107.7 444.8,72.1 506.8,72.1\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"444.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">④</text></svg>",
      "answer": "①과 ④",
      "solution": "<ol><li>네 변의 길이가 같은 사각형은 변의 길이만으로는 모양이 정해지지 않고, 꼭짓점에 있는 각의 크기에 따라 모양이 달라집니다.</li><li>각 도형에서 작은 쪽 각을 각도기로 재면 ① 35°, ② 60°, ③ 90°, ④ 35°입니다.</li><li>①과 ④는 작은 쪽 각이 35°로 같으므로, 한 도형을 뒤집은 모양이 다른 도형과 꼭 맞습니다. 따라서 모양이 같은 도형은 ①과 ④입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 각 도형은 길이가 같은 네 개의 선분으로 만든 것이다. 보기의 도형 중에서 모양이 같은 도형을 찾아보세요.</p><svg viewBox=\"0 0 536.2 151.7\" style=\"width:100%;max-width:536px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"길이가 같은 네 선분으로 만든 사각형 네 개(마름모, 납작한 마름모, 세운 마름모, 정사각형)\"><title>길이가 같은 네 선분으로 만든 사각형 네 개(마름모, 납작한 마름모, 세운 마름모, 정사각형)</title><polygon points=\"15.3,113.6 77.3,113.6 117.1,66.2 55.1,66.2\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"9.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">①</text><polygon points=\"269,105.4 207,105.4 153.4,74.4 215.4,74.4\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"154.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">②</text><polygon points=\"371.7,147.7 371.7,85.7 340.7,32.1 340.7,94.1\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"299.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">③</text><polygon points=\"470.2,120.9 532.2,120.9 532.2,58.9 470.2,58.9\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"444.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">④</text></svg>",
      "answer": "②와 ③",
      "solution": "<ol><li>네 변의 길이가 같은 사각형은 변의 길이만으로는 모양이 정해지지 않고, 꼭짓점에 있는 각의 크기에 따라 모양이 달라집니다.</li><li>각 도형에서 작은 쪽 각을 각도기로 재면 ① 50°, ② 30°, ③ 30°, ④ 90°입니다.</li><li>②와 ③은 작은 쪽 각이 30°로 같으므로, 한 도형을 돌린 모양이 다른 도형과 꼭 맞습니다. 따라서 모양이 같은 도형은 ②와 ③입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 각 도형은 길이가 같은 네 개의 선분으로 만든 것이다. 보기의 도형 중에서 모양이 같은 도형을 찾아보세요.</p><svg viewBox=\"0 0 555.3 123\" style=\"width:100%;max-width:555px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"길이가 같은 네 선분으로 만든 마름모 네 개\"><title>길이가 같은 네 선분으로 만든 마름모 네 개</title><polygon points=\"107.8,119 45.8,119 24.6,60.8 86.6,60.8\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"9.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">①</text><polygon points=\"156.5,109.8 218.5,109.8 265.9,70 203.9,70\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"154.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">②</text><polygon points=\"314.6,119 376.6,119 397.8,60.8 335.8,60.8\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"299.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">③</text><polygon points=\"551.3,114.3 489.3,114.3 451.1,65.5 513.1,65.5\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"444.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">④</text></svg>",
      "answer": "①과 ③",
      "solution": "<ol><li>네 변의 길이가 같은 사각형은 변의 길이만으로는 모양이 정해지지 않고, 꼭짓점에 있는 각의 크기에 따라 모양이 달라집니다.</li><li>각 도형에서 작은 쪽 각을 각도기로 재면 ① 70°, ② 40°, ③ 70°, ④ 52°입니다.</li><li>①과 ③은 작은 쪽 각이 70°로 같으므로, 한 도형을 뒤집은 모양이 다른 도형과 꼭 맞습니다. 따라서 모양이 같은 도형은 ①과 ③입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e1-example-1-1": {
    "key": "silryeok41U2E1Example11",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 삼각형 ㄱㄴㄷ 안에 180°보다 작은 각은 모두 몇 개가 있나요?</p><svg viewBox=\"0 0 305.4 245.3\" style=\"width:100%;max-width:305px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형 ㄱㄴㄷ 안의 두 점을 세 꼭짓점과 각각 이은 그림\"><title>삼각형 ㄱㄴㄷ 안의 두 점을 세 꼭짓점과 각각 이은 그림</title><line x1=\"77.7\" y1=\"24.4\" x2=\"17.7\" y2=\"224.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"17.7\" y1=\"224.4\" x2=\"287.7\" y2=\"224.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"287.7\" y1=\"224.4\" x2=\"77.7\" y2=\"24.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"77.7\" y1=\"104.4\" x2=\"77.7\" y2=\"24.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"77.7\" y1=\"104.4\" x2=\"17.7\" y2=\"224.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"77.7\" y1=\"104.4\" x2=\"287.7\" y2=\"224.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129.7\" y1=\"119.4\" x2=\"77.7\" y2=\"24.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129.7\" y1=\"119.4\" x2=\"17.7\" y2=\"224.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129.7\" y1=\"119.4\" x2=\"287.7\" y2=\"224.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"77.7\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"9.2\" y=\"232.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"296.2\" y=\"232.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text></svg>",
      "answer": "28개",
      "solution": "<ol><li>각이 생기는 점마다 그 점에서 나가는 반직선을 세어, 두 반직선으로 만들어지는 각의 수를 셉니다.</li><li>꼭짓점 ㄱ, ㄴ, ㄷ에서는 반직선이 4개씩이므로 각이 3+2+1=6(개)씩, 모두 18개입니다.</li><li>안쪽의 두 점에서는 반직선이 3개씩이므로 각이 3개씩, 모두 6개입니다.</li><li>두 선분이 서로 엇갈려 만나는 점에서는 일직선이 되는 두 각(180°)을 빼고 4개의 각이 생깁니다.</li><li>따라서 180°보다 작은 각은 18+6+4=28(개)입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 삼각형 ㄱㄴㄷ 안에 180°보다 작은 각은 모두 몇 개가 있나요?</p><svg viewBox=\"0 0 315.4 255.3\" style=\"width:100%;max-width:315px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형 ㄱㄴㄷ 안의 위쪽 점은 세 꼭짓점과, 아래쪽 점은 ㄴ, ㄷ과 이은 그림\"><title>삼각형 ㄱㄴㄷ 안의 위쪽 점은 세 꼭짓점과, 아래쪽 점은 ㄴ, ㄷ과 이은 그림</title><line x1=\"167.7\" y1=\"24.4\" x2=\"17.7\" y2=\"234.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"17.7\" y1=\"234.4\" x2=\"297.7\" y2=\"234.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"297.7\" y1=\"234.4\" x2=\"167.7\" y2=\"24.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"167.7\" y1=\"124.4\" x2=\"167.7\" y2=\"24.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"167.7\" y1=\"124.4\" x2=\"17.7\" y2=\"234.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"167.7\" y1=\"124.4\" x2=\"297.7\" y2=\"234.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"182.7\" y1=\"192.4\" x2=\"17.7\" y2=\"234.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"182.7\" y1=\"192.4\" x2=\"297.7\" y2=\"234.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"167.7\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"9.2\" y=\"242.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"306.2\" y=\"242.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text></svg>",
      "answer": "19개",
      "solution": "<ol><li>각이 생기는 점마다 그 점에서 나가는 반직선을 세어, 두 반직선으로 만들어지는 각의 수를 셉니다.</li><li>꼭짓점 ㄱ에서는 반직선이 3개이므로 각이 3개입니다.</li><li>꼭짓점 ㄴ, ㄷ에서는 반직선이 4개씩이므로 각이 6개씩, 모두 12개입니다.</li><li>안쪽의 위쪽 점에서는 반직선이 3개이므로 각이 3개, 아래쪽 점에서는 반직선이 2개이므로 각이 1개입니다.</li><li>따라서 180°보다 작은 각은 3+12+3+1=19(개)입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 삼각형 ㄱㄴㄷ 안에 180°보다 작은 각은 모두 몇 개가 있나요?</p><svg viewBox=\"0 0 335.4 265.3\" style=\"width:100%;max-width:335px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형 ㄱㄴㄷ 안의 왼쪽 점은 세 꼭짓점과, 오른쪽 점은 ㄱ, ㄴ과 이은 그림\"><title>삼각형 ㄱㄴㄷ 안의 왼쪽 점은 세 꼭짓점과, 오른쪽 점은 ㄱ, ㄴ과 이은 그림</title><line x1=\"117.7\" y1=\"24.4\" x2=\"17.7\" y2=\"244.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"17.7\" y1=\"244.4\" x2=\"317.7\" y2=\"244.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"317.7\" y1=\"244.4\" x2=\"117.7\" y2=\"24.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"127.7\" y1=\"144.4\" x2=\"117.7\" y2=\"24.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"127.7\" y1=\"144.4\" x2=\"17.7\" y2=\"244.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"127.7\" y1=\"144.4\" x2=\"317.7\" y2=\"244.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"189.7\" y1=\"144.4\" x2=\"117.7\" y2=\"24.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"189.7\" y1=\"144.4\" x2=\"17.7\" y2=\"244.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"117.7\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"9.2\" y=\"252.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"326.2\" y=\"252.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text></svg>",
      "answer": "23개",
      "solution": "<ol><li>각이 생기는 점마다 그 점에서 나가는 반직선을 세어, 두 반직선으로 만들어지는 각의 수를 셉니다.</li><li>꼭짓점 ㄱ, ㄴ에서는 반직선이 4개씩이므로 각이 6개씩, 모두 12개입니다. 꼭짓점 ㄷ에서는 반직선이 3개이므로 각이 3개입니다.</li><li>안쪽의 왼쪽 점에서는 반직선이 3개이므로 각이 3개, 오른쪽 점에서는 반직선이 2개이므로 각이 1개입니다.</li><li>두 선분이 서로 엇갈려 만나는 점에서는 일직선이 되는 두 각(180°)을 빼고 4개의 각이 생깁니다.</li><li>따라서 180°보다 작은 각은 12+3+3+1+4=23(개)입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e1-example-1-3": {
    "key": "silryeok41U2E1Example13",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 보기 중에서 항상 옳은 것을 모두 고르세요.</p><p><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">① (예각)+(예각)=(둔각)</span> <span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">② (둔각)-(예각)=(예각)</span> <span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">③ (예각)+(둔각)&gt;(평각)</span> <span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">④ (평각)-(둔각)=(예각)</span> <span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑤ (직각)+(예각)=(둔각)</span> <span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑥ (둔각)-(예각)&gt;(직각)</span></p>",
      "answer": "④, ⑤",
      "solution": "<ol><li>예각은 0°보다 크고 90°보다 작은 각, 직각은 90°, 둔각은 90°보다 크고 180°보다 작은 각, 평각은 180°입니다.</li><li>④: 평각은 180°, 둔각은 90°보다 크고 180°보다 작으므로 (평각)-(둔각)은 0°보다 크고 90°보다 작아 항상 예각입니다.</li><li>⑤: 직각은 90°, 예각은 0°보다 크고 90°보다 작으므로 (직각)+(예각)은 90°보다 크고 180°보다 작아 항상 둔각입니다.</li><li>①은 10°+10°=20°, ②는 100°-5°=95°, ③은 10°+100°=110°, ⑥은 100°-80°=20°처럼 맞지 않는 경우가 있습니다.</li><li>따라서 항상 옳은 것은 ④, ⑤입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 보기 중에서 항상 옳은 것을 모두 고르세요.</p><p><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">① (직각)-(예각)=(예각)</span> <span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">② (예각)+(예각)=(직각)</span> <span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">③ (평각)-(예각)=(둔각)</span> <span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">④ (둔각)-(예각)=(둔각)</span> <span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑤ (둔각)+(예각)&gt;(직각)</span> <span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑥ (예각)+(예각)&lt;(직각)</span></p>",
      "answer": "①, ③, ⑤",
      "solution": "<ol><li>예각은 0°보다 크고 90°보다 작은 각, 직각은 90°, 둔각은 90°보다 크고 180°보다 작은 각, 평각은 180°입니다.</li><li>①: (직각)-(예각)은 90°에서 0°보다 크고 90°보다 작은 각을 빼므로 0°보다 크고 90°보다 작아 항상 예각입니다.</li><li>③: (평각)-(예각)은 180°에서 0°보다 크고 90°보다 작은 각을 빼므로 90°보다 크고 180°보다 작아 항상 둔각입니다.</li><li>⑤: 둔각은 90°보다 크므로 예각을 더하면 항상 90°보다 큽니다.</li><li>②는 20°+30°=50°, ④는 100°-60°=40°, ⑥은 50°+60°=110°처럼 맞지 않는 경우가 있습니다.</li><li>따라서 항상 옳은 것은 ①, ③, ⑤입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 보기 중에서 항상 옳은 것을 모두 고르세요.</p><p><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">① (둔각)-(직각)=(예각)</span> <span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">② (예각)+(둔각)=(평각)</span> <span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">③ (평각)-(직각)=(예각)</span> <span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">④ (둔각)+(둔각)&gt;(평각)</span> <span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑤ (예각)-(예각)=(예각)</span> <span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑥ (평각)-(예각)&gt;(직각)</span></p>",
      "answer": "①, ④, ⑥",
      "solution": "<ol><li>예각은 0°보다 크고 90°보다 작은 각, 직각은 90°, 둔각은 90°보다 크고 180°보다 작은 각, 평각은 180°입니다.</li><li>①: (둔각)-(직각)은 90°보다 크고 180°보다 작은 각에서 90°를 빼므로 0°보다 크고 90°보다 작아 항상 예각입니다.</li><li>④: 둔각은 90°보다 크므로 둔각 두 개를 더하면 항상 180°보다 큽니다.</li><li>⑥: (평각)-(예각)은 180°에서 90°보다 작은 각을 빼므로 항상 90°보다 큽니다.</li><li>②는 30°+100°=130°, ③은 180°-90°=90°(직각), ⑤는 40°-40°=0°처럼 맞지 않는 경우가 있습니다.</li><li>따라서 항상 옳은 것은 ①, ④, ⑥입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e1-example-1-4": {
    "key": "silryeok41U2E1Example14",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림은 직각을 크기가 같은 6개의 각으로 나눈 것이다. 그림에서 찾을 수 있는 예각은 모두 몇 개인가요?</p><svg viewBox=\"0 0 187.2 193.6\" style=\"width:100%;max-width:187px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직각을 같은 크기의 각으로 나눈 그림\"><line x1=\"17\" y1=\"173.4\" x2=\"17\" y2=\"23.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"17\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"17\" y1=\"173.4\" x2=\"55.8\" y2=\"28.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"58.6\" y=\"17.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"17\" y1=\"173.4\" x2=\"92\" y2=\"43.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"97.5\" y=\"34\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"17\" y1=\"173.4\" x2=\"123\" y2=\"67.3\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"130.8\" y=\"59.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"17\" y1=\"173.4\" x2=\"146.9\" y2=\"98.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"156.4\" y=\"92.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><line x1=\"17\" y1=\"173.4\" x2=\"161.9\" y2=\"134.6\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"172.5\" y=\"131.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><line x1=\"17\" y1=\"173.4\" x2=\"167\" y2=\"173.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"178\" y=\"173.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅅ</text><path d=\"M17 164.4 L26 164.4 L26 173.4\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><text x=\"9.2\" y=\"181.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "20개",
      "solution": "<ol><li>점 ㅇ에서 나간 반직선은 7개이므로 두 반직선으로 만들 수 있는 각은 6+5+4+3+2+1=21(개)입니다.</li><li>이 중 각 ㄱㅇㅅ은 직각이고, 나머지 각은 모두 90°보다 작으므로 예각입니다.</li><li>따라서 예각은 21-1=20(개)입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림은 직각을 크기가 같은 5개의 각으로 나눈 것이다. 그림에서 찾을 수 있는 예각은 모두 몇 개인가요?</p><svg viewBox=\"0 0 187.2 193.6\" style=\"width:100%;max-width:187px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직각을 같은 크기의 각으로 나눈 그림\"><line x1=\"17\" y1=\"173.4\" x2=\"17\" y2=\"23.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"17\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"17\" y1=\"173.4\" x2=\"63.3\" y2=\"30.7\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"66.7\" y=\"20.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"17\" y1=\"173.4\" x2=\"105.1\" y2=\"52\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"111.6\" y=\"43.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"17\" y1=\"173.4\" x2=\"138.3\" y2=\"85.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"147.2\" y=\"78.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"17\" y1=\"173.4\" x2=\"159.6\" y2=\"127\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"170.1\" y=\"123.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><line x1=\"17\" y1=\"173.4\" x2=\"167\" y2=\"173.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"178\" y=\"173.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><path d=\"M17 164.4 L26 164.4 L26 173.4\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><text x=\"9.2\" y=\"181.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "14개",
      "solution": "<ol><li>점 ㅇ에서 나간 반직선은 6개이므로 두 반직선으로 만들 수 있는 각은 5+4+3+2+1=15(개)입니다.</li><li>이 중 각 ㄱㅇㅂ은 직각이고, 나머지 각은 모두 90°보다 작으므로 예각입니다.</li><li>따라서 예각은 15-1=14(개)입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림은 직각을 크기가 같은 8개의 각으로 나눈 것이다. 그림에서 찾을 수 있는 예각은 모두 몇 개인가요?</p><svg viewBox=\"0 0 187.2 193.6\" style=\"width:100%;max-width:187px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직각을 같은 크기의 각으로 나눈 그림\"><line x1=\"17\" y1=\"173.4\" x2=\"17\" y2=\"23.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"17\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"17\" y1=\"173.4\" x2=\"46.2\" y2=\"26.3\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"48.4\" y=\"15.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"17\" y1=\"173.4\" x2=\"74.4\" y2=\"34.8\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"78.6\" y=\"24.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"17\" y1=\"173.4\" x2=\"100.3\" y2=\"48.7\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"106.4\" y=\"39.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"17\" y1=\"173.4\" x2=\"123\" y2=\"67.3\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"130.8\" y=\"59.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><line x1=\"17\" y1=\"173.4\" x2=\"141.7\" y2=\"90.1\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"150.8\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><line x1=\"17\" y1=\"173.4\" x2=\"155.6\" y2=\"116\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"165.7\" y=\"111.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅅ</text><line x1=\"17\" y1=\"173.4\" x2=\"164.1\" y2=\"144.1\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"174.9\" y=\"142\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅈ</text><line x1=\"17\" y1=\"173.4\" x2=\"167\" y2=\"173.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"178\" y=\"173.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅊ</text><path d=\"M17 164.4 L26 164.4 L26 173.4\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><text x=\"9.2\" y=\"181.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "35개",
      "solution": "<ol><li>점 ㅇ에서 나간 반직선은 9개이므로 두 반직선으로 만들 수 있는 각은 8+7+6+5+4+3+2+1=36(개)입니다.</li><li>이 중 각 ㄱㅇㅊ은 직각이고, 나머지 각은 모두 90°보다 작으므로 예각입니다.</li><li>따라서 예각은 36-1=35(개)입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e1-mission-1": {
    "key": "silryeok41U2E1Mission1",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림은 직사각형 3개를 포함하는 가장 작은 직각삼각형을 그린 것이다. 그림에서 찾을 수 있는 직각은 모두 몇 개인가요?</p><svg viewBox=\"0 0 308 160\" style=\"width:100%;max-width:308px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직사각형 3개를 포함하는 직각삼각형\"><line x1=\"4\" y1=\"156\" x2=\"4\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"156\" x2=\"304\" y2=\"156\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"4\" x2=\"304\" y2=\"156\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"48.1\" x2=\"91\" y2=\"48.1\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"91\" y1=\"156\" x2=\"91\" y2=\"48.1\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"156\" x2=\"91\" y2=\"48.1\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"91\" y1=\"93.7\" x2=\"181\" y2=\"93.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"181\" y1=\"156\" x2=\"181\" y2=\"93.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"91\" y1=\"156\" x2=\"181\" y2=\"93.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"181\" y1=\"127.1\" x2=\"247\" y2=\"127.1\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"247\" y1=\"156\" x2=\"247\" y2=\"127.1\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"181\" y1=\"156\" x2=\"247\" y2=\"127.1\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
      "answer": "16개",
      "solution": "<ol><li>직각이 생기는 점마다 직각의 수를 셉니다. 직사각형의 대각선과 삼각형의 빗변은 직각을 만들지 않습니다.</li><li>큰 직각삼각형의 직각인 꼭짓점: 1개</li><li>삼각형의 세로 변 위에서 첫 직사각형의 윗변이 만나는 점: 직각 2개</li><li>빗변 위에 있는 직사각형의 꼭짓점 3곳: 1개씩 3개</li><li>직사각형의 세로 변 위에서 다음 직사각형의 윗변이 만나는 점 2곳: 2개씩 4개</li><li>밑변 위에서 직사각형의 세로 변이 만나는 점 3곳: 2개씩 6개</li><li>따라서 직각은 모두 1+2+3+4+6=16(개)입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림은 직사각형 2개를 포함하는 가장 작은 직각삼각형을 그린 것이다. 그림에서 찾을 수 있는 직각은 모두 몇 개인가요?</p><svg viewBox=\"0 0 308 160\" style=\"width:100%;max-width:308px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직사각형 2개를 포함하는 직각삼각형\"><line x1=\"4\" y1=\"156\" x2=\"4\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"156\" x2=\"304\" y2=\"156\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"4\" x2=\"304\" y2=\"156\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"64.8\" x2=\"124\" y2=\"64.8\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"124\" y1=\"156\" x2=\"124\" y2=\"64.8\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"156\" x2=\"124\" y2=\"64.8\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"124\" y1=\"113.4\" x2=\"220\" y2=\"113.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"220\" y1=\"156\" x2=\"220\" y2=\"113.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"124\" y1=\"156\" x2=\"220\" y2=\"113.4\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
      "answer": "11개",
      "solution": "<ol><li>직각이 생기는 점마다 직각의 수를 셉니다. 직사각형의 대각선과 삼각형의 빗변은 직각을 만들지 않습니다.</li><li>큰 직각삼각형의 직각인 꼭짓점: 1개</li><li>삼각형의 세로 변 위에서 첫 직사각형의 윗변이 만나는 점: 직각 2개</li><li>빗변 위에 있는 직사각형의 꼭짓점 2곳: 1개씩 2개</li><li>직사각형의 세로 변 위에서 다음 직사각형의 윗변이 만나는 점 1곳: 2개씩 2개</li><li>밑변 위에서 직사각형의 세로 변이 만나는 점 2곳: 2개씩 4개</li><li>따라서 직각은 모두 1+2+2+2+4=11(개)입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림은 직사각형 4개를 포함하는 가장 작은 직각삼각형을 그린 것이다. 그림에서 찾을 수 있는 직각은 모두 몇 개인가요?</p><svg viewBox=\"0 0 308 160\" style=\"width:100%;max-width:308px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직사각형 4개를 포함하는 직각삼각형\"><line x1=\"4\" y1=\"156\" x2=\"4\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"156\" x2=\"304\" y2=\"156\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"4\" x2=\"304\" y2=\"156\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"42\" x2=\"79\" y2=\"42\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"79\" y1=\"156\" x2=\"79\" y2=\"42\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"156\" x2=\"79\" y2=\"42\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"79\" y1=\"80\" x2=\"154\" y2=\"80\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"156\" x2=\"154\" y2=\"80\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"79\" y1=\"156\" x2=\"154\" y2=\"80\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"110.4\" x2=\"214\" y2=\"110.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"214\" y1=\"156\" x2=\"214\" y2=\"110.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"156\" x2=\"214\" y2=\"110.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"214\" y1=\"134.7\" x2=\"262\" y2=\"134.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"262\" y1=\"156\" x2=\"262\" y2=\"134.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"214\" y1=\"156\" x2=\"262\" y2=\"134.7\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
      "answer": "21개",
      "solution": "<ol><li>직각이 생기는 점마다 직각의 수를 셉니다. 직사각형의 대각선과 삼각형의 빗변은 직각을 만들지 않습니다.</li><li>큰 직각삼각형의 직각인 꼭짓점: 1개</li><li>삼각형의 세로 변 위에서 첫 직사각형의 윗변이 만나는 점: 직각 2개</li><li>빗변 위에 있는 직사각형의 꼭짓점 4곳: 1개씩 4개</li><li>직사각형의 세로 변 위에서 다음 직사각형의 윗변이 만나는 점 3곳: 2개씩 6개</li><li>밑변 위에서 직사각형의 세로 변이 만나는 점 4곳: 2개씩 8개</li><li>따라서 직각은 모두 1+2+4+6+8=21(개)입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e1-mission-2": {
    "key": "silryeok41U2E1Mission2",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림은 직선 ㄱㅂ 위의 점 ㅅ에서 똑같은 크기의 5개의 각으로 나눈 것이다. 찾을 수 있는 크고 작은 예각은 모두 몇 개인가요?</p><svg viewBox=\"0 0 300.4 153.8\" style=\"width:100%;max-width:300px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"평각을 같은 크기의 각으로 나눈 그림\"><line x1=\"20.2\" y1=\"129.4\" x2=\"280.2\" y2=\"129.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"9.2\" y=\"129.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"150.2\" y1=\"129.4\" x2=\"59.6\" y2=\"63.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"50.7\" y=\"57.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"150.2\" y1=\"129.4\" x2=\"115.6\" y2=\"22.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"112.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"150.2\" y1=\"129.4\" x2=\"184.8\" y2=\"22.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"188.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"150.2\" y1=\"129.4\" x2=\"240.8\" y2=\"63.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"249.7\" y=\"57.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"291.2\" y=\"129.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><text x=\"150.2\" y=\"141.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅅ</text></svg>",
      "answer": "9개",
      "solution": "<ol><li>가장 작은 각 하나의 크기는 180°÷5=36°입니다.</li><li>예각은 90°보다 작은 각이므로 작은 각 1개로 된 각(36°)은 5개, 작은 각 2개로 된 각(72°)은 4개입니다.</li><li>따라서 예각은 5+4=9(개)입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림은 직선 ㄱㅅ 위의 점 ㅇ에서 똑같은 크기의 6개의 각으로 나눈 것이다. 찾을 수 있는 크고 작은 예각은 모두 몇 개인가요?</p><svg viewBox=\"0 0 300.4 159.8\" style=\"width:100%;max-width:300px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"평각을 같은 크기의 각으로 나눈 그림\"><line x1=\"20.2\" y1=\"135.4\" x2=\"280.2\" y2=\"135.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"9.2\" y=\"135.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"150.2\" y1=\"135.4\" x2=\"53.2\" y2=\"79.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"43.7\" y=\"73.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"150.2\" y1=\"135.4\" x2=\"94.2\" y2=\"38.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"88.7\" y=\"28.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"150.2\" y1=\"135.4\" x2=\"150.2\" y2=\"23.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"150.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"150.2\" y1=\"135.4\" x2=\"206.2\" y2=\"38.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"211.7\" y=\"28.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><line x1=\"150.2\" y1=\"135.4\" x2=\"247.2\" y2=\"79.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"256.7\" y=\"73.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><text x=\"291.2\" y=\"135.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅅ</text><text x=\"150.2\" y=\"147.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "11개",
      "solution": "<ol><li>가장 작은 각 하나의 크기는 180°÷6=30°입니다.</li><li>예각은 90°보다 작은 각이므로 작은 각 1개로 된 각(30°)은 6개, 작은 각 2개로 된 각(60°)은 5개입니다.</li><li>따라서 예각은 6+5=11(개)입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림은 직선 ㄱㅋ 위의 점 ㅇ에서 똑같은 크기의 9개의 각으로 나눈 것이다. 찾을 수 있는 크고 작은 예각은 모두 몇 개인가요?</p><svg viewBox=\"0 0 300.4 157.9\" style=\"width:100%;max-width:300px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"평각을 같은 크기의 각으로 나눈 그림\"><line x1=\"20.2\" y1=\"133.5\" x2=\"280.2\" y2=\"133.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"9.2\" y=\"133.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"150.2\" y1=\"133.5\" x2=\"45\" y2=\"95.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"34.6\" y=\"91.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"150.2\" y1=\"133.5\" x2=\"64.4\" y2=\"61.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"56\" y=\"54.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"150.2\" y1=\"133.5\" x2=\"94.2\" y2=\"36.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"88.7\" y=\"27\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"150.2\" y1=\"133.5\" x2=\"130.8\" y2=\"23.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"128.8\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><line x1=\"150.2\" y1=\"133.5\" x2=\"169.6\" y2=\"23.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"171.6\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><line x1=\"150.2\" y1=\"133.5\" x2=\"206.2\" y2=\"36.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"211.7\" y=\"27\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅅ</text><line x1=\"150.2\" y1=\"133.5\" x2=\"236\" y2=\"61.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"244.4\" y=\"54.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅈ</text><line x1=\"150.2\" y1=\"133.5\" x2=\"255.4\" y2=\"95.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"265.8\" y=\"91.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅊ</text><text x=\"291.2\" y=\"133.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅋ</text><text x=\"150.2\" y=\"145.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "30개",
      "solution": "<ol><li>가장 작은 각 하나의 크기는 180°÷9=20°입니다.</li><li>예각은 90°보다 작은 각이므로 작은 각 1개로 된 각(20°)은 9개, 작은 각 2개로 된 각(40°)은 8개, 작은 각 3개로 된 각(60°)은 7개, 작은 각 4개로 된 각(80°)은 6개입니다.</li><li>따라서 예각은 9+8+7+6=30(개)입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e1-mission-3": {
    "key": "silryeok41U2E1Mission3",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 보기 중에서 옳지 않은 것을 모두 고르세요.</p><p><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">① (평각)-(예각)=(둔각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">② (예각)+(둔각)=(평각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">③ (직각)+(예각)=(둔각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">④ (둔각)-(예각)=(직각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑤ (평각)-(둔각)=(예각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑥ (둔각)+(둔각)=(평각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑦ (직각)-(예각)=(예각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑧ (예각)+(예각)=(직각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑨ (예각)+(예각)&gt;(직각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑩ (예각)+(예각)&lt;(직각)</span></p>",
      "answer": "②, ④, ⑥, ⑧, ⑨, ⑩",
      "solution": "<ol><li>예각은 0°보다 크고 90°보다 작은 각, 직각은 90°, 둔각은 90°보다 크고 180°보다 작은 각, 평각은 180°입니다. 항상 성립해야 옳은 식입니다.</li><li>①, ③, ⑤, ⑦은 어떤 각을 넣어도 항상 성립합니다.</li><li>②: 30°+100°=130°처럼 성립하지 않는 경우가 있습니다.</li><li>④: 120°-10°=110°처럼 성립하지 않는 경우가 있습니다.</li><li>⑥: 둔각 두 개의 합은 항상 180°보다 큽니다</li><li>⑧: 20°+30°=50°처럼 성립하지 않는 경우가 있습니다.</li><li>⑨: 20°+30°=50°처럼 성립하지 않는 경우가 있습니다.</li><li>⑩: 50°+60°=110°처럼 성립하지 않는 경우가 있습니다.</li><li>따라서 옳지 않은 것은 ②, ④, ⑥, ⑧, ⑨, ⑩입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 보기 중에서 옳지 않은 것을 모두 고르세요.</p><p><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">① (평각)-(직각)=(직각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">② (둔각)-(직각)=(예각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">③ (예각)+(예각)=(둔각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">④ (직각)+(둔각)&gt;(평각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑤ (평각)-(예각)=(직각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑥ (둔각)+(예각)=(평각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑦ (직각)-(예각)&lt;(직각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑧ (둔각)-(예각)=(예각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑨ (예각)+(직각)&lt;(평각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑩ (둔각)+(둔각)&gt;(평각)</span></p>",
      "answer": "③, ⑤, ⑥, ⑧",
      "solution": "<ol><li>예각은 0°보다 크고 90°보다 작은 각, 직각은 90°, 둔각은 90°보다 크고 180°보다 작은 각, 평각은 180°입니다. 항상 성립해야 옳은 식입니다.</li><li>①, ②, ④, ⑦, ⑨, ⑩은 어떤 각을 넣어도 항상 성립합니다.</li><li>③: 20°+30°=50°처럼 성립하지 않는 경우가 있습니다.</li><li>⑤: 180°-30°=150°처럼 성립하지 않는 경우가 있습니다.</li><li>⑥: 100°+30°=130°처럼 성립하지 않는 경우가 있습니다.</li><li>⑧: 150°-10°=140°처럼 성립하지 않는 경우가 있습니다.</li><li>따라서 옳지 않은 것은 ③, ⑤, ⑥, ⑧입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 보기 중에서 옳지 않은 것을 모두 고르세요.</p><p><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">① (예각)+(예각)&lt;(평각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">② (둔각)-(둔각)=(예각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">③ (평각)-(둔각)&lt;(직각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">④ (직각)+(직각)=(평각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑤ (둔각)+(예각)&gt;(평각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑥ (평각)-(예각)&gt;(직각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑦ (예각)+(둔각)=(둔각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑧ (직각)-(예각)&gt;(예각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑨ (둔각)-(직각)&lt;(직각)</span><br><span style=\"display:inline-block;white-space:nowrap;margin-right:1.2em\">⑩ (둔각)+(직각)&gt;(평각)</span></p>",
      "answer": "②, ⑤, ⑦, ⑧",
      "solution": "<ol><li>예각은 0°보다 크고 90°보다 작은 각, 직각은 90°, 둔각은 90°보다 크고 180°보다 작은 각, 평각은 180°입니다. 항상 성립해야 옳은 식입니다.</li><li>①, ③, ④, ⑥, ⑨, ⑩은 어떤 각을 넣어도 항상 성립합니다.</li><li>②: 120°-120°=0°처럼 성립하지 않는 경우가 있습니다.</li><li>⑤: 100°+20°=120°처럼 성립하지 않는 경우가 있습니다.</li><li>⑦: 80°+100°=180°처럼 성립하지 않는 경우가 있습니다.</li><li>⑧: 90°-60°=30°처럼 성립하지 않는 경우가 있습니다.</li><li>따라서 옳지 않은 것은 ②, ⑤, ⑦, ⑧입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e1-mission-4": {
    "key": "silryeok41U2E1Mission4",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림은 두 개의 직각을 크기가 같은 3개의 각과 2개의 각으로 각각 나눈 것이다. 그림에서 찾을 수 있는 둔각의 개수는 몇 개인가요?</p><svg viewBox=\"0 0 308 153\" style=\"width:100%;max-width:308px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"두 직각을 같은 크기의 각으로 나눈 그림\"><line x1=\"4\" y1=\"149\" x2=\"304\" y2=\"149\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"149\" x2=\"245.9\" y2=\"57.1\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"149\" x2=\"154\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"149\" x2=\"89\" y2=\"36.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"149\" x2=\"41.4\" y2=\"84\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M154 139 L164 139 L164 149\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/></svg>",
      "answer": "4개",
      "solution": "<ol><li>왼쪽 직각은 90°÷3=30°씩, 오른쪽 직각은 90°÷2=45°씩 나누어져 있습니다.</li><li>오른쪽 가로선에서부터 각 반직선까지의 각도를 차례로 쓰면 0°, 45°, 90°, 120°, 150°, 180°입니다.</li><li>두 반직선이 이루는 각 중에서 90°보다 크고 180°보다 작은 것을 찾으면 120°, 150°, 105°, 135°입니다.</li><li>따라서 둔각은 4개입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림은 두 개의 직각을 크기가 같은 3개의 각과 3개의 각으로 각각 나눈 것이다. 그림에서 찾을 수 있는 둔각의 개수는 몇 개인가요?</p><svg viewBox=\"0 0 308 153\" style=\"width:100%;max-width:308px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"두 직각을 같은 크기의 각으로 나눈 그림\"><line x1=\"4\" y1=\"149\" x2=\"304\" y2=\"149\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"149\" x2=\"266.6\" y2=\"84\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"149\" x2=\"219\" y2=\"36.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"149\" x2=\"154\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"149\" x2=\"89\" y2=\"36.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"149\" x2=\"41.4\" y2=\"84\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M154 139 L164 139 L164 149\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/></svg>",
      "answer": "5개",
      "solution": "<ol><li>왼쪽 직각은 90°÷3=30°씩, 오른쪽 직각은 90°÷3=30°씩 나누어져 있습니다.</li><li>오른쪽 가로선에서부터 각 반직선까지의 각도를 차례로 쓰면 0°, 30°, 60°, 90°, 120°, 150°, 180°입니다.</li><li>두 반직선이 이루는 각 중에서 90°보다 크고 180°보다 작은 것을 찾으면 120°, 150°, 120°, 150°, 120°입니다.</li><li>따라서 둔각은 5개입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림은 두 개의 직각을 크기가 같은 5개의 각과 3개의 각으로 각각 나눈 것이다. 그림에서 찾을 수 있는 둔각의 개수는 몇 개인가요?</p><svg viewBox=\"0 0 308 153\" style=\"width:100%;max-width:308px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"두 직각을 같은 크기의 각으로 나눈 그림\"><line x1=\"4\" y1=\"149\" x2=\"304\" y2=\"149\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"149\" x2=\"266.6\" y2=\"84\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"149\" x2=\"219\" y2=\"36.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"149\" x2=\"154\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"149\" x2=\"113.8\" y2=\"25.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"149\" x2=\"77.6\" y2=\"43.8\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"149\" x2=\"48.8\" y2=\"72.6\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154\" y1=\"149\" x2=\"30.4\" y2=\"108.8\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M154 139 L164 139 L164 149\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/></svg>",
      "answer": "10개",
      "solution": "<ol><li>왼쪽 직각은 90°÷5=18°씩, 오른쪽 직각은 90°÷3=30°씩 나누어져 있습니다.</li><li>오른쪽 가로선에서부터 각 반직선까지의 각도를 차례로 쓰면 0°, 30°, 60°, 90°, 108°, 126°, 144°, 162°, 180°입니다.</li><li>두 반직선이 이루는 각 중에서 90°보다 크고 180°보다 작은 것을 찾으면 108°, 126°, 144°, 162°, 96°, 114°, 132°, 150°, 102°, 120°입니다.</li><li>따라서 둔각은 10개입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e1-mission-5": {
    "key": "silryeok41U2E1Mission5",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림은 선분 ㄱㄴ 위의 한 점 ㄷ에서 5개의 선분 ㄷㄹ, ㄷㅁ, ㄷㅂ, ㄷㅅ, ㄷㅇ을 그은 것이다. 그림에서 180°보다 작은 각은 모두 몇 개인가요?</p><svg viewBox=\"0 0 270.4 221\" style=\"width:100%;max-width:270px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"선분 ㄱㄴ 위의 한 점에서 그은 선분\"><line x1=\"20.2\" y1=\"116.8\" x2=\"250.2\" y2=\"116.8\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"9.2\" y=\"116.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"261.2\" y=\"116.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"135.2\" y1=\"116.8\" x2=\"52.9\" y2=\"69.3\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"43.4\" y=\"63.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"135.2\" y1=\"116.8\" x2=\"118.7\" y2=\"23.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"116.8\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><line x1=\"135.2\" y1=\"116.8\" x2=\"185.5\" y2=\"36.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"191.4\" y=\"26.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><line x1=\"135.2\" y1=\"116.8\" x2=\"182.7\" y2=\"199.1\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"188.2\" y=\"208.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅅ</text><line x1=\"135.2\" y1=\"116.8\" x2=\"52.9\" y2=\"164.3\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"43.4\" y=\"169.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text><text x=\"131.1\" y=\"132.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text></svg>",
      "answer": "20개",
      "solution": "<ol><li>점 ㄷ에서 나가는 반직선은 ㄷㄱ, ㄷㄴ과 ㄷㄹ, ㄷㅁ, ㄷㅂ, ㄷㅅ, ㄷㅇ으로 모두 7개입니다.</li><li>두 반직선으로 만들 수 있는 각은 6+5+4+3+2+1=21(개)입니다.</li><li>이 중 각 ㄱㄷㄴ은 평각(180°)이고, 나머지 두 반직선은 일직선을 이루지 않으므로 모두 180°보다 작습니다.</li><li>따라서 180°보다 작은 각은 21-1=20(개)입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림은 선분 ㄱㄴ 위의 한 점 ㄷ에서 4개의 선분 ㄷㄹ, ㄷㅁ, ㄷㅂ, ㄷㅅ을 그은 것이다. 그림에서 180°보다 작은 각은 모두 몇 개인가요?</p><svg viewBox=\"0 0 270.4 226.8\" style=\"width:100%;max-width:270px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"선분 ㄱㄴ 위의 한 점에서 그은 선분\"><line x1=\"20.2\" y1=\"114.8\" x2=\"250.2\" y2=\"114.8\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"9.2\" y=\"114.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"261.2\" y=\"114.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"135.2\" y1=\"114.8\" x2=\"62.4\" y2=\"53.7\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"54\" y=\"46.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"135.2\" y1=\"114.8\" x2=\"159.8\" y2=\"23\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"162.6\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><line x1=\"135.2\" y1=\"114.8\" x2=\"167.7\" y2=\"204.1\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"171.5\" y=\"214.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><line x1=\"135.2\" y1=\"114.8\" x2=\"57.4\" y2=\"169.3\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"48.4\" y=\"175.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅅ</text><text x=\"149.1\" y=\"104.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text></svg>",
      "answer": "14개",
      "solution": "<ol><li>점 ㄷ에서 나가는 반직선은 ㄷㄱ, ㄷㄴ과 ㄷㄹ, ㄷㅁ, ㄷㅂ, ㄷㅅ으로 모두 6개입니다.</li><li>두 반직선으로 만들 수 있는 각은 5+4+3+2+1=15(개)입니다.</li><li>이 중 각 ㄱㄷㄴ은 평각(180°)이고, 나머지 두 반직선은 일직선을 이루지 않으므로 모두 180°보다 작습니다.</li><li>따라서 180°보다 작은 각은 15-1=14(개)입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림은 선분 ㄱㄴ 위의 한 점 ㄷ에서 6개의 선분 ㄷㄹ, ㄷㅁ, ㄷㅂ, ㄷㅅ, ㄷㅇ, ㄷㅈ을 그은 것이다. 그림에서 180°보다 작은 각은 모두 몇 개인가요?</p><svg viewBox=\"0 0 270.4 199.4\" style=\"width:100%;max-width:270px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"선분 ㄱㄴ 위의 한 점에서 그은 선분\"><line x1=\"20.2\" y1=\"112\" x2=\"250.2\" y2=\"112\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"9.2\" y=\"112\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"261.2\" y=\"112\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"135.2\" y1=\"112\" x2=\"49.1\" y2=\"71.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"39.1\" y=\"67.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"135.2\" y1=\"112\" x2=\"95.1\" y2=\"25.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"90.4\" y=\"15.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><line x1=\"135.2\" y1=\"112\" x2=\"167.7\" y2=\"22.7\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"171.5\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><line x1=\"135.2\" y1=\"112\" x2=\"217.5\" y2=\"64.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"227\" y=\"59\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅅ</text><line x1=\"135.2\" y1=\"112\" x2=\"202.4\" y2=\"179.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"210.2\" y=\"187\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text><line x1=\"135.2\" y1=\"112\" x2=\"68\" y2=\"179.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"60.2\" y=\"187\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅈ</text><text x=\"135.2\" y=\"128.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text></svg>",
      "answer": "27개",
      "solution": "<ol><li>점 ㄷ에서 나가는 반직선은 ㄷㄱ, ㄷㄴ과 ㄷㄹ, ㄷㅁ, ㄷㅂ, ㄷㅅ, ㄷㅇ, ㄷㅈ으로 모두 8개입니다.</li><li>두 반직선으로 만들 수 있는 각은 7+6+5+4+3+2+1=28(개)입니다.</li><li>이 중 각 ㄱㄷㄴ은 평각(180°)이고, 나머지 두 반직선은 일직선을 이루지 않으므로 모두 180°보다 작습니다.</li><li>따라서 180°보다 작은 각은 28-1=27(개)입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e1-mission-6": {
    "key": "silryeok41U2E1Mission6",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림과 같이 일정한 간격으로 직각 안에 반직선을 1개, 2개, 3개, … 를 그렸다. 반직선이 1개일 때 찾을 수 있는 예각은 2개이고, 반직선이 2개일 때 예각은 5개이다. 같은 방법으로 반직선을 10개 그었을 때 찾을 수 있는 예각은 모두 몇 개인가요?</p><svg viewBox=\"0 0 389.4 98\" style=\"width:100%;max-width:389px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직각 안에 반직선을 1개, 2개, 3개 그은 그림\"><line x1=\"4\" y1=\"94\" x2=\"4\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"94\" x2=\"96\" y2=\"94\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"94\" x2=\"69.1\" y2=\"28.9\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M4 88 L10 88 L10 94\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><line x1=\"126\" y1=\"94\" x2=\"126\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"126\" y1=\"94\" x2=\"218\" y2=\"94\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"126\" y1=\"94\" x2=\"202.2\" y2=\"50\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"126\" y1=\"94\" x2=\"170\" y2=\"17.8\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M126 88 L132 88 L132 94\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><line x1=\"248\" y1=\"94\" x2=\"248\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"248\" y1=\"94\" x2=\"340\" y2=\"94\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"248\" y1=\"94\" x2=\"329.3\" y2=\"60.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"248\" y1=\"94\" x2=\"310.2\" y2=\"31.8\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"248\" y1=\"94\" x2=\"281.7\" y2=\"12.7\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M248 88 L254 88 L254 94\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><text x=\"376\" y=\"58\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">……</text></svg>",
      "answer": "65개",
      "solution": "<ol><li>직각 안에 반직선을 □개 그으면 직각의 두 변까지 합해 반직선이 (□+2)개가 됩니다.</li><li>두 반직선으로 만들 수 있는 각 중에서 직각의 두 변이 이루는 직각 1개를 빼면 나머지는 모두 예각입니다. 반직선이 1개일 때는 2+1=3에서 1을 빼면 2개, 2개일 때는 3+2+1=6에서 1을 빼면 5개로 문제와 맞습니다.</li><li>반직선이 10개이면 반직선은 모두 12개이므로 각은 11+10+9+8+7+6+5+4+3+2+1=66(개)입니다.</li><li>따라서 예각은 66-1=65(개)입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림과 같이 일정한 간격으로 직각 안에 반직선을 1개, 2개, 3개, … 를 그렸다. 반직선이 1개일 때 찾을 수 있는 예각은 2개이고, 반직선이 2개일 때 예각은 5개이다. 같은 방법으로 반직선을 8개 그었을 때 찾을 수 있는 예각은 모두 몇 개인가요?</p><svg viewBox=\"0 0 389.4 98\" style=\"width:100%;max-width:389px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직각 안에 반직선을 1개, 2개, 3개 그은 그림\"><line x1=\"4\" y1=\"94\" x2=\"4\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"94\" x2=\"96\" y2=\"94\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"94\" x2=\"69.1\" y2=\"28.9\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M4 88 L10 88 L10 94\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><line x1=\"126\" y1=\"94\" x2=\"126\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"126\" y1=\"94\" x2=\"218\" y2=\"94\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"126\" y1=\"94\" x2=\"202.2\" y2=\"50\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"126\" y1=\"94\" x2=\"170\" y2=\"17.8\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M126 88 L132 88 L132 94\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><line x1=\"248\" y1=\"94\" x2=\"248\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"248\" y1=\"94\" x2=\"340\" y2=\"94\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"248\" y1=\"94\" x2=\"329.3\" y2=\"60.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"248\" y1=\"94\" x2=\"310.2\" y2=\"31.8\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"248\" y1=\"94\" x2=\"281.7\" y2=\"12.7\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M248 88 L254 88 L254 94\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><text x=\"376\" y=\"58\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">……</text></svg>",
      "answer": "44개",
      "solution": "<ol><li>직각 안에 반직선을 □개 그으면 직각의 두 변까지 합해 반직선이 (□+2)개가 됩니다.</li><li>두 반직선으로 만들 수 있는 각 중에서 직각의 두 변이 이루는 직각 1개를 빼면 나머지는 모두 예각입니다. 반직선이 1개일 때는 2+1=3에서 1을 빼면 2개, 2개일 때는 3+2+1=6에서 1을 빼면 5개로 문제와 맞습니다.</li><li>반직선이 8개이면 반직선은 모두 10개이므로 각은 9+8+7+6+5+4+3+2+1=45(개)입니다.</li><li>따라서 예각은 45-1=44(개)입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림과 같이 일정한 간격으로 직각 안에 반직선을 1개, 2개, 3개, … 를 그렸다. 반직선이 1개일 때 찾을 수 있는 예각은 2개이고, 반직선이 2개일 때 예각은 5개이다. 같은 방법으로 반직선을 12개 그었을 때 찾을 수 있는 예각은 모두 몇 개인가요?</p><svg viewBox=\"0 0 389.4 98\" style=\"width:100%;max-width:389px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직각 안에 반직선을 1개, 2개, 3개 그은 그림\"><line x1=\"4\" y1=\"94\" x2=\"4\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"94\" x2=\"96\" y2=\"94\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"94\" x2=\"69.1\" y2=\"28.9\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M4 88 L10 88 L10 94\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><line x1=\"126\" y1=\"94\" x2=\"126\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"126\" y1=\"94\" x2=\"218\" y2=\"94\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"126\" y1=\"94\" x2=\"202.2\" y2=\"50\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"126\" y1=\"94\" x2=\"170\" y2=\"17.8\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M126 88 L132 88 L132 94\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><line x1=\"248\" y1=\"94\" x2=\"248\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"248\" y1=\"94\" x2=\"340\" y2=\"94\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"248\" y1=\"94\" x2=\"329.3\" y2=\"60.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"248\" y1=\"94\" x2=\"310.2\" y2=\"31.8\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"248\" y1=\"94\" x2=\"281.7\" y2=\"12.7\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M248 88 L254 88 L254 94\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><text x=\"376\" y=\"58\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">……</text></svg>",
      "answer": "90개",
      "solution": "<ol><li>직각 안에 반직선을 □개 그으면 직각의 두 변까지 합해 반직선이 (□+2)개가 됩니다.</li><li>두 반직선으로 만들 수 있는 각 중에서 직각의 두 변이 이루는 직각 1개를 빼면 나머지는 모두 예각입니다. 반직선이 1개일 때는 2+1=3에서 1을 빼면 2개, 2개일 때는 3+2+1=6에서 1을 빼면 5개로 문제와 맞습니다.</li><li>반직선이 12개이면 반직선은 모두 14개이므로 각은 13+12+11+10+9+8+7+6+5+4+3+2+1=91(개)입니다.</li><li>따라서 예각은 91-1=90(개)입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e2-exploration": {
    "key": "silryeok41U2E2Exploration",
    "resultContract": "multi-part",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림에서 각 ㄱㅈㅂ은 132°, 각 ㄹㅈㅅ은 110°, 각 ㄴㅈㄷ은 30°일 때, 다음 물음에 답하세요.</p><p>(1) 서로 다른 맞꼭지각은 모두 몇 쌍인가요?</p><p>(2) 각 ㄷㅈㄹ의 크기를 구하세요.</p><svg viewBox=\"0 0 270.4 271.3\" style=\"width:100%;max-width:270px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"점 ㅈ에서 만나는 직선 4개\"><line x1=\"250.2\" y1=\"135.6\" x2=\"20.2\" y2=\"135.6\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"261.2\" y=\"135.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"9.2\" y=\"135.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"212.2\" y1=\"50.2\" x2=\"58.2\" y2=\"221.1\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"219.5\" y=\"42\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><text x=\"50.9\" y=\"229.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"159.1\" y1=\"23.2\" x2=\"111.3\" y2=\"248.1\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"161.4\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅅ</text><text x=\"109\" y=\"258.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"37.7\" y1=\"74.7\" x2=\"232.7\" y2=\"196.6\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"28.3\" y=\"68.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text><text x=\"242.1\" y=\"202.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><text x=\"141.5\" y=\"150.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅈ</text></svg>",
      "answer": "(1) 12쌍 / (2) 70°",
      "solution": "<ol><li>(1) 점 ㅈ에서 나가는 반직선은 8개이므로 두 반직선으로 만들 수 있는 각은 7+6+5+4+3+2+1=28(개)이고, 이 중 일직선이 되는 각 4개를 빼면 24개입니다. 이 각들은 둘씩 맞꼭지각을 이루므로 맞꼭지각은 24÷2=12(쌍)입니다.</li><li>(2) 각 ㅂㅈㅁ=180°-132°=48°이고, 맞꼭지각인 각 ㄱㅈㄴ도 48°입니다.</li><li>각 ㅇㅈㄷ은 각 ㄹㅈㅅ과 맞꼭지각이므로 110°입니다. 각 ㅇㅈㄱ=110°-48°-30°=32°이고, 맞꼭지각인 각 ㄹㅈㅁ도 32°입니다.</li><li>직선 ㄱㅁ에서 각 ㄷㅈㄹ=180°-48°-30°-32°=70°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 ㄱㅈㅂ은 140°, 각 ㄹㅈㅅ은 105°, 각 ㄴㅈㄷ은 35°일 때, 다음 물음에 답하세요.</p><p>(1) 서로 다른 맞꼭지각은 모두 몇 쌍인가요?</p><p>(2) 각 ㄷㅈㄹ의 크기를 구하세요.</p><svg viewBox=\"0 0 270.4 268.2\" style=\"width:100%;max-width:270px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"점 ㅈ에서 만나는 직선 4개\"><line x1=\"250.2\" y1=\"134.1\" x2=\"20.2\" y2=\"134.1\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"261.2\" y=\"134.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"9.2\" y=\"134.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"223.3\" y1=\"60.2\" x2=\"47.1\" y2=\"208\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"231.7\" y=\"53.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><text x=\"38.7\" y=\"215.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"165\" y1=\"23\" x2=\"105.4\" y2=\"245.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"167.8\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅅ</text><text x=\"102.6\" y=\"255.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"35.6\" y1=\"76.6\" x2=\"234.8\" y2=\"191.6\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"26.1\" y=\"71.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text><text x=\"244.3\" y=\"197.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><text x=\"141.3\" y=\"148.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅈ</text></svg>",
      "answer": "(1) 12쌍 / (2) 75°",
      "solution": "<ol><li>(1) 점 ㅈ에서 나가는 반직선은 8개이므로 두 반직선으로 만들 수 있는 각은 7+6+5+4+3+2+1=28(개)이고, 이 중 일직선이 되는 각 4개를 빼면 24개입니다. 이 각들은 둘씩 맞꼭지각을 이루므로 맞꼭지각은 24÷2=12(쌍)입니다.</li><li>(2) 각 ㅂㅈㅁ=180°-140°=40°이고, 맞꼭지각인 각 ㄱㅈㄴ도 40°입니다.</li><li>각 ㅇㅈㄷ은 각 ㄹㅈㅅ과 맞꼭지각이므로 105°입니다. 각 ㅇㅈㄱ=105°-40°-35°=30°이고, 맞꼭지각인 각 ㄹㅈㅁ도 30°입니다.</li><li>직선 ㄱㅁ에서 각 ㄷㅈㄹ=180°-40°-35°-30°=75°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 ㄱㅈㅂ은 130°, 각 ㄹㅈㅅ은 125°, 각 ㄴㅈㄷ은 35°일 때, 다음 물음에 답하세요.</p><p>(1) 서로 다른 맞꼭지각은 모두 몇 쌍인가요?</p><p>(2) 각 ㄷㅈㄹ의 크기를 구하세요.</p><svg viewBox=\"0 0 270.4 275.8\" style=\"width:100%;max-width:270px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"점 ㅈ에서 만나는 직선 4개\"><line x1=\"250.2\" y1=\"137.9\" x2=\"20.2\" y2=\"137.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"261.2\" y=\"137.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"9.2\" y=\"137.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"209.1\" y1=\"49.8\" x2=\"61.3\" y2=\"226\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"216.2\" y=\"41.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><text x=\"54.2\" y=\"234.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"145.2\" y1=\"23.4\" x2=\"125.2\" y2=\"252.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"146.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅅ</text><text x=\"124.2\" y=\"263.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"47.1\" y1=\"64\" x2=\"223.3\" y2=\"211.8\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"38.7\" y=\"56.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text><text x=\"231.7\" y=\"218.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><text x=\"141.3\" y=\"152.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅈ</text></svg>",
      "answer": "(1) 12쌍 / (2) 55°",
      "solution": "<ol><li>(1) 점 ㅈ에서 나가는 반직선은 8개이므로 두 반직선으로 만들 수 있는 각은 7+6+5+4+3+2+1=28(개)이고, 이 중 일직선이 되는 각 4개를 빼면 24개입니다. 이 각들은 둘씩 맞꼭지각을 이루므로 맞꼭지각은 24÷2=12(쌍)입니다.</li><li>(2) 각 ㅂㅈㅁ=180°-130°=50°이고, 맞꼭지각인 각 ㄱㅈㄴ도 50°입니다.</li><li>각 ㅇㅈㄷ은 각 ㄹㅈㅅ과 맞꼭지각이므로 125°입니다. 각 ㅇㅈㄱ=125°-50°-35°=40°이고, 맞꼭지각인 각 ㄹㅈㅁ도 40°입니다.</li><li>직선 ㄱㅁ에서 각 ㄷㅈㄹ=180°-50°-35°-40°=55°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e2-example-2-1": {
    "key": "silryeok41U2E2Example21",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>□ 안에 알맞은 각도가 큰 것부터 차례로 기호를 쓰세요.</p><p style=\"display:inline-block;border:1px solid #222;border-radius:8px;padding:6px 14px\">㉠ 38°+□=153°&emsp;㉡ □-75°=46°&emsp;㉢ 19°+(직각)=□</p>",
      "answer": "㉡, ㉠, ㉢",
      "solution": "<ol><li>㉠ □=153°-38°=115°</li><li>㉡ □=46°+75°=121°</li><li>㉢ 직각은 90°이므로 □=19°+90°=109°</li><li>따라서 큰 것부터 차례로 쓰면 ㉡, ㉠, ㉢입니다.</li></ol>"
     },
     {
      "prompt": "<p>□ 안에 알맞은 각도가 큰 것부터 차례로 기호를 쓰세요.</p><p style=\"display:inline-block;border:1px solid #222;border-radius:8px;padding:6px 14px\">㉠ 47°+□=168°&emsp;㉡ □-58°=49°&emsp;㉢ 26°+(직각)=□</p>",
      "answer": "㉠, ㉢, ㉡",
      "solution": "<ol><li>㉠ □=168°-47°=121°</li><li>㉡ □=49°+58°=107°</li><li>㉢ 직각은 90°이므로 □=26°+90°=116°</li><li>따라서 큰 것부터 차례로 쓰면 ㉠, ㉢, ㉡입니다.</li></ol>"
     },
     {
      "prompt": "<p>□ 안에 알맞은 각도가 큰 것부터 차례로 기호를 쓰세요.</p><p style=\"display:inline-block;border:1px solid #222;border-radius:8px;padding:6px 14px\">㉠ 64°+□=172°&emsp;㉡ □-39°=85°&emsp;㉢ 27°+(직각)=□</p>",
      "answer": "㉡, ㉢, ㉠",
      "solution": "<ol><li>㉠ □=172°-64°=108°</li><li>㉡ □=85°+39°=124°</li><li>㉢ 직각은 90°이므로 □=27°+90°=117°</li><li>따라서 큰 것부터 차례로 쓰면 ㉡, ㉢, ㉠입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e2-example-2-2": {
    "key": "silryeok41U2E2Example22",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림은 180° 크기의 각을 똑같은 크기의 여섯 개의 각으로 나눈 것이다. 각 ㄴㅇㅂ의 크기를 구하세요.</p><svg viewBox=\"0 0 300.4 157.8\" style=\"width:100%;max-width:300px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"평각을 똑같이 나눈 그림\"><line x1=\"20.2\" y1=\"133.4\" x2=\"280.2\" y2=\"133.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"9.2\" y=\"133.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"150.2\" y1=\"133.4\" x2=\"54.9\" y2=\"78.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"45.4\" y=\"72.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"150.2\" y1=\"133.4\" x2=\"95.2\" y2=\"38.1\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"89.7\" y=\"28.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"150.2\" y1=\"133.4\" x2=\"150.2\" y2=\"23.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"150.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"150.2\" y1=\"133.4\" x2=\"205.2\" y2=\"38.1\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"210.7\" y=\"28.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><line x1=\"150.2\" y1=\"133.4\" x2=\"245.5\" y2=\"78.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"255\" y=\"72.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><text x=\"291.2\" y=\"133.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅅ</text><text x=\"150.2\" y=\"145.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "120°",
      "solution": "<ol><li>가장 작은 각 하나의 크기는 180°÷6=30°입니다.</li><li>각 ㄴㅇㅂ은 가장 작은 각 4개로 이루어져 있으므로 30°×4=120°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림은 180° 크기의 각을 똑같은 크기의 다섯 개의 각으로 나눈 것이다. 각 ㄴㅇㅁ의 크기를 구하세요.</p><svg viewBox=\"0 0 300.4 151.9\" style=\"width:100%;max-width:300px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"평각을 똑같이 나눈 그림\"><line x1=\"20.2\" y1=\"127.5\" x2=\"280.2\" y2=\"127.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"9.2\" y=\"127.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"150.2\" y1=\"127.5\" x2=\"61.2\" y2=\"62.8\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"52.3\" y=\"56.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"150.2\" y1=\"127.5\" x2=\"116.2\" y2=\"22.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"112.8\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"150.2\" y1=\"127.5\" x2=\"184.2\" y2=\"22.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"187.6\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"150.2\" y1=\"127.5\" x2=\"239.2\" y2=\"62.8\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"248.1\" y=\"56.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"291.2\" y=\"127.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><text x=\"150.2\" y=\"139.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "108°",
      "solution": "<ol><li>가장 작은 각 하나의 크기는 180°÷5=36°입니다.</li><li>각 ㄴㅇㅁ은 가장 작은 각 3개로 이루어져 있으므로 36°×3=108°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림은 180° 크기의 각을 똑같은 크기의 아홉 개의 각으로 나눈 것이다. 각 ㄷㅇㅈ의 크기를 구하세요.</p><svg viewBox=\"0 0 300.4 156\" style=\"width:100%;max-width:300px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"평각을 똑같이 나눈 그림\"><line x1=\"20.2\" y1=\"131.6\" x2=\"280.2\" y2=\"131.6\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"9.2\" y=\"131.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"150.2\" y1=\"131.6\" x2=\"46.8\" y2=\"93.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"36.5\" y=\"90.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"150.2\" y1=\"131.6\" x2=\"65.9\" y2=\"60.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"57.5\" y=\"53.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"150.2\" y1=\"131.6\" x2=\"95.2\" y2=\"36.3\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"89.7\" y=\"26.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"150.2\" y1=\"131.6\" x2=\"131.1\" y2=\"23.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"129.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><line x1=\"150.2\" y1=\"131.6\" x2=\"169.3\" y2=\"23.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"171.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><line x1=\"150.2\" y1=\"131.6\" x2=\"205.2\" y2=\"36.3\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"210.7\" y=\"26.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅅ</text><line x1=\"150.2\" y1=\"131.6\" x2=\"234.5\" y2=\"60.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"242.9\" y=\"53.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅈ</text><line x1=\"150.2\" y1=\"131.6\" x2=\"253.6\" y2=\"93.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"263.9\" y=\"90.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅊ</text><text x=\"291.2\" y=\"131.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅋ</text><text x=\"150.2\" y=\"143.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "100°",
      "solution": "<ol><li>가장 작은 각 하나의 크기는 180°÷9=20°입니다.</li><li>각 ㄷㅇㅈ은 가장 작은 각 5개로 이루어져 있으므로 20°×5=100°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e2-example-2-3": {
    "key": "silryeok41U2E2Example23",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림에서 각 ㄱㅇㄷ의 크기는 각 ㄴㅇㄷ의 크기의 6배이고, 각 ㄷㅇㅁ의 크기는 각 ㄷㅇㄹ의 크기의 4배이다. 각 ㄴㅇㄹ의 크기를 구하세요.</p><svg viewBox=\"0 0 280.4 172.8\" style=\"width:100%;max-width:280px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직선 ㄱㅁ 위의 점 ㅇ에서 그은 반직선\"><line x1=\"20.2\" y1=\"148.4\" x2=\"260.2\" y2=\"148.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"9.2\" y=\"148.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"271.2\" y=\"148.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><line x1=\"135.2\" y1=\"148.4\" x2=\"135.2\" y2=\"23.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"135.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"135.2\" y1=\"148.4\" x2=\"173.8\" y2=\"29.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"177.2\" y=\"19.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"135.2\" y1=\"148.4\" x2=\"208.7\" y2=\"47.3\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"215.1\" y=\"38.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><path d=\"M135.2 139.4 L126.2 139.4 L126.2 148.4\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><text x=\"135.2\" y=\"160.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "36°",
      "solution": "<ol><li>각 ㄴㅇㄷ을 □라 하면 각 ㄱㅇㄷ=90°+□이고, 이것이 □의 6배이므로 □의 5배가 90°입니다. □=90°÷5=18°</li><li>각 ㄷㅇㅁ=90°-18°=72°이고, 이것이 각 ㄷㅇㄹ의 4배이므로 각 ㄷㅇㄹ=72°÷4=18°입니다.</li><li>따라서 각 ㄴㅇㄹ=18°+18°=36°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 ㄱㅇㄷ의 크기는 각 ㄴㅇㄷ의 크기의 4배이고, 각 ㄷㅇㅁ의 크기는 각 ㄷㅇㄹ의 크기의 3배이다. 각 ㄴㅇㄹ의 크기를 구하세요.</p><svg viewBox=\"0 0 280.4 172.8\" style=\"width:100%;max-width:280px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직선 ㄱㅁ 위의 점 ㅇ에서 그은 반직선\"><line x1=\"20.2\" y1=\"148.4\" x2=\"260.2\" y2=\"148.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"9.2\" y=\"148.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"271.2\" y=\"148.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><line x1=\"135.2\" y1=\"148.4\" x2=\"135.2\" y2=\"23.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"135.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"135.2\" y1=\"148.4\" x2=\"197.7\" y2=\"40.1\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"203.2\" y=\"30.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"135.2\" y1=\"148.4\" x2=\"231\" y2=\"68.1\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"239.4\" y=\"61\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><path d=\"M135.2 139.4 L126.2 139.4 L126.2 148.4\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><text x=\"135.2\" y=\"160.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "50°",
      "solution": "<ol><li>각 ㄴㅇㄷ을 □라 하면 각 ㄱㅇㄷ=90°+□이고, 이것이 □의 4배이므로 □의 3배가 90°입니다. □=90°÷3=30°</li><li>각 ㄷㅇㅁ=90°-30°=60°이고, 이것이 각 ㄷㅇㄹ의 3배이므로 각 ㄷㅇㄹ=60°÷3=20°입니다.</li><li>따라서 각 ㄴㅇㄹ=30°+20°=50°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 ㄱㅇㄷ의 크기는 각 ㄴㅇㄷ의 크기의 10배이고, 각 ㄷㅇㅁ의 크기는 각 ㄷㅇㄹ의 크기의 4배이다. 각 ㄴㅇㄹ의 크기를 구하세요.</p><svg viewBox=\"0 0 280.4 172.8\" style=\"width:100%;max-width:280px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직선 ㄱㅁ 위의 점 ㅇ에서 그은 반직선\"><line x1=\"20.2\" y1=\"148.4\" x2=\"260.2\" y2=\"148.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"9.2\" y=\"148.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"271.2\" y=\"148.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><line x1=\"135.2\" y1=\"148.4\" x2=\"135.2\" y2=\"23.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"135.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"135.2\" y1=\"148.4\" x2=\"156.9\" y2=\"25.3\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"158.8\" y=\"14.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"135.2\" y1=\"148.4\" x2=\"197.7\" y2=\"40.1\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"203.2\" y=\"30.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><path d=\"M135.2 139.4 L126.2 139.4 L126.2 148.4\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><text x=\"135.2\" y=\"160.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "30°",
      "solution": "<ol><li>각 ㄴㅇㄷ을 □라 하면 각 ㄱㅇㄷ=90°+□이고, 이것이 □의 10배이므로 □의 9배가 90°입니다. □=90°÷9=10°</li><li>각 ㄷㅇㅁ=90°-10°=80°이고, 이것이 각 ㄷㅇㄹ의 4배이므로 각 ㄷㅇㄹ=80°÷4=20°입니다.</li><li>따라서 각 ㄴㅇㄹ=10°+20°=30°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e2-example-2-4": {
    "key": "silryeok41U2E2Example24",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림에서 각 가의 크기를 구하세요.</p><svg viewBox=\"0 0 218 210.8\" style=\"width:100%;max-width:218px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"한 점에서 만나는 직선 4개\"><line x1=\"214\" y1=\"105.4\" x2=\"4\" y2=\"105.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"189.4\" y1=\"37.9\" x2=\"28.6\" y2=\"172.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"136.2\" y1=\"4\" x2=\"81.8\" y2=\"206.8\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"45.8\" y1=\"21.6\" x2=\"172.2\" y2=\"189.3\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M132 86.1 A30 30 0 0 0 79 105.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"94\" y=\"64.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">140°</text><path d=\"M165 105.4 A56 56 0 0 0 75.3 60.7\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"178.5\" y=\"80.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">127°</text><path d=\"M83 127.3 A34 34 0 0 0 100.2 138.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"83.2\" y=\"145.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">35°</text><path d=\"M98.1 146 A42 42 0 0 0 134.3 139\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"119.7\" y=\"160.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">가</text></svg>",
      "answer": "52°",
      "solution": "<ol><li>오른쪽으로 오르는 직선과 왼쪽 가로선 사이가 140°이므로, 이 직선과 오른쪽 가로선 사이의 각은 180°-140°=40°이고, 맞꼭지각인 아래쪽의 왼쪽 가로선과 이 직선 사이의 각도 40°입니다.</li><li>왼쪽 위로 뻗은 직선과 오른쪽 가로선 사이가 127°이므로, 그 맞꼭지각인 아래쪽의 왼쪽 가로선과 오른쪽 아래로 내려가는 직선 사이의 각도 127°입니다.</li><li>아래쪽에서 왼쪽 가로선부터 오른쪽 아래 직선까지의 127°는 40°, 35°, 각 가로 나누어지므로 각 가=127°-40°-35°=52°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 가의 크기를 구하세요.</p><svg viewBox=\"0 0 218 205.3\" style=\"width:100%;max-width:218px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"한 점에서 만나는 직선 4개\"><line x1=\"214\" y1=\"102.7\" x2=\"4\" y2=\"102.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"199.9\" y1=\"50.2\" x2=\"18.1\" y2=\"155.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"144.9\" y1=\"4\" x2=\"73.1\" y2=\"201.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"48.8\" y1=\"16.7\" x2=\"169.2\" y2=\"188.7\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M135 87.7 A30 30 0 0 0 79 102.7\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"97.6\" y=\"60.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">150°</text><path d=\"M165 102.7 A56 56 0 0 0 76.9 56.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"179.8\" y=\"81\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">125°</text><path d=\"M79.6 119.7 A34 34 0 0 0 97.4 134.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"78.1\" y=\"139.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">40°</text><path d=\"M94.6 142.1 A42 42 0 0 0 133.1 137.1\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"116.3\" y=\"158.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">가</text></svg>",
      "answer": "55°",
      "solution": "<ol><li>오른쪽으로 오르는 직선과 왼쪽 가로선 사이가 150°이므로, 이 직선과 오른쪽 가로선 사이의 각은 180°-150°=30°이고, 맞꼭지각인 아래쪽의 왼쪽 가로선과 이 직선 사이의 각도 30°입니다.</li><li>왼쪽 위로 뻗은 직선과 오른쪽 가로선 사이가 125°이므로, 그 맞꼭지각인 아래쪽의 왼쪽 가로선과 오른쪽 아래로 내려가는 직선 사이의 각도 125°입니다.</li><li>아래쪽에서 왼쪽 가로선부터 오른쪽 아래 직선까지의 125°는 30°, 40°, 각 가로 나누어지므로 각 가=125°-30°-40°=55°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 가의 크기를 구하세요.</p><svg viewBox=\"0 0 218 216\" style=\"width:100%;max-width:218px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"한 점에서 만나는 직선 4개\"><line x1=\"214\" y1=\"108\" x2=\"4\" y2=\"108\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"183.2\" y1=\"33.7\" x2=\"34.8\" y2=\"182.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"123.6\" y1=\"4\" x2=\"94.4\" y2=\"212\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"38.7\" y1=\"29.9\" x2=\"179.3\" y2=\"186\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M130.2 86.8 A30 30 0 0 0 79 108\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"92.2\" y=\"67.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">135°</text><path d=\"M165 108 A56 56 0 0 0 71.5 66.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"177.4\" y=\"79.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">132°</text><path d=\"M85 132 A34 34 0 0 0 104.3 141.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"87.6\" y=\"150.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">37°</text><path d=\"M103.2 149.6 A42 42 0 0 0 137.1 139.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"125.4\" y=\"161.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">가</text></svg>",
      "answer": "50°",
      "solution": "<ol><li>오른쪽으로 오르는 직선과 왼쪽 가로선 사이가 135°이므로, 이 직선과 오른쪽 가로선 사이의 각은 180°-135°=45°이고, 맞꼭지각인 아래쪽의 왼쪽 가로선과 이 직선 사이의 각도 45°입니다.</li><li>왼쪽 위로 뻗은 직선과 오른쪽 가로선 사이가 132°이므로, 그 맞꼭지각인 아래쪽의 왼쪽 가로선과 오른쪽 아래로 내려가는 직선 사이의 각도 132°입니다.</li><li>아래쪽에서 왼쪽 가로선부터 오른쪽 아래 직선까지의 132°는 45°, 37°, 각 가로 나누어지므로 각 가=132°-45°-37°=50°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e2-mission-1": {
    "key": "silryeok41U2E2Mission1",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림과 같이 6개의 직선이 한 점에서 만날 때, 생기는 맞꼭지각은 모두 몇 쌍인가요?</p><svg viewBox=\"0 0 208 208\" style=\"width:100%;max-width:208px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"한 점에서 만나는 직선 6개\"><line x1=\"204\" y1=\"104\" x2=\"4\" y2=\"104\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"196.7\" y1=\"66.5\" x2=\"11.3\" y2=\"141.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"165.6\" y1=\"25.2\" x2=\"42.4\" y2=\"182.8\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"104\" y1=\"4\" x2=\"104\" y2=\"204\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"57.1\" y1=\"15.7\" x2=\"150.9\" y2=\"192.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"17.4\" y1=\"54\" x2=\"190.6\" y2=\"154\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
      "answer": "30쌍",
      "solution": "<ol><li>직선 6개가 한 점에서 만나면 그 점에서 나가는 반직선은 12개입니다.</li><li>두 반직선으로 만들 수 있는 각은 11+10+9+8+7+6+5+4+3+2+1=66(개)이고, 이 중 일직선이 되는 각 6개를 빼면 60개입니다.</li><li>이 각들은 둘씩 맞꼭지각을 이루므로 맞꼭지각은 60÷2=30(쌍)입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림과 같이 5개의 직선이 한 점에서 만날 때, 생기는 맞꼭지각은 모두 몇 쌍인가요?</p><svg viewBox=\"0 0 206.1 207.2\" style=\"width:100%;max-width:206px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"한 점에서 만나는 직선 5개\"><line x1=\"202.1\" y1=\"89.7\" x2=\"4\" y2=\"117.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"173.7\" y1=\"32.9\" x2=\"32.3\" y2=\"174.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"111.7\" y1=\"4\" x2=\"94.3\" y2=\"203.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"53\" y1=\"17\" x2=\"153\" y2=\"190.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"14.7\" y1=\"56.7\" x2=\"191.3\" y2=\"150.6\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
      "answer": "20쌍",
      "solution": "<ol><li>직선 5개가 한 점에서 만나면 그 점에서 나가는 반직선은 10개입니다.</li><li>두 반직선으로 만들 수 있는 각은 9+8+7+6+5+4+3+2+1=45(개)이고, 이 중 일직선이 되는 각 5개를 빼면 40개입니다.</li><li>이 각들은 둘씩 맞꼭지각을 이루므로 맞꼭지각은 40÷2=20(쌍)입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림과 같이 7개의 직선이 한 점에서 만날 때, 생기는 맞꼭지각은 모두 몇 쌍인가요?</p><svg viewBox=\"0 0 208 203.6\" style=\"width:100%;max-width:208px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"한 점에서 만나는 직선 7개\"><line x1=\"204\" y1=\"101.8\" x2=\"4\" y2=\"101.8\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"194.6\" y1=\"59.6\" x2=\"13.4\" y2=\"144.1\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"168.3\" y1=\"25.2\" x2=\"39.7\" y2=\"178.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"124.8\" y1=\"4\" x2=\"83.2\" y2=\"199.6\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"83.2\" y1=\"4\" x2=\"124.8\" y2=\"199.6\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"42.4\" y1=\"23\" x2=\"165.6\" y2=\"180.6\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"13.4\" y1=\"59.6\" x2=\"194.6\" y2=\"144.1\" style=\"stroke:#222;stroke-width:1.4px\"/></svg>",
      "answer": "42쌍",
      "solution": "<ol><li>직선 7개가 한 점에서 만나면 그 점에서 나가는 반직선은 14개입니다.</li><li>두 반직선으로 만들 수 있는 각은 13+12+11+10+9+8+7+6+5+4+3+2+1=91(개)이고, 이 중 일직선이 되는 각 7개를 빼면 84개입니다.</li><li>이 각들은 둘씩 맞꼭지각을 이루므로 맞꼭지각은 84÷2=42(쌍)입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e2-mission-2": {
    "key": "silryeok41U2E2Mission2",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림은 180°를 똑같은 크기의 12개의 각으로 나눈 것이다. 각 ㄱㅇㄴ의 크기를 구하세요.</p><svg viewBox=\"0 0 258 143.3\" style=\"width:100%;max-width:258px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"180°를 똑같이 나눈 그림\"><line x1=\"4\" y1=\"118.9\" x2=\"254\" y2=\"118.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"118.9\" x2=\"20.8\" y2=\"89.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"118.9\" x2=\"32\" y2=\"62.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"118.9\" x2=\"49.8\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"118.9\" x2=\"73\" y2=\"21.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"67.5\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"129\" y1=\"118.9\" x2=\"100\" y2=\"10.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"118.9\" x2=\"129\" y2=\"6.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"118.9\" x2=\"158\" y2=\"10.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"118.9\" x2=\"185\" y2=\"21.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"118.9\" x2=\"208.2\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"216\" y=\"31.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"129\" y1=\"118.9\" x2=\"226\" y2=\"62.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"118.9\" x2=\"237.2\" y2=\"89.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"129\" y=\"130.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "75°",
      "solution": "<ol><li>가장 작은 각 하나의 크기는 180°÷12=15°입니다.</li><li>각 ㄱㅇㄴ은 가장 작은 각 5개로 이루어져 있으므로 15°×5=75°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림은 180°를 똑같은 크기의 10개의 각으로 나눈 것이다. 각 ㄱㅇㄴ의 크기를 구하세요.</p><svg viewBox=\"0 0 258 140.4\" style=\"width:100%;max-width:258px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"180°를 똑같이 나눈 그림\"><line x1=\"4\" y1=\"116\" x2=\"254\" y2=\"116\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"116\" x2=\"22.5\" y2=\"81.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"116\" x2=\"38.4\" y2=\"50.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"116\" x2=\"63.2\" y2=\"25.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"56.7\" y=\"16.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"129\" y1=\"116\" x2=\"94.4\" y2=\"9.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"116\" x2=\"129\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"116\" x2=\"163.6\" y2=\"9.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"116\" x2=\"194.8\" y2=\"25.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"201.3\" y=\"16.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"129\" y1=\"116\" x2=\"219.6\" y2=\"50.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"116\" x2=\"235.5\" y2=\"81.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"129\" y=\"128\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "72°",
      "solution": "<ol><li>가장 작은 각 하나의 크기는 180°÷10=18°입니다.</li><li>각 ㄱㅇㄴ은 가장 작은 각 4개로 이루어져 있으므로 18°×4=72°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림은 180°를 똑같은 크기의 9개의 각으로 나눈 것이다. 각 ㄱㅇㄴ의 크기를 구하세요.</p><svg viewBox=\"0 0 258 138.7\" style=\"width:100%;max-width:258px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"180°를 똑같이 나눈 그림\"><line x1=\"4\" y1=\"114.3\" x2=\"254\" y2=\"114.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"114.3\" x2=\"23.8\" y2=\"76\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"114.3\" x2=\"43.2\" y2=\"42.3\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"34.8\" y=\"35.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"129\" y1=\"114.3\" x2=\"73\" y2=\"17.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"114.3\" x2=\"109.6\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"114.3\" x2=\"148.4\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"114.3\" x2=\"185\" y2=\"17.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"129\" y1=\"114.3\" x2=\"214.8\" y2=\"42.3\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"223.2\" y=\"35.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"129\" y1=\"114.3\" x2=\"234.2\" y2=\"76\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"129\" y=\"126.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "100°",
      "solution": "<ol><li>가장 작은 각 하나의 크기는 180°÷9=20°입니다.</li><li>각 ㄱㅇㄴ은 가장 작은 각 5개로 이루어져 있으므로 20°×5=100°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e2-mission-3": {
    "key": "silryeok41U2E2Mission3",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림에서 각 ㄴㄹㄷ의 크기는 각 ㄱㄹㄴ의 크기의 3배이다. 각 ㄱㄹㄴ의 크기를 구하세요.</p><svg viewBox=\"0 0 268 172.8\" style=\"width:100%;max-width:268px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직선 위의 점 ㄹ에서 그은 반직선 3개\"><line x1=\"4\" y1=\"148.4\" x2=\"264\" y2=\"148.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"114\" y1=\"148.4\" x2=\"71.2\" y2=\"30.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"67.5\" y=\"20.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"114\" y1=\"148.4\" x2=\"116.2\" y2=\"23.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"116.4\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"114\" y1=\"148.4\" x2=\"239.8\" y2=\"87\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"249.7\" y=\"82.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><path d=\"M107.2 129.6 A20 20 0 0 0 94 148.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"84.5\" y=\"127.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">70°</text><path d=\"M144 148.4 A30 30 0 0 0 141 135.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"158.8\" y=\"138\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">26°</text><path d=\"M114.3 133.4 A15 15 0 0 0 108.9 134.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"114\" y=\"160.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text></svg>",
      "answer": "21°",
      "solution": "<ol><li>각 ㄱㄹㄴ을 □라 하면 각 ㄴㄹㄷ은 □의 3배입니다.</li><li>일직선은 180°이므로 70°+□+(□의 3배)+26°=180°, 즉 □의 4배가 180°-70°-26°=84°입니다.</li><li>따라서 □=84°÷4=21°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 ㄴㄹㄷ의 크기는 각 ㄱㄹㄴ의 크기의 4배이다. 각 ㄱㄹㄴ의 크기를 구하세요.</p><svg viewBox=\"0 0 268 169.8\" style=\"width:100%;max-width:268px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직선 위의 점 ㄹ에서 그은 반직선 3개\"><line x1=\"4\" y1=\"145.4\" x2=\"264\" y2=\"145.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"114\" y1=\"145.4\" x2=\"55.3\" y2=\"35.1\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"50.2\" y=\"25.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"114\" y1=\"145.4\" x2=\"88\" y2=\"23.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"85.7\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"114\" y1=\"145.4\" x2=\"224.3\" y2=\"59.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"233\" y=\"52.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><path d=\"M104.6 127.8 A20 20 0 0 0 94 145.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"83.1\" y=\"126.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">62°</text><path d=\"M144 145.4 A30 30 0 0 0 137.6 127\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"157.5\" y=\"130.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">38°</text><path d=\"M110.9 130.8 A15 15 0 0 0 107 132.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"114\" y=\"157.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text></svg>",
      "answer": "16°",
      "solution": "<ol><li>각 ㄱㄹㄴ을 □라 하면 각 ㄴㄹㄷ은 □의 4배입니다.</li><li>일직선은 180°이므로 62°+□+(□의 4배)+38°=180°, 즉 □의 5배가 180°-62°-38°=80°입니다.</li><li>따라서 □=80°÷5=16°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 ㄴㄹㄷ의 크기는 각 ㄱㄹㄴ의 크기의 2배이다. 각 ㄱㄹㄴ의 크기를 구하세요.</p><svg viewBox=\"0 0 268 172.6\" style=\"width:100%;max-width:268px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직선 위의 점 ㄹ에서 그은 반직선 3개\"><line x1=\"4\" y1=\"148.2\" x2=\"264\" y2=\"148.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"114\" y1=\"148.2\" x2=\"42.3\" y2=\"45.8\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"36\" y=\"36.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><line x1=\"114\" y1=\"148.2\" x2=\"107.5\" y2=\"23.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"106.9\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"114\" y1=\"148.2\" x2=\"236.4\" y2=\"80.3\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"246.1\" y=\"75\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><path d=\"M102.5 131.8 A20 20 0 0 0 94 148.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"82.1\" y=\"131.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">55°</text><path d=\"M144 148.2 A30 30 0 0 0 140.2 133.7\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"158.5\" y=\"136.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">29°</text><path d=\"M113.2 133.2 A15 15 0 0 0 105.4 135.9\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"114\" y=\"160.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text></svg>",
      "answer": "32°",
      "solution": "<ol><li>각 ㄱㄹㄴ을 □라 하면 각 ㄴㄹㄷ은 □의 2배입니다.</li><li>일직선은 180°이므로 55°+□+(□의 2배)+29°=180°, 즉 □의 3배가 180°-55°-29°=96°입니다.</li><li>따라서 □=96°÷3=32°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e2-mission-4": {
    "key": "silryeok41U2E2Mission4",
    "resultContract": "multi-part",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림에서 각 ㉮와 각 ㉯의 크기를 각각 구하세요.</p><svg viewBox=\"0 0 228 223.2\" style=\"width:100%;max-width:228px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"한 점에서 만나는 직선 3개와 반직선 1개\"><line x1=\"224\" y1=\"111.6\" x2=\"4\" y2=\"111.6\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"136.9\" y1=\"4\" x2=\"91.1\" y2=\"219.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"43.3\" y1=\"27.3\" x2=\"184.7\" y2=\"195.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"114\" y1=\"111.6\" x2=\"16.9\" y2=\"60\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M136 111.6 A22 22 0 0 0 118.6 90.1\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"143.5\" y=\"87.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">78°</text><path d=\"M84.4 76.4 A46 46 0 0 0 73.4 90\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"65.8\" y=\"72.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">22°</text><path d=\"M109 135.1 A24 24 0 0 0 129.4 130\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"123.7\" y=\"150.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">52°</text><path d=\"M133.3 134.6 A30 30 0 0 0 144 111.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"154.8\" y=\"130.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉮</text><path d=\"M84 95.6 A34 34 0 0 0 80 111.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"63.5\" y=\"99\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉯</text></svg>",
      "answer": "㉮ 50°, ㉯ 28°",
      "solution": "<ol><li>78°인 각의 맞꼭지각이 아래쪽에 있으므로, 아래쪽 반원(180°)에는 왼쪽 가로선부터 차례로 78°, 52°, ㉮가 놓입니다. 따라서 ㉮=180°-78°-52°=50°입니다.</li><li>비스듬한 직선의 위쪽과 왼쪽 가로선 사이의 각은 ㉮와 맞꼭지각이므로 50°입니다.</li><li>이 50°는 22°와 ㉯로 나누어지므로 ㉯=50°-22°=28°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 ㉮와 각 ㉯의 크기를 각각 구하세요.</p><svg viewBox=\"0 0 228 220.5\" style=\"width:100%;max-width:228px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"한 점에서 만나는 직선 3개와 반직선 1개\"><line x1=\"224\" y1=\"110.3\" x2=\"4\" y2=\"110.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"142.5\" y1=\"4\" x2=\"85.5\" y2=\"216.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"50.9\" y1=\"20.1\" x2=\"177.1\" y2=\"200.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"114\" y1=\"110.3\" x2=\"23.9\" y2=\"47.2\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M136 110.3 A22 22 0 0 0 119.7 89\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"144.1\" y=\"87.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">75°</text><path d=\"M87.6 72.6 A46 46 0 0 0 76.3 83.9\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"70.2\" y=\"66.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">20°</text><path d=\"M107.8 133.4 A24 24 0 0 0 127.8 129.9\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"120.9\" y=\"149.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">50°</text><path d=\"M131.2 134.8 A30 30 0 0 0 144 110.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"153.9\" y=\"131\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉮</text><path d=\"M86.1 90.8 A34 34 0 0 0 80 110.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"64.4\" y=\"94.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉯</text></svg>",
      "answer": "㉮ 55°, ㉯ 35°",
      "solution": "<ol><li>75°인 각의 맞꼭지각이 아래쪽에 있으므로, 아래쪽 반원(180°)에는 왼쪽 가로선부터 차례로 75°, 50°, ㉮가 놓입니다. 따라서 ㉮=180°-75°-50°=55°입니다.</li><li>비스듬한 직선의 위쪽과 왼쪽 가로선 사이의 각은 ㉮와 맞꼭지각이므로 55°입니다.</li><li>이 55°는 20°와 ㉯로 나누어지므로 ㉯=55°-20°=35°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 ㉮와 각 ㉯의 크기를 각각 구하세요.</p><svg viewBox=\"0 0 228 217.2\" style=\"width:100%;max-width:228px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"한 점에서 만나는 직선 3개와 반직선 1개\"><line x1=\"224\" y1=\"108.6\" x2=\"4\" y2=\"108.6\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"148\" y1=\"4\" x2=\"80\" y2=\"213.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"49.3\" y1=\"19.6\" x2=\"178.7\" y2=\"197.6\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"114\" y1=\"108.6\" x2=\"21.7\" y2=\"48.7\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M136 108.6 A22 22 0 0 0 120.8 87.7\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"144.7\" y=\"86.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">72°</text><path d=\"M87 71.4 A46 46 0 0 0 75.4 83.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"69\" y=\"65.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">21°</text><path d=\"M106.6 131.4 A24 24 0 0 0 128.1 128\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"120.3\" y=\"148.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">54°</text><path d=\"M131.6 132.9 A30 30 0 0 0 144 108.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"154.1\" y=\"129\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉮</text><path d=\"M85.5 90.1 A34 34 0 0 0 80 108.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"64.1\" y=\"93.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉯</text></svg>",
      "answer": "㉮ 54°, ㉯ 33°",
      "solution": "<ol><li>72°인 각의 맞꼭지각이 아래쪽에 있으므로, 아래쪽 반원(180°)에는 왼쪽 가로선부터 차례로 72°, 54°, ㉮가 놓입니다. 따라서 ㉮=180°-72°-54°=54°입니다.</li><li>비스듬한 직선의 위쪽과 왼쪽 가로선 사이의 각은 ㉮와 맞꼭지각이므로 54°입니다.</li><li>이 54°는 21°와 ㉯로 나누어지므로 ㉯=54°-21°=33°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e2-mission-5": {
    "key": "silryeok41U2E2Mission5",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림에서 각 ㉮와 각 ㉯의 차를 구하세요.</p><svg viewBox=\"0 0 245.8 195\" style=\"width:100%;max-width:246px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"두 직선과 반직선 ㄱ\"><line x1=\"19.5\" y1=\"84.4\" x2=\"226.3\" y2=\"159.7\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"9.2\" y=\"80.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"236.6\" y=\"163.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"218.2\" y1=\"67.1\" x2=\"27.6\" y2=\"177.1\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"227.7\" y=\"61.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"18.1\" y=\"182.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"122.9\" y1=\"122.1\" x2=\"76.4\" y2=\"22.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"71.8\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><path d=\"M106 115.9 A18 18 0 0 0 107.3 131.1\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"85\" y=\"125.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">50°</text><path d=\"M143.6 129.6 A22 22 0 0 0 113.6 102.1\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"164.7\" y=\"118.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">135°</text><path d=\"M152.3 105.1 A34 34 0 0 0 108.5 91.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"137.9\" y=\"74.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉯</text><path d=\"M96.9 137.1 A30 30 0 0 0 151.1 132.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"126.6\" y=\"163.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉮</text></svg>",
      "answer": "45°",
      "solution": "<ol><li>직선 ㄷㅁ에서 ㉮=180°-50°=130°입니다.</li><li>각 ㅁㅇㄹ은 50°인 각과 맞꼭지각이므로 50°입니다. 따라서 ㉯=135°-50°=85°입니다.</li><li>㉮와 ㉯의 차는 130°-85°=45°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 ㉮와 각 ㉯의 차를 구하세요.</p><svg viewBox=\"0 0 252.2 184.4\" style=\"width:100%;max-width:252px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"두 직선과 반직선 ㄱ\"><line x1=\"19.8\" y1=\"83\" x2=\"232.3\" y2=\"140\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"9.2\" y=\"80.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"243\" y=\"142.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"221.3\" y1=\"56.5\" x2=\"30.8\" y2=\"166.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"230.9\" y=\"51\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"21.3\" y=\"172\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"126.1\" y1=\"111.5\" x2=\"63\" y2=\"21.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"56.7\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><path d=\"M108.7 106.9 A18 18 0 0 0 110.5 120.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"88.4\" y=\"116.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">45°</text><path d=\"M147.3 117.2 A22 22 0 0 0 113.5 93.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"167.7\" y=\"106\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">140°</text><path d=\"M155.5 94.5 A34 34 0 0 0 106.6 83.7\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"136.9\" y=\"62.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉯</text><path d=\"M100.1 126.5 A30 30 0 0 0 155.1 119.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"131.6\" y=\"153.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉮</text></svg>",
      "answer": "40°",
      "solution": "<ol><li>직선 ㄷㅁ에서 ㉮=180°-45°=135°입니다.</li><li>각 ㅁㅇㄹ은 45°인 각과 맞꼭지각이므로 45°입니다. 따라서 ㉯=140°-45°=95°입니다.</li><li>㉮와 ㉯의 차는 135°-95°=40°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 ㉮와 각 ㉯의 차를 구하세요.</p><svg viewBox=\"0 0 241.2 205.8\" style=\"width:100%;max-width:241px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"두 직선과 반직선 ㄱ\"><line x1=\"19.3\" y1=\"86.3\" x2=\"221.8\" y2=\"172.3\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"9.2\" y=\"82\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"232\" y=\"176.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><line x1=\"213.9\" y1=\"71\" x2=\"27.3\" y2=\"187.6\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"223.2\" y=\"65.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"18\" y=\"193.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"120.6\" y1=\"129.3\" x2=\"92.1\" y2=\"23\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"89.3\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><path d=\"M104 122.2 A18 18 0 0 0 105.3 138.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"82.7\" y=\"132.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">55°</text><path d=\"M140.8 137.9 A22 22 0 0 0 114.9 108\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"162.5\" y=\"126\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">128°</text><path d=\"M149.4 111.3 A34 34 0 0 0 111.8 96.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"138.9\" y=\"82.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉯</text><path d=\"M95.1 145.2 A30 30 0 0 0 148.2 141\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"123.9\" y=\"171.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉮</text></svg>",
      "answer": "52°",
      "solution": "<ol><li>직선 ㄷㅁ에서 ㉮=180°-55°=125°입니다.</li><li>각 ㅁㅇㄹ은 55°인 각과 맞꼭지각이므로 55°입니다. 따라서 ㉯=128°-55°=73°입니다.</li><li>㉮와 ㉯의 차는 125°-73°=52°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e2-mission-6": {
    "key": "silryeok41U2E2Mission6",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림에서 각 ㄴㅇㄹ의 크기가 130°일 때, 각 ㄱㅇㄴ과 각 ㄷㅇㄹ의 크기의 차를 구하세요.</p><svg viewBox=\"0 0 270.4 268.2\" style=\"width:100%;max-width:270px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"두 직선과 반직선 ㅇㄹ\"><line x1=\"105.4\" y1=\"23\" x2=\"165\" y2=\"245.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"102.6\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"167.8\" y=\"255.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"250.2\" y1=\"134.1\" x2=\"20.2\" y2=\"134.1\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"261.2\" y=\"134.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"9.2\" y=\"134.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"135.2\" y1=\"134.1\" x2=\"202.7\" y2=\"214.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"209.8\" y=\"223\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><path d=\"M119.2 134.1 A16 16 0 0 0 145.5 146.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"120.8\" y=\"164.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">130°</text><text x=\"141.2\" y=\"123.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "50°",
      "solution": "<ol><li>각 ㄱㅇㄴ을 □라 하면 직선 ㄱㄷ에서 각 ㄴㅇㄷ=180°-□입니다.</li><li>각 ㄷㅇㄹ=각 ㄴㅇㄹ-각 ㄴㅇㄷ=130°-(180°-□)이므로 각 ㄷㅇㄹ은 □보다 180°-130°=50°만큼 작습니다.</li><li>따라서 두 각의 크기의 차는 50°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 ㄴㅇㄹ의 크기가 125°일 때, 각 ㄱㅇㄴ과 각 ㄷㅇㄹ의 크기의 차를 구하세요.</p><svg viewBox=\"0 0 270.4 273\" style=\"width:100%;max-width:270px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"두 직선과 반직선 ㅇㄹ\"><line x1=\"115.2\" y1=\"23.2\" x2=\"155.2\" y2=\"249.7\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"113.3\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"157.1\" y=\"260.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"250.2\" y1=\"136.5\" x2=\"20.2\" y2=\"136.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"261.2\" y=\"136.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"9.2\" y=\"136.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"135.2\" y1=\"136.5\" x2=\"195.4\" y2=\"222.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"201.7\" y=\"231.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><path d=\"M119.2 136.5 A16 16 0 0 0 144.4 149.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"119.5\" y=\"166.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">125°</text><text x=\"141.2\" y=\"126.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "55°",
      "solution": "<ol><li>각 ㄱㅇㄴ을 □라 하면 직선 ㄱㄷ에서 각 ㄴㅇㄷ=180°-□입니다.</li><li>각 ㄷㅇㄹ=각 ㄴㅇㄹ-각 ㄴㅇㄷ=125°-(180°-□)이므로 각 ㄷㅇㄹ은 □보다 180°-125°=55°만큼 작습니다.</li><li>따라서 두 각의 크기의 차는 55°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 ㄴㅇㄹ의 크기가 140°일 때, 각 ㄱㅇㄴ과 각 ㄷㅇㄹ의 크기의 차를 구하세요.</p><svg viewBox=\"0 0 270.4 261.6\" style=\"width:100%;max-width:270px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"두 직선과 반직선 ㅇㄹ\"><line x1=\"95.9\" y1=\"22.7\" x2=\"174.5\" y2=\"238.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"92.1\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"178.3\" y=\"249.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><line x1=\"250.2\" y1=\"130.8\" x2=\"20.2\" y2=\"130.8\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"261.2\" y=\"130.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"9.2\" y=\"130.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><line x1=\"135.2\" y1=\"130.8\" x2=\"215.6\" y2=\"198.3\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"224.1\" y=\"205.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><path d=\"M119.2 130.8 A16 16 0 0 0 147.5 141.1\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"123.6\" y=\"162.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">140°</text><text x=\"141.2\" y=\"120.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅇ</text></svg>",
      "answer": "40°",
      "solution": "<ol><li>각 ㄱㅇㄴ을 □라 하면 직선 ㄱㄷ에서 각 ㄴㅇㄷ=180°-□입니다.</li><li>각 ㄷㅇㄹ=각 ㄴㅇㄹ-각 ㄴㅇㄷ=140°-(180°-□)이므로 각 ㄷㅇㄹ은 □보다 180°-140°=40°만큼 작습니다.</li><li>따라서 두 각의 크기의 차는 40°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e3-exploration": {
    "key": "silryeok41U2E3Exploration",
    "resultContract": "multi-part",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>하나의 삼각형을 이용해서 삼각형의 내각의 합을 구해보자. 또, 모양과 크기가 같은 3개의 삼각형을 이용해서도 삼각형의 내각의 합을 구해보자. 또한, 삼각형을 이용하여 팔각형의 내각의 합도 구해보자.</p>",
      "answer": "삼각형의 내각의 합 180°, 팔각형의 내각의 합 1080°",
      "solution": "<ol><li>하나의 삼각형의 세 각을 잘라 꼭짓점이 한 점에 모이도록 이어 붙이면 일직선이 되므로 삼각형의 내각의 합은 180°입니다.</li><li>모양과 크기가 같은 삼각형 3개를 서로 다른 세 각이 한 점에 모이도록 붙여 놓아도 세 각이 일직선을 이루므로 내각의 합은 180°입니다.</li><li>팔각형의 한 꼭짓점에서 대각선을 모두 그으면 삼각형 6개로 나누어집니다. 따라서 팔각형의 내각의 합은 180°×6=1080°입니다.</li></ol>"
     },
     {
      "prompt": "<p>하나의 삼각형을 이용해서 삼각형의 내각의 합을 구해보자. 또, 모양과 크기가 같은 3개의 삼각형을 이용해서도 삼각형의 내각의 합을 구해보자. 또한, 삼각형을 이용하여 칠각형의 내각의 합도 구해보자.</p>",
      "answer": "삼각형의 내각의 합 180°, 칠각형의 내각의 합 900°",
      "solution": "<ol><li>하나의 삼각형의 세 각을 잘라 꼭짓점이 한 점에 모이도록 이어 붙이면 일직선이 되므로 삼각형의 내각의 합은 180°입니다.</li><li>모양과 크기가 같은 삼각형 3개를 서로 다른 세 각이 한 점에 모이도록 붙여 놓아도 세 각이 일직선을 이루므로 내각의 합은 180°입니다.</li><li>칠각형의 한 꼭짓점에서 대각선을 모두 그으면 삼각형 5개로 나누어집니다. 따라서 칠각형의 내각의 합은 180°×5=900°입니다.</li></ol>"
     },
     {
      "prompt": "<p>하나의 삼각형을 이용해서 삼각형의 내각의 합을 구해보자. 또, 모양과 크기가 같은 3개의 삼각형을 이용해서도 삼각형의 내각의 합을 구해보자. 또한, 삼각형을 이용하여 구각형의 내각의 합도 구해보자.</p>",
      "answer": "삼각형의 내각의 합 180°, 구각형의 내각의 합 1260°",
      "solution": "<ol><li>하나의 삼각형의 세 각을 잘라 꼭짓점이 한 점에 모이도록 이어 붙이면 일직선이 되므로 삼각형의 내각의 합은 180°입니다.</li><li>모양과 크기가 같은 삼각형 3개를 서로 다른 세 각이 한 점에 모이도록 붙여 놓아도 세 각이 일직선을 이루므로 내각의 합은 180°입니다.</li><li>구각형의 한 꼭짓점에서 대각선을 모두 그으면 삼각형 7개로 나누어집니다. 따라서 구각형의 내각의 합은 180°×7=1260°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e3-example-3-1": {
    "key": "silryeok41U2E3Example31",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 삼각형 ㄱㄴㄷ에서 각 ㄴㄱㄹ의 크기를 구하세요.</p><svg viewBox=\"0 0 277.5 202.7\" style=\"width:100%;max-width:277px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형 ㄱㄴㄷ 안에 선분 ㄱㄹ, ㄴㅁ을 그은 그림\"><polygon points=\"127.9,23.4 18.7,179.3 258.7,179.3\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"127.9\" y1=\"23.4\" x2=\"155.4\" y2=\"179.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"18.7\" y1=\"179.3\" x2=\"180.4\" y2=\"86\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"127.9\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"9.2\" y=\"184.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"268.3\" y=\"184.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><text x=\"155.4\" y=\"190.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><text x=\"189.6\" y=\"78.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"132.3\" y=\"99.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><path d=\"M132.4 49 A26 26 0 0 0 144.6 43.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"145.6\" y=\"61.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">30°</text><path d=\"M116.4 39.8 A20 20 0 0 0 131.4 43.1\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><path d=\"M48.2 162.3 A34 34 0 0 0 38.2 151.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"55.6\" y=\"145.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">25°</text><path d=\"M164.8 95 A18 18 0 0 0 192 99.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"174.2\" y=\"121.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">100°</text><path d=\"M243.3 160.9 A24 24 0 0 0 234.7 179.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"222.5\" y=\"162.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">50°</text></svg>",
      "answer": "45°",
      "solution": "<ol><li>삼각형 ㅁㄴㄷ에서 각 ㅁㄴㄷ=180°-100°-50°=30°입니다.</li><li>각 ㄱㄴㄷ=25°+30°=55°이므로 삼각형 ㄱㄴㄷ에서 각 ㄴㄱㄷ=180°-55°-50°=75°입니다.</li><li>따라서 각 ㄴㄱㄹ=75°-30°=45°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 삼각형 ㄱㄴㄷ에서 각 ㄴㄱㄹ의 크기를 구하세요.</p><svg viewBox=\"0 0 277.5 177.3\" style=\"width:100%;max-width:277px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형 ㄱㄴㄷ 안에 선분 ㄱㄹ, ㄴㅁ을 그은 그림\"><polygon points=\"128.2,23.4 18.7,153.9 258.7,153.9\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"128.2\" y1=\"23.4\" x2=\"151.2\" y2=\"153.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"18.7\" y1=\"153.9\" x2=\"170.9\" y2=\"66.1\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"128.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"9.2\" y=\"159.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"268.3\" y=\"159.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><text x=\"151.2\" y=\"164.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><text x=\"179.4\" y=\"57.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"128.5\" y=\"76.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><path d=\"M132.7 49 A26 26 0 0 0 146.6 41.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"147.6\" y=\"60.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">35°</text><path d=\"M115.4 38.7 A20 20 0 0 0 131.7 43.1\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><path d=\"M48.2 136.9 A34 34 0 0 0 40.6 127.9\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"70.1\" y=\"138.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">20°</text><path d=\"M155.3 75.1 A18 18 0 0 0 183.6 78.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"166.2\" y=\"101.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">105°</text><path d=\"M241.8 136.9 A24 24 0 0 0 234.7 153.9\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"221.8\" y=\"138.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">45°</text></svg>",
      "answer": "50°",
      "solution": "<ol><li>삼각형 ㅁㄴㄷ에서 각 ㅁㄴㄷ=180°-105°-45°=30°입니다.</li><li>각 ㄱㄴㄷ=20°+30°=50°이므로 삼각형 ㄱㄴㄷ에서 각 ㄴㄱㄷ=180°-50°-45°=85°입니다.</li><li>따라서 각 ㄴㄱㄹ=85°-35°=50°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 삼각형 ㄱㄴㄷ에서 각 ㄴㄱㄹ의 크기를 구하세요.</p><svg viewBox=\"0 0 277.5 234.7\" style=\"width:100%;max-width:277px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형 ㄱㄴㄷ 안에 선분 ㄱㄹ, ㄴㅁ을 그은 그림\"><polygon points=\"127.2,23.4 18.7,211.3 258.7,211.3\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"127.2\" y1=\"23.4\" x2=\"150.3\" y2=\"211.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"18.7\" y1=\"211.3\" x2=\"189.6\" y2=\"112.6\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"127.2\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"9.2\" y=\"216.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"268.3\" y=\"216.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><text x=\"150.3\" y=\"222.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><text x=\"199.5\" y=\"105.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"131.8\" y=\"131.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅂ</text><path d=\"M130.4 49.2 A26 26 0 0 0 142.1 44.7\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"142.2\" y=\"62.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">28°</text><path d=\"M117.2 40.7 A20 20 0 0 0 129.6 43.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><path d=\"M48.2 194.3 A34 34 0 0 0 35.7 181.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"54.1\" y=\"175.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">30°</text><path d=\"M174 121.6 A18 18 0 0 0 200 127.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"181.8\" y=\"147.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">95°</text><path d=\"M245 191.6 A24 24 0 0 0 234.7 211.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"223.2\" y=\"192.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">55°</text></svg>",
      "answer": "37°",
      "solution": "<ol><li>삼각형 ㅁㄴㄷ에서 각 ㅁㄴㄷ=180°-95°-55°=30°입니다.</li><li>각 ㄱㄴㄷ=30°+30°=60°이므로 삼각형 ㄱㄴㄷ에서 각 ㄴㄱㄷ=180°-60°-55°=65°입니다.</li><li>따라서 각 ㄴㄱㄹ=65°-28°=37°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e3-example-3-2": {
    "key": "silryeok41U2E3Example32",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림에서 선분 ㄴㄹ, 선분 ㄷㅁ은 각각 각 ㄱㄴㄷ, 각 ㄱㄷㄴ의 이등분선이다. 각 ㄴㄱㄷ의 크기가 68°일 때, 각 ㄱㅁㄷ과 각 ㄱㄹㄴ의 크기의 합을 구하세요.</p><svg viewBox=\"0 0 237.5 189.6\" style=\"width:100%;max-width:237px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형 ㄱㄴㄷ과 두 각의 이등분선\"><polygon points=\"118.7,23.4 18.7,171.7 218.7,171.7\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"18.7\" y1=\"171.7\" x2=\"165.9\" y2=\"93.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"218.7\" y1=\"171.7\" x2=\"71.5\" y2=\"93.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"118.7\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"9.2\" y=\"177.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"228.3\" y=\"177.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><text x=\"61.6\" y=\"86.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"175.9\" y=\"86.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><path d=\"M108.7 38.3 A18 18 0 0 0 128.8 38.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"118.7\" y=\"55.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">68°</text></svg>",
      "answer": "168°",
      "solution": "<ol><li>삼각형 ㄱㄴㄷ에서 각 ㄱㄴㄷ+각 ㄱㄷㄴ=180°-68°=112°입니다.</li><li>삼각형 ㄱㅁㄷ에서 각 ㄱㅁㄷ=180°-(각 ㄴㄱㄷ)-(각 ㄱㄷㄴ의 반)이고, 삼각형 ㄱㄹㄴ에서 각 ㄱㄹㄴ=180°-(각 ㄴㄱㄷ)-(각 ㄱㄴㄷ의 반)입니다.</li><li>두 각을 더하면 360°-68°-68°-(각 ㄱㄴㄷ+각 ㄱㄷㄴ의 반)=360°-136°-56°=168°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 선분 ㄴㄹ, 선분 ㄷㅁ은 각각 각 ㄱㄴㄷ, 각 ㄱㄷㄴ의 이등분선이다. 각 ㄴㄱㄷ의 크기가 72°일 때, 각 ㄱㅁㄷ과 각 ㄱㄹㄴ의 크기의 합을 구하세요.</p><svg viewBox=\"0 0 237.5 176.6\" style=\"width:100%;max-width:237px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형 ㄱㄴㄷ과 두 각의 이등분선\"><polygon points=\"96.9,23.4 18.7,158.7 218.7,158.7\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"18.7\" y1=\"158.7\" x2=\"150.3\" y2=\"82.8\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"218.7\" y1=\"158.7\" x2=\"59.6\" y2=\"87.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"96.9\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"9.2\" y=\"164.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"228.3\" y=\"164.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><text x=\"49.2\" y=\"81.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"159.2\" y=\"74.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><path d=\"M87.9 39 A18 18 0 0 0 108.9 36.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"100.2\" y=\"55.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">72°</text></svg>",
      "answer": "162°",
      "solution": "<ol><li>삼각형 ㄱㄴㄷ에서 각 ㄱㄴㄷ+각 ㄱㄷㄴ=180°-72°=108°입니다.</li><li>삼각형 ㄱㅁㄷ에서 각 ㄱㅁㄷ=180°-(각 ㄴㄱㄷ)-(각 ㄱㄷㄴ의 반)이고, 삼각형 ㄱㄹㄴ에서 각 ㄱㄹㄴ=180°-(각 ㄴㄱㄷ)-(각 ㄱㄴㄷ의 반)입니다.</li><li>두 각을 더하면 360°-72°-72°-(각 ㄱㄴㄷ+각 ㄱㄷㄴ의 반)=360°-144°-54°=162°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 선분 ㄴㄹ, 선분 ㄷㅁ은 각각 각 ㄱㄴㄷ, 각 ㄱㄷㄴ의 이등분선이다. 각 ㄴㄱㄷ의 크기가 80°일 때, 각 ㄱㅁㄷ과 각 ㄱㄹㄴ의 크기의 합을 구하세요.</p><svg viewBox=\"0 0 237.5 156.5\" style=\"width:100%;max-width:237px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형 ㄱㄴㄷ과 두 각의 이등분선\"><polygon points=\"90.7,23.4 18.7,138.6 218.7,138.6\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"18.7\" y1=\"138.6\" x2=\"142.5\" y2=\"70\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"218.7\" y1=\"138.6\" x2=\"57.4\" y2=\"76.7\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"90.7\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"9.2\" y=\"144.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"228.3\" y=\"144.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><text x=\"47.2\" y=\"70.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㅁ</text><text x=\"150.5\" y=\"61.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><path d=\"M81.2 38.7 A18 18 0 0 0 104.1 35.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"95.2\" y=\"55.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">80°</text></svg>",
      "answer": "150°",
      "solution": "<ol><li>삼각형 ㄱㄴㄷ에서 각 ㄱㄴㄷ+각 ㄱㄷㄴ=180°-80°=100°입니다.</li><li>삼각형 ㄱㅁㄷ에서 각 ㄱㅁㄷ=180°-(각 ㄴㄱㄷ)-(각 ㄱㄷㄴ의 반)이고, 삼각형 ㄱㄹㄴ에서 각 ㄱㄹㄴ=180°-(각 ㄴㄱㄷ)-(각 ㄱㄴㄷ의 반)입니다.</li><li>두 각을 더하면 360°-80°-80°-(각 ㄱㄴㄷ+각 ㄱㄷㄴ의 반)=360°-160°-50°=150°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e3-example-3-3": {
    "key": "silryeok41U2E3Example33",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 도형에서 ㉠은 몇 도인지 구하세요.</p><svg viewBox=\"0 0 268.6 288.9\" style=\"width:100%;max-width:269px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"꼬인 다각형 그림\"><line x1=\"143.2\" y1=\"4\" x2=\"35.6\" y2=\"63.6\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"35.6\" y1=\"63.6\" x2=\"4\" y2=\"166.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"166.9\" x2=\"93.4\" y2=\"277.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"93.4\" y1=\"277.3\" x2=\"232.6\" y2=\"183.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"232.6\" y1=\"183.3\" x2=\"96.7\" y2=\"131.1\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"96.7\" y1=\"131.1\" x2=\"261.5\" y2=\"284.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"261.5\" y1=\"284.9\" x2=\"264.6\" y2=\"109.6\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"264.6\" y1=\"109.6\" x2=\"143.2\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M131.8 10.3 A13 13 0 0 0 153 12.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"139.6\" y=\"37.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">110°</text><path d=\"M31.8 76.1 A13 13 0 0 0 46.9 57.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"62\" y=\"85\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">136°</text><path d=\"M12.2 177 A13 13 0 0 0 7.8 154.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"37.4\" y=\"160.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">124°</text><path d=\"M104.1 270 A13 13 0 0 0 85.2 267.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"98.4\" y=\"243.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">95°</text><path d=\"M261.8 271.9 A13 13 0 0 0 252 276\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"249.8\" y=\"257.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉠</text><path d=\"M254.8 101 A13 13 0 0 0 264.4 122.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"233.5\" y=\"123.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">130°</text><path d=\"M112.7 146.1 A22 22 0 0 0 117.2 139\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"134.5\" y=\"133.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">22°</text><path d=\"M219.6 178.3 A14 14 0 0 0 221 191.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"202.8\" y=\"186.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">55°</text></svg>",
      "answer": "48°",
      "solution": "<ol><li>두 선분이 만나는 점을 ㅅ이라 하면, 22°와 55°가 있는 작은 삼각형에서 점 ㅅ의 각은 180°-22°-55°=103°이고, 맞꼭지각도 103°입니다.</li><li>바깥쪽 둘레를 따라 생기는 칠각형의 내각의 합은 180°×5=900°이고, 점 ㅅ에서의 안쪽 각은 360°-103°=257°입니다.</li><li>따라서 ㉠=900°-(110°+136°+124°+95°+257°+130°)=48°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 도형에서 ㉠은 몇 도인지 구하세요.</p><svg viewBox=\"0 0 262.2 300.1\" style=\"width:100%;max-width:262px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"꼬인 다각형 그림\"><line x1=\"144.9\" y1=\"4\" x2=\"36.2\" y2=\"54.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"36.2\" y1=\"54.7\" x2=\"4\" y2=\"159.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"159.9\" x2=\"88.3\" y2=\"271.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"88.3\" y1=\"271.7\" x2=\"233.4\" y2=\"191.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"233.4\" y1=\"191.2\" x2=\"95.2\" y2=\"108.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"95.2\" y1=\"108.2\" x2=\"247.4\" y2=\"296.1\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"247.4\" y1=\"296.1\" x2=\"258.2\" y2=\"89.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"258.2\" y1=\"89.4\" x2=\"144.9\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M133.1 9.5 A13 13 0 0 0 155.3 11.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"141.4\" y=\"37.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">118°</text><path d=\"M32.4 67.1 A13 13 0 0 0 47.9 49.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"61.8\" y=\"77\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">132°</text><path d=\"M11.8 170.3 A13 13 0 0 0 7.8 147.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"37.5\" y=\"154\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">126°</text><path d=\"M99.6 265.4 A13 13 0 0 0 80.4 261.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"95.3\" y=\"238.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">98°</text><path d=\"M248.1 283.1 A13 13 0 0 0 239.2 286\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"238.1\" y=\"267.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉠</text><path d=\"M247.8 81.6 A13 13 0 0 0 257.5 102.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"227.4\" y=\"103.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">124°</text><path d=\"M109.1 125.3 A22 22 0 0 0 114.1 119.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"132.3\" y=\"116.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">20°</text><path d=\"M221.4 184 A14 14 0 0 0 221.2 198\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"203.4\" y=\"190.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">60°</text></svg>",
      "answer": "42°",
      "solution": "<ol><li>두 선분이 만나는 점을 ㅅ이라 하면, 20°와 60°가 있는 작은 삼각형에서 점 ㅅ의 각은 180°-20°-60°=100°이고, 맞꼭지각도 100°입니다.</li><li>바깥쪽 둘레를 따라 생기는 칠각형의 내각의 합은 180°×5=900°이고, 점 ㅅ에서의 안쪽 각은 360°-100°=260°입니다.</li><li>따라서 ㉠=900°-(118°+132°+126°+98°+260°+124°)=42°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 도형에서 ㉠은 몇 도인지 구하세요.</p><svg viewBox=\"0 0 273.5 290.4\" style=\"width:100%;max-width:273px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"꼬인 다각형 그림\"><line x1=\"142.5\" y1=\"4\" x2=\"36.4\" y2=\"70.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"36.4\" y1=\"70.2\" x2=\"4\" y2=\"170.1\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"170.1\" x2=\"97.7\" y2=\"274.1\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"97.7\" y1=\"274.1\" x2=\"240.2\" y2=\"185.1\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"240.2\" y1=\"185.1\" x2=\"118.4\" y2=\"145.6\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"118.4\" y1=\"145.6\" x2=\"269.5\" y2=\"286.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"269.5\" y1=\"286.4\" x2=\"263.5\" y2=\"116.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"263.5\" y1=\"116.9\" x2=\"142.5\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M131.4 10.9 A13 13 0 0 0 152 12.9\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"139.2\" y=\"37.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">105°</text><path d=\"M32.4 82.6 A13 13 0 0 0 47.5 63.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"63.2\" y=\"91.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">140°</text><path d=\"M12.7 179.8 A13 13 0 0 0 8 157.7\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"37.3\" y=\"163\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">120°</text><path d=\"M108.7 267.3 A13 13 0 0 0 89 264.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"102.4\" y=\"240.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">100°</text><path d=\"M269 273.4 A13 13 0 0 0 259.9 277.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"257\" y=\"259.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉠</text><path d=\"M254 108 A13 13 0 0 0 264 129.9\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"232.6\" y=\"131\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">135°</text><path d=\"M134.5 160.6 A22 22 0 0 0 139.3 152.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"160\" y=\"170.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">25°</text><path d=\"M226.8 180.8 A14 14 0 0 0 228.3 192.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"210.4\" y=\"188.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">50°</text></svg>",
      "answer": "45°",
      "solution": "<ol><li>두 선분이 만나는 점을 ㅅ이라 하면, 25°와 50°가 있는 작은 삼각형에서 점 ㅅ의 각은 180°-25°-50°=105°이고, 맞꼭지각도 105°입니다.</li><li>바깥쪽 둘레를 따라 생기는 칠각형의 내각의 합은 180°×5=900°이고, 점 ㅅ에서의 안쪽 각은 360°-105°=255°입니다.</li><li>따라서 ㉠=900°-(105°+140°+120°+100°+255°+135°)=45°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e3-example-3-4": {
    "key": "silryeok41U2E3Example34",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>직사각형 4개를 다음 그림과 같이 놓았을 때 ㉠의 각도를 구하세요.</p><svg viewBox=\"0 0 295 229.2\" style=\"width:100%;max-width:295px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직사각형 4개를 놓은 그림\"><polygon points=\"261.2,57.4 49,50 50.6,4 262.8,11.4\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"49,50 49,124.9 4,124.9 4,50\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"49,124.9 125.1,188.8 98.1,221 22,157.1\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"125.1,188.8 261.2,57.4 289,86.2 152.9,217.6\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M49.5 36 A14 14 0 0 0 35 50\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"28.2\" y=\"28.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">92°</text><path d=\"M59 133.3 A13 13 0 0 0 49 111.9\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"78\" y=\"111.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">130°</text><path d=\"M117.4 198 A12 12 0 0 0 133.4 197.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"126.1\" y=\"216.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">84°</text><path d=\"M269.5 66 A12 12 0 0 0 261.6 45.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"285.5\" y=\"48.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉠</text></svg>",
      "answer": "134°",
      "solution": "<ol><li>가운데에 생긴 사각형의 네 꼭짓점에는 각각 직사각형 두 개의 직각이 모여 있고, 한 점을 둘러싼 각의 합은 360°입니다.</li><li>92°가 있는 꼭짓점에서 가운데 사각형의 각은 360°-90°-90°-92°=88°입니다.</li><li>84°가 있는 꼭짓점에서 가운데 사각형의 각은 360°-90°-90°-84°=96°입니다.</li><li>사각형의 내각의 합은 360°이므로 ㉠이 있는 꼭짓점에서 가운데 사각형의 각은 360°-88°-130°-96°=46°입니다.</li><li>따라서 ㉠=360°-90°-90°-46°=134°입니다.</li></ol>"
     },
     {
      "prompt": "<p>직사각형 4개를 다음 그림과 같이 놓았을 때 ㉠의 각도를 구하세요.</p><svg viewBox=\"0 0 285.1 224.8\" style=\"width:100%;max-width:285px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직사각형 4개를 놓은 그림\"><polygon points=\"251.2,67.5 49,49.8 53,4 255.2,21.7\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"49,49.8 49,124.8 4,124.8 4,49.8\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"49,124.8 134.2,184.5 110.1,218.9 24.9,159.2\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"134.2,184.5 251.2,67.5 279.4,95.8 162.5,212.8\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M50.2 35.9 A14 14 0 0 0 35 49.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"28.7\" y=\"27.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">95°</text><path d=\"M59.6 132.3 A13 13 0 0 0 49 111.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"77.4\" y=\"110\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">125°</text><path d=\"M127.3 194.3 A12 12 0 0 0 142.7 193\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"136.6\" y=\"212.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">80°</text><path d=\"M259.6 76 A12 12 0 0 0 252.2 55.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"275.6\" y=\"58.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉠</text></svg>",
      "answer": "130°",
      "solution": "<ol><li>가운데에 생긴 사각형의 네 꼭짓점에는 각각 직사각형 두 개의 직각이 모여 있고, 한 점을 둘러싼 각의 합은 360°입니다.</li><li>95°가 있는 꼭짓점에서 가운데 사각형의 각은 360°-90°-90°-95°=85°입니다.</li><li>80°가 있는 꼭짓점에서 가운데 사각형의 각은 360°-90°-90°-80°=100°입니다.</li><li>사각형의 내각의 합은 360°이므로 ㉠이 있는 꼭짓점에서 가운데 사각형의 각은 360°-85°-125°-100°=50°입니다.</li><li>따라서 ㉠=360°-90°-90°-50°=130°입니다.</li></ol>"
     },
     {
      "prompt": "<p>직사각형 4개를 다음 그림과 같이 놓았을 때 ㉠의 각도를 구하세요.</p><svg viewBox=\"0 0 259.5 216.7\" style=\"width:100%;max-width:259px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직사각형 4개를 놓은 그림\"><polygon points=\"225.4,80.4 49,49.3 57,4 233.4,35.1\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"49,49.3 49,124.3 4,124.3 4,49.3\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"49,124.3 139.1,176.3 118.1,212.7 28,160.7\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"139.1,176.3 225.4,80.4 255.1,107.2 168.8,203.1\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M51.4 35.5 A14 14 0 0 0 35 49.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"29.7\" y=\"26.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">100°</text><path d=\"M60.3 130.8 A13 13 0 0 0 49 111.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"76.7\" y=\"108.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">120°</text><path d=\"M133.1 186.7 A12 12 0 0 0 148 184.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"143.4\" y=\"204\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">78°</text><path d=\"M234.3 88.4 A12 12 0 0 0 227.5 68.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"250\" y=\"71.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉠</text></svg>",
      "answer": "122°",
      "solution": "<ol><li>가운데에 생긴 사각형의 네 꼭짓점에는 각각 직사각형 두 개의 직각이 모여 있고, 한 점을 둘러싼 각의 합은 360°입니다.</li><li>100°가 있는 꼭짓점에서 가운데 사각형의 각은 360°-90°-90°-100°=80°입니다.</li><li>78°가 있는 꼭짓점에서 가운데 사각형의 각은 360°-90°-90°-78°=102°입니다.</li><li>사각형의 내각의 합은 360°이므로 ㉠이 있는 꼭짓점에서 가운데 사각형의 각은 360°-80°-120°-102°=58°입니다.</li><li>따라서 ㉠=360°-90°-90°-58°=122°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e3-mission-1": {
    "key": "silryeok41U2E3Mission1",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림에서 ㉠, ㉡, ㉢, ㉣, ㉤의 각도의 합을 구하세요.</p><svg viewBox=\"0 0 282.5 254.2\" style=\"width:100%;max-width:282px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형의 꼭짓점을 지나는 직선 세 개\"><polygon points=\"60.4,211.4 230.4,211.4 153.6,11.4\" style=\"fill:#d9d9d9;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"68.9\" y1=\"4\" x2=\"238.3\" y2=\"18.8\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"190.8\" x2=\"149.7\" y2=\"243.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"278.5\" y1=\"184.7\" x2=\"160.4\" y2=\"250.2\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M146.9 25.9 A16 16 0 0 0 159.4 26.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"152.6\" y=\"41.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">46°</text><path d=\"M139.7 10.2 A14 14 0 0 0 147.7 24.1\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"127.6\" y=\"26.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉠</text><path d=\"M158.6 24.5 A14 14 0 0 0 167.6 12.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"177.6\" y=\"29.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉤</text><path d=\"M67.1 196.9 A16 16 0 0 0 45.3 205.9\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"47.4\" y=\"180\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">95°</text><path d=\"M72.4 211.4 A12 12 0 0 0 65.5 200.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"82.3\" y=\"197.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉡</text><path d=\"M92.3 223 A34 34 0 0 0 94.4 211.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"109.6\" y=\"220.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">20°</text><path d=\"M242.6 204.6 A14 14 0 0 0 225.4 198.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"241.3\" y=\"181.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">82°</text><path d=\"M226.1 200.2 A12 12 0 0 0 218.4 211.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"209\" y=\"196.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉣</text><path d=\"M204.4 211.4 A26 26 0 0 0 207.6 224\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"189.7\" y=\"221.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉢</text></svg>",
      "answer": "297°",
      "solution": "<ol><li>위쪽 직선에서 ㉠+46°+㉤=180°이므로 ㉠+㉤=180°-46°=134°입니다.</li><li>왼쪽 아래 꼭짓점을 지나는 직선에서 ㉡=180°-95°-20°=65°입니다.</li><li>삼각형의 내각의 합에서 ㉣=180°-46°-65°=69°입니다.</li><li>오른쪽 아래 꼭짓점을 지나는 직선에서 ㉢=180°-82°-69°=29°입니다.</li><li>따라서 합은 134°+65°+29°+69°=297°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 ㉠, ㉡, ㉢, ㉣, ㉤의 각도의 합을 구하세요.</p><svg viewBox=\"0 0 281.4 231.1\" style=\"width:100%;max-width:281px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형의 꼭짓점을 지나는 직선 세 개\"><polygon points=\"58.4,187 228.4,187 181.3,11.4\" style=\"fill:#d9d9d9;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"96.7\" y1=\"4\" x2=\"266\" y2=\"18.8\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"161.6\" x2=\"144.5\" y2=\"227.1\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"277.4\" y1=\"162\" x2=\"157.1\" y2=\"223.3\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M172.2 24.5 A16 16 0 0 0 185.5 26.9\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"176.1\" y=\"41\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">50°</text><path d=\"M167.4 10.2 A14 14 0 0 0 173.3 22.9\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"154.1\" y=\"24.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉠</text><path d=\"M185 24.9 A14 14 0 0 0 195.3 12.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"204.3\" y=\"30.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉤</text><path d=\"M67.6 173.9 A16 16 0 0 0 43.9 180.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"49.6\" y=\"154.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">100°</text><path d=\"M70.4 187 A12 12 0 0 0 65.3 177.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"81.4\" y=\"175\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉡</text><path d=\"M89.2 201.4 A34 34 0 0 0 92.4 187\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"107.2\" y=\"197.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">25°</text><path d=\"M240.9 180.6 A14 14 0 0 0 224.8 173.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"241.4\" y=\"157.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">78°</text><path d=\"M225.3 175.4 A12 12 0 0 0 216.4 187\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"207.8\" y=\"171.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉣</text><path d=\"M202.4 187 A26 26 0 0 0 205.2 198.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"187.5\" y=\"196.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉢</text></svg>",
      "answer": "287°",
      "solution": "<ol><li>위쪽 직선에서 ㉠+50°+㉤=180°이므로 ㉠+㉤=180°-50°=130°입니다.</li><li>왼쪽 아래 꼭짓점을 지나는 직선에서 ㉡=180°-100°-25°=55°입니다.</li><li>삼각형의 내각의 합에서 ㉣=180°-50°-55°=75°입니다.</li><li>오른쪽 아래 꼭짓점을 지나는 직선에서 ㉢=180°-78°-75°=27°입니다.</li><li>따라서 합은 130°+55°+27°+75°=287°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 ㉠, ㉡, ㉢, ㉣, ㉤의 각도의 합을 구하세요.</p><svg viewBox=\"0 0 282.6 273.1\" style=\"width:100%;max-width:283px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형의 꼭짓점을 지나는 직선 세 개\"><polygon points=\"59.6,232.8 229.6,232.8 140.2,11.4\" style=\"fill:#d9d9d9;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"55.5\" y1=\"4\" x2=\"224.9\" y2=\"18.8\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"210.3\" x2=\"147.7\" y2=\"268.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"278.6\" y1=\"207.8\" x2=\"158.4\" y2=\"269.1\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M134.7 26.4 A16 16 0 0 0 146.2 26.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"140.7\" y=\"41.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">42°</text><path d=\"M126.3 10.2 A14 14 0 0 0 135.4 24.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"114.9\" y=\"27.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉠</text><path d=\"M145.4 24.4 A14 14 0 0 0 154.1 12.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"164.3\" y=\"29.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉤</text><path d=\"M65.1 217.7 A16 16 0 0 0 44.8 226.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"45.8\" y=\"201.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">88°</text><path d=\"M71.6 232.8 A12 12 0 0 0 63.7 221.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"80.9\" y=\"217.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉡</text><path d=\"M91.2 245.5 A34 34 0 0 0 93.6 232.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"108.7\" y=\"242.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">22°</text><path d=\"M242.1 226.4 A14 14 0 0 0 224.4 219.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"240.8\" y=\"202.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">85°</text><path d=\"M225.1 221.6 A12 12 0 0 0 217.6 232.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"208.1\" y=\"218.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉣</text><path d=\"M203.6 232.8 A26 26 0 0 0 206.5 244.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"188.8\" y=\"242.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉢</text></svg>",
      "answer": "303°",
      "solution": "<ol><li>위쪽 직선에서 ㉠+42°+㉤=180°이므로 ㉠+㉤=180°-42°=138°입니다.</li><li>왼쪽 아래 꼭짓점을 지나는 직선에서 ㉡=180°-88°-22°=70°입니다.</li><li>삼각형의 내각의 합에서 ㉣=180°-42°-70°=68°입니다.</li><li>오른쪽 아래 꼭짓점을 지나는 직선에서 ㉢=180°-85°-68°=27°입니다.</li><li>따라서 합은 138°+70°+27°+68°=303°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e3-mission-2": {
    "key": "silryeok41U2E3Mission2",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림에서 각 ㉠, ㉡, ㉢, ㉣, ㉤, ㉥의 크기의 합을 구하세요.</p><svg viewBox=\"0 0 181.2 208\" style=\"width:100%;max-width:181px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"정삼각형 두 개를 겹친 별 모양\"><title>정삼각형 두 개를 겹친 별 모양</title><polygon points=\"90.6,4 4,154 177.2,154\" style=\"fill:#bdbdbd;fill-opacity:0.55;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"90.6,204 177.2,54 4,54\" style=\"fill:#bdbdbd;fill-opacity:0.55;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"90.6\" y=\"28\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉠</text><text x=\"24.8\" y=\"66\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉡</text><text x=\"24.8\" y=\"142\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉢</text><text x=\"90.6\" y=\"180\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉣</text><text x=\"156.4\" y=\"142\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉤</text><text x=\"156.4\" y=\"66\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉥</text></svg>",
      "answer": "360°",
      "solution": "<ol><li>별 모양은 삼각형 2개를 겹쳐 놓은 것이고, ㉠~㉥은 두 삼각형의 꼭짓점 6개의 각입니다.</li><li>한 삼각형의 내각의 합은 180°이므로 두 삼각형의 꼭짓점의 각을 모두 더하면 180°×2=360°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 ㉠, ㉡, ㉢, ㉣, ㉤, ㉥의 크기의 합을 구하세요.</p><svg viewBox=\"0 0 208 224\" style=\"width:100%;max-width:208px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형 두 개를 겹친 별 모양(위아래로 조금 긴 모양)\"><title>삼각형 두 개를 겹친 별 모양(위아래로 조금 긴 모양)</title><polygon points=\"104,4 8,166 204,160\" style=\"fill:#bdbdbd;fill-opacity:0.55;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"110,220 200,60 4,70\" style=\"fill:#bdbdbd;fill-opacity:0.55;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"104\" y=\"28\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉠</text><text x=\"25.8\" y=\"80\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉡</text><text x=\"29.3\" y=\"154.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉢</text><text x=\"108.6\" y=\"196\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉣</text><text x=\"182\" y=\"150.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉤</text><text x=\"179.3\" y=\"72.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉥</text></svg>",
      "answer": "360°",
      "solution": "<ol><li>별 모양은 삼각형 2개를 겹쳐 놓은 것이고, ㉠~㉥은 두 삼각형의 꼭짓점 6개의 각입니다.</li><li>한 삼각형의 내각의 합은 180°이므로 두 삼각형의 꼭짓점의 각을 모두 더하면 180°×2=360°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 ㉠, ㉡, ㉢, ㉣, ㉤, ㉥의 크기의 합을 구하세요.</p><svg viewBox=\"0 0 212 214\" style=\"width:100%;max-width:212px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형 두 개를 겹친 별 모양(비스듬히 기운 모양)\"><title>삼각형 두 개를 겹친 별 모양(비스듬히 기운 모양)</title><polygon points=\"84,4 4,172 208,148\" style=\"fill:#bdbdbd;fill-opacity:0.55;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"98,210 202,62 8,48\" style=\"fill:#bdbdbd;fill-opacity:0.55;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"86.7\" y=\"27.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉠</text><text x=\"27.6\" y=\"61.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉡</text><text x=\"23.9\" y=\"158.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉢</text><text x=\"97.5\" y=\"186\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉣</text><text x=\"185.3\" y=\"140.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉤</text><text x=\"180.1\" y=\"71.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">㉥</text></svg>",
      "answer": "360°",
      "solution": "<ol><li>별 모양은 삼각형 2개를 겹쳐 놓은 것이고, ㉠~㉥은 두 삼각형의 꼭짓점 6개의 각입니다.</li><li>한 삼각형의 내각의 합은 180°이므로 두 삼각형의 꼭짓점의 각을 모두 더하면 180°×2=360°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e3-mission-3": {
    "key": "silryeok41U2E3Mission3",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림은 삼각형 2개를 겹쳐 놓은 것이다. ㉠은 몇 도인지 구하세요.</p><svg viewBox=\"0 0 342 185.3\" style=\"width:100%;max-width:342px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직각삼각형 2개를 겹쳐 놓은 그림\"><polygon points=\"44,131.3 338,131.3 117.5,4\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"4,54.3 185.3,181.3 291.9,29.1\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M113 11.8 L120.8 16.3 L125.3 8.5\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><path d=\"M178 176.1 L183.1 168.8 L190.5 173.9\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><path d=\"M28.6 71.5 A30 30 0 0 0 33.9 51.7\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"48.4\" y=\"66.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">40°</text><path d=\"M303.4 111.3 A40 40 0 0 0 298 131.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"282\" y=\"116.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">30°</text><path d=\"M164.3 40.3 A14 14 0 0 0 190.4 46.1\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"171.3\" y=\"70.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">145°</text><path d=\"M228.4 119.8 A14 14 0 0 0 206.3 131.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"206.5\" y=\"104.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉠</text></svg>",
      "answer": "125°",
      "solution": "<ol><li>40°가 있는 직각삼각형의 나머지 한 각은 180°-90°-40°=50°입니다.</li><li>145°와 이웃한 각은 180°-145°=35°이므로, 50°와 35°를 두 각으로 하는 작은 삼각형의 나머지 각은 180°-50°-35°=95°이고, 그 맞꼭지각도 95°입니다.</li><li>30°와 95°를 두 각으로 하는 삼각형의 나머지 각은 180°-30°-95°=55°입니다.</li><li>㉠은 이 각과 일직선을 이루므로 ㉠=180°-55°=125°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림은 삼각형 2개를 겹쳐 놓은 것이다. ㉠은 몇 도인지 구하세요.</p><svg viewBox=\"0 0 342 169.7\" style=\"width:100%;max-width:342px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직각삼각형 2개를 겹쳐 놓은 그림\"><polygon points=\"44,121.6 338,121.6 96.5,9\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"4,81.6 234.9,165.7 293.8,4\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M92.7 17.2 L100.9 21 L104.7 12.8\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><path d=\"M226.5 162.6 L229.5 154.2 L238 157.2\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><path d=\"M32.2 91.9 A30 30 0 0 0 33 73.9\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"50\" y=\"83.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">35°</text><path d=\"M301.7 104.7 A40 40 0 0 0 298 121.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"281.4\" y=\"109.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">25°</text><path d=\"M148.1 43 A14 14 0 0 0 174.3 45.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"158.8\" y=\"71.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">140°</text><path d=\"M255.7 108.5 A14 14 0 0 0 237 121.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"233.8\" y=\"97.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉠</text></svg>",
      "answer": "110°",
      "solution": "<ol><li>35°가 있는 직각삼각형의 나머지 한 각은 180°-90°-35°=55°입니다.</li><li>140°와 이웃한 각은 180°-140°=40°이므로, 55°와 40°를 두 각으로 하는 작은 삼각형의 나머지 각은 180°-55°-40°=85°이고, 그 맞꼭지각도 85°입니다.</li><li>25°와 85°를 두 각으로 하는 삼각형의 나머지 각은 180°-25°-85°=70°입니다.</li><li>㉠은 이 각과 일직선을 이루므로 ㉠=180°-70°=110°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림은 삼각형 2개를 겹쳐 놓은 것이다. ㉠은 몇 도인지 구하세요.</p><svg viewBox=\"0 0 342 190.3\" style=\"width:100%;max-width:342px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직각삼각형 2개를 겹쳐 놓은 그림\"><polygon points=\"44,131.3 338,131.3 117.5,4\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"4,36.3 154,186.3 304,36.3\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M113 11.8 L120.8 16.3 L125.3 8.5\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><path d=\"M147.6 179.9 L154 173.6 L160.4 179.9\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><path d=\"M25.2 57.5 A30 30 0 0 0 34 36.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"46.5\" y=\"53.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">45°</text><path d=\"M303.4 111.3 A40 40 0 0 0 298 131.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"282\" y=\"116.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">30°</text><path d=\"M159.5 36.3 A14 14 0 0 0 185.6 43.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"165.2\" y=\"67.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">150°</text><path d=\"M218.9 121.4 A14 14 0 0 0 195 131.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"197.5\" y=\"103.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉠</text></svg>",
      "answer": "135°",
      "solution": "<ol><li>45°가 있는 직각삼각형의 나머지 한 각은 180°-90°-45°=45°입니다.</li><li>150°와 이웃한 각은 180°-150°=30°이므로, 45°와 30°를 두 각으로 하는 작은 삼각형의 나머지 각은 180°-45°-30°=105°이고, 그 맞꼭지각도 105°입니다.</li><li>30°와 105°를 두 각으로 하는 삼각형의 나머지 각은 180°-30°-105°=45°입니다.</li><li>㉠은 이 각과 일직선을 이루므로 ㉠=180°-45°=135°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e3-mission-4": {
    "key": "silryeok41U2E3Mission4",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 도형에서 각 ㄱㄴㄹ과 각 ㄹㄴㄷ의 크기가 같고, 각 ㄱㄷㄹ과 각 ㄹㄷㄴ의 크기도 같다. 각 ㄴㄹㄷ의 크기를 구하세요.</p><svg viewBox=\"0 0 277.5 160.1\" style=\"width:100%;max-width:277px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형 ㄱㄴㄷ 안의 점 ㄹ\"><polygon points=\"122,23.4 18.7,142.2 258.7,142.2\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"18.7\" y1=\"142.2\" x2=\"126.9\" y2=\"92.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"258.7\" y1=\"142.2\" x2=\"126.9\" y2=\"92.9\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"122\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"9.2\" y=\"147.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"268.3\" y=\"147.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><text x=\"126.9\" y=\"80.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><path d=\"M116.1 30.2 L122.9 36.1 L128.8 29.3\" style=\"fill:none;stroke:#222;stroke-width:1.0px\"/><path d=\"M116 97.9 A12 12 0 0 0 138.1 97.1\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/></svg>",
      "answer": "135°",
      "solution": "<ol><li>각 ㄴㄱㄷ이 직각(90°)이므로 삼각형 ㄱㄴㄷ에서 각 ㄱㄴㄷ+각 ㄱㄷㄴ=180°-90°=90°입니다.</li><li>각 ㄹㄴㄷ과 각 ㄹㄷㄴ은 각각 각 ㄱㄴㄷ, 각 ㄱㄷㄴ의 반이므로 각 ㄹㄴㄷ+각 ㄹㄷㄴ=90°÷2=45°입니다.</li><li>삼각형 ㄹㄴㄷ에서 각 ㄴㄹㄷ=180°-45°=135°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 도형에서 각 ㄱㄴㄹ과 각 ㄹㄴㄷ의 크기가 같고, 각 ㄱㄷㄹ과 각 ㄹㄷㄴ의 크기도 같다. 각 ㄴㄹㄷ의 크기를 구하세요.</p><svg viewBox=\"0 0 277.5 247\" style=\"width:100%;max-width:277px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형 ㄱㄴㄷ 안의 점 ㄹ\"><polygon points=\"114.7,23.4 18.7,229.1 258.7,229.1\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"18.7\" y1=\"229.1\" x2=\"126.6\" y2=\"160.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"258.7\" y1=\"229.1\" x2=\"126.6\" y2=\"160.4\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"114.7\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"9.2\" y=\"234.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"268.3\" y=\"234.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><text x=\"126.6\" y=\"148.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><path d=\"M107.9 37.9 A16 16 0 0 0 123.8 36.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"117.3\" y=\"53.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">60°</text><path d=\"M116.5 166.8 A12 12 0 0 0 137.3 165.9\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/></svg>",
      "answer": "120°",
      "solution": "<ol><li>각 ㄴㄱㄷ이 60°이므로 삼각형 ㄱㄴㄷ에서 각 ㄱㄴㄷ+각 ㄱㄷㄴ=180°-60°=120°입니다.</li><li>각 ㄹㄴㄷ과 각 ㄹㄷㄴ은 각각 각 ㄱㄴㄷ, 각 ㄱㄷㄴ의 반이므로 각 ㄹㄴㄷ+각 ㄹㄷㄴ=120°÷2=60°입니다.</li><li>삼각형 ㄹㄴㄷ에서 각 ㄴㄹㄷ=180°-60°=120°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 도형에서 각 ㄱㄴㄹ과 각 ㄹㄴㄷ의 크기가 같고, 각 ㄱㄷㄹ과 각 ㄹㄷㄴ의 크기도 같다. 각 ㄴㄹㄷ의 크기를 구하세요.</p><svg viewBox=\"0 0 277.5 182.5\" style=\"width:100%;max-width:277px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"삼각형 ㄱㄴㄷ 안의 점 ㄹ\"><polygon points=\"117.6,23.4 18.7,164.6 258.7,164.6\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"18.7\" y1=\"164.6\" x2=\"125.1\" y2=\"109.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"258.7\" y1=\"164.6\" x2=\"125.1\" y2=\"109.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"117.6\" y=\"12.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"9.2\" y=\"170.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"268.3\" y=\"170.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄷ</text><text x=\"125.1\" y=\"97.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄹ</text><path d=\"M108.4 36.5 A16 16 0 0 0 128.9 34.7\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"120.2\" y=\"53.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">80°</text><path d=\"M114.4 114.7 A12 12 0 0 0 136.2 113.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/></svg>",
      "answer": "130°",
      "solution": "<ol><li>각 ㄴㄱㄷ이 80°이므로 삼각형 ㄱㄴㄷ에서 각 ㄱㄴㄷ+각 ㄱㄷㄴ=180°-80°=100°입니다.</li><li>각 ㄹㄴㄷ과 각 ㄹㄷㄴ은 각각 각 ㄱㄴㄷ, 각 ㄱㄷㄴ의 반이므로 각 ㄹㄴㄷ+각 ㄹㄷㄴ=100°÷2=50°입니다.</li><li>삼각형 ㄹㄴㄷ에서 각 ㄴㄹㄷ=180°-50°=130°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e3-mission-5": {
    "key": "silryeok41U2E3Mission5",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 그림에서 각 ㉠의 크기를 구하세요.</p><svg viewBox=\"0 0 369 127.3\" style=\"width:100%;max-width:369px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"산 모양 도형\"><line x1=\"9.3\" y1=\"123.3\" x2=\"358.5\" y2=\"123.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"35.3\" y1=\"123.3\" x2=\"84.5\" y2=\"64.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"84.5\" y1=\"64.7\" x2=\"107.7\" y2=\"95.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"107.7\" y1=\"95.4\" x2=\"162.7\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"162.7\" y1=\"4\" x2=\"221.2\" y2=\"101.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"221.2\" y1=\"101.3\" x2=\"273.5\" y2=\"39\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"273.5\" y1=\"39\" x2=\"332.5\" y2=\"123.3\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M44.3 112.6 A14 14 0 0 0 21.3 123.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"21.8\" y=\"94.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">130°</text><path d=\"M346.5 123.3 A14 14 0 0 0 324.4 111.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"347.2\" y=\"94.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">125°</text><path d=\"M76.8 73.9 A12 12 0 0 0 91.7 74.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"83.8\" y=\"92.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">77°</text><path d=\"M113.9 85.2 A12 12 0 0 0 100.5 85.9\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"106.1\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">68°</text><path d=\"M156.5 14.3 A12 12 0 0 0 168.8 14.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"162.7\" y=\"31\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉠</text><path d=\"M228.9 92.2 A12 12 0 0 0 215 91.1\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"223.5\" y=\"71.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">71°</text><path d=\"M265.7 48.2 A12 12 0 0 0 280.3 48.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"272.2\" y=\"67\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">75°</text></svg>",
      "answer": "62°",
      "solution": "<ol><li>산 모양의 둘레와 아래 직선으로 둘러싸인 도형은 칠각형이므로 내각의 합은 180°×5=900°입니다.</li><li>양쪽 아래 꼭짓점의 안쪽 각은 180°-130°=50°, 180°-125°=55°입니다.</li><li>움푹 들어간 두 꼭짓점의 안쪽 각은 360°-68°=292°, 360°-71°=289°입니다.</li><li>따라서 ㉠=900°-(50°+77°+292°+289°+75°+55°)=62°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 ㉠의 크기를 구하세요.</p><svg viewBox=\"0 0 343.5 127.5\" style=\"width:100%;max-width:343px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"산 모양 도형\"><line x1=\"9.8\" y1=\"123.5\" x2=\"332.1\" y2=\"123.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"35.8\" y1=\"123.5\" x2=\"84.2\" y2=\"61.6\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"84.2\" y1=\"61.6\" x2=\"110.9\" y2=\"101.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"110.9\" y1=\"101.2\" x2=\"169.3\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"169.3\" y1=\"4\" x2=\"198.6\" y2=\"76.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"198.6\" y1=\"76.7\" x2=\"248.7\" y2=\"31.6\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"248.7\" y1=\"31.6\" x2=\"306.1\" y2=\"123.5\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M44.4 112.5 A14 14 0 0 0 21.8 123.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"21.8\" y=\"94.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">128°</text><path d=\"M320.1 123.5 A14 14 0 0 0 298.7 111.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"321.7\" y=\"95.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">122°</text><path d=\"M76.8 71.1 A12 12 0 0 0 90.9 71.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"83.2\" y=\"89.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">72°</text><path d=\"M117.1 90.9 A12 12 0 0 0 104.2 91.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"110.1\" y=\"71.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">65°</text><path d=\"M163.1 14.3 A12 12 0 0 0 173.8 15.1\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"167.2\" y=\"30.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉠</text><path d=\"M207.6 68.6 A12 12 0 0 0 194.2 65.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"205.4\" y=\"47.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">70°</text><path d=\"M239.8 39.6 A12 12 0 0 0 255.1 41.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"244.8\" y=\"59.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">80°</text></svg>",
      "answer": "53°",
      "solution": "<ol><li>산 모양의 둘레와 아래 직선으로 둘러싸인 도형은 칠각형이므로 내각의 합은 180°×5=900°입니다.</li><li>양쪽 아래 꼭짓점의 안쪽 각은 180°-128°=52°, 180°-122°=58°입니다.</li><li>움푹 들어간 두 꼭짓점의 안쪽 각은 360°-65°=295°, 360°-70°=290°입니다.</li><li>따라서 ㉠=900°-(52°+72°+295°+290°+80°+58°)=53°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 그림에서 각 ㉠의 크기를 구하세요.</p><svg viewBox=\"0 0 367.1 116.7\" style=\"width:100%;max-width:367px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"산 모양 도형\"><line x1=\"8\" y1=\"112.7\" x2=\"357.7\" y2=\"112.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"34\" y1=\"112.7\" x2=\"89.8\" y2=\"57\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"89.8\" y1=\"57\" x2=\"116.4\" y2=\"95.1\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"116.4\" y1=\"95.1\" x2=\"180.2\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"180.2\" y1=\"4\" x2=\"239.4\" y2=\"85.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"239.4\" y1=\"85.5\" x2=\"267.7\" y2=\"36.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"267.7\" y1=\"36.4\" x2=\"331.7\" y2=\"112.7\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M43.9 102.8 A14 14 0 0 0 20 112.7\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"21.8\" y=\"83.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">135°</text><path d=\"M345.7 112.7 A14 14 0 0 0 322.7 102\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"345.3\" y=\"83.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">130°</text><path d=\"M81.3 65.5 A12 12 0 0 0 96.6 66.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"87.3\" y=\"84.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">80°</text><path d=\"M123.3 85.3 A12 12 0 0 0 109.5 85.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"116.4\" y=\"65.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">70°</text><path d=\"M173.3 13.8 A12 12 0 0 0 187.3 13.7\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"180.5\" y=\"31\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222\">㉠</text><path d=\"M245.4 75.1 A12 12 0 0 0 232.3 75.7\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"237.8\" y=\"55.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">66°</text><path d=\"M261.7 46.8 A12 12 0 0 0 275.4 45.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"270.2\" y=\"64.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">70°</text></svg>",
      "answer": "71°",
      "solution": "<ol><li>산 모양의 둘레와 아래 직선으로 둘러싸인 도형은 칠각형이므로 내각의 합은 180°×5=900°입니다.</li><li>양쪽 아래 꼭짓점의 안쪽 각은 180°-135°=45°, 180°-130°=50°입니다.</li><li>움푹 들어간 두 꼭짓점의 안쪽 각은 360°-70°=290°, 360°-66°=294°입니다.</li><li>따라서 ㉠=900°-(45°+80°+290°+294°+70°+50°)=71°입니다.</li></ol>"
     }
    ]
   },
   "4-1s-u2-e3-mission-6": {
    "key": "silryeok41U2E3Mission6",
    "resultContract": "single-value",
    "answerVisualRequired": false,
    "pool": [
     {
      "prompt": "<p>다음 도형에서 각 ㄱ과 각 ㄴ의 크기의 합을 구하세요.</p><svg viewBox=\"0 0 308.3 276.8\" style=\"width:100%;max-width:308px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"꼬인 도형 그림\"><line x1=\"89.4\" y1=\"253.8\" x2=\"4\" y2=\"109.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"109.9\" x2=\"127.1\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"127.1\" y1=\"4\" x2=\"262.3\" y2=\"26.1\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"262.3\" y1=\"26.1\" x2=\"304.3\" y2=\"166\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"304.3\" y1=\"166\" x2=\"239.4\" y2=\"272.8\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"239.4\" y1=\"272.8\" x2=\"110.1\" y2=\"137.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"89.4\" y1=\"253.8\" x2=\"184.6\" y2=\"137.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"110.1\" y1=\"137.5\" x2=\"184.6\" y2=\"137.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"98.1\" y=\"137.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"196.6\" y=\"137.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><path d=\"M97 244.5 A12 12 0 0 0 83.3 243.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"91.8\" y=\"221.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">70°</text><path d=\"M245.6 262.5 A12 12 0 0 0 231.1 264.1\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"235.9\" y=\"241\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">75°</text><path d=\"M300.9 154.5 A12 12 0 0 0 298.1 176.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"272.6\" y=\"161.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">132°</text><path d=\"M250.5 24.2 A12 12 0 0 0 265.8 37.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"241.2\" y=\"50.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">116°</text><path d=\"M118.1 11.8 A12 12 0 0 0 139 5.9\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"135.8\" y=\"34.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">130°</text><path d=\"M10.1 120.2 A12 12 0 0 0 13.1 102.1\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"35.6\" y=\"115.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">100°</text><path d=\"M119.1 146.9 A13 13 0 0 0 123.1 137.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><path d=\"M171.6 137.5 A13 13 0 0 0 176.4 147.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/></svg>",
      "answer": "97°",
      "solution": "<ol><li>두 선분이 엇갈려 만나는 점을 ㅁ이라 하고, 점 ㅁ에서 아래쪽 두 선분이 이루는 각을 □라 합니다.</li><li>바깥쪽 둘레를 따라 생기는 칠각형의 내각의 합은 180°×5=900°이고, 점 ㅁ에서의 안쪽 각은 360°-□입니다.</li><li>100°+130°+116°+132°+75°+70°=623°이므로 623°+360°-□=900°, □=83°입니다.</li><li>각 ㄱㅁㄴ은 □와 맞꼭지각이므로 83°이고, 삼각형 ㄱㅁㄴ에서 각 ㄱ+각 ㄴ=180°-83°=97°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 도형에서 각 ㄱ과 각 ㄴ의 크기의 합을 구하세요.</p><svg viewBox=\"0 0 310.2 268.8\" style=\"width:100%;max-width:310px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"꼬인 도형 그림\"><line x1=\"83.5\" y1=\"253.9\" x2=\"4\" y2=\"130\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"130\" x2=\"118.7\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"118.7\" y1=\"4\" x2=\"254.6\" y2=\"21.4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"254.6\" y1=\"21.4\" x2=\"306.2\" y2=\"158\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"306.2\" y1=\"158\" x2=\"241.3\" y2=\"264.8\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"241.3\" y1=\"264.8\" x2=\"96.5\" y2=\"137.6\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"83.5\" y1=\"253.9\" x2=\"178.7\" y2=\"137.6\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"96.5\" y1=\"137.6\" x2=\"178.7\" y2=\"137.6\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"84.5\" y=\"137.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"190.7\" y=\"137.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><path d=\"M91.1 244.7 A12 12 0 0 0 77.1 243.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"85.4\" y=\"222\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">72°</text><path d=\"M247.5 254.5 A12 12 0 0 0 232.2 256.9\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"236.4\" y=\"233.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">80°</text><path d=\"M302 146.8 A12 12 0 0 0 300 168.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"274.3\" y=\"155\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">128°</text><path d=\"M242.7 19.9 A12 12 0 0 0 258.8 32.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"234.8\" y=\"46.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">118°</text><path d=\"M110.6 12.9 A12 12 0 0 0 130.6 5.5\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"129.7\" y=\"34\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">125°</text><path d=\"M10.5 140.1 A12 12 0 0 0 12.1 121.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"35.9\" y=\"132.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">105°</text><path d=\"M106.3 146.2 A13 13 0 0 0 109.5 137.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><path d=\"M165.7 137.6 A13 13 0 0 0 170.5 147.7\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/></svg>",
      "answer": "92°",
      "solution": "<ol><li>두 선분이 엇갈려 만나는 점을 ㅁ이라 하고, 점 ㅁ에서 아래쪽 두 선분이 이루는 각을 □라 합니다.</li><li>바깥쪽 둘레를 따라 생기는 칠각형의 내각의 합은 180°×5=900°이고, 점 ㅁ에서의 안쪽 각은 360°-□입니다.</li><li>105°+125°+118°+128°+80°+72°=628°이므로 628°+360°-□=900°, □=88°입니다.</li><li>각 ㄱㅁㄴ은 □와 맞꼭지각이므로 88°이고, 삼각형 ㄱㅁㄴ에서 각 ㄱ+각 ㄴ=180°-88°=92°입니다.</li></ol>"
     },
     {
      "prompt": "<p>다음 도형에서 각 ㄱ과 각 ㄴ의 크기의 합을 구하세요.</p><svg viewBox=\"0 0 313 290.3\" style=\"width:100%;max-width:313px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"꼬인 도형 그림\"><line x1=\"88.4\" y1=\"258.5\" x2=\"4\" y2=\"104.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"4\" y1=\"104.2\" x2=\"154.3\" y2=\"4\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"154.3\" y1=\"4\" x2=\"284.4\" y2=\"47\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"284.4\" y1=\"47\" x2=\"309\" y2=\"190.9\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"309\" y1=\"190.9\" x2=\"228.1\" y2=\"286.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"228.1\" y1=\"286.3\" x2=\"116.8\" y2=\"142.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"88.4\" y1=\"258.5\" x2=\"183.6\" y2=\"142.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"116.8\" y1=\"142.2\" x2=\"183.6\" y2=\"142.2\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"104.8\" y=\"142.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"195.6\" y=\"142.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">ㄴ</text><path d=\"M96 249.2 A12 12 0 0 0 82.7 248\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"91.4\" y=\"226.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">68°</text><path d=\"M235.9 277.1 A12 12 0 0 0 220.8 276.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"228.9\" y=\"254.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">78°</text><path d=\"M307 179.1 A12 12 0 0 0 301.2 200.1\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"278.1\" y=\"182.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">130°</text><path d=\"M273 43.2 A12 12 0 0 0 286.4 58.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"260.1\" y=\"67.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">118°</text><path d=\"M144.3 10.7 A12 12 0 0 0 165.7 7.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"158.6\" y=\"35.7\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">128°</text><path d=\"M9.8 114.8 A12 12 0 0 0 14 97.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><text x=\"35.1\" y=\"111.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">95°</text><path d=\"M124.7 152.5 A13 13 0 0 0 129.8 142.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><path d=\"M170.6 142.2 A13 13 0 0 0 175.4 152.3\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/></svg>",
      "answer": "103°",
      "solution": "<ol><li>두 선분이 엇갈려 만나는 점을 ㅁ이라 하고, 점 ㅁ에서 아래쪽 두 선분이 이루는 각을 □라 합니다.</li><li>바깥쪽 둘레를 따라 생기는 칠각형의 내각의 합은 180°×5=900°이고, 점 ㅁ에서의 안쪽 각은 360°-□입니다.</li><li>95°+128°+118°+130°+78°+68°=617°이므로 617°+360°-□=900°, □=77°입니다.</li><li>각 ㄱㅁㄴ은 □와 맞꼭지각이므로 77°이고, 삼각형 ㄱㅁㄴ에서 각 ㄱ+각 ㄴ=180°-77°=103°입니다.</li></ol>"
     }
    ]
   }
  };
  root.HSE_SILRYEOK_41_POOLS = Object.assign(root.HSE_SILRYEOK_41_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
