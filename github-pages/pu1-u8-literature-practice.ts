import type {Lesson} from './lessons';
import readingStory from '../lib/pu1-u8-literature-practice.json';

// Workbook, discussion and retelling activities from the teacher-supplied Unit 8 slides.
// A separate lesson preserves completion history for the existing story questions.
export const powerUp1Unit8LiteraturePractice:Lesson={
 id:'pu1-u8-literature-practice',book:'Power Up 1',
 title:'Unit 8 · Story classwork · The clock on the wall',
 unit:{id:'pu1-u8',number:8,title:'Unit 8 · At home'},
 lessonTitle:'Story classwork · The clock on the wall',defaultAge:'6–12',
 defaultActivities:['story-quiz'],allowedActivities:['story-quiz'],
 words:[],readings:[],readingStory,
};
