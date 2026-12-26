#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D uSpruce,uWalnut,uStone,uIron,uFloor,uWool,uDirect,uIndirect;
uniform float uBounce,uTime,uReflect,uTorch;
varying vec3 P,N,V,base,probe;
varying vec2 chart,st;
flat in int kind;
const vec3 sun=vec3(-.47,.105,-.877);
const vec3 stove=vec3(-2.335,.838,-1.52);
const vec3 pendant=vec3(1.62,2.291,-1.294);
float sat(float v){return clamp(v,0.,1.);}
float hash2(vec2 p){
  vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise2(vec2 uv) {
  vec2 f=fract(uv),i=floor(uv);
  f=f*f*(3.-2.*f);
  return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+1.),f.x),f.y);
}
// The B99 channel transform keeps the brightest fire patch in eight bits.
vec3 decodeLight(vec3 x){
  vec3 t=pow(x,vec3(2.2));
  return t/max(1.-t,vec3(.001));
}
float valueOf(vec3 v){return dot(v,vec3(.24,.63,.13));}
float line(float x,float w){return 1.-smoothstep(w,w*1.72,abs(x));}
float seam(float a){return abs(fract(a+.5)-.5);}
vec3 microNormal(vec3 n,vec3 dx,vec3 dy,float h){
  vec3 r1=cross(dy,n),r2=cross(n,dx);
  float det=dot(dx,r1);
  vec3 grad=(dFdx(h)*r1+dFdy(h)*r2)*sign(det);
  return normalize(max(abs(det),.00000001)*n-grad);
}
// GGX distribution and Schlick masking as in Afterlight. The five fixtures
// illuminate diffuse surfaces through the offline solve, highlights remain live.
vec3 lobe(vec3 n,vec3 v,vec3 l,vec3 F0,float rough) {
  vec3 h=normalize(l+v);
  float a2=pow(max(.14,rough),4.),hn=sat(dot(n,h)),ln=sat(dot(n,l)),nv=sat(dot(v,n));
  float k=pow(rough+1.,2.)*.125;
  float d=1.-hn*hn*(1.-a2);
  float distribution=a2/(PI*d*d+1.e-7);
  float g=.25/max(.001,mix(nv,1.,k)*mix(ln,1.,k));
  vec3 F=F0+(1.-F0)*pow(1.-sat(dot(h,v)),5.);
  return min(F*ln*distribution*g,vec3(3.5));
}
void main(){
  #include <logdepthbuf_fragment>
  vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
  vec3 an=abs(n);
  vec3 dx=dFdx(P),dy=dFdy(P);
  vec3 eye=normalize(V);
  float dist=length(V);
  vec2 plane=an.y>.65?P.xz:(an.x>an.z?P.zy:P.xy);
  vec3 energy=probe;
  bool outside=chart.x>0.&&!gl_FrontFacing;
  if(chart.x>0.){
    energy=decodeLight(texture2D(uDirect,chart).rgb)+uBounce*decodeLight(texture2D(uIndirect,chart).rgb);
  }
  if(outside)energy=vec3(.24,.32,.50)+vec3(1.54,.77,.34)*sat(dot(n,sun));
  float rough=.74,metal=0.,height=0.,ao=1.;
  vec3 albedo=base,emission=vec3(0.);
  float soot=1.-smoothstep(.48,1.84,length((P-stove)*vec3(.72,.86,1.)));
  if(kind==0||kind==1||kind==2||kind==3||kind==4||kind==5||kind==6){
    bool floorBoard=kind==2;
    bool panels=kind==0||kind==1||floorBoard||kind==3;
    bool counter=kind==3||kind==4;
    vec2 uv=plane;
    if(kind==1||kind==3||kind==6)uv=uv.yx;
    if(floorBoard)uv=P.zx;
    if(kind==5&&an.y>.6&&abs(P.x)>4.)uv=P.zx;
    float width=floorBoard?.268:kind==3?.24:kind==1?.21:.287;
    float sel=floor(uv.y/width);
    float variation=hash2(vec2(sel+.22,3.1));
    float joint=seam(uv.y/width)*width;
    if(floorBoard)joint=min(joint,seam(uv.x/2.41+variation)*2.41);
    vec2 wUv=(uv+vec2(variation*3.41,variation*.59)*float(panels))*vec2(.47,.91);
    vec3 wood;
    if(floorBoard)wood=texture2D(uFloor,wUv).rgb*vec3(1.95,1.69,1.27);
    else if(counter)wood=texture2D(uWalnut,wUv*.91).rgb*vec3(1.97,4.61,8.24);
    else wood=texture2D(uSpruce,wUv).rgb*vec3(1.19,1.99,5.9);
    float grain=valueOf(wood);
    float weather=noise2(uv*vec2(.63,4.2)+24.3);
    float crack=1.-smoothstep(.0008,.0034,joint);
    float bevel=1.-smoothstep(.0006,.012,joint);
    float edge=panels?bevel:0.;
    wood*=mix(.86,1.11,weather)*(panels?mix(.78,1.19,variation):1.);
    // Boot wear on the threshold, soot rising above the hearth, dark feet.
    float wear=floorBoard?(1.-smoothstep(.46,1.89,abs(P.x)))*(.49+.49*weather):0.;
    wood=mix(wood,vec3(.36,.299,.236),wear*.21);
    float rift=noise2(uv*vec2(6.,122.)+weather);
    albedo*=wood*(.81+.38*rift);
    if(kind==5||kind==6)albedo*=.71;
    ao*=1.-edge*.43-(panels?crack*.4:0.);
    if(kind==0||kind==3)ao*=.53+.47*smoothstep(.04,.31,P.y);
    height=.0067*grain+.0013*weather-edge*.0041+.00094*rift;
    rough=(counter?.39:floorBoard?.65:.78)-.21*grain-.14*wear+.18*edge;
    if(floorBoard){
      ao*=.60+.40*smoothstep(0.,.13,min(4.49-abs(P.x),4.-abs(P.z)));
      ao*=.53+.47*smoothstep(.0,.22,max(abs(P.x+2.335)-1.16,abs(P.z+1.66)-.74));
    }
    if(counter&&n.y>.8){
      float kettle=smoothstep(.27,.51,length(P.xz-vec2(1.637,-1.534)));
      float bowl=smoothstep(.107,.236,length(P.xz-vec2(.55,-1.292)));
      ao*=.24+.76*kettle*bowl;
    }
    if(P.y>1.5&&P.x< -1.2)albedo*=1.-.51*soot;
    if(kind==4&&n.y<-.6)ao*=.119;
    if(kind==3) {
      float inset=min(min(abs(P.x-.87),abs(P.x-2.06)),min(abs(P.y-.25),abs(P.y-.792)));
      ao*=mix(.49,1.,smoothstep(.022,.166,inset));
    }
  } else if(kind==7||kind==8||kind==9){
    vec3 w=pow(an,vec3(5.));
    w/=max(.001,w.x+w.y+w.z);
    vec3 q=P*1.03;
    vec3 stone=texture2D(uStone,q.zy).rgb*w.x+texture2D(uStone,q.xz).rgb*w.y+texture2D(uStone,q.xy).rgb*w.z;
    float m=valueOf(stone);
    float charred=(kind==8?.88:kind==7?.27:.41)*soot;
    float roughGrain=noise2(plane*16.);
    albedo*=stone*(1.3+.36*roughGrain)*(1.-charred);
    height=.016*m+.0031*roughGrain;
    rough=.93-m*.3;
    if(kind==7)ao=.34;
    if(kind==7&&an.x>.7) {
      vec2 brick=P.zy*vec2(2.17,3.94);
      brick.x+=hash2(vec2(floor(brick.y),.713));
      float edge=min(seam(brick.x)*1.96,seam(brick.y));
      float chisel=(1.-smoothstep(.008,.107,edge+.017*(roughGrain-.5)));
      height-=.024*chisel;
      ao*=.81+.42*hash2(floor(brick));
      ao*=1.-chisel*.74;
    }
    if(kind==8)ao*=.113;
    if(kind==9){
      albedo*=mix(vec3(.62,.66,.78),vec3(1.13,1.17,1.19),roughGrain);
      ao*=.62+.38*smoothstep(.0,.23,min(seam(st.x),seam(st.y)));
    }
  } else if(kind==10||kind==11||kind==12){
    vec3 scale=texture2D(uIron,plane*1.64+st*.19).rgb;
    float m=valueOf(scale);
    float polish=smoothstep(.77,.99,st.y);
    metal=kind==11?.86:.67;
    rough=clamp(.57-m*3.-.22*polish,.27,.74);
    albedo*=scale*2.3;
    if(kind==11)albedo=base*(.69+scale*17.);
    if(kind==10)albedo*=mix(.51,1.23,smoothstep(.012,.082,m));
    rough=clamp(rough+.061*sin(312.*P.y+21.*m),.21,.86);
    height=.022*m;
    if(kind==12) {
      float flake=noise2(plane*34.+st*1.6);
      float ember=pow(sat((flake-.34)*1.85),3.)*(.7+.3*sin(7.*uTime+P.x*23.));
      emission=vec3(5.,.51,.024)*ember;
    }
  } else if(kind==13){
    vec3 wool=texture2D(uWool,st*vec2(.32,.78)).rgb;
    float band=seam(st.x*1.45-.225);
    float stripe=1.-smoothstep(.007,.015,band);
    float border=1.-smoothstep(.033,.044,min(st.x,1.-st.x));
    float small=line(abs(st.x-.5)-.341,.009);
    float weft=sin(st.x*397.)*sin(st.y*726.);
    float weave=smoothstep(.089,.29,wool.r);
    albedo*=mix(vec3(.855,.668,.431),vec3(.038,.11,.185),max(max(stripe,border),small))*(.34+weave*.65+.13*weft);
    ao*=.7+.3*abs(cos(st.x*15.4));
    if(P.y<.12){
      vec2 stitch=fract(st*vec2(6.,2.))-.5;
      float diamond=abs(stitch.x)+abs(stitch.y);
      float stitchMask=line(diamond-.42,.013)+line(diamond-.255,.026)+.88*line(diamond-.052,.041);
      float hem=max(line(seam(st.y)-.058,.011),line(seam(st.x)-.056,.004));
      albedo=mix(albedo,vec3(.045,.096,.173),max(hem,stitchMask)*.74);
      ao*=.47+.31*weave;
    }
    height=.0033*valueOf(wool);
    rough=.97;
  } else if(kind==18) {
    float annual=length(st-.5)*94.+.7*noise2(st*21.);
    float heart=.79+.16*sin(annual)+.12*sin(annual*2.4);
    albedo=vec3(.487,.246,.094)*heart*base;
    height=.00028*heart;rough=.88;
  } else if(kind==14){
    rough=.27;
    float ring=line(st.y-.544,.023)+line(st.y-.636,.008)+line(st.y-.59,.011)*step(.54,fract(st.x*46.));
    albedo*=mix(vec3(1.),vec3(.12,.23,.35),ring);
    albedo*=.81+.27*noise2(st*175.);
  } else if(kind==15){
    rough=.18;
    vec2 d=P.xz*14.;
    float soup=noise2(d+uTime*.32+noise2(d*2.+uTime*.19));
    height=soup*.005;
    albedo*=.63+.51*soup;
    emission=vec3(.102,.024,.002)*soup;
  } else if(kind==16){
    gl_FragColor=vec4(base*(5.86+.4*sin(uTime*4.7+P.x)),1.);
    return;
  }
  vec3 b=microNormal(n,dx,dy,height);
  n=normalize(mix(n,b,.95-.39*smoothstep(3.,12.,dist)));
  vec3 F0=mix(vec3(.041),min(albedo,vec3(.87)),metal);
  vec3 fire=stove-P,lantern=pendant-P;
  float pulse=.94+.065*sin(13.3*uTime)+.054*sin(19.19*uTime);
  vec3 spec=lobe(n,eye,normalize(fire),F0,rough)*vec3(5.8,2.11,.43)*pulse/(.63+dot(fire,fire));
  spec+=lobe(n,eye,normalize(lantern),F0,rough)*vec3(3.05,1.48,.56)/(.19+dot(lantern,lantern));
  spec+=lobe(n,eye,normalize(sun),F0,rough)*vec3(3.4,2.2,.99)*sat(energy.x-.43);
  vec3 reflected=reflect(-eye,n);
  float rim=pow(1.-sat(dot(n,eye)),5.);
  spec+=(F0+rim*(1.-F0))*mix(vec3(.12,.075,.052),vec3(.56,.79,1.12),smoothstep(.71,.996,-reflected.z))*(1.-rough);
  // Project a broad reflection of the open door and mullions on glazed
  // surfaces. The steel rim and rubbed bar top see the same cold window.
  vec3 windowPoint=P+reflected*((-4.-P.z)/min(-.001,reflected.z));
  float soft=.019+.36*rough;
  float paneMask=1.-smoothstep(.93,1.03+soft,max(abs(windowPoint.x-1.38)*.49,abs(windowPoint.y-1.86)*1.03));
  float lattice=smoothstep(.031,.04+soft,min(seam((windowPoint.x+.64)/.81),abs(windowPoint.y-2.04)));
  float glassLobe=paneMask*(.29+.71*lattice)*smoothstep(-.02,.44,-reflected.z);
  spec+=glassLobe*(F0+.47*rim)*vec3(.73,1.17,1.77)*(1.-rough);
  spec+=soot*(.15+.71*rim)*vec3(.21,.065,.013)*pulse;
  if(kind==10||kind==11){
    float coal=pow(sat(dot(normalize(fire),reflected)),8.);
    spec+=coal*vec3(1.35,.395,.062)*pulse;
  }
  if(kind==8)spec*=.042;
  if(kind==7||kind==9)spec*=.38;
  vec3 result=albedo*energy*ao*(1.-metal*.49)*mix(1.,pulse,.91*soot);
  if(kind==3||kind==4||kind==5||kind==6) result.gb*=vec2(1.13,1.07);
  if(kind==17)result*=.81;
  result+=uReflect*spec*ao+emission;
  result+=uTorch*albedo*max(0.,dot(n,eye))*2./(.8+dist*dist);
  result=mix(result,vec3(.26,.35,.47),smoothstep(48.,330.,dist)*.97);
  gl_FragColor=vec4(result,1.);
}
