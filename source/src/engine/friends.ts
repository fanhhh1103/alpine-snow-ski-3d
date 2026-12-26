import * as T from 'three'
import type {GLTF} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {clamp,ease} from './course'
import {surface,type Skier} from './slope'
import {FIRE} from './resort/plaza'
import {lampCode,lampUniforms} from './lamps'
import type {Env} from './resort/mason'

// The four companions waiting between the finish arch and the inn. Each one
// has a job. Clips carry the hair, tail and breathing; the arms and the weight
// shifts below are authored on top so that nobody stands in a bind pose.
export const cast=[
  {id:'hakimi',name:'哈基米',x:-3.5,s:3951,scale:1.56,clip:'panic',rate:.55,turn:1},
  {id:'xiaoke',name:'小克',x:3.35,s:3957,scale:1.60,clip:'idle',rate:1,turn:.9},
  {id:'bailong',name:'白龙',x:2.9,s:3963.4,scale:1.60,clip:'talk',rate:.8,turn:1},
  {id:'grok',name:'Grok 娘',x:-4.75,s:3963.4,scale:1.58,clip:'idle',rate:1.1,turn:.35}
] as const
export type Friend=typeof cast[number]['id']
export const friendFile=(id:Friend)=>'assets/'+id+'_chibi_rigged.glb'
/** Metres before the plaza where the first of them enters the picture. */
const SIGHT=3742

const wrap=(a:number)=>a-Math.PI*2*Math.round(a/(Math.PI*2))
const UP=new T.Vector3(0,1,0)
function dress(root:T.Object3D,env:Env){
  root.traverse(o=>{
    if(!(o instanceof T.Mesh))return
    o.castShadow=o.receiveShadow=true
    o.frustumCulled=false
    const m=o.material as T.MeshStandardMaterial
    m.roughness=.93;m.metalness=0
    m.onBeforeCompile=s=>{
      Object.assign(s.uniforms,lampUniforms,{anchor:env.anchor})
      s.vertexShader='uniform vec3 anchor;varying vec3 vAt,vFace;\n'+s.vertexShader.replace('#include <project_vertex>',`
        #include <project_vertex>
        vAt=(modelMatrix*vec4(transformed,1.)).xyz+anchor;vFace=mat3(modelMatrix)*objectNormal;`)
      s.fragmentShader='varying vec3 vAt,vFace;\n'+lampCode+s.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 facing=normalize(vFace),eye=normalize(vViewPosition);
        float rim=pow(1.-saturate(dot(normal,eye)),3.);
        // Snow returns the sky from below, wool scatters the low sun forward.
        vec3 bounce=mix(vec3(.31,.33,.45),vec3(.52,.47,.52),smoothstep(.3,-.8,facing.y));
        vec3 glow=warmLight(vAt,facing);
        outgoingLight+=diffuseColor.rgb*(bounce+glow*.40);
        vec3 back=normalize((viewMatrix*vec4(-.47,.105,-.877,0.)).xyz);
        float through=pow(saturate(dot(-eye,back)),2.);
        outgoingLight+=rim*(vec3(.11,.13,.19)+vec3(1.05,.46,.17)*through+glow*.05)*(.35+.65*diffuseColor.rgb);
        #include <opaque_fragment>`)
    }
    m.customProgramCacheKey=()=>'companion'
  })
}
/**
 * Points an arm at a direction in chest space. These chibi arms are modelled
 * bent, so the hand is found from the skin weights rather than from the bone.
 */
class Arm {
  private rest:T.Quaternion;private along=new T.Vector3()
  private q=new T.Quaternion();private v=new T.Vector3()
  constructor(readonly bone:T.Object3D,skin:T.SkinnedMesh){
    this.rest=bone.quaternion.clone()
    const i=skin.skeleton.bones.indexOf(bone as T.Bone),back=skin.skeleton.boneInverses[i]
    const {position:p,skinIndex:j,skinWeight:w}=skin.geometry.attributes
    let sum=0
    for(let n=0;n<p.count;n++)for(let k=0;k<4;k++)if(j.getComponent(n,k)===i&&w.getComponent(n,k)>.8){
      this.along.add(this.v.fromBufferAttribute(p,n).applyMatrix4(skin.bindMatrix).applyMatrix4(back));sum++
    }
    if(!sum)throw Error('小伙伴的手臂没有绑定。')
    this.along.divideScalar(sum).normalize().applyQuaternion(this.rest)
  }
  aim(x:number,y:number,z:number,weight=1,reach=1){
    this.bone.scale.setScalar(1+(reach-1)*weight)
    this.q.setFromUnitVectors(this.along,this.v.set(x,y,z).normalize()).multiply(this.rest)
    this.bone.quaternion.slerp(this.q,weight)
  }
}
function soupBowl(){
  const g=new T.Group(),profile=[[.001,0],[.045,0],[.050,.010],[.078,.040],[.092,.080],[.096,.088],[.088,.088],[.083,.076],[.001,.072]]
  const clay=new T.Mesh(new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),30),
    new T.MeshStandardMaterial({color:0xe9ddc9,roughness:.86,emissive:0x4a2410,emissiveIntensity:.35}))
  const band=new T.Mesh(new T.TorusGeometry(.0875,.0042,6,34),new T.MeshStandardMaterial({color:0x2d6d96,roughness:.8}))
  band.rotation.x=Math.PI/2;band.position.y=.066
  const broth=new T.Mesh(new T.CircleGeometry(.084,26),new T.MeshStandardMaterial({color:0xe8923a,roughness:.55,emissive:0xb04a10,emissiveIntensity:.55}))
  broth.rotation.x=-Math.PI/2;broth.position.y=.077
  g.add(clay,band,broth)
  for(const [x,z,c,r] of [[.03,.02,0xf3efe4,.017],[-.034,.012,0xd85a2a,.013],[.004,-.036,0x6b9a48,.011],[-.01,.045,0xf3efe4,.014]]){
    const bit=new T.Mesh(new T.SphereGeometry(r,10,7),new T.MeshStandardMaterial({color:c,roughness:.9}))
    bit.scale.y=.55;bit.position.set(x,.079,z);g.add(bit)
  }
  return g
}
/** Soft contact shading: feet sink into snow instead of resting on it. */
function footprint(){
  const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    #include <common>
    #include <logdepthbuf_pars_fragment>
    uniform float lift;varying vec2 p;void main(){
      #include <logdepthbuf_fragment>
      float d=length(p*vec2(1.,1.25));
      gl_FragColor=vec4(.055,.075,.15,.62*pow(max(0.,1.-d),1.5)*(1.-.62*lift));}`,uniforms:{lift:{value:0}}}))
  m.rotation.x=-Math.PI/2;m.renderOrder=3
  return m
}
/** Breath and soup steam: billowing sprites, all four companions in one draw. */
function vapour(env:Env){
  const n=52,p=new Float32Array(n*3),k=new Float32Array(n*3),g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('look',new T.BufferAttribute(k,3))
  const height={value:1080}
  const pts=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{height,billow:env.u.billow,clock:env.u.clock},vertexShader:`#include <common>
    #include <logdepthbuf_pars_vertex>
    attribute vec3 look;uniform float height;varying vec3 v;void main(){v=look;vec4 w=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*w;
      gl_PointSize=clamp(height*look.x/max(.2,-w.z),0.,height*.3);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`#include <common>
    #include <logdepthbuf_pars_fragment>
    uniform highp sampler3D billow;uniform float clock;varying vec3 v;void main(){
      #include <logdepthbuf_fragment>
      vec2 d=gl_PointCoord-.5;float n=texture(billow,vec3(d*.55+v.z,clock*.05+v.z*3.)).r;
      float a=v.y*smoothstep(.5,.06,length(d)+.42*(.52-n));
      gl_FragColor=vec4(mix(vec3(.62,.62,.78),vec3(1.5,1.02,.68),n),a);if(a<.004)discard;}`}))
  pts.frustumCulled=false;pts.renderOrder=62
  return {pts,p,k,g,height,n}
}

/**
 * One unseen triangle wearing the companions' exact material. It is drawn once
 * behind the loading screen, so the real four arrive to finished shaders.
 */
function standIn(env:Env){
  const g=new T.BufferGeometry(),pixel=()=>{const t=new T.DataTexture(new Uint8Array([128,128,255,255]),1,1);t.needsUpdate=true;return t}
  for(const [name,size] of [['position',3],['normal',3],['uv',2],['skinWeight',4]] as const)
    g.setAttribute(name,new T.BufferAttribute(new Float32Array(size*3),size))
  g.setAttribute('skinIndex',new T.BufferAttribute(new Uint8Array(12),4))
  const map=pixel();map.colorSpace=T.SRGBColorSpace
  const mesh=new T.SkinnedMesh(g,new T.MeshStandardMaterial({map,normalMap:pixel()})),bone=new T.Bone()
  mesh.add(bone);mesh.bind(new T.Skeleton([bone]))
  dress(mesh,env)
  return mesh
}

export function companions(world:T.Group,env:Env){
  const all=new T.Group();world.add(all)
  const air=vapour(env),bowl=soupBowl(),understudy=new T.Group()
  bowl.traverse(o=>{if(o instanceof T.Mesh)o.castShadow=true})
  understudy.add(standIn(env),footprint(),bowl)
  understudy.traverse(o=>{o.frustumCulled=false})
  all.add(understudy,air.pts)
  let rehearsed=false,now=0,at=0
  const person=(id:Friend,model:GLTF)=>{
    const i=cast.findIndex(c=>c.id===id),c=cast[i]
    const root=model.scene,find=(n:string)=>root.getObjectByName(n)!
    dress(root,env)
    const mixer=new T.AnimationMixer(root)
    mixer.clipAction(T.AnimationClip.findByName(model.animations,c.clip)!).play()
    let skin!:T.SkinnedMesh;root.traverse(o=>{if(o instanceof T.SkinnedMesh)skin=o})
    const left=new Arm(find('LeftArm'),skin),right=new Arm(find('RightArm'),skin)
    const holder=new T.Group(),mark=footprint();holder.add(root)
    const base=surface(c.s,c.x)-.022
    holder.position.set(c.x,base,-c.s)
    const slope=Math.atan((surface(c.s+.4,c.x)-surface(c.s-.4,c.x))/.8),tilt=Math.atan((surface(c.s,c.x+.4)-surface(c.s,c.x-.4))/.8)
    mark.position.set(c.x,base+.045,-c.s);mark.rotation.set(-Math.PI/2+slope,tilt,0,'YXZ');mark.scale.set(1.25,1.25,1)
    return {c,i,root,mixer,left,right,holder,mark,base,head:find('Head'),chest:find('Chest'),spine:find('Spine'),
      // Someone who turns up while the skier is already looking grows out of
      // the snow. Anyone earlier simply stands there.
      born:at>SIGHT?now:-1,
      posed:['Head','Chest','Spine'].map(n=>{const bone=find(n);return {bone,clip:bone.quaternion.clone()}})}
  }
  const people:ReturnType<typeof person>[]=[]
  /** May be called at any moment of the ride, once for each friend. */
  function add(id:Friend,model:GLTF){
    const f=person(id,model)
    // Where that model's own hands meet, just in front of the scarf.
    if(id==='xiaoke')f.chest.add(bowl)
    all.add(f.holder,f.mark)
    people.push(f);people.sort((a,b)=>a.i-b.i)
  }
  const mouth=new T.Vector3(),head=new T.Quaternion()
  function update(p:Skier,t:number,room:boolean,height:number){
    // Seen through the open door as well, never from inside the closed room.
    now=t;at=p.s
    if(!rehearsed){rehearsed=true;all.visible=true;return}
    understudy.removeFromParent()
    all.visible=p.s>SIGHT&&p.s<3999.2&&!(room&&p.s>3997.4)
    if(!all.visible)return
    air.height.value=height
    let v=0
    const puff=(x:number,y:number,z:number,size:number,alpha:number,seed:number)=>{
      air.p.set([x,y,z],v*3);air.k.set([size,alpha,seed],v*3);v++
    }
    for(const f of people){
      const {c,root,holder,left,right}=f,time=t*c.rate+f.i*.83
      // One new body per step of the way, so no frame uploads all four.
      holder.visible=f.mark.visible=p.s>SIGHT+12*f.i
      if(t<f.born||t>f.born+.7)f.born=-1
      const grown=f.born<0?1:Math.max(.001,ease(0,.7,t-f.born))
      holder.scale.setScalar(grown)
      // The mixer skips bones whose clip value has not changed, so hand it back
      // its own pose first. Otherwise the offsets below would pile up.
      for(const q of f.posed)q.bone.quaternion.copy(q.clip)
      f.mixer.setTime(time)
      for(const q of f.posed)q.clip.copy(q.bone.quaternion)
      const dx=p.x-c.x,dz=c.s-p.s,far=Math.hypot(dx,dz)
      const to=Math.atan2(dx,dz),home=c.id==='grok'?Math.atan2(FIRE.x-c.x,c.s-FIRE.s):0
      // Whole body first, then the head finishes the look.
      const follow=ease(70,24,far),away=wrap(to-home),body=clamp(away*c.turn,-1.25,1.25)*follow
      holder.rotation.y=home+body
      const glance=clamp(away-body,-.72,.72)*follow
      f.head.quaternion.multiply(head.setFromAxisAngle(UP,glance))
      root.position.set(0,0,0);root.scale.setScalar(c.scale);root.rotation.set(0,0,0)
      let lift=0
      if(c.id==='hakimi'){
        // Crouch, spring, hang, soak up the landing.
        const beat=(t*1.08+.2)%1,air01=clamp((beat-.26)/.50),up=beat>.26&&beat<.76
        lift=up?4*air01*(1-air01):0
        const coil=beat<.26?Math.sin(beat/.26*Math.PI):beat>.76?Math.sin((beat-.76)/.24*Math.PI)*.8:0
        const stretch=up?.075*(1-2*Math.abs(air01-.35)):0
        root.position.y=.30*lift
        root.scale.set(c.scale*(1+.075*coil-.5*stretch),c.scale*(1-.105*coil+stretch),c.scale*(1+.075*coil-.5*stretch))
        const flap=Math.sin(t*17)*.20
        left.aim(1.0,.18+.42*lift+flap,.72,.82,1.3);right.aim(-1.0,.18+.42*lift-flap,.72,.82,1.3)
        root.rotation.z=.055*Math.sin(t*Math.PI*1.08)
      }else if(c.id==='xiaoke'){
        const cycle=(t*.16+.35)%1,sip=ease(.50,.60,cycle)*(1-ease(.76,.86,cycle))
        const sway=Math.sin(t*2.1)
        root.rotation.z=.028*sway*(1-sip);root.position.y=.006*Math.abs(sway)
        left.aim(.03,-.16+.50*sip,1);right.aim(-.03,-.16+.50*sip,1)
        bowl.position.set(0,-.075+.066*sip,.232-.012*sip);bowl.rotation.set(-.42*sip,0,-.03*sway*(1-sip))
        f.head.rotateX(.05-.10*sip)
        f.spine.rotateX(-.04*sip)
      }else if(c.id==='bailong'){
        const wave=Math.sin(t*7.4),sway=Math.sin(t*3.7)
        right.aim(-.98+.20*wave,.55+.46*wave,.62,1,1.45);left.aim(.75,-.30+.16*sway,.60,1,1.2)
        root.rotation.z=.05*sway;f.chest.rotateY(-.10*wave)
        root.position.y=.022*Math.abs(sway);f.head.rotateZ(.06*sway)
      }else{
        // Palms to the fire, a slow rub, then one arm up for the skier.
        const greet=ease(34,17,far)*ease(-9,-1,dz),rub=Math.sin(t*5.1)*.06*(1-greet)
        left.aim(.16+.10*rub,.16+rub,1);right.aim(-.16,.16-rub,1)
        left.aim(1.0,.62+.45*Math.sin(t*7.9),.55,greet,1.35)
        f.spine.rotateX(.075*(1-greet));root.rotation.z=.022*Math.sin(t*1.9)
        root.position.y=.010*Math.abs(Math.sin(t*2.55))
      }
      const u=(f.mark.material as T.ShaderMaterial).uniforms;u.lift.value=lift;f.mark.scale.setScalar((1.25+.16*lift)*grown)
      holder.updateMatrixWorld(true)
      // Visible breath: one cloud every three seconds, carried by the breeze.
      f.head.getWorldPosition(mouth);all.worldToLocal(mouth)
      const yaw=holder.rotation.y+glance,fx=Math.sin(yaw),fz=Math.cos(yaw),reach=.37*c.scale
      for(let i=0;i<8;i++){
        const q=((t+f.i*.77)/2.9+i*.021)%1,a=q/.42
        if(a>=1){puff(0,-99,0,0,0,0);continue}
        const go=reach+.42*Math.sqrt(a)+i*.012
        puff(mouth.x+fx*go+.16*a*a,mouth.y-.012*c.scale+.17*a*a,mouth.z+fz*go,.05+.24*a,.15*Math.sin(Math.min(1,a*7)*Math.PI*.5)*(1-a)**1.6,f.i*.31+i*.13)
      }
    }
    const keeper=people.some(f=>f.c.id==='xiaoke')
    bowl.getWorldPosition(mouth);all.worldToLocal(mouth)
    for(let i=0;keeper&&i<20;i++){
      const a=(t*.42+i*.05)%1
      puff(mouth.x+.05*Math.sin(i*2.4+t)*a+.12*a*a,mouth.y+.14+.52*a,mouth.z+.05*Math.cos(i*1.7+t*.8)*a,.07+.22*a,.17*Math.sin(Math.PI*Math.min(1,a*4)*.5)*(1-a)**1.4,i*.173)
    }
    while(v<air.n)puff(0,-99,0,0,0,0)
    air.g.attributes.position.needsUpdate=air.g.attributes.look.needsUpdate=true
  }
  return {update,add,group:all,people}
}
