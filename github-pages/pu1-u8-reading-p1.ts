import type {Lesson} from './lessons';

const entries=[
 ['ugly-old-ball','ugly old ball','又旧又难看的球','Rob finds an ugly old ball in the box.'],
 ['nice-thing-to-do',"That's a nice thing to do.",'那样做真不错。',"Sue says, That's a nice thing to do."],
 ['throw','throw','扔；投掷','I can throw the ball to you.'],
 ['catch','catch','接住','We can catch the ball.'],
 ['bounce','bounce','弹起；拍（球）','Bounce it on the floor!'],
 ['kick','kick','踢','Then catch it, and kick it for fun.'],
 ['hit','hit','击中；碰撞','Oh no! The ball hits the clock.'],
 ['down-comes','down comes','掉下来；落下来','Down comes the clock to the floor.'],
 ['worry','worry','担心',"Rob is sorry. Sue says, Don't worry."],
 ['point-at','point at','指向','She points at the clock.'],
 ['good-day','good day','美好的一天',"Today's a good day. It's OK!"],
];
export const powerUp1Unit8ReadingPart1:Lesson={
 id:'pu1-u8-reading-p1',book:'Power Up 1',
 title:'Unit 8 · Reading p.1 · The clock on the wall · Story words',
 unit:{id:'pu1-u8',number:8,title:'Unit 8 · At home'},
 lessonTitle:'Reading p.1 · The clock on the wall · Story words',defaultAge:'6–12',
 defaultActivities:['look-listen','sound-picture','picture-listen','word-choice','sound-word'],
 allowedActivities:['look-listen','sound-picture','picture-listen','word-choice','word-sound','sound-word'],
 words:entries.map(([key,en,zh,sentence])=>({
  id:'pu1-u8-rp1-'+key,en,zh,sentence,icon:'',category:'The clock on the wall · Story words',
  picture:'lessons/pu1-u8-reading-p1/'+key+'.webp',
  recording:'lesson-audio/pu1-u8-reading-p1/'+key+'.mp3',
 })),readings:[],
};
