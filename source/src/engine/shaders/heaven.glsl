// The same sunset the sky shader draws, cheap enough for a reflected ray.
vec3 heaven(vec3 r,samplerCube ridges){
  float sd=length(r-vec3(-.47,.105,-.877));
  float warmth=exp(-sd*2.11);
  vec3 low=mix(vec3(.324,.335,.466),vec3(3.25,.712,.151),warmth);
  vec3 c=mix(low,vec3(.076,.163,.352),smoothstep(.011,.382,r.y));
  c+=vec3(1.97,.681,.139)*exp(-sd*9.)+vec3(4.54,2.2,.6)*exp(-sd*37.);
  c=mix(c,vec3(.30,.37,.56),smoothstep(0.,.25,-r.y));
  vec4 rock=textureCube(ridges,r);
  return mix(c,rock.rgb*rock.rgb/.21,smoothstep(.009,.05,rock.a)*step(-.2,r.y));
}
