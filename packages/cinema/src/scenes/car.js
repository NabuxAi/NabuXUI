/** A small lacquered car on a clay road, headlights on. State: how far it has driven. */
export default {
  keys: [
    [[-1.5, .4, 1.4], [0, .27, 0], 1.95, 0, 1, 1.8, .6],
    [[1.5, .42, 1.35], [.3, .25, 0], 1.8, 2, 1, 1.6, .62],
    [[-1.1, 1.75, 1.7], [.3, .1, 0], 1.7, 4.4, 1, 2.5, .56],
    [[-1.6, .5, 1.75], [.1, .3, 0], 1.75, 7, 1, 2.2, .66],
  ],
  glsl: `
#define MUV
#define GLD
#define EMI
float body(vec3 q){float d=box(q-vec3(0,.2,0),vec3(.62,.115,.27),.1);float c=box(q-vec3(-.06,.34,0),vec3(.33,.13,.225),.12);d=smin(d,c,.09);d=max(d,-(length(vec2(q.x-.38,q.y-.115))-.135));d=max(d,-(length(vec2(q.x+.38,q.y-.115))-.135));return d;}
float glassf(vec3 q){return max(abs(q.y-.355)-.062,abs(q.x+.06)-.29);}
float whl(vec3 q){vec3 e=vec3(abs(q.x)-.38,q.y-.115,abs(q.z)-.235);return max(length(e.xy)-.112,abs(e.z)-.045)-.006;}
float hubs(vec3 q){vec3 e=vec3(abs(q.x)-.38,q.y-.115,abs(q.z)-.275);float a=atan(e.y,q.x-sign(q.x)*.38)-sx*4.;return max(length(e.xy)-.062-.012*cos(a*5.),abs(e.z)-.016)-.004;}
float rd2(vec2 p){float e=smoothstep(.03,.0,abs(abs(p.y-.0)-.78));return e;}
float dash(vec2 p){return smoothstep(.026,.014,abs(p.y+.5))*step(.5,fract((p.x+sx*1.2)*1.1));}
vec2 map(vec3 p){float g=p.y;if(g<.09){vec2 w=vec2(p.x+sx*1.2,p.z);g-=rough(w);g+=.022*rd2(p.xz)+.008*dash(p.xz)-.018*smoothstep(.85,1.3,abs(p.z))*(ns(w*2.)+.4)+.006*smoothstep(.05,.02,abs(abs(p.z)-.235))*step(.5,fract(w.x*14.))*step(p.x,.4);}
float bs=length(p-vec3(0,.25,0));if(bs>1.3)return vec2(min(g*.8,bs-.8),1.);
float b=body(p);float m=2.;if(glassf(p)<0.&&p.y>.27){m=8.;}float t=length(vec2(length(vec2(abs(p.x)-.38,p.y-.115))-.14,abs(p.z)-.262))-.007;t=min(t,box(vec3(abs(p.x)-.61,p.y-.13,p.z),vec3(.02,.018,.2),.01));t=min(t,hubs(p));
vec3 h=vec3(p.x-.595,p.y-.215,abs(p.z)-.17);float hl=length(h*vec3(1.4,1.,1.))-.042;
vec2 r=un(vec2(g*.8,1.),vec2(b*.85,m>7.?3.5:2.));r=un(r,vec2(whl(p),4.));r=un(r,vec2(t,3.));return un(r,vec2(hl*.8,5.));}
vec2 muv(vec3 p){return p.xz*.6+p.y;}
float gld(vec3 p){return .9*exp(-3.*length(p.xz*vec2(.7,1.)));}
vec3 emi(vec3 p,float m){if(m<1.5){float x=p.x-.6;float c=0.;for(int i=0;i<2;i++){float s=float(i)*2.-1.;float w=abs(p.z-s*.17*(1.+x*.35));c+=smoothstep(.12+.32*x,.0,w)*exp(-x*.95);}return cK*.075*c*smoothstep(.0,.25,x)+cM*.22*dash(p.xz);}return m>4.5&&m<5.5?cK*1.2:vec3(0);}
`,
};
