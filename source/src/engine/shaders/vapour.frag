#include <common>
#include <logdepthbuf_pars_fragment>
uniform highp sampler3D volume;
uniform float time,steam;
varying vec3 rayOrigin,hitPoint;
float noise(vec3 p){return texture(volume,p/32.).r;}
float turbulence(vec3 p) {
  return .54*noise(p)+.28*noise(p*2.11+1.12)+.135*noise(p*4.26)+.045*noise(p*9.17);
}
void main(){
  #include <logdepthbuf_fragment>
  vec3 ray=normalize(hitPoint-rayOrigin);
  vec3 inv=1./(ray+1.e-8);
  vec3 lo=(-.5-hitPoint)*inv,hi=(.5-hitPoint)*inv;
  vec3 back=max(lo,hi);
  float len=min(back.x,min(back.y,back.z));
  vec3 light=vec3(0.);
  float alpha=0.;
  const int steps=20;
  float dt=len/float(steps);
  for(int i=0;i<steps;i++){
    vec3 p=hitPoint+ray*((float(i)+.5)*dt);
    float h=p.y+.5;
    float t=time*mix(2.82,.53,steam);
    float bound=smoothstep(.0,.091,.5-max(abs(p.x),abs(p.z)));
    float edge=bound*smoothstep(.0,.087,h)*(1.-smoothstep(.67,.986,h));
    if(edge<.001)continue;
    if(steam>.5) {
      vec3 u=p*vec3(3.7,5.6,3.1);
      u.y-=t*1.65;
      vec2 bend=vec2(noise(u)-.5,noise(u+13.17)-.5);
      p.xz+=(.13+.46*h)*bend+vec2(-.082*sin(h*8.+t)-h*.099,0.);
      float f=turbulence(vec3(p.x*6.7,p.y*4.1-t*1.89,p.z*5.1)+vec3(bend,0.)*2.);
      float swirl=exp(-abs(f-.515)*38.)*.98+.121*f;
      float density=swirl*exp(-dot(p.xz,p.xz)*mix(38.,17.,h));
      float a=(1.-exp(-density*dt*3.82))*edge*pow(1.-h,.82);
      light+=(1.-alpha)*a*mix(vec3(2.13,1.04,.46),vec3(.85,.831,1.01),h);
      alpha+=(1.-alpha)*a;
    } else {
      // Several hot columns share rising turbulence. Extinction integrates
      // through the depth of the hearth, including the low gaps over the logs.
      vec3 u=vec3(p.x*8.1,p.y*4.7-t*1.24,p.z*5.7);
      float f=turbulence(u+vec3(1.81*noise(u*.62),0.,0.));
      p.x+=.28*(f-.48)*h+.029*sin(12.*p.y-1.27*t);
      p.z+=.05*sin(15.*p.x+t+5.*f);
      float core=1.;
      for(int j=0;j<5;j++){
        float k=float(j);
        vec2 d=p.xz-vec2(-.32+.152*k+.034*sin(k+1.38*t-6.*h),.091*sin(k*8.8));
        d.x*=1.25;
        float r=length(d);
        core=min(core,r*(.68+h*1.53)+h*(.124+.076*sin(k*8.1+t)));
      }
      float detail=noise(u*3.72+t*.22);
      float hot=saturate(.42+(.092-core)*6.74+(f-.5)*2.77+.39*(detail-.5)-.46*h);
      float a=(1.-exp(-hot*hot*dt*13.))*edge;
      vec3 c=mix(vec3(1.69,.059,.001),vec3(10.,1.91,.061),smoothstep(.12,.59,hot));
      c+=vec3(6.2,4.91,1.99)*smoothstep(.57,.97,hot);
      light+=(1.-alpha)*c*a;
      alpha+=(1.-alpha)*a;
    }
  }
  if(alpha<.002)discard;
  gl_FragColor=vec4(light/max(alpha,.0001),alpha);
}
