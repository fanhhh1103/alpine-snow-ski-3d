import * as T from 'three'
import {probeVolume,type Grid,type XYZ} from './volume'
import type {Loader} from '../../load'
export type Chart={name:string,kind:string,positions:number[],uv:number[],indices:number[]}
export type Prop={center:XYZ,size:XYZ,yaw:number,roll:number,kind:string}
type Atlas={width:number,height:number,surfaces:Chart[],props:Prop[]}

const names=['spruce','hearth','floor','wool','iron','walnut','granite','powder','fir','fir-bough'] as const
export type Materials=Record<typeof names[number],T.Texture>
export async function loadLodge(loader:Loader){
  let done=0
  const mark=()=>loader.step(28+21*++done/18,'正在铺木地板、挂起灯笼…',done+' / 18')
  async function file(path:string){
    const bytes=await loader.bytes(import.meta.env.BASE_URL+path,()=>loader.touch())
    loader.signal.throwIfAborted()
    return bytes
  }
  async function json<A>(name:string):Promise<A> {
    const j=JSON.parse(new TextDecoder().decode(await file(name+'.json')))
    mark()
    return j
  }
  async function texture(path:string,light=false) {
    const image=await createImageBitmap(new Blob([await file(path)],{type:light?'image/png':'image/webp'}),{
      colorSpaceConversion:'none',premultiplyAlpha:'none',imageOrientation:light?'none':'flipY'
    })
    const tex=new T.Texture(image)
    tex.flipY=false
    if(light) {
      tex.generateMipmaps=false
      tex.minFilter=T.LinearFilter
    } else {
      tex.wrapS=tex.wrapT=path.includes('/fir')?T.ClampToEdgeWrapping:T.RepeatWrapping
      tex.colorSpace=T.SRGBColorSpace
      tex.anisotropy=4
    }
    tex.needsUpdate=true
    mark()
    return tex
  }
  async function gi(room:string) {
    const dir='gi/'+room+'/'
    const [atlas,grid,direct,bounce]=await Promise.all([
      json<Atlas>(dir+'atlas'),json<Grid>(dir+'light_probes'),
      texture(dir+'direct.png',true),texture(dir+'bounce.png',true)
    ])
    if([direct,bounce].some(t=>t.image.width!==atlas.width||t.image.height!==atlas.height))
      throw Error('木屋光照和木板尺寸不一致。')
    return {atlas,probes:probeVolume(grid),direct,bounce}
  }
  const [summit,soup,maps]=await Promise.all([gi('summit'),gi('soup'),
    Promise.all(names.map(async name=>[name,await texture('materials/'+name+'.webp')] as const))])
  return {summit,soup,maps:Object.fromEntries(maps) as Materials}
}
export type RoomBake=Awaited<ReturnType<typeof loadLodge>>['soup']

// B99's six-axis irradiance grid. Positive and negative directions are
// interpolated independently, then combined using the squared normal.
export const probeCode=`
uniform highp sampler3D uGrid;
uniform vec3 uGridMin,uSpan,uDims;
uniform float uBounce;
vec3 sampleProbe(vec3 q,vec3 n,float first){
  vec3 z=(vec3(0.,2.,4.)+q.z+step(n,vec3(0.))+first)/12.;
  vec3 w=n*n;
  return texture(uGrid,vec3(q.xy,z.x)).rgb*w.x+
         texture(uGrid,vec3(q.xy,z.y)).rgb*w.y+
         texture(uGrid,vec3(q.xy,z.z)).rgb*w.z;
}
vec3 irradiance(vec3 p,vec3 n){
  vec3 uvw=(clamp((p-uGridMin)/uSpan,0.,1.)*(uDims-1.)+.5)/uDims;
  return sampleProbe(uvw,n,0.)+uBounce*sampleProbe(uvw,n,6.);
}`
export function volumeUniforms(bake:RoomBake) {
  const {volume,min,span,dims}=bake.probes
  return {uGrid:{value:volume},uGridMin:{value:min},uSpan:{value:span},uDims:{value:dims},
    uBounce:{value:1},uOrigin:{value:new T.Vector3()}}
}
