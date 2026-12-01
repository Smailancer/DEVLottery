/* DEV Lottery v3 shared core: verified 35-country dataset, SVG World Map, i18n, theme, chrome & PNG generators */
window.DL=(()=>{
/* [iso, flag, en, ar, earn, noteEn, noteAr, hours($20), visa, births, blocked, baliVisa, usVisa, flightUsd, lon, lat] */
const RAW=[
["USA","🇺🇸","United States","الولايات المتحدة",100,"Direct Stripe","Stripe مباشر",0.47,179,3654449,0,"voa","home",850,-98,39],
["GBR","🇬🇧","United Kingdom","المملكة المتحدة",100,"Direct Stripe","Stripe مباشر",0.76,183,683910,0,"voa","esta",720,-2,54],
["CAN","🇨🇦","Canada","كندا",100,"Direct Stripe","Stripe مباشر",0.74,182,361079,0,"voa","exempt",820,-106,56],
["NLD","🇳🇱","Netherlands","هولندا",100,"Direct Stripe","Stripe مباشر",0.61,185,171524,0,"voa","esta",680,5,52.2],
["DEU","🇩🇪","Germany","ألمانيا",100,"Direct Stripe","Stripe مباشر",0.69,185,717268,0,"voa","esta",680,10.5,51],
["FRA","🇫🇷","France","فرنسا",100,"Direct Stripe","Stripe مباشر",0.85,185,635995,0,"voa","esta",690,2,46.5],
["CHE","🇨🇭","Switzerland","سويسرا",100,"Direct Stripe","Stripe مباشر",0.38,185,82864,0,"voa","esta",700,8.2,46.8],
["JPN","🇯🇵","Japan","اليابان",100,"Direct Stripe","Stripe مباشر",1.08,187,750570,0,"voa","esta",380,138,36],
["SGP","🇸🇬","Singapore","سنغافورة",100,"Direct Stripe","Stripe مباشر",0.51,192,48802,0,"free","esta",120,103.8,1.3],
["ARE","🇦🇪","UAE","الإمارات",100,"Direct Stripe","Stripe مباشر",0.81,187,108273,0,"voa","visa",460,54.5,24.3],
["POL","🇵🇱","Poland","بولندا",100,"Direct Stripe","Stripe مباشر",1.63,183,309612,0,"voa","esta",690,19.5,52],
["MEX","🇲🇽","Mexico","المكسيك",100,"Direct Stripe","Stripe مباشر",3.02,156,2023623,0,"voa","visa",950,-102,23],
["BRA","🇧🇷","Brazil","البرازيل",100,"Direct Stripe","Stripe مباشر",3.94,168,2572100,0,"voa","visa",1050,-51,-14],
["SAU","🇸🇦","Saudi Arabia","السعودية",30,"Paddle (PayPal not yet verified)","Paddle (PayPal لم يُتحقق منه بعد)",1.15,87,560224,0,"voa","visa",520,45,24],
["CHN","🇨🇳","China","الصين",30,"No Stripe (mainland) · Paddle (PayPal not yet verified)","بلا Stripe (البر الرئيسي) · Paddle (PayPal لم يُتحقق منه بعد)",2.92,82,8822056,0,"voa","visa",340,104,35],
["IND","🇮🇳","India","الهند",75,"Stripe Invite-Only (Preview)","Stripe بالدعوة فقط (Preview)",15.04,56,23186978,0,"voa","visa",290,79,22],
["NGA","🇳🇬","Nigeria","نيجيريا",75,"Stripe via Paystack","Stripe عبر Paystack",32.47,44,7560407,0,"visa","visa",920,8,9.5],
["KEN","🇰🇪","Kenya","كينيا",75,"Stripe via Paystack","Stripe عبر Paystack",18.87,69,1521907,0,"voa","visa",740,38,0.5],
["IDN","🇮🇩","Indonesia","إندونيسيا",75,"Stripe Invite-Only (Preview)","Stripe بالدعوة فقط (Preview)",8.11,70,4468312,0,"home","visa",90,114,-4],
["PHL","🇵🇭","Philippines","الفلبين",30,"Paddle (PayPal not yet verified)","Paddle (PayPal لم يُتحقق منه بعد)",8.56,65,1841191,0,"free","visa",210,122,13],
["TUR","🇹🇷","Turkey","تركيا",30,"No Stripe/PayPal · Paddle only","بلا Stripe/PayPal · Paddle فقط",2.55,113,1060605,0,"voa","visa",620,35,39],
["UKR","🇺🇦","Ukraine","أوكرانيا",30,"No Stripe · Paddle/Payoneer","بلا Stripe · Paddle/Payoneer",7.54,142,206937,0,"voa","visa",760,31,49],
["PAK","🇵🇰","Pakistan","باكستان",30,"Paddle only","Paddle فقط",27.68,31,6887798,0,"visa","visa",440,69,30],
["BGD","🇧🇩","Bangladesh","بنغلاديش",30,"Paddle only","Paddle فقط",14.62,36,3469124,0,"visa","visa",340,90,24],
["EGY","🇪🇬","Egypt","مصر",60,"PayPal receives","PayPal يستقبل",12.74,49,2437410,0,"voa","visa",610,30,27],
["ETH","🇪🇹","Ethiopia","إثيوبيا",30,"Paddle only","Paddle فقط",43.47,42,4155828,0,"visa","visa",760,40,9],
["MAR","🇲🇦","Morocco","المغرب",60,"PayPal receive & withdraw","PayPal يستقبل ويسحب",9.52,71,624620,0,"voa","visa",740,-7,32],
["TUN","🇹🇳","Tunisia","تونس",60,"PayPal (US bank withdraw only)","PayPal (سحب لبنك أمريكي فقط)",9.66,66,164145,0,"voa","visa",730,9.5,34],
["DZA","🇩🇿","Algeria","الجزائر",30,"No PayPal receive · Paddle only","PayPal لا يستقبل · Paddle فقط",12.55,55,881823,0,"visa","visa",760,3,28],
["ARG","🇦🇷","Argentina","الأرجنتين",30,"Paddle only","Paddle فقط",2.97,168,506609,0,"voa","visa",1100,-64,-34],
["LBN","🇱🇧","Lebanon","لبنان",30,"No Stripe/PayPal · Paddle only","بلا Stripe/PayPal · Paddle فقط",11.66,43,92653,0,"visa","visa",640,35.8,33.9],
["RUS","🇷🇺","Russia","روسيا",0,"Sanctions block Stripe, PayPal & Paddle","العقوبات تغلق Stripe وPayPal وPaddle",2.60,113,1270354,1,"voa","visa",640,95,61],
["IRN","🇮🇷","Iran","إيران",0,"Sanctions block global rails","العقوبات تغلق كل الطرق",13.88,38,1151057,1,"visa","visa",650,53,32],
["VEN","🇻🇪","Venezuela","فنزويلا",0,"No reliable payout rail","لا طريقة دفع مؤكدة",12.58,116,432648,0,"voa","visa",1150,-66,8],
["SYR","🇸🇾","Syria","سوريا",0,"Sanctions & platform bans","العقوبات وقوائم المنصات",71.00,26,571460,1,"visa","visa",720,38.5,35]
];

const WORLD=132405927,W={earn:.4,buy:.4,move:.2},V_MIN=23,V_MAX=192,H_MIN=0.38,H_MAX=71;
const lmin=Math.log1p(H_MIN),lmax=Math.log1p(H_MAX),cl=x=>Math.max(0,Math.min(1,x));
const TIERS=[
  {k:"easy",en:"Easy",ar:"سهل",min:75,color:"#F2C230",fg:"#111111",mult:1.0},
  {k:"normal",en:"Normal",ar:"عادي",min:50,color:"#FBF9F3",fg:"#111111",mult:1.5},
  {k:"hard",en:"Hard",ar:"صعب",min:25,color:"#2B2924",fg:"#F0EDE5",mult:2.5},
  {k:"nightmare",en:"Nightmare",ar:"كابوس",min:0,color:"#C8201A",fg:"#FFFFFF",mult:4.0}
];

const C=RAW.map(([iso,flag,en,ar,earn,noteEn,noteAr,hours,visa,births,blocked,baliVisa,usVisa,flightUsd,lon,lat])=>({
  iso,flag,en,ar,earn,noteEn,noteAr,hours,visa,births,blocked:!!blocked,baliVisa,usVisa,flightUsd,lon,lat
}));
const totalBirths=C.reduce((s,c)=>s+c.births,0);
for(const c of C){
  const buy=100*(1-cl((Math.log1p(c.hours)-lmin)/(lmax-lmin)));
  const move=100*cl((c.visa-V_MIN)/(V_MAX-V_MIN));
  c.score=Math.round(W.earn*c.earn+W.buy*buy+W.move*move);
  const t=TIERS.find(t=>c.score>=t.min);
  c.tierKey=t.k;c.tierEn=t.en;c.tierAr=t.ar;c.tierRank=TIERS.indexOf(t);c.tierColor=t.color;c.mult=t.mult;
  c.share=c.births/WORLD*100;
  c.sampleShare=c.births/totalBirths*100;
}
const by=Object.fromEntries(C.map(c=>[c.iso,c]));
const ALT_HUBS=["ARE","SGP","POL","JPN","MEX","BRA"];

const API_BASE=(location.protocol==="http:"||location.protocol==="https:")?"/api":"";
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const qs=new URLSearchParams(location.search);

let lang=qs.get("lang");
if(lang!=="ar"&&lang!=="en"){try{lang=localStorage.getItem("devlottery-lang")}catch{}}
if(lang!=="ar"&&lang!=="en")lang=(navigator.language||"").toLowerCase().startsWith("ar")?"ar":"en";

let home="";
try{const h=localStorage.getItem("devlottery-home");if(h&&by[h])home=h}catch{}

const $=id=>document.getElementById(id);
const nf=n=>n.toLocaleString("en-US");
const pct=x=>x.toFixed(x<1?2:1)+"%";
const esc=s=>String(s||"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[m]));
const cname=c=>lang==="ar"?c.ar:c.en;
const ctier=c=>lang==="ar"?c.tierAr:c.tierEn;
const cnote=c=>lang==="ar"?c.noteAr:c.noteEn;
const fh=h=>lang==="ar"?(h<1?Math.round(h*60)+" دقيقة":h.toFixed(1)+" ساعة"):(h<1?Math.round(h*60)+"m":h.toFixed(1)+"h");
const fdays=d=>lang==="ar"?(d>=22?(d/22).toFixed(1)+" شهر عمل":Math.max(1,Math.round(d))+" يوم عمل"):(d>=22?(d/22).toFixed(1)+" work mos":Math.max(1,Math.round(d))+" work days");
const birthsTxt=n=>lang==="ar"?(n===1?"ولادة واحدة":n===2?"ولادتين":n<=10?n+" ولادات":n+" ولادة"):(n===1?"1 respawn":n+" respawns");
const pickBirth=()=>{let r=Math.random()*totalBirths;for(const c of C){r-=c.births;if(r<=0)return c}return C[C.length-1]};
const pageUrl=(path,params)=>{
  const isFile=location.protocol==="file:";
  const target=isFile?(path==="/"?"index.html":path.slice(1)+".html"):path;
  const q=new URLSearchParams(params||{});
  const s=q.toString();
  return target+(s?"?"+s:"");
};

/* Theme */
const root=document.documentElement;
function currentTheme(){return root.dataset.theme||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light")}
function applyTheme(t){root.dataset.theme=t;const b=$("themeBtn");if(b)b.textContent=t==="dark"?"☀":"☾"}
try{const sv=localStorage.getItem("devlottery-theme");if(sv==="light"||sv==="dark")root.dataset.theme=sv}catch{}

/* Equirectangular World Map Engine (accurate simplified landmasses in lon/lat) */
const LAND_POLYS=[
  // North America
  [[-166,65],[-150,70],[-125,70],[-95,69],[-78,63],[-60,55],[-55,47],[-67,44],[-75,35],[-81,25],[-83,30],[-97,26],[-96,19],[-88,16],[-83,10],[-78,8],[-84,10],[-92,15],[-105,20],[-112,28],[-117,32],[-124,40],[-125,49],[-138,58],[-162,60]],
  // Greenland
  [[-52,60],[-42,60],[-20,70],[-25,78],[-56,77],[-60,68]],
  // South America
  [[-78,9],[-70,12],[-60,8],[-50,2],[-35,-6],[-38,-18],[-48,-26],[-56,-36],[-65,-43],[-68,-54],[-74,-52],[-73,-40],[-71,-20],[-81,-5],[-79,4]],
  // Europe (mainland)
  [[-9,37],[-9,43],[-2,43],[-4,48],[2,51],[8,54],[12,56],[10,59],[18,69],[30,70],[42,66],[42,50],[38,45],[29,41],[24,38],[16,38],[12,44],[5,43],[-5,36]],
  // UK & Ireland
  [[-6,50],[1,51],[0,55],[-3,58],[-6,57],[-5,53]],
  // Africa
  [[-17,15],[-13,28],[-6,36],[10,37],[12,33],[25,32],[32,31],[39,21],[43,12],[51,12],[41,-2],[40,-15],[34,-26],[26,-34],[18,-34],[14,-22],[12,-6],[9,4],[-8,5]],
  // Madagascar
  [[44,-25],[47,-25],[50,-14],[48,-12],[44,-18]],
  // Asia + Middle East + Russia
  [[27,41],[35,37],[35,31],[39,21],[44,13],[53,16],[59,22],[56,26],[49,29],[56,27],[66,25],[72,21],[77,8],[81,16],[88,22],[95,16],[100,14],[103,2],[105,10],[109,13],[108,21],[116,23],[122,31],[120,37],[126,38],[129,35],[131,42],[141,53],[155,60],[168,66],[175,67],[140,73],[105,76],[72,72],[58,69],[42,66],[42,50],[38,45]],
  // Japan
  [[130,31],[136,34],[141,38],[145,44],[141,45],[139,39],[132,34]],
  // Indonesia / Philippines / SEA Islands
  [[96,5],[105,-6],[119,-8],[121,-6],[106,-3],[98,2]],
  [[110,1],[118,5],[118,-3],[110,-3]],
  [[120,18],[124,14],[126,7],[122,7],[120,14]],
  // Australia
  [[114,-22],[122,-17],[131,-12],[136,-12],[142,-11],[149,-20],[153,-28],[150,-37],[140,-38],[132,-32],[122,-34],[115,-34],[113,-26]],
  // New Zealand
  [[167,-46],[174,-41],[178,-37],[174,-35],[172,-41],[166,-45]]
];
function proj(lon,lat){
  return [+( (lon+180)/360*1000 ).toFixed(1), +( (78-lat)/136*460 ).toFixed(1)];
}
const LAND_PATHS=LAND_POLYS.map(poly=>"M"+poly.map(([lo,la])=>proj(lo,la).join(",")).join("L")+"Z");

function renderWorldMap(container, opts){
  const {activeIso,compareIso,arcIsos,onSelect}=opts||{};
  let grid="";
  for(const la of [60,30,0,-30]){const y=proj(0,la)[1];grid+='<line class="map-grid" x1="0" y1="'+y+'" x2="1000" y2="'+y+'"/>'}
  for(const lo of [-120,-60,0,60,120]){const x=proj(lo,0)[0];grid+='<line class="map-grid" x1="'+x+'" y1="0" x2="'+x+'" y2="460"/>'}
  const lands=LAND_PATHS.map(d=>'<path class="map-land" d="'+d+'"/>').join("");

  let arcs="";
  const a=by[activeIso];
  const drawArc=(from,to,cls)=>{
    if(!from||!to||from===to)return;
    const [x1,y1]=proj(from.lon,from.lat),[x2,y2]=proj(to.lon,to.lat);
    const dx=x2-x1,dy=y2-y1,dist=Math.hypot(dx,dy);
    const mx=(x1+x2)/2,my=Math.max(18,(y1+y2)/2-Math.min(115,dist*0.28));
    arcs+='<path class="map-arc '+(cls||"")+'" d="M'+x1+','+y1+' Q'+mx.toFixed(1)+','+my.toFixed(1)+' '+x2+','+y2+'"/>';
  };
  if(Array.isArray(arcIsos)){
    for(const iso of arcIsos)drawArc(a,by[iso],"alt");
  }
  if(compareIso&&by[compareIso])drawArc(a,by[compareIso],"");

  const pins=C.map(c=>{
    const [x,y]=proj(c.lon,c.lat);
    const isAct=c.iso===activeIso,isCmp=c.iso===compareIso;
    const r=isAct?7.5:(isCmp?6.5:5.2);
    return '<g class="pin'+(isAct?" active":"")+'" data-iso="'+c.iso+'" tabindex="0" role="button" aria-label="'+esc(cname(c))+' '+c.score+'/100">'
      +'<circle class="pulse" cx="'+x+'" cy="'+y+'" r="8"/>'
      +'<circle class="core" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c.tierColor+'"/>'
      +'</g>';
  }).join("");

  container.innerHTML='<svg viewBox="0 0 1000 460" role="img" aria-label="World Spawn Difficulty Map">'
    +grid+lands+arcs+pins+'</svg><div class="map-tip" hidden></div>';

  const tip=container.querySelector(".map-tip");
  const svg=container.querySelector("svg");
  const showTip=(g)=>{
    const c=by[g.dataset.iso];if(!c)return;
    const [x,y]=proj(c.lon,c.lat);
    tip.textContent=c.flag+" "+cname(c)+" · "+c.score+"/100 ("+ctier(c)+")";
    tip.style.left=(x/10)+"%";tip.style.top=(y/4.6)+"%";tip.hidden=false;
  };
  svg.addEventListener("pointerover",e=>{const g=e.target.closest(".pin");if(g)showTip(g)});
  svg.addEventListener("pointerout",e=>{if(e.target.closest(".pin"))tip.hidden=true});
  svg.addEventListener("click",e=>{const g=e.target.closest(".pin");if(g&&onSelect)onSelect(g.dataset.iso)});
  svg.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){const g=e.target.closest(".pin");if(g&&onSelect){e.preventDefault();onSelect(g.dataset.iso)}}});
}

/* Shared Navigation, Ticker & Footer Chrome */
function mountChrome(activePage, onLangChange){
  const isAr=lang==="ar";
  root.lang=lang;root.dir=isAr?"rtl":"ltr";
  const navEl=$("appNav");
  if(navEl){
    const tabs=[
      ["home",pageUrl("/"),isAr?"الخريطة واليانصيب":"Map & Lottery"],
      ["escape",pageUrl("/escape"),isAr?"مخطّط الخروج والرادار":"Escape & Radar"],
      ["ships",pageUrl("/ships"),isAr?"ساحة البنائين":"Hard Mode Ships"]
    ];
    navEl.innerHTML='<nav aria-label="'+(isAr?"الأقسام":"Navigation")+'"><div class="wrap">'
      +'<div class="nav-head">'
      +'<a class="logo" href="'+pageUrl("/")+'"><img class="on-light" src="assets/logo.svg" alt="DEV Lottery" width="150" height="44"><img class="on-dark" src="assets/logo-on-dark.svg" alt="DEV Lottery" width="150" height="44"></a>'
      +'<div class="nav-tools">'
      +'<button type="button" class="mini-btn" id="langBtn">'+(isAr?"EN":"عربي")+'</button>'
      +'<button type="button" class="mini-btn" id="themeBtn">'+(currentTheme()==="dark"?"☀":"☾")+'</button>'
      +'</div></div>'
      +'<div class="links">'+tabs.map(([k,href,lbl])=>'<a href="'+href+'"'+(k===activePage?' aria-current="page"':'')+'>'+lbl+'</a>').join("")+'</div>'
      +'</div></nav>';
    $("langBtn").addEventListener("click",()=>{
      lang=lang==="ar"?"en":"ar";
      try{localStorage.setItem("devlottery-lang",lang)}catch{}
      mountChrome(activePage,onLangChange);
      if(onLangChange)onLangChange();
    });
    $("themeBtn").addEventListener("click",()=>{
      const next=currentTheme()==="dark"?"light":"dark";
      applyTheme(next);
      try{localStorage.setItem("devlottery-theme",next)}catch{}
    });
  }

  const tkHost=$("appTicker");
  if(tkHost){
    const items=[...C].sort((a,b)=>b.births-a.births).map(c=>'<button type="button" class="tk-item" data-iso="'+c.iso+'"><b>'+c.flag+' '+cname(c)+'</b><span class="sep">·</span><span class="num">'+nf(c.births)+'</span><span class="sep">·</span><span class="num pc">'+pct(c.share)+'</span></button>').join("");
    tkHost.innerHTML='<div class="ticker" aria-label="'+(isAr?"مواليد العالم 2024":"World live births 2024")+'"><div class="tk-pin">'+(isAr?"مواليد العالم 2024:":"WORLD BIRTHS 2024:")+' <span class="num">'+nf(WORLD)+'</span></div><div class="tk-view"><div class="tk-track" id="tkTrack">'+items.repeat(2)+'</div></div></div>';
    initTickerScroll(tkHost.querySelector(".ticker"),$("tkTrack"));
  }

  const ftEl=$("appFooter");
  if(ftEl){
    ftEl.innerHTML='<footer class="band"><div class="wrap note">'
      +'<p style="margin:0 0 6px">'+(isAr?'DEV Lottery v3 · كل رقم له مصدر · تحية لكل من يبني من المستوى الصعب 🫡 · ':'DEV Lottery v3 · Every number has a source · Respect to everyone shipping on Hard Mode 🫡 · ')+'<a href="https://github.com/Smailancer/DEVLottery">'+(isAr?'الكود على GitHub':'Code on GitHub')+'</a></p>'
      +'<p style="margin:0">'+(isAr?'لا علاقة لهذا الموقع ببرنامج تأشيرة التنوع الأمريكي (DV Lottery)، ولا يقدّم أي خدمة تأشيرات.':'Not affiliated with the U.S. Diversity Visa (DV) program. This site offers no visa services.')+'</p>'
      +'</div></footer>';
  }
}

let tkRaf=0;
function initTickerScroll(box,tr){
  if(tkRaf)cancelAnimationFrame(tkRaf);
  let off=0,half=0,drag=false,sx=0,so=0,moved=false,last=performance.now();
  const rtl=()=>document.documentElement.dir==="rtl";
  const measure=()=>{half=tr.scrollWidth/2};
  const wrapOff=()=>{if(half>0)off=((off%half)+half)%half};
  const apply=()=>{tr.style.transform="translateX("+(rtl()?off:-off)+"px)"};
  const step=t=>{const dt=Math.min(64,t-last);last=t;if(!drag&&!still&&!box.matches(":hover"))off+=dt*0.042;wrapOff();apply();tkRaf=requestAnimationFrame(step)};
  box.addEventListener("pointerdown",e=>{drag=true;moved=false;sx=e.clientX;so=off;box.classList.add("dragging")});
  window.addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-sx;if(Math.abs(dx)>5)moved=true;off=so+(rtl()?dx:-dx);wrapOff();apply()});
  const end=()=>{drag=false;box.classList.remove("dragging")};
  window.addEventListener("pointerup",end);window.addEventListener("pointercancel",end);
  box.addEventListener("click",e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
  if(window.ResizeObserver)new ResizeObserver(measure).observe(tr);
  measure();tkRaf=requestAnimationFrame(step);
}

/* Shared Simulator Step Evaluation */
function stepEval(stepIdx,c){
  const isAr=lang==="ar";
  if(stepIdx===0){
    const h80=c.hours*4,moPct=Math.round(h80/160*100);
    const cls=h80<=6?"q-ok":(h80<=30?"q-warn":"q-fail");
    const badge=isAr?(h80<=6?"تافهة":h80<=30?"مكلفة":"مرهقة جداً"):(h80<=6?"TRIVIAL":h80<=30?"PRICEY":"BRUTAL");
    const txt=isAr?fh(h80)+" عمل شهرياً ("+moPct+"% من شهر عمل كامل) قبل ربح 1$.":fh(h80)+"/mo ("+moPct+"% of a full-time month) before earning $1.";
    return {cls,badge,txt};
  }
  if(stepIdx===1){
    if(c.earn===100)return {cls:"q-ok",badge:isAr?"مباشر":"DIRECT",txt:isAr?"حساب Stripe مباشر في بلدك (stripe.com/global).":"Direct Stripe account in your country (stripe.com/global)."};
    if(c.earn===75)return {cls:"q-warn",badge:isAr?"وصول مقيّد":"RESTRICTED",txt:isAr?cnote(c)+" — قيود تحويل عملة أو دعوات خاصة للشركات.":"Invite-only or local gateway ("+cnote(c)+") with FX friction."};
    if(c.earn===60)return {cls:"q-warn",badge:isAr?"التفاف مطلوب":"WORKAROUND",txt:isAr?"لا يوجد Stripe. تعتمد على "+cnote(c)+" أو Stripe Atlas (500$).":"No Stripe. Rely on "+cnote(c)+" or Stripe Atlas ($500)."};
    if(c.earn===30)return {cls:"q-fail",badge:isAr?"Stripe محظور":"STRIPE BLOCKED",txt:isAr?"تحتاج Paddle فقط أو شركة أمريكية عبر Stripe Atlas (500$ ثم 100$/سنة).":"Paddle only, or a US company via Stripe Atlas ($500, then $100/yr)."};
    return {cls:"q-fail",badge:isAr?"محظور كلياً":"FULLY BLOCKED",txt:isAr?"العقوبات تغلق بوابات الدفع العالمية بالكامل.":"Sanctions block Stripe, PayPal & global payment rails."};
  }
  if(stepIdx===2){
    const days=(c.flightUsd/20)*c.hours/8;
    if(c.baliVisa==="home")return {cls:"q-ok",badge:isAr?"أنت في إندونيسيا!":"ALREADY HOME",txt:isAr?"تقدير: رحلة داخلية (~90$) تعادل "+fdays(days)+" بلا تأشيرة.":"Estimate: domestic flight (~$90) = "+fdays(days)+". No visa needed."};
    if(c.baliVisa==="free"||c.baliVisa==="voa"){
      const cls=days<=10?"q-ok":"q-warn";
      return {cls,badge:isAr?(c.baliVisa==="free"?"دخول حر":"تأشيرة عند الوصول"):(c.baliVisa==="free"?"VISA-FREE":"VISA ON ARRIVAL"),txt:isAr?"تقدير: تذكرة (~"+c.flightUsd+"$) = "+fdays(days)+". دخول من المطار.":"Estimate: flight (~$"+c.flightUsd+") = "+fdays(days)+". Entry at the airport."};
    }
    return {cls:"q-fail",badge:isAr?"تأشيرة سفارة":"VISA REQUIRED",txt:isAr?"تقدير: ملف سفارة + كشف حساب + تذكرة (~"+c.flightUsd+"$) = "+fdays(days)+".":"Estimate: embassy paperwork + bank proof + flight (~$"+c.flightUsd+") = "+fdays(days)+"."};
  }
  if(c.usVisa==="home")return {cls:"q-ok",badge:isAr?"رحلة داخلية":"DOMESTIC",txt:isAr?"لا حاجة لأي تأشيرة لحضور YC أو مؤتمرات سان فرانسيسكو.":"No visa needed for YC or San Francisco tech events."};
  if(c.usVisa==="exempt")return {cls:"q-ok",badge:isAr?"معفى":"VISA-EXEMPT",txt:isAr?"لا تأشيرة ولا ESTA.":"No visa, no ESTA needed."};
  if(c.usVisa==="esta")return {cls:"q-ok",badge:"ESTA",txt:isAr?"تصريح إلكتروني أونلاين بـ 40.62$ (منذ أكتوبر 2026)، بلا سفارة.":"Online ESTA, $40.62 (since Oct 2026). No embassy visit."};
  return {cls:"q-fail",badge:isAr?"انتظار السفارة":"EMBASSY QUEUE",txt:isAr?"تأشيرة B1/B2 برسوم 185$ غير مستردة + أشهر انتظار ومخاطر رفض.":"US B1/B2 visa ($185 non-refundable) + months wait & refusal risk."};
}

function dlBlob(blob,name){if(!blob)return;const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
function setHome(iso){home=by[iso]?iso:"";try{localStorage.setItem("devlottery-home",home)}catch{}}
function getHome(){return home}
function getLang(){return lang}
function sortedOptions(){return [...C].sort((a,b)=>cname(a).localeCompare(cname(b),lang)).map(c=>'<option value="'+c.iso+'">'+c.flag+' '+cname(c)+'</option>').join("")}

return {RAW,C,by,WORLD,TIERS,ALT_HUBS,totalBirths,API_BASE,still,qs,$,nf,pct,esc,cname,ctier,cnote,fh,fdays,birthsTxt,pickBirth,pageUrl,getLang,getHome,setHome,sortedOptions,renderWorldMap,mountChrome,stepEval,dlBlob};
})();
