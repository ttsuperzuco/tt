// ★機械が作ったファイル（.githooks/zuko_split.py）。手で直さない＝直すのは code.js。
// この画面だけで使う部品：uriagebook
var UBCSS_ =
  '.ub{width:100%;box-sizing:border-box;max-width:1200px;margin:0 auto;padding:0 6px 70px;text-align:left;}' +
  '.ubwide .home.ubhome,.ubwide .ub{max-width:none;}.ubwide .ub{padding-bottom:0;}' +
  '.ubwide #ubSheet .ubwg{margin-right:150px;}' +   
  '.home.ubhome{max-width:1200px;padding-top:6px;}' +
  '.ubtop{display:flex;align-items:center;flex-wrap:wrap;gap:6px 12px;margin:0 2px 6px;}' +
  '.ubtop .ubar{margin:0;}' +
  '.ubtop .uhome{padding:7px 12px;}' +
  '.ubttl{font-size:20px;line-height:1.2;margin:0;}' +
  '.ubwhen{color:#fde047;font-weight:800;font-size:15px;}' +   
  '.ubwg{display:inline-flex;align-items:center;gap:8px;white-space:nowrap;margin-left:auto;}' +   
  '.ubtop2{display:flex;align-items:center;flex-wrap:wrap;gap:6px 12px;margin:0 2px 6px;}' +
  '.ubtop2 .ubhint{font-size:15px;margin:0;}' +
  '.ubtop2 .ubadd{padding:16px 16px;}' +   
  '#ubMenu,#ubNoInv,#ubAdd,#ubOther,#ubCoins{max-width:560px;margin:0 auto;}' +
  '@media (min-width:700px){.ubtbl table{table-layout:auto;font-size:14px;}.ubtbl col{width:auto!important;}' +
  '.ubtbl th,.ubtbl td{white-space:nowrap;padding-left:8px;padding-right:8px;}.ubtbl th br{display:none;}.ubtbl td.d{white-space:normal;width:100%;}}' +
  '.ubinfo2{display:flex;align-items:center;gap:8px;color:#eaf6fb;font-weight:800;font-size:15px;margin:2px 4px 8px;}' +
  '.ubsm{background:#fff;color:#2C7A99;border:0;border-radius:8px;padding:4px 10px;font:inherit;font-size:13px;font-weight:900;cursor:pointer;}' +
  '.ubhrow{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:12px 4px 6px;}' +
  '.ubhrow .ubh{margin:0;}' +
  '.ubadd{flex:0 0 auto;background:#16a34a;color:#fff;border:0;border-radius:10px;padding:8px 14px;font:inherit;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,.18);}' +
  '.ubtime{display:flex;gap:8px;align-items:center;}' +
  '.ubu{color:#fff;font-weight:900;font-size:18px;}' +
  '.ubbox{display:flex;align-items:center;min-height:50px;box-sizing:border-box;background:#fff;color:#0f172a;border-radius:12px;padding:8px 14px;font-size:24px;font-weight:900;letter-spacing:.04em;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,.12);}' +
  '.ubbox:empty::before{content:attr(data-ph);color:#94a3b8;font-size:15px;font-weight:700;letter-spacing:normal;}' +
  '.ubbox.t{width:76px;justify-content:center;padding:8px 4px;}' +
  '.ubbox.sel{outline:4px solid #fde047;}' +
  '.ubnumrow{display:flex;gap:8px;align-items:center;}' +
  '.ubnumrow .ubbox{flex:1 1 auto;min-width:0;}' +
  '.ubok{flex:0 0 auto;min-height:50px;background:#16a34a;color:#fff;border:0;border-radius:12px;padding:0 20px;font:inherit;font-size:18px;font-weight:900;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,.18);}' +
  '.ubkp{margin:12px 0 0;}' +
  '.ubkp .expad{margin:0 0 6px;}' +
  '.exseg{position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;background:rgba(255,255,255,.16);border-radius:16px;padding:6px;margin:0 0 10px;overflow:hidden;}' +
  '.exseg .thumb{position:absolute;top:6px;bottom:6px;left:6px;width:calc((100% - 12px)/3);background:#fff;border-radius:12px;box-shadow:0 2px 6px rgba(0,0,0,.18);transition:transform .22s;}' +
  '.exseg button{position:relative;z-index:1;background:none;border:0;padding:14px 4px;font-size:19px;font-weight:800;color:#eaf6fb;cursor:pointer;}' +
  '.exseg button[aria-pressed="true"]{color:#0f172a;}' +
  '.exseg.two .thumb{width:calc((100% - 12px)/2);}' +
  '.ubpick .ubbox{border:2px solid #cbd5e1;box-shadow:none;}' +
  '.ubpick .exseg{background:#2C7A99;}' +
  '.ubpick .expad{gap:8px;}' +
  '.ubpick .expad button{background:#f1f5f9;box-shadow:none;font-size:26px;padding:6px 0;}' +
  '.ubpick .expad button.util{background:#fde2e4;}' +
  '.ubnow{flex:0 0 auto;background:#fff;color:#2C7A99;border:0;border-radius:12px;padding:0 18px;min-height:50px;font:inherit;font-size:17px;font-weight:900;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,.12);}' +
  '.ubtest{background:#fde047;color:#7c2d12;font-weight:900;font-size:15px;border-radius:12px;padding:8px 12px;margin:4px 0 10px;text-align:center;}' +
  '.ubinfo{color:#eaf6fb;font-weight:800;font-size:15px;margin:2px 4px 8px;display:flex;justify-content:space-between;align-items:center;gap:8px;}' +
  '.ubinfo button{background:#fff;color:#2C7A99;border:0;border-radius:10px;padding:8px 12px;font:inherit;font-size:14px;font-weight:900;cursor:pointer;}' +
  '.ubsum{background:#fff;border-radius:14px;padding:10px 12px;margin:6px 0 12px;color:#0f172a;box-shadow:0 4px 14px rgba(0,0,0,.15);}' +
  '.ubsum .r{display:flex;justify-content:space-between;font-weight:800;font-size:16px;padding:3px 0;}' +
  '.ubsum .r.t{border-top:2px solid #0f172a;margin-top:4px;padding-top:6px;font-size:18px;font-weight:900;}' +
  '.ubsum .r.w{color:#b91c1c;}' +
  '.ubh{color:#fff;font-weight:900;font-size:19px;margin:16px 4px 6px;}' +
  '.ubtbl{background:#fff;border-radius:12px;overflow:hidden;margin:0 0 10px;box-shadow:0 3px 10px rgba(0,0,0,.14);}' +
  '.ubtbl table{width:100%;border-collapse:collapse;color:#0f172a;font-size:12px;table-layout:fixed;}' +
  '.ubtbl td.w{white-space:nowrap;word-break:normal;letter-spacing:-.02em;}' +
  '.ubtbl th{background:#fff2cc;color:#0f172a;font-weight:800;font-size:12px;padding:6px 3px;border-bottom:1px solid #cbd5e1;}' +
  '.ubtbl td{border-bottom:1px solid #e2e8f0;padding:7px 2px;vertical-align:top;font-weight:700;word-break:break-all;}' +
  '.ubtbl td.e{cursor:pointer;}' +
  '.ubtbl tr.pend td{opacity:.5;}' +
  '.ubtbl tr.del td{text-decoration:line-through;}' +
  '.ubtbl tbody tr:nth-child(even) td{background:#d8e4ee;}' +   
  '@media (hover:hover){.ubtbl tbody tr:hover td{background:#aed8fb;}}' +
  '.ubtbl td.e:active{background:#bfdbfe;}' +
  '.ubtbl td.xc{text-align:center;padding:4px 1px;}' +
  '.ubtbl tfoot td{font-weight:900;font-size:15px;padding:9px 8px;background:#fff2cc;border-top:2px solid #cbd5e1;}' +
  '.ubtbl td.ubnone{padding:14px;text-align:center;color:#64748b;}' +
  '.ubtbl th{text-align:left;}.ubtbl th.c{text-align:center;}.ubtbl th.r{text-align:right;}' +
  '.ubx{background:#fee2e2;color:#b91c1c;border:0;border-radius:8px;width:28px;height:28px;font:inherit;font-weight:900;font-size:17px;line-height:1;cursor:pointer;}' +
  '.ubpick input,.ubpick textarea{display:block;width:100%;box-sizing:border-box;border:2px solid #cbd5e1;border-radius:10px;padding:10px;font:inherit;font-size:18px;color:#0f172a;margin:4px 0 10px;}' +
  '.ubpick .go{display:block;width:100%;background:#16a34a;color:#fff;border:0;border-radius:10px;padding:14px;font:inherit;font-size:17px;font-weight:900;cursor:pointer;}' +
  '.ubtbl td.n{text-align:right;white-space:nowrap;}' +
  '.ubtbl td.d{white-space:pre-wrap;font-weight:600;}' +
  '.ubtbl td.p{text-align:center;font-weight:800;font-size:12px;}' +
  '.ubtbl td.p.np{background:#ffd60a;color:#9a3412;}' +
  '.ubsp table{table-layout:auto;font-size:14px;}' +
  '.ubsp th{font-size:13px;font-weight:900;padding:8px 5px;white-space:nowrap;}' +
  '.ubsp td{padding:9px 5px;vertical-align:middle;word-break:normal;}' +
  '.ubsp td.d{font-weight:700;white-space:pre-wrap;word-break:break-all;}' +
  '.ubsp td.p{font-size:13px;}' +
  '.ubsp .no{display:block;font-weight:900;font-size:15px;}' +
  '.ubsp .nm{display:block;min-height:1.3em;cursor:pointer;}' +
  '.ubsp .nmw{white-space:nowrap;}' +
  '.ubsp .sub{display:block;color:#64748b;font-size:11px;font-weight:700;min-height:1.2em;}' +
  '.ubsp span.e:active{background:#bfdbfe;}' +
  '.ubsp .ubvb{font-size:12px;padding:5px 7px;}' +
  '.ubsp tfoot td{font-size:15px;padding:9px 5px;}' +   
  '.ubmask{position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px;}' +
  '.ubpick{background:#fff;border-radius:16px;padding:16px;width:100%;max-width:420px;color:#0f172a;box-shadow:0 8px 24px rgba(0,0,0,.3);}' +
  '.ubpick .h{font-weight:900;font-size:18px;margin-bottom:4px;}' +
  '.ubpick .s{font-weight:700;font-size:14px;color:#475569;margin-bottom:12px;white-space:pre-wrap;}' +
  '.ubpick .ubpay button{padding:16px 2px;font-size:16px;}' +
  '.ubpick .x{display:block;width:100%;margin-top:12px;background:#f1f5f9;border:0;border-radius:10px;padding:12px;font:inherit;font-size:16px;font-weight:800;color:#0f172a;cursor:pointer;}' +
  '.ubpay{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;}' +
  '.ubpay button{border:2px solid #cbd5e1;background:#f8fafc;color:#0f172a;border-radius:10px;padding:10px 2px;font:inherit;font-size:14px;font-weight:900;cursor:pointer;}' +
  '.ubpay button.on{background:#f59e0b;border-color:#b45309;color:#0f172a;box-shadow:0 0 0 2px #fff inset;}' +
  '.ubpay button.on::before{content:"✓ ";}' +
  '.ubpay.ubpay2{grid-template-columns:repeat(2,1fr);}' +
  '.ubquick{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 8px;}' +
  '.ubquick button.on{border-color:#2563eb;background:#dbeafe;color:#1e3a8a;}' +
  '.ubquick button{border:2px solid #cbd5e1;background:#f8fafc;color:#0f172a;border-radius:10px;padding:12px 2px;font:inherit;font-size:14px;font-weight:900;cursor:pointer;line-height:1.25;word-break:keep-all;}' +
  '.ubcnt{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:9000;align-items:center;justify-content:center;padding:16px;}' +
  '.ubcntbox{background:#fff;border-radius:16px;padding:18px 16px;width:100%;max-width:360px;color:#0f172a;}' +
  '.ubcntttl{font-size:19px;font-weight:900;text-align:center;margin-bottom:10px;word-break:keep-all;}' +
  '.ubcntlb{font-size:19px;font-weight:900;margin:14px 0 8px;padding:8px 12px;border-radius:10px;word-break:keep-all;}' +
  '.ubcntlb.sl{background:#dbeafe;color:#1d4ed8;border-left:6px solid #1d4ed8;}' +
  '.ubcntlb.gf{background:#fce7f3;color:#be185d;border-left:6px solid #db2777;}' +
  '.ubcntrow{display:flex;align-items:center;justify-content:space-between;gap:10px;}' +
  '.ubcntrow button{width:64px;height:52px;border-radius:12px;border:2px solid #cbd5e1;background:#f8fafc;font:inherit;font-size:26px;font-weight:900;cursor:pointer;}' +
  '.ubcntrow b{flex:1;text-align:center;font-size:26px;white-space:nowrap;}' +
  '.ubcntrow b.sl{color:#1d4ed8;}.ubcntrow b.gf{color:#be185d;}' + NO31GKCSS_ +
  '.ubpk{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;margin:8px 0;padding:12px;border:2px solid #cbd5e1;border-radius:14px;background:#f8fafc;color:#0f172a;font:inherit;font-size:19px;font-weight:900;text-align:left;cursor:pointer;}' +
  '.ubpk .ck{flex:0 0 28px;height:28px;border-radius:8px;border:3px solid #94a3b8;display:flex;align-items:center;justify-content:center;font-size:19px;color:#fff;box-sizing:border-box;}' +
  '.ubpk small{display:block;font-size:13px;font-weight:700;color:#475569;}' +
  '.ubpk.on{background:#16a34a;color:#fff;border-color:#15803d;}.ubpk.on .ck{background:#fff;border-color:#fff;color:#16a34a;}.ubpk.on small{color:#dcfce7;}' +
  '.ubpknote{text-align:center;font-size:15px;font-weight:800;color:#475569;margin:-4px 0 6px;}' +
  '.ubsctot{text-align:center;font-size:17px;font-weight:900;margin:12px 0 4px;}' +
  '.ubfwnote{font-size:14px;font-weight:700;color:#475569;margin:2px 2px 8px;word-break:keep-all;}.ubfwnote:empty{display:none;}' +
  '#ubFwRefList{max-height:56vh;overflow-y:auto;}' +
  '.ubrfsub{text-align:center;font-size:14px;font-weight:800;color:#475569;margin:-4px 0 8px;word-break:keep-all;overflow-wrap:anywhere;}' +
  '.ubrf{display:block;width:100%;box-sizing:border-box;margin:8px 0;padding:10px 12px;border:2px solid #cbd5e1;border-radius:14px;background:#f8fafc;color:#0f172a;font:inherit;text-align:left;cursor:pointer;}' +
  '.ubrf .l1{display:flex;justify-content:space-between;gap:8px;font-size:18px;font-weight:900;word-break:keep-all;overflow-wrap:anywhere;}.ubrf .l1 span:last-child{white-space:nowrap;}' +
  '.ubrf .l2{font-size:14px;font-weight:700;color:#475569;margin-top:2px;word-break:keep-all;overflow-wrap:anywhere;}' +
  '.ubrf .tg{display:inline-block;font-size:13px;font-weight:900;padding:1px 8px;border-radius:999px;margin-left:4px;white-space:nowrap;}' +
  '.ubrf .tg.iv{background:#dbeafe;color:#1d4ed8;}.ubrf .tg.no{background:#fef3c7;color:#92400e;}.ubrf .tg.vd{background:#e2e8f0;color:#475569;}' +
  '.ubrf.done{background:#f1f5f9;border-style:dashed;}' +
  '.ubrf.none{text-align:center;font-size:16px;font-weight:800;color:#475569;border-style:dashed;}' +
  '.ubfwconf b.warn{color:#b91c1c;}' +
  '.ubfwnote .ubfwex{display:block;color:#b45309;}' +
  '.ubfwta{min-height:96px;resize:vertical;font-size:17px;font-weight:700;}' +
  '.ubfwin{width:100%;box-sizing:border-box;font:inherit;font-size:19px;font-weight:800;padding:12px;border:2px solid #94a3b8;border-radius:10px;}' +
  '.ubfwsign{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;}' +
  '.ubfwsign button,.ubfwpad button{border:2px solid #cbd5e1;background:#f8fafc;border-radius:10px;font:inherit;font-weight:900;cursor:pointer;color:#0f172a;}' +
  '.ubfwsign button{padding:10px 2px;font-size:15px;}.ubfwsign button.on{background:#1d4ed8;border-color:#1d4ed8;color:#fff;}' +
  '.ubfwamt{text-align:center;font-size:30px;font-weight:900;padding:6px 0 10px;}' +
  '.ubfwpad{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;}.ubfwpad button{padding:12px 0;font-size:22px;}' +
  '.ubfwpad button[data-n="clr"]{font-size:15px;}' +
  '.ubfwpaybtn{display:grid;grid-template-columns:1fr 1fr;gap:10px;}' +
  '.ubfwpaybtn button{padding:22px 4px;border:2px solid #cbd5e1;background:#f8fafc;border-radius:12px;font:inherit;font-size:20px;font-weight:900;cursor:pointer;color:#0f172a;}' +
  '.ubfwconf div{display:flex;gap:10px;padding:8px 2px;border-bottom:1px solid #e2e8f0;font-size:16px;}' +
  '.ubfwconf span{flex:0 0 72px;color:#64748b;font-weight:700;}.ubfwconf b{flex:1;word-break:break-all;}' +
  '.ubcntok{display:block;width:100%;margin-top:16px;padding:14px;border:0;border-radius:12px;background:#16a34a;color:#fff;font:inherit;font-size:18px;font-weight:900;cursor:pointer;}' +
  '.ubcntno{display:block;width:100%;margin-top:8px;padding:10px;border:0;background:none;color:#475569;font:inherit;font-size:15px;font-weight:700;cursor:pointer;}' +
  '.ubothhint{color:#fff;font-size:13px;font-weight:700;margin:4px 2px 0;line-height:1.4;word-break:keep-all;}' +
  '.ubtrf{display:inline-block;margin-right:6px;padding:1px 6px;border-radius:6px;background:#dbeafe;color:#1d4ed8;font-size:12px;font-weight:900;vertical-align:1px;}' +
  '.ubtrnote{font-size:12px;font-weight:700;color:#1d4ed8;white-space:nowrap;}' +
  '.ubexh{color:#fff;font-size:17px;font-weight:900;margin:18px 2px 6px;word-break:keep-all;}' +
  '.ubdel{display:block;margin:8px 0 0 auto;background:none;border:0;color:#b91c1c;font:inherit;font-size:14px;font-weight:800;cursor:pointer;text-decoration:underline;}' +
  '.ubnone{color:#eaf6fb;font-weight:800;font-size:17px;text-align:center;margin:14px 0;}' +
  '.ubmenu{display:grid;grid-template-columns:1fr;gap:10px;margin:14px 0;}' +
  '.ubmenu button{background:#fff;color:#0f172a;border:0;border-radius:14px;padding:34px 10px;font:inherit;font-size:26px;font-weight:900;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,.15);}' +
  '.ubmenu .ubem{font-size:1.35em;padding:0 2px;}' +
  '.ubmenu .ubem.ari{color:#0369a1;}' +
  '.ubmenu .ubem.nashi{color:#dc2626;}' +
  '.ubf label{display:block;color:#fff;font-weight:800;font-size:16px;margin:10px 4px 4px;}' +
  '.ubf input{display:block;width:100%;box-sizing:border-box;border:0;border-radius:12px;padding:12px;font:inherit;font-size:19px;color:#0f172a;box-shadow:0 3px 8px rgba(0,0,0,.12);}' +
  '.ubf input.sel{outline:4px solid #fde047;}' +
  '.ubnamerow{display:flex;align-items:center;gap:8px;}.ubnamerow input{flex:1 1 auto;min-width:0;}' +
  '.ubnf{margin:6px 0 0;background:#fee2e2;color:#b91c1c;border-radius:10px;padding:8px 12px;font-weight:900;font-size:15px;}' +
  '.ubpn{margin:6px 0 0;background:#e0f2fe;color:#0c4a6e;border-radius:10px;padding:8px 12px;font-weight:900;font-size:15px;}' +
  '.ubcoin{display:grid;grid-template-columns:1fr;gap:8px;margin-top:18px;}' +   
  '.ubcell{display:flex;align-items:center;gap:12px;}' +
  '.ubcell .lab{color:#fff;font-weight:900;font-size:22px;margin:0;flex:0 0 7.2em;}' +
  '#ubCoins .ubcell .ubbox{flex:1 1 auto;min-height:44px;font-size:20px;padding:6px 14px;justify-content:flex-end;}' +
  '.ubcell .ubbox{justify-content:center;}' +
  '#ubCoins .ubkp{margin-top:-4px;}' +
  '.ubkphint{color:#fff;font-weight:800;font-size:15px;line-height:1.45;text-align:center;margin:8px 0 0;white-space:pre-line;}' +
  '.szpc .ubf .expad::before{display:none;}' +
  '#ubCoins .ubchint{color:#fff;font-weight:800;font-size:15px;line-height:1.45;text-align:center;margin:-4px 0 -2px;white-space:pre-line;}' +   
  '#ubCoins .ubcok{display:block;width:100%;min-height:36px;margin-top:6px;padding:0 8px;font-size:15px;}' +
  '#ubCoins .ubcell .ubnumrow{flex:1 1 auto;min-width:0;}' +
  '.szpc #ubCoins .expad::before{display:none;}' +
  '.szpc #ubCoins .ubkp{margin:0;}' +
  '#ubCoins .ubcokw{display:block;width:100%;min-height:54px;margin:-4px 0 4px;}' +
  '.uboth{background:#fff;border-radius:14px;overflow:hidden;margin:4px 0 10px;color:#0f172a;}' +
  '.uboth .r{display:flex;justify-content:space-between;padding:9px 12px;border-top:1px solid #e2e8f0;font-weight:800;font-size:16px;}' +
  '.uboth .r:first-child{border-top:0;}' +
  '.ubmenu .ubem.void{color:#7c2d12;}' +
  '.ubvb{background:#dc2626;color:#fff;border:0;border-radius:8px;padding:6px 8px;font:inherit;font-size:13px;font-weight:900;cursor:pointer;white-space:nowrap;}' +
  '.ubvs{font-size:12px;font-weight:900;color:#64748b;white-space:nowrap;}' +
  '.ubtbl tr.vd td{color:#94a3b8;}' +
  '.ubpick .ubrsn{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:4px 0 12px;}' +
  '.ubpick .ubrsn button{border:2px solid #cbd5e1;background:#f8fafc;color:#0f172a;border-radius:10px;padding:14px 4px;font:inherit;font-size:16px;font-weight:900;cursor:pointer;}' +
  '.ubpick .ubvoidq{white-space:nowrap;color:#1f2937;font-size:min(26px,calc((100vw - 64px) / 13.7));margin:6px 0 14px;}' +
  '.ubpick .ubrsn1{grid-template-columns:1fr 1fr;gap:10px;margin:0 0 14px;}' +
  '.ubpick .ubrsn1 button{min-height:96px;padding:12px 6px;font-size:20px;line-height:1.35;color:#fff;background:linear-gradient(180deg,#34b36a,#1f8f4e);border:none;border-bottom:4px solid #166b3a;border-radius:14px;box-shadow:0 3px 8px rgba(0,0,0,.22);}' +
  '.ubpick .ubrsn1 button:active{transform:translateY(2px);border-bottom-width:2px;box-shadow:0 1px 3px rgba(0,0,0,.2);}' +
  '.ubpick .ubrsn button.on{background:#2C7A99;border-color:#2C7A99;color:#fff;}' +   
  '.ubpick .go.red{background:#dc2626;}' +
  '.ubmenu .ubem.auth{color:#15803d;}' +
  '.ubac{background:#fff;border-radius:14px;padding:12px;margin:0 0 10px;color:#0f172a;box-shadow:0 3px 10px rgba(0,0,0,.14);}' +
  '.ubac .t1{font-weight:900;font-size:16px;}' +
  '.ubac .t2{font-weight:700;font-size:14px;color:#475569;margin:4px 0 8px;white-space:pre-wrap;}' +
  '.ubac .ck{font-weight:800;font-size:14px;margin:2px 0;}' +
  '.ubac .ck.ng{color:#b91c1c;}' +
  '.ubac .go{display:block;width:100%;margin-top:10px;background:#dc2626;color:#fff;border:0;border-radius:10px;padding:13px;font:inherit;font-size:16px;font-weight:900;cursor:pointer;}' +
  '.ubac.pend{opacity:.5;}' +
  '.ubdonebtn{display:flex;justify-content:space-between;align-items:center;width:100%;box-sizing:border-box;margin:18px 0 8px;padding:12px 16px;' +
    'background:transparent;color:#fff;border:2px solid rgba(255,255,255,.75);border-radius:12px;font:inherit;font-size:16px;font-weight:900;cursor:pointer;}' +
  '.ubac .t1{font-size:18px;}.ubac .t2{font-size:16px;}.ubac .ck{font-size:16px;}';
var UBPAYCSS_ =
  '.ubpspc{display:grid;grid-template-columns:1fr;gap:6px;margin:8px 0 10px;}' +
  '.ubpspc button{background:transparent;color:#fff;border:2px solid rgba(255,255,255,.8);border-radius:12px;padding:10px 4px;font:inherit;font-size:15px;font-weight:900;cursor:pointer;}' +
  '.ubpc{cursor:pointer;}' +
  '.ubpch{display:flex;justify-content:space-between;align-items:center;gap:8px;}' +
  '.ubpcs{display:flex;justify-content:space-between;align-items:baseline;color:#475569;font-weight:700;margin-top:4px;}' +
  '.ubpamt{font-size:22px;font-weight:900;color:#0f172a;}' +
  '.ubpbd{font-size:13px;font-weight:900;border-radius:999px;padding:3px 10px;white-space:nowrap;}' +
  '.ubpbd.unpaid{background:#fef3c7;color:#92400e;}.ubpbd.paid{background:#dcfce7;color:#166534;}.ubpbd.done{background:#e2e8f0;color:#334155;}' +
  '.ubpwho{display:flex;justify-content:space-between;align-items:center;background:#fff;border-radius:14px;padding:12px;margin:6px 0 8px;}' +
  '.ubpnm{font-size:20px;font-weight:900;color:#0f172a;}.ubpnum{font-size:14px;font-weight:700;color:#475569;}' +
  '.ubpnote{background:#fef3c7;color:#92400e;border-radius:10px;padding:8px 10px;font-weight:800;font-size:14px;margin:6px 0;}' +
  '.ubplist{background:#fff;border-radius:14px;overflow:hidden;}' +
  '.ubpl{display:flex;align-items:center;gap:10px;padding:12px;border-top:1px solid #e2e8f0;color:#94a3b8;}' +
  '.ubpl:first-child{border-top:0;}.ubpl.on{color:#0f172a;}' +
  '.ubpck{flex:0 0 34px;height:34px;border-radius:8px;border:2px solid #94a3b8;background:#fff;color:#fff;font-size:20px;font-weight:900;cursor:pointer;}' +
  '.ubpl.on .ubpck{background:#2C7A99;border-color:#2C7A99;}' +
  '.ubplt{flex:1;min-width:0;cursor:pointer;font-weight:800;font-size:17px;}' +
  '.ubplt .tm{margin-left:8px;font-size:13px;background:#e0f2fe;color:#075985;border-radius:999px;padding:2px 8px;}' +
  '.ubplt .dc{display:block;font-size:12px;color:#b45309;}' +
  '.ubpla{font-weight:900;font-size:18px;cursor:pointer;white-space:nowrap;}.ubpla .nf{color:#b91c1c;font-size:14px;}' +
  '.ubpadds{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0;}' +
  '.ubpadds button{flex:1 1 auto;background:transparent;color:#fff;border:2px dashed rgba(255,255,255,.8);border-radius:12px;padding:10px;font:inherit;font-size:15px;font-weight:900;cursor:pointer;}' +
  '.ubptot{color:#fff;font-size:28px;font-weight:900;text-align:right;margin:8px 4px;}' +
  '.ubpbuy{display:block;width:100%;margin:10px 0 0;padding:10px;background:transparent;color:#fff;border:2px solid rgba(255,255,255,.5);border-radius:12px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;}' +
  '.ubpbuy.on{background:#fff;color:#0f172a;}' +
  '.ubpseg{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0;}' +
  '.ubpseg button{flex:1 1 0;border:2px solid #cbd5e1;background:#f8fafc;color:#0f172a;border-radius:10px;padding:10px 4px;font:inherit;font-size:14px;font-weight:900;cursor:pointer;}' +
  '.ubpseg button.on{background:#2C7A99;border-color:#2C7A99;color:#fff;}' +
  '.ubwal{background:#fce7f3;border:3px solid #f472b6;border-radius:18px;padding:14px 12px;text-align:center;margin:6px 0 12px;box-shadow:0 4px 12px rgba(0,0,0,.15);}' +
  '.ubwal .l{color:#9d174d;font-weight:900;font-size:16px;}' +
  '.ubmenu button.ubwalgo{padding:22px 10px;}' +
  '.ubmenu .ubwalsub{display:block;margin-top:6px;color:#be185d;font-size:18px;font-weight:900;}' +
  '.ubpastbar{display:flex;gap:8px;align-items:stretch;margin:6px 0 4px;}' +
  '.ubpastbar input{flex:1 1 auto;min-width:0;border:0;border-radius:12px;padding:12px;font:inherit;font-size:18px;color:#0f172a;box-shadow:0 3px 8px rgba(0,0,0,.12);}' +
  '.ubpastbar .ubadd{padding:0 22px;font-size:17px;}' +
  '.ubpastmsg{color:#fde047;font-weight:900;font-size:16px;margin:8px 4px;}' +
  '#ubPast .ubf{display:grid;grid-template-columns:1fr 1fr;column-gap:10px;align-items:end;}' +
  '#ubPast .ubf>:nth-child(1){grid-column:1;grid-row:1;}#ubPast .ubf>:nth-child(2){grid-column:1;grid-row:2;}' +
  '#ubPast .ubf>:nth-child(3){grid-column:2;grid-row:1;}#ubPast .ubf>:nth-child(4){grid-column:2;grid-row:2;}' +
  '#ubPast .ubf>:nth-child(5){grid-column:1 / span 2;grid-row:3;}' +
  '#ubPast .ubf:has(> [data-fh])>*{grid-column:1 / span 2 !important;}' +
  '.ubpastmsg:empty{display:none;}' +
  '.ubpick{background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 4px 14px rgba(0,0,0,.25);max-height:62vh;overflow-y:auto;}' +
  '.ubpick button{display:flex;width:100%;justify-content:space-between;align-items:center;gap:10px;border:0;border-bottom:1px solid #e2e8f0;' +
    'background:#fff;padding:13px 16px;font-size:17px;font-weight:900;color:#0f172a;text-align:left;cursor:pointer;font-family:inherit;}' +
  '.ubpick button:last-child{border-bottom:0;}.ubpick button:hover,.ubpick button:active{background:#e0f2fe;}' +
  '.ubpick button small{color:#64748b;font-size:14px;font-weight:800;white-space:nowrap;}' +
  '#ubPastList td.p small{display:block;color:#64748b;font-size:11px;font-weight:700;white-space:nowrap;}' +
  '.ubmenu .ubwalsub:empty{display:none;}' +
  '.ubwal .v{color:#be185d;font-weight:900;font-size:44px;line-height:1.25;}' +
  '.ubwalbtn{display:flex;gap:10px;margin:0 0 4px;}' +
  '.ubwalbtn button{flex:1 1 0;border:0;border-radius:14px;padding:16px 4px;font:inherit;font-size:21px;font-weight:900;color:#fff;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,.18);}' +
  '.ubwalbtn .in{background:#16a34a;}.ubwalbtn .out{background:#dc2626;}' +
  '.ubwalday,.ubwalauto{background:#fff;border-radius:12px;padding:12px;font-size:19px;font-weight:800;color:#0f172a;box-shadow:0 3px 8px rgba(0,0,0,.12);}' +
  '.ubwalauto small{color:#64748b;font-size:13px;font-weight:700;}' +
  '#ubWalPick{display:grid;grid-template-columns:1fr 1fr;gap:8px;}#ubWalPick button{padding:14px 4px;font-size:17px;}' +
  '#ubWalList td.in{color:#15803d;}#ubWalList td.out{color:#b91c1c;}' +
  '.ubchips{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px;}' +
  '.ubchip{background:#fff;color:#0f172a;border:2px solid #cbd5e1;border-radius:999px;padding:8px 12px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;}' +
  '.ubplt .tm.cy{cursor:pointer;border:1.5px solid #7dd3fc;}' +
  '.ubpfree{display:block;width:100%;box-sizing:border-box;border:2px solid #cbd5e1;border-radius:10px;padding:10px;font:inherit;font-size:17px;margin:4px 0 8px;}' +
  '.ubpick{max-height:88vh;overflow-y:auto;}' +
  '.ubpbd.cert{background:#ede9fe;color:#5b21b6;}.ubpnote.cert{background:#ede9fe;color:#4c1d95;}' +
  '#ubPFpay button.on{background:#fde047;border-color:#fde047;color:#0f172a;}';
function uriageBookScript_(C) {
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function yen(n) { return (n == null || n === '') ? '―' : Number(n).toLocaleString('ja-JP') + '元'; }
  function popup(msg, o) { if (typeof szPopup_ === 'function') szPopup_(msg, o); else alert(msg); }
  var PAYS = ['現金', 'LINE PAY', '街口支付', '振込'];
  var SECS = ['ubMenu', 'ubInv', 'ubNoInv', 'ubAdd', 'ubOther', 'ubCoins', 'ubVoid', 'ubAuth', 'ubPay', 'ubPayF', 'ubPayR', 'ubSheet', 'ubWallet', 'ubWalF', 'ubPast'];
  function show(id) { for (var i = 0; i < SECS.length; i++) $(SECS[i]).style.display = (SECS[i] === id) ? '' : 'none'; window.scrollTo(0, 0);
    document.body.classList.toggle('ubwide', id === 'ubSheet'); if (id === 'ubMenu') setTimeout(ubFitMenu_, 0); }
  function ubFitMenu_() {
    var m = document.querySelector('#ubMenu .ubmenu'); if (!m || $('ubMenu').style.display === 'none') return;
    var bs = [].filter.call(m.querySelectorAll('button'), function (b) { return b.style.display !== 'none'; });
    if (!bs.length) return;
    var top = m.getBoundingClientRect().top + (window.scrollY || 0), gap = 10;
    var h = Math.floor((window.innerHeight - top - 18 - gap * (bs.length - 1)) / bs.length);
    h = Math.max(56, Math.min(110, h));
    bs.forEach(function (b) { b.style.height = h + 'px'; b.style.paddingTop = '0'; b.style.paddingBottom = '0'; });
  }
  window.addEventListener('resize', ubFitMenu_);   
  var D = null, busy = false, loading = false;
  var WAITFRESH = true, STALE = null, LOADFAIL = false;
  var PEND = [];          
  function pendAll() { return PEND.concat(ubPendList_()); }
  function rk(x) { return x.no ? 'n:' + x.no : 'x:' + (x.num || '') + '|' + (x.amount == null ? '' : x.amount); }
  function ok(y) { return 'o:' + (y.label || '') + '|' + (y.amount == null ? '' : y.amount); }
  function applyPend() {
    if (!D || !D.rows) return;
    for (var i2 = 0; i2 < PEND.length; i2++) {
      var g = PEND[i2]; if (g.action !== 'oedit' && g.action !== 'odelete') continue;
      for (var j2 = 0; j2 < (D.others || []).length; j2++) {
        var y = D.others[j2]; if (ok(y) !== g._k) continue;
        y._pend = true;
        if (g.action === 'odelete') y._del = true;
        else if (g.col === 'J') y.label = g.value;
        else { var n2 = parseInt(String(g.value).replace(/[^\d\-]/g, ''), 10); if (!isNaN(n2)) y.amount = n2; }
      }
    }
    for (var i3 = 0; i3 < PEND.length; i3++) {
      var g3 = PEND[i3]; if (g3.action !== 'void') continue;
      for (var j3 = 0; j3 < D.rows.length; j3++) if (String(D.rows[j3].no || '').replace(/^0+/, '') === String(g3.no).replace(/^0+/, '')) { D.rows[j3]._pend = true; D.rows[j3]._del = true; }
      for (var k3 = 0; k3 < (D.invs || []).length; k3++) if (D.invs[k3].no === g3.no) D.invs[k3]._pend = true;
    }
    for (var i = 0; i < PEND.length; i++) {
      var f = PEND[i];
      for (var j = 0; j < D.rows.length; j++) {
        var x = D.rows[j]; if (rk(x) !== f._k) continue;
        x._pend = true;
        if (f.action === 'pay') x.pay = f.value;
        else if (f.action === 'delete') x._del = true;
        else if (f.action === 'edit') {
          if (f.col === 'B') { x.num = String(f.value).toUpperCase(); if (f.name) x.name = f.name; }
          else if (f.col === 'C') x.name = f.value;
          else if (f.col === 'E') x.detail = f.value;
          else if (f.col === 'F') { var n = parseInt(String(f.value).replace(/[^\d\-]/g, ''), 10); if (!isNaN(n)) x.amount = n; }
        }
      }
    }
  }
  function setWhen(t) { $('ubWhen').textContent = t; $('ubWhen2').textContent = t; $('ubWhen3').textContent = t; $('ubWhen4').textContent = t; }
  function jsonp(p, cb) {
    var n = '__ubk' + Date.now() + Math.floor(Math.random() * 1000);
    window[n] = function (r) { try { delete window[n]; } catch (e) {} cb(r); };
    var q = 'callback=' + n; for (var k in p) q += '&' + k + '=' + encodeURIComponent(p[k]);
    var s = document.createElement('script'); s.src = C.exec + '?' + q + '&cb=' + Date.now();
    s.onerror = function () { cb({ ok: false, error: '通信エラーです' }); }; document.body.appendChild(s);
  }

  function draw() {
    if (!D || !D.rows) { $('ubList').innerHTML = '<div class="ubnone">読み込み中です…</div>'; return; }
    $('ubTest').style.display = (D.mode === 'テスト') ? '' : 'none';
    $('ubRO').style.display = D.readonly ? '' : 'none';
    if (!loading) setWhen(D.tab + '　' + String(D.at || '').slice(11, 16) + ' 時点' + (LOADFAIL ? '（最新を読み込めませんでした）' : ''));   
    var L = '';
    var SP = !(typeof SZ_PCKEYS_ !== 'undefined' && SZ_PCKEYS_ && SZ_PCKEYS_.pc);
    if (!D.rows.length) L = '<div class="ubnone">まだ売上の行がありません</div>';
    else if (SP) {
      var cnt = 0, tot = 0;
      L = '<div class="ubtbl ubsp"><table><thead><tr><th>番号</th><th>お客様</th><th>明細</th><th>支払</th><th class="r">合計</th><th></th></tr></thead><tbody>';
      for (var j9 = 0; j9 < D.rows.length; j9++) {
        var x9 = D.rows[j9];
        if (!x9._del) { cnt++; tot += Number(x9.amount) || 0; }
        L += '<tr class="r' + (x9._pend ? ' pend' : '') + (x9._del ? ' del' : '') + '" data-j="' + j9 + '">' +
          '<td class="w"><span class="no">' + esc(x9.no) + '</span><span class="sub">' + esc(x9.time || '') + '</span></td>' +
          '<td class="cu"><span class="e nm" data-c="C">' + ubNameHtml_(x9.name) + '</span><span class="e sub" data-c="B">' + esc(x9.num) + '</span></td>' +
          '<td class="d e" data-c="E">' + esc(x9.detail) + '</td>' +
          '<td class="p e' + (x9.pay ? '' : ' np') + '" data-c="D">' + esc(x9.pay ? ({ '街口支付': '街口', 'LINE PAY': 'LINE' }[x9.pay] || x9.pay) : '未選択') + '</td>' +
          '<td class="n e" data-c="F">' + (x9.amount == null ? '' : Number(x9.amount).toLocaleString('ja-JP')) + '</td>' +
          '<td class="xc">' + (invOf(x9.no) ? '<button type="button" class="ubvb" data-a="del">作廢</button>'
            : '<button type="button" class="ubx" data-a="del" aria-label="削除">×</button>') + '</td></tr>';
      }
      L += '</tbody><tfoot><tr><td colspan="4">合計（' + cnt + '件）</td><td class="n">' + tot.toLocaleString('ja-JP') + '</td><td></td></tr></tfoot></table></div>';
    }
    else {
      L = '<div class="ubtbl"><table><colgroup><col style="width:10%"><col style="width:8%"><col style="width:12%"><col style="width:12%">' +
        '<col style="width:10%"><col><col style="width:12%"><col style="width:12%"><col style="width:12%"></colgroup>' +
        '<thead><tr><th>時刻</th><th>發票<br>下3桁</th><th>顧客<br>番号</th><th>顧客名</th><th class="c">支払<br>方法</th><th>明細</th><th class="r">合計</th><th class="r">総計</th><th class="c">作廢</th></tr></thead><tbody>';   
      var run = 0;
      for (var j = 0; j < D.rows.length; j++) {
        var x = D.rows[j];
        if (!x._del) run += Number(x.amount) || 0;
        L += '<tr class="r' + (x._pend ? ' pend' : '') + (x._del ? ' del' : '') + '" data-j="' + j + '"><td class="w">' + esc(x.time || '') + '</td><td class="w">' + esc(x.no) + '</td>' +
          '<td class="w e" data-c="B">' + esc(x.num) + '</td><td class="e" data-c="C">' + esc(x.name) + '</td>' +
          '<td class="p e' + (x.pay ? '' : ' np') + '" data-c="D">' + esc(x.pay ? ({ '街口支付': '街口', 'LINE PAY': 'LINE' }[x.pay] || x.pay) : '未選択') + '</td>' +
          '<td class="d e" data-c="E">' + esc(x.detail) + '</td><td class="n e" data-c="F">' + (x.amount == null ? '' : Number(x.amount).toLocaleString('ja-JP')) + '</td>' +
          '<td class="n">' + (x._del ? '' : run.toLocaleString('ja-JP')) + '</td>' +
          '<td class="xc">' + (invOf(x.no) ? '<button type="button" class="ubvb" data-a="del">作廢</button>'
            : '<button type="button" class="ubx" data-a="del" aria-label="削除">×</button>') + '</td></tr>';
      }
      L += '</tbody></table></div>';
    }
    $('ubList').innerHTML = L;
    var O = D.others || [];
    var o;
    {   
      function oRow(y9, q9, ex) {
        var sp9 = ubSplitLabel_(y9.label);
        var tr9 = y9.amount == null && y9.transfer != null;
        var v9 = tr9 ? Number(y9.transfer) : y9.amount;
        var kd = ubOthKind_(y9.label, v9, y9.vdone);
        return '<tr class="r' + (y9._pend ? ' pend' : '') + (y9._del ? ' del' : '') + (v9 == null || kd === '記録済み' ? ' vd' : '') + '" data-q="' + q9 + '">' +
          '<td class="w">' + esc(y9.time || '') + '</td>' +
          '<td class="cu e" data-c="J" data-p="cu">' + (sp9.num ? '<span class="nm">' + ubNameHtml_(sp9.name) + '</span><span class="sub">' + esc(sp9.num) + '</span>' : '') + '</td>' +
          '<td class="d e" data-c="J" data-p="dt">' + esc(sp9.rest) + '</td>' +
          '<td class="n e" data-c="K">' + (tr9 ? '<span class="ubtrf">振込</span>' : '') +
            (v9 == null ? '' : (ex ? Math.abs(v9) : v9).toLocaleString('ja-JP')) +
            (kd === '記録済み' ? '<div class="ubtrnote">（合計に含めません）</div>' : '') + '</td>' +
          '<td class="xc"><button type="button" class="ubx" data-a="del" aria-label="削除">×</button></td></tr>';
      }
      var on = 0, osum = 0, tsum9 = 0, rsum = 0, en = 0, esum = 0, ob = '', eb = '';
      for (var q9 = 0; q9 < O.length; q9++) {
        var y9 = O[q9];
        if (y9.amount == null && y9.transfer == null && /^\s*(作廢|做廢|作廃)/.test(y9.label || '')) continue;
        var v9 = y9.amount != null ? y9.amount : (y9.transfer != null ? Number(y9.transfer) : null);
        var kd = ubOthKind_(y9.label, v9, y9.vdone);
        if (kd === '経費') {
          eb += oRow(y9, q9, true);
          if (!y9._del) { en++; esum += -v9; }
          continue;
        }
        ob += oRow(y9, q9, false);
        if (!y9._del && kd === '売上') {
          on++; osum += v9;
          if (y9.amount == null) tsum9 += v9;
          if (v9 < 0) rsum += v9;
        }
      }
      var TH = '<div class="ubtbl ubsp"><table><thead><tr><th>時刻</th><th>お客様</th><th>明細</th><th class="r">金額</th><th></th></tr></thead><tbody>';
      o = TH + (ob || '<tr><td colspan="5" class="ubnone">まだ行がありません</td></tr>') +
        '</tbody><tfoot><tr><td colspan="3">合計（' + on + '件）</td><td class="n">' + osum.toLocaleString('ja-JP') +
        (tsum9 ? '<div class="ubtrnote">（うち振込 ' + tsum9.toLocaleString('ja-JP') + '）</div>' : '') +
        (rsum ? '<div class="ubtrnote">（うち返金 ' + rsum.toLocaleString('ja-JP') + '）</div>' : '') + '</td><td></td></tr></tfoot></table></div>';
      if (eb) o += '<div class="ubexh">💸 経費（売上には含めません）</div>' + TH + eb +
        '</tbody><tfoot><tr><td colspan="3">経費の合計（' + en + '件）</td><td class="n">' + esum.toLocaleString('ja-JP') + '</td><td></td></tr></tfoot></table></div>';
      $('ubOthers').innerHTML = o;
    }
    var V = D.invs || [];
    var v = '<div class="ubtbl"><table><colgroup><col style="width:18%"><col style="width:13%"><col style="width:11%"><col style="width:15%"><col><col style="width:17%"></colgroup>' +
      '<thead><tr><th class="c">作廢</th><th>時刻</th><th>發票<br>下3桁</th><th>顧客<br>番号</th><th>顧客名</th><th class="r">合計</th></tr></thead><tbody>';
    if (!V.length) v += '<tr><td colspan="6" class="ubnone">今日打った發票はまだありません</td></tr>';
    for (var w = 0; w < V.length; w++) {
      var z = V[w], done = z.status !== 2 || z.memo;
      v += '<tr class="r' + (done ? ' vd' : '') + (z._pend ? ' pend' : '') + '" data-w="' + w + '">' +
        '<td class="xc">' + (z._pend ? '<span class="ubvs">記録中</span>' : z.status !== 2 ? '<span class="ubvs">作廢済み</span>' : z.memo ? '<span class="ubvs">記録済み</span>'
          : '<button type="button" class="ubvb" data-a="void">作廢</button>') + '</td>' +
        '<td class="w">' + esc(z.time) + '</td><td class="w">' + esc(z.no) + '</td>' +
        '<td class="w">' + esc(z.num) + '</td><td>' + esc(z.name) + '</td><td class="n">' + Number(z.amount || 0).toLocaleString('ja-JP') + '</td></tr>';
    }
    v += '</tbody></table></div>';
    $('ubVoids').innerHTML = v;
    drawPast();
  }
  var PDAY = '';
  function drawPast() {
    var P = (D && D.pinvs) || [], days = [], seen = {};
    for (var i = 0; i < P.length; i++) if (!seen[P[i].day]) { seen[P[i].day] = 1; days.push(P[i].day); }
    if (PDAY && !seen[PDAY]) PDAY = '';
    var md = function (d) { return d.slice(5).replace('-', '/').replace(/^0/, '').replace('/0', '/'); };
    var h = '<div class="ubtop2" style="margin-top:18px"><span class="ubh ubhint">過去の發票を返金した時は、日付を選択してから「返金」を押してください😊</span></div>';
    if (!days.length) h += '<div class="ubnone">返金にできる過去の發票はありません</div>';
    else {
      h += '<div class="ubpdays" style="display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px">';
      for (var j = 0; j < days.length; j++) h += '<button type="button" class="ubsm' + (days[j] === PDAY ? ' on' : '') + '" data-pd="' + esc(days[j]) + '" style="min-width:64px;font-size:16px;padding:8px 10px' + (days[j] === PDAY ? ';background:#2C7A99;color:#fff;border-color:#2C7A99' : '') + '">' + esc(md(days[j])) + '</button>';
      h += '</div>';
    }
    if (PDAY) {
      h += '<div class="ubtbl"><table><colgroup><col style="width:18%"><col style="width:13%"><col style="width:11%"><col style="width:15%"><col><col style="width:17%"></colgroup>' +
        '<thead><tr><th class="c">返金</th><th>時刻</th><th>發票<br>下3桁</th><th>顧客<br>番号</th><th>顧客名</th><th class="r">合計</th></tr></thead><tbody>';
      for (var k = 0; k < P.length; k++) {
        var z = P[k]; if (z.day !== PDAY) continue;
        var pd = pendAll().some(function (f) { return f.action === 'pvoid' && f.number === z.number; });
        h += '<tr class="r' + (pd ? ' vd pend' : '') + '" data-pk="' + k + '">' +
          '<td class="xc">' + (pd ? '<span class="ubvs">記録中</span>' : '<button type="button" class="ubvb" data-a="pvoid">返金</button>') + '</td>' +
          '<td class="w">' + esc(z.time) + '</td><td class="w">' + esc(z.no) + '</td>' +
          '<td class="w">' + esc(z.num) + '</td><td>' + esc(z.name) + '</td><td class="n">' + Number(z.amount || 0).toLocaleString('ja-JP') + '</td></tr>';
      }
      h += '</tbody></table></div>';
    }
    $('ubPVoids').innerHTML = h;
  }
  function openPVoid(z) {
    popup('發票' + z.no + '番（' + md2(z.day) + '・' + (((z.num || '') + ' ' + (z.name || '')).trim() || '番号なし') + '・' + yen(z.amount) + '）を\n返金のため作廢します。\nよろしいでしょうか？😊', {
      icon: '🚫', cancel: true, noLabel: '戻る', yesLabel: '作廢する',
      onYes: function () {
        ask({ action: 'pvoid', number: z.number, no: z.no, reason: '返金' }, '作廢を記録しています');
        drawPast();
      }
    });
  }
  function md2(d) { return String(d || '').slice(5).replace('-', '/').replace(/^0/, '').replace('/0', '/'); }
  function openVoid(z, note) {
    var rsn = '';
    var head = '<div class="h">' + [z.time, '發票番号' + z.no, ((z.num || '') + ' ' + (z.name || '')).trim(), yen(z.amount)].filter(function (q) { return q; }).map(esc).join('　') + '</div>' +
      (note ? '<div class="s">' + esc(note) + '</div>' : '') +
      '<div class="s ubvoidq">作廢の理由を選択してください😊</div>';
    var m = document.createElement('div'); m.className = 'ubmask'; m.id = 'ubMask';
    m.innerHTML = '<div class="ubpick">' + head + '<div class="ubrsn ubrsn1"><button type="button" data-r="打ち間違い">打ち間違い</button><button type="button" data-r="お客様の取り消し">お客様の取り消し</button></div>' +
      '<button type="button" class="x" data-a="close">閉じる</button></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (ev) {
      if (ev.target === m) { closePick(); return; }
      var b = ev.target.closest('button'); if (!b) return;
      var a = b.getAttribute('data-a');
      if (a === 'close') { closePick(); return; }
      if (!b.getAttribute('data-r')) return;
      rsn = b.getAttribute('data-r');
      closePick();
      popup('發票' + z.no + '番（' + (((z.num || '') + ' ' + (z.name || '')).trim() || '番号なし') + '・' + yen(z.amount) + '）を\n「' + rsn + '」で作廢します。\nよろしいでしょうか？😊', {
        icon: '🚫', cancel: true, noLabel: '戻る', yesLabel: '作廢する',
        onYes: function () {
          ask({ action: 'void', no: z.no, number: z.number, amount: z.amount, reason: rsn, _k: 'v:' + z.no }, '作廢を記録しています');
        },
        onNo: function () { openVoid(z, note); }      
      });
    });
  }
  function invOf(no) {
    var k = String(no || '').replace(/^0+/, ''); if (!k || !D) return null;
    var V = D.invs || [];
    for (var i = 0; i < V.length; i++) if (V[i].no.replace(/^0+/, '') === k && V[i].status === 2 && !V[i].memo) return V[i];
    return null;
  }
  function staleWhen() {
    if (loading && D && D.rows) setWhen(D.tab + '　' + String(D.at || '').slice(11, 16) + ' 時点・最新を読んでいます…');
  }
  function fetchData(after) {
    jsonp({ action: 'data', name: 'uriagebook.json' }, function (p) {
      if (WAITFRESH) {
        if (p && p.rows && !(D && D.rows)) { STALE = p; D = p; applyPend(); draw(); staleWhen(); if (typeof CP !== 'undefined' && !coinTouched) fillCoins(); else try { coinBtns(); } catch (e) {} }
        if (after) after(p); return;
      }
      var older = p && D && p.tab === D.tab && String(p.at || '') < String(D.at || '');
      if (p && p.rows && !older) { D = p; applyPend(); draw(); if (typeof CP !== 'undefined' && !coinTouched) fillCoins(); else try { coinBtns(); } catch (e) {} }
      if (after) after(p);
    });
  }

  function ask(fields, title, onOk, quiet) {
    var lq = quiet && fields.action !== 'voidlist', OB = null;
    if (!quiet && D && D.readonly && fields.action !== 'voidsend') {
      popup('今は本番の売上表の表示のみです。修正は売上表に直接入力してください🙇');
      return;
    }
    if (lq) {
      if (loading) { if (fields.voids) VOIDS_INFLIGHT = false; return; }
      loading = true; setWhen('最新の売上表を読んでいます…'); staleWhen();
    } else if (!quiet) {
      OB = SZOUTBOX_.add('uriagebook', 'uriagebook', fields, title);
      PEND.push(fields); applyPend(); draw();
      popup('バックグラウンドで書き込みします。しばらく時間がかかります。', { icon: '📝' });
      if (onOk) onOk();
    }
    function settle() {
      if (quiet) { if (lq) loading = false; return; }
      var i = PEND.indexOf(fields); if (i >= 0) PEND.splice(i, 1);
    }
    function fail(msg) {
      if (lq && tries < 2 && !msg) { tries++; try { console.warn('売上帳簿の読み直しを頼み直します', tries, msg || ''); } catch (e) {} setTimeout(go, 3000); return; }
      settle();
      if (lq) { WAITFRESH = false; LOADFAIL = true; }   
      if (fields.voids) { VOIDS_INFLIGHT = false; if (AUTHWAIT) reloadAuth(); }
      if (fields.action === 'voidlist') authFailed();
      if (fields.action === 'voidsend') { ubVsSet_(fields.number, false); drawAuth(); }   
      if (!quiet) popup(msg || 'スプレッドシートの売上帳簿への書き込みが失敗しました。りゅうさんに連絡してください🙇');
      fetchData();
    }
    var devAct = fields.action === 'voidlist' || fields.action === 'voidsend' || !!fields.voids || fields.action === 'walletadd';
    void devAct;
    var tries = 0, sendTries = 0;
    go();
    function go() {
    devKey(function (ex) {
    for (var ek in ex) fields[ek] = ex[ek];
    jsonp({ action: 'submit', key: C.key, op: 'uriagebook', who: window.__SZ_WHO_ || '', role: window.__SZ_ROLE_ || '',
            device: window.__SZ_DEVICE_ || '', fields: JSON.stringify(fields) }, function (r) {
      if (!quiet && (!r || !r.ok || !r.id)) {
        var er = String((r && r.error) || ''), busyR = /集中/.test(er), netR = !r || /通信/.test(er);
        var same = { coins: 1, pay: 1, edit: 1, oedit: 1 }[fields.action] || !!OB;   
        if (sendTries < 2 && (busyR || (netR && same))) { sendTries++; setTimeout(go, busyR ? 8000 : 3000); return; }
        if (OB) { SZOUTBOX_.unsent(OB.id, fields); settle(); draw(); popup('通信が切れたため、まだ届いていません。入力は残してあるので、自動で送り直します。少し待っててくださいね🥺'); return; }
        if (busyR) { fail(er); return; }
        if (netR) { fail('通信が切れて、売上帳簿への依頼を送れませんでした。' + (same ? 'もう一度押してください🙇' : '売上表に入っていないか確認してから、もう一度押してください🙇')); return; }
        fail(''); return;
      }
      if (!r || !r.ok || !r.id) { fail(''); return; }
      if (!quiet) {
        fields.__id = r.id;
        if (OB) SZOUTBOX_.sent(OB.id, r.id, fields);
        ubPendAdd_({ id: r.id, at: Date.now(), row: fields.row || 0, action: fields.action, number: fields.number || '' });
        return;
      }
      var n = 0, max = (typeof LIMITS !== 'undefined') ? LIMITS.tries('uriagebook', 1000) : 300;
      (function poll() {
        n++;
        if (n > max) { fail(''); return; }
        jsonp({ action: 'status', key: C.key, id: r.id }, function (s) {
          if (!s || !s.ok || s.status === 'pending' || s.status === 'running' || s.status === 'queued' || s.status === '') { setTimeout(poll, 1000); return; }
          if (s.status !== 'done') { fail(s.result || ''); return; }
          settle();
          if (lq) { WAITFRESH = false; LOADFAIL = false; }   
          if (fields.voids) {
            VOIDS_INFLIGHT = false;
            if (AUTHWAIT) fetchAuth(false, function () { if (authAgeMin() > 5) reloadAuth(); else { AUTHWAIT = false; drawAuth(); } });
          }
          if (fields.action === 'voidlist') fetchAuth(true); else fetchData();
        });
      })();
    });
    });
    }
  }
  function devKey(cb) {
    if ((window.__SZ_ROLE_ || '') !== '開発' && !window.__SZ_AS_) { cb({}); return; }
    var dv = '', dk = '';
    try { dv = localStorage.getItem('zk_dv') || ''; dk = localStorage.getItem('zk_dk') || ''; } catch (e) {}
    if (!dv || !dk || !window.crypto || !crypto.subtle || typeof TextEncoder === 'undefined') { cb({}); return; }
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(dk)).then(function (b) {
      var h = Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
      cb({ zdv: dv, zdh: h });
    }, function () { cb({}); });
  }

  if (window.__ubDoneH) window.removeEventListener('ubdone', window.__ubDoneH);
  window.__ubDoneH = function (ev) {
    var id = ev && ev.detail && ev.detail.id;
    for (var i = PEND.length - 1; i >= 0; i--) if (PEND[i].__id === id) PEND.splice(i, 1);
    fetchData();
    if ($('ubAuth') && $('ubAuth').style.display !== 'none') fetchAuth();   
  };
  window.addEventListener('ubdone', window.__ubDoneH);

  function padKit(cont, spec, onchg) {
    var V = {}, pre = {}, sign = {}, sel = '', fresh = false;
    var kp = document.createElement('div'); kp.className = 'ubkp'; kp.style.display = 'none';
    kp.innerHTML = '<div class="exseg" data-s="pre"><span class="thumb"></span><button type="button" data-v="M">M（男）</button>' +
      '<button type="button" data-v="F">F（女）</button><button type="button" data-v="">文字なし</button></div>' +
      '<div class="exseg two" data-s="sign"><span class="thumb"></span><button type="button" data-v="">プラス</button>' +
      '<button type="button" data-v="-">マイナス（経費など）</button></div>' +
      '<div class="expad">' + EXPADHTML_ + '</div>';
    function box(k) { return cont.querySelector('.ubbox[data-pk="' + k + '"]'); }
    function val(k) {
      var d = V[k] || '', t = (spec[k] || {}).kind;
      if (!d) return '';
      if (t === 'num') return (pre[k] || '') + d;
      if (t === 'sint') return (sign[k] || '') + d;
      return d;
    }
    function segs() {
      var t = sel ? spec[sel].kind : '', ss = kp.querySelectorAll('.exseg');
      for (var i = 0; i < ss.length; i++) {
        var nm = ss[i].getAttribute('data-s'), on = (nm === 'pre' && t === 'num') || (nm === 'sign' && t === 'sint');
        ss[i].style.display = on ? '' : 'none';
        if (!on) continue;
        var cur = nm === 'pre' ? (pre[sel] || '') : (sign[sel] || ''), bs = ss[i].querySelectorAll('button'), at = 0;
        for (var j = 0; j < bs.length; j++) { var o = bs[j].getAttribute('data-v') === cur; bs[j].setAttribute('aria-pressed', o ? 'true' : 'false'); if (o) at = j; }
        ss[i].querySelector('.thumb').style.transform = 'translateX(' + (at * 100) + '%)';
      }
    }
    function draw() {
      for (var k in spec) {
        var b = box(k); if (!b) continue;
        var v = val(k);
        if (spec[k].comma && V[k]) v = (spec[k].kind === 'sint' ? (sign[k] || '') : '') + Number(V[k]).toLocaleString();
        b.textContent = v;
        b.classList.toggle('sel', sel === k);
        var o = cont.querySelector('[data-pok="' + k + '"]');
        if (o) o.style.display = (sel === k) ? '' : 'none';
      }
    }
    var fhint = null;
    function focusOn(k) {
      var f = cont.querySelector('.ubf'); if (!f) return;
      focusOff();
      var row = box(k).closest('.ubrow'), lab = row && row.previousElementSibling;
      var hide = [].slice.call(f.children).filter(function (x) { return x !== row && x !== lab; })
        .concat([].slice.call(cont.querySelectorAll('.exgo')));
      hide.forEach(function (x) { x.setAttribute('data-fh', x.style.display); x.style.display = 'none'; });
      if (!fhint) { fhint = document.createElement('div'); fhint.className = 'ubkphint'; }
      var pc = typeof SZ_PCKEYS_ !== 'undefined' && SZ_PCKEYS_.pc;
      fhint.textContent = pc ? '⌨️ キーボードで数字を入力してください😊（BackSpaceで1文字削除）' : '下のボタンを押して数字を入れ、\nOKボタンを押してください😊';
      row.insertBefore(fhint, kp);
      try { window.scrollTo(0, 0); } catch (e) {}
    }
    function focusOff() {
      [].forEach.call(cont.querySelectorAll('[data-fh]'), function (x) { x.style.display = x.getAttribute('data-fh'); x.removeAttribute('data-fh'); });
      if (fhint && fhint.parentNode) fhint.parentNode.removeChild(fhint);
    }
    function open(k) {
      sel = k; fresh = true;
      var b = box(k), row = b.closest('.ubrow') || b.parentNode;
      row.appendChild(kp); kp.style.display = '';
      segs(); draw();
      if (cont.querySelector('.ubf')) { focusOn(k); return; }
      setTimeout(function () { try { kp.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {} }, 30);
    }
    function close() {
      if (sel && spec[sel].open) return;
      sel = ''; kp.style.display = 'none'; draw(); focusOff();
    }
    cont.addEventListener('click', function (e) {
      var bk = e.target.closest('.uhome');
      if (!bk || !sel || kp.style.display === 'none') return;
      e.preventDefault(); e.stopPropagation();
      sel = ''; kp.style.display = 'none'; draw(); focusOff();
      try { cont.dispatchEvent(new CustomEvent('ubpadclose')); } catch (x) {}
    }, true);
    cont.addEventListener('click', function (e) {
      var b = e.target.closest('.ubbox[data-pk]');
      if (b) { var k = b.getAttribute('data-pk'); if (sel === k) close(); else open(k); return; }
      if (e.target.closest('[data-pok]')) close();
    });
    kp.addEventListener('click', function (e) {
      var g = e.target.closest('.exseg button');
      if (g) {
        if (g.closest('.exseg').getAttribute('data-s') === 'pre') pre[sel] = g.getAttribute('data-v') || '';
        else sign[sel] = g.getAttribute('data-v') || '';
        segs(); draw(); if (onchg) onchg(sel); return;
      }
      var b = e.target.closest('.expad button'); if (!b || !sel) return;
      var k = b.getAttribute('data-k') || b.textContent, sp = spec[sel], d = V[sel] || '';
      if (k === 'clr') { d = ''; fresh = false; }
      else if (k === 'del') { d = d.slice(0, -1); fresh = false; }
      else if (/^[0-9]$/.test(k)) {
        if (fresh) { d = ''; fresh = false; }
        if (sp.max && d.length >= sp.max) return;
        var t = (d === '0' && sp.comma) ? k : d + k;
        if (sp.lim != null && parseInt(t, 10) > sp.lim) return;
        d = t;
      } else return;
      V[sel] = d;
      if (onchg) onchg(sel);
      if (/^[0-9]$/.test(k) && sp.max && d.length >= sp.max) {
        if (sp.next) { open(sp.next); return; }
        if (sp.auto) { close(); return; }
      }
      draw();
    });
    return {
      get: val,
      raw: function (k) { return V[k] || ''; },
      set: function (k, v) {
        v = String(v == null ? '' : v).toUpperCase().replace(/[\s,]/g, '');
        var t = (spec[k] || {}).kind;
        if (t === 'num') { var m = v.match(/^([MF]?)(\d*)/); pre[k] = v ? (m ? m[1] : '') : 'M'; V[k] = m ? m[2] : ''; }
        else if (t === 'sint') { sign[k] = v.charAt(0) === '-' ? '-' : ''; V[k] = v.replace(/\D/g, ''); }
        else V[k] = v.replace(/\D/g, '');
        draw();
        if (onchg) onchg(k);
      },
      open: open, close: close
    };
  }

  var CNAME ={ B: '顧客番号', C: '顧客名', D: '支払方法', E: '明細', F: '合計' };
  function closePick() { var m = $('ubMask'); if (m && m.parentNode) m.parentNode.removeChild(m); }
  function openPick(x, col) {
    var head = '<div class="h">' + esc(x.no || '番号なし') + '　' + esc(x.num) + ' ' + esc(x.name) + '　' + yen(x.amount) + '</div>' +
      '<div class="s">' + CNAME[col] + 'を修正します</div>';
    var body = '';
    if (col === 'D') {
      for (var k = 0; k < PAYS.length; k++) body += '<button type="button" data-v="' + esc(PAYS[k]) + '" class="' + (x.pay === PAYS[k] ? 'on' : '') + '">' + esc(PAYS[k] === '街口支付' ? '街口' : PAYS[k]) + '</button>';
      body = '<div class="ubpay">' + body + '</div>';
    } else {
      var cur = { B: x.num, C: x.name, E: x.detail, F: (x.amount == null ? '' : String(x.amount)) }[col] || '';
      var isPad = (col === 'B' || col === 'F');   
      body = (isPad ? '<div class="ubrow"><div class="ubbox" data-pk="v" data-ph="数字を押してください😊"></div></div>' +
          (col === 'B' ? '<div class="ubpn" id="ubPickName" style="display:none"></div>' : '')
        : col === 'E' ? '<textarea id="ubEd" rows="3"></textarea>' : '<input id="ubEd">') +
        '<button type="button" class="go" data-a="save" style="margin-top:12px">以上の内容で修正する</button>';
    }
    var m = document.createElement('div'); m.className = 'ubmask'; m.id = 'ubMask';
    m.innerHTML = '<div class="ubpick">' + head + body + '<button type="button" class="x" data-a="close">閉じる</button></div>';
    document.body.appendChild(m);
    var ed = $('ubEd'), PK = null;
    if (ed) { ed.value = cur; try { ed.focus(); } catch (e2) {} }
    if (isPad) {
      PK = padKit(m.querySelector('.ubpick'), { v: col === 'B' ? { kind: 'num', max: 4, open: true } : { kind: 'int', max: 7, comma: true, open: true } },
        function () { if (col !== 'B') return; var el = $('ubPickName'); if (!el) return;
          if (!PK || !PK.raw('v')) { el.style.display = 'none'; return; }
          var fn = nameOf(PK.get('v'));
          if (fn) { el.className = 'ubpn'; el.textContent = '顧客名：' + fn; el.style.display = ''; }
          else if (szName_.ready()) { el.className = 'ubnf'; el.textContent = '該当する顧客が存在しません'; el.style.display = ''; }
          else el.style.display = 'none'; });
      PK.set('v', cur); PK.open('v');
    }
    m.addEventListener('click', function (ev) {
      if (ev.target === m) { closePick(); return; }
      var b = ev.target.closest('button'); if (!b) return;
      var a = b.getAttribute('data-a');
      if (a === 'close') { closePick(); return; }
      if (col === 'D') {
        var v = b.getAttribute('data-v'); if (!v) return;
        closePick();
        if (x.pay !== v) ask({ action: 'pay', row: x.r, no: x.no, num: x.num, amount: x.amount, _k: rk(x), value: v }, '支払方法を書いています');
        return;
      }
      if (a !== 'save') return;
      var nv = PK ? PK.get('v') : $('ubEd').value;
      if (col === 'F' && !/\d/.test(nv)) { popup('合計は数字で入力してください😊'); return; }
      closePick();
      if (nv === cur) return;
      var nn = (col === 'B') ? nameOf(nv) : '';
      ask({ action: 'edit', row: x.r, no: x.no, num: x.num, amount: x.amount, _k: rk(x), col: col, value: nv,
            name: (nn && nn !== x.name) ? nn : '' }, CNAME[col] + 'を修正しています');
    });
  }
  $('ubList').addEventListener('click', function (e) {
    if (busy || !D) return;
    var tr = e.target.closest('tr.r'); if (!tr) return;
    var x = D.rows[parseInt(tr.getAttribute('data-j'), 10)]; if (!x) return;
    if (x._del) { popup('この行は削除中です。'); return; }
    if (e.target.closest('button[data-a="del"]') && invOf(x.no)) {
      openVoid(invOf(x.no));
      return;
    }
    if (e.target.closest('button[data-a="del"]')) {
      var head1 = [x.time || '', x.no ? '發票番号' + x.no : '發票番号なし', ((x.num || '') + ' ' + (x.name || '')).trim(), yen(x.amount)]
        .filter(function (v) { return v; }).join('　');
      popup(head1 + '\n發票の入力間違いですか？\nそうであればこの行を削除します', {
        cancel: true, onYes: function () { ask({ action: 'delete', row: x.r, no: x.no, num: x.num, amount: x.amount, _k: rk(x) }, '行を削除しています'); }
      });
      return;
    }
    var td = e.target.closest('.e'); if (!td) return;   
    openPick(x, td.getAttribute('data-c'));
  });
  $('ubReload').addEventListener('click', function () { ask({ action: 'load' }, '', null, true); });
  $('ubReload2').addEventListener('click', function () { ask({ action: 'load' }, '', null, true); });
  $('ubReload3').addEventListener('click', function () { ask({ action: 'load' }, '', null, true); });
  $('ubReload4').addEventListener('click', function () { ask({ action: 'load' }, '', null, true); });
  $('ubVoids').addEventListener('click', function (e) {
    if (busy || !D) return;
    if (!e.target.closest('button[data-a="void"]')) return;
    var tr = e.target.closest('tr.r'); if (!tr) return;
    var z = (D.invs || [])[parseInt(tr.getAttribute('data-w'), 10)]; if (!z) return;
    openVoid(z, '');
  });
  $('ubPVoids').addEventListener('click', function (e) {
    if (busy || !D) return;
    var dB = e.target.closest('button[data-pd]');
    if (dB) { var d0 = dB.getAttribute('data-pd'); PDAY = (PDAY === d0) ? '' : d0; drawPast(); return; }
    if (!e.target.closest('button[data-a="pvoid"]')) return;
    var tr = e.target.closest('tr.r'); if (!tr) return;
    var z = (D.pinvs || [])[parseInt(tr.getAttribute('data-pk'), 10)]; if (z) openPVoid(z);
  });

  function ubNameHtml_(n) {
    var ps = String(n || '').split(/[\s　]+/).filter(function (x) { return x; });
    return ps.map(function (x) { return '<span class="nmw">' + esc(x) + '</span>'; }).join(' ');
  }
  function ubSplitLabel_(t) {
    t = String(t || '');
    var m = t.match(/^(\s*[FMＦＭfmｆｍ]\s*[0-9０-９]+)([^0-9０-９]{0,12}?様)?([\s\S]*)$/);
    if (!m) return { num: '', name: '', rest: t, raw: ['', '', t] };
    var nm = m[2] || '', num = m[1];
    try { num = num.normalize('NFKC'); } catch (e) {}
    return { num: num.replace(/\s/g, '').toUpperCase(), name: nm.trim(), rest: m[3].trim(), raw: [m[1], nm, m[3]] };
  }
  function ubOthKind_(label, v, done) {
    if (v == null) return null;
    if (v >= 0) return '売上';
    var t = String(label || '');
    try { t = t.normalize('NFKC'); } catch (e) {}
    if (/返金|退款|退費/.test(t)) return (done || /記録済/.test(t)) ? '記録済み' : '売上';
    return '経費';
  }
  function openPickO(y, col, part) {
    var sp = ubSplitLabel_(y.label), pre = sp.raw[0] + sp.raw[1];
    if (col !== 'J' || !sp.num) part = '';
    var what = col === 'K' ? '金額' : (part === 'cu' ? 'お客様' : (part === 'dt' ? '明細' : '内容'));
    var head = '<div class="h">' + esc(y.label) + '　' + yen(y.amount) + '</div>' +
      '<div class="s">' + what + 'を修正します</div>';
    var cur = col === 'J' ? (part === 'cu' ? pre : (part === 'dt' ? sp.raw[2] : (y.label || ''))) : (y.amount == null ? '' : String(y.amount));
    var body = (col === 'K' ? '<div class="ubrow"><div class="ubbox" data-pk="v" data-ph="数字を押してください😊"></div></div>'
      : '<textarea id="ubEd" rows="3"></textarea>') +
      '<button type="button" class="go" data-a="save" style="margin-top:12px">以上の内容で修正する</button>';
    var m = document.createElement('div'); m.className = 'ubmask'; m.id = 'ubMask';
    m.innerHTML = '<div class="ubpick">' + head + body + '<button type="button" class="x" data-a="close">閉じる</button></div>';
    document.body.appendChild(m);
    var PK = null;
    if (col === 'J') { $('ubEd').value = cur; try { $('ubEd').focus(); } catch (e2) {} }
    else { PK = padKit(m.querySelector('.ubpick'), { v: { kind: 'sint', max: 7, comma: true, open: true } }); PK.set('v', cur); PK.open('v'); }
    m.addEventListener('click', function (ev) {
      if (ev.target === m) { closePick(); return; }
      var b = ev.target.closest('button'); if (!b) return;
      var a = b.getAttribute('data-a');
      if (a === 'close') { closePick(); return; }
      if (a !== 'save') return;
      var nv = PK ? PK.get('v') : $('ubEd').value.trim();
      if (col === 'K' && !/\d/.test(nv)) { popup('金額は数字で入力してください😊'); return; }
      if (col === 'J' && !nv && part !== 'cu') { popup(what + 'を入力してください😊'); return; }
      closePick();
      if (nv === cur) return;
      var sepO = part === 'dt' ? ((String(sp.raw[2]).match(/^[\s\u3000]*/) || [''])[0]) : '';
      var lv = part === 'cu' ? nv + sp.raw[2] : (part === 'dt' ? pre + sepO + nv : nv);
      if (col === 'J' && !lv.trim()) { popup('内容を入力してください😊'); return; }
      ask({ action: 'oedit', row: y.r, label: y.label, amount: y.amount, _k: ok(y), col: col, value: col === 'J' ? lv : nv }, what + 'を修正しています');
    });
  }
  $('ubOthers').addEventListener('click', function (e) {
    if (busy || !D) return;
    var tr = e.target.closest('tr.r'); if (!tr) return;
    var y = (D.others || [])[parseInt(tr.getAttribute('data-q'), 10)]; if (!y) return;
    if (y._del) { popup('この行は削除中です。'); return; }
    if (e.target.closest('button[data-a="del"]')) {
      popup(y.label + '　' + yen(y.amount) + '\nこの行を削除しますか？😊', {
        cancel: true, onYes: function () { ask({ action: 'odelete', row: y.r, label: y.label, amount: y.amount, _k: ok(y) }, '行を削除しています'); }
      });
      return;
    }
    var td = e.target.closest('td.e'); if (!td) return;
    openPickO(y, td.getAttribute('data-c'), td.getAttribute('data-p') || '');
  });

  function p2(n) { return ('0' + n).slice(-2); }
  var NAMEW = [];
  var numKey = szName_.key;
  function nameOf(num) {
    var k = numKey(num); if (!k) return '';
    var rs = (D && D.rows) || [];
    for (var i = rs.length - 1; i >= 0; i--) if (rs[i].name && numKey(rs[i].num) === k) return rs[i].name;
    return szName_.of(k);
  }
  function nameWatch(kit, inId, msgId) {
    var W = { auto: '', full: '' };
    W.run = function () {
      var inp = $(inId), msg = $(msgId);
      if (!kit.raw('num')) { if (W.auto && inp.value === W.auto) inp.value = ''; W.auto = W.full = ''; msg.style.display = 'none'; return; }
      var nm = nameOf(kit.get('num'));
      if (nm) {
        var shown = nm.replace(/\s*様$/, '');
        if (!inp.value.trim() || inp.value === W.auto) { inp.value = shown; W.auto = shown; W.full = nm; }
        msg.style.display = 'none';
      } else {
        if (W.auto && inp.value === W.auto) inp.value = '';
        W.auto = W.full = '';
        msg.style.display = szName_.ready() ? '' : 'none';     
      }
    };
    W.reset = function () { $(inId).value = ''; W.auto = W.full = ''; $(msgId).style.display = 'none'; };
    W.send = function () { var v = $(inId).value.trim(); if (!v) return ''; if (W.full && v === W.auto) return W.full; return v.replace(/\s*様$/, '') + '様'; };
    NAMEW.push(W);
    return W;
  }
  szName_.load(function () { for (var i = 0; i < NAMEW.length; i++) NAMEW[i].run(); });

  var AK = padKit($('ubAdd'), {
    h: { kind: 'int', max: 2, lim: 23, next: 'm' }, m: { kind: 'int', max: 2, lim: 59 }, no: { kind: 'int', max: 3, auto: true },
    num: { kind: 'num', max: 4 }, amt: { kind: 'int', max: 7, comma: true }
  }, function (k) { if (k === 'num' && AW) AW.run(); });
  var AW = nameWatch(AK, 'ubAddName', 'ubAddNameMsg');
  $('ubAddName').addEventListener('focus', AK.close);
  $('ubAddDetail').addEventListener('focus', AK.close);
  var addPay = '';
  if ($('ubGoAdd')) $('ubGoAdd').addEventListener('click', function () {
    var d = new Date();
    AW.reset();
    AK.set('h', p2(d.getHours())); AK.set('m', p2(d.getMinutes())); AK.set('no', ''); AK.set('num', ''); AK.set('amt', '');
    $('ubAddDetail').value = ''; addPay = ''; drawAddPay(); AK.close(); show('ubAdd');
  });
  function drawAddPay() {
    var h = '';
    for (var k = 0; k < PAYS.length; k++) h += '<button type="button" data-v="' + esc(PAYS[k]) + '" class="' + (addPay === PAYS[k] ? 'on' : '') + '">' + esc(PAYS[k] === '街口支付' ? '街口' : PAYS[k]) + '</button>';
    $('ubAddPay').innerHTML = h;
  }
  $('ubAddPay').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; addPay = b.getAttribute('data-v'); drawAddPay(); });
  $('ubAddGo').addEventListener('click', function () {
    if (!AK.raw('amt')) { popup('金額を入力してください😊'); return; }
    if (!AK.get('num') && !$('ubAddDetail').value.trim()) { popup('顧客番号か明細を入力してください😊'); return; }
    var tm = AK.raw('h') ? p2(AK.raw('h')) + ':' + p2(AK.raw('m') || '0') : '';
    AK.close();
    ask({ action: 'add', time: tm, no: AK.raw('no'), num: AK.get('num'), name: AW.send(), detail: $('ubAddDetail').value.trim(),
          amount: parseInt(AK.raw('amt'), 10), pay: addPay }, '売上の行を追加しています', function () { show('ubInv'); });
  });
  $('ubAddBack').addEventListener('click', function (e) { e.preventDefault(); show('ubInv'); });

  SZOUTBOX_.watch(document.querySelector('.ubhome') || document.body, 'uriagebook');
  var OK2 = padKit($('ubOther'), { num: { kind: 'num', max: 4 } },
    function (k) { if (k === 'num' && OW) OW.run(); });
  var OW = nameWatch(OK2, 'ubOthName', 'ubOthNameMsg');
  $('ubOthName').addEventListener('focus', OK2.close);
  var OTH_PICK = null;   
  function othCust(q) {   
    OTH_PICK = q;
    [].forEach.call(document.querySelectorAll('#ubOther .ubocu'), function (x) { x.style.display = q ? '' : 'none'; });
    if (!q) $('ubOthNameMsg').style.display = 'none';
    $('ubOthNumLb').textContent = q && q[0] === '返金' ? '顧客番号（返金は必須）' : '顧客番号（未記入可）';
    [].forEach.call($('ubOthQuick').querySelectorAll('button'), function (b) { b.classList.toggle('on', !!q && OTH_QUICK[+b.getAttribute('data-i')] === q); });
  }
  $('ubGoOther').addEventListener('click', function () {
    OW.reset(); OK2.set('num', ''); OK2.close(); othCust(null); $('ubFw').style.display = 'none'; show('ubOther');
  });
  $('ubOthBack').addEventListener('click', function (e) { e.preventDefault(); $('ubFw').style.display = 'none'; show('ubNoInv'); });
  var OTH_QUICK = [['ホホバNo.31(40ml)', '', '本'], ['グミ茶', '', '袋'], ['剃毛代', ''], ['プロセルアフターセラム', ''],
    ['経費', '-'], ['返金', '-'], ['デザイン眉', ''], ['マツエク', ''], ['その他', '']];
  $('ubOthQuick').innerHTML = OTH_QUICK.map(function (q, i) {
    return '<button type="button" data-i="' + i + '">' + esc(q[0]) + '</button>';
  }).join('');
  var FW = { q: null, step: '', what: '', amt: '', neg: false, pay: '現金', sell: 0, gift: 0 };
  function fwSetL() { return !FW.q ? null : FW.q[0].indexOf('ホホバ') === 0 ? NO31_SETS_ : FW.q[0] === 'グミ茶' ? GUMI_SETS_ : null; }
  function fwJojoba() { return !!fwSetL(); }
  function fwGK() { return fwSetL() === NO31_SETS_; }
  function fwStep(st) {
    FW.step = st;
    var P = { pick: 'ubFwPick', ref: 'ubFwRef', cnt: 'ubFwCnt', txt: 'ubFwTxt', note: 'ubFwNote', amt: 'ubFwAmt', pay: 'ubFwPay', conf: 'ubFwConf' };
    for (var k in P) $(P[k]).style.display = k === st ? '' : 'none';
    $('ubFwTtl').textContent = { pick: FW.q[0] + '：何を販売しましたか？', ref: '返金：どれの返金ですか？', cnt: fwJojoba() ? FW.q[0] + '：数の入力' : FW.q[0],
      txt: '内容の確認', note: '備考入力', amt: '金額の入力', pay: '支払方法', conf: 'この内容で登録しますか？' }[st];
    if (st === 'pick') drawPick();
    if (st === 'ref') refLoad();
    if (st === 'txt') $('ubFwTxtNote').textContent = FW.ref && FW.ref.kind === 'none' ? '何の返金か入力してください😊（例：グミ茶1袋）' : '必要なら直してください😊（例：ホホバ3本）';
    if (st === 'amt') $('ubFwAmtNote').textContent = FW.ref && FW.ref.kind !== 'none' ? refItem(FW.ref) + 'の金額を入力しました。一部だけ返金する時は修正してください😊' : '';
    if (st === 'cnt') drawCnt();
    if (st === 'txt') { var el = $('ubFwLabel'); el.value = FW.ref && FW.ref.kind === 'none' ? FW.refTxt : FW.what; try { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } catch (e2) {} }
    if (st === 'amt') drawAmt();
    if (st === 'conf') drawConf();
    if (st === 'note') { var ne = $('ubFwNoteIn'); ne.value = FW.note || ''; try { ne.focus(); } catch (e4) {} }
  }
  $('ubOthQuick').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var q = OTH_QUICK[+b.getAttribute('data-i')];
    OK2.close();
    if (q[0] === '経費') { OW.reset(); OK2.set('num', ''); othCust(null); fwStart(q); return; }   
    othCust(q);
    try { $('ubOthNext').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e2) {}
  });
  $('ubOthNext').addEventListener('click', function () {
    var q = OTH_PICK; if (!q) return;
    OK2.close();
    if (q[0] === '返金' && !OK2.raw('num')) { popup('返金はお客様番号を入力してください😊'); return; }
    fwStart(q);
  });
  function fwStart(q) {
    FW = { q: q, step: '', what: q[0] === 'その他' ? '' : q[0], amt: '', neg: q[1] === '-', pay: '現金', sell: 0, gift: 0,
           pick: {}, sc: { mini: 0 }, gk: {} };
    var L0 = fwSetL() || []; for (var li = 0; li < L0.length; li++) FW.sc[L0[li].k] = 0;
    FW.ref = null; FW.cands = null; FW.refTxt = '';
    $('ubFw').style.display = 'flex';
    if (q[0] === '返金' && REFSEL) { fwStep('ref'); return; }
    fwStep(fwJojoba() ? 'pick' : q[2] ? 'cnt' : 'txt');
  }
  var REFSEL = true, REFREQ = 0;   
  function refMd(d) { var m = String(d || '').match(/^\d{4}-(\d{2})-(\d{2})/); return m ? (+m[1]) + '/' + (+m[2]) : ''; }
  function refItem(c) {   
    return refMd(c.date) + ' ' + (c.item || '') + (c.kind === 'inv' ? '（發票' + c.no3 + '）' : '（發票なし）');
  }
  function refLoad() {
    var num = String(OK2.get('num') || '').toUpperCase(), my = ++REFREQ, rid = 'r' + Date.now().toString(36);
    var dv = String(window.__SZ_DEVICE_ || 'x').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 40) || 'x';
    FW.cands = null;
    $('ubFwRefSub').textContent = fwWho() + 'の過去90日の購入';
    $('ubFwRefList').innerHTML = '<div class="ubfwnote">購入の一覧を読み込んでいます。少し待っててくださいね🥺</div>';
    function fail() {
      if (my !== REFREQ || FW.step !== 'ref') return;
      $('ubFwRefList').innerHTML = '<div class="ubfwnote">購入の一覧を読み込めませんでした。もう一度試してもらえると嬉しいです🙇</div>' +
        '<button type="button" class="ubrf none" data-k="retry">もう一度読み込む</button><button type="button" class="ubrf none" data-k="none">この中にありません</button>';
    }
    devKey(function (ex) {
      var fl = { action: 'refcands', num: num, rid: rid }; for (var ek in ex) fl[ek] = ex[ek];
      jsonp({ action: 'submit', key: C.key, op: 'uriagebook', who: window.__SZ_WHO_ || '', role: window.__SZ_ROLE_ || '',
              device: window.__SZ_DEVICE_ || '', fields: JSON.stringify(fl) }, function (r) {
        if (!r || !r.ok || !r.id) { fail(); return; }
        var n = 0, max = (typeof LIMITS !== 'undefined') ? LIMITS.tries('uriagebook', 1000) : 300;
        (function poll() {
          if (my !== REFREQ) return;
          n++; if (n > max) { fail(); return; }
          jsonp({ action: 'status', key: C.key, id: r.id }, function (st) {
            if (!st || !st.ok || st.status === 'pending' || st.status === 'running' || st.status === 'queued' || st.status === '') { setTimeout(poll, 800); return; }
            if (st.status !== 'done') { fail(); return; }
            jsonp({ action: 'data', name: 'ubref_' + dv + '.json' }, function (v) {
              if (my !== REFREQ || FW.step !== 'ref') return;
              v = (v && v.data && !v.rows) ? v.data : v;
              if (!v || !v.rows || (v.rid && v.rid !== rid) || String(v.num || '').toUpperCase() !== num) { fail(); return; }
              FW.cands = v.rows; drawRef();
            });
          });
        })();
      });
    });
  }
  function drawRef() {
    var L = FW.cands || [], h = '';
    if (!L.length) h += '<div class="ubfwnote">過去90日の購入が見つかりませんでした。</div>';
    for (var i = 0; i < L.length; i++) {
      var c = L[i], iv = c.kind === 'inv', off = iv && (c.voided || c.old);
      h += '<button type="button" class="ubrf' + (off ? ' done' : '') + '" data-ri="' + i + '"><div class="l1"><span>' + refMd(c.date) + '　' +
        esc(c.item || '（明細なし）') + '</span><span>' + Number(c.amount || 0).toLocaleString('ja-JP') + '元</span></div><div class="l2">' + esc(c.pay || '') +
        (iv ? '<span class="tg iv">發票' + esc(c.no3) + '</span>' + (c.voided ? '<span class="tg vd">作廢済み</span>' : c.old ? '<span class="tg vd">前の期</span>' : '')
            : '<span class="tg no">發票なし</span>') +
        (iv && c.voided ? '<br>もう売上から外れています' : iv && c.old ? '<br>前の期の發票のため、作廢できません' : '') + '</div></button>';
    }
    $('ubFwRefList').innerHTML = h + '<button type="button" class="ubrf none" data-k="none">この中にありません</button>';
  }
  function drawPick() {
    var h = '';
    var L = fwSetL() || [];
    for (var i = 0; i < L.length; i++) {
      var d = L[i], on = !!FW.pick[d.k];
      h += '<button type="button" class="ubpk' + (on ? ' on' : '') + '" data-sk="' + d.k + '"><span class="ck">' + (on ? '✓' : '') + '</span>' +
        '<span>' + d.icon + ' ' + esc(d.nm) + '<small>' + esc(d.sub) + '</small></span></button>';
    }
    $('ubFwPickBtns').innerHTML = h;
  }
  function drawCnt() {
    $('ubFwCntFix').style.display = fwJojoba() ? 'none' : '';
    if (fwJojoba()) {
      var h = '';
      var row = function (k, u, c) {
        return '<div class="ubcntrow"><button type="button" data-sk="' + k + '" data-d="-1">−</button><b class="' + c + '">' +
          (FW.sc[k] || 0) + ' ' + u + '</b><button type="button" data-sk="' + k + '" data-d="1">＋</button></div>';
      };
      var L = fwSetL(), u0 = FW.q[2];
      for (var i = 0; i < L.length; i++) {
        var d = L[i]; if (!FW.pick[d.k]) continue;
        if (d.k === 'gift' && fwGK()) {   
          h += '<div class="ubcntlb gf">' + d.icon + ' ' + esc(d.nm) + '　どちらをあげましたか？（両方も可）</div>' + no31GiftBtns_(FW.gk);
          for (var j = 0; j < NO31_GIFT_KINDS_.length; j++) {
            var g = NO31_GIFT_KINDS_[j];
            if (FW.gk[g.k]) h += '<div class="n31sub">' + g.long + ' 何本？</div>' + row(g.k, '本', 'gf');
          }
          continue;
        }
        h += '<div class="ubcntlb sl">' + d.icon + ' ' + esc(d.nm) + '　' + esc(d.ask) + '</div>' + row(d.k, d.u, 'sl');
      }
      var x = no31SetsCalc_(FW.sc, L);
      $('ubFwSetRows').innerHTML = h + '<div class="ubsctot">合計 販売' + x.qty + u0 + '（' + no31GiftText_(x.gift, fwGK() ? x.mini : 0, u0) + '）</div>';
      return;
    }
    $('ubFwSetRows').innerHTML = '';
    var u = FW.q[2], n = u === '本' ? '本数' : '袋数';
    $('ubCntLbS').textContent = '🛒 販売した' + n;
    $('ubCntLbG').textContent = '🎁 プレゼントした' + n;
    $('ubCntSell').textContent = '🛒 ' + FW.sell + ' ' + u;
    $('ubCntGift').textContent = '🎁 ' + FW.gift + ' ' + u;
  }
  function drawAmt() {
    $('ubFwAmtV').textContent = FW.amt ? (FW.neg ? '−' : '') + Number(FW.amt).toLocaleString() + ' 元' : '0 元';
    var bs = $('ubFwSign').querySelectorAll('button');
    for (var i = 0; i < bs.length; i++) bs[i].className = (bs[i].getAttribute('data-sg') === '-') === FW.neg ? 'on' : '';
  }
  function fwAmount() { return FW.amt ? (FW.neg ? -1 : 1) * parseInt(FW.amt, 10) : 0; }
  function fwWho() { return (OK2.get('num') || '') + OW.send(); }
  function fwMini(n) {
    var num = String(OK2.get('num') || '').toUpperCase(), nm = String(OW.send() || '').trim(), d = new Date();
    var day = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    var f = { kind: 'save', product: 'no31', country: 'TW', date: day, qty: 0, gift: 0, mini: n, amount: 0, from: 'uriagebook',
              staff: (typeof SZSTAFF_ !== 'undefined' && SZSTAFF_.auto && SZSTAFF_.auto()) || window.__SZ_WHO_ || '',
              note: '売上帳簿の發票なしから' };
    if (/^[FMN]\d{1,4}$/.test(num)) { f.cust_kind = 'number'; f.fnum = num; f.name = nm; } else { f.cust_kind = 'outside'; f.name = nm || 'お名前なし'; }
    SZOUTBOX_.send('uriagebook', 'hanbai', f, 'ミニボトル', function (ok) {
      if (!ok) popup('通信が切れたため、ミニボトルの記録がまだ届いていません。入力は残してあるので、自動で送り直します。少し待っててくださいね🥺');
    });
  }
  function fwNote(label, note) {
    var d = new Date(), day = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    var f = { kind: 'book_note', product: fwSetL() === GUMI_SETS_ ? 'gumicha' : 'no31', date: day, label: label, note: note,
              staff: (typeof SZSTAFF_ !== 'undefined' && SZSTAFF_.auto && SZSTAFF_.auto()) || window.__SZ_WHO_ || '' };
    SZOUTBOX_.send('uriagebook', 'hanbai', f, '備考', function (ok) {
      if (!ok) popup('通信が切れたため、備考がまだ届いていません。入力は残してあるので、自動で送り直します。少し待っててくださいね🥺');
    });
  }
  function drawConf() {
    var who = fwWho(), a = fwAmount();
    if (FW.mini && !FW.sell && !FW.gift) {   
      $('ubFwConfBody').innerHTML = (who ? '<div><span>お客様</span><b>' + esc(who) + '</b></div>' : '') +
        '<div><span>内容</span><b>ホホバNo.31 ミニボトル ' + FW.mini + '本（プレゼント）</b></div>' +
        '<div><span>売上帳簿</span><b>載りません（ミニボトルの記録だけに残します）</b></div>';
      return;
    }
    if (FW.ref) {   
      var rc = FW.ref, iv = rc.kind === 'inv', ab = Math.abs(a), rest = iv && !rc.voided ? (rc.amount || 0) - ab : 0;
      $('ubFwConfBody').innerHTML =
        (who ? '<div><span>お客様</span><b>' + esc(who) + '</b></div>' : '') +
        '<div><span>返金する品</span><b>' + esc(rc.kind === 'none' ? '一覧に無い購入（' + FW.refTxt + '）' : refItem(rc)) + '</b></div>' +
        '<div><span>金額</span><b>−' + ab.toLocaleString() + ' 元</b></div>' +
        '<div><span>支払方法</span><b>' + esc(FW.pay) + '</b></div>' +
        (iv && !rc.voided ? '<div><span>發票</span><b class="warn">' + esc(rc.no3) + '番を作廢（返金）します' +
          (rest > 0 ? '<br>残りの' + rest.toLocaleString() + '元は發票を出し直してください😊' : '') + '</b></div>' : '') +
        '<div><span>売上</span><b>' + (iv ? (rc.voided ? 'すでに作廢済みのため、今日の売上からは引きません'
          : refMd(rc.date) + 'の売上から外れます（今日の売上からは引きません）') : '今日の売上から' + ab.toLocaleString() + '元引きます') + '</b></div>';
      return;
    }
    $('ubFwConfBody').innerHTML =
      (who ? '<div><span>お客様</span><b>' + esc(who) + '</b></div>' : '') +
      (FW.mini ? '<div><span>ミニボトル</span><b>' + FW.mini + '本（売上帳簿には載りません）</b></div>' : '') +
      '<div><span>内容</span><b>' + esc(FW.what) + '</b></div>' +
      '<div><span>金額</span><b>' + (a < 0 ? '−' : '') + Math.abs(a).toLocaleString() + ' 元</b></div>' +
      '<div><span>支払方法</span><b>' + esc(FW.pay) + '</b></div>' +
      (fwJojoba() && FW.note ? '<div><span>備考</span><b>' + esc(FW.note) + '</b></div>' : '');
  }
  $('ubFw').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var k = b.getAttribute('data-k');
    if (k === 'cancel') { $('ubFw').style.display = 'none'; return; }
    if (k === 'back') {
      var prev = { cnt: fwJojoba() ? 'pick' : '', txt: FW.ref ? 'ref' : FW.q[2] ? 'cnt' : '', note: 'txt',
                   amt: FW.ref && FW.ref.kind !== 'none' ? 'ref' : fwJojoba() ? 'note' : 'txt',
                   pay: 'amt', conf: (FW.q[2] && !FW.sell) ? (fwJojoba() ? 'note' : 'txt') : 'pay' }[FW.step];
      if (prev) fwStep(prev); else $('ubFw').style.display = 'none';
      return;
    }
    if (FW.step === 'ref') {
      if (k === 'retry') { refLoad(); return; }
      if (k === 'none') { FW.ref = { kind: 'none' }; FW.what = ''; FW.amt = ''; FW.neg = true; fwStep('txt'); return; }
      var ri = b.getAttribute('data-ri'); if (ri == null || !FW.cands) return;
      var rc = FW.cands[+ri]; if (!rc) return;
      if (rc.kind === 'inv' && rc.old && !rc.voided) { popup('前の期の發票のため、作廢できません。りゅうさんに連絡してください🙇'); return; }
      FW.ref = rc;
      FW.what = '返金（' + refMd(rc.date) + ' ' + (rc.kind === 'inv' ? '發票' + rc.no3 : (rc.item || '') + '・發票なし') + '）';
      FW.amt = String(rc.amount || ''); FW.neg = true;
      fwStep('amt'); return;
    }
    if (FW.step === 'pick') {
      var pk = b.getAttribute('data-sk');
      if (pk) { FW.pick[pk] = !FW.pick[pk]; drawPick(); return; }
      if (k === 'ok') {
        var any = false;
        var PL = fwSetL();
        for (var pi = 0; pi < PL.length; pi++) {
          var kk = PL[pi].k;
          if (FW.pick[kk]) { any = true; if ((kk !== 'gift' || !fwGK()) && !FW.sc[kk]) FW.sc[kk] = 1; } else FW.sc[kk] = 0;   
        }
        if (!FW.pick.gift || !fwGK()) { FW.sc.mini = 0; FW.gk = {}; }   
        if (!any) { popup('当てはまる物を1つ以上選択してください😊'); return; }
        fwStep('cnt');
      }
      return;
    }
    if (FW.step === 'cnt' && fwJojoba()) {
      var gk = b.getAttribute('data-gk');
      if (gk) { FW.gk[gk] = !FW.gk[gk]; FW.sc[gk] = FW.gk[gk] ? (FW.sc[gk] || 1) : 0; drawCnt(); return; }
      var sk = b.getAttribute('data-sk');
      if (sk) { FW.sc[sk] = Math.max(1, Math.min(99, (FW.sc[sk] || 0) + (+b.getAttribute('data-d')))); drawCnt(); return; }
      if (k === 'ok') {
        if (fwGK() && FW.pick.gift && !FW.sc.gift && !FW.sc.mini) { popup('プレゼントは「フルボトル」か「ミニボトル」を選択してください😊'); return; }
        var CL = fwSetL(), x = no31SetsCalc_(FW.sc, CL), st = no31SetsText_(x.sets, x.qty, CL), cu = FW.q[2];
        FW.sell = x.qty; FW.gift = x.gift;
        FW.mini = fwGK() ? x.mini : 0;
        FW.what = FW.q[0] + (x.qty ? '販売' + x.qty + cu : '') + (x.gift ? '🎁' + x.gift + cu : '') + (st ? '（' + st + '）' : '');
        if (!x.qty && !x.gift) { FW.amt = ''; FW.neg = false; FW.pay = ''; fwStep('conf'); return; }
        FW.amt = x.qty ? String(x.amount) : ''; FW.neg = false;   
        fwStep('txt');
      }
      return;
    }
    if (FW.step === 'cnt') {
      var f = b.getAttribute('data-f'), d = +b.getAttribute('data-d');
      if (f) { FW[f] = Math.max(0, Math.min(99, FW[f] + d)); drawCnt(); return; }
      if (k === 'ok') {
        if (!FW.sell && !FW.gift) { popup('販売かプレゼントのどちらかを1以上にしてください😊'); return; }
        var u = FW.q[2];
        FW.what = FW.q[0] + (FW.sell ? '販売' + FW.sell + u : '') + (FW.gift ? '🎁' + FW.gift + u : '');
        fwStep('txt');
      }
      return;
    }
    if (FW.step === 'txt' && k === 'ok') {
      FW.what = $('ubFwLabel').value.trim();
      if (!FW.what) { popup('内容を入力してください😊'); return; }
      if (FW.ref && FW.ref.kind === 'none') { FW.refTxt = FW.what; FW.what = '返金（一覧に無い購入：' + FW.refTxt + '）'; FW.neg = true; }
      if (fwJojoba()) { fwStep('note'); return; }   
      return fwAfterNote();
    }
    if (FW.step === 'note' && k === 'ok') {
      FW.note = String($('ubFwNoteIn').value || '').trim().slice(0, 200);
      return fwAfterNote();
    }
    function fwAfterNote() {
      if (FW.q[2] && !FW.sell) { FW.amt = ''; FW.neg = false; FW.pay = '現金'; fwStep('conf'); return; }
      fwStep('amt'); return;
    }
    if (FW.step === 'amt') {
      var sg = b.getAttribute('data-sg');
      if (sg != null) { FW.neg = sg === '-'; drawAmt(); return; }
      var v = b.getAttribute('data-n');
      if (v === 'del') { FW.amt = FW.amt.slice(0, -1); drawAmt(); return; }
      if (v === 'clr') { FW.amt = ''; drawAmt(); return; }
      if (v != null) { if (FW.amt.length < 7 && !(FW.amt === '' && v === '0')) FW.amt += v; drawAmt(); return; }
      if (k === 'ok') {
        if (!FW.amt) { popup('金額を入力してください😊'); return; }
        if (FW.ref && !FW.neg) { popup('返金は「−」で入力してください😊'); return; }
        if (FW.ref && FW.ref.amount && +FW.amt > FW.ref.amount) {
          popup('選んだ品の金額（' + Number(FW.ref.amount).toLocaleString('ja-JP') + '元）より大きくなっています。金額をご確認くださいませ🙇'); return;
        }
        fwStep('pay');
      }
      return;
    }
    if (FW.step === 'pay') {
      var pv = b.getAttribute('data-pay');
      if (pv) {
        if (pv === '振込' && FW.neg) { popup('振込の金額はプラスで入力してください😊'); return; }
        FW.pay = pv; fwStep('conf');
      }
      return;
    }
    if (FW.step === 'conf' && k === 'ok') {
      var who = fwWho();
      $('ubFw').style.display = 'none';
      if (FW.mini) fwMini(FW.mini);   
      if (FW.mini && !FW.sell && !FW.gift) { show('ubNoInv'); return; }
      var of = { action: 'other', label: who ? who + '　' + FW.what : FW.what, amount: fwAmount(), pay: FW.pay };
      if (FW.ref && FW.ref.kind === 'inv' && !FW.ref.voided) of.ref_inv = FW.ref.number;
      ask(of, 'その他を追加しています', function () { show('ubNoInv'); });
      if (fwJojoba() && FW.note) fwNote(of.label, FW.note);   
    }
  });

  var CK = ['c100', 'c50', 'c10', 'c5', 'c1', 'bills'];
  var CP = padKit($('ubCoins'), { c100: { kind: 'int', max: 4, comma: true }, c50: { kind: 'int', max: 4, comma: true },
    c10: { kind: 'int', max: 4, comma: true }, c5: { kind: 'int', max: 4, comma: true }, c1: { kind: 'int', max: 4, comma: true },
    bills: { kind: 'int', max: 6, comma: true } });
  var coinTouched = false, coinTopCel = null;    
  function fillCoins() {
    if (!CP || !D) return;
    var c = D.coins || {};
    var v = { c100: c['100'], c50: c['50'], c10: c['10'], c5: c['5'], c1: c['1'], bills: D.bills };
    for (var i = 0; i < CK.length; i++) CP.set(CK[i], v[CK[i]] == null ? '' : String(v[CK[i]]));
    coinBtns();   
  }
  function coinBtns() {
    var kp = $('ubCoins').querySelector('.ubkp'), on = !!(kp && kp.style.display !== 'none');
    $('ubCoinGo').style.display = on ? 'none' : '';
    var phone = !(typeof SZ_PCKEYS_ !== 'undefined' && SZ_PCKEYS_.pc);
    $('ubCoins').classList.toggle('ubphone', phone);
    $('ubCoinOkW').style.display = 'none';   
    if (!on && $('ubCoinHint')) $('ubCoinHint').style.display = 'none';
    if (on) { var sb = $('ubCoins').querySelector('.ubbox.sel'), cel = sb && sb.closest('.ubcell');
      var hint = $('ubCoinHint'); if (!hint) { hint = document.createElement('div'); hint.id = 'ubCoinHint'; hint.className = 'ubchint'; }
      hint.textContent = phone ? '下のボタンを押して数字を入れ、\nOKボタンを押してください😊' : '⌨️ キーボードで数字を入力してください😊（BackSpaceで1文字削除）';
      hint.style.display = '';
      if (cel && cel.nextSibling !== hint) cel.parentNode.insertBefore(hint, cel.nextSibling);
      if (hint.nextSibling !== kp) hint.parentNode.insertBefore(kp, hint.nextSibling);
      if (kp.nextSibling !== $('ubCoinOkW')) kp.parentNode.insertBefore($('ubCoinOkW'), kp.nextSibling);
      $('ubCoins').style.paddingBottom = '';   
      if (cel && cel !== coinTopCel) { coinTopCel = cel; setTimeout(function () { try {
        window.scrollTo(0, 0);
      } catch (e) {} }, 80); } }
    if (!on) { coinTopCel = null; $('ubCoins').style.paddingBottom = ''; }
    var cc = (D && D.coins) || {}, had = (D && D.bills != null) || ['100', '50', '10', '5', '1'].some(function (k) { return cc[k] != null; });
    $('ubCoinGo').textContent = had ? '以上の内容で修正' : '以上の内容で入力';
    $('ubCoinGo').style.background = had ? '#2563eb' : '';
    var cs = $('ubCoins').querySelectorAll('.ubcell');
    for (var i = 0; i < cs.length; i++) { cs[i].style.visibility = ''; cs[i].style.display = (!on || cs[i].querySelector('.ubbox.sel')) ? '' : 'none'; }
  }
  $('ubCoins').addEventListener('click', function (e) { if (e.target.closest('.ubkp')) coinTouched = true; setTimeout(coinBtns, 0); });
  $('ubCoins').addEventListener('ubpadclose', function () { coinBtns(); });   
  $('ubGoCoins').addEventListener('click', function () {
    coinTouched = false; fillCoins(); CP.close(); coinBtns(); show('ubCoins');
  });
  $('ubCoinGo').addEventListener('click', function () {
    CP.close();
    var f = { action: 'coins' }, any = false;
    for (var i = 0; i < CK.length; i++) if (CP.raw(CK[i]) !== '') { f[CK[i]] = parseInt(CP.raw(CK[i]), 10); any = true; }
    if (!any) { popup('枚数を入力してください😊'); return; }
    ask(f, '小銭を書いています');
  });
  $('ubCoinBack').addEventListener('click', function (e) { e.preventDefault(); show('ubMenu'); });
  $('ubGoInv').addEventListener('click', function () { show('ubInv'); });
  $('ubGoNoInv').addEventListener('click', function () { show('ubNoInv'); });
  if ($('ubGoVoid')) $('ubGoVoid').addEventListener('click', function () { show('ubVoid'); });
  var AUTH = null, AUTHDONE = false;
  var AUTHWAIT = false, AUTHERR = false, VOIDS_INFLIGHT = false;
  if ((window.__SZ_ROLE_ || '') === '開発') $('ubGoAuth').style.display = '';
  function fetchAuth(fresh, after) {
    jsonp({ action: 'data', name: 'uriagebook_voids.json' }, function (p) {
      if (fresh) AUTHWAIT = false;
      if (p && p.items && !(AUTH && String(p.at || '') < String(AUTH.at || ''))) AUTH = p;
      else if (fresh) AUTHERR = true;
      if (fresh && AUTH && authAgeMin() > 5) AUTHERR = true;   
      drawAuth();
      if (after) after();
    });
  }
  function authAgeMin() {
    var t = AUTH && AUTH.at ? Date.parse(String(AUTH.at).replace(' ', 'T') + '+08:00') : NaN;
    return isNaN(t) ? 1e9 : (Date.now() - t) / 60000;
  }
  function reloadAuth() {
    AUTHWAIT = true; AUTHERR = false; drawAuth();
    ask({ action: 'voidlist' }, '', null, true);
  }
  function authFailed() { AUTHWAIT = false; AUTHERR = true; drawAuth(); }
  function drawAuth() {
    var top = AUTHWAIT ? '<div class="ubnone">最新の作廢を読んでいます。少し待っててくださいね🥺</div>'
      : (AUTHERR ? '<div class="ubnone">最新の作廢を読み込めませんでした。再読込してください🙇</div>' : '');
    if (!AUTH) { $('ubAuths').innerHTML = top || '<div class="ubnone">読み込み中です…</div>'; return; }
    $('ubWhen5').textContent = String(AUTH.at || '').slice(5, 16).replace('-', '/') + ' 時点';
    var h = top, AUTHP = ubVsGet_();
    if (!AUTH.items.length && !AUTHWAIT) h += '<div class="ubnone">認証を待っている作廢はありません😊</div>';
    for (var i = 0; i < AUTH.items.length; i++) {
      var x = AUTH.items[i], d = x.day.slice(5).replace('-', '/').replace(/^0/, '');
      h += '<div class="ubac' + (AUTHP[x.number] ? ' pend' : '') + '" data-i="' + i + '">' +
        '<div class="t1">' + esc(x.number.replace(/^([A-Z]{2})/, '$1-') + '　' + d + ' ' + x.time) + '</div>' +   
        '<div class="t2">' + esc(((x.num || '') + ' ' + (x.name || '')).trim() + '　' + yen(x.amount) + (x.who ? '\n記録：' + x.who + 'さん（理由：' + (x.reason || '―') + '）' : '')) + '</div>' +
        (x.memo ? '' : '<div class="ck ng">✕ 売上表に作廢のメモがありません</div>') +
        (x.row_in_prod ? '<div class="ck ng">✕ 本番の売上表に売上の行が残っています</div>' : '') +
        (AUTHP[x.number] ? '<div class="ck">作廢を送っています…</div>' : (AUTHWAIT ? '' : '<button type="button" class="go" data-a="auth">認証して作廢</button>')) + '</div>';
    }
    var DN = AUTH.done || [];
    h += '<button type="button" class="ubdonebtn" data-a="done"><span>直近2か月の作廢（' + DN.length + '件）</span><span>' + (AUTHDONE ? '▲ 閉じる' : '▼ 表示') + '</span></button>';
    if (AUTHDONE) {
      h += '<div class="uboth">';
      if (!DN.length) h += '<div class="r"><span>直近2か月の作廢はありません</span></div>';
      for (var j = 0; j < DN.length; j++) {
        var y = DN[j];
        h += '<div class="r"><span>' + esc(y.day.slice(5).replace('-', '/').replace(/^0/, '') + ' ' + (y.time || '') + '　' + y.number.replace(/^([A-Z]{2})/, '$1-') + '　' + ((y.num || '') + ' ' + (y.name || '')).trim()) + '</span><span>' + yen(y.amount) + '</span></div>';
      }
      h += '</div>';
    }
    $('ubAuths').innerHTML = h;
  }
  function openAuth(x) {
    var rs = '開錯';
    var warn = (!x.memo || x.row_in_prod) ? '⚠️ 売上表と食い違いがあります。ご確認くださいませ🙇\n' : '';
    var m = document.createElement('div'); m.className = 'ubmask'; m.id = 'ubMask';
    var R2 = AUTH.reasons || { '打ち間違い': '開錯' }, rb = '';
    for (var k in R2) rb += '<button type="button" data-r="' + esc(R2[k]) + '" class="' + (R2[k] === rs ? 'on' : '') + '">' + esc(R2[k]) + '<br><span style="font-size:13px">（' + esc(k) + '）</span></button>';
    m.innerHTML = '<div class="ubpick"><div class="h">' + esc(x.number.replace(/^([A-Z]{2})/, '$1-') + '　' + ((x.num || '') + ' ' + (x.name || '')).trim() + '　' + yen(x.amount)) + '</div>' +
      '<div class="s">' + esc(warn + '認証すると国税局に直接届き、元に戻せません。\n作廢の理由を選択してください😊') + '</div>' +
      '<div class="ubrsn">' + rb + '</div>' +
      '<button type="button" class="go red" data-a="send">認証して作廢する</button><button type="button" class="x" data-a="close">閉じる</button></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (ev) {
      if (ev.target === m) { closePick(); return; }
      var b = ev.target.closest('button'); if (!b) return;
      if (b.getAttribute('data-r')) {
        rs = b.getAttribute('data-r');
        var bs = m.querySelectorAll('.ubrsn button'); for (var i = 0; i < bs.length; i++) bs[i].classList.toggle('on', bs[i] === b);
        return;
      }
      var a = b.getAttribute('data-a');
      if (a === 'close') { closePick(); return; }
      if (a !== 'send') return;
      closePick();
      popup(x.number.replace(/^([A-Z]{2})/, '$1-') + '（' + yen(x.amount) + '）\n理由「' + rs + '」で、発票サイトで作廢します。\nよろしいでしょうか？😊', {
        cancel: true, onYes: function () {
          ubVsSet_(x.number, true); drawAuth();
          ask({ action: 'voidsend', number: x.number, site_reason: rs }, '作廢を送っています');
        }
      });
    });
  }
  $('ubAuths').addEventListener('click', function (e) {
    if (AUTH && e.target.closest('button[data-a="done"]')) { AUTHDONE = !AUTHDONE; drawAuth(); return; }
    if (!AUTH || !e.target.closest('button[data-a="auth"]')) return;
    var c = e.target.closest('.ubac'); if (!c) return;
    var x = AUTH.items[parseInt(c.getAttribute('data-i'), 10)]; if (x) openAuth(x);
  });
  $('ubGoAuth').addEventListener('click', function () {
    show('ubAuth'); AUTH = null; AUTHDONE = false; AUTHERR = false;
    AUTHWAIT = VOIDS_INFLIGHT; drawAuth();
    fetchAuth(false, function () {
      if (!VOIDS_INFLIGHT && authAgeMin() > 5) reloadAuth();
    });
  });
  $('ubReload5').addEventListener('click', function () { if (!AUTHWAIT) reloadAuth(); });
  $('ubAuthBack').addEventListener('click', function (e) { e.preventDefault(); show('ubMenu'); });
  $('ubVoidBack').addEventListener('click', function (e) { e.preventDefault(); show('ubMenu'); });
  $('ubInvBack').addEventListener('click', function (e) { e.preventDefault(); show('ubMenu'); });
  $('ubNoInvBack').addEventListener('click', function (e) { e.preventDefault(); show('ubMenu'); });

  var PL = null, PDAY = '', CUR = null, PKB = null, LASTR = null;
  if ((window.__SZ_ROLE_ || '') === '開発') $('ubGoPay').style.display = '';
  function askDev(fields, cb) {
    devKey(function (ex) {
      for (var ek in ex) fields[ek] = ex[ek];
      jsonp({ action: 'submit', key: C.key, op: 'uriagebook', who: window.__SZ_WHO_ || '', role: window.__SZ_ROLE_ || '',
              device: window.__SZ_DEVICE_ || '', fields: JSON.stringify(fields) }, function (r) {
        if (!r || !r.ok || !r.id) { cb(false, '通信エラーです。もう一度試してもらえると嬉しいです🙇'); return; }
        var n = 0;
        (function poll() {
          if (++n > 300) { cb(false, '時間切れです。もう一度試してもらえると嬉しいです🙇'); return; }
          jsonp({ action: 'status', key: C.key, id: r.id }, function (s) {
            if (!s || !s.ok || s.status === 'pending' || s.status === 'running' || s.status === 'queued' || s.status === '') { setTimeout(poll, 1000); return; }
            cb(s.status === 'done', s.result || '');
          });
        })();
      });
    });
  }
  function payDayStr(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function lineSum(l) { return (parseInt(l.unit, 10) || 0) * (l.timing === 'まとめ' ? (parseInt(l.qty, 10) || 1) : l.timing === '両方' ? 2 : 1); }
  function tWord(l) { return l.timing === 'まとめ' ? (l.qty || 1) + '回分' : l.timing === '両方' ? '当日、次回分' : l.timing === '本日分' ? (/トラ|初回/.test(l.label || '') ? '' : '当日分') : (l.timing === '体験' ? '' : l.timing); }
  var CYCLE = { '本日分': '次回分', '次回分': '両方', '両方': '本日分' };
  function loadPay() {
    $('ubPays').innerHTML = '<div class="ubnone">予約を読んでいます…</div>';
    $('ubPayDay').textContent = PDAY.slice(5).replace('-', '/').replace(/^0/, '');
    askDev({ action: 'paylist', day: PDAY }, function (ok, msg) {
      if (!ok) { $('ubPays').innerHTML = '<div class="ubnone">' + esc(msg || '読み込めませんでした') + '</div>'; return; }
      jsonp({ action: 'data', name: 'uriagebook_paylist.json' }, function (p) { if (p && p.people) { PL = p; drawPay(); } });
    });
  }
  function startTotal(p) { return p.lines.concat(p.next).filter(function (x) { return x.on; }).reduce(function (a, x) { return a + lineSum(x); }, 0); }
  function drawPay() {
    var h = '';
    if (!PL.people.length) h += '<div class="ubnone">この日の予約はありません</div>';
    for (var i = 0; i < PL.people.length; i++) {
      var p = PL.people[i], tot = startTotal(p), iss = p.issued || [];
      var badge = iss.length ? '<span class="ubpbd done">お会計済み ' + iss.length + '枚</span>'
        : p.cert ? '<span class="ubpbd cert">購入証明書あり</span>'
        : p.state === '支払い済み' ? '<span class="ubpbd paid">支払い済み</span>' : p.state === '未払い' ? '<span class="ubpbd unpaid">未払い</span>' : '';
      h += '<div class="ubac ubpc' + (iss.length ? ' pend' : '') + '" data-i="' + i + '"><div class="ubpch"><span class="t1">' + esc(p.name || '（お名前なし）') + '</span>' + badge + '</div>' +
        '<div class="ubpcs"><span>' + esc(p.time + '　' + (p.num || '番号なし')) + '</span><span class="ubpamt">' + (tot ? yen(tot) : '―') + '</span></div></div>';
    }
    $('ubPays').innerHTML = h;
  }
  function openCheckout(p) {
    var lines = [];
    (p.lines || []).forEach(function (x) { lines.push(cp(x)); });
    (p.next || []).forEach(function (x) { if (x.on) lines.push(cp(x)); });
    CUR = { p: p, num: p.num || '', name: p.name || '', lines: lines,
            pay: (p.cert && p.cert.method) || (p.num && !p.lines.length && p.next.length ? '振込' : ''),
            buyer: '', useBuyer: false };
    show('ubPayF'); drawCheckout();
  }
  function cp(x) { return { key: x.key || '', label: x.label, cat: x.cat, timing: x.timing, unit: x.unit || '', qty: x.qty || 1, on: !!x.on, def: !!x.on, note: '', kind: x.kind || '' }; }
  function curTotal() { return CUR.lines.filter(function (l) { return l.on; }).reduce(function (a, l) { return a + lineSum(l); }, 0); }
  function drawCheckout() {
    var p = CUR.p, h = '';
    var st = p.state === '支払い済み' ? '<span class="ubpbd paid">予約メモ：支払い済み</span>' : p.state === '未払い' ? '<span class="ubpbd unpaid">予約メモ：未払い</span>' : '';
    h += '<div class="ubpwho"><div><div class="ubpnm">' + esc(CUR.name || '（お名前なし）') + '</div><div class="ubpnum">' + esc(CUR.num || '番号なし') + '</div></div>' + st + '</div>';
    if (p.state === '支払い済み' && !p.cert) h += '<div class="ubpnote">当日分はお支払い済みです。払うのは次回分・まとめ買いだけです</div>';
    if (p.notice && !p.cert) h += '<div class="ubpnote">' + (p.notice.has
      ? '前日お知らせ（' + esc(p.notice.at) + ' 送信）で伝えた明日のお支払い：合計 ' + yen(p.notice.total) +
        (p.notice.prepaid ? '（払い済み ' + yen(p.notice.prepaid) + ' を引いた金額）' : '') +
        (p.notice.shave ? '<br>剃毛代 ' + yen(p.notice.shave) + ' は発票の対象外です。売上帳簿の「發票なしの売上」で入力してください😊' : '') +
        (p.notice.separate ? '<br>デザ眉・まつエク ' + yen(p.notice.separate) + ' は別会計です' : '')
      : '前日お知らせ（' + esc(p.notice.at) + ' 送信）では、今日のお支払いはありません') + '</div>';
    if (p.cert) h += '<div class="ubpnote cert">購入証明書（' + esc(p.cert.at) + ' 印刷）の内容です：' + esc(p.cert.summary) +
      (p.cert.mode === 'part' ? '<br>一部払い＝今日のお支払いは入金分だけです（未払い残金 ' + yen(p.cert.unpaid) + '）' : '') + '</div>';
    h += '<div class="ubplist">';
    if (!CUR.lines.length) h += '<div class="ubnone">お会計の行がありません。下の「＋」から追加してください😊</div>';
    CUR.lines.forEach(function (l, i) {
      h += '<div class="ubpl' + (l.on ? ' on' : '') + '" data-l="' + i + '"><button type="button" class="ubpck" data-ck="' + i + '">' + (l.on ? '✓' : '') + '</button>' +
        '<div class="ubplt" data-ed="' + i + '"><span class="nm">' + esc(l.label) + '</span>' + (tWord(l) ? '<span class="tm' + (CYCLE[l.timing] ? ' cy' : '') + '"' + (CYCLE[l.timing] ? ' data-tp="' + i + '"' : '') + '>' + esc(tWord(l)) + '</span>' : '') +
        (l.note ? '<span class="dc">' + esc(l.note) + '</span>' : '') + '</div><div class="ubpla" data-ed="' + i + '">' + (l.unit ? yen(lineSum(l)) : '<span class="nf">金額を入力</span>') + '</div></div>';
    });
    h += '</div>';
    var nx = (p.next || []).filter(function (x) { return !CUR.lines.some(function (l) { return l.key && l.key === x.key; }); });
    h += '<div class="ubpadds">';
    if (nx.length) h += '<button type="button" data-add="next">＋ 次回分' + (p.next_day ? '（' + esc(p.next_day.slice(5).replace('-', '/').replace(/^0/, '')) + 'の予約）' : '') + '</button>';
    h += '<button type="button" data-add="menu">＋ メニューから追加</button>' +
      '<button type="button" data-add="free">＋ 自由に入力</button></div>';
    h += '<div class="ubptot">合計 ' + yen(curTotal()) + '</div>';
    h += '<div class="ubpay" id="ubPFpay">' + PAYS.map(function (v) { return '<button type="button" data-pay="' + esc(v) + '" class="' + (CUR.pay === v ? 'on' : '') + '">' + esc(v === '街口支付' ? '街口' : v) + '</button>'; }).join('') + '</div>';
    var bid = CUR.buyer || p.buyer || '';
    h += '<button type="button" class="ubpbuy' + (CUR.useBuyer ? ' on' : '') + '" data-buyer="1">' + (CUR.useBuyer ? '✓ ' : '') + '会社名義で出す' + (bid ? '（統一編號 ' + esc(bid) + '）' : '') + '</button>';
    h += '<button type="button" class="exgo" id="ubPFgo">発票を出す（テスト）</button>';
    $('ubPFbody').innerHTML = h;
  }
  function chipPick(title, items, onPick) {
    var m = document.createElement('div'); m.className = 'ubmask'; m.id = 'ubMask';
    m.innerHTML = '<div class="ubpick"><div class="h">' + esc(title) + '</div><div class="ubchips">' +
      items.map(function (x, i) { return '<button type="button" class="ubchip" data-i="' + i + '">' + esc(x.t) + '</button>'; }).join('') +
      '</div><button type="button" class="x" data-a="close">閉じる</button></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (ev) {
      if (ev.target === m) { closePick(); return; }
      var b = ev.target.closest('button'); if (!b) return;
      if (b.getAttribute('data-a') === 'close') { closePick(); return; }
      var i = b.getAttribute('data-i'); if (i == null) return;
      closePick(); onPick(items[+i]);
    });
  }
  function partPriceOld_(x) { var g = CUR.p.gender || (String(CUR.num).charAt(0) === 'M' ? '男' : '女'); return (g === '男' ? x.m : x.f) || x.f || x.m || ''; }
  function sexOf() { var g = CUR.p.gender || ''; if (!g) g = String(CUR.num).charAt(0) === 'M' ? '男' : String(CUR.num).charAt(0) === 'F' ? '女' : ''; return g; }
  function menuLabel(it, pr) {
    var t = pr.t === '通常' ? '' : pr.t.replace(/[\[\]]/g, '').replace('トライアル', 'トラ').replace('キャンペーン', 'キャ');
    return (it.label + (t ? ' ' + t : '')).slice(0, 40);
  }
  function pickMenu(onPick) {
    var M = (PL && PL.menu) || [], sx = sexOf(), groups = [];
    M.forEach(function (x) { if (groups.indexOf(x.g) < 0) groups.push(x.g); });
    if (!groups.length) { popup('メニューを読み込めていません。一覧に戻ってから、もう一度試してもらえると嬉しいです🙇'); return; }
    chipPick('メニューから追加', groups.map(function (g) { return { t: g }; }), function (gg) {
      var items = M.filter(function (x) { return x.g === gg.t && x.prices.some(function (q) { return !sx || q.sex === '共通' || q.sex === sx; }); });
      chipPick(gg.t, items.map(function (x) { return { t: x.label, x: x }; }), function (ii) {
        var ps = ii.x.prices.filter(function (q) { return !sx || q.sex === '共通' || q.sex === sx; });
        if (ps.length === 1) { onPick(ii.x, ps[0]); return; }
        chipPick(ii.x.label + '（値段を選択してください😊）', ps.map(function (q) { return { t: q.t + '　' + Number(q.a).toLocaleString() + '元', q: q }; }), function (pp) { onPick(ii.x, pp.q); });
      });
    });
  }
  function freeLine() {
    var m = document.createElement('div'); m.className = 'ubmask'; m.id = 'ubMask';
    m.innerHTML = '<div class="ubpick"><div class="h">自由に入力</div><div class="s">内容（発票の明細・40文字まで）</div><input id="ubFreeT" maxlength="40" class="ubpfree">' +
      '<div class="s">種類（発票に印字されます）</div><div class="ubpseg" id="ubFreeC"></div>' +
      '<div class="s">金額</div><div class="ubrow"><div class="ubbox" data-pk="u" data-ph="押して入力"></div></div>' +
      '<button type="button" class="go" data-a="ok" style="margin-top:12px">追加する</button><button type="button" class="x" data-a="close">閉じる</button></div>';
    document.body.appendChild(m);
    var PF = padKit(m.querySelector('.ubpick'), { u: { kind: 'int', max: 6, comma: true, open: true } }); PF.open('u');
    var FC = { 'cat': '脫毛', 'hand': false };
    var FCN = { '脫毛': '脱毛', 'パリジェンヌ': 'パリ', 'プロセル': 'プロセル', 'フェイシャル': 'フェイシャル', 'よもぎ': 'よもぎ', '商品': '商品' };
    function guessCat(t) { return /よもぎ/.test(t) ? 'よもぎ' : /プロセル|頭皮|肌/.test(t) ? 'プロセル' : /パリ|リペア|ラッシュ/.test(t) ? 'パリジェンヌ' : /ハイドラ|マツヤニ/.test(t) ? 'フェイシャル' : /ホホバ|オイル|商品/.test(t) ? '商品' : '脫毛'; }
    function drawCat() { $('ubFreeC').innerHTML = Object.keys(FCN).map(function (c) {
      return '<button type="button" data-fc="' + c + '" style="flex:1 1 30%" class="' + (FC.cat === c ? 'on' : '') + '">' + FCN[c] + '</button>'; }).join(''); }
    drawCat();
    $('ubFreeT').addEventListener('input', function () { if (!FC.hand) { FC.cat = guessCat(this.value); drawCat(); } });
    m.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (ev.target === m || (b && b.getAttribute('data-a') === 'close')) { closePick(); return; }
      if (b && b.hasAttribute('data-fc')) { FC.cat = b.getAttribute('data-fc'); FC.hand = true; drawCat(); return; }
      if (!b || b.getAttribute('data-a') !== 'ok') return;
      var t = $('ubFreeT').value.trim(), u = PF.raw('u');
      if (!t) { popup('内容を入力してください😊'); return; }
      if (!(parseInt(u, 10) > 0)) { popup('金額を入力してください😊'); return; }
      CUR.lines.push({ key: '', label: t, cat: FC.cat, timing: '', unit: u, qty: 1, on: true, note: '', kind: '' });
      closePick(); drawCheckout();
    });
  }
  function editLine(i) {
    var l = CUR.lines[i], m = document.createElement('div'); m.className = 'ubmask'; m.id = 'ubMask';
    var w = { timing: l.timing, unit: l.unit, qty: l.qty || 1, note: l.note, base: l.unit };
    function body() {
      var h = '<div class="h">' + esc(l.label) + '</div><div class="ubpseg">' + ['本日分', '次回分', '両方', '体験', 'まとめ'].map(function (t) {
        return '<button type="button" data-tm="' + t + '" class="' + (w.timing === t ? 'on' : '') + '">' + ({ 'まとめ': 'まとめ買い', '両方': '当日、次回分', '本日分': '当日分' }[t] || t) + '</button>'; }).join('') + '</div>';
      if (w.timing === 'まとめ') h += '<div class="s">回数</div><div class="ubpseg">' + [3, 4, 5, 8, 10].map(function (q) {
        return '<button type="button" data-q="' + q + '" class="' + (+w.qty === q ? 'on' : '') + '">' + q + '回</button>'; }).join('') + '</div>';
      h += '<div class="s">' + (w.timing === 'まとめ' ? '1回あたりの金額' : '金額') + '</div><div class="ubrow"><div class="ubbox" data-pk="u" data-ph="押して入力"></div></div>';
      h += '<div class="s">割引（押すと金額から引きます）</div><div class="ubchips">' + (PL ? PL.discounts : []).map(function (d, k) {
        return '<button type="button" class="ubchip" data-dc="' + k + '">' + esc(d.label) + '</button>'; }).join('') +
        (w.note ? '<button type="button" class="ubchip" data-dc="x">割引を取り消す</button>' : '') + '</div>';
      if (w.note) h += '<div class="ubpnote">' + esc(w.note) + '</div>';
      h += '<button type="button" class="go" data-a="ok" style="margin-top:12px">OK</button>' +
        '<button type="button" class="x" data-a="del" style="color:#b91c1c">この行を削除する</button><button type="button" class="x" data-a="close">閉じる</button>';
      m.innerHTML = '<div class="ubpick">' + h + '</div>';
      PKB = padKit(m.querySelector('.ubpick'), { u: { kind: 'int', max: 6, comma: true, open: true } }, function () { w.unit = PKB.raw('u'); });
      PKB.set('u', w.unit); PKB.open('u');
    }
    document.body.appendChild(m); body();
    m.addEventListener('click', function (ev) {
      if (ev.target === m) { closePick(); return; }
      var b = ev.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-tm')) { w.timing = b.getAttribute('data-tm'); if (w.timing === 'まとめ' && (+w.qty || 1) < 2) w.qty = 5; body(); return; }
      if (b.hasAttribute('data-q')) { w.qty = +b.getAttribute('data-q'); body(); return; }
      if (b.hasAttribute('data-dc')) {
        var k = b.getAttribute('data-dc'), u = parseInt(w.unit, 10) || 0;
        if (k === 'x') { w.unit = w.base; w.note = ''; body(); return; }
        var d = PL.discounts[+k]; if (!u) { popup('先に金額を入力してください😊'); return; }
        w.unit = String(d.half ? Math.round(u / 2) : Math.max(0, u - (d.minus || 0))); w.note = d.label; body(); return;
      }
      var a = b.getAttribute('data-a');
      if (a === 'close') { closePick(); return; }
      if (a === 'del') { closePick(); CUR.lines.splice(i, 1); drawCheckout(); return; }
      if (a === 'ok') { l.timing = w.timing; l.unit = w.unit; l.qty = w.qty; l.note = w.note; l.on = true; closePick(); drawCheckout(); }
    });
  }
  $('ubPayF').addEventListener('click', function (e) {
    var tp = e.target.closest('[data-tp]');
    if (tp && CUR) { var lt = CUR.lines[+tp.getAttribute('data-tp')]; lt.timing = CYCLE[lt.timing] || lt.timing; lt.on = true; drawCheckout(); return; }
    var b = e.target.closest('button,[data-ed]'); if (!b || !CUR) return;
    if (b.hasAttribute('data-ck')) { var l = CUR.lines[+b.getAttribute('data-ck')]; l.on = !l.on; drawCheckout(); return; }
    if (b.hasAttribute('data-ed')) { editLine(+b.getAttribute('data-ed')); return; }
    if (b.hasAttribute('data-pay')) { CUR.pay = b.getAttribute('data-pay'); drawCheckout(); return; }
    if (b.hasAttribute('data-buyer')) {
      if (CUR.useBuyer) { CUR.useBuyer = false; drawCheckout(); return; }
      if (CUR.buyer || CUR.p.buyer) { CUR.buyer = CUR.buyer || CUR.p.buyer; CUR.useBuyer = true; drawCheckout(); return; }
      var m = document.createElement('div'); m.className = 'ubmask'; m.id = 'ubMask';
      m.innerHTML = '<div class="ubpick"><div class="h">会社の番号（統一編號・8けた）</div><div class="ubrow"><div class="ubbox" data-pk="b" data-ph="押して入力"></div></div>' +
        '<button type="button" class="go" data-a="ok" style="margin-top:12px">OK</button><button type="button" class="x" data-a="close">閉じる</button></div>';
      document.body.appendChild(m);
      var PB = padKit(m.querySelector('.ubpick'), { b: { kind: 'int', max: 8, open: true } }); PB.open('b');
      m.addEventListener('click', function (ev) {
        var bb = ev.target.closest('button'); if (ev.target === m || (bb && bb.getAttribute('data-a') === 'close')) { closePick(); return; }
        if (bb && bb.getAttribute('data-a') === 'ok') { var v = PB.raw('b'); if (v.length !== 8) { popup('統一編號は8けたです🙇'); return; } CUR.buyer = v; CUR.useBuyer = true; closePick(); drawCheckout(); }
      });
      return;
    }
    var ad = b.getAttribute('data-add');
    if (ad === 'next') {
      var nx = (CUR.p.next || []).filter(function (x) { return !CUR.lines.some(function (l) { return l.key && l.key === x.key; }); });
      chipPick('次回分を追加', nx.map(function (x) { return { t: x.label + (x.unit ? '　' + x.unit + '元' : ''), x: x }; }), function (it) {
        var c = cp(it.x); c.on = true; c.timing = '次回分'; CUR.lines.push(c); drawCheckout(); });
      return;
    }
    if (ad === 'menu') { pickMenu(function (it, pr) {
        CUR.lines.push({ key: '', label: menuLabel(it, pr), cat: it.cat, timing: /セット|まとめ|コース総額/.test(pr.t) ? '' : '本日分', unit: pr.a, qty: 1, on: true, note: '', kind: '' });
        drawCheckout(); }); return; }
    if (ad === 'free') { freeLine(); return; }
    if (b.id !== 'ubPFgo') return;
    issue(false);
  });
  function issue(force) {
    var ls = CUR.lines.filter(function (l) { return l.on; });
    if (!ls.length) { popup('チェックの付いた行がありません。出す行にチェックを付けてください😊'); return; }
    var miss = ls.filter(function (l) { return !(parseInt(l.unit, 10) > 0); });
    if (miss.length) { popup('「' + miss[0].label + '」の金額が入っていません。行を押して入力してください😊'); return; }
    if (!CUR.pay) { popup('支払方法を選択してください😊'); return; }
    if (!CUR.num) { popup('顧客番号が入っていません🙇'); return; }
    var items = ls.map(function (l) { return { key: l.key, label: l.label, cat: l.cat, timing: l.timing, unit: l.unit, qty: l.qty, note: l.note }; });
    var go = function () {
      $('ubPRbody').innerHTML = '<div class="ubnone">確認しています…</div>'; show('ubPayR');
      askDev({ action: 'paytest', day: PDAY, num: CUR.num, name: CUR.name, pay: CUR.pay, buyer: CUR.useBuyer ? (CUR.buyer || CUR.p.buyer || '') : '',
               force: force ? 1 : '', items_json: JSON.stringify(items) }, function (ok, msg) {
        if (!ok) { show('ubPayF'); popup(msg || '確認できませんでした。もう一度試してもらえると嬉しいです🙇'); return; }
        if (String(msg).indexOf('DUP:') === 0) { show('ubPayF'); popup(String(msg).slice(4), { cancel: true, onYes: function () { issue(true); } }); return; }
        jsonp({ action: 'data', name: 'uriagebook_paytest.json' }, function (o) { drawResult(o); });
      });
    };
    if (force) { go(); return; }
    popup('合計 ' + yen(curTotal()) + '（' + CUR.pay + '）で発票を出します。\n※テストのため、発票サイトには送らず、印刷も売上表への書き込みもしません。', { cancel: true, onYes: go });
  }
  function drawResult(o) {
    if (!o || !o.invoice) { $('ubPRbody').innerHTML = '<div class="ubnone">結果を表示できませんでした。もう一度試してもらえると嬉しいです🙇</div>'; return; }
    LASTR = o;
    CUR.lines = CUR.lines.filter(function (l) { return !l.on && (l.def || !l.key); });
    CUR.lines.forEach(function (l) { l.on = true; });
    var v = o.invoice, s = o.sheet, h = '';
    h += '<div class="ubtest">テストのため、発票サイトには送っていません。印刷も売上表への書き込みもしていません</div>';
    h += '<div class="ubac"><div class="t1">発票（本番ならこの内容で印刷）</div><div class="t2">' + esc(
      '備註：' + (v.mainRemark || '（なし）') + (v.buyerIdentifier ? '　統一編號：' + v.buyerIdentifier : '') + '\n' +
      v.items.map(function (r) { return '・' + r.remark1 + '　' + r.itemAmount.toLocaleString() + '元（' + r.itemNo + '／印字「' + r.itemName + '」' + (r.quantity > 1 ? '・' + r.unitPrice + '元×' + r.quantity : '') + '）'; }).join('\n') +
      '\n合計 ' + Number(v.totalAmount).toLocaleString() + '元') + '</div></div>';
    var g = o.gwis;
    if (g) h += '<div class="ubac"><div class="t1">発票サイトに送る内容（開立の画面と同じ）</div><div class="t2">' + esc(
      '会社：' + g.company + '\n種類：' + g.type + '\n発票機：' + g.printer + '\n備註：' + (g.remark || '（なし）') +
      (g.buyer ? '\n統一編號：' + g.buyer : '') + '\n' +
      g.rows.map(function (r) { return '・' + r.itemNo + '（印字「' + r.itemName + '」）' + r.unitPrice + '元×' + r.quantity + '＝' + r.amount + '元　明細「' + r.remark1 + '」'; }).join('\n') +
      '\n売上 ' + g.salesAmount + '元・税額 ' + g.taxAmount + '元・合計 ' + g.totalAmount + '元' +
      '\n送信：' + (g.sent ? '送りました' : '送っていません（' + g.why + '）') +
      (g.errors && g.errors.length ? '\n確認：' + g.errors.join('／') : '')) + '</div></div>';
    h += '<div class="ubac"><div class="t1">売上表（本番なら発票を出した時にこの1行を自動で追加）</div><div class="t2">' + esc(
      'A 発票番号：' + s.A + '\nB 顧客番号：' + (s.B || '（なし）') + '\nC 顧客名：' + (s.C || '（なし）') + '\nD 支払方法：' + (s.D || '（なし）') + '\nE 明細：' + String(s.E || '').split('\n').join('\n　　') + '\nF 合計：' + Number(s.F).toLocaleString() + '元' +
      (o.sheet_write ? '\n書き込み：' + (o.sheet_write.written ? '書きました' : '書いていません（' + (o.sheet_write.why || o.sheet_write.lock) + '）') : '')) + '</div></div>';
    if (CUR.lines.length) h += '<button type="button" class="exgo" id="ubPRnext" style="background:#2C7A99">残りの' + CUR.lines.length + '行で次の発票を出す</button>';
    h += '<button type="button" class="exgo" id="ubPRlist">一覧に戻る</button>';
    $('ubPRbody').innerHTML = h;
  }
  $('ubPayR').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.id === 'ubPRnext') { CUR.pay = ''; show('ubPayF'); drawCheckout(); return; }
    if (b.id === 'ubPRlist') { show('ubPay'); loadPay(); }
  });
  $('ubPays').addEventListener('click', function (e) {
    var c = e.target.closest('[data-i]'); if (!c || !PL) return;
    openCheckout(PL.people[parseInt(c.getAttribute('data-i'), 10)]);
  });
  $('ubPayCust').addEventListener('click', function () {
    var m = document.createElement('div'); m.className = 'ubmask'; m.id = 'ubMask';
    m.innerHTML = '<div class="ubpick"><div class="h">予約にないお会計</div><div class="s">顧客番号を入力してください😊</div>' +
      '<div class="ubrow"><div class="ubbox" data-pk="v" data-ph="押して入力"></div></div><div class="ubpn" id="ubPCname" style="display:none"></div>' +
      '<button type="button" class="go" data-a="ok" style="margin-top:12px">候補を出す</button><button type="button" class="x" data-a="close">閉じる</button></div>';
    document.body.appendChild(m);
    var PC = padKit(m.querySelector('.ubpick'), { v: { kind: 'num', max: 4, open: true } }, function () {
      var el = $('ubPCname'), fn = nameOf(PC.get('v'));
      if (fn) { el.className = 'ubpn'; el.textContent = '顧客名：' + fn; el.style.display = ''; }
      else if (PC.raw('v') && szName_.ready()) { el.className = 'ubnf'; el.textContent = '該当する顧客が存在しません'; el.style.display = ''; }
      else el.style.display = 'none';
    });
    PC.set('v', ''); PC.open('v');
    m.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (ev.target === m || (b && b.getAttribute('data-a') === 'close')) { closePick(); return; }
      if (!b || b.getAttribute('data-a') !== 'ok') return;
      var num = PC.get('v'); if (!/^[MF]\d+$/.test(num)) { popup('顧客番号を入力してください😊'); return; }
      closePick(); $('ubPFbody').innerHTML = '<div class="ubnone">候補を作っています…</div>'; show('ubPayF');
      askDev({ action: 'paycust', num: num, day: PDAY }, function (ok, msg) {
        if (!ok) { show('ubPay'); popup(msg || '候補を作成できませんでした。もう一度試してもらえると嬉しいです🙇'); return; }
        jsonp({ action: 'data', name: 'uriagebook_paycust.json' }, function (o) { if (o && o.person) openCheckout(o.person); });
      });
    });
  });
  $('ubGoPay').addEventListener('click', function () { if (!PDAY) PDAY = payDayStr(new Date()); show('ubPay'); loadPay(); });

  if ((window.__SZ_ROLE_ || '') === '開発') $('ubGoSheet').style.display = '';   
  var SHDAY = '', SHREQ = 0, SHGOT = 0;
  function shMsg(t) { var m = $('ubShMsg'); m.textContent = t || ''; m.style.display = t ? '' : 'none'; shFit(); }
  function shFit() {
    var f = $('ubShFrame'); if (f.style.display === 'none') return;
    var top = f.getBoundingClientRect().top;
    f.style.height = Math.max(320, Math.floor(window.innerHeight - top - 10)) + 'px';
    shZoom();
  }
  function shZoom() {
    var f = $('ubShFrame'), d = null;
    try { d = f.contentDocument; } catch (e) {}
    if (!d || !d.documentElement || !(typeof SZ_PCKEYS_ !== 'undefined' && SZ_PCKEYS_ && SZ_PCKEYS_.pc)) return;
    var tb = d.querySelector('table.waffle'); if (!tb) return;
    d.documentElement.style.zoom = '';
    var r0 = tb.getBoundingClientRect(), right = r0.right, bottom = r0.bottom, i, j;
    var ths = tb.querySelectorAll('thead th');
    for (i = 0; i < ths.length; i++) if ((ths[i].textContent || '').trim() === 'P') { right = ths[i].getBoundingClientRect().right; break; }   
    var trs = tb.querySelectorAll('tbody tr'), last = null;
    for (i = 0; i < trs.length; i++) {
      var tds = trs[i].querySelectorAll('td');
      for (j = 0; j < tds.length; j++) if (j !== 6 && (tds[j].textContent || '').replace(/[\s\u200b\u00a0\ufeff]/g, '')) { last = trs[i]; break; }
    }
    if (last) bottom = last.getBoundingClientRect().bottom + 24;
    var w = right - r0.left, h = bottom - r0.top;
    if (w <= 0 || h <= 0) return;
    var z = Math.min((f.clientWidth - 18) / w, (f.clientHeight - 18) / h, 2.5);
    d.documentElement.style.zoom = String(Math.max(0.3, Math.round(z * 100) / 100));
  }
  window.addEventListener('resize', shFit);
  $('ubShFrame').addEventListener('load', shZoom);
  function shDraw(v) {
    v = (v && v.data && !v.html && !v.none) ? v.data : v;
    if (!v || !(v.html || v.none)) return false;
    SHDAY = v.day || SHDAY;
    $('ubShDay').textContent = (v.tab || '') + '　' + String(v.at || '').slice(11, 16) + ' 時点';
    var f = $('ubShFrame');
    if (v.none) { f.style.display = 'none'; shMsg('この日の売上表のタブはありません'); return true; }
    f.srcdoc = '<!doctype html><html><head><meta charset="utf-8"><style>' + v.css + '</style></head>' +
      '<body><div class="ritz grid-container" dir="ltr">' + v.html + '</div></body></html>';
    f.style.display = ''; shMsg(''); shFit();
    return true;
  }
  function shDayAdd(n) {
    var t = SHDAY ? new Date(SHDAY + 'T00:00:00') : new Date();
    t.setDate(t.getDate() + n);
    return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2);
  }
  function loadSheet(day) {
    var my = ++SHREQ;
    shMsg('売上表を読んでいます…（20秒ほどかかります）');
    function fail(t) { if (my !== SHREQ) return; shMsg(t || '売上表を読み込めませんでした。りゅうさんに連絡してください🙇'); }
    devKey(function (ex) {
      var fl = { action: 'sheetview' }; if (day) fl.day = day;
      for (var ek in ex) fl[ek] = ex[ek];
      jsonp({ action: 'submit', key: C.key, op: 'uriagebook', who: window.__SZ_WHO_ || '', role: window.__SZ_ROLE_ || '',
              device: window.__SZ_DEVICE_ || '', fields: JSON.stringify(fl) }, function (r) {
        if (!r || !r.ok || !r.id) { fail(''); return; }
        var n = 0, max = (typeof LIMITS !== 'undefined') ? LIMITS.tries('uriagebook', 1000) : 300;
        (function poll() {
          if (my !== SHREQ) return;
          n++; if (n > max) { fail(''); return; }
          jsonp({ action: 'status', key: C.key, id: r.id }, function (st) {
            if (!st || !st.ok || st.status === 'pending' || st.status === 'running' || st.status === 'queued' || st.status === '') { setTimeout(poll, 1000); return; }
            if (st.status !== 'done') { fail(st.result || ''); return; }
            jsonp({ action: 'data', name: 'uriagebook_sheet.json' }, function (v) {
              if (my !== SHREQ) return;
              if (shDraw(v)) SHGOT = my; else fail('');
            });
          });
        })();
      });
    });
  }
  $('ubGoSheet').addEventListener('click', function () {
    show('ubSheet');
    $('ubShFrame').style.display = 'none'; $('ubShDay').textContent = '';
    loadSheet(SHDAY);
  });
  $('ubSheetBack').addEventListener('click', function (e) { e.preventDefault(); SHREQ++; show('ubMenu'); });
  $('ubShPrev').addEventListener('click', function () { SHDAY = shDayAdd(-1); loadSheet(SHDAY); });
  $('ubShNext').addEventListener('click', function () { SHDAY = shDayAdd(1); loadSheet(SHDAY); });
  $('ubShReload').addEventListener('click', function () { loadSheet(SHDAY); });

  if (SZSTAFF_.isEveryone()) $('ubGoPast').style.display = '';   
  var PSREQ = 0;
  function psMsg(t) { var m = $('ubPastMsg'); m.textContent = t || ''; m.style.fontSize = ''; }
  function psFit() {
    var m = $('ubPastMsg'), f = 16;
    m.style.whiteSpace = 'nowrap'; m.style.fontSize = f + 'px';
    while (f > 10 && m.scrollWidth > m.clientWidth) { f -= 0.5; m.style.fontSize = f + 'px'; }
  }
  function psDate(d) { var m = String(d || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[1] + '/' + (+m[2]) + '/' + (+m[3]) : String(d || ''); }
  function psDraw(v) {
    var rs = v.rows || [];
    psMsg(v.count ? (v.count + '件　合計 ' + Number(v.total || 0).toLocaleString('ja-JP') + '元（' + psDate(v.first).slice(2) + '〜' + psDate(v.last).slice(2) + '）' +
      (v.shown < v.count ? '　※新しい順に' + v.shown + '件まで' : '')) : '見つかりませんでした。顧客番号やお名前を確認してください😊');
    psFit();
    if (!rs.length) { $('ubPastList').innerHTML = ''; return; }
    var h = '<div class="ubtbl ubsp"><table><thead><tr><th>日付</th><th>お客様</th><th>明細</th><th>支払</th><th class="r">金額</th></tr></thead><tbody>';
    for (var i = 0; i < rs.length; i++) {
      var r = rs[i], nm = r.name || '', dt = r.detail || '';
      if (r.other) { var sp = ubSplitLabel_(dt); if (sp.num) { nm = nm || sp.name; dt = sp.rest || dt; } }
      h += '<tr><td class="w">' + esc(psDate(r.date)) + '</td>' +
        '<td class="cu"><span class="nm">' + (nm ? ubNameHtml_(nm) : '') + '</span><span class="sub">' + esc(r.num || '') + '</span></td>' +
        '<td class="d">' + esc(dt) + '</td>' +
        '<td class="p">' + (r.other ? '<small>發票なし</small>' : esc({ '街口支付': '街口', 'LINE PAY': 'LINE' }[r.pay] || r.pay || '')) + '</td>' +
        '<td class="n">' + (r.amount == null ? '' : Number(r.amount).toLocaleString('ja-JP')) + '</td></tr>';
    }
    $('ubPastList').innerHTML = h + '</tbody></table></div>';
  }
  var PSK = padKit($('ubPast'), { num: { kind: 'num', max: 4 } }, function (k) { if (k === 'num' && PSW) PSW.run(); });
  var PSW = nameWatch(PSK, 'ubPastName', 'ubPastNameMsg');
  $('ubPastName').addEventListener('focus', PSK.close);
  function psSearch(by, q2) {
    var num = PSK.get('num') || '';
    var q = q2 || (by === 'num' ? (/\d/.test(num) ? num : '') : $('ubPastName').value.trim().replace(/\s*様$/, ''));
    if (!q) return;
    var my = ++PSREQ, rid = 'r' + Date.now().toString(36);
    var dv = String(window.__SZ_DEVICE_ || 'x').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 40) || 'x';
    psMsg('検索しています…'); $('ubPastList').innerHTML = '';
    function fail(t) { if (my === PSREQ) psMsg(t || '検索できませんでした。りゅうさんに連絡してください🙇'); }
    devKey(function (ex) {
      var fl = { action: 'pastsearch', q: q, rid: rid }; for (var ek in ex) fl[ek] = ex[ek];
      jsonp({ action: 'submit', key: C.key, op: 'uriagebook', who: window.__SZ_WHO_ || '', role: window.__SZ_ROLE_ || '',
              device: window.__SZ_DEVICE_ || '', fields: JSON.stringify(fl) }, function (r) {
        if (!r || !r.ok || !r.id) { fail(''); return; }
        var n = 0, max = (typeof LIMITS !== 'undefined') ? LIMITS.tries('uriagebook', 1000) : 300;
        (function poll() {
          if (my !== PSREQ) return;
          n++; if (n > max) { fail(''); return; }
          jsonp({ action: 'status', key: C.key, id: r.id }, function (st) {
            if (!st || !st.ok || st.status === 'pending' || st.status === 'running' || st.status === 'queued' || st.status === '') { setTimeout(poll, 800); return; }
            if (st.status !== 'done') { fail(st.result || ''); return; }
            jsonp({ action: 'data', name: 'ubpast_' + dv + '.json' }, function (v) {
              if (my !== PSREQ) return;
              v = (v && v.data && !v.rows) ? v.data : v;
              if (!v || v.rid !== rid) { fail(''); return; }
              psDraw(v);
            });
          });
        })();
      });
    });
  }
  $('ubPast').addEventListener('click', function (e) {
    if (e.target.closest('[data-pok="num"]')) setTimeout(function () { psSearch('num'); }, 0);
  });
  function psPick(num) {
    PSREQ++; PSW.auto = PSW.full = '';
    $('ubPastName').value = '';
    try { $('ubPastName').blur(); } catch (x) {}
    if (/^[MF]\d/.test(num)) { PSK.set('num', num); psSearch('num'); return; }   
    PSK.set('num', ''); $('ubPastName').value = szName_.full(num).replace(/\s*様$/, '');
    psSearch('num', num);
  }
  function psByName(now) {
    var q = $('ubPastName').value.trim().replace(/\s*様$/, '');
    PSREQ++;
    if (/\d/.test(PSK.get('num') || '')) { PSK.set('num', ''); $('ubPastName').value = q; }   
    $('ubPastNameMsg').style.display = 'none';
    if (!q) { psMsg(''); $('ubPastList').innerHTML = ''; return; }
    if (!szName_.ready()) { psMsg('お客様の一覧を読み込んでいます…'); $('ubPastList').innerHTML = ''; szName_.load(function () { psByName(now); }); return; }
    var c = szName_.find(q);
    if (!c.length) { psMsg(''); $('ubPastList').innerHTML = ''; $('ubPastNameMsg').style.display = ''; return; }
    if (now && c.length === 1) { psPick(c[0].num); return; }
    psMsg('「' + q + '」を含むお客様　' + c.length + '人　選択してください😊');
    var h = '<div class="ubpick">';
    for (var i = 0; i < c.length; i++) h += '<button type="button" data-num="' + esc(c[i].num) + '"><span>' + esc(c[i].name) + '</span><small>' + esc(c[i].num) + (c[i].last ? '　' + esc(c[i].last) : '') + '</small></button>';
    $('ubPastList').innerHTML = h + '</div>';
  }
  $('ubPastList').addEventListener('click', function (e) {
    var b = e.target.closest('.ubpick button[data-num]'); if (b) psPick(b.getAttribute('data-num'));
  });
  $('ubPastName').addEventListener('input', function (e) { PSW.auto = PSW.full = ''; if (e.isComposing) return; psByName(false); });
  $('ubPastName').addEventListener('focus', function () { if ($('ubPastName').value.trim() && !/\d/.test(PSK.get('num') || '')) psByName(false); });
  $('ubPastName').addEventListener('compositionend', function () { psByName(false); });
  $('ubPastName').addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); try { $('ubPastName').blur(); } catch (x) {} psByName(true); } });
  $('ubGoPast').addEventListener('click', function () { show('ubPast'); });
  $('ubPastBack').addEventListener('click', function (e) { e.preventDefault(); PSREQ++; show('ubMenu'); });

  var WALON = SZSTAFF_.isEveryone();
  if (WALON) $('ubGoWallet').style.display = '';   
  var WAL = null, WKIND = '', WSTAFF = '', WBUSY = 0;
  function walSt(n) { return String(n || ''); }
  var WK = padKit($('ubWalF'), { amt: { kind: 'int', max: 6, comma: true } });
  function walAuto() { return SZSTAFF_.auto(); }
  function walMD(d) { var m = String(d || '').match(/^\d{4}-(\d{2})-(\d{2})/); return m ? (+m[1]) + '/' + (+m[2]) : String(d || ''); }
  function walYen(n) { return n == null ? '' : Number(n).toLocaleString('ja-JP'); }
  function walDraw() {
    if (!WAL) { $('ubWalBal').textContent = '…'; $('ubWalList').innerHTML = '<div class="ubnone">読み込み中です…</div>'; return; }
    $('ubWalBal').textContent = walYen(WAL.balance || 0) + '元';
    $('ubGoWalBal').textContent = '現在残高 ' + walYen(WAL.balance || 0) + '元';
    $('ubWalWhen').textContent = WBUSY ? '記録しています…' : String(WAL.at || '').slice(11, 16) + ' 時点';
    var rs = WAL.rows || [];
    var h = '<div class="ubtbl ubsp"><table><thead><tr><th>日付</th><th class="r">入金</th><th class="r">出金</th><th class="r">残高</th><th>担当者</th></tr></thead><tbody>';
    if (!rs.length) h += '<tr><td colspan="5" class="ubnone">まだ記録がありません</td></tr>';
    for (var i = 0; i < rs.length; i++) {
      var r = rs[i];
      h += '<tr><td class="w">' + esc(walMD(r.day)) + '</td>' +
        '<td class="n in">' + (r.kind === '繰越' ? '<span class="sub">繰越</span>' : '') + walYen(r['in']) + '</td>' +
        '<td class="n out">' + walYen(r.out) + '</td>' +
        '<td class="n">' + walYen(r.bal) + '</td><td class="w">' + esc(walSt(r.staff)) + '</td></tr>';
    }
    h += '</tbody></table></div>';
    $('ubWalList').innerHTML = h;
  }
  function walFetch() {
    jsonp({ action: 'data', name: 'pink_wallet.json' }, function (p) {
      p = (p && p.data && !p.rows) ? p.data : p;
      if (p && p.rows) { WAL = p; walDraw(); }
    });
  }
  function walLoad() {
    devKey(function (ex) {
      var fl = { action: 'walletload' }; for (var ek in ex) fl[ek] = ex[ek];
      jsonp({ action: 'submit', key: C.key, op: 'uriagebook', who: window.__SZ_WHO_ || '', role: window.__SZ_ROLE_ || '',
              device: window.__SZ_DEVICE_ || '', fields: JSON.stringify(fl) }, function (r) {
        if (!r || !r.ok || !r.id) return;
        var n = 0, max = (typeof LIMITS !== 'undefined') ? LIMITS.tries('uriagebook', 1000) : 300;
        (function poll() {
          n++; if (n > max) return;
          jsonp({ action: 'status', key: C.key, id: r.id }, function (st) {
            if (!st || !st.ok || st.status === 'pending' || st.status === 'running' || st.status === 'queued' || st.status === '') { setTimeout(poll, 1000); return; }
            if (st.status === 'done') walFetch();
            else popup(st.result || '財布の記録を読み込めませんでした。りゅうさんに連絡してください🙇');
          });
        })();
      });
    });
  }
  function walOpenF(kind) {
    WKIND = kind; WSTAFF = '';
    $('ubWalFTitle').textContent = kind === '入金' ? '財布に入金' : '財布から出金';
    $('ubWalAmtL').textContent = kind + 'の金額';
    var t = new Date(), wd = '日月火水木金土'.charAt(t.getDay());
    $('ubWalDay').textContent = (t.getMonth() + 1) + '/' + t.getDate() + '（' + wd + '）';
    var au = walAuto();
    $('ubWalStaffL').style.display = au ? 'none' : ''; $('ubWalStaff').style.display = au ? 'none' : '';
    if (au) $('ubWalStaff').innerHTML = '';
    else {
      var ch = SZSTAFF_.choices();
      var hb = '<div class="ubpseg" id="ubWalPick">';
      for (var i = 0; i < ch.length; i++) hb += '<button type="button" data-st="' + esc(ch[i]) + '">' + esc(walSt(ch[i])) + '</button>';
      $('ubWalStaff').innerHTML = hb + '</div>';
    }
    WK.set('amt', ''); WK.close();
    $('ubWalGo').textContent = '以上の内容で' + kind;
    $('ubWalGo').style.background = kind === '入金' ? '#16a34a' : '#dc2626';
    show('ubWalF');
  }
  $('ubWalStaff').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-st]'); if (!b) return;
    WSTAFF = b.getAttribute('data-st');
    [].forEach.call($('ubWalStaff').querySelectorAll('button[data-st]'), function (x) { x.classList.toggle('on', x === b); });
    WK.close();
  });
  $('ubWalGo').addEventListener('click', function () {
    var amt = parseInt(WK.get('amt') || '0', 10) || 0; WK.close();
    var au = walAuto(), st = au || WSTAFF;
    if (amt <= 0) { popup(WKIND + 'の金額を入力してください😊'); return; }
    if (!st) { popup('担当者を選択してください😊'); return; }
    if (WKIND === '出金' && WAL && amt > (WAL.balance || 0)) { popup('財布の残高（' + walYen(WAL.balance || 0) + '元）より多い金額は出金できません。金額を確認してください🙇'); return; }
    popup(WKIND + '　' + walYen(amt) + '元（担当 ' + walSt(st) + '）\nこの内容で記録しますか？😊', {
      cancel: true, onYes: function () {
        WBUSY++;
        ask({ action: 'walletadd', kind: WKIND, amount: amt, staff: au ? '' : st }, '財布に記録しています', function () { show('ubWallet'); walDraw(); });
      }
    });
  });
  if (window.__ubWalDoneH) window.removeEventListener('ubdone', window.__ubWalDoneH);
  window.__ubWalDoneH = function () { if (WBUSY) WBUSY--; walFetch(); };
  window.addEventListener('ubdone', window.__ubWalDoneH);
  $('ubGoWallet').addEventListener('click', function () { show('ubWallet'); walDraw(); walFetch(); walLoad(); });
  if (WALON) walFetch();   
  setTimeout(ubFitMenu_, 0); setTimeout(ubFitMenu_, 600);   
  $('ubWalBack').addEventListener('click', function (e) { e.preventDefault(); show('ubMenu'); });
  $('ubWalFBack').addEventListener('click', function (e) { e.preventDefault(); WK.close(); show('ubWallet'); });
  $('ubWalIn').addEventListener('click', function () { walOpenF('入金'); });
  $('ubWalOut').addEventListener('click', function () { walOpenF('出金'); });
  $('ubWalReload').addEventListener('click', function () { walLoad(); });
  if ((window.__SZ_ROLE_ || '') === '開発') $('ubPayPrint').style.display = '';
  $('ubPayPrint').addEventListener('click', function () {
    var b = $('ubPayPrint');
    if (b.disabled) return;
    popup('本物の発票を1枚発行し、お店の発票機で印刷します。\n内容：備註「テスト」・明細「印刷テスト」・0元\n※発票サイトから国税局にも届きます。印刷を確認したら、発票番号を伝えて作廢を依頼してください😊\n※売上表には書き込みません。\n発行してよろしいでしょうか？😊', {
      cancel: true, onYes: function () {
        b.disabled = true; b.textContent = '🖨 発票を発行しています…';
        askDev({ action: 'printtest', confirm: '1' }, function (ok, msg) {
          b.disabled = false; b.textContent = '🖨 印刷テスト（本番）';
          popup(msg || (ok ? '発行しました' : '発行できませんでした。もう一度試してもらえると嬉しいです🙇'));
        });
      } });
  });
  $('ubPayPrev').addEventListener('click', function () { var d = new Date(PDAY + 'T12:00:00'); d.setDate(d.getDate() - 1); PDAY = payDayStr(d); loadPay(); });
  $('ubPayNext').addEventListener('click', function () { var d = new Date(PDAY + 'T12:00:00'); d.setDate(d.getDate() + 1); PDAY = payDayStr(d); loadPay(); });
  $('ubPayBack').addEventListener('click', function (e) { e.preventDefault(); show('ubMenu'); });
  $('ubPayFBack').addEventListener('click', function (e) { e.preventDefault(); show('ubPay'); if (PL) drawPay(); });
  $('ubPayRBack').addEventListener('click', function (e) { e.preventDefault(); show('ubPay'); loadPay(); });

  show('ubMenu'); draw();
  var isDev = (window.__SZ_ROLE_ || '') === '開発';
  if (isDev) VOIDS_INFLIGHT = true;
  fetchData();
  ask(isDev ? { action: 'load', voids: 1 } : { action: 'load' }, '', null, true);
  var SW_BACK = { ubAdd: 'ubInv', ubVoid: 'ubInv', ubOther: 'ubNoInv', ubWalF: 'ubWallet', ubPayF: 'ubPay', ubPayR: 'ubPay' };
  var SW_GO = { ubInv: 'ubGoInv', ubNoInv: 'ubGoNoInv', ubCoins: 'ubGoCoins', ubAuth: 'ubGoAuth', ubPay: 'ubGoPay', ubSheet: 'ubGoSheet', ubWallet: 'ubGoWallet', ubPast: 'ubGoPast' };
  window.__szKeep = { save: function () { for (var i = 0; i < SECS.length; i++) if ($(SECS[i]) && $(SECS[i]).style.display !== 'none') return 'ub:' + SECS[i]; return ''; } };
  try {
    var swk = window.__szToFrame ? null : JSON.parse(sessionStorage.getItem('sz_sw_keep') || 'null');
    if (swk) {
      sessionStorage.removeItem('sz_sw_keep');
      var sws = String(swk.s || '');
      if (Date.now() - (swk.at || 0) < 60000 && sws.indexOf('ub:') === 0) {
        sws = sws.slice(3); sws = SW_BACK[sws] || sws;
        if (SW_GO[sws] && $(SW_GO[sws])) $(SW_GO[sws]).click();
      }
    }
  } catch (e) {}
}
function renderUriageBookPage_(base, staff, dev) {
  var head = function (icon, name) {
    return '<div class="hhead"><span class="bmark">' + icon + '</span><span class="bname">' + name + '</span></div>';
  };
  var inBack = function (id) {
    return '<div class="ubar"><a class="uhome" id="' + id + '" href="javascript:void(0)">← 戻る</a></div>';
  };
  var C = {
    exec: 'https://script.google.com/macros/s/AKfycbzSxho3e4CHyAuoymGlzcVwGnLshGoCg53zY18laLrHMq5Cun_pBv8XgRsNxKMDxlKwUA/exec',
    key: 'kx7Q2p9mVt4Zr8'
  };
  return '<style>' + HOMECSS_ + EXPADCSS_ + UBCSS_ + UBPAYCSS_ + '</style>' +
    '<div class="home ubhome">' + backBarUnlessSolo_(base, staff, dev) +   
    '<div class="ub">' +
      '<div id="ubMenu">' + head('📒', 'TT売上帳簿') +
        '<div class="ubtest" id="ubTest" style="display:none">テスト中：本番の売上表には書きません（2026_帳簿_テスト に書きます）</div>' +
        '<div class="ubtest" id="ubRO" style="display:none">本番の売上表を表示しています（表示のみです）。修正は売上表に直接入力してください😊</div>' +
        '<div class="ubmenu">' +
          '<button type="button" id="ubGoInv">🧾 發票<span class="ubem ari">あり</span>の売上</button>' +
          '<button type="button" id="ubGoNoInv">📝 發票<span class="ubem nashi">なし</span>の売上</button>' +
          '<button type="button" id="ubGoCoins">🪙 小銭とお札</button>' +
          '<button type="button" id="ubGoWallet" class="ubwalgo" style="display:none">👛 <span style="color:#db2777">ピンク</span>の財布<span class="ubwalsub" id="ubGoWalBal"></span></button>' +
          '<button type="button" id="ubGoSheet" style="display:none">📊 スプレッドシート<span class="ubem auth">再現</span></button>' +
          '<button type="button" id="ubGoPast" style="display:none">🔍 お客様の売上履歴の<span class="ubem auth">検索</span></button>' +
          '<button type="button" id="ubGoAuth" style="display:none">✅ 作廢の<span class="ubem auth">認証</span></button>' +
          '<button type="button" id="ubGoPay" style="display:none">🧾 お会計<span class="ubem auth">テスト</span></button>' +
        '</div>' +
      '</div>' +
      '<div id="ubInv" style="display:none">' +
        '<div class="ubtop">' + inBack('ubInvBack') + '<span class="bname ubttl">🧾 發票ありの売上</span>' +
          '<span class="ubwg"><span id="ubWhen" class="ubwhen"></span><button type="button" id="ubReload" class="ubsm">再読込</button></span>' +
        '</div>' +
        '<div class="ubtop2"><span class="ubh ubhint">各項目の枠内を押すと修正できます</span></div>' +
        '<div id="ubList"></div>' +
      '</div>' +
      '<div id="ubNoInv" style="display:none">' +
        '<div class="ubtop">' + inBack('ubNoInvBack') + '<span class="bname ubttl">📝 發票なしの売上</span>' +
          '<span class="ubwg"><span id="ubWhen2" class="ubwhen"></span><button type="button" id="ubReload2" class="ubsm">再読込</button></span>' +
        '</div>' +
        '<div class="ubtop2"><button type="button" id="ubGoOther" class="ubadd">売上一行追加</button><span class="ubh ubhint">各項目の枠内を押すと修正できます</span></div>' +
        '<div id="ubOthers"></div>' +
      '</div>' +
      '<div id="ubVoid" style="display:none">' +
        '<div class="ubtop">' + inBack('ubVoidBack') + '<span class="bname ubttl">🚫 發票の作廢</span>' +
          '<span class="ubwg"><span id="ubWhen4" class="ubwhen"></span><button type="button" id="ubReload4" class="ubsm">再読込</button></span>' +
        '</div>' +
        '<div class="ubtop2"><span class="ubh ubhint">今日打った發票の中から、作廢にする發票の「作廢」を押してください😊</span></div>' +
        '<div id="ubVoids"></div>' +
        '<div id="ubPVoids"></div>' +
      '</div>' +
      '<div id="ubAuth" style="display:none">' +
        '<div class="ubtop">' + inBack('ubAuthBack') + '<span class="bname ubttl">✅ 作廢の認証</span>' +
          '<span class="ubwg"><span id="ubWhen5" class="ubwhen"></span><button type="button" id="ubReload5" class="ubsm">再読込</button></span>' +
        '</div>' +
        '<div class="ubtest" style="width:fit-content;max-width:100%;box-sizing:border-box;margin:4px auto 10px;padding:8px 18px">認証したら本物の発票システムに作廢が反映されます</div>' +   
        '<div id="ubAuths"></div>' +
      '</div>' +
      '<div id="ubSheet" style="display:none">' +
        '<div class="ubtop">' + inBack('ubSheetBack') + '<span class="bname ubttl">📊 スプレッドシート再現</span>' +
          '<span class="ubwg"><button type="button" id="ubShPrev" class="ubsm">◀</button><span id="ubShDay" class="ubwhen"></span>' +
          '<button type="button" id="ubShNext" class="ubsm">▶</button><button type="button" id="ubShReload" class="ubsm">再読込</button></span>' +
        '</div>' +
        '<div class="ubtest">テストです。売上表をそのまま表示しています（表示のみです）</div>' +
        '<div id="ubShMsg" class="ubnone" style="display:none"></div>' +
        '<iframe id="ubShFrame" sandbox="allow-same-origin" title="売上表" style="display:none;width:100%;border:0;background:#fff;border-radius:8px;"></iframe>' +
      '</div>' +
      '<div id="ubPast" style="display:none">' +
        '<div class="ubtop">' + inBack('ubPastBack') + '<span class="bname ubttl">🔍 お客様の売上履歴の検索</span></div>' +
        '<div class="ubf">' +
          '<label>顧客番号</label><div class="ubrow"><div class="ubnumrow"><div class="ubbox" data-pk="num" data-ph="押して入力"></div>' +
            '<button type="button" data-pok="num" class="ubok" style="display:none">入力OK</button></div></div>' +
          '<label>氏名の一部</label><div class="ubnamerow"><input id="ubPastName" autocomplete="off"><span class="ubu">様</span></div>' +
            '<div class="ubnf" id="ubPastNameMsg" style="display:none">該当する顧客が存在しません</div>' +
        '</div>' +

        '<div id="ubPastMsg" class="ubpastmsg"></div>' +
        '<div id="ubPastList"></div>' +
      '</div>' +
      '<div id="ubWallet" style="display:none">' +
        '<div class="ubtop">' + inBack('ubWalBack') + '<span class="bname ubttl">👛 ピンクの財布</span>' +
          '<span class="ubwg"><span id="ubWalWhen" class="ubwhen"></span><button type="button" id="ubWalReload" class="ubsm">再読込</button></span>' +
        '</div>' +
        '<div class="ubwal"><div class="l">財布の現在残高</div><div class="v" id="ubWalBal">…</div></div>' +
        '<div class="ubwalbtn"><button type="button" id="ubWalIn" class="in">入金</button><button type="button" id="ubWalOut" class="out">出金</button></div>' +
        '<div class="ubh">入出金履歴</div>' +
        '<div id="ubWalList"></div>' +
      '</div>' +
      '<div id="ubWalF" style="display:none">' + inBack('ubWalFBack') +
        '<div class="hhead"><span class="bmark">👛</span><span class="bname" id="ubWalFTitle">入金</span></div>' +
        '<div class="ubf">' +
          '<label>日付</label><div class="ubwalday" id="ubWalDay"></div>' +
          '<label id="ubWalAmtL">金額</label><div class="ubrow"><div class="ubnumrow"><div class="ubbox" data-pk="amt" data-ph="押して入力"></div>' +
            '<button type="button" data-pok="amt" class="ubok" style="display:none">入力OK</button></div></div>' +
          '<label id="ubWalStaffL">担当者</label><div id="ubWalStaff"></div>' +
        '</div>' +
        '<button type="button" class="exgo" id="ubWalGo">以上の内容で記録</button>' +
      '</div>' +
      '<div id="ubPay" style="display:none">' +
        '<div class="ubtop">' + inBack('ubPayBack') + '<span class="bname ubttl">🧾 お会計（テスト）</span>' +
          '<span class="ubwg"><button type="button" id="ubPayPrev" class="ubsm">◀</button><span id="ubPayDay" class="ubwhen"></span><button type="button" id="ubPayNext" class="ubsm">▶</button></span>' +
        '</div>' +
        '<div class="ubtest">テストです。発票サイトには送らず、印刷も売上表への書き込みもしません</div>' +
        '<div class="ubpspc"><button type="button" id="ubPayCust">予約にないお会計</button></div>' +
        '<div class="ubpspc"><button type="button" id="ubPayPrint" style="display:none;background:#b91c1c;color:#fff">🖨 印刷テスト（本番）</button></div>' +
        '<div id="ubPays"></div>' +
      '</div>' +
      '<div id="ubPayF" style="display:none">' +
        '<div class="ubtop">' + inBack('ubPayFBack') + '<span class="bname ubttl">🧾 お会計</span></div>' +
        '<div id="ubPFbody"></div>' +
      '</div>' +
      '<div id="ubPayR" style="display:none">' +
        '<div class="ubtop">' + inBack('ubPayRBack') + '<span class="bname ubttl">🧾 発票を出しました（テスト）</span></div>' +
        '<div id="ubPRbody"></div>' +
      '</div>' +
      '<div id="ubAdd" style="display:none">' + inBack('ubAddBack') + head('✍️', '売上を手動で追加') +
        '<div class="ubf">' +
          '<label>時刻（9時3分なら 09時03分と入力）</label><div class="ubrow"><div class="ubtime"><div class="ubbox t" data-pk="h"></div><span class="ubu">時</span>' +
            '<div class="ubbox t" data-pk="m"></div><span class="ubu">分</span></div></div>' +   
          '<label>発票番号（下3桁・無ければ空のまま）</label><div class="ubrow"><div class="ubbox" data-pk="no" data-ph="押して入力"></div></div>' +
          '<label>顧客番号</label><div class="ubrow"><div class="ubnumrow"><div class="ubbox" data-pk="num" data-ph="押して入力"></div>' +
            '<button type="button" data-pok="num" class="ubok" style="display:none">入力OK</button></div></div>' +
          '<label>顧客名</label><div class="ubnamerow"><input id="ubAddName"><span class="ubu">様</span></div>' +
            '<div class="ubnf" id="ubAddNameMsg" style="display:none">該当する顧客が存在しません</div>' +
          '<label>明細（購入内容）</label><input id="ubAddDetail">' +
          '<label>金額（元）</label><div class="ubrow"><div class="ubnumrow"><div class="ubbox" data-pk="amt" data-ph="押して入力"></div>' +
            '<button type="button" data-pok="amt" class="ubok" style="display:none">入力OK</button></div></div>' +   
          '<label>支払方法</label><div class="ubpay" id="ubAddPay"></div>' +
        '</div>' +
        '<button type="button" class="exgo" id="ubAddGo">以上の内容で追加</button>' +
      '</div>' +
      '<div id="ubOther" style="display:none">' + inBack('ubOthBack') + head('📝', '發票なしの売上を追加') +
        '<div class="ubf">' +
          '<label>内容（ボタンを押してください😊）</label><div class="ubquick" id="ubOthQuick"></div>' +
          '<label class="ubocu" id="ubOthNumLb" style="display:none">顧客番号（未記入可）</label><div class="ubrow ubocu" style="display:none"><div class="ubnumrow"><div class="ubbox" data-pk="num" data-ph="押して入力"></div>' +
            '<button type="button" data-pok="num" class="ubok" style="display:none">入力OK</button></div></div>' +
          '<label class="ubocu" style="display:none">氏名（未記入可）</label><div class="ubnamerow ubocu" style="display:none"><input id="ubOthName"><span class="ubu">様</span></div>' +
            '<div class="ubnf" id="ubOthNameMsg" style="display:none">該当する顧客が存在しません</div>' +
        '</div>' +
        '<button type="button" class="exgo ubocu" id="ubOthNext" style="display:none">次へ</button>' +
        '<div class="ubcnt" id="ubFw" style="display:none"><div class="ubcntbox">' +
          '<div class="ubcntttl" id="ubFwTtl"></div>' +
          '<div id="ubFwPick"><div class="ubpknote">当てはまる物を全部選択してください😊<br>（複数選択可）</div><div id="ubFwPickBtns"></div>' +
            '<button type="button" class="ubcntok" data-k="ok">次へ</button></div>' +
          '<div id="ubFwCnt"><div id="ubFwSetRows"></div><div id="ubFwCntFix">' +
            '<div class="ubcntlb sl" id="ubCntLbS"></div><div class="ubcntrow"><button type="button" data-f="sell" data-d="-1">−</button><b class="sl" id="ubCntSell"></b><button type="button" data-f="sell" data-d="1">＋</button></div>' +
            '<div class="ubcntlb gf" id="ubCntLbG"></div><div class="ubcntrow"><button type="button" data-f="gift" data-d="-1">−</button><b class="gf" id="ubCntGift"></b><button type="button" data-f="gift" data-d="1">＋</button></div>' +
            '</div><button type="button" class="ubcntok" data-k="ok">OK</button>' +
          '</div>' +
          '<div id="ubFwRef"><div class="ubrfsub" id="ubFwRefSub"></div><div id="ubFwRefList"></div></div>' +
          '<div id="ubFwTxt"><div class="ubfwnote" id="ubFwTxtNote">必要なら直してください😊（例：ホホバ3本）</div><input id="ubFwLabel" class="ubfwin">' +
            '<button type="button" class="ubcntok" data-k="ok">この内容でOK</button></div>' +
          '<div id="ubFwNote"><div class="ubfwnote">お客様の感想やその他備考を書いてください😊' +
            '<span class="ubfwex">例：</span><span class="ubfwex">「このお茶さっぱりしていてすごく美味しい！！」</span>' +
            '<span class="ubfwex">「日本にお土産で持って帰りたい！」</span><span class="ubfwex">「ホホバを使ってからホホバを手放せません！」</span><span class="ubfwex">「お茶の味がもっと濃いほうがいいと思う」</span></div>' +
            '<textarea id="ubFwNoteIn" class="ubfwin ubfwta" maxlength="200" placeholder="空欄可"></textarea>' +
            '<button type="button" class="ubcntok" data-k="ok">次へ</button></div>' +
          '<div id="ubFwAmt"><div class="ubfwnote" id="ubFwAmtNote"></div><div class="ubfwsign" id="ubFwSign"><button type="button" data-sg="">＋ 売上</button><button type="button" data-sg="-">− 経費など</button></div>' +
            '<div class="ubfwamt" id="ubFwAmtV"></div><div class="ubfwpad"><button type="button" data-n="1">1</button><button type="button" data-n="2">2</button><button type="button" data-n="3">3</button><button type="button" data-n="4">4</button><button type="button" data-n="5">5</button><button type="button" data-n="6">6</button><button type="button" data-n="7">7</button><button type="button" data-n="8">8</button><button type="button" data-n="9">9</button><button type="button" data-n="0">0</button><button type="button" data-n="clr">全消し</button><button type="button" data-n="del">⌫</button></div>' +
            '<button type="button" class="ubcntok" data-k="ok">この金額でOK</button></div>' +
          '<div id="ubFwPay"><div class="ubfwnote">振込は現金の合計に含めません</div><div class="ubfwpaybtn"><button type="button" data-pay="現金">💴 現金</button><button type="button" data-pay="振込">🏦 振込</button></div></div>' +
          '<div id="ubFwConf"><div class="ubfwconf" id="ubFwConfBody"></div><button type="button" class="ubcntok" data-k="ok">これで登録</button></div>' +
          '<button type="button" class="ubcntno" data-k="back">← 戻る</button><button type="button" class="ubcntno" data-k="cancel">キャンセル</button>' +
        '</div></div>' +
      '</div>' +
      '<div id="ubCoins" style="display:none">' +
        '<div class="ubtop">' + inBack('ubCoinBack') + '<span class="bname ubttl">🪙 小銭とお札</span>' +
          '<span class="ubwg"><span id="ubWhen3" class="ubwhen"></span><button type="button" id="ubReload3" class="ubsm">再読込</button></span>' +
        '</div>' +
        '<div class="ubrow"><div class="ubcoin">' +
          [['c100', '100元（枚）'], ['c50', '50元（枚）'], ['c10', '10元（枚）'], ['c5', '5元（枚）'], ['c1', '1元（枚）'], ['bills', 'お札（元）']]
            .map(function (k) { return '<div class="ubcell"><div class="lab">' + k[1] + '</div><div class="ubnumrow"><div class="ubbox" data-pk="' + k[0] + '" data-ph="―"></div>' +
              '<button type="button" class="ubok" data-pok="' + k[0] + '" style="display:none">入力OK</button></div></div>'; }).join('') +
        '</div></div>' +
        '<button type="button" class="ubok ubcokw" id="ubCoinOkW" data-pok="coinsw" style="display:none">入力OK</button>' +
        '<button type="button" class="exgo" id="ubCoinGo">以上の内容で入力</button>' +
      '</div>' +
    '</div></div>' +
    '<script>(' + uriageBookScript_.toString() + ')(' + JSON.stringify(C).replace(/</g, '\\u003c') + ');<\/script>';
}
