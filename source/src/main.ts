import * as T from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { attachDimillianProbe,type DimillianPose,type DimillianViewSpec } from '../dimillian-studio/probe/dimillian-probe'
import type {Loader} from './load'
import {alpine,sunlight} from './engine/alpine'
import {loadLodge} from './engine/gi/assets'
import {turbulenceTexture} from './engine/gi/fire'
import {cabin} from './engine/hut'
import {comfort} from './engine/comfort'
import {snowField} from './engine/snow'
import {woodlands} from './engine/forest'
import {equipment} from './engine/kit'
import {powder} from './engine/spray'
import {SnowSound} from './engine/audio'
import {clipFile,following,opening,type Clip,type Takes} from './engine/field'
import {breathe,later} from './engine/later'
import {film} from './engine/film'
import {resort} from './engine/resort'
import {raceDisplay} from './engine/race'
import {BRIDGE,stageName,type Line} from './engine/course'
import {Trail} from './engine/grooves'
import {Avalanche,rubble} from './engine/avalanche'
import {atmosphereVolume} from './engine/air'
import {sealLamps,selectLamps} from './engine/lamps'
import {bounce,type Cut} from './engine/bounce'
import {companions,cast,friendFile} from './engine/friends'
import {wells} from './engine/resort/valley'
import {LENGTH,LIP,END_DOOR,START_DOOR,STEP,Skier,center,clamp,damp,ease,elevation,grade,originAt,surface,idle,localPoint,bankGrade,type Input} from './engine/slope'

const views:DimillianViewSpec[]=[
  ['summit',0],['summit_drop',69],['slalom',32],['underfoot',530],['forest',1444],
  ['canyon',870],['fork',1450],['ice_arch',1587],['ice_exit',1788],
  ['bridge',1685],['bridge_air',BRIDGE+29],['snowpark',2128],['rail',2643],
  ['park_air',2324],['village',3320],['finish',3887],
  ['jump',LIP-15],['airborne',LIP+16],['approach',3966],['soup_cabin',LENGTH],
  ['station',14],['avalanche',935],['ice_cave',1694],['alpine_village',3716],['plaza',3943]
].map(([name,s])=>{
  const station=Number(s), x=center(station),label=String(name)
  return {
    name:label,room:label,
    pose:{x,y:surface(station,x)+1.22,z:-station,yaw:0,pitch:-.2},
    compareBounce:label==='soup_cabin'||label==='summit',
    compareToggles:label==='underfoot'?['sdfGrooves']:label==='summit_drop'?['sdfCliffs']:[]
  }
})
const thresholds=[START_DOOR,END_DOOR].map((s,i)=>({
  name:i?'soup_door':'summit_door',
  pos:[0,elevation(s)+1.25,-s] as [number,number,number],
  normal:[0,0,-1] as [number,number,number],pitch:-.1,maxDiffExclusive:46
}))

export async function start(loader:Loader) {
  const byId=(id:string)=>document.getElementById(id)!
  const canvas=byId('snow') as HTMLCanvasElement
  const hud=raceDisplay(),go=byId('go'),touch=byId('touch')
  async function stage(n:number,msg:string) {
    loader.signal.throwIfAborted()
    loader.step(n,msg)
    await loader.paint()
  }
  await stage(9,'正在铺开山谷…')
  const renderer=new T.WebGLRenderer({canvas,powerPreference:'high-performance',antialias:false})
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.debug.onShaderError=(gl,program,v,f)=>{
    console.error(gl.getProgramInfoLog(program),gl.getShaderInfoLog(v),gl.getShaderInfoLog(f))
    throw new Error('雪景绘制失败，请更新浏览器或开启硬件加速。')
  }
  const scene=new T.Scene(),world=new T.Group()
  // A 16 cm near plane keeps snow triangles crossing the eye plane out of the lens.
  const camera=new T.PerspectiveCamera(70,1,.16,3400)
  camera.rotation.order='YXZ'
  camera.layers.enable(1)
  const post=film(renderer)
  const env=alpine(camera)
  const veil3d=atmosphereVolume(renderer,camera,env)
  const slide=new Avalanche()
  const fog=new T.FogExp2(0x98b4e0,.00521)
  const sun=new T.DirectionalLight(0xffc48c,6.62)
  sun.castShadow=true
  sun.shadow.mapSize.set(1536,1536)
  Object.assign(sun.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:3,far:270})
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.bias=-.00016;sun.shadow.normalBias=.035
  const skyLight=new T.HemisphereLight(0x96bdff,0x796985,1.17)
  const torch=new T.SpotLight(0xfff4da,0,52,.56,.74,1.4)
  scene.add(env.sky,world,skyLight,sun,sun.target,torch,torch.target)
  for(const light of [sun,skyLight,torch])light.layers.enable(1)
  loader.signal.addEventListener('abort',()=>{if(!ready)renderer.dispose()},{once:true})
  let ready=false
  await stage(14,'正在迎接大肥鱼…')
  let bytes=0
  const name='assets/dafeiyu_chibi_rigged.glb'
  const file=await loader.bytes(import.meta.env.BASE_URL+name,n=>{
    bytes+=n
    loader.step(14+Math.min(13,13*bytes/3463756),'正在迎接大肥鱼…',(bytes/1048576).toFixed(2)+' MB')
  })
  await stage(27.5,'正在整理雪具…')
  // Pictures go to the graphics card one frame apart, never all at first sight.
  async function unpack(bytes:ArrayBuffer){
    const model=await new GLTFLoader().parseAsync(bytes,''),maps:T.Texture[]=[]
    model.scene.traverse(o=>{if(o instanceof T.Mesh){const m=o.material as T.MeshStandardMaterial;maps.push(...[m.map,m.normalMap].filter(t=>!!t))}})
    for(const map of maps){await breathe();renderer.initTexture(map)}
    await breathe()
    return model
  }
  const gltf=await unpack(file)
  const [{summit,soup,maps},takes]=await Promise.all([loadLodge(loader),
    Promise.all(opening.map(async c=>[c,await loader.bytes(import.meta.env.BASE_URL+clipFile(c),()=>loader.touch())] as const))
      .then(list=>Object.fromEntries(list) as Partial<Takes>)])
  await stage(50,'正在勾画山脊…')
  await env.bake(renderer,maps)
  const ground=snowField(world,maps.powder,env),trees=woodlands(world,maps,env)
  await stage(51,'正在铺雪…')
  for(const fraction of ground.build()) await stage(51+12*fraction,'正在铺雪…')
  for(const fraction of trees.build()) await stage(63+15*fraction,'冷杉正在披上积雪…')
  const veil=turbulenceTexture()
  const park=resort(world,maps,env,veil)
  for(const n of park.build())await stage(78+n*8,'正在架设缆车和旗门…')
  sealLamps()
  const blocks=rubble(world,maps,veil3d.corridor)
  let chairX=0
  await stage(87,'正在点燃山顶的炉火…')
  const top=cabin(false,summit,maps,veil)
  await stage(89,'正在煮一锅热汤…')
  const bottom=cabin(true,soup,maps,veil)
  world.add(top.room,bottom.room)
  const cosy=[comfort(top.room,false,env),comfort(bottom.room,true,env)]
  const gear=equipment(world,gltf,bottom.room,bottom.uniforms,maps,env)
  const friends=companions(world,env)
  veil3d.uniforms.wells.value.forEach((w,i)=>w.set(wells[i].x,-wells[i].s,wells[i].r,surface(wells[i].s,wells[i].x)))
  const dust=powder(world,env)
  const trail=new Trail()
  let player=new Skier()
  let sound:SnowSound|undefined
  let fixed:number|null=null,bias=0,freeze=false,photo=false,third=false
  let lookX=0,lookY=0,drag=false,lastX=0,lastY=0,bankCam=0,air=0
  let clock=0,fraction=0,renderCpuMs=0,origin=originAt(0)
  let custom:DimillianPose|undefined,preset='',needsReset=false
  let shadowTick=false,shadowOrigin=NaN,needsShadow=true
  const keys=new Set<string>()
  const flags:Record<string,boolean>={bouncedLight:true,flashlight:false,sdfGrooves:true,sdfCliffs:true,
    grain:true,haze:true,reflections:true,cameraMotion:true,aa:true,nativeResolution:false}
  function resize() {
    const pixel=flags.nativeResolution?devicePixelRatio:Math.min(devicePixelRatio,1.5,Math.sqrt(2073600/(innerWidth*innerHeight)))
    const w=photo?3840:Math.max(1,Math.round(innerWidth*pixel)),h=photo?2160:Math.max(1,Math.round(innerHeight*pixel))
    renderer.setSize(w,h,false)
    camera.aspect=w/h
    camera.updateProjectionMatrix()
    dust.height.value=h
    post.size(w,h)
    env.resize(w,h)
    veil3d.size(w,h)
  }
  resize()
  function updateUI() {
    hud.draw(player,freeze||photo||!!custom,sound?.ctx.state==='running')
  }
  const forward=new T.Vector3()
  const sunOffset=sunlight.clone().multiplyScalar(138)
  const focus=new T.Vector3()
  // Stabilize the shadow grid in world space even when the local origin changes.
  const lightZ=sunOffset.clone().normalize()
  const lightX=new T.Vector3().crossVectors(new T.Vector3(0,1,0),lightZ).normalize()
  const lightY=new T.Vector3().crossVectors(lightZ,lightX)
  const texel=(sun.shadow.camera.right-sun.shadow.camera.left)/sun.shadow.mapSize.x
  function draw() {
    const started=performance.now()
    const p=player, s=p.s, v=clamp(p.speed/30)
    const activeThird=third&&s<3979
    const fast=ease(25,39,p.speed)
    const close=p.mix.indoor
    origin=originAt(s)
    world.position.set(-origin.x,-origin.y,-origin.z)
    ground.origin.value.set(origin.x,origin.y,origin.z)
    env.anchor.value.set(origin.x,origin.y,origin.z)
    const indoors=s>3996.7||s<2.1
    top.room.visible=s<180
    bottom.room.visible=s>3814
    const house=s>2000?bottom:top
    house.update(clock,flags.bouncedLight,world.position,flags.reflections,flags.flashlight,Math.min(s,LENGTH-s))
    for(const [i,c] of cosy.entries())c.update(clock,Math.abs(s-(i?4000:0)),canvas.height)
    const angle=gear.update(p,activeThird,clock)
    const motion=flags.cameraMotion?1:0
    const bob=motion*(.008*Math.sin(clock*11)*v-.126*p.impact)
    const backView=keys.has('KeyC')||preset==='underfoot'
    const trickFocus=activeThird?Math.sin(p.trickPhase*Math.PI)**2:0
    const eye=activeThird?2.34-1.16*trickFocus:1.17-v*.119+.42*ease(3993,4000,s)-motion*Math.abs(bankCam)*.132
    const behind=activeThird?3.77-1.38*trickFocus:.195+.85*ease(3993,4000,s)
    const pos=localPoint(s,p.x,p.y,origin)
    const forwardX=-Math.sin(p.yaw),forwardZ=-Math.cos(p.yaw)
    const yaw=p.yaw+(backView?Math.PI:0)+lookX
    const forwardPitch=-.189+angle*.32+air*(-.085-angle*.32)+.032*fast
    const pitch=backView?-.54:activeThird?-.207+.38*angle+.036*trickFocus:
      forwardPitch*(1-close)-.108*close+.046*ease(3994,4000,s)
    const roll=motion*(-bankCam*(activeThird?.193:.333)+.052*Math.sin(clock*4.2)*air+
      clamp(Math.atan(bankGrade(s,p.x)),-.61,.61)*.17*(1-air))
    camera.position.set(pos.x-forwardX*behind+bankCam*.103*motion,
      pos.y+eye+bob-(activeThird?Math.sin(angle)*behind:0),
      pos.z-forwardZ*behind)
    // At walking speed turn toward the hearth and settle at the serving end.
    const settle=ease(3996.8,4000,s)
    camera.position.x+=.768*settle
    camera.position.y+=.074*settle
    camera.position.z+=.175*settle
    camera.rotation.set(clamp(pitch+lookY+.015*settle,-1.48,1.39),yaw+.248*settle,roll,'YXZ')
    camera.fov=(activeThird?65-8*trickFocus:69)+v*11+air*1.9-close*2-5*settle+fast*6.6*motion
    if(custom) {
      camera.position.set(custom.x-origin.x,custom.y-origin.y,custom.z-origin.z)
      camera.rotation.set(custom.pitch,custom.yaw,custom.roll??0,'YXZ')
      camera.fov=custom.fov??69
    }
    // A long, heavy tremor through the snowpack. Amplitude stays under two
    // centimetres and a fifth of a degree, even beside the head.
    if(slide.near>.01&&!custom&&motion){
      const k=slide.near*slide.near
      camera.position.y+=k*(.0115*Math.sin(clock*23.7)+.0085*Math.sin(clock*37.1+1.2))
      camera.position.x+=k*.0075*Math.sin(clock*29.3+.4)
      camera.rotation.z+=k*(.0021*Math.sin(clock*17.9)+.0011*Math.sin(clock*41.3))
    }
    camera.updateProjectionMatrix()
    env.u.showRange.value=+flags.sdfCliffs
    env.u.haze.value=+flags.haze
    env.u.clock.value=clock
    env.u.drift.value.set(s*.000013-p.x*.000347,.012*Math.sin(s*.0013),.0011*Math.sin(s*.017))
    scene.fog=flags.haze?fog:null
    skyLight.intensity=flags.bouncedLight||indoors?1.18:.42
    ground.sheen.value=+flags.reflections
    camera.getWorldDirection(forward)
    const rear=activeThird||backView||forward.z>-.62
    const entering=s>3984&&!rear
    ground.update(s,trail,flags.sdfGrooves,needsReset,indoors||entering,camera,rear,p.x,p.line)
    needsReset=false
    trees.update(s,entering)
    chairX=park.update(p,clock,rear,indoors||entering,canvas.height)
    friends.update(p,clock,indoors,canvas.height)
    veil3d.uniforms.cave.value=p.echo
    env.u.ceiling.value=s>3910?-.392:-.735
    focus.copy(camera.position).addScaledVector(forward,18*(1-close))
    focus.sub(world.position)
    for(const axis of [lightX,lightY,lightZ]) {
      const d=focus.dot(axis)
      focus.addScaledVector(axis,Math.round(d/texel)*texel-d)
    }
    focus.add(world.position)
    sun.target.position.copy(focus)
    sun.position.copy(focus).add(sunOffset)
    torch.position.copy(camera.position)
    torch.target.position.copy(camera.position).add(forward)
    torch.intensity=flags.flashlight?47:0
    post.uniforms.ev.value=(fixed??0)+bias
    post.uniforms.aa.value=+flags.aa
    post.uniforms.time.value=clock
    post.uniforms.rush.value=motion*fast*(photo?0:1)
    post.uniforms.grain.value=+(flags.grain&&!freeze&&!photo)
    renderer.info.reset()
    const key=indoors&&!p.running&&!drag&&!freeze&&!photo&&!custom?
      [s,lookX,lookY,yaw,pitch,third,flags.sdfCliffs,flags.bouncedLight,flags.haze,flags.reflections,flags.flashlight].join('|'):''
    selectLamps(s,clock,indoors)
    blocks.mesh.visible=slide.active&&!indoors
    blocks.uniforms.clock.value=clock
    // Nothing solid ever comes within six metres of the line being skied.
    blocks.uniforms.keep.value=Math.max(9.5,p.offset+6.5)
    blocks.uniforms.slide.value.set(slide.front,slide.intensity,slide.fall,slide.length)
    if(!post.canReuse(key))env.render(renderer)
    const breathe=flags.haze&&!indoors&&!key&&veil3d.state.on
    post.uniforms.mist.value=veil3d.mist.texture;post.uniforms.rays.value=veil3d.rays.texture
    post.uniforms.farLog.value=veil3d.uniforms.farLog.value
    // Sun shadows refresh every second frame. Receivers keep the matrix of the
    // map they sample, so nothing swims; a new floating origin forces a refresh.
    const moved=shadowOrigin!==origin.z
    const shade=!sun.shadow.map||!indoors&&(freeze||photo||moved||needsShadow||(shadowTick=!shadowTick))
    if(shade){shadowOrigin=origin.z;needsShadow=false}
    post.render(scene,camera,freeze||photo,shade,key,breathe?hdr=>{
      veil3d.render(hdr,sun,slide,{origin:env.anchor.value,clock,indoor:indoors})
      post.uniforms.rayPower.value=veil3d.state.rays
    }:undefined)
    renderCpuMs=performance.now()-started
    updateUI()
  }
  function sample() {
    const p=player
    ground.grid.sample(p.s,p.x)
    trail.stamp(p.s,p.x,p.bank,.59+.31*clamp(p.speed/22)+.1*Math.abs(p.bank)+p.impact*.38,p.grounded&&!p.grinding)
  }
  function rehearse(view:string,s:number,each:(p:Skier)=>void){
    const branch:Line=view.startsWith('bridge')?'bridge':view.startsWith('ice')?'ice':'open'
    const p=new Skier(Math.max(0,s-57),20,branch)
    while(p.s<s) {
      const left=s-p.s
      const steer=view==='underfoot'?.92*Math.sin(left*.37+.86):view==='forest'?.29:view==='canyon'&&left<25?.98:0
      const tuck=['airborne','jump','summit_drop','canyon','park_air'].includes(view)
      p.step({...idle,steer,tuck})
      each(p)
    }
    return p
  }
  function place(pose:DimillianPose,view?:string) {
    keys.clear();jump=spin=false;trail.clear();ground.grid.clear();dust.reset()
    bankCam=lookX=lookY=air=clock=fraction=0
    third=drag=false
    preset=view??''
    custom=view?undefined:pose
    const s=clamp(-pose.z,0,LENGTH)
    if(view&&s>10&&s<LENGTH) {
      // Rehearse the same physics leading up to each shot. No separate
      // photographic path, fake airborne flag or pre-painted ski tracks.
      const p=rehearse(view,s,q=>{
        player=q
        slide.step(q,STEP)
        sample()
        dust.tick(q,STEP)
      })
      player=p
      bankCam=p.bank
      air=+!p.grounded
      clock=p.elapsed
    } else {
      player=new Skier(s)
      if(!view) {
        player.x=pose.x;player.offset=pose.x-center(s)
        player.y=surface(s,pose.x)
      }
    }
    slide.seed(player)
    needsReset=needsShadow=true
    sound?.contact(player)
    sound?.update(player,slide)
  }
  function readPose() {
    return {
      x:camera.position.x+origin.x,y:camera.position.y+origin.y,z:camera.position.z+origin.z,
      yaw:camera.rotation.y,pitch:camera.rotation.x,roll:camera.rotation.z,fov:camera.fov
    }
  }
  function region() {
    const s=player.s
    return s<START_DOOR?'山顶木屋':s>=END_DOOR?'热汤屋':player.grinding?'磨杆':!player.grounded?'腾空':stageName(s,player.line)
  }
  function unlock() {
    if(!sound) {sound=new SnowSound(takes);sound.contact(player);sound.update(player,slide)}
    if(sound.ctx.state==='suspended') void sound.ctx.resume()
    return sound
  }
  // The four companions and the sounds of the lower mountain come down while
  // the skier rides. Even at full speed the plaza is a minute and a half away.
  let arrived!:()=>void,trip:Promise<void>|undefined
  const settled=new Promise<void>(done=>{arrived=done})
  const follow=(touch?:()=>void)=>trip??=(async()=>{
    const base=import.meta.env.BASE_URL
    const listen=async(c:Clip)=>{
      takes[c]=await later(base+clipFile(c),b=>b,touch)
      void sound?.field.add(c,takes[c],1.2)
    }
    // In riding order: the avalanche first, then the village.
    await Promise.all(following.slice(0,2).map(listen))
    await Promise.all(following.slice(2).map(listen))
    for(const {id} of cast){
      friends.add(id,await later(base+friendFile(id),unpack,touch))
    }
    arrived()
  })()
  await stage(92,'正在准备光影…')
  await renderer.compileAsync(scene,camera)
  await stage(95,'正在展开第一眼雪景…')
  let jump=false,spin=false
  const probe=attachDimillianProbe({views,thresholds,hooks:{
    applyPose:(pose,_fov,view)=>place(pose,view),
    readPose:()=>({room:region(),pose:readPose()}),readCamera:readPose,
    renderNow:draw,
    onToggle(key,value) {
      flags[key]=value
      if(key==='nativeResolution') resize()
    },
    onFixedExposure:ev=>{fixed=ev},onExposureBias:b=>{bias=b},
    onDeterministic:value=>{freeze=value;keys.clear();fraction=0},
    readRendererStats() {
      const {render,memory}=renderer.info
      return {
        line:player.line,stage:stageName(player.s,player.line),gateCount:player.passed,combo:player.combo,bestCombo:player.bestCombo,
        gateScore:player.gateScore,score:player.score,trickScore:player.trickScore,tricks:player.tricks,
        trick:player.trick,trickPhase:player.trickPhase,rail:player.rail,grindM:player.grindM,
        railEntries:player.railEntries,ice:player.echo,audioIceGain:sound?.echoGain??null,audioGrindGain:sound?.grindGain??null,
        flagSounds:sound?.flagSounds??0,grindSounds:sound?.grindSounds??0,echoSounds:sound?.echoSounds??0,
        cheers:sound?.field.cheers??0,avalanche:slide.near,avalancheFront:slide.front,
        netHits:player.netHits,topSpeed:player.peak,longestAirMs:player.bestAir,flight:player.flight,offset:player.offset,
        companions:friends.people.length,recordings:Object.keys(takes).length,
        chairX,wallAngle:Math.atan(bankGrade(player.s,player.x))*180/Math.PI,
        heightAboveSnow:player.y-surface(player.s,player.x),elapsed:player.elapsed,
        renderWidth:canvas.width,renderHeight:canvas.height,dpr:canvas.width/innerWidth,
        drawCalls:render.calls,triangles:render.triangles,geometries:memory.geometries,textures:memory.textures,
        staticReused:post.cache.reused,staticTriangles:post.cache.reused?post.cache.staticTris:0,
        workerQueue:0,workerDiscards:0,footstepCount:0,grounded:player.grounded,
        speedKmh:player.speed*3.6,airborneMs:player.airborneMs,...player.mix,
        audioFrictionGain:sound?.gain??null,landings:player.landings,
        audioTime:sound?.ctx.currentTime??0,thirdPerson:third&&player.s<3979,distanceM:player.s,bank:player.bank,
        trackSegments:trail.count,trackBreaks:trail.breaks,originM:-origin.z,renderCpuMs
      }
    },
    getCanvas:()=>canvas,getAudioStream:()=>unlock().capture!.stream,
    photoSize:value=>{photo=value;resize()},isReady:()=>ready
  }})
  function begin() {
    if(freeze)return
    unlock()
    if(player.finished) place(views[0].pose,'summit')
    player.start()
    custom=undefined;preset=''
    updateUI()
  }
  const playKeys=['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space']
  function down(code:string) {
    if(freeze)return
    if(code==='KeyR') {
      place(views[0].pose,'summit');jump=false;draw();return
    }
    if(code==='KeyV'){unlock();third=!third;return}
    if(code==='KeyE'){unlock();spin=true;return}
    if(playKeys.includes(code)) {
      if(player.finished)return
      begin()
      if(code==='Space') jump=true
    }
    keys.add(code)
  }
  window.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return
    if(e.target instanceof HTMLElement&&e.target.closest('input,select,textarea,[contenteditable]'))return
    if(playKeys.includes(e.code))e.preventDefault()
    down(e.code)
  })
  window.addEventListener('keyup',e=>keys.delete(e.code))
  window.addEventListener('blur',()=>{keys.clear();jump=spin=drag=false})
  window.addEventListener('resize',()=>{resize();draw()})
  document.addEventListener('visibilitychange',()=>{
    keys.clear()
    if(sound) {
      if(document.hidden)void sound.ctx.suspend()
      else void sound.ctx.resume()
    }
  })
  byId('activate').addEventListener('click',()=>{byId('activate').blur();unlock()})
  go.addEventListener('click',()=>{go.blur();begin()})
  touch.querySelectorAll('button').forEach(button=>{
    const code=button.dataset.key!
    button.addEventListener('pointerdown',e=>{
      e.preventDefault();button.setPointerCapture(e.pointerId);down(code)
    })
    button.addEventListener('lostpointercapture',()=>keys.delete(code))
  })
  canvas.addEventListener('pointerdown',e=>{
    if(freeze)return
    unlock()
    drag=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove',e=>{
    if(!drag)return
    lookX-=(e.clientX-lastX)*.0052
    lookY=clamp(lookY-(e.clientY-lastY)*.004,-1.2,1.22)
    lastX=e.clientX;lastY=e.clientY
  })
  canvas.addEventListener('lostpointercapture',()=>{drag=false})
  function held():Input{
    const on=(a:string,b:string)=>keys.has(a)||keys.has(b)
    return {steer:+on('KeyD','ArrowRight')- +on('KeyA','ArrowLeft'),
      tuck:on('KeyW','ArrowUp'),brake:on('KeyS','ArrowDown'),jump,spin}
  }
  function simulate(dt:number,input:Input){
    fraction+=dt
    while(fraction>=STEP) {
      const oldContact=player.grounded,oldRail=player.rail
      player.step(input)
      jump=input.jump=spin=input.spin=false
      if(oldRail!==player.rail)sound?.events(player)
      if(oldContact!==player.grounded) sound?.contact(player,player.grounded)
      if(player.running) sample()
      slide.step(player,STEP)
      dust.tick(player,STEP,!oldContact&&player.grounded)
      fraction-=STEP
    }
    sound?.update(player,slide)
    bankCam=damp(bankCam,player.bank,6.4,dt)
    air=damp(air,+!player.grounded,8.3,dt)
    if(!drag&&player.running) {
      lookX=damp(lookX,0,5.6,dt)
      lookY=damp(lookY,0,5.6,dt)
    }
    clock+=dt
  }
  let last=performance.now()
  function frame(t:number) {
    // At the 44 m/s boost cap, a 100 ms catch-up could cross 4.4 m in
    // one displayed frame. Limit recovery to six 120 Hz steps (2.2 m).
    const dt=clamp((t-last)/1000,0,6*STEP);last=t
    if(!freeze&&!document.hidden) {
      simulate(dt,held())
      draw()
    }
    requestAnimationFrame(frame)
  }
  // Two extra hooks for the recorder: course-relative cameras, and stepping the
  // very same simulation one frame at a time while the clock is held.
  Object.assign(probe,{
    course:({s,dx,up,yaw,pitch,fov}:Record<string,number>)=>({x:center(s)+dx,y:elevation(s)+up,z:-s,yaw,pitch,fov}),
    advance:(dt:number,input:Partial<Input>&{chase?:boolean}={})=>{
      custom=undefined;preset='';third=input.chase??third
      if(!player.running&&!player.finished)player.start()
      simulate(dt,{...idle,...input});draw()
      return {s:player.s,x:player.offset,speed:player.speed,grounded:player.grounded,elapsed:player.elapsed}
    },
    wait:(seconds:number)=>{clock+=seconds;draw()},
    settled:()=>settled,
    bounce:(cuts:Cut[])=>settled.then(()=>bounce(cuts,takes,name=>{
      const s=-views.find(v=>v.name===name)!.pose.z,ride=new Avalanche()
      const p=s>10?rehearse(name,s,q=>ride.step(q,STEP)):new Skier(s)
      if(!p.running)p.start()
      ride.seed(p);return {p,slide:ride}
    })),
    lab:{world,veil3d,post,sun,renderer,env,camera}
  })
  draw()
  // A link straight into the village still waits for everyone behind the cover.
  if(player.s>3400){
    await stage(97,'小伙伴正在赶来雪村…')
    await follow(()=>loader.touch())
  }
  await stage(99,'雪道已铺好…')
  ready=true
  requestAnimationFrame(frame)
  return ()=>{void follow()}
}
