// ★機械が作ったファイル（.githooks/zuko_split.py）。手で直さない＝直すのは code.js。
// この画面だけで使う部品：no31review
var NO31RVCSS_ =
  '.rv{width:100%;box-sizing:border-box;max-width:560px;margin:0 auto;padding:0 6px 60px;text-align:left;}' +
  '.rvmsg{background:#fff;color:#0f172a;border-radius:16px;padding:18px 16px;margin:12px 0;font-weight:800;font-size:17px;line-height:1.6;word-break:keep-all;overflow-wrap:anywhere;}' +
  '.rvnote{color:#eaf6fb;font-weight:800;font-size:15px;line-height:1.5;margin:8px 4px;word-break:keep-all;overflow-wrap:anywhere;}' +
  '.rvcard{background:#fff;color:#0f172a;border-radius:16px;padding:14px 14px 12px;margin:12px 0;box-shadow:0 4px 14px rgba(0,0,0,.12);}' +
  '.rvtop{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;}' +
  '.rvst{color:#c9a227;font-size:22px;letter-spacing:1px;}' +
  '.rvnm{font-weight:900;font-size:17px;}' +
  '.rvmeta{color:#64748b;font-size:13px;font-weight:700;margin:4px 0 8px;line-height:1.5;}' +
  '.rvbody{font-size:16px;line-height:1.7;white-space:pre-wrap;word-break:break-word;background:#f8fafc;border-radius:10px;padding:10px 12px;}' +
  '.rvbtns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;}' +
  '.rvbtns button{border:0;border-radius:14px;padding:14px 4px;font:inherit;font-size:18px;font-weight:900;cursor:pointer;white-space:nowrap;}' +
  '.rvbtns .ok{background:#16a34a;color:#fff;}' +
  '.rvbtns .ng{background:#e2e8f0;color:#0f172a;}' +
  '.rv .nw{white-space:nowrap;}' +
  '.rvre{display:block;margin:14px auto 0;background:#fff;color:#0f172a;border:0;border-radius:12px;padding:10px 18px;font:inherit;font-size:15px;font-weight:800;cursor:pointer;}';
function no31ReviewScript_(C) {
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var warn = function (m) { if (typeof szPopup_ === 'function') szPopup_(m); };
  function jsonp(p, cb) {
    var n = '__rv' + Date.now() + Math.floor(Math.random() * 1000);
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
    var sub = function () { jsonp({ action: 'submit', key: C.key, op: 'no31review',
            who: window.__SZ_WHO_ || '', role: window.__SZ_ROLE_ || '', device: window.__SZ_DEVICE_ || '',
            fields: JSON.stringify(fields) },
      function (r) {
        if (r && !r.ok && /依頼が集中/.test(String(r.error || '')) && tries < 5) { tries++; setTimeout(sub, 3000 + tries * 1500); return; }
        if (!r || !r.ok || !r.id) { end((r && r.error) || '通信に失敗しました。もう一度試してもらえると嬉しいです🙇'); return; }
        var n = 0, max = (typeof LIMITS !== 'undefined') ? LIMITS.tries('no31review', 800) : 200;
        var poll = function () {
          n++; if (n > max) { end('時間切れです。もう一度試してもらえると嬉しいです🙇'); return; }
          jsonp({ action: 'status', key: C.key, id: r.id }, function (x) {
            if (!x || !x.ok) { end((x && x.error) || '通信に失敗しました。もう一度試してもらえると嬉しいです🙇'); return; }
            if (x.status === 'pending' || x.status === 'running' || x.status === 'queued' || x.status === '') { setTimeout(poll, 800); return; }
            if (x.status !== 'done') { end(x.result || 'エラーが発生しました。りゅうさんに連絡してください🙇'); return; }
            var d = null; try { d = JSON.parse(x.result || '{}'); } catch (e) {}
            end(null, d || {});
          });
        };
        setTimeout(poll, 900);
      }); };
    sub();
    });
  }
  var DONE = { approve: '公開しました😊', hide: '公開しないことにしました😊' };
  function stars(n) { var s = ''; for (var k = 1; k <= 5; k++) s += (k <= n ? '★' : '☆'); return s; }
  function draw(d) {
    var B = $('rvBody'), h = '';
    if (d.published === false) {
      h = '<div class="rvmsg"><span class="nw">サイトはまだ</span><span class="nw">公開されていません。</span><wbr><span class="nw">公開後、お客様の評價が</span><wbr><span class="nw">ここに届きます😊</span></div>';
    } else {
      if (d.done && DONE[d.done]) h += '<div class="rvnote"><span class="nw">✅ ' + DONE[d.done] + '</span></div>';
      var L = d.reviews || [];
      if (!L.length) h += '<div class="rvmsg"><span class="nw">確認待ちの評價は</span><wbr><span class="nw">ありません😊</span></div>';
      else h += '<div class="rvnote"><span class="nw">確認待ち ' + (d.total || L.length) + '件。</span><wbr><span class="nw">公開するかどうかを</span><wbr><span class="nw">選択してください😊</span></div>';
      for (var i = 0; i < L.length; i++) {
        var v = L[i];
        h += '<div class="rvcard"><div class="rvtop"><span class="rvst">' + stars(v.rating) + '</span><span class="rvnm">' + esc(v.name) + '</span></div>' +
          '<div class="rvmeta">' + esc(v.product) + '　' + esc(v.at) + '<br>會員 ' + esc(v.member) + '　訂單 ' + esc(v.order) + '</div>' +
          '<div class="rvbody">' + esc(v.body) + '</div>' +
          '<div class="rvbtns"><button type="button" class="ok" data-k="approve" data-id="' + esc(v.id) + '">公開する</button>' +
          '<button type="button" class="ng" data-k="hide" data-id="' + esc(v.id) + '">公開しない</button></div></div>';
      }
      if ((d.total || 0) > L.length) h += '<div class="rvnote"><span class="nw">ほかに ' + (d.total - L.length) + '件あります。</span><wbr><span class="nw">上の評價を決めると</span><wbr><span class="nw">次が表示されます😊</span></div>';
    }
    h += '<button type="button" class="rvre" id="rvReload">🔄 再読込</button>';
    B.innerHTML = h;
  }
  function load(fields, busy) {
    ask(fields, busy, function (err, d) {
      if (err) { warn(err); return; }
      if (d.ok === false) { warn(d.error || 'エラーが発生しました。りゅうさんに連絡してください🙇'); return; }
      draw(d);
    });
  }
  $('rvBody').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.id === 'rvReload') { load({ kind: 'list' }, '評價を読み込み中です'); return; }
    var k = b.getAttribute('data-k'), id = b.getAttribute('data-id'); if (!k || !id) return;
    var q = k === 'approve' ? 'この評價をサイトに公開しますか？😊' : 'この評價を公開しないことにしますか？😊';
    szPopup_(q, { cancel: true, icon: '', onYes: function () {
      load({ kind: k, rid: id }, k === 'approve' ? '公開しています' : '非公開にしています');
    } });
  });
  load({ kind: 'list' }, '評價を読み込み中です');
}
function renderNo31ReviewPage_(base, staff, dev) {
  var C = {
    exec: 'https://script.google.com/macros/s/AKfycbzSxho3e4CHyAuoymGlzcVwGnLshGoCg53zY18laLrHMq5Cun_pBv8XgRsNxKMDxlKwUA/exec',
    key: 'kx7Q2p9mVt4Zr8'
  };
  return '<style>' + HOMECSS_ + NO31RVCSS_ + '</style>' +
    '<div class="home">' + backBar_(base, staff, dev) +
    '<div class="rv"><div class="hhead"><span class="bmark">⭐️</span><span class="bname">No31 評價確認</span></div>' +
      '<div id="rvBody"></div>' +
    '</div></div>' +
    '<script>(' + no31ReviewScript_.toString() + ')(' + JSON.stringify(C).replace(/</g, '\\u003c') + ');<\/script>';
}
