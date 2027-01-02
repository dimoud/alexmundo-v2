/* Paint. Three WebGL2 pieces without a library:
 *   Bogia.ygri(canvas,{img,full})      living paint: a real painting carried by a fluid simulation that the pointer stirs
 *   Bogia.glypto(canvas,img,map,{})    a sculpture with depth: bare plaster that takes its colour, light that follows the hand
 *   Bogia.kyma(canvas)                 a wave of paint that pours down the screen between two acts
 * Each returns null when WebGL2 is missing; the plain page underneath stays complete. */
(function(W){"use strict";
var H3="#version 300 es\nprecision highp float;precision highp sampler2D;in vec2 v;out vec4 o;",
VS="#version 300 es\nin vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}",
VD="#version 300 es\nin vec2 a;out vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}",
NO="float h1(float n){return fract(sin(n*127.1)*43758.5453);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}"+
"float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}"+
"float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}";
function ctx(c,al){var g;try{g=c.getContext("webgl2",{alpha:al,premultipliedAlpha:true,antialias:false,powerPreference:"high-performance"})}catch(e){}return g||null}
function prog(g,vs,fs){function s(t,x){var q=g.createShader(t);g.shaderSource(q,x);g.compileShader(q);if(!g.getShaderParameter(q,g.COMPILE_STATUS)&&!g.isContextLost())console.warn(g.getShaderInfoLog(q));return q}
 var p=g.createProgram();g.attachShader(p,s(g.VERTEX_SHADER,vs));g.attachShader(p,s(g.FRAGMENT_SHADER,fs));g.bindAttribLocation(p,0,"a");g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return null;
 var u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);while(n--){var i=g.getActiveUniform(p,n).name;u[i.replace("[0]","")]=g.getUniformLocation(p,i)}return{p:p,u:u}}
function quad(g){g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0)}
function tex(g,n,src,rep){var t=g.createTexture();g.activeTexture(g.TEXTURE0+n);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,src);g.generateMipmap(g.TEXTURE_2D);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);var w=rep?g.MIRRORED_REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,w);return t}
function load(u){return new Promise(function(y,n){var i=new Image();i.onload=function(){(i.decode?i.decode():Promise.resolve()).then(function(){y(i)},function(){y(i)})};i.onerror=n;i.src=u})}

/* ───────── living paint */
var ADV=H3+NO+"uniform sampler2D V;uniform float dt,asp,T,am;uniform vec4 s[6];uniform float sr[6];void main(){vec2 q=vec2(asp,1.);vec2 c=v-dt*texture(V,v).xy/q;vec2 u=texture(V,c).xy*exp(-dt*1.15);"+
"vec2 p=v*q*2.1+vec2(0.,T*.05);float e=.06;float n0=n2(p+T*.04),nx=n2(p+vec2(e,0)+T*.04),ny=n2(p+vec2(0,e)+T*.04);u+=vec2(ny-n0,n0-nx)/e*am*dt;"+
"for(int i=0;i<6;i++){vec2 d=(v-s[i].xy)*q;u+=s[i].zw*exp(-dot(d,d)/sr[i]);}"+
"vec2 b=smoothstep(vec2(0.),vec2(.02),v)*smoothstep(vec2(0.),vec2(.02),1.-v);o=vec4(u*b.x*b.y,0.,1.);}",
DIV=H3+"uniform sampler2D V;uniform vec2 px;void main(){float l=texture(V,v-vec2(px.x,0)).x,r=texture(V,v+vec2(px.x,0)).x,b=texture(V,v-vec2(0,px.y)).y,t=texture(V,v+vec2(0,px.y)).y;o=vec4(.5*(r-l+t-b),0,0,1);}",
JAC=H3+"uniform sampler2D P,D;uniform vec2 px;void main(){float l=texture(P,v-vec2(px.x,0)).x,r=texture(P,v+vec2(px.x,0)).x,b=texture(P,v-vec2(0,px.y)).x,t=texture(P,v+vec2(0,px.y)).x;o=vec4((l+r+b+t-texture(D,v).x)*.25,0,0,1);}",
GRA=H3+"uniform sampler2D P,V;uniform vec2 px;void main(){float l=texture(P,v-vec2(px.x,0)).x,r=texture(P,v+vec2(px.x,0)).x,b=texture(P,v-vec2(0,px.y)).x,t=texture(P,v+vec2(0,px.y)).x;o=vec4(texture(V,v).xy-.5*vec2(r-l,t-b),0,1);}",
MAP=H3+"uniform sampler2D V,M;uniform float dt,asp,rl;uniform vec4 s[6];uniform float sr[6],sw[6];void main(){vec2 q=vec2(asp,1.);vec2 k=dt*texture(V,v).xy/q;vec4 m=texture(M,v-k);m.xy=(m.xy+k)*exp(-dt*rl);m.z*=exp(-dt*.42);"+
"for(int i=0;i<6;i++){vec2 d=(v-s[i].xy)*q;m.z+=sw[i]*exp(-dot(d,d)/(sr[i]*2.2));}m.z=min(m.z,1.25);o=m;}",
FIN=H3+NO+"uniform sampler2D M,I;uniform float asp,full,pm,T,gl;uniform vec2 g,gr,px;uniform vec3 bg,c0,c1,c2,c3;"+
"vec3 pic(vec2 p){return texture(I,asp>=1.?vec2(p.x,(1.-p.y)/asp+.5-.5/asp):vec2(p.x*asp+.5-.5*asp,1.-p.y),full>.5?0.:1.7).rgb;}"+
"void main(){vec2 w=.06+.88*v;vec4 m=texture(M,w);vec2 p=v-m.xy;vec3 c=pic(p);vec4 mx=texture(M,w+vec2(px.x,0)),my=texture(M,w+vec2(0,px.y));"+
// palette of the act: the painting keeps its drawing, the colours change
"float l=dot(c,vec3(.35,.5,.15));l=clamp((l-.16)*1.45,0.,1.);vec3 r=l<.34?mix(c0,c1,l/.34):l<.7?mix(c1,c2,(l-.34)/.36):mix(c2,c3,(l-.7)/.3);c=mix(c,r,pm);"+
// relief: light over the thickness of the paint
"float hx=dot(pic(p+vec2(px.x*1.5,0.))-pic(p-vec2(px.x*1.5,0.)),vec3(.5))+(mx.z-m.z)*5.,hy=dot(pic(p+vec2(0.,px.y*1.5))-pic(p-vec2(0.,px.y*1.5)),vec3(.5))+(my.z-m.z)*5.;vec3 n=normalize(vec3(-hx*.9,-hy*.9,.6));float sp=pow(max(dot(n,normalize(vec3(-.45,.6,.85))),0.),26.);"+
"c*=.86+.22*dot(n,normalize(vec3(-.5,.7,.9)));c+=vec3(1.,.98,.94)*sp*.16*(.3+m.z);"+
"if(full>.5){o=vec4(c,1.);return;}"+
"c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.84)*.86;vec2 d=(v-g)/gr;d.x+=.18*(n2(v*3.+T*.05)-.5);float a=exp(-dot(d,d)*1.6)*gl;a*=.62+.55*l;float k=clamp(max(a,smoothstep(.05,.95,m.z)*.96),0.,1.);vec3 z=mix(bg,c,k);z+=(h2(v*917.)-.5)/255.;o=vec4(z,1.);}";
function ygri(cv,op){op=op||{};var g=ctx(cv,false);if(!g)return null;if(!g.getExtension("EXT_color_buffer_float")&&!g.getExtension("EXT_color_buffer_half_float"))return null;
 quad(g);var A=prog(g,VS,ADV),B=prog(g,VS,DIV),J=prog(g,VS,JAC),G=prog(g,VS,GRA),M=prog(g,VS,MAP),F=prog(g,VS,FIN);if(!(A&&B&&J&&G&&M&&F))return null;
 var vel,prs,dv,map,sw,sh,mw,mh,asp=1,T=0,img=null,lost=false,sc=1,slow=0,it=op.it||14,q=[],api,bg=[.043,.051,.063];
 function tg(w,h,n){var r=[];while(n--){var t=g.createTexture();g.activeTexture(g.TEXTURE7);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,w,h,0,g.RGBA,g.HALF_FLOAT,null);[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER].forEach(function(f){g.texParameteri(g.TEXTURE_2D,f,g.LINEAR)});[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T].forEach(function(f){g.texParameteri(g.TEXTURE_2D,f,g.CLAMP_TO_EDGE)});
  var f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)return null;g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);r.push({t:t,f:f})}return r}
 function size(){var r=Math.min(W.devicePixelRatio||1,1.35)*sc,w=Math.round(cv.clientWidth*r),h=Math.round(cv.clientHeight*r);if(!w||!h)return false;if(w!==cv.width||h!==cv.height){cv.width=w;cv.height=h}var a=w/h;if(!vel||Math.abs(a-asp)>.01){asp=a;var b=op.sim||112;sh=asp<1?Math.round(b/asp*.8):b;sw=Math.round(sh*asp);mh=Math.round(sh*2.4);mw=Math.round(mh*asp);vel=tg(sw,sh,2);prs=tg(sw,sh,2);dv=tg(sw,sh,1);map=tg(mw,mh,2);if(!vel||!map)return false}return true}
 function bind(p,u,n,t){g.activeTexture(g.TEXTURE0+n);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(p.u[u],n)}
 function go(f,w,h){g.bindFramebuffer(g.FRAMEBUFFER,f);g.viewport(0,0,w,h);g.drawArrays(g.TRIANGLES,0,3)}
 function swap(x){x.push(x.shift())}
 var S=new Float32Array(24),R=new Float32Array(6),Z=new Float32Array(6),iT=null;
 function step(dt,am){T+=dt;var i;S.fill(0);R.fill(1);Z.fill(0);for(i=0;i<6&&i<q.length;i++){var e=q[i];S[i*4]=e[0];S[i*4+1]=1-e[1];S[i*4+2]=e[2];S[i*4+3]=-e[3];R[i]=e[4];Z[i]=e[5]}q.length=0;
  g.useProgram(A.p);bind(A,"V",0,vel[0].t);g.uniform1f(A.u.dt,dt);g.uniform1f(A.u.asp,asp);g.uniform1f(A.u.T,T);g.uniform1f(A.u.am,am);g.uniform4fv(A.u.s,S);g.uniform1fv(A.u.sr,R);go(vel[1].f,sw,sh);swap(vel);
  g.useProgram(B.p);bind(B,"V",0,vel[0].t);g.uniform2f(B.u.px,1/sw,1/sh);go(dv[0].f,sw,sh);
  g.useProgram(J.p);bind(J,"D",1,dv[0].t);g.uniform2f(J.u.px,1/sw,1/sh);for(i=0;i<it;i++){bind(J,"P",0,prs[0].t);go(prs[1].f,sw,sh);swap(prs)}
  g.useProgram(G.p);bind(G,"P",0,prs[0].t);bind(G,"V",1,vel[0].t);g.uniform2f(G.u.px,1/sw,1/sh);go(vel[1].f,sw,sh);swap(vel);
  g.useProgram(M.p);bind(M,"V",0,vel[0].t);bind(M,"M",1,map[0].t);g.uniform1f(M.u.dt,dt);g.uniform1f(M.u.asp,asp);g.uniform1f(M.u.rl,op.rl==null?.16:op.rl);g.uniform4fv(M.u.s,S);g.uniform1fv(M.u.sr,R);g.uniform1fv(M.u.sw,Z);go(map[1].f,mw,mh);swap(map)}
 function draw(){g.useProgram(F.p);bind(F,"M",0,map[0].t);bind(F,"I",1,iT);var u=F.u,P=api.pal;g.uniform1f(u.asp,asp);g.uniform1f(u.full,op.full?1:0);g.uniform1f(u.T,T);g.uniform1f(u.gl,api.glow);g.uniform1f(u.pm,api.pm);g.uniform2f(u.g,api.g[0],1-api.g[1]);g.uniform2f(u.gr,api.gr[0],api.gr[1]);g.uniform2f(u.px,1/mw,1/mh);g.uniform3fv(u.bg,bg);["c0","c1","c2","c3"].forEach(function(k,i){g.uniform3fv(u[k],P[i])});go(null,cv.width,cv.height)}
 cv.addEventListener("webglcontextlost",function(){lost=true;cv.style.visibility="hidden"});
 api={glow:1,pm:0,g:[.5,.45],gr:[.42,.5],pal:[[0,0,0],[0,0,0],[0,0,0],[1,1,1]],
  /* x,y 0..1 from the top left · vx,vy screen heights per second · r radius² · wet colour left behind */
  splat:function(x,y,vx,vy,r,wet){q.push([.06+.88*x,.06+.88*y,vx,vy,r||.004,wet||0])},
  asp:function(){return asp},T:function(){return T},
  frame:function(dt,ms){if(lost||!iT||!size())return false;step(Math.min(dt,.034),op.am==null?.5:op.am);draw();if(ms>27&&ms<160){if(++slow>14&&sc>.55){sc*=.8;it=Math.max(8,it-3);slow=0}}else if(slow>0)slow-=.25;return true},
  ready:load(op.img).then(function(i){if(!lost){g.useProgram(F.p);iT=tex(g,1,i,true)}})};return api}

/* ───────── sculpture */
var GLY=H3+NO+"uniform sampler2D I,M,B;uniform float k,asp,ls,bf,wt;uniform vec2 tl,lp,px;uniform vec4 sd;uniform vec3 c1,c2,c3;"+
"float D(vec2 u){return texture(M,vec2(clamp(u.x,.004,.996)*.5,u.y)).r;}"+
"float G(vec2 u){return texture(M,vec2(clamp(u.x,.004,.996)*.5,u.y),2.2).r;}float E(vec2 u){vec2 q=vec2(.0052/asp,.0052);return (G(u+q)+G(u-q)+G(u+vec2(q.x,-q.y))+G(u+vec2(-q.x,q.y))+2.*G(u))/6.;}"+
"void main(){vec2 uv=v;for(int i=0;i<5;i++)uv=v-tl*(D(uv)-.45);vec4 I0=texture(I,uv);float al=I0.a;if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)al=0.;if(al<.004){o=vec4(0.);return;}"+
"float d=D(uv),pl=texture(M,vec2(clamp(uv.x,.004,.996)*.5+.5,uv.y)).r;vec2 e=vec2(.009/asp,.009);"+
"vec3 N=normalize(vec3((E(uv-vec2(e.x,0))-E(uv+vec2(e.x,0)))*2.6,(E(uv-vec2(0,e.y))-E(uv+vec2(0,e.y)))*2.6,.34));"+
// where the paint has arrived: drips of different length, and wherever the hand passed
"float off=(n1(uv.x*6.+c1.r*40.)-.5)*.30+(n1(uv.x*17.+3.)-.5)*.17+pow(n1(uv.x*41.+9.),3.)*.20+(d-.5)*.10;"+
"float f=mix(-.5,1.5,k)+off-uv.y;float w=n2(uv*vec2(asp,1.)*9.);float h=texture(B,uv).r*1.5-.48-(w-.5)*.45;"+
"float a1=smoothstep(0.,.006,f),a2=smoothstep(0.,.05,h),m=max(a1,a2);"+
"float run=step(.0005,k)*step(k,.9995),b1=exp(-max(f,0.)*11.)*a1*run,b2=exp(-max(h,0.)*3.4)*a2*wt;float b=max(b1*1.1,b2*.9*(1.-a1));"+
"vec3 cc=I0.rgb/max(I0.a,.001);float lu=dot(cc,vec3(.34,.5,.16));cc=min(cc*mix(1.,clamp((pl*.82+.05)/(lu+.05),.7,3.2),.72*(1.-smoothstep(.7,1.,k))),vec3(1.));vec3 col=mix(vec3(pl)*vec3(1.,.992,.968),cc,m);"+
"float q=n2(vec2(uv.x*asp*7.+w*1.6,uv.y*3.2-k*3.)+w);vec3 pc=q<.5?mix(c1,c2,q*2.):mix(c2,c3,q*2.-1.);"+
"float hh=b*(.75+.5*q);vec3 Q=normalize(vec3(-dFdx(hh)*16.+N.x*.7,dFdy(hh)*16.+N.y*.7,.8));"+
"col=mix(col,pc*(.35+.85*pl),clamp(b*1.25,0.,1.));"+
"vec2 L2=lp-vec2(uv.x*asp,uv.y);vec3 L=normalize(vec3(L2,.42));float at=1./(1.+dot(L2,L2)*1.5),df=pow(.5+.5*dot(N,L),2.2);"+
"col*=1.+ls*(df*at*1.45-.56);vec3 hv=normalize(L+vec3(0,0,1));col+=ls*at*.20*pow(max(dot(N,hv),0.),22.)*vec3(1.,.97,.92);"+
"vec2 sv=vec2(uv.x*asp,uv.y)-sd.xy;col*=1.-sd.w*exp(-dot(sv*vec2(.62,1.15),sv*vec2(.62,1.15))/(sd.z*sd.z));float sp=pow(max(dot(Q,normalize(vec3(-.5,-.62,.9))),0.),30.);col+=vec3(1.,.97,.93)*sp*b*.95;"+
"vec3 hv2=max(col-.72,0.);col=min(col,vec3(.72))+.28*(1.-exp(-hv2/.28));float fd=bf>0.?smoothstep(0.,bf,1.-v.y):1.;al*=fd;o=vec4(clamp(col,0.,1.)*al,al);}";
function glypto(cv,img,map,op){op=op||{};var g=ctx(cv,true);if(!g)return null;quad(g);var P=prog(g,VD,GLY);if(!P)return null;g.useProgram(P.p);g.disable(g.BLEND);var u=P.u,lost=false,asp=img.naturalWidth/img.naturalHeight;
 tex(g,0,img);tex(g,1,map);var bw=128,bh=Math.max(32,Math.round(bw/asp)),bc=document.createElement("canvas");bc.width=bw;bc.height=bh;var bx=bc.getContext("2d");bx.fillStyle="#000";bx.fillRect(0,0,bw,bh);var bt=tex(g,2,bc),dirty=false;
 g.uniform1i(u.I,0);g.uniform1i(u.M,1);g.uniform1i(u.B,2);g.uniform1f(u.asp,asp);g.uniform1f(u.bf,op.bf||0);var c=op.pal||[[.9,.4,.2],[.3,.4,.7],[.9,.9,.9]];g.uniform3fv(u.c1,c[0]);g.uniform3fv(u.c2,c[1]);g.uniform3fv(u.c3,c[2]);
 var A={k:op.k||0,tx:0,ty:0,lx:.5*asp,ly:.2,ls:0,wt:0,q:1,sd:[0,0,1,0],asp:asp,
  brush:function(x,y,r){var q=bx.createRadialGradient(x*bw,y*bh,0,x*bw,y*bh,r*bh);q.addColorStop(0,"rgba(255,255,255,.55)");q.addColorStop(.55,"rgba(255,255,255,.28)");q.addColorStop(1,"rgba(255,255,255,0)");bx.fillStyle=q;bx.beginPath();bx.arc(x*bw,y*bh,r*bh,0,7);bx.fill();dirty=true;A.wt=1},
  clean:function(){bx.fillStyle="#000";bx.fillRect(0,0,bw,bh);dirty=true},
  draw:function(){if(lost)return;var r=Math.min(W.devicePixelRatio||1,1.6)*A.q,w=Math.round(cv.clientWidth*r),h=Math.round(cv.clientHeight*r);if(!w||!h)return;if(w>1500){h=Math.round(h*1500/w);w=1500}if(w!==cv.width||h!==cv.height){cv.width=w;cv.height=h}
   if(dirty){g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,bt);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,bc);g.generateMipmap(g.TEXTURE_2D);dirty=false}
   g.viewport(0,0,w,h);g.uniform1f(u.k,A.k);g.uniform2f(u.tl,A.tx,A.ty);g.uniform2f(u.lp,A.lx,A.ly);g.uniform1f(u.ls,A.ls);g.uniform1f(u.wt,A.wt);g.uniform4fv(u.sd,A.sd);g.drawArrays(g.TRIANGLES,0,3)},
  end:function(){lost=true;var x=g.getExtension("WEBGL_lose_context");if(x)x.loseContext()}};
 cv.addEventListener("webglcontextlost",function(){if(!lost){lost=true;if(op.lost)op.lost()}});return A}

/* ───────── wave of paint, pouring down */
var KYM=H3+NO+"uniform float t,asp;uniform vec3 c0,c1,c2,c3;void main(){vec2 p=vec2(v.x*asp,v.y);"+
"float s=(n1(p.x*1.7+2.)-.5)*.42+(n1(p.x*4.6+7.)-.5)*.24+pow(n1(p.x*13.+3.),3.)*.16;"+
"float a=mix(-.55,1.75,smoothstep(0.,.60,t))+s-v.y,e=v.y-(mix(-.62,1.72,smoothstep(.40,1.,t))+(n1(p.x*2.1+11.)-.5)*.44+(n1(p.x*6.3+5.)-.5)*.2+pow(n1(p.x*15.+1.),3.)*.14);"+
"float q=min(a,e);float al=smoothstep(0.,.006,q);if(al<=0.){o=vec4(0.);return;}"+
"float fl=t*1.7;vec2 r=vec2(p.x*1.9,p.y*.62-fl)+vec2(.32*sin(p.y*2.1+fl*2.),0.);vec2 w=vec2(n2(r*1.15),n2(r*1.15+5.2))-.5;vec2 z=r+1.9*w;vec2 w2=vec2(n2(z*1.7+3.1),n2(z*1.7+9.4))-.5;z+=.62*w2;float f=n2(z*1.25),y=n2(z*2.9+4.);"+
"float q1=.5+.5*sin(f*12.+y*2.6),q2=.5+.5*sin(f*8.5+y*2.+1.),q3=.5+.5*sin(f*25.+y*5.),q4=.5+.5*sin(f*44.+y*8.);"+
"vec3 c=mix(c0,c1,smoothstep(.1,.8,q2));c=mix(c,c2,smoothstep(.52,.92,q1)*(.55+.45*q3));c=mix(c,c3,smoothstep(.72,1.,q3*(.35+.65*q1))*.85);c*=.58+.42*smoothstep(.02,.30,q1);c*=.90+.10*q4;"+
"float ed=1.-exp(-q*24.);float h=q1*.16+q3*.045+q4*.010+f*.5+ed*.30;vec3 N=normalize(vec3(-dFdx(h)/dFdx(v.x)*.085,-dFdy(h)/dFdy(v.y)*.085,.62));"+
"c*=.52+.66*max(dot(N,normalize(vec3(-.45,-.6,.75))),0.);float sp=pow(max(dot(N,normalize(vec3(-.42,-.62,1.05))),0.),26.);c+=vec3(1.,.98,.95)*sp*.13;c*=.80;c*=.5+.5*smoothstep(0.,.045,q);o=vec4(min(c,vec3(1.))*al,al);}";
function kyma(cv){var g=ctx(cv,true);if(!g)return null;quad(g);var P=prog(g,VD,KYM);if(!P)return null;g.useProgram(P.p);var on=false,kl=1,slow=0,last=0,lost=false;cv.addEventListener("webglcontextlost",function(){lost=true;cv.style.display="none"});
 var f=function(t,c){var s=!lost&&t>0&&t<1;if(s!==on){on=s;cv.style.display=s?"block":"none";last=0}if(!s)return;var n=performance.now();if(last&&n-last>26&&n-last<120&&++slow>5&&kl>.45){kl*=.72;slow=0}last=n;
  var r=Math.min(W.devicePixelRatio||1,1.4)*kl,w=Math.round(cv.clientWidth*r),h=Math.round(cv.clientHeight*r);if(w!==cv.width||h!==cv.height){cv.width=w;cv.height=h}g.viewport(0,0,w,h);g.uniform1f(P.u.t,t);g.uniform1f(P.u.asp,w/h);["c0","c1","c2","c3"].forEach(function(k,i){g.uniform3fv(P.u[k],c[i])});g.drawArrays(g.TRIANGLES,0,3)};
 f.ok=function(){return!lost};return f}
W.Bogia={ygri:ygri,glypto:glypto,kyma:kyma,load:load}})(window);
