import type {Lesson} from './lessons';
import type {IllustratedReading} from '../lib/illustrated-reading';
import rawRecordings from '../lib/pu1-spelling-extras-recordings.json';
const recordings:Record<string,string>=rawRecordings;
const picture=(key:string)=>'lessons/pu1-spelling-extras/'+key+'.webp';
const unit={id:'pu1-extras-spelling',number:10,title:'Extra lessons · Spelling rules 拼写加餐',extra:true};
export const spellingSpeech:Record<string,{text:string;voice:string}>={};
function voice(key:string,text=key,chinese=false){spellingSpeech[key]={text,voice:chinese?'zh-CN-XiaoxiaoNeural':'en-US-JennyNeural'};return key}
export const initialWords=[
 {en:'cat',zh:'猫',sentence:'The cat is on the mat.',group:'c',next:'a'},
 {en:'cot',zh:'小床',sentence:'The baby is in the cot.',group:'c',next:'o'},
 {en:'cup',zh:'杯子',sentence:'This is a blue cup.',group:'c',next:'u'},
 {en:'cow',zh:'奶牛',sentence:'The cow is big.',group:'c',next:'o'},
 {en:'cap',zh:'鸭舌帽',sentence:'I have a blue cap.',group:'c',next:'a'},
 {en:'cake',zh:'蛋糕',sentence:'I like cake.',group:'c',next:'a'},
 {en:'corn',zh:'玉米',sentence:'The corn is yellow.',group:'c',next:'o'},
 {en:'key',zh:'钥匙',sentence:'I have a key.',group:'k',next:'e'},
 {en:'kite',zh:'风筝',sentence:'I can fly a kite.',group:'k',next:'i'},
 {en:'kid',zh:'孩子',sentence:'The kid can run.',group:'k',next:'i'},
 {en:'king',zh:'国王',sentence:'The king has a crown.',group:'k',next:'i'},
 {en:'crown',zh:'王冠',sentence:'The crown is gold.',group:'c',next:'r',extension:true},
 {en:'sky',zh:'天空',sentence:'The sky is blue.',group:'k',next:'y',extension:true},
];
export const endingWords=[
 {en:'back',zh:'后背',sentence:'This is his back.',group:'ck',cue:'a'},
 {en:'duck',zh:'鸭子',sentence:'The duck is in the pond.',group:'ck',cue:'u'},
 {en:'sock',zh:'袜子',sentence:'This is a red sock.',group:'ck',cue:'o'},
 {en:'neck',zh:'脖子',sentence:'This is my neck.',group:'ck',cue:'e'},
 {en:'rock',zh:'岩石',sentence:'The rock is big.',group:'ck',cue:'o'},
 {en:'pick',zh:'摘；挑选',sentence:'I can pick an apple.',group:'ck',cue:'i'},
 {en:'pack',zh:'收拾；装包',sentence:'I pack my bag.',group:'ck',cue:'a'},
 {en:'crack',zh:'裂缝',sentence:'The glass has a crack.',group:'ck',cue:'a'},
 {en:'chick',zh:'小鸡',sentence:'The chick is yellow.',group:'ck',cue:'i'},
 {en:'milk',zh:'牛奶',sentence:'I like milk.',group:'k',cue:'l'},
 {en:'desk',zh:'书桌',sentence:'The book is on the desk.',group:'k',cue:'s'},
 {en:'book',zh:'书',sentence:'I have a book.',group:'k',cue:'oo'},
 {en:'look',zh:'看',sentence:'We can look at the stars.',group:'k',cue:'oo'},
 {en:'make',zh:'制作',sentence:'I can make a cake.',group:'ke',cue:'a'},
 {en:'bike',zh:'自行车',sentence:'I have a blue bike.',group:'ke',cue:'i'},
];
export const spellingRules=[
 {id:'c-rule',title:'C before a, o, u',english:'Use c before a, o or u in these words.',chinese:'本课练习 /k/ 音的常见拼法。后面是字母 a、o、u 时，通常写 c。这里看的是后面的字母，不是元音的长短。',lines:['本课练习 /k/ 音的常见拼法。','后面是 a、o、u 时，通常写 c。','看后面的字母，不用判断长短元音。'],examples:['cat','cot','cup','cow','cap','cake','corn']},
 {id:'k-rule',title:'K before e, i, y',english:'Use k before e, i or y to keep this sound.',chinese:'当 /k/ 后面接字母 e、i、y 时，通常写 k。例子有 key、kid、kite、king。sky 中的 k 后面是 y。',lines:['后面接 e、i、y 时，通常写 k。','例如 key、kid、kite、king。','sky 中的 k 后面是 y。'],examples:['key','kid','kite','king','sky']},
 {id:'initial-extension',title:'Look at the next letter',english:'Crown starts with c r. In sky, k comes before y.',chinese:'crown 的 c 后面是辅音 r。cr、cl 等词首辅音组合也常用 c。sky 的 k 在 sk 组合中，后面是 y。这些是常见规律，不是所有单词都没有例外。',lines:['crown 的 c 后面是辅音 r。','cr、cl 等组合也常用 c。','sky 的 k 在 sk 组合中，后面是 y。','这些是常见规律；例外单词要单独记忆。'],examples:['crown','sky']},
 {id:'ck-rule',title:'Short vowel + ck',english:'At the end of a one-syllable word, use c k right after one short vowel letter.',chinese:'本课看单音节词：词尾读 /k/，前面紧挨一个表示短元音的元音字母时，通常写 ck。ck 两个字母合起来只表示一个 /k/ 音。紧挨很重要：milk 中间隔着 l，不能写成 milck。',lines:['本课看单音节词的词尾 /k/。','紧挨一个表示短元音的元音字母，','词尾通常写 ck。','ck 两个字母合起来，只表示一个音。','“紧挨”很重要：milk 中隔着 l。'],examples:['back','neck','pick','rock','duck']},
 {id:'final-k-rule',title:'Consonant or vowel team + k',english:'After a consonant or a vowel team, use k in these words.',chinese:'本课这些词中，/k/ 前面是辅音字母，或两个元音字母组成的组合时，用 k。例如 milk、desk、book、look。oo 不一定发长音；book、look 中要看字母组合，不能只凭听起来短就加 ck。',lines:['前面是辅音字母：milk、desk。','前面是两个元音字母：book、look。','这些词用 k，不用 ck。','oo 不一定发长音；这里要看字母组合。'],examples:['milk','desk','book','look']},
 {id:'silent-e-rule',title:'Keep the silent e',english:'Make and bike use k and silent e. Keep the final e.',chinese:'make 里的 a_e、bike 里的 i_e 是长元音拼法，中间放的辅音字母都是 k。词尾 e 不发音，但要保留，不能丢掉 e，也不要换成 ck。',lines:['make 用 a_e，bike 用 i_e。','中间都是 k；最后的 e 不发音。','要保留 e，不能换成 ck。'],examples:['make','bike']},
];
for(const r of spellingRules){voice(r.english);voice(r.chinese,r.chinese.replaceAll('/k/','这个辅音'),true);voice(r.examples.join(', ')+'.')}
const scenes=(ids:string[])=>ids.map(id=>{const r=spellingRules.find(r=>r.id===id)!;return {id:r.id,image:'lessons/pu1-spelling-extras/'+r.id+'.svg',label:r.title,full:[r.english,r.chinese,r.examples.join(', ')+'.'],easy:[r.english,r.chinese]}});
function initialFeedback(w:typeof initialWords[number]){const text=w.en+' — '+(w.en==='crown'?'cr 辅音组合通常用 c。':w.en==='sky'?'k 后面是 y。':w.next+' 前通常用 '+w.group+'。');voice(text,w.en+'. '+(w.en==='crown'?'Crown starts with c r.':'Use '+w.group+' before '+w.next+'.'));return text}
function endingFeedback(w:typeof endingWords[number]){const why=w.group==='ck'?'一个短元音字母后紧接词尾 /k/，通常用 ck。':w.group==='ke'?(w.en==='make'?'a_e':'i_e')+'，中间写 k，要保留 e。':w.cue==='oo'?'oo 是两个元音字母，这些词后面用 k。':'前面紧挨辅音字母 '+w.cue+'，用 k。';const text=w.en+' — '+why;voice(text,w.en+'. '+(w.group==='ck'?'Use c k right after one short vowel letter.':w.group==='ke'?'Keep k and the silent e.':'Use k in this word.'));return text}
function initialGap(w:typeof initialWords[number]){return w.en==='sky'?'s_y':w.en.slice(0,1).replace(/[ck]/,'_')+w.en.slice(1)}
const initCore=initialWords.filter(w=>!w.extension),endCore=endingWords.filter(w=>w.group!=='ke');
const initialFill:IllustratedReading['questions']=initCore.map(w=>{const text=initialGap(w)+' — c or k?';voice(text,w.en+'. Choose c or k.');return {id:'pu1-ck-initial-fill-'+w.en,scene:'c-rule',picture:picture(w.en),text,options:['c','k'],answer:w.group==='c'?0:1,explanation:initialFeedback(w)}});
const initialSort:IllustratedReading['questions']=initialWords.filter(w=>['cat','kid','cup','key','kite','cow','king','cap'].includes(w.en)).map(w=>{const text=w.en+' — choose the spelling group. 选择拼写组。';voice(text,w.en+'. Choose the spelling group.');return {id:'pu1-ck-initial-sort-'+w.en,scene:'k-rule',picture:picture(w.en),text,options:['c group · c 组','k group · k 组'],answer:w.group==='c'?0:1,explanation:initialFeedback(w)}});
const initialSentenceData=[['cat','The ___ is on the mat.',['cat','kat']],['cap','I have a blue ___.',['kap','cap']],['kite','I can fly a ___.',['cite','kite']],['cow','The ___ is big.',['cow','kow']],['king','The ___ has a crown.',['cing','king']]] as const;
const initialSentences:IllustratedReading['questions']=initialSentenceData.map(([en,text,options])=>{const w=initialWords.find(w=>w.en===en)!;const prompt=text+' ('+options.join(' / ')+')';voice(prompt,w.sentence);return {id:'pu1-ck-initial-sentence-'+en,scene:'c-rule',picture:picture(en),text:prompt,options:[...options],answer:options.findIndex(option=>option===en),explanation:initialFeedback(w)}});
const initialExtensions:IllustratedReading['questions']=initialWords.filter(w=>w.extension).map(w=>{const text=initialGap(w)+' — c or k?';voice(text,w.en+'. Choose c or k.');return {id:'pu1-ck-initial-extension-'+w.en,scene:'initial-extension',picture:picture(w.en),text,options:['c','k'],answer:w.group==='c'?0:1,explanation:initialFeedback(w)}});
const endingFill:IllustratedReading['questions']=endCore.map(w=>{const text=w.en.slice(0,w.group==='ck'?-2:-1)+'__ — k or ck?';voice(text,w.en+'. Choose k or c k.');return {id:'pu1-ck-ending-fill-'+w.en,scene:'ck-rule',picture:picture(w.en),text,options:['k','ck'],answer:w.group==='ck'?1:0,explanation:endingFeedback(w)}});
const endingSort:IllustratedReading['questions']=endCore.filter(w=>['back','milk','duck','desk','rock','book','neck','look'].includes(w.en)).map(w=>{const text=w.en+' — choose the spelling group. 选择拼写组。';voice(text,w.en+'. Choose the spelling group.');return {id:'pu1-ck-ending-sort-'+w.en,scene:'ck-rule',picture:picture(w.en),text,options:['ck group · ck 组','k group · k 组'],answer:w.group==='ck'?0:1,explanation:endingFeedback(w)}});
const endingSentenceData=[['duck','The ___ is in the pond.',['duck','duk']],['book','I have a ___.',['boock','book']],['sock','This is a red ___.',['sok','sock']],['look','We can ___ at the stars.',['look','loock']],['rock','The ___ is big.',['rok','rock']]] as const;
const endingSentences:IllustratedReading['questions']=endingSentenceData.map(([en,text,options])=>{const w=endingWords.find(w=>w.en===en)!;const prompt=text+' ('+options.join(' / ')+')';voice(prompt,w.sentence);return {id:'pu1-ck-ending-sentence-'+en,scene:'ck-rule',picture:picture(en),text:prompt,options:[...options],answer:options.findIndex(option=>option===en),explanation:endingFeedback(w)}});
const silentE:IllustratedReading['questions']=endingWords.filter(w=>w.group==='ke').map(w=>{const text=w.en.replace('k','_')+' — keep the silent e. 保留 e。';voice(text,w.en+'. Choose the word with silent e.');const options=w.en==='make'?['make','mack']:['bick','bike'];return {id:'pu1-ck-silent-e-'+w.en,scene:'silent-e-rule',picture:picture(w.en),text,options,answer:options.indexOf(w.en),explanation:endingFeedback(w)}});
for(const [key,text] of [['c group · c 组','C group.'],['k group · k 组','K group.'],['ck group · ck 组','C K group.']])voice(key,text);
function lessonRecordings(words:(typeof initialWords[number]|typeof endingWords[number])[],ruleIds:string[],questions:IllustratedReading['questions']){
 const keys=new Set([...words.flatMap(w=>[w.en,w.sentence]),...scenes(ruleIds).flatMap(s=>s.full),...questions.flatMap(q=>[q.text,q.explanation,...q.options])]);
 return Object.fromEntries([...keys].flatMap(key=>recordings[key]?[[key,recordings[key]]]:[]));
}
const allowed=['look-listen','reading','story-quiz','spell','sound-word','word-sound','sound-picture','picture-listen','word-choice','sentence-speak','reactor'] as const;
const word=(w:typeof initialWords[number]|typeof endingWords[number],id:string)=>({id:id+'-'+w.en,en:w.en,zh:w.zh,icon:'',category:'Spelling patterns',picture:picture(w.en),sentence:w.sentence,recording:recordings[w.en],sentenceRecording:recordings[w.sentence]});
const saying=(words:typeof initialWords|typeof endingWords,id:string)=>words.map(w=>({id:id+'-say-'+w.en,text:w.sentence,picture:picture(w.en),recording:recordings[w.sentence]}));
export const powerUp1ExtraCOrK:Lesson={id:'pu1-extra-spelling-c-k',book:'Power Up 1',title:'Extra · C or K? · The cat or kite rule',unit,lessonTitle:'Extra 1 · C or K? · C 还是 K？',defaultAge:'6–12',defaultActivities:['reading','look-listen','story-quiz','spell'],allowedActivities:[...allowed],words:initialWords.map(w=>word(w,'pu1-extra-c-k')),sentencePractice:saying(initialWords,'pu1-extra-c-k'),readings:[],readingStory:{title:'C or K? · 拼写规律',recordings:lessonRecordings(initialWords,['c-rule','k-rule','initial-extension'],[...initialFill,...initialSort,...initialSentences,...initialExtensions]),quizTitle:'C/K practice · 拼写练习',quizInstruction:'Listen, use the spelling rule and choose. 听单词，按拼写规律选择。',roundIntro:'Practise one short round at a time. 每次可以只练一小回合。',scenes:scenes(['c-rule','k-rule','initial-extension']),questions:[...initialFill,...initialSort,...initialSentences,...initialExtensions],orders:[],rounds:[{id:'initial-fill',title:'Fill the letter 补字母',questionIds:initialFill.map(q=>q.id)},{id:'initial-sort',title:'Sort C and K 单词分类',questionIds:initialSort.map(q=>q.id)},{id:'initial-sentences',title:'Read and choose 读句选词',questionIds:initialSentences.map(q=>q.id)},{id:'initial-extension',title:'Crown and sky 拓展练习',questionIds:initialExtensions.map(q=>q.id)}]}};
export const powerUp1ExtraKOrCk:Lesson={id:'pu1-extra-spelling-k-ck',book:'Power Up 1',title:'Extra · K or CK? · The CK rule',unit,lessonTitle:'Extra 2 · K or CK? · K 还是 CK？',defaultAge:'6–12',defaultActivities:['reading','look-listen','story-quiz','spell'],allowedActivities:[...allowed],words:endingWords.map(w=>word(w,'pu1-extra-k-ck')),sentencePractice:saying(endingWords,'pu1-extra-k-ck'),readings:[],readingStory:{title:'K or CK? · 拼写规律',recordings:lessonRecordings(endingWords,['ck-rule','final-k-rule','silent-e-rule'],[...endingFill,...endingSort,...endingSentences,...silentE]),quizTitle:'K/CK practice · 拼写练习',quizInstruction:'Listen, look before the final sound and choose. 听单词，看词尾前面的字母，再选择。',roundIntro:'Practise ck, k, then silent e in separate rounds. 分回合练习 ck、k 和不发音的 e。',scenes:scenes(['ck-rule','final-k-rule','silent-e-rule']),questions:[...endingFill,...endingSort,...endingSentences,...silentE],orders:[],rounds:[{id:'ending-fill',title:'Fill K or CK 补字母',questionIds:endingFill.map(q=>q.id)},{id:'ending-sort',title:'Sort K and CK 单词分类',questionIds:endingSort.map(q=>q.id)},{id:'ending-sentences',title:'Read and choose 读句选词',questionIds:endingSentences.map(q=>q.id)},{id:'silent-e',title:'Keep silent E 保留不发音的 e',questionIds:silentE.map(q=>q.id)}]}};
