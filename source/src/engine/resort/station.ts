import * as T from 'three'
import {PAD,center,elevation,rng,surface} from '../slope'
import {addLamp} from '../lamps'
import type {Materials} from '../gi/assets'
import {paint} from './batches'
import {GLASS,LIGHT,Mason,PLASTER,SNOW,STEEL,STONE,TIMBER,clothMaterial,craft,flake,glassMaterial,type Env,type XYZ} from './mason'

// Summit terminal. A cantilevered timber wing over a glass hall, a 7.4 m
// bull wheel under the roof, a 6.6 m drive wheel in the bay facing the run.
// The line leaves on the bearing of the sunset, over the first gates.
const YAW=.42,S0=48,X0=33.5
const deck=elevation(S0)+PAD+5.4
const sin=Math.sin(YAW),cos=Math.cos(YAW)
const WOOD=0xffe2bd,DARK=0x2a3440,RED=0xc92a1c,WHITE=0xf2f4f8,IRON=0x55626f,SNOWY=0xffffff
/** Local metres to absolute world. */
const place=(x:number,y:number,z:number)=>new T.Vector3(X0+x*cos+z*sin,deck+y,-S0-x*sin+z*cos)

const HUB:XYZ=[0,7.15,-6],R=3.7
const line=(()=>{
  // Along-line distance, measured from the hub, and carrier height.
  const reach=[0,13,42,132,300,512,770,980]
  return reach.map((a,i)=>{
    const p=place(0,0,HUB[2]-a)
    const ground=surface(-p.z,p.x)
    const lift=[0,0,20.5,29,29,31,34,40][i]
    return {a,x:p.x,z:p.z,ground,y:i<2?deck+HUB[1]:ground+lift}
  })
})()
const L=line.at(-1)!.a
function height(a:number){
  let i=1
  while(i<line.length-1&&a>line[i].a)i++
  const p=line[i-1],q=line[i],k=(a-p.a)/(q.a-p.a)
  return p.y+(q.y-p.y)*k-4*k*(1-k)*(i===1?0:(q.a-p.a)*.021)
}
const roofY=(x:number)=>17.6-8.3*Math.pow(Math.min(1.2,Math.abs(x)/14.4),1.75)

function flagMap(tone:string,band:string,ink='#fff8ea'){
  return paint(256,768,c=>{
    const g=c.createLinearGradient(0,0,0,768);g.addColorStop(0,tone);g.addColorStop(1,band)
    c.fillStyle=g;c.fillRect(0,0,256,768)
    c.fillStyle='#ffffff12';for(let i=0;i<150;i++)c.fillRect(0,i*5.2,256,1.4)
    c.fillStyle=ink
    c.save();c.translate(128,190);c.scale(82,82);c.beginPath()
    for(const [x,y] of [[-1,.47],[-.26,-.7],[.081,-.19],[.36,-.46],[1,.47],[.48,.47],[.31,.12],[.06,.41],[-.26,-.11],[-.523,.47]])c.lineTo(x,y)
    c.closePath();c.fill();c.restore()
    c.font='800 104px "Songti SC",serif';c.textAlign='center'
    c.fillText('雪',128,420);c.fillText('境',128,545)
    c.fillRect(32,640,192,7);c.fillRect(32,658,192,3)
  })
}
function board(text:string,sub:string){
  return paint(1024,220,c=>{
    c.fillStyle='#1b2c3b';c.fillRect(0,0,1024,220)
    c.strokeStyle='#e7c793';c.lineWidth=5;c.strokeRect(13,13,998,194)
    c.fillStyle='#ffeccb';c.textAlign='center';c.textBaseline='middle'
    c.font='800 118px "Songti SC",serif';c.fillText(text,512,94)
    c.font='600 32px system-ui,"PingFang SC"';c.fillStyle='#d9b981';c.fillText(sub,512,177)
  })
}
function gondola(material:T.Material){
  const m=new Mason(material)
  // Hanger, spring box and grip.
  m.box([0,.02,0],[.22,.26,.62],STEEL,DARK)
  m.rod([0,-.05,0],[.34,-.42,0],.058,STEEL,WHITE);m.rod([.34,-.42,0],[.34,-1.2,0],.058,STEEL,WHITE)
  m.rod([.34,-1.2,0],[0,-1.5,0],.058,STEEL,WHITE)
  m.box([0,-1.56,0],[1.3,.10,1.5],STEEL,DARK,{r:.04})
  m.box([0,-1.70,0],[1.72,.20,2.0],STEEL,WHITE,{r:.10,seg:2})
  m.box([0,-2.30,0],[1.86,1.16,2.14],GLASS,0x8a6a4c,{r:.26,seg:3,glow:.62})
  m.box([0,-3.12,0],[1.92,.80,2.2],STEEL,RED,{r:.25,seg:3})
  m.box([0,-2.79,0],[1.95,.075,2.23],STEEL,WHITE,{r:.03})
  m.box([0,-3.52,0],[1.3,.10,1.6],STEEL,DARK,{r:.03})
  for(const x of [-.93,.93])for(const z of [-.34,.34])m.box([x,-2.32,z],[.035,1.1,.05],STEEL,DARK)
  for(const z of [-1.075,1.075])for(const x of [-.62,.62])m.box([x,-2.32,z],[.05,1.1,.035],STEEL,DARK)
  for(const x of [-1.03,1.03])for(const z of [-.62,-.42,.42,.62])m.box([x,-2.95,z],[.12,.62,.05],STEEL,WHITE)
  m.box([0,-1.575,0],[1.25,.10,1.4],SNOW,SNOWY,{r:.05})
  return m.geometry()
}
/** The same cabin past eighty metres: seven boxes, same silhouette and glow. */
function gondolaAfar(material:T.Material){
  const m=new Mason(material)
  m.box([.12,-.75,0],[.12,1.55,.12],STEEL,WHITE);m.box([0,-1.66,0],[1.74,.28,2.02],STEEL,WHITE)
  m.box([0,-2.30,0],[1.86,1.10,2.14],GLASS,0x8a6a4c,{glow:.62});m.box([0,-3.14,0],[1.90,.78,2.18],STEEL,RED)
  m.box([0,-2.79,0],[1.95,.075,2.23],STEEL,WHITE);m.box([0,-2.32,0],[1.88,1.1,.07],STEEL,DARK);m.box([0,.02,0],[.22,.26,.62],STEEL,DARK)
  return m.geometry()
}
function wheel(material:T.Material,radius:number,spokes:number,tone:number){
  const m=new Mason(material)
  m.shape(new T.TorusGeometry(radius,.17,8,64),[0,0,0],STEEL,tone)
  m.shape(new T.TorusGeometry(radius*.93,.10,6,64),[0,0,.13],STEEL,WHITE)
  m.shape(new T.TorusGeometry(radius*.93,.10,6,64),[0,0,-.13],STEEL,WHITE)
  m.shape(new T.TorusGeometry(radius*.46,.09,6,44),[0,0,0],STEEL,tone)
  m.rod([0,0,-.42],[0,0,.42],.52,STEEL,DARK,{seg:28});m.rod([0,0,-.5],[0,0,.5],.24,STEEL,0xd9a246,{seg:20})
  for(let i=0;i<spokes;i++){
    const a=i*2*Math.PI/spokes,x=Math.cos(a),y=Math.sin(a)
    m.beam([x*.45,y*.45,0],[x*radius*.95,y*radius*.95,0],.15,.34,STEEL,i%spokes===0?0xffc23c:tone)
    for(const s of [-1,1]){
      const b=a+s*Math.PI/spokes
      m.rod([x*radius*.46,y*radius*.46,0],[Math.cos(b)*radius*.93,Math.sin(b)*radius*.93,0],.045,STEEL,WHITE,{seg:6})
    }
    m.shape(new T.CylinderGeometry(.06,.06,.36,8),[x*.38,y*.38,0],STEEL,0xd9a246,{rot:[Math.PI/2,0,0]})
  }
  return new T.Mesh(m.geometry(),material)
}

export function summitStation(world:T.Group,maps:Materials,env:Env){
  const material=craft(maps,env),glass=glassMaterial(env),random=rng(90417)
  const group=new T.Group();world.add(group)
  const m=new Mason(material)
  m.frame.makeRotationY(YAW).setPosition(X0,deck,-S0)
  const panes:T.BufferGeometry[]=[]
  const pane=(a:XYZ,b:XYZ,c:XYZ,d:XYZ)=>{
    const g=new T.BufferGeometry(),p=[a,b,c,a,c,d].map(v=>new T.Vector3(...v).applyMatrix4(m.frame))
    g.setAttribute('position',new T.Float32BufferAttribute(p.flatMap(v=>v.toArray()),3))
    g.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1],2))
    g.computeVertexNormals();panes.push(g)
  }
  // Plinth: battered stone, piers and a snow apron.
  m.box([0,-14,0],[25.6,28,38],STONE,0x9b958e,{glow:.6})
  for(const y of [-3.4,-8.2,-13]){m.box([0,y,0],[26.1,.42,38.5],STONE,0xe0dad0,{glow:1});m.box([0,y+.25,0],[26.0,.12,38.4],SNOW,SNOWY,{r:.05})}
  for(let i=0;i<7;i++)m.box([-13.3,-14,-17.4+i*5.8],[1.3,28,1.6],STONE,0xd2ccc4,{rot:[0,0,-.055]})
  m.box([-1.6,.02,0],[29.4,.34,39.4],TIMBER,WOOD,{glow:.35})
  m.box([-14.6,-.6,0],[2.9,.5,39.2],TIMBER,0xb8895f)
  for(let i=0;i<9;i++){
    const z=-18.4+i*4.6
    m.beam([-13.2,-4.4,z],[-15.7,-.5,z],.34,.42,TIMBER,0xd9a878)
  }
  // Portal frames: laminated ribs following the wing, on raked steel posts.
  for(let f=0;f<7;f++){
    const z=-20+f*6.6
    for(const side of [-1,1]){
      let last:XYZ=[0,roofY(0)-.42,z]
      for(let k=1;k<=9;k++){
        const x=side*k*1.86,next:XYZ=[x,roofY(x)-.42,z]
        m.beam(last,next,.42,.86,TIMBER,0xffdcae,{glow:1.16-.014*k*k*.4});last=next
      }
      if(f>0&&f<6){
        m.beam([side*11.8,.1,z],[side*13.2,roofY(13.2)-.8,z],.40,.40,STEEL,IRON)
        m.beam([side*12.0,1.6,z],[side*7.6,roofY(7.6)-.8,z],.26,.34,TIMBER,0xffcf98,{glow:1.14})
      }
    }
    m.beam([-8.4,roofY(8.4)-.9,z],[8.4,roofY(8.4)-.9,z],.24,.38,TIMBER,0xffcf98,{glow:1.2})
    m.rod([0,roofY(0)-.8,z],[0,roofY(8.4)-.9,z],.07,STEEL,DARK)
  }
  // Roof skin, purlins, and a deep, uneven snow blanket rolling over the eaves.
  const width=17.2,steps=26,z0=-24.2,z1=22.4
  const skin=(lift:number,thick:number,over:number,kind:number,color:number,glow:number,wavy:number)=>{
    const g=new T.PlaneGeometry(1,1,steps*2,28),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const u=p.getX(i)*2,vv=p.getY(i),x=u*(width+over),z=z0-over+(vv+.5)*(z1-z0+2*over)
      const bump=wavy*(.16*Math.sin(x*.9+z*.31)+.13*Math.sin(z*.74-x*.4)+.09*Math.sin(z*1.9+x*1.4))
      const edge=Math.min(1,(1-Math.abs(u))*9,(.5-Math.abs(vv))*22)
      p.setXYZ(i,x,roofY(x)+lift+thick*Math.sqrt(Math.max(0,edge))+bump*edge,z)
    }
    g.computeVertexNormals()
    // PlaneGeometry winds away from us once it lies flat.
    const n=g.attributes.normal
    if(n.getY(Math.floor(p.count/2))<0){for(let i=0;i<n.count;i++)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i));const ix=g.index!;for(let i=0;i<ix.count;i+=3){const a=ix.getX(i);ix.setX(i,ix.getX(i+2));ix.setX(i+2,a)}}
    m.shape(g,[0,0,0],kind,color,{glow})
  }
  skin(.04,0,0,TIMBER,0xffd9ab,1.22,0)
  skin(.30,0,.05,STEEL,DARK,0,0)
  skin(.30,.92,.34,SNOW,SNOWY,1,1)
  for(const side of [-1,1]){
    const x=side*(width+.05)
    m.box([x,roofY(x)+.16,(z0+z1)/2],[.30,.52,z1-z0+.2],TIMBER,0xbf8a5a,{glow:1.05})
    for(let i=0;i<62;i++){
      const z=z0+(i+random())*(z1-z0)/62,h=.28+random()**2*1.5
      m.shape(new T.ConeGeometry(.045+.035*random(),h,6),[x+side*.05,roofY(x)-.06-h/2,z],GLASS,0x9fd4ee,{rot:[Math.PI,0,0],glow:.35})
    }
  }
  // Barge boards on both gables, carved by a stepped profile.
  for(const z of [z0,z1])for(const side of [-1,1]){
    let last:XYZ=[0,roofY(0)+.05,z]
    for(let k=1;k<=10;k++){
      const x=side*k*1.72,next:XYZ=[x,roofY(x)+.05,z]
      m.beam(last,next,.20,.74,TIMBER,k%2?0xb67d4d:0xc68b58,{glow:1.04});last=next
    }
  }
  // Curtain wall facing the run, broken by the open drive bay.
  const sill=.95,top=roofY(12.2)-.95
  for(let i=0;i<9;i++){
    const a=-19.2+i*2.9,b=a+2.9
    if(b>7.2)break
    m.box([-12.2,(sill+top)/2,a],[.17,top-sill,.17],STEEL,DARK)
    for(const y of [sill,sill+(top-sill)*.36,sill+(top-sill)*.70,top])m.box([-12.2,y,(a+b)/2],[.14,.12,2.9],STEEL,DARK)
    pane([-12.2,sill,a],[-12.2,sill,b],[-12.2,top,b],[-12.2,top,a])
    m.box([-12.2,sill/2+.1,(a+b)/2],[.36,sill,2.9],TIMBER,0xc99262)
  }
  // The uphill gable: stone base, doors, clock-face glazing above.
  for(const side of [-1,1]){
    m.box([side*8.1,2.35,17.6],[7.6,4.5,.9],STONE,0xc9c3ba,{glow:.8})
    m.box([side*8.1,4.72,17.6],[8,.34,1.3],TIMBER,0xc58f5e)
    for(let i=0;i<3;i++){
      const x=side*(5.7+i*2.35)
      m.box([x,2.45,18.08],[1.5,1.75,.14],TIMBER,0x6d482e);m.box([x,2.45,18.14],[1.22,1.46,.10],LIGHT,0xff9d3c,{glow:.7})
      m.box([x,2.45,18.22],[.07,1.46,.08],TIMBER,0x4b3122);m.box([x,2.62,18.22],[1.22,.07,.08],TIMBER,0x4b3122)
      m.box([x,1.52,18.26],[1.66,.13,.34],SNOW,SNOWY,{r:.05})
    }
  }
  m.box([0,2.0,17.5],[6.6,3.7,.3],LIGHT,0xb4591d,{glow:-2.5})
  for(const x of [-3.5,-1.18,1.18,3.5])m.box([x,2.25,17.9],[.30,4.3,.36],TIMBER,0xb57d4c,{glow:1.1})
  m.box([0,4.35,17.9],[7.8,.42,.5],TIMBER,0xc58f5e,{glow:1.1})
  for(let i=-6;i<6;i++){
    const xa=i*1.92,xb=xa+1.92,ya=roofY(xa)-1.0,yb=roofY(xb)-1.0
    pane([xa,4.9,17.6],[xb,4.9,17.6],[xb,yb,17.6],[xa,ya,17.6])
    m.box([xa,(4.9+ya)/2,17.6],[.13,ya-4.9,.15],STEEL,DARK)
  }
  for(const y of [7.6,10.4,13.2])m.box([0,y,17.6],[2*14.4*Math.pow((17.6-1-y)/8.3,1/1.75),.11,.15],STEEL,DARK)
  // Interior: back wall, warm ceiling battens, benches, a mezzanine rail.
  m.box([11.9,4.4,-1],[.5,8.6,36],TIMBER,0xffd2a0,{glow:1.2})
  for(let i=0;i<7;i++){
    const z=-17+i*5.4
    m.box([-6.5,roofY(6.5)-1.75,z],[4.4,.10,.34],LIGHT,0xffb35a,{glow:1.4})
    m.box([6.5,roofY(6.5)-1.75,z],[4.4,.10,.34],LIGHT,0xffb35a,{glow:1.4})
  }
  for(let i=0;i<4;i++){
    m.box([-9.9,.62,-15+i*5.2],[.6,.12,2.8],TIMBER,0xffc78d,{glow:1.25});m.box([-9.9,.35,-15+i*5.2],[.42,.5,.16],STEEL,DARK)
  }
  // Bull-wheel gantry, deflection sheaves and guide rails out to the lip.
  for(const x of [-5.4,5.4]){
    m.beam([x,0,-12.5],[x*.55,HUB[1]+1.5,-7],.5,.62,STEEL,RED);m.beam([x,0,.8],[x*.55,HUB[1]+1.5,-5],.5,.62,STEEL,RED)
  }
  m.box([0,HUB[1]+1.62,-6],[7.2,.6,2.9],STEEL,RED,{r:.12});m.box([0,HUB[1]+2.45,-6],[2.5,1.2,2.2],STEEL,IRON,{r:.16})
  m.rod([0,HUB[1]+1.5,-6],[0,HUB[1]-.3,-6],.40,STEEL,DARK,{seg:20})
  for(const x of [-R,R]){
    m.box([x,HUB[1]+.34,-16.2],[.38,.34,13.6],STEEL,WHITE)
    for(let i=0;i<9;i++)m.shape(new T.CylinderGeometry(.34,.34,.16,18),[x,HUB[1]+.02,-10.6-i*1.36],STEEL,i%3?DARK:0xe9a93a,{rot:[0,0,Math.PI/2]})
    m.beam([x,0,-20.4],[x,HUB[1]+.3,-20.4],.34,.34,STEEL,IRON)
  }
  // Drive bay: motor, reducer, service platform, hazard rail.
  m.box([-9.6,5.6,12.2],[.3,10.6,9.8],TIMBER,0xe0a871,{glow:1.16})
  m.box([-10.7,1.1,8.7],[1.9,1.9,1.7],STEEL,0x2f6f8f,{r:.12});m.box([-10.7,1.5,15.9],[1.6,2.6,1.5],STEEL,IRON,{r:.12})
  m.rod([-9.7,4.75,12.2],[-12.4,4.75,12.2],.34,STEEL,DARK,{seg:18})
  for(const z of [7.7,16.7]){m.box([-12.2,5,z],[.55,9.6,.55],TIMBER,0xffd2a0,{glow:1.05})}
  m.box([-12.2,9.35,12.2],[.62,.62,9.4],TIMBER,0xffd2a0,{glow:1.08})
  m.box([-12.25,8.72,12.2],[.10,.10,7.4],LIGHT,0xffb765,{glow:1.2})
  // Snow-loaded balustrade with carved snowflakes along the terrace.
  const rail=(a:XYZ,b:XYZ,axis:'x'|'z')=>{
    const len=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.round(len/2.1)
    for(let i=0;i<=n;i++){
      const k=i/n,x=a[0]+(b[0]-a[0])*k,z=a[2]+(b[2]-a[2])*k
      m.box([x,.86,z],[.20,1.42,.20],TIMBER,0x9f6b41);m.box([x,1.62,z],[.30,.18,.30],SNOW,SNOWY,{r:.08,seg:2})
      if(i<n){
        const cx=x+(b[0]-a[0])/n/2,cz=z+(b[2]-a[2])/n/2,w=len/n
        const size=(h:number,t:number):XYZ=>axis==='z'?[t,h,w]:[w,h,t]
        m.box([cx,1.31,cz],size(.11,.17),TIMBER,0xc58c58);m.box([cx,.36,cz],size(.10,.13),TIMBER,0xc58c58)
        m.box([cx,1.43,cz],size(.15+.06*random(),.27),SNOW,SNOWY,{r:.07,seg:2})
        flake(m,[cx,.83,cz],.37,TIMBER,0xf3d3a4,axis==='z'?'x':'z',.2)
      }
    }
  }
  rail([-15.9,0,-19.3],[-15.9,0,19.3],'z');rail([-15.9,0,19.3],[-4.4,0,19.3],'x');rail([4.4,0,19.3],[12.6,0,19.3],'x');rail([-15.9,0,-19.3],[-6.2,0,-19.3],'x')
  // Terrace life: ski racks, tables, planters with lamps.
  for(const z of [-13.5,-8,-2.5,3]){
    m.box([-14.1,.95,z],[.10,.09,2.5],TIMBER,0xa8754a);for(const e of [-1.2,1.2])m.box([-14.1,.55,z+e],[.12,.8,.10],TIMBER,0xa8754a)
    for(let i=0;i<6;i++){
      const tone=[0xd8381f,0x1d64b4,0xf0b02c,0x1c8f86,0xf2f2ee,0x7b3fae][Math.floor(random()*6)]
      m.box([-14.0+.04*random(),1.08,z-1+i*.4],[.045,1.72+.2*random(),.10],STEEL,tone,{rot:[.02,0,.10+.05*random()],glow:.2})
    }
  }
  for(const z of [-18.2,-6.2,5.9,18.2])lampPost(-15.1,z)
  function lampPost(x:number,z:number){
    m.rod([x,.2,z],[x,3.0,z],.055,STEEL,DARK);m.box([x,3.18,z],[.24,.36,.24],LIGHT,0xffa94a,{glow:3});m.box([x,3.42,z],[.40,.10,.40],STEEL,DARK);m.box([x,3.53,z],[.38,.13,.38],SNOW,SNOWY,{r:.06})
    const p=place(x,3.18,z);addLamp(-p.z,p.x,p.y,1.0,1.1)
  }
  for(const [x,y,z,w] of [[-7,6.5,-12,2.4],[-7,6.5,2,2.4],[0,3.4,19.6,2.1],[-10.9,7,12.2,1.5]] as const){
    const p=place(x,y,z);addLamp(-p.z,p.x,p.y,w,.75)
  }
  // Mast and beacon.
  m.rod([6,roofY(6),8],[6,roofY(6)+7.6,8],.075,STEEL,WHITE);m.rod([5.1,roofY(6)+5.6,8],[6.9,roofY(6)+5.6,8],.04,STEEL,WHITE)
  m.box([6,roofY(6)+7.7,8],[.26,.26,.26],LIGHT,0xff3a1c,{glow:4})
  const hall=m.seal(group)

  const wall=new T.BufferGeometry()
  {
    const p:number[]=[],n:number[]=[],u:number[]=[]
    for(const g of panes){p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);u.push(...g.attributes.uv.array)}
    wall.setAttribute('position',new T.Float32BufferAttribute(p,3));wall.setAttribute('normal',new T.Float32BufferAttribute(n,3));wall.setAttribute('uv',new T.Float32BufferAttribute(u,2))
  }
  const curtain=new T.Mesh(wall,glass);curtain.renderOrder=60;group.add(curtain)
  // Lettering on the uphill gable and above the drive bay.
  const sign=new T.MeshBasicMaterial({map:board('雪境 · 山顶站','云 海 在 脚 下')});sign.color.setScalar(1.5)
  for(const [p,w,h,yaw] of [[place(0,5.35,18.35),7.4,1.6,YAW],[place(-12.66,10.35,12.2),8.6,1.86,YAW-Math.PI/2]] as const){
    const face=new T.Mesh(new T.PlaneGeometry(w,h),sign);face.position.copy(p);face.rotation.y=yaw;group.add(face)
  }
  const bull=wheel(material,R,8,0xb8301f),drive=wheel(material,3.3,10,0xc4321f)
  const flat=new T.Group();flat.position.copy(place(...HUB));flat.rotation.set(Math.PI/2,0,0);flat.add(bull);group.add(flat)
  const upright=new T.Group();upright.position.copy(place(-12.0,4.75,12.2));upright.rotation.y=YAW+Math.PI/2;upright.add(drive);group.add(upright)
  for(const w of [bull,drive]){w.castShadow=true;w.receiveShadow=true}

  // Pylons, cross-arms, sheave trains and the two haul ropes.
  const p=new Mason(material)
  for(let i=2;i<line.length;i++){
    const q=line[i],h=q.y-q.ground
    p.at(q.x,q.y,q.z,YAW)
    p.box([0,-h+.2,0],[2.6,2.4,2.6],STONE,0xc2bdb6)
    for(let k=0;k<4;k++){
      const a=-h+1+k*(h-1.3)/4,b=a+(h-1.3)/4,r=.62-.075*k
      p.rod([0,a,0],[0,b,0],r,STEEL,k===0?0xb8301f:IRON,{seg:14});p.shape(new T.CylinderGeometry(r+.12,r+.12,.14,14),[0,b,0],STEEL,DARK)
    }
    p.box([0,.42,0],[R*2+1.6,.42,.62],STEEL,WHITE,{r:.08});p.box([0,.72,0],[R*2+1.5,.15,.6],SNOW,SNOWY,{r:.06})
    for(const side of [-1,1]){
      p.beam([side*.5,-2.6,0],[side*R*.86,.22,0],.2,.26,STEEL,IRON)
      p.box([side*R,.10,0],[.22,.24,4.3],STEEL,DARK)
      for(let j=-3;j<=3;j++)p.shape(new T.CylinderGeometry(.27,.27,.14,14),[side*R,-.02,j*.6],STEEL,j%2?DARK:0xd9a246,{rot:[0,0,Math.PI/2]})
      p.box([side*(R+.62),.62,0],[.5,.06,4.6],STEEL,IRON);p.box([side*(R+.86),1.06,0],[.03,.05,4.6],STEEL,WHITE)
    }
  }
  p.frame.identity()
  for(const side of [-1,1]){
    let last:XYZ|undefined
    for(let a=0;a<=L;a+=a<150?4:11){
      const q=place(side*R,0,HUB[2]-a),next:XYZ=[q.x,height(a),q.z]
      if(last)p.rod(last,next,.034+a*.00021,STEEL,0x1c232b,{seg:5});last=next
    }
  }
  const towers=p.seal(group)

  const pods=new T.InstancedMesh(gondola(material),material,58)
  pods.frustumCulled=false;pods.castShadow=true;pods.receiveShadow=true;pods.instanceMatrix.setUsage(T.DynamicDrawUsage)
  pods.layers.set(1);group.add(pods)
  const afar=new T.InstancedMesh(gondolaAfar(material),material,58)
  afar.frustumCulled=false;afar.instanceMatrix.setUsage(T.DynamicDrawUsage);afar.layers.set(1);group.add(afar)
  const loop=2*L+2*Math.PI*R,o=new T.Object3D()
  const pennons=[flagMap('#c92a1c','#8f1712'),flagMap('#1d5fae','#123d78'),flagMap('#f0f1f4','#c5ccd8','#16324c')]
  const posts=new Mason(material)
  const spots:[number,number,number,number][]=[]
  for(let i=0;i<5;i++){const q=place(-16.8,-2.2,-16+i*8.2);spots.push([q.x,q.y,q.z,11.2])}
  for(const s of [11.5,21,31])for(const side of [-1,1]){
    const x=side*(s<20?10.9:16.2);spots.push([x,surface(s,x)-.3,-s,s<20?8.6:9.6])
  }
  const cloth=pennons.map(map=>{
    const mesh=new T.InstancedMesh(new T.PlaneGeometry(1.28,4.1,10,14).translate(.66,-2.05,0),clothMaterial(map,env,true),6)
    mesh.count=0;mesh.castShadow=true;mesh.frustumCulled=false;group.add(mesh);return mesh
  })
  spots.forEach(([x,y,z,h],i)=>{
    posts.rod([x,y,z],[x,y+h,z],.062,STEEL,WHITE,{seg:10});posts.shape(new T.SphereGeometry(.13,10,8),[x,y+h+.08,z],STEEL,0xe0ad4f)
    posts.box([x+.6,y+h-.2,z],[1.35,.05,.05],STEEL,WHITE)
    const mesh=cloth[i%3]
    o.position.set(x+.05,y+h-.24,z);o.rotation.set(0,.12,0);o.scale.setScalar(1);o.updateMatrix()
    mesh.setMatrixAt(mesh.count++,o.matrix)
  })
  const poles=posts.seal(group)

  function update(s:number,t:number,indoor:boolean){
    const show=s<600
    group.visible=show
    if(!show)return Infinity
    hall.visible=curtain.visible=bull.visible=drive.visible=poles.visible=s<190
    for(const c of cloth)c.visible=s<190
    hall.castShadow=s<96;towers.castShadow=s<330
    bull.rotation.z=-t*5.2/R;drive.rotation.z=t*1.45
    pods.count=afar.count=0
    let nearest=0
    const n=52
    for(let i=0;i<n;i++){
      let q=((i/n)*loop+t*5.2)%loop,x=0,a=0,yaw=YAW
      if(q<L){x=R;a=q}
      else if(q<L+Math.PI*R){const k=(q-L)/R;x=R*Math.cos(k);a=L+R*Math.sin(k);yaw+=k}
      else if(q<2*L+Math.PI*R){x=-R;a=2*L+Math.PI*R-q;yaw+=Math.PI}
      else{const k=(q-2*L-Math.PI*R)/R;x=-R*Math.cos(k);a=-R*Math.sin(k);yaw+=Math.PI+k}
      const at=place(x,0,HUB[2]-a)
      const ds=-at.z-s
      if(ds<-70||ds>560)continue
      o.position.set(at.x,height(Math.max(0,a)),at.z)
      const loose=ease3(a)
      o.rotation.set(.024*Math.sin(t*.9+i*1.7)*loose,yaw,.030*Math.sin(t*.63+i*2.3)*loose,'YXZ')
      o.scale.setScalar(1);o.updateMatrix()
      const set=ds>80?afar:pods;set.setMatrixAt(set.count++,o.matrix)
      if(i===4)nearest=at.x
    }
    pods.instanceMatrix.needsUpdate=afar.instanceMatrix.needsUpdate=true
    pods.visible=pods.count>0
    return nearest
  }
  const ease3=(a:number)=>Math.min(1,Math.max(0,a/30))
  return {update,hub:place(...HUB)}
}
void center
