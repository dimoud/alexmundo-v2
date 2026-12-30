/* The three scroll scenes of the home page. Desktop only follows the scroll; elsewhere the still frame is shown.
   Hero: 0.00-0.18 title leaves · 0.06-0.46 the goldfish swims out · 0.42-0.60 question · 0.50-0.86 camera opens · 0.80-1 caption.
   Minds: one drawing per fifth. A circle opens from the crown, then the world grows upwards. */
(function(){"use strict";
var K=window.SkiniKylisis,$=function(s,r){return(r||document).querySelector(s)},el=$("#skini");if(!K||!el)return;
var r=K.range,sm=K.smooth,lerp=K.lerp,pin=$(".sk-pin",el),kos=$(".kos",el),ka=$(".ka",el),kb=$(".kb",el),cv=$(".fish",el),t1=$(".h1",el),t2=$(".h2",el),t3=$(".h3",el),vel=$(".ss-velos",el);
/* where the close-up sits inside the full photograph (measured by image registration) */
var S=.269318,TX=.361931,TY=.04965,AR=2600/1722,Z0=1/S,W=0,H=0,bw=0,o0,o1,y0,left;
var FX=.683847,FY=.500613,FW=.096794,FH=368/477;
function size(){W=pin.clientWidth;H=pin.clientHeight;bw=H*AR;kos.style.width=bw+"px";left=.685*W-.53*bw;o0=left-Z0*TX*bw;y0=-Z0*TY*H;o1=.7*W-.4955*bw;ka.style.transform="translate("+TX*bw+"px,"+TY*H+"px) scale("+S+")"}
function size0(){if(!W||W!==pin.clientWidth)size()}
function show(e,a,y){e.style.opacity=a;e.style.visibility=a<.01?"hidden":"visible";e.style.transform=y}
var p0=0;
var MOB=matchMedia('(max-width:900px)');
function draw(p){p0=p;if(MOB.matches){[t1,t2,t3].forEach(function(e){e.style.cssText=''});return}size0();
 var k=sm(r(p,.5,.86)),z=Math.pow(Z0,1-k),q=(Z0-z)/(Z0-1);
 kos.style.transform="translate("+lerp(o0,o1,q).toFixed(2)+"px,"+(y0*(1-q)).toFixed(2)+"px) scale("+z.toFixed(4)+")";
 var f=r(k,.002,.12);ka.style.setProperty('--m',(26*f).toFixed(1)+'%');kb.style.opacity=(.62*f+.38*sm(r(z,3,1.5))).toFixed(3);
 ka.style.opacity=(1-sm(r(z,2.5,1.35))).toFixed(3);
 var a=sm(r(p,.06,.17));show(t1,(1-a).toFixed(3),"translateY(-50%) translateX("+(-40*a).toFixed(1)+"px)");
 a=sm(r(p,.38,.46));var b=sm(r(p,.6,.68));show(t2,(a*(1-b)).toFixed(3),"translateY("+(24*(1-a)-24*b).toFixed(1)+"px)");
 a=sm(r(p,.78,.88));show(t3,a.toFixed(3),"translateY("+(24*(1-a)).toFixed(1)+"px)");
 swim(p)}
/* route of the fish: always forwards, to the left, closer to us in the middle */
function swim(p){var u=r(p,.04,.47);cv.style.visibility=u>=1?"hidden":"visible";
 var e=sm(u)*.55+u*.45,x=[left+FX*bw,.6*W,.36*W,-.42*W],y=[FY*H,.2*H,.72*H,.3*H],m=1-e;
 var bx=m*m*m*x[0]+3*m*m*e*x[1]+3*m*e*e*x[2]+e*e*e*x[3],by=m*m*m*y[0]+3*m*m*e*y[1]+3*m*e*e*y[2]+e*e*e*y[3];
 var dx=3*(m*m*(x[1]-x[0])+2*m*e*(x[2]-x[1])+e*e*(x[3]-x[2])),dy=3*(m*m*(y[1]-y[0])+2*m*e*(y[2]-y[1])+e*e*(y[3]-y[2]));
 var s=FW*bw/477*(1+2.1*sm(r(e,.05,.6))),g=-Math.atan2(dy,-dx)*.55*sm(r(e,0,.2));
 cv.style.transform="translate("+(bx-60*s).toFixed(2)+"px,"+(by-76*s).toFixed(2)+"px) scale("+s.toFixed(4)+") translate(250px,260px) rotate("+(g*57.3).toFixed(2)+"deg) translate(-250px,-260px)";sp=u>0&&u<1?1.5:1}
/* the body bends in vertical slices: still at the head, wide at the tail */
var cx=cv.getContext("2d"),im=new Image(),ph=0,sp=1,last=0,run=false,on=false;
function fish(){cx.clearRect(0,0,620,520);var n=53,w=477/n,i,x,k,a;for(i=0;i<n;i++){x=i*w;k=i/n;a=15*Math.pow(k,1.7);cx.drawImage(im,x,0,w+.6,368,60+x,76+a*Math.sin(ph-k*4.2),w+.6,368)}}
function loop(t){if(!on||p0>.48||document.hidden){run=false;return}ph+=Math.min(.05,(t-last)/1000)*4.6*sp;last=t;fish();requestAnimationFrame(loop)}
function go(){if(!run&&on&&im.naturalWidth&&K.isDesktop()){run=true;last=performance.now();requestAnimationFrame(loop)}}
im.onload=function(){fish();go()};im.src="img/fish.webp";
new IntersectionObserver(function(e){on=e[0].isIntersecting;go()}).observe(pin);addEventListener("scroll",go,{passive:true});document.addEventListener("visibilitychange",go);
size();K.skini(el,{grapse:draw,telos:0});addEventListener("resize",function(){size();draw(p0)});
var idle;addEventListener("scroll",function(){vel.classList.add("off");clearTimeout(idle);idle=setTimeout(function(){if(p0<.95)vel.classList.remove("off")},1800)},{passive:true});
vel.addEventListener("click",function(){var top=el.offsetTop,L=el.offsetHeight-innerHeight,st=[.5,.93,1.3],n=st.filter(function(x){return x>p0+.04})[0];scrollTo({top:n>1?top+el.offsetHeight:top+L*n,behavior:"smooth"})});
/* minds */
var m=$("#minds"),mk=[].slice.call(m.querySelectorAll(".mk")),N=mk.length;
K.skini(m,{telos:1,grapse:function(p){if(!m.classList.contains("sk-kylisi")){mk.forEach(function(l){l.style.clipPath=l.style.visibility="";$(".ma",l).style.removeProperty("--g")});return}
 var u=p*N;mk.forEach(function(l,i){var e=i?sm(r(u,i-.12,i+.4)):1,g=i?r(u,i+.08,i+.72):r(u,.02,.6),c=parseFloat(l.style.getPropertyValue("--k")),nx=i<N-1?r(u,i+1-.12,i+1.4):0;
  var vis=e>0&&nx<1;l.style.visibility=vis?"visible":"hidden";if(!vis)return;
  l.style.clipPath=e<1?"circle("+(78*e).toFixed(2)+"vmax at 50% 47%)":"none";
  $(".ma",l).style.setProperty("--g",(c+(112-c)*sm(g)).toFixed(2)+"%")})}});
window.Karouzel&&Karouzel($("#kar"),{roi:26,dir:1},"T-shirts")})();
