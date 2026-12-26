// ★機械が作ったファイル（.githooks/zuko_split.py）。手で直さない＝直すのは code.js。
// この画面だけで使う部品：gumicha、hanbai、procstock
var PROCSTOCKCSS_ =
  '.ps{width:100%;box-sizing:border-box;max-width:560px;margin:0 auto;padding:0 6px 60px;text-align:left;}' +
  '.psstep{color:#eaf6fb;font-weight:800;letter-spacing:.06em;font-size:16px;margin:4px 4px 6px;}' +
  '.psname{color:#fff;font-weight:900;font-size:40px;line-height:1.2;margin:0 4px 10px;word-break:break-all;}' +
  '.pswho{color:#eaf6fb;font-weight:800;font-size:16px;margin:2px 4px 12px;}' +
  '.pshint{color:#eaf6fb;font-weight:700;font-size:16px;line-height:1.5;margin:6px 4px 12px;}' +
  '.psbox{min-height:1.35em;}' +
  '.psbox .ph{color:#94a3b8;font-weight:800;font-size:23px;letter-spacing:normal;}' +
  '.psbox .u{font-size:26px;margin-left:6px;letter-spacing:normal;}' +
  '.pspeople{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:6px 0 12px;}' +
  '.pspeople button{background:#fff;color:#0f172a;border:0;border-radius:14px;padding:18px 6px;font-size:21px;font-weight:800;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,.15);}' +
  '.pslist{background:#fff;border-radius:14px;overflow:hidden;margin:6px 0 4px;box-shadow:0 4px 14px rgba(0,0,0,.15);}' +
  '.pslist button{display:flex;width:100%;align-items:center;justify-content:space-between;background:#fff;color:#0f172a;border:0;border-top:1px solid #e2e8f0;padding:13px 16px;font:inherit;font-size:19px;font-weight:800;cursor:pointer;text-align:left;}' +
  '.pslist button:first-child{border-top:0;}' +
  '.pslist button:nth-child(even){background:#f4f8f9;}' +
  '.pslist .q{font-size:24px;font-weight:900;white-space:nowrap;margin-left:12px;}' +
  '.psst{color:#eaf6fb;font-weight:800;font-size:16px;margin:8px 4px;min-height:1.4em;}' +
  '.psdone{background:#fff;color:#0f172a;border-radius:16px;padding:22px 16px;text-align:center;font-weight:900;font-size:24px;line-height:1.5;margin:10px 0;}' +
  '.psdone small{display:block;font-size:16px;font-weight:700;color:#475569;margin-top:6px;}' +
  '.pstbl{background:#fff;border-radius:14px;overflow:hidden;margin:10px 0 6px;box-shadow:0 4px 14px rgba(0,0,0,.15);}' +
  '.pstbl table{width:100%;border-collapse:collapse;color:#0f172a;font-size:14px;}' +
  '.pstbl th{background:#2C7A99;color:#fff;font-weight:800;font-size:12px;line-height:1.25;padding:6px 3px;text-align:center;}' +
  '.pstbl td{border-top:1px solid #e2e8f0;padding:8px 4px;text-align:center;font-weight:800;}' +
  '.pstbl td.n{text-align:left;padding-left:8px;font-size:13px;word-break:break-all;}' +
  '.pstbl th.o{background:#dc2626;font-size:13px;}' +
  '.pstbl td.o{background:#fef08a;color:#b91c1c;font-size:22px;font-weight:900;}' +
  '.pstbl td.o.z{background:#f1f5f9;color:#94a3b8;font-size:16px;}' +
  '.pstbl th.hm{background:#7a5c2e;}' +
  '.pstbl td.hm{background:transparent;color:#fff;font-size:17px;font-weight:900;border-top:1px solid rgba(255,255,255,.25);}' +
  '.pstbl.h6 th{font-size:11px;padding:6px 2px;}' +
  '.pstbl.h6 td{padding:8px 2px;}' +
  '.pstbl.h6 td.n{font-size:12px;padding-left:6px;}' +
  '.pstbl.h6{background:transparent;box-shadow:none;}' +
  '.pstbl.h6 td:not(.o):not(.hm):not(.gap):not(.hq):not(.s){background:#fff;}' +
  '.pstbl.h6 th{white-space:nowrap;font-size:10px;padding:6px 1px;}' +
  '.pstbl.h6 td.n{white-space:nowrap;font-size:11px;padding-left:5px;}' +
  '.pstbl.h6 .gap{width:8px;min-width:8px;padding:0;background:transparent;border:0;}' +
  '.ps .exgo.psmove{background:#7a5c2e;margin-top:12px;}' +
  '.pssub{color:#fde68a;text-align:center;font-size:15px;font-weight:900;margin:2px 0 8px;word-break:keep-all;overflow-wrap:anywhere;}.pssub .nw{white-space:nowrap;}' +
  '.psdft{color:#fff;text-align:center;font-size:24px;font-weight:900;line-height:1.35;margin:8px 0 12px;}' +
  '.psdf td{font-size:18px;}' +
  '.psdf td.ok{color:#94a3b8;font-size:16px;}' +
  '.psdf td.m{background:#fee2e2;color:#b91c1c;}' +
  '.psdf td.p{background:#dbeafe;color:#1d4ed8;}' +
  '.psdfsum{margin:12px 0 0;background:#fff7d6;border-radius:12px;padding:12px;font-size:14px;font-weight:900;color:#7c2d12;line-height:1.6;}' +
  '.psdfnote{color:#e6f2f7;font-size:12px;margin:10px 2px 14px;line-height:1.6;}' +
  '.pstbl th.hq{background:#7a5c2e;line-height:1.15;}' +
  '.pstbl td.hq{background:transparent;color:#cfe3ec;font-size:15px;font-weight:900;border-top:1px solid rgba(255,255,255,.25);}' +
  '.pstbl td.hq.y{background:#dc2626;color:#fff;font-size:15px;}' +
  '.pstbl td.hq .hqn{display:block;font-size:19px;line-height:1.1;margin-top:2px;white-space:nowrap;}' +
  '.pstbl th.s,.pstbl.h6 th.s{background:#facc15;color:#0f172a;font-weight:900;}' +
  '.pstbl td.s,.pstbl.h6 td.s{background:#fef08a;color:#0f172a;font-size:22px;font-weight:900;}' +
  '.pstitle{color:#fff;font-weight:900;font-size:26px;line-height:1.3;margin:18px 4px 4px;text-align:center;}' +
  '.psnone{color:#fde047;font-weight:900;font-size:28px;line-height:1.4;text-align:center;margin:14px 0 6px;text-shadow:0 2px 6px rgba(0,0,0,.35);}' +
  '.pstnote{color:#eaf6fb;font-weight:700;font-size:14px;line-height:1.5;margin:4px 4px 10px;}' +
  '.psnowbtn{display:block;width:100%;margin:14px 0 6px;padding:18px;font-size:21px;font-weight:800;border:0;border-radius:16px;background:#fff;color:#0f172a;box-shadow:0 4px 10px rgba(0,0,0,.18);cursor:pointer;word-break:keep-all;overflow-wrap:anywhere;}' +
  '.psnowbtn span{white-space:nowrap;}' +
  '.psnowwho{color:#eaf6fb;font-weight:700;font-size:15px;text-align:center;margin:2px 4px 6px;}';
