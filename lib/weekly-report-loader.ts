import type {WeeklyClass} from './weekly-homework-report';

// The classroom client already retries transient network failures once.
export async function loadWeeklyReports(
 ids:string[], week:string, request:(path:string)=>Promise<WeeklyClass>,
 publish:(id:string,result:WeeklyClass|Error)=>void, active:()=>boolean
){
 let cursor=0;
 async function worker(){
  while(active() && cursor<ids.length){
   const id=ids[cursor++];
   let result:WeeklyClass|Error;
   try{
    result=await request('/weekly-homework-report?group='+encodeURIComponent(id)+'&week='+week);
    if(!Array.isArray(result?.students))throw new Error('Invalid report');
   }catch(e){result=e instanceof Error?e:new Error('Report unavailable')}
   if(active())publish(id,result);
  }
 }
 await Promise.all(Array.from({length:Math.min(3,ids.length)},worker));
}
