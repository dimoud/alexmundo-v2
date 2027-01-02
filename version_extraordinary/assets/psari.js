/* The goldfish of Two Realities: a red cap oranda, modelled from the proportions of the one in the photograph. No library.
 * Body: lofted sections, scales, pearl skin, wet eye. Fins: thin sheets with rays that let light through and trail behind every turn.
 * Psari(canvas) → {draw(state)}; state: x,y,z px (z towards us) · yaw,pitch,roll · L body length px · ph,amp tail beat · bend · hy,hp lag of yaw,pitch · T */
(function(W){"use strict";
var VS=`#version 300 es
precision highp float;
in vec3 p,pu,pv;in vec2 uv;in vec4 k;
uniform vec3 pos,rot;uniform vec2 hs;uniform float L,ph,amp,bend,T,cam,jaw,gill,row,hy[10],hp[10];
out vec3 N,P,Q;out vec2 U;flat out vec4 K;
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0,-s,c,0,0,0,1);}mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}
float lg(float h[10],float t){float i=clamp(t,0.,1.)*9.;int a=int(i);return mix(h[a],h[min(a+1,9)],fract(i));}
vec3 D(vec3 q,vec2 w,vec3 n){float ty=k.x,lagp=0.;
 if(ty>1.5){float v=clamp(w.y,0.,1.3),f=ty<2.5?.085:ty<3.5?.030:.040,a=w.x*(ty<2.5?6.:4.)+k.w;
  float wv=.58*sin(T*1.9+a-v*4.6)+.27*sin(T*3.1+a*1.9-v*7.4)+.15*sin(T*4.7-a*2.3-v*11.);q+=n*f*pow(v,1.35)*wv*(.55+.6*amp);
  vec3 r=vec3(k.z,q.y*.0,0.);float t=v*(ty<2.5?1.:.55),g=ty<2.5?1.:.75;vec3 e=q-r;e=ry(clamp(lg(hy,t),-1.1,1.1)*g*smoothstep(0.,.8,v))*rz(clamp(lg(hp,t),-.6,.6)*g*smoothstep(0.,.8,v))*e;q=r+e;
  if(ty>4.5){vec3 c=vec3(k.z,-.135,k.y*.185);float s=sin(row+k.y*.5);q-=c;q=ry(k.y*(.30+.42*s)*w.y)*rx(k.y*(.25*cos(row+k.y*.5))*w.y)*q;q+=c;}
  lagp=ty<2.5?0.:v*.5;}
 float s=.5-q.x;
 if(ty<.5){float j=(1.-smoothstep(.0,.11,s))*smoothstep(.01,-.05,q.y);q.y-=j*jaw*.030;q.x-=j*jaw*.008;float o=smoothstep(.30,.395,s)*(1.-smoothstep(.40,.43,s))*(1.-smoothstep(.10,.2,abs(q.y+.03)));q.z*=1.+o*gill*.07;}
 float s2=max(s,0.),c=3.5,am=amp*(.010+.060*pow(s2,1.9)),dm=amp*.060*1.9*pow(max(s2,.001),.9),h=ph-s2*c-lagp;
 float z=am*sin(h)+bend*(s2-.36)*(s2-.36)*.52,dz=dm*sin(h)-am*c*cos(h)+bend*(s2-.36)*1.04,m=1./sqrt(1.+dz*dz);
 return vec3(q.x+dz*m*q.z,q.y,z+q.z*m);}
void main(){vec3 a=pu-p,b=pv-p,n=normalize(cross(a,b)+1e-9);vec3 x=D(p,uv,n),xu=D(pu,uv+vec2(.02,0),n)-x,xv=D(pv,uv+vec2(0,.02),n)-x;mat3 R=ry(rot.x)*rz(rot.y)*rx(rot.z);
 N=R*normalize(cross(xu,xv)+1e-12);vec3 w=R*(x*L)+pos;P=w;Q=p;U=uv;K=k;float e=cam/(cam-w.z);gl_Position=vec4(w.xy*e/hs,-w.z/cam*.5,1.);}`,
FS=`#version 300 es
precision highp float;
in vec3 N,P,Q;in vec2 U;flat in vec4 K;out vec4 o;uniform float T,L,cam,fog,jaw;uniform vec3 fc;uniform vec2 pt;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return .5*n3(p)+.27*n3(p*2.1+3.)+.15*n3(p*4.3+7.)+.08*n3(p*8.7+1.);}
float ce(vec3 p){vec3 i=floor(p),f=fract(p);float d=9.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++)for(int c=-1;c<2;c++){vec3 g=vec3(a,b,c),r=g+vec3(h3(i+g),h3(i+g+17.),h3(i+g+31.))-f;d=min(d,dot(r,r));}return sqrt(d);}
float cau(vec2 u){vec2 p=mod(u*6.2831,6.2831)-250.,i=p;float c=1.,t=T*.42;for(int n=0;n<4;n++){float q=t*(1.-3.5/float(n+1));i=p+vec2(cos(q-i.x)+sin(q+i.y),sin(q-i.y)+cos(q+i.x));c+=1./length(vec2(p.x/(sin(i.x+q)/.005),p.y/(cos(i.y+q)/.005)));}c/=4.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}
vec3 bump(vec3 n,float h){vec3 x=dFdx(P),y=dFdy(P),a=cross(y,n),b=cross(n,x);float d=dot(x,a);return normalize(abs(d)*n-sign(d)*(dFdx(h)*a+dFdy(h)*b));}
vec3 env(vec3 r){float u=r.y;vec3 c=mix(vec3(.010,.022,.034),vec3(.05,.13,.17),smoothstep(-.7,.35,u));c=mix(c,vec3(.55,.80,.88),smoothstep(.45,.98,u)*(.75+.25*sin(r.x*9.+T)));c+=vec3(1.5,1.42,1.25)*pow(max(dot(r,normalize(vec3(-.42,.80,.48))),0.),90.)*2.;return c;}
vec2 scl(vec2 g,out float id){float best=-1.;id=0.;float ed=0.;for(int r=0;r<2;r++){float ro=floor(g.x)+float(r);float y=g.y+.5*mod(ro,2.);float cy=floor(y)+.5;vec2 d=vec2(g.x-ro+.0,(y-cy)*1.0);float l=length(d*vec2(.92,1.12));if(l<.66&&d.x<.9){float q=float(1-r);if(best<0.||r==0){if(!(r==1&&best>=0.)){best=1.-l;ed=smoothstep(.66,.50,l);id=h2(vec2(ro,cy));}}}}return vec2(best,ed);}
void main(){vec3 V=normalize(vec3(0,0,cam)-P),n=normalize(N);if(dot(n,V)<0.)n=-n;float ty=K.x;vec3 KL=normalize(vec3(-.42,.80,.48)),KC=vec3(1.,.95,.87)*2.15,al,c;float a=1.;vec3 sky=vec3(.115,.205,.255),gr=vec3(.028,.042,.055);
 float ca=cau(P.xz/L*.42+P.y/L*.10+vec2(.3,.1))*smoothstep(-.15,.75,n.y);
 if(ty<.5){/* body */
  float s=U.x,wn=fb(Q*9.),cap=0.;
  // the cap: above a line from the mouth over the eye to the nape
  float line=mix(.015,.085,smoothstep(.02,.22,s))+.02*smoothstep(.25,.4,s);cap=smoothstep(-.030,.036,Q.y-line+(wn-.5)*.085+(fb(Q*25.+2.)-.5)*.030)*(1.-smoothstep(.375,.465,s+.34*abs(Q.y-.16)+(wn-.5)*.20+(fb(Q*23.)-.5)*.05))*smoothstep(.0,.05,s+.02);
  vec2 er=vec2(.5-Q.x-.262,Q.y-.080);float ed=length(er);
  float cp0=cap;{float bz=cap*(1.-cap)*4.,sp=fb(Q*vec3(21.,21.,21.)+5.);float wd=smoothstep(-.10,.03,Q.y-line)*(1.-smoothstep(.40,.56,s-.10*(Q.y-.12)))*smoothstep(.02,.08,s);cap=clamp(cap*(1.-.34*bz)+.34*bz*smoothstep(.36,.64,sp),0.,1.);cap=max(cap,wd*smoothstep(.60,.80,sp)*.42);}
  float og=length(vec2((.5-Q.x-.245),(Q.y+.015)*.82));float opc=smoothstep(-.02,.06,(.5-Q.x)-.285);float gr1=exp(-pow((og-.176+(fb(Q*6.)-.5)*.022)/.0085,2.))*opc*(1.-cap)*smoothstep(.07,-.05,Q.y);
  float sm=smoothstep(.39,.47,s)*(1.-smoothstep(.96,1.02,s))*(1.-cap);float id;vec2 sc=scl(vec2(s*36.+fb(Q*5.)*.8,U.y*50.),id);
  float wb=ce(Q*27.),h=(1.-wb)*.0026*cp0+fb(Q*9.)*.010*cp0+fb(Q*60.)*.0008+fb(Q*13.)*.004*(1.-sm)*(1.-cap)+sc.x*.0014*sm-gr1*.0030;vec3 m=bump(n,h*L);m=normalize(mix(n,m,.85*smoothstep(.08,.40,dot(n,V))));
  vec3 pearl=mix(vec3(.40,.355,.41),vec3(.66,.63,.64),smoothstep(.14,-.20,Q.y));float mt=fb(Q*vec3(5.,7.,7.)+9.);pearl*=.72+.55*mt;pearl=mix(pearl,vec3(.33,.29,.36),.60*smoothstep(.10,.30,Q.y)*smoothstep(.42,.6,s));pearl*=.90+.20*fb(Q*7.+4.);
  pearl=mix(pearl,vec3(.66,.36,.33),.55*smoothstep(.16,.02,s)*smoothstep(.10,-.06,Q.y));pearl=mix(pearl,vec3(.62,.24,.20),.55*smoothstep(.45,.62,mt+.08)*exp(-pow((og-.10)/.07,2.))*(1.-smoothstep(.34,.42,s)));
  vec3 red=mix(vec3(.46,.008,.004),vec3(.74,.040,.008),smoothstep(.25,.75,wn));red=mix(red,vec3(.95,.27,.05),smoothstep(.60,.05,cap)*.55);red=mix(red,vec3(.90,.26,.05),.60*exp(-pow((ed-.066)/.018,2.)));red*=.82+.26*smoothstep(.75,.15,wb);
  al=mix(pearl,red,smoothstep(.02,.55,cap));al*=mix(1.,.955+.05*sc.y+.07*(id-.5),sm*smoothstep(-.30,-.10,Q.y));al*=1.-.15*gr1;al*=1.-.16*(1.-cap)*smoothstep(.09,.0,og-.178)*smoothstep(-.005,.02,og-.178)*opc*smoothstep(.10,-.05,Q.y);
  float my=Q.y+.022+Q.z*Q.z*7.;float mo=exp(-pow(my/(.0046+jaw*.014),2.))*(1.-smoothstep(.036,.050,abs(Q.z)))*(1.-smoothstep(.05,.075,s));al*=1.-.90*mo;al=mix(al,al*vec3(1.05,.72,.68),.7*exp(-pow(my/.022,2.))*(1.-smoothstep(.05,.09,s)));al*=mix(.05,1.,smoothstep(.0015+.004*jaw,.005+.006*jaw,s));float so=smoothstep(.044,.062,ed);al*=mix(.30,1.,so);
  float gl=sm*step(.92,id)*sc.y,ro=mix(.34,.52,cap);ro=mix(ro,.20,gl);
  float d=dot(m,KL),wr=max((d+.30)/1.30,0.);vec3 sss=mix(vec3(1.),vec3(1.,.55,.45),.5*(1.-smoothstep(-.1,.55,d)));
  float ao=mix(.42,1.,smoothstep(-.95,.45,m.y));c=al*(KC*wr*wr*sss*.62+mix(gr,sky,.5+.5*m.y)*1.15*ao);c+=al*KC*ca*.95;
  c+=al*vec3(1.,.62,.5)*.10*pow(1.-abs(dot(m,V)),2.);float blotch=smoothstep(.50,.70,fb(Q*vec3(9.,13.,9.)+2.))*(1.-cap);c*=1.-.20*blotch;vec3 sl=normalize(mix(n,m,.35));c+=KC*pow(max(dot(sl,normalize(KL+V)),0.),70.)*.22*(1.-.4*cap);c+=vec3(.55,.80,.90)*pow(max(dot(sl,normalize(vec3(.55,.35,.45)+V*.6)),0.),28.)*.045;
  vec3 H=normalize(KL+V);float nh=max(dot(m,H),0.),a2=ro*ro*ro*ro,dd=nh*nh*(a2-1.)+1.,sp=a2/(3.1416*dd*dd)*.25,f=.04+.96*pow(1.-max(dot(H,V),0.),5.);c+=KC*min(sp,6.)*f*max(d,0.)*mix(1.,3.2,gl)*1.5;
  float fr=.035+.30*pow(1.-max(dot(m,V),0.),4.5)*smoothstep(-.9,.3,n.y);vec3 R=reflect(-V,m);vec3 ir=.5+.5*cos(6.2831*(vec3(0.,.33,.62)+dot(m,V)*1.2+Q.x*1.3+id*.35));c+=env(R)*fr*mix(vec3(1.),ir*1.4,.35*sm)*(.75+.8*sm);c+=env(R)*ir*gl*.34;
 }else if(ty<1.5){/* eye */
  vec2 e=vec2(.5-Q.x-.262,Q.y-.080);float r=length(e)/.049,an=atan(e.y,e.x);float ir=smoothstep(.76,.80,r)*(1.-smoothstep(.90,1.0,r)),st=.72+.28*sin(an*31.+2.*sin(an*7.));
  vec3 iris=mix(vec3(.30,.20,.11),vec3(.46,.47,.45),smoothstep(-.6,.7,sin(an+.6)))*st;al=mix(vec3(.004),iris,ir);al=mix(al,vec3(.05,.03,.03),smoothstep(.90,1.05,r));
  float d=max((dot(n,KL)+.3)/1.3,0.);c=al*(KC*d+sky*.8);vec3 R=reflect(-V,n);c+=env(R)*(.05+.7*pow(1.-max(dot(n,V),0.),4.));vec3 H=normalize(KL+V);c+=KC*pow(max(dot(n,H),0.),420.)*7.;c+=vec3(.4,.6,.66)*pow(max(dot(n,normalize(vec3(.3,.55,.7)+V)),0.),90.)*.5;
 }else{/* fins */
  float v=U.y,u=U.x,nr=ty<2.5?30.:ty<3.5?17.:12.,g=u*nr+.10*sin(v*9.+u*20.),b=smoothstep(.34,.62,v);float q=abs(fract(g)-.5)*2.,q2=abs(fract(g*2.+.25)-.5)*2.;float ray=mix(smoothstep(.45,1.,q),smoothstep(.35,1.,q2)*.8,b);float rw=.55+.45*h1(floor(g)+3.);ray*=(1.-.50*v)*rw;float fold=fb(vec3(u*7.,v*2.2,K.y*3.+2.));
  float seg=.86+.14*sin(v*150.+h1(floor(g))*20.);float thick=mix(1.20,.54,smoothstep(0.,.66,v))*(.62+.76*fold)+(ty>2.5?-.14:0.);
  float ef=.035+.05*h1(floor(g*2.));float eg=smoothstep(1.,1.-ef,v)*smoothstep(0.,.018,u)*smoothstep(1.,.982,u);float nd=max(abs(dot(n,V)),.16);
  a=clamp(thick*.66+ray*.24*seg,0.,.985);a=1.-pow(1.-a,min(1./nd,3.4)*.80);a*=eg;
  al=mix(vec3(.47,.45,.50),vec3(.74,.72,.72),ray*.7+.25*fold)*(.80+.3*fb(Q*12.));al=mix(al,vec3(.60,.46,.46),.30*(1.-smoothstep(0.,.3,v)));
  float d=dot(n,KL),fd=max(d,0.),bk=max(-d,0.);float lit=.34*abs(d)+.34*fd+.62*bk*(1.-.35*ray)+.14;c=al*(KC*lit*.62+mix(gr,sky,.5+.5*n.y)*1.1);c+=al*KC*ca*.55+al*KC*cau(P.xz/L*.42+.3)*.10;
  vec3 m=bump(n,(ray*.0022+fold*.02)*L);vec3 H=normalize(KL+V);c+=KC*pow(max(dot(m,H),0.),46.)*.34;c+=env(reflect(-V,m))*(.03+.42*pow(1.-nd,3.5));}
 float sh=smoothstep(-.34,.05,Q.y+.12);c*=mix(.80,1.,sh);
 c=mix(c,fc*(.25+dot(c,vec3(.33))*.9),fog);c*=1.-.25*fog;
 c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));if(ty<.5&&U.x>.985+.10*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453))discard;o=vec4(c*a,a);}`,
/* dust in the water */
PV=`#version 300 es
precision highp float;in vec4 a;uniform vec2 hs;uniform float T,pr;uniform vec2 dr;out float al;void main(){float z=a.z;vec2 q=vec2(fract(a.x+T*(.004+.006*a.w)+dr.x*z*.05+.012*sin(T*.3+a.w*40.)),fract(a.y+T*.005*(a.w-.3)+dr.y*z*.35+.010*cos(T*.37+a.w*60.)));gl_Position=vec4(q*2.-1.,0.,1.);gl_PointSize=(1.2+z*z*5.5)*pr;al=(.05+.30*(1.-z))*(.6+.4*sin(T*(.5+a.w)+a.w*50.));}`,
PF=`#version 300 es
precision highp float;in float al;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;float k=al*smoothstep(1.,.15,d);o=vec4(vec3(.80,.92,.95)*k,k);}`;

/* ───────── geometry, in body lengths: x forwards (mouth .5, tail root -.5), y up */
function tab(x,y){var n=x.length,d=[],m=[],i;for(i=0;i<n-1;i++)d.push((y[i+1]-y[i])/(x[i+1]-x[i]));m[0]=d[0];m[n-1]=d[n-2];for(i=1;i<n-1;i++)m[i]=(d[i-1]+d[i])/2;
 return function(v){var j=0;v=Math.max(x[0],Math.min(x[n-1],v));while(j<n-2&&v>x[j+1])j++;var h=x[j+1]-x[j],s=(v-x[j])/h,a=s*s,b=a*s;return(2*b-3*a+1)*y[j]+(b-2*a+s)*h*m[j]+(3*a-2*b)*y[j+1]+(b-a)*h*m[j+1]}}
var S=[0,.015,.045,.1,.2,.3,.4,.5,.6,.7,.8,.9,1,1.07,1.17],To=tab(S,[.0015,.062,.118,.196,.268,.298,.302,.300,.296,.264,.204,.136,.084,.052,.004]),Bo=tab(S,[.0015,.070,.118,.178,.242,.284,.314,.334,.332,.292,.222,.144,.082,.050,.004]),Wi=tab(S,[.0015,.058,.100,.150,.194,.216,.224,.232,.226,.194,.140,.084,.046,.026,.003]);
function body(s,f){var c=Math.cos(f),q=Math.sin(f),e=.90,sc=function(t){return(t<0?-1:1)*Math.pow(Math.abs(t),e)},y=sc(q)*(q>0?To(s):Bo(s)),z=sc(c)*Wi(s)*(1-.10*Math.max(0,q)),x=.5-s;
 // brow of the cap, cheek, socket of the eye
 var hd=Math.max(0,1-Math.pow((s-.22)/.20,2)),up=Math.max(0,q);z*=1+.10*hd*up*(1-up)*4*.5;y+=.012*hd*up;var lp=Math.exp(-Math.pow((s-.030)/.022,2)),ly=y+.022;y+=lp*.016*(ly>0?1:-1)*Math.exp(-ly*ly/.0035);x+=.020*Math.exp(-Math.pow(s/.030,2))*Math.exp(-ly*ly/.002);z*=1-.16*Math.exp(-Math.pow((s-.055)/.022,2));var dx=s-.262,dy=y-.080,r=Math.sqrt(dx*dx+dy*dy);if(Math.abs(c)>.2){z+=(c<0?-1:1)*(.020*Math.exp(-r*r/.0042)-.016*Math.exp(-r*r/.0012))}return[x,y,z]}
function build(){var V=[],I=[],parts=[];
 function sheet(nu,nv,fn,k,um){var b=V.length/15,s=I.length,i,j;for(j=0;j<=nv;j++)for(i=0;i<=nu;i++){var u=um?um(i/nu):i/nu,v=j/nv,p=fn(u,v),a=fn(u+.02,v),c=fn(u,v+.02);V.push(p[0],p[1],p[2],a[0],a[1],a[2],c[0],c[1],c[2],u,v,k[0],k[1],k[2],k[3])}
  for(j=0;j<nv;j++)for(i=0;i<nu;i++){var a0=b+j*(nu+1)+i,b0=a0+nu+1;I.push(a0,a0+1,b0,a0+1,b0+1,b0)}parts.push({o:s*4,n:I.length-s,k:k})}
 sheet(120,72,function(u,v){return body(Math.min(1.17,Math.max(0,u)),v*6.28318)},[0,0,0,0],function(t){return 1.17*(.35*t+.65*t*t*(1.6-.6*t))});
 [1,-1].forEach(function(d){var z0=Math.abs(body(.262,.34)[2]);sheet(28,18,function(u,v){var a=u*6.28318,b=v*1.75,r=.0535;return[.5-.262-Math.cos(a)*Math.sin(b)*r,.080+Math.sin(a)*Math.sin(b)*r,d*(z0-.034+Math.cos(b)*r*.84)]},[1,d,0,0])});
 var wv=function(u,v,a,b){return Math.sin(u*a+b)*v};
 // tail: a forked veil on each side
 [1,-1].forEach(function(d){sheet(54,26,function(u,v){var an=(30-82*u)*Math.PI/180,ln=.98*(1-.44*Math.exp(-Math.pow((u-.40)/.12,2)))*(.90+.10*Math.sin(u*9+1))*(1-.30*Math.pow(Math.max(0,u-.84)/.16,2))*(1-.22*Math.pow(Math.max(0,.10-u)/.10,2)),cu=an-.24*v*v*(.55+.6*u)-.06*Math.sin(u*17)*v,r=ln*v,y0=.060-.120*u,sp=(.05+.52*Math.pow(u,.8))*(1-.18*v);
   return[-.455-Math.cos(cu)*r,y0+Math.sin(cu)*r-.05*v*v,d*(.010+sp*r*.80+.038*wv(u,v,19,d)+.018*wv(u,v*v,37,1))]},[2,d,-.5,d*1.7])});
 // dorsal
 sheet(30,16,function(u,v){var s=.43+.42*u,h=.335*Math.pow(1-u,.62)*(.72+.42*Math.min(1,u*7))+.035,an=(104-52*u)*Math.PI/180+.50*v*(.3+.7*u);var b=To(s)-.012;return[.5-s-h*v*(.30+.50*u+.10*v),b+h*v*Math.sin(an)*(1-.10*v),.020*wv(u,v,8,0)*v]},[3,0,.0,.4]);
 [1,-1].forEach(function(d){
  sheet(16,14,function(u,v){var an=(-36-74*u)*Math.PI/180-.20*v,l=.330*(1-.35*u*u)*(.75+.25*Math.sin(u*3.1)),r=l*v,s=.555+.045*u;return[.5-s+Math.cos(an)*-r*.9*(an>-1.57?1:1)-.10*v*v,-Bo(s)*.90+Math.sin(an)*r,d*(.085+.26*r+.012*wv(u,v,8,0))]},[4,d,-.06,d]);
  sheet(16,14,function(u,v){var an=(-16-66*u)*Math.PI/180,l=.34*(1-.42*u)*(.8+.2*Math.sin(u*3.1)),r=l*v,s=.86+.05*u;return[.5-s-Math.cos(an)*r,-Bo(s)*.86+Math.sin(an)*r,d*(.022+.24*r+.010*wv(u,v,9,1))]},[4,d,-.38,d*2]);
  sheet(18,14,function(u,v){var an=(6-74*u)*Math.PI/180,l=.245*(.62+.38*Math.sin(.5+u*2.5)),r=l*v,s=.415+.012*u;return[.5-s-Math.cos(an)*r*.86,-.115-.055*u+Math.sin(an)*r,d*(.198+.52*r)]},[5,d,.085,d*.6])});
 return{v:new Float32Array(V),i:new Uint32Array(I),p:parts}}
function Psari(cv){var g;try{g=cv.getContext("webgl2",{alpha:true,premultipliedAlpha:true,antialias:true,powerPreference:"high-performance"})}catch(e){}if(!g)return null;
 function pr(a,b,at){var p=g.createProgram();[[g.VERTEX_SHADER,a],[g.FRAGMENT_SHADER,b]].forEach(function(x){var s=g.createShader(x[0]);g.shaderSource(s,x[1]);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS)&&!g.isContextLost())console.warn(g.getShaderInfoLog(s));g.attachShader(p,s)});at.forEach(function(n,i){g.bindAttribLocation(p,i,n)});g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return null;var u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);while(n--){var q=g.getActiveUniform(p,n).name;u[q.replace("[0]","")]=g.getUniformLocation(p,q)}return{p:p,u:u}}
 var A=pr(VS,FS,["p","pu","pv","uv","k"]),B=pr(PV,PF,["a"]);if(!A||!B)return null;
 var G=build(),va=g.createVertexArray(),lost=false,q=1;g.bindVertexArray(va);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,G.v,g.STATIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,G.i,g.STATIC_DRAW);
 [[3,0],[3,12],[3,24],[2,36],[4,44]].forEach(function(x,i){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,x[0],g.FLOAT,false,60,x[1])});
 var M=90,d=new Float32Array(M*4),i,vb=g.createVertexArray();for(i=0;i<M*4;i++)d[i]=Math.random();g.bindVertexArray(vb);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,0,0);
 cv.addEventListener("webglcontextlost",function(){lost=true;cv.style.visibility="hidden"});
 return{q:1,draw:function(s){if(lost)return;var r=Math.min(W.devicePixelRatio||1,1.75)*this.q,w=cv.clientWidth,h=cv.clientHeight,cw=Math.round(w*r),ch=Math.round(h*r);if(!cw)return;if(cw!==cv.width||ch!==cv.height){cv.width=cw;cv.height=ch}
  g.viewport(0,0,cw,ch);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
  if(s.dust!==0){g.disable(g.DEPTH_TEST);g.useProgram(B.p);g.bindVertexArray(vb);g.uniform2f(B.u.hs,w/2,h/2);g.uniform1f(B.u.T,s.T);g.uniform1f(B.u.pr,r);g.uniform2f(B.u.dr,s.dx||0,s.dy||0);g.drawArrays(g.POINTS,0,M)}
  if(s.hide)return;g.useProgram(A.p);g.bindVertexArray(va);g.enable(g.DEPTH_TEST);var u=A.u;g.uniform3f(u.pos,s.x-w/2,h/2-s.y,s.z);g.uniform3f(u.rot,s.yaw,s.pitch,s.roll);g.uniform2f(u.hs,w/2,h/2);
  ["L","ph","amp","bend","T","jaw","gill","row","fog"].forEach(function(k){g.uniform1f(u[k],s[k]||0)});g.uniform1f(u.cam,s.cam||1500);g.uniform3fv(u.fc,s.fc||[.10,.22,.28]);g.uniform1fv(u.hy,s.hy);g.uniform1fv(u.hp,s.hp);
  var c=Math.cos(s.yaw);g.depthMask(true);function dr(p){g.drawElements(g.TRIANGLES,p.n,g.UNSIGNED_INT,p.o)}G.p.forEach(function(p){if(p.k[0]<2)dr(p)});
  g.depthMask(false);G.p.filter(function(p){return p.k[0]>1}).sort(function(a,b){return a.k[1]*c-b.k[1]*c}).forEach(dr);g.depthMask(true);g.bindVertexArray(null)}}}
W.Psari=Psari})(window);
