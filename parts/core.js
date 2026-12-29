// ★機械が作ったファイル（.githooks/zuko_split.py）。手で直さない＝直すのは code.js。
// どの画面でも要る部品（と、部品の間の文を元の順番のまま）

var EVENTS_FILENAME = 'events.json';
var CUR_WHO_ = '';
function roleSfx_(staff, dev) {
  if (typeof window !== 'undefined' && window.__SZ_AS_) return '&dev=1&as=' + encodeURIComponent(window.__SZ_AS_);
  var s = staff ? '&staff=1' : (dev ? '&dev=1' : '');
  if (CUR_WHO_) s += '&who=' + encodeURIComponent(CUR_WHO_);
  return s;
}
function authTestNow() {
  var f = getEventsFile_();
  f.setContent(f.getBlob().getDataAsString('UTF-8'));  
  Logger.log('OK: Drive書込テスト成功');
}
function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.action === 'push_events') {
    if (p.key !== EDIT_KEY) return _actionOut_({ ok: false, error: 'bad key' }, null);
    try {
      var body = (e.postData && e.postData.contents) || '';
      JSON.parse(body);  
      getEventsFile_().setContent(body);
      return _actionOut_({ ok: true }, null);
    } catch (err) {
      return _actionOut_({ ok: false, error: String(err) }, null);
    }
  }
  if (p.action === 'push_monitor') {
    if (p.key !== EDIT_KEY) return _actionOut_({ ok: false, error: 'bad key' }, null);
    try {
      var mbody = (e.postData && e.postData.contents) || '';
      JSON.parse(mbody);  
      getMonitorFile_(true).setContent(mbody);
      return _actionOut_({ ok: true }, null);
    } catch (err2) {
      return _actionOut_({ ok: false, error: String(err2) }, null);
    }
  }
  if (p.action === 'push_tiles') {
    if (p.key !== EDIT_KEY) return _actionOut_({ ok: false, error: 'bad key' }, null);
    try {
      var tbody = (e.postData && e.postData.contents) || '';
      JSON.parse(tbody);  
      getTileSettingsFile_().setContent(tbody);
      return _actionOut_({ ok: true }, null);
    } catch (err3) {
      return _actionOut_({ ok: false, error: String(err3) }, null);
    }
  }
  return _actionOut_({ ok: false, error: 'unknown action' }, null);
}
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action) return handleAction_(p);   
  var view = p.view || 'home';   
  var base = getBaseUrl_();
  var staff = (p.staff === '1' || p.staff === 'true');
  var dev = !staff && (p.dev === '1' || p.dev === 'true');
  var who = String(p.who || '').replace(/[^a-z]/g, '');
  var device = String(p.device || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40);
  CUR_WHO_ = staff ? who : '';
  var perms = getPerms_();
  var allow = personPerms_(perms, staff, dev, who);
  if (!viewAllowed_(view, allow)) view = 'home';
  try { logAccess_(who, roleName_(staff, dev, who), device, view); } catch (ig) {}
  var html, title;
  if (view === 'conflict') {
    title = '部屋＆担当 被り検出';
    var withNail = (p.nail === '1' || p.nail === 'true');
    try {
      var file = getEventsFile_();
      var d = JSON.parse(file.getBlob().getDataAsString('UTF-8'));
      var res = detect(d.events, withNail, d.date_from);
      var sres = detectStaff(d.events, d.date_from);   
      html = renderPage_(res.conflicts, res.meta, d, withNail, base, staff, dev, sres.conflicts);
    } catch (err) {
      html = renderError_(err, base, staff, dev);
    }
  } else if (view === 'lt') {
    title = 'TimeTree予約記入漏れ';
    html = renderLT_(base, staff, dev);
  } else if (view === 'notice') {
    title = '前日お知らせ 確認';
    try {
      var nfile = getNoticeFile_();
      var nd = JSON.parse(nfile.getBlob().getDataAsString('UTF-8'));
      title = nd.title || title;
      html = nd.body_html;
    } catch (nerr) {
      html = renderError_(nerr, base, staff, dev);
    }
  } else if (view === 'uriage') {
    title = '売上TimeTree転記';
    html = renderUriage_(base, staff, dev);
  } else if (view === 'unanswered') {
    title = 'LINE未回答＆返信待ち';
    html = renderUnanswered_(base, staff, dev);
  } else if (view === 'akijikan') {
    title = '空き時間検索';
    html = renderAkijikan_(base, staff, dev);
  } else if (view === 'procell') {
    title = 'プロセル 残り本数';                         
    html = renderProcell_(base, staff, dev);
  } else if (view === 'dokuritsu') {
    title = '独立画面';                                 
    html = renderDokuritsuPage_(base, staff, dev);
  } else if (view === 'kyakustat') {
    title = '客1234統計更新';                           
    html = renderKyakuStatPage_(base, staff, dev);
  } else if (view === 'claudeconn') {
    title = 'Claudeと接続';                             
    html = renderClaudeConnPage_(base, staff, dev);
  } else if (view === 'pcstatus') {
    title = '自宅PC';                                   
    html = renderPcStatus_(base, staff, dev);
  } else if (view === 'hachimitsu') {
    html = renderHoneyPage_(base, staff, dev);
  } else if (view === 'shophist') {
    title = 'T＆Tショップ履歴';                        
    html = renderShopHistPage_({ error: 'スーパーズコのアプリから開いてください😊' }, base, staff, dev);
  } else if (view === 'kanshi') {
    title = '自動監視';
    html = renderKanshi_(base, staff, dev, device);   
  } else if (view === 'zenjitsu') {
    title = '前日お知らせ';                             
    html = renderZenjitsuPage_(base, staff, dev);
  } else if (view === 'cost') {
    title = '台湾トマト 売上・コスト';                    
    html = renderCostPage_(base, staff, dev);
  } else if (view === 'koukoku') {
    title = '広告費管理';                                
    html = renderKoukoku_(base, staff, dev);
  } else if (view === 'timedsend') {
    title = '時間指定LINE送信';                          
    html = renderTimedSendPage_(base, staff, dev);
  } else if (view === 'bcast') {
    title = 'LINE一斉配信設定';                          
    html = renderBroadcastPage_(base, staff, dev);
  } else if (view === 'yoyaku') {
    title = '予約入力';                                  
    html = renderReservationHomePage_(base, staff, dev);
  } else if (view === 'procstock') {
    title = 'プロセル在庫';                             
    html = renderProcStockPage_(base, staff, dev);
  } else if (view === 'uriagebook') {
    title = 'TT売上帳簿';                               
    html = renderUriageBookPage_(base, staff, dev);
  } else if (view === 'manual') {
    title = 'マニュアル';                                      
    html = renderManualPage_(base, staff, dev);
  } else if (view === 'shomeiman') {
    title = '購入証明書の使い方';                              
    html = renderShomeiManualPage_(base, staff, dev);
  } else if (view === 'ubman') {
    title = 'TT売上帳簿の使い方';                              
    html = renderUbManualPage_(base, staff, dev);
  } else if (view === 'browlash') {
    title = '眉・マツエクをお知らせに出す';                      
    html = renderBrowLashManualPage_(base, staff, dev);
  } else if (view === 'linereply') {
    title = 'LINEにすぐ返信できない';                                  
    html = renderLineReplyManualPage_(base, staff, dev);
  } else if (view === 'wifiman') {
    title = 'お店のWi-Fiの設定';                              
    html = renderWifiManualPage_(base, staff, dev);
  } else if (view === 'shomeisho') {
    title = '購入証明書作成';                                 
    html = renderShomeishoPage_(base, staff, dev);
  } else if (view === 'mita') {
    title = 'お知らせ見てくれた？';                       
    html = renderMitaPage_({ error: 'スーパーズコのアプリから開いてください😊' }, base, staff, dev);
  } else if (view === 'permlist') {
    title = 'スタッフごと表示一覧';                               
    html = renderPermListPage_(base, staff, dev);
  } else if (view === 'foldertest') {
    title = 'フォルダのテスト';                                   
    html = renderFolderTestPage_(base, staff, dev);
  } else if (view === 'facebook') {
    title = 'フェイズコブック';                                       
    html = renderFacebookPage_(base, staff, dev);
  } else if (view === 'insta') {
    title = 'インズコグラム';                                 
    html = renderInstaPage_(base, staff, dev);
  } else if (view === 'threads') {
    title = 'スレッズコ';                                   
    html = renderThreadsPage_(base, staff, dev);
  } else if (view === 'yform') {
    title = '新規予約情報記入用紙';                           
    html = renderYformPage_(base, staff, dev);
  } else if (view === 'telsearch') {
    title = '電話番号検索';                                   
    html = renderTelSearchPage_(base, staff, dev);
  } else if (view === 'no31review') {
    title = 'No31 評價確認';                                 
    html = renderNo31ReviewPage_(base, staff, dev);
  } else if (view === 'hanbai') {
    title = 'No31 販売管理';                                 
    html = renderHanbaiPage_(base, staff, dev);
  } else if (view === 'gumicha') {
    title = 'グミ茶 販売管理';                               
    html = renderHanbaiPage_(base, staff, dev, 'gumicha');
  } else if (view === 'procamp') {
    title = 'プロセル頭キャリスト';                     
    html = renderProcampPage_({ error: 'スーパーズコのアプリから開いてください😊' }, {}, base, staff, dev);
  } else if (view === 'yoyaku_sejutsugo') {
    title = '施術後の予約';                              
    html = renderAfterTreatmentPage_(base, staff, dev, who);
  } else if (view === 'yoyaku_new') {
    title = '新規予約入力';                              
    html = renderNewReservationPage_(base, staff, dev);
  } else if (view === 'yoyaku_kizon') {
    title = '既存の予約';                                
    html = renderExistingPage_(base, staff, dev, '予約');
  } else if (view === 'yoyaku_henkou') {
    title = '既存の変更';                                
    html = renderExistingPage_(base, staff, dev, '変更');
  } else {
    title = staff ? 'TTスーパーズコ（スタッフ版）' : (dev ? 'TTスーパーズコ（開発版）' : 'TTスーパーズコ');
    html = renderHome_(base, staff, dev, who);
  }
  return HtmlService.createHtmlOutput(html)
    .setTitle(title)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
var EDIT_KEY = 'kx7Q2p9mVt4Zr8';
var QUEUE_PROP = 'EDIT_QUEUE';
function _jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
function _actionOut_(obj, callback) {
  if (callback) {
    var cb = String(callback).replace(/[^A-Za-z0-9_$.]/g, '');
    return ContentService.createTextOutput(cb + '(' + JSON.stringify(obj) + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return _jsonOut_(obj);
}
function _queueGet_() {
  var raw = PropertiesService.getScriptProperties().getProperty(QUEUE_PROP);
  return raw ? JSON.parse(raw) : [];
}
function _queueSet_(q) {
  if (q.length > 50) q = q.slice(q.length - 50);   
  PropertiesService.getScriptProperties().setProperty(QUEUE_PROP, JSON.stringify(q));
}
function _eventsJsonp_(p) {
  var cb = String(p.callback || 'cb').replace(/[^A-Za-z0-9_$.]/g, '');
  var payload;
  try {
    var file = getEventsFile_();
    payload = JSON.parse(file.getBlob().getDataAsString('UTF-8'));
  } catch (e) {
    payload = { error: String(e), events: [], date_from: '' };
  }
  return ContentService.createTextOutput(cb + '(' + JSON.stringify(payload) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
function _ltJsonp_(p) {
  var cb = String(p.callback || 'cb').replace(/[^A-Za-z0-9_$.]/g, '');
  var payload;
  try {
    payload = JSON.parse(getLtFile_().getBlob().getDataAsString('UTF-8'));
  } catch (e) {
    payload = { error: String(e) };
  }
  return ContentService.createTextOutput(cb + '(' + JSON.stringify(payload) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
function _uriageJsonp_(p) {
  var cb = String(p.callback || 'cb').replace(/[^A-Za-z0-9_$.]/g, '');
  var payload;
  try {
    payload = JSON.parse(getUriageFile_().getBlob().getDataAsString('UTF-8'));
  } catch (e) {
    payload = { error: String(e) };
  }
  return ContentService.createTextOutput(cb + '(' + JSON.stringify(payload) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
function _unansweredJsonp_(p) {
  var cb = String(p.callback || 'cb').replace(/[^A-Za-z0-9_$.]/g, '');
  var payload;
  try {
    payload = JSON.parse(getUnansweredFile_().getBlob().getDataAsString('UTF-8'));
  } catch (e) {
    payload = { error: String(e) };
  }
  return ContentService.createTextOutput(cb + '(' + JSON.stringify(payload) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
function _akijikanJsonp_(p) {
  var cb = String(p.callback || 'cb').replace(/[^A-Za-z0-9_$.]/g, '');
  var payload;
  try {
    payload = JSON.parse(getAkijikanFile_().getBlob().getDataAsString('UTF-8'));
  } catch (e) {
    payload = { error: String(e) };
  }
  return ContentService.createTextOutput(cb + '(' + JSON.stringify(payload) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
function _kanshiJsonp_(p) {
  var cb = String(p.callback || 'cb').replace(/[^A-Za-z0-9_$.]/g, '');
  var payload;
  var gate = kanshiGate_(p.device);      
  if (!gate.ok) {
    payload = { error: gate.error, locked: true, groups: [] };
  } else {
    try {
      payload = JSON.parse(getMonitorFile_().getBlob().getDataAsString('UTF-8'));
    } catch (e) {
      payload = { error: String(e), groups: [] };
    }
  }
  return ContentService.createTextOutput(cb + '(' + JSON.stringify(payload) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
var KANSHI_DEV_PROP_ = 'KANSHI_DEVICE';
function kanshiOwner_() {
  try {
    var raw = PropertiesService.getScriptProperties().getProperty(KANSHI_DEV_PROP_);
    var d = raw ? JSON.parse(raw) : null;
    return (d && d.device) ? d : null;
  } catch (e) { return null; }
}
function kanshiGate_(device) {
  device = String(device || '').trim();
  if (!device) {
    return { ok: false, error: 'スマホ用のURL（ttsuperzuco.github.io/tt/）から開いてください😊' };
  }
  var lock = LockService.getScriptLock();
  try { lock.tryLock(10000); } catch (ig) {}
  try {
    var cur = kanshiOwner_();
    if (!cur) {
      PropertiesService.getScriptProperties().setProperty(KANSHI_DEV_PROP_,
        JSON.stringify({ device: device, at: new Date().toISOString() }));
      return { ok: true, claimed: true };
    }
    if (cur.device === device) return { ok: true };
    return { ok: false, error: 'この画面は、登録したスマホからだけ開けます。'
      + '（機種変更した時は、自宅PCの自動監視で「登録し直す」を押してください😊）' };
  } finally {
    try { lock.releaseLock(); } catch (ig2) {}
  }
}
function _kanshiDevResetJsonp_(p) {
  var cb = String(p.callback || 'cb').replace(/[^A-Za-z0-9_$.]/g, '');
  var out;
  if (!_pwRateOk_()) {
    out = { ok: false, error: '試行回数が多すぎます。少し待ってから試してください🙇' };
  } else {
    var cur = kanshiOwner_();
    var byPw = String(p.pw || '') === getStaffPassword_();
    var byOwner = !!(cur && cur.device && cur.device === String(p.device || '').trim());
    if (!byPw && !byOwner) {
      out = { ok: false, error: '解除できません（自宅PCか、いま登録中のスマホから押してください🙇）。' };
    } else {
      PropertiesService.getScriptProperties().deleteProperty(KANSHI_DEV_PROP_);
      out = { ok: true, msg: '登録を解除しました。次に自動監視を開いたスマホが持ち主になります。' };
    }
  }
  return ContentService.createTextOutput(cb + '(' + JSON.stringify(out) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
function _kanshiDevInfoJsonp_(p) {
  var cb = String(p.callback || 'cb').replace(/[^A-Za-z0-9_$.]/g, '');
  var out;
  if (!_pwRateOk_() || String(p.pw || '') !== getStaffPassword_()) {
    out = { ok: false, error: 'この情報は自宅PCからだけ見られます。' };
  } else {
    var cur = kanshiOwner_();
    out = { ok: true, device: cur ? cur.device : '', at: cur ? cur.at : '' };
  }
  return ContentService.createTextOutput(cb + '(' + JSON.stringify(out) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
function _tileSettingsJsonp_(p) {
  var cb = String(p.callback || 'cb').replace(/[^A-Za-z0-9_$.]/g, '');
  var d = {};
  try { d = JSON.parse(getTileSettingsFile_().getBlob().getDataAsString('UTF-8')) || {}; } catch (ignore) { d = {}; }
  var payload = { tiles: _tilesFromCfg_(d), perms: _permsFromCfg_(d), people: _peopleFromCfg_(d),
                  labels: _labelsFromCfg_(d), resets: _resetsFromCfg_(d), claimed: _claimedFromCfg_(d),
                  order: _orderFromCfg_(d),
                  pcHidden: (Array.isArray(d.pcHidden) ? d.pcHidden : []) };
  return ContentService.createTextOutput(cb + '(' + JSON.stringify(payload) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
function _tilesFromCfg_(d) {
  return (d && d.tiles && typeof d.tiles === 'object') ? d.tiles : DEFAULT_TILE_SETTINGS_;
}
function _permsFromCfg_(d) {
  var people = _peopleFromCfg_(d);
  var perms = defaultPerms_(people);
  var saved = d && d.perms;
  if (saved && typeof saved === 'object') {
    for (var i = 0; i < people.length; i++) {
      var pid = people[i];
      if (saved[pid] && typeof saved[pid] === 'object') {
        for (var t in saved[pid]) perms[pid][t] = !!saved[pid][t];
      }
    }
  }
  return perms;
}
function _resetsFromCfg_(d) {
  var r = d && d.resets;
  return (r && typeof r === 'object') ? r : {};
}

var DEFAULT_STAFF_PASSWORD_ = 'ズコ';
function getStaffPassword_() {
  try {
    var file = getTileSettingsFile_();
    var d = JSON.parse(file.getBlob().getDataAsString('UTF-8'));
    if (d && typeof d.staffPassword === 'string' && d.staffPassword) return d.staffPassword;
  } catch (ignore) {}
  return DEFAULT_STAFF_PASSWORD_;
}
var PW_ATTEMPTS_PROP_ = 'PW_ATTEMPTS';
var PW_RATE_WINDOW_MS_ = 60000, PW_RATE_LIMIT_ = 10;
function _pwRateOk_() {
  var raw = PropertiesService.getScriptProperties().getProperty(PW_ATTEMPTS_PROP_);
  var arr = raw ? JSON.parse(raw) : [];
  var now = Date.now();
  arr = arr.filter(function (t) { return (now - t) < PW_RATE_WINDOW_MS_; });
  var ok = arr.length < PW_RATE_LIMIT_;
  arr.push(now);
  if (arr.length > 30) arr = arr.slice(arr.length - 30);
  PropertiesService.getScriptProperties().setProperty(PW_ATTEMPTS_PROP_, JSON.stringify(arr));
  return ok;
}
function _checkPwJsonp_(p) {
  var cb = String(p.callback || 'cb').replace(/[^A-Za-z0-9_$.]/g, '');
  var out;
  if (!_pwRateOk_()) {
    out = { ok: false, error: '試行回数が多すぎます。少し待ってから試してください🙇' };
  } else {
    out = { ok: String(p.pw || '') === getStaffPassword_() };
  }
  return ContentService.createTextOutput(cb + '(' + JSON.stringify(out) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
function _validRoom_(toCal, toLabel) {
  for (var name in ROOMS_) {
    var r = ROOMS_[name];
    if (String(r.cal) === String(toCal) && String(r.label) === String(toLabel)) return true;
  }
  return false;
}
function _isCurrentConflict_(cal, eventId) {
  try {
    var file = getEventsFile_();
    var d = JSON.parse(file.getBlob().getDataAsString('UTF-8'));
    var res = detect(d.events, true, d.date_from);   
    var conflicts = res.conflicts || [];
    for (var i = 0; i < conflicts.length; i++) {
      var c = conflicts[i];
      if ((String(c.a_cal_id) === String(cal) && c.a_event_id === eventId) ||
          (String(c.b_cal_id) === String(cal) && c.b_event_id === eventId)) return true;
    }
  } catch (e) {   }
  return false;
}
var RATE_WINDOW_MS_ = 60000, RATE_LIMIT_ = 5;
function _rateOk_(q) {
  var now = Date.now();
  var recent = q.filter(function (c) {
    var t = Date.parse(c.ts || '');
    return !isNaN(t) && (now - t) < RATE_WINDOW_MS_;
  });
  return recent.length < RATE_LIMIT_;
}
var KANSHI_CTL_KEYS_ = [
  'db_backup', 'db_backup_full', 'program_backup',
  'line_stats_timetree_check', 'ripihoryu_auto',
  'line_prefetch', 'timetree_prefetch', 'edit_worker_watchdog',
  'lt_match', 'lt_miss_watch', 'sales_timetree_transfer',
  'line_shinki_watch', 'line_yoyaku_kakutei',
  'edit_worker', 'conflict_watcher', 'super_link',
  'travel_group', 'power_schedule', 'idle_guard', 'potcoin_stake', 'restore',
  'tile_settings',   
  'lt_auto_verify',  
  'ai_usage_record', 
  'phone_token_memo', 
  'stale_cleanup',   
  'kanshi_device'    
];
var KANSHI_CTL_ACTS_ = ['on', 'off', 'run', 'setval'];
function _validKanshiCtl_(key, act) {
  return KANSHI_CTL_KEYS_.indexOf(String(key)) >= 0 && KANSHI_CTL_ACTS_.indexOf(String(act)) >= 0;
}
function _submitToQueue_(q, op, fields) {
  if (op === 'kanshi_ctl') {
    if (!_rateOk_(q)) return { ok: false, error: '依頼が集中しています。少し待ってから試してください🙇' };
    var owner = kanshiOwner_();
    if (!owner || !owner.device || owner.device !== String(fields.device || '').trim()) {
      return { ok: false, error: 'このスマホは登録されていません。' };
    }
    if (!_validKanshiCtl_(fields.ctl_key, fields.ctl_act)) {
      return { ok: false, error: 'この項目は外からは操作できません。' };
    }
    var kid = 'k' + Date.now() + Math.floor(Math.random() * 1000);
    q.push({ id: kid, ts: new Date().toISOString(), op: op,
      ctl_key: String(fields.ctl_key), ctl_act: String(fields.ctl_act),
      ctl_val: String(fields.ctl_val || ''),
      who: fields.who || '', role: fields.role || '', device: fields.device || '',
      status: 'pending', result: '' });
    _queueSet_(q);
    return { ok: true, id: kid };
  }
  if (op === 'movecal') {
    if (!_rateOk_(q)) return { ok: false, error: '依頼が集中しています。少し待ってから試してください🙇' };
    if (!_validRoom_(fields.to_cal, fields.to_label)) return { ok: false, error: '移動先が不正です。' };
    if (!_isCurrentConflict_(fields.cal, fields.event)) {
      return { ok: false, error: 'この予定は現在、被り検出に出ていません。画面を更新してからもう一度試してもらえると嬉しいです🙇' };
    }
  } else if (!_rateOk_(q)) {
    return { ok: false, error: '依頼が集中しています。少し待ってから試してください🙇' };
  }
  var id = 'c' + Date.now() + Math.floor(Math.random() * 1000);
  q.push({ id: id, ts: new Date().toISOString(), op: op,
    cal: fields.cal, event: fields.event, to_cal: fields.to_cal, to_label: fields.to_label,
    room: fields.room || '', title: fields.title || '', from_room: fields.from_room || '',
    new_fruit: fields.new_fruit || '',   
    who: fields.who || '', role: fields.role || '', device: fields.device || '',
    status: 'pending', result: '' });
  _queueSet_(q);
  return { ok: true, id: id };
}
function handleAction_(p) {
  if (p.action === 'events') return _eventsJsonp_(p);
  if (p.action === 'lt') return _ltJsonp_(p);
  if (p.action === 'uriage') return _uriageJsonp_(p);
  if (p.action === 'unanswered') return _unansweredJsonp_(p);
  if (p.action === 'akijikan') return _akijikanJsonp_(p);
  if (p.action === 'kanshi') return _kanshiJsonp_(p);
  if (p.action === 'kanshi_devreset') return _kanshiDevResetJsonp_(p);
  if (p.action === 'kanshi_devinfo') return _kanshiDevInfoJsonp_(p);
  if (p.action === 'tilesettings') return _tileSettingsJsonp_(p);
  if (p.action === 'checkpw') return _checkPwJsonp_(p);
  if (p.action === 'claim') return _claimJsonp_(p);
  if (p.action === 'hit') {   
    try {
      logAccess_(String(p.who || '').replace(/[^a-z]/g, ''), String(p.role || ''),
                 String(p.device || '').slice(0, 40), String(p.view || '').slice(0, 20));
    } catch (e) {}
    return _actionOut_({ ok: true }, p.callback);
  }
  if (p.key !== EDIT_KEY) return _actionOut_({ ok: false, error: 'bad key' }, p.callback);
  var lock = LockService.getScriptLock();
  try { lock.tryLock(10000); } catch (ig) {}
  var out;
  try {
    var q = _queueGet_();
    if (p.action === 'submit') {
      out = _submitToQueue_(q, p.op || 'movecal', {
        cal: p.cal, event: p.event, to_cal: p.to_cal, to_label: Number(p.to_label),
        room: p.room || '', title: p.title || '', from_room: p.from_room || '',
        new_fruit: p.new_fruit || '',   
        pw: p.pw || '', ctl_key: p.ctl_key || '', ctl_act: p.ctl_act || '', ctl_val: p.ctl_val || '',
        who: String(p.who || '').replace(/[^a-z]/g, ''), role: p.role || '', device: p.device || ''
      });
    } else if (p.action === 'pending') {
      out = { ok: true, pending: q.filter(function (c) { return c.status === 'pending'; }) };
    } else if (p.action === 'report') {
      for (var i = 0; i < q.length; i++) {
        if (q[i].id === p.id) {
          q[i].status = p.status || 'done';
          q[i].result = p.result || '';
          q[i].done_ts = new Date().toISOString();
        }
      }
      _queueSet_(q);
      out = { ok: true };
    } else if (p.action === 'status') {
      var c = null;
      for (var j = 0; j < q.length; j++) { if (q[j].id === p.id) { c = q[j]; break; } }
      out = { ok: true, status: c ? c.status : 'notfound', result: c ? c.result : '' };
    } else if (p.action === 'drainlog') {   
      var propsL = PropertiesService.getScriptProperties();
      var rawL = propsL.getProperty(ACCESS_LOG_PROP_);
      var arrL = rawL ? JSON.parse(rawL) : [];
      propsL.deleteProperty(ACCESS_LOG_PROP_);
      out = { ok: true, access: arrL };
    } else {
      out = { ok: false, error: 'unknown action' };
    }
  } finally {
    try { lock.releaseLock(); } catch (ig2) {}
  }
  return _actionOut_(out, p.callback);
}
function uiSubmitMove(cal, event, toCal, toLabel, room, title, who, device, fromRoom) {
  var lock = LockService.getScriptLock();
  try { lock.tryLock(10000); } catch (ig) {}
  try {
    var q = _queueGet_();
    return _submitToQueue_(q, 'movecal', {
      cal: cal, event: event, to_cal: toCal, to_label: Number(toLabel), room: room, title: title,
      from_room: fromRoom || '', who: String(who || '').replace(/[^a-z]/g, ''), role: '', device: device || ''
    });
  } finally {
    try { lock.releaseLock(); } catch (ig2) {}
  }
}
function uiSubmitMoveStaff(cal, event, newFruit, who, device) {
  var lock = LockService.getScriptLock();
  try { lock.tryLock(10000); } catch (ig) {}
  try {
    var q = _queueGet_();
    return _submitToQueue_(q, 'movestaff', {
      cal: cal, event: event, new_fruit: newFruit,
      who: String(who || '').replace(/[^a-z]/g, ''), role: '', device: device || ''
    });
  } finally {
    try { lock.releaseLock(); } catch (ig2) {}
  }
}
function uiStatus(id) {
  var q = _queueGet_();
  for (var i = 0; i < q.length; i++) {
    if (q[i].id === id) return { status: q[i].status, result: q[i].result || '' };
  }
  return { status: 'notfound', result: '' };
}
function uiSubmitUriage() {
  return _uriageSubmit_('uriage');
}
function uiSubmitUriageFix() {
  return _uriageSubmit_('uriage_fix');
}
function _uriageSubmit_(op) {
  var lock = LockService.getScriptLock();
  try { lock.tryLock(10000); } catch (ig) {}
  try {
    var q = _queueGet_();
    var id = 'u' + Date.now() + Math.floor(Math.random() * 1000);
    q.push({ id: id, ts: new Date().toISOString(), op: op,
      status: 'pending', result: '' });
    _queueSet_(q);
    return id;
  } finally {
    try { lock.releaseLock(); } catch (ig2) {}
  }
}
function getBaseUrl_() {
  try {
    var u = ScriptApp.getService().getUrl();
    if (u) return u;
  } catch (e) {}
  return 'https://script.google.com/macros/s/AKfycbzSxho3e4CHyAuoymGlzcVwGnLshGoCg53zY18laLrHMq5Cun_pBv8XgRsNxKMDxlKwUA/exec';
}
function getEventsFile_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('EVENTS_FILE_ID');
  if (id) {
    try { return DriveApp.getFileById(id); } catch (ignore) {   }
  }
  var it = DriveApp.getFilesByName(EVENTS_FILENAME);
  var newest = null;
  while (it.hasNext()) {
    var f = it.next();
    if (!newest || f.getLastUpdated() > newest.getLastUpdated()) newest = f;
  }
  if (!newest) {
    throw new Error('events.json がドライブに見つかりません。自宅PCで export_events.py を実行し、Googleドライブの同期を待ってください🙇');
  }
  props.setProperty('EVENTS_FILE_ID', newest.getId());
  return newest;
}
var NOTICE_FILENAME = 'notice_compare.json';
function getNoticeFile_() {
  var it = DriveApp.getFilesByName(NOTICE_FILENAME);
  var newest = null;
  while (it.hasNext()) {
    var f = it.next();
    if (!newest || f.getLastUpdated() > newest.getLastUpdated()) newest = f;
  }
  if (!newest) {
    throw new Error('notice_compare.json がドライブに見つかりません。自宅PCから書き出してください🙇');
  }
  return newest;
}
var LT_FILENAME = 'lt_match.json';
function getLtFile_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('LT_FILE_ID');
  if (id) {
    try { return DriveApp.getFileById(id); } catch (ignore) {   }
  }
  var it = DriveApp.getFilesByName(LT_FILENAME);
  var newest = null;
  while (it.hasNext()) {
    var f = it.next();
    if (!newest || f.getLastUpdated() > newest.getLastUpdated()) newest = f;
  }
  if (!newest) {
    throw new Error('lt_match.json がドライブに見つかりません。自宅PCで「予約照合」を実行（export_lt_super.py）し、Googleドライブの同期を待ってください🙇');
  }
  props.setProperty('LT_FILE_ID', newest.getId());
  return newest;
}
var URIAGE_FILENAME = 'uriage.json';
function getUriageFile_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('URIAGE_FILE_ID');
  if (id) {
    try { return DriveApp.getFileById(id); } catch (ignore) {   }
  }
  var it = DriveApp.getFilesByName(URIAGE_FILENAME);
  var newest = null;
  while (it.hasNext()) {
    var f = it.next();
    if (!newest || f.getLastUpdated() > newest.getLastUpdated()) newest = f;
  }
  if (!newest) {
    throw new Error('uriage.json がドライブに見つかりません。自宅PCで export_uriage.py を実行し、Googleドライブの同期を待ってください🙇');
  }
  props.setProperty('URIAGE_FILE_ID', newest.getId());
  return newest;
}
var UNANSWERED_FILENAME = 'unanswered.json';
function getUnansweredFile_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('UNANSWERED_FILE_ID');
  if (id) {
    try { return DriveApp.getFileById(id); } catch (ignore) {   }
  }
  var it = DriveApp.getFilesByName(UNANSWERED_FILENAME);
  var newest = null;
  while (it.hasNext()) {
    var f = it.next();
    if (!newest || f.getLastUpdated() > newest.getLastUpdated()) newest = f;
  }
  if (!newest) {
    throw new Error('unanswered.json がドライブに見つかりません。自宅PCで export_unanswered_super.py を実行し、Googleドライブの同期を待ってください🙇');
  }
  props.setProperty('UNANSWERED_FILE_ID', newest.getId());
  return newest;
}
var AKIJIKAN_FILENAME = 'akijikan.json';
var PROCELL_FILENAME = 'procell.json';
function getProcellFile_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('PROCELL_FILE_ID');
  if (id) {
    try { return DriveApp.getFileById(id); } catch (ignore) {   }
  }
  var it = DriveApp.getFilesByName(PROCELL_FILENAME);
  var newest = null;
  while (it.hasNext()) {
    var f = it.next();
    if (!newest || f.getLastUpdated() > newest.getLastUpdated()) newest = f;
  }
  if (!newest) throw new Error(PROCELL_FILENAME + ' が見つかりません（自宅PCで書き出してください🙇）。');
  props.setProperty('PROCELL_FILE_ID', newest.getId());
  return newest;
}
var PCSTATUS_FILENAME = 'pc_status.json';
function getPcStatusFile_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('PCSTATUS_FILE_ID');
  if (id) {
    try { return DriveApp.getFileById(id); } catch (ignore) {   }
  }
  var it = DriveApp.getFilesByName(PCSTATUS_FILENAME);
  var newest = null;
  while (it.hasNext()) {
    var f = it.next();
    if (!newest || f.getLastUpdated() > newest.getLastUpdated()) newest = f;
  }
  if (!newest) throw new Error(PCSTATUS_FILENAME + ' が見つかりません（自宅PCで書き出してください🙇）。');
  props.setProperty('PCSTATUS_FILE_ID', newest.getId());
  return newest;
}
function getAkijikanFile_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('AKIJIKAN_FILE_ID');
  if (id) {
    try { return DriveApp.getFileById(id); } catch (ignore) {   }
  }
  var it = DriveApp.getFilesByName(AKIJIKAN_FILENAME);
  var newest = null;
  while (it.hasNext()) {
    var f = it.next();
    if (!newest || f.getLastUpdated() > newest.getLastUpdated()) newest = f;
  }
  if (!newest) {
    throw new Error('akijikan.json がドライブに見つかりません。自宅PCで export_akijikan_super.py を実行し、Googleドライブの同期を待ってください🙇');
  }
  props.setProperty('AKIJIKAN_FILE_ID', newest.getId());
  return newest;
}
var MONITOR_FILENAME = 'monitor.json';
function getMonitorFile_(createIfMissing) {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('MONITOR_FILE_ID');
  if (id) {
    try { return DriveApp.getFileById(id); } catch (ignore) {   }
  }
  var it = DriveApp.getFilesByName(MONITOR_FILENAME);
  var newest = null;
  while (it.hasNext()) {
    var f = it.next();
    if (!newest || f.getLastUpdated() > newest.getLastUpdated()) newest = f;
  }
  if (!newest && createIfMissing) {
    var parents = getEventsFile_().getParents();
    var folder = parents.hasNext() ? parents.next() : DriveApp.getRootFolder();
    newest = folder.createFile(MONITOR_FILENAME, '{}', 'application/json');
  }
  if (!newest) {
    throw new Error('monitor.json がドライブに見つかりません。自宅PCで export_monitor_super.py を実行してください🙇');
  }
  props.setProperty('MONITOR_FILE_ID', newest.getId());
  return newest;
}
var TILE_SETTINGS_FILENAME = 'tile_settings.json';
function getTileSettingsFile_() {
  var it = DriveApp.getFilesByName(TILE_SETTINGS_FILENAME);
  var newest = null;
  while (it.hasNext()) {
    var f = it.next();
    if (!newest || f.getLastUpdated() > newest.getLastUpdated()) newest = f;
  }
  if (!newest) throw new Error('tile_settings.json 未生成');
  return newest;
}
var DEFAULT_TILE_SETTINGS_ = {
  conflict:   { exec: true, staff: true },
  lt:         { exec: true, staff: true },
  uriage:     { exec: true, staff: false },
  unanswered: { exec: true, staff: true },
  akijikan:   { exec: false, staff: false },  
  links:      { exec: true, staff: true },    
  ttapp:      { exec: true, staff: true },     
  kanshi:     { exec: false, staff: false },
  zenjitsu:   { exec: true, staff: true },
  rireki:     { exec: false, staff: false },   
  cost:       { exec: false, staff: false },
  koukoku:    { exec: false, staff: false },
  claudetools: { exec: false, staff: false },
  procell:    { exec: false, staff: false },
  pcstatus:   { exec: false, staff: false },
  kyakustat: { exec: false, staff: false },   
  claudeconn: { exec: false, staff: false },   
  bcast:      { exec: false, staff: false },
  sejutsugo:  { exec: true, staff: true },
  sgline:     { exec: true, staff: true },
  kizon:      { exec: false, staff: false },
  timetree:   { exec: false, staff: false },
  shophist:   { exec: false, staff: false },
  procstock:  { exec: false, staff: false },
  uriagebook: { exec: false, staff: false },
  hanbai:     { exec: true, staff: true },
  gumicha:    { exec: true, staff: true },
  hachimitsu: { exec: false, staff: false },
  threads:    { exec: false, staff: false },
  insta:      { exec: false, staff: false },
  facebook:   { exec: false, staff: false },
  no31review: { exec: false, staff: false },
  yform:      { exec: true, staff: true },
  telsearch:  { exec: false, staff: false },   
  mita:       { exec: true, staff: true },
  shomeisho:  { exec: true, staff: true },
  wifiman:    { exec: false, staff: false },
  shomeiman:  { exec: false, staff: false },
  ubman:      { exec: false, staff: false },   
  linereply:  { exec: false, staff: false },
  browlash:   { exec: false, staff: false },
  manual:     { exec: false, staff: false }
};
var DEFAULT_TILE_ORDER_ = ['conflict', 'lt', 'uriage', 'unanswered', 'akijikan', 'links', 'ttapp', 'rireki', 'kanshi', 'zenjitsu', 'cost', 'koukoku', 'bcast', 'yoyaku', 'procell', 'pcstatus', 'sejutsugo', 'sgline', 'kizon', 'timetree', 'shophist', 'procstock', 'hanbai', 'gumicha', 'no31review', 'telsearch', 'yform', 'hachimitsu', 'threads', 'insta', 'facebook', 'mita', 'uriagebook', 'shomeisho', 'foldertest', 'wifiman', 'manual', 'shomeiman', 'ubman', 'linereply', 'browlash', 'dokuritsu', 'claudeconn', 'kyakustat'];
function getTileSettings_() {
  try {
    var file = getTileSettingsFile_();
    var d = JSON.parse(file.getBlob().getDataAsString('UTF-8'));
    if (d && d.tiles && typeof d.tiles === 'object') return d.tiles;
  } catch (ignore) {}
  return DEFAULT_TILE_SETTINGS_;
}
var PEOPLE_ = ['kanbu', 'ringo', 'mikan', 'olive', 'mango', 'coconut', 'pine', 'reception', 'reception_sp'];
var PERSON_LABEL_ = {
  kanbu: '🍅トマト', ringo: '🍎りんご', mikan: '🍊みかん', olive: '🫒オリーブ',
  mango: '🥭マンゴー', coconut: '🥥ココナッツ', pine: '🍍パイン',
  reception: 'お店受付PC', reception_sp: 'お店スマホ'
};
function defaultPerms_(people) {
  var list = people || PEOPLE_;
  var perms = {};
  for (var i = 0; i < list.length; i++) {
    perms[list[i]] = { conflict: true, lt: false, uriage: false, unanswered: false, akijikan: false, links: true, ttapp: true, rireki: false, kanshi: false, zenjitsu: true, yoyaku: true, sejutsugo: true, sgline: true, procstock: false, hanbai: true, mita: true, shomeisho: true, yform: true };   
  }
  return perms;
}
function _peopleFromCfg_(d) {
  var ids = PEOPLE_.slice();
  var extra = (d && d.extraPeople && d.extraPeople.length) ? d.extraPeople : [];
  for (var i = 0; i < extra.length; i++) {
    if (extra[i] && extra[i].id && ids.indexOf(extra[i].id) < 0) ids.push(extra[i].id);
  }
  return ids;
}
function _labelsFromCfg_(d) {
  var labels = {};
  for (var k in PERSON_LABEL_) labels[k] = PERSON_LABEL_[k];
  var extra = (d && d.extraPeople && d.extraPeople.length) ? d.extraPeople : [];
  for (var i = 0; i < extra.length; i++) {
    if (extra[i] && extra[i].id) labels[extra[i].id] = extra[i].label || extra[i].id;
  }
  return labels;
}

function _claimedFromCfg_(d) {
  var c = d && d.claimed;
  return (c && typeof c === 'object') ? c : {};
}
function _claimJsonp_(p) {
  var cb = String(p.callback || 'cb').replace(/[^A-Za-z0-9_$.]/g, '');
  var out;
  var lock = LockService.getScriptLock();
  try { lock.tryLock(10000); } catch (ig) {}
  try {
    var pid = String(p.pid || '').trim();
    var device = String(p.device || '').trim();
    if (!pid || !device) {
      out = { ok: false, error: '不正な要求です' };
    } else {
      var file = getTileSettingsFile_();
      var d = JSON.parse(file.getBlob().getDataAsString('UTF-8')) || {};
      var claimed = (d.claimed && typeof d.claimed === 'object') ? d.claimed : {};
      var cur = claimed[pid];
      if (cur && cur.device && cur.device !== device) {
        out = { ok: false, error: 'すでに他の人が選択しています。再読込してから、もう一度選択してください🙇' };
      } else {
        claimed[pid] = { device: device, label: String(p.label || ''), at: Date.now() };
        d.claimed = claimed;
        file.setContent(JSON.stringify(d));
        out = { ok: true };
      }
    }
  } catch (e) {
    out = { ok: false, error: String(e) };
  } finally {
    try { lock.releaseLock(); } catch (ig) {}
  }
  return ContentService.createTextOutput(cb + '(' + JSON.stringify(out) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
function getPerms_() {
  try {
    var file = getTileSettingsFile_();
    var d = JSON.parse(file.getBlob().getDataAsString('UTF-8'));
    return _permsFromCfg_(d);
  } catch (ignore) {
    return defaultPerms_();
  }
}
function getResets_() {
  try {
    var file = getTileSettingsFile_();
    var d = JSON.parse(file.getBlob().getDataAsString('UTF-8'));
    var r = d && d.resets;
    return (r && typeof r === 'object') ? r : {};
  } catch (ignore) { return {}; }
}
function personPerms_(perms, staff, dev, who) {
  if (dev) return null;   
  var pid = staff ? String(who || '') : 'kanbu';
  return (perms && perms[pid]) || { conflict: true, lt: false, uriage: false, unanswered: false, akijikan: false, links: false, rireki: false, kanshi: false, zenjitsu: true };
}
function viewAllowed_(view, allow) {
  if (view === 'home' || view === 'notice') return true;
  if (!allow) return true;   
  if (view === 'yoyaku' || view === 'yoyaku_new') return allow['yoyaku'] === true;
  if (view === 'yoyaku_sejutsugo' && typeof location !== 'undefined' && /[?&]mode=line(&|$)/.test(location.search))
    return allow['sgline'] === true;
  if (view === 'yoyaku_sejutsugo') return allow['sejutsugo'] === true;
  if (view === 'yoyaku_kizon') return allow['kizon'] === true || allow['timetree'] === true;
  if (view === 'yoyaku_henkou') return allow['yoyaku_henkou'] === true || allow['timetree'] === true;
  return allow[view] === true;
}
var ACCESS_LOG_PROP_ = 'ACCESS_LOG';
function roleName_(staff, dev, who, labels) {
  if (dev) return '開発';
  if (!staff) return '社長(幹部)';
  var L = labels || PERSON_LABEL_;
  return L[who] || ('スタッフ(' + (who || '未選択') + ')');
}
function logAccess_(who, role, device, view) {
  var props = PropertiesService.getScriptProperties();
  var raw = props.getProperty(ACCESS_LOG_PROP_);
  var arr = raw ? JSON.parse(raw) : [];
  arr.push({ ts: new Date().toISOString(), who: who || '', role: role || '',
             device: device || '', view: view || '' });
  if (arr.length > 300) arr = arr.slice(arr.length - 300);   
  props.setProperty(ACCESS_LOG_PROP_, JSON.stringify(arr));
}
var CIRCLED = ['①','②','③','④','⑤','⑥','⑦','⑧','⑨','⑩','⑪','⑫','⑬','⑭','⑮','⑯','⑰','⑱','⑲','⑳'];
function circled_(n) { return (n >= 1 && n <= CIRCLED.length) ? CIRCLED[n - 1] : (n + '.'); }
var ROOM_COLORS_ = { 'FREEDOM': '#2ecc87', 'COSMOS': '#3dc2c8', 'HAPPY': '#e73b3b',
                     'LUCKY': '#fdc02d', 'STAR/福/🇫🇷': '#b38bdc' };
function roomColor_(room) {
  return ROOM_COLORS_[room] || '#64748b';
}
var STAFF_COLORS_ = { '🍅': '#d1443c', '🍊': '#e08a1e', '🫒': '#4b8b3b', '🥭': '#c9a227', '🍍': '#c98a3c' };
function staffColor_(fruit) {
  return STAFF_COLORS_[fruit] || '#64748b';
}
var szName_ = (function () {
  var EXEC = 'https://script.google.com/macros/s/AKfycbzSxho3e4CHyAuoymGlzcVwGnLshGoCg53zY18laLrHMq5Cun_pBv8XgRsNxKMDxlKwUA/exec';
  var LS = 'sz_customer_names', N = null, F = {}, L = {}, fresh = false, asked = false, waits = [], shown = [];
  try { var c = JSON.parse(localStorage.getItem(LS) || 'null'); if (c && c.names) { N = c.names; F = c.full || {}; L = c.last || {}; } } catch (e) {}
  function key(s) { var v = String(s || '').toUpperCase().replace(/\s/g, ''), m = v.match(/^([FMD])0*(\d+)$/); return m ? m[1] + parseInt(m[2], 10) : v; }
  function fire() { var w = waits; waits = []; for (var i = 0; i < w.length; i++) { try { w[i](); } catch (e) {} } redraw(); }
  function ask() {
    if (asked) return; asked = true;
    var n = '__szn' + Date.now() + Math.floor(Math.random() * 1000);
    window[n] = function (p) {
      try { delete window[n]; } catch (e) {}
      if (p && p.names) { N = p.names; F = p.full || {}; L = p.last || {}; fresh = true; try { localStorage.setItem(LS, JSON.stringify({ names: N, full: F, last: L })); } catch (e) {} }
      fire();
    };
    var s = document.createElement('script');
    s.src = EXEC + '?action=data&name=customer_names.json&callback=' + n + '&cb=' + Date.now();
    s.onerror = function () { fire(); };
    (document.body || document.documentElement).appendChild(s);
  }
  function css() {
    if (document.getElementById('sznameCss')) return;
    var st = document.createElement('style'); st.id = 'sznameCss';
    st.textContent = '.szname{margin:8px 0 0;border-radius:10px;padding:8px 12px;font-weight:900;font-size:15px;text-align:left;}' +
      '.szname.ok{background:#e0f2fe;color:#0c4a6e;}.szname.ng{background:#fee2e2;color:#b91c1c;}';
    (document.head || document.documentElement).appendChild(st);
  }
  function of(num) { var k = key(num); return (k && N && N[k]) || ''; }
  function paint(el, num) {
    if (!el) return;
    var k = key(num);
    if (!k || !/\d/.test(k)) { el.style.display = 'none'; el.textContent = ''; return; }
    css();
    var nm = of(num);
    if (nm) { el.className = 'szname ok'; el.textContent = '顧客名：' + nm; el.style.display = ''; }
    else if (N) { el.className = 'szname ng'; el.textContent = '該当する顧客が存在しません'; el.style.display = ''; }
    else { el.style.display = 'none'; }        
  }
  function redraw() { for (var i = 0; i < shown.length; i++) paint(shown[i].el, shown[i].num); }
  function show(el, num) {
    if (!el) return;
    ask();
    var hit = false;
    for (var i = 0; i < shown.length; i++) if (shown[i].el === el) { shown[i].num = num; hit = true; }
    if (!hit) shown.push({ el: el, num: num });
    paint(el, num);
  }
  function fold(s) { return String(s || '').normalize('NFKC').replace(/[\s　]/g, '').replace(/様$/, '').replace(/髙/g, '高').replace(/﨑/g, '崎').toUpperCase(); }
  function find(q) {
    var k = fold(q), out = [];
    if (!k || !N) return out;
    var seen = {};
    [N, F].forEach(function (src) {
      for (var c in src) {
        if (seen[c] || !Object.prototype.hasOwnProperty.call(src, c)) continue;
        var a = fold(N[c]), b = fold(F[c]);
        if (a.indexOf(k) < 0 && b.indexOf(k) < 0) continue;
        seen[c] = 1;
        var d = String(L[c] || '');
        out.push({ num: c, name: F[c] || N[c] || '', d: d, last: d.length === 6 ? d.slice(0, 2) + '/' + d.slice(2, 4) + '/' + d.slice(4) : '' });
      }
    });
    out.sort(function (x, y) {
      if (x.d !== y.d) return x.d < y.d ? 1 : -1;
      var xd = parseInt(x.num.slice(1), 10) || 0, yd = parseInt(y.num.slice(1), 10) || 0;
      return yd - xd || (x.num < y.num ? -1 : 1);
    });
    return out;
  }
  return {
    key: key, of: of, show: show, find: find,
    full: function (num) { var k = key(num); return (k && (F[k] || (N && N[k]))) || ''; },
    ready: function () { return !!N; },
    load: function (cb) { ask(); if (fresh) { if (cb) cb(); } else if (cb) waits.push(cb); }
  };
})();
try { window.szName_ = szName_; } catch (e) {}






function szSentenceBreak_(t) {
  return t.replace(/([。？！])(?=[^\s。？！」』）)\]\uD800-\uDFFF\u2600-\u27BF\uFE0F])/g, '$1\n');
}
function szPopup_(msg, opts) {
  opts = opts || {};
  var mask = document.createElement('div');
  mask.className = 'szpopmask';
  mask.style.cssText = 'position:fixed;inset:0;z-index:10001;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:20px;';
  var icon = ('icon' in opts) ? opts.icon : '⚠️';
  var yesLabel = opts.yesLabel || 'OK';
  mask.innerHTML =
    "<div style='background:#12303c;border:1px solid rgba(255,255,255,.10);border-radius:18px;padding:26px 24px;max-width:560px;width:100%;max-height:88vh;display:flex;flex-direction:column;box-sizing:border-box;box-shadow:0 14px 44px rgba(0,0,0,.45);text-align:center;'>" +
      (icon ? "<div style='flex:0 0 auto;font-size:56px;line-height:1;margin-bottom:14px;'>" + icon + "</div>" : "") +
      "<div class='szpopmsg' style='flex:1 1 auto;min-height:0;overflow-x:hidden;overflow-y:auto;color:#fff;font-size:1.5rem;font-weight:700;line-height:1.9;white-space:pre-wrap;word-break:auto-phrase;overflow-wrap:break-word;text-wrap:pretty;margin-bottom:22px;'></div>" +
      (opts.noButtons ? "" :
      "<div style='flex:0 0 auto;display:flex;gap:12px;'>" +
        (opts.cancel ? "<button type='button' class='szpopno' style='flex:1;font:inherit;font-size:1.2rem;font-weight:800;padding:14px;border-radius:12px;border:1px solid rgba(255,255,255,.25);background:transparent;color:#eaf3f7;cursor:pointer;'>" + (opts.noLabel || 'キャンセル') + "</button>" : "") +
        "<button type='button' class='szpopyes' style='flex:1;font:inherit;font-size:1.2rem;font-weight:800;padding:14px;border-radius:12px;border:0;background:#2C7A99;color:#fff;cursor:pointer;'>" + yesLabel + "</button>" +
      "</div>" +
      (opts.thirdLabel ? "<button type='button' class='szpopthird' style='flex:0 0 auto;margin-top:12px;font:inherit;font-size:1.05rem;font-weight:700;padding:10px;border-radius:12px;border:0;background:transparent;color:#cfe3ec;text-decoration:underline;cursor:pointer;'>" + opts.thirdLabel + "</button>" : "")) +
    "</div>";
  if (opts.isHtml) mask.querySelector('.szpopmsg').innerHTML = msg;
  else mask.querySelector('.szpopmsg').textContent = szSentenceBreak_(String(msg));
  document.body.appendChild(mask);
  var yes = mask.querySelector('.szpopyes');
  if (yes) yes.addEventListener('click', function () { if (mask.parentNode) mask.parentNode.removeChild(mask); if (opts.onYes) opts.onYes(); });
  var no = mask.querySelector('.szpopno'); if (no) no.addEventListener('click', function () { if (mask.parentNode) mask.parentNode.removeChild(mask); if (opts.onNo) opts.onNo(); });
  var third = mask.querySelector('.szpopthird'); if (third) third.addEventListener('click', function () { if (mask.parentNode) mask.parentNode.removeChild(mask); if (opts.onThird) opts.onThird(); });
  return mask;
}
var ROOMS_ = {
  'FREEDOM':      { cal: '73208496', label: 1 },
  'COSMOS':       { cal: '59950873', label: 2 },
  'HAPPY':        { cal: '59950855', label: 6 },
  'LUCKY':        { cal: '59950871', label: 9 },
  'STAR/福/🇫🇷': { cal: '86075789', label: 10 }
};
var ROOM_ORDER_ = ['FREEDOM', 'HAPPY', 'LUCKY', 'STAR/福/🇫🇷'];
function hmToMin_(s) {
  var m = /^(\d{1,2}):(\d{2})$/.exec(String(s || ''));
  if (!m) return null;
  return (+m[1]) * 60 + (+m[2]);
}
function toHm_(min) {
  var h = Math.floor(min / 60), m = min % 60;
  return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
}
function parseTimeRange_(s) {
  var parts = String(s || '').split('-');
  if (parts.length !== 2) return null;
  var a = hmToMin_(parts[0]), b = hmToMin_(parts[1]);
  return (a == null || b == null) ? null : [a, b];
}
function roomIsFree_(roomBusyForDate, name, s, e) {
  var ivs = (roomBusyForDate && roomBusyForDate[name]) || [];
  for (var i = 0; i < ivs.length; i++) {
    if (ivs[i][0] < e && s < ivs[i][1]) return false;   
  }
  return true;
}
function moveRow_(cal, event, who, title, curRoom, roomBusyForDate, timeStr, whoShort) {
  var hasId = (cal != null && cal !== '' && event != null && event !== '');
  var range = parseTimeRange_(timeStr);
  var btns = '';
  var anyFree = false;
  for (var i = 0; i < ROOM_ORDER_.length; i++) {
    var name = ROOM_ORDER_[i];
    if (name === curRoom) continue;   
    if (range && !roomIsFree_(roomBusyForDate, name, range[0], range[1])) continue;  
    anyFree = true;
    var rm = ROOMS_[name];
    btns += '<button type="button" class="mvbtn"' +
      (hasId ? '' : ' disabled') +
      ' data-cal="' + esc_(cal) + '" data-ev="' + esc_(event) + '"' +
      ' data-tocal="' + rm.cal + '" data-tolabel="' + rm.label + '"' +
      ' data-room="' + esc_(name) + '" data-title="' + esc_(title) + '"' +
      ' data-who="' + esc_(who) + '" data-fromroom="' + esc_(curRoom) + '"' +
      ' data-whoshort="' + esc_(whoShort || who) + '"' +   
      ' data-time="' + esc_(timeStr || '') + '"' +
      ' data-fromcolor="' + roomColor_(curRoom) + '" data-fromshort="' + esc_(shortRoomName_(curRoom)) + '"' +
      ' data-toshort="' + esc_(shortRoomName_(name)) + '"' +   
      ' style="--rc:' + roomColor_(name) + '">' + esc_(name) + '</button>';
  }
  var note = !hasId ? '<span class="mvng">IDが取れず移動不可</span>'
    : (!anyFree ? '<span class="mvng">空いている部屋がありません</span>' : '');
  return '<div class="mvrow">' +
    '<div class="mvlabel fit1line">移動先の部屋を選択してください😊 （下のボタンを押す）</div>' +
    '<div class="mvhint fit1line">※空いている施術室のみ表示しています</div>' +
    '<span class="mvbtns">' + btns + note + '</span>' +
  '</div>';
}
var DAY_WIN_S_ = 11 * 60, DAY_WIN_E_ = 21 * 60;
function freeGaps_(busy, winS, winE) {
  var merged = (busy || []).slice().sort(function (a, b) { return a[0] - b[0]; })
    .reduce(function (acc, iv) {
      var s = Math.max(winS, iv[0]), e = Math.min(winE, iv[1]);
      if (e <= s) return acc;
      if (acc.length && s <= acc[acc.length - 1][1]) {
        acc[acc.length - 1][1] = Math.max(acc[acc.length - 1][1], e);
      } else {
        acc.push([s, e]);
      }
      return acc;
    }, []);
  var gaps = [], cur = winS;
  merged.forEach(function (iv) {
    if (iv[0] > cur) gaps.push([cur, iv[0]]);
    cur = Math.max(cur, iv[1]);
  });
  if (winE > cur) gaps.push([cur, winE]);
  return gaps;
}
function shortRoomName_(name) {
  return name === 'STAR/福/🇫🇷' ? 'STAR/福' : name;
}
function roomStatusPanel_(date, roomBusyForDate) {
  var rows = ROOM_ORDER_.map(function (name) {
    var busy = (roomBusyForDate && roomBusyForDate[name]) || [];
    var gaps = freeGaps_(busy, DAY_WIN_S_, DAY_WIN_E_);
    var chips = gaps.length
      ? gaps.map(function (iv) { return '<span class="slot free">空き ' + toHm_(iv[0]) + '-' + toHm_(iv[1]) + '</span>'; }).join('')
      : '<span class="none">空きなし</span>';
    return '<div class="rstat"><span class="room" style="--rc:' + roomColor_(name) + '">' +
      esc_(shortRoomName_(name)) + '</span><span class="rchips">' + chips + '</span></div>';
  }).join('');
  return '<div class="rspanel" hidden><div class="rstitle">' + esc_(jpMonthDay_(date)) + 'の部屋の空き状況</div>' + rows + '</div>';
}
function esc_(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function jpDateWeekday_(iso) {
  var p = String(iso || '').split('-').map(Number);
  if (p.length !== 3 || !p[0]) return String(iso || '');
  var w = ['日', '月', '火', '水', '木', '金', '土'][new Date(p[0], p[1] - 1, p[2]).getDay()];
  return p[1] + '月' + p[2] + '日(' + w + ')';
}
function jpMonthDay_(iso) {
  var p = String(iso || '').split('-').map(Number);
  if (p.length !== 3 || !p[0]) return String(iso || '');
  return p[1] + '月' + p[2] + '日';
}
function staffMoveRow_(cal, event, title, oldFruit, oldName, timeStr, who, dayStaff) {
  var hasId = !!cal && !!event;
  var range = parseTimeRange_(timeStr);
  var btns = '', anyFree = false;
  (dayStaff || []).forEach(function (row) {
    var f = row[0], name = row[1], slots = row[3] || [];
    if (f === oldFruit) return;
    if (f === '🍍') return;   
    if (range && !slots.some(function (iv) { return iv[0] <= range[0] && range[1] <= iv[1]; })) return;
    anyFree = true;
    btns += '<button type="button" class="smvbtn"' + (hasId ? '' : ' disabled') +
      ' data-cal="' + esc_(cal || '') + '" data-ev="' + esc_(event || '') + '"' +
      ' data-newfruit="' + esc_(f) + '" data-name="' + esc_(name) + '"' +
      ' data-oldfruit="' + esc_(oldFruit || '') + '" data-oldname="' + esc_(oldName || '') + '"' +
      ' data-who="' + esc_(who || '') + '" data-time="' + esc_(timeStr || '') + '"' +
      ' style="--sc:' + staffColor_(f) + '">' + esc_(f) + esc_(name) + '</button>';
  });
  var note = !hasId ? '<span class="mvng">IDが取れず異動できません</span>'
    : (anyFree ? '' : '<span class="mvng">空いている担当がいません</span>');
  return '<div class="mvrow"><div class="mvlabel fit1line">変更先の担当を選択してください😊 （下のボタンを押す）</div>' +
    '<div class="mvhint fit1line">※その時間に空いている担当のみ表示しています</div>' +
    '<span class="mvbtns">' + btns + note + '</span></div>';
}
function staffStatusPanel_(date, dayStaff) {
  var rows = (dayStaff || []).map(function (row) {
    var f = row[0], name = row[1], shift = row[2], slots = row[3] || [];
    var chips = slots.length
      ? slots.map(function (iv) { return '<span class="slot free">空き ' + toHm_(iv[0]) + '-' + toHm_(iv[1]) + '</span>'; }).join('')
      : '<span class="none">空きなし</span>';
    return '<div class="rstat"><span class="staffpill" style="--sc:' + staffColor_(f) + '">' + esc_(f) + esc_(name) + '</span>' +
      '<span class="rchips"><span class="slot" style="opacity:.7">勤務 ' + esc_(shift) + '</span>' + chips + '</span></div>';
  }).join('');
  if (!rows) rows = '<div class="rstat"><span class="none">この日の出勤者の情報がありません</span></div>';
  return '<div class="rspanel" hidden><div class="rstitle">' + esc_(jpMonthDay_(date)) + 'の担当の空き状況</div>' + rows + '</div>';
}
function renderPage_(conflicts, meta, payload, withNail, base, staff, dev, staffConflicts) {
  var real = conflicts.length;
  staffConflicts = staffConflicts || [];
  function menu_(m) {
    m = (m || '').trim();
    if (!m) return '';
    var items = m.split('／').filter(function (s) { return s.trim(); })
      .map(function (s) { return '<li>' + esc_(s.trim()) + '</li>'; }).join('');
    return '<div class="menuwrap"><span class="menutag">施術内容</span>' +
      '<ul class="menu">' + items + '</ul></div>';
  }
  var scope = '今日以降（' + esc_(payload.date_from) + '）';
  var roomsStr = meta.rooms_list.join('・');

  var items = [];   
  conflicts.forEach(function (x, idx) {
      var rc = roomColor_(x.room);
      var roomBusyForDate = (payload.room_busy && payload.room_busy[x.date]) || {};
      var h = '' +
      '<article class="card real">' +
        '<header class="card-h">' +
          '<div class="cline">' +
            '<div class="clineDate fit1line">' + esc_(jpDateWeekday_(x.date)) + ' ' + esc_(x.overlap_time) + '</div>' +
            '<div class="clineRoom fit1line">' +
              '<span class="room" style="--rc:' + rc + '">' + esc_(x.room) + '</span>' +
              ' に以下の二つの予約が入ってます' +
            '</div>' +
          '</div>' +
          (x.dup_suspect ? '<span class="dup">⚠️同一人物の疑い(二重入力?)</span>' : '') +
        '</header>' +
        '<div class="pair">' +
          '<div class="side">' +
            '<div class="time"><span class="ab">' + esc_(x.a_staff || 'A') + '</span>' + esc_(x.a_time) + '</div>' +
            '<div class="who">' +
              '<span class="code">' + esc_(x.a_code) + '</span>' +
              '<span class="name">' + esc_(x.a_name) + '</span></div>' +
            menu_(x.a_menu) +
          '</div>' +
          '<div class="vs"></div>' +
          '<div class="side">' +
            '<div class="time"><span class="ab">' + esc_(x.b_staff || 'B') + '</span>' + esc_(x.b_time) + '</div>' +
            '<div class="who">' +
              '<span class="code">' + esc_(x.b_code) + '</span>' +
              '<span class="name">' + esc_(x.b_name) + '</span></div>' +
            menu_(x.b_menu) +
          '</div>' +
        '</div>' +
        '<div class="mv" data-room="' + esc_(x.room) + '">' +
          '<div class="mvtoprow">' +
            '<button type="button" class="mvtoggle" data-side="A">この予約の<br>部屋を移動</button>' +
            '<button type="button" class="mvtoggle" data-side="B">この予約の<br>部屋を移動</button>' +
          '</div>' +
          '<div class="mvpanel" data-side="A" hidden>' +
            moveRow_(x.a_cal_id, x.a_event_id, [x.a_staff, x.a_code, x.a_name].filter(Boolean).join(' '), x.a_title, x.room, roomBusyForDate, x.a_time,
                     [x.a_staff, x.a_name].filter(Boolean).join(' ')) +
            '<button type="button" class="rstoggle fit1line">📋 念のため、この日の部屋状況を見る</button>' +
            roomStatusPanel_(x.date, roomBusyForDate) +
          '</div>' +
          '<div class="mvpanel" data-side="B" hidden>' +
            moveRow_(x.b_cal_id, x.b_event_id, [x.b_staff, x.b_code, x.b_name].filter(Boolean).join(' '), x.b_title, x.room, roomBusyForDate, x.b_time,
                     [x.b_staff, x.b_name].filter(Boolean).join(' ')) +
            '<button type="button" class="rstoggle fit1line">📋 念のため、この日の部屋状況を見る</button>' +
            roomStatusPanel_(x.date, roomBusyForDate) +
          '</div>' +
          '<div class="mvstatus" hidden></div>' +
        '</div>' +
      '</article>';
    items.push({ key: [x.date || '', x.overlap_time || '', 0], html: h });
  });

  staffConflicts.forEach(function (x) {
      var sc = staffColor_(x.staff);
      var pill = ((x.staff || '') + (x.staff_name || '')).trim() || '担当';
      var dayStaff = (payload.staff_free && payload.staff_free[x.date]) || [];
      function side_(ab) {
        var room = x[ab + '_room'] || '';
        var roomMark = '<span class="lroom" style="--rc:' + roomColor_(room || '') + '">' +
          esc_(room ? shortRoomName_(room) : ab.toUpperCase()) + '</span>';
        return '<div class="side">' +
          '<div class="time">' + roomMark + esc_(x[ab + '_time']) + '</div>' +
          '<div class="who"><span class="code">' + esc_(x[ab + '_code']) + '</span>' +
          '<span class="name">' + esc_(x[ab + '_name']) + '</span></div>' +
          menu_(x[ab + '_menu']) +
        '</div>';
      }
      var h = '' +
      '<article class="card staff" style="--sc:' + sc + '">' +
        '<header class="card-h">' +
          '<div class="cline">' +
            '<div class="clineDate fit1line">' + esc_(jpDateWeekday_(x.date)) + ' ' + esc_(x.overlap_time) + '</div>' +
            '<div class="clineRoom staffLine">' +
              '<span class="staffpill" style="--sc:' + sc + '">' + esc_(pill) + '</span>' +
              '<span class="cmsg">が同じ時間に2件を掛け持ちしています</span>' +
            '</div>' +
          '</div>' +
          (x.dup_suspect ? '<span class="dup">⚠️同一人物の疑い(二重入力?)</span>' : '') +
        '</header>' +
        '<div class="pair">' + side_('a') + '<div class="vs"></div>' + side_('b') + '</div>' +
        '<div class="mv">' +
          '<div class="mvtoprow">' +
            '<button type="button" class="mvtoggle" data-side="A">この予約の<br>担当を異動</button>' +
            '<button type="button" class="mvtoggle" data-side="B">この予約の<br>担当を異動</button>' +
          '</div>' +
          '<div class="mvpanel" data-side="A" hidden>' +
            staffMoveRow_(x.a_cal_id, x.a_event_id, x.a_title || '', x.staff, x.staff_name || '', x.a_time, [x.a_code, x.a_name].filter(Boolean).join(' '), dayStaff) +
            '<button type="button" class="rstoggle fit1line">📋 念のため、この日の担当状況を見る</button>' +
            staffStatusPanel_(x.date, dayStaff) +
          '</div>' +
          '<div class="mvpanel" data-side="B" hidden>' +
            staffMoveRow_(x.b_cal_id, x.b_event_id, x.b_title || '', x.staff, x.staff_name || '', x.b_time, [x.b_code, x.b_name].filter(Boolean).join(' '), dayStaff) +
            '<button type="button" class="rstoggle fit1line">📋 念のため、この日の担当状況を見る</button>' +
            staffStatusPanel_(x.date, dayStaff) +
          '</div>' +
          '<div class="mvstatus" hidden></div>' +
        '</div>' +
      '</article>';
      items.push({ key: [x.date || '', x.overlap_time || '', 1], html: h });
  });

  var offList = payload.staff_off || [];
  var offCards = [];
  offList.forEach(function (x) {
      var sc = staffColor_(x.staff);
      var pill = ((x.staff || '') + (x.staff_name || '')).trim() || '担当';
      var dayStaff = (payload.staff_free && payload.staff_free[x.date]) || [];
      var room = x.room || '';
      var roomMark = '<span class="lroom" style="--rc:' + roomColor_(room) + '">' +
        esc_(room ? shortRoomName_(room) : '—') + '</span>';
      function nw_(a, b) { return '<span style="white-space:nowrap">' + a + '</span><wbr><span style="white-space:nowrap">' + b + '</span>'; }
      var msg = x.off === 'shop' ? nw_('の予約ですが、', 'お店のお休みの日です')
        : nw_(x.off === 'tentative' ? 'の仮のお休みの日に' : 'のお休みの日に', '予約が入っています');
      var h = '' +
      '<article class="card staff staffoff" style="--sc:' + sc + '">' +
        '<header class="card-h">' +
          '<div class="cline">' +
            '<div class="clineDate fit1line">' + esc_(jpDateWeekday_(x.date)) + ' ' + esc_(x.time) + '</div>' +
            '<div class="clineRoom staffLine">' +
              '<span class="staffpill" style="--sc:' + sc + '">' + esc_(pill) + '</span>' +
              '<span class="cmsg">' + msg + '</span>' +
            '</div>' +
          '</div>' +
          '<span class="offmemo">' + (x.off === 'shop' ? '🏠 ' : '📅 ') + esc_(x.off_label || '') + '</span>' +
        '</header>' +
        '<div class="pair one"><div class="side">' +
          '<div class="time">' + roomMark + esc_(x.time) + '</div>' +
          '<div class="who"><span class="code">' + esc_(x.code) + '</span>' +
          '<span class="name">' + esc_(x.name) + '</span></div>' +
          menu_(x.menu) +
        '</div></div>' +
        (x.off === 'shop' ? '' :
        '<div class="mv">' +
          '<div class="mvtoprow">' +
            '<button type="button" class="mvtoggle" data-side="A">この予約の担当を異動</button>' +
          '</div>' +
          '<div class="mvpanel" data-side="A" hidden>' +
            staffMoveRow_(x.cal_id, x.event_id, x.title || '', x.staff, x.staff_name || '', x.time, [x.code, x.name].filter(Boolean).join(' '), dayStaff) +
            '<button type="button" class="rstoggle fit1line">📋 念のため、この日の担当状況を見る</button>' +
            staffStatusPanel_(x.date, dayStaff) +
          '</div>' +
          '<div class="mvstatus" hidden></div>' +
        '</div>') +
      '</article>';
      offCards.push(h);   
  });

  items.sort(function (a, b) {
    for (var i = 0; i < 3; i++) { if (a.key[i] < b.key[i]) return -1; if (a.key[i] > b.key[i]) return 1; }
    return 0;
  });
  var total = real + staffConflicts.length;
  var nailNote = withNail ? '（NAIL含む）' : '';
  var cards = '';
  if (items.length) {
    cards += '<h1 class="fit1line">⚠️ 部屋＆担当 被り検出 <span class="cnt">' + total + '件</span>' + nailNote + '</h1>' +
             items.map(function (it) { return it.html; }).join('\n');
  }
  if (offCards.length) {
    cards += '<h1 class="fit1line' + (items.length ? ' offhead' : '') + '">⚠️ 担当のお休みに予約 <span class="cnt">' +
             offCards.length + '件</span></h1>' + offCards.join('\n');
  }
  if (!cards) {
    cards = '<h1 class="fit1line">部屋＆担当 被り検出' + nailNote + '</h1>' +
      '<div class="empty"><span style="white-space:nowrap">✅ 施術室・施術者の被りは</span><wbr><span style="white-space:nowrap">ありませんでした</span></div>';
  }
  return '' +
'<style>' + CSS_ + '</style>' +
'<div class="wrap">' +
  '<div class="bar">' +
    (soloWin_() ? '' : '<a class="homelink" href="' + (base || '') + '?view=home' + roleSfx_(staff, dev) + '" target="_top">← 戻る</a>') +   
    '<div class="fetched">' +
      '<span class="fline"><b>LINE取得</b> ' + esc_(payload.line_fetched_at || '—') + '</span>' +
      '<span class="fline"><b>TimeTree取得</b> ' + esc_(payload.timetree_fetched_at || '—') + '</span>' +
    '</div>' +
  '</div>' +
  cards +
'</div>' +
identScript_(staff, dev) + TTSCRIPT_ + MOVESCRIPT_ + FIT1LINE_SCRIPT_;
}
function identScript_(staff, dev) {
  var who = CUR_WHO_ || '';
  var role = roleName_(staff, dev, who);
  return '<scr' + 'ipt>window.__SZ_WHO_=' + JSON.stringify(who) +
         ';window.__SZ_ROLE_=' + JSON.stringify(role) +
         ';window.__SZ_DEVICE_="";</scr' + 'ipt>';
}
function renderError_(err, base, staff, dev) {
  return '<style>' + CSS_ + '</style>' +
    '<div class="wrap"><div class="bar">' +
    '<a class="homelink" href="' + (base || '') + '?view=home' + roleSfx_(staff, dev) + '" target="_top">☰ メニュー</a>' +
    '<button class="reload" onclick="location.reload()">🔄 再読込</button></div>' +
    '<h1>⚠️ 表示できませんでした</h1>' +
    '<div class="empty" style="color:#e11d48">' + esc_(err && err.message ? err.message : err) + '</div>' +
    '</div>';
}
var LINE_LOGO_ = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">' +
  '<rect width="24" height="24" rx="7" fill="#06C755"/>' +
  '<path d="M12 6.2c-3.3 0-6 2.1-6 4.7 0 2.3 2 4.2 4.8 4.6.5.1.4.35.3.85l-.08.5c-.05.3.2.42.48.3 1.9-.8 4-2.55 5.3-4.05.68-.8 1.2-1.6 1.2-2.7 0-2.6-2.7-4.7-6-4.7z" fill="#fff"/></svg>';
var LINE_BIG_BUBBLE_ = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">' +
  '<rect width="24" height="24" rx="7" fill="#06C755"/><g transform="matrix(1.35 0 0 1.35 -4.2 -3.92)">' +
  '<path d="M12 6.2c-3.3 0-6 2.1-6 4.7 0 2.3 2 4.2 4.8 4.6.5.1.4.35.3.85l-.08.5c-.05.3.2.42.48.3 1.9-.8 4-2.55 5.3-4.05.68-.8 1.2-1.6 1.2-2.7 0-2.6-2.7-4.7-6-4.7z" fill="#fff"/>';
var LINE_UNANS_LOGO_ = LINE_BIG_BUBBLE_ + '</g>' +
  '<rect x="1.18" y="1.18" width="21.64" height="21.64" rx="4.7" fill="none" stroke="#fff" stroke-width=".67"/>' +
  '<circle cx="19.4" cy="4.8" r="3.8" fill="#E24B4A" stroke="#fff" stroke-width=".9"/></svg>';
var LINE_HEART_LOGO_ = LINE_BIG_BUBBLE_ +
  '<path d="M12 13.4C9.6 11.8 9.2 10.8 9.6 10c.5-.9 1.7-.8 2.4.1.7-.9 1.9-1 2.4-.1.4.8 0 1.8-2.4 3.4z" fill="#ED93B1"/></g>' +
  '<rect x="1.18" y="1.18" width="21.64" height="21.64" rx="4.7" fill="none" stroke="#fff" stroke-width=".67"/></svg>';
function tileIcon_(t, dev) { return t.iconDev || t.icon; }
var HEAD_MARK_EXTRA_ = {
  yoyaku_new: '<img alt="" src="https://ttsuperzuco.github.io/tt/icons/new-kuro-128.png">', yoyaku_kizon: '<img alt="" src="https://ttsuperzuco.github.io/tt/icons/kizon-pink-128.png">',
  yoyaku_henkou: '<img alt="" src="https://ttsuperzuco.github.io/tt/icons/henkou-orange-128.png">'
};
function devHeadMarkHtml_(view) {   
  if (HEAD_MARK_EXTRA_[view]) return HEAD_MARK_EXTRA_[view];
  var q = (typeof location !== 'undefined') ? location.search : '';
  var tid = '';   
  if (view === 'yoyaku_sejutsugo') {
    if (/[?&]mode=repeat(&|$)/.test(q)) return '';   
    tid = /[?&]mode=line(&|$)/.test(q) ? 'sgline' : 'sejutsugo';
  }
  for (var i = 0; i < TILE_DEFS_.length; i++) {
    var t = TILE_DEFS_[i];
    if (!t.iconDev || (tid ? t.id !== tid : t.view !== view)) continue;
    var tmp = document.createElement('div'); tmp.innerHTML = t.iconDev;
    var el = tmp.querySelector('img,svg');
    return el ? el.outerHTML : '';
  }
  return '';
}
var DEV_TITLE_SEL_ = { lt: '.lwrap > h1:first-of-type', bcast: '#bctitle', timetree: '#tvpick', shomeisho: '#ttl' };
function devTitleCss_(sel, src) {
  return sel + '::before{content:"";display:inline-block;flex:none;width:1.15em;height:1.15em;margin-right:.3em;' +
    'vertical-align:-.2em;border-radius:.2em;background:url("' + src + '") center/contain no-repeat;}';
}
function devHeadMark_(root, view, dev) {
  if (!root || !root.querySelector) return;
  var html = devHeadMarkHtml_(view);
  if (!html) return;
  if (DEV_TITLE_SEL_[view]) {
    var sm = /src="([^"]+)"/.exec(html);
    if (!sm) return;
    var css = devTitleCss_(DEV_TITLE_SEL_[view], sm[1]);
    var put = function (doc) {
      if (!doc || !doc.head || doc.getElementById('devTitleMark')) return;
      var st = doc.createElement('style'); st.id = 'devTitleMark'; st.textContent = css; doc.head.appendChild(st);
    };
    if (view !== 'shomeisho') { put(document); return; }
    var hook = function () {   
      var fr = root.querySelector('#smFrame');
      if (!fr) return false;
      var go = function () { try { put(fr.contentDocument); } catch (e) {} };
      fr.addEventListener('load', go); go();
      return true;
    };
    if (hook() || typeof MutationObserver === 'undefined') return;
    var ob2 = new MutationObserver(function () { if (hook()) ob2.disconnect(); });
    ob2.observe(root, { childList: true, subtree: true });
    setTimeout(function () { ob2.disconnect(); }, 10000);
    return;
  }
  function once() {
    var bm = root.querySelector('.hhead span.bmark');
    if (bm) {
      if (!bm.classList.contains('bmarkimg')) { bm.innerHTML = html; bm.classList.add('bmarkimg'); }
      return true;
    }
    var hn = root.querySelector('img.hnico');
    if (hn) {
      var m = /src="([^"]+)"/.exec(html);
      if (m && hn.getAttribute('data-devmark') !== '1') {
        hn.setAttribute('src', m[1]); hn.style.borderRadius = '.25em'; hn.setAttribute('data-devmark', '1');
      }
      return true;
    }
    var h = root.querySelector('h1');
    if (!h) return false;
    if (h.getAttribute('data-devmark') === '1') return true;
    var tn = h.firstChild;
    if (!tn || tn.nodeType !== 3) return true;   
    var txt = tn.nodeValue.replace(/^\s+/, ''), cp = txt.codePointAt ? txt.codePointAt(0) : 0;
    if (!(cp >= 0x1F000 || (cp >= 0x2190 && cp <= 0x2BFF))) return true;   
    var n = cp > 0xFFFF ? 2 : 1;
    if (txt.charAt(n) === '️') n++;
    tn.nodeValue = txt.slice(n).replace(/^\s+/, '');
    var sp = document.createElement('span');
    sp.innerHTML = html;
    var im = sp.firstChild;
    if (im && im.style) {
      im.style.width = '1.15em'; im.style.height = '1.15em'; im.style.verticalAlign = '-.2em';
      im.style.marginRight = '.3em'; im.style.borderRadius = '.2em'; im.style.display = 'inline-block';
    }
    h.insertBefore(sp, tn);
    h.setAttribute('data-devmark', '1');
    return true;
  }
  if (once() || typeof MutationObserver === 'undefined') return;
  var ob = new MutationObserver(function () { if (once()) ob.disconnect(); });
  ob.observe(root, { childList: true, subtree: true });
  setTimeout(function () { ob.disconnect(); }, 10000);
}

var TT_LOGO_ = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">' +
  '<rect width="24" height="24" rx="7" fill="#2bad6f"/>' +
  '<rect x="5.5" y="7.4" width="13" height="10.6" rx="2" fill="#fff"/>' +
  '<rect x="5.5" y="7.4" width="13" height="3.3" rx="2" fill="#12864e"/>' +
  '<rect x="8" y="5.3" width="1.7" height="3.6" rx=".85" fill="#12864e"/>' +
  '<rect x="14.3" y="5.3" width="1.7" height="3.6" rx=".85" fill="#12864e"/></svg>';
var TILE_DEFS_ = [
  { id: 'conflict', cls: 'conflict', view: 'conflict',
    icon: '<span class="ticon">🛏️</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/conflict-kuro-192.png"></span>', label: '部屋＆担当\n被り検出' },
  { id: 'lt', cls: 'lt', view: 'lt',
    icon: '<span class="ticon"><span class="lt2">' + LINE_LOGO_ + TT_LOGO_ + '</span></span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/lt-kuro-192.png"></span>', label: 'TimeTree\n予約記入漏れ' },
  { id: 'uriage', cls: 'uriage', view: 'uriage',
    icon: '<span class="ticon">💰</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/uriage-kuro-192.png"></span>', label: '売上転記\nTimeTree' },
  { id: 'unanswered', cls: 'unanswered', view: 'unanswered',
    icon: '<span class="ticon">💬</span>',
    iconDev: '<span class="ticon">' + LINE_UNANS_LOGO_ + '</span>', label: 'LINE未回答\n＆返信待ち' },
  { id: 'akijikan', cls: 'akijikan', view: 'akijikan',
    icon: '<span class="ticon">🕑</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/akijikan-192.png?v=2"></span>', label: '空き時間\n検索' },
  { id: 'links', cls: 'links', view: 'links',
    icon: '<span class="ticon">🔗</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/links-192.png?v=2"></span>', label: '各種\nLINK' },
  { id: 'ttapp', cls: 'ttapp', view: 'ttapp',
    icon: '<span class="ticon">🗓️</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/ttapp-192.png?v=2"></span>', label: '元祖TT\nアプリ' },
  { id: 'kanshi', cls: 'kanshi', view: 'kanshi',
    icon: '<span class="ticon">📟</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/kanshi-kuro-192.png"></span>', label: '自動監視\n（開発用）' },
  { id: 'zenjitsu', cls: 'zenjitsu', view: 'zenjitsu',
    icon: '<span class="ticon">🔔</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/zenjitsu-kuro-192.png"></span>', label: '前日\nお知らせ' },
  { id: 'rireki', cls: 'rireki', view: 'rireki',
    icon: '<span class="ticon">🔎</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/rireki-kuro-192.png"></span>', label: '顧客履歴\n検索' },
  { id: 'cost', cls: 'cost', view: 'cost',
    icon: '<span class="ticon">🍅</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/cost-kuro-192.png"></span>', label: '台湾トマト\n売上・コスト' },
  { id: 'koukoku', cls: 'koukoku', view: 'koukoku',
    icon: '<span class="ticon">📣</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/koukoku-kuro-192.png"></span>', label: '広告費\n管理' },
  { id: 'bcast', cls: 'bcast', view: 'bcast',
    icon: '<span class="ticon">📣</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/bcast-kuro-192.png?v=2"></span>', label: 'LINE\n一斉配信' },
  { id: 'procell', cls: 'procell', view: 'procell',
    icon: '<span class="ticon">🧴</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/procell-192.png?v=2"></span>', label: 'プロセル\n残り本数' },
  { id: 'pcstatus', cls: 'pcstatus', view: 'pcstatus',
    icon: '<span class="ticon">🖥️</span>', label: '自宅\nPC' },
  { id: 'dokuritsu', cls: 'dokuritsu', view: 'dokuritsu',
    icon: '<span class="ticon">🪟</span>', label: '独立\n画面' },
  { id: 'claudeconn', cls: 'claudeconn', view: 'claudeconn',
    icon: '<span class="ticon">🔗</span>', label: 'Claudeと\n接続' },
  { id: 'kyakustat', cls: 'kyakustat', view: 'kyakustat',
    icon: '<span class="ticon">📊</span>', label: '客1234\n統計更新' },
  { id: 'yoyaku', cls: 'yoyaku', view: 'yoyaku',
    icon: '<span class="ticon">📝</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/yoyaku-192.png?v=2"></span>', label: '予約\n入力' },
  { id: 'sejutsugo', cls: 'sejutsugo', view: 'yoyaku_sejutsugo',
    icon: '<span class="ticon">💆</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/sejutsugo-192.png?v=2"></span>', label: '施術後の\n予約' },
  { id: 'sgline', cls: 'sgline', view: 'yoyaku_sejutsugo&mode=line',
    icon: '<span class="ticon">💌</span>',
    iconDev: '<span class="ticon">' + LINE_HEART_LOGO_ + '</span>', label: '施術後の\nLINE送信' },
  { id: 'timetree', cls: 'timetree', view: 'timetree',
    icon: '<span class="ticon">' + TT_LOGO_ + '</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/timetree-real-192.png"></span>', label: 'Time\nTree' },
  { id: 'shophist', cls: 'shophist', view: 'shophist',
    icon: '<span class="ticon">🛍️</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/shophist-kuro-192.png"></span>', label: 'T＆Tショップ\n履歴' },
  { id: 'procstock', cls: 'procstock', view: 'procstock',
    icon: '<span class="ticon">📦</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/procstock-192.png?v=2"></span>', label: 'プロセル\n在庫' },
  { id: 'uriagebook', cls: 'uriagebook', view: 'uriagebook',
    icon: '<span class="ticon">📒</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/uriagebook-kuro-192.png"></span>', label: 'TT売上\n帳簿' },
  { id: 'hanbai', cls: 'hanbai', view: 'hanbai',
    icon: '<span class="ticon">🛒</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/hanbai-192.png"></span>', label: 'No31\n販売管理' },
  { id: 'gumicha', cls: 'gumicha', view: 'gumicha', icon: '<span class="ticon">🍵</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/gumicha-192.png?v=2"></span>', label: 'グミ茶\n販売管理' },
  { id: 'hachimitsu', cls: 'hachimitsu', view: 'hachimitsu',
    icon: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/hachimitsu-192.png?v=2"></span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/hachimitsu-kuro-192.png?v=2"></span>', label: 'ハチミツ\nちゃん' },
  { id: 'threads', cls: 'threads', view: 'threads',
    icon: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/threads-192.png"></span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/threads-kuro-192.png"></span>', label: 'スレッズコ' },   
  { id: 'insta', cls: 'insta', view: 'insta',
    icon: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/insta-192.png"></span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/insta-kuro-192.png?v=2"></span>', label: 'インズコグラム' },   
  { id: 'no31review', cls: 'no31review', view: 'no31review', icon: '<span class="ticon">⭐️</span>', label: 'No31\n評價確認' },
  { id: 'telsearch', cls: 'telsearch', view: 'telsearch', icon: '<span class="ticon">📞</span>', label: '電話番号\n検索' },
  { id: 'yform', cls: 'yform', view: 'yform', icon: '<span class="ticon">📝</span>', label: '新規予約情報\n記入用紙' },
  { id: 'facebook', cls: 'facebook', view: 'facebook',
    icon: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/facebook-192.png"></span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/facebook-kuro-192.png"></span>', label: 'フェイズコブック' },   
  { id: 'mita', cls: 'mita', view: 'mita',
    icon: '<span class="ticon">👀</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/mita-kuro-192.png"></span>', label: 'お知らせ\n見てくれた？' },
  { id: 'shomeisho', cls: 'shomeisho', view: 'shomeisho',
    icon: '<span class="ticon">🧾</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/shomeisho-192.png?v=2"></span>', label: '購入証明書\n作成' },
  { id: 'manual', cls: 'manual', view: 'manual',
    icon: '<span class="ticon">📖</span>',
    iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/manual-192.png?v=1"></span>', label: 'マニュアル' },
  { id: 'shomeiman', cls: 'shomeiman', view: 'shomeiman',
    icon: '<span class="ticon">🧾</span>', label: '購入証明書\nの使い方' },
  { id: 'ubman', cls: 'ubman', view: 'ubman',
    icon: '<span class="ticon">📒</span>', label: 'TT売上帳簿\nの使い方' },
  { id: 'linereply', cls: 'linereply', view: 'linereply',
    icon: '<span class="ticon">💬</span>', iconDev: '<span class="ticon"><img alt="" src="https://ttsuperzuco.github.io/tt/icons/linereply-192.png?v=1"></span>', label: 'LINEにすぐ\n返信できない' },
  { id: 'browlash', cls: 'browlash', view: 'browlash',
    icon: '<span class="ticon">👁️</span>', label: '眉・マツエクを\nお知らせに出す' },
];
var TILE_GROUP_ = {
  kanshi: 'keiei', mushitori: 'keiei', cost: 'keiei', koukoku: 'keiei', imglink: 'keiei',
  claudetools: 'keiei', pcstatus: 'keiei', dokuritsu: 'keiei',   
  claudeconn: 'keiei',   
  kyakustat: 'keiei',   
  procell: 'keiei', shophist: 'keiei',
  uriage: 'tomato',
  hachimitsu: 'tomato',
};
var STAFF_ROOM_ICON_ = '<img class="rimg" alt="" src="https://ttsuperzuco.github.io/tt/icons/staffroom-192.png" style="height:1.3em;width:auto;vertical-align:-.3em">';
var ROLE_DEFS_ = [
  { id: 'jitsumu', icon: '<img class="rimg" alt="" src="https://ttsuperzuco.github.io/tt/icons/ryutool-192.png" style="height:1.3em;width:auto;vertical-align:-.3em">', title: 'りゅう画面' },
  { id: 'keiei', icon: '🐉', title: 'りゅうツール' },
  { id: 'kaihatsu', icon: '🧑‍💻', title: '開発中の機能' }
];
function tileGroup_(id) { return TILE_GROUP_[id] || 'jitsumu'; }
var BLANK_AFTER_ = { jitsumu: ['bcast'] };
function tilesGap_(list, gaps, draw) {   
  var n = 0;
  return list.map(function (t) {
    var h = draw(t); n++;
    if ((gaps || []).indexOf(t.id) >= 0 && n % 2 === 1) { h += '<div class="tilegap"></div>'; n++; }
    return h;
  }).join('');
}
var SUB_ROLES_ = { jitsumu: [{ id: 'tomato', icon: '🍅', title: 'TOMATO画面' }] };
var ROLEMENU_SCRIPT_ =
'<script>(function(){' +
'var menu=document.getElementById("rolemenu");if(!menu)return;' +
'function remember(id){try{if(id)sessionStorage.setItem("sz_home_group",id);else sessionStorage.removeItem("sz_home_group");}catch(e){}}' +
'function showMenu(){remember("");menu.style.display="";var g=document.querySelectorAll(".group");for(var i=0;i<g.length;i++)g[i].style.display="none";window.scrollTo(0,0);}' +
'function showGroup(id){remember(id);menu.style.display="none";var g=document.querySelectorAll(".group");for(var i=0;i<g.length;i++)g[i].style.display=(g[i].id==="group-"+id)?"":"none";window.scrollTo(0,0);}' +
'var rb=menu.querySelectorAll(".rolebtn[data-role]");for(var i=0;i<rb.length;i++){(function(b){b.addEventListener("click",function(){showGroup(b.getAttribute("data-role"));});})(rb[i]);}' +
'var bb=document.querySelectorAll(".backbtn");for(var j=0;j<bb.length;j++){bb[j].addEventListener("click",showMenu);}' +
'try{var sg=sessionStorage.getItem("sz_home_group");if(sg&&document.getElementById("group-"+sg)){menu.style.display="none";var g2=document.querySelectorAll(".group");for(var k=0;k<g2.length;k++)g2[k].style.display=(g2[k].id==="group-"+sg)?"":"none";}}catch(e){}' +
'})();</script>';
var EXTLINK_SCRIPT_ =
'<script>(function(){' +
'var app=false;' +
'try{app=(window.navigator.standalone===true)||(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches);}catch(e){}' +
'if(!app)return;' +
'var a=document.querySelectorAll(\'a.tile[target="_blank"]\');' +
'for(var i=0;i<a.length;i++){(function(el){el.addEventListener("click",function(ev){' +
'var u=el.getAttribute("href");if(!u)return;ev.preventDefault();' +
'var r=document.getElementById("root");' +
'if(r)r.innerHTML=\'<div class="boot"><div class="bootText">ズコがお散歩中...</div>\'+' +
'\'<img src="icons/zuko-boot.png" alt="" class="bootIcon" onload="this.className+=&quot; ok&quot;"></div>\';' +
'window.location.href=u;' +
'});})(a[i]);}' +
'})();</script>' +
'<script>(function(){' +
'document.addEventListener("click",function(ev){' +
'var a=ev.target&&ev.target.closest?ev.target.closest("a.tile[data-tid]"):null;' +
'var api=window.pywebview&&window.pywebview.api;if(!a||!api||!api.launch_own)return;' +
'ev.preventDefault();var u=a.getAttribute("href");' +
'api.launch_own(a.getAttribute("data-tid")).then(function(r){if(!(r&&r.ok)&&u)window.location.href=u;},function(){if(u)window.location.href=u;});' +
'});' +
'})();</script>';
var HOME_MY_ORDER_KEY_ = 'sz_my_tile_order';
function homeMyOrder_() {
  try {
    if (typeof localStorage === 'undefined') return null;
    var a = JSON.parse(localStorage.getItem(HOME_MY_ORDER_KEY_) || 'null');
    return (a && a.length) ? a : null;
  } catch (e) { return null; }
}
function homeSortBoot_(KEY, OPT) {
  OPT = OPT || {};
  var SEL = OPT.tile || 'a.tile', IDATTR = OPT.idAttr || 'data-tid';
  var home = document.querySelector('.home.hsort');
  if (!home) return;
  var HOLD = 450;   
  var SLOP = 10;    
  var st = null;    
  var lastDragAt = 0, lastTouchAt = 0;
  var boxes = Array.prototype.slice.call(home.querySelectorAll(OPT.boxes || '.tiles'));

  function tilesOf(box) { return Array.prototype.slice.call(box.querySelectorAll(SEL)); }
  function idsOf(box) { return tilesOf(box).map(function (a) { return a.getAttribute(IDATTR); }); }
  function regap(box) {
    var old = box.querySelectorAll('.tilegap');
    for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
    var gaps = (box.getAttribute('data-gaps') || '').split(',');
    var t = tilesOf(box), n = 0;
    for (var j = 0; j < t.length; j++) {
      n++;
      var want = OPT.gapAfter ? OPT.gapAfter(t[j], t[j + 1] || null) : gaps.indexOf(t[j].getAttribute(IDATTR)) >= 0;
      if (want && n % 2 === 1) {
        var g = document.createElement('div'); g.className = 'tilegap';
        box.insertBefore(g, t[j].nextSibling); n++;
      }
    }
  }
  function rectsOf(box, skip) {
    var out = [], t = tilesOf(box);
    for (var i = 0; i < t.length; i++) { if (t[i] !== skip) out.push([t[i], t[i].getBoundingClientRect()]); }
    return out;
  }
  function slide(before) {
    var moved = [];
    for (var i = 0; i < before.length; i++) {
      var el = before[i][0], r0 = before[i][1];
      el.style.transition = 'none'; el.style.transform = 'none';
      var r1 = el.getBoundingClientRect();
      var dx = r0.left - r1.left, dy = r0.top - r1.top;
      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
        el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; moved.push(el);
      } else { el.style.transform = ''; el.style.transition = ''; }
    }
    if (!moved.length) return;
    void home.offsetWidth;   
    for (var k = 0; k < moved.length; k++) {
      moved[k].style.transition = 'transform .17s ease'; moved[k].style.transform = '';
    }
    setTimeout(function () {
      for (var m = 0; m < moved.length; m++) { if (!moved[m].style.transform) moved[m].style.transition = ''; }
    }, 240);
  }
  function boxOrigin(box) {
    var b = box.getBoundingClientRect();
    return { x: b.left + box.clientLeft, y: b.top + box.clientTop };
  }
  function place() {
    var el = st.el, o = boxOrigin(st.box);
    el.style.transform = 'translate(' + (st.x - st.gx - o.x - el.offsetLeft) + 'px,' +
      (st.y - st.gy - o.y - el.offsetTop) + 'px) scale(1.05)';
  }
  function over() {
    if (Date.now() < st.lock) return;
    var o = boxOrigin(st.box), fx = st.x - o.x, fy = st.y - o.y;
    var all = tilesOf(st.box), t = null;
    for (var i = 0; i < all.length; i++) {
      var a = all[i];
      if (a !== st.el && fx >= a.offsetLeft && fx <= a.offsetLeft + a.offsetWidth &&
          fy >= a.offsetTop && fy <= a.offsetTop + a.offsetHeight) { t = a; break; }
    }
    var hit = OPT.zoneAt ? OPT.zoneAt(st.x, st.y, st.el) : null;
    var ans = (!hit && t && OPT.into)
      ? OPT.into(st.el, t, (fx - t.offsetLeft) / (t.offsetWidth || 1), (fy - t.offsetTop) / (t.offsetHeight || 1)) : false;
    if (!hit && ans === true) hit = t;
    if (st.into && st.into !== hit) { st.into.classList.remove('hinto'); st.into = null; }
    var side = (!hit && typeof ans === 'number' && ans > 0) ? t : null;
    if (st.side && st.side !== side) { st.side.classList.remove('hside'); st.side = null; st.sideAt = 0; }
    if (hit) { st.into = hit; hit.classList.add('hinto'); return; }
    if (side) {   
      if (st.side !== side) {
        st.side = side; st.sideAt = Date.now() + ans; side.classList.add('hside');
        setTimeout(function () { if (st && st.drag && st.side === side) over(); }, ans + 20);   
        return;
      }
      if (Date.now() < st.sideAt) return;
      side.classList.remove('hside'); st.side = null; st.sideAt = 0;
    }
    if (!t) return;
    if (OPT.canSwap && !OPT.canSwap(st.el, t)) return;
    var before = rectsOf(st.box, st.el);
    if (all.indexOf(st.el) < all.indexOf(t)) st.box.insertBefore(st.el, t.nextSibling);
    else st.box.insertBefore(st.el, t);
    regap(st.box);
    slide(before);
    st.lock = Date.now() + 120;
    place();
  }
  function tick() {
    if (!st || !st.drag) return;
    var top = OPT.topGap ? (OPT.topGap() || 0) : 0;
    var h = window.innerHeight - (OPT.bottomGap ? (OPT.bottomGap() || 0) : 0), v = 0, EDGE = 84;
    if (st.y < top + EDGE && st.y >= top) v = -Math.ceil((top + EDGE - st.y) / 6);
    else if (st.y > h - EDGE && st.y <= h) v = Math.ceil((st.y - (h - EDGE)) / 6);
    if (v) {
      var y0 = window.pageYOffset;
      window.scrollBy(0, v);
      if (window.pageYOffset !== y0) place();
    }
    over();   
    st.raf = requestAnimationFrame(tick);
  }
  function showReset() {
    var r = home.querySelectorAll('.hreset');
    for (var i = 0; i < r.length; i++) r[i].style.display = '';
  }
  function save() {
    var all = [];
    for (var i = 0; i < boxes.length; i++) all = all.concat(idsOf(boxes[i]));
    try { if (OPT.save) OPT.save(all); else localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {}
    showReset();
  }
  function unbind(s) {
    if (s.tm) { s.el.removeEventListener('touchmove', s.tm); s.el.removeEventListener('touchend', s.te); s.el.removeEventListener('touchcancel', s.te); }
    if (s.mm) { document.removeEventListener('mousemove', s.mm); document.removeEventListener('mouseup', s.mu); }
  }
  function down(tile, x, y) {
    st = { el: tile, box: tile.parentNode, x: x, y: y, x0: x, y0: y, drag: false, lock: 0 };
    st.timer = setTimeout(lift, HOLD);
  }
  function lift() {
    if (!st || st.drag) return;
    var o = boxOrigin(st.box);
    st.gx = st.x - o.x - st.el.offsetLeft; st.gy = st.y - o.y - st.el.offsetTop;
    st.drag = true; st.start = idsOf(st.box).join(',');
    st.el.style.transition = 'box-shadow .12s ease';
    st.el.classList.add('tdrag'); home.classList.add('hsorting');
    try { if (navigator.vibrate) navigator.vibrate(25); } catch (e) {}
    if (OPT.lift) OPT.lift(st.el);
    place();
    st.raf = requestAnimationFrame(tick);
  }
  function move(x, y, ev) {
    if (!st) return;
    st.x = x; st.y = y;
    if (!st.drag) {
      if (Math.abs(x - st.x0) > SLOP || Math.abs(y - st.y0) > SLOP) { clearTimeout(st.timer); unbind(st); st = null; }
      return;
    }
    if (ev && ev.cancelable) ev.preventDefault();   
    if (Math.abs(x - st.x0) > SLOP || Math.abs(y - st.y0) > SLOP) st.moved = true;
    place(); over();
  }
  function up(ev) {
    if (!st) return;
    clearTimeout(st.timer);
    var s = st; st = null;
    unbind(s);
    if (!s.drag) return;
    try { cancelAnimationFrame(s.raf); } catch (e) {}
    if (ev && ev.cancelable) ev.preventDefault();   
    lastDragAt = Date.now();
    var el = s.el;
    el.style.zIndex = '60';
    el.style.transition = 'transform .17s ease, box-shadow .17s ease';
    el.style.transform = '';
    el.classList.remove('tdrag'); home.classList.remove('hsorting');
    setTimeout(function () { el.style.transition = ''; el.style.zIndex = ''; }, 240);
    if (OPT.end) OPT.end(el);
    if (s.side) s.side.classList.remove('hside');
    if (s.into) { s.into.classList.remove('hinto'); if (OPT.dropInto) OPT.dropInto(el, s.into); return; }
    if (!s.moved && OPT.still) { OPT.still(el); return; }
    if (idsOf(s.box).join(',') !== s.start) save();
  }
  function tileAt(box, target) {
    var t = (target && target.closest) ? target.closest(SEL) : null;
    return (t && t.parentNode === box) ? t : null;
  }
  boxes.forEach(function (box) {
    box.addEventListener('touchstart', function (ev) {
      lastTouchAt = Date.now();
      if (ev.touches.length !== 1) { if (st && !st.drag) { clearTimeout(st.timer); unbind(st); st = null; } return; }
      if (st) return;
      var t = tileAt(box, ev.target); if (!t) return;
      var p = ev.touches[0];
      down(t, p.clientX, p.clientY);
      st.tm = function (e) { var q = e.touches[0]; if (q) move(q.clientX, q.clientY, e); };
      st.te = function (e) { lastTouchAt = Date.now(); up(e); };
      t.addEventListener('touchmove', st.tm, { passive: false });
      t.addEventListener('touchend', st.te);
      t.addEventListener('touchcancel', st.te);
    }, { passive: true });
    box.addEventListener('mousedown', function (ev) {
      if (ev.button !== 0 || st || Date.now() - lastTouchAt < 1200) return;
      var t = tileAt(box, ev.target); if (!t) return;
      down(t, ev.clientX, ev.clientY);
      st.mm = function (e) { move(e.clientX, e.clientY, e); };
      st.mu = function (e) { up(e); };
      document.addEventListener('mousemove', st.mm);
      document.addEventListener('mouseup', st.mu);
    });
    box.addEventListener('click', function (ev) {
      if (Date.now() - lastDragAt < 700) { ev.preventDefault(); ev.stopPropagation(); }
    }, true);
    box.addEventListener('contextmenu', function (ev) {
      if ((st || Date.now() - lastDragAt < 900) && tileAt(box, ev.target)) ev.preventDefault();
    });
    box.addEventListener('dragstart', function (ev) { if (tileAt(box, ev.target)) ev.preventDefault(); });
  });
  function resetOrder() {
    try { if (OPT.clear) OPT.clear(); else localStorage.removeItem(KEY); } catch (e) {}
    boxes.forEach(function (box) {
      var before = rectsOf(box, null);
      var t = tilesOf(box).sort(function (a, b) {
        return Number(a.getAttribute('data-def')) - Number(b.getAttribute('data-def'));
      });
      for (var i = 0; i < t.length; i++) box.appendChild(t[i]);
      regap(box);
      slide(before);
    });
    showReset();
  }
  var rb = home.querySelectorAll(OPT.resetSel || '.hresetbtn');   
  for (var i = 0; i < rb.length; i++) {
    rb[i].addEventListener('click', function () {
      var msg = 'ボタンを\n初期の並びに戻しますか？😊';   
      if (OPT.confirm) OPT.confirm(msg, resetOrder);
      else if (typeof szPopup_ === 'function') szPopup_(msg, { cancel: true, icon: '', onYes: resetOrder });
      else resetOrder();
    });
  }
}
var HOMESORT_SCRIPT_ = '<script>(' + homeSortBoot_.toString() + ')(' + JSON.stringify(HOME_MY_ORDER_KEY_) +
  ', {"boxes":".tiles:not(.hfold)","resetSel":".hresetbtn:not(.hfoldreset)"});</' + 'script>';
function homeFolderBoot_(OPT) {
  OPT = OPT || {};
  var START = [
    { k: 'd1', d: true, f: '施術直後', items: ['sejutsugo', 'sgline', 'shomeisho'] },
    { k: 'd2', d: true, f: 'SNS', items: ['insta', 'threads', 'hachimitsu', 'facebook', 'timetree'] },
    { k: 'd3', d: true, f: '予約系', items: ['yoyaku', 'akijikan', 'ttapp', 'lt', 'conflict'] },
    { k: 'd4', d: true, f: '在庫売上\n管理', items: ['gumicha', 'hanbai', 'procstock', 'no31review', 'uriage', 'uriagebook'] },   
    { k: 'd6', d: true, f: 'お客様系', items: ['rireki', 'links', 'unanswered', 'telsearch', 'yform'] },   
    { k: 'd8', d: true, f: 'スタッフ系', items: ['manual'] },
    { k: 'd5', d: true, f: 'お知らせ\n＆配信', items: ['zenjitsu', 'mita', 'bcast'] },
    { k: 'd7', d: true, f: 'マニュアル', items: ['linereply', 'browlash', 'shomeiman', 'ubman'] }];
  var MOVES = [{ to: 'd2', id: 'timetree' }, { to: 'd2', id: 'facebook' }, { to: 'd4', id: 'uriagebook' },
    { to: 'd6', id: 'rireki' }, { to: 'd6', id: 'links', from: 'd3' }, { to: 'd6', id: 'unanswered' },
    { to: 'd8', id: 'manual', from: 'd6' },   
    { to: 'd7', id: 'shomeiman' },   
    { to: 'd7', id: 'ubman' },   
    { to: 'd7', id: 'linereply' },   
    { to: 'd7', id: 'browlash' },   
    { to: 'd4', id: 'no31review' },   
    { to: 'd4', id: 'gumicha' },   
    { to: 'd6', id: 'telsearch' }, { to: 'd6', id: 'yform' }];   
  if (OPT.start) { START = OPT.start; MOVES = []; }
  var PALETTE = ['#f97316', '#ec4899', '#22c55e', '#eab308', '#3b82f6', '#a855f7', '#14b8a6', '#ef4444', '#84cc16', '#06b6d4'];
  var group = document.querySelector(OPT.group || '#group-jitsumu');
  if (!group || !window.homeSortBoot_ && typeof homeSortBoot_ !== 'function') return;
  var SEL = OPT.tile || 'a.tile', IDATTR = OPT.idAttr || 'data-tid';
  var boxes = Array.prototype.slice.call(group.querySelectorAll('.tiles'));
  var box = group.querySelector('.tiles.hfold') || boxes[0];
  if (!box) return;
  var TAG = (SEL.split('.')[0] || 'a').toLowerCase();
  var titleEl = group.querySelector('.grouptitle > span') || group.querySelector('.grouptitle');
  var titleHtml = titleEl ? titleEl.innerHTML : '';   
  var backBtn = group.querySelector('.backbtn');
  var backText = backBtn ? backBtn.textContent : '';
  var BACK_IN_FOLDER = '← トップ画面へ戻る';
  var resetBtn = group.querySelector('.hresetbtn');

  if (!document.getElementById('hfoldCss')) {
    var css = document.createElement('style'); css.id = 'hfoldCss';
    css.textContent =
      '.tiles.hfold { grid-auto-rows:1fr; }' +
      '.tiles.hfold.fttop .tile:not(.ftfolder)::before { display:none; }' +
      '.tiles.hfold.ftin .tile::before { background:var(--ftc, #94a3b8) !important; }' +
      '.tiles.hfold .tile.ftfolder { overflow:visible; border-color:var(--ftc); box-shadow:inset 0 0 0 1px var(--ftc), 0 6px 18px rgba(0,0,0,.07); }' +
      '.tiles.hfold .tile.ftfolder::before { display:none; }' +
      '.tiles.hfold .tile.ftfolder::after { content:""; position:absolute; left:14px; top:-10px; width:48px; height:11px; border-radius:8px 8px 0 0; background:var(--ftc); }' +
      '.tiles.hfold .tile.ftfolder.hside { box-shadow:-7px 0 0 0 #fbbf24, inset 0 0 0 1px var(--ftc); }' +
      '.ftmini { flex:none; width:74px; height:74px; border-radius:14px; display:grid; grid-template-columns:1fr 1fr; grid-template-rows:1fr 1fr; gap:3px; padding:3px; box-sizing:border-box; margin-right:6px; }' +
      '.ftmini .ticon { width:32px; height:32px; font-size:26px; border-radius:7px; background:transparent!important; margin:auto; }' +
      '.ftmini .ticon img, .ftmini .ticon svg { width:32px; height:32px; }' +
      '.ftmini .ftmore { font-size:16px; font-weight:900; color:#475569; display:grid; place-items:center; }' +
      '.ftmini.ft6 { width:86px; grid-template-columns:1fr 1fr 1fr; gap:2px; }' +
      '.ftmini.ft6 .ticon, .ftmini.ft6 .ticon img, .ftmini.ft6 .ticon svg { width:25px; height:25px; font-size:20px; border-radius:6px; }' +
      '.ftmini.ft6 .ftmore { font-size:13px; }' +
      '.ftmini.ft6 .lt2 svg { width:12px; height:12px; }' +
      '.ftlab { flex:1; min-width:0; display:flex; flex-direction:column; justify-content:center; }' +
      '.ftlab .tname { flex:none; word-break:auto-phrase; white-space:pre-line; }' +
      '.tile.hinto { outline:3px solid #fbbf24; outline-offset:-3px; transform:scale(1.06); transition:transform .12s ease; }' +
      '.tile.hside { box-shadow:-7px 0 0 0 #fbbf24; }' +
      '.fttoast { position:fixed; left:50%; bottom:24px; transform:translateX(-50%); background:#fff; color:#12303c; font-weight:800; border-radius:14px; padding:12px 16px; box-shadow:0 6px 20px rgba(0,0,0,.25); display:none; z-index:10002; font-size:.95rem; max-width:90vw; text-align:center; }' +
      '.ftmbtn { display:block; width:100%; font:inherit; font-size:1.2rem; font-weight:800; padding:14px; margin:0 0 10px; border-radius:12px; border:0; background:#fff; color:#12303c; cursor:pointer; }' +
      '.ftmtitle { font-size:1.3rem; font-weight:900; margin-bottom:14px; }' +
      '.ftname { width:100%; box-sizing:border-box; font:inherit; font-size:1.3rem; font-weight:800; padding:12px 14px; border-radius:12px; border:0; color:#12303c; }' +
      '.hfoldwrap, .ftbar, .fttoast { -webkit-user-select:none; user-select:none; -webkit-touch-callout:none; }' +
      '.ftbar { position:fixed; left:0; right:0; top:0; z-index:50; display:none; background:rgba(18,48,60,.97); padding:calc(14px + env(safe-area-inset-top)) 12px 14px; border-radius:0 0 18px 18px; box-shadow:0 8px 24px rgba(0,0,0,.3); }' +
      '.ftbhint { color:#fff; font-weight:800; font-size:.95rem; text-align:center; margin-bottom:10px; }' +
      '.ftzones { display:flex; flex-wrap:wrap; gap:10px; max-width:640px; margin:0 auto; }' +
      '.ftzone { flex:0 0 calc(50% - 5px); box-sizing:border-box; background:#fff; color:#12303c; font-weight:900; font-size:1.1rem; border-radius:14px; padding:16px 12px; text-align:center; }' +
      '.ftzone.ftfull { flex-basis:100%; }' +
      '.ftzone.hinto { outline:3px solid #fbbf24; outline-offset:-3px; background:#fef3c7; transform:scale(1.04); transition:transform .12s ease; }';
    document.head.appendChild(css);
  }
  group.classList.add('hfoldwrap');
  box.classList.add('hfold');
  box.removeAttribute('data-gaps');

  var T = {};
  boxes.forEach(function (b) {
    Array.prototype.slice.call(b.querySelectorAll(SEL)).forEach(function (el) {
      var id = el.getAttribute(IDATTR);
      if (id && id.charAt(0) !== '@' && !T[id]) T[id] = el;
    });
  });
  var hold = document.createElement('div'); hold.style.display = 'none'; group.appendChild(hold);
  boxes.forEach(function (b) {   
    if (b === box) return;
    Array.prototype.slice.call(b.querySelectorAll(SEL)).forEach(function (el) { hold.appendChild(el); });
    b.style.display = 'none';
    var prev = b.previousElementSibling;
    if (prev && prev.classList.contains('grouptitle')) prev.style.display = 'none';
  });

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function one(s) { return String(s).replace(/\n/g, ''); }
  function lbl(id) { var n = T[id] && T[id].querySelector('.tname'); return n ? n.textContent.replace(/\s+/g, '') : id; }
  function iconOf(id) { var n = T[id] && T[id].querySelector('.ticon'); return n ? n.outerHTML : ''; }
  var seq = 0;
  function newKey() { seq++; return 'f' + Date.now().toString(36) + seq; }
  function nextColor(list) {
    var used = {};
    (list || []).forEach(function (x) { if (typeof x !== 'string' && x.c) used[x.c.toLowerCase()] = 1; });
    for (var i = 0; i < PALETTE.length; i++) if (!used[PALETTE[i]]) return PALETTE[i];
    return PALETTE[(list || []).length % PALETTE.length];
  }
  var DEF = {};
  START.forEach(function (F) { DEF[F.k] = F; });
  var DEF_BY_NAME = {};
  START.forEach(function (F) { DEF_BY_NAME[one(F.f)] = F.k; });
  function clean(list) {
    var out = [], seenFree = {}, seenDef = {}, keys = {};
    (list || []).forEach(function (x) {
      if (typeof x === 'string') { if (T[x] && !seenFree[x]) { out.push(x); seenFree[x] = 1; } return; }
      if (!x || !x.items) return;
      var k = x.k ? String(x.k) : '';
      if (!DEF[k] && DEF_BY_NAME[one(x.f || '')] && !keys[DEF_BY_NAME[one(x.f || '')]]) k = DEF_BY_NAME[one(x.f || '')];   
      if (!k || keys[k]) k = newKey();
      keys[k] = 1;
      var d = !!DEF[k], seen = d ? {} : seenFree;
      var it = x.items.filter(function (y) { if (!T[y] || seen[y] || (d && seenDef[y])) return false; seen[y] = 1; if (d) seenDef[y] = 1; return true; });
      var c = (typeof x.c === 'string' && /^#[0-9a-fA-F]{6}$/.test(x.c)) ? x.c : '';
      var m = (d && Array.isArray(x.m)) ? x.m.filter(function (y) { return typeof y === 'string'; }) : [];
      if (it.length || d) out.push({ k: k, f: d ? DEF[k].f : String(x.f || 'フォルダ'), items: it, c: c, d: d, m: m });   
    });
    START.forEach(function (F, si) {
      if (keys[F.k]) return;
      var nf = { k: F.k, f: F.f, items: F.items.filter(function (y) { return !!T[y] && !seenDef[y] && (seenDef[y] = 1); }), c: '', d: true, m: [] };
      var at = -1;
      for (var j = si - 1; j >= 0 && at < 0; j--) { var P = fold(START[j].k); if (P) at = out.indexOf(P); }
      if (at >= 0) out.splice(at + 1, 0, nf); else out.push(nf);
    });
    function fold(k) { for (var i = 0; i < out.length; i++) if (typeof out[i] !== 'string' && out[i].k === k) return out[i]; return null; }
    MOVES.forEach(function (L) {   
      var mk = (L.from ? L.from + '>' : '') + L.to + ':' + L.id, F = fold(L.to);
      if (!F || !T[L.id] || F.m.indexOf(mk) >= 0) return;
      F.m.push(mk);
      var G = L.from ? fold(L.from) : null;
      if (G) G.items = G.items.filter(function (y) { return y !== L.id; });
      if (F.items.indexOf(L.id) < 0) F.items.push(L.id);
      seenDef[L.id] = 1;
    });
    (function () {
      var F4 = fold('d4'), mk = 'swap:d4:gumicha<procstock';
      if (!F4 || F4.m.indexOf(mk) >= 0) return;
      F4.m.push(mk);
      var ip = F4.items.indexOf('procstock'), ig = F4.items.indexOf('gumicha');
      if (ip >= 0 && ig >= 0 && ip < ig) { F4.items[ip] = 'gumicha'; F4.items[ig] = 'procstock'; }
    })();
    (function () {
      var F6 = fold('d6'), F5 = fold('d5'), mk = 'swap:d6<d5';
      if (!F6 || !F5 || F6.m.indexOf(mk) >= 0) return;
      F6.m.push(mk);
      var i5 = out.indexOf(F5), i6 = out.indexOf(F6);
      if (i5 >= 0 && i6 >= 0 && i5 < i6) { out[i5] = F6; out[i6] = F5; }
    })();
    (function () {
      var TO = OPT.topOnce, F1 = fold('d1');
      if (!TO || !TO.mark || !Array.isArray(TO.ids) || !F1) return;
      var mk = 'top:' + TO.mark;
      if (F1.m.indexOf(mk) >= 0) return;
      F1.m.push(mk);
      var ids = TO.ids.filter(function (id, i, a) { return !!T[id] && a.indexOf(id) === i; });
      if (!ids.length) return;
      for (var i = out.length - 1; i >= 0; i--) {
        var x = out[i];
        if (typeof x === 'string') { if (ids.indexOf(x) >= 0) out.splice(i, 1); continue; }
        if (x.d) continue;
        x.items = x.items.filter(function (y) { return ids.indexOf(y) < 0; });
        if (!x.items.length) out.splice(i, 1);
      }
      Array.prototype.unshift.apply(out, ids);
      ids.forEach(function (id) { seenFree[id] = 1; });
    })();
    Object.keys(T).forEach(function (id) { if (!seenFree[id] && !seenDef[id]) out.push(id); });
    out.forEach(function (x) { if (typeof x !== 'string' && !x.c) x.c = (DEF[x.k] && DEF[x.k].c) || nextColor(out); });
    return norm(out);
  }
  function norm(list) {
    var a = [], b = [];
    (list || []).forEach(function (x) { (typeof x === 'string' ? a : b).push(x); });
    return a.concat(b);
  }
  function isFold(el) { return !!el && (el.getAttribute(IDATTR) || '').charAt(0) === '@'; }
  function isHiddenEmpty(x) { return !!OPT.hideEmpty && typeof x !== 'string' && !!x && x.d && !x.items.length; }
  var ST = OPT.store || { local: 'sz_home_folders' };
  if (typeof OPT.storeFn === 'function') ST.fn = OPT.storeFn;   
  function load() {
    try {
      if (ST.pc || ST.fn) { if (ST.saved && ST.saved.length) return clean(ST.saved); }
      else { var s = localStorage.getItem(ST.local); if (s) return clean(JSON.parse(s)); }
    } catch (e) {}
    return clean(START);
  }
  function save() {
    try {
      if (ST.fn) ST.fn(items);   
      else if (ST.pc) { if (window.pywebview && window.pywebview.api && window.pywebview.api.save_folders) window.pywebview.api.save_folders(items); }
      else localStorage.setItem(ST.local, JSON.stringify(items));
    } catch (e) {}
  }
  function forget() {
    try {
      if (ST.fn) ST.fn(null);
      else if (ST.pc) { if (window.pywebview && window.pywebview.api && window.pywebview.api.save_folders) window.pywebview.api.save_folders(null); }
      else localStorage.removeItem(ST.local);
    } catch (e) {}
  }
  var items = load(), openF = null;
  var OPENKEY = 'sz_home_folder:' + (OPT.group || '#group-jitsumu');
  function rememberOpen() {
    var k = openF ? openF.k : '';
    if (typeof OPT.onOpen === 'function') { try { OPT.onOpen(k); } catch (e) {} return; }
    try { if (k) sessionStorage.setItem(OPENKEY, k); else sessionStorage.removeItem(OPENKEY); } catch (e) {}
  }
  (function () {
    var k = '';
    if (typeof OPT.onOpen === 'function') k = OPT.openKey || '';
    else { try { k = sessionStorage.getItem(OPENKEY) || ''; } catch (e) {} }
    if (k) { openF = folderByKey(k); if (openF && isHiddenEmpty(openF)) openF = null; }
  })();
  group.addEventListener('contextmenu', function (ev) { if (ev.target && ev.target.closest && ev.target.closest('.tiles.hfold')) ev.preventDefault(); });
  function folderByKey(k) { for (var i = 0; i < items.length; i++) if (typeof items[i] !== 'string' && items[i].k === k) return items[i]; return null; }

  function folderEl(F) {
    var n = F.items.length, cells = '', six = n > 4, show = n > 6 ? 5 : n;
    for (var k = 0; k < show; k++) cells += iconOf(F.items[k]);
    if (n > 6) cells += '<span class="ftmore">+' + (n - 5) + '</span>';
    var el = document.createElement(TAG);
    el.className = 'tile ftfolder';
    el.setAttribute(IDATTR, '@' + F.k);
    if (TAG === 'a') { el.setAttribute('href', '#'); el.setAttribute('draggable', 'false'); }
    else el.setAttribute('type', 'button');
    el.style.setProperty('--ftc', F.c);
    el.innerHTML = '<span class="ftmini' + (six ? ' ft6' : '') + '" style="background:' + F.c + '33">' + cells + '</span>' +
      '<span class="ftlab"><span class="tname">' + esc(F.f) + '</span></span>';
    return el;
  }
  function render() {
    if (openF && items.indexOf(openF) < 0) openF = null;
    Array.prototype.slice.call(box.children).forEach(function (c) {
      if (c.classList && c.classList.contains('ftfolder')) box.removeChild(c);
      else if (c.classList && c.classList.contains('tilegap')) box.removeChild(c);
      else hold.appendChild(c);
    });
    if (!openF) {
      box.classList.add('fttop'); box.classList.remove('ftin'); box.style.removeProperty('--ftc');
      items = norm(items);
      var gapIds = [], col = 0, vis = items.filter(function (x) { return !isHiddenEmpty(x); });
      vis.forEach(function (x, i) {
        box.appendChild(typeof x === 'string' ? T[x] : folderEl(x)); col++;
        var nx = vis[i + 1];
        if (typeof x === 'string' && nx && typeof nx !== 'string' && col % 2 === 1) {
          var g = document.createElement('div'); g.className = 'tilegap'; box.appendChild(g); col++; gapIds.push(x);
        }
      });
      box.setAttribute('data-gaps', gapIds.join(','));
      if (titleEl) titleEl.innerHTML = titleHtml;
      if (backBtn) backBtn.textContent = backText;
      if (resetBtn) resetBtn.style.visibility = '';
    } else {
      box.classList.add('ftin'); box.classList.remove('fttop'); box.style.setProperty('--ftc', openF.c);
      openF.items.forEach(function (id) { box.appendChild(T[id]); });
      box.setAttribute('data-gaps', '');
      if (titleEl) titleEl.textContent = '📂 ' + one(openF.f);
      if (backBtn) backBtn.textContent = BACK_IN_FOLDER;
      if (resetBtn) resetBtn.style.visibility = 'hidden';
    }
    Array.prototype.slice.call(box.children).forEach(function (c) { c.style.transform = ''; c.style.transition = ''; });
    if (OPT.backOnlyInFolder) {
      if (backBtn) (backBtn.parentNode || backBtn).style.display = openF ? '' : 'none';
      if (titleEl) (titleEl.parentNode && titleEl.parentNode !== group ? titleEl.parentNode : titleEl).style.display = openF ? '' : 'none';
    }
    if (typeof OPT.onRender === 'function') OPT.onRender(!!openF);
    rememberOpen();
  }
  var toastTm = null;
  function toast(m) {
    var t = document.getElementById('ftToast');
    if (!t) { t = document.createElement('div'); t.id = 'ftToast'; t.className = 'fttoast'; document.body.appendChild(t); }
    t.textContent = m; t.style.display = 'block';
    clearTimeout(toastTm); toastTm = setTimeout(function () { t.style.display = 'none'; }, 2200);
  }
  function done(m) { save(); render(); toast(m); }

  function sheet(title, btns) {
    var html = '<div class="ftmtitle">' + title + '</div>' + btns.map(function (b, i) {
      return '<button type="button" class="ftmbtn" data-k="' + i + '">' + b.label + '</button>';
    }).join('');
    var m = szPopup_(html, { isHtml: true, icon: '', yesLabel: '閉じる' });
    var bs = m.querySelectorAll('[data-k]');
    for (var i = 0; i < bs.length; i++) (function (el) {
      el.addEventListener('click', function () { if (m.parentNode) m.parentNode.removeChild(m); btns[+el.getAttribute('data-k')].fn(); });
    })(bs[i]);
  }
  function askName(title, cur, cb) {
    var inp = null;
    var m = szPopup_('<div class="ftmtitle">' + title + '</div><input type="text" class="ftname" maxlength="10" value="' + esc(cur) + '">',
      { isHtml: true, icon: '', cancel: true, yesLabel: '保存', onYes: function () { var v = String(inp.value || '').trim(); cb(v || cur || 'フォルダ'); } });
    inp = m.querySelector('.ftname');
    setTimeout(function () { try { inp.focus(); inp.select(); } catch (e) {} }, 60);
  }
  function isCopy(src) { return !!(src && src.d); }
  function removeFrom(id, src) {
    if (!src) { var i = items.indexOf(id); if (i >= 0) items.splice(i, 1); return i; }
    var j = src.items.indexOf(id); if (j >= 0) src.items.splice(j, 1); return -1;
  }
  function dropEmpty() { items = items.filter(function (x) { return typeof x === 'string' || x.d || x.items.length; }); }
  function moveToFolder(id, F, src) {
    if (F === src) { render(); return; }
    var copy = isCopy(src);
    if (!copy) removeFrom(id, src);
    var had = F.items.indexOf(id) >= 0;
    if (!had) F.items.push(id);
    dropEmpty();
    done(had ? '「' + lbl(id) + '」は「' + one(F.f) + '」にもう入っています'
      : '「' + lbl(id) + '」を「' + one(F.f) + '」に' + (copy ? 'コピー' : '移動') + 'しました');
  }
  function newFolder(id, src) {
    askName('新しいフォルダの名前を入力してください😊', '新しいフォルダ', function (nm) {
      if (!isCopy(src)) removeFrom(id, src);
      dropEmpty();
      var pos = items.length;
      for (var q = 0; q < items.length; q++) if (typeof items[q] !== 'string') { pos = q; break; }
      var NF = { k: newKey(), f: nm, items: [id], c: nextColor(items), d: false };
      items.splice(pos, 0, NF);
      openF = NF; window.scrollTo(0, 0);   
      done('新しいフォルダ「' + nm + '」を作成しました');
    });
  }
  function toTop(id, src) {
    if (!src) return;
    var copy = isCopy(src);
    if (!copy) removeFrom(id, src);
    var i = items.indexOf(id); if (i >= 0) items.splice(i, 1);
    items.splice(0, 0, id); dropEmpty();
    openF = null; window.scrollTo(0, 0);   
    done('「' + lbl(id) + '」をトップ画面に' + (copy ? 'コピー' : '移動') + 'しました');
  }
  function inDefault(id) { for (var i = 0; i < items.length; i++) if (typeof items[i] !== 'string' && items[i].d && items[i].items.indexOf(id) >= 0) return items[i]; return null; }
  function delFromTop(id) {
    if (OPT.delAny && openF) {
      var j = openF.items.indexOf(id); if (j < 0) return;
      openF.items.splice(j, 1); var nm0 = one(openF.f); dropEmpty();
      done('「' + lbl(id) + '」を「' + nm0 + '」から削除しました'); return;
    }
    if (!OPT.delAny && !inDefault(id)) return;
    var i = items.indexOf(id); if (i < 0) return;
    items.splice(i, 1);
    done('「' + lbl(id) + '」を' + (OPT.topName || 'トップ画面') + 'から削除しました');
  }
  function ungroup(F) {
    var i = items.indexOf(F); if (i < 0 || F.d) return;
    var add = F.items.filter(function (y) { return items.indexOf(y) < 0; });
    items.splice.apply(items, [i, 1].concat(add));
    if (openF === F) openF = null;
    done('フォルダ「' + one(F.f) + '」を解除しました');
  }
  function menuFor(el) {
    var tid = el.getAttribute(IDATTR) || '';
    if (tid.charAt(0) === '@') {
      var F = folderByKey(tid.slice(1)); if (!F) return;
      if (F.d) return;
      var btns = [{ label: '✏️ 名前を変更', fn: function () {
        askName('フォルダの名前を入力してください😊', one(F.f), function (nm) { F.f = nm; done('名前を「' + nm + '」に変更しました'); });
      } }];
      btns.push({ label: '🗂️ フォルダを解除', fn: function () {   
        szPopup_('中のボタンは、すべてトップに戻ります。\nフォルダ「' + one(F.f) + '」を解除しますか？😊',
          { icon: '', cancel: true, yesLabel: '解除する', onYes: function () { ungroup(F); } });
      } });
      sheet('📂 ' + esc(one(F.f)), btns);
      return;
    }
    toast('動かして、上の行き先かフォルダの上で離してください😊');
  }
  function showBar(el) {
    var tid = el.getAttribute(IDATTR) || '';
    if (!T[tid]) return;
    var verb = isCopy(openF) ? 'コピー' : '移動';
    var z = [];
    var HOME = typeof OPT.toHome === 'function';
    if (HOME) z.push('<div class="ftzone ftfull" data-z="home">⏫ 一番トップの画面にコピー</div>');
    if (HOME && typeof OPT.toHomeNew === 'function') z.push('<div class="ftzone ftfull" data-z="homenew">⏫ 一番トップの画面の新しいフォルダへコピー</div>');
    if (openF) {
      z.push('<div class="ftzone ftfull" data-z="top">⬆️ ' + (HOME ? '一つ上の画面に' : (OPT.topName || 'トップ画面') + 'に') + verb + '</div>');
    }
    z.push('<div class="ftzone ftfull" data-z="new">' + (HOME && openF ? '⬆️ 一つ上の画面の新しいフォルダへ' : '＋ 新しいフォルダへ') + verb + '</div>');
    if (OPT.delAny) z.push('<div class="ftzone ftfull" data-z="del">🗑️ ' + (openF ? '「' + esc(one(openF.f)) + '」から削除' : (OPT.topName || 'トップ画面') + 'から削除') + '</div>');
    else if (!openF && inDefault(tid)) z.push('<div class="ftzone ftfull" data-z="del">🗑️ ' + (HOME ? 'この画面から削除' : 'トップ画面から削除') + '</div>');   
    var bar = document.getElementById('ftBar');
    if (!bar) { bar = document.createElement('div'); bar.id = 'ftBar'; bar.className = 'ftbar'; document.body.appendChild(bar); }
    bar.innerHTML = '<div class="ftbhint">行き先の上で離してください😊</div><div class="ftzones">' + z.join('') + '</div>';
    bar.style.display = 'block';
  }
  function hideBar() { var bar = document.getElementById('ftBar'); if (bar) bar.style.display = 'none'; }
  function barHeight() { var bar = document.getElementById('ftBar'); return (bar && bar.style.display !== 'none') ? bar.offsetHeight : 0; }
  function zoneAt(x, y) {
    if (!barHeight()) return null;
    var u = document.elementFromPoint(x, y);
    return (u && u.closest) ? u.closest('.ftzone') : null;
  }
  function sortSaved(ids) {
    if (openF) { openF.items = ids.filter(function (x) { return !!T[x]; }); save(); return; }
    var hid = items.filter(isHiddenEmpty);   
    items = norm(ids.map(function (x) { return x.charAt(0) === '@' ? folderByKey(x.slice(1)) : x; }).filter(function (x) { return !!x; }).concat(hid));
    save();
    setTimeout(render, 260);   
  }
  function resetAll() { forget(); items = clean(START); openF = null; render(); toast('初期の並びに戻しました'); }

  render();
  if (typeof OPT.expose === 'function') OPT.expose({ items: function () { return items; } });   
  homeSortBoot_(null, {
    tile: SEL, idAttr: IDATTR, boxes: (OPT.group || '#group-jitsumu') + ' .tiles.hfold', resetSel: (OPT.group || '#group-jitsumu') + ' .hresetbtn',
    save: sortSaved,
    clear: function () {},
    confirm: function (msg) { szPopup_(msg, { cancel: true, icon: '', onYes: resetAll }); },
    into: function (dragEl, t, px) {
      if (openF || isFold(dragEl) || !isFold(t)) return false;
      var first = box.querySelector('.ftfolder');
      return (px < 0.25 && t === first) ? 300 : true;
    },
    canSwap: function (dragEl, t) { return !!openF || isFold(dragEl) === isFold(t); },
    gapAfter: function (el, nx) { return !openF && !isFold(el) && isFold(nx); },
    dropInto: function (dragEl, t) {
      var id = dragEl.getAttribute(IDATTR); if (!T[id]) return;
      var src = openF, z = t.getAttribute('data-z');
      if (z) render();
      if (z === 'home') { openF = null; render(); OPT.toHome(id); return; }   
      if (z === 'homenew') { openF = null; render(); OPT.toHomeNew(id); return; }   
      if (z === 'new') { newFolder(id, src); return; }
      if (z === 'top') { toTop(id, src); return; }
      if (z === 'del') { delFromTop(id); return; }
      var F = folderByKey((z || t.getAttribute(IDATTR) || '').slice(1));
      if (F) moveToFolder(id, F, src);
    },
    still: function (el) { menuFor(el); },
    lift: showBar,
    end: hideBar,
    zoneAt: zoneAt,
    topGap: barHeight
  });
  box.addEventListener('click', function (ev) {
    var a = (ev.target && ev.target.closest) ? ev.target.closest('.ftfolder') : null;
    if (!a || a.parentNode !== box) return;
    ev.preventDefault(); ev.stopPropagation();
    openF = folderByKey((a.getAttribute(IDATTR) || '').slice(1)); render(); window.scrollTo(0, 0);
  });
  if (backBtn && backBtn.parentNode) backBtn.parentNode.addEventListener('click', function (ev) {
    if (!openF) return;
    var b = (ev.target && ev.target.closest) ? ev.target.closest('.backbtn') : null;
    if (b !== backBtn) return;
    ev.preventDefault(); ev.stopPropagation(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
    openF = null; render(); window.scrollTo(0, 0);
  }, true);
}
var HOMEFOLDER_SCRIPT_ = '<script>(' + homeFolderBoot_.toString() + ')({"group":"#group-jitsumu","tile":"a.tile","idAttr":"data-tid","store":{"local":"sz_home_folders"}});</' + 'script>';
var STAFF_HOMEFOLDER_SCRIPT_ = '<script>(' + homeFolderBoot_.toString() + ')({"group":"#group-jitsumu","tile":"a.tile","idAttr":"data-tid",' +
  '"hideEmpty":true,"backOnlyInFolder":true,"store":{"local":"sz_home_folders_staff"},' +
  '"onRender":function(o){var r=document.querySelector("#group-jitsumu .hfresetbar");if(r)r.style.display=o?"none":"";}});</' + 'script>';
var STAFF_TOP_ONCE_ = {
  reception: { mark: 'reception-2026-11-17', ids: ['zenjitsu', 'sejutsugo', 'links', 'ttapp', 'hanbai'] },
  pine: { mark: 'pine-2026-11-17', ids: ['insta', 'threads'] }
};
function staffHomeFolderScript_(who) {
  var t = STAFF_TOP_ONCE_[who];
  if (!t) return STAFF_HOMEFOLDER_SCRIPT_;
  return STAFF_HOMEFOLDER_SCRIPT_.replace('"hideEmpty":true,', '"hideEmpty":true,"topOnce":' + JSON.stringify(t) + ',');
}







function renderHome_(base, staff, dev, who) {
  var d = {};
  try { d = JSON.parse(getTileSettingsFile_().getBlob().getDataAsString('UTF-8')) || {}; } catch (ignore) {}
  return renderHomePage_({ perms: _permsFromCfg_(d), labels: _labelsFromCfg_(d), order: _orderFromCfg_(d) },
                          base, staff, dev, who);
}
var HOME_AS_PEOPLE_ = [
  { id: 'kanbu', mark: '🍅', title: 'トマト' },
  { id: 'mikan', mark: '🍊', title: 'みかん' },
  { id: 'olive', mark: '🫒', title: 'オリーブ' },
  { id: 'pine', mark: '🍍', title: 'パイン' },
  { id: 'reception', text: '受付PC' },
  { id: 'reception_sp', text: '受付スマホ' }
];
function homeAsWho_(dev) {
  if (typeof window !== 'undefined' && window.__SZ_AS_) return window.__SZ_AS_;   
  if (!dev || typeof location === 'undefined') return '';
  var m = /[?&]as=([a-z_]+)/.exec(location.search || '');
  if (!m) return '';
  for (var i = 0; i < HOME_AS_PEOPLE_.length; i++) { if (HOME_AS_PEOPLE_[i].id && HOME_AS_PEOPLE_[i].id === m[1]) return m[1]; }
  return '';
}
function homeAsRow_(base, cur, sim) {
  return '<div class="hasrow">' + HOME_AS_PEOPLE_.map(function (p) {
    var href = base + '?view=home&dev=1' + (p.id ? '&as=' + p.id : '') + (sim ? '&sim=1' : '');   
    return '<a class="hasbtn' + (p.text ? ' hastx' : '') + (p.id === cur ? ' on' : '') + '" href="' + href +
      '" target="_top" title="' + esc_(p.title || p.text) + 'の画面">' + esc_(p.mark || p.text) + '</a>';
  }).join('') + '</div>';
}
function renderHomePage_(cfg, base, staff, dev, who) {
  var perms = (cfg && cfg.perms) || defaultPerms_();
  var labels = (cfg && cfg.labels) || PERSON_LABEL_;
  var asWho = homeAsWho_(dev);
  var simV = !!asWho;
  var sfx = roleSfx_(staff, dev);
  if (asWho) { staff = asWho !== 'kanbu'; who = staff ? asWho : ''; dev = false; }
  var allow = personPerms_(perms, staff, dev, who);   
  var subtitle = dev ? '開発版（全ボタン表示）'
    : (staff ? (labels[who] || 'スタッフ') : 'TOMATOさん版');
  var order = (cfg && cfg.order) || DEFAULT_TILE_ORDER_;
  var byId = {};
  for (var oi = 0; oi < TILE_DEFS_.length; oi++) byId[TILE_DEFS_[oi].id] = TILE_DEFS_[oi];
  var orderedDefs = [];
  var placed = {};
  for (var oj = 0; oj < order.length; oj++) {
    if (byId[order[oj]] && !placed[order[oj]]) { orderedDefs.push(byId[order[oj]]); placed[order[oj]] = true; }
  }
  for (var ok = 0; ok < TILE_DEFS_.length; ok++) {   
    if (!placed[TILE_DEFS_[ok].id]) orderedDefs.push(TILE_DEFS_[ok]);
  }
  var mikokai = !!(dev && typeof window !== 'undefined' && window.__SZ_MIKOKAI_);
  var canSort = !asWho && !mikokai;   
  var defIdx = {};   
  for (var di = 0; di < orderedDefs.length; di++) defIdx[orderedDefs[di].id] = di;
  var mine = canSort ? homeMyOrder_() : ((asWho && cfg && cfg.asOrder && cfg.asOrder.length) ? cfg.asOrder : null);
  if (mine) {   
    var mineDefs = [], minePlaced = {};
    for (var mi = 0; mi < mine.length; mi++) {
      if (byId[mine[mi]] && !minePlaced[mine[mi]]) { mineDefs.push(byId[mine[mi]]); minePlaced[mine[mi]] = true; }
    }
    for (var mj = 0; mj < orderedDefs.length; mj++) { if (!minePlaced[orderedDefs[mj].id]) mineDefs.push(orderedDefs[mj]); }
    orderedDefs = mineDefs;
  }
  var shown = orderedDefs.filter(function (t) {
    if (t.always) return true;        
    if (!allow) return true;          
    return allow[t.id] === true;      
  });
  function tileA_(t) {
    var href = t.url ? t.url : (base + '?view=' + t.view + sfx);
    var target = t.url ? '_blank' : '_top';
    var rel = t.url ? ' rel="noopener"' : '';
    var sortAttr = (canSort || simV) ? (' data-tid="' + esc_(t.id) + '" data-def="' + defIdx[t.id] + '" draggable="false"') : '';
    return '<a class="tile ' + t.cls + '" href="' + href + '" target="' + target + '"' + rel + sortAttr + '>' +
      tileIcon_(t, dev || simV) + '<span class="tname">' + esc_(t.label) + '</span></a>';
  }
  function tilesBox_(list, gaps, extraCls) {
    return '<div class="tiles' + (extraCls ? ' ' + extraCls : '') + '"' + (canSort && gaps && gaps.length ? ' data-gaps="' + esc_(gaps.join(',')) + '"' : '') + '>' +
      tilesGap_(list, gaps, tileA_) + '</div>';
  }
  var resetHtml = canSort
    ? '<span class="hreset"><button type="button" class="hresetbtn">↺ 初期の並びに戻す</button></span>'
    : '';   
  var alertsHtml =
    '<a class="hkaburi" data-go="conflict" href="' + base + '?view=conflict' + sfx + '" target="_top" style="display:none">⚠️ 被り検出あり</a>' +
    '<a class="hkaburi hkinyu" data-go="lt" href="' + base + '?view=lt' + sfx + '" target="_top" style="display:none">⚠️ 記入漏れあり</a>' +
    '<a class="hkaburi hsgline" data-go="sgline" href="' + base + '?view=yoyaku_sejutsugo&mode=line' + sfx + '" target="_top" style="display:none">⚠️ 施術後LINE未送信あり</a>';
  var homeCls = canSort ? 'home hsort' : 'home';
  var sortScript = canSort ? HOMESORT_SCRIPT_ : '';
  var head =
    '<div class="hhead"><img class="bmark" src="https://ttsuperzuco.github.io/tt/icons/icon-180.png" alt=""><span class="bname">TTスーパーズコ</span></div>' +
    '<div class="hsub">' + subtitle + '</div>';
  if (mikokai) {
    var hidAll = [], hidTomato = [];
    shown.forEach(function (t) {
      if (t.always) return;
      var on = PEOPLE_.filter(function (p) { return perms[p] && perms[p][t.id] === true; });
      var g = tileGroup_(t.id);
      if (!on.length) { if (g !== 'keiei' && g !== 'kanri') hidAll.push(t); }
      else if (on.length === 1 && on[0] === 'kanbu') hidTomato.push(t);
    });
    var note_ = function (txt) { return '<div style="color:#fff;font-weight:700;margin:-6px 0 14px;line-height:1.6">' + txt + '</div>'; };
    var none_ = '<div style="color:#fff;font-weight:800">今はありません😊</div>';
    return '<style>' + HOMECSS_ + '</style>' +
      '<div class="home">' + head +
        '<div class="backbar"><a class="backbtn" href="' + base + '?view=home&dev=1" target="_top" style="text-decoration:none">← 戻る</a></div>' +
        '<div class="grouptitle">🔒 スタッフに完全未公開（' + hidAll.length + '個）</div>' +
        note_('りゅうツール以外で、まだどのスタッフにも表示していないボタンです。') +
        (hidAll.length ? tilesBox_(hidAll, []) : none_) +
        '<div class="grouptitle" style="margin-top:26px">🍅 トマトさんだけに公開（' + hidTomato.length + '個）</div>' +
        note_('トマトさんにだけ表示していて、ほかのスタッフには表示していないボタンです。') +
        (hidTomato.length ? tilesBox_(hidTomato, []) : none_) +
      '</div>' + EXTLINK_SCRIPT_;
  }
  if (dev) {
    var byG = { keiei: [], kanri: [], jitsumu: [], kaihatsu: [], tomato: [] };
    for (var gi = 0; gi < shown.length; gi++) { (byG[tileGroup_(shown[gi].id)] || byG.jitsumu).push(shown[gi]); }
    var menuHtml = '', groupsHtml = '';
    for (var ri = 0; ri < ROLE_DEFS_.length; ri++) {
      var R = ROLE_DEFS_[ri], list = byG[R.id] || [], subs = SUB_ROLES_[R.id] || [], nsub = 0;
      for (var si = 0; si < subs.length; si++) nsub += (byG[subs[si].id] || []).length;
      if (list.length + nsub) menuHtml += '<button type="button" class="rolebtn ' + R.id + '" data-role="' + R.id + '">' +
        '<span class="ricon">' + R.icon + '</span><span class="rname">' + R.title + '</span>' +
        '<span class="rcount">' + (list.length + nsub) + '個</span></button>';
      groupsHtml += '<div class="group" id="group-' + R.id + '" style="display:none">' +
        '<div class="backbar"><button type="button" class="backbtn">← 戻る</button>' +
          (R.id === 'jitsumu' ? resetHtml.replace('class="hresetbtn"', 'class="hresetbtn hfoldreset"') : resetHtml) + '</div>' +
        (R.id === 'jitsumu'
          ? '<div class="grouptitle gtk"><span>' + R.icon + ' ' + R.title + '</span>' +
              '<span class="halerts">' + alertsHtml + '</span></div>'
          : '<div class="grouptitle">' + R.icon + ' ' + R.title + '</div>') +
        (R.id === 'jitsumu' ? tilesBox_(list, [], 'hfold') : tilesBox_(list, BLANK_AFTER_[R.id])) + subs.map(function (S) {
          var sl = byG[S.id] || [];
          return sl.length ? ('<div class="grouptitle" style="margin-top:22px">' + S.icon + ' ' + S.title + '</div>' +
            tilesBox_(sl, [])) : '';
        }).join('') + '</div>';
    }
    return '<style>' + HOMECSS_ + '</style>' +
      '<div class="' + homeCls + '">' + head +
        '<div class="rolemenu" id="rolemenu">' + menuHtml +
          '<button type="button" class="rolebtn jitsumu" data-go="' + base + '?view=home&dev=1&as=kanbu" onclick="window.top.location.href=this.dataset.go">' +
          '<span class="ricon">' + STAFF_ROOM_ICON_ + '</span><span class="rname">スタッフ画面</span></button>' +
          '<button type="button" class="rolebtn kaihatsu" data-go="' + base + '?view=mikokai&dev=1" onclick="window.top.location.href=this.dataset.go">' +
          '<span class="ricon">🔒</span><span class="rname">スタッフに未公開</span></button></div>' +
        groupsHtml +
      '</div>' + ROLEMENU_SCRIPT_ + EXTLINK_SCRIPT_ + sortScript + HOMEFOLDER_SCRIPT_;
  }
  if (simV) {   
    var simOpt = { group: '#group-jitsumu', tile: 'a.tile', idAttr: 'data-tid', hideEmpty: true, store: { local: 'sz_home_folders_sim_' + asWho } };
    if (STAFF_TOP_ONCE_[asWho]) simOpt.topOnce = STAFF_TOP_ONCE_[asWho];
    return '<style>' + HOMECSS_ + '</style>' +
      '<div class="home">' + head +
        '<div class="group" id="group-jitsumu">' +
          '<div class="backbar" style="display:flex;align-items:center;flex-wrap:wrap;gap:8px">' +
            '<a class="backbtn" href="' + base + '?view=home&dev=1" target="_top" style="text-decoration:none">← 戻る</a>' +
            '<a class="hpermbtn" href="' + base + '?view=permlist&dev=1" target="_top" onclick="var a=window.pywebview&&window.pywebview.api;' +
              'if(a&&a.open_permlist){a.open_permlist();return false;}">👥 スタッフごと表示一覧</a></div>' +
          homeAsRow_(base, asWho) +
          '<div class="grouptitle"><span>🗂️ この人のホーム（見本・見るだけ）</span></div>' +
          '<div style="color:#fff;font-weight:700;margin:-6px 0 14px;line-height:1.6">この人に出しているボタンを、フォルダの形で並べています。その人に見えるボタンが入っていないフォルダは出しません。</div>' +
          (shown.length ? tilesBox_(shown, [], 'hfold') : '<div style="color:#fff;font-weight:800">この人に出しているボタンはありません😊</div>') +
        '</div>' +
      '</div>' + EXTLINK_SCRIPT_ +
      '<script>(' + homeFolderBoot_.toString() + ')(' + JSON.stringify(simOpt) + ');</' + 'script>';
  }
  if (staff && !shown.length) {
    return '<style>' + HOMECSS_ + '</style>' +
      '<div class="' + homeCls + '">' + head +
        '<div class="hdone" style="background:#fff;color:#12303c;border-radius:18px;padding:22px 18px;margin:18px 4px 0;text-align:center;box-shadow:0 4px 14px rgba(0,0,0,.15);">' +
          '<div style="font-size:26px;font-weight:900;line-height:1.5;">ズコの準備ができました🎉</div>' +
          '<div style="font-size:18px;font-weight:700;line-height:1.8;margin-top:10px;">この画面が開いたら、完了です。<br>りゅうさんに「完了しました」と<br>連絡してください😊</div>' +
        '</div>' +
      '</div>' + EXTLINK_SCRIPT_;
  }
  return '<style>' + HOMECSS_ + '</style>' +
  '<div class="' + homeCls + '">' + head +
    '<div class="group" id="group-jitsumu">' +
      (canSort ? '<div class="backbar hbaronly hfresetbar">' + resetHtml.replace('class="hresetbtn"', 'class="hresetbtn hfoldreset"') + '</div>' : '') +
      (shown.length ? '<div class="halerts hrow">' + alertsHtml + '</div>' : '') +
      '<div class="backbar" style="display:none"><button type="button" class="backbtn">← 戻る</button></div>' +
      '<div class="grouptitle" style="display:none"><span></span></div>' +
      tilesBox_(shown, [], 'hfold') +
    '</div>' +
  '</div>' + EXTLINK_SCRIPT_ + sortScript + staffHomeFolderScript_(who);
}
function renderLT_(base, staff, dev) {
  try {
    var file = getLtFile_();
    var d = JSON.parse(file.getBlob().getDataAsString('UTF-8'));
    return renderLtPage_(d, base, staff, dev);
  } catch (err) {
    return renderError_(err, base, staff, dev);
  }
}



function ltDismLabel_(r) {
  var rc = r.recheck_disposition || '';
  if (rc === 'awaiting_reply') return 'まだ予約前（客の返事待ち）';
  if (rc === 'confirmed_ok') return 'もう入っている';
  return '対応不要';
}


function comma_(n) { return String(n == null ? '' : n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function renderUriage_(base, staff, dev) {
  try {
    var d = JSON.parse(getUriageFile_().getBlob().getDataAsString('UTF-8'));
    return renderUriagePage_(d, base, staff, dev);
  } catch (err) {
    return renderUriageError_(err, base, staff, dev);
  }
}
function soloWin_() { try { return /[?&]solo=1(&|$)/.test(location.search); } catch (e) { return false; } }
function backBar_(base, staff, dev) {
  try { if (/[?&]solo=1(&|$)/.test(location.search)) return ''; } catch (e) {}
  return '<div class="ubar"><a class="uhome" href="' + (base || '') + '?view=home' +
    roleSfx_(staff, dev) + '" target="_top">← 戻る</a></div>';
}







var KOUKOKU_FILENAME = 'koukoku.json';
function getKoukokuFile_() {
  var it = DriveApp.getFilesByName(KOUKOKU_FILENAME);
  var newest = null;
  while (it.hasNext()) {
    var f = it.next();
    if (!newest || f.getLastUpdated() > newest.getLastUpdated()) newest = f;
  }
  if (!newest) throw new Error('koukoku.json が見つかりません');
  return newest;
}
function renderKoukoku_(base, staff, dev) {
  try {
    var d = JSON.parse(getKoukokuFile_().getBlob().getDataAsString('UTF-8'));
    try {   
      var it = DriveApp.getFilesByName('koukoku_now.json');
      if (it.hasNext()) d.now = JSON.parse(it.next().getBlob().getDataAsString('UTF-8'));
    } catch (e2) {}
    return renderKoukokuPage_(d, base, staff, dev);
  } catch (err) {
    return renderKoukokuPage_({ ads: [] }, base, staff, dev);
  }
}

















function stepTimeCss_(p) {
  return (
    '.' + p + 'row{display:flex;align-items:stretch;gap:10px;}' +
    '.' + p + 'col{flex:none;width:78px;display:flex;flex-direction:column;gap:8px;}' +
    '.' + p + 'val{flex:1;min-width:0;background:#fff;color:#0f172a;border-radius:14px;' +
      'display:flex;align-items:center;justify-content:center;' +
      'font-size:40px;font-weight:900;padding:10px 4px;letter-spacing:.04em;}' +
    '.' + p + 'pm{flex:1;width:100%;min-height:46px;border:0;border-radius:14px;background:#fff;color:#0f172a;' +
      'font-size:16px;font-weight:900;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,.15);}' +
    '.' + p + 'pm:active{transform:translateY(2px);}'
  );
}
function sgCss_() {
  return (
    EXPADCSS_ + AKIDURCSS_ +
    '#sgDurF{--akicard:#211f2c;--akisub:#9a95a9;--akiline:#34313f;--akiprimary:#a79fff;margin:0 0 12px;}' +
    '@media (prefers-color-scheme:light){#sgDurF{--akicard:#ffffff;--akisub:#6b7280;--akiline:#d7dee8;--akiprimary:#2563eb;}}' +
    '.sg{max-width:560px;width:100%;min-width:0;margin:0 auto;padding:0 6px 60px;text-align:left;}' +
    '.sgstep{color:#eaf6fb;font-weight:800;letter-spacing:.06em;font-size:15px;margin:2px 4px 10px;}' +
    '.sgstaff{display:flex;flex-direction:column;gap:12px;margin:0 0 22px;}' +
    '.sgbtn{display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;text-align:left;' +
      'background:#fff;color:#0f172a;border:0;border-radius:18px;padding:18px 18px;cursor:pointer;' +
      'box-shadow:0 6px 18px rgba(0,0,0,.12);position:relative;overflow:hidden;}' +
    '.sgbtn::before{content:"";position:absolute;left:0;top:0;bottom:0;width:8px;background:#0ea5e9;}' +
    '.sgbtn.sel{outline:4px solid #fb8c44;outline-offset:-4px;}' +
    '.sgbtn.dflt{margin-bottom:88px;}' +
    '.sgbtn .sgmk{flex:none;width:52px;height:52px;border-radius:13px;font-size:30px;display:grid;' +
      'place-items:center;background:rgba(14,165,233,.16);}' +
    '.sgbtn .sgnm{flex:1;min-width:0;font-size:1.5rem;font-weight:900;}' +
    '.sgbtn .sgsub{flex:none;color:#475569;font-weight:800;font-size:.95rem;}' +
    '.sgbtn.all::before{background:#64748b;}' +
    '.sgbtn.all .sgmk{background:rgba(100,116,139,.16);}' +
    '.sgwho{color:#fff;font-weight:900;font-size:30px;line-height:1.25;margin:4px 4px 14px;}' +
    '.sgwho.long{font-size:25px;}' +
    '#sgbackbar{position:sticky;top:0;z-index:5;background:#2C7A99;padding:8px 0 10px;margin:0;}' +
    '#sglisthead{position:sticky;z-index:4;background:#2C7A99;padding:2px 4px 10px;margin:0 0 4px;}' +
    '.sglist{display:flex;flex-direction:column;gap:12px;margin:6px 0 8px;min-width:0;max-width:100%;}' +
    '.sgrow{display:block;width:100%;max-width:100%;min-width:0;box-sizing:border-box;text-align:left;' +
      'background:#fff;color:#0f172a;border:0;border-radius:16px;padding:16px 18px;cursor:pointer;' +
      'box-shadow:0 4px 12px rgba(0,0,0,.12);}' +
    '.sgl1{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}' +
    '.sgtm{font-weight:900;font-size:23px;}' +
    '.sgroom{display:inline-block;color:#fff;border-radius:10px;padding:2px 11px;font-weight:900;font-size:17px;}' +
    '.sgnow{display:inline-block;background:#16a34a;color:#fff;border-radius:10px;padding:2px 12px;' +
      'font-weight:900;font-size:17px;}' +
    '.sgl2{display:flex;align-items:baseline;gap:10px;margin-top:8px;min-width:0;max-width:100%;}' +
    '.sgmk2{flex:none;font-size:26px;}' +
    '.sgnm2{flex:1;min-width:0;font-weight:900;font-size:34px;line-height:1.25;' +
      'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
    '.sgcd2{flex:none;color:#475569;font-weight:900;font-size:22px;}' +
    '.sgstatus{color:#fff;font-weight:800;font-size:18px;margin:10px 4px;min-height:24px;line-height:1.6;}' +
    '.sgtimebox{background:rgba(255,255,255,.14);border-radius:16px;padding:14px 16px;margin:0 2px 14px;}' +
    '.sgtlab{color:#eaf6fb;font-weight:800;font-size:15px;margin-bottom:6px;}' +
    '.sgroomtip{color:#fff;font-weight:800;font-size:15px;line-height:1.6;margin-top:12px;}' +
    stepTimeCss_('sgt') +
    '.sgdur{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0;}' +
    '.sgdurb{background:#fff;color:#0f172a;border:0;border-radius:14px;padding:18px 4px;' +
      'font-size:22px;font-weight:900;cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,.14);}' +
    '.sgdurb.sel{outline:4px solid #fb8c44;outline-offset:-4px;}' +
    '.sgtwho1{color:#fff;font-weight:900;font-size:22px;line-height:1.3;margin:0 4px 14px;' +
      'white-space:nowrap;overflow:hidden;}' +
    '.sgrooms{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0;}' +
    '.sgtslot{background:#fff3cd;color:#5b4a00;font-weight:900;font-size:19px;border-radius:12px;padding:12px 14px;margin:0 2px 12px;box-shadow:0 4px 12px rgba(0,0,0,.14);}' +
    '.sgroomb{color:#fff;border:0;border-radius:14px;padding:16px 4px;font-size:17px;font-weight:900;' +
      'cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,.16);text-shadow:0 1px 2px rgba(0,0,0,.35);}' +
    '.sgroomb.sel{outline:4px solid #fb8c44;outline-offset:-4px;}' +
    '.sgroomnone{background:#fee2e2;color:#991b1b;border-radius:14px;padding:12px 14px;margin:0;' +
      'font-weight:900;font-size:17px;line-height:1.6;}' +
    '.sgyesno{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0;}' +
    '.sgyn{background:#fff;color:#0f172a;border:0;border-radius:14px;padding:18px 4px;' +
      'font-size:22px;font-weight:900;cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,.14);}' +
    '.sgyn.sel{outline:4px solid #fb8c44;outline-offset:-4px;}' +
    '.sgerr{background:#fee2e2;color:#991b1b;border-radius:14px;padding:12px 14px;margin:0 2px 14px;' +
      'font-weight:900;font-size:17px;line-height:1.6;display:none;}' +
    '.sggo{display:block;width:100%;margin:6px 2px 0;padding:20px;font-size:21px;font-weight:900;' +
      'border:0;border-radius:16px;background:#16a34a;color:#fff;cursor:pointer;' +
      'box-shadow:0 4px 10px rgba(0,0,0,.18);}' +
    '.sggo:disabled{opacity:.45;}' +
    '.sgmnote{color:#eaf6fb;font-weight:700;font-size:15px;line-height:1.8;margin:-8px 4px 16px;}' +
    '.sgmin{display:block;width:100%;box-sizing:border-box;font:inherit;font-size:20px;font-weight:800;' +
      'color:#0f172a;background:#fff;border:0;border-radius:12px;padding:14px;}' +
    '.sgmtx{display:block;width:100%;box-sizing:border-box;font:inherit;font-size:17px;line-height:1.8;' +
      'color:#0f172a;background:#fff;border:0;border-radius:12px;padding:14px;overflow:hidden;resize:none;}' +
    '.sgmwait{color:#fff;background:rgba(255,255,255,.18);border-radius:14px;padding:12px 14px;' +
      'margin:0 2px 10px;font-weight:800;font-size:16px;line-height:1.6;}' +
    '.sgmdone{margin:10px 0 0;color:#eaf6fb;font-weight:800;font-size:15px;line-height:1.7;}' +
    '.sgmdone div{margin-top:4px;}' +
    '.sgmdone b{color:#ffd27a;font-size:17px;}' +
    '.sgtest{display:none;background:#fde68a;color:#78350f;font-weight:900;font-size:14px;' +
      'border-radius:12px;padding:8px 12px;margin:0 4px 10px;line-height:1.5;}' +
    '.sgmonths{display:flex;flex-direction:column;gap:14px;margin:6px 0 8px;}' +
    '.sgmon{display:block;width:100%;box-sizing:border-box;text-align:center;background:#fff;color:#0f172a;' +
      'border:0;border-radius:18px;padding:26px 12px;font-size:34px;font-weight:900;cursor:pointer;' +
      'box-shadow:0 6px 18px rgba(0,0,0,.12);}' +
    '.sgmon:active{transform:translateY(2px);}' +
    '.sgct{font-size:24px;font-weight:900;color:#fff;margin:2px 4px 14px;}' +
    '.sggrid{display:grid;grid-template-columns:repeat(7,1fr);gap:7px;}' +
    '.sgwd{text-align:center;font-size:14px;color:#eaf6fb;font-weight:800;}' +
    '.sgwd.sat{color:#bfe3ff;}.sgwd.sun{color:#ffc9c9;}' +
    '.sgday{aspect-ratio:1/1.5;display:grid;place-items:center;background:#fff;color:#0f172a;border:0;' +
      'border-radius:12px;font-size:20px;font-weight:800;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.12);}' +
    '.sgday.sat{color:#1d6fb8;}.sgday.sun{color:#c0392b;}' +
    '.sgday.today{outline:2px solid #fb8c44;outline-offset:-2px;}' +
    '.sgday.blank{visibility:hidden;box-shadow:none;background:transparent;}' +
    '.sgday.past{opacity:.35;pointer-events:none;}' +
    '.sgtoku{margin:16px 2px 0;}' +
    '.sgtokub{display:block;width:100%;background:#fff;color:#991b1b;border:0;border-radius:16px;padding:16px;' +
      'font-size:19px;font-weight:900;cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,.14);}' +
    '.sgtokunote{color:#eaf6fb;font-weight:800;font-size:15px;line-height:1.7;margin:12px 4px 8px;}' +
    '.sgtokup{display:block;width:100%;margin:0 0 10px;background:#fff;color:#0f172a;border:0;border-radius:14px;' +
      'padding:16px;font-size:20px;font-weight:900;cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,.14);}');
}




var EXPADCSS_ =
  '.exbox{width:100%;box-sizing:border-box;background:#fff;color:#0f172a;border:0;border-radius:16px;text-align:center;letter-spacing:.08em;font-size:44px;font-weight:900;padding:16px 12px;margin:6px 0 16px;box-shadow:0 4px 14px rgba(0,0,0,.15);resize:none;overflow:hidden;line-height:1.35;font-family:inherit;}' +
  '.exbox::placeholder{color:#94a3b8;font-weight:800;font-size:23px;letter-spacing:normal;line-height:1.5;}' +
  '.expad{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0 0 16px;}' +
  '.expad button{background:#fff;color:#0f172a;border:0;border-radius:14px;padding:8px 0;font-size:30px;font-weight:800;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,.15);}' +
  '.expad button.util{background:#fde2e4;color:#9b1c31;font-size:24px;}' +
  '.exgo{display:block;width:100%;margin:22px 0 6px;padding:18px;font-size:21px;font-weight:800;border:0;border-radius:16px;background:#16a34a;color:#fff;box-shadow:0 4px 10px rgba(0,0,0,.18);cursor:pointer;}';

var SZ_PCKEYS_ = (function () {
  var SP = 'sz_sp', forced = false, pc = false;
  try {
    var q = new URLSearchParams(location.search);
    if (q.get('sp') === '1') sessionStorage.setItem(SP, '1');
    else if (q.get('sp') === '0') sessionStorage.setItem(SP, '0');   
    forced = sessionStorage.getItem(SP) === '1';
    var forcedPc = sessionStorage.getItem(SP) === '0';
  } catch (e) {}
  try { pc = !forced && (forcedPc || (!!window.matchMedia && window.matchMedia('(pointer: fine)').matches)); } catch (e) {}
  if (!pc) return { pc: false, phone: forced };
  var de = document.documentElement;
  de.classList.add('szpc');
  var st = document.createElement('style');
  st.textContent = '.szpc .expad{display:block;margin:0 0 10px;}' +
    '.szpc .expad>button{display:none;}' +
    '.szpc .expad::before{content:"⌨️ キーボードで数字を入力してください😊（BackSpaceで1文字削除）";display:block;' +
      'font-size:14px;font-weight:700;color:#475569;background:#f1f5f9;border-radius:10px;padding:8px 12px;text-align:center;}';
  (document.head || de).appendChild(st);
  function typing(el) {
    if (!el || el === document.body) return false;
    if (el.isContentEditable) return true;
    var t = (el.tagName || '').toLowerCase();
    if (t === 'textarea') return !el.readOnly && !el.disabled;
    if (t === 'select') return true;
    if (t !== 'input') return false;
    var ty = (el.type || 'text').toLowerCase();
    if (/^(button|submit|reset|checkbox|radio|range|color|file|image)$/.test(ty)) return false;
    return !el.readOnly && !el.disabled;
  }
  function shown(el) { return !!el && el.getClientRects().length > 0; }
  window.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    if (typing(document.activeElement)) return;
    var ps = document.querySelectorAll('.expad'), pad = null;
    for (var i = ps.length - 1; i >= 0; i--) if (shown(ps[i])) { pad = ps[i]; break; }
    if (!pad) return;
    var k = e.key, m = String(e.code || '').match(/^(?:Digit|Numpad)([0-9])$/), b = null;
    var want = /^[0-9]$/.test(k) ? k : (m && !e.shiftKey) ? m[1] : k === 'Backspace' ? 'del' : k === 'Delete' ? 'clr' : '';
    if (want) {
      var bs = pad.querySelectorAll('button');
      for (var j = 0; j < bs.length; j++) if ((bs[j].getAttribute('data-k') || bs[j].textContent) === want) { b = bs[j]; break; }
    } else if (k === 'Enter') {
      var oks = document.querySelectorAll('[data-pok]');
      for (var n = 0; n < oks.length; n++) if (shown(oks[n])) { b = oks[n]; break; }
    } else {
      var seg = null, v = null, box = pad.parentNode;
      if (/^[mMfF]$/.test(k)) { seg = box.querySelector('.exseg[data-s="pre"]'); v = k.toUpperCase(); }
      else if (k === '-' || k === '+') { seg = box.querySelector('.exseg[data-s="sign"]'); v = k === '-' ? '-' : ''; }
      if (seg && shown(seg)) b = seg.querySelector('button[data-v="' + v + '"]');
    }
    if (!b) return;
    e.preventDefault();
    b.click();
  });
  return { pc: true, phone: false };
})();
(function () {
  try {
    var K = 'sz_tscale', q = new URLSearchParams(location.search);
    if (q.has('tscale')) { var v = q.get('tscale'); if (+v > 1) sessionStorage.setItem(K, v); else sessionStorage.removeItem(K); }
    var f = +(sessionStorage.getItem(K) || 0);
    if (!(f > 1)) return;
    var busy = false, tm = null;
    var run = function () {
      if ((window.__SZ_ROLE_ || '') !== '開発' || !document.body) return;
      busy = true;
      var done = document.querySelectorAll('[data-tsc]');
      for (var i = 0; i < done.length; i++) { done[i].style.fontSize = done[i].getAttribute('data-tsc-own') || ''; done[i].removeAttribute('data-tsc'); }
      var els = [document.body].concat([].slice.call(document.body.getElementsByTagName('*')));
      var org = els.map(function (e) { return parseFloat(getComputedStyle(e).fontSize) || 0; });
      for (var j = 0; j < els.length; j++) {
        var e = els[j]; if (!org[j]) continue;
        e.setAttribute('data-tsc-own', e.style.fontSize || ''); e.setAttribute('data-tsc', '1');
        e.style.fontSize = (org[j] * f).toFixed(2) + 'px';
      }
      busy = false;
    };
    new MutationObserver(function () { if (busy) return; clearTimeout(tm); tm = setTimeout(run, 120); })
      .observe(document.documentElement, { subtree: true, childList: true });
    setTimeout(run, 400);
  } catch (e) {}
})();
(function () {
  try {
    var put = function () {
      if ((window.__SZ_ROLE_ || '') !== '開発' || !document.body || document.getElementById('szPcSw')) return;
      var ph = !(SZ_PCKEYS_ && SZ_PCKEYS_.pc), d = document.createElement('div');
      d.id = 'szPcSw';
      d.style.cssText = 'position:fixed;top:8px;right:8px;z-index:2147483647;display:flex;border:2px solid #fff;border-radius:999px;' +
        'overflow:hidden;box-shadow:0 2px 6px rgba(0,0,0,.3);font-weight:700;font-size:13px;';
      [['0', 'PC'], ['1', 'スマホ']].forEach(function (x) {
        var on = (x[0] === '1') === ph, b = document.createElement('button');
        b.type = 'button'; b.textContent = x[1];
        b.style.cssText = 'border:0;padding:7px 12px;cursor:pointer;font:inherit;' +
          (on ? 'background:#fde047;color:#0f172a;' : 'background:#2C7A99;color:#fff;');
        b.addEventListener('click', function () {
          if (on) return;
          try { if (window.__szKeep && window.__szKeep.save) sessionStorage.setItem('sz_sw_keep', JSON.stringify({ at: Date.now(), s: window.__szKeep.save() })); } catch (e) {}
          var w = window.top || window, u = new URL(location.href); u.searchParams.set('sp', x[0]); u.searchParams.set('tscale', '0'); u.searchParams.delete('frame'); w.location.href = u.toString();   
        });
        d.appendChild(b);
      });
      document.body.appendChild(d);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', put); else put();
    setTimeout(put, 1500);
    setInterval(function () {
      try {
        put();
        var w = document.getElementById('szPcSw');
        if (w && document.body && w.parentNode !== document.body) document.body.appendChild(w);
        if (w) { w.style.zIndex = '2147483647'; w.style.display = 'flex'; }
      } catch (e) {}
    }, 1000);
  } catch (e) {}
})();
var AKIDURCSS_ =
  '.akidurrow{ display:flex; gap:8px; flex-wrap:wrap; width:100%; margin-top:8px; }' +
  '.akidurbtn{ font-family:inherit; font-size:clamp(13px,4.2vw,16px); font-weight:700; color:var(--akisub);' +
    'background:var(--akicard); border:1px solid var(--akiline); border-radius:10px;' +
    'padding:11px clamp(9px,4.2vw,16px); cursor:pointer; }' +
  '.akidurbtn.on{ color:#fff; background:var(--akiprimary); border-color:var(--akiprimary); }' +
  '.akidurpad{ margin-top:12px; }' +
  '.akidurpad[hidden]{ display:none; }' +
  '.akidurpad .exbox{ margin-top:0; }' +
  '.akidurpad .exgo{ margin-top:4px; }' +
  '.akidurunit{ font-size:24px; }' +
  '.akidurph{ color:#94a3b8; font-size:23px; font-weight:800; letter-spacing:normal; }';

function renderUriagePage_(d, base, staff, dev) {
  return '<style>' + HOMECSS_ + URIAGECSS_ + '</style>' +
  '<div class="home">' +
    '<div class="ubar"><a class="uhome" href="' + (base || '') + '?view=home' + roleSfx_(staff, dev) + '" target="_top">← 戻る</a>' +
      '<span class="ugen2">最終計算: ' + esc_(d.generated_at || '—') + '</span>' +
    '</div>' +
    '<div class="hhead uttight"><span class="bmark">💰</span><span class="bname">売上転記TimeTree</span></div>' +
    uriageBody_(d, dev) +
  '</div>' +
  URIAGESCRIPT_;
}
function renderUriageError_(err, base, staff, dev) {
  return '<style>' + HOMECSS_ + '</style>' +
  '<div class="home">' +
    backBar_(base, staff, dev) +
    '<div class="hhead"><span class="bmark">💰</span><span class="bname">売上転記TimeTree</span></div>' +
    '<div class="soon">' +
      '<div class="soonic">📄</div>' +
      '<div class="soontitle" style="font-size:1.4rem">データ未生成</div>' +
      '<div class="soondesc">' + esc_(err && err.message ? err.message : err) + '</div>' +
    '</div>' +
  '</div>';
}
function uriageBody_(d, dev) {
  var today = d.today_str || '—';
  var cum = d.cumulative_str || '—';
  var monthLabel = d.month ? ('今月（' + d.month + '月）の売上') : '今月の売上';
  var uyear_ = parseInt(String(d.today || '').slice(0, 4), 10) || (new Date()).getFullYear();
  var UWD_ = ['日', '月', '火', '水', '木', '金', '土'];
  var TW_HOL_ = {
    2026: ['1/1', '2/16', '2/17', '2/18', '2/19', '2/20', '2/28',
           '4/4', '4/5', '5/1', '6/19', '9/25', '10/10']
  };
  var holList = TW_HOL_[uyear_] || [];
  var perRows = (d.per_day || []).map(function (x) {
    var p = String(x.date).split('/');
    var wd = '';
    var mark = false;   
    if (p.length === 2) {
      var dt = new Date(uyear_, parseInt(p[0], 10) - 1, parseInt(p[1], 10));
      wd = '（' + UWD_[dt.getDay()] + '）';
      mark = (dt.getDay() === 6) || (holList.indexOf(x.date) >= 0);
    }
    return '<tr' + (mark ? ' class="sat"' : '') + '><td>' + esc_(x.date) + wd + '</td><td class="num">' + comma_(x.total) + '</td></tr>';
  }).join('');
  var noteBox = d.note ? '<div class="unote">' + esc_(d.note) + '</div>' : '';
  function uOth(n) { return n ? '<div class="uoth">（うち発票なし ' + comma_(n) + '元）</div>' : ''; }

  return '' +
  noteBox +
  '<div class="ucards">' +
    '<div class="ucard"><div class="ul">今日の売上</div><div class="uv">' + esc_(today) + '</div>' + uOth(d.today_total ? d.today_other : 0) + '</div>' +
    '<div class="ucard"><div class="ul">' + esc_(monthLabel) + '</div><div class="uv">' + esc_(cum) + '</div>' + uOth(d.other_cumulative) + '</div>' +
  '</div>' +
  '<button type="button" id="uperbtn" class="uperbtn">📅 各営業日の売上</button>' +
  '<div id="uperpanel" class="uperpanel" hidden>' +
    '<table class="upertbl"><thead><tr><th>日</th><th class="num">売上(元)</th></tr></thead>' +
    '<tbody>' + perRows + '</tbody></table>' +
  '</div>' +
  '<button type="button" id="uallbtn" class="ubtn uall">帳簿売上をTimeTreeに記録</button>' +
  (dev ? '<div class="udev"><div class="udevt">🛠️ このボタンを押すと実行する内容（開発者向け）</div>' +
    '<ol class="udevl">' +
      '<li>帳簿の「まだTimeTreeに書いていない売上」を、TimeTreeに新しく記入する（すでに入っている値は触らない）。</li>' +
      '<li>TimeTreeにすでに入っている売上に記入ミスがあれば、帳簿の正しい金額に上書きして修正する。</li>' +
      '<li>プロセルの売上表（在庫管理シート）にも、同じ売上を書き写す（転記する）。</li>' +
      '<li>今月の初日がまだTimeTreeに書かれていなければ、TimeTreeとプロセルの先月ぶんに記入ミス・書き漏れがないか全部確認し、あれば修正する。</li>' +
      '<li>プロセル表・TimeTreeへの記入や修正が自動で判断できないときは、開発者のLINEに通知が飛ぶ。</li>' +
    '</ol></div>' : '');
}
var URIAGESCRIPT_ =
'<script>(function(){' +
'var els=document.querySelectorAll(".uv");' +
'for(var i=0;i<els.length;i++){' +
'  var el=els[i]; var tries=0;' +
'  while(el.scrollWidth>el.clientWidth && tries<20){' +
'    var cur=parseFloat(getComputedStyle(el).fontSize);' +
'    el.style.fontSize=(cur-1)+"px"; tries++;' +
'  }' +
'}' +
'var pb=document.getElementById("uperbtn");' +
'if(pb){ pb.addEventListener("click",function(){' +
'  var pn=document.getElementById("uperpanel"); if(pn) pn.hidden=!pn.hidden;' +
'}); }' +
'var EXEC_U0_="https://script.google.com/macros/s/AKfycbzSxho3e4CHyAuoymGlzcVwGnLshGoCg53zY18laLrHMq5Cun_pBv8XgRsNxKMDxlKwUA/exec";' +
'var EKEY_U0_="kx7Q2p9mVt4Zr8";' +
'function jsonpU0_(params, onResult){' +
'  var cb="__uu0"+Date.now()+Math.floor(Math.random()*1000);' +
'  window[cb]=function(r){ try{ delete window[cb]; }catch(ig){} onResult(r||{}); };' +
'  var qs="callback="+cb; for(var k in params){ qs+="&"+k+"="+encodeURIComponent(params[k]); }' +
'  var sc=document.createElement("script"); sc.src=EXEC_U0_+"?"+qs;' +
'  sc.onerror=function(){ onResult({ok:false,error:"通信エラー"}); };' +
'  document.body.appendChild(sc);' +
'}' +
'function uConfirm_(msg, onYes){' +
'  var mask=document.createElement("div");' +
'  mask.style.cssText="position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:20px;";' +
'  var box=document.createElement("div");' +
'  box.style.cssText="background:#fff;border-radius:16px;padding:24px 20px;max-width:360px;width:100%;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.3);";' +
'  var msgEl=document.createElement("div");' +
'  msgEl.style.cssText="font-size:21px;font-weight:800;line-height:1.6;color:#222;white-space:pre-line;margin-bottom:22px;";' +
'  msgEl.textContent=msg;' +
'  var btns=document.createElement("div");' +
'  btns.style.cssText="display:flex;gap:10px;justify-content:center;";' +
'  var noBtn=document.createElement("button"); noBtn.type="button"; noBtn.textContent="キャンセル";' +
'  noBtn.style.cssText="flex:1;border:0;border-radius:12px;padding:17px;font-size:19px;font-weight:800;background:#e5e7eb;color:#333;";' +
'  var yesBtn=document.createElement("button"); yesBtn.type="button"; yesBtn.textContent="OK";' +
'  yesBtn.style.cssText="flex:1;border:0;border-radius:12px;padding:17px;font-size:19px;font-weight:800;background:#16a34a;color:#fff;";' +
'  btns.appendChild(noBtn); btns.appendChild(yesBtn);' +
'  box.appendChild(msgEl); box.appendChild(btns); mask.appendChild(box);' +
'  document.body.appendChild(mask);' +
'  yesBtn.addEventListener("click",function(){ document.body.removeChild(mask); if(onYes) onYes(); });' +
'  noBtn.addEventListener("click",function(){ document.body.removeChild(mask); });' +
'}' +
'function enableUriageBtns(){ if(allBtn) allBtn.disabled=false; }' +
'function szEsc_(s){return (s==null?"":String(s)).replace(/[&<>\\"\\x27]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\\"":"&quot;","\\x27":"&#39;"}[c];});}' +
'function szOverlay_(bg, iconHtml, titleHtml, subHtml){' +
'  var ov=document.getElementById("szFullOverlay");' +
'  if(!ov){ ov=document.createElement("div"); ov.id="szFullOverlay"; document.body.appendChild(ov); }' +
'  ov.style.cssText="position:fixed;inset:0;z-index:9999;background:"+bg+";display:flex;flex-direction:column;align-items:center;justify-content:center;padding:30px;text-align:center;";' +
'  ov.innerHTML="<div style=\\"font-size:66px;margin-bottom:20px;\\">"+iconHtml+"</div>"+' +
'    "<div style=\\"color:#fff;font-size:26px;font-weight:800;line-height:1.5;margin-bottom:16px;\\">"+titleHtml+"</div>"+' +
'    (subHtml?"<div style=\\"color:#eaf3f7;font-size:17px;line-height:1.8;max-width:440px;white-space:pre-line;\\">"+subHtml+"</div>":"");' +
'  return ov;' +
'}' +
'function szOverlayHide_(){ var ov=document.getElementById("szFullOverlay"); if(ov&&ov.parentNode) ov.parentNode.removeChild(ov); }' +
'function szOverlayResult_(ok, titleHtml, subHtml){' +
'  var ov=szOverlay_(ok?"#16a34a":"#b91c1c", ok?"✓":"⚠️", titleHtml, (subHtml||"")+"<div style=\\"margin-top:18px;font-size:14px;opacity:.85;\\">（タップで閉じます）</div>");' +
'  ov.style.cursor="pointer";' +
'  ov.addEventListener("click", szOverlayHide_);' +
'}' +
'function uIdent_(cb){' +
'  var W=(typeof window.__SZ_ROLE_!=="undefined")?window:(window.parent||window);' +
'  var id={who:W.__SZ_WHO_||"",role:W.__SZ_ROLE_||"",device:W.__SZ_DEVICE_||"",f:{}};' +
'  var dv="",dk="";' +
'  try{ dv=localStorage.getItem("zk_dv")||""; dk=localStorage.getItem("zk_dk")||""; }catch(e){}' +
'  if(id.role!=="開発"||!dv||!dk||!window.crypto||!crypto.subtle||typeof TextEncoder==="undefined"){ cb(id); return; }' +
'  crypto.subtle.digest("SHA-256",new TextEncoder().encode(dk)).then(function(b){' +
'    id.f.zdv=dv; id.f.zdh=Array.prototype.map.call(new Uint8Array(b),function(x){return ("0"+x.toString(16)).slice(-2);}).join("");' +
'    cb(id);' +
'  },function(){ cb(id); });' +
'}' +
'var allBtn=document.getElementById("uallbtn");' +
'if(allBtn){ allBtn.addEventListener("click",function(){' +
'  uConfirm_("実行します。この処理には数分かかります。", function(){' +
'    allBtn.disabled=true;' +
'    szOverlay_("#2C7A99","⏳","処理中です","売上の記入・ミス修正・プロセル転記を\\nまとめて実行しています。数分かかることがあります。\\n完了したら自動で切り替わります。");' +
'    uIdent_(function(id){' +
'    jsonpU0_({action:"submit",op:"run_all",key:EKEY_U0_,who:id.who,role:id.role,device:id.device,fields:JSON.stringify(id.f)},function(r){' +
'      if(!r||!r.ok||!r.id){ szOverlayResult_(false,"依頼に失敗しました",szEsc_((r&&r.error)||"不明")); allBtn.disabled=false; enableUriageBtns(); return; }' +
'      pollUAll(r.id);' +
'    });' +
'    });' +
'  });' +
'}); }' +
'function pollUAll(id){' +
'  var tries=0;' +
'  var timer=setInterval(function(){ tries++;' +
'    jsonpU0_({action:"status",key:EKEY_U0_,id:id},function(r){' +
'      var s=(r&&r.status)||"";' +
'      if(s==="done"){ clearInterval(timer); szOverlayResult_(true,"完了しました",szEsc_((r.result)||"")); allBtn.disabled=false; enableUriageBtns();' +
'        try{ if(window.__refreshUriageView){ window.__refreshUriageView(); } }catch(e3){} }' +
'      else if(s==="error"||s==="failed"){ clearInterval(timer); szOverlayResult_(false,"失敗しました",szEsc_((r.result)||s)); allBtn.disabled=false; enableUriageBtns(); }' +
'      else if(tries>=120){ clearInterval(timer); szOverlayResult_(false,"時間切れです","もう一度試してもらえると嬉しいです🙇"); allBtn.disabled=false; enableUriageBtns(); }' +
'    });' +
'  },3000);' +
'}' +
'})();</scr' + 'ipt>';
var URIAGECSS_ =
'  .ubar { display:flex; align-items:center; gap:12px; margin:0 0 4px; }' +
'  .uhome { flex:0 0 auto; font-size:.9rem; font-weight:700; color:var(--ink); text-decoration:none;' +
'    background:var(--card); border:1px solid var(--line); border-radius:10px; padding:10px 14px; }' +
'  .uhome:active { transform:translateY(1px); }' +
'  .hhead.uttight { margin-top:2px; }' +
'  .unote { background:#fef9c3; color:#854d0e; border-radius:12px; padding:12px 14px;' +
'    font-weight:700; font-size:.9rem; margin-bottom:14px; }' +
'  .ucards { display:flex; gap:12px; margin-bottom:14px; }' +
'  .ucard { flex:1; background:var(--card); border:1px solid var(--line); border-radius:16px;' +
'    padding:16px 14px; text-align:center; box-shadow:0 4px 12px rgba(0,0,0,.06); }' +
'  .ucard .ul { font-size:1.05rem; color:var(--sub); font-weight:700; }' +
'  .ucard .uoth { font-size:.95rem; color:var(--sub); font-weight:700; margin-top:4px; white-space:nowrap; }' +
'  .ucard .uv { font-size:2.1rem; font-weight:900; color:var(--ink); margin-top:6px;' +
'    font-variant-numeric:tabular-nums; white-space:nowrap; overflow:hidden; }' +
'  .ubtn { display:block; width:100%; margin-top:16px; font-size:1.15rem; font-weight:800;' +
'    color:#fff; background:#f59e0b; border:0; border-radius:14px; padding:16px; cursor:pointer;' +
'    box-shadow:0 4px 14px rgba(245,158,11,.4); }' +
'  .ubtn:active { transform:translateY(1px); }' +
'  .ubtn:disabled { opacity:.55; }' +
'  .ubtn.uall { background:#16a34a; box-shadow:0 4px 14px rgba(22,163,74,.4); font-size:1.55rem; }' +
'  .uallsub { display:block; font-size:.55em; font-weight:600; opacity:.92; margin-top:8px; line-height:1.4; }' +
'  .udev { margin-top:12px; background:var(--card); border:1px dashed var(--line);' +
'    border-radius:12px; padding:12px 14px; }' +
'  .udevt { font-size:.92rem; font-weight:800; color:var(--sub); margin-bottom:6px; }' +
'  .udevh { font-size:.9rem; font-weight:800; color:var(--ink); margin:10px 0 2px; }' +
'  .udevl { margin:0; padding-left:1.4em; }' +
'  .udevl li { font-size:.95rem; font-weight:600; color:var(--ink); line-height:1.55; margin:4px 0; }' +
'  .uperbtn { width:100%; text-align:center; font-size:1.45rem; font-weight:800; color:#fff;' +
'    background:#2563eb; border:0; border-radius:14px; padding:18px;' +
'    cursor:pointer; margin-bottom:14px; box-shadow:0 4px 14px rgba(37,99,235,.4); }' +
'  .uperbtn:active { transform:translateY(1px); }' +
'  .uperpanel { background:var(--card); border:1px solid var(--line); border-radius:12px;' +
'    padding:4px 14px; margin:-8px 0 14px; }' +
'  .upertbl { width:100%; border-collapse:collapse; margin:6px 0 10px; font-size:.92rem; }' +
'  .upertbl th, .upertbl td { border-bottom:1px solid var(--line); padding:7px 8px; text-align:left; }' +
'  .upertbl .num { text-align:right; font-variant-numeric:tabular-nums; }' +
'  .upertbl tr.sat td { background:rgba(56,132,255,.20); font-weight:700; }' +
'  .ugen2 { flex:1; text-align:right; color:var(--sub); font-size:.85rem; font-weight:700; }';
function renderUnanswered_(base, staff, dev) {
  try {
    var d = JSON.parse(getUnansweredFile_().getBlob().getDataAsString('UTF-8'));
    return renderUnansweredPage_(d, base, staff, dev);
  } catch (err) {
    return renderUnansweredError_(err, base, staff, dev);
  }
}








function renderProcell_(base, staff, dev) {
  try {
    var d = JSON.parse(getProcellFile_().getBlob().getDataAsString('UTF-8'));
    return renderProcellPage_(d, base, staff, dev);
  } catch (err) {
    return '<style>' + HOMECSS_ + '</style>' +
      '<div class="home">' + backBar_(base, staff, dev) +
      '<div class="hhead"><span class="bmark">🧴</span><span class="bname">プロセル 残り本数</span></div>' +
      '<div class="soon"><div class="soonic">📄</div>' +
      '<div class="soontitle" style="font-size:1.4rem">まだ作られていません</div>' +
      '<div class="soondesc">' + esc_(err && err.message ? err.message : err) + '</div></div></div>';
  }
}










var UB_PEND_KEY_ = 'sz_ub_pending';
var UB_EXEC_ = 'https://script.google.com/macros/s/AKfycbzSxho3e4CHyAuoymGlzcVwGnLshGoCg53zY18laLrHMq5Cun_pBv8XgRsNxKMDxlKwUA/exec';
var UB_KEY_ = 'kx7Q2p9mVt4Zr8';
var UB_FAIL_ = 'スプレッドシートの売上帳簿への書き込みが失敗しました。りゅうさんに連絡してください🙇';
var ubWatchTimer_ = null, ubPopQ_ = [], ubChecking_ = {};
function ubPendList_() { try { return JSON.parse(localStorage.getItem(UB_PEND_KEY_) || '[]'); } catch (e) { return []; } }
function ubPendSave_(a) { try { localStorage.setItem(UB_PEND_KEY_, JSON.stringify(a)); } catch (e) {} }
function ubPendAdd_(o) { var a = ubPendList_(); a.push(o); ubPendSave_(a); ubWatch_(); }
function ubPendDrop_(id) { ubPendSave_(ubPendList_().filter(function (x) { return x.id !== id; })); }
var UB_VS_KEY_ = 'sz_ub_voidsending';
function ubVsGet_() {
  var o = {}, now = Date.now();
  try { o = JSON.parse(localStorage.getItem(UB_VS_KEY_) || '{}') || {}; } catch (e) { o = {}; }
  for (var k in o) if (!(now - o[k] < 30 * 60 * 1000)) delete o[k];
  return o;
}
function ubVsSet_(num, on) {
  if (!num) return;
  var o = ubVsGet_(); if (on) o[num] = Date.now(); else delete o[num];
  try { localStorage.setItem(UB_VS_KEY_, JSON.stringify(o)); } catch (e) {}
}
function ubJsonp_(p, cb) {
  var n = '__ubw' + Date.now() + Math.floor(Math.random() * 1000);
  window[n] = function (r) { try { delete window[n]; } catch (e) {} cb(r); };
  var q = 'callback=' + n; for (var k in p) q += '&' + k + '=' + encodeURIComponent(p[k]);
  var s = document.createElement('script'); s.src = UB_EXEC_ + '?' + q + '&cb=' + Date.now();
  s.onerror = function () { cb(null); }; (document.body || document.documentElement).appendChild(s);
}
function ubShowNextPop_() {
  if (!ubPopQ_.length || typeof szPopup_ !== 'function') return;
  if (document.querySelector('.szpopmask') || document.getElementById('ubMask')) return;   
  var m = ubPopQ_.shift();
  szPopup_(m.html || m.text, { icon: m.icon, isHtml: !!m.html, onYes: function () { setTimeout(ubShowNextPop_, 200); } });
}
function ubDone_(o, ok, text) {
  ubPendDrop_(o.id);
  if (o.action === 'voidsend') ubVsSet_(o.number, false);
  var t2 = String(text || '').trim(); if (t2 && !/[。！？]$/.test(t2)) t2 += '。';
  var e2 = function (v) { return String(v).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  ubPopQ_.push(ok ? { icon: '✅', html: '<div style="white-space:nowrap;font-size:min(1.5rem,4.2vw)">売上帳簿への書き込みが終わりました。</div>' + (t2 ? '<div>' + e2(t2) + '</div>' : '') }
                  : { icon: '⚠️', text: text || UB_FAIL_ });
  try { window.dispatchEvent(new CustomEvent('ubdone', { detail: { id: o.id, ok: ok } })); } catch (e) {}
  ubShowNextPop_();
}
function ubWatchTick_() {
  var a = ubPendList_();
  ubShowNextPop_();
  if (!a.length && !ubPopQ_.length) { clearInterval(ubWatchTimer_); ubWatchTimer_ = null; return; }
  a.forEach(function (o) {
    if (ubChecking_[o.id]) return;
    if (Date.now() - (o.at || 0) > 30 * 60 * 1000) { ubDone_(o, false, ''); return; }
    ubChecking_[o.id] = 1;
    ubJsonp_({ action: 'status', key: UB_KEY_, id: o.id }, function (s) {
      delete ubChecking_[o.id];
      if (!s || !s.ok || s.status === 'pending' || s.status === 'running' || s.status === 'queued' || s.status === '') return;
      if ((s.status === 'done' || s.status === 'error') && typeof SZOUTBOX_ !== 'undefined') SZOUTBOX_.doneCid(o.id);
      if (s.status === 'done') ubDone_(o, true, s.result); else ubDone_(o, false, s.result);
    });
  });
}
function ubWatch_() { if (ubWatchTimer_) return; ubWatchTimer_ = setInterval(ubWatchTick_, 2500); ubWatchTick_(); }
var SZOUTBOX_ = (function () {
  var K = 'sz_outbox', busy = {}, lastAdd = 0, timer = null, wrapped = false, roots = [];
  var PRESS_RE = /^(これで登録|この内容で登録|以上の内容で(追加|入力|修正|記録))/;
  function p2(n) { return ('0' + n).slice(-2); }
  function stamp() { var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds()); }
  function list() { try { return JSON.parse(localStorage.getItem(K) || '[]') || []; } catch (e) { return []; } }
  function save(a) {
    var lim = Date.now() - 30 * 86400000;   
    a = a.filter(function (e) { return (e.t || 0) > lim; }).slice(-200);
    try { localStorage.setItem(K, JSON.stringify(a)); } catch (e) {}
  }
  function upd(id, fn) { var a = list(); for (var i = 0; i < a.length; i++) if (a[i].id === id) { fn(a[i]); break; } save(a); draw(); }
  function jp(p, cb) {
    var n = '__szob' + Date.now() + Math.floor(Math.random() * 100000);
    window[n] = function (r) { try { delete window[n]; } catch (e) {} cb(r); };
    var q = 'callback=' + n; for (var k in p) q += '&' + k + '=' + encodeURIComponent(p[k]);
    var s = document.createElement('script'); s.src = UB_EXEC_ + '?' + q + '&cb=' + Date.now();
    s.onerror = function () { try { delete window[n]; } catch (e) {} cb(null); }; (document.body || document.documentElement).appendChild(s);
  }
  function add(screen, op, fields, label) {
    var e = { id: 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), at: stamp(), t: Date.now(), ts: Date.now(),
              screen: screen, op: op, label: label || '', st: 'sending', cid: '', tries: 0,
              who: window.__SZ_WHO_ || '', role: window.__SZ_ROLE_ || '', device: window.__SZ_DEVICE_ || '' };
    fields.__in = e.id; fields.__inat = e.at; fields.__insc = screen; fields.__inlb = label || '';
    e.fields = fields;
    var a = list(); a.push(e); save(a); lastAdd = Date.now(); start();
    return e;
  }
  function sent(id, cid, fields) { upd(id, function (e) { e.st = 'sent'; e.cid = cid; e.ts = Date.now(); if (fields) e.fields = fields; }); }
  function unsent(id, fields) { upd(id, function (e) { e.st = 'new'; e.tries++; e.ts = Date.now(); if (fields) e.fields = fields; }); }
  function doneCid(cid) { if (!cid) return; save(list().filter(function (e) { return e.cid !== cid; })); draw(); }
  function send(screen, op, fields, label, cb) {
    var e = add(screen, op, fields, label);
    jp({ action: 'submit', key: UB_KEY_, op: op, who: e.who, role: e.role, device: e.device, fields: JSON.stringify(fields) }, function (r) {
      if (r && r.ok && r.id) sent(e.id, r.id); else unsent(e.id);
      if (cb) cb(!!(r && r.ok && r.id), r);
    });
    return e;
  }
  function resend(e) {
    busy[e.id] = 1;
    jp({ action: 'submit', key: UB_KEY_, op: e.op, who: e.who, role: e.role, device: e.device, fields: JSON.stringify(e.fields || {}) }, function (r) {
      delete busy[e.id];
      if (!(r && r.ok && r.id)) { unsent(e.id); return; }
      sent(e.id, r.id);
      if (e.op === 'uriagebook' && typeof ubPendAdd_ === 'function') ubPendAdd_({ id: r.id, at: Date.now(), row: (e.fields || {}).row || 0, action: (e.fields || {}).action, number: (e.fields || {}).number || '' });
    });
  }
  function check(e) {
    busy[e.id] = 1;
    jp({ action: 'status', key: UB_KEY_, id: e.cid }, function (s) {
      delete busy[e.id];
      if (!s || !s.ok) return;
      if (s.status === 'done' || s.status === 'error') { doneCid(e.cid); return; }
      if (s.status === 'notfound') resend(e);   
      else upd(e.id, function (x) { x.ts = Date.now(); });
    });
  }
  function tick() {
    var a = list(), now = Date.now();
    if (!a.length) { clearInterval(timer); timer = null; draw(); return; }
    a.forEach(function (e) {
      if (busy[e.id]) return;
      var age = now - (e.ts || e.t || 0);
      if (e.st === 'tap') { if (age > 180000) e.st = 'unsent'; else return; }   
      if (e.st === 'unsent') { if (age > 15000 && (e.tries || 0) < 60) sendUnsent(e); return; }
      if (((e.st === 'new' && age > 15000) || (e.st === 'sending' && age > 90000)) && (e.tries || 0) < 60) resend(e);
      else if (e.st === 'sent' && age > 60000) check(e);
    });
    draw();
  }
  function start() { if (!timer) timer = setInterval(tick, 10000); }
  function draw() {
    if (typeof document === 'undefined' || !document.body) return;
    var n = list().filter(function (e) { return e.st === 'new'; }).length, b = document.getElementById('szObBar');
    if (!n) { if (b) b.remove(); return; }
    if (!b) {
      b = document.createElement('div'); b.id = 'szObBar';
      b.style.cssText = 'position:fixed;left:8px;right:8px;bottom:8px;z-index:9998;background:#fde047;color:#0f172a;border-radius:12px;padding:10px 12px;font-weight:800;font-size:14px;line-height:1.5;box-shadow:0 2px 8px rgba(0,0,0,.25);word-break:keep-all;overflow-wrap:anywhere;cursor:pointer;';
      b.onclick = function () {
        var h = list().filter(function (e) { return e.st === 'new'; }).map(function (e) { return '・' + e.at.slice(11, 16) + ' ' + (e.label || e.op); }).join('\n');
        if (typeof szPopup_ === 'function') szPopup_('まだ届いていない入力です。自動で送り直しています。少し待っててくださいね🥺\n' + h);
      };
      document.body.appendChild(b);
    }
    b.textContent = '⚠️ まだ届いていない入力が' + n + '件あります。自動で送り直しています🥺';
  }
  function watch(el, screen) { if (el) roots.push({ el: el, screen: screen }); }
  function wrapPopup() {
    if (wrapped || typeof szPopup_ !== 'function') return;
    wrapped = true;
    var orig = szPopup_;
    szPopup_ = function () { window.__szLastPop = Date.now(); return orig.apply(this, arguments); };
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest && ev.target.closest('button');
      if (!b || !roots.length) return;
      var lb = String(b.textContent || '').trim();
      if (!PRESS_RE.test(lb)) return;
      var r = null; for (var i = 0; i < roots.length; i++) if (roots[i].el.contains(b)) { r = roots[i]; break; }
      if (!r) return;
      wrapPopup();
      var t0 = Date.now(), at = stamp();
      setTimeout(function () {
        if (lastAdd >= t0 || (window.__szLastPop || 0) >= t0) return;   
        if (document.querySelector('.szpopmask') || document.getElementById('ubMask')) return;
        jp({ action: 'submit', key: UB_KEY_, op: 'inputlog', who: window.__SZ_WHO_ || '', role: window.__SZ_ROLE_ || '', device: window.__SZ_DEVICE_ || '',
             fields: JSON.stringify({ in_id: 'o' + t0.toString(36), at: at, screen: r.screen, label: lb.slice(0, 40), page: String((b.parentNode && b.parentNode.textContent) || '').slice(0, 300) }) }, function () {});
      }, 4000);
    }, true);
    setTimeout(function () { if (list().length) { start(); tick(); } }, 3000);
  }
  var READ_OPS = {'availability': '*', 'bc_list': '*', 'bc_tags': '*', 'bc_templates': '*', 'bc_waku': '*', 'bc_wakuimg': {'mode': ['auto', 'big', 'make', 'plan', 'recent']}, 'boot_timing': '*', 'claude_connect': {'act': ['list']}, 'customer_reservations': '*', 'existing_apply_memo': '*', 'existing_build_ctx': '*', 'facebook': {'kind': ['album_photos', 'albums', 'cm_list', 'detail', 'dm_list', 'dm_thread', 'insights', 'open', 'page_insights', 'perm_get', 'prof_get', 'sched_list', 'story_list', 'web']}, 'hachimitsu': {'act': ['history']}, 'hachimitsu_pc': {'act': ['history']}, 'hanbai': {'kind': ['cands', 'day', 'hold_list', 'list', 'lookup', 'stocknow']}, 'inputlog': '*', 'insta': {'kind': ['apv_list', 'apv_media', 'apv_trash', 'biz_get', 'detail', 'dm_list', 'dm_thread', 'dmpics', 'follows', 'hl_arch', 'hl_items', 'home', 'insights', 'more_dash', 'more_tagged', 'notifs', 'open', 'perm_get', 'places', 'stories', 'stories_web', 'uprof', 'web']}, 'instaphone': {'kind': ['phone_archive_list', 'phone_banners', 'phone_cf_list', 'phone_effects', 'phone_music', 'sched_list']}, 'new_availability': '*', 'new_customer_reservations': '*', 'new_slots': '*', 'no31review': {'kind': ['list']}, 'preview_new_titles': '*', 'preview_reservation': '*', 'sejutsugo_next_memo': '*', 'threads': {'kind': ['feed', 'insights', 'loc_search', 'open', 'profile_get', 'replies', 'sched_list', 'web']}, 'timedsend_list': '*', 'translate': '*', 'uriagebook': {'action': ['load', 'past', 'paycust', 'paylist', 'paytest', 'refcands', 'sheet', 'voidlist', 'walletload']}, 'yform': {'do': ['chats']}, 'yform_inbox': '*', 'zenjitsu_act': {'job': ['big_image', 'image_choices', 'image_settings', 'put_check', 'send_progress', 'send_status', 'sent_plans', 'wip_load']}};
  function isRead(op, f) {
    var r = READ_OPS[op]; if (!r) return false; if (r === '*') return true;
    for (var k in r) if (r[k].indexOf(String((f || {})[k] == null ? '' : f[k])) >= 0) return true;
    return false;
  }
  var lastBtn = '', lastBtnAt = 0;
  if (typeof document !== 'undefined') document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest && ev.target.closest('button,[role=button],a');
    if (b) { lastBtn = String(b.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40); lastBtnAt = Date.now(); }
  }, true);
  function qget(u, k) { var m = String(u).match(new RegExp('[?&]' + k + '=([^&]*)')); if (!m) return null; try { return decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) { return m[1]; } }
  function qset(u, k, v) { return String(u).replace(new RegExp('([?&]' + k + '=)[^&]*'), '$1' + encodeURIComponent(v)); }
  function tap(el, u) {
    try {
      if (qget(u, 'action') !== 'submit') return u;
      var op = qget(u, 'op') || '', fs = qget(u, 'fields'), cb = qget(u, 'callback');
      if (!op) return u;
      var f; try { f = JSON.parse(fs || '{}'); } catch (e) { return u; }
      if (!f || typeof f !== 'object' || f.__in || f.__big) return u;
      var flat = {}, qs = String(u).split('?')[1] || '';
      qs.split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) { var k = kv.slice(0, i); if (!/^(action|key|callback|cb|who|role|device|op|fields|dv|dk|tk)$/.test(k)) { try { flat[k] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); } catch (e) {} } } });
      var all = {}; for (var k1 in flat) all[k1] = flat[k1]; for (var k2 in f) all[k2] = f[k2];
      if (isRead(op, all)) return u;
      var sp = new URLSearchParams(location.search), screen = sp.get('view') || 'home';
      var e = { id: 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), at: stamp(), t: Date.now(), ts: Date.now(),
                screen: screen, op: op, label: (Date.now() - lastBtnAt < 60000 ? lastBtn : ''), st: 'tap', cid: '', tries: 0,
                who: qget(u, 'who') || window.__SZ_WHO_ || '', role: qget(u, 'role') || window.__SZ_ROLE_ || '', device: qget(u, 'device') || window.__SZ_DEVICE_ || '' };
      f.__in = e.id; f.__inat = e.at; f.__insc = screen; f.__inlb = e.label;
      for (var k3 in f) all[k3] = f[k3];
      e.fields = all;   
      var a = list(); a.push(e); save(a);
      var settled = false;
      function fail() { if (settled) return; settled = true; upd(e.id, function (x) { x.st = 'unsent'; x.ts = Date.now(); }); start(); }
      function okay(id) { if (settled) return; settled = true; save(list().filter(function (x) { return x.id !== e.id; })); }
      if (cb && typeof window[cb] === 'function') {
        var orig = window[cb];
        window[cb] = function (r) { if (r && r.ok && r.id) okay(r.id); else fail(); return orig.apply(this, arguments); };
      }
      if (el && el.addEventListener) el.addEventListener('error', fail);
      setTimeout(function () { if (!settled) fail(); }, 120000);   
      return fs == null ? (u + '&fields=' + encodeURIComponent(JSON.stringify(f))) : qset(u, 'fields', JSON.stringify(f));
    } catch (err) { return u; }
  }
  function sendUnsent(e) {
    busy[e.id] = 1;
    jp({ action: 'submit', key: UB_KEY_, op: 'inputlog', who: e.who, role: e.role, device: e.device,
         fields: JSON.stringify({ kind: 'unsent', in_id: e.id, at: e.at, screen: e.screen, label: e.label, orig_op: e.op,
           orig_fields: JSON.stringify(e.fields || {}).slice(0, 6000) }) }, function (r) {
      delete busy[e.id];
      if (r && r.ok && r.id) save(list().filter(function (x) { return x.id !== e.id; }));
      else upd(e.id, function (x) { x.tries = (x.tries || 0) + 1; x.ts = Date.now(); });
    });
  }
  if (typeof window !== 'undefined') window.__szObTap = tap;
  return { add: add, send: send, sent: sent, unsent: unsent, doneCid: doneCid, watch: watch, list: list, tap: tap, isRead: isRead };
})();



try { if (typeof localStorage !== 'undefined' && typeof document !== 'undefined' && ubPendList_().length) setTimeout(ubWatch_, 1500); } catch (e) {}





























































function renderPcStatus_(base, staff, dev) {
  try {
    return renderPcStatusPage_(
      JSON.parse(getPcStatusFile_().getBlob().getDataAsString('UTF-8')), base, staff, dev);
  } catch (err) {
    return renderPcStatusPage_({ error: (err && err.message) ? err.message : String(err) }, base, staff, dev);
  }
}

















function mitaSum_(cnt) {
  return '<div class="mtSum">' + MITA_ORDER_.filter(function (k) { return (cnt || {})[k]; }).map(function (k) {
    var c = MITA_CAT_[k];
    return '<div class="mtS" style="border-left-color:' + c.c + '"><b>' + cnt[k] + '<span>人</span></b><span>' + c.ic + ' ' + esc_(c.t) + '</span></div>';
  }).join('') + '</div>';
}









function renderAkijikan_(base, staff, dev) {
  try {
    var d = JSON.parse(getAkijikanFile_().getBlob().getDataAsString('UTF-8'));
    return renderAkijikanPage_(d, base, staff, dev);
  } catch (err) {
    return renderAkijikanError_(err, base, staff, dev);
  }
}






var AKI_WAKU_KINDS_ = ['新規男性', '既存男性', '新規女性', '既存女性'];
function akiWakuColor_(kind) {
  if (kind === '新規男性') return '#2563eb';
  if (kind === '既存男性') return '#1e3a8a';
  if (kind === '新規女性') return '#db2777';
  return '#831843';
}





























var TTSCRIPT_ =
'<script>(function(){' +
'if(!/Android/i.test(navigator.userAgent))return;' +
'var L=document.querySelectorAll("a.tt");' +
'for(var i=0;i<L.length;i++){' +
'var c=L[i].getAttribute("data-cal"),ev=L[i].getAttribute("data-ev");if(!c||!ev)continue;' +
'var w="https://timetreeapp.com/calendars/"+c+"/events/"+ev;' +
'L[i].setAttribute("href","intent://timetreeapp.com/calendars/"+c+"/events/"+ev+' +
'"#Intent;scheme=https;package=works.jubilee.timetree;S.browser_fallback_url="+encodeURIComponent(w)+";end");' +
'}})();</scr' + 'ipt>';
var FIT1LINE_SCRIPT_ =
'<script>(function(){' +
'window.szFit1Line_=function(root){' +
'  var els=(root||document).querySelectorAll(".fit1line");' +
'  for(var i=0;i<els.length;i++){' +
'    var el=els[i];' +
'    if(!el.clientWidth) continue;' +            
'    if(!el.dataset.baseFont){ el.dataset.baseFont=getComputedStyle(el).fontSize; }' +
'    el.style.fontSize=el.dataset.baseFont;' +   
'    var tries=0;' +
'    while(el.scrollWidth>el.clientWidth && tries<40){' +
'      var cur=parseFloat(getComputedStyle(el).fontSize);' +
'      el.style.fontSize=(cur-1)+"px"; tries++;' +
'    }' +
'  }' +
'  var rows=(root||document).querySelectorAll(".mvrow");' +
'  for(var j=0;j<rows.length;j++){' +
'    var lb=rows[j].querySelector(".mvlabel"), hn=rows[j].querySelector(".mvhint");' +
'    if(!lb||!hn||!lb.clientWidth||!hn.clientWidth) continue;' +
'    var min=Math.min(parseFloat(getComputedStyle(lb).fontSize), parseFloat(getComputedStyle(hn).fontSize));' +
'    lb.style.fontSize=min+"px"; hn.style.fontSize=min+"px";' +
'  }' +
'};' +
'window.szFit1Line_();' +
'})();</scr' + 'ipt>';
var MOVESCRIPT_ =
'<script>(function(){' +
'var wrap=document.querySelector(".wrap"); if(!wrap) return;' +
'var EXEC_URL_="https://script.google.com/macros/s/AKfycbzSxho3e4CHyAuoymGlzcVwGnLshGoCg53zY18laLrHMq5Cun_pBv8XgRsNxKMDxlKwUA/exec";' +
'var EDIT_KEY_CLIENT_="kx7Q2p9mVt4Zr8";' +
'function callGas_(fnName, args, actionName, extraParams, onResult){' +
'  if(typeof google!=="undefined" && google.script && google.script.run){' +
'    var runner=google.script.run' +
'      .withSuccessHandler(function(r){ onResult(r); })' +
'      .withFailureHandler(function(e){ onResult({ok:false,error:String(e)}); });' +
'    runner[fnName].apply(runner, args);' +
'    return;' +
'  }' +
'  var cb="__cc"+Date.now()+Math.floor(Math.random()*1000);' +
'  window[cb]=function(r){ try{ delete window[cb]; }catch(ig){} onResult(r); };' +
'  var qs="action="+actionName+"&key="+encodeURIComponent(EDIT_KEY_CLIENT_)+"&callback="+cb;' +
'  for(var k in extraParams){ qs+="&"+k+"="+encodeURIComponent(extraParams[k]); }' +
'  var s=document.createElement("script");' +
'  s.src=EXEC_URL_+"?"+qs;' +
'  s.onerror=function(){ onResult({ok:false,error:"通信エラー"}); };' +
'  document.body.appendChild(s);' +
'}' +
'function szIdent_(){ var w="",r="",d=""; try{ w=localStorage.getItem("sz_who")||""; r=localStorage.getItem("sz_role")||""; d=localStorage.getItem("sz_device")||""; }catch(e){}' +
'  if(!w&&window.__SZ_WHO_)w=window.__SZ_WHO_; if(!r&&window.__SZ_ROLE_)r=window.__SZ_ROLE_; if(!d&&window.__SZ_DEVICE_)d=window.__SZ_DEVICE_; return {who:w,role:r,device:d}; }' +
'function submitMove_(cal,evid,toCal,toLabel,room,title,fromRoom,onDone){' +
'  var idn=szIdent_();' +
'  callGas_("uiSubmitMove",[cal,evid,toCal,toLabel,room,title,idn.who,idn.device,fromRoom],"submit",' +
'    {op:"movecal",who:idn.who,role:idn.role,device:idn.device,' +
'     fields:JSON.stringify({cal:cal,event:evid,to_cal:toCal,to_label:toLabel,room:room,' +
'       title:title,from_room:fromRoom})}, onDone);' +
'}' +
'function submitMoveStaff_(cal,evid,newFruit,onDone){' +
'  var idn=szIdent_();' +
'  callGas_("uiSubmitMoveStaff",[cal,evid,newFruit,idn.who,idn.device],"submit",' +
'    {op:"movestaff",who:idn.who,role:idn.role,device:idn.device,' +
'     fields:JSON.stringify({cal:cal,event:evid,new_fruit:newFruit})}, onDone);' +
'}' +
'function statusCheck_(id,onDone){' +
'  callGas_("uiStatus",[id],"status",{id:id}, onDone);' +
'}' +
'function waitStaffDone_(id,st,nf){ var tries=0;' +
'  var iv=setInterval(function(){ tries++;' +
'    statusCheck_(id,function(r){' +
'      if(r && r.status==="done"){ clearInterval(iv); if(st){ st.className="mvstatus ok"; st.textContent="\\u2705 "+((r.result)||("\\u62c5\\u5f53\\u3092"+nf+"\\u3078\\u5909\\u3048\\u307e\\u3057\\u305f")); } setTimeout(function(){ location.reload(); },900); }' +
'      else if(r && r.status==="error"){ clearInterval(iv); if(st){ st.className="mvstatus err"; st.textContent="\\u26a0\\ufe0f "+((r.result)||"\\u5931\\u6557\\u3057\\u307e\\u3057\\u305f"); } }' +
'      else if(tries>40){ clearInterval(iv); if(st){ st.className="mvstatus err"; st.textContent="\\u26a0\\ufe0f \\u6642\\u9593\\u5207\\u308c\\u3002\\u4e8b\\u52d9\\u6240PC\\u306e\\u5b9f\\u884c\\u4fc2\\u3092\\u78ba\\u8a8d\\u3057\\u3066\\u304f\\u3060\\u3055\\u3044\\u3002"; } }' +
'    });' +
'  }, 1500); }' +
'function ccPopup_(msg, showCancel, onYes, isHtml){' +
'  var mask=document.createElement("div"); mask.className="ccmask";' +
'  mask.innerHTML="<div class=\\"ccbox\\"><div class=\\"ccmsg\\"></div><div class=\\"ccbtns\\">"+' +
'    (showCancel?"<button type=\\"button\\" class=\\"ccno\\">キャンセル</button>":"")+' +
'    "<button type=\\"button\\" class=\\"ccyes\\">OK</button></div></div>";' +
'  if(isHtml) mask.querySelector(".ccmsg").innerHTML=msg; else mask.querySelector(".ccmsg").textContent=msg;' +
'  document.body.appendChild(mask);' +
'  mask.querySelector(".ccyes").addEventListener("click",function(){ document.body.removeChild(mask); if(onYes) onYes(); });' +
'  var no=mask.querySelector(".ccno"); if(no) no.addEventListener("click",function(){ document.body.removeChild(mask); });' +
'}' +
'function ccH_(s){ return String(s==null?"":s).replace(/[&<>"\']/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\\"":"&quot;","\'":"&#39;"}[c]; }); }' +
'function ccRoomBadge_(name,color){ return "<span class=\\"ccroom\\" style=\\"--rc:"+ccH_(color)+"\\">"+ccH_(name)+"</span>"; }' +
'wrap.addEventListener("click",function(ev){' +
'  var t=ev.target;' +
'  if(t.classList&&t.classList.contains("mvtoggle")){' +
'    var mvw=t; while(mvw&&!(mvw.classList&&mvw.classList.contains("mv"))) mvw=mvw.parentNode; if(!mvw) return;' +
'    var side=t.getAttribute("data-side");' +
'    var pn=mvw.querySelector(\'.mvpanel[data-side="\'+side+\'"]\'); if(!pn) return;' +
'    var willOpen=pn.hidden;' +
'    Array.prototype.forEach.call(mvw.querySelectorAll(".mvpanel"),function(p){ p.hidden=true; });' +
'    Array.prototype.forEach.call(mvw.querySelectorAll(".mvtoggle"),function(b){ b.classList.remove("open"); });' +
'    if(willOpen){ pn.hidden=false; t.classList.add("open"); }' +
'    if(!pn.hidden&&window.szFit1Line_) window.szFit1Line_(pn);' +   
'    var crd=mvw; while(crd&&!(crd.classList&&crd.classList.contains("card"))) crd=crd.parentNode;' +
'    if(crd) crd.classList.toggle("moving",willOpen);' +
'    return;' +
'  }' +
'  if(t.classList&&t.classList.contains("rstoggle")){' +
'    var pnl=t; while(pnl&&!(pnl.classList&&pnl.classList.contains("mvpanel"))) pnl=pnl.parentNode; if(!pnl) return;' +
'    var pn=pnl.querySelector(".rspanel"); if(pn) pn.hidden=!pn.hidden; t.classList.toggle("open",!pn.hidden); return;' +
'  }' +
'  if(t.classList&&t.classList.contains("mvbtn")){' +
'    if(t.disabled) return;' +
'    var mv=t; while(mv&&!(mv.classList&&mv.classList.contains("mv"))) mv=mv.parentNode; if(!mv) return;' +
'    var cal=t.getAttribute("data-cal"), evid=t.getAttribute("data-ev");' +
'    var toCal=t.getAttribute("data-tocal"), toLabel=t.getAttribute("data-tolabel");' +
'    var room=t.getAttribute("data-room"), title=t.getAttribute("data-title");' +
'    var who=t.getAttribute("data-who")||"", fromRoom=t.getAttribute("data-fromroom")||"", mtime=t.getAttribute("data-time")||"";' +
'    var whoShort=t.getAttribute("data-whoshort")||who;' +
'    var fromShort=t.getAttribute("data-fromshort")||fromRoom, toShort=t.getAttribute("data-toshort")||room;' +
'    var fromColor=t.getAttribute("data-fromcolor")||"#64748b", toColor=t.style.getPropertyValue("--rc")||"#64748b";' +
'    if(!cal||!evid){ ccPopup_("この予約のIDが取れず移動できません", false); return; }' +
'    ccPopup_(ccH_(whoShort)+"の予約を<br>"+ccRoomBadge_(fromShort,fromColor)+"から<br>"+' +
'      ccRoomBadge_(toShort,toColor)+"へ<br>移動します。<br>よろしいでしょうか？😊", true, function(){' +
'      mvOverlay_(who,mtime,fromRoom,room);' +
'      submitMove_(cal,evid,toCal,toLabel,room,title,fromRoom,function(r){' +
'        if(r && r.ok){ waitDoneThenFinish_(r.id,evid,room); }' +
'        else { mvOverlayHide_(); ccPopup_("⚠️ 移動できませんでした："+((r&&r.error)||"依頼に失敗")+"。もう一度試してもらえると嬉しいです🙇", false); }' +
'      });' +
'    }, true);' +
'  }' +
'  if(t.classList&&t.classList.contains("smvbtn")){' +
'    if(t.disabled) return;' +
'    var mv=t; while(mv&&!(mv.classList&&mv.classList.contains("mv"))) mv=mv.parentNode; if(!mv) return;' +
'    var cal=t.getAttribute("data-cal"), evid=t.getAttribute("data-ev");' +
'    var nf=t.getAttribute("data-newfruit"), nm=t.getAttribute("data-name")||"";' +
'    var swho=t.getAttribute("data-who")||"", stime=t.getAttribute("data-time")||"";' +
'    var of=t.getAttribute("data-oldfruit")||"", onm=t.getAttribute("data-oldname")||"";' +
'    if(!cal||!evid){ ccPopup_("この予約のIDが取得できず担当を変更できません", false); return; }' +
'    ccPopup_(ccH_(swho)+"の予約の担当を<br>"+ccRoomBadge_(of+onm, staffColor_(of))+"から<br>"+ccRoomBadge_(nf+nm, staffColor_(nf))+"へ<br>変更します。<br>よろしいでしょうか？😊", true, function(){' +
'      mvStaffOverlay_(swho,stime,of,onm,nf,nm);' +
'      submitMoveStaff_(cal,evid,nf,function(r){' +
'        if(r && r.ok){ waitStaffDoneFinish_(r.id,evid,nf,nm); }' +
'        else { mvOverlayHide_(); ccPopup_("⚠️ 担当を変更できませんでした："+((r&&r.error)?ccH_(r.error):"もう一度試してもらえると嬉しいです🙇 二度続けてこのエラーがでた場合は、Ryuさんに連絡してください🙇"), false); }' +
'      });' +
'    }, true);' +
'  }' +
'});' +
'function mvDesc_(who,mtime,fromRoom,room){ var t=(mtime||"").split("-")[0];' +
'  return (who?ccH_(who)+" ":"")+(t?ccH_(t)+"の予約を、":"")+"「"+ccH_(fromRoom)+"」から「"+ccH_(room)+"」へ移動中です"; }' +
'function movingHtml_(who,mtime,fromRoom,room){ return "⏳ "+mvDesc_(who,mtime,fromRoom,room)+' +
'  "<div style=\\"font-size:.82rem;font-weight:normal;margin-top:6px;line-height:1.5;\\">タイムツリーへの書き込みが完了したら自動で画面が切り替わりますので、少し待っててくださいね🥺</div>"; }' +
'function mvOverlay_(who,mtime,fromRoom,room){ var ov=document.getElementById("mvWaitOverlay");' +
'  if(!ov){ ov=document.createElement("div"); ov.id="mvWaitOverlay";' +
'    ov.style.cssText="position:fixed;inset:0;z-index:9999;background:#2C7A99;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:30px;text-align:center;";' +
'    document.body.appendChild(ov); }' +
'  var t=(mtime||"").split("-")[0];' +
'  ov.innerHTML="<div style=\\"font-size:66px;margin-bottom:20px;\\">⏳</div>"+' +
'    "<div style=\\"color:#eaf3f7;font-size:22px;line-height:1.6;margin-bottom:14px;\\">"+(who?ccH_(who):"")+(t?"　"+ccH_(t)+"の予約":"")+"</div>"+' +
'    "<div style=\\"color:#fff;font-size:33px;font-weight:800;line-height:1.5;margin-bottom:22px;\\">「"+ccH_(fromRoom)+"」から「"+ccH_(room)+"」へ<br>移動中です</div>"+' +
'    "<div style=\\"color:#eaf3f7;font-size:20px;line-height:1.8;max-width:420px;\\">タイムツリーへの書き込みが完了したら自動で画面が切り替わりますので、少し待っててくださいね🥺</div>";' +
'  return ov; }' +
'function mvOverlayHide_(){ var ov=document.getElementById("mvWaitOverlay"); if(ov&&ov.parentNode) ov.parentNode.removeChild(ov); }' +
'function showDoneOverlay_(room){ var ov=document.getElementById("mvWaitOverlay");' +
'  if(!ov){ ov=document.createElement("div"); ov.id="mvWaitOverlay"; document.body.appendChild(ov); }' +
'  ov.style.cssText="position:fixed;inset:0;z-index:9999;background:#16a34a;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:30px;text-align:center;";' +
'  ov.innerHTML="<div style=\\"font-size:92px;margin-bottom:16px;\\">✓</div>"+' +
'    "<div style=\\"color:#fff;font-size:35px;font-weight:800;line-height:1.5;margin-bottom:26px;\\">「"+ccH_(room)+"」へ<br>移動が完了しました</div>"+' +
'    "<button type=\\"button\\" id=\\"mvBackBtn\\" style=\\"font:inherit;font-size:1.3rem;font-weight:800;color:#16a34a;background:#fff;border:0;border-radius:12px;padding:14px 26px;cursor:pointer;\\">施術室被り検出画面に戻る</button>";' +
'  document.getElementById("mvBackBtn").addEventListener("click",function(){' +
'    try{ window.__keepMvOverlay=false; }catch(e3){} mvOverlayHide_();' +
'  });' +
'  return ov; }' +
'function waitDoneThenFinish_(id,evid,room){ var tries=0;' +
'  function chk(){ tries++;' +
'    statusCheck_(id,function(r){ var s=(r&&r.status)||"";' +
'      if(s==="done"){ try{ window.__movedOut=window.__movedOut||{}; window.__movedOut[evid]=1; }catch(e){} showDoneOverlay_(room);' +
'        try{ window.__keepMvOverlay=true; }catch(e2){} doneRefreshFast_(); }' +
'      else if(s==="error"||s==="failed"){ mvOverlayHide_(); ccPopup_("⚠️ 移動できませんでした："+((r.result)||s)+"。もう一度試してもらえると嬉しいです🙇", false); }' +
'      else if(tries>=90){ mvOverlayHide_(); ccPopup_("⚠️ 移動できませんでした（時間切れ）：もう一度試してもらえると嬉しいです🙇", false); }' +
'      else { setTimeout(chk,250); } });' +
'  }' +
'  setTimeout(chk,250); }' +
'function mvStaffOverlay_(who,mtime,of,onm,nf,nm){ var ov=document.getElementById("mvWaitOverlay");' +
'  if(!ov){ ov=document.createElement("div"); ov.id="mvWaitOverlay";' +
'    ov.style.cssText="position:fixed;inset:0;z-index:9999;background:#2C7A99;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:30px;text-align:center;";' +
'    document.body.appendChild(ov); }' +
'  var t=(mtime||"").split("-")[0];' +
'  ov.innerHTML="<div style=\\"font-size:66px;margin-bottom:20px;\\">⏳</div>"+' +
'    "<div style=\\"color:#eaf3f7;font-size:22px;line-height:1.6;margin-bottom:14px;\\">"+(who?ccH_(who):"")+(t?"　"+ccH_(t)+"の予約":"")+"</div>"+' +
'    "<div style=\\"color:#fff;font-size:33px;font-weight:800;line-height:1.5;margin-bottom:22px;\\">担当を「"+ccH_(of+onm)+"」から「"+ccH_(nf+nm)+"」へ<br>変更中です</div>"+' +
'    "<div style=\\"color:#eaf3f7;font-size:20px;line-height:1.8;max-width:420px;\\">タイムツリーへの書き込みが完了したら自動で画面が切り替わりますので、少し待っててくださいね🥺</div>";' +
'  return ov; }' +
'function showStaffDoneOverlay_(nf,nm){ var ov=document.getElementById("mvWaitOverlay");' +
'  if(!ov){ ov=document.createElement("div"); ov.id="mvWaitOverlay"; document.body.appendChild(ov); }' +
'  ov.style.cssText="position:fixed;inset:0;z-index:9999;background:#16a34a;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:30px;text-align:center;";' +
'  ov.innerHTML="<div style=\\"font-size:92px;margin-bottom:16px;\\">✓</div>"+' +
'    "<div style=\\"color:#fff;font-size:35px;font-weight:800;line-height:1.5;margin-bottom:26px;\\">担当を「"+ccH_(nf+nm)+"」へ<br>変更が完了しました</div>"+' +
'    "<button type=\\"button\\" id=\\"mvBackBtn\\" style=\\"font:inherit;font-size:1.3rem;font-weight:800;color:#16a34a;background:#fff;border:0;border-radius:12px;padding:14px 26px;cursor:pointer;\\">被り検出画面に戻る</button>";' +
'  document.getElementById("mvBackBtn").addEventListener("click",function(){ try{ window.__keepMvOverlay=false; }catch(e3){} mvOverlayHide_(); });' +
'  return ov; }' +
'function waitStaffDoneFinish_(id,evid,nf,nm){ var tries=0;' +
'  function chk(){ tries++;' +
'    statusCheck_(id,function(r){ var s=(r&&r.status)||"";' +
'      if(s==="done"){ try{ window.__movedOut=window.__movedOut||{}; window.__movedOut[evid]=1; }catch(e){} showStaffDoneOverlay_(nf,nm);' +
'        try{ window.__keepMvOverlay=true; }catch(e2){} doneRefreshFast_(); }' +
'      else if(s==="error"||s==="failed"){ mvOverlayHide_(); ccPopup_("⚠️ 担当を変更できませんでした："+((r&&r.result)?ccH_(r.result):"もう一度試してもらえると嬉しいです🙇 二度続けてこのエラーがでた場合は、Ryuさんに連絡してください🙇"), false); }' +
'      else if(tries>=90){ mvOverlayHide_(); ccPopup_("⚠️ 処理が時間切れで失敗しました。Ryuさんに連絡してください🙇", false); }' +
'      else { setTimeout(chk,250); } });' +
'  }' +
'  setTimeout(chk,250); }' +
'function mvToast_(msg){ var el=document.getElementById("mvToast");' +
'  if(!el){ el=document.createElement("div"); el.id="mvToast";' +
'    el.style.cssText="position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:9999;max-width:90%;background:#2C7A99;color:#fff;padding:12px 18px;border-radius:10px;box-shadow:0 4px 16px rgba(0,0,0,.3);font-size:14px;line-height:1.5;text-align:center;";' +
'    document.body.appendChild(el); }' +
'  el.textContent=msg; el.style.background="#2C7A99"; return el; }' +
'function mvToastDone_(msg){ var el=document.getElementById("mvToast")||mvToast_(msg); el.textContent=msg; el.style.background="#16a34a";' +
'  setTimeout(function(){ try{ if(el&&el.parentNode) el.parentNode.removeChild(el); }catch(e){} },2500); }' +
'function mvToastHide_(){ var el=document.getElementById("mvToast"); if(el&&el.parentNode) el.parentNode.removeChild(el); }' +
'function confirmMove_(id,evid,side,who,room){ var tries=0;' +
'  function chk(){ tries++;' +
'    statusCheck_(id,function(r){ var s=(r&&r.status)||"";' +
'      if(s==="done"){ mvToastDone_("✓ "+(who?who+"を":"")+"「"+room+"」へ移動しました"); }' +
'      else if(s==="error"||s==="failed"){ rollbackMove_(evid,(r.result)||s,side,who,room); }' +
'      else if(tries>=60){ rollbackMove_(evid,"時間切れ（もう一度試してもらえると嬉しいです🙇）",side,who,room); }' +
'      else { setTimeout(chk,400); } });' +
'  }' +
'  setTimeout(chk,400); }' +
'function rollbackMove_(evid,reason,side,who,room){ try{ if(window.__movedOut) delete window.__movedOut[evid]; }catch(e){}' +
'  mvToastHide_(); doneRefreshFast_();' +
'  ccPopup_("⚠️ 移動できませんでした："+reason+"。画面に被りを戻しました。もう一度試してもらえると嬉しいです🙇", false); }' +
'function doneRefresh_(){ try{ window.scrollTo(0,0); }catch(e){}' +
'  try{ if(window.__refreshConflictView){ window.__refreshConflictView(); return; } }catch(e2){}' +
'  location.reload(); }' +
'function doneRefreshFast_(){ try{ window.scrollTo(0,0); }catch(e){}' +
'  try{ if(window.__renderConflictFromCache){ window.__renderConflictFromCache(); return; } }catch(e0){}' +
'  try{ if(window.__refreshConflictView){ window.__refreshConflictView(); return; } }catch(e2){}' +
'  location.reload(); }' +
'function pollMove(st,id,room,fromRoom,evid){' +
'  var tries=0;' +
'  function chk(){ tries++;' +
'    statusCheck_(id,function(r){' +
'      var s=(r&&r.status)||"";' +
'      if(s==="done"){ st.className="mvstatus ok"; try{ window.__movedOut=window.__movedOut||{}; window.__movedOut[evid]=1; }catch(e0){} doneRefreshFast_(); }' +
'      else if(s==="error"||s==="failed"){ mvOverlayHide_(); st.className="mvstatus err"; st.textContent="⚠️ 失敗："+((r.result)||s); }' +
'      else if(tries>=60){ mvOverlayHide_(); st.className="mvstatus err"; st.textContent="⚠️ 時間切れ。もう一度試してもらえると嬉しいです🙇"; }' +
'      else { setTimeout(chk,400); }' +
'    });' +
'  }' +
'  setTimeout(chk,400);' +
'}' +
'function showMoveDone_(st,msg,evid){' +
'  try{ st.className="mvstatus working"; }catch(e){}' +
'  var tries=0;' +
'  function chk(){ tries++;' +
'    var cb="__cd"+Date.now()+Math.floor(Math.random()*100000); var fired=false;' +
'    window[cb]=function(d){ if(fired) return; fired=true; try{delete window[cb];}catch(e){}' +
'      var gone=true; try{ var evs=(d&&d.events)||[]; for(var i=0;i<evs.length;i++){ if(evs[i].event_id===evid){ gone=false; break; } } }catch(e2){}' +
'      if(gone||tries>=60){ doneRefresh_(); } else { setTimeout(chk,1000); } };' +
'    var s=document.createElement("script"); s.src=EXEC_URL_+"?action=data&name=events.json&callback="+cb+"&cb="+Date.now();' +
'    s.onerror=function(){ if(fired) return; fired=true; if(tries>=60){ doneRefresh_(); } else { setTimeout(chk,1000); } };' +
'    document.body.appendChild(s); }' +
'  setTimeout(chk,1000);' +
'}' +
'})();</scr' + 'ipt>';

var LTSCRIPT_ =
'<script>(function(){' +
'var q=document.getElementById("lq"); if(!q) return;' +
'var cards=[].slice.call(document.querySelectorAll(".lcard"));' +
'function apply(){' +
'  var kw=(q.value||"").trim().toLowerCase();' +
'  cards.forEach(function(c){' +
'    var okK=(!kw||(c.getAttribute("data-search")||"").indexOf(kw)>=0);' +
'    c.classList.toggle("lhidden",!okK);' +
'  });' +
'}' +
'q.addEventListener("input",apply);' +
'})();</scr' + 'ipt>';

var HOMECSS_ =
'  :root { --bg:#eef2f7; --card:#ffffff; --ink:#0f172a; --sub:#64748b; --line:#e2e8f0;' +
'    --grad1:#fee2e2; --grad2:#e0e7ff; }' +
'  @media (prefers-color-scheme: dark) { :root { --bg:#0b1220; --card:#151e30; --ink:#e8eef7;' +
'    --sub:#94a3b8; --line:#26324a; --grad1:#3b1220; --grad2:#161f3a; } }' +
'  * { box-sizing:border-box; }' +
'  body { margin:0; padding:0; color:var(--ink);' +
'    font-family:"Segoe UI","Yu Gothic UI","Hiragino Sans",system-ui,sans-serif;' +
'    background:#2C7A99; }' +
'  .home { max-width:560px; margin:0 auto; min-height:100vh; padding:34px 18px 48px;' +
'    display:flex; flex-direction:column; }' +
'  .hhead { display:flex; align-items:center; justify-content:center; gap:9px; margin:18px 0 4px; }' +
'  .bmark.bmarkimg { display:inline-flex; }' +
'  .bmark.bmarkimg img, .bmark.bmarkimg svg { width:34px; height:34px; display:block; border-radius:8px; }' +
'  .bmark { font-size:22px; line-height:1; }' +
'  img.bmark { width:66px; height:66px; border-radius:50%; object-fit:cover; }' +
'  .bname { font-size:2.05rem; font-weight:900; letter-spacing:.01em; color:#fb8c44; }' +
'  .hsub { text-align:center; color:#fff; font-weight:800; font-size:1.02rem;' +
'    letter-spacing:.06em; opacity:.92; margin:0 0 28px; }' +
'  .ubar { display:flex; align-items:center; gap:12px; margin:6px 0 10px; }' +
'  .uhome { flex:0 0 auto; font-size:1rem; font-weight:800; color:#0f172a; text-decoration:none;' +
'    background:#fff; border:1px solid #e2e8f0; border-radius:999px; padding:11px 20px;' +
'    box-shadow:0 4px 12px rgba(0,0,0,.10); }' +
'  .uhome:active { transform:translateY(1px); }' +
'  .rolemenu { display:flex; flex-direction:column; gap:14px; }' +
'  .rolebtn { display:flex; flex-direction:row; align-items:center; gap:14px; text-align:left;' +
'    color:var(--ink); cursor:pointer; background:var(--card); border:1px solid var(--line);' +
'    border-radius:18px; padding:22px 18px; box-shadow:0 6px 18px rgba(0,0,0,.09); position:relative;' +
'    overflow:hidden; width:100%; transition:transform .12s ease, box-shadow .12s ease; text-decoration:none; }' +
'  .rolebtn::before { content:""; position:absolute; left:0; top:0; bottom:0; width:8px; }' +
'  .rolebtn.keiei::before { background:#dc2626; }' +
'  .rolebtn.kanri::before { background:#f59e0b; }' +
'  .rolebtn.jitsumu::before { background:#16a34a; }' +
'  .rolebtn.kaihatsu::before { background:#6366f1; }' +
'  .rolebtn.sejutsugo::before { background:#0ea5e9; }' +
'  .rolebtn:active { transform:translateY(2px); }' +
'  @media (hover:hover){ .rolebtn:hover { transform:translateY(-2px); box-shadow:0 12px 28px rgba(0,0,0,.14); } }' +
'  .ricon { flex:none; width:52px; height:52px; border-radius:13px; font-size:30px; display:grid; place-items:center; }' +
'  .rolebtn.keiei .ricon { background:rgba(220,38,38,.14); }' +
'  .ricon img.rimg { height:46px !important; width:46px !important; vertical-align:0 !important; display:block; object-fit:contain; }' +
'  .rolebtn.kanri .ricon { background:rgba(245,158,11,.16); }' +
'  .rolebtn.jitsumu .ricon { background:rgba(22,163,74,.15); }' +
'  .rolebtn.kaihatsu .ricon { background:rgba(99,102,241,.15); }' +
'  .rolebtn.sejutsugo .ricon { background:rgba(14,165,233,.16); }' +
'  .rname { flex:1; min-width:0; font-size:1.6rem; font-weight:900; }' +
'  .rcount { flex:none; color:var(--sub); font-size:.95rem; font-weight:700; }' +
'  .backbar { margin:0 0 16px; }' +
'  .backbtn { display:inline-flex; align-items:center; gap:6px; cursor:pointer; background:#fff;' +
'    color:#0f172a; border:1px solid #e2e8f0; border-radius:999px; padding:9px 18px;' +
'    font-size:1rem; font-weight:800; box-shadow:0 4px 12px rgba(0,0,0,.08); }' +
'  .backbtn:active { transform:translateY(1px); }' +
'  .grouptitle { font-size:1.15rem; font-weight:900; color:#fff; margin:2px 0 14px; letter-spacing:.02em; }' +
'  .grouptitle.gtk { display:flex; align-items:center; gap:10px; }' +
'  .grouptitle.gtk > span:first-child { white-space:nowrap; }' +
'  .halerts { margin-left:auto; display:flex; flex-wrap:wrap; justify-content:flex-end; gap:8px; }' +
'  .hkaburi { font-size:1rem; font-weight:900; color:#fff; background:#e11d48; text-decoration:none;' +
'    border:2px solid #fff; border-radius:999px; padding:8px 16px; white-space:nowrap; box-shadow:0 4px 14px rgba(0,0,0,.22); }' +
'  .hkaburi:active { transform:translateY(1px); }' +
'  .hkaburi.hkinyu { background:#6366f1; }' +
'  .hkaburi.hsgline { background:#06a34a; }' +
'  .hasrow { display:flex; flex-wrap:nowrap; gap:6px; margin:0 0 14px; }' +    
'  .hasbtn { flex:1 1 0; min-width:34px; height:44px; padding:0 4px; box-sizing:border-box; border-radius:12px; background:#111827;' +
'    border:2px solid rgba(255,255,255,.55); color:#fff; font-size:24px; font-weight:900; text-decoration:none;' +
'    display:inline-flex; align-items:center; justify-content:center; cursor:pointer; }' +
'  .hasbtn.hastx { flex:0 0 auto; font-size:.8rem; padding:0 7px; white-space:nowrap; }' +
'  .hasbtn.on { background:#fff; color:#12303c; border-color:#fff; }' +
'  .halerts.hrow { margin:0; }' +
'  .halerts.hrow .hkaburi { margin-bottom:12px; }' +
'  .tiles { display:grid; grid-template-columns:1fr 1fr; gap:12px; }' +
'  .tile { display:flex; flex-direction:row; align-items:center; justify-content:flex-start;' +
'    gap:2px; text-align:left; text-decoration:none; color:var(--ink);' +
'    background:var(--card); border:1px solid var(--line); border-radius:16px; padding:10px 2px 10px 3px;' +
'    box-shadow:0 6px 18px rgba(0,0,0,.07); position:relative; overflow:hidden;' +
'    transition:transform .12s ease, box-shadow .12s ease; }' +
'  .tile::before { content:""; position:absolute; left:0; top:0; bottom:0; width:6px; height:auto; }' +
'  .hsort .tiles { position:relative; }' +
'  .hsort .tile { -webkit-touch-callout:none; -webkit-user-select:none; user-select:none; -webkit-user-drag:none; }' +
'  .hsort .tile.tdrag { z-index:60; pointer-events:none; opacity:.97; box-shadow:0 18px 40px rgba(0,0,0,.34); }' +
'  .hsorting .tile:hover, .hsorting .tile:active { box-shadow:0 6px 18px rgba(0,0,0,.07); }' +
'  .hsort .tile.tdrag:hover, .hsort .tile.tdrag:active { box-shadow:0 18px 40px rgba(0,0,0,.34); }' +
'  .hsort .backbar { display:flex; align-items:center; }' +
'  .hsort .backbar.hbaronly { margin:0; }' +
'  .hsort .backbar.hbaronly .hreset { margin-bottom:14px; }' +
'  .hreset { margin-left:auto; }' +
'  .hresetbtn { font:inherit; font-size:.9rem; font-weight:800; color:#fff; background:rgba(255,255,255,.16); white-space:nowrap;' +
'    border:1px solid rgba(255,255,255,.55); border-radius:999px; padding:9px 14px; cursor:pointer; }' +
'  .hresetbtn:active { transform:translateY(1px); }' +
'  .hpermbtn { font:inherit; font-size:.9rem; font-weight:900; color:#12303c; background:#fff; white-space:nowrap; text-decoration:none;' +
'    border-radius:999px; padding:9px 14px; margin-left:8px; box-shadow:0 4px 12px rgba(0,0,0,.14); }' +
'  .hpermbtn:active { transform:translateY(1px); }' +
'  .hsort .backbar { flex-wrap:wrap; row-gap:8px; }' +
'  .tile.conflict::before { background:#e11d48; }' +
'  .tile.lt::before { background:#6366f1; }' +
'  .tile.uriage::before { background:#f59e0b; }' +
'  .tile.unanswered::before { background:#0d9b6c; }' +
'  .tile.akijikan::before { background:#0ea5e9; }' +
'  .tile.links::before { background:#65a30d; }' +
'  .tile.ttapp::before { background:#c026d3; }' +
'  .tile.zenjitsu::before { background:#db2777; }' +
'  .tile.cost::before { background:#e0533d; }' +
'  .tile.koukoku::before { background:#7c3aed; }' +
'  .tile.claudetools::before { background:#7c3aed; }' +
'  .tile.hachimitsu::before { background:#eab308; }' +
'  .tile.threads::before { background:#9ca3af; }  /* ★2026-11-11 まるちゃん「スレッズコだけ左の線がない」＝黒は暗いボタンに溶けて見えないので灰色に */' +
'  .tile.insta::before { background:#d62976; }' +
'  .tile.facebook::before { background:#0866ff; }' +
'  .tile.no31review::before { background:#c9a227; }' +
'  .tile.telsearch::before { background:#0891b2; }' +
'  .tile.yform::before { background:#06c755; }' +
'  .tile.mita::before { background:#0f766e; }' +
'  .tile.foldertest::before { background:#94a3b8; }' +   
'  .tile.yoyaku::before { background:#16a34a; }' +
'  .tile.sejutsugo::before { background:#0ea5e9; }' +
'  .tile.kizon::before { background:#7c3aed; }' +
'  .tile.sgline::before { background:#06c755; }' +
'  .tile.timetree::before { background:#2bad6f; }' +
'  .tile.shophist::before { background:#22707f; }' +
'  .tile.procamp::before { background:#9333ea; }' +
'  .tile.procstock::before { background:#7a5c2e; }' +
'  .tile.uriagebook::before { background:#0f766e; }' +
'  .tile.shomeisho::before { background:#b5757e; }' +   
'  .tile.wifiman::before { background:#2563eb; }' +   
'  .tile.shomeiman::before { background:#b5757e; }' +   
'  .tile.ubman::before { background:#0f766e; }' +   
'  .tile.manual::before { background:#0891b2; }' +   
'  .tile.linereply::before { background:#06c755; }' +   
'  .tile.browlash::before { background:#a855f7; }' +   
'  .tile.hanbai::before { background:#0e7490; }' +
'  .tile.gumicha::before { background:#65a30d; }' +
'  .tile:active { transform:translateY(2px); box-shadow:0 3px 10px rgba(0,0,0,.10); }' +
'  @media (hover:hover){ .tile:hover { transform:translateY(-2px); box-shadow:0 12px 28px rgba(0,0,0,.12); } }' +
'  .ticon { flex:none; width:36px; height:36px; border-radius:9px; font-size:21px;' +
'    display:grid; place-items:center; overflow:hidden; }' +
'  .ticon svg { width:100%; height:100%; display:block; }' +
'  .ticon img { width:100%; height:100%; display:block; object-fit:cover; }' +
'  .tile.conflict .ticon { background:rgba(225,29,72,.12); }' +
'  .tile.lt .ticon { background:rgba(148,163,184,.14); }' +
'  .tile.uriage .ticon { background:rgba(245,158,11,.16); }' +
'  .tile.unanswered .ticon { background:rgba(13,155,108,.12); }' +
'  .tile.akijikan .ticon { background:rgba(14,165,233,.16); }' +
'  .tile.links .ticon { background:rgba(101,163,13,.16); }' +
'  .tile.ttapp .ticon { background:rgba(192,38,211,.14); }' +
'  .tile.zenjitsu .ticon { background:rgba(219,39,119,.14); }' +
'  .tile.cost .ticon { background:rgba(224,83,61,.16); }' +
'  .tile.koukoku .ticon { background:rgba(124,58,237,.16); }' +
'  .tile.yoyaku .ticon { background:rgba(22,163,74,.16); }' +
'  .tile.sejutsugo .ticon { background:rgba(14,165,233,.16); }' +
'  .tile.kizon .ticon { background:rgba(124,58,237,.16); }' +
'  .tile.sgline .ticon { background:rgba(6,199,85,.16); }' +
'  .tile.timetree .ticon { background:rgba(43,173,111,.16); }' +
'  .tile.shophist .ticon { background:rgba(34,112,127,.16); }' +
'  .tile.procamp .ticon { background:rgba(147,51,234,.14); }' +
'  .tile.procstock .ticon { background:rgba(122,92,46,.16); }' +
'  .tile.uriagebook .ticon { background:rgba(15,118,110,.16); }' +
'  .tile.shomeisho .ticon { background:rgba(181,117,126,.18); }' +
'  .tile.wifiman .ticon { background:rgba(37,99,235,.16); }' +
'  .tile.shomeiman .ticon { background:rgba(181,117,126,.18); }' +
'  .tile.ubman .ticon { background:rgba(15,118,110,.16); }' +
'  .tile.manual .ticon { background:rgba(8,145,178,.16); }' +
'  .tile.linereply .ticon { background:rgba(6,199,85,.16); }' +
'  .tile.browlash .ticon { background:rgba(168,85,247,.16); }' +
'  .tile.hanbai .ticon { background:rgba(14,116,144,.16); }' +
'  .tile.gumicha .ticon { background:rgba(101,163,13,.16); }' +
'  .lt2 { display:flex; flex-direction:column; align-items:center; justify-content:center;' +
'    gap:1px; width:100%; height:100%; }' +
'  .lt2 svg { height:16px; width:16px; flex:none; }' +
'  .tname { flex:1; min-width:0; font-size:1.3rem; font-weight:800; text-align:left; white-space:pre-line; line-height:1.18;' +
'    display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }' +
'  .badge { display:inline-block; font-size:.9rem; font-weight:800; color:#fff; background:#f97316;' +
'    border-radius:999px; padding:4px 12px; vertical-align:middle;' +
'    letter-spacing:.03em; white-space:nowrap; box-shadow:0 2px 8px rgba(249,115,22,.45); }' +
'  .tarrow { flex:none; font-size:1.6rem; color:var(--sub); font-weight:700; }' +
'  .tile.lt { opacity:.9; }' +
'  .hfoot { margin-top:auto; padding-top:26px; text-align:center; font-size:.74rem; color:var(--sub); }' +
'  .soon { background:var(--card); border:1px solid var(--line); border-radius:18px;' +
'    padding:44px 22px; text-align:center; box-shadow:0 6px 18px rgba(0,0,0,.07); }' +
'  .soonic { font-size:60px; margin-bottom:12px; }' +
'  .soontitle { font-size:2.2rem; font-weight:900; color:#f97316; letter-spacing:.03em; }' +
'  .soondesc { color:var(--sub); font-size:.9rem; margin-top:8px; line-height:1.6; }';
var CSS_ =
'  :root { --bg:#f1f5f9; --card:#ffffff; --ink:#0f172a; --sub:#64748b;' +
'    --line:#e2e8f0; --real:#e11d48; --dup:#d97706; }' +
'  @media (prefers-color-scheme: dark) { :root { --bg:#0b1220; --card:#131c2e;' +
'    --ink:#e8eef7; --sub:#94a3b8; --line:#26324a; } }' +
'  * { box-sizing:border-box; }' +
'  body { margin:0; padding:0; background:#2C7A99; color:var(--ink);' +
'    font-family:"Segoe UI","Yu Gothic UI","Hiragino Sans",system-ui,sans-serif; }' +
'  .wrap { max-width:820px; margin:0 auto; padding:12px 12px 22px; }' +
'  .bar { display:flex; align-items:center; gap:10px; flex-wrap:nowrap;' +
'    background:#2C7A99; padding:4px 0 0; margin-bottom:0; }' +   
'  .reload { font-size:1rem; font-weight:700; color:#fff; background:#2563eb; border:0;' +
'    border-radius:10px; padding:12px 18px; cursor:pointer; }' +
'  .reload:active { transform:translateY(1px); }' +
'  .fresh { font-size:.78rem; color:var(--sub); }' +
'  .fetched { flex:1 1 auto; min-width:0; display:flex; flex-direction:column; gap:2px;' +
'    font-size:.74rem; color:rgba(255,255,255,.82); }' +
'  .fetched b { font-weight:700; color:#fff; margin-right:4px; }' +
'  .homelink { flex:0 0 auto; font-size:.9rem; font-weight:700; color:#0f172a; text-decoration:none;' +
'    background:#fff; border:1px solid #e2e8f0; border-radius:10px; padding:10px 14px; }' +
'  .homelink:active { transform:translateY(1px); }' +
'  h1 { font-size:2.1rem; line-height:1.1; margin:0 0 8px; color:#fff; }' +   
'  h1 .cnt { color:#ff8fb3; font-size:1.6em; font-weight:900; }' +
'  .meta { color:var(--sub); font-size:.82rem; line-height:1.6; margin-bottom:6px; }' +
'  .safe { display:inline-block; font-size:.75rem; color:#16a34a;' +
'    border:1px solid #16a34a55; border-radius:999px; padding:2px 10px; margin-bottom:16px; }' +
'  .result-line { font-size:1.05rem; font-weight:700; margin:4px 0 16px; }' +
'  .result-line .n { color:var(--real); }' +
'  .result-line .ex { font-size:.82rem; font-weight:400; color:var(--sub); }' +
'  .summary { display:flex; gap:10px; flex-wrap:wrap; margin-bottom:18px; }' +
'  .stat { background:var(--card); border:1px solid var(--line); border-radius:12px;' +
'    padding:10px 16px; min-width:92px; }' +
'  .stat .n { font-size:1.6rem; font-weight:700; line-height:1; }' +
'  .stat .l { font-size:.72rem; color:var(--sub); margin-top:4px; }' +
'  .stat.real .n { color:var(--real); } .stat.dup .n { color:var(--dup); }' +
'  .card { background:var(--card); border:1px solid var(--line); box-sizing:border-box;' +
'    border-left:4px solid var(--real); border-radius:12px; padding:9px 11px;' +
'    margin-bottom:40px; box-shadow:0 1px 3px rgba(0,0,0,.06); }' +   
'  .card.dup { border-left-color:var(--dup); }' +
'  .card.staff { border-left-color:var(--sc,#7c3aed); }' +
'  .pair.one { grid-template-columns:1fr; }' +
'  h1.offhead { margin-top:28px; }' +
'  .offmemo { font-size:.95rem; font-weight:800; color:#fff; background:#475569;' +
'    padding:4px 12px; border-radius:999px; }' +
'  h2.sec { color:#fff; font-size:1.25rem; margin:6px 0 12px; font-weight:900;' +
'    border-bottom:2px solid rgba(255,255,255,.35); padding-bottom:5px; }' +
'  h2.sec .cnt { color:#ff8fb3; font-weight:900; }' +
'  .staffpill { flex:none; background:var(--sc,#7c3aed); color:#fff; font-weight:900; font-size:1.2rem;' +
'    padding:14px 16px; border-radius:999px; display:inline-flex; align-items:center; line-height:1; }' +
'  .staffLine { display:flex; align-items:center; gap:10px; flex-wrap:nowrap; }' +
'  .cmsg { flex:1 1 auto; min-width:0; font-weight:900; font-size:1.2rem; line-height:1.3; }' +
'  .sroom { margin-left:8px; background:var(--rc,#64748b); color:#fff; font-weight:800;' +
'    font-size:.8rem; padding:2px 10px; border-radius:999px; vertical-align:middle; }' +
'  .lroom { flex:none; margin-right:8px; background:var(--rc,#64748b); color:#fff; font-weight:800;' +
'    font-size:1rem; padding:13px 14px; border-radius:999px; white-space:nowrap;' +
'    display:inline-flex; align-items:center; line-height:1; }' +
'  .card-h { display:flex; align-items:flex-start; gap:8px; flex-wrap:wrap; margin-bottom:6px; }' +
'  .cline { display:flex; flex-direction:column; gap:2px; min-width:0; flex:1 1 100%; }' +
'  .fit1line { white-space:nowrap; overflow:hidden; min-width:0; }' +
'  .clineDate { font-weight:900; font-size:2.3rem; }' +
'  .clineRoom { font-weight:900; font-size:1.9rem; }' +
'  .room { background:var(--rc); color:#fff; font-weight:800; font-size:1.3rem;' +
'    padding:14px 24px; border-radius:999px; display:inline-flex; align-items:center;' +
'    line-height:1; vertical-align:middle; }' +
'  .dup { font-size:.95rem; font-weight:800; color:#92400e;' +
'    background:#fde68a; padding:4px 12px; border-radius:999px; }' +
'  @media (prefers-color-scheme: dark) { .dup { color:#1c1400; background:#fbbf24; } }' +
'  .kind { font-size:.82rem; font-weight:600; }' +
'  .card.real .kind { color:var(--real); } .card.dup .kind { color:var(--dup); }' +
'  .pair { display:grid; grid-template-columns:1fr auto 1fr; align-items:start; gap:8px;' +
'    border-top:2px solid var(--sub); padding-top:7px; margin-top:2px; }' +
'  .side { background:var(--bg); border-radius:10px; padding:6px 10px; min-width:0; }' +
'  .time { display:flex; align-items:center; font-weight:600; font-size:1.3rem;' +
'    font-variant-numeric:tabular-nums; }' +
'  .ab { flex:none; display:grid; place-items:center; font-size:3.2rem; line-height:1; margin-right:6px; }' +
'  .who { margin:4px 0 2px; font-size:1rem; }' +
'  .who .code { color:var(--sub); font-weight:600; margin:0 4px; }' +
'  .who .name { font-weight:500; }' +
'  .menuwrap { display:flex; align-items:stretch; gap:8px; margin:6px 0 4px; }' +
'  .card.moving .who .code, .card.moving .who .name, .card.moving .menuwrap { display:none; }' +
'  .menutag { flex:none; writing-mode:vertical-rl; text-orientation:upright;' +
'    background:#e0e7ff; color:#4338ca; font-size:1.08rem; font-weight:800;' +
'    padding:6px 3px; border-radius:999px; letter-spacing:.05em; }' +
'  @media (prefers-color-scheme: dark) { .menutag { background:#312e81; color:#c7d2fe; } }' +
'  .menu { list-style:none; margin:0; padding:0; flex:1 1 auto; min-width:0; }' +
'  .menu li { font-size:.9rem; font-weight:700; line-height:1.35; padding-left:1.15em; position:relative; }' +
'  .menu li::before { content:"◉"; position:absolute; left:0; color:var(--real); font-size:.7em; top:.28em; }' +
'  .cal { font-size:.72rem; color:var(--sub); }' +
'  .tt { display:block; margin-top:8px; text-align:center; text-decoration:none;' +
'    background:#4caf7d; color:#fff; font-weight:700; font-size:.85rem;' +
'    padding:9px; border-radius:10px; }' +
'  .tt:active { transform:translateY(1px); }' +
'  .vs { border-left:2px dashed var(--sub); align-self:stretch; opacity:.85; }' +
'  .empty { background:var(--card); border:1px solid var(--line); border-radius:12px;' +
'    padding:40px; text-align:center; font-size:1.15rem; color:#16a34a; }' +
'  .mv { margin-top:8px; }' +
'  .mvtoprow { display:flex; gap:8px; align-items:stretch; }' +
'  .mvtoggle { flex:1 1 0; text-align:center; font-size:1.35rem; font-weight:700;' +
'    line-height:1.4; white-space:normal; color:#fff; background:#2563eb; border:1px solid #2563eb;' +
'    border-radius:10px; padding:9px 6px; cursor:pointer; }' +
'  .mvtoggle:active { transform:translateY(1px); }' +
'  .mvtoggle.open { color:var(--ink); background:var(--card); border-color:var(--line);' +
'    box-shadow:inset 0 2px 5px rgba(0,0,0,.2); }' +
'  .mvpanel { margin-top:8px; background:var(--bg); border:1px solid var(--line);' +
'    border-radius:10px; padding:8px 10px; }' +
'  .rstoggle { display:block; width:100%; text-align:center; font-size:1.25rem; font-weight:700;' +
'    color:#fff; background:#2563eb; border:1px solid #2563eb; margin-top:16px;' +   
'    border-radius:10px; padding:11px 6px; cursor:pointer; }' +
'  .rstoggle:active { transform:translateY(1px); }' +
'  .rstoggle.open { box-shadow:inset 0 2px 5px rgba(0,0,0,.3); }' +
'  .mvrow { display:flex; flex-direction:column; gap:6px; padding:6px 0; }' +
'  .mvrow + .mvrow { border-top:1px dashed var(--line); }' +
'  .mvlabel { font-size:1.7rem; font-weight:800; color:#ec4899; }' +
'  .mvhint { font-size:1.7rem; color:var(--ink); font-weight:700; margin-top:2px; line-height:1.4; }' +
'  .mvbtns { display:grid; grid-template-columns:1fr 1fr; gap:7px; margin-top:8px; }' +
'  .mvbtn { font-size:.92rem; font-weight:800; color:#fff; background:var(--rc,#64748b);' +
'    border:0; border-radius:999px; padding:24px 14px; cursor:pointer; box-shadow:0 2px 6px rgba(0,0,0,.18); }' +
'  .mvbtn:active { transform:translateY(1px); }' +
'  .mvbtn:disabled { opacity:.4; }' +
'  .smvbtn { font-size:1.6rem; font-weight:800; color:#fff; background:var(--sc,#7c3aed);' +    
'    border:0; border-radius:999px; padding:24px 14px; cursor:pointer; box-shadow:0 2px 6px rgba(0,0,0,.18); }' +
'  .smvbtn:active { transform:translateY(1px); }' +
'  .smvbtn:disabled { opacity:.4; }' +
'  .mvng { grid-column:1/-1; font-size:1.5rem; font-weight:900; color:var(--real);' +
'    align-self:center; text-align:center; padding:8px 4px; white-space:nowrap; }' +
'  .mvstatus { margin-top:8px; padding:11px 12px; border-radius:10px; font-size:.95rem; font-weight:700; }' +
'  .mvstatus.working { background:#fef9c3; color:#854d0e; }' +
'  .mvstatus.ok { background:#dcfce7; color:#166534; }' +
'  .mvstatus.err { background:#fee2e2; color:#991b1b; }' +
'  .rspanel { margin:8px 0 0; background:var(--bg); border:1px solid var(--line);' +
'    border-radius:10px; padding:8px 10px; }' +
'  .rstitle { font-size:1.37rem; font-weight:800; color:var(--sub); margin-bottom:6px; }' +
'  .rstat { display:flex; align-items:flex-start; flex-wrap:nowrap; gap:6px; padding:4px 0; }' +
'  .rstat + .rstat { border-top:1px dashed var(--line); }' +
'  .rstat .room { flex:0 0 auto; width:92px; text-align:center; padding:4px 6px; box-sizing:border-box;' +
'    font-size:.95rem; display:inline-block; }' +
'  .rchips { flex:1 1 auto; min-width:0; display:flex; flex-direction:column; align-items:flex-start; gap:5px; }' +    
'  .rchips .slot { display:inline-block; background:var(--card); border:1px solid var(--line);' +
'    border-radius:7px; padding:3px 9px; font-size:1.39rem; font-weight:800; font-variant-numeric:tabular-nums;' +
'    white-space:nowrap; }' +
'  .rchips .slot.free { background:#0a1740; color:#fff; border-color:#1e2f66; }' +    
'  .rchips .none { color:var(--real); font-size:1.39rem; font-weight:800; }' +
'  .ccmask { position:fixed; inset:0; background:rgba(0,0,0,.55); display:flex;' +
'    align-items:center; justify-content:center; z-index:200; padding:20px; }' +
'  .ccbox { background:var(--card); border-radius:16px; padding:20px; max-width:720px; width:100%;' +
'    max-height:88vh; overflow:auto; box-shadow:0 12px 40px rgba(0,0,0,.35); }' +
'  .ccmsg { font-size:2rem; line-height:1.9; color:var(--ink); margin-bottom:18px; white-space:pre-wrap;' +
'    overflow-wrap:anywhere; }' +
'  .ccmsg .ccroom { display:inline-block; background:var(--rc); color:#fff; font-weight:800;' +
'    padding:2px 18px; border-radius:999px; }' +
'  .ccbtns { display:flex; gap:10px; }' +
'  .ccno, .ccyes { flex:1; font:inherit; padding:12px; border-radius:10px; border:0; font-weight:700;' +
'    font-size:1.4rem; cursor:pointer; }' +
'  .ccno { background:var(--bg); color:var(--ink); border:1px solid var(--line); }' +
'  .ccyes { background:#2563eb; color:#fff; }' +
'  .ccno:active, .ccyes:active { transform:translateY(1px); }' +
'';
function renderKanshi_(base, staff, dev, device) {
  var gate = kanshiGate_(device);
  if (!gate.ok) return renderKanshiLocked_(gate.error, base, staff, dev);
  var d;
  try {
    d = JSON.parse(getMonitorFile_().getBlob().getDataAsString('UTF-8'));
  } catch (err) {
    return renderKanshiError_(err, base, staff, dev);
  }
  return renderKanshiPage_(d, base, staff, dev);
}











