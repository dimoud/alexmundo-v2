/* Momentum. One loop, one kind of motion: a critically damped spring follows the scroll, so things start softly,
   glide and settle, forwards and backwards. Heavier things (smaller w) arrive later. Desktop with a mouse only. */
(function(){"use strict";
var D=document,$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))},AM=window.AM=window.AM||{on:[]};
if(!matchMedia("(min-width:1069px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)").matches)return;
D.documentElement.classList.add("ormi");
var it=[],ck=function(v){return v<0?0:v>1?1:v},T=function(e,x,y){e.style.transform=Math.abs(x)+Math.abs(y)<.05?"":"translate3d("+x.toFixed(1)+"px,"+y.toFixed(1)+"px,0)"};
/* o: k share of the screen the arrival takes, w spring, full = progress over the whole crossing (parallax) */
function add(e,f,o){o=o||{};it.push({e:e,f:f,k:o.k||.5,w:o.w||5,full:o.full,a:o.a||e})}
function from(e,x,y,o){add(e,function(p){var q=1-p;T(e,x*q,y*q);if(o&&o.fade)e.style.opacity=ck(p*1.7).toFixed(3)},o)}
/* titles and their lines meet in the middle */
$$(".sh").forEach(function(s){var h=s.children[0],p=s.children[1];from(h,-150,0,{fade:1,a:s,w:5});if(p)from(p,150,0,{fade:1,a:s,w:4.2})});
$$(".nb").forEach(function(s){from(s.children[0],-130,0,{fade:1,a:s});from(s.children[1],130,0,{fade:1,a:s,w:4.2})});
$$(".gr4 h2").forEach(function(h){from(h,-120,0,{fade:1})});
$$(".ce").forEach(function(c){if(!c.closest(".em"))from(c,0,56,{fade:1,k:.34})});
/* cards close like a zip; while the page runs, the columns trail behind it by a different amount */
$$(".grid").forEach(function(g){var right=!!g.closest(".wg");$$(":scope>li",g).forEach(function(l){var s={};add(l,function(p,v){var c=s.c||0,q=1-p,m=Math.abs(c);T(l,(right?70+60*(c+1.3):c*120)*q,(90-26*m)*q+v*(m<.34?46:18))},{w:5.4-.5*(it.length%3),k:.6});it[it.length-1].geo=function(){s.c=(l.offsetLeft+l.offsetWidth/2-g.offsetLeft-g.offsetWidth/2)/(g.offsetWidth/2)*1.3}})});
$$(".wb").forEach(function(b){from(b,-120,40,{k:.6})});
/* sculptures stand in front of their own name: name and figure move at different speeds */
$$(".ch").forEach(function(c){var h=c.querySelector(".cb"),i=c.querySelector("img"),sp=$$("span",h);add(i,function(p){var q=p-.5;i.style.transform="translate3d(0,"+(-q*150).toFixed(1)+"px,0) scale("+(1.1-Math.abs(q)*.34).toFixed(4)+")"},{full:1,a:c,w:4.2});sp.forEach(function(s,j){add(s,function(p){s.style.transform="translate3d("+((j%2?1:-1)*(.5-p)*(sp.length>1?46:30)).toFixed(2)+"vw,0,0)"},{full:1,a:c,w:3.8})})});
$$(".tri li").forEach(function(l,j){from(l,(j-1)*150,j===1?120:40,{a:l.parentNode,k:.7,w:5.2-.5*(j===1)})});
/* photographs drift inside their frames */
$$(".sc .ph img,.wa .ph img,.pr .ph img").forEach(function(i){add(i,function(p){i.style.transform="translate3d(0,"+((p-.5)*7).toFixed(2)+"%,0) scale(1.075)"},{full:1,a:i.parentNode,w:4})});
$$(".si img,.im img").forEach(function(i){add(i,function(p){i.style.transform="translate3d(0,"+((p-.5)*13).toFixed(2)+"%,0) scale(1.14)"},{full:1,a:i.parentNode,w:3.6})});
$$(".ti").forEach(function(t){add(t,function(p){t.style.transform="translate3d(0,"+((p-.5)*90).toFixed(1)+"px,0)"},{full:1,w:4});});
$$("[data-zoom] img").forEach(function(i){add(i,function(p){i.style.transform="scale("+(2.3-1.3*p).toFixed(4)+")"},{k:.95,w:4,a:i.parentNode})});
/* studio: picture and words come from opposite sides and meet */
$$(".rw").forEach(function(r){var d=r.classList.contains("rv")?1:-1;from(r.querySelector(".im"),d*170,0,{a:r,k:.6});$$(".tx>*",r).forEach(function(t,j){from(t,-d*(130+50*j),0,{a:r,k:.6,fade:1,w:5.2-.6*j})})});
$$(".sx>*").forEach(function(t,j){from(t,-(120+60*j),0,{a:t.parentNode,fade:1,w:5.2-.6*j})});
/* work page, contact, questions, footer */
$$(".gl li").forEach(function(l,j){if(j)from(l,0,110,{k:.55,w:4.6})});
$$(".ct>*,.cg>*").forEach(function(b,j){from(b,j?140:-140,0,{fade:1})});
$$(".fq>details").forEach(function(d,j){from(d,j%2?90:-90,0,{fade:1,k:.36})});
$$(".ft>*").forEach(function(f,j){from(f,0,46+16*j,{a:f.parentNode,k:.3,w:5.6-.5*j})});
/* the shirts are pushed along by the scroll */
var kar=D.getElementById("kar");if(kar)AM.on.push(function(v){kar.style.setProperty("--vx",(-v*70).toFixed(1)+"px")});
/* loop */
var vh=innerHeight,dh=0,run=false,last=0,ly=scrollY,V=0,vv=0,first=true;
function geo(){vh=innerHeight;dh=D.documentElement.scrollHeight;it.forEach(function(s){var y=0,e=s.a;while(e){y+=e.offsetTop;e=e.offsetParent}s.y=y;s.h=s.a.offsetHeight;if(s.geo)s.geo()})}
function goal(s,y){if(s.full)return ck((y+vh-s.y)/(vh+s.h));if(s.y<vh*.96)return 1;return ck((y+vh-s.y)/Math.min(vh*s.k,Math.max(60,dh-s.y)))}
function step(o,c,v,g,w,dt){var d=o[c]-g,q=(o[v]+w*d)*dt,e=Math.exp(-w*dt);o[c]=g+(d+q)*e;o[v]=(o[v]-w*q)*e}
var S={c:0,v:0};
function frame(t){run=false;var dt=last?Math.min(.05,Math.max(.001,(t-last)/1000)):1/60,y=scrollY,more=false;last=t;
 var g=Math.max(-1,Math.min(1,(y-ly)/dt/1900));ly=y;step(S,"c","v",g,7,dt);V=Math.abs(S.c)<.0015&&!g?0:S.c;if(V||S.v*S.v>1e-5)more=true;
 AM.on.forEach(function(f){f(V)});
 it.forEach(function(s){if(y+vh*1.3<s.y||y>s.y+s.h+vh*.3){s.c=undefined;return}
  var g=goal(s,y);if(s.c===undefined){s.c=first&&!s.full&&s.y<vh?0:g;s.v=0}
  step(s,"c","v",g,s.w,dt);if(Math.abs(g-s.c)<.0004&&Math.abs(s.v)<.0015){s.c=g;s.v=0}else more=true;s.f(ck(s.c),V)});
 first=false;if(more)rq();else last=0}
function rq(){if(!run){run=true;requestAnimationFrame(frame)}}
geo();["load","resize"].forEach(function(e){addEventListener(e,function(){geo();rq()})});addEventListener("scroll",rq,{passive:true});
if(window.ResizeObserver)new ResizeObserver(function(){geo();rq()}).observe(D.body);rq()})();
