// ★機械が作ったファイル（.githooks/zuko_split.py）。手で直さない＝直すのは code.js。
// この画面だけで使う部品：telsearch
var TELSCSS_ =
  '.ts{width:100%;box-sizing:border-box;max-width:560px;margin:0 auto;padding:0 6px 60px;text-align:left;}' +
  '.ts .nw{white-space:nowrap;}' +
  '.tswho{color:#fff;font-weight:900;font-size:24px;margin:6px 4px 10px;word-break:keep-all;overflow-wrap:anywhere;}' +
  '.tsmsg{background:#fff;color:#0f172a;border-radius:16px;padding:18px 16px;margin:12px 0;font-weight:800;font-size:17px;line-height:1.6;word-break:keep-all;overflow-wrap:anywhere;}' +
  '.tscard{background:#fff;color:#0f172a;border-radius:16px;padding:14px 14px 12px;margin:12px 0;box-shadow:0 4px 14px rgba(0,0,0,.12);}' +
  '.tstel{font-size:32px;font-weight:900;letter-spacing:.04em;margin:0 0 4px;}' +
  '.tsnm{font-weight:900;font-size:17px;word-break:keep-all;overflow-wrap:anywhere;}' +
  '.tstag{display:inline-block;background:#e0f2fe;color:#0c4a6e;border-radius:8px;padding:2px 8px;font-size:13px;font-weight:900;margin-left:6px;vertical-align:middle;}' +
  '.tsmeta{color:#64748b;font-size:14px;font-weight:700;margin:4px 0 10px;line-height:1.5;}' +
  '.tsbtns{display:grid;grid-template-columns:1fr 1fr;gap:10px;}' +
  '.tsbtns.one{grid-template-columns:1fr;}' +
  '.tsbtns a,.tsbtns button{display:block;text-align:center;border:0;border-radius:14px;padding:14px 4px;font:inherit;font-size:18px;font-weight:900;cursor:pointer;text-decoration:none;white-space:nowrap;}' +
  '.tsbtns .call{background:#16a34a;color:#fff;}' +
  '.tsbtns .copy{background:#e2e8f0;color:#0f172a;}';
function telSearchScript_(C) {
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var warn = function (m) { if (typeof szPopup_ === 'function') szPopup_(m); else alert(m); };
  var PC = (typeof SZ_PCKEYS_ !== 'undefined' && SZ_PCKEYS_ && SZ_PCKEYS_.pc);
  function jsonp(p, cb) {
    var n = '__ts' + Date.now() + Math.floor(Math.random() * 1000);
    window[n] = function (r) { try { delete window[n]; } catch (e) {} cb(r); };
    var q = 'callback=' + n; for (var k in p) q += '&' + k + '=' + encodeURIComponent(p[k]);
    var s = document.createElement('script'); s.src = C.exec + '?' + q + '&cb=' + Date.now();
    s.onerror = function () { cb({ ok: false, error: '通信エラーです。もう一度試してもらえると嬉しいです🙇' }); }; document.body.appendChild(s);
  }
  function devKey(cb) {
    if ((window.__SZ_ROLE_ || '') !== '開発') { cb({}); return; }
    var dv = '', dk = '';
    try { dv = localStorage.getItem('zk_dv') || ''; dk = localStorage.getItem('zk_dk') || ''; } catch (e) {}
    if (!dv || !dk || !window.crypto || !crypto.subtle || typeof TextEncoder === 'undefined') { cb({}); return; }
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(dk)).then(function (b) {
      var h = Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
      cb({ zdv: dv, zdh: h });
    }, function () { cb({}); });
  }
  function ask(fields, done) {
    if (typeof szOvShow_ === 'function') szOvShow_(szBusyHtml_('電話番号を検索しています', false), '#2C7A99');
    var end = function (err, d) { if (typeof szOvHide_ === 'function') szOvHide_(); done(err, d); };
    devKey(function (ex) {
      for (var k in ex) fields[k] = ex[k];
      var tries = 0;
      var sub = function () { jsonp({ action: 'submit', key: C.key, op: 'phone_lookup',
              who: window.__SZ_WHO_ || '', role: window.__SZ_ROLE_ || '', device: window.__SZ_DEVICE_ || '',
              fields: JSON.stringify(fields) },
        function (r) {
          if (r && !r.ok && /依頼が集中/.test(String(r.error || '')) && tries < 5) { tries++; setTimeout(sub, 3000 + tries * 1500); return; }
          if (!r || !r.ok || !r.id) { end((r && r.error) || '通信に失敗しました。もう一度試してもらえると嬉しいです🙇'); return; }
          var n = 0, max = (typeof LIMITS !== 'undefined') ? LIMITS.tries('phone_lookup', 700) : 200;
          var poll = function () {
            n++; if (n > max) { end('時間切れです。もう一度試してもらえると嬉しいです🙇'); return; }
            jsonp({ action: 'status', key: C.key, id: r.id }, function (x) {
              if (!x || !x.ok) { end((x && x.error) || '通信に失敗しました。もう一度試してもらえると嬉しいです🙇'); return; }
              if (x.status === 'pending' || x.status === 'running' || x.status === 'queued' || x.status === '') { setTimeout(poll, 700); return; }
              if (x.status !== 'done') { end(x.result || 'エラーが発生しました。りゅうさんに連絡してください🙇'); return; }
              var d = null; try { d = JSON.parse(x.result || '{}'); } catch (e) {}
              end(null, d || {});
            });
          };
          setTimeout(poll, 700);
        }); };
      sub();
    });
  }
  var pre = 'M', d = '';
  function val() { return d ? pre + d : ''; }
  function draw(typed) {
    if (!typed) $('tsBox').value = d ? (pre || '') + d : '';   
    var bs = $('tsSeg').querySelectorAll('button');
    for (var i = 0; i < bs.length; i++) {
      var on = bs[i].getAttribute('data-v') === pre;
      bs[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) $('tsSeg').querySelector('.thumb').style.transform = 'translateX(' + (i * 100) + '%)';
    }
    if (typeof szName_ !== 'undefined') szName_.show($('tsName'), val());
  }
  $('tsSeg').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-v]'); if (!b) return;
    pre = b.getAttribute('data-v'); draw();
  });
  $('tsPad').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var k = b.getAttribute('data-k') || b.textContent;
    if (k === 'clr') { d = ''; pre = ''; }
    else if (k === 'del') { if (d) d = d.slice(0, -1); else pre = ''; }
    else if (/^[0-9]$/.test(k)) { if (d.length >= 4) return; d += k; }
    else return;
    draw();
  });
  $('tsBox').addEventListener('input', function () {
    var m = ($('tsBox').value || '').toUpperCase().replace(/\s/g, '').match(/^([MF]?)([0-9]{0,4})/);
    if (!m) return;
    d = m[2]; pre = m[1]; draw(true);
  });
  $('tsBox').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); $('tsGo').click(); }
  });
  function fmt(t) {
    t = String(t || '').replace(/\D/g, '');
    if (/^09\d{8}$/.test(t)) return t.slice(0, 4) + '-' + t.slice(4, 7) + '-' + t.slice(7);
    if (/^0[789]0\d{8}$/.test(t)) return t.slice(0, 3) + '-' + t.slice(3, 7) + '-' + t.slice(7);
    return t;
  }
  function show(num, L) {
    var nm = (typeof szName_ !== 'undefined') ? szName_.of(num) : '';
    var h = '<div class="tswho"><span class="nw">' + esc(num) + '</span>' + (nm ? '　<span class="nw">' + esc(nm) + '</span>' : '') + '</div>';
    if (!L.length) {
      h += '<div class="tsmsg"><span class="nw">' + esc(num) + ' の電話番号は</span><wbr><span class="nw">見つかりませんでした。</span><wbr>' +
        '<span class="nw">予約メモにも名簿にも</span><wbr><span class="nw">登録されていません。</span></div>';
    }
    for (var i = 0; i < L.length; i++) {
      var x = L[i], tel = String(x.tel || '').replace(/\D/g, '');
      var meta = x.last ? '最後の予約：' + esc(String(x.last).replace(/-/g, '/')) + '（予約' + (x.n || 0) + '件）' : '名簿に登録されている番号です';
      h += '<div class="tscard"><div class="tstel">' + esc(fmt(tel)) + '</div>' +
        '<div class="tsnm">' + esc(x.name || '') + (x.cur ? '<span class="tstag">名簿</span>' : '') + '</div>' +
        '<div class="tsmeta">' + meta + '</div>' +
        '<div class="tsbtns' + (PC ? ' one' : '') + '">' +
          (PC ? '' : '<a class="call" href="tel:' + esc(tel) + '">📞 電話をかける</a>') +
          '<button type="button" class="copy" data-tel="' + esc(tel) + '">📋 コピー</button>' +
        '</div></div>';
    }
    if (L.length > 1) {
      h += '<div class="tsmsg" style="font-size:15px"><span class="nw">お客様番号は使い回されることがあります。</span><wbr>' +
        '<span class="nw">お名前と最後の予約日で</span><wbr><span class="nw">ご確認くださいませ🙇</span></div>';
    }
    $('tsRes').innerHTML = h;
    $('tsIn').style.display = 'none'; $('tsOut').style.display = '';
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  function back() { $('tsOut').style.display = 'none'; $('tsIn').style.display = ''; try { window.scrollTo(0, 0); } catch (e) {} }
  $('tsBack').addEventListener('click', function (e) { e.preventDefault(); back(); });
  $('tsRes').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-tel]'); if (!b) return;
    var t = b.getAttribute('data-tel');
    var ok = function () { warn('コピーしました😊'); };
    var old = function () {
      var a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0';
      document.body.appendChild(a); a.select();
      try { document.execCommand('copy'); ok(); } catch (er) { warn('コピーできませんでした。番号を長押ししてコピーしてください🙇'); }
      document.body.removeChild(a);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, old); else old();
  });
  $('tsGo').addEventListener('click', function () {
    var num = val();
    if (!num) { warn('お客様番号を入力してください😊'); return; }
    ask({ num: num }, function (err, r) {
      if (err) { warn(err); return; }
      if (!r || r.ok === false) { warn((r && r.error) || 'エラーが発生しました。りゅうさんに連絡してください🙇'); return; }
      show(r.num || num, r.phones || []);
    });
  });
  draw();
}
function renderTelSearchPage_(base, staff, dev) {
  var C = {
    exec: 'https://script.google.com/macros/s/AKfycbzSxho3e4CHyAuoymGlzcVwGnLshGoCg53zY18laLrHMq5Cun_pBv8XgRsNxKMDxlKwUA/exec',
    key: 'kx7Q2p9mVt4Zr8'
  };
  var seg = '.ts .exseg{position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;background:rgba(255,255,255,.16);border-radius:16px;padding:6px;margin:0 0 14px;overflow:hidden;}' +
    '.ts .exseg .thumb{position:absolute;top:6px;bottom:6px;left:6px;width:calc((100% - 12px)/3);background:#fff;border-radius:12px;box-shadow:0 2px 6px rgba(0,0,0,.18);transition:transform .22s;}' +
    '.ts .exseg button{position:relative;z-index:1;background:none;border:0;padding:14px 4px;font-size:19px;font-weight:800;color:#eaf6fb;cursor:pointer;}' +
    '.ts .exseg button[aria-pressed="true"]{color:#0f172a;}';
  return '<style>' + HOMECSS_ + EXPADCSS_ + seg + TELSCSS_ + '</style>' +
    '<div class="home"><div class="ts">' +
      '<div id="tsIn">' + backBar_(base, staff, dev) +
        '<div class="hhead"><span class="bmark">📞</span><span class="bname">電話番号検索</span></div>' +
        '<textarea class="exbox" id="tsBox" rows="2" placeholder="ここにお客様番号を貼り付けるか、下のボタンでお客様番号を入力する"></textarea>' +
        '<div id="tsName" style="display:none"></div>' +
        '<div class="exseg" id="tsSeg" data-s="pre"><span class="thumb"></span>' +
          '<button type="button" data-v="M" aria-pressed="true">M（男）</button>' +
          '<button type="button" data-v="F">F（女）</button>' +
          '<button type="button" data-v="">文字なし</button></div>' +
        '<div class="expad" id="tsPad">' + EXPADHTML_ + '</div>' +
        '<button type="button" class="exgo" id="tsGo" data-pok="1">電話番号を検索する→</button>' +
      '</div>' +
      '<div id="tsOut" style="display:none">' +
        '<div class="ubar"><a class="uhome" id="tsBack" href="javascript:void(0)">← 戻る</a></div>' +
        '<div class="hhead"><span class="bmark">📞</span><span class="bname">電話番号検索</span></div>' +
        '<div id="tsRes"></div>' +
      '</div>' +
    '</div></div>' +
    '<script>(' + telSearchScript_.toString() + ')(' + JSON.stringify(C).replace(/</g, '\\u003c') + ');<\/script>';
}
