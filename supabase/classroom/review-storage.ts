// Voice clips remain private. Only an authenticated teacher receives a short lived URL.
const bucket='wordquest-voice-reviews';
export function createReviewStorage(base:string,key:string,send:typeof fetch=fetch){
 const root=base.replace(/\/$/,'')+'/storage/v1',auth={apikey:key,Authorization:'Bearer '+key};let ready:Promise<void>|undefined;
 async function ensure(){const r=await send(root+'/bucket/'+bucket,{headers:auth});if(r.ok){if((await r.json() as {public:boolean}).public)throw Error('Voice review storage must be private.');return}if(r.status!==404&&r.status!==400)throw Error('Voice review storage is unavailable.');const created=await send(root+'/bucket',{method:'POST',headers:{...auth,'Content-Type':'application/json'},body:JSON.stringify({id:bucket,name:bucket,public:false,file_size_limit:1048576,allowed_mime_types:['audio/wav','audio/webm','audio/mp4']})});if(!created.ok){const check=await send(root+'/bucket/'+bucket,{headers:auth});if(!check.ok||(await check.json() as {public:boolean}).public)throw Error('Could not prepare private voice review storage.')}}
 async function init(){try{await(ready??=ensure())}catch(e){ready=undefined;throw e}}
 return {
  async save(id:string,clip:Uint8Array,type:string){await init();const ext=type==='audio/wav'?'wav':type==='audio/mp4'?'mp4':'webm',path='reviews/'+id+'.'+ext;const r=await send(root+'/object/'+bucket+'/'+path,{method:'POST',headers:{...auth,'Content-Type':type,'Cache-Control':'no-store'},body:clip as BodyInit});if(!r.ok)throw Error('Could not save the recording. Please retry.');return path},
  async url(path:string){await init();if(!/^reviews\/[a-f0-9-]+\.(wav|webm|mp4)$/.test(path))throw Error('Invalid recording.');const r=await send(root+'/object/sign/'+bucket+'/'+path,{method:'POST',headers:{...auth,'Content-Type':'application/json'},body:JSON.stringify({expiresIn:300})});if(!r.ok)throw Error('Could not open the recording.');const d=await r.json() as {signedURL:string};return new URL(root+d.signedURL).href},
  async remove(path:string){await init();await send(root+'/object/'+bucket,{method:'DELETE',headers:{...auth,'Content-Type':'application/json'},body:JSON.stringify({prefixes:[path]})})}
 };
}
