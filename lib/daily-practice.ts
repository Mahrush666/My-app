import type {Word} from '../app/words';
export type DailyTask={id:string;assignmentVersion?:number;creditActivity?:string;assignmentId:string;unitId:string;activity:string;wordId:string;kind:'written'|'audio-options'|'pictures'|'letters'|'sentence';prompt:string;image?:string;imageFallback?:boolean;listen?:string;recording?:string;expected:string;spelling?:{stage:number;gaps:number[];parts?:string[]};options?:{id:string;text:string;image?:string;recording?:string}[]};
export type DailyRun={enabled:boolean;day:string;id?:string;tasks?:DailyTask[];done?:string[];finished?:boolean;message?:string};
export const dailyDay=(now:number)=>new Date(now+8*3600000).toISOString().slice(0,10);
export const dailyWord=(w:Word)=>({id:w.id!,text:w.en,image:w.picture,recording:w.recording});

// Presentation can change without altering task identity, expected answer, or homework credit.
// Also repairs already-saved daily runs without deleting student progress.
export function dailyTaskPresentation(task:DailyTask,imageFailed=false):DailyTask{
 if(task.imageFallback&&!task.image&&task.kind!=='pictures')return task;
 const missingOptions=task.kind==='pictures'&&(!task.options?.length||task.options.some(o=>!o.image));
 const missingPrompt=!task.image&&(task.activity==='word-choice'||task.activity==='picture-listen'||(task.activity==='reactor'&&task.kind==='written'&&!task.listen));
 const needsFallback=missingOptions||missingPrompt||imageFailed;
 if(!needsFallback)return task;
 const {image:_,...original}=task;
 const rest={...original,imageFallback:true};
 if(task.kind==='letters'||task.kind==='sentence')return rest;
 if(task.kind==='pictures'||task.activity==='picture-listen'||task.activity==='word-choice'||task.activity==='reactor'&&task.kind==='written'){
  const kind=task.kind==='pictures'||task.kind==='audio-options'?'audio-options':'written';
  const listen=task.kind==='pictures'&&task.listen?task.listen:task.expected;
  const recording=listen===task.listen?task.recording:task.options?.find(o=>o.text===listen)?.recording;
  return {...rest,kind,prompt:kind==='written'?'Listen and choose the word. 听音选词。':'Listen and choose the matching sound. 听音选择。',listen,recording};
 }
 // An optional image is not necessary for already-complete audio/text prompts.
 return rest;
}
