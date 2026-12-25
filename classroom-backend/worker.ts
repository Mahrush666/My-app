import {lessonPlanner,currentGroupLessons,PlannerError} from './lesson-planner';
export const PLANNER_API_VERSION=1;
import {isCvcLesson} from '../lib/cvc-practice';
import {exportRewardsBackup,restoreRewardsBackup} from './rewards-backup';
import {childRewardContext,challengeKey,currentSemester,rewardProgram,saveSetting,updateRewardProgram} from './reward-program';
import {chinaDay,validDay} from '../lib/teacher-dashboard';
import {countsForHomework} from '../lib/teacher-homework';
import {studentHomeworkStatus} from '../lib/homework-follow-up';
import {hasTransferredHomework,homeworkBelongsToStudent,keepTransferredHomework} from './transferred-homework';
import {classPractice} from './class-practice';
import {campusAttendance,deleteCampusAttendanceForCampus} from './campus-attendance';
import {markReviewDay} from './review-days';
import {assignmentOverview,archivedAssignments,preservedChecklist,retireAssignmentRuns} from './assignment-overview';
import {updateBeehiveAssignments} from './beehive-curriculum';
import {isListeningSentenceLesson} from '../lib/sentence-lesson';
import {homeworkTime} from '../lib/homework-time';
import {isSentenceLesson} from '../lib/sentence-lesson';
import {readStudentProgress,reactorLeaderboard} from './student-progress';
import {publishedSettings,assignmentSettingsUpdates} from './lesson-settings';
import {homeworkReport,type ReportAttempt} from '../lib/homework-report';
import {sentencePracticeWords} from '../lib/sentence-practice';
import {speechMatches} from '../lib/local-speech';
import {weeklyHomeworkReport} from './weekly-homework-report';
import {dailyPractice,answerDaily,dailyReport,dailyPracticeSetting} from './daily-practice';
import {studentDashboard} from './student-dashboard';
import {staffAccess,authorizeStaff,filterCalendar,StaffError} from './staff';
import {staffPermissions} from '../lib/staff';
import {teacherTools} from './teacher-tools';
import {campusRewardActivity,homeworkRewardStatement,readRewards,rewardRosterTotals,syncHomeworkRewards} from './rewards';
import {badgesForTrack} from '../lib/rewards';
import {checkStoryAnswer} from '../lib/illustrated-reading';
import {requiresAnswers,homeworkFinished} from '../lib/homework-completion';
import {supportsActivity} from '../lib/activity-availability';
import type {D1Database} from '@cloudflare/workers-types';
import {lessons as builtins,type Lesson} from '../github-pages/lessons';
import {generate,type Template} from '../lib/homework-template';
import {activityOptions,validateSettings,type ActivityId} from '../lib/unit-activities';
export type Env={DB:D1Database;ALLOWED_ORIGINS:string;TEACHER_PASSWORD?:string;TEACHER_PASSWORD_HASH?:string;saveQR?:(png:Uint8Array,filename:string)=>Promise<{url:string;expiresAt:number}>;reviewStorage?:{save:(id:string,clip:Uint8Array,type:string)=>Promise<string>;url:(path:string)=>Promise<string>;remove:(path:string)=>Promise<void>}};
const ROSTER_ID='teacher-managed-roster';
const ROSTER_USERNAME='__teacher_roster__';
const enc=new TextEncoder();
const hex=(v:ArrayBuffer|Uint8Array)=>Array.from(new Uint8Array(v),b=>b.toString(16).padStart(2,'0')).join('');
const random=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const hash=async(s:string)=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
async function passwordHash(password:string,salt:string){const key=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:100000,hash:'SHA-256'},key,256))}
async function equal(a:string,b:string){const key=await crypto.subtle.importKey('raw',enc.encode('wordquest-comparison'),{name:'HMAC',hash:'SHA-256'},false,['sign']);const [x,y]=await Promise.all([crypto.subtle.sign('HMAC',key,enc.encode(a)),crypto.subtle.sign('HMAC',key,enc.encode(b))]);const aa=new Uint8Array(x),bb=new Uint8Array(y);let diff=0;for(let i=0;i<aa.length;i++)diff|=aa[i]^bb[i];return diff===0}
class Failure extends Error{constructor(message:string,public status=400){super(message)}}
const requireValue=(value:unknown,message:string)=>{if(!value)throw new Failure(message)};
function text(value:unknown,max:number){return typeof value==='string'?value.trim().slice(0,max):''}
function available(unit:typeof builtins[number]){return activityOptions.map(a=>a[0]).filter(a=>supportsActivity(a,unit))}
export async function handle(request:Request,env:Env){
 const origin=request.headers.get('Origin');const allowed=(env.ALLOWED_ORIGINS||'').split(',').map(s=>s.trim());
 const headers:Record<string,string>={'Cache-Control':'no-store','Vary':'Origin','X-Content-Type-Options':'nosniff'};
 const respond=(value:unknown,status=200)=>Response.json(value,{status,headers});
 if(origin&&!allowed.includes(origin))return respond({error:'This app address is not allowed.'},403);
 if(origin){headers['Access-Control-Allow-Origin']=origin;headers['Access-Control-Allow-Headers']='Content-Type, Authorization, apikey, X-Wordquest-Session';headers['Access-Control-Allow-Methods']='GET, POST, DELETE, OPTIONS'}
 if(request.method==='OPTIONS')return new Response(null,{status:204,headers});
 const path=new URL(request.url).pathname;
 try{
 if(path==='/health'&&request.method==='GET'){if(!env.DB||(!env.TEACHER_PASSWORD&&!env.TEACHER_PASSWORD_HASH))return respond({status:'not_configured'},503);await env.DB.prepare('SELECT id FROM groups LIMIT 1').first();return respond({status:'ready'})}
 if(!env.DB||(!env.TEACHER_PASSWORD&&!env.TEACHER_PASSWORD_HASH))throw new Failure('The teacher needs to finish connecting this classroom.',503);
 let data:Record<string,unknown>={};
 if(request.method==='POST'){
 if(!origin)throw new Failure('Open this through the classroom app.',403);
 const body=await request.text();if(body.length>(path==='/homework-template'?1000000:path==='/voice-review'?1450000:path==='/lesson-planner'?120000:path==='/rewards-backup'?2000000:path==='/qr-download'?400000:30000))throw new Failure('This request is too large.',413);
 try{data=JSON.parse(body)}catch{throw new Failure('Invalid request.')}
 if(!data||typeof data!=='object'||Array.isArray(data))throw new Failure('Invalid request.');
 }
 const now=Date.now();

 const useCatalog=['/homework-template','/teacher','/lesson-settings','/assignments','/homework','/practice-progress','/progress','/assignment-overview','/weekly-homework-report','/daily-practice','/daily-practice-answer','/homework-report'].includes(path);
 const customLessons:Lesson[]=useCatalog?(await env.DB.prepare("SELECT value FROM config WHERE key LIKE 'hwlesson:%'").all<{value:string}>()).results.map(r=>JSON.parse(r.value)):[];
 const lessons=builtins.concat(customLessons);
 if(path==='/lesson-settings'&&request.method==='GET'){
 await updateBeehiveAssignments(env.DB);
 return respond({...(customLessons.length?{customLessons}:{}),settings:await publishedSettings(env.DB,lessons)});
 }

 if(['/register','/login','/teacher-login'].includes(path)&&request.method==='POST'){
 // Bound both account and IP attempts without logging credentials.
 const username=text(data.username,40).toLowerCase();const ip=request.headers.get('CF-Connecting-IP')||'local';
 for(const [scope,max] of [['ip:'+ip,100],['account:'+(path==='/teacher-login'?'teacher:'+username:username),10]] as const){
 const key=await hash(scope+':'+Math.floor(now/900000));
 const limit=await env.DB.prepare('INSERT INTO login_limits(key,count,expires) VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET count=count+1 RETURNING count').bind(key,now+900000).first<{count:number}>();
 if((limit?.count||0)>max)throw new Failure('Too many attempts. Try again in 15 minutes.',429);
 }
 await env.DB.batch([env.DB.prepare('DELETE FROM student_sessions WHERE session_hash IN (SELECT hash FROM sessions WHERE expires<?)').bind(now),env.DB.prepare('DELETE FROM login_limits WHERE expires<?').bind(now),env.DB.prepare('DELETE FROM sessions WHERE expires<?').bind(now)]);
 const password=typeof data.password==='string'?data.password:'';if(password.length>128)throw new Failure('Password is too long.');
 let accountId:string|null=null;let role='parent';
 if(path==='/teacher-login'){
 if(username){const staff=await env.DB.prepare('SELECT id,salt,password_hash,active FROM staff_accounts WHERE username=?').bind(username).first<{id:string;salt:string;password_hash:string;active:number}>();const actual=await passwordHash(password,staff?.salt||'missing-staff');if(!staff?.active||!staff.password_hash||!await equal(actual,staff.password_hash))throw new Failure('Incorrect teacher login or inactive account.',401);accountId=staff.id;}
 else if(!await equal(env.TEACHER_PASSWORD_HASH?await hash(password):password,env.TEACHER_PASSWORD_HASH||env.TEACHER_PASSWORD||''))throw new Failure('Incorrect teacher password.',401);role='teacher'}
 else{
 requireValue(username!==ROSTER_USERNAME&&/^[a-z0-9_-]{3,40}$/.test(username),'Use a login name with 3–40 letters, numbers, underscores or hyphens.');
 const account=await env.DB.prepare('SELECT * FROM accounts WHERE username=?').bind(username).first<{id:string;salt:string;password_hash:string}>();
 if(path==='/register'){
 requireValue(password.length>=10,'Choose a password of at least 10 characters.');requireValue(data.consent===true,'An adult must agree to create a family account.');
 if(account)throw new Failure('That login name is taken. Choose another.');
 accountId=crypto.randomUUID();const salt=random();await env.DB.prepare('INSERT INTO accounts VALUES(?,?,?,?,?)').bind(accountId,username,salt,await passwordHash(password,salt),now).run();
 }else{const actual=await passwordHash(password,account?.salt||'missing-account');if(!account||!await equal(actual,account.password_hash))throw new Failure('Incorrect login name or password.',401);accountId=account.id}
 }
 const token=random();await env.DB.prepare('INSERT INTO sessions VALUES(?,?,?,?)').bind(await hash(token),accountId,role,now+30*86400000).run();return respond({token,role});
 }
 if(path==='/staff-accept'&&request.method==='POST'){
 const invite=text(data.invite,80),password=typeof data.password==='string'?data.password:'';
 requireValue(/^[a-f0-9]{64}$/.test(invite)&&password.length>=10&&password.length<=128,'Use a valid teacher invitation and a password of 10–128 characters.');
 const salt=random(),verifier=await passwordHash(password,salt);
 const result=await env.DB.prepare('UPDATE staff_accounts SET salt=?,password_hash=?,invite_hash=NULL,invite_expires=0 WHERE invite_hash=? AND invite_expires>? AND active=1 RETURNING username').bind(salt,verifier,await hash(invite),now).first<{username:string}>();
 requireValue(result,'This invitation has expired or was used. Ask the owner for a new one.');return respond({username:result!.username});
 }
 if(path==='/student-login'&&request.method==='POST'){
 const access=text(data.access,80);if(!/^[a-f0-9]{64}$/.test(access))throw new Failure('This homework QR is invalid.',401);
 const accessHash=await hash(access);const child=await env.DB.prepare('SELECT child_id FROM student_links WHERE access_hash=?').bind(accessHash).first<{child_id:string}>();if(!child)throw new Failure('This homework QR was replaced or disabled. Ask your teacher for a new QR.',401);
 const token=random(),sessionHash=await hash(token);await env.DB.batch([env.DB.prepare('INSERT INTO sessions VALUES(?,NULL,?,?)').bind(sessionHash,'student',now+30*86400000),env.DB.prepare('INSERT INTO student_sessions VALUES(?,?,?)').bind(sessionHash,child.child_id,accessHash)]);return respond({token,role:'student'});
 }
 const raw=request.headers.get('Authorization')?.replace(/^Bearer /,'')||'';
 const session=/^[a-f0-9]{64}$/.test(raw)?await env.DB.prepare('SELECT account_id,role FROM sessions WHERE hash=? AND expires>?').bind(await hash(raw),now).first<{account_id:string;role:string}>():null;
 if(!session)throw new Failure('Please sign in.',401);
 let scopedChild:string|null=null;
 if(session.role==='student'){const access=await env.DB.prepare('SELECT ss.child_id FROM student_sessions ss JOIN student_links sl ON sl.child_id=ss.child_id AND sl.access_hash=ss.access_hash WHERE ss.session_hash=?').bind(await hash(raw)).first<{child_id:string}>();if(!access)throw new Failure('This homework QR was replaced or disabled. Ask your teacher for a new QR.',401);scopedChild=access.child_id;}
 if(path==='/logout'&&request.method==='POST'){await env.DB.batch([env.DB.prepare('DELETE FROM student_sessions WHERE session_hash=?').bind(await hash(raw)),env.DB.prepare('DELETE FROM sessions WHERE hash=?').bind(await hash(raw))]);return respond({saved:true})}
 const access=session.role==='teacher'?await staffAccess(env.DB,session.account_id):null;
 if(path==='/current-lessons'){try{if(request.method!=='GET')return respond({error:'Method not allowed.'},405);return respond(await currentGroupLessons(env.DB,access))}catch(e){if(e instanceof PlannerError)return respond({error:e.message},e.status);throw e}}
 if(path==='/lesson-planner'){try{return respond(await lessonPlanner(env.DB,access,request.method,data,now))}catch(e){if(e instanceof PlannerError)return respond({error:e.message},e.status);throw e}}
 if(path==='/campus-attendance'){
  if(!access)throw new Failure('Teacher access required.',403);
  return respond(await campusAttendance(env.DB,access,new URL(request.url),request.method,data,now));
 }
 if(['/campuses','/move-class-campus','/delete-campus'].includes(path)){
 if(!access?.owner)throw new Failure('Only the owner can manage campuses.',403);
 if(path==='/campuses'&&request.method==='POST'){const name=text(data.name,80);requireValue(name,'Enter a campus name.');const id=text(data.id,80)||crypto.randomUUID();if(data.id)requireValue(await env.DB.prepare('SELECT id FROM campuses WHERE id=?').bind(id).first(),'Campus not found.');await env.DB.prepare('INSERT INTO campuses(id,name) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name').bind(id,name).run();return respond({id});}
 if(path==='/delete-campus'&&request.method==='POST'){const id=text(data.id,80);requireValue(data.confirm===true,'Confirm campus deletion.');requireValue(id!=='main','The default campus cannot be deleted. You can rename it.');requireValue(await env.DB.prepare('SELECT id FROM campuses WHERE id=?').bind(id).first(),'Campus not found.');requireValue(!await env.DB.prepare("SELECT g.id FROM groups g LEFT JOIN group_campuses gc ON gc.group_id=g.id WHERE COALESCE(gc.campus_id,'main')=?").bind(id).first(),'Move all classes and students out of this campus first.');requireValue(!await env.DB.prepare("SELECT s.id FROM staff_accounts s LEFT JOIN staff_campuses sc ON sc.staff_id=s.id WHERE COALESCE(sc.campus_id,'main')=?").bind(id).first(),'Move all teachers, including inactive teachers, out of this campus first.');await env.DB.batch([deleteCampusAttendanceForCampus(env.DB,id),env.DB.prepare('DELETE FROM campuses WHERE id=?').bind(id)]);return respond({deleted:true});}
 if(path==='/campuses'&&request.method==='GET')return respond({campuses:(await env.DB.prepare('SELECT id,name FROM campuses ORDER BY name').all()).results});
 if(path==='/move-class-campus'&&request.method==='POST'){const id=text(data.groupId,80),campusId=text(data.campusId,80);requireValue(await env.DB.prepare('SELECT id FROM groups WHERE id=?').bind(id).first(),'Class not found.');requireValue(await env.DB.prepare('SELECT id FROM campuses WHERE id=?').bind(campusId).first(),'Campus not found.');await env.DB.prepare('INSERT INTO group_campuses(group_id,campus_id) VALUES(?,?) ON CONFLICT(group_id) DO UPDATE SET campus_id=excluded.campus_id').bind(id,campusId).run();return respond({saved:true});}
 }
 const teacherPaths=['/class-practice','/qr-download','/assignment-overview','/archive-assignment','/weekly-homework-report','/daily-practice-report','/group-daily-practice','/lesson-settings','/homework-report','/teacher','/calendar','/schedule','/update-meeting','/attendance','/delete-meeting','/rename-group','/delete-student','/delete-group','/rewards','/reward-award','/reward-undo','/groups','/invite','/teacher-students','/move-student','/student-link','/student-invite','/approve','/assignments','/delete-assignment'];
 if(access&&(teacherPaths.includes(path)||path.startsWith('/staff')))await authorizeStaff(env.DB,access,path,data,new URL(request.url));
 if(path==='/attendance'&&Array.isArray(data.marks)&&data.marks.some(row=>row?.reward!==undefined)
  &&access&&!access.owner&&!access.permissions.includes('rewards'))throw new Failure('Reward permission is required to save lesson points.',403);
 if(path==='/staff'&&request.method==='GET'){
 if(!access?.owner)throw new Failure('Owner access required.',403);
 const rows=await env.DB.prepare("SELECT s.id,s.name,s.username,s.role,s.permissions,s.groups_json,s.active,s.password_hash,COALESCE(sc.campus_id,'main') AS campus_id FROM staff_accounts s LEFT JOIN staff_campuses sc ON sc.staff_id=s.id ORDER BY s.created_at").all<{id:string;name:string;username:string;role:string;permissions:string;groups_json:string;active:number;password_hash:string;campus_id:string}>();
 return respond({teachers:rows.results.map(({password_hash,groups_json,permissions,campus_id,...r})=>({...r,campusId:campus_id,ready:Boolean(password_hash),permissions:JSON.parse(permissions),groups:JSON.parse(groups_json)}))});
 }
 if(path==='/staff-save'&&request.method==='POST'){
 if(!access?.owner)throw new Failure('Owner access required.',403);
 const name=text(data.name,60),username=text(data.username,40).toLowerCase(),role=text(data.role,20),id=text(data.id,80)||crypto.randomUUID();
 requireValue(name&&/^[a-z0-9_-]{3,40}$/.test(username)&&['teacher','assistant'].includes(role),'Enter a name, login name and role.');
 const permissions=Array.isArray(data.permissions)?[...new Set(data.permissions)]:[],groups=Array.isArray(data.groups)?[...new Set(data.groups)]:[];
 requireValue(permissions.every(p=>staffPermissions.some(([key])=>key===p))&&groups.length<=100,'Choose valid permissions and classes.');
 const previousCampus=data.id?await env.DB.prepare('SELECT campus_id FROM staff_campuses WHERE staff_id=?').bind(id).first<{campus_id:string}>():null;
 const campusId=text(data.campusId,80)||previousCampus?.campus_id||'main';requireValue(await env.DB.prepare('SELECT id FROM campuses WHERE id=?').bind(campusId).first(),'Choose a campus.');
 for(const group of groups)requireValue(typeof group==='string'&&await env.DB.prepare("SELECT g.id FROM groups g LEFT JOIN group_campuses gc ON gc.group_id=g.id WHERE g.id=? AND COALESCE(gc.campus_id,'main')=?").bind(group,campusId).first(),'Every assigned class must belong to this teacher’s campus.');
 if(data.id)requireValue(await env.DB.prepare('SELECT id FROM staff_accounts WHERE id=?').bind(id).first(),'Teacher not found.');
 const existing=await env.DB.prepare('SELECT id FROM staff_accounts WHERE username=?').bind(username).first<{id:string}>();requireValue(!existing||existing.id===id,'That teacher login name is already used.');
 requireValue(typeof data.active==='boolean','Choose account status.');
 await env.DB.batch([env.DB.prepare('INSERT INTO staff_accounts(id,name,username,role,permissions,groups_json,active,created_at) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,username=excluded.username,role=excluded.role,permissions=excluded.permissions,groups_json=excluded.groups_json,active=excluded.active').bind(id,name,username,role,JSON.stringify(permissions),JSON.stringify(groups),Number(data.active),now),env.DB.prepare('INSERT INTO staff_campuses(staff_id,campus_id) VALUES(?,?) ON CONFLICT(staff_id) DO UPDATE SET campus_id=excluded.campus_id').bind(id,campusId)]);
 if(!data.active)await env.DB.prepare('DELETE FROM sessions WHERE account_id=? AND role=?').bind(id,'teacher').run();
 return respond({id});
 }
 if(path==='/staff-invite'&&request.method==='POST'){
 if(!access?.owner)throw new Failure('Owner access required.',403);
 const id=text(data.id,80);requireValue(await env.DB.prepare('SELECT id FROM staff_accounts WHERE id=? AND active=1').bind(id).first(),'Choose an active teacher.');
 const invite=random();await env.DB.batch([env.DB.prepare('UPDATE staff_accounts SET invite_hash=?,invite_expires=?,password_hash=?,salt=? WHERE id=?').bind(await hash(invite),now+7*86400000,'','',id),env.DB.prepare('DELETE FROM sessions WHERE account_id=? AND role=?').bind(id,'teacher')]);
 return respond({invite});
 }
 const teacher=()=>{if(session.role!=='teacher')throw new Failure('Teacher access required.',403)};
 if(path==='/qr-download'&&request.method==='POST'){
 teacher();requireValue(env.saveQR,'QR downloads are temporarily unavailable. Please retry.');
 const image=typeof data.image==='string'?data.image:'';requireValue(/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(image),'Choose a valid PNG QR image.');
 let png:Uint8Array;try{png=Uint8Array.from(atob(image.slice(image.indexOf(',')+1)),c=>c.charCodeAt(0))}catch{throw new Failure('Choose a valid PNG QR image.')}
 requireValue(png.length>=24&&png.length<=262144&&[137,80,78,71,13,10,26,10].every((b,i)=>png[i]===b),'Choose a valid PNG QR image.');
 const view=new DataView(png.buffer);requireValue(view.getUint32(16)>0&&view.getUint32(16)<=4096&&view.getUint32(20)>0&&view.getUint32(20)<=4096,'The QR image is too large.');
 const filename=text(data.filename,100)||'student-homework-qr.png';requireValue(/^[a-zA-Z0-9_-][a-zA-Z0-9._-]{0,79}\.png$/.test(filename),'Choose a valid PNG filename.');
 return respond(await env.saveQR!(png,filename));
 }

 if(['/calendar','/schedule','/update-meeting','/attendance','/delete-meeting','/rename-group','/delete-student','/delete-group'].includes(path)){teacher();try{const result=await teacherTools(env.DB,path,request.method,data,new URL(request.url));if(result){if(path==='/calendar'){let scope=access!;const campus=new URL(request.url).searchParams.get('campus');if(scope.owner&&campus&&campus!=='all'){const classes=await env.DB.prepare("SELECT g.id FROM groups g LEFT JOIN group_campuses gc ON gc.group_id=g.id WHERE COALESCE(gc.campus_id,'main')=?").bind(campus).all<{id:string}>();scope={...scope,owner:false,groups:classes.results.map(g=>g.id)}}const filtered=filterCalendar(result,scope);if(!scope.owner){const students=await env.DB.prepare('SELECT id,group_id FROM children').all<{id:string;group_id:string}>();const visible=new Set(students.results.filter(c=>scope.groups.includes(c.group_id)).map(c=>c.id));filtered.marks=filtered.marks.filter((m:any)=>visible.has(m.child_id))}return respond(filtered)}return respond(result)}}catch(e){if(e instanceof Error&&'status' in e)throw new Failure(e.message,Number(e.status));throw e}}
 const childAccess=async(id:unknown)=>{const c=await env.DB.prepare(scopedChild?'SELECT * FROM children WHERE id=? AND id=?':'SELECT * FROM children WHERE id=? AND parent_id=?').bind(text(id,80),scopedChild||session.account_id).first<{id:string;group_id:string;approved:number}>();if(!c)throw new Failure('Child profile not found.',404);return c};
 if(path==='/voice-review'&&request.method==='POST'){
  requireValue(env.reviewStorage,'Recording review is temporarily unavailable.');
  const child=await childAccess(data.childId);requireValue(child.approved,'Your teacher needs to approve this profile.');
  const type=text(data.type,40);requireValue(['audio/wav','audio/webm','audio/mp4'].includes(type),'Unsupported recording format.');
  const encoded=typeof data.audio==='string'?data.audio:'';requireValue(encoded.length>100&&encoded.length<1400000&&/^[A-Za-z0-9+/]+={0,2}$/.test(encoded),'Recording must be shorter than 10 seconds.');
  const clip=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));requireValue(clip.length<=1048576,'Recording is too large.');
  const existing=await env.DB.prepare("SELECT key,value FROM config WHERE key LIKE 'voice_review:%'").all<{key:string;value:string}>();
  const count=existing.results.filter(r=>{try{const v=JSON.parse(r.value) as {childId:string;createdAt:number};return v.childId===child.id&&v.createdAt>now-30*86400000}catch{return false}}).length;
  requireValue(count<20,'Too many recordings were sent this month. Please ask your teacher.');
  const id=crypto.randomUUID(),sentence=text(data.sentence,240),unitId=text(data.unitId,80),reason=text(data.reason,300);
  requireValue(sentence,'Choose a sentence to send.');
  const storagePath=await env.reviewStorage!.save(id,clip,type);
  const record={id,childId:child.id,groupId:child.group_id,unitId,sentence,reason,storagePath,createdAt:now,status:'new'};
  try{await env.DB.prepare('INSERT INTO config(key,value) VALUES(?,?)').bind('voice_review:'+id,JSON.stringify(record)).run()}catch(e){await env.reviewStorage!.remove(storagePath).catch(()=>{});throw e}
  return respond({id,saved:true});
 }
 if(path.startsWith('/voice-reviews')||path==='/voice-review-audio'||path==='/voice-review-mark'){
  teacher();requireValue(env.reviewStorage,'Recording review is temporarily unavailable.');
  const visible=(groupId:string)=>access!.owner||access!.groups.includes(groupId);
  if(path==='/voice-reviews'&&request.method==='GET'){
   const rows=await env.DB.prepare("SELECT key,value FROM config WHERE key LIKE 'voice_review:%'").all<{key:string;value:string}>();
   const children=await env.DB.prepare('SELECT id,name,group_id FROM children').all<{id:string;name:string;group_id:string}>();
   const names=new Map(children.results.map(c=>[c.id,c]));
   const reviews=rows.results.flatMap(row=>{try{const v=JSON.parse(row.value) as {id:string;childId:string;groupId:string;unitId:string;sentence:string;reason:string;createdAt:number;status:string};const child=names.get(v.childId);return child&&visible(child.group_id)?[{id:v.id,childName:child.name,groupId:child.group_id,unitId:v.unitId,sentence:v.sentence,reason:v.reason,createdAt:v.createdAt,status:v.status}]:[]}catch{return []}}).sort((a,b)=>b.createdAt-a.createdAt).slice(0,100);
   return respond({reviews});
  }
  const id=path==='/voice-review-mark'?text(data.id,80):text(new URL(request.url).searchParams.get('id'),80);
  requireValue(/^[a-f0-9-]{36}$/.test(id),'Recording not found.');
  const row=await env.DB.prepare('SELECT value FROM config WHERE key=?').bind('voice_review:'+id).first<{value:string}>();requireValue(row,'Recording not found.');
  const review=JSON.parse(row!.value) as {childId:string;groupId:string;storagePath:string;status:string};
  const child=await env.DB.prepare('SELECT group_id FROM children WHERE id=?').bind(review.childId).first<{group_id:string}>();requireValue(child&&visible(child.group_id),'Recording not found.');
  if(path==='/voice-review-audio'&&request.method==='GET')return respond({url:await env.reviewStorage!.url(review.storagePath)});
  if(path==='/voice-review-mark'&&request.method==='POST'){review.status=data.reviewed===true?'reviewed':'new';await env.DB.prepare('UPDATE config SET value=? WHERE key=?').bind(JSON.stringify(review),'voice_review:'+id).run();return respond({saved:true})}
 }
 if(path==='/rewards-backup'){
  teacher();
  if(!access!.owner)throw new Failure('Only the owner can manage rewards backups.',403);
  const campus=text(new URL(request.url).searchParams.get('campus'),80);
  requireValue(await env.DB.prepare('SELECT id FROM campuses WHERE id=?').bind(campus).first(),'Choose a campus.');
  if(request.method==='GET')return respond(await exportRewardsBackup(env.DB,campus,now));
  if(request.method==='POST'&&(data.action==='preview'||data.action==='restore')){
   return respond(await restoreRewardsBackup(env.DB,campus,data.backup,data.action==='preview',now));
  }
  throw new Failure('Choose a backup action.',400);
 }
 if(path==='/campus-rewards'){
  teacher();
  const campus=text(new URL(request.url).searchParams.get('campus'),80);
  if(!access!.owner&&campus!==access!.campusId)throw new Failure('Choose your own campus.',403);
  const site=await env.DB.prepare('SELECT id,name FROM campuses WHERE id=?').bind(campus).first<{id:string;name:string}>();
  requireValue(site,'Choose a campus.');
  if(request.method==='POST'){
   if(!access!.owner)throw new Failure('Only the owner can change campus rewards settings.',403);
   return respond(await updateRewardProgram(env.DB,campus,data,now));
  }
  if(request.method!=='GET')throw new Failure('Method not allowed.',405);
  const query=new URL(request.url).searchParams;
  if(query.get('activity')==='1'){
   const from=query.get('from')||'',to=query.get('to')||'';
   requireValue((!from||validDay(from))&&(!to||validDay(to))&&(!from||!to||from<=to),'Choose a valid date range.');
   return respond({activity:await campusRewardActivity(env.DB,campus,access!.owner?undefined:access!.groups,from,to,now)});
  }
  const [program,roster]=await Promise.all([rewardProgram(env.DB,campus),rewardRosterTotals(env.DB,{campus},now)]);
  return respond({campus:site,program,today:chinaDay(now),students:roster
   .filter(s=>access!.owner||access!.groups.includes(s.group_id))
   .map(s=>({...s,weeklyXP:s.weekly_xp,diamond:!!s.diamond}))});
 }
 if(path==='/reward-report'&&request.method==='GET'){
  teacher();
  const childId=text(new URL(request.url).searchParams.get('child'),80);
  const context=await childRewardContext(env.DB,childId);
  if(!access!.owner&&!access!.groups.includes(context.group_id))throw new Failure('You do not have permission for this student.',403);
  const [rewards,attendance,student,ht]=await Promise.all([
   readRewards(env.DB,childId,now,true),
   env.DB.prepare(`SELECT m.day,m.time,g.name AS class_name,a.status,q.value AS reward
    FROM attendance a JOIN class_meetings m ON m.id=a.meeting_id JOIN groups g ON g.id=m.group_id
    LEFT JOIN config q ON q.key=('lesson_reward:' || a.child_id || ':' || m.id)
    WHERE a.child_id=? AND a.status<>'unmarked' AND m.day<=? ORDER BY m.day DESC,m.time DESC`)
    .bind(childId,chinaDay(now)).all<{day:string;time:string;class_name:string;status:string;reward:string|null}>(),
   env.DB.prepare('SELECT name FROM children WHERE id=?').bind(childId).first<{name:string}>(),
   env.DB.prepare("SELECT key,value FROM config WHERE key>='campus_attendance:' AND key<'campus_attendance;' AND substr(key,length(key)-length(?)+1)=?")
    .bind(':'+childId,':'+childId).all<{key:string;value:string}>(),
  ]);
  return respond({name:student!.name,rewards,semesters:context.program.semesters,
   attendance:attendance.results.map(row=>({...row,reward:row.reward?JSON.parse(row.reward):null})),
   ht:ht.results.map(row=>({day:row.key.split(':')[2],...JSON.parse(row.value)})).filter(row=>validDay(row.day))});
 }
 if(path==='/diamond-challenge'&&request.method==='POST'){
  teacher();
  const childId=text(data.childId,80),context=await childRewardContext(env.DB,childId);
  if(!access!.owner&&(!access!.permissions.includes('rewards')||!access!.groups.includes(context.group_id)))throw new Failure('You do not have permission to assign this challenge.',403);
  const title=text(data.title,100),category=text(data.category,40),description=text(data.description,400);
  requireValue(title&&description&&['Project','Reading','Speaking','Responsibility','Other'].includes(category),'Enter a title, category, and challenge.');
  await saveSetting(env.DB,challengeKey(childId),{title,category,description,assignedAt:now}).run();
  return respond(await readRewards(env.DB,childId,now));
 }
 if(path==='/rewards'&&request.method==='GET'){
 const id=text(new URL(request.url).searchParams.get('child'),80);
 if(session.role==='teacher'){requireValue(await env.DB.prepare('SELECT id FROM children WHERE id=?').bind(id).first(),'Student not found.');}else{const child=await childAccess(id);requireValue(child.approved,'Your teacher needs to approve this profile.');}
 const rewardChild=await env.DB.prepare('SELECT group_id,approved FROM children WHERE id=?').bind(id).first<{group_id:string;approved:number}>();
 if(rewardChild?.approved){const tasks=await env.DB.prepare(`SELECT a.id,a.activities,a.title,a.updated_at FROM assignments a JOIN children c ON ${homeworkBelongsToStudent} WHERE c.id=?`).bind(id).all<{id:string;activities:string;title:string;updated_at:number}>();await syncHomeworkRewards(env.DB,id,tasks.results);}
 return respond(await readRewards(env.DB,id,now));
 }
 if(path==='/reward-award'&&request.method==='POST'){
 teacher();const childId=text(data.childId,80);requireValue(await env.DB.prepare('SELECT id FROM children WHERE id=?').bind(childId).first(),'Student not found.');
 const kind=text(data.kind,20),eventId=text(data.eventId,80);requireValue(/^[a-zA-Z0-9-]{16,80}$/.test(eventId),'An award identifier is required.');
 let xp=0,label=text(data.reason,200),source='manual:'+eventId;
 if(kind==='badge'){const context=await childRewardContext(env.DB,childId);const badge=badgesForTrack(context.program.tracks[context.group_id]).find(b=>b.id===data.badgeId);requireValue(badge,'Choose a badge.');xp=badge!.xp;label=badge!.name;source='badge:'+badge!.id;}
 else if(kind==='diamond'){
  const context=await childRewardContext(env.DB,childId),semester=currentSemester(context.program,chinaDay(now));
  source=semester?'diamond:'+context.campus_id+':'+semester.start:'diamond';
  requireValue(label,'Describe the outstanding work.');
 }
 else if(kind==='manual'){xp=Number(data.xp);requireValue(Number.isInteger(xp)&&xp!==0&&xp>=-100&&xp<=100,'Use whole points from -100 to 100, excluding zero.');requireValue(label,'Enter the reason for this award.');}
 else throw new Failure('Choose a valid reward.');
 await env.DB.prepare(`INSERT INTO reward_events(id,child_id,source,kind,label,xp,created_at,revoked) VALUES(?,?,?,?,?,?,?,0) ON CONFLICT(child_id,source) DO UPDATE SET label=excluded.label,xp=excluded.xp,created_at=excluded.created_at,revoked=0 WHERE reward_events.revoked=1 AND reward_events.kind IN ('badge','diamond')`).bind(crypto.randomUUID(),childId,source,kind,label,xp,now).run();
 return respond(await readRewards(env.DB,childId,now));
 }
 if(path==='/reward-undo'&&request.method==='POST'){
 teacher();const childId=text(data.childId,80),id=text(data.id,80);const entry=await env.DB.prepare('SELECT kind FROM reward_events WHERE id=? AND child_id=?').bind(id,childId).first<{kind:string}>();requireValue(entry&&['manual','badge','diamond'].includes(entry.kind),'Only teacher awards can be undone.');await env.DB.prepare('UPDATE reward_events SET revoked=1 WHERE id=? AND child_id=?').bind(id,childId).run();return respond(await readRewards(env.DB,childId,now));
 }

 if(path==='/homework-template'&&request.method==='POST'){
  teacher();
  if(!access?.owner)throw new Failure('Only the owner can publish homework templates.',403);
  const draft=data.template as Template;
  let lesson:Lesson;
  try{lesson=generate(draft,lessons,'hw-'+crypto.randomUUID())}
  catch(e){throw new Failure((e as Error).message)}
  requireValue(lesson.defaultActivities?.length,'Choose at least one exercise.');
  const key='hwlesson:'+JSON.stringify([lesson.book.toLowerCase(),draft.unit,draft.number,draft.title.trim().toLowerCase()]);
  const result=await env.DB.prepare('INSERT INTO config(key,value) VALUES(?,?) ON CONFLICT(key) DO NOTHING').bind(key,JSON.stringify(lesson)).run();
  requireValue(result.meta.changes,'This lesson already exists. Change the title for a new version.');
  return respond({customLessons:[lesson],id:lesson.id});
 }
 if(path==='/lesson-settings'&&request.method==='POST'){
 teacher();const settings=validateSettings(data.settings,lessons.map(l=>l.id));
 requireValue(Object.keys(settings).length>0,'Choose valid lesson settings.');
 for(const [id,value] of Object.entries(settings)){const unit=lessons.find(l=>l.id===id)!;requireValue(value.activities.every(a=>supportsActivity(a,unit)),'Choose supported lesson activities.');}
 const changes=Object.entries(settings).map(([id,value])=>env.DB.prepare('INSERT INTO config(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind('lesson_settings:'+id,JSON.stringify(value)));
 let updatedAssignments=0;
 if(access!.owner||access!.permissions.includes('assignments')){
 const assignments=await env.DB.prepare('SELECT id,group_id,unit_id,word_ids,updated_at FROM assignments').all<{id:string;group_id:string;unit_id:string;word_ids:string;updated_at:number}>();
 for(const assignment of assignments.results){const value=settings[assignment.unit_id];if(!value||(!access!.owner&&!access!.groups.includes(assignment.group_id)))continue;changes.push(...assignmentSettingsUpdates(env.DB,assignment,lessons.find(l=>l.id===assignment.unit_id)!,value.activities));updatedAssignments++;}
 }
 await env.DB.batch(changes);
 return respond({settings,saved:true,updatedAssignments});
 }
 if(path==='/assignment-overview'&&request.method==='GET'){teacher();const group=text(new URL(request.url).searchParams.get('group'),80);requireValue(await env.DB.prepare('SELECT id FROM groups WHERE id=?').bind(group).first(),'Choose a class.');return respond(await assignmentOverview(env.DB,group,lessons));}
 if(path==='/archive-assignment'&&request.method==='POST'){teacher();const id=text(data.id,80);requireValue(await env.DB.prepare('SELECT id FROM assignments WHERE id=?').bind(id).first(),'Assignment not found.');requireValue(typeof data.archived==='boolean','Choose archive or restore.');await env.DB.prepare('INSERT INTO config(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind('assignment_archived:'+id,data.archived?'1':'0').run();if(data.archived)await retireAssignmentRuns(env.DB,id);return respond({saved:true});}
 if(path==='/class-practice'&&request.method==='GET'){teacher();const group=text(new URL(request.url).searchParams.get('group'),80);requireValue(await env.DB.prepare('SELECT id FROM groups WHERE id=?').bind(group).first(),'Choose a class.');return respond(await classPractice(env.DB,group,now));}
 if(path==='/weekly-homework-report'&&request.method==='GET'){teacher();const url=new URL(request.url),group=text(url.searchParams.get('group'),80),week=text(url.searchParams.get('week'),10);requireValue(/^\d{4}-\d{2}-\d{2}$/.test(week)&&Number.isFinite(Date.parse(week+'T00:00:00+08:00')),'Choose a valid week.');requireValue(await env.DB.prepare('SELECT id FROM groups WHERE id=?').bind(group).first(),'Choose a class.');return respond(await weeklyHomeworkReport(env.DB,group,week,lessons));}
 if(path==='/daily-practice-report'&&request.method==='GET'){teacher();const group=text(new URL(request.url).searchParams.get('group'),80);requireValue(await env.DB.prepare('SELECT id FROM groups WHERE id=?').bind(group).first(),'Choose a class.');return respond(await dailyReport(env.DB,group,now));}
 if((path==='/daily-practice'||path==='/daily-practice-answer')&&request.method==='POST'){const child=await childAccess(data.childId);requireValue(child.approved,'Profile is not approved.');try{return respond(path==='/daily-practice'?await dailyPractice(env.DB,child,now,lessons):await answerDaily(env.DB,child,now,data,lessons))}catch(e){if(e instanceof Failure)throw e;throw new Failure((e as Error).message,400)}}
 if(path==='/homework-report'&&request.method==='GET'){
 teacher();const url=new URL(request.url),childId=text(url.searchParams.get('child'),80),assignmentId=text(url.searchParams.get('assignment'),80);
 const child=await env.DB.prepare('SELECT id,name,group_id FROM children WHERE id=?').bind(childId).first<{id:string;name:string;group_id:string}>();
 const assignment=await env.DB.prepare(`SELECT a.* FROM assignments a JOIN children c ON ${homeworkBelongsToStudent} WHERE a.id=? AND c.id=?`).bind(assignmentId,childId).first<{id:string;group_id:string;unit_id:string;title:string;activities:string;word_ids:string;updated_at:number}>();
 requireValue(child&&assignment,'Homework report not found.');
 const lesson=lessons.find(l=>l.id===assignment!.unit_id);requireValue(lesson,'Lesson unavailable.');
 const attempts=await env.DB.prepare('SELECT id,activity,word_id,correct,created_at FROM attempts WHERE child_id=? AND assignment_id=? ORDER BY created_at,id').bind(childId,assignmentId).all<ReportAttempt>();
 const completed=await env.DB.prepare('SELECT activity FROM completions WHERE child_id=? AND assignment_id=?').bind(childId,assignmentId).all<{activity:string}>();
 const intervals=await env.DB.prepare('SELECT session_id,started_at,ended_at FROM homework_time WHERE child_id=? AND assignment_id=? AND assignment_version=?').bind(childId,assignmentId,assignment!.updated_at).all<{session_id:string;started_at:number;ended_at:number}>();
 return respond({...homeworkReport(child!.name,assignment!,lesson!,attempts.results,completed.results.map(c=>c.activity)),timing:homeworkTime(intervals.results)});
 }
 if(path==='/teacher'&&request.method==='GET'){
 teacher();const [groups,children,assignments,reports]=await Promise.all([
 env.DB.prepare("SELECT g.id,g.name,COALESCE(gc.campus_id,'main') AS campus_id FROM groups g LEFT JOIN group_campuses gc ON gc.group_id=g.id ORDER BY g.created_at").all(),env.DB.prepare("SELECT c.*,CASE WHEN a.id='teacher-managed-roster' THEN NULL ELSE a.username END AS username FROM children c JOIN accounts a ON a.id=c.parent_id ORDER BY c.created_at").all<{id:string;name:string;group_id:string;approved:number;username:string|null}>(),env.DB.prepare('SELECT * FROM assignments ORDER BY updated_at DESC').all(),
 env.DB.prepare(`SELECT c.id AS child_id,a.id AS assignment_id,a.title,a.activities,a.group_id AS assignment_group_id,(SELECT COUNT(*) FROM attempts t WHERE t.child_id=c.id AND t.assignment_id=a.id) AS attempts,(SELECT COUNT(*) FROM attempts t WHERE t.child_id=c.id AND t.assignment_id=a.id AND t.correct=1) AS correct,(SELECT MAX(created_at) FROM attempts t WHERE t.child_id=c.id AND t.assignment_id=a.id) AS last_seen,(SELECT json_group_array(activity) FROM completions x WHERE x.child_id=c.id AND x.assignment_id=a.id) AS completed FROM children c JOIN assignments a ON ${homeworkBelongsToStudent} WHERE c.approved=1`).all()]);
 const selectedCampus=new URL(request.url).searchParams.get('campus');const campuses=access!.owner?(await env.DB.prepare('SELECT id,name FROM campuses ORDER BY name').all()).results:(await env.DB.prepare('SELECT id,name FROM campuses WHERE id=?').bind(access!.campusId!).all()).results;const visibleGroups=groups.results.filter((g:any)=>access!.owner?(!selectedCampus||selectedCampus==='all'||g.campus_id===selectedCampus):access!.groups.includes(g.id));const ids=visibleGroups.map((g:any)=>g.id);const visibleChildren=children.results.filter(c=>ids.includes(c.group_id));const homeworkChildIds=new Set(visibleChildren.filter(countsForHomework).map(c=>c.id));const archived=await archivedAssignments(env.DB);const visibleAssignments=assignments.results.filter((a:any)=>ids.includes(a.group_id)).map((a:any)=>({...a,archived:archived.has(a.id)}));
 const homeworkStatus=studentHomeworkStatus(visibleChildren,assignments.results.map((a:any)=>({...a,archived:archived.has(a.id)})),reports.results as {child_id:string;assignment_id:string;completed:string}[]);
 return respond({customLessons,homeworkStatus,dailyGroups:(await env.DB.prepare('SELECT group_id FROM daily_practice_groups WHERE enabled=1').all<{group_id:string}>()).results.filter(r=>ids.includes(r.group_id)).map(r=>r.group_id),access,campuses,...(access!.owner?{allGroups:groups.results}:{}),groups:visibleGroups,children:visibleChildren,assignments:visibleAssignments,reports:reports.results.filter((r:any)=>homeworkChildIds.has(r.child_id))});
 }
 if(path==='/groups'&&request.method==='POST'){
 teacher();const name=text(data.name,80);requireValue(name,'Enter a class name.');const campusId=access!.owner?(text(data.campusId,80)||'main'):access!.campusId!;requireValue(await env.DB.prepare('SELECT id FROM campuses WHERE id=?').bind(campusId).first(),'Choose a campus.');const invite=random(),id=crypto.randomUUID();await env.DB.batch([env.DB.prepare('INSERT INTO groups VALUES(?,?,?,?)').bind(id,name,await hash(invite),now),env.DB.prepare('INSERT INTO group_campuses(group_id,campus_id) VALUES(?,?)').bind(id,campusId),...(!access!.owner?[env.DB.prepare("UPDATE staff_accounts SET groups_json=substr(groups_json,1,length(groups_json)-1) || CASE WHEN length(groups_json)>2 THEN ',' ELSE '' END || ? || ']' WHERE id=?").bind(JSON.stringify(id),session.account_id)]:[])]);return respond({id,invite});
 }
 if(path==='/invite'&&request.method==='POST'){teacher();const id=text(data.groupId,80);requireValue(await env.DB.prepare('SELECT id FROM groups WHERE id=?').bind(id).first(),'Choose a class.');const invite=random();await env.DB.prepare('UPDATE groups SET invite_hash=? WHERE id=?').bind(await hash(invite),id).run();return respond({invite})}
 if(path==='/teacher-students'&&request.method==='POST'){
 teacher();const groupId=text(data.groupId,80);requireValue(await env.DB.prepare('SELECT id FROM groups WHERE id=?').bind(groupId).first(),'Choose a class.');
 requireValue(Array.isArray(data.names)&&data.names.length>0&&data.names.length<=20,'Add 1–20 student names, one per line.');
 const names=(data.names as unknown[]).map(n=>text(n,60));requireValue(names.every(Boolean),'Every student needs a name or nickname.');
 const username=text(data.parentUsername,40).toLowerCase();let parentId=ROSTER_ID;
 if(username){const account=await env.DB.prepare('SELECT id FROM accounts WHERE username=? AND id<>?').bind(username,ROSTER_ID).first<{id:string}>();requireValue(account,'Parent account not found. Leave the field empty to link a parent later.');parentId=account!.id;}
 const students=await Promise.all(names.map(async name=>{const claim=parentId===ROSTER_ID?random():null;return {id:crypto.randomUUID(),name,claim,claimHash:claim?await hash(claim):null}}));
 const statements=[env.DB.prepare('INSERT OR IGNORE INTO accounts VALUES(?,?,?,?,?)').bind(ROSTER_ID,ROSTER_USERNAME,random(),random(),now)];
 for(const c of students){statements.push(env.DB.prepare('INSERT INTO children VALUES(?,?,?,?,1,?)').bind(c.id,parentId,groupId,c.name,now));if(c.claimHash)statements.push(env.DB.prepare('INSERT INTO student_claims VALUES(?,?,?)').bind(c.id,c.claimHash,now+14*86400000));}
 await env.DB.batch(statements);return respond({students:students.map(({id,name,claim})=>({id,name,claim}))});
 }
 if(path==='/move-student'&&request.method==='POST'){
 teacher();const id=text(data.childId,80),groupId=text(data.groupId,80);const student=await env.DB.prepare('SELECT group_id FROM children WHERE id=?').bind(id).first<{group_id:string}>();requireValue(student,'Student not found.');requireValue(await env.DB.prepare('SELECT id FROM groups WHERE id=?').bind(groupId).first(),'Choose an existing class.');
 const name=data.name===undefined?null:text(data.name,60);requireValue(name===null||name,'Enter a student name.');
 const oldGroup=student!.group_id;
 if(!access!.owner&&!access!.groups.includes(oldGroup))throw new Failure('You do not have permission for this class.',403);
 const update=env.DB.prepare('UPDATE children SET group_id=?,name=COALESCE(?,name) WHERE id=? AND group_id=?').bind(groupId,name,id,oldGroup);
 const statements=oldGroup===groupId?[update]:[keepTransferredHomework(env.DB,id,oldGroup),update];
 const results=await env.DB.batch(statements);
 if(!results.at(-1)?.meta.changes)throw new Failure('This student changed classes. Refresh the roster and try again.',409);
 return respond({saved:true});
 }
 if(path==='/student-link'&&request.method==='POST'){
 teacher();const id=text(data.childId,80);requireValue(await env.DB.prepare('SELECT id FROM children WHERE id=?').bind(id).first(),'Student not found.');
 if(data.revoke===true){await env.DB.batch([env.DB.prepare('DELETE FROM student_sessions WHERE child_id=?').bind(id),env.DB.prepare('DELETE FROM student_links WHERE child_id=?').bind(id),env.DB.prepare('DELETE FROM config WHERE key=?').bind('student_qr:'+id)]);return respond({saved:true});}
 // Only staff authorized to manage this student's class reach this endpoint.
 const key='student_qr:'+id;
 const existing=await env.DB.prepare('SELECT access_hash FROM student_links WHERE child_id=?').bind(id).first<{access_hash:string}>();
 const saved=await env.DB.prepare('SELECT value FROM config WHERE key=?').bind(key).first<{value:string}>();
 const reusable=Boolean(existing&&saved&&await hash(saved.value)===existing.access_hash);
 if(data.preview===true)return respond(reusable?{access:saved!.value}:{needsReplacement:Boolean(existing)});
 if(data.reuse===true&&data.replace!==true){
  if(reusable)return respond({access:saved!.value});
  if(existing)return respond({needsReplacement:true});
  // Concurrent first opens share the same token instead of invalidating one another.
  await env.DB.prepare('INSERT OR IGNORE INTO config(key,value) VALUES(?,?)').bind(key,random()).run();
  const stored=await env.DB.prepare('SELECT value FROM config WHERE key=?').bind(key).first<{value:string}>();
  await env.DB.prepare('INSERT OR IGNORE INTO student_links VALUES(?,?)').bind(id,await hash(stored!.value)).run();
  const current=await env.DB.prepare('SELECT access_hash FROM student_links WHERE child_id=?').bind(id).first<{access_hash:string}>();
  return respond(current?.access_hash===await hash(stored!.value)?{access:stored!.value}:{needsReplacement:true});
 }
 const access=random();await env.DB.batch([env.DB.prepare('DELETE FROM student_sessions WHERE child_id=?').bind(id),env.DB.prepare('INSERT INTO student_links VALUES(?,?) ON CONFLICT(child_id) DO UPDATE SET access_hash=excluded.access_hash').bind(id,await hash(access)),env.DB.prepare('INSERT INTO config(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind(key,access)]);return respond({access});
 }
 if(path==='/student-invite'&&request.method==='POST'){
 teacher();const id=text(data.childId,80);requireValue(await env.DB.prepare('SELECT id FROM children WHERE id=? AND parent_id=?').bind(id,ROSTER_ID).first(),'This student is already linked to a parent, or could not be found.');const claim=random();
 await env.DB.prepare('INSERT INTO student_claims VALUES(?,?,?) ON CONFLICT(child_id) DO UPDATE SET claim_hash=excluded.claim_hash,expires=excluded.expires').bind(id,await hash(claim),now+14*86400000).run();return respond({claim});
 }
 if(path==='/student-claim'&&request.method==='POST'){
 if(session.role!=='parent')throw new Failure('Parent account required.',403);const claim=await hash(text(data.claim,80));
 const result=await env.DB.batch([env.DB.prepare('UPDATE children SET parent_id=? WHERE parent_id=? AND id IN (SELECT child_id FROM student_claims WHERE claim_hash=? AND expires>?)').bind(session.account_id,ROSTER_ID,claim,now),env.DB.prepare('DELETE FROM student_claims WHERE claim_hash=? AND child_id IN (SELECT id FROM children WHERE parent_id=?)').bind(claim,session.account_id)]);
 requireValue(result[0].meta.changes===1,'This student link has expired or has already been used. Ask your teacher for a new link.');return respond({saved:true});
 }
 if(path==='/approve'&&request.method==='POST'){teacher();requireValue(typeof data.approved==='boolean','Choose approval status.');await env.DB.prepare('UPDATE children SET approved=? WHERE id=?').bind(Number(data.approved),text(data.childId,80)).run();return respond({saved:true})}
 if(path==='/group-daily-practice'&&request.method==='POST'){
 teacher();
 const groupId=text(data.groupId,80),enabled=data.enabled;
 if(typeof enabled!=='boolean')throw new Failure('Choose whether Daily Practice is on or off.');
 requireValue(await env.DB.prepare('SELECT id FROM groups WHERE id=?').bind(groupId).first(),'Choose a class.');
 await dailyPracticeSetting(env.DB,groupId,enabled).run();
 return respond({enabled});
 }
 if(path==='/assignments'&&request.method==='POST'){
 teacher();const groupId=text(data.groupId,80);requireValue(await env.DB.prepare('SELECT id FROM groups WHERE id=?').bind(groupId).first(),'Choose a class.');
 const unit=lessons.find(u=>u.id===data.unitId);requireValue(unit,'Choose a lesson.');if(!unit)throw new Failure('Unknown lesson.');
 const activities=Array.isArray(data.activities)?[...new Set(data.activities)]:[];
 requireValue(activities.length&&activities.every(a=>available(unit).includes(a as Exclude<ActivityId,'picture-speak'>)),'Choose supported activities.');
 const wordIds=Array.isArray(data.wordIds)?[...new Set(data.wordIds)]:unit.words.map(w=>w.id);
 requireValue(wordIds.every(id=>unit.words.some(w=>w.id===id)),'Choose words from this lesson.');
 if(activities.some(a=>!['video','story','reading','story-quiz','story-order','sentence-speak','sentence-build'].includes(String(a))))requireValue(wordIds.length>=4,'Choose at least four words for vocabulary activities.');
 if(activities.includes('sentence-speak'))requireValue(Boolean(unit.sentencePractice?.length)||unit.words.some(w=>wordIds.includes(w.id)&&w.sentence.trim().split(/\s+/).length>1),'Choose at least one sentence.');
 const due=text(data.dueDate,10);requireValue(!due||/^\d{4}-\d{2}-\d{2}$/.test(due),'Choose a valid due date.');
 const id=text(data.id,80)||crypto.randomUUID();const previous=data.id?await env.DB.prepare('SELECT * FROM assignments WHERE id=? AND group_id=?').bind(id,groupId).first<import('../lib/teacher-homework').TeacherAssignment>():null;if(data.id)requireValue(previous,'Assignment not found.');
 const preserve=Boolean(data.preserveProgress===true&&previous?.unit_id===unit.id);
 const version=preserve?Number(previous!.updated_at):Math.max(now,Number((await env.DB.prepare('SELECT MAX(created_at) AS latest FROM attempts WHERE assignment_id=?').bind(id).first<{latest:number|null}>())?.latest||0)+1);
 const next={id,group_id:groupId,unit_id:unit.id,title:text(data.title,120)||unit.title,activities:JSON.stringify(activities),word_ids:JSON.stringify(wordIds),due_date:due,updated_at:version};
 const checklist=preserve?await preservedChecklist(env.DB,previous!,next,now,lessons):[env.DB.prepare('DELETE FROM completions WHERE assignment_id=?').bind(id)];
 await env.DB.batch([...checklist,...(typeof data.dailyPractice==='boolean'?[dailyPracticeSetting(env.DB,groupId,data.dailyPractice)]:[]),env.DB.prepare('INSERT INTO assignments VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET unit_id=excluded.unit_id,title=excluded.title,activities=excluded.activities,word_ids=excluded.word_ids,due_date=excluded.due_date,updated_at=excluded.updated_at').bind(id,groupId,unit.id,next.title,next.activities,next.word_ids,due,version)]);if(previous&&(previous.unit_id!==unit.id||previous.activities!==next.activities||previous.word_ids!==next.word_ids))await retireAssignmentRuns(env.DB,id);return respond({id});
 }
 if(path==='/delete-assignment'&&request.method==='POST'){teacher();const id=text(data.id,80);requireValue(!await hasTransferredHomework(env.DB,'a.id=?',id),'A transferred student still has this homework. Archive it to keep their record.');await env.DB.batch([env.DB.prepare('DELETE FROM completions WHERE assignment_id=?').bind(id),env.DB.prepare('DELETE FROM attempts WHERE assignment_id=?').bind(id),env.DB.prepare('DELETE FROM assignments WHERE id=?').bind(id)]);return respond({saved:true})}
 if(path==='/family'&&request.method==='GET'){
 if(scopedChild){const children=await env.DB.prepare('SELECT c.id,c.name,c.approved,c.group_id,g.name AS group_name FROM children c JOIN groups g ON g.id=c.group_id WHERE c.id=?').bind(scopedChild).all();return respond({children:children.results});}
 if(session.role!=='parent')throw new Failure('Parent account required.',403);
 const children=await env.DB.prepare('SELECT c.id,c.name,c.approved,c.group_id,g.name AS group_name FROM children c JOIN groups g ON g.id=c.group_id WHERE parent_id=? ORDER BY c.created_at').bind(session.account_id).all();return respond({children:children.results});
 }
 if(path==='/children'&&request.method==='POST'){
 if(session.role!=='parent')throw new Failure('Parent account required.',403);
 const group=await env.DB.prepare('SELECT id FROM groups WHERE invite_hash=?').bind(await hash(text(data.invite,80))).first<{id:string}>();requireValue(group,'This invitation is invalid or has been replaced. Ask your teacher for a new QR.');
 const name=text(data.name,60);requireValue(name,'Enter a child’s name or nickname.');const count=await env.DB.prepare('SELECT COUNT(*) AS n FROM children WHERE parent_id=?').bind(session.account_id).first<{n:number}>();requireValue((count?.n||0)<10,'This account already has ten child profiles.');
 const id=crypto.randomUUID();await env.DB.prepare('INSERT INTO children VALUES(?,?,?,?,0,?)').bind(id,session.account_id,group!.id,name,now).run();return respond({id});
 }
 if(path==='/reactor-leaderboard'&&request.method==='POST'){const child=await childAccess(data.childId);requireValue(child.approved,'Your teacher needs to approve this profile.');return respond(await reactorLeaderboard(env.DB,child,now));}
 if(path==='/homework'&&request.method==='GET'){
 const child=await childAccess(new URL(request.url).searchParams.get('child'));if(!child.approved)return respond({assignments:[],archivedAssignments:[],progress:{},completed:[],pending:true});
 const [assignments,reviews,completed]=await Promise.all([env.DB.prepare(`SELECT a.*,EXISTS(SELECT 1 FROM config f WHERE f.key=('assignment_archived:' || a.id) AND f.value='1') AS archived FROM assignments a JOIN children c ON ${homeworkBelongsToStudent} WHERE c.id=? ORDER BY CASE WHEN a.group_id=c.group_id THEN 0 ELSE 1 END,a.due_date,a.updated_at`).bind(child.id).all<{id:string;unit_id:string;title:string;activities:string;updated_at:number;archived:number}>(),env.DB.prepare('SELECT word_id,step,due FROM reviews WHERE child_id=?').bind(child.id).all(),env.DB.prepare('SELECT assignment_id,activity FROM completions WHERE child_id=?').bind(child.id).all()]);
 const active=assignments.results.filter(a=>!a.archived).map(({archived,...a})=>a);
 const archived=assignments.results.filter(a=>a.archived).map(({id,title})=>({id,title}));
 const rewardsReady=syncHomeworkRewards(env.DB,child.id,active);
 const [homeworkProgress,lessonSettings,dashboard,rewards]=await Promise.all([
  readStudentProgress(env.DB,child.id,assignments.results,completed.results,lessons),
  publishedSettings(env.DB,lessons),
  rewardsReady.then(()=>studentDashboard(env.DB,child,now)),
  rewardsReady.then(()=>readRewards(env.DB,child.id,now)),
 ]);
 return respond({customLessons:customLessons.filter(l=>active.some(a=>a.unit_id===l.id)),homeworkProgress,lessonSettings,dashboard,rewards,assignments:active,archivedAssignments:archived,progress:Object.fromEntries(reviews.results.map(r=>[r.word_id,{step:r.step,due:r.due}])),completed:completed.results,pending:false});
 }
 if(path==='/practice-progress'&&request.method==='POST'){
 const child=await childAccess(data.childId);requireValue(child.approved,'Your teacher needs to approve this profile.');
 const unit=lessons.find(l=>l.id===text(data.unitId,100)),wordId=text(data.wordId,100);
 requireValue(unit?.words.some(w=>w.id===wordId),'This word is unavailable.');
 requireValue(typeof data.correct==='boolean','An answer result is required.');
 if(data.correction!==true)await env.DB.prepare(`INSERT INTO reviews(child_id,word_id,step,due) VALUES(?,?,?,?) ON CONFLICT(child_id,word_id) DO UPDATE SET step=CASE WHEN ?=0 THEN 0 WHEN reviews.due>? THEN reviews.step ELSE MIN(reviews.step+1,4) END,due=CASE WHEN ?=0 THEN ? WHEN reviews.due>? THEN reviews.due ELSE ?+CASE MIN(reviews.step+1,4) WHEN 1 THEN 86400000 WHEN 2 THEN 259200000 WHEN 3 THEN 604800000 ELSE 1209600000 END END`).bind(child.id,wordId,data.correct?1:0,now+(data.correct?86400000:600000),Number(data.correct),now,Number(data.correct),now+600000,now,now).run();
 await markReviewDay(env.DB,child.id,now);
 const reviews=await env.DB.prepare('SELECT word_id,step,due FROM reviews WHERE child_id=?').bind(child.id).all();
 return respond({progress:Object.fromEntries(reviews.results.map(r=>[r.word_id,{step:r.step,due:r.due}]))});
 }
 if(path==='/homework-time'&&request.method==='POST'){
 const child=await childAccess(data.childId);requireValue(child.approved,'Profile is not approved.');
 const assignment=await env.DB.prepare(`SELECT a.* FROM assignments a JOIN children c ON ${homeworkBelongsToStudent} WHERE a.id=? AND c.id=?`).bind(text(data.assignmentId,80),child.id).first<{id:string;updated_at:number;activities:string}>();
 requireValue(assignment,'This homework is not assigned.');
 if(Number(data.version)!==Number(assignment!.updated_at))return respond({saved:true,stale:true});
 requireValue(Array.isArray(data.intervals)&&data.intervals.length<=60,'Invalid timing batch.');
 const completed=await env.DB.prepare('SELECT assignment_id,activity,completed_at FROM completions WHERE child_id=? AND assignment_id=?').bind(child.id,assignment!.id).all<{assignment_id:string;activity:string;completed_at:number}>();
 const finished=homeworkFinished(assignment!,completed.results),finishedAt=finished?Math.max(...completed.results.filter(c=>requiresAnswers(c.activity)).map(c=>Number(c.completed_at))):Infinity;
 const statements=[];
 for(const row of data.intervals as {id:string;sessionId:string;start:number;end:number}[]){
 requireValue(row&&/^[a-zA-Z0-9-]{16,80}$/.test(row.id)&&/^[a-zA-Z0-9-]{16,80}$/.test(row.sessionId),'Invalid timing identifier.');
 requireValue(Number.isSafeInteger(row.start)&&Number.isSafeInteger(row.end)&&row.end>row.start&&row.end-row.start<=60000&&row.end<=now+30000,'Invalid active time.');
 const start=Math.max(row.start,Number(assignment!.updated_at)),end=Math.min(row.end,finishedAt);
 if(end<=start)continue;
 statements.push(env.DB.prepare('INSERT OR IGNORE INTO homework_time VALUES(?,?,?,?,?,?,?)').bind(row.id,child.id,assignment!.id,assignment!.updated_at,row.sessionId,start,end));
 }
 if(statements.length)await env.DB.batch(statements);return respond({saved:true});
 }
 if(path==='/progress'&&request.method==='POST'){
 const child=await childAccess(data.childId);requireValue(child.approved,'Your teacher needs to approve this profile.');
 const assignment=await env.DB.prepare(`SELECT a.* FROM assignments a JOIN children c ON ${homeworkBelongsToStudent} WHERE a.id=? AND c.id=?`).bind(text(data.assignmentId,80),child.id).first<{id:string;unit_id:string;title:string;activities:string;word_ids:string;updated_at:number}>();requireValue(assignment,'This assignment is no longer available. Refresh your homework.');requireValue(!(await archivedAssignments(env.DB)).has(assignment!.id),'This homework is archived. Refresh your homework.');
 const activities=JSON.parse(assignment!.activities) as string[];const activity=text(data.activity,40);requireValue(activities.includes(activity),'This activity is not assigned.');
 requireValue(data.complete!==true,'Homework finishes automatically after the required answers.');
 if(activity==='sentence-speak'||activity==='sentence-build'&&isListeningSentenceLesson(assignment!.unit_id)||activity==='story-quiz'||activity==='story-order'){
 const unit=lessons.find(l=>l.id===assignment!.unit_id),story=unit?.readingStory;
 const itemId=text(data.wordId,100),answer=text(data.answer,1000);
 let correct:boolean|null=null,required=0;let requiredIds:string[]=[];
 if(activity==='sentence-speak'||activity==='sentence-build'){
  const sentences=unit?.sentencePractice?sentencePracticeWords(unit.sentencePractice):unit?.words.filter(w=>JSON.parse(assignment!.word_ids).includes(w.id)&&w.sentence.trim().split(/\s+/).length>1)||[];
  const word=sentences.find(w=>w.id===itemId);requireValue(word,'This sentence is not assigned.');
  correct=activity==='sentence-build'?answer===word!.sentence:speechMatches(answer,word!.sentence);requiredIds=sentences.map(w=>w.id!);required=requiredIds.length;
 }else{requireValue(story,'This story is unavailable.');correct=checkStoryAnswer(story!,activity,itemId,answer);requiredIds=(activity==='story-quiz'?story!.questions:story!.orders).map(q=>q.id);required=requiredIds.length;}
 requireValue(correct!==null,'Choose a valid answer.');
 const id=text(data.eventId,80);requireValue(/^[a-zA-Z0-9-]{16,80}$/.test(id),'An answer identifier is required.');
 const answerTime=Math.max(now,Number(assignment!.updated_at));
 // Story comprehension has its own completion requirements and never changes word SRS.
 const inserted=await env.DB.batch([
 env.DB.prepare('INSERT OR IGNORE INTO attempts VALUES(?,?,?,?,?,?,?)').bind(id,child.id,assignment!.id,activity,itemId,Number(correct),answerTime),
 env.DB.prepare(`INSERT OR IGNORE INTO completions(child_id,assignment_id,activity,completed_at) SELECT ?,?,?,? WHERE (SELECT COUNT(DISTINCT word_id) FROM attempts WHERE child_id=? AND assignment_id=? AND correct=1 AND created_at>=? AND activity=? AND word_id IN (${requiredIds.map(()=>'?').join(',')}))>=?`).bind(child.id,assignment!.id,activity,answerTime,child.id,assignment!.id,assignment!.updated_at,activity,...requiredIds,required),
 ...homeworkRewardStatement(env.DB,child.id,assignment!)
 ]);
 const rewards=await readRewards(env.DB,child.id,now);
 const completed=await env.DB.prepare('SELECT assignment_id,activity FROM completions WHERE child_id=?').bind(child.id).all();
 return respond({homeworkProgress:await readStudentProgress(env.DB,child.id,[assignment!],completed.results,lessons),saved:true,rewards,correct,duplicate:inserted[0].meta.changes===0,completed:completed.results});
 }
 if(isSentenceLesson(assignment!.unit_id)&&['sentence-build','word-choice','sound-picture'].includes(activity)){
 const unit=lessons.find(l=>l.id===assignment!.unit_id),word=unit?.words.find(w=>w.id===data.wordId);
 requireValue(word&&typeof data.answer==='string','A sentence answer is required.');
 data.correct=text(data.answer,1000).trim()===word!.en;
 }
 if(activity==='dungeon'){
  const word=lessons.find(l=>l.id===assignment!.unit_id)?.words.find(w=>w.id===data.wordId);
  requireValue(word&&typeof data.answer==='string','Choose a dungeon answer.');data.correct=text(data.answer,1000)===word!.en;
 }
 if(isCvcLesson(assignment!.unit_id)&&activity==='spell'){
  const word=lessons.find(l=>l.id===assignment!.unit_id)?.words.find(w=>w.id===data.wordId);
  requireValue(word&&typeof data.answer==='string'&&!/^step[1-4]$/.test(text(data.stage,20)),'Build the whole CVC word.');
  data.correct=text(data.answer,100)===word!.en;
 }
 requireValue(typeof data.correct==='boolean','An answer result is required.');const wordId=text(data.wordId,100);requireValue(JSON.parse(assignment!.word_ids).includes(wordId),'This word is not assigned.');
 const stage=text(data.stage,20);const scaffold=activity==='spell'&&/^step[1-4]$/.test(stage);const reactorStage=activity==='reactor'&&/^reactor:(build|spelling|meaning)$/.test(stage);const attemptActivity=reactorStage?stage:activity==='lesson'||scaffold?activity+':'+stage:activity;
 if(activity==='lesson')requireValue(['listen','spell','sentence'].includes(stage),'Unknown lesson exercise.');
 const answerTime=Math.max(now,Number(assignment!.updated_at));
 const id=text(data.eventId,80);requireValue(/^[a-zA-Z0-9-]{16,80}$/.test(id),'An answer identifier is required.');
 // One atomic batch: an already acknowledged answer never changes the review schedule twice.
 const inserted=await env.DB.batch([
 env.DB.prepare('INSERT OR IGNORE INTO attempts VALUES(?,?,?,?,?,?,?)').bind(id,child.id,assignment!.id,attemptActivity,wordId,Number(data.correct),answerTime),
 ...(data.correction===true||scaffold?[]:[env.DB.prepare(`INSERT INTO reviews(child_id,word_id,step,due) SELECT ?,?, ?,? WHERE changes()=1 ON CONFLICT(child_id,word_id) DO UPDATE SET step=CASE WHEN ?=0 THEN 0 WHEN reviews.due>? THEN reviews.step ELSE MIN(reviews.step+1,4) END,due=CASE WHEN ?=0 THEN ? WHEN reviews.due>? THEN reviews.due ELSE ?+CASE MIN(reviews.step+1,4) WHEN 1 THEN 86400000 WHEN 2 THEN 259200000 WHEN 3 THEN 604800000 ELSE 1209600000 END END`).bind(child.id,wordId,data.correct?1:0,now+(data.correct?86400000:600000),Number(data.correct),now,Number(data.correct),now+600000,now,now)]),
 ...(requiresAnswers(activity)?[env.DB.prepare(`INSERT OR IGNORE INTO completions(child_id,assignment_id,activity,completed_at) SELECT ?,?,?,? WHERE (SELECT COUNT(DISTINCT ${activity==='reactor'?'word_id':'activity || word_id'}) FROM attempts WHERE child_id=? AND assignment_id=? AND correct=1 AND created_at>=? AND ${activity==='spell'?"activity IN ('spell','spell:step1','spell:step2','spell:step3','spell:step4')":activity==='lesson'?"activity IN ('lesson:listen','lesson:spell','lesson:sentence')":activity==='reactor'?"activity IN ('reactor','reactor:build','reactor:spelling','reactor:meaning')":'activity=?'} )>=?`).bind(child.id,assignment!.id,activity,answerTime,child.id,assignment!.id,assignment!.updated_at,...(['spell','lesson','reactor'].includes(activity)?[]:[activity]),activity==='spell'?JSON.parse(assignment!.word_ids).length*(isCvcLesson(assignment!.unit_id)?1:5):activity==='lesson'?JSON.parse(assignment!.word_ids).length*2+Math.min(4,lessons.find(l=>l.id===assignment!.unit_id)!.words.filter(w=>JSON.parse(assignment!.word_ids).includes(w.id)&&w.sentence.trim().split(/\s+/).length>1).length):JSON.parse(assignment!.word_ids).length)]:[]),
 ...homeworkRewardStatement(env.DB,child.id,assignment!)
 ]);
 const rewards=await readRewards(env.DB,child.id,now);
 const completed=await env.DB.prepare('SELECT assignment_id,activity FROM completions WHERE child_id=?').bind(child.id).all();
 return respond({homeworkProgress:await readStudentProgress(env.DB,child.id,[assignment!],completed.results,lessons),saved:true,rewards,duplicate:inserted[0].meta.changes===0,completed:completed.results});
 }
 throw new Failure('Page not found.',404);
 }catch(error){if(error instanceof Failure||error instanceof StaffError)return respond({error:error.message},error.status);return respond({error:'Could not save or load the classroom. Please try again.'},503)}
}
export default {fetch:handle};
