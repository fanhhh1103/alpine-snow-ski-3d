import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {center,lane,surface} from '../slope'
import {lifts} from '../course'
import {Fittings,merged,tint,v,Y} from './batches'

const STEEL=0x607788,DARK=0x1c2a38,ALLOY=0xc2cfd5
const HALF=2.07
const samples=[-2.36,-1,1,2.36]
type Station={p:T.Vector3,t:number}
type Line={s:number,stations:Station[],dir:T.Vector3,normal:T.Vector3,yaw:number,run:number}

function chair(){
  const parts:T.BufferGeometry[]=[]
  function tube(a:T.Vector3,b:T.Vector3,r=.034) {
    const p=a.clone().lerp(b,.5),d=b.clone().sub(a)
    const g=new T.CylinderGeometry(r,r,d.length(),7)
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(Y,d.normalize()))
    parts.push(tint(g.translate(...p.toArray()),ALLOY))
  }
  const box=(w:number,h:number,d:number,x:number,y:number,z:number,c:number)=>
    parts.push(tint(new RoundedBoxGeometry(w,h,d,1,.036).translate(x,y,z),c))
  box(.45,.15,.21,0,0,0,DARK)
  tube(v(0,0,0),v(0,-.73,.1),.068)
  tube(v(0,-.73,.1),v(0,-1.14,.34),.062)
  tube(v(-1.13,-1.14,.34),v(1.13,-1.14,.34),.055)
  for(const side of [-1,1]){
    tube(v(side*1.11,-1.14,.34),v(side*1.11,-2.6,.33))
    tube(v(side*1.11,-2.6,.33),v(side*1.11,-2.69,-.37))
    tube(v(side*1.11,-1.65,.33),v(side*1.11,-2.1,-.54))
    tube(v(side*.75,-2.1,-.54),v(side*.75,-3.06,-.59))
    box(.54,.073,.23,side*.75,-3.06,-.59,DARK)
    box(1.05,.169,.749,side*.544,-2.59,-.01,0x1a293c)
    box(1.043,.746,.135,side*.544,-2.137,.349,0xd43721)
    box(.998,.074,.136,side*.544,-1.95,.365,0xf2eddf)
  }
  tube(v(-1.137,-2.1,-.54),v(1.137,-2.1,-.54),.048)
  return merged(parts)
}
function cable(line:Line,t:number,side:number) {
  const seg=t<line.stations[1].t?0:t<line.stations[2].t?1:2
  const a=line.stations[seg],b=line.stations[seg+1]
  const k=(t-a.t)/(b.t-a.t)
  const sag=4*k*(1-k)*(seg===1?1.18:1.82)
  const p=a.p.clone().lerp(b.p,k).addScaledVector(line.normal,side*HALF)
  p.y-=sag
  return p
}
export function liftSystem(f:Fittings){
  const lines:Line[]=[]
  const chairs=new T.InstancedMesh(chair(),new T.MeshStandardMaterial({vertexColors:true,metalness:.34,roughness:.42,side:T.DoubleSide}),72)
  chairs.castShadow=true;chairs.receiveShadow=true;chairs.frustumCulled=false;chairs.count=0
  chairs.layers.set(1)
  f.parent.add(chairs)
  const tmp=new T.Object3D()
  function build(s:number,index:number){
    const sign=index%2===0?1:-1
    const dir=v(1,0,-sign*.51).normalize()
    const normal=v(-dir.z,0,dir.x)
    const yaw=Math.atan2(-normal.z,normal.x)
    const mid=v(center(s),0,-s)
    const dist=lane(s)+10.85
    const stations=samples.map(t=>{
      const p=mid.clone().addScaledVector(dir,dist*t)
      const y=surface(-p.z,p.x)
      const low=surface(-p.z,center(-p.z))+14.7
      p.y=Math.max(y+10.2,low)+(index===2||index===3?10.3:0)
      return {p,t:dist*(t-samples[0])}
    })
    const line={s,stations,normal,dir,yaw,run:stations[3].t}
    lines.push(line)
    for(const {p} of stations){
      const h=surface(-p.z,p.x)-.47,H=p.y-h
      const at=(x:number,y:number,z:number)=>p.clone().addScaledVector(normal,x).addScaledVector(dir,z).addScaledVector(Y,y)
      f.bars.solid(at(0,-H+.51,0),1.33,1.2,1.42,0x8497a2,0,0,yaw)
      f.rods.rod(at(0,-H,0),at(0,-.42,0),.302,STEEL)
      f.bolts.rod(at(0,-H+.45,0),at(0,-H+2.45,0),.507,0xee4922)
      for(const a of [.73,2.08])f.bolts.rod(at(0,-H+a,0),at(0,-H+a+.108,0),.522,0xfbd05e)
      f.bars.solid(at(0,-.73,0),5.78,.297,.49,ALLOY,0,0,yaw)
      f.bars.solid(at(0,-.398,0),5.84,.132,.59,STEEL,0,0,yaw)
      for(const k of [-1,1]){
        f.rods.rod(at(0,-2.91,0),at(1.95*k,-.654,0),.094,ALLOY)
        f.rods.rod(at(k*.195,-H+.5,.39),at(k*.195,-.65,.39),.035,DARK)
        f.bars.solid(at(k*HALF,-.421,0),.231,.188,2.33,DARK,0,0,yaw)
        for(let i=-2;i<=2;i++){
          f.bolts.rod(at(k*HALF-.106,-.196,i*.435),at(k*HALF+.106,-.196,i*.435),.204,DARK)
          f.bolts.rod(at(k*HALF-.124,-.196,i*.435),at(k*HALF+.124,-.196,i*.435),.088,ALLOY)
        }
      }
      for(let y=-H+2.6;y<-.72;y+=.482)f.wire.rod(at(-.21,y,.39),at(.21,y,.39),.027,STEEL)
    }
    for(const side of [-1,1])for(let i=0;i<3;i++){
      const a=stations[i].t,b=stations[i+1].t
      for(let k=0;k<16;k++){
        const x=cable(line,a+(b-a)*k/16,side),y=cable(line,a+(b-a)*(k+1)/16,side)
        f.wire.rod(x,y,.043,DARK)
      }
    }
  }
  function update(s:number,t:number) {
    chairs.count=0
    let nearest=Infinity,anchor=0
    for(const line of lines){
      if(Math.abs(s-line.s)>209)continue
      const n=Math.max(6,Math.round(line.run/15.3))
      for(const side of [-1,1])for(let i=0;i<n;i++) {
        const phase=(i/n+t*4.12*side/line.run+1e3+.011*side)%1
        const p=cable(line,line.run*phase,side)
        tmp.position.copy(p)
        tmp.rotation.set(.027*Math.sin(t*.83+i),line.yaw+(side===1?0:Math.PI),.023*Math.sin(t*.56+i),'YXZ')
        tmp.updateMatrix();chairs.setMatrixAt(chairs.count++,tmp.matrix)
        if(Math.abs(s-line.s)<nearest){nearest=Math.abs(s-line.s);anchor=p.x}
      }
    }
    chairs.visible=chairs.count>0
    if(chairs.visible)chairs.instanceMatrix.needsUpdate=true
    return anchor
  }
  return {build,update,stations:lifts}
}
