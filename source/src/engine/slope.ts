import {BRIDGE,MERGE,FINISH,ICE_IN,ICE_OUT,LIP,SPLIT,canyon,clamp,ease,gates,gateAt,kickers,park,
  rails,railLift,split,spread,village,type Line,type Trick} from './course'
export {LIP,clamp,ease}

export const LENGTH=4000,START_DOOR=3,END_DOOR=3996,STEP=1/120
const GRAVITY=11.2
/** The village brook runs this far outside the right-hand net. */
export const CREEK=8.2
export const creekDepth=(s:number)=>2.05*ease(3652,3680,s)*(1-ease(3896,3922,s))
/** Snow level around the summit terminal, metres above the run. */
export const PAD=4.6
export const padLevel=(s:number)=>.9+(PAD-.9)*ease(17,43,s)
export const damp=(x:number,y:number,k:number,dt:number)=>y+(x-y)*Math.exp(-k*dt)
export function rng(seed:number) {
  return () => ((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296
}
export function forest(s:number) {
  return ease(660,960,s)*(1-ease(2400,2800,s))+ease(3240,3650,s)
}
export function center(s:number) {
  const wave=23*Math.sin(s*.009)+10*Math.sin(s*.015)+forest(s)*10*Math.cos(s*.026)
  return ease(100,490,s)*(1-ease(3710,3950,s))*wave*(1-split(s))*(1-.84*park(s))+
    canyon(s)*7.1*Math.sin(s*.03)+village(s)*3.7*Math.cos(s*.031)
}
export function halfWidth(s:number) {
  const w=13.6+1.46*Math.sin(s*.014)+2.32*canyon(s)-2.55*village(s)+1.93*park(s)
  return w*(1-split(s))+6.84*split(s)
}
export const lane=(s:number)=>halfWidth(s)+spread(s)
export const lineX=(s:number,line:Line)=>center(s)+(line==='bridge'?spread(s):line==='ice'?-spread(s):0)
export const indoor=(s:number)=>1-ease(START_DOOR-2,START_DOOR+2,s)+ease(END_DOOR-2,END_DOOR+2,s)
export const inCavern=(s:number,branch:Line)=>branch==='ice'?ease(ICE_IN-2,ICE_IN+4,s)*(1-ease(ICE_OUT-4,ICE_OUT+2,s)):0
export function elevation(s:number) {
  const u=clamp(s-6,0,3984),d=u-Math.max(0,u-3956)**2/56
  const crest=Math.min(d,36),steep=(d-crest)+crest*crest/72
  const roll=6*Math.sin(d*.014)+2*Math.sin(d*.026)
  const fall=(.16*d+102*(1-Math.exp(-steep*.0041))+roll*ease(10,120,d))*(.4+.6*ease(0,24,d))
  let rise=0
  for(const k of kickers) {
    if(s<k.s-k.run||s>k.s+14)continue
    rise=k.rise*(s<k.s?clamp(1+(s-k.s)/k.run)**2:1-ease(k.s,k.s+14,s))
    break
  }
  const swells=ease(120,220,s)*(1-ease(3800,3960,s))*(1-.91*park(s))*(1-split(s))*
    (.79*Math.sin(s*.059)+.37*Math.sin(s*.094))
  return 800-fall+swells+rise-17*ease(LIP,LIP+51,s)
}
// Right fork: a raised wood take-off, a 40m break above the ravine,
// then a deck with a long forgiving run-out. The left channel stays low.
export function bridgeShape(s:number){
  return 5.9*ease(1577,1674,s)
    +4.6*clamp((s-(BRIDGE-25))/25)**2*(1-ease(BRIDGE,BRIDGE+11,s))
    -19*ease(BRIDGE,BRIDGE+13,s)*(1-ease(BRIDGE+25,BRIDGE+44,s))
    -5.9*ease(BRIDGE+3,BRIDGE+100,s)
}
// Every terrain row shares one cross section. Precompute its longitudinal
// terms once rather than redoing multiple curves at each of the 97 vertices.
export function rowProfile(s:number) {
  const m=split(s),c=canyon(s),width=halfWidth(s)
  // Level ground for the summit terminal and the village. Both begin outside
  // the netting, so the ridden surface is untouched.
  const pad=ease(-14,1,s)*(1-ease(72,92,s)),town=ease(3600,3690,s)*(1-ease(4006,4060,s))
  return {s,m,c,width,pad,town,envelope:ease(9,37,s)*(1-ease(3928,3982,s)),flow:.036*Math.sin(s*.048),
    left:.77+.21*Math.sin(s*.047-1),right:.77+.21*Math.sin(s*.047+1),
    gorge:m?m*(7.9+1.48*Math.sin(s*.107)):0,
    drop:m?bridgeShape(s)*m:0,ice:m?3.02*ease(1550,1630,s)*(1-ease(1780,1890,s)):0}
}
export function crossSection(s:number,dx:number,row=rowProfile(s)) {
  const {m,c,width,envelope}=row
  const local=Math.abs(dx)-13.6*m,edge=local-width,u=Math.abs(local)
  const ripples=.048*Math.sin(s*.54+dx*.42)+.081*Math.sin(dx*.46-s*.18)
  const inside=clamp(dx,-16,16)
  const base=(ripples+.0018*inside*inside+inside*row.flow)*(1-.86*c)*(1-.86*m)
  // Quadratic transition into a constant tan(35°) traverse.
  const wall=Math.max(0,Math.min(u,width+7)-1.14)
  const pipe=.70020754*(wall<4?wall*wall/8:wall-2)
  const turn=Math.max(0,Math.min(9,edge+4.55))
  const berm=.046*turn*turn*(dx<0?row.left:row.right)*(1-c)
  let outer=0
  if(edge> -1.9) {
    const bank=Math.max(0,edge)
    const pack=ease(-.39,3.2,edge)*envelope
    const lumps=.64+.355*Math.cos(s*.694+dx*.312)+.33*Math.sin(dx*.997-s*.45)
    const drift=1.68+.92*Math.sin(s*.152+dx*.43)+.73*Math.cos(s*.211-dx*.217)
    outer=pack*(lumps+ease(1,15,edge)*drift)
      +bank*(.163+.076*Math.cos(s*.014+dx*.009))*ease(0,18,bank)
      +ease(14,141,bank)*(14+13*Math.sin(s*.016+dx*.013))
    if(row.town>0)outer*=1-row.town*(.80-.42*ease(40,120,bank))
    if(row.town>0&&dx>0){const w=Math.abs(edge-CREEK);if(w<4.6)outer-=creekDepth(s)*(1-ease(1.1,4.6,w))}
    if(row.pad>0&&dx>15)outer+=(padLevel(s)-outer)*row.pad*ease(15.4,19.5,dx)*(1-ease(48,62,dx))
  }
  let fork=0
  if(m>0) {
    const divide=ease(4.66,12,-local)*row.gorge
    const right=ease(1.8,7.1,dx)*(1-ease(18.94,25.88,dx))
    fork=divide+right*row.drop-(1-ease(-7.1,-1.8,dx))*row.ice
  }
  return envelope*(base+c*pipe+berm)+outer+fork
}
export const surface=(s:number,x:number)=>elevation(s)+crossSection(s,x-center(s))
export const grade=(s:number,x:number,dxds=0)=>(surface(s+.3,x+.3*dxds)-surface(s-.3,x-.3*dxds))/.6
export const bankGrade=(s:number,x:number)=>(surface(s,x+.25)-surface(s,x-.25))*2
export function originAt(s:number) {
  const station=64*Math.round(s/64)
  return {x:center(station),y:elevation(station),z:-station}
}
export function localPoint(s:number,x:number,y:number,origin:ReturnType<typeof originAt>) {
  return {x:x-origin.x,y:y-origin.y,z:-s-origin.z}
}
export function skiMix(speed:number,bank:number,grounded:boolean,s:number,braking=false) {
  const room=indoor(s), v=clamp(speed/30)
  return {
    frictionGain:grounded?(1-.95*room)*clamp(speed/5)*(.12+.19*v+.2*Math.abs(bank)+(braking?.15:0)):0,
    windGain:(.048+.22*v**1.4)*(1-.966*room)*(grounded?1:.72),
    indoor:room
  }
}
export type Input={steer:number,tuck:boolean,brake:boolean,jump:boolean,spin?:boolean}
export const idle:Input={steer:0,tuck:false,brake:false,jump:false,spin:false}

export class Skier {
  s=0;x=0;y=800;offset=0;lateral=0;speed=0;bank=0;yaw=0
  vertical=0;airborneMs=0;grounded=true;running=false;landings=0
  impact=0;elapsed=0;braking=false
  line:Line='open'
  combo=0;bestCombo=0;passed=0;gateScore=0;trickScore=0;peak=0;bestAir=0
  boosts=0;netHits=0;railEntries=0;grindM=0;tricks=0
  rail=-1;trick:Trick|null=null;trickPhase=0;flight='';takeoff=0
  message='';noticeAt=-10;lastGate=-1;lastPassAt=-10;lastBounce=-10
  private flightTime=0
  private nextGate=0;private nextKicker=0;private trickDuration=0;private railAward=0
  constructor(s=0,speed=0,line:Line='open') {
    this.s=s;this.speed=speed;this.peak=speed*3.6;this.running=speed>0
    this.line=s>=SPLIT&&s<MERGE&&line==='open'?'ice':line
    this.x=lineX(s,this.line);this.y=surface(s,this.x)
    this.yaw=-Math.atan(lineX(s+.5,this.line)-lineX(s-.5,this.line))
    const next=gateAt(s)
    this.nextGate=next<0?gates.length:next
    const jump=kickers.findIndex(k=>k.s>s)
    this.nextKicker=jump<0?kickers.length:jump
  }
  get echo(){return inCavern(this.s,this.line)}
  get mix(){return skiMix(this.speed,this.bank,this.grounded&&this.rail<0,this.s,this.braking)}
  get score(){return this.gateScore+this.trickScore}
  get finished(){return this.s>=LENGTH}
  get grinding(){return this.rail>=0}
  start(){
    if(!this.running&&!this.finished){this.running=true;this.speed=Math.max(this.speed,3)}
  }
  private cue(text:string){this.message=text;this.noticeAt=this.elapsed}
  private takeFlight(name:string,seconds:number) {
    const ahead=this.s+this.speed*seconds
    const target=surface(ahead,lineX(ahead,this.line)+this.offset)
    this.grounded=false;this.rail=-1;this.takeoff=this.s;this.flight=name;this.flightTime=seconds
    this.vertical=(target-this.y)/seconds+.5*GRAVITY*seconds
  }
  private perform(trick:Trick){
    const left=this.flightTime-this.airborneMs/1000
    if(this.trick||this.grounded||left<(trick==='spin'?.55:.34))return
    this.trick=trick;this.trickPhase=0
    this.trickDuration=Math.min(trick==='spin'?.86:.58,left-.072)
  }
  step(input:Input,dt=STEP){
    if(!this.running||this.finished)return
    this.elapsed+=dt
    this.impact*=Math.exp(-5.5*dt)
    const prevS=this.s,prevX=this.x,prevY=this.y
    const fork=split(prevS),assist=ease(3873,3976,prevS)
    const free=ease(START_DOOR,16,prevS)*(1-assist)
    this.braking=input.brake&&this.grounded
    this.bank=damp(this.bank,input.steer*free,7.5,dt)
    const lean=Math.abs(this.bank)
    const slope=grade(prevS,prevX,-Math.tan(this.yaw))
    const width=halfWidth(prevS)
    const powder=ease(width-3.2,width-.34,Math.abs(this.offset))
    const bridge=this.line==='bridge'&&prevS>1652&&prevS<1837
    const onRoof=prevS>LIP-55&&prevS<LIP+61
    if(this.grounded) {
      const goal=clamp(22.8-15*slope,19.8,31.5)+(input.tuck?10.15:0)+(this.line==='ice'?5.6*fork:0)
      const cruise=goal*(1-.162*lean-.245*powder)
      const minSpeed=bridge||onRoof?22:0
      const target=Math.max(minSpeed,this.braking?0:Math.min(cruise,3+Math.max(0,LENGTH-prevS)*.285))
      this.speed=damp(this.speed,target,this.braking?1.87:.84+assist,dt)
      if(this.braking&&this.speed<.28)this.speed=0
      if(input.jump&&prevS>9&&prevS<3918&&!bridge&&!onRoof&&this.echo<.05){
        this.takeFlight('manual',1.03)
      }
    } else if(input.spin||input.jump) this.perform(input.spin?'spin':'grab')
    const wall=bankGrade(prevS,prevX)
    const rebound=clamp((this.elapsed-this.lastBounce-.12)/.52)
    const want=this.bank*rebound*this.speed*(.465-.16*fork)-this.offset*(.23+assist*2.7+fork*.87)-wall*3.82
    this.lateral=damp(this.lateral,want,this.grounded?6.5:1.4,dt)
    const ds=this.speed*dt
    this.s=Math.min(LENGTH,prevS+ds)
    if(prevS<SPLIT&&this.s>=SPLIT){
      this.line=(input.steer>0||input.steer===0&&this.offset>.65)?'bridge':'ice'
      this.cue(this.line==='ice'?'冰川近道':'雪桥飞跃')
    }
    const limit=halfWidth(this.s)-.88-1.44*split(this.s)
    this.offset+=this.lateral*dt*clamp(this.speed/3)
    if(Math.abs(this.offset)>limit){
      const sign=Math.sign(this.offset)
      this.offset=sign*limit
      if(this.elapsed-this.lastBounce>1.04){
        this.lateral=-sign*Math.min(10,this.speed*.49)
        if(this.grounded)this.speed*=.76
        this.netHits++;this.lastBounce=this.elapsed
        this.cue('安全网回弹')
      }else this.lateral=0
    }
    const wasRail=this.rail
    if(this.grounded){
      this.rail=rails.findIndex(r=>this.s>=r.start&&this.s<r.end&&
        (wasRail>=0||this.s<r.start+6)&&Math.abs(this.offset-r.offset)<(wasRail>=0?2.3:2.2)&&this.speed>2)
      if(this.rail>=0){
        const r=rails[this.rail]
        if(wasRail!==this.rail){
          this.railEntries++;this.railAward=0;this.cue('上杆')
        }
        this.offset=damp(this.offset,r.offset,13,dt);this.lateral*=.22
        this.grindM+=ds
        const value=Math.floor(this.grindM*5)
        this.trickScore+=value-Math.floor((this.grindM-ds)*5)
        this.railAward+=ds
      }else if(wasRail>=0&&this.railAward>0)this.cue('磨杆  +'+Math.round(this.railAward*5))
    }
    this.x=lineX(this.s,this.line)+this.offset
    if(ds>0)this.yaw=damp(this.yaw,-Math.atan2(this.x-prevX,ds),9,dt)
    let floor=surface(this.s,this.x)
    if(this.rail>=0)floor+=railLift(this.s,rails[this.rail])
    const kicker=kickers[this.nextKicker]
    const lip=kicker&&prevS<kicker.s&&this.s>=kicker.s
    if(lip)this.nextKicker++
    const launchedHere=this.grounded
    if(this.grounded&&this.line==='bridge'&&prevS<BRIDGE&&this.s>=BRIDGE) {
      this.speed=Math.max(this.speed,22)
      this.y=floor;this.takeFlight('bridge',2.61)
    } else if(this.grounded&&lip&&(this.speed>3||kicker.s===LIP)){
      if(kicker.s===LIP)this.speed=Math.max(this.speed,22)
      this.y=floor;this.takeFlight(kicker.s===LIP?'rooftop':kicker.s>2200?'park':'kicker',kicker.air)
    }
    if(!this.grounded) {
      this.airborneMs+=dt*1000
      this.bestAir=Math.max(this.bestAir,this.airborneMs)
      if(!launchedHere){this.vertical-=GRAVITY*dt;this.y+=this.vertical*dt}
      if(this.trick){
        this.trickPhase=clamp(this.trickPhase+dt/this.trickDuration)
        if(this.trickPhase>=1){
          const points=(this.trick==='spin'?420:260)+(this.flight==='bridge'?180:0)
          this.tricks++;this.trickScore+=points
          this.cue((this.trick==='spin'?'转体 360°':'抓板')+'  +'+points)
          this.trick=null;this.trickPhase=0
        }
      }
      if(!launchedHere&&this.y<=floor){
        this.impact=clamp((floor-prevY-this.vertical*dt)/dt/8,.53,1)
        this.grounded=true;this.vertical=0;this.trick=null;this.trickPhase=0
        if(this.airborneMs>1140&&this.elapsed-this.noticeAt>1.2)this.cue('腾空 '+(this.airborneMs/1000).toFixed(2)+' 秒')
        this.airborneMs=0;this.landings++
      }
    }
    if(this.grounded)this.y=floor
    const gate=gates[this.nextGate]
    if(gate&&this.s>=gate.s){
      this.nextGate++
      if(Math.abs(this.x-center(gate.s)-gate.x)<=gate.half&&this.y-floor<2.4) {
        this.combo++;this.passed++;this.boosts++
        this.bestCombo=Math.max(this.bestCombo,this.combo)
        this.speed=Math.min(44,this.speed+2.62)
        this.gateScore+=100+25*Math.min(8,this.combo-1)
        this.lastGate=gate.index;this.lastPassAt=this.elapsed
        this.cue('穿旗 ×'+this.combo+'  +'+(100+25*Math.min(8,this.combo-1)))
      }else this.combo=0
    }
    if(prevS<FINISH&&this.s>=FINISH)this.cue('冲线  '+this.score+' 分')
    this.peak=Math.max(this.peak,this.speed*3.6)
    if(this.finished){
      this.running=false;this.speed=0;this.bank=0;this.yaw=0
      this.lateral=this.offset=this.x=0;this.braking=false
    }
  }
}
