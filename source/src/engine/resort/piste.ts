import * as T from 'three'
import {BRIDGE,FINISH,ICE_IN,ICE_OUT,gates,kickers,railLift,rails,spread} from '../course'
import {center,lane,lineX,surface,type Skier} from '../slope'
import {Fittings,paint,v,type Batch} from './batches'

const RED=0xef211b,BLUE=0x0056ee,INK=0x152b3c,CREAM=0xfff2d8,POLE=0xdcdad0
const icon=(c:CanvasRenderingContext2D,x:number,y:number,r:number)=>{
  c.save();c.translate(x,y);c.scale(r,r)
  c.fillStyle='#fff9e9'
  c.beginPath()
  for(const [u,w] of [[-1,.47],[-.26,-.7],[.081,-.19],[.36,-.46],[1,.47],[.48,.47],[.31,.12],[.06,.41],[-.26,-.11],[-.523,.47]])c.lineTo(u,w)
  c.closePath();c.fill();c.restore()
}
function pennant(){
  const map=paint(512,256,c=>{
    c.fillStyle='#faf8ee';c.fillRect(0,0,512,256)
    c.fillStyle='#c3d3ed';c.fillRect(7,0,8,256);c.fillRect(500,0,7,256)
    c.fillStyle='#bdc9df';c.fillRect(0,223,512,7)
  })
  const cloth=new T.MeshBasicMaterial({map,side:T.DoubleSide})
  return cloth
}
function signMap(text:string,start:boolean){
  return paint(1024,256,c=>{
    c.fillStyle=start?'#102d45':'#553326';c.fillRect(0,0,1024,256)
    for(let i=0;i<64;i++){
      c.fillStyle=i%3===0?'#fff1d70a':'#070f190a'
      c.fillRect(0,4*i,1024,1+i%3)
    }
    c.fillStyle='#f09043'
    c.fillRect(0,235,1024,21)
    if(start){
      for(let i=0;i<4;i++)for(let j=0;j<6;j++){
        if((i+j)%2===1)continue
        c.fillStyle=text==='终点'?'#f1ede0':'#ff6531'
        c.fillRect(i*40,j*40,40,40)
        c.fillRect(1024-i*40-40,j*40,40,40)
      }
      icon(c,292,120,69)
    }else{
      c.lineWidth=5;c.strokeStyle='#f5d7a677';c.strokeRect(15,14,994,207)
    }
    c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff6e7'
    const main=text==='终点'?'终 点':text==='雪境'?'雪 境':text
    c.font='800 '+(start?143:text.length>=7?104:133)+'px system-ui,"PingFang SC"'
    c.fillText(main,start?577:512,119,start?506:900)
  })
}
function flagMaterial(time:{value:number},last:{value:number},pulse:{value:number}){
  const m=pennant()
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{raceTime:time,lastPass:last,snap:pulse})
    s.vertexShader='uniform float raceTime,lastPass,snap;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      float station=-instanceMatrix[3].z;
      float free=sin(3.14159*uv.x);
      float flick=snap*(1.-smoothstep(1.,3.,abs(station-lastPass)));
      transformed.z+=free*(.095*sin(5.*uv.x+raceTime*4.7+station)+flick*.55);
      transformed.y+=free*.039*sin(6.5*uv.x+raceTime*3.5+station);
    `)
    s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 pos=vec2(vMapUv.x-.5,(vMapUv.y-.5)*.716);
      float a=abs(pos.x+.05)*1.39-.172+pos.y;
      float b=abs(pos.x-.096)*1.31-.10+pos.y;
      float white=(1.-smoothstep(-.012,.001,min(a,b)))*smoothstep(-.143,-.139,pos.y);
      white*=smoothstep(-.177,-.166,min(a,b));
      white=max(white,1.-smoothstep(.013,.017,abs(vMapUv.y-.111)));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.83,1.74,1.58),white);
      diffuseColor.rgb*=.92+.08*sin(31.3*vMapUv.x+vMapUv.y*2.2);
    `)
  }
  return m
}
function safetyMesh(time:{value:number}){
  const m=new T.MeshBasicMaterial({transparent:true,opacity:.91,side:T.DoubleSide,depthWrite:false})
  m.onBeforeCompile=s=>{
    s.uniforms.clock=time
    s.vertexShader='uniform float clock; varying vec2 screenUV;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      screenUV=uv;
      float pinned=sin(3.14159*uv.x)*(.14+.86*uv.y);
      transformed.z+=pinned*(.12*sin(instanceMatrix[3].z*.45+uv.x*6.+clock*2.04)+.115);
      transformed.y-=.115*pinned;
    `)
    s.fragmentShader='varying vec2 screenUV;\n'+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 grid=screenUV*vec2(34.,11.);
      vec2 d=abs(fract(grid-.5)-.5);
      vec2 aa=max(vec2(.012),.59*fwidth(grid));
      vec2 strands=1.-smoothstep(vec2(.065)-aa,vec2(.065)+aa,d);
      float edge=min(screenUV.y,1.-screenUV.y);
      float web=mix(max(strands.x,strands.y),.39,smoothstep(.21,.85,max(aa.x,aa.y)));
      float band=1.-smoothstep(.035,.049,edge);
      diffuseColor.a*=mix(.11+.78*web,1.,band);
      diffuseColor.rgb=vec3(1.82,.108,.008)*(1.+band*.23);
    `)
  }
  return m
}

export function pistes(f:Fittings,time:{value:number}){
  const last={value:-100},pulse={value:0}
  const flags=f.batch(new T.PlaneGeometry(1,1,8,2),flagMaterial(time,last,pulse))
  const net=f.batch(new T.PlaneGeometry(1,1,6,2),safetyMesh(time),false,159)
  const painted=new Map<string,Batch>()
  function sign(text:string,s:number,x:number,w:number,h:number,y:number,start=false) {
    let face=painted.get(text)
    if(!face){
      face=f.batch(new T.PlaneGeometry(),new T.MeshBasicMaterial({map:signMap(text,start)}),false,167)
      painted.set(text,face)
    }
    const p=v(x,y,-s)
    f.wood.solid(p,w+.16,h+.17,.233,0xa78766)
    f.bars.solid(v(x,y+h*.5+.128,-s),w+.3,.124,.341,0xf0f5ff)
    face.solid(v(x,y,-s+.121),w,h,1,0xffffff)
    if(!start){
      for(const side of [-1,1]){
        const postX=x+side*w*.351,base=surface(s,postX)-.36
        f.wood.solid(v(postX,(y+base)/2,-s-.122),.166,Math.max(.22,y-base),.16,0xe0af76)
      }
    }
  }
  function arch(s:number,title:string){
    const x=center(s),y=surface(s,x)
    const span=s===FINISH?7.7:6.36
    sign(title,s,x,span*2+.33,1.62,y+5.89,true)
    for(const side of [-1,1]){
      const k=x+side*span
      f.rods.rod(v(k,y-.61,-s),v(k,y+6.6,-s),.21,0x3f5062)
      f.bars.solid(v(k,y+1.617,-s),.89,3.84,.814,side<0?RED:BLUE)
      for(let j=0;j<3;j++)
        f.bars.solid(v(k,y+3.078+j*.147,-s),.892,.058,.817,CREAM)
      f.rods.rod(v(k,y+3.48,-s),v(k-side*1.45,y+5.32,-s),.108,INK)
      f.bolts.rod(v(k,y+6.63,-s),v(k,y+7.13,-s),.124,POLE)
      f.lights.solid(v(k,y+6.89,-s+.08),.22,.27,.263,0xff5004)
    }
  }
  function gate(g:typeof gates[number]){
    for(const side of [-1,1]){
      const x=center(g.s)+g.x+side*g.half,c=g.red?RED:BLUE
      const outer=x+side*1.393
      const y=Math.max(surface(g.s,x),surface(g.s,outer))
      for(const u of [x,outer]){
        f.rods.rod(v(u,surface(g.s,u)-.127,-g.s),v(u,y+2.269,-g.s),.034,c)
        f.bolts.rod(v(u,y+2.087,-g.s),v(u,y+2.254,-g.s),.038,CREAM)
      }
      flags.solid(v((x+outer)/2,y+1.354,-g.s),1.391,.946,1,c)
    }
  }
  function fence(a:number,b:number,side:number,guide:(s:number)=>number,panel=true){
    const n=Math.ceil((b-a)/(panel?4.25:7))
    let prev:T.Vector3|undefined
    for(let j=0;j<=n;j++){
      const s=a+(b-a)*j/n,x=guide(s)
      const foot=v(x,surface(s,x),-s),m=panel?1.32:1.01
      f.wood.solid(v(x,foot.y+.612,-s),.101,m+.52,.113,0xccac95,side*.051)
      f.bars.solid(v(x-side*.042,foot.y+m+.148,-s),.13,.211,.129,panel?0xfc541e:RED)
      f.bars.solid(v(x-side*.049,foot.y+m+.28,-s),.141,.054,.142,0xfefaff)
      if(prev){
        const off=v(0,.12,0)
        if(panel)net.panel(prev.clone().add(off),foot.clone().add(off),1.21,0xffffff)
        else for(const y of [.52,1.02])f.wire.rod(prev.clone().add(v(0,y,0)),foot.clone().add(v(0,y,0)),.029,0xf07434)
      }
      prev=foot
    }
  }
  function* build(){
    arch(17,'雪境');arch(FINISH,'终点')
    for(const g of gates)gate(g)
    yield .08
    for(let s=21;s<3920;s+=81){
      for(const side of [-1,1]){
        const b=Math.min(3926,s+81)
        const near=s<305||s>=1450&&s<1964||s>3100||s>2100&&s<2750
        const screen=near||Math.sin(s*.012)*side>0
        if(side<0&&s<ICE_OUT+2&&b>ICE_IN-2){
          if(s<ICE_IN-2)fence(s,ICE_IN-2,side,k=>center(k)+side*(lane(k)-.327),screen)
          if(b>ICE_OUT+2)fence(ICE_OUT+2,b,side,k=>center(k)+side*(lane(k)-.327),screen)
        }else fence(s,b,side,k=>center(k)+side*(lane(k)-.327),screen)
      }
      if((s-21)%405===0)yield .13+.57*s/3926
    }
    for(const side of [-1,1]){
      if(side===1)fence(1602,1854,side,s=>center(s)+side*(spread(s)-5.59),false)
    }
    for(const [s,name] of [[1000,'3.0 km'],[2000,'2.0 km'],[3000,'1.0 km'],[3827,'大肥鱼热汤屋 →']] as const){
      const x=center(s)+lane(s)-.25
      sign(name,s,x,4.71,1.22,surface(s,x)+2.92)
    }
    for(const side of [-1,1]){
      const x=center(1517)+side*5.61
      sign(side<0?'← 冰川近道':'雪桥飞跃 →',1517,x,5.71,1.45,surface(1517,x)+3.89)
    }
    yield .77
    for(const k of [...kickers,{s:BRIDGE,run:25}]){
      const branch=k.s===BRIDGE?'bridge':'open'
      for(const side of [-1,1]){
        for(let j=0;j<=5;j++) {
          const s=k.s-j*k.run/5
          const x=lineX(s,branch)+side*(k.s===BRIDGE?4.69:6.03)
          const a=surface(s,x)
          f.rods.rod(v(x,a-.18,-s),v(x,a+1.166,-s),.049,0x124f9a)
          f.bars.solid(v(x,a+1.041,-s),.132,.312,.114,0xff6b19)
          if(j===0)flags.solid(v(x+side*.78,a+.884,-s),1.43,.52,1,0xff5013)
        }
      }
    }
    for(const r of rails){
      const arc=(s:number)=>{
        const x=center(s)+r.offset
        return v(x,surface(s,x)+railLift(s,r),-s)
      }
      const n=Math.ceil((r.end-r.start)/1.55)
      for(let j=0;j<n;j++){
        const s=r.start+(r.end-r.start)*j/n,next=r.start+(r.end-r.start)*(j+1)/n
        const a=arc(s),b=arc(next)
        const dir=b.clone().sub(a),m=a.clone().lerp(b,.5)
        const yaw=-Math.atan2(dir.x,-dir.z),pitch=Math.atan2(dir.y,Math.hypot(dir.x,dir.z))
        f.planks.solid(m.clone().add(v(0,-.27,0)),1.344,.366,dir.length()+.066,0xffdeb1,0,pitch,yaw)
        f.bars.solid(m.clone().add(v(0,-.058,0)),1.489,.109,dir.length()+.048,0x8295a6,0,pitch,yaw)
        for(const edge of [-1,1]){
          const hue=[0xd22a38,0xf46c19,0xffb82c,0x268988,0x196ab9,0x5c459b][Math.min(5,Math.floor(j/n*6))]
          f.bars.solid(m.clone().add(v(edge*.555,.009,0)),.176,.025,dir.length()+.025,hue,0,pitch,yaw)
          f.bars.solid(m.clone().add(v(edge*.424,.009,0)),.035,.027,dir.length()+.021,0xf8efe2,0,pitch,yaw)
        }
        for(const side of [-1,1]){
          const d=v(side*.71,-.146,0)
          f.rods.rod(a.clone().add(d),b.clone().add(d),.091,j%5===0?0xffcb36:0xd83c14)
        }
        if(j%3===0)f.bars.solid(a.clone().add(v(0,-.68,0)),1.02,1.25,.238,INK)
      }
      const x=center(r.start)+r.offset+4.04
      sign('磨杆',r.start-4,x,2.42,.72,surface(r.start-4,x)+1.54)
    }
    yield .89
    for(const [s0,s1] of [[BRIDGE-22,BRIDGE],[BRIDGE+44,BRIDGE+98]]) {
      const n=Math.ceil((s1-s0)/.63)
      const pos=(s:number)=>{
        const x=lineX(s,'bridge')
        return v(x,surface(s,x),-s)
      }
      for(let i=0;i<n;i++){
        const s=s0+(s1-s0)*i/n,b=s0+(s1-s0)*(i+1)/n
        const a=pos(s),d=pos(b).sub(a)
        const pitch=Math.atan2(d.y,-d.z)
        f.wood.solid(a.clone().addScaledVector(d,.5).add(v(0,-.093,0)),10.11,.224,d.length()-.011,0xe5c8a7,0,pitch)
        if(i%7===0){
          for(const side of [-1,1]) {
            const x=a.x+side*4.971
            f.wood.solid(v(x,a.y-.67,-s),.25,4.84,.267,0xfce5c1)
            f.bars.solid(v(x,a.y+1.47,-s),.266,.411,.272,RED)
          }
        }
      }
    }
    yield 1
  }
  function update(p:Skier) {
    last.value=gates[p.lastGate]?.s??-100
    pulse.value=Math.max(0,1-(p.elapsed-p.lastPassAt)*3)
  }
  return {build,update}
}
