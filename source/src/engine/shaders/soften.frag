// Interleaved gradient noise integrates cleanly over a 3x3 neighbourhood.
varying vec2 v;
uniform sampler2D source,depth;
#include <reach>
void main(){
  vec2 px=1./vec2(textureSize(source,0));
  float z=reach(depth,v);
  vec4 sum=vec4(0.);float weight=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 q=v+vec2(x,y)*px;
    float w=1./(.0035+abs(reach(depth,q)-z));
    sum+=texture2D(source,q)*w;weight+=w;
  }
  gl_FragColor=sum/weight;
}
