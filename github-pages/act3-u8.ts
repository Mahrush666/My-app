import type {Lesson} from './lessons';
import type {IllustratedReading} from '../lib/illustrated-reading';
import rawRecordings from '../lib/act3-u8-recordings.json';
const recordings:Record<string,string>=rawRecordings;

const base='lessons/act3-u8/';
export const restaurantFoods=[
 {key:'cupcakes',name:'cupcakes',single:'cupcake',zh:'纸杯蛋糕',countable:true},
 {key:'sandwiches',name:'sandwiches',single:'sandwich',zh:'三明治',countable:true},
 {key:'oranges',name:'oranges',single:'orange',zh:'橙子',countable:true},
 {key:'ice-cream',name:'ice cream',single:'ice creams',zh:'冰淇淋',countable:false},
 {key:'donuts',name:'donuts',single:'donut',zh:'甜甜圈',countable:true},
 {key:'salad',name:'salad',single:'salads',zh:'沙拉',countable:false},
 {key:'soup',name:'soup',single:'soups',zh:'汤',countable:false},
 {key:'rice',name:'rice',single:'rices',zh:'米饭',countable:false},
 {key:'noodles',name:'noodles',single:'noodle',zh:'面条',countable:true},
 {key:'hamburgers',name:'hamburgers',single:'hamburger',zh:'汉堡包',countable:true},
 {key:'bananas',name:'bananas',single:'banana',zh:'香蕉',countable:true},
];
const picture=(key:string)=>base+key+'.webp';
const like=(name:string)=>`I like ${name}.`;
const unit={id:'act3-u8',number:8,title:'Unit 8 · Going to the restaurant'};
const firstFoods=restaurantFoods.slice(0,5);
const secondFoods=[...restaurantFoods.slice(5),...firstFoods];
const word=(food:typeof restaurantFoods[number],lesson:number)=>({
 id:`act3-u8-l${lesson}-`+food.key,en:food.name,zh:food.zh,icon:'',
 picture:picture(food.key),category:'Food',sentence:like(food.name),
 recording:recordings[food.name],sentenceRecording:recordings[like(food.name)],
});
const speaking=(foods:typeof restaurantFoods,lesson:number)=>foods.map(food=>({
 id:`act3-u8-l${lesson}-say-`+food.key,text:like(food.name),picture:picture(food.key),
 prompt:'What do you like to eat?',recording:recordings[like(food.name)],promptRecording:recordings['What do you like to eat?'],
}));
const preferenceStory:IllustratedReading={
 title:'What do you like to eat?',recordings,
 audio:'lesson-audio/act3-u8/jenny-v2/lesson-1-dialogue.mp3',audioLabel:'Listen to the dialogue 听对话',
 scenes:[
  {id:'act3-u8-l1-cupcakes',label:'I like cupcakes',image:picture('cupcakes'),full:['What do you like to eat?','I like cupcakes.'],easy:['What do you like to eat?','I like cupcakes.']},
  {id:'act3-u8-l1-ice-cream',label:'I like ice cream',image:picture('ice-cream'),full:['How about you?','I like ice cream.'],easy:['How about you?','I like ice cream.']},
 ],
 questions:firstFoods.map((food,i)=>{
  const options=[food,...firstFoods.filter(x=>x.key!==food.key).slice(0,3)];const rotated=[...options.slice(i%4),...options.slice(0,i%4)];
  return {id:'act3-u8-l1-listen-'+food.key,scene:'act3-u8-l1-cupcakes',text:like(food.name),options:rotated.map(f=>f.name),optionImages:rotated.map(f=>picture(f.key)),answer:rotated.findIndex(f=>f.key===food.key),explanation:like(food.name),listenOnly:true};
 }),orders:[],
};
export const act3Unit8Lesson1:Lesson={
 id:'act3-u8-lesson1',book:'ACT3',title:'Unit 8 · Lesson 1 · What do you like to eat?',unit,
 lessonTitle:'Lesson 1 · Food likes',defaultAge:'6–12',
 defaultActivities:['look-listen','sound-picture','picture-listen','reading','story-quiz','sentence-speak'],
 allowedActivities:['look-listen','sound-picture','picture-listen','word-choice','word-sound','sound-word','reading','story-quiz','sentence-speak'],
 words:firstFoods.map(f=>word(f,1)),sentencePractice:speaking(firstFoods,1),readings:[],readingStory:preferenceStory,
};
const sorting:IllustratedReading['questions']=secondFoods.map(food=>({
 id:'act3-u8-l2-sort-'+food.key,scene:'act3-u8-l2-order',text:'Countable or uncountable?',
 picture:picture(food.key),options:['Countable','Uncountable'],answer:food.countable?0:1,
 explanation:like(food.name),
 mission:{kind:'food-sort',object:picture(food.key),model:food.name,audio:recordings[food.name]},
}));
// The task matches a spoken model, rather than declaring every alternate food/portion reading ungrammatical.
const sentences:IllustratedReading['questions']=secondFoods.map((food,i)=>({
 id:'act3-u8-l2-listen-'+food.key,scene:'act3-u8-l2-order',text:like(food.name),
 picture:picture(food.key),options:i%2?[like(food.single),like(food.name)]:[like(food.name),like(food.single)],
 answer:i%2?1:0,explanation:like(food.name),listenOnly:true,
 mission:{kind:'food-sentence',object:picture(food.key),model:food.name},
}));
const newFoods=secondFoods.filter(f=>['salad','soup','rice','noodles','hamburgers'].includes(f.key));
const orders:IllustratedReading['questions']=newFoods.map((food,i)=>{
 const options=[food,...secondFoods.filter(x=>x.key!==food.key).slice(0,3)];const rotated=[...options.slice(i%4),...options.slice(0,i%4)];
 return {id:'act3-u8-l2-order-'+food.key,scene:'act3-u8-l2-order',text:`Can I have some ${food.name}, please?`,options:rotated.map(f=>f.name),optionImages:rotated.map(f=>picture(f.key)),answer:rotated.findIndex(f=>f.key===food.key),explanation:`Can I have some ${food.name}, please?`,listenOnly:true};
});
const restaurantStory:IllustratedReading={
 title:'At the restaurant',recordings,quizTitle:'Food practice 食物练习',quizInstruction:'Listen, choose and say. 听一听，选一选，说一说。',
 roundIntro:'Sort foods, listen for the right sentence, then order politely. Practise one round at a time. 先分类，再听句子，最后练习点餐；可以分次完成。',
 audio:'lesson-audio/act3-u8/jenny-v2/lesson-2-dialogue.mp3',audioLabel:'Listen to the restaurant dialogue 听餐厅对话',
 scenes:[
  {id:'act3-u8-l2-welcome',label:'Welcome to the restaurant',image:picture('restaurant-welcome'),full:['Welcome!','Hello!'],easy:['Welcome!','Hello!']},
  {id:'act3-u8-l2-order',label:'Ordering a hamburger',image:picture('restaurant-order'),full:['What do you want to eat?','Can I have a hamburger, please?'],easy:['What do you want to eat?','Can I have a hamburger, please?']},
  {id:'act3-u8-l2-thanks',label:'Here you are',image:picture('restaurant-serve'),full:['Here you are.','Thank you.'],easy:['Here you are.','Thank you.']},
 ],
 questions:[...sorting,...sentences,...orders],orders:[],
 rounds:[
  {id:'act3-u8-l2-sort',title:'Sort the food 食物分类',questionIds:sorting.map(q=>q.id)},
  {id:'act3-u8-l2-sentences',title:'Listen: I like… 听句子',questionIds:sentences.map(q=>q.id)},
  {id:'act3-u8-l2-orders',title:'Order food 礼貌点餐',questionIds:orders.map(q=>q.id)},
 ],
};
export const act3Unit8Lesson2:Lesson={
 id:'act3-u8-lesson2',book:'ACT3',title:'Unit 8 · Lesson 2 · Countable and uncountable food',unit,
 lessonTitle:'Lesson 2 · Food sorting and restaurant dialogue',defaultAge:'6–12',
 defaultActivities:['look-listen','reading','story-quiz','sentence-speak'],
 allowedActivities:['look-listen','sound-picture','picture-listen','word-choice','word-sound','sound-word','reading','story-quiz','sentence-speak'],
 words:secondFoods.map(f=>word(f,2)),sentencePractice:speaking(secondFoods,2),readings:[],readingStory:restaurantStory,
};
