varying vec3 viewRay;
uniform highp sampler3D skyNoise,billow;
uniform samplerCube rockMap;
uniform vec3 sun,drift;
uniform float showRange,clock,haze,ceiling;
vec3 density(vec3 p) {
  vec3 q=(p+vec3(clock*1.42,0.,clock*.37))/vec3(408.,291.,458.);
  vec4 f=texture(skyNoise,q+vec3(.187,.342,.681));
  vec3 height=(p.y+112.+vec3(0.,1.47,4.305))/95.;
  float detail=texture(skyNoise,q*7.61+f.rgb*.193).r;
  vec3 d=f.rgb-.504-.184*height*height;
  d.x+=.341*(f.a-.51)+.147*(detail-.5);
  // Convex crowns. The second fetch, thirty metres sunward, gives each lobe a
  // lit shoulder and a blue pocket behind it.
  vec3 b=(p+vec3(clock*1.9,0.,clock*.6))/vec3(236.,150.,236.);
  float lobe=texture(billow,b).r,ahead=texture(billow,b+sun*.13).r;
  float crown=smoothstep(.95,-.35,abs(height.x));
  d.x+=.40*crown*(lobe-.52);
  d.yz+=.40*crown*(ahead-.52);
  return d;
}
void main() {
  vec3 ray=normalize(viewRay);
  if(ray.y>-.006||haze<.5||ray.y<ceiling){gl_FragColor=vec4(0.);return;}
  float hit=textureCube(rockMap,ray+drift).a*showRange;
  float limit=hit>.013?hit*3900.:3000.;
  float mu=max(0.,dot(sun,ray));
  float glow=pow(mu,8.);
  vec3 acc=vec3(0.);
  float trans=1.;
  float pixel=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
  float t=max(124.,25./max(.013,-ray.y))*(1.+.012*pixel);
  for(int i=0;i<52;i++) {
    if(t>limit||trans<.018)break;
    vec3 p=ray*t;
    float h=(-p.y-36.)/178.;
    if(h>1.09)break;
    vec3 samples=density(p);
    float d=samples.x;
    float dt=min(limit-t,3.3+.043*t);
    if(d>-.023){
      float cloud=smoothstep(-.023,.185,d);
      float a=1.-exp(-.055*cloud*dt);
      float s1=samples.y;
      float s2=samples.z;
      float through=exp(-max(.0,s1+.02)*9.-max(.0,s2+.03)*6.);
      float diffuse=clamp(.41+(d-s1)*5.,0.,1.);
      float radiance=(.30+.70*diffuse)*through;
      vec3 cold=mix(vec3(.052,.081,.149),vec3(.235,.173,.232),glow);
      vec3 hot=mix(vec3(.47,.295,.155),vec3(2.67,.791,.136),glow);
      vec3 light=cold*(1.-.40*clamp(h,0.,1.))+hot*radiance;
      light+=vec3(3.34,1.32,.194)*glow*pow(through,4.)*pow(1.-cloud,2.);
      acc+=trans*a*light;
      trans*=1.-a;
    }
    t+=max(.05,dt);
  }
  gl_FragColor=vec4(sqrt(acc*.225),1.-trans);
}
