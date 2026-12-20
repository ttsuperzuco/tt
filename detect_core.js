/**
 * 施術室被り 判定コア（detect_core.py の JS 移植 / GAS・Node 両対応）
 *
 * ★これは detect_core.py の“コピー”。片方を直したら両方直すこと。
 *   照合テスト parity_check.js が Python版と出力一致を自動確認する。
 *
 * GAS では function 宣言がそのままグローバル関数になる。
 * Node では末尾の module.exports で読み出す（GASでは module 未定義なのでスキップ）。
 * GAS API（DriveApp等）は一切使わない純ロジック。
 */

// label_id → 部屋名（全カレンダー共通の体系）。施術部屋のみ。
var ROOM_LABELS = { 1: 'FREEDOM', 2: 'COSMOS', 6: 'HAPPY', 9: 'LUCKY', 10: 'STAR/福/🇫🇷' };
var NAIL_LABEL = { 7: 'NAIL' };
// 4=予約変更 5=当日キャンセル 3,8=空 → 部屋でないので対象外

var IGNORE_STAFF = '🥝';   // うちのスタッフじゃない → 無視
var RESERVE_MARK = '預約';  // これを含むタイトルだけを予約とみなす
var SPLIT_MARK = '分施';    // 分施＝意図的な同時進行＝被りではない
// 担当マーク(タイトル先頭の果物) → 名前。config.STAFF のコピー（施術者被りの表示名用）。
var STAFF_NAMES = { '🍅': 'トマト', '🍊': 'みかん', '🫒': 'オリーブ', '🥭': 'マンゴー', '🍍': 'パイン' };
// label_id → 部屋名（施術室＋NAILも含む。施術者被りは部屋を問わないので各予約の部屋名表示に使う）。
var ALL_ROOM_LABELS = { 1: 'FREEDOM', 2: 'COSMOS', 6: 'HAPPY', 9: 'LUCKY', 10: 'STAR/福/🇫🇷', 7: 'NAIL' };

// ★デザイン眉・まつエク専用カレンダー（担当パイン🍍・2026-07-31追加／同日 実態に合わせ改訂）。config.py のコピー（片方直したら両方）。
//   このカレンダーの予約は「部屋を取らない（どの施術室も占有しない）」＝被り検出の対象外。
//   パインに専用部屋は無く必ず施術室を借りるが、その“借りた部屋”は本物の部屋カレンダーに別枠で
//   記入される（例：ラッキーに「エクステ使用中」）＝そちらが部屋を占有する。タイトルの「◯◯使います」はメモ。
var DESIGN_MAYU_CAL = '1070077942';
// ★数秘セッションの予定表＋題名に「使用」＋2026-11-10より後＝コスモス（2026-11-11 まるちゃん決定）。config.py と対。
var NUMEROLOGY_CAL = '75708617';
var NUMEROLOGY_FROM = '2026-11-10';
var NUMEROLOGY_ROOM_LABEL = 2;
var ROOM_NAME_TO_LABEL = {  // 現在 roomLabelOf では未使用（将来の照合用に残す）。config.py と対。
  'フリーダム': 1, 'コスモス': 2, 'ハッピー': 6, 'ラッキー': 9, 'スター': 10,
  'FREEDOM': 1, 'COSMOS': 2, 'HAPPY': 6, 'LUCKY': 9, 'STAR': 10
};
// 予定の“実際の部屋ラベル”（部屋でなければ null）。config.room_label_of のコピー。
function roomLabelOf(calendarId, labelId, title, roomLabels, dateIso) {
  var labels = roomLabels || ROOM_LABELS;
  if (String(calendarId) === DESIGN_MAYU_CAL) {
    return null;   // パイン用カレンダーの予約は部屋を取らない（別枠の本物の部屋記入が部屋を担う）。
  }
  if (String(calendarId) === NUMEROLOGY_CAL && dateIso && String(dateIso) >= NUMEROLOGY_FROM &&
      String(title || '').indexOf('使用') >= 0 && (NUMEROLOGY_ROOM_LABEL in labels)) {
    return NUMEROLOGY_ROOM_LABEL;
  }
  return (labelId in labels) ? labelId : null;
}

// ★2026-11-13 先頭の0を落とさない（reservation_text.CODE_RE と同じ＝F01はF01のまま・2026-08-27まるちゃん決定）。
var CODE_RE_G = /([MFDNP])\s?(\d{1,4})/g;
// ★2026-12-11 電話番号の読み方＝共通\phone_util.py のコピー（必ず同じ動きにする・run_parity と全メモの照合で確認）。
//   古いiPhoneは後ろ読み (?<!\d) を読めないので、手で前の文字を見る。
var PHONE_ALTS = [
  [true,  /0\d[\d\- ]{7,11}\d/y, false],
  [false, /\+\d{1,3}[\d\- ]{7,14}\d/y, false],
  [false, /\(\+?\d{1,3}\)[\d\- ]{7,14}\d/y, false],
  [true,  /(?:886|81)[\- ]?[789]\d[\d\- ]{6,10}\d(?!\d)/y, false],
  [true,  /[09]\d{8}(?!\d)/y, false],
  [true,  /9\d{2}[\- ]\d{2,3}[\- ]\d{3}(?!\d)/y, false],
  [false, /[ ]*\d[\d\- ]{7,14}\d[ ]*(?=\n|$)/y, true]
];
var PHONE_HALF = { '０':'0','１':'1','２':'2','３':'3','４':'4','５':'5','６':'6','７':'7','８':'8','９':'9','＋':'+','－':'-','‐':'-','ー':'-' };
function phoneHits_(s) {
  var out = [], i = 0, n = s.length;
  while (i < n) {
    var hit = null, line = false;
    for (var a = 0; a < PHONE_ALTS.length && !hit; a++) {
      var alt = PHONE_ALTS[a];
      if (alt[0] && i > 0 && /[0-9]/.test(s.charAt(i - 1))) continue;
      if (alt[2] && i > 0 && s.charAt(i - 1) !== '\n') continue;
      alt[1].lastIndex = i;
      var m = alt[1].exec(s);
      if (m) { hit = m; line = alt[2]; }
    }
    if (!hit) { i++; continue; }
    var d = hit[0].replace(/[^0-9]/g, '');
    if (d.length >= 9 && !(line && d.length > 11)) out.push([hit.index, d]);
    i = hit.index + Math.max(hit[0].length, 1);
  }
  return out;
}
// ★2026-12-11 暗号化の第2段階：予約メモの記号（☎XXXX-XXXX）も読む。スマホ側は対応表を持たないので番号には戻さず、
//   そろえた記号そのものを返す（同じ番号はいつも同じ記号＝二重入力の疑いは今までどおり見つかる）。
//   パソコン側（phone_util.first_digits）は記号を番号に戻して返す。どちらも「書いてある位置が先の物」を返す。
var PHONE_TOKEN_RE = /☎ ?([ΑΒΓΔΕΖΗΘΚΛΜΝΞΠΡΣΤΥΦΧΨΩ]{4})[\-－]?([ΑΒΓΔΕΖΗΘΚΛΜΝΞΠΡΣΤΥΦΧΨΩ]{4})(?![Α-Ωα-ω])/;  // phone_token.TOKEN_RE のコピー（ギリシャ文字）
function phoneFirstDigits(text) {
  text = text || '';
  var h = phoneHits_(text);
  if (!h.length) {
    var t = text.replace(/[０-９＋－‐ー]/g, function (c) { return PHONE_HALF[c]; });
    if (t !== text) h = phoneHits_(t);
  }
  if (text.indexOf('☎') >= 0) {
    var m = PHONE_TOKEN_RE.exec(text);
    if (m && (!h.length || m.index < h[0][0])) return '☎' + m[1] + '-' + m[2];
  }
  return h.length ? h[0][1] : '';
}
// Python STAFF_HEAD_RE と同じ：先頭の絵文字は1つだけ担当スタッフとして拾う（VS16(FE0F)は同じ絵文字の一部として許容）。
// ★以前は+(1つ以上)で欲張りに複数の絵文字をまとめて拾っており、誤入力等でタイトル先頭に絵文字が
//   2つ並ぶと2つ目まで担当スタッフの表示に混ざってしまうバグがあった（2026-07-17発覚）。
var STAFF_HEAD_RE = /^\s*([☀-➿\u{1F300}-\u{1FAFF}]️?)/u;

function norm(t) {
  return (t || '').normalize('NFKC').toUpperCase();
}

function staffOf(title) {
  // タイトル先頭の絵文字1つ＝担当スタッフ。先頭に絵文字が2つ連続していても(誤入力等で)、
  // 担当を表すのは最初の1つだけなので2つ目以降は拾わない。
  var m = (title || '').match(STAFF_HEAD_RE);
  return m ? m[1] : '';
}

// ★2026-10-26まるちゃん決定：パインの部屋おさえは、先頭に🍍が無くても「🍍パイン」として出す
//   （「デザ眉使用中」「エクステ使用中」が被りの画面で「A」と出ていた）。部屋かぶりの画面に出す
//   担当だけに使う＝担当かぶりの判定には使わない。共通/reservation_text.py の room_hold_staff と対。
var PINE_HOLD_WORDS = ['眉', 'エクステ', 'マツエク', 'まつエク'];
function roomHoldStaff(title) {
  var s = staffOf(title);
  if (s) return s;
  var t = title || '';
  if (t.indexOf('使用') === -1) return '';
  for (var i = 0; i < PINE_HOLD_WORDS.length; i++) {
    if (t.indexOf(PINE_HOLD_WORDS[i]) !== -1) return '🍍';
  }
  return '';
}

// ★2026-11-13 まるちゃん「直して」：予約の題名から通し番号を読む。共通\customer_code.extract のコピー
//   （パソコン側の reservation_text.code_of は 2026-08-18 からこれを使う）。前はスマホ側だけ古い読み方のままで、
//   先頭の0を落とし（M06→M6・F01→F1）、号機の印（8️⃣9️⃣）を番号の一部と読み（M90＋8️⃣→M908）、
//   預約の直後が昔のメニュー番号（D/N/P）でもそれを番号にしていた。片方を直したら両方直す（run_parity で照合）。
var CC_REFERRER_MARKS_ = ['紹介', '経由', '※', '御紹介', 'ご紹介'];
var CC_KEYCAP_RE_ = /[0-9０-９]️?⃣/g;
var CC_PAREN_RE_ = /[（(][^）)]*[）)]/g;
var CC_YOYAKU_RE_ = /預約[:：]?\s*/;
var CC_ANY_CODE_RE_ = /^([A-Z])\s?(\d{1,4})/;
function ccHankaku_(s) {
  return String(s || '').replace(/[Ａ-Ｚａ-ｚ０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); });
}
// (?<![A-Z])([MF])\s?(\d{1,4}) と同じ（古いiPhoneは後ろ読みの書き方を読めないので、手で前の文字を見る）。
function ccStrictAll_(t) {
  var re = /([MF])\s?(\d{1,4})/g, out = [], m;
  while ((m = re.exec(t)) !== null) {
    if (m.index > 0 && /[A-Z]/.test(t.charAt(m.index - 1))) { re.lastIndex = m.index + 1; continue; }
    out.push(m);
  }
  return out;
}
function codeOf(title) {
  var t = ccHankaku_(String(title || '').replace(CC_KEYCAP_RE_, '')).replace(CC_PAREN_RE_, '');
  var cut = t.length;
  for (var i = 0; i < CC_REFERRER_MARKS_.length; i++) {
    var k = t.indexOf(CC_REFERRER_MARKS_[i]);
    if (k >= 0 && k < cut) cut = k;
  }
  var tt = t.slice(0, cut).toUpperCase();
  var y = CC_YOYAKU_RE_.exec(tt);
  if (y) {
    var ato = tt.slice(y.index + y[0].length);
    var ck = CC_ANY_CODE_RE_.exec(ato);
    if (ck) {
      if (ck[1] === 'M' || ck[1] === 'F') return ck[1] + ck[2];   // 直後がF/M＝今のお客様番号
      var all = ccStrictAll_(ato);                                 // 直後が昔のメニュー番号＝うしろの2桁以上だけ
      for (var j = 0; j < all.length; j++) if (all[j][2].length >= 2) return all[j][1] + all[j][2];
      return '';
    }
  }
  var s1 = ccStrictAll_(tt);
  return s1.length ? (s1[0][1] + s1[0][2]) : '';
}

function codesIn(text) {
  // テキスト中の通し番号を全部（書いてある通りに読む＝F01はF01のまま・reservation_text.codes_in と同じ）。Set 相当。
  var out = {};
  var s = norm(text);
  var m;
  CODE_RE_G.lastIndex = 0;
  while ((m = CODE_RE_G.exec(s)) !== null) {
    out[m[1] + m[2]] = true;
  }
  return out;
}

function relatedParty(a, b) {
  var aCode = codeOf(a.title), bCode = codeOf(b.title);
  var aText = codesIn((a.title || '') + ' ' + (a.note || ''));
  var bText = codesIn((b.title || '') + ' ' + (b.note || ''));
  if (aCode && bText[aCode]) return true;
  if (bCode && aText[bCode]) return true;
  return false;
}

function customerLine(note) {
  note = note || '';
  var name = '';
  var lines = note.split(/\r\n|\r|\n/);
  for (var i = 0; i < lines.length; i++) {
    var ln = lines[i].trim();
    if (ln) { name = ln; break; }
  }
  var phone = phoneFirstDigits(note);
  return { name: Array.from(name).slice(0, 24).join(''), phone: phone };
}

function treatmentOf(note) {
  // 今回の施術内容＝『⭐️現在進行中』見出し配下の ◉/● 行。見出しが無いノートは
  // お支払い/終了の節に入る前の ◉/● 行を拾う。見出し前の ●当日施術 等は拾わない。
  note = note || '';
  var out = [];
  var started = note.indexOf('現在進行中') === -1;
  var lines = note.split(/\r\n|\r|\n/);
  for (var i = 0; i < lines.length; i++) {
    var s = lines[i].trim();
    if (!s) continue;
    if (s.indexOf('現在進行中') !== -1) { started = true; continue; }
    if (!started) continue;
    if (s.indexOf('💰') === 0 || s.indexOf('お支払い') !== -1 || s.indexOf('終了') !== -1) break;
    if (s.indexOf('◉') === 0 || s.indexOf('●') === 0) {
      out.push(s.replace(/^[◉● 　]+/, '').trim());
    }
  }
  return out.join('／');
}

function overlaps(aStart, aEnd, bStart, bEnd) {
  return aStart < bEnd && bStart < aEnd;
}

/**
 * 施術室被りを判定して { conflicts, meta } を返す。
 * events   : {event_id,calendar_name,label_id,title,note,date,start_time,end_time,start_at_ms,end_at_ms}
 * withNail : true で NAIL(7) も部屋対象に含める
 * dateFrom : 'YYYY-MM-DD'。この日以降だけ。falsy なら全期間。
 */
// ★2026-10-26まるちゃん「施術内容・客情報いれられないの？」：メモが空の部屋おさえ（「デザ眉使用中」等）は、
//   同じ日・時間が重なるデザイン眉カレンダーの予約から 番号・氏名・電話・施術内容 を借りて札に出す。
//   重なる予約が2人以上（8/12 HAPPY）なら「・」でつなぐ。画面に出す中身だけ＝被りの判断には使わない。
//   detect_core.py の _hold_guest と対（run_parity で照合）。
function holdGuest(r, mayuByDate) {
  var t = r.title || '';
  if (t.indexOf('使用') === -1 || (r.note || '').trim()) return null;
  if (String(r.calendar_id) === DESIGN_MAYU_CAL) return null;
  var s0 = Number(r.start_at_ms), e0 = Number(r.end_at_ms);
  var hits = (mayuByDate[r.date] || []).filter(function (m) {
    return Number(m.start_at_ms) < e0 && s0 < Number(m.end_at_ms);
  });
  if (!hits.length) return null;
  hits.sort(function (x, y) { return Number(x.start_at_ms) - Number(y.start_at_ms); });
  var codes = [], names = [], phones = [], menus = [];
  hits.forEach(function (m) {
    var cl = customerLine(m.note), c = codeOf(m.title);
    var mn = m.treatment_db || treatmentOf(m.note);
    if (c) codes.push(c);
    if (cl.name) names.push(cl.name);
    if (cl.phone) phones.push(cl.phone);
    if (mn) menus.push(mn);
  });
  return { code: codes.join('・'), name: names.join('・'), phone: phones.join('・'), menu: menus.join('／') };
}

function detect(events, withNail, dateFrom) {
  var rooms = {};
  for (var k in ROOM_LABELS) rooms[k] = ROOM_LABELS[k];
  if (withNail) for (var k2 in NAIL_LABEL) rooms[k2] = NAIL_LABEL[k2];

  // --- 対象の絞り込み（detect_core.py と同じ順序・条件）---
  // ★“実際の部屋ラベル”＝roomLabelOf（デザイン眉は番号でなくタイトルの部屋名／専用スペースは null）。
  // 題名に「預約」が無い予約もある（例＝「🍍🥸F新規」）ので、デザイン眉カレンダーの予定は全部集める。
  var mayuByDate = {};
  for (var mi = 0; mi < events.length; mi++) {
    var me = events[mi];
    if (String(me.calendar_id) !== DESIGN_MAYU_CAL) continue;
    (mayuByDate[me.date] = mayuByDate[me.date] || []).push(me);
  }
  var target = [];
  for (var i = 0; i < events.length; i++) {
    var r = events[i];
    if (dateFrom && (r.date || '') < dateFrom) continue;
    var eff = roomLabelOf(r.calendar_id, r.label_id, r.title || '', rooms, r.date);
    if (eff === null) continue;
    // ★予約(預約)に加え「使用」で部屋を押さえた予定も部屋の占有として扱う（2026-08-11・detect_core.py と対）。
    //   パイン🍍のデザイン眉/まつエクやパリジェンヌは借りた部屋の本物カレンダーに「デザ眉使用中」
    //   「エクステ使用中」と入れて部屋を取る（預約の字が無い）。拾わないとその部屋に本物の予約を重ねても
    //   被り警告が出ず二重予約を止められない。担当マークが無いので施術者被りには元から乗らず部屋被りだけに効く。
    var title_ = r.title || '';
    if (title_.indexOf(RESERVE_MARK) === -1 && title_.indexOf('使用') === -1) continue;
    r._roomLabel = eff;
    target.push(r);
  }

  var events2 = [];
  for (var t = 0; t < target.length; t++) {
    if ((target[t].title || '').indexOf(IGNORE_STAFF) === -1) events2.push(target[t]);
  }
  var ignored = target.length - events2.length;

  // (部屋ラベル, 日付) ごと。Map で挿入順を Python の defaultdict と一致させる。
  var groups = new Map();
  for (var e = 0; e < events2.length; e++) {
    var ev = events2[e];
    var key = ev._roomLabel + ' ' + ev.date;
    if (!groups.has(key)) groups.set(key, { label: ev._roomLabel, date: ev.date, evs: [] });
    groups.get(key).evs.push(ev);
  }

  var conflicts = [];
  var splitExcluded = 0;
  var familyExcluded = 0;
  groups.forEach(function (g) {
    var evs = g.evs.slice().sort(function (x, y) { return x.start_at_ms - y.start_at_ms; });
    for (var i2 = 0; i2 < evs.length; i2++) {
      for (var j = i2 + 1; j < evs.length; j++) {
        var a = evs[i2], b = evs[j];
        if (b.start_at_ms >= a.end_at_ms) break;
        if (overlaps(a.start_at_ms, a.end_at_ms, b.start_at_ms, b.end_at_ms)) {
          if ((a.title || '').indexOf(SPLIT_MARK) !== -1 || (b.title || '').indexOf(SPLIT_MARK) !== -1) {
            splitExcluded++; continue;
          }
          var ca = codeOf(a.title), cb = codeOf(b.title);
          var na = customerLine(a.note), nb = customerLine(b.note);
          // 通し番号(F/M番号)か電話番号が一致＝同じ客の二重入力の疑い。区別はせず被りとして出すが印だけ付ける。
          var dupSuspect = !!((ca && cb && ca === cb) || (na.phone && nb.phone && na.phone === nb.phone));
          // 担当スタッフ(先頭の果物)が両方同じ＝1人で同時に2人は物理的に不可。
          var saStaff = staffOf(a.title), sbStaff = staffOf(b.title);
          var sameStaff = !!saStaff && saStaff === sbStaff;
          // 家族・連れ(別担当)の同室は隠さず family_same_room の印を付けて出す＝画面は「要確認（家族・同室）」。
          // 「同じ担当が同じ時間」「二重入力」は本物の被り（2026-07-25・detect_core.py と同じ）。
          var familySameRoom = relatedParty(a, b) && !sameStaff && !dupSuspect;
          if (familySameRoom) { familyExcluded++; }
          var ovMin = Math.floor((Math.min(a.end_at_ms, b.end_at_ms)
                                  - Math.max(a.start_at_ms, b.start_at_ms)) / 60000);
          var ovStart = ((a.start_time || '') > (b.start_time || '')) ? a.start_time : b.start_time;
          var ovEnd = ((a.end_time || '') < (b.end_time || '')) ? a.end_time : b.end_time;
          // ★部屋おさえ側は、デザイン眉の本予約のお客様と施術を札に出す（判断の後なので被り判定は変わらない）。
          var ma = holdGuest(a, mayuByDate), mb = holdGuest(b, mayuByDate);
          var maMenu = ma ? ma.menu : (a.treatment_db || treatmentOf(a.note));
          var mbMenu = mb ? mb.menu : (b.treatment_db || treatmentOf(b.note));
          if (ma) { ca = ma.code; na = { name: ma.name, phone: ma.phone }; }
          if (mb) { cb = mb.code; nb = { name: mb.name, phone: mb.phone }; }
          conflicts.push({
            kind: '施術室被り',
            dup_suspect: dupSuspect,
            family_same_room: familySameRoom,
            room: rooms[g.label] || ('label' + g.label),
            date: g.date,
            a_time: a.start_time + '-' + a.end_time, a_cal: a.calendar_name,
            a_cal_id: (a.calendar_id != null ? a.calendar_id : null),
            a_event_id: (a.event_id != null ? a.event_id : null),
            a_staff: roomHoldStaff(a.title), a_code: ca, a_name: na.name,
            a_phone: na.phone, a_menu: maMenu, a_title: (a.title || '').trim(),
            b_time: b.start_time + '-' + b.end_time, b_cal: b.calendar_name,
            b_cal_id: (b.calendar_id != null ? b.calendar_id : null),
            b_event_id: (b.event_id != null ? b.event_id : null),
            b_staff: roomHoldStaff(b.title), b_code: cb, b_name: nb.name,
            b_phone: nb.phone, b_menu: mbMenu, b_title: (b.title || '').trim(),
            overlap_min: ovMin, overlap_time: ovStart + '-' + ovEnd
          });
        }
      }
    }
  });

  conflicts.sort(function (x, y) {
    if (x.date !== y.date) return x.date < y.date ? -1 : 1;
    if (x.room !== y.room) return x.room < y.room ? -1 : 1;
    if (x.a_time !== y.a_time) return x.a_time < y.a_time ? -1 : 1;
    return 0;
  });

  // 表示用の部屋名（施術部屋→NAILの順で固定。数値キーの自動昇順に依らず配列で持つ）
  var roomsList = [];
  for (var rk in ROOM_LABELS) roomsList.push(ROOM_LABELS[rk]);
  if (withNail) for (var nk in NAIL_LABEL) roomsList.push(NAIL_LABEL[nk]);

  var meta = {
    rooms_map: rooms,
    rooms_list: roomsList,
    checked: events2.length,
    ignored: ignored,
    split: splitExcluded,
    family: familyExcluded
  };
  return { conflicts: conflicts, meta: meta };
}

/**
 * 施術者（担当スタッフ）被りを判定して { conflicts, meta } を返す。
 * detect_core.py の detect_staff() の対（片方を直したら両方直し parity で一致確認）。
 *
 * 「同じ担当（タイトル先頭の果物マーク）が・同じ日で・時間帯が重なる別の予約を持つ」＝
 * 1人が同時に2件を掛け持ちしている状態を探す。部屋は問わない。除外は施術室被りと同じ
 * （NAIL＝うちのサービスでない／🥝＝自店外／分施＝意図的同時／同伴家族。
 *   同一客二重は dup_suspect の印だけ付けて出す）。
 */
// ★2026-11-13 まるちゃん決定「（担当の交代の書き方を機械が読めるように）直して」。
//   途中で担当が交代する予約は、タイトルに「2人目の印＋時刻」で書いてある：
//     ①印→時刻「🫒14時開始🍊14:30〜」 ②時刻→印「12:30~🍅」「14:30〜15:00🍅と交代」 ③時刻に交代「🍊🍅預約…19:50に交代」
//   読み取れた時だけ担当を時間で分ける。読めない書き方・2つ以上・時刻が予約の時間の外なら今までどおり。
//   ★detect_core.py の staff_handoff と同じ内容にすること（run_parity で照合）。
var HO_MARK_ = '(' + Object.keys(STAFF_NAMES).join('|') + ')\uFE0F?';
var HO_TIME_ = '([0-9]{1,2})(?:[:：]([0-9]{2})|時(半|[0-9]{1,2}分)?)';
var HO_TILDE_ = '\s*(?:[〜~～]|から)\s*';
var HO_P1_ = HO_MARK_ + '\s*' + HO_TIME_ + HO_TILDE_ + '(?:' + HO_TIME_ + ')?';
var HO_P2_ = HO_TIME_ + HO_TILDE_ + '(?:' + HO_TIME_ + ')?\s*' + HO_MARK_;
var HO_P3_ = HO_TIME_ + '\s*に?交代';
var STAFF_MARK_RE_ = Object.keys(STAFF_NAMES).join('|');
function hoMin_(h, mm, ji) {
  if (h == null) return null;
  var m = mm ? parseInt(mm, 10) : (ji === '半' ? 30 : (ji ? parseInt(ji.slice(0, -1), 10) : 0));
  var hh = parseInt(h, 10);
  if (hh > 23 || m > 59) return null;
  return hh * 60 + m;
}
function hhmmMin_(s) {
  var p = String(s == null ? '' : s).split(':');
  if (p.length !== 2 || !/^[0-9]+$/.test(p[0]) || !/^[0-9]+$/.test(p[1])) return null;
  return parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
}
function fmtMin_(n) {
  var h = Math.floor(n / 60), m = n % 60;
  return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
}
function staffHandoff(title, startTime, endTime) {
  var t = title || '', head = staffOf(t);
  var S = hhmmMin_(startTime), E = hhmmMin_(endTime);
  if (!(head in STAFF_NAMES) || S == null || E == null || E <= S) return null;
  var found = [], m, re;
  re = new RegExp(HO_P1_, 'gu');
  while ((m = re.exec(t))) found.push([m[1], hoMin_(m[2], m[3], m[4]), hoMin_(m[5], m[6], m[7])]);
  re = new RegExp(HO_P2_, 'gu');
  while ((m = re.exec(t))) found.push([m[7], hoMin_(m[1], m[2], m[3]), hoMin_(m[4], m[5], m[6])]);
  re = new RegExp(HO_P3_, 'gu');
  while ((m = re.exec(t))) {
    var all = t.match(new RegExp(STAFF_MARK_RE_, 'gu')) || [], others = all.filter(function (c) { return c !== head; });
    found.push([others.length ? others[0] : '', hoMin_(m[1], m[2], m[3]), null]);
  }
  found = found.filter(function (f) { return f[0] !== head; });   // 先頭の担当の始まりの書き直しは交代ではない
  if (found.length !== 1) return null;
  var mark = found[0][0], t1 = found[0][1], t2 = found[0][2];
  if (!mark || mark === head || t1 == null || !(S < t1 && t1 < E)) return null;
  if (t2 != null && (t2 <= t1 || t2 >= E)) t2 = null;
  if (t2 == null) return [[head, S, t1], [mark, t1, E]];
  return [[head, S, t1], [mark, t1, t2], [head, t2, E]];
}

function detectStaff(events, dateFrom) {
  function roomOf(r) {
    // ★“実際の部屋”＝デザイン眉はタイトルの部屋名／専用スペースは空（部屋なし）。
    var eff = roomLabelOf(r.calendar_id, r.label_id, r.title || '', ALL_ROOM_LABELS, r.date);
    var n = (eff != null) ? ALL_ROOM_LABELS[eff] : null;
    return (n != null) ? n : '';
  }

  // --- 対象の絞り込み（預約・ネイル以外・担当マークあり・🥝でない・dateFrom以降）---
  var target = [];
  var checked = 0;   // 調べた予約の数（交代で分けた分は数えない）
  for (var i = 0; i < events.length; i++) {
    var r = events[i];
    if (dateFrom && (r.date || '') < dateFrom) continue;
    if ((r.title || '').indexOf(RESERVE_MARK) === -1) continue;
    // ★ネイル(ラベル7)はうちのサービスでない＝外部の方の間借り。施術室被りが既に恒久除外して
    //   いるのと同じ理由で、施術者被りからも部屋そのもので外す（2026-08-27まるちゃん指示）。
    //   🥝の判定だけでは足りない：staffOf はタイトル「先頭の1文字」しか見ないので、
    //   「🖐🏻🦶🏻🥝💅🏻預約N240」のように🥝が先頭でない書き方だと素通りし、ネイルの二重登録が
    //   うちの担当のかけ持ちとして出てしまう（11/14 N240で実際に発生）。
    //   ★逆に「タイトルのどこかに🥝があれば外す」にしてはいけない：うちのお客様の予約にも
    //   🥝が混じる書き方が221件あり、本物の被りを隠してしまう（実データで確認済み）。
    //   ※detect_core.py の detect_staff と同じ位置・同じ判定にすること（parityで担保）。
    var effRoom_ = roomLabelOf(r.calendar_id, r.label_id, r.title || '', ALL_ROOM_LABELS, r.date);
    if (effRoom_ != null && (effRoom_ in NAIL_LABEL)) continue;
    var s = staffOf(r.title || '');
    if (!s || s === IGNORE_STAFF) continue;
    checked++;
    // ★2026-11-13 途中で担当が交代する予約は、担当ごと・時間ごとに分けて数える（staffHandoff）。
    var segs = staffHandoff(r.title, r.start_time, r.end_time);
    if (!segs) {
      target.push(Object.assign({}, r, { _staff: s, _s: r.start_at_ms, _e: r.end_at_ms, _st: r.start_time, _et: r.end_time }));
      continue;
    }
    var base = hhmmMin_(r.start_time);
    for (var sg = 0; sg < segs.length; sg++) {
      target.push(Object.assign({}, r, {
        _staff: segs[sg][0], _s: r.start_at_ms + (segs[sg][1] - base) * 60000,
        _e: r.start_at_ms + (segs[sg][2] - base) * 60000,
        _st: fmtMin_(segs[sg][1]), _et: fmtMin_(segs[sg][2]) }));
    }
  }

  // (担当マーク, 日付) ごと。Map で挿入順を Python の defaultdict と一致させる。
  var groups = new Map();
  for (var e = 0; e < target.length; e++) {
    var ev = target[e];
    var key = ev._staff + ' ' + ev.date;
    if (!groups.has(key)) groups.set(key, { staff: ev._staff, date: ev.date, evs: [] });
    groups.get(key).evs.push(ev);
  }

  var conflicts = [];
  var splitExcluded = 0;
  var familyExcluded = 0;
  var roomHold = 0;
  groups.forEach(function (g) {
    var evs = g.evs.slice().sort(function (x, y) { return x._s - y._s; });
    for (var i2 = 0; i2 < evs.length; i2++) {
      for (var j = i2 + 1; j < evs.length; j++) {
        var a = evs[i2], b = evs[j];
        if (b._s >= a._e) break;
        if (overlaps(a._s, a._e, b._s, b._e)) {
          if ((a.title || '').indexOf(SPLIT_MARK) !== -1 || (b.title || '').indexOf(SPLIT_MARK) !== -1) {
            splitExcluded++; continue;
          }
          var ca = codeOf(a.title), cb = codeOf(b.title);
          var na = customerLine(a.note), nb = customerLine(b.note);
          var dupSuspect = !!((ca && cb && ca === cb) || (na.phone && nb.phone && na.phone === nb.phone));
          // ★2026-10-04まるちゃん決定：パインの土曜の部屋おさえ＝同じ予約をデザイン眉カレンダーと借りた部屋の
          //   カレンダーの両方に書く決まり。部屋側が予約の形で書かれていても担当かぶりにしない。
          //   見分け＝同じお客様で片方だけがデザイン眉カレンダー（detect_core.py と同じ判定）。
          if (dupSuspect && ((String(a.calendar_id) === DESIGN_MAYU_CAL) !== (String(b.calendar_id) === DESIGN_MAYU_CAL))) {
            roomHold++; continue;
          }
          // 施術者被りはグループ化の時点で必ず「同じ担当」＝家族連れ(relatedParty)でも1人で同時に2件は
          // 物理的に不可なので除外せず出す（detect_core.py の detect_staff と同じ。同じ番号の親子のお客様対策・2026-07-25）。
          // ★時間は担当ごとに分けた時間（交代の無い予約は予約の時間そのまま＝今までと同じ）。
          var ovMin = Math.floor((Math.min(a._e, b._e) - Math.max(a._s, b._s)) / 60000);
          var ovStart = ((a._st || '') > (b._st || '')) ? a._st : b._st;
          var ovEnd = ((a._et || '') < (b._et || '')) ? a._et : b._et;
          conflicts.push({
            kind: '施術者被り',
            dup_suspect: dupSuspect,
            staff: g.staff,
            staff_name: (STAFF_NAMES[g.staff] || ''),
            date: g.date,
            a_time: a._st + '-' + a._et, a_cal: a.calendar_name,
            a_cal_id: (a.calendar_id != null ? a.calendar_id : null),
            a_event_id: (a.event_id != null ? a.event_id : null),
            a_room: roomOf(a),
            a_staff: a._staff, a_code: ca, a_name: na.name,
            a_phone: na.phone, a_menu: (a.treatment_db || treatmentOf(a.note)), a_title: (a.title || '').trim(),
            b_time: b._st + '-' + b._et, b_cal: b.calendar_name,
            b_cal_id: (b.calendar_id != null ? b.calendar_id : null),
            b_event_id: (b.event_id != null ? b.event_id : null),
            b_room: roomOf(b),
            b_staff: b._staff, b_code: cb, b_name: nb.name,
            b_phone: nb.phone, b_menu: (b.treatment_db || treatmentOf(b.note)), b_title: (b.title || '').trim(),
            overlap_min: ovMin, overlap_time: ovStart + '-' + ovEnd
          });
        }
      }
    }
  });

  conflicts.sort(function (x, y) {
    if (x.date !== y.date) return x.date < y.date ? -1 : 1;
    if (x.staff !== y.staff) return x.staff < y.staff ? -1 : 1;
    if (x.a_time !== y.a_time) return x.a_time < y.a_time ? -1 : 1;
    return 0;
  });

  var staffList = [];
  for (var fk in STAFF_NAMES) staffList.push(fk + STAFF_NAMES[fk]);

  var meta = {
    staff_list: staffList,
    checked: checked,
    split: splitExcluded,
    family: familyExcluded,
    room_hold: roomHold
  };
  return { conflicts: conflicts, meta: meta };
}

// Node（照合テスト）用エクスポート。GASでは module 未定義なので無視される。
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { detect: detect, detectStaff: detectStaff, staffHandoff: staffHandoff, staffOf: staffOf, codeOf: codeOf, customerLine: customerLine, phoneFirstDigits: phoneFirstDigits, ROOM_LABELS: ROOM_LABELS };
}
