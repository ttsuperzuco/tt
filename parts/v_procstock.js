// ★機械が作ったファイル（.githooks/zuko_split.py）。手で直さない＝直すのは code.js。
// この画面だけで使う部品：procstock
var PROCSTOCK_ITEMS_ = ['Tip0.25', 'Tip0.5', 'Hairセラム', 'Proセラム', 'MDセラム', 'マスク',
  'アフターTryPro', 'アフターTryMD', 'アフターFullPro', 'アフターFullMD'];
function procStockScript_(C) {
  var ITEMS = C.items;
  function $(id) { return document.getElementById(id); }
  var SECS = ['psMenu', 'psWho', 'psItem', 'psList', 'psDiff', 'psDone', 'psNow'];
  function show(id) {
    for (var i = 0; i < SECS.length; i++) $(SECS[i]).style.display = (SECS[i] === id) ? '' : 'none';
    window.scrollTo(0, 0);
  }
  var vals = {}, cur = 0, fromList = false, digits = '', staffLabel = '', sending = false;
  var mode = 'stock', toShop = true;
  function isMove() { return mode === 'move'; }
  function cfg() { try { return JSON.parse(localStorage.getItem('sz_cfg') || '{}'); } catch (e) { return {}; } }
  function labels() { return (typeof _labelsFromCfg_ === 'function') ? _labelsFromCfg_(cfg()) : {}; }
  function needPick() { return SZSTAFF_.needPick(); }
  function autoLabel() { return SZSTAFF_.auto() || '不明'; }
  function popup(msg) { if (typeof szPopup_ === 'function') szPopup_(msg); else alert(msg); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function drawPeople() {
    var ch = SZSTAFF_.choices(), h = '';
    for (var i = 0; i < ch.length; i++) h += '<button type="button" data-lb="' + esc(ch[i]) + '">' + esc(ch[i]) + '</button>';
    $('psPeople').innerHTML = h;
  }
  $('psPeople').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    staffLabel = b.getAttribute('data-lb'); vals = {}; openItem(0, false);
  });

  function drawBox() {
    $('psBox').innerHTML = digits ? esc(digits) + '<span class="u">個</span>' : '<span class="ph">数字を入力してください😊</span>';
  }
  function openItem(i, back) {
    cur = i; fromList = !!back; digits = (vals[i] !== undefined) ? String(vals[i]) : '';
    $('psStep').textContent = (i + 1) + ' / ' + ITEMS.length;
    $('psName').textContent = ITEMS[i];
    var hm = isMove() ? homeOf(ITEMS[i]) : null;
    $('psSub').innerHTML = isMove() ? '<span class="nw">家からお店へ移した数</span><wbr><span class="nw">（移していない品物は 0）</span>' +
      (hm !== null ? '<br><span class="nw">🍅宅の在庫：' + hm + '個</span>' : '') : '';
    $('psSub').style.display = isMove() ? '' : 'none';
    var hn = document.querySelector('#psItem .bname'); if (hn) { hn.textContent = isMove() ? '🍅宅➡お店　在庫移動入力' : 'お店　現在個数入力'; hn.style.fontSize = isMove() ? '22px' : ''; }
    $('psWho1').textContent = '入力する人：' + staffLabel;
    $('psOk').textContent = fromList ? 'これでOK → 一覧へもどる' : (i === ITEMS.length - 1 ? 'これでOK → 一覧へ' : 'これでOK → 次へ');
    drawBox(); show('psItem');
  }
  function press(k) {
    if (k === 'clr') digits = '';
    else if (k === 'del') digits = digits.slice(0, -1);
    else if (/^[0-9]$/.test(k) && digits.length < 4) digits = (digits === '0') ? k : digits + k;
    drawBox();
  }
  $('psPad').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    press(b.getAttribute('data-k') || b.textContent);
  });
  function homeOf(name) {
    var rs = (latest && latest.rows) || [];
    for (var j = 0; j < rs.length; j++) {
      if (rs[j][0] === name && rs[j].length > 5 && rs[j][5] !== '' && rs[j][5] !== null && !isNaN(+rs[j][5])) return Math.max(0, +rs[j][5]);
    }
    return null;
  }
  function ok() {
    if (digits === '') { popup('数量を入力してください😊 （無い時は 0）'); return; }
    if (isMove()) {
      var hm = homeOf(ITEMS[cur]);
      if (hm !== null && parseInt(digits, 10) > hm) { popup('🍅宅の在庫（' + hm + '個）より多い数は入力できません。数量をご確認くださいませ🙇'); return; }
    }
    vals[cur] = parseInt(digits, 10);
    if (fromList || cur === ITEMS.length - 1) openList(); else openItem(cur + 1, false);
  }
  $('psOk').addEventListener('click', ok);
  document.addEventListener('keydown', function (e) {
    if ($('psItem').style.display === 'none') return;
    if (/^[0-9]$/.test(e.key)) { press(e.key); e.preventDefault(); }
    else if (e.key === 'Backspace') { press('del'); e.preventDefault(); }
    else if (e.key === 'Enter') { ok(); e.preventDefault(); }
  });
  $('psBackItem').addEventListener('click', function (e) {
    e.preventDefault();
    if (fromList) openList();
    else if (cur > 0) openItem(cur - 1, false);
    else if (needPick()) show('psWho');
    else show('psMenu');
  });

  function openList() {
    var h = '';
    for (var i = 0; i < ITEMS.length; i++) {
      h += '<button type="button" data-i="' + i + '"><span>' + esc(ITEMS[i]) + '</span><span class="q">' + vals[i] + ' 個</span></button>';
    }
    $('psRows').innerHTML = h;
    $('psWho2').textContent = '入力する人：' + staffLabel;
    var hl = document.querySelector('#psList .bname'); if (hl) hl.textContent = isMove() ? '移した数' : '入力した在庫';
    $('psSend').textContent = isMove() ? 'これで登録' : 'これで在庫を登録';
    $('psSt').textContent = '';
    $('psSend').disabled = false;
    show('psList');
  }
  $('psRows').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || sending) return;
    openItem(parseInt(b.getAttribute('data-i'), 10), true);
  });
  $('psBackList').addEventListener('click', function (e) {
    e.preventDefault(); if (sending) return; openItem(ITEMS.length - 1, false);
  });

  function two(n) { return ('0' + n).slice(-2); }
  function stamp(d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()) + ' ' + two(d.getHours()) + ':' + two(d.getMinutes()) + ':' + two(d.getSeconds()); }
  function jsonp(p, cb) {
    var n = '__pstock' + Date.now() + Math.floor(Math.random() * 1000);
    window[n] = function (r) { try { delete window[n]; } catch (e) {} cb(r); };
    var q = 'callback=' + n; for (var k in p) q += '&' + k + '=' + encodeURIComponent(p[k]);
    var s = document.createElement('script'); s.src = C.exec + '?' + q + '&cb=' + Date.now();
    s.onerror = function () { cb({ ok: false, error: '通信エラーです' }); }; document.body.appendChild(s);
  }
  function fail(msg) { sending = false; szOvHide_(); $('psSend').disabled = false; $('psSt').textContent = ''; popup(msg); }
  var polls = 0, doneAt = '';
  function poll(id) {
    polls++;
    if (polls > LIMITS.tries('procell_stock_save', 1000)) { fail('時間切れです。もう一度「これで在庫を登録」を押してください🙇'); return; }
    jsonp({ action: 'status', key: C.key, id: id }, function (r) {
      if (!r || !r.ok) { fail('登録できませんでした：' + ((r && r.error) || '不明')); return; }
      if (r.status === 'pending' || r.status === 'running' || r.status === 'queued' || r.status === '') { setTimeout(function () { poll(id); }, 1000); return; }
      if (r.status !== 'done') { fail('登録できませんでした：' + (r.result || r.status)); return; }
      sending = false;
      szOvHide_();
      if (isMove()) {
        $('psDoneMsg').innerHTML = '在庫移動を登録しました<small>' +
          (toShop ? 'お店の在庫に足し、🍅宅の在庫から減らしました' : 'お店の在庫はそのままで、🍅宅の在庫だけ減らしました') + '</small><small>' + esc(doneAt.slice(0, 16).replace(/-/g, '/')) + '　' + esc(staffLabel) + '</small>';
        $('psDoneMsg').style.display = '';
        $('psTbl').innerHTML = '';
        show('psDone');
        setTimeout(loadLatest, 4000);
        return;
      }
      $('psDoneMsg').innerHTML = '在庫を登録しました<small>' + esc(doneAt.slice(0, 16).replace(/-/g, '/')) + '　' + esc(staffLabel) + '</small>';
      drawTable(r.result);
      if (drawDiff(r.result)) show('psDiff'); else show('psDone');
    });
  }
  function drawDiff(res) {
    var t; try { t = (res && typeof res === 'object') ? res : JSON.parse(res || ''); } catch (e) { t = null; }
    var d = t && t.diff;
    if (!d || !d.rows || !d.rows.length) return false;
    var h = '<div class="psdft">プロセル在庫に<br>ズレがあります</div>' +
      '<div class="pstbl psdf"><table><thead><tr><th>品物</th><th>今回入力した<br>お店在庫</th><th>推定の<br>お店在庫</th><th class="o">ズレ</th></tr></thead><tbody>';
    for (var i = 0; i < d.rows.length; i++) {
      var x = d.rows[i], z = +x[3];
      h += '<tr><td class="n">' + esc(x[0]) + '</td><td>' + esc(x[1]) + '</td><td>' + esc(x[2]) + '</td>' +
        (z === 0 ? '<td class="ok">✓</td>' : '<td class="' + (z < 0 ? 'm' : 'p') + '">' + (z < 0 ? '−' + (-z) : '＋' + z) + '</td>') + '</tr>';
    }
    h += '</tbody></table></div>';
    var sum = [], note = [];
    for (var j = 0; j < (d.text || []).length; j++) (d.text[j].charAt(0) === '※' ? note : sum).push(esc(d.text[j]));
    if (sum.length) h += '<div class="psdfsum">' + sum.join('<br>') + '</div>';
    if (note.length) h += '<div class="psdfnote">' + note.join('<br>') + '</div>';
    $('psDiffTbl').innerHTML = h;
    return true;
  }
  $('psDiffNext').addEventListener('click', function () { show('psDone'); });
  function drawTable(res, box, at) {
    box = box || $('psTbl'); at = (at === undefined) ? doneAt : at;
    var t; if (res && typeof res === 'object') t = res; else { try { t = JSON.parse(res || ''); } catch (e) { t = null; } }
    if (!t || !t.rows) { box.innerHTML = ''; return; }
    var md = (at || '').slice(5, 10).split('-');
    var home = false;
    for (var q = 0; q < t.rows.length; q++) if (t.rows[q].length > 5) home = true;
    var h = '<div class="pstitle">' + (md.length === 2 ? (+md[0]) + '月' + (+md[1]) + '日<br>' : '') + 'プロセル在庫の補充必要数</div>' +
      '<div class="pstbl' + (home ? ' h6' : '') + '"><table><thead><tr><th>品物</th><th class="s">今の<br>お店在庫' + (t.est ? '<br>(推定)' : '') + '</th><th>1か月の<br>予約分</th><th>予備分</th><th class="o">必要<br>補充数</th>' +
      (home ? '<th class="gap"></th><th class="hm">🍅宅<br>在庫数</th><th class="hq">本社に<br>注文<br>必要？</th>' : '') + '</tr></thead><tbody>';
    for (var i = 0; i < t.rows.length; i++) {
      var x = t.rows[i];
      h += '<tr><td class="n">' + esc(x[0]) + '</td><td class="s">' + esc(x[1]) + '</td><td>' + esc(x[2]) + '</td><td>' + esc(x[3]) + '</td>' +
        '<td class="o' + (x[4] ? '' : ' z') + '">' + esc(x[4]) + '</td>' +
        (home ? '<td class="gap"></td><td class="hm">' + esc(x[5] === undefined ? '' : x[5]) + '</td>' +
          '<td class="hq' + (x[6] === '必要' ? ' y' : '') + '">' + esc(x[6] === undefined ? '' : x[6]) +
          (x[6] === '必要' && x[7] !== undefined && x[7] !== '' ? '<span class="hqn">' + esc(x[7]) + '個</span>' : '') + '</td>' : '') + '</tr>';
    }
    h += '</tbody></table></div>';
    var any = false;
    for (var k = 0; k < t.rows.length; k++) if (t.rows[k][4]) any = true;
    if (!any) h += '<div class="psnone">今回は補充は必要ありません</div>';
    for (var j = 0; j < (t.notes || []).length; j++) h += '<div class="pstnote">※' + esc(t.notes[j]) + '</div>';
    box.innerHTML = h;
  }

  var latest = null, latestDone = false, nowWanted = false;
  function loadLatest() {
    jsonp({ action: 'data', name: 'procell_stock_latest.json' }, function (p) {
      latestDone = true;
      if (!p || !p.rows || !p.rows.length || !/^\d{4}-\d{2}-\d{2}/.test(p.at || '')) {
        if (nowWanted) $('psNowWho').textContent = 'まだ在庫の登録がありません';
        return;
      }
      latest = p;
      var md = p.at.slice(5, 10).split('-');
      $('psNowBtn').innerHTML = '<span>現在庫数</span><wbr><span>（' + (p.est ? '推定・' : '') + (+md[0]) + '/' + (+md[1]) + (p.est ? '' : '時点') + '）</span>';
      $('psNowBtn').style.display = '';
      if (nowWanted) openNow();
    });
  }
  $('psNowBtn').addEventListener('click', function () {
    if (!latest) {
      nowWanted = true;
      $('psNowTbl').innerHTML = '';
      $('psNowWho').textContent = latestDone ? 'まだ在庫の登録がありません' : '読み込んでいます…';
      show('psNow');
      return;
    }
    openNow();
  });
  function openNow() {
    var e = latest.est;
    $('psNowWho').textContent = (e && e.base_at)
      ? e.base_at.slice(0, 16).replace(/-/g, '/') + '　' + (e.base_staff || '') + 'さんが数えた在庫' +
        (e.moved ? 'に、その後🍅宅から移した分を足し、施術で使った分を引いた推定です' : 'から、その後の施術で使った分を引いた推定です')
      : '登録：' + latest.at.slice(0, 16).replace(/-/g, '/') + '　' + (latest.staff || '');
    drawTable(latest, $('psNowTbl'), latest.at);
    show('psNow');
  }
  $('psBackNow').addEventListener('click', function (e) { e.preventDefault(); show('psMenu'); });
  $('psSend').addEventListener('click', function () {
    if (sending) return;
    var counts = {}, total = 0;
    for (var i = 0; i < ITEMS.length; i++) {
      if (vals[i] === undefined) { popup(ITEMS[i] + ' の数がまだ入っていません'); return; }
      counts[ITEMS[i]] = vals[i]; total += vals[i];
    }
    if (!isMove()) { sendNow(counts); return; }
    if (!total) { popup('移した品物がありません。移した数を入力してください😊'); return; }
    szPopup_('今回入力した数量をお店の在庫数に足してもよろしいでしょうか？\n（お店の在庫数をもう入力した後なら「いいえ」＝家の在庫だけ減らします）',
      { cancel: true, icon: '📦', yesLabel: 'はい', noLabel: 'いいえ', thirdLabel: 'やめる（登録しない）',
        onYes: function () { toShop = true; sendNow(counts); },
        onNo: function () { toShop = false; sendNow(counts); } });
  });
  function sendNow(counts) {
    if (sending) return;
    sending = true; polls = 0; doneAt = stamp(new Date());
    $('psSend').disabled = true; $('psSt').textContent = '登録しています…';
    var tl = 0; for (var k in counts) tl += counts[k];
    szOvShow_(szBusyHtml_(
      !isMove() ? 'お店の在庫数を登録しています'
        : (toShop ? '🍅宅からお店へ ' + tl + '個 の移動を登録しています' : '🍅宅の在庫から ' + tl + '個 減らしています'),
      !isMove() ? '入力した在庫数を記録しています。終わったら自動で切り替わりますので、少しお待ちください😊'
        : (toShop ? 'お店の在庫に足して、🍅宅の在庫から減らしています。終わったら自動で切り替わりますので、少しお待ちください😊'
                  : 'お店の在庫はそのままで、🍅宅の在庫だけ減らしています。終わったら自動で切り替わりますので、少しお待ちください😊')),
      '#2C7A99');
    jsonp({ action: 'submit', key: C.key, op: 'procell_stock_save',
            who: window.__SZ_WHO_ || '', role: window.__SZ_ROLE_ || '', device: window.__SZ_DEVICE_ || '',
            fields: JSON.stringify({ staff: staffLabel, at: doneAt, counts: counts, kind: isMove() ? 'move' : '', to_shop: isMove() ? toShop : true }) },
      function (r) {
        if (!r || !r.ok || !r.id) { fail('登録できませんでした：' + ((r && r.error) || '不明')); return; }
        setTimeout(function () { poll(r.id); }, 1000);
      });
  }

  $('psStart').addEventListener('click', function () {
    mode = 'stock';
    vals = {};
    if (needPick()) { staffLabel = ''; drawPeople(); show('psWho'); }
    else { staffLabel = autoLabel(); openItem(0, false); }
  });
  $('psMove').addEventListener('click', function () {
    mode = 'move';
    vals = {};
    if (needPick()) { staffLabel = ''; drawPeople(); show('psWho'); }
    else { staffLabel = autoLabel(); openItem(0, false); }
  });
  $('psBackWho').addEventListener('click', function (e) { e.preventDefault(); show('psMenu'); });
  $('psClose').addEventListener('click', function () {
    var a = document.querySelector('.home > .ubar a.uhome');
    if (a) a.click(); else location.href = '?view=home';
  });

  try {
    var qs = new URLSearchParams(location.search), q = qs.get('pstbl'), qd = qs.get('psdiff');
    if (qd) {
      if (drawDiff(qd)) show('psDiff');
    } else if (q) {
      doneAt = qs.get('at') || '';
      show('psDone');
      $('psDoneMsg').style.display = 'none';
      $('psClose').style.display = 'none';
      var hd = document.querySelectorAll('.hhead, .ubar');
      for (var hi = 0; hi < hd.length; hi++) hd[hi].style.display = 'none';
      $('psTbl').style.padding = '6px 8px 14px';
      drawTable(q);
    } else {
      loadLatest();
    }
  } catch (e) {}
}
function renderProcStockPage_(base, staff, dev) {
  var head = function (icon, name) {
    return '<div class="hhead"><span class="bmark">' + icon + '</span><span class="bname">' + name + '</span></div>';
  };
  var inBack = function (id) {
    return '<div class="ubar"><a class="uhome" id="' + id + '" href="javascript:void(0)">← 戻る</a></div>';
  };
  var C = {
    items: PROCSTOCK_ITEMS_,
    exec: 'https://script.google.com/macros/s/AKfycbzSxho3e4CHyAuoymGlzcVwGnLshGoCg53zY18laLrHMq5Cun_pBv8XgRsNxKMDxlKwUA/exec',
    key: 'kx7Q2p9mVt4Zr8'
  };
  return '<style>' + HOMECSS_ + EXPADCSS_ + PROCSTOCKCSS_ + '</style>' +
    '<div class="home">' + backBar_(base, staff, dev) +
    '<div class="ps">' +
      '<div id="psMenu">' + head('📦', 'プロセル在庫') +
        '<button type="button" class="exgo" id="psStart">お店　現在個数入力</button>' +
        '<button type="button" class="exgo psmove" id="psMove">🍅宅➡お店　在庫移動入力</button>' +
        '<button type="button" class="psnowbtn" id="psNowBtn">現在庫数</button>' +
      '</div>' +
      '<div id="psNow" style="display:none">' + inBack('psBackNow') + head('📦', '現在庫数') +
        '<div class="psnowwho" id="psNowWho"></div>' +
        '<div id="psNowTbl"></div>' +
      '</div>' +
      '<div id="psWho" style="display:none">' + inBack('psBackWho') + head('🙋', '入力する人') +
        '<div class="pshint">入力する人を選択してください😊</div>' +
        '<div class="pspeople" id="psPeople"></div>' +
      '</div>' +
      '<div id="psItem" style="display:none">' + inBack('psBackItem') + head('📦', 'お店　現在個数入力') +
        '<div class="psstep" id="psStep"></div>' +
        '<div class="psname" id="psName"></div>' +
        '<div class="pssub" id="psSub" style="display:none"></div>' +
        '<div class="exbox psbox" id="psBox"></div>' +
        '<div class="expad" id="psPad">' + EXPADHTML_ + '</div>' +
        '<button type="button" class="exgo" id="psOk">これでOK → 次へ</button>' +
        '<div class="pswho" id="psWho1"></div>' +
      '</div>' +
      '<div id="psList" style="display:none">' + inBack('psBackList') + head('📋', '入力した在庫') +
        '<div class="pswho" id="psWho2"></div>' +
        '<div class="pshint">修正したい品物は、押すと入力し直せます</div>' +
        '<div class="pslist" id="psRows"></div>' +
        '<button type="button" class="exgo" id="psSend">これで在庫を登録</button>' +
        '<div class="psst" id="psSt"></div>' +
      '</div>' +
      '<div id="psDiff" style="display:none">' + head('⚠️', 'プロセル在庫') +
        '<div id="psDiffTbl"></div>' +
        '<button type="button" class="exgo" id="psDiffNext">確認しました。補充の表へ</button>' +
      '</div>' +
      '<div id="psDone" style="display:none">' + head('✅', 'プロセル在庫') +
        '<div class="psdone" id="psDoneMsg"></div>' +
        '<div id="psTbl"></div>' +
        '<button type="button" class="exgo" id="psClose">確認しました。画面を閉じる</button>' +
      '</div>' +
    '</div></div>' +
    '<script>(' + procStockScript_.toString() + ')(' + JSON.stringify(C).replace(/</g, '\\u003c') + ');<\/script>';
}
