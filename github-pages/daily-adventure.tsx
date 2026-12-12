import {isCvcLesson,cvcLetterTiles} from '../lib/cvc-practice';
import {useHomeworkTime} from './use-homework-time';
import {useEffect,useMemo,useRef,useState,lazy,Suspense} from 'react';
import WordReactor from '../app/word-reactor';
import {speak,stopSpeaking} from '../app/words';
import {publicAsset,publicAssetPath} from '../lib/public-runtime';
import {shuffle} from '../lib/random';
import {spellingTiles} from '../lib/spelling-steps';
import {dailyTaskPresentation,type DailyRun,type DailyTask} from '../lib/daily-practice';
import {useExerciseImages} from '../app/use-exercise-images';
import FinishCelebration from '../app/finish-celebration';
import {playAnswerSound,prepareAnswerSounds,recordingPath} from '../lib/audio';
import {preloadLessonMedia} from '../lib/preload-lesson-media';
import {releaseMedia} from '../lib/media-memory';
import type {MediaFile} from '../lib/lesson-media';
import {prepareCelebration} from '../lib/celebration';
import GogoPractice from './gogo-practice';
import GogoAssets,{GogoImage,useGogoArtwork} from './gogo-assets';
import './daily-practice.css';
const DungeonAdventure=lazy(()=>import('../app/dungeon-adventure'));
export function Challenge({task:original,submit}:{task:DailyTask;submit:(answer:string,eventId:string)=>Promise<boolean>}){
 const initial=useMemo(()=>dailyTaskPresentation(original),[original]);
 const artwork=useGogoArtwork();
 const images=useExerciseImages([initial.image,...(initial.kind==='pictures'?(initial.options||[]).map(o=>o.image):[])],artwork);
 const waiting=images.status==='loading';
 const task=useMemo(()=>dailyTaskPresentation(initial,images.status==='failed'),[initial,images.status]);
 const recovered=task.imageFallback===true;
 const imageError=images.status==='failed';

 const [choice,setChoice]=useState<{value:string;recovered:boolean}|null>(null),[chosen,setChosen]=useState<number[]>([]),[busy,setBusy]=useState(false),[message,setMessage]=useState('');const locked=useRef(false),build=task.kind==='letters'||task.kind==='sentence';
 const selected=choice?.recovered===recovered?choice.value:'';
 const setSelected=(value:string)=>setChoice({value,recovered});
 const pendingAnswer=useRef<{answer:string;eventId:string}|null>(null);
 const spelling=task.kind==='letters'?task.spelling:undefined;
 const tiles=useMemo(()=>spelling
  ?(isCvcLesson(task.unitId)?cvcLetterTiles(task.expected):spellingTiles(task.expected,spelling.gaps,spelling.parts)).map(({id,letter})=>({id,text:letter}))
  :shuffle((task.kind==='letters'?[...task.expected]:task.expected.split(' ')).map((text,id)=>({text,id}))),[task,spelling]);
 const fillWord=()=>{
  const letters=spelling!.parts?[...spelling!.parts]:task.expected.split('');
  spelling!.gaps.forEach((position,index)=>{letters[position]=tiles[chosen[index]].text});
  return letters.join('');
 };
 useEffect(()=>()=>stopSpeaking(),[]);
 useEffect(()=>{if(imageError){setChoice(null);setChosen([]);setMessage('')}},[imageError]);
 async function check(){
  if(locked.current||waiting||!build&&!selected)return;
  locked.current=true;setBusy(true);setMessage('');
  const answer=spelling?fillWord():build?chosen.map(i=>tiles[i].text).join(task.kind==='letters'?'':' '):selected;
  const event=pendingAnswer.current?.answer===answer?pendingAnswer.current:{answer,eventId:crypto.randomUUID()};
  pendingAnswer.current=event;
  playAnswerSound(answer===task.expected);
  try{const ok=await submit(answer,event.eventId);pendingAnswer.current=null;if(!ok){if(spelling)setChosen([]);setMessage('Listen and try again. 听一听，再试一次。')}}
  catch(e){setMessage((e as Error).message)}
  finally{locked.current=false;setBusy(false)}
 }
 if(waiting)return <div className="daily-challenge" role="status" aria-live="polite"><h3>Loading the picture… 图片加载中…</h3><progress aria-label="Loading picture"/><p>Getting your question ready. 正在准备题目。</p></div>;
 return <div className="daily-challenge"><h3>{task.prompt}</h3>{recovered&&<p className="media-recovery-note" role="status">Picture unavailable. Listen instead. 图片无法显示，请听音作答。</p>}{task.image&&<img className="daily-prompt" src={images.sources[task.image]} alt="" onError={images.fail}/> }{task.listen&&<button aria-label="Listen to the question" onClick={()=>speak(task.listen!,task.recording)}>🔊 Listen 听一听</button>}{build?<>{spelling?<>{spelling.stage===0&&<p className="spelling-model">{task.expected}</p>}
 <div className="spelling-slots" aria-label="Word to complete">
  {(spelling.parts||task.expected.split('')).map((letter,position)=>{
   const gap=spelling.gaps.indexOf(position);
   if(letter===' ')return <span key={position} aria-hidden="true">&nbsp;</span>;
   if(gap<0)return <span className="spelling-fixed" key={position}>{letter}</span>;
   return <button className="spelling-slot" key={position} disabled={busy||chosen[gap]===undefined}
    aria-label={'Clear from '+(spelling.parts?'part ':'letter ')+(position+1)} onClick={()=>setChosen(c=>c.slice(0,gap))}>
    {tiles[chosen[gap]]?.text||'_'}
   </button>;
  })}
 </div></>:<div className="sentence-slots">{chosen.map((n,i)=><button disabled={busy} key={i} onClick={()=>setChosen(c=>c.slice(0,i))}>{tiles[n].text===' '?'␣':tiles[n].text}</button>)}{!chosen.length&&<span>___ ___ ___</span>}</div>}<div className="spelling-tiles sentence-tiles">{tiles.map((t,i)=><button key={t.id} disabled={busy||chosen.includes(i)||chosen.length>=(spelling?spelling.gaps.length:tiles.length)} onClick={()=>setChosen(c=>[...c,i])}>{t.text===' '?'␣':t.text}</button>)}</div><button disabled={busy||!chosen.length} onClick={()=>setChosen(c=>c.slice(0,-1))}>Undo 撤销</button></>:<div className={'daily-options '+(task.kind==='pictures'?'daily-pictures':'')}>{task.options?.map(o=><button key={o.id} disabled={busy} aria-label={task.kind==='audio-options'?'Listen to option '+(task.options!.indexOf(o)+1):task.kind==='pictures'?'Choose picture '+(task.options!.indexOf(o)+1):undefined} aria-pressed={selected===o.text} onClick={()=>{setSelected(o.text);setMessage('');if(task.kind!=='pictures')speak(o.text,o.recording)}}>{task.kind==='pictures'?<img src={images.sources[o.image!]} alt="" onError={images.fail}/>:task.kind==='audio-options'?'🔊 '+(task.options!.indexOf(o)+1):o.text}</button>)}</div>}<p role="status">{message}</p><button className="primary" disabled={busy||(build?chosen.length!==(spelling?spelling.gaps.length:tiles.length):!selected)} onClick={()=>void check()}>{busy?'Saving…':'OK ✓'}</button></div>
}
export default function DailyAdventure({request,onExit,childId}:{childId?:string;request:(path:string,data:object)=>Promise<any>;onExit:()=>void}){
 const [run,setRun]=useState<DailyRun|null>(null),[error,setError]=useState(''),[retry,setRetry]=useState(0),[replay,setReplay]=useState(false),[replayDone,setReplayDone]=useState<string[]>([]);
 const [mode,setMode]=useState<'archer'|'gogo'|'dungeon'|null>(null),[feeding,setFeeding]=useState<{step:number;id:string}|null>(null);
 const alive=useRef(true);
 const [gogoReady,setGogoReady]=useState(false);
 const mediaKey=JSON.stringify((run?.tasks||[]).map(task=>({
  pictures:[task.image,...(task.kind==='pictures'?(task.options||[]).map(option=>option.image):[])].filter(Boolean),
  audio:[...(task.recording?[task.recording]:[]),...(task.options||[]).flatMap(option=>option.recording?[option.recording]:[]),...[task.listen,...(task.kind==='audio-options'?(task.options||[]).map(option=>option.text):[])].flatMap(line=>{const path=line&&recordingPath(line);return path?[path]:[]})],
 })));
 const media=useMemo(()=>JSON.parse(mediaKey) as {pictures:string[];audio:string[]}[],[mediaKey]);
 const pictures=useMemo(()=>[...new Set(media.flatMap(task=>task.pictures))].map(publicAssetPath),[media]);
 useEffect(()=>{
  if(!mode||!media.length)return;
  const files=new Map<string,MediaFile>();
  for(const task of media){
   for(const path of task.audio){const src=publicAssetPath(path);files.set(src,{src,kind:'audio'})}
   if(mode==='archer'||mode==='dungeon')for(const path of task.pictures){const src=publicAssetPath(path);files.set(src,{src,kind:'image'})}
  }
  const controller=new AbortController(),user=Symbol('daily practice media');
  void preloadLessonMedia([...files.values()],user,controller.signal,()=>{});
  return()=>{controller.abort();releaseMedia(user)};
 },[media,mode]);
 const withArtwork=(content:React.ReactNode)=><GogoAssets pictures={pictures} onReady={setGogoReady} onExit={onExit}>{content}</GogoAssets>;
 const modeKey=(r:DailyRun)=>'wordquest-daily-mode:'+childId+':'+r.day+':'+r.id;
 useEffect(()=>{let current=true;alive.current=true;setRun(null);setFeeding(null);setMode(null);setGogoReady(false);setReplay(false);setReplayDone([]);request('/daily-practice',{}).then((r:DailyRun)=>{if(!current)return;setRun(r);try{const saved=localStorage.getItem(modeKey(r));if(saved==='archer'||saved==='gogo'||saved==='dungeon')setMode(saved)}catch{}}).catch(e=>{if(current)setError(e.message)});return()=>{current=false;alive.current=false}},[retry,childId]);
 const activeTask=run?.tasks?.find(t=>!(run.done||[]).includes(t.id));
 useHomeworkTime({childId:childId||'',assignmentId:activeTask?.assignmentId,version:activeTask?.assignmentVersion,enabled:Boolean(childId&&run&&(mode==='archer'||mode==='dungeon'||mode==='gogo'&&gogoReady)&&!run.finished&&!replay&&!feeding),request});
 const words=useMemo(()=>(run?.tasks||[]).map(t=>({id:t.id,en:t.expected,zh:'',icon:'',sentence:t.expected,category:'Daily adventure',picture:t.image})),[run?.id]);
 if(error)return <section className="panel"><p role="alert">{error}</p><button onClick={()=>{setError('');setRetry(n=>n+1)}}>Try again 重试</button><button onClick={onExit}>Dashboard 主页</button></section>;
 if(!run)return <section className="panel"><p role="status">Preparing your adventure… 正在准备冒险…</p><button onClick={onExit}>Dashboard 主页</button></section>;
 if(!run.enabled||!run.tasks?.length)return <section className="panel"><p>{run.message||'Daily practice is turned off for this class. 这个班级尚未开启每日练习。'}</p><button onClick={onExit}>Dashboard 主页</button></section>;
 if(!feeding&&run.finished&&(!replay||replayDone.length>=run.tasks.length)){const finished=<section className="panel daily-finished"><FinishCelebration title={mode==='gogo'?'Gogo is full! 咕咕吃饱啦！':mode==='dungeon'?'Dungeon cleared! 地牢闯关成功！':'Today’s adventure finished! 今日冒险完成！'}/>{mode==='gogo'&&<GogoImage className="gogo-finished" src={publicAsset('mascots/gogo/stage-12.webp')} alt="Full, happy Gogo giving two thumbs up"/>}<h2>Today’s practice finished! 今日练习已完成！</h2><p>⭐ Great work! See you tomorrow. 做得好，明天见！</p><button onClick={()=>{setReplayDone([]);setReplay(true);setMode(null);setGogoReady(false)}}>Practise again 再练习</button><button className="primary" onClick={onExit}>Dashboard 主页</button></section>;return mode==='gogo'?withArtwork(finished):finished;}
 const done=replay?replayDone:run.done||[],task=run.tasks.find(t=>!done.includes(t.id));
 if(!mode)return <section className="panel daily-mode-picker"><h2>Choose your adventure 选择小游戏</h2><p>{run.tasks.length} questions · One game today<br/>{run.tasks.length}道题，一次小游戏</p><div className="daily-mode-cards">{(['archer','gogo','dungeon'] as const).map(value=><button className={'daily-mode-card daily-mode-'+value} key={value} onClick={()=>{prepareAnswerSounds();prepareCelebration();setGogoReady(false);setMode(value);if(!replay)try{localStorage.setItem(modeKey(run),value)}catch{}}}><img src={publicAsset(value==='gogo'?'mascots/gogo/stage-01.webp':value==='dungeon'?'games/dungeon/cover.webp':'mascots/archer-welcome.webp')} alt=""/><strong>{value==='gogo'?'Feed Gogo!':value==='dungeon'?'Word Dungeon':'Archer Adventure'}</strong><span>{value==='gogo'?'喂饱咕咕！':value==='dungeon'?'单词地牢':'弓箭手冒险'}</span></button>)}</div><p className="small-note">{done.length?`Continue from ${done.length} / ${run.tasks.length} · 接着上次的进度练习`:'Every game helps finish your homework. 三种游戏都计入作业进度。'}</p><button onClick={onExit}>Dashboard 主页</button></section>;
 async function submit(answer:string,eventId:string){
  if(!task)return false;
  if(replay){const correct=answer===task.expected;if(correct){if(mode==='gogo')setFeeding({step:done.length,id:crypto.randomUUID()});setReplayDone(d=>[...d,task.id])}return correct}
  const r=await request('/daily-practice-answer',{runId:run!.id,taskId:task.id,answer,eventId});
  if(!alive.current)return Boolean(r.correct);
  if(r.correct&&mode==='gogo')setFeeding({step:done.length,id:crypto.randomUUID()});setRun(r);return Boolean(r.correct);
 }
 const challenge=task?<Challenge key={task.id} task={task} submit={submit}/>:<p>⭐ All challenges finished!</p>;
 if(mode==='dungeon')return <Suspense fallback={<p role="status">Opening the dungeon… 正在打开地牢…</p>}><DungeonAdventure completed={done.length} total={run.tasks.length} onExit={onExit} renderChallenge={onResult=><Challenge key={task?.id||'finished'} task={task!} submit={async(answer,eventId)=>{const correct=await submit(answer,eventId);onResult(correct);return correct}}/>}/></Suspense>;
 if(mode==='gogo')return withArtwork(<GogoPractice completed={done.length} total={run.tasks.length} feeding={feeding} onFed={()=>setFeeding(null)} onExit={onExit} challenge={challenge}/>);
 return <WordReactor vocabulary={words} progress={{}} onExit={onExit} adventure={{completed:done.length,total:run.tasks.length,challenge}}/>;
}
