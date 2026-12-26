varying vec2 v;
uniform sampler2D graded;
uniform vec2 texel;
uniform float aa,grain,time,rush;

// RGB and luma here are display-referred, after exposure and highlight rolloff.
float luma(vec2 p){return dot(texture2D(graded,p).rgb,vec3(.299,.587,.114));}
vec3 fxaa(vec3 rgb) {
  vec2 dx=vec2(texel.x,0.),dy=vec2(0.,texel.y);
  float m=dot(rgb,vec3(.299,.587,.114));
  vec3 north=texture2D(graded,v+dy).rgb,south=texture2D(graded,v-dy).rgb;
  vec3 east=texture2D(graded,v+dx).rgb,west=texture2D(graded,v-dx).rgb;
  const vec3 weights=vec3(.299,.587,.114);
  float n=dot(north,weights),s=dot(south,weights),e=dot(east,weights),w=dot(west,weights);
  float ne=luma(v+dx+dy),nw=luma(v-dx+dy),se=luma(v+dx-dy),sw=luma(v-dx-dy);
  float hi=max(m,max(max(max(n,s),max(w,e)),max(max(ne,nw),max(se,sw))));
  float lo=min(m,min(min(min(n,s),min(w,e)),min(min(ne,nw),min(se,sw))));
  float contrast=hi-lo;
  if(contrast<max(.034,.102*hi))return rgb;

  // Estimate direction from second differences in all three rows/columns.
  float h=abs(nw+sw-2.*w)+2.*abs(n+s-2.*m)+abs(ne+se-2.*e);
  float k=abs(nw+ne-2.*n)+2.*abs(e+w-2.*m)+abs(sw+se-2.*s);
  bool horizontal=h>=k;
  vec2 tangent=horizontal?dx:dy;
  vec2 normalStep=horizontal?dy:dx;
  float plus=horizontal?n:e,minus=horizontal?s:w;
  bool negative=abs(minus-m)>abs(plus-m);
  if(negative)normalStep=-normalStep;
  float opposite=negative?minus:plus;
  float edgeLuma=.5*(opposite+m),stopAt=max(.008,.25*abs(opposite-m));
  vec2 start=v+normalStep*.5;
  float a=0.,b=0.,left=0.,right=0.;
  bool stopA=false,stopB=false;
  for(int i=0;i<8;i++){
    float stride=i<3?1.:(i<6?2.:4.);
    if(!stopA){left+=stride;a=luma(start-tangent*left)-edgeLuma;stopA=abs(a)>=stopAt;}
    if(!stopB){right+=stride;b=luma(start+tangent*right)-edgeLuma;stopB=abs(b)>=stopAt;}
    if(stopA&&stopB)break;
  }
  float polarity=(left<right?a:b)*(edgeLuma-m);
  float confidence=smoothstep(.0,.28,abs(h-k)/max(.001,h+k));
  float edge=smoothstep(.0,.037*contrast*contrast,polarity)*(.5-min(left,right)/(left+right))*confidence;
  float avg=(2.*(n+s+e+w)+ne+nw+se+sw)/12.;
  float thin=smoothstep(.0,1.,abs(m-avg)/contrast);
  float sided=smoothstep(.0,.25,abs(abs(plus-m)-abs(minus-m))/contrast);
  vec3 along=texture2D(graded,v+normalStep*max(edge,thin*thin*.55)*sided).rgb;
  // Preserve narrow rails, but suppress isolated one-pixel highlights.
  vec3 crossMean=.25*(north+south+east+west);
  vec3 filtered=mix(along,crossMean,.58*thin*thin);
  return mix(rgb,filtered,smoothstep(.102,.22,contrast/max(hi,.33)));
}
void main(){
  vec3 c=texture2D(graded,v).rgb;
  if(aa>.5)c=fxaa(c);
  if(rush>.001){
    vec2 q=v-vec2(.5,.53);
    float fall=smoothstep(.33,.68,length(q));
    float angle=atan(q.y,q.x);
    float stream=fract(sin(floor(angle*215.)*19.239)*7253.74);
    float streak=pow(smoothstep(.961,1.,stream),2.)*pow(.5+.5*sin(length(q)*31.-time*25.+stream*40.),4.);
    vec3 blur=(texture2D(graded,v-q*.012*rush).rgb+texture2D(graded,v-q*.025*rush).rgb)*.5;
    c=mix(c,blur,.34*fall*rush)+vec3(.26,.249,.214)*fall*rush*streak;
  }
  float f=fract(52.982*fract(dot(gl_FragCoord.xy+fract(time)*91.,vec2(.06711,.00583))));
  gl_FragColor=vec4(c+grain*(f-.5)*.021,1.);
}
