// ★機械が作ったファイル（.githooks/zuko_split.py）。手で直さない＝直すのは code.js。
// この画面だけで使う部品：gumicha、hanbai、uriagebook
var NO31_SETS_ = [
  { k: 'box', nm: '3本ギフトBOX', short: '3本ｷﾞﾌﾄBOX', icon: '🎁', sub: '3本 1,500元', size: 3, price: 1500, u: '箱', ask: '何箱？' },
  { k: 'b2g1', nm: '買2送1ｾｯﾄ', short: '買2送1ｾｯﾄ', icon: '🛍️', sub: '3本 1,980元', size: 3, price: 1980, u: 'セット', ask: '何セット？' },
  { k: 'one', nm: '単品', short: '単品', icon: '🧴', sub: '1本 990元', size: 1, price: 990, u: '本', ask: '何本？' },
  { k: 'gift', nm: 'プレゼント', short: 'プレゼント', icon: '🎀', sub: 'フルボトル（40ml）・ミニボトル', size: 1, price: 0, u: '本', ask: '何本？' }];
var NO31_GIFT_KINDS_ = [{ k: 'gift', nm: 'フルボトル', sm: '40ml', long: 'フルボトル（40ml）' }, { k: 'mini', nm: 'ミニボトル', sm: '', long: 'ミニボトル' }];
function no31GiftText_(g, mi) { var a = []; if (g) a.push('🎁' + g + '本'); if (mi) a.push('ミニ' + mi + '本'); return a.length ? a.join('＋') : '🎁なし'; }
function no31GiftBtns_(on) {
  var h = '';
  for (var i = 0; i < NO31_GIFT_KINDS_.length; i++) {
    var g = NO31_GIFT_KINDS_[i];
    h += '<button type="button" data-gk="' + g.k + '"' + (on[g.k] ? ' class="on"' : '') + '>' + g.nm + '<small>' + g.sm + '</small></button>';
  }
  return '<div class="n31gk">' + h + '</div>';
}
function no31SetsCalc_(n) {
  var q = 0, a = 0;
  for (var i = 0; i < 3; i++) { var d = NO31_SETS_[i], v = n[d.k] || 0; q += v * d.size; a += v * d.price; }
  return { qty: q, gift: n.gift || 0, mini: n.mini || 0, sets: (n.box || 0) + ',' + (n.b2g1 || 0), amount: a };
}
function no31SetsText_(sets, qty) {
  var n = String(sets || '').split(','), parts = [], used = 0;
  if (n.length !== 2 || !(+n[0] || +n[1])) return '';
  for (var i = 0; i < 2; i++) if (+n[i]) { parts.push(NO31_SETS_[i].short + '×' + (+n[i])); used += (+n[i]) * NO31_SETS_[i].size; }
  if (qty - used > 0) parts.push('単品' + (qty - used));
  return parts.join('＋');
}
