import type {PlannerBlock} from './lesson-planner';
import type {OfficialPlannerPlan} from './official-lesson-plans';

type Stage = [string, number, PlannerBlock['kind'], string];

export function makeSession(lessonId:string, book:string, unit:number, session:number, title:string,
  pages:string, objectives:string, materials:string, support:string, stages:Stage[]):OfficialPlannerPlan {
  const id = lessonId.replace(/^extra-/, '');
  return {
    kind:'plan', id, groupId:'', book, unit, lessonId, title:`Session ${unit}.${session} · ${title}`,
    date:'', duration:stages.reduce((sum, stage)=>sum+stage[1],0), status:'ready',
    objectives, comments:'', revision:0, updatedAt:0,
    source:{book:`${book} · Official Topic ${unit} lesson plans`, pages, materials, support, timings:'source'},
    blocks:stages.map(([stage,minutes,kind,instructions],i)=>({
      id:id+'-'+i, stage, minutes, kind, instructions, title:'', resourceId:'', comments:'', url:''
    }))
  };
}
