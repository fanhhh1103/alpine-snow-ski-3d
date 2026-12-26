import * as T from 'three'
import {rng} from '../slope'
import frag from '../shaders/vapour.frag?raw'

const vertex=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 rayOrigin,hitPoint;
void main(){
  hitPoint=position;
  rayOrigin=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  #include <logdepthbuf_vertex>
}`
export function turbulenceTexture(){
  const random=rng(4787)
  const data=Uint8Array.from({length:32**3},()=>random()*255)
  const v=new T.Data3DTexture(data,32,32,32)
  v.format=T.RedFormat;v.minFilter=v.magFilter=T.LinearFilter
  v.wrapR=v.wrapS=v.wrapT=T.RepeatWrapping;v.needsUpdate=true
  return v
}
export function firelight(group:T.Group,volume:T.Data3DTexture,time:{value:number},soup:boolean) {
  function gas(steam:boolean,x:number,y:number,z:number,w:number,h:number,d:number){
    const block=new T.Mesh(new T.BoxGeometry(),new T.ShaderMaterial({
      uniforms:{volume:{value:volume},steam:{value:+steam},time},
      vertexShader:vertex,fragmentShader:frag,transparent:true,depthWrite:false
    }))
    block.position.set(x,y,z);block.scale.set(w,h,d)
    group.add(block)
  }
  gas(false,-2.335,.952,-1.693,1.35,1.205,.764)
  if(soup){
    gas(true,1.637,2.14,-1.53,.928,1.526,.73)
    gas(true,.618,1.369,-1.28,.251,.485,.242)
  }
  const random=rng(9297),p:number[]=[]
  for(let i=0;i<84;i++)p.push(random(),random(),random())
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  const embers=new T.Points(geo,new T.ShaderMaterial({
    uniforms:{time},depthWrite:false,transparent:true,blending:T.AdditiveBlending,
    vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float time; varying float v;
      void main(){
        float h=fract(position.y+time*(.36+.77*position.z));
        vec3 p=vec3((position.x-.5)*1.08+.077*sin(10.*h+position.y*27.),h*.91,position.z*.43);
        v=(1.-h)*(1.-h)*(.48+.52*sin(time*10.+position.x*170.));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=clamp(8.*v/gl_Position.w,1.2,3.8);
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader:`#include <logdepthbuf_pars_fragment>
      varying float v; void main(){
        #include <logdepthbuf_fragment>
        gl_FragColor=vec4(6.,.97,.085,v*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5))));
      }`
  }))
  embers.position.set(-2.335,.517,-1.74); group.add(embers)
}
