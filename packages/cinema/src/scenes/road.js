/** A lamp rolls along a path in the dark; every stone it passes stays lit. State: how far along. */
export default {
  keys: [
    [[-2.9, .5, 1.5], [-1.8, .26, .1], 1.9, -1.9, 1, 1.8, .6],
    [[-2, 1.35, 2.2], [-.6, .1, 0], 1.75, -.7, 1, 2.7, .6],
    [[-.6, 1.9, 2.3], [.75, .05, 0], 1.7, .8, 1, 3, .58],
    [[1.1, .42, 1.8], [2.5, .3, .1], 1.75, 2.4, 1, 2.1, .68],
  ],
  glsl: `
#define GLD
#define EMI
#define MUV
#define ENG
float pz(float x){return .42*sin(x*1.35)+.12*sin(x*3.1);}
vec3 bp(){return vec3(sx,.235,pz(sx));}
float hl(vec2 p){float d=abs(p.y-pz(p.x));return .16*smoothstep(.3,1.3,d)*(.6+.8*ns(p*1.4))+.1*smoothstep(.8,2.2,d)*ns(p*3.);}
vec3 sp(float i){float x=-1.55+.95*i;return vec3(x,0.,pz(x)+(mod(i,2.)<.5?-.46:.46));}
float stn(vec3 p,float i){vec3 q=p-sp(i)-vec3(0,.16,0);q.xz=ro(i*1.3)*q.xz;return box(q,vec3(.075,.27,.055),.03);}
vec2 map(vec3 p){float d=abs(p.z-pz(p.x));float g=p.y-hl(p.xz)+.035*smoothstep(.19,.12,d);if(g<.09)g-=rough(p.xz);
vec3 q=p-bp();q.xy=ro(sx*5.)*q.xy;float b=abs(length(q)-.225)-.01;vec3 a=abs(q);float hole=min(min(length(a.xy),length(a.yz)),length(a.xz))-.1;float h2=length(cross(a,vec3(.577)))-.092;b=max(b,-min(hole,h2));float c=length(q)-.115;
float s=1e3;for(int i=0;i<5;i++)s=min(s,stn(p,float(i)));
return un(un(vec2(g*.7,1.),vec2(b*.8,3.)),un(vec2(c,5.),vec2(s,2.)));}
vec2 muv(vec3 p){return p.xy*1.3+p.z;}
float eng(vec3 p){for(int i=0;i<5;i++){vec3 s=sp(float(i));if(length(p.xz-s.xz)<.13)return p.y>.08&&p.y<.36?signs(vec2(p.x-s.x+p.z-s.z,p.y-.22)*2.6+vec2(float(i),0.)):0.;}return 0.;}
float gld(vec3 p){return 1.5*exp(-3.4*length(p.xz-bp().xz));}
vec3 emi(vec3 p,float m){vec3 o=vec3(0);if(m<1.5){float d=abs(p.z-pz(p.x));o+=cK*.11*exp(-2.7*length(p-bp()));o+=cM*.34*smoothstep(.035,.0,d)*smoothstep(.05,-.1,p.x-sx)*smoothstep(-3.4,-2.6,p.x);}
for(int i=0;i<5;i++){vec3 s=sp(float(i));float l=smoothstep(-.1,.25,sx-s.x);float r=length(p.xz-s.xz);if(m>1.5&&m<2.5&&r<.14)o+=cM*1.5*l*eng(p);if(m<1.5)o+=cK*.03*l*exp(-7.*r);}
if(m>4.5&&m<5.5)o+=cK*1.5;if(m>2.5&&m<3.5)o+=cK*.05;return o;}
`,
};
