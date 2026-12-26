import {useState,useEffect} from 'react';
import type {Word} from './words';
import {shuffle} from '../lib/random';
import {tripIndex,tripLabels,tripImage} from '../lib/trip';
import data from '../lib/trip-data.json';
import './trip.css';
const {rows,travel,places,people}=data;
const rides=['metro','taxi','bus','car','plane'];
const range=(n:number)=>Array.from({length:n},(_,i)=>i);
type Props={words:Word[],step:number,save:(w:Word,ok:boolean)=>Promise<void>,play:(s:string)=>void,stop:()=>void,asset:(s:string)=>string,finish:()=>void};
export function question(step:number,i:number,n:number){
 const row=rows[i],ride=n%travel.length;
 const kind=step===2?'person':step===0&&n%2===1?'ride':'place';
 const part=n%3;
 const options=[travel[ride],row[2],row[3]];
 const answer=step===3?part:kind==='ride'?ride:i;
 const pool=step===3?3:kind==='ride'?5:6;
 return {kind,answer,options,prompt:[kind==='ride'?travel[ride]:row[0],row[1],row[5],row[4+part]][step],
 feedback:step===3?options[part]:step===2?row[2]:kind==='ride'?travel[ride]:row[0],
 choices:shuffle([answer,...shuffle(range(pool).filter(x=>x!==answer)).slice(0,2)])};
}
export default function Trip(p:Props){
 const [queue]=useState(()=>shuffle(p.words.slice()));
 const [index,setIndex]=useState(0);
 useEffect(()=>()=>p.stop(),[]);
 const done=()=>{p.stop();setIndex(queue.length);p.finish()};
 if(index===queue.length)return <section className="town"><h2>★ Well done! 真棒！</h2><button onClick={()=>setIndex(0)}>Try again 再练习</button></section>;
 return <section className="town"><header><strong>{tripLabels[p.step]}</strong>{p.step!==4&&<span>{index+1} / {queue.length}</span>}</header>
 {p.step===4?<Planner {...p} done={done}/>:<Round key={index} {...p} word={queue[index]} index={index} advance={()=>{p.stop();if(index+1===queue.length)done();else setIndex(index+1)}}/>}</section>
}
function Round(p:Props&{word:Word,index:number,advance:()=>void}){
 const i=tripIndex(p.word);
 const [q]=useState(()=>question(p.step,i,p.index));
 const [choice,pick]=useState<number>(),[state,set]=useState('');
 const locked=state==='busy'||state==='ok';
 async function check(a:number){
  if(locked)return;
  p.stop();pick(a);set('busy');
  const ok=a===q.answer;
  try{await p.save(p.word,ok);set(ok?'ok':'retry');if(ok)p.play(q.feedback)}
  catch{set('error')}
 }
 return <>
 {p.step>=2&&<img className="town-place" alt={places[i]} src={p.asset(tripImage('place',i))}/>}
 <button className="town-main" onClick={()=>p.play(q.prompt)}>🔊 {p.step===1?'Hear the clues 听线索':'Listen 听一听'}</button>
 <small>{p.step===3?'Listen to each reply, then choose. 听一听，再选择回答。':'Tap the matching picture. 选出对应的图片。'}</small>
 <div className="town-grid">{q.choices.map((a,j)=>p.step===3?
 <div key={a}><button aria-label={'Listen to reply '+(j+1)} onClick={()=>p.play(q.options[a])}>🔊 {j+1}</button><button disabled={locked} aria-pressed={choice===a} onClick={()=>check(a)}>Choose 选</button></div>:
 <button key={a} aria-pressed={choice===a} disabled={locked} onClick={()=>check(a)}><img src={p.asset(tripImage(q.kind,a))} alt={(q.kind==='ride'?rides:q.kind==='person'?people:places)[a]}/></button>)}</div>
 <div role="status">{state==='busy'?'…':state==='error'?'Could not save. Try again. 请重试。':state==='retry'?'Try again! 再试一次！':state==='ok'&&<button onClick={()=>p.play(q.feedback)}>✓ 🔊 {q.feedback}</button>}</div>
 {state==='ok'&&<button className="town-main" onClick={p.advance}>{p.index+1===p.words.length?'Finish 完成':'Next 下一题'} →</button>}</>
}
function Planner(p:Props&{done:()=>void}){
 const [route,set]=useState<number[]>([]),[oops,retry]=useState(false);
 const [i,r]=route,n=route.length;
 const kind=['place','ride','person'][n];
 const phrases=i===undefined?[]:[rows[i][0],travel[r],rows[i][2],rows[i][3]];
 const paths=[tripImage('place',i),tripImage('ride',r),tripImage('person',i)];
 const [crew]=useState(()=>shuffle(range(6)));
 const options=n===0?p.words.map(tripIndex):n===1?range(5):crew;
 function select(a:number){
  if(n===2&&a!==i){retry(true);p.play(rows[i][5]);return}
  retry(false);p.play(n===0?rows[a][0]:n===1?travel[a]:rows[a][2]);set([...route,a])
 }
 return <>
 <h3>{['Choose a place 选地点','Choose a ride 选交通工具','Who works here? 谁在这里工作？','Tell a friend about your trip! 说说你的旅行吧！'][n]}</h3>
 <div className="town-route">{route.map((_,j)=><button key={j} aria-label={'Replay '+(j+1)} onClick={()=>p.play(phrases[j])}><img alt="" src={p.asset(paths[j])}/></button>)}</div>
 {n<3?<>{n>0&&<button onClick={()=>p.play(rows[i][n+3])}>🔊 Listen 听一听</button>}<div className="town-grid">{options.map(a=><button key={a} onClick={()=>select(a)}><img alt={(n===0?places:n===1?rides:people)[a]} src={p.asset(tripImage(kind,a))}/></button>)}</div>
 <div role="status">{oops?'Try another person. 再选一次。':''}</div></>:<>{phrases.map(s=><button key={s} onClick={()=>p.play(s)}>🔊 {s}</button>)}<button className="town-main" onClick={p.done}>Finish 完成</button></>}
 {n>0&&<button onClick={()=>{p.stop();retry(false);set(route.slice(0,-1))}}>← Back 上一步</button>}</>
}
