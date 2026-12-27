import Dinosaur from '../app/dinosaur';
import {isMaker} from '../lib/scene-practice';
import {isReadingHomework} from '../lib/lesson-tags';
import CourseInfo from './course-info';
import WeekReviewTrack from './week-review-track';
import {chinaDay,addDays,weekStart as currentWeekStart} from '../lib/teacher-dashboard';
import DailyAdventure from './daily-adventure';
import HomeworkMeter from './homework-meter';
import ReactorLeaderboard,{type ReactorLeaderboardData} from './reactor-leaderboard';
import {DoneSticker} from '../app/finish-celebration';
import {publicAsset} from '../lib/public-runtime';
import {Archive,BookOpen,CalendarDays,ChevronRight,Home,RotateCcw,Sparkles,Trophy,Users} from 'lucide-react';
import {useEffect,useRef,useState} from 'react';
import {lessons,type Lesson} from './lessons';
import {bookNames,bookUnits,emptyBookMessage,lessonLabel} from './lesson-groups';
import {StudentRewards} from './rewards';
import {allRewardBadges,type RewardState} from '../lib/rewards';
import type {StudentDashboardData} from '../lib/student-dashboard';
import type {Progress} from '../app/words';
import type {ActivityDraft} from '../lib/classroom-types';
import {enabledActivities,type ActivityId} from '../lib/unit-activities';
import {supportsActivity} from '../lib/activity-availability';
import Practice from '../app/practice';
import './student-dashboard.css';
type Assignment={id:string;title:string;due_date:string;unit_id?:string;activities?:string;updated_at?:number};
export default function StudentDashboard({assignments,homeworkProgress,lessonSettings,studentId,name,data,rewards,progress,unfinished,completed,archived,onHomework,request,onRefresh}:{assignments:Assignment[];homeworkProgress?:Record<string,import('../lib/student-homework-progress').HomeworkProgress>;lessonSettings?:import('../lib/unit-activities').Settings;studentId:string;name:string;data?:StudentDashboardData;rewards?:RewardState;progress:Progress;unfinished:Assignment[];completed:Assignment[];archived:Pick<Assignment,'id'|'title'>[];onHomework:(id:string)=>void;request:(path:string,data?:unknown)=>Promise<{progress:Progress}>;onRefresh:()=>Promise<void>}){
 const [screen,setScreen]=useState<'maker'|'daily'|'home'|'homework'|'review'|'books'|'rewards'|'class'|'leaderboard'>('home');
 const [selected,setSelected]=useState<Lesson|null>(null),[saved,setSaved]=useState(progress),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const [reviewProgress,setReviewProgress]=useState<Progress>({});
 useEffect(()=>setSaved(progress),[progress]);
 const due=(lesson:Lesson)=>lesson.words.filter(w=>w.id&&saved[w.id]&&saved[w.id].due<=Date.now());
 const dueLessons=lessons.filter(l=>due(l).length);
 const dueCount=new Set(dueLessons.flatMap(l=>due(l).map(w=>w.id))).size;
 async function back(){setSelected(null);setScreen('home');setBusy(true);setError('');try{await onRefresh()}catch{setError('Could not refresh. Please try again. 暂时无法刷新，请重试。')}finally{setBusy(false)}}
 function openLesson(l:Lesson){setReviewProgress(screen==='review'?Object.fromEntries(l.words.map(w=>[w.id!,saved[w.id!]||{step:0,due:Number.MAX_SAFE_INTEGER}])):saved);setSelected(l);setError('')}
 async function save(event:ActivityDraft){if(event.detail.exercise==='sentence-speak'||(typeof event.detail.spellingStage==='number'&&event.detail.spellingStage<5))return;if(typeof event.correct!=='boolean'||!event.wordId||!selected?.words.some(w=>w.id===event.wordId))return;const result=await request('/practice-progress',{unitId:selected.id,wordId:event.wordId,correct:event.correct,correction:event.detail.correction===true});setSaved(result.progress)}
 const today=data?.today||chinaDay(),weekStart=data?.weekStart||currentWeekStart(today);
 const daysThisWeek=(data?.reviewDays||[]).filter(day=>day>=weekStart&&day<addDays(weekStart,7)&&day<=today);
 const refreshRef=useRef({data,onRefresh,screen});refreshRef.current={data,onRefresh,screen};
 useEffect(()=>{let pending=false;const refresh=()=>{if(document.visibilityState==='hidden'||pending||!refreshRef.current.data?.today||(refreshRef.current.data.today===chinaDay()&&refreshRef.current.screen!=='class'))return;pending=true;void refreshRef.current.onRefresh().catch(()=>{}).finally(()=>{pending=false})};const timer=setInterval(refresh,60000);window.addEventListener('focus',refresh);document.addEventListener('visibilitychange',refresh);return()=>{clearInterval(timer);window.removeEventListener('focus',refresh);document.removeEventListener('visibilitychange',refresh)}},[]);
 async function refreshDashboard(){if(busy)return;setBusy(true);setError('');try{await onRefresh()}catch{setError('Could not refresh. Please try again. 暂时无法刷新，请重试。')}finally{setBusy(false)}}
 useEffect(()=>{if(screen==='class'||screen==='homework')void refreshDashboard()},[screen]);
 const active=assignments.filter(a=>!archived.some(x=>x.id===a.id))
  .sort((a,b)=>(b.updated_at||0)-(a.updated_at||0));
 const readingHomework=active.filter(a=>{const lesson=lessons.find(l=>l.id===a.unit_id);return Boolean(lesson&&isReadingHomework(lesson,JSON.parse(a.activities||'[]'),lessonSettings?.[lesson.id]))});
 // Count all newer homework, including completed assignments and other books.
 const makerAssigned=active.slice(0,2).some(a=>{
  const lesson=lessons.find(l=>l.id===a.unit_id);
  return lesson&&isMaker(lesson.words)&&JSON.parse(a.activities||'[]').includes('look-listen');
 });
 useEffect(()=>{if(screen==='maker'&&!makerAssigned)setScreen('home')},[screen,makerAssigned]);
 const earned=allRewardBadges.filter(b=>rewards?.badges.includes(b.id));
 let activities:ActivityId[]=selected?enabledActivities(lessonSettings?.[selected.id]?.activities||selected.defaultActivities||['word-choice']).filter(a=>supportsActivity(a,selected)):[];
 if(screen==='review'&&selected){
  const visual=selected.words.every(w=>Boolean(w.picture||w.icon||w.pictureListening?.image));
  const preferred:ActivityId=visual?(selected.defaultAge?.startsWith('3')?'picture-listen':'word-choice'):'sound-word';
  const reviewActivity=([preferred,'sound-word','word-sound','word-choice','picture-listen'] as ActivityId[]).find(a=>supportsActivity(a,selected));
  activities=reviewActivity?[reviewActivity]:activities;
 }
 return <div className="student-dashboard">
 <div className="student-brand"><span>✦ Word<span>Quest</span></span><span className="student-avatar" aria-label={name}>{name.slice(0,1).toUpperCase()}</span></div>
 <header className={screen==='home'?'student-dash-heading student-welcome':'student-dash-heading'}>{screen==='home'&&<img className="student-welcome-archer" src={publicAsset('mascots/archer-welcome.webp')} width={128} height={128} alt="" aria-hidden="true" decoding="async"/>}<div className="student-welcome-copy"><h1>{screen==='home'?`Hi, ${name}!`:screen==='maker'?'Create my dinosaur 创造我的恐龙':screen==='rewards'?'My rewards 我的奖励':screen==='class'?'My class 我的班级':'Let’s practise 一起练习'}</h1>{screen==='home'&&<p>Ready for a little adventure? 今天一起学习吧！</p>}</div>{screen!=='home'&&<button disabled={busy} onClick={()=>void back()}>← Dashboard 主页</button>}</header>
 {error&&<p role="alert" className="notice">{error}</p>}
 {screen==='home'&&<>
 <section className="student-review-week"><div className="review-week-heading"><h2>This week’s practice 本周练习</h2><span>{new Set(daysThisWeek).size}<small> / 7 days 天</small></span></div><WeekReviewTrack weekStart={weekStart} today={today} days={data?.reviewDays}/><p>A little practice each day ✨ 每天进步一点点</p></section>
 {!!readingHomework.length&&<section className="panel student-story-reading"><div className="student-hero-label"><BookOpen size={26}/>Story & reading 故事与阅读</div>{readingHomework.map(a=><article className="homework-card" key={a.id}><h3>{a.title}</h3><HomeworkMeter value={homeworkProgress?.[a.id]}/><button className="primary" onClick={()=>onHomework(a.id)}>{completed.some(c=>c.id===a.id)?'Read again 再读一次':'Start / continue 开始或继续'} <ChevronRight size={18}/></button></article>)}</section>}
 {data?.dailyEnabled&&<section className="student-homework-hero"><div className="student-hero-label"><Sparkles size={26}/>Daily practice 每日练习</div><h2>Today’s adventure 今日冒险</h2><p>12 challenges · Archer or Feed Gogo!<br/>12道题 · 弓箭手冒险或喂饱咕咕</p><button className="primary" onClick={()=>setScreen('daily')}>Play 开始冒险 <ChevronRight size={20}/></button></section>}
 {makerAssigned&&<section className="panel student-dino-card">
  <div className="student-hero-label"><span aria-hidden="true">🦕</span> Create my dinosaur 创造我的恐龙</div>
  <p>Make a dinosaur and save its card for class. 设计恐龙，保存卡片带到课堂。</p>
  <button className="primary" onClick={()=>setScreen('maker')}>Create 开始创作 <ChevronRight size={20}/></button>
 </section>}
 <section className={data?.dailyEnabled?"panel":"student-homework-hero"}><div className="student-hero-label"><BookOpen size={26}/><span>{'Your homework 作业'}</span></div>{unfinished.length?<><h2>{unfinished[0].title}</h2><HomeworkMeter value={homeworkProgress?.[unfinished[0].id]}/>{unfinished[0].due_date&&<p>Due 截止 {unfinished[0].due_date}</p>}<button className="primary" onClick={()=>onHomework(unfinished[0].id)}>Continue 继续 <ChevronRight size={20}/></button></>:<><h2>No homework to finish! 没有待完成的作业！</h2><p>Try a little review! 来复习一下吧！</p></>}<button className="student-all-homework" onClick={()=>setScreen('homework')}>View homework 查看作业{unfinished.length>0?' ('+unfinished.length+')':''} →</button></section>
 <nav className="student-dash-actions" aria-label="Student activities">
 <button onClick={()=>setScreen('review')}><RotateCcw size={30}/><span>Review 复习<small>{dueCount?dueCount+' words ready 待复习':'All caught up 暂无待复习'}</small></span></button>
 <button onClick={()=>setScreen('leaderboard')}><Trophy size={30}/><span>Word Reactor<small>Leaderboard 排行榜</small></span></button>
 <button onClick={()=>setScreen('books')}><BookOpen size={30}/><span>Books 课本<small>Extra practice 自主练习</small></span></button>
 </nav>
 <section className="student-next-class"><CalendarDays size={28}/><div><span>Next class 下次上课</span><strong>{data?.nextClass?data.nextClass.day+' · '+data.nextClass.time:'Not scheduled 暂未安排'}</strong>{data?.nextClass&&<small>China time 中国时间 · {data.nextClass.duration} min</small>}</div></section>
 <section className="student-week-card"><div><h2>This week 本周</h2><strong><Sparkles size={20}/> {data?.weeklyXP||0} XP</strong></div><div className="student-earned-badges">{earned.length?earned.slice(0,3).map(b=><span key={b.id}>{b.icon}<small>{b.name}</small></span>):<p>Your first badge is waiting! 期待你的第一枚徽章！</p>}</div><button className="text-link" onClick={()=>setScreen('rewards')}>My rewards 我的奖励 →</button></section>
 </>}
 {screen==='maker'&&makerAssigned&&<section className="panel"><Dinosaur onFinish={()=>void back()}/></section>}
 {screen==='daily'&&<DailyAdventure childId={studentId} request={(path,body)=>request(path,body)} onExit={()=>void back()}/>}
 {screen==='leaderboard'&&<ReactorLeaderboard request={()=>request('/reactor-leaderboard',{}) as unknown as Promise<ReactorLeaderboardData>}/>}
 {screen==='rewards'&&<section className="panel"><StudentRewards key={studentId} value={rewards} studentId={studentId}/><div className="student-earned-badges">{earned.map(b=><span key={b.id}>{b.icon}<small>{b.name}</small></span>)}</div></section>}
 {screen==='class'&&<section className="panel student-class-week"><div className="student-class-heading"><h2>Our class 我的班级</h2><button disabled={busy} aria-label="Refresh class review" onClick={()=>void refreshDashboard()}><RotateCcw size={17}/>{busy?'Updating… 更新中':'Refresh 更新'}</button></div><p className="small-note">{weekStart} – {addDays(weekStart,6)} · China time 中国时间</p>{data?.classmates.map((c,i)=><article className={'student-weekly'+(c.me?' is-you':'')} key={i}><div className="student-classmate-heading"><span>{c.name}{c.me&&<small>You 你</small>}</span><div className="student-classmate-xp"><strong aria-label={c.xp+' total XP 总积分'}><Sparkles size={15}/>{c.xp} XP</strong><small>This week 本周: {c.weeklyXP??0} XP</small></div></div><WeekReviewTrack compact weekStart={weekStart} today={today} days={c.reviewDays} label={c.name+' · Weekly review 本周复习'}/></article>)}{!data?.classmates.length&&<p>No class progress yet. 暂无班级进度。</p>}</section>}

 {screen==='homework'&&<section className="panel"><h2>Homework 作业</h2>{!unfinished.length&&<p className="homework-finished">⭐ No homework to finish! 没有待完成的作业！</p>}{unfinished.map(a=><article className="homework-card" key={a.id}><h3>{a.title}</h3><HomeworkMeter value={homeworkProgress?.[a.id]}/>{a.due_date&&<p>Due 截止 {a.due_date}</p>}<button className="primary" onClick={()=>onHomework(a.id)}>Start / continue 开始练习</button></article>)}{!!completed.length&&<details><summary>Finished 已完成 ({completed.length})</summary>{completed.map(a=><div className="student-dash-task" key={a.id}><span><DoneSticker/> {a.title}</span><button onClick={()=>onHomework(a.id)}>Open 打开</button></div>)}</details>}{archived.length>0&&<details className="student-homework-archive"><summary><Archive size={17} aria-hidden="true"/> Archived 已归档 ({archived.length})</summary><p>These assignments are no longer required. 这些作业无需再完成。</p><ul>{archived.map(a=><li key={a.id}><span>{a.title}</span><strong>{homeworkProgress?.[a.id]?.percent??0}% completed 已完成</strong></li>)}</ul></details>}</section>}
 {screen==='review'&&!selected&&<section className="panel"><h2>Time to review 复习时间</h2>{!dueLessons.length?<p>All caught up! Come back when your words are ready. 复习完成，单词到期后再来吧！</p>:dueLessons.map(l=><button className="student-lesson-link" key={l.id} onClick={()=>openLesson(l)}>{l.book} · {l.title}<small>{due(l).length} words 单词</small></button>)}</section>}
 {screen==='books'&&!selected&&<section className="panel"><h2>Choose a book 选择课本</h2>{bookNames(lessons,true).map(book=><details className="student-book" key={book}><summary>📚 {book}</summary><CourseInfo book={book}/>{!lessons.some(l=>l.book===book)&&<p className="small-note">{emptyBookMessage}</p>}{bookUnits(lessons,book).map(unit=><details key={unit.id}><summary>{'extra' in unit&&unit.extra?unit.title:<>Unit {unit.number} · {unit.title}</>}</summary>{lessons.filter(l=>l.book===book&&l.unit?.id===unit.id).map(l=><button className="student-lesson-link" key={l.id} onClick={()=>openLesson(l)}>{lessonLabel(l)}</button>)}</details>)}{lessons.filter(l=>l.book===book&&!l.unit).map(l=><button className="student-lesson-link" key={l.id} onClick={()=>openLesson(l)}>{lessonLabel(l)}</button>)}</details>)}</section>}
 {selected&&<section className="panel"><div className="section-heading"><h2>{selected.title}</h2><button onClick={()=>setSelected(null)}>← {screen==='review'?'Review 复习':'Books 课本'}</button></div><Practice homeworkSequence={false} spellingScope={studentId+':practice'} sentencePractice={selected.sentencePractice} age={lessonSettings?.[selected.id]?.age||selected.defaultAge} key={selected.id+screen} homework={screen==='books'} vocabulary={selected.words} readings={selected.readings} story={selected.story} readingStory={selected.readingStory} videos={selected.videos} activities={activities} unitId={selected.id} initialProgress={reviewProgress} onActivity={save}/></section>}
 {!selected&&screen!=='daily'&&<nav className="student-bottom-nav" aria-label="Student navigation">{([['home','Home 主页',Home],['rewards','Rewards 奖励',Trophy],['class','My class 班级',Users]] as const).map(([id,label,Icon])=><button key={id} aria-current={screen===id?'page':undefined} onClick={()=>setScreen(id)}><Icon size={22}/><span>{label}</span></button>)}</nav>}
 </div>
}
