/** A gold cloche lifts off a table; under it, the code the whole restaurant runs from. State: 0 covered, 1 lifted. */
export default {
  keys: [
    [[-1.5, .6, 1.75], [0, .4, 0], 1.9, 0, 1, 2.1, .6],
    [[-1.3, .7, 1.8], [0, .42, 0], 1.8, .42, 1, 2, .62],
    [[-.35, 1.75, 1.5], [0, .16, 0], 1.75, .85, 1, 2, .56],
    [[-1.9, 1.1, 2.7], [0, .55, 0], 1.75, 1, 1, 3.2, .66],
  ],
  glsl: `
#define MUV
#define ENG
#define GLD
#define GLW
#define EMI
float lift(){return smoothstep(0.,1.,sx);}
float glw(){return .03+.9*lift();}
float qr(vec2 p){vec2 g=(p/.44+.5)*13.;if(g.x<0.||g.y<0.||g.x>13.||g.y>13.)return 0.;vec2 c=floor(g),k=vec2(min(c.x,12.-c.x),min(c.y,12.-c.y));if(k.x<5.&&k.y<5.&&!(c.x>6.&&c.y<6.)){vec2 o=abs(k-2.);float m=max(o.x,o.y);return k.x>4.5||k.y>4.5?0.:(m<.5||(m>1.5&&m<2.5)?1.:0.);}return step(.5,h1(c+4.));}
vec3 cq(vec3 p){vec3 q=p-vec3(0,.15+.86*lift(),0);q.xy=ro(.2*lift())*q.xy;return q;}
vec2 clo(vec3 p){vec3 q=cq(p);float l=length(q.xz);float d=length(vec2(l,q.y*1.12))-.5;d=abs(d)-.012;d=max(d*.85,-q.y);float k=length(vec2(l-.5,q.y))-.02;k=min(k,length(q-vec3(0,.52,0))-.055);k=min(k,cyl(q-vec3(0,.46,0),.03,.03,.01));return vec2(min(d,k),3.);}
vec3 tq(vec3 p){vec3 q=p-vec3(0,.165,0);q.xz=ro(.5)*q.xz;return q;}
vec2 map(vec3 p){float g=p.y;if(g<.09)g-=rough(p.xz);float d=cyl(p-vec3(0,.06,0),.72,.035,.02);d=min(d,length(vec2(length(p.xz)-.7,p.y-.1))-.016);float s=cyl(p-vec3(0,.105,0),.62,.02,.01);
vec3 q=tq(p);float t=box(q,vec3(.29,.045,.29),.02);if(t<.04)t-=.014*qr(q.xz)*step(.0,q.y);
return un(un(vec2(g*.85,1.),vec2(d,3.)),un(vec2(s,4.),un(vec2(t*.7,2.),clo(p))));}
vec2 muv(vec3 p){return tq(p).xz;}
float eng(vec3 p){vec3 q=tq(p);return q.y>.02&&p.y<.3&&length(q.xz)<.42?qr(q.xz):0.;}
float gld(vec3 p){return 1.1*lift()*exp(-1.7*length(p.xz));}
vec3 emi(vec3 p,float m){vec3 q=cq(p);if(m>3.5&&m<4.5)return cK*.03*lift()*smoothstep(.6,.2,length(p.xz));return vec3(0);}
`,
};
