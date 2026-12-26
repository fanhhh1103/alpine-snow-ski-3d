import {SnowSound} from './audio'
import type {Avalanche} from './avalanche'
import type {Takes} from './field'
import {STEP,idle,type Input,type Skier} from './slope'

// Renders the game's own sound graph faster or slower than real time. The
// physics runs inside OfflineAudioContext.suspend() at exactly sixty frames a
// second, so a busy machine cannot drop audio blocks or shift a take-off.
export type Move=[from:number,to:number,input:Partial<Input>]
export type Cut={view:string,seconds:number,moves?:Move[],cruise?:boolean}
export const inputAt=(cut:Cut,t:number,dt=1/60):Input=>{
  const out={...idle}
  for(const [a,b,k] of cut.moves??[])if(t>=a-1e-6&&t<b-1e-6){
    Object.assign(out,k)
    // A press lasts one frame, exactly like a key-down event.
    if(k.jump)out.jump=t-a<dt-1e-6
    if(k.spin)out.spin=t-a<dt-1e-6
  }
  return out
}
export async function bounce(cuts:Cut[],takes:Partial<Takes>,spawn:(view:string)=>{p:Skier,slide:Avalanche},rate=48000){
  const FPS=60,frames=cuts.map(c=>Math.round(c.seconds*FPS)),total=frames.reduce((a,b)=>a+b,0)
  const ctx=new OfflineAudioContext(2,Math.round(total/FPS*rate),rate)
  const sound=new SnowSound(takes,ctx as unknown as AudioContext)
  await sound.field.ready
  const log:Record<string,number|boolean|string>[]=[],starts:number[]=[]
  let n=0,cut=-1,inside=0,now:ReturnType<typeof spawn>
  const frame=()=>{
    if(cut<0||inside>=frames[cut]){
      cut++;inside=0;starts.push(n);now=spawn(cuts[cut].view);sound.contact(now.p)
    }
    const {p,slide}=now,input=inputAt(cuts[cut],inside/FPS)
    for(let i=0;i<2;i++){
      const contact=p.grounded,rail=p.rail
      p.step(input);input.jump=input.spin=false
      if(rail!==p.rail)sound.events(p)
      if(contact!==p.grounded)sound.contact(p,p.grounded)
      slide.step(p,STEP)
    }
    sound.update(p,slide)
    log.push({ms:n/FPS*1000,cut,s:p.s,grounded:p.grounded,speed:p.speed,target:p.mix.frictionGain,actual:sound.gain,ice:sound.echoGain,rail:sound.grindGain,
      wind:p.mix.windGain,gate:sound.flagSounds,echo:sound.echoSounds,grind:sound.grindSounds,flight:p.flight,near:slide.near,cheers:sound.field.cheers})
    n++;inside++
  }
  frame()
  for(let i=1;i<total;i++)void ctx.suspend(i/FPS).then(()=>{frame();return ctx.resume()})
  const buffer=await ctx.startRendering()
  const left=buffer.getChannelData(0),right=buffer.getChannelData(1),pcm=new Int16Array(left.length*2)
  let peak=0
  for(let i=0;i<left.length;i++){
    peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]))
    pcm[i*2]=Math.round(Math.max(-1,Math.min(1,left[i]))*32767);pcm[i*2+1]=Math.round(Math.max(-1,Math.min(1,right[i]))*32767)
  }
  const bytes=new Uint8Array(pcm.buffer);let text=''
  for(let i=0;i<bytes.length;i+=32768)text+=String.fromCharCode(...bytes.subarray(i,i+32768))
  return {rate,peak,starts,log,pcm:btoa(text)}
}
