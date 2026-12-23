/** A chain lies slack on the clay, then pulls tight; one of its links is stone, and light runs down it. State: 0 slack, 1 tight. */
export default {
  keys: [
    [[-1.15, .62, 1.45], [.02, .3, 0], 1.75, .12, 1, 1.75, .56],
    [[-2.1, .95, 1.5], [.1, .42, 0], 1.7, .5, 1, 2.4, .5],
    [[-.55, 1.12, 1.15], [.02, .62, 0], 1.75, .86, 1, 1.4, .54],
    [[-1.7, .62, 2.35], [0, .66, 0], 1.75, 1, 1, 2.7, .5],
  ],
  glsl: `
#define MUV
#define ENG
#define GLD
#define GLW
#define EMI
float glw(){return .05+.75*smoothstep(.3,1.,sx);}
float hang(float x){return mix(.17+.16*x*x/(1.+.25*x*x),.66,smoothstep(0.,1.,sx));}
float beat(float x){float d=x-(fract(T*.16+sx)*7.-3.5);return exp(-14.*d*d)*smoothstep(.25,.9,sx);}
float link(vec3 q){q.x=max(abs(q.x)-.13,0.);return length(vec2(length(q.xy)-.125,q.z))-.044;}
vec3 cq(vec3 p){vec3 q=p-vec3(0,hang(p.x),0);q.yz=ro(.35)*q.yz;return q;}
vec2 map(vec3 p){float g=p.y;if(g<.09)g-=rough(p.xz);vec3 q=cq(p);float far=length(q.yz)-.24;if(far>.12)return un(vec2(g*.85,1.),vec2(far*.8,3.));
float c=floor(q.x/.84+.5);vec3 a=vec3(q.x-c*.84,q.yz);float x=q.x-.42;vec3 b=vec3(x-floor(x/.84+.5)*.84,q.z,q.y);float A=link(a)-(abs(c)<.5?.012:0.);
return un(vec2(g*.85,1.),un(vec2(A*.72,abs(c)<.5?2.:3.),vec2(link(b)*.72,3.)));}
vec2 muv(vec3 p){return cq(p).xy*1.2;}
float eng(vec3 p){vec3 q=cq(p);float t=max(abs(q.x)-.13,0.);float r=length(vec2(t,q.y))-.125;return abs(q.x)<.36&&q.z>0.?signs(vec2(q.x*2.1,q.y*2.1))*smoothstep(.04,.015,abs(r)):0.;}
float gld(vec3 p){return exp(-2.4*length(p.xz))*(.25+.6*sx)+.9*beat(p.x)*exp(-5.*abs(p.z));}
vec3 emi(vec3 p,float m){return m>1.5&&m<3.5?cK*.42*beat(p.x):vec3(0);}
`,
};
