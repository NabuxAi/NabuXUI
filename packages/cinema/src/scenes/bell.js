/** A bell rings and its sound travels through the clay as rings. State: how many times it has swung. */
export default {
  keys: [
    [[-1.5, .5, 1.7], [0, .86, 0], 1.9, .25, 1, 2.1, .6],
    [[-1.9, 1.15, 2.6], [0, .62, 0], 1.8, 1.5, 1, 3.1, .62],
    [[-1.1, 2.9, 2.3], [.1, .1, 0], 1.65, 3.2, 1, 3.4, .5],
    [[-1.2, .3, 1.5], [0, .72, 0], 1.75, 4.5, 1, 1.7, .7],
    [[-1.6, .7, 2.6], [0, .72, 0], 1.75, 6, 1, 2.9, .66],
  ],
  glsl: `
#define MUV
#define ENG
#define GLD
#define GLW
float glw(){return .05+.5*abs(sin(sx*3.14159));}
float wave(vec2 p){float r=length(p);float w=sin(r*13.-sx*9.-T*.8);w=sign(w)*pow(abs(w),1.6);return w*.028*smoothstep(.12,.5,r)*exp(-r*.42)*smoothstep(0.,.6,sx);}
vec3 bl(vec3 p){vec3 q=p-vec3(0,1.62,0);q.xy=ro(.3*sin(sx*3.14159))*q.xy;return q+vec3(0,1.2,0);}
float prof(float y){return .2+.05*(1.-y)+.2*exp(-y*4.2)+.05*exp(-y*30.);}
vec2 bell(vec3 q){float l=length(q.xz),y=q.y;float R=prof(max(y,0.));float d=(l-R)*.72;float top=length(vec2(l,max(y-.56,0.)*1.05))-prof(.56);d=y>.56?top*.8:d;d=abs(d)-.018;d=max(d,-y);d-=.008*(smoothstep(.02,.008,abs(y-.13))+smoothstep(.02,.008,abs(y-.37))+smoothstep(.016,.006,abs(y-.41)));float m=y>.14&&y<.36?2.:3.;
float k=length(vec2(length(q.xy-vec2(0,.88))-.075,q.z))-.022;k=min(k,cap(q,vec3(0,.7,0),vec3(0,.12,0),.012));k=min(k,length(q-vec3(0,.04,0))-.07);return un(vec2(d,m),vec2(k,3.));}
vec2 map(vec3 p){float g=p.y-wave(p.xz);if(g<.09)g-=rough(p.xz);vec3 q=bl(p);vec2 b=length(q-vec3(0,.4,0))>.95?vec2(length(q-vec3(0,.4,0))-.85,3.):bell(q);return un(vec2(g*.7,1.),b);}
vec2 muv(vec3 p){vec3 q=bl(p);return vec2(atan(q.x,q.z)*.36,q.y);}
float eng(vec3 p){vec3 q=bl(p);return q.y>.15&&q.y<.35?signs(vec2(atan(q.x,q.z)*.72,(q.y-.25)*1.9)):0.;}
float gld(vec3 p){float r=length(p.xz);return .9*exp(-1.8*r)+1.1*smoothstep(.72,1.,sin(r*13.-sx*9.-T*.8))*exp(-r*.6)*smoothstep(0.,.6,sx);}
`,
};
