import type {Lesson} from './lessons';
import type {IllustratedReading} from '../lib/illustrated-reading';

// Three independent checks per unit: decoding, sound-to-print, and spelling.
// These are original assessment prompts based on the short-vowel word lists.
const checks = [
 {unit:1,read:['ram','ham','ram','jam'],listen:['map','map','nap','cap'],build:'cap'},
 {unit:2,read:['cat','hat','cat','bat'],listen:['fan','can','fan','man'],build:'hat'},
 {unit:3,read:['bed','red','bed','pen'],listen:['net','vet','net','wet'],build:'hen'},
 {unit:4,read:['pig','pig','wig','pin'],listen:['lid','kid','lid','bib'],build:'fin'},
 {unit:5,read:['sit','hit','sit','six'],listen:['lip','hip','dip','lip'],build:'mix'},
 {unit:6,read:['dog','log','dog','fox'],listen:['fox','box','fox','hop'],build:'pot'},
 {unit:7,read:['bug','mug','rug','bug'],listen:['cup','cup','pup','tub'],build:'rug'},
 {unit:8,read:['sun','run','sun','bun'],listen:['run','run','bun','sun'],build:'mud'},
] as const;
const choices=(items:readonly string[])=>items.slice(1);

const questions:IllustratedReading['questions']=checks.flatMap(({unit,read,listen,build})=>[
 {id:`sp2-cvc-u${unit}-read`,scene:'',text:read[0],options:choices(read),answer:choices(read).indexOf(read[0]),explanation:read[0]},
 {id:`sp2-cvc-u${unit}-listen`,scene:'',text:listen[0],options:choices(listen),answer:choices(listen).indexOf(listen[0]),explanation:listen[0]},
 // The student builds the word with letter tiles. The two options let the
 // existing homework checker record the result without trusting client scores.
 {id:`sp2-cvc-u${unit}-build`,scene:'',text:build,options:[build,'Needs another try'],answer:0,explanation:build},
]);

export const smartPhonics2CvcTest:Lesson={
 id:'smart-phonics2-cvc-test',book:'Smart Phonics 2',
 title:'Extra · CVC test · Units 1–8',
 unit:{id:'smart-phonics2-cvc-test-unit',number:9,title:'Extra · CVC test',extra:true},
 lessonTitle:'CVC test · All short vowels',defaultAge:'6–12',
 defaultActivities:['story-quiz'],allowedActivities:['story-quiz'],words:[],readings:[],
 readingStory:{title:'CVC test',quizTitle:'CVC test · 24 questions',scenes:[],questions,orders:[],
  recordings:{
   bug:'lesson-audio/sp2-cvc-test/bug.wav',
   bun:'lesson-audio/sp2-cvc-test/bun.wav',
   mud:'lesson-audio/sp2-cvc-test/mud.wav',
  }},
};
