varying vec2 v;
uniform sampler2D source,localGlow;
void main(){
  vec2 d=.8/vec2(textureSize(source,0));
  vec2 x=vec2(d.x,0.),y=vec2(0.,d.y);
  vec3 c=texture2D(source,v+2.*x).rgb+texture2D(source,v-2.*x).rgb+
         texture2D(source,v+2.*y).rgb+texture2D(source,v-2.*y).rgb;
  c+=2.*(texture2D(source,v+x+y).rgb+texture2D(source,v-x+y).rgb+
         texture2D(source,v+x-y).rgb+texture2D(source,v-x-y).rgb);
  gl_FragColor=vec4(mix(texture2D(localGlow,v).rgb,c/12.,.77),1.);
}
