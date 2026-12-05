import {officialPlannerLessons} from './official-planner-curriculum';
import type {PlannerLesson,PlannerRecord} from './lesson-planner';
type PlannerRequest=<T>(path:string,data?:unknown)=>Promise<T>;
// Register shared planning entries through the existing authenticated planner API.
// Stable IDs make repeated loads safe, and existing records are never overwritten.
export async function loadPlannerRecords(request:PlannerRequest):Promise<{records:PlannerRecord[]}>{
 let {records}=await request<{records:PlannerRecord[]}>('/lesson-planner');
 for(const lesson of officialPlannerLessons.filter(l=>l.id.startsWith('extra-official-'))){
  const matches=(r:PlannerRecord)=>r.kind==='lesson'&&r.id===lesson.id&&r.book===lesson.book&&r.unit===lesson.unit&&!r.groupId;
  if(records.some(matches))continue;
  if(records.some(r=>r.kind==='lesson'&&r.id===lesson.id))throw Error('A shared lesson has conflicting details. Please contact the teacher.');
  const record:PlannerLesson={kind:'lesson',id:lesson.id,groupId:'',book:lesson.book,unit:lesson.unit,title:lesson.title,afterId:'',focus:'Shared curriculum entry for an Official lesson plan.',revision:0,updatedAt:0};
  try{const saved=await request<{record:PlannerRecord}>('/lesson-planner',{record});records=[...records,saved.record];}
  catch(error){
   // Another teacher may have registered the same entry between our read and save.
   const latest=await request<{records:PlannerRecord[]}>('/lesson-planner');
   if(!latest.records.some(matches))throw error;
   records=latest.records;
  }
 }
 return {records};
}
