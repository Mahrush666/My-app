import {isTrip,tripLabels,tripModes,tripSound} from './trip';
import type {Lesson} from '../github-pages/lessons';
import type {Word} from '../app/words';
import type {ActivityId} from './unit-activities';
export const scenePrefix='Sentence practice · ';
export const sceneModes:ActivityId[]=['sound-picture','picture-listen','word-choice','word-sound','sentence-build','sentence-speak'];
export const makerModes:ActivityId[]=['sound-picture','picture-listen','sentence-build','look-listen'];
export const isMaker=(words:Word[])=>words[0]?.category===scenePrefix+'Create my dinosaur';
export const schoolModes:ActivityId[]=['look-listen','sound-picture','word-choice','picture-listen','sentence-build'];
export const isSchool=(words:Word[])=>words[0]?.category==='Classroom objects'&&words.every(w=>w.picture&&['clock','door','board','window','desk','bin','cupboard','chair'].includes(w.en));
export function sceneTitle(words:Word[],mode:string){
 if(isSchool(words))return ['Look & listen','Listen and choose','Choose the word','Fill the gap','Unscramble'][schoolModes.indexOf(mode as ActivityId)]||'';
 if(isMaker(words)&&mode==="look-listen")return "Create my dinosaur";
 if(isTrip(words))return tripLabels[tripModes.indexOf(mode as ActivityId)]||'';
 if(!words[0]?.category?.startsWith(scenePrefix))return '';
 return ['Listen and choose','True or false','This, that, these, those',words[0].category.slice(scenePrefix.length)||'Listen to the clues','Build the sentence','Look and speak'][sceneModes.indexOf(mode as ActivityId)]||'';
}
const lines:string[]=["This dinosaur has wings.","That dinosaur has horns.","These dinosaurs eat grass.","Those dinosaurs eat meat.","This dinosaur has big claws.","That dinosaur has big teeth.","This dinosaur has horns.","That dinosaur has wings.","These dinosaurs eat meat.","Those dinosaurs eat grass.","It is close. It is green. It has wings.","It is far away. It is orange. It has horns.","They are close. They have long necks. They eat grass.","They are far away. They are red. They eat meat.","It is close. It is purple. It has big claws.","It is far away. It is blue. It has big teeth.","this","dinosaur","has","wings","that","horns","these","dinosaurs","eat","grass","those","meat","big","claws","teeth"];
export function sceneClip(text:string){
 const i=lines.indexOf(text);
 if(i<0)return undefined;
 return 'lesson-audio/'+([19,21,25,27,28,29,30].includes(i)?'act3-u9/'+text:'dino/'+i)+'.mp3';
}
export function prepareScenes(l:Lesson){
 if(isSchool(l.words)){
  l.allowedActivities=[...schoolModes];
  for(const s of l.sentencePractice||[]){
   const target=l.words.find(w=>s.text.toLowerCase().split(/[^a-z]+/).includes(w.en));
   if(target)s.picture=target.picture;
  }
  return l;
 }
 if(isTrip(l.words)){
  l.allowedActivities=[...tripModes];
  l.words.forEach(w=>{w.recording=tripSound(w.sentence)});
  return l;
 }
 if(!sceneTitle(l.words,'sound-picture'))return l;
 l.allowedActivities=isMaker(l.words)?[...makerModes]:[...sceneModes];
 l.words.forEach((w,i)=>{
  w.recording=sceneClip(w.sentence);
  const s=l.sentencePractice?.[i];
  if(s&&s.text===w.sentence)Object.assign(s,{picture:w.picture,recording:w.recording,starter:s.text.split(' ').slice(0,2).join(' ')});
 });
 return l;
}
import type {Template} from './homework-template';
export function sceneDraft(d:Template):Template{
 const rows=d.words.split(/\r?\n/).filter(s=>s.trim()).map(s=>s.split('|').map(t=>t.trim()));
 const sentences=rows.map(([text])=>text+'.');
 return {...d,tags:['vocab','grammar'],words:rows.map(([text,clues,wrong],i)=>[text,clues,wrong?.replace(/[.!?]$/,''),sentences[i]].join(' | ')).join('\n'),sentences:sentences.join('\n'),activities:d.activities??sceneModes};
}
export function validateScenes(l:Lesson){
 if(isMaker(l.words)){
  if(l.words.length<4||l.words.some(w=>!w.picture||!w.icon||w.icon===w.en))throw Error('Add four or more dinosaur pictures and different false sentences.');
  return;
 }
 if(l.words.some(w=>!w.picture||!w.zh||!w.icon||w.icon.toLowerCase()===w.en.toLowerCase()||! /^(This|That|These|Those)\s+\S+\s+\S+\s+\S+/.test(w.en)))throw Error('Add a picture, clues and a different false sentence for each row. Start with This, That, These or Those and use at least four words.');
}
