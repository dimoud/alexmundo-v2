/* First page. The name stands whole; then four acts. In each one: the word alone → it steps aside → the sculpture rises in
 * bare plaster → paint runs down and gives it its colour → a wave of paint carries us to the next. A word is never behind a figure.
 * Units are screens/100 (u). Act i starts at 225·i: word 48–80 · aside 90–145 · paint 148–225 · wave 232–302, change at 267.
 * Phone: the same acts one under the other, each painted once when it is seen, or by the finger.
 * In both, whoever simply waits 2 seconds sees the colour start by itself. */
(function(){"use strict";
var D=document,K=window.SkiniKylisis,B=window.Bogia,Z=window.Zontana,S=D.getElementById("skini");if(!K||!S||!Z)return;
D.documentElement.classList.add("js-ok");
var SM=function(u){return innerWidth<900?u.replace(".webp","-800.webp"):u},$=function(s,r){return(r||S).querySelector(s)},$$=function(s,r){return[].slice.call((r||S).querySelectorAll(s))},r=K.range,eo=K.easeOut,sm=K.smooth,sp=Z.spring,RED=Z.red,DESK=Z.desk,CY=225,END=920;
var pin=$(".sk-pin"),on=$(".on"),LT=$$(".on i"),eis=$(".eis"),ve=$(".ss-velos"),pz=$(".pz"),yg=$(".yg"),fc=$(".psari");
function gr(l){return $$(".ln",l).reduce(function(a,s){var t=s.textContent;s.textContent="";Array.from(t).forEach(function(x){var g=D.createElement("span");g.className="gr";g.textContent=x;s.appendChild(g);a.push(g)});return a},[])}
var P=$$(".pra").map(function(e,i){var l=$(".lx",e);return{e:e,l:l,m:$(".mf",e),z:$(".lz",e),zn:e.dataset.z.split(",").map(Number),tone:JSON.parse(e.dataset.tone),gr:gr(l),f:new Z.Figure($(".mf",e),0),i:i}});
if(RED)P.forEach(function(p){p.f.k=1});
var U=RED?null:B&&B.ygri(yg,{img:SM(yg.dataset.img),rl:.22,am:.05}),KY=DESK&&B&&!RED?B.kyma($(".ky")):null;if(!U)S.classList.add("no-yg");
var pinned=function(){return S.classList.contains("sk-kylisi")},u=0,geo="",W=innerWidth,H=innerHeight,cur=0;
function op(e,v){e.style.opacity=v>=1?"1":v.toFixed(3);e.style.visibility=v<=0?"hidden":"visible"}
function lexi(g,a,b){var n=g.length;g.forEach(function(x,i){var p=eo(r(a,i/n*.35,i/n*.35+.65)),q=sm(r(b,i/n*.45,i/n*.45+.55));x.style.transform="translate3d(0,"+((1-p)*26-q*26).toFixed(2)+"%,0)";op(x,p*(1-q))})}
function metra(){var k=innerWidth+"x"+innerHeight;if(k===geo)return;geo=k;W=innerWidth;H=innerHeight;var nb=on.offsetTop+on.offsetHeight;
 P.forEach(function(p){p.l.style.transform="none";var lw=p.l.offsetWidth,lh=p.l.offsetHeight,lx=p.l.offsetLeft,ly=p.l.offsetTop,mw=p.m.offsetWidth,mh=p.m.offsetHeight,mt=H-mh-parseFloat(getComputedStyle(p.m).bottom),L=p.z.querySelector(".a").offsetLeft;
  var fl=W/2-mw/2+p.zn[0]*mw,room=fl-L-Math.max(24,W*.02);p.sc=Math.min(.62,room/lw);p.x0=(W-lw)/2-lx;p.tx=L-lx;p.ty=H*.42-ly-p.sc*lh*.5;p.pe=p.i?H*1.05:Math.max(0,nb+H*.015-mt);p.pw=p.i?p.pe:Math.max(p.pe,ly+lh+H*.02-mt);p.y0=p.i?H*.52-ly-lh/2:0})}
/* Paint has two causes: the scroll, and waiting. After 2 still seconds in front of a figure its colour comes down by itself (5 s);
 * whichever is further ahead is shown, so the two never fight and nothing runs backwards. */
var ANA=2,ROI=5;
function vafi(p){p.f.set(Math.max(p.w||0,p.c?p.a0+(1-p.a0)*sm(p.c):0))}
function fainetai(p){if(pinned()){var q=u-CY*p.i;return p.i===cur&&q<232&&(p.i?q>=134:q<=45||q>=134)}if(!p.see)return false;var b=p.m.getBoundingClientRect();return Math.min(b.bottom,innerHeight)-Math.max(b.top,0)>.45*Math.min(b.height,innerHeight)}
function anamoni(p,raw,mv){if(RED||!p.f.g||p.f.k>=1||(!p.i&&!F.on))return false;if(!p.c){if(mv||!fainetai(p)){p.an=0;return false}p.an=(p.an||0)+Math.min(.25,raw/1000);if(p.an<ANA)return true;p.a0=p.f.k}p.c=Math.min(1,(p.c||0)+Math.min(.05,raw/1000)/(ROI*(1-.6*p.a0)));vafi(p);return true}
function act(p,show,inn,s,pr,near,dn){op(p.e,show);if(show<=0)return;var a=sm(r(s,0,.56)),b=eo(r(s,.5,1));
 p.m.style.transform="translate3d(-50%,"+((1-b)*K.lerp(p.pe,p.pw,dn)).toFixed(1)+"px,0) scale("+(1+near*.06).toFixed(4)+")";
 p.l.style.transform="translate3d("+K.lerp(p.x0,p.tx,a).toFixed(1)+"px,"+K.lerp(p.y0,p.ty,a).toFixed(1)+"px,0) scale("+K.lerp(1,p.sc,a).toFixed(4)+")";
 lexi(p.gr,inn,0);op(p.z,eo(r(s,.7,1)));p.w=pr;vafi(p)}
var clean=true;
function still(){if(clean)return;clean=true;geo="";P.forEach(function(p){[p.e,p.m,p.l,p.z].concat(p.gr).forEach(function(e){["transform","opacity","visibility"].forEach(function(k){e.style[k]=""})})});LT.concat(eis,ve).forEach(function(e){["transform","opacity","visibility"].forEach(function(k){e.style[k]=""})});if(KY)KY(0)}
function grapse(t){if(!pinned())return still();clean=false;metra();u=t*END;var ex=r(u,22,52);op(eis,1-ex);eis.style.transform="translate3d(0,"+(-ex*6).toFixed(2)+"svh,0)";op(on,1-r(u,50,58));eidan();
 var n=P.length,c=0,w=-1,i;for(i=0;i<n-1;i++){if(u>=CY*i+267)c=i+1;var k=r(u,CY*i+232,CY*i+302);if(k>0&&k<1)w=i}
 cur=c;P.forEach(function(p,i){var q=u-CY*i,ok=KY&&KY.ok(),sh=ok?+(i===c):(i===0?1:sm(r(u,CY*(i-1)+250,CY*(i-1)+284)))*(i===n-1?1:1-sm(r(u,CY*i+250,CY*i+284)));
  act(p,sh,r(q,i?52:50,i?84:80),r(q,90,145),r(q,148,225),r(q,120,290),sm(r(u,24,54)));
  if(Math.abs(i-c)<2)p.f.ensure(kick);else p.f.release()});
 if(KY){if(w<0)KY(0);else KY(r(u,CY*w+232,CY*w+302),P[w+1].tone)}kick()}
K.skini(S,{telos:1,grapse:grapse,rythmos:210/END});
/* The page is never held, moved or snapped: the scroll belongs to the visitor and the scene only follows it, smoothly. */
function eidan(){var at=u<=20;P.forEach(function(p,i){if(i<P.length-1&&Math.abs(u-CY*i-228)<9)at=true});ve.classList.toggle("off",!at);pz.classList.toggle("fan",pinned()&&u>40&&u<END-4)}
/* phone and still version: one under the other */
if(!DESK||RED)P.forEach(function(p){new IntersectionObserver(function(e){if(e[e.length-1].isIntersecting)p.f.ensure(kick);else p.f.release()},{rootMargin:"60% 0px"}).observe(p.m);
 p.k=0;if(!RED){new IntersectionObserver(function(e){p.see=e[e.length-1].isIntersecting;kick()},{rootMargin:"20% 0px"}).observe(p.m)}});
/* ───────── the loop: paint, fish, letters, the figure under the hand */
var lag=0,run=false,last=0,vis=false,ms=16,M={x:-1,y:-1,vx:0,vy:0,t:-9,l:0},sy=scrollY,sv=0;
function kick(){if(!run&&vis&&!D.hidden){run=true;last=performance.now();requestAnimationFrame(loop)}}
var N=LT.map(function(){return{x:0,y:0,a:0,b:0,r:0,c:0}}),LC=[];
function letters(dt,T){if(u>60)return;if(!LC.length||LC.k!==innerWidth){LT.forEach(function(e){e.style.transform=""});LC=LT.map(function(e){var b=e.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2+(pinned()?0:scrollY),b.width]});LC.k=innerWidth}
 var ex=pinned()?u:0;LT.forEach(function(e,i){var c=LC[i],s=N[i],dx=c[0]-M.x,dy=c[1]-M.y,R=Math.max(120,c[2]*1.5),d=Math.sqrt(dx*dx+dy*dy)||1,f=T-M.t<1.6&&M.x>0?Math.exp(-d*d/(R*R)):0;
  sp(s,"x","a",dx/d*f*c[2]*.07,2.4,dt);sp(s,"y","b",-f*c[2]*.11,2.4,dt);
  var q=sm(r(ex,20+i*.45,46+i*.45));e.style.transform="translate3d("+s.x.toFixed(2)+"px,"+(s.y-q*H*.10).toFixed(2)+"px,0)";e.style.opacity=(1-q).toFixed(3)})}
/* the goldfish of Two Realities (psari.js). It circles the boy slowly, in front of him and behind him, comes to the hand, and goes on */
var PS=RED||!window.Psari?null:window.Psari(fc),F={st:0,hy:[],hp:[],q:[]},back=null;if(!PS)fc.hidden=true;
function wrap(a){while(a>Math.PI)a-=6.283185;while(a<-Math.PI)a+=6.283185;return a}
/* where the boy stands now, in pixels of the first screen */
function statue(){var m=P[0].m.getBoundingClientRect(),b=pin.getBoundingClientRect();return{x:m.left+m.width/2-b.left,y:m.top+m.height/2-b.top,w:m.width*.62,h:m.height}}
function fish(dt,T){if(!PS||!F.on)return;var w=innerWidth,h=innerHeight,pn=pinned(),go=pn?u<212:scrollY<h*.9,nb=on.offsetTop+on.offsetHeight,L=pn?Math.min(350,Math.max(160,w*.178)):Math.min(260,w*.34),cx=w/2,cy=pn?h*.53:h*.62,Rx=w*(pn?.41:.44),top=pn?K.lerp(nb+L*.40,L*.55,r(u,110,150)):nb+L*.5;
 if(pn&&cur>0&&F.st&&!F.out)F.out=true;
 if(!F.st||(F.out&&go)){F.st=1;F.out=false;F.x=w+L*.56;F.y=cy+h*.05;F.z=-60;F.a=3.35;F.w=0;F.p=0;F.v=.95;F.ph=0;F.am=.5;F.b=0;F.q=[];F.t0=T}
 if(F.out){PS.draw({hide:1,T:T,dx:M.x/w,dy:u*.01});return}
 // where to
 var hd=Math.cos(F.a),hz=-Math.sin(F.a),gx,gy,gz,cru=.36+.05*Math.sin(T*.21),hand=M.g>T&&T-F.t0>1.2,cl=w*.205+L*.62,near=1;
 if(!go){gx=-L*4;gy=F.y;gz=F.z;cru=.95}
 else if(hand){gx=Math.max(L*.3,Math.min(w-L*.3,M.gx+(F.x<M.gx?-1:1)*L*.38));gy=M.gy;gz=pn?190:80;var ex=gx-F.x,ey=gy-F.y,d0=Math.sqrt(ex*ex+ey*ey)/L;near=Math.max(0,Math.min(1,(d0-.12)/.95));cru=.07+.50*near+.80*Math.max(0,Math.min(1,(d0-.9)/2.4))}
 else{var f=Math.atan2(F.z/(F.z>0?250:400),(F.x-cx)/Rx)+.62;gx=cx+Rx*Math.cos(f);gz=(pn?(Math.sin(f)>0?250:400):150)*Math.sin(f);gy=cy+h*.085*Math.sin(T*.19+.6)+h*.05*Math.sin(f*2.);}
 // in front of the boy or behind him: free, every second round; called across, every third time; called onto him, always in front
 var sb=statue(),hw=sb.w*.40,sx=F.x<sb.x?-1:1;
 if(go&&hand){var tx=Math.abs(M.gx-sb.x)<hw?0:M.gx<sb.x?-1:1;if(tx!==F.tx){if(tx&&tx!==sx)F.bk=(F.lb=(F.lb||0)+1)%3===2;else if(!tx)F.bk=false;F.tx=tx}gz=F.bk?-170:(pn?190:80)}
 else if(go){F.tx=9;if(pn)F.bk=F.z<-30;else{var nf=Math.sin(Math.atan2(F.z,(F.x-cx)/Rx));if(F.ls!==undefined&&F.ls!==sx&&Math.abs(F.x-cx)>w*.06){F.lp=(F.lp||0)+1;F.ls=sx}if(F.ls===undefined)F.ls=sx;F.bk=(F.lp||0)%4===2||(F.lp||0)%4===3;gy=F.bk?sb.y+sb.h*.20:Math.max(gy,sb.y+sb.h*.62+L*.3)}}
 var clear=Math.abs(F.x-sb.x)>hw+L*.62||F.y-L*.46>sb.y+sb.h*.47;if(go&&back&&!F.bk&&!clear){if(pn)gx=sb.x+sx*(hw+L*.95);else gy=sb.y+sb.h*.47+L*.62}   // he comes out first, then he crosses in front
 gy=Math.max(top,Math.min(h-L*.42,gy));if(pn&&go&&!hand){var q1=r(u,34,58),q2=sm(r(u,95,145)),sd=sm(r(F.x/w,.28,.70));gy=K.lerp(K.lerp(gy,h*.70,q1),K.lerp(h*.655,Math.min(h*.44,h*.74-L*.95),sd),q2)}
 if(pn&&go&&u>40)F.y+=(gy-F.y)*(1-Math.exp(-dt*.55*r(u,40,90)));
 // turn like a body in water: slow to start, slow to stop
 var e=wrap(Math.atan2(-(gz-F.z),gx-F.x)-F.a),call=hand?1:0,tw=Math.max(-.85-.75*call,Math.min(.85+.75*call,e*(.95+.65*call)))*(.35+.65*Math.max(near,call*Math.min(1,Math.abs(e)))),hor=Math.hypot(gx-F.x,gz-F.z);F.w+=(tw-F.w)*(1-Math.exp(-dt*(1.5+1.3*call)));F.a+=F.w*dt;
 var pt=Math.max(-.30-.35*call,Math.min(.30+.35*call,Math.atan2(F.y-gy,Math.max(hor,L*(1.2-.5*call)))*(.8+.2*call)));F.p+=(pt-F.p)*(1-Math.exp(-dt*1.1));F.v+=(cru*(.86+.14*Math.sin(T*.8))-F.v)*(1-Math.exp(-dt*(.9+.9*call)));
 F.x+=F.v*L*Math.cos(F.a)*Math.cos(F.p)*dt;F.z+=-F.v*L*Math.sin(F.a)*Math.cos(F.p)*dt;F.y+=(-F.v*L*Math.sin(F.p)+(gy-F.y)*(.10*(1-near)+.45*call))*dt;F.y=Math.max(top-L*.1,F.y);F.z=Math.max(-460,Math.min(290,F.z));
 var at=.24+F.v*.85+Math.abs(F.w)*.30;F.am+=(at-F.am)*(1-Math.exp(-dt*1.4));F.ph+=dt*6.2832*(.34+F.v*1.15);F.b+=(-F.w*.62-F.b)*(1-Math.exp(-dt*2));
 if(!go&&F.x<-L*2.2){F.out=true;return}
 // fins remember where the body was
 F.q.push([T,F.a,F.p]);while(F.q.length>2&&F.q[1][0]<T-1.05)F.q.shift();var j=F.q.length-1;for(var i=0;i<10;i++){var t=T-i/9*.95;while(j>0&&F.q[j][0]>t)j--;var A=F.q[j],C=F.q[Math.min(j+1,F.q.length-1)],k=C[0]>A[0]?Math.max(0,Math.min(1,(t-A[0])/(C[0]-A[0]))):0;F.hy[i]=A[1]+(C[1]-A[1])*k-F.a;F.hp[i]=A[2]+(C[2]-A[2])*k-F.p}
 // in front of the boy or behind him; it changes side only where the two do not touch
 clear=Math.abs(F.x-sb.x)>hw+L*.62||F.y-L*.46>sb.y+sb.h*.47;var bk=!!F.bk;if(bk!==back&&(back===null||clear||!go)){back=bk;fc.style.zIndex=bk?0:2}
 PS.draw({x:F.x,y:F.y+Math.sin(T*.9)*L*.012,z:F.z,yaw:F.a+.035*F.am*Math.sin(F.ph+.6),pitch:F.p,roll:F.w*.10,L:L,ph:F.ph,amp:F.am,bend:F.b,T:T,jaw:.28+.28*Math.sin(T*1.9),gill:.5+.5*Math.sin(T*1.9-1.1),row:T*(1.7+1.2*(1-near)),hy:F.hy,hp:F.hp,fog:back?.16+.42*Math.max(0,Math.min(1,-F.z/420)):0,fc:[.13,.30,.38],cam:1500,dx:(M.x>0?M.x/w:.5)*.4,dy:u*.004});
 var g0=P[0].f.g;if(g0&&pn){var b=P[0].m.getBoundingClientRect(),s=back?0:Math.max(0,Math.min(1,F.z/200));g0.sd[0]=(F.x+F.z*.22-b.left)/b.height;g0.sd[1]=(F.y+F.z*.34-b.top)/b.height;g0.sd[2]=L/b.height*.62;g0.sd[3]+=(.42*s-g0.sd[3])*Math.min(1,dt*3);if(g0.sd[3]>.004)P[0].f.dirty=true}
 if(U)U.splat((F.x-Math.cos(F.a)*L*.9)/w,F.y/h,Math.cos(F.a)*F.v*L/h*.016,Math.sin(F.ph)*.004*F.am,.0016,0)}
function loop(t){run=false;if(!vis||D.hidden)return;var raw=t-last,dt=Math.min(.05,Math.max(.001,raw/1000)),T=t/1000;last=t;ms=raw;
 var y=scrollY,mv=Math.abs(y-sy)>1;sv=(y-sy)/Math.max(1,H)/dt;sy=y;
 if(U&&(pinned()||y<H*1.1)){var p=P[cur].tone;U.pal=p;U.pm=pinned()?(cur?1:r(u,60,140)*.55):0;U.g=pinned()?[.5,K.lerp(.60,.46,r(u,90,145))]:[.5,.45];U.gr=pinned()?[.40,.50]:[.46,.40];U.glow=pinned()?.74:.72;
  if(DESK&&Math.abs(sv)>.1){var q=Math.max(-1,Math.min(1,sv*.22));U.splat(.22,.55,0,-q*.018,.04,0);U.splat(.78,.45,0,-q*.018,.04,0)}
  U.frame(dt,raw)}
 letters(dt,T);fish(dt,T);
 var more=false,aw=P[cur].f;if(DESK&&!RED&&aw.g&&T-M.t>2.2&&(cur||aw.k>=1)){aw.t.ls=.7;aw.t.lx=aw.g.asp*(.5+.62*Math.sin(T*.26));aw.t.ly=.22+.16*Math.cos(T*.19);aw.t.tx=.012*Math.sin(T*.24);aw.t.ty=.005*Math.cos(T*.19)}P.forEach(function(p){if(!DESK&&!RED&&p.see&&p.k<1){var mb=p.m.getBoundingClientRect(),vh=innerHeight,wk=p.i?r(mb.top+mb.height*.5,vh*.92,vh*.42):r(y,8,vh*.42);if(wk-p.k>.0008){p.k+=(wk-p.k)*(1-Math.exp(-dt*3.2));if(p.k>.997)p.k=1;p.w=sm(p.k);vafi(p);more=true}}if(anamoni(p,raw,mv))more=true;if(p.f.step(dt))more=true});
 if(raw>27&&raw<160){if(++lag>20){lag=0;P.forEach(function(p){if(p.f.g&&p.f.g.q>.5){p.f.g.q*=.8;p.f.dirty=true}});if(PS&&PS.q>.6)PS.q*=.85}}else if(lag)lag-=.5;
 if(U||more||u<66)kick()}
new IntersectionObserver(function(e){vis=e[e.length-1].isIntersecting;kick()}).observe(pin);D.addEventListener("visibilitychange",kick);
/* the fish goes where it is called: pointer, tap, or a swipe, which sends it on in the same direction */
M.g=0;M.gx=M.gy=0;M.sx=M.sy=0;
function odigos(x,y,s){M.gx=x;M.gy=y;M.g=performance.now()/1000+s;kick()}
function afise(){var n=performance.now()/1000,v=Math.hypot(M.sx,M.sy);if(n-M.t<.15&&v>350){var k=Math.min(.45,innerWidth*.6/v);odigos(Math.max(0,Math.min(innerWidth,M.x+M.sx*k)),Math.max(0,Math.min(innerHeight,M.y+M.sy*k)),8)}M.sx=M.sy=0}
function dax(e){var t=e.touches[0];if(t&&e.touches.length===1&&!pinned())hand({type:"touchmove",clientX:t.clientX,clientY:t.clientY})}
function hand(e){if(e.type==="pointermove"&&e.clientX===M.cx&&e.clientY===M.cy)return;M.cx=e.clientX;M.cy=e.clientY;var b=pin.getBoundingClientRect(),x=e.clientX,yy=e.clientY,n=performance.now()/1000,h=innerHeight;if(M.l&&n-M.t<.2){var dt=Math.max(.008,n-M.t),vx=(x-M.x)/dt/h,vy=(yy-M.y)/dt/h,q=Math.hypot(vx,vy),c=q>3?3/q:1;if(U&&DESK&&e.pointerType==="mouse")U.splat(x/innerWidth,(yy-b.top)/h,vx*c*.025,vy*c*.025,.010,0)}
 var px=M.x,py=M.y,pt=M.t;M.x=x;M.y=yy-(pinned()?0:b.top);if(n-pt<.2&&n>pt){var kk=Math.min(1,(n-pt)*18);M.sx+=((M.x-px)/(n-pt)-M.sx)*kk;M.sy+=((M.y-py)/(n-pt)-M.sy)*kk}else M.sx=M.sy=0;M.t=n;M.l=1;odigos(M.x,M.y,7);
 P.forEach(function(p){if(!p.f.g||pinned()&&p.i!==cur)return;var m=p.m.getBoundingClientRect();if(yy<m.top-60||yy>m.bottom+60)return;p.f.hand((x-m.left)/m.width,(yy-m.top)/m.height,.095)});kick()}
if(!RED){pin.addEventListener("pointermove",hand,{passive:true});pin.addEventListener("pointerdown",hand,{passive:true});pin.addEventListener("touchmove",dax,{passive:true});["touchend","touchcancel"].forEach(function(x){pin.addEventListener(x,afise,{passive:true})});pin.addEventListener("pointerleave",function(){P.forEach(function(p){p.f.away()});kick()})}
ve.addEventListener("click",function(){var h=S.offsetHeight-innerHeight,n=u,g=P.map(function(p,i){return CY*i+228}).filter(function(x){return x>n+12})[0];scrollTo({top:g?S.offsetTop+h*g/END:S.offsetTop+S.offsetHeight,behavior:RED?"auto":"smooth"})});
Z.klisi(function(x,y){if(!vis)return;P.forEach(function(p){if(p.f.g)p.f.klisi(x,y)});kick()});
function xana(){geo="";LC=[];P.forEach(function(p){p.f.dirty=true});requestAnimationFrame(function(){if(pinned())grapse(u/END);kick()})}
addEventListener("resize",xana);if(D.fonts&&D.fonts.ready)D.fonts.ready.then(xana);
/* ───────── opening: nothing is shown before it is ready, then one thing after the other, once */
(function(){var f=D.fonts&&D.fonts.load?Promise.race([D.fonts.load("800 100px Geologica"),new Promise(function(y){setTimeout(y,1600)})]):Promise.resolve(),w=function(ms){return new Promise(function(y){setTimeout(y,ms)})};
 f.then(function(){geo="";LC=[];if(pinned())grapse(K.range(scrollY,S.offsetTop,S.offsetTop+S.offsetHeight-innerHeight));requestAnimationFrame(function(){requestAnimationFrame(function(){S.classList.add("in")})});
  var a=U?U.ready:Promise.resolve(),b=RED?Promise.resolve():new Promise(function(y){P[0].f.ensure(function(){kick();y()});setTimeout(y,6000)});
  a.then(function(){kick();return w(250)}).then(function(){S.classList.add("in2");kick()});
  Promise.all([a,b,w(500)]).then(function(){S.classList.add("in3");F.on=1;kick();return w(900)}).then(function(){S.classList.add("in4");kick()})})})();
/* ───────── Stir the sky: the whole painting, liquid, and back to itself */
(function(){var o=D.getElementById("our"),c=o&&o.querySelector("canvas");if(!c||RED||!B)return;var X=null,v=false,rn=false,l=0,q=null,y0=scrollY;
 new IntersectionObserver(function(e){v=e[e.length-1].isIntersecting;if(v&&!X&&!c.dead){X=B.ygri(c,{img:SM(c.dataset.img),full:1,rl:.30,am:.22,sim:128});if(!X){c.dead=1;return}X.ready.then(function(){o.classList.add("gl");go()})}go()},{rootMargin:"15% 0px"}).observe(o);
 function go(){if(!rn&&v&&X){rn=true;l=performance.now();requestAnimationFrame(f)}}
 function f(t){rn=false;if(!v||D.hidden)return;var raw=t-l,dt=Math.min(.05,Math.max(.001,raw/1000)),y=scrollY,s=(y-y0)/innerHeight/dt;y0=y;l=t;if(Math.abs(s)>.08){s=Math.max(-1.6,Math.min(1.6,s));X.splat(.3,.5,0,-s*.02,.05,0);X.splat(.72,.5,0,-s*.02,.05,0)}X.frame(dt,raw);go()}
 D.addEventListener("visibilitychange",go);
 o.addEventListener("pointermove",function(e){if(!X)return;var b=c.getBoundingClientRect(),n=performance.now()/1000;if(q&&n-q[2]<.2){var dt=Math.max(.008,n-q[2]),vx=(e.clientX-q[0])/dt/b.height,vy=(e.clientY-q[1])/dt/b.height,m=Math.hypot(vx,vy),k=m>3?3/m:1;X.splat((e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height,vx*k*.07,vy*k*.07,.012,Math.min(.06,m*.02))}q=[e.clientX,e.clientY,n];go()},{passive:true})})();
/* ───────── the heads open their worlds when they are seen */
(function(){var k=D.querySelector(".pen");if(!k)return;if(RED)return k.classList.add("in");k.classList.add("w");new IntersectionObserver(function(e,o){if(e[0].isIntersecting){k.classList.add("in");o.disconnect()}},{threshold:.35}).observe(k)})();
})();
