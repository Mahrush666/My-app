import type {Lesson} from './lessons';
import type {IllustratedReading} from '../lib/illustrated-reading';
import audio from '../lib/bob-books-dot-audio.json';

const base='lessons/bob-books-set1-dot/';
const id='phonics-basics-bob-books-set1-dot';
const lines=[
 ['Dot has a hat.'],
 ['Dot has a cat.'],
 ['The cat has a hat.'],
 ['Dot has a dog.','Dog has a hat.'],
 ['Dog has a rag hat.'],
 ['Sad dog.'],
 ['Sad Dot.','Sad cat.'],
 ['Dog has on a rag hat.'],
];
const recording=(text:string)=>'lesson-audio/'+audio[text.toLowerCase() as keyof typeof audio];
const sceneId=(page:number)=>id+'-page-'+page;
// Transcribed from the teacher-supplied Dot PDF. These are the original sentences.
const story:IllustratedReading={
 title:'Dot · Bob’s Books · Set 1, Book 3',
 sourceCredit:'Bob Books: Dot · Bobby Lynn Maslen · Pictures by John R. Maslen · Scholastic. Adapted from the supplied book.',
 readingTip:'Try reading first, then tap a sentence to listen. 先自己读，再点击句子听一听。 Little words to notice: a · the · has · on.',
 recordings:Object.fromEntries(Object.entries(audio).map(([text,path])=>[text,'lesson-audio/'+path]).concat(
  // Story controls pass the original case and punctuation to the recording lookup.
  lines.flat().map(text=>[text,recording(text)]),
  ['Who has a cat?','What does the cat have?','Who has a rag hat?','How does the dog feel?','Who is sad here?','What does Dog wear at the end?',
   'Dot.','The dog.','The cat.','A hat.','A cat.','A dog.','Sad.','Happy.','Angry.','Dot and the cat.','Only the dog.','Only Dot.','A rag hat.','A red top hat.','No hat.',
   'Dot has a cat.','The cat has a hat.','Dog has a rag hat.','Sad dog.','Sad Dot. Sad cat.','Dog has on a rag hat.'
  ].map(text=>[text,recording(text)])
 )),
 scenes:lines.map((full,i)=>({id:sceneId(i+1),image:base+'page-'+(i+1)+'.webp',label:full.join(' '),full,easy:[]})),
 questions:[
  {id:id+'-q1',scene:sceneId(2),text:'Who has a cat?',options:['The dog.','Dot.','The cat.'],answer:1,explanation:'Dot has a cat.'},
  {id:id+'-q2',scene:sceneId(3),text:'What does the cat have?',options:['A hat.','A cat.','A dog.'],answer:0,explanation:'The cat has a hat.'},
  {id:id+'-q3',scene:sceneId(5),text:'Who has a rag hat?',options:['Dot.','The cat.','The dog.'],answer:2,explanation:'Dog has a rag hat.'},
  {id:id+'-q4',scene:sceneId(6),text:'How does the dog feel?',options:['Happy.','Sad.','Angry.'],answer:1,explanation:'Sad dog.'},
  {id:id+'-q5',scene:sceneId(7),text:'Who is sad here?',options:['Only the dog.','Only Dot.','Dot and the cat.'],answer:2,explanation:'Sad Dot. Sad cat.'},
  {id:id+'-q6',scene:sceneId(8),text:'What does Dog wear at the end?',options:['A rag hat.','No hat.','A red top hat.'],answer:0,explanation:'Dog has on a rag hat.'},
 ],
 orders:[{id:id+'-order',title:'Dog’s hat · Put the pictures in order',scenes:[sceneId(4),sceneId(5),sceneId(8)]}],
};
const entries=[
 ['Dot','多特（女孩的名字）','Character · Short o','Dot has a hat.'],
 ['cat','猫','Short a · -at','Dot has a cat.'],
 ['hat','帽子','Short a · -at','The cat has a hat.'],
 ['dog','狗','Short o · -og','Dot has a dog.'],
 ['rag','破布','Short a · -ag','Dog has a rag hat.'],
 ['sad','难过的','Short a · -ad','Sad dog.'],
];
export const bobBooksSet1Dot:Lesson={
 id,book:'Phonics basics',title:'Bob’s Books · Set 1 · Book 3 · Dot',
 unit:{id:'phonics-basics-bob-books-set1',number:2,title:'Bob’s Books · Set 1 · Beginning Readers'},
 lessonTitle:'Book 3 · Dot',defaultAge:'6–12',
 defaultActivities:['look-listen','word-sound','sound-word','reading','spell','sentence-build','story-quiz','story-order'],
 allowedActivities:['look-listen','word-sound','sound-word','reading','sentence-build','story-quiz','story-order','spell','sound-picture','picture-listen','word-choice'],
 words:entries.map(([en,zh,category,sentence])=>({id:id+'-'+en.toLowerCase(),en,zh,icon:'',category,sentence,
  picture:base+en.toLowerCase()+'.webp',recording:recording(en),sentenceRecording:recording(sentence)})),
 sentencePractice:[1,2,3,4,5,8].map(page=>({id:id+'-sentence-'+page,text:lines[page-1][0],picture:base+'page-'+page+'.webp',recording:recording(lines[page-1][0])})),
 readingStory:story,
 readings:story.scenes.map((s,i)=>({id:s.id,title:'Dot · Page '+(i+1),text:s.full.join(' '),hint:'Read first, then listen. 先读，再听。',level:'Beginning reader'})),
};
