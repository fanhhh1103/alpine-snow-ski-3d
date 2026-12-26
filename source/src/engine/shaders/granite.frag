#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 pos,face;
varying vec2 occlusion;
uniform sampler2D cliff,snow;
uniform vec3 sun;
vec3 triplanar(sampler2D surface,vec3 p,vec3 w) {
  return texture2D(surface,p.zy).rgb*w.x+texture2D(surface,p.xz).rgb*w.y+texture2D(surface,p.xy).rgb*w.z;
}
void main(){
  #include <logdepthbuf_fragment>
  vec3 n=normalize(face);
  vec3 weights=pow(abs(n),vec3(4.));weights/=dot(weights,vec3(1.));
  vec3 uv=pos*vec3(1.,.54,1.);
  uv.y+=.17*uv.x+.09*uv.z;
  float dist=length(pos);
  vec3 raw=triplanar(cliff,uv/182.,weights);
  vec3 detail=triplanar(cliff,(uv+raw*14.)/42.,weights);
  float broad=dot(raw,vec3(2.74));
  float grit=dot(detail,vec3(2.76));
  // Grazing snow settles on shelves, selects gullies and is eroded from the steepest faces.
  float layer=sin(pos.y*.91+pos.z*.163+pos.x*.187+grit*1.1);
  float ice=triplanar(snow,pos*.016,weights).r;
  float ledge=n.y+.235*(broad-.8)+.13*(grit-.83)+.036*layer+.16*(ice-.58);
  float cover=smoothstep(.303,.554,ledge+pos.y*.00064);
  float relief=(grit*.33+broad*.67+.074*layer)*mix(.7,.21,cover);
  vec3 sx=dFdx(pos),sy=dFdy(pos);
  vec3 r=cross(sy,n),s=cross(n,sx);
  float det=dot(sx,r);
  n=normalize(abs(det)*n-sign(det)*(r*dFdx(relief)+s*dFdy(relief))*.78);
  vec3 granite=raw*(.51+.44*grit)*vec3(.72,.77,.88);
  vec3 albedo=mix(granite,vec3(.86,.895,.979)*(.72+.48*ice),cover);
  float mu=max(0.,dot(n,sun));
  float show=.085+.915*occlusion.x;
  vec3 cold=vec3(.114,.182,.346)*(.61+.39*n.y);
  vec3 light=vec3(5.06,2.27,.965)*mu*show;
  vec3 color=albedo*(cold+light)*occlusion.y;
  float nearSun=pow(max(0.,dot(normalize(pos),sun)),6.);
  vec3 mist=mix(vec3(.196,.262,.431),vec3(1.36,.463,.185),nearSun);
  float air=1.-exp(-max(dist-160.,0.)*.00038);
  air=1.-(1.-air)*(1.-smoothstep(34.,361.,-pos.y)*.83);
  color=mix(color,mist,air);
  // Radiance is square-root encoded in RGB; the fourth channel carries actual
  // radial distance. Unoccupied rays are cleared to alpha=0.
  gl_FragColor=vec4(sqrt(max(color,vec3(0.))*.21),min(dist/3900.,1.));
}
