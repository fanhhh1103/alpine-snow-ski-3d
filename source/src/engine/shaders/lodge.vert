#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec2 uv1;
attribute float surface;
attribute vec3 tint;
uniform vec3 uOrigin;
varying vec3 P,N,V,base,probe;
varying vec2 chart,st;
flat out int kind;
// PROBES
void main(){
  P=position;
  N=normal;
  V=cameraPosition-uOrigin-position;
  kind=int(surface+.5);
  base=tint;
  chart=uv1;
  st=uv;
  probe=vec3(0.);
  if(chart.x<0.)probe=irradiance(P+normal*.095,normal);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  #include <logdepthbuf_vertex>
}
