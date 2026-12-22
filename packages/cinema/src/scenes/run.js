/** A gold marble follows a channel cut in clay and takes the branch its last answer opened. State: marble position. */
export default {
  keys: [
    [[-2.9, .6, 1.3], [-1.7, .1, .1], 1.9, -1.9, 1, 1.8, .6],
    [[-1.9, 1.5, 1.9], [-.4, .02, 0], 1.75, -.7, 1, 2.6, .6],
    [[-.3, 2.1, 1.9], [.9, .0, .15], 1.7, .75, 1, 2.8, .58],
    [[1.35, .5, 1.95], [2.75, .1, .6], 1.75, 2.72, 1, 1.9, .68],
  ],
  glsl: `
#define GLD
#define EMI
#define MUV
#define ENG
float cz(float x){return .3*sin(x*1.9)*smoothstep(.35,-.2,x);}
float bz(float x,float s){return s*.72*smoothstep(.1,1.5,x);}
float pz(float x){return x<.1?cz(x):bz(x,1.);}
float chan(vec2 p){float a=p.x<.35?abs(p.y-cz(p.x)):9.;float b=p.x>.0?min(abs(p.y-bz(p.x,1.)),abs(p.y-bz(p.x,-1.))):9.;float d=min(a,b);if(p.x>2.75)d=9.;return d;}
float groove(vec2 p){float d=chan(p);float bowl=min(length(p-vec2(2.9,.72)),length(p-vec2(2.9,-.72)));return .11*smoothstep(.17,.07,d)+.14*smoothstep(.34,.1,bowl)-.018*smoothstep(.05,.0,abs(d-.21))*step(p.x,2.55)-.03*smoothstep(.06,.0,abs(bowl-.38));}
vec3 bp(){float x=min(sx,2.9);return vec3(x,.035,x>2.6?mix(pz(2.6),.72,smoothstep(2.6,2.9,x)):pz(x));}
float slab(vec3 p,vec2 c,float a){vec3 q=p-vec3(c.x,.02,c.y);q.xz=ro(a)*q.xz;return box(q,vec3(.2,.055,.13),.03);}
vec2 st(int i){return i==0?vec2(-1.55,.62):i==1?vec2(-.62,-.72):i==2?vec2(1.05,1.02):vec2(1.05,-.98);}
vec2 map(vec3 p){float g=p.y+groove(p.xz);if(p.y<.12)g-=rough(p.xz);float d=length(p-bp())-.125;float s=1e3;for(int i=0;i<4;i++)s=min(s,slab(p,st(i),.2*float(i)-.2));
float gate=box(p-vec3(.42,.06,-.2),vec3(.03,.12,.13),.012);
return un(un(vec2(g*.7,1.),vec2(d,3.)),un(vec2(s,2.),vec2(gate,2.)));}
vec2 muv(vec3 p){return p.xz*1.4;}
float eng(vec3 p){if(p.y<.05)return 0.;for(int i=0;i<4;i++){vec2 q=p.xz-st(i);q=ro(.2*float(i)-.2)*q;if(length(q)<.24)return abs(q.y)<.1&&abs(q.x)<.17?signs(q*2.6+vec2(float(i)*.9,0.)):0.;}return 0.;}
float gld(vec3 p){float d=chan(p.xz);return .8*exp(-5.*length(p.xz-bp().xz))+1.3*smoothstep(.1,.02,d)*smoothstep(.1,-.2,p.x-sx)*(p.x>.1?step(0.,p.z):1.);}
vec3 emi(vec3 p,float m){float on=0.;for(int i=0;i<3;i++){vec2 c=st(i);on+=smoothstep(.3,.1,length(p.xz-c))*smoothstep(-.05,.2,sx-c.x);}
if(m>1.5&&m<2.5)return cM*1.3*on*eng(p);
if(m<1.5){float d=chan(p.xz);return cM*.3*smoothstep(.05,.0,d)*smoothstep(.02,-.1,p.x-sx)*(p.x>.1?step(0.,p.z):1.)+cM*.55*smoothstep(.36,.0,length(p.xz-vec2(2.9,.72)))*smoothstep(2.3,2.72,sx);}return vec3(0);}
`,
};
