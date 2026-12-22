/** A lapis cylinder seal rolls over wet clay and leaves its writing behind. State: how far it has rolled. */
export default {
  keys: [
    [[-1.25, .34, 1.5], [0, .4, .3], 2.4, 0, 1, 1.6, .58],
    [[.35, .2, 1.95], [1.75, .3, 0], 1.65, 2.1, 1, 2.1, .86],
    [[1.5, 1.9, 2.3], [3.1, .05, -.1], 1.7, 4.1, 1, 3, .72],
    [[3.75, .16, .62], [5.6, .3, -.25], 1.35, 5.9, 1, 2, .95],
    [[5.75, .62, 1.95], [7.2, .36, 0], 1.6, 7.3, 1, 2.2, .84],
  ],
  glsl: `
#define MUV
#define ENG
#define GLD
float press(vec2 p){float on=smoothstep(.02,-.05,p.x-sx)*smoothstep(-2.6,-2.2,p.x);float in1=smoothstep(.77,.74,abs(p.y));float rail=smoothstep(.03,.012,abs(abs(p.y)-.79))+.35*smoothstep(.05,.03,abs(abs(p.y)-.89));return on*(in1*(.012-.026*signs(p))+rail*.013);}
vec2 cuv(vec3 p){float a=atan(p.x-sx,-(p.y-RAD));return vec2(a*RAD+sx,p.z);}
float body(vec3 p){vec2 q=vec2(length(p.xy-vec2(sx,RAD)),abs(p.z));return max(q.x-RAD,q.y-.87);}
float caps(vec3 p){vec2 q=vec2(length(p.xy-vec2(sx,RAD)),abs(p.z));vec2 d=abs(q-vec2(0.,.895))-vec2(RAD-.008,.022);float a=min(max(d.x,d.y),0.)+length(max(d,0.))-.018;a=min(a,length(vec2(q.x-RAD+.004,q.y-.79))-.013);a=min(a,length(vec2(q.x-.1,q.y-.93))-.016);return max(a,-(q.x-.085));}
vec2 map(vec3 p){float g=p.y;if(g<.09)g-=rough(p.xz)-press(p.xz);float b=body(p);if(b<.05)b+=.02*signs(cuv(p));vec2 r=vec2(g*.85,1.);r=un(r,vec2(b*.8,2.));return un(r,vec2(caps(p),3.));}
vec2 muv(vec3 p){return cuv(p);}float eng(vec3 p){return signs(cuv(p));}float gld(vec3 p){return exp(-3.*length(vec2(p.x-sx,max(abs(p.z)-.9,0.))));}
`,
};
