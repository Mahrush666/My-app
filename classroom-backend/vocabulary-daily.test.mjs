import {test} from 'node:test';
import assert from 'node:assert/strict';
import {localDatabase} from './sqlite-adapter.mjs';
import {handle} from '../dist-classroom/worker.mjs';
test('daily practice excludes comprehension, sentences and non-vocab lessons; tags persist',async()=>{
 const DB=await localDatabase();DB.sqlite.exec('CREATE TABLE IF NOT EXISTS config(key TEXT PRIMARY KEY,value TEXT)');let seq=0;const origin='https://mahrush666.github.io';
 async function api(path,data,token){const r=await handle(new Request('https://classroom.test'+path,{method:data===undefined?'GET':'POST',headers:{Origin:origin,'Content-Type':'application/json','CF-Connecting-IP':String(seq++),...(token?{Authorization:'Bearer '+token}:{})},body:data===undefined?undefined:JSON.stringify(data)}),{DB,ALLOWED_ORIGINS:origin,TEACHER_PASSWORD:'sample-password'});const body=await r.json();assert.equal(r.status,200,JSON.stringify(body));return body;}
 try{
 const teacher=(await api('/teacher-login',{password:'sample-password'})).token;
 const g=await api('/groups',{name:'Vocabulary QA'},teacher),group=g.id;
 const student=(await api('/register',{username:'vocab_parent',password:'parent-password',consent:true})).token;
 const child=(await api('/children',{name:'Reader',invite:g.invite},student)).id;
 await api('/approve',{childId:child,approved:true},teacher);
 await api('/assignments',{groupId:group,unitId:'act3-u7-lesson5',activities:['spell','sound-word'],dailyPractice:true},teacher);
 await api('/assignments',{groupId:group,unitId:'play2-u4-lesson3',activities:['story-quiz'],dailyPractice:true},teacher);
 const first=await api('/daily-practice',{childId:child},student);
 assert.equal(first.tasks.length,12);assert(first.tasks.every(t=>['spell','sound-word'].includes(t.activity)&&t.unitId==='act3-u7-lesson5'));
 await api('/lesson-settings',{settings:{'act3-u7-lesson5':{age:'6–12',activities:['spell','sound-word'],tags:['grammar']}}},teacher);
 const settings=await api('/lesson-settings',undefined,teacher);assert.deepEqual(settings.settings?.['act3-u7-lesson5']?.tags||settings['act3-u7-lesson5']?.tags,['grammar']);
 const next=await api('/daily-practice',{childId:child},student);assert.equal(next.tasks?.length||0,0);
 }finally{await DB.sqlite.close()}
});

test('pictureless daily questions have playable audio prompts and keep saved homework credit',async()=>{
 const DB=await localDatabase();DB.sqlite.exec('CREATE TABLE IF NOT EXISTS config(key TEXT PRIMARY KEY,value TEXT)');let seq=0;const origin='https://mahrush666.github.io';
 async function api(path,data,token){const r=await handle(new Request('https://classroom.test'+path,{method:data===undefined?'GET':'POST',headers:{Origin:origin,'Content-Type':'application/json','CF-Connecting-IP':String(seq++),...(token?{Authorization:'Bearer '+token}:{})},body:data===undefined?undefined:JSON.stringify(data)}),{DB,ALLOWED_ORIGINS:origin,TEACHER_PASSWORD:'sample-password'});const body=await r.json();assert.equal(r.status,200,JSON.stringify(body));return body;}
 try{
  const teacher=(await api('/teacher-login',{password:'sample-password'})).token;
  const group=await api('/groups',{name:'Image recovery QA'},teacher);
  const parent=(await api('/register',{username:'image_parent',password:'parent-password',consent:true})).token;
  const child=(await api('/children',{name:'Reader',invite:group.invite},parent)).id;
  await api('/approve',{childId:child,approved:true},teacher);
  await api('/assignments',{groupId:group.id,unitId:'smart-phonics2-u2',activities:['word-choice'],dailyPractice:true},teacher);
  const run=await api('/daily-practice',{childId:child},parent);
  assert.equal(run.tasks.length,12);assert(run.tasks.every(t=>t.imageFallback&&t.kind==='written'&&t.listen===t.expected&&t.options.some(o=>o.text===t.expected)));
  // Model an old daily run generated before the fix. Keep its original task IDs.
  const legacy=run.tasks.map(({listen,imageFallback,...task})=>({...task,prompt:'Choose the correct answer.'}));
  DB.sqlite.prepare('UPDATE daily_runs SET tasks=? WHERE id=?').run(JSON.stringify(legacy),run.id);
  const reopened=await api('/daily-practice',{childId:child},parent);
  assert.equal(reopened.id,run.id);assert.deepEqual(reopened.tasks.map(t=>t.id),run.tasks.map(t=>t.id));assert(reopened.tasks.every(t=>t.listen===t.expected));
  const task=reopened.tasks[0];const answer=await api('/daily-practice-answer',{childId:child,runId:run.id,taskId:task.id,answer:task.expected,eventId:crypto.randomUUID()},parent);
  assert.equal(answer.correct,true);assert(answer.done.includes(task.id));
  assert.equal(DB.sqlite.prepare('SELECT COUNT(*) AS n FROM attempts WHERE word_id=? AND correct=1').get(task.wordId).n,1);
 }finally{await DB.sqlite.close()}
});
