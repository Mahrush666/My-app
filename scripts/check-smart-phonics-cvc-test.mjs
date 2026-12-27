import assert from 'node:assert/strict';
import {existsSync,readFileSync,statSync} from 'node:fs';
import {smartPhonics2CvcTest} from '../github-pages/smart-phonics2-cvc-test.ts';
import {checkStoryAnswer} from '../lib/illustrated-reading.ts';

const story=smartPhonics2CvcTest.readingStory;
assert(story);
assert.equal(story.questions.length,24);
assert.deepEqual([...new Set(story.questions.map(q=>Number(q.id.match(/-u(\d+)-/)?.[1])))],[1,2,3,4,5,6,7,8]);
const sources=['lesson-audio','smart-phonics2-u4-u6-audio','act3-cvc-audio','pu-starter-u9-lesson3-audio','act2-u9-audio','ai-course-audio'];
const recordings=Object.assign({},...sources.map(source=>JSON.parse(readFileSync(new URL(`../lib/${source}.json`,import.meta.url)))));
for(let unit=1;unit<=8;unit++){
 const questions=story.questions.filter(q=>q.id.includes(`-u${unit}-`));
 assert.deepEqual(questions.map(q=>q.id.split('-').at(-1)),['read','listen','build']);
 for(const q of questions){
  assert.equal(new Set(q.options).size,q.options.length,q.id);
  assert.equal(checkStoryAnswer(story,'story-quiz',q.id,String(q.answer)),true,q.id);
  assert.equal(checkStoryAnswer(story,'story-quiz',q.id,String(q.answer===0?1:0)),false,q.id);
  const spoken=q.id.endsWith('-read')?q.options:[q.text];
  for(const word of spoken){
   const path=story.recordings?.[word]|| (recordings[word]&&`lesson-audio/${recordings[word]}`);
   assert(path,`No recording for ${word} in ${q.id}`);
   const file=new URL(`../public/${path}`,import.meta.url);
   assert(existsSync(file)&&statSync(file).size>1000,`Missing or empty recording: ${path}`);
  }
 }
}
console.log('Smart Phonics 2 CVC test: 24 questions, 8 units, all playable recordings.');
