import * as T from 'three'
import {sunlight,type alpine} from './alpine'
import {corridorTexture,SLIDE,slideBase,type Avalanche} from './avalanche'
import {LAMPS,lampUniforms} from './lamps'
import march from './shaders/air.frag?raw'
import soften from './shaders/soften.frag?raw'
import radial from './shaders/rays.frag?raw'
import {mark} from './gpu'
import reach from './shaders/depth.glsl?raw'

const vertexShader='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}'
export function atmosphereVolume(renderer:T.WebGLRenderer,camera:T.PerspectiveCamera,env:ReturnType<typeof alpine>){
  const type=renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType
  const make=()=>new T.WebGLRenderTarget(1,1,{type,depthBuffer:false})
  const raw=make(),mist=make(),mask=make(),blurA=make(),blurB=make()
  const corridor=corridorTexture()
  const uniforms={
    depth:{value:null as T.Texture|null},source:{value:null as T.Texture|null},corridor:{value:corridor},
    billow:env.u.billow,skyNoise:env.u.skyNoise,shadowMap:{value:null as T.Texture|null},
    shadowMatrix:{value:new T.Matrix4()},uLens:env.u.uLens,uPose:env.u.uPose,sun:{value:sunlight},
    eye:{value:new T.Vector3()},origin:{value:new T.Vector3()},slide:{value:new T.Vector4()},
    line:{value:new T.Vector2(slideBase(SLIDE.from),(slideBase(SLIDE.to)-slideBase(SLIDE.from))/(SLIDE.to-SLIDE.from))},
    farLog:{value:Math.log2(camera.far+1)},clock:{value:0},shafts:{value:1},cave:{value:0},dusk:{value:0},
    lamps:lampUniforms.lampAt,glow:lampUniforms.lampGlow,lampCount:lampUniforms.lampCount,
    wells:{value:[new T.Vector4(),new T.Vector4(),new T.Vector4()]},
    sunAt:{value:new T.Vector2()},stage:{value:0}
  }
  const pass=(fragmentShader:string)=>new T.ShaderMaterial({uniforms,vertexShader,fragmentShader:fragmentShader.replace('#include <reach>',reach),depthTest:false,depthWrite:false,defines:{LAMPS}})
  const cloud=pass(march),smooth=pass(soften),shaft=pass(radial)
  const plane=new T.Mesh(new T.PlaneGeometry(2,2),cloud),lens=new T.Camera()
  plane.frustumCulled=false
  const state={rays:0,on:true,skip:false}
  function draw(mat:T.ShaderMaterial,to:T.WebGLRenderTarget){
    plane.material=mat;renderer.setRenderTarget(to);renderer.render(plane,lens)
  }
  function size(w:number,h:number){
    // The cloud is soft. 1080p marches 672 x 378 texels, 4K stills keep pace.
    const k=w>2600?.5:.35
    for(const t of [raw,mist])t.setSize(Math.ceil(w*k),Math.ceil(h*k))
    for(const t of [mask,blurA,blurB])t.setSize(Math.ceil(w*.25),Math.ceil(h*.25))
  }
  const gl=renderer.getContext()
  const ndc=new T.Vector3(),facing=new T.Vector3()
  function render(hdr:T.WebGLRenderTarget,sun:T.DirectionalLight,slide:Avalanche,scene:{origin:T.Vector3,clock:number,indoor:boolean}){
    uniforms.depth.value=hdr.depthTexture
    uniforms.eye.value.copy(camera.position);uniforms.origin.value.copy(scene.origin)
    uniforms.clock.value=scene.clock
    uniforms.slide.value.set(slide.front,scene.indoor||!slide.active?0:slide.intensity,slide.fall,slide.length)
    uniforms.shadowMap.value=sun.shadow.map?.texture??null
    // three has already folded the light camera and the 0..1 bias together.
    uniforms.shadowMatrix.value.copy(sun.shadow.matrix)
    uniforms.shafts.value=scene.indoor||!sun.shadow.map?0:1
    mark(gl,'air')
    draw(cloud,raw)
    mark(gl,'soften')
    uniforms.source.value=raw.texture
    draw(smooth,mist)
    mark(gl,'rays')
    camera.getWorldDirection(facing)
    const ahead=facing.dot(sunlight)
    state.rays=0
    if(ahead>.12&&!scene.indoor&&!state.skip){
      ndc.copy(camera.position).addScaledVector(sunlight,900).project(camera)
      uniforms.sunAt.value.set(ndc.x*.5+.5,ndc.y*.5+.5)
      const off=Math.max(0,Math.abs(ndc.x)-1,Math.abs(ndc.y)-1)
      state.rays=Math.max(0,1-off*1.6)*Math.min(1,(ahead-.12)*4)
      if(state.rays>.01){
        uniforms.source.value=hdr.texture;uniforms.stage.value=0;draw(shaft,mask)
        uniforms.source.value=mask.texture;uniforms.stage.value=2;draw(shaft,blurA)
        uniforms.source.value=blurA.texture;uniforms.stage.value=1;draw(shaft,blurB)
      }
    }
    renderer.setRenderTarget(null)
  }
  return {uniforms,corridor,render,size,state,mist,rays:blurB}
}
