/*
 * The two passes every film is drawn with.
 *
 *   HEAD + scene + TAIL   ray-marches the scene; alpha carries the blur radius
 *   POST                  depth of field, bloom, vignette and grain
 *
 * A scene must define   vec2 map(vec3 p)   -> (distance, material)
 * and may define (after `#define NAME`):
 *   MUV   vec2 muv(vec3 p)          where the stone's veins are read from
 *   ENG   float eng(vec3 p)         0..1 engraving: gold inlay on stone, ink on paper and clay
 *   GLD   float gld(vec3 p)         0..1 coloured light the subject throws on the ground
 *   GLW   float glw()               how much the inlay glows by itself
 *   EMI   vec3 emi(vec3 p, float m) light the surface gives off
 *   SKY   vec3 sky(vec3 d)          what a ray that hits nothing sees
 *
 * Materials: 1 clay ground, 2 polished stone with inlay, 3 metal, 4 fired clay,
 * 5 light source, 6 water, 7 paper.
 */
export const HEAD = `
precision highp float;
uniform vec2 R,off;uniform vec3 cp,ct;uniform float fov,sx,T,key,foc,dim;
uniform vec3 cA,cB,cM,cK,cF,cS;
const float PI=3.14159265;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
mat2 ro(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float box(vec3 p,vec3 b,float r){vec3 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,max(d.y,d.z)),0.)-r;}
float cyl(vec3 p,float r,float h,float k){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r-k,h-k);return length(max(d,0.))+min(max(d.x,d.y),0.)-k;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,e=b-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.))-r;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
vec2 un(vec2 a,vec2 b){return a.x<b.x?a:b;}
float rough(vec2 p){return .012*(ns(p*3.)-.5)+.006*(ns(p*11.)-.5);}
float wedge(vec2 p,float len){float t=p.y,w=mix(.062,.009,smoothstep(0.,.1,t));w*=smoothstep(-.012,.012,t);return clamp(1.-abs(p.x)/max(w,.001),0.,1.)*(1.-smoothstep(len*.75,len,t))*mix(1.,.5,smoothstep(0.,.12,t));}
const float RAD=.36;
/* One signs function cuts the stone and presses the clay, so a print matches its seal. */
float signs(vec2 q){float cw=2.*PI*RAD/10.,ch=.29;vec2 g=vec2(q.x/cw,q.y/ch+.5);vec2 id=floor(g),f=fract(g)-.5;if(abs(id.y)>2.5)return 0.;id.x=mod(id.x,10.);f*=vec2(cw,ch);float r=h1(id+3.7),d=0.;
if(r<.36){d=max(wedge(f+vec2(.05,.115),.23),wedge(f+vec2(-.05,.1),.2));}
else if(r<.68){vec2 e=vec2(f.y,f.x);d=max(wedge(e+vec2(.065,.1),.2),wedge(e+vec2(-.06,.1),.2));}
else if(r<.86){d=max(wedge(f+vec2(0.,.115),.23),wedge(vec2(f.y,f.x)+vec2(0.,.1),.2));}
else{vec2 e=mat2(.7,-.7,.7,.7)*f;d=max(wedge(e+vec2(.03,.06),.1),wedge(vec2(-e.x,e.y)+vec2(.06,.06),.1));}
return d;}
`;

export const TAIL = `
#ifndef MUV
vec2 muv(vec3 p){return p.xy*1.5+p.z;}
#endif
#ifndef ENG
float eng(vec3 p){return 0.;}
#endif
#ifndef GLD
float gld(vec3 p){return 0.;}
#endif
#ifndef GLW
float glw(){return .012;}
#endif
#ifndef EMI
vec3 emi(vec3 p,float m){return vec3(0);}
#endif
vec3 nrm(vec3 p,float e){vec2 k=vec2(1,-1)*e;return normalize(k.xyy*map(p+k.xyy).x+k.yyx*map(p+k.yyx).x+k.yxy*map(p+k.yxy).x+k.xxx*map(p+k.xxx).x);}
float shadow(vec3 o,vec3 d){float t=.03,s=1.;for(int i=0;i<22;i++){float h=map(o+d*t).x;s=min(s,9.*h/t);t+=clamp(h,.025,.3);if(s<.01||t>4.)break;}return clamp(s,0.,1.);}
vec3 env(vec3 d){vec3 c=vec3(.006,.007,.02)+cF*vec3(.1,.08,.095)*smoothstep(-.1,.9,d.y);
float a=smoothstep(.12,.02,abs(d.y-.42-.12*d.x))*smoothstep(-.1,.5,-d.x);c+=cK*1.12*a;
a=smoothstep(.2,.03,abs(d.y-.3))*smoothstep(.15,.75,d.x);c+=cF*2.3*a;
c+=vec3(1.1,1.05,1.)*smoothstep(.965,.99,dot(d,normalize(vec3(-.1,1.,.35))));return c;}
void main(){vec2 uv=(2.*gl_FragCoord.xy-R)/min(R.x,R.y*1.25)+off;
vec3 f=normalize(ct-cp),r=normalize(cross(f,vec3(0,1,0))),u=cross(r,f),rd=normalize(f*fov+uv.x*r+uv.y*u);
float t=.05,m=0.;for(int i=0;i<110;i++){vec2 h=map(cp+rd*t);if(h.x<.0009*t){m=h.y;break;}t+=h.x;if(t>16.)break;}
vec3 L=normalize(vec3(-.86,.27,-.12)),B=normalize(vec3(.8,.5,-.75)),col=vec3(0);
if(m>.5){vec3 p=cp+rd*t,n=nrm(p,.0012+.0006*t),v=-rd;float sh=shadow(p+n*.012,L),dl=max(dot(n,L),0.)*sh,db=max(dot(n,B),0.);
float ao=clamp(.35+map(p+n*.12).x*5.,0.,1.),fr=pow(1.-max(dot(n,v),0.),5.);vec3 kl=cK*key;float fine=smoothstep(3.,1.2,t);/* detail smaller than a pixel turns to moire: let it go with distance */
if(m<1.5){vec2 w=p.xz+p.y*vec2(1.3,.9);float k=fbm(w*5.);vec3 a=mix(vec3(.034,.024,.021),vec3(.082,.056,.044),k)*cS;a*=mix(1.,.8+.4*ns(w*60.),fine);float gl=mix(20.,70.,k);
col=a*(kl*dl+cF*db*.45*ao+vec3(.02,.022,.05)*ao);vec3 H=normalize(L+v);col+=kl*sh*pow(max(dot(n,H),0.),gl)*.16;H=normalize(B+v);col+=cF*pow(max(dot(n,H),0.),gl)*.22*ao;
col+=a*(cB*3.+cK*.05)*gld(p)*ao;}
else if(m<2.5){vec2 st=muv(p);float s=eng(p),k=fbm(st*4.),vn=fbm(st*3.+7.);
vec3 a=mix(cA,cB,smoothstep(.25,.75,k));a=mix(a,vec3(.2,.24,.34),smoothstep(.018,.0,abs(vn-.5))*.3*k);
float py=smoothstep(.86,.93,ns(st*120.))*smoothstep(.5,.7,fbm(st*5.+2.));vec3 rf=env(reflect(rd,n));
col=a*(kl*dl+cF*db*.8+vec3(.05,.06,.16)*ao)+rf*(.05+.95*fr)*mix(.4,1.,ao)*(1.-s*.7);col+=py*cM*(dl*2.4+.12+rf.r*.5);
col=mix(col,cM*(dl*.8+glw()+rf*.5),smoothstep(.12,.4,s)*.9);}
else if(m<3.5){vec3 rf=env(reflect(rd,n));float br=ns(vec2(atan(p.y-RAD,p.x-sx)*3.,length(p.xy-vec2(sx,RAD))*90.));col=cM*(rf*(.8+.2*br)+kl*dl*.07+.004)*mix(.3,1.,ao)+fr*rf*.3;}
else if(m<4.5){vec2 w=p.xy+p.zx*vec2(.8,.45);float k=fbm(w*6.5);vec3 a=mix(vec3(.13,.085,.056),vec3(.27,.18,.115),k)*cS;a*=mix(.97,.8+.35*ns(w*70.),fine);a*=1.-.45*eng(p);vec3 H=normalize(L+v);col=a*(kl*dl*1.25+cF*db*.6+vec3(.03,.032,.06)*ao)+kl*sh*pow(max(dot(n,H),0.),24.)*.06;}
else if(m<5.5){col=cK*.5;}
else if(m<6.5){vec3 q=reflect(rd,n);q.y=abs(q.y);
#ifdef SKY
vec3 rf=sky(q);
#else
vec3 rf=env(q);
#endif
col=cA*.12*(.4+ao)+rf*(.06+.94*fr);col+=cB*gld(p)*.9;}
else{float k=fbm(p.xz*9.);vec3 a=mix(vec3(.46,.38,.27),vec3(.66,.57,.43),k);a*=mix(.98,.88+.2*ns(p.xz*140.),fine);a=mix(a,cA*.6+.012,smoothstep(.1,.45,eng(p))*.92);col=a*(kl*dl*.36+cF*db*.26*ao+vec3(.035,.034,.05)*ao);}
col+=emi(p,m);}
float fog=clamp(m>.5?1.-exp(-.035*t*t):1.,0.,1.);
#ifdef SKY
col=mix(col,sky(rd),m>.5?fog*.85:1.);
#else
col=mix(col,vec3(.003,.003,.008)+cK*.05*pow(max(dot(rd,L),0.),9.)*key,fog);
#endif
/* dust in the key light */
for(int i=0;i<3;i++){float z=1.+float(i)*.9;if(z<t){vec3 q=cp+rd*z;vec2 g=vec2(dot(q,r),dot(q,u))*7.+vec2(T*.06,-T*.04)+float(i)*9.;vec2 c=fract(g)-.5;float o=h1(floor(g));c+=(vec2(o,fract(o*37.))-.5)*.7;col+=cK*.32*smoothstep(.035,.0,length(c))*step(.72,o)*.22*key;}}
col*=1.-dim*.82;
col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);col=pow(clamp(col,0.,1.),vec3(.4545));
float z=m>.5?t:16.;gl_FragColor=vec4(col,clamp(abs(1./foc-1./z)*1.35-.03+dim*.5,0.,1.));}
`;

export const POST = `
precision highp float;uniform sampler2D S;uniform vec2 R;uniform float T;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec2 u=gl_FragCoord.xy/R,px=vec2(R.y/R.x,1.);vec4 c=texture2D(S,u);float a=h1(gl_FragCoord.xy*.017)*6.283;vec3 s=c.rgb,bl=vec3(0);float w=1.;
for(int i=0;i<30;i++){float k=(float(i)+.5)/30.,r=sqrt(k);a+=2.39996;vec2 d=vec2(cos(a),sin(a))*r;vec4 t=texture2D(S,u+d*px*.026*max(c.a,.06));float q=smoothstep(0.,.25,t.a-r*c.a*.6+.12);t.rgb*=1.+2.*smoothstep(.6,1.,dot(t.rgb,vec3(.33)));s+=t.rgb*q;w+=q;
vec3 b=texture2D(S,u+d*px*.11).rgb;bl+=b*b*smoothstep(.45,1.,max(b.r,b.b));}
vec3 o=s/w+bl/30.*vec3(.9,.66,.5);vec2 q=u-.5;o*=1.-dot(q,q)*1.35;float l=dot(o,vec3(.3,.6,.1));o=mix(o,o*vec3(.86,.95,1.16),smoothstep(.35,0.,l)*.6);o+=(h1(gl_FragCoord.xy*.013+fract(T*7.))-.5)*.045;gl_FragColor=vec4(o,1);}
`;
