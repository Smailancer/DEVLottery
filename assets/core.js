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
  {k:"easy",en:"Easy",ar:"سهل",min:75,color:"#F2C230",accent:"#F2C230",fg:"#111111"},
  {k:"normal",en:"Normal",ar:"عادي",min:50,color:"#FBF9F3",accent:"#2E6F95",fg:"#111111"},
  {k:"hard",en:"Hard",ar:"صعب",min:25,color:"#D95D14",accent:"#D95D14",fg:"#FFFFFF"},
  {k:"nightmare",en:"Nightmare",ar:"كابوس",min:0,color:"#C8201A",accent:"#C8201A",fg:"#FFFFFF"}
];

const C=RAW.map(([iso,flag,en,ar,earn,noteEn,noteAr,hours,visa,births,blocked,baliVisa,usVisa,flightUsd,lon,lat])=>({
  iso,flag,en,ar,earn,noteEn,noteAr,hours,visa,births,blocked:!!blocked,baliVisa,usVisa,flightUsd,lon,lat
}));
const totalBirths=C.reduce((s,c)=>s+c.births,0);
for(const c of C){
  const buy=100*(1-cl((Math.log1p(c.hours)-lmin)/(lmax-lmin)));
  const move=100*cl((c.visa-V_MIN)/(V_MAX-V_MIN));
  c.buyScore=Math.round(buy);
  c.score=Math.round(W.earn*c.earn+W.buy*buy+W.move*move);
  const t=TIERS.find(t=>c.score>=t.min);
  c.tierKey=t.k;c.tierEn=t.en;c.tierAr=t.ar;c.tierRank=TIERS.indexOf(t);c.tierColor=t.color;c.tierAccent=t.accent;
  c.share=c.births/WORLD*100;
  c.sampleShare=c.births/totalBirths*100;
}
const by=Object.fromEntries(C.map(c=>[c.iso,c]));
const ALT_HUBS=["ARE","SGP","POL","JPN","MEX","BRA"];

const API_BASE=(location.protocol==="http:"||location.protocol==="https:")?"/api":"";
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const qs=new URLSearchParams(location.search);

/* Languages. ar is written inline in the code; fr/es/ru/fa come from dictionaries
   (assets/i18n-<lang>.js, loaded by assets/lang.js); en is the source text. */
const LANGS=window.DL_LANGS;
const RTL=new Set(["ar","fa"]);
let lang=window.DL_LANG||"en";
if(lang!=="en"&&lang!=="ar"&&!(window.DL_I18N&&window.DL_I18N[lang]))lang="en";
const ISO2_CACHE={};
const iso2=c=>ISO2_CACHE[c.iso]||(ISO2_CACHE[c.iso]=[...(c.flag||"")].map(ch=>String.fromCharCode(ch.codePointAt(0)-0x1F1E6+65)).join(""));
const regionNames={};
const NAME_ISO={};
function countryName(c){
  if(lang==="en"||lang==="ar")return lang==="ar"?c.ar:c.en;
  const own=window.DL_I18N_NAMES&&window.DL_I18N_NAMES[lang]&&window.DL_I18N_NAMES[lang][c.iso];
  let n=own;
  if(!n){try{const dn=regionNames[lang]||(regionNames[lang]=new Intl.DisplayNames([lang],{type:"region"}));n=dn.of(iso2(c))||c.en}catch{n=c.en}}
  NAME_ISO[n]=c.iso;return n;
}
// "{0:in}" / "{0:from}" give the grammatical form of a country name ("aux États-Unis", "в Алжире").
// "_" stands for the country name; Hindi and Chinese place the word after or around it.
const FORM_DEFAULT={en:["in _","from _"],fr:["en _","de _"],es:["en _","de _"],ru:["в стране _","из страны _"],fa:["در _","از _"],pt:["em _","de _"],zh:["在_","来自_"],hi:["_ में","_ से"]};
function countryForm(name,form){
  const k=form==="in"?0:1,iso=NAME_ISO[name];
  const t=window.DL_I18N_FORMS&&window.DL_I18N_FORMS[lang]&&iso&&window.DL_I18N_FORMS[lang][iso];
  return t?t[k]:(FORM_DEFAULT[lang]||FORM_DEFAULT.en)[k].replace("_",name);
}
window.__t=(ar,en)=>lang==="ar"?ar():en();
window.__tr=(tpl,args)=>{
  const d=lang!=="en"&&lang!=="ar"&&window.DL_I18N&&window.DL_I18N[lang];
  const s=(d&&d[tpl])||tpl;
  return args?s.replace(/\{(\d+)(?::(in|from))?\}/g,(m,i,f)=>f?countryForm(String(args[i]),f):args[i]):s;
};
window.__isRtl=()=>RTL.has(lang);
window.__en=x=>x&&x.iso?countryName(x):__tr(x&&x.en);

let home="";
try{const h=localStorage.getItem("devlottery-home");if(h&&by[h])home=h}catch{}

const $=id=>document.getElementById(id);
const nf=n=>n.toLocaleString("en-US");
const pct=x=>x.toFixed(x<1?2:1)+"%";
const esc=s=>String(s||"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[m]));
const cname=c=>__t(()=>(c.ar),()=>(__en(c)));
const ctier=c=>__t(()=>(c.tierAr),()=>(__tr(c.tierEn)));
const cnote=c=>__t(()=>(c.noteAr),()=>(__tr(c.noteEn)));
const fh=h=>__t(()=>(h<1?Math.round(h*60)+" دقيقة":h.toFixed(1)+" ساعة"),()=>(h<1?__tr("{0}m",[Math.round(h*60)]):__tr("{0}h",[h.toFixed(1)])));
const fdays=d=>__t(()=>(d>=22?(d/22).toFixed(1)+" شهر عمل":Math.max(1,Math.round(d))+" يوم عمل"),()=>(d>=22?__tr("{0} work mos",[(d/22).toFixed(1)]):__tr("{0} work days",[Math.max(1,Math.round(d))])));
const birthsTxt=n=>__t(()=>(n===1?"ولادة واحدة":n===2?"ولادتين":n<=10?n+" ولادات":n+" ولادة"),()=>(n===1?__tr("1 respawn"):__tr("{0} respawns",[n])));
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

/* Interactive 3D Orthographic Globe Engine (Canvas 2D, 60fps, zero dependencies) */
const DEG=Math.PI/180;
function subdividePoly(pts,maxDeg){
  const out=[];
  for(let i=0;i<pts.length;i++){
    const a=pts[i],b=pts[(i+1)%pts.length];
    const d=Math.hypot(b[0]-a[0],b[1]-a[1]);
    const steps=Math.max(1,Math.ceil(d/maxDeg));
    for(let s=0;s<steps;s++){
      const t=s/steps;
      out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);
    }
  }
  return out;
}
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
].map(poly=>subdividePoly(poly,5).map(([lo,la])=>{
  const rlo=lo*DEG,rla=la*DEG;
  return [rlo,Math.cos(rla),Math.sin(rla)];
}));

/* Real coastlines, borders and country shapes (Natural Earth 1:110m, assets/geo.js); hand-drawn polygons stay as fallback. */
const GEO=window.DL_GEO||null;
const unpackRing=a=>{const o=[];for(let i=0;i<a.length;i+=2){const la=a[i+1]/10*DEG;o.push([a[i]/10*DEG,Math.cos(la),Math.sin(la)])}return o};
const GEO_LAND=GEO?GEO.land.map(p=>p.map(unpackRing)):LAND_POLYS.map(r=>[r]);
const GEO_BORDERS=GEO?GEO.borders.map(unpackRing):[];
const GEO_CTRY=GEO?Object.fromEntries(Object.entries(GEO.countries).map(([k,v])=>[k,v.map(p=>p.map(unpackRing))])):{};

function geoTo3D(lon,lat){
  const la=lat*DEG,lo=lon*DEG;
  return [Math.cos(la)*Math.cos(lo),Math.cos(la)*Math.sin(lo),Math.sin(la)];
}
function vecToGeo(v){
  const r=Math.hypot(v[0],v[1],v[2])||1;
  return [Math.atan2(v[1],v[0])/DEG,Math.asin(Math.max(-1,Math.min(1,v[2]/r)))/DEG];
}
function project3D(rlo,cLa,sLa,rotLo,cRla,sRla){
  const dl=rlo-rotLo,cDl=Math.cos(dl);
  return [cLa*Math.sin(dl),-(cRla*sLa-sRla*cLa*cDl),sRla*sLa+cRla*cLa*cDl];
}
function shortestLonDelta(fromDeg,toDeg){
  let d=((toDeg-fromDeg)%360+540)%360-180;
  return d;
}

function renderWorldMap(container, opts){
  const o=opts||{};
  if(container._globe){
    container._globe.update(o);
    return container._globe;
  }

  container.innerHTML='<canvas aria-label="Interactive 3D Spawn Globe"></canvas><div class="map-tip" hidden></div>';
  const cv=container.querySelector("canvas"),g=cv.getContext("2d"),tip=container.querySelector(".map-tip");

  const initC=by[o.activeIso]||by.DZA;
  const st={
    activeIso:o.activeIso||"DZA",
    compareIso:o.compareIso||null,
    arcIsos:o.arcIsos||null,
    onSelect:o.onSelect||null,
    lon:initC.lon,
    lat:Math.max(-35,Math.min(48,initC.lat)),
    velLon:0,velLat:0,
    drag:false,moved:false,px:0,py:0,
    anim:null,hoverIso:null,
    w:600,h:400,cx:300,cy:200,R:165,
    hitPins:[],raf:0,lastT:performance.now(),dashOff:0
  };

  function resize(){
    const r=container.getBoundingClientRect();
    if(!r.width||!r.height)return;
    const dpr=Math.min(window.devicePixelRatio||1,1.5);
    st.w=r.width;st.h=r.height;
    cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);
    g.setTransform(dpr,0,0,dpr,0,0);
    st.cx=st.w/2;st.cy=st.h/2;
    st.R=Math.max(96,Math.min(st.w,st.h)*0.435);
  }
  if(window.ResizeObserver)new ResizeObserver(resize).observe(container);
  resize();

  function flyTo(iso,ms,turns,onDone,onProgress){
    const c=by[iso];if(!c){if(onDone)onDone();return}
    const targetLat=Math.max(-38,Math.min(48,c.lat));
    if(still){
      st.lon=c.lon;st.lat=targetLat;st.anim=null;st.velLon=0;st.velLat=0;
      if(onProgress)onProgress(1);
      if(onDone)onDone();
      return;
    }
    const dLon=shortestLonDelta(st.lon,c.lon)+(turns||0)*360;
    st.velLon=0;st.velLat=0;
    st.anim={
      t0:performance.now(),ms:ms||650,
      fromLon:st.lon,toLon:st.lon+dLon,
      fromLat:st.lat,toLat:targetLat,
      spinning:(turns||0)>0,
      onProgress:onProgress||null,
      onDone:onDone||null
    };
  }

  function themeCols(){
    const dark=currentTheme()==="dark";
    return dark
      ?{sea1:"#282723",sea2:"#121210",land:"#36342E",landStroke:"#565349",grid:"rgba(240,237,229,0.12)",rim:"#F0EDE5",shadow:"rgba(0,0,0,0.55)",arcAlt:"rgba(240,237,229,0.45)",lblBg:"#F0EDE5",lblFg:"#111111"}
      :{sea1:"#FAF8F1",sea2:"#E2DCCB",land:"#D5CEBC",landStroke:"#8B8473",grid:"rgba(17,17,17,0.10)",rim:"#111111",shadow:"rgba(17,17,17,0.16)",arcAlt:"rgba(17,17,17,0.42)",lblBg:"#111111",lblFg:"#FBF9F3"};
  }

  function drawArc3D(from,to,rotLo,cRla,sRla,color,dashed,lineW){
    if(!from||!to||from===to)return;
    const v1=geoTo3D(from.lon,from.lat),v2=geoTo3D(to.lon,to.lat);
    const dot=Math.max(-1,Math.min(1,v1[0]*v2[0]+v1[1]*v2[1]+v1[2]*v2[2]));
    const omega=Math.acos(dot);
    if(omega<0.01)return;
    const sinO=Math.sin(omega),steps=28,lift=Math.min(0.24,omega*0.13);
    g.save();
    g.strokeStyle=color;g.lineWidth=lineW;g.lineCap="round";
    if(dashed){g.setLineDash([7,5]);g.lineDashOffset=-st.dashOff}
    let penDown=false;
    g.beginPath();
    for(let i=0;i<=steps;i++){
      const t=i/steps;
      const a=Math.sin((1-t)*omega)/sinO,b=Math.sin(t*omega)/sinO;
      const vx=a*v1[0]+b*v2[0],vy=a*v1[1]+b*v2[1],vz=a*v1[2]+b*v2[2];
      const [lo,la]=vecToGeo([vx,vy,vz]);
      const rla=la*DEG;
      const [px,py,pz]=project3D(lo*DEG,Math.cos(rla),Math.sin(rla),rotLo,cRla,sRla);
      const elev=1+lift*Math.sin(Math.PI*t);
      if(pz>-0.06){
        const sx=st.cx+px*st.R*elev,sy=st.cy+py*st.R*elev;
        if(!penDown){g.moveTo(sx,sy);penDown=true}else g.lineTo(sx,sy);
      }else penDown=false;
    }
    g.stroke();
    g.restore();
  }

  function draw(now){
    st.raf=0;
    if(!st.visible)return;
    // Idle (just auto-rotating): ~24fps is plenty and keeps the GPU cool. Interaction/animation: full speed.
    const busy=st.anim||st.drag||Math.abs(st.velLon)>0.01||Math.abs(st.velLat)>0.01;
    if(!busy&&now-st.lastT<40){st.raf=requestAnimationFrame(draw);return}
    const dt=Math.min(50,now-st.lastT);
    st.lastT=now;
    st.dashOff=(st.dashOff+dt*0.025)%24;

    if(st.anim){
      const p=Math.min(1,(now-st.anim.t0)/st.anim.ms);
      const ease=st.anim.spinning?(1-Math.pow(1-p,2.45)):(1-Math.pow(1-p,3));
      st.lon=st.anim.fromLon+(st.anim.toLon-st.anim.fromLon)*ease;
      st.lat=st.anim.fromLat+(st.anim.toLat-st.anim.fromLat)*ease;
      if(st.anim.onProgress)st.anim.onProgress(p);
      if(p>=1){
        const cb=st.anim.onDone;
        st.lon=((st.lon%360)+540)%360-180;
        st.anim=null;
        if(cb)cb();
      }
    }else if(!st.drag){
      if(Math.abs(st.velLon)>0.01||Math.abs(st.velLat)>0.01){
        st.lon+=st.velLon;st.lat=Math.max(-55,Math.min(60,st.lat+st.velLat));
        st.velLon*=0.92;st.velLat*=0.92;
      }else if(!still&&!st.hoverIso){
        st.lon+=dt*0.0045;
      }
    }

    const col=themeCols(),{cx,cy,R,w,h}=st;
    const rotLo=st.lon*DEG,rotLa=st.lat*DEG,cRla=Math.cos(rotLa),sRla=Math.sin(rotLa);
    g.clearRect(0,0,w,h);

    // Soft grounding ellipse shadow
    g.save();
    g.fillStyle=col.shadow;
    g.beginPath();g.ellipse(cx+4,cy+R*0.97,R*0.76,R*0.13,0,0,Math.PI*2);g.fill();
    g.restore();

    // Ocean 3D sphere
    const ocean=g.createRadialGradient(cx-R*0.32,cy-R*0.32,R*0.1,cx,cy,R);
    ocean.addColorStop(0,col.sea1);ocean.addColorStop(1,col.sea2);
    g.fillStyle=ocean;
    g.beginPath();g.arc(cx,cy,R,0,Math.PI*2);g.fill();

    // Clip interior of sphere for graticule & landmasses
    g.save();
    g.beginPath();g.arc(cx,cy,R-0.5,0,Math.PI*2);g.clip();

    // 3D Graticule
    g.strokeStyle=col.grid;g.lineWidth=0.9;
    for(let la=-60;la<=60;la+=30){
      const rla=la*DEG,cL=Math.cos(rla),sL=Math.sin(rla);
      let pen=false;g.beginPath();
      for(let lo=-180;lo<=180;lo+=8){
        const [px,py,pz]=project3D(lo*DEG,cL,sL,rotLo,cRla,sRla);
        if(pz>=0){const sx=cx+px*R,sy=cy+py*R;if(!pen){g.moveTo(sx,sy);pen=true}else g.lineTo(sx,sy)}else pen=false;
      }
      g.stroke();
    }
    for(let lo=-180;lo<180;lo+=30){
      const rlo=lo*DEG;let pen=false;g.beginPath();
      for(let la=-80;la<=80;la+=8){
        const rla=la*DEG;
        const [px,py,pz]=project3D(rlo,Math.cos(rla),Math.sin(rla),rotLo,cRla,sRla);
        if(pz>=0){const sx=cx+px*R,sy=cy+py*R;if(!pen){g.moveTo(sx,sy);pen=true}else g.lineTo(sx,sy)}else pen=false;
      }
      g.stroke();
    }

    // 3D Landmasses with smooth horizon clamping (rings with holes, even-odd fill)
    // Clip a ring to the visible hemisphere: hidden stretches are replaced by the shorter arc of the rim
    // between where the coastline leaves and re-enters view. Fully hidden rings draw nothing.
    const ringPath=(ring)=>{
      const n=ring.length,P=new Array(n);let first=-1;
      for(let i=0;i<n;i++){const [rlo,cL,sL]=ring[i];P[i]=project3D(rlo,cL,sL,rotLo,cRla,sRla);if(first<0&&P[i][2]>0)first=i}
      if(first<0)return false;
      const rimAngle=(a,b)=>{const t=a[2]/(a[2]-b[2]),x=a[0]+t*(b[0]-a[0]),y=a[1]+t*(b[1]-a[1]);return Math.atan2(y,x)};
      let exitA=null;
      g.moveTo(cx+P[first][0]*R,cy+P[first][1]*R);
      for(let k=1;k<=n;k++){
        const prev=P[(first+k-1)%n],cur=P[(first+k)%n],pv=prev[2]>0,cv=cur[2]>0;
        if(pv&&cv)g.lineTo(cx+cur[0]*R,cy+cur[1]*R);
        else if(pv&&!cv){exitA=rimAngle(prev,cur);g.lineTo(cx+Math.cos(exitA)*R,cy+Math.sin(exitA)*R)}
        else if(!pv&&cv){
          const enterA=rimAngle(cur,prev);
          let d=enterA-exitA;while(d>Math.PI)d-=2*Math.PI;while(d<=-Math.PI)d+=2*Math.PI;
          g.arc(cx,cy,R,exitA,exitA+d,d<0);
          g.lineTo(cx+cur[0]*R,cy+cur[1]*R);
        }
      }
      g.closePath();return true;
    };
    const strokeVisible=(line,closed)=>{
      let pen=false;g.beginPath();
      const n=line.length+(closed?1:0);
      for(let k=0;k<n;k++){
        const [rlo,cL,sL]=line[k%line.length];
        const [px,py,pz]=project3D(rlo,cL,sL,rotLo,cRla,sRla);
        if(pz>=0){const x=cx+px*R,y=cy+py*R;if(!pen){g.moveTo(x,y);pen=true}else g.lineTo(x,y)}else pen=false;
      }
      g.stroke();
    };
    g.fillStyle=col.land;g.strokeStyle=col.landStroke;g.lineWidth=1;g.lineJoin="round";
    for(const poly of GEO_LAND){
      g.beginPath();let vis=false;
      for(const ring of poly)if(ringPath(ring))vis=true;
      if(vis){g.fill("evenodd");g.stroke()}
    }
    // Country borders
    g.save();g.strokeStyle=col.landStroke;g.globalAlpha=.55;g.lineWidth=.7;
    for(const line of GEO_BORDERS)strokeVisible(line,false);
    g.restore();
    // Landed country: tier tint + tier-colored outline (hidden while the spawn spin is running)
    const hiC=by[st.activeIso],hiShape=GEO_CTRY[st.activeIso];
    if(hiC&&hiShape&&!(st.anim&&st.anim.spinning)){
      g.save();g.globalAlpha=.52;g.fillStyle=hiC.tierAccent;
      for(const poly of hiShape){g.beginPath();let vis=false;for(const ring of poly)if(ringPath(ring))vis=true;if(vis)g.fill("evenodd")}
      g.restore();
      for(const [w,c] of [[4.2,col.rim],[2.2,hiC.tierAccent]]){g.save();g.lineWidth=w;g.strokeStyle=c;g.lineJoin="round";for(const poly of hiShape)for(const ring of poly)strokeVisible(ring,true);g.restore()}
    }

    // Subtle 3D atmospheric limb shading inside sphere
    const limb=g.createRadialGradient(cx-R*0.25,cy-R*0.25,R*0.62,cx,cy,R);
    limb.addColorStop(0,"rgba(0,0,0,0)");limb.addColorStop(1,"rgba(0,0,0,0.13)");
    g.fillStyle=limb;g.fillRect(cx-R,cy-R,R*2,R*2);
    g.restore();

    // Crisp outer Neo-Brutalist globe rim
    g.strokeStyle=col.rim;g.lineWidth=2.5;
    g.beginPath();g.arc(cx,cy,R,0,Math.PI*2);g.stroke();

    // 3D Flight Arcs (comparison arc uses the COMPARISON country's tier color!)
    const actC=by[st.activeIso];
    if(Array.isArray(st.arcIsos)){
      for(const iso of st.arcIsos)drawArc3D(actC,by[iso],rotLo,cRla,sRla,col.arcAlt,false,1.6);
    }
    const cmpC=st.compareIso?by[st.compareIso]:null;
    if(cmpC&&!st.anim?.spinning){
      drawArc3D(actC,cmpC,rotLo,cRla,sRla,cmpC.tierAccent||"#F2C230",true,3);
    }

    // 3D Country Pins (depth-sorted back-to-front)
    const visPins=[];
    for(const c of C){
      const rla=c.lat*DEG;
      const [px,py,pz]=project3D(c.lon*DEG,Math.cos(rla),Math.sin(rla),rotLo,cRla,sRla);
      if(pz>0.04)visPins.push({c,sx:cx+px*R,sy:cy+py*R,z:pz});
    }
    visPins.sort((a,b)=>a.z-b.z);
    st.hitPins=visPins;

    const pulseT=(now%1500)/1500;
    for(const p of visPins){
      const isAct=p.c.iso===st.activeIso&&!st.anim?.spinning;
      const isCmp=p.c.iso===st.compareIso;
      const isHov=p.c.iso===st.hoverIso;
      const alpha=Math.min(1,(p.z-0.04)/0.22);
      const rad=(isAct?7.5:(isHov?7:(isCmp?6.4:5)))*(0.8+0.25*p.z);
      g.save();g.globalAlpha=alpha;
      if(isAct){
        g.strokeStyle=p.c.tierAccent;g.lineWidth=2.4;g.globalAlpha=(1-pulseT)*0.95*alpha;
        g.beginPath();g.arc(p.sx,p.sy,rad+pulseT*18,0,Math.PI*2);g.stroke();
        g.globalAlpha=alpha;
      }
      g.fillStyle=p.c.tierColor;g.strokeStyle="#111111";g.lineWidth=isAct||isHov?2.4:1.5;
      g.beginPath();g.arc(p.sx,p.sy,rad,0,Math.PI*2);g.fill();g.stroke();
      g.restore();

      if(isAct&&p.z>0.2){
        const tag=p.c.flag+" "+cname(p.c)+" · "+p.c.score;
        g.save();
        g.font='700 12px "IBM Plex Sans Arabic",system-ui,sans-serif';
        const tw=g.measureText(tag).width+16,th=24;
        const bx=Math.max(8,Math.min(w-tw-8,p.sx-tw/2));
        const byY=Math.max(8,p.sy-rad-th-8);
        g.fillStyle=col.lblBg;g.fillRect(bx,byY,tw,th);
        g.strokeStyle=p.c.tierAccent;g.lineWidth=2.4;g.strokeRect(bx,byY,tw,th);
        g.fillStyle=col.lblFg;g.textAlign="center";g.textBaseline="middle";g.direction=(__isRtl()?"rtl":"ltr");
        g.fillText(tag,bx+tw/2,byY+th/2+0.5);
        g.restore();
      }
    }

    if(!st.raf)st.raf=requestAnimationFrame(draw);
  }
  const wake=()=>{if(st.visible&&!st.raf){st.lastT=performance.now();st.raf=requestAnimationFrame(draw)}};
  st.inView=true;st.visible=!document.hidden;
  // Stop drawing completely when the globe is scrolled out of view or the tab is hidden.
  const sync=()=>{st.visible=st.inView&&!document.hidden;wake()};
  if(window.IntersectionObserver)new IntersectionObserver(es=>{st.inView=es[0].isIntersecting;sync()},{rootMargin:"100px"}).observe(container);
  document.addEventListener("visibilitychange",sync);

  function findPin(clientX,clientY){
    const r=cv.getBoundingClientRect(),x=clientX-r.left,y=clientY-r.top;
    let best=null,bestD=18;
    for(let i=st.hitPins.length-1;i>=0;i--){
      const p=st.hitPins[i],d=Math.hypot(p.sx-x,p.sy-y);
      if(d<bestD){bestD=d;best=p}
    }
    return best;
  }

  cv.addEventListener("pointerdown",e=>{
    if(st.anim?.spinning)return;
    st.drag=true;st.moved=false;st.anim=null;st.velLon=0;st.velLat=0;
    st.px=e.clientX;st.py=e.clientY;
    container.classList.add("dragging");
    cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener("pointermove",e=>{
    if(st.drag){
      const dx=e.clientX-st.px,dy=e.clientY-st.py;
      if(Math.hypot(dx,dy)>3)st.moved=true;
      const sens=135/st.R;
      st.lon-=dx*sens;st.lat=Math.max(-55,Math.min(60,st.lat+dy*sens));
      st.velLon=-dx*sens*0.45;st.velLat=dy*sens*0.45;
      st.px=e.clientX;st.py=e.clientY;
      tip.hidden=true;return;
    }
    const hit=findPin(e.clientX,e.clientY);
    if(hit){
      st.hoverIso=hit.c.iso;cv.style.cursor="pointer";
      tip.textContent=hit.c.flag+" "+cname(hit.c)+" · "+hit.c.score+"/100 ("+ctier(hit.c)+")";
      tip.style.left=hit.sx+"px";tip.style.top=hit.sy+"px";tip.hidden=false;
    }else{st.hoverIso=null;cv.style.cursor="";tip.hidden=true}
  });
  const endDrag=e=>{
    if(!st.drag)return;
    st.drag=false;container.classList.remove("dragging");
    if(!st.moved){
      const hit=findPin(e.clientX,e.clientY);
      if(hit&&st.onSelect)st.onSelect(hit.c.iso);
    }
  };
  cv.addEventListener("pointerup",endDrag);
  cv.addEventListener("pointercancel",()=>{st.drag=false;container.classList.remove("dragging")});
  cv.addEventListener("pointerleave",()=>{st.hoverIso=null;tip.hidden=true});

  const api={
    update(next){
      if("activeIso" in next)st.activeIso=next.activeIso;
      if("compareIso" in next)st.compareIso=next.compareIso;
      if("arcIsos" in next)st.arcIsos=next.arcIsos;
      if("onSelect" in next)st.onSelect=next.onSelect;
      if(next.fly!==false&&next.activeIso&&!st.anim?.spinning)flyTo(next.activeIso,580,0);
    },
    spinTo(targetIso,ms,turns,onDone,onProgress){
      st.activeIso=targetIso;
      flyTo(targetIso,ms||1600,turns||2,onDone,onProgress);
    }
  };
  const _spin=api.spinTo,_upd=api.update;
  api.spinTo=(...a)=>{_spin(...a);wake()};api.update=(...a)=>{const r=_upd(...a);wake();return r};
  container._globe=api;
  wake();
  return api;
}

/* Shared Navigation, Ticker & Footer Chrome */
function mountChrome(activePage, onLangChange){
  const isAr=lang==="ar";
  root.lang=lang;root.dir=(__isRtl()?"rtl":"ltr");
  const navEl=$("appNav");
  if(navEl){
    const tabs=[
      ["home",pageUrl("/"),__t(()=>("الخريطة واليانصيب"),()=>__tr("Map & Lottery"))],
      ["escape",pageUrl("/escape"),__t(()=>("رادار الدفع والواقع"),()=>__tr("Payout Radar"))],
      ["ships",pageUrl("/ships"),__t(()=>("ساحة البنائين"),()=>__tr("Builders Wall"))]
    ];
    navEl.innerHTML='<nav aria-label="'+(__t(()=>("الأقسام"),()=>__tr("Navigation")))+'"><div class="wrap">'
      +'<div class="nav-head">'
      +'<a class="logo" href="'+pageUrl("/")+'"><img class="on-light" src="assets/logo.svg" alt="DEV Lottery" width="150" height="44"><img class="on-dark" src="assets/logo-on-dark.svg" alt="DEV Lottery" width="150" height="44"></a>'
      +'<div class="nav-tools">'
      +'<select class="mini-btn lang-sel" id="langSel" aria-label="Language">'+Object.entries(LANGS).map(([k,v])=>'<option value="'+k+'"'+(k===lang?' selected':'')+'>'+v+'</option>').join("")+'</select>'
      +'<button type="button" class="mini-btn" id="themeBtn">'+(currentTheme()==="dark"?"☀":"☾")+'</button>'
      +'</div></div>'
      +'<div class="links">'+tabs.map(([k,href,lbl])=>'<a href="'+href+'"'+(k===activePage?' aria-current="page"':'')+'>'+lbl+'</a>').join("")+'</div>'
      +'</div></nav>';
    $("langSel").addEventListener("change",e=>{
      const next=e.target.value;
      try{localStorage.setItem("devlottery-lang",next)}catch{}
      // fr/es/ru/fa need their dictionary file: reload with ?lang=. en/ar switch instantly.
      if((next!=="en"&&next!=="ar")||(lang!=="en"&&lang!=="ar")){const u=new URL(location.href);u.searchParams.set("lang",next);location.href=u.toString();return}
      lang=next;window.DL_LANG=next;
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
    const popHtml=__t(()=>('<div class="tk-pop" role="tooltip"><b>المصدر: الأمم المتحدة (UN WPP 2024)</b><p>إجمالي المواليد الأحياء عالمياً لعام 2024 هو <span class="num">132,405,927</span>. يغطي DEV Lottery حالياً <span class="num">35</span> دولة تمثّل <span class="num">63.4%</span> من مواليد العالم.</p><a href="https://population.un.org/wpp/" target="_blank" rel="noopener noreferrer">population.un.org/wpp ↗</a></div>'),()=>__tr("<div class=\"tk-pop\" role=\"tooltip\"><b>Source: UN World Population Prospects 2024</b><p>Total global live births in 2024: <span class=\"num\">132,405,927</span>. DEV Lottery indexes <span class=\"num\">35</span> countries covering <span class=\"num\">63.4%</span> of world births.</p><a href=\"https://population.un.org/wpp/\" target=\"_blank\" rel=\"noopener noreferrer\">population.un.org/wpp ↗</a></div>"));
    tkHost.innerHTML='<div class="ticker" aria-label="'+(__t(()=>("مواليد العالم 2024"),()=>__tr("World live births 2024")))+'"><div class="tk-pin" tabindex="0">'+(__t(()=>("مواليد العالم 2024:"),()=>__tr("WORLD BIRTHS 2024:")))+' <span class="num">'+nf(WORLD)+'</span><span class="tk-info" aria-hidden="true">ⓘ</span>'+popHtml+'</div><div class="tk-view"><div class="tk-track" id="tkTrack">'+items.repeat(2)+'</div></div></div>';
    initTickerScroll(tkHost.querySelector(".ticker"),$("tkTrack"));
  }

  const ftEl=$("appFooter");
  if(ftEl){
    ftEl.innerHTML='<footer class="band site-foot"><div class="wrap">'
      +'<p class="foot-by">'+(__t(()=>('DEV Lottery · صنعه <a href="https://smailancer.com/?ref=devlottery" target="_blank" rel="noopener">Smailancer</a>، مطوّر يبني من المستوى الصعب.'),()=>__tr("DEV Lottery · Built by <a href=\"https://smailancer.com/?ref=devlottery\" target=\"_blank\" rel=\"noopener\">Smailancer</a>, a developer shipping from Hard Mode.")))+'</p>'
      +'<p class="foot-src">'+(__t(()=>('لكل رقم مصدر: <a href="https://population.un.org/wpp/" target="_blank" rel="noopener noreferrer">UN WPP 2024</a> · <a href="https://data.worldbank.org/indicator/NY.GNP.PCAP.CD" target="_blank" rel="noopener noreferrer">World Bank GNI</a> · <a href="https://www.henleyglobal.com/passport-index" target="_blank" rel="noopener noreferrer">Henley 2026</a> · <a href="https://stripe.com/global" target="_blank" rel="noopener noreferrer">Stripe</a> / Paddle / PayPal'),()=>__tr("Every number has a source: <a href=\"https://population.un.org/wpp/\" target=\"_blank\" rel=\"noopener noreferrer\">UN WPP 2024</a> · <a href=\"https://data.worldbank.org/indicator/NY.GNP.PCAP.CD\" target=\"_blank\" rel=\"noopener noreferrer\">World Bank GNI</a> · <a href=\"https://www.henleyglobal.com/passport-index\" target=\"_blank\" rel=\"noopener noreferrer\">Henley 2026</a> · <a href=\"https://stripe.com/global\" target=\"_blank\" rel=\"noopener noreferrer\">Stripe</a> / Paddle / PayPal")))+'</p>'
      +'<p class="foot-legal">'+(__t(()=>('لا علاقة لهذا الموقع ببرنامج تأشيرة التنوع الأمريكي (DV Lottery)، ولا يقدّم أي خدمة تأشيرات.'),()=>__tr("Not affiliated with the U.S. Diversity Visa (DV Lottery) program. This site offers no visa services.")))+'</p>'
      +'</div></footer>';
  }
}

let tkRaf=0,tkWinOff=null;
function initTickerScroll(box,tr){
  if(tkRaf)cancelAnimationFrame(tkRaf);
  let off=0,half=0,drag=false,sx=0,so=0,moved=false,last=performance.now();
  const rtl=()=>document.documentElement.dir==="rtl";
  const measure=()=>{half=tr.scrollWidth/2};
  const wrapOff=()=>{if(half>0)off=((off%half)+half)%half};
  const apply=()=>{tr.style.transform="translateX("+(rtl()?off:-off)+"px)"};
  let onScreen=true,hov=false;
  box.addEventListener("pointerenter",()=>{hov=true});box.addEventListener("pointerleave",()=>{hov=false});
  const step=t=>{tkRaf=0;const dt=Math.min(64,t-last);last=t;if(!drag&&!still&&!hov)off+=dt*0.042;wrapOff();apply();if(onScreen&&!document.hidden)tkRaf=requestAnimationFrame(step)};
  const resume=()=>{if(!tkRaf&&onScreen&&!document.hidden){last=performance.now();tkRaf=requestAnimationFrame(step)}};
  if(window.IntersectionObserver)new IntersectionObserver(es=>{onScreen=es[0].isIntersecting;resume()}).observe(box);
  document.addEventListener("visibilitychange",resume);
  box.addEventListener("pointerdown",e=>{drag=true;moved=false;sx=e.clientX;so=off;box.classList.add("dragging")});
  if(tkWinOff)tkWinOff();
  const onMove=e=>{if(!drag)return;const dx=e.clientX-sx;if(Math.abs(dx)>5)moved=true;off=so+(rtl()?dx:-dx);wrapOff();apply()};
  const end=()=>{drag=false;box.classList.remove("dragging")};
  window.addEventListener("pointermove",onMove);window.addEventListener("pointerup",end);window.addEventListener("pointercancel",end);
  tkWinOff=()=>{window.removeEventListener("pointermove",onMove);window.removeEventListener("pointerup",end);window.removeEventListener("pointercancel",end)};
  box.addEventListener("click",e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
  if(window.ResizeObserver)new ResizeObserver(measure).observe(tr);
  measure();resume();
}

/* Shared Simulator Step Evaluation */
function stepEval(stepIdx,c){
  const isAr=lang==="ar";
  if(stepIdx===0){
    const h80=c.hours*4,moPct=Math.round(h80/160*100);
    const cls=h80<=6?"q-ok":(h80<=30?"q-warn":"q-fail");
    const badge=__t(()=>(h80<=6?"تافهة":h80<=30?"مكلفة":"مرهقة جداً"),()=>(h80<=6?__tr("TRIVIAL"):(h80<=30?__tr("PRICEY"):__tr("BRUTAL"))));
    const txt=__t(()=>(fh(h80)+" عمل شهرياً ("+moPct+"% من شهر عمل كامل) قبل ربح 1$."),()=>__tr("{0}/mo ({1}% of a full-time month) before earning $1.",[fh(h80),moPct]));
    return {cls,badge,txt};
  }
  if(stepIdx===1){
    if(c.earn===100)return {cls:"q-ok",badge:__t(()=>("مباشر"),()=>__tr("DIRECT")),txt:__t(()=>("حساب Stripe مباشر في بلدك (stripe.com/global)."),()=>__tr("Direct Stripe account in your country (stripe.com/global)."))};
    if(c.earn===75)return {cls:"q-warn",badge:__t(()=>("وصول مقيّد"),()=>__tr("RESTRICTED")),txt:__t(()=>(cnote(c)+": قيود تحويل عملة أو دعوات خاصة للشركات."),()=>__tr("Invite-only or local gateway ({0}) with FX friction.",[cnote(c)]))};
    if(c.earn===60)return {cls:"q-warn",badge:__t(()=>("التفاف مطلوب"),()=>__tr("WORKAROUND")),txt:__t(()=>("لا يوجد Stripe. تعتمد على "+cnote(c)+" أو Stripe Atlas (500$)."),()=>__tr("No Stripe. Rely on {0} or Stripe Atlas ($500).",[cnote(c)]))};
    if(c.earn===30)return {cls:"q-fail",badge:__t(()=>("Stripe محظور"),()=>__tr("STRIPE BLOCKED")),txt:__t(()=>("تحتاج Paddle فقط أو شركة أمريكية عبر Stripe Atlas (500$ ثم 100$/سنة)."),()=>__tr("Paddle only, or a US company via Stripe Atlas ($500, then $100/yr)."))};
    return {cls:"q-fail",badge:__t(()=>("محظور كلياً"),()=>__tr("FULLY BLOCKED")),txt:__t(()=>("العقوبات تغلق بوابات الدفع العالمية بالكامل."),()=>__tr("Sanctions block Stripe, PayPal & global payment rails."))};
  }
  if(stepIdx===2){
    const days=(c.flightUsd/20)*c.hours/8;
    if(c.baliVisa==="home")return {cls:"q-ok",badge:__t(()=>("أنت في إندونيسيا!"),()=>__tr("ALREADY HOME")),txt:__t(()=>("تقدير: رحلة داخلية (~90$) تعادل "+fdays(days)+" بلا تأشيرة."),()=>__tr("Estimate: domestic flight (~$90) = {0}. No visa needed.",[fdays(days)]))};
    if(c.baliVisa==="free"||c.baliVisa==="voa"){
      const cls=days<=10?"q-ok":"q-warn";
      return {cls,badge:__t(()=>(c.baliVisa==="free"?"دخول حر":"تأشيرة عند الوصول"),()=>(c.baliVisa==="free"?__tr("VISA-FREE"):__tr("VISA ON ARRIVAL"))),txt:__t(()=>("تقدير: تذكرة (~"+c.flightUsd+"$) = "+fdays(days)+". دخول من المطار."),()=>__tr("Estimate: flight (~${0}) = {1}. Entry at the airport.",[c.flightUsd,fdays(days)]))};
    }
    return {cls:"q-fail",badge:__t(()=>("تأشيرة سفارة"),()=>__tr("VISA REQUIRED")),txt:__t(()=>("تقدير: ملف سفارة + كشف حساب + تذكرة (~"+c.flightUsd+"$) = "+fdays(days)+"."),()=>__tr("Estimate: embassy paperwork + bank proof + flight (~${0}) = {1}.",[c.flightUsd,fdays(days)]))};
  }
  if(c.usVisa==="home")return {cls:"q-ok",badge:__t(()=>("رحلة داخلية"),()=>__tr("DOMESTIC")),txt:__t(()=>("لا حاجة لأي تأشيرة لحضور YC أو مؤتمرات سان فرانسيسكو."),()=>__tr("No visa needed for YC or San Francisco tech events."))};
  if(c.usVisa==="exempt")return {cls:"q-ok",badge:__t(()=>("معفى"),()=>__tr("VISA-EXEMPT")),txt:__t(()=>("لا تأشيرة ولا ESTA."),()=>__tr("No visa, no ESTA needed."))};
  if(c.usVisa==="esta")return {cls:"q-ok",badge:"ESTA",txt:__t(()=>("تصريح إلكتروني أونلاين بـ 40.62$ (منذ أكتوبر 2026)، بلا سفارة."),()=>__tr("Online ESTA, $40.62 (since Oct 2026). No embassy visit."))};
  // Passports on the State Dept visa-bond list (travel.state.gov, Final Rule of Aug 3, 2026): $10k, $15k or $20k refundable bond
  if(US_VISA_BOND.has(c.iso))return {cls:"q-fail",badge:__t(()=>("سفارة + ضمان مالي"),()=>__tr("EMBASSY + BOND")),txt:__t(()=>("تأشيرة B1/B2 برسوم 185$ (+ حتى 250$ رسم النزاهة)، ثم ضمان مالي مسترد من 10,000$ إلى 20,000$ (غالباً 15,000$) يحدده القنصل."),()=>__tr("US B1/B2 visa ($185, + up to $250 integrity fee), then a refundable bond of $10,000 to $20,000 (usually $15,000) set by the consul."))};
  return {cls:"q-fail",badge:__t(()=>("انتظار السفارة"),()=>__tr("EMBASSY QUEUE")),txt:__t(()=>("تأشيرة B1/B2 برسوم 185$ غير مستردة (+ حتى 250$ رسم النزاهة) + أشهر انتظار ومخاطر رفض."),()=>__tr("US B1/B2 visa ($185 non-refundable, + up to $250 integrity fee) + months wait & refusal risk."))};
}

const US_VISA_BOND=new Set(["DZA","NGA","BGD","ETH","TUN","VEN"]);
function dlBlob(blob,name){if(!blob)return;const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
function setHome(iso){home=by[iso]?iso:"";try{localStorage.setItem("devlottery-home",home)}catch{}}
function getHome(){return home}
function getLang(){return lang}
function sortedOptions(){return [...C].sort((a,b)=>cname(a).localeCompare(cname(b),lang)).map(c=>'<option value="'+c.iso+'">'+c.flag+' '+cname(c)+'</option>').join("")}

/* Shared hurdle labels. "given" = what Easy Mode takes for granted. */
const HURDLES={
  no_stripe:{en:"No Stripe",ar:"بدون Stripe",givenEn:"Getting paid through Stripe",givenAr:"أن يصلك المال عبر Stripe"},
  no_card:{en:"No Local Int'l Card",ar:"لا بطاقة دولية محلية",givenEn:"A bank card that pays for a $20 tool",givenAr:"بطاقة بنكية تدفع ثمن أداة بـ 20$"},
  fx_loss:{en:"Parallel FX / Fees",ar:"خسارة صرف ورسوم",givenEn:"Receiving your money at the real exchange rate",givenAr:"أن تستلم مالك بسعر الصرف الحقيقي"},
  kyc_freeze:{en:"KYC / Account Freeze",ar:"تجميد حساب / KYC",givenEn:"An account that is not frozen because of your country",givenAr:"حساب لا يُجمَّد بسبب بلدك"},
  weak_passport:{en:"Visa Wall",ar:"قيود التأشيرات",givenEn:"Flying to a conference without a visa",givenAr:"السفر إلى مؤتمر بلا تأشيرة"},
  alt_payout:{en:"Paddle / Crypto Payout",ar:"قبض عبر MoR أو كريبتو",givenEn:"",givenAr:""},
  no_ai_api:{en:"AI APIs Unavailable",ar:"واجهات الذكاء الاصطناعي محجوبة",givenEn:"Signing up to any AI API",givenAr:"التسجيل في أي واجهة ذكاء اصطناعي"},
  sanctions:{en:"Sanctions Block (GitHub / Cloud / Stores)",ar:"حظر بسبب العقوبات (GitHub / سحابة / متاجر)",givenEn:"Using GitHub, cloud and app stores without limits",givenAr:"استخدام GitHub والسحابة والمتاجر بلا قيود"},
  infra:{en:"Internet / Power Cuts",ar:"انقطاع الإنترنت أو الكهرباء",givenEn:"Internet and power that stay on",givenAr:"إنترنت وكهرباء لا تنقطعان"},
  client_bias:{en:"Country Bias from Clients",ar:"تحيّز العملاء ضد بلدي",givenEn:"Clients who judge your work, not your passport",givenAr:"عملاء يحكمون على عملك لا على جوازك"}
};
function voterId(){let v="";try{v=localStorage.getItem("devlottery-vid")||"";if(!v){v=(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2,12));localStorage.setItem("devlottery-vid",v)}}catch{v="v_"+Date.now().toString(36)}return v}

return {HURDLES,voterId,RAW,C,by,WORLD,TIERS,ALT_HUBS,totalBirths,API_BASE,still,qs,$,nf,pct,esc,cname,ctier,cnote,fh,fdays,birthsTxt,pickBirth,pageUrl,getLang,getHome,setHome,sortedOptions,renderWorldMap,mountChrome,stepEval,dlBlob};
})();
