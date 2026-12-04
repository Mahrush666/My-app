import type {Lesson} from './lessons';
import type {IllustratedReading} from '../lib/illustrated-reading';
import rawRecordings from '../lib/act3-u8-ordering-recordings.json';
const recordings:Record<string,string>=rawRecordings;
const foods=[{"key": "hamburger", "phrase": "a hamburger", "zh": "一个汉堡包", "article": "a", "noun": "hamburger", "wrong": "some hamburgers", "sentence": "Can I have a hamburger, please?", "question": "Can I have ___ hamburger, please?", "explanation": "Can I have a hamburger, please? 一个汉堡包。"}, {"key": "sandwich", "phrase": "a sandwich", "zh": "一个三明治", "article": "a", "noun": "sandwich", "wrong": "some sandwiches", "sentence": "Can I have a sandwich, please?", "question": "Can I have ___ sandwich, please?", "explanation": "Can I have a sandwich, please? 一个三明治。"}, {"key": "cupcakes", "phrase": "some cupcakes", "zh": "一些纸杯蛋糕", "article": "some", "noun": "cupcakes", "wrong": "a cupcakes", "sentence": "Can I have some cupcakes, please?", "question": "Can I have ___ cupcakes, please?", "explanation": "Can I have some cupcakes, please? 一些纸杯蛋糕。"}, {"key": "bananas", "phrase": "some bananas", "zh": "一些香蕉", "article": "some", "noun": "bananas", "wrong": "a bananas", "sentence": "Can I have some bananas, please?", "question": "Can I have ___ bananas, please?", "explanation": "Can I have some bananas, please? 一些香蕉。"}, {"key": "rice", "phrase": "some rice", "zh": "一些米饭", "article": "some", "noun": "rice", "wrong": "a rice", "sentence": "Can I have some rice, please?", "question": "Can I have ___ rice, please?", "explanation": "Can I have some rice, please? 一些米饭。"}, {"key": "soup", "phrase": "some soup", "zh": "一些汤", "article": "some", "noun": "soup", "wrong": "a some soup", "sentence": "Can I have some soup, please?", "question": "Can I have ___ soup, please?", "explanation": "Can I have some soup, please? 一些汤。"}, {"key": "salad", "phrase": "some salad", "zh": "一些沙拉", "article": "some", "noun": "salad", "wrong": "a some salad", "sentence": "Can I have some salad, please?", "question": "Can I have ___ salad, please?", "explanation": "Can I have some salad, please? 一些沙拉。"}, {"key": "noodles", "phrase": "some noodles", "zh": "一些面条", "article": "some", "noun": "noodles", "wrong": "a noodles", "sentence": "Can I have some noodles, please?", "question": "Can I have ___ noodles, please?", "explanation": "Can I have some noodles, please? 一些面条。"}];
const picture=(key:string)=>'lessons/act3-u8-ordering/'+key+'.webp';
const sentence=(phrase:string)=>`Can I have ${phrase}, please?`;
const prompt="Order the food in the picture.";
const choose="Choose the order that matches the picture. 选择与图片相符的点餐句子。";
const rule="One whole item: a hamburger, a sandwich. Several items or food like rice: some. 一个完整的可数食物用 a；多个食物或米饭等不可数食物用 some。";
const blanks:IllustratedReading['questions']=foods.map((f,i)=>({
 id:'act3-u8-l21-article-'+f.key,scene:'ordering-rule',picture:picture(f.key),
 text:f.question,options:i%2?['some','a']:['a','some'],answer:(i%2?['some','a']:['a','some']).indexOf(f.article),
 explanation:f.explanation,
}));
const choices:IllustratedReading['questions']=foods.map((f,i)=>{
 const correct=sentence(f.phrase),wrong=sentence(f.wrong),options=i%2?[wrong,correct]:[correct,wrong];
 return {id:'act3-u8-l21-sentence-'+f.key,scene:'ordering-rule',picture:picture(f.key),text:choose,options,answer:options.indexOf(correct),explanation:f.explanation};
});
const grammarReading:IllustratedReading['questions'][number]={
 id:'act3-u8-l21-grammar-reading',scene:'ordering-rule',text:'a or some? 用法小贴士',
 options:['I have read this 我已阅读'],answer:0,explanation:'',
 readingNote:{title:'a or some? 用法小贴士',sections:[
  {en:'a = one countable item. Use the singular: a banana, a hamburger, a sandwich.',zh:'a 表示一个可数的东西，后面用单数：a banana（一根香蕉）、a hamburger（一个汉堡包）、a sandwich（一个三明治）。'},
  {en:'some + plural countable nouns = several items: some bananas, some cupcakes, some sandwiches.',zh:'some + 可数名词复数，表示一些或几个：some bananas（一些香蕉）、some cupcakes（一些纸杯蛋糕）、some sandwiches（一些三明治）。'},
  {en:'some + uncountable food = an amount of food: some rice, some soup, some salad. Do not add -s to rice.',zh:'some + 不可数的食物名词，表示一些：some rice（一些米饭）、some soup（一些汤）、some salad（一些沙拉）。rice 不加 -s。'},
  {en:'Order politely: “Can I have a hamburger, please?” “Can I have some bananas, please?” “Can I have some rice, please?”',zh:'礼貌点餐：“请给我一个汉堡包，好吗？”“请给我一些香蕉，好吗？”“请给我一些米饭，好吗？”'},
  {en:'Remember: some works with both plural countable nouns and uncountable nouns. Before a vowel sound, use an for one item: an apple.',zh:'记住：some 既能用于可数名词复数，也能用于不可数名词。表示一个东西时，元音音素前用 an，例如 an apple（一个苹果）。'},
 ]},
};
const readingStory:IllustratedReading={
 title:'Can I have…?',recordings,quizTitle:'Ordering practice 点餐练习',
 quizInstruction:'Look at the food in the thought bubble. Order that food. 看想象泡泡里的食物，选择相应的点餐说法。',
 roundIntro:'Read the grammar tips, choose a or some, then choose the sentence for the picture. 先读语法小贴士，再练习 a / some，最后选择点餐句子。',
 scenes:[
  {id:'ordering-rule',label:'a or some? 用法提示',image:picture('hamburger'),full:[rule],easy:[rule]},
  ...foods.map(f=>({id:'order-'+f.key,label:f.phrase,image:picture(f.key),full:['What would you like?',sentence(f.phrase),'Here you are.','Thank you.'],easy:[sentence(f.phrase)]})),
 ],
 questions:[grammarReading,...blanks,...choices],orders:[],
 rounds:[{id:'grammar-reading',title:'Read the grammar tips 阅读语法小贴士',questionIds:[grammarReading.id]},{id:'a-some',title:'a or some? 选一选',questionIds:blanks.map(q=>q.id)},{id:'correct-order',title:'Choose the sentence 选择点餐句子',questionIds:choices.map(q=>q.id)}],
};
export const act3Unit8Lesson21:Lesson={
 id:'act3-u8-lesson2-1',book:'ACT3',title:'Unit 8 · Lesson 2.1 · Can I have…?',
 unit:{id:'act3-u8',number:8,title:'Unit 8 · Going to the restaurant'},lessonTitle:'Lesson 2.1 · Can I have…?',defaultAge:'6–12',
 defaultActivities:['look-listen','reading','story-quiz','sentence-speak'],
 allowedActivities:['look-listen','reading','story-quiz','sentence-speak'],
 words:foods.map(f=>({id:'act3-u8-l21-'+f.key,en:f.phrase,zh:f.zh,icon:'',picture:picture(f.key),category:'Restaurant requests',sentence:sentence(f.phrase),recording:recordings[f.phrase],sentenceRecording:recordings[sentence(f.phrase)]})),
 sentencePractice:foods.map(f=>({id:'act3-u8-l21-say-'+f.key,text:sentence(f.phrase),picture:picture(f.key),prompt,hideWritten:true,recording:recordings[sentence(f.phrase)],promptRecording:recordings[prompt]})),
 readings:[],readingStory,
};
