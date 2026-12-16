// ★機械が作ったファイル（.githooks/zuko_split.py）。手で直さない＝直すのは code.js。
// この画面だけで使う部品：kyakustat
function renderKyakuStatPage_(base, staff, dev) {
  var C = {
    exec: 'https://script.google.com/macros/s/AKfycbzSxho3e4CHyAuoymGlzcVwGnLshGoCg53zY18laLrHMq5Cun_pBv8XgRsNxKMDxlKwUA/exec',
    key: 'kx7Q2p9mVt4Zr8', task: 'line_stats_timetree_check'
  };
  return '<style>' + HOMECSS_ +
    '.ksw{max-width:720px;margin:0 auto;padding:0 2px 40px}' +
    '.ksttl{color:#fff;font-size:24px;font-weight:900;margin:4px 4px 6px}' +
    '.ksnote{color:#fff;font-weight:800;font-size:17px;line-height:1.6;margin:0 4px 16px;word-break:keep-all;overflow-wrap:anywhere}' +
    '.ksnote .nw{white-space:nowrap}' +
    '.ksgo{display:block;width:100%;box-sizing:border-box;font:inherit;font-size:22px;font-weight:900;color:#12303c;background:#fff;border:0;border-radius:16px;padding:22px 14px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.14)}' +
    '.ksgo:active{transform:translateY(1px)}' +
    '.ksgo:disabled{opacity:.5;cursor:default}' +
    '.kslast{display:none;background:rgba(255,255,255,.12);color:#fff;border-radius:14px;padding:12px 14px;margin:16px 0 0;font-weight:700;font-size:15px;line-height:1.7;overflow-wrap:anywhere}' +
    '.kslast b{display:block;font-size:13px;color:#cfe3ec;font-weight:900}' +
    '</style>' +
    '<div class="home">' + backBarUnlessSolo_(base, staff, dev) + '<div class="ksw">' +
      '<div class="ksttl">📊 客1234統計更新</div>' +
      '<div class="ksnote"><span class="nw">予約確定した新規顧客（客1・2・3）と</span><wbr><span class="nw">LINE登録の数（客4）を、</span><wbr>' +
        '<span class="nw">統計記録表に</span><wbr><span class="nw">今すぐ記録します。</span><br>' +
        '<span class="nw">毎晩の夜のまとめでも</span><wbr><span class="nw">自動で記録しています。</span></div>' +
      '<button type="button" class="ksgo" id="ksGo">📊 今すぐ更新する</button>' +
      '<div class="kslast" id="ksLast"></div>' +
    '</div></div>' +
    '<script>(' + kyakuStatScript_.toString() + ')(' + JSON.stringify(C).replace(/</g, '\\u003c') + ');<\/script>';
}
function kyakuStatScript_(C) {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pop(msg) { if (typeof szPopup_ === 'function') szPopup_(msg); else alert(msg); }
  function hide() { if (typeof szOvHide_ === 'function') szOvHide_(); }
  function dev_() { var d = ''; try { d = window.__SZ_DEVICE_ || localStorage.getItem('sz_device') || ''; } catch (e) {} return d; }
  function jsonp(params, onR) {
    var cb = '__ks' + Date.now() + Math.floor(Math.random() * 1000);
    window[cb] = function (r) { try { delete window[cb]; } catch (e) {} onR(r || {}); };
    var qs = 'callback=' + cb; for (var k in params) qs += '&' + k + '=' + encodeURIComponent(params[k]);
    var sc = document.createElement('script'); sc.src = C.exec + '?' + qs + '&cb=' + Date.now();
    sc.onerror = function () { onR({ ok: false, error: '通信エラー' }); }; document.body.appendChild(sc);
  }
  var go = document.getElementById('ksGo'), last = document.getElementById('ksLast');
  if (!go) return;
  var lastDetail = '', onRow = null;
  function tOf(s) { var m = String(s || '').match(/(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})/); return m ? m[1] : ''; }
  function nowTs(back) {
    var d = new Date(Date.now() - (back || 0) * 1000), z = function (n) { return ('0' + n).slice(-2); };
    return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes()) + ':' + z(d.getSeconds());
  }
  function findRow(o) {
    if (!o || typeof o !== 'object') return null;
    if (o.key === C.task && o.detail !== undefined) return o;
    for (var k in o) { if (o[k] && typeof o[k] === 'object') { var r = findRow(o[k]); if (r) return r; } }
    return null;
  }
  function loadLast() {
    szPcApi_('kanshi_row', function (api) {
      if (api) { api.kanshi_row(C.task).then(function (r) { gotRow(r && r.ok ? r : null); }, function () {}); return; }
      jsonp({ action: 'data', key: C.key, name: 'monitor.json', device: dev_() }, function (r) {
        gotRow((r && !r.error) ? findRow(r) : null);
      });
    });
  }
  function gotRow(row) {
    if (row && row.detail && onRow) onRow(String(row.detail));
    if (!row || !row.detail || !last) return;
    lastDetail = String(row.detail);
    last.innerHTML = '<b>前回の結果（自動監視と同じ）</b>' + esc(row.detail).replace(/\n/g, '<br>');
    last.style.display = 'block';
  }
  function fail(msg) { hide(); go.disabled = false; pop(msg || '依頼できませんでした。もう一度試してもらえると嬉しいです🙇'); }
  function finish(detail) {
    onRow = null; go.disabled = false;
    if (/前回エラー/.test(detail)) { fail('統計の記録中にエラーが発生しました。りゅうさんに連絡してください🙇'); loadLast(); return; }
    szOvShow_(szDoneHtml_('統計の更新が完了しました', '戻る'), '#16a34a');
    var bk = document.getElementById('szDoneBack');
    if (bk) bk.addEventListener('click', function () { hide(); loadLast(); });
    loadLast();
  }
  function waitDone(tries) {
    szOvShow_(szBusyHtml_('統計を記録しています', '記録が終わったら自動で切り替わりますので、少し待っててくださいね🥺'), '#2C7A99');
    var base = tOf(lastDetail) || nowTs(120), left = tries, timer = null;
    onRow = function (d) {
      var t = tOf(d);
      if (t && t > base && !/実行中/.test(d)) { if (timer) clearTimeout(timer); finish(d); }
    };
    (function tick() {
      if (!onRow) return;
      if (left-- <= 0) { onRow = null; fail('記録に時間がかかっています。少したってから、下の前回の結果をご確認くださいませ🙇'); return; }
      loadLast();
      timer = setTimeout(tick, 10000);
    })();
  }
  function poll(id, tries) {
    jsonp({ action: 'status', key: C.key, id: id }, function (r) {
      if (r && r.ok && r.status === 'done') { waitDone(48); return; }
      if (r && r.ok && r.status === 'error') { fail('エラーが発生しました。' + (r.result || '')); return; }
      if (tries <= 0) { fail('時間切れです。少したってから、自動監視で結果をご確認くださいませ🙇'); return; }
      setTimeout(function () { poll(id, tries - 1); }, 5000);
    });
  }
  go.addEventListener('click', function () {
    if (go.disabled) return;
    go.disabled = true;
    szOvShow_(szBusyHtml_('統計の更新を依頼しています', '受け付けたら自動で切り替わりますので、少し待っててくださいね🥺'), '#2C7A99');
    function got(r) { if (r && r.ok && r.id) poll(r.id, 24); else fail('依頼できませんでした。' + ((r && r.error) || '')); }
    szPcApi_('kanshi_ctl', function (api) {
      if (api) { api.kanshi_ctl(C.task, 'run', '').then(got, function () { fail(); }); return; }   
      jsonp({ action: 'submit', key: C.key, op: 'kanshi_ctl', device: dev_(),
        fields: JSON.stringify({ ctl_key: C.task, ctl_act: 'run', ctl_val: '', ctl_machine: '' }) }, got);
    });
  });
  loadLast();
  setInterval(loadLast, 20000);
}
