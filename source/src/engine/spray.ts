import * as T from 'three'
import {canyon,clamp} from './course'
import {grade,rng,type Skier} from './slope'
import type {Env} from './resort/mason'

// Everything the skis throw up, in three scales that share one contact point:
// a standing sheet peeling off the loaded edges, billowing smoke that hangs in
// the wake, and separate crystals drawn as short shutter streaks.
const LIGHT=`
  const vec3 SUN=vec3(-.47,.105,-.877);
  // Powder is mostly air. Low sun behind it comes straight through the thin
  // parts, while the thick parts fall back to the blue of the sky.
  vec3 powder(float thick,float edge,vec3 ray,float sunny){
    float mu=max(0.,dot(ray,SUN));
    float phase=.34+.75*pow(mu,3.)+1.9*pow(mu,22.);
    vec3 through=vec3(3.5,1.56,.66)*phase*exp(-thick*1.9)*(.50+.9*edge);
    return through*sunny+vec3(.32,.42,.68)*(.60+.38*edge)*(1.-.25*sunny*mu);
  }`
export function powder(group:T.Group,env:Env) {
  const count=2400,random0=2844
  let rand=rng(random0)
  const xyz=new Float32Array(count*3),vel=new Float32Array(count*3)
  const age=new Float32Array(count),scale=new Float32Array(count),heat=new Float32Array(count)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(xyz,3))
  geo.setAttribute('velocity',new T.BufferAttribute(vel,3))
  geo.setAttribute('life',new T.BufferAttribute(age,1))
  geo.setAttribute('scale',new T.BufferAttribute(scale,1))
  geo.setAttribute('spark',new T.BufferAttribute(heat,1))
  const height={value:720},shared={sunny:{value:1},billow:env.u.billow,clock:{value:0}}
  const pace={value:new T.Vector3()}
  const crystals=new T.Points(geo,new T.ShaderMaterial({
    uniforms:{height,pace,...shared},transparent:true,depthWrite:false,
    vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec3 velocity;attribute float life,scale,spark;
      uniform float height;uniform vec3 pace;
      varying float a,hot,slim;varying vec2 dir;varying vec3 ray;
      void main(){
        vec4 world=modelMatrix*vec4(position,1.),p=viewMatrix*world;
        gl_Position=projectionMatrix*p;ray=normalize(world.xyz-cameraPosition);
        // Half a 1/60 s shutter of motion relative to the travelling lens.
        vec4 q=projectionMatrix*(p+viewMatrix*vec4((velocity-pace)*.0083,0.));
        vec2 move=(q.xy/max(.05,q.w)-gl_Position.xy/max(.05,gl_Position.w))*vec2(projectionMatrix[1][1]/projectionMatrix[0][0],1.)*height*.5;
        float size=clamp(height*scale/max(.12,-p.z),1.3,height*.012);
        float len=min(length(move),height*.055);
        dir=len>.5?normalize(move):vec2(1.,0.);
        gl_PointSize=size+len;slim=size/gl_PointSize;
        a=life*smoothstep(.25,.9,-p.z)*mix(1.,.42,smoothstep(0.,height*.03,len));hot=spark;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float sunny;varying float a,hot,slim;varying vec2 dir;varying vec3 ray;${LIGHT}
      void main(){
        #include <logdepthbuf_fragment>
        vec2 d=gl_PointCoord-.5;d.y=-d.y;
        float along=dot(d,dir),off=dot(d,vec2(-dir.y,dir.x));
        along=max(0.,abs(along)-.5*(1.-slim));
        float r=length(vec2(along,off))/max(slim,.02);
        float m=1.-smoothstep(.12,.5,r);
        vec3 c=hot>.5?vec3(12.,3.4,.35):powder(.12,1.,ray,sunny)*1.35;
        gl_FragColor=vec4(c,a*m*(hot>.5?1.:.8));if(gl_FragColor.a<.01)discard;
      }`
  }))
  crystals.frustumCulled=false;crystals.renderOrder=66;group.add(crystals)

  // Smoke: camera-facing quads, eroded by the same inverted-Worley volume that
  // shapes the avalanche.
  const puffs=190,card=new T.PlaneGeometry(1,1),cloud=new T.InstancedBufferGeometry()
  cloud.index=card.index;cloud.setAttribute('position',card.attributes.position)
  const where=new T.InstancedBufferAttribute(new Float32Array(puffs*4),4),look=new T.InstancedBufferAttribute(new Float32Array(puffs*4),4)
  where.setUsage(T.DynamicDrawUsage);look.setUsage(T.DynamicDrawUsage)
  cloud.setAttribute('where',where);cloud.setAttribute('look',look);cloud.instanceCount=puffs
  const drift=new Float32Array(puffs*3),span=new Float32Array(puffs)
  const smoke=new T.Mesh(cloud,new T.ShaderMaterial({uniforms:shared,transparent:true,depthWrite:false,
    vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec4 where,look;varying vec2 q,sunAt;varying vec4 v;varying vec3 ray;varying float near;
      void main(){
        vec4 view=modelViewMatrix*vec4(where.xyz,1.);float c=cos(look.z),s=sin(look.z);
        q=position.xy;view.xy+=mat2(c,s,-s,c)*position.xy*where.w;
        vec3 l=mat3(viewMatrix)*vec3(-.47,.105,-.877);sunAt=normalize(mat2(c,-s,s,c)*l.xy+1e-4);
        ray=normalize((modelMatrix*vec4(where.xyz,1.)).xyz-cameraPosition);
        v=look;near=smoothstep(.55,2.5,-view.z);if(look.x<=.001)view=vec4(0.,0.,9.,1.);
        gl_Position=projectionMatrix*view;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform highp sampler3D billow;uniform float sunny,clock;varying vec2 q,sunAt;varying vec4 v;varying vec3 ray;varying float near;${LIGHT}
      float dense(vec2 p){
        vec3 k=vec3(p*.46+v.w,v.w*2.7+v.y*.35);
        float n=.62*texture(billow,k).r+.38*texture(billow,k*2.3).g;
        return smoothstep(.0,.62,(1.-length(p)*2.04)*1.05+(n-.62)*1.35);
      }
      void main(){
        #include <logdepthbuf_fragment>
        float d=dense(q);if(d<.01)discard;
        float edge=clamp(.5+1.6*(d-dense(q+sunAt*.13)),0.,1.);
        gl_FragColor=vec4(powder(d*1.1,edge,ray,sunny),d*v.x*near);
      }`}))
  smoke.frustumCulled=false;smoke.renderOrder=65;group.add(smoke)

  // The sheet: a ballistic surface anchored to the edge. It is a standing wave
  // in the skier's frame, so only the texture streams.
  const A=30,U=20,LAYERS=4
  const seat:number[]=[],kind:number[]=[],index:number[]=[]
  for(const side of [-1,1])for(let l=0;l<LAYERS;l++){
    const base=kind.length/2
    for(let j=0;j<=A;j++)for(let i=0;i<=U;i++){
      seat.push(j/A,i/U,l);kind.push(side,l/(LAYERS-1))
      if(i&&j){const o=base+j*(U+1)+i;index.push(o-U-2,o-U-1,o-1,o-U-1,o,o-1)}
    }
  }
  const fan=new T.BufferGeometry()
  fan.setAttribute('position',new T.Float32BufferAttribute(seat,3));fan.setAttribute('kind',new T.Float32BufferAttribute(kind,2));fan.setIndex(index)
  const wave={force:{value:new T.Vector2()},speed:{value:0},descent:{value:0},...shared}
  const sheet=new T.Mesh(fan,new T.ShaderMaterial({uniforms:wave,side:T.DoubleSide,transparent:true,depthWrite:false,
    vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec2 kind;uniform vec2 force;uniform float speed,descent,clock;
      varying vec3 q,ray;varying float power,near;
      void main(){
        float a=position.x,u=position.y,l=kind.y,side=kind.x;
        power=side<0.?force.x:force.y;
        float t=u*(.26+.33*power)*(.84+.30*l);
        float swell=.82+.22*sin(a*9.+l*4.-clock*13.)+.13*sin(a*21.-clock*23.+l*7.);
        float out_=(1.0+3.1*power)*(.62+.55*l)*swell,up=(.9+3.9*power)*(1.12-.34*l)*swell;
        vec3 p;
        p.x=side*(.13+out_*t+.05*l);
        p.z=mix(-1.42,.62,a)+speed*(.085+.05*l)*t;
        p.y=.015+up*t-5.2*t*t-p.z*descent*0.;
        vec4 world=modelMatrix*vec4(p,1.),view=viewMatrix*world;
        ray=normalize(world.xyz-cameraPosition);near=smoothstep(.30,1.05,-view.z);
        q=vec3(a,u,l+side*.37);
        gl_Position=projectionMatrix*view;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform highp sampler3D billow;uniform float sunny,clock,speed;varying vec3 q,ray;varying float power,near;${LIGHT}
      void main(){
        #include <logdepthbuf_fragment>
        float flow=clock*(1.1+.045*speed);
        vec3 k=vec3(q.x*1.55-q.y*.30,q.y*.95-flow,q.z*1.7);
        float lobe=texture(billow,k*.62).r,fine=texture(billow,k*vec3(1.9,1.15,1.)).g,dust=texture(billow,k*vec3(5.1,2.9,1.)).g;
        float n=.36*lobe+.36*fine+.28*dust;
        // Dense where it leaves the edge, torn into fingers at the lip.
        float d=smoothstep(.0,.34,n-.27-.42*pow(q.y,1.2)+.08*power);
        float ends=smoothstep(.02,.30,q.x+(n-.62)*.55-.10*q.y)*(1.-smoothstep(.62,1.,q.x))*smoothstep(0.,.05,q.y)*(1.-smoothstep(.80,1.,q.y));
        float alpha=d*ends*near*smoothstep(0.,.35,power+.04)*(.24+.40*power)*(1.-.35*q.y);
        if(alpha<.004)discard;
        float thick=d*(1.15-.85*q.y);
        vec3 c=powder(thick,smoothstep(.35,.75,fine),ray,sunny);
        c*=.72+.62*fine;c+=(.25+sunny)*vec3(4.2,2.6,1.5)*smoothstep(.70,.88,dust)*(1.-.6*thick)*.8;
        gl_FragColor=vec4(c,alpha);
      }`}))
  sheet.frustumCulled=false;sheet.renderOrder=64;group.add(sheet)

  let next=0,pending=0,puff=0,queue=0
  const smooth=[0,0]
  function reset(){
    rand=rng(random0);age.fill(0);look.array.fill(0);span.fill(0);next=pending=puff=queue=0;smooth[0]=smooth[1]=0
    geo.attributes.life.needsUpdate=look.needsUpdate=true
  }
  function breathe(x:number,y:number,z:number,vx:number,vy:number,vz:number,size:number,alpha:number,life:number){
    const i=puff++%puffs
    where.setXYZW(i,x,y,z,size);look.setXYZW(i,alpha,0,rand()*6.28,rand()*7)
    drift.set([vx,vy,vz],i*3);span[i]=life;strength[i]=alpha
  }
  const strength=new Float32Array(puffs)
  function tick(p:Skier,dt:number,landed=false) {
    const v=clamp(p.speed/27),drag=Math.exp(-2.5*dt)
    for(let i=0;i<count;i++) if(age[i]>0) {
      age[i]=Math.max(0,age[i]-2.4*dt)
      const k=i*3
      vel[k+1]-=dt*9.8
      for(let j=k;j<k+3;j++) xyz[j]+=dt*vel[j]
    }
    for(let i=0;i<puffs;i++)if(span[i]>0){
      const a=look.getY(i)+dt/span[i]
      if(a>=1){span[i]=0;look.setX(i,0);continue}
      const k=i*3
      for(let j=0;j<3;j++)drift[k+j]*=drag
      drift[k+1]-=.55*dt
      where.setXYZW(i,where.getX(i)+drift[k]*dt,where.getY(i)+drift[k+1]*dt,where.getZ(i)+drift[k+2]*dt,where.getW(i)+dt*(1.5-.8*a)*(.5+strength[i]))
      look.setY(i,a);look.setX(i,strength[i]*Math.min(1,a*9)*(1-a)**1.5)
      look.setZ(i,look.getZ(i)+dt*.35*(i%2?1:-1))
    }
    const outside=p.s>4&&p.s<3996
    crystals.visible=smoke.visible=outside
    const snow=p.grounded&&!p.grinding&&p.speed>2&&outside
    const carve=Math.abs(p.bank)**1.35,brake=p.braking?1:0
    // Snow leaves on the outside of the turn; braking throws it both ways.
    const want=[0,1].map(i=>snow?v*clamp(.10+Math.max(0,(i?-1:1)*p.bank)**1.25*.98+brake*.55+p.impact*.9,0,1):0)
    for(let i=0;i<2;i++)smooth[i]+=(want[i]-smooth[i])*(1-Math.exp(-dt*(want[i]>smooth[i]?9:p.grounded?5:22)))
    wave.force.value.set(smooth[0],smooth[1]);wave.speed.value=p.speed
    shared.clock.value+=dt
    shared.sunny.value=(1-p.echo)*(1-.55*canyon(p.s))
    const descent=grade(p.s,p.x,-Math.tan(p.yaw))
    pace.value.set(-Math.sin(p.yaw)*p.speed,p.grounded?descent*p.speed:p.vertical,-Math.cos(p.yaw)*p.speed)
    sheet.visible=outside&&(smooth[0]>.012||smooth[1]>.012)
    sheet.position.set(p.x,p.y,-p.s);sheet.rotation.set(Math.atan(descent),p.yaw,-.10*p.bank,'YXZ')
    if(p.grounded&&p.speed>2&&outside) {
      const sin=Math.sin(p.yaw),cos=Math.cos(p.yaw)
      if(!p.grinding){
        queue+=dt*v*(9+78*carve+52*brake)+(landed?34:0)
        while(queue>=1){
          queue--
          const side=brake&&rand()>.5?1:rand()>.5+.46*p.bank?1:-1,u=landed?(rand()-.5)*1.8:-.5+1.3*rand(),k=.5+.5*rand()
          breathe(p.x+side*(.16+.3*rand())-sin*u,p.y+.05+u*descent,-p.s-cos*u,
            side*(.5+(landed?4.4:3.6*carve+1.4*brake)*k)-sin*p.speed*.7,descent*p.speed*.75+.35+(1.9*carve+(landed?2.6:0))*k,-cos*p.speed*(.58+.26*rand()),
            .16+.20*rand(),(.20+.42*carve+.2*brake+(landed?.34:0))*(.7+.5*rand())*(.4+.6*v),.75+.75*rand())
        }
      }
      pending+=p.grinding?dt*735:dt*v*(620+5200*carve+(p.braking?2400:0))+(landed?520:0)
      while(pending>=1) {
        pending--
        const i=next++%count,k=i*3
        const side=rand()>.5+.42*p.bank?1:-1
        if(p.grinding){
          xyz[k]=p.x+side*(.178+.094*rand());xyz[k+1]=p.y+.084+descent*.88;xyz[k+2]=-p.s-.88
          vel[k]=side*(.83+4.17*rand());vel[k+1]=descent*p.speed*.65+1.26+3.38*rand()
          vel[k+2]=-p.speed*.83+rand()*1.4;heat[i]=1
          scale[i]=.006+rand()*.009;age[i]=.73+.27*rand()
          continue
        }
        heat[i]=0
        const u=1.35*rand()-.2,out=rand()
        xyz[k]=p.x+side*(.15+.12*rand())-sin*u
        xyz[k+1]=p.y+.03+u*descent
        xyz[k+2]=-p.s-cos*u
        vel[k]=side*(.7+(1.6+4.9*carve)*out)-sin*p.speed*.9
        vel[k+1]=p.speed*descent*.985+(landed?4.2:.7+3.9*carve)*rand()+v*.8*rand()
        vel[k+2]=-cos*p.speed*(.80+.17*rand())
        scale[i]=.0022+rand()**3*.0075
        age[i]=.5+rand()*.5
      }
    }
    for(const attr of Object.values(geo.attributes)) attr.needsUpdate=true
    where.needsUpdate=look.needsUpdate=true
  }
  return {tick,reset,height,sheet,smoke,crystals}
}
