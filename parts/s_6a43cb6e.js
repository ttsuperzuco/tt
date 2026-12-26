// ★機械が作ったファイル（.githooks/zuko_split.py）。手で直さない＝直すのは code.js。
// この画面だけで使う部品：gumicha、hanbai、uriagebook
var NO31_SETS_ = [
  { k: 'box', nm: '3本ギフトBOX', short: '3本ｷﾞﾌﾄBOX', icon: '🎁', sub: '3本 1,500元', size: 3, price: 1500, u: '箱', ask: '何箱？' },
  { k: 'b2g1', nm: '買2送1ｾｯﾄ', short: '買2送1ｾｯﾄ', icon: '🛍️', sub: '3本 1,980元', size: 3, price: 1980, u: 'セット', ask: '何セット？' },
  { k: 'one', nm: '単品', short: '単品', icon: '🧴', sub: '1本 990元', size: 1, price: 990, u: '本', ask: '何本？' },
  { k: 'gift', nm: 'プレゼント', short: 'プレゼント', icon: '🎀', sub: 'フルボトル（40ml）・ミニボトル', size: 1, price: 0, u: '本', ask: '何本？' }];
var GUMI_SETS_ = [
  { k: 'b3g1', nm: '買3送1ｾｯﾄ', short: '買3送1ｾｯﾄ', icon: '🛍️', sub: '4袋 1,100元', size: 4, price: 1100, u: 'セット', ask: '何セット？' },
  { k: 'one', nm: '単品', short: '単品', icon: '🍵', sub: '1袋 390元', size: 1, price: 390, u: '袋', ask: '何袋？' },
  { k: 'gift', nm: 'プレゼント', short: 'プレゼント', icon: '🎀', sub: '', size: 1, price: 0, u: '袋', ask: '何袋？' }];
function hanbaiSetKinds_(L) { var a = []; for (var i = 0; i < L.length; i++) if (L[i].k !== 'one' && L[i].k !== 'gift') a.push(L[i]); return a; }
var NO31_GIFT_KINDS_ = [{ k: 'gift', nm: 'フルボトル', sm: '40ml', long: 'フルボトル（40ml）' }, { k: 'mini', nm: 'ミニボトル', sm: '', long: 'ミニボトル' }];
function no31GiftText_(g, mi, u) { u = u || '本'; var a = []; if (g) a.push('🎁' + g + u); if (mi) a.push('ミニ' + mi + '本'); return a.length ? a.join('＋') : '🎁なし'; }
function no31GiftBtns_(on) {
  var h = '';
  for (var i = 0; i < NO31_GIFT_KINDS_.length; i++) {
    var g = NO31_GIFT_KINDS_[i];
    h += '<button type="button" data-gk="' + g.k + '"' + (on[g.k] ? ' class="on"' : '') + '>' + g.nm + '<small>' + g.sm + '</small></button>';
  }
  return '<div class="n31gk">' + h + '</div>';
}
function no31SetsCalc_(n, L) {
  L = L || NO31_SETS_;
  var q = 0, a = 0, sk = hanbaiSetKinds_(L), st = [];
  for (var i = 0; i < L.length; i++) { var d = L[i], v = n[d.k] || 0; if (d.k === 'gift') continue; q += v * d.size; a += v * d.price; }
  for (var j = 0; j < sk.length; j++) st.push(n[sk[j].k] || 0);
  return { qty: q, gift: n.gift || 0, mini: n.mini || 0, sets: st.join(','), amount: a };
}
function no31SetsText_(sets, qty, L) {
  var sk = hanbaiSetKinds_(L || NO31_SETS_), n = String(sets || '').split(','), parts = [], used = 0, any = false;
  for (var a = 0; a < n.length; a++) if (+n[a]) any = true;
  if (n.length !== sk.length || !any) return '';
  for (var i = 0; i < sk.length; i++) if (+n[i]) { parts.push(sk[i].short + '×' + (+n[i])); used += (+n[i]) * sk[i].size; }
  if (qty - used > 0) parts.push('単品' + (qty - used));
  return parts.join('＋');
}
