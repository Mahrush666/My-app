"use client";
import {useEffect,useMemo,useState} from 'react';
import {Volume2} from 'lucide-react';
import {speak,stopSpeaking} from '../lib/audio';
import type {IllustratedReading} from '../lib/illustrated-reading';
import './cvc-assessment.css';

type Question=IllustratedReading['questions'][number];
type Result={id:string;correct:boolean};
const vowels=['','a','a','e','i','i','o','u','u'];
const extraLetters:Record<string,string>={cap:'te',hat:'pe',hen:'pi',fin:'te',mix:'sa',pot:'cu',rug:'ma',mud:'no'};
const unitOf=(q:Question)=>Number(q.id.match(/-u(\d+)-/)?.[1]||0);
const kindOf=(q:Question)=>q.id.endsWith('-read')?'read':q.id.endsWith('-listen')?'listen':'build';

export default function CvcAssessment({story,onAnswer}:{story:IllustratedReading;onAnswer:(id:string,answer:string,correct:boolean)=>Promise<void>}){
 const [phase,setPhase]=useState<'intro'|'test'|'results'|'review'>('intro');
 const [index,setIndex]=useState(0),[reviewItems,setReviewItems]=useState<Question[]>([]);
 const [results,setResults]=useState<Result[]>([]),[reviewed,setReviewed]=useState<string[]>([]);
 const [choice,setChoice]=useState<number|null>(null),[letters,setLetters]=useState<number[]>([]);
 const [submitted,setSubmitted]=useState(false),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
 const questions=phase==='review'?reviewItems:story.questions;
 const question=questions[index],kind=question?kindOf(question):'read';
 const tiles=useMemo(()=>{
  if(!question||kind!=='build')return [];
  const word=question.text;
  const pool=[...word,...(extraLetters[word]||'ae')];
  return [pool[3],pool[0],pool[4],pool[2],pool[1]];
 },[question,kind]);
 const score=results.filter(r=>r.correct).length;
 useEffect(()=>()=>stopSpeaking(),[]);
 function resetAnswer(){stopSpeaking();setChoice(null);setLetters([]);setSubmitted(false);setMessage('');}
 function start(){resetAnswer();setResults([]);setReviewed([]);setReviewItems([]);setIndex(0);setPhase('test')}
 async function submit(){
  if(!question||busy||submitted)return;
  const built=letters.map(i=>tiles[i]).join('');
  if(kind==='build'&&letters.length!==3||kind!=='build'&&choice===null)return;
  const correct=kind==='build'?built===question.text:choice===question.answer;
  // The build activity is graded from the assembled letters before the
  // answer index is sent to the shared, server-validated story quiz checker.
  const answer=kind==='build'?(correct?'0':'1'):String(choice);
  setBusy(true);setMessage('');
  try{
   await onAnswer(question.id,answer,correct);
   if(phase==='test'){
    setResults(previous=>[...previous,{id:question.id,correct}]);
    setSubmitted(true);setMessage('Answer saved · 已记录答案');
   }else if(correct){
    setReviewed(previous=>[...previous,question.id]);
    setSubmitted(true);setMessage('✓ Correct! 答对了！');
   }else{setChoice(null);setLetters([]);setMessage('Try again · 再试一次');}
  }catch{setMessage('Could not save. Tap Check again. 保存失败，请重试。')}
  finally{setBusy(false)}
 }
 function next(){
  resetAnswer();
  if(index+1<questions.length){setIndex(index+1);return}
  setIndex(0);setPhase('results');
  if(phase==='review')window.dispatchEvent(new CustomEvent('wordquest-exercise-finished',{detail:{kind:'exercise'}}));
  else if(results.every(r=>r.correct))window.dispatchEvent(new CustomEvent('wordquest-exercise-finished',{detail:{kind:'exercise'}}));
 }
 function review(){const missed=story.questions.filter(q=>results.some(r=>r.id===q.id&&!r.correct)&&!reviewed.includes(q.id));setReviewItems(missed);setIndex(0);resetAnswer();setPhase('review')}
 const missed=results.filter(r=>!r.correct);
 if(phase==='intro')return <section className="cvc-assessment"><div className="cvc-test-intro"><span aria-hidden="true">🔤</span><h2>Short vowel CVC test<br/><small>短元音拼读小测验</small></h2><p>24 questions · 3 from each unit · all five short vowels</p><p>Read, listen and build words. Your first answer counts toward the score. 读词、听音、拼写；第一次作答计入成绩。</p><button className="primary" onClick={start}>Start test 开始测试</button></div></section>;
 if(phase==='results')return <section className="cvc-assessment cvc-test-results" role="status"><h2>First-try score 首次作答成绩</h2><strong className="cvc-test-score">{score} / {story.questions.length}</strong><p>{score>=21?'Great CVC reading! 拼读很棒！':'Keep practising the highlighted units. 请继续练习需要巩固的单元。'}</p><div className="cvc-unit-results">{Array.from({length:8},(_,i)=>i+1).map(unit=>{const unitQuestions=story.questions.filter(q=>unitOf(q)===unit),correct=unitQuestions.filter(q=>results.some(r=>r.id===q.id&&r.correct)).length;return <div key={unit} className={correct===3?'cvc-unit-strong':'cvc-unit-review'}><b>Unit {unit} · short {vowels[unit]}</b><span>{correct} / 3</span></div>})}</div>{missed.length>0&&<><h3>Words to review 需要复习</h3><p>{missed.map(r=>story.questions.find(q=>q.id===r.id)?.text).join(' · ')}</p>{reviewed.length<missed.length?<button className="primary" onClick={review}>Correct mistakes 订正错题 ({missed.length-reviewed.length})</button>:<p>✓ All mistakes corrected · 错题已订正</p>}</>}<button onClick={start}>Take the test again 再测一次</button></section>;
 if(!question)return null;
 const unit=unitOf(question);
 return <section className="cvc-assessment" aria-label="CVC test"><div className="cvc-test-top"><span>Unit {unit} · short {vowels[unit]}</span><span>{phase==='review'?'Correction 订正':'Test 测试'} · {index+1}/{questions.length}</span></div><progress value={index+1} max={questions.length}/>
  {kind==='read'?<><h2>Read the word. Choose its sound.<small>读单词，选正确的读音。</small></h2><div className="cvc-test-word">{question.text}</div><div className="cvc-test-choices">{question.options.map((option,i)=><button key={option} className={choice===i?'selected':''} aria-label={`Sound ${i+1}`} aria-pressed={choice===i} disabled={busy||submitted} onClick={()=>{setChoice(i);speak(option,story.recordings?.[option])}}><Volume2 size={24}/><span>Sound {i+1}</span></button>)}</div></>
  :kind==='listen'?<><h2>Listen. Choose the word.<small>听一听，选正确的单词。</small></h2><button className="cvc-test-listen" onClick={()=>speak(question.text,story.recordings?.[question.text])}><Volume2/> Hear the word 听单词</button><div className="cvc-test-choices">{question.options.map((option,i)=><button key={option} className={choice===i?'selected':''} aria-pressed={choice===i} disabled={busy||submitted} onClick={()=>setChoice(i)}>{option}</button>)}</div></>
  :<><h2>Listen. Build the word.<small>听一听，用字母拼出单词。</small></h2><button className="cvc-test-listen" onClick={()=>speak(question.text,story.recordings?.[question.text])}><Volume2/> Hear the word 听单词</button><div className="cvc-test-slots" aria-label="Your spelling">{[0,1,2].map(position=><span key={position}>{letters[position]===undefined?'_':tiles[letters[position]]}</span>)}</div><div className="cvc-test-tiles">{tiles.map((letter,i)=><button key={i} disabled={busy||submitted||letters.includes(i)||letters.length>=3} onClick={()=>setLetters(current=>[...current,i])}>{letter}</button>)}</div><button disabled={busy||submitted||letters.length===0} onClick={()=>setLetters(current=>current.slice(0,-1))}>Undo 撤销</button></>}
  <p role="status" className="cvc-test-message">{message}</p>{submitted?<button className="primary" onClick={next}>{index+1===questions.length?'See results 查看结果':'Next 下一题'}</button>:<button className="primary" disabled={busy||(kind==='build'?letters.length!==3:choice===null)} onClick={()=>void submit()}>{busy?'Saving… 保存中':'Check 确定'}</button>}
 </section>;
}
