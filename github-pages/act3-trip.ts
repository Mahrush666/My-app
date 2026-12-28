import type {Lesson} from './lessons';
export const tripWords=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday","Beijing","Shanghai","Chengdu","sunny","rainy","cloudy","windy","snowy","van","wet","box","yes","zoo","queen","Today is Monday. It's sunny in Beijing.","Today is Tuesday. It's rainy in Shanghai.","Today is Wednesday. It's cloudy in Chengdu.","Today is Thursday. It's windy in Beijing.","Today is Friday. It's snowy in Shanghai.","Today is Saturday. It's sunny in Chengdu.","Today is Sunday. It's rainy in Beijing.","What's the weather like?","Give your weather report."];
const zh=["星期一","星期二","星期三","星期四","星期五","星期六","星期日","北京","上海","成都","晴天","雨天","多云","刮风","下雪"];
export const symbols=["1️⃣","2️⃣","3️⃣","4️⃣","5️⃣","6️⃣","7️⃣","🏯","🏙️","🐼","☀️","🌧️","☁️","💨","🌨️","🚐","💦","📦","✅","🦓","👑"];
const clip=(i:number)=>'lesson-audio/act3-trip/'+i+'.m4a';
const picture=(i:number)=>'lessons/act3-trip/card-'+i+'.svg';
const days=tripWords.slice(0,7),cities=tripWords.slice(7,10),weather=tripWords.slice(10,15);
export const forecast=days.map((day,i)=>[day,cities[[0,1,2,0,1,2,0][i]],weather[i%5]]);
const sounds=['v','w','x','y','z','qu'];
const tasks=[
 [],
 [20,21,22,23,24,25,26],
 [20,21,22,23,24,25,26],
 [15,16,17,18,19,20],
 [4,12,8,22,26,16,19,23]
];
export const tripLessons:Lesson[]=['What day is it today?','Choose the forecast','Plan a trip','Sound detective','Weather challenge'].map((name,n)=>{
 const id='act3-u4-lesson'+(n+1),lessonTitle='Lesson '+(n+1)+' · '+name;
 const questions=tasks[n].map((k,i)=>{
  const report=k>=20,part=n===2?i%3:2;
  const pool=report?[days,cities,weather][part]:k>=15?sounds:k<7?days:k<10?cities:weather;
  const target=report?forecast[k-20][part]:k>=15?sounds[k-15]:tripWords[k];
  const answer=(i*2+1)%3;
  const options=[1,2].map(offset=>pool[(pool.indexOf(target)+offset)%pool.length]);
  options.splice(answer,0,target);
  if(report&&n!==2){
   const [day,city,sky]=forecast[k-20];
   options.forEach((s,j)=>options[j]=day+' · '+(j===(answer+1)%3?cities[(cities.indexOf(city)+1)%3]:city)+' · '+(j===(answer+1)%3?sky:s));
  }
  return {id:id+'-'+i,scene:'',text:tripWords[k],options,answer,explanation:options[answer]};
 });
 const acts:NonNullable<Lesson['defaultActivities']>=['look-listen','sound-picture','picture-listen'];
 if(n>0)acts.push('story-quiz');
 if(n===2||n===4)acts.push('sentence-speak');
 const cards=n===3?[15,16,17,18,19,20]:n===2||n===4?days.map((_,i)=>20+i):
  n===1?[10,11,12,13,14,7,8,9,0,1,2,3,4,5,6]:zh.map((_,i)=>i);
 return {id,book:'ACT3',unit:{id:'act3-u4',number:4,title:'Unit 4 · Going on a Trip'},title:'Unit 4 · '+lessonTitle,lessonTitle,
 defaultAge:'6–12',defaultActivities:acts,allowedActivities:acts,readings:[],
 words:cards.map(i=>{
  const report=(n===2||n===4),phonics=n===3;
  const label=report?forecast[i-20].map(w=>zh[tripWords.indexOf(w)]).join(' · '):
   phonics?['面包车','湿的','盒子','是的','动物园','女王'][i-15]:zh[i];
  const en=tripWords[i],recording=clip(i);
  return {id:id+'-'+i,en,zh:label,icon:report?'':symbols[i],picture:picture(report?i-5:phonics?i+7:i),
   category:report?'Forecast':phonics?'Sounds':i<7?'Days':i<10?'Cities':'Weather',
   sentence:en,recording,sentenceRecording:recording};
 }),
 sentencePractice:acts.includes('sentence-speak')?(n===4?[6]:[0,1,2,3,4,5,6]).map(i=>({id:id+'-say-'+i,text:tripWords[20+i],picture:picture(15+i),prompt:tripWords[28],hideWritten:true,recording:clip(20+i),promptRecording:clip(28)})):undefined,
 readingStory:n?{title:name,quizTitle:name,scenes:[],questions,orders:[],recordings:Object.fromEntries(tasks[n].map(k=>[tripWords[k],clip(k)]))}:undefined};
});
