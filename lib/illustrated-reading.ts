export type ReadingScene={id:string;image:string;label:string;audio?:string;full:string[];easy:string[]};
export type ReadingMission={kind:'detective'|'scene'|'tower'|'volcano'|'food-sort'|'food-sentence';task?:'bag'|'describe'|'sense'|'step'|'monster';step?:number;model?:string;audio?:string;object?:string;stack?:string[];choices?:string[]};
export type IllustratedReading={title:string;sourceCredit?:string;readingTip?:string;recordings?:Record<string,string>;quizTitle?:string;roundIntro?:string;quizInstruction?:string;rounds?:{id:string;title:string;questionIds:string[]}[];audio?:string;audioLabel?:string;references?:{title:string;image:string;audio:string}[];scenes:ReadingScene[];questions:{id:string;scene:string;text:string;options:string[];answer:number;explanation:string;picture?:string;pictureMaxWidth?:number;optionImages?:string[];listenOnly?:boolean;readingNote?:{title:string;sections:{en:string;zh:string}[]};cashier?:boolean;mission?:ReadingMission}[];orders:{id:string;title:string;scenes:string[]}[]};
export function cashierActivityTitle(story?:IllustratedReading) {
 return story?.questions.some(q=>q.cashier)?'Cashier game 收银员游戏':undefined;
}
// Shared by browser and server. Unknown items and malformed choices are never accepted.
export function checkStoryAnswer(story:IllustratedReading,activity:string,itemId:string,answer:string):boolean|null{
 if(activity==='story-quiz'){
  const q=story.questions.find(q=>q.id===itemId);
  if(!q||!/^\d+$/.test(answer)||Number(answer)>=q.options.length)return null;
  return Number(answer)===q.answer;
 }
 if(activity==='story-order'){
  const round=story.orders.find(r=>r.id===itemId);if(!round)return null;
  const ids=answer.split(',');if(ids.length!==round.scenes.length||new Set(ids).size!==ids.length||ids.some(id=>!round.scenes.includes(id)))return null;
  return ids.every((id,i)=>id===round.scenes[i]);
 }
 return null;
}
