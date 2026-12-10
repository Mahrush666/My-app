import { z } from 'zod';
import type { Lesson } from '../github-pages/lessons';

// Import-only contract. No registration, persistence or publication side effects.
export const importActivities = ['cards','look-listen','sound-picture','picture-listen','word-choice','word-sound','sound-word','spell','sentence-build','sentence-speak','match','reactor','ward','sprint','video'] as const;
const id = z.string().regex(/^[a-z0-9][a-z0-9-]{0,79}$/);
const text = (max: number) => z.string().trim().min(1).max(max);
// V1 references existing public assets only. Uploads and remote URLs are not supported.
const asset = z.string().max(300).regex(/^lessons\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.(?:webp|png|jpg|jpeg|mp3|wav|ogg|mp4|m4a)$/i);
const word = z.object({
 id, en:text(200), zh:text(300), icon:z.string().max(32).default('📖'),
 category:text(120), sentence:z.string().trim().max(500).default(''),
 picture:asset.optional(), recording:asset.optional(), sentenceRecording:asset.optional()
}).strict();
const sentence = z.object({
 id, text:text(500), picture:asset.optional(), prompt:text(500).optional(),
 starter:text(200).optional(), hideWritten:z.boolean().optional(),
 recording:asset.optional(), promptRecording:asset.optional()
}).strict();
const video = z.object({title:text(160),src:asset,poster:asset.optional(),
 kind:z.enum(['story','lesson','song']).optional(),audioOnly:z.boolean().optional()}).strict();
export const universalLessonSchema = z.object({
 schemaVersion:z.literal(1), id:id.refine(v=>v.startsWith('import-'),'Imported lesson IDs must start with import-'),
 book:text(120), title:text(160), lessonTitle:text(160).optional(),
 unit:z.object({id,number:z.number().int().min(0).max(100),title:text(160)}).strict(),
 defaultAge:z.string().trim().max(40).optional(),
 words:z.array(word).max(200), sentencePractice:z.array(sentence).max(200).default([]),
 videos:z.array(video).max(30).default([]),
 defaultActivities:z.array(z.enum(importActivities)).min(1).max(importActivities.length),
 exerciseSettings:z.object({spellingMode:z.enum(['standard','progressive']).default('progressive')}).strict().default({})
}).strict().superRefine((l,ctx)=>{
 const issue=(path:(string|number)[],message:string)=>ctx.addIssue({code:z.ZodIssueCode.custom,path,message});
 const seen=new Set<string>();
 for(const [field,items] of [['words',l.words],['sentencePractice',l.sentencePractice]] as const){
  items.forEach((item,i)=>{if(seen.has(item.id))issue([field,i,'id'],'Duplicate item ID');seen.add(item.id)});
 }
 const normalized=new Set<string>();
 l.words.forEach((w,i)=>{const key=w.en.normalize('NFKC').toLowerCase().replace(/\s+/g,' ');if(normalized.has(key))issue(['words',i,'en'],'Duplicate vocabulary');normalized.add(key)});
 const activities=new Set<string>();
 l.defaultActivities.forEach((a,i)=>{
  const path=['defaultActivities',i];
  if(activities.has(a))issue(path,'Duplicate activity');activities.add(a);
  if(a==='video'){if(!l.videos.length)issue(path,'Media required');return}
  if(a==='sentence-build'||a==='sentence-speak'){if(!l.sentencePractice.length)issue(path,'Sentence practice required');return}
  if(!l.words.length)issue(path,'Vocabulary required');
  if(['sound-picture','picture-listen','word-choice','word-sound','sound-word','match','reactor','ward','sprint'].includes(a)&&l.words.length<4)issue(path,'At least four vocabulary items required');
  if(['look-listen','sound-picture','picture-listen','word-choice'].includes(a)&&l.words.some(w=>!w.picture))issue(path,'Every vocabulary item needs a picture');
  if(a==='spell'&&l.words.some(w=>!/^[a-z]+$/i.test(w.en)))issue(path,'V1 spelling requires single alphabetic words');
 });
});
export type UniversalLesson = z.infer<typeof universalLessonSchema>;
export function validateLessonImport(input:unknown,existingIds:readonly string[]=[]){
 const result=universalLessonSchema.safeParse(input);
 if(!result.success)return {ok:false as const,issues:result.error.issues.map(i=>({path:i.path.join('.'),message:i.message}))};
 if(existingIds.includes(result.data.id))return {ok:false as const,issues:[{path:'id',message:'Lesson ID already exists'}]};
 return {ok:true as const,lesson:result.data};
}
export function parseLessonImport(json:string,existingIds:readonly string[]=[]){
 if(json.length>500000)return {ok:false as const,issues:[{path:'',message:'Lesson JSON exceeds 500,000 characters'}]};
 let input:unknown;
 try{input=JSON.parse(json)}catch{return {ok:false as const,issues:[{path:'',message:'Invalid JSON'}]}}
 return validateLessonImport(input,existingIds);
}
// Adapter for the existing Practice component. Exercise settings still need runtime wiring.
export function toExistingLesson(l:UniversalLesson):Lesson{
 const prefix=(value:string)=>l.id+'-'+value;
 return {id:l.id,book:l.book,title:l.title,unit:l.unit,lessonTitle:l.lessonTitle,
 defaultAge:l.defaultAge,words:l.words.map(w=>({...w,id:prefix(w.id)})),readings:[],
 sentencePractice:l.sentencePractice.length?l.sentencePractice.map(s=>({...s,id:prefix(s.id)})):undefined,
 exerciseSettings:l.exerciseSettings,videos:l.videos,defaultActivities:l.defaultActivities,allowedActivities:l.defaultActivities};
}
