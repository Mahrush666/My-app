import {tripTitle,isTrip} from '../lib/trip';
import school from './beehive-school.json';
import {isSchool,sceneTitle} from '../lib/scene-practice';
import {sceneModes,scenePrefix,prepareScenes,validateScenes,sceneDraft} from '../lib/scene-practice';
import {useState} from 'react';
import {blankTemplate,generate,type Template} from '../lib/homework-template';
import {lessonTags} from '../lib/lesson-tags';
import {activityOptions,type ActivityId,type Settings} from '../lib/unit-activities';
import {requiresAnswers} from '../lib/homework-completion';
import {classroomRequest,sessionSaved} from '../lib/classroom-client';
import {officialPlannerLessons} from '../lib/official-planner-curriculum';
import {act1Course,act2Course,act3Course} from '../lib/act-courses';
import {play2Course} from '../lib/play-courses';
import {powerUp1Course} from '../lib/power-up-1-course';
import {nurseryCourse} from '../lib/nursery-course';
import {lessons,type Lesson} from './lessons';
import LessonPreview from './lesson-preview';
import './homework-builder.css';

const courses=[act1Course,act2Course,act3Course,play2Course,powerUp1Course,nurseryCourse];
const localKey='wordquest-template-v1';
const numberOf=(s:string)=>s.match(/^Lesson\s+(\d+(?:\.\d+)?)/i)?.[1];
async function picture(file:File){
 const bmp=await createImageBitmap(file);
 const canvas=document.createElement('canvas'),scale=Math.min(1,640/Math.max(bmp.width,bmp.height));
 canvas.width=bmp.width*scale;canvas.height=bmp.height*scale;
 canvas.getContext('2d')!.drawImage(bmp,0,0,canvas.width,canvas.height);
 bmp.close();
 return canvas.toDataURL('image/jpeg',.78);
}
export default function HomeworkBuilder({book,settings,open}:{book:string;settings:Settings;open:(l:Lesson)=>void}){
 const atSchool=typeof window!=='undefined'&&new URLSearchParams(window.location.search).get('lesson')==='beehive1-u1-l1';
 const [d,set]=useState<Template>(()=>atSchool?school as Template:{...blankTemplate,book});
 const [msg,status]=useState(''),[busy,wait]=useState(false);
 const [preview,show]=useState<ActivityId>();
 const [reference,attach]=useState('');
 const [skip,mark]=useState<string[]>(()=>{try{return JSON.parse(localStorage.getItem(localKey+'-skip')||'[]')}catch{return []}});
 const course=courses.find(c=>c.book===d.book);
 const plans=officialPlannerLessons.filter(p=>p.book===d.book&&p.unit===d.unit);
 const existing=lessons.filter(l=>l.book===d.book&&(l.unit?.number??0)===d.unit);
 const books=[...new Set([...courses.map(c=>c.book),...lessons.map(l=>l.book)])].sort();
 const units=[...new Set([...(course?.units.map(u=>u.number)||[]),...officialPlannerLessons.filter(p=>p.book===d.book).map(p=>p.unit),...lessons.filter(l=>l.book===d.book).map(l=>l.unit?.number??0)])].sort((a,b)=>a-b);
 function patch(change:Partial<Template>){set(prev=>({...prev,activities:null,...change}));status('');show(undefined)}
 let generated:Lesson|undefined,error='';
 const scene=d.title.startsWith(scenePrefix);
 const draft=scene?sceneDraft(d):d;
 try{generated=generate(draft,lessons);if(isSchool(generated.words)){prepareScenes(generated);generated.defaultActivities=d.activities??generated.allowedActivities}if(d.title===tripTitle){if(!isTrip(generated.words))throw Error("Use the original destinations or change the topic.");prepareScenes(generated);}if(scene){validateScenes(generated);prepareScenes(generated);generated.defaultActivities=d.activities??generated.allowedActivities??sceneModes}}catch(e){generated=undefined;error=(e as Error).message}
 const lesson=generated;
 function save(){try{localStorage.setItem(localKey,JSON.stringify(d));status('Draft saved on this device.')}catch{status('Storage full. Download the template instead.')}}
 function load(json:string){
  try{
   const data=JSON.parse(json);
   if(data.version!==1||!Array.isArray(data.tags)||!data.images||typeof data.images!=='object'||Object.values(data.images).some(x=>typeof x!=='string'||!/^data:image\/(png|jpeg|webp);base64,/.test(x))||
   Object.entries(blankTemplate).some(([k,v])=>v!==null&&typeof data[k]!==typeof v))throw Error();
   set(data);show(undefined);status('Template loaded.');
  }catch{status('No valid WordQuest draft found.')}
 }
 async function publish(){
  if(!lesson||busy)return;
  wait(true);
  try{
   const session=sessionSaved();
   if(session?.role!=='teacher')throw Error('Sign in as the owner to publish.');
   const body={template:{...draft,unitTitle:d.unitTitle||plans[0]?.unitTitle||course?.units.find(u=>u.number===d.unit)?.title||''}};
   if(JSON.stringify(body).length>1000000)throw Error('Pictures exceed the 1 MB lesson limit. Use smaller pictures.');
   const {id}=await classroomRequest<{id:string}>(session.endpoint,'/homework-template',body,session);
   const saved=lessons.find(x=>x.id===id);
   if(!saved)throw Error('Refresh Materials to check publication.');
   open(saved);status('Published to Materials. Choose a class in Homework to assign it.');
  }catch(e){status((e as Error).message)}finally{wait(false)}
 }
 function coverage(l:Lesson){
  const enabled=settings[l.id]?.activities||l.defaultActivities||[];
  return <button key={l.id} type="button" onClick={()=>open(l)}><b className={enabled.some(requiresAnswers)?'ready':''}>{enabled.some(requiresAnswers)?'● Checked exercises':'◐ Partial'}</b> {l.lessonTitle||l.title}</button>
 }
 function field(key:'words'|'sentences'|'pages'|'questions',label:string,example:string){
  const prefix=key==='words'?'w':key==='pages'?'p':'';
  return <div><label>{label}<textarea rows={4} value={d[key]} placeholder={example} onChange={e=>patch({[key]:e.target.value})}/></label>
  {prefix&&<details><summary>Pictures · {scene?'required':'optional'}, matched by row</summary>{d[key].split('\n').map(t=>t.trim()).filter(Boolean).map((line,i)=>{
   const k=prefix+i;
   return <label key={k}>{i+1}. {line.slice(0,38)} {d.images[k]&&<><img width="60" alt="" src={d.images[k]}/><button onClick={()=>{const images={...d.images};delete images[k];patch({images})}}>Remove</button></>}
   <input type="file" accept="image/*" onChange={async e=>{const f=e.target.files?.[0];if(!f)return;try{const url=await picture(f);set(prev=>({...prev,activities:null,images:{...prev.images,[k]:url}}))}catch{status('Unable to read picture.')}}}/></label>
  })}</details>}</div>
 }
 return <details className="wq-builder" open={atSchool||undefined}><summary>Homework builder & coverage</summary>
 <fieldset disabled={busy}>
 {atSchool&&d.title===school.title&&<div className="wb-row"><strong>Beehive 1 · At school · Classroom objects</strong>
 {existing.some(l=>l.title===lesson?.title)?<span>Already published 已发布</span>:<button className="primary" disabled={!lesson||busy} onClick={publish}>{busy?'Publishing…':'Publish lesson 1 发布课程'}</button>}
 <span role="status">{msg}</span></div>}
 <div className="wb-row">
 <label>Book<input list="wb-books" value={d.book} onChange={e=>patch({book:e.target.value,unitTitle:''})}/></label>
 <datalist id="wb-books">{books.map(b=><option key={b}>{b}</option>)}</datalist>
 <label>Unit<input type="number" min="0" max="99" list="wb-units" value={d.unit} onChange={e=>patch({unit:Number(e.target.value),unitTitle:''})}/></label>
 <datalist id="wb-units">{units.map(u=><option key={u}>{u}</option>)}</datalist>
 <label>Unit title<input value={d.unitTitle} placeholder={existing[0]?.unit?.title||plans[0]?.unitTitle||course?.units.find(u=>u.number===d.unit)?.title} onChange={e=>patch({unitTitle:e.target.value})}/></label>
 </div>
 <div className="wb-grid"><div>
 <h3>Unit {d.unit} · {existing.length} published</h3>
 <div className="wb-list">{existing.map(coverage)}
 {plans.filter(p=>!existing.some(l=>p.title===(l.lessonTitle||l.title)||numberOf(p.title)&&numberOf(p.title)===numberOf(l.lessonTitle||l.title))).map(p=><div key={p.id}>
 <button onClick={()=>patch({number:numberOf(p.title)||'1',title:p.title.replace(/^Lesson [\d.]+ · /,''),unitTitle:p.unitTitle||''})}>{skip.includes(p.id)?'○ Not required':'＋ Missing'} · {p.title}</button>
 <button onClick={()=>{const next=skip.includes(p.id)?skip.filter(x=>x!==p.id):[...skip,p.id];try{localStorage.setItem(localKey+'-skip',JSON.stringify(next));mark(next)}catch{status('Could not save preference.')}}}>{skip.includes(p.id)?'Restore':'Skip'}</button></div>)}
 {!plans.length&&<small>No detailed plan list for this unit. Only published entries can be counted.</small>}</div>
 <small>Skip marks a plan as optional on this device. Select a missing plan to fill its title.</small>
 <button type="button" onClick={()=>patch(scene?{title:d.title.slice(scenePrefix.length)}:{title:scenePrefix+(d.title||'Listen to the clues'),tags:['vocab','grammar']})}>{scene?'Use standard format':'Use picture sentence practice'}</button>
 {scene&&<p>Add at least four pictures. Start each sentence with This, That, These or Those. Use four or more words and leave off the final period. Give each picture distinct clues and a false sentence.</p>}
 <details><summary>Textbook reference</summary><input type="file" accept="image/*" onChange={e=>{const f=e.target.files?.[0];if(f)attach(URL.createObjectURL(f))}}/>{reference&&<img alt="Textbook reference" style={{width:'100%'}} src={reference}/>}<small>Copy the content into the fields. This reference stays on your device.</small></details>
 </div><div>
 <div className="wb-row"><label>Lesson<input value={d.number} onChange={e=>patch({number:e.target.value})}/></label>
 <label>Topic<input value={scene?d.title.slice(scenePrefix.length):d.title} onChange={e=>patch({title:(scene?scenePrefix:'')+e.target.value})}/></label>
 <label>Age<select value={d.age} onChange={e=>patch({age:e.target.value})}><option>3–5</option><option>6–12</option></select></label></div>
 <div className="wb-row">{lessonTags.map(t=><label key={t}><input type="checkbox" disabled={scene} checked={d.tags.includes(t)} onChange={e=>patch({tags:e.target.checked?[...d.tags,t]:d.tags.filter(x=>x!==t)})}/>{t==='reading'?'Story & reading':t}</label>)}</div>
 {(d.tags.includes('vocab')||d.tags.includes('phonics'))&&field('words',scene?'Sentence | clues | false sentence':'Words · English | Chinese | emoji | sentence | spelling parts',scene?'This dinosaur has wings | It is green. It can fly. | This dinosaur has horns':'cat | 猫 | 🐈 | A cat sits. | c/a/t\ndog\nfox\npig')}
 {!scene&&d.tags.includes('grammar')&&field('sentences','Target sentences · one per line','I have a ball.\nShe has a doll.')}
 {d.tags.includes('reading')&&<>{field('pages','Story · one page per line','Jake goes to the zoo.\nHe sees a panda.')}
 {field('questions','Page | question | correct answer | other choices','2 | What does Jake see? | A panda | A fox | A dog')}</>}
 </div><div><h3>Exercises</h3>
 {error&&<p>{error}</p>}
 {lesson&&activityOptions.filter(([a])=>lesson.allowedActivities?.includes(a)).map(([a,icon,title])=>{
 const selected=lesson.defaultActivities!;
 return <div className="wb-option" key={a}><label><input type="checkbox" checked={selected.includes(a)} onChange={e=>patch({activities:e.target.checked?[...selected,a]:selected.filter(v=>v!==a)})}/>{icon} {sceneTitle(lesson.words,a)||title}</label><button onClick={()=>show(a)}>Preview</button></div>
 })}
 {preview&&lesson&&<LessonPreview lesson={lesson} activity={preview} age={d.age} onClose={()=>show(undefined)}/>}
 <small>Changing content resets exercise suggestions. Published content is public. Use only lesson materials, without student details.</small>
 <div className="wb-row"><button onClick={()=>{set({...blankTemplate,book:d.book,unit:d.unit,unitTitle:d.unitTitle});status('New blank template.');show(undefined)}}>New</button><button onClick={save}>Save draft</button><button onClick={()=>load(localStorage.getItem(localKey)||'')}>Load draft</button>
 <button onClick={()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:'application/json'}));a.download='wordquest-template.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}}>Export</button>
 <label>Import template<input type="file" accept=".json" onChange={async e=>{const f=e.target.files?.[0];if(f)load(await f.text())}}/></label>
 <button className="primary" disabled={!lesson?.defaultActivities?.length} onClick={publish}>{busy?'Publishing…':'Publish to Materials'}</button></div><p role="status">{msg}</p>
 </div></div></fieldset></details>
}

