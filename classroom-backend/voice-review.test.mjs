import {test} from 'node:test';
import assert from 'node:assert/strict';
import {localDatabase} from './sqlite-adapter.mjs';
import {handle} from '../dist-classroom/worker.mjs';
const origin='https://mahrush666.github.io';
test('parent and homework QR can submit a clip; only the teacher can list and play it',async()=>{
 const DB=await localDatabase(),saved=new Map();
 const reviewStorage={async save(id,clip,type){saved.set(id,{clip,type});return 'reviews/'+id+'.wav'},async url(path){return 'https://private.test/'+path},async remove(){}};
 const env={DB,ALLOWED_ORIGINS:origin,TEACHER_PASSWORD:'test-teacher-password',reviewStorage};
 async function api(path,body,token){const r=await handle(new Request('https://classroom.test'+path,{method:body===undefined?'GET':'POST',headers:{Origin:origin,...(token?{Authorization:'Bearer '+token}:{})},body:body===undefined?undefined:JSON.stringify(body)}),env);return {status:r.status,body:await r.json()}}
 const teacher=(await api('/teacher-login',{password:'test-teacher-password'})).body.token;
 const group=(await api('/groups',{name:'A'},teacher)).body;
 const parent=(await api('/register',{username:'recording_parent',password:'long-password',consent:true})).body.token;
 const other=(await api('/register',{username:'recording_other',password:'long-password',consent:true})).body.token;
 const child=(await api('/children',{name:'Amy',invite:group.invite},parent)).body.id;
 await api('/approve',{childId:child,approved:true},teacher);
 const sample={childId:child,unitId:'act3-u8-lesson2-1',sentence:'I like donuts.',reason:'The checker was out of memory.',type:'audio/wav',audio:Buffer.alloc(250,1).toString('base64')};
 assert.equal((await api('/voice-review',sample,other)).status,404);
 assert.equal((await api('/voice-review',{...sample,type:'text/plain'},parent)).status,400);
 const sent=await api('/voice-review',sample,parent);assert.equal(sent.status,200,JSON.stringify(sent.body));assert.equal(saved.size,1);
 const id=sent.body.id;
 assert.equal((await api('/voice-reviews',undefined,parent)).status,403);
 assert.equal((await api('/voice-review-audio?id='+id,undefined,other)).status,403);
 const list=await api('/voice-reviews',undefined,teacher);assert.equal(list.body.reviews[0].childName,'Amy');
 assert.equal((await api('/voice-review-audio?id='+id,undefined,teacher)).body.url,'https://private.test/reviews/'+id+'.wav');
 assert.equal((await api('/voice-review-mark',{id,reviewed:true},teacher)).status,200);
 assert.equal((await api('/voice-reviews',undefined,teacher)).body.reviews[0].status,'reviewed');
 await DB.sqlite.close();
});
