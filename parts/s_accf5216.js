// ★機械が作ったファイル（.githooks/zuko_split.py）。手で直さない＝直すのは code.js。
// この画面だけで使う部品：kyakustat、permlist
function szPcApi_(name, cb) {
  function has() { var a = window.pywebview && window.pywebview.api; return (a && typeof a[name] === 'function') ? a : null; }
  var a = has();
  if (a) { cb(a); return; }
  var ua = navigator.userAgent || '';
  if (!(window.__SZ_PC_WIN || (/Windows NT/.test(ua) && /Edg\//.test(ua)))) { cb(null); return; }
  var n = 0;
  (function tick() { var x = has(); if (x) { cb(x); return; } if (++n > 50) { cb(null); return; } setTimeout(tick, 200); })();
}
