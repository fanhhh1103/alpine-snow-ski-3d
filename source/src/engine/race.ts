import {FINISH,SPLIT,stageName} from './course'
import {LENGTH,type Skier} from './slope'

export function raceDisplay(){
  const el=(id:string)=>document.getElementById(id)!
  const ui=el('player'),intro=el('intro'),ride=el('ride'),score=el('results')
  const marker=el('notice'),touch=el('touch'),sound=el('activate')
  const touchDevice=matchMedia('(pointer:coarse),(max-width:680px)')
  function put(id:string,value:string){
    const node=el(id)
    if(node.textContent!==value)node.textContent=value
  }
  function draw(p:Skier,hide:boolean,audio:boolean) {
    ui.hidden=hide
    if(hide)return
    const end=p.finished
    intro.hidden=p.running||(!end&&p.s>0)
    score.hidden=!end
    el('hint').hidden=end;el('mobile').hidden=end
    ride.hidden=touch.hidden=!p.running
    sound.hidden=audio||p.s===0
    if(!intro.hidden){
      put('stage',end?'大肥鱼热汤屋':'落日雪道　4 公里')
      put('goLabel',end?'再滑一次':'出发')
    }
    if(end){
      put('total',p.score.toLocaleString('zh-CN'))
      put('peak',Math.round(p.peak)+' km/h')
      put('bestAir',(p.bestAir/1000).toFixed(2)+' 秒')
      put('streak','× '+p.bestCombo)
      put('style',p.trickScore.toLocaleString('zh-CN'))
      put('finishRoute',p.line==='bridge'?'雪桥飞跃':p.line==='ice'?'冰川近道':'大肥鱼热汤屋')
    }
    if(!p.running)return
    put('vel',String(Math.round(p.speed*3.6)))
    put('top',String(Math.round(p.peak)))
    put('remain',stageName(p.s,p.line)+' · '+Math.ceil(LENGTH-p.s)+' m')
    put('airTime',(p.airborneMs/1000).toFixed(2))
    put('combo','×'+p.combo)
    put('score',p.score.toLocaleString('zh-CN'))
    el('progress').style.transform='scaleX('+p.s/LENGTH+')'
    const since=p.elapsed-p.noticeAt
    let message=since<1.13?p.message:''
    if(p.s>SPLIT-156&&p.s<SPLIT)message='←  冰川近道　　 雪桥飞跃  →'
    if(p.grinding)message='磨杆　'+Math.floor(p.grindM)+' m'
    if(!p.grounded&&p.airborneMs>120&&!p.trick&&!(p.message.includes(' +')&&since<.48)){
      message=touchDevice.matches?'再点跳跃可抓板':'E 转体　·　空格抓板'
    }
    if(p.trick)message=p.trick==='spin'?'转体 360°':'抓板'
    if(p.s>=FINISH)message='冲线　'+p.score.toLocaleString('zh-CN')+' 分'
    marker.hidden=!message
    put('notice',message)
    ride.classList.toggle('flying',!p.grounded)
    ride.classList.toggle('boosted',p.elapsed-p.lastPassAt<.72)
    put('jumpTouch',p.grounded?'跳跃':'抓板')
    el('spinTouch').hidden=p.grounded
  }
  return {draw}
}
