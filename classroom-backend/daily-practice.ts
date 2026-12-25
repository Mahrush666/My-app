import {vocabularyWords,dailyVocabularyActivities} from '../lib/lesson-tags';
import {isCvcLesson} from '../lib/cvc-practice';
import {countsForHomework} from '../lib/teacher-homework';
import {archivedAssignments} from './assignment-overview';
import {isListeningSentenceLesson} from '../lib/sentence-lesson';
import type {D1Database} from '@cloudflare/workers-types';
import {lessons as builtins} from '../github-pages/lessons';
import {publishedSettings} from './lesson-settings';
import {yesNoQuestion} from '../lib/action-questions';
import {wordAudioChoices} from '../lib/word-audio-choices';
import {shuffle} from '../lib/random';
import {dailyDay,dailyWord,dailyTaskPresentation,type DailyTask} from '../lib/daily-practice';
import {isSentenceLesson} from '../lib/sentence-lesson';
import {studentHomeworkProgress,homeworkItems} from '../lib/student-homework-progress';
import {homeworkRewardStatement} from './rewards';
import {preReaderAge} from '../lib/homework-order';
import {spellingGaps,spellingOrder} from '../lib/spelling-steps';
const spellingCredits=['spell:step1','spell:step2','spell:step3','spell:step4','spell'];
type Child={id:string;group_id:string};
type SavedRun={id:string;tasks:string;finished_at:number;created_at:number};
export async function dailyEnabled(db:D1Database,group:string){return Number((await db.prepare('SELECT enabled FROM daily_practice_groups WHERE group_id=?').bind(group).first<{enabled:number}>())?.enabled)===1}
export function dailyPracticeSetting(db:D1Database,groupId:string,enabled:boolean){
 return db.prepare('INSERT INTO daily_practice_groups(group_id,enabled) VALUES(?,?) ON CONFLICT(group_id) DO UPDATE SET enabled=excluded.enabled').bind(groupId,Number(enabled));
}
export async function dailyPractice(db:D1Database,child:Child,now:number,lessons=builtins){
 const day=dailyDay(now);
 const vocabularySettings=await publishedSettings(db,lessons);
 const eligibleTask=(task:DailyTask)=>{const lesson=lessons.find(l=>l.id===task.unitId);return Boolean(lesson&&dailyVocabularyActivities.includes(task.activity)&&vocabularyWords(lesson,vocabularySettings[lesson.id]).some(w=>w.id===task.wordId))};
 const findRun=()=>db.prepare('SELECT * FROM daily_runs WHERE child_id=? AND group_id=? AND day=?').bind(child.id,child.group_id,day).first<SavedRun>();
 const [enabled,archived,savedRun]=await Promise.all([dailyEnabled(db,child.group_id),archivedAssignments(db),findRun()]);
 if(!enabled)return {enabled:false,day};
 let run=savedRun;
 if(run){
 const current=await db.prepare('SELECT id,updated_at FROM assignments WHERE group_id=?').bind(child.group_id).all<{id:string;updated_at:number}>();
 const stale=(JSON.parse(run.tasks) as DailyTask[]).some(t=>{const a=current.results.find(a=>a.id===t.assignmentId&&!archived.has(a.id));return !eligibleTask(t)||!a||(t.assignmentVersion!==undefined?Number(t.assignmentVersion)!==Number(a.updated_at):Number(run!.created_at)<Number(a.updated_at))});
 if(stale){await db.batch([db.prepare('DELETE FROM daily_answers WHERE run_id=?').bind(run.id),db.prepare('DELETE FROM daily_runs WHERE id=?').bind(run.id)]);run=null;}
 }
 if(!run){
 const [assignments,reviews,missed,settings,past,saved,completions]=await Promise.all([
  db.prepare('SELECT * FROM assignments WHERE group_id=? ORDER BY updated_at DESC,id').bind(child.group_id).all<{id:string;unit_id:string;activities:string;word_ids:string;updated_at:number}>(),
  db.prepare('SELECT word_id,due FROM reviews WHERE child_id=?').bind(child.id).all<{word_id:string;due:number}>(),
  db.prepare('SELECT word_id FROM attempts WHERE child_id=? AND correct=0 ORDER BY created_at DESC LIMIT 100').bind(child.id).all<{word_id:string}>(),
  publishedSettings(db,lessons),
  db.prepare('SELECT r.tasks,a.task_id FROM daily_answers a JOIN daily_runs r ON r.id=a.run_id WHERE r.child_id=? AND a.correct=0 ORDER BY a.created_at DESC LIMIT 100').bind(child.id).all<{tasks:string;task_id:string}>(),
  db.prepare('SELECT assignment_id,activity,word_id,correct,created_at FROM attempts WHERE child_id=? AND correct=1 AND assignment_id IN (SELECT id FROM assignments WHERE group_id=?)').bind(child.id,child.group_id).all<{assignment_id:string;activity:string;word_id:string;correct:number;created_at:number}>(),
  db.prepare('SELECT assignment_id,activity FROM completions WHERE child_id=?').bind(child.id).all<{assignment_id:string;activity:string}>(),
 ]);
 for(const row of past.results){const task=(JSON.parse(row.tasks) as DailyTask[]).find(t=>t.id===row.task_id);if(task)missed.results.push({word_id:task.wordId})}
 const pools:DailyTask[][]=[],seen=new Set<string>();
 for(const a of assignments.results){if(archived.has(a.id)||seen.has(a.unit_id))continue;seen.add(a.unit_id);const lesson=lessons.find(l=>l.id===a.unit_id);if(!lesson)continue;
 const ids=JSON.parse(a.word_ids) as string[],activities=JSON.parse(a.activities) as string[],words=vocabularyWords(lesson,settings[lesson.id]).filter(w=>ids.includes(w.id!)),pool:DailyTask[]=[];
 const young=preReaderAge(settings[lesson.id]?.age||lesson.defaultAge);
 const answered=new Set(saved.results.filter(t=>t.assignment_id===a.id&&Number(t.correct)===1&&Number(t.created_at)>=Number(a.updated_at)).map(t=>(t.activity.startsWith('reactor:')?'reactor':t.activity)+':'+t.word_id));
 const complete=new Set(completions.results.filter(c=>c.assignment_id===a.id).map(c=>c.activity));
 for(const activity of activities){
 if(!dailyVocabularyActivities.includes(activity))continue;
 if(activity==='spell'){
  for(const word of words){
   const parts=lesson.id.startsWith('play1-')&&word.spellingParts?[...word.spellingParts]:undefined;
   const order=spellingOrder(word.en,parts);
   if(!order.length)continue;
   const wordId=word.id!;
   // Freeze one step per word for the day. Both homework and earlier daily answers count.
   const next=spellingCredits.findIndex(credit=>!answered.has(credit+':'+wordId));
   const stage=isCvcLesson(lesson.id)||complete.has(activity)||next<0?4:next;
   const creditActivity=spellingCredits[stage];
   const prompt=stage===0?'Look and build the word. 看词拼写':stage===4?'Listen and spell the word. 听音拼写':parts?'Fill in the missing syllables. 补全音节':'Fill in the missing letters. 补全单词';
   pool.push({id:a.id+':'+creditActivity+':'+wordId,assignmentId:a.id,assignmentVersion:Number(a.updated_at),
    unitId:lesson.id,activity,creditActivity,wordId,kind:'letters',prompt,image:word.picture,
    listen:word.en,recording:word.recording,expected:word.en,spelling:{stage,gaps:spellingGaps(word.en,stage,order,Boolean(parts)),...(parts?{parts}:{})}});
  }
  continue;
 }
 if(young&&!['picture-listen','sound-picture','yes-no','reactor','story-quiz','dungeon'].includes(activity))continue;
 if(activity==='yes-no')for(const w of words){const truth=Math.random()>=.5;pool.push({id:a.id+':yes-no:'+w.id,assignmentId:a.id,assignmentVersion:Number(a.updated_at),creditActivity:activity,unitId:lesson.id,activity,wordId:w.id!,kind:'audio-options',prompt:'Listen and answer. 听一听，选答案。',image:w.picture,listen:yesNoQuestion(w,truth,words),expected:truth?'Yes':'No',options:[{id:'yes',text:'Yes'},{id:'no',text:'No'}]})}
 if(activity==='story-quiz')for(const q of lesson.readingStory?.questions||[]){
  if(q.readingNote||(young&&!q.listenOnly))continue;
  const volcano=q.mission?.kind==='volcano'?q.mission:undefined;
  const listening=Boolean(q.listenOnly||volcano);
  const pictures=q.optionImages||volcano?.choices;
  const scene=lesson.readingStory!.scenes.find(s=>s.id===q.scene);
  pool.push({
   id:a.id+':'+q.id,assignmentId:a.id,assignmentVersion:Number(a.updated_at),unitId:lesson.id,
   activity,wordId:q.id,kind:pictures?'pictures':listening?'audio-options':'written',
   prompt:listening?'Listen and choose. 听一听，选一选。':q.text,
   listen:listening?q.text:undefined,recording:lesson.readingStory?.recordings?.[q.text],
   image:q.listenOnly?q.picture:q.picture||volcano?.object||scene?.image,
   expected:q.options[q.answer],
   options:shuffle(q.options.map((text,i)=>({id:String(i),text,image:pictures?.[i],recording:lesson.readingStory?.recordings?.[text]}))),
  });
 }
 if(activity==='sentence-build'&&isListeningSentenceLesson(lesson.id)){for(const s of lesson.sentencePractice||[])pool.push({id:a.id+':sentence-build:'+s.id,assignmentId:a.id,assignmentVersion:Number(a.updated_at),creditActivity:activity,unitId:lesson.id,activity,wordId:s.id,kind:'sentence',prompt:'Listen and build the sentence.',listen:s.text,expected:s.text});continue;}
 if(!['word-choice','sound-picture','picture-listen','word-sound','sound-word','sentence-build','reactor','dungeon'].includes(activity))continue;
 for(const w of words){const alternatives=words.filter(x=>x.id!==w.id&&(!isSentenceLesson(lesson.id)||x.category===w.category));
 const matching=alternatives.filter(x=>x.pictureListening?.question===w.pictureListening?.question);
 const choicePool=activity==='picture-listen'&&w.pictureListening&&matching.length>=3?matching:alternatives;
 const others=shuffle(choicePool).slice(0,3),options=(activity==='word-sound'||activity==='sound-word'?wordAudioChoices(w,words):shuffle([w,...others])).map(dailyWord);if(options.length<4)continue;
 let kind:DailyTask['kind']='written',listen:string|undefined,prompt=w.zh||'Choose the correct answer.',image=w.picture;
 if(activity==='sentence-build'){kind='sentence';listen=w.en;prompt='Build the sentence.'}
 else if(activity==='sound-picture'||activity==='dungeon'&&options.every(o=>o.image)||activity==='reactor'&&(young||lesson.id.startsWith('play2-u4-lesson3'))){kind='pictures';listen=w.en;image=undefined;prompt='Listen and choose a picture.'}
 else if(activity==='picture-listen'||activity==='word-sound'){kind='audio-options';prompt=activity==='word-sound'?w.en:'Choose the sound.'}
 else if(activity==='sound-word'||activity==='dungeon'){listen=w.en;image=undefined;prompt='Listen and choose.'}
 const expected=activity==='picture-listen'&&w.pictureListening?w.pictureListening.answer:w.en;
 if(activity==='picture-listen'&&w.pictureListening){listen=w.pictureListening.question;prompt='Listen and choose the answer.';image=w.pictureListening.image||w.picture;for(const option of options){const source=words.find(x=>x.id===option.id);option.text=source?.pictureListening?.answer||option.text}}
 pool.push({id:a.id+':'+activity+':'+w.id,assignmentId:a.id,assignmentVersion:Number(a.updated_at),creditActivity:activity,unitId:lesson.id,activity,wordId:w.id!,kind,prompt,image,listen,recording:listen===w.en?w.recording:undefined,expected,options});
 }}
 const unfinished=pool.filter(t=>!complete.has(t.activity)&&!answered.has((t.creditActivity||t.activity)+':'+t.wordId));
 if(pool.length)pools.push(unfinished.length?unfinished:pool);if(pools.length===2)break;
 }
 if(!pools.length)return {enabled:true,day,message:'No review questions yet. Your teacher can assign a lesson with answer exercises. 暂无每日练习题，请等待老师布置。'};
 const score=(t:DailyTask)=>(missed.results.some(r=>r.word_id===t.wordId)?10:0)+(reviews.results.some(r=>r.word_id===t.wordId&&Number(r.due)<=now)?6:0);
 const selected:DailyTask[]=[],used=new Set<string>();
 const perLesson=Math.floor(12/pools.length);
 for(const pool of pools){
  const ranked=shuffle(pool).sort((a,b)=>score(b)-score(a));
  // Keep an eligible spelling step in the mix when other exercises share the same words.
  const spelling=ranked.filter(t=>t.spelling).sort((a,b)=>a.spelling!.stage-b.spelling!.stage);
  let count=0;
  for(const task of [...spelling.slice(0,1),...ranked]){
   if(used.has(task.wordId))continue;
   selected.push(task);
   used.add(task.wordId);
   if(++count>=perLesson)break;
  }
 }
 const remaining=shuffle(pools.flat()).sort((a,b)=>score(b)-score(a));for(const t of remaining){if(selected.length>=12)break;if(selected.some(s=>s.id===t.id))continue;selected.push(t);if(selected.length===12)break}
 const originals=selected.slice();while(selected.length<12)selected.push({...originals[selected.length%originals.length],id:originals[selected.length%originals.length].id+':repeat'+selected.length});
 const tasks=shuffle(selected.slice(0,12)).map(task=>dailyTaskPresentation(task));const id=crypto.randomUUID();await db.prepare('INSERT OR IGNORE INTO daily_runs VALUES(?,?,?,?,?,?,0)').bind(id,child.id,child.group_id,day,JSON.stringify(tasks),now).run();
 run=await findRun();
 }
 const answers=await db.prepare('SELECT DISTINCT task_id FROM daily_answers WHERE run_id=? AND correct=1').bind(run!.id).all<{task_id:string}>();return {enabled:true,day,id:run!.id,tasks:(JSON.parse(run!.tasks) as DailyTask[]).map(task=>{
  const story=lessons.find(l=>l.id===task.unitId)?.readingStory,recordings=story?.recordings;
  if(!recordings)return dailyTaskPresentation(task);
  const current=task.activity==='story-quiz'?story.questions.find(q=>q.id===task.wordId&&!q.mission&&!q.readingNote):undefined;
  // Refresh presentation only when the saved answers still match the current question.
  const question=current&&current.options[current.answer]===task.expected&&task.options?.every(o=>current.options.includes(o.text))?current:undefined;
  const listen=question?.listenOnly?question.text:task.listen;
  return dailyTaskPresentation({...task,listen,
   image:question?(question.listenOnly?question.picture:question.picture||story.scenes.find(s=>s.id===question.scene)?.image):task.image,
   recording:recordings[listen||question?.text||'']||task.recording,
   options:task.options?.map(option=>({...option,image:question?.optionImages?.[question.options.indexOf(option.text)]||option.image,recording:recordings[option.text]||option.recording}))});
 }),done:answers.results.map(a=>a.task_id),finished:Number(run!.finished_at)>0};
}
export async function answerDaily(db:D1Database,child:Child,now:number,data:{runId?:unknown;taskId?:unknown;answer?:unknown;eventId?:unknown},lessons=builtins){
 const [enabled,run,archived]=await Promise.all([
  dailyEnabled(db,child.group_id),
  db.prepare('SELECT * FROM daily_runs WHERE id=? AND child_id=? AND group_id=? AND day=?').bind(String(data.runId),child.id,child.group_id,dailyDay(now)).first<SavedRun>(),
  archivedAssignments(db),
 ]);
 if(!enabled)throw Error('Daily practice is turned off for this class.');
 if(!run)throw Error('Reopen today’s adventure to continue.');const tasks=JSON.parse(run.tasks) as DailyTask[],task=tasks.find(t=>t.id===data.taskId);if(!task||typeof data.answer!=='string'||data.answer.length>1000||typeof data.eventId!=='string'||! /^[a-zA-Z0-9-]{16,80}$/.test(data.eventId))throw Error('Choose a valid daily answer.');
 if(archived.has(task.assignmentId))throw Error('This homework is archived. Open a new daily practice.');
 const assignment=await db.prepare('SELECT * FROM assignments WHERE id=? AND group_id=?').bind(task.assignmentId,child.group_id).first<{id:string;unit_id:string;activities:string;word_ids:string;updated_at:number;title:string}>();
 const valid=assignment&&assignment.unit_id===task.unitId&&(task.assignmentVersion!==undefined?Number(task.assignmentVersion)===Number(assignment.updated_at):Number(run.created_at)>=Number(assignment.updated_at))&&(JSON.parse(assignment.activities) as string[]).includes(task.activity);
 if(!valid)throw Error('Your teacher updated this homework. Reopen Daily Practice for fresh questions.');
 const correct=data.answer.trim()===task.expected;
 if(!run.finished_at){const statements=[db.prepare('INSERT OR IGNORE INTO daily_answers VALUES(?,?,?,?,?,?)').bind(data.eventId,run.id,task.id,Number(correct),now,data.answer)];
 const credit=task.creditActivity||task.activity,lesson=lessons.find(l=>l.id===assignment!.unit_id);
 if(homeworkItems(assignment!,lesson,task.activity).includes(credit+':'+task.wordId))statements.push(db.prepare('INSERT OR IGNORE INTO attempts VALUES(?,?,?,?,?,?,?)').bind('daily-'+data.eventId,child.id,assignment!.id,credit,task.wordId,Number(correct),Math.max(now,Number(assignment!.updated_at))));
 const word=lessons.find(l=>l.id===task.unitId)?.words.find(w=>w.id===task.wordId);
 if(word&&!/^spell:step[1-4]$/.test(credit))statements.push(db.prepare(`INSERT INTO reviews(child_id,word_id,step,due) SELECT ?,?,?,? WHERE changes()=1 ON CONFLICT(child_id,word_id) DO UPDATE SET step=CASE WHEN ?=0 THEN 0 WHEN reviews.due>? THEN reviews.step ELSE MIN(reviews.step+1,4) END,due=CASE WHEN ?=0 THEN ? WHEN reviews.due>? THEN reviews.due ELSE ?+CASE MIN(reviews.step+1,4) WHEN 1 THEN 86400000 WHEN 2 THEN 259200000 WHEN 3 THEN 604800000 ELSE 1209600000 END END`).bind(child.id,word.id,correct?1:0,now+(correct?86400000:600000),Number(correct),now,Number(correct),now+600000,now,now));
 statements.push(db.prepare('UPDATE daily_runs SET finished_at=? WHERE id=? AND finished_at=0 AND (SELECT COUNT(DISTINCT task_id) FROM daily_answers WHERE run_id=? AND correct=1)>=?').bind(now,run.id,run.id,tasks.length));
 statements.push(db.prepare(`INSERT OR IGNORE INTO reward_events(id,child_id,source,kind,label,xp,created_at,revoked) SELECT ?,?,?,?,?,?,?,0 WHERE EXISTS(SELECT 1 FROM daily_runs WHERE id=? AND finished_at>0)`).bind(crypto.randomUUID(),child.id,'daily:'+dailyDay(now),'daily','Daily adventure finished',10,now,run.id));await db.batch(statements);}
 const attempts=await db.prepare('SELECT assignment_id,activity,word_id,correct,created_at FROM attempts WHERE child_id=? AND assignment_id=?').bind(child.id,assignment!.id).all<any>();
 const progress=studentHomeworkProgress([assignment!],lessons,attempts.results,[])[assignment!.id];
 const completed=progress.exercises.filter(e=>e.total>0&&e.done===e.total).map(e=>db.prepare('INSERT OR IGNORE INTO completions(child_id,assignment_id,activity,completed_at) VALUES(?,?,?,?)').bind(child.id,assignment!.id,e.activity,now));
 const statements=[...completed,...homeworkRewardStatement(db,child.id,assignment!)];
 if(statements.length)await db.batch(statements);
 const updated=await dailyPractice(db,child,now,lessons);
 return {...updated,correct};
}
export async function dailyReport(db:D1Database,group:string,now:number){
 const children=await db.prepare('SELECT id,name FROM children WHERE group_id=? AND approved=1 ORDER BY name').bind(group).all<{id:string;name:string}>();const rows=[];
 for(const child of children.results.filter(countsForHomework)){const run=await db.prepare('SELECT id,tasks,finished_at FROM daily_runs WHERE child_id=? AND group_id=? AND day=?').bind(child.id,group,dailyDay(now)).first<{id:string;tasks:string;finished_at:number;created_at:number}>();const tasks=run?JSON.parse(run.tasks) as DailyTask[]:[],answers=run?(await db.prepare('SELECT task_id,correct,answer FROM daily_answers WHERE run_id=? ORDER BY created_at').bind(run.id).all<{task_id:string;correct:number;answer:string}>()).results:[];rows.push({name:child.name,total:tasks.length||12,done:new Set(answers.filter(a=>Number(a.correct)===1).map(a=>a.task_id)).size,finished:Boolean(run?.finished_at),mistakes:tasks.filter(t=>answers.some(a=>a.task_id===t.id&&!Number(a.correct))).map(t=>({activity:t.activity,prompt:t.prompt,expected:t.expected,answers:answers.filter(a=>a.task_id===t.id&&!Number(a.correct)).map(a=>a.answer)}))})}
 return {day:dailyDay(now),enabled:await dailyEnabled(db,group),students:rows};
}
