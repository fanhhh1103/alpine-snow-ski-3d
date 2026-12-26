import { clamp, ease } from './slope'

// A row every 20 cm along the run. Negative distance denotes compacted snow.
// Two parallel capsule strips share the centreline normal. A gap has no rows.
export const ROWS=5, SPACING=.218
const SIZE=ROWS*160
export function grooveProfile(x:number,pressure:number,edge:number,scale=1) {
  const dist=Math.abs(Math.abs(x)/scale-SPACING)-.064
  const depth=pressure*(1+Math.sign(x)*edge*.22)
  const trench=1-ease(-.042,.017,dist)
  const rim=1-ease(0,.037,Math.abs(dist-.029))
  return {dist,dy:(-.047*trench+.018*rim)*depth,shade:(rim*.32-trench)*depth}
}
export type Row={index:number,x:number,pressure:number,edge:number,scale:number}
export class Trail {
  private rows=new Array<Row|undefined>(SIZE)
  private prev?:{s:number,x:number}
  count=0; breaks=0
  clear(){this.rows.fill(undefined); this.prev=undefined; this.count=this.breaks=0}
  at(i:number) {
    const r=this.rows[i%SIZE]
    return r?.index===i?r:undefined
  }
  stamp(s:number,x:number,edge:number,pressure:number,grounded:boolean) {
    if(!grounded) {
      if(this.prev) this.breaks++
      this.prev=undefined
      return
    }
    const prev=this.prev
    this.prev={s,x}
    if(!prev||prev.s>=s) return
    const slope=(x-prev.x)/(s-prev.s)
    const scale=Math.hypot(1,clamp(slope,-1,1))
    for(let i=Math.floor(prev.s*ROWS)+1;i<=Math.floor(s*ROWS);++i) {
      this.rows[i%SIZE]={index:i,x:prev.x+(i/ROWS-prev.s)*slope,edge,pressure,scale}
      this.count++
    }
  }
}
