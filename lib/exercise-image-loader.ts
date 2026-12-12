// Load and verify the actual image before allowing an answer. Try the original URL
// again if a cached blob is stale, then bypass the HTTP cache for the last attempt.
export async function loadExerciseImage(source:string,preferred:string,signal:AbortSignal,timeoutMs=4500):Promise<string|null>{
 const attempts=[preferred,source,source+(source.includes('?')?'&':'?')+'wq-retry='+Date.now()];
 for(const src of [...new Set(attempts)]){
  if(signal.aborted)return null;
  const loaded=await new Promise<boolean>(resolve=>{
   const image=new Image();let settled=false;
   const finish=(ok:boolean)=>{if(settled)return;settled=true;clearTimeout(timer);signal.removeEventListener('abort',abort);image.onload=null;image.onerror=null;if(!ok)image.removeAttribute('src');resolve(ok)};
   const abort=()=>finish(false),timer=setTimeout(abort,timeoutMs);
   signal.addEventListener('abort',abort,{once:true});
   image.onload=()=>finish(image.naturalWidth>0&&image.naturalHeight>0);
   image.onerror=()=>finish(false);image.src=src;
   if(signal.aborted)abort();
  });
  if(loaded&&!signal.aborted)return src;
 }
 return null;
}
