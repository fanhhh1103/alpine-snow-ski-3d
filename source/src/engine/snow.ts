import * as T from 'three'
import {spread, type Line} from './course'
import aerial from './shaders/aerial.glsl?raw'
import type {alpine} from './alpine'
import { center, crossSection, elevation, ease, lane, surface, rng, rowProfile } from './slope'
import {lampCode,lampUniforms} from './lamps'
import {wells} from './resort/valley'
import { grooveProfile, ROWS, SPACING, Trail, type Row } from './grooves'

// The visible downhill side beyond the finish is not part of the ski run.
export const beyondLodge=(s:number)=>Math.max(0,s-4005)*.335
const CHUNK=40
// Knot spacing follows the ski profile. This keeps the trench floor, two
// millimetre-scale transitions and both lips on the actual terrain mesh.
const core=[0,.09,.114,.125,.14,.154,.175,.2,.218,.237,.26,.282,.296,.311,.325,.344,.41,.63,1]
const bank=[1.6,2.6,4,6,8,11,15,21,30,48,72,100,135,180,240,310]
const half=core.length-1+14+bank.length, stride=2*half+1
function column(j:number,limit:number,row?:Row) {
  const k=Math.abs(j), side=Math.sign(j)
  const middle=row?.x??0, stretch=row?.scale??1
  if(k<core.length) return middle+side*core[k]*stretch
  const m=k-core.length+1
  if(m<=14) return middle+side*stretch+(side*(limit-stretch)-middle)*m/14
  return side*(limit+bank[m-15])
}
function points(rows:number) {
  const indices=[]
  for(let j=0;j<rows;j++) for(let i=0;i<stride-1;i++) {
    const k=j*stride+i
    indices.push(k,k+1,k+stride,k+1,k+stride+1,k+stride)
  }
  return new T.BufferAttribute(new Uint16Array(indices),1)
}
const nearIndex=points(CHUNK*ROWS),farIndex=points(CHUNK/2)

// Keep narrow columns under the moving ski positions during a jump, even
// though their depth and pressure are zero. Otherwise the gap snapped the
// entire strip back to lane centre, leaving a transverse streak on landing.
export class SnowGrid {
  private centres=new Trail()
  private station=0
  private offset=0
  lookAhead=12
  private sign=0
  private revision=-1
  prepare(s:number,x:number,line:Line){
    const i=Math.floor(s*ROWS)
    if(i===this.revision)return false
    this.revision=i
    this.station=s
    this.sign=line==='bridge'?1:line==='ice'?-1:0
    const lateral=x-center(s)-this.sign*spread(s)
    this.lookAhead=Math.max(Math.abs(this.offset),Math.abs(lateral))>.081||spread(s+14)>.01?12:.6
    this.offset=lateral
    return true
  }
  // Keep the narrow contact columns aligned with a branch and feather the
  // remaining lateral displacement over 12 metres of unmarked snow.
  forecast(i:number):Row|undefined {
    const s=i/ROWS
    if(s<this.station-.22)return
    const dx=(this.sign*spread(s)+this.offset)*(1-ease(0,this.lookAhead,s-this.station))
    if(Math.abs(dx)<.0001)return
    return {index:i,x:center(s)+dx,scale:1,edge:0,pressure:0}
  }
  clear(){this.centres.clear();this.revision=-1;this.sign=0;this.offset=0}
  sample(s:number,x:number){this.centres.stamp(s,x,0,0,true)}
  row(i:number,contact:Trail){return contact.at(i)??this.centres.at(i)}
}

class SnowTile {
  mesh:T.Mesh<T.BufferGeometry,T.MeshLambertMaterial>
  pos:T.BufferAttribute
  grooming:T.BufferAttribute
  shade:T.BufferAttribute
  normals:T.BufferAttribute
  bounds=new T.Box3()
  start=Infinity
  last=-1
  private fullUpload=true
  constructor(material:T.MeshLambertMaterial,readonly near:boolean) {
    const index=near?nearIndex:farIndex
    const n=stride*((near?CHUNK*ROWS:CHUNK/2)+1)
    this.pos=new T.BufferAttribute(new Float32Array(n*3),3)
    this.pos.onUpload(()=>{this.fullUpload=false})
    this.shade=new T.BufferAttribute(new Float32Array(n),1)
    const g=new T.BufferGeometry()
    g.setAttribute('position',this.pos)
    this.normals=new T.BufferAttribute(new Float32Array(n*3),3)
    g.setAttribute('normal',this.normals)
    g.setAttribute('track',this.shade)
    this.grooming=new T.BufferAttribute(new Float32Array(n*2),2)
    g.setAttribute('trailUV',this.grooming)
    g.setIndex(index)
    this.mesh=new T.Mesh(g,material)
    this.mesh.receiveShadow=true
    this.mesh.frustumCulled=false
  }
  makeRow(j:number,row?:Row,inner=false) {
    const s=this.start+(this.near?j/ROWS:j*2)
    const cx=center(s), y=elevation(s)-beyondLodge(s), limit=lane(s)+1, section=rowProfile(s)
    const branch=spread(s),skiWidth=section.width
    const local=row&&{...row,x:row.x-cx}
    const span=inner?core.length+13:half
    for(let k=-span;k<=span;k++) {
      const i=j*stride+k+half
      const dx=column(k,limit,local)
      const groove=local&&local.pressure>0&&Math.abs(k)<core.length ?
        grooveProfile(dx-local.x,local.pressure,local.edge,local.scale):null
      const f=groove?ease(4,8,s)*(1-ease(3991,3995,s))*(1+.12*Math.sin(s*27+dx*13)+.08*Math.cos(s*13)):0
      this.pos.setXYZ(i,cx+dx-this.mesh.position.x,y+crossSection(s,dx,section)-this.mesh.position.y+(groove?.dy??0)*f,this.start-s)
      this.grooming.setXY(i,dx-Math.sign(dx)*branch,skiWidth)
      this.shade.setX(i,(groove?.shade??0)*f)
    }
  }
  smooth(first:number,last:number) {
    const n=this.pos.count/stride-1
    for(let j=first;j<=last;j++) for(let k=0;k<stride;k++) {
      const i=j*stride+k
      const l=k===0?i:i-1,r=k===stride-1?i:i+1
      const a=j===0?i:i-stride, b=j===n?i:i+stride
      const dx=(this.pos.getY(r)-this.pos.getY(l))/(this.pos.getX(r)-this.pos.getX(l))
      const ds=(this.pos.getY(b)-this.pos.getY(a)-dx*(this.pos.getX(b)-this.pos.getX(a)))/
               (this.pos.getZ(a)-this.pos.getZ(b))
      const m=1/Math.sqrt(1+dx*dx+ds*ds)
      this.normals.setXYZ(i,-dx*m,m,ds*m)
    }
  }
  private written=0
  get ready(){return this.written>(this.near?CHUNK*ROWS:CHUNK/2)}
  begin(start:number) {
    this.start=start
    this.fullUpload=true
    this.mesh.position.set(center(start),elevation(start),-start)
    this.last=-1;this.written=0
  }
  fill(trail:Trail,active:boolean,grid:SnowGrid,limit=Infinity) {
    if(this.ready)return
    const rows=this.near?CHUNK*ROWS:CHUNK/2
    const first=this.written,end=Math.min(rows,first+limit-1)
    for(let j=first;j<=end;j++){
      const i=this.start*ROWS+j
      const r=(this.near&&active)?grid.row(i,trail):undefined
      this.makeRow(j,r??(this.near&&active?grid.forecast(i):undefined))
      if(r)this.last=j
    }
    this.written=end+1
    // The last row needs its successor to calculate an unbroken normal.
    this.smooth(Math.max(0,first-1),this.ready?end:end-1)
    if(!this.ready)return
    this.bounds.setFromBufferAttribute(this.pos).expandByScalar(.18).translate(this.mesh.position)
    for(const attr of [this.pos,this.shade,this.normals,this.grooming]){
      attr.clearUpdateRanges()
      attr.needsUpdate=true
    }
  }
  carve(s:number,trail:Trail,grid:SnowGrid) {
    const top=Math.floor(s*ROWS)-this.start*ROWS
    const from=Math.max(this.last+1,0)
    const end=Math.min(top+Math.ceil(grid.lookAhead*ROWS)+1,CHUNK*ROWS)
    if(from>end)return
    for(let j=from;j<=end;j++) {
      const k=this.start*ROWS+j
      this.makeRow(j,j<=top?grid.row(k,trail):grid.forecast(k),true)
    }
    this.last=Math.min(top,CHUNK*ROWS)
    const first=Math.max(0,from-1)
    this.smooth(first,end)
    for(const a of [this.pos,this.shade,this.normals,this.grooming]) {
      // A recycled tile must upload its entire new terrain first, even if it
      // was culled on the rebuild frame. A subrange would retain the old hill.
      if(!this.fullUpload)a.addUpdateRange(first*stride*a.itemSize,(end-first+1)*stride*a.itemSize)
      a.needsUpdate=true
    }
  }
}
// Coarse snow crystals pushed sideways by the two blades. All four lips use
// the same contact ring as the terrain and omit rows at either end of a jump.
function slush(group:T.Group) {
  const g=new T.SphereGeometry(1,6,4)
  const surfaceMat=new T.MeshLambertMaterial({color:0xfff4eb})
  const count=51*4*8
  const mesh=new T.InstancedMesh(g,surfaceMat,count)
  const p=new T.Object3D()
  mesh.receiveShadow=true;mesh.frustumCulled=false
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.count=0
  group.add(mesh)
  let last=-1
  return (s:number,trail:Trail,show:boolean,reset:boolean)=>{
    const current=Math.floor(s*ROWS)
    mesh.visible=show&&s>7&&s<3995
    if(!mesh.visible){last=-1;return}
    if(current===last&&!reset)return
    last=current;mesh.count=0
    for(let j=current-50;j<=current;j++){
      const a=trail.at(j-1),b=trail.at(j)
      if(!a||!b)continue
      const rand=rng(8237+Math.imul(j,31991))
      for(const side of [-1,1])for(const lip of [-1,1])for(let k=0;k<8;k++){
        const t=rand(),m=(j-t)/ROWS
        const x=b.x+(a.x-b.x)*t+(side*SPACING+lip*(.096+(rand()-.41)*.047))*b.scale
        const w=(.0026+rand()**2*.0135)*b.pressure
        p.position.set(x,surface(m,x)+.009*b.pressure+rand()*.006,-m)
        p.rotation.set(.39*rand(),rand()*3,.6*rand())
        p.scale.set(w*1.13,w*.79,w*1.33)
        p.updateMatrix()
        mesh.setMatrixAt(mesh.count++,p.matrix)
      }
    }
    mesh.visible=mesh.count>0
    if(mesh.visible){
      mesh.instanceMatrix.clearUpdateRanges()
      mesh.instanceMatrix.addUpdateRange(0,mesh.count*16)
      mesh.instanceMatrix.needsUpdate=true
    }
  }
}

export function snowField(group:T.Group,powder:T.Texture,env:ReturnType<typeof alpine>) {
  const grid=new SnowGrid()
  const churn=slush(group)
  const sheen={value:1},origin={value:new T.Vector3()}
  const snow=new T.MeshLambertMaterial({color:0xfffaff})
  snow.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{sheen,originAnchor:origin,powderMap:{value:powder},gust:env.u.clock,...lampUniforms,
      wells:{value:wells.map(w=>new T.Vector4(w.x,-w.s,w.r,0))},
      ...env.aerial})
    shader.vertexShader='uniform vec3 originAnchor; attribute float track; attribute vec2 trailUV; varying vec2 groom; varying vec3 spot; varying float groove;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>',`#include <begin_vertex>
       spot=position+(vec3(modelMatrix[3])+originAnchor); groove=track;groom=trailUV;`)
    shader.fragmentShader=`
      varying vec3 spot;
      varying float groove;
      varying vec2 groom;
      uniform float sheen;
      uniform sampler2D powderMap;uniform float gust;uniform vec4 wells[3];
      float hashSnow(vec2 i) {
        vec3 q=fract(i.xyx*vec3(.1031,.1193,.1378));
        q+=dot(q,q.yxz+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float snowNoise(vec2 p){
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hashSnow(i),hashSnow(i+vec2(1,0)),f.x),mix(hashSnow(i+vec2(0,1)),hashSnow(i+1.),f.x),f.y);
      }
      // A tiny population of differently oriented ice facets. Highlights
      // appear only while the sun-eye half vector crosses a facet direction.
      float sparkle(vec2 p,vec3 h,float pixel) {
        vec2 id=floor(p);
        float a=hashSnow(id),b=hashSnow(id+vec2(38.,77.));
        float radius=length(fract(p)-(.18+vec2(a,b)*.64));
        vec3 facet=normalize(vec3((a-.5)*2.31,1.,(b-.5)*2.44));
        float glint=pow(max(0.,dot(facet,h)),84.);
        float edge=.085+pixel*.38;
        return glint*(1.-smoothstep(.0,edge,radius))*(1.-smoothstep(.7,2.3,pixel));
      }\n`+shader.fragmentShader
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\n'+aerial+lampCode)
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 at=spot.xz;
      float metres=length(vViewPosition);
      float station=-spot.z;
      float sideDistance=groom.y-abs(groom.x);
      float blade=1.-smoothstep(.0,.38,abs(groove));
      float rollMask=smoothstep(.65,1.83,sideDistance)*smoothstep(8.,24.,station)*(1.-smoothstep(3945.,3989.,station));
      float seam=abs(fract(groom.x*.239+.5)-.5);
      float laneMark=(1.-smoothstep(.002,.016,seam))*rollMask;
      float ridges=18.55*groom.x+.067*sin(station*1.24)+.06*sin(station*.45+groom.x*2.);
      float alias=1.-smoothstep(.25,.64,fwidth(ridges));
      float press=alias*rollMask*blade;
      float ribs=sin(ridges*6.283185);
      float cone=smoothstep(1615.,1630.,station)*(1.-smoothstep(1801.,1810.,station))*(1.-step(0.,spot.x));
      float paint=(1.-smoothstep(.016,.132,abs(sideDistance-1.42)))*.48*rollMask;
      float takeoff=1.-smoothstep(.06,.183,min(abs(station-216.),min(abs(station-548.),min(abs(station-1136.),min(abs(station-2300.),min(abs(station-2450.),min(abs(station-3012.),abs(station-3610.))))))));
      takeoff=max(takeoff,(1.-smoothstep(.05,.18,abs(station-1732.)))*step(0.,spot.x));
      paint=max(paint,takeoff*(1.-smoothstep(5.91,6.18,abs(groom.x)))*.89);
      float closeUp=1.-smoothstep(1.3,18.,metres);
      float pixel=length(fwidth(at));
      float trail=max(-groove,0.);
      float lip=max(0.,groove)*3.;
      float floe=snowNoise(at*vec2(.53,.187));
      vec2 comb=mat2(.83,-.56,.56,.83)*at;
      comb.x+=.26*floe+.053*sin(at.y*1.31);
      float wind=texture2D(powderMap,comb*vec2(.628,.133)).r;
      float grit=texture2D(powderMap,at*1.9+wind*.056).g;
      float chunk=snowNoise(at*vec2(96.,75.));
      float sand=texture2D(powderMap,vec2(at.y,at.x)*.482).r;
      float grit2=snowNoise(at*vec2(172.,193.));
      float frost=clamp(.68*chunk+.975*grit2-.79,-.48,.48);
      float drift=texture2D(powderMap,comb*vec2(.146,.038)+.03*floe).r;
      float dunes=pow(max(.0,1.-abs(2.*drift-1.21)),3.);
      float flank=at.x+12.+9.*cos(at.y*.046)+1.6*sin(at.y*.133)+2.6*(drift-.57);
      float trough=smoothstep(-.6,3.61,flank);
      float shelf=snowNoise(at*.033+vec2(0.,5.));
      float scour=snowNoise(comb*vec2(3.31,.93)+1.72*floe);
      float windCrest=smoothstep(.44,.59,scour)-.55*smoothstep(.577,.786,scour);
      float occlusion=clamp(.071+.929*trough-.39*smoothstep(.60,.79,shelf),.0,1.);
      float ridge=texture2D(powderMap,vec2(.108*at.x+.024*at.y,.081*at.y)).b;
      float ripple=snowNoise(comb*vec2(29.,1.18));
      float flake=(grit-.58)*.48+(wind-.58)*.76+.131*(ripple-.5)+.073*(chunk-.5);
      diffuseColor.rgb*=clamp(.82+.32*(floe-.45)+.81*(ridge-.58)+flake*(.94+.57*closeUp)+.52*(drift-.58)+.17*(dunes-.49)+.164*(windCrest-.38),.31,1.62);
      diffuseColor.rgb*=1.+(.31*frost+.46*(sand-.59))*closeUp;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.236,.395,.669)*(.87+.22*grit),clamp(trail,0.,1.));
      diffuseColor.rgb*=1.+max(0.,lip)*(.28+.7*chunk);
      diffuseColor.rgb*=1.-laneMark*.14+press*(.092*ribs-.046*cos(12.56637*ridges));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.031,.21,.521),paint*blade);
      diffuseColor.rgb*=mix(vec3(.934,1.018,1.072),vec3(1.),rollMask);
    
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      vec3 driftNormal=mat3(viewMatrix)*vec3((wind-.58)*.46,(ripple-.5)*.15,(ridge-.58)*.51);
      vec3 flakeNormal=mat3(viewMatrix)*vec3((grit-.58)*.37,(chunk-.5)*.146,flake*.64);
      float surfaceSlope=cos(6.283185*ridges)*.20*press;
      normal=normalize(normal+mat3(viewMatrix)*vec3(surfaceSlope,.0,.0)+driftNormal*(2.4-.98*rollMask)+flakeNormal*closeUp*(1.35+lip*1.2));
    `).replace('#include <opaque_fragment>',`
      vec3 viewDir=normalize(vViewPosition);
      vec3 lightVec=mat3(viewMatrix)*vec3(-.47,.105,-.877);
      vec3 H=normalize(viewDir+lightVec);
      float nv=saturate(dot(normal,viewDir)),nh=saturate(dot(normal,H)),nl=saturate(dot(normal,lightVec));
      float fres=.018+.982*pow(1.-saturate(dot(H,viewDir)),5.);
      float a2=.066+.12*grit;
      float D=a2/(PI*pow(1.-nh*nh*(1.-a2),2.));
      float refl=fres*D*nl*.25/max(.1,(.14+.86*nv)*(.14+.86*nl));
      float glint=0.;
      if(closeUp>.0&&sheen>.0) {
        vec3 worldH=inverseTransformDirection(H,viewMatrix);
        vec3 skylightH=normalize(inverseTransformDirection(viewDir,viewMatrix)+vec3(.26,.81,-.38));
        glint=sparkle(at*48.,worldH,pixel*48.)+sparkle(comb*117.,skylightH,pixel*117.);
        glint+=.123*pow(smoothstep(.775,.963,grit2),2.)*pow(chunk,4.);
      
      }
      float sunny=smoothstep(.166,.616,outgoingLight.r);
      vec3 blue=diffuseColor.rgb*vec3(.099,.156,.297)*(.90+.36*nl);
      vec3 amber=outgoingLight*vec3(1.06,.784,.612);
      outgoingLight=mix(blue,amber,occlusion)*(.89+.31*pow(nl,1.21));
      vec3 warm=vec3(1.,.582,.285);
      outgoingLight+=sheen*sunny*warm*occlusion*refl*2.1;
      outgoingLight+=sheen*mix(vec3(.315,.554,1.),vec3(1.,.80,.57),sunny*occlusion)*glint*(7.+4.*lip)*closeUp*(1.-.871*saturate(trail));
      outgoingLight+=vec3(.036,.052,.081)*pow(1.-nv,3.);
      outgoingLight+=warm*max(0.,windCrest-.72)*.27*closeUp*sunny*occlusion;
      outgoingLight*=1.-.19*max(0.,trail)*(.3+.7*chunk);
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.66,.865,1.11),clamp(trail,0.,1.));
      vec3 worldN=inverseTransformDirection(normal,viewMatrix);
      if(cone>0.){
        // Under the ice there is no sun: two portals, three melt shafts.
        float inlet=exp(-max(0.,station-1624.)/10.),outlet=exp(-max(0.,1807.-station)/20.);
        vec3 within=vec3(.022,.066,.150)+inlet*vec3(.17,.24,.40)+outlet*vec3(.40,.31,.30);
        for(int i=0;i<3;i++){float d=length(at-wells[i].xy)/wells[i].z;within+=vec3(.34,.68,.92)*(exp(-d*d*.62)*1.05+exp(-d*.52)*.26);}
        float side=1.-smoothstep(7.4,9.6,abs(groom.x));
        within*=.72+.55*max(0.,dot(worldN,normalize(vec3(0.,.62,-.79))));
        outgoingLight=mix(outgoingLight,diffuseColor.rgb*within*(1.-.35*max(0.,trail))+glint*vec3(.3,.6,.9)*closeUp*.4,cone*side);
      }
      if(lampCount>0)outgoingLight+=diffuseColor.rgb*warmLight(spot,worldN)*.30;
      // Spindrift: thin braided sheets racing across the prepared surface.
      vec2 wd=vec2(dot(at,vec2(.93,-.37)),dot(at,vec2(.37,.93)));
      float sheetA=texture2D(powderMap,vec2(wd.x*.021-gust*.155,wd.y*.215+.045*sin(wd.x*.21+gust*.9))).r;
      float sheetB=texture2D(powderMap,vec2(wd.x*.0083-gust*.052,wd.y*.031+.21)).g;
      float blown=smoothstep(.585,.80,sheetA+.36*(sheetB-.52))*smoothstep(1.6,6.,metres)*(1.-smoothstep(46.,96.,metres))*(1.-cone);
      vec3 airborne=mix(vec3(.30,.39,.62),vec3(1.34,.82,.52),sunny*occlusion);
      outgoingLight=mix(outgoingLight,airborne,blown*.40);
      outgoingLight=atmosphere(outgoingLight,vViewPosition);
      #include <opaque_fragment>
    `).replace('#include <fog_fragment>','')
  }
  const near:SnowTile[]=[],far:SnowTile[]=[]
  const frustum=new T.Frustum(),clip=new T.Matrix4(),translate=new T.Matrix4()
  let previous=Infinity,showTracks=true,inside=false
  function initTile(start:number,fine:boolean) {
    const t=new SnowTile(snow,fine)
    group.add(t.mesh)
    t.begin(start)
    t.fill(newEmpty,false,grid)
    ;(fine?near:far).push(t)
  }
  const newEmpty = new Trail()
  function update(s:number,trail:Trail,enabled:boolean,reset:boolean,room:boolean,camera:T.PerspectiveCamera,lookBehind:boolean,x:number,line:Line) {
    const advanced=grid.prepare(s,x,line)
    const ix=Math.floor(s/CHUNK)
    const rebuild=reset||showTracks!==enabled||inside!==room
    inside=room
    if(previous!==ix||rebuild) {
      for(let d=-8;d<=19;d++) {
        const id=ix+d
        const fine=!room&&d>=-3&&d<=1
        const slots=fine?near:far
        const tile=slots[((id%slots.length)+slots.length)%slots.length]
        if(tile.start!==id*CHUNK||((reset||showTracks!==enabled)&&fine))tile.begin(id*CHUNK)
        if(!tile.ready)tile.fill(trail,enabled,grid)
      }
      previous=ix;showTracks=enabled
    }
    // The sixth slot is kept out of view and prepared while the skier
    // traverses the two preceding chunks. Never expose an incomplete tile.
    if(!room){
      const next=near[(ix+2)%near.length]
      if(next.start!==(ix+2)*CHUNK)next.begin((ix+2)*CHUNK)
      if(!next.ready)next.fill(newEmpty,false,grid,16)
    }
    // Test complete terrain bounds in the camera's local frame. An eye shift
    // or C look-back therefore shows the correct tiles in the very same frame.
    translate.makeTranslation(group.position.x,group.position.y,group.position.z)
    clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(translate)
    frustum.setFromProjectionMatrix(clip)
    for(const t of near){
      const d=t.start/CHUNK-ix
      t.mesh.visible=!room&&t.ready&&d>=-3&&d<=1&&frustum.intersectsBox(t.bounds)
    }
    for(const t of far){
      const d=t.start/CHUNK-ix
      const inRange=room?(d>=-3&&d<=4):((d>=-8&&d< -3)||(d>1&&d<=12))
      t.mesh.visible=inRange&&frustum.intersectsBox(t.bounds)
    }
    churn(s,trail,enabled&&!room&&lookBehind,rebuild)
    if(enabled&&!room&&advanced) for(const t of near) if(t.start<=s+12.2&&t.start+CHUNK>=s-5) t.carve(s,trail,grid)
  }
  function* build() {
    for(let i=0;i<28;i++) {
      initTile((i>19?i-28:i)*CHUNK,false)
      if(i%4===3) yield (i+1)/48
    }
    for(let i=0;i<6;i++) {
      initTile((i>2?i-6:i)*CHUNK,true)
      yield (31+3.4*i)/48
    }
  }
  return {update,build,sheen,origin,grid}
}
