/** A clay house with a lamp and one stone tablet inside: everything it knows stays indoors. State: 0 dark, 1 lit. */
export default {
  keys: [
    [[-1.35, .72, 2.05], [0, .44, 0], 1.75, .35, 1, 2.3, .58],
    [[-2.05, 1.25, 1.75], [0, .4, 0], 1.75, .6, 1, 2.6, .56],
    [[-.34, .42, 1.42], [0, .33, 0], 1.7, .85, .8, 1.75, .5],
    [[-1.5, .85, 2.75], [0, .5, 0], 1.75, 1, .75, 3, .6],
  ],
  glsl: `
#define MUV
#define ENG
#define GLD
#define GLW
#define EMI
float lit(){return smoothstep(0.,1.,sx)*(1.+.05*sin(T*7.)*sin(T*4.3));}
float glw(){return .05+.95*lit();}
vec3 tq(vec3 p){vec3 q=p-vec3(-.04,.222,-.1);q.xz=ro(-.18)*q.xz;return q;}
float walls(vec3 p){vec3 q=p-vec3(0,.42,0);float d=box(q,vec3(.68,.42,.52),.03);d=max(d,-box(q-vec3(0,-.01,0),vec3(.6,.36,.44),.01));
d=max(d,-box(p-vec3(0,.32,.5),vec3(.19,.265,.2),.02));d=max(d,-box(vec3(abs(p.x)-.43,p.y-.5,p.z-.5),vec3(.065,.085,.2),.01));d=max(d,-box(vec3(abs(p.x)-.62,p.y-.5,p.z),vec3(.2,.085,.07),.01));
float r=box(p-vec3(0,.875,0),vec3(.7,.05,.54),.015);r=max(r,-box(p-vec3(0,.91,0),vec3(.62,.05,.46),.01));return min(d,r);}
vec2 map(vec3 p){float g=p.y;if(g<.09)g-=rough(p.xz);float b=box(p-vec3(0,.48,0),vec3(.75,.5,.7),0.);if(b>.25)return un(vec2(g*.85,1.),vec2(b,4.));
float d=walls(p);d=min(d,box(p-vec3(0,.02,.62),vec3(.26,.03,.1),.012));for(int i=0;i<5;i++){float x=float(i)*.26-.52;d=min(d,length(vec2(length(p.xy-vec2(x,.77))-.0,max(abs(p.z)-.58,0.)))-.022);}
vec3 q=tq(p);float t=box(q,vec3(.125,.17,.04),.03);if(t<.04)t+=.009*(q.z>0.?signs(q.xy*2.9):0.);
vec3 l=p-vec3(.3,.14,.02);float bowl=max(abs(length(l-vec3(0,.06,0))-.085)-.012,l.y-.06);bowl=min(bowl,min(cyl(l+vec3(0,.05,0),.016,.04,.004),cyl(l+vec3(0,.082,0),.06,.01,.005)));float fl=length(vec3(l.x,(l.y-.12)*.5,l.z))-.024;
return un(un(vec2(g*.85,1.),vec2(d*.9,4.)),un(vec2(t*.8,2.),un(vec2(bowl*.8,3.),vec2(fl*.6,5.))));}
vec2 muv(vec3 p){return tq(p).xy*1.4;}
float eng(vec3 p){vec3 q=tq(p);return length(q)<.26&&q.z>0.?signs(q.xy*2.9):0.;}
float room(vec3 p){return step(abs(p.x),.63)*step(abs(p.z),.47)*step(p.y,.82);}
float gld(vec3 p){float in_=room(p);float z=p.z-.45;float beam=smoothstep(.02,.12,z)*smoothstep(.2+.34*z,.1+.1*z,abs(p.x))*exp(-1.5*z);return lit()*(1.3*in_+1.5*beam);}
vec3 emi(vec3 p,float m){if(m<3.5||m>4.5)return vec3(0);float r=length(p-vec3(.3,.28,.02));float in_=room(p);float door=smoothstep(.12,.0,abs(p.z-.5))*smoothstep(.3,.18,abs(p.x))*step(p.y,.62);return cK*lit()*(.2*in_*exp(-1.9*r)+.03*door);}
`,
};
