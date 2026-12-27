import {loadWeeklyReports} from '../lib/weekly-report-loader';
import {HomeworkWarning} from './homework-warning';
import {UiText} from './teacher-language';
import {useEffect,useRef,useState} from 'react';
import {addDays,chinaDay,weekStart,type SchoolGroup} from '../lib/teacher-dashboard';
import {progressTone,type WeeklyClass} from '../lib/weekly-homework-report';
import HomeworkReports from './homework-reports';
type DetailProps=Parameters<typeof HomeworkReports>[0];
export function HomeworkProgressBar({percent,done,total}:{percent:number;done:number;total:number}){return <div className={'weekly-progress tone-'+progressTone(percent)}><div className="weekly-progress-track" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="Homework completion"><span style={{width:percent+'%'}}/></div><strong>{percent===100?'✓ ':''}{percent}%</strong><small>{done}/{total}</small></div>}
export default function WeeklyHomeworkReports({groups,children,assignments,reports,request}:{groups:SchoolGroup[]}&DetailProps){
 const [week,setWeek]=useState(weekStart(chinaDay()));
 const [needsAttention,setNeedsAttention]=useState(false);
 const [student,setStudent]=useState('');
 const [batch,setBatch]=useState(0);
 const pending=useRef<{key:string;ids:string[]}|null>(null);
 const [results,setResults]=useState<{key:string;data:Map<string,WeeklyClass|Error>}>({key:'',data:new Map()});
 const ref=useRef(request);ref.current=request;
 const ids=groups.map(g=>g.id);
 const key=JSON.stringify([week,...ids]);
 const data=results.key===key?results.data:new Map<string,WeeklyClass|Error>();
 const failed=groups.filter(g=>data.get(g.id) instanceof Error);
 const rows=groups.flatMap(g=>{
  const r=data.get(g.id);
  return !r||r instanceof Error?[]:[{...r,...g}];
 }).sort((a,b)=>b.percent-a.percent||b.reviewed-a.reviewed||a.name.localeCompare(b.name));
 const loading=data.size<ids.length;
 function reload(onlyFailed:boolean){
  const targets=onlyFailed?failed.map(g=>g.id):ids;
  const next=new Map(data);
  for(const id of targets)next.delete(id);
  setResults({key,data:next});
  pending.current={key,ids:targets};
  setBatch(n=>n+1);
 }
 useEffect(()=>{
  let alive=true;
  const retry=pending.current;
  pending.current=null;
  if(retry?.key!==key){
   setResults({key,data:new Map()});
   setStudent('');
  }
  void loadWeeklyReports(retry?.key===key?retry.ids:ids,week,path=>ref.current<WeeklyClass>(path),
   (id,result)=>setResults(prev=>prev.key===key?{key,data:new Map(prev.data).set(id,result)}:prev),
   ()=>alive);
  return ()=>{alive=false};
 },[key,batch]);
 const label=(day:string)=>new Date(day+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
 return <section className="panel weekly-homework-reports"><div className="section-heading"><h2><UiText text={"Homework reports 作业报告"}/></h2><button onClick={()=>reload(false)} disabled={loading}><UiText text={"Refresh 刷新"}/></button></div>
 <div className="week-picker"><button aria-label="Previous week" onClick={()=>setWeek(addDays(week,-7))}>‹</button><strong>{label(week)} – {label(addDays(week,6))}</strong><button aria-label="Next week" onClick={()=>setWeek(addDays(week,7))}>›</button><button onClick={()=>setWeek(weekStart(chinaDay()))}><UiText text={"This week 本周"}/></button></div>
 <p className="small-note"><UiText text={"Homework + Daily Practice · unique assigned questions completed. Classes ranked by average student completion. 作业与每日练习合并统计。"}/></p><label className="small-note"><input type="checkbox" checked={needsAttention} onChange={e=>setNeedsAttention(e.target.checked)}/> <UiText text={" Needs attention · unfinished homework 只看未完成"}/></label>
 {loading&&<p role="status"><UiText text="Loading reports… 正在加载…"/> {data.size}/{ids.length}</p>}
 {failed.length>0&&<div role="alert">
  <UiText text="Could not load these classes 未能加载以下班级"/> · {failed.map(g=>g.name).join(', ')}
  {' '}<button disabled={loading} onClick={()=>reload(true)}><UiText text="Retry failed classes 重试失败的班级"/></button>
 </div>}
 {!groups.length&&<p><UiText text="No classes yet. 暂无班级。"/></p>}
 {rows.map((g,i)=><details key={g.id} className="weekly-class"><summary><span><strong>{i+1}. {g.name}<HomeworkWarning id={g.id} kind="group"/></strong><small>{g.students.length} students · {g.reviewed} <UiText text={" questions completed this week 本周完成题目"}/></small></span>{g.total?<HomeworkProgressBar percent={g.percent} done={g.done} total={g.total}/>:<small><UiText text={"No homework this week 本周暂无作业"}/></small>}</summary>
 <div className="weekly-students">{g.students.filter(s=>!needsAttention||s.total>0&&s.percent<100).map(s=><div className="weekly-student" key={s.id}><button className="weekly-student-open" onClick={()=>setStudent(student===s.id?'':s.id)}><span><strong>{s.name}<HomeworkWarning id={s.id}/></strong><small>{s.reviewed} <UiText text={" completed this week 本周完成"}/>{s.lastSeen?' · '+new Date(s.lastSeen).toLocaleDateString('en-GB',{timeZone:'Asia/Shanghai',day:'numeric',month:'short'}):<UiText text={' · No practice yet 尚未练习'}/>}</small></span>{s.total?<HomeworkProgressBar percent={s.percent} done={s.done} total={s.total}/>:<small><UiText text={"No assigned questions 暂无作业"}/></small>}</button>
 {student===s.id&&<div className="weekly-student-detail">{s.assignments.map(a=><div key={a.id}><strong>{a.title}</strong><HomeworkProgressBar percent={a.progress.percent} done={a.progress.done} total={a.progress.total}/></div>)}<HomeworkReports children={children.filter(c=>c.id===s.id)} assignments={assignments.filter(a=>s.assignments.some(t=>t.id===a.id))} reports={reports.filter(r=>r.child_id===s.id)} request={request}/></div>}</div>)}{!g.students.length&&<p><UiText text={"No active students 暂无学生。"}/></p>}</div></details>)}
 </section>
}
