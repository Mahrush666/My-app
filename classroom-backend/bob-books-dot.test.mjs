import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync,statSync} from 'node:fs';
import {build} from 'esbuild';
import {handle} from '../dist-classroom/worker.mjs';
const {localDatabase}=await import(process.env.WORDQUEST_TEST_DATABASE==='postgres'?'../supabase/classroom/test-adapter.mjs':'./sqlite-adapter.mjs');
await build({entryPoints:['github-pages/bob-books-set1-dot.ts'],bundle:true,platform:'node',format:'esm',outfile:'.wrangler/bob-dot-lesson.mjs'});
const {bobBooksSet1Dot:lesson}=await import('../.wrangler/bob-dot-lesson.mjs');

test('Dot: original eight pages, answer-free pictures, bundled narration, and valid exercises',()=>{
 const story=lesson.readingStory;
 assert.equal(lesson.book,'Phonics basics');assert.equal(story.scenes.length,8);
 assert.equal(lesson.words.length,6);assert.equal(lesson.sentencePractice.length,6);
 assert.equal(new Set(lesson.words.map(w=>w.id)).size,6);
 assert.equal(story.scenes[0].full[0],'Dot has a hat.');
 assert.equal(story.scenes[7].full[0],'Dog has on a rag hat.');
 for(const scene of story.scenes)for(const text of scene.full)assert.ok(story.recordings[text]&&!story.recordings[text].endsWith('undefined'));
 for(const q of story.questions){
  assert.ok(story.scenes.some(s=>s.id===q.scene));assert.ok(q.answer>=0&&q.answer<q.options.length);
  for(const text of [q.text,...q.options,q.explanation])assert.ok(story.recordings[text],'Missing audio: '+text);
 }
 for(const order of story.orders){assert.equal(new Set(order.scenes).size,order.scenes.length);assert.ok(order.scenes.every(id=>story.scenes.some(s=>s.id===id)))}
 const walk=v=>{if(typeof v==='string'&&/\.(webp|mp3)$/.test(v)){assert.ok(existsSync('public/'+v),v);assert.ok(statSync('public/'+v).size>1000,v)}else if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v==='object')Object.values(v).forEach(walk)};
 walk(lesson);
 // Printed captions would reveal answers in ordering and comprehension.
 for(const scene of story.scenes){const data=readFileSync('public/'+scene.image);assert.equal(data.toString('ascii',0,4),'RIFF')}
});

test('Dot homework: sentence/quiz/order answers are checked and credit stays separate from word review',async()=>{
 const DB=await localDatabase(),origin='https://mahrush666.github.io';let requestId=0;
 async function api(path,data,token,expected=200){
  const r=await handle(new Request('https://test'+path,{method:data===undefined?'GET':'POST',headers:{Origin:origin,'Content-Type':'application/json','CF-Connecting-IP':'dot-'+requestId++,...(token?{Authorization:'Bearer '+token}:{})},body:data===undefined?undefined:JSON.stringify(data)}),{DB,ALLOWED_ORIGINS:origin,TEACHER_PASSWORD:'dot-test-password'});
  const result=await r.json();assert.equal(r.status,expected,JSON.stringify(result));return result;
 }
 try{
  const teacher=(await api('/teacher-login',{password:'dot-test-password'})).token;
  const group=(await api('/groups',{name:'Dot reading test'},teacher)).id;
  const child=(await api('/teacher-students',{groupId:group,names:['Dot reader test']},teacher)).students[0].id;
  const access=(await api('/student-link',{childId:child},teacher)).access;
  const student=(await api('/student-login',{access})).token;
  const activities=['word-sound','sound-word','spell','sentence-build','story-quiz','story-order'];
  const assignment=(await api('/assignments',{groupId:group,unitId:lesson.id,activities},teacher)).id;
  const homework=()=>api('/homework?child='+child,undefined,student);
  const progress=async()=> (await homework()).homeworkProgress[assignment];
  assert.equal((await progress()).total,55);
  const answer=(activity,wordId,text,more={})=>api('/progress',{childId:child,assignmentId:assignment,activity,wordId,answer:text,correct:true,eventId:crypto.randomUUID(),...more},student);
  const first=lesson.sentencePractice[0];
  await answer('sentence-build',first.id,'hat. a has Dot');
  assert.equal((await progress()).done,0,'Fabricated success cannot pass a wrong sentence');
  await answer('sentence-build','missing-sentence',first.text,{}).then(()=>assert.fail('Unknown sentence accepted'),e=>assert.match(e.message,/400/));
  const q=lesson.readingStory.questions[0];await answer('story-quiz',q.id,String((q.answer+1)%q.options.length));
  assert.equal((await progress()).done,0);
  const order=lesson.readingStory.orders[0];await answer('story-order',order.id,[...order.scenes].reverse().join(','));
  assert.equal((await progress()).done,0);
  for(const s of lesson.sentencePractice)await answer('sentence-build',s.id,s.text);
  for(const q of lesson.readingStory.questions)await answer('story-quiz',q.id,String(q.answer));
  await answer('story-order',order.id,order.scenes.join(','));
  let hw=await homework();assert.equal(hw.homeworkProgress[assignment].done,13);assert.equal(Object.keys(hw.progress).length,0,'Story and sentence answers must not create vocabulary mastery');
  for(const word of lesson.words){for(const activity of ['word-sound','sound-word'])await answer(activity,word.id,word.en);for(let step=1;step<=5;step++)await answer('spell',word.id,word.en,{stage:'step'+step})}
  const finished=await progress();assert.equal(finished.percent,100);assert.ok(finished.exercises.every(e=>e.finished));
 }finally{await DB.sqlite.close()}
});
