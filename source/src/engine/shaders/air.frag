// One reduced-resolution march through everything that hangs in the air: the
// avalanche, lamp and fire halos, shadow-mapped sun shafts and cave wells.
#include <packing>
varying vec2 v;
uniform sampler2D depth,corridor;
uniform highp sampler3D billow,skyNoise;
uniform highp sampler2D shadowMap;
uniform mat4 uLens,uPose,shadowMatrix;
uniform vec3 eye,origin,sun;
uniform vec4 slide;            // head chainage, intensity, fall, length
uniform vec2 line;
uniform float farLog,clock,shafts,cave,dusk;
uniform vec4 lamps[LAMPS];     // absolute position, softening radius
uniform vec3 glow[LAMPS];
uniform int lampCount;
uniform vec4 wells[3];         // x, z, radius, floor height
#include <reach>
const vec3 WARM=vec3(1.,.47,.17);
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec4 strip(float s){return texture2D(corridor,vec2((s-600.)/1000.,.5));}

float pinch(float a,float b,float k){float h=max(0.,k-abs(a-b))/k;return min(a,b)-h*h*k*.25;}
// Signed metres inside the envelope of the powder cloud, before turbulence.
float envelope(vec3 p,out float high,out float back){
  float s=-p.z;
  vec4 c=strip(s);
  float d=p.x-c.x;
  high=p.y-(line.x+line.y*(s-600.)+c.y);
  back=slide.x-s;
  float over=d-c.z;
  float bank=.7*max(0.,min(d,c.z+5.)-2.6)+.7*max(0.,min(-d,c.z+5.)-2.6);
  float ground=mix(bank,c.w+2.,smoothstep(3.4,8.6,over));
  // Every term below is a distance in metres, so turbulence can displace the
  // nose, the crown and the inner flank by the same amount.
  float inner=mix(9.,-46.,smoothstep(48.,128.,back));
  float tall=mix(15.,c.w+9.,smoothstep(-9.,6.,over))*(1.-.35*smoothstep(12.,48.,over));
  tall*=(.80+.17*sin(s*.061+1.3)+.10*sin(s*.143+clock*.7))*(1.-.42*smoothstep(slide.w*.35,slide.w,back));
  float top=(tall-(high-ground))*.80;
  float nose=(back+4.)*.92-.0052*pow(high-ground-9.,2.);
  float flank=(d-inner)*.86;
  float rear=(slide.w-back)*.5;
  float e=pinch(pinch(top,nose,15.),flank,13.);
  e=min(e,rear);
  float sheet=mix(c.w+5.,-9.,slide.z*slide.z*(3.-2.*slide.z));
  return min(e,(high-sheet)*.9);
}
vec4 march(vec3 at,vec3 ray,float limit,float dither){
  // Clip to the slab of chainage the cloud can occupy.
  float a=(-(slide.x+16.)-at.z)/ray.z,b=(-(slide.x-slide.w-10.)-at.z)/ray.z;
  float t=max(.6,min(a,b)),end=min(limit,max(a,b));
  if(end<=t)return vec4(0.);
  end=min(end,t+330.);
  vec3 sum=vec3(0.);float through=1.;
  float mu=dot(ray,sun);
  float forward=.70+.95*pow(max(mu,0.),5.);
  t+=dither*max(.7,.05*t);
  for(int i=0;i<72;i++){
    if(t>end||through<.02)break;
    vec3 p=at+ray*t;
    float high,back;
    float e=envelope(p,high,back);
    float dt=max(.8,.052*t);
    const float amp=24.;
    if(e<-amp*.62){t+=max(dt,-(e+amp*.55)*.7);continue;}
    // Material climbs the face of the head and rolls back over its crown.
    vec3 q=vec3(p.x,high-clock*3.1,back-clock*8.5);
    vec3 w1=texture(skyNoise,q/171.).rgb-.5;
    vec3 k=q/62.+w1*.34;
    // Boils inside boils: thirty, fifteen and five metres across.
    float lobe=.52*texture(billow,k*.47+.31).r+.48*texture(billow,k).r;
    float fine=texture(billow,k*2.6+vec3(0.,clock*.05,0.)).g;
    float d=e+(lobe-.50)*46.+(fine-.44)*17.;
    if(d>0.){
      float rho=smoothstep(0.,1.5,d)*slide.y;
      float h2,b2,h3,b3;
      vec3 k2=k+sun*.10;
      float s1=envelope(p+sun*6.2,h2,b2)+(.52*texture(billow,k2*.47+.31).r+.48*texture(billow,k2).r-.50)*46.;
      float s2=envelope(p+sun*21.+vec3(0.,3.,0.),h3,b3);
      float tau=.21*max(0.,s1)+.05*max(0.,s2);
      // A point far inside the smooth envelope is the bottom of a fold.
      float fold=smoothstep(13.,-7.,e);
      float beam=(.74*exp(-tau)+.26*exp(-.22*tau))*mix(.20,1.,fold);
      // The far wall of the canyon keeps the low sun off the bottom.
      beam*=mix(.10,1.,smoothstep(6.,27.,high));
      float pocket=mix(.34,1.08,fold)*mix(.46,1.,smoothstep(-2.,26.,high))*(.52+1.05*fine);
      beam*=.55+.95*fine;
      vec3 light=vec3(1.95,.98,.47)*beam*forward+vec3(.185,.275,.53)*pocket*(.62+.76*lobe);
      float alpha=1.-exp(-.34*rho*dt);
      sum+=through*alpha*light;
      through*=1.-alpha;
    }
    t+=dt;
  }
  return vec4(sum,1.-through);
}
void main(){
  float z=reach(depth,v);
  vec4 lens=uLens*vec4(v*2.-1.,1.,1.);
  vec3 look=lens.xyz/lens.w;
  float stretch=length(look)/-look.z;
  float limit=z>.9999?3200.:(exp2(z*farLog)-1.)*stretch;
  vec3 ray=normalize(mat3(uPose)*look);
  vec3 at=eye+origin;
  float n=ign(gl_FragCoord.xy);
  vec4 cloud=slide.y>.002?march(at,ray,limit,n):vec4(0.);
  vec3 add=vec3(0.);
  // Closed-form single scattering around each lamp: no steps, no noise.
  for(int i=0;i<LAMPS;i++){
    if(i>=lampCount)break;
    vec3 to=lamps[i].xyz-at;
    float b=dot(to,ray),r2=dot(to,to)+lamps[i].w*lamps[i].w,h=sqrt(max(1e-4,r2-b*b));
    // Both arctangents folded into the angle the segment subtends at the lamp.
    add+=glow[i]*atan(limit*h,r2-limit*b)/h;
  }
  if(shafts>.01){
    float span=min(limit,86.),lit=0.;
    float mu=max(0.,dot(ray,sun));
    float dust=1.;
    for(int i=0;i<7;i++){
      float t=span*(float(i)+n)/7.;
      vec3 p=eye+ray*t;
      vec4 q=shadowMatrix*vec4(p,1.);
      vec3 f=abs(q.xyz-.5);
      float inside=1.-smoothstep(.40,.49,max(f.x,max(f.y,f.z)));
      float open=step(q.z-.0012,unpackRGBAToDepth(texture2D(shadowMap,q.xy)));
      if(i%3==0)dust=.55+.9*texture(skyNoise,(p+origin)/vec3(47.,21.,47.)+vec3(clock*.021,0.,clock*.008)).r;
      lit+=mix(.42,open,inside)*dust*smoothstep(0.,9.,t);
    }
    add+=shafts*WARM*lit/7.*span*(.00030+.0034*pow(mu,9.)+.0010*pow(mu,3.));
  }
  if(cave>.001){
    for(int i=0;i<3;i++){
      vec2 o=at.xz-wells[i].xy,dir=ray.xz;
      float a=dot(dir,dir),b=dot(o,dir),r=wells[i].z,c=dot(o,o)-r*r,disc=b*b-a*c;
      if(disc<=0.)continue;
      float q=sqrt(disc),t0=max(0.,(-b-q)/a),t1=min(limit,(-b+q)/a);
      if(t1<=t0)continue;
      float mid=.5*(t0+t1);
      vec3 p=at+ray*mid;
      float h=p.y-wells[i].w;
      float swirl=texture(skyNoise,vec3(p.x*.21,p.y*.07-clock*.05,p.z*.21)).r;
      float edge=disc/(a*r*r);
      add+=cave*vec3(.22,.53,.86)*(t1-t0)*edge*(.25+1.2*swirl)*smoothstep(-.5,7.,h)*.23;
    }
  }
  gl_FragColor=vec4(cloud.rgb+add*(1.-cloud.a),cloud.a);
}
