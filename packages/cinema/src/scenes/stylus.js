/** A reed pen writes on its own. State: where the point has got to. */
export default {
  keys: [
    [[-1, .44, 1.6], [.2, .38, 0], 2, .45, 1, 1.8, .6],
    [[-.5, 1, 1.9], [.75, .24, 0], 1.9, 1.2, 1, 2.3, .6],
    [[.1, 1.7, 2.1], [1.35, .12, 0], 1.75, 1.9, 1, 2.7, .6],
    [[1.75, .34, 1.7], [2.95, .42, .1], 1.8, 3.1, 1, 2.1, .66],
  ],
  glsl: `
#define GLD
vec3 tip(){float b=abs(sin(sx*16.));return vec3(sx,-.015+.11*b,.42*sin(sx*5.));}
const vec3 AX=vec3(-.38,.86,.34);
vec2 pen(vec3 p){vec3 q=p-tip(),x=normalize(AX);float h=dot(q,x);vec3 e=q-x*h;vec3 u=normalize(cross(x,vec3(0,0,1))),w=cross(x,u);vec2 c=abs(vec2(dot(e,u),dot(e,w)));float rr=mix(.012,.07,smoothstep(0.,.42,h))-.012*smoothstep(.6,1.9,h);float k=smoothstep(.2,.5,h);float d=mix(max(c.x,c.y),length(c),k)-rr;d-=.012*(smoothstep(.03,.015,abs(h-.58))+smoothstep(.03,.015,abs(h-.98)));return vec2(max(max(d*.85,-h),h-1.9),h);}
float wr(vec2 p){return smoothstep(.03,-.03,p.x-sx)*smoothstep(-2.6,-2.2,p.x)*smoothstep(.75,.7,abs(p.y))*signs(p);}
vec2 map(vec3 p){float g=p.y;if(g<.09)g-=rough(p.xz)-.045*wr(p.xz)+.02*smoothstep(.02,.0,abs(abs(p.z)-.82));vec2 q=pen(p);return un(vec2(g*.8,1.),vec2(q.x,q.y>.6&&q.y<.96?2.:3.));}
float gld(vec3 p){return exp(-3.*length(p.xz-vec2(sx,tip().z)));}
`,
};
