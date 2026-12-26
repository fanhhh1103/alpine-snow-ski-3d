uniform sampler2D cloudTex;
uniform vec2 airSize;
uniform float hazeSnow;
uniform samplerCube mountains;
uniform vec3 driftAir;
uniform float cliffsAir;
vec4 cloudAt(vec2 p){
  vec2 uv=p/airSize,delta=.63/vec2(textureSize(cloudTex,0));
  vec4 taps=texture2D(cloudTex,uv+delta)+texture2D(cloudTex,uv-delta)
    +texture2D(cloudTex,uv+vec2(delta.x,-delta.y))+texture2D(cloudTex,uv-vec2(delta.x,-delta.y));
  return .58*texture2D(cloudTex,uv)+.105*taps;
}
vec3 atmosphere(vec3 original,vec3 viewPos) {
  float farM=length(viewPos);
  if(farM<27.||hazeSnow<.1)return original;
  vec3 ray=inverseTransformDirection(-normalize(viewPos),viewMatrix);
  vec4 mist=cloudAt(gl_FragCoord.xy);
  vec4 rock=textureCube(mountains,ray+driftAir);
  float nearSun=pow(max(0.,dot(ray,vec3(-.47,.105,-.877))),7.);
  float ridge=smoothstep(.011,.055,rock.a)*cliffsAir;
  vec3 ambient=mix(vec3(.189,.24,.394),vec3(.661,.32,.176),nearSun);
  vec3 farSky=mix(ambient,rock.rgb*rock.rgb/.21,ridge);
  float t=smoothstep(36.,315.,farM);
  vec3 cold=mix(original,ambient,.51*t);
  float cover=smoothstep(58.,247.,farM);
  vec3 suspended=farSky*(1.-mist.a)+mist.rgb*mist.rgb/.225;
  float hazeDistance=length(ray-vec3(-.47,.105,-.877));
  float warmDust=exp(-hazeDistance*2.98)*smoothstep(.016,.104,hazeDistance);
  suspended*=vec3(1.+warmDust*.14,1.-warmDust*.29,1.-warmDust*.56);
  float hide=cover*max(mist.a,smoothstep(128.,327.,farM)*ridge);
  return mix(cold,suspended,hide);
}
