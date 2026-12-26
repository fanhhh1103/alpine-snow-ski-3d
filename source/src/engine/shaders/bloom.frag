varying vec2 v;
uniform sampler2D source;
uniform float threshold;
vec3 readTap(vec2 uv){
  vec3 c=texture2D(source,uv).rgb;
  if(threshold==0.)return c;
  float y=dot(c,vec3(.24,.68,.08));
  return c*(max(0.,min(y,10.)-threshold)/max(.0001,y));
}
void main(){
  vec2 d=.83/vec2(textureSize(source,0));
  vec3 c=4.*readTap(v)+readTap(v+d)+readTap(v-d)+readTap(v+vec2(d.x,-d.y))+readTap(v+vec2(-d.x,d.y));
  gl_FragColor=vec4(c*.125,1.);
}
