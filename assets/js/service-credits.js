(function (root) {
  'use strict';
  if (root.GolfCredits) return;

  var BASE = 'https://avatar.archerlab.dev';
  var ACCOUNT_API = 'https://account.archerlab.dev';
  var PRICE = 50;
  var SVG_NS = 'http://www.w3.org/2000/svg';

  var COPY = {
    ko: {
      balance: '잔액',
      unit: '크레딧',
      title: '크레딧 안내',
      loading: '잔액 확인 중',
      unavailable: '잔액을 확인하지 못했어요. 잠시 후 다시 시도해 주세요.',
      insufficient: '분석에 필요한 크레딧이 부족해요',
      need: '스윙 영상 분석 1회에는 50 크레딧이 필요해요. 출석체크나 충전으로 잔액을 채운 뒤 다시 시도해 주세요.',
      available: '스윙 분석 약 {n}회 이용 가능',
      cost: 'AI 스윙 영상 분석 1회당 50 크레딧 차감 (비골프 영상 판정 포함 · 서버 오류 시 자동 환불)',
      shared: 'ArcherLab 공용 지갑으로 하렘·큐피드·챗봇·카르마와 잔액을 함께 써요.',
      subLabel: '구독 크레딧 {sub} · 영구 {perm}',
      attendance: '출석체크',
      attended: '오늘 출석 완료',
      attendanceInfo: '일일 출석 보상 {amount} (비로그인 100 · 로그인 200 크레딧)',
      attendanceConfirm: '오늘 출석 보상 {amount}을 받을까요?',
      attendanceDone: '출석 보상 {amount}을 받았어요.',
      attendanceAccountBlocked: '이 계정은 오늘 출석 보상을 이미 받았어요. 한국 시간으로 내일 0시부터 다시 받을 수 있어요.',
      attendanceBrowserBlocked: '이 브라우저에서는 오늘 출석 보상을 이미 받았어요. 한국 시간으로 내일 0시부터 다시 받을 수 있어요.',
      attendanceAlreadyBlocked: '오늘 출석 보상을 이미 받았어요. 한국 시간으로 내일 0시부터 다시 받을 수 있어요.',
      attendanceDeviceError: '브라우저를 확인하지 못해 출석 보상을 받을 수 없어요. 쿠키를 허용한 뒤 새로고침해 주세요.',
      attendanceAuthError: '접속 정보를 확인하지 못했어요. 페이지를 새로고침한 뒤 다시 시도해 주세요.',
      attendanceNetworkError: '서버 응답을 받지 못해 출석 결과를 확인하지 못했어요. 연결을 확인한 뒤 다시 시도해 주세요.',
      attendanceServerError: '출석 정보를 확인하지 못했어요. 잠시 후 다시 시도해 주세요.',
      loginBenefit: '처음 로그인하면 +700 크레딧 보너스 (비로그인 잔액 합산 · 출석 보상 200 크레딧)',
      login: '로그인하기',
      billing: '충전 · 구독 관리',
      confirm: '확인',
      close: '닫기',
      retry: '다시 확인'
    },
    en: {
      balance: 'Credits',
      unit: 'Credits',
      title: 'Your credits',
      loading: 'Checking',
      unavailable: 'Could not check your balance. Please try again shortly.',
      insufficient: 'Not enough credits for analysis',
      need: 'Video swing analysis requires 50 credits. Check in or top up before uploading.',
      available: 'Up to {n} analyses available',
      cost: '50 credits per AI video analysis (non-golf rejection included · refunded on server errors)',
      shared: 'Shared ArcherLab wallet across Harem, Cupid, Chatbot, Karma, and Golf.',
      subLabel: 'Plan credits {sub} · Permanent {perm}',
      attendance: 'Daily check-in',
      attended: 'Checked in today',
      attendanceInfo: 'Daily check-in: {amount} (100 signed out · 200 signed in)',
      attendanceConfirm: 'Claim today’s {amount} check-in reward?',
      attendanceDone: 'Received {amount} check-in reward.',
      attendanceAccountBlocked: 'This account has already claimed today’s reward. Come back after midnight KST.',
      attendanceBrowserBlocked: 'This browser has already claimed today’s reward. Come back after midnight KST.',
      attendanceAlreadyBlocked: 'You already claimed today’s reward. Come back after midnight KST.',
      attendanceDeviceError: 'Could not verify this browser. Allow cookies, reload, and try again.',
      attendanceAuthError: 'Could not verify your session. Reload the page and try again.',
      attendanceNetworkError: 'No response from the server. Check your connection and try again.',
      attendanceServerError: 'Could not check attendance right now. Please try again shortly.',
      loginBenefit: 'First sign-in grants +700 bonus credits (merges guest balance · 200 check-in reward)',
      login: 'Sign in',
      billing: 'Top up · Plans',
      confirm: 'Confirm',
      close: 'Close',
      retry: 'Check again'
    },
    ja: {
      balance: '残高',
      unit: 'クレジット',
      title: 'クレジット案内',
      loading: '確認中',
      unavailable: '残高を確認できませんでした。少し待ってからもう一度お試しください。',
      insufficient: '分析に必要なクレジットが足りません',
      need: 'スイング動画分析1回には50クレジットが必要です。出席チェックやチャージ後に再度お試しください。',
      available: 'スイング分析 あと約{n}回利用可能',
      cost: 'AI動画分析1回につき50クレジット消費（非ゴルフ動画判定含む · サーバーエラー時は自動返金）',
      shared: 'ArcherLab共通ウォレットで他のサービスと残高を共有します。',
      subLabel: 'プラン {sub} · 通常 {perm}',
      attendance: '出席チェック',
      attended: '本日の出席完了',
      attendanceInfo: '毎日の出席報酬 {amount}（未ログイン100 · ログイン200）',
      attendanceConfirm: '本日の出席報酬 {amount} を受け取りますか？',
      attendanceDone: '出席報酬 {amount} を受け取りました。',
      attendanceAccountBlocked: 'このアカウントは本日の出席報酬を受け取り済みです。韓国時間の翌日0時から受け取れます。',
      attendanceBrowserBlocked: 'このブラウザは本日の出席報酬を受け取り済みです。韓国時間の翌日0時から受け取れます。',
      attendanceAlreadyBlocked: '本日の出席報酬は受け取り済みです。韓国時間の翌日0時から受け取れます。',
      attendanceDeviceError: 'ブラウザを確認できませんでした。Cookieを許可して再読み込みしてください。',
      attendanceAuthError: '接続情報を確認できませんでした。ページを再読み込みしてください。',
      attendanceNetworkError: 'サーバーからの応答がありませんでした。接続を確認してもう一度お試しください。',
      attendanceServerError: '出席情報を確認できませんでした。少し待ってからもう一度お試しください。',
      loginBenefit: '初回ログインで+700クレジット進呈（ゲスト残高統合 · 出席報酬200）',
      login: 'ログイン',
      billing: 'チャージ · プラン管理',
      confirm: '確認',
      close: '閉じる',
      retry: '再確認'
    }
  };

  var scriptEl = document.currentScript || document.querySelector('script[src*="service-credits.js"]');
  var autoAttendance = Boolean(scriptEl && scriptEl.getAttribute('data-credit-auto-attendance') === 'true');

  var session = null;
  var pending = null;
  var refreshPending = null;
  var wallet = null;
  var unavailable = false;
  var lastRefreshError = null;
  var epoch = 0;
  var accountId = '';
  var dialog = null;
  var attendanceDialog = null;
  var attendancePrompted = new Set();
  var fpMemo = '';
  var fpPromise = null;

  function lang() {
    var raw = String((document.documentElement && document.documentElement.lang) || 'ko').toLowerCase();
    if (raw.indexOf('ja') === 0 || raw.indexOf('jp') === 0) return 'ja';
    if (raw.indexOf('en') === 0) return 'en';
    return 'ko';
  }
  function locale() {
    var l = lang();
    return l === 'ko' ? 'ko-KR' : (l === 'ja' ? 'ja-JP' : 'en-US');
  }
  function num(v) {
    return Number(v || 0).toLocaleString(locale());
  }
  function money(v) {
    var l = lang();
    return l === 'ko' ? num(v) + ' 크레딧' : (l === 'ja' ? num(v) + ' クレジット' : num(v) + ' Credits');
  }
  function t(key, vars) {
    var table = COPY[lang()] || COPY.en;
    var s = String(table[key] || COPY.en[key] || key);
    if (!vars) return s;
    return s.replace(/\{(\w+)\}/g, function (_, k) {
      return vars[k] !== undefined && vars[k] !== null ? String(vars[k]) : '';
    });
  }
  function account() {
    var u = root.archerlabAccount && root.archerlabAccount.user;
    return u && u.id ? String(u.id).replace(/^al:/, '') : '';
  }
  function makeNode(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined && text !== null) el.textContent = String(text);
    return el;
  }
  function makeSvg(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    var keys = Object.keys(attrs || {});
    for (var i = 0; i < keys.length; i++) {
      el.setAttribute(keys[i], String(attrs[keys[i]]));
    }
    return el;
  }
  function svgIcon(kind, size) {
    var px = size || 16;
    var svg = makeSvg('svg', {
      viewBox: '0 0 24 24',
      width: px,
      height: px,
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': kind === 'close' ? '1.8' : '1.6',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
      class: 'golf-credit-svg'
    });
    if (kind === 'marker') {
      svg.appendChild(makeSvg('circle', { cx: 12, cy: 12, r: 9.2 }));
      svg.appendChild(makeSvg('circle', { cx: 12, cy: 12, r: 6.4, opacity: '0.5', 'stroke-width': '1.1' }));
      svg.appendChild(makeSvg('path', { d: 'M10.5 16.5V7.8l5 2.4-5 2.3', 'stroke-width': '1.6' }));
    } else if (kind === 'close') {
      svg.appendChild(makeSvg('path', { d: 'M6 6l12 12M18 6L6 18' }));
    } else if (kind === 'check') {
      svg.appendChild(makeSvg('circle', { cx: 12, cy: 12, r: 9 }));
      svg.appendChild(makeSvg('path', { d: 'M8.2 12.4l2.5 2.5 5.1-5.4' }));
    } else if (kind === 'arrow') {
      svg.appendChild(makeSvg('path', { d: 'M7 17L17 7M9 7h8v8' }));
    }
    return svg;
  }
  function timeoutSignal(ms) {
    if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
      return AbortSignal.timeout(ms);
    }
    return undefined;
  }
  function sha256Hex(input) {
    if (!root.crypto || !root.crypto.subtle || typeof TextEncoder === 'undefined') return Promise.resolve('');
    return root.crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(input || ''))).then(function (buf) {
      var bytes = new Uint8Array(buf);
      var out = '';
      for (var i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, '0');
      return out;
    });
  }
  function computeFingerprint() {
    if (fpMemo) return Promise.resolve(fpMemo);
    if (fpPromise) return fpPromise;
    var parts = [];
    try {
      var nav = root.navigator || {};
      parts.push(String(nav.platform || ''), String(nav.hardwareConcurrency || 0), String(nav.deviceMemory || 0), String(nav.maxTouchPoints || 0), String(Boolean(nav.pdfViewerEnabled)));
    } catch (_e0) {}
    try {
      var scr = root.screen || {};
      var dims = [Number(scr.width) || 0, Number(scr.height) || 0].sort(function (a, b) { return b - a; });
      parts.push(dims[0] + 'x' + dims[1], String(scr.colorDepth || 0), String(scr.pixelDepth || 0));
    } catch (_e1) {}
    try { parts.push(String(Intl.DateTimeFormat().resolvedOptions().timeZone || '')); } catch (_e2) {}
    try {
      var canvas = document.createElement('canvas');
      var gl = canvas.getContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
      if (gl && typeof gl.getParameter === 'function') {
        var dbg = gl.getExtension && gl.getExtension('WEBGL_debug_renderer_info');
        var vendor = dbg ? gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR);
        var renderer = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
        var prec = gl.getShaderPrecisionFormat && gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
        var exts = gl.getSupportedExtensions ? (gl.getSupportedExtensions() || []).length : 0;
        parts.push(String(vendor || ''), String(renderer || ''), String(gl.getParameter(gl.VERSION) || ''), String(gl.getParameter(gl.SHADING_LANGUAGE_VERSION) || ''),
          String(gl.getParameter(gl.MAX_TEXTURE_SIZE) || 0), String(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) || 0),
          String(gl.getParameter(gl.MAX_VERTEX_ATTRIBS) || 0), String(gl.getParameter(gl.MAX_VARYING_VECTORS) || 0),
          String(gl.getParameter(gl.MAX_VERTEX_UNIFORM_VECTORS) || 0), String(gl.getParameter(gl.MAX_FRAGMENT_UNIFORM_VECTORS) || 0),
          prec ? (prec.rangeMin + ':' + prec.rangeMax + ':' + prec.precision) : '', String(exts));
      }
    } catch (_e3) {}
    try {
      var canvas2d = document.createElement('canvas');
      var ctx = canvas2d.getContext && canvas2d.getContext('2d');
      if (ctx && typeof ctx.measureText === 'function') {
        var fonts = ['monospace', 'sans-serif', 'serif', '"Malgun Gothic",sans-serif', '"Apple SD Gothic Neo",sans-serif', '"Yu Gothic",sans-serif', '"Segoe UI",sans-serif'];
        var widths = [];
        for (var i = 0; i < fonts.length; i++) {
          ctx.font = '72px ' + fonts[i];
          var m = ctx.measureText('mmmmmmmmmmlli');
          widths.push(Math.round(Number(m && m.width) || 0));
        }
        parts.push(widths.join(','));
      }
    } catch (_e4) {}
    fpPromise = sha256Hex('archerlab-fp:v1|' + (parts.join('|') || 'default-fp')).then(function (hex) {
      fpMemo = hex.slice(0, 32);
      return fpMemo;
    }).catch(function () { return ''; });
    return fpPromise;
  }

  function postJson(url, body) {
    return computeFingerprint().then(function (fp) {
      var headers = { 'Content-Type': 'application/json' };
      if (fp && url.indexOf(BASE) === 0) headers['X-Device-Fp'] = fp;
      return fetch(url, {
        method: 'POST',
        credentials: 'include',
        cache: 'no-store',
        headers: headers,
        body: JSON.stringify(body || {}),
        signal: timeoutSignal(15000)
      });
    }).then(function (res) {
      if (!res.ok) {
        var err = new Error('IDENTITY_UNAVAILABLE');
        err.status = res.status;
        throw err;
      }
      return res.json();
    });
  }

  function invalidateSession(token) {
    if (!token || (session && session.token === token)) session = null;
  }

  function credentials() {
    var waitReady = (root.archerlabAccount && root.archerlabAccount.ready) ? root.archerlabAccount.ready.catch(function () {}) : Promise.resolve();
    return waitReady.then(function () {
      var who = account();
      var version = epoch;
      if (session && session.account === who && session.expires_at > Date.now() + 60000) return session;
      if (pending) return pending;
      var flow = who
        ? postJson(ACCOUNT_API + '/api/status', {}).then(function (status) {
            if (!status.user || String(status.user.id) !== who) throw new Error('IDENTITY_CHANGED');
            return postJson(BASE + '/api/session/start', {}).then(function (start) {
              return postJson(ACCOUNT_API + '/api/sso', { csrf: status.csrf, request: start.request }).then(function (ticket) {
                return postJson(BASE + '/api/session', { state: start.state, code: ticket.code });
              });
            });
          })
        : postJson(BASE + '/api/session', { guest: true });
      pending = flow.then(function (value) {
        if (epoch !== version || account() !== who || !value.token || !value.user_id || (who && value.user_id !== 'al:' + who)) {
          throw new Error('IDENTITY_CHANGED');
        }
        session = { token: value.token, user_id: value.user_id, expires_at: value.expires_at, account: who };
        return session;
      }).then(function (val) {
        if (version === epoch) pending = null;
        return val;
      }, function (err) {
        if (version === epoch) pending = null;
        throw err;
      });
      return pending;
    });
  }

  function authorized(path, init, auth) {
    init = init || {};
    var getAuth = auth ? Promise.resolve(auth) : credentials();
    return getAuth.then(function (a) {
      return computeFingerprint().then(function (fp) {
        var headers = new Headers(init.headers || {});
        headers.set('Authorization', 'Bearer ' + a.token);
        if (fp && !headers.has('X-Device-Fp')) headers.set('X-Device-Fp', fp);
        return fetch(BASE + path, Object.assign({}, init, { headers: headers, credentials: 'include', cache: 'no-store' })).then(function (res) {
          if (res.status === 401) invalidateSession(a.token);
          return res;
        });
      });
    });
  }

  function accept(next) {
    if (!next || !Number.isFinite(Number(next.balance))) return;
    if (wallet && wallet.owner === next.owner && wallet.day === next.day && wallet.attendanceBrowserClaimed && next.attendanceBrowserClaimed === undefined) {
      next = Object.assign({}, next, { attendanceBrowserClaimed: true, attendanceClaimed: true });
    }
    wallet = next;
    unavailable = false;
    renderButtons();
    if (dialog && dialog.open) renderDialog(dialog.getAttribute('data-insufficient') === 'true');
    if (typeof CustomEvent === 'function') {
      try { root.dispatchEvent(new CustomEvent('archerlab:credits', { detail: wallet })); } catch (_e) {}
    }
  }

  function renderButtons() {
    var btns = document.querySelectorAll('.golf-credit-button');
    var label = wallet ? num(wallet.balance) : (unavailable ? '!' : '...');
    var aria = wallet ? (t('title') + ': ' + money(wallet.balance)) : (unavailable ? t('unavailable') : t('loading'));
    for (var i = 0; i < btns.length; i++) {
      var btn = btns[i];
      var valEl = btn.querySelector('.golf-credit-button__value');
      var lblEl = btn.querySelector('.golf-credit-button__label');
      if (lblEl) lblEl.textContent = t('balance');
      if (valEl) valEl.textContent = label;
      else btn.textContent = label;
      btn.setAttribute('aria-label', aria);
      btn.setAttribute('title', aria);
      btn.classList.toggle('is-unavailable', unavailable);
    }
  }

  function refresh() {
    if (refreshPending) return refreshPending;
    var version = epoch;
    refreshPending = credentials().then(function (auth) {
      return authorized('/api/credits', { signal: timeoutSignal(15000) }, auth).then(function (res) {
        if (!res.ok) {
          var err = new Error('CREDITS_UNAVAILABLE');
          err.status = res.status;
          throw err;
        }
        return res.json().then(function (value) {
          if (version !== epoch || value.owner !== auth.user_id) throw new Error('IDENTITY_CHANGED');
          lastRefreshError = null;
          accept(value);
          return wallet;
        });
      });
    }).catch(function (err) {
      if (version === epoch) {
        lastRefreshError = err;
        unavailable = true;
        renderButtons();
        if (dialog && dialog.open) renderDialog(dialog.getAttribute('data-insufficient') === 'true');
      }
      return null;
    }).then(function (val) {
      if (version === epoch) refreshPending = null;
      return val;
    });
    return refreshPending;
  }

  function toast(message) {
    var el = document.querySelector('.golf-credit-toast');
    if (!el) {
      el = makeNode('div', 'golf-credit-toast');
      el.setAttribute('role', 'status');
      el.addEventListener('click', function () { clearTimeout(el._timer); el.hidden = true; });
      document.body.appendChild(el);
    }
    while (el.firstChild) el.removeChild(el.firstChild);
    el.appendChild(svgIcon('marker', 16));
    el.appendChild(makeNode('span', '', message));
    el.hidden = false;
    clearTimeout(el._timer);
    el._timer = setTimeout(function () { el.hidden = true; }, 2600);
  }

  function showModalEl(el) {
    if (typeof el.showModal === 'function') el.showModal();
    else el.setAttribute('open', '');
  }
  function closeModalEl(el) {
    if (!el) return;
    if (typeof el.close === 'function' && el.open) el.close();
    else el.removeAttribute('open');
  }
  function close() { closeModalEl(dialog); }
  function closeAttendance() {
    var target = attendanceDialog || document.querySelector('.golf-attendance-dialog');
    attendanceDialog = null;
    if (!target) return;
    closeModalEl(target);
    if (target.parentNode) target.parentNode.removeChild(target);
  }

  function attendanceReason(value) {
    return (value && value.kind === 'account' && value.attendanceAccountClaimed) ? 'attendanceAccountBlocked'
      : (value && value.attendanceBrowserClaimed) ? 'attendanceBrowserBlocked'
      : 'attendanceAlreadyBlocked';
  }
  function attendanceFailure(error) {
    return (error && error.code === 'ATTENDANCE_DEVICE_REQUIRED') ? 'attendanceDeviceError'
      : (error && error.status === 401) ? 'attendanceAuthError'
      : (error && (error.name === 'TypeError' || error.name === 'TimeoutError' || error.name === 'AbortError')) ? 'attendanceNetworkError'
      : 'attendanceServerError';
  }

  function attendanceNotice(key) {
    if (document.querySelector('.golf-attendance-notice')) return;
    var trigger = document.activeElement;
    var sheet = makeNode('dialog', 'golf-credit-dialog golf-attendance-notice');
    var body = makeNode('div', 'golf-attendance-body');
    var emblem = makeNode('div', 'golf-notice-emblem');
    emblem.setAttribute('aria-hidden', 'true');
    emblem.appendChild(svgIcon('marker', 22));
    var rule = makeNode('div', 'golf-credit-rule');
    rule.setAttribute('aria-hidden', 'true');
    var title = makeNode('h2', '', t('attendance'));
    title.id = 'golf-attendance-notice-title';
    sheet.setAttribute('aria-labelledby', title.id);
    var btn = makeNode('button', 'golf-credit-action golf-credit-action--primary', t('confirm'));
    btn.type = 'button';
    var finish = function () {
      closeModalEl(sheet);
      if (sheet.parentNode) sheet.parentNode.removeChild(sheet);
      if (trigger && trigger.isConnected && trigger !== document.body && typeof trigger.focus === 'function') trigger.focus();
    };
    btn.addEventListener('click', finish);
    sheet.addEventListener('click', function (e) { if (e.target === sheet) finish(); });
    sheet.addEventListener('cancel', function (e) { e.preventDefault(); finish(); });
    body.appendChild(emblem);
    body.appendChild(rule);
    body.appendChild(title);
    body.appendChild(makeNode('p', 'golf-credit-copy', t(key)));
    body.appendChild(btn);
    sheet.appendChild(body);
    document.body.appendChild(sheet);
    showModalEl(sheet);
  }

  function openAttendance() {
    if (!wallet || wallet.attendanceClaimed || attendanceDialog || document.querySelector('.golf-attendance-dialog')) return;
    var epochAtOpen = epoch;
    var trigger = document.activeElement;
    var sheet = makeNode('dialog', 'golf-credit-dialog golf-attendance-dialog');
    attendanceDialog = sheet;
    var amountVal = wallet.attendanceAmount != null ? wallet.attendanceAmount : (wallet.kind === 'guest' ? 100 : 200);
    var amount = money(amountVal);

    var hero = makeNode('div', 'golf-attendance-hero');
    var heroImg = document.createElement('img');
    heroImg.className = 'golf-attendance-hero__img';
    heroImg.src = 'assets/images/golf-credit-attendance.webp';
    heroImg.alt = '';
    heroImg.setAttribute('aria-hidden', 'true');
    heroImg.width = 960;
    heroImg.height = 420;
    heroImg.decoding = 'async';
    var badge = makeNode('div', 'golf-attendance-hero__badge');
    badge.appendChild(svgIcon('marker', 15));
    badge.appendChild(makeNode('span', '', '+' + amount));
    hero.appendChild(heroImg);
    hero.appendChild(badge);

    var body = makeNode('div', 'golf-attendance-body');
    var rule = makeNode('div', 'golf-credit-rule');
    rule.setAttribute('aria-hidden', 'true');
    var title = makeNode('h2', '', t('attendance'));
    title.id = 'golf-attendance-title';
    sheet.setAttribute('aria-labelledby', title.id);
    var confirmBtn = makeNode('button', 'golf-credit-action golf-credit-action--primary', t('confirm'));
    confirmBtn.type = 'button';
    var cancelBtn = makeNode('button', 'golf-credit-action', t('close'));
    cancelBtn.type = 'button';
    var finish = function () {
      if (attendanceDialog === sheet) attendanceDialog = null;
      closeModalEl(sheet);
      if (sheet.parentNode) sheet.parentNode.removeChild(sheet);
      if (trigger && trigger.isConnected && trigger !== document.body && typeof trigger.focus === 'function') trigger.focus();
    };
    cancelBtn.addEventListener('click', finish);
    sheet.addEventListener('click', function (e) { if (e.target === sheet) finish(); });
    sheet.addEventListener('cancel', function (e) { e.preventDefault(); finish(); });
    confirmBtn.addEventListener('click', function () {
      if (epochAtOpen !== epoch) { finish(); return; }
      var version = epoch;
      confirmBtn.disabled = true;
      authorized('/api/credits/attendance', { method: 'POST', signal: timeoutSignal(10000) }).then(function (res) {
        if (!res.ok) {
          return res.json().catch(function () { return {}; }).then(function (resBody) {
            var error = new Error('ATTENDANCE_UNAVAILABLE');
            error.code = resBody.error;
            error.status = res.status;
            throw error;
          });
        }
        return res.json();
      }).then(function (result) {
        if (version === epoch && result.wallet) {
          accept(result.wallet);
          if (result.amount > 0) toast(t('attendanceDone', { amount: money(result.amount) }));
        }
        finish();
        if (version === epoch && result.amount === 0) attendanceNotice(attendanceReason(result.wallet));
      }).catch(function (error) {
        finish();
        if (version === epoch) attendanceNotice(attendanceFailure(error));
      });
    });

    body.appendChild(rule);
    body.appendChild(title);
    body.appendChild(makeNode('p', 'golf-credit-copy', t('attendanceConfirm', { amount: amount })));
    body.appendChild(makeNode('p', 'golf-credit-muted', t('attendanceInfo', { amount: amount })));
    var btnRow = makeNode('div', 'golf-credit-btn-row');
    btnRow.appendChild(confirmBtn);
    btnRow.appendChild(cancelBtn);
    body.appendChild(btnRow);

    sheet.appendChild(hero);
    sheet.appendChild(body);
    document.body.appendChild(sheet);
    showModalEl(sheet);
  }

  function requestAttendance() {
    var version = epoch;
    refresh().then(function (value) {
      if (version !== epoch) return;
      if (!value) { attendanceNotice(attendanceFailure(lastRefreshError)); return; }
      if (value.attendanceClaimed) { attendanceNotice(attendanceReason(value)); return; }
      openAttendance();
    });
  }

  function promptAttendance() {
    var hasSharedId = false;
    try { hasSharedId = Boolean(new URLSearchParams(root.location.search).get('id')); } catch (_e) {}
    if (hasSharedId) return Promise.resolve(false);
    var version = epoch;
    return refresh().then(function (value) {
      if (version !== epoch || !value || value.attendanceClaimed) return false;
      if ((dialog && dialog.open) || attendanceDialog || document.querySelector('.golf-attendance-dialog, .golf-attendance-notice')) return false;
      var key = value.owner + ':' + (value.day || 'today');
      if (attendancePrompted.has(key)) return false;
      attendancePrompted.add(key);
      openAttendance();
      return Boolean(attendanceDialog);
    }).catch(function () { return false; });
  }

  function renderDialog(insufficient) {
    if (!dialog) return;
    insufficient = Boolean(insufficient) && (!wallet || wallet.balance < PRICE);
    dialog.setAttribute('data-insufficient', String(insufficient));
    while (dialog.firstChild) dialog.removeChild(dialog.firstChild);

    var heading = makeNode('div', 'golf-credit-heading');
    var titleWrap = makeNode('div', 'golf-credit-heading__title-wrap');
    titleWrap.appendChild(svgIcon('marker', 18));
    var title = makeNode('h2', '', insufficient ? t('insufficient') : t('title'));
    title.id = 'golf-credit-title';
    titleWrap.appendChild(title);
    var dismiss = makeNode('button', 'golf-credit-close');
    dismiss.type = 'button';
    dismiss.setAttribute('aria-label', t('close'));
    dismiss.appendChild(svgIcon('close', 16));
    dismiss.addEventListener('click', close);
    heading.appendChild(titleWrap);
    heading.appendChild(dismiss);
    dialog.appendChild(heading);

    var body = makeNode('div', 'golf-credit-body');
    dialog.appendChild(body);

    if (!wallet || unavailable) {
      var msg = makeNode('p', 'golf-credit-warning', t(unavailable ? 'unavailable' : 'loading'));
      if (unavailable) msg.setAttribute('role', 'alert');
      body.appendChild(msg);
      var retry = makeNode('button', 'golf-credit-action golf-credit-action--primary', t('retry'));
      retry.type = 'button';
      retry.addEventListener('click', function () { void refresh(); });
      body.appendChild(retry);
      return;
    }

    var summary = makeNode('div', 'golf-credit-summary');
    var passRule = makeNode('div', 'golf-credit-pass-rule');
    passRule.setAttribute('aria-hidden', 'true');
    summary.appendChild(passRule);
    summary.appendChild(makeNode('span', 'golf-credit-caption', t('balance')));
    summary.appendChild(makeNode('p', 'golf-credit-total', money(wallet.balance)));
    if (Number(wallet.subscriptionBalance) > 0) {
      summary.appendChild(makeNode('p', 'golf-credit-sub', t('subLabel', { sub: num(wallet.subscriptionBalance), perm: num(wallet.permanentBalance) })));
    }
    summary.appendChild(makeNode('span', 'golf-credit-chip', t('available', { n: num(Math.max(0, Math.floor(wallet.balance / PRICE))) })));
    body.appendChild(summary);

    if (insufficient) {
      var warn = makeNode('p', 'golf-credit-warning', t('need'));
      warn.setAttribute('role', 'alert');
      body.appendChild(warn);
    }

    var rules = makeNode('div', 'golf-credit-rules');
    rules.appendChild(makeNode('p', 'golf-credit-copy', t('cost')));
    rules.appendChild(makeNode('p', 'golf-credit-muted', t('shared')));
    body.appendChild(rules);

    var amountVal = wallet.attendanceAmount != null ? wallet.attendanceAmount : (wallet.kind === 'guest' ? 100 : 200);
    var attCard = makeNode('div', 'golf-credit-card');
    var attHead = makeNode('div', 'golf-credit-card__head');
    attHead.appendChild(makeNode('p', 'golf-credit-muted', t('attendanceInfo', { amount: money(amountVal) })));
    var attPill = makeNode('span', wallet.attendanceClaimed ? 'golf-credit-pill golf-credit-pill--done' : 'golf-credit-pill');
    if (wallet.attendanceClaimed) {
      attPill.appendChild(svgIcon('check', 13));
    } else {
      attPill.textContent = '+' + num(amountVal);
    }
    attHead.appendChild(attPill);
    var attBtn = makeNode('button', wallet.attendanceClaimed ? 'golf-credit-action golf-credit-action--claimed' : 'golf-credit-action golf-credit-action--primary');
    attBtn.type = 'button';
    attBtn.setAttribute('data-attendance', 'true');
    if (wallet.attendanceClaimed) attBtn.appendChild(svgIcon('check', 15));
    attBtn.appendChild(makeNode('span', '', wallet.attendanceClaimed ? t('attended') : t('attendance')));
    attBtn.addEventListener('click', requestAttendance);
    attCard.appendChild(attHead);
    attCard.appendChild(attBtn);
    body.appendChild(attCard);

    var accLang = lang() === 'ko' ? 'ko' : 'en';
    if (wallet.kind === 'guest' || !account()) {
      var loginCard = makeNode('div', 'golf-credit-card golf-credit-card--accent');
      var loginHead = makeNode('div', 'golf-credit-login-head');
      loginHead.appendChild(makeNode('span', 'golf-credit-pill', '+700'));
      loginHead.appendChild(makeNode('p', 'golf-credit-login-copy', t('loginBenefit')));
      loginCard.appendChild(loginHead);
      var loginLink = makeNode('a', 'golf-credit-action', t('login'));
      loginLink.href = (root.archerlabAccount && typeof root.archerlabAccount.loginUrl === 'function')
        ? root.archerlabAccount.loginUrl(root.location ? root.location.href : '')
        : 'https://account.archerlab.dev/?lang=' + accLang;
      loginCard.appendChild(loginLink);
      body.appendChild(loginCard);
    }

    var billing = makeNode('a', 'golf-credit-action golf-credit-action--footer');
    var baseAcc = (root.archerlabAccount && typeof root.archerlabAccount.accountUrl === 'function')
      ? root.archerlabAccount.accountUrl(root.location ? root.location.href : '')
      : 'https://account.archerlab.dev/account?lang=' + accLang;
    billing.href = baseAcc + (baseAcc.indexOf('#') === -1 ? '#billing-card' : '');
    billing.target = '_blank';
    billing.rel = 'noopener noreferrer';
    billing.appendChild(makeNode('span', '', t('billing')));
    billing.appendChild(svgIcon('arrow', 14));
    body.appendChild(billing);
  }

  function open(options) {
    options = options || {};
    if (!dialog) {
      dialog = makeNode('dialog', 'golf-credit-dialog');
      dialog.setAttribute('aria-labelledby', 'golf-credit-title');
      dialog.addEventListener('click', function (e) { if (e.target === dialog) close(); });
      dialog.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
      document.body.appendChild(dialog);
    }
    renderDialog(Boolean(options.insufficient));
    if (!dialog.open) showModalEl(dialog);
  }

  function beforeSend() {
    return refresh().then(function (value) {
      if (!value) {
        open({ insufficient: false });
        return false;
      }
      if (value.balance < PRICE) {
        open({ insufficient: true });
        return false;
      }
      return true;
    });
  }

  function mount() {
    if (document.querySelector('.golf-credit-button')) return;
    var btn = makeNode('button', 'golf-credit-button');
    btn.type = 'button';
    var icon = makeNode('span', 'golf-credit-button__icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.appendChild(svgIcon('marker', 15));
    var labelEl = makeNode('span', 'golf-credit-button__label', t('balance'));
    var value = makeNode('span', 'golf-credit-button__value', '...');
    btn.appendChild(icon);
    btn.appendChild(labelEl);
    btn.appendChild(value);
    btn.addEventListener('click', function () {
      open();
      void refresh();
    });
    var right = document.querySelector('.analysis-topbar__right, .site-header__right');
    var slot = right ? right.querySelector('[data-archerlab-account-slot]') : null;
    if (right && slot) {
      right.insertBefore(btn, slot);
    } else if (right) {
      right.appendChild(btn);
    } else {
      btn.classList.add('golf-credit-button--floating');
      document.body.appendChild(btn);
    }
    renderButtons();
  }

  function onSessionChange() {
    var next = account();
    if (next === accountId) return;
    accountId = next;
    epoch += 1;
    session = null;
    pending = null;
    refreshPending = null;
    wallet = null;
    unavailable = false;
    close();
    closeAttendance();
    renderButtons();
    void refresh().then(function () {
      if (autoAttendance) void promptAttendance();
    });
  }

  function start() {
    accountId = account();
    mount();
    void refresh().then(function () {
      if (autoAttendance) void promptAttendance();
    });
    root.addEventListener('archerlab:session', onSessionChange);
    root.addEventListener('focus', function () {
      if (document.querySelector('.golf-credit-button')) void refresh();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }

  var api = Object.freeze({
    open: open,
    close: close,
    refresh: refresh,
    beforeSend: beforeSend,
    promptAttendance: promptAttendance,
    credentials: credentials,
    invalidateSession: invalidateSession,
    deviceFingerprint: computeFingerprint,
    accept: accept,
    get wallet() { return wallet; }
  });
  root.GolfCredits = api;
  root.HaremCredits = api;
})(window);
