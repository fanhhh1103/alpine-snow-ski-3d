import { eventVoice, noiseBuffer, reverb, roomResponse, turbulence } from './acoustics'
import { clamp, type Skier } from './slope'
import type { Avalanche } from './avalanche'
import { Field, type Takes } from './field'

// The live game passes nothing; the offline bounce passes its own context.
class Desk {constructor(readonly ctx:AudioContext){}}
export class SnowSound extends Desk {
  readonly capture?:MediaStreamAudioDestinationNode
  readonly master=this.ctx.createGain()
  private noise=noiseBuffer(this.ctx)
  private wind=this.ctx.createGain()
  private blades=this.ctx.createGain()
  private edge=this.ctx.createStereoPanner()
  private hiss=this.ctx.createBiquadFilter()
  private cabin=this.ctx.createGain()
  private soup=this.ctx.createGain()
  private ice=this.ctx.createGain()
  private metal=this.ctx.createGain()
  private ring=this.ctx.createOscillator()
  private rider?:Skier
  private passes=0
  private entries=0
  private bumps=0
  private nextIce=0
  flagSounds=0
  grindSounds=0
  echoSounds=0
  private nextPop=0
  private nextBoil=0
  private touching=false
  private nextGrain=0
  readonly field:Field
  constructor(takes:Partial<Takes>,ctx=new AudioContext()) {
    super(ctx)
    if('createMediaStreamDestination' in ctx)this.capture=ctx.createMediaStreamDestination()
    const {master,capture,wind,blades,edge,hiss,noise,cabin,soup}=this
    master.gain.value=.85
    master.connect(ctx.destination)
    if(capture)master.connect(capture)
    for(const b of [wind,blades,cabin,soup,this.ice,this.metal]) b.gain.value=0
    wind.connect(master)
    // Two wind beds have different source phases and different stereo positions.
    for(const sign of [-1,1]) {
      const ear=ctx.createStereoPanner()
      ear.pan.value=sign*.78
      ear.connect(wind)
      turbulence(ear,noise,245,1.05,1.22,.24+sign*.071)
      turbulence(ear,noise,685,2,.47,.15)
      turbulence(ear,noise,1620,.72,.18,.43)
    }
    hiss.type='lowpass'
    hiss.frequency.value=3700
    hiss.connect(edge).connect(blades).connect(master)
    turbulence(hiss,noise,440,1.17,.86,2.2)
    turbulence(hiss,noise,850,.77,.64,4.57)
    turbulence(hiss,noise,3600,1.2,.355,8.6)
    turbulence(hiss,noise,7250,.98,.21,11.2)
    // Feed the ice reflections before the hard gate. The return has its own
    // synchronous shutoff so even a delayed snow scrape cannot leak on takeoff.
    const cavern=reverb(this.ice,roomResponse(ctx,2.35,[31,79,134,197,286,411]))
    cavern.gain.value=.94
    edge.connect(cavern.input)
    const tap=ctx.createDelay(.6)
    tap.delayTime.value=.153
    const repeat=ctx.createGain()
    repeat.gain.value=.39
    edge.connect(tap).connect(repeat).connect(tap)
    repeat.connect(this.ice)
    this.ice.connect(master)
    turbulence(this.metal,noise,2150,3,.68,5.7)
    turbulence(this.metal,noise,6240,1.63,.51,13.59)
    const tone=ctx.createGain();tone.gain.value=.096
    this.ring.type='triangle';this.ring.frequency.value=810
    this.ring.connect(tone).connect(this.metal)
    this.ring.start()
    this.metal.connect(master)
    const wood=reverb(master,roomResponse(ctx,.48,[5,12,21,30]))
    wood.gain.value=.28
    cabin.connect(master); cabin.connect(wood.input)
    soup.connect(cabin)
    turbulence(cabin,noise,160,.72,.48,.37)
    turbulence(cabin,noise,3150,.6,.042,4.26)
    turbulence(soup,noise,548,1.46,.31,1.87)
    this.field=new Field(ctx,master,takes)
  }
  get gain(){return this.blades.gain.value}
  get echoGain(){return this.ice.gain.value}
  get grindGain(){return this.metal.gain.value}
  private surfaceBuses(p:Skier) {
    const level=p.mix.frictionGain
    this.blades.gain.value=level
    this.ice.gain.value=p.grounded?p.echo*level*1.31:0
    this.metal.gain.value=p.grounded&&p.grinding?.263+.12*clamp(p.speed/31):0
  }
  events(p:Skier) {
    if(this.rider!==p){
      this.rider=p;this.passes=p.passed;this.entries=p.railEntries;this.bumps=p.netHits
      this.surfaceBuses(p)
      return
    }
    if(this.passes!==p.passed) {
      this.passes=p.passed
      const snap=eventVoice(this.master,this.noise,p.bank*.44,.66,11000)
      snap(0,6950,790,.92,.113,.85)
      snap(.016,349,106,.32,.072)
      snap(.043,1090+52*Math.min(8,p.combo),1540+.3*p.speed,.114,.13)
      this.flagSounds++
    }
    if(this.entries!==p.railEntries){
      this.entries=p.railEntries
      const strike=eventVoice(this.metal,this.noise,0,.77,10400)
      strike(0,1250,822,.44,.164)
      strike(.009,4630,1310,.72,.114,2.1)
      this.grindSounds++
    }
    if(this.bumps!==p.netHits){
      this.bumps=p.netHits
      const puff=eventVoice(this.blades,this.noise,p.bank*.5,1.1,1760)
      puff(0,382,76,.95,.32,.87)
    }
    this.surfaceBuses(p)
  }
  contact(p:Skier,landing=false) {
    // Own this AudioParam synchronously. A scheduled setTargetAtTime on
    // this final gate left the old value readable in the takeoff frame.
    this.surfaceBuses(p)
    this.touching=p.grounded
    if(landing) {
      const hit=eventVoice(this.master,this.noise,p.bank*.3,p.impact,4600)
      hit(0,128,43,.54,.39)
      hit(0,450,84,.86,.22,.6)
      hit(.014,3250,530,.49,.17,1)
      hit(.049,129,47,.27,.205)
    }
  }
  update(p:Skier,slide?:Avalanche) {
    const {ctx,edge,hiss,wind,cabin,soup,noise}=this
    const t=ctx.currentTime
    const {frictionGain,windGain,indoor}=p.mix
    if(p.grounded!==this.touching)this.contact(p)
    this.field.update(p,slide)
    this.events(p)
    if(p.grinding)this.ring.frequency.setTargetAtTime(473+11.2*p.speed+37*Math.sin(41*t),t,.021)
    if(p.echo>.13&&p.grounded&&t>this.nextIce){
      this.nextIce=t+.64+Math.random()*.83
      const chink=eventVoice(this.ice,this.noise,Math.sin(t*1.34)*.56,.27,4800)
      chink(0,1490,1780,.19,.33)
      chink(.161,1204,1211,.088,.48)
      chink(.312,1706,1730,.056,.45)
      this.echoSounds++
    }
    if(p.grounded) {
      edge.pan.setTargetAtTime(p.bank*.55,t,.055)
      hiss.frequency.setTargetAtTime(1900+clamp(p.speed/32)*5450+Math.abs(p.bank)*1580,t,.03)
      if(frictionGain>.01&&t>this.nextGrain) {
        this.nextGrain=t+.012+.046*Math.random()
        eventVoice(edge,noise,Math.random()-.5,.67,8200)(0,2200+Math.random()*4300,780,.66,.025+Math.random()*.032,.9)
      }
    }
    wind.gain.setTargetAtTime(windGain*(1-.47*p.echo),t,.037)
    cabin.gain.setTargetAtTime(indoor,t,.045)
    soup.gain.setTargetAtTime(p.s>3900?1:0,t,.035)
    if(indoor>.03&&t>this.nextPop) {
      this.nextPop=t+.09+Math.random()*.41
      const crack=eventVoice(cabin,noise,-.68,.125,5600)
      crack(0,2000+2600*Math.random(),470,.95,.048,1.3)
      crack(.022,550,132,.42,.092,.91)
    }
    if(p.s>3900&&indoor>.05&&t>this.nextBoil) {
      this.nextBoil=t+.035+Math.random()*.21
      const f=220+Math.random()*320
      eventVoice(soup,noise,.48,.043,1950)(0,f,f*1.75,.7,.084)
    }
  }
}
