import Dinosaur from './dinosaur';
import SchoolRound from './school-round';
import {isSchool,isMaker} from '../lib/scene-practice';
import Trip from './trip';
import {isTrip,tripModes,tripSound} from '../lib/trip';
import type {ActivityId} from '../lib/unit-activities';
import {useEffect,useState} from 'react';
import type {Word} from './words';
import {speak,stopSpeaking} from '../lib/audio';
import {sceneClip,sceneTitle} from '../lib/scene-practice';
import {publicAsset} from '../lib/public-runtime';
import {shuffle} from '../lib/random';
import FinishCelebration from './finish-celebration';
import './scene-round.css';

export default function SceneRound({words,mode,save}:{words:Word[],mode:string,save:(word:Word,ok:boolean)=>Promise<void>}){
 const [queue]=useState(()=>shuffle([...words]));
 const [even]=useState(()=>Math.random()<.5);
 const [index,next]=useState(0);
 if(isSchool(words))return <SchoolRound key={mode} {...{words,mode,save}}/>;
 if(isMaker(words)&&mode==="look-listen")return <Dinosaur/>;
 if(isTrip(words))return <Trip words={words} step={tripModes.indexOf(mode as ActivityId)} save={save} play={s=>speak(s,tripSound(s))} stop={stopSpeaking} asset={publicAsset} finish={()=>window.dispatchEvent(new CustomEvent('wordquest-exercise-finished',{detail:{kind:'exercise'}}))}/>;
 const word=queue[index];
 if(!word)return <section><FinishCelebration/><h2>Finished! 完成！</h2><button onClick={()=>next(0)}>Try again 再练习</button></section>;
 return <Question match={(index%2===0)===even} key={index} {...{words,mode,word,index,save}} advance={()=>next(index+1)}/>;
}
function Question({words,mode,word,index,save,advance,match}:{match:boolean,words:Word[],word:Word,mode:string,index:number,save:(w:Word,b:boolean)=>Promise<void>,advance:()=>void}){
 const truth=mode==='picture-listen',grammar=mode==='word-choice',detective=mode==='word-sound';

 const [options]=useState(()=>shuffle([word,...shuffle(words.filter(w=>w!==word)).slice(0,detective?3:2)]));
 const [state,set]=useState(''),locked=state==='ok'||state==='saving';
 const prompt=detective?word.zh:truth&&!match?word.icon+'.':word.sentence;
 const [first,...rest]=word.sentence.split(' ');
 const play=(s:string)=>speak(s,sceneClip(s));
 useEffect(()=>()=>stopSpeaking(),[]);
 async function check(ok:boolean){
  if(locked)return;
  stopSpeaking();set('saving');
  try{await save(word,ok);set(ok?'ok':'retry');if(ok||truth)play(word.sentence)}
  catch{set('error')}
 }
 const image=(w:Word)=><img src={publicAsset(w.picture!)} alt=""/>;
 return <section className="scene-round">
 <header><strong>{sceneTitle(words,mode)}</strong><span>{index+1} / {words.length}</span></header>
 {(truth||grammar)&&image(word)}
 {grammar?<p>____ {rest.join(' ')}</p>:<button className="primary" onClick={()=>play(prompt)}>🔊 {detective?'Hear the clues 听线索':'Listen 听一听'}</button>}
 <div className={truth||grammar?'scene-buttons':'scene-images'}>
 {truth?['✓ True 对','✗ False 错'].map((label,i)=><button key={label} disabled={locked} onClick={()=>check(match===(i===0))}>{label}</button>):
 grammar?['This','That','These','Those'].map(s=><div key={s} style={{display:"flex"}}><button aria-label={"Hear "+s} onClick={()=>play(s.toLowerCase())}>🔊</button><button style={{flex:1}} disabled={locked} onClick={()=>check(s===first)}>{s}</button></div>):
 options.map((w,i)=><button key={w.en} aria-label={'Picture '+(i+1)} disabled={locked} onClick={()=>check(w===word)}>{image(w)}</button>)}
 </div>
 <div role="status">{state==='error'?'Could not save. Try again. 保存失败，请重试。':state==='ok'?'✓ '+word.sentence:state==='retry'?(truth?'Listen to the correct sentence. '+word.sentence:'Try again! 再试一次！'):state==='saving'?'…':''}</div>
 {state==='ok'&&<button className="primary" onClick={advance}>{index+1===words.length?'Finish 完成':'Next 下一题'} →</button>}
 </section>
}
