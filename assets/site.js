(function(){"use strict";
var C=window.SITE_CONFIG||{},P=window.PRODUCTS||{},D=document,UP=D.body.dataset.up;
var $=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
var gbp=function(v){return"£"+(v%1?v.toFixed(2):String(v)).replace(/\B(?=(\d{3})+(?!\d))/g,",")},esc=function(t){var d=D.createElement("div");d.textContent=t;return d.innerHTML.replace(/"/g,"&quot;")};
/* cart, kept only in this browser */
var KEY="am2-cart",mem=[];
function load(){try{return JSON.parse(localStorage.getItem(KEY)||"[]").filter(function(x){return x&&P[x.s]&&P[x.s].st})}catch(e){return mem}}
function save(c){mem=c;try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}draw()}
function unit(x){var p=P[x.s],v=p.v.filter(function(v){return v[0].every(function(i){return x.o.indexOf(i)>-1})})[0];return v?v[1]:p.p}
function label(x){return P[x.s].o.map(function(o){var q=o.s.filter(function(k){return x.o.indexOf(k[0])>-1})[0];return q?q[1]:""}).filter(Boolean).join(", ")}
function total(){return load().reduce(function(a,x){return a+unit(x)*x.q},0)}
function draw(){var c=load(),n=c.reduce(function(a,x){return a+x.q},0);$$("[data-count]").forEach(function(e){e.textContent=n;e.hidden=!n});
 var g=$("[data-cart]");if(!g)return;g.hidden=!n;$("[data-empty]").hidden=!!n;$("[data-total]").textContent=gbp(total());
 $(".ls",g).innerHTML=c.map(function(x,i){var p=P[x.s];return'<li class="it" data-i="'+i+'"><img src="'+UP+p.i+'" alt="" width="84" height="105"><a href="'+UP+"product-page/"+x.s+'">'+esc(p.n)+"</a><strong>"+gbp(unit(x)*x.q)+"</strong><small>"+esc([p.k,label(x)].filter(Boolean).join(", "))+'</small><div class="q"><button type="button" data-q="-1" aria-label="One less">–</button><span>'+x.q+'</span><button type="button" data-q="1" aria-label="One more">+</button><button type="button" class="rm">Remove</button></div></li>'}).join("")}
D.addEventListener("click",function(e){var b=e.target.closest(".it button");if(!b)return;var c=load(),i=+b.closest(".it").dataset.i;if(b.dataset.q)c[i].q=Math.max(1,Math.min(99,c[i].q+ +b.dataset.q));else c.splice(i,1);save(c)});
/* product */
var fm=$("[data-product]");
if(fm){var sl=fm.dataset.product,p=P[sl],pick=function(){return $$("fieldset",fm).map(function(f){var r=$("input:checked",f);return r?+r.value:0})};
 fm.addEventListener("change",function(e){$(".er",e.target.closest("fieldset")).textContent="";var o=pick().filter(Boolean);$("[data-price]").textContent=gbp(unit({s:sl,o:o}));var z=$$(".sz");if(z.length>1&&z.some(function(g){return g.dataset.k===e.target.value}))z.forEach(function(g){g.toggleAttribute("hidden",g.dataset.k!==e.target.value)});
  p.o.forEach(function(q){q.s.forEach(function(x){if(String(x[0])===e.target.value&&x[2]!=null&&p.k==="T-shirt"){var li=$$(".gl li")[x[2]];if(li)li.scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"})}})})});
 $(".add",fm).addEventListener("click",function(){var o=pick(),bad=null;$$("fieldset",fm).forEach(function(f,i){if(!o[i]){$(".er",f).textContent="Please choose a "+$("legend",f).textContent.toLowerCase()+".";bad=bad||f}});if(bad){$("input",bad).focus();return}
  var c=load(),h=c.filter(function(x){return x.s===sl&&x.o.join()===o.join()})[0];if(h)h.q=Math.min(99,h.q+1);else c.push({s:sl,o:o,q:1});save(c);
  var b=$(".bar")||D.body.appendChild(D.createElement("div"));b.className="bar";b.setAttribute("role","status");b.innerHTML='<span>Added to cart</span><a class="bt" href="'+UP+'cart-page">View cart</a>';clearTimeout(b.t);b.t=setTimeout(function(){b.remove()},6000)})}
var ds=$(".ds");if(ds){var fit=function(){ds.style.setProperty("--dt",Math.min(96,innerHeight-ds.offsetHeight-24)+"px")};fit();addEventListener("resize",fit);addEventListener("load",fit);ds.addEventListener("toggle",fit,true)}
$$(".gl button").forEach(function(b){b.addEventListener("click",function(){var d=D.createElement("dialog");d.className="lb";d.innerHTML='<img src="'+b.dataset.full+'" alt="'+esc($("img",b).alt)+'"><button type="button" aria-label="Close">×</button>';D.body.appendChild(d);d.addEventListener("click",function(){d.close()});d.addEventListener("close",function(){d.remove()});d.showModal()})});
/* store filter */
$$("[data-f]").forEach(function(b){b.addEventListener("click",function(){$$("[data-f]").forEach(function(x){x.setAttribute("aria-pressed",x===b)});$$("[data-g]").forEach(function(c){c.hidden=!!b.dataset.f&&c.dataset.g!==b.dataset.f})})});
/* header and menu */
var hd=$(".hd"),bg=$(".bg"),ly=scrollY,dark=hd.classList.contains("hd-dark"),hero=$(".hero,.tp");
function menu(o){hd.classList.toggle("open",o);bg.setAttribute("aria-expanded",o);if(o)$(".nx").focus();else if(D.activeElement&&$("#nav").contains(D.activeElement))bg.focus()}
bg.addEventListener("click",function(){menu(true)});$(".nx").addEventListener("click",function(){menu(false)});D.addEventListener("keydown",function(e){if(e.key==="Escape"&&hd.classList.contains("open"))menu(false)});
D.addEventListener("click",function(e){if(hd.classList.contains("open")&&!e.target.closest("#nav,.bg"))menu(false)});
var tx=null;D.addEventListener("touchstart",function(e){tx=hd.classList.contains("open")?e.touches[0].clientX:null},{passive:true});D.addEventListener("touchend",function(e){if(tx!==null&&Math.abs(e.changedTouches[0].clientX-tx)>50)menu(false)},{passive:true});
var he=0;function hm(){he=hero?hero.offsetTop+hero.offsetHeight-70:0}hm();addEventListener("load",hm);addEventListener("resize",hm);
function top(){var y=scrollY;if(Math.abs(y-ly)>6){hd.classList.toggle("up",y>ly&&y>120);if(hd.classList.contains("open")&&Math.abs(y-ly)>30)menu(false);ly=y}if(dark)hd.classList.toggle("on",y>he)}
addEventListener("scroll",function(){requestAnimationFrame(top)},{passive:true});top();
/* appear when really on screen */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.2,rootMargin:"0px 0px -6% 0px"});$$("[data-v]").forEach(function(e){io.observe(e)});
/* scroll with momentum (critically damped spring): cards close like a zip, the painting steps back. Reversible, desktop only. */
var DK=matchMedia("(min-width:1069px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
if(DK.matches){var it=[],run=false,ck=function(v){return Math.max(0,Math.min(1,v))};
 $$(".zip").forEach(function(g){var li=$$("li",g);li.forEach(function(l){it.push({b:l,f:function(p){var r=g.getBoundingClientRect(),c=(l.offsetLeft+l.offsetWidth/2-g.offsetLeft-g.offsetWidth/2)/g.offsetWidth*3,o=1-p;l.style.transform=o<.001?"":"translate("+(c*78*o).toFixed(1)+"px,"+((Math.abs(c)<.3?64:22)*o).toFixed(1)+"px)"}})})});
 $$("[data-zoom]").forEach(function(z){var im=$("img",z);it.push({b:z,k:1.25,f:function(p){im.style.transform="scale("+(2.1-1.1*p).toFixed(4)+")"}})});
 var geo=function(){it.forEach(function(s){var y=0,e=s.b;while(e){y+=e.offsetTop;e=e.offsetParent}s.y=y;s.h=s.b.offsetHeight})},fr=function(t){run=false;var y=scrollY,vh=innerHeight,more=false;it.forEach(function(s){if(y+vh*1.4<s.y||y>s.y+s.h+vh*.4){s.c=undefined;return}var g=ck((y+vh-s.y)/(vh*(s.k||.62)));if(s.c===undefined){s.c=g;s.v=0;s.t=0;s.f(g);return}var dt=s.t?Math.min(.05,(t-s.t)/1000):1/60,d=s.c-g,q=(s.v+6*d)*dt,e=Math.exp(-6*dt);s.c=g+(d+q)*e;s.v=(s.v-6*q)*e;if(Math.abs(g-s.c)<.0005&&Math.abs(s.v)<.002){s.c=g;s.t=0}else{s.t=t;more=true}s.f(ck(s.c))});if(more)rq()},rq=function(){if(!run){run=true;requestAnimationFrame(fr)}};
 geo();addEventListener("load",function(){geo();rq()});addEventListener("resize",function(){geo();rq()});addEventListener("scroll",rq,{passive:true});if(window.ResizeObserver)new ResizeObserver(function(){geo();rq()}).observe(D.body);rq()}
/* forms */
$$("form[data-form]").forEach(function(f){var k=f.dataset.form,msg=$(".msg",f);
 function chk(x){var e=D.getElementById(x.getAttribute("aria-describedby")),m=!x.value.trim()?(x.type==="email"?"Please enter your email.":"Please fill in this field."):!x.checkValidity()?"This email does not look right, e.g. name@example.com.":"";if(e)e.textContent=m;x.setAttribute("aria-invalid",!!m);return!m}
 $$("[required]",f).forEach(function(x){x.addEventListener("input",function(){if(x.getAttribute("aria-invalid")==="true")chk(x)})});
 f.addEventListener("submit",function(e){e.preventDefault();if(f.elements._hp.value)return;var bad=$$("[required]",f).filter(function(x){return!chk(x)})[0];if(bad){bad.focus();return}
  var d={};$$("[name]",f).forEach(function(x){if(x.name!=="_hp"&&x.value.trim())d[x.name]=x.value.trim()});
  var body=(k==="order"?load().map(function(x){return x.q+" x "+P[x.s].n+", "+[P[x.s].k,label(x)].filter(Boolean).join(", ")+": "+gbp(unit(x)*x.q)}).join("\n")+"\nTotal: "+gbp(total())+"\n\n":"")+Object.keys(d).map(function(q){return q[0].toUpperCase()+q.slice(1)+": "+d[q]}).join("\n"),sub={order:"Order request",contact:"Message from the website",newsletter:"Exhibitions list"}[k]+(d.name?", "+d.name:"");
  if(C.formUrl){var fd=new FormData();fd.append("_key",C.formKey);fd.append("_form",k);fd.append("subject",sub);fd.append("message",body);fd.append("email",d.email);msg.textContent="Sending…";fetch(C.formUrl,{method:"POST",body:fd}).then(function(r){if(!r.ok)throw 0;msg.textContent="Thank you. Your message has been sent.";f.reset();if(k==="order")save([])}).catch(function(){msg.textContent="It was not sent. Please write to "+C.email+"."})}
  else{location.href="mailto:"+C.email+"?subject="+encodeURIComponent(sub)+"&body="+encodeURIComponent(body);msg.textContent="Your email app opens with the message ready. If it does not, write to "+C.email+"."}})});
draw();addEventListener("storage",draw)})();
