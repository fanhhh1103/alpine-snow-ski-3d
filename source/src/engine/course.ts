// Course chainage in metres. Physics, fences, scenery and the director's
// views all refer to the same positions; there is no separate demo course.
export const SPLIT=1520, ICE_IN=1624, ICE_OUT=1807, BRIDGE=1732, MERGE=1964
export const LIP=3012,FINISH=3936
export type Line='open'|'ice'|'bridge'
export type Trick='spin'|'grab'
export const gates=[
  [42,0,3.45],[79,-1.45,3.15],[119,2.64,3.13],[164,-3.68,3.12],
  [303,2.61,3.34],[357,-3.75,3.17],[414,4.15,3.33],[471,-3.71,3.28],
  [617,0,3.35],[727,-2.6,3.16],[833,4.7,3.25],[925,-4.77,3.32],[1040,3.28,3.25],
  [1286,-3.08,3.0],[1379,1.34,3.21],[1462,0,3.38],
  [1993,1.8,3.31],[2044,-3.7,3.44],[2112,1.75,3.2],
  [2563,0,3.75],[2804,-3.81,3.12],[2880,3.67,3.28],[2938,0,3.56],
  [3176,-2.92,3.5],[3254,3.71,3.27],[3435,-3.6,3.34],[3532,.66,3.24],
  [3724,2.7,3.53],[3800,-3.79,3.56],[3884,0,3.53]
].map(([s,x,half],index)=>({s,x,half,index,red:index%2===0}))

export const kickers=[
  {s:216,rise:3.1,run:23,air:1.34},
  {s:548,rise:2.3,run:19,air:1.13},
  {s:1136,rise:2.4,run:22,air:1.15},
  {s:2300,rise:4.1,run:24,air:1.71},
  {s:2450,rise:4.7,run:25,air:1.89},
  {s:LIP,rise:4.8,run:22,air:2.26},
  {s:3610,rise:2.55,run:21,air:1.26}
]
export const rails=[
  {start:2164,end:2224,offset:0,height:1.04},
  {start:2620,end:2688,offset:0,height:1.45},
  {start:2713,end:2768,offset:3.25,height:1.13}
]
// The first chair line gave way to the summit gondola in Phase 5.
export const lifts=[411,902,1310,2028,2366,2807,3349,3772]
export const decks=[452,1384,2063,2819,3487]
export const clamp=(x:number,a=0,b=1)=>Math.min(b,Math.max(a,x))
export function ease(a:number,b:number,x:number) {
  const t=clamp((x-a)/(b-a))
  return t*t*(3-2*t)
}
export const canyon=(s:number)=>ease(582,774,s)*(1-ease(1330,1484,s))
export const split=(s:number)=>ease(SPLIT,1610,s)*(1-ease(1868,MERGE,s))
export const spread=(s:number)=>13.6*split(s)
export const park=(s:number)=>ease(2060,2160,s)*(1-ease(3090,3170,s))
export const village=(s:number)=>ease(3050,3190,s)*(1-ease(3830,3920,s))
export const gateAt=(s:number)=>gates.findIndex(g=>g.s>s)
export function railLift(s:number,r:typeof rails[number]){
  if(s<=r.start||s>=r.end)return 0
  return r.height*ease(r.start,r.start+9,s)*(1-ease(r.end-9,r.end,s))*
    (.64+.36*Math.sin(Math.PI*(s-r.start)/(r.end-r.start)))
}
export function stageName(s:number,line:Line) {
  if(s<620)return '山巅回转'
  if(s<1472)return '弧光峡谷'
  if(s<1964)return line==='bridge'?'飞越雪桥':line==='ice'?'冰川近道':'双线岔口'
  if(s<3140)return '飞雪公园'
  if(s<FINISH)return '灯火雪村'
  return '大肥鱼热汤屋'
}
