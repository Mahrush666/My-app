import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {localDatabase} from '../supabase/classroom/test-adapter.mjs';import {handle} from '../dist-classroom/worker.mjs';
import {build} from 'esbuild';import {mkdtemp} from 'node:fs/promises';import {tmpdir} from 'node:os';import {pathToFileURL} from 'node:url';
const temp=await mkdtemp(tmpdir()+'/wordquest-food-');
await build({stdin:{contents:"export {act3Unit8Lesson1,act3Unit8Lesson2} from './github-pages/act3-u8';export {checkStoryAnswer} from './lib/illustrated-reading';export {supportsActivity} from './lib/activity-availability';export {speechMatches} from './lib/local-speech';",resolveDir:process.cwd()},bundle:true,platform:'node',format:'esm',outfile:temp+'/catalog.mjs'});
const {act3Unit8Lesson1,act3Unit8Lesson2,checkStoryAnswer,supportsActivity,speechMatches}=await import(pathToFileURL(temp+'/catalog.mjs'));
test('Restaurant lessons: vocabulary, food grammar, original dialogues and all local media',()=>{
 assert.equal(act3Unit8Lesson1.words.length,5);assert.equal(act3Unit8Lesson2.words.length,11);
 assert.equal(act3Unit8Lesson2.readingStory.questions.length,27);
 assert.equal(act3Unit8Lesson2.readingStory.rounds.flatMap(r=>r.questionIds).length,27);
 for(const l of [act3Unit8Lesson1,act3Unit8Lesson2]){
  for(const a of l.defaultActivities)assert(supportsActivity(a,l));
  assert(!supportsActivity('spell',l));
  for(const w of l.words)for(const path of [w.picture,w.recording,w.sentenceRecording])assert(fs.statSync('public/'+path).size>1000,path);
  for(const s of l.readingStory.scenes){assert(fs.existsSync('public/'+s.image));for(const line of s.full)assert(fs.existsSync('public/'+l.readingStory.recordings[line]),line)}
  for(const q of l.readingStory.questions){assert(checkStoryAnswer(l.readingStory,'story-quiz',q.id,String(q.answer)));assert.equal(checkStoryAnswer(l.readingStory,'story-quiz',q.id,String((q.answer+1)%q.options.length)),false);assert.equal(checkStoryAnswer(l.readingStory,'story-quiz',q.id,'-1'),null)}
 }
 assert.equal(act3Unit8Lesson2.readingStory.questions.find(q=>q.id.endsWith('sort-noodles')).answer,0);
 assert.equal(act3Unit8Lesson2.readingStory.questions.find(q=>q.id.endsWith('sort-rice')).answer,1);
 assert.equal(speechMatches('I like banana.','I like bananas.'),false);assert.equal(speechMatches('I like rices.','I like rice.'),false);assert(speechMatches('I like bananas','I like bananas.'));
});
test('Restaurant homework: server grades choices, all 27 questions plus 11 spoken sentences; daily practice preserves media',async()=>{
 const DB=await localDatabase(),origin='https://mahrush666.github.io';
 async function api(path,data,token,status=200){const r=await handle(new Request('https://classroom.test'+path,{method:data===undefined?'GET':'POST',headers:{Origin:origin,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:data===undefined?undefined:JSON.stringify(data)}),{DB,ALLOWED_ORIGINS:origin,TEACHER_PASSWORD:'sample-password'});const d=await r.json();assert.equal(r.status,status,JSON.stringify(d));return d}
 try{
 const teacher=(await api('/teacher-login',{password:'sample-password'})).token;
 const group=(await api('/groups',{name:'Food grammar test'},teacher)).id;
 const child=(await api('/teacher-students',{groupId:group,names:['Sample diner']},teacher)).students[0].id;
 const access=(await api('/student-link',{childId:child},teacher)).access,student=(await api('/student-login',{access})).token;
 const assignment=(await api('/assignments',{groupId:group,unitId:'act3-u8-lesson2',activities:['story-quiz','sentence-speak'],dailyPractice:true},teacher)).id;
 let hw=await api('/homework?child='+child,undefined,student);assert.equal(hw.homeworkProgress[assignment].total,38);
 const run=await api('/daily-practice',{childId:child},student);assert.equal(run.tasks.length,12);
 for(const t of run.tasks){const q=act3Unit8Lesson2.readingStory.questions.find(q=>q.id===t.wordId);assert(q);assert.equal(t.expected,q.options[q.answer]);if(q.picture)assert.equal(t.image,q.picture);if(q.listenOnly){assert(t.recording.startsWith('lesson-audio/act3-u8/'));assert(t.options.every(o=>o.recording))}}
 const q=act3Unit8Lesson2.readingStory.questions[0];
 await api('/progress',{childId:child,assignmentId:assignment,activity:'story-quiz',wordId:q.id,answer:String(1-q.answer),correct:true,eventId:crypto.randomUUID()},student);
 assert.equal((await api('/homework?child='+child,undefined,student)).homeworkProgress[assignment].done,0);
 for(const q of act3Unit8Lesson2.readingStory.questions)await api('/progress',{childId:child,assignmentId:assignment,activity:'story-quiz',wordId:q.id,answer:String(q.answer),correct:true,eventId:crypto.randomUUID()},student);
 assert.equal((await api('/homework?child='+child,undefined,student)).homeworkProgress[assignment].done,27);
 for(const s of act3Unit8Lesson2.sentencePractice)await api('/progress',{childId:child,assignmentId:assignment,activity:'sentence-speak',wordId:s.id,answer:s.text,correct:true,eventId:crypto.randomUUID()},student);
 assert.equal((await api('/homework?child='+child,undefined,student)).homeworkProgress[assignment].percent,100);
 const first=(await api('/assignments',{groupId:group,unitId:'act3-u8-lesson1',activities:['story-quiz','sentence-speak']},teacher)).id;
 assert.equal((await api('/homework?child='+child,undefined,student)).homeworkProgress[first].total,10);
 }finally{await DB.sqlite.close()}
});
