import * as T from 'three'
import {BRIDGE,ICE_IN,ICE_OUT,ease,lifts} from '../course'
import {center,elevation,lineX,lane,rng,surface} from '../slope'
import {crest} from '../avalanche'
import aerial from '../shaders/aerial.glsl?raw'
import heaven from '../shaders/heaven.glsl?raw'
import {Fittings} from './batches'
import type {Env} from './mason'

// Value noise with smooth derivatives, used only while building geometry.
const table=(()=>{const r=rng(77123);return Float32Array.from({length:4096},()=>r())})()
const pick=(x:number,y:number,z:number)=>table[(Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(z,83492791))&4095]
function noise(x:number,y:number,z:number){
  const a=Math.floor(x),b=Math.floor(y),c=Math.floor(z)
  let u=x-a,v=y-b,w=z-c
  u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w)
  const m=(p:number,q:number,t:number)=>p+(q-p)*t
  return m(m(m(pick(a,b,c),pick(a+1,b,c),u),m(pick(a,b+1,c),pick(a+1,b+1,c),u),v),
    m(m(pick(a,b,c+1),pick(a+1,b,c+1),u),m(pick(a,b+1,c+1),pick(a+1,b+1,c+1),u),v),w)
}
function ridged(x:number,y:number,z:number,n:number){
  let sum=0,amp=.5,gain=1
  for(let i=0;i<n;i++){const r=1-Math.abs(2*noise(x,y,z)-1);sum+=amp*r*r*gain;gain=.4+.6*r;amp*=.52;x*=2.07;y*=2.03;z*=2.11}
  return sum
}
/** Distance to the nearest scallop centre, 0 in the scoop and 1 on its rim. */
function scoop(u:number,v:number){
  const a=Math.floor(u),b=Math.floor(v)
  let one=9,two=9
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
    const d=Math.hypot(a+i+pick(a+i,b+j,3)-u,b+j+pick(a+i,b+j,8)-v)
    if(d<one){two=one;one=d}else if(d<two)two=d
  }
  return 1-ease(0,.62,two-one)
}
export const wells=[1668,1724,1775].map((s,i)=>({s,x:lineX(s,'ice')+[-1.7,1.9,-.6][i],r:[1.55,1.9,1.35][i]}))

const head=`#include <common>
  #include <logdepthbuf_pars_vertex>
  attribute vec2 cap;varying vec2 vCap;varying vec3 p,N,V;
  void main(){
    p=position;N=normal;vCap=cap;
    vec4 hit=modelMatrix*vec4(position,1.);V=cameraPosition-hit.xyz;
    gl_Position=projectionMatrix*viewMatrix*hit;
    #include <logdepthbuf_vertex>
  }`
const shared=`#include <common>
  #include <logdepthbuf_pars_fragment>
  uniform sampler2D rock,frost;uniform highp sampler3D billow,skyNoise;uniform float wind;
  varying vec2 vCap;varying vec3 p,N,V;
  ${aerial}${heaven}
  const vec3 SUN=vec3(-.47,.105,-.877);
  vec3 tri(sampler2D m,vec3 at,vec3 w){return texture2D(m,at.zy).rgb*w.x+texture2D(m,at.xz).rgb*w.y+texture2D(m,at.xy).rgb*w.z;}
  vec3 bump(vec3 n,float h,float k){
    vec3 dx=dFdx(-V),dy=dFdy(-V),a=cross(dy,n),b=cross(n,dx);float det=dot(dx,a);
    return normalize(abs(det)*n-sign(det)*k*(dFdx(h)*a+dFdy(h)*b));
  }`
function materials(f:Fittings,env:Env,time:{value:number}){
  const uniforms={...env.aerial,rock:{value:f.maps.granite},frost:{value:f.maps.powder},billow:env.u.billow,skyNoise:env.u.skyNoise,wind:time,
    wells:{value:wells.map(w=>new T.Vector4(w.x,-w.s,w.r,0))}}
  const make=(fragmentShader:string,extra:T.ShaderMaterialParameters={})=>new T.ShaderMaterial({uniforms,side:T.DoubleSide,vertexShader:head,fragmentShader:shared+fragmentShader,...extra})
  // Bedded granite. Snow is kept only where a ledge can actually hold it.
  const cliff=make(`
    void main(){
      #include <logdepthbuf_fragment>
      vec3 n=normalize(N),eye=normalize(V);if(dot(n,eye)<0.)n=-n;
      vec3 w=pow(abs(n),vec3(4.));w/=dot(w,vec3(1.));
      float dist=length(V);
      vec3 u=p;u.y+=p.z*.11+1.7*sin(p.x*.13+p.z*.05);
      vec3 broad=tri(rock,u*vec3(.031,.047,.031),w),mid=tri(rock,u*vec3(.13,.21,.13)+broad.r*.4,w),fine=tri(rock,u*.61,w);
      float grit=dot(mid,vec3(2.7)),pebble=dot(fine,vec3(2.7)),mass=dot(broad,vec3(2.7));
      float relief=mass*2.2+grit*.62+pebble*.10;
      vec3 m=bump(n,relief,mix(.30,.10,smoothstep(16.,120.,dist)));
      m=normalize(mix(m,n,.25+.5*smoothstep(40.,190.,dist)));
      float powder=tri(frost,p*.23,w).r,run=texture2D(frost,vec2(p.z*.21+p.x*.2,p.y*.017)).r;
      float hold=m.y*.85+n.y*.95+.40*(powder-.55)+.44*(run-.55)-.16*(grit-.8)+.16;
      float snow=max(smoothstep(.34,.66,hold),smoothstep(.45,.75,vCap.x+.3*(powder-.55)));
      float hollow=mix(.34,1.,vCap.y);
      vec3 stone=(broad*.55+mid*.65)*vec3(.82,.86,.97)*(.62+.55*grit)*(.72+.4*pebble);
      stone=mix(stone,vec3(.16,.105,.075),.30*smoothstep(.55,.72,texture2D(frost,u.zy*.019).g));
      vec3 albedo=mix(stone,vec3(.86,.90,.98)*(.70+.5*powder),snow);
      // The far wall throws its shadow a third of the way up this one.
      float high=vCap.x>1.5?1.:0.;
      float lit=smoothstep(9.,30.,p.y-FLOOR(-p.z));
      float sunny=max(0.,dot(m,SUN))*lit*hollow;
      vec3 sky=vec3(.155,.235,.46)*(.55+.45*m.y)+vec3(.05,.065,.11);
      vec3 c=albedo*(sky*hollow*1.25+vec3(3.7,1.72,.74)*sunny);
      c+=snow*vec3(.55,.25,.11)*pow(1.-max(0.,dot(m,eye)),3.)*lit*.6;
      gl_FragColor=vec4(atmosphere(c,(viewMatrix*vec4(-V,0.)).xyz*-1.),1.);
    }`)
  // Old glacier ice: absorption by path length, two buried crack layers seen by
  // refraction, light arriving through both portals and three melt shafts.
  const ice=make(`
    uniform vec4 wells[3];
    float vein(vec3 q){float a=texture(skyNoise,q).r,b=texture(skyNoise,q*2.7+.3).g;return pow(1.-abs(2.*fract(a*2.6+.35*b)-1.),6.)*smoothstep(.30,.62,b);}
    void main(){
      #include <logdepthbuf_fragment>
      vec3 n=normalize(N),eye=normalize(V);if(dot(n,eye)<0.)n=-n;
      float rim=vCap.x,rise=vCap.y;
      float dent=texture(billow,p*vec3(.31,.31,.21)).r,small=texture(billow,p*vec3(1.05,1.05,.72)).g;
      n=bump(n,dent*.62+small*.12,.30*(1.-.75*smoothstep(8.,60.,length(V))));
      float s=-p.z;
      float inlet=exp(-max(0.,s-1624.)/11.),outlet=exp(-max(0.,1807.-s)/19.);
      float shaft=0.,eye2=0.;
      for(int i=0;i<3;i++){float d=length(p.xz-wells[i].xy)/wells[i].z;shaft+=exp(-d*d*.30);eye2+=1.-smoothstep(.55,1.05,d+.35*(dent-.5));}
      shaft*=smoothstep(.10,.95,rise);eye2*=smoothstep(.80,.97,rise);
      float open=clamp(.015+.16*rise*rise+.80*shaft+.50*inlet+.62*outlet+.15*rim*(.4+rise),0.,1.6);
      float path=mix(4.6,.42,clamp(open,0.,1.))*(.62+.75*dent);
      vec3 pass=exp(-path*vec3(.94,.315,.098));
      vec3 body=pass*vec3(.27,.50,.74)*(.085+1.55*open);
      vec3 bend=refract(-eye,n,.763);
      float one=vein((p+bend*.45)*vec3(.071,.071,.052)),two=vein((p+bend*1.5)*vec3(.043,.043,.031)+.37);
      body+=one*vec3(.13,.31,.46)*(.05+.7*open)+two*vec3(.03,.12,.26)*(.10+.7*open);
      float air=smoothstep(.66,.83,texture(billow,(p+bend*.8)*1.9).g);
      body+=air*vec3(.10,.21,.30)*open;
      vec3 r=reflect(-eye,normalize(mix(normalize(N)*sign(dot(normalize(N),eye)),n,.45)));
      float f=.022+.978*pow(1.-max(0.,dot(n,eye)),5.);
      vec3 mirror=vec3(.018,.060,.13)
        +vec3(1.9,.86,.42)*pow(max(0.,-r.z),14.)*(.02+1.1*outlet)
        +vec3(.55,.68,1.05)*pow(max(0.,r.z),7.)*(.12+1.1*inlet)
        +vec3(.55,.95,1.25)*pow(max(0.,r.y),5.)*(.10+1.2*shaft);
      vec3 c=mix(body,mirror,clamp(f*1.15,0.,1.))+mirror*vec3(.55,.8,1.)*.13*(.4+rim);
      // Hoar frost whitens the two mouths; daylight burns through the shafts.
      float hoar=smoothstep(.55,1.05,max(inlet,outlet)*(.62+.5*dent));
      c=mix(c,vec3(.50,.62,.86)*(.55+.6*dent)+vec3(.72,.33,.14)*outlet*max(0.,dot(n,SUN)),hoar*.72);
      c+=eye2*vec3(2.0,2.9,3.6);
      
      gl_FragColor=vec4(c,1.);
    }`)
  // The outside of the same glacier: wind-packed cap over fractured blue faces.
  const crust=make(`
    void main(){
      #include <logdepthbuf_fragment>
      vec3 n=normalize(N),eye=normalize(V);if(dot(n,eye)<0.)n=-n;
      vec3 w=pow(abs(n),vec3(4.));w/=dot(w,vec3(1.));
      float powder=tri(frost,p*.21,w).r,dent=texture(billow,p*vec3(.13,.21,.13)).r,fine=texture(billow,p*.72).g;
      vec3 m=bump(n,dent*1.3+fine*.24+powder*.2,.55);
      float snow=smoothstep(.10,.50,m.y+.6*(powder-.5)+.75*(vCap.x-.45));
      float path=1.1+2.6*(1.-dent)*(.5+fine);
      vec3 blue=exp(-path*vec3(1.02,.46,.20))*vec3(.40,.62,.84)*(.55+.5*m.y)+vec3(.016,.045,.09);
      float sunny=max(0.,dot(m,SUN));
      vec3 c=blue*(1.05+1.3*sunny)+vec3(.95,.45,.2)*pow(max(0.,dot(reflect(-eye,m),SUN)),26.)*1.4;
      c+=smoothstep(.72,.9,fine)*vec3(.16,.28,.36);
      vec3 cap=vec3(.86,.90,.98)*(.74+.45*powder)*(vec3(.20,.30,.56)*(.6+.4*m.y)+vec3(2.5,1.22,.56)*sunny);
      c=mix(c,cap,snow);
      c=mix(c,vec3(.07,.18,.33),(1.-vCap.y)*.62);
      gl_FragColor=vec4(atmosphere(c,(viewMatrix*vec4(-V,0.)).xyz*-1.),1.);
    }`)
  return {cliff,ice,crust,uniforms}
}
class Sheet {
  xyz:number[]=[];cap:number[]=[]
  add(x:number,y:number,s:number,a:number,b:number){this.xyz.push(x,y,-s);this.cap.push(a,b)}
  mesh(width:number,material:T.Material,cast=true){
    const g=new T.BufferGeometry(),index:number[]=[],n=this.cap.length/2
    for(let i=0;i<n-width;i++){if((i+1)%width===0)continue;const j=i+width;index.push(i,i+1,j,j,i+1,j+1)}
    g.setAttribute('position',new T.Float32BufferAttribute(this.xyz,3))
    g.setAttribute('cap',new T.Float32BufferAttribute(this.cap,2))
    g.setIndex(index);g.computeVertexNormals()
    const m=new T.Mesh(g,material);m.castShadow=cast
    return m
  }
}
function icicles(material:T.ShaderMaterial,count:number){
  const profile=[[0,-.5],[.05,-.44],[.10,-.34],[.19,-.19],[.25,-.06],[.39,.10],[.50,.22],[.74,.36],[1,.5],[0,.52]]
  const g=new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),9)
  const mesh=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:material.uniforms,vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 p,N,V;varying float tip;
      void main(){
        vec4 hit=modelMatrix*instanceMatrix*vec4(position,1.);p=(instanceMatrix*vec4(position,1.)).xyz;
        N=mat3(instanceMatrix)*normal;V=cameraPosition-hit.xyz;tip=position.y+.5;
        gl_Position=projectionMatrix*viewMatrix*hit;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform highp sampler3D billow;uniform samplerCube mountains;varying vec3 p,N,V;varying float tip;
      ${heaven}
      void main(){
        #include <logdepthbuf_fragment>
        vec3 n=normalize(N),e=normalize(V);
        float ring=texture(billow,p*vec3(.9,3.1,.9)).g;
        n=normalize(n+vec3(0.,(ring-.45)*.34,0.));
        float f=.04+.96*pow(1.-abs(dot(n,e)),4.);
        float s=-p.z,out_=exp(-max(0.,1807.-s)/17.),in_=exp(-abs(s-1624.)/9.);
        vec3 through=exp(-(1.-f)*(.4+tip*1.5)*vec3(1.15,.40,.12))*vec3(.42,.76,1.02)*(.20+.85*out_+.62*in_+.10*ring);
        through+=vec3(.20,.42,.58)*pow(1.-abs(dot(n,e)),2.)*(.35+out_)+vec3(.30,.55,.72)*pow(max(0.,1.-abs(n.x*.8+.25)),12.)*.35;
        vec3 c=through+min(heaven(reflect(-e,n),mountains),vec3(4.))*f*(.16+.85*out_+.8*in_);
        c+=vec3(1.6,.72,.3)*pow(max(0.,dot(-e,vec3(-.47,.105,-.877))),7.)*out_*(1.-.5*f);
        gl_FragColor=vec4(c,1.);
      }`}),count)
  mesh.count=0;mesh.frustumCulled=false
  return mesh
}
export function glacier(f:Fittings,time:{value:number},env:Env){
  const m=materials(f,env,time)
  // Cheap linear floor for the canyon's shadow line, baked into the shader.
  const a=elevation(600),b=elevation(1500)
  m.cliff.fragmentShader=m.cliff.fragmentShader.replace('void main(){',`#define FLOOR(s) (${a.toFixed(2)}+(${((b-a)/900).toFixed(6)})*((s)-600.))\nvoid main(){`)
  const blocks:{from:number,to:number,mesh:T.Object3D}[]=[]
  const random=rng(90331),o=new T.Object3D()
  function insert(from:number,to:number,mesh:T.Object3D){f.parent.add(mesh);blocks.push({from,to,mesh})}
  const spikes=icicles(m.ice,1500)
  const spikeRuns:{from:number,to:number,mesh:T.InstancedMesh}[]=[]
  let pending:T.Matrix4[]=[]
  function spike(x:number,y:number,s:number,r:number,h:number,lean=0){
    o.position.set(x,y-h/2,-s);o.rotation.set(lean*.6,random()*6.3,lean);o.scale.set(r,h,r);o.updateMatrix();pending.push(o.matrix.clone())
  }
  function flush(from:number,to:number){
    if(!pending.length)return
    const mesh=new T.InstancedMesh(spikes.geometry,spikes.material,pending.length)
    pending.forEach((k,i)=>mesh.setMatrixAt(i,k));mesh.frustumCulled=false
    pending=[];spikeRuns.push({from,to,mesh});insert(from,to,mesh)
  }
  function cliff(from:number,to:number,side:number){
    const wall=new Sheet(),rows=Math.ceil((to-from)/1.15),K=34
    for(let j=0;j<=rows;j++){
      const s=from+(to-from)*j/rows,cx=center(s),edge=cx+side*(lane(s)+2.1)
      const foot=surface(s,edge),base=elevation(s)
      const pass=Math.min(1,...lifts.map(d=>ease(13,52,Math.abs(s-d))))
      const top=Math.max(foot-base+.2,crest(s,side)*(.60+.40*pass))+base
      const span=top-foot
      const scale=ease(0,16,span)
      for(let k=0;k<=K;k++){
        const u=k/K,y=foot-3+u*(span+3)
        // Buttresses lean back in steps; each step is a ledge for snow.
        const step=u*5.2+noise(s*.028,side*7,2)*1.7,ledge=Math.floor(step)+ease(.72,1,step-Math.floor(step))
        let x=1.0+span*.055*ledge+u*span*.060
        const mass=ridged(s*.021,y*.017,side*3.1,3),block=ridged(s*.075,y*.061,side*9.7,4),chip=noise(s*.55,y*.47,side*5)
        const push=(mass-.42)*13.5+(block-.40)*5.2+(chip-.5)*.72
        x-=push*scale*(.35+.65*Math.sin(Math.PI*Math.min(1,u*1.12)))
        x=Math.max(x,.15-u*1.4)
        wall.add(edge+side*x,y,s,0,Math.min(1,Math.max(0,.62+push*.105)))
      }
      // Wind-built cornice: thick, broken, hanging over the run in places.
      const drift=noise(s*.061,side*4,9),hang=scale*(.5+2.9*Math.max(0,drift-.28)),deep=scale*(1.1+2.7*noise(s*.09,2,side))
      const back=wall.xyz.length-3,tx=(wall.xyz[back]-edge)*side
      for(const [dx,dy,w] of [[-hang*.45,.02,.9],[-hang*.86,.34,1],[-hang,.72,1],[-hang*.82,1.1,1],[-hang*.3,1.42,1],[1.7,1.62,1],[5.2,1.42,1],[12,.86,1],[23,-2.1/Math.max(deep,.4),1],[38,-9/Math.max(deep,.4),1]] as const)
        wall.add(edge+side*(tx+dx),top+dy*deep,s,w,.86+.14*Math.min(1,dy))
      if(scale>.8&&j%2===0&&random()>.35)spike(edge+side*(tx-hang*.5),top+.1,s,.10+.16*random(),1.1+random()**2*4.6)
    }
    insert(from,to,wall.mesh(K+11,m.cliff));flush(from,to)
  }
  function cave(){
    const inner=new Sheet(),rows=560,cols=112
    const ring=(s:number,t:number)=>{
      const a=t*Math.PI,cx=lineX(s,'ice'),floor=surface(s,cx),arc=a*8.3
      const flow=arc*.48+.5*Math.sin(s*.11),calm=.28+.72*ease(0,9,Math.min(s-ICE_IN,ICE_OUT-s))
      const r1=scoop(flow,s*.27)*calm+.5*(1-calm),r2=scoop(arc*1.15+9,s*.62)*calm
      const swell=1.05*(noise(s*.10,a*1.4,4)-.5)+.8*(noise(s*.043,a*.8,11)-.35)
      const lift=1+.16*Math.sin(s*.071+1)*Math.sin(a)
      const r=7.62+swell+.98*(1-r1)*Math.sin(a)**.5-.34*r1+.20*(1-r2)
      return {x:cx+Math.cos(a)*r,y:floor-1.35+Math.sin(a)*r*1.36*lift,rim:.7*r1+.3*r2,rise:Math.sin(a)}
    }
    for(let j=0;j<=rows;j++){
      const s=ICE_IN-.6+j/rows*(ICE_OUT-ICE_IN+1.2)
      for(let k=0;k<=cols;k++){const q=ring(s,k/cols);inner.add(q.x,q.y,s,q.rim,q.rise)}
    }
    insert(ICE_IN,ICE_OUT,inner.mesh(cols+1,m.ice,false))
    // Outer body and the two fractured faces share one silhouette.
    const shape=(s:number,t:number)=>{
      const a=t*Math.PI,co=Math.cos(a),si=Math.sin(a),cx=lineX(s,'ice'),floor=surface(s,cx)
      const wide=co<0?34:11.9,tall=17.5+3.6*Math.sin(s*.047)+4.4*(noise(s*.08,2,1)-.5)
      const crack=ridged(co*2.2+3,s*.055,1.7,4)
      const x=cx+co*wide*(.95+.1*crack),h=tall*si**(co<0?.52:.78)*(.80+.34*crack)
      // The roof always keeps two metres of ice above the cave.
      const q=(x-cx)/9.9,roof=Math.abs(q)<1?.7+15.6*Math.sqrt(1-q*q):0
      return {x,y:floor-3+Math.max(0,h,roof+3*ease(0,.5,roof)),crack}
    }
    const body=new Sheet(),N=60
    for(let j=0;j<=70;j++){
      const s=ICE_IN-1.2+j/70*(ICE_OUT-ICE_IN+2.4)
      for(let k=0;k<=N;k++){const q=shape(s,k/N);body.add(q.x,q.y,s,.72,.8+.2*q.crack)}
    }
    insert(ICE_IN,ICE_OUT,body.mesh(N+1,m.crust))
    for(const [s,dir] of [[ICE_IN-.6,-1],[ICE_OUT+.6,1]]){
      const face=new Sheet(),R=11
      for(let k=0;k<=cols;k++){
        const t=k/cols,q=ring(s,t),e=shape(s+dir*.6,t)
        for(let r=0;r<=R;r++){
          const u=r/R,x=q.x+(e.x-q.x)*u,y=q.y+(e.y-q.y)*u
          const shard=ridged(x*.16+4,y*.13,s*.1,4)
          const out=Math.sin(Math.PI*Math.min(1,u*.93))*(1.1+4.6*(shard-.2))*(.3+.7*Math.sin(t*Math.PI))
          face.add(x,y,s+dir*Math.max(-.2,out),ease(.34,.92,u)*.98,Math.min(1,.42+shard*.9+u*.2))
        }
      }
      insert(s-2,s+2,face.mesh(R+1,m.crust))
    }
    for(let i=0;i<470;i++){
      const mouth=i<120,s=mouth?(i<62?ICE_IN-.3+random()*2.4:ICE_OUT+.3-random()*2.6):ICE_IN+(ICE_OUT-ICE_IN)*random()
      const t=.5+(random()-.5)*(mouth?.62:.50),q=ring(s,t),big=random()**3
      spike(q.x*.985+lineX(s,'ice')*.015,q.y+1.15,s,.06+.20*big+.03*random(),(mouth?1.5:1.35)+big*(mouth?3.6:2.7)+random()*.8,(random()-.5)*.10)
    }
    flush(ICE_IN,ICE_OUT)
  }
  function gap(){
    for(const side of [-1,1]){
      const wall=new Sheet()
      for(let j=0;j<=52;j++){
        const s=BRIDGE-8+j*1.22,x=lineX(s,'bridge')+side*5.58
        const emerge=ease(BRIDGE-6,BRIDGE+13,s)*(1-ease(BRIDGE+26,BRIDGE+53,s))
        for(let k=0;k<12;k++){
          const t=k/11,dx=x+side*(t*7+(ridged(s*.11,t*2,side,3)-.4)*2.4)
          wall.add(dx,surface(s,dx)-2.31+emerge*(2.3+1.9*t+2.2*(ridged(s*.17,t*1.3,side+5,3)-.3)),s,t>.86?1:0,.55+.4*t)
        }
      }
      insert(BRIDGE-8,BRIDGE+56,wall.mesh(12,m.cliff))
    }
  }
  function* build(){
    for(let s=600;s<1500;s+=150){for(const side of [-1,1])cliff(s,s+150,side);yield .76*(s-450)/900}
    cave();gap();yield 1
  }
  function update(s:number){
    for(const b of blocks){
      b.mesh.visible=s>=b.from-262&&s<=b.to+119
      if(b.mesh instanceof T.Mesh&&!(b.mesh instanceof T.InstancedMesh))b.mesh.castShadow=b.mesh.visible&&s>=b.from-70&&s<=b.to+49
    }
  }
  return {build,update,materials:m}
}
