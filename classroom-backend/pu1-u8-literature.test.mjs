import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {reconstructLessonPack} from '../scripts/reconstruct-lesson-pack.mjs';
import reading from '../lib/pu1-u8-lesson5-reading.json' with {type:'json'};
import practice from '../lib/pu1-u8-literature-practice.json' with {type:'json'};
import {handle} from '../dist-classroom/worker.mjs';
const {localDatabase}=await import(process.env.WORDQUEST_TEST_DATABASE==='postgres'?'../supabase/classroom/test-adapter.mjs':'./sqlite-adapter.mjs');

test('Unit 8 literature: original lesson IDs preserved; classwork has valid pictures, rounds and bundled audio',()=>{
 reconstructLessonPack(process.cwd(),'pu1-u8-literature');
 assert.deepEqual(reading.scenes.map(s=>s.id),[1,2,3,4].map(n=>'pu1-u8-l5-scene-'+n));
 assert.deepEqual(reading.questions.map(q=>q.id),Array.from({length:10},(_,i)=>'pu1-u8-l5-q'+(i+1)));
 assert.deepEqual(reading.orders.map(q=>q.id),['pu1-u8-l5-order-1','pu1-u8-l5-order-2']);
 assert.equal(practice.questions.length,37);assert.equal(practice.rounds.length,7);
 const ids=practice.questions.map(q=>q.id);
 assert.equal(new Set(ids).size,37);assert.deepEqual([...practice.rounds.flatMap(r=>r.questionIds)].sort(),[...ids].sort());
 for(const story of [reading,practice]){
  for(const scene of story.scenes){assert.ok(existsSync('public/'+scene.image));for(const text of scene.full)assert.ok(story.recordings[text],text)}
  for(const q of story.questions){
   assert.ok(story.scenes.some(s=>s.id===q.scene));assert.ok(q.options[q.answer]);
   if(q.picture)assert.ok(existsSync('public/'+q.picture));
   if(q.optionImages){assert.equal(q.optionImages.length,q.options.length);q.optionImages.forEach(p=>assert.ok(existsSync('public/'+p)))}
   for(const text of [q.text,...q.options,q.explanation])assert.ok(story.recordings[text],text);
  }
  for(const path of Object.values(story.recordings))assert.ok(existsSync('public/'+path),path);
 }
 assert.ok(existsSync('public/'+reading.audio));
 assert.ok(!JSON.stringify(practice.questions).includes('trians'));
});

test('Unit 8 classwork: checked answers complete homework without changing old story completion',async()=>{
 const DB=await localDatabase(),origin='https://mahrush666.github.io';let requestId=0;
 async function api(path,body,token,expected=200){const r=await handle(new Request('https://test'+path,{method:body===undefined?'GET':'POST',headers:{Origin:origin,'Content-Type':'application/json','CF-Connecting-IP':'literature-'+requestId++,...(token?{Authorization:'Bearer '+token}:{})},body:body===undefined?undefined:JSON.stringify(body)}),{DB,ALLOWED_ORIGINS:origin,TEACHER_PASSWORD:'literature-sample-password'});const data=await r.json();assert.equal(r.status,expected,JSON.stringify(data));return data}
 try{
  const teacher=(await api('/teacher-login',{password:'literature-sample-password'})).token;
  const group=(await api('/groups',{name:'Literature test'},teacher)).id;
  const child=(await api('/teacher-students',{groupId:group,names:['Literature test reader']},teacher)).students[0].id;
  const access=(await api('/student-link',{childId:child},teacher)).access;
  const student=(await api('/student-login',{access})).token;
  const old=(await api('/assignments',{groupId:group,unitId:'pu1-u8-reading',activities:['story-quiz']},teacher)).id;
  const fresh=(await api('/assignments',{groupId:group,unitId:'pu1-u8-literature-practice',activities:['story-quiz']},teacher)).id;
  const answer=(assignment,q,choice)=>api('/progress',{childId:child,assignmentId:assignment,activity:'story-quiz',wordId:q.id,answer:String(choice),correct:true,eventId:crypto.randomUUID()},student);
  let hw=await api('/homework?child='+child,undefined,student);
  assert.equal(hw.homeworkProgress[old].total,10);assert.equal(hw.homeworkProgress[fresh].total,37);
  await answer(old,reading.questions[0],reading.questions[0].answer);
  const q=practice.questions[0];await answer(fresh,q,(q.answer+1)%q.options.length);
  assert.equal((await api('/homework?child='+child,undefined,student)).homeworkProgress[fresh].done,0);
  await api('/progress',{childId:child,assignmentId:fresh,activity:'story-quiz',wordId:'unavailable',answer:'0',correct:true,eventId:crypto.randomUUID()},student,400);
  for(const q of practice.questions)await answer(fresh,q,q.answer);
  hw=await api('/homework?child='+child,undefined,student);
  assert.equal(hw.homeworkProgress[fresh].percent,100);assert.ok(hw.homeworkProgress[fresh].exercises[0].finished);
  assert.equal(hw.homeworkProgress[old].done,1);assert.equal(hw.homeworkProgress[old].percent,10);
  assert.equal(Object.keys(hw.progress).length,0,'Story practice must not create vocabulary mastery');
 }finally{await DB.sqlite.close()}
});
