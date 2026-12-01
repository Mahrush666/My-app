import type {Word} from '../app/words';
export type SentencePractice={id:string;text:string;picture?:string;prompt?:string;hideWritten?:boolean;starter?:string;recording?:string;promptRecording?:string};
export function sentencePracticeWords(sentences:SentencePractice[]):Word[]{return sentences.map(s=>({id:s.id,en:s.text,sentence:s.text,recording:s.recording,speakingPromptRecording:s.promptRecording,zh:'',icon:'',picture:s.picture,speakingPrompt:s.prompt,speakingStarter:s.starter,hideWritten:s.hideWritten,category:'Sentence reading'}))}
