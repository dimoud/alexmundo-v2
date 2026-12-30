/* The gallery. One corridor in WebGL2, 1 unit = 1 cm: every work has its real size. The scroll walks, the mouse looks around.
   Order of drawing: reflections, room (floor lets them through), plinths, works. Labels are ordinary links laid over the picture. */
window.Aithousa=function(el,works,o){"use strict";
var cv=el.querySelector("canvas"),gl=cv.getContext("webgl2",{alpha:false,antialias:true,powerPreference:"high-performance"});if(!gl)return null;
var W2=188,HH=330,EYE=142,STEP=250,L0=300,P=1.6,LEN=0,N=works.length;
works.forEach(function(w,i){var side=i%2?1:-1,z=L0+Math.floor(i/2)*STEP+(i%2?STEP*.5:0);w.side=side;w.z=z;w.x=w.t?side*(W2-3):side*86;w.y=w.t?w.cy||152:0;LEN=Math.max(LEN,z)});LEN+=520;
function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,"#version 300 es\nprecision highp float;\n"+s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x}
function prog(v,f){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,"a");gl.linkProgram(p);var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var k=gl.getActiveUniform(p,i).name;u[k.replace("[0]","")]=gl.getUniformLocation(p,k)}p.u=u;return p}
/* a quad: origin o, sides s and t, in world space */
var VS="in vec2 a;uniform vec3 o,s,t,cam;uniform mat3 R;uniform vec2 F;out vec3 w;out vec2 q;void main(){w=o+s*a.x+t*a.y;q=a;vec3 c=R*(w-cam);float n=8.,f=6000.;gl_Position=vec4(c.x*F.x,c.y*F.y,(f+n)/(f-n)*-c.z-2.*f*n/(f-n),-c.z);gl_Position.z=(-c.z*(f+n)-2.*f*n)/(f-n);}";
var LIGHT="uniform vec4 L["+N+"];uniform vec3 cam;vec3 fog(vec3 c,vec3 w){float d=length(w-cam);return mix(vec3(.018,.022,.028),c,exp(-d*d/2.6e6));}float hash(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);}\n";
var room=prog(VS,LIGHT+"in vec3 w;in vec2 q;out vec4 c;uniform int k;uniform vec3 tint;uniform float len;"+
"void main(){float l=0.;vec3 n=k==0?vec3(0,1,0):k==1?vec3(1,0,0):vec3(0,0,1);"+
"for(int i=0;i<"+N+";i++){vec4 p=L[i];float dz=w.z+p.z;if(k==0){float dx=w.x-p.x;l+=exp(-(dx*dx+dz*dz)/9500.)*(p.w>.5?.42:1.);}"+
"else if(k==1){if(w.x*p.x>0.){float drop=max(0.,300.-w.y),r=26.+drop*.42;float cone=exp(-dz*dz/(r*r))*smoothstep(318.,240.,w.y)*exp(-drop*drop/62000.);l+=cone*(p.w>.5?1.35:.95);}}}"+
"vec3 b;float al=1.;if(k==0){float s=sin(w.z*.026)*.5+.5;b=vec3(.060,.066,.076)+vec3(.34,.33,.32)*l;b*=.93+.07*hash(floor(w.xz*.9));al=.6;}"+
"else if(k==1){b=vec3(.062,.070,.084)+vec3(.62,.61,.59)*l;b*=smoothstep(-6.,9.,w.y)*.55+.45;}"+
"else if(k==2){b=vec3(.014);float e=smoothstep(3.2,2.2,abs(abs(w.x)-84.));b+=vec3(1.,.96,.9)*e;}"+
"else{b=tint;c=vec4(b,1);return;}"+
"c=vec4(fog(b,w)+(hash(gl_FragCoord.xy)-.5)/160.,al);}");
var box=prog(VS,LIGHT+"in vec3 w;in vec2 q;out vec4 c;uniform float br,fl;void main(){float g=mix(.34,1.,smoothstep(0.,1.,q.y));vec3 b=vec3(.62,.62,.63)*br*g;c=vec4(fog(b,w),1);if(fl>0.)c.rgb*=.75*exp(-abs(w.y)/70.);}");
var pic=prog(VS,LIGHT+"in vec3 w;in vec2 q;out vec4 c;uniform sampler2D m;uniform float br,fl,sd;void main(){vec4 t=texture(m,vec2(q.x,1.-q.y));if(sd>0.){vec2 e=min(q,1.-q);float s=smoothstep(0.,.13,e.x)*smoothstep(0.,.13,e.y);c=vec4(0,0,0,s*.62);return;}if(t.a<.004)discard;vec3 b=t.rgb/max(t.a,.001);b=fog(b*br,w);float a=t.a;if(fl>0.)a*=.62*exp(-abs(w.y)/150.);c=vec4(b*a,a);}");
var vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
var af=gl.getExtension("EXT_texture_filter_anisotropic");
works.forEach(function(w){var im=new Image();im.onload=function(){w.asp=im.naturalWidth/im.naturalHeight;var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(af)gl.texParameterf(gl.TEXTURE_2D,af.TEXTURE_MAX_ANISOTROPY_EXT,8);w.tex=t;api.ask()};im.src=w.src});
var fT=null,fP=0;(function(){var im=new Image();im.onload=function(){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);fT=t;api.ask()};im.src=o.fish})();
/* a goldfish that exists only in the reflection: the floor is water */
function koi(){if(!fT)return;var p=use(pic),a=fP*30,x=58*Math.sin(a),v=Math.cos(a),k=Math.abs(v)<.18?(v<0?-.18:.18):v,wd=92*-k,z=cam[2]-800-60*Math.sin(a*.7);if(z<-LEN+60)return;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,fT);gl.uniform1f(p.u.fl,0);gl.uniform1f(p.u.sd,0);gl.uniform1f(p.u.br,1.45);quad(p,[x-wd/2,-82+6*Math.sin(a*1.6),z],[wd,8*v,0],[0,71,0])}
var lights=new Float32Array(N*4);works.forEach(function(w,i){lights.set([w.x,150,w.z,w.t?1:0],i*4)});
var cam=[0,EYE,0],R=new Float32Array(9),F=[1,1],W=1,H=1,yaw=0,pit=0,C=1,S=0,CP=1,SP=0;
function use(p){gl.useProgram(p);gl.uniform3fv(p.u.cam,cam);gl.uniformMatrix3fv(p.u.R,false,R);gl.uniform2fv(p.u.F,F);if(p.u.L)gl.uniform4fv(p.u.L,lights);return p}
function quad(p,o,s,t){gl.uniform3fv(p.u.o,o);gl.uniform3fv(p.u.s,s);gl.uniform3fv(p.u.t,t);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
function size(){var d=Math.min(devicePixelRatio||1,1.6);W=el.clientWidth;H=el.clientHeight;cv.width=W*d;cv.height=H*d;gl.viewport(0,0,cv.width,cv.height)}
/* figure plane turned towards the visitor */
function fig(w){var h=w.h,wd=h*w.asp;if(w.w){wd=w.w;h=wd/w.asp}var a=Math.atan2(cam[0]-w.x,cam[2]+w.z)*.75,cx=Math.cos(a),cz=-Math.sin(a),off=w.seat?w.d/2+3:0,y=w.p-(w.seat?h*(1-w.seat):0);w._h=h;return{o:[w.x-cx*wd/2,y,-w.z-cz*wd/2+off],s:[cx*wd,0,cz*wd],t:[0,h,0]}}
function plinths(fl){var p=use(box),m=fl?-1:1;gl.uniform1f(p.u.fl,fl);works.forEach(function(w){if(w.t||-w.z>cam[2]+90||cam[2]+w.z>2300)return;var a=w.pw,d=w.d,x=w.x-a/2,z=-w.z+d/2,h=w.p;
 gl.uniform1f(p.u.br,.86);quad(p,[x,0,z],[a,0,0],[0,h*m,0]);gl.uniform1f(p.u.br,.4);var sx=cam[0]<w.x?x:x+a;quad(p,[sx,0,z],[0,0,-d],[0,h*m,0]);if(!fl){gl.uniform1f(p.u.br,1.12);quad(p,[x,h,z],[a,0,0],[0,.01,-d])}})}
function draw(fl){var p=use(pic);gl.uniform1f(p.u.fl,fl);gl.uniform1f(p.u.sd,0);gl.activeTexture(gl.TEXTURE0);
 order.forEach(function(w){if(!w.tex)return;var dz=cam[2]+w.z;if(dz<-120||dz>2300)return;gl.bindTexture(gl.TEXTURE_2D,w.tex);
  if(w.t){var a=w.w,h=w.w/w.asp,sd=w.side,x=w.x,z0=-w.z+(sd<0?a/2:-a/2),s=[0,0,sd<0?-a:a];if(fl)return;
   gl.uniform1f(p.u.sd,1);quad(p,[x+sd*2,w.y-h/2-a*.13,z0+(sd<0?a*.09:-a*.09)],[0,0,s[2]*1.18],[0,h*1.16,0]);gl.uniform1f(p.u.sd,0);gl.uniform1f(p.u.br,1);
   var t=4,g=w.tilt||0,cg=Math.cos(g),sg=Math.sin(g),cy=w.y,cz=-w.z,S2=[0,a*sg,s[2]*cg],T2=[0,h*cg,(sd<0?1:-1)*h*sg];
   quad(p,[x-sd*t,cy-S2[1]/2-T2[1]/2,cz-S2[2]/2-T2[2]/2],S2,T2);return}
  var f=fig(w);gl.uniform1f(p.u.br,1.04);if(fl){f.o[1]*=-1;f.t[1]*=-1}quad(p,f.o,f.s,f.t)})}
var order=works.slice().sort(function(a,b){return b.z-a.z}),tint=o.tint.map(function(v){return v/255});
var api={LEN:LEN,ask:function(){},size:size,ready:function(){return works.filter(function(w){return w.tex}).length},
 /* 0..1 along the corridor, lx/ly = where the visitor looks (-1..1) */
 render:function(p,lx,ly){var end=LEN-o.stop(W,H),z=-(-430+(end+430)*p),y=0,x=0;
  works.forEach(function(w){var d=w.z+z-(w.t?125:205),g=Math.exp(-d*d/(w.t?17000:21000));y+=w.side*g*(w.t?.66:.3);x-=w.side*g*(w.t?34:20)});
  var k=Math.max(0,Math.min(1,(p-.9)/.08));k=k*k*(3-2*k);y*=1-k;x*=1-k;
  yaw=y+lx*.13*(1-k);pit=ly*.05*(1-k);cam[0]=x;cam[2]=z;cam[1]=EYE+k*(HH/2-EYE);C=Math.cos(yaw);S=Math.sin(yaw);CP=Math.cos(pit);SP=Math.sin(pit);
  /* columns of R = camera basis transposed (yaw about y, then pitch) */
  R.set([C,S*SP,-S*CP,0,CP,SP,S,-C*SP,C*CP]);
  F=[2*P*H/W,2*P];
  gl.clearColor(.018,.022,.028,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  fP=p;plinths(1);gl.depthMask(false);draw(1);koi();gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);var q=use(room);gl.uniform1f(q.u.len,LEN);gl.uniform3fv(q.u.tint,tint);var D=LEN+900;
  gl.uniform1i(q.u.k,0);quad(q,[-W2,0,900],[W2*2,0,0],[0,0,-D]);gl.uniform1i(q.u.k,2);quad(q,[-W2,HH,900],[W2*2,0,0],[0,0,-D]);gl.uniform1i(q.u.k,1);quad(q,[-W2,0,900],[0,0,-D],[0,HH,0]);quad(q,[W2,0,900],[0,0,-D],[0,HH,0]);gl.uniform1i(q.u.k,3);quad(q,[-W2,0,-LEN],[W2*2,0,0],[0,HH,0]);
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);plinths(0);gl.depthMask(false);draw(0);gl.depthMask(true)},
 /* world -> screen, for the labels */
 at:function(x,y,z){var a=x-cam[0],b=y-cam[1],c=z-cam[2],X=C*a+S*c,Z=-S*a+C*c,Y=CP*b-SP*Z,Z2=SP*b+CP*Z;var d=-Z2;return d<20?null:{x:W/2+X*H*P/d,y:H/2-Y*H*P/d,s:H*P/d,d:d}}};
size();return api};
