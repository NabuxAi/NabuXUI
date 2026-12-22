/** Four steps, one tablet climbing them. State: 0 at the foot, 3 at the top. */
export default {
  keys: [
    [[-2.7, .62, 1.9], [-1.1, .5, 0], 1.95, 0, 1, 2.1, .58],
    [[-2.2, 1.25, 2.9], [-.25, .55, 0], 1.75, 1, 1, 3.3, .6],
    [[-1.7, 1.7, 2.7], [.4, .7, 0], 1.75, 2, 1, 3.4, .6],
    [[.1, 1.55, 1.75], [1.42, 1.32, 0], 1.8, 3, 1, 2.2, .66],
  ],
  glsl: `
#define MUV
#define ENG
#define GLD
#define GLW
#define EMI
float hi(float i){return .3*(i+1.);}
float cx(float i){return -1.35+.92*i;}
float glw(){return .02+1.2*smoothstep(2.5,3.,sx);}
vec3 lead(){float i=floor(min(sx,2.999)),f=fract(min(sx,2.999));f=smoothstep(.15,.85,f);return vec3(mix(cx(i),cx(i+1.),f),mix(hi(i),hi(i+1.),f)+.34*sin(f*3.14159)+.27,.12);}
float tabl(vec3 q){return box(q,vec3(.165,.25,.045),.04);}
vec3 lq(vec3 p){vec3 q=p-lead();q.xz=ro(.35)*q.xz;return q;}
vec2 oth(vec3 p){float d=1e3;for(int i=0;i<5;i++){float f=float(i);float s=f<2.?0.:f<4.?1.:2.;vec3 q=p-vec3(cx(s)+(mod(f,2.)*.34-.17),hi(s)+.25,-.42-.17*mod(f*1.7,1.)*2.);q.xz=ro(.25+.3*h1(vec2(f,2.)))*q.xz;d=min(d,tabl(q));}return vec2(d,4.);}
vec2 map(vec3 p){float g=p.y;if(g<.09)g-=rough(p.xz);float s=1e3;for(int i=0;i<4;i++){float f=float(i);s=min(s,box(p-vec3(cx(f)+.02,hi(f)*.5-.02,0.),vec3(.47,hi(f)*.5+.02,.95),.018));}s-=rough(p.xz*1.3+p.y)*.5;
float e=1e3;for(int i=0;i<4;i++){float f=float(i);e=min(e,box(p-vec3(cx(f)-.445,hi(f)-.012,0.),vec3(.012,.012,.955),.006));}
vec3 q=lq(p);float l=tabl(q);if(l<.05)l+=.012*(q.z>0.?signs(q.xy*2.4+vec2(.4,0.)):0.);
vec2 r=un(vec2(g*.85,1.),vec2(s*.95,1.));r=un(r,vec2(e,3.));r=un(r,oth(p));return un(r,vec2(l*.8,2.));}
vec2 muv(vec3 p){return lq(p).xy;}
float eng(vec3 p){vec3 q=lq(p);if(length(q)<.42)return q.z>0.?signs(q.xy*2.4+vec2(.4,0.)):0.;return 0.;}
float gld(vec3 p){return 1.4*exp(-3.*length(p-lead()+vec3(0,.25,0)));}
vec3 emi(vec3 p,float m){return m<1.5?cK*.02*smoothstep(2.4,3.,sx)*exp(-2.5*length(p-vec3(cx(3.),hi(3.),.1))):vec3(0);}
`,
};
