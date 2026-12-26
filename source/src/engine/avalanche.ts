import * as T from 'three'
import {canyon,clamp,ease} from './course'
import {center,crossSection,damp,elevation,lane,rng,surface,type Skier} from './slope'

// The slab breaks above the right wall of the canyon, 100 m ahead of the
// skier. Its head then keeps pace beside the run and loses the race after the
// 1,136 m kicker. Chainage drives the staging; wall-clock time only drives the
// turbulence, so a teleport and a real descent arrive at the same picture.
export const SLIDE={from:600,to:1600,arm:704,release:812,home:1136,spent:1425}
const SPAN=SLIDE.to-SLIDE.from
export const slideBase=(s:number)=>elevation(SLIDE.from)+(elevation(SLIDE.to)-elevation(SLIDE.from))*(s-SLIDE.from)/SPAN

/** Height of the cliff crest above the middle of the run. */
export function crest(s:number,side=1){
  const mass=Math.sin(s*.038+2*side)*5.7+Math.sin(s*.0171+side)*7.5+Math.sin(s*.154)*2.1
  return (43+mass)*ease(602,690,s)*(1-ease(1389,1496,s))
}
/** Metres by which the head leads the skier. Negative once outrun. */
export function headLead(s:number){
  if(s<770)return 108-68*ease(704,770,s)
  if(s<1060)return 40-13*ease(770,1060,s)
  if(s<1160)return 27-45*ease(1060,1160,s)
  return -18-74*ease(1160,1360,s)
}
export class Avalanche {
  active=false
  front=0
  intensity=0
  fall=0
  length=30
  released=false
  /** 0..1, how close the roaring head is to the listener. */
  near=0
  private skill=0
  seed(p:Skier){
    this.skill=0;this.released=p.s>SLIDE.arm
    this.front=p.s+headLead(p.s)
    this.fall=ease(SLIDE.arm-4,766,p.s)
    this.shape(p)
  }
  private shape(p:Skier){
    this.intensity=ease(SLIDE.arm-6,SLIDE.arm+22,p.s)*(1-ease(SLIDE.spent-130,SLIDE.spent,Math.max(p.s,this.front-120)))
    this.active=this.intensity>.002&&canyon(p.s)>.02
    this.length=46+190*ease(735,930,p.s)
    const gap=this.front-p.s
    this.near=this.active?this.intensity*(.28+.72*Math.exp(-(((gap-14)/74)**2))):0
  }
  step(p:Skier,dt:number){
    if(p.s<SLIDE.arm){this.released=false;this.active=false;this.near=this.intensity=0;this.front=p.s+108;this.fall=0;this.skill=0;return}
    if(!this.released){this.released=true;this.fall=0;this.front=SLIDE.release}
    // It does not wait for somebody who has stopped to look.
    this.skill=damp(this.skill,clamp((27.5-p.speed)*1.35,-13,8),.7,dt)
    const goal=p.s+headLead(p.s)+this.skill
    const pace=p.running?Math.max(9,p.speed+(goal-this.front)*.9):0
    if(p.s>748||goal>this.front)this.front+=pace*dt
    this.fall=clamp(this.fall+dt/2.3)
    this.shape(p)
  }
}

/** Half-float strip shared by the ray marcher and the tumbling blocks. */
export function corridorTexture(){
  const n=500,data=new Uint16Array(n*4),half=T.DataUtils.toHalfFloat
  for(let i=0;i<n;i++){
    const s=SLIDE.from+SPAN*(i+.5)/n
    data.set([half(center(s)),half(elevation(s)-slideBase(s)),half(lane(s)),half(crest(s))],i*4)
  }
  const t=new T.DataTexture(data,n,1,T.RGBAFormat,T.HalfFloatType)
  t.minFilter=t.magFilter=T.LinearFilter
  t.wrapS=t.wrapT=T.ClampToEdgeWrapping
  t.needsUpdate=true
  return t
}

// Broken slab riding in the lower part of the head. One draw; every block is
// placed in the vertex shader from the same corridor the cloud uses.
export function rubble(world:T.Group,maps:{powder:T.Texture},corridor:T.Texture){
  const count=900,random=rng(66017)
  const base=new T.SphereGeometry(1,14,10)
  const pos=base.attributes.position
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),k=1+.21*Math.sin(5*x+3*y)*Math.cos(4*z-2*x)
    pos.setXYZ(i,x*k,y*k*.82,z*k)
  }
  base.computeVertexNormals()
  const g=new T.InstancedBufferGeometry()
  g.index=base.index;g.setAttribute('position',base.attributes.position);g.setAttribute('normal',base.attributes.normal)
  const seed=new Float32Array(count*4)
  for(let i=0;i<count;i++)seed.set([random(),random(),random(),random()],i*4)
  g.setAttribute('seed',new T.InstancedBufferAttribute(seed,4))
  g.instanceCount=count
  const uniforms={slide:{value:new T.Vector4()},keep:{value:9.5},clock:{value:0},corridor:{value:corridor},powder:{value:maps.powder},
    line:{value:new T.Vector2(slideBase(SLIDE.from),(slideBase(SLIDE.to)-slideBase(SLIDE.from))/SPAN)}}
  const mesh=new T.Mesh(g,new T.ShaderMaterial({uniforms,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    attribute vec4 seed;
    uniform vec4 slide;uniform float clock,keep;uniform sampler2D corridor;uniform vec2 line;
    varying vec3 vN,vP,vWorld;varying float vUp;
    mat3 turn(vec3 a,float t){
      float c=cos(t),s=sin(t);a=normalize(a);vec3 k=a*(1.-c);
      return mat3(c+a.x*k.x,a.y*k.x+a.z*s,a.z*k.x-a.y*s,a.x*k.y-a.z*s,c+a.y*k.y,a.z*k.y+a.x*s,a.x*k.z+a.y*s,a.y*k.z-a.x*s,c+a.z*k.z);
    }
    void main(){
      float cycle=clock*(.16+.13*seed.y)+seed.x*7.;
      float t=fract(cycle),lap=floor(cycle);
      float h1=fract(seed.z+lap*.618),h2=fract(seed.w+lap*.381);
      float u=mix(-9.,54.,t);                       // slides back through the head
      float s=slide.x-u;
      vec4 c=texture2D(corridor,vec2((s-600.)/1000.,.5));
      float d=mix(c.z+4.,9.5+4.*h2,pow(t,.55))+3.*(h1-.5);
      d=max(d,keep+5.*h2);
      float bank=.7*max(0.,min(d,c.z+5.)-2.6);
      float hop=abs(sin((cycle*3.+h1)*3.14159*2.))*(1.-t)*(1.1+3.6*h2);
      float size=(.05+.42*h1*h1*h1*h1)*smoothstep(0.,.06,t)*(1.-smoothstep(.86,1.,t))*slide.y;
      vec3 at=vec3(c.x+d,line.x+line.y*(s-600.)+c.y+bank+hop+size*.4,-s);
      mat3 r=turn(vec3(h1-.5,.23,h2-.5),clock*(3.+5.*h2)+h1*9.);
      vec3 p=at+r*(position*size);
      vN=r*normal;vP=position;vUp=hop+bank;
      vec4 view=viewMatrix*modelMatrix*vec4(p,1.);
      vWorld=(modelMatrix*vec4(p,1.)).xyz;
      gl_Position=projectionMatrix*view;
      if(size<.02||slide.z<.92)gl_Position=vec4(9.,9.,9.,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    #include <common>
    #include <logdepthbuf_pars_fragment>
    uniform sampler2D powder;
    varying vec3 vN,vP,vWorld;varying float vUp;
    void main(){
      #include <logdepthbuf_fragment>
      vec3 n=normalize(vN);
      float grain=texture2D(powder,vP.xz*.31+vP.y*.2).r;
      n=normalize(n+(grain-.55)*.7);
      float sunny=max(0.,dot(n,vec3(-.47,.105,-.877)))*smoothstep(1.,8.,vUp);
      vec3 c=(.45+.62*grain)*(vec3(.21,.31,.55)*(.62+.38*n.y)+vec3(2.6,1.32,.6)*sunny);
      gl_FragColor=vec4(c,1.);
    }`}))
  mesh.frustumCulled=false;mesh.visible=false
  world.add(mesh)
  return {mesh,uniforms}
}
export const cliffFoot=(s:number,side:number)=>surface(s,center(s)+side*(lane(s)+2.2))-elevation(s)
export const channel=(s:number,dx:number)=>crossSection(s,dx)
