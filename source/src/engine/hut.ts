import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {elevation,rng} from './slope'
import {type Materials,type RoomBake,type Chart,probeCode,volumeUniforms} from './gi/assets'
import {firelight} from './gi/fire'
import lodgeVert from './shaders/lodge.vert?raw'
import lodgeFrag from './shaders/lodge.frag?raw'

const kinds:Record<string,number>={
  spruce:0,ceiling:1,floor:2,cabinet:3,walnut:4,beam:5,post:6,
  rafter:5,brace:5,mullion:5,sill:5,door:3,mantel:4,hearth:7,coal:8,
  chimney:7,flue:9,'hearth-side':7
}
const PI=Math.PI
type Vec=[number,number,number]

// The atlas and probe volumes are both in the room frame (metres).
export function cabin(soup:boolean,bake:RoomBake,maps:Materials,volume:T.Data3DTexture){
  const room=new T.Group(),station=soup?4000:-1
  room.position.set(0,elevation(station),-station)
  const random=rng(soup?0x2a10:0x1510)
  const time={value:0}
  const uniforms={...volumeUniforms(bake),uDirect:{value:bake.direct},uIndirect:{value:bake.bounce},
    uTime:time,uTorch:{value:0},uReflect:{value:1},
    uSpruce:{value:maps.spruce},uStone:{value:maps.hearth},uIron:{value:maps.iron},
    uWalnut:{value:maps.walnut},uFloor:{value:maps.floor},uWool:{value:maps.wool}}
  const material=new T.ShaderMaterial({uniforms,side:T.DoubleSide,
    vertexShader:lodgeVert.replace('// PROBES',probeCode),fragmentShader:lodgeFrag})
  const surfaces:T.BufferGeometry[]=[],details:T.BufferGeometry[]=[]
  function add(g:T.BufferGeometry,kind:number,tint:number,xyz:Vec,angles:Vec=[0,0,0],uv?:number[]){
    const geo=g.index?g.toNonIndexed():g
    geo.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...angles,'ZYX')))
    geo.translate(...xyz)
    const count=geo.attributes.position.count
    const color=new T.Color(tint)
    const a=new Float32Array(count*3)
    for(let k=0;k<count;k++)color.toArray(a,k*3)
    geo.setAttribute('surface',new T.BufferAttribute(new Float32Array(count).fill(kind),1))
    geo.setAttribute('tint',new T.BufferAttribute(a,3))
    geo.setAttribute('uv1',new T.BufferAttribute(uv?new Float32Array(uv):new Float32Array(count*2).fill(-1),2))
    ;(uv?surfaces:details).push(geo)
    return geo
  }
  function attachLightmap(s:Chart) {
    if(s.uv.length*3!==s.positions.length*2||kinds[s.kind]===undefined)throw Error('木屋光照贴图与木构不匹配。')
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(s.positions,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(s.uv,2))
    g.computeVertexNormals()
    add(g,kinds[s.kind],0xffffff,[0,0,0],[0,0,0],s.uv)
  }
  for(const s of bake.atlas.surfaces)attachLightmap(s)
  const box=(at:Vec,size:Vec,k:number,color=0xffffff,r=.016,angles:Vec=[0,0,0])=>
    add(r?new RoundedBoxGeometry(...size,1,r):new T.BoxGeometry(...size),k,color,at,angles)
  const rod=(at:Vec,r:number,length:number,k:number,col:number,angles:Vec=[0,0,0],sides=12)=>
    add(new T.CylinderGeometry(r,r*1.024,length,sides),k,col,at,angles)
  const ring=(at:Vec,r:number,width:number,k:number,col:number,angles:Vec=[PI/2,0,0])=>
    add(new T.TorusGeometry(r,width,7,28),k,col,at,angles)
  const lathe=(at:Vec,points:number[][],k:number,col:number,n=32)=>
    add(new T.LatheGeometry(points.map(p=>new T.Vector2(p[0],p[1])),n),k,col,at)
  const metal=0xc09264, brass=0xb66e2b
  for(const p of bake.atlas.props) {
    const k=kinds[p.kind]
    if(k===undefined)throw Error('木屋构件缺少材质。')
    box(p.center,p.size,k,p.kind==='mullion'?0xc7af98:0xffebd5,
      p.kind==='mullion'?.005:.018,[0,p.yaw,p.roll])
  }
  function lantern(x:number,y:number,z:number){
    rod([x,y,z],.096,.049,10,metal)
    rod([x,y+.148,z],.061,.208,16,0xffb23c)
    lathe([x,y,z],[[.105,.243],[.122,.258],[.074,.295],[.041,.301],[.041,.329],[0,.329]],11,brass,14)
    for(const a of [0,PI*.5,PI,PI*1.5])
      rod([x+.084*Math.sin(a),y+.135,z+.084*Math.cos(a)],.007,.235,10,metal,[0,0,0],6)
    ring([x,y+.361,z],.057,.006,11,brass,[0,0,0])
  }
  function pendant(x:number,y:number,z:number){
    rod([x,(y+4.16)/2,z],.014,4.16-y,10,0x967552)
    lathe([x,y,z],[[0,.305],[.086,.291],[.096,.178],[.263,.053],[.363,.016],[.364,-.012],[.339,-.016]],11,0xb98249)
    rod([x,y+.024,z],.286,.026,16,0xff9e3b)
    ring([x,y-.007,z],.355,.011,11,0x7d4a21)
    ring([x,y+.15,z],.115,.007,10,metal)
    for(let i=0;i<6;i++){
      ring([x,y+.37+i*.118,z],.062,.008,11,brass,i%2?[0,PI/2,0]:[0,0,0])
    }
    add(new T.SphereGeometry(.078,18,12),16,0xffe09d,[x,y-.019,z])
  }
  pendant(1.62,2.43,-1.294)
  pendant(-.69,2.73,2.677)
  for(const side of [-1,1]){
    const z=soup?4:-4
    for(const axis of [-1,1]){
      box([side*2.29,2.32,z+axis*.135],[.322,.079,.267],5,0xe8cfbf)
      lantern(side*2.29,2.386,z+axis*.196)
    }
    // Uneven eave and pillows of snow on the roof.
    box([side*2.558,4.18,0],[5.47,.245,9.32],17,0xe4ecf6,.112,[0,0,-side*.32774])
    for(let j=0;j<18;j++){
      const w=.097+random()*.14
      add(new T.SphereGeometry(1,8,6).scale(w,.075+random()*.091,.18+random()*.116),17,0xe0ecff,
        [side*5.073,3.29,(j-8.5)*.518])
    }
  }
  // Recessed mortar lives on mapped masonry; irregular bevels project from it.
  const fx=-2.335
  function stone(x:number,y:number,z:number,w:number,h:number,d:number) {
    const tint=new T.Color(0xded9d1).multiplyScalar(.62+.55*random())
    const g=new RoundedBoxGeometry(w,h,d,1,Math.min(.064,h*.25))
    const v=g.attributes.position
    for(let i=0;i<v.count;i++) {
      const a=v.getX(i),b=v.getY(i),c=v.getZ(i)
      v.setXYZ(i,a+.019*Math.sin(21*b+7*c),b+.009*Math.cos(17*a-8*c),c+.029*Math.sin(15*a-7*b))
    }
    add(g,9,tint.getHex(),[x,y,z],[0,.047*(random()-.5),.068*(random()-.5)])
  }
  for(const sign of [-1,1]){
    for(let i=0;i<5;i++)
      stone(fx+sign*.894,.425+i*.24,-1.395,.34+random()*.03,.241,.169)
  }
  for(let i=0;i<5;i++)stone(fx+(i-2)*.43,1.636,-1.382,.429,.281,.212)
  for(let i=0;i<7;i++)stone(fx+(i-3)*.33,.152,-.926,.331,.272,.124)
  for(let j=0;j<7;j++){
    let x=fx-.845
    while(x<fx+.8){
      const w=Math.min(fx+.851-x,.32+random()*.39)
      stone(x+w*.5,2.073+j*.295,-1.463,w-.006,.289,.093)
      x+=w
    }
  }
  for(let i=0;i<6;i++){
    const yaw=(random()-.5)*.62
    rod([fx+(random()-.5)*.27,.367+.046*i,-1.61-.227*random()],.072+random()*.035,.82+.33*random(),12,0x9b6346,[yaw,0,PI/2+.18*Math.sin(i*2)])
  }
  for(let j=0;j<50;j++) {
    const x=fx+(random()-.5)*1.36
    add(new T.IcosahedronGeometry(.018+random()*.034,0),12,0x905542,[x,.335,-1.87+random()*.57])
  }
  // Cast-iron grate, low embers and a stack of split firewood.
  for(let i=-3;i<=3;i++) {
    rod([fx+i*.182,.45,-1.307],.012,.187,10,0x988673,[-.17,0,0],8)
    add(new T.SphereGeometry(.019,8,5),11,brass,[fx+i*.182,.545,-1.319])
  }
  for(const y of [.379,.489]) rod([fx,y,-1.32],.017,1.24,10,metal,[0,0,PI/2],10)
  for(let k=0;k<(soup?18:5);k++){
    const x=(soup?-1.015:-1.187)+.158*(k%3)+.026*random()
    const y=.104+Math.floor(k/3)*.156+.018*random(),z=(soup?-1.94:-2.265)+random()*.176
    const r=.073+.013*random()
    rod([x,y,z],r,.567,5,0x916a54,[PI/2,0,0],18)
    rod([x,y,z+.286],.87*r,.011,18,0xf8d8b2,[PI/2,0,0],18)
  }
  // Mantel utensils, iron hooks and tapering clay jug.
  for(const side of [-1,1]){
    const x=fx+side*.735
    ring([x,1.83,-1.144],.046,.011,10,metal,[0,0,0])
    rod([x,1.621,-1.143],.016,.345,10,metal)
    const r=side===1?.075:.137
    rod([x,1.43,-1.14],r,.065,10,0xbba993,[PI/2,0,0],24)
    ring([x,1.43,-1.093],r,.009,11,brass,[0,0,0])
  }
  lathe([fx+.35,1.93,-1.53],[[0,0],[.105,0],[.14,.14],[.136,.224],[.06,.29],[.062,.379],[.075,.384],[.075,.402],[.047,.398]],14,0x8e4d26)
  lantern(fx-.54,1.944,-1.44)
  // Dried wild herbs hanging from the timber lintel.
  for(let i=0;i<11;i++){
    const x=fx+.997+(random()-.5)*.136,y=1.51+random()*.113,z=-1.052+(random()-.5)*.093
    rod([x,y+.117,z],.0028,.366,5,0xd7ba67,[0,0,.2*(random()-.5)],5)
    for(let j=0;j<6;j++){
      const l=x+.039*(j%2?1:-1)
      add(new T.SphereGeometry(1,5,4).scale(.013,.047,.009),17,j%2?0x657435:0xa8904d,[l,y+.04-j*.032,z],[0,.26,j%2?.93:-.82])
    }
  }
  ring([fx+.976,1.761,-1.112],.072,.008,11,brass,[PI/2,0,0])
  if(soup){
    const x=1.637,z=-1.534
    lathe([x,.99,z],[[.05,0],[.25,0],[.335,.034],[.38,.127],[.388,.218],[.374,.286],[.338,.333],[.338,.38],[.369,.391],[.368,.413],[.319,.413],[.318,.313]],10,0xeddec7,52)
    for(const sign of [-1,1]){
      ring([x+sign*.374,1.32,z],.083,.019,10,0xcba985,[.18,0,.05*sign])
      for(const h of [1.19,1.23])rod([x+sign*.238,h,z+.3],.017,.029,11,brass,[PI/2,0,0],9)
    }
    ring([x,1.399,z],.363,.0085,11,0x8e602d)
    const soupSurface=(cx:number,y:number,cz:number,r:number)=>{
      rod([cx,y,cz],r,.009,15,0xff8e10,[0,0,0],44)
      for(let i=0;i<46;i++) {
        const a=random()*PI*2,rad=Math.sqrt(random())*r*.881
        const w=.007+r*random()*.047
        box([cx+Math.cos(a)*rad,y+.006,cz+Math.sin(a)*rad],[w*1.63,w*.72,w],17,[0x5c8b30,0xffdd86,0xf47322,0x779436][i%4],0,[.28,a,.2])
      }
    }
    soupSurface(x,1.381,z,.318)
    rod([x+.182,1.613,z-.131],.018,.696,5,0xffefb5,[.16,0,-.46])
    add(new T.SphereGeometry(1,12,10).scale(.046,.13,.024),5,0xffde98,[x+.31,1.887,z-.08],[.16,0,-.46])
    const bowl=(bx:number,y:number,bz:number,r:number,c:number)=>{
      lathe([bx,y,bz],[[.01,0],[.47*r,0],[.47*r,.075*r],[.73*r,.24*r],[.95*r,.59*r],[r,.83*r],[.988*r,.903*r],[.927*r,.911*r],[.89*r,.674*r],[.02,.22*r]],14,c)
    }
    bowl(.55,.997,-1.292,.169,0xfff5da)
    soupSurface(.55,1.128,-1.292,.151)
    lantern(2.6,.925,-3.44)
    for(let i=0;i<5;i++)bowl(1.715,.909+i*.048,-3.49,.134,i%2?0xd5d7c4:0x677c8f)
    for(let i=0;i<4;i++){
      const bx=2.364+i*.235,bz=-1.84+.125*Math.sin(3.41*i+.22),r=.093-i*.003,h=.163+.101*random()
      lathe([bx,.997,bz],[[0,0],[r*.79,0],[r,.028],[r,h*.77],[r*.82,h*.928],[r*.82,h],[r*.95,h+.011],[0,h+.011]],14,[0x354942,0x98512a,0xc4aa82,0x5e7c68][i],20)
      rod([bx,1.025+h,bz],r*.79,.036,4,0xf3cf91)
      add(new T.SphereGeometry(.018,8,5),11,brass,[bx,1.065+h,bz])
    }
    // A small inlaid whale-tail mark on the bar front.
    const whale=new T.Shape()
    whale.moveTo(0,0)
    whale.bezierCurveTo(-.031,.084,-.207,.06,-.283,.131)
    whale.bezierCurveTo(-.19,.149,-.068,.136,0,.085)
    whale.bezierCurveTo(.068,.136,.19,.149,.283,.131)
    whale.bezierCurveTo(.207,.06,.031,.084,.028,.016)
    whale.lineTo(.061,-.068);whale.lineTo(-.043,-.068);whale.lineTo(0,0)
    for(const [scale,offset,k,color] of [[1.105,-1.058,11,0xab8237],[1,-1.04,17,0x24698d]]){
      const emblem=new T.ExtrudeGeometry(whale,{depth:.012,bevelThickness:.003,bevelSize:.003,bevelSegments:2,curveSegments:12})
      emblem.scale(scale,scale,1)
      add(emblem,k,color,[.234,.47,offset])
    }
    for(const x of [-.37,.855,2.06,3.39])for(const y of [.232,.793])
      rod([x,y,-.986],.017,.025,11,brass,[PI/2,0,0],10)
    // Serving spoon and a hand-thrown cup.
    rod([-.015,1.032,-1.344],.013,.352,4,0xf4ce8a,[PI/2,.64,0])
    add(new T.SphereGeometry(1,12,9).scale(.047,.012,.069),4,0xffc886,[.112,1.027,-1.239],[0,.64,0])
    lathe([-.219,.994,-1.647],[[0,0],[.084,0],[.091,.159],[.086,.169],[.079,.166],[.072,.023],[0,.034]],14,0x73503d)
    ring([-.315,1.092,-1.647],.051,.01,14,0x79533a,[0,0,0])
    for(const p of [[.15,.028,.16,1.18,1.93],[2.79,.024,.267,1.11,2.03]]) {
      const [cx,y,cz,w,d]=p
      add(new T.PlaneGeometry(w,d),13,0xe0b794,[cx,y,cz],[-PI/2,0,0])
    }
    // A draped woven towel across the worn lip of the bar.
    const towel=new T.PlaneGeometry(1,1,14,30)
    const a=towel.attributes.position
    for(let i=0;i<a.count;i++) {
      const u=a.getX(i),v=a.getY(i)+.5,fold=.009*Math.sin(u*31.+.83*v)
      const h=Math.min(0,v-.39)
      a.setXYZ(i,1.038+.338*u,1.009+h+fold,-.921-Math.max(0,v-.38)*.85+fold)
    }
    towel.computeVertexNormals()
    add(towel,13,0xffedde,[0,0,0])
    for(let i=0;i<36;i++){
      const x=.875+i*.0094
      rod([x,.605,-.918],.0027,.04+.034*random(),17,i%4===0?0x304352:0xe4c6a0,[0,0,.095*Math.sin(i)],4)
    }
    for(const x of [2.94,3.96]) {
      rod([x,.58,-.31],.243,.095,4,0xd49764)
      for(let j=0;j<3;j++){
        const a=j*2*PI/3
        rod([x+.174*Math.sin(a),.295,-.31+.174*Math.cos(a)],.039,.56,5,0xc99771)
      }
    }
    for(let j=0;j<4;j++) {
      for(let i=0;i<4;i++)bowl(3.73,.836+.63*j,-3.63+i*.36,.147,i%2?0x668e96:0xfcdfb1)
    }
  }
  if(!soup){
    lantern(2.742,.623,-3.26)
    // Woven entry mat, raised slightly above the floor. Keep the central
    // door clear so the skiers can go straight through.
    add(new T.PlaneGeometry(2.71,1.09),13,0xc5aa8a,[0,.027,-3.38],[-PI/2,0,0])
    for(const x of [-1.97,1.97]) {
      rod([x,1.064,-3.723],.031,1.94,5,0xca9a78,[0,0,-x*.038])
      ring([x-Math.sign(x)*.06,.21,-3.726],.085,.009,10,metal)
    }
    for(const z of [-3.33,-3.67]) {
      rod([2.98,.726,z],.097,.195,14,0x3a514f)
      ring([2.878,.74,z],.071,.011,14,0x3a514f,[0,0,0])
    }
    for(const sign of [-1,1]){
      const x=sign*2.139
      for(const y of [.574,2.148]) {
        box([x,y,-3.853],[.174,.113,.042],10,0xa87c4f,.011)
        ring([x,y-.043,-3.817],.066,.012,11,brass,[0,0,0])
      }
    }
  }
  const combine=(geometry:T.BufferGeometry[],name:string)=>{
    const mesh=new T.Mesh(mergeGeometries(geometry),material)
    mesh.name=name;room.add(mesh)
    return mesh
  }
  const shell=combine(surfaces,'Baked interior')
  shell.castShadow=true
  const furnishings=combine(details,'Lodge fixtures')
  const flameGroup=new T.Group()
  firelight(flameGroup,volume,time,soup)
  flameGroup.traverse(o=>o.layers.set(1))
  room.add(flameGroup)
  function update(t:number,bounce:boolean,origin:T.Vector3,reflections:boolean,torch:boolean,distance:number){
    time.value=t
    uniforms.uBounce.value=+bounce
    uniforms.uOrigin.value.copy(room.position).add(origin)
    uniforms.uReflect.value=+reflections
    uniforms.uTorch.value=+torch
    flameGroup.visible=distance<46
    furnishings.visible=distance<188
  }
  return {room,shell,update,uniforms}
}
