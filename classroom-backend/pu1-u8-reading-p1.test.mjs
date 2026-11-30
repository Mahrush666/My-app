import {test} from 'node:test';import assert from 'node:assert/strict';
import {localDatabase} from '../supabase/classroom/test-adapter.mjs';import {handle} from '../dist-classroom/worker.mjs';
test('Clock story words: eleven vocabulary items, listening homework and no building activities',async()=>{
 const DB=await localDatabase(),origin='https://mahrush666.github.io';
 async function api(path,data,token,expected=200){const r=await handle(new Request('https://classroom.test'+path,{method:data===undefined?'GET':'POST',headers:{Origin:origin,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:data===undefined?undefined:JSON.stringify(data)}),{DB,ALLOWED_ORIGINS:origin,TEACHER_PASSWORD:'sample-password'});const d=await r.json();assert.equal(r.status,expected,JSON.stringify(d));return d}
 try{
  const teacher=(await api('/teacher-login',{password:'sample-password'})).token;
  const group=(await api('/groups',{name:'Clock words sample'},teacher)).id;
  const child=(await api('/teacher-students',{groupId:group,names:['Sample reader']},teacher)).students[0].id;
  const access=(await api('/student-link',{childId:child},teacher)).access,student=(await api('/student-login',{access})).token;
  const unitId='pu1-u8-reading-p1';
  for(const activity of ['spell','sentence-build','lesson','reactor','ward','sprint','dungeon'])await api('/assignments',{groupId:group,unitId,activities:[activity]},teacher,400);
  const assignment=(await api('/assignments',{groupId:group,unitId,activities:['sound-picture','picture-listen','word-choice','sound-word'],dailyPractice:true},teacher)).id;
  let hw=await api('/homework?child='+child,undefined,student);assert.equal(hw.homeworkProgress[assignment].total,44);
  const run=await api('/daily-practice',{childId:child},student);assert.equal(run.tasks.length,12);assert.equal(new Set(run.tasks.map(t=>t.wordId)).size,11);
  for(const task of run.tasks){assert(!['letters','sentence'].includes(task.kind));if(task.listen)assert.match(task.recording,/^lesson-audio\/pu1-u8-reading-p1\//);assert(task.options.every(o=>o.recording?.startsWith('lesson-audio/pu1-u8-reading-p1/')));await api('/daily-practice-answer',{childId:child,runId:run.id,taskId:task.id,answer:task.expected,eventId:crypto.randomUUID()},student)}
  assert.equal((await api('/homework?child='+child,undefined,student)).homeworkProgress[assignment].done,12);
  for(const key of ['ugly-old-ball','nice-thing-to-do','throw','catch','bounce','kick','hit','down-comes','worry','point-at','good-day'])for(const activity of ['sound-picture','picture-listen','word-choice','sound-word'])await api('/progress',{childId:child,assignmentId:assignment,activity,wordId:'pu1-u8-rp1-'+key,correct:true,eventId:crypto.randomUUID()},student);
  hw=await api('/homework?child='+child,undefined,student);assert.equal(hw.homeworkProgress[assignment].percent,100);
 }finally{await DB.sqlite.close()}
});
