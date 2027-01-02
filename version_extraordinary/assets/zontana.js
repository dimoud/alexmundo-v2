/* Living figures. Every .mf gets a canvas when it comes near and gives it back when it leaves (few contexts at a time).
 * The hand brings light, a little turn of the body, and paint on whatever is still bare plaster. */
(function(W){"use strict";
var D=document,B=W.Bogia,RED=matchMedia("(prefers-reduced-motion:reduce)").matches,DESK=matchMedia("(min-width:1069px) and (hover:hover) and (pointer:fine)").matches;
function sp(o,c,v,g,w,dt){var d=o[c]-g,q=(o[v]+w*d)*dt,e=Math.exp(-w*dt);o[c]=g+(d+q)*e;o[v]=(o[v]-w*q)*e}
/* one figure */
function Figure(el,k){this.el=el;this.img=el.querySelector("img");this.k=k||0;this.g=null;this.s={tx:0,ty:0,lx:0,ly:0,ls:0,a:0,b:0,c:0,d:0,e:0};this.t={tx:0,ty:0,lx:0,ly:0,ls:0};this.dirty=true;this.busy=false;this.last=null}
Figure.prototype={
 ensure:function(done){var f=this;if(f.g||f.busy||f.dead||!B)return;f.busy=true;var i=f.img;i.loading="eager";
  Promise.all([B.load(i.currentSrc||i.src),B.load(f.el.dataset.mf)]).then(function(r){f.busy=false;if(f.gone){f.gone=false;return}var c=D.createElement("canvas");c.setAttribute("aria-hidden","true");f.el.appendChild(c);
   f.g=B.glypto(c,r[0],r[1],{pal:JSON.parse(f.el.dataset.pal),bf:+f.el.dataset.bf||0,k:f.k,lost:function(){f.el.classList.remove("gl");f.g=null;f.dead=true;c.remove();f.el.classList.add("nogl")}});
   if(!f.g){c.remove();f.dead=true;f.el.classList.add("nogl");return}f.cv=c;f.s.lx=f.t.lx=.5*f.g.asp;f.s.ly=f.t.ly=.15;f.draw();requestAnimationFrame(function(){requestAnimationFrame(function(){if(f.g)f.el.classList.add("gl")})});if(done)done(f)},function(){f.busy=false;f.dead=true;f.el.classList.add("nogl")})},
 release:function(){if(this.busy)this.gone=true;if(!this.g)return;this.el.classList.remove("gl");var g=this.g,c=this.cv;this.g=null;setTimeout(function(){g.end();c.remove()},450)},
 set:function(k){if(k!==this.k){this.k=k;this.dirty=true}},
 /* x,y inside the figure 0..1; paint: brush size or 0 */
 hand:function(x,y,paint){if(!this.g)return;this.ht=performance.now();var a=this.g.asp;this.t.lx=x*a;this.t.ly=y;this.t.ls=1;this.t.tx=(x-.5)*.055/Math.max(.6,a);this.t.ty=(y-.5)*.03;
  if(paint&&x>-.05&&x<1.05&&y>-.05&&y<1.05){var l=this.last,n=1,i;if(l)n=Math.min(14,Math.max(1,Math.ceil(Math.hypot((x-l[0])*a,y-l[1])/(paint*.35))));for(i=1;i<=n;i++)this.g.brush(l?l[0]+(x-l[0])*i/n:x,l?l[1]+(y-l[1])*i/n:y,paint);this.last=[x,y];this.dirty=true}else this.last=null},
 /* dx,dy -1..1 from the way the phone leans: the lamp moves, the body turns a little; a finger on the figure comes first */
 klisi:function(dx,dy){if(!this.g||performance.now()-(this.ht||-9e9)<1600)return;var a=this.g.asp;this.t.lx=.5*a+Math.max(.62*a,.5)*dx;this.t.ly=.24+.42*dy;this.t.ls=.85;this.t.tx=dx*.026/Math.max(.6,a);this.t.ty=dy*.013},
 away:function(){this.t.ls=0;this.t.tx=this.t.ty=0;this.last=null},
 draw:function(){var g=this.g,s=this.s;if(!g)return;g.k=this.k;g.tx=s.tx;g.ty=s.ty;g.lx=s.lx;g.ly=s.ly;g.ls=s.ls;g.draw();this.dirty=false},
 step:function(dt){if(!this.g)return false;var s=this.s,t=this.t;sp(s,"tx","a",t.tx,2.2,dt);sp(s,"ty","b",t.ty,2.2,dt);sp(s,"lx","c",t.lx,2.8,dt);sp(s,"ly","d",t.ly,2.8,dt);sp(s,"ls","e",t.ls,2.2,dt);
  var m=Math.abs(s.tx-t.tx)*20+Math.abs(s.ty-t.ty)*20+Math.abs(s.lx-t.lx)+Math.abs(s.ly-t.ly)+Math.abs(s.ls-t.ls)>.004;if(m||this.dirty)this.draw();return m}};
/* The phone as a lamp. The way it is held becomes the middle, slowly, so nobody has to hold it in a special way. */
var KL={f:[],x:0,y:0,b:null,g:null,t:0,on:false},DO=W.DeviceOrientationEvent,KK="am2-tilt";
function wr(d){return d>180?d-360:d<-180?d+360:d}
function gyro(e){if(e.gamma==null||e.beta==null||D.hidden)return;var a=screen.orientation?screen.orientation.angle:W.orientation||0,g=e.gamma,b=e.beta,n=e.timeStamp/1000,x,y;if(a===90){x=b;y=-g}else if(a===270||a===-90){x=-b;y=g}else{x=g;y=b}
 if(KL.g==null||a!==KL.a||n-KL.t>2){KL.g=x;KL.b=y;KL.a=a}else{var k=1-Math.exp(-(n-KL.t)/9);KL.g+=wr(x-KL.g)*k;KL.b+=wr(y-KL.b)*k}KL.t=n;
 var l=function(v){v=wr(v)/24;return v/Math.sqrt(1+v*v)},nx=l(x-KL.g),ny=l(y-KL.b);if(Math.abs(nx-KL.x)+Math.abs(ny-KL.y)<.006)return;KL.x=nx;KL.y=ny;KL.f.forEach(function(f){f(nx,ny)})}
function anoixe(){if(KL.on)return;KL.on=true;addEventListener("deviceorientation",gyro,{passive:true})}
function klisi(f){KL.f.push(f)}
if(!RED&&DO&&matchMedia("(pointer:coarse)").matches&&B&&W.WebGL2RenderingContext){if(typeof DO.requestPermission!=="function")anoixe();else{/* iPhone answers only after a touch: then, and only then, the button appears */
 var st=null;try{st=localStorage.getItem(KK)}catch(e){}var kb=D.createElement("button"),at=D.querySelector(".sg .mf,.p2 .mf,.ch .mf");kb.type="button";kb.className="bt klb";kb.textContent="Tilt for light";
 var zita=function(){return DO.requestPermission().then(function(r){kb.hidden=true;try{localStorage.setItem(KK,r)}catch(e){}if(r==="granted")anoixe()})};kb.addEventListener("click",function(){zita().catch(function(){kb.hidden=true})});
 var deixe=function(){if(at)at.insertAdjacentElement("afterend",kb)};if(st!=="denied")zita().catch(deixe)}}
W.Zontana={Figure:Figure,spring:sp,desk:DESK,red:RED,klisi:klisi};
if(!B||!W.WebGL2RenderingContext){[].slice.call(D.querySelectorAll(".mf")).forEach(function(e){e.classList.add("nogl")});return}
/* figures outside the opening scene */
var VT=D.documentElement.classList.contains("vt"),L=[].slice.call(D.querySelectorAll(".ch .mf,.er1 .mf")).map(function(e){var ch=e.closest(".ch"),f=new Figure(e,ch&&!RED&&!(VT&&ch.classList.contains("sg"))?0:1);f.ch=ch;f.sg=!!ch&&ch.classList.contains("sg");f.box=ch||e.closest(".er1");return f}),run=false,last=0,vh=innerHeight;
function wake(){if(!run){run=true;last=performance.now();requestAnimationFrame(loop)}}
function loop(t){var dt=Math.min(.05,Math.max(.001,(t-last)/1000)),m=false;last=t;L.forEach(function(f){if(f.play!=null){f.play=Math.min(1,f.play+dt/5);var pl=Math.max(0,f.play);f.set(pl*pl*(3-2*pl));if(f.play<1)m=true;else f.play=null}if(f.want!=null){var d=f.want-f.k;if(Math.abs(d)>.0008){f.set(f.k+d*(1-Math.exp(-dt/.30)));m=true}else if(d){f.set(f.want)}}if(f.step(dt))m=true});if(m)requestAnimationFrame(loop);else run=false}
L.forEach(function(f){
 if(f.ch){/* sculpture page: each chapter takes its colour while it crosses the screen */
  new IntersectionObserver(function(e){if(e[e.length-1].isIntersecting)f.ensure(function(){if(f.sg&&!RED&&!VT&&!f.done){f.done=true;f.play=-.16}prog(f);wake()});else f.release()},{rootMargin:"70% 0px"}).observe(f.box);
  if(!DESK&&!RED&&!f.sg)new IntersectionObserver(function(e,o){if(e[e.length-1].isIntersecting&&!f.done){f.done=true;f.play=0;wake()}},{threshold:.45}).observe(f.el)}
 if(!DESK&&!f.ch)return;
 f.box.addEventListener("pointerenter",function(){if(!f.ch){clearTimeout(f.bye);f.ensure(wake)}});
 f.box.addEventListener("pointermove",function(e){var r=f.el.getBoundingClientRect();f.hand((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,f.ch?.085:0);wake()},{passive:true});
 f.box.addEventListener("pointerleave",function(){f.away();wake();if(!f.ch)f.bye=setTimeout(function(){f.release()},1400)})});
klisi(function(x,y){var w=false;L.forEach(function(f){if(f.ch&&f.g){f.klisi(x,y);w=true}});if(w)wake()});
function prog(f){if(!f.ch||f.sg||RED||!DESK)return;var r=f.ch.getBoundingClientRect();f.want=Math.max(0,Math.min(1,(vh*.62-r.top)/(vh*.86)))}
if(DESK)addEventListener("scroll",function(){var w=false;L.forEach(function(f){if(f.ch&&f.g){prog(f);w=true}});if(w)wake()},{passive:true});
addEventListener("resize",function(){vh=innerHeight;L.forEach(function(f){f.dirty=true});wake()});
})(window);
