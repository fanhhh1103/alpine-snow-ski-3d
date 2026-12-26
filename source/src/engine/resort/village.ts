import * as T from 'three'
import {LIP,decks} from '../course'
import {center,lane,rng,surface} from '../slope'
import {addLamp} from '../lamps'
import {Fittings,v} from './batches'

const dark=0x3a3133, slate=0x32445b,white=0xf6f9ff
export function* hamlets(f:Fittings){
  const random=rng(837424)
  const spire=f.batch(new T.CylinderGeometry(.038,1,1,8),new T.MeshStandardMaterial({color:0x445568,metalness:.51,roughness:.61}))
  const bunt=f.batch(new T.ConeGeometry(1,1,4),new T.MeshLambertMaterial({side:T.DoubleSide}),false,179)
  const triangle=new T.BufferGeometry()
  triangle.setAttribute('position',new T.Float32BufferAttribute([-.5,0,.5,.5,0,.5,0,1,.5,.5,0,-.5,-.5,0,-.5,0,1,-.5],3))
  triangle.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,.5,1,0,0,1,0,.5,1],2))
  triangle.computeVertexNormals()
  const gable=f.batch(triangle,new T.MeshLambertMaterial({map:f.maps.spruce,side:T.DoubleSide}))
  function chalet(s:number,x:number,w:number,d:number,h:number,tower=false){
    const y=surface(s,x)
    const wood=random()<.5?0xb26942:0xe8c299
    const trim=random()<.49?0x842b29:0x1a5160
    f.wood.solid(v(x,y+h*.5-1.1,-s),w,h+2.2,d,wood)
    f.bars.solid(v(x,y-.43,-s),w+.21,1.31,d+.21,0x6a6876)
    for(const sign of [-1,1]){
      const rx=x+sign*(w*.25+.138)
      f.bars.solid(v(rx,y+h+w*.121,-s),w*.56+.79,.266,d+1.26,trim,-sign*.477)
      f.bars.solid(v(rx,y+h+w*.121+.222,-s),w*.56+.823,.318,d+1.385,white,-sign*.477)
      f.planks.solid(v(x+sign*(w*.5-.096),y+h*.5,-s),.217,h+.37,d+.078,0x6e4330)
    }
    gable.solid(v(x,y+h-.19,-s),w,w*.284,d+.01,0xdba06b)
    f.planks.solid(v(x,y+h-.079,-s),w+.282,.204,d+.21,0xffdab3)
    if(h>4.8) {
      f.wood.solid(v(x,y+h*.51,-s+d*.5+.287),w+.244,.213,1.02,0xd9a66c)
      f.bars.solid(v(x,y+h*.51+.689,-s+d*.5+.736),w+.244,.098,.127,trim)
      f.bars.solid(v(x,y+h*.51+.768,-s+d*.5+.736),w+.26,.068,.153,white)
      for(let i=-4;i<=4;i++)f.wood.solid(v(x+w*i/8,y+h*.51+.38,-s+d*.5+.746),.093,.741,.097,0xe3b17d)
    }
    const chimneyX=x+w*.26
    f.bars.solid(v(chimneyX,y+h+1.12,-s-1),.66,2.55,.62,0x824739)
    f.bars.solid(v(chimneyX,y+h+2.46,-s-1),.91,.194,.94,white)
    const tiers=h>5.4?2:1
    for(let j=0;j<tiers;j++)for(const side of [-1,1]){
      const winY=y+h*(j+.52)/tiers
      const winX=x+side*w*.272,winZ=-s+d*.5+.04
      f.bars.solid(v(winX,winY,winZ),1.52,1.58,.119,trim)
      f.lights.solid(v(winX,winY,winZ+.072),1.12,1.25,.036,0xffbb5a)
      f.bars.solid(v(winX,winY,winZ+.111),.069,1.22,.071,dark)
      f.bars.solid(v(winX,winY+.092,winZ+.127),1.15,.08,.063,dark)
      f.bars.solid(v(winX,winY-.735,winZ+.107),1.61,.146,.298,white)
      for(const offset of [-1,1]){
        const px=x+side*(w*.5+.054),pz=-s+d*.244*offset
        f.bars.solid(v(px,winY,pz),.116,1.48,1.4,trim)
        f.lights.solid(v(px+side*.067,winY,pz),.04,1.143,1.104,0xffb94a)
        f.bars.solid(v(px+side*.112,winY,pz),.06,1.21,.08,dark)
        f.bars.solid(v(px+side*.115,winY,pz),.066,.066,1.14,dark)
      }
    }
    f.planks.solid(v(x,y+1.24,-s+d*.5+.027),1.53,2.51,.128,0x665042)
    if(tower){
      f.wood.solid(v(x,y+h+3.86,-s),3.15,7.8,3.15,0xefe1bc)
      for(const side of [-1,1]){
        f.lights.solid(v(x+side*1.587,y+h+6.11,-s),.14,1.76,1.31,0xffd872)
        f.lights.solid(v(x,y+h+6.11,-s+side*1.587),1.31,1.76,.14,0xffd872)
      }
      spire.solid(v(x,y+h+10.5,-s),2.91,6.43,2.91,slate)
      f.rods.rod(v(x,y+h+13.31,-s),v(x,y+h+14.9,-s),.053,dark)
      f.lights.solid(v(x,y+h+14.78,-s),.27,.271,.27,0xffde86)
    }
  }
  for(const [i,s] of decks.entries()){
    const side=i%2===0?1:-1
    const x=center(s)+side*(lane(s)+3.8),y=surface(s,x)+1.43
    f.wood.solid(v(x,y,-s),6.26,.44,10.66,0xb99065)
    f.bars.solid(v(x,y+.29,-s),6.47,.164,10.72,white)
    for(const corner of [-1,1]){
      const xx=x+corner*2.88
      for(const dz of [-4.86,0,4.86]){
        f.wood.solid(v(xx,y-2.37,-s+dz),.229,7.64,.228,0xb08969)
      }
      f.wood.solid(v(xx,y+1.46,-s),.191,.143,10.54,0x94694a)
      f.wood.solid(v(x,y+1.46,-s+corner*4.86),6.13,.137,.177,0xc69869)
    }
    f.bars.solid(v(x,y+1.26,-s),2.83,.262,.77,0xaa4422)
    for(const tx of [-1,1])f.wood.solid(v(x+tx,y+.849,-s),.133,.93,.49,0x93785f)
  }
  yield .21
  // The old cliff jump passes directly above this occupied lodge.
  chalet(LIP+25,center(LIP+25),7.1,6.385,3.01)
  for(let i=0;i<9;i++){
    const s=2404+i*76
    chalet(s,center(s)+(i%2===0?1:-1)*(lane(s)+19+random()*22),7.6,5.71,4.16)
  }
  for(let row=0;row<3;row++){
    for(let i=0;i<23;i++) {
      const s=3121+i*34.45+random()*4.11+6*row
      for(const side of [1,-1]){
        const x=center(s)+side*(lane(s)+8.01+13.08*row+random()*4.95)
        // Phase 5 owns the last 350 m of street frontage; only roofs beyond remain.
        const tall=row===0&&i%7===3&&side===-1
        const [w,d,h]=[6.62+random()*4.1,6.471+random()*4.68,3.39+random()*3.14]
        if(s>3636&&row<2)continue
        if(s>3636&&s>3930)continue
        chalet(s,x+(s>3636?side*9:0),w,d,h,tall)
      }
    }
    yield .37+row*.21
  }
  for(let s=3124;s<3910;s+=34)for(const side of [-1,1]){
    const x=center(s)+side*(lane(s)+.97)
    const y=surface(s,x)
    const arm=x-side*1.36
    f.rods.rod(v(x,y-.32,-s),v(x,y+4.27,-s),.075,slate)
    f.rods.rod(v(x,y+4.067,-s),v(arm,y+4.517,-s),.06,slate)
    f.bars.solid(v(arm,y+4.455,-s),.597,.12,.58,dark)
    f.lights.solid(v(arm,y+4.08,-s),.303,.625,.309,0xffbc5c)
    addLamp(s,arm,y+4.05,1.25,1.0)
    f.bars.solid(v(arm,y+3.755,-s),.436,.089,.419,dark)
    f.bars.solid(v(arm,y+4.556,-s),.584,.103,.57,white)
    for(const a of [-1,1])f.bars.solid(v(arm+.146*a,y+4.09,-s+.157),.036,.62,.038,slate)
  }
  for(const s of [3163,3314,3446,3576,3718,3852,3912,3951]){
    const c=center(s),edge=lane(s)+.96
    let last
    for(let j=0;j<=24;j++){
      const t=j/12-1,x=c+edge*t,y=surface(s,c)+6.13+1.94*t*t
      const p=v(x,y,-s)
      if(j===0||j===24)f.wood.solid(v(x,y-4.5,-s),.146,9.46,.144,0xb7865f)
      if(last)f.wire.rod(last,p,.025,0x252433)
      last=p
      f.lights.solid(v(x,y-.092,-s),.102,.153,.102,0xffc267)
      bunt.solid(v(x,y-.485,-s),.34,.839,.047,[0xdd2f26,0x156ab6,0xffbf28,0xfaf6ec][j%4],Math.PI)
    }
  }
  yield 1
}
