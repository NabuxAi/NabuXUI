/** Still water, a low moon that breathes, one small light afloat. State: the hour, 0 late evening, 1 first light. */
export default {
  keys: [
    [[-.6, .34, 2.6], [.55, .62, -2.4], 1.7, 0, 1, 3, .42],
    [[-.75, .4, 1.5], [.02, .13, 0], 1.7, .3, 1, 1.6, .52],
    [[-.35, .7, 2.9], [.55, .5, -2.4], 1.6, .55, 1, 3, .44],
    [[-.5, .3, 2.3], [.55, .66, -2.4], 1.7, 1, 1, 2.6, .42],
  ],
  palette: { cA: [.01, .02, .075], cB: [.03, .07, .32], cK: [2.9, 1.9, 1.05], cF: [.2, .3, .8] },
  glsl: `
#define SKY
#define GLD
#define EMI
#define MUV
float br(){return .5+.5*sin(T*.62);}
vec3 md(){return normalize(vec3(.62,.27+.1*sx,-1.));}
vec3 sky(vec3 d){float y=max(d.y,0.);vec3 a=mix(vec3(.012,.018,.06),vec3(.002,.003,.014),smoothstep(0.,.6,y));vec3 w=mix(vec3(.42,.15,.08),vec3(.03,.045,.17),smoothstep(0.,.34,y));a=mix(a,w*.5,sx*.8);
vec3 m=md();float c=dot(d,m),r=acos(clamp(c,-1.,1.));float R=.135+.008*br();vec3 u=normalize(cross(vec3(0,1,0),m)),v=cross(m,u);vec2 q=vec2(dot(d,u),dot(d,v))/R;float disc=smoothstep(R,R-.006,r);float mr=.72+.42*fbm(q*1.7+3.)-.22*smoothstep(.45,.7,fbm(q*2.3+9.));
a+=disc*vec3(.62,.52,.38)*mr*mr*(.8+.2*br());a+=vec3(.5,.42,.4)*exp(-max(r-R,0.)*9.)*(.1+.07*br())*(1.-disc)+vec3(.16,.2,.4)*exp(-r*2.)*.1;
vec2 g=vec2(atan(d.x,-d.z)*26.,d.y*34.);float s=h1(floor(g));vec2 f=fract(g)-.5;a+=vec3(.8,.85,1.)*smoothstep(.12,.0,length(f+(vec2(h1(floor(g)+3.),h1(floor(g)+7.))-.5)*.6))*step(.86,s)*(.4+.6*sin(T*.8+s*60.)*.5+.3)*(1.-disc)*(1.-sx)*smoothstep(.02,.12,d.y);
return a;}
float wv(vec2 p){float a=sin(p.x*5.+T*.5+2.*ns(p*1.3))*.5+sin(p.y*9.-T*.7+3.*ns(p*2.1))*.6;float r=length(p);return .006*a*(1.+.5*r)+.006*sin(r*26.-T*1.6)*exp(-r*2.6);}
vec3 bq(vec3 p){vec3 q=p-vec3(0,.075+.006*sin(T*.9),0);q.xy=ro(.03*sin(T*.7))*q.xy;return q;}
vec2 map(vec3 p){float g=(p.y-wv(p.xz))*.8;vec3 q=bq(p);float l=length(q.xz);float d=length(vec3(q.x,q.y-.16,q.z))-.27;d=abs(d)-.012;d=max(d,q.y-.09);float rim=length(vec2(l-.258,q.y-.092))-.012;vec3 e=q-vec3(0,.05,0);e.y*=.55;float fl=length(e)-.055-.012*br();return un(un(vec2(g,6.),vec2(d*.9,2.)),un(vec2(rim,3.),vec2(fl*.7,5.)));}
vec2 muv(vec3 p){vec3 q=bq(p);return vec2(atan(q.x,q.z)*.3,q.y);}
float gld(vec3 p){return .25*exp(-3.6*length(p.xz))*(.7+.3*br());}
vec3 emi(vec3 p,float m){float r=length(p.xz);if(m>5.5)return cK*.05*exp(-4.5*max(r-.2,0.))*(.6+.4*br());if(m>4.5)return cK*(.9+.5*br());vec3 q=bq(p);if(m<2.5&&r<.25&&q.y>-.1&&dot(q-vec3(0,.16,0),q-vec3(0,.16,0))<.0729)return cK*.16*(.7+.3*br());return vec3(0);}
`,
};
