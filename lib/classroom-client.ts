import {prepareScenes} from './scene-practice';
import {classroomEndpointForPage,trialClassroomEndpoint} from './classroom-trial';
import gateway from './classroom-gateway.json';
import {publicAsset} from './public-runtime';
export type ClassroomSession={token:string;role:'parent'|'teacher'|'student';endpoint:string};
const key='wordquest-classroom-session-v1';
const expiredListeners=new Set<(session:ClassroomSession)=>void>();
export function onSessionExpired(listener:(session:ClassroomSession)=>void){expiredListeners.add(listener);return()=>{expiredListeners.delete(listener)}}
export function sessionSaved():ClassroomSession|null{try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}}
export function saveSession(value:ClassroomSession|null){if(value)localStorage.setItem(key,JSON.stringify(value));else localStorage.removeItem(key)}
export function endpointValid(value:string){const url=new URL(value);if(url.protocol!=='https:'&&!(url.protocol==='http:'&&['localhost','127.0.0.1'].includes(url.hostname)))throw Error('Use an HTTPS backend address.');if(url.username||url.password||url.search||url.hash)throw Error('Use a backend address without credentials or query parameters.');return url.origin+url.pathname.replace(/\/+$/,'')}
export async function configuredEndpoint(){const r=await fetch(publicAsset('classroom-config.json'),{cache:'no-store'});if(!r.ok)return '';const d=await r.json() as {endpoint?:string};return d.endpoint?classroomEndpointForPage(endpointValid(d.endpoint)):''}
export function classroomHeaders(endpoint:string,token?:string):Record<string,string>{return (endpoint===gateway.endpoint||endpoint===trialClassroomEndpoint)?{apikey:gateway.anonKey,Authorization:'Bearer '+gateway.anonKey,...(token?{'X-Wordquest-Session':token}:{})}:token?{Authorization:'Bearer '+token}:{}}
const pendingReads=new Map<string,Promise<unknown>>();
export async function classroomRequest<T>(endpoint:string,path:string,data?:unknown,session?:ClassroomSession|null):Promise<T>{
 if(data!==undefined)pendingReads.clear();
 const read=data===undefined && /^\/(lesson-settings|teacher|current-lessons|calendar|assignment-overview|weekly-homework-report)(\?|$)/.test(path);
 if(!read)return requestOnce<T>(endpoint,path,data,session,false);
 const key=JSON.stringify([endpoint,path,session?.token]);
 const pending=pendingReads.get(key);
 if(pending)return pending as Promise<T>;
 const task=requestOnce<T>(endpoint,path,data,session,true);
 pendingReads.set(key,task);
 try{return await task}finally{if(pendingReads.get(key)===task)pendingReads.delete(key)}
}
async function requestOnce<T>(endpoint:string,path:string,data:unknown,session:ClassroomSession|null|undefined,retry:boolean):Promise<T>{
 const slow=data===undefined && /^\/(lesson-settings|teacher)(\?|$)/.test(path);
 const again=async():Promise<T>=>{
  await new Promise(resolve=>setTimeout(resolve,750+Math.random()*500));
  return requestOnce<T>(endpoint,path,data,session,false);
 };
 let receiving=true;
 const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),slow?45000:data===undefined?20000:12000);
 try{const r=await fetch(endpoint+path,{method:data===undefined?'GET':'POST',headers:{...(data===undefined?{}:{'Content-Type':'application/json'}),...classroomHeaders(endpoint,session?.token)},body:data===undefined?undefined:JSON.stringify(data),signal:abort.signal,keepalive:path==='/homework-time'});if(retry&&[502,503,504].includes(r.status))return again();
 const d=await r.json() as T&{error?:string};
 receiving=false;
 // Only the classroom's explicit rejection of a saved session requires signing in again.
 // Connection failures, permission errors and incorrect login attempts keep the current session.
 if(r.status===401&&d.error==='Please sign in.'&&session){for(const listener of expiredListeners)listener(session);throw Error('Your sign-in has expired. Please sign in again. 登录已过期，请重新登录。')}
 if(!r.ok)throw Error(d.error||'Could not open this classroom.');
 const custom=(d as {customLessons?:import('../github-pages/lessons').Lesson[]}).customLessons;
 if(Array.isArray(custom)&&custom.length){
  const {lessons}=await import('../github-pages/lessons');
  for(const item of custom)if(item.id.startsWith('hw-')&&!lessons.some(l=>l.id===item.id)){applyMuseumMedia(item);prepareScenes(item);lessons.push(item);}
 }
 return d}
 catch(e){if(receiving&&retry&&(e instanceof TypeError||e instanceof Error&&e.name==="AbortError"))return again();if(e instanceof TypeError||e instanceof Error&&e.name==='AbortError')throw Error('Cannot reach the classroom. Check your connection and try again. 无法连接教室，请重试。');throw e}
 finally{clearTimeout(timeout)}
}

const museumWords = new Set(["museum","metro","tour guide","dinosaurs","taxi","bus","plane","car","wings","horns","grass","meat","claws","teeth","bones","small","big","crayons","draw","fly","paper","nut","fit","wet","dip","gum","get"]);
function applyMuseumMedia(lesson:import('../github-pages/lessons').Lesson) {
 if(lesson.book!=='ACT3'||lesson.unit?.number!==9)return;
 for(const word of lesson.words){
  const key=word.en.trim().toLowerCase();
  if(!museumWords.has(key))continue;
  word.recording ??= 'lesson-audio/act3-u9/'+key.replace(' ','-')+'.mp3';
  if(key==='tour guide' && lesson.title==='Lesson 1 · Getting to the museum')word.picture='lesson-audio/act3-u9/tour-guide.jpg';
 }
}

