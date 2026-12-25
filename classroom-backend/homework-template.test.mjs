import {test} from 'node:test';
import assert from 'node:assert/strict';
const {localDatabase}=await import(process.env.WORDQUEST_TEST_DATABASE==='postgres'?'../supabase/classroom/test-adapter.mjs':'./sqlite-adapter.mjs');
import {handle} from '../dist-classroom/worker.mjs';
test('unified lesson publication and student progress',async()=>{
 const DB=await localDatabase();DB.sqlite.exec?.('CREATE TABLE IF NOT EXISTS config(key TEXT PRIMARY KEY,value TEXT)');let seq=0;const origin='https://mahrush666.github.io';
 async function api(path,data,token){const r=await handle(new Request('https://classroom.test'+path,{method:data===undefined?'GET':'POST',headers:{Origin:origin,'Content-Type':'application/json','CF-Connecting-IP':String(seq++),...(token?{Authorization:'Bearer '+token}:{})},body:data===undefined?undefined:JSON.stringify(data)}),{DB,ALLOWED_ORIGINS:origin,TEACHER_PASSWORD:'sample-password'});const body=await r.json();assert.equal(r.status,200,JSON.stringify(body));return body;}
 try{
 const teacher=(await api('/teacher-login',{password:'sample-password'})).token;
 const g=await api('/groups',{name:'Vocabulary QA'},teacher),group=g.id;
 const student=(await api('/register',{username:'vocab_parent',password:'parent-password',consent:true})).token;
 const child=(await api('/children',{name:'Reader',invite:g.invite},student)).id;
 await api('/approve',{childId:child,approved:true},teacher);
 const template={version:1,book:'QA',unit:1,unitTitle:'Town',number:'1',title:'Town',age:'6–12',tags:['vocab','grammar','reading','phonics'],words:'cat\ndog\nfox\npig',sentences:'I see a cat.',pages:'I see a cat.\nI see a dog.',questions:'2 | What do I see? | A dog | A pig',images:{}};
 const publish=(draft,token=teacher)=>api('/homework-template',{template:draft},token);
 await assert.rejects(publish(template,student),/Teacher access/);
 await assert.rejects(publish({...template,words:'cat'}),/different words/);
 const {id,customLessons:[l]}=await publish(template);
 await assert.rejects(publish(template),/already exists/);
 assert(l.defaultActivities.includes('sentence-build')&&l.defaultActivities.includes('story-quiz'));
 const {id:assignmentId}=await api('/assignments',{groupId:group,unitId:id,activities:l.defaultActivities,dailyPractice:true},teacher);
 const hw=()=>api('/homework?child='+child,undefined,student);
 assert.equal((await hw()).customLessons[0].id,id);
 const answer=(activity,wordId,answer)=>api('/progress',{activity,assignmentId,childId:child,wordId,answer,eventId:crypto.randomUUID()},student);
 assert.equal((await answer('sentence-build',l.sentencePractice[0].id,'I see a cat.')).correct,true);
 assert.equal((await answer('story-quiz',l.readingStory.questions[0].id,'1')).correct,true);
 const daily=await api('/daily-practice',{childId:child},student);
 assert(daily.tasks.length&&daily.tasks.every(t=>l.words.some(w=>w.id===t.wordId)));
 for(const tags of [['grammar'],['reading'],['phonics']]){
  const {customLessons:[single]}=await publish({...template,tags,title:tags[0]});
  await api('/assignments',{groupId:group,unitId:single.id,activities:single.defaultActivities},teacher);
 }
 }finally{await DB.sqlite.close()}
});
