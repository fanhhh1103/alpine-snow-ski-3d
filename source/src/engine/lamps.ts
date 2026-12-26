import * as T from 'three'

// Every warm source in the village, fire included, lives in one sorted list.
// The nearest ones light snow, timber, characters and the air in front of them.
export const LAMPS=14
export type Lamp={s:number,x:number,y:number,color:T.Color,power:number,halo:number,flicker:number}
const all:Lamp[]=[]
export const lampUniforms={
  lampAt:{value:Array.from({length:LAMPS},()=>new T.Vector4(0,-9999,0,1))},
  lampTint:{value:Array.from({length:LAMPS},()=>new T.Vector3())},
  lampGlow:{value:Array.from({length:LAMPS},()=>new T.Vector3())},
  lampCount:{value:0}
}
export function addLamp(s:number,x:number,y:number,power=1,halo=1,color=0xff9a3c,flicker=0){
  all.push({s,x,y,color:new T.Color(color),power,halo,flicker})
}
export function sealLamps(){all.sort((a,b)=>a.s-b.s)}
export function selectLamps(s:number,t:number,indoor:boolean){
  const u=lampUniforms
  let n=0
  if(!indoor){
    const near=all.filter(l=>l.s>s-26&&l.s<s+150)
      .map(l=>({l,rank:l.power*l.power*(l.s<s?.5:1)/(18+Math.abs(l.s-s))})).sort((a,b)=>b.rank-a.rank)
    for(const {l} of near){
      if(n===LAMPS)break
      // Lamps enter and leave the set without a visible pop.
      const fade=Math.min(1,Math.max(0,(150-(l.s-s))/36))*Math.min(1,Math.max(0,(l.s-s+26)/9))
      const live=fade*(1+l.flicker*(.13*Math.sin(t*11.3+l.s)+.09*Math.sin(t*19.7+l.x)))
      u.lampAt.value[n].set(l.x,l.y,-l.s,.34+.2*l.flicker)
      u.lampTint.value[n].set(l.color.r,l.color.g,l.color.b).multiplyScalar(l.power*live*7.5)
      u.lampGlow.value[n].set(l.color.r,l.color.g,l.color.b).multiplyScalar(l.halo*live*.045)
      n++
    }
  }
  u.lampCount.value=n
}
// Wrapped diffuse from the list. `at` is absolute and `n` is a world normal.
export const lampCode=`
uniform vec4 lampAt[${LAMPS}];uniform vec3 lampTint[${LAMPS}];uniform int lampCount;
vec3 warmLight(vec3 at,vec3 n){
  vec3 sum=vec3(0.);
  for(int i=0;i<${LAMPS};i++){
    if(i>=lampCount)break;
    vec3 d=lampAt[i].xyz-at;
    float r2=dot(d,d);
    // A zero normal asks for the ambient response of a snowflake.
    float wrap=max(0.,(dot(d,n)*inversesqrt(r2)+.32)/1.32);
    float edge=1.-smoothstep(420.,900.,r2);
    sum+=lampTint[i]*wrap*edge/(3.2+r2);
  }
  return sum;
}
`
