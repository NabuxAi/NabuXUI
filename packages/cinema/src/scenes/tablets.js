/** Letters written on clay tablets fall one by one; the last one is lit from inside. State: how many have landed. */
export default {
  keys: [
    [[-2.4, .52, 1.6], [-1.2, .42, 0], 2.1, 1, 1, 1.9, .6],
    [[-2.1, .8, 2.5], [-.6, .38, -.15], 1.9, 2, 1, 2.8, .62],
    [[-1.9, .95, 3.1], [-.1, .36, -.3], 1.75, 3, 1, 3.6, .62],
    [[.05, .5, 1.45], [1.2, .42, -.75], 2, 4, 1, 2.45, .66],
  ],
  glsl: `
#define MUV
#define ENG
#define GLD
#define GLW
float glw(){return .012+1.5*smoothstep(3.2,4.,sx);}
vec3 loc(vec3 p,float i){float d=clamp(i+1.-sx,0.,1.);vec3 q=p-vec3(i*.8-1.2,.4+d*d*3.2,-i*.25);float a=.5+(i-1.5)*.07+d*1.5,c=cos(a),s=sin(a);q=vec3(q.x*c+q.z*s,q.y,-q.x*s+q.z*c);c=.992;s=.125;return vec3(q.x,q.y*c+q.z*s,-q.y*s+q.z*c);}
float tab(vec3 q){vec3 d=abs(q)-vec3(.23,.35,.012+.045*(1.-min(1.,dot(q.xy,q.xy)*5.)));return length(max(d,0.))+min(max(d.x,max(d.y,d.z)),0.)-.055;}
vec3 near(vec3 p,out float id,out float dm){dm=1e3;id=0.;vec3 b=p;for(int i=0;i<4;i++){vec3 q=loc(p,float(i));float d=tab(q);if(d<dm){dm=d;id=float(i);b=q;}}return b;}
float ink(vec3 q,float id){return q.z<0.||abs(q.x)>.24||abs(q.y)>.34?0.:signs(vec2(q.x,q.y)*2.1+vec2(id*1.7,0.));}
vec2 map(vec3 p){float g=p.y;if(g<.09)g-=rough(p.xz);float id,d;vec3 q=near(p,id,d);if(d<.05)d+=.012*ink(q,id);return un(vec2(g*.85,1.),vec2(d*.8,id>2.5?2.:4.));}
vec2 muv(vec3 p){float i,d;return near(p,i,d).xy;}float eng(vec3 p){float i,d;vec3 q=near(p,i,d);return ink(q,i);}
float gld(vec3 p){return exp(-2.2*length(p.xz-vec2(1.1,-.5)))*smoothstep(3.,4.,sx)*2.;}
`,
};
