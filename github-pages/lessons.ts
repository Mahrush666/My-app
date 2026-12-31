import {kellySit} from './kelly-sit';
import {tripLessons} from './act3-trip';
import {powerUp1Unit8LiteraturePractice} from './pu1-u8-literature-practice';
import {bobBooksSet1Dot} from './bob-books-set1-dot';
import {act3Unit8Story} from './act3-u8-story';
import {act3Unit8Lesson21} from './act3-u8-ordering';
import {act3Unit3Extra} from './act3-u3-extra';
import {powerUp1ExtraCOrK,powerUp1ExtraKOrCk} from './pu1-spelling-extras';
import {play2Unit5Lesson1,play2Unit5Lesson2} from './play2-u5';
import {powerUp1Unit8ReadingPart1} from './pu1-u8-reading-p1';
import {starterUnit9Lesson4} from './pu-starter-u9-lesson4';
import {starterUnit9Lesson3} from './pu-starter-u9-lesson3';
import {phonicsBasicsPairs} from './phonics-basics';
import {sportsActionsDungeon} from './sports-actions-dungeon';
import {play1Unit5Lesson1,play1Unit5Lesson2} from './play1-u5';
import {act3Unit8Lesson1,act3Unit8Lesson2} from './act3-u8';
import {act3Unit7Lesson5} from './act3-u7-lesson5';
import {smartPhonics2Unit4} from './smart-phonics2-u4';
import {smartPhonics2Unit5} from './smart-phonics2-u5';
import {smartPhonics2Unit6} from './smart-phonics2-u6';
import {smartPhonics2CvcTest} from './smart-phonics2-cvc-test';
import {aiCourseLesson1} from './ai-course-lesson1';
import {myPalsBasicNumbers,myPalsTeenNumbers} from './my-pals-basic-numbers';
import {starterUnit9Lesson1} from './pu-starter-u9-lesson1';
import {starterUnit9Lesson2} from './pu-starter-u9-lesson2';
import {play2Unit4Lesson3,play2Unit4MonsterWorkshop} from './play2-u4-lesson3';
import {act2Unit9Lessons} from './act2-u9';
import {act2Unit8Lesson3} from './act2-u8-lesson3';
import {act2Unit8Lesson2} from './act2-u8-lesson2';
import {powerUp1Unit2Lesson5} from './pu1-u2-lesson5';
import {powerUp1Unit2Lesson4} from './pu1-u2-lesson4';
import {powerUp1Unit2Lesson3} from './pu1-u2-lesson3';
import {starterUnit8Weather} from './pu-starter-u8-lesson6';
import {smartPhonics2Unit3} from './smart-phonics2-u3';
import {act3Unit7Lesson3} from './act3-u7-lesson3';
import {act3Unit7Lesson4} from './act3-u7-lesson4';
import {act3Unit7Lesson41} from './act3-u7-lesson4-1';
import {beehive1Unit4} from './beehive1-u4';
import {powerUp1Unit2Lesson2} from './pu1-u2-lesson2';
import {powerUp1Unit2Vocabulary} from './pu1-u2-vocabulary1';
import {powerUp1Unit8Lesson5} from './pu1-u8-lesson5';
import {powerUp1Unit8Lesson4} from './pu1-u8-lesson4';
import {powerUp1Unit8Lesson3} from './pu1-u8-lesson3';
import {unit8Lesson3} from './pu-starter-u8-lesson3';
import {play2Unit4Lesson21} from './play2-u4-lesson2-1';
import {play2Unit4Lesson2} from './play2-u4-lesson2';
import {play2Unit4Lesson1} from './play2-u4-lesson1';
import {powerUp1Unit8Lesson2} from './pu1-u8-lesson2';
import {powerUp1Unit7Lesson5} from './pu1-u7-lesson5';
import {powerUp1Unit7Lesson4} from './pu1-u7-lesson4';
import {powerUp1Unit7Lesson3} from './pu1-u7-lesson3';
import {powerUp1Unit7Lesson2} from './pu1-u7-lesson2';
import {powerUp1Unit8Vocabulary} from './pu1-u8-vocabulary1';
import {smartPhonics2Unit2} from './smart-phonics2-u2';
import {smartPhonics2Unit1} from './smart-phonics2-u1';
import {powerUp1Unit9Vocabulary2} from './pu1-u9-vocabulary2';
import {powerUp1Unit9CrossCurricular} from './pu1-u9-cross-curricular';
import {powerUp1Unit9Story} from './pu1-u9-story';
import {powerUp1Unit9Vocabulary} from './pu1-u9-vocabulary1';
import {powerUp1Unit9Reading} from './pu1-u9-reading';
import type {IllustratedReading} from '../lib/illustrated-reading';
import {powerUp1Unit7Vocabulary} from './pu1-u7-vocabulary1';
import {unit8Lesson2} from './pu-starter-u8-lesson2';
import {unit8Lesson1} from './pu-starter-u8-lesson1';
import type {LessonVideo} from '../lib/lesson-video';
import {youngActivities} from '../lib/unit-activities';
import {queenOfTheRiver} from './queen-of-the-river';
import type {PictureStory} from '../lib/picture-story';
import type {ActivityId} from '../lib/unit-activities';
import type { Word } from '../app/words';
import type { ReadingPassage } from '../lib/classroom-types';
export type Lesson = { tags?:import("../lib/lesson-tags").LessonTag[]; id: string; book: string; title: string; unit?:{id:string;number:number;title:string;extra?:boolean}; lessonTitle?:string; words: Word[]; readings: ReadingPassage[]; story?:PictureStory; readingStory?:IllustratedReading; videos?:LessonVideo[]; sentencePractice?:import('../lib/sentence-practice').SentencePractice[]; defaultAge?:string; defaultActivities?:ActivityId[]; allowedActivities?:ActivityId[] };
const actionWords: Word[] = [
 ['climb','爬','🧗'],['swim','游泳','🏊'],['walk','走','🚶'],['jump','跳','🤸'],['run','跑','🏃'],
].map(([en,zh,icon])=>({id:'pu-starter-u7-'+en,en,zh,icon,picture:'lessons/pu-starter-u7-lesson1/'+en+'.webp',category:'Free time',sentence:'I can '+en+'.'}));
export const lessons: Lesson[] = ([
 kellySit,
 phonicsBasicsPairs,
 bobBooksSet1Dot,
 sportsActionsDungeon,
 play1Unit5Lesson1,
 play1Unit5Lesson2,
 aiCourseLesson1,
 act2Unit8Lesson2,
 act2Unit8Lesson3,
 ...act2Unit9Lessons,
 act3Unit3Extra,
 ...tripLessons,
 act3Unit7Lesson3,
 act3Unit7Lesson4,
 act3Unit7Lesson41,
 act3Unit7Lesson5,
 act3Unit8Lesson1,act3Unit8Lesson2,act3Unit8Lesson21,act3Unit8Story,
 play2Unit4Lesson1,
 play2Unit4Lesson2,
 play2Unit4Lesson21,
 play2Unit4Lesson3,
 play2Unit4MonsterWorkshop,
 play2Unit5Lesson1,play2Unit5Lesson2,
 ...beehive1Unit4,
 smartPhonics2Unit1,
 smartPhonics2Unit2,
 smartPhonics2Unit3,
 smartPhonics2Unit4,
 smartPhonics2Unit5,
 smartPhonics2Unit6,
 smartPhonics2CvcTest,
 myPalsBasicNumbers,
 myPalsTeenNumbers,
 powerUp1Unit2Vocabulary,
 powerUp1Unit2Lesson2,
 powerUp1Unit2Lesson3,
 powerUp1Unit2Lesson4,
 powerUp1Unit2Lesson5,
 powerUp1Unit7Vocabulary,
 powerUp1Unit7Lesson2,
 powerUp1Unit7Lesson3,
 powerUp1Unit7Lesson4,
 powerUp1Unit7Lesson5,
 powerUp1Unit8Vocabulary,
 powerUp1Unit8Lesson2,
 powerUp1Unit8Lesson3,
 powerUp1Unit8Lesson4,
 powerUp1Unit8ReadingPart1,
 powerUp1ExtraCOrK,powerUp1ExtraKOrCk,
 powerUp1Unit8Lesson5,
 powerUp1Unit8LiteraturePractice,
 powerUp1Unit9Vocabulary,
 powerUp1Unit9Reading,
 powerUp1Unit9Story,
 powerUp1Unit9Vocabulary2,
 powerUp1Unit9CrossCurricular,
 unit8Lesson1,
 unit8Lesson2,
 unit8Lesson3,
 starterUnit8Weather,
 starterUnit9Lesson1,
 starterUnit9Lesson2,
 starterUnit9Lesson3,
 starterUnit9Lesson4,
 {id:'pu-starter-u7-lesson1',book:'Power up Starter',title:'Unit 7 · Lesson 1 · Free time',unit:{id:'pu-starter-u7',number:7,title:'Unit 7 · Free time'},lessonTitle:'Lesson 1 · Actions',words:actionWords,readings:[],videos:[{title:'Action chant',src:'lessons/pu-starter-u7-lesson1/action-chant.mp4',poster:'lessons/pu-starter-u7-lesson1/jump.webp'}],defaultActivities:['video','picture-listen']},
 {id:'pu-starter-u7-reading',book:'Power up Starter',title:'Unit 7 · Reading',unit:{id:'pu-starter-u7',number:7,title:'Unit 7 · Free time'},lessonTitle:'Reading · Queen of the River',words:[],readings:[],story:queenOfTheRiver,defaultActivities:['story']},
] satisfies Lesson[]).map((l:Lesson)=>l.book==='Power up Starter'?{...l,defaultAge:'3–5',defaultActivities:l.defaultActivities||youngActivities}:l.book==='Power Up 1'&&l.id.includes('-vocabulary')?{...l,defaultActivities:[...new Set<ActivityId>(['spell','word-choice',...(l.defaultActivities||[]).filter(a=>!['picture-listen','sound-picture'].includes(a))])]}:l);
