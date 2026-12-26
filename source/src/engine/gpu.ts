// Per-pass GPU timers for the QA scripts. Costs one property read per pass
// unless a script has put a list on window.__GPU.
type Reading={name:string,query:WebGLQuery}
declare global { interface Window {__GPU?:Reading[]} }
let open=false
export function mark(gl:WebGLRenderingContext|WebGL2RenderingContext,name:string){
  const list=window.__GPU
  if(!list&&!open)return
  const g=gl as WebGL2RenderingContext,TIME=0x88BF
  if(open){g.endQuery(TIME);open=false}
  if(!list||!name)return
  g.getExtension('EXT_disjoint_timer_query_webgl2')
  const query=g.createQuery()!
  g.beginQuery(TIME,query);open=true
  list.push({name,query})
}
