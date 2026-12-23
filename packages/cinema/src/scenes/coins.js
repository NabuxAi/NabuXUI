/** Stacks of gold coins grow, and the last one to land is stone. State: 0 one low stack, 1 three stacks with the stone coin on top. */
export default {
  keys: [
    [[-1.25, .72, 1.55], [0, .4, 0], 1.8, .1, 1, 1.9, .56],
    [[-1.7, .95, 1.9], [.05, .42, 0], 1.75, .5, 1, 2.4, .56],
    [[-.5, 1.75, 1.35], [0, .62, 0], 1.75, .92, 1, 1.75, .52],
    [[-1.6, .62, 2.15], [.05, .52, 0], 1.75, 1, 1, 2.6, .58],
  ],
  glsl: `
#define MUV
#define ENG
#define GLD
#define GLW
const float CH=.062;
float grow(float a,float b){return smoothstep(a,b,sx);}
float glw(){return .03+.6*grow(.8,1.);}
float rows(float n){return floor(n+.001)*CH;}
float top(){return rows(4.+7.*grow(0.,.8));}
float stack(vec3 p,float H,float s){if(H<.01)return 1e3;float id=clamp(floor(p.y/CH),0.,floor(H/CH+.5)-1.);vec3 q=p-vec3((h1(vec2(id,s))-.5)*.05,(id+.5)*CH,(h1(vec2(s,id+3.))-.5)*.05);
float l=length(q.xz);float d=cyl(q,.3,CH*.48,.012);if(d<.03){float a=atan(q.x,q.z);d+=.0035*smoothstep(.27,.3,l)*(.5+.5*cos(a*64.));if(q.y>0.)d+=.007*smoothstep(.012,.0,abs(l-.235))+.0022*sin(l*88.)*smoothstep(.23,.2,l)+.05*l*l;}return d*.8;}
vec3 kq(vec3 p){float f=1.-grow(.62,1.);vec3 q=p-vec3(0,top()+CH*.5+.62*f*f,0);q.xy=ro(1.25*f)*q.xy;q.xz=ro(.5+1.6*f)*q.xz;return q;}
vec2 map(vec3 p){float g=p.y;if(g<.09)g-=rough(p.xz);
float d=stack(p,top(),1.);d=min(d,stack(p-vec3(.66,0,-.22),rows(2.+5.*grow(.15,.75)),2.));d=min(d,stack(p-vec3(-.42,0,-.6),rows(1.+3.*grow(.3,.85)),3.));
d=min(d,stack(p-vec3(.38,0,.5),CH,5.));
vec3 q=kq(p);float k=cyl(q,.31,.036,.014);if(k<.04)k+=.009*signs(q.xz*1.75)*smoothstep(.25,.22,length(q.xz));
return un(vec2(g*.85,1.),un(vec2(d,3.),vec2(k*.8,2.)));}
vec2 muv(vec3 p){return kq(p).xz*1.3;}
float eng(vec3 p){vec3 q=kq(p);float l=length(q.xz);return abs(q.y)>.02&&l<.32?max(signs(q.xz*1.75)*smoothstep(.25,.22,l),smoothstep(.012,.004,abs(l-.265))):0.;}
float gld(vec3 p){return (.35+.8*grow(.7,1.))*exp(-1.9*length(p.xz));}
`,
};
