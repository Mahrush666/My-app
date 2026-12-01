import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {build} from 'esbuild';import {mkdtemp} from 'node:fs/promises';import {tmpdir} from 'node:os';import {pathToFileURL} from 'node:url';
import {localDatabase} from '../supabase/classroom/test-adapter.mjs';import {handle} from '../dist-classroom/worker.mjs';
const temp=await mkdtemp(tmpdir()+'/wordquest-family-');await build({stdin:{contents:"export {play2Unit5Lesson1,play2Unit5Lesson2} from './github-pages/play2-u5';export {checkStoryAnswer} from './lib/illustrated-reading';export {supportsActivity} from './lib/activity-availability';",resolveDir:process.cwd()},bundle:true,platform:'node',format:'esm',outfile:temp+'/catalog.mjs'});const {play2Unit5Lesson1:l1,play2Unit5Lesson2:l2,checkStoryAnswer,supportsActivity}=await import(pathToFileURL(temp+'/catalog.mjs'));
test('Play 2 family and jobs content, correct a/an, safe questions and local Jenny recordings',()=>{
 assert.equal(l1.words.find(w=>w.en==='uncle').sentence,"My uncle is my dad's brother.");
 assert.equal(l1.words.find(w=>w.en==='cousin').sentence,"My cousin is my uncle's son.");
 assert(l1.sentencePractice.every(s=>!s.text.startsWith('This is my')));
 assert(l2.sentencePractice.every(s=>!s.text.startsWith('This is my')));
 for(const w of l1.words){const svg=fs.readFileSync('public/'+w.picture,'utf8');const m=svg.match(/<svg[^>]*width="(\d+)" height="(\d+)"/);assert(Number(m[2])>Number(m[1])*1.6,'Relationship cards must be tall, not landscape');}
 assert.equal(l1.words.length,9);assert.equal(l2.words.length,8);assert.equal(l1.readingStory.questions.length,14);assert.equal(l2.readingStory.questions.length,24);assert.equal(l1.sentencePractice.length,9);assert.equal(l2.sentencePractice.length,12);
 for(const l of [l1,l2]){
  assert.equal(l.book,'Play 2');assert.equal(l.unit.number,5);for(const a of l.defaultActivities)assert(supportsActivity(a,l));
  for(const w of l.words)for(const p of [w.picture,w.recording,w.sentenceRecording])assert(fs.statSync('public/'+p).size>1000,p);
  for(const s of l.readingStory.scenes){assert(fs.existsSync('public/'+s.image));for(const t of s.full)assert(fs.existsSync('public/'+l.readingStory.recordings[t]),t)}
  for(const s of l.sentencePractice)for(const p of [s.recording,s.promptRecording,s.picture])assert(fs.existsSync('public/'+p),p);
  for(const q of l.readingStory.questions){assert.equal(new Set(q.options).size,q.options.length);assert(checkStoryAnswer(l.readingStory,'story-quiz',q.id,String(q.answer)));assert.equal(checkStoryAnswer(l.readingStory,'story-quiz',q.id,String((q.answer+1)%q.options.length)),false);assert.equal(checkStoryAnswer(l.readingStory,'story-quiz',q.id,'-1'),null)}
  const ids=l.readingStory.rounds.flatMap(r=>r.questionIds);assert.equal(new Set(ids).size,l.readingStory.questions.length);
 }
 for(const job of ['actor','artist']){const q=l2.readingStory.questions.find(q=>q.id==='play2-u5-l2-article-'+job);assert.equal(q.options[q.answer],'an')}
 for(const q of l2.readingStory.questions.filter(q=>q.id.startsWith('play2-u5-l2-article-')&&!['actor','artist'].some(j=>q.id.endsWith(j))))assert.equal(q.options[q.answer],'a');
 const tree=fs.readFileSync('public/lessons/play2-u5/relationships-v2/family-tree.svg','utf8');for(const name of ['Rose','Tom','Lily','Dan','Eva','Leo','Ben','Ann','Sam','Mia'])assert(tree.includes('>'+name+'<'));
 assert.equal((tree.match(/<image /g)||[]).length,10);assert(!/https?:\/\/(?!www\.w3\.org)/.test(tree),'Tree contains no external image dependencies');
});
test('Play 2 Unit 5 homework totals and server grading; daily review uses the right illustration and audio',async()=>{
 const DB=await localDatabase(),origin='https://mahrush666.github.io';async function api(path,data,token,status=200){const r=await handle(new Request('https://classroom.test'+path,{method:data===undefined?'GET':'POST',headers:{Origin:origin,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:data===undefined?undefined:JSON.stringify(data)}),{DB,ALLOWED_ORIGINS:origin,TEACHER_PASSWORD:'sample-password'});const d=await r.json();assert.equal(r.status,status,JSON.stringify(d));return d}
 try{const teacher=(await api('/teacher-login',{password:'sample-password'})).token;
 for(const l of [l1,l2]){
 const group=(await api('/groups',{name:l.lessonTitle},teacher)).id,child=(await api('/teacher-students',{groupId:group,names:['Sample learner']},teacher)).students[0].id;const access=(await api('/student-link',{childId:child},teacher)).access,student=(await api('/student-login',{access})).token;
 const assignment=(await api('/assignments',{groupId:group,unitId:l.id,activities:['story-quiz','sentence-speak'],dailyPractice:true},teacher)).id;
 let hw=await api('/homework?child='+child,undefined,student);assert.equal(hw.homeworkProgress[assignment].total,l===l1?23:36);
 const run=await api('/daily-practice',{childId:child},student);assert.equal(run.tasks.length,12);
 for(const t of run.tasks){const q=l.readingStory.questions.find(q=>q.id===t.wordId);assert(q);assert.equal(t.expected,q.options[q.answer]);if(q.picture)assert.equal(t.image,q.picture);if(q.listenOnly)assert(t.recording.startsWith('lesson-audio/play2-u5/'));assert(t.options.every(o=>o.recording));}
 if(l===l1){
 const selected=run.tasks.find(t=>t.listen?.startsWith('My '));assert(selected);
 await api('/daily-practice-answer',{childId:child,runId:run.id,taskId:selected.id,answer:selected.expected,eventId:crypto.randomUUID()},student);
 const legacy=run.tasks.map(t=>t.id===selected.id?{...t,listen:'This is my '+t.expected+'.',recording:'old-recording.mp3',options:t.options.map(o=>({...o,image:'old-landscape.svg'}))}:t);
 await DB.prepare('UPDATE daily_runs SET tasks=? WHERE id=?').bind(JSON.stringify(legacy),run.id).run();
 const resumed=await api('/daily-practice',{childId:child},student),updated=resumed.tasks.find(t=>t.id===selected.id),current=l.readingStory.questions.find(q=>q.id===selected.wordId);
 assert.equal(resumed.id,run.id);assert(resumed.done.includes(selected.id));assert.equal(updated.listen,current.text);assert.equal(updated.recording,l.readingStory.recordings[current.text]);assert(updated.options.every(o=>o.image.includes('relationships-v2/')));
 }
 const q=l.readingStory.questions[0];await api('/progress' ,{childId:child,assignmentId:assignment,activity:'story-quiz',wordId:q.id,answer:String((q.answer+1)%q.options.length),correct:true,eventId:crypto.randomUUID()},student);assert.equal((await api('/homework?child='+child,undefined,student)).homeworkProgress[assignment].done,l===l1?1:0);
 for(const q of l.readingStory.questions)await api('/progress',{childId:child,assignmentId:assignment,activity:'story-quiz',wordId:q.id,answer:String(q.answer),correct:true,eventId:crypto.randomUUID()},student);
 for(const s of l.sentencePractice)await api('/progress',{childId:child,assignmentId:assignment,activity:'sentence-speak',wordId:s.id,answer:s.text,correct:true,eventId:crypto.randomUUID()},student);
 hw=await api('/homework?child='+child,undefined,student);assert.equal(hw.homeworkProgress[assignment].percent,100);
 }
 }finally{await DB.sqlite.close()}
});
