(function(){"use strict";
var D=document,B=D.body,R=B.dataset.root,K="alexmundo-cart",$=function(s,c){return(c||D).querySelector(s)},$$=function(s,c){return[].slice.call((c||D).querySelectorAll(s))};
function get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function el(t,a,h){var e=D.createElement(t);for(var k in a||{})e.setAttribute(k,a[k]);if(h!=null)e.textContent=h;return e}
function gbp(n){return"£"+n.toLocaleString("en-GB",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})}
var cart=get(K,[]);if(!Array.isArray(cart))cart=[];
function count(){var n=cart.reduce(function(a,x){return a+x.q},0);$("[data-n]").textContent=n;$(".bag").classList.toggle("zero",!n);$(".bag").setAttribute("aria-label","Cart, "+n+(n===1?" item":" items"))}
count();
function said(m,t,link){m.textContent=t;if(link){m.append(" ");m.append(el("a",{href:R+"cart/"},"View cart"))}}
function add(x,m){var o=cart.filter(function(y){return y.s===x.s&&y.o===x.o})[0];
 if(o&&x.one){said(m,"This work is already in your cart.",1);return}
 if(o)o.q=Math.min(20,o.q+x.q);else cart.push(x);
 var ok=set(K,cart);count();said(m,ok?"Added to your cart.":"Your browser does not allow this site to keep a cart.",ok)}
/* μενού */
var mb=$(".men"),nav=$("#nav");
function menu(o){if(o)B.style.setProperty("--mt",mb.getBoundingClientRect().top+"px");B.classList.toggle("open",o);mb.setAttribute("aria-expanded",o)}
mb.addEventListener("click",function(){menu(!B.classList.contains("open"))});
D.addEventListener("click",function(e){if(B.classList.contains("open")&&!nav.contains(e.target)&&!mb.contains(e.target))menu(false)});
D.addEventListener("keydown",function(e){if(e.key==="Escape"&&B.classList.contains("open")){menu(false);mb.focus()}});
var y0=0;addEventListener("scroll",function(){if(B.classList.contains("open")){if(Math.abs(scrollY-y0)>40)menu(false)}else y0=scrollY},{passive:true});
addEventListener("pageshow",function(){menu(false);cart=get(K,[]);count()});
/* πρωτότυπο στο καλάθι */
$$("[data-add]").forEach(function(b){b.addEventListener("click",function(){var x=JSON.parse(b.dataset.add);x.q=1;x.o="";add(x,$(".wi .msg"))})});
/* προϊόν */
var art=$("[data-full]"),full=art?JSON.parse(art.dataset.full):[];
function show(i){var z=$(".pm .z"),im=$("img",z),t=$('[data-t="'+i+'"]');if(!z||!full[i])return;im.removeAttribute("srcset");im.src=R+full[i][0];im.width=full[i][1];im.height=full[i][2];im.alt=full[i][3];z.dataset.z=i;$$("[data-t]").forEach(function(b){b.removeAttribute("aria-current")});t.setAttribute("aria-current","true")}
$$("[data-t]").forEach(function(b){b.addEventListener("click",function(){show(+b.dataset.t)})});
var f=$(".buy");if(f){var it=JSON.parse(f.dataset.item),gr=[];$$("input[type=radio]",f).forEach(function(r){if(gr.indexOf(r.name)<0)gr.push(r.name)});
 var sel=function(){return gr.map(function(n){var r=$('input[name="'+n+'"]:checked',f);return r?+r.value:null})};
 var vr=function(s){return it.v.filter(function(v){return v[0].every(function(a){return s.indexOf(a)>-1})})[0]};
 var upd=function(){var s=sel();if(!it.v.length)return;$$("input[type=radio]",f).forEach(function(r){var t=s.slice();t[gr.indexOf(r.name)]=+r.value;r.disabled=!it.v.some(function(v){return t.every(function(a){return a==null||v[0].indexOf(a)>-1})})});
  var v=vr(s);if(v)$("[data-price]").textContent=gbp(v[1])};upd();
 f.addEventListener("change",function(e){if(e.target.type!=="radio")return;if(e.target.dataset.m)show(+e.target.dataset.m);upd();$(".msg",f).textContent=""});
 f.addEventListener("submit",function(e){e.preventDefault();var s=sel(),m=$(".msg",f),i=s.indexOf(null);
  if(i>-1){var g=$('input[name="'+gr[i]+'"]',f);said(m,"Choose a "+g.closest("fieldset").querySelector("legend").textContent.toLowerCase()+".");g.focus();return}
  var v=vr(s),q=Math.max(1,Math.min(20,parseInt(f.q.value,10)||1));f.q.value=q;
  add({s:it.s,n:it.n,p:v?v[1]:it.p,u:it.u,i:it.i,q:q,o:$$("input[type=radio]:checked",f).map(function(r){return r.nextElementSibling.textContent}).join(", ")},m)})}
/* μεγέθυνση */
if(full.length){var L,im,cur=0,mk=function(c,l,d){var b=el("button",{type:"button","class":c,"aria-label":l});b.innerHTML='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="'+d+'"/></svg>';return b};
 var go=function(i){cur=(i+full.length)%full.length;L.classList.remove("big");im.src=R+full[cur][0];im.width=full[cur][1];im.height=full[cur][2];im.alt=full[cur][3]};
 var open=function(i){if(!L){L=el("dialog",{"class":"lb","aria-label":"Photographs"});var sc=el("div",{"class":"sc"});im=el("img");sc.append(im);var x=mk("x","Close","M5 5l14 14M19 5L5 19"),p=mk("ar pv","Previous photograph","M15 5l-7 7 7 7"),n=mk("ar nx","Next photograph","M9 5l7 7-7 7");L.append(sc,x);if(full.length>1)L.append(p,n);B.append(L);
   x.onclick=function(){L.close()};p.onclick=function(){go(cur-1)};n.onclick=function(){go(cur+1)};L.addEventListener("close",function(){B.classList.remove("lock")});
   L.addEventListener("keydown",function(e){if(e.key==="ArrowLeft")go(cur-1);if(e.key==="ArrowRight")go(cur+1)});
   im.onclick=function(e){var r=im.getBoundingClientRect(),a=(e.clientX-r.left)/r.width,b=(e.clientY-r.top)/r.height;L.classList.toggle("big");if(L.classList.contains("big")){sc.scrollLeft=a*im.offsetWidth-innerWidth/2;sc.scrollTop=b*im.offsetHeight-innerHeight/2}};
   sc.onclick=function(e){if(e.target===sc)L.close()}}
  go(i);B.classList.add("lock");L.showModal()};
 $$("[data-z]").forEach(function(b){b.addEventListener("click",function(){open(+b.dataset.z)})})}
/* φόρμες */
function bad(fm){var e=$$("input,textarea",fm).filter(function(i){return !i.checkValidity()})[0];if(!e)return false;$(".msg",fm).textContent=e.type==="checkbox"?"Tick the box to agree.":e.type==="email"?"Enter a valid email address.":"Fill in the "+e.name+".";e.focus();return true}
D.addEventListener("submit",function(e){var fm=e.target;
 if(fm.matches("[data-news]")){e.preventDefault();if(!bad(fm))$(".msg",fm).textContent="Preview: the newsletter is not connected yet. Nothing was sent or stored."}
 if(fm.matches("[data-mail]")){e.preventDefault();if(bad(fm))return;location.href="mailto:alexmundoart@gmail.com?subject="+encodeURIComponent("Message from "+fm.name.value)+"&body="+encodeURIComponent(fm.message.value+"\n\n"+fm.name.value+"\n"+fm.email.value);$(".msg",fm).textContent="If nothing opened, write to alexmundoart@gmail.com."}});
/* καλάθι */
var C=$("[data-cart]");function draw(){C.textContent="";if(!cart.length){C.append(el("p",{},"Your cart is empty."));var p=el("p");p.append(el("a",{"class":"btn",href:R+"original-art/"},"View original art"));C.append(p);return}
 var t=0;cart.forEach(function(x,i){t+=x.p*x.q;var r=el("div",{"class":"ci"}),a=el("a",{href:R+x.u}),n=el("div"),q=el("div",{"class":"qt"});a.append(el("img",{src:R+x.i,alt:x.n}));n.append(el("b",{},x.n));if(x.o)n.append(el("span",{"class":"mu"},x.o));if(x.one)n.append(el("span",{"class":"mu"},"Original artwork"));
  var d=el("button",{type:"button","aria-label":"Remove "+x.n},"Remove");d.onclick=function(){cart.splice(i,1);set(K,cart);count();draw()};n.append(el("br"),d);
  if(x.one)q.textContent="1";else{var s=el("input",{type:"number",min:1,max:20,value:x.q,"aria-label":"Quantity, "+x.n});s.onchange=function(){x.q=Math.max(1,Math.min(20,parseInt(s.value,10)||1));set(K,cart);count();draw()};q.append(s)}
  r.append(a,n,q,el("span",{},gbp(x.p*x.q)));C.append(r)});
 var c=el("div",{"class":"ct"}),s=el("p",{"class":"s"});s.append(el("span",{},"Subtotal"),el("b",{},gbp(t)));c.append(s,el("p",{"class":"mu"},"Shipping is added at checkout."),el("button",{type:"button","class":"btn full",disabled:""},"Checkout"),el("p",{},"Card and PayPal payments are not connected in this preview, so nothing can be charged."));C.append(c)}
if(C)draw();
/* παράθυρο newsletter: μία φορά, στην αρχική */
if(B.classList.contains("home")&&!get("alexmundo-news",0)&&window.HTMLDialogElement)setTimeout(function(){if(D.hidden||B.classList.contains("open")||D.activeElement&&/INPUT|TEXTAREA/.test(D.activeElement.tagName))return;set("alexmundo-news",1);
 var d=el("dialog",{"class":"pop","aria-labelledby":"pt"}),fm=$("footer .news").cloneNode(true),i=$("input[type=email]",fm),x=el("button",{type:"button","class":"x","aria-label":"Close"});i.id="em2";$("label",fm).setAttribute("for","em2");x.innerHTML='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
 d.append(el("img",{src:R+"assets/logo.gif",alt:"Alex Mundo",width:680,height:96}),el("h2",{id:"pt"},"10% off your first Shop order"),el("p",{},"Join the newsletter and receive a personal code by email. It works once, on prints and apparel."),fm,x);B.append(d);
 x.onclick=function(){d.close()};d.addEventListener("click",function(e){if(e.target===d)d.close()});d.showModal();x.focus()},9000);
})();
