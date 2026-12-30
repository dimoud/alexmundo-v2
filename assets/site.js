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
/* the goldfish carries the work to the cart */
function swim(a){var b=$(".bag");if(matchMedia("(prefers-reduced-motion:reduce)").matches||!a.animate)return;hd.classList.remove("up");var f=new Image(),r=a.getBoundingClientRect(),q=b.getBoundingClientRect(),x0=r.left+r.width/2-55,y0=r.top-30,x1=q.left+q.width/2-55,y1=q.top+q.height/2-42,k=[],i,t,u,x,y,px,py;f.src=UP+"img/fish.webp";f.className="fly";f.alt="";
 var bx=function(t){return[(1-t)*(1-t)*x0+2*t*(1-t)*Math.min(x0,x1)-2*t*(1-t)*160+t*t*x1,(1-t)*(1-t)*y0+2*t*(1-t)*(y0*.35+y1*.65)+t*t*y1]};
 for(i=0;i<=40;i++){t=i/40;u=t*t*(3-2*t);x=bx(u);px=bx(Math.max(0,u-.02));py=bx(Math.min(1,u+.02));var dx=py[0]-px[0],dy=py[1]-px[1],m=Math.sqrt(dx*dx+dy*dy)||1,s=t<.12?t/.12:t>.82?Math.max(.05,(1-t)/.18):1,fl=-dx/m;fl=Math.abs(fl)<.6?(fl<0?-.6:.6):fl;k.push({transform:"translate("+x[0].toFixed(1)+"px,"+x[1].toFixed(1)+"px) rotate("+((dy/m)*(fl>0?-28:28)).toFixed(1)+"deg) scale("+(s*fl).toFixed(3)+","+s.toFixed(3)+")"})}
 D.body.appendChild(f);f.animate(k,{duration:1500,fill:"both"}).onfinish=function(){f.remove()}}
/* the longer the message, the taller the forest */
var tm=$("#c-message"),wd=$(".ci img");if(tm&&wd)tm.addEventListener("input",function(){var k=parseFloat(getComputedStyle(wd.parentNode).getPropertyValue("--k"));wd.style.setProperty("--g",(k+(112-k)*Math.min(1,Math.sqrt(tm.value.length/140))).toFixed(1)+"%")});
/* product */
var fm=$("[data-product]");
if(fm){var sl=fm.dataset.product,p=P[sl],pick=function(){return $$("fieldset",fm).map(function(f){var r=$("input:checked",f);return r?+r.value:0})};
 fm.addEventListener("change",function(e){$(".er",e.target.closest("fieldset")).textContent="";var o=pick().filter(Boolean);$("[data-price]").textContent=gbp(unit({s:sl,o:o}));var z=$$(".sz");if(z.length>1&&z.some(function(g){return g.dataset.k===e.target.value}))z.forEach(function(g){g.toggleAttribute("hidden",g.dataset.k!==e.target.value)});
  p.o.forEach(function(q){q.s.forEach(function(x){if(String(x[0])===e.target.value&&x[2]!=null&&p.k==="T-shirt"){var li=$$(".gl li")[x[2]];if(li)li.scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"})}})})});
 $(".add",fm).addEventListener("click",function(){var o=pick(),bad=null;$$("fieldset",fm).forEach(function(f,i){if(!o[i]){$(".er",f).textContent="Please choose a "+$("legend",f).textContent.toLowerCase()+".";bad=bad||f}});if(bad){$("input",bad).focus();return}
  var c=load(),h=c.filter(function(x){return x.s===sl&&x.o.join()===o.join()})[0];if(h)h.q=Math.min(99,h.q+1);else c.push({s:sl,o:o,q:1});save(c);swim($(".add",fm));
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
/* small screens: one calm arrival, slightly before the element is seen */
if(matchMedia("(max-width:1068px)").matches){var ao=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ao.unobserve(e.target)}})},{rootMargin:"0px 0px 6% 0px"});$$(".grid>li,.wb,.sh,.minds>ul,.im,.tx>*,.sx>*,.nb,.gl~.de dl,.dg").forEach(function(e){if(e.getBoundingClientRect().top>innerHeight*.96){e.classList.add("ap");ao.observe(e)}})}
/* appear when really on screen */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.2,rootMargin:"0px 0px -6% 0px"});$$("[data-v]").forEach(function(e){io.observe(e)});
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
