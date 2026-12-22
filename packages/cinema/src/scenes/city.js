/** A clay town at night; its windows light one after another as somebody answers. State: share of lit homes. */
export default {
  keys: [
    [[-2.5, 1.15, 2.7], [.45, .35, -.9], 1.6, .05, .8, 3, .4],
    [[-1.7, 1.5, 2.9], [.5, .1, -.8], 1.55, .35, .8, 3.2, .4],
    [[-.9, 1.12, 1.5], [.35, .3, -.7], 1.6, .7, .8, 1.9, .5],
    [[-2.7, 2.1, 3.3], [.4, .0, -.9], 1.55, 1, .85, 4, .4],
  ],
  glsl: `
#define EMI
#define GLD
const float C=.62;
float ht(vec2 id){return .16+.36*h1(id+1.3)*h1(id*1.7+.2)+.12*h1(id+9.);}
float one(vec3 p,vec2 id){float h=ht(id);vec2 w=vec2(.17+.05*h1(id+5.),.17+.05*h1(id+6.));vec3 q=p-vec3((id.x+.5)*C,h,(id.y+.5)*C);float d=box(q,vec3(w.x,h,w.y),.012);float r=h1(id+3.);if(r>.62){d=min(d,max(length(q-vec3(0,h-.02,0))-w.x*.78,-(q.y-h+.02)));}else{d=max(d,-box(q-vec3(0,h+.01,0),vec3(w.x-.025,.045,w.y-.025),.004));if(r<.25)d=min(d,box(q-vec3(w.x*.35,h+.05,-w.y*.3),vec3(.05,.09,.05),.006));}return d;}
vec2 map(vec3 p){float g=p.y;if(g<.09)g-=rough(p.xz);float top=p.y-1.35;if(top>.0)return vec2(top+.05,4.);vec2 c=floor(p.xz/C),s=sign(fract(p.xz/C)-.5);float d=1e3;for(int i=0;i<2;i++)for(int j=0;j<2;j++)d=min(d,one(p,c+vec2(float(i)*s.x,float(j)*s.y)));d=min(d*.9,.3);return un(vec2(g*.85,1.),vec2(d,4.));}
float lit(vec2 id){return smoothstep(-.04,.04,sx-h1(id+2.2)*.96);}
vec3 emi(vec3 p,float m){vec2 c=floor(p.xz/C);if(m<1.5){float s=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 id=c+vec2(float(i),float(j));s+=lit(id)*exp(-5.*max(length(p.xz-(id+.5)*C)-.16,0.));}return cK*.011*s;}
if(m<3.5||m>4.5)return vec3(0);vec3 q=p-vec3((c.x+.5)*C,0.,(c.y+.5)*C);float h=ht(c)*2.;float fx=abs(q.x)>abs(q.z)?q.z:q.x;if(p.y>h-.07||p.y<.05)return vec3(0);vec2 g=vec2(fx/.085,p.y/.13);vec2 k=floor(g),f=fract(g)-.5;float w=smoothstep(.27,.2,abs(f.x))*smoothstep(.31,.24,abs(f.y-.02));float on=step(.38,h1(k+c*7.3+step(abs(q.x),abs(q.z))*3.));return cK*.34*w*on*lit(c)*(.6+.6*h1(k+c));}
float gld(vec3 p){return .1;}
`,
};
