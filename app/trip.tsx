import {useState,useEffect} from 'react';
import {speak,stopSpeaking} from '../lib/audio';
import {tripWords,symbols,forecast} from '../github-pages/act3-trip';
import type {IllustratedReading} from '../lib/illustrated-reading';

export default function Trip({story,onAnswer}:{story:IllustratedReading;onAnswer:(id:string,answer:string,correct:boolean)=>Promise<void>}){
 const [i,setI]=useState(0),[score,setScore]=useState(0),[picked,pick]=useState(-1),[busy,wait]=useState(false),[error,fail]=useState(false);
 useEffect(()=>()=>{stopSpeaking()},[]);
 const q=story.questions[i],total=story.questions.length;
 const plan=story.title==='Plan a trip',test=story.title==='Weather challenge';
 const [day,chooseDay]=useState(0),[city,chooseCity]=useState(0);
 if(!q)return <section style={{textAlign:'center'}}><h2>⭐ {score} / {total}</h2><p>First answers · 首次答对</p>
 {(plan||test)&&<p>Open Say sentences to record your forecast. 点击“说句子”录制天气预报。</p>}
 <button onClick={()=>{setI(0);setScore(0)}}>Try again 再试一次</button></section>;
 const k=tripWords.indexOf(q.text),sound=k>=15&&k<20;
 const hint=sound?(k===17?'Which letter makes /ks/ at the end? 词尾是哪个字母？':'Which spelling starts the word? 选开头的字母') :plan?['Which day? 星期几？','Which city? 哪个城市？','What’s the weather like? 天气怎么样？'][i%3]:'Listen and choose 听一听，选一选';
 async function submit(j:number){
  wait(true);fail(false);
  try{await onAnswer(q.id,String(j),j===q.answer);pick(j);if(j===q.answer)setScore(s=>s+1)}
  catch{fail(true)}finally{wait(false)}
 }
 const sky=tripWords[10+(day+city)%5];
 return <section style={{maxWidth:500,margin:'1em auto',textAlign:'center'}}>
 {plan&&<details open><summary>My trip · 自选行程</summary>
 <p>{[tripWords.slice(0,7),tripWords.slice(7,10)].map((items,j)=><select key={j} aria-label={j?'City':'Day'} value={j?city:day} onChange={e=>(j?chooseCity:chooseDay)(Number(e.target.value))}>{items.map((name,index)=><option key={name} value={index}>{name}</option>)}</select>)}</p>
 <div style={{fontSize:54}}>{symbols[7+city]} {symbols[10+(day+city)%5]}</div>
 <p>Today is {forecast[day][0]}. It’s {sky} in {tripWords[7+city]}.</p>
 <small>Say it aloud. Then listen to a new trip. 说一说，再听新行程。</small></details>}
 <p>{i+1} / {total}</p><h3>{hint}</h3>
 <button className="primary" onClick={()=>speak(q.text,story.recordings?.[q.text])}>🔊 Listen 听一听</button>
 <div style={{display:'grid',gap:10,margin:'18px 0'}}>{q.options.map((s,j)=><button key={s} style={{minHeight:55,fontSize:18}} disabled={busy||picked>=0} onClick={()=>void submit(j)}>{picked>=0&&j===q.answer?'✅ ':picked===j?'❌ ':''}{s.split(' · ').map(w=>w+' '+(symbols[tripWords.indexOf(w)]||'')).join(' · ')}</button>)}</div>
 {error&&<p role="alert">Please try again. 请重试。</p>}
 {picked>=0&&<><p role="status">{picked===q.answer?'Great! 答对了！':'Listen again 再听一遍'} · {q.text}</p>
 <button className="primary" onClick={()=>{stopSpeaking();pick(-1);setI(i+1)}}>Next 继续 →</button></>}
 </section>
}
