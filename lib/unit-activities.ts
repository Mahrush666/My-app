import {beehiveActivities,beehiveContextDefaults,beehiveLessonNumber} from './beehive-activities';
const definedActivityOptions = [
 ['video','🎵','Watch & listen · Lesson media','Listen to original recordings or watch a story, song or chant from the lesson.'],
 ['story','🎧','Watch & listen · Story pictures','Pre-readers. Story pictures with the original lesson audio.'],
 ['picture-speak','🎤','Flashcards · Picture → say the word','Ages 3–5. Speaking cards with spaced repetition.'],
 ['look-listen','👀','Look & listen · Picture cards','Pre-readers. Explore pictures and hear the lesson sentences.'],
 ['sound-picture','🖼️','Flashcards · Listen → choose the picture','Pre-readers. Hear a sentence and choose its picture. Spaced repetition.'],
 ['yes-no','✅','Listen · Yes or no','Pre-readers. Look at a picture, hear a question and choose yes or no.'],
 ['picture-listen','🔊','Flashcards · Picture → choose the sound','Ages 3–5. Listening cards with spaced repetition.'],
 ['word-sound','🔊','Read → choose the sound · 读词选音','Read a word, listen to choices, and select its pronunciation.'],
 ['sound-word','🔤','Listen → choose the word · 听音选词','Hear a word and choose its written spelling.'],
 ['sentence-build','🧩','Build the sentence · 组句子','Listen to a sentence or look at a picture, then arrange whole words in order.'],
 ['sentence-speak','🎤','Sentence speaking · 说句子','Listen and say full sentences. Checked on the device.'],
 ['lesson','✨','Guided lesson','Listening, spelling, sentences and reading.'],
 ['cards','📚','Flashcards · Read & recall','Ages 6–12. Read the word and review with spaced repetition.'],
 ['word-choice','🔤','Flashcards · Choose the written word','Ages 6–12. Match a picture or sound to a written word.'],
 ['story-quiz','❓','Story · Questions','Choose answers about the illustrated story.'],
 ['story-order','🖼️','Story · Picture order','Put the story pictures in order.'],
 ['reading','📖','Read & listen','Read illustrated paragraphs and listen to the story.'],
 ['dungeon','🏰','Word Dungeon · 单词地牢','Explore a dungeon and answer questions using the selected lesson words.'],
 ['reactor','🏹','Word Reactor','Action game with written word questions.'],
 ['match','🧩','Word Match','Match English and Chinese words.'],
 ['spell','🔤','Spelling · Build the word','Five steps: copy, fill gaps, then spell independently. Three words per round.'],
 ['ward','🛡️','Word Guardians','Action game with written questions.'],
 ['sprint','⭐','Star Sprint','Action game with written questions.'],
] as const;
export type ActivityId = typeof definedActivityOptions[number][0];
// Keep the speaking format in source for later, but exclude it from this release.
export const activityOptions = definedActivityOptions.filter(a=>a[0]!=='picture-speak');
export function enabledActivities(activities: ActivityId[]): ActivityId[] {return [...new Set(activities.filter(a=>a!=='picture-speak'))];}
export type UnitSettings = { activities: ActivityId[]; age: string; tags?: import('./lesson-tags').LessonTag[] };
export type Settings = Record<string,UnitSettings>;
export const allActivities: ActivityId[] = activityOptions.map(a=>a[0]);
export const readerActivities: ActivityId[] = ['cards','word-choice','lesson','reading','reactor','match','spell','ward','sprint'];
export const youngActivities: ActivityId[] = ['picture-listen'];
export function validateSettings(input: unknown, ids: string[]): Settings {
 const output: Settings = {};
 if(!input || typeof input !== 'object')return output;
 for(const id of ids){const value=(input as Record<string,unknown>)[id] as Partial<UnitSettings>|undefined;
 if(value && Array.isArray(value.activities) && value.activities.length && value.activities.every(a=>definedActivityOptions.some(option=>option[0]===a))){
 const activities=enabledActivities(value.activities);
 // Old speaking-only links become listening practice instead of an empty lesson.
 if(!activities.length&&value.activities.includes('picture-speak'))activities.push('picture-listen');
 output[id]={activities:beehiveActivities(id,activities,beehiveContextDefaults[beehiveLessonNumber(id)]||activities),age:typeof value.age==='string'?value.age.slice(0,40):'',...(Array.isArray(value.tags)?{tags:[...new Set(value.tags.filter((t):t is import('./lesson-tags').LessonTag=>['vocab','grammar','reading','phonics'].includes(t)))]}:{})};
 }
 }return output;
}
export function settingsLink(settings: Settings, unit?: string){const url=new URL(location.href);url.hash='';url.searchParams.set('settings',JSON.stringify(settings));url.searchParams.set('student','1');if(unit)url.searchParams.set('unit',unit);else url.searchParams.delete('unit');url.searchParams.set('v','20261012-listening');return url.href;}
export function spokenMatch(transcript: string, expected: string){const normalize=(s:string)=>s.toLowerCase().replace(/[^a-z0-9\s']/g,' ').replace(/\s+/g,' ').trim().replace(/^(?:it's|it is|this is|that is) /,'').replace(/^(?:a|an|the) /,'');return normalize(transcript)===normalize(expected);}

export function configuredActivities(unit: string, shared: Settings, local: Settings, student: boolean, defaults: ActivityId[]=allActivities): ActivityId[] {return enabledActivities((student?shared[unit]:local[unit])?.activities || (student?[]:defaults));}
