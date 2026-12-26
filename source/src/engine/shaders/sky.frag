varying vec3 viewRay;
varying vec2 st;
uniform samplerCube rockMap;
uniform highp sampler3D skyNoise;
uniform sampler2D cloud;
uniform vec3 sun,drift;
uniform float showRange,clock,haze;
void main(){
  vec3 ray=normalize(viewRay);
  float h=ray.y;
  float sd=length(ray-sun);
  float warmth=exp(-sd*2.11);
  vec3 horizon=mix(vec3(.324,.335,.466),vec3(3.25,.512,.081),warmth);
  vec3 top=vec3(.076,.163,.352);
  vec3 c=mix(horizon,top,smoothstep(.011,.382,h));
  vec2 p=ray.xz/max(.071,h+.031);
  vec3 at=vec3(p*vec2(.219,.659)+vec2(clock*.0006,0.),.71);
  float veil=texture(skyNoise,at).r*.61+texture(skyNoise,at*3.18).r*.29
    +texture(skyNoise,at*10.4).r*.1;
  c=mix(c,mix(vec3(.408,.423,.519),vec3(2.02,.674,.216),warmth*1.12),
    smoothstep(.493,.655,veil)*smoothstep(.025,.128,h)*.71);
  c=mix(c,vec3(.24,.31,.51),smoothstep(.0,.27,-h));
  c+=vec3(1.97,.481,.039)*exp(-sd*9.);
  c+=vec3(4.54,1.68,.169)*exp(-sd*37.);
  c+=vec3(10.2,9.91,7.6)*(1.-smoothstep(.0141,.0156,sd));
  vec4 rock=textureCube(rockMap,ray+drift);
  float spread=fwidth(rock.a);
  float cover=smoothstep(.009,.048+spread*.66,rock.a)*showRange;
  vec3 face=rock.rgb*rock.rgb/.21;
  c=mix(c,face,cover);
  vec2 gap=.69/vec2(textureSize(cloud,0));
  vec4 fog=texture2D(cloud,st)*.56+.11*(
    texture2D(cloud,st+gap)+texture2D(cloud,st-gap)+
    texture2D(cloud,st+vec2(gap.x,-gap.y))+texture2D(cloud,st-vec2(gap.x,-gap.y)));
  c=c*(1.-fog.a*haze)+fog.rgb*fog.rgb*(haze/.225);
  c+=vec3(.12,.043,.012)*exp(-sd*3.9)*haze;
  c+=vec3(1.27,.368,.077)*exp(-sd*15.);
  // Spectral falloff of the long path to the low sun, preserving its white core.
  float dust=exp(-sd*2.98)*smoothstep(.016,.104,sd);
  c*=vec3(1.+dust*.14,1.-dust*.29,1.-dust*.56);
  gl_FragColor=vec4(c,1.);
}
