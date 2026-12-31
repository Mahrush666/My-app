import type {Lesson} from './lessons';

const root='lessons/kelly-sit/';
const id='kelly-sit';
const lines=[
 ['Hey! Sit down!', '嘿！坐下！'],
 ['Sally, be quiet!', '萨莉，安静！'],
 ['Boys, clean up!', '男孩子们，收拾一下！'],
 ["I'm sorry, Mrs. Kelly.", '对不起，凯利老师。'],
 ['Me too.', '我也是。'],
 ["That's okay.", '没关系。'],
 ['Open your book, everyone.', '大家把书打开。'],
];
const words=lines.map(([en,zh],i)=>({
 id:id+'-'+i,en,zh,icon:'',category:'Classroom English',
 picture:root+i+'.jpg',recording:root+i+'.mp3',
 sentence:en,sentenceRecording:root+i+'.mp3',
}));
const activities:NonNullable<Lesson['defaultActivities']>=['video','look-listen','sound-picture','picture-listen','sentence-speak'];
export const kellySit:Lesson={
 id,book:"Miss Kelly's class",title:'Sit Down!',lessonTitle:'Sit Down!',
 unit:{id:'kelly-classroom',number:1,title:'Classroom English'},
 videos:[{title:"Mrs. Kelly’s Class · Chapter 5 · Sit Down! · Little Fox",kind:'story',src:root+'story.mp4',poster:root+'cover.jpg'}],
 words,readings:[],defaultAge:'3–5',defaultActivities:activities,
 allowedActivities:[...activities,'word-choice'],
 sentencePractice:words.map(w=>({id:w.id+'-say',text:w.en,picture:w.picture,recording:w.recording,hideWritten:true})),
};
