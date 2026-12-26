export interface Loader {
  step(n:number,stage:string,detail?:string):void
  touch():void
  paint():Promise<void>
  check(api:string):Promise<void>
  ready():Promise<void>
  fail(reason:unknown):void
  bytes(url:string,progress:(bytes:number)=>void):Promise<ArrayBuffer>
  signal:AbortSignal
}
declare global { interface Window {Trial:Loader} }

const loading=window.Trial
async function boot() {
  await loading.check('webgl2')
  loading.step(3,'正在打开雪道…')
  await loading.paint()
  const {start}=await import('./main')
  loading.signal.throwIfAborted()
  const follow=await start(loading)
  loading.signal.throwIfAborted()
  await loading.ready()
  follow()
}
boot().catch(error=>{console.error(error);loading.fail(error)})
