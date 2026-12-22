/** A papyrus roll opens and the text comes up behind it. State: how far it has unrolled. */
export default {
  keys: [
    [[-1.3, .5, 1.6], [.1, .24, .1], 2, .35, 1, 1.75, .6],
    [[-.7, 1.35, 1.9], [.7, .08, 0], 1.8, 1.4, 1, 2.4, .6],
    [[.3, 2.1, 1.7], [1.2, .0, 0], 1.7, 2.3, 1, 2.6, .5],
    [[1.6, .42, 1.75], [3, .24, 0], 1.8, 3.3, 1, 2, .68],
  ],
  glsl: `
#define ENG
#define MUV
#define GLD
float sr(){return .235-.022*sx;}
float sh(vec2 p){return .03+.022*sin(p.x*3.1+.6)*smoothstep(.0,.5,sx-p.x)+.05*smoothstep(-1.75,-2.05,p.x);}
vec2 rol(vec3 p){vec3 q=p-vec3(sx,sr()+.03,0.);float l=length(q.xy);float a=atan(q.y,q.x);float d=max(l-sr()-.006*sin(a+l*180.),abs(q.z)-.72);float k=max(l-.045,abs(q.z)-.86);k=min(k,length(vec3(q.xy,abs(q.z)-.9))-.075);k=min(k,length(vec2(l-.05,abs(q.z)-.78))-.018);return un(vec2(d*.8,7.),vec2(k,3.));}
vec2 map(vec3 p){float g=p.y;if(g<.09)g-=rough(p.xz);float s=max(abs(p.y-sh(p.xz))-.006,max(max(p.x-sx,-2.1-p.x),abs(p.z)-.7));return un(un(vec2(g*.85,1.),vec2(s*.7,7.)),rol(p));}
vec2 muv(vec3 p){return p.xz;}
float eng(vec3 p){if(p.y>.12||p.x>sx-.02)return 0.;vec2 q=p.xz;float in1=smoothstep(.58,.56,abs(q.y));float on=smoothstep(.0,.5,sx-.12-q.x)*smoothstep(-1.9,-1.8,q.x);float r=smoothstep(.006,.002,abs(abs(q.y)-.62));return on*max(in1*signs(vec2(q.x*1.55,q.y*1.55)),r);}
float gld(vec3 p){return .5*exp(-3.*abs(p.x-sx))*exp(-1.*max(abs(p.z)-.7,0.));}
`,
};
