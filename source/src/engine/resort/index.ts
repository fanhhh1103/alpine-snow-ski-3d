import * as T from 'three'
import {ease} from '../course'
import {center,halfWidth,rng,surface,type Skier} from '../slope'
import type {Materials} from '../gi/assets'
import {Fittings,v} from './batches'
import {pistes} from './piste'
import {liftSystem} from './lift'
import {glacier} from './valley'
import {hamlets} from './village'
import {summitStation} from './station'
import {plaza} from './plaza'
import type {Env} from './mason'

// Low veils of scoured snow. Every strip hugs the actual fall line; only
// the translucent turbulence travels up and over it.
function spindrift(f:Fittings,time:{value:number}){
  const geometry=new T.PlaneGeometry(1,1,14,2)
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,
    uniforms:{clock:time,map:{value:f.maps.powder}},
    vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float clock;
      varying vec2 drift;varying float phase,fade;
      void main(){
        drift=uv;phase=instanceMatrix[3].z;
        vec3 p=position;
        p.y+=.091*uv.y*sin(13.*uv.x+phase-clock*1.76);
        vec4 view=modelViewMatrix*instanceMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*view;
        fade=smoothstep(2.,7.,-view.z)*(1.-smoothstep(49.,104.,-view.z));
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      uniform sampler2D map;uniform float clock;
      varying vec2 drift;varying float phase,fade;
      void main(){
        #include <logdepthbuf_fragment>
        float u=drift.x-clock*.23+.738*phase;
        float r=texture2D(map,vec2(u*.7,drift.y*.26+phase*.219)).r;
        float w=texture2D(map,vec2(u*.307,drift.y*.111-.021*clock+phase*.155)).g;
        float wave=.27+.135*sin(u*8.+phase)+.07*sin(u*3.-clock);
        float h=drift.y-(w-.55)*.38;
        float plume=exp(-abs(h-wave)*7.)*(.44+2.88*max(0.,r+w-1.07));
        float a=fade*pow(max(0.,sin(drift.x*3.14159)),.68)*smoothstep(0.,.12,drift.y);
        gl_FragColor=vec4(1.82,1.075,.521,.223*plume*a);
      }`
  })
  const veils=f.batch(geometry,material,false,114)
  const rand=rng(388)
  for(let s=25;s<3940;s+=13+rand()*14){
    if(s>1510&&s<1956)continue
    const offset=(rand()-.5)*halfWidth(s)*1.7
    const w=5.1+rand()*7.8
    const a=center(s)+offset-w*.5,b=a+w
    veils.panel(v(a,surface(s,a)+.054,-s),v(b,surface(s,b)+.054,-s),.8+rand()*1.03,0xffffff)
  }
}
function doors(world:T.Group,maps:Materials) {
  const leaves:T.Group[]=[]
  for(const side of [-1,1]){
    const leaf=new T.Group()
    const wood=new T.MeshStandardMaterial({map:maps.walnut,roughness:.83})
    const plank=new T.Mesh(new T.BoxGeometry(2.02,2.712,.104),wood)
    plank.position.set(-side*1.01,1.357,0)
    leaf.add(plank)
    for(let j=0;j<2;j++){
      const metal=new T.Mesh(new T.BoxGeometry(1.93,.151,.052),new T.MeshStandardMaterial({metalness:.73,roughness:.41,color:0x40342a}))
      metal.position.set(-side,.44+1.813*j,.074)
      leaf.add(metal)
    }
    const handle=new T.Mesh(new T.TorusGeometry(.117,.021,8,22),new T.MeshStandardMaterial({metalness:.51,roughness:.38,color:0xd89f48}))
    handle.position.set(-side*1.793,1.27,.112)
    leaf.add(handle)
    leaf.position.set(side*2.031,surface(3996,0),-3996+.113)
    world.add(leaf);leaves.push(leaf)
  }
  return (s:number)=>{
    const open=ease(3974,3993,s)
    for(let i=0;i<2;i++){
      leaves[i].visible=s>3856&&open<1
      leaves[i].rotation.y=(i===0?-1:1)*open*1.813
    }
  }
}

export function resort(world:T.Group,maps:Materials,env:Env,noise:T.Data3DTexture) {
  let terminal:ReturnType<typeof summitStation>|undefined
  const time={value:0}
  const fixtures=new Fittings(world,maps)
  const runs=pistes(fixtures,time),lift=liftSystem(fixtures),valley=glacier(fixtures,time,env)
  const entrance=doors(world,maps)
  const town=plaza(world,maps,env,noise)
  function* build(){
    for(const n of runs.build())yield .30*n
    for(const [i,s] of lift.stations.entries()){
      lift.build(s,i);yield .30+.18*(i+1)/lift.stations.length
    }
    for(const n of valley.build())yield .48+.18*n
    for(const n of hamlets(fixtures))yield .66+.14*n
    for(const n of town.build())yield .80+.12*n
    town.finish()
    spindrift(fixtures,time)
    yield .93
    terminal=summitStation(world,maps,env)
    fixtures.seal()
    yield 1
  }
  function update(p:Skier,t:number,rear:boolean,room:boolean,height:number) {
    town.update(p.s,room,height)
    time.value=t
    fixtures.show(p.s,rear,room)
    runs.update(p)
    valley.update(p.s)
    entrance(p.s)
    const cabin=terminal!.update(p.s,t,room)
    const chair=lift.update(p.s,t)
    return p.s<250?cabin:chair
  }
  return {build,update}
}
