/* First page. The name stands whole; then four acts. In each one: the word alone → it steps aside → the sculpture rises in
 * bare plaster → paint runs down and gives it its colour → a wave of paint carries us to the next. A word is never behind a figure.
 * Units are screens/100 (u). Act i starts at 225·i: word 48–80 · aside 90–145 · paint 148–225 · wave 232–302, change at 267.
 * Phone: the same acts one under the other, each painted once when it is seen, or by the finger. */
(function(){"use strict";
var D=document,K=window.SkiniKylisis,B=window.Bogia,Z=window.Zontana,S=D.getElementById("skini");if(!K||!S||!Z)return;
D.documentElement.classList.add("js-ok");
var SM=function(u){return innerWidth<900?u.replace(".webp","-800.webp"):u},$=function(s,r){return(r||S).querySelector(s)},$$=function(s,r){return[].slice.call((r||S).querySelectorAll(s))},r=K.range,eo=K.easeOut,sm=K.smooth,sp=Z.spring,RED=Z.red,DESK=Z.desk,CY=225,END=920;
var pin=$(".sk-pin"),on=$(".on"),LT=$$(".on i"),eis=$(".eis"),ve=$(".ss-velos"),yg=$(".yg"),fc=$(".psari");
function gr(l){return $$(".ln",l).reduce(function(a,s){var t=s.textContent;s.textContent="";Array.from(t).forEach(function(x){var g=D.createElement("span");g.className="gr";g.textContent=x;s.appendChild(g);a.push(g)});return a},[])}
var P=$$(".pra").map(function(e,i){var l=$(".lx",e);return{e:e,l:l,m:$(".mf",e),z:$(".lz",e),zn:e.dataset.z.split(",").map(Number),tone:JSON.parse(e.dataset.tone),gr:gr(l),f:new Z.Figure($(".mf",e),0),i:i}});
if(RED)P.forEach(function(p){p.f.k=1});
var U=RED?null:B&&B.ygri(yg,{img:SM(yg.dataset.img),rl:.10,am:.55}),KY=DESK&&B&&!RED?B.kyma($(".ky")):null;if(!U)S.classList.add("no-yg");
var pinned=function(){return S.classList.contains("sk-kylisi")},u=0,geo="",W=innerWidth,H=innerHeight,cur=0;
function op(e,v){e.style.opacity=v>=1?"1":v.toFixed(3);e.style.visibility=v<=0?"hidden":"visible"}
function lexi(g,a,b){var n=g.length;g.forEach(function(x,i){var p=eo(r(a,i/n*.5,i/n*.5+.5)),q=sm(r(b,i/n*.45,i/n*.45+.55));x.style.transform="translate3d(0,"+((1-p)*60-q*60).toFixed(2)+"%,0) rotate("+((1-p)*9).toFixed(2)+"deg)";op(x,p*(1-q))})}
function metra(){var k=innerWidth+"x"+innerHeight;if(k===geo)return;geo=k;W=innerWidth;H=innerHeight;var nb=on.offsetTop+on.offsetHeight;
 P.forEach(function(p){p.l.style.transform="none";var lw=p.l.offsetWidth,lh=p.l.offsetHeight,lx=p.l.offsetLeft,ly=p.l.offsetTop,mw=p.m.offsetWidth,mh=p.m.offsetHeight,mt=H-mh-parseFloat(getComputedStyle(p.m).bottom),L=p.z.querySelector(".a").offsetLeft;
  var fl=W/2-mw/2+p.zn[0]*mw,room=fl-L-Math.max(24,W*.02);p.sc=Math.min(.62,room/lw);p.x0=(W-lw)/2-lx;p.tx=L-lx;p.ty=H*.42-ly-p.sc*lh*.5;p.pe=p.i?H*1.05:Math.max(0,nb+H*.015-mt);p.pw=p.i?p.pe:Math.max(p.pe,ly+lh+H*.02-mt);p.y0=p.i?H*.52-ly-lh/2:0})}
function act(p,show,inn,s,pr,near,dn){op(p.e,show);if(show<=0)return;var a=sm(r(s,0,.56)),b=eo(r(s,.5,1));
 p.m.style.transform="translate3d(-50%,"+((1-b)*K.lerp(p.pe,p.pw,dn)).toFixed(1)+"px,0) scale("+(1+near*.06).toFixed(4)+")";
 p.l.style.transform="translate3d("+K.lerp(p.x0,p.tx,a).toFixed(1)+"px,"+K.lerp(p.y0,p.ty,a).toFixed(1)+"px,0) scale("+K.lerp(1,p.sc,a).toFixed(4)+")";
 lexi(p.gr,inn,0);op(p.z,eo(r(s,.7,1)));p.f.set(pr)}
var clean=true;
function still(){if(clean)return;clean=true;geo="";P.forEach(function(p){[p.e,p.m,p.l,p.z].concat(p.gr).forEach(function(e){["transform","opacity","visibility"].forEach(function(k){e.style[k]=""})})});LT.concat(eis,ve).forEach(function(e){["transform","opacity","visibility"].forEach(function(k){e.style[k]=""})});if(KY)KY(0)}
function grapse(t){if(!pinned())return still();clean=false;metra();u=t*END;var ex=r(u,22,52);op(eis,1-ex);eis.style.transform="translate3d(0,"+(-ex*6).toFixed(2)+"svh,0)";op(on,1-r(u,50,58));ve.classList.toggle("off",u>20);
 var n=P.length,c=0,w=-1,i;for(i=0;i<n-1;i++){if(u>=CY*i+267)c=i+1;var k=r(u,CY*i+232,CY*i+302);if(k>0&&k<1)w=i}
 cur=c;P.forEach(function(p,i){var q=u-CY*i,ok=KY&&KY.ok(),sh=ok?+(i===c):(i===0?1:sm(r(u,CY*(i-1)+250,CY*(i-1)+284)))*(i===n-1?1:1-sm(r(u,CY*i+250,CY*i+284)));
  act(p,sh,r(q,i?52:50,i?84:80),r(q,90,145),r(q,148,225),r(q,120,290),sm(r(u,24,54)));
  if(Math.abs(i-c)<2)p.f.ensure(kick);else p.f.release()});
 if(KY){if(w<0)KY(0);else KY(r(u,CY*w+232,CY*w+302),P[w+1].tone)}kick()}
K.skini(S,{telos:1,grapse:grapse});
/* phone and still version: one under the other */
if(!DESK||RED)P.forEach(function(p){new IntersectionObserver(function(e){if(e[e.length-1].isIntersecting)p.f.ensure(kick);else p.f.release()},{rootMargin:"60% 0px"}).observe(p.m);
 if(!RED)new IntersectionObserver(function(e){if(e[e.length-1].isIntersecting&&!p.done){p.done=true;p.play=p.i?0:-.28;kick()}},{threshold:.5}).observe(p.m)});
/* ───────── the loop: paint, fish, letters, the figure under the hand */
var lag=0,run=false,last=0,vis=false,ms=16,M={x:-1,y:-1,vx:0,vy:0,t:-9,l:0},sy=scrollY,sv=0;
function kick(){if(!run&&vis&&!D.hidden){run=true;last=performance.now();requestAnimationFrame(loop)}}
var N=LT.map(function(){return{x:0,y:0,a:0,b:0,r:0,c:0}}),LC=[];
function letters(dt,T){if(u>60)return;if(!LC.length||LC.k!==innerWidth){LT.forEach(function(e){e.style.transform=""});LC=LT.map(function(e){var b=e.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2+(pinned()?0:scrollY),b.width]});LC.k=innerWidth}
 var ex=pinned()?u:0;LT.forEach(function(e,i){var c=LC[i],s=N[i],dx=c[0]-M.x,dy=c[1]-M.y,R=Math.max(120,c[2]*1.5),d=Math.sqrt(dx*dx+dy*dy)||1,f=T-M.t<1.6&&M.x>0?Math.exp(-d*d/(R*R)):0;
  sp(s,"x","a",dx/d*f*c[2]*.20,5,dt);sp(s,"y","b",dy/d*f*c[2]*.16-f*c[2]*.10,5,dt);sp(s,"r","c",f*(dx/d)*9,5,dt);
  var q=sm(r(ex,24+i*1.6,40+i*1.6)),w=Math.sin(T*.9+i*.8)*c[2]*.012;e.style.transform="translate3d("+s.x.toFixed(2)+"px,"+(s.y+w-q*H*.34).toFixed(2)+"px,0) rotate("+(s.r-q*(i%2?10:-10)).toFixed(2)+"deg)";e.style.opacity=(1-q).toFixed(3)})}
/* the goldfish of Two Realities. It wanders, follows the hand, and its tail stirs the paint */
var cx=fc.getContext("2d"),fi=new Image(),F={x:-200,y:innerHeight*.62,vx:120,vy:0,ph:0,h:-1,ok:false,s:1};fi.onload=function(){F.ok=true;kick()};if(!RED)fi.src="img/fish.webp";else fc.hidden=true;
function fish(dt,T){var go=pinned()?u<66:scrollY<H*.9;if(!F.ok||!go&&F.x<-260){if(fc.style.visibility!=="hidden")fc.style.visibility="hidden";return}fc.style.visibility="visible";
 var w=innerWidth,h=innerHeight,nb=on.offsetTop+on.offsetHeight,top=nb+h*.06,sz=Math.min(230,Math.max(104,w*.155)),gx=w*(.5+.40*Math.sin(T*.31+1.1)),gy=K.lerp(top,h*.86,.5+.5*Math.sin(T*.47)),mx=105;
 if(M.x>0&&T-M.t<3){gx=M.x+(F.x<M.x?-sz*.5:sz*.5);gy=Math.max(top,M.y);mx=300}if(!go){gx=-500;gy=F.y;mx=620}
 var dx=gx-F.x,dy=gy-F.y,d=Math.sqrt(dx*dx+dy*dy)||1,v=Math.min(mx,d*1.1),k=1-Math.exp(-dt*1.9);F.vx+=(dx/d*v-F.vx)*k;F.vy+=(dy/d*v*.8-F.vy)*k;F.x+=F.vx*dt;F.y+=F.vy*dt;
 var sd=Math.sqrt(F.vx*F.vx+F.vy*F.vy);F.ph+=dt*(3.4+sd*.032);var hd=F.vx>14?-1:F.vx<-14?1:F.s;F.s=hd;F.h+=(hd-F.h)*(1-Math.exp(-dt*5));
 cx.clearRect(0,0,620,520);var n=53,ww=477/n,i,q;for(i=0;i<n;i++){q=i/n;cx.drawImage(fi,i*ww,0,ww+.6,368,60+i*ww,76+(3+17*Math.pow(q,1.6))*Math.sin(F.ph-q*4.2),ww+.6,368)}
 var sc=sz/477,an=Math.atan2(F.vy,Math.abs(F.vx)+60)*.8*(F.s>0?-1:1);fc.style.transform="translate3d("+(F.x-310).toFixed(1)+"px,"+(F.y-260+(pinned()?0:0)).toFixed(1)+"px,0) rotate("+an.toFixed(3)+"rad) scale("+(sc*(Math.abs(F.h)<.16?(F.h<0?-.16:.16):F.h)).toFixed(3)+","+sc.toFixed(3)+")";
 if(U&&sd>20)U.splat((F.x+F.s*sz*.3)/w,F.y/h,F.vx/h*.10,(F.vy/h+Math.cos(F.ph)*.10)*.14,.0022,.03)}
/* before anyone touches anything, one stroke of paint crosses the hair: it shows what the hand can do */
var au=0;
function auto(dt){var f=P[0].f;if(RED||au>1||!f.g||u>70||M.l){return}au+=dt/2.3;var q=sm(r(au,.22,1));if(q>0&&q<1){f.hand(.37+.36*q,.17+.07*Math.sin(q*7),.17);}if(au>=1)f.away()}
function loop(t){run=false;if(!vis||D.hidden)return;var raw=t-last,dt=Math.min(.05,Math.max(.001,raw/1000)),T=t/1000;last=t;ms=raw;
 var y=scrollY;sv=(y-sy)/Math.max(1,H)/dt;sy=y;
 if(U&&(pinned()||y<H*1.1)){var p=P[cur].tone;U.pal=p;U.pm=pinned()?(cur?1:r(u,60,140)*.55):0;U.g=pinned()?[.5,K.lerp(.60,.46,r(u,90,145))]:[.5,.45];U.gr=pinned()?[.40,.50]:[.46,.40];U.glow=pinned()?.92:.9;
  if(Math.abs(sv)>.1){var q=Math.max(-1,Math.min(1,sv*.22));U.splat(.22,.55,0,-q*.35,.03,0);U.splat(.78,.45,0,-q*.35,.03,0)}
  U.frame(dt,raw)}
 letters(dt,T);fish(dt,T);auto(dt);
 var more=false,aw=P[cur].f;if(DESK&&!RED&&aw.g&&T-M.t>2.2&&(au>1||cur)){aw.t.ls=.7;aw.t.lx=aw.g.asp*(.5+.62*Math.sin(T*.55));aw.t.ly=.22+.16*Math.cos(T*.4);aw.t.tx=.014*Math.sin(T*.5);aw.t.ty=.006*Math.cos(T*.4)}P.forEach(function(p){if(p.play!=null){p.play=Math.min(1,p.play+dt/3.4);p.f.set(sm(Math.max(0,p.play)));if(p.play>=1)p.play=null;more=true}if(p.f.step(dt))more=true});
 if(raw>27&&raw<160){if(++lag>20){lag=0;P.forEach(function(p){if(p.f.g&&p.f.g.q>.5){p.f.g.q*=.8;p.f.dirty=true}})}}else if(lag)lag-=.5;
 if(U||more||u<66)kick()}
new IntersectionObserver(function(e){vis=e[e.length-1].isIntersecting;kick()}).observe(pin);D.addEventListener("visibilitychange",kick);
function hand(e){var b=pin.getBoundingClientRect(),x=e.clientX,yy=e.clientY,n=performance.now()/1000,h=innerHeight;if(M.l&&n-M.t<.2){var dt=Math.max(.008,n-M.t),vx=(x-M.x)/dt/h,vy=(yy-M.y)/dt/h,q=Math.hypot(vx,vy),c=q>3?3/q:1;if(U)U.splat(x/innerWidth,(yy-b.top)/(pinned()?h:yg.clientHeight),vx*c*.30,vy*c*.30,.006,Math.min(.42,q*.16))}
 M.x=x;M.y=yy-(pinned()?0:b.top);M.t=n;M.l=1;
 P.forEach(function(p){if(!p.f.g||pinned()&&p.i!==cur)return;var m=p.m.getBoundingClientRect();if(yy<m.top-60||yy>m.bottom+60)return;p.f.hand((x-m.left)/m.width,(yy-m.top)/m.height,.095)});kick()}
if(!RED){pin.addEventListener("pointermove",hand,{passive:true});pin.addEventListener("pointerdown",hand,{passive:true});pin.addEventListener("pointerleave",function(){P.forEach(function(p){p.f.away()});kick()})}
ve.addEventListener("click",function(){var h=S.offsetHeight-innerHeight;scrollTo({top:S.offsetTop+h*228/END,behavior:RED?"auto":"smooth"})});
function xana(){geo="";LC=[];P.forEach(function(p){p.f.dirty=true});requestAnimationFrame(function(){if(pinned())grapse(u/END);kick()})}
addEventListener("resize",xana);if(D.fonts&&D.fonts.ready)D.fonts.ready.then(xana);
/* ───────── Stir the sky: the whole painting, liquid, and back to itself */
(function(){var o=D.getElementById("our"),c=o&&o.querySelector("canvas");if(!c||RED||!B)return;var X=null,v=false,rn=false,l=0,q=null,y0=scrollY;
 new IntersectionObserver(function(e){v=e[e.length-1].isIntersecting;if(v&&!X&&!c.dead){X=B.ygri(c,{img:SM(c.dataset.img),full:1,rl:.46,am:.42,sim:128});if(!X){c.dead=1;return}X.ready.then(function(){o.classList.add("gl");go()})}go()},{rootMargin:"15% 0px"}).observe(o);
 function go(){if(!rn&&v&&X){rn=true;l=performance.now();requestAnimationFrame(f)}}
 function f(t){rn=false;if(!v||D.hidden)return;var raw=t-l,dt=Math.min(.05,Math.max(.001,raw/1000)),y=scrollY,s=(y-y0)/innerHeight/dt;y0=y;l=t;if(Math.abs(s)>.08){s=Math.max(-1.6,Math.min(1.6,s));X.splat(.3,.5,0,-s*.22,.05,0);X.splat(.72,.5,0,-s*.22,.05,0)}X.frame(dt,raw);go()}
 D.addEventListener("visibilitychange",go);
 o.addEventListener("pointermove",function(e){if(!X)return;var b=c.getBoundingClientRect(),n=performance.now()/1000;if(q&&n-q[2]<.2){var dt=Math.max(.008,n-q[2]),vx=(e.clientX-q[0])/dt/b.height,vy=(e.clientY-q[1])/dt/b.height,m=Math.hypot(vx,vy),k=m>3?3/m:1;X.splat((e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height,vx*k*.30,vy*k*.30,.009,Math.min(.3,m*.1))}q=[e.clientX,e.clientY,n];go()},{passive:true})})();
/* ───────── the heads open their worlds when they are seen */
(function(){var k=D.querySelector(".pen");if(!k)return;if(RED)return k.classList.add("in");k.classList.add("w");new IntersectionObserver(function(e,o){if(e[0].isIntersecting){k.classList.add("in");o.disconnect()}},{threshold:.35}).observe(k)})();
})();
