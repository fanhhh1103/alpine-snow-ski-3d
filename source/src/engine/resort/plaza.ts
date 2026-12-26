import * as T from 'three'
import {CREEK,center,creekDepth,ease,elevation,halfWidth,lane,rng,surface} from '../slope'
import {addLamp} from '../lamps'
import type {Materials} from '../gi/assets'
import heaven from '../shaders/heaven.glsl?raw'
import vapour from '../shaders/vapour.frag?raw'
import {lampCode,lampUniforms} from '../lamps'
import {paint} from './batches'
import {GLASS,LIGHT,Mason,PLASTER,SNOW,STEEL,STONE,TIMBER,craft,flake,type Env,type XYZ} from './mason'

const DARK=0x2b2320,SNOWY=0xffffff,GLOW=0xff9f43
export const FIRE={x:-6.6,s:3961},ARCH=3772
type House={s:number,side:-1|1,out:number,w:number,d:number,floors:number,turn:number,tone:number,trim:number}
const houses:House[]=[
  {s:3668,side:-1,out:9.5,w:8.6,d:9.4,floors:3,turn:.62,tone:0xc98a58,trim:0x8b2b22},
  {s:3684,side:1,out:16.5,w:9.2,d:8.8,floors:3,turn:.58,tone:0xe7c79a,trim:0x1f5a58},
  {s:3706,side:-1,out:8.6,w:7.4,d:8.0,floors:2,turn:.66,tone:0xf1ddb7,trim:0x2c5a7c},
  {s:3712,side:1,out:18.5,w:8.0,d:9.0,floors:2,turn:.50,tone:0xb8764a,trim:0x7c2a24},
  {s:3731,side:-1,out:9.8,w:9.4,d:9.6,floors:3,turn:.60,tone:0xd79b62,trim:0x275c4a},
  {s:3741,side:1,out:16.8,w:7.6,d:8.4,floors:3,turn:.60,tone:0xeed6ab,trim:0x9a3323},
  {s:3757,side:-1,out:14.5,w:7.8,d:8.2,floors:2,turn:.55,tone:0xbf7f50,trim:0x32506e},
  {s:3799,side:-1,out:8.8,w:9.0,d:9.4,floors:3,turn:.64,tone:0xe9c795,trim:0x8b2b22},
  {s:3806,side:1,out:16.4,w:8.8,d:9.0,floors:2,turn:.58,tone:0xcf925d,trim:0x23635c},
  {s:3825,side:-1,out:9.6,w:7.6,d:8.4,floors:2,turn:.60,tone:0xb8764a,trim:0x2c5a7c},
  {s:3834,side:1,out:17.2,w:9.4,d:9.6,floors:3,turn:.60,tone:0xf1ddb7,trim:0x8b2b22},
  {s:3851,side:-1,out:9.0,w:9.6,d:9.2,floors:3,turn:.62,tone:0xdda56b,trim:0x7c2a24},
  {s:3863,side:1,out:16.2,w:7.8,d:8.2,floors:2,turn:.56,tone:0xc98a58,trim:0x275c4a},
  {s:3879,side:-1,out:9.4,w:8.2,d:8.8,floors:2,turn:.60,tone:0xf1ddb7,trim:0x23635c},
  {s:3891,side:1,out:16.6,w:9.0,d:9.2,floors:3,turn:.60,tone:0xe1ad74,trim:0x2c5a7c},
  {s:3909,side:-1,out:8.2,w:9.2,d:9.6,floors:3,turn:.60,tone:0xcf925d,trim:0x8b2b22},
  {s:3929,side:1,out:9.0,w:9.4,d:9.8,floors:3,turn:.62,tone:0xeed6ab,trim:0x7c2a24},
  {s:3942,side:-1,out:9.2,w:8.6,d:9.0,floors:3,turn:.60,tone:0xe7c79a,trim:0x275c4a},
  {s:3959,side:1,out:8.4,w:8.8,d:9.2,floors:2,turn:.66,tone:0xc98a58,trim:0x2c5a7c}
]

/** A faceted glass bulb on a short cap. Small enough that bloom does the rest. */
function bulb(m:Mason,at:XYZ,color:number,r=.062,glow=.6){m.shape(new T.SphereGeometry(r,7,5),at,LIGHT,color,{glow})}
function snowPillow(m:Mason,c:XYZ,size:XYZ,rot:XYZ,random:()=>number){
  // Domed slab with an irregular lip, not a rounded box.
  const g=new T.PlaneGeometry(1,1,10,12),p=g.attributes.position,phase=random()*9
  for(let i=0;i<p.count;i++){
    const u=p.getX(i),v=p.getY(i),edge=Math.min(1,(.5-Math.abs(u))*7,(.5-Math.abs(v))*9)
    const h=size[1]*(Math.sqrt(Math.max(0,edge))*(.86+.10*Math.sin(u*9+phase)+.10*Math.sin(v*13+phase*2))-.06)
    p.setXYZ(i,u*size[0]*(1+.02*Math.sin(v*21+phase)),h,-v*size[2]*(1+.015*Math.sin(u*17+phase)))
  }
  g.computeVertexNormals()
  m.shape(g,c,SNOW,SNOWY,{rot})
}
function chalet(m:Mason,h:House,random:()=>number,smoke:T.Vector3[]){
  const cx=center(h.s)+h.side*(lane(h.s)+h.out),base=Math.min(surface(h.s,cx),surface(h.s-4,cx),surface(h.s+4,cx))+.25
  const yaw=-h.side*h.turn
  m.at(cx,base,-h.s,yaw)
  const {w,d,floors,tone,trim}=h,F=2.72,eave=.95+floors*F,pitch=.72,rise=w/2*pitch
  m.box([0,-1.2,0],[w+.5,4.3,d+.5],STONE,0xc4beb6,{glow:.8})
  for(let k=0;k<floors;k++){
    const jut=.14*k,y=.95+k*F
    m.box([0,y+F/2,0],[w+jut*2,F,d+jut*2],k===0&&floors>2?PLASTER:TIMBER,k===0&&floors>2?0xf3e3c6:tone)
    m.box([0,y+.04,0],[w+jut*2+.34,.22,d+jut*2+.34],TIMBER,0x8a5a38)
    for(const x of [-1,1])for(const z of [-1,1])m.box([x*(w/2+jut),y+F/2,z*(d/2+jut)],[.30,F,.30],TIMBER,0x7a4c2e)
  }
  const jut=.14*(floors-1),half=w/2+jut,front=d/2+jut
  // Gable infill built from courses so the boards stay horizontal.
  for(let i=0;i<9;i++){
    const y=eave+(i+.5)*rise/9,ww=2*half*(1-(i+.5)/9)
    for(const z of [-1,1])m.box([0,y,z*(front-.10)],[ww,rise/9+.01,.2],TIMBER,i%2?tone:0xb8895c)
  }
  const over=1.15,ang=Math.atan(pitch),slope=(half+over)/Math.cos(ang)
  for(const side of [-1,1]){
    const mx=side*(half+over)/2,my=eave+rise-(half+over)/2*pitch
    m.box([mx,my+.10,0],[slope,.22,2*front+2*over],TIMBER,0x7a4c2e,{rot:[0,0,-side*ang],glow:.4})
    snowPillow(m,[mx+side*.03,my+.20,0],[slope+.36,.74+.24*random(),2*front+2*over+.42],[0,0,-side*ang],random)
    for(const z of [-1,1])m.beam([0,eave+rise+.05,z*(front+over)],[side*(half+over),eave-over*pitch+.05,z*(front+over)],.12,.44,TIMBER,trim)
    for(let i=0;i<11;i++){
      const z=(i/10-.5)*2*(front+over),l=.25+random()**2*1.25,x=side*(half+over+.05)
      m.shape(new T.ConeGeometry(.035+.03*random(),l,5),[x,eave-over*pitch-.06-l/2,z],GLASS,0xa8dcf4,{rot:[Math.PI,0,0],glow:.35})
    }
  }
  const pane=(x:number,y:number,z:number,ww:number,hh:number,axis:'x'|'z',sign:number,lit=random())=>{
    const deep=(a:number,b:number,t:number):XYZ=>axis==='z'?[a,b,t]:[t,b,a]
    const at=(dx:number,dy:number,dz:number):XYZ=>axis==='z'?[x+dx,y+dy,z+dz*sign]:[x+dz*sign,y+dy,z+dx]
    m.box(at(0,0,.02),deep(ww+.26,hh+.26,.14),TIMBER,0x5a3a26)
    if(lit>.12)m.box(at(0,0,.07),deep(ww,hh,.10),LIGHT,[0xff9a3a,0xffb45c,0xff8a2c,0xffc677][Math.floor(random()*4)],{glow:-1.5+lit*2.5})
    else m.box(at(0,0,.07),deep(ww,hh,.10),GLASS,0x24384c,{glow:.3})
    m.box(at(0,0,.14),deep(.06,hh,.05),TIMBER,DARK);m.box(at(0,hh*.12,.14),deep(ww,.055,.05),TIMBER,DARK)
    for(const q of [-1,1]){
      m.box(at(q*(ww/2+.36),0,.09),deep(.46,hh+.16,.07),TIMBER,trim)
      m.box(at(q*(ww/2+.36),0,.13),deep(.30,.06,.03),TIMBER,0xf3e2c4)
    }
    m.box(at(0,-hh/2-.18,.24),deep(ww+.5,.17,.36),TIMBER,0x8a5a38)
    m.box(at(0,-hh/2-.03,.26),deep(ww+.46,.15,.34),SNOW,SNOWY,{r:.06})
  }
  for(let k=0;k<floors;k++){
    const y=.95+k*F+1.42,z=front-.14*(floors-1-k)
    const n=w>8.4?3:2
    for(let i=0;i<n;i++){
      const x=(i-(n-1)/2)*w/n
      if(k===0&&i===(n>2?1:0))continue
      pane(x,y,z,1.05,1.36,'z',1)
    }
    for(const side of [-1,1])for(const q of [-1,1])pane(side*(half-.14*(floors-1-k)),y,q*d*.23,1.0,1.28,'x',side)
  }
  pane(0,eave+rise*.36,front,.95,1.05,'z',1,.9)
  // Door, step, hanging lantern.
  const doorX=w>8.4?0:-w/4,z0=front-.14*(floors-1)
  m.box([doorX,1.95,z0+.05],[1.5,2.5,.18],TIMBER,trim);m.box([doorX,2.25,z0+.13],[.8,.9,.1],LIGHT,GLOW,{glow:.6})
  m.box([doorX,.72,z0+.6],[2.1,.34,1.3],STONE,0xcac4bb,{glow:1});m.box([doorX,3.42,z0+.62],[2.3,.14,1.4],TIMBER,0x7a4c2e)
  snowPillow(m,[doorX,3.47,z0+.64],[2.5,.36,1.6],[0,0,0],random)
  m.rod([doorX+1.0,3.34,z0+1.1],[doorX+1.0,3.02,z0+1.1],.02,STEEL,DARK);m.box([doorX+1.0,2.84,z0+1.1],[.24,.34,.24],LIGHT,GLOW,{glow:3})
  if(floors>2||w>8.8){
    const y=.95+(floors-1)*F-.02
    m.box([0,y,front+.62],[w*.94,.16,1.35],TIMBER,0x9a6a42,{glow:.4})
    m.box([0,y+1.02,front+1.22],[w*.94,.10,.13],TIMBER,0xb98656);snowPillow(m,[0,y+1.05,front+1.22],[w*.95,.17,.28],[0,0,0],random)
    const n=Math.round(w*2.2)
    for(let i=0;i<=n;i++)m.box([(i/n-.5)*w*.93,y+.52,front+1.22],[.12,.92,.05],TIMBER,i%2?0xc9955f:trim)
    for(const q of [-1,0,1])m.beam([q*w*.4,y-.85,front],[q*w*.4,y-.08,front+1.15],.14,.16,TIMBER,0x7a4c2e)
  }
  const px=half*.45,pz=-front*.35,py=eave+rise-px*pitch
  m.box([px,py+.7,pz],[.92,2.6,.92],STONE,0xb7aea4,{glow:1});m.box([px,py+2.06,pz],[1.16,.18,1.16],STONE,0x99908a);snowPillow(m,[px,py+2.12,pz],[1.2,.26,1.2],[0,0,0],random)
  const top=m.world(px,py+2.4,pz);smoke.push(top)
  const lamp=m.world(doorX+1.0,2.84,z0+1.1);addLamp(-lamp.z,lamp.x,lamp.y,.75,.55)
  const wash=m.world(0,.95+F*1.5,front+2.2);addLamp(-wash.z,wash.x,wash.y,1.05,.16)
}
function bridge(m:Mason,random:()=>number){
  const s=ARCH,c=center(s),y=elevation(s),W=4.6
  m.at(c,y,-s,0)
  const spans=[{x:0,r:14.6,h:8.3},{x:lane(s)+CREEK+.6,r:4.6,h:4.4}]
  const deck=(x:number)=>6.9+3.5*Math.cos(Math.min(1,Math.abs(x)/29)*Math.PI*.5)
  for(const a of spans){
    const n=a.r>9?30:14,ring=.95
    for(let i=0;i<n;i++){
      const t=(i+.5)/n*Math.PI,x=a.x-Math.cos(t)*(a.r+ring/2),h=Math.sin(t)*(a.h+ring/2)
      const tx=Math.sin(t)*(a.r+ring/2),ty=Math.cos(t)*(a.h+ring/2)
      const len=Math.PI/n*Math.hypot(tx,ty)
      m.box([x,h-.35,0],[len*.985,ring*(1+.10*(i%2)),W+.24+.10*(i%2)],STONE,i%2?0xe4dbce:0xcfc5b7,{rot:[0,0,Math.atan2(ty,tx)],glow:1})
    }
  }
  const under=(x:number)=>{
    let best=-3
    for(const a of spans){const q=(x-a.x)/(a.r+.9);if(Math.abs(q)<1)best=Math.max(best,Math.sqrt(1-q*q)*(a.h+.9)-.35)}
    return best
  }
  for(let x=-30;x<30;x+=.75){
    const lo=under(x+.375),hi=deck(x+.375)-.25
    if(hi-lo<=.1)continue
    m.box([x+.375,(lo+hi)/2,0],[.76,hi-lo,W-.16],STONE,0x7d746b,{glow:1})
    // Dressed blocks in half-metre courses, no two quite the same grey.
    for(let y=Math.floor(lo/.56)*.56;y<hi;y+=.56){
      const a=Math.max(lo,y+.02),b=Math.min(hi,y+.54);if(b-a<.09)continue
      const t=.74+.42*random(),shift=Math.round(y/.56)%2*.37,out=W+.05*random()
      m.box([x+shift+.375,(a+b)/2,0],[.71,b-a,out],STONE,new T.Color(.80*t,.755*t,.70*t).getHex(),{glow:1})
    }
  }
  for(let i=0;i<40;i++){
    const x=-29.25+i*1.5,q=x+1.5,a=deck(x),b=deck(q)
    m.beam([x,a-.12,0],[q,b-.12,0],W+.5,.28,STONE,0xddd4c8)
    for(const z of [-1,1]){
      m.beam([x,a+.42,z*(W/2-.02)],[q,b+.42,z*(W/2-.02)],.34,.92,STONE,i%2?0xd6ccbf:0xc6bcaf)
      snowPillow(m,[x+.75,(a+b)/2+.86,z*(W/2)],[1.62,.34+.10*random(),.72],[0,0,Math.atan2(b-a,1.5)],random)
    }
    snowPillow(m,[x+.75,(a+b)/2,0],[1.7,.22,W-.4],[0,0,Math.atan2(b-a,1.5)],random)
  }
  // Keystone, lantern standards, and a double garland under the parapet.
  m.box([0,8.75,W/2+.2],[1.5,1.7,.3],STONE,0xf0e7da);flake(m,[0,8.75,W/2+.42],.58,LIGHT,0xffd9a0,'z',-1)
  for(const x of [-24,-14.6,-5.2,5.2,14.6,24]){
    for(const z of [-1,1]){
      const h=deck(x)
      m.rod([x,h+.8,z*(W/2)],[x,h+2.5,z*(W/2)],.055,STEEL,DARK);m.box([x,h+2.72,z*(W/2)],[.34,.48,.34],LIGHT,GLOW,{glow:3})
      m.box([x,h+3.02,z*(W/2)],[.5,.12,.5],STEEL,DARK);snowPillow(m,[x,h+3.06,z*(W/2)],[.54,.2,.54],[0,0,0],random)
    }
    addLamp(s-W/2,c+x,y+deck(x)+2.7,1.15,1.0)
  }
  const tones=[0xff9c3a,0xff3f20,0xffc258,0x2f8fff,0xff9c3a,0x46c868]
  for(let i=0;i<=88;i++){
    const x=-22+i*.5,q=((x+22)%5.5)/5.5,h=deck(x)+.05-1.05*4*q*(1-q)*.55
    bulb(m,[x,h,W/2+.34],tones[i%6],.075,1.1)
  }
  addLamp(s-W/2-1,c,y+6.8,1.5,.35,0xffb060)
}
function soupFront(m:Mason,random:()=>number,smoke:T.Vector3[]){
  // An inn grown around the original baked room. Nothing enters its walls.
  const y=elevation(4000);m.at(0,y,-4000,0)
  for(const side of [-1,1]){
    const x=side*9.1
    m.box([x,-1,-.6],[7.8,3.9,9.2],STONE,0xc4beb6,{glow:.8});m.box([x,2.55,-.6],[7.4,3.2,8.8],TIMBER,0xd79b62)
    for(const q of [-1,1])m.box([x+q*3.65,2.55,3.85],[.32,3.4,.32],TIMBER,0x7a4c2e)
    m.box([x,4.2,-.6],[7.9,.28,9.4],TIMBER,0x8a5a38)
    m.box([x+side*.3,4.75,-.6],[9.4,.24,11],TIMBER,0x7a4c2e,{rot:[0,0,-side*.20]});snowPillow(m,[x+side*.3,4.86,-.6],[9.8,.92,11.4],[0,0,-side*.20],random)
    for(const dx of [-1.8,1.8]){
      m.box([x+dx,2.6,3.86],[1.75,1.75,.16],TIMBER,0x5a3a26);m.box([x+dx,2.6,3.93],[1.5,1.5,.10],LIGHT,0xffa748,{glow:.9})
      m.box([x+dx,2.6,4.0],[.07,1.5,.05],TIMBER,DARK);m.box([x+dx,2.75,4.0],[1.5,.07,.05],TIMBER,DARK)
      m.box([x+dx,1.68,4.06],[1.95,.18,.36],TIMBER,0x8a5a38);snowPillow(m,[x+dx,1.75,4.08],[2,.2,.42],[0,0,0],random)
      for(const q of [-1,1])m.box([x+dx+q*1.12,2.6,3.93],[.42,1.75,.08],TIMBER,0x1f5a7a)
    }
    for(let i=0;i<13;i++){const l=.3+random()**2*1.3;m.shape(new T.ConeGeometry(.04+.03*random(),l,5),[side*(4.9+i*.68),4.62-.05*i-l/2,5.0],GLASS,0xa8dcf4,{rot:[Math.PI,0,0],glow:.35})}
  }
  // Upper storey over the hearth room.
  m.box([0,7.0,-1.2],[9.4,4.0,7.6],TIMBER,0xe0a96e);m.box([0,5.15,-1.2],[10,.34,8.4],TIMBER,0x8a5a38)
  for(const x of [-4.7,-1.6,1.6,4.7])m.box([x,7.0,2.62],[.30,4.0,.26],TIMBER,0x7a4c2e)
  for(const x of [-3.15,0,3.15]){
    m.box([x,7.0,2.66],[1.75,2.0,.16],TIMBER,0x5a3a26);m.box([x,7.0,2.73],[1.5,1.75,.1],LIGHT,0xffb057,{glow:.8})
    m.box([x,7.0,2.8],[.07,1.75,.05],TIMBER,DARK);m.box([x,7.2,2.8],[1.5,.07,.05],TIMBER,DARK)
    for(const q of [-1,1])m.box([x+q*1.05,7.0,2.73],[.36,2,.08],TIMBER,0x1f5a7a)
    snowPillow(m,[x,6.05,2.9],[1.9,.22,.44],[0,0,0],random)
  }
  for(const side of [-1,1]){
    m.box([side*3.1,10.35,-1.2],[7.4,.26,10.4],TIMBER,0x7a4c2e,{rot:[0,0,-side*.60]});snowPillow(m,[side*3.12,10.5,-1.2],[7.8,1.05,10.9],[0,0,-side*.60],random)
    m.beam([0,12.5,4.05],[side*6.1,8.30,4.05],.16,.52,TIMBER,0x1f5a7a)
  }
  for(let i=0;i<9;i++)m.box([0,9.0+i*.35,2.5],[9.0*(1-(i+.3)/9.4),.36,.24],TIMBER,i%2?0xe0a96e:0xc98f58)
  m.box([0,10.1,2.72],[1.2,1.2,.14],TIMBER,0x5a3a26);m.box([0,10.1,2.79],[.95,.95,.1],LIGHT,0xffc06a,{glow:1})
  m.box([-3.4,12.3,-2.6],[1.3,4.2,1.3],STONE,0xb7aea4,{glow:1});m.box([-3.4,14.45,-2.6],[1.6,.24,1.6],STONE,0x99908a)
  snowPillow(m,[-3.4,14.55,-2.6],[1.6,.3,1.6],[0,0,0],random)
  smoke.push(m.world(-3.4,14.9,-2.6),m.world(-3.4,15.3,-2.6))
  // Entrance lanterns, wood pile, barrels.
  for(const side of [-1,1]){
    m.rod([side*3.35,-.2,5.6],[side*3.35,3.0,5.6],.06,STEEL,DARK);m.box([side*3.35,3.22,5.6],[.36,.52,.36],LIGHT,GLOW,{glow:3.4});m.box([side*3.35,3.55,5.6],[.54,.12,.54],STEEL,DARK)
    snowPillow(m,[side*3.35,3.6,5.6],[.6,.22,.6],[0,0,0],random)
    addLamp(3994.4,side*3.35,y+3.2,1.35,1.05)
    for(let i=0;i<13;i++)m.shape(new T.CylinderGeometry(.13,.13,1.1,9),[side*(5.6+.29*(i%5)),.16+Math.floor(i/5)*.25,4.5],TIMBER,0xc08a5a,{rot:[Math.PI/2,0,0]})
    m.shape(new T.CylinderGeometry(.42,.36,1.0,14),[side*4.7,.5,4.9],TIMBER,0x8a5a38);snowPillow(m,[side*4.7,1.0,4.9],[.8,.2,.8],[0,0,0],random)
  }
  const n=30
  for(let i=0;i<=n;i++){
    const x=(i/n-.5)*11.6,q=(i%10)/10
    bulb(m,[x,5.05-.34*4*q*(1-q),4.15],[0xff9a3a,0xff5226,0xffc060][i%3],.062,.6)
  }
  addLamp(3994.6,0,y+5.6,1.35,.3)
}
function square(m:Mason,random:()=>number){
  // Bonfire.
  const y=surface(FIRE.s,FIRE.x);m.at(FIRE.x,y,-FIRE.s)
  for(let i=0;i<13;i++){const a=i/13*Math.PI*2;m.shape(new T.DodecahedronGeometry(.24+.05*random(),1),[Math.cos(a)*1.12,.10,Math.sin(a)*1.12],STONE,0xb7aea4,{rot:[random()*3,random()*3,0]})}
  for(let i=0;i<8;i++){
    const a=i/8*Math.PI*2+.2,c=Math.cos(a),s=Math.sin(a)
    m.rod([c*.86,.06,s*.86],[c*.05,1.36,s*.05],.082,TIMBER,0x5a3420,{seg:9,glow:1.5})
  }
  for(let i=0;i<22;i++)m.box([(random()-.5)*1.1,.10+.09*random(),(random()-.5)*1.1],[.16,.11,.16],LIGHT,0xff4a10,{rot:[random(),random()*3,random()],glow:random()*3-1.5})
  for(const a of [2.35,3.35,4.4]){
    const x=Math.cos(a)*2.75,z=Math.sin(a)*2.75
    m.shape(new T.CylinderGeometry(.25,.25,1.9,12),[x,.44,z],TIMBER,0xb07a4c,{rot:[Math.PI/2,-a,0]})
    for(const q of [-.6,.6])m.box([x-Math.sin(a)*q,.14,z+Math.cos(a)*q],[.42,.3,.3],TIMBER,0x7a4c2e,{rot:[0,-a,0]})
    snowPillow(m,[x,.64,z],[.42,.13,1.8],[0,-a,0],random)
  }
  addLamp(FIRE.s,FIRE.x,y+1.15,3.3,1.7,0xff7a22,1)
  // Ice lanterns: a ring of stacked snowballs around a candle.
  for(const [x,s] of [[4.3,3965.4],[-2.75,3955.2],[4.9,3954.6]] as const){
    const g=surface(s,x);m.at(x,g,-s)
    for(let k=0;k<4;k++)for(let i=0;i<8-k*2;i++){const a=(i+.5*k)/(8-k*2)*Math.PI*2,r=.33-.085*k;m.shape(new T.SphereGeometry(.125,9,7),[Math.cos(a)*r,.10+k*.185,Math.sin(a)*r],SNOW,SNOWY)}
    m.box([0,.24,0],[.13,.30,.13],LIGHT,GLOW,{glow:3});addLamp(s,x-Math.sign(x)*.25,g+.62,1.15,.55,0xff9234,.6)
  }
  // Two market stalls with striped, snow-weighted awnings.
  for(const [x,s,turn,a,b] of [[8.2,3948.5,-.72,0xc8301f,0xf6efe2],[-8.9,3948,.70,0x1d5f92,0xf6efe2]] as const){
    const g=surface(s,x);m.at(x,g,-s,turn)
    m.box([0,.52,0],[3.5,1.04,1.1],TIMBER,0xb07a4c,{glow:1.08});m.box([0,1.09,.05],[3.8,.12,1.4],TIMBER,0xe0a96e,{glow:1.2})
    for(const px of [-1.75,1.75])for(const pz of [-.75,.65])m.box([px,1.4,pz],[.13,2.9,.13],TIMBER,0x7a4c2e)
    for(let i=0;i<10;i++)m.box([-1.9+i*.422,2.80,.05],[.422,.07,2.3],PLASTER,i%2?a:b,{rot:[.30,0,0],glow:1.12})
    for(let i=0;i<10;i++)m.box([-1.9+i*.422,2.33,1.14],[.40,.36,.05],PLASTER,i%2?a:b,{glow:1.12})
    snowPillow(m,[0,2.88,-.10],[4.3,.42,2.2],[.30,0,0],random)
    m.box([0,2.26,.3],[.26,.34,.26],LIGHT,GLOW,{glow:3.2})
    const p=m.world(0,2.2,.6);addLamp(-p.z,p.x,p.y,1.15,.85)
    for(let i=0;i<9;i++)m.shape(new T.CylinderGeometry(.10,.085,.17,10),[-1.5+i*.37,1.24,.34+.1*(i%2)],PLASTER,[0xf4eadb,0xd0402a,0x2f6f9f,0xe8b24a][i%4],{glow:1.2})
    for(let i=0;i<5;i++)m.shape(new T.SphereGeometry(.15,10,8),[-1.3+i*.62,1.30,-.1],PLASTER,[0xd98a3c,0xc8602c,0xe6b45e][i%3],{glow:1.2})
  }
  // The tree: warm spiral, coloured globes, a carved star.
  const tx=-13.6,ts=3981,ty=surface(ts,tx),H=14.2
  m.at(tx,ty,-ts)
  for(let i=0;i<260;i++){
    const k=(i+.5)/260,a=k*Math.PI*2*10.5,r=.258*H*1.02*Math.pow(1-k*.94,.80)*.97+.06
    bulb(m,[Math.cos(a)*r,.13*H+k*.82*H,Math.sin(a)*r],i%5===2?0xff3a1c:i%7===3?0x2f8fff:0xff9c3a,.060,.4)
  }
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2+Math.PI/2;m.box([Math.cos(a)*.42,H*.985+Math.sin(a)*.42,0],[.95,.24,.14],LIGHT,0xffd884,{rot:[0,0,a],glow:3})}
  addLamp(ts,tx+2.2,ty+3.4,1.7,.85,0xffa040);addLamp(ts,tx+1.4,ty+H,1.0,1.3,0xffc060)
  // Garlands from the arch to the inn, two sagging lines above the square.
  m.frame.identity()
  for(const side of [-1,1]){
    let last:XYZ|undefined
    for(let i=0;i<=64;i++){
      const k=i/64,s=3938+k*56,x=side*(7.3-2.7*k),q=(k*4)%1
      const at:XYZ=[x,elevation(s)+5.9-.4*k-.85*4*q*(1-q),-s]
      if(last)m.rod(last,at,.018,STEEL,DARK,{seg:4})
      bulb(m,[at[0],at[1]-.10,at[2]],[0xff9a3a,0xffb24a,0xff4c22,0xffc868,0x3a9cff][i%5],.060,.3);last=at
    }
    for(const k of [.25,.5,.75]){const s=3938+k*56,x=side*(7.3-2.7*k);m.rod([x,elevation(s)-.3,-s],[x,elevation(s)+5.7-.4*k,-s],.055,TIMBER,0x7a4c2e)}
  }
}
/** Dark meltwater: Fresnel sky, lamp glints stretched by the current. */
function brook(env:Env){
  const p:number[]=[],u:number[]=[],ix:number[]=[],a=3664,n=122
  for(let i=0;i<=n;i++){
    const s=a+i*2,x=center(s)+halfWidth(s)+CREEK,y=surface(s,x)+Math.min(1.25,creekDepth(s)*.62)
    for(const side of [-1,1]){p.push(x+side*3.4,y,-s);u.push(side,s)}
    if(i<n){const k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2)}
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix)
  return new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...env.aerial,...lampUniforms,skyNoise:env.u.skyNoise,clock:env.u.clock,anchor:env.anchor},
    vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 at,eye;void main(){at=position;vec4 w=modelMatrix*vec4(position,1.);eye=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform highp sampler3D skyNoise;uniform samplerCube mountains;uniform float clock;varying vec3 at,eye;
      ${heaven}${lampCode}
      void main(){
        #include <logdepthbuf_fragment>
        vec3 e=normalize(eye);
        vec3 q=vec3(at.x*.09,clock*.06,at.z*.045+clock*.11);
        vec3 w=texture(skyNoise,q).rgb-.5,w2=texture(skyNoise,q*3.7).rgb-.5;
        vec3 n=normalize(vec3(w.x*.42+w2.x*.35,1.,w.y*.42+w2.y*.35));
        float f=.03+.97*pow(1.-max(0.,dot(n,e)),5.);
        vec3 r=reflect(-e,n);r.y=abs(r.y);
        vec3 c=vec3(.012,.035,.055)+heaven(r,mountains)*f;
        for(int i=0;i<lampCount;i++){vec3 d=normalize(lampAt[i].xyz-at);float s=max(0.,dot(normalize(vec3(r.x,r.y*.45,r.z)),normalize(vec3(d.x,d.y*.45,d.z))));c+=lampTint[i]*(pow(s,90.)*.5+pow(s,14.)*.022)*(f+.08);}
        gl_FragColor=vec4(c,1.);
      }`}))
}
/** Individual flakes wrapped around the eye. Lamps light the ones near them. */
function snowfall(env:Env){
  const count=2600,random=rng(3391),g=new T.BufferGeometry(),p=new Float32Array(count*3),k=new Float32Array(count)
  for(let i=0;i<count;i++){p.set([random(),random(),random()],i*3);k[i]=random()}
  g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('seed',new T.BufferAttribute(k,1))
  const u={clock:env.u.clock,anchor:env.anchor,rate:{value:0},height:{value:1080},...lampUniforms}
  const pts=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      attribute float seed;uniform float clock,rate,height;uniform vec3 anchor;varying vec3 tone;varying float a;
      ${lampCode}
      void main(){
        vec3 box=vec3(38.,17.,46.),eye=cameraPosition+anchor;
        vec3 q=position*box+vec3(clock*(1.1+seed),-clock*(1.5+1.3*seed),clock*.5);
        q.xz+=.35*vec2(sin(clock*1.7+seed*40.),cos(clock*1.3+seed*31.));
        q=mod(q-eye+box*vec3(.5,.42,.72),box)-box*vec3(.5,.42,.72)+eye;
        vec4 view=viewMatrix*vec4(q-anchor,1.);
        gl_Position=projectionMatrix*view;
        float far=-view.z;
        gl_PointSize=clamp(height*(.007+.013*seed*seed)/max(.3,far),1.2,height*.016);
        tone=vec3(.30,.36,.52)+warmLight(q,vec3(0.,0.,0.))*.9;
        a=step(seed,rate)*smoothstep(.5,2.2,far)*(1.-smoothstep(22.,33.,far));
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec3 tone;varying float a;void main(){
        #include <logdepthbuf_fragment>
        float r=length(gl_PointCoord-.5);gl_FragColor=vec4(tone,a*(1.-smoothstep(.16,.5,r))*.82);if(gl_FragColor.a<.01)discard;}`}))
  pts.frustumCulled=false;pts.renderOrder=70
  return {pts,u}
}
function chimneys(env:Env,at:T.Vector3[]){
  const each=16,g=new T.BufferGeometry(),p:number[]=[],k:number[]=[],random=rng(77)
  for(const v of at)for(let i=0;i<each;i++){p.push(v.x,v.y,v.z);k.push(i/each,random())}
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('seed',new T.Float32BufferAttribute(k,2))
  const u={clock:env.u.clock,height:{value:1080},billow:env.u.billow}
  const pts=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec2 seed;uniform float clock,height;varying float a,r;varying vec2 q;
      void main(){float t=fract(seed.x+clock*.075);vec3 p=position+vec3(t*t*5.2+.5*sin(t*7.+seed.y*9.)*t,t*6.4,-t*1.6);
        vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(height*(.45+2.3*t)/max(.5,-v.z),height*.34);
        a=smoothstep(0.,.12,t)*pow(1.-t,1.5);r=seed.y*6.3+t*1.4;q=seed;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform highp sampler3D billow;uniform float clock;varying float a,r;varying vec2 q;
      void main(){
        #include <logdepthbuf_fragment>
        vec2 d=gl_PointCoord-.5;float c=cos(r),s=sin(r);vec2 e=mat2(c,s,-s,c)*d;
        float n=texture(billow,vec3(e*.62+q,clock*.03+q.y)).r;
        float m=smoothstep(.5,.08,length(d)+.34*(.55-n));
        vec3 tint=mix(vec3(.23,.25,.36),vec3(1.15,.62,.36),clamp(.45-d.x*1.1-d.y*.5+.8*(n-.5),0.,1.));
        gl_FragColor=vec4(tint,m*a*.42);if(gl_FragColor.a<.004)discard;}`}))
  pts.frustumCulled=false;pts.renderOrder=61
  return {pts,u}
}
function bonfire(env:Env,noise:T.Data3DTexture){
  const y=surface(FIRE.s,FIRE.x),group=new T.Group(),time=env.u.clock
  const flame=new T.Mesh(new T.BoxGeometry(),new T.ShaderMaterial({uniforms:{volume:{value:noise},steam:{value:0},time},vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 rayOrigin,hitPoint;void main(){hitPoint=position;rayOrigin=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:vapour,transparent:true,depthWrite:false}))
  flame.scale.set(1.75,2.75,1.75);flame.position.set(FIRE.x,y+1.36,-FIRE.s);group.add(flame)
  const n=150,p:number[]=[],random=rng(515);for(let i=0;i<n;i++)p.push(random(),random(),random())
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  const height={value:1080}
  const sparks=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{time,height},vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float time,height;varying float v;void main(){float t=fract(position.y+time*(.17+.27*position.z));
        vec3 q=vec3((position.x-.5)*.8+t*(.9*sin(time*.9+position.x*31.)+.8*t),.7+t*5.4,(position.z-.5)*.8+t*.7*cos(time*.7+position.y*23.));
        v=(1.-t)*(.55+.45*sin(time*17.+position.x*90.));vec4 w=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*w;gl_PointSize=clamp(height*.022/max(.4,-w.z),1.4,7.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <logdepthbuf_pars_fragment>
      varying float v;void main(){
        #include <logdepthbuf_fragment>
        gl_FragColor=vec4(7.,1.9,.32,v*(1.-smoothstep(.12,.5,length(gl_PointCoord-.5))));}`}))
  sparks.position.set(FIRE.x,y,-FIRE.s);sparks.frustumCulled=false;group.add(sparks)
  return {group,height}
}
const inn=()=>paint(1536,300,c=>{
  const g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#6b3f22');g.addColorStop(1,'#4c2b17')
  c.fillStyle=g;c.fillRect(0,0,1536,300)
  c.strokeStyle='#2c190d55';for(let i=0;i<34;i++){c.lineWidth=1+i%3;c.beginPath();c.moveTo(0,i*9);c.bezierCurveTo(500,i*9+9*Math.sin(i),1000,i*9-8*Math.cos(i),1536,i*9+4);c.stroke()}
  c.strokeStyle='#ffd598';c.lineWidth=9;c.strokeRect(20,20,1496,260)
  c.shadowColor='#ffb45a';c.shadowBlur=26;c.fillStyle='#fff0d0';c.textAlign='center';c.textBaseline='middle'
  c.font='900 176px "Songti SC",serif';c.fillText('大肥鱼热汤屋',768,158)
})
export function plaza(world:T.Group,maps:Materials,env:Env,noise:T.Data3DTexture){
  const material=craft(maps,env),random=rng(12029),smoke:T.Vector3[]=[]
  const chunks:{from:number,to:number,mesh:T.Mesh}[]=[]
  const all=new T.Group();world.add(all)
  const seal=(m:Mason,from:number,to:number)=>chunks.push({from,to,mesh:m.seal(all)})
  function* build(){
    for(const [a,b] of [[3640,3720],[3720,3790],[3790,3860],[3860,3935],[3935,3975]]){
      const m=new Mason(material)
      for(const h of houses)if(h.s>=a&&h.s<b)chalet(m,h,random,smoke)
      if(a===3720)bridge(m,random)
      if(a===3935)square(m,random)
      seal(m,a,b);yield (b-3640)/360
    }
    const m=new Mason(material);soupFront(m,random,smoke);seal(m,3975,4000)
    const sign=new T.Mesh(new T.PlaneGeometry(6.6,1.29),new T.MeshBasicMaterial({map:inn()}))
    sign.material.color.setScalar(1.2);sign.position.set(0,elevation(4000)+4.35,-3995.55);all.add(sign)
    yield 1
  }
  const water=brook(env),flakes=snowfall(env),vents={current:undefined as ReturnType<typeof chimneys>|undefined}
  const fire=bonfire(env,noise)
  world.add(water,flakes.pts,fire.group);fire.group.traverse(o=>o.layers.set(1))
  function finish(){const v=chimneys(env,smoke);vents.current=v;world.add(v.pts)}
  function update(s:number,room:boolean,height:number){
    all.visible=s>3400
    for(const c of chunks){
      // The side wings would brick up the baked windows, so they exist outdoors only.
      c.mesh.visible=c.to>s-46&&c.from<s+265&&!(room&&(c.from<3975&&s<3999||c.from>=3975&&s>3900))
      c.mesh.castShadow=c.to>s-30&&c.from<s+72
    }
    water.visible=s>3500&&s<3925&&!room
    // Light flurries on the mountain, a proper evening fall over the village.
    flakes.pts.visible=!room&&s>6
    flakes.u.rate.value=.16+.84*ease(3380,3640,s)
    flakes.u.height.value=height
    if(vents.current){vents.current.pts.visible=s>3480&&!room;vents.current.u.height.value=height}
    fire.group.visible=s>3760&&!room;fire.height.value=height
  }
  return {build,finish,update}
}
