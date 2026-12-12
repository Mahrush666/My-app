import test from 'node:test';
import assert from 'node:assert/strict';
import {dailyTaskPresentation} from '../lib/daily-practice.ts';
import {loadExerciseImage} from '../lib/exercise-image-loader.ts';
const base={id:'task-1',assignmentId:'a',assignmentVersion:1,unitId:'lesson',activity:'word-choice',creditActivity:'word-choice',wordId:'cat',kind:'written',prompt:'Choose the picture',expected:'cat',options:[{id:'cat',text:'cat',recording:'cat.mp3'},{id:'dog',text:'dog'}]};
test('missing picture converts to audio without changing task identity, choices or credit',()=>{
 const task=dailyTaskPresentation(base);assert.equal(task.listen,'cat');assert.equal(task.recording,'cat.mp3');assert.equal(task.id,base.id);assert.equal(task.expected,base.expected);assert.equal(task.creditActivity,base.creditActivity);assert.equal(task.assignmentVersion,base.assignmentVersion);assert.deepEqual(task.options,base.options);assert.deepEqual(dailyTaskPresentation(task),task);
});
test('working image stays unchanged; failed image gets listening fallback',()=>{
 const task={...base,image:'cat.webp'};assert.equal(dailyTaskPresentation(task),task);const recovered=dailyTaskPresentation(task,true);assert.equal(recovered.image,undefined);assert.equal(recovered.listen,'cat');assert.equal(recovered.expected,'cat');
});
test('a missing or broken choice picture becomes an audio-choice question',()=>{
 const original={...base,activity:'sound-picture',kind:'pictures',listen:'cat',recording:'cat.mp3',options:[{...base.options[0],image:'cat.webp'},base.options[1]]};const task=dailyTaskPresentation(original);assert.equal(task.kind,'audio-options');assert.equal(task.listen,'cat');assert.deepEqual(task.options,original.options);assert.equal(task.expected,original.expected);
});
test('failed picture listening uses the actual answer rather than an unanswerable question',()=>{
 const task=dailyTaskPresentation({...base,activity:'picture-listen',kind:'audio-options',listen:'What is it?',image:'cat.webp'},true);assert.equal(task.listen,'cat');assert.equal(task.kind,'audio-options');assert.equal(task.recording,'cat.mp3');
});
test('spelling and already-valid audio exercises retain task mechanics',()=>{
 const spelling={...base,activity:'spell',kind:'letters',image:'cat.webp',listen:'cat',spelling:{stage:4,gaps:[0,1,2]}};const recovered=dailyTaskPresentation(spelling,true);assert.equal(recovered.kind,'letters');assert.equal(recovered.image,undefined);assert.deepEqual(recovered.spelling,spelling.spelling);const audio={...base,activity:'sound-word',listen:'cat'};assert.equal(dailyTaskPresentation(audio),audio);
});
function mockImage(result){const calls=[];globalThis.Image=class{naturalWidth=12;naturalHeight=12;set src(value){calls.push(value);const outcome=result(value,calls.length);if(outcome==='pending')return;queueMicrotask(()=>outcome==='ok'?this.onload?.():this.onerror?.())}removeAttribute(){}};return calls;}
test('image load retries canonical URL when cached blob fails',async()=>{const calls=mockImage((_,n)=>n===2?'ok':'fail');assert.equal(await loadExerciseImage('/cat.webp','blob:stale',new AbortController().signal,20),'/cat.webp');assert.deepEqual(calls,['blob:stale','/cat.webp']);});
test('image retries bypass the cache; persistent failure returns null',async()=>{const calls=mockImage(()=> 'fail');assert.equal(await loadExerciseImage('/cat.webp','/cat.webp',new AbortController().signal,20),null);assert.equal(calls.length,2);assert.match(calls[1],/^\/cat\.webp\?wq-retry=/);});
test('slow image attempts time out and existing task cancellation stops retries',async()=>{const calls=mockImage(()=> 'pending');const ctrl=new AbortController();const promise=loadExerciseImage('/cat.webp','/cat.webp',ctrl.signal,5);setTimeout(()=>ctrl.abort(),2);assert.equal(await promise,null);assert.equal(calls.length,1);});
