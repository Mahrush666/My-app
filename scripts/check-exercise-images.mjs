// Run after build:pages so reconstructed lesson packs are checked as deployed.
import {registerHooks} from 'node:module';
import {existsSync,statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
registerHooks({resolve(specifier,context,next){
 if(specifier.startsWith('.')&&context.parentURL){const u=new URL(specifier,context.parentURL);if(!existsSync(fileURLToPath(u))&&existsSync(fileURLToPath(u)+'.ts'))specifier+='.ts';if(specifier.endsWith('.json'))context={...context,importAttributes:{type:'json'}}}
 return next(specifier,context);
},load(url,context,next){return next(url,url.endsWith('.json')?{...context,importAttributes:{type:'json'}}:context)}});
const {lessons}=await import('../github-pages/lessons.ts');
const gitMode=process.argv.includes('--git');
const tracked=gitMode?new Set(execFileSync('git',['ls-tree','-r','--name-only','HEAD'],{encoding:'utf8'}).trim().split('\n')):null;
const exists=path=>tracked?tracked.has('public/'+path):existsSync('dist-pages/'+path)&&statSync('dist-pages/'+path).size>0;
const missing=[],invalid=[];let references=0;
for(const lesson of lessons){
 for(const word of lesson.words){
  for(const path of [word.picture,word.pictureListening?.image].filter(Boolean)){references++;if(!exists(path))missing.push(`${lesson.id}: ${word.en} → ${path}`)}
  for(const activity of lesson.defaultActivities||[]){
   if(['sound-picture','look-listen','yes-no'].includes(activity)&&!word.picture)invalid.push(`${lesson.id}: ${activity} has no image for ${word.en}`);
   if(activity==='picture-listen'&&!word.picture&&!word.pictureListening?.image&&!word.icon)invalid.push(`${lesson.id}: ${activity} has no visual for ${word.en}`);
  }
 }
}
assert.deepEqual(missing,[],'Referenced vocabulary images must exist in the published build');
assert.deepEqual(invalid,[],'Picture-only exercises require a visual prompt');
console.log(`Checked ${lessons.length} lessons, ${references} vocabulary/flashcard image references (${gitMode?'tracked files':'built assets'}).`);
