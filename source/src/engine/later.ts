// Downloads that wait until the first view can be played. Nothing here may
// interrupt a ride: a broken or silent connection is dropped and asked again.
const pause=(ms:number)=>new Promise<void>(done=>{
  const end=()=>{clearTimeout(timer);removeEventListener('online',end);done()}
  const timer=setTimeout(end,ms)
  addEventListener('online',end)
})
async function once(url:string,again:boolean,touch:()=>void){
  const gate=new AbortController()
  let idle:ReturnType<typeof setTimeout>|undefined
  const alive=()=>{clearTimeout(idle);idle=setTimeout(()=>gate.abort(),25000);touch()}
  alive()
  try{
    const response=await fetch(url,{signal:gate.signal,priority:'low',cache:again?'reload':'default'})
    if(!response.ok||!response.body)throw Error('HTTP '+response.status)
    const reader=response.body.getReader(),parts:BlobPart[]=[]
    for(;;){
      const {done,value}=await reader.read()
      if(done)return await new Blob(parts).arrayBuffer()
      parts.push(value);alive()
    }
  }finally{clearTimeout(idle)}
}
/** Resolves with the opened file. A damaged one counts as a failed download. */
export async function later<A>(url:string,open:(bytes:ArrayBuffer)=>Promise<A>|A,touch=()=>{}):Promise<A>{
  for(let wait=2000,again=false;;wait=Math.min(30000,wait*2),again=true){
    try{return await open(await once(url,again,touch))}
    catch{await pause(wait)}
  }
}
/** Lets the ride draw a frame before the next piece of work. */
export const breathe=()=>new Promise<void>(done=>{
  // A hidden tab draws nothing, so do not wait for it there.
  if(document.hidden)setTimeout(done,16)
  else requestAnimationFrame(()=>setTimeout(done,0))
})
