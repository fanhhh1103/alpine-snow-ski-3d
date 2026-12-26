import * as T from 'three'
import type {Materials} from './gi/assets'
import crag from './shaders/granite.frag?raw'
import atmosphere from './shaders/sky.frag?raw'
import cloud from './shaders/cloud.frag?raw'
import {mark} from './gpu'

export const sunlight=new T.Vector3(-.47,.105,-.877).normalize()
const lens=`
  uniform mat4 uLens,uPose;
  varying vec3 viewRay;
  varying vec2 st;
  void main(){
    st=uv;
    viewRay=mat3(uPose)*(uLens*vec4(position.xy,1.,1.)).xyz;
    gl_Position=vec4(position.xy,1.,1.);
  }`
export function alpine(camera:T.PerspectiveCamera) {
  const volume=new T.Data3DTexture(),puffs=new T.Data3DTexture()
  const worker=new Worker(new URL('./range.worker.ts',import.meta.url),{type:'module'})
  const range=new T.BufferGeometry()
  const ready=new Promise<void>((resolve,reject)=>{
    worker.onerror=e=>{worker.terminate();reject(Error('山脊生成失败，'+e.message))}
    worker.onmessage=({data})=>{
      if(data.pos) {
        range.setAttribute('position',new T.BufferAttribute(data.pos,3))
        range.setAttribute('ao',new T.BufferAttribute(data.shade,2))
        range.setIndex(new T.BufferAttribute(data.indices,1))
        range.computeVertexNormals()
      } else {
        const size=data.size
        volume.image={width:size,height:size,depth:size,data:data.volume}
        volume.format=T.RGBAFormat
        volume.minFilter=volume.magFilter=T.LinearFilter
        volume.wrapS=volume.wrapT=volume.wrapR=T.RepeatWrapping
        volume.needsUpdate=true
        const n=data.billowSize
        puffs.image={width:n,height:n,depth:n,data:data.billow}
        puffs.format=T.RGFormat
        puffs.minFilter=puffs.magFilter=T.LinearFilter
        puffs.wrapS=puffs.wrapT=puffs.wrapR=T.RepeatWrapping
        puffs.needsUpdate=true
        worker.terminate()
        resolve()
      }
    }
  })
  // The long-range field is static. Pre-integrate rock, snow and distance from
  // a real 3D mesh in six directions once. Neither room submits its triangles.
  const cloudLayer=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
  const rangeMap=new T.WebGLCubeRenderTarget(2048,{minFilter:T.LinearFilter,generateMipmaps:false})
  const viewport={value:new T.Vector2()}
  const u={ceiling:{value:-.735},skyNoise:{value:volume},billow:{value:puffs},rockMap:{value:rangeMap.texture},cloud:{value:cloudLayer.texture},
    sun:{value:sunlight},uPose:{value:camera.matrixWorld},uLens:{value:camera.projectionMatrixInverse},
    showRange:{value:1},haze:{value:1},drift:{value:new T.Vector3()},clock:{value:0}}
  function background(fragmentShader:string) {
    const mesh=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
      uniforms:u,vertexShader:lens,fragmentShader,depthWrite:false,depthTest:false
    }))
    mesh.frustumCulled=false
    mesh.renderOrder=-50
    return mesh
  }
  const sky=background(atmosphere),fog=background(cloud)
  sky.renderOrder=48
  sky.material.depthTest=true
  const flat=new T.Camera()
  async function bake(renderer:T.WebGLRenderer,maps:Materials) {
    await ready
    const mat=new T.ShaderMaterial({
      vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec2 ao;
      varying vec3 face,pos;
      varying vec2 occlusion;
      void main(){
        face=normal;pos=position;occlusion=ao;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:crag,side:T.DoubleSide,
      uniforms:{sun:u.sun,cliff:{value:maps.granite},snow:{value:maps.powder}}
    })
    const mesh=new T.Mesh(range,mat)
    const cam=new T.CubeCamera(3,6000,rangeMap)
    const scene=new T.Scene()
    scene.add(mesh)
    renderer.setClearColor(0x000000,0)
    await renderer.compileAsync(scene,cam.children[0] as T.Camera)
    cam.update(renderer,scene)
    range.dispose()
    mat.dispose()
  }
  function render(renderer:T.WebGLRenderer){
    camera.updateMatrixWorld()
    mark(renderer.getContext(),'clouds')
    renderer.setRenderTarget(cloudLayer)
    renderer.render(fog,flat)
    renderer.setRenderTarget(null)
  }
  function resize(w:number,h:number){
    viewport.value.set(w,h)
    cloudLayer.setSize(Math.ceil(w*.35),Math.ceil(h*.35))
  }
  const aerial={cloudTex:u.cloud,airSize:viewport,hazeSnow:u.haze,mountains:u.rockMap,
    driftAir:u.drift,cliffsAir:u.showRange}
  // Absolute position of the floating origin, shared by every world-lit shader.
  const anchor={value:new T.Vector3()}
  return {sky,u,ready,bake,render,resize,aerial,anchor}
}
