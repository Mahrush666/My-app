import type {Lesson} from './lessons';
import recordings from '../lib/act3-u3-extra-audio.json';

const groups:[string,[string,string][]][]=[
 ['in',[['pin','别针'],['tin','锡罐'],['fin','鱼鳍'],['bin','垃圾箱']]],
 ['it',[['sit','坐'],['hit','击打'],['fit','合适']]],
 ['ip',[['lip','嘴唇'],['dip','蘸']]],
 ['ig',[['pig','猪'],['dig','挖'],['big','大的']]],
];

export const act3Unit3Extra:Lesson={
 id:'act3-u3-extra',book:'ACT3',title:'Unit 3 Extra · Short i word families',
 unit:{id:'act3-u3-extra',number:3,title:'Unit 3 Extra · Short i',extra:true},
 lessonTitle:'Extra · Short i: -in, -it, -ip, -ig',defaultAge:'6–12',
 defaultActivities:['sound-word','word-sound','spell','cards'],
 allowedActivities:['sound-word','word-sound','spell','cards'],
 words:groups.flatMap(([ending,words])=>words.map(([en,zh])=>({
  id:'act3-u3-extra-'+en,en,zh,icon:'',category:'-'+ending,sentence:en,
  highlightedEnding:ending,spellingParts:[en[0],...ending],
  recording:'lesson-audio/'+recordings[en as keyof typeof recordings],
 }))),readings:[],
};
