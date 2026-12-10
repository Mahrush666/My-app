import assert from 'node:assert/strict';
import {test} from 'node:test';
import {parseLessonImport,validateLessonImport,toExistingLesson} from '../lib/universal-lesson.ts';
const sample={
 schemaVersion:1,id:'import-family-demo',book:'Power Up 1',title:'Family',
 unit:{id:'pu1-u2',number:2,title:'All about us'},
 words:['mother','father','brother','sister'].map((en,i)=>({id:en,en,zh:['妈妈','爸爸','兄弟','姐妹'][i],category:'Family',sentence:'This is my '+en+'.',picture:'lessons/pu1-u2-vocabulary1/'+en+'.webp'})),
 sentencePractice:[{id:'sentence-1',text:'This is my mother.'}],
 defaultActivities:['cards','sound-picture','spell','sentence-build','sentence-speak','reactor']
};
test('valid family lesson converts to existing lesson format',()=>{
 const result=validateLessonImport(sample);assert.equal(result.ok,true);
 const lesson=toExistingLesson(result.lesson);
 assert.equal(lesson.words.length,4);assert.equal(lesson.words[0].id,'import-family-demo-mother');
 assert.equal(lesson.sentencePractice[0].id,'import-family-demo-sentence-1');
});
test('reject invalid JSON and oversized input',()=>{
 assert.equal(parseLessonImport('{').ok,false);
 assert.equal(parseLessonImport(' '.repeat(500001)).ok,false);
});
test('reject duplicate lesson ID',()=>assert.equal(validateLessonImport(sample,[sample.id]).ok,false));
test('reject invalid content',()=>{
 for(const change of [
  {schemaVersion:2},{id:'pu1-u2-vocabulary1'},
  {words:[sample.words[0],sample.words[0]]},
  {words:sample.words.map(w=>({...w,picture:undefined}))},
  {words:sample.words.map(w=>({...w,picture:'lessons/../secret.png'}))},
  {sentencePractice:[]},{defaultActivities:['cards','cards']},
  {defaultActivities:['video']},{defaultActivities:['unknown']},
  {words:sample.words.slice(0,2)}
 ])assert.equal(validateLessonImport({...sample,...change}).ok,false,JSON.stringify(change));
});

test('adapter preserves spelling configuration',()=>{
 for(const spellingMode of ['standard','progressive']){
  const result=validateLessonImport({...sample,exerciseSettings:{spellingMode}});
  assert.equal(result.ok,true);
  assert.equal(toExistingLesson(result.lesson).exerciseSettings.spellingMode,spellingMode);
 }
});
