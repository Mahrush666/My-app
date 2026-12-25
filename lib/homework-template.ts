import type {Lesson} from '../github-pages/lessons';
import type {ActivityId} from './unit-activities';
import type {LessonTag} from './lesson-tags';
import {supportsActivity} from './activity-availability';

export const blankTemplate={
 version:1,book:'',unit:1,unitTitle:'',number:'1',title:'',age:'6–12',
 tags:['vocab'] as LessonTag[], words:'',sentences:'',pages:'',questions:'',
 images:{} as Record<string,string>,activities:null as ActivityId[]|null
};
export type Template=typeof blankTemplate;
function check(ok:unknown,message:string):asserts ok {if(!ok)throw Error(message)}
function lines(text:string){
 check(typeof text==='string','Use text for lesson content.');
 return text.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
}
export function generate(d:Template,catalog:Lesson[],id='hw-preview'):Lesson{
 check(d?.version===1,'Choose a WordQuest template.');
 for(const field of [d.book,d.title,d.number,d.unitTitle])check(typeof field==='string'&&field.length<=72,'Keep titles under 73 characters.');
 check(d.book.trim()&&d.title.trim()&&Number.isInteger(d.unit)&&d.unit>=0&&d.unit<=99&&/^\d{1,2}(\.\d{1,2})?$/.test(d.number),'Enter the book, unit, lesson number and topic.');
 check(['3–5','6–12'].includes(d.age)&&Array.isArray(d.tags)&&d.tags.length&&d.tags.every(x=>['vocab','grammar','reading','phonics'].includes(x)),'Choose an age and lesson type.');
 const book=d.book.trim(),title='Lesson '+d.number+' · '+d.title.trim();
 const unit=catalog.find(x=>x.book===book&&x.unit?.number===d.unit)?.unit||
 {number:d.unit,id:'unit-'+d.unit,title:d.unitTitle.trim()||'Unit '+d.unit};
 const image=(key:string)=>{
  const v=d.images?.[key];
  check(v===undefined||typeof v==='string'&&/^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+/=]+$/.test(v),'Use a JPEG, PNG or WebP picture.');
  return v;
 };
 const vocab=d.tags.includes('vocab')||d.tags.includes('phonics');
 const words=(vocab?lines(d.words):[]).map((line,i)=>{
  const [en,zh='',icon='',sentence='',parts='']=line.split('|').map(x=>x.trim());
  check(en&&en.length<=64&&!/[.!?]/.test(en),'Check word '+(i+1)+'. Use individual words or short phrases.');
  const spellingParts=parts?parts.split('/'):undefined;
  check(!parts||spellingParts?.every(Boolean)&&spellingParts?.join('')===en,'Spelling parts must form '+en+'.');
  return {id:id+'-w'+i,en,zh,icon,sentence,spellingParts,category:d.title,picture:image('w'+i)};
 });
 check(!vocab||words.length>=4&&words.length<=40&&new Set(words.map(w=>w.en.toLowerCase())).size===words.length,'Add 4–40 different words, one per line.');
 const sentencePractice=(d.tags.includes('grammar')?lines(d.sentences):[]).map((text,i)=>{
  text=text.replace(/\s+/g,' ');
  check(text.length<=300&&text.split(/\s+/).length>=2,'Use complete sentences.');
  return {id:id+'-s'+i,text};
 });
 check(!d.tags.includes('grammar')||sentencePractice.length,'Add a target sentence.');
 const scenes=(d.tags.includes('reading')?lines(d.pages):[]).map((text,i)=>({
  id:id+'-p'+i,label:'Page '+(i+1),image:image('p'+i)||'',full:[text],easy:[text]
 }));
 check(!d.tags.includes('reading')||scenes.length,'Add the story, one page per line.');
 const questions=(scenes.length?lines(d.questions):[]).map((line,i)=>{
  const [page,text,right,...others]=line.split('|').map(v=>v.trim());
  const scene=scenes[Number(page)-1],options=[...others];
  check(scene&&text&&right&&others.length>=1&&others.length<=3&&others.every(Boolean)&&new Set([right,...others]).size===others.length+1,'Check question '+(i+1)+' and its page number and answers.');
  const answer=(i+1)%(others.length+1);
  options.splice(answer,0,right);
  return {id:id+'-q'+i,scene:scene.id,text,options,answer,explanation:right};
 });
 const orders=scenes.length>=3&&scenes.length<=6&&scenes.every(s=>s.image)?[{id:id+'-order',title:'Put the pictures in order',scenes:scenes.map(s=>s.id)}]:[];
 const lesson:Lesson={id,book,unit,title,lessonTitle:title,words,readings:[],tags:[...new Set(d.tags)],defaultAge:d.age,
  sentencePractice:sentencePractice.length?sentencePractice:undefined,
  readingStory:scenes.length?{title:d.title,scenes,questions,orders}:undefined};
 const choices:ActivityId[]=[];
 if(vocab){
  if(words.every(w=>w.picture))choices.push('look-listen','sound-picture','picture-listen','word-choice');
  choices.push('sound-word','word-sound','spell','reactor','dungeon');
  if(words.every(w=>w.zh))choices.push('cards','match');
 }
 if(sentencePractice.length)choices.push('sentence-build','sentence-speak');
 if(scenes.length)choices.push('reading','story-quiz','story-order');
 lesson.allowedActivities=choices.filter(a=>supportsActivity(a,lesson));
 const defaults=lesson.allowedActivities.filter(a=>!['reactor','dungeon','sentence-speak','match','word-choice'].includes(a)&&
  !(d.age==='3–5'&&words.every(w=>w.picture)&&['spell','cards','sound-word','word-sound'].includes(a)));
 const selected=d.activities??defaults;
 check(Array.isArray(selected)&&selected.every(a=>lesson.allowedActivities!.includes(a)),'Regenerate exercises for the current content.');
 lesson.defaultActivities=[...new Set(selected)];
 return lesson;
}
