<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#3b5bdb">
<title>PUGUH-JOGJA — Manajemen Hotel</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
<script src="config.js"></script>
<style>
*{box-sizing:border-box}
:root{--ink:#1c2340;--mut:#6b7691;--pri:#3b5bdb;--pri2:#7c5ce0;--ok:#16a34a;--warn:#d97706;--bad:#dc2626;--glass:rgba(255,255,255,.62);--ln:rgba(255,255,255,.92);--sh:0 8px 28px rgba(60,80,160,.12)}
html,body{margin:0}
body{font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);font-size:14px;min-height:100vh;background:radial-gradient(900px 520px at 12% -6%,#bcd3f4 0,transparent 60%),radial-gradient(800px 500px at 100% 100%,#d6c9f6 0,transparent 55%),#e3eaf6}
button,input,select,textarea{font:inherit;color:inherit}
h2,h3,h4,p{margin:0}
.frame{max-width:1340px;margin:18px auto;padding:6px;border-radius:30px;background:linear-gradient(135deg,#2d46c9,#6b57dd 60%,#8b62e6);box-shadow:0 30px 60px -22px rgba(50,60,160,.5)}
.shell{display:grid;grid-template-columns:232px 1fr;border-radius:25px;background:linear-gradient(135deg,#eaf2fd 0,#dfe7fa 55%,#e8e0fb 100%);min-height:calc(100vh - 48px);overflow:hidden}
aside{padding:20px 14px;background:linear-gradient(180deg,rgba(255,255,255,.5),rgba(255,255,255,.18));border-right:1px solid rgba(255,255,255,.75);display:flex;flex-direction:column;gap:4px;overflow:auto;max-height:calc(100vh - 48px);position:sticky;top:24px}
.logo{display:flex;align-items:center;gap:10px;padding:2px 8px 16px}
.logo b{font-size:19px;letter-spacing:.6px;display:block;line-height:1.05}
.logo small{font-size:9px;letter-spacing:2.2px;color:var(--mut);font-weight:700}
nav{display:flex;flex-direction:column;gap:3px}
nav a{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;color:#44506f;text-decoration:none;font-weight:500;cursor:pointer}
nav a svg,.ic{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
nav a:hover{background:rgba(255,255,255,.55)}
nav a.on{background:rgba(255,255,255,.9);color:var(--pri);font-weight:600;box-shadow:var(--sh)}
.me{margin-top:auto;padding:10px;border-radius:14px;background:rgba(255,255,255,.55);display:flex;gap:10px;align-items:center}
.me small{display:block;color:var(--mut);font-size:11px}
.me b{font-size:13px}
main{padding:20px 24px 30px;min-width:0}
.top{display:flex;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap}
.av{width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#7c5ce0,#3b82f6);color:#fff;display:grid;place-items:center;font-weight:700;border:2px solid #fff;flex:none}
.av.s{width:34px;height:34px;font-size:12px}
.wl small{display:block;color:var(--mut);font-size:12px}
.wl b{font-size:19px}
.sp{flex:1}
.srch{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.7);border:1px solid var(--ln);border-radius:12px;padding:0 12px;height:38px;width:230px}
.srch input{border:0;background:transparent;outline:0;width:100%}
.ib2{width:38px;height:38px;border-radius:12px;border:1px solid var(--ln);background:rgba(255,255,255,.7);display:grid;place-items:center;cursor:pointer;position:relative;padding:0}
.dot{position:absolute;top:8px;right:9px;width:8px;height:8px;background:#ef4444;border-radius:50%}
.hb{display:none}
.card{background:var(--glass);border:1px solid var(--ln);border-radius:18px;padding:16px;box-shadow:var(--sh);backdrop-filter:blur(10px);min-width:0}
.card.err{color:var(--bad)}
.pt{margin:0 0 14px}
.pt h2{font-size:21px;letter-spacing:-.2px}
.pt p{color:var(--mut);font-size:13px;margin-top:2px}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:16px}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:16px}
.g21{display:grid;grid-template-columns:2fr 1fr;gap:16px;margin-bottom:16px}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px}
.sh{display:flex;align-items:center;gap:10px;margin-bottom:8px;flex-wrap:wrap}
.sh>span:first-child,.sh>b:first-child{font-weight:600;flex:1}
.dots{color:var(--mut);letter-spacing:2px}
.sv{display:flex;align-items:flex-end;gap:12px}
.sv b{font-size:34px;line-height:1;font-weight:700}
.sv em{font-style:normal;font-size:12px;font-weight:600}
.up{color:var(--ok)}.mut{color:var(--mut)}
.spark{display:flex;align-items:flex-end;gap:3px;height:34px;margin-left:auto}
.spark i{width:4px;border-radius:2px;background:linear-gradient(180deg,#3b82f6,#7c5ce0)}
.ring{width:62px;height:62px;border-radius:50%;margin-left:auto;background:conic-gradient(#22c55e,#3b82f6,#7c5ce0 calc(var(--p)*1%),#dfe5f3 0);-webkit-mask:radial-gradient(circle 21px,transparent 98%,#000 100%);mask:radial-gradient(circle 21px,transparent 98%,#000 100%)}
.kp{font-size:12px;text-align:right}.kp small{display:block;color:var(--mut)}.kp b{font-size:15px}
.ev{display:flex;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid rgba(120,140,190,.15)}
.ev:last-of-type{border:0}
.ev i{width:4px;align-self:stretch;border-radius:2px;background:var(--pri)}
.ev i.a{background:#f59e0b}
.ev div{flex:1;min-width:0}.ev b{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ev small{color:var(--mut)}
.row{display:flex;gap:8px;align-items:center}.row.wrap{flex-wrap:wrap}.row.end{justify-content:flex-end}
.li{display:flex;gap:10px;align-items:center;padding:8px 0}
.li div{flex:1;min-width:0}.li b{display:block;font-size:13px}.li small{color:var(--mut);font-size:12px}
.st{width:8px;height:8px;border-radius:50%;background:#22c55e;display:inline-block;margin-right:4px}
.btn{border:0;border-radius:11px;padding:9px 15px;background:linear-gradient(135deg,#3b5bdb,#5b6cf0 55%,#7c5ce0);color:#fff;font-weight:600;cursor:pointer;box-shadow:0 6px 14px rgba(70,80,220,.25);white-space:nowrap}
.btn.ghost{background:rgba(255,255,255,.75);color:#2a3566;box-shadow:none;border:1px solid var(--ln)}
.btn.sm{padding:7px 14px;font-size:13px;margin-top:8px}
.btn.wide{width:100%;padding:12px}
.btn.red{background:linear-gradient(135deg,#ef4444,#dc2626)}
.btn:disabled{opacity:.6}
.in,select.in,textarea.in{width:100%;border:1px solid #cdd6ec;background:rgba(255,255,255,.85);border-radius:10px;padding:9px 11px;outline:0}
.in:focus{border-color:var(--pri);box-shadow:0 0 0 3px rgba(59,91,219,.15)}
.in.sm{width:auto;min-width:170px;padding:8px 11px}
.mini{border:1px solid #cdd6ec;border-radius:8px;padding:4px 6px;background:#fff;font-size:12px;max-width:140px}
.bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:12px}
.inl{display:flex;align-items:center;gap:8px;font-weight:500}
.tabs{display:flex;gap:6px;overflow-x:auto;margin-bottom:14px;padding-bottom:4px}
.tabs button{border:1px solid var(--ln);background:rgba(255,255,255,.55);padding:8px 14px;border-radius:999px;cursor:pointer;white-space:nowrap;font-weight:500}
.tabs button.on{background:#fff;color:var(--pri);font-weight:700;box-shadow:var(--sh)}
.tw{overflow:auto;border-radius:14px;border:1px solid var(--ln);background:rgba(255,255,255,.55)}
table{width:100%;border-collapse:collapse;font-size:13px}
th{text-align:left;font-weight:600;color:#55618a;background:rgba(255,255,255,.6);padding:10px 12px;white-space:nowrap;font-size:12px}
td{padding:9px 12px;border-top:1px solid rgba(120,140,190,.16);vertical-align:middle}
tbody tr:hover td{background:rgba(255,255,255,.4)}
td.act{white-space:nowrap;text-align:right}
.ib{border:1px solid #d3dbef;background:#fff;border-radius:8px;padding:4px 9px;cursor:pointer;font-size:12px;margin-left:4px}
.ib.del:hover{background:#fee2e2;color:var(--bad)}
.ib.t{color:var(--pri);font-weight:600}
.empty{padding:34px;text-align:center;color:var(--mut)}
.load{padding:30px;text-align:center;color:var(--mut)}
.pill{display:inline-block;padding:2px 10px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap}
.pill.green{background:#dcfce7;color:#166534}.pill.blue{background:#dbeafe;color:#1d4ed8}.pill.amber{background:#fef3c7;color:#92400e}.pill.red{background:#fee2e2;color:#b91c1c}.pill.gray{background:#e5e7eb;color:#374151}.pill.purple{background:#ede9fe;color:#6d28d9}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.legend{display:flex;gap:14px;align-items:center;color:var(--mut);font-size:12px;margin-bottom:8px}
.lg{display:inline-block;width:14px;height:14px;border-radius:4px;margin-right:4px;vertical-align:-3px}
.lg.bk,.rs.bk{background:linear-gradient(135deg,#60a5fa,#3b82f6)}.lg.ci,.rs.ci{background:linear-gradient(135deg,#34d399,#16a34a)}.lg.em{background:#fff;border:1px solid #cdd6ec}
.tape table{min-width:860px;table-layout:fixed}
.tape th,.tape td{text-align:center;padding:0;height:40px;border-left:1px solid rgba(120,140,190,.14)}
.tape thead th{height:auto;padding:6px 2px;font-size:11px;line-height:1.3}
.tape th.today{background:#dbe5ff;color:var(--pri)}
.tape .stick{position:sticky;left:0;z-index:2;width:92px;text-align:left;padding:4px 10px;background:#eef2fb}
.tape .stick small{display:block;font-weight:400;color:var(--mut);font-size:10px}
.tape td.em{cursor:pointer}.tape td.em:hover{background:rgba(59,91,219,.12)}
.tape td.rs{color:#fff;font-weight:600;font-size:12px;cursor:pointer;padding:0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-radius:8px;border:2px solid transparent;background-clip:padding-box}
.ov{position:fixed;inset:0;background:rgba(25,35,70,.45);backdrop-filter:blur(4px);z-index:1000;display:flex;align-items:center;justify-content:center;padding:12px}
.mdl{background:#f6f8fe;border-radius:20px;width:100%;max-width:560px;max-height:94vh;display:flex;flex-direction:column;box-shadow:0 30px 80px rgba(0,0,0,.3);overflow:hidden}
.mdl.wide{max-width:860px}
.mh{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid #e0e6f5;font-size:16px}
.x{border:0;background:#e8ecf8;border-radius:50%;width:30px;height:30px;cursor:pointer}
.mb{padding:16px 18px;overflow:auto}
.fg{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.fg label,.col label{display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:600;color:#55618a}
.fg .full{grid-column:1/-1}
.err{color:var(--bad);font-size:13px}
.chk{display:flex;flex-wrap:wrap;gap:6px 14px}.ck{flex-direction:row!important;align-items:center;font-weight:500!important}
.kv{display:grid;grid-template-columns:130px 1fr;gap:6px 10px;margin-bottom:14px}.kv span{color:var(--mut)}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#1c2340;color:#fff;padding:11px 18px;border-radius:12px;z-index:2000;box-shadow:0 10px 30px rgba(0,0,0,.3);max-width:90vw}
.toast.err{background:#b91c1c}
.kan{display:grid;grid-template-columns:repeat(5,minmax(210px,1fr));gap:12px;overflow-x:auto;padding-bottom:6px}
.kcol{background:rgba(255,255,255,.45);border-radius:14px;padding:10px;min-height:120px}
.kcol h4{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:13px}.kcol h4 small{color:var(--mut)}
.kc{background:#fff;border-radius:12px;padding:10px;margin-bottom:8px;box-shadow:0 2px 8px rgba(60,80,160,.08);font-size:13px}.kc small{color:var(--mut)}
.prog{height:8px;border-radius:99px;background:#dfe5f3;min-width:80px;overflow:hidden}.prog i{display:block;height:100%;background:linear-gradient(90deg,#3b82f6,#7c5ce0)}
.hl{display:flex;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px dashed rgba(120,140,190,.25)}
.bx{display:grid;grid-template-columns:110px 1fr 90px;gap:8px;align-items:center;margin:6px 0;font-size:12px}
.lgn{min-height:100vh;display:grid;place-items:center;padding:16px}
.lgc{width:100%;max-width:400px;display:flex;flex-direction:column;gap:12px;padding:26px}
.lgc label{display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:600;color:#55618a}
.hint{font-size:12px;color:var(--mut);text-align:center}
.demo{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.demo button{border:1px solid #cdd6ec;background:#fff;border-radius:99px;padding:4px 10px;font-size:11px;cursor:pointer}
#scrim{display:none;position:fixed;inset:0;background:rgba(20,30,60,.4);z-index:40}
@media(max-width:1100px){.g4{grid-template-columns:repeat(2,1fr)}.g21{grid-template-columns:1fr}}
@media(max-width:960px){
 .frame{margin:0;padding:0;border-radius:0;background:none;box-shadow:none}
 .shell{grid-template-columns:1fr;border-radius:0;min-height:100vh}
 aside{position:fixed;z-index:50;left:0;top:0;bottom:0;max-height:none;width:260px;transform:translateX(-105%);transition:transform .25s;background:#eef2fb}
 aside.open{transform:none;box-shadow:12px 0 40px rgba(0,0,0,.25)}
 #scrim.show{display:block}
 .hb{display:grid}
 main{padding:14px 14px 90px}
 .g3,.g2{grid-template-columns:1fr}
 .srch{width:100%;order:9}
}
@media(max-width:560px){.fg{grid-template-columns:1fr}.g4{grid-template-columns:1fr}.kv{grid-template-columns:100px 1fr}.wl b{font-size:16px}.sv b{font-size:28px}.bx{grid-template-columns:80px 1fr 80px}.pt h2{font-size:18px}}
</style>
</head>
<body>
<div id="app"></div>
<div id="scrim"></div>
<script>
'use strict';
const {esc,rp,today,addDays,nights,fdate}=PG;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const D={};let U=null,ROLES=[],route='dashboard',idleT=null,rtCh=null;

/* ---------- ikon ---------- */
const IC={grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',bed:'<path d="M3 18v-7a2 2 0 012-2h14a2 2 0 012 2v7M3 14h18M3 18v2M21 18v2M7 9V6h4v3"/>',users:'<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>',tag:'<path d="M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0L2 12V2h10l8.6 8.6a2 2 0 010 2.8z"/><circle cx="7" cy="7" r="1.5"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20"/>',card:'<rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/>',chart:'<path d="M12 20V10M18 20V4M6 20v-4"/>',brief:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/>',msg:'<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',cog:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',search:'<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>',bell:'<path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',out:'<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>',crown:'<path d="M2 18l2-11 6 5 2-8 2 8 6-5 2 11z"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24">${IC[n]||''}</svg>`;
const LOGO='<svg width="38" height="38" viewBox="0 0 40 40"><defs><linearGradient id="lgx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs><path d="M20 3 4 36h8l8-17 8 17h8z" fill="url(#lgx)"/><path d="M13 36l7-10 7 10z" fill="#fff" opacity=".85"/></svg>';

/* ---------- peran & menu ---------- */
const MENUS=[['dashboard','Dashboard','grid'],['reservasi','Reservasi','calendar'],['kamar','Kamar & Housekeeping','bed'],['tamu','Tamu (CRM)','users'],['tarif','Tarif & Pendapatan','tag'],['channel','Channel & Booking','globe'],['pos','POS & Tagihan','card'],['laporan','Laporan','chart'],['karyawan','Karyawan (HR)','brief'],['crm','Pelanggan','msg'],['pengguna','Akun & Akses','shield'],['pengaturan','Pengaturan','cog']];
const DEF_ROLES={owner:['*'],superadmin:['*'],manager:['dashboard','reservasi','kamar','tamu','tarif','channel','pos','laporan','karyawan','crm'],staf:['dashboard','reservasi','kamar','tamu','crm','karyawan'],kasir:['dashboard','pos','reservasi']};
function allowedMenus(){
  if(['owner','superadmin'].includes(U.role))return['*'];
  const c=ROLES.find(r=>r.name===U.role);
  if(c)return String(c.menus||'dashboard').split(',').filter(Boolean);
  return DEF_ROLES[U.role]||['dashboard'];
}
const can=m=>{const a=allowedMenus();return a.includes('*')||a.includes(m)};
const isHR=()=>['owner','superadmin','manager'].includes(U.role);

/* ---------- util UI ---------- */
function toast(m,t){const e=document.createElement('div');e.className='toast '+(t||'');e.textContent=m;document.body.appendChild(e);setTimeout(()=>e.remove(),t==='err'?4500:2200)}
function modal(title,html,o={}){
  const ov=document.createElement('div');ov.className='ov';
  ov.innerHTML=`<div class="mdl ${o.wide?'wide':''}"><div class="mh"><b>${esc(title)}</b><button class="x" data-close>✕</button></div><div class="mb">${html}</div></div>`;
  document.body.appendChild(ov);document.body.style.overflow='hidden';
  const close=()=>{ov.remove();if(!$('.ov'))document.body.style.overflow=''};
  ov.addEventListener('mousedown',e=>{if(e.target===ov)close()});
  ov.addEventListener('click',e=>{if(e.target.closest('[data-close]'))close()});
  return{close,el:ov,$:s=>$(s,ov)};
}
async function load(...ts){await Promise.all(ts.map(async t=>{try{D[t]=await PG.list(t)}catch(e){console.warn(t,e.message);D[t]=[]}}))}
const ptitle=(h,s)=>`<div class="pt"><h2>${h}</h2><p>${s||''}</p></div>`;
const BC={Tersedia:'green',Aktif:'green',Selesai:'green',Terhubung:'green',Disetujui:'green',Dibayar:'green','Check-out':'green',Menang:'green',Diterima:'green',Hadir:'green',Pemasukan:'green',Dipesan:'blue','Check-in':'blue',Terisi:'blue',Dikerjakan:'blue',Diproses:'blue',Wawancara:'blue',Dihubungi:'blue',Penawaran:'blue',Baru:'blue',Melamar:'blue',Undangan:'blue',Menunggu:'amber','Perlu Dibersihkan':'amber',Draft:'amber',Sedang:'amber',Cuti:'amber',Terlambat:'amber',Izin:'amber',Sakit:'amber',Dibatalkan:'red',Perbaikan:'red',Ditolak:'red',Kalah:'red',Nonaktif:'red',Terputus:'red',Tinggi:'red',Alpha:'red',Pengeluaran:'red',Rendah:'gray',VIP:'purple'};
const badge=v=>v?`<span class="pill ${BC[v]||'gray'}">${esc(v)}</span>`:'';
const waLink=(ph,txt)=>'https://wa.me/'+String(ph||'').replace(/\D/g,'').replace(/^0/,'62')+(txt?'?text='+encodeURIComponent(txt):'');
function csv(rows,cols,name){const q=v=>{let t=String(v==null?'':v);if(/^[=+\-@\t\r]/.test(t)&&isNaN(Number(t)))t="'"+t;return'"'+t.replace(/"/g,'""')+'"'};const t=[cols.join(','),...rows.map(r=>cols.map(c=>q(r[c])).join(','))].join('\n');PG.download(new Blob(['\ufeff'+t],{type:'text/csv'}),name+'.csv')}
const co=()=>(D.company&&D.company[0])||{name:'PUGUH-JOGJA Hotel'};
const sortNum=a=>[...a].sort((x,y)=>String(x).localeCompare(String(y),undefined,{numeric:true}));

/* ---------- definisi entitas ---------- */
const F=(k,l,type='text',o={})=>({k,l,type,...o});
const RS=['Tersedia','Terisi','Perlu Dibersihkan','Perbaikan'];
const DEPT=['Manajemen','Front Office','Housekeeping','F&B','Keuangan','Engineering','Sales & Marketing'];
const SRC=['Langsung','Website','Traveloka','Booking.com','Agoda','Tiket.com','Walk-in'];
const PAYM=['Tunai','Kartu','QRIS','Transfer','Folio'];
const CAT_IN=['Kamar','Restoran','Kafe','Spa','Laundry','Minibar','Keanggotaan','Lainnya'];
const CAT_EX=['Gaji','Listrik & Air','Bahan Makanan','Perawatan','Pemasaran','Komisi OTA','Pajak & Retribusi','Operasional Lain'];
const roomTypes=()=>[...new Set([...(D.rooms||[]).map(r=>r.type),'Standard','Deluxe','Suite'])];
const empNames=()=>['',...(D.employees||[]).map(e=>e.name)];
const ENT={
 rooms:{t:'rooms',title:'Kamar',f:[F('number','Nomor Kamar','text',{req:1}),F('type','Tipe','select',{opts:['Standard','Deluxe','Suite','Family']}),F('floor','Lantai','number',{def:1}),F('rate','Tarif/malam','number',{def:0}),F('capacity','Kapasitas','number',{def:2}),F('status','Status','select',{opts:RS,def:'Tersedia'}),F('notes','Catatan','textarea')],list:['number','type','floor','rate','capacity','status'],search:['number','type','status'],money:['rate'],badge:['status']},
 guests:{t:'guests',title:'Tamu',f:[F('name','Nama Lengkap','text',{req:1}),F('phone','No. HP/WA','tel'),F('email','Email','email'),F('id_number','No. KTP/Paspor'),F('nationality','Kewarganegaraan','text',{def:'Indonesia'}),F('tier','Kategori','select',{opts:['Reguler','VIP']}),F('preferences','Preferensi (bantal, lantai, makanan…)','textarea'),F('notes','Catatan Khusus','textarea')],list:['name','phone','email','tier','preferences'],search:['name','phone','email','preferences'],badge:['tier']},
 reservations:{t:'reservations',title:'Reservasi',f:[F('code','Kode','text',{ro:1,def:()=>'RSV'+Date.now().toString().slice(-7)}),F('guest_name','Nama Tamu','text',{req:1}),F('guest_phone','No. HP/WA','tel'),F('room_number','Kamar','select',{req:1,opts:()=>sortNum((D.rooms||[]).map(r=>r.number))}),F('check_in','Check-in','date',{req:1}),F('check_out','Check-out','date',{req:1}),F('adults','Jumlah Tamu','number',{def:2}),F('source','Sumber','select',{opts:SRC}),F('rate','Tarif/malam','number',{def:0}),F('total','Total Kamar','number',{def:0}),F('paid','Sudah Dibayar','number',{def:0}),F('member_no','No. Member (opsional)','text'),F('status','Status','select',{opts:['Dipesan','Check-in','Check-out','Dibatalkan'],def:'Dipesan'}),F('notes','Catatan','textarea')],list:['code','guest_name','room_number','check_in','check_out','source','total','status'],search:['code','guest_name','room_number','source','status'],money:['total','paid','rate'],badge:['status']},
 transactions:{t:'transactions',title:'Transaksi',f:[F('tx_date','Tanggal','date',{req:1,def:()=>today()}),F('type','Jenis','select',{opts:['Pemasukan','Pengeluaran']}),F('category','Kategori','select',{opts:[...CAT_IN,...CAT_EX]}),F('description','Keterangan'),F('amount','Jumlah (Rp)','number',{req:1}),F('method','Metode','select',{opts:PAYM}),F('reservation_code','Kode Reservasi (opsional)')],list:['tx_date','type','category','description','amount','method'],search:['category','description','type','reservation_code'],money:['amount'],badge:['type']},
 rates:{t:'rates',title:'Aturan Tarif',f:[F('name','Nama Aturan','text',{req:1}),F('room_type','Tipe Kamar','select',{opts:roomTypes}),F('base_price','Harga Dasar','number'),F('adjust_pct','Penyesuaian (%)','number',{def:0}),F('start_date','Mulai','date'),F('end_date','Sampai','date'),F('min_occupancy','Berlaku jika okupansi ≥ (%)','number',{def:0}),F('active','Aktif','select',{opts:['Ya','Tidak']})],list:['name','room_type','base_price','adjust_pct','start_date','end_date','min_occupancy','active'],search:['name','room_type'],money:['base_price']},
 channels:{t:'channels',title:'Channel OTA',f:[F('name','Nama OTA','text',{req:1}),F('status','Status','select',{opts:['Terhubung','Terputus']}),F('markup_pct','Markup Harga (%)','number',{def:0}),F('commission_pct','Komisi (%)','number',{def:0}),F('allotment','Alokasi Kamar','number',{def:0})],list:['name','status','markup_pct','commission_pct','allotment'],search:['name'],badge:['status'],extra:[{h:'Sinkron Terakhir',fn:r=>r.last_sync?new Date(r.last_sync).toLocaleString('id-ID'):'-'}]},
 housekeeping:{t:'housekeeping',title:'Tugas Housekeeping',f:[F('room_number','Kamar','select',{req:1,opts:()=>sortNum((D.rooms||[]).map(r=>r.number))}),F('task','Tugas','text',{def:'Bersihkan kamar'}),F('assigned_to','Petugas','select',{opts:()=>['',...(D.employees||[]).filter(e=>e.department==='Housekeeping').map(e=>e.name)]}),F('status','Status','select',{opts:['Menunggu','Dikerjakan','Selesai']}),F('task_date','Tanggal','date',{def:()=>today()}),F('notes','Catatan','textarea')],list:['task_date','room_number','task','assigned_to','status'],search:['room_number','task','assigned_to','status'],badge:['status']},
 employees:{t:'employees',title:'Karyawan',f:[F('nik','NIK'),F('name','Nama','text',{req:1}),F('position','Jabatan'),F('department','Departemen','select',{opts:DEPT}),F('phone','No. HP','tel'),F('email','Email','email'),F('join_date','Tanggal Bergabung','date'),F('salary','Gaji Pokok','number',{def:0}),F('status','Status','select',{opts:['Aktif','Cuti','Nonaktif']}),F('supervisor','Atasan Langsung','select',{opts:empNames}),F('address','Alamat','textarea'),F('doc_url','Tautan Dokumen (KTP/kontrak)')],list:['name','position','department','phone','salary','status'],search:['name','position','department','nik','email'],money:['salary'],badge:['status']},
 attendance:{t:'attendance',title:'Absensi',f:[F('employee_name','Karyawan','select',{req:1,opts:empNames}),F('att_date','Tanggal','date',{req:1,def:()=>today()}),F('shift','Shift','select',{opts:['Pagi','Siang','Malam']}),F('clock_in','Jam Masuk','time'),F('clock_out','Jam Pulang','time'),F('overtime_hours','Lembur (jam)','number',{def:0}),F('status','Status','select',{opts:['Hadir','Terlambat','Izin','Sakit','Alpha']})],list:['att_date','employee_name','shift','clock_in','clock_out','overtime_hours','status'],search:['employee_name','status','shift'],badge:['status']},
 leaves:{t:'leaves',title:'Pengajuan Cuti',f:[F('employee_name','Karyawan','select',{req:1,opts:empNames}),F('leave_type','Jenis','select',{opts:['Cuti Tahunan','Sakit','Izin','Cuti Melahirkan','Lainnya']}),F('start_date','Mulai','date',{req:1}),F('end_date','Sampai','date',{req:1}),F('reason','Alasan','textarea'),F('status','Status','select',{opts:['Menunggu','Disetujui','Ditolak'],def:'Menunggu'})],list:['employee_name','leave_type','start_date','end_date','reason','status'],search:['employee_name','leave_type','status'],badge:['status']},
 payroll:{t:'payroll',title:'Slip Gaji',f:[F('employee_name','Karyawan','select',{req:1,opts:empNames}),F('period','Periode (YYYY-MM)','text',{req:1,def:()=>today().slice(0,7)}),F('base_salary','Gaji Pokok','number',{def:0}),F('allowance','Tunjangan','number',{def:0}),F('overtime_pay','Upah Lembur','number',{def:0}),F('claims','Klaim/Reimbursement','number',{def:0}),F('deduction','Potongan','number',{def:0}),F('net_pay','Gaji Bersih (otomatis)','number',{def:0}),F('status','Status','select',{opts:['Draft','Dibayar']})],list:['employee_name','period','base_salary','allowance','overtime_pay','claims','deduction','net_pay','status'],search:['employee_name','period','status'],money:['base_salary','allowance','overtime_pay','claims','deduction','net_pay'],badge:['status']},
 kpis:{t:'kpis',title:'KPI / Target',f:[F('employee_name','Karyawan','select',{req:1,opts:empNames}),F('goal','Sasaran Kerja','text',{req:1}),F('target','Target','number',{def:100}),F('actual','Pencapaian','number',{def:0}),F('period','Periode','text',{def:()=>today().slice(0,7)}),F('review','Catatan Evaluasi','textarea')],list:['employee_name','goal','target','actual','period'],search:['employee_name','goal','period'],extra:[{h:'Capaian',fn:r=>{const p=Math.round((Number(r.actual)||0)/(Number(r.target)||1)*100);return`<div class="row"><div class="prog"><i style="width:${Math.min(100,p)}%"></i></div><b>${p}%</b></div>`}}]},
 candidates:{t:'candidates',title:'Kandidat',f:[F('name','Nama','text',{req:1}),F('position','Posisi Dilamar'),F('phone','No. HP','tel'),F('email','Email','email'),F('stage','Tahap','select',{opts:['Melamar','Wawancara','Penawaran','Diterima','Ditolak']}),F('notes','Catatan / Checklist onboarding','textarea')],list:['name','position','phone','stage','notes'],search:['name','position','stage'],badge:['stage']},
 leads:{t:'leads',title:'Lead',f:[F('name','Nama / Perusahaan','text',{req:1}),F('phone','No. HP/WA','tel'),F('email','Email','email'),F('source','Sumber','select',{opts:['WhatsApp','Instagram','Website','Referensi','Corporate','Travel Agent']}),F('value','Nilai Potensi (Rp)','number',{def:0}),F('stage','Tahap','select',{opts:['Baru','Dihubungi','Penawaran','Menang','Kalah']}),F('owner_name','PIC Sales','select',{opts:empNames}),F('notes','Catatan','textarea')],list:['name','source','value','stage'],search:['name','source','stage'],money:['value'],badge:['stage']},
 tickets:{t:'tickets',title:'Tiket Pelanggan',f:[F('customer','Pelanggan','text',{req:1}),F('channel','Kanal','select',{opts:['WhatsApp','Telepon','Email','Instagram','Langsung','ESS']}),F('subject','Subjek','text',{req:1}),F('priority','Prioritas','select',{opts:['Rendah','Sedang','Tinggi'],def:'Sedang'}),F('status','Status','select',{opts:['Baru','Diproses','Selesai']}),F('assigned_to','Ditangani','select',{opts:empNames}),F('notes','Catatan','textarea')],list:['customer','channel','subject','priority','status','assigned_to'],search:['customer','subject','status','channel'],badge:['priority','status']},
 profiles:{t:'profiles',title:'Akun',f:[F('name','Nama','text',{req:1}),F('email','Email','email',{req:1}),F('password','Kata sandi awal (min. 8 karakter; kosongkan = kirim undangan email)','password',{virtual:'form'}),F('role','Peran','select',{opts:()=>[...new Set([...Object.keys(DEF_ROLES),...(D.roles||[]).map(r=>r.name)])]}),F('unit','Unit/Departemen','select',{opts:['',...DEPT]}),F('status','Status','select',{opts:['Aktif','Nonaktif','Undangan']}),F('mfa','MFA/2FA','select',{opts:['Nonaktif','Aktif']})],list:['name','email','role','unit','status','mfa'],search:['name','email','role','unit','status'],badge:['status']},
 roles:{t:'roles',title:'Peran Kustom',f:[F('name','Nama Peran (huruf kecil)','text',{req:1}),F('description','Deskripsi'),F('menus','Menu yang boleh diakses','menus')],list:['name','description','menus'],search:['name','description']},
 audit_logs:{t:'audit_logs',title:'Audit Log',f:[F('created_at','Waktu','datetime'),F('user_email','Pengguna'),F('action','Aksi'),F('entity','Menu/Data'),F('detail','Detail')],list:['created_at','user_email','action','entity','detail'],search:['user_email','action','entity','detail']},
 company:{t:'company',title:'Profil Perusahaan',f:[F('name','Nama Hotel','text',{req:1}),F('address','Alamat','textarea'),F('phone','Telepon','tel'),F('email','Email','email'),F('website','Website'),F('tax_id','NPWP'),F('checkin_time','Jam Check-in','time',{def:'14:00'}),F('checkout_time','Jam Check-out','time',{def:'12:00'}),F('target_revenue','Target Pendapatan/bulan (Rp)','number',{def:100000000})],list:['name'],search:['name']},
 security:{t:'company',title:'Kebijakan Keamanan',f:[F('pw_min_length','Panjang minimal sandi','select',{opts:['8','10','12','14']}),F('pw_expire_days','Paksa ganti sandi tiap (hari, 0 = tidak)','select',{opts:['0','30','60','90','180']}),F('require_mfa','Wajibkan MFA','select',{opts:['Tidak','Ya']}),F('session_minutes','Auto-logout tidak aktif (menit)','select',{opts:['15','30','60','120','480']})],list:['pw_min_length'],search:['pw_min_length']}
};

/* ---------- form & CRUD generik ---------- */
const optsOf=f=>typeof f.opts==='function'?f.opts():f.opts;
function fieldHTML(f,v){
  const id='f_'+f.k,val=v==null?'':v,cls=f.type==='textarea'?'full':'';
  if(f.type==='menus'){const cur=String(val).split(',');return`<div class="full"><label>${f.l}</label><div class="chk" style="margin-top:6px">${MENUS.map(m=>`<label class="ck"><input type="checkbox" name="mn" value="${m[0]}" ${cur.includes(m[0])?'checked':''}> ${m[1]}</label>`).join('')}</div></div>`}
  if(f.type==='select')return`<label>${f.l}<select id="${id}" class="in">${optsOf(f).map(o=>`<option value="${esc(o)}" ${String(o)===String(val)?'selected':''}>${esc(o)||'—'}</option>`).join('')}</select></label>`;
  if(f.type==='textarea')return`<label class="${cls}">${f.l}<textarea id="${id}" class="in" rows="2">${esc(val)}</textarea></label>`;
  const t=f.type==='time'&&val?String(val).slice(0,5):val;
  return`<label>${f.l}<input id="${id}" class="in" type="${f.type||'text'}" value="${esc(f.type==='date'&&t?String(t).slice(0,10):t)}" ${f.type==='number'?'step="any"':''} ${f.ro?'readonly':''}></label>`;
}
function readForm(E){
  const row={};
  for(const f of E.f){
    if((f.virtual&&f.virtual!=='form')||f.type==='datetime')continue;
    if(f.type==='menus'){row[f.k]=$$('input[name=mn]:checked').map(x=>x.value).join(',');continue}
    const el=$('#f_'+f.k);if(!el)continue;let v=el.value;
    if(f.type==='number'||(f.type==='select'&&['pw_min_length','pw_expire_days','session_minutes'].includes(f.k)))v=v===''?0:Number(v);
    else if((f.type==='date'||f.type==='time')&&v==='')v=null;
    else v=v.trim();
    row[f.k]=v;
  }
  return row;
}
function errMsg(e){
  const m=String((e&&e.message)||e||'');
  if(/no_double_booking|exclusion constraint/i.test(m))return'Kamar sudah dipesan pada tanggal tersebut (double booking dicegah).';
  if(/duplicate key|unique constraint/i.test(m))return'Data dengan nilai yang sama sudah ada.';
  if(/row-level security/i.test(m))return'Peran Anda tidak memiliki izin untuk aksi ini.';
  if(/Failed to fetch|NetworkError/i.test(m))return'Tidak dapat terhubung ke server. Periksa koneksi internet.';
  return m;
}
const summary=r=>Object.values(r||{}).filter(v=>v!==''&&v!=null&&typeof v!=='object').slice(0,3).join(' · ').slice(0,120);
function openForm(key,row,o,done,prefill){
  const E=ENT[key],isNew=!row,pf=prefill||{};
  const body=`<form id="frm" class="fg">${E.f.filter(f=>f.type!=='datetime'&&(!f.virtual||f.virtual==='form')).map(f=>{let v=isNew?(pf[f.k]!==undefined?pf[f.k]:(typeof f.def==='function'?f.def():f.def)):row[f.k];return fieldHTML(f,v)}).join('')}<div class="full err" id="ferr"></div><div class="full row end"><button type="button" class="btn ghost" data-close>Batal</button><button class="btn">Simpan</button></div></form>`;
  const m=modal((isNew?'Tambah ':'Ubah ')+E.title,body);
  if(o.onOpen)o.onOpen(row);
  $('#frm').onsubmit=async ev=>{
    ev.preventDefault();const r=readForm(E),fe=t=>{$('#ferr').textContent=t};
    for(const f of E.f){if(f.req&&(r[f.k]===''||r[f.k]==null))return fe(f.l+' wajib diisi')}
    try{
      if(o.before){const er=await o.before(r,row);if(er)return fe(er)}
      if(o.save)await o.save(r,row);else if(row)await PG.update(E.t,row.id,r);else await PG.insert(E.t,r);
      PG.log(row?'Ubah':'Tambah',E.title,summary(r));
      if(o.after)await o.after(r,row);
      m.close();toast('Tersimpan');done&&done();
    }catch(e){fe(errMsg(e))}
  };
}
function cell(E,k,r){
  const v=r[k],f=E.f.find(x=>x.k===k)||{};
  if(E.badge&&E.badge.includes(k))return badge(v);
  if(E.money&&E.money.includes(k))return rp(v);
  if(f.type==='date')return fdate(v);
  if(f.type==='datetime')return v?new Date(v).toLocaleString('id-ID',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}):'';
  if(f.type==='time')return v?String(v).slice(0,5):'';
  if(k==='menus')return esc(String(v||'').split(',').join(', '));
  return esc(v==null?'':v);
}
async function crud(el,key,o={}){
  const E=ENT[key];await load(E.t,...(o.need||[]));
  const refresh=()=>crud(el,key,o);let q='';
  el.innerHTML=`<div class="bar"><input class="in sm" id="q" placeholder="Cari ${E.title.toLowerCase()}…"><span class="sp"></span>${o.bar||''}<button class="btn ghost" data-a="csv">⭳ CSV</button>${o.noAdd?'':'<button class="btn" data-a="add">+ Tambah</button>'}</div><div class="tw" id="tw"></div>`;
  const draw=()=>{
    const rows=D[E.t].filter(r=>!q||E.search.some(k=>String(r[k]==null?'':r[k]).toLowerCase().includes(q)));
    $('#tw',el).innerHTML=rows.length?`<table><thead><tr>${E.list.map(k=>`<th>${E.f.find(f=>f.k===k).l}</th>`).join('')}${(E.extra||[]).map(x=>`<th>${x.h}</th>`).join('')}<th></th></tr></thead><tbody>${rows.map(r=>`<tr>${E.list.map(k=>`<td>${cell(E,k,r)}</td>`).join('')}${(E.extra||[]).map(x=>`<td>${x.fn(r)}</td>`).join('')}<td class="act">${o.actions?o.actions(r):''}${o.noEdit?'':`<button class="ib" data-a="edit" data-id="${r.id}" title="Ubah">✎</button>`}${o.noDel?'':`<button class="ib del" data-a="del" data-id="${r.id}" title="Hapus">✕</button>`}</td></tr>`).join('')}</tbody></table>`:'<div class="empty">Belum ada data.</div>';
  };
  el.onclick=async e=>{
    const b=e.target.closest('[data-a]');if(!b||!el.contains(b))return;
    const a=b.dataset.a,id=b.dataset.id,r=id?D[E.t].find(x=>x.id===id):null;
    try{
      if(a==='add')openForm(key,null,o,refresh);
      else if(a==='edit')openForm(key,r,o,refresh);
      else if(a==='del'){if(!confirm('Hapus data ini?'))return;if(o.beforeDel)await o.beforeDel(r);await PG.remove(E.t,id);PG.log('Hapus',E.title,summary(r));toast('Dihapus');refresh()}
      else if(a==='csv')csv(D[E.t],E.csv||E.f.filter(f=>!f.virtual).map(f=>f.k),E.t);
      else if(o.onAction)await o.onAction(a,r,refresh);
    }catch(err){toast(errMsg(err),'err')}
  };
  el.oninput=e=>{if(e.target.id==='q'){q=e.target.value.toLowerCase();draw()}};
  el.onchange=e=>{if(o.onChange)o.onChange(e,refresh)};
  draw();
}
function tabs(el,list,start){
  el.innerHTML=`<div class="tabs">${list.map(t=>`<button data-t="${t[0]}">${t[1]}</button>`).join('')}</div><div class="tc"></div>`;
  const go=async id=>{
    $$('.tabs button',el).forEach(b=>b.classList.toggle('on',b.dataset.t===id));
    const c=$('.tc',el);c.onclick=c.oninput=c.onchange=null;c.innerHTML='<div class="load">Memuat…</div>';
    try{await list.find(t=>t[0]===id)[2](c)}catch(e){console.error(e);c.innerHTML=`<div class="card err">${esc(e.message||e)}</div>`}
  };
  $('.tabs',el).onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.t)};
  go(start||list[0][0]);
}
const stat=(l,v,s)=>`<div class="card"><div class="sh"><span>${l}</span></div><div class="sv"><b>${v}</b></div>${s?`<small class="mut">${s}</small>`:''}</div>`;

/* ======================= RESERVASI ======================= */
const ACTIVE=['Dipesan','Check-in'];
const overlap=(room,ci,co,ign)=>D.reservations.find(r=>r.id!==ign&&r.room_number===room&&ACTIVE.includes(r.status)&&ci<r.check_out&&co>r.check_in);
const RES={
  need:['rooms','guests'],
  onOpen(){
    const calc=()=>{const ci=$('#f_check_in').value,co2=$('#f_check_out').value;if(ci&&co2&&co2>ci){let t=nights(ci,co2)*(Number($('#f_rate').value)||0);const mn=($('#f_member_no').value||'').trim(),mm=mn&&(D.members||[]).find(x=>x.member_no===mn&&x.status==='Aktif');if(mm){const d=MB.discountPct(mm).total;t=Math.round(t*(100-d)/100);$('#f_member_no').title='Diskon member '+d+'% diterapkan'}$('#f_total').value=t}};
    MB.ensure().then(()=>{const e=$('#f_member_no');if(e)e.onchange=calc});
    $('#f_room_number').onchange=()=>{const rm=D.rooms.find(x=>x.number===$('#f_room_number').value);if(rm)$('#f_rate').value=rm.rate;calc()};
    ['f_check_in','f_check_out','f_rate'].forEach(i=>$('#'+i).onchange=calc);
  },
  async before(row,old){
    if(row.check_out<=row.check_in)return'Tanggal check-out harus setelah check-in';
    if(ACTIVE.includes(row.status)){const c=overlap(row.room_number,row.check_in,row.check_out,old&&old.id);if(c)return`Kamar ${row.room_number} sudah dipesan ${c.guest_name} (${fdate(c.check_in)} – ${fdate(c.check_out)}). Double booking dicegah.`}
    if(!row.code)row.code='RSV'+Date.now().toString().slice(-7);
    await MB.ensure();row.member_no=(row.member_no||'').trim();if(row.member_no&&!D.members.find(x=>x.member_no===row.member_no))return'No. member '+row.member_no+' tidak ditemukan';
    if(!D.guests.find(g=>g.name.toLowerCase()===row.guest_name.toLowerCase()))await PG.insert('guests',{name:row.guest_name,phone:row.guest_phone||'',tier:'Reguler'});
  },
  async after(row,old){
    const rm=D.rooms.find(x=>x.number===row.room_number);
    if(row.status==='Check-in'&&rm&&rm.status!=='Terisi')await PG.update('rooms',rm.id,{status:'Terisi'});
    if(old&&old.status==='Check-in'&&row.status==='Dibatalkan'&&rm&&rm.status==='Terisi')await PG.update('rooms',rm.id,{status:'Tersedia'});
    if(row.status==='Check-out'&&(!old||old.status!=='Check-out')){await load('transactions');const p=await settleCheckout({...old,...row},true);if(p)toast('Check-out · +'+p+' poin member')}
  }
};
async function doCheckin(r){
  await load('rooms');await PG.update('reservations',r.id,{status:'Check-in'});
  const rm=D.rooms.find(x=>x.number===r.room_number);if(rm)await PG.update('rooms',rm.id,{status:'Terisi'});
  PG.log('Check-in','Reservasi',`${r.code} ${r.guest_name} kamar ${r.room_number}`);toast('Check-in berhasil');
}
async function settleCheckout(r,skipStatus){
  await load('rooms','transactions');
  if(!D.transactions.some(t=>t.reservation_code===r.code&&t.category==='Kamar'))
    await PG.insert('transactions',{tx_date:today(),type:'Pemasukan',category:'Kamar',description:`Kamar ${r.room_number} (${nights(r.check_in,r.check_out)} malam) – ${r.guest_name}`,amount:Number(r.total)||0,method:'Folio',reservation_code:r.code});
  if(!skipStatus)await PG.update('reservations',r.id,{status:'Check-out'});
  const rm=D.rooms.find(x=>x.number===r.room_number);
  if(rm){await PG.update('rooms',rm.id,{status:'Perlu Dibersihkan'});await PG.insert('housekeeping',{room_number:rm.number,task:'Bersihkan kamar (setelah check-out)',assigned_to:'',status:'Menunggu',task_date:today(),notes:r.guest_name})}
  try{return await earnFromStay(r)}catch(e){toast('Poin member gagal: '+errMsg(e),'err');return 0}
}
async function doCheckout(r){
  const p=await settleCheckout(r);
  PG.log('Check-out','Reservasi',`${r.code} ${r.guest_name}`);toast('Check-out berhasil · tugas housekeeping dibuat'+(p?' · +'+p+' poin member':''));
}
async function invoice(r){
  await load('transactions','company');
  const ex=D.transactions.filter(t=>t.reservation_code===r.code&&t.category!=='Kamar'&&t.type==='Pemasukan');
  const n=nights(r.check_in,r.check_out),sub=Number(r.total)||0,extra=ex.reduce((s,t)=>s+Number(t.amount),0),tot=sub+extra,paid=Number(r.paid)||0;
  const body=`<table><tr><td>Tamu</td><td>${esc(r.guest_name)}</td><td>Kode</td><td>${esc(r.code)}</td></tr><tr><td>Kamar</td><td>${esc(r.room_number)}</td><td>Menginap</td><td>${fdate(r.check_in)} – ${fdate(r.check_out)} (${n} malam)</td></tr></table>
  <table><tr><th>Deskripsi</th><th class="r">Jumlah</th></tr><tr><td>Kamar ${esc(r.room_number)} × ${n} malam @ ${rp(r.rate)}</td><td class="r">${rp(sub)}</td></tr>${ex.map(t=>`<tr><td>${esc(t.category)} – ${esc(t.description||'')} (${fdate(t.tx_date)})</td><td class="r">${rp(t.amount)}</td></tr>`).join('')}
  <tr class="tot"><td>Total Tagihan</td><td class="r">${rp(tot)}</td></tr><tr><td>Sudah dibayar</td><td class="r">${rp(paid)}</td></tr><tr class="tot"><td>Sisa Pembayaran</td><td class="r">${rp(Math.max(0,tot-paid))}</td></tr></table>`;
  PG.docDialog('Invoice '+r.code,PG.docWrap(co(),'INVOICE '+r.code,body),{phone:r.guest_phone});
}
function resDetail(r,done){
  const st=r.status,m=modal('Reservasi '+r.code,`<div class="kv"><span>Tamu</span><b>${esc(r.guest_name)}</b><span>Kontak</span><div>${esc(r.guest_phone||'-')}</div><span>Kamar</span><div>${esc(r.room_number)}</div><span>Menginap</span><div>${fdate(r.check_in)} – ${fdate(r.check_out)} (${nights(r.check_in,r.check_out)} malam)</div><span>Sumber</span><div>${esc(r.source||'-')}</div><span>Total / Dibayar</span><div>${rp(r.total)} / ${rp(r.paid)}</div><span>Status</span><div>${badge(st)}</div><span>Catatan</span><div>${esc(r.notes||'-')}</div></div>
  <div class="row wrap">${st==='Dipesan'?'<button class="btn" data-x="ci">Check-in</button>':''}${st==='Check-in'?'<button class="btn" data-x="co">Check-out</button>':''}<button class="btn ghost" data-x="inv">Invoice / PDF</button><button class="btn ghost" data-x="edit">Ubah</button>${ACTIVE.includes(st)?'<button class="btn red" data-x="cx">Batalkan</button>':''}</div>`);
  m.el.addEventListener('click',async e=>{
    const b=e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x;
    try{
      if(x==='inv'){invoice(r);return}
      if(x==='edit'){m.close();openForm('reservations',r,RES,done);return}
      if(x==='ci')await doCheckin(r);
      if(x==='co'){if(!confirm('Check-out tamu '+r.guest_name+'?'))return;await doCheckout(r);m.close();await load('transactions');const nr=(await PG.list('reservations')).find(z=>z.id===r.id);invoice(nr||r);done&&done();return}
      if(x==='cx'){if(!confirm('Batalkan reservasi ini?'))return;await PG.update('reservations',r.id,{status:'Dibatalkan'});if(st==='Check-in'){await load('rooms');const rm=D.rooms.find(x=>x.number===r.room_number);if(rm&&rm.status==='Terisi')await PG.update('rooms',rm.id,{status:'Tersedia'})}PG.log('Batal','Reservasi',r.code);toast('Reservasi dibatalkan')}
      m.close();done&&done();
    }catch(err){toast(errMsg(err),'err')}
  });
}
function selfService(done){
  const m=modal('Self Check-in / Check-out',`<div class="col" style="display:flex;flex-direction:column;gap:12px"><p class="mut">Tamu memasukkan kode reservasi dan nama. Sistem otomatis menentukan check-in atau check-out.</p><label>Kode Reservasi<input class="in" id="sc" placeholder="RSV0000000"></label><label>Nama Tamu<input class="in" id="sn"></label><div class="err" id="se"></div><button class="btn" id="sg">Proses</button></div>`);
  $('#sg',m.el).onclick=async()=>{
    const er=t=>{$('#se',m.el).textContent=t};await load('reservations','rooms');
    const r=D.reservations.find(x=>x.code.toLowerCase()===$('#sc',m.el).value.trim().toLowerCase()&&x.guest_name.toLowerCase()===$('#sn',m.el).value.trim().toLowerCase());
    if(!r)return er('Kode dan nama tidak cocok.');
    try{
      if(r.status==='Dipesan'){if(r.check_in>today())return er('Check-in baru tersedia mulai '+fdate(r.check_in));await doCheckin(r);m.close();done&&done()}
      else if(r.status==='Check-in'){await doCheckout(r);m.close();done&&done();const nr=(await PG.list('reservations')).find(z=>z.id===r.id);invoice(nr||r)}
      else er('Reservasi berstatus '+r.status+'.');
    }catch(e){er(e.message)}
  };
}
let tcStart=null;
async function tapeTab(c){
  await load('rooms','reservations','guests');
  tcStart=tcStart||addDays(today(),-1);const N=14,T=today();
  const days=[...Array(N)].map((_,i)=>addDays(tcStart,i)),rooms=[...D.rooms].sort((a,b)=>String(a.number).localeCompare(String(b.number),undefined,{numeric:true})),act=D.reservations.filter(r=>ACTIVE.includes(r.status));
  let h=`<div class="bar"><button class="btn ghost" data-a="prev">‹</button><button class="btn ghost" data-a="now">Hari ini</button><button class="btn ghost" data-a="next">›</button><b>${fdate(days[0])} – ${fdate(days[N-1])}</b><span class="sp"></span><button class="btn ghost" data-a="self">Self Check-in/out</button><button class="btn" data-a="new">+ Reservasi</button></div><div class="legend"><span><i class="lg bk"></i>Dipesan</span><span><i class="lg ci"></i>Check-in</span><span><i class="lg em"></i>Kosong (klik untuk memesan)</span></div><div class="tw tape"><table><thead><tr><th class="stick">Kamar</th>${days.map(d=>`<th class="${d===T?'today':''}">${new Date(d+'T00:00:00').toLocaleDateString('id-ID',{weekday:'short'})}<br><b>${d.slice(8)}</b></th>`).join('')}</tr></thead><tbody>`;
  for(const rm of rooms){
    h+=`<tr><th class="stick">${esc(rm.number)}<small>${esc(rm.type||'')}</small></th>`;
    for(let i=0;i<N;){
      const d=days[i],r=act.find(x=>x.room_number===rm.number&&x.check_in<=d&&x.check_out>d);
      if(r){const span=Math.min(N-i,nights(d,r.check_out));h+=`<td colspan="${span}" class="rs ${r.status==='Check-in'?'ci':'bk'}" data-a="open" data-id="${r.id}" title="${esc(r.guest_name)} · ${esc(r.code)}">${esc(r.guest_name)}</td>`;i+=span}
      else{h+=`<td class="em" data-a="slot" data-room="${esc(rm.number)}" data-date="${d}"></td>`;i++}
    }
    h+='</tr>';
  }
  c.innerHTML=h+'</tbody></table></div>';
  const redo=()=>tapeTab(c);
  c.onclick=e=>{
    const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
    if(a==='prev'){tcStart=addDays(tcStart,-7);redo()}else if(a==='next'){tcStart=addDays(tcStart,7);redo()}else if(a==='now'){tcStart=null;redo()}
    else if(a==='self')selfService(redo);
    else if(a==='new')openForm('reservations',null,RES,redo,{check_in:today(),check_out:addDays(today(),1)});
    else if(a==='slot'){const rm=D.rooms.find(x=>x.number===b.dataset.room),d=b.dataset.date;openForm('reservations',null,RES,redo,{room_number:rm.number,rate:rm.rate,check_in:d,check_out:addDays(d,1),total:rm.rate})}
    else if(a==='open'){const r=D.reservations.find(x=>x.id===b.dataset.id);if(r)resDetail(r,redo)}
  };
}
async function resListTab(c){
  await crud(c,'reservations',{...RES,actions:r=>`<button class="ib t" data-a="detail" data-id="${r.id}">Detail</button>`,onAction:async(a,r,rf)=>{if(a==='detail')resDetail(r,rf)}});
}

/* ======================= VIEWS ======================= */
const VIEWS={};
VIEWS.dashboard=async el=>{
  await load('rooms','reservations','transactions','audit_logs','employees','company');
  const T=today(),res=D.reservations,rooms=D.rooms;
  const act=res.filter(r=>ACTIVE.includes(r.status)),newToday=res.filter(r=>r.check_in===T&&r.status!=='Dibatalkan').length;
  const occRooms=new Set(res.filter(r=>r.status==='Check-in').map(r=>r.room_number)).size;
  const occ=rooms.length?Math.round(occRooms/rooms.length*100):0;
  const sp=[...Array(14)].map((_,i)=>res.filter(r=>r.check_in===addDays(T,i-13)&&r.status!=='Dibatalkan').length),mx=Math.max(1,...sp);
  const mk=PG.months(7),from=mk[0]+'-01',cal=PG.calc(D.transactions,res,rooms,from,T);
  const incM=(cal.monthly[T.slice(0,7)]||{income:0}).income,target=Number(co().target_revenue)||100000000,perf=Math.round(incM/target*100);
  const labels=mk.map(k=>PG.mlabel(k,true)),inc=mk.map(k=>(cal.monthly[k]||{income:0}).income),exp=mk.map(k=>(cal.monthly[k]||{expense:0}).expense);
  const ev=[];res.forEach(r=>{if(r.status==='Dipesan'&&r.check_in>=T&&r.check_in<=addDays(T,7))ev.push({d:r.check_in,t:'Check-in',n:r.guest_name,rm:r.room_number});if(r.status==='Check-in'&&r.check_out>=T&&r.check_out<=addDays(T,7))ev.push({d:r.check_out,t:'Check-out',n:r.guest_name,rm:r.room_number})});
  ev.sort((a,b)=>a.d.localeCompare(b.d));
  el.innerHTML=`<div class="g3">
   <div class="card"><div class="sh"><span>Reservasi Aktif</span><span class="dots">⋮</span></div><div class="sv"><b>${act.length}</b><em class="up">+${newToday} hari ini</em><div class="spark">${sp.map(v=>`<i style="height:${Math.max(4,v/mx*34)}px"></i>`).join('')}</div></div></div>
   <div class="card"><div class="sh"><span>Okupansi Kamar</span></div><div class="sv"><b>${occ}%</b><small class="mut" style="margin-bottom:4px">${occRooms}/${rooms.length} kamar</small><div class="ring" style="--p:${occ}"></div></div></div>
   <div class="card"><div class="sh"><span>Kinerja Pendapatan</span><span class="dots">▮▮▮</span></div><div class="sv"><b>${perf}%</b><small class="mut" style="margin-bottom:4px">${PG.rpShort(incM)} / ${PG.rpShort(target)}</small></div></div></div>
  <div class="g21"><div class="card"><div class="sh"><b>Ikhtisar Pendapatan</b><span class="kp"><small>Pendapatan 7 bln</small><b>${PG.rpShort(cal.income)}</b></span><span class="kp"><small>Laba</small><b style="color:${cal.profit<0?'var(--bad)':'var(--ok)'}">${PG.rpShort(cal.profit)}</b></span></div>${PG.lineChart(labels,[{name:'Pendapatan',color:'#3b82f6',data:inc},{name:'Pengeluaran',color:'#7c5ce0',data:exp}])}</div>
   <div class="card"><div class="sh"><b>Jadwal Mendatang</b><span class="dots">•••</span></div>${ev.slice(0,4).map(x=>`<div class="ev"><i class="${x.t==='Check-out'?'a':''}"></i><div><b>${esc(x.n)}</b><small>Kamar ${esc(x.rm)} · ${fdate(x.d)}</small></div>${badge(x.t)}</div>`).join('')||'<div class="empty">Tidak ada jadwal 7 hari ke depan.</div>'}<div style="text-align:center"><button class="btn sm" data-go="reservasi">Lihat Semua</button></div></div></div>
  <div class="g21"><div class="card"><div class="sh"><b>Aktivitas Terbaru</b><span class="dots">•••</span></div>${D.audit_logs.slice(0,4).map(a=>`<div class="li"><span class="av s">${esc((a.user_email||'?')[0].toUpperCase())}</span><div><b>${esc(a.action)} · ${esc(a.entity||'')}</b><small>${esc(a.detail||'')}</small></div><small class="mut">${new Date(a.created_at).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})}</small></div>`).join('')||'<div class="empty">Belum ada aktivitas.</div>'}</div>
   <div class="card"><div class="sh"><b>Tim Karyawan</b><span class="dots">•••</span></div>${D.employees.slice(0,4).map(e=>`<div class="li"><span class="av s">${esc(e.name[0])}</span><div><b>${esc(e.name)}</b><small><i class="st" style="${e.status==='Aktif'?'':'background:#f59e0b'}"></i>${e.status==='Aktif'?'Aktif':esc(e.status)} · ${esc(e.position||'')}</small></div></div>`).join('')||'<div class="empty">Data karyawan tidak tersedia.</div>'}</div></div>`;
};
VIEWS.reservasi=async el=>{el.innerHTML=ptitle('Reservasi & Kalender Kamar','Tape chart real-time · otomatis menolak double booking')+'<div id="rv"></div>';tabs($('#rv',el),[['tape','Tape Chart',tapeTab],['list','Daftar Reservasi',resListTab]])};

/* ----- Kamar & Housekeeping ----- */
async function roomsTab(c){
  await load('rooms');const cnt=s=>D.rooms.filter(r=>r.status===s).length;
  c.innerHTML=`<div class="chips">${RS.map(s=>`<span class="pill ${BC[s]}">${s}: ${cnt(s)}</span>`).join('')}</div><div id="rc"></div>`;
  await crud($('#rc',c),'rooms',{actions:r=>`<select class="mini" data-st="${r.id}">${RS.map(s=>`<option ${s===r.status?'selected':''}>${s}</option>`).join('')}</select>`,onChange:async e=>{const id=e.target.dataset.st;if(!id)return;await PG.update('rooms',id,{status:e.target.value});PG.log('Status kamar','Kamar',e.target.value);toast('Status diperbarui');roomsTab(c)}});
}
async function hkTab(c){
  await crud(c,'housekeeping',{need:['rooms','employees'],
   bar:'<button class="btn ghost" data-a="gen">Buat tugas dari kamar kotor</button><button class="btn ghost" data-a="assign">Bagi tugas otomatis</button>',
   actions:r=>r.status==='Selesai'?'':`${r.status==='Menunggu'?`<button class="ib t" data-a="start" data-id="${r.id}">Mulai</button>`:''}<button class="ib t" data-a="done" data-id="${r.id}">Selesai</button>`,
   async onAction(a,r,rf){
    if(a==='start'){await PG.update('housekeeping',r.id,{status:'Dikerjakan'});rf()}
    else if(a==='done'){await PG.update('housekeeping',r.id,{status:'Selesai'});const rm=D.rooms.find(x=>x.number===r.room_number);if(rm&&rm.status==='Perlu Dibersihkan')await PG.update('rooms',rm.id,{status:'Tersedia'});PG.log('HK selesai','Housekeeping','Kamar '+r.room_number);toast('Kamar siap dijual');rf()}
    else if(a==='gen'){let n=0;for(const rm of D.rooms.filter(x=>x.status==='Perlu Dibersihkan')){if(D.housekeeping.some(h=>h.room_number===rm.number&&h.status!=='Selesai'))continue;await PG.insert('housekeeping',{room_number:rm.number,task:'Bersihkan kamar',assigned_to:'',status:'Menunggu',task_date:today()});n++}toast(n+' tugas dibuat');rf()}
    else if(a==='assign'){const st=D.employees.filter(e=>e.department==='Housekeeping'&&e.status==='Aktif');if(!st.length)return toast('Belum ada karyawan departemen Housekeeping','err');let i=0,n=0;for(const h of D.housekeeping.filter(x=>x.status!=='Selesai'&&!x.assigned_to).reverse()){await PG.update('housekeeping',h.id,{assigned_to:st[i++%st.length].name});n++}toast(n+' tugas dibagikan');rf()}
   }});
}
VIEWS.kamar=async el=>{el.innerHTML=ptitle('Kamar & Housekeeping','Status tiap unit & pembagian tugas kebersihan')+'<div id="kv"></div>';tabs($('#kv',el),[['rooms','Daftar Kamar',roomsTab],['hk','Housekeeping',hkTab]])};

/* ----- Tamu / CRM tamu ----- */
/* QR Code generator ringkas (mode byte, koreksi error M, versi 1-6) */
const QR=(function(){
  const ECC_PER_BLOCK=[0,10,16,26,18,24,16],NUM_BLOCKS=[0,1,1,1,2,2,4];
  const EXP=new Array(512),LOG=new Array(256);
  (function(){let x=1;for(let i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11D}for(let i=255;i<512;i++)EXP[i]=EXP[i-255]})();
  const gmul=(a,b)=>(a===0||b===0)?0:EXP[LOG[a]+LOG[b]];
  function rsDivisor(deg){const r=new Array(deg).fill(0);r[deg-1]=1;let root=1;for(let i=0;i<deg;i++){for(let j=0;j<deg;j++){r[j]=gmul(r[j],root);if(j+1<deg)r[j]^=r[j+1]}root=gmul(root,2)}return r}
  function rsRemainder(data,div){const r=new Array(div.length).fill(0);for(const b of data){const f=b^r.shift();r.push(0);div.forEach((c,i)=>{r[i]^=gmul(c,f)})}return r}
  function rawModules(v){let r=(16*v+128)*v+64;if(v>=2){const n=Math.floor(v/7)+2;r-=(25*n-10)*n-55}return r}
  function alignPos(v){if(v===1)return[];const n=Math.floor(v/7)+2,size=v*4+17,step=Math.ceil((v*4+4)/(n*2-2))*2,r=[6];for(let p=size-7;r.length<n;p-=step)r.splice(1,0,p);return r}
  function utf8(s){return Array.from(unescape(encodeURIComponent(s)),c=>c.charCodeAt(0))}
  function encode(text){
    const bytes=utf8(text);let ver=0;
    for(let v=1;v<=6;v++){const dataCw=Math.floor(rawModules(v)/8)-ECC_PER_BLOCK[v]*NUM_BLOCKS[v];if(4+8+bytes.length*8<=dataCw*8){ver=v;break}}
    if(!ver)throw new Error('Teks QR terlalu panjang');
    const rawCw=Math.floor(rawModules(ver)/8),eccLen=ECC_PER_BLOCK[ver],nb=NUM_BLOCKS[ver],dataCw=rawCw-eccLen*nb;
    const bits=[];const put=(val,len)=>{for(let i=len-1;i>=0;i--)bits.push((val>>>i)&1)};
    put(4,4);put(bytes.length,8);bytes.forEach(b=>put(b,8));
    put(0,Math.min(4,dataCw*8-bits.length));while(bits.length%8)bits.push(0);
    for(let pad=0xEC;bits.length<dataCw*8;pad^=0xEC^0x11)put(pad,8);
    const data=[];for(let i=0;i<bits.length;i+=8){let b=0;for(let j=0;j<8;j++)b=(b<<1)|bits[i+j];data.push(b)}
    const numShort=nb-rawCw%nb,shortLen=Math.floor(rawCw/nb)-eccLen,div=rsDivisor(eccLen),blocks=[];
    for(let i=0,k=0;i<nb;i++){const d=data.slice(k,k+shortLen+(i<numShort?0:1));k+=d.length;const e=rsRemainder(d,div);if(i<numShort)d.push(0);blocks.push(d.concat(e))}
    const cw=[];for(let i=0;i<blocks[0].length;i++)blocks.forEach((b,j)=>{if(i!==shortLen||j>=numShort)cw.push(b[i])});
    return{ver,cw};
  }
  function build(text){
    const{ver,cw}=encode(text),size=ver*4+17;
    const mod=[],fn=[];for(let i=0;i<size;i++){mod.push(new Array(size).fill(false));fn.push(new Array(size).fill(false))}
    const set=(x,y,d)=>{mod[y][x]=d;fn[y][x]=true};
    for(let i=0;i<size;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
    const finder=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy)),x=cx+dx,y=cy+dy;if(x>=0&&x<size&&y>=0&&y<size)set(x,y,d!==2&&d!==4)}};
    finder(3,3);finder(size-4,3);finder(3,size-4);
    const ap=alignPos(ver);ap.forEach((ax,i)=>ap.forEach((ay,j)=>{if((i===0&&j===0)||(i===0&&j===ap.length-1)||(i===ap.length-1&&j===0))return;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(ax+dx,ay+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}));
    const fmt=(mask)=>{const d=(0<<3)|mask;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const bits=((d<<10)|r)^0x5412,g=i=>((bits>>>i)&1)!==0;
      for(let i=0;i<=5;i++)set(8,i,g(i));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));for(let i=9;i<15;i++)set(14-i,8,g(i));
      for(let i=0;i<8;i++)set(size-1-i,8,g(i));for(let i=8;i<15;i++)set(8,size-15+i,g(i));set(8,size-8,true)};
    fmt(0);
    let i=0;for(let right=size-1;right>=1;right-=2){if(right===6)right=5;for(let vert=0;vert<size;vert++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?size-1-vert:vert;if(!fn[y][x]&&i<cw.length*8){mod[y][x]=((cw[i>>>3]>>>(7-(i&7)))&1)!==0;i++}}}
    const mk=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
    const penalty=()=>{let p=0;for(let a=0;a<2;a++){for(let y=0;y<size;y++){let run=1;for(let x=1;x<size;x++){const c=a?mod[x][y]:mod[y][x],pr=a?mod[x-1][y]:mod[y][x-1];if(c===pr){run++;if(run===5)p+=3;else if(run>5)p++}else run=1}}}
      for(let y=0;y<size-1;y++)for(let x=0;x<size-1;x++){const c=mod[y][x];if(c===mod[y][x+1]&&c===mod[y+1][x]&&c===mod[y+1][x+1])p+=3}
      let dark=0;mod.forEach(r=>r.forEach(c=>{if(c)dark++}));p+=Math.floor(Math.abs(dark*20-size*size*10)/(size*size))*10;return p};
    let best=0,bp=1e9;for(let m=0;m<8;m++){const apply=()=>{for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(!fn[y][x]&&mk[m](x,y))mod[y][x]=!mod[y][x]};apply();fmt(m);const p=penalty();if(p<bp){bp=p;best=m}apply();}
    for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(!fn[y][x]&&mk[best](x,y))mod[y][x]=!mod[y][x];fmt(best);
    return{size,mod};
  }
  function svg(text,px){const q=build(String(text)),n=q.size+8;let d='';q.mod.forEach((r,y)=>r.forEach((c,x)=>{if(c)d+='M'+(x+4)+','+(y+4)+'h1v1h-1z'}));
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+n+' '+n+'" width="'+(px||96)+'" height="'+(px||96)+'" shape-rendering="crispEdges"><rect width="'+n+'" height="'+n+'" fill="#fff"/><path d="'+d+'" fill="#000"/></svg>'}
  return{svg,build};
})();
Object.assign(ENT,{
 members:{t:'members',title:'Member',f:[F('member_no','No. Member','text',{ro:1,def:()=>MB.nextNo()}),F('name','Nama Lengkap','text',{req:1}),F('phone','No. HP/WA','tel',{req:1}),F('email','Email','email'),F('birth_date','Tanggal Lahir','date'),F('tier','Tier','select',{opts:()=>MB.tiers().map(t=>t.name)}),F('status','Status','select',{opts:['Aktif','Kedaluwarsa','Nonaktif'],def:'Aktif'}),F('join_date','Tanggal Bergabung','date',{def:()=>today()}),F('expiry_date','Berlaku Sampai','date',{def:()=>MB.defExpiry()}),F('auto_renew','Perpanjangan Otomatis','select',{opts:['Tidak','Ya'],def:'Tidak'}),F('branch','Berlaku di Cabang','select',{opts:()=>MB.branchOpts(),def:'Semua Cabang'}),F('points','Poin','number',{virtual:1}),F('lifetime_spend','Total Belanja','number',{virtual:1}),F('card_serial','Serial Kartu','number',{virtual:1}),F('notes','Catatan','textarea')],
  list:['member_no','name','tier','points','lifetime_spend','expiry_date','status','branch'],search:['member_no','name','phone','email','tier','status','branch'],money:['lifetime_spend'],badge:['tier','status'],extra:[{h:'Sisa Masa Berlaku',fn:r=>MB.daysLeft(r)}],
  csv:['member_no','name','phone','email','birth_date','tier','points','lifetime_spend','status','join_date','expiry_date','auto_renew','branch','card_serial','card_status']},
 member_tiers:{t:'member_tiers',title:'Tier',f:[F('name','Nama Tier','text',{req:1}),F('sort_order','Urutan (1 = terendah)','number',{req:1,def:1}),F('min_spend','Nilai belanja minimum (Rp)','number',{def:0}),F('point_multiplier','Pengali poin','number',{def:1}),F('discount_pct','Diskon otomatis (%)','number',{def:0}),F('color','Warna kartu','color',{def:'#64748b'}),F('benefits','Benefit','textarea')],list:['sort_order','name','min_spend','point_multiplier','discount_pct','benefits'],search:['name','benefits'],money:['min_spend']},
 member_program:{t:'member_program',title:'Parameter Program',f:[F('name','Nama Program','text',{req:1,def:'PUGUH Rewards'}),F('earn_rate_rp','Rp per 1 poin dasar','number',{def:10000}),F('welcome_bonus','Bonus pendaftaran (poin)','number',{def:50}),F('birthday_bonus','Bonus ulang tahun (poin)','number',{def:100}),F('membership_months','Masa berlaku (bulan)','number',{def:12}),F('renew_fee','Biaya perpanjangan (Rp)','number',{def:150000}),F('reg_fee','Biaya pendaftaran (Rp)','number',{def:0}),F('card_prefix','Awalan nomor member','text',{def:'PJ'})],list:['name'],search:['name']},
 branches:{t:'branches',title:'Cabang',f:[F('name','Nama Cabang','text',{req:1}),F('code','Kode'),F('address','Alamat','textarea'),F('phone','Telepon','tel'),F('active','Aktif','select',{opts:['Ya','Tidak']})],list:['name','code','address','phone','active'],search:['name','code','address']},
 rewards:{t:'rewards',title:'Hadiah',f:[F('name','Nama Hadiah','text',{req:1}),F('kind','Jenis','select',{opts:['Voucher','Diskon','Gratis']}),F('points_cost','Harga (poin)','number',{req:1,def:100}),F('value','Nilai potongan (Rp)','number',{def:0}),F('valid_days','Masa berlaku voucher (hari)','number',{def:90}),F('branch','Berlaku di Cabang','select',{opts:()=>MB.branchOpts(),def:'Semua Cabang'}),F('active','Aktif','select',{opts:['Ya','Tidak']}),F('description','Deskripsi','textarea')],list:['name','kind','points_cost','value','branch','active'],search:['name','kind','description'],money:['value']},
 vouchers:{t:'vouchers',title:'Voucher',f:[F('code','Kode'),F('member_no','No. Member'),F('reward_name','Hadiah'),F('kind','Jenis'),F('value','Nilai (Rp)','number'),F('status','Status','select',{opts:['Aktif','Terpakai','Kedaluwarsa']}),F('expiry_date','Berlaku sampai','date'),F('used_at','Dipakai','datetime'),F('used_branch','Cabang pakai')],list:['code','member_no','reward_name','value','expiry_date','status'],search:['code','member_no','reward_name','status'],money:['value'],badge:['status']},
 member_promos:{t:'member_promos',title:'Promo Member',f:[F('name','Nama Promo','text',{req:1}),F('kind','Jenis','select',{opts:['Diskon Member','Flash Sale','Ulang Tahun','Cashback Poin']}),F('tier','Untuk Tier','select',{opts:()=>['Semua',...MB.tiers().map(t=>t.name)],def:'Semua'}),F('discount_pct','Diskon (%)','number',{def:0}),F('bonus_multiplier','Pengali poin (cashback)','number',{def:1}),F('bonus_points','Bonus poin tetap','number',{def:0}),F('start_date','Mulai','date'),F('end_date','Sampai','date'),F('active','Aktif','select',{opts:['Ya','Tidak']}),F('description','Deskripsi','textarea')],list:['name','kind','tier','discount_pct','bonus_multiplier','bonus_points','start_date','end_date','active'],search:['name','kind','tier']},
 member_points:{t:'member_points',title:'Riwayat Poin',f:[F('created_at','Waktu','datetime'),F('member_no','No. Member'),F('type','Jenis'),F('points','Poin','number'),F('spend','Belanja (Rp)','number'),F('balance_after','Saldo','number'),F('description','Keterangan'),F('branch','Cabang'),F('ref','Ref')],list:['created_at','member_no','type','points','balance_after','spend','description','branch'],search:['member_no','type','description','branch','ref'],money:['spend'],badge:['type'],extra:[{h:'Nama',fn:r=>esc(((D.members||[]).find(m=>m.member_no===r.member_no)||{}).name||'')}]},
 member_messages:{t:'member_messages',title:'Log Pesan',f:[F('created_at','Waktu','datetime'),F('member_no','No. Member'),F('name','Nama'),F('channel','Kanal'),F('subject','Subjek'),F('body','Pesan'),F('status','Status')],list:['created_at','name','channel','subject','status'],search:['name','channel','subject','status','member_no']}
});
/* ======================= MEMBER / LOYALTY ======================= */
Object.assign(BC,{Silver:'gray',Gold:'amber',Platinum:'purple',Kedaluwarsa:'red',Hilang:'red',Terpakai:'gray',Terkirim:'green',Dibuka:'blue',Dicatat:'gray',Gagal:'red',Earn:'green',Bonus:'purple',Redeem:'amber',Adjust:'blue','Akan habis':'amber'});
const MTAB=['members','member_tiers','member_program','branches','member_points','rewards','vouchers','member_promos','member_messages'];
const MCH=['WhatsApp','Email','SMS','Push (aplikasi)'];
const MSG_T={expiry:['Pengingat masa berlaku','Halo {nama}, keanggotaan {program} ({tier}) Anda berlaku sampai {tgl}. Perpanjang sekarang agar benefit dan {poin} poin Anda tetap aktif.'],points:['Info poin','Halo {nama}, saldo poin {program} Anda saat ini {poin} poin. Tukarkan dengan hadiah menarik di {hotel}!'],birthday:['Ucapan ulang tahun','Selamat ulang tahun {nama}! Nikmati bonus poin dan diskon spesial member {tier} dari {hotel} bulan ini.'],promo:['Promo member','Halo {nama}, promo eksklusif member {tier} di {hotel}: diskon dan bonus poin khusus Anda. Hubungi kami untuk detailnya.']};
const MB={
  async ensure(){const m=MTAB.filter(t=>!D[t]);if(m.length)await load(...m)},
  async refresh(){await load(...MTAB)},
  prog(){return(D.member_program&&D.member_program[0])||{name:'PUGUH Rewards',earn_rate_rp:10000,welcome_bonus:50,birthday_bonus:100,membership_months:12,renew_fee:150000,reg_fee:0,card_prefix:'PJ'}},
  tiers(){return[...(D.member_tiers||[])].sort((a,b)=>Number(a.sort_order)-Number(b.sort_order))},
  tier(n){return MB.tiers().find(t=>t.name===n)||{name:n,sort_order:0,point_multiplier:1,discount_pct:0,color:'#64748b',min_spend:0}},
  branchOpts(){return['Semua Cabang',...(D.branches||[]).filter(b=>b.active!=='Tidak').map(b=>b.name)]},
  nextNo(){const p=MB.prog().card_prefix||'PJ',mx=Math.max(0,...(D.members||[]).map(m=>Number(String(m.member_no).split('-').pop())||0));return p+'-'+String(mx+1).padStart(5,'0')},
  defExpiry(){const d=new Date(today()+'T00:00:00');d.setMonth(d.getMonth()+(Number(MB.prog().membership_months)||12));return PG.iso(d)},
  norm(ph){return String(ph||'').replace(/\D/g,'').replace(/^0/,'62')},
  daysLeft(m){if(!m.expiry_date)return'-';const d=Math.round((new Date(String(m.expiry_date).slice(0,10)+'T00:00:00')-new Date(today()+'T00:00:00'))/864e5);return d<0?`<span class="pill red">lewat ${-d} hari</span>`:d<=30?`<span class="pill amber">${d} hari</span>`:d+' hari'},
  lookup(q){
    q=String(q||'').trim();if(!q)return{};let no=q,serial=null;
    if(/^PUGUH\|/i.test(q)){const a=q.split('|');no=a[1]||'';serial=Number(a[2])}
    const nq=MB.norm(q);
    const m=(D.members||[]).find(x=>x.member_no.toLowerCase()===String(no).toLowerCase())||(serial==null&&nq.length>=9?(D.members||[]).find(x=>MB.norm(x.phone)===nq):null);
    if(!m)return{err:'Member tidak ditemukan'};
    if(serial!=null){if(serial!==Number(m.card_serial))return{m,err:'Kartu ini sudah tidak berlaku (hilang/diganti). Minta kartu terbaru.'};if(m.card_status==='Hilang')return{m,err:'Kartu dilaporkan hilang'}}
    if(m.status!=='Aktif')return{m,err:'Keanggotaan '+String(m.status).toLowerCase()+' — perpanjang terlebih dahulu'};
    return{m};
  },
  promos(m,kinds){const T=today();return(D.member_promos||[]).filter(p=>p.active==='Ya'&&(!p.start_date||String(p.start_date).slice(0,10)<=T)&&(!p.end_date||String(p.end_date).slice(0,10)>=T)&&(p.tier==='Semua'||p.tier===m.tier)&&(!kinds||kinds.includes(p.kind))&&(p.kind!=='Ulang Tahun'||(m.birth_date&&String(m.birth_date).slice(5,7)===T.slice(5,7))))},
  discountPct(m){const t=Number(MB.tier(m.tier).discount_pct)||0,pr=Math.max(0,...MB.promos(m,['Flash Sale','Diskon Member','Ulang Tahun']).map(p=>Number(p.discount_pct)||0));return{tier:t,promo:pr,total:Math.min(50,t+pr)}},
  calcPoints(amount,m,tiers,prog){const pr=prog||MB.prog(),base=Math.floor((Number(amount)||0)/(Number(pr.earn_rate_rp)||10000));if(base<=0)return 0;const ps=tiers?[]:MB.promos(m,['Cashback Poin']),t=(tiers||MB.tiers()).find(x=>x.name===m.tier)||{point_multiplier:1};const mult=(Number(t.point_multiplier)||1)*Math.max(1,...ps.map(p=>Number(p.bonus_multiplier)||1));return Math.floor(base*mult)+ps.reduce((s,p)=>s+(Number(p.bonus_points)||0),0)},
  applyLocal(m,row,tiers){
    const ts=tiers||MB.tiers(),np=(Number(m.points)||0)+row.points;if(np<0)throw new Error('Poin tidak cukup (saldo '+(m.points||0)+')');
    const ns=(Number(m.lifetime_spend)||0)+(Number(row.spend)||0),cur=(ts.find(t=>t.name===m.tier)||{sort_order:0}).sort_order,tg=[...ts].sort((a,b)=>b.sort_order-a.sort_order).find(t=>Number(t.min_spend)<=ns);
    return{points:np,lifetime_spend:ns,tier:tg&&tg.sort_order>cur?tg.name:m.tier,balance_after:np};
  },
  tpl(kind,m){const t=MSG_T[kind]||MSG_T.points;return{subject:t[0],body:t[1].replace('{nama}',m.name).replace('{program}',MB.prog().name||'member').replace('{tier}',m.tier).replace('{tgl}',fdate(m.expiry_date)).replace('{poin}',m.points).replace('{hotel}',co().name||'PUGUH-JOGJA')}},
  vouchersOf(m){return(D.vouchers||[]).filter(v=>v.member_no===m.member_no&&v.status==='Aktif'&&(!v.expiry_date||String(v.expiry_date).slice(0,10)>=today()))}
};
/* ----- operasi poin ----- */
async function addPoints(m,o){
  await MB.ensure();
  const row={member_no:m.member_no,type:o.type,points:o.points,spend:o.spend||0,description:o.description||'',ref:o.ref||null,branch:o.branch||'',restored:false};
  if(PG.live)return PG.insert('member_points',row);       // saldo/tier dihitung oleh trigger database
  const mem=(await PG.list('members')).find(x=>x.member_no===m.member_no);if(!mem)throw new Error('Member tidak ditemukan');
  if(row.ref&&(await PG.list('member_points')).some(x=>x.member_no===row.member_no&&x.ref===row.ref))throw new Error('duplicate key (ref)');
  const p=MB.applyLocal(mem,row);row.balance_after=p.balance_after;
  await PG.update('members',mem.id,{points:p.points,lifetime_spend:p.lifetime_spend,tier:p.tier});
  return PG.insert('member_points',row);
}
async function redeemReward(m0,rw){
  await MB.refresh();const m=D.members.find(x=>x.id===m0.id)||m0,cost=Number(rw.points_cost)||0;
  if(m.status!=='Aktif')throw new Error('Keanggotaan tidak aktif');
  if(rw.active==='Tidak')throw new Error('Hadiah tidak aktif');
  if(rw.branch&&rw.branch!=='Semua Cabang'&&m.branch!=='Semua Cabang'&&m.branch!==rw.branch)throw new Error('Hadiah ini tidak berlaku untuk cabang member');
  if((Number(m.points)||0)<cost)throw new Error(`Poin tidak cukup (saldo ${m.points}, butuh ${cost})`);
  const code='VC'+Date.now().toString(36).toUpperCase().slice(-6)+Math.floor(Math.random()*90+10);
  await addPoints(m,{type:'Redeem',points:-cost,description:'Tukar: '+rw.name,ref:'RDM-'+code});
  try{await PG.insert('vouchers',{code,member_no:m.member_no,reward_name:rw.name,kind:rw.kind,value:Number(rw.value)||0,status:'Aktif',expiry_date:addDays(today(),Number(rw.valid_days)||90),used_at:null,used_branch:''})}
  catch(e){await addPoints(m,{type:'Adjust',points:cost,description:'Pengembalian poin (voucher gagal)',ref:'RFD-'+code}).catch(()=>{});throw e}
  PG.log('Tukar poin','Member',`${m.member_no} → ${rw.name}`);return code;
}
async function renewMember(m,method){
  await MB.ensure();const pr=MB.prog(),fee=Number(pr.renew_fee)||0,T=today(),base=m.expiry_date&&String(m.expiry_date).slice(0,10)>T?String(m.expiry_date).slice(0,10):T;
  const d=new Date(base+'T00:00:00');d.setMonth(d.getMonth()+(Number(pr.membership_months)||12));const ne=PG.iso(d);
  await PG.update('members',m.id,{expiry_date:ne,status:'Aktif'});
  if(fee>0)await PG.insert('transactions',{tx_date:T,type:'Pemasukan',category:'Keanggotaan',description:`Perpanjangan member ${m.member_no} – ${m.name}`,amount:fee,method,reservation_code:m.member_no});
  PG.log('Perpanjang member','Member',`${m.member_no} s/d ${ne} (${method})`);return ne;
}
async function runAutomation(){
  await MB.refresh();const T=today(),pr=MB.prog(),out={renewed:0,expired:0,birthday:0,vouchers:0};
  for(const m of D.members){
    if(m.status==='Aktif'&&m.expiry_date&&String(m.expiry_date).slice(0,10)<T){
      if(m.auto_renew==='Ya'){await renewMember(m,'Auto-debit');out.renewed++}
      else{await PG.update('members',m.id,{status:'Kedaluwarsa'});out.expired++}
    }
  }
  await MB.refresh();
  for(const m of D.members){
    if(m.status==='Aktif'&&m.birth_date&&String(m.birth_date).slice(5)===T.slice(5)){
      const bonus=(Number(pr.birthday_bonus)||0);if(bonus>0)try{await addPoints(m,{type:'Bonus',points:bonus,description:'Bonus ulang tahun '+T.slice(0,4),ref:'BDAY-'+T.slice(0,4)});out.birthday++}catch(e){if(!/duplicate/i.test(e.message))throw e}
    }
  }
  for(const v of D.vouchers)if(v.status==='Aktif'&&v.expiry_date&&String(v.expiry_date).slice(0,10)<T){await PG.update('vouchers',v.id,{status:'Kedaluwarsa'});out.vouchers++}
  PG.log('Otomatisasi member','Member',JSON.stringify(out));return out;
}
async function earnFromStay(r){
  await MB.ensure();
  const m=r.member_no?D.members.find(x=>x.member_no===r.member_no):(MB.norm(r.guest_phone).length>=9?D.members.find(x=>x.status==='Aktif'&&MB.norm(x.phone)===MB.norm(r.guest_phone)):null);
  if(!m||m.status!=='Aktif')return 0;
  const extra=(D.transactions||[]).filter(t=>t.reservation_code===r.code&&t.category!=='Kamar'&&t.type==='Pemasukan').reduce((s,t)=>s+Number(t.amount),0),total=(Number(r.total)||0)+extra,pts=MB.calcPoints(total,m);
  if(pts<=0)return 0;
  try{await addPoints(m,{type:'Earn',points:pts,spend:total,description:`Menginap kamar ${r.room_number} (${r.code})`,ref:'STAY-'+r.code});return pts}
  catch(e){if(/duplicate/i.test(e.message))return 0;throw e}
}
async function sendMsg(m,ch,subject,body,mode){
  let status='Dibuka';
  if(mode==='api'){try{await PG.api('wa_send',{to:m.phone,text:body});status='Terkirim'}catch(e){status='Gagal';toast(e.message,'err')}}
  else if(ch==='WhatsApp')window.open(waLink(m.phone,body),'_blank');
  else if(ch==='Email'){if(!m.email)return toast('Member tidak punya email','err');window.open('mailto:'+m.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body))}
  else if(ch==='SMS')window.open('sms:'+m.phone+'?body='+encodeURIComponent(body));
  else status='Dicatat';
  await PG.insert('member_messages',{member_no:m.member_no,name:m.name,channel:ch,subject,body,status});
}
/* ----- kartu member ----- */
const cardPayload=m=>'PUGUH|'+m.member_no+'|'+(m.card_serial||1);
function cardHTML(m){
  const t=MB.tier(m.tier),col=/^#[0-9a-f]{3,8}$/i.test(t.color||'')?t.color:'#64748b',c=co();
  return `<div style="width:323px;height:204px;border-radius:14px;padding:14px 16px;box-sizing:border-box;color:#fff;font-family:Inter,Arial,sans-serif;background:linear-gradient(135deg,${col} 0%,#1c2340 92%);position:relative;overflow:hidden"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div style="font-weight:800;letter-spacing:1px;font-size:15px">${esc(String(c.name||'PUGUH-JOGJA').toUpperCase())}</div><div style="font-size:9px;letter-spacing:2px;opacity:.85">${esc(String(MB.prog().name||'MEMBER').toUpperCase())}</div></div><div style="background:rgba(255,255,255,.22);border-radius:99px;padding:3px 12px;font-size:12px;font-weight:700">${esc(m.tier)}</div></div><div style="position:absolute;left:16px;bottom:14px;right:112px"><div style="font-size:16px;font-weight:700;line-height:1.2">${esc(m.name)}</div><div style="font-size:13px;letter-spacing:1.5px;margin:4px 0 6px;font-family:monospace">${esc(m.member_no)}</div><div style="font-size:9.5px;opacity:.9">Berlaku s/d ${fdate(m.expiry_date)}<br>${esc(m.branch||'Semua Cabang')}</div></div><div style="position:absolute;right:14px;bottom:14px;background:#fff;border-radius:8px;padding:4px;line-height:0">${QR.svg(cardPayload(m),84)}</div></div>`;
}
function cardBackHTML(m){
  const c=co();return `<div style="width:323px;height:204px;border-radius:14px;padding:16px;box-sizing:border-box;background:#fff;border:1px solid #cfd6e6;color:#1c2340;font-family:Inter,Arial,sans-serif;font-size:10.5px;line-height:1.5"><div style="font-weight:800;font-size:12px;margin-bottom:6px">Ketentuan Member</div>• Tunjukkan kartu / QR saat check-in & transaksi.<br>• Poin dan diskon sesuai tier dan program yang berlaku.<br>• Berlaku di: <b>${esc(m.branch||'Semua Cabang')}</b>.<br>• Kartu hilang? Segera hubungi resepsionis untuk diterbitkan ulang; kartu lama otomatis tidak berlaku.<div style="margin-top:10px;border-top:1px solid #e3e8f4;padding-top:6px">${esc(c.name||'')}<br>${esc(c.address||'')}<br>${esc(c.phone||'')}${c.email?' · '+esc(c.email):''}</div></div>`;
}
const cardPrintHTML=m=>`<div style="display:flex;flex-direction:column;gap:18px;align-items:center;padding:10px 0"><div style="font-family:Inter,Arial,sans-serif;font-weight:700;font-size:13px">Kartu Member ${esc(m.member_no)} · kartu ke-${esc(m.card_serial||1)}</div>${cardHTML(m)}${cardBackHTML(m)}</div>`;
function cardDialog(m0,done){
  const m=D.members.find(x=>x.id===m0.id)||m0;
  const mo=modal('Kartu Member · '+m.member_no,`${m.card_status==='Hilang'?'<p class="err" style="margin-bottom:8px">Kartu ini ditandai HILANG — terbitkan kartu baru.</p>':''}<div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center">${cardHTML(m)}${cardBackHTML(m)}</div><p class="hint" style="margin-top:10px">Kartu ke-${esc(m.card_serial||1)} · QR berisi nomor member dan serial kartu. Setelah diterbitkan ulang, kartu lama otomatis tidak berlaku.</p><div class="row wrap end" style="margin-top:12px"><button class="btn ghost" data-x="lost">Tandai Hilang</button><button class="btn ghost" data-x="reissue">Terbitkan Kartu Baru (Cetak Ulang)</button><button class="btn" data-x="print">Cetak / PDF / WhatsApp</button></div>`,{wide:1});
  mo.el.addEventListener('click',async e=>{
    const b=e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x;
    try{
      if(x==='print'){if(m.card_status==='Hilang')return toast('Kartu hilang. Terbitkan kartu baru dahulu.','err');PG.docDialog('Kartu Member '+m.member_no,cardPrintHTML(m),{phone:m.phone});return}
      if(x==='lost'){if(!confirm('Tandai kartu ini hilang? QR kartu akan ditolak di kasir.'))return;await PG.update('members',m.id,{card_status:'Hilang'});PG.log('Kartu hilang','Member',m.member_no)}
      if(x==='reissue'){if(!confirm('Terbitkan kartu baru? Kartu lama tidak berlaku lagi.'))return;await PG.update('members',m.id,{card_serial:(Number(m.card_serial)||1)+1,card_status:'Aktif'});PG.log('Cetak ulang kartu','Member',m.member_no+' serial '+((Number(m.card_serial)||1)+1))}
      await MB.refresh();mo.close();done&&done();cardDialog(D.members.find(z=>z.id===m.id),done);
    }catch(err){toast(errMsg(err),'err')}
  });
}
/* ----- dialog member ----- */
function askMember(title,cb){
  const mo=modal(title,`<div class="col" style="display:flex;flex-direction:column;gap:10px"><label>No. member, no. HP, atau isi QR<input class="in" id="am_q" list="am_l" placeholder="PJ-00001 / 0812… / PUGUH|PJ-00001|1" autocomplete="off"></label><datalist id="am_l">${D.members.map(m=>`<option value="${esc(m.member_no)}">${esc(m.name)}</option>`).join('')}</datalist><div class="err" id="am_e"></div><div class="row"><button class="btn" id="am_go">Cari</button>${window.BarcodeDetector?'<button class="btn ghost" id="am_cam">Scan kamera</button>':''}</div><video id="am_v" playsinline muted style="display:none;width:100%;border-radius:12px"></video></div>`);
  let stream=null,timer=null;const stop=()=>{clearInterval(timer);if(stream)stream.getTracks().forEach(t=>t.stop());stream=null};
  const go=raw=>{const r=MB.lookup(raw||$('#am_q',mo.el).value);if(r.err&&!r.m){$('#am_e',mo.el).textContent=r.err;return}if(r.err){$('#am_e',mo.el).textContent=r.err;return}stop();mo.close();cb(r.m)};
  $('#am_go',mo.el).onclick=()=>go();$('#am_q',mo.el).onkeydown=e=>{if(e.key==='Enter')go()};
  const cam=$('#am_cam',mo.el);
  if(cam)cam.onclick=async()=>{try{const det=new BarcodeDetector({formats:['qr_code']}),v=$('#am_v',mo.el);stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});v.srcObject=stream;v.style.display='block';await v.play();timer=setInterval(async()=>{try{const c=await det.detect(v);if(c.length){const raw=c[0].rawValue;stop();$('#am_q',mo.el).value=raw;go(raw)}}catch(e){}},400)}catch(e){$('#am_e',mo.el).textContent='Kamera tidak tersedia: '+e.message}};
  mo.el.addEventListener('click',e=>{if(e.target.closest('[data-close]'))stop()});
}
function renewDialog(m,done){
  const pr=MB.prog(),fee=Number(pr.renew_fee)||0,base=m.expiry_date&&String(m.expiry_date).slice(0,10)>today()?String(m.expiry_date).slice(0,10):today(),d=new Date(base+'T00:00:00');d.setMonth(d.getMonth()+(Number(pr.membership_months)||12));
  const mo=modal('Perpanjang Member · '+m.name,`<div class="kv"><span>Biaya</span><b>${rp(fee)}</b><span>Berlaku s/d</span><div>${fdate(m.expiry_date)} → <b>${fdate(PG.iso(d))}</b></div></div><div class="fg"><label>Metode pembayaran<select class="in" id="rn_m">${['Tunai','QRIS','E-Wallet','Transfer Bank','Kartu'].map(x=>`<option>${x}</option>`).join('')}</select></label><div></div><div class="full row wrap"><button class="btn" data-x="pay">Catat Pembayaran & Perpanjang</button><button class="btn ghost" data-x="gw">${PG.live?'Buat Tautan Pembayaran (Gateway)':'Simulasi Gateway (demo)'}</button></div><div class="full" id="rn_o"></div></div>`);
  mo.el.addEventListener('click',async e=>{
    const b=e.target.closest('[data-x]');if(!b)return;const meth=$('#rn_m',mo.el).value;
    try{
      if(b.dataset.x==='pay'){await renewMember(m,meth);toast('Member diperpanjang');mo.close();done&&done()}
      else if(PG.live){const r=await PG.api('member_pay',{member_no:m.member_no});$('#rn_o',mo.el).innerHTML=`<p class="mut" style="margin:6px 0">Tautan pembayaran (QRIS, e-wallet, transfer bank, kartu):</p><input class="in" readonly value="${esc(r.redirect_url)}" onclick="this.select()"><div class="row wrap" style="margin-top:8px"><a class="btn ghost" target="_blank" rel="noopener" href="${esc(r.redirect_url)}">Buka</a><a class="btn" target="_blank" rel="noopener" href="${waLink(m.phone,'Halo '+m.name+', berikut tautan perpanjangan keanggotaan Anda: '+r.redirect_url)}">Kirim via WhatsApp</a></div><p class="hint" style="text-align:left;margin-top:6px">Setelah dibayar, status member otomatis diperpanjang lewat webhook gateway.</p>`}
      else{if(!confirm('SIMULASI: anggap pembayaran gateway berhasil?'))return;await renewMember(m,'QRIS (simulasi gateway)');toast('Pembayaran gateway (simulasi) berhasil');mo.close();done&&done()}
    }catch(err){toast(errMsg(err),'err')}
  });
}
function redeemDialog(m,done){
  const rws=(D.rewards||[]).filter(r=>r.active!=='Tidak');
  const mo=modal(`Tukar Poin · ${m.name} (${m.points} poin)`,rws.length?`<div class="tw"><table><thead><tr><th>Hadiah</th><th>Jenis</th><th>Nilai</th><th>Poin</th><th></th></tr></thead><tbody>${rws.map(r=>`<tr><td><b>${esc(r.name)}</b><br><small class="mut">${esc(r.description||'')}</small></td><td>${badge(r.kind)}</td><td>${rp(r.value)}</td><td>${r.points_cost}</td><td class="act"><button class="ib t" data-x="${r.id}" ${Number(m.points)<Number(r.points_cost)?'disabled':''}>Tukar</button></td></tr>`).join('')}</tbody></table></div><div id="rd_o" style="margin-top:10px"></div>`:'<div class="empty">Belum ada hadiah di katalog.</div>',{wide:1});
  mo.el.addEventListener('click',async e=>{
    const b=e.target.closest('[data-x]');if(!b||b.disabled)return;const rw=D.rewards.find(r=>r.id===b.dataset.x);
    try{if(!confirm(`Tukar ${rw.points_cost} poin dengan "${rw.name}"?`))return;const code=await redeemReward(m,rw);
      $('#rd_o',mo.el).innerHTML=`<div class="card"><b>Penukaran berhasil</b><p>Kode voucher: <b style="font-size:18px;letter-spacing:1px">${esc(code)}</b></p><a class="btn sm" target="_blank" rel="noopener" href="${waLink(m.phone,`Halo ${m.name}, voucher ${rw.name} Anda: ${code} (berlaku ${fdate(addDays(today(),Number(rw.valid_days)||90))}).`)}">Kirim ke WhatsApp</a></div>`;
      mo.el.querySelectorAll('[data-x]').forEach(x=>x.disabled=true);done&&done(true)}catch(err){toast(errMsg(err),'err')}
  });
}
function adjustDialog(m,done){
  const mo=modal('Penyesuaian Poin · '+m.name,`<div class="fg"><label>Poin (+ tambah / − kurangi)<input class="in" id="aj_p" type="number" value="0"></label><label>Saldo saat ini<input class="in" value="${m.points}" readonly></label><label class="full">Alasan (wajib)<input class="in" id="aj_d"></label><div class="full err" id="aj_e"></div><div class="full row end"><button class="btn" id="aj_s">Simpan</button></div></div>`);
  $('#aj_s',mo.el).onclick=async()=>{const p=Math.round(Number($('#aj_p',mo.el).value)),d=$('#aj_d',mo.el).value.trim();if(!p)return $('#aj_e',mo.el).textContent='Isi jumlah poin';if(!d)return $('#aj_e',mo.el).textContent='Alasan wajib diisi';
    try{await addPoints(m,{type:'Adjust',points:p,description:d,ref:'ADJ-'+Date.now().toString(36)+Math.floor(Math.random()*90+10)});PG.log('Penyesuaian poin','Member',`${m.member_no} ${p>0?'+':''}${p}: ${d}`);mo.close();toast('Poin disesuaikan');done&&done()}catch(e){$('#aj_e',mo.el).textContent=errMsg(e)}};
}
function msgDialog(m,kind,done){
  const t=MB.tpl(kind||'points',m);
  const mo=modal('Kirim Pesan · '+m.name,`<div class="fg"><label>Kanal<select class="in" id="mg_c">${MCH.map(x=>`<option>${x}</option>`).join('')}</select></label><label>Template<select class="in" id="mg_t">${Object.entries(MSG_T).map(([k,v])=>`<option value="${k}" ${k===(kind||'points')?'selected':''}>${v[0]}</option>`).join('')}</select></label><label class="full">Pesan<textarea class="in" id="mg_b" rows="4">${esc(t.body)}</textarea></label><div class="full row end"><button class="btn" id="mg_s">Kirim</button></div></div>`);
  $('#mg_t',mo.el).onchange=()=>{$('#mg_b',mo.el).value=MB.tpl($('#mg_t',mo.el).value,m).body};
  $('#mg_s',mo.el).onclick=async()=>{try{await sendMsg(m,$('#mg_c',mo.el).value,MSG_T[$('#mg_t',mo.el).value][0],$('#mg_b',mo.el).value);mo.close();toast('Pesan dicatat');done&&done()}catch(e){toast(errMsg(e),'err')}};
}
async function memberDetail(m0,done){
  await MB.refresh();await load('reservations');
  const m=D.members.find(x=>x.id===m0.id)||m0,ts=MB.tiers(),cur=MB.tier(m.tier),nxt=ts.find(t=>Number(t.sort_order)>Number(cur.sort_order||0));
  const sp=Number(m.lifetime_spend)||0,need=nxt?Math.max(0,Number(nxt.min_spend)-sp):0,pct=nxt?Math.min(100,Math.round(sp/(Number(nxt.min_spend)||1)*100)):100;
  const led=D.member_points.filter(x=>x.member_no===m.member_no).slice(0,25),vs=D.vouchers.filter(v=>v.member_no===m.member_no);
  const res=D.reservations.filter(r=>r.member_no===m.member_no||(m.phone&&MB.norm(r.guest_phone)===MB.norm(m.phone)&&MB.norm(m.phone).length>=9)).slice(0,10);
  const disc=MB.discountPct(m);
  const mo=modal('Member · '+m.name,`<div class="g2" style="margin-bottom:12px"><div class="card"><div class="kv"><span>No. Member</span><b>${esc(m.member_no)}</b><span>Tier</span><div>${badge(m.tier)} <small class="mut">diskon ${disc.total}% · poin ${MB.tier(m.tier).point_multiplier}×</small></div><span>Status</span><div>${badge(m.status)} ${MB.daysLeft(m)}</div><span>Berlaku s/d</span><div>${fdate(m.expiry_date)} ${m.auto_renew==='Ya'?'<span class="pill green">auto-renew</span>':''}</div><span>Cabang</span><div>${esc(m.branch||'Semua Cabang')}</div><span>Kontak</span><div>${esc(m.phone||'-')} · ${esc(m.email||'-')}</div><span>Ulang tahun</span><div>${fdate(m.birth_date)}</div></div></div><div class="card"><div class="kl">Saldo poin</div><div class="kv" style="font-size:34px">${Number(m.points||0).toLocaleString('id-ID')}</div><div class="ks">Total belanja ${rp(sp)}</div><div class="prog" style="margin:10px 0 4px"><i style="width:${pct}%"></i></div><small class="mut">${nxt?`${rp(need)} lagi menuju ${esc(nxt.name)}`:'Tier tertinggi'}</small></div></div>
  <div class="row wrap" style="margin-bottom:12px"><button class="btn" data-x="redeem">Tukar Poin</button><button class="btn ghost" data-x="card">Kartu Member</button><button class="btn ghost" data-x="renew">Perpanjang</button>${isHR()?'<button class="btn ghost" data-x="adj">Sesuaikan Poin</button>':''}<button class="btn ghost" data-x="msg">Kirim Pesan</button></div>
  <h4 style="margin:6px 0">Riwayat poin</h4>${led.length?`<div class="tw"><table><tr><th>Waktu</th><th>Jenis</th><th>Poin</th><th>Saldo</th><th>Keterangan</th></tr>${led.map(l=>`<tr><td>${new Date(l.created_at).toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'2-digit'})}</td><td>${badge(l.type)}</td><td><b class="${l.points<0?'neg':'up'}">${l.points>0?'+':''}${l.points}</b></td><td>${l.balance_after==null?'':l.balance_after}</td><td>${esc(l.description||'')}</td></tr>`).join('')}</table></div>`:'<div class="empty">Belum ada riwayat.</div>'}
  <h4 style="margin:12px 0 6px">Voucher (${vs.filter(v=>v.status==='Aktif').length} aktif)</h4>${vs.length?`<div class="tw"><table><tr><th>Kode</th><th>Hadiah</th><th>Nilai</th><th>Berlaku</th><th>Status</th></tr>${vs.map(v=>`<tr><td>${esc(v.code)}</td><td>${esc(v.reward_name)}</td><td>${rp(v.value)}</td><td>${fdate(v.expiry_date)}</td><td>${badge(v.status)}</td></tr>`).join('')}</table></div>`:'<div class="empty">Belum ada voucher.</div>'}
  <h4 style="margin:12px 0 6px">Riwayat menginap</h4>${res.length?`<div class="tw"><table><tr><th>Kode</th><th>Kamar</th><th>Tanggal</th><th>Total</th><th>Status</th></tr>${res.map(x=>`<tr><td>${esc(x.code)}</td><td>${esc(x.room_number)}</td><td>${fdate(x.check_in)} – ${fdate(x.check_out)}</td><td>${rp(x.total)}</td><td>${badge(x.status)}</td></tr>`).join('')}</table></div>`:'<div class="empty">Belum ada.</div>'}`,{wide:1});
  const reopen=()=>{mo.close();done&&done();memberDetail(m,done)};
  mo.el.addEventListener('click',e=>{
    const b=e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x;
    if(x==='redeem'){mo.close();redeemDialog(m,()=>{});}
    else if(x==='card'){mo.close();cardDialog(m,()=>{done&&done()})}
    else if(x==='renew'){mo.close();renewDialog(m,()=>{done&&done();memberDetail(m,done)})}
    else if(x==='adj'){mo.close();adjustDialog(m,()=>{done&&done();memberDetail(m,done)})}
    else if(x==='msg'){mo.close();msgDialog(m,m.status!=='Aktif'||String(MB.daysLeft(m)).includes('hari')?'expiry':'points',()=>memberDetail(m,done))}
  });
  return mo;
}
/* ----- tab: member ----- */
const MEMBER_OPTS={
  need:['members','member_tiers','member_program','branches','member_points','vouchers','member_promos','reservations'],
  async before(r,old){
    const ph=MB.norm(r.phone);
    if(ph&&D.members.some(x=>x.id!==(old&&old.id)&&MB.norm(x.phone)===ph))return'No. HP sudah terdaftar sebagai member lain';
    if(!old){
      if(!r.member_no||D.members.some(x=>x.member_no===r.member_no))r.member_no=MB.nextNo();
      r.points=0;r.lifetime_spend=0;r.card_serial=1;r.card_status='Aktif';
      if(!r.tier)r.tier=(MB.tiers()[0]||{name:'Silver'}).name;if(!r.expiry_date)r.expiry_date=MB.defExpiry();if(!r.join_date)r.join_date=today();
    }
  },
  async after(r,old){
    if(old)return;const pr=MB.prog(),bonus=Number(pr.welcome_bonus)||0,fee=Number(pr.reg_fee)||0;
    if(bonus>0)await addPoints(r,{type:'Bonus',points:bonus,description:'Bonus pendaftaran',ref:'WELCOME-'+r.member_no});
    if(fee>0)await PG.insert('transactions',{tx_date:today(),type:'Pemasukan',category:'Keanggotaan',description:`Pendaftaran member ${r.member_no} – ${r.name}`,amount:fee,method:'Tunai',reservation_code:r.member_no});
  },
  bar:`<button class="btn ghost" data-a="scan">⌁ Scan Kartu</button><button class="btn ghost" data-a="auto">⚙ Otomatisasi</button>${''}<button class="btn ghost" data-a="allbr">Aktifkan semua cabang</button>`,
  actions:r=>`<button class="ib t" data-a="detail" data-id="${r.id}">Detail</button><button class="ib t" data-a="card" data-id="${r.id}">Kartu</button><button class="ib t" data-a="renew" data-id="${r.id}">Perpanjang</button>`,
  async onAction(a,r,rf){
    if(a==='detail')return memberDetail(r,rf);
    if(a==='card')return cardDialog(r,rf);
    if(a==='renew')return renewDialog(r,rf);
    if(a==='scan')return askMember('Scan / Cari Kartu Member',m=>memberDetail(m,rf));
    if(a==='auto'){if(!confirm('Jalankan otomatisasi: perpanjangan otomatis, kedaluwarsa, bonus ulang tahun, voucher kedaluwarsa?'))return;const o=await runAutomation();toast(`Diperpanjang ${o.renewed} · kedaluwarsa ${o.expired} · bonus ultah ${o.birthday} · voucher kedaluwarsa ${o.vouchers}`);return rf()}
    if(a==='allbr'){if(!isHR())return toast('Hanya manajemen yang dapat mengubah ini','err');if(!confirm('Jadikan SEMUA member berlaku di semua cabang?'))return;let n=0;for(const m of D.members)if(m.branch!=='Semua Cabang'){await PG.update('members',m.id,{branch:'Semua Cabang'});n++}PG.log('Member semua cabang','Member',n+' member');toast(n+' member diperbarui');return rf()}
  }
};
async function guestsTab(c){
  await MB.refresh();await load('reservations');
  ENT.guests.extra=[{h:'Menginap',fn:r=>D.reservations.filter(x=>x.guest_name.toLowerCase()===r.name.toLowerCase()&&['Check-in','Check-out'].includes(x.status)).length+'×'},{h:'Member',fn:r=>{const m=(D.members||[]).find(x=>MB.norm(x.phone)===MB.norm(r.phone)&&MB.norm(r.phone).length>=9);return m?badge(m.tier):'<span class="mut">–</span>'}}];
  await crud(c,'guests',{need:['reservations'],actions:r=>`<button class="ib t" data-a="hist" data-id="${r.id}">Riwayat</button><button class="ib t" data-a="mem" data-id="${r.id}">Jadikan Member</button><a class="ib" href="${waLink(r.phone)}" target="_blank" rel="noopener">WA</a>`,
   onAction:async(a,r,rf)=>{
    if(a==='mem'){await MB.refresh();if(D.members.some(m=>MB.norm(m.phone)===MB.norm(r.phone)&&MB.norm(r.phone).length>=9))return toast('Tamu ini sudah menjadi member','err');return openForm('members',null,MEMBER_OPTS,rf,{name:r.name,phone:r.phone,email:r.email})}
    if(a!=='hist')return;const h=D.reservations.filter(x=>x.guest_name.toLowerCase()===r.name.toLowerCase());
    modal('Riwayat · '+r.name,`<p class="mut" style="margin-bottom:10px">${esc(r.preferences||'Belum ada preferensi')} ${r.notes?'· '+esc(r.notes):''}</p>${h.length?`<div class="tw"><table><tr><th>Kode</th><th>Kamar</th><th>Tanggal</th><th>Total</th><th>Status</th></tr>${h.map(x=>`<tr><td>${esc(x.code)}</td><td>${esc(x.room_number)}</td><td>${fdate(x.check_in)} – ${fdate(x.check_out)}</td><td>${rp(x.total)}</td><td>${badge(x.status)}</td></tr>`).join('')}</table></div>`:'<div class="empty">Belum ada riwayat.</div>'}`,{wide:1})}});
}
async function membersTab(c){await crud(c,'members',MEMBER_OPTS)}
/* ----- tab: poin & hadiah ----- */
async function pointsTab(c){
  await MB.refresh();
  await crud(c,'member_points',{noAdd:true,noEdit:true,noDel:true,need:['members'],bar:isHR()?'<button class="btn ghost" data-a="adj">± Penyesuaian Poin</button>':'',
    actions:()=>'',onAction:async(a,r,rf)=>{if(a==='adj')askMember('Pilih member',m=>adjustDialog(m,rf))}});
}
async function rewardsTab(c){
  await MB.refresh();
  await crud(c,'rewards',{need:['members'],actions:r=>`<button class="ib t" data-a="redeem" data-id="${r.id}">Tukar untuk member</button>`,
    async onAction(a,r,rf){if(a!=='redeem')return;askMember('Tukar "'+r.name+'" — pilih member',async m=>{try{if(!confirm(`Tukar ${r.points_cost} poin ${m.name} (saldo ${m.points}) dengan "${r.name}"?`))return;const code=await redeemReward(m,r);toast('Berhasil. Kode voucher: '+code);rf()}catch(e){toast(errMsg(e),'err')}})}});
}
async function vouchersTab(c){
  await MB.refresh();
  await crud(c,'vouchers',{noAdd:true,need:['members'],actions:r=>r.status==='Aktif'?`<button class="ib t" data-a="use" data-id="${r.id}">Pakai</button>`:'',
    async onAction(a,r,rf){if(a!=='use')return;if(r.expiry_date&&String(r.expiry_date).slice(0,10)<today())return toast('Voucher sudah kedaluwarsa','err');if(!confirm('Tandai voucher '+r.code+' terpakai?'))return;await PG.update('vouchers',r.id,{status:'Terpakai',used_at:new Date().toISOString(),used_branch:''});PG.log('Pakai voucher','Member',r.code);rf()}});
}
/* ----- tab: notifikasi ----- */
async function notifTab(c){
  await MB.refresh();const T=today();
  c.innerHTML=`<div class="card" style="margin-bottom:14px"><div class="fg"><label>Target<select class="in" id="nt_a"><option value="all">Semua member aktif</option>${MB.tiers().map(t=>`<option value="tier:${esc(t.name)}">Tier ${esc(t.name)}</option>`).join('')}<option value="exp">Akan kedaluwarsa ≤ 30 hari</option><option value="bd">Ulang tahun bulan ini</option><option value="lapsed">Sudah kedaluwarsa</option></select></label><label>Template<select class="in" id="nt_t">${Object.entries(MSG_T).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></label><label>Kanal<select class="in" id="nt_c">${MCH.map(x=>`<option>${x}</option>`).join('')}</select></label><label>&nbsp;<button class="btn ghost" id="nt_api" style="width:100%">Kirim semua via WhatsApp API</button></label></div><div id="nt_l" style="margin-top:12px"></div></div><div id="nt_log"></div>`;
  const sel=()=>{const a=$('#nt_a',c).value;return D.members.filter(m=>{if(a==='all')return m.status==='Aktif';if(a.startsWith('tier:'))return m.status==='Aktif'&&m.tier===a.slice(5);if(a==='exp')return m.status==='Aktif'&&m.expiry_date&&String(m.expiry_date).slice(0,10)<=addDays(T,30);if(a==='bd')return m.status==='Aktif'&&m.birth_date&&String(m.birth_date).slice(5,7)===T.slice(5,7);return m.status==='Kedaluwarsa'})};
  const draw=()=>{const L=sel(),k=$('#nt_t',c).value;$('#nt_l',c).innerHTML=L.length?`<p class="mut" style="margin-bottom:6px">${L.length} penerima</p><div class="tw"><table><thead><tr><th>Member</th><th>Kontak</th><th>Pesan</th><th></th></tr></thead><tbody>${L.slice(0,60).map(m=>`<tr><td><b>${esc(m.name)}</b><br><small class="mut">${esc(m.member_no)} · ${badge(m.tier)}</small></td><td>${esc(m.phone||'-')}<br><small class="mut">${esc(m.email||'')}</small></td><td style="max-width:360px"><small>${esc(MB.tpl(k,m).body)}</small></td><td class="act"><button class="ib t" data-send="${m.id}">Kirim</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">Tidak ada penerima untuk target ini.</div>'};
  const logs=()=>crud($('#nt_log',c),'member_messages',{noAdd:true,noEdit:true});
  $('#nt_a',c).onchange=$('#nt_t',c).onchange=draw;draw();logs();
  c.addEventListener('click',async e=>{
    const b=e.target.closest('[data-send]'),api=e.target.closest('#nt_api');if(!b&&!api)return;
    try{
      if(b){const m=D.members.find(x=>x.id===b.dataset.send),k=$('#nt_t',c).value,t=MB.tpl(k,m);await sendMsg(m,$('#nt_c',c).value,t.subject,t.body);toast('Dicatat & dibuka di aplikasi pesan');logs()}
      else{if(!PG.live)return toast('Pengiriman otomatis butuh Supabase + WhatsApp Business API (mode demo tidak mendukung).','err');const L=sel(),k=$('#nt_t',c).value;if(!L.length||!confirm(`Kirim ke ${L.length} member via WhatsApp API?`))return;let ok=0;for(const m of L){const t=MB.tpl(k,m);await sendMsg(m,'WhatsApp',t.subject,t.body,'api');ok++}toast('Selesai diproses: '+ok);logs()}
    }catch(err){toast(errMsg(err),'err')}
  });
}
/* ----- tab: analitik ----- */
async function analyticsTab(c){
  await MB.refresh();await load('transactions','company');
  const T=today(),ms=D.members,act=ms.filter(m=>m.status==='Aktif'),led=D.member_points,vs=D.vouchers;
  const exp30=act.filter(m=>m.expiry_date&&String(m.expiry_date).slice(0,10)<=addDays(T,30)).length,newM=ms.filter(m=>String(m.join_date).slice(0,7)===T.slice(0,7)).length;
  const churn=ms.length?(ms.length-act.length)/ms.length:0,sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
  const issued=sum(led.filter(l=>l.points>0),l=>l.points),redeemed=-sum(led.filter(l=>l.type==='Redeem'),l=>l.points),out=sum(ms,m=>Number(m.points)||0);
  const fees=D.transactions.filter(t=>t.category==='Keanggotaan'&&t.type==='Pemasukan'&&t.tx_date>=addDays(T,-365)),renews=fees.filter(t=>/^Perpanjangan/.test(t.description||'')).length;
  const mk=PG.months(7),lab=mk.map(k=>PG.mlabel(k,true)),nn=mk.map(k=>ms.filter(m=>String(m.join_date).slice(0,7)===k).length);
  const ie=mk.map(k=>sum(led.filter(l=>l.points>0&&String(l.created_at).slice(0,7)===k),l=>l.points)),re=mk.map(k=>-sum(led.filter(l=>l.type==='Redeem'&&String(l.created_at).slice(0,7)===k),l=>l.points));
  const tiers=MB.tiers().map(t=>{const g=ms.filter(m=>m.tier===t.name),a=g.filter(m=>m.status==='Aktif');return{t,n:g.length,a:a.length,spend:sum(g,m=>Number(m.lifetime_spend)||0),pts:sum(g,m=>Number(m.points)||0)}});
  const top=[...ms].sort((a,b)=>Number(b.lifetime_spend)-Number(a.lifetime_spend)).slice(0,5);
  const kpi=(l,v,s)=>`<div class="card"><div class="sh"><span>${l}</span></div><div class="sv"><b>${v}</b></div><small class="mut">${s||''}</small></div>`;
  c.innerHTML=`<div class="bar"><span class="sp"></span><button class="btn ghost" id="an_m">⭳ CSV Member</button><button class="btn ghost" id="an_l">⭳ CSV Riwayat Poin</button><button class="btn" id="an_p">Cetak / PDF Laporan</button></div>
  <div class="g4">${kpi('Member aktif',act.length,`dari ${ms.length} member · +${newM} bulan ini`)}${kpi('Retensi',Math.round((1-churn)*100)+'%','aktif ÷ total member')}${kpi('Churn rate',Math.round(churn*100)+'%','kedaluwarsa+nonaktif ÷ total')}${kpi('Akan habis ≤30 hari',exp30,'perlu pengingat perpanjangan')}</div>
  <div class="g4">${kpi('Poin beredar',out.toLocaleString('id-ID'),'saldo seluruh member')}${kpi('Poin diterbitkan',issued.toLocaleString('id-ID'),'seluruh periode')}${kpi('Poin ditukar',redeemed.toLocaleString('id-ID'),issued?Math.round(redeemed/issued*100)+'% dari terbit':'')}${kpi('Perpanjangan 12 bln',renews,'pendapatan iuran '+PG.rpShort(sum(fees,t=>Number(t.amount))))}</div>
  <div class="g2"><div class="card"><div class="sh"><b>Member baru per bulan</b></div>${PG.barChart(lab,[{name:'Member baru',color:'#3b82f6',data:nn,fmt:n=>n+' member'}])}</div><div class="card"><div class="sh"><b>Poin terbit vs ditukar</b></div>${PG.lineChart(lab,[{name:'Terbit',color:'#16a34a',data:ie,fmt:n=>n+' poin'},{name:'Ditukar',color:'#d97706',data:re,fmt:n=>n+' poin'}])}</div></div>
  <div class="g2"><div class="card"><div class="sh"><b>Performa per tier</b></div><div class="tw"><table><thead><tr><th>Tier</th><th>Member</th><th>Aktif</th><th>Total belanja</th><th>Rata-rata</th><th>Poin</th></tr></thead><tbody>${tiers.map(x=>`<tr><td>${badge(x.t.name)}</td><td>${x.n}</td><td>${x.a}</td><td>${rp(x.spend)}</td><td>${rp(x.n?x.spend/x.n:0)}</td><td>${x.pts.toLocaleString('id-ID')}</td></tr>`).join('')||'<tr><td colspan="6" class="empty">Belum ada tier</td></tr>'}</tbody></table></div></div><div class="card"><div class="sh"><b>Member teratas</b></div>${top.map((m,i)=>`<div class="li"><span class="av s">${i+1}</span><div><b>${esc(m.name)}</b><small>${esc(m.member_no)} · ${esc(m.tier)}</small></div><b>${PG.rpShort(m.lifetime_spend)}</b></div>`).join('')||'<div class="empty">Belum ada data.</div>'}<p class="hint" style="text-align:left;margin-top:8px">Voucher terpakai: ${vs.filter(v=>v.status==='Terpakai').length} dari ${vs.length}.</p></div></div>`;
  $('#an_m',c).onclick=()=>csv(ms,['member_no','name','phone','email','birth_date','tier','points','lifetime_spend','status','join_date','expiry_date','auto_renew','branch'],'member');
  $('#an_l',c).onclick=()=>csv(led,['created_at','member_no','type','points','balance_after','spend','description','branch','ref'],'riwayat-poin');
  $('#an_p',c).onclick=()=>PG.docDialog('Laporan Program Member',PG.docWrap(co(),'LAPORAN PROGRAM MEMBER',`<table><tr><td>Member aktif / total</td><td class="r">${act.length} / ${ms.length}</td></tr><tr><td>Retensi / Churn</td><td class="r">${Math.round((1-churn)*100)}% / ${Math.round(churn*100)}%</td></tr><tr><td>Akan kedaluwarsa ≤30 hari</td><td class="r">${exp30}</td></tr><tr><td>Poin beredar / diterbitkan / ditukar</td><td class="r">${out} / ${issued} / ${redeemed}</td></tr><tr><td>Perpanjangan 12 bulan</td><td class="r">${renews} (${rp(sum(fees,t=>Number(t.amount)))})</td></tr></table><h3>Performa per Tier</h3><table><tr><th>Tier</th><th>Member</th><th>Aktif</th><th class="r">Total belanja</th><th class="r">Poin</th></tr>${tiers.map(x=>`<tr><td>${esc(x.t.name)}</td><td>${x.n}</td><td>${x.a}</td><td class="r">${rp(x.spend)}</td><td class="r">${x.pts}</td></tr>`).join('')}</table><h3>Member Teratas</h3><table>${top.map(m=>`<tr><td>${esc(m.name)} (${esc(m.member_no)})</td><td>${esc(m.tier)}</td><td class="r">${rp(m.lifetime_spend)}</td></tr>`).join('')}</table>`));
}
/* ----- tab: program & cabang ----- */
async function programTab(c){
  await MB.refresh();const p=D.member_program[0];
  c.innerHTML=`<div class="card" style="margin-bottom:14px"><div class="sh"><b>Parameter Program</b><button class="btn sm" id="pg_e" style="margin:0">${p?'Ubah':'Isi'}</button></div>${p?`<div class="kv"><span>Program</span><b>${esc(p.name)}</b><span>Perolehan poin</span><div>1 poin per ${rp(p.earn_rate_rp)} (× pengali tier)</div><span>Bonus</span><div>Daftar ${p.welcome_bonus} poin · Ulang tahun ${p.birthday_bonus} poin</div><span>Masa berlaku</span><div>${p.membership_months} bulan · iuran ${rp(p.renew_fee)} · pendaftaran ${rp(p.reg_fee)}</div><span>Awalan nomor</span><div>${esc(p.card_prefix)}</div></div>`:'<p class="mut">Belum diatur — memakai nilai bawaan.</p>'}</div><h4 style="margin:6px 0">Tier keanggotaan</h4><div id="pg_t"></div><h4 style="margin:16px 0 6px">Cabang</h4><div id="pg_b"></div><h4 style="margin:16px 0 6px">Promo member</h4><div id="pg_p"></div>`;
  $('#pg_e',c).onclick=()=>openForm('member_program',p||null,{save:async(r,old)=>old?PG.update('member_program',old.id,r):PG.insert('member_program',r)},()=>programTab(c));
  await crud($('#pg_t',c),'member_tiers');await crud($('#pg_b',c),'branches');await crud($('#pg_p',c),'member_promos');
}
VIEWS.tamu=async el=>{
  el.innerHTML=ptitle('Manajemen Tamu (CRM) & Member','Data tamu, keanggotaan, poin & reward, kartu member, dan analitik loyalitas')+'<div id="tv"></div>';
  const list=[['guests','Data Tamu',guestsTab],['members','Member',membersTab],['pts','Riwayat Poin',pointsTab],['rw','Katalog Hadiah',rewardsTab],['vc','Voucher',vouchersTab],['nt','Notifikasi',notifTab],['an','Analitik',analyticsTab]];
  if(isHR())list.push(['pg','Program & Cabang',programTab]);
  tabs($('#tv',el),list);
};

/* ----- Tarif & pendapatan ----- */
VIEWS.tarif=async el=>{
  await load('rooms','reservations','rates');
  const T=today(),occRooms=new Set(D.reservations.filter(r=>r.status==='Check-in').map(r=>r.room_number)).size,occ=D.rooms.length?Math.round(occRooms/D.rooms.length*100):0;
  const applicable=D.rates.filter(r=>r.active==='Ya'&&(!r.start_date||r.start_date<=T)&&(!r.end_date||r.end_date>=T)&&occ>=(Number(r.min_occupancy)||0));
  const avg=D.rooms.length?D.rooms.reduce((s,r)=>s+Number(r.rate),0)/D.rooms.length:0;
  el.innerHTML=ptitle('Tarif & Manajemen Pendapatan','Harga dinamis berdasarkan okupansi, musim, dan promosi')+`<div class="g3">${stat('Okupansi saat ini',occ+'%',occRooms+' dari '+D.rooms.length+' kamar')}${stat('Aturan berlaku hari ini',applicable.length,applicable.map(a=>esc(a.name)).join(', ')||'Tidak ada')}${stat('Rata-rata tarif kamar',PG.rpShort(avg))}</div><div id="rt"></div>`;
  await crud($('#rt',el),'rates',{bar:'<button class="btn ghost" data-a="apply">⚡ Terapkan Tarif Dinamis</button>',
   async onAction(a,r,rf){
    if(a!=='apply')return;if(!applicable.length)return toast('Tidak ada aturan yang berlaku saat ini','err');
    const plan=applicable.map(x=>({x,price:Math.round((Number(x.base_price)||0)*(1+(Number(x.adjust_pct)||0)/100)/1000)*1000}));
    if(!confirm('Terapkan harga ini ke kamar?\n\n'+plan.map(p=>`${p.x.room_type}: ${rp(p.price)} (${p.x.name})`).join('\n')))return;
    let n=0;for(const p of plan)for(const rm of D.rooms.filter(r=>r.type===p.x.room_type)){await PG.update('rooms',rm.id,{rate:p.price});n++}
    PG.log('Tarif dinamis','Tarif',n+' kamar diperbarui');toast(n+' kamar diperbarui');VIEWS.tarif(el);
   }});
};

/* ----- Channel manager & booking engine ----- */
const freeRoom=(type,ci,co2)=>D.rooms.filter(r=>r.type===type&&r.status!=='Perbaikan').sort((a,b)=>String(a.number).localeCompare(String(b.number),undefined,{numeric:true})).find(r=>!overlap(r.number,ci,co2));
async function chanTab(c){
  await crud(c,'channels',{need:['rooms','reservations'],bar:'<button class="btn ghost" data-a="sync">⟳ Sinkron Sekarang</button>',
   async onAction(a,r,rf){
    if(a!=='sync')return;
    const types=roomTypes().map(t=>{const rs=D.rooms.filter(x=>x.type===t);return{t,n:rs.filter(x=>x.status!=='Perbaikan'&&!overlap(x.number,today(),addDays(today(),1))).length,rate:rs.length?Math.round(rs.reduce((s,x)=>s+Number(x.rate),0)/rs.length):0}}).filter(x=>D.rooms.some(r2=>r2.type===x.t));
    const on=D.channels.filter(x=>x.status==='Terhubung');
    if(PG.live){try{await PG.api('sync_channels')}catch(e){toast('Edge Function: '+e.message,'err')}}
    for(const ch of on)await PG.update('channels',ch.id,{last_sync:new Date().toISOString()});
    PG.log('Sinkron channel','Channel',on.length+' OTA');
    modal('Hasil Sinkronisasi',`<p class="mut" style="margin-bottom:10px">${on.length} channel terhubung menerima stok & harga berikut:</p><div class="tw"><table><tr><th>OTA</th>${types.map(x=>`<th>${esc(x.t)}</th>`).join('')}</tr>${on.map(ch=>`<tr><td><b>${esc(ch.name)}</b></td>${types.map(x=>`<td>${Math.min(x.n,Number(ch.allotment)||x.n)} kamar · ${rp(x.rate*(1+(Number(ch.markup_pct)||0)/100))}</td>`).join('')}</tr>`).join('')}</table></div><p class="hint" style="margin-top:10px">Pengiriman nyata ke OTA membutuhkan kredensial API tiap OTA di Edge Function.</p>`,{wide:1});
    rf();
   }});
}
async function bookTab(c){
  await load('rooms','reservations');const types=roomTypes().filter(t=>D.rooms.some(r=>r.type===t));
  const url=PG.config.SUPABASE_URL?`${PG.config.SUPABASE_URL}/functions/v1/${PG.config.EDGE_FUNCTION}`:'https://<project>.supabase.co/functions/v1/puguh-api';
  c.innerHTML=`<div class="g2"><div class="card"><div class="sh"><b>Pratinjau Booking Engine</b></div><form id="be" class="fg"><label>Nama<input class="in" id="bn" required></label><label>No. WhatsApp<input class="in" id="bp" required></label><label>Tipe kamar<select class="in" id="bt">${types.map(t=>`<option>${esc(t)}</option>`).join('')}</select></label><label>Tamu<input class="in" id="ba" type="number" value="2" min="1"></label><label>Check-in<input class="in" id="bi" type="date" value="${today()}" required></label><label>Check-out<input class="in" id="bo" type="date" value="${addDays(today(),1)}" required></label><div class="full err" id="be_e"></div><div class="full"><button class="btn wide">Pesan Langsung (tanpa komisi OTA)</button></div></form></div>
  <div class="card"><div class="sh"><b>Pasang di website hotel</b></div><p class="mut" style="margin-bottom:8px">Panggil Edge Function <code>public_booking</code> dari situs web Anda:</p><pre style="white-space:pre-wrap;background:#fff;border-radius:10px;padding:10px;font-size:11.5px;overflow:auto">fetch('${url}',{
 method:'POST',
 headers:{'Content-Type':'application/json','apikey':'ANON_KEY'},
 body:JSON.stringify({action:'public_booking',
  name:'Nama',phone:'0812…',room_type:'Deluxe',
  check_in:'2026-12-20',check_out:'2026-12-22',guests:2})
}).then(r=>r.json()).then(console.log)</pre><p class="hint" style="text-align:left;margin-top:8px">Action <code>availability</code> menampilkan ketersediaan per tipe kamar.</p></div></div>`;
  $('#be',c).onsubmit=async e=>{
    e.preventDefault();const er=t=>{$('#be_e',c).textContent=t},ci=$('#bi',c).value,co2=$('#bo',c).value,tp=$('#bt',c).value;
    if(co2<=ci)return er('Tanggal check-out harus setelah check-in');
    const rm=freeRoom(tp,ci,co2);if(!rm)return er('Maaf, tipe kamar '+tp+' penuh pada tanggal tersebut.');
    const code='WEB'+Date.now().toString().slice(-7),total=nights(ci,co2)*Number(rm.rate);
    try{await PG.insert('reservations',{code,guest_name:$('#bn',c).value.trim(),guest_phone:$('#bp',c).value.trim(),room_number:rm.number,check_in:ci,check_out:co2,adults:Number($('#ba',c).value)||2,source:'Website',rate:rm.rate,total,paid:0,status:'Dipesan',notes:'Booking engine'});
      PG.log('Booking web','Reservasi',code);er('');modal('Pemesanan Berhasil',`<p>Kode booking: <b>${code}</b></p><p>Kamar ${esc(rm.number)} (${esc(tp)}) · ${nights(ci,co2)} malam</p><p>Total: <b>${rp(total)}</b></p>`);await load('reservations')}
    catch(x){er(errMsg(x))}
  };
}
VIEWS.channel=async el=>{el.innerHTML=ptitle('Channel Manager & Booking Engine','Sinkron stok/harga ke OTA dan terima booking langsung')+'<div id="cv"></div>';tabs($('#cv',el),[['ch','Channel Manager',chanTab],['be','Booking Engine',bookTab]])};

/* ----- POS & tagihan ----- */
const MENU=[['Nasi Gudeg Jogja',35000,'Restoran'],['Bakmi Jawa',32000,'Restoran'],['Sate Klathak',45000,'Restoran'],['Kopi Joss',20000,'Kafe'],['Wedang Uwuh',15000,'Kafe'],['Jus Alpukat',22000,'Kafe'],['Pijat Relaksasi 60m',150000,'Spa'],['Lulur Tradisional',200000,'Spa'],['Laundry (kg)',15000,'Laundry']];
const folioOf=r=>{const ex=D.transactions.filter(t=>t.reservation_code===r.code&&t.category!=='Kamar'&&t.type==='Pemasukan').reduce((s,t)=>s+Number(t.amount),0);return{ex,tot:(Number(r.total)||0)+ex}};
async function folioTab(c){
  await load('reservations','transactions','company');
  const ih=D.reservations.filter(r=>r.status==='Check-in');
  c.innerHTML=ih.length?`<div class="tw"><table><thead><tr><th>Kamar</th><th>Tamu</th><th>Check-out</th><th>Kamar</th><th>Tambahan</th><th>Total</th><th>Dibayar</th><th>Sisa</th><th></th></tr></thead><tbody>${ih.map(r=>{const f=folioOf(r);return`<tr><td><b>${esc(r.room_number)}</b></td><td>${esc(r.guest_name)}</td><td>${fdate(r.check_out)}</td><td>${rp(r.total)}</td><td>${rp(f.ex)}</td><td><b>${rp(f.tot)}</b></td><td>${rp(r.paid)}</td><td>${badge(f.tot-r.paid>0?'Menunggu':'Dibayar')} ${rp(Math.max(0,f.tot-r.paid))}</td><td class="act"><button class="ib t" data-a="chg" data-id="${r.id}">+ Biaya</button><button class="ib t" data-a="pay" data-id="${r.id}">Bayar</button><button class="ib" data-a="inv" data-id="${r.id}">Invoice</button></td></tr>`}).join('')}</tbody></table></div>`:'<div class="empty">Tidak ada tamu yang sedang menginap.</div>';
  c.onclick=e=>{
    const b=e.target.closest('[data-a]');if(!b)return;const r=D.reservations.find(x=>x.id===b.dataset.id),a=b.dataset.a;if(!r)return;
    if(a==='inv')return invoice(r);
    if(a==='chg'){const m=modal('Tambah Biaya · Kamar '+r.room_number,`<div class="fg"><label>Kategori<select class="in" id="cc">${['Restoran','Kafe','Spa','Laundry','Minibar','Lainnya'].map(x=>`<option>${x}</option>`).join('')}</select></label><label>Jumlah (Rp)<input class="in" id="ca" type="number"></label><label class="full">Keterangan<input class="in" id="cd"></label><div class="full row end"><button class="btn" id="cs">Bebankan ke kamar</button></div></div>`);
      $('#cs',m.el).onclick=async()=>{const amt=Number($('#ca',m.el).value);if(!amt)return toast('Isi jumlah','err');await PG.insert('transactions',{tx_date:today(),type:'Pemasukan',category:$('#cc',m.el).value,description:$('#cd',m.el).value||$('#cc',m.el).value,amount:amt,method:'Folio',reservation_code:r.code});PG.log('Biaya folio','POS',r.code+' '+rp(amt));m.close();folioTab(c)}}
    if(a==='pay'){const f=folioOf(r),m=modal('Pembayaran · '+r.guest_name,`<div class="fg"><label>Jumlah (Rp)<input class="in" id="pa" type="number" value="${Math.max(0,f.tot-r.paid)}"></label><label>Metode<select class="in" id="pm">${['Tunai','Kartu','QRIS','Transfer'].map(x=>`<option>${x}</option>`).join('')}</select></label><div class="full row end"><button class="btn" id="ps">Catat pembayaran</button></div></div>`);
      $('#ps',m.el).onclick=async()=>{const amt=Number($('#pa',m.el).value);if(!amt)return;await PG.update('reservations',r.id,{paid:(Number(r.paid)||0)+amt});PG.log('Pembayaran','POS',`${r.code} ${rp(amt)} ${$('#pm',m.el).value}`);m.close();toast('Pembayaran dicatat');folioTab(c)}}
  };
}
async function kasirTab(c){
  await load('reservations','company');await MB.ensure();
  const ih=D.reservations.filter(r=>r.status==='Check-in');
  const S={cart:{},mem:null,err:'',q:'',vid:'',kt:'',km:'Tunai',br:(D.branches&&D.branches[0]&&D.branches[0].name)||''};
  const calc=()=>{
    const items=Object.entries(S.cart),sub=items.reduce((s,[k,q])=>s+MENU[k][1]*q,0);let disc=0,dp={tier:0,promo:0,total:0},vch=null,vv=0;
    if(S.mem){dp=MB.discountPct(S.mem);disc=Math.round(sub*dp.total/100);vch=MB.vouchersOf(S.mem).find(v=>v.id===S.vid)||null;if(vch)vv=Math.min(sub-disc,Number(vch.value)||0)}
    const net=Math.max(0,sub-disc-vv);return{items,sub,disc,dp,vch,vv,net,pts:S.mem?MB.calcPoints(net,S.mem):0};
  };
  const draw=()=>{
    const t=calc(),m=S.mem,vs=m?MB.vouchersOf(m):[];
    c.innerHTML=`<div class="g2"><div><div class="card" style="margin-bottom:14px"><div class="sh"><b>Member</b></div><div class="row wrap"><input class="in sm" id="mq" placeholder="No. member / HP / QR" value="${esc(S.q||'')}" style="flex:1;min-width:160px"><button class="btn ghost" data-mf>Cari</button><button class="btn ghost" data-ms>Scan</button>${m?'<button class="btn ghost" data-mc>Lepas</button>':''}${(D.branches||[]).length?`<select class="in sm" id="kb">${D.branches.filter(b=>b.active!=='Tidak').map(b=>`<option ${b.name===S.br?'selected':''}>${esc(b.name)}</option>`).join('')}</select>`:''}</div>${S.err?`<div class="err" style="margin-top:6px">${esc(S.err)}</div>`:''}${m?`<div class="li" style="margin-top:6px"><span class="av s">${esc(m.name[0])}</span><div><b>${esc(m.name)}</b> ${badge(m.tier)}<small>${esc(m.member_no)} · ${Number(m.points||0).toLocaleString('id-ID')} poin · diskon ${t.dp.total}%${t.dp.promo?` (tier ${t.dp.tier}% + promo ${t.dp.promo}%)`:''}</small></div></div>${vs.length?`<label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:600;color:#55618a;margin-top:6px">Voucher<select class="in" id="kv"><option value="">— tanpa voucher —</option>${vs.map(v=>`<option value="${v.id}" ${v.id===S.vid?'selected':''}>${esc(v.code)} · ${esc(v.reward_name)} (${rp(v.value)})</option>`).join('')}</select></label>`:''}`:''}</div>
    <div class="card"><div class="sh"><b>Menu & Layanan</b></div><div class="row wrap">${MENU.map((x,i)=>`<button class="btn ghost" data-add="${i}">${esc(x[0])}<br><small>${rp(x[1])}</small></button>`).join('')}</div></div></div>
    <div class="card"><div class="sh"><b>Pesanan</b></div>${t.items.length?t.items.map(([k,q])=>`<div class="hl"><span>${esc(MENU[k][0])} × ${q}</span><span><b>${rp(MENU[k][1]*q)}</b> <button class="ib" data-dec="${k}">−</button><button class="ib" data-add="${k}">+</button></span></div>`).join(''):'<div class="empty">Pilih menu di sebelah kiri.</div>'}
    ${t.disc?`<div class="hl"><span>Diskon member (${t.dp.total}%)</span><b class="up">− ${rp(t.disc)}</b></div>`:''}${t.vv?`<div class="hl"><span>Voucher ${esc(t.vch.code)}</span><b class="up">− ${rp(t.vv)}</b></div>`:''}
    <div class="hl"><b>Total</b><b>${rp(t.net)}</b></div>${m&&m.status==='Aktif'&&t.net?`<small class="mut">${S.kt?'Poin dihitung saat check-out (jika reservasi terhubung ke member)':'Akan mendapat +'+t.pts+' poin'}</small>`:''}
    <div class="fg" style="margin-top:10px"><label>Tagihkan ke<select class="in" id="kt"><option value="">Bayar langsung</option>${ih.map(r=>`<option value="${esc(r.code)}" ${r.code===S.kt?'selected':''}>Kamar ${esc(r.room_number)} – ${esc(r.guest_name)}</option>`).join('')}</select></label><label>Metode<select class="in" id="km">${['Tunai','Kartu','QRIS','E-Wallet','Transfer'].map(x=>`<option ${x===S.km?'selected':''}>${x}</option>`).join('')}</select></label><div class="full"><button class="btn wide" data-pay ${t.items.length?'':'disabled'}>Proses & Cetak Struk</button></div></div></div></div>`;
  };
  draw();
  const find=raw=>{const r=MB.lookup(raw);S.q=raw;S.err=r.err||'';S.mem=null;S.vid='';
    if(r.m&&!r.err){if(S.br&&r.m.branch&&r.m.branch!=='Semua Cabang'&&r.m.branch!==S.br)S.err='Kartu member hanya berlaku di '+r.m.branch;else S.mem=r.m}draw()};
  c.onclick=async e=>{
    const a=e.target.closest('[data-add]'),d=e.target.closest('[data-dec]'),p=e.target.closest('[data-pay]');
    if(e.target.closest('[data-mf]'))return find(($('#mq',c).value||'').trim());
    if(e.target.closest('[data-mc]')){S.mem=null;S.vid='';S.q='';S.err='';return draw()}
    if(e.target.closest('[data-ms]'))return askMember('Scan / Cari Kartu Member',m=>{S.mem=null;find(cardPayload(m))});
    if(a){S.cart[a.dataset.add]=(S.cart[a.dataset.add]||0)+1;draw()}
    else if(d){const k=d.dataset.dec;S.cart[k]--;if(S.cart[k]<=0)delete S.cart[k];draw()}
    else if(p){
      const t=calc();if(!t.items.length)return;p.disabled=true;
      try{
        const code=S.kt,meth=code?'Folio':S.km,mem=S.mem;let rem=t.net;
        for(let i=0;i<t.items.length;i++){const[k,q]=t.items[i],m=MENU[k],g=m[1]*q;let amt=i===t.items.length-1?rem:Math.min(rem,Math.round(g*(t.sub?t.net/t.sub:1)));rem-=amt;
          await PG.insert('transactions',{tx_date:today(),type:'Pemasukan',category:m[2],description:`${m[0]} × ${q}`+(mem?` (member ${mem.member_no})`:''),amount:amt,method:meth,reservation_code:code})}
        if(t.vch)await PG.update('vouchers',t.vch.id,{status:'Terpakai',used_at:new Date().toISOString(),used_branch:S.br||''});
        let got=0;
        if(mem&&mem.status==='Aktif'&&!code&&t.pts>0){try{await addPoints(mem,{type:'Earn',points:t.pts,spend:t.net,description:'Belanja POS'+(S.br?' · '+S.br:''),ref:'POS-'+Date.now().toString(36)+Math.floor(Math.random()*900+100),branch:S.br||''});got=t.pts}catch(er){toast('Poin gagal dicatat: '+errMsg(er),'err')}}
        PG.log('Penjualan POS','POS',rp(t.net)+' '+meth+(mem?' · '+mem.member_no:''));
        const rows=t.items.map(([k,q])=>`<tr><td>${esc(MENU[k][0])} × ${q}</td><td class="r">${rp(MENU[k][1]*q)}</td></tr>`).join('');
        PG.docDialog('Struk POS',PG.docWrap(co(),'STRUK',`<table>${rows}${t.disc?`<tr><td>Diskon member ${t.dp.total}%</td><td class="r">− ${rp(t.disc)}</td></tr>`:''}${t.vv?`<tr><td>Voucher ${esc(t.vch.code)}</td><td class="r">− ${rp(t.vv)}</td></tr>`:''}<tr class="tot"><td>Total</td><td class="r">${rp(t.net)}</td></tr></table><p>Pembayaran: ${esc(code?'Ditagihkan ke kamar ('+code+')':meth)}</p>${mem?`<p>Member: ${esc(mem.name)} (${esc(mem.member_no)}) · ${esc(mem.tier)}${got?` · <b>+${got} poin</b>`:''}</p>`:''}`));
        S.cart={};S.vid='';await MB.refresh();if(S.mem)S.mem=D.members.find(x=>x.id===S.mem.id)||S.mem;draw();
      }catch(er){toast(errMsg(er),'err');p.disabled=false}
    }
  };
  c.onchange=e=>{const id=e.target.id;if(id==='kt'){S.kt=e.target.value;draw()}else if(id==='km')S.km=e.target.value;else if(id==='kv'){S.vid=e.target.value;draw()}else if(id==='kb'){S.br=e.target.value;if(S.mem)find(S.q||S.mem.member_no);else draw()}};
  c.onkeydown=e=>{if(e.key==='Enter'&&e.target.id==='mq')find(e.target.value.trim())};
}
VIEWS.pos=async el=>{el.innerHTML=ptitle('POS & Tagihan','Satukan tagihan kamar dengan restoran, kafe, spa, dan metode pembayaran')+'<div id="pv"></div>';tabs($('#pv',el),[['folio','Tagihan Kamar (Folio)',folioTab],['kasir','Kasir POS',kasirTab],['tx','Semua Transaksi',c=>crud(c,'transactions')]])};

/* ----- Laporan ----- */
VIEWS.laporan=async el=>{
  await load('transactions','reservations','rooms','company');
  el.innerHTML=ptitle('Laporan Keuangan & Operasional','Omzet, biaya, okupansi, dan performa properti')+`<div class="bar"><label class="inl">Periode <input type="month" class="in sm" id="lm" value="${today().slice(0,7)}"></label><span class="sp"></span><button class="btn" id="lp">Cetak / PDF / WhatsApp</button></div><div id="lr"></div>`;
  let cur=null,per='';
  const draw=()=>{
    per=$('#lm',el).value;const[y,m]=per.split('-').map(Number),from=per+'-01',to=PG.iso(new Date(y,m,0));cur=PG.calc(D.transactions,D.reservations,D.rooms,from,to);
    const tbl=a=>a.length?`<table>${a.map(([k,v])=>`<tr><td>${esc(k)}</td><td style="text-align:right">${rp(v)}</td></tr>`).join('')}</table>`:'<div class="empty">Tidak ada data</div>';
    $('#lr',el).innerHTML=`<div class="g4">${stat('Pendapatan',PG.rpShort(cur.income))}${stat('Biaya',PG.rpShort(cur.expense))}${stat(cur.profit<0?'Rugi':'Laba',PG.rpShort(cur.profit),cur.income?Math.round(cur.profit/cur.income*100)+'% margin':'')}${stat('Okupansi',Math.round(cur.occupancy*100)+'%','ADR '+PG.rpShort(cur.adr)+' · RevPAR '+PG.rpShort(cur.revpar))}</div><div class="g3"><div class="card"><b>Pendapatan per kategori</b>${tbl(cur.incomeBy)}</div><div class="card"><b>Biaya per kategori</b>${tbl(cur.expenseBy)}</div><div class="card"><b>Pemesanan per sumber</b>${tbl(cur.bySource)}</div></div>`;
  };
  $('#lm',el).onchange=draw;draw();
  $('#lp',el).onclick=()=>{
    const t=a=>`<table>${a.map(([k,v])=>`<tr><td>${esc(k)}</td><td class="r">${rp(v)}</td></tr>`).join('')||'<tr><td>—</td><td></td></tr>'}</table>`;
    PG.docDialog('Laporan '+per,PG.docWrap(co(),'LAPORAN '+per,`<table><tr><td>Total Pendapatan</td><td class="r">${rp(cur.income)}</td></tr><tr><td>Total Biaya</td><td class="r">${rp(cur.expense)}</td></tr><tr class="tot"><td>${cur.profit<0?'RUGI':'LABA'}</td><td class="r">${rp(cur.profit)}</td></tr><tr><td>Okupansi</td><td class="r">${(cur.occupancy*100).toFixed(1)}%</td></tr><tr><td>ADR / RevPAR</td><td class="r">${rp(cur.adr)} / ${rp(cur.revpar)}</td></tr></table><h3>Pendapatan</h3>${t(cur.incomeBy)}<h3>Biaya</h3>${t(cur.expenseBy)}<h3>Sumber Pemesanan</h3>${t(cur.bySource)}`));
  };
};

/* ----- Karyawan / HR ----- */
async function empTab(c){
  await load('employees');const g={};D.employees.forEach(e=>g[e.department||'-']=(g[e.department||'-']||0)+1);
  c.innerHTML=`<div class="chips">${Object.entries(g).map(([k,v])=>`<span class="pill blue">${esc(k)}: ${v}</span>`).join('')}</div><div id="ec"></div>`;
  await crud($('#ec',c),'employees',{actions:r=>/^https?:\/\//i.test(r.doc_url||'')?`<a class="ib" href="${esc(r.doc_url)}" target="_blank" rel="noopener">Dokumen</a>`:''});
}
const slipHTML=r=>PG.docWrap(co(),'SLIP GAJI '+r.period,`<table><tr><td>Nama</td><td>${esc(r.employee_name)}</td><td>Periode</td><td>${esc(r.period)}</td></tr></table><table><tr><td>Gaji pokok</td><td class="r">${rp(r.base_salary)}</td></tr><tr><td>Tunjangan</td><td class="r">${rp(r.allowance)}</td></tr><tr><td>Upah lembur</td><td class="r">${rp(r.overtime_pay)}</td></tr><tr><td>Klaim / reimbursement</td><td class="r">${rp(r.claims)}</td></tr><tr><td>Potongan</td><td class="r">− ${rp(r.deduction)}</td></tr><tr class="tot"><td>Gaji bersih</td><td class="r">${rp(r.net_pay)}</td></tr></table>`);
async function genPayroll(rf){
  const per=prompt('Periode payroll (YYYY-MM):',today().slice(0,7));if(!per)return;if(!/^\d{4}-\d{2}$/.test(per))return toast('Format periode salah','err');
  await load('employees','attendance','payroll');const rows=[];
  for(const e of D.employees.filter(x=>x.status!=='Nonaktif')){
    if(D.payroll.some(p=>p.employee_name===e.name&&p.period===per))continue;
    const base=Number(e.salary)||0,att=D.attendance.filter(a=>a.employee_name===e.name&&String(a.att_date).startsWith(per)),otH=att.reduce((s,a)=>s+(Number(a.overtime_hours)||0),0),alpha=att.filter(a=>a.status==='Alpha').length;
    const ot=Math.round(otH*base/173*1.5),al=Math.round(base*.1),ded=Math.round(base*.03+alpha*base/26);
    rows.push({employee_name:e.name,period:per,base_salary:base,allowance:al,overtime_pay:ot,claims:0,deduction:ded,net_pay:base+al+ot-ded,status:'Draft'});
  }
  if(!rows.length)return toast('Payroll periode ini sudah ada untuk semua karyawan','err');
  await PG.bulk('payroll',rows);PG.log('Hitung payroll','Payroll',per+' · '+rows.length+' karyawan');toast(rows.length+' slip gaji dibuat');rf();
}
async function essTab(c){
  await load('employees','attendance','leaves','payroll','company');
  const me=D.employees.find(e=>(e.email||'').toLowerCase()===U.email.toLowerCase());
  if(!me){c.innerHTML=`<div class="card">Akun <b>${esc(U.email)}</b> belum terhubung ke data karyawan. Minta HR mengisi email yang sama pada tab <b>Data Karyawan</b>.</div>`;return}
  const T=today(),tod=D.attendance.find(a=>a.employee_name===me.name&&String(a.att_date).slice(0,10)===T),mine=D.leaves.filter(l=>l.employee_name===me.name),slips=D.payroll.filter(p=>p.employee_name===me.name),hm=()=>new Date().toTimeString().slice(0,5);
  c.innerHTML=`<div class="g2"><div class="card"><div class="sh"><b>Profil Saya</b></div><div class="kv"><span>Nama</span><b>${esc(me.name)}</b><span>Jabatan</span><div>${esc(me.position||'-')} · ${esc(me.department||'')}</div><span>Kontak</span><div>${esc(me.phone||'-')}</div><span>Bergabung</span><div>${fdate(me.join_date)}</div></div><div class="row wrap"><button class="btn ghost" data-a="chg">Ajukan perubahan data</button><button class="btn ghost" data-a="leave">Ajukan cuti / izin</button></div></div>
  <div class="card"><div class="sh"><b>Absensi Hari Ini</b></div><p style="margin-bottom:10px">Masuk: <b>${tod&&tod.clock_in?String(tod.clock_in).slice(0,5):'—'}</b> · Pulang: <b>${tod&&tod.clock_out?String(tod.clock_out).slice(0,5):'—'}</b></p><div class="row"><button class="btn" data-a="in" ${tod?'disabled':''}>Clock In</button><button class="btn ghost" data-a="out" ${!tod||tod.clock_out?'disabled':''}>Clock Out</button></div></div></div>
  <div class="g2"><div class="card"><div class="sh"><b>Pengajuan Cuti Saya</b></div>${mine.map(l=>`<div class="hl"><span>${esc(l.leave_type)} · ${fdate(l.start_date)} – ${fdate(l.end_date)}</span>${badge(l.status)}</div>`).join('')||'<div class="empty">Belum ada pengajuan.</div>'}</div><div class="card"><div class="sh"><b>Slip Gaji Saya</b></div>${slips.map(p=>`<div class="hl"><span>${esc(p.period)} · ${rp(p.net_pay)}</span><button class="ib t" data-a="slip" data-id="${p.id}">Lihat</button></div>`).join('')||'<div class="empty">Belum ada slip gaji.</div>'}</div></div>`;
  c.onclick=async e=>{
    const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
    try{
      if(a==='in'){const t=hm();await PG.insert('attendance',{employee_name:me.name,att_date:T,shift:'Pagi',clock_in:t,clock_out:null,overtime_hours:0,status:t>'08:15'?'Terlambat':'Hadir'});toast('Clock in '+t);essTab(c)}
      else if(a==='out'){const t=hm(),mn=Number(t.slice(0,2))*60+Number(t.slice(3)),ot=mn>1020?Math.round((mn-1020)/6)/10:0;await PG.update('attendance',tod.id,{clock_out:t,overtime_hours:ot});toast('Clock out '+t);essTab(c)}
      else if(a==='slip'){const p=D.payroll.find(x=>x.id===b.dataset.id);PG.docDialog('Slip Gaji '+p.period,slipHTML(p))}
      else if(a==='leave')openForm('leaves',null,{before:async r=>{r.employee_name=me.name;if(!isHR())r.status='Menunggu'}},()=>essTab(c),{employee_name:me.name});
      else if(a==='chg'){const m=modal('Ajukan Perubahan Data',`<div class="fg"><label>No. HP baru<input class="in" id="ep" value="${esc(me.phone||'')}"></label><label>Email baru<input class="in" id="ee" value="${esc(me.email||'')}"></label><label class="full">Alamat baru<textarea class="in" id="ea" rows="2">${esc(me.address||'')}</textarea></label><div class="full row end"><button class="btn" id="es">Kirim ke HR</button></div></div>`);
        $('#es',m.el).onclick=async()=>{const note=`HP: ${$('#ep',m.el).value} | Email: ${$('#ee',m.el).value} | Alamat: ${$('#ea',m.el).value}`;await PG.insert('tickets',{customer:me.name,channel:'ESS',subject:'Perubahan data pribadi',priority:'Sedang',status:'Baru',assigned_to:'',notes:note});PG.log('Ajukan perubahan data','ESS',me.name);m.close();toast('Permintaan terkirim ke HR')}}
    }catch(err){toast(errMsg(err),'err')}
  };
}
VIEWS.karyawan=async el=>{
  el.innerHTML=ptitle('Manajemen Karyawan','Data terpusat, absensi, payroll, kinerja, dan portal mandiri')+'<div id="hv"></div>';
  const hr=isHR(),list=[];
  if(hr)list.push(['emp','Data Karyawan',empTab],['att','Absensi & Lembur',c=>crud(c,'attendance',{need:['employees']})],['leave','Cuti & Izin',c=>crud(c,'leaves',{need:['employees'],actions:r=>r.status==='Menunggu'?`<button class="ib t" data-a="ok" data-id="${r.id}">Setujui</button><button class="ib del" data-a="no" data-id="${r.id}">Tolak</button>`:'',async onAction(a,r,rf){await PG.update('leaves',r.id,{status:a==='ok'?'Disetujui':'Ditolak'});PG.log(a==='ok'?'Setujui cuti':'Tolak cuti','Cuti',r.employee_name);rf()}})],
   ['pay','Payroll & Klaim',c=>crud(c,'payroll',{need:['employees','company'],bar:'<button class="btn ghost" data-a="gen">⚙ Hitung Payroll</button>',
     before:async r=>{r.net_pay=(Number(r.base_salary)||0)+(Number(r.allowance)||0)+(Number(r.overtime_pay)||0)+(Number(r.claims)||0)-(Number(r.deduction)||0)},
     actions:r=>`<button class="ib t" data-a="slip" data-id="${r.id}">Slip</button>${r.status!=='Dibayar'?`<button class="ib t" data-a="paid" data-id="${r.id}">Bayar</button>`:''}`,
     async onAction(a,r,rf){if(a==='gen')return genPayroll(rf);if(a==='slip')return PG.docDialog('Slip Gaji '+r.employee_name,slipHTML(r));if(a==='paid'){if(!confirm('Tandai dibayar & catat sebagai pengeluaran gaji?'))return;await PG.update('payroll',r.id,{status:'Dibayar'});await PG.insert('transactions',{tx_date:today(),type:'Pengeluaran',category:'Gaji',description:`Gaji ${r.employee_name} ${r.period}`,amount:Number(r.net_pay)||0,method:'Transfer',reservation_code:''});PG.log('Bayar gaji','Payroll',r.employee_name+' '+r.period);rf()}}})],
   ['kpi','Kinerja (KPI)',c=>crud(c,'kpis',{need:['employees']})],['rec','Rekrutmen & Onboarding',c=>crud(c,'candidates')]);
  list.push(['ess','Portal Saya (ESS)',essTab]);
  tabs($('#hv',el),list,hr?'emp':'ess');
};

/* ----- CRM pelanggan ----- */
const WA_T=[['Konfirmasi Reservasi','Halo {nama}, reservasi Anda di {hotel} telah kami konfirmasi. Sampai jumpa di Yogyakarta!'],['Pengingat Check-in','Halo {nama}, kami menunggu kedatangan Anda besok di {hotel}. Check-in mulai pukul 14.00.'],['Tindak Lanjut Penawaran','Halo {nama}, kami ingin menindaklanjuti penawaran kamar dari {hotel}. Apakah ada yang bisa kami bantu?'],['Terima Kasih','Terima kasih {nama} telah menginap di {hotel}. Kami tunggu kunjungan Anda berikutnya!']];
async function leadsTab(c){
  await load('leads','employees');const ST=['Baru','Dihubungi','Penawaran','Menang','Kalah'];
  c.innerHTML=`<div class="bar"><span class="sp"></span><button class="btn" data-a="add">+ Lead</button></div><div class="kan">${ST.map(s=>{const L=D.leads.filter(l=>l.stage===s);return`<div class="kcol"><h4>${badge(s)}<small>${L.length} · ${PG.rpShort(L.reduce((a,l)=>a+Number(l.value||0),0))}</small></h4>${L.map(l=>`<div class="kc"><b>${esc(l.name)}</b><div><small>${esc(l.source||'')} · ${rp(l.value)}</small></div><div class="row" style="margin-top:6px"><select class="mini" data-mv="${l.id}">${ST.map(x=>`<option ${x===l.stage?'selected':''}>${x}</option>`).join('')}</select><a class="ib" href="${waLink(l.phone)}" target="_blank" rel="noopener">WA</a><button class="ib" data-a="edit" data-id="${l.id}">✎</button></div></div>`).join('')}</div>`}).join('')}</div>`;
  c.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const r=b.dataset.id?D.leads.find(x=>x.id===b.dataset.id):null;openForm('leads',r,{},()=>leadsTab(c))};
  c.onchange=async e=>{if(!e.target.dataset.mv)return;await PG.update('leads',e.target.dataset.mv,{stage:e.target.value});PG.log('Pindah tahap lead','CRM',e.target.value);leadsTab(c)};
}
async function waTab(c){
  await load('leads','guests','reservations','company');const hotel=co().name,T=addDays(today(),1);
  const rcp=[...D.leads.filter(l=>l.phone).map(l=>({n:l.name,p:l.phone})),...D.guests.filter(g=>g.phone).map(g=>({n:g.name,p:g.phone}))];
  const rem=D.reservations.filter(r=>r.status==='Dipesan'&&r.check_in===T&&r.guest_phone),fu=D.leads.filter(l=>l.stage==='Baru'&&l.phone&&(Date.now()-new Date(l.created_at))>3*864e5);
  c.innerHTML=`<div class="g2"><div class="card"><div class="sh"><b>Kirim Pesan WhatsApp</b></div><div class="fg"><label>Template<select class="in" id="wt">${WA_T.map((t,i)=>`<option value="${i}">${t[0]}</option>`).join('')}</select></label><label>Penerima<select class="in" id="wr">${rcp.map((r,i)=>`<option value="${i}">${esc(r.n)} (${esc(r.p)})</option>`).join('')||'<option value="">—</option>'}</select></label><label class="full">Pesan<textarea class="in" id="wm" rows="4"></textarea></label><div class="full"><button class="btn wide" id="wg">Buka WhatsApp</button></div></div><p class="hint" style="text-align:left;margin-top:8px">Untuk WhatsApp Business API (kirim otomatis), gunakan action <code>wa_send</code> di Edge Function.</p></div>
  <div class="card"><div class="sh"><b>Antrian Pengingat Otomatis</b></div><p class="mut" style="margin-bottom:6px">Check-in besok (${rem.length})</p>${rem.map(r=>`<div class="hl"><span>${esc(r.guest_name)} · Kamar ${esc(r.room_number)}</span><a class="ib t" target="_blank" rel="noopener" href="${waLink(r.guest_phone,WA_T[1][1].replace('{nama}',r.guest_name).replace('{hotel}',hotel))}">Kirim</a></div>`).join('')||'<small class="mut">Tidak ada.</small>'}<p class="mut" style="margin:10px 0 6px">Lead baru &gt; 3 hari belum dihubungi (${fu.length})</p>${fu.map(l=>`<div class="hl"><span>${esc(l.name)}</span><a class="ib t" target="_blank" rel="noopener" href="${waLink(l.phone,WA_T[2][1].replace('{nama}',l.name).replace('{hotel}',hotel))}">Tindak lanjut</a></div>`).join('')||'<small class="mut">Tidak ada.</small>'}</div></div>`;
  const fill=()=>{const r=rcp[$('#wr',c).value];$('#wm',c).value=WA_T[$('#wt',c).value][1].replace('{nama}',r?r.n:'Bapak/Ibu').replace('{hotel}',hotel)};
  $('#wt',c).onchange=$('#wr',c).onchange=fill;fill();
  $('#wg',c).onclick=()=>{const r=rcp[$('#wr',c).value];if(!r)return toast('Pilih penerima','err');window.open(waLink(r.p,$('#wm',c).value),'_blank')};
}
async function crmStatTab(c){
  await load('leads','tickets');const L=D.leads,won=L.filter(l=>l.stage==='Menang'),lost=L.filter(l=>l.stage==='Kalah'),open=L.filter(l=>!['Menang','Kalah'].includes(l.stage)),sum=a=>a.reduce((s,l)=>s+Number(l.value||0),0);
  const bySrc={};L.forEach(l=>bySrc[l.source||'-']=(bySrc[l.source||'-']||0)+1);const mxs=Math.max(1,...Object.values(bySrc)),tk=D.tickets;
  c.innerHTML=`<div class="g4">${stat('Lead aktif',open.length,PG.rpShort(sum(open))+' potensi')}${stat('Menang',won.length,PG.rpShort(sum(won)))}${stat('Win rate',(won.length+lost.length?Math.round(won.length/(won.length+lost.length)*100):0)+'%')}${stat('Tiket terbuka',tk.filter(t=>t.status!=='Selesai').length,tk.filter(t=>t.priority==='Tinggi'&&t.status!=='Selesai').length+' prioritas tinggi')}</div><div class="card"><b>Lead per sumber</b>${Object.entries(bySrc).map(([k,v])=>`<div class="bx"><span>${esc(k)}</span><div class="prog"><i style="width:${v/mxs*100}%"></i></div><b>${v}</b></div>`).join('')||'<div class="empty">Belum ada data.</div>'}</div>`;
}
VIEWS.crm=async el=>{el.innerHTML=ptitle('Manajemen Pelanggan & Customer Handling','Leads, pipeline penjualan, tiket, WhatsApp, dan analitik')+'<div id="mv"></div>';tabs($('#mv',el),[['lead','Pipeline Leads',leadsTab],['tix','Customer Handling',c=>crud(c,'tickets',{need:['employees']})],['wa','WhatsApp',waTab],['stat','Analitik',crmStatTab]])};

/* ----- Akun & akses ----- */
const accOpts={
  need:['roles'],
  bar:'<button class="btn ghost" data-a="pdf">PDF</button>',
  async save(r,old){
    const pw=r.password||'';delete r.password;
    if(!old&&pw&&pw.length<8)throw new Error('Kata sandi minimal 8 karakter');
    if(PG.live&&!old){try{await PG.api('invite_user',{email:r.email,name:r.name,role:r.role,unit:r.unit,password:pw||undefined})}catch(e){throw new Error(/Failed to fetch|NetworkError|HTTP 404|not found/i.test(e.message)?'Edge Function "'+PG.config.EDGE_FUNCTION+'" belum di-deploy / tidak terjangkau. Deploy index.ts, atau buat user di Supabase > Authentication > Users (profil otomatis dibuat).':e.message)}return}
    if(PG.live&&old&&old.status!==r.status&&(r.status==='Nonaktif'||old.status==='Nonaktif'))await PG.api('set_user_status',{id:old.id,status:r.status});
    if(old)await PG.update('profiles',old.id,r);else{if(pw){PG.setDemoPw(r.email,pw);r.status='Aktif'}await PG.insert('profiles',r)}
  },
  async before(r,old){if(!old&&D.profiles.some(p=>p.email===r.email))return'Email sudah terdaftar'},
  async beforeDel(r){if(r.email===U.email)throw new Error('Tidak bisa menghapus akun sendiri');if(PG.live)await PG.api('delete_user',{id:r.id})},
  actions:r=>`<button class="ib t" data-a="rst" data-id="${r.id}">Reset sandi</button><button class="ib" data-a="tog" data-id="${r.id}">${r.status==='Nonaktif'?'Aktifkan':'Nonaktifkan'}</button>`,
  async onAction(a,r,rf){
    if(a==='pdf')return PG.docDialog('Daftar Pengguna',PG.docWrap(co(),'DAFTAR PENGGUNA',`<table><tr><th>Nama</th><th>Email</th><th>Peran</th><th>Unit</th><th>Status</th></tr>${D.profiles.map(p=>`<tr><td>${esc(p.name)}</td><td>${esc(p.email)}</td><td>${esc(p.role)}</td><td>${esc(p.unit||'')}</td><td>${esc(p.status)}</td></tr>`).join('')}</table>`));
    if(a==='rst'){if(PG.live){const{error}=await PG.sb.auth.resetPasswordForEmail(r.email,{redirectTo:location.href.split('#')[0]});if(error)throw error}PG.log('Reset sandi','Akun',r.email);toast(PG.live?'Tautan reset dikirim ke '+r.email:'Mode demo: tautan reset tidak dikirim')}
    if(a==='tog'){const ns=r.status==='Nonaktif'?'Aktif':'Nonaktif';if(PG.live)await PG.api('set_user_status',{id:r.id,status:ns});await PG.update('profiles',r.id,{status:ns});PG.log(ns==='Aktif'?'Aktifkan akun':'Nonaktifkan akun','Akun',r.email);rf()}
  }
};
async function roleTab(c){
  await load('roles');
  c.innerHTML=`<div class="card" style="margin-bottom:14px"><b>Peran bawaan</b><div class="tw" style="margin-top:8px"><table><tr><th>Peran</th><th>Akses menu</th></tr>${Object.entries(DEF_ROLES).map(([k,v])=>`<tr><td><b>${k}</b></td><td>${v[0]==='*'?'Semua menu':v.join(', ')}</td></tr>`).join('')}</table></div></div><div id="rl"></div>`;
  await crud($('#rl',c),'roles');
}
async function auditTab(c){await crud(c,'audit_logs',{noAdd:true,noEdit:true,noDel:true})}
async function secTab(c){
  await load('company');const s=co();
  c.innerHTML=`<div class="g2"><div class="card"><div class="sh"><b>Kebijakan Kata Sandi & Sesi</b></div><div class="kv"><span>Panjang minimal</span><b>${s.pw_min_length||8} karakter</b><span>Ganti berkala</span><b>${s.pw_expire_days?s.pw_expire_days+' hari':'Tidak'}</b><span>Wajib MFA</span><b>${s.require_mfa||'Tidak'}</b><span>Auto-logout</span><b>${s.session_minutes||60} menit</b></div><button class="btn" data-a="edit">Ubah kebijakan</button><p class="hint" style="text-align:left;margin-top:10px">Penegakan panjang sandi, MFA (TOTP), SSO (Google/Azure/SAML) dan LDAP/SCIM diatur di Supabase Dashboard › Authentication.</p></div><div class="card"><div class="sh"><b>Sesi Saya</b></div><div class="kv"><span>Pengguna</span><b>${esc(U.name)}</b><span>Email</span><div>${esc(U.email)}</div><span>Peran</span><div>${badge(U.role)}</div><span>Mode</span><div>${PG.live?'LIVE · Supabase':'DEMO · data di browser'}</div></div><button class="btn ghost" data-a="out">Keluar dari sesi ini</button></div></div>`;
  c.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;if(b.dataset.a==='out')return logout();openForm('security',D.company[0]||null,{save:async(r,old)=>old?PG.update('company',old.id,r):PG.insert('company',r)},()=>secTab(c))};
}
VIEWS.pengguna=async el=>{el.innerHTML=ptitle('Akun & Hak Akses','Siklus hidup akun, RBAC, keamanan login, dan audit log')+'<div id="uv"></div>';tabs($('#uv',el),[['acc','Akun Pengguna',c=>crud(c,'profiles',accOpts)],['role','Peran (RBAC)',roleTab],['aud','Audit Log',auditTab],['sec','Keamanan & Sesi',secTab]])};

/* ----- Pengaturan + data contoh ----- */
const KEEP=['profiles','roles','company'];
async function resetOps(){for(const t of PG.TABLES)if(!KEEP.includes(t))await PG.clear(t)}
async function seedData(){
  await resetOps();await PG.clear('company');await PG.clear('roles');
  const rnd=(s=>()=>(s=(s*1664525+1013904223)%4294967296)/4294967296)(20261207),pick=a=>a[Math.floor(rnd()*a.length)],T=today();
  const rooms=[];[['Standard',450000,['101','102','103','104','105','106'],1],['Deluxe',650000,['201','202','203','204','205','206'],2],['Suite',1250000,['301','302'],3]].forEach(([type,rate,nums,fl])=>nums.forEach(n=>rooms.push({number:n,type,floor:fl,rate,capacity:type==='Suite'?4:2,status:'Tersedia',notes:''})));
  const names=['Ahmad Fauzi','Siti Nurhaliza','Budi Hartono','Dewi Kartika','Rizky Pratama','Maya Anggraini','Hendra Wijaya','Laras Ayu','Bambang Setiawan','Putri Maharani','Andi Saputra','Ratna Sari','Yoga Permana','Fitri Handayani','Dimas Anugrah','Nadia Safitri','Wahyu Hidayat','Lestari Ningsih','Agung Prakoso','Intan Permata'];
  const prefs=['Bantal ekstra','Lantai atas','Bebas asap rokok','Sarapan vegetarian','Check-in malam','Kamar tenang'];
  const guests=names.map(n=>({name:n,phone:'0812'+String(Math.floor(rnd()*1e8)).padStart(8,'0'),email:n.toLowerCase().replace(/\s/g,'.')+'@mail.com',id_number:'',nationality:'Indonesia',tier:rnd()<.15?'VIP':'Reguler',preferences:pick(prefs),notes:''}));
  const res=[],tx=[],ota={};
  rooms.forEach(rm=>{let cur=addDays(T,-195+Math.floor(rnd()*3));const end=addDays(T,30);
    while(cur<end){cur=addDays(cur,Math.floor(rnd()*3));if(cur>=end)break;const n=1+Math.floor(rnd()*4),co2=addDays(cur,n),g=pick(guests);
      if(cur>addDays(T,2)&&rnd()<(cur>addDays(T,14)?.8:.55)){cur=co2;continue}
      const status=co2<=T?'Check-out':(cur<=T?'Check-in':'Dipesan'),total=n*rm.rate,src=pick(SRC),code='RSV'+(10000+res.length);
      res.push({code,guest_name:g.name,guest_phone:g.phone,room_number:rm.number,check_in:cur,check_out:co2,adults:1+Math.floor(rnd()*3),source:src,rate:rm.rate,total,paid:status==='Check-out'?total:status==='Check-in'?Math.round(total*.5):(rnd()<.4?Math.round(total*.3):0),status,notes:''});
      if(status==='Check-in')rm.status='Terisi';
      if(status==='Check-out'){tx.push({tx_date:co2,type:'Pemasukan',category:'Kamar',description:`Kamar ${rm.number} (${n} malam) – ${g.name}`,amount:total,method:pick(['Tunai','QRIS','Transfer','Kartu']),reservation_code:code});if(['Traveloka','Booking.com','Agoda','Tiket.com'].includes(src)){const k=co2.slice(0,7);ota[k]=(ota[k]||0)+total}}
      if(status!=='Dipesan'&&rnd()<.45){const d=addDays(cur,Math.min(n-1,Math.floor(rnd()*n)));if(d<=T)tx.push({tx_date:d,type:'Pemasukan',category:pick(['Restoran','Kafe','Spa','Laundry']),description:'Tagihan tambahan tamu',amount:pick([45,60,85,120,150,200])*1000,method:'Folio',reservation_code:code})}
      cur=co2;}});
  for(let w=0;w<24;w++)tx.push({tx_date:addDays(T,-w*7-1),type:'Pemasukan',category:pick(['Restoran','Kafe']),description:'Penjualan POS tamu luar',amount:pick([2.4,2.9,3.4,3.8])*1e6,method:'Tunai',reservation_code:''});
  const emp=[['Budi Santoso','Manager Hotel','Manajemen',9000000,'manager@puguh.id'],['Sri Wahyuni','Resepsionis','Front Office',4200000,'resepsionis@puguh.id'],['Agus Prasetyo','Resepsionis','Front Office',4200000,'agus@puguh.id'],['Dewi Lestari','Housekeeping','Housekeeping',3600000,'dewi@puguh.id'],['Siti Aminah','Housekeeping','Housekeeping',3600000,'siti@puguh.id'],['Rina Marlina','Kasir','Keuangan',4000000,'kasir@puguh.id'],['Eko Nugroho','Chef','F&B',5200000,'eko@puguh.id'],['Joko Susilo','Teknisi','Engineering',4000000,'joko@puguh.id']];
  const gaji=emp.reduce((s,e)=>s+e[3],0);
  PG.months(7).forEach((k,i,a)=>{const cur=i===a.length-1,dm=new Date(+T.slice(0,4),+T.slice(5,7),0).getDate(),fr=cur?Math.max(.25,+T.slice(8)/dm):1,d=cur?T:k+'-28',x=(c,desc,v)=>tx.push({tx_date:d,type:'Pengeluaran',category:c,description:desc+' '+PG.mlabel(k),amount:Math.round(v*fr/1000)*1000,method:'Transfer',reservation_code:''});
    x('Gaji','Gaji karyawan',gaji);x('Listrik & Air','Tagihan listrik & air',16e6+rnd()*6e6);x('Bahan Makanan','Belanja bahan dapur',20e6+rnd()*8e6);x('Perawatan','Perawatan & perbaikan',6e6+rnd()*6e6);x('Pemasaran','Iklan & promosi',5e6+rnd()*4e6);x('Pajak & Retribusi','Pajak hotel & restoran',4e6+rnd()*2e6);x('Operasional Lain','Operasional lain',6e6+rnd()*4e6);if(ota[k])x('Komisi OTA','Komisi OTA',ota[k]*.15/fr)});
  const t0=rooms.find(r=>r.status==='Tersedia');if(t0)t0.status='Perlu Dibersihkan';
  const employees=emp.map((e,i)=>({nik:'3404'+String(100000+i*137),name:e[0],position:e[1],department:e[2],phone:'0813'+String(Math.floor(rnd()*1e8)).padStart(8,'0'),email:e[4],join_date:addDays(T,-300-i*70),salary:e[3],status:'Aktif',supervisor:i?'Budi Santoso':'',address:'Yogyakarta',doc_url:''}));
  const att=[];employees.forEach(e=>{for(let d=0;d<7;d++){const late=rnd()<.15,ot=rnd()<.25?1+Math.floor(rnd()*2):0;att.push({employee_name:e.name,att_date:addDays(T,-d),shift:'Pagi',clock_in:late?'08:2'+Math.floor(rnd()*9):'07:5'+Math.floor(rnd()*9),clock_out:ot?'1'+(7+ot)+':05':'16:0'+Math.floor(rnd()*9),overtime_hours:ot,status:late?'Terlambat':'Hadir'})}});
  const hotel={name:'PUGUH-JOGJA Hotel',address:'Jl. Malioboro No. 99, Yogyakarta',phone:'0274-555-0199',email:'info@puguh-jogja.id',website:'www.puguh-jogja.id',tax_id:'01.234.567.8-543.000',checkin_time:'14:00',checkout_time:'12:00',target_revenue:200000000,pw_min_length:8,pw_expire_days:0,require_mfa:'Tidak',session_minutes:60};
  await PG.bulk('company',[hotel]);await PG.bulk('rooms',rooms);await PG.bulk('guests',guests);await PG.bulk('reservations',res);await PG.bulk('transactions',tx);await PG.bulk('employees',employees);await PG.bulk('attendance',att);
  await PG.bulk('rates',[{name:'Weekend Premium',room_type:'Standard',base_price:450000,adjust_pct:15,start_date:addDays(T,-30),end_date:addDays(T,60),min_occupancy:60,active:'Ya'},{name:'High Season Deluxe',room_type:'Deluxe',base_price:650000,adjust_pct:25,start_date:addDays(T,-30),end_date:addDays(T,60),min_occupancy:75,active:'Ya'},{name:'Promo Suite',room_type:'Suite',base_price:1250000,adjust_pct:-10,start_date:addDays(T,-30),end_date:addDays(T,60),min_occupancy:0,active:'Ya'}]);
  await PG.bulk('channels',[{name:'Traveloka',status:'Terhubung',markup_pct:10,commission_pct:15,allotment:6,last_sync:new Date().toISOString()},{name:'Booking.com',status:'Terhubung',markup_pct:12,commission_pct:15,allotment:6,last_sync:new Date().toISOString()},{name:'Agoda',status:'Terhubung',markup_pct:10,commission_pct:18,allotment:4,last_sync:new Date().toISOString()},{name:'Tiket.com',status:'Terputus',markup_pct:8,commission_pct:12,allotment:3}]);
  if(t0)await PG.bulk('housekeeping',[{room_number:t0.number,task:'Bersihkan kamar',assigned_to:'Dewi Lestari',status:'Menunggu',task_date:T,notes:''}]);
  await PG.bulk('leaves',[{employee_name:'Agus Prasetyo',leave_type:'Cuti Tahunan',start_date:addDays(T,5),end_date:addDays(T,7),reason:'Acara keluarga',status:'Menunggu'},{employee_name:'Siti Aminah',leave_type:'Sakit',start_date:addDays(T,-9),end_date:addDays(T,-8),reason:'Demam',status:'Disetujui'}]);
  await PG.bulk('kpis',[{employee_name:'Sri Wahyuni',goal:'Skor kepuasan tamu',target:90,actual:86,period:T.slice(0,7),review:''},{employee_name:'Rina Marlina',goal:'Akurasi kasir (%)',target:99,actual:98,period:T.slice(0,7),review:''},{employee_name:'Dewi Lestari',goal:'Kamar dibersihkan/hari',target:12,actual:13,period:T.slice(0,7),review:''}]);
  await PG.bulk('candidates',[{name:'Anindya Putri',position:'Resepsionis',phone:'081200000001',email:'anindya@mail.com',stage:'Wawancara',notes:'Jadwal wawancara Kamis'},{name:'Fajar Nugraha',position:'Housekeeping',phone:'081200000002',email:'fajar@mail.com',stage:'Melamar',notes:''}]);
  await PG.bulk('leads',[{name:'PT Mitra Wisata',phone:'081211110001',email:'',source:'Corporate',value:45000000,stage:'Penawaran',owner_name:'Budi Santoso',notes:'Paket gathering 30 kamar'},{name:'Komunitas Sepeda Jogja',phone:'081211110002',email:'',source:'Instagram',value:12000000,stage:'Baru',owner_name:'Sri Wahyuni',notes:''},{name:'Bu Ratna (Wedding)',phone:'081211110003',email:'',source:'WhatsApp',value:28000000,stage:'Dihubungi',owner_name:'Budi Santoso',notes:''},{name:'Universitas Nusantara',phone:'081211110004',email:'',source:'Referensi',value:60000000,stage:'Menang',owner_name:'Budi Santoso',notes:''}]);
  await PG.bulk('tickets',[{customer:'Ahmad Fauzi',channel:'WhatsApp',subject:'Minta late check-out',priority:'Sedang',status:'Baru',assigned_to:'Sri Wahyuni',notes:''},{customer:'Maya Anggraini',channel:'Telepon',subject:'AC kamar kurang dingin',priority:'Tinggi',status:'Diproses',assigned_to:'Joko Susilo',notes:''}]);
  await PG.bulk('roles',[{name:'supervisor',description:'Supervisor shift',menus:'dashboard,reservasi,kamar,tamu,crm'}]);
  if(!PG.live)await PG.bulk('profiles',PG.config.DEMO_USERS.map(u=>({email:u.email,name:u.name,role:u.role,unit:'',status:'Aktif',mfa:'Nonaktif'})));
    // ---- Member / loyalty (data contoh)
  const branches=[{name:'PUGUH-JOGJA Malioboro',code:'MLB',address:'Jl. Malioboro No. 99, Yogyakarta',phone:'0274-555-0199',active:'Ya'},{name:'PUGUH-JOGJA Prawirotaman',code:'PRW',address:'Jl. Prawirotaman No. 12, Yogyakarta',phone:'0274-555-0212',active:'Ya'},{name:'PUGUH-JOGJA Kaliurang',code:'KLR',address:'Jl. Kaliurang Km 14, Sleman',phone:'0274-555-0314',active:'Ya'}];
  const tiers=[{name:'Silver',sort_order:1,min_spend:0,point_multiplier:1,discount_pct:0,color:'#64748b',benefits:'Poin dasar, penawaran khusus member'},{name:'Gold',sort_order:2,min_spend:5000000,point_multiplier:1.5,discount_pct:5,color:'#b7791f',benefits:'Poin 1,5×, diskon 5%, late check-out'},{name:'VIP',sort_order:3,min_spend:15000000,point_multiplier:2,discount_pct:10,color:'#6d28d9',benefits:'Poin 2×, diskon 10%, upgrade kamar, sarapan gratis'}];
  const program={name:'PUGUH Rewards',earn_rate_rp:10000,welcome_bonus:50,birthday_bonus:100,membership_months:12,renew_fee:150000,reg_fee:0,card_prefix:'PJ'};
  const expOff=[-20,10,25,120,200,260,310,340],mem=[],ledger=[],dayDiff=(a,b)=>Math.round((new Date(a+'T00:00:00')-new Date(b+'T00:00:00'))/864e5);
  guests.slice(0,16).forEach((g,i)=>{
    const off=expOff[i%8],expiry=addDays(T,off),join=addDays(expiry,-365);
    const birth=i%6===0?(1985+i)+'-'+T.slice(5,7)+'-10':(1980+Math.floor(rnd()*20))+'-'+String(1+Math.floor(rnd()*12)).padStart(2,'0')+'-'+String(1+Math.floor(rnd()*27)).padStart(2,'0');
    let m={member_no:'PJ-'+String(i+1).padStart(5,'0'),name:g.name,phone:g.phone,email:g.email,birth_date:birth,tier:'Silver',points:0,lifetime_spend:0,status:off<0?'Kedaluwarsa':'Aktif',join_date:join,expiry_date:expiry,auto_renew:off>0&&i%3===0?'Ya':'Tidak',branch:i%4===0?pick(branches).name:'Semua Cabang',card_serial:1,card_status:'Aktif',notes:''};
    const push=(type,pts,spend,desc,ref,dayOff)=>{const row={member_no:m.member_no,type,points:pts,spend,description:desc,ref,branch:'',restored:true,created_at:new Date(addDays(T,dayOff)+'T10:00:00').toISOString()};const p=MB.applyLocal(m,row,tiers);row.balance_after=p.balance_after;m={...m,points:p.points,lifetime_spend:p.lifetime_spend,tier:p.tier};ledger.push(row)};
    const age=Math.max(10,dayDiff(T,join));
    push('Bonus',50,0,'Bonus pendaftaran','WELCOME-'+m.member_no,-Math.min(age,330));
    const n=2+Math.floor(rnd()*4);let when=-Math.min(age,300)+5;
    for(let k=0;k<n;k++){when=Math.min(-1,when+Math.floor(rnd()*60)+5);const spend=pick([450000,900000,1300000,2500000,3600000,5200000]);push('Earn',MB.calcPoints(spend,m,tiers,program),spend,pick(['Menginap kamar 20'+(1+k)+' (RSV'+(9000+i*10+k)+')','Belanja POS restoran','Spa & laundry']),'SEED-'+m.member_no+'-'+k,when)}
    if(m.points>=150&&i%2===0)push('Redeem',-100,0,'Tukar: Voucher Kopi Joss Rp25.000','RDM-SEED-'+i,-3);
    mem.push(m);
  });
  const rewards=[{name:'Voucher Kopi Joss Rp25.000',kind:'Voucher',points_cost:100,value:25000,valid_days:90,active:'Ya',branch:'Semua Cabang',description:'Berlaku di kafe'},{name:'Diskon Spa Rp100.000',kind:'Diskon',points_cost:300,value:100000,valid_days:60,active:'Ya',branch:'Semua Cabang',description:'Layanan spa'},{name:'Sarapan Gratis untuk 2',kind:'Gratis',points_cost:250,value:120000,valid_days:90,active:'Ya',branch:'Semua Cabang',description:'Restoran hotel'},{name:'Late Check-out (voucher)',kind:'Voucher',points_cost:400,value:150000,valid_days:120,active:'Ya',branch:'Semua Cabang',description:'Hingga pukul 15.00'},{name:'Diskon Menginap Rp500.000',kind:'Diskon',points_cost:1000,value:500000,valid_days:180,active:'Ya',branch:'Semua Cabang',description:'Berlaku semua tipe kamar'},{name:'Upgrade Kamar',kind:'Voucher',points_cost:1500,value:300000,valid_days:180,active:'Ya',branch:'Semua Cabang',description:'Sesuai ketersediaan'}];
  const vouchers=ledger.filter(l=>l.type==='Redeem').map((l,i)=>({code:'VCSEED'+(10+i),member_no:l.member_no,reward_name:'Voucher Kopi Joss Rp25.000',kind:'Voucher',value:25000,status:'Aktif',expiry_date:addDays(T,60),used_at:null,used_branch:''}));
  const promos=[{name:'Diskon Ulang Tahun',kind:'Ulang Tahun',tier:'Semua',discount_pct:15,bonus_multiplier:1,bonus_points:0,start_date:addDays(T,-365),end_date:addDays(T,365),active:'Ya',description:'Diskon 15% di bulan ulang tahun'},{name:'Flash Sale Member Gold',kind:'Flash Sale',tier:'Gold',discount_pct:10,bonus_multiplier:1,bonus_points:0,start_date:addDays(T,-2),end_date:addDays(T,14),active:'Ya',description:'Khusus tier Gold'},{name:'Cashback Poin 2×',kind:'Cashback Poin',tier:'Semua',discount_pct:0,bonus_multiplier:2,bonus_points:0,start_date:addDays(T,-1),end_date:addDays(T,30),active:'Ya',description:'Poin ganda semua member'}];
  await PG.bulk('branches',branches);await PG.bulk('member_tiers',tiers);await PG.bulk('member_program',[program]);await PG.bulk('members',mem);await PG.bulk('member_points',ledger);await PG.bulk('rewards',rewards);await PG.bulk('vouchers',vouchers);await PG.bulk('member_promos',promos);
  await PG.bulk('member_messages',[{member_no:'PJ-00002',name:mem[1].name,channel:'WhatsApp',subject:'Pengingat masa berlaku',body:'Halo, keanggotaan Anda hampir berakhir.',status:'Dibuka'},{member_no:'PJ-00003',name:mem[2].name,channel:'Email',subject:'Info poin',body:'Saldo poin Anda bertambah.',status:'Dibuka'}]);
  await PG.log('Data contoh','Pengaturan','Dibuat '+res.length+' reservasi, '+tx.length+' transaksi');
}
async function profilTab(c){
  await load('company');const s=D.company[0];
  c.innerHTML=`<div class="card"><div class="sh"><b>Profil Perusahaan</b></div>${s?`<div class="kv"><span>Nama</span><b>${esc(s.name)}</b><span>Alamat</span><div>${esc(s.address||'-')}</div><span>Kontak</span><div>${esc(s.phone||'-')} · ${esc(s.email||'-')}</div><span>Website</span><div>${esc(s.website||'-')}</div><span>NPWP</span><div>${esc(s.tax_id||'-')}</div><span>Check-in / out</span><div>${String(s.checkin_time||'').slice(0,5)} / ${String(s.checkout_time||'').slice(0,5)}</div><span>Target/bulan</span><div>${rp(s.target_revenue)}</div></div>`:'<p class="mut" style="margin-bottom:10px">Profil belum diisi.</p>'}<button class="btn" data-a="edit">${s?'Ubah profil':'Isi profil'}</button></div>`;
  c.onclick=()=>openForm('company',s||null,{save:async(r,old)=>old?PG.update('company',old.id,r):PG.insert('company',r)},()=>profilTab(c));
}
async function backupTab(c){
  c.innerHTML=`<div class="g2"><div class="card"><div class="sh"><b>Backup Data</b></div><p class="mut" style="margin-bottom:10px">Unduh seluruh data (JSON) untuk cadangan.</p><button class="btn" id="bk">⭳ Unduh Backup</button></div><div class="card"><div class="sh"><b>Restore Data</b></div><p class="mut" style="margin-bottom:10px">Pilih file backup. Data operasional saat ini akan diganti.</p><input type="file" accept=".json" id="rs" class="in"></div></div>`;
  $('#bk',c).onclick=async()=>{const out={app:'PUGUH-JOGJA',version:1,exported_at:new Date().toISOString(),data:{}};for(const t of PG.TABLES)try{out.data[t]=await PG.list(t)}catch(e){out.data[t]=[]}PG.download(new Blob([JSON.stringify(out)],{type:'application/json'}),'backup-puguh-jogja-'+today()+'.json');PG.log('Backup','Pengaturan','');toast('Backup diunduh')};
  $('#rs',c).onchange=async e=>{
    const f=e.target.files[0];if(!f)return;
    try{const j=JSON.parse(await f.text());if(j.app!=='PUGUH-JOGJA'||!j.data)throw new Error('File bukan backup PUGUH-JOGJA');if(!confirm('Restore akan mengganti data saat ini. Lanjutkan?'))return;
      for(const t of PG.TABLES){if(PG.live&&t==='profiles')continue;await PG.clear(t);await PG.bulk(t,(j.data[t]||[]).slice().reverse().map(x=>t==='member_points'?{...x,restored:true}:x),true)}
      toast('Restore selesai');setTimeout(()=>location.reload(),800)}catch(err){toast(err.message,'err')}
  };
}
async function dataTab(c){
  c.innerHTML=`<div class="g2"><div class="card"><div class="sh"><b>Tambah Data Contoh</b></div><p class="mut" style="margin-bottom:10px">Mengganti data operasional dengan data contoh (kamar, reservasi 6 bulan, karyawan, transaksi) agar semua fitur bisa dicoba.</p><button class="btn" id="sd">Isi Data Contoh</button></div><div class="card"><div class="sh"><b>Reset Data</b></div><p class="mut" style="margin-bottom:10px">Menghapus semua data operasional. Akun pengguna, peran, dan profil perusahaan dipertahankan.</p><button class="btn red" id="rd">Reset Data</button></div></div>`;
  $('#sd',c).onclick=async e=>{if(!confirm('Data operasional saat ini akan diganti dengan data contoh. Lanjutkan?'))return;e.target.disabled=true;e.target.textContent='Memproses…';try{await seedData();toast('Data contoh dibuat');location.hash='#/dashboard';render()}catch(er){toast(er.message,'err');e.target.disabled=false}};
  $('#rd',c).onclick=async()=>{if(prompt('Ketik RESET untuk menghapus semua data operasional:')!=='RESET')return;try{await resetOps();PG.log('Reset data','Pengaturan','');toast('Data direset');render()}catch(er){toast(er.message,'err')}};
}
VIEWS.pengaturan=async el=>{el.innerHTML=ptitle('Pengaturan Perusahaan','Profil, backup & restore, data contoh')+'<div id="sv"></div>';tabs($('#sv',el),[['pr','Profil Perusahaan',profilTab],['bk','Backup & Restore',backupTab],['dt','Data Contoh & Reset',dataTab]])};

/* ======================= SHELL & ROUTER ======================= */
function buildNav(){
  const a=allowedMenus(),items=MENUS.filter(m=>a.includes('*')||a.includes(m[0]));
  $('#nav').innerHTML=items.map(m=>`<a data-r="${m[0]}" class="${m[0]===route?'on':''}">${ic(m[2])}<span>${m[1]}</span></a>`).join('');
}
function shell(){
  const ini=(U.name||'?').split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
  $('#app').innerHTML=`<div class="frame"><div class="shell"><aside id="side"><div class="logo">${LOGO}<div><b>PUGUH</b><small>JOGJA HOTEL</small></div></div><nav id="nav"></nav><div class="me"><span class="av s">${esc(ini)}</span><div style="min-width:0;flex:1"><b>${esc(U.name)}</b><small>${esc(U.role)}</small></div><button class="ib" id="lo" title="Keluar" style="margin:0">${ic('out')}</button></div></aside>
  <main><div class="top"><button class="ib2 hb" id="hb">${ic('menu')}</button><span class="av">${esc(ini)}</span><div class="wl"><small>Selamat datang,</small><b>${esc(U.name)}</b></div><span class="sp"></span><label class="srch">${ic('search')}<input id="gs" placeholder="Cari tamu, reservasi, karyawan…"></label><button class="ib2" id="chat" title="Pelanggan">${ic('msg')}</button><button class="ib2" id="bell" title="Notifikasi">${ic('bell')}<span class="dot"></span></button></div><div id="view"></div></main></div></div>`;
  $('#lo').onclick=logout;
  $('#nav').onclick=e=>{const a=e.target.closest('[data-r]');if(a){location.hash='#/'+a.dataset.r;closeNav()}};
  $('#hb').onclick=()=>{$('#side').classList.add('open');$('#scrim').classList.add('show')};
  $('#chat').onclick=()=>{if(can('crm'))location.hash='#/crm';else toast('Menu Pelanggan tidak tersedia untuk peran Anda','err')};
  $('#bell').onclick=notif;
  $('#gs').onkeydown=e=>{if(e.key==='Enter'&&e.target.value.trim())gsearch(e.target.value.trim().toLowerCase())};
  $('#view').addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)location.hash='#/'+g.dataset.go});
}
const closeNav=()=>{const s=$('#side');if(s)s.classList.remove('open');$('#scrim').classList.remove('show')};
$('#scrim').onclick=closeNav;
async function render(){
  if(!U)return;
  route=location.hash.replace('#/','')||'dashboard';
  if(!VIEWS[route]||!can(route)){const a=allowedMenus();route=a.includes('*')?'dashboard':(a[0]||'dashboard')}
  buildNav();const el=$('#view');el.innerHTML='<div class="load">Memuat…</div>';
  try{await VIEWS[route](el)}catch(e){console.error(e);el.innerHTML=`<div class="card err">Terjadi kesalahan: ${esc(e.message||e)}</div>`}
  closeNav();window.scrollTo(0,0);
}
async function notif(){
  await load('reservations','rooms','leaves');const T=today();
  const a=D.reservations.filter(r=>r.status==='Dipesan'&&r.check_in===T),b=D.reservations.filter(r=>r.status==='Check-in'&&r.check_out===T),c2=D.rooms.filter(r=>r.status==='Perlu Dibersihkan'),l=D.leaves.filter(x=>x.status==='Menunggu');
  modal('Notifikasi',`<div class="hl"><span>Check-in hari ini</span><b>${a.length}</b></div><div class="hl"><span>Check-out hari ini</span><b>${b.length}</b></div><div class="hl"><span>Kamar perlu dibersihkan</span><b>${c2.length}</b></div><div class="hl"><span>Cuti menunggu persetujuan</span><b>${l.length}</b></div>`);
}
async function gsearch(q){
  await load('guests','reservations','employees','rooms');
  const has=(...v)=>v.some(x=>String(x||'').toLowerCase().includes(q));
  const R=D.reservations.filter(r=>has(r.code,r.guest_name,r.room_number)).slice(0,8),G=D.guests.filter(g=>has(g.name,g.phone,g.email)).slice(0,8),E=D.employees.filter(e=>has(e.name,e.position)).slice(0,8);
  const sec=(t,a,f)=>a.length?`<h4 style="margin:10px 0 4px">${t}</h4>${a.map(f).join('')}`:'';
  modal('Hasil pencarian: '+q,sec('Reservasi',R,r=>`<div class="hl"><span>${esc(r.code)} · ${esc(r.guest_name)} · Kamar ${esc(r.room_number)}</span>${badge(r.status)}</div>`)+sec('Tamu',G,g=>`<div class="hl"><span>${esc(g.name)}</span><small>${esc(g.phone||'')}</small></div>`)+sec('Karyawan',E,e=>`<div class="hl"><span>${esc(e.name)}</span><small>${esc(e.position||'')}</small></div>`)||'<div class="empty">Tidak ditemukan.</div>');
}
function armIdle(){clearTimeout(idleT);const m=Number((D.company&&D.company[0]&&D.company[0].session_minutes)||60);idleT=setTimeout(()=>{if(U){toast('Sesi berakhir karena tidak aktif','err');logout()}},m*6e4)}
['click','keydown','touchstart'].forEach(ev=>addEventListener(ev,()=>{if(U)armIdle()},{passive:true}));
async function logout(){clearTimeout(idleT);try{if(rtCh&&PG.live)PG.sb.removeChannel(rtCh)}catch(e){}rtCh=null;await PG.logout();U=null;loginView()}
async function start(){
  await load('roles','company');ROLES=D.roles||[];shell();armIdle();window.onhashchange=render;render();
  if(PG.live)try{if(rtCh)PG.sb.removeChannel(rtCh);rtCh=PG.sb.channel('rt').on('postgres_changes',{event:'*',schema:'public',table:'reservations'},()=>{if(['reservasi','dashboard'].includes(route)&&!$('.ov')&&!$('.pgo'))render()}).subscribe()}catch(e){}
}
function loginView(){
  const warn=(PG.config.SUPABASE_URL&&!window.supabase)?'<div class="err" style="text-align:center">⚠ Pustaka Supabase gagal dimuat (cek internet). Mode demo aktif — data TIDAK tersimpan ke server.</div>':'';
  $('#app').innerHTML=`<div class="lgn"><form class="card lgc" id="lf"><div class="logo" style="justify-content:center;padding:0">${LOGO}<div><b>PUGUH</b><small>JOGJA HOTEL</small></div></div><h3 style="text-align:center">Masuk ke akun Anda</h3>${warn}<label>Email<input class="in" id="em" type="email" required autocomplete="username"></label><label>Kata sandi<input class="in" id="pw" type="password" required autocomplete="current-password"></label><div class="err" id="le"></div><button class="btn wide">Masuk</button>${PG.live?'<button type="button" class="btn ghost wide" id="fp">Lupa kata sandi</button><p class="hint">Mode LIVE · Supabase</p>':`<p class="hint">Mode DEMO — data tersimpan di browser.<br>Klik untuk mengisi akun:</p><div class="demo">${PG.config.DEMO_USERS.map(u=>`<button type="button" data-u="${u.email}|${u.password}">${u.role}</button>`).join('')}</div>`}</form></div>`;
  $('#lf').onsubmit=async e=>{e.preventDefault();const b=$('#lf .btn');b.disabled=true;try{U=await PG.login($('#em').value,$('#pw').value);await start()}catch(er){$('#le').textContent=er.message||'Gagal masuk';b.disabled=false}};
  $('#lf').onclick=async e=>{
    const d=e.target.closest('[data-u]');if(d){const[a,p]=d.dataset.u.split('|');$('#em').value=a;$('#pw').value=p}
    if(e.target.id==='fp'){const em=$('#em').value;if(!em)return $('#le').textContent='Isi email dahulu';const{error}=await PG.sb.auth.resetPasswordForEmail(em,{redirectTo:location.href.split('#')[0]});$('#le').textContent=error?error.message:'Tautan reset dikirim ke email Anda.'}
  };
}
(async()=>{try{U=await PG.restore()}catch(e){U=null}U?start():loginView()})();
</script>
</body>
</html>
