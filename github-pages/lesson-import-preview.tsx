import {useState} from 'react';
import Practice from '../app/practice';
import {lessons,type Lesson} from './lessons';
import {parseLessonImport,toExistingLesson} from '../lib/universal-lesson';
import {activityOptions} from '../lib/unit-activities';

const example=JSON.stringify({
 schemaVersion:1,id:'import-family-demo',book:'Power Up 1',title:'Family practice',
 unit:{id:'pu1-u2',number:2,title:'All about us'},defaultAge:'6–12',
 words:['mother','father','brother','sister'].map((en,i)=>({id:en,en,zh:['妈妈','爸爸','兄弟','姐妹'][i],category:'Family',sentence:'This is my '+en+'.',picture:'lessons/pu1-u2-vocabulary1/'+en+'.webp'})),
 sentencePractice:['mother','father','brother','sister'].map(en=>({id:'say-'+en,text:'This is my '+en+'.'})),
 defaultActivities:['look-listen','sound-picture','spell','sentence-build','sentence-speak','reactor'],
 exerciseSettings:{spellingMode:'progressive'}
},null,2);

export default function LessonImportPreview(){
 const [json,setJson]=useState(example);
 const [lesson,setLesson]=useState<Lesson|null>(null);
 const [issues,setIssues]=useState<{path:string;message:string}[]>([]);
 const [playing,setPlaying]=useState(false);
 function edit(value:string){setJson(value);setLesson(null);setPlaying(false);setIssues([])}
 function validate(){setPlaying(false);const result=parseLessonImport(json,lessons.map(l=>l.id));if(!result.ok){setLesson(null);setIssues(result.issues);return}setIssues([]);setLesson(toExistingLesson(result.lesson))}
 return <section aria-label="Interactive lesson importer" className="lesson-import-preview">
 <h1>Interactive lesson importer</h1><p>Local preview only. Nothing is published or assigned to students.</p>
 <label>Upload JSON <input type="file" accept=".json,application/json" onChange={async e=>{const file=e.currentTarget.files?.[0];if(!file)return;if(file.size>2000000){setLesson(null);setPlaying(false);setIssues([{path:'file',message:'File too large'}]);return}try{edit(await file.text())}catch{setLesson(null);setPlaying(false);setIssues([{path:'file',message:'Unable to read file'}])}}}/></label>
 <label style={{display:'block'}}>Lesson JSON<textarea aria-label="Lesson JSON" value={json} onChange={e=>edit(e.target.value)} rows={16} style={{display:'block',width:'100%',fontFamily:'monospace'}}/></label>
 <button onClick={()=>edit(example)}>Load example</button> <button className="primary" onClick={validate}>Validate lesson</button>
 {issues.length>0&&<ul role="alert">{issues.map((i,n)=><li key={n}>{i.path||'JSON'}: {i.message}</li>)}</ul>}
 {lesson&&<section><h2>{lesson.title}</h2><p>{lesson.book} · Unit {lesson.unit?.number} · {lesson.words.length} words · {lesson.sentencePractice?.length||0} sentences</p><ol>{lesson.defaultActivities?.map(a=><li key={a}>{activityOptions.find(o=>o[0]===a)?.[2]||a}</li>)}</ol><button className="primary" onClick={()=>setPlaying(p=>!p)}>{playing?'Close preview':'Play lesson preview'}</button>
 {playing&&<Practice key={lesson.id} preview unitId={lesson.id} vocabulary={lesson.words} readings={lesson.readings} sentencePractice={lesson.sentencePractice} videos={lesson.videos} age={lesson.defaultAge} activities={lesson.defaultActivities} exerciseSettings={lesson.exerciseSettings}/>}</section>}
 </section>
}
