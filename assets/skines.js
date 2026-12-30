/* The three scroll scenes of the home page. Desktop only follows the scroll; elsewhere the still frame is shown.
   Hero: 0.00-0.18 title leaves · 0.06-0.46 the goldfish swims out · 0.42-0.60 question · 0.50-0.86 camera opens · 0.80-1 caption.
   Minds: one drawing per fifth. A circle opens from the crown, then the world grows upwards. */
(function(){"use strict";
var K=window.SkiniKylisis,$=function(s,r){return(r||document).querySelector(s)},el=$("#skini");if(!K||!el)return;
var r=K.range,sm=K.smooth,lerp=K.lerp,pin=$(".sk-pin",el),kos=[].slice.call(el.querySelectorAll(".kos")),ka=$(".ka",el),kb=$(".kb",el),cv=$(".fish",el),t1=$(".h1",el),t2=$(".h2",el),t3=$(".h3",el),vel=$(".ss-velos",el);
/* where the close-up sits inside the full photograph (measured by image registration) */
var S=.269318,TX=.361931,TY=.04965,AR=2600/1722,Z0=1/S,W=0,H=0,bw=0,o0,o1,y0,left;
var FX=.683847,FY=.500613,FW=.096794,FH=368/477;
function size(){W=pin.clientWidth;H=pin.clientHeight;bw=H*AR;kos.forEach(function(e){e.style.width=bw+"px"});left=.5*W-.545*bw;o0=left-Z0*TX*bw;y0=-Z0*TY*H;o1=.7*W-.4955*bw;ka.style.transform="translate("+TX*bw+"px,"+TY*H+"px) scale("+S+")"}
function size0(){if(!W||W!==pin.clientWidth)size()}
function show(e,a,y){e.style.opacity=a;e.style.visibility=a<.01?"hidden":"visible";e.style.transform=y}
var p0=0,t1p=[t1.children[0],t1.children[1]],LA=[].slice.call(el.querySelectorAll('h1 .b1 i')),LM=[].slice.call(el.querySelectorAll('.front .b2 i')),M={x:0,y:0,a:0,b:0,gx:0,gy:0};
var MOB=matchMedia('(max-width:900px)');
function draw(p){p0=p;if(MOB.matches){[t1,t2,t3].concat(LA,LM,t1p).forEach(function(e){e.style.transform=e.style.opacity=e.style.visibility=''});return}size0();
 var k=sm(r(p,.5,.86)),z=Math.pow(Z0,1-k),q=(Z0-z)/(Z0-1);
 var kt="";kt="translate("+(lerp(o0,o1,q)-14*M.x*(1-q)).toFixed(2)+"px,"+(y0*(1-q)).toFixed(2)+"px) scale("+z.toFixed(4)+")";kos.forEach(function(e){e.style.transform=kt});
 var f=r(k,.002,.12);ka.style.setProperty('--m',(26*f).toFixed(1)+'%');kb.style.opacity=(.62*f+.38*sm(r(z,3,1.5))).toFixed(3);
 ka.style.opacity=(1-sm(r(z,2.5,1.35))).toFixed(3);
 var a=sm(r(p,.06,.17));show(t1,(1-a).toFixed(3),"translateY(-50%)");t1p.forEach(function(e,i){e.style.transform="translateX("+((i?1:-1)*150*a).toFixed(1)+"px)"});
 LA.forEach(function(e,i){var c=i-1.5,q=sm(r(p,.05+.02*Math.abs(c),.3));e.style.transform="translate("+((c<0?-1:1)*(.5+.12*Math.abs(c))*W*q-10*M.x*(1-q)).toFixed(1)+"px,"+(-.1*H*q).toFixed(1)+"px)"});
 LM.forEach(function(e,i){var c=i-2,q=sm(r(p,.04+.025*Math.abs(c),.26+.03*Math.abs(c)));e.style.transform="translate("+(c*60*q+16*M.x*(1-q)).toFixed(1)+"px,"+(.62*H*q).toFixed(1)+"px)"});
 a=sm(r(p,.38,.46));var b=sm(r(p,.6,.68));show(t2,(a*(1-b)).toFixed(3),"translateX("+(-170*(1-a)-170*b).toFixed(1)+"px)");
 a=sm(r(p,.78,.88));show(t3,a.toFixed(3),"translateX("+(-170*(1-a)).toFixed(1)+"px)");
 swim(p)}
/* route of the fish: always forwards, to the left, closer to us in the middle */
function swim(p){var u=r(p,.04,.47);cv.style.visibility=u>=1?"hidden":"visible";
 var e=sm(u)*.55+u*.45,x=[left+FX*bw,.6*W,.36*W,-.42*W],y=[FY*H,.2*H,.72*H,.3*H],m=1-e;
 var bx=m*m*m*x[0]+3*m*m*e*x[1]+3*m*e*e*x[2]+e*e*e*x[3],by=m*m*m*y[0]+3*m*m*e*y[1]+3*m*e*e*y[2]+e*e*e*y[3];
 var dx=3*(m*m*(x[1]-x[0])+2*m*e*(x[2]-x[1])+e*e*(x[3]-x[2])),dy=3*(m*m*(y[1]-y[0])+2*m*e*(y[2]-y[1])+e*e*(y[3]-y[2]));
 var s=FW*bw/477*(1+2.1*sm(r(e,.05,.6))),g=-Math.atan2(dy,-dx)*.55*sm(r(e,0,.2));
 cv.style.transform="translate("+(bx-60*s+34*M.x).toFixed(2)+"px,"+(by-76*s+26*M.y).toFixed(2)+"px) scale("+s.toFixed(4)+") translate(250px,260px) rotate("+(g*57.3).toFixed(2)+"deg) translate(-250px,-260px)";sp=u>0&&u<1?1.5:1}
/* the body bends in vertical slices: still at the head, wide at the tail */
var cx=cv.getContext("2d"),im=new Image(),ph=0,sp=1,last=0,run=false,on=false;
function fish(){cx.clearRect(0,0,620,520);var n=53,w=477/n,i,x,k,a;for(i=0;i<n;i++){x=i*w;k=i/n;a=15*Math.pow(k,1.7);cx.drawImage(im,x,0,w+.6,368,60+x,76+a*Math.sin(ph-k*4.2),w+.6,368)}}
function loop(t){if(!on||p0>.48||document.hidden){run=false;return}var dt=Math.min(.05,(t-last)/1000),w=3.4;ph+=dt*(4.6*sp+16*Math.abs(AMv));last=t;[['x','a','gx'],['y','b','gy']].forEach(function(q){var d=M[q[0]]-M[q[2]],u=(M[q[1]]+w*d)*dt,e=Math.exp(-w*dt);M[q[0]]=M[q[2]]+(d+u)*e;M[q[1]]=(M[q[1]]-w*u)*e});if(Math.abs(M.x-M.gx)+Math.abs(M.y-M.gy)>.002)draw(p0);fish();requestAnimationFrame(loop)}
function go(){if(!run&&on&&im.naturalWidth&&K.isDesktop()){run=true;last=performance.now();requestAnimationFrame(loop)}}
im.onload=function(){fish();go()};im.src="img/fish.webp";
new IntersectionObserver(function(e){on=e[0].isIntersecting;go()}).observe(pin);addEventListener("scroll",go,{passive:true});document.addEventListener("visibilitychange",go);
pin.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'){M.gx=e.clientX/W*2-1;M.gy=e.clientY/H*2-1}},{passive:true});pin.addEventListener('pointerleave',function(){M.gx=M.gy=0});
var AMv=0;(window.AM=window.AM||{on:[]}).on.push(function(v){AMv=v;m.style.setProperty('--sw',(v*2.4).toFixed(2)+'deg')});
size();K.skini(el,{grapse:draw,telos:0});addEventListener("resize",function(){size();draw(p0)});
var idle;addEventListener("scroll",function(){vel.classList.add("off");clearTimeout(idle);idle=setTimeout(function(){if(p0<.95)vel.classList.remove("off")},1800)},{passive:true});
vel.addEventListener("click",function(){var top=el.offsetTop,L=el.offsetHeight-innerHeight,st=[.5,.93,1.3],n=st.filter(function(x){return x>p0+.04})[0];scrollTo({top:n>1?top+el.offsetHeight:top+L*n,behavior:"smooth"})});
/* the gallery: 0-0.06 title leaves · 0.02-0.9 the walk · 0.9-1 into the lilac wall, which becomes the first drawing */
(function(){var wk=$("#walk"),pn=$(".sk-pin",wk),li=[].slice.call(wk.querySelectorAll(".wk li")),ws=JSON.parse(wk.dataset.works),wt=$(".wt",wk),we=$(".we",wk),A=null,pw=0,ox=0,oy=0,G={x:0,y:0,a:0,b:0,gx:0,gy:0},go2=false,ls=0,vis=false,mh=$(".mh");
if(!K.isDesktop()||!window.Aithousa)return;
try{A=Aithousa(pn,ws,{fish:"img/fish.webp",tint:[169,167,207],stop:function(w,h){return Math.min(376*1.6*h/w,330*1.6)*.95}})}catch(e){A=null}
if(!A)return;wk.classList.add("w3");A.size();mh.classList.add("gone");
function paint(){A.render(pw,G.x,G.y);var a=r(pw,.004,.05);wt.style.opacity=(1-a).toFixed(3);wt.style.visibility=a>=1?"hidden":"visible";wt.style.transform="translateX("+(-120*sm(a)).toFixed(1)+"px)";
 var bx=ws.filter(function(w){return !w.t}).map(function(w){var h=w.h||60,b=A.at(w.x,w.p,-w.z);if(!b)return null;var hw=Math.max((w._w||h*(w.asp||.5))/2,14)*b.s;return {l:b.x-hw,r:b.x+hw,t:b.y-h*b.s,b:b.y,d:b.d}});
 ws.forEach(function(w,i){var e=li[i],q=w.t?A.at(w.x-w.side*4,w.y-(w.h||80)/2-16,-w.z):A.at(w.x,w.p-(w.seat?w.p*.42:16),-w.z+w.d/2+(w.seat?26:1)),d=q?q.d:0,o=q&&A.ready()&&isFinite(q.x+q.y)?Math.min(K.range(d,900,560),K.range(d,60,120)):0;
  if(o)bx.forEach(function(b){if(b&&b.d<d-60&&q.x>b.l-50*q.s*.23*2&&q.x<b.r+50*q.s*.23*2&&q.y+50*q.s*.23>b.t&&q.y<b.b+400)o=0});
  if(o<.02){if(e.style.visibility!=="hidden")e.style.visibility="hidden";return}e.style.visibility="visible";e.style.opacity=o.toFixed(3);e.style.transform="translate3d("+q.x.toFixed(1)+"px,"+q.y.toFixed(1)+"px,0) translate(-50%,0) scale("+Math.min(1.5,q.s*.23).toFixed(3)+")"});
 var c=A.at(0,165,-A.LEN);we.style.opacity=sm(K.range(pw,.8,.9)).toFixed(3);if(c)we.style.transform="translate3d("+c.x.toFixed(1)+"px,"+c.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+(c.s*.52).toFixed(3)+")"}
function tick(t){if(!vis){go2=false;return}var dt=Math.min(.05,(t-ls)/1000),w=3.2;ls=t;[['x','a','gx'],['y','b','gy']].forEach(function(q){var d=G[q[0]]-G[q[2]],u=(G[q[1]]+w*d)*dt,e=Math.exp(-w*dt);G[q[0]]=G[q[2]]+(d+u)*e;G[q[1]]=(G[q[1]]-w*u)*e});paint();if(Math.abs(G.x-G.gx)+Math.abs(G.y-G.gy)>.001)requestAnimationFrame(tick);else go2=false}
function kick(){if(!go2&&vis){go2=true;ls=performance.now();requestAnimationFrame(tick)}}
A.ask=kick;
/* one painting hangs crooked. Point at it and it straightens, for good */
var cr=ws.filter(function(w){return/quality-of-the-sky/.test(w.src)})[0];if(cr){cr.tilt=.075;li[ws.indexOf(cr)].addEventListener("pointerenter",function(){var t0=0;if(!cr.tilt||cr.go)return;cr.go=1;requestAnimationFrame(function f(t){t0=t0||t;var s=(t-t0)/1000,q=5*s;cr.tilt=s>1.6?0:.075*(1+q)*Math.exp(-q);paint();if(cr.tilt)requestAnimationFrame(f)})})}
pn.addEventListener("pointermove",function(e){if(e.pointerType==="mouse"){G.gx=e.clientX/innerWidth*2-1;G.gy=e.clientY/innerHeight*2-1;kick()}},{passive:true});
new IntersectionObserver(function(e){vis=e[0].isIntersecting;kick()}).observe(pn);addEventListener("resize",function(){A.size();kick()});
K.skini(wk,{telos:.3,grapse:function(p){pw=p;if(vis)paint()}})})();
/* minds */
var m=$("#minds"),mk=[].slice.call(m.querySelectorAll(".mk")),N=mk.length;
K.skini(m,{telos:1,grapse:function(p){if(!m.classList.contains("sk-kylisi")){mk.forEach(function(l){l.style.clipPath=l.style.visibility="";$(".ma",l).style.removeProperty("--g");$(".mt",l).style.transform=$(".mp",l).style.transform=""});return}
 var u=p*N;mk.forEach(function(l,i){var e=i?sm(r(u,i-.12,i+.4)):1,g=i?r(u,i+.08,i+.72):r(u,.02,.6),c=parseFloat(l.style.getPropertyValue("--k")),nx=i<N-1?r(u,i+1-.12,i+1.4):0;
  var vis=e>0&&nx<1;l.style.visibility=vis?"visible":"hidden";if(!vis)return;
  l.style.clipPath=e<1?"circle("+(78*e).toFixed(2)+"vmax at 50% 47%)":"none";
  $(".mt",l).style.transform="translateX("+(-150*(1-sm(r(g,0,.6)))).toFixed(1)+"px)";$(".mp",l).style.transform="translateX("+(150*(1-sm(r(g,.1,.75)))).toFixed(1)+"px)";
  $(".ma",l).style.setProperty("--g",(c+(112-c)*sm(g)).toFixed(2)+"%")})}});
/* shirts: let go of a drag and the row keeps gliding */
var kr=$("#kar"),kx=0,kt=0,kv=0,kd=false;kr.addEventListener("pointerdown",function(e){kd=e.pointerType==="mouse";kx=e.clientX;kt=e.timeStamp;kv=0});
addEventListener("pointermove",function(e){if(!kd)return;var d=e.timeStamp-kt;if(d>0){kv=.7*kv+.3*(kx-e.clientX)/d;kx=e.clientX;kt=e.timeStamp}},{passive:true});
addEventListener("pointerup",function(e){if(!kd)return;kd=false;if(e.timeStamp-kt>90||K.reduced||Math.abs(kv)<.08)return;var l=performance.now();(function f(t){if(kd)return;var d=Math.min(50,Math.max(0,t-l));l=t;kr.scrollLeft+=kv*d;kv*=Math.exp(-d/420);if(Math.abs(kv)>.02)requestAnimationFrame(f)})(l)});
window.Karouzel&&Karouzel($("#kar"),{roi:26,dir:1},"T-shirts")})();
