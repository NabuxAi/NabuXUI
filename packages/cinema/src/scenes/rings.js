/** An armillary sphere finds its course: the rings tumble until they line up. State: how far from aligned. */
export default {
  keys: [
    [[-1.15, .8, 1.85], [0, .95, 0], 1.8, 4.8, 1, 1.8, .62],
    [[-1.7, 1.7, 2.4], [0, .75, 0], 1.8, 3.4, 1, 3, .64],
    [[-2, 2.2, 2.6], [0, .62, 0], 1.8, 2.4, 1, 3.5, .66],
    [[-1.3, .5, 2.8], [0, .86, 0], 1.75, 0, 1, 2.85, .72],
  ],
  glsl: `
#define MUV
#define GLD
float ring(vec3 q,float r){vec2 d=vec2(length(q.xy)-r,q.z);vec2 e=abs(d)-vec2(.010,.032);return length(max(e,0.))+min(max(e.x,e.y),0.)-.009;}
vec3 cen(vec3 p){return p-vec3(0,.98,0);}
vec3 fc(vec3 q){q.xz=ro(-.5)*q.xz;return q;}
float star(vec3 q){q.xz=ro(sx*.7)*q.xz;vec3 a=abs(q);float o=(a.x+a.y+a.z-.25)*.577;vec3 b=q;b.xy=ro(.785)*b.xy;a=abs(b);float c=(a.x+a.y+a.z*1.6-.2)*.52;return min(o,c)-.008;}
float dial(vec2 p){float r=length(p),a=atan(p.y,p.x)/6.2831853;float d=smoothstep(.018,.0,abs(r-1.05))+smoothstep(.018,.0,abs(r-1.42))+smoothstep(.014,.0,abs(r-1.5));float t=abs(fract(a*36.)-.5)/36.*6.283*r;d+=smoothstep(.02,.0,t)*step(1.05,r)*step(r,1.42)*(mod(floor(a*36.),3.)<.5?1.:step(1.28,r));return min(d,1.);}
vec2 map(vec3 p){float g=p.y;if(g<.09)g-=rough(p.xz)-.022*dial(p.xz);vec3 q=fc(cen(p));float d=ring(q,.8);vec3 b=q;b.xz=ro(sx)*b.xz;d=min(d,ring(b,.70));b.yz=ro(sx*.8)*b.yz;d=min(d,ring(b,.60));b.xz=ro(sx*1.3)*b.xz;d=min(d,ring(b,.50));
d=min(d,max(length(p.xz)-.03-.16*smoothstep(.13,.0,p.y),p.y-.17)*.7);return un(un(vec2(g*.85,1.),vec2(d*.9,3.)),vec2(star(q),2.));}
vec2 muv(vec3 p){vec3 q=fc(cen(p));return q.xy*2.+q.z;}float gld(vec3 p){return exp(-1.6*length(p.xz));}
`,
};
