import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {localDatabase} from '../supabase/classroom/test-adapter.mjs';import {handle} from '../dist-classroom/worker.mjs';
import {build} from 'esbuild';import {mkdtemp} from 'node:fs/promises';import {tmpdir} from 'node:os';import {pathToFileURL} from 'node:url';
const temp=await mkdtemp(tmpdir()+'/wordquest-food-');
await build({stdin:{contents:"export {act3Unit8Lesson21} from './github-pages/act3-u8-ordering';export {checkStoryAnswer} from './lib/illustrated-reading';export {supportsActivity} from './lib/activity-availability';export {speechMatches} from './lib/local-speech';",resolveDir:process.cwd()},bundle:true,platform:'node',format:'esm',outfile:temp+'/catalog.mjs'});
const {act3Unit8Lesson21,checkStoryAnswer,supportsActivity,speechMatches}=await import(pathToFileURL(temp+'/catalog.mjs'));
test('Ordering lesson has complete media, grammar reading, two-choice questions and hidden speaking answers',()=>{
 const l=act3Unit8Lesson21,story=l.readingStory;
 assert.equal(l.words.length,8);assert.equal(story.questions.length,17);assert.equal(l.sentencePractice.length,8);
 assert.equal(new Set(story.rounds.flatMap(r=>r.questionIds)).size,17);
 for(const a of l.defaultActivities)assert(supportsActivity(a,l));
 for(const q of story.questions){assert.equal(q.options.length,q.readingNote?1:2);assert(checkStoryAnswer(story,'story-quiz',q.id,String(q.answer)));assert.equal(checkStoryAnswer(story,'story-quiz',q.id,String(1-q.answer)),q.readingNote?null:false);if(!q.readingNote)for(const t of [q.text,q.explanation,...q.options])assert(story.recordings[t],t)}
 for(const s of l.sentencePractice){assert(s.hideWritten);assert(s.text.startsWith('Can I have '));assert(speechMatches(s.text,s.text));assert(!speechMatches(s.text.replace('a hamburger','some hamburgers').replace('some rice','a rice'),s.text)||!s.text.includes('hamburger')&&!s.text.includes('rice'))}
 const media=new Set();function walk(v){if(typeof v==='string'&&/^(lessons|lesson-audio)\//.test(v))media.add(v);else if(v&&typeof v==='object')Object.values(v).forEach(walk)}walk(l);for(const p of media)assert(fs.statSync('public/'+p).size>1000,p);
 for(const w of l.words)assert(w.recording.includes('jenny-'));
 const note=story.questions.find(q=>q.readingNote);assert(note);assert.equal(note.readingNote.sections.length,5);assert(note.readingNote.sections.every(s=>s.en&&s.zh));assert(note.readingNote.sections.some(s=>s.en.includes('some bananas')));
});
test('Ordering homework grades a/some, two-choice sentences and spoken requests',async()=>{
 const DB=await localDatabase(),origin='https://mahrush666.github.io';
 async function api(path,data,token,status=200){const r=await handle(new Request('https://classroom.test'+path,{method:data===undefined?'GET':'POST',headers:{Origin:origin,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:data===undefined?undefined:JSON.stringify(data)}),{DB,ALLOWED_ORIGINS:origin,TEACHER_PASSWORD:'sample-password'});const d=await r.json();assert.equal(r.status,status,JSON.stringify(d));return d}
 try{
 const teacher=(await api('/teacher-login',{password:'sample-password'})).token;
 const group=(await api('/groups',{name:'Food grammar test'},teacher)).id;
 const child=(await api('/teacher-students',{groupId:group,names:['Sample diner']},teacher)).students[0].id;
 const access=(await api('/student-link',{childId:child},teacher)).access,student=(await api('/student-login',{access})).token;
 const assignment=(await api('/assignments',{groupId:group,unitId:'act3-u8-lesson2-1',activities:['story-quiz','sentence-speak'],dailyPractice:true},teacher)).id;
 let hw=await api('/homework?child='+child,undefined,student);assert.equal(hw.homeworkProgress[assignment].total,25);
 const run=await api('/daily-practice',{childId:child},student);assert.equal(run.tasks.length,12);
 for(const t of run.tasks){const q=act3Unit8Lesson21.readingStory.questions.find(q=>q.id===t.wordId);assert(q);assert(!q.readingNote);assert.equal(t.expected,q.options[q.answer]);if(q.picture)assert.equal(t.image,q.picture);if(q.listenOnly){assert(t.recording.startsWith('lesson-audio/act3-u8/'));assert(t.options.every(o=>o.recording))}}
 const q=act3Unit8Lesson21.readingStory.questions.find(q=>!q.readingNote);
 await api('/progress',{childId:child,assignmentId:assignment,activity:'story-quiz',wordId:q.id,answer:String(1-q.answer),correct:true,eventId:crypto.randomUUID()},student);
 assert.equal((await api('/homework?child='+child,undefined,student)).homeworkProgress[assignment].done,0);
 for(const q of act3Unit8Lesson21.readingStory.questions)await api('/progress',{childId:child,assignmentId:assignment,activity:'story-quiz',wordId:q.id,answer:String(q.answer),correct:true,eventId:crypto.randomUUID()},student);
 assert.equal((await api('/homework?child='+child,undefined,student)).homeworkProgress[assignment].done,17);
 for(const s of act3Unit8Lesson21.sentencePractice)await api('/progress',{childId:child,assignmentId:assignment,activity:'sentence-speak',wordId:s.id,answer:s.text,correct:true,eventId:crypto.randomUUID()},student);
 assert.equal((await api('/homework?child='+child,undefined,student)).homeworkProgress[assignment].percent,100);
 }finally{await DB.sqlite.close()}
});
