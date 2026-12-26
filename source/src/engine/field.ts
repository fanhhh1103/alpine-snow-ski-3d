import type {Avalanche} from './avalanche'
import {FINISH,clamp,ease} from './course'
import {elevation,lane,type Skier} from './slope'

// Field recordings placed in the world. Seconds are the seamless loop length;
// zero marks a one-shot.
export const clips={rumble:12,slide:9,gondola:8,chimes:12,sheave:0,cheer:0}
export type Clip=keyof typeof clips
export type Takes=Record<Clip,ArrayBuffer>
/** Heard at the summit, so they come with the first view. The rest follow. */
export const opening=['gondola','sheave'] as const satisfies readonly Clip[]
export const following=['rumble','slide','chimes','cheer'] as const satisfies readonly Clip[]
export const clipFile=(c:Clip)=>'audio/'+c+'.mp3'
/** Where each fixed source stands: chainage, x, metres above the run. */
export const places={hub:[48,33.5,11],door:[3994,-3.4,3.4],crowd:[3956,.8,1]} as const

/** Pure mix curve, shared with the tests. All gains are linear. */
export function fieldMix(p:Pick<Skier,'s'|'grounded'>,near:number,room:number){
  const wall=1-.80*room
  return {
    roar:.92*near**1.25*wall,
    hub:.46*(1-ease(120,330,p.s))*wall,
    chimes:.62*ease(3700,3930,p.s)*(1-.72*room),
    crowd:.74*(1-.86*room),
    // Snow, timber and distance all take the top off first.
    muffle:room>.02?420+5200*(1-room)**2:18000
  }
}
type Source={gain:GainNode,tone:BiquadFilterNode,seat:PannerNode}
export class Field {
  private buffers:Partial<Record<Clip,AudioBuffer>>={}
  private roar:Source;private hub:Source;private bells:Source;private people:Source
  private last=-1;private pylon=0
  private beds:Partial<Record<Clip,[AudioNode,number]>>
  cheers=0
  readonly ready:Promise<void>
  constructor(readonly ctx:AudioContext,out:AudioNode,takes:Partial<Takes>){
    this.roar=this.source(out,60);this.hub=this.source(out,26)
    this.bells=this.source(out,14);this.people=this.source(out,15)
    // Below 80 Hz small speakers are silent. Mild tape-like saturation gives
    // the recorded tremor audible harmonics without another sound source.
    const warm=ctx.createWaveShaper(),drive=new Float32Array(1025)
    for(let i=0;i<drive.length;i++){const x=i/512-1;drive[i]=Math.tanh(2.6*x+.35*x*x)*.52}
    warm.curve=drive;warm.connect(this.roar.tone)
    this.beds={rumble:[warm,.95],slide:[this.roar.tone,.80],gondola:[this.hub.tone,1],chimes:[this.bells.tone,1]}
    this.ready=Promise.all((Object.entries(takes) as [Clip,ArrayBuffer][]).map(([c,b])=>this.add(c,b))).then(()=>{})
  }
  /** Recordings may also arrive one by one while the skier is under way. */
  async add(c:Clip,bytes:ArrayBuffer,fade=0){
    try{
      // decodeAudioData detaches its input, and a rider may restart the page's sound.
      this.buffers[c]=await this.ctx.decodeAudioData(bytes.slice(0))
      const bed=this.beds[c]
      if(bed)this.loop(c,...bed,fade)
    }catch(e){console.warn('现场录音解码失败，其余声音照常。',e)}
  }
  private source(out:AudioNode,reach:number):Source{
    const {ctx}=this,gain=ctx.createGain(),tone=ctx.createBiquadFilter(),seat=ctx.createPanner()
    gain.gain.value=0;tone.type='lowpass';tone.Q.value=.3
    seat.panningModel='HRTF';seat.distanceModel='inverse';seat.refDistance=reach;seat.rolloffFactor=1
    tone.connect(gain).connect(seat).connect(out)
    return {gain,tone,seat}
  }
  private loop(c:Clip,to:AudioNode,level:number,fade:number){
    const n=this.ctx.createBufferSource(),g=this.ctx.createGain()
    n.buffer=this.buffers[c]!;n.loop=true;n.loopStart=.05;n.loopEnd=.05+clips[c]
    if(fade){g.gain.setValueAtTime(0,this.ctx.currentTime);g.gain.linearRampToValueAtTime(level,this.ctx.currentTime+fade)}
    else g.gain.value=level
    n.connect(g).connect(to);n.start(0,.05+Math.random()*clips[c]*.9)
  }
  private shot(c:Clip,to:AudioNode,level:number,rate=1){
    if(!this.buffers[c])return
    const n=this.ctx.createBufferSource(),g=this.ctx.createGain()
    n.buffer=this.buffers[c]!;n.playbackRate.value=rate;g.gain.value=level
    n.connect(g).connect(to);n.start()
    n.onended=()=>{n.disconnect();g.disconnect()}
  }
  /** Head-relative placement: +x right, +y up, -z ahead. */
  private seat(n:PannerNode,p:Skier,s:number,x:number,y:number,t:number){
    const ahead=s-p.s,right=x-p.x,c=Math.cos(p.yaw),q=Math.sin(p.yaw)
    const px=right*c+ahead*q,pz=-(ahead*c-right*q)
    n.positionX.setTargetAtTime(px,t,.04);n.positionY.setTargetAtTime(y-p.y-1.2,t,.04);n.positionZ.setTargetAtTime(pz,t,.04)
  }
  update(p:Skier,slide?:Avalanche){
    const t=this.ctx.currentTime,m=fieldMix(p,slide?.near??0,p.mix.indoor)
    const ease_=(n:AudioParam,v:number,k:number)=>n.setTargetAtTime(v,t,k)
    ease_(this.roar.gain.gain,m.roar,.09)
    if(slide?.active){
      const side=p.x-p.offset+lane(slide.front)+9
      this.seat(this.roar.seat,p,slide.front-10,side,elevation(slide.front)+12,t)
      // Air and airborne powder swallow the hiss long before the rumble.
      ease_(this.roar.tone.frequency,Math.min(m.muffle,260+6200*slide.near**2.2),.09)
    }
    ease_(this.hub.gain.gain,m.hub,.12);ease_(this.hub.tone.frequency,m.muffle,.1)
    if(m.hub>0)this.seat(this.hub.seat,p,places.hub[0],places.hub[1],elevation(48)+places.hub[2],t)
    ease_(this.bells.gain.gain,m.chimes,.15);ease_(this.bells.tone.frequency,m.muffle,.1)
    ease_(this.people.gain.gain,m.crowd,.12);ease_(this.people.tone.frequency,m.muffle,.1)
    if(p.s>3600){
      this.seat(this.bells.seat,p,places.door[0],places.door[1],elevation(3994)+places.door[2],t)
      this.seat(this.people.seat,p,places.crowd[0],places.crowd[1],elevation(3956)+places.crowd[2],t)
    }
    const passed=(s:number)=>p.running&&this.last>=0&&this.last<s&&p.s>=s&&p.s-this.last<6
    if(passed(FINISH-24)){this.shot('cheer',this.people.tone,.95);this.cheers++}
    if(passed(3962)){this.shot('cheer',this.people.tone,.62,1.09);this.cheers++}
    // A cabin rolls over the first pylon every few seconds.
    if(m.hub>.05&&t>this.pylon){
      if(this.pylon)this.shot('sheave',this.hub.tone,.75*clamp(m.hub*2.4),.94+.1*Math.random())
      this.pylon=t+4.2+Math.random()*2.4
    }
    this.last=p.s
  }
}
