// ★機械が作ったファイル（.githooks/zuko_split.py）。手で直さない＝直すのは code.js。
// この画面だけで使う部品：yform
var YFCSS_ =
  '.yf{width:100%;box-sizing:border-box;max-width:560px;margin:0 auto;padding:0 6px 60px;text-align:left;}' +
  '.yf .nw{white-space:nowrap;}' +
  '.yfmsg{color:#fff;font-weight:800;font-size:17px;line-height:1.6;margin:6px 4px 12px;word-break:keep-all;overflow-wrap:anywhere;}' +
  '.yfprac{background:#fef3c7;color:#78350f;border-radius:12px;padding:10px 12px;margin:0 0 12px;font-weight:800;font-size:15px;line-height:1.5;word-break:keep-all;overflow-wrap:anywhere;}' +
  '.yfre{display:block;width:100%;border:0;border-radius:14px;background:rgba(255,255,255,.18);color:#fff;font:inherit;font-size:17px;font-weight:900;padding:12px;margin:0 0 12px;cursor:pointer;}' +
  '.yfc{display:block;width:100%;box-sizing:border-box;text-align:left;background:#fff;color:#0f172a;border:0;border-radius:16px;padding:12px 14px;margin:0 0 10px;font:inherit;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.12);}' +
  '.yfc .n{font-size:19px;font-weight:900;word-break:keep-all;overflow-wrap:anywhere;}' +
  '.yfc .w{float:right;color:#64748b;font-size:14px;font-weight:800;margin-left:8px;}' +
  '.yfc .x{color:#475569;font-size:15px;font-weight:700;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}' +
  '.yfc .s{display:inline-block;background:#dcfce7;color:#166534;border-radius:8px;padding:2px 8px;font-size:13px;font-weight:900;margin-top:6px;}' +
  '.yfnone{background:#fff;color:#0f172a;border-radius:16px;padding:18px 16px;font-weight:800;font-size:17px;line-height:1.6;}' +
  '.yfl{display:flex;gap:6px;margin-top:8px;}' +
  '.yfl span{flex:1;text-align:center;border:2px solid #cbd5e1;border-radius:10px;padding:6px 4px;font-size:15px;font-weight:900;color:#64748b;white-space:nowrap;}' +
  '.yfl span.on{background:#0f172a;border-color:#0f172a;color:#fff;}';
function yformScript_(C) {
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var warn = function (m) { if (typeof szPopup_ === 'function') szPopup_(m); else alert(m); };
  function jsonp(p, cb) {
    var n = '__yf' + Date.now() + Math.floor(Math.random() * 1000);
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
  function ask(fields, busy, done) {
    if (typeof szOvShow_ === 'function') szOvShow_(szBusyHtml_(busy, false), '#2C7A99');
    var end = function (err, d) { if (typeof szOvHide_ === 'function') szOvHide_(); done(err, d); };
    devKey(function (ex) {
      for (var k in ex) fields[k] = ex[k];
      var tries = 0;
      var sub = function () { jsonp({ action: 'submit', key: C.key, op: 'yform',
              who: window.__SZ_WHO_ || '', role: window.__SZ_ROLE_ || '', device: window.__SZ_DEVICE_ || '',
              fields: JSON.stringify(fields) },
        function (r) {
          if (r && !r.ok && /依頼が集中/.test(String(r.error || '')) && tries < 5) { tries++; setTimeout(sub, 3000 + tries * 1500); return; }
          if (!r || !r.ok || !r.id) { end((r && r.error) || '通信に失敗しました。もう一度試してもらえると嬉しいです🙇'); return; }
          var n = 0, max = (typeof LIMITS !== 'undefined') ? LIMITS.tries('yform', 700) : 200;
          var poll = function () {
            n++; if (n > max) { end('時間切れです。もう一度試してもらえると嬉しいです🙇'); return; }
            jsonp({ action: 'status', key: C.key, id: r.id }, function (x) {
              if (!x || !x.ok) { end((x && x.error) || '通信に失敗しました。もう一度試してもらえると嬉しいです🙇'); return; }
              if (x.status === 'pending' || x.status === 'running' || x.status === 'queued' || x.status === '') { setTimeout(poll, 700); return; }
              if (x.status !== 'done') { end(x.result || 'エラーが発生しました。りゅうさんに連絡してください🙇'); return; }
              var d = null; try { d = JSON.parse(x.result || '{}'); } catch (e) {}
              if (d && d.__bigres) {   
                jsonp({ action: 'data', key: C.key, name: d.__bigres }, function (y) {
                  var v = null; try { v = JSON.parse(y && y.result); } catch (e) {}
                  if (!v) { end('答えを読み込めませんでした。もう一度試してもらえると嬉しいです🙇'); return; }
                  end(null, v);
                });
                return;
              }
              end(null, d || {});
            });
          };
          setTimeout(poll, 700);
        }); };
      sub();
    });
  }
  var L = [], OV = {}, lastR = null, MSG = null;   
  function langOf(c) { return Object.prototype.hasOwnProperty.call(OV, c.c) ? OV[c.c] : (c.l || ''); }   
  function sama(n) { return String(n || '').replace(/[\s　]*様$/, '') + '様'; }   
  function draw(r) {
    lastR = r;
    L = r.chats || [];
    MSG = r.msg || null;
    var h = '';
    if (r.practice) {
      h += '<div class="yfprac"><span class="nw">いまは練習中です。</span><wbr><span class="nw">リンクはりゅうさんのLINEにだけ届きます。</span></div>';
    }
    h += '<div class="yfmsg"><span class="nw">送る言葉は会話から自動で選択しています。</span><wbr><span class="nw">送る言葉のボタンを押してください😊</span></div>';
    h += '<button type="button" class="yfre" id="yfRe">🔄 最新の会話を表示する</button>';
    if (!L.length) {
      h += '<div class="yfnone"><span class="nw">最近3日に</span><wbr><span class="nw">お客様から届いた会話がありません。</span></div>';
    }
    for (var i = 0; i < L.length; i++) {
      var c = L[i];
      h += '<button type="button" class="yfc" data-i="' + i + '"><span class="w">' + esc(c.w) + '</span>' +
        '<div class="n">' + esc(sama(c.n)) + '</div>' +
        (c.x ? '<div class="x">' + esc(c.x) + '</div>' : '') +
        (c.s ? '<span class="s">用紙を送信済み ' + esc(c.s) + '</span>' : '') +
        '<div class="yfl"><span data-l=""' + (langOf(c) ? '' : ' class="on"') + '>🇹🇼 中文で送る</span>' +
        '<span data-l="ja"' + (langOf(c) === 'ja' ? ' class="on"' : '') + '>🇯🇵 日本語で送る</span></div></button>';
    }
    $('yfList').innerHTML = h;
    $('yfRe').addEventListener('click', load);
  }
  function load() {
    ask({ do: 'chats' }, '会話を読み込んでいます', function (err, r) {
      if (err) { warn(err); return; }
      if (!r || r.ok === false) { warn((r && r.error) || 'エラーが発生しました。りゅうさんに連絡してください🙇'); return; }
      draw(r);
    });
  }
  function send(c) {
    var staff = (typeof SZSTAFF_ !== 'undefined') ? SZSTAFF_.auto() : '';
    ask({ do: 'send', chat: c.c, staff: staff, lang: langOf(c) }, '予約用紙のリンクを送信しています', function (err, r) {
      if (err) { warn(err); return; }
      if (!r || r.ok === false) { warn((r && r.error) || 'エラーが発生しました。りゅうさんに連絡してください🙇'); return; }
      if (typeof szOvShow_ === 'function') {
        szOvShow_(szDoneHtml_(esc(sama(r.name || c.n)) + 'に<br>予約用紙のリンク（' + (r.lang === 'ja' ? '日本語' : '中文') + '）を<br>送信しました', '戻る'), '#16a34a');
        var b = $('szDoneBack');
        if (b) b.addEventListener('click', function () { if (typeof szOvHide_ === 'function') szOvHide_(); load(); });
      } else { load(); }
    });
  }
  $('yfList').addEventListener('click', function (e) {
    var b = e.target.closest('button.yfc'); if (!b) return;
    var c = L[+b.getAttribute('data-i')]; if (!c) return;
    var lb = e.target.closest('.yfl span');
    if (lb) { OV[c.c] = lb.getAttribute('data-l') || ''; if (lastR) draw(lastR); }   
    var again = c.s ? '\n（' + c.s + 'に送信済みです）' : '';
    var q = sama(c.n) + 'に予約用紙のリンク（' + (langOf(c) === 'ja' ? '日本語' : '中文') + '）を送信しますか？😊' + again;
    var body = MSG ? MSG[langOf(c)] : '';   
    if (typeof szPopup_ === 'function' && body) {
      szPopup_('<div style="font-size:1.15rem;line-height:1.6;margin-bottom:10px;">' + esc(q).replace(/\n/g, '<br>') + '</div>' +
        '<div style="text-align:left;background:#fff;color:#0f172a;border-radius:12px;padding:12px 14px;font-size:15px;font-weight:700;line-height:1.6;white-space:pre-wrap;word-break:break-word;">' + esc(body) + '</div>' +
        '<div style="font-size:13px;font-weight:700;color:#cbd5e1;line-height:1.5;margin-top:8px;">リンクの●の部分は、送信時にお客様ごとに作られます。</div>',
        { cancel: true, icon: '', isHtml: true, yesLabel: '送信する', onYes: function () { send(c); } });
    } else if (typeof szPopup_ === 'function') {
      szPopup_(q, { cancel: true, icon: '', onYes: function () { send(c); } });
    } else if (confirm(q)) { send(c); }
  });
  load();
}
function renderYformPage_(base, staff, dev) {
  var C = {
    exec: 'https://script.google.com/macros/s/AKfycbzSxho3e4CHyAuoymGlzcVwGnLshGoCg53zY18laLrHMq5Cun_pBv8XgRsNxKMDxlKwUA/exec',
    key: 'kx7Q2p9mVt4Zr8'
  };
  return '<style>' + HOMECSS_ + YFCSS_ + '</style>' +
    '<div class="home"><div class="yf">' + backBar_(base, staff, dev) +
      '<div class="hhead"><span class="bmark">📝</span><span class="bname">新規予約情報記入用紙</span></div>' +
      '<div class="yfmsg"><span class="nw">予約用紙のリンクを送る</span><wbr><span class="nw">お客様を選択してください😊</span></div>' +
      '<div id="yfList"></div>' +
    '</div></div>' +
    '<script>(' + yformScript_.toString() + ')(' + JSON.stringify(C).replace(/</g, '\\u003c') + ');<\/script>';
}
