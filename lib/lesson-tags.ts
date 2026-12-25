import type {Lesson} from '../github-pages/lessons';
import type {UnitSettings} from './unit-activities';
export const lessonTags=['vocab','grammar','reading','phonics'] as const;
export type LessonTag=typeof lessonTags[number];
export function tagsForLesson(lesson:Lesson,settings?:UnitSettings):LessonTag[]{
 if(settings?.tags)return settings.tags;
 if(lesson.tags)return lesson.tags;
 const tags:LessonTag[]=[];
 if(lesson.words.some(w=>!/[.!?]/.test(w.en)&&w.en.trim().split(/\s+/).length<=3))tags.push('vocab');
 if(lesson.sentencePractice?.length)tags.push('grammar');
 if(lesson.readingStory||lesson.story||lesson.readings?.length)tags.push('reading');
 return tags.length?tags:['vocab'];
}
export const readingActivities=['reading','story','story-quiz','story-order'] as const;
export function isReadingHomework(lesson:Lesson,activities:string[],settings?:UnitSettings){
 return activities.some(a=>readingActivities.some(r=>r===a)) ||
 tagsForLesson(lesson,settings).includes('reading')&&activities.includes('video')&&Boolean(lesson.videos?.some(v=>v.kind==='story'));
}
export function vocabularyWords(lesson:Lesson,settings?:UnitSettings){
 if(!tagsForLesson(lesson,settings).includes('vocab'))return [];
 return lesson.words.filter(w=>!/[.!?]/.test(w.en)&&w.en.trim().split(/\s+/).length<=3&&!w.pictureListening);
}
export const dailyVocabularyActivities=['spell','word-choice','sound-picture','picture-listen','word-sound','sound-word','reactor','dungeon'];

