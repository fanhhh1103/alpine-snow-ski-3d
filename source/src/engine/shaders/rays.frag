// Radial light shafts. The first pass masks sky that is brighter than any lit
// rock, the next two walk toward the sun with shrinking strides.
varying vec2 v;
uniform sampler2D source,depth;
uniform vec2 sunAt;
uniform float stage;
#include <reach>
void main(){
  if(stage<.5){
    vec3 c=vec3(0.);
    vec2 px=.5/vec2(textureSize(source,0))*4.;
    for(int i=0;i<4;i++){
      vec2 q=v+px*vec2(i<2?-.5:.5,i==0||i==2?-.5:.5);
      float open=step(.9999,reach(depth,q));
      vec3 s=min(texture2D(source,q).rgb,vec3(9.));
      float y=dot(s,vec3(.3,.6,.1));
      c+=open*s*smoothstep(.62,2.1,y);
    }
    gl_FragColor=vec4(c*.25,1.);
    return;
  }
  vec2 to=sunAt-v;
  vec2 step_=to*(stage<1.5?.11:1.)*.78/12.;
  vec3 sum=vec3(0.);float total=0.,w=1.;
  vec2 q=v;
  for(int i=0;i<12;i++){
    vec2 edge=smoothstep(vec2(-.02),vec2(.03),q)*smoothstep(vec2(-.02),vec2(.03),1.-q);
    sum+=texture2D(source,q).rgb*w*edge.x*edge.y;
    total+=w;w*=stage<1.5?.985:.93;q+=step_;
  }
  gl_FragColor=vec4(sum/total,1.);
}
