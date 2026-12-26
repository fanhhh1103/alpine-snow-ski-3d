import {rng} from './slope'

// The Y-zero of a union of tilted, elongated spires. Each plane is normalized
// in three dimensions before solving for y. Smoothing the ridgeline, scaling
// both mesh steps with distance and evaluating the same field on either side
// of the seam avoid the radial slivers of the first prototype.
const random=rng(810473)
type Ridge={x:number,z:number,top:number,r2:number,planes:Float32Array}
const field:Ridge[]=[]
function spire(a:number,r:number,h:number,w:number,length:number,heading:number) {
  const planes=new Float32Array(24)
  for(let i=0;i<8;i++) {
    const t=Math.PI*i/4
    const u=(h+285)/w*Math.sin(t),v=(h+285)/length*Math.cos(t)
    const x=u*Math.cos(heading)+v*Math.sin(heading)
    const z=v*Math.cos(heading)-u*Math.sin(heading)
    const inv=1/Math.hypot(x,z,1)
    planes.set([x*inv,inv,z*inv],i*3)
  }
  field.push({x:r*Math.sin(a),z:-r*Math.cos(a),top:h,r2:(w*w+length*length)*3.1,planes})
}
for(const [a,r,h,w,l,t] of [
  [-1.32,450,397,203,344,-.29],[-1.085,557,424,211,314,-.43],
  [-.934,684,241,196,294,-.22],[-.814,746,92,136,267,-.25],
  [-.708,977,-25,115,282,-.24],[-.17,1593,35,412,465,.7],
  [.101,1402,146,414,370,.86],[.326,1097,204,424,437,.87],
  [.508,968,238,495,351,1.25],[.682,986,307,497,371,1.08],
  [.803,890,269,385,330,1.22],[1.19,780,270,409,337,1.23],
  [1.51,673,406,327,448,1.04],[1.93,865,444,439,337,.35],
  [2.45,1216,277,594,335,.21],[2.87,927,272,463,477,.23],
  [-2.91,822,182,390,453,.22],[-2.4,910,403,494,607,.58],
  [-1.93,620,253,448,379,.15],[-1.59,628,426,395,356,.17]
]) {
  spire(a,r,h,w,l,t)
  for(let i=0;i<4;i++){
    const k=random(),step=(random()-.5)*.271
    spire(a+step,r*(1-.36*k),h*(1-.68*k)-random()*52,w*(.59+.24*k),l*(.65+.19*k),t+step*2)
  }
}
for(let i=0;i<64;i++) {
  const a=i*Math.PI/32
  spire(a,2250+random()*730,-65+random()*148+123*Math.sin(a+.17),402+random()*260,540,a)
}
// Phase 5. One unmistakable pyramid beside the sun, its shoulders, and two
// further ranks of ridges fading into the evening. These use their own random
// stream so every Phase 4 peak keeps its original position.
const later=rng(550291)
for(const [a,r,h,w,l,t] of [
  [-.205,1880,612,560,520,.62],[-.268,1840,372,330,520,.15],[-.125,1930,398,350,560,.95],[-.215,1700,214,360,430,.4],
  [-.36,2560,205,470,520,.3],[-.62,2380,268,430,470,-.3],[-.735,2050,232,350,420,-.25],[-.86,1720,318,360,420,-.4],
  [.03,2380,335,420,560,.7],[.2,2620,418,470,610,.8]
]) {
  spire(a,r,h,w,l,t)
  for(let i=0;i<3;i++){
    const k=later(),turn=(later()-.5)*.16
    spire(a+turn,r*(1-.1*k),h*(.86-.5*k)-later()*60,w*(.46+.2*k),l*(.5+.2*k),t+turn*3)
  }
}
for(let i=0;i<46;i++){
  const a=i*Math.PI/23+later()*.09
  spire(a,2760+later()*560,40+later()*215,300+later()*240,430,a+later())
}
const table=Float32Array.from({length:256*256},()=>random())
function noise(x:number,y:number) {
  const a=Math.floor(x),b=Math.floor(y)
  let u=x-a,v=y-b
  u=u*u*(3-2*u);v=v*v*(3-2*v)
  const i=(b&255)*256,j=((b+1)&255)*256,l=a&255,r=(a+1)&255
  return (table[i+l]*(1-u)+table[i+r]*u)*(1-v)+(table[j+l]*(1-u)+table[j+r]*u)*v
}
function mountain(x:number,z:number) {
  const X=x+72*(noise(x*.006,z*.0045)-.5)+23*(noise(x*.021,z*.016)-.5)
  const Z=z+79*(noise(z*.005,x*.0039)-.5)
  let h=-391
  for(const r of field) {
    let y=r.top
    if(y<h) continue
    const dx=X-r.x,dz=Z-r.z
    if(dx*dx+dz*dz>r.r2)continue
    const p=r.planes
    for(let j=0;j<24;j+=3) {
      const a=dx*p[j]+dz*p[j+2]
      y=Math.min(y,r.top-a/p[j+1])
      if(y<h)break
    }
    h=Math.max(h,y)
  }
  let u=X*.012,v=Z*.009,amp=83,gain=1
  for(let k=0;k<6;k++){
    const ridge=1-2*Math.abs(noise(u,v)-.5)
    h+=amp*(ridge*ridge-.41)*gain
    gain=.55+.45*ridge
    amp*=.49
    const next=u*1.845+v*.93;v=v*1.845-u*.93;u=next
  }
  // Differential erosion across dipping layers.
  return h+3.5*Math.tanh(2.9*Math.sin(.065*h+.015*x+.006*z))
}

const cols=1536,rows=224
const pos=new Float32Array((cols+1)*(rows+1)*3)
const indices=new Uint32Array(cols*rows*6)
let idx=0
for(let i=0;i<=cols;i++) {
  const u=i/cols*2-1,a=Math.PI*(.527*u+.473*u*u*u)
  for(let j=0;j<=rows;j++) {
    const r=164*Math.pow(21.1,j/rows)
    const x=r*Math.sin(a),z=-r*Math.cos(a)
    const y=mountain(x,z)
    const k=i*(rows+1)+j
    pos.set([x,y,z],3*k)
    if(i<cols&&j<rows) {
      const b=k+rows+1
      indices.set([k,b,k+1,b,b+1,k+1],idx)
      idx+=6
    }
  }
}
// Round narrow pinnacles at the scale of erosion, while leaving the fractured
// low faces to the triplanar shader. The filter wraps in azimuth.
const original=new Float32Array(pos.length/3)
for(let i=0;i<original.length;i++)original[i]=pos[i*3+1]
for(let i=0;i<=cols;i++)for(let j=0;j<=rows;j++){
  const at=i*(rows+1)+j
  const radius=8
  let mean=0
  for(let q=-radius;q<=radius;q++){
    const k=((i+q+cols)%cols)*(rows+1)+j
    mean+=(radius+1-Math.abs(q))*original[k]
  }
  mean/=81
  const t=original[at]
  const y=mean+(t-mean)*(t>mean?.24:.51)
  const x=pos[at*3],z=pos[at*3+2]
  const angle=Math.atan2(x,-z)
  const crest=Math.max(0,1-Math.abs(angle-.46)*2.36)
  pos[at*3+1]=y+crest*27
}
// Grazing self-shadow, horizon occlusion and a local downhill slope estimate.
// The result is computed once, off the render thread.
const shade=new Float32Array(pos.length/3*2)
function elevation(x:number,z:number) {
  const a=Math.atan2(x,-z)/Math.PI
  let u=a
  for(let k=0;k<4;k++)u-=(u*(.527+.473*u*u)-a)/(.527+1.419*u*u)
  const col=Math.min(cols-1,Math.max(0,Math.round((u+1)*.5*cols)))
  const row=Math.round(rows*Math.log(Math.hypot(x,z)/164)/Math.log(21.1))
  return row<0||row>rows?-510:pos[(col*(rows+1)+row)*3+1]
}
for(let i=0;i<pos.length/3;i++){
  const x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2]
  let angle=-.27
  if(y> -345)for(let t=12;t<1430;t*=1.42){
    angle=Math.max(angle,(elevation(x-.47*t,z-.877*t)-y-4.2)/t)
    if(angle>.29)break
  }
  shade[i*2]=Math.max(0,Math.min(1,(.15-angle)*13))
  const lap=elevation(x+23,z)+elevation(x-23,z)+elevation(x,z-23)+elevation(x,z+23)-4*y
  shade[i*2+1]=Math.min(1,Math.max(.43,.89-lap*.005))
}
self.postMessage({pos,indices,shade},{transfer:[pos.buffer,indices.buffer,shade.buffer]})

// Periodic, band-limited cloud extinction and its bias toward the sunset.
// The volume is transported in metres and integrated again along each eye ray.
const size=96
const nodes=Float32Array.from({length:32**3},()=>random())
function value(x:number,y:number,z:number,n:number) {
  const l=Math.floor(x),b=Math.floor(y),p=Math.floor(z)
  const x0=l&(n-1),x1=(l+1)&(n-1),y0=32*(b&(n-1)),y1=32*((b+1)&(n-1))
  const z0=1024*(p&(n-1)),z1=1024*((p+1)&(n-1))
  let u=x-l,v=y-b,w=z-p
  u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w)
  return (1-w)*((nodes[x0+y0+z0]*(1-u)+nodes[x1+y0+z0]*u)*(1-v)
      +(nodes[x0+y1+z0]*(1-u)+nodes[x1+y1+z0]*u)*v)
    +w*((nodes[x0+y0+z1]*(1-u)+nodes[x1+y0+z1]*u)*(1-v)
      +(nodes[x0+y1+z1]*(1-u)+nodes[x1+y1+z1]*u)*v)
}
const volume=new Uint8Array(size**3*4)
for(let z=0;z<size;z++)for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const i=(x+size*(y+size*z))*4
  let density=0,step=.524
  for(let n=4;n<=32;n*=2) {
    density+=step*value(x*n/size,y*n/size,z*n/size,n)
    step*=.53
  }
  volume[i]=Math.min(255,Math.round(density*255))
}
const wrap=(x:number)=>(x+size)%size
for(let z=0;z<size;z++)for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const i=(x+size*(y+size*z))*4
  // The cloud moves as one volume. Pack the density at both points along
  // the sun ray so every ray step reads one shared trilinear footprint.
  volume[i+1]=volume[(wrap(x-2)+size*(wrap(y+1)+size*wrap(z-3)))*4]
  volume[i+2]=volume[(wrap(x-5)+size*(wrap(y+1)+size*wrap(z-8)))*4]
  volume[i+3]=volume[(wrap(3*x)+size*(wrap(3*y)+size*wrap(3*z)))*4]
}
// Tileable inverted Worley. Convex lobes are what makes a powder avalanche and
// the crown of a cloud read as cauliflower rather than as smoke.
const BILLOW=64
function cells(n:number){
  const dots=Float32Array.from({length:n*n*n*3},()=>later())
  const field=new Float32Array(BILLOW**3)
  let i=0
  for(let z=0;z<BILLOW;z++)for(let y=0;y<BILLOW;y++)for(let x=0;x<BILLOW;x++){
    const px=x*n/BILLOW,py=y*n/BILLOW,pz=z*n/BILLOW
    const cx=Math.floor(px),cy=Math.floor(py),cz=Math.floor(pz)
    let best=9
    for(let c=-1;c<=1;c++)for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){
      const k=3*((cx+a+n)%n+n*((cy+b+n)%n+n*((cz+c+n)%n)))
      const dx=cx+a+dots[k]-px,dy=cy+b+dots[k+1]-py,dz=cz+c+dots[k+2]-pz
      const d=dx*dx+dy*dy+dz*dz
      if(d<best)best=d
    }
    field[i++]=Math.max(0,1-Math.sqrt(best))
  }
  return field
}
const billow=new Uint8Array(BILLOW**3*2)
{
  const [a,b,c,d]=[4,8,15,24].map(cells)
  for(let i=0;i<a.length;i++){
    billow[i*2]=255*Math.min(1,.6*a[i]+.28*b[i]+.17*c[i])
    billow[i*2+1]=255*Math.min(1,.5*b[i]+.34*c[i]+.22*d[i])
  }
}
self.postMessage({volume,size,billow,billowSize:BILLOW},{transfer:[volume.buffer,billow.buffer]})
