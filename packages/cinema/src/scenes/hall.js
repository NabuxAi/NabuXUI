/** An endless hall of tablets; one of them answers. State: 0 the hall sleeps, 1 the answer has risen and glows. */
export default {
  keys: [
    [[-.42, .62, 3.4], [-.1, .5, 0], 1.55, 0, 1.3, 2.8, 0],
    [[-.42, .55, 1.6], [.05, .46, -2], 1.6, .1, 1.3, 2.6, 0],
    [[-.42, 1.5, .4], [.25, .3, -2.4], 1.6, .5, 1.15, 2.9, 0],
    [[-.36, .62, -.9], [.21, .66, -2.25], 1.9, 1, 1, 1.45, 0],
  ],
  glsl: `
#define MUV
#define ENG
#define GLD
#define GLW
const vec2 C=vec2(.42,.9);
const vec2 HIT=vec2(0.,-3.);
float glw(){return .02+2.2*sx;}
float one(vec3 p,vec2 id,out vec3 q){float r=h1(id+.7);float h=.3+.09*r;float hi=step(length(id-HIT),.1);q=p-vec3((id.x+.5)*C.x,h+hi*sx*.3,(id.y+.5)*C.y);q.xz=ro((r-.5)*.3*(1.-hi))*q.xz;q.yz=ro(.07*(r-.3)*(1.-hi))*q.yz;float d=box(q,vec3(.145,h,.035),.03);return d;}
vec2 cell(vec3 p){return floor(p.xz/C);}
vec2 scan(vec3 p,out vec3 b,out vec2 bi){float dm=1e3;vec2 c=cell(p);vec2 s=sign(fract(p.xz/C)-.5);b=p;bi=c;for(int i=0;i<2;i++)for(int j=0;j<2;j++){vec2 id=c+vec2(float(i)*s.x,float(j)*s.y);if(id.x>-1.5&&id.x<-.5)continue;vec3 q;float d=one(p,id,q);if(d<dm){dm=d;b=q;bi=id;}}return vec2(dm,0.);}
float ink(vec3 q,vec2 id){return q.z<.0||abs(q.x)>.125?0.:signs(vec2(q.x,q.y)*2.6+id*vec2(1.7,0.));}
vec2 map(vec3 p){float g=p.y;if(g<.09)g-=rough(p.xz);vec3 q;vec2 id;float d=p.y>1.25?p.y-.95:scan(p,q,id).x;float m=4.;if(p.y<=1.25){if(length(id-HIT)<.1)m=2.;if(d<.04)d+=.01*ink(q,id);d=min(d*.85,.3);}return un(vec2(g*.85,1.),vec2(d,m));}
vec2 muv(vec3 p){vec3 q;vec2 i;scan(p,q,i);return q.xy;}
float eng(vec3 p){vec3 q;vec2 i;scan(p,q,i);return ink(q,i);}
float gld(vec3 p){return 2.6*sx*exp(-2.6*length(p.xz-(HIT+.5)*C));}
`,
};
