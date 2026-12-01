import type {Lesson} from './lessons';
import type {IllustratedReading} from '../lib/illustrated-reading';
import rawRecordings from '../lib/play2-u5-recordings.json';
const recordings:Record<string,string>=rawRecordings;
const art=(key:string)=>'lessons/play2-u5/'+(key.startsWith('family-')?'relationships-v2/':'')+key;
const unit={id:'play2-u5',number:5,title:'Unit 5 · The People in My Family'};
export const familyMembers=[
 {key:'grandma',zh:'奶奶；外婆',name:'Rose'},
 {key:'grandpa',zh:'爷爷；外公',name:'Tom'},
 {key:'mother',zh:'妈妈',name:'Lily'},
 {key:'father',zh:'爸爸',name:'Dan'},
 {key:'sister',zh:'姐妹',name:'Eva'},
 {key:'brother',zh:'兄弟',name:'Leo'},
 {key:'uncle',zh:'叔叔；舅舅；伯伯；姑父；姨父',name:'Ben'},
 {key:'aunt',zh:'阿姨；姑姑；姨妈；婶婶；舅妈',name:'Ann'},
 {key:'cousin',zh:'堂兄弟姐妹；表兄弟姐妹',name:'Sam'},
];
export const jobs=[
 {key:'teacher',en:'teacher',zh:'老师',pronoun:'She',article:'a'},
 {key:'police-officer',en:'police officer',zh:'警察',pronoun:'He',article:'a'},
 {key:'doctor',en:'doctor',zh:'医生',pronoun:'He',article:'a'},
 {key:'vet',en:'vet',zh:'兽医',pronoun:'She',article:'a'},
 {key:'actor',en:'actor',zh:'演员',pronoun:'He',article:'an'},
 {key:'artist',en:'artist',zh:'艺术家；画家',pronoun:'She',article:'an'},
 {key:'dancer',en:'dancer',zh:'舞蹈演员',pronoun:'She',article:'a'},
 {key:'singer',en:'singer',zh:'歌手',pronoun:'She',article:'a'},
];
export const familyRelationships:Record<string,string>={
 grandma:"My grandma is my dad's mother.",
 grandpa:"My grandpa is my dad's father.",
 mother:"My mother is my father's wife.",
 father:"My father is my grandma's son.",
 sister:"My sister is my mother's daughter.",
 brother:"My brother is my mother's son.",
 uncle:"My uncle is my dad's brother.",
 aunt:"My aunt is my uncle's wife.",
 cousin:"My cousin is my uncle's son.",
};
const familySentence=(key:string)=>familyRelationships[key];
const jobSentence=(job:typeof jobs[number])=>`${job.pronoun} is ${job.article} ${job.en}.`;
const choices=<T,>(correct:T,items:T[],i:number)=>{const list=[correct,...items.filter(x=>x!==correct).slice(0,3)];return [...list.slice(i%4),...list.slice(0,i%4)]};
const familyListen:IllustratedReading['questions']=familyMembers.map((f,i)=>{
 const options=choices(f,familyMembers,i);
 return {id:'play2-u5-l1-listen-'+f.key,scene:'family-tree',text:familySentence(f.key),options:options.map(x=>x.key),optionImages:options.map(x=>art('family-'+x.key+'.svg')),answer:options.indexOf(f),explanation:familySentence(f.key),listenOnly:true};
});
const familyRelations:IllustratedReading['questions']=[
 ['parents','Who are Mia’s parents?',['Lily and Dan','Ben and Ann','Rose and Tom','Leo and Eva'],0,'Lily is Mia’s mother. Dan is Mia’s father.'],
 ['siblings','Who are Mia’s brother and sister?',['Ben and Ann','Leo and Eva','Rose and Tom','Lily and Dan'],1,'Leo is Mia’s brother. Eva is Mia’s sister.'],
 ['cousin','Who is Mia’s cousin?',['Tom','Dan','Ben','Sam'],3,'Sam is Mia’s cousin.'],
 ['grandparents','Who are Mia’s grandma and grandpa?',['Lily and Dan','Leo and Eva','Rose and Tom','Ben and Ann'],2,'Rose is Mia’s grandma. Tom is Mia’s grandpa.'],
 ['count','How many people are in this family tree?',['Six','Eight','Ten','Twelve'],2,'There are ten people in this family tree.'],
].map(([id,text,options,answer,explanation])=>({id:'play2-u5-l1-'+id,scene:'family-tree',picture:art('family-tree.svg'),text:text as string,options:options as string[],answer:answer as number,explanation:explanation as string}));
const familyStory:IllustratedReading={
 title:'Meet Mia’s family',recordings,quizTitle:'Family practice 家庭练习',quizInstruction:'Listen, look and choose. 听一听，看一看，选一选。',
 roundIntro:'Learn the family words, then explore Mia’s family tree. 先学家庭成员单词，再看米娅的家庭树。',
 audio:'lesson-audio/play2-u5/relationships-v2/lesson-1-introduction.mp3',audioLabel:'Listen to Mia’s introduction 听家庭介绍',
 scenes:[{id:'family-tree',image:art('family-tree.svg'),label:'Mia’s family tree',full:['Hello! My name is Mia.','This is my family.','There are ten people in this family tree.'],easy:['This is my family.']},...familyMembers.map(f=>({id:'family-'+f.key,image:art('family-'+f.key+'.svg'),label:'Mia’s '+f.key,full:[familySentence(f.key),`My ${f.key} is ${f.name}.`],easy:[familySentence(f.key)]}))],
 questions:[...familyListen,...familyRelations],orders:[],rounds:[{id:'family-words',title:'Family words 家庭成员',questionIds:familyListen.map(q=>q.id)},{id:'family-tree',title:'Explore the family tree 看家庭树',questionIds:familyRelations.map(q=>q.id)}],
};
const vocabularyActivities=['look-listen','sound-picture','picture-listen','word-choice','word-sound','sound-word','reading','story-quiz','sentence-speak','spell','reactor'] as const;
export const play2Unit5Lesson1:Lesson={
 id:'play2-u5-lesson1',book:'Play 2',title:'Unit 5 · Lesson 1 · The People in My Family',unit,lessonTitle:'Lesson 1 · My family',defaultAge:'6–12',
 defaultActivities:['look-listen','sound-picture','picture-listen','reading','story-quiz','sentence-speak'],allowedActivities:[...vocabularyActivities],
 words:familyMembers.map(f=>({id:'play2-u5-l1-'+f.key,en:f.key,zh:f.zh,icon:'',category:'Family',picture:art('family-'+f.key+'.svg'),sentence:familySentence(f.key),recording:recordings[f.key],sentenceRecording:recordings[familySentence(f.key)]})),
 sentencePractice:familyMembers.map(f=>({id:'play2-u5-l1-say-'+f.key,text:familySentence(f.key),picture:art('family-'+f.key+'.svg'),prompt:'How are they related?',recording:recordings[familySentence(f.key)],promptRecording:recordings['How are they related?']})),readings:[],readingStory:familyStory,
};
const jobListen:IllustratedReading['questions']=jobs.map((job,i)=>{const options=choices(job,jobs,i);return {id:'play2-u5-l2-listen-'+job.key,scene:'job-'+job.key,text:jobSentence(job),options:options.map(x=>x.en),optionImages:options.map(x=>art('job-'+x.key+'.webp')),answer:options.indexOf(job),explanation:jobSentence(job),listenOnly:true}});
const pronouns:IllustratedReading['questions']=jobs.map((job,i)=>{const correct=jobSentence(job),other=`${job.pronoun==='He'?'She':'He'} is ${job.article} ${job.en}.`;return {id:'play2-u5-l2-pronoun-'+job.key,scene:'job-'+job.key,picture:art('job-'+job.key+'.webp'),text:'Look at the person. Choose the sentence.',options:i%2?[other,correct]:[correct,other],answer:i%2?1:0,explanation:correct}});
const articles:IllustratedReading['questions']=jobs.map(job=>({id:'play2-u5-l2-article-'+job.key,scene:'job-'+job.key,picture:art('job-'+job.key+'.webp'),text:`${job.pronoun} is ___ ${job.en}.`,options:['a','an'],answer:job.article==='a'?0:1,explanation:jobSentence(job)}));
const introductions=[
 {key:'mother',job:'teacher',text:familySentence('mother')+' She is a teacher.'},
 {key:'father',job:'police-officer',text:familySentence('father')+' He is a police officer.'},
 {key:'uncle',job:'doctor',text:familySentence('uncle')+' He is a doctor.'},
 {key:'aunt',job:'artist',text:familySentence('aunt')+' She is an artist.'},
];
const jobStory:IllustratedReading={
 title:'Family and jobs',recordings,quizTitle:'Jobs practice 职业练习',quizInstruction:'Look, listen and choose. 看一看，听一听，选一选。',
 roundIntro:'Practise job words, he or she, and a or an. 分回合练习职业、he/she 和 a/an。',
 audio:'lesson-audio/play2-u5/relationships-v2/lesson-2-introduction.mp3',audioLabel:'Listen to the family and jobs examples 听家庭与职业示范',
 scenes:[...jobs.map(job=>({id:'job-'+job.key,image:art('job-'+job.key+'.webp'),label:job.en,full:[jobSentence(job)],easy:[jobSentence(job)]})),...introductions.map(x=>({id:'intro-'+x.key,image:art('intro-'+x.key+'.svg'),label:'Introducing my '+x.key,full:[familySentence(x.key),x.text.slice(familySentence(x.key).length+1)],easy:[x.text]}))],
 questions:[...jobListen,...pronouns,...articles],orders:[],rounds:[{id:'job-listen',title:'Listen and choose a job 听音选职业',questionIds:jobListen.map(q=>q.id)},{id:'job-pronouns',title:'He or she? 他还是她？',questionIds:pronouns.map(q=>q.id)},{id:'job-articles',title:'A or an? 选择 a/an',questionIds:articles.map(q=>q.id)}],
};
export const play2Unit5Lesson2:Lesson={
 id:'play2-u5-lesson2',book:'Play 2',title:'Unit 5 · Lesson 2 · Family and jobs',unit,lessonTitle:'Lesson 2 · Family and jobs',defaultAge:'6–12',
 defaultActivities:['look-listen','sound-picture','picture-listen','reading','story-quiz','sentence-speak'],allowedActivities:[...vocabularyActivities],
 words:jobs.map(job=>({id:'play2-u5-l2-'+job.key,en:job.en,zh:job.zh,icon:'',category:'Jobs',picture:art('job-'+job.key+'.webp'),sentence:jobSentence(job),recording:recordings[job.en],sentenceRecording:recordings[jobSentence(job)]})),
 sentencePractice:[...jobs.map(job=>({id:'play2-u5-l2-say-'+job.key,text:jobSentence(job),picture:art('job-'+job.key+'.webp'),prompt:job.pronoun==='He'?'What does he do?':'What does she do?',recording:recordings[jobSentence(job)],promptRecording:recordings[job.pronoun==='He'?'What does he do?':'What does she do?']})),...introductions.map(x=>({id:'play2-u5-l2-say-intro-'+x.key,text:x.text,picture:art('intro-'+x.key+'.svg'),prompt:'Tell me about your family.',recording:recordings[x.text],promptRecording:recordings['Tell me about your family.']}))],readings:[],readingStory:jobStory,
};
