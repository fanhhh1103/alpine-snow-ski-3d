import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type {Materials} from '../gi/assets'
export const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)
export const Y=v(0,1,0)
const tmp=new T.Object3D()

// One draw per repeated component. Keep sorted instance transforms on the
// CPU; only stream the contiguous slice near the skier when crossing a cell.
export class Batch {
  private parts:{s:number,m:T.Matrix4,color:T.Color}[]=[]
  mesh!:T.InstancedMesh
  constructor(readonly geo:T.BufferGeometry,readonly mat:T.Material,readonly cast=true,readonly range=218){}
  add(m:T.Matrix4,color:number|string|T.Color){
    this.parts.push({s:-m.elements[14],m:m.clone(),color:new T.Color(color)})
  }
  solid(p:T.Vector3,w:number,h:number,d:number,color:number|string|T.Color,rz=0,rx=0,ry=0){
    tmp.position.copy(p);tmp.scale.set(w,h,d)
    tmp.rotation.set(rx,ry,rz,'YXZ');tmp.updateMatrix()
    this.add(tmp.matrix,color)
  }
  rod(a:T.Vector3,b:T.Vector3,r:number,c:number|string|T.Color) {
    tmp.position.lerpVectors(a,b,.5)
    const axis=b.clone().sub(a)
    tmp.scale.set(r,axis.length(),r)
    tmp.quaternion.setFromUnitVectors(Y,axis.normalize());tmp.updateMatrix()
    this.add(tmp.matrix,c)
  }
  panel(a:T.Vector3,b:T.Vector3,h:number,c:number){
    const x=b.clone().sub(a),y=v(0,h,0),n=x.clone().cross(y).normalize()
    this.add(new T.Matrix4().makeBasis(x,y,n).setPosition(a.clone().lerp(b,.5).addScaledVector(y,.5)),c)
  }
  seal(scene:T.Group) {
    this.parts.sort((a,b)=>a.s-b.s)
    this.mesh=new T.InstancedMesh(this.geo,this.mat,this.parts.length)
    this.mesh.count=0;this.mesh.frustumCulled=false
    this.mesh.castShadow=this.cast;this.mesh.receiveShadow=true
    this.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    scene.add(this.mesh)
  }
  private index(s:number){
    let start=0,end=this.parts.length
    while(start<end){
      const mid=(start+end)>>>1
      if(this.parts[mid].s<s)start=mid+1
      else end=mid
    }
    return start
  }
  update(s:number,rear:boolean,room:boolean){
    const m=this.mesh
    const near=this.index(s-(rear?this.range:room?10:67))
    const end=this.index(s+(room?72:this.range))
    m.count=end-near
    m.visible=m.count>0
    if(!m.visible)return
    for(let i=near;i<end;i++){
      m.setMatrixAt(i-near,this.parts[i].m)
      m.setColorAt(i-near,this.parts[i].color)
    }
    m.instanceMatrix.clearUpdateRanges()
    m.instanceMatrix.addUpdateRange(0,m.count*16)
    m.instanceMatrix.needsUpdate=true
    if(m.instanceColor){
      m.instanceColor.clearUpdateRanges()
      m.instanceColor.addUpdateRange(0,m.count*3)
      m.instanceColor.needsUpdate=true
    }
  }
}
export class Fittings {
  groups:Batch[]=[]
  private previous=-999
  readonly wood:Batch
  readonly planks:Batch
  readonly lights:Batch
  readonly rods:Batch
  readonly bars:Batch
  readonly bolts:Batch
  readonly wire:Batch
  constructor(readonly parent:T.Group,readonly maps:Materials){
    const timber=new T.MeshLambertMaterial({map:maps.floor})
    const enamel=new T.MeshStandardMaterial({roughness:.61,metalness:.21})
    this.wood=this.batch(new T.BoxGeometry(),timber)
    this.planks=this.batch(new T.BoxGeometry(),new T.MeshLambertMaterial({map:maps.spruce}))
    this.lights=this.batch(new T.BoxGeometry(),new T.MeshBasicMaterial({color:new T.Color(4.8,2.41,1.01)}),false)
    this.rods=this.batch(new T.CylinderGeometry(1,1,1,10),enamel)
    this.bars=this.batch(new T.BoxGeometry(),enamel)
    this.bolts=this.batch(new T.CylinderGeometry(1,1,1,16),enamel,false,150)
    this.wire=this.batch(new T.CylinderGeometry(1,1,1,6,1,true),new T.MeshLambertMaterial(),false)
  }
  batch(geo:T.BufferGeometry,mat:T.Material,cast=true,range=218) {
    const b=new Batch(geo,mat,cast,range);this.groups.push(b);return b
  }
  seal(){for(const b of this.groups)b.seal(this.parent)}
  show(s:number,rear:boolean,room:boolean){
    const cell=Math.floor(s/8)+(rear?1000:0)+(room?2000:0)
    if(cell===this.previous)return
    this.previous=cell
    for(const b of this.groups)b.update(s,rear,room)
  }
}
export function paint(w:number,h:number,draw:(c:CanvasRenderingContext2D)=>void){
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  draw(canvas.getContext('2d')!)
  const tex=new T.CanvasTexture(canvas)
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  return tex
}
export function merged(parts:T.BufferGeometry[]){
  return mergeGeometries(parts.map(g=>g.index?g.toNonIndexed():g))
}
export function tint(g:T.BufferGeometry,c:number){
  const rgb=new T.Color(c)
  const data=new Float32Array(g.attributes.position.count*3)
  for(let i=0;i<data.length;i+=3)rgb.toArray(data,i)
  g.setAttribute('color',new T.BufferAttribute(data,3))
  return g
}
