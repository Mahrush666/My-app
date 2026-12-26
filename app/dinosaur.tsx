import {useState,useEffect,useRef} from 'react';
import {speak,stopSpeaking} from '../lib/audio';
import './dinosaur.css';

export const colors={orange:'#ff923e',green:'#40bf8e',blue:'#50a9eb',purple:'#a184eb',pink:'#f67898'};
const parts=['wings','horns','claws','teeth','tail'];
export const initial={name:'Freddy',body:'round',color:'orange' as keyof typeof colors,size:'big',parts:['wings','teeth','tail'],action:'fly'};
type Dino=typeof initial;
export function describe(d:Dino){
 const traits=d.parts.map(v=>v==='tail'?'a long tail':v==='teeth'?'big teeth':v);
 const last=traits.pop();
 return ['This is my dinosaur.', 'Its name is '+(d.name.trim()||'Freddy')+'.',
 ...(last?['It has '+(traits.length?traits.join(', ')+' and ':'')+last+'.']:[]),
 "It's "+d.size+".","It's "+d.color+".",'It can '+d.action+'.'];
}
export function Picture({d}:{d:Dino}){
 const has=(s:string)=>d.parts.includes(s),long=d.body==='long',c=colors[d.color];
 return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 310" width="440" height="310" role="img" aria-label={describe(d).join(' ')}>
 <rect width="440" height="310" fill="#d5f6f5"/>
 <circle cx="360" cy="65" r="37" fill="#ffda70"/>
 <path fill="#fff" d="M25 76q0-19 23-19a25 25 0 0 1 49 3q23-4 23 16Z"/>
 <path fill="#8ed9be" d="M0 214Q76 117 165 211T440 160V310H0"/>
 <path fill="#bde894" d="M0 211Q120 258 283 218T440 226V310H0"/>
 <ellipse cx="218" cy="271" rx={d.size==='big'?129:79} ry="12" fill="#91ce81"/>
 <g transform={d.size==='small'?'translate(88 107) scale(.6)':''} stroke="#243855" strokeWidth="4" fill={c} strokeLinejoin="round" strokeLinecap="round">
 {has('tail')&&<path d="M176 169Q94 234 31 172Q53 256 184 245Z"/>}
 <path d="M213 214v49q0 9 12 9h37q7-14-13-18l-1-42Z"/>
 <ellipse cx="201" cy="193" rx={long?94:79} ry="66"/>
 <ellipse cx="224" cy="212" rx="49" ry="42" fill="#ffe7a9" stroke="none"/>
 <path d="M145 217q-8 26-2 53h54q4-13-15-17l6-27"/>
 {has('claws')&&<path fill="ivory" d="M154 269l10-13 3 13h3l10-13 3 13h3l10-13 4 13Z"/>}
 <path d={long?'M223 169Q249 118 240 80L303 80Q307 182 265 211':'M225 167L235 118H303L264 208'}/>
 <path d="M225 184q12 33 38 29q14-5 4-18l-14-9"/>
 {has('wings')&&<path fill="#fff3c4" d="M194 172Q179 95 67 79Q70 113 107 127L82 124Q91 151 125 154L103 160Q140 198 194 172Z"/>}
 <g transform={long?'translate(0 -33)':''}>
 {has('horns')&&<path fill="ivory" d="M239 99Q207 66 222 41L265 79M284 80L308 40L319 88Z"/>}
 <path d="M225 134C206 44 317 46 331 96C404 91 402 170 328 172Q239 181 225 134Z"/>
 <circle cx="280" cy="109" r="18" fill="white"/><circle cx="285" cy="111" r="10" fill="#243855"/><circle cx="288" cy="106" r="4" fill="white" stroke="none"/>
 <circle cx="361" cy="116" r="3" fill="#243855"/>
 <ellipse cx="266" cy="141" rx="13" ry="7" fill="#f67570" stroke="none"/>
 <path fill="#763650" d="M300 133Q332 144 373 132Q336 183 300 133Z"/>
 {has('teeth')&&<path fill="white" strokeWidth="2" d="M304 135L319 152L324 138L336 155L345 138L353 150L368 134Q335 143 304 135Z"/>}
 </g></g></svg>
}
export async function card(svg:SVGSVGElement,d:Dino){
 const image=new Image();
 image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
 await image.decode();
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')!;
 canvas.width=1320;canvas.height=1980;ctx.scale(3,3);
 ctx.fillStyle='#fff9ea';ctx.fillRect(0,0,440,660);
 ctx.drawImage(image,0,0,440,310);
 ctx.fillStyle='#126658';ctx.font='bold 13px sans-serif';
 ctx.fillText('WORDQUEST    /    MY DINOSAUR',25,343);
 ctx.font='bold 33px sans-serif';ctx.fillText('Meet '+(d.name.trim()||'Freddy')+'!',24,387,390);
 ctx.fillStyle='#233451';ctx.font='22px sans-serif';
 let y=428;
 for(const line of describe(d)){
  let row='';
  for(const word of line.split(' ')){
   if(ctx.measureText(row+word).width>390){ctx.fillText(row,25,y);y+=32;row=''}
   row+=word+' ';
  }
  ctx.fillText(row,25,y,390);y+=32;
 }
 return canvas.toDataURL('image/png');
}
export default function Dinosaur(){
 const [d,set]=useState(initial),[png,show]=useState(''),[error,warn]=useState(''),[busy,wait]=useState(false);
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>()=>stopSpeaking(),[]);
 function update(change:Partial<Dino>){
  const next={...d,...change};
  if(next.action==='fly'&&!next.parts.includes('wings'))next.action='run';
  set(next);warn('');
 }
 async function make(){
  wait(true);stopSpeaking();
  try{show(await card(ref.current!.querySelector('svg')!,d));}
  catch{warn('Please try again. 请重试。')}finally{wait(false)}
 }
 async function share(){
  try{
   const file=new File([Uint8Array.from(atob(png.split(',')[1]),c=>c.charCodeAt(0))],'My-Dinosaur.png',{type:'image/png'});
   if(!navigator.canShare?.({files:[file]}))throw Error();
   await navigator.share({files:[file]});
  }catch(e){if((e as Error).name!=='AbortError')warn('Hold the picture to save it. 长按图片保存。')}
 }
 const choices=(title:string,list:string[],selected:string[],pick:(v:string)=>void)=><div><b>{title}</b>{list.map(v=><button key={v} aria-pressed={selected.includes(v)} onClick={()=>pick(v)}>{v in colors&&<span style={{background:colors[v as keyof typeof colors]}}/>}{v}</button>)}</div>;
 return <section className="dino-maker">
 {png?<><img src={png} alt={describe(d).join(' ')}/>
 <p>Save the picture or hold it to send it to your teacher. 保存或长按图片，发给老师。</p>
 <a download="My-Dinosaur.png" href={png}>Save image 保存图片</a>
 {typeof navigator.share==='function'&&<button onClick={share}>Share 分享</button>}
 <button onClick={()=>{show('');warn('')}}>Edit 修改</button>
 <button className="go" onClick={()=>window.dispatchEvent(new CustomEvent('wordquest-exercise-finished',{detail:{kind:'exercise'}}))}>Finish 完成</button></>:
 <><div ref={ref}><Picture d={d}/></div>
 <fieldset disabled={busy}>
 <label>Name 名字 <input maxLength={14} value={d.name} onChange={e=>update({name:e.target.value})}/></label>
 {choices('Body 身体',['round','long'],[d.body],body=>update({body}))}
 {choices('Size 大小',['big','small'],[d.size],size=>update({size}))}
 {choices('Color 颜色',Object.keys(colors),[d.color],color=>update({color:color as Dino['color']}))}
 {choices('It has… 特征',parts,d.parts,v=>update({parts:d.parts.includes(v)?d.parts.filter(x=>x!==v):[...d.parts,v]}))}
 {choices('It can… 本领',['run','jump','swim','fly'],[d.action],action=>update({action,parts:action==='fly'&&!d.parts.includes('wings')?[...d.parts,'wings']:d.parts}))}
 <button onClick={()=>speak(describe(d).join(' '))}>🔊 Listen 听一听</button>
 <button className="go" onClick={make}>Make card 制作卡片</button></fieldset></>}
 <div role="status">{error}</div></section>
}
