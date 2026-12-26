import * as T from 'three'
import {rng} from './slope'
import type {Env} from './resort/mason'

// Live dressing for the two baked rooms: hoar frost on every pane and glazing
// bar, a livelier hearth, and steam that reaches the rafters. None of it casts
// into or edits the baked light, so both light maps stay byte-identical.
type Pane={at:[number,number],w:number,h:number,plane:'z'|'x',depth:number,cold:number}
/** Frames in room metres, matching the glazing bars in the light-map atlas. */
export function panes(soup:boolean){
  const out:Pane[]=[],bars:Pane[]=[]
  const frame=(plane:'z'|'x',depth:number,xs:number[],ys:number[],cold:number)=>{
    for(let i=0;i<xs.length-1;i++)for(let j=0;j<ys.length-1;j++)
      out.push({at:[(xs[i]+xs[i+1])/2,(ys[j]+ys[j+1])/2],w:xs[i+1]-xs[i],h:ys[j+1]-ys[j],plane,depth,cold})
    const inner=depth-Math.sign(depth)*.072,wide=xs[xs.length-1]-xs[0],tall=ys[ys.length-1]-ys[0]
    for(const x of xs)bars.push({at:[x,(ys[0]+ys[ys.length-1])/2],w:.062,h:tall,plane,depth:plane==='x'?depth-Math.sign(depth)*.106:inner,cold})
    for(const y of ys)bars.push({at:[(xs[0]+xs[xs.length-1])/2,y],w:wide,h:.062,plane,depth:plane==='x'?depth-Math.sign(depth)*.102:inner,cold})
  }
  const small=[.98,1.87,2.48]
  for(const side of [-1,1]){
    const xs=[side*3.23-.75,side*3.23,side*3.23+.75]
    frame('z',4,xs,small,.62);if(!soup)frame('z',-4,xs,small,.55)
    frame('x',side*4.5,[-2.13,-1.36,-.59,.19,.96,1.73],[.98,1.99,2.72],1)
  }
  if(soup)frame('z',-4,[-.64,.17,.98,1.79,2.6,3.41],[.90,2.03,2.82],.40)
  else frame('z',4,[-2.03,-1.22,-.41,.41,1.22,2.03],[.93,2.05,2.82],.60)
  return {glass:out,bars}
}
const vertex=`#include <common>
  #include <logdepthbuf_pars_vertex>
  attribute vec3 look;attribute vec2 span;varying vec2 q,s;varying vec3 v,ray;
  void main(){q=uv;s=span;v=look;vec4 w=modelMatrix*vec4(position,1.);ray=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;
    #include <logdepthbuf_vertex>
  }`
const crystal=`
  // Feathers: a barbed ridge every few centimetres along slowly turning stems.
  float feather(vec2 p){
    float sum=0.,a=.55;
    for(int i=0;i<4;i++){
      vec2 bend=texture(skyNoise,vec3(p*.35,float(i)*.21)).rg-.5;
      vec2 k=p+bend*.42;
      float stem=abs(fract(k.x*1.35+k.y*.38)-.5)*2.;
      float barb=abs(fract(k.y*8.6-stem*3.4*sign(fract(k.x*1.35+k.y*.38)-.5))-.5)*2.;
      sum+=a*(.42*pow(1.-stem,7.)+.80*pow(1.-barb,3.)*pow(1.-stem,.7));
      p=mat2(.76,.65,-.65,.76)*p*1.92+3.1;a*=.56;
    }
    return sum;
  }`
export function comfort(room:T.Group,soup:boolean,env:Env){
  const {glass,bars}=panes(soup),time={value:0},random=rng(soup?6121:6011)
  const sheet=(list:Pane[],name:string)=>{
    const p:number[]=[],u:number[]=[],look:number[]=[],span:number[]=[],ix:number[]=[]
    for(const g of list){
      const base=p.length/3,seed=random()*20
      for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]]){
        const h=g.at[0]+(a-.5)*g.w,y=g.at[1]+(b-.5)*g.h
        if(g.plane==='z')p.push(h,y,g.depth);else p.push(g.depth,y,h)
        u.push(a,b);look.push(g.cold,seed,g.plane==='x'?1:g.depth<0?0:.5);span.push(g.w,g.h)
      }
      ix.push(base,base+1,base+2,base+1,base+3,base+2)
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(u,2))
    geo.setAttribute('look',new T.Float32BufferAttribute(look,3));geo.setAttribute('span',new T.Float32BufferAttribute(span,2));geo.setIndex(ix)
    const bar=name==='bar'
    const mesh=new T.Mesh(geo,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-6,uniforms:{skyNoise:env.u.skyNoise,billow:env.u.billow},
      vertexShader:vertex,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform highp sampler3D skyNoise,billow;varying vec2 q,s;varying vec3 v,ray;${crystal}
      void main(){
        #include <logdepthbuf_fragment>
        vec2 m=q*s;vec2 e=min(m,s-m);
        float n=texture(skyNoise,vec3(m*.9+v.y,v.y*.37)).r,fine=texture(billow,vec3(m*5.3+v.y,.3)).g;
        ${bar?`
        // Rime builds from the joints and along the lower edges of the timber.
        float along=s.x>s.y?q.y:q.x;
        float ice=smoothstep(.50,.86,n*.75+fine*.62-.30*(s.x>s.y?along:abs(along-.5)*1.6)+.14*v.x);
        float a=ice*.80;vec3 c=mix(vec3(.42,.50,.74),vec3(1.10,.62,.34),.30)*(.55+.6*fine);
        `:`
        // Ice grows inward from the cold bars and is deepest at the sill.
        float reach=mix(.10,.34,v.x)*(.45+1.25*n)*(1.+.8*(1.-q.y));
        float edge=min(e.x,e.y*.8),grown=1.-smoothstep(0.,reach,edge);
        float f=feather(m*3.4+v.y);
        float ice=clamp(grown*1.2+(f-.55)*1.1*smoothstep(reach*1.9,reach*.4,edge),0.,1.);
        ice=max(ice,v.x>.9?.62+.38*f:0.);
        float film=.05+.10*n*v.x;
        // Light arrives from outside and scatters; the fire warms the near side.
        float sunny=pow(max(0.,dot(normalize(ray),vec3(-.47,.105,-.877))),5.);
        vec3 outside=mix(vec3(.30,.42,.74),vec3(.44,.50,.74),n)*(v.z>.9?.85:1.)+vec3(3.0,1.35,.48)*sunny;
        vec3 c=outside*(.42+.75*f)+vec3(.30,.14,.05)*(1.-q.y)*.6+pow(fine,5.)*vec3(1.2,1.1,1.0);
        float a=max(film,ice*(.55+.42*f));`}
        gl_FragColor=vec4(c,min(a,.95));if(a<.012)discard;
      }`}))
    mesh.name='Frost '+name;mesh.renderOrder=name==='bar'?21:20
    return mesh
  }
  const still=new T.Group();still.add(sheet(glass,'glass'),sheet(bars,'bar'));room.add(still)

  // Sparks. Most ride the draught up the flue; some snap out over the hearth
  // stone on ballistic arcs, bounce once and die.
  const live=new T.Group(),height={value:1080}
  const seeds:number[]=[],n=230
  for(let i=0;i<n;i++)seeds.push(random(),random(),random())
  const ember=new T.BufferGeometry();ember.setAttribute('position',new T.Float32BufferAttribute(seeds,3))
  const sparks=new T.Points(ember,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{time,height},vertexShader:`#include <common>
    #include <logdepthbuf_pars_vertex>
    uniform float time,height;varying float heat;varying vec2 dir;varying float thin;
    float h(float a){return fract(sin(a*127.1)*43758.5453);}
    vec3 path(vec3 k,float t,float lap,float leap){
      if(leap<.5)return vec3((k.x-.5)*1.05+.10*sin(9.*t+k.y*27.)*t,.10+t*1.45,k.z*.40+.05*sin(t*13.+k.x*40.));
      float a=(h(lap+k.x)-.5)*2.4,go=.55+1.0*h(lap+k.y);
      float w=t*1.25,up=1.9+1.5*h(lap+k.z);
      float y=.20+up*w-4.9*w*w;
      if(y<-.12)y=-.12+.10*abs(sin((w-.5)*9.))*exp(-(w-.5)*5.);
      return vec3((k.x-.5)*.8+sin(a)*go*w,y,.20+cos(a)*go*w);
    }
    void main(){
      vec3 k=position;float leap=step(.80,k.y),rate=mix(.42+.75*k.z,.30+.25*k.z,leap);
      float phase=time*rate+k.x*7.,t=fract(phase),lap=floor(phase);
      if(leap>.5&&h(lap*3.1+k.z)>.55)t=1.;
      vec3 p=path(k,t,lap,leap),p2=path(k,min(1.,t+.011*rate*2.),lap,leap);
      vec4 a=modelViewMatrix*vec4(p,1.),b=modelViewMatrix*vec4(p2,1.);
      gl_Position=projectionMatrix*a;vec4 q=projectionMatrix*b;
      vec2 mv=(q.xy/q.w-gl_Position.xy/gl_Position.w)*height*vec2(.9,.5);
      float size=clamp(height*.0052/max(.3,-a.z),1.3,height*.006),len=min(length(mv),height*.018);
      dir=len>.4?normalize(mv):vec2(1.,0.);gl_PointSize=size+len;thin=size/(size+len);
      heat=(1.-t)*(1.-t*.5)*(.55+.45*sin(time*19.+k.x*170.))*step(t,.999);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`#include <common>
    #include <logdepthbuf_pars_fragment>
    varying float heat,thin;varying vec2 dir;void main(){
      #include <logdepthbuf_fragment>
      vec2 d=gl_PointCoord-.5;d.y=-d.y;float al=max(0.,abs(dot(d,dir))-.5*(1.-thin)),o=dot(d,vec2(-dir.y,dir.x));
      float m=1.-smoothstep(.10,.5,length(vec2(al,o))/thin);
      gl_FragColor=vec4(mix(vec3(5.5,.75,.05),vec3(11.,4.6,1.1),heat),m*heat);}`}))
  sparks.position.set(-2.335,.46,-1.72);sparks.frustumCulled=false;live.add(sparks)

  // Steam in soft card layers around the volumetric core.
  if(soup){
    const at:number[]=[],k:number[]=[]
    const pour=(x:number,y:number,z:number,r:number,h:number,count:number)=>{for(let i=0;i<count;i++){at.push(x,y,z);k.push(i/count,random(),r,h)}}
    pour(1.637,1.42,-1.534,.25,1.75,30);pour(.55,1.14,-1.292,.10,.62,14)
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(at,3));g.setAttribute('seed',new T.Float32BufferAttribute(k,4))
    const steam=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time,height,billow:env.u.billow},vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec4 seed;uniform float time,height;varying float a,r,up;varying vec2 q;
      void main(){float t=fract(seed.x+time*(.115+.05*seed.y)),R=seed.z;
        float turn=seed.y*6.28+t*2.2;
        vec3 p=position+vec3(cos(turn)*R*(.35+.75*t)+.10*sin(t*6.+time*.6)*t,t*seed.w,sin(turn)*R*(.35+.75*t));
        vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
        gl_PointSize=min(height*R*(1.5+2.6*t)/max(.4,-v.z),height*.46);
        a=smoothstep(0.,.14,t)*pow(1.-t,1.25);r=seed.y*6.28+t*1.7;q=seed.xy;up=t;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform highp sampler3D billow;uniform float time;varying float a,r,up;varying vec2 q;
      void main(){
        #include <logdepthbuf_fragment>
        vec2 d=gl_PointCoord-.5;float c=cos(r),s=sin(r);vec2 e=mat2(c,s,-s,c)*d;
        float n=texture(billow,vec3(e*.62+q*3.,time*.05+q.y)).r,f=texture(billow,vec3(e*1.7+q*5.,time*.09)).g;
        float m=smoothstep(.5,.05,length(d)+.44*(.60-n*.7-f*.3))*(.35+1.1*n*n);
        // Lit from above by the pendant, from the left by the hearth.
        vec3 tint=mix(vec3(1.05,.52,.24),vec3(1.35,.98,.68),clamp(up*1.1-d.y*.6,0.,1.));
        gl_FragColor=vec4(tint*(.55+.7*n),m*a*.30);if(gl_FragColor.a<.003)discard;}`}))
    steam.frustumCulled=false;steam.renderOrder=40;live.add(steam)
  }
  live.traverse(o=>o.layers.set(1));room.add(live)
  function update(t:number,distance:number,h:number){
    time.value=t;height.value=h
    live.visible=distance<30;still.visible=distance<120
  }
  return {update,still,live}
}
