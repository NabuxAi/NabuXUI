/** A balance weighs an answer. State: -1 left pan down, 0 level, 1 right pan down. */
export default {
  keys: [
    [[-1.5, .7, 1.9], [-.35, .74, 0], 1.9, -1, 1, 2.1, .6],
    [[-1.2, 1.3, 2.35], [0, .78, 0], 1.75, -.35, 1, 2.6, .6],
    [[.2, .95, 1.55], [.72, .64, 0], 1.85, .3, 1, 1.6, .62],
    [[-1.05, .55, 2.35], [0, .76, 0], 1.7, 1, 1, 2.5, .64],
  ],
  glsl: `
#define MUV
#define ENG
#define GLD
#define GLW
float glw(){return .02+.9*smoothstep(.4,1.,sx);}
float A(){return -.24*sx;}
vec3 pan(float s){return vec3(s*.82*cos(A()),1.32+s*.82*sin(A())-.72,0.);}
float dish(vec3 q){float l=length(q.xz);float d=length(vec2(l,q.y-.32))-.42;d=abs(d)-.01;d=max(d,q.y+.0);return max(d,l-.32);}
float rods(vec3 q){float d=1e3;for(int i=0;i<3;i++){float a=2.0944*float(i)+.4;d=min(d,cap(q,vec3(0,.72,0),vec3(.3*cos(a),-.0,.3*sin(a)),.008));}return d;}
vec3 wq(vec3 p){vec3 q=p-pan(1.)-vec3(0,.05,0);q.xz=ro(.5)*q.xz;return q;}
vec2 map(vec3 p){float g=p.y;if(g<.09)g-=rough(p.xz);
float d=cyl(p-vec3(0,.04,0),.34,.045,.02);d=min(d,cyl(p-vec3(0,.11,0),.22,.03,.015));d=min(d,cap(p,vec3(0,.1,0),vec3(0,1.36,0),.028+.012*smoothstep(.03,.0,abs(p.y-.72))));
vec3 q=p-vec3(0,1.32,0);q.xy=ro(A())*q.xy;d=min(d,box(q,vec3(.84,.034-.014*abs(q.x),.022),.008));d=min(d,length(p-vec3(0,1.42,0))-.055);d=min(d,length(vec2(length(q.xy)-.085,q.z))-.012);
for(int i=0;i<2;i++){float s=float(i)*2.-1.;vec3 e=p-pan(s);d=min(d,min(dish(e),rods(e)));}
vec3 a=p-pan(-1.);float w=box(a-vec3(-.08,.0,.02),vec3(.085),.012);w=min(w,box(a-vec3(.1,-.015,-.05),vec3(.07),.012));w=min(w,box(a-vec3(-.02,.15,-.01),vec3(.06),.012));
vec3 z=wq(p);float l=box(z,vec3(.13,.16,.05),.035);if(l<.05)l+=.01*(z.z>0.?signs(z.xy*2.8):0.);
return un(un(vec2(g*.85,1.),vec2(d*.9,3.)),un(vec2(w,4.),vec2(l*.8,2.)));}
vec2 muv(vec3 p){return wq(p).xy;}
float eng(vec3 p){vec3 q=wq(p);return length(q)<.3&&q.z>0.?signs(q.xy*2.8):0.;}
float gld(vec3 p){return .7*exp(-2.4*length(p.xz-vec2(pan(1.).x,0.)))*(1.+sx)+.3*exp(-3.*length(p.xz));}
`,
};
