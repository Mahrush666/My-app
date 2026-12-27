import {useState,useEffect} from 'react';
import {shuffle} from '../lib/random';
import {speak,stopSpeaking} from '../lib/audio';
import {sceneTitle} from '../lib/scene-practice';
import type {Word} from './words';

type Props={words:Word[],mode:string,save:(w:Word,ok:boolean)=>Promise<void>};
export function schoolGap(word:string,i:number,others:string[]){
 const questions=[
  ["It's a ___.",word,...others],
  ["Show me the ___!",word,...others],
  ["It's ___ "+word+".","a","an","two"],
  ["Show ___ the "+word+"!","me","I","my"],
  ["What ___ it?","is","are","am"],
  ["Show me ___ "+word+"!","the","an","two"],
  ["___ a "+word+".","It's","It","They"],
  ["Show me the "+word+"! — It's ___.","here","a","the"]
 ];
 const [prompt,answer,...wrong]=questions[i%questions.length];
 return {prompt,answer,wrong,full:prompt.replace('___',answer)};
}
export default function SchoolRound(p:Props){
 const [queue]=useState(()=>p.mode==='look-listen'?p.words:shuffle([...p.words]));
 const [i,next]=useState(0);
 if(!queue[i])return <section className="scene-round"><h2>Well done! 真棒！</h2><button onClick={()=>next(0)}>Try again 再练习</button></section>;
 return <SchoolItem key={i} {...p} i={i} w={queue[i]} advance={()=>{
  next(i+1);
  if(i+1===queue.length)window.dispatchEvent(new CustomEvent('wordquest-exercise-finished',{detail:{kind:'exercise'}}))
 }}/>;
}
function SchoolItem({words,w,mode,save,i,advance}:Props&{i:number,w:Word,advance:()=>void}){
 const learn=mode==='look-listen',listen=mode==='sound-picture',gap=mode==='picture-listen';
 const [{q,choices}]=useState(()=>{
  const others=shuffle(words.filter(x=>x.en!==w.en)).slice(0,2).map(x=>x.en);
  const q=schoolGap(w.en,i,others);
  return {q,choices:shuffle(gap?[q.answer,...q.wrong]:[w.en,...others])};
 });
 const [state,set]=useState(''),done=state==='ok',busy=state==='saving';
 useEffect(()=>()=>stopSpeaking(),[]);
 async function choose(value:string){
  if(busy||done)return;
  const ok=value===(gap?q.answer:w.en);
  set('saving');
  stopSpeaking();
  try{await save(w,ok);set(ok?'ok':'retry');if(ok)speak(gap?q.full:w.en,undefined,true)}
  catch{set('error')}
 }
 return <section className="scene-round">
 <header><strong>{sceneTitle(words,mode)}</strong><span>{i+1} / {words.length}</span></header>
 {!listen&&<img src={w.picture} alt="Classroom object"/>}
 {learn&&<strong style={{fontSize:32}}>{w.en}</strong>}
 {gap&&<p>{done?q.full:q.prompt}</p>}
 {(learn||listen||gap)&&<button className="primary" onClick={()=>speak(gap?q.full:w.en,undefined,true)}>🔊 {gap?'Hint 提示':'Listen and repeat 跟读'}</button>}
 {!learn&&<div className={listen?'scene-images':'scene-buttons'}>{choices.map((v,n)=>
  <button disabled={busy||done} key={v} onClick={()=>void choose(v)}>{listen?<img src={words.find(x=>x.en===v)?.picture} alt={'Picture '+(n+1)}/>:v}</button>)}</div>}
 <div role="status">{done?'✓ '+(gap?q.full:w.en):state==='retry'?'Try again 再试一次':state==='error'?'Could not save. Try again. 请重试。':''}</div>
 {(learn||done)&&<button className="primary" onClick={advance}>{i+1===words.length?'Finish 完成':'Next 下一题'} →</button>}
 </section>
}
