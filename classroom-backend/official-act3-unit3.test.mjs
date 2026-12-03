import {test} from 'node:test';import assert from 'node:assert/strict';
const {localDatabase}=await import(process.env.WORDQUEST_TEST_DATABASE==='postgres'?'../supabase/classroom/test-adapter.mjs':'./sqlite-adapter.mjs');
import {handle} from '../dist-classroom/worker.mjs';
const origin='https://mahrush666.github.io';
test('official planning-only lessons support group copies, current topics and inserted review lessons',async()=>{
 const DB=await localDatabase();const env={DB,ALLOWED_ORIGINS:origin,TEACHER_PASSWORD:'official-plan-test'};
 async function api(path,body,token){const r=await handle(new Request('https://test'+path,{method:body?'POST':'GET',headers:{Origin:origin,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body?JSON.stringify(body):undefined}),env);return {status:r.status,body:await r.json()};}
 try{
  const token=(await api('/teacher-login',{password:'official-plan-test'})).body.token;
  const groupId=(await api('/groups',{name:'Official plan test'},token)).body.id;
  const plan={kind:'plan',id:'custom-official-copy',groupId,book:'ACT3',unit:3,lessonId:'act3-u3-lesson5',title:'Sounds review',date:'',duration:40,status:'draft',objectives:'Read h f l s j',comments:'Adapted for group',blocks:[],revision:0,updatedAt:0};
  assert.equal((await api('/lesson-planner',{record:plan},token)).status,200);
  assert.equal((await api('/lesson-planner',{record:{...plan,id:'wrong-unit',unit:4}},token)).status,400);
  const progress={kind:'progress',id:groupId,groupId,book:'ACT3',unit:3,lessonId:plan.lessonId,profileId:'',age:'',level:'',difficulty:'',notes:'',revision:0,updatedAt:0};
  assert.equal((await api('/lesson-planner',{record:progress},token)).status,200);
  const current=await api('/current-lessons',undefined,token);assert.equal(current.status,200);assert.match(current.body.lessons.find(l=>l.groupId===groupId).title,/Sounds: h, f, l, s, j/);
  const extra={kind:'lesson',id:'extra-after-official',groupId,book:'ACT3',unit:3,title:'Extra CVC review',afterId:plan.lessonId,focus:'Known vowels',revision:0,updatedAt:0};
  assert.equal((await api('/lesson-planner',{record:extra},token)).status,200);
  const loaded=await api('/lesson-planner',undefined,token);assert(loaded.body.records.some(r=>r.id===plan.id&&r.lessonId===plan.lessonId));
 }finally{await DB.sqlite.close();}
});
