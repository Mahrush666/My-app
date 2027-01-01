import {useState,useEffect,useRef} from 'react';
import {Volume2,Check,ArrowRight} from 'lucide-react';
import {speak,stopSpeaking} from './words';
import {publicAsset} from '../lib/public-runtime';
import type {IllustratedReading} from '../lib/illustrated-reading';
import {shuffle} from '../lib/random';

export default function Farmhouse({story,completed=[],save}:{story:IllustratedReading;completed?:string[];save:(id:string,answer:string,correct:boolean)=>Promise<void>}){
 const [round,setRound]=useState(()=>Math.max(0,story.questions.findIndex(q=>!completed.includes(q.id))));
 const [order,setOrder]=useState(()=>shuffle([0,1,2,3,4,5]));
 const [pick,setPick]=useState(-1),[busy,setBusy]=useState(false),[failed,setFailed]=useState(false);
 const [pos,setPos]=useState<{x:number;y:number}|null>(null);
 const lock=useRef(false);
 const q=story.questions[round];
 useEffect(()=>{if(q)speak(q.text);return ()=>{stopSpeaking()}},[q]);
 if(!q)return <section style={{textAlign:'center'}}><h2>Great work! 太棒了！</h2><button onClick={()=>{setOrder(shuffle([0,1,2,3,4,5]));setRound(0)}}>Play again 再玩一次</button></section>;
 const won=pick===q.answer, moving=q.text.startsWith('Put ');
 const item=story.scenes.find(s=>s.id===q.scene)!;
 async function choose(i:number){
  if(lock.current||won||i<0||i>5)return;
  lock.current=true;setBusy(true);setFailed(false);
  try{await save(q.id,q.options[i],i===q.answer);setPick(i);speak(i===q.answer?q.explanation:'Try again!')}
  catch{setFailed(true)}finally{lock.current=false;setBusy(false)}
 }
 return <section style={{maxWidth:630,margin:'auto',textAlign:'center',padding:'12px 8px',background:'#fff7e6',borderRadius:22}}>
 <strong>Find it in the house · {round+1} / {story.questions.length}</strong>
 <div><button onClick={()=>speak(q.text)}><Volume2/> {q.text}</button></div>
 {moving&&<div>Drag or tap a room · 拖动或点击房间
 <img alt={item.label} draggable={false} src={publicAsset(item.image)} style={{width:68,height:68,verticalAlign:'middle',borderRadius:12,touchAction:'none',cursor:'grab'}}
 onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);setPos({x:e.clientX,y:e.clientY})}}
 onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))setPos({x:e.clientX,y:e.clientY})}}
 onPointerCancel={()=>setPos(null)}
 onPointerUp={e=>{setPos(null);const cell=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-farm]');if(cell)void choose(Number(cell.getAttribute('data-farm')))}}/>
 {pos&&<img alt="" src={publicAsset(item.image)} style={{position:'fixed',pointerEvents:'none',zIndex:9999,left:pos.x-34,top:pos.y-34,width:68,borderRadius:12}}/>}</div>}
 <div style={{marginTop:8,background:'#bb5738',height:28,clipPath:'polygon(0 100%,12% 0,88% 0,100% 100%)'}}/>
 <div style={{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:5,padding:6,background:'#874528',borderRadius:'0 0 14px 14px'}}>
 {order.map(i=>{
 const scene=story.scenes.find(s=>s.label===q.options[i])!;
 return <button key={i} data-farm={i} aria-label={scene.label} disabled={busy||won} onClick={()=>void choose(i)}
 style={{padding:0,display:'block',position:'relative',overflow:'hidden',minWidth:0,width:'100%',height:'auto',borderRadius:8,opacity:1,border:pick===i?'4px solid '+(won?'#17965e':'#e54839'):'4px solid #fff2ce'}}>
 <img alt="" src={publicAsset(scene.image)} style={{width:'100%',display:'block',aspectRatio:'1',objectFit:'cover'}}/>
 {won&&pick===i&&(moving?<img alt="" src={publicAsset(item.image)} style={{width:'45%',position:'absolute',bottom:4,right:4,borderRadius:9}}/>:<Check style={{position:'absolute',right:5,top:5,background:'green',color:'white'}}/>)}</button>
 })}
 </div><div aria-live="polite" style={{padding:9}}>{failed?'Could not save. Try again.':won?q.explanation:pick>=0?'Try again! 再试一次':''}</div>
 {won&&<button className="primary" onClick={()=>{setPick(-1);setRound(round+1)}}><ArrowRight/> Next 下一步</button>}
 </section>
}
