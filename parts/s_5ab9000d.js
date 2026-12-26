// ★機械が作ったファイル（.githooks/zuko_split.py）。手で直さない＝直すのは code.js。
// この画面だけで使う部品：gumicha、hanbai
var HANBAI_PRODUCTS_ = {
  no31:    { id: 'no31', name: 'No31', icon: '🛒', qtyIcon: '🧴', unit: '本', unitName: '本数', item: 'ホホバエッセンスNo31',
             stockItem: 'ホホバエッセンスNo31（50ml）', jp: true, shopee: true },
  gumicha: { id: 'gumicha', name: 'グミ茶', icon: '🍵', qtyIcon: '🍵', unit: '袋', unitName: '袋数', item: '台灣果蜜茶',
             stockItem: '台灣果蜜茶（20包入り）', jp: true, shopee: false }   
};
var HANBAI_SETS_ = { no31: NO31_SETS_, gumicha: GUMI_SETS_ };
function no31GiftWords_(g, mi) { var a = []; if (g) a.push('フルボトル ' + g + '本'); if (mi) a.push('ミニボトル ' + mi + '本'); return a.length ? a.join('・') : 'なし'; }
var HANBAI_KANA_ = ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ',
  'まみむめも', 'や　ゆ　よ', 'らりるれろ', 'わ　　　他'];
function hanbaiScript_(C) {
  function $(id) { return document.getElementById(id); }
  var P = C.P || { id: 'no31', name: 'No31', unit: '本', unitName: '本数', stockItem: 'ホホバエッセンスNo31（50ml）', jp: true, shopee: true };
  var U = P.unit, UN = P.unitName;
  function $on(id, ev, fn) { var el = $(id); if (el) el.addEventListener(ev, fn); }
  var SECS = ['hbMenu', 'hbDate', 'hbJKind', 'hbJNew', 'hbKana', 'hbCands', 'hbTKind', 'hbToday', 'hbNum', 'hbShop', 'hbOut', 'hbEdit',
    'hbQty', 'hbGift', 'hbPlace', 'hbPay', 'hbAmt', 'hbNote', 'hbConf', 'hbList', 'hbWho', 'hbStPlace', 'hbStDir', 'hbStWhy', 'hbStock', 'hbStockConf',
    'hbHold', 'hbHoldNum', 'hbHoldQty', 'hbHoldConf', 'hbSet', 'hbSetCnt'];
  var hist = [], cur = 'hbMenu';
  function show(id, noPush) {
    if (!noPush && cur && cur !== id) hist.push(cur);
    cur = id;
    for (var i = 0; i < SECS.length; i++) $(SECS[i]).style.display = (SECS[i] === id) ? '' : 'none';
    var sm = document.querySelectorAll('.hbsum');
    for (var j = 0; j < sm.length; j++) sm[j].innerHTML = summary(id);
    if (id === 'hbMenu') menuStock();
    window.scrollTo(0, 0);
  }
  var MSTK_BUSY = false, LASTSTK = null;
  try { localStorage.removeItem('hbStk_' + P.id); } catch (e) {}   
  function drawStock(d) {
    var el = $('hbMenuStock'); if (!el) return;
    if (!d) { el.innerHTML = '🏪 お店の在庫　<small>確認しています…</small>'; el.style.display = ''; return; }
    var sh = d.shop, hm = d.home;
    var hd = sh && sh.held ? sh.held : 0;
    el.innerHTML = (sh ? '🏪 お店の在庫　<b>' + (hd ? sh.free : sh.left) + '</b>' + U : '🏪 お店の在庫は、まだ数えていません') +
      (hd ? '<small class="hd">🔖 取り置き　' + hd + U + '（<span style="white-space:nowrap">お店に保管中</span>）</small>' : '') +
      (hm ? '<small>🍅 自宅の在庫　' + hm.left + U + '</small>' : '');
    el.style.display = '';
  }
  function menuStock() {
    drawStock(null);
    if (MSTK_BUSY) return; MSTK_BUSY = true;
    ask({ kind: 'stocknow', product: P.id }, null, function (err, d) {
      MSTK_BUSY = false;
      if (err || !d) { var el = $('hbMenuStock'); if (el) el.style.display = 'none'; return; }
      LASTSTK = d;
      drawStock(d);
    });
  }
  function back() {
    if (sending) return;
    if (CNT[cur] && CNT[cur].isMore()) { CNT[cur].closeMore(); window.scrollTo(0, 0); return; }
    var to = hist.pop() || 'hbMenu';
    if (cur === 'hbWho') $('hbWhoBack').style.display = 'none';
    if (to === 'hbEdit' && S.custSnap) { for (var k in S.custSnap) S[k] = S.custSnap[k]; S.custSnap = null; drawEdit(); }
    show(to, true);
  }
  var bb = document.querySelectorAll('.hbback');
  for (var b0 = 0; b0 < bb.length; b0++) bb[b0].addEventListener('click', function (e) { e.preventDefault(); back(); });

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function popup(msg) { if (typeof szPopup_ === 'function') szPopup_(msg); else alert(msg); }
  function two(n) { return ('0' + n).slice(-2); }
  function ymd(d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); }
  function stamp(d) { return ymd(d) + ' ' + two(d.getHours()) + ':' + two(d.getMinutes()) + ':' + two(d.getSeconds()); }
  function jpDate(s) {
    var p = String(s || '').split('-'); if (p.length !== 3) return s || '';
    var w = '日月火水木金土'.charAt(new Date(+p[0], +p[1] - 1, +p[2]).getDay());
    return (+p[1]) + '月' + (+p[2]) + '日（' + w + '）';
  }
  function yen(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function unit() { return S.country === 'JP' ? '円' : '元'; }

  var S = {};
  function reset(country) {
    S = { country: country, date: ymd(new Date()), kind: '', sei: '', mei: '', yomi: '', fnum: '', name: '',
          qty: 0, gift: 0, pay: '', amount: '', note: '', place: '', sets: '', mix: '',
          pick: {}, cnt: newCnt(), mini: 0, gk: {} };
  }
  function newCnt() { var c = { mini: 0 }; for (var i = 0; i < SETS.length; i++) c[SETS[i].k] = 0; return c; }
  var SETS = HANBAI_SETS_[P.id] || NO31_SETS_, GK = P.id === 'no31';
  function useSet() { return !!HANBAI_SETS_[P.id] && S.country === 'TW' && S.kind !== 'shopee'; }
  function giftTx(g, mi) { return no31GiftText_(g, GK ? mi : 0, U); }
  function giftWords(g, mi) { return GK ? no31GiftWords_(g, mi) : (g ? g + ' ' + U : 'なし'); }
  function mixText(sep) {
    var a = [];
    for (var i = 0; i < SETS.length; i++) {
      var d = SETS[i], v = S.cnt[d.k] || 0;
      if (d.k === 'gift' && GK) {   
        if (v) a.push('プレゼント（フルボトル）×' + v);
        if (S.cnt.mini) a.push('プレゼント（ミニボトル）×' + S.cnt.mini);
        continue;
      }
      if (v) a.push(d.nm + '×' + v);
    }
    return a.join(sep || '、');
  }
  function custText() {
    if (S.country === 'JP') return (S.sei || S.mei) ? (S.sei + ' ' + S.mei).trim() + ' 様' : '';
    if (S.kind === 'shopee') return S.name ? S.name + '（蝦皮）' : '';
    if (S.kind === 'outside') return S.name ? S.name + '（当店客以外）' : '';
    return S.fnum ? (S.name || '') + '（' + S.fnum + '）' : (S.name || '');   
  }
  function summary(id) {
    if (id === 'hbMenu' || id === 'hbList' || id === 'hbConf' || id === 'hbDate' || id === 'hbEdit' || !S.country) return '';
    var h = (S.editId ? '✏️ 記録の修正中　' : '') + (S.country === 'JP' ? '🇯🇵 日本販売' : '🇹🇼 台湾販売') + '　' + esc(jpDate(S.date));
    var c = '';
    if (id !== 'hbJNew' && id !== 'hbShop' && id !== 'hbOut') {
      if (S.country === 'JP' && (S.sei || S.mei)) c = esc((S.sei + ' ' + S.mei).trim()) + ' 様';
      if (S.country === 'TW' && S.kind === 'shopee' && S.name) c = '<span class="no">蝦皮</span>' + esc(S.name);
      else if (S.country === 'TW' && S.kind === 'outside' && S.name) c = '<span class="no">当店客以外</span>' + esc(S.name);
      else if (S.country === 'TW' && S.fnum) c = '<span class="no">' + esc(S.fnum) + '</span>' + esc(S.name || '');
      else if (S.country === 'TW' && S.name) c = esc(S.name);
    }
    if (c) h += '<div class="hbcust">' + c + '</div>';
    var t = '';
    if (S.qty && (id === 'hbGift' || id === 'hbPlace' || id === 'hbPay' || id === 'hbAmt' || id === 'hbNote'))
      t += S.qty + U + (useSet() && no31SetsText_(S.sets, S.qty, SETS) ? '（' + no31SetsText_(S.sets, S.qty, SETS) + '）' : '');
    if (id === 'hbPlace' || id === 'hbPay' || id === 'hbAmt' || id === 'hbNote') t += useSet() ? '（' + giftTx(S.gift, S.mini) + '）' : S.gift ? '（🎁' + S.gift + U + '）' : '（🎁なし）';
    if (S.amount !== '' && (id === 'hbPay' || id === 'hbNote')) t += '　' + yen(S.amount) + unit();
    if (S.pay && id === 'hbNote') t += '　' + esc(S.pay);
    if (S.country === 'JP' && S.place && (id === 'hbPay' || id === 'hbAmt' || id === 'hbNote')) t += '　' + PLACE_TX[S.place];
    if (t) h += '<div>' + t + '</div>';
    return h;
  }
  var PICKED = '';
  function labels() {
    try { return (typeof _labelsFromCfg_ === 'function') ? _labelsFromCfg_(JSON.parse(localStorage.getItem('sz_cfg') || '{}')) : {}; } catch (e) { return {}; }
  }
  function needPick() { return SZSTAFF_.needPick(); }
  function who() {
    if (needPick()) return PICKED || '不明';
    return SZSTAFF_.auto() || '不明';
  }
  function markOf(label) {
    var m = String(label || '').match(/^(\p{Extended_Pictographic}\uFE0F?)/u);
    return m ? m[1] : '';
  }
  function setOf(r, c) {
    if (!HANBAI_SETS_[P.id] || c === 'JP') return '';
    if (r[15]) return no31SetsText_(r[15], r[3], SETS);
    if (P.id !== 'no31') return '';
    if (!(r[3] > 0) || r[3] % 3) return '';
    var n = r[3] / 3, per = r[4] / r[3];
    return per === 500 ? '3本ｷﾞﾌﾄBOX×' + n : (per === 660 ? '買2送1ｾｯﾄ×' + n : '');
  }
  function drawWho() {
    var ch = SZSTAFF_.choices(), h = '';
    for (var i = 0; i < ch.length; i++) h += '<button type="button" data-lb="' + esc(ch[i]) + '">' + esc(ch[i]) + '</button>';
    $('hbWhoBtns').innerHTML = h;
  }
  function drawWhoLine() {
    $('hbWhoLine').style.display = needPick() ? '' : 'none';
    $('hbWhoName').textContent = PICKED;
  }

  function jsonp(p, cb) {
    var n = '__hb' + Date.now() + Math.floor(Math.random() * 1000);
    window[n] = function (r) { try { delete window[n]; } catch (e) {} cb(r); };
    var q = 'callback=' + n; for (var k in p) q += '&' + k + '=' + encodeURIComponent(p[k]);
    var s = document.createElement('script'); s.src = C.exec + '?' + q + '&cb=' + Date.now();
    s.onerror = function () { cb({ ok: false, error: '通信エラーです' }); }; document.body.appendChild(s);
  }
  function ask(fields, busy, done, sub) {
    var ov = busy !== null;     
    if (ov && typeof szOvShow_ === 'function') szOvShow_(szBusyHtml_(busy, sub || false), '#2C7A99');
    var end = function (err, d) { if (ov && typeof szOvHide_ === 'function') szOvHide_(); done(err, d); };
    jsonp({ action: 'submit', key: C.key, op: 'hanbai',
            who: window.__SZ_WHO_ || '', role: window.__SZ_ROLE_ || '', device: window.__SZ_DEVICE_ || '',
            fields: JSON.stringify(fields) },
      function (r) {
        if (!r || !r.ok || !r.id) { end((r && r.error) || '通信に失敗しました'); return; }
        var n = 0, max = (typeof LIMITS !== 'undefined') ? LIMITS.tries('hanbai', 800) : 200;
        var poll = function () {
          n++; if (n > max) { end('時間切れです。もう一度試してもらえると嬉しいです🙇'); return; }
          jsonp({ action: 'status', key: C.key, id: r.id }, function (x) {
            if (!x || !x.ok) { end((x && x.error) || '通信に失敗しました'); return; }
            if (x.status === 'pending' || x.status === 'running' || x.status === 'queued' || x.status === '') { setTimeout(poll, 800); return; }
            if (x.status !== 'done') { end(x.result || 'エラーが発生しました'); return; }
            var d = null; try { d = JSON.parse(x.result || '{}'); } catch (e) {}
            end(null, d || {});
          });
        };
        setTimeout(poll, 900);
      });
  }

  function clearMsg() { $('hbMenuMsg').style.display = 'none'; }
  $('hbWhoBtns').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (S.editId && cur === 'hbWho') { S.seller = b.getAttribute('data-lb'); backToEdit(); return; }   
    PICKED = b.getAttribute('data-lb'); drawWhoLine(); hist = []; show('hbMenu', true);
  });
  $('hbWhoChange').addEventListener('click', function () { clearMsg(); show('hbWho'); });
  $('hbGoTW').addEventListener('click', function () { clearMsg(); reset('TW'); openDate(); });
  $on('hbGoJP', 'click', function () { clearMsg(); reset('JP'); openDate(); });
  $('hbGoList').addEventListener('click', function () { clearMsg(); if (CANLIST) openList('TW', ''); });   
  var CANLIST = true;
  var FULL = (window.__SZ_ROLE_ === '社長(幹部)' || window.__SZ_ROLE_ === '開発');

  var stDigits = '', stSending = false;
  function stDraw() {
    $('hbStBox').innerHTML = stDigits ? esc(stDigits) + '<span class="u">' + U + '</span>' : '<span class="ph">数字を入力してください😊</span>';
  }
  $('hbGoStock').addEventListener('click', function () {
    clearMsg();
    if (needPick() && !PICKED) { drawWho(); show('hbWho'); return; }   
    show('hbStPlace');
  });
  var ST_PLACE = 'shop', ST_DIR = '+', ST_WHY = null;
  function stPlaceWord(pl) { return (pl || ST_PLACE) === 'home' ? '🍅自宅' : 'お店'; }
  function stWhys() {
    var other = ST_PLACE === 'home' ? 'shop' : 'home';
    var mv = { mkind: 'move', dir: (ST_DIR === '+' ? other + '>' + ST_PLACE : ST_PLACE + '>' + other) };
    mv.label = (ST_DIR === '+' ? stPlaceWord(other) + 'から' + stPlaceWord(ST_PLACE) + 'へ' : stPlaceWord(ST_PLACE) + 'から' + stPlaceWord(other) + 'へ');
    mv.icon = '🚚'; mv.head = mv.label + '移す';
    return ST_DIR === '+'
      ? [mv, { mkind: 'arrive', label: '新規生産', icon: '🏭', head: '新規生産で増えた' }]
      : [mv, { mkind: 'loss', label: '紛失', icon: '⚠️', head: '紛失した' }];
  }
  function openDir(place) {
    ST_PLACE = place;
    $('hbStDirT').textContent = stPlaceWord() + 'の在庫調整';
    show('hbStDir');
  }
  $('hbStShop').addEventListener('click', function () { openDir('shop'); });
  $('hbStHome').addEventListener('click', function () { openDir('home'); });
  function openWhy(dir) {
    ST_DIR = dir;
    var w = stWhys(), h = '';
    for (var i = 0; i < w.length; i++) h += '<button type="button" class="hbbig" data-w="' + i + '"><span class="i">' + w[i].icon + '</span><span>' + esc(w[i].label) + '</span></button>';
    $('hbStWhyT').textContent = stPlaceWord() + 'の在庫を' + (dir === '+' ? '増やす' : '減らす') + '理由';
    $('hbStWhyBtns').innerHTML = h;
    show('hbStWhy');
  }
  $('hbStUp').addEventListener('click', function () { openWhy('+'); });
  $('hbStDown').addEventListener('click', function () { openWhy('-'); });
  $('hbStWhyBtns').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-w]'); if (!b) return;
    ST_WHY = stWhys()[parseInt(b.getAttribute('data-w'), 10)];
    $('hbStHead').textContent = ST_WHY.head;
    stDigits = ''; stDraw(); $('hbStWho').textContent = '入力する人：' + who(); show('hbStock');
  });
  $('hbStPad').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var k = b.getAttribute('data-k') || b.textContent;
    if (k === 'clr') stDigits = '';
    else if (k === 'del') stDigits = stDigits.slice(0, -1);
    else if (/^[0-9]$/.test(k) && stDigits.length < 4) stDigits = (stDigits === '0') ? k : stDigits + k;
    stDraw();
  });
  $('hbStOk').addEventListener('click', function () {
    var n = parseInt(stDigits || '0', 10);
    if (!n) { popup(UN + 'を入力してください😊（1以上）'); return; }
    var rows = [['品物', P.stockItem], ['場所', stPlaceWord()], ['調整', '在庫を' + (ST_DIR === '+' ? '増やす' : '減らす')],
      ['理由', ST_WHY.label], [UN, (ST_DIR === '+' ? '＋' : '−') + n + ' ' + U], ['入力する人', who()]];
    var h = '';
    for (var i = 0; i < rows.length; i++) h += '<div><b>' + esc(rows[i][0]) + '</b><span>' + esc(rows[i][1]) + '</span></div>';
    $('hbStRows').innerHTML = h; $('hbStSt').textContent = ''; $('hbStSend').disabled = false;
    show('hbStockConf');
  });
  $('hbStSend').addEventListener('click', function () {
    if (stSending) return;
    stSending = true; $('hbStSend').disabled = true; $('hbStSt').textContent = '登録しています…';
    var n = parseInt(stDigits, 10);
    ask({ kind: 'move', product: P.id, mkind: ST_WHY.mkind, dir: ST_WHY.dir || '', place: ST_PLACE, qty: n,
          reason: ST_WHY.label, staff: who(), at: stamp(new Date()) }, '登録しています', function (err, d) {
      stSending = false; $('hbStSend').disabled = false; $('hbStSt').textContent = '';
      if (err || !d || !d.ok) { popup('登録できませんでした：' + (err || (d && d.reason) || '不明')); return; }
      $('hbMenuMsg').innerHTML = '✅ 在庫調整を登録しました　' + esc(P.name) + '　' + stPlaceWord() + ' ' +
        (ST_DIR === '+' ? '＋' : '−') + n + U + '（' + esc(ST_WHY.label) + '）';
      for (var m in LCACHE) delete LCACHE[m];   
      $('hbMenuMsg').style.display = '';
      hist = []; show('hbMenu', true);
    }, '登録が終わったら自動で画面が切り替わりますので、少し待っててくださいね🥺');
  });

  var HNPRE = '', HNDIG = '', HQ = '', HSEND = false, HNAME = '';
  function holdOpen() {
    $('hbHoldTop').innerHTML = '確認しています…'; $('hbHoldRows').innerHTML = '';
    show('hbHold');
    ask({ kind: 'hold_list', product: P.id }, null, function (err, d) {
      if (err || !d || !d.ok) { $('hbHoldTop').innerHTML = '読み込めませんでした🙇'; return; }
      var hs = d.holds || { total: 0, list: [] }, sh = d.shop;
      $('hbHoldTop').innerHTML = '🔖 取り置き　<b>' + hs.total + '</b>' + U +
        (sh ? '<small>お店の在庫　全部で' + sh.left + U + '（<span style="white-space:nowrap">取り置きを除くと' + sh.free + U + '</span>）</small>' : '');
      var h = '';
      for (var i = 0; i < hs.list.length; i++) {
        var x = hs.list[i];   
        HPLAN[x[1]] = x[8] || '';
        h += '<div class="hbhold"><div class="t">' + esc(x[1]) + ' ' + esc(x[2]) + '<br><b>残り' + x[4] + U + '</b>' +
          (x[4] !== x[3] ? ' <small style="display:inline">（' + x[3] + U + 'のうち）</small>' : '') +
          '<span class="pl' + (x[8] ? '' : ' no') + '">🗓 受け取り予定：' + esc(x[8] || '未定') + '</span>' +
          '<span class="pl">📅 次回のご予約：' + esc(x[7] ? holdDay(x[7]) : 'なし') + '</span>' +
          '<small>' + esc(String(x[5]).slice(5).replace('-', '/')) + ' 登録' + (x[6] ? '　📝' + esc(x[6]) : '') + '</small></div>' +
          '<div class="bt"><button type="button" class="pn" data-p="' + esc(x[1]) + '" data-n="' + esc(x[2]) + '">予定</button>' +
          '<button type="button" data-f="' + esc(x[1]) + '" data-n="' + esc(x[2]) + '">取り消し</button></div></div>';
      }
      $('hbHoldRows').innerHTML = h || '<div class="hbempty">取り置きはありません</div>';
    });
  }
  $on('hbGoHold', 'click', function () { clearMsg(); holdOpen(); });
  var HPLAN = {};
  function holdDay(v) {   
    var m = /^(\d{4})-(\d{2})-(\d{2})\s*(.*)$/.exec(String(v)); if (!m) return v;
    var w = '日月火水木金土'.charAt(new Date(+m[1], +m[2] - 1, +m[3]).getDay());
    return (+m[2]) + '/' + (+m[3]) + '（' + w + '）' + (m[4] ? ' ' + m[4] : '');
  }
  $('hbHoldRows').addEventListener('click', function (e) {
    var pb = e.target.closest('button[data-p]');
    if (pb) {   
      var pf = pb.getAttribute('data-p'), pn = pb.getAttribute('data-n');
      var mk = szPopup_('<div>' + esc(pf + ' ' + pn) + '<br>受け取り予定を入力してください😊</div>' +
        '<input type="text" class="hbplanin" maxlength="80" placeholder="例：1/9のご来店時・1/6以降に郵送">',
        { isHtml: true, icon: '🗓', cancel: true, yesLabel: '保存する', onYes: function () {
          var v = String(inp.value || '').trim();
          if (v === (HPLAN[pf] || '')) return;
          ask({ kind: 'hold_plan', product: P.id, fnum: pf, plan: v, staff: who() }, '保存しています', function (err, d) {
            if (err || !d || !d.ok) { popup('保存できませんでした：' + (err || (d && d.reason) || '不明')); return; }
            holdOpen();
          });
        } });
      var inp = mk.querySelector('.hbplanin'); inp.value = HPLAN[pf] || ''; try { inp.focus(); } catch (e3) {}
      return;
    }
    var b = e.target.closest('button[data-f]'); if (!b) return;
    var f = b.getAttribute('data-f'), n = b.getAttribute('data-n');
    var go = function () {
      ask({ kind: 'hold_cancel', product: P.id, fnum: f, staff: who() }, '取り消しています', function (err, d) {
        if (err || !d || !d.ok) { popup('取り消しできませんでした：' + (err || '不明')); return; }
        holdOpen();
      });
    };
    var q = f + ' ' + n + 'の取り置きを取り消しますか？😊';
    szPopup_(q, { cancel: true, onYes: go });
  });
  function hNumDraw() {
    $('hbHNumBox').innerHTML = (HNPRE || HNDIG) ? esc(HNPRE + HNDIG) : '<span class="ph">お客様番号を入力してください😊</span>';
    var sg = $('hbHNumSeg').querySelectorAll('button');
    for (var j = 0; j < sg.length; j++) sg[j].className = (sg[j].getAttribute('data-v') === HNPRE) ? 'on' : '';
    szName_.show($('hbHNumName'), (HNPRE && HNDIG) ? HNPRE + HNDIG : '');
  }
  function hQDraw() {
    $('hbHQBox').innerHTML = HQ ? esc(HQ) + '<span class="u">' + U + '</span>' : '<span class="ph">数字を入力してください😊</span>';
  }
  function padKey(e, cb) {
    var b = e.target.closest('button'); if (!b) return;
    cb(b.getAttribute('data-k') || b.textContent);
  }
  function digits(v, k) {
    if (k === 'clr') return '';
    if (k === 'del') return v.slice(0, -1);
    if (/^[0-9]$/.test(k) && v.length < 4) return (v === '0') ? k : v + k;
    return v;
  }
  $('hbHoldAdd').addEventListener('click', function () { HNPRE = ''; HNDIG = ''; HNAME = ''; hNumDraw(); show('hbHoldNum'); });
  $('hbHNumSeg').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    HNPRE = b.getAttribute('data-v'); hNumDraw();
  });
  $('hbHNumPad').addEventListener('click', function (e) { padKey(e, function (k) { HNDIG = digits(HNDIG, k); hNumDraw(); }); });
  $('hbHNumGo').addEventListener('click', function () {
    if (!HNPRE) { popup('F か M を選択してください😊'); return; }
    if (!HNDIG) { popup('お客様番号を入力してください😊'); return; }
    ask({ kind: 'lookup', fnum: HNPRE + HNDIG, product: P.id }, '検索しています', function (err, d) {
      if (err || !d) { popup('検索できませんでした：' + (err || '不明')); return; }
      if (!d.ok) { popup(d.reason || 'お客様が見つかりません🙇'); return; }
      HNAME = d.name || ''; HQ = '';
      $('hbHQName').textContent = d.fnum + ' ' + HNAME;
      hQDraw(); show('hbHoldQty');
    });
  });
  $('hbHQPad').addEventListener('click', function (e) { padKey(e, function (k) { HQ = digits(HQ, k); hQDraw(); }); });
  $('hbHQGo').addEventListener('click', function () {
    var n = parseInt(HQ || '0', 10);
    if (!n) { popup(UN + 'を入力してください😊（1以上）'); return; }
    var rows = [['お客様', HNPRE + HNDIG + ' ' + HNAME], ['品物', P.stockItem], ['取り置き', n + ' ' + U], ['入力する人', who()]], h = '';
    for (var i = 0; i < rows.length; i++) h += '<div><b>' + esc(rows[i][0]) + '</b><span>' + esc(rows[i][1]) + '</span></div>';
    $('hbHCRows').innerHTML = h; $('hbHCSend').disabled = false;
    show('hbHoldConf');
  });
  $('hbHCSend').addEventListener('click', function () {
    if (HSEND) return;
    HSEND = true; $('hbHCSend').disabled = true;
    var n = parseInt(HQ, 10);
    ask({ kind: 'hold', product: P.id, fnum: HNPRE + HNDIG, name: HNAME, qty: n, staff: who(), at: stamp(new Date()) },
      '登録しています', function (err, d) {
        HSEND = false; $('hbHCSend').disabled = false;
        if (err || !d || !d.ok) { popup('登録できませんでした：' + (err || '不明')); return; }
        $('hbMenuMsg').innerHTML = '✅ 取り置きを登録しました　' + esc(d.fnum + ' ' + (d.name || '')) + '　' + n + U;
        $('hbMenuMsg').style.display = '';
        for (var m in LCACHE) delete LCACHE[m];
        hist = []; show('hbMenu', true);
      }, '登録が終わったら自動で画面が切り替わりますので、少し待っててくださいね🥺');
  });

  function drawDate() {
    $('hbDateBox').textContent = jpDate(S.date);
    var t = dayBack(0), y = dayBack(1), o = dayBack(2);
    $('hbToday0').className = (S.date === t) ? 'on' : '';
    $('hbYest').className = (S.date === y) ? 'on' : '';
    $('hbOto').className = (S.date === o) ? 'on' : '';
    $('hbCalBtn').className = 'hbcal' + ((S.date !== t && S.date !== y && S.date !== o) ? ' on' : '');
    $('hbCal').value = S.date;
    $('hbDateHead').textContent = S.editId ? '✏️ 販売日の修正' : (S.country === 'JP' ? '🇯🇵 日本販売入力' : '🇹🇼 台湾販売入力');
    $('hbDateGo').textContent = S.editId ? 'この日にする' : 'この日で次へ';
  }
  function openDate() { drawDate(); show('hbDate'); }
  function dayBack(n) { var t = new Date(); return ymd(new Date(t.getFullYear(), t.getMonth(), t.getDate() - n)); }
  $('hbToday0').addEventListener('click', function () { S.date = dayBack(0); drawDate(); });
  $('hbYest').addEventListener('click', function () { S.date = dayBack(1); drawDate(); });
  $('hbOto').addEventListener('click', function () { S.date = dayBack(2); drawDate(); });
  function calPicked() {
    var v = this.value;
    if (!v) { S.date = dayBack(0); drawDate(); return; }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || v === S.date) return;
    S.date = v; drawDate();
  }
  ['input', 'change', 'blur'].forEach(function (ev) { $('hbCal').addEventListener(ev, calPicked); });
  $('hbCal').addEventListener('click', function () { try { if (this.showPicker) this.showPicker(); } catch (e) {} });
  $('hbDateGo').addEventListener('click', function () {
    if (S.editId) { backToEdit(); return; }
    $('hbTodayBtnTx').textContent = dayWord() + '予約のお客様';
    show(S.country === 'JP' ? 'hbJKind' : 'hbTKind');
  });

  $('hbJNewBtn').addEventListener('click', function () { S.kind = 'new'; S.sei = ''; S.mei = ''; S.yomi = ''; $('hbSei').value = ''; show('hbJNew'); });
  $('hbJRepBtn').addEventListener('click', function () { S.kind = 'repeat'; show('hbKana'); });
  $('hbJNewGo').addEventListener('click', function () {
    S.sei = $('hbSei').value.replace(/\s+/g, ' ').trim(); S.mei = '';
    if (!S.sei) { popup('お名前を入力してください😊'); return; }
    S.yomi = ''; openQty();
  });

  $('hbKanaGrid').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var k = b.getAttribute('data-k'); if (!k) return;
    ask({ kind: 'cands', product: P.id, head: k }, '過去の購入者を検索しています', function (err, d) {
      if (err || !d || !d.ok) { popup('さがせませんでした：' + (err || (d && d.reason) || '不明')); return; }
      drawCands(k, d.list || []);
    });
  });
  function drawCands(k, list) {
    $('hbCandHead').textContent = '「' + k + '」の お客様';
    var h = '';
    for (var i = 0; i < list.length; i++) {
      var x = list[i], ld = String(x.last || '').split('-');
      h += '<button type="button" data-i="' + i + '"><span>' + esc((x.sei + ' ' + x.mei).trim()) + ' 様</span>' +
        '<span class="s">' + x.n + '回・最後 ' + (ld.length === 3 ? (+ld[1]) + '/' + (+ld[2]) : '') + '</span></button>';
    }
    $('hbCandRows').innerHTML = h;
    $('hbCandRows').style.display = list.length ? '' : 'none';
    $('hbCandNone').style.display = list.length ? 'none' : '';
    $('hbCandRows').onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var x = list[parseInt(b.getAttribute('data-i'), 10)];
      S.sei = x.sei; S.mei = x.mei; S.yomi = x.yomi || k; S.prevN = x.n || 0; S.prevQ = x.q || 0; openQty();
    };
    show('hbCands');
  }
  $('hbCandNew').addEventListener('click', function () { $('hbJNewBtn').click(); });

  var TODAY = null, DAYS = {};
  function isToday() { return S.date === ymd(new Date()); }
  function dayWord() { var p = S.date.split('-'); return isToday() ? '本日' : (+p[1]) + '月' + (+p[2]) + '日の'; }
  function ours(list) {
    var seen = {}, out = [];
    for (var i = 0; i < list.length; i++) {
      var x = list[i];
      if (typeof SG !== 'undefined' && SG.nameOfMark && !SG.nameOfMark(x.mark)) continue;
      if (!x.fnum || seen[x.fnum]) continue;
      seen[x.fnum] = 1; out.push(x);
    }
    return out;
  }
  $('hbTodayBtn').addEventListener('click', function () {
    S.kind = 'today';
    var d = S.date;
    if (DAYS[d]) { TODAY = DAYS[d]; drawToday(); return; }
    if (!isToday()) {
      ask({ kind: 'day', date: d }, dayWord() + '予約を読んでいます', function (err, r) {
        if (err || !r || !r.ok) { popup('予約を読み込めませんでした：' + (err || '不明')); return; }
        DAYS[d] = TODAY = ours(r.list || []); drawToday();
      }, '少し待っててくださいね🥺');
      return;
    }
    if (typeof szOvShow_ === 'function') szOvShow_(szBusyHtml_('本日の予約を読んでいます', '少し待っててくださいね🥺'), '#2C7A99');
    var n = '__hbev' + Date.now();
    var fin = function (p) {
      try { delete window[n]; } catch (e) {}
      if (typeof szOvHide_ === 'function') szOvHide_();
      if (!p || p.error || !p.events) { popup('本日の予約を読み込めませんでした。通信環境をご確認くださいませ🙇'); return; }
      var day = p.date_from || ymd(new Date()), out = [];
      for (var i = 0; i < p.events.length; i++) {
        var e = p.events[i]; if (e.date !== day) continue;
        out.push({ fnum: (typeof codeOf === 'function') ? codeOf(e.title || '') : '',
                   name: (typeof customerLine === 'function') ? (customerLine(e.note || '').name || '') : '',
                   mark: (typeof staffOf === 'function') ? (staffOf(e.title || '') || '') : '',
                   st: e.start_time || '', ms: e.start_at_ms || 0 });
      }
      out.sort(function (a, b) { return a.ms - b.ms; });
      DAYS[d] = TODAY = ours(out); drawToday();
    };
    window[n] = fin;
    var s = document.createElement('script');
    s.src = C.exec + '?action=data&name=events.json&callback=' + n + '&cb=' + Date.now();
    s.onerror = function () { fin({ error: 'net' }); };
    document.body.appendChild(s);
  });
  function drawToday() {
    var h = '';
    for (var i = 0; i < TODAY.length; i++) {
      var x = TODAY[i];
      h += '<button type="button" data-i="' + i + '"><span class="mk">' + esc(x.mark || '') + '</span>' +
        '<span class="nm">' + esc(x.name || 'お名前なし') + '</span>' +
        '<span class="s">' + esc(x.st) + '<br>' + esc(x.fnum) + '</span></button>';
    }
    $('hbTodayRows').innerHTML = h;
    $('hbTodayRows').style.display = TODAY.length ? '' : 'none';
    $('hbTodayNone').style.display = TODAY.length ? 'none' : '';
    $('hbTodayNone').textContent = dayWord().replace(/の$/, '') + 'の予約はありません';
    $('hbTodayHead').textContent = dayWord() + (isToday() ? '予約' : '予約') + 'のお客様';
    show('hbToday');
  }
  $('hbTodayRows').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var x = TODAY[parseInt(b.getAttribute('data-i'), 10)];
    S.fnum = x.fnum; S.name = x.name; openQty();
  });
  var NPRE = '', NDIG = '';
  function numDraw() {
    $('hbNumBox').innerHTML = (NPRE || NDIG) ? esc(NPRE + NDIG) : '<span class="ph">お客様番号を入力してください😊</span>';
    var sg = $('hbNumSeg').querySelectorAll('button');
    for (var j = 0; j < sg.length; j++) sg[j].className = (sg[j].getAttribute('data-v') === NPRE) ? 'on' : '';
    szName_.show($('hbNumName'), (NPRE && NDIG) ? NPRE + NDIG : '');   
  }
  $('hbNumBtn').addEventListener('click', function () { S.kind = 'number'; NPRE = ''; NDIG = ''; numDraw(); show('hbNum'); });
  $on('hbShopBtn', 'click', function () {
    S.kind = 'shopee'; S.fnum = ''; S.name = ''; S.pay = ''; $('hbShopName').value = ''; show('hbShop');
  });
  $('hbShopGo').addEventListener('click', function () {
    S.name = $('hbShopName').value.replace(/\s+/g, ' ').trim();
    if (!S.name) { popup('お名前を入力してください😊'); return; }
    S.fnum = ''; S.pay = '蝦皮'; openQty();
  });
  $('hbOutBtn').addEventListener('click', function () {
    S.kind = 'outside'; S.fnum = ''; S.name = ''; S.pay = ''; $('hbOutName').value = ''; show('hbOut');
  });
  $('hbOutGo').addEventListener('click', function () {
    S.name = $('hbOutName').value.replace(/\s+/g, ' ').trim();
    if (!S.name) { popup('お名前を入力してください😊'); return; }
    S.fnum = ''; openQty();
  });
  var segs = $('hbNumSeg').querySelectorAll('button');
  for (var s0 = 0; s0 < segs.length; s0++) segs[s0].addEventListener('click', function () {
    NPRE = this.getAttribute('data-v'); numDraw();
  });
  $('hbNumPad').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var k = b.getAttribute('data-k') || b.textContent;
    if (k === 'clr') NDIG = ''; else if (k === 'del') NDIG = NDIG.slice(0, -1);
    else if (/^[0-9]$/.test(k) && NDIG.length < 4) NDIG += k;
    numDraw();
  });
  $('hbNumGo').addEventListener('click', function () {
    if (!NPRE) { popup('F（女性）か M（男性）を押してください😊'); return; }
    if (!NDIG) { popup('お客様番号を入力してください😊'); return; }
    ask({ kind: 'lookup', fnum: NPRE + NDIG }, 'お客様を検索しています', function (err, d) {
      if (err) { popup('さがせませんでした：' + err); return; }
      if (!d || !d.ok) { popup((d && d.reason) || 'お客様が見つかりません'); return; }
      S.fnum = d.fnum; S.name = d.name; openQty();
    });
  });

  var CNT = {};
  function counter(sec, key, noneLabel, next) {
    var btns = $(sec + 'Btns'), more = $(sec + 'More'), pad = $(sec + 'Pad'), go = $(sec + 'Go'), dig = '';
    function isMore() { return more.style.display !== 'none'; }
    function draw() {
      var mb = btns.querySelector('[data-q="more"]'); if (!mb) return;
      btns.className = 'hbqty' + (isMore() ? ' more' : '');
      mb.className = 'wide' + (isMore() ? ' on' : '');
      mb.innerHTML = !isMore() ? '10' + U + '以上（数字で入力）' : (dig ? '<span class="qn">' + esc(dig) + '</span> ' + U : '数字ボタンで' + UN + 'を入力してください😊');
    }
    function open() {
      var v = S[key], h = noneLabel ? '<button type="button" class="wide none' + (v === 0 && S[key + 'Set'] ? ' on' : '') + '" data-q="0">' + noneLabel + '</button>' : '';
      for (var i = 1; i <= 10; i++) h += '<button type="button" data-q="' + i + '"' + (v === i ? ' class="on"' : '') + '>' + i + '</button>';
      h += '<button type="button" class="wide" data-q="more">10' + U + '以上（数字で入力）</button>';
      btns.innerHTML = h;
      dig = v > 10 ? String(v) : '';
      more.style.display = v > 10 ? '' : 'none';
      draw(); show(sec);
    }
    function closeMore() { more.style.display = 'none'; dig = ''; draw(); }
    btns.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var q = b.getAttribute('data-q');
      if (q === 'more') { if (!isMore()) { more.style.display = ''; dig = ''; draw(); } return; }
      S[key] = parseInt(q, 10); S[key + 'Set'] = true; next();
    });
    pad.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var k = b.getAttribute('data-k') || b.textContent;
      if (k === 'clr') dig = ''; else if (k === 'del') dig = dig.slice(0, -1);
      else if (/^[0-9]$/.test(k) && dig.length < 3) dig = (dig === '0') ? k : dig + k;
      draw();
    });
    go.addEventListener('click', function () {
      if (dig === '') { popup(UN + 'を入力してください😊 （無い時は 0）'); return; }
      var q = parseInt(dig, 10);
      S[key] = q; S[key + 'Set'] = true; next();
    });
    CNT[sec] = { open: open, isMore: isMore, closeMore: closeMore, pad: sec + 'Pad', go: sec + 'Go' };
    return CNT[sec];
  }
  var QTY = counter('hbQty', 'qty', '販売は0' + U + '<small class="hbnone2">（プレゼントのみの場合はここを押す）</small>', function () { if (S.editId) { backToEdit(); return; } GIFT.open(); });
  var GIFT = counter('hbGift', 'gift', 'なし', function () {
    if (S.editId) { backToEdit(); return; }
    if (S.country === 'JP') { openPlace(); return; }
    afterPlace();
  });
  function afterPlace() {
    if (S.qty === 0) { S.amount = 0; S.pay = ''; $('hbNoteIn').value = S.note || ''; show('hbNote'); return; }
    openAmt();
  }
  var PLACE_TX = { home: '🍅 Tomato自宅の在庫', shop: '🏪 お店の在庫' };
  function placeDraw() {
    var d = LASTSTK || {}, n = S.qty + S.gift, bs = $('hbPlaceBtns').querySelectorAll('button');
    var tx = function (x) { return x ? '残り ' + x.left + U + (!S.editId && n > x.left ? '（足りません）' : '') : ''; };
    $('hbPlHome').textContent = tx(d.home); $('hbPlShop').textContent = tx(d.shop);
    for (var i = 0; i < bs.length; i++) bs[i].className = 'hbbig' + (S.place === bs[i].getAttribute('data-pl') ? ' on' : '');
  }
  function openPlace() {
    placeDraw(); show('hbPlace');
    ask({ kind: 'stocknow', product: P.id }, null, function (err, d) { if (!err && d) { LASTSTK = d; if (cur === 'hbPlace') placeDraw(); } });
  }
  $('hbPlaceBtns').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-pl]'); if (!b) return;
    var pl = b.getAttribute('data-pl'), x = (LASTSTK || {})[pl], n = S.qty + S.gift;
    var go = function () { S.place = pl; if (S.editId) { backToEdit(); return; } afterPlace(); };
    if (!S.editId && x && n > x.left) {
      szPopup_(PLACE_TX[pl] + 'は残り' + x.left + U + 'です。\nこのまま登録すると残りがマイナスになります。この在庫でよろしいでしょうか？😊',
        { cancel: true, icon: '📦', yesLabel: 'この在庫にする', onYes: go });
      return;
    }
    go();
  });
  var PAYS = { TW: ['LinePay', '街口', '現金', '振込'], JP: ['現金', '振込'] };
  function openPay() {
    var list = PAYS[S.country] || [], h = '';
    for (var i = 0; i < list.length; i++) h += '<button type="button" class="hbbig' + (S.pay === list[i] ? ' on' : '') + '" data-p="' + esc(list[i]) + '">' + esc(list[i]) + '</button>';
    $('hbPayBtns').innerHTML = h; show('hbPay');
  }
  $('hbPayBtns').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    S.pay = b.getAttribute('data-p');
    if (S.editId) { backToEdit(); return; }
    $('hbNoteIn').value = S.note || ''; show('hbNote');
  });
  function openQty() {
    if (S.editId) { backToEdit(); return; }   
    if (useSet()) { openSet(); return; }
    QTY.open();
  }
  function openSet() {
    var h = '';
    for (var i = 0; i < SETS.length; i++) {
      var d = SETS[i], on = !!S.pick[d.k];
      h += '<button type="button" class="hbpick' + (on ? ' on' : '') + '" data-k="' + d.k + '"><span class="ck">' + (on ? '✓' : '') + '</span>' +
        '<span>' + d.icon + ' ' + esc(d.nm) + '<small>' + esc(d.sub) + '</small></span></button>';
    }
    $('hbSetBtns').innerHTML = h; show('hbSet');
  }
  $('hbSetBtns').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-k]'); if (!b) return;
    var k = b.getAttribute('data-k'); S.pick[k] = !S.pick[k];
    var on = S.pick[k]; b.className = 'hbpick' + (on ? ' on' : ''); b.querySelector('.ck').textContent = on ? '✓' : '';
  });
  $('hbSetGo').addEventListener('click', function () {
    var any = false;
    for (var i = 0; i < SETS.length; i++) {
      var k = SETS[i].k;
      if (S.pick[k]) { any = true; if ((k !== 'gift' || !GK) && !S.cnt[k]) S.cnt[k] = 1; } else S.cnt[k] = 0;   
    }
    if (!GK) { S.cnt.mini = 0; S.gk = {}; }   
    else if (!S.pick.gift) { S.cnt.mini = 0; S.gk = {}; }   
    else if (S.editId) { S.gk = { gift: true }; if (!S.cnt.gift) S.cnt.gift = 1; }   
    if (!any) { popup('当てはまる物を1つ以上選択してください😊'); return; }
    openSetCnt();
  });
  function openSetCnt() { drawSetRows(); show('hbSetCnt'); }
  function cntRow(k) {
    return '<div class="row"><button type="button" data-k="' + k + '" data-d="-1">−</button><b id="hbSc_' + k + '"></b>' +
      '<button type="button" data-k="' + k + '" data-d="1">＋</button></div>';
  }
  function drawSetRows() {
    var h = '';
    for (var i = 0; i < SETS.length; i++) {
      var d = SETS[i]; if (!S.pick[d.k]) continue;
      if (d.k === 'gift' && GK) {   
        h += '<div class="hbsc gf"><div class="lb">' + d.icon + ' ' + esc(d.nm) + '<small>' + (S.editId ? 'フルボトル（40ml）' : 'どちらをあげましたか？（両方も可）') + '</small></div>' +
          (S.editId ? '' : no31GiftBtns_(S.gk));   
        for (var j = 0; j < NO31_GIFT_KINDS_.length; j++) {
          var g = NO31_GIFT_KINDS_[j];
          if (S.gk[g.k] && !(S.editId && g.k === 'mini')) h += '<div class="n31sub">' + g.long + ' 何本？</div>' + cntRow(g.k);
        }
        h += '</div>';
        continue;
      }
      h += '<div class="hbsc"><div class="lb">' + d.icon + ' ' + esc(d.nm) + '<small>' + esc(d.ask) + '</small></div>' + cntRow(d.k) + '</div>';
    }
    $('hbSetRows').innerHTML = h; drawSetCnt();
  }
  function drawSetCnt() {
    for (var i = 0; i < SETS.length; i++) {
      var d = SETS[i], el = $('hbSc_' + d.k); if (el) el.textContent = (S.cnt[d.k] || 0) + ' ' + d.u;
    }
    var em = $('hbSc_mini'); if (em) em.textContent = (S.cnt.mini || 0) + ' 本';
    var x = no31SetsCalc_(S.cnt, SETS);
    $('hbSetTot').textContent = '合計 販売' + x.qty + U + '（' + giftTx(x.gift, x.mini) + '）';
  }
  $('hbSetRows').addEventListener('click', function (e) {
    var gb = e.target.closest('button[data-gk]');
    if (gb) {   
      var gk = gb.getAttribute('data-gk'); S.gk[gk] = !S.gk[gk];
      S.cnt[gk] = S.gk[gk] ? (S.cnt[gk] || 1) : 0;
      drawSetRows(); return;
    }
    var b = e.target.closest('button[data-k]'); if (!b) return;
    var k = b.getAttribute('data-k');
    S.cnt[k] = Math.max(1, Math.min(99, (S.cnt[k] || 0) + (+b.getAttribute('data-d'))));   
    drawSetCnt();
  });
  $('hbSetCntGo').addEventListener('click', function () {
    if (GK && S.pick.gift && !S.cnt.gift && !S.cnt.mini) { popup('プレゼントは「フルボトル」か「ミニボトル」を選択してください😊'); return; }
    var x = no31SetsCalc_(S.cnt, SETS);
    S.qty = x.qty; S.gift = x.gift; S.mini = x.mini; S.sets = x.sets; S.mix = mixText(); S.qtySet = S.giftSet = true;
    S.amount = x.qty ? x.amount : (S.editId ? '' : 0);
    if (!x.qty) S.pay = '';
    if (S.editId) { backToEdit(); return; }
    if (!x.qty) { $('hbNoteIn').value = S.note || ''; show('hbNote'); return; }
    openAmt();
  });

  var ADIG = '';
  function openAmt() {
    ADIG = (S.amount === '' ? '' : String(S.amount));
    $('hbAmtHead').textContent = '合計販売金額';
    aDraw(); show('hbAmt');
  }
  function aDraw() { $('hbAmtBox').innerHTML = ADIG ? esc(yen(ADIG)) + '<span class="u">' + unit() + '</span>' : '<span class="ph">金額を入力してください😊</span>'; }
  $('hbAmtPad').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var k = b.getAttribute('data-k') || b.textContent;
    if (k === 'clr') ADIG = ''; else if (k === 'del') ADIG = ADIG.slice(0, -1);
    else if (/^[0-9]$/.test(k) && ADIG.length < 8) ADIG = (ADIG === '0') ? k : ADIG + k;
    aDraw();
  });
  $('hbAmtGo').addEventListener('click', function () {
    if (ADIG === '') { popup('金額を入力してください😊'); return; }
    S.amount = parseInt(ADIG, 10);
    if (S.editId) { backToEdit(); return; }
    if (S.kind === 'shopee') { S.pay = '蝦皮'; $('hbNoteIn').value = S.note || ''; show('hbNote'); return; }   
    openPay();
  });

  document.addEventListener('keydown', function (e) {
    var pad = cur === 'hbNum' ? 'hbNumPad' : cur === 'hbAmt' ? 'hbAmtPad' : cur === 'hbHoldNum' ? 'hbHNumPad' : cur === 'hbHoldQty' ? 'hbHQPad' :
      (CNT[cur] && CNT[cur].isMore()) ? CNT[cur].pad : '';
    if (!pad) return;
    var go = cur === 'hbNum' ? 'hbNumGo' : cur === 'hbAmt' ? 'hbAmtGo' : cur === 'hbHoldNum' ? 'hbHNumGo' : cur === 'hbHoldQty' ? 'hbHQGo' : CNT[cur].go;
    var hit = function (k) { var bs = $(pad).querySelectorAll('button'); for (var i = 0; i < bs.length; i++) if ((bs[i].getAttribute('data-k') || bs[i].textContent) === k) { bs[i].click(); return; } };
    if (/^[0-9]$/.test(e.key)) { hit(e.key); e.preventDefault(); }
    else if (e.key === 'Backspace') { hit('del'); e.preventDefault(); }
    else if (e.key === 'Enter') { $(go).click(); e.preventDefault(); }
  });

  $('hbNoteGo').addEventListener('click', function () {
    S.note = $('hbNoteIn').value.trim();
    if (S.editId) { backToEdit(); return; }
    var rows = [['販売', S.country === 'JP' ? '🇯🇵 日本' : '🇹🇼 台湾'], ['販売日', jpDate(S.date)],
      ['お客様', (S.country === 'JP' && !S.editId ? (S.kind === 'new' ? '【新規】' : '【🔁' + ((S.prevN || 0) + 1) + '回 計' + ((S.prevQ || 0) + S.qty) + U + '】') : '') + custText()],
      ['販売' + UN, S.qty + ' ' + U], ['プレゼント', S.gift ? S.gift + ' ' + U : 'なし']];
    if (useSet()) { rows.splice(3, 0, ['中身', mixText('\n')]); rows[5][1] = giftWords(S.gift, S.mini); }   
    if (S.country === 'JP') rows.push(['使った在庫', PLACE_TX[S.place] || '']);
    if (S.qty === 0) rows.push(['お支払い', 'なし（プレゼントだけ）']);
    else rows.push(['販売金額', yen(S.amount) + ' ' + unit()], ['支払方法', S.pay]);
    rows.push(['備考', S.note || '（なし）']);
    var h = '';
    for (var i = 0; i < rows.length; i++) h += '<div><b>' + esc(rows[i][0]) + '</b><span>' + esc(rows[i][1]) + '</span></div>';
    $('hbConfRows').innerHTML = h; $('hbSt').textContent = ''; $('hbSend').disabled = false;
    $('hbConfQ').textContent = S.editId ? '以上の内容で修正しますか？😊' : '以上の内容で登録しますか？😊';
    $('hbSend').textContent = S.editId ? '修正する' : '登録する';
    show('hbConf');
  });

  var sending = false;
  function editDone(msg) {
    var m = S.editMonth || thisMonth();
    delete LCACHE[m]; delete LCACHE[S.date.slice(0, 7)]; delete LCACHE[(S.orig && S.orig.date || S.date).slice(0, 7)]; delete LCACHE.ALL;
    openList(LC, m); hist = ['hbMenu'];   
    popup(msg);
  }
  function cancelRecord() {
    if (sending || !S.editId) return;
    szPopup_('この記録を削除しますか？😊\n' + jpDate(S.date) + '　' + custText() + '　' + S.qty + U + (S.gift ? '（🎁' + S.gift + U + '）' : ''),
      { cancel: true, icon: '🗑️', yesLabel: '削除する', onYes: function () {
        sending = true;
        ask({ kind: 'cancel', product: P.id, rid: S.editId, staff: who() }, '削除しています', function (err, d) {
          sending = false;
          if (err || !d || !d.ok) { S.editId = null; popup('削除できませんでした：' + (err || (d && d.reason) || '不明')); return; }
          editDone('✅ 削除しました');
        });
      } });
  }
  $('hbSend').addEventListener('click', function () {
    if (sending) return;
    if (S.editId) {
      sending = true; $('hbSend').disabled = true; $('hbSt').textContent = '修正しています…';
      ask({ kind: 'edit', product: P.id, rid: S.editId, qty: S.qty, gift: S.gift, amount: S.qty ? S.amount : 0, pay: S.pay, note: S.note, staff: who(),
            place: S.country === 'JP' ? S.place : '', sets: useSet() ? S.sets : '' },
        '修正しています', function (err, d) {
          sending = false; $('hbSend').disabled = false; $('hbSt').textContent = '';
          if (err || !d || !d.ok) { popup('修正できませんでした：' + (err || (d && d.reason) || '不明')); return; }
          editDone('✅ 修正しました');
        });
      return;
    }
    sending = true; $('hbSend').disabled = true; $('hbSt').textContent = '登録しています…';
    ask({ kind: 'save', product: P.id, country: S.country, date: S.date, cust_kind: S.kind, sei: S.sei, mei: S.mei, yomi: S.yomi,
          fnum: S.fnum, name: S.name, qty: S.qty, gift: S.gift, pay: S.pay, amount: S.amount, note: S.note, staff: who(), at: stamp(new Date()),
          place: S.country === 'JP' ? S.place : '', sets: useSet() ? S.sets : '', mini: useSet() && GK ? S.mini : 0 },
      '登録しています', function (err, d) {
        sending = false; $('hbSend').disabled = false; $('hbSt').textContent = '';
        if (err || !d || !d.ok) { popup('登録できませんでした：' + (err || (d && d.reason) || '不明')); return; }
        $('hbMenuMsg').innerHTML = '✅ 登録しました　' + esc(custText()) + '　' + S.qty + U + (S.gift ? '（🎁' + S.gift + U + '）' : '') + (S.mini ? '（ミニ' + S.mini + '本）' : '') + '　' + esc(yen(S.amount)) + unit();
        $('hbMenuMsg').style.display = '';
        hist = []; show('hbMenu', true);
        delete LCACHE[S.date.slice(0, 7)]; delete LCACHE.ALL; prefetch(thisMonth());   
      }, '登録が終わったら自動で画面が切り替わりますので、少し待っててくださいね🥺');   
  });

  var LC = 'TW', LM = '', LMM = '', LCACHE = {}, LWAIT = {};
  var SRC = { shop: true, shopee: true };   
  function thisMonth() { return ymd(new Date()).slice(0, 7); }
  function shiftMonth(m, d) { var p = m.split('-'), x = new Date(+p[0], +p[1] - 1 + d, 1); return x.getFullYear() + '-' + two(x.getMonth() + 1); }
  function prefetch(month, cb) {
    if (!CANLIST) return;   
    if (LWAIT[month]) { if (cb) LWAIT[month].push(cb); return; }
    LWAIT[month] = cb ? [cb] : [];
    jsonp({ action: 'submit', key: C.key, op: 'hanbai',
            who: window.__SZ_WHO_ || '', role: window.__SZ_ROLE_ || '', device: window.__SZ_DEVICE_ || '',
            fields: JSON.stringify({ kind: 'list', product: P.id, month: month }) },
      function (r) {
        var fin = function (err, d) {
          var w = LWAIT[month] || []; delete LWAIT[month];
          if (!err && d && d.ok) LCACHE[month] = d;
          for (var i = 0; i < w.length; i++) w[i](err, d);
          if (cur === 'hbList' && LM === month && LCACHE[month]) drawList();
        };
        if (!r || !r.ok || !r.id) { fin((r && r.error) || '通信に失敗しました'); return; }
        var n = 0, max = (typeof LIMITS !== 'undefined') ? LIMITS.tries('hanbai', 800) : 200;
        var poll = function () {
          n++; if (n > max) { fin('時間切れです。もう一度試してもらえると嬉しいです🙇'); return; }
          jsonp({ action: 'status', key: C.key, id: r.id }, function (x) {
            if (!x || !x.ok) { fin((x && x.error) || '通信に失敗しました'); return; }
            if (x.status === 'pending' || x.status === 'running' || x.status === 'queued' || x.status === '') { setTimeout(poll, 800); return; }
            if (x.status !== 'done') { fin(x.result || 'エラーが発生しました'); return; }
            var d = null; try { d = JSON.parse(x.result || '{}'); } catch (e) {}
            fin(null, d || {});
          });
        };
        setTimeout(poll, 900);
      });
  }
  var EH = [];
  function editable(r) {
    if (r[13] === 'book') { popup('売上帳簿から自動で記録した行です。修正・削除は売上帳簿で行ってください😊'); return false; }
    if (r[13] === 'shopee') { popup('蝦皮から自動で取り込んだ行です。ここでは修正・削除できません。'); return false; }
    if (!r[12]) { popup('画面が古いため修正できません。販売管理表を開き直してください😊'); return false; }
    return true;
  }
  function startDel(r) {
    if (!editable(r)) return;
    reset(LC);
    S.editId = r[12]; S.editMonth = LM; S.date = r[0]; S.kind = r[11]; S.fnum = r[1] || ''; S.name = r[2] || '';
    if (LC === 'JP') { S.sei = r[2] || ''; S.mei = ''; }
    S.qty = r[3]; S.gift = r[7]; S.orig = { date: S.date };
    cancelRecord();
  }
  function startEdit(r) {
    if (!editable(r)) return;
    reset(LC);
    S.editId = r[12]; S.editMonth = LM; S.date = r[0]; S.kind = r[11]; S.fnum = r[1] || ''; S.name = r[2] || '';
    if (LC === 'JP') { S.sei = r[2] || ''; S.mei = ''; }
    S.qty = r[3]; S.qtySet = true; S.gift = r[7]; S.giftSet = true; S.amount = r[3] ? r[4] : ''; S.pay = r[10] || ''; S.note = r[5] || '';
    S.staffWas = r[6] || ''; S.seller = S.staffWas;
    S.place = LC === 'JP' ? (r[14] || 'home') : '';   
    if (useSet()) {
      var sk = hanbaiSetKinds_(SETS), sn = String(r[15] || '').split(','), used = 0;
      S.cnt = newCnt();
      for (var si = 0; si < sk.length; si++) { S.cnt[sk[si].k] = +sn[si] || 0; used += S.cnt[sk[si].k] * sk[si].size; }
      if (!r[15] && GK) { var so = setOf(r, LC); if (/^3本ｷﾞﾌﾄBOX×/.test(so)) S.cnt.box = r[3] / 3; else if (/^買2送1ｾｯﾄ×/.test(so)) S.cnt.b2g1 = r[3] / 3; used = r[3]; }
      S.cnt.one = Math.max(0, r[3] - used); S.cnt.gift = r[7] || 0;
      for (var ki in S.cnt) if (ki !== 'mini') S.pick[ki] = S.cnt[ki] > 0;
      S.mini = 0; S.gk = { gift: S.cnt.gift > 0 };
      S.sets = no31SetsCalc_(S.cnt, SETS).sets; S.mix = mixText();
    }
    S.orig = { date: S.date, qty: S.qty, gift: S.gift, mini: S.mini, amount: S.amount, pay: S.pay, note: S.note, seller: S.seller, place: S.place, mix: S.mix };
    S.origCust = custText(); S.origKind = S.kind;
    EH = hist.concat([cur]);
    drawEdit(); show('hbEdit');
  }
  function backToEdit() { S.custSnap = null; $('hbWhoBack').style.display = 'none'; drawEdit(); hist = EH.slice(); show('hbEdit', true); }
  function editVal(k, v) {
    if (k === 'date') return jpDate(v);
    if (k === 'qty') return v + ' ' + U;
    if (k === 'gift') return v ? v + ' ' + U : 'なし';
    if (k === 'amount') return v === '' ? '' : yen(v) + ' ' + unit();
    if (k === 'note') return v || '（なし）';
    if (k === 'place') return PLACE_TX[v] || '';
    if (k === 'mix') return v || '（なし）';
    return v || '';
  }
  function editChanged() {
    var o = S.orig || {}, ks = ['date', 'qty', 'gift', 'mini', 'amount', 'pay', 'note', 'seller', 'place', 'mix'];
    for (var i = 0; i < ks.length; i++) if (String(S[ks[i]]) !== String(o[ks[i]])) return true;
    return custChanged();
  }
  function custChanged() { return custText() !== S.origCust || S.kind !== S.origKind;
  }
  function drawEdit() {
    if (S.qty === 0) { S.amount = ''; S.pay = ''; }
    if (S.kind !== 'shopee' && S.pay === '蝦皮') S.pay = '';   
    var o = S.orig || {}, rows = [['お客様', '', 'cust'], ['担当', '', 'seller'], ['販売日', '', 'date'],
      ['販売' + UN, '', 'qty'], ['プレゼント', '', 'gift']];
    if (useSet()) rows.splice(3, 0, ['中身', '', 'mix']);
    if (S.country === 'JP') rows.push(['使った在庫', '', 'place']);
    if (S.qty > 0) { rows.push(['販売金額', '', 'amount']); if (S.kind !== 'shopee') rows.push(['支払方法', '', 'pay']); }
    rows.push(['備考', '', 'note']);
    var h = '';
    for (var i = 0; i < rows.length; i++) {
      var k = rows[i][2], v = k === 'cust' ? custText() : k ? editVal(k, S[k]) : rows[i][1];
      var chg = k === 'cust' ? custChanged() : k && String(S[k]) !== String(o[k]);
      var ov = chg && o[k] !== '' && o[k] != null ? editVal(k, o[k]) : '';
      if (k === 'gift' && useSet()) {   
        v = giftWords(S.gift, S.mini); chg = S.gift !== o.gift || S.mini !== o.mini; ov = chg ? giftWords(o.gift, o.mini) : '';
      }
      if (k === 'seller' && !v) v = '－';
      var empty = k && (k === 'amount' || k === 'pay') && (S[k] === '' || S[k] == null);
      var ro = useSet() && (k === 'qty' || k === 'gift');
      h += '<div class="hbedrow' + (chg ? ' chg' : '') + (empty ? ' need' : '') + (ro ? ' ro' : '') + '"><b>' + esc(rows[i][0]) + '</b><span>' +
        (empty ? '未入力' : esc(v)) + (chg && k === 'cust' ? '<small>修正前：' + esc(S.origCust) + '</small>' :
          ov ? '<small>修正前：' + esc(ov) + '</small>' : '') + '</span>' +
        (k ? '<button type="button" data-f="' + k + '">変更</button>' : '') + '</div>';
    }
    $('hbEditRows').innerHTML = h;
    $('hbEditSave').className = 'exgo' + (editChanged() ? '' : ' off');
    $('hbEditSt').textContent = '';
  }
  $('hbEditRows').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-f]'); if (!b) return;
    var f = b.getAttribute('data-f');
    if (f === 'cust') {
      S.custSnap = { kind: S.kind, fnum: S.fnum, name: S.name, sei: S.sei, mei: S.mei, yomi: S.yomi, pay: S.pay };
      $('hbTodayBtnTx').textContent = dayWord() + '予約のお客様';
      show(S.country === 'JP' ? 'hbJKind' : 'hbTKind');
    }
    else if (f === 'seller') { drawWho(); $('hbWhoBack').style.display = ''; show('hbWho'); }
    else if (f === 'date') openDate();
    else if (f === 'mix') openSet();
    else if (f === 'qty') { if (!useSet()) QTY.open(); }
    else if (f === 'gift') { if (!useSet()) GIFT.open(); }
    else if (f === 'place') openPlace();
    else if (f === 'amount') openAmt();
    else if (f === 'pay') openPay();
    else if (f === 'note') { $('hbNoteIn').value = S.note || ''; show('hbNote'); }
  });
  $('hbEditSave').addEventListener('click', function () {
    if (sending) return;
    if (!editChanged()) { popup('まだ何も変更していません。修正したい所の「変更」を押してください😊'); return; }
    if (S.qty === 0 && S.gift === 0) { popup('販売もプレゼントも0です。記録を削除する時は、販売管理表の「削」を押してください😊'); return; }
    if (S.qty > 0 && S.amount === '') { popup('販売金額を入力してください😊'); openAmt(); return; }
    if (S.qty > 0 && S.kind !== 'shopee' && !S.pay) { popup('支払方法を選択してください😊'); openPay(); return; }
    sending = true; $('hbEditSt').textContent = '修正しています…';
    var f = { kind: 'edit', product: P.id, rid: S.editId, date: S.date, qty: S.qty, gift: S.gift, amount: S.qty ? S.amount : 0,
          pay: S.pay, note: S.note, staff: who(), seller: S.seller, place: S.country === 'JP' ? S.place : '' };
    if (useSet()) f.sets = S.sets;   
    if (custChanged()) { f.cust_change = 1; f.cust_kind = S.kind; f.fnum = S.fnum; f.name = S.name; f.sei = S.sei; f.mei = S.mei; f.yomi = S.yomi; }
    ask(f,
      '修正しています', function (err, d) {
        sending = false; $('hbEditSt').textContent = '';
        if (err || !d || !d.ok) { popup('修正できませんでした：' + (err || (d && d.reason) || '不明')); return; }
        editDone('✅ 修正しました');
      });
  });
  function openList(country, month) {
    LC = country; LM = month || thisMonth();
    if (!FULL) { LC = 'TW'; LM = thisMonth(); }   
    if (cur !== 'hbList') show('hbList');
    drawList();
  }
  function drawList() {
    var a = LCACHE[LM];
    if (a && (!FULL || a.staff_view) && P.jp) {
      LC = 'TW'; var h1 = drawOneList(true);
      LC = 'JP'; var h2 = drawOneList(true);
      LC = 'TW';
      var cap = function (t) { return '<div class="hbq" style="margin:14px 0 6px;font-size:20px;text-align:left">' + t + '</div>'; };
      $('hbListBody').innerHTML = cap('🇹🇼 台湾（元）') + h1 + cap('🇯🇵 日本（円）') + h2;
      return;
    }
    drawOneList();
  }
  function drawOneList(ret) {
    var SV = !FULL || !!(LCACHE[LM] && LCACHE[LM].staff_view);   
    $('hbListSeg').style.display = (P.jp && !SV) ? '' : 'none';
    $('hbSpanSeg').style.display = SV ? 'none' : '';
    $('hbDayTxt').style.display = SV ? '' : 'none';
    if (SV) $('hbSrcSeg').style.display = 'none';   
    if (SV) { var td = new Date(); $('hbDayTxt').textContent = '本日（' + (td.getMonth() + 1) + '/' + td.getDate() + '）の記録'; }
    var sg = $('hbListSeg').querySelectorAll('button');
    for (var i = 0; i < sg.length; i++) sg[i].className = (sg[i].getAttribute('data-v') === LC) ? 'on' : '';
    var isAll = LM === 'ALL', ss = $('hbSpanSeg').querySelectorAll('button');
    for (var s0 = 0; s0 < ss.length; s0++) ss[s0].className = (ss[s0].getAttribute('data-v') === (isAll ? 'ALL' : 'M')) ? 'on' : '';
    $('hbMonRow').style.display = (isAll || SV) ? 'none' : '';
    if (!isAll) {
      var p = LM.split('-');
      $('hbMonTxt').textContent = (+p[0]) + '年' + (+p[1]) + '月';
      $('hbMonNext').disabled = LM >= thisMonth();
    }
    var all = LCACHE[LM];
    if (!all) {
      $('hbListBody').innerHTML = '<div class="hbempty">読んでいます…</div>';
      prefetch(LM, function (err) {
        if (err && cur === 'hbList') $('hbListBody').innerHTML = '<div class="hbempty">読み込めませんでした：' + esc(err) + '</div>';
      });
      return;
    }
    var d = all[LC] || { rows: [], count: 0, total_qty: 0, total_gift: 0, total_amount: 0 };
    var u = LC === 'JP' ? '円' : '元';
    var src = $('hbSrcSeg').querySelectorAll('button');
    for (var s1 = 0; s1 < src.length; s1++) src[s1].className = SRC[src[s1].getAttribute('data-v')] ? 'on' : '';
    $('hbSrcSeg').style.display = (LC === 'TW' && P.shopee && !SV) ? '' : 'none';   
    var one = LC === 'TW' && SRC.shop !== SRC.shopee;
    var tt = (one && d.by) ? d.by[SRC.shop ? 'shop' : 'shopee'] : d;
    var lf = all.left, hm = all.home;
    var hmTx = hm ? '<small>🍅の家在庫 ' + hm.left + U + '</small>' : '';
    var lfParts = lf ? ['在庫' + lf.base + U, '− 売上' + lf.sold + U, '− 🎁' + lf.gift + U] : [];
    if (lf && lf.arrive) lfParts.push('＋ 新規生産' + lf.arrive + U);
    if (lf && lf.move_in) lfParts.push('＋ 🍅自宅から' + lf.move_in + U);
    if (lf && lf.move_out) lfParts.push('− 🍅自宅へ' + lf.move_out + U);
    if (lf && lf.loss) lfParts.push('− 紛失' + lf.loss + U);
    if (lf && lf.held) lfParts.push('− 取り置き' + lf.held + U);   
    var h = (LC === 'TW' && lf) ? '<div class="hbleft">お店の在庫　残り<b>' + (lf.held ? lf.free : lf.left) + '</b>' + U +
      '<small>（' + lfParts.join(' ') + '）</small>' + hmTx + '</div>' :
      (LC === 'TW' && hm) ? '<div class="hbleft">' + hmTx + '</div>' : '';
    if (!SV) h += '<div class="hbtot"><span>' + tt.count + '件</span><span>販売' + tt.total_qty + U +
      (tt.total_gift ? '（🎁' + tt.total_gift + U + '）' : '') + '</span><span>' + yen(tt.total_amount) + u + '</span></div>';
    var shown = [];
    for (var j0 = 0; j0 < (d.rows || []).length; j0++) {
      var sp = d.rows[j0][11] === 'shopee';
      if (!one || (sp ? SRC.shopee : SRC.shop)) shown.push(j0);
    }
    var losses = (LC === 'TW' && (!one || SRC.shop)) ? (all.losses || []) : [];
    if (!shown.length && !losses.length) h += '<div class="hbempty">' + (SV ? '本日の記録はありません' : isAll ? 'まだ記録はありません' : 'この月の記録はありません') + '</div>';
    else {
      var li = 0;
      var lossRow = function (x, idx) {
        var lp = String(x[0]).split('-');
        var lt = !isAll ? (+lp[2]) + '日' : (lp[0] !== thisY ? lp[0].slice(2) + '/' : '') + (+lp[1]) + '/' + (+lp[2]);
        return '<tr data-l="' + idx + '" class="ls"><td class="l d">' + lt + '</td><td class="l one"><span class="nm">⚠️ 在庫紛失' +
          (x[1] === 'home' ? '（🍅自宅）' : '') + '</span>' + (markOf(x[4]) ? ' ' + markOf(x[4]) : '') +
          (x[3] && x[3] !== '紛失' ? ' <span class="nt">📝' + esc(x[3]) + '</span>' : '') + '</td><td class="r lsq">−' + x[2] + '</td><td class="r">－</td>' +
          '<td class="c"><span class="hbbtns"><button type="button" class="hbdel">削</button></span></td></tr>';
      };
      var thisY = thisMonth().slice(0, 4);
      h += '<div class="hbtbl' + (isAll ? ' all' : '') + '"><table><colgroup><col class="c1"><col><col class="c4"><col class="c5"><col class="c6"></colgroup>' +
        '<thead><tr><th class="l">日</th><th class="l">お客様・担当</th><th class="r">' + UN + '</th><th class="r">金額' + u + '</th><th></th></tr></thead><tbody>';
      for (var k = 0; k < shown.length; k++) {
        var j = shown[k], r = d.rows[j], dp = String(r[0]).split('-');
        while (li < losses.length && String(losses[li][0]) >= String(r[0])) { h += lossRow(losses[li], li); li++; }
        var dTxt = !isAll ? (+dp[2]) + '日' : (dp[0] !== thisY ? dp[0].slice(2) + '/' : '') + (+dp[1]) + '/' + (+dp[2]);
        h += '<tr data-c="' + LC + '" data-i="' + j + '"' + (r[11] === 'shopee' ? ' class="sp"' : ' class="sh"') + '><td class="l d">' + dTxt + '</td><td class="l one"><span class="nm">' + esc(r[2] || '') + '</span>' +
          (r[1] ? ' <small class="nm">' + esc(r[1]) + '</small>' : (r[11] === 'shopee' ? ' <small class="sp nm">蝦皮</small>' : (r[11] === 'outside' ? ' <small class="ot nm">当店客以外</small>' : ''))) + (markOf(r[6]) ? ' ' + markOf(r[6]) : '') +
          (r[8] > 1 ? ' <span class="rp nm">🔁' + r[8] + '回計' + r[9] + U + '</span>' : '') +
          (r[5] ? ' <span class="nt">📝' + esc(r[5]) + '</span>' : '') + '</td>' +
          '<td class="r">' + r[3] + (r[7] ? '<span class="gf">🎁' + r[7] + '</span>' : '') + 
          (setOf(r, LC) ? '<div class="bx">' + esc(setOf(r, LC)).replace(/＋/g, '</div><div class="bx">＋') + '</div>' : '') + '</td><td class="r">' + yen(r[4]) +
          (r[10] ? '<div class="py">' + esc(r[10]) + '</div>' : '') + '</td>' +
          '<td class="c"><span class="hbbtns"><button type="button" class="hbedit">修</button><button type="button" class="hbdel">削</button></span></td></tr>';
      }
      while (li < losses.length) { h += lossRow(losses[li], li); li++; }
      h += '</tbody></table></div>';
      if (d.cut) h += '<div class="hbempty" style="font-size:14px">※件数が多いため、新しい順に表示できる分だけ表示しています' + (SV ? '' : '（合計は全件分です）') + '</div>';
    }
    if (ret) return h;
    $('hbListBody').innerHTML = h;
  }
  $('hbListBody').addEventListener('click', function (e) {
    var lt = e.target.closest('tr[data-l]');
    if (lt && e.target.closest('.hbdel')) {
      var la = LCACHE[LM], lx = la && la.losses && la.losses[parseInt(lt.getAttribute('data-l'), 10)]; if (!lx) return;
      szPopup_('この在庫紛失の記録を削除しますか？😊\n' + (+lx[0].slice(5, 7)) + '/' + (+lx[0].slice(8, 10)) + '　−' + lx[2] + U + '　' + (lx[3] || ''),
        { cancel: true, icon: '🗑️', yesLabel: '削除する', onYes: function () {
          ask({ kind: 'move_cancel', product: P.id, rid: lx[5], staff: who() }, '削除しています', function (err, d) {
            if (err || !d || !d.ok) { popup('削除できませんでした：' + (err || (d && d.reason) || '不明')); return; }
            for (var m in LCACHE) delete LCACHE[m];
            openList(LC, LM); popup('✅ 削除しました');
          });
        } });
      return;
    }
    var tr = e.target.closest('tr[data-i]'); if (!tr) return;
    if (tr.getAttribute('data-c')) LC = tr.getAttribute('data-c');   
    var all = LCACHE[LM], d = all && all[LC], r = d && d.rows[parseInt(tr.getAttribute('data-i'), 10)]; if (!r) return;
    if (e.target.closest('.hbedit')) { startEdit(r); return; }
    if (e.target.closest('.hbdel')) { startDel(r); return; }
    var dp = String(r[0]).split('-'), u = LC === 'JP' ? '円' : '元';
    popup((+dp[1]) + '/' + (+dp[2]) + '　' + (r[2] || '') + (r[1] ? '（' + r[1] + '）' : (r[11] === 'shopee' ? '（蝦皮）' : (r[11] === 'outside' ? '（当店客以外）' : ''))) +
      (r[8] > 1 ? '\n🔁' + r[8] + '回 計' + r[9] + U : '') +
      '\n' + r[3] + U + (setOf(r, LC) ? '（' + setOf(r, LC) + '）' : '') + (r[7] ? '（🎁' + r[7] + U + '）' : '') + '　' + yen(r[4]) + u + (r[10] ? '（' + r[10] + '）' : '') +
      '\n担当：' + (r[6] || '－') + (r[5] ? '\n備考：' + r[5] : ''));
  });
  var lsg = $('hbListSeg').querySelectorAll('button');
  for (var l0 = 0; l0 < lsg.length; l0++) lsg[l0].addEventListener('click', function () { LC = this.getAttribute('data-v'); drawList(); });
  var srb = $('hbSrcSeg').querySelectorAll('button');
  for (var s2 = 0; s2 < srb.length; s2++) srb[s2].addEventListener('click', function () {
    var v = this.getAttribute('data-v'), o = v === 'shop' ? 'shopee' : 'shop';
    if (SRC[v] && !SRC[o]) return;   
    SRC[v] = !SRC[v]; drawList();
  });
  var ssg = $('hbSpanSeg').querySelectorAll('button');
  for (var s1 = 0; s1 < ssg.length; s1++) ssg[s1].addEventListener('click', function () {
    if (this.getAttribute('data-v') === 'ALL') { if (LM !== 'ALL') { LMM = LM; LM = 'ALL'; } }
    else if (LM === 'ALL') LM = LMM || thisMonth();
    drawList();
  });
  $('hbMonPrev').addEventListener('click', function () { LM = shiftMonth(LM, -1); drawList(); });
  $('hbMonNext').addEventListener('click', function () { if (LM < thisMonth()) { LM = shiftMonth(LM, 1); drawList(); } });
  prefetch(thisMonth());
  if (needPick()) { drawWho(); hist = []; show('hbWho', true); } else menuStock();
}
function renderHanbaiPage_(base, staff, dev, product) {
  var P = HANBAI_PRODUCTS_[product] || HANBAI_PRODUCTS_.no31;
  var head = function (icon, name, id) {
    return '<div class="hhead"><span class="bmark">' + icon + '</span><span class="bname"' + (id ? ' id="' + id + '"' : '') + '>' + name + '</span></div>';
  };
  var inBack = '<div class="ubar"><a class="uhome hbback" href="javascript:void(0)">← 戻る</a></div>';
  var sum = '<div class="hbsum"></div>';
  var pad = function (id) { return '<div class="expad" id="' + id + '">' + EXPADHTML_ + '</div>'; };
  var count = function (id, icon, title, hint) {
    return '<div id="' + id + '" style="display:none">' + inBack + head(icon, title) + sum +
      (hint ? '<div class="hbbighint">' + hint + '</div>' : '') +
      '<div class="hbqty" id="' + id + 'Btns"></div>' +
      '<div id="' + id + 'More" style="display:none">' + pad(id + 'Pad') +
        '<button type="button" class="exgo" id="' + id + 'Go">これでOK → 次へ</button></div>' +
    '</div>';
  };
  var kana = '';
  for (var r = 0; r < HANBAI_KANA_.length; r++) {
    for (var c = 0; c < 5; c++) {
      var ch = HANBAI_KANA_[r].charAt(c);
      kana += (ch && ch !== '　') ? '<button type="button" data-k="' + ch + '">' + ch + '</button>' : '<span></span>';
    }
  }
  var C = {
    exec: 'https://script.google.com/macros/s/AKfycbzSxho3e4CHyAuoymGlzcVwGnLshGoCg53zY18laLrHMq5Cun_pBv8XgRsNxKMDxlKwUA/exec',
    key: 'kx7Q2p9mVt4Zr8',
    P: P
  };
  return '<style>' + HOMECSS_ + EXPADCSS_ + PROCSTOCKCSS_ + HANBAICSS_ + '</style>' +
    '<div class="home">' + backBar_(base, staff, dev) +
    '<div class="hb">' +
      '<div id="hbWho" style="display:none"><div id="hbWhoBack" style="display:none">' + inBack + '</div>' + head('🙋', P.name + ' 販売管理') +
        '<div class="hbbighint">販売した人の名前を<br>選択してください😊</div>' +
        '<div class="pspeople" id="hbWhoBtns"></div>' +
      '</div>' +
      '<div id="hbMenu">' + head(P.icon, P.name + ' 販売管理') +
        '<div class="hbleft" id="hbMenuStock" style="display:none"></div>' +
        '<div class="hbwho" id="hbWhoLine" style="display:none">販売した人：<b id="hbWhoName"></b>' +
          '<button type="button" id="hbWhoChange">変更</button></div>' +
        '<div class="hbok" id="hbMenuMsg" style="display:none"></div>' +
        '<button type="button" class="hbbig" id="hbGoList"><span class="i">📋</span>販売管理表</button>' +
        '<button type="button" class="hbbig" id="hbGoTW"><span class="i">🇹🇼</span>台湾販売入力</button>' +
        (P.jp ? '<button type="button" class="hbbig" id="hbGoJP"><span class="i">🇯🇵</span>日本販売入力</button>' : '') +
        '<button type="button" class="hbbig" id="hbGoStock"><span class="i">📦</span>在庫調整</button>' +
        '<button type="button" class="hbbig" id="hbGoHold"><span class="i">🔖</span>取り置き</button>' +
      '</div>' +
      '<div id="hbDate" style="display:none">' + inBack + head('📅', '', 'hbDateHead') +
        '<div class="hbhint">販売日</div>' +
        '<div class="hbdate" id="hbDateBox"></div>' +
        '<div class="hb3 hb4"><button type="button" id="hbToday0">今日</button><button type="button" id="hbYest">昨日</button><button type="button" id="hbOto">おととい</button>' +
          '<button type="button" id="hbCalBtn" class="hbcal">カレンダー<br>選択<input type="date" id="hbCal" data-own-reset></button></div>' +
        '<button type="button" class="exgo" id="hbDateGo">この日で次へ</button>' +
      '</div>' +
      '<div id="hbJKind" style="display:none">' + inBack + head('🇯🇵', '日本販売入力') + sum +
        '<button type="button" class="hbbig" id="hbJNewBtn"><span class="i">🆕️</span>新規お客様</button>' +
        '<button type="button" class="hbbig" id="hbJRepBtn"><span class="i">🔁</span>お客様</button>' +
      '</div>' +
      '<div id="hbJNew" style="display:none">' + inBack + head('🆕️', 'お名前入力') + sum +
        '<div class="hblb">お名前</div><input class="hbin" id="hbSei" autocomplete="off" placeholder="例：山田花子">' +
        '<button type="button" class="exgo" id="hbJNewGo">次へ</button>' +
      '</div>' +
      '<div id="hbKana" style="display:none">' + inBack + head('🔁', 'お客様') + sum +
        '<div class="hbhint">苗字の最初の文字を選択してください😊<br><small>「ご」は「こ」、「ぱ」は「は」をえらびます。英字などは「他」</small></div>' +
        '<div class="hbkana" id="hbKanaGrid">' + kana + '</div>' +
      '</div>' +
      '<div id="hbCands" style="display:none">' + inBack + head('🔁', '', 'hbCandHead') + sum +
        '<div class="hbhint">お客様を選択してください😊</div>' +
        '<div class="hbrows hbcards" id="hbCandRows"></div>' +
        '<div class="hbempty" id="hbCandNone">前に買ったお客様が見つかりません</div>' +
        '<button type="button" class="hbbig" id="hbCandNew"><span class="i">🆕️</span>新規お客様として入力</button>' +
      '</div>' +
      '<div id="hbTKind" style="display:none">' + inBack + head('🇹🇼', '台湾販売入力') + sum +
        '<button type="button" class="hbbig" id="hbTodayBtn"><span class="i">📅</span><span id="hbTodayBtnTx">本日予約のお客様</span></button>' +
        '<button type="button" class="hbbig" id="hbNumBtn"><span class="i">🔢</span>お客様番号検索</button>' +
        (P.shopee ? '<button type="button" class="hbbig" id="hbShopBtn"><span class="i">🛍️</span>蝦皮で販売</button>' : '') +
        '<button type="button" class="hbbig" id="hbOutBtn"><span class="i">🤝</span><span>当店客以外<small class="hbsub">外部販売・スタッフ・知人等</small></span></button>' +
      '</div>' +
      '<div id="hbOut" style="display:none">' + inBack + head('🤝', '当店客以外') + sum +
        '<div class="hblb">お名前</div><input class="hbin" id="hbOutName" autocomplete="off" placeholder="例：王小明">' +
        '<button type="button" class="exgo" id="hbOutGo">次へ</button>' +
      '</div>' +
      '<div id="hbShop" style="display:none">' + inBack + head('🛍️', '蝦皮のお客様') + sum +
        '<div class="hblb">お名前</div><input class="hbin" id="hbShopName" autocomplete="off" placeholder="例：王小明">' +
        '<button type="button" class="exgo" id="hbShopGo">次へ</button>' +
      '</div>' +
      '<div id="hbToday" style="display:none">' + inBack + head('📅', '本日予約のお客様', 'hbTodayHead') + sum +
        '<div class="hbrows hbcards" id="hbTodayRows"></div>' +
        '<div class="hbempty" id="hbTodayNone">本日の予約はありません</div>' +
      '</div>' +
      '<div id="hbNum" style="display:none">' + inBack + head('🔢', 'お客様番号検索') + sum +
        '<div class="exbox psbox" id="hbNumBox"></div>' +
        '<div id="hbNumName" style="display:none"></div>' +   
        '<div class="hbseg" id="hbNumSeg"><button type="button" data-v="F">F（女性）</button><button type="button" data-v="M">M（男性）</button></div>' +
        pad('hbNumPad') +
        '<button type="button" class="exgo" id="hbNumGo">検索</button>' +
      '</div>' +
      count('hbQty', P.qtyIcon, '販売' + P.unitName, '') +
      count('hbGift', '🎁', 'プレゼントの有無', '無料であげた' + P.unitName + 'を<br>選択してください😊') +
      '<div id="hbSet" style="display:none">' + inBack + head('🛒', '何を販売しましたか？') + sum +
        '<div class="hbbighint">当てはまる物を全部<br>選択してください😊<small>（複数選択可）</small></div>' +
        '<div id="hbSetBtns"></div>' +
        '<button type="button" class="exgo" id="hbSetGo">次へ</button>' +
      '</div>' +
      '<div id="hbSetCnt" style="display:none">' + inBack + head('🔢', '数の入力') + sum +
        '<div id="hbSetRows"></div><div class="hbsctot" id="hbSetTot"></div>' +
        '<button type="button" class="exgo" id="hbSetCntGo">次へ</button>' +
      '</div>' +
      '<div id="hbPlace" style="display:none">' + inBack + head('📦', '使った在庫') + sum +
        '<div class="hbbighint">どちらの在庫から<br>出しましたか？😊</div>' +
        '<div class="hbplace" id="hbPlaceBtns">' +
          '<button type="button" class="hbbig" data-pl="home"><span class="i">🍅</span><span>Tomato自宅の在庫<small class="hbsub" id="hbPlHome"></small></span></button>' +
          '<button type="button" class="hbbig" data-pl="shop"><span class="i">🏪</span><span>お店の在庫<small class="hbsub" id="hbPlShop"></small></span></button>' +
        '</div>' +
      '</div>' +
      '<div id="hbPay" style="display:none">' + inBack + head('💳', '支払方法') + sum +
        '<div class="hbpay" id="hbPayBtns"></div>' +
      '</div>' +
      '<div id="hbAmt" style="display:none">' + inBack + head('💴', '', 'hbAmtHead') + sum +
        '<div class="exbox psbox" id="hbAmtBox"></div>' + pad('hbAmtPad') +
        '<button type="button" class="exgo" id="hbAmtGo">これでOK → 次へ</button>' +
      '</div>' +
      '<div id="hbNote" style="display:none">' + inBack + head('📝', '備考入力') + sum +
        '<div class="hbhint">空欄でも可</div>' +
        '<textarea class="hbin" id="hbNoteIn" maxlength="200"></textarea>' +
        '<button type="button" class="exgo" id="hbNoteGo">次へ</button>' +
      '</div>' +
      '<div id="hbEdit" style="display:none">' + inBack + head('✏️', '記録の修正') +
        '<div class="hbhint">修正したい所の「変更」を押してください😊</div>' +
        '<div class="hbedit2" id="hbEditRows"></div>' +
        '<button type="button" class="exgo" id="hbEditSave">修正を保存する</button>' +
        '<div class="hbst" id="hbEditSt"></div>' +
      '</div>' +
      '<div id="hbConf" style="display:none">' + inBack + head('✅', '確認') +
        '<div class="hbconf" id="hbConfRows"></div>' +
        '<div class="hbq" id="hbConfQ">以上の内容で登録しますか？😊</div>' +
        '<button type="button" class="exgo" id="hbSend">登録する</button>' +
        '<div class="hbst" id="hbSt"></div>' +
      '</div>' +
      '<div id="hbStPlace" style="display:none">' + inBack + head('📦', '在庫調整') +
        '<button type="button" class="hbbig" id="hbStShop"><span class="i">🏪</span>お店の在庫調整</button>' +
        '<button type="button" class="hbbig" id="hbStHome"><span class="i">🍅</span>Tomato自宅在庫調整</button>' +
      '</div>' +
      '<div id="hbStDir" style="display:none">' + inBack + head('📦', '', 'hbStDirT') +
        '<button type="button" class="hbbig" id="hbStUp"><span class="i">➕</span>在庫を増やす</button>' +
        '<button type="button" class="hbbig" id="hbStDown"><span class="i">➖</span>在庫を減らす</button>' +
      '</div>' +
      '<div id="hbStWhy" style="display:none">' + inBack + head('📦', '', 'hbStWhyT') + '<div id="hbStWhyBtns"></div></div>' +
      '<div id="hbStock" style="display:none">' + inBack +
        '<div class="psname hbstname"><span id="hbStHead">今お店にある</span><br>' + P.item + 'の' + P.unitName + '</div>' +
        '<div class="exbox psbox" id="hbStBox"></div>' +
        '<div class="expad" id="hbStPad">' + EXPADHTML_ + '</div>' +
        '<button type="button" class="exgo" id="hbStOk">これでOK → 確認へ</button>' +
        '<div class="pswho" id="hbStWho"></div>' +
      '</div>' +
      '<div id="hbStockConf" style="display:none">' + inBack + head('📦', 'この内容で登録します') +
        '<div class="hbconf" id="hbStRows"></div>' +
        '<button type="button" class="exgo" id="hbStSend">これで登録</button>' +
        '<div class="psst" id="hbStSt"></div>' +
      '</div>' +
      '<div id="hbHold" style="display:none">' + inBack + head('🔖', '取り置き') +
        '<div class="hbleft" id="hbHoldTop"></div>' +
        '<div id="hbHoldRows"></div>' +
        '<button type="button" class="exgo" id="hbHoldAdd">＋ 取り置きを追加</button>' +
      '</div>' +
      '<div id="hbHoldNum" style="display:none">' + inBack + head('🔖', '取り置きの追加') +
        '<div class="hbhint">お客様番号</div>' +
        '<div class="exbox psbox" id="hbHNumBox"></div>' +
        '<div id="hbHNumName" style="display:none"></div>' +
        '<div class="hbseg" id="hbHNumSeg"><button type="button" data-v="F">F（女性）</button><button type="button" data-v="M">M（男性）</button></div>' +
        pad('hbHNumPad') +
        '<button type="button" class="exgo" id="hbHNumGo">次へ</button>' +
      '</div>' +
      '<div id="hbHoldQty" style="display:none">' + inBack + head('🔖', '取り置きの' + P.unitName) +
        '<div class="hbhint" id="hbHQName"></div>' +
        '<div class="exbox psbox" id="hbHQBox"></div>' + pad('hbHQPad') +
        '<button type="button" class="exgo" id="hbHQGo">これでOK → 確認へ</button>' +
      '</div>' +
      '<div id="hbHoldConf" style="display:none">' + inBack + head('🔖', 'この内容で登録します') +
        '<div class="hbconf" id="hbHCRows"></div>' +
        '<button type="button" class="exgo" id="hbHCSend">これで登録</button>' +
      '</div>' +
      '<div id="hbList" style="display:none">' + inBack + head('📋', '販売管理表') +
        '<div class="hbseg" id="hbListSeg"' + (P.jp ? '' : ' style="display:none"') + '><button type="button" class="on" data-v="TW">🇹🇼 台湾（元）</button><button type="button" data-v="JP">🇯🇵 日本（円）</button></div>' +
        '<div class="hbseg sm" id="hbSpanSeg"><button type="button" class="on" data-v="M">📅 月ごと</button><button type="button" data-v="ALL">🗂️ 全期間</button></div>' +
        '<div class="hbseg sm" id="hbSrcSeg"><button type="button" class="on" data-v="shop">🏪 お店購入</button><button type="button" class="on" data-v="shopee">🛍️ 蝦皮購入</button></div>' +
        '<div class="hbq" id="hbDayTxt" style="display:none;margin:4px 0 10px;font-size:22px"></div>' +
        '<div class="hbmon" id="hbMonRow"><button type="button" id="hbMonPrev">◀</button><div id="hbMonTxt"></div><button type="button" id="hbMonNext">▶</button></div>' +
        '<div id="hbListBody"></div>' +
      '</div>' +
    '</div></div>' +
    '<script>(' + hanbaiScript_.toString() + ')(' + JSON.stringify(C).replace(/</g, '\\u003c') + ');<\/script>';
}
