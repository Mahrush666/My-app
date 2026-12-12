import {beehiveActivityAllowed} from './beehive-activities';
import {isListeningSentenceLesson} from './sentence-lesson';
import {isSentenceLesson} from './sentence-lesson';
import type {ActivityId} from './unit-activities';
import type {Lesson} from '../github-pages/lessons';
export function supportsActivity(activity:ActivityId,lesson:Pick<Lesson,'words'|'videos'|'story'|'readings'|'readingStory'|'sentencePractice'>&{id?:string;allowedActivities?:ActivityId[]}){
 if(lesson.id==='pu1-u8-reading-p1'&&!['look-listen','sound-picture','picture-listen','word-choice','word-sound','sound-word'].includes(activity))return false;
 if(activity==='dungeon')return lesson.words.length>=4&&beehiveActivityAllowed(lesson.id,'reactor')&&(!lesson.allowedActivities||lesson.allowedActivities.some(a=>['reactor','word-choice','sound-picture','picture-listen','word-sound','sound-word'].includes(a)));
 if(!beehiveActivityAllowed(lesson.id,activity))return false;
 if(lesson.allowedActivities&&!lesson.allowedActivities.includes(activity))return false;
 if(isSentenceLesson(lesson.id))return ['look-listen','word-choice','sound-picture','sentence-build'].includes(activity)&&lesson.words.length>0;
 if(activity==='sentence-build')return isListeningSentenceLesson(lesson.id)&&Boolean(lesson.sentencePractice?.length);
 if(activity==='spell'&&lesson.id?.startsWith('pu1-'))return (lesson.id.includes('-vocabulary')||lesson.id.startsWith('pu1-extra-spelling-'))&&lesson.words.length>0;
 if(activity==='story-quiz')return Boolean(lesson.readingStory?.questions.length);
 if(activity==='story-order')return Boolean(lesson.readingStory?.orders.length);
 if(activity==='sentence-speak')return Boolean(lesson.sentencePractice?.length)||lesson.words.some(w=>w.sentence?.trim().split(/\s+/).length>1);
 if(activity==='word-sound'||activity==='sound-word')return lesson.words.length>=4;
 if(activity==='video')return Boolean(lesson.videos?.length);
 if(activity==='story')return Boolean(lesson.story);
 if(activity==='reading')return Boolean(lesson.readingStory?.scenes.length)||lesson.readings.length>0;
 if(activity==='picture-listen'||activity==='picture-speak')return lesson.words.length>0&&lesson.words.every(w=>Boolean(w.picture||w.icon||(activity==='picture-listen'&&w.pictureListening?.image)));
 if(activity==='look-listen')return lesson.words.length>0&&lesson.words.every(w=>w.picture);
 if(activity==='sound-picture')return lesson.words.length>=4&&lesson.words.every(w=>w.picture);
 if(activity==='yes-no')return lesson.words.length>=2&&lesson.words.every(w=>w.picture)&&lesson.words.some(w=>w.action);
 return lesson.words.length>0;
}
