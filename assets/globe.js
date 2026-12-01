/* DEV Lottery spawn globe: orthographic canvas globe (d3-geo + topojson, Natural Earth 1:110m). */
(function(){
  const {C,by,cname,ctier}=window.DL;
  const NUM={"USA":"840","GBR":"826","CAN":"124","NLD":"528","DEU":"276","FRA":"250","CHE":"756","JPN":"392","SGP":"702","ARE":"784","POL":"616","MEX":"484","BRA":"076","SAU":"682","CHN":"156","IND":"356","NGA":"566","KEN":"404","IDN":"360","PHL":"608","TUR":"792","UKR":"804","PAK":"586","BGD":"050","EGY":"818","ETH":"231","MAR":"504","TUN":"788","DZA":"012","ARG":"032","LBN":"422","RUS":"643","IRN":"364","VEN":"862","SYR":"760"};
  const ISO={};for(const k in NUM)ISO[NUM[k]]=k;
  const reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  let S=null;

  const css=(name,fb)=>(getComputedStyle(document.documentElement).getPropertyValue(name)||"").trim()||fb;
  const easeOut=t=>1-Math.pow(1-t,4);
  const easeInOut=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  const wrap=a=>((a%360)+540)%360-180;

  function init(container){
    container.innerHTML='<canvas aria-hidden="true"></canvas><div class="map-tip" hidden></div><p class="globe-sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)" aria-live="polite"></p>';
    container.classList.add("globe");
    const canvas=container.querySelector("canvas");
    S={container,canvas,ctx:canvas.getContext("2d"),tip:container.querySelector(".map-tip"),sr:container.querySelector(".globe-sr"),
       opts:{},features:null,rot:[-3,-25,0],w:0,h:0,dpr:1,spinning:false,dragging:false,lastActive:null,lastInteract:0,raf:0,hoverIso:null};
    S.proj=d3.geoOrthographic().clipAngle(90).precision(.4);
    S.path=d3.geoPath(S.proj,S.ctx);
    S.grat=d3.geoGraticule10();

    fetch("assets/countries-110m.json").then(r=>r.json()).then(topo=>{
      S.features=topojson.feature(topo,topo.objects.countries).features;
      for(const f of S.features)f.iso=ISO[f.id]||null;
      draw();
    }).catch(()=>{S.features=[];draw()});

    const resize=()=>{
      const r=container.getBoundingClientRect();S.dpr=Math.min(2,window.devicePixelRatio||1);
      S.w=r.width;S.h=r.height;canvas.width=Math.round(S.w*S.dpr);canvas.height=Math.round(S.h*S.dpr);
      canvas.style.width=S.w+"px";canvas.style.height=S.h+"px";draw();
    };
    if(window.ResizeObserver)new ResizeObserver(resize).observe(container);
    resize();

    let sx=0,sy=0,r0=null,moved=false;
    canvas.addEventListener("pointerdown",e=>{if(S.spinning)return;S.dragging=true;moved=false;sx=e.clientX;sy=e.clientY;r0=S.rot.slice();canvas.setPointerCapture(e.pointerId)});
    canvas.addEventListener("pointermove",e=>{
      if(S.dragging){
        const k=180/(Math.min(S.w,S.h)*.9);const dx=e.clientX-sx,dy=e.clientY-sy;
        if(Math.abs(dx)+Math.abs(dy)>4)moved=true;
        S.rot=[r0[0]+dx*k,Math.max(-70,Math.min(70,r0[1]-dy*k)),0];S.lastInteract=performance.now();S.tip.hidden=true;draw();return;
      }
      const c=hit(e);setHover(c,e);
    });
    const end=e=>{
      if(!S.dragging)return;S.dragging=false;S.lastInteract=performance.now();
      if(!moved){const c=hit(e);if(c&&S.opts.onSelect)S.opts.onSelect(c.iso)}
    };
    canvas.addEventListener("pointerup",end);canvas.addEventListener("pointercancel",()=>{S.dragging=false});
    canvas.addEventListener("pointerleave",()=>{S.tip.hidden=true;S.hoverIso=null;canvas.style.cursor="grab";draw()});
    loop();
  }

  function hit(e){
    if(!S.features)return null;
    const r=S.canvas.getBoundingClientRect(),p=S.proj.invert([e.clientX-r.left,e.clientY-r.top]);
    if(!p||!isFinite(p[0]))return null;
    if(d3.geoDistance(p,[-S.rot[0],-S.rot[1]])>Math.PI/2)return null;
    for(const f of S.features)if(f.iso&&d3.geoContains(f,p))return by[f.iso]||null;
    let best=null,bd=.035;
    for(const c of C){const d=d3.geoDistance(p,[c.lon,c.lat]);if(d<bd){bd=d;best=c}}
    return best;
  }
  function setHover(c,e){
    const iso=c?c.iso:null;S.canvas.style.cursor=c?"pointer":"grab";
    if(!c){S.tip.hidden=true}else{
      const r=S.canvas.getBoundingClientRect();
      S.tip.textContent=c.flag+" "+cname(c)+" · "+c.score+"/100 ("+ctier(c)+")";
      S.tip.style.left=(e.clientX-r.left)+"px";S.tip.style.top=(e.clientY-r.top-14)+"px";S.tip.hidden=false;
    }
    if(iso!==S.hoverIso){S.hoverIso=iso;draw()}
  }

  function draw(){
    if(!S||!S.w)return;
    const {ctx,proj,path}=S,W=S.w,H=S.h,R=Math.min(W,H)*.46;
    ctx.setTransform(S.dpr,0,0,S.dpr,0,0);ctx.clearRect(0,0,W,H);
    proj.translate([W/2,H/2]).scale(R).rotate(S.rot);
    const sea=css("--map-sea","#E8E4DA"),land=css("--map-land","#D8D3C6"),ink=css("--ink","#111111"),card=css("--card","#FBF9F3");
    ctx.beginPath();path({type:"Sphere"});ctx.fillStyle=sea;ctx.fill();
    ctx.beginPath();path(S.grat);ctx.strokeStyle=ink;ctx.globalAlpha=.08;ctx.lineWidth=1;ctx.stroke();ctx.globalAlpha=1;
    const act=S.opts.activeIso,cmp=S.opts.compareIso;
    if(S.features){
      for(const f of S.features){
        const c=f.iso&&by[f.iso];
        ctx.beginPath();path(f);
        ctx.fillStyle=c?c.tierColor:land;ctx.fill();
        ctx.lineWidth=.6;ctx.strokeStyle=c?ink:card;ctx.globalAlpha=c?.55:1;ctx.stroke();ctx.globalAlpha=1;
      }
      for(const iso of [cmp,S.hoverIso,act]){
        if(!iso)continue;const f=S.features.find(x=>x.iso===iso);if(!f)continue;
        ctx.beginPath();path(f);ctx.setLineDash(iso===cmp&&iso!==act?[5,4]:[]);
        if(iso===act){ctx.lineWidth=5;ctx.strokeStyle=ink;ctx.stroke();ctx.lineWidth=2.5;ctx.strokeStyle=css("--gold","#F2C230");ctx.stroke()}
        else{ctx.lineWidth=2;ctx.strokeStyle=ink;ctx.stroke()}
        ctx.setLineDash([]);
      }
    }
    const center=[-S.rot[0],-S.rot[1]];
    for(const c of C){
      if(d3.geoDistance([c.lon,c.lat],center)>Math.PI/2-.02)continue;
      const [x,y]=proj([c.lon,c.lat]);const isA=c.iso===act;
      if(!isA&&c.iso!=="SGP")continue;
      ctx.beginPath();ctx.arc(x,y,isA?7:4.5,0,Math.PI*2);ctx.fillStyle=c.tierColor;ctx.fill();
      ctx.lineWidth=2;ctx.strokeStyle=ink;ctx.stroke();
      if(isA&&!reduce&&!S.spinning){const t=(performance.now()%1600)/1600;ctx.beginPath();ctx.arc(x,y,7+t*16,0,Math.PI*2);ctx.globalAlpha=1-t;ctx.strokeStyle=css("--gold","#F2C230");ctx.lineWidth=3;ctx.stroke();ctx.globalAlpha=1}
    }
    ctx.beginPath();path({type:"Sphere"});ctx.lineWidth=2;ctx.strokeStyle=ink;ctx.stroke();
  }

  function loop(){
    const now=performance.now();
    const idle=!S.dragging&&!S.spinning&&!S.hoverIso&&now-S.lastInteract>4000&&!reduce&&!document.hidden;
    if(idle){S.rot=[S.rot[0]+.06,S.rot[1],0];draw()}
    else if(S.opts.activeIso&&!S.spinning&&!reduce)draw();
    S.raf=requestAnimationFrame(loop);
  }

  function animate(toL,toP,ms,ease,done){
    const fromL=S.rot[0],fromP=S.rot[1],t0=performance.now();S.spinning=true;S.tip.hidden=true;
    const step=()=>{
      const t=Math.min(1,(performance.now()-t0)/ms),e=ease(t);
      S.rot=[fromL+(toL-fromL)*e,fromP+(toP-fromP)*easeInOut(t),0];draw();
      if(t<1)requestAnimationFrame(step);else{S.spinning=false;S.rot[0]=wrap(S.rot[0]);S.lastInteract=performance.now();done&&done()}
    };
    step();
  }
  const targetOf=c=>[-c.lon,Math.max(-55,Math.min(55,-c.lat))];

  window.renderGlobe=function(container,opts){
    if(!S||S.container!==container)init(container);
    Object.assign(S.opts,opts||{});
    const a=by[S.opts.activeIso];
    if(a&&!S.spinning&&S.lastActive!==a.iso){
      S.lastActive=a.iso;const [l,p]=targetOf(a);
      if(reduce||!S.w){S.rot=[l,p,0];draw()}
      else animate(S.rot[0]+wrap(l-S.rot[0]),p,700,easeInOut);
    }else draw();
  };

  /* Fast spin that lands on a country. */
  window.globeSpinTo=function(iso,ms,done){
    const c=by[iso];if(!S||!c){done&&done();return}
    S.lastActive=iso;S.opts.activeIso=null;S.opts.compareIso=null;
    const [l,p]=targetOf(c);
    if(reduce||!S.w){S.rot=[l,p,0];draw();done&&done();return}
    const turns=Math.max(2,Math.round(ms/700));
    const toL=S.rot[0]+wrap(l-S.rot[0])-360*turns;
    S.sr.textContent="";
    animate(toL,p,ms,easeOut,()=>{S.opts.activeIso=iso;draw();S.sr.textContent=c.flag+" "+cname(c);done&&done()});
  };
})();
